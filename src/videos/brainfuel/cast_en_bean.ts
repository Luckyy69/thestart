// OWNER: agent c (cast). BEAN ON THE SOFA for "Brainfuel" (shots 1 + 3): ONE seated character drawn on THREE camera-exact layers of the same
// card (the plane z = BEAN_CARD_Z, yaw 0; card units = world metres x UM: x = 300 + wx * UM, y = 975 - wy * UM, so every drawn point IS its
// world point on that plane, and contract points (puck, plate, phone rest) are projected onto it exactly for the shot camera):
//   BODY  (z = BEAN_CARD_Z)       the hoodie torso + hood, the head (rlHead: the name BEAN, messy brown hair, red nose) + CUTE CARTOON EYES
//   LAP   (nearer by LAP_DZ)      the folded teal BLANKET over his lap (draping over the seat front) + the plump CUSHION hugged on it
//   HANDS (nearer by HAND_DZ)     both LONG-SLEEVED hoodie arms (cream cuffs) + round MITTENS (no thumb, no fingers: nothing can protrude)
//                                 + every held prop: THE SANDWICH, THE PHONE, THE FOLLOW SIGN (board + pole ONE piece)
// (nearer() is an exact homothety about the lens: the three layers look like one drawing; they only sort in depth: the lap in front of the
// sofa seat, the mittens in front of the puck / plate / cushion.)
// HAND LAW: mittens only. Every arm is a 3D 2-bone IK at EXACT lengths (cast_rl_limb solveArm), blends re-solve the IK with the mitten angle
// on the SHORTEST path (lerpAng) and a LIFT so transits travel at chest height or above. Hands never go below CHEST_MIN (the cushion top).
// Arms never cross the face: the elbows drop (poles down), the sandwich is held beside the face (screen-right), the phone below the chin.
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, EN_PAL, LIVING, BEAN_CARD_Z, FPS, FOLLOW_C, FOLLOW_W, FOLLOW_H, k1, cycSin, blinkAt, biteAt, lampAt, scrollAt, freezeAt, followAt,
  beanMoodAt, platePt, phoneRestPt, SWIPES, tagAt, pieAt,
} from "./story";
import { Card, unitW } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector } from "./cast_tn_kit";
import { cuteEye, EyeO } from "./cast_dm_eye";
import { drawPlate } from "./glyph";
import { puckTopAt } from "./body";

const P = EN_PAL;
export const SEAT_SC = 0.98;
/** BEAN's seated card (the LIVING origin on the plane z = BEAN_CARD_Z) */
export const SEAT_K: Card = { O: [LIVING[0], LIVING[1], LIVING[2] + BEAN_CARD_Z], S: SEAT_SC, yaw: 0, roll: 0 };
/** the layers' depth offsets (m toward the lens): the lap sits in front of the sofa seat's front edge, the hands in front of the lap */
export const LAP_DZ = 0.36, HAND_DZ = 0.42;
/** world metres on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + (wx - LIVING[0]) * UM, 975 - (wy - LIVING[1]) * UM];
const M = (m: number) => m * UM;

// ---------------- the body frame ----------------
/** the hip pivot (world, on the card plane) */
const HIP0: P2 = [-0.6, 0.56];
/** the head centre above the hip (m): BEAN_HEAD_SIT 1.30 */
const HEAD_UP = 0.74;
/** a body-frame point (bx across, by up the spine; lean phi + = the top toward screen-LEFT) -> card units */
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));
const SH_X = 0.155, SH_Y = 0.47;
/** the lowest a mitten may ever be (world y): the cushion top, chest height */
const CHEST_MIN = 0.86;

// ---------------- the mitten arm (3D IK at exact lengths, projected) ----------------
/** the mitten (hand-local: the wrist at 0,0, fingers toward -y): centre MC from the wrist, half-width MW, half-length ML */
const MW = M(0.04), ML = M(0.05), MC = M(0.048);
export type MArm = { S3: V3u; W3: V3u; pole: V3u; a: number; flat: number; S: P2; E: P2; W: P2; hk: number };
const solve = (J: Proj, S3: V3u, Wt: V3u, pole: V3u, a: number, flat: number): MArm => {
  const [E, W] = solveArm(S3, Wt, pole);
  return { S3, W3: Wt, pole, a, flat, S: J.pr(S3), E: J.pr(E), W: J.pr(W), hk: J.k(W[2]) };
};
/** the palm centre (card units) */
export const palmOf = (A: MArm): P2 => { const r = rotH([0, -MC], A.a); return [A.W[0] + A.hk * r[0], A.W[1] + A.hk * r[1]]; };
/** an arm whose PALM CENTRE lands exactly on card point Pc (CARD UNITS) at depth z (m toward the lens), mitten angle a */
const armTo = (J: Proj, S3: V3u, Pc: P2, z: number, a: number, pole: V3u, flat = 0): MArm => {
  // the palm is never below chest height
  const Pq: P2 = [Pc[0], Math.min(Pc[1], U(0, CHEST_MIN)[1])];
  const hk = J.k(M(z)), r = rotH([0, -MC], a);
  return solve(J, S3, J.un([Pq[0] - hk * r[0], Pq[1] - hk * r[1]], M(z)), pole, a, flat);
};
/** blend two arm poses: shoulder + wrist target + pole blend, the IK is re-solved (never shrinks), the mitten angle on the SHORTEST path, the
 *  transit LIFTED (m) so it travels at chest height or above */
const mixArm = (J: Proj, a: MArm, b: MArm, u: number, lift = 0.03): MArm => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const W = mix3u(a.W3, b.W3, u), up = lift * Math.sin(Math.PI * u) * UM;
  return solve(J, mix3u(a.S3, b.S3, u), [W[0], W[1] - up, W[2]], mix3u(a.pole, b.pole, u), lerpAng(a.a, b.a, u), lerp(a.flat, b.flat, u));
};

// ---------------- props ----------------
/** THE SANDWICH (world size m) */
const SW_W = 0.3, SW_H = 0.19;
export type Sandwich = { c: P2; k: number; rot: number; flat: number; bites: number; fresh: number } | null;
/** THE PHONE (world size m) */
const PH_W = 0.105, PH_H = 0.18;
export type Phone = { c: P2; k: number; rot: number; flat: number; screen: number; swipe: number; s: number } | null;
export type Sign = { grip: P2; s: number; pf: number } | null;

