// OWNER: agent c (cast + fx). Every CHARACTER card for "Contagious Itch" (Canvas2D window cards, ink outlines), pure functions of (id, t)
// keyed off story.ts state (itchAt, hookAt, memeAt, endAt, beanSeatAt + the supporting characters' states in cast_it_chars) + body contracts.
// BEAN's drawing: cast_it_bean.ts (teal sweatshirt, jeans, white sneakers, SEATED). The kit: cast_it_kit.ts (long sleeves, the claw, seated
// 3D legs, crew heads). The stranger / the row / the operator / the detective / Brainy: cast_it_chars.ts.
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority) =====================
//   ONE limb design (arm3: IK at the contract lengths) + ONE finger-level hand (cast_tn_hand) for EVERY hand; every arm a SLEEVE to the wrist.
//   NO point anywhere. Every hand is OPEN, a GRIP, a FIST (BEAN's strain), THE CLAW (scratching / the frozen reach: all four fingers curled
//   together), a CLAP (flat, fingers together: one palm + one back, never edge-on) or a REST. Arm moves blend WRIST TARGETS on paths that stay
//   at CHEST height or above and bow OUT at his side (never across his face, never across his lap / belly / hips); hands blend per joint;
//   safeT wherever a twist passes edge-on. BEAN never scratches on screen (he only REACHES toward the back of his head).
// BEAN (seated on bench A; his body card faces the camera's view direction, drawn on a plane in front of the seat's front edge so the bench
// never cuts his lap):
//   1 FRAME 0 (== 729): THE SUSPICIOUS STARE at the lens (the screen-right eye narrowed + twitching, the other wide under a cocked brow, a tight
//     wobbly mouth), his LEFT hand FROZEN mid-reach toward the back of his head (a palm-out claw beside his hair, the fingertips tucked behind
//     it: never touching, never across his face), his RIGHT arm along the backrest rail. "itchy" 26: a hard twitch. 40-62 the hand comes down
//     at his side + both arms FOLD HIGH on his chest; "watch" 58: the eyes slide to the stranger + a smug smirk. Each ripple landing (96 / 117 /
//     136): a JOLT (a shoulder hitch, the hair bristles, one eye squeezes, twitch ticks), bigger each time. 160-208 THE STRAIN: both FISTS in
//     front of his chest, trembling, cheeks puffed, lips sealed, the eye twitching (two drawings); 200-208 the LEFT hand creeps up at his side.
//   4 587 arms folded, unimpressed -> 589-597 the head turns 3/4 to Brainy -> THE SLOW CLAP (604 / 614 / 621: palms meet in front of his chest,
//     the lids heavier each clap, a dead-flat mouth line) -> FOLLOW 638 (the sign in his RIGHT fist, the board above-left of his head) + a
//     proud beam -> POOF 690-698 -> his right arm back to the rail 698-708 -> the LEFT hand rises to the frozen reach 704-722 + the stare
//     (THE LOOP: == frame 0).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, FPS, BEAN_SEAT, BACK_RAIL_Y, BACK_RAIL_Z, BENCH_A_C, hookAt, memeAt, endAt, itchAt, beanSeatAt, cycSin, CLAP_F } from "./story";
import { camB, Card, unitW, ndc, visH, nearer, cardDist } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_Y, EYE_Y, Mouth } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, handP, palmOf, PALM_C } from "./cast_rl_limb";
import { bodyPts, HEAD_K, HEAD_R_U, rotP } from "./cast_rl_bean";
import { F, fkey, at, sm, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB } from "./cast_tn_kit";
import { ItBeanS, itBean, signCentre, SIGN_W, SIGN_H } from "./cast_it_bean";
import { clawH, clapH, reachH, mixUp, safeT, seatLegs3, projLeg, legPts2, legKey, armPts } from "./cast_it_kit";
import { itChars, itCharHead } from "./cast_it_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's seat anchor (world: his hip centre): story beanSeatAt */
export const beanAt = (id: number, t: number): V3 => beanSeatAt(id, t);
export type Who = "bean" | "stranger" | "row0" | "row1" | "row2" | "row3" | "row4" | "operator" | "detective" | "brainy";

/** (CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick. Wherever a hand
 *  is near edge-on it is turned toward HORIZONTAL and its fingers CUP (graded curls: a fanned claw, never one stick). 0 effect at tw 0 / PI.
 *  keepIndex: (unused in this short: no point is planned). */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * b };
};
void safeT;
const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);

