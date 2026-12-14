// OWNER: agent c (cast + fx). Every CHARACTER card for "Phantom Buzz" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (hookAt, queueAt, phoneAt, turnAt, buzzAt, memeAt, endAt, beanSoles) + body.ts contracts. Expressions land 0-3 frames
// before their word. The supporting characters (THE QUEUE, THE READER, THE WORKER, THE PIGEONS): cast_bz_chars.ts. BEAN's drawing:
// cast_bz_bean.ts (the sky-blue SHORT-SLEEVED button shirt with ONE CHEST POCKET on his LEFT chest = screen-right, navy trousers with NO
// visible pockets, red sneakers). His things (the phone, the burger, the FOLLOW sign, the meme's saucer eyes): cast_bz_props.ts.
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority) =====================
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character. NO pose may read as an
//   obscene gesture in ANY frame (blends + flips included): never a lone upright middle finger. There is NO point in this short: every hand
//   is OPEN (fingers together: the startled fling, the pocket SLAP, the cheer), a GRIP (the phone, the burger, the book, the FOLLOW pole) or a
//   FIST (the worker's slam + his clasped begging hands). Arm moves blend WRIST TARGETS + re-solve the IK at the fixed lengths (mixArmS:
//   the hand angle on the SHORTEST path); hands blend PER JOINT (all four fingers together); EVERY final arm goes through safeTurn (a hand
//   near edge-on cups its fingers + turns toward horizontal). Each hand owns its side: the LEFT hand the LEFT chest pocket + the phone + the
//   FOLLOW pole, the RIGHT hand the burger + the fling; every move runs OUT + UP the side (viaSide), never across the chest or a face.
//   THE PHONE is ONLY in the SHIRT CHEST POCKET or in his LEFT hand at chest-to-chin height (never over his face, never a trouser pocket).
//   NOTHING at the crotch, lap or hip-front (resting hands hang OUT at the sides, the elbow bent out); nothing gripped at belly / hip height.
// BEAN (STANDING at BEAN_L facing +z, never walks):
//   1 HOOK: FRAME 0 = FROZEN MID-FLINCH (LEFT palm FLAT on the chest pocket, elbow out; RIGHT arm flung OUT, open palm, fingers together; eyes
//     wide, brows up, "o" mouth, hair on end, a body jolt) -> eases out 4-12 -> plucks the phone out of the pocket (6-20) -> frowns at it ->
//     turns the SCREEN to the lens 30-36 ("0" + an empty bubble ON "buzz" 34) -> back -> stows it 52-61 -> hovers -> "felt" 74 SLAP + flinch
//     -> "right?" 86 DEADPAN at the lens (palm still on the pocket) -> 110-120 the hand hangs out at his side; 158 his queue phantom: flinch
//     + slap; 186-200 he checks the phone again: nothing.
//   3 THE TURN: phone in his LEFT hand at chin height (back to the lens, the screen lighting his face), half-eaten burger in his RIGHT hand at
//     chest height out at his side; glued; 446-458 the phone creeps up to his chin (never over the face); the phantoms 476 / 481 / 487 / 490:
//     a jolt + a glance at each site (the 481 twitch jerks his left upper arm), 490 everywhere: hair on end, eyes huge, darting.
//   4 THE PEAK + FOLLOW + THE LOOP: the phone back in the pocket, glowing through it; wary darting eyes at the blooming bubbles; THE MEME "THE
//     BURGER CALL" 539-605: SAUCER eyes + pinned darting pupils + a sweat bead; the burger buzzes ON 551, his RIGHT hand lifts it OUT + UP to his
//     RIGHT ear (556-566), a small round "hello?" mouth ON "texts" 572, dead serious. FOLLOW 606-662 (the sign high in his LEFT fist beside his
//     head screen-right), a proud grin, the wink 647, a PIGEON swoops in + steals the burger off his ear (646-656) and flaps off screen-left, he
//     blinks after it; the POOF 656-662; the settle (arms OUT at his sides 663-686); the twitch 688 -> the flinch 690-697 = FRAME 0 exactly.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, FPS, BZ_PAL, POCKET_OFF, ARM_TWITCH_OFF, PIGEON_L, STOP, hookAt, phoneAt, turnAt, buzzAt, memeAt, endAt, queueAt, beanSoles, cycSin, cyc, wob } from "./story";
import { camB, Card, unitW, ndc, visH } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_Y, Mouth, IRIS_N, EYE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, LegS, handP, solveLeg, PALM_C, palmOf, mixHand, HandP, ArmS, handAng } from "./cast_rl_limb";
import { bodyPts, PELVIS0, HEAD_K, HEAD_R_U, rotP } from "./cast_rl_bean";
import { F, fkey, at, sm, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf } from "./cast_tn_kit";
import { BzBeanS, bzBean, pocketC, pocketMouth } from "./cast_bz_bean";
import { drawPhone, drawBurger, drawSign, saucerEyes, PhoneLook } from "./cast_bz_props";
import { bzChars, bzCharHead, pigeonCards, PigeonFly } from "./cast_bz_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's SOLES (world): story beanSoles (standing at BEAN_L, every bus-stop shot) */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "worker" | "pigeon" | `queue${number}`;