// ---------------- the face ----------------
type E1 = Omit<EyeO, "sd" | "skin">;
type Mouth = { kind: "curve"; pts: P2[] } | { kind: "o"; k: number; big: number } | { kind: "grin"; k: number };
const MY = 0.45 * B_A, MN = 13;
const curve = (w: number, d: (u: number) => number): Mouth => {
  const pts: P2[] = [];
  for (let i = 0; i < MN; i++) { const u = (i / (MN - 1)) * 2 - 1; pts.push([u * w, MY + d(u)]); }
  return { kind: "curve", pts };
};
const dSmile = (u: number) => 3 + 9 * (1 - u * u);
const dFlat = (u: number) => 6 + 1.5 * u * u;
const dFrown = (u: number, ph: number) => 12 - 10 * (1 - u * u) + 2.4 * Math.sin(4 * Math.PI * u + ph) * (0.4 + 0.6 * Math.abs(u));
const dSigh = (u: number) => 7 + 5 * u * u;

export type BeanSeat = {
  f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; brows: [number, number]; mouth: Mouth; blush: number; gloss: number;
  armR: MArm; armL: MArm; sand: Sandwich; phone: Phone; sign: Sign; sweat: number;
};

/** the FOLLOW grip (world, card plane) + the board offset from the grip (m): the pole straight up beside his head (clear of it), the board at
 *  FOLLOW_C (its left third over the pole) */
const GRIP_W: P2 = [-0.86, 0.985], BOARD_D: P2 = [FOLLOW_C[0] - -0.84, FOLLOW_C[1] - 0.985];

/** the world point X (3D) seen on the card plane (card units) + its depth (m toward the lens from the plane) */
const onCard = (J: Proj, X: V3): [P2, number] => { const q = J.w3(X); return [J.pr(q), q[2] / UM]; };