// ======================================================================================================================
// THE CARD (seated on bench A)
// ======================================================================================================================
/** his hip JOINT height (m): the seat top + a thin cushion of bean */
const HIP_J = 0.47;
/** the drawn card's plane (world z): in front of the seat's front edge (the bench never cuts his lap); an exact homothety of the body card */
export const BEAN_FRONT_Z = BENCH_A_C[2] + 0.3;
const bodyCard = (id: number, t: number, C: V3, f: number): Card => {
  const S = beanAt(id, t), Fw = camOf(id, f).F;
  void C;
  return { O: [S[0], 0, S[2]], S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 };
};
const drawCard = (K: Card, C: V3): Card => {
  const n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)], P: V3 = [K.O[0], 0, BEAN_FRONT_Z];
  const dP = n[0] * (C[0] - P[0]) + n[2] * (C[2] - P[2]), dz = cardDist(K, C) - dP;
  return dz > 0.001 ? nearer(K, C, dz) : K;
};

// ======================================================================================================================
// THE ARMS (S = the shoulder (units); his RIGHT = sd -1 = screen-left, his LEFT = sd +1 = screen-right). Targets in metres off the shoulder:
// dx right, dy DOWN, dz toward the lens.
// ======================================================================================================================
type T3 = [number, number, number];
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
/** his RIGHT arm along the backrest RAIL (shoulder height, out + back; the hand draped over the rail, fingers down) */
const railArm = (J: Proj, S: P2, br: number): ArmX => {
  const B = BEAN_SEAT, Wt = J.w3([B[0] - 0.155 - 0.33, BACK_RAIL_Y + 0.045 + 0.003 * br, BACK_RAIL_Z + 0.05]) as T3;
  return arm3(J, S, Wt, [-0.25, 0.45, -1], handP("rest", -1, false), { ha: -2.45 });
};
/** THE FROZEN REACH (his LEFT): the elbow up + out at head height, a palm-out claw beside the back of his head, fingertips tucked behind
 *  the hair (drawn under the head): never touching, never across the face */
const reachArm = (J: Proj, S: P2, tr: number): ArmX =>
  arm3(J, S, Wm(S, 0.125 + 0.004 * tr, -0.33 - 0.004 * tr, -0.06), [1, -0.45, -0.35], reachH(1), { ha: -0.62 + 0.03 * tr });
/** ARMS FOLDED HIGH on the chest (R in front: its hand on his left upper arm; L tucked behind it, its hand on the right upper arm) */
const foldArm = (J: Proj, S: P2, sd: -1 | 1, br: number): ArmX =>
  sd < 0
    ? arm3(J, S, Wm(S, 0.275, 0.11 + 0.004 * br, 0.17), [-1, 1, 0.45], { ...handP("rest", -1, false), tw: 0.1 }, { ha: 1.45 })   // (QA B4) folded HIGH
    : arm3(J, S, Wm(S, -0.265, 0.135 + 0.004 * br, 0.12), [1, 1, 0.45], { ...handP("rest", 1, false), tw: 0.1 }, { ha: -1.5 });
/** THE STRAIN: a FIST in front of his chest (knuckles to the lens), trembling */
const fistArm = (J: Proj, S: P2, sd: -1 | 1, tr: number): ArmX =>
  arm3(J, S, Wm(S, -sd * 0.075 + 0.004 * tr, 0.175 - 0.003 * tr, 0.17), [sd, 1, 0.25], handP("fist", sd, false), { ha: -sd * 0.18 });
/** THE CREEP (200-208): his LEFT hand opening into a claw, rising OUT at his side (shoulder height) */
const creepArm = (J: Proj, S: P2): ArmX => arm3(J, S, Wm(S, 0.15, -0.07, 0.1), [1, 0.3, -0.25], clawH(1, true), { ha: -0.15 });
/** THE CLAP: c 0 = apart (~0.24 m) .. 1 = palms together; R = the back of his right hand (in front), L = his left palm (behind it); fingers
 *  up, tipped toward each other (never edge-on, never one finger) */
