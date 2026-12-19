// OWNER: agent c (cast). BEAN + PAL + PIP SEATED for "Fearsmell" (every shot): each ONE seated character drawn on THREE camera-exact layers
// of the same card (the plane z = story seatAt(who, id)[2], yaw 0; card units = world metres x UM about LAB: x = 300 + wx * UM,
// y = 975 - wy * UM, so every drawn point IS its world point on that plane, and contract points (the FOLLOW board) project onto it exactly):
//   BODY  (the card plane)        the top (BEAN's coral SWEATSHIRT with a ROLL COLLAR / PAL's mint tee / PIP's lilac hoodie), the head
//                                 (rlHead: BEAN = messy brown hair + his red cartoon nose; PAL = CURLY GINGER hair; PIP = a dark BOB under a
//                                 yellow BEANIE), the face (soft dot eyes / THE CUTE SCARED FACE), forehead SWEAT teardrops, PAL's + PIP's
//                                 COTTON PADS at the torso sides (arms DOWN, never raised), BEAN's collar pulled up over his nose (shot 4)
//   LAP   (nearer by LAP_DZ)      the shorts on the drum stool
//   HANDS (nearer by HAND_DZ)     both LONG SLEEVES (cream cuffs) + round MITTENS (no thumb, no fingers) + PAL's / PIP's POPCORN BOWL held in
//                                 BOTH mittens at CHEST height
//   SIGN  (behind by SIGN_DZ)     the FOLLOW sign (board + pole ONE piece about BEAN's RIGHT fist; shot 5)
// SEAT RULES: upright, hands at CHEST height and above (clamped: CHEST_MIN), mittens only (open palms / fists: never a lone digit), arms short
// + bent + sleeved, never across a face, never at the belly; every transition LIFTED (mixArm). NEVER a hand at the nose (the sniff is a LEAN).
// FACES: scared = BIG ROUND WIDE EYES (white + dark pupil + shine), raised brows, a tiny CLOSED dark "o" mouth (never open, no tongue);
// sniff = a lean toward the jar / the incoming puff, eyes half shut; deadpan = half lids into the lens, a flat mouth; grin = a closed wide smile.
// LEAD PLACEHOLDER (the laugh seated kit re-pointed). agent c BUILDS + tunes: the frame-0 shock at the jar, the cinema scares + popcorn
// crunch, the strangers' "hmm?" sniff, THE LAMP look-up, the scared morph 392-398, THE EYE POP 454-469, the shrug 498-538, the domino pops +
// BEAN's deadpan + collar (600-612), FOLLOW + the loop.
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, FS_PAL, LAB, FPS, BEAN_X, FOLLOW_C, FOLLOW_W, FOLLOW_H, k1, cycSin, Sitter, seatAt, blinkAt, friendBlinkAt, followAt, beanMoodAt,
  friendMoodAt, popAt, sweatAt, padsAt, popcornAt, breathAt,
} from "./story";
import { Card, unitW } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, NOSE_Y } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector } from "./cast_tn_kit";
import type { EyeO } from "./cast_dm_eye";
import { drawPlate } from "./glyph";

const P = FS_PAL;
export type { Sitter };
export const SITTERS: Sitter[] = ["pip", "pal", "bean"];
export const SEAT_SC = 1;
/** a sitter's seated card for shot id (LAB origin on that character's plane) */
export const seatK = (who: Sitter, id: number): Card => ({ O: [LAB[0], LAB[1], seatAt(who, id)[2]], S: SEAT_SC, yaw: 0, roll: 0 });
/** the layers' depth offsets (m toward the lens): the lap on the stool, the hands in front of the chest */
export const LAP_DZ = 0.18, HAND_DZ = 0.42;
export const lapDz = (_who: Sitter, _id: number) => LAP_DZ;
/** each sitter's HANDS card at its own depth (never two transparent hands cards at one depth: no translucent sleeve where neighbours meet) */
export const handDz = (who: Sitter) => HAND_DZ + (who === "bean" ? 0.05 : who === "pal" ? 0.025 : 0);
/** world metres (LAB-local) on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + wx * UM, 975 - wy * UM];
const M = (m: number) => m * UM;

// ---------------- the body frame ----------------
const HIP_Y = 0.56, HEAD_UP = 0.74;
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));
const SH_X = 0.155, SH_Y = 0.47;
/** the lowest a mitten may ever be (world y): chest height */
const CHEST_MIN = 0.86;
/** the current sitter's seat drop (m: 0 on THE BENCH; < 0 on a low cushion): every body height in sitState is shifted by it */
let SY = 0;

// ---------------- the mitten arm (3D IK at exact lengths, projected) ----------------
const MW = M(0.04), ML = M(0.05), MC = M(0.048);
export type MArm = { S3: V3u; E3: V3u; W3: V3u; pole: V3u; a: number; flat: number; S: P2; E: P2; W: P2; hk: number };
const solve = (J: Proj, S3: V3u, Wt: V3u, pole: V3u, a: number, flat: number): MArm => {
  const [E, W] = solveArm(S3, Wt, pole);
  return { S3, E3: E, W3: Wt, pole, a, flat, S: J.pr(S3), E: J.pr(E), W: J.pr(W), hk: J.k(W[2]) };
};
/** the palm centre (card units) */
export const palmOf = (A: MArm): P2 => { const r = rotH([0, -MC], A.a); return [A.W[0] + A.hk * r[0], A.W[1] + A.hk * r[1]]; };
/** an arm whose PALM CENTRE lands on card point Pc at depth z (m toward the lens), mitten angle a; never below chest height */
const armTo = (J: Proj, S3: V3u, Pc: P2, z: number, a: number, pole: V3u, flat = 0): MArm => {
  const Pq: P2 = [Pc[0], Math.min(Pc[1], U(0, CHEST_MIN + SY)[1])];
  const hk = J.k(M(z)), r = rotH([0, -MC], a);
  return solve(J, S3, J.un([Pq[0] - hk * r[0], Pq[1] - hk * r[1]], M(z)), pole, a, flat);
};
const nrm = (v: V3u): V3u => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const FWD = 0.6;
/** blend two arm poses (IK re-solved, the mitten angle on the SHORTEST path, the transit LIFTED, the elbow swinging toward the lens) */
const mixArm = (J: Proj, a: MArm, b: MArm, u: number, lift = 0.03): MArm => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const W = mix3u(a.W3, b.W3, u), up = lift * Math.sin(Math.PI * u) * UM, S = mix3u(a.S3, b.S3, u);
  const ea = nrm([a.E3[0] - a.S3[0], a.E3[1] - a.S3[1], a.E3[2] - a.S3[2]]), eb = nrm([b.E3[0] - b.S3[0], b.E3[1] - b.S3[1], b.E3[2] - b.S3[2]]);
  const pl = mix3u(ea, eb, u), fz = FWD * Math.sin(Math.PI * u);
  return solve(J, S, [W[0], W[1] - up, W[2]], [pl[0], pl[1], pl[2] + fz], lerpAng(a.a, b.a, u), lerp(a.flat, b.flat, u));
};