export const beanSeatState = (t: number, J: Proj, lt: number): BeanSeat => {
  const f = Math.round(t * FPS * 1000) / 1000, sh3 = f >= 544;
  const Bt = biteAt(t), Md = beanMoodAt(t), Lm = lampAt(t), Sc = scrollAt(t), Fz = freezeAt(t), Fo = followAt(t), Bl = blinkAt(t), Tg = tagAt(t);
  const br = 0.005 * cycSin(f, 1) * (1 - 0.6 * Fz.stare);
  // ---------------- THE LEAN (the side table: the plate, the puck, the phone; the morning tap + the fresh sandwich) ----------------
  // the hook: a recoil (the torso leans screen-RIGHT toward the sandwich arms, the head pulls back screen-left); the side table: a big
  // lean screen-LEFT (the torso tips toward the side table so the reach stays a short bent arm)
  const recoil = sh3 ? k1(f, [[772, 0], [782, 1]]) : 1 - k1(f, [[56, 0], [80, 1]]);
  const side = sh3 ? k1(f, [[747, 0], [753, 1], [764, 1], [774, 0]]) : k1(f, [[288, 0], [298, 1], [318, 1], [328, 0]]);
  const jawK = Tg.jaw;
  const phi = -0.1 * sm(recoil) + (sh3 ? 0.3 : 0.46) * sm(side) - 0.02 * Md.horror + 0.015 * Md.resigned;
  const hip: P2 = [HIP0[0] - 0.1 * sm(side), HIP0[1] - 0.006 * Md.resigned + br * 0.4];
  // ---------------- THE FACE ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }, { lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }];
  let brows: [number, number] = [0, 0], blush = 0.3, gloss = 0.45, mouth: Mouth = curve(18, dSmile);
  let headDx = 0, headDy = 0, tilt = 0;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k), glassy: lerp(e.glassy ?? 0, o.glassy ?? e.glassy ?? 0, k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  const ph = 2 * Math.PI * (f / 26);
  if (!sh3) {
    // proud "only two percent": a smug little smile, looking at us
    if (Md.proud > 0.001) { setEyes({ bot: 0.16, wide: 0.3, look: [0.05, 0] }, Md.proud); setBrows([-6, -9], Md.proud); mouth = curve(20, dSmile); blush = lerp(blush, 0.55, Md.proud); }
    // horror: Brainy steals a whole slice (eyes wide on the pie, a wobbly frown, brows knotted up in the middle)
    if (Md.horror > 0.001) { const k = Md.horror; setEyes({ bot: 0, wide: 0.95, look: [0.75, -0.25] }, k); setBrows([-15, 3], k); gloss = lerp(gloss, 0.9, k); if (k > 0.2) mouth = curve(lerp(14, 20, k), (u) => dFrown(u, ph)); }
    // resigned "every single day": a flat sigh, brows sagging, eyes round (never half-lids), glancing at the calendar (screen-right)
    if (Md.resigned > 0.001) { const k = Md.resigned; setEyes({ bot: 0.1, wide: 0.12, look: [0.7, -0.12] }, k); setBrows([-9, 11], k); if (k > 0.2) mouth = curve(16, dSigh); headDy -= 0.01 * k; }
    // the jaw drop at the price tag: eyes HUGE, brows way up, a tall plum "O"
    if (jawK > 0.001) { setEyes({ bot: 0, wide: 1.05, look: [0.45, -0.55] }, sm(jawK * 1.5)); setBrows([-17, -15], jawK); gloss = Math.max(gloss, 0.95 * jawK); if (jawK > 0.12) mouth = { kind: "o", k: jawK, big: 1 }; headDy -= 0.012 * jawK; }
    // cosy: the lamp + the phone (a content little smile, eyes soft on the glowing phone)
    if (Md.cosy > 0.001) { setEyes({ bot: 0.18, wide: 0.15, look: [0.02, 0.6] }, Md.cosy); setBrows([-4, -6], Md.cosy); mouth = curve(16, dSmile); blush = lerp(blush, 0.55, Md.cosy); }
    // the side-table business: eyes follow the hand (screen-left, down)
    if (side > 0.001 && Md.cosy < 0.5) setEyes({ look: [-0.75, 0.35] }, sm(side) * (1 - Md.cosy));
  } else {
    // blank scrolling: eyes on the phone, a tiny flat mouth, glassy (cute)
    if (Md.blank > 0.001) { setEyes({ bot: 0.06, wide: 0.2, look: [0.02, 0.62], glassy: 0.45 }, Md.blank); mouth = curve(9, dFlat); blush = 0.2; headDy -= 0.008 * Md.blank; tilt += 0.03 * Md.blank; }
    // SCROLLING: the head DROPS + tips toward the phone, eyes down on it; THE TURN (612-620) lifts + straightens it to the lens
    const dn = f >= 544 ? k1(f, [[544, 1], [612, 1], [620, 0]]) : 0;
    if (dn > 0.001) { const d = sm(dn); headDy -= 0.03 * d; tilt += 0.11 * d; setEyes({ look: [0.05, 0.75], bot: 0.1 }, d * (1 - sm(Fz.turn))); }
    // THE SCROLL FREEZE: the head turns to the LENS (612-628) and holds a DEAD-STILL deadpan stare
    const tu = sm(Fz.turn), st = Fz.stare;
    if (Fz.turn > 0.001) {
      setEyes({ bot: 0.04, wide: 0.45, look: [0, 0], glassy: 0 }, tu); headDy = lerp(headDy, 0, tu); tilt = lerp(tilt, 0, tu);
      setBrows([-2, -3], tu); gloss = lerp(gloss, 0.85, tu); mouth = curve(lerp(9, 8, st), dFlat); blush = 0.18;
    }
    // FOLLOW: a proud friendly grin (brows UP, a happy squint) + a nod
    const g = Fo.grin;
    if (g > 0.001) { setEyes({ bot: 0.14, wide: 0.5, look: [0, 0] }, g); setBrows([-10, -14], g); blush = lerp(blush, 0.65, g); gloss = lerp(gloss, 0.45, g); mouth = g > 0.12 ? { kind: "grin", k: g } : curve(18, dSmile); headDy += 0.016 * Fo.nod; tilt += 0.03 * Fo.nod; }
    // the morning: eyes follow the hand to the puck / the plate
    if (side > 0.001) setEyes({ look: [-0.75, 0.35], bot: 0.06, wide: 0.4 }, sm(side));
  }
  // SHOCKED (the bite; frame 0 = the loop's end): eyes wide up at Brainy's chomp (screen-right, up), brows up, an "o"
  if (Md.shock > 0.001) {
    const k = sm(Md.shock);
    setEyes({ bot: 0, wide: 1.0, look: [0.55, -0.55], glassy: 0 }, k); setBrows([-15, -13], k); gloss = lerp(gloss, 0.9, k);
    if (k > 0.15) mouth = { kind: "o", k: 0.7 + 0.15 * Math.max(0, Bt.chomp), big: 0 };
    blush = lerp(blush, 0.3, k);
  }
  // the head recoils from the bite (screen-left, tipping back)
  headDx -= 0.075 * sm(recoil); tilt -= 0.07 * sm(recoil);
  // the side-table lean: the head follows the body, tipped a touch less (he keeps his eyes on the hand)
  tilt -= 0.16 * sm(side);
  // blinks (never in the meme stare)
  const bl = Fz.stare > 0.01 ? 0 : Bl.any;
  eyes = eyes.map((e) => ({ ...e, lid: Math.max(e.lid, bl) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0] + M(headDx), hb[1] - M(headDy)];
  const tiltAll = -phi * 0.65 + tilt + jawK * 0.0;

  // ---------------- THE ARMS ----------------
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5), M(0.03));
  const SR = S3(-1), SL = S3(1);
  const B = (bx: number, by: number): P2 => bodyU(hip, phi, bx, by);
  // poles (card units: x right, y DOWN, z toward the lens): the elbows drop + out
  const PR: V3u = [-0.6, 1, 0.35], PL: V3u = [0.6, 1, 0.35];
  // REST: both mittens lying ON TOP of the cushion at chest height, pointing inward
  // (a plump round mitten lined up WITH the forearm + its cuff: never a pointing paddle)
  const alongArm = (S: V3u, P: P2, a0: number, pole: V3u) => {
    let A = armTo(J, S, P, 0.16, a0, pole, 0);
    for (let i = 0; i < 2; i++) A = armTo(J, S, P, 0.16, Math.atan2(A.W[0] - A.E[0], -(A.W[1] - A.E[1])), pole, 0);
    return A;
  };
  const restR = alongArm(SR, B(-0.1, 0.33), 1.25, PR), restL = alongArm(SL, B(0.1, 0.33), -1.25, PL);

  // ---- THE SANDWICH: its centre (card) by the beat; the mittens hold its two lower corners ----
  let sand: Sandwich = null;
  const swHi = U(-0.2, 1.335), swChest = U(-0.43, 0.98);
  const [plateC, plateZ] = onCard(J, platePt());
  const plateTop: P2 = [plateC[0], plateC[1] - M(0.03)];
  const freshK = sh3 ? k1(f, [[753, 0], [757, 1]]) : 1;
  // sandwich position + who holds it
  let swC: P2 = swChest, holdL = 1, holdR = 1, swOn = 1, swFlat = 0, swZ = 0.16;
  if (!sh3) {
    swC = mixP(swHi, swChest, sm(1 - Bt.high));
    // THE BREATH: it goes onto the plate (296-304): both mittens carry it screen-left; the far (LEFT) mitten lets go at 299, the RIGHT sets it down
    const dn = k1(f, [[294, 0], [304, 1]]);
    if (dn > 0) { swC = mixP(swC, plateTop, sm(dn)); swFlat = sm(k1(f, [[300, 0], [304, 1]])); swZ = lerp(0.16, plateZ, sm(dn)); holdL = 1 - k1(f, [[296, 0], [300, 1]]); holdR = 1 - k1(f, [[304, 0], [306, 1]]); }
    sand = { c: swC, k: 1, rot: 0.04 * Math.sin(Math.PI * dn), flat: swFlat, bites: Bt.bites, fresh: 0 };
  } else {
    // THE NEXT MORNING: a FRESH sandwich appears on the plate (753-757, sparkle 758), the RIGHT mitten picks it up 760-766, the LEFT joins,
    // up to the chest by 770, to the mouth (beside the face) by 780 = frame 0
    const up = k1(f, [[760, 0], [770, 1]]), hi = Bt.high;
    swOn = f >= 753 ? freshK : 0;
    swC = mixP(plateTop, swChest, sm(up)); swC = mixP(swC, swHi, sm(hi));
    swFlat = 1 - sm(k1(f, [[760, 0], [764, 1]])); swZ = lerp(plateZ, 0.16, sm(up));
    holdR = k1(f, [[758, 0], [760, 1]]); holdL = k1(f, [[764, 0], [768, 1]]);
    if (swOn > 0.001) sand = { c: swC, k: swOn, rot: 0.04 * Math.sin(Math.PI * up), flat: swFlat, bites: 0, fresh: Bt.fresh };
    else sand = null;
  }
  const swW = M(SW_W), swH = M(SW_H);
  const sandR = (c: P2): MArm => armTo(J, SR, ([c[0] - swW * 0.26, c[1] + swH * 0.42]), swZ + 0.02, 0.3, PR, 0);
  const sandL = (c: P2): MArm => armTo(J, SL, ([c[0] + swW * 0.2, c[1] + swH * 0.42]), swZ + 0.02, -0.3, PL, 0);

  // ---- THE PHONE ----
  let phone: Phone = null;
  const [phRestC, phRestZ] = onCard(J, phoneRestPt());
  const phUp = U(-0.6, 0.985), phLow = U(-0.6, 0.93);
  let armR = restR, armL = restL;
  let sign: Sign = null;
  if (!sh3) {
    // ---- shot 1 ----
    armR = mixArm(J, restR, sandR(swC), sm(holdR), 0.04); armL = mixArm(J, restL, sandL(swC), sm(holdL), 0.04);
    // the puck TAP (his RIGHT flat mitten DOWN on the puck: press 304-320)
    const [pk, pz] = onCard(J, puckTopAt(t));
    const tapA = -1.45;
    const tapUp = armTo(J, SR, ([pk[0] + M(0.015), pk[1] - M(0.07)]), pz + 0.02, tapA, PR, 1);
    const tapDn = armTo(J, SR, ([pk[0] + M(0.015), pk[1] - M(0.012)]), pz + 0.02, tapA, PR, 1);
    const tapArm = mixArm(J, tapUp, tapDn, sm(Lm.press), 0);
    const toTap = k1(f, [[304, 0], [308, 1], [316, 1], [318, 0]]);
    if (toTap > 0.001) armR = mixArm(J, armR, tapArm, sm(toTap), 0.03);
    // THE PHONE: on the side table, picked up by the RIGHT mitten (318-322), up to his chest, the LEFT joins (321-324)
    const lift = k1(f, [[320, 0], [326, 1]]);
    const phC = mixP(phRestC, phUp, sm(lift)), phZ = lerp(phRestZ + 0.01, 0.16, sm(lift));
    phone = { c: phC, k: 1, rot: lerp(0.5, 0, sm(lift)), flat: 1 - sm(k1(f, [[320, 0], [323, 1]])), screen: Sc.screen, swipe: 0, s: 1 };
    const phR = armTo(J, SR, ([phC[0] - M(PH_W * 0.5), phC[1] + M(0.03)]), phZ + 0.02, 0.3, PR, 0);
    const phL = armTo(J, SL, ([phC[0] + M(PH_W * 0.5), phC[1] + M(0.03)]), phZ + 0.02, -0.3, PL, 0);
    if (f >= 316) {
      armR = mixArm(J, tapArm, phR, sm(k1(f, [[316, 0], [320, 1]])), 0.02);
      armL = mixArm(J, restL, phL, sm(k1(f, [[320, 0], [325, 1]])), 0.03);
    }
  } else {
    // ---- shot 3 ----
    const lowK = sm(Fz.lower);
    const phC = mixP(phUp, phLow, lowK);
    const held = Sc.held;
    const phR = armTo(J, SR, ([phC[0] - M(PH_W * 0.5), phC[1] + M(0.03)]), 0.18, 0.3, PR, 0);
    const phL0 = armTo(J, SL, ([phC[0] + M(PH_W * 0.5), phC[1] + M(0.03)]), 0.18, -0.3, PL, 0);
    // THE SWIPE: his LEFT flat mitten slides UP the screen (4 frames per swipe, never overlapping), back to the edge
    let sw = 0, swu = 0;
    for (const s of SWIPES) if (f >= s && f < s + 4) { swu = (f - s) / 4; sw = Math.sin(Math.PI * swu); }
    const swP = mixP([phC[0] + M(0.012), phC[1] + M(0.065)], [phC[0] + M(0.012), phC[1] - M(0.08)], sm(swu));
    const swArm = armTo(J, SL, swP, 0.2, -0.55, PL, 1);
    const phL = mixArm(J, phL0, swArm, sw, 0);
    // FOLLOW: the LEFT mitten lets go of the phone (686-690) back to the cushion; the RIGHT carries the phone to the grip spot (686-694), the
    // phone morphs into the FOLLOW sign (692-698) in his fist; the POOF (745-753); then the morning tap + the fresh sandwich
    const toGrip = k1(f, [[686, 0], [694, 1]]), letL = k1(f, [[686, 0], [690, 1]]);
    const gripA = armTo(J, SR, U(GRIP_W[0], GRIP_W[1] + 0.006 * Fo.nod), 0.12, 0.05, PR, 0);
    armR = mixArm(J, phR, gripA, sm(toGrip), 0.02);
    const gripPalm = palmOf(armR);
    armL = mixArm(J, phL, restL, sm(letL), 0.03);
    const phAtHand = palmOf(armR);
    const phK = 1 - k1(f, [[692, 0], [696, 1]]);
    const phCen = toGrip > 0 ? mixP(phC, [phAtHand[0] + M(PH_W * 0.45), phAtHand[1] - M(0.03)], sm(toGrip)) : phC;
    if (held > 0.001 && phK > 0.001) phone = { c: phCen, k: 1, rot: -0.12 * sm(toGrip), flat: 0, screen: Sc.screen, swipe: sw, s: phK };
    // the sign: ONE piece (board + pole) scaling about the fist; the poof shrinks it about the board centre
    const sgS = Fo.sign > 0.001 ? Math.min(Fo.sign, 1.08) : 0;
    // THE POOF: the whole sign (board + pole, ONE piece) shrinks fast toward the BOARD centre 743.5-745.5, inside the cloud (fx)
    const shk = k1(f, [[743.5, 0], [744, 0.6], [745, 0.9], [745.5, 1]]);
    if (f >= 692 && f < 745.5 && sgS > 0.02) sign = { grip: gripPalm, s: shk > 0 ? 1 : sgS, pf: shk };
    // the morning: the RIGHT mitten from the grip to the puck (746-754), presses (lampAt.press 750-762), to the fresh sandwich (758-760)
    const [pk, pz] = onCard(J, puckTopAt(t));
    const tapUp = armTo(J, SR, ([pk[0] + M(0.015), pk[1] - M(0.07)]), pz + 0.02, -1.45, PR, 1);
    const tapDn = armTo(J, SR, ([pk[0] + M(0.015), pk[1] - M(0.012)]), pz + 0.02, -1.45, PR, 1);
    const tapArm = mixArm(J, tapUp, tapDn, sm(Lm.press), 0);
    const toTap = k1(f, [[750, 0], [754, 1]]);
    if (toTap > 0.001) armR = mixArm(J, armR, tapArm, sm(toTap), 0.04);
    // the phone is back on the side table for the next evening (it fades in under the poof)
    if (f >= 753) phone = { c: phRestC, k: 1, rot: 0.5, flat: 1, screen: 0, swipe: 0, s: sm(k1(f, [[753, 0], [757, 1]])) };
    if (f >= 757) {
      armR = mixArm(J, tapArm, sandR(swC), sm(k1(f, [[757, 0], [760, 1]])), 0.03);
      armL = mixArm(J, restL, sandL(swC), sm(holdL), 0.04);
    }
  }
  return {
    f, lt, hip, phi, hc, tilt: tiltAll, br, head: h, eyes, brows, mouth, blush, gloss, armR, armL, sand, phone, sign, sweat: 0,
  };
};
void pieAt;
/** (memo) BEAN's state for the shot camera C + his head centre (world) + its tilt: Brainy rides the drawn head */
const seatMemo = new Map<string, BeanSeat & { hcW: V3; tiltW: number }>();
export const seatAt = (t: number, C: V3, lt = -2.3) => {
  const key = `${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}|${lt}`;
  const hit = seatMemo.get(key);
  if (hit) return hit;
  const s = beanSeatState(t, projector(SEAT_K, C), lt), o = { ...s, hcW: unitW(SEAT_K, s.hc), tiltW: s.tilt };
  seatMemo.set(key, o); if (seatMemo.size > 96) seatMemo.delete(seatMemo.keys().next().value as string);
  return o;
};

