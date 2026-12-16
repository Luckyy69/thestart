// OWNER: agent c (cast). BEAN IN HIS PLANE SEAT for "Planefood" (shots 1, 3, 5 = THE CABIN): ONE seated character drawn on THREE
// camera-exact layers of the same card (the plane z = BEAN_CARD_Z, yaw 0; card units = world metres x UM: x = 300 + wx * UM, y = 975 - wy * UM,
// so every drawn point IS its world point on that plane, and contract points (the meal, the cup rest, the window) are projected onto it
// exactly for the shot camera):
//   BODY  (z = BEAN_CARD_Z)       the hoodie torso + hood, the head (rlHead: the name BEAN, messy brown hair, his normal RED nose) + CUTE
//                                 CARTOON EYES
//   LAP   (nearer by LAP_DZ)      the joggers + shins + socks on the seat + THE SEATBELT: a FLAT strap across his lap with a flat round-cornered
//                                 buckle plate (never stick-shaped; mostly hidden by the tray table)
//   HANDS (nearer by HAND_DZ)     both LONG-SLEEVED hoodie arms (cream cuffs) + round MITTENS (no thumb, no fingers: nothing can protrude)
//                                 + every held prop: THE FORK (shot 1 + THE LOOP: at his MOUTH / chest, never pointing up), THE TOMATO
//                                 JUICE GLASS (shot 5: at chest, the sip at his mouth (NO straw), THE RAISE at shoulder height), THE FOLLOW
//                                 SIGN (board + pole ONE piece)
// (nearer() is an exact homothety about the lens: the three layers look like one drawing; they only sort in depth: the lap behind the tray
// table, the mittens in front of it.)
// SEAT RULES: upright, hands on the tray or chest height and above (clamped), mittens only, arms short + bent, never across his face, the
// fork flat (tines toward his mouth: never up), the glass at chest / mouth / shoulder height.
// BUILT (agent c, on the brainfuel sofa BEAN kit): THE MEH FACE (frame 0 = 824: heavy half lids, one brow down, the mouth pulled down at one
// corner, chewing), the bite (the fork sideways at his mouth -> lying on the meal, no pop), "who, me?", the daze, THE SHADE REACH (his LEFT
// open mitten beside the window, never above eye level), THE TOAST (the crew's palm brings the glass to HANDOVER, both mittens take it from
// their own sides, the sip with happily closed eyes (the rim at his mouth, nothing inside it shown), DELIGHT, his LEFT raises it to shoulder
// height screen-right of his face toward the lens, the deadpan nod, the set-down), the ear cup (open mittens beside his ears), FOLLOW (fades
// inside THE POOF cloud while the fist holds it), the fork back up = frame 0.
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, PF_PAL, CABIN, BEAN_CARD_Z, FPS, FOLLOW_C, FOLLOW_W, FOLLOW_H, WINDOW_C, WINDOW_W, WINDOW_H, k1, cycSin, blinkAt, biteAt, youAt, shadeAt,
  juiceAt, toastAt, earsAt, followAt, beanMoodAt, mealPt, cupRestPt, cartPt, cartAt, CREW_C,
} from "./story";
import { Card, unitW } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector } from "./cast_tn_kit";
import { cuteEye, EyeO } from "./cast_dm_eye";
import { drawPlate } from "./glyph";

const P = PF_PAL;
export const SEAT_SC = 0.98;
/** BEAN's seated card (the CABIN origin on the plane z = BEAN_CARD_Z) */
export const SEAT_K: Card = { O: [CABIN[0], CABIN[1], CABIN[2] + BEAN_CARD_Z], S: SEAT_SC, yaw: 0, roll: 0 };
/** the layers' depth offsets (m toward the lens): the lap behind the tray table (TRAY_C z -0.18 +- TRAY_D / 2), the hands in front of it */
export const LAP_DZ = 0.2, HAND_DZ = 0.56;
/** world metres on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + (wx - CABIN[0]) * UM, 975 - (wy - CABIN[1]) * UM];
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
export type MArm = { S3: V3u; W3: V3u; pole: V3u; a: number; flat: number; S: P2; E: P2; W: P2; hk: number; big?: number };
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
/** THE FORK (world size m): a flat little fork, the handle in his mitten, the tines toward his mouth (never up) */
const FK_L = 0.16;
export type Fork = { c: P2; a: number; k: number; flat: number } | null;
/** THE GLASS (world size m): a short round tumbler of tomato juice (NO straw, no garnish) */
export const GL_W = 0.092, GL_H = 0.13;
/** c = centre (card units on the HANDS layer), k = its perspective scale, s = its poof scale, tilt (rad, + = top toward screen-right) */
export type Glass = { c: P2; k: number; s: number; fill: number; tilt: number } | null;
/** the FOLLOW sign: grip = the fist's palm (card units), s = its scale about the grip, pf = THE POOF fade (0 shown .. 1 gone, inside the cloud) */
export type Sign = { grip: P2; s: number; pf: number } | null;
/** THE HAND-OVER point (CABIN-local): in front of his LEFT chest at chest height over the tray's right end; the crew's palm brings the glass
 *  there (608-614), both his mittens take it (618-624) */
