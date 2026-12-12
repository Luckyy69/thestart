// OWNER: agent c (cast + fx). Every CHARACTER card for "Foot Six" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (hookAt, footAt, sixAt, memeAt, turnAt, twistAt, endAt, beanSoles) + body.ts contracts (blindAt.ring, chairAt.gripR / gripL).
// Built on the smell FINAL machinery (window cards, the 3D-solved arms re-solved from WRIST TARGETS, rlBean, safeTurn) + the ONE finger-level
// hand (cast_tn_hand) + the 3D-solved SEATED LEGS (cast_sx_legs).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority) =====================
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand) for every hand. THE ONLY EXTENDED FINGER is the INDEX of the
//   hand drawing THE SIX: pose "point" seen from the PALM side (the index out, the THUMB visibly across the curled fingers), pointing UP + OUT
//   along the trail plane (never at the lens), its fingertip EXACTLY on sixAt.tip; it opens from the seat grip per joint (the index leads)
//   and the contact point slides from the palm centre to the index tip as it rises (no jump). Every other hand: the seat GRIP (OUT at his
//   hip side: chairAt.gripR / gripL), the ring GRIP (blindAt.ring), the FOLLOW pole fist, or OPEN (the presenting palm, "your turn").
//   Arms move by blending WRIST TARGETS on paths OUT at his sides (viaSide) and re-solving at fixed lengths; nothing ever crosses his body,
//   nothing at his lap. Legs: cast_sx_legs (3D, fixed lengths, the knee bends; scooted forward on the seat so the foot circle is in reach).
// THE FACES: keyed face tracks (every value eases between keys; mouths cross-fade; the eyes aim at a SUBJECT: the lens, his foot, his
//   drawing hand, the ring) + small additive envelopes (breath, nods, the brow bounce, the quiver, the wink). Frame 0 == 753 (the DARE key).
// THE MEME (293-345): "THE SIDE-EYE OF BETRAYAL": head dead still, both eyes slid hard into the corner toward the foot (screen-left-down)
//   under heavy flat lids, the screen-left brow cranked sky-high, the other crushed down, a tiny tight PUCKER shoved into his cheek, nostrils
//   flared, the chin quivering (fx: the sweat bead, the cold blue rim, the tremble ticks).
// CARDS: window cards facing the camera's VIEW direction, on a plane CARD_FRONT in front of his chair's centre (in front of the seat edge:
//   the chair never cuts his lap); keys start "bean" (world.ts never near-culls them) and encode ALL state.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, FPS, SEAT_HIP_Y, hookAt, footAt, sixAt, memeAt, turnAt, twistAt, endAt, beanSoles, keys, cycSin } from "./story";
import { camB, Card, unitW, ndc, visH, nearer, cardDist } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_Y, Mouth } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, LegS, rlArm, handP, PALM_C, palmOf, mixHand, HandP } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, HEAD_K, rotP, SIGN_POLE_X, followSignRl } from "./cast_rl_bean";
import { tnTip } from "./cast_tn_hand";
import { F, fkey, at, sm, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB, lerpAng } from "./cast_tn_kit";
import { sxChars, sxCharHead } from "./cast_sx_chars";
import { SCOOT, CARD_FRONT, legR3, legL3, drawLap, lapKey, legPts } from "./cast_sx_legs";
import { blindAt, chairAt } from "./body";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's SOLES (world): story beanSoles (on his chair, every room shot) */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "puppeteer" | "marionette";

/** (CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick. Wherever a hand
 *  is near edge-on it is turned toward HORIZONTAL and its fingers CUP (graded curls: a fanned claw, never one stick). 0 effect at tw 0 / PI.
 *  keepIndex: the drawing hand's index stays out (the SIX). */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * b };
};
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
const bump = (f: number, f0: number, d: number) => (f <= f0 || f >= f0 + d ? 0 : Math.sin((Math.PI * (f - f0)) / d));
const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);