// ---------------- held items ----------------
/** the FOLLOW sign: grip = the fist's palm (card units), s = its scale about the grip */
export type Sign = { grip: P2; s: number } | null;
/** the FOLLOW grip (LAB-local world, card plane; chest height, BEAN's RIGHT = screen-left) + the board offset from the grip (m) */
const GRIP_W: P2 = [BEAN_X - 0.38, 1.0], BOARD_D: P2 = [FOLLOW_C[0] - GRIP_W[0], FOLLOW_C[1] - GRIP_W[1]];
/** THE POPCORN BOWL (PAL / PIP): c = its centre (card units), k = the depth scale, crunch = the nibble bob */
export type Bowl = { c: P2; k: number; crunch: number } | null;
const BOWL_W = 0.2, BOWL_H = 0.1;
/** the four COTTON PADS (0 PAL's right, 1 PAL's left, 2 PIP's right, 3 PIP's left): each pad's hop 0..1 (armpit -> SCI B's tray), staggered
 *  over padsAt.hop (114-128) */
export const padHopU = (i: number, t: number) => cl01((padsAt(t).hop * 14 - 3 * i) / 5);
/** a worn pad's card point (sd -1 = the sitter's RIGHT = screen-left) */
const padU = (hip: P2, sd: -1 | 1): P2 => U(hip[0] + sd * 0.19, HIP_Y + 0.35);
/** (fx) a worn pad's world point (who pal / pip, shot id, sd) */
export const padPt = (who: Sitter, id: number, sd: -1 | 1): V3 => { const s = seatAt(who, id); return unitW(seatK(who, id), padU([s[0] - LAB[0], HIP_Y], sd)); };

// ---------------- the face ----------------
type E1 = Omit<EyeO, "sd" | "skin">;
type Mouth = { kind: "curve"; pts: P2[] } | { kind: "grin"; k: number } | { kind: "o"; k: number } | { kind: "hold"; k: number };
const MY = 0.45 * B_A, MN = 13;
const curve = (w: number, d: (u: number) => number): Mouth => {
  const pts: P2[] = [];
  for (let i = 0; i < MN; i++) { const u = (i / (MN - 1)) * 2 - 1; pts.push([u * w, MY + d(u)]); }
  return { kind: "curve", pts };
};
const dSmile = (u: number) => 3 + 9 * (1 - u * u);
const dFlat = (u: number) => 6 + 1.5 * u * u;

export type Sit = {
  who: Sitter; id: number; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; scare: number; pop: number; brows: [number, number]; browUp: number; mouth: Mouth; blush: number; gloss: number;
  sweat: number; pads: [boolean, boolean]; collar: number; breath: number;
  armR: MArm; armL: MArm; bowl: Bowl; sign: Sign;
};

