// OWNER: agent c (cast). BEAN + PAL IN THEIR LAWN CHAIRS for "Mosquito" (shots 1, 3, 4 = THE YARD): each ONE seated character drawn on
// THREE camera-exact layers of the same card (the plane z = BEAN_CARD_Z / PAL_CARD_Z, yaw 0; card units = world metres x UM: x = 300 + wx * UM,
// y = 975 - wy * UM, so every drawn point IS its world point on that plane, and contract points (the drum table, the FOLLOW board, the crown
// seat) are projected onto it exactly for the shot camera):
//   BODY  (the card plane)        the sweatshirt / tee torso, the head (rlHead: BEAN = messy brown hair, his normal RED nose; PAL = the same
//                                 bean head with CURLY GINGER HAIR) + CUTE CARTOON EYES; BEAN's TINY GOLDEN CROWN while it sits on his hair
//                                 (crownAt.seat, 686-820: it rides his head through THE NOD)
//   LAP   (nearer by LAP_DZ)      the shorts + the knee socks on the chair seat (the legs hang to the blanket)
//   HANDS (nearer by HAND_DZ)     both LONG SLEEVES (cream cuffs) + round MITTENS (no thumb, no fingers: nothing can protrude) + every held
//                                 item: THE WATERMELON SLICE (both mittens, CHEST height), the FOLLOW SIGN (board + pole ONE piece)
// (nearer() is an exact homothety about the lens: the three layers look like one drawing.)
// SEAT RULES: upright, hands at CHEST height and above (clamped: CHEST_MIN), mittens only, arms short + bent + sleeved, never across a face,
// never in front of the lower belly / hips; every transition LIFTED (mixArm); the melon slice flat, held at chest height; set down on THE
// DRUM TABLE (its top is at chest height).
// LEAD PLACEHOLDER (the planefood seated kit re-pointed). agent c BUILDS: THE DEADPAN-ANNOYED face (frame 0 = 854), "who, me?", the puzzled
// glance at the puffs, the wonder at the bulbs, the deadpan, the soaked calm under the bubbles (+ the hair a little messier with
// calendarAt.grow), THE MEME (the slow deadpan NOD + BOTH OPEN PALMS at SHOULDER height: short bent sleeved arms, palms out, beside the
// head, never above it, never across the face), PAL's munch / smug grin / wonder / clap-cheer (open mittens at CHEST height, one clap per
// beat) / hello wave (an open mitten at shoulder height), FOLLOW (the sign about BEAN's RIGHT fist; it vanishes inside THE POOF on 813),
// the melons back up = frame 0.
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, MQ_PAL, YARD, BEAN_CARD_Z, PAL_CARD_Z, CHAIR_B_X, CHAIR_P_X, DRUM_C, DRUM_Y, FOLLOW_C, FOLLOW_W, FOLLOW_H, CROWN_W, FPS, k1, cycSin, beatPh, BEAT_P,
  blinkAt, palBlinkAt, youAt, melonAt, cheerAt, crownAt, followAt, beanMoodAt, palMoodAt, calendarAt,
} from "./story";
import { Card, unitW } from "./fx_cam";
import { UM, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, NOSE_Y } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, rotH, lerpAng, sm, projector } from "./cast_tn_kit";
import { cuteEye, EyeO } from "./cast_dm_eye";
import { drawPlate } from "./glyph";

const P = MQ_PAL;
export type Sitter = "bean" | "pal";
export const SEAT_SC = 1;
/** the seated cards (YARD origin on each character's plane) */
export const SEAT_K: Record<Sitter, Card> = {
  bean: { O: [YARD[0], YARD[1], YARD[2] + BEAN_CARD_Z], S: SEAT_SC, yaw: 0, roll: 0 },
  pal: { O: [YARD[0], YARD[1], YARD[2] + PAL_CARD_Z], S: SEAT_SC, yaw: 0, roll: 0 },
};
/** the layers' depth offsets (m toward the lens): the lap on the seat, the hands in front of the chest */
export const LAP_DZ = 0.18, HAND_DZ = 0.3;
/** world metres on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + (wx - YARD[0]) * UM, 975 - (wy - YARD[1]) * UM];
const M = (m: number) => m * UM;

// ---------------- the body frame ----------------
const HIP_X: Record<Sitter, number> = { bean: CHAIR_B_X, pal: CHAIR_P_X };
const HIP_Y = 0.56, HEAD_UP = 0.74;
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));
const SH_X = 0.155, SH_Y = 0.47;
/** the lowest a mitten may ever be (world y): chest height */
const CHEST_MIN = 0.86;