type T3 = [number, number, number];
const HR = HEAD_R_U;
const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);
const bump = (f: number, f0: number, d: number) => (f <= f0 || f >= f0 + d ? 0 : Math.sin((Math.PI * (f - f0)) / d));

const standLegs = (pelvis: P2, spread = 0.11): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + sd * spread * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd } };
  };
  return [mk(-1), mk(1)];
};

// ======================================================================================================================
// THE ARMS (every pose OUT at his own side; S = the shoulder (units); sd -1 = his RIGHT (screen-left), +1 = his LEFT (screen-right))
// ======================================================================================================================
/** (CHANNEL SAFETY) near edge-on a flat hand turns toward horizontal + its fingers cup (graded curls: never one upright stick) */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001 || A.H.curl > 0.85) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * b };
};
const FLAT = (sd: -1 | 1, palm = false): HandP => handP("flat", sd, palm);
const GRIP = (sd: -1 | 1, palm = false): HandP => handP("grip", sd, palm);
/** the resting arm OUT at his side, the elbow bent out, the hand well outside the hip line (never in toward the lap). (QA B1/A4) a SHORT
 *  near-plane reach (no perspective stretch in the close-ups), the elbow OUT + down, the hand at the waist OUT at his side; his sleeves
 *  reach near the elbow (sleeveK below) so the bare forearm stays short */
const restArm = (J: Proj, S: P2, sd: -1 | 1, dy = 0): ArmX =>
  arm3(J, S, [S[0] + sd * 0.27 * UM, S[1] + (0.26 + dy) * UM, 0.06 * UM], [sd, 0.6, -0.3], handP("rest", sd, false), { ex: -sd * 0.25 });
/** THE POCKET SLAP (his LEFT hand): the open palm FLAT on his chest pocket, fingers together toward his centre line, the elbow OUT */
const slapArm = (J: Proj, S: P2, pc: P2): ArmX =>
  armOnto(J, S, [pc[0] + 0.004 * UM, pc[1] + 0.004 * UM], 0.09 * UM, [0, -PALM_C], -1.0, FLAT(1), [1, 0.35, -0.3]);
/** THE FLING (his RIGHT arm): flung OUT at his side at shoulder height, an open palm to the lens, fingers together, tilted out */
const flingArm = (J: Proj, S: P2): ArmX =>
  arm3(J, S, [S[0] - 0.27 * UM, S[1], 0.12 * UM], [-1, 0.55, -0.3], { ...FLAT(-1, true), pt: 0.35 }, { ha: -0.55 });
/** the pinch at the pocket MOUTH (his LEFT hand): the fingers down-left into the pocket, the phone's top between them */
const grabArm = (J: Proj, S: P2, M: P2): ArmX =>
  armOnto(J, S, [M[0] + 0.006 * UM, M[1] + 0.012 * UM], 0.08 * UM, [0, -PALM_C - 0.02 * UM], -2.7, mixHand(FLAT(1), GRIP(1), 0.75), [1, 0.3, -0.3]);
/** THE PHONE HAND (his LEFT): the phone at chest-to-chin height OUT on his left side (back to the lens: he reads it); up 0..1 creeps to the chin */
const holdArm = (J: Proj, S: P2, up = 0): ArmX =>
  arm3(J, S, [S[0] + (0.105 - 0.01 * up) * UM, S[1] + (0.07 - 0.07 * up) * UM, (0.27 + 0.05 * up) * UM], [1, 0.45, -0.35], GRIP(1), { ha: -0.28 });
/** the phone turned to the LENS (the palm behind the phone, the screen out), nearer the lens, still on his left side */
const showArm = (J: Proj, S: P2): ArmX =>
  arm3(J, S, [S[0] + 0.115 * UM, S[1] + 0.01 * UM, 0.42 * UM], [1, 0.45, -0.35], GRIP(1, true), { ha: -0.12 });
/** a relaxed open hand hovering just off the pocket (the beat before the "felt" slap) */
const hoverArm = (J: Proj, S: P2): ArmX =>
  arm3(J, S, [S[0] + 0.17 * UM, S[1] + 0.1 * UM, 0.2 * UM], [1, 0.3, -0.35], handP("rest", 1, false), { ha: -0.5 }); // (QA B2) at pocket height, OUT at his side
/** THE BURGER at chest height OUT at his right side (the grip, fingers up) */
const burgerArm = (J: Proj, S: P2, jx = 0, jy = 0): ArmX =>
  arm3(J, S, [S[0] - (0.2 + jx) * UM, S[1] + (0.03 + jy) * UM, 0.17 * UM], [-1, 0.45, -0.3], GRIP(-1, true), { ha: 0.18 });
/** THE BURGER CALL: the burger pressed to his RIGHT ear (the palm on the burger's far side, the elbow down + OUT at his side) */
const earArm = (J: Proj, S: P2, hc: P2): ArmX =>
  armOnto(J, S, [hc[0] - 1.2 * HR, hc[1] + 0.16 * HR], 0.06 * UM, [0, -PALM_C], 0.32, GRIP(-1, true), [-1, 0.75, -0.2]);