// ---------------- drawing ----------------
const MOUTH_C = "#5a1424";
const drawMouth = (p: Pen, m: Mouth) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  switch (m.kind) {
    case "curve": p.stroke(m.pts, 6.5); break;
    case "o": { const k = cl01(m.k), b = m.big; p.ell(0, MY + 8 + 10 * b * k, 5 + 8 * k + 6 * b * k, 6 + 10 * k + 16 * b * k, MOUTH_C, 5); break; }
    case "grin": {
      const k = cl01(m.k), w = 24 + 8 * k, lo = 6 + 16 * k;
      if (k < 0.12) { p.stroke(thru([-w, MY + 2], [0, MY + 13], [w, MY + 2], 10), 6.5); break; }
      const m2: P2[] = [...thru([-w, MY - 2], [0, MY + 5], [w, MY - 2], 12), ...thru([w, MY - 2], [0, MY + lo + 8], [-w, MY - 2], 12).slice(1)];
      p.poly(m2, MOUTH_C, 0); p.clip(m2, () => p.poly(rrect(-w - 4, MY - 8, w + 4, MY + 6 + 2 * k, 3), WHITE, 0)); p.poly(m2, null, 5);
      for (const sd of [-1, 1]) p.arc(sd * (w + 3), MY - 4, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3); break;
    }
  }
};
/** the hoodie torso (body frame): a soft rounded hoodie, the hood rolled behind the neck, a centre seam, a little shade */
const torso = (p: Pen, s: BeanSeat) => {
  const c = bodyU(s.hip, s.phi, 0, 0.25 + s.br * 0.3), RX = M(0.205), RY = M(0.27);
  local(p, c[0], c[1], -s.phi, () => {
    // the hood (behind the neck)
    const hood = blobPts(0, -RY * 0.92, { a: M(0.15), b: M(0.075), nTop: 2.2, nBot: 2.6, egg: 0, asym: 0, rot: 0, noise: 0.01, seed: 4 }, 48);
    p.shadedFill(hood, P.hoodie, P.hoodieDk, s.lt, M(0.15), 0.45); p.inkRing(hood, 5, 6, 0.4);
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.0, nBot: 3.0, egg: 0.1, asym: 0, rot: 0, noise: 0.008, seed: 31 }, 64);
    p.shadedFill(pts, P.hoodie, P.hoodieDk, s.lt, RX, 0.42);
    p.clip(pts, () => {
      p.stroke(thru([0, -RY * 0.72], [2, 0], [0, RY], 8), 3.2, rgba(P.hoodieDk, 0.7));
      // the neckline (a cream rib) under the chin
      p.stroke(thru([-M(0.07), -RY * 0.9], [0, -RY * 0.74], [M(0.07), -RY * 0.9], 10), 10, P.hoodCuff);
      p.stroke(thru([-M(0.07), -RY * 0.9], [0, -RY * 0.74], [M(0.07), -RY * 0.9], 10).map(([x, y]) => [x, y + 6] as P2), 3, rgba(P.hoodieDk, 0.6));
    });
    p.inkRing(pts, 5, 6, 0.4);
  });
  const nk = bodyU(s.hip, s.phi, 0, 0.53);
  local(p, nk[0], nk[1], -s.phi, () => p.poly(rrect(-M(0.05), -M(0.05), M(0.05), M(0.04), 12), SKIN_B, 4.5));
};
/** the lap: the folded teal BLANKET (draping over the seat front, a fold band, soft stitch lines) + the plump yellow CUSHION on it */
const lap = (p: Pen, s: BeanSeat) => {
  const dx = M(-0.03 * s.phi);
  // the shins (joggers) + fuzzy socks below the drape, feet on the floor in front of the sofa
  for (const [x, sd] of [[-0.7, -1], [-0.5, 1]] as [number, number][]) {
    const k0 = U(x, 0.36), a0 = U(x + sd * 0.01, 0.1);
    p.g.lineCap = "round"; p.stroke([[k0[0] + dx, k0[1]], [a0[0] + dx, a0[1]]], M(0.1) + 10, INK); p.stroke([[k0[0] + dx, k0[1]], [a0[0] + dx, a0[1]]], M(0.1), P.jog);
    p.stroke([[k0[0] + dx + M(0.025), k0[1]], [a0[0] + dx + M(0.025), a0[1]]], 3, rgba(P.jogDk, 0.6));
    const ft = U(x + sd * 0.025, 0.055);
    const sock = blobPts(ft[0] + dx, ft[1], { a: M(0.075), b: M(0.048), nTop: 2.2, nBot: 3, egg: 0, asym: 0, rot: sd * 0.12, noise: 0.02, seed: 9 + sd }, 40);
    p.shadedFill(sock, P.hoodCuff, "#d8c0a8", s.lt, M(0.07), 0.4); p.inkRing(sock, 4.5, 5, 0.4);
    p.stroke(thru([ft[0] + dx - M(0.06), ft[1] - M(0.015)], [ft[0] + dx, ft[1] - M(0.03)], [ft[0] + dx + M(0.06), ft[1] - M(0.015)], 8), 5, rgba(P.hoodie, 0.8));
  }
  // THE BLANKET: tucked at his waist, over both knees (two soft bumps), draping down over the seat front to a wavy fringed hem
  const x0 = U(-0.9, 0)[0] + dx, x1 = U(-0.3, 0)[0] + dx, yT = U(0, 0.63)[1], yK = U(0, 0.5)[1], yB = U(0, 0.3)[1], xm = (x0 + x1) / 2;
  const hem: P2[] = [];
  for (let i = 0; i <= 16; i++) { const x = x1 - ((x1 - x0) * i) / 16; hem.push([x + M(0.02) * Math.sin(i * 0.9), yB + M(0.018) * Math.sin(i * 1.7) + M(0.03) * Math.sin((Math.PI * i) / 16)]); }
  const bl: P2[] = [...thru([x0 + M(0.04), yT], [xm, yT - M(0.025)], [x1 - M(0.04), yT], 14), ...thru([x1 - M(0.04), yT], [x1 + M(0.015), yK - M(0.02)], [x1 + M(0.01), yB], 10).slice(1), ...hem.slice(1),
    ...thru([x0, yB], [x0 - M(0.015), yK - M(0.02)], [x0 + M(0.04), yT], 10).slice(1, -1)];
  p.shadedFill(bl, P.blanket, P.blanketDk, s.lt, (x1 - x0) / 2, 0.45);
  p.clip(bl, () => {
    // the knees: two soft highlights + a shaded valley between them
    for (const kx of [-0.7, -0.5]) { const k = U(kx, 0.5); p.ell(k[0] + dx, k[1] - M(0.02), M(0.1), M(0.05), rgba(WHITE, 0.22), 0); }
    const v = U(-0.6, 0.48); p.stroke(thru([v[0] + dx, yK - M(0.04)], [v[0] + dx + 4, yK + M(0.05)], [v[0] + dx - 2, yB], 8), 6, rgba(P.blanketDk, 0.55));
    // a soft plaid (lighter teal bands + thin cream lines) so it reads as a woolly blanket
    for (let i = -6; i <= 6; i++) { const x = xm + i * M(0.1); p.stroke([[x, yT - 10], [x + 6, yB + 20]], M(0.035), rgba(WHITE, 0.12)); p.stroke([[x + M(0.03), yT - 10], [x + M(0.03) + 6, yB + 20]], 2.4, rgba(P.hoodCuff, 0.45)); }
    for (let j = 1; j <= 3; j++) { const y = yT + j * M(0.085); p.stroke(thru([x0, y], [xm, y - 5], [x1, y], 10), M(0.03), rgba(WHITE, 0.12)); p.stroke(thru([x0, y + M(0.025)], [xm, y + M(0.025) - 5], [x1, y + M(0.025)], 10), 2.4, rgba(P.hoodCuff, 0.45)); }
    // the folded band at the top + a cream stripe
    p.stroke(thru([x0, yT + M(0.04)], [xm, yT + M(0.02)], [x1, yT + M(0.04)], 12), 8, rgba(P.blanketDk, 0.7));
    p.stroke(thru([x0, yB - M(0.05)], [xm, yB - M(0.035)], [x1, yB - M(0.05)], 12), 7, rgba(P.hoodCuff, 0.85));
  });
  p.inkRing(bl, 5, 6, 0.4);
  // the fringe (short cream tassels on the hem)
  for (let i = 1; i < 16; i += 2) { const q = hem[i]; p.stroke([[q[0], q[1] + 2], [q[0] + 1, q[1] + M(0.03)]], 4.4, rgba(P.hoodCuff, 0.95)); }
  // THE CUSHION: hugged on the lap, its top at chest height (the REST mittens lie on it)
  const cc: P2 = [U(-0.6, 0)[0] + dx * 1.6, U(0, 0.745)[1]], cw = M(0.165), ch = M(0.115);
  const cu: P2[] = [];
  for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), e = 0.42; const x = Math.sign(c) * Math.abs(c) ** e, y = Math.sign(sn) * Math.abs(sn) ** e; const pinch = 1 - 0.07 * Math.abs(Math.sin(2 * a)); cu.push([cc[0] + x * cw * pinch, cc[1] + y * ch * pinch]); }
  p.shadedFill(cu, P.cushion, P.cushionDk, s.lt, cw, 0.45);
  p.clip(cu, () => {
    p.stroke(thru([cc[0] - cw, cc[1] - ch * 0.1], [cc[0], cc[1] + ch * 0.12], [cc[0] + cw, cc[1] - ch * 0.1], 12), 2.6, rgba(P.cushionDk, 0.6));
    p.ell(cc[0] - cw * 0.45, cc[1] - ch * 0.55, cw * 0.32, ch * 0.16, rgba(WHITE, 0.5), 0);
  });
  p.inkRing(cu, 5, 6, 0.4);
  p.ell(cc[0], cc[1] + ch * 0.05, 6, 6, P.cushionDk, 3);
};

