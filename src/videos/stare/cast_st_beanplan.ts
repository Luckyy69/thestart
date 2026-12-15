// OWNER: agent c (cast). BEAN's PLAN for "Someone Staring" (shots 1 + 5): every pose of his card as a pure function of (id, t), keyed off
// story.ts (stareAt, hookAt, memeAt, endAt). The drawing is cast_st_bean.ts. THE HAND LAW: both hands GRIP the mug at CHEST height (elbows down
// to the table edge); the only hand move is his LEFT hand mug -> FOLLOW pole -> mug, travelling SIDEWAYS at chest height (mixUpZ: a wrist path
// that never dips); the mug never rises above his chin; arms never cross his face.
//   SHOT 1: FRAME 0 = frozen stiff mid-sip (shoulders hunched, the mug just under his chin, head square, EYES SLID hard screen-left, knotted
//     brows, a tight mouth), breathing + a tiny mug tremble (loop-safe); 24 the prickle (a hitch, the hair bristles); 66 THE ZAP (a jolt, the
//     hair stands up, eyes POP round, the mug rattles), 80-96 frozen again, the eyes creep back left.
//   SHOT 5: 570 frozen; THE SPIN 572-586 (anticipation 572-575: a squash + a counter-turn screen-right; the whip 575-581: the torso squashes +
//     stretches, the head yaws past 3/4 toward the statue (screen-left), ghost smears on the trailing side; 581-586 the settle with an
//     overshoot), 588 the reveal (eyes pop), THE STARE-DOWN 590-640 (slit lids, the NEAR brow sky-high, the far one crushed down, cheeks puffed,
//     the mouth a flat pressed line, leaning in toward the statue), 634-646 back to the lens, FOLLOW 643 + the proud grin, the POOF, the left
//     hand back on the mug, the mug rises + the stare returns = FRAME 0 (THE LOOP).
import { V3, FPS, BEAN_CARD_Z, CUP_D, hookAt, memeAt, endAt, stareAt, beanSeatAt, cycSin } from "./story";
import { Card, nearer, cardDist } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, Mouth } from "./cast_nb";
import { UM, handP, PALM_C, solveArm, V3u, mix3u, mixHand, BEAN_SC } from "./cast_rl_limb";
import { bodyPts, HEAD_R_U, rotP } from "./cast_rl_bean";
import { F, sm, camOf, projector, Proj, ArmX, rotH, lerpAng, bbOf, BB } from "./cast_tn_kit";
import { StBeanS, signCentre, SIGN_W, SIGN_H, MUG_W, MUG_H } from "./cast_st_bean";
import { seatLegs3, projLeg, legPts2, legKey, armPts } from "./cast_st_kit";

export const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
/** his hip JOINT height (m): the seat top (the head lands at BEAN_HEAD_SIT) */
export const HIP_J = 0.455;

// ======================================================================================================================
// THE CARD (seated behind the café table; the body card faces the camera; the DRAWN card sits on the BEAN_CARD_Z plane, behind the table top)
// ======================================================================================================================
const bodyCard = (id: number, t: number, f: number): Card => {
  const S = beanSeatAt(id, t), Fw = camOf(id, f).F;
  return { O: [S[0], 0, S[2]], S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 };
};
const drawCard = (K: Card, C: V3): Card => {
  const n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)], P: V3 = [K.O[0], 0, BEAN_CARD_Z];
  const dP = n[0] * (C[0] - P[0]) + n[2] * (C[2] - P[2]), dz = cardDist(K, C) - dP;
  return dz > 0.001 ? nearer(K, C, dz) : K;
};

// ======================================================================================================================
// ARMS WITH A 3D SHOULDER (the turned torso: the far shoulder goes back) + their blends
// ======================================================================================================================
export type ArmZ = ArmX & { S3: V3u };
export const arm3z = (J: Proj, S3: V3u, Wt: V3u, pole: V3u, H: ArmX["H"], ha: number): ArmZ => {
  const [E, W] = solveArm(S3, Wt, pole), pS = J.pr(S3), pE = J.pr(E), pW = J.pr(W);
  return { S: [pS[0], pS[1], S3[2]], E: [pE[0], pE[1], E[2]], W: [pW[0], pW[1], W[2]], H, ha, hk: J.k(W[2]), W3: Wt, pole, J, S3 };
};
/** an arm whose PALM centre lands exactly on the card-local 3D point P3 (hand angle ha) */
export const ontoZ = (J: Proj, S3: V3u, P3: V3u, ha: number, H: ArmX["H"], pole: V3u): ArmZ => {
  const hk = J.k(P3[2]), r = rotH([0, -PALM_C], ha), P = J.pr(P3), W2: P2 = [P[0] - hk * r[0], P[1] - hk * r[1]];
  return arm3z(J, S3, J.un(W2, P3[2]), pole, H, ha);
};
/** blend two arms along a wrist path that never dips (control point at the HIGHER pose + a lift, the front-most z): every transition
 *  travels at chest height or above; the hand blends per joint, ha on the shortest path */
