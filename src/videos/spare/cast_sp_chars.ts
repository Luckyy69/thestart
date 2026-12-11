// OWNER: agent c (cast). The supporting characters of "Spare Part" (window cards), built on BEAN's skeleton (BEAN units, the SAME 3D-solved
// limbs: cast_tn_kit arm3 / armOnto) with THE SAME finger-level hand (cast_rl_limb rlArm -> cast_tn_hand) + THE TEST HAND (cast_sp_hand), in
// their own skins + sleeves (the mirror FINAL crew recipe). Every hand sits ON its contact point; open hands, fists or grips only (plus the
// test hand), never a single finger; arms never cross the chest; nothing skin-coloured + long at hip level; faces never cropped.
//   THE ROW (2): 5 generic folk (all different: skin, hair, top, height) + BEAN (cast.ts, slot BEAN_ROW) + THE FRIEND (slot FRIEND_I): every
//     test wrist up; tendons pop one by one (ROW_POPS): a startled delight; from 398 they all STARE at the friend (screen-right).
//   THE FRIEND (2 + 4): curly ginger hair, round glasses, freckles, a green hoodie, long navy track pants. (2) his wrist stays FLAT (the dud
//     390: a deflated puzzled face), "?" (fx), THE SHRUG (open palms up), he picks the COOKIE JAR off the picnic table (cast owns the jar + the
//     lid: props keep JAR_L clear), twists the lid off (POP 449: the lid flips up + lands on the table), a cookie, munch. (4) THE PATIENT on
//     the stool: his LEFT foot (screen-right) up on the tyre stack (a striped sock + sneaker AT ANKLE_L: the cord laces round it), worried at
//     the wobbly ankle, then (seated: the ankle is laced to a fixed point) a happy BOUNCE + a seated jig, open hands up.
//   THE APE (3): a generic ancestor-ape bean (warm fur, a light face mask, long arms) hanging from the vine grip (the card rotates about the
//     grip with the swing), the glowing gold tendon on his gripping wrist; lets go with the screen-right hand, plucks the mango, bites, chews.
//   THE CHIEF + THE NURSE (4 + 5): teal scrubs with a chequered pit-crew stripe, surgical caps (the chief's teal + a big grey moustache, the
//     nurse's purple). (4) the tiptoe sneak, the hover + glance at the lens, THE SLAP (palm on the button), the eye shield, the grin; the
//     zip-in; hands ON the cord ends (body cordAt.ends), lift, carry, the crouch-lace at the ankle, proud fists on the waist. (5) the hedge
//     peek: the chief raises a shopping basket, the nurse stretches a tape measure toward BEAN, both sly.
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Place } from "../bridge/cast";
import {
  V3, SP_PAL, APE_SC, ROW_N, FRIEND_I, ROW_POPS, rowSoles, friendSoles, apeSoles, chiefSoles, nurseSoles, rowAt, fixAt, apeAt, memeAt, swingAt, turnAt,
  cordStateAt, JAR_L, TABLE_H, MANGO_L, ANKLE_L, GARAGE, JUNGLE, FPS, TestPose, pair, spring, wob,
} from "./story";
import { buttonAt, cordAt } from "./body";
import { laceFrame, cordPose, CordPose, LACE_FLAT } from "./body_sp_cord";
import { drawCordFace, FACE_PX } from "./body_sp_tex";
import { CamB, cardOf, unitW } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, lerp, cl01, face, Expr, mixP } from "./cast_kit";
import { UM, mU, LegS, handP, solveLeg, rlArm, rlLeg, BEAN_SC, SHOE_DY, PALM_C, L_UP, L_FORE, palmOf, angOf } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { fkey, at, sm, arm3, armOnto, mixArmS, ArmX, armKey, windowed, projector, Proj, BB, bbOf } from "./cast_tn_kit";
import { testHandP, tendonOver, wristUnder, ROW_HK } from "./cast_sp_hand";

const F = (t: number) => Math.round(t * FPS);
const rotAbout = (q: P2, c: P2, a: number): P2 => { const x = q[0] - c[0], y = q[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; };
/** (cast.ts BEAN_ROW: BEAN stands in the lineup) the row slot BEAN takes; the folk take the others */
export const ROW_BEAN = 3;

// ======================================================================================================================
// THE CREW KIT (the mirror FINAL machinery)
// ======================================================================================================================
const legsTo = (pelvis: P2, ax: [number, number], bend = 0, lift: [number, number] = [0, 0]): [LegS, LegS] => {
  const mk = (sd: number, x: number, up: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + x * UM, 975 - (0.06 + up) * UM];
    const [K, A2] = solveLeg(H, A, [sd * (0.15 + bend), 0, 1]);
    return { H, K, A: A2, foot: { kind: "none" } };
  };
  return [mk(-1, ax[0], lift[0]), mk(1, ax[1], lift[1])];
};
const shoe = (p: Pen, A: P2, sd: number, col: string, dk: string, rot = 0) => local(p, A[0], A[1] + SHOE_DY, rot, () => {
  p.poly([[-34 * sd, 4], [-38 * sd, -30], [-4 * sd, -36], [34 * sd, -24], [56 * sd, -8], [56 * sd, 6]], col, 4.6);
  p.poly(rrect(-40, -2, 58, 10, 4).map(([x, y]) => [x * sd, y] as P2), dk, 4);
  p.ell(10 * sd, -26, 11, 5, rgba(WHITE, 0.25), 0);
});
const HEAD_A = 0.235 * UM;
const crewHead = (p: Pen, a: number, skin: string, e: Expr, look: P2, lt: number, seed: number, shake = 0, wink?: number) => {
  for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#b86a4a", 0.45), 0); }
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
  p.inkRing(hp, 5.4, 7, 0.4);
  face(p, { e, look, k: 1, shake, wink }, a, skin, 0, { nose: mul(skin, [1.0, 0.78, 0.74]), browW: 1.2 });
};
const sweatDrops = (p: Pen, a: number, k: number, ph: number) => {
  if (k < 0.05) return;
  for (const [x, yy, r] of [[-1.15, -0.2, -0.6], [1.12, -0.1, 0.6]] as [number, number, number][])
    local(p, x * a, yy * a + (ph ? 2 : 0), r, () => { p.poly([[0, -0.2 * a], [0.1 * a, 0.03 * a], [0, 0.13 * a], [-0.1 * a, 0.03 * a]], "#bfe8ff", 3.4); p.ell(-0.03 * a, 0, 0.025 * a, 0.04 * a, rgba(WHITE, 0.85), 0); }, 0.8 * k);
};
const torsoBlob = (p: Pen, tc: P2, col: string, dk: string, lt: number, seed: number, detail?: (top: number) => void, w = 1.04) => {
  const tp = blobPts(tc[0], tc[1], { a: TORSO_RX * w, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed }, 60);
  p.shadedFill(tp, col, dk, lt, TORSO_RX, 0.4);
  if (detail) p.clip(tp, () => detail(tc[1] - TORSO_RY));
  p.poly(tp, null, 5);
};
type Look = { skin: string; pants: string; pantsDk: string; shoe: string; shoeDk: string; cloth: string; clothDk: string; cuff: string; sleeveK: number; tw?: number };
type CrewS = {
  pelvis: P2; lean: number; ax: [number, number]; bend: number; lift?: [number, number]; legs?: [LegS, LegS]; footRot?: [number, number];
  armR: ArmX; armL: ArmX; overR?: boolean; overL?: boolean;
  e: Expr; look: P2; headTilt: number; headDy: number; shake?: number; ph: number; wink?: number;
};
/** draw a crew figure: legs, torso (lean about the pelvis), arms (behind / over the head), the head + its dressing. feet: custom feet (else shoes) */
const drawCrew = (p: Pen, s: CrewS, L: Look, lt: number, seed: number, torsoDetail: (top: number, tc: P2) => void, headDress: (a: number) => void,
  o: { front?: (p: Pen) => void; feet?: (p: Pen, Lg: LegS, sd: number) => void; top?: (p: Pen) => void; noLegs?: boolean } = {}) => {
  const olS = p.ol; p.ol = 5;
  const legs = s.legs ?? legsTo(s.pelvis, s.ax, s.bend, s.lift);
  if (!o.noLegs) for (const [Lg, sd, i] of [[legs[1], 1, 1], [legs[0], -1, 0]] as [LegS, number, number][]) {
    rlLeg(p, Lg, L.pants, L.pantsDk);
    if (o.feet) o.feet(p, Lg, sd); else shoe(p, Lg.A, sd, L.shoe, L.shoeDk, s.footRot?.[i] ?? 0);
  }
  const dress = (A: ArmX): ArmX => ({ ...A, skin: A.skin ?? L.skin, cloth: L.cloth, stripe: L.cuff, sleeveK: L.sleeveK });
  if (!s.overR) rlArm(p, dress(s.armR));
  if (!s.overL) rlArm(p, dress(s.armL));
  p.g.save(); p.g.translate(s.pelvis[0], s.pelvis[1]); p.g.rotate(s.lean); p.g.translate(-s.pelvis[0], -s.pelvis[1]);
  const Bq = bodyPts(s.pelvis, 0), tc = Bq.torso;
  p.poly(rrect(Bq.neck[0] - 0.05 * UM, Bq.neck[1] - 0.08 * UM, Bq.neck[0] + 0.05 * UM, Bq.neck[1] + 0.05 * UM, 10), mul(L.skin, [0.92, 0.82, 0.84]), 4.5);
  torsoBlob(p, tc, L.cloth, L.clothDk, lt, seed, (top) => torsoDetail(top, tc), L.tw ?? 1.04);
  p.g.restore();
  if (o.front) o.front(p);
  const hc = crewHc(s);
  local(p, hc[0], hc[1], s.lean * 0.6 + s.headTilt, () => {
    crewHead(p, HEAD_A, L.skin, s.e, s.look, lt, seed, s.shake ?? 0, s.wink);
    headDress(HEAD_A);
  });
  if (s.overR) rlArm(p, dress(s.armR));
  if (s.overL) rlArm(p, dress(s.armL));
  if (o.top) o.top(p);
  p.ol = olS;
};
const headC = (pelvis: P2, lean: number): P2 => { const q = mU(0, 1.32); return rotAbout([q[0] + pelvis[0] - PELVIS0[0], q[1] + pelvis[1] - PELVIS0[1]], pelvis, lean); };
const crewHc = (s: CrewS): P2 => { const h = headC(s.pelvis, s.lean); return [h[0], h[1] + s.headDy]; };
const crewSh = (s: { pelvis: P2; lean: number }) => {
  const B = bodyPts(PELVIS0, 0), d: P2 = [s.pelvis[0] - PELVIS0[0], s.pelvis[1] - PELVIS0[1]];
  const mv = (q: P2) => rotAbout([q[0] + d[0], q[1] + d[1]], s.pelvis, s.lean);
  return { R: mv(B.shR), L: mv(B.shL) };
};
const crewBB = (s: CrewS, extra: P2[] = []): BB => {
  const hc = crewHc(s), pts: P2[] = [[hc[0], hc[1] - 1.6 * HEAD_A], [hc[0] - 1.4 * HEAD_A, hc[1]], [hc[0] + 1.4 * HEAD_A, hc[1]], [300 - 0.3 * UM, 990], [300 + 0.3 * UM, 990], ...extra];
  for (const A of [s.armR, s.armL]) pts.push([A.E[0], A.E[1]], [A.W[0] - 0.17 * UM, A.W[1] - 0.2 * UM], [A.W[0] + 0.17 * UM, A.W[1] + 0.12 * UM]);
  if (s.legs) for (const Lg of s.legs) pts.push([Lg.A[0] - 0.14 * UM, Lg.A[1] - 0.12 * UM], [Lg.A[0] + 0.14 * UM, Lg.A[1] + 0.08 * UM], Lg.K);
  return bbOf(pts, 0.08 * UM);
};
const restArm = (J: Proj, S: P2, sd: -1 | 1, Lr: [number, number], out = 0, swing = 0): ArmX =>
  arm3(J, S, [S[0] + sd * (0.06 + out) * UM, S[1] + 0.47 * UM * (Lr[0] / L_UP), (0.03 + swing) * UM], [sd, 0.25, -0.35], handP("rest", sd, false), { ex: -sd * 0.12 }, Lr);