/** a long hoodie sleeve: shoulder -> elbow -> cuff at the wrist (a cream cuff band); the mitten is drawn separately */
const SLV_W = M(0.09);
const sleeve = (p: Pen, A: MArm) => {
  const S = A.S, E = A.E, W = A.W, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const path = Math.hypot(E[0] - mixP(S, W, 0.5)[0], E[1] - mixP(S, W, 0.5)[1]) < 1 ? [S, E, W] : thru(S, E, W, 14);
  const k = (A.hk + 1) / 2;
  p.stroke(path, SLV_W * k + 10, INK); p.stroke(path, SLV_W * k, P.hoodie);
  p.stroke(path.slice(Math.floor(path.length * 0.5)).map(([x, y]) => [x + 3, y + 5] as P2), SLV_W * 0.26, rgba(P.hoodieDk, 0.4));
  // the cuff band at the wrist
  const d: P2 = [W[0] - E[0], W[1] - E[1]], dl = Math.hypot(d[0], d[1]) || 1, u: P2 = [d[0] / dl, d[1] / dl], n: P2 = [-u[1], u[0]], cw = SLV_W * A.hk * 0.56;
  const c0: P2 = [W[0] - u[0] * M(0.035) * A.hk, W[1] - u[1] * M(0.035) * A.hk];
  p.poly([[c0[0] + n[0] * cw, c0[1] + n[1] * cw], [W[0] + n[0] * cw, W[1] + n[1] * cw], [W[0] - n[0] * cw, W[1] - n[1] * cw], [c0[0] - n[0] * cw, c0[1] - n[1] * cw]], P.hoodCuff, 4);
};
/** the MITTEN: one round paddle (no thumb, no fingers), flat 0 = plump (holding) .. 1 = a flatter paddle (tap / swipe) */
const mitten = (p: Pen, A: MArm) => {
  local(p, A.W[0], A.W[1], A.a, () => {
    const w = MW * (1 - 0.1 * A.flat), l = ML * (1 + 0.06 * A.flat);
    const pts: P2[] = [];
    for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a); const e = 0.8; pts.push([Math.sign(c) * Math.abs(c) ** e * w * (sn > 0 ? 0.92 : 1), -MC + Math.sign(sn) * Math.abs(sn) ** e * l]); }
    p.shadedFill(pts, SKIN_B, "#e8a888", -2.3, w, 0.35);
    p.ell(-w * 0.3, -MC - l * 0.4, w * 0.28, l * 0.18, rgba(WHITE, 0.45), 0);
    p.poly(pts, null, 4.6);
  }, A.hk);
};