export const HANDOVER: V3 = [-0.26, 0.97, -0.22];
/** the CREW walks in FIRST, carrying the glass on its open palm like a waiter, pulling THE CART behind it by the cart's WIDE FLAT handle bar
 *  (its far mitten, chest height); at the stop the crew stands just past the tray's right end (CREW_C: in reach of the hand-over) and the cart
 *  behind it, screen-right (CART_STOP). */
/** the crew's soles (world, shot 5) */
export const crewSolesW = (t: number): V3 => { const x = cartAt(t).x; return [CABIN[0] + CREW_C[0] + 1.8 * (1 - x), CABIN[1], CABIN[2] + CREW_C[2]]; };
/** the cart's floor centre (world, shot 5) */
export const cartW = (t: number): V3 => cartPt(t);
/** the glass on the crew's palm (world, while it walks in): at its chest, screen-left of its body */
export const crewGlassW = (t: number): V3 => { const c = crewSolesW(t); return [c[0] - 0.56, 0.74 + GL_H / 2, c[2] + 0.06]; };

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
/** THE MEH mouth: a flat line pulled down at one corner (screen-right), a tiny sideways squiggle */
const dMeh = (u: number) => 6 + 5 * Math.max(0, u) ** 1.6 - 1.2 * Math.sin(Math.PI * (u + 1));

export type BeanSeat = {
  f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; brows: [number, number]; mouth: Mouth; blush: number; gloss: number; heavy: number;
  armR: MArm; armL: MArm; fork: Fork; glass: Glass; sign: Sign; strap: P2 | null;
};

/** the FOLLOW grip (world, card plane; chest height, clear above the tiny savory) + the board offset from the grip (m): the pole straight up
 *  beside his head (clear of it), the board at FOLLOW_C */
const GRIP_W: P2 = [-0.98, 1.04], BOARD_D: P2 = [FOLLOW_C[0] - -0.84, FOLLOW_C[1] - 1.04];