/** THE FOLLOW pole high in his LEFT fist beside his head (screen-right) */
const SIGN_G = (hc: P2): P2 => [hc[0] + 1.62 * HR, hc[1] + 0.42 * HR];
const signArm = (J: Proj, S: P2, hc: P2): ArmX => armOnto(J, S, SIGN_G(hc), 0.1 * UM, [0, -PALM_C], 0.04, GRIP(1), [1, 0.5, -0.4]);
/** a CONTACT point travelling A -> B on a smooth curve bowing OUT at his side (shoulder S, side sd): never across his body */
const viaSide = (S: P2, sd: -1 | 1, A: T3, B: T3, u: number, out = 0.3): T3 => {
  const v = sm(u);
  if (v <= 0) return A;
  if (v >= 1) return B;
  const w: T3 = [S[0] + sd * out * UM, lerp(A[1], B[1], 0.5), lerp(A[2], B[2], 0.5)];
  const ctl: T3 = [2 * w[0] - 0.5 * (A[0] + B[0]), 2 * w[1] - 0.5 * (A[1] + B[1]), 2 * w[2] - 0.5 * (A[2] + B[2])];
  if (sd * (ctl[0] - 0.5 * (A[0] + B[0])) < 0) ctl[0] = 0.5 * (A[0] + B[0]);
  return [0, 1, 2].map((i) => (1 - v) * (1 - v) * A[i] + 2 * (1 - v) * v * ctl[i] + v * v * B[i]) as T3;
};
/** blend two arms with the WRIST TARGET on a curve OUT at his side */
const mixSide = (J: Proj, S: P2, sd: -1 | 1, a: ArmX, b: ArmX, u: number, out = 0.3): ArmX => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const m = mixArmS(a, b, u);
  if (!a.W3 || !b.W3) return m;
  const W = viaSide(S, sd, a.W3 as T3, b.W3 as T3, u, out);
  return arm3(J, S, W, m.pole ?? b.pole ?? [sd, 0.4, -0.3], m.H, { ha: m.ha, ex: m.ex, under: m.under, over: m.over });
};
/** a chain of arm keys [frame, arm, frames]: each key blends in over its frames, ending ON its frame */
const chain = (f: number, K: [number, ArmX, number][]): ArmX => {
  let A = K[0][1];
  for (let i = 1; i < K.length; i++) { const [fk, B, d] = K[i]; if (f <= fk - d) break; A = mixArmS(A, B, ramp(f, fk - d, d)); }
  return A;
};

