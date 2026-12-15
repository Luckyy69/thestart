// OWNER: agent c (cast). BEAN's PLAN for "Song Chills" (shots 1 + 5, STANDING on the rooftop): every pose of his card as a pure function of
// (id, t), keyed off story.ts (chillAt, hookAt, memeAt, endAt). The drawing is cast_ch_bean.ts. THE HAND LAW: his LEFT hand CUPS the left ear
// cup beside his head (never over his face); his RIGHT forearm (the sleeve pushed up) is held LEVEL at CHEST height in front of him (palm up,
// the inside of the forearm to the lens: the goosebumps), short + bent; every move blends WRIST TARGETS on paths that never dip (mixUp) and the
// hands per joint; safeTurn wherever a twist passes edge-on. No hand ever below his chest line; arms never cross his face.
//   SHOT 1: FRAME 0 = the drop: eyes wide, a round "o", the hair in spikes (chillAt.spikes), shoulders a touch up, a shiver tremble (cyc);
//     14 the ZAP (a judder + a shoulder hitch); 63 he stares DOWN at his forearm, amazed; 87 the WOBBLE (a damped sway); 118 the POOF (a hop,
//     the spikes overshoot) + a delighted grin.
//   SHOT 5: 627 calm, listening (a head bob on the beat); 630-640 his eyes + head turn to Brainy (screen-left); THE SECONDHAND CRINGE 645-716
//     (his RIGHT eye squeezed shut, the other a tight squint, brows pinched UP, the clenched-teeth grimace with the corners DOWN, the shoulders
//     hunched, the lean + tilt AWAY from Brainy, BOTH flat palms up at chest level, palms out: "whoa, whoa"); back to the lens; FOLLOW 726 (the
//     pole in his LEFT fist at chest height, the board above-right of his head) + a proud grin; the POOF 768-776; the left hand back on the
//     ear cup 776-788; the right forearm rises 782-798; the anticipation (the wide eyes, the "o", the spikes) = FRAME 0 (THE LOOP).
import { V3, FPS, hookAt, memeAt, endAt, chillAt, beanSoles, cycSin, beatPh } from "./story";
import { Card } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, Mouth } from "./cast_nb";
import { UM, handP, PALM_C, BEAN_SC, HandP, palmOf } from "./cast_rl_limb";
import { bodyPts, HEAD_R_U, HEAD_K, PELVIS0, rotP } from "./cast_rl_bean";
import { B_A } from "./cast_bean";
import { F, sm, camOf, projector, Proj, ArmX, arm3, armOnto, bbOf, BB } from "./cast_tn_kit";
import { ChBeanS, signCentre, SIGN_W, SIGN_H } from "./cast_ch_bean";
import { standLeg2, legPts2, legKey, armPts, mixUp, safeT } from "./cast_ch_kit";

export const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
type T3 = [number, number, number];
/** a wrist target in figure metres off the shoulder S (dx right, dy DOWN, dz toward the lens) */
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
const hand = (n: "rest" | "flat" | "grip" | "open", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });

// ======================================================================================================================
// THE ARMS (card-local 3D units; S = the shoulder on the card)
// ======================================================================================================================
/** THE GOOSEBUMP FOREARM (his RIGHT): the elbow out + forward, the bare forearm LEVEL across in front of his chest, the palm UP to the lens */
const gooseArm = (J: Proj, S: P2, tr: number): ArmX =>
  arm3(J, S, Wm(S, 0.18, 0.1 + tr, 0.27), [-0.55, -0.1, 1], hand("rest", -1, true, { pt: 0.15 }), { ha: 1.42 });
/** the same forearm RESTING a little lower at his chest (relaxed; palm still up: no twist) */
const restArmR = (J: Proj, S: P2, br: number): ArmX =>
  arm3(J, S, Wm(S, 0.17, 0.15 + 0.003 * br, 0.25), [-0.6, 0.1, 1], hand("rest", -1, true, { pt: 0.1 }), { ha: 1.55 });
/** THE HOLD-ON PALMS (THE CRINGE): a flat palm up at chest level, palm OUT (to the lens), fingers together, out at his side (never over his face) */
const palmOut = (J: Proj, S: P2, sd: -1 | 1, w: number): ArmX =>
  arm3(J, S, Wm(S, sd * 0.12, 0.14, 0.2), [sd, 0.7, -0.1], hand("flat", sd, true), { ha: sd * (0.22 + 0.06 * w) });