// ---------------- the mitten arm (3D IK at exact lengths, projected) ----------------
const MW = M(0.04), ML = M(0.05), MC = M(0.048);
export type MArm = { S3: V3u; E3: V3u; W3: V3u; pole: V3u; a: number; flat: number; S: P2; E: P2; W: P2; hk: number; big?: number };
const solve = (J: Proj, S3: V3u, Wt: V3u, pole: V3u, a: number, flat: number): MArm => {
  const [E, W] = solveArm(S3, Wt, pole);
  return { S3, E3: E, W3: Wt, pole, a, flat, S: J.pr(S3), E: J.pr(E), W: J.pr(W), hk: J.k(W[2]) };
};
/** the palm centre (card units) */
export const palmOf = (A: MArm): P2 => { const r = rotH([0, -MC], A.a); return [A.W[0] + A.hk * r[0], A.W[1] + A.hk * r[1]]; };
/** an arm whose PALM CENTRE lands on card point Pc (card units) at depth z (m toward the lens), mitten angle a; never below chest height */
const armTo = (J: Proj, S3: V3u, Pc: P2, z: number, a: number, pole: V3u, flat = 0): MArm => {
  const Pq: P2 = [Pc[0], Math.min(Pc[1], U(0, CHEST_MIN)[1])];
  const hk = J.k(M(z)), r = rotH([0, -MC], a);
  return solve(J, S3, J.un([Pq[0] - hk * r[0], Pq[1] - hk * r[1]], M(z)), pole, a, flat);
};
const nrm = (v: V3u): V3u => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
let FWD = 0.6;
/** blend a -> b through the way-point m (u 0..1: a -> m over the first half, m -> b over the second) */
const viaArm = (J: Proj, a: MArm, m: MArm, b: MArm, u: number) => (u <= 0 ? a : u >= 1 ? b : u < 0.5 ? mixArm(J, a, m, sm(u * 2), 0.02) : mixArm(J, m, b, sm(u * 2 - 1), 0.02));
/** an OPEN-PALM raise a -> b (u 0..1): the wrist travels OUT to the side first, then UP; the elbow swings OUT to the side (outPole) mid-way,
 *  so the sleeve never loops across the torso and the forearm is never an upright tube in any in-between */
const arcArm = (J: Proj, a: MArm, b: MArm, u: number, outPole: V3u): MArm => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const ux = sm(Math.min(1, u * 1.5)), uy = sm(Math.max(0, (u - 0.3) / 0.7)), s = sm(u), bump = 1.6 * Math.sin(Math.PI * u);
  const W: V3u = [lerp(a.W3[0], b.W3[0], ux), lerp(a.W3[1], b.W3[1], uy), lerp(a.W3[2], b.W3[2], s)];
  const pa = nrm(a.pole), pb = nrm(b.pole), po = nrm(outPole);
  const pole: V3u = [pa[0] * (1 - s) + pb[0] * s + po[0] * bump, pa[1] * (1 - s) + pb[1] * s + po[1] * bump, pa[2] * (1 - s) + pb[2] * s + po[2] * bump];
  return solve(J, mix3u(a.S3, b.S3, s), W, pole, lerpAng(a.a, b.a, s), lerp(a.flat, b.flat, sm(Math.min(1, u * 2.5))));
};
/** blend two arm poses (IK re-solved, the mitten angle on the SHORTEST path, the transit LIFTED so it stays at chest height or above) */
const mixArm = (J: Proj, a: MArm, b: MArm, u: number, lift = 0.03): MArm => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  // in transit the elbow swings TOWARD THE LENS (the pole gains +z mid-blend): the forearm foreshortens instead of sweeping through an
  // upright silhouette
  // the elbow follows the BLEND of both poses' elbows (never a flip), pushed a little toward the lens mid-way
  const W = mix3u(a.W3, b.W3, u), up = lift * Math.sin(Math.PI * u) * UM, S = mix3u(a.S3, b.S3, u);
  const ea = nrm([a.E3[0] - a.S3[0], a.E3[1] - a.S3[1], a.E3[2] - a.S3[2]]), eb = nrm([b.E3[0] - b.S3[0], b.E3[1] - b.S3[1], b.E3[2] - b.S3[2]]);
  const pl = mix3u(ea, eb, u), fz = FWD * Math.sin(Math.PI * u);
  return solve(J, S, [W[0], W[1] - up, W[2]], [pl[0], pl[1], pl[2] + fz], lerpAng(a.a, b.a, u), lerp(a.flat, b.flat, u));
};

// ---------------- held items ----------------
/** THE WATERMELON SLICE (world m): a flat half-moon, the rind down; c = centre (card units on the HANDS layer), k = its perspective scale */
export const MELON_W = 0.2, MELON_H = 0.1;
export type Melon = { c: P2; k: number; bite: number } | null;
/** the FOLLOW sign: grip = the fist's palm (card units), s = its scale about the grip */
export type Sign = { grip: P2; s: number } | null;
/** the FOLLOW grip (world, card plane; chest height, BEAN's RIGHT = screen-left) + the board offset from the grip (m) */
const GRIP_W: P2 = [-0.98, 1.12], BOARD_D: P2 = [FOLLOW_C[0] - GRIP_W[0], FOLLOW_C[1] - GRIP_W[1]];

// ---------------- the face ----------------
type E1 = Omit<EyeO, "sd" | "skin">;
type Mouth = { kind: "curve"; pts: P2[] } | { kind: "o"; k: number } | { kind: "grin"; k: number };
const MY = 0.45 * B_A, MN = 13;
const curve = (w: number, d: (u: number) => number): Mouth => {
  const pts: P2[] = [];
  for (let i = 0; i < MN; i++) { const u = (i / (MN - 1)) * 2 - 1; pts.push([u * w, MY + d(u)]); }
  return { kind: "curve", pts };
};
const dSmile = (u: number) => 3 + 9 * (1 - u * u);
const dFlat = (u: number) => 6 + 1.5 * u * u;
/** THE ANNOYED mouth: a flat line pulled down at one corner (screen-right) */
const dAnnoyed = (u: number) => 6 + 5 * Math.max(0, u) ** 1.6 - 1.2 * Math.sin(Math.PI * (u + 1));