/** FISTS ON THE WAIST (outside the torso, well above the hip joints), elbows out (proud) */
const hipArm = (J: Proj, S: P2, sd: -1 | 1, pelvis: P2, Lr: [number, number]): ArmX =>
  armOnto(J, S, [pelvis[0] + sd * 0.25 * UM, pelvis[1] - 0.22 * UM], 0.03 * UM, [0, -PALM_C], -sd * Math.PI * 0.5, handP("grip", sd, false), [sd, 0.05, -0.3], {}, Lr);
/** a GRIP onto a card point (P, depth z units), hand axis ha */
const gripOn = (J: Proj, S: P2, sd: -1 | 1, P: P2, z: number, ha: number, Lr: [number, number], pole?: [number, number, number], palm = false): ArmX =>
  armOnto(J, S, P, z, [0, -PALM_C], ha, handP("grip", sd, palm), pole ?? [sd, 0.6, -0.3], {}, Lr);
const wPt = (J: Proj, X: V3) => J.w3(X);
/** a walk: alternating foot lifts on phase ph (0..1 per stride) */
const stepLift = (ph: number, h = 0.05): [number, number] => { const s = Math.sin(ph * Math.PI * 2); return [h * Math.max(0, s), h * Math.max(0, -s)]; };
const LB: [number, number] = [L_UP, L_FORE];

// ---------------- HAIR + HATS (head-local, radius a) ----------------
const capHair = (p: Pen, a: number, hair: string) => {
  const cap: P2[] = [...thru([-0.98 * a, -0.18 * a], [-0.78 * a, -1.0 * a], [0.05 * a, -1.06 * a], 12), ...thru([0.05 * a, -1.06 * a], [0.84 * a, -0.92 * a], [0.98 * a, -0.2 * a], 12).slice(1),
    [0.8 * a, -0.5 * a], [0.45 * a, -0.62 * a], [0.12 * a, -0.5 * a], [-0.2 * a, -0.64 * a], [-0.55 * a, -0.55 * a], [-0.82 * a, -0.48 * a]];
  p.poly(cap, hair, 4.5);
  p.stroke(thru([-0.5 * a, -0.8 * a], [-0.2 * a, -0.95 * a], [0.2 * a, -0.92 * a], 8), 0.06 * a, rgba(WHITE, 0.25));
};
const bunHair = (p: Pen, a: number, hair: string) => {
  p.ell(0, -1.12 * a, 0.3 * a, 0.26 * a, hair, 4.5);
  p.arc(-0.06 * a, -1.16 * a, 0.18 * a, 0.12 * a, 200, 300, 3, rgba(WHITE, 0.35));
  capHair(p, a, hair);
};
const curlHair = (p: Pen, a: number, hair: string) => {
  const dk = mul(hair, [0.82, 0.8, 0.8]);
  for (const [x, y, r] of [[-0.88, -0.38, 0.24], [-0.68, -0.74, 0.27], [-0.32, -0.95, 0.28], [0.06, -1.02, 0.29], [0.42, -0.94, 0.28], [0.72, -0.72, 0.26], [0.9, -0.38, 0.24]] as [number, number, number][]) p.ell(x * a, y * a, r * a, r * a * 0.9, dk, 4.2);
  for (const [x, y, r] of [[-0.45, -0.72, 0.22], [-0.08, -0.82, 0.23], [0.3, -0.76, 0.22]] as [number, number, number][]) { p.ell(x * a, y * a, r * a, r * a * 0.9, hair, 4); p.arc(x * a - 0.04 * a, y * a - 0.04 * a, r * a * 0.5, r * a * 0.4, 200, 290, 3, rgba(WHITE, 0.4)); }
};
const spikyHair = (p: Pen, a: number, hair: string) => {
  const pts: P2[] = [[-0.97 * a, -0.2 * a]];
  const n = 7;
  for (let i = 0; i <= n; i++) {
    const u = i / n, an = Math.PI * (1.08 - 1.16 * u);
    pts.push([Math.cos(an) * 1.0 * a, -Math.sin(an) * 0.98 * a - 0.02 * a]);
    if (i < n) { const am = Math.PI * (1.08 - 1.16 * (u + 0.5 / n)); pts.push([Math.cos(am) * 1.32 * a, -Math.sin(am) * 1.3 * a]); }
  }
  pts.push([0.97 * a, -0.2 * a], [0.6 * a, -0.55 * a], [0.2 * a, -0.6 * a], [-0.2 * a, -0.56 * a], [-0.6 * a, -0.52 * a]);
  p.poly(pts, hair, 4.5);
};
const bobHair = (p: Pen, a: number, hair: string) => {
  for (const sd of [-1, 1]) p.poly([[sd * 0.78 * a, -0.6 * a], [sd * 1.12 * a, -0.2 * a], [sd * 1.12 * a, 0.42 * a], [sd * 0.86 * a, 0.48 * a], [sd * 0.8 * a, 0.0]], hair, 4.5);
  const fr: P2[] = [...thru([-1.0 * a, -0.1 * a], [-0.6 * a, -1.15 * a], [0.3 * a, -1.08 * a], 12), ...thru([0.3 * a, -1.08 * a], [0.92 * a, -0.85 * a], [1.0 * a, -0.1 * a], 12).slice(1),
    [0.8 * a, -0.45 * a], [0.4 * a, -0.42 * a], [0.0, -0.46 * a], [-0.4 * a, -0.42 * a], [-0.8 * a, -0.45 * a]];
  p.poly(fr, hair, 4.5);
  p.stroke(thru([-0.5 * a, -0.82 * a], [-0.1 * a, -0.98 * a], [0.3 * a, -0.95 * a], 8), 0.06 * a, rgba(WHITE, 0.28));
};
const beanie = (p: Pen, a: number, col: string) => {
  const dome: P2[] = [...thru([-1.0 * a, -0.35 * a], [-0.05 * a, -1.6 * a], [1.0 * a, -0.35 * a], 18)];
  p.poly(dome, col, 4.5);
  p.poly(rrect(-1.04 * a, -0.5 * a, 1.04 * a, -0.25 * a, 0.1 * a), mul(col, [0.85, 0.85, 0.85]), 4.2);
  for (let i = -3; i <= 3; i++) p.stroke([[i * 0.27 * a, -0.5 * a], [i * 0.27 * a, -0.27 * a]], 3, rgba(INK, 0.35));
  p.ell(0, -1.2 * a, 0.17 * a, 0.16 * a, "#fff4dc", 4);
};
const glasses = (p: Pen, a: number) => {
  const ex = 0.37 * a, ey = -0.05 * a, r = 0.25 * a;
  for (const sd of [-1, 1]) { p.ell(sd * ex, ey, r, r * 0.95, null, 5.5); p.arc(sd * ex - 0.06 * a, ey - 0.06 * a, r * 0.7, r * 0.65, 205, 250, 3, rgba(WHITE, 0.7)); }
  p.stroke(thru([-ex + r, ey - 0.02 * a], [0, ey - 0.08 * a], [ex - r, ey - 0.02 * a], 6), 5);
  for (const sd of [-1, 1]) p.stroke([[sd * (ex + r), ey - 0.03 * a], [sd * 0.96 * a, ey - 0.06 * a]], 4.5);
};
const freckles = (p: Pen, a: number) => { for (const sd of [-1, 1]) for (const [x, y] of [[0.5, 0.22], [0.62, 0.3], [0.45, 0.34]]) p.dot(sd * x * a, y * a, 0.022 * a, rgba("#c8703a", 0.6)); };

// ======================================================================================================================
// THE TEST ARM (the row + the friend): the RIGHT forearm up out to the side, palm to the lens (cast_sp_hand: THE SAME test hand as BEAN's)
// ======================================================================================================================
const testArmC = (J: Proj, S: P2, T: TestPose, skin: string, lift = 0): ArmX => {
  const A = arm3(J, S, [S[0] - 0.15 * UM, S[1] - (0.4 + lift) * UM, 0.12 * UM], [-0.6, 1, 0.15], testHandP(T, -1), { ha: 0.04, bridge: "none", skin });
  const fa = angOf([A.W[0], A.W[1]], [A.E[0], A.E[1]]) - (A.ha ?? 0);
  return { ...A, hk: (A.hk ?? 1) * ROW_HK, under: wristUnder(skin, fa), over: tendonOver(T, skin, fa) };
};

// ======================================================================================================================
// THE ROW FOLK (2)
// ======================================================================================================================
type Folk = { L: Look; sc: number; seed: number; hair: (p: Pen, a: number) => void; detail: (p: Pen) => (top: number, tc: P2) => void; lag: number };
const plainTee = (col: string) => (p: Pen) => (top: number, tc: P2) => { p.stroke(thru([tc[0] - 0.09 * UM, top + 6], [tc[0], top + 0.07 * UM], [tc[0] + 0.09 * UM, top + 6], 8), 0.025 * UM, mul(col, [0.82, 0.82, 0.82])); };
const FOLK: Record<number, Folk> = {
  0: { L: { skin: "#8a5a3e", pants: "#3a3a48", pantsDk: "#24242e", shoe: "#f4f4f4", shoeDk: "#c8c8d0", cloth: "#ff8a3a", clothDk: "#c85a1a", cuff: "#c85a1a", sleeveK: 0.42 }, sc: 1.06, seed: 11, hair: (p, a) => capHair(p, a, "#1e1418"), detail: plainTee("#ff8a3a"), lag: 0 },
  1: { L: { skin: "#ffe0c8", pants: "#5a6ab8", pantsDk: "#3a4888", shoe: "#e0403a", shoeDk: "#a02a24", cloth: "#5ab8e8", clothDk: "#2a88b8", cuff: "#2a88b8", sleeveK: 0.42 }, sc: 0.95, seed: 23, hair: (p, a) => bunHair(p, a, "#f0c860"), detail: plainTee("#5ab8e8"), lag: 2 },
  2: {
    L: { skin: "#e8b48a", pants: "#6a5a4a", pantsDk: "#4a3a2e", shoe: "#5a3a2a", shoeDk: "#2a1a12", cloth: "#a06ad0", clothDk: "#6a3e98", cuff: "#6a3e98", sleeveK: 0.9 }, sc: 0.92, seed: 37, hair: (p, a) => curlHair(p, a, "#f2f0ea"),
    detail: () => (top: number, tc: P2) => { /* a cardigan: the front opening + buttons */ void top; void tc; }, lag: 1,
  },
  4: { L: { skin: "#d89a6a", pants: "#2e3a5a", pantsDk: "#1e2840", shoe: "#3ab06a", shoeDk: "#1e7a44", cloth: "#ffd23a", clothDk: "#d8a01a", cuff: "#d8a01a", sleeveK: 0.42 }, sc: 1.0, seed: 47, hair: (p, a) => spikyHair(p, a, "#2a1a14"), detail: plainTee("#ffd23a"), lag: 3 },
  5: { L: { skin: "#ffd6b8", pants: "#4a4a5a", pantsDk: "#2e2e3a", shoe: "#ffffff", shoeDk: "#c8c8d0", cloth: "#e8486a", clothDk: "#b02a4a", cuff: "#b02a4a", sleeveK: 0.42 }, sc: 0.97, seed: 59, hair: (p, a) => beanie(p, a, "#3a7ad8"), detail: plainTee("#e8486a"), lag: 1 },
};
FOLK[2].detail = (p: Pen) => (top: number, tc: P2) => {
  p.stroke([[tc[0], top], [tc[0], tc[1] + TORSO_RY]], 4, rgba(INK, 0.6));
  for (let i = 0; i < 3; i++) p.ell(tc[0] + 8, top + 0.1 * UM + i * 0.1 * UM, 5, 5, "#f2e0a0", 2.4);
};
const folkState = (i: number, t: number, J: Proj): CrewS => {
  const f = F(t), R = rowAt(2, t), T = R.test(i), Fk = FOLK[i];
  const pop = Math.max(0, Math.min(1, (f - ROW_POPS[i]) / 3)), joy = pop * (1 - sm((f - ROW_POPS[i] - 14) / 8));
  const stare = sm(cl01((R.stare * 10 - Fk.lag) / 10 * 1.3));
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - 0.02 * UM * joy * Math.max(0, Math.sin(((f - ROW_POPS[i]) / 6) * Math.PI))];
  const sh = crewSh({ pelvis, lean: 0 });
  const armR = testArmC(J, sh.R, T, Fk.L.skin), armL = restArm(J, sh.L, 1, LB);
  let e: Expr = "intent", look: P2 = [-0.75, -0.3];
  if (pop > 0.3) { e = joy > 0.4 ? "eureka" : "beam"; look = [-0.75, -0.3]; }
  if (stare > 0.3) { e = "suspect"; look = [0.85, 0.05]; }
  return { pelvis, lean: 0, ax: [-0.11, 0.11], bend: 0, armR, armL, overR: true, e, look, headTilt: 0.07 * stare + (pop > 0.3 && stare < 0.3 ? -0.04 : 0), headDy: 0, ph: Math.floor(f / 2) % 2 };
};