// ======================================================================================================================
// THE FACE TRACKS
// ======================================================================================================================
type Face = {
  lx: number; ly: number; top: number; bot: number; brow: [number, number]; asym: number; mouth: Mouth; bulge: number; iris: number;
  hairUp: number; sweat: number; blush: number; tilt: number;
};
const BASE: Face = { lx: 0, ly: 0, top: 0, bot: 0, brow: [0, 0], asym: 0, mouth: "meh", bulge: 0, iris: 1, hairUp: 0, sweat: 0, blush: 0, tilt: 0 };
const fc = (o: Partial<Face>): Face => ({ ...BASE, ...o });
/** FRAME 0 (== 697): frozen mid-flinch: eyes WIDE, brows up, a small round "o", hair on end */
const STARTLE = fc({ bulge: 0.62, iris: 0.72, brow: [-20, -22], mouth: "ooh", hairUp: 0.55, tilt: -0.03 });
const JOLT = fc({ bulge: 0.5, iris: 0.78, brow: [-18, -18], mouth: "ooh", hairUp: 0.35 });
const PUZZLE = fc({ lx: 0.62, ly: 0.42, top: 0.14, brow: [13, -3], mouth: "tight", tilt: 0.03 });
/** "buzz" 34: the screen to the lens, flat "see? nothing" */
const SEE = fc({ top: 0.34, bot: 0.06, brow: [-7, -9], asym: 6, mouth: "flat" });
const MEH = fc({ top: 0.12, mouth: "meh" });
/** "right?" 86: THE DEADPAN: heavy half-lids at the lens, brows flat, mouth a flat line */
const DEADPAN = fc({ top: 0.5, bot: 0.1, brow: [3, 3], mouth: "flat", iris: 0.95 });
const CHECK = fc({ lx: 0.62, ly: 0.42, brow: [-6, -6], top: 0.08, mouth: "meh" });
const NOTHING = fc({ lx: 0.55, ly: 0.45, top: 0.36, brow: [-11, 7], mouth: "wobble" });
const GLUED = fc({ lx: 0.6, ly: 0.36, top: 0.3, brow: [-2, -2], mouth: "meh", tilt: 0.04 });
const GLUED2 = fc({ lx: 0.66, ly: 0.3, top: 0.04, bulge: 0.3, iris: 0.85, brow: [-9, -9], mouth: "flat", tilt: 0.07, sweat: 0.3 });
const SWARM = fc({ bulge: 0.85, iris: 0.62, brow: [-22, -22], mouth: "wobble", hairUp: 0.85, sweat: 0.8 });
const WARY = fc({ lx: -0.6, ly: -0.15, brow: [-15, 3], mouth: "wobble", sweat: 0.4, bulge: 0.15 });
const MEME = fc({ brow: [-26, -26], mouth: "flat", sweat: 1, bulge: 0.2 });
const GRIN = fc({ top: 0.08, brow: [-11, -13], mouth: "content", blush: 0.35, tilt: -0.03 });
const HUH = fc({ lx: -0.85, ly: -0.25, brow: [-18, -14], mouth: "ooh", bulge: 0.3, iris: 0.85 });
const SETTLE = fc({ top: 0.1, mouth: "meh" });
const GLANCE = fc({ lx: 0.9, ly: 0.35, brow: [-6, -10], top: 0.05, mouth: "tight" });
/** [arrival frame, face, transition frames (default 6)] */
type FK = [number, Face, number?];
const TRACKS: Record<number, FK[]> = {
  1: [[0, STARTLE], [7, STARTLE], [15, PUZZLE, 7], [30, PUZZLE], [34, SEE, 4], [48, SEE], [56, MEH, 6], [72, MEH], [75, JOLT, 3], [83, JOLT], [88, DEADPAN, 5],
    [112, DEADPAN], [120, MEH, 8], [157, MEH], [160, JOLT, 3], [172, JOLT], [180, MEH, 8], [190, MEH], [197, CHECK, 6], [205, CHECK], [211, NOTHING, 6]],
  3: [[372, GLUED], [446, GLUED], [456, GLUED2, 8], [506, GLUED2], [516, GLUED, 10]],
  4: [[522, WARY], [536, WARY], [539, MEME, 3], [605, MEME], [612, GRIN, 7], [651, GRIN], [656, HUH, 4], [668, HUH], [682, SETTLE, 12], [686, SETTLE], [689, GLANCE, 3]],
};
const faceAt = (id: number, f: number): { a: Face; b: Face; u: number } => {
  const K = TRACKS[id];
  if (!K) return { a: BASE, b: BASE, u: 0 };
  let a = K[0][1];
  for (let i = 1; i < K.length; i++) {
    const [fk, b, d0] = K[i], d = d0 ?? 6, f0 = Math.max(K[i - 1][0], fk - d);
    if (f < f0) return { a, b: a, u: 0 };
    if (f < fk) return { a, b, u: sm((f - f0) / Math.max(1, fk - f0)) };
    a = b;
  }
  return { a, b: a, u: 0 };
};
/** blend two faces (the mouth SWAPS at the midpoint: never a double-exposed crossfade) */
const mixFace = (a: Face, b: Face, u: number): Face => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const L = (k: keyof Face) => lerp(a[k] as number, b[k] as number, u);
  return {
    lx: L("lx"), ly: L("ly"), top: L("top"), bot: L("bot"), brow: [lerp(a.brow[0], b.brow[0], u), lerp(a.brow[1], b.brow[1], u)], asym: L("asym"),
    mouth: u < 0.5 ? a.mouth : b.mouth, bulge: L("bulge"), iris: L("iris"), hairUp: L("hairUp"), sweat: L("sweat"), blush: L("blush"), tilt: L("tilt"),
  };
};
const applyFace = (h: NbHeadS, F0: Face) => {
  h.look = [F0.lx, F0.ly]; h.top = F0.top; h.bot = F0.bot; h.brow = [F0.brow[0], F0.brow[1]]; h.browAsym = F0.asym; h.mouth = F0.mouth; h.mouthB = undefined;
  h.bulge = F0.bulge; h.R = IRIS_N * F0.iris; h.hairUp = F0.hairUp; h.sweat = F0.sweat; h.blush = F0.blush;
};

// ======================================================================================================================
// BEAN's PLAN per shot
// ======================================================================================================================
type Plan = { K: Card; J: Proj; s: BzBeanS; bb: [number, number, number, number]; hc: P2; tilt: number; signC?: P2; burger?: P2; phone?: P2; key: unknown[] };
const finish = (K: Card, J: Proj, st: BzBeanS, key: unknown[], extra: P2[] = [], o: { signC?: P2; burger?: P2; phone?: P2 } = {}): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.75 * HR], [hc[0] - 1.45 * HR, hc[1]], [hc[0] + 1.45 * HR, hc[1] + 0.9 * HR], st.legR.A, st.legL.A, st.legR.K, st.legL.K, [300, 990], ...extra];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] + 0.2 * UM, A.W[1]], [A.W[0] - 0.2 * UM, A.W[1]], [A.W[0], A.W[1] - 0.24 * UM], [A.W[0], A.W[1] + 0.12 * UM]);
  return { K, J, s: st, bb: bbOf(pts, 0.14 * UM), hc, tilt: st.headTilt, key, ...o };
};
/** BEAN's card turned to face the camera's VIEW direction (parallel to the image plane: no squeeze off-axis) */
const faceCard = (O: V3, id: number, f: number): Card => { const Fw = camOf(id, f).F; return { O, S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 }; };
/** the in-hand phone (hand-local: under the fingers while its BACK faces the lens; over the hand once the screen turns out); `clipY` (card
 *  units) hides the part still inside the pocket (below the pocket mouth) while it is pulled out / slid back in */