// ======================================================================================================================
// THE FACE TRACKS
// ======================================================================================================================
type Subj = "lens" | "foot" | "hand" | "ring";
type Face = {
  look: Subj; lm: number; lx: number; ly: number; top: number; bot: number; brow: [number, number]; asym: number; mouth: Mouth; mS: number; mDx: number; mDy: number;
  blush: number; nos: number; shut: number; tilt: number; bulge: number; cheeks: number;
};
const BASE: Face = { look: "lens", lm: 0, lx: 0, ly: 0, top: 0, bot: 0, brow: [0, 0], asym: 0, mouth: "smile", mS: 1, mDx: 0, mDy: 0, blush: 0, nos: 0, shut: 0, tilt: 0, bulge: 0, cheeks: 0 };
const fc = (o: Partial<Face>): Face => ({ ...BASE, ...o });
/** THE DARE (frame 0 == 753): the cheeky challenge: one brow cranked, smug lids, a big lopsided smirk, the head cocked, eyes on the lens */
const DARE = fc({ top: 0.24, brow: [-2, -6], asym: 24, mouth: "smirk", mS: 1.32, mDy: 2, blush: 0.32, tilt: -0.07 });
const INVITE = fc({ brow: [-12, -12], asym: 6, mouth: "grin", mS: 1.12, blush: 0.25, tilt: 0.05 });
const FOCUSF = fc({ look: "foot", lm: 0.85, top: 0.08, brow: [7, 2], mouth: "tongue", tilt: -0.03 });
const PROUD = fc({ top: 0.16, brow: [-12, -15], asym: 12, mouth: "grin", mS: 1.3, blush: 0.38, tilt: -0.05 });
const COOL = fc({ top: 0.3, brow: [-3, -6], asym: 15, mouth: "smirk", mS: 1.18, blush: 0.15 });
const CONC_H = fc({ look: "hand", lm: 0.8, brow: [10, 3], mouth: "tongue", top: 0.06 });
const CONC_F = fc({ look: "foot", lm: 0.85, brow: [11, 4], mouth: "tongue", top: 0.06 });
const WORRY_F = fc({ look: "foot", lm: 0.9, brow: [-8, 7], mouth: "wobble", bulge: 0.15 });
const WORRY_H = fc({ look: "hand", lm: 0.85, brow: [-8, 7], mouth: "wobble", bulge: 0.15 });
const ALARM_F = fc({ look: "foot", lm: 0.95, brow: [-13, 2], mouth: "tight", bulge: 0.35 });
const TAKE = fc({ look: "foot", lm: 1, ly: 0.1, brow: [-18, -20], mouth: "ooh", bulge: 0.55, nos: 0.3 });
/** THE SIDE-EYE OF BETRAYAL */
const MEME = fc({ look: "foot", lm: 0.75, lx: -0.4, ly: 0.05, top: 0.62, bot: 0.18, brow: [25, 23], asym: 19, mouth: "pucker", mS: 1.2, mDx: -27, mDy: 3, blush: 0.12, nos: 0.3, tilt: -0.05 });
const GRAB = fc({ look: "ring", lm: 0.8, brow: [7, 1], mouth: "tight", tilt: 0.06 });
const YANK = fc({ look: "ring", lm: 0.7, top: 0.45, bot: 0.3, brow: [12, 4], mouth: "gritted", tilt: 0.07, cheeks: 0.3 });
const SQUINT = fc({ top: 0.78, bot: 0.45, brow: [8, -2], mouth: "grin", mS: 1.05, blush: 0.3, tilt: 0.09 });
const SLY = fc({ top: 0.26, brow: [-2, -6], asym: 20, mouth: "smirk", mS: 1.25, blush: 0.25, tilt: -0.06 });
const BRACE = fc({ look: "hand", lm: 0.8, brow: [8, 3], mouth: "tight" });
const DRAW_H = fc({ look: "hand", lm: 0.8, brow: [2, -2], mouth: "smile", mS: 1.05 });
const DRAW_F = fc({ look: "foot", lm: 0.85, brow: [2, -2], mouth: "smile", mS: 1.05 });
const EASY = fc({ shut: 1, brow: [-15, -15], mouth: "grin", mS: 1.48, blush: 0.6, tilt: -0.04, mDy: 2 });
const SMUG = fc({ top: 0.3, brow: [-6, -9], asym: 15, mouth: "smirk", mS: 1.22, blush: 0.22, tilt: -0.06 });
const GLANCE_F = fc({ look: "foot", lm: 0.8, top: 0.28, brow: [-6, -9], asym: 15, mouth: "smirk", mS: 1.22, blush: 0.22, tilt: -0.04 });
const BEAM = fc({ top: 0.1, brow: [-10, -12], asym: 8, mouth: "grin", mS: 1.32, blush: 0.32, tilt: -0.03 });
/** [arrival frame, face, transition frames (default 6)] */
type FK = [number, Face, number?];
const TRACKS: Record<number, FK[]> = {
  1: [[0, DARE], [50, INVITE, 6], [70, FOCUSF, 8], [134, PROUD, 5], [164, COOL, 8], [209, CONC_H, 6], [226, CONC_F, 4], [232, CONC_H, 4], [242, CONC_F, 4],
    [250, WORRY_H, 5], [258, WORRY_F, 4], [266, WORRY_H, 4], [272, ALARM_F, 4], [294, TAKE, 3], [306, MEME, 7]],
  3: [[448, GRAB], [460, GRAB], [464, YANK, 3], [470, SQUINT, 5], [486, SLY, 6], [516, BRACE, 6], [530, DRAW_H, 5], [540, DRAW_F, 4], [548, DRAW_H, 4],
    [556, EASY, 3], [577, EASY], [585, SMUG, 8], [600, GLANCE_F, 4], [614, SMUG, 6]],
  4: [[662, BEAM], [722, BEAM], [742, DARE, 18]],
};
/** the face at frame f: [from, to, u] between the two keys around f (u eased; holds outside the transitions) */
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
/** apply the face to the head (the eyes aimed at their subjects: 2D directions from the head centre) */
const applyFace = (h: NbHeadS, s: RlBeanS, fa: { a: Face; b: Face; u: number }, aim: (q: Subj) => P2) => {
  const { a, b, u } = fa, L = (k: keyof Face) => lerp(a[k] as number, b[k] as number, u);
  const va = aim(a.look), vb = aim(b.look);
  const la: P2 = [va[0] * a.lm + a.lx, va[1] * a.lm + a.ly], lb: P2 = [vb[0] * b.lm + b.lx, vb[1] * b.lm + b.ly];
  h.look = [lerp(la[0], lb[0], u), lerp(la[1], lb[1], u)];
  h.top = L("top"); h.bot = L("bot"); h.brow = [lerp(a.brow[0], b.brow[0], u), lerp(a.brow[1], b.brow[1], u)]; h.browAsym = L("asym");
  h.mouthS = L("mS"); h.mouthDx = L("mDx"); h.mouthDy = L("mDy"); h.blush = L("blush"); h.nosR = h.nosL = L("nos"); h.shut = L("shut"); h.bulge = L("bulge"); h.cheeks = L("cheeks");
  if (a.mouth === b.mouth || u < 0.01) { h.mouth = a.mouth; h.mouthB = undefined; }
  else if (u > 0.99) { h.mouth = b.mouth; h.mouthB = undefined; }
  else { h.mouth = a.mouth; h.mouthB = b.mouth; h.mouthK = u; }
  s.headTilt = L("tilt");
};