// ======================================================================================================================
// THE FRIEND (2 lineup + 4 patient)
// ======================================================================================================================
const FR: Look = { skin: "#ffd9bc", pants: SP_PAL.pants, pantsDk: "#1e2848", shoe: "#f4f4f4", shoeDk: "#c8c8d0", cloth: SP_PAL.hoodie, clothDk: SP_PAL.hoodieDk, cuff: SP_PAL.hoodieDk, sleeveK: 0.97 };
const friendHair = (p: Pen, a: number) => {
  const hair = SP_PAL.friendHair, hairDk = mul(hair, [0.8, 0.72, 0.66]);
  const C: [number, number, number][] = [[-0.85, -0.42, 0.26], [-0.72, -0.75, 0.28], [-0.42, -0.95, 0.3], [-0.05, -1.04, 0.31], [0.32, -0.98, 0.3], [0.65, -0.8, 0.28], [0.86, -0.48, 0.26], [-0.95, -0.12, 0.2], [0.96, -0.15, 0.2]];
  for (const [x, y, r] of C) p.ell(x * a, y * a, r * a, r * a * 0.92, hairDk, 4.2);
  for (const [x, y, r] of [[-0.55, -0.66, 0.24], [-0.2, -0.78, 0.25], [0.15, -0.8, 0.25], [0.5, -0.66, 0.23]] as [number, number, number][]) { p.ell(x * a, y * a, r * a, r * a * 0.9, hair, 4); p.arc(x * a - 0.05 * a, y * a - 0.04 * a, r * a * 0.55, r * a * 0.45, 200, 290, 3, rgba(WHITE, 0.35)); }
  freckles(p, a);
  glasses(p, a);
};
const friendTorso = (p: Pen) => (top: number, tc: P2) => {
  p.stroke(thru([tc[0] - 0.15 * UM, top + 4], [tc[0], top + 0.1 * UM], [tc[0] + 0.15 * UM, top + 4], 10), 0.035 * UM, SP_PAL.hoodieDk);
  for (const sd of [-1, 1]) { p.stroke([[tc[0] + sd * 0.04 * UM, top + 0.07 * UM], [tc[0] + sd * 0.045 * UM, top + 0.2 * UM]], 4, "#f4f4f4"); p.dot(tc[0] + sd * 0.045 * UM, top + 0.21 * UM, 5, "#e0e0e8"); }
  p.poly(rrect(tc[0] - 0.13 * UM, tc[1] + 0.05 * UM, tc[0] + 0.13 * UM, tc[1] + 0.17 * UM, 14), mul(SP_PAL.hoodie, [0.92, 0.92, 0.92]), 3.6);
  p.stroke([[tc[0] - 0.2 * UM, tc[1] + TORSO_RY - 0.03 * UM], [tc[0] + 0.2 * UM, tc[1] + TORSO_RY - 0.03 * UM]], 0.03 * UM, SP_PAL.hoodieDk);
};
// ---------------- THE COOKIE JAR (cast owns it) ----------------
const JAR_W = 0.15, JAR_H = 0.17;
/** the jar centred at c (card units), scale k (perspective); lidOn draws the lid */
const jarDraw = (p: Pen, c: P2, k: number, lidOn: boolean, cookies = 3) => {
  const w = JAR_W * UM * k, h = JAR_H * UM * k, x0 = c[0] - w / 2, y0 = c[1] - h / 2;
  const body = rrect(x0, y0 + 0.12 * h, x0 + w, y0 + h, 0.22 * w);
  p.poly(body, rgba(SP_PAL.jar, 0.55), 0);
  p.clip(body, () => {
    const cc: [number, number, number][] = [[-0.18, 0.78, 0.0], [0.16, 0.62, 0.5], [-0.05, 0.45, -0.4]];
    for (let i = 0; i < cookies; i++) { const [dx, dy, r] = cc[i]; local(p, c[0] + dx * w, y0 + dy * h, r, () => { p.ell(0, 0, 0.3 * w, 0.17 * w, SP_PAL.cookie, 3.4); for (const [qx, qy] of [[-0.1, -0.03], [0.08, 0.02], [0.0, -0.06]]) p.dot(qx * w, qy * w, 0.035 * w, SP_PAL.cookieDk); }); }
  });
  p.poly(body, rgba(WHITE, 0.08), 5);
  p.stroke([[x0 + 0.18 * w, y0 + 0.28 * h], [x0 + 0.18 * w, y0 + 0.8 * h]], 0.07 * w, rgba(WHITE, 0.75));
  p.poly(rrect(x0 + 0.08 * w, y0 + 0.04 * h, x0 + 0.92 * w, y0 + 0.16 * h, 0.04 * w), rgba(SP_PAL.jar, 0.8), 4);
  if (lidOn) lidDraw(p, [c[0], y0 + 0.02 * h], k, 0);
};
/** the red lid centred at c; spin turns it (0 = seen from the side, a flat band) */
const lidDraw = (p: Pen, c: P2, k: number, spin: number) => {
  const w = JAR_W * UM * k * 0.98, hh = 0.045 * UM * k, ry = Math.abs(Math.sin(spin)) * w * 0.42;
  if (ry > 2) p.ell(c[0], c[1] - hh / 2, w / 2, ry, mul(SP_PAL.jarLid, [1.1, 1.1, 1.1]), 4.5);
  p.poly(rrect(c[0] - w / 2, c[1] - hh / 2, c[0] + w / 2, c[1] + hh / 2, hh * 0.35), SP_PAL.jarLid, 4.5);
  p.stroke([[c[0] - w * 0.38, c[1] - hh * 0.1], [c[0] + w * 0.2, c[1] - hh * 0.1]], 0.012 * UM * k, rgba(WHITE, 0.5));
};
/** the friend's (2) fixed card + the jar plan (card units on his card) */
const friendCard2 = (C: V3) => { const O = friendSoles(2, 0), K = cardOf(O, BEAN_SC, C); return { O, K, J: projector(K, C) }; };
const JAR_HOLD: [number, number, number] = [0.08, 0.9, 0.2];
/** the lid's flight (world) 449-462: from the jar top (in his hands) up + over onto the table */
const LID_LAND = (): V3 => [JAR_L[0] + 0.04, TABLE_H + 0.022, JAR_L[2] + 0.06];
const lidFlight = (C: V3, f: number): { P: V3; spin: number; on: boolean } => {
  const { J } = friendCard2(C), top = J.world([300 + JAR_HOLD[0] * UM, 975 - (JAR_HOLD[1] + JAR_H * 0.55) * UM, JAR_HOLD[2] * UM]), E = LID_LAND();
  const u = cl01((f - 449) / 13), q = 1 - u, M: V3 = [(top[0] + E[0]) / 2, Math.max(top[1], E[1]) + 0.55, (top[2] + E[2]) / 2];
  const P: V3 = [q * q * top[0] + 2 * q * u * M[0] + u * u * E[0], q * q * top[1] + 2 * q * u * M[1] + u * u * E[1], q * q * top[2] + 2 * q * u * M[2] + u * u * E[2]];
  return { P, spin: u < 1 ? (f - 449) * 0.85 : Math.PI / 2 - 0.25, on: u >= 1 };
};
/** (fx) the lid (world) from the POP (449); null before */
export const lidAt = (id: number, t: number, C: V3): V3 | null => (id === 2 && F(t) >= 449 ? lidFlight(C, F(t)).P : null);
const friendState2 = (t: number, J: Proj) => {
  const f = F(t), R = rowAt(2, t), T = R.test(FRIEND_I);
  const shrug = sm(R.shrug), reach = sm((f - 439) / 5), carry = sm((f - 445) / 4), twist = sm((f - 446) / 3) * (1 - sm((f - 450) / 2));
  const dip = sm((f - 450) / 3), toMouth = sm(R.munch);
  const chew = toMouth > 0.9 ? Math.max(0, Math.sin(((f - 458) / 7) * Math.PI * 2)) : 0;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + 0.015 * UM * shrug];
  const sh = crewSh({ pelvis, lean: 0 });
  // (QA-B 13) a BIG shrug: the shoulders up to the ears, the head sinks, the forearms out at chest height, palms UP
  sh.R[1] -= 0.09 * UM * shrug; sh.L[1] -= 0.09 * UM * shrug; sh.R[0] -= 0.02 * UM * shrug; sh.L[0] += 0.02 * UM * shrug;
  // the RIGHT arm: the flat test wrist up -> the shrug -> the lid twist -> into the jar -> the cookie at his mouth
  const testA = testArmC(J, sh.R, T, FR.skin), restR = restArm(J, sh.R, -1, LB);
  const shrugA = (sd: -1 | 1, S: P2): ArmX => { const H = { ...handP("open", sd, true), pt: 0.7 }; return arm3(J, S, [S[0] + sd * 0.25 * UM, S[1] + 0.21 * UM, 0.22 * UM], [sd * 0.25, 1, 0.3], H, { ha: sd * 1.45 }); };
  let armR = mixArmS(restR, testA, sm(R.wristUp));
  if (shrug > 0.001) armR = mixArmS(armR, shrugA(-1, sh.R), shrug);
  const jc3: [number, number, number] = [300 + JAR_HOLD[0] * UM, 975 - JAR_HOLD[1] * UM, JAR_HOLD[2] * UM], jcP = J.pr(jc3), jk = J.k(jc3[2]);
  const lidP: P2 = [jcP[0], jcP[1] - JAR_H * 0.55 * UM * jk];
  const mouth = rotAbout([headC(pelvis, 0)[0], headC(pelvis, 0)[1] + 0.48 * HEAD_A], headC(pelvis, 0), 0);
  if (f >= 444) {
    const onLid = gripOn(J, sh.R, -1, [lidP[0] - 0.01 * UM, lidP[1] - 0.012 * UM], jc3[2] + 4, 0.15, LB, [-1, 0.8, -0.3]);
    const flick = arm3(J, sh.R, [onLid.W[0] - 0.05 * UM, onLid.W[1] - 0.1 * UM, jc3[2] + 0.04 * UM], [-1, 0.8, -0.3], handP("open", -1, false), { ha: -0.5 }, LB);
    const inJar = gripOn(J, sh.R, -1, [jcP[0] - 0.01 * UM, jcP[1] - 0.06 * UM], jc3[2] + 4, 0.1, LB, [-1, 0.8, -0.3]);
    const atMouth = gripOn(J, sh.R, -1, [mouth[0] - 0.07 * UM, mouth[1] + 0.03 * UM], 0.16 * UM, 0.7, LB, [-1, 0.9, -0.2]);
    let A = mixArmS(armR, onLid, sm((f - 444) / 3));
    if (f >= 449) A = mixArmS(onLid, flick, sm((f - 449) / 1.5));
    if (f >= 450) A = mixArmS(flick, inJar, dip);
    if (f >= 453) A = mixArmS(inJar, atMouth, toMouth);
    armR = A;
  }
  // the LEFT arm: rest -> the shrug -> the jar on the table -> the jar held at his chest (it is in his hand from 445)
  let armL = restArm(J, sh.L, 1, LB);
  if (shrug > 0.001) armL = mixArmS(armL, shrugA(1, sh.L), shrug);
  const tj = wPt(J, at(JAR_L, 0, JAR_H * 0.5, 0)), tk = J.k(tj[2]);
  const onTable = gripOn(J, sh.L, 1, [tj[0] + JAR_W * 0.52 * UM * tk, tj[1]], tj[2], -Math.PI * 0.5 + 0.2, LB, [1, 0.5, -0.4]);
  const atChest = gripOn(J, sh.L, 1, [jcP[0] + JAR_W * 0.52 * UM * jk, jcP[1]], jc3[2], -Math.PI * 0.5 + 0.2, LB, [1, 0.4, -0.4]);
  if (reach > 0.001) armL = mixArmS(armL, onTable, reach);
  if (carry > 0.001) armL = mixArmS(armL, atChest, carry);
  // the jar: on the table until 445, then IN his left hand (it follows the palm)
  const jarC: P2 | null = f >= 445 ? (() => { const pl = palmOf(armL), kk = armL.hk ?? 1; return [pl[0] - JAR_W * 0.52 * UM * kk, pl[1]] as P2; })() : null;
  // the face
  let e: Expr = "intent", look: P2 = [-0.75, -0.35];
  const dud = R.dud;
  if (f >= 390) { e = dud > 0.25 ? "puff" : "puzzled"; look = [-0.75, -0.35]; }
  if (R.stare > 0.4) { e = "sheepish"; look = [-0.6, 0.1]; }
  if (f >= 427) { e = "puzzled"; look = [0.2, -0.6]; }
  if (shrug > 0.3) { e = "shrug"; look = [0, 0]; }
  if (f >= 445) { e = "sly"; look = [-0.3, 0.4]; }
  // (QA-A 3/14) not the meme "pop" (giant eyeballs under his glasses + brows floating over his curls): a pleased sparkle at the easy POP
  if (f >= 449 && f < 453) { e = "hi"; look = [0.1, -0.7]; }
  if (toMouth > 0.6) { e = chew > 0.5 ? "snack" : "bliss"; look = [0, 0]; }
  const s: CrewS = {
    pelvis, lean: 0, ax: [-0.1, 0.1], bend: 0, armR, armL, overR: true, overL: true, e, look,
    headTilt: shrug > 0.01 ? 0.08 * shrug : f >= 427 && f < 446 ? -0.06 : toMouth > 0.6 ? -0.05 + 0.02 * chew : 0, headDy: 0.07 * UM * shrug + 2 * chew, ph: Math.floor(f / 2) % 2,
  };
  return { s, jarC, jk: armL.hk ?? 1, lidOn: f < 449, cookie: f >= 451 ? { at: palmOf(armR), bite: toMouth > 0.9 ? Math.min(3, Math.floor((f - 458) / 4)) : 0 } : null };
};
const cookieDraw = (p: Pen, c: P2, k: number, bites: number) => {
  const r = 0.042 * UM * k;
  const pts: P2[] = [];
  for (let i = 0; i <= 36; i++) {
    const an = (i / 36) * Math.PI * 2; let rr = r;
    for (let b = 0; b < bites; b++) { const ba = -0.6 - b * 0.55, d = Math.abs(Math.atan2(Math.sin(an - ba), Math.cos(an - ba))); if (d < 0.38) rr = Math.min(rr, r * (0.72 + 0.7 * d)); }
    pts.push([c[0] + Math.cos(an) * rr, c[1] + Math.sin(an) * rr * 0.92]);
  }
  p.poly(pts, SP_PAL.cookie, 4.4);
  for (const [qx, qy] of [[-0.35, -0.2], [0.3, 0.1], [-0.05, 0.4], [0.15, -0.4]]) p.dot(c[0] + qx * r, c[1] + qy * r, 0.14 * r, SP_PAL.cookieDk);
};