const phoneProps = (L: PhoneLook, clipY?: number): Pick<ArmX, "under" | "over"> => {
  const draw = (p: Pen, A?: ArmS) => {
    if (clipY === undefined || !A) { drawPhone(p, L); return; }
    // the pocket-mouth line in hand-local coordinates (the inverse of the rlArm hand transform)
    const an = handAng(A), c = Math.cos(an), s = Math.sin(an), k = A.hk ?? 1, W: P2 = [A.W[0], A.W[1]];
    const toL = (q: P2): P2 => { const dx = (q[0] - W[0]) / k, dy = (q[1] - W[1]) / k; return [dx * c + dy * s, -dx * s + dy * c]; };
    const R = [toL([W[0] - 600, clipY - 900]), toL([W[0] + 600, clipY - 900]), toL([W[0] + 600, clipY]), toL([W[0] - 600, clipY])];
    p.clip(R, () => drawPhone(p, L));
  };
  return L.tw > Math.PI / 2 ? { over: draw } : { under: draw };
};
/** the burger in the hand: centred ON the palm, always upright (counter-rotated), squashed a touch while it rattles */
const burgerProps = (sq: number): Pick<ArmX, "over"> => ({
  over: (p: Pen, A?: ArmS) => { const an = A ? handAng(A) : 0; p.g.save(); p.g.translate(0, -PALM_C - 2); p.g.rotate(-an); drawBurger(p, 1, sq); p.g.restore(); },
});