/** THE SANDWICH (centre c, card units): two golden bread slices, cheese, tomato, lettuce frill; bite marks on its top-right corner */
const drawSandwich = (p: Pen, s: NonNullable<Sandwich>) => {
  const w = M(SW_W), h = M(SW_H), g = p.g;
  local(p, s.c[0], s.c[1], s.rot, () => {
    // the bite marks: scallops cut out of the top-right corner (evenodd holes)
    const bites: [number, number, number][] = [];
    if (s.bites >= 1) bites.push([-w * 0.2, -h * 0.52, h * 0.3], [-w * 0.03, -h * 0.56, h * 0.24]);
    if (s.bites >= 2) bites.push([-w * 0.36, -h * 0.5, h * 0.24], [w * 0.12, -h * 0.57, h * 0.2]);
    const clipBites = (fn: () => void) => {
      if (!bites.length) { fn(); return; }
      g.save(); g.beginPath(); g.rect(-w, -h * 1.5, w * 2, h * 3);
      for (const [x, y, r] of bites) { g.moveTo(x + r, y); g.arc(x, y, r, 0, Math.PI * 2, true); }
      g.clip("evenodd"); fn(); g.restore();
    };
    const sy = 1 - 0.5 * s.flat;
    local(p, 0, 0, 0, () => {
      clipBites(() => {
        // bottom bread, fillings, top bread
        p.poly(rrect(-w * 0.5, h * 0.1, w * 0.5, h * 0.5, h * 0.16), P.bread, 5);
        p.poly(rrect(-w * 0.49, h * 0.32, w * 0.49, h * 0.46, h * 0.07), rgba(P.breadDk, 0.35), 0);
        const lt: P2[] = [];
        for (let i = 0; i <= 14; i++) { const x = -w * 0.54 + (w * 1.08 * i) / 14; lt.push([x, h * 0.12 + (i % 2 ? h * 0.1 : 0)]); }
        p.poly([[-w * 0.54, -h * 0.02], [w * 0.54, -h * 0.02], ...lt.reverse()], P.lettuce, 4);
        p.poly(rrect(-w * 0.46, -h * 0.08, w * 0.46, h * 0.06, h * 0.05), P.tomato, 4);
        p.poly([[-w * 0.5, -h * 0.12], [w * 0.5, -h * 0.12], [w * 0.42, h * 0.02], [w * 0.2, -h * 0.02], [-w * 0.1, h * 0.04], [-w * 0.46, -h * 0.02]], P.cheese, 4);
        const top = rrect(-w * 0.52, -h * 0.5, w * 0.52, -h * 0.1, h * 0.2);
        p.shadedFill(top, P.bread, P.breadDk, -2.3, w * 0.5, 0.3); p.poly(top, null, 5);
        p.stroke(thru([-w * 0.44, -h * 0.42], [0, -h * 0.47], [w * 0.44, -h * 0.42], 10), 5, rgba(P.crust, 0.7));
        for (const [x, y] of [[-0.25, -0.3], [-0.05, -0.34], [0.15, -0.28], [-0.15, -0.22]] as P2[]) p.ell(x * w, y * h, 3.2, 2, rgba("#fff4dc", 0.9), 0);
      });
      // the bite edges (an ink scallop where the gaps are)
      for (const [x, y, r] of bites) { g.save(); g.beginPath(); g.rect(-w * 0.54, -h * 0.52, w * 1.08, h * 1.04); g.clip(); p.arc(x, y, r, r, 0, 360, 4.4); g.restore(); }
    }, 1, sy);
  }, s.k);
};
/** THE PHONE: a rounded dark slab; the screen ON = soft generic tiles on a light-blue glow (no logos, no text) */
const drawPhone = (p: Pen, ph: NonNullable<Phone>) => {
  const w = M(PH_W), h = M(PH_H);
  local(p, ph.c[0], ph.c[1], ph.rot, () => {
    const body = rrect(-w / 2, -h / 2, w / 2, h / 2, w * 0.18);
    p.poly(body, P.phone, 5);
    const sc = rrect(-w * 0.42, -h * 0.44, w * 0.42, h * 0.44, w * 0.1);
    p.poly(sc, P.phoneDk, 0);
    if (ph.screen > 0.01) alpha(p, ph.screen, () => {
      p.poly(sc, P.screen, 0);
      p.clip(sc, () => {
        const off = (ph.swipe > 0 ? ph.swipe : 0) * h * 0.3;
        const cols = [P.tileA, P.tileB, P.tileC, P.tileD, P.tileB, P.tileA, P.tileD, P.tileC];
        for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) {
          const x = -w * 0.34 + c * w * 0.36, y = -h * 0.4 + r * h * 0.23 - off;
          p.poly(rrect(x, y, x + w * 0.3, y + h * 0.18, w * 0.06), cols[(r * 2 + c) % 8], 0);
        }
        p.ell(-w * 0.2, -h * 0.3, w * 0.3, h * 0.08, rgba(WHITE, 0.25), 0);
      });
    });
    p.ell(0, -h * 0.47, w * 0.06, w * 0.02, rgba("#6a6a7a", 1), 0);
  }, ph.s, ph.s * (1 - 0.55 * ph.flat));
};
/** THE FOLLOW SIGN: the pink pill board on a short cream pole straight up out of his fist: ONE piece scaling about the grip */
const drawSign = (p: Pen, sg: NonNullable<Sign>) => {
  const grip = sg.grip, c = signCenter(grip, 1), w = M(FOLLOW_W), h = M(FOLLOW_H), o: P2 = sg.pf > 0 ? c : grip;
  local(p, o[0], o[1], 0, () => {
    p.g.translate(grip[0] - o[0], grip[1] - o[1]);
    const top: P2 = [0, c[1] - grip[1] + h * 0.45], b0: P2 = [0, M(0.03)];
    p.g.lineCap = "butt"; p.stroke([b0, top], M(0.026) + 9, INK); p.stroke([b0, top], M(0.026), "#fff4e4"); p.g.lineCap = "round";
    p.stroke([[b0[0] - M(0.006), b0[1]], [top[0] - M(0.006), top[1]]], 3, rgba(WHITE, 0.8));
    p.poly(rrect(c[0] - grip[0] - w / 2 + 6, c[1] - grip[1] - h / 2 + 8, c[0] - grip[0] + w / 2 + 6, c[1] - grip[1] + h / 2 + 8, h / 2, 10), rgba(INK, 0.22), 0);
    drawPlate(p.g, "FOLLOW", c[0] - grip[0], c[1] - grip[1], w, h, P.follow, P.followText);
  }, sg.pf > 0 ? Math.max(0.001, 1 - sg.pf) : sg.s);
};
/** the FOLLOW board centre (card units) for a grip + scale */
export const signCenter = (grip: P2, s: number): P2 => [grip[0] + M(BOARD_D[0]) * s, grip[1] - M(BOARD_D[1]) * s];
export const signC = (sg: NonNullable<Sign>): P2 => signCenter(sg.grip, sg.pf > 0 ? 1 : sg.s);