// ---------------- THE PATIENT (4) ----------------
const STOOL_TOP_Y = 0.5;
const patientState = (t: number, J: Proj) => {
  const f = F(t), Fx = fixAt(4, t), hop = Fx.hop, jig = Fx.jig;
  const bounce = hop > 0 && f < 786 ? Math.abs(Math.sin(((f - 774) / 6) * Math.PI)) * 0.05 * (1 - sm((f - 780) / 6)) : 0;
  const pelvis: P2 = [PELVIS0[0] + 0.02 * jig * UM, 975 - (STOOL_TOP_Y + 0.06 + bounce) * UM];
  const lean = 0.07 * jig;
  const sh = crewSh({ pelvis, lean });
  // the legs: the RIGHT (screen-left) foot on the floor in front of the stool; the LEFT (screen-right) up on the tyres, the ankle AT ANKLE_L
  const ak = wPt(J, at(GARAGE, ...ANKLE_L)), akP = J.pr(ak);   // (integration) ANKLE_L is GARAGE-local
  const hR: P2 = [pelvis[0] - 0.1 * UM, pelvis[1]], hL: P2 = [pelvis[0] + 0.1 * UM, pelvis[1]];
  const [kR, aR] = solveLeg(hR, [300 - 0.17 * UM, 975 - 0.06 * UM], [-0.6, 0, 1]);
  // (QA2-A3) the propped leg lies STRAIGHT along the lacing axis (body laceFrame) so the drawn sock sits exactly under the 3D lacing
  const LF = laceFrame(), up2 = J.pr(wPt(J, [LF.A[0] - 0.24 * LF.ax[0], LF.A[1] - 0.24 * LF.ax[1], LF.A[2] - 0.24 * LF.ax[2]]));
  const sockDir: P2 = (() => { const dx = up2[0] - akP[0], dy = up2[1] - akP[1], n = Math.hypot(dx, dy) || 1; return [dx / n, dy / n]; })();
  const kL: P2 = [lerp(hL[0], akP[0], 0.5) - sockDir[1] * 6, lerp(hL[1], akP[1], 0.5) - 6];
  const legs: [LegS, LegS] = [{ H: hR, K: kR, A: aR, foot: { kind: "none" } }, { H: hL, K: kL, A: akP, foot: { kind: "none" } }];
  // the arms: hands gripping the stool edge (worried) -> the bounce: open hands UP (yay) -> the jig: hands up, swaying
  // (QA2 safety) worried: both open hands on his CHEEKS (never at the stool edge by his hips: no skin shapes at hip level in C4ankle)
  const hcP = headC(pelvis, lean);
  const cheek = (sd: -1 | 1, S: P2) => armOnto(J, S, [hcP[0] + sd * 0.2 * UM, hcP[1] + 0.06 * UM], 0.1 * UM, [0, -PALM_C], -sd * 0.25, { ...handP("open", sd, true), pt: 0.1 }, [sd, 0.7, -0.2], {}, LB);
  const stoolR = cheek(-1, sh.R), stoolL = cheek(1, sh.L);
  const up = (sd: -1 | 1, S: P2, sw: number): ArmX => arm3(J, S, [S[0] + sd * 0.28 * UM + sw * 0.05 * UM, S[1] - 0.34 * UM, 0.1 * UM], [sd, 0.2, -0.4], { ...handP("open", sd, true), pt: 0.15 }, { ha: sd * 0.45 + sw * 0.15 }, LB);
  const yay = sm((f - 773) / 4);
  let armR = stoolR, armL = stoolL;
  if (yay > 0.001) { armR = mixArmS(stoolR, up(-1, sh.R, jig), yay); armL = mixArmS(stoolL, up(1, sh.L, jig), yay); }
  let e: Expr = "worry", look: P2 = [0.75, 0.55];
  if (Fx.wobble < 0.5) { e = "relieved"; look = [0.6, 0.4]; }
  if (Fx.worry < 0.4) { e = "happy"; look = [0, 0]; }
  if (yay > 0.4) { e = "laugh"; look = [0, -0.1]; }
  const s: CrewS = {
    pelvis, lean, ax: [-0.17, 0.3], bend: 0, legs, armR, armL, overR: true, overL: true, e, look, headTilt: Fx.worry > 0.5 ? 0.08 : -0.05 * jig, headDy: Fx.worry > 0.5 ? 3 : 0,
    ph: Math.floor(f / 2) % 2, shake: Fx.wobble > 0.5 ? Math.floor(f / 2) % 2 : 0,
  };
  return { s, wob: Fx.wobble > 0.05 ? 0.12 * Fx.wobble * (pair(f) > 0 ? 1 : -1) : 0, sockDir, sockLen: Math.hypot(up2[0] - akP[0], up2[1] - akP[1]), akP };
};
/** the patient's feet: the floor foot a sneaker; the propped foot = the STRIPED SOCK (the ankle band the cord laces over) + the sneaker
 *  pointing screen-right along the tyre top */
const patientFeet = (wob: number, sockDir: P2, sockLen: number) => (p: Pen, Lg: LegS, sd: number) => {
  if (sd < 0) { shoe(p, Lg.A, -1, FR.shoe, FR.shoeDk); return; }
  const A = Lg.A, r = 0.062 * UM;
  // (QA2-A3) the sock: a cream tube with red stripes laid ALONG the shin (the lacing axis), long enough for the whole lacing
  local(p, A[0], A[1], Math.atan2(sockDir[0], -sockDir[1]) + wob * 0.3, () => {
    const L = sockLen + 0.03 * UM, sock = rrect(-r, -L, r, 0.035 * UM, 0.025 * UM);
    p.poly(sock, SP_PAL.sock, 4.5);
    p.clip(sock, () => { for (let y = -L + 0.03 * UM; y < 0.02 * UM; y += 0.055 * UM) p.stroke([[-r - 4, y], [r + 4, y]], 0.014 * UM, SP_PAL.sockStripe); });
    p.poly(sock, null, 4.5);
    p.poly(rrect(-r * 1.18, -L - 0.03 * UM, r * 1.18, -L + 0.012 * UM, 0.015 * UM), SP_PAL.pants, 4.5);
  });
  local(p, A[0], A[1], wob, () => {
    // the sneaker: toes to screen-right, the sole on the tyre top
    local(p, 0.01 * UM, 0.05 * UM, 0, () => {
      p.poly([[-34, 4], [-38, -30], [-4, -36], [34, -24], [56, -8], [56, 6]], FR.shoe, 4.6);
      p.poly(rrect(-40, -2, 58, 10, 4), FR.shoeDk, 4);
      p.stroke([[-6, -28], [10, -22]], 3, rgba(INK, 0.5)); p.stroke([[4, -30], [18, -22]], 3, rgba(INK, 0.5));
    }, 0.9 * (0.24 * UM) / 104);
  });
};

/** (QA2-A3) THE LACING, drawn FLAT on the patient's sock (card units): gold shoelace X's climbing the sock (progress from body cordPose),
 *  the bar at the start, the two tails up to the crew's hands (cordPose.ends, projected: their grips land exactly there), the BIG bunny-loop
 *  bow on "parts"/"body" (766-772) with a glow pulse, and the cord's tiny face (near the chief's end, onto the knot for the bow) */