// ======================================================================================================================
// THE ARMS (wrist targets re-solved at fixed lengths; every path runs out at his SIDES)
// ======================================================================================================================
type T3 = [number, number, number];
const J3 = (J: Proj, X: V3): T3 => J.w3(X) as T3;
/** the GRIP on the seat's side edge (his side sd: -1 right / +1 left), card-local 3D units */
const gripPt = (J: Proj, id: number, t: number, sd: -1 | 1): T3 => J3(J, sd < 0 ? chairAt(id, t).gripR : chairAt(id, t).gripL);
const seatArm = (J: Proj, S: P2, sd: -1 | 1, id: number, t: number): ArmX => {
  const g = gripPt(J, id, t, sd);
  return armOnto(J, S, [g[0], g[1]], g[2], [0, -PALM_C], sd * 0.2, handP("grip", sd, false), [sd, 0.3, -0.4]);
};
/** a CONTACT point travelling A -> B on a smooth curve bowing OUT at his side (shoulder S, side sd): never across his body */
const viaSide = (S: P2, sd: -1 | 1, A: T3, B: T3, u: number, out = 0.3): T3 => {
  const v = sm(u);
  if (v <= 0) return A;
  if (v >= 1) return B;
  const w: T3 = [S[0] + sd * out * UM, lerp(A[1], B[1], 0.5) + 0.06 * UM, 0.1 * UM];
  const ctl: T3 = [2 * w[0] - 0.5 * (A[0] + B[0]), 2 * w[1] - 0.5 * (A[1] + B[1]), 2 * w[2] - 0.5 * (A[2] + B[2])];
  // the waypoint only ever pushes OUTWARD (never pulls a side path in toward his centre)
  if (sd * (ctl[0] - 0.5 * (A[0] + B[0])) < 0) ctl[0] = 0.5 * (A[0] + B[0]);
  return [0, 1, 2].map((i) => (1 - v) * (1 - v) * A[i] + 2 * (1 - v) * v * ctl[i] + v * v * B[i]) as T3;
};
/** (QA fix A2) THE DRAWING hand's pose: a clear INDEX POINT seen from the PALM side: the index straight out, the THUMB out ALONG the index's
 *  side (visible as its own digit, never a bar across the knuckles), the middle / ring / little curled HARD into the palm. side +1 mirrors
 *  it (the left hand: the thumb + index on the same edge, as on the right) */