/** the world point X (3D) seen on the card plane (card units) + its depth (m toward the lens from the plane) */
const onCard = (J: Proj, X: V3): [P2, number] => { const q = J.w3(X); return [J.pr(q), q[2] / UM]; };
const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const beanSeatState = (t: number, J: Proj, lt: number): BeanSeat => {
  const f = Math.round(t * FPS * 1000) / 1000;
  const Bt = biteAt(t), Md = beanMoodAt(t), Yo = youAt(t), Sh = shadeAt(t), Ju = juiceAt(t), To = toastAt(t), Ea = earsAt(t), Fo = followAt(t), Bl = blinkAt(t);
  const br = 0.005 * cycSin(f, 1);
  // THE TAKE: he leans a little toward the crew's glass (614-634)
  const take = f >= 584 && f < 700 ? k1(f, [[612, 0], [620, 1], [626, 1], [634, 0]]) : 0;
  const phi = -0.04 * Md.meh + 0.06 * Md.curious - 0.09 * sm(take) - 0.05 * sm(Sh.reach);
  const hip: P2 = [HIP0[0], HIP0[1] + br * 0.4 - 0.01 * Bt.wah];
  // ---------------- THE FACE (one feeling per line) ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }, { lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }];
  let brows: [number, number] = [0, 0], blush = 0.3, gloss = 0.45, heavy = 0, mouth: Mouth = curve(16, dSmile);
  let headDx = 0, headDy = 0, tilt = 0;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k), glassy: lerp(e.glassy ?? 0, o.glassy ?? e.glassy ?? 0, k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  const ph = 2 * Math.PI * (f / 26);
  // MEH (frame 0 = 824): the hilariously unimpressed face: heavy half lids looking flatly at us, one brow down, the mouth pulled down at one
  // corner (chewing: the same line wobbles)
  if (Md.meh > 0.001) {
    const k = Md.meh; setEyes({ lid: 0.46, bot: 0.12, wide: 0.12, look: [0.05, 0.12] }, k); setBrows([7, -3], k); heavy = k;
    mouth = curve(15, (u) => dMeh(u) + 2.6 * Bt.chew * Math.sin(ph * 2 + u * 3)); blush = lerp(blush, 0.12, k);
  } else if (Bt.chew > 0.001) mouth = curve(12, (u) => dFlat(u) + 3 * Bt.chew * Math.sin(ph * 2 + u * 3));
  // "who, me?": eyes to the YOU arrow (screen-right), then the lens, brows up, a tiny o
  if (Md.who > 0.001) { const k = Md.who; setEyes({ lid: 0, wide: 0.7, look: [0.7 * (1 - Yo.toLens), 0] }, k); setBrows([-12, -10], k); heavy *= 1 - k; if (k > 0.4) mouth = { kind: "o", k: 0.4, big: 0 }; }
  // numb: dazed, glassy, a wavy mouth
  if (Md.numb > 0.001) { const k = Md.numb; setEyes({ lid: 0.25, wide: 0.2, glassy: 0.6, look: [0, 0.1] }, k); setBrows([2, 6], k); if (k > 0.3) mouth = curve(12, (u) => dFrown(u, ph) * 0.6); }
  // curious: eyes to the window (screen-right, up)
  if (Md.curious > 0.001) { const k = Md.curious; setEyes({ wide: 0.55, look: [0.75, -0.35] }, k); setBrows([-8, -4], k); }
  // wonder: the rings (eyes wide, a small o)
  if (Md.wonder > 0.001) { const k = Md.wonder; setEyes({ wide: 0.85, look: [0.5, -0.2] }, k); setBrows([-14, -12], k); mouth = { kind: "o", k: 0.5, big: 0 }; }
  // the cart arrives: eyes on the crew + the glass (screen-right), a hopeful little smile
  const eyeCart = f >= 584 && f < 640 ? k1(f, [[588, 0], [596, 1], [628, 1], [634, 0]]) : 0;
  if (eyeCart > 0.001) { setEyes({ wide: 0.5, look: [0.7, 0.15] }, eyeCart); setBrows([-6, -8], eyeCart); mouth = curve(14, dSmile); }
  // THE TOAST: the sip (eyes happily closed), DELIGHT (huge sparkly), then DEADPAN (flat knowing)
  if (To.sip > 0.001) { setEyes({ lid: 1, bot: 0.3, look: [0, 0] }, sm(To.sip * 1.4)); setBrows([-6, -6], To.sip); blush = lerp(blush, 0.6, To.sip); }
  if (Md.delight > 0.001) { const k = Md.delight; setEyes({ lid: 0, bot: 0, wide: 1.05, look: [0, 0] }, k); setBrows([-17, -15], k); gloss = Math.max(gloss, 0.95 * k); if (k > 0.3) mouth = { kind: "grin", k }; blush = lerp(blush, 0.75, k); }
  if (Md.deadpan > 0.001) { const k = Md.deadpan; setEyes({ lid: 0.36, bot: 0.08, wide: 0.25, look: [0, 0] }, k); setBrows([-9, 1], k); heavy = Math.max(heavy, 0.7 * k); if (k > 0.4) mouth = curve(11, dFlat); blush = lerp(blush, 0.3, k); }
  headDy -= 0.02 * To.nod; tilt += 0.03 * To.nod;
  // focus: listening (ears cupped), brows knitted cutely, eyes up-left
  if (Md.focus > 0.001) { const k = Md.focus; setEyes({ wide: 0.45, look: [-0.3, -0.4] }, k); setBrows([8, -10], k); mouth = curve(10, dFlat); }
  // FOLLOW: a proud friendly grin + a nod
  if (Md.grin > 0.001) { const g = Md.grin; setEyes({ bot: 0.14, wide: 0.5, look: [0, 0] }, g); setBrows([-10, -14], g); blush = lerp(blush, 0.65, g); heavy *= 1 - g; mouth = g > 0.12 ? { kind: "grin", k: g } : curve(18, dSmile); headDy += 0.016 * Fo.nod; tilt += 0.03 * Fo.nod; }
  // blinks
  eyes = eyes.map((e) => ({ ...e, lid: Math.max(e.lid, Bl.any) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0] + M(headDx), hb[1] - M(headDy)];
  const tiltAll = -phi * 0.65 + tilt;
  const hp = (v: P2): P2 => { const x = v[0] * HEAD_K, y = v[1] * HEAD_K, c = Math.cos(tiltAll), sn = Math.sin(tiltAll); return [hc[0] + x * c - y * sn, hc[1] + x * sn + y * c]; };

  // ---------------- THE ARMS ----------------
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5), M(0.03));
  const SR = S3(-1), SL = S3(1);
  // poles (card units: x right, y DOWN, z toward the lens): the elbows drop + out (never down to the hip: y 0.6)
  const PR: V3u = [-0.7, 0.6, 0.35], PL: V3u = [0.7, 0.6, 0.35];
  // REST: both mittens lying ON THE TRAY TABLE either side of the meal (a plump round mitten lined up with the forearm)
  const [mealC, mealZ] = onCard(J, mealPt());
  const alongArm = (S: V3u, Pc: P2, z: number, a0: number, pole: V3u) => {
    let A = armTo(J, S, Pc, z, a0, pole, 0);
    for (let i = 0; i < 2; i++) A = armTo(J, S, Pc, z, Math.atan2(A.W[0] - A.E[0], -(A.W[1] - A.E[1])), pole, 0);
    return A;
  };
  // (after the glass is set down on the cup rest (678) his LEFT mitten rests just inside it, never over the glass; back out after its poof)
  const offCup = f >= 584 ? k1(f, [[676, 0], [684, 1], [796, 1], [806, 0]]) : 0;
  const restR = alongArm(SR, [mealC[0] - M(0.15), mealC[1] - M(0.03)], mealZ, 1.25, PR), restL = alongArm(SL, [mealC[0] + M(0.2 - 0.1 * offCup), mealC[1] - M(0.03)], mealZ, -1.25, PL);
  let armR = restR, armL = restL;
  // ---- THE FORK (his RIGHT mitten): resting on the meal box in his mitten (0) .. sideways at his mouth (1); between the bites it lies on
  // the meal exactly where the mitten lets go of it (no pop) ----
  const forkMouth = armTo(J, SR, U(-0.8, 1.17), 0.14, 1.35, PR, 0);
  const forkRest = armTo(J, SR, [mealC[0] - M(0.06), mealC[1] - M(0.04)], mealZ, 1.45, PR, 0);
  const forkLying: NonNullable<Fork> = { c: palmOf(forkRest), a: 0.15, k: 1, flat: 1 };
  let fork: Fork = forkLying;
  const inBite = f < 102 || f >= 800;
  if (inBite) {
    armR = mixArm(J, forkRest, forkMouth, sm(Bt.fork), 0.03);
    fork = { c: palmOf(armR), a: lerp(0.15, 0, sm(Bt.fork)), k: 1, flat: 1 - sm(Bt.fork) };
  }
  // ---- THE SHADE REACH (shot 3): the window's SHADE BUTTON (a round button on a little cream plate on the wall just under the window, at
  // his shoulder height); his LEFT short, BENT arm (the elbow dropped, the OPEN mitten out at shoulder height, fingers up) presses it and the
  // shade slides halfway down by itself: never an upright forearm, never above his shoulder ----
  let strap: P2 | null = null;
  if (f >= 232 && f < 446) {
    const [btn] = onCard(J, [CABIN[0] + WINDOW_C[0] + 0.02, CABIN[1] + WINDOW_C[1] - WINDOW_H / 2 - 0.11, CABIN[2] + WINDOW_C[2]]);
    strap = btn;
    if (Sh.reach > 0.001) {
      const press = M(0.012) * Math.sin(Math.PI * cl01(Sh.pull * 3));
      const tgt: P2 = [btn[0] - M(0.004) - press, btn[1] - M(0.02)];
      const reachA = { ...armTo(J, SL, tgt, 0.02, 0.8, [0.35, 0.55, 0.9], 1), big: 1 };
      const r = Sh.reach;
      armL = mixArm(J, restL, reachA, sm(r), 0.06);
      armL.big = sm(r);
    }
  }
  // ---- THE TOMATO JUICE (shot 5): on the crew's open palm (584-606), the crew lifts it to HANDOVER (606-614), BOTH his mittens take it
  // (618-624) and draw it in to his chest (626-634); THE SIP (both mittens, the rim at his mouth, no straw), his RIGHT lets go (652-660) and
  // his LEFT does THE RAISE (chest -> shoulder height, screen-right of his face, toward the lens), the nod, then sets it down on the cup ring
  // (672-678) and lets go (676-680) ----
  let glass: Glass = null;
  const gPoof = 1 - k1(f, [[788, 0], [794, 1]]);
  if (f >= 584 && f < 800 && gPoof > 0.001 && (f >= 600 || cartAt(t).x > 0.02)) {
    const hoW = add3(CABIN, HANDOVER), [hoC, hoZ] = onCard(J, hoW), [chC, chZ] = onCard(J, add3(CABIN, [-0.46, 0.99, -0.26]));
    let G: P2, gz: number, gt = 0;
    if (f < 608) [G, gz] = onCard(J, crewGlassW(t));
    else {
      const [cg, cz] = onCard(J, crewGlassW(t)), u = sm(k1(f, [[606, 0], [614, 1]]));
      G = mixP(cg, hoC, u); G[1] -= M(0.03) * Math.sin(Math.PI * u); gz = lerp(cz, hoZ, u);
      const hold = k1(f, [[614, 0], [616, 1]]) * (1 - k1(f, [[620, 0], [624, 1]]));
      G[1] += M(0.004) * Math.sin((f - 614) * 0.7) * hold;
      const inn = sm(k1(f, [[626, 0], [634, 1]]));
      G = mixP(G, chC, inn); gz = lerp(gz, chZ, inn);
    }
    const mouthC = hp([0, MY]);
    const sp = sm(To.sip), rs = sm(To.raise);
    G = mixP(G, [mouthC[0] + M(0.045), mouthC[1] + M(GL_H * 0.5 - 0.004)], sp); gz = lerp(gz, 0.3, sp); gt -= 0.2 * sp;
    G = mixP(G, U(-0.29, 1.12), rs); gz = lerp(gz, 0.44, rs); gt += 0.1 * rs;
    G[1] += M(0.014) * Math.max(0, To.nod) * rs;
    const [cupC, cupZ] = onCard(J, add3(cupRestPt(), [0, GL_H / 2 + 0.003, 0]));
    const dn = Ju.holder === 3 ? 1 : sm(Ea.down);
    G = mixP(G, cupC, dn); gz = lerp(gz, cupZ, dn); gt *= 1 - dn;
    const gk = J.k(M(gz));
    glass = { c: G, k: gk, s: gPoof, fill: Ju.fill, tilt: gt };
    // the grips: his RIGHT mitten on the glass's screen-left side, his LEFT on its screen-right side (each arm from its own side: no arm crosses)
    const hw = M(GL_W / 2) * gk, gy = G[1] + M(0.03) * gk;
    const gR = armTo(J, SR, [G[0] - hw - M(0.018) * gk, gy], gz + 0.015, 0.28 + gt, PR, 0);
    const gL = armTo(J, SL, [G[0] + hw + M(0.018) * gk, gy], gz + 0.015, -0.28 + gt, PL, 0);
    const holdR = k1(f, [[618, 0], [624, 1], [652, 1], [660, 0]]), holdL = k1(f, [[618, 0], [624, 1], [676, 1], [681, 0]]);
    if (holdR > 0.001) armR = mixArm(J, armR, gR, sm(holdR), 0.04);
    if (holdL > 0.001) armL = mixArm(J, armL, gL, sm(holdL), 0.04);
  }
  // ---- THE EAR CUP (shot 5, 678-722): both OPEN mittens beside his head at ear height, fingers up, palms to his ears (never over his face) ----
  if (Ea.cup > 0.001) {
    const ex = 0.98 * B_A * HEAD_K + M(0.035), ey = 0.06 * B_A * HEAD_K;
    const eR = armTo(J, SR, [hc[0] - ex, hc[1] + ey], 0.05, -0.22, [-0.8, 0.6, 0.3], 1);
    const eL = armTo(J, SL, [hc[0] + ex, hc[1] + ey], 0.05, 0.22, [0.8, 0.6, 0.3], 1);
    armR = mixArm(J, armR, eR, sm(Ea.cup), 0.05); armL = mixArm(J, armL, eL, sm(Ea.cup), 0.05);
  }
  // ---- FOLLOW (726-789): the sign in his RIGHT fist at chest height (board + pole ONE piece, scaling about the fist); THE POOF: the cloud
  // covers the board (786-787), then the whole sign fades out inside it (787-789) while the fist still holds the pole; the fist goes back to
  // the fork (789-798) ----
  let sign: Sign = null;
  if (f >= 786 && f < 800) armR = forkRest;
  const toGrip = f >= 584 && f < 800 ? k1(f, [[714, 0], [724, 1], [786, 1], [795, 0]]) : 0;
  if (toGrip > 0.001) {
    const gripA = armTo(J, SR, U(GRIP_W[0], GRIP_W[1] + 0.006 * Fo.nod), 0.12, 0.05, PR, 0);
    armR = mixArm(J, armR, gripA, sm(toGrip), 0.03);
    const pf = 0;
    const sgS = f >= 786 ? 1 : Fo.sign > 0.001 ? Math.min(Fo.sign, 1.08) : 0;
    if (sgS > 0.02 && f < 786) sign = { grip: palmOf(armR), s: sgS, pf };
  }
  return { f, lt, hip, phi, hc, tilt: tiltAll, br, head: h, eyes, brows, mouth, blush, gloss, heavy, armR, armL, fork, glass, sign, strap };
};