const laceDraw = (p: Pen, J: Proj, akP: P2, u: P2, f: number, Cp: CordPose, wobA: number) => {
  const g = cl01((Cp.laced - LACE_FLAT) / (1 - LACE_FLAT)), gl = p.g, Bm = gl.getTransform();
  const LAT = 0.052, S0 = 0.0, S1 = 0.2, CELLS = 2.5, W = 0.024 * UM, pulse = wob(f, 766, 1, 8);
  const E0 = J.pr(wPt(J, Cp.ends[0])), E1 = J.pr(wPt(J, Cp.ends[1]));
  let fcG: P2 = akP;
  // drawn in the SOCK's own frame (exactly the patientFeet transform: the axis = local -y) so the lacing always sits ON the sock
  local(p, akP[0], akP[1], Math.atan2(u[0], -u[1]) + wobA * 0.3, () => {
    const T = Bm.inverse().multiply(gl.getTransform()), Ti = T.inverse();
    const toL = (q: P2): P2 => { const r = Ti.transformPoint(new DOMPoint(q[0], q[1])); return [r.x, r.y]; };
    const toG = (q: P2): P2 => { const r = T.transformPoint(new DOMPoint(q[0], q[1])); return [r.x, r.y]; };
    const P = (sM: number, lat: number): P2 => [lat * UM, -sM * UM];
    // straight criss-cross diagonals (a triangle wave: clean X's, never a chain of rounded O's)
    const tri = (q: number) => { const ph = (CELLS * q) % 2; return ph < 1 ? 1 - 2 * ph : 2 * ph - 3; };
    const strandPts = (sg: number) => { const out: P2[] = [], M = Math.max(2, Math.ceil(60 * g)); for (let i = 0; i <= M; i++) { const q = (g * i) / M; out.push(P(S0 + (S1 - S0) * q, sg * LAT * tri(q))); } return out; };
    const sa = strandPts(1), sb = strandPts(-1), ta = sa[sa.length - 1], tb = sb[sb.length - 1], e0 = toL(E0), e1 = toL(E1);
    const tail = (a: P2, b: P2): P2[] => thru(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b, 10);
    const path: P2[] = [...tail(e0, ta), ...sa.slice().reverse(), ...sb, ...tail(tb, e1)];
    const line = (pts: P2[]) => {
      gl.save(); gl.globalAlpha = 0.25 + 0.4 * pulse; p.stroke(pts, W * (1.9 + 1.6 * pulse), "#ffd75a"); gl.restore();
      p.stroke(pts, W + 7, INK); p.stroke(pts, W, SP_PAL.cord); p.stroke(pts, W * 0.3, SP_PAL.cordHi);
    };
    gl.save(); gl.lineCap = "round"; gl.lineJoin = "round";
    line(path);
    // over-under: strand b re-drawn on top at the middle crossing (a woven look)
    { const seg: P2[] = []; for (let i = -4; i <= 4; i++) { const q = 0.6 + i * 0.012; if (q <= g) seg.push(P(S0 + (S1 - S0) * q, -LAT * tri(q))); } if (seg.length > 2) { p.stroke(seg, W + 7, INK); p.stroke(seg, W, SP_PAL.cord); p.stroke(seg, W * 0.3, SP_PAL.cordHi); } }
    const knot = P(S1, 0), knotG = toG(knot);
    if (Cp.bow > 0) {
      // the bunny loops: up-left + up-right on SCREEN (built in card space, mapped into the sock frame)
      const sc = Math.max(0, spring(f, 766, 0.55, 3)), Lp = 0.11 * UM * sc, Wp = 0.065 * UM * sc;
      for (const sd of [-1, 1]) {
        const d0: P2 = [sd * 0.88, -0.48], perp: P2 = [-d0[1], d0[0]], lp: P2[] = [];
        for (let i = 0; i <= 32; i++) { const ph = (i / 32) * Math.PI * 2, s2 = Math.sin(ph / 2); lp.push(toL([knotG[0] + d0[0] * Lp * s2 * s2 + perp[0] * Wp * Math.sin(ph) * s2 * 0.9, knotG[1] + d0[1] * Lp * s2 * s2 + perp[1] * Wp * Math.sin(ph) * s2 * 0.9])); }
        if (Lp > 2) line(lp);
      }
    }
    p.ell(knot[0], knot[1], W * 0.9, W * 0.9, SP_PAL.cord, 4);
    gl.restore();
    // the face: on the chief's tail near his hand -> onto the knot for the bow
    const taG = toG(ta), tl = Math.hypot(taG[0] - E0[0], taG[1] - E0[1]) || 1, along = Math.min(0.075 * UM, tl * 0.5);
    const fa: P2 = [E0[0] + ((taG[0] - E0[0]) / tl) * along, E0[1] + ((taG[1] - E0[1]) / tl) * along - 0.03 * UM], kb = sm(Cp.bow * 1.4);
    fcG = [lerp(fa[0], knotG[0], kb), lerp(fa[1], knotG[1] - 0.025 * UM, kb)];
  });
  const S = 0.135 * UM;
  gl.save(); gl.translate(fcG[0] - S / 2, fcG[1] - S / 2); gl.scale(S / FACE_PX, S / FACE_PX); drawCordFace(gl, Cp.face01); gl.restore();
};
const laceBB = (J: Proj, akP: P2, Cp: CordPose): P2[] => {
  const E0 = J.pr(wPt(J, Cp.ends[0])), E1 = J.pr(wPt(J, Cp.ends[1]));
  return [[E0[0] - 0.1 * UM, E0[1] - 0.1 * UM], [E1[0] + 0.1 * UM, E1[1] - 0.1 * UM], [akP[0] - 0.36 * UM, akP[1] - 0.36 * UM], [akP[0] + 0.3 * UM, akP[1] + 0.12 * UM]];
};

// ======================================================================================================================
// THE APE (3)
// ======================================================================================================================
const APE: Look = { skin: "#b07a52", pants: SP_PAL.fur, pantsDk: SP_PAL.furDk, shoe: "#b07a52", shoeDk: "#8a5a3a", cloth: SP_PAL.fur, clothDk: SP_PAL.furDk, cuff: SP_PAL.furDk, sleeveK: 0.93, tw: 1.12 };
const APE_K = 1.6, APEL: [number, number] = [L_UP * APE_K, L_FORE * APE_K];
/** the ape's body hangs APE_DROP below BEAN's standing pose (his long arms reach the grip above his head) */
const APE_DROP = 0.34, APE_DZ = 0.12;
const apeCard = (t: number, C: V3) => { const K = cardOf(at(apeSoles(t), 0, 0, APE_DZ), BEAN_SC * APE_SC, C); return { K, J: projector(K, C) }; };
const apeState = (t: number, J: Proj) => {
  const f = F(t), Sw = swingAt(3, t), A = apeAt(3, t), Gw = wPt(J, Sw.grip), G: P2 = [Gw[0], Gw[1]], ang = Sw.ang;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + APE_DROP * UM];
  const sh = crewSh({ pelvis, lean: 0 });
  // both fists ON the vine: the screen-left hand above (it keeps the grip), the screen-right hand at the grip (lets go 505-511)
  const vineUp: P2 = [0, -1];
  const upP: P2 = [G[0] + vineUp[0] * 0.085 * UM, G[1] + vineUp[1] * 0.085 * UM];
  const gripR = gripOn(J, sh.R, -1, upP, Gw[2] + 3, 0.12, APEL, [-1, 0.3, -0.4], true);
  const gripL = gripOn(J, sh.L, 1, G, Gw[2] + 6, -0.12, APEL, [1, 0.3, -0.4], true);
  // the free hand: lets go (open, out to the side) -> on the mango (MANGO_L in the unrotated card) -> the mango at his mouth
  const hc = headC(pelvis, 0), mouth: P2 = [hc[0], hc[1] + 0.5 * HEAD_A];
  const mw = wPt(J, at(JUNGLE, ...MANGO_L)), mP = rotAbout([mw[0], mw[1]], G, ang);   // (integration) MANGO_L is JUNGLE-local
  const out = arm3(J, sh.L, [sh.L[0] + 0.42 * APE_K * UM / 1.4, sh.L[1] - 0.25 * UM, 0.1 * UM], [1, 0.4, -0.3], handP("open", 1, true), { ha: 0.9 }, APEL);
  const onMango = gripOn(J, sh.L, 1, mP, mw[2], 0.6, APEL, [1, 0.6, -0.3], true);
  const atMouth = gripOn(J, sh.L, 1, [mouth[0] + 0.1 * UM, mouth[1] + 0.07 * UM], 0.2 * UM, -0.5, APEL, [1, 0.9, -0.2], true);
  let armL = gripL;
  const let1 = sm(A.oneArm), pl = sm(A.mango), eat = sm((f - 516) / 8);
  if (let1 > 0.001) armL = mixArmS(gripL, out, let1);
  if (pl > 0.001) armL = mixArmS(armL, onMango, pl);
  if (eat > 0.001) armL = mixArmS(onMango, atMouth, eat);
  // the legs: (QA-B 15) TUCKED like a swinging monkey (knees up + out, the feet off the floor), trailing the swing (never standing)
  const tr = -Sw.vel * 9, kick = 0.04 * Math.sin(f * 0.25);
  const lg = (sd: number, x: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], Ap: P2 = [300 + (x * 1.3 + tr * 0.35) * UM, pelvis[1] + (0.27 - Math.abs(tr) * 0.04) * UM + kick * sd * UM * 0.3];
    const [K, A2] = solveLeg(H, Ap, [sd, -0.2, 0.8]);
    return { H, K, A: A2, foot: { kind: "none" } };
  };
  let e: Expr = "wheee", look: P2 = [0.3 * Math.sign(Sw.vel), 0];
  if (f >= 505 && f < 516) { e = "eureka"; look = [0.8, -0.3]; }
  if (eat > 0.3) { e = "bliss"; look = [0, 0]; }
  if (f >= 523 && f < 529) { e = "gasp"; look = [0.3, 0.3]; }
  if (f >= 529) { e = A.chew > 0.2 ? "snack" : "bliss"; look = [0, 0]; }
  const s: CrewS = { pelvis, lean: 0, ax: [-0.1, 0.1], bend: 0, legs: [lg(-1, -0.14), lg(1, 0.14)], armR: gripR, armL, overR: false, overL: false, e, look, headTilt: -0.15 * ang, headDy: f >= 529 ? 2 * Math.max(0, A.chew) : 0, ph: Math.floor(f / 2) % 2 };
  return { s, G, ang, mango: pl > 0.5 ? palmOf(armL) : null, mk: armL.hk ?? 1, bite: f >= 528, glow: A.glow };
};
const apeTorso = () => (p: Pen) => (top: number, tc: P2) => { p.ell(tc[0], tc[1] + 0.04 * UM, TORSO_RX * 0.72, TORSO_RY * 0.78, SP_PAL.furLt, 0); void top; };
const apeHead = (p: Pen, a: number) => {
  // the fur tuft + the brow ridge shading; the face mask is under the face (drawn in apeFace)
  for (const [x, y, r] of [[-0.18, -1.02, 0.16], [0.02, -1.1, 0.18], [0.2, -1.0, 0.15]] as [number, number, number][]) p.ell(x * a, y * a, r * a, r * a * 0.9, SP_PAL.furDk, 4);
};
/** the ape head (replaces crewHead): a fur blob, big ears, the light face mask (heart-shaped), the face drawn on the mask */
const apeFaceHead = (p: Pen, a: number, e: Expr, look: P2, lt: number) => {
  for (const sd of [-1, 1]) { p.ell(sd * 1.02 * a, -0.02 * a, 0.24 * a, 0.27 * a, SP_PAL.fur, 4.5); p.ell(sd * 1.02 * a, -0.02 * a, 0.13 * a, 0.16 * a, SP_PAL.furLt, 0); }
  const hp = blobPts(0, 0, headBlob(83, a, 0));
  p.shadedFill(hp, SP_PAL.fur, SP_PAL.furDk, lt, a, 0.4);
  p.inkRing(hp, 5.4, 7, 0.4);
  const mask: P2[] = [...thru([0, -0.38 * a], [-0.95 * a, -0.62 * a], [-0.78 * a, 0.3 * a], 14), ...thru([-0.78 * a, 0.3 * a], [0, 1.0 * a], [0.78 * a, 0.3 * a], 14).slice(1), ...thru([0.78 * a, 0.3 * a], [0.95 * a, -0.62 * a], [0, -0.38 * a], 14).slice(1)];
  p.poly(mask, SP_PAL.furLt, 3.6);
  face(p, { e, look, k: 1 }, a, SP_PAL.furLt, 0, { nose: "#5a3420", browW: 1.4, noBlush: true });
};
/** the gold tendon on the gripping wrist (the ancestor's proof): a glowing line along the inner forearm by the wrist */
const apeTendon = (p: Pen, A: ArmX, glow: number) => {
  const W: P2 = [A.W[0], A.W[1]], E: P2 = [A.E[0], A.E[1]], d = Math.hypot(E[0] - W[0], E[1] - W[1]) || 1, v: P2 = [(E[0] - W[0]) / d, (E[1] - W[1]) / d];
  const a: P2 = [W[0] + v[0] * 0.02 * UM, W[1] + v[1] * 0.02 * UM], b: P2 = [W[0] + v[0] * 0.2 * UM, W[1] + v[1] * 0.2 * UM];
  const g = p.g; g.save(); g.lineCap = "round";
  // (QA2-B10) a THIN bright cord along the inner wrist + a soft halo (never a capsule / bracelet)
  for (const [w, al] of [[30, 0.16], [18, 0.26], [10, 0.4]] as [number, number][]) { g.globalAlpha = al * cl01(glow - 0.2); p.stroke([a, b], w, SP_PAL.cordGlow); }
  g.globalAlpha = 1;
  p.stroke([a, b], 4.6, SP_PAL.cordDk); p.stroke([a, b], 3, SP_PAL.cord); p.stroke([a, b], 1.2, SP_PAL.cordHi);
  g.restore();
};
/** (QA2-B12) the mango reads at phone size (about 2x) */
const MANGO_K = 1.75;
const mangoDraw = (p: Pen, c: P2, k: number, bite: boolean, stem: boolean) => {
  const r = 0.06 * UM * k;
  if (stem) { p.stroke([[c[0], c[1] - r * 0.9], [c[0] + r * 0.1, c[1] - r * 1.7]], 0.012 * UM * k + 6, INK); p.stroke([[c[0], c[1] - r * 0.9], [c[0] + r * 0.1, c[1] - r * 1.7]], 0.012 * UM * k, SP_PAL.vineDk); }
  const pts: P2[] = [];
  for (let i = 0; i <= 40; i++) {
    const an = (i / 40) * Math.PI * 2; let rr = r * (1 + 0.12 * Math.cos(an - 0.6));
    if (bite) { const d = Math.abs(Math.atan2(Math.sin(an + 2.3), Math.cos(an + 2.3))); if (d < 0.55) rr *= 0.62 + 0.55 * d + 0.05 * Math.sin(i * 2.7); }
    pts.push([c[0] + Math.cos(an) * rr * 0.86, c[1] + Math.sin(an) * rr]);
  }
  p.poly(pts, SP_PAL.mango, 4.6);
  p.clip(pts, () => { p.ell(c[0] + r * 0.35, c[1] + r * 0.35, r * 0.7, r * 0.6, rgba("#e0602a", 0.45), 0); if (bite) p.ell(c[0] - r * 0.62, c[1] - r * 0.6, r * 0.42, r * 0.42, "#ffd040", 0); });
  p.ell(c[0] - r * 0.3, c[1] - r * 0.35, r * 0.25, r * 0.14, rgba(SP_PAL.mangoHi, 0.9), 0, 0, 360, -40);
  if (stem) local(p, c[0] + r * 0.2, c[1] - r * 1.45, 0.6, () => p.poly([[0, 0], [r * 0.5, -r * 0.3], [r * 1.1, 0], [r * 0.5, r * 0.25]], SP_PAL.mangoLeaf, 3.4));
};