/** THE CUP: his LEFT hand on the left ear cup (the back of the hand to the lens, the fingers curled over the cup) */
const cupArm = (J: Proj, S: P2, cup: P2): ArmX =>
  armOnto(J, S, [cup[0] + 0.015 * UM, cup[1] + 0.035 * UM], 0.06 * UM, [0, -PALM_C], -0.2, hand("rest", 1, false), [1, 0.55, -0.35]);
/** THE FOLLOW GRIP: his LEFT fist on the pole at CHEST height, out at his side (screen-right) */
const gripArm = (J: Proj, S: P2): ArmX => arm3(J, S, Wm(S, 0.15, 0.06, 0.12), [1, 0.8, -0.3], handP("grip", 1, false), { ha: 0.04 });

// ======================================================================================================================
// THE FACES (nb head parameters)
// ======================================================================================================================
type Fc = { top: number; bot: number; brow: [number, number]; asym: number; m: Mouth; mB: Mouth; mk: number; bulge: number; blush: number; lx: number; ly: number; shutL: number; sweat: number };
const FB: Fc = { top: 0, bot: 0, brow: [0, 0], asym: 0, m: "smile", mB: "smile", mk: 0, bulge: 0, blush: 0.15, lx: 0, ly: 0, shutL: 0, sweat: 0 };
const fc = (o: Partial<Fc>): Fc => ({ ...FB, ...o });
/** FRAME 0 (== 814): THE DROP: eyes WIDE + round, brows up, a round "o" */
const WIDE = fc({ brow: [-24, -20], m: "ooh", mB: "ooh", bulge: 0.55, blush: 0.28 });
/** the delighted open grin (the poof) */
const DELIGHT = fc({ brow: [-18, -20], m: "grin", mB: "grin", bulge: 0.2, blush: 0.4 });
/** shot 5: calm, listening, eyes soft */
const CALM = fc({ top: 0.28, brow: [-4, -4], m: "content", mB: "content", blush: 0.2 });
/** THE SECONDHAND CRINGE: his RIGHT eye (screen-left) squeezed SHUT, the other a tight squint looking at Brainy, brows pinched UP in the middle,
 *  the mouth hidden under the grimace overlay, a sweat bead */
const CRINGE = fc({ top: 0.58, bot: 0.38, brow: [-15, 12], asym: 3, m: "flat", mB: "flat", blush: 0.42, lx: -0.7, ly: 0.05, shutL: 1, sweat: 0.7 });
const PROUD = fc({ top: 0.06, brow: [-14, -17], m: "grin", mB: "grin", blush: 0.42 });
const mEff = (a: Fc) => (a.mk >= 0.5 ? a.mB : a.m);
const mixFc = (a: Fc, b: Fc, u: number): Fc => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const L = (k: "top" | "bot" | "asym" | "bulge" | "blush" | "lx" | "ly" | "shutL" | "sweat") => lerp(a[k], b[k], u);
  const ma = mEff(a), mb = mEff(b);
  return { top: L("top"), bot: L("bot"), brow: [lerp(a.brow[0], b.brow[0], u), lerp(a.brow[1], b.brow[1], u)], asym: L("asym"), m: ma, mB: mb, mk: ma === mb ? 0 : u,
    bulge: L("bulge"), blush: L("blush"), lx: L("lx"), ly: L("ly"), shutL: L("shutL"), sweat: L("sweat") };
};