export const sitState = (who: Sitter, id: number, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean";
  const Hb = who === "bean" ? breathAt(t) : 0, Bm = beanMoodAt(t), Fm = bean ? null : friendMoodAt(t, who), Fo = followAt(t), Pp = popAt(t);
  const scare = bean ? Bm.scared : Fm!.scared, sniff = bean ? Bm.sniff : Fm!.sniff;
  const blink = scare > 0.5 ? 0 : bean ? blinkAt(t).any : friendBlinkAt(t, who);
  const br = 0.005 * cycSin(f, 1, bean ? 0 : who === "pal" ? 0.37 : 0.71);
  let phi = 0;
  const seat = seatAt(who, id);
  SY = seat[1] - 0.45;
  const hip: P2 = [seat[0] - LAB[0], HIP_Y + SY + br * 0.4];
  const Uy = (x: number, y: number): P2 => U(x, y + SY);
  // ---------------- THE FACE (one feeling per line) ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  h.noEyes = true;
  if (who === "pal") { h.hairCol = P.palHair; h.noseHide = true; }
  if (who === "pip") { h.hairCol = P.pipHair; h.noseHide = true; }
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }, { lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }];
  let brows: [number, number] = [0, 1], blush = 0.3, gloss = 0.45, mouth: Mouth = curve(12, dSmile);
  let headDy = 0, tilt = 0, headDx = 0, browUp = 0;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  // THE SNIFF: a LEAN toward the jar (BEAN at his station: screen-right) / the incoming puff (the row: from screen-left); the eyes softly
  // SHUT in a cute savouring curve, a tiny content mouth, the head forward + down a touch (never a hand at the nose)
  if (sniff > 0.001) {
    const dir = bean ? 1 : -1, k = sm(sniff);
    headDx += dir * (bean ? 0.06 : 0.015) * k; headDy += 0.03 * k; tilt += dir * (bean ? 0.12 : 0.05) * k; phi -= dir * (bean ? 0.07 : 0.02) * k;
    setEyes({ lid: 0.93, bot: 0.15, look: [dir * 0.5, 0.3] }, k); setBrows([-8, -3], k); mouth = curve(7, (u) => 5 + 3 * (1 - u * u));
  }
  if (bean) {
    if (Bm.bewildered > 0.001) { const k = Bm.bewildered; setEyes({ lid: 0.1, wide: 0.55, look: [0.2, 0] }, k); setBrows([-12, 3], k); mouth = curve(7, dFlat); }
    if (Bm.curious > 0.001) { const k = Bm.curious; setEyes({ lid: 0.05, wide: 0.5, look: [0.5, 0.2] }, k); setBrows([-7, -1], k); browUp = 10 * k; mouth = curve(9, (u) => 4 + 5 * (1 - u * u)); }
    if (Bm.lookUp > 0.001) { const k = Bm.lookUp; setEyes({ lid: 0, wide: 0.6, look: [0.25, -0.8] }, k); setBrows([-11, -5], k); }
    if (Bm.sees > 0.001) { const k = Bm.sees; setEyes({ lid: 0.05, wide: 0.6, look: [-0.7, 0] }, k); setBrows([-9, -3], k); }
    if (Bm.deadpan > 0.001) { const k = Bm.deadpan; setEyes({ lid: 0.46, bot: 0.1, wide: 0.3, look: [0, 0] }, k); setBrows([3, 3], k); if (k > 0.4) mouth = curve(9, dFlat); }
    // HOLD BREATH (shot 4): flat-DETERMINED eyes (low flat lids, the inner brows pressed down) into the lens, the mouth shut tight between
    // the puffed-up round cheeks (drawn in drawSitBody); the hands stay calmly clasped at the chest
    if (Hb > 0.001) { const k = cl01(Hb); setEyes({ lid: 0.52, bot: 0.12, wide: 0.3, look: [0, 0] }, k); setBrows([7, -3], k); blush = lerp(blush, 0.7, k); if (k > 0.25) mouth = { kind: "hold", k }; }
    if (Bm.grin > 0.001) { const g = Bm.grin; setEyes({ bot: 0.14, wide: 0.5, look: [0, 0] }, g); setBrows([-2, 0], g); blush = lerp(blush, 0.65, g); mouth = g > 0.12 ? { kind: "grin", k: g } : curve(18, dSmile); headDy += 0.016 * Fo.nod; tilt += 0.03 * Fo.nod; }
  } else if (Fm) {
    if (Fm.watch > 0.001 && sniff < 0.5) setEyes({ look: [0.6, -0.2] }, Fm.watch);
    headDy += 0.006 * Fm.crunch;
  }
  // THE CUTE SCARED FACE (every character): wide round eyes, raised brows, a tiny closed "o" mouth
  if (scare > 0.001) { const k = sm(scare); setBrows([-14, -3], k); browUp *= 1 - k; if (k > 0.3) mouth = { kind: "o", k }; blush = lerp(blush, 0.15, k); }
  const pop = bean ? Pp.eyes + 0.3 * Pp.hook : 0;
  // scared-wide: the eyes stay OPEN (a sniff never half-shuts a scared eye)
  eyes = eyes.map((e) => ({ ...e, lid: lerp(Math.max(e.lid, blink), 0, sm(cl01((scare - 0.3) / 0.4))) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0] + M(headDx), hb[1] + M(headDy)];
  const sweat = sweatAt(t, who), Pd = padsAt(t);
  const pads: [boolean, boolean] = bean || Pd.worn <= 0 ? [false, false] : [padHopU(who === "pal" ? 0 : 2, t) <= 0, padHopU(who === "pal" ? 1 : 3, t) <= 0];
  const collar = 0, breath = Hb;

  // ---------------- THE ARMS ----------------
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5), M(0.03));
  const SR = S3(-1), SL = S3(1);
  // (the elbows point toward the lens + down: they stay inside the sitter's own torso, never over a neighbour)
  const PR: V3u = [-0.1, 0.7, 0.9], PL: V3u = [0.1, 0.7, 0.9];
  // FREE REST: both smooth round fist-mittens CLASPED together high on the chest just under the collar (never lower)
  // (ASYMMETRIC, never a mirrored pair: the right fist upright at the sternum, the left mitten lying ACROSS its lower half in front)
  const restR = armTo(J, SR, Uy(hip[0] - 0.012, 0.93), 0.2, 0.3, PR), restL = armTo(J, SL, Uy(hip[0] + 0.03, 0.893), 0.25, -1.5, PL);
  let armR = restR, armL = restL;
  // ---- THE POPCORN BOWL (PAL + PIP in the cinema): held in BOTH mittens at CHEST height, the mittens on its rim ----
  let bowl: Bowl = null;
  if (!bean) {
    const Pc = popcornAt(t, who);
    if (Pc.held > 0) {
      const z = 0.2, kk = J.k(M(z)), c = Uy(hip[0], 0.95 + 0.006 * Pc.crunch);
      bowl = { c, k: kk, crunch: Pc.crunch };
      const hw = M(BOWL_W / 2) * kk + M(0.01);
      // (the elbows a little out: the cotton pads tucked under the arms stay in view)
      const BP: V3u = [0.22, 0.85, 0.5];
      armR = armTo(J, SR, [c[0] - hw, c[1] + M(0.01)], z + 0.01, 0.7, [-BP[0], BP[1], BP[2]]); armL = armTo(J, SL, [c[0] + hw, c[1] + M(0.01)], z + 0.01, -0.7, BP);
    }
  }
  // ---- BEAN's SHRUG ("no idea why"): SHORT bent sleeves, both OPEN palms at SHOULDER height just outside the shoulders, splayed outward ----
  if (bean && Bm.shrug > 0.001) {
    const k = Bm.shrug, SP: V3u = [0.6, 0.45, 0.8];
    // two beats: the OPEN palms (fingers pointing OUTWARD, away from the face) slide straight OUT at chest height (k 0-0.55), then rise to
    // just outside the shoulders (0.55-1); back the same way (closing only once back at the chest). Never near the chin.
    const kOut = sm(cl01(k / 0.55)), kUp = sm(cl01((k - 0.55) / 0.45));
    const oR = armTo(J, SR, Uy(hip[0] - 0.3, 0.92), 0.2, -1.7, [-SP[0], SP[1], SP[2]], 1), oL = armTo(J, SL, Uy(hip[0] + 0.3, 0.92), 0.2, 1.7, SP, 1);
    const sR = armTo(J, SR, Uy(hip[0] - 0.3, 1.02), 0.2, -0.8, [-SP[0], SP[1], SP[2]], 1), sL = armTo(J, SL, Uy(hip[0] + 0.3, 1.02), 0.2, 0.8, SP, 1);
    if (kUp > 0) { armR = mixArm(J, oR, sR, kUp, 0); armL = mixArm(J, oL, sL, kUp, 0); }
    else if (kOut > 0) {
      armR = mixArm(J, armR, oR, kOut, 0); armL = mixArm(J, armL, oL, kOut, 0);
      // the open fingers turn OUTWARD at once (never an upright open hand under the chin)
      const ka = sm(cl01(k / 0.04)); armR.a = lerpAng(restR.a, oR.a, ka); armL.a = lerpAng(restL.a, oL.a, ka);
    }
    // (the mittens are OPEN four-lobe palms the whole way: a smooth fist -> open palm swap at the chest clasp, never a half-open bumpy fist)
    armR.flat = armL.flat = k > 0.004 ? 1 : 0;
  }
  // ---- FOLLOW (shot 5): the sign in BEAN's RIGHT fist at chest height (board + pole ONE piece scaling about the fist); gone with THE POOF ----
  let sign: Sign = null;
  if (bean && id === 5) {
    // the fist is AT the grip from the cut (632), so board + pole appear as ONE piece about it; after THE POOF the fist (still a smooth
    // closed fist: never an empty raised hand or a claw) drops back to the chest clasp 704-712
    const toGrip = f < 704 ? 1 : 1 - k1(f, [[704, 0], [712, 1]]);
    if (toGrip > 0.001) {
      // the hand is a smooth closed FIST round the pole the whole time the sign exists (never an open hand with a pole rising out of its
      // lobes), and OPENS into a palm only once board + pole are gone under THE POOF (704-707: never an empty raised fist)
      const gripA = armTo(J, SR, U(GRIP_W[0], GRIP_W[1] + 0.006 * Fo.nod), 0.12, 0.05, PR, 0);
      armR = mixArm(J, armR, gripA, toGrip, 0.03);
      if (Fo.sign > 0.02) sign = { grip: palmOf(armR), s: Math.min(Fo.sign, 1.08) };
    }
  }
  return { who, id, f, lt, hip, phi, hc, tilt, br, head: h, eyes, scare, pop, brows, browUp, mouth, blush, gloss, sweat, pads, collar, breath, armR, armL, bowl, sign };
};