// ======================================================================================================================
// THE CHIEF + THE NURSE (4 + 5)
// ======================================================================================================================
const CH: Look = { skin: "#f0c09a", pants: SP_PAL.scrubs, pantsDk: SP_PAL.scrubsDk, shoe: "#f4f4f4", shoeDk: "#c8c8d0", cloth: SP_PAL.scrubs, clothDk: SP_PAL.scrubsDk, cuff: SP_PAL.scrubsDk, sleeveK: 0.42 };
const NU: Look = { ...CH, skin: "#c88a62", shoe: "#ff9ab8", shoeDk: "#d0607e" };
const CREW_K = 1.2, CRL: [number, number] = [L_UP * CREW_K, L_FORE * CREW_K];
const CH_SC = 1.04, NU_SC = 0.94;
const scrubTorso = (p: Pen) => (top: number, tc: P2) => {
  // the V-neck + the chequered pit-crew stripe across the chest + a pocket
  p.poly([[tc[0] - 0.08 * UM, top - 8], [tc[0] + 0.08 * UM, top - 8], [tc[0], top + 0.13 * UM]], mul(SP_PAL.scrubs, [0.8, 0.8, 0.8]), 3.4);
  const y0 = top + 0.17 * UM, h = 0.055 * UM, n = 12, w0 = tc[0] - 0.26 * UM, cw = (0.52 * UM) / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) p.poly(rrect(w0 + i * cw, y0 + j * h / 2, w0 + (i + 1) * cw, y0 + (j + 1) * h / 2, 0), (i + j) % 2 ? SP_PAL.check : SP_PAL.checkB, 0);
  p.stroke([[w0, y0], [w0 + 0.52 * UM, y0]], 3, INK); p.stroke([[w0, y0 + h], [w0 + 0.52 * UM, y0 + h]], 3, INK);
  p.poly(rrect(tc[0] + 0.05 * UM, y0 + h + 0.03 * UM, tc[0] + 0.14 * UM, y0 + h + 0.11 * UM, 4), mul(SP_PAL.scrubs, [0.92, 0.92, 0.92]), 3);
};
/** the surgical cap: a puffy bouffant over the crown, tied at the back (col), the edge band over the brow */
const surgCap = (p: Pen, a: number, col: string, dots = false) => {
  const cap: P2[] = [...thru([-1.04 * a, -0.25 * a], [-0.98 * a, -1.38 * a], [0.06 * a, -1.34 * a], 14), ...thru([0.06 * a, -1.34 * a], [1.06 * a, -1.3 * a], [1.04 * a, -0.25 * a], 14).slice(1)];
  p.poly(cap, col, 4.6);
  p.clip(cap, () => {
    if (dots) for (let i = 0; i < 14; i++) p.dot((-0.8 + (i % 5) * 0.4 + (Math.floor(i / 5) % 2) * 0.2) * a, (-1.15 + Math.floor(i / 5) * 0.28) * a, 0.05 * a, rgba(WHITE, 0.6));
    p.ell(-0.35 * a, -1.05 * a, 0.35 * a, 0.12 * a, rgba(WHITE, 0.3), 0);
  });
  p.poly(rrect(-1.06 * a, -0.42 * a, 1.06 * a, -0.24 * a, 0.08 * a), mul(col, [0.85, 0.85, 0.85]), 4.2);
};
const moustache = (p: Pen, a: number) => {
  for (const sd of [-1, 1]) p.poly([...thru([0, 0.3 * a], [sd * 0.3 * a, 0.22 * a], [sd * 0.55 * a, 0.42 * a], 10), ...thru([sd * 0.55 * a, 0.42 * a], [sd * 0.32 * a, 0.42 * a], [0, 0.4 * a], 8).slice(1)], SP_PAL.moustache, 4.2);
};
const chiefDress = (sweat: number, ph: number) => (p: Pen) => (a: number) => { surgCap(p, a, SP_PAL.cap); moustache(p, a); sweatDrops(p, a, sweat, ph); };
const nurseDress = (p: Pen) => (a: number) => { bobHair(p, a, "#2a1a14"); surgCap(p, a, SP_PAL.nurseCap, true); };
/** the crew card dz (toward the shelf) while they reach the hammock (698-724: the cord rests ~0.6 m deeper than their path) */
const crewDz = (f: number) => -0.24 * sm((f - 696) / 8) * (1 - sm((f - 716) / 8));
/** (cast-side, see the report) the chief stands CHIEF_BTN_DX screen-right of his path at the button (the button reads beside him, not behind
 *  his head); the nurse laces from BESIDE the patient (screen-left, level with the ankle), not between him and the lens; the patient's card
 *  sits PATIENT_DZ toward the lens (his propped foot draws over the tyre stack) */
const CHIEF_BTN_DX = 0.3, PATIENT_DZ = 0.3, NURSE_LACE: V3 = [GARAGE[0] - 1.66, 0, GARAGE[2] + 0.62];
/** (integration) the nurse draws AT her story soles: story's NURSE_PATH now ends screen-right of the tyres, in front (the chief laces from
 *  BEHIND the ankle): the old NURSE_LACE spot put her behind the patient's head + crossed the chief's carry path */