const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = t * FPS, fi = F(t), O = beanAt(id, t);
  const K = faceCard(O, id, fi), J = projector(K, C);
  const Hk = hookAt(id, t), Bz = buzzAt(id, t), Ph = phoneAt(id, t), Tn = turnAt(id, t), Me = memeAt(id, t), E = endAt(id, t);
  // ---- THE STARTLE overlay (frame 0 == 697): shot 1 eases it out 4-12, shot 4 builds it 690-697 ----
  const sk = id === 1 ? Hk.startle : id === 4 ? E.flinch : 0;
  // flinches at the later phantoms (not the loop hit: the startle owns 0-20 + 690-697)
  const fl = id === 1 ? (f < 20 ? 0 : Math.max(Bz.flinch, queueAt(id, t, 0).flinch)) : id === 3 ? Bz.flinch : 0;
  // ---- the body: breathing (loop-safe), the jolts ----
  const pump = id === 1 || id === 4 ? cycSin(f) : Math.sin((f / 87.125) * 2 * Math.PI);
  const hop = 0.014 * sk + 0.012 * fl + (id === 4 ? 0.006 * bump(f, 551, 10) : 0);
  const lean = -0.035 * sk - 0.02 * fl + (id === 3 ? 0.02 * Tn.glue : 0);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - hop * UM], B = bodyPts(pelvis, lean), legs = standLegs(pelvis);
  const headDy = 0.005 * UM * pump;
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  const hc0: P2 = [B.head[0], B.head[1] + headDy];
  const pcU = pocketC(pelvis, lean), mouthU = pocketMouth(pelvis, lean);
  const s: BzBeanS = {
    light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR: legs[0], legL: legs[1], armR: restArm(J, B.shR, -1), armL: restArm(J, B.shL, 1),
    layerR: "front", layerL: "front", head: h, headTilt: 0, headDy, pocketPhone: 1, pocketGlow: 0,
  };
  let signC: P2 | undefined, burger: P2 | undefined, phone: P2 | undefined;
  const extra: P2[] = [], key: unknown[] = [];
  const restL = restArm(J, B.shL, 1, 0.006 * pump), restR = restArm(J, B.shR, -1, 0.006 * pump);
  const slapL = slapArm(J, B.shL, pcU), flingR = flingArm(J, B.shR);
  let faceNow: Face;
  { const fa = faceAt(id, fi); faceNow = mixFace(fa.a, fa.b, fa.u); }

  if (id === 1) {
    // ---------------- SHOT 1: THE HOOK + THE QUEUE ----------------
    const grabL = grabArm(J, B.shL, mouthU), holdL = holdArm(J, B.shL), showL = showArm(J, B.shL), hovL = hoverArm(J, B.shL);
    const q0 = 158;
    // the LEFT arm: slap (frame 0) -> grab -> hold -> SHOW (30-36) -> hold -> grab (stow) -> hover -> SLAP ("felt") -> hold the slap -> rest ->
    // the queue slap (156-160) -> rest -> grab -> hold (the check, 185-200)
    let L: ArmX = chain(fi, [[0, slapL, 1], [11, grabL, 5], [20, holdL, 9], [36, showL, 6], [52, holdL, 4], [61, grabL, 8], [69, hovL, 8], [75, slapL, 3],
      [120, restL, 10], [q0 + 2, slapL, 4], [q0 + 20, restL, 7], [191, grabL, 6], [200, holdL, 9]]);
    // the phone: in the hand 11-61 + 191-218 (clipped at the pocket mouth while it slides out / in)
    const inHand = (fi >= 11 && fi < 61) || fi >= 191;
    if (inHand) {
      const clip = fi < 17 || (fi >= 54 && fi < 61) || (fi >= 191 && fi < 197) ? mouthU[1] : undefined;
      L = { ...L, ...phoneProps({ tw: L.H.tw, screen: Ph.screen, scroll: 0, glow: Ph.glow }, clip) };
      s.pocketPhone = 0;
      key.push("ph", Math.round(L.H.tw * 20), clip === undefined ? 0 : 1);
    }
    // (QA) the felt-slap palm leaves the pocket OUT + UP round his side (never down across the belly / hip-front) to the rest
    if (fi > 110 && fi < 120) L = mixSide(J, B.shL, 1, slapL, restL, ramp(fi, 110, 10), 0.3);
    s.armL = safeTurn(L, 1);
    if (inHand) phone = palmOf(s.armL);
    // the RIGHT arm: the frame-0 fling -> rest (4-12); a smaller fling at each later phantom
    // (QA) C1felt 50-122: a short bent "huh?" arm (elbow down at his side, the open palm up at chest height OUT at his side, fully in frame)
    const shrugR = arm3(J, B.shR, [B.shR[0] - 0.2 * UM, B.shR[1] + 0.15 * UM, 0.1 * UM], [-1, 1, -0.2], { ...handP("open", -1, true), pt: 0.3 }, { ha: -0.6 });
    const baseR = mixArmS(mixArmS(restR, shrugR, ramp(fi, 50, 12)), restR, ramp(fi, 114, 12));
    s.armR = safeTurn(mixArmS(baseR, flingR, Math.max(sk, 0.5 * fl)), 1);
  } else if (id === 3) {
    // ---------------- SHOT 3: THE TURN + THE TWIST ----------------
    const tw481 = wob(f, 481, 1, 4) * Math.sin(Math.max(0, f - 481) * 2.2);
    const H0 = holdArm(J, B.shL, Tn.glue).W3 as T3;
    let L = arm3(J, B.shL, [H0[0], H0[1] - 0.025 * UM * tw481, H0[2]], [1, 0.45, -0.35], GRIP(1), { ha: -0.28 + 0.1 * tw481 });
    L = { ...L, ...phoneProps({ tw: 0, screen: "feed", scroll: Tn.scroll, glow: Ph.glow }) };
    s.armL = safeTurn(L, 1); s.pocketPhone = 0; phone = palmOf(s.armL);
    const jit = Tn.jitter;
    s.armR = safeTurn({ ...burgerArm(J, B.shR, 0.02 * jit, -0.03 * jit), ...burgerProps(0) }, 1);
    burger = palmOf(s.armR);
    // the glance at each phantom's site
    const src = Bz.src;
    if (fl > 0.02 && src) {
      const look: Record<string, [number, number]> = { pocket: [0.55, 0.85], arm: [0.95, 0.25], chest: [0.05, 0.95], all: [0, 0] };
      const k = cl01(fl * 1.4), lk = look[src] ?? [0, 0], tgt = src === "all" ? SWARM : fc({ ...JOLT, lx: lk[0], ly: lk[1] });
      faceNow = mixFace(faceNow, tgt, k);
    }
    // the swarm (490-512): eyes darting everywhere, held wide
    if (f >= 490 && f < 512) {
      const k = 1 - ramp(f, 504, 8), d = Math.floor((f - 490) / 4) % 4;
      faceNow = mixFace(faceNow, fc({ ...SWARM, lx: [-0.8, 0.8, 0.2, -0.4][d], ly: [-0.3, 0.2, 0.7, -0.6][d] }), k);
    }
    key.push(Math.round(Tn.scroll * 24));
  } else if (id === 4) {
    // ---------------- SHOT 4: THE PEAK + FOLLOW + THE LOOP ----------------
    s.pocketPhone = 1; s.pocketGlow = Ph.pocketGlow;
    // RIGHT: the burger (chest) -> the EAR (556-566) -> ... the steal 655 -> rest (664-682) -> the fling (690-697)
    const rat = f >= 551 && f < 571 ? Bz.rattle : 0, jig = rat * (Math.floor(f / 2) % 2 ? 1 : -1);
    const chestR = burgerArm(J, B.shR, 0.012 * jig, 0), earR = earArm(J, B.shR, hc0);
    let R = mixSide(J, B.shR, -1, chestR, earR, Me.ear, 0.24);
    const stolen = f >= 655;
    if (!stolen) R = { ...R, ...burgerProps(0.6 * rat) };
    else R = { ...R, H: mixHand(R.H, { ...handP("open", -1, true), pt: 0.3 }, ramp(f, 655, 5)) };
    R = mixArmS(R, restR, ramp(f, 664, 18));
    R = mixArmS(R, flingR, sk);
    s.armR = safeTurn(R, 1);
    s.layerR = Me.ear > 0.55 && f < 668 ? "top" : "front";
    if (!stolen) burger = palmOf(s.armR);
    // LEFT: the palm guarding his glowing chest pocket (522-603: no long arm in the close-up) -> THE FOLLOW pole (603-612) -> the poof
    // (656-662) -> rest (663-679) -> the slap (690-697)
    const sg = signArm(J, B.shL, hc0);
    let L = mixSide(J, B.shL, 1, slapL, sg, ramp(f, 603, 9), 0.2);
    L = mixArmS(L, restL, ramp(f, 663, 16));
    L = mixArmS(L, slapL, sk);
    s.armL = safeTurn(L, 1);
    s.layerL = f >= 604 && f < 672 ? "top" : "front";
    const sc = f < 606 || f >= 662 ? 0 : Math.min(E.sign, 1.06) * (1 - sm(cl01((f - 656) / 5.5)));
    if (sc > 0.001) {
      const G = palmOf(s.armL);
      s.preL = { kind: "draw", draw: (p) => drawSign(p, G, sc) };
      signC = [G[0] + 0.2 * UM * sc, G[1] - 0.42 * UM * sc];
      extra.push([G[0] + 0.55 * UM, G[1] - 0.6 * UM], [G[0] - 0.2 * UM, G[1] - 0.6 * UM]);
      key.push("sg", Math.round(sc * 60));
    }
    key.push(Math.round(jig * 10), Math.round(rat * 10), stolen ? 1 : 0, Math.round(s.pocketGlow * 20));
    // THE MEME face
    if (Me.meme > 0.01) {
      faceNow = mixFace(faceNow, fc({ ...MEME, mouth: Me.hello > 0.5 ? "ooh" : "flat" }), Me.meme);
      if (Me.hello > 0.5) faceNow = { ...faceNow, mouth: "ooh" };
    }
    // the wary glances at the blooming bubbles (522-539): slow two-drawing looks left / right
    if (f < 539) { const d = Math.floor((f - 522) / 6) % 2; faceNow = { ...faceNow, lx: d ? 0.65 : -0.65, ly: d ? -0.35 : -0.15 }; }
    if (E.wink > 0.02) h.wink = Math.min(1, 1.5 * Math.sin(Math.PI * cl01((f - 644) / 13)));
  }
  // ---- THE STARTLE overlay + the face ----
  if (sk > 0.001) faceNow = mixFace(faceNow, STARTLE, sk);
  if (id === 1 && fl > 0.02 && f >= 20 && !(f >= 157 && f < 180)) faceNow = mixFace(faceNow, JOLT, cl01(fl * 1.3));
  applyFace(h, faceNow);
  s.headTilt = faceNow.tilt;
  // THE MEME: the saucer eyes over the sockets (the normal irises blanked under them), pinned darting pupils
  const sau = id === 4 ? Me.eyes : 0;
  if (sau > 0.01) {
    h.blank = cl01(sau * 2);
    const dart = Me.dart, ph = Math.floor(f / 2) % 2;
    s.overHead = { kind: "draw", draw: (p) => { const Bq = bodyPts(s.pelvis, s.lean), hc: P2 = [Bq.head[0], Bq.head[1] + (s.headDy ?? 0)]; p.g.save(); p.g.translate(hc[0], hc[1]); p.g.rotate(s.headTilt); p.g.scale(HEAD_K, HEAD_K); saucerEyes(p, sau, dart, ph); p.g.restore(); } };
    key.push("sau", Math.round(sau * 20), dart, ph);
  }
  // his SHIRT sleeves (short, sky-blue, a darker hem) on both arms
  const sleeve = (A: ArmS): ArmS => ({ ...A, cloth: BZ_PAL.shirt, stripe: BZ_PAL.shirtDk, sleeveK: 0.8, skin: BZ_PAL.skin });
  s.armR = sleeve(s.armR); s.armL = sleeve(s.armL);
  return finish(K, J, s, key, extra, { signC, burger, phone });
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 3 || id === 4;
const PLAN_CACHE = new Map<string, Plan>();
const planAt = (id: number, t: number) => {
  const k = `${id}|${t.toFixed(5)}`;
  let P = PLAN_CACHE.get(k);
  if (!P) { P = beanPlan(id, t, camOf(id, F(t)).C, -2.3); if (PLAN_CACHE.size > 64) PLAN_CACHE.clear(); PLAN_CACHE.set(k, P); }
  return P;
};
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "pigeon") return pigeonAt(id, t, 0);
  if (who !== "bean") return bzCharHead(id, t, who);
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.28, 0);
  const P = planAt(id, t);
  return unitW(P.K, P.hc);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.25, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, NOSE_Y]));
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.32, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, EYE_Y]));
};
/** BEAN's CHEEK centres (world): R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const cheekAt = (id: number, t: number, side: "R" | "L"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), side === "R" ? -0.1 : 0.1, 1.22, 0.05);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [(side === "R" ? -0.6 : 0.6) * B_A, 0.36 * B_A]));
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return unitW(P.K, palmOf(A));
};
/** BEAN's SHIRT CHEST POCKET (world: the pocket centre on his LEFT chest; fx "pocket" buzz site, the phone's home, lightfx pocketGlow) */
export const pocketAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), POCKET_OFF[0], POCKET_OFF[1], POCKET_OFF[2]);
  const P = planAt(id, t);
  return unitW(P.K, pocketC(P.s.pelvis, P.s.lean));
};
/** BEAN's UPPER ARM twitch spot (world: mid-way shoulder -> elbow, on the outside; default his LEFT: fx "arm" site + the twitch spark) */
export const armSpotAt = (id: number, t: number, side: "R" | "L" = "L"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), ARM_TWITCH_OFF[0], ARM_TWITCH_OFF[1], ARM_TWITCH_OFF[2]);
  const P = planAt(id, t), A = side === "L" ? P.s.armL : P.s.armR, sd = side === "L" ? 1 : -1;
  return unitW(P.K, [(A.S[0] + A.E[0]) / 2 + sd * 0.045 * UM, (A.S[1] + A.E[1]) / 2]);
};
/** the burger in his hand (the thief pigeon's target) */
const burgerAtHand = (id: number, t: number): V3 => { const P = planAt(id, t); return unitW(P.K, P.burger ?? palmOf(P.s.armR)); };
/** THE BURGER (world: its centre, in his RIGHT hand: shots 3 + 4 until the steal (655), then in the thief pigeon's beak) */
export const burgerAt = (id: number, t: number): V3 => {
  if (id === 4 && t * FPS >= 655) { const P = pigeonFly(id, t); if (P) return P.burger ?? P.pos; }
  if (!beanShot(id)) return at(beanSoles(1, 0), -0.3, 0.95, 0.1);
  return burgerAtHand(id, t);
};
/** (fx) the phone in his LEFT hand (world: the palm on it), null while it is in the pocket */
export const phoneAtW = (id: number, t: number): V3 | null => {
  if (!beanShot(id)) return null;
  const P = planAt(id, t);
  return P.phone ? unitW(P.K, P.phone) : null;
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held FOLLOW sign board centre (world, 4); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 4) return null;
  const P = planAt(id, t);
  return P.signC ? unitW(P.K, P.signC) : null;
};