const pointH = (sd: -1 | 1): HandP => {
  const H = handP("point", sd, true);
  return { ...H, fi: [[-0.05, 0, 0.02, 0.01], [0.03, 1.6, 1.85, 1.0], [0.07, 1.62, 1.85, 1.0], [0.13, 1.58, 1.8, 0.95]], thM: [-22, -16, -3], thT: [-27.5, -31, -4] };
};
const wrapA = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
/** THE DRAWING hand (side sd): the INDEX fingertip ON the world point P; up 0..1 rises from the seat grip OUT + UP his side; the contact point
 *  blends palm centre -> index tip and the hand blends grip -> point per joint (the index leads).
 *  (QA fix A2 / B6 / B7) the hand angle follows the STROKE: the index lies along the trail's tangent (softly, never more than ~65 deg off
 *  the shoulder -> fingertip line: a wrist can't spin 360), and it is kept OUT of the vertical (always angled outward, never straight up) */
const drawArm = (J: Proj, S: P2, sd: -1 | 1, id: number, t: number, P: V3, up: number, loops: number): ArmX => {
  const u = cl01(up), v = sm(u), Pc = J3(J, P), G = gripPt(J, id, t, sd), T = viaSide(S, sd, G, Pc, u, 0.32);
  // (QA fix A1) on the way back down (shot 1 from 298) the hand closes to the grip FIRST, while still up: never a lone finger in the push-in
  const back = id === 1 ? cl01((t * FPS - 298) / 5) : 0;
  // the index opens only in the upper part of the rise (out at his side, never a raised finger down by his hip)
  const kH = sm(cl01((u - 0.3) / 0.55)) * (1 - sm(back)), H = mixHand(handP("grip", sd, false), pointH(sd), kH);
  // the stroke tangent on the card (before the stem starts: the stem's first tangent)
  const s0 = id === 1 ? 221 : 527, fc = Math.max(t * FPS, s0 + 0.6);
  const a2 = J.pr(J3(J, sixAt(id, (fc - 0.5) / FPS).tip)), b2 = J.pr(J3(J, sixAt(id, (fc + 0.5) / FPS).tip)), p2 = J.pr(Pc);
  const ta = Math.atan2(b2[0] - a2[0], -(b2[1] - a2[1])), sa = Math.atan2(p2[0] - S[0], -(p2[1] - S[1]));
  const phi = Math.max(0.55, Math.min(Math.PI - 0.3, sd * (sa + 1.15 * Math.sin(wrapA(ta - sa)))));
  // ... and once the index shows it is angled OUTWARD (>= 0.75 rad off vertical), never up
  const ha = sd * Math.max(lerp(0.2, phi, v), 0.2 + 0.55 * sm(cl01(kH * 2)));
  void loops;
  const tip = tnTip(H, 1), q: P2 = [lerp(0, tip[0], kH), lerp(-PALM_C, tip[1], kH)];
  const pole: [number, number, number] = [sd, lerp(0.3, 0.75, v), lerp(-0.4, 0.05, v)];
  return safeTurn(armOnto(J, S, [T[0], T[1]], T[2], q, ha, H, pole), 1, true);
};
/** THE PRESENTING palm (his RIGHT): open, palm up, out beside his right knee toward the foot */
const presentArm = (J: Proj, S: P2, pump: number): ArmX =>
  arm3(J, S, [S[0] - 0.27 * UM, S[1] + (0.3 - 0.015 * pump) * UM, 0.25 * UM], [-1, 0.5, -0.3], { ...handP("open", -1, true), pt: 0.55 }, { ha: -1.9 + 0.05 * pump });