export type Sit = {
  who: Sitter; f: number; lt: number; hip: P2; phi: number; hc: P2; tilt: number; br: number;
  head: NbHeadS; eyes: [E1, E1]; brows: [number, number]; mouth: Mouth; blush: number; gloss: number; heavy: number;
  armR: MArm; armL: MArm; melon: Melon; sign: Sign; crown: number; mess: number;
};

const onCard = (J: Proj, X: V3): [P2, number] => { const q = J.w3(X); return [J.pr(q), q[2] / UM]; };

export const sitState = (who: Sitter, t: number, J: Proj, lt: number): Sit => {
  const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean";
  const Bm = beanMoodAt(t), Pm = palMoodAt(t), Yo = youAt(t), Me = melonAt(t), Ch = cheerAt(t), Fo = followAt(t), Cr = crownAt(t);
  const blink = bean ? blinkAt(t).any : palBlinkAt(t);
  const br = 0.005 * cycSin(f, 1, bean ? 0 : 0.37);
  const phi = 0;
  const hip: P2 = [HIP_X[who], HIP_Y + br * 0.4];
  // ---------------- THE FACE (one feeling per line) ----------------
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  // PAL: the same bean head with his own GINGER hair + a soft peach nose (BEAN keeps his normal RED cartoon nose); the cute eyes + brows
  // are drawn here (the head kit's own eyes off: no double rims)
  h.noEyes = true;
  if (!bean) { h.hairCol = P.palHair; h.noseHide = true; }
  let eyes: [E1, E1] = [{ lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }, { lid: 0, bot: 0.06, look: [0, 0], wide: 0.4 }];
  let brows: [number, number] = [0, 0], blush = 0.3, gloss = 0.45, heavy = 0, mouth: Mouth = curve(16, dSmile);
  let headDy = 0, tilt = 0;
  const setEyes = (o: Partial<E1>, k = 1) => { eyes = eyes.map((e) => ({ lid: lerp(e.lid, o.lid ?? e.lid, k), bot: lerp(e.bot ?? 0, o.bot ?? e.bot ?? 0, k), wide: lerp(e.wide ?? 0, o.wide ?? e.wide ?? 0, k), look: mixP(e.look ?? [0, 0], o.look ?? e.look ?? [0, 0], k), glassy: lerp(e.glassy ?? 0, o.glassy ?? e.glassy ?? 0, k) })) as [E1, E1]; };
  const setBrows = (b: [number, number], k: number) => { brows = [lerp(brows[0], b[0], k), lerp(brows[1], b[1], k)]; };
  if (bean) {
    // DEADPAN-ANNOYED (frame 0 = 854): heavy half lids, a side-eye up at the bug cloud, one brow down, the mouth pulled down at one corner
    if (Bm.annoyed > 0.001) { const k = Bm.annoyed; setEyes({ lid: 0.46, bot: 0.12, wide: 0.12, look: [-0.35, -0.3] }, k); setBrows([7, -3], k); heavy = k; mouth = curve(15, dAnnoyed); blush = lerp(blush, 0.12, k); }
    // "who, me?": eyes to the YOU arrow (screen-left), then the lens, brows up, a tiny CLOSED mouth
    if (Bm.who > 0.001) { const k = Bm.who; setEyes({ lid: 0, wide: 0.7, look: [-0.7 * (1 - Yo.toLens), 0] }, k); setBrows([-12, -10], k); heavy *= 1 - k; if (k > 0.4) mouth = curve(7, (u) => 6 + 2 * Math.sin(u * Math.PI * 2)); }
    // puzzled at the puffs on his collar (eyes down-right)
    if (Bm.sniff > 0.001) { const k = Bm.sniff; setEyes({ wide: 0.5, look: [0.35, 0.55] }, k); setBrows([4, -8], k); mouth = curve(9, dFlat); }
    if (Bm.wonder > 0.001) { const k = Bm.wonder; setEyes({ wide: 0.85, look: [0.1, -0.7] }, k); setBrows([-14, -12], k); mouth = { kind: "o", k: 0.35 }; }
    if (Bm.deadpan > 0.001) { const k = Bm.deadpan; setEyes({ lid: 0.36, bot: 0.08, wide: 0.25, look: [0, 0] }, k); setBrows([-9, 1], k); heavy = Math.max(heavy, 0.7 * k); if (k > 0.4) mouth = curve(11, dFlat); }
    if (Bm.soaked > 0.001) { const k = Bm.soaked; setEyes({ lid: 1, bot: 0.25, look: [0, 0] }, k); setBrows([-4, -4], k); mouth = curve(11, dFlat); }
    // THE MEME: accepting fate: calm half lids, a tiny wry smile; THE NOD
    if (Bm.resigned > 0.001) { const k = Bm.resigned; setEyes({ lid: 0.42, bot: 0.14, wide: 0.2, look: [0, 0] }, k); setBrows([-6, -2], k); heavy = Math.max(heavy, 0.6 * k); mouth = curve(13, (u) => 5 + 3 * (1 - u * u)); }
    headDy -= 0.025 * Ch.nod; tilt += 0.02 * Ch.nod;
    if (Bm.grin > 0.001) { const g = Bm.grin; setEyes({ bot: 0.14, wide: 0.5, look: [0, 0] }, g); setBrows([-10, -14], g); blush = lerp(blush, 0.65, g); heavy *= 1 - g; mouth = g > 0.12 ? { kind: "grin", k: g } : curve(18, dSmile); headDy += 0.016 * Fo.nod; tilt += 0.03 * Fo.nod; }
  } else {
    // PAL: the chill bug-free smug grin + the munch; wonder; the clap-cheer grin; the wave
    if (Pm.smug > 0.001) { const k = Pm.smug; setEyes({ lid: 0.2, bot: 0.2, wide: 0.3, look: [-0.3, 0] }, k); setBrows([-4, -8], k); mouth = curve(14, (u) => dSmile(u) + 3 * Me.palBite * Math.sin(u * 3)); }
    if (Pm.wonder > 0.001) { const k = Pm.wonder; setEyes({ wide: 0.85, look: [-0.1, -0.7] }, k); setBrows([-14, -12], k); mouth = { kind: "o", k: 0.35 }; }
    if (Pm.cheer > 0.001) { const k = Pm.cheer; setEyes({ bot: 0.3, wide: 0.6, look: [-0.5, -0.1] }, k); setBrows([-12, -12], k); blush = lerp(blush, 0.7, k); mouth = { kind: "grin", k }; }
    if (Pm.wave > 0.001) { const k = Pm.wave; setEyes({ bot: 0.2, wide: 0.5, look: [0, 0] }, k); mouth = { kind: "grin", k: 0.6 }; }
  }
  eyes = eyes.map((e) => ({ ...e, lid: Math.max(e.lid, blink) })) as [E1, E1];
  const hb = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = [hb[0], hb[1] - M(headDy)];
  const hp = (v: P2): P2 => { const x = v[0] * HEAD_K, y = v[1] * HEAD_K, c = Math.cos(tilt), sn = Math.sin(tilt); return [hc[0] + x * c - y * sn, hc[1] + x * sn + y * c]; };

  // ---------------- THE ARMS ----------------
  const S3 = (sd: -1 | 1): V3u => J.un(bodyU(hip, phi, sd * SH_X, SH_Y + br * 0.5), M(0.03));
  const SR = S3(-1), SL = S3(1);
  // the elbow poles (card-local: x right, y DOWN, z toward the lens): HOLD = out + down; OPEN = a little out + down and mostly TOWARD THE
  // LENS (the arm foreshortens into a SHORT bent sleeve on screen: never a long upright tube)
  const PR: V3u = [-0.4, 0.85, 0.3], PL: V3u = [0.4, 0.85, 0.3];
  const OR: V3u = [0.25, 0.35, 0.9], OL: V3u = [-0.25, 0.35, 0.9];
  // the WAY-POINT out at chest height (the elbow out to the side, the forearm hanging down-out): every open-palm move travels OUT low first,
  // then up, so the wrist never passes over the shoulder (no upright forearm in any in-between)
  // (the way-point: the arm nearly extended out to the side, the elbow TOWARD THE LENS: it foreshortens on the shoulder-wrist line, never
  //  a U-shaped loop sagging across the torso)
  const MIDR: V3u = [-0.3, 0.45, 0.85], MIDL: V3u = [0.3, 0.45, 0.85];
  // FREE REST: both mittens loosely together in front of the CHEST (never lower)
  const restR = armTo(J, SR, U(hip[0] - 0.085, 0.93), 0.18, 1.0, PR), restL = armTo(J, SL, U(hip[0] + 0.085, 0.93), 0.18, -1.0, PL);
  let armR = restR, armL = restL;
  // ---- THE WATERMELON: in both mittens at chest (k 1) .. lying on THE DRUM TABLE (k 0), carried there by the table-side mitten ----
  // (local timing, every hand change continuous: the carry mitten reaches the table BEFORE the slice moves + lets go AFTER it lands; the
  //  other mitten joins / leaves only while the slice is near the chest)
  let melon: Melon = null;
  const mk = bean ? Me.bean : f < 664 ? 1 : f < 800 ? 1 - k1(f, [[680, 0], [692, 1]]) : k1(f, [[826, 0], [842, 1]]);
  const carryW = bean ? (f < 538 ? 1 : f < 664 ? 1 - k1(f, [[546, 0], [558, 1]]) : k1(f, [[820, 0], [828, 1]]))
    : f < 664 ? 1 : f < 800 ? 1 - k1(f, [[692, 0], [702, 1]]) : k1(f, [[818, 0], [826, 1]]);
  const otherW = sm((mk - 0.55) / 0.45);
  const chestC = U(hip[0], 0.98), chestZ = 0.16;
  // (the slice lies on the tray table's NEAR rim, right beside each chair: a short bent reach, never a long straight arm)
  const tableW: V3 = [YARD[0] + DRUM_C[0] + (bean ? -0.25 : 0.25), YARD[1] + DRUM_Y + MELON_H / 2 + 0.005, YARD[2] + DRUM_C[2] + 0.12];
  const [tabC, tabZ] = onCard(J, tableW);
  {
    const u = sm(1 - mk), up = 0.05 * Math.sin(Math.PI * u), c0 = mixP(chestC, tabC, u), c: P2 = [c0[0], c0[1] - M(up)], z = lerp(chestZ, tabZ, u), kk = J.k(M(z));
    melon = { c, k: kk, bite: bean ? 0 : Me.palBite };
    const hw = M(MELON_W / 2) * kk + M(0.02);
    const gR = armTo(J, SR, [c[0] - hw, c[1]], z + 0.01, 0.35, PR), gL = armTo(J, SL, [c[0] + hw, c[1]], z + 0.01, -0.35, PL);
    // the table-side mitten carries it (BEAN: his LEFT, screen-right; PAL: his RIGHT, screen-left)
    const carryR = !bean;
    armR = mixArm(J, armR, gR, carryR ? carryW : otherW, 0.04); armL = mixArm(J, armL, gL, carryR ? otherW : carryW, 0.04);
  }
  // ---- PAL's CLAP-CHEER (OPEN mittens meeting in front of his CHEST, one soft clap ON every beat; it starts once the slice is down) ----
  if (!bean && f >= 664 && f < 760) {
    const cw = k1(f, [[693, 0], [706, 1], [738, 1], [747, 0]]);
    if (cw > 0.001) {
      const bp = beatPh(f) * BEAT_P, d = Math.min(bp, BEAT_P - bp), shut = Math.exp(-((d / 2.4) ** 2));
      const gap = 0.045 + 0.085 * (1 - shut), y = 0.97;
      const cR = armTo(J, SR, U(hip[0] - gap, y), 0.3, 0.5, PR, 1), cL = armTo(J, SL, U(hip[0] + gap, y), 0.3, -0.5, PL, 1);
      armR = mixArm(J, armR, cR, cw, -0.03); armL = mixArm(J, armL, cL, cw, 0.04);
    }
  }
  // ---- PAL's HELLO WAVE (his LEFT = screen-right): a short bent sleeve, the OPEN mitten at SHOULDER height splayed outward, a side wiggle ----
  if (!bean && f >= 760 && f < 800) {
    const ww = k1(f, [[765, 0], [774, 1], [786, 1], [794, 0]]);
    if (ww > 0.001) {
      const sw = Math.sin((f - 770) * 0.6), wv = armTo(J, SL, U(hip[0] + 0.44 + 0.015 * sw, 1.12), 0.12, 0.55 + 0.3 * sw, OL, 1);
      const md = armTo(J, SL, U(hip[0] + 0.47, 0.98), 0.12, 0.25, MIDL, 1);
      armL = arcArm(J, armL, wv, ww, [0.8, 0.5, 0.35]); void md;
    }
  }
  // ---- BEAN's "WHATEVER" PALMS (THE MEME): both OPEN palms at SHOULDER height, out beside his cheeks, splayed outward (never above the head,
  //      never across the face); the arms foreshorten toward the lens (short + bent on screen) ----
  let palmR: MArm | null = null;
  // (a local, slower rise than cheerAt.palms 694-702 so the 2-leg way-point move never snaps: 689-705, full by "magnet"+19)
  const pw = f < 664 ? 0 : k1(f, [[689, 0], [705, 1], [740, 1], [752, 0]]);
  if (bean && pw > 0.001) {
    const y = 1.1 + 0.012 * pw;
    const pR = armTo(J, SR, U(hip[0] - 0.43, y), 0.12, -0.85, OR, 1), pL = armTo(J, SL, U(hip[0] + 0.43, y), 0.12, 0.85, OL, 1);
    const mR = armTo(J, SR, U(hip[0] - 0.47, 0.98), 0.12, -0.25, MIDR, 1), mL = armTo(J, SL, U(hip[0] + 0.47, 0.98), 0.12, 0.25, MIDL, 1);
    if (f < 742) armR = arcArm(J, armR, pR, pw, [-0.8, 0.5, 0.35]);
    armL = arcArm(J, armL, pL, pw, [0.8, 0.5, 0.35]); void mR; void mL;
    palmR = pR;
  }
  // ---- FOLLOW (756-813): the sign in BEAN's RIGHT fist at chest height (board + pole ONE piece scaling about the fist); gone with THE POOF ----
  let sign: Sign = null;
  if (bean) {
    // the open RIGHT palm closes round the grip straight from the "whatever" pose (742-754: palm -> fist, both out at the side); back to
    // rest after THE POOF (813-821)
    const toGrip = f >= 742 && f < 813 ? 1 : f >= 813 && f < 826 ? 1 - k1(f, [[816, 0], [826, 1]]) : 0;
    if (toGrip > 0.001) {
      const gripA = armTo(J, SR, U(GRIP_W[0], GRIP_W[1] + 0.006 * Fo.nod), 0.12, 0.05, PR, 0);
      // (after THE POOF the empty hand opens straight into an OPEN PALM (never an empty raised fist), then lowers to rest)
      const gripO = armTo(J, SR, U(GRIP_W[0], GRIP_W[1]), 0.12, 0.05, PR, k1(f, [[813, 0], [817, 1]]));
      armR = f < 813 ? (palmR && f < 754 ? mixArm(J, palmR, gripA, k1(f, [[742, 0], [754, 1]]), 0.02) : gripA) : mixArm(J, armR, gripO, toGrip, 0.03);
      // (the hand stays an OPEN palm until the sign appears in it: never an empty raised fist)
      if (f < 757) armR = { ...armR, flat: Math.max(armR.flat, 1 - k1(f, [[754, 0], [757, 1]])) };
      if (Fo.sign > 0.02) sign = { grip: palmOf(armR), s: Math.min(Fo.sign, 1.08) };
    }
  }
  const crown = bean && Cr.seat > 0 && Cr.on > 0 ? 1 - Cr.poof : 0;
  const mess = bean ? calendarAt(t).grow : 0;
  void hp;
  return { who, f, lt, hip, phi, hc, tilt, br, head: h, eyes, brows, mouth, blush, gloss, heavy, armR, armL, melon, sign, crown, mess };
};