const nurseDraw = (t: number, dz: number): V3 => { const N = nurseSoles(4, t); return [N[0], 0, N[2] + dz]; };
void NURSE_LACE;
const crewMoving = (P: (f: number) => V3, f: number) => { const a = P(f - 1), b = P(f + 1); return Math.hypot(b[0] - a[0], b[2] - a[2]) / 2; };
type CrewOut = { s: CrewS; sweat: number; extra: P2[]; front?: (p: Pen) => void; top?: (p: Pen) => void; noLegs?: boolean };
const chiefState4 = (t: number, J: Proj, dz: number): CrewOut => {
  const f = F(t), Tn = turnAt(4, t), Cs = cordStateAt(4, t), Co = cordAt(4, t), Bt = buttonAt(4, t);
  const sp = crewMoving((ff) => chiefSoles(4, ff / FPS), f);
  const sneak = f < 578 ? 1 : 0, walking = sp > 0.004;
  const ph = sneak ? (f - 556) / 11 : f / 14;
  const crouch = 0.6 * sm((f - 740) / 5) * (1 - sm((f - 774) / 6));
  const slapJolt = Tn.slap;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + (0.05 * sneak + 0.16 * crouch + 0.02 * slapJolt) * UM];
  const lean = sneak ? 0.04 * Math.sin(ph * Math.PI * 2) : 0;
  const sh = crewSh({ pelvis, lean });
  const lift = sneak ? stepLift(ph, 0.11) : walking ? stepLift(ph, 0.05) : ([0, 0] as [number, number]);
  // the arms: rest; the SNEAK paws (open hands drooping at chest height, elbows out); the hover + SLAP (his RIGHT palm on the button); the
  // shield (the LEFT flat hand over his brows); the grab / carry / lace (his hands ON cord end 0); proud fists on his waist after the bow
  let armR = restArm(J, sh.R, -1, CRL, 0.02), armL = restArm(J, sh.L, 1, CRL, 0.02);
  const paw = (sd: -1 | 1, S: P2): ArmX => arm3(J, S, [S[0] + sd * 0.12 * UM, S[1] + 0.12 * UM, 0.2 * UM], [sd, 0.6, -0.2], handP("rest", sd, false), { ha: sd * 0.3 + Math.PI }, CRL);
  if (f < 586) { const k = sneak ? 1 : 1 - sm((f - 578) / 4); if (k > 0.001) { armR = mixArmS(armR, paw(-1, sh.R), k); armL = mixArmS(armL, paw(1, sh.L), k); } }
  const bw = wPt(J, Bt.C), bP: P2 = [bw[0], bw[1]];
  const flatOn = (z: number) => armOnto(J, sh.R, bP, z, [0, -PALM_C], 0.25, { ...handP("flat", -1, false) }, [-1, 0.6, -0.5], {}, CRL);
  // (QA2-B20) anticipation: the flat hand hovers HIGH above the button (578-583, a little wind-up), then WHACKS down on 585
  const hoverAt = (dy: number) => armOnto(J, sh.R, [bP[0] - 0.02 * UM, bP[1] - dy * UM], bw[2] + 0.1 * UM, [0, -PALM_C], 0.25, { ...handP("flat", -1, false) }, [-1, 0.6, -0.5], {}, CRL);
  const hover = hoverAt(0.3 + 0.08 * sm((f - 579) / 4)), press = flatOn(bw[2] + 2);
  if (f >= 574 && f < 600) {
    const u = sm((f - 574) / 5);
    let A = mixArmS(armR, hover, u);
    if (f >= 583) A = mixArmS(hover, press, f >= 585 ? 1 : (f - 583) / 2.4);
    if (f >= 592) A = mixArmS(press, restArm(J, sh.R, -1, CRL, 0.02), sm((f - 592) / 6));
    armR = A;
  }
  const shield = Tn.shield;
  if (shield > 0.001) {
    const hc = headC(pelvis, lean);
    armL = mixArmS(armL, armOnto(J, sh.L, [hc[0] + 0.02 * UM, hc[1] - 0.62 * HEAD_A], 0.2 * UM, [0, -PALM_C], -Math.PI * 0.5 - 0.1, handP("flat", 1, false), [1, 0.8, -0.3], {}, CRL), sm(shield));
  }
  // the cord end 0 (body): from the grab on, his RIGHT-of-screen hand (sd +1) is ON it; the other hand steadies the cord just inside
  const holdK = f < 708 ? sm((f - 700) / 8) : 1, release = sm((f - 772) / 6);
  if (f >= 700 && f < 790) {
    // (QA2-A6) ONE arm per end, FIXED (no side flips): the chief's screen-right arm on end 0 (the end on his nurse side); the other arm
    // stays free at his side (never across his belly). At the lace his hand comes from ABOVE the shoe (elbow up + out).
    const e0 = wPt(J, Co.ends[0]), e0P: P2 = [e0[0], e0[1]];
    const lc = sm((f - 740) / 6), g1 = gripOn(J, sh.L, 1, e0P, e0[2], -1.2 - 1.7 * lc, CRL, [1, 0.6 - 1.2 * lc, -0.3]);
    armL = mixArmS(armL, g1, holdK);
    // the lace: his other hand ALSO on the same tail (a two-handed tug, both hands high over the shin: no hand hangs down by the leg)
    const k2 = sm((f - 744) / 5);
    if (k2 > 0.001) {
      const Q = wPt(J, [lerp(Co.ends[0][0], Co.knot[0], 0.3), lerp(Co.ends[0][1], Co.knot[1], 0.3), lerp(Co.ends[0][2], Co.knot[2], 0.3)]);
      armR = mixArmS(armR, gripOn(J, sh.R, -1, [Q[0], Q[1]], Q[2], 2.9, CRL, [-1, -0.5, -0.3]), k2);
    }
  }
  // the release: a "ta-da!" (open hands up beside his shoulders), then proud fists on his waist
  const tada = (sd: -1 | 1, S: P2): ArmX => arm3(J, S, [S[0] + sd * 0.3 * UM, S[1] - 0.22 * UM, 0.12 * UM], [sd, 0.4, -0.3], { ...handP("open", sd, true), pt: 0.12 }, { ha: sd * 0.45 }, CRL);
  if (release > 0.001) { armR = mixArmS(armR, tada(-1, sh.R), release); armL = mixArmS(armL, tada(1, sh.L), release); }
  { const hp = sm((f - 786) / 6); if (hp > 0.001) { armR = mixArmS(armR, hipArm(J, sh.R, -1, pelvis, CRL), hp); armL = mixArmS(armL, hipArm(J, sh.L, 1, pelvis, CRL), hp); } }
  // the face
  let e: Expr = "sneaky", look: P2 = [0.6 * Math.sin(f * 0.18), 0.1];
  if (Tn.hover > 0.3) { e = "sly"; look = [0, 0]; }
  if (slapJolt > 0.3) { e = "startle"; look = [-0.5, -0.4]; }
  if (shield > 0.3) { e = "wince"; look = [-0.4, -0.2]; }
  if (Tn.grin > 0.3) { e = "grin"; look = [-0.3, 0]; }
  if (f >= 690) { e = "determined"; look = [0.7, 0.2]; }
  if (Cs.grab > 0.2 && f < 742) { e = "grin"; look = [0.6, 0.3]; }
  if (f >= 742 && f < 772) { e = "intent"; look = [-0.7, 0.6]; }
  if (f >= 772) { e = "proud"; look = [0, 0]; }
  const bowK = f >= 778 && f < 796 ? Math.sin(((f - 778) / 18) * Math.PI) : 0;
  void dz;
  return {
    s: { pelvis, lean, ax: [-0.12, 0.12], bend: 0.35 * crouch, lift, armR, armL, overR: true, overL: true, e, look, headTilt: (shield > 0.3 ? -0.06 : 0) + (sneak ? 0.04 * Math.sin(ph * Math.PI * 2) : 0), headDy: 0.06 * UM * bowK, ph: Math.floor(f / 2) % 2 },
    sweat: 0, extra: [],
  };
};
const nurseState4 = (t: number, J: Proj): CrewOut => {
  const f = F(t), Cs = cordStateAt(4, t), Co = cordAt(4, t);
  const sp = crewMoving((ff) => nurseSoles(4, ff / FPS), f), walking = sp > 0.004, zip = f >= 688 && f < 698;
  // (QA2-A2) she laces STANDING beside the tyre stack (a slight bend), reaching DOWN to the shoe: her face stays above the close-up
  const crouch = sm((f - 740) / 5) * (1 - sm((f - 774) / 6));
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + (0.03 * crouch) * UM];
  const lean = zip ? -0.18 * Math.sin(((f - 688) / 10) * Math.PI) : 0;
  const sh = crewSh({ pelvis, lean });
  const lift: [number, number] = zip ? [0.12, 0.02] : walking ? stepLift(f / 14, 0.05) : [0, 0];
  let armR = restArm(J, sh.R, -1, CRL, 0.02, zip ? 0.12 : 0), armL = restArm(J, sh.L, 1, CRL, 0.02, zip ? -0.1 : 0);
  const holdK = f < 708 ? sm((f - 700) / 8) : 1, release = sm((f - 772) / 6);
  if (f >= 700 && f < 790) {
    // (QA2-A2/A6) ONE arm, FIXED: the nurse's screen-left arm on end 1 (her chief side); the other arm free. At the lace she crouches
    // right of the tyre stack and her hand comes DOWN onto the shoe from above (elbow up), never near his lap.
    const e1 = wPt(J, Co.ends[1]), e1P: P2 = [e1[0], e1[1]];
    const lc = sm((f - 740) / 6), g1 = gripOn(J, sh.R, -1, e1P, e1[2], 1.2 + 2.4 * lc, CRL, [-1, 0.6 - 1.2 * lc, -0.3]);
    armR = mixArmS(armR, g1, holdK);
  }
  const tada = (sd: -1 | 1, S: P2): ArmX => arm3(J, S, [S[0] + sd * 0.3 * UM, S[1] - 0.22 * UM, 0.12 * UM], [sd, 0.4, -0.3], { ...handP("open", sd, true), pt: 0.12 }, { ha: sd * 0.45 }, CRL);
  if (release > 0.001) { armR = mixArmS(armR, tada(-1, sh.R), release); armL = mixArmS(armL, tada(1, sh.L), release); }
  { const hp = sm((f - 788) / 6); if (hp > 0.001) { armR = mixArmS(armR, hipArm(J, sh.R, -1, pelvis, CRL), hp); armL = mixArmS(armL, hipArm(J, sh.L, 1, pelvis, CRL), hp); } }
  let e: Expr = "determined", look: P2 = [-0.6, 0.2];
  if (zip) e = "wheee";
  if (Cs.grab > 0.2 && f < 742) { e = "grin"; look = [-0.6, 0.3]; }
  if (f >= 742 && f < 772) { e = "intent"; look = [0.6, 0.6]; }
  if (f >= 772) { e = "happy"; look = [0, 0]; }
  const bowK = f >= 780 && f < 797 ? Math.sin(((f - 780) / 17) * Math.PI) : 0;
  return { s: { pelvis, lean, ax: [-0.11, 0.11], bend: 0.35 * crouch, lift, armR, armL, overR: true, overL: true, e, look, headTilt: 0, headDy: 0.06 * UM * bowK, ph: Math.floor(f / 2) % 2 }, sweat: 0, extra: [] };
};
// ---------------- THE PEEK (5): basket + tape measure, raised over the hedge ----------------
const basketDraw = (p: Pen, c: P2, k: number) => {
  const w = 0.3 * UM * k, h = 0.16 * UM * k;
  p.stroke(thru([c[0] - w * 0.38, c[1] - h * 0.4], [c[0], c[1] - h * 1.5], [c[0] + w * 0.38, c[1] - h * 0.4], 12), 0.02 * UM * k + 8, INK);
  p.stroke(thru([c[0] - w * 0.38, c[1] - h * 0.4], [c[0], c[1] - h * 1.5], [c[0] + w * 0.38, c[1] - h * 0.4], 12), 0.02 * UM * k, mul(SP_PAL.basket, [0.85, 0.85, 0.85]));
  const b: P2[] = [[c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] - h / 2], [c[0] + w * 0.4, c[1] + h / 2], [c[0] - w * 0.4, c[1] + h / 2]];
  p.poly(b, SP_PAL.basket, 4.6);
  p.clip(b, () => { for (let i = -4; i <= 4; i++) p.stroke([[c[0] + i * w * 0.11, c[1] - h], [c[0] + i * w * 0.09, c[1] + h]], 3, rgba(INK, 0.3)); p.stroke([[c[0] - w, c[1]], [c[0] + w, c[1]]], 3, rgba(INK, 0.3)); });
  p.poly(rrect(c[0] - w * 0.53, c[1] - h * 0.6, c[0] + w * 0.53, c[1] - h * 0.38, 4), mul(SP_PAL.basket, [0.85, 0.85, 0.85]), 4);
};
const tapeDraw = (p: Pen, a: P2, b: P2, k: number) => {
  const r = 0.085 * UM * k;
  p.stroke([a, b], 0.04 * UM * k + 7, INK); p.stroke([a, b], 0.04 * UM * k, SP_PAL.tape);
  const n = Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / (0.04 * UM * k));
  for (let i = 1; i < n; i++) { const u = i / n, q = mixP(a, b, u); p.stroke([[q[0], q[1] - 0.012 * UM * k], [q[0], q[1] + (i % 2 ? 0 : 0.008) * UM * k]], 2.5, INK); }
  p.poly(rrect(a[0] - r, a[1] - r, a[0] + r, a[1] + r, r * 0.35), SP_PAL.tape, 4.5);
  p.ell(a[0], a[1], r * 0.45, r * 0.45, mul(SP_PAL.tape, [0.8, 0.8, 0.8]), 3);
};
const peekState = (who: "chief" | "nurse", t: number, J: Proj): CrewOut => {
  const f = F(t), M = memeAt(5, t), pk = sm(M.peek);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]];
  const sh = crewSh({ pelvis, lean: 0 });
  const hold = sm((f - 868) / 6);
  let armR = restArm(J, sh.R, -1, CRL), armL = restArm(J, sh.L, 1, CRL);
  let front: ((p: Pen) => void) | undefined, top: ((p: Pen) => void) | undefined;
  if (who === "chief") {
    // (QA2-B17) the shopping basket RAISED high over his cap by its handle (his whole face clear, never hidden behind BEAN's head)
    const hk = J.k(0.18 * UM), c: P2 = [300 + 0.1 * UM, 975 - (1.72 + 0.05 * hold) * UM];
    const gR = gripOn(J, sh.R, -1, [c[0] - 0.14 * UM * hk, c[1] - 0.03 * UM], 0.18 * UM, 0.35, CRL, [-1, 0.6, -0.3]);
    armR = gR;
    top = (p) => basketDraw(p, c, hk);
    void front;
  } else {
    // (QA2-B17) a BIG yellow tape reel raised beside her face (screen-right), the stiff tape shooting up + out toward BEAN (never over a face)
    const a: P2 = [300 + 0.3 * UM, 975 - 1.66 * UM], ext = 0.1 + 0.3 * hold, b: P2 = [a[0] - 0.25 * ext * UM, a[1] - ext * UM];
    const gL = gripOn(J, sh.L, 1, [a[0], a[1] + 0.05 * UM], 0.18 * UM, -0.2, CRL, [1, 0.6, -0.3]);
    armL = gL;
    top = (p) => tapeDraw(p, a, b, J.k(0.18 * UM));
  }
  const e: Expr = f < 874 ? "sly" : "sneaky", look: P2 = [-0.85, 0.15];
  void pk;
  // (QA2-B17) the raised arms run BEHIND the heads (never across a face); the basket / the reel draw on top
  return { s: { pelvis, lean: 0, ax: [-0.11, 0.11], bend: 0, armR, armL, overR: false, overL: false, e, look, headTilt: who === "chief" ? 0.06 : -0.06, headDy: 0, ph: Math.floor(f / 2) % 2 }, sweat: 0, extra: [], top, noLegs: true };
};