export const mixUpZ = (J: Proj, a: ArmZ, b: ArmZ, u: number, lift = 0.03): ArmZ => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const A = a.W3!, Bw = b.W3!, ctl: V3u = [0.5 * (A[0] + Bw[0]), Math.min(A[1], Bw[1]) - lift * UM, Math.max(A[2], Bw[2]) + 0.03 * UM];
  const W = [0, 1, 2].map((i) => (1 - u) * (1 - u) * A[i] + 2 * (1 - u) * u * ctl[i] + u * u * Bw[i]) as V3u;
  return arm3z(J, mix3u(a.S3, b.S3, u), W, mix3u(a.pole!, b.pole!, u), mixHand(a.H, b.H, u), lerpAng(a.ha ?? 0, b.ha ?? 0, u));
};

// ======================================================================================================================
// THE FACES (nb head parameters)
// ======================================================================================================================
type Fc = { top: number; bot: number; brow: [number, number]; asym: number; mouth: Mouth; bulge: number; cheeks: number; blush: number; hairUp: number; lx: number; lk: number };
const FB: Fc = { top: 0, bot: 0, brow: [0, 0], asym: 0, mouth: "smile", bulge: 0, cheeks: 0, blush: 0.1, hairUp: 0, lx: 0, lk: 0 };
const fc = (o: Partial<Fc>): Fc => ({ ...FB, ...o });
/** FRAME 0 (== 732): FROZEN suspicion: lids a touch narrowed, knotted brows, a tight small mouth (the eyes slide via stareAt.slide) */
const FROZEN = fc({ top: 0.16, bot: 0.08, brow: [11, -6], asym: -3, mouth: "tight", blush: 0.14 });
/** THE ZAP: eyes POP round, brows shot up, a small round "o", the hair on end */
const POP = fc({ brow: [-26, -22], mouth: "ooh", bulge: 0.62, hairUp: 1, blush: 0.2 });
/** THE SPIN: determined, eyes wide, brows down hard */
const SPIN = fc({ top: 0.02, brow: [16, 0], mouth: "tight", bulge: 0.22, blush: 0.2 });
/** 588 THE REVEAL: eyes pop at the statue */
const REVEAL = fc({ brow: [-22, -18], mouth: "ooh", bulge: 0.55, blush: 0.2 });
/** THE STARE-DOWN: SLITS (both lids in to a sliver of pupil), the NEAR (screen-right) brow sky-high, the far one crushed, puffed cheeks, a flat
 *  pressed mouth line, eyes locked on the statue (screen-left) */
const STARE_DOWN = fc({ top: 0.5, bot: 0.3, brow: [16, 4], asym: -18, mouth: "flat", cheeks: 0.42, blush: 0.32, lx: -0.55, lk: 1 });
const PROUD = fc({ top: 0.04, brow: [-14, -17], mouth: "grin", blush: 0.45 });
const CALM = fc({ top: 0.1, brow: [-4, -4], mouth: "smile", blush: 0.18 });
const mixFc = (a: Fc, b: Fc, u: number): Fc => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const L = (k: keyof Fc) => lerp(a[k] as number, b[k] as number, u);
  return { top: L("top"), bot: L("bot"), brow: [lerp(a.brow[0], b.brow[0], u), lerp(a.brow[1], b.brow[1], u)], asym: L("asym"), mouth: u < 0.5 ? a.mouth : b.mouth, bulge: L("bulge"),
    cheeks: L("cheeks"), blush: L("blush"), hairUp: L("hairUp"), lx: L("lx"), lk: L("lk") };
};