/** (memo) a sitter's state for the shot camera C */
const memo = new Map<string, Sit>();
export const sitAt = (who: Sitter, t: number, C: V3, lt = -2.3) => {
  const key = `${who}|${t.toFixed(4)}|${C.map((v) => v.toFixed(4)).join(",")}|${lt}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const s = sitState(who, t, projector(SEAT_K[who], C), lt);
  memo.set(key, s); if (memo.size > 128) memo.delete(memo.keys().next().value as string);
  return s;
};

// ---------------- drawing ----------------
const MOUTH_C = "#5a1424";
const drawMouth = (p: Pen, m: Mouth) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  switch (m.kind) {
    case "curve": p.stroke(m.pts, 6.5); break;
    // surprise / wonder: a tiny CLOSED wavy mouth (never an open mouth)
    case "o": { const k = cl01(m.k), w = 7 + 5 * k, pts: P2[] = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push([-w + 2 * w * u, MY + 8 + 2.6 * Math.sin(u * Math.PI * 2)]); } p.stroke(pts, 6); break; }
    case "grin": {
      // a CLOSED happy grin: a wide deep smile curve + little cheek tucks (never an open mouth showing inside)
      const k = cl01(m.k), w = 18 + 8 * k, lo = 13 + 9 * k;
      p.stroke(thru([-w, MY + 5], [0, MY + 5 + lo], [w, MY + 5], 12), 7.5);
      break;
    }
  }
};
const shirt = (s: Sit) => (s.who === "bean" ? [P.shirt, P.shirtDk] : [P.palShirt, P.palShirtDk]);
/** the torso (body frame): a soft rounded long-sleeved top, a cream neckline */
const torso = (p: Pen, s: Sit) => {
  const [c0, c1] = shirt(s), c = bodyU(s.hip, s.phi, 0, 0.25 + s.br * 0.3), RX = M(0.205), RY = M(0.27);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.0, nBot: 3.0, egg: 0.1, asym: 0, rot: 0, noise: 0.008, seed: 31 }, 64);
    p.shadedFill(pts, c0, c1, s.lt, RX, 0.42);
    p.clip(pts, () => p.stroke(thru([-M(0.07), -RY * 0.9], [0, -RY * 0.74], [M(0.07), -RY * 0.9], 10), 10, P.cuff));
    p.inkRing(pts, 5, 6, 0.4);
  });
  const nk = bodyU(s.hip, s.phi, 0, 0.53);
  local(p, nk[0], nk[1], -s.phi, () => p.poly(rrect(-M(0.05), -M(0.05), M(0.05), M(0.04), 12), SKIN_B, 4.5));
};
/** the lap: the shorts (thighs on the seat) + the knee socks down to the blanket */
const lap = (p: Pen, s: Sit) => {
  const shorts = s.who === "bean" ? P.shorts : P.palShorts;
  for (const sd of [-1, 1]) {
    const x = s.hip[0] + sd * 0.1, h0 = U(x, 0.52), k0 = U(x, 0.42), a0 = U(x + sd * 0.01, 0.1);
    p.g.lineCap = "round";
    p.stroke([h0, k0], M(0.13) + 10, INK); p.stroke([h0, k0], M(0.13), shorts);
    p.stroke([k0, a0], M(0.1) + 10, INK); p.stroke([k0, a0], M(0.1), P.sock);
    const ft = U(x + sd * 0.025, 0.055);
    const foot = blobPts(ft[0], ft[1], { a: M(0.075), b: M(0.048), nTop: 2.2, nBot: 3, egg: 0, asym: 0, rot: sd * 0.12, noise: 0.02, seed: 9 + sd }, 40);
    p.shadedFill(foot, P.sock, "#d8c0a8", s.lt, M(0.07), 0.4); p.inkRing(foot, 4.5, 5, 0.4);
  }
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
/** the MITTEN: one round paddle (no thumb, no fingers) */
const mitten = (p: Pen, A: MArm) => {
  // flat 0 = the HOLDING mitten (a round paddle); flat 1 = the OPEN PALM to the lens (BIGGER, a broad flared top, a soft pink palm pad + a
  // crease): one smooth convex outline either way, so nothing can ever protrude (no thumb, no fingers)
  const fl = cl01(A.flat);
  local(p, A.W[0], A.W[1], A.a, () => {
    const w = MW * (1 + 0.5 * fl), l = ML * (1 + 0.62 * fl), cy = -MC * (1 + 0.62 * fl), pts: P2[] = [];
    for (let i = 0; i < 56; i++) {
      const a = (i / 56) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), top = sn < 0 ? 1 + 0.12 * fl * (-sn) : 1 - 0.06 * fl;
      // the open palm's tip: 4 soft finger lobes side by side (fingers together, all the same length: an OPEN hand, never a fist)
      // (the closed mitten = ONE plain smooth oval: no top lobe, no knuckle, no highlight: nothing reads as a thumb)
      const px = Math.sign(c) * Math.abs(c) ** (1 - 0.35 * fl) * w * top, ux = Math.max(-1, Math.min(1, px / (w * (1 + 0.12 * fl))));
      const lobe = sn < 0 ? l * 0.2 * cl01((fl - 0.72) / 0.22) * Math.abs(Math.sin(2 * Math.PI * (ux + 1))) * Math.sqrt(-sn) : 0;
      pts.push([px, cy + Math.sign(sn) * Math.abs(sn) ** (1 - 0.2 * fl) * l - lobe]);
    }
    p.shadedFill(pts, SKIN_B, "#e8a888", -2.3, w, 0.35);
    if (fl > 0.3) alpha(p, cl01((fl - 0.3) / 0.4), () => {
      p.ell(0, cy + l * 0.2, w * 0.46, l * 0.34, rgba("#ffc4b4", 0.4), 0);
      // 3 short finger seams down from the lobe notches
      for (const fx of [-0.5, 0, 0.5]) p.stroke([[fx * w * 0.98, cy - l * 0.95], [fx * w * 0.86, cy - l * 0.45]], 3.2, rgba("#b8705e", 0.8));
    });
    p.poly(pts, null, 4.6);
  }, A.hk);
};
/** THE WATERMELON SLICE: a flat red half-moon (rind arc down, cream band, black seeds); bite = a little chewed notch wobble (PAL) */
const drawMelon = (p: Pen, m: NonNullable<Melon>) => {
  const w = M(MELON_W) / 2, h = M(MELON_H);
  local(p, m.c[0], m.c[1], 0, () => {
    const pts: P2[] = [];
    for (let i = 0; i <= 24; i++) { const a = Math.PI * (i / 24); pts.push([-Math.cos(a) * w, -h / 2 + Math.sin(a) * h]); }
    const flesh = pts.map(([x, y]) => [x, -y] as P2);
    p.poly(flesh, P.rind, 4.6);
    p.poly(flesh.map(([x, y]) => [x * 0.9, (y + h / 2) * 0.86 - h / 2] as P2), P.cuff, 0);
    p.poly(flesh.map(([x, y]) => [x * 0.84, (y + h / 2) * 0.8 - h / 2] as P2), P.melon, 0);
    for (const [x, y] of [[-0.4, 0.1], [0, 0.2], [0.4, 0.1], [-0.2, -0.15], [0.2, -0.15]] as P2[]) p.ell(x * w, -y * h, 4, 6, P.seed, 0);
  }, m.k);
};
/** THE FOLLOW SIGN: the pink pill board on a short cream pole straight up out of his fist: ONE piece scaling about the grip */
const drawSign = (p: Pen, sg: NonNullable<Sign>) => {
  const grip = sg.grip, c = signCenter(grip, 1), w = M(FOLLOW_W), h = M(FOLLOW_H);
  local(p, grip[0], grip[1], 0, () => {
    const top: P2 = [c[0] - grip[0], c[1] - grip[1] + h * 0.45], b0: P2 = [0, M(0.03)];
    p.g.lineCap = "butt"; p.stroke([b0, top], M(0.026) + 9, INK); p.stroke([b0, top], M(0.026), "#fff4e4"); p.g.lineCap = "round";
    drawPlate(p.g, "FOLLOW", c[0] - grip[0], c[1] - grip[1], w, h, P.follow, P.followText);
  }, sg.s);
};
export const signCenter = (grip: P2, s: number): P2 => [grip[0] + M(BOARD_D[0]) * s, grip[1] - M(BOARD_D[1]) * s];
export const signC = (sg: NonNullable<Sign>): P2 => signCenter(sg.grip, sg.s);
/** THE TINY GOLDEN CROWN (head-local units; also drawn by cast_mq_bugs while the bugs carry it): a low 5-point crown, round gem dots */
export const drawCrown = (p: Pen, x: number, y: number, k: number) => {
  const w = M(CROWN_W) / 2, h = M(CROWN_W * 0.55);
  local(p, x, y, 0, () => {
    const pts: P2[] = [[-w, 0], [-w, -h * 0.7], [-w * 0.5, -h * 0.35], [0, -h], [w * 0.5, -h * 0.35], [w, -h * 0.7], [w, 0]];
    p.poly(pts, P.crown, 5);
    p.poly(rrect(-w, -h * 0.18, w, 0, 4), P.crownDk, 3.5);
    for (const gx of [-0.5, 0, 0.5]) p.ell(gx * w, -h * 0.09, 5, 5, P.gem, 2.5);
    for (const [px, py] of [[-w, -h * 0.7], [0, -h], [w, -h * 0.7]] as P2[]) p.ell(px, py, 6, 6, P.crown, 3.5);
  }, k);
};
/** BODY layer: the torso + the head + the face (+ PAL's ginger curls, BEAN's crown) */
export const drawSitBody = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  torso(p, s);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    if (s.who === "pal") {
      // PAL's CURLY GINGER hair: a ring of round curls over the cap + a soft peach nose
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + 0.9 * (i / 8)); p.ell(Math.cos(a) * B_A * 0.92, Math.sin(a) * B_A * 0.98 - 6, 26, 24, P.palHair, 4); }
      for (let i = 0; i < 4; i++) { const x = (-0.45 + 0.3 * i) * B_A; p.ell(x, -0.86 * B_A, 22, 20, P.palHair, 4); p.ell(x - 6, -0.86 * B_A - 7, 8, 5, rgba(WHITE, 0.3), 0); }
      p.ell(0, NOSE_Y, 15, 12, "#ffb89a", 4.5); p.ell(-4, NOSE_Y - 4, 5, 3.5, rgba(WHITE, 0.6), 0);
    }
    // BEAN's hair a little MESSIER during the calendar time-lapse (a few soft tufts sprouting from the cap)
    if (s.who === "bean" && s.mess > 0.01) for (const [x, an, l] of [[-0.55, -0.7, 1], [-0.2, -0.25, 1.25], [0.15, 0.2, 1.1], [0.5, 0.65, 0.9]] as [number, number, number][]) {
      local(p, x * B_A, -0.9 * B_A + Math.abs(x) * 0.3 * B_A, an, () => { const h = 34 * l * s.mess; p.poly([[-9, 4], [-3, -h * 0.6], [2, -h], [7, -h * 0.5], [10, 4]], "#6a3e22", 4); });
    }
    for (const sd of [-1, 1]) p.ell(sd * 0.58 * B_A, 0.3 * B_A, 0.17 * B_A, 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    const eye = (sd: -1 | 1, e: E1) => {
      const w = cl01((e.wide ?? 0) - 0.35) / 0.7;
      local(p, sd * EYE_X, EYE_Y, 0, () => {
        cuteEye(p, 0, 0, { ...e, wide: Math.min(0.55, e.wide ?? 0), sd, skin: SKIN_B, iris: "#3a2214", heavy: s.heavy });
        const k = s.gloss * cl01(1 - e.lid * 1.6);
        if (k > 0.02) alpha(p, k, () => { p.dot(-10, -11, 6.5, rgba(WHITE, 0.95)); p.dot(9, 9, 3, rgba(WHITE, 0.9)); });
      }, 1 + 0.06 * w);
    };
    eye(-1, s.eyes[0]); eye(1, s.eyes[1]);
    for (const sd of [-1, 1] as (-1 | 1)[]) {
      const e = sd < 0 ? s.eyes[0] : s.eyes[1], w = 1 + 0.22 * cl01(((e.wide ?? 0) - 0.35) / 0.7), by = EYE_Y - 30 * w - 12;
      const b = s.brows, a: P2 = [sd * (EYE_X - 21), by + b[0]], c: P2 = [sd * (EYE_X + 21), by + b[1]], m: P2 = [sd * EYE_X, (a[1] + c[1]) / 2 - 4];
      p.g.lineCap = "round"; p.stroke(thru(a, m, c, 10), 8.5);
    }
    drawMouth(p, s.mouth);
    if (s.crown > 0.01) alpha(p, s.crown, () => drawCrown(p, 0, -B_A * 1.02, 1 / HEAD_K));
  }, HEAD_K);
  p.ol = olS;
};
export const drawSitLap = (p: Pen, s: Sit) => { const olS = p.ol; p.ol = 5; lap(p, s); p.ol = olS; };
/** HANDS layer: the sleeves, the held items, the mittens (the gripping mittens over the melon) */
export const drawSitHands = (p: Pen, s: Sit) => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armL, s); sleeve(p, s.armR, s);
  if (s.melon) drawMelon(p, s.melon);
  mitten(p, s.armL); mitten(p, s.armR);
  p.ol = olS;
};
export const bodyPts = (s: Sit): P2[] => {
  const a = HEAD_K * B_A * 1.9;
  return [bodyU(s.hip, s.phi, -0.25, 0), bodyU(s.hip, s.phi, 0.25, 0.6), [s.hc[0] - a, s.hc[1] - a * 1.3], [s.hc[0] + a, s.hc[1] + a]];
};
export const lapPts = (s: Sit): P2[] => [U(s.hip[0] - 0.3, -0.03), U(s.hip[0] + 0.3, 0.7)];
export const handPts = (s: Sit): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.12), A.W[1] - M(0.12)], [A.W[0] + M(0.12), A.W[1] + M(0.12)]);
  if (s.melon) pts.push([s.melon.c[0] - M(0.16) * s.melon.k, s.melon.c[1] - M(0.1) * s.melon.k], [s.melon.c[0] + M(0.16) * s.melon.k, s.melon.c[1] + M(0.1) * s.melon.k]);
  return pts;
};
/** THE SIGN layer (a card BEHIND BEAN's body plane by SIGN_DZ, the same camera-exact homothety as the other layers: the pole's foot sits in
 *  his fist (the fist + sleeve on the HANDS layer draw over it); THE POOF cloud lives between this layer and his body, so it can swallow the
 *  whole sign + pole and never cross his face) */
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
/** (contracts) a card point on the BODY plane -> world */
export const sitW = (who: Sitter, P2u: P2): V3 => unitW(SEAT_K[who], P2u);