/** (memo) BEAN's state for the shot camera C + his head centre (world) + its tilt */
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
      // a CLOSED happy grin: a wide deep smile curve + little cheek tucks (never an open mouth showing inside)
      const k = cl01(m.k), w = 22 + 8 * k, lo = 12 + 8 * k;
      p.stroke(thru([-w, MY + 1], [0, MY + lo], [w, MY + 1], 12), 7);
      if (k >= 0.12) for (const sd of [-1, 1]) p.stroke(thru([sd * (w - 4), MY - 6], [sd * (w + 3), MY], [sd * (w - 1), MY + 6], 6), 4.6);
      break;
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
/** the lap: the joggers (thighs on the seat, shins + socks down to the floor) + THE SEATBELT: a FLAT strap across his lap, a flat buckle plate */
const lap = (p: Pen, s: BeanSeat) => {
  for (const [x, sd] of [[-0.7, -1], [-0.5, 1]] as [number, number][]) {
    const h0 = U(x, 0.52), k0 = U(x, 0.42), a0 = U(x + sd * 0.01, 0.1);
    p.g.lineCap = "round";
    p.stroke([h0, k0], M(0.13) + 10, INK); p.stroke([h0, k0], M(0.13), P.jog);
    p.stroke([k0, a0], M(0.1) + 10, INK); p.stroke([k0, a0], M(0.1), P.jog);
    p.stroke([[k0[0] + M(0.025), k0[1]], [a0[0] + M(0.025), a0[1]]], 3, rgba(P.jogDk, 0.6));
    const ft = U(x + sd * 0.025, 0.055);
    const sock = blobPts(ft[0], ft[1], { a: M(0.075), b: M(0.048), nTop: 2.2, nBot: 3, egg: 0, asym: 0, rot: sd * 0.12, noise: 0.02, seed: 9 + sd }, 40);
    p.shadedFill(sock, P.hoodCuff, "#d8c0a8", s.lt, M(0.07), 0.4); p.inkRing(sock, 4.5, 5, 0.4);
  }
  // THE SEATBELT: a flat band across the lap + a flat rounded buckle plate in the middle
  const a = U(-0.85, 0.6), b = U(-0.35, 0.6), c = U(-0.6, 0.585);
  p.poly([[a[0], a[1] - M(0.022)], [c[0], c[1] - M(0.022)], [b[0], b[1] - M(0.022)], [b[0], b[1] + M(0.022)], [c[0], c[1] + M(0.022)], [a[0], a[1] + M(0.022)]], P.belt, 4);
  p.poly(rrect(c[0] - M(0.045), c[1] - M(0.03), c[0] + M(0.045), c[1] + M(0.03), M(0.012)), "#d8dce4", 4);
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
  }, A.hk * (1 + 0.3 * (A.big ?? 0)));
};