/** BODY layer: the torso + the head + the face */
export const drawBeanBody = (p: Pen, s: BeanSeat) => {
  const olS = p.ol; p.ol = 5;
  torso(p, s);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    for (const sd of [-1, 1]) p.ell(sd * 0.58 * B_A, 0.3 * B_A, 0.17 * B_A, 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    const eye = (sd: -1 | 1, e: E1) => {
      const w = cl01((e.wide ?? 0) - 0.35) / 0.7;
      local(p, sd * EYE_X, EYE_Y, 0, () => {
        cuteEye(p, 0, 0, { ...e, wide: Math.min(1, e.wide ?? 0), sd, skin: SKIN_B, iris: "#3a2214" });
        const k = s.gloss * cl01(1 - e.lid * 1.6);
        if (k > 0.02) alpha(p, k, () => { p.dot(-10, -11, 6.5, rgba(WHITE, 0.95)); p.dot(9, 9, 3, rgba(WHITE, 0.9)); });
      }, 1 + 0.22 * w);
    };
    eye(-1, s.eyes[0]); eye(1, s.eyes[1]);
    for (const sd of [-1, 1] as (-1 | 1)[]) {
      const e = sd < 0 ? s.eyes[0] : s.eyes[1], w = 1 + 0.22 * cl01(((e.wide ?? 0) - 0.35) / 0.7), by = EYE_Y - 30 * w - 12;
      const b = s.brows, a: P2 = [sd * (EYE_X - 21), by + b[0]], c: P2 = [sd * (EYE_X + 21), by + b[1]], m: P2 = [sd * EYE_X, (a[1] + c[1]) / 2 - 4];
      p.g.lineCap = "round"; p.stroke(thru(a, m, c, 10), 8.5);
    }
    drawMouth(p, s.mouth);
  }, HEAD_K);
  p.ol = olS;
};
/** LAP layer */
export const drawBeanLap = (p: Pen, s: BeanSeat) => { const olS = p.ol; p.ol = 5; lap(p, s); p.ol = olS; };
/** HANDS layer: the sleeves, the held props, the mittens (the gripping / pressing mitten over its prop) */
export const drawBeanHands = (p: Pen, s: BeanSeat) => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL); sleeve(p, s.armR);
  if (s.sand) drawSandwich(p, s.sand);
  if (s.phone) drawPhone(p, s.phone);
  if (s.sign) drawSign(p, s.sign);
  mitten(p, s.armL); mitten(p, s.armR);
  p.ol = olS;
};
/** card-unit bbox points per layer */
export const bodyPts = (s: BeanSeat): P2[] => {
  const a = HEAD_K * B_A * 1.6;
  return [U(-0.86, 0.5), U(-0.34, 0.5), bodyU(s.hip, s.phi, -0.25, 0.6), bodyU(s.hip, s.phi, 0.25, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.15], [s.hc[0] + a, s.hc[1] + a]];
};
export const lapPts = (): P2[] => [U(-1.0, -0.03), U(-0.2, 0.9)];
export const handPts = (s: BeanSeat): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.12), A.W[1] - M(0.12)], [A.W[0] + M(0.12), A.W[1] + M(0.12)]);
  if (s.sand) pts.push([s.sand.c[0] - M(SW_W * 0.6), s.sand.c[1] - M(SW_H * 0.7)], [s.sand.c[0] + M(SW_W * 0.6), s.sand.c[1] + M(SW_H * 0.7)]);
  if (s.phone) pts.push([s.phone.c[0] - M(0.12), s.phone.c[1] - M(0.14)], [s.phone.c[0] + M(0.12), s.phone.c[1] + M(0.14)]);
  if (s.sign) { const c = signC(s.sign); pts.push([c[0] - M(FOLLOW_W / 2 + 0.08), c[1] - M(FOLLOW_H / 2 + 0.08)], [c[0] + M(FOLLOW_W / 2 + 0.08), c[1] + M(FOLLOW_H / 2 + 0.08)], s.sign.grip); }
  return pts;
};
/** (contracts) head-local point -> card units */
export const headPt = (s: BeanSeat, v: P2): P2 => { const x = v[0] * HEAD_K, y = v[1] * HEAD_K, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]; };
export const MOUTH_HY = MY;