const clapArm = (J: Proj, B: ReturnType<typeof bodyPts>, sd: -1 | 1, c: number): ArmX => {
  const S = sd < 0 ? B.shR : B.shL, cx = B.torso[0] + 0.035 * UM, gap = 0.03 + 0.105 * (1 - c);
  const W: T3 = [cx + sd * gap * UM, S[1] + (0.17 - 0.01 * c) * UM, (sd < 0 ? 0.22 : 0.19) * UM];
  return arm3(J, S, W, [sd, 1, 0.25], clapH(sd, sd > 0), { ha: -sd * (0.42 - 0.14 * c) });
};
/** THE FOLLOW grip (his RIGHT fist beside his head, outside his cheek, screen-left) */
const SIGN_G = (hc: P2): P2 => [hc[0] - 0.31 * UM, hc[1] + 0.065 * UM];
const signArm = (J: Proj, S: P2, hc: P2): ArmX => armOnto(J, S, SIGN_G(hc), 0.08 * UM, [0, -PALM_C], 0.06, handP("grip", -1, false), [-1, 0.7, -0.3]);
/** a blend that bows OUT at his side (sd) between two arms: the control point pushed outward at the higher pose's height (never across his
 *  face or chest-centre on the way up) */
const mixOut = (J: Proj, S: P2, sd: -1 | 1, a: ArmX, b: ArmX, u: number, out = 0.3): ArmX => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const m = mixArmS(a, b, u);
  if (!a.W3 || !b.W3 || !m.pole) return m;
  const A = a.W3, Bw = b.W3, wx = S[0] + sd * out * UM, mx = 0.5 * (A[0] + Bw[0]);
  const cx = sd * (wx - mx) > 0 ? 2 * wx - mx : mx;
  const ctl: T3 = [cx, Math.min(A[1], Bw[1]) + 0.04 * UM, Math.max(A[2], Bw[2])];
  const v = u, W = [0, 1, 2].map((i) => (1 - v) * (1 - v) * A[i] + 2 * (1 - v) * v * ctl[i] + v * v * Bw[i]) as T3;
  return arm3(J, S, W, m.pole, m.H, { ha: m.ha, ex: m.ex });
};

// ======================================================================================================================
// THE FACES
// ======================================================================================================================
type Fc = { lx: number; ly: number; top: number; bot: number; brow: [number, number]; asym: number; mouth: Mouth; bulge: number; tw: number; cheeks: number; blush: number; tilt: number; yaw: number; flat: number; beam: number };
const FB: Fc = { lx: 0, ly: 0, top: 0, bot: 0, brow: [0, 0], asym: 0, mouth: "smile", bulge: 0, tw: 0, cheeks: 0, blush: 0, tilt: 0, yaw: 0, flat: 0, beam: 0 };
const fc = (o: Partial<Fc>): Fc => ({ ...FB, ...o });
/** FRAME 0 (== 729): THE SUSPICIOUS STARE: the screen-right eye narrowed + twitching, the screen-left wide under a cocked brow, a tight
 *  wobbly mouth, the head cocked */
const STARE = fc({ brow: [11, -3], asym: 15, mouth: "wobble", bulge: 0.22, tw: 1, blush: 0.12, tilt: -0.045 });
const SMUG = fc({ lx: 0.75, ly: 0.04, top: 0.34, brow: [-6, -11], asym: 9, mouth: "smirk", blush: 0.22, tilt: 0.035 });
const WATCH = fc({ lx: 0.82, ly: 0.02, top: 0.04, brow: [-10, -6], mouth: "tight", bulge: 0.1 });
const UNEASY = fc({ lx: 0.8, ly: 0.02, brow: [-15, 6], mouth: "wobble", bulge: 0.28, blush: 0.2, tilt: -0.02 });
const STRAIN = fc({ top: 0.08, bot: 0.12, brow: [15, -1], mouth: "sealed", cheeks: 0.72, blush: 0.55, tw: 0.5 });
const UNAMUSED = fc({ top: 0.42, brow: [5, 5], mouth: "flat" });
const DEADPAN = fc({ lx: 0.12, top: 0.56, bot: 0.06, brow: [7, 7], mouth: "flat", flat: 1, yaw: 0.52, tilt: 0.01 });
const PROUD = fc({ top: 0.08, brow: [-15, -17], mouth: "smile", beam: 1, blush: 0.45, tilt: -0.04 });
const CALM = fc({ top: 0.12, brow: [-4, -4], mouth: "smile", blush: 0.15 });
const mixFc = (a: Fc, b: Fc, u: number): Fc => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const L = (k: keyof Fc) => lerp(a[k] as number, b[k] as number, u);
  return { lx: L("lx"), ly: L("ly"), top: L("top"), bot: L("bot"), brow: [lerp(a.brow[0], b.brow[0], u), lerp(a.brow[1], b.brow[1], u)], asym: L("asym"), mouth: u < 0.5 ? a.mouth : b.mouth,
    bulge: L("bulge"), tw: L("tw"), cheeks: L("cheeks"), blush: L("blush"), tilt: L("tilt"), yaw: L("yaw"), flat: u < 0.5 ? a.flat : b.flat, beam: u < 0.5 ? a.beam : b.beam };
};
/** the face at frame f (shots 1 + 4) + the mouth crossfade partner */
const faceOf = (id: number, f: number): { F: Fc; mB?: Mouth; mK: number } => {
  const seq: [number, Fc, number][] = id === 1
    ? [[0, STARE, 0], [56, SMUG, 9], [90, WATCH, 6], [118, UNEASY, 8], [168, STRAIN, 8]]
    : [[587, UNAMUSED, 0], [597, DEADPAN, 8], [643, PROUD, 5], [694, CALM, 8], [718, STARE, 12]];
  let a = seq[0][1];
  for (let i = 1; i < seq.length; i++) {
    const [fk, b, d] = seq[i], f0 = fk - d;
    if (f < f0) return { F: a, mK: 0 };
    if (f < fk) { const u = sm((f - f0) / Math.max(1, d)), m = mixFc(a, b, u); return { F: m, mB: a.mouth !== b.mouth ? b.mouth : undefined, mK: u }; }
    a = b;
  }
  return { F: a, mK: 0 };
};