/** THE FORK: a flat little fork lying along the mitten's direction (the handle in the mitten, the tines toward his mouth: never up); flat = lying on the meal */
const drawFork = (p: Pen, fk: NonNullable<Fork>) => {
  const l = M(FK_L);
  local(p, fk.c[0], fk.c[1], fk.a, () => {
    p.poly(rrect(-l * 0.1, -M(0.008), l * 0.6, M(0.008), M(0.006)), P.fork, 3.5);
    p.poly(rrect(l * 0.55, -M(0.018), l * 0.72, M(0.018), M(0.008)), P.fork, 3.5);
    for (const dy of [-0.012, 0, 0.012]) p.poly(rrect(l * 0.7, M(dy) - M(0.004), l * 0.9, M(dy) + M(0.004), M(0.004)), P.fork, 2.5);
  }, fk.k, 1 - 0.4 * fk.flat);
};
/** THE GLASS: a short round tumbler (a little wider at the rim), the red tomato juice (a lighter top ellipse + a gloss), a clear rim ellipse,
 *  two highlights; NO straw, no garnish */
export const drawGlass = (p: Pen, gl: NonNullable<Glass>) => {
  const w = M(GL_W), h = M(GL_H), k = gl.k * gl.s;
  if (k < 0.01) return;
  local(p, gl.c[0], gl.c[1], gl.tilt, () => {
    const body: P2[] = [[-w * 0.5, -h / 2], [w * 0.5, -h / 2], [w * 0.42, h / 2 - w * 0.08], [w * 0.36, h / 2], [-w * 0.36, h / 2], [-w * 0.42, h / 2 - w * 0.08]];
    p.poly(body.map(([x, y]) => [x + 5, y + 7] as P2), rgba(INK, 0.16), 0);
    p.poly(body, rgba(P.glass, 0.7), 0);
    const top = -h / 2 + h * (1 - 0.86 * gl.fill);
    p.clip(body, () => {
      p.poly(rrect(-w, top, w, h, 0), P.juice, 0);
      p.poly(rrect(w * 0.12, top, w, h, 0), rgba(P.juiceDk, 0.55), 0);
      p.ell(0, top, w * 0.48, M(0.012), P.juiceHi, 0);
      p.poly(rrect(-w, h * 0.36, w, h, 0), rgba(P.juiceDk, 0.5), 0);
    });
    p.poly(body, null, 4.6);
    p.ell(0, -h / 2, w * 0.5, M(0.011), rgba(WHITE, 0.55), 3.6);
    p.g.lineCap = "round";
    p.stroke([[-w * 0.3, -h * 0.34], [-w * 0.26, h * 0.3]], 5, rgba(WHITE, 0.8));
    p.stroke([[-w * 0.14, -h * 0.36], [-w * 0.12, -h * 0.1]], 3, rgba(WHITE, 0.6));
  }, k);
};