/** "YOUR TURN": the right open palm turned to the lens at chest height, out at his side */
const turnArm = (J: Proj, S: P2, nod: number): ArmX =>
  arm3(J, S, [S[0] - 0.17 * UM, S[1] + (0.12 + 0.02 * nod) * UM, 0.2 * UM], [-1, 0.7, -0.3], { ...handP("open", -1, true), pt: 0.45 }, { ha: -0.85 });

// ---------------- BEAN's PLAN per shot ----------------
/** BEAN's body card (scooted forward on the seat) turned to face the camera's VIEW direction */
const bodyCard = (id: number, t: number, f: number): Card => {
  const O0 = beanAt(id, t), O: V3 = [O0[0], O0[1], O0[2] + SCOOT], Fw = camOf(id, f).F;
  return { O, S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 };
};
/** the DRAWN card: the same card moved forward to the plane through BEAN_L + CARD_FRONT (an exact homothety about the lens) */
const drawCard = (K: Card, C: V3, id: number, t: number): Card => {
  const O0 = beanAt(id, t), P: V3 = [O0[0], O0[1], O0[2] + CARD_FRONT], n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)];
  const dP = n[0] * (C[0] - P[0]) + n[2] * (C[2] - P[2]), dz = cardDist(K, C) - dP;
  return dz > 0.001 ? nearer(K, C, dz) : K;
};
type Plan = { K: Card; J: Proj; s: RlBeanS; bb: BB; hc: P2; tilt: number; signC?: P2; key: unknown[]; lapBB?: BB };
const SIGN_K = 0.6, SIGN_GX = 0.27, SIGN_GY = 1.12, SIGN_DX = 0.02, SIGN_DY = 0.47;
const NO_LEG: LegS = { H: [300, 700], K: [300, 700], A: [300, 700], foot: { kind: "none" } };
const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = t * FPS, fi = F(t), Ft = footAt(id, t), S6 = sixAt(id, t);
  const K0 = bodyCard(id, t, fi), J = projector(K0, C), K = drawCard(K0, C, id, t);
  // ---- the body: the seat bounce (EASY), the breath, a small counter-lean away from the raised foot ----
  const Hk = hookAt(id, t), E = endAt(id, t), Tn = turnAt(id, t);
  const bnc = id === 3 ? 0.035 * bump(f, 553, 14) - 0.008 * bump(f, 566, 8) : 0;
  const pump = id === 1 ? Hk.pump : id === 4 ? E.pump : 0;
  const pelvis: P2 = [300, 975 - (SEAT_HIP_Y + bnc + 0.004 * pump) * UM];
  let lean = 0.035 * cl01(Ft.lift);
  if (id === 3) lean += 0.07 * sm(Tn.reach) * (1 - sm(Tn.release)) + 0.02 * Tn.yank * (1 - Tn.release);
  const B = bodyPts(pelvis, lean);
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  const legR = legR3(id, t, bnc), legL = legL3(id, t, bnc);
  const s: RlBeanS = {
    light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR: NO_LEG, legL: NO_LEG,
    armR: seatArm(J, B.shR, -1, id, t), armL: seatArm(J, B.shL, 1, id, t), layerR: "front", layerL: "front", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso,
    seat: true, legsOff: true, mid: { kind: "draw", draw: drawLap(J, legR, legL) },
  };
  let signC: P2 | undefined;
  const extra: P2[] = [...legPts(J, legR), ...legPts(J, legL)];
  if (id === 1) {
    // the RIGHT arm: present (0-56) -> your turn (46-62) -> seat grip (62-74) -> THE SIX (203+)
    const nod = bump(f, 51, 10);
    let aR: ArmX;
    if (f < 62) aR = mixArmS(presentArm(J, B.shR, Hk.pump), turnArm(J, B.shR, nod), 1 - Hk.present);
    else aR = mixArmS(turnArm(J, B.shR, 0), seatArm(J, B.shR, -1, id, t), ramp(f, 62, 12));
    aR = safeTurn(aR, 1);
    if (S6.up > 0.0005) aR = drawArm(J, B.shR, -1, id, t, S6.tip, S6.up, S6.loops);
    s.armR = aR;
  } else if (id === 3) {
    // the LEFT arm: seat -> the blind's ring (448-460, grips 456) -> YANK (463-466) -> lets go + back OUT through his side (466-482) -> THE SIX
    const G = gripPt(J, id, t, 1), ringNow = J3(J, blindAt(id, t).ring), ringRel = J3(J, blindAt(id, 466 / FPS).ring);
    let aL: ArmX;
    if (f < 466) {
      const T = viaSide(B.shL, 1, G, ringNow, Tn.reach, 0.34), open = keys(f, [[448, 0], [453, 0.85], [456, 0.85], [460, 0]])[0];
      const H = mixHand(handP("grip", 1, false), { ...handP("rest", 1, false), tw: 0.2 }, open);
      aL = armOnto(J, B.shL, [T[0], T[1]], T[2], [0, -PALM_C], lerpAng(0.2, 0.55, sm(Tn.reach)), H, [1, 0.75, -0.25]);
    } else {
      const u = sm((f - 466) / 16), T = viaSide(B.shL, 1, ringRel, G, u, 0.34), open = keys(f, [[466, 0], [469, 1], [477, 1], [482, 0]])[0]; // (QA fix C18) the full open hand (never a half-curled paw)
      const H = mixHand(handP("grip", 1, false), { ...handP("open", 1, false), tw: 0.25 }, open);
      aL = armOnto(J, B.shL, [T[0], T[1]], T[2], [0, -PALM_C], lerpAng(0.55, 0.2, u), H, [1, 0.75, -0.25]);
    }
    aL = safeTurn(aL, 1);
    if (S6.up > 0.0005) aL = drawArm(J, B.shL, 1, id, t, S6.tip, S6.up, S6.loops);
    s.armL = aL;
  } else if (id === 4) {
    const host = sm(E.host);
    // the LEFT arm: THE FOLLOW sign high beside his head (screen-right) -> after the poof down OUT through his side to the seat grip
    const up = sm((f - 662) / 8), G = gripPt(J, id, t, 1);
    const Sg: T3 = [300 + SIGN_GX * UM, 975 - SIGN_GY * UM, 0.1 * UM];
    const T = host > 0.0005 ? viaSide(B.shL, 1, Sg, G, host, 0.36) : viaSide(B.shL, 1, G, Sg, up, 0.36);
    const gUp = armOnto(J, B.shL, [T[0], T[1]], T[2], [0, -PALM_C], lerpAng(0.04, 0.2, host), handP("grip", 1, false), [1, 0.5, -0.4]);
    s.armL = safeTurn(gUp, 1);
    // the RIGHT arm: seat grip -> (THE LOOP) out to the presenting palm (re-solved targets: always out at his side)
    s.armR = safeTurn(mixArmS(seatArm(J, B.shR, -1, id, t), presentArm(J, B.shR, E.pump), host), 1);
    // (QA fix C17) THE POOF: the whole sign shrinks uniformly to nothing in ~4 frames (718-722), inside the puffs (never erased from one side)
    const k = Math.min(1, E.sign) * (1 - sm(cl01((f - 718) / 3.5)));
    if (f < 724 && E.sign > 0.001) {
      const Wp = palmOf(gUp), c: P2 = [Wp[0] + SIGN_DX * UM, Wp[1] - SIGN_DY * UM];
      const kr = Math.min(1, E.sign);
      s.preL = { kind: "draw", draw: (p) => smallSign(p, c, Wp, kr, k) };
      signC = [lerp(Wp[0], c[0], kr), lerp(Wp[1], c[1], kr)];
      extra.push([c[0] + 0.3 * UM, c[1] - 0.15 * UM], [c[0] - 0.3 * UM, c[1] + 0.15 * UM]);
    }
  }
  // ---- the face ----
  const hc0: P2 = [B.head[0], B.head[1]];
  const aim = (q: Subj): P2 => {
    let X: V3 | null = null;
    if (q === "foot") X = Ft.tip;
    else if (q === "hand") X = S6.tip;
    else if (q === "ring") X = blindAt(id, t).ring;
    if (!X) return [0, 0];
    const T = J.pr(J.w3(X)), dx = T[0] - hc0[0], dy = T[1] - hc0[1], dl = Math.hypot(dx, dy) || 1;
    return [dx / dl, dy / dl];
  };
  applyFace(h, s, faceAt(id, f), aim);
  // additive envelopes: the breath, the brow bounce on "this", the nods, the cool head-bob, the quiver, the wink
  let headDy = 0;
  if (id === 1) {
    const M = memeAt(id, t);
    headDy += 0.006 * UM * Hk.pump + 0.022 * UM * bump(f, 51, 10) + 0.02 * UM * bump(f, 134, 9) - 0.012 * UM * bump(f, 293, 5);
    const fl = bump(f, 24, 10);
    h.browAsym += 12 * fl; h.brow = [h.brow[0] - 6 * fl, h.brow[1] - 6 * fl];
    s.headTilt += 0.035 * Hk.cool * cycSin(f, 1, 0.1);
    if (M.quiver !== 0) { h.mouthDy = (h.mouthDy ?? 0) + 1.8 * M.quiver; h.mouthDx = (h.mouthDx ?? 0) + 1.2 * M.quiver; }
  } else if (id === 3) {
    headDy += -0.5 * bnc * UM;
  } else if (id === 4) {
    headDy += 0.006 * UM * E.pump;
    if (E.wink > 0.02) h.wink = Math.min(1, 1.4 * Math.sin(Math.PI * cl01((f - 699) / 14)));
    h.mouthS = (h.mouthS ?? 1) + 0.12 * bump(f, 699, 14);
  }
  s.headDy = headDy;
  const key = [lapKey(J, legR, legL), Math.round(S6.up * 40), Math.round(S6.loops * 60)];
  return { ...finish(K, J, s, key, extra, { signC }), lapBB: bbOf(extra, 0.12 * UM) };
};
const finish = (K: Card, J: Proj, st: RlBeanS, key: unknown[], extra: P2[] = [], o: { signC?: P2 } = {}): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const pts: P2[] = [hc, [hc[0], hc[1] - 0.44 * UM], [hc[0] - 0.36 * UM, hc[1]], [hc[0] + 0.36 * UM, hc[1] + 0.2 * UM], [300, 990], ...extra];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] + 0.18 * UM, A.W[1]], [A.W[0] - 0.18 * UM, A.W[1]], [A.W[0], A.W[1] - 0.2 * UM], [A.W[0], A.W[1] + 0.12 * UM]);
  return { K, J, s: st, bb: bbOf(pts, 0.14 * UM), hc, tilt: st.headTilt, key, ...o };
};
/** THE FOLLOW SIGN (4): the board beside + ABOVE his head (screen-right), the pole held high in his LEFT fist */
const smallSign = (p: Pen, c: P2, grip: P2, k: number, ks = k) => {
  const g = p.g;
  if (k < 0.02 || ks < 0.02) return;
  // k = the rise (the board travels up the pole), ks = the board's size (THE POOF shrinks it in place, the pole thins away with it)
  const top: P2 = [lerp(grip[0], c[0], k), lerp(grip[1], c[1], k)], pw = Math.min(1, ks * 1.5);
  g.lineCap = "butt"; p.stroke([top, [grip[0], grip[1] + 0.02 * UM]], (0.022 * UM + 9) * pw, "#241726"); p.stroke([top, [grip[0], grip[1] + 0.02 * UM]], 0.022 * UM * pw, "#c8925a"); g.lineCap = "round";
  const kk = SIGN_K * Math.min(k, ks), px = c[0] + SIGN_POLE_X;
  g.save(); g.translate(top[0], top[1]); g.scale(kk, kk); g.translate(-c[0], -c[1]);
  followSignRl(p, c, [px, c[1]], 1);
  g.restore();
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 3 || id === 4;
const planAt = (id: number, t: number) => beanPlan(id, t, camOf(id, F(t)).C, -2.3);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return sxCharHead(id, t, who);
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.2, 0);
  const P = planAt(id, t);
  return unitW(P.K, P.hc);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.17, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, NOSE_Y]));
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.24, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, -0.15 * B_A]));
};
/** (fx) a head-local point (head units: B_A = the radius; x screen-right, y down) of BEAN -> world (on his drawn card) */
export const headPtAt = (id: number, t: number, v: P2): V3 => {
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, v));
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return unitW(P.K, palmOf(A));
};
/** (fx) the drawn size of 1 m of BEAN (his card sits nearer the lens than his body: fx near him scale by this) */
export const beanK = (id: number, t: number): number => (beanShot(id) ? planAt(id, t).K.S / BEAN_SC : 1);
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = ((0.22 * beanK(id, t)) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held FOLLOW sign board centre (world, 4); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 4) return null;
  const P = planAt(id, t);
  return P.signC ? unitW(P.K, P.signC) : null;
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), mid: 0, preL: s.preL ? 1 : 0, legR: 0, legL: 0, x: Pl.key };
    windowed(out.places, B, `beanB|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => rlBean(p, s), { shadow: true });
    // THE LAP CARD: the legs again on a card nearer the lens (an exact homothety: identical on screen) so the chair's front corners are
    // clearly BEHIND them (the world ink pass never draws the seat edge across a thigh); the front-layer arms are cut out of it, so the
    // hands gripping the seat still read in front of the legs exactly as on the body card
    const ny = Pl.K.yaw, dz = 0.22 * Math.abs(Math.cos(ny)) + 0.23 * Math.abs(Math.sin(ny)) + 0.1 - CARD_FRONT * Math.abs(Math.cos(ny));
    if (dz > 0.005 && Pl.lapBB && s.mid && s.mid.kind === "draw") {
      const lap = s.mid.draw, KL = nearer(Pl.K, C, dz);
      windowed(out.places, B, `beanLap|${id}|${fkey(st)}`, KL, Pl.lapBB, (p: Pen) => {
        lap(p);
        const g = p.g; g.save(); g.globalCompositeOperation = "destination-out";
        for (const [A, L] of [[s.armR, s.layerR], [s.armL, s.layerL]] as const) if (L !== "back") rlArm(p, A);
        g.restore();
      });
    }
    const O = beanAt(id, t);
    blob(out, O[0], O[1], O[2] + 0.12, 1, 0.75);
  }
  sxChars(out, B, id, t, C);
  return out;
};