// ======================================================================================================================
// BEAN's PLAN
// ======================================================================================================================
export type BeanPlan = { K: Card; J: Proj; s: StBeanS; bb: BB; hc: P2; tilt: number; signC?: P2; mug3: V3u; neck: P2; top: P2; key: unknown[] };
/** the body yaw (rad, relative to the lens; - = his front turns SCREEN-LEFT toward the statue) + the head yaw + the squash / stretch of THE SPIN */
const spinOf = (f: number, back: number) => {
  // anticipation 572-575 (a small counter-turn screen-right + a squash), the whip 575-581 (past 3/4), the settle 581-588 (overshoot back)
  const body = k1(f, [[572, 0], [575, 0.12], [580, -0.82], [584, -0.56], [588, -0.62]]) * (1 - back);
  const head = k1(f, [[572, 0], [575, 0.16], [580, -1.22], [584, -0.86], [588, -0.95]]) * (1 - back);
  const sq = f >= 572 && f < 590 ? k1(f, [[572, 0], [575, 1], [577, -1], [581, -0.6], [584, 0.35], [588, 0]]) : 0;   // + squash, - stretch
  const whip = f >= 575 && f < 584 ? Math.sin(Math.PI * cl01((f - 575) / 8)) : 0;
  return { body, head, sq, whip };
};
export const beanPlan = (id: number, t: number, C: V3, lt: number): BeanPlan => {
  const f = t * FPS, fi = F(t);
  const K0 = bodyCard(id, t, fi), J = projector(K0, C), K = drawCard(K0, C);
  const St = stareAt(t), Hk = hookAt(id, t), Me = memeAt(id, t), E = endAt(id, t);
  const br = cycSin(f);
  // ---- the stiffness, the jolt, THE SPIN ----
  const freeze = id === 1 ? 1 : Math.max(1 - k1(f, [[638, 0], [648, 1]]), E.stare);
  const jolt = id === 1 ? Hk.jolt : 0;
  const Sp = id === 5 ? spinOf(f, Me.back) : { body: 0, head: 0, sq: 0, whip: 0 };
  const phi = Sp.body, lean = id === 5 ? -0.075 * Me.lean + 0.03 * Sp.body * Sp.whip : 0.004 * br * 0;
  const hop = 0.012 * jolt - 0.012 * Math.max(0, Sp.sq) + 0.01 * Math.max(0, -Sp.sq);
  const pelvis: P2 = [300, 975 - (HIP_J + hop) * UM];
  const B0 = bodyPts(pelvis, 0), B = bodyPts(pelvis, lean);
  const lift = (0.016 * freeze + 0.008 * jolt) * UM;
  const headDy = 0.004 * UM * br - 0.016 * UM * jolt + 0.012 * UM * Math.max(0, Sp.sq) - 0.012 * UM * Math.max(0, -Sp.sq) + 0.008 * UM * freeze;
  const headDx = 0.022 * UM * Math.sin(Sp.head) - 0.06 * UM * Me.lean;
  // ---- 3D: card-local units about the torso axis (x 300, z 0), turned by phi, then the lean (2D about the pelvis) ----
  const rot = (v: V3u): V3u => {
    const x = v[0] - 300, z = v[2], c = Math.cos(phi), s = Math.sin(phi);
    const q = rotP([300 + x * c + z * s, v[1]], pelvis, lean);
    return [q[0], q[1], -x * s + z * c];
  };
  const shR = rot([B0.shR[0], B0.shR[1] - lift, 0]), shL = rot([B0.shL[0], B0.shL[1] - lift, 0]);
  // ---- THE MUG (sip 0 = resting at the chest, 1 = just under the chin; frame 0 = 0.7) ----
  const sip = id === 1 ? Hk.sip : Math.max(k1(f, [[570, 0.7], [575, 0.5], [640, 0.5], [648, 0.36], [702, 0.36]]), 0.36 + (0.7 - 0.36) * (E.sip / 0.7));
  const tremble = 0.0016 * UM * cycSin(f, 8, 0.25) * freeze;
  const rattle = id === 1 ? Hk.rattle : 0;
  const mugY = pelvis[1] - (0.795 + 0.135 * sip - HIP_J) * UM + tremble - 0.01 * UM * jolt;
  const mugL: V3u = [300 + 0.006 * UM * rattle, mugY, 0.21 * UM];
  const mug3 = rot(mugL);
  const half = MUG_W / 2 + 0.006 * UM;
  const gripR = rot([mugL[0] - half, mugL[1] + 0.016 * UM, mugL[2] + 0.005 * UM]), gripL = rot([mugL[0] + half, mugL[1] + 0.016 * UM, mugL[2] + 0.005 * UM]);
  // (QA fix A1) elbows OUT to the sides at lower-chest height (not down by the hips): short bent forearms run nearly level into the mug
  // (turned toward the statue in shot 5 the elbows tuck back down, so the near elbow never covers the plinth's "WRONG")
  const tuck = cl01(-phi / 0.5);
  const poleR: V3u = mix3u([-1, 0.55, 0.1], [-0.45, 1, 0.15], tuck), poleL: V3u = mix3u([1, 0.55, 0.1], [0.45, 1, 0.15], tuck);
  const tw = 0.06 * rattle;
  const mugR = ontoZ(J, shR, gripR, 1.38 + tw + 0.25 * phi, handP("grip", -1, false), poleR);
  const mugLft = ontoZ(J, shL, gripL, -1.38 + tw + 0.25 * phi, handP("grip", 1, false), poleL);
  let aR: ArmZ = mugR, aL: ArmZ = mugLft;
  // ---- FOLLOW: his LEFT fist out at his side at CHEST height (the board above-right of his head), the POOF, back to the mug ----
  let sign: StBeanS["sign"], signC: P2 | undefined;
  if (id === 5 && f >= 627) {
    const G3: V3u = rot([300 + 0.3 * UM, B0.shL[1] + 0.07 * UM, 0.1 * UM]);
    const pole = ontoZ(J, shL, G3, -0.05, handP("grip", 1, false), [0.9, 0.8, -0.3]);
    const up = k1(f, [[627, 0], [635, 1]]);   // (QA fix A3) the fist is at the pole spot before the sign grows (634-641)
    aL = mixUpZ(J, mugLft, pole, up, 0.03);
    if (f >= 698) aL = mixUpZ(J, pole, mugLft, E.settle, 0.03);
    const k = f < 634 || f >= 698 ? 0 : Math.min(1.06, E.sign) * (1 - sm(cl01((f - 690) / 7)));
    // (QA fix B11) the POOF (690-698) shrinks the whole sign about its BOARD centre (above-right of his head), never toward his face
    if (k > 0.001) { const P = J.pr(G3), pv = f >= 690 ? 1 : 0; sign = { grip: [P[0], P[1] + 0.004 * UM], k, pv }; signC = signCentre(sign.grip, pv ? 1 : k); }
  }
  // ---- the legs (3D, boots on the paving, under the table) ----
  const S = beanSeatAt(id, t), legs = seatLegs3([S[0], HIP_J, S[2] + 0.03], 0, 1, 0, { spread: 0.1, fwd: 0.27, kneeOut: 0.18, toeOut: 0.22 });
  const qR = projLeg(J, legs[0]), qL = projLeg(J, legs[1]);
  // ---- the face ----
  let Fx: Fc = FROZEN;
  if (id === 1) {
    Fx = mixFc(FROZEN, POP, Hk.wide);
    Fx = { ...Fx, hairUp: Math.max(Fx.hairUp, 0.55 * St.zap), bulge: Math.max(Fx.bulge, 0.22 * St.zap) };
  } else {
    Fx = mixFc(FROZEN, SPIN, k1(f, [[571, 0], [575, 1]]));
    Fx = mixFc(Fx, REVEAL, Math.max(k1(f, [[584, 0], [587, 1]]) * (1 - Me.meme), 0));
    Fx = mixFc(Fx, STARE_DOWN, Me.meme);
    Fx = mixFc(Fx, PROUD, E.grin);
    if (f >= 688) Fx = mixFc(Fx, CALM, k1(f, [[688, 0], [696, 1]]) * (1 - E.stare));
    if (f >= 700) Fx = mixFc(Fx, FROZEN, E.stare);
    if (Me.reveal > 0.05) Fx = { ...Fx, bulge: Math.max(Fx.bulge, 0.5 * Me.reveal), hairUp: Math.max(Fx.hairUp, 0.6 * Me.reveal) };
    if (St.zap > 0.05) Fx = { ...Fx, hairUp: Math.max(Fx.hairUp, 0.7 * St.zap) };
  }
  const h: NbHeadS = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  const knot = id === 1 ? 0.55 + 0.45 * St.level : 1;
  h.look = [lerp(0.95 * St.slide, Fx.lx, Fx.lk), lerp(-0.04, 0.02, Fx.lk)];
  h.top = Fx.top; h.bot = Fx.bot; h.brow = [Fx.brow[0] * knot, Fx.brow[1] * knot]; h.browAsym = Fx.asym; h.bulge = Fx.bulge;
  h.cheeks = Fx.cheeks; h.blush = Fx.blush; h.mouth = Fx.mouth; h.hairUp = Fx.hairUp;
  // a lazy blink while he grins (never in the frozen stare: he does NOT blink)
  if (id === 5 && f >= 664 && f < 670) h.top = Math.max(h.top, Math.sin(Math.PI * (f - 664) / 6));
  const tilt = 0.035 * jolt - 0.05 * Me.meme * Me.lean + 0.03 * Sp.whip * Math.sign(Sp.body || 1) + (id === 5 ? -0.03 * E.grin : 0);
  // ---- THE TURN drawing: torso squash toward the side + the squash / stretch of the whip; the smear ghosts on the trailing (screen-right) side ----
  const sx = Math.max(0.72, Math.cos(phi)) * (1 + 0.06 * Sp.sq), tx = 0.045 * UM * Math.sin(phi);
  const ghosts: [number, number][] | undefined = Sp.whip > 0.15 ? [[0.11 * UM * Sp.whip, 0.32 * Sp.whip], [0.21 * UM * Sp.whip, 0.16 * Sp.whip]] : undefined;
  const mugP = J.pr(mug3), mk = J.k(mug3[2]);
  const s: StBeanS = {
    light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, sx, tx, legR: qR, legL: qL, armR: aR, armL: aL,
    head: h, headYaw: Sp.head, headTilt: tilt, headDy, headDx,
    mug: { c: mugP, k: mk, rot: 0.07 * rattle + 0.6 * lean + 0.12 * phi * 0 }, sign, ghosts,
  };
  const hc: P2 = [B.head[0] + headDx, B.head[1] + headDy];
  const top: P2 = rotP([hc[0], hc[1] - 1.02 * HEAD_R_U], hc, tilt);
  const neck: P2 = [B.neck[0] - 0.075 * UM + 0.03 * UM * Math.sin(phi), B.neck[1] - 0.025 * UM];
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.95 * HEAD_R_U], [hc[0] - 1.5 * HEAD_R_U, hc[1]], [hc[0] + 1.5 * HEAD_R_U, hc[1] + 0.9 * HEAD_R_U], ...legPts2(qR), ...legPts2(qL), ...armPts([aR, aL]),
    [mugP[0] - MUG_W, mugP[1] - MUG_H], [mugP[0] + MUG_W, mugP[1] + MUG_H]];
  if (ghosts) pts.push([hc[0] + 0.21 * UM + 1.3 * HEAD_R_U, hc[1] - 1.2 * HEAD_R_U]);
  if (sign) { const c = signC!; pts.push([c[0] - (SIGN_W / 2 + 14) * sign.k, c[1] - (SIGN_H / 2 + 14) * sign.k], [c[0] + (SIGN_W / 2 + 14) * sign.k, c[1] + (SIGN_H / 2 + 14) * sign.k]); }
  return { K, J, s, bb: bbOf(pts, 0.1 * UM), hc, tilt, signC, mug3, neck, top, key: [legKey(qR), legKey(qL)] };
};

// ---------------- the plan cache + world helpers ----------------
const PLAN_CACHE = new Map<string, BeanPlan>();
export const beanShot = (id: number) => id === 1 || id === 5;
export const planAt = (id: number, t: number, C?: V3): BeanPlan => {
  const Cc = C ?? camOf(id, F(t)).C, k = `${id}|${t.toFixed(5)}|${Cc.map((v) => v.toFixed(4)).join(",")}`;
  let P = PLAN_CACHE.get(k);
  if (!P) { P = beanPlan(id, t, Cc, -2.3); if (PLAN_CACHE.size > 64) PLAN_CACHE.clear(); PLAN_CACHE.set(k, P); }
  return P;
};
/** BEAN's drawn HEAD TOP (world: the crown of his hair; shot 5: the guard's hatch sits here) */
export const beanTopAt = (id: number, t: number): V3 => { const P = planAt(id, t); return P.J.world([P.top[0], P.top[1], 0]); };
void CUP_D;