// ---------------- THE PIGEONS (3 on the pole; the thief swoops for the burger 646-656, flaps off screen-left, is back on the flag by 690) ------
const v3 = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const bez3 = (A: V3, Cc: V3, Bp: V3, u: number): V3 => v3(v3(A, Cc, u), v3(Cc, Bp, u), u);
/** the thief (pigeon 0) in flight: pos (world, its body centre), dir (-1 flying screen-left), the burger in its beak (world) or null */
const pigeonFly = (id: number, t: number): PigeonFly | null => {
  const f = t * FPS;
  if (id !== 4 || f < 646 || f >= 690) return null;
  const home: V3 = at(STOP, ...PIGEON_L[0]), Bg = burgerAtHand(id, 655 / FPS), grab: V3 = [Bg[0] - 0.06, Bg[1] + 0.12, Bg[2] + 0.1];
  if (f < 655) return { pos: bez3(at(home, 0, 0.1, 0), [0.15, 2.2, 0.35], grab, sm((f - 646) / 9)), dir: -1, flap: true, burger: null };
  if (f < 672) {
    const u = cl01((f - 655) / 17), pos = bez3(grab, [-0.9, 1.45, 0.5], [-2.5, 2.4, 0.6], u * u * (1.6 - 0.6 * u));
    return { pos, dir: -1, flap: true, burger: [pos[0] + 0.06, pos[1] - 0.12, pos[2]] };
  }
  const u = sm((f - 672) / 17);
  return { pos: bez3([2.3, 3.7, -0.5], [1.5, 3.2, -0.7], home, u), dir: -1, flap: u < 0.96, burger: null };
};
/** (fx) pigeon j's head (world): on the pole, bobbing (loop-safe); the thief in flight */
export const pigeonAt = (id: number, t: number, j: number): V3 => {
  const f = t * FPS;
  if (j === 0) { const P = pigeonFly(id, t); if (P) return [P.pos[0], P.pos[1] + 0.1, P.pos[2]]; }
  const L = PIGEON_L[j];
  return [STOP[0] + L[0], L[1] + 0.13 + 0.008 * Math.max(0, Math.sin(2 * Math.PI * cyc(f, 2) + j * 1.7)), L[2]];
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), preL: s.preL ? 1 : 0, overHead: s.overHead ? 1 : 0, x: Pl.key };
    windowed(out.places, B, `beanB|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => bzBean(p, s), { shadow: true });
    const O = beanAt(id, t);
    blob(out, O[0], O[1], O[2], 1, 0.75);
    pigeonCards(out.places, B, id, t, C, pigeonFly(id, t));
  }
  bzChars(out, B, id, t, C);
  return out;
};