/** (memo) a sitter's state for shot id + the shot camera C */
const memo = new Map<string, Sit>();
export const sitAt = (who: Sitter, id: number, t: number, C: V3, lt = -2.3) => {
  const key = `${who}|${id}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}|${lt}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const s = sitState(who, id, t, projector(seatK(who, id), C), lt);
  memo.set(key, s); if (memo.size > 192) memo.delete(memo.keys().next().value as string);
  return s;
};

// ---------------- drawing ----------------
const drawMouth = (p: Pen, m: Mouth) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  if (m.kind === "curve") { p.stroke(m.pts, 6.5); return; }
  if (m.kind === "o") {
    // the tiny CLOSED scared "o": a small dark filled oval (no teeth, no tongue, nothing inside)
    const k = cl01(m.k); p.ell(0, MY + 8, 6 + 3 * k, 8 + 4 * k, P.oMouth, 4.5); return;
  }
  if (m.kind === "hold") {
    // the mouth SHUT tight between the puffed cheeks: a tiny pressed line with soft dimple ends (never open)
    const k = cl01(m.k), w = 9 * k + 4;
    p.stroke(thru([-w, MY + 9], [0, MY + 7], [w, MY + 9], 8), 6.5);
    for (const sd of [-1, 1]) p.stroke([[sd * (w + 2), MY + 5], [sd * (w + 4), MY + 12]], 4, rgba(INK, 0.6));
    return;
  }
  // a CLOSED happy grin: a wide deep smile curve (never an open mouth showing inside)
  const k = cl01(m.k), w = 18 + 8 * k, lo = 13 + 9 * k;
  p.stroke(thru([-w, MY + 5], [0, MY + 5 + lo], [w, MY + 5], 12), 7.5);
};
const shirt = (s: Sit) => (s.who === "bean" ? [P.shirt, P.shirtDk] : s.who === "pal" ? [P.palShirt, P.palShirtDk] : [P.pipShirt, P.pipShirtDk]);
/** the torso (body frame): a soft rounded long-sleeved top, a neckline (BEAN: a cosy ROLL COLLAR; PIP: a hood roll behind the neck) */
const torso = (p: Pen, s: Sit) => {
  const [c0, c1] = shirt(s), c = bodyU(s.hip, s.phi, 0, 0.25 + s.br * 0.3), RX = M(0.205), RY = M(0.27);
  if (s.who === "pip") { const hd = bodyU(s.hip, s.phi, 0, 0.5); p.ell(hd[0], hd[1], M(0.15), M(0.06), c1, 5); }
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.0, nBot: 3.0, egg: 0.1, asym: 0, rot: 0, noise: 0.008, seed: 31 }, 64);
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.42);
    p.inkRing(pts, 5, 6, 0.4);
  });
  const nk = bodyU(s.hip, s.phi, 0, 0.53);
  local(p, nk[0], nk[1], -s.phi, () => p.poly(rrect(-M(0.05), -M(0.05), M(0.05), M(0.04), 12), SKIN_B, 4.5));
  if (s.who === "bean") { const cl = bodyU(s.hip, s.phi, 0, 0.5); p.poly(rrect(cl[0] - M(0.1), cl[1] - M(0.03), cl[0] + M(0.1), cl[1] + M(0.035), 16), P.collar, 4.5); }
};
/** the lap: ONE wide soft shorts mass on the drum stool (nothing tall, thin or knob-like at the hips) */
const lap = (p: Pen, s: Sit) => {
  const shorts = s.who === "bean" ? P.shorts : s.who === "pal" ? P.palShorts : P.pipShorts;
  const hx = s.hip[0], sdk = s.who === "bean" ? P.shortsDk : "#2a2a3a";
  const pts: P2[] = thru(U(hx - 0.16, 0.6), U(hx - 0.215, 0.52), U(hx - 0.2, 0.45), 10)
    .concat(thru(U(hx - 0.19, 0.43), U(hx, 0.445), U(hx + 0.19, 0.43), 12))
    .concat(thru(U(hx + 0.2, 0.45), U(hx + 0.215, 0.52), U(hx + 0.16, 0.6), 10));
  p.shadedFill(pts, shorts, sdk, s.lt, M(0.2), 0.35); p.inkRing(pts, 5, 6, 0.4);
  p.g.lineCap = "round"; p.stroke(thru(U(hx, 0.56), U(hx + 0.004, 0.5), U(hx, 0.455), 8), 3.5, rgba(INK, 0.4));
};
const SLV_W = M(0.09);
const sleeve = (p: Pen, A: MArm, s: Sit) => {
  const [c0, c1] = shirt(s), S = A.S, E = A.E, W = A.W, g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const path = Math.hypot(E[0] - mixP(S, W, 0.5)[0], E[1] - mixP(S, W, 0.5)[1]) < 1 ? [S, E, W] : thru(S, E, W, 14);
  const k = (A.hk + 1) / 2;
  p.stroke(path, SLV_W * k + 10, INK); p.stroke(path, SLV_W * k, c0);
  p.stroke(path.slice(Math.floor(path.length * 0.5)).map(([x, y]) => [x + 3, y + 5] as P2), SLV_W * 0.26, rgba(c1, 0.4));
  const d: P2 = [W[0] - E[0], W[1] - E[1]], dl = Math.hypot(d[0], d[1]) || 1, u: P2 = [d[0] / dl, d[1] / dl], n: P2 = [-u[1], u[0]], cw = SLV_W * A.hk * 0.56;
  const c: P2 = [W[0] - u[0] * M(0.035) * A.hk, W[1] - u[1] * M(0.035) * A.hk];
  p.poly([[c[0] + n[0] * cw, c[1] + n[1] * cw], [W[0] + n[0] * cw, W[1] + n[1] * cw], [W[0] - n[0] * cw, W[1] - n[1] * cw], [c[0] - n[0] * cw, c[1] - n[1] * cw]], P.cuff, 4);
};
/** the MITTEN: one round paddle (no thumb, no fingers); flat 1 = the OPEN PALM (one smooth convex outline + soft lobes) */
/** THE MITTEN OUTLINE (local: the wrist at the origin, the fingers toward -y): fl 0 = ONE smooth round paddle (a fist / a grip: no bump, no
 *  lobe, no crease, nothing protruding); fl 1 = an OPEN PALM whose flat top carries FOUR EQUAL finger lobes (all at the same height: the
 *  outer ones never lower, so no lobe can read as a thumb or a lone digit). Every in-between keeps the four lobes equal + symmetric. */
export const mittShape = (w0: number, l0: number, c0: number, fl: number, n = 72): { pts: P2[]; w: number; l: number; cy: number; dips: P2[] } => {
  const f = cl01(fl), w = w0 * (1 + 0.3 * f), l = l0 * (1 + 0.7 * f), cy = -c0 * (1 + 0.62 * f);
  const ex = 2 + 4.5 * f, lob = l * 0.34 * sm(cl01((f - 0.15) / 0.6)), pts: P2[] = [];
  // the top (fingers), right -> left: a flat-topped super-ellipse minus three equal V-soft dips (= four equal lobes)
  for (let i = 0; i <= n; i++) {
    const ux = 1 - (2 * i) / n, prof = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex);
    const dip = lob * Math.pow(1 - Math.abs(Math.sin(2 * Math.PI * (ux + 1))), 2.2) * (Math.abs(ux) < 0.9 ? 1 : 0);
    pts.push([ux * w, cy - l * prof + dip]);
  }
  // the bottom (the heel of the hand, toward the wrist): a soft half-ellipse, left -> right
  for (let i = 1; i < n / 2; i++) { const a = Math.PI - (i / (n / 2)) * Math.PI; pts.push([Math.cos(a) * w, cy + Math.sin(a) * l * 0.9]); }
  const dips: P2[] = [-0.5, 0, 0.5].map((ux) => [ux * w, cy - l * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(ux), ex)), 1 / ex) + lob]);
  return { pts, w, l, cy, dips };
};
/** draw one mitten (open palm / fist) at card point W, angle a, scale k (cast_lg_sci uses it too: ONE mitten design) */
export const drawMitt = (p: Pen, W: P2, a: number, k: number, fl: number, w0 = MW, l0 = ML, c0 = MC) => {
  local(p, W[0], W[1], a, () => {
    const S = mittShape(w0, l0, c0, fl), f = cl01(fl);
    p.shadedFill(S.pts, SKIN_B, "#e8a888", -2.3, S.w, 0.35);
    if (f > 0.35) alpha(p, cl01((f - 0.35) / 0.4), () => {
      p.ell(0, S.cy + S.l * 0.25, S.w * 0.5, S.l * 0.34, rgba("#ffc4b4", 0.4), 0);
      for (const d of S.dips) p.stroke([[d[0], d[1] + 2], [d[0] * 0.94, d[1] + S.l * 0.22]], 3.2, rgba("#b8705e", 0.7));
    });
    p.poly(S.pts, null, 4.6);
  }, k);
};
const mitten = (p: Pen, A: MArm) => drawMitt(p, A.W, A.a, A.hk, A.flat);
/** THE FOLLOW SIGN: the pink pill board on a short cream pole straight up out of his fist: ONE piece scaling about the grip */
const drawSign = (p: Pen, sg: NonNullable<Sign>) => {
  const grip = sg.grip, c = signCenter(grip, 1), w = M(FOLLOW_W), h = M(FOLLOW_H);
  local(p, grip[0], grip[1], 0, () => {
    // the pole goes STRAIGHT UP out of the fist (screen-left of his ear) into the board's left part: never behind his head
    const top: P2 = [0, c[1] - grip[1] + h * 0.45], b0: P2 = [0, M(0.03)];
    p.g.lineCap = "butt"; p.stroke([b0, top], M(0.026) + 9, INK); p.stroke([b0, top], M(0.026), "#fff4e4"); p.g.lineCap = "round";
    drawPlate(p.g, "FOLLOW", c[0] - grip[0], c[1] - grip[1], w, h, P.follow, P.followText);
  }, sg.s);
};
export const signCenter = (grip: P2, s: number): P2 => [grip[0] + M(BOARD_D[0]) * s, grip[1] - M(BOARD_D[1]) * s];
export const signC = (sg: NonNullable<Sign>): P2 => signCenter(sg.grip, sg.s);
/** a soft DOT EYE (head-local, centred on the eye): lid 0 open .. 1 shut, look shifts the dot, bot a small lower squint */
const dotEye = (p: Pen, e: E1, gloss: number) => {
  const lid = cl01(e.lid), rx = 15 + 3 * cl01(e.wide ?? 0), ry = 20 + 3 * cl01(e.wide ?? 0), lk = e.look ?? [0, 0];
  const cx = lk[0] * 7, cy = 2 + lk[1] * 6;
  if (lid > 0.88) { p.g.lineCap = "round"; p.stroke(thru([cx - rx - 3, cy - 1], [cx, cy + 7], [cx + rx + 3, cy - 1], 10), 6.5); return; }
  const yl = cy - ry + 2 * ry * lid * 0.9, yb = cy + ry - 2 * ry * cl01(e.bot ?? 0) * 0.35;
  const pts: P2[] = [];
  for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; pts.push([cx + rx * Math.cos(a), Math.min(yb, Math.max(yl, cy + ry * Math.sin(a)))]); }
  p.poly(pts, "#2a1a20", 0);
  const k = gloss * cl01(1 - lid * 1.4);
  if (k > 0.02) alpha(p, k, () => { p.clip(pts, () => { p.dot(cx - 5, cy - 7, 5.5, rgba(WHITE, 0.95)); p.dot(cx + 5, cy + 7, 2.6, rgba(WHITE, 0.85)); }); });
  if (lid > 0.04) { const w = rx * Math.sqrt(Math.max(0, 1 - ((yl - cy) / ry) ** 2)) + 4; p.g.lineCap = "round"; p.stroke([[cx - w, yl], [cx + w, yl]], 6); }
};
/** THE CUTE SCARED EYE (head-local, centred on the eye): a big round WHITE (ink ring) + a dark round pupil + two shines; pop grows it */
export const wideEye = (p: Pen, look: P2, pop: number, lid = 0, r0 = 21, pr0 = 9.5) => {
  const rx = r0 * (1 + 0.4 * pop), ry = rx * 1.12, cx = look[0] * 4, cy = look[1] * 4;
  p.ell(cx, cy, rx, ry, P.eyeWhite, 4.5);
  const pr = pr0 * (1 - 0.15 * pop), px = cx + look[0] * rx * 0.35, py = cy + look[1] * ry * 0.35;
  p.dot(px, py, pr, P.pupil); p.dot(px - pr * 0.4, py - pr * 0.45, pr * 0.42, rgba(WHITE, 0.95)); p.dot(px + pr * 0.35, py + pr * 0.4, pr * 0.2, rgba(WHITE, 0.8));
  if (lid > 0.04) { const yl = cy - ry + 2 * ry * cl01(lid) * 0.9; p.clip(rrect(cx - rx - 2, cy - ry - 6, cx + rx + 2, yl, 4), () => p.ell(cx, cy, rx + 1, ry + 1, SKIN_B, 0)); p.g.lineCap = "round"; p.stroke([[cx - rx, yl], [cx + rx, yl]], 5); }
};
/** cute light-blue SWEAT TEARDROPS on the forehead (1-3 by amount; head-local) */
export const sweatDrops = (p: Pen, amt: number, top = -0.5 * B_A) => {
  const n = amt > 0.85 ? 3 : amt > 0.45 ? 2 : amt > 0.05 ? 1 : 0;
  const at: P2[] = [[0.42 * B_A, top], [-0.5 * B_A, top + 10], [0.12 * B_A, top - 14]];
  for (let i = 0; i < n; i++) {
    const [x, y] = at[i], r = 9;
    const pts: P2[] = [];
    for (let j = 0; j <= 24; j++) { const a = (j / 24) * Math.PI * 2; const pull = Math.max(0, -Math.sin(a)); pts.push([x + r * Math.cos(a) * (1 - 0.75 * pull), y + r * Math.sin(a) - pull * r * 0.9]); }
    p.poly(pts, P.sweat, 3.5); p.dot(x - 3, y - 1, 2.6, P.sweatHi);
  }
};
/** BODY layer: the torso + the head + the face (+ PAL's ginger curls, PIP's bob + beanie, sweat, BEAN's collar over his nose) */
export const drawSitBody = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  torso(p, s);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    if (s.who === "pal") {
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + 0.9 * (i / 8)); p.ell(Math.cos(a) * B_A * 0.92, Math.sin(a) * B_A * 0.98 - 6, 26, 24, P.palHair, 4); }
      for (let i = 0; i < 4; i++) { const x = (-0.45 + 0.3 * i) * B_A; p.ell(x, -0.86 * B_A, 22, 20, P.palHair, 4); p.ell(x - 6, -0.86 * B_A - 7, 8, 5, rgba(WHITE, 0.3), 0); }
    }
    if (s.who === "pip") {
      for (const sd of [-1, 1]) p.ell(sd * B_A * 0.9, -0.05 * B_A, 0.26 * B_A, 0.55 * B_A, P.pipHair, 4.5);
      // a SOFT KNIT BEANIE: a slouchy rounded dome with knit rib lines, a folded ribbed cuff, a fluffy round pom
      const hat: P2[] = [];
      for (let i = 0; i <= 32; i++) { const a = Math.PI * (1 + i / 32), sl = 1 + 0.1 * Math.sin(Math.PI * (i / 32)) ** 2; hat.push([Math.cos(a) * B_A * 1.0, -0.4 * B_A + Math.sin(a) * B_A * 0.8 * sl]); }
      p.poly(hat, P.pipHat, 4.6);
      p.clip(hat, () => { for (let i = -3; i <= 3; i++) p.stroke(thru([i * 0.2 * B_A, -0.42 * B_A], [i * 0.17 * B_A, -0.85 * B_A], [i * 0.08 * B_A, -1.2 * B_A], 8), 3, rgba(P.pipHatDk, 0.55)); });
      const cuff = rrect(-B_A * 1.07, -0.56 * B_A, B_A * 1.07, -0.3 * B_A, 0.13 * B_A);
      p.poly(cuff, P.pipHat, 4.4);
      p.clip(cuff, () => { for (let i = -9; i <= 9; i++) p.stroke([[i * 0.115 * B_A, -0.53 * B_A], [i * 0.115 * B_A, -0.33 * B_A]], 4, rgba(P.pipHatDk, 0.6)); });
      const pom: P2[] = [];
      for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, r = 0.19 * B_A * (1 + 0.08 * Math.cos(a * 7)); pom.push([Math.cos(a) * r, -1.22 * B_A + Math.sin(a) * r]); }
      p.poly(pom, P.pipHat, 4.2); p.ell(-0.06 * B_A, -1.27 * B_A, 0.07 * B_A, 0.045 * B_A, rgba(WHITE, 0.45), 0);
    }
    if (s.who !== "bean") { p.ell(0, NOSE_Y, 15, 12, "#ffb89a", 4.5); p.ell(-4, NOSE_Y - 4, 5, 3.5, rgba(WHITE, 0.6), 0); }
    for (const sd of [-1, 1]) p.ell(sd * 0.58 * B_A, 0.3 * B_A, 0.17 * B_A, 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    // the eyes: soft dot eyes cross-fading into THE CUTE SCARED EYES
    const wk = sm(cl01((s.scare - 0.3) / 0.4));
    for (const [sd, e] of [[-1, s.eyes[0]], [1, s.eyes[1]]] as [-1 | 1, E1][]) {
      local(p, sd * EYE_X, EYE_Y, 0, () => {
        // ONE eye at a time (never two cross-faded eyes): the dark dot GROWS a white ring around it (the pupil shrinking) = THE MORPH
        if (wk <= 0.02) dotEye(p, e, s.gloss);
        else wideEye(p, e.look ?? [0, 0], s.pop, e.lid, lerp(16.5, 21, sm(wk)), lerp(16, 9.5, sm(wk)));
      });
    }
    // the BROWS sit just above the eye tops (dot eye / scared eye blended); brows = [inner, outer] offsets (negative = up), browUp lifts the
    // screen-right brow ("hmm?"); a soft skin rim keeps them readable where they cross the fringe
    {
      const wd = cl01(s.eyes[0].wide ?? 0), topDot = EYE_Y + 2 - (20 + 3 * wd), topWide = EYE_Y - 21 * (1 + 0.4 * s.pop) * 1.12, by = lerp(topDot, topWide, wk) - 13;
      for (const sd of [-1, 1] as (-1 | 1)[]) {
        const b = s.brows, up = sd > 0 ? s.browUp : 0, a: P2 = [sd * (EYE_X - 19), by + b[0] - up], c: P2 = [sd * (EYE_X + 22), by + b[1] + 3 - up], m: P2 = [sd * (EYE_X + 1), (a[1] + c[1]) / 2 - 4];
        const pts = thru(a, m, c, 10);
        p.g.lineCap = "round"; p.stroke(pts, 8.5 + 6, s.who === "bean" ? "#9a6a48" : rgba(SKIN_B, 0.9)); p.stroke(pts, 8.5);
      }
    }
    sweatDrops(p, s.sweat);
    drawMouth(p, s.mouth);
    // HOLD BREATH (shot 4): BEAN's cheeks PUFFED UP big + round (bulging past his face outline), blushing, a soft shine on each
    if (s.breath > 0.001) {
      const k = s.breath, r = 0.38 * B_A * k, cx = 0.62 * B_A + 0.04 * B_A * k, cy = 0.46 * B_A;
      for (const sd of [-1, 1]) {
        const x = sd * cx;
        p.ell(x, cy, r, r * 0.96, SKIN_B, 0);
        p.g.lineCap = "round";
        const arcP = (a0: number, a1: number): P2[] => { const o: P2[] = []; for (let i = 0; i <= 20; i++) { const a = a0 + (a1 - a0) * (i / 20); o.push([x + r * Math.cos(a), cy + r * 0.96 * Math.sin(a)]); } return o; };
        // the OUTER rim inked (the bulge past the head outline), the inner rim a soft crease
        p.stroke(sd > 0 ? arcP(-1.25, 1.55) : arcP(Math.PI - 1.55, Math.PI + 1.25), 4.6);
        p.stroke(sd > 0 ? arcP(1.75, 3.6) : arcP(-0.46, 1.39), 3.2, rgba(INK, 0.35));
        p.ell(x + sd * 0.05 * B_A, cy + 0.06 * B_A, r * 0.55, r * 0.34, rgba("#ff8a9a", 0.55), 0);
        p.ell(x - sd * 0.08 * B_A, cy - 0.16 * B_A * k, r * 0.26, r * 0.15, rgba(WHITE, 0.75), 0);
      }
    }
  }, HEAD_K);
  p.ol = olS;
};
export const drawSitLap = (p: Pen, s: Sit) => { const olS = p.ol; p.ol = 5; lap(p, s); p.ol = olS; };
/** THE POPCORN BOWL: a round red-and-white striped bowl, a heap of cream kernels on top (held in both mittens at chest height) */
const drawBowl = (p: Pen, b: NonNullable<Bowl>) => {
  const w = M(BOWL_W) / 2, h = M(BOWL_H);
  local(p, b.c[0], b.c[1], 0, () => {
    for (let i = 0; i < 7; i++) { const x = (-0.75 + 0.25 * i) * w, y = -h * (0.15 + 0.2 * Math.sin(i * 1.7) ** 2); p.ell(x, y, w * 0.22, w * 0.18, P.corn, 3.5); }
    const pts: P2[] = [[-w, 0]];
    for (let i = 0; i <= 16; i++) { const a = Math.PI * (i / 16); pts.push([-Math.cos(a) * w * 0.98, Math.sin(a) * h]); }
    p.poly(pts, P.bowl, 4.5);
    for (const x of [-0.5, 0, 0.5]) p.stroke([[x * w, 4], [x * w * 0.8, h * 0.85]], 7, rgba(P.bowlStripe, 0.9));
  }, b.k);
};
/** a worn COTTON PAD's spot (card units, HANDS layer): tucked under the arm at the torso's side just below the elbow (sd -1 = the
 *  sitter's RIGHT = screen-left) */
export const padHandU = (s: Sit, sd: -1 | 1): P2 => {
  // just UNDER the elbow on the torso's side (clear of the mittens + the bowl: never reads as a hand)
  const A = sd < 0 ? s.armR : s.armL, E = A.E, side = U(s.hip[0] + sd * 0.2, 0.77);
  return [lerp(side[0], E[0], 0.15), Math.max(side[1], E[1] + SLV_W * 0.75)];
};
/** HANDS layer: the sleeves, the cotton pads under the arms, the popcorn bowl, the mittens (over the bowl's rim) */
export const drawSitHands = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL, s); sleeve(p, s.armR, s);
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    if (!s.pads[sd < 0 ? 0 : 1]) continue;
    const q = padHandU(s, sd), k = (sd < 0 ? s.armR : s.armL).hk;
    p.ell(q[0], q[1], M(0.07) * k, M(0.058) * k, P.pad, 4.2); p.ell(q[0] + 4, q[1] + 7, M(0.036) * k, M(0.02) * k, rgba(P.padDk, 0.9), 0);
  }
  if (s.bowl) drawBowl(p, s.bowl);
  mitten(p, s.armL); mitten(p, s.armR);
  p.ol = olS;
};
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * B_A * 1.9;
  return [bodyU(s.hip, s.phi, -0.28, 0), bodyU(s.hip, s.phi, 0.28, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.4], [s.hc[0] + a, s.hc[1] + a]];
};
export const lapPts = (s: Sit): P2[] => [U(s.hip[0] - 0.34, -0.03), U(s.hip[0] + 0.34, 0.7)];
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.14), A.W[1] - M(0.14)], [A.W[0] + M(0.14), A.W[1] + M(0.14)]);
  if (s.bowl) pts.push([s.bowl.c[0] - M(0.16) * s.bowl.k, s.bowl.c[1] - M(0.12) * s.bowl.k], [s.bowl.c[0] + M(0.16) * s.bowl.k, s.bowl.c[1] + M(0.14) * s.bowl.k]);
  for (const sd of [-1, 1] as (-1 | 1)[]) if (s.pads[sd < 0 ? 0 : 1]) { const q = padHandU(s, sd); pts.push([q[0] - M(0.07), q[1] - M(0.07)], [q[0] + M(0.07), q[1] + M(0.07)]); }
  return pts;
};
/** THE SIGN layer (a card BEHIND BEAN's body plane by SIGN_DZ; THE POOF lives between this layer and his body) */
export const SIGN_DZ = 0.14;
export const drawSitSign = (p: Pen, s: Sit) => { if (s.sign) { const olS = p.ol; p.ol = 5; drawSign(p, s.sign); p.ol = olS; } };
export const signPts = (s: Sit): P2[] => {
  if (!s.sign) return [];
  const c = signC(s.sign), k = s.sign.s;
  return [[c[0] - M(FOLLOW_W / 2 + 0.06) * k, c[1] - M(FOLLOW_H / 2 + 0.06) * k], [c[0] + M(FOLLOW_W / 2 + 0.06) * k, c[1] + M(FOLLOW_H / 2 + 0.06) * k], [s.sign.grip[0] - M(0.05), s.sign.grip[1] + M(0.06)]];
};
/** (contracts) head-local point -> card units */
export const headPt = (s: Sit, v: P2): P2 => { const x = v[0] * HEAD_K, y = v[1] * HEAD_K, c = Math.cos(s.tilt), sn = Math.sin(s.tilt); return [s.hc[0] + x * c - y * sn, s.hc[1] + x * sn + y * c]; };
export const MOUTH_HY = MY;
/** (contracts) the nose (head-local) */
export const NOSE_HY = NOSE_Y;
/** (contracts) a card point on the BODY plane -> world */
export const sitW = (who: Sitter, id: number, P2u: P2): V3 => unitW(seatK(who, id), P2u);