// ======================================================================================================================
// BEAN's PLAN
// ======================================================================================================================
type Plan = { K: Card; J: Proj; s: ItBeanS; bb: BB; hc: P2; tilt: number; signC?: P2; clap?: P2; key: unknown[] };
const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = t * FPS, fi = F(t);
  const K0 = bodyCard(id, t, C, fi), J = projector(K0, C), K = drawCard(K0, C);
  const I = itchAt(t), Hk = hookAt(id, t), Me = memeAt(id, t), E = endAt(id, t);
  // ---- the body: breathing (loop-safe), the JOLT hitch on each ripple landing + the "itchy" twitch, the strain tremble ----
  const br = cycSin(f);
  const jolt = id === 1 ? Math.max(Hk.jolt, f >= 26 && f < 40 ? Math.exp(-(f - 26) / 4) * 0.8 : 0) : 0;
  const jsh = jolt;
  const strain = id === 1 ? Hk.resist : 0, trem = strain > 0.05 ? ((Math.floor(f / 2) % 2) ? 1 : -1) * strain : 0;
  const hop = 0.014 * jsh;
  const pelvis: P2 = [300, 975 - (HIP_J + hop) * UM];
  const lean = 0.012 * (id === 4 ? Me.turn : 0) + 0.004 * trem;
  const B = bodyPts(pelvis, lean), headDy = 0.005 * UM * br - 0.012 * UM * jsh;
  // ---- the legs (3D, feet on the gravel) ----
  const S = beanAt(id, t), legs = seatLegs3([S[0], HIP_J, S[2] + 0.03], 0, 1, 0, { spread: 0.1, fwd: 0.25, kneeOut: 0.2, toeOut: 0.25 });
  const qR = projLeg(J, legs[0]), qL = projLeg(J, legs[1]);
  // ---- the arms ----
  const rail = railArm(J, B.shR, br);
  let aR: ArmX = rail, aL: ArmX = reachArm(J, B.shL, 0);
  let sign: ItBeanS["sign"];
  let signC: P2 | undefined, clapPt: P2 | undefined;
  const hc0: P2 = [B.head[0], B.head[1] + headDy];
  if (id === 1) {
    const foldR = foldArm(J, B.shR, -1, br), foldL = foldArm(J, B.shL, 1, br);
    const uL = k1(f, [[40, 0], [62, 1]]), uR = Hk.fold > 0 && f < 120 ? Hk.fold : f < 120 ? 0 : 1;
    // his RIGHT: rail -> fold (52-62, at shoulder / chest height) -> fist (158-168)
    aR = mixUp(J, B.shR, rail, foldR, sm(uR), 0.02);
    // his LEFT: THE REACH -> (40-62) down OUT at his side -> fold
    aL = mixOut(J, B.shL, 1, reachArm(J, B.shL, 0), foldL, sm(uL), 0.32);
    if (f >= 158) {
      const u = k1(f, [[158, 0], [168, 1]]);
      aR = mixUp(J, B.shR, foldR, fistArm(J, B.shR, -1, trem), u, 0.02);
      aL = mixUp(J, B.shL, foldL, fistArm(J, B.shL, 1, -trem), u, 0.02);
      if (Hk.creep > 0.001) aL = mixOut(J, B.shL, 1, fistArm(J, B.shL, 1, -trem), creepArm(J, B.shL), Hk.creep, 0.3);
    }
  } else if (id === 4) {
    const foldR = foldArm(J, B.shR, -1, br), foldL = foldArm(J, B.shL, 1, br);
    const c = Me.clap, cR = clapArm(J, B, -1, c), cL = clapArm(J, B, 1, c);
    const uM = k1(f, [[589, 0], [598, 1]]);
    aR = mixUp(J, B.shR, foldR, cR, uM, 0.02);
    aL = mixUp(J, B.shL, foldL, cL, uM, 0.02);
    if (uM > 0.5) { const a = palmOf(cR), b = palmOf(cL); clapPt = [0.5 * (a[0] + b[0]), 0.5 * (a[1] + b[1]) - 0.03 * UM]; }
    // FOLLOW: the right fist up beside his head (OUT at his side), the left back to the fold
    // (QA B14) the fist is up beside his head BEFORE the sign pops in (whole, in frame, from scale 0 at its final place)
    const sg = signArm(J, B.shR, hc0), uS = k1(f, [[631, 0], [637, 1]]), uF = k1(f, [[638, 0], [648, 1]]);
    if (f >= 631) { aR = mixOut(J, B.shR, -1, cR, sg, uS, 0.36); aL = mixUp(J, B.shL, cL, foldL, uF, 0.02); }
    // THE LOOP: the right arm back to the rail (698-708), the left rises OUT at his side to the frozen reach (704-722)
    if (f >= 698) aR = mixOut(J, B.shR, -1, sg, rail, E.settle, 0.4);
    if (f >= 704) aL = mixOut(J, B.shL, 1, foldL, reachArm(J, B.shL, 0), E.reach, 0.34);
    // THE SIGN (pops into his fist 638-643, POOF 690-698: the WHOLE sign shrinks uniformly about the grip)
    const k = f < 638 || f >= 698 ? 0 : Math.min(1.06, E.sign) * (1 - sm(cl01((f - 690) / 7)));
    if (k > 0.001) { const G = palmOf(aR); sign = { grip: [G[0], G[1] + 0.005 * UM], k }; signC = signCentre(sign.grip, k); }
  }
  // ---- the face ----
  const h: NbHeadS = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  const fo = faceOf(id, f);
  const Fc0 = fo.F;
  h.look = [Fc0.lx, Fc0.ly]; h.top = Fc0.top; h.bot = Fc0.bot; h.brow = [Fc0.brow[0], Fc0.brow[1]]; h.browAsym = Fc0.asym; h.bulge = Fc0.bulge;
  h.cheeks = Fc0.cheeks; h.blush = Fc0.blush;
  h.mouth = Fc0.mouth;
  if (fo.mB && fo.mK > 0.01 && fo.mK < 0.99) { h.mouthB = fo.mB; h.mouthK = fo.mK; }
  // the narrowed / twitching screen-right eye (the stare: a loop-safe micro twitch; the strain: two drawings at 4 Hz)
  let tw = Fc0.tw;
  if (id === 1 && Hk.eyeTwitch !== 0) tw = Hk.eyeTwitch > 0 ? 1 : 0.35;
  h.twitchE = tw;
  h.tick = id === 1 || id === 4 ? Math.max(0, Math.min(1, 1.6 * I.twitch * (id === 4 ? (f >= 700 ? 1 : 0) : 1))) : 0;
  // THE JOLT: the hair bristles, the screen-right eye squeezes shut, the mouth goes tight
  if (jolt > 0.05) { h.hairUp = Math.min(1, 1.2 * jolt); h.shutE = [0, cl01(jolt * 1.6)]; if (jolt > 0.35 && id === 1 && f > 60) h.mouth = "tight"; }
  // the deadpan lids get heavier with each clap
  if (id === 4 && Me.meme > 0.01) h.top = Math.min(0.8, h.top + 0.07 * CLAP_F.filter((c) => f >= c).length);
  if (id === 4 && f >= 638 && f < 694) h.mouthS = 1;
  // the stare at frame 0 / the loop: one eye narrowed (twitchE) + the cocked brow
  const s: ItBeanS = {
    light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR: qR, legL: qL, armR: aR, armL: aL, layerR: "top", layerL: "front",
    head: h, headYaw: Fc0.yaw * (id === 4 ? Me.turn : 1), headTilt: Fc0.tilt + 0.035 * jsh, headDy, sign, flat: Fc0.flat, xm: Fc0.beam > 0.5 ? "beam" : undefined,
  };
  const hc: P2 = [B.head[0], B.head[1] + headDy];
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.95 * HEAD_R_U], [hc[0] - 1.45 * HEAD_R_U, hc[1]], [hc[0] + 1.45 * HEAD_R_U, hc[1] + 0.9 * HEAD_R_U], ...legPts2(qR), ...legPts2(qL), ...armPts([aR, aL])];
  if (sign) { const c = signCentre(sign.grip, sign.k); pts.push([c[0] - (SIGN_W / 2 + 12) * sign.k, c[1] - (SIGN_H / 2 + 12) * sign.k], [c[0] + (SIGN_W / 2 + 12) * sign.k, c[1] + (SIGN_H / 2 + 12) * sign.k]); }
  return { K, J, s, bb: bbOf(pts, 0.1 * UM), hc, tilt: s.headTilt, signC, clap: clapPt, key: [legKey(qR), legKey(qL)] };
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 4;
const PLAN_CACHE = new Map<string, Plan>();
const planAt = (id: number, t: number, C?: V3) => {
  const Cc = C ?? camOf(id, F(t)).C, k = `${id}|${t.toFixed(5)}|${Cc.map((v) => v.toFixed(4)).join(",")}`;
  let P = PLAN_CACHE.get(k);
  if (!P) { P = beanPlan(id, t, Cc, -2.3); if (PLAN_CACHE.size > 64) PLAN_CACHE.clear(); PLAN_CACHE.set(k, P); }
  return P;
};
const REST_HEAD: V3 = [BEAN_SEAT[0], HIP_J + 0.72, BEAN_SEAT[2]];
/** the head centre of a character at (id, t) (world, on the BODY card plane: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return itCharHead(id, t, who);
  if (!beanShot(id)) return REST_HEAD;
  const P = planAt(id, t);
  return P.J.world([P.hc[0], P.hc[1], 0]);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(REST_HEAD, 0, -0.04, 0.2);
  const P = planAt(id, t), q = hpt(P.hc, P.tilt, [0, NOSE_Y]);
  return P.J.world([q[0], q[1], 0]);
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(REST_HEAD, 0, 0.02, 0.2);
  const P = planAt(id, t), q = hpt(P.hc, P.tilt, [0, EYE_Y]);
  return P.J.world([q[0], q[1], 0]);
};
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(REST_HEAD, 0, -0.1, 0.2);
  const P = planAt(id, t), q = hpt(P.hc, P.tilt, [0, 0.45 * B_A]);
  return P.J.world([q[0], q[1], 0]);
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (the rail rest, the FOLLOW pole), L = his LEFT (the itch reach) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(REST_HEAD, 0, -0.3, 0.1);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL, q = palmOf(A);
  return P.J.world([q[0], q[1], A.W[2]]);
};
/** (fx) where BEAN's palms MEET in the slow clap (world, in front of his chest; shot 4) */
export const clapAt = (id: number, t: number): V3 => {
  if (id !== 4) return at(REST_HEAD, 0, -0.45, 0.2);
  const P = planAt(id, t);
  return P.clap ? P.J.world([P.clap[0], P.clap[1], 0.2 * UM]) : at(REST_HEAD, 0.03, -0.42, 0.2);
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
  return P.signC ? P.J.world([P.signC[0], P.signC[1], 0.08 * UM]) : null;
};
/** (fx) the depth of BEAN's DRAWN card plane (world z): fx cards over him are pulled in front of it along the camera ray */
export const beanFrontZ = () => BEAN_FRONT_Z;
void unitW;

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = planAt(id, t, C), s = Pl.s;
    void lt;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), legR: 0, legL: 0, x: Pl.key };
    windowed(out.places, B, `beanIt|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => itBean(p, s), { shadow: true });
    const O = beanAt(id, t);
    blob(out, O[0], 0, O[2] + 0.28, 1, 0.55);
  }
  itChars(out, B, id, t, C);
  return out;
};