// ======================================================================================================================
// THE CONTRACT HELPERS + spChars
// ======================================================================================================================
/** the head centre (world) of a supporting character: who friend | row (i) | ape | chief | nurse */
export const spCharHead = (id: number, t: number, who: string, i = 0): V3 => {
  const head = (K: ReturnType<typeof cardOf>, s: CrewS) => unitW(K, crewHc(s));
  const Cf: V3 = [0, 1.4, 6];
  if (who === "row" && id === 2) { const O = rowSoles(i), K = cardOf(O, BEAN_SC * (FOLK[i]?.sc ?? 1), Cf); return at(O, 0, 1.32 * (FOLK[i]?.sc ?? 1), 0.02); void K; void head; }
  if (who === "friend") return id === 4 ? at(friendSoles(4, t), 0, STOOL_TOP_Y + 0.83, 0.02) : at(friendSoles(2, t), 0, 1.32, 0.02);
  if (who === "ape") { const g = swingAt(3, t).grip; return at(g, 0, -1.42 + 1.32 - APE_DROP, APE_DZ); }
  if (who === "chief") return at(chiefSoles(id, t), 0, 1.32 * CH_SC, 0.02);
  if (who === "nurse") return at(nurseSoles(id, t), 0, 1.32 * NU_SC, 0.02);
  return at(rowSoles(i), 0, 1.32, 0.02);
};
/** (fx) the ape's mango (world) once plucked, else null; and the cord-face etc. are body's */
export const mangoAt = (id: number, t: number, C: V3): V3 | null => {
  if (id !== 3) return null;
  const { K, J } = apeCard(t, C), A = apeState(t, J);
  if (!A.mango) return null;
  const q = rotAbout(A.mango, A.G, -A.ang);
  return unitW(K, q);
};
const eatK = (f: number) => sm((f - 516) / 8);
const rotBB = (pts: P2[], G: P2, ang: number, m: number): BB => bbOf(pts.map((q) => rotAbout(q, G, -ang)), m);

export const spChars = (P: Place[], B: CamB, id: number, t: number, C: V3) => {
  const f = F(t), lt = -2.3;
  if (id === 2) {
    for (let i = 0; i < ROW_N; i++) {
      if (i === FRIEND_I || i === ROW_BEAN) continue;
      const Fk = FOLK[i];
      if (!Fk) continue;
      const K = cardOf(rowSoles(i), BEAN_SC * Fk.sc, C), J = projector(K, C), s = folkState(i, t, J);
      const key = fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL), te: rowAt(2, t).test(i) });
      windowed(P, B, `row${i}|${key}`, K, crewBB(s), (p) => drawCrew(p, s, Fk.L, lt, Fk.seed, Fk.detail(p), (a) => Fk.hair(p, a)), { shadow: true, cap: 1024 });
    }
    // THE FRIEND (the lineup's 7th) + the jar + the lid
    const { K, J } = friendCard2(C), Fs = friendState2(t, J), s = Fs.s;
    const key = fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL), jar: Fs.jarC, lid: Fs.lidOn, ck: Fs.cookie, te: rowAt(2, t).test(FRIEND_I) });
    const extra: P2[] = Fs.jarC ? [[Fs.jarC[0] - 0.1 * UM, Fs.jarC[1] - 0.14 * UM], [Fs.jarC[0] + 0.1 * UM, Fs.jarC[1] + 0.12 * UM]] : [];
    windowed(P, B, `friend|${key}`, K, crewBB(s, extra), (p) => drawCrew(p, s, FR, lt, 71, friendTorso(p), (a) => friendHair(p, a), {
      front: (q) => { if (Fs.jarC) jarDraw(q, Fs.jarC, Fs.jk, Fs.lidOn, Fs.cookie ? 2 : 3); },
      top: (q) => { if (Fs.cookie) cookieDraw(q, [Fs.cookie.at[0], Fs.cookie.at[1] - 0.03 * UM], 1, Fs.cookie.bite); },
    }), { shadow: true, cap: 1280 });
    // the jar on the table (until he picks it up)
    if (f < 445) {
      const Kj = cardOf([JAR_L[0], JAR_L[1], JAR_L[2]], BEAN_SC, C), c = mU(0, JAR_H / 2);
      windowed(P, B, `jar|table`, Kj, [c[0] - 0.12 * UM, c[1] - 0.14 * UM, c[0] + 0.12 * UM, 980], (p) => jarDraw(p, c, 1, true), { cap: 512 });
    }
    // the lid: flipping up + landing on the table (449+)
    if (f >= 449) {
      const L = lidFlight(C, f), Kl = cardOf(L.P, BEAN_SC, C), c = mU(0, 0);
      windowed(P, B, `lid|${L.on ? "on" : Math.round(L.spin * 20)}`, Kl, [c[0] - 0.1 * UM, c[1] - 0.08 * UM, c[0] + 0.1 * UM, c[1] + 0.05 * UM], (p) => lidDraw(p, [c[0], c[1] - 0.02 * UM], 1, L.spin), { cap: 512 });
    }
  }
  if (id === 3) {
    const { K, J } = apeCard(t, C), A = apeState(t, J), s = A.s;
    const key = fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL), G: A.G, ang: A.ang, m: A.mango, b: A.bite, gl: A.glow });
    const hc = crewHc(s), pts: P2[] = [[hc[0], hc[1] - 1.5 * HEAD_A], [hc[0] - 1.45 * HEAD_A, hc[1]], [hc[0] + 1.45 * HEAD_A, hc[1]], A.G, [A.G[0], A.G[1] - 0.15 * UM]];
    for (const Ar of [s.armR, s.armL]) pts.push([Ar.E[0], Ar.E[1]], [Ar.W[0] - 0.17 * UM, Ar.W[1] - 0.2 * UM], [Ar.W[0] + 0.17 * UM, Ar.W[1] + 0.12 * UM]);
    for (const Lg of s.legs!) pts.push([Lg.A[0] - 0.16 * UM, Lg.A[1] + 0.1 * UM], [Lg.A[0] + 0.16 * UM, Lg.A[1] + 0.1 * UM], Lg.K);
    if (A.mango) pts.push([A.mango[0] - 0.17 * UM, A.mango[1] - 0.2 * UM], [A.mango[0] + 0.17 * UM, A.mango[1] + 0.16 * UM]);
    const bb = rotBB(pts, A.G, A.ang, 0.1 * UM);
    windowed(P, B, `ape|${key}`, K, bb, (p) => {
      p.g.save(); p.g.translate(A.G[0], A.G[1]); p.g.rotate(-A.ang); p.g.translate(-A.G[0], -A.G[1]);
      drawCrew(p, { ...s, e: s.e }, APE, lt, 83, apeTorso()(p), (a) => apeHead(p, a), {
        feet: (q, Lg, sd) => local(q, Lg.A[0], Lg.A[1] + 0.02 * UM, sd * 0.3, () => { q.ell(sd * 0.03 * UM, 0.02 * UM, 0.075 * UM, 0.045 * UM, APE.skin, 4.5); for (const tx of [-0.04, 0, 0.04]) q.ell(sd * (0.06 * UM) + tx * UM, 0.055 * UM, 0.018 * UM, 0.016 * UM, APE.skin, 3); }),
        top: (q) => { apeTendon(q, s.armR, A.glow); if (A.mango) mangoDraw(q, [A.mango[0] - 0.005 * UM, A.mango[1] - 0.04 * UM], A.mk * MANGO_K, A.bite, false); },
      });
      // the ape's face replaces the crew head: redraw the head over it (same centre)
      const h2 = crewHc(s);
      local(p, h2[0], h2[1], s.headTilt, () => { apeFaceHead(p, HEAD_A, s.e, s.look, lt); apeHead(p, HEAD_A); });
      // (the arms run BEHIND his head: his face is never covered) the free hand + the mango come back over it once he eats
      if (eatK(f) > 0.3) rlArm(p, { ...s.armL, skin: APE.skin, cloth: APE.cloth, stripe: APE.cuff, sleeveK: APE.sleeveK });
      apeTendon(p, s.armR, A.glow);
      if (A.mango) mangoDraw(p, [A.mango[0] - 0.005 * UM, A.mango[1] - 0.04 * UM], A.mk * MANGO_K, A.bite, false);
      p.g.restore();
    }, { shadow: false, cap: 1280 });
    // the mango on its branch (until plucked) / its stem after
    const Km = cardOf(at(at(JUNGLE, ...MANGO_L), 0, -0.12, 0), BEAN_SC, C), mc = mU(0, 0.12), on = f < 512;
    windowed(P, B, `mango|${on ? 1 : 0}`, Km, [mc[0] - 0.2 * UM, mc[1] - 0.26 * UM, mc[0] + 0.2 * UM, mc[1] + 0.16 * UM], (p) => {
      if (on) mangoDraw(p, mc, MANGO_K, false, true);
      else { p.stroke([[mc[0], mc[1] - 0.05 * UM], [mc[0] + 0.006 * UM, mc[1] - 0.1 * UM]], 0.012 * UM + 6, INK); p.stroke([[mc[0], mc[1] - 0.05 * UM], [mc[0] + 0.006 * UM, mc[1] - 0.1 * UM]], 0.012 * UM, SP_PAL.vineDk); }
    }, { cap: 512 });
  }
  if (id === 4) {
    // THE PATIENT
    const O = at(friendSoles(4, t), 0, 0, PATIENT_DZ), K = cardOf(O, BEAN_SC, C), J = projector(K, C), Pt = patientState(t, J), s = Pt.s;
    const Cp = cordPose(4, t), flat = Cp.flat;
    const key = fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL), legs: s.legs, w: Pt.wob, lace: flat ? f : 0 });
    windowed(P, B, `friend|p|${key}`, K, crewBB(s, flat ? laceBB(J, Pt.akP, Cp) : []), (p) => drawCrew(p, s, FR, lt, 71, friendTorso(p), (a) => friendHair(p, a), {
      feet: patientFeet(Pt.wob, Pt.sockDir, Pt.sockLen), top: flat ? (q) => { laceDraw(q, J, Pt.akP, Pt.sockDir, f, Cp, Pt.wob); } : undefined,
    }), { shadow: true, cap: 1280 });
    // THE CHIEF + THE NURSE
    const dz = crewDz(f);
    const cO = at(chiefSoles(4, t), CHIEF_BTN_DX * sm((f - 556) / 6) * (1 - sm((f - 600) / 10)), 0, dz), cK = cardOf(cO, BEAN_SC * CH_SC, C), cJ = projector(cK, C), co = chiefState4(t, cJ, dz);
    windowed(P, B, `chief|${fkey({ ...co.s, armR: armKey(co.s.armR), armL: armKey(co.s.armL) })}`, cK, crewBB(co.s), (p) => drawCrew(p, co.s, CH, lt, 91, scrubTorso(p), (a) => chiefDress(co.sweat, co.s.ph)(p)(a)), { shadow: true, cap: 1280 });
    if (f >= 686) {
      const nO = nurseDraw(t, dz), nK = cardOf(nO, BEAN_SC * NU_SC, C), nJ = projector(nK, C), no = nurseState4(t, nJ);
      windowed(P, B, `nurse|${fkey({ ...no.s, armR: armKey(no.s.armR), armL: armKey(no.s.armL) })}`, nK, crewBB(no.s), (p) => drawCrew(p, no.s, NU, lt, 97, scrubTorso(p), (a) => nurseDress(p)(a)), { shadow: true, cap: 1280 });
    }
  }
  if (id === 5 && f >= 862) {
    // the peek: the crew rise from behind the hedge (drawn lower before)
    const dy = -0.95 * (1 - sm(memeAt(5, t).peek));
    for (const who of ["chief", "nurse"] as const) {
      const O = at(who === "chief" ? chiefSoles(5, t) : nurseSoles(5, t), 0, dy, 0), K = cardOf(O, BEAN_SC * (who === "chief" ? CH_SC : NU_SC), C), J = projector(K, C), o = peekState(who, t, J);
      const bb = crewBB(o.s, [[300 - 0.4 * UM, 975 - 2.12 * UM], [300 + 0.64 * UM, 975 - 2.12 * UM]]);
      bb[3] = Math.min(bb[3], 975 - 0.6 * UM);
      windowed(P, B, `${who}|pk|${fkey({ ...o.s, armR: armKey(o.s.armR), armL: armKey(o.s.armL) })}|${Math.round(dy * 100)}`, K, bb,
        (p) => drawCrew(p, o.s, who === "chief" ? CH : NU, lt, who === "chief" ? 91 : 97, scrubTorso(p), (a) => (who === "chief" ? chiefDress(0, 0)(p)(a) : nurseDress(p)(a)), { top: o.top, noLegs: true }), { shadow: false, cap: 1024 });
    }
  }
};
void GARAGE; void lerp;