/** THE FOLLOW SIGN: the pink pill board on a short cream pole straight up out of his fist: ONE piece scaling about the grip; THE POOF fades the
 *  whole piece (never moving, never detaching) inside the opaque cloud */
const drawSign = (p: Pen, sg: NonNullable<Sign>) => {
  const grip = sg.grip, c = signCenter(grip, 1), w = M(FOLLOW_W), h = M(FOLLOW_H);
  alpha(p, 1 - sg.pf, () => local(p, grip[0], grip[1], 0, () => {
    const top: P2 = [0, c[1] - grip[1] + h * 0.45], b0: P2 = [0, M(0.03)];
    p.g.lineCap = "butt"; p.stroke([b0, top], M(0.026) + 9, INK); p.stroke([b0, top], M(0.026), "#fff4e4"); p.g.lineCap = "round";
    p.stroke([[b0[0] - M(0.006), b0[1]], [top[0] - M(0.006), top[1]]], 3, rgba(WHITE, 0.8));
    p.poly(rrect(c[0] - grip[0] - w / 2 + 6, c[1] - grip[1] - h / 2 + 8, c[0] - grip[0] + w / 2 + 6, c[1] - grip[1] + h / 2 + 8, h / 2, 10), rgba(INK, 0.22), 0);
    drawPlate(p.g, "FOLLOW", c[0] - grip[0], c[1] - grip[1], w, h, P.follow, P.followText);
  }, sg.s));
};
/** the FOLLOW board centre (card units) for a grip + scale */
export const signCenter = (grip: P2, s: number): P2 => [grip[0] + M(BOARD_D[0]) * s, grip[1] - M(BOARD_D[1]) * s];
export const signC = (sg: NonNullable<Sign>): P2 => signCenter(sg.grip, sg.s);
/** THE SHADE BUTTON: a little cream rounded plate on the wall + a round soft-blue button with a tiny down chevron */
const drawStrap = (p: Pen, b: P2) => {
  const w = M(0.05), h = M(0.036);
  p.poly(rrect(b[0] - w, b[1] - h, b[0] + w, b[1] + h, h * 0.8), "#f4ead8", 4);
  p.ell(b[0], b[1], M(0.024), M(0.024), "#7aa8d8", 4);
  p.g.lineCap = "round"; p.stroke([[b[0] - M(0.01), b[1] - M(0.004)], [b[0], b[1] + M(0.007)], [b[0] + M(0.01), b[1] - M(0.004)]], 3.5, WHITE);
};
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
        cuteEye(p, 0, 0, { ...e, wide: Math.min(1, e.wide ?? 0), sd, skin: SKIN_B, iris: "#3a2214", heavy: s.heavy });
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
/** HANDS layer: the sleeves, the held props, the mittens (the gripping mitten over its prop) */
export const drawBeanHands = (p: Pen, s: BeanSeat) => {
  const olS = p.ol; p.ol = 5;
  if (s.fork && s.fork.flat > 0.99) drawFork(p, s.fork);
  if (s.strap) drawStrap(p, s.strap);
  // the glass stands on the cart / the tray behind the sleeves until his mittens hold it
  const glassFirst = false;
  if (glassFirst) drawGlass(p, s.glass!);
  sleeve(p, s.armL); sleeve(p, s.armR);
  if (s.glass && !glassFirst) drawGlass(p, s.glass);
  if (s.fork && s.fork.flat <= 0.99) drawFork(p, s.fork);
  if (s.sign) drawSign(p, s.sign);
  mitten(p, s.armL); mitten(p, s.armR);
  p.ol = olS;
};
/** card-unit bbox points per layer */
export const bodyPts = (s: BeanSeat): P2[] => {
  const a = HEAD_K * B_A * 1.6;
  return [U(-0.86, 0.5), U(-0.34, 0.5), bodyU(s.hip, s.phi, -0.25, 0.6), bodyU(s.hip, s.phi, 0.25, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.15], [s.hc[0] + a, s.hc[1] + a]];
};
export const lapPts = (): P2[] => [U(-1.0, -0.03), U(-0.2, 0.7)];
export const handPts = (s: BeanSeat): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.12), A.W[1] - M(0.12)], [A.W[0] + M(0.12), A.W[1] + M(0.12)]);
  if (s.fork) pts.push([s.fork.c[0] - M(0.2), s.fork.c[1] - M(0.2)], [s.fork.c[0] + M(0.2), s.fork.c[1] + M(0.2)]);
  if (s.glass) { const q = s.glass.k * 1.2; pts.push([s.glass.c[0] - M(0.1) * q, s.glass.c[1] - M(0.12) * q], [s.glass.c[0] + M(0.1) * q, s.glass.c[1] + M(0.12) * q]); }
  if (s.strap) for (const q of [s.strap]) pts.push([q[0] - M(0.05), q[1] - M(0.05)], [q[0] + M(0.05), q[1] + M(0.05)]);
  if (s.sign) { const c = signC(s.sign); pts.push([c[0] - M(FOLLOW_W / 2 + 0.08), c[1] - M(FOLLOW_H / 2 + 0.08)], [c[0] + M(FOLLOW_W / 2 + 0.08), c[1] + M(FOLLOW_H / 2 + 0.08)], s.sign.grip); }
  return pts;
};

/** (contracts) head-local point -> card units */
export const headPt = (s: BeanSeat, v: P2): P2 => { const x = v[0] * HEAD_K, y = v[1] * HEAD_K, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]; };
export const MOUTH_HY = MY;