// ======================================================================================================================
// BEAN's PLAN
// ======================================================================================================================
export type BeanPlan = { K: Card; J: Proj; s: ChBeanS; bb: BB; hc: P2; tilt: number; signC?: P2; neck: P2; top: P2; fore: [P2, P2]; sides: P2[]; key: unknown[] };
const bodyCard = (id: number, t: number, f: number): Card => {
  const S = beanSoles(id, t), Fw = camOf(id, f).F;
  return { O: [S[0], 0, S[2]], S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 };
};
export const beanPlan = (id: number, t: number, C: V3, lt: number): BeanPlan => {
  const f = t * FPS, fi = F(t);
  const K = bodyCard(id, t, fi), J = projector(K, C);
  const Ch = chillAt(t), Hk = hookAt(id, t), Me = memeAt(id, t), E = endAt(id, t);
  const br = cycSin(f), sh = cycSin(f, 16) * Ch.level;
  const s1 = id === 1;
  // ---- the body: the zap judder, the wobble, the poof hop, the hunch, the lean away ----
  const jud = s1 ? Ch.zap * (Math.floor(f / 2) % 2 ? 1 : -1) : 0;
  const hop = s1 ? 0.035 * Hk.poof : 0;
  const chillK = s1 ? 1 : E.chill, hunch5 = id === 5 ? Math.max(Me.hunch, 0.25 * Ch.level * E.chill) : 0.25 * Ch.level;
  const lean = s1 ? 0.075 * Ch.wobble + 0.006 * jud : 0.07 * Me.lean * (1 - Me.back) + 0.01 * Me.hunch * Math.sin(f * 0.9);
  const pelvis: P2 = [PELVIS0[0] + (0.006 * jud + 0.012 * (s1 ? Ch.wobble : 0) + 0.0012 * sh) * UM, PELVIS0[1] - hop * UM];
  const B = bodyPts(pelvis, lean);
  const lift = (0.012 * Ch.level * chillK + 0.035 * hunch5 + 0.014 * Ch.zap) * UM - 0.003 * UM * br;
  const shR: P2 = [B.shR[0], B.shR[1] - lift], shL: P2 = [B.shL[0], B.shL[1] - lift];
  // ---- the head ----
  const look = s1 ? Hk.look : 0;
  const bob = id === 5 ? Math.sin(beatPh(f) * Math.PI * 2) * (1 - Me.cringe) * (1 - E.grin) * k1(f, [[627, 1], [640, 0.5], [770, 0.3], [796, 0]]) : 0;
  const headDy = (0.005 * br + 0.012 * look + 0.032 * hunch5 - 0.01 * Ch.zap + 0.006 * bob) * UM;
  const headDx = (0.0015 * sh) * UM;
  const yaw = id === 5 ? -0.24 * Me.look * (1 - Me.cringe) : 0;
  const tilt = s1 ? -0.07 * look + 0.05 * Ch.wobble + 0.02 * jud : 0.13 * Me.lean * Me.cringe + 0.03 * bob - 0.04 * E.grin;
  const hc: P2 = [B.head[0] + headDx, B.head[1] + headDy];
  // the LEFT ear cup on the card (head-local (1.0a, 0.04a) rotated by the tilt)
  const cup = rotP([hc[0] + 1.04 * B_A * HEAD_K, hc[1] + 0.06 * B_A * HEAD_K], hc, tilt);
  // ---- the arms ----
  const tr = 0.002 * sh;
  const goose = gooseArm(J, shR, tr / UM), restR = restArmR(J, shR, br);
  let aR: ArmX, aL: ArmX;
  let sign: ChBeanS["sign"], signC: P2 | undefined;
  if (s1) {
    aR = goose;
    aL = safeT(cupArm(J, shL, cup), 1);
  } else {
    // RIGHT: rest at the chest -> the hold-on palm (memeAt.palm) -> rest -> rises to the goosebump forearm (endAt.arm)
    const wig = Math.sin((f - 652) * 0.55) * Me.cringe;
    const pR = palmOut(J, shR, -1, wig);
    aR = mixUp(J, shR, restR, pR, Me.palm, 0.03);
    if (f >= 760) aR = mixUp(J, shR, restR, goose, E.arm, 0.03);
    // LEFT: the ear cup -> the hold-on palm (650-659) -> the FOLLOW grip (714-725) -> the POOF -> back on the ear cup (776-788)
    const cupA = cupArm(J, shL, cup), pL = palmOut(J, shL, 1, -wig), gA = gripArm(J, shL);
    if (f < 708) aL = mixUp(J, shL, cupA, pL, k1(f, [[650, 0], [659, 1]]), 0.03);
    else if (f < 776) aL = mixUp(J, shL, pL, gA, k1(f, [[708, 0], [719, 1]]), 0.04);
    else aL = mixUp(J, shL, gA, cupA, k1(f, [[776, 0], [788, 1]]), 0.04);
    aL = safeT(aL, 1);
    const k = f < 720 || f >= 776 ? 0 : Math.min(1.06, E.sign) * (1 - E.poof);
    if (k > 0.001) { const q = palmOf(gA); sign = { grip: [q[0], q[1] + 0.004 * UM], k }; signC = signCentre(sign.grip, 1); }
  }
  aR = safeT(aR, -1);
  // ---- the legs (standing; the hop lifts the soles) ----
  const legR = standLeg2(pelvis, -1, -0.1, hop), legL = standLeg2(pelvis, 1, 0.1, hop);
  // ---- the face ----
  let Fx: Fc;
  if (s1) {
    Fx = mixFc(DELIGHT, WIDE, Hk.oh);
    Fx = { ...Fx, bulge: Fx.bulge * Hk.wide + 0.25 * Ch.zap, brow: [Fx.brow[0] * (0.6 + 0.4 * Hk.wide), Fx.brow[1] * (0.6 + 0.4 * Hk.wide)], lx: -0.3 * look, ly: 0.75 * look };
  } else {
    Fx = mixFc(CALM, { ...CALM, lx: -0.85, ly: -0.05, top: 0.12, brow: [-8, -2] }, Me.look);
    Fx = mixFc(Fx, CRINGE, Me.cringe);
    Fx = mixFc(Fx, PROUD, E.grin);
    if (f >= 766) Fx = mixFc(Fx, CALM, k1(f, [[766, 0], [776, 1]]));
    if (f >= 790) Fx = mixFc(Fx, WIDE, E.chill);
  }
  const h: NbHeadS = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  h.look = [Fx.lx, Fx.ly]; h.top = Fx.top; h.bot = Fx.bot; h.brow = Fx.brow; h.browAsym = Fx.asym; h.bulge = Fx.bulge; h.blush = Fx.blush; h.sweat = Fx.sweat;
  h.mouth = Fx.m; if (Fx.mk > 0.01 && Fx.mB !== Fx.m) { h.mouthB = Fx.mB; h.mouthK = Fx.mk; }
  if (Fx.shutL > 0.01) h.shutE = [Fx.shutL, 0];
  h.hairUp = 0.95 * Ch.spikes;
  // a lazy blink while he grins proudly
  if (id === 5 && f >= 744 && f < 750) h.top = Math.max(h.top, Math.sin(Math.PI * (f - 744) / 6));
  const grim = id === 5 ? Me.grimace : 0;
  const s: ChBeanS = { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, hunch: hunch5, legR, legL, armR: aR, armL: aL, head: h, headYaw: yaw, headTilt: tilt, headDy, headDx, grim, sign };
  const top: P2 = rotP([hc[0], hc[1] - 1.02 * HEAD_R_U], hc, tilt);
  const neck: P2 = [B.neck[0], B.neck[1] - 0.01 * UM];
  const fore: [P2, P2] = [[aR.E[0], aR.E[1]], [aR.W[0], aR.W[1]]];
  const sides: P2[] = [[shR[0] - 0.08 * UM, shR[1] + 0.02 * UM], [shL[0] + 0.08 * UM, shL[1] + 0.06 * UM], [B.torso[0] - 0.23 * UM, B.torso[1] + 0.06 * UM], [B.torso[0] + 0.23 * UM, B.torso[1] + 0.06 * UM],
    [hc[0] - 0.38 * UM, hc[1] - 0.06 * UM], [hc[0] + 0.38 * UM, hc[1] - 0.12 * UM]];
  const pts: P2[] = [hc, [hc[0], hc[1] - 2.1 * HEAD_R_U], [hc[0] - 1.6 * HEAD_R_U, hc[1]], [hc[0] + 1.6 * HEAD_R_U, hc[1] + 0.9 * HEAD_R_U], ...legPts2(legR), ...legPts2(legL), ...armPts([aR, aL]), [300, 990]];
  return { K, J, s, bb: bbOf(pts, 0.1 * UM), hc, tilt, signC, neck, top, fore, sides, key: [legKey(legR), legKey(legL)] };
};

// ---------------- the plan cache ----------------
const PLAN_CACHE = new Map<string, BeanPlan>();
export const beanShot = (id: number) => id === 1 || id === 5;
export const planAt = (id: number, t: number, C?: V3): BeanPlan => {
  const Cc = C ?? camOf(id, F(t)).C, k = `${id}|${t.toFixed(5)}|${Cc.map((v) => v.toFixed(4)).join(",")}`;
  let P = PLAN_CACHE.get(k);
  if (!P) { P = beanPlan(id, t, Cc, -2.3); if (PLAN_CACHE.size > 64) PLAN_CACHE.clear(); PLAN_CACHE.set(k, P); }
  return P;
};
void cl01;
