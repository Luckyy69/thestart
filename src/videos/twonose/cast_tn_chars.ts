// OWNER: cast (agent c). THE MAP-READER (BRAIN HQ, shots 3 + 7) and THE PHILOSOPHER (THE STOA, shot 4): generic beans on BEAN's skeleton
// (BEAN units, the same 3D-solved limbs: cast_tn_kit arm3 / armOnto / mixArmS) with THE SAME finger-level hand (cast_rl_limb rlArm ->
// cast_tn_hand tnHand) in their own skin tones.
//   THE MAP-READER: a little bean (READER_SC) in a navy cap (a plain brass badge, no letters), round glasses, a white shirt + a navy WAISTCOAT
//     (brass buttons, two chest pockets: the fat MARKER in the left one, the telescopic brass POINTER STICK collapses into the right one), navy
//     trousers, brown shoes, a leather STAMP HOLSTER on his right hip. He stands at the stamp desk's left corner (READER_L: the desk business
//     needs his hands ON the sheet IN FRONT of the desk; the map is reached with the stick, whose tip is placed EXACTLY on the projected map
//     point for the shot camera). 3: proud, the stick taps the index (461) + middle (470), points at pin A / pin B / follows the marble, the
//     simultaneous flash makes him hop (596), the stick telescopes into his pocket, he ponders (chin scratch), shrugs, draws the second nose
//     (marker tip ON reportAt().pen) and QUICK-DRAWS the stamp from his hip holster: "2 NOSES!" (ON reportAt().P, impact 655), smug.
//     7: looks up at the tube, catches the TRUTH note (his RIGHT palm = handAt(7, t, "R")), crumples it with both hands, drops it, PATS the
//     map lovingly (955, 961), quick-draws the "MAP" stamp (ON noteAt().P, impact 975), dusts his hands, hands on hips, smug.
//   THE PHILOSOPHER: a generic old bean: a bald dome with a grey curly fringe, bushy grey brows, a big curly grey beard + moustache, a white
//     toga (one bare shoulder: his right), sandals. Seated on the stone bench (no likeness of any statue / bust / painting; no wreath).
//     4: idle hands on knees, glances at the torch flaring (722), crosses his fingers + raises them to his nose (742-750: the crossed
//     fingertip GAP ON his own nose), rubs (stoaAt.rub), puzzled (brows knit 758+), glances at his fingers then the lens, a small shrug.
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Place, SU } from "../bridge/cast";
import { V3, HQ, STOA, FPS, mapAt, trustAt, stoaAt, mapPt, PHIL_L, TN_PAL } from "./story";
import { CamB, Card, cardOf, worldU, unitW } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, lerp, glow, cl01, mixP } from "./cast_kit";
import { UM, mU, LegS, handP, solveLeg, rlArm, rlLeg, palmOf, tipOf, PALM_C, INK_W, BEAN_SC, SHOE_DY } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { tnHandP, crossPose, tnGap, mixTn, tnTip, RUB_HA, rubTarget, rubHand } from "./cast_tn_hand";
import { pointerStick } from "./cast_tn_props";
import { mapBoardAt, reportAt, noteRest, stamp2At, onSheet } from "./body";
import { F, fkey, at, sm, ramp, env, camOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, rotH } from "./cast_tn_kit";

const FIST_C = 23;
const norm = (v: P2): P2 => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
/** a keyed track of poses: each key = [frame, pose()]; between keys the poses blend (smoothstep), outside it holds */
const track = <T>(f: number, K: [number, () => T][], mix: (a: T, b: T, u: number) => T): T => {
  if (f <= K[0][0]) return K[0][1]();
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) { const u = sm((f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0])); return u <= 0 ? K[i][1]() : mix(K[i][1](), K[i + 1][1](), u); }
  return K[K.length - 1][1]();
};
const mixArmT = (a: ArmX, b: ArmX, u: number) => mixArmS(a, b, u);
const standLegs = (pelvis: P2, spread = 0.1, lift = 0): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + sd * spread * UM, 975 - 0.06 * UM - lift];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "none" } };
  };
  return [mk(-1), mk(1)];
};
const restArm = (J: Proj, S: P2, sd: -1 | 1, o: Partial<ArmX> = {}): ArmX =>
  arm3(J, S, [S[0] + sd * 0.07 * UM, S[1] + 0.47 * UM, 0.03 * UM], [sd, 0.25, -0.35], handP("rest", sd, false), { ex: -sd * 0.12, ...o });
/** a fist on the hip (elbow out) */
const hipArm = (J: Proj, S: P2, sd: -1 | 1, pelvis: P2, o: Partial<ArmX> = {}): ArmX =>
  arm3(J, S, [S[0] + sd * 0.16 * UM, pelvis[1] - 0.04 * UM, -0.02 * UM], [sd, 0.1, -0.6], handP("fist", sd, false), { ha: -sd * 1.9, ...o });
/** an open palm-up shrug hand */
const shrugArm = (J: Proj, S: P2, sd: -1 | 1, k = 1, o: Partial<ArmX> = {}): ArmX =>
  arm3(J, S, [S[0] + sd * 0.25 * UM, S[1] + 0.3 * UM - 0.04 * UM * k, 0.12 * UM], [sd, 0.4, -0.5], handP("open", sd, true), { ha: sd * 1.25, ...o });
/** the hand angle that lays a stick (direction d) ACROSS the fist with the fingers upward */
const haAcross = (d: P2) => { let a = Math.atan2(d[1], d[0]); if (Math.cos(a) < 0) a += Math.PI; return a; };
/** a soft brown shoe at the ankle */
const shoe = (p: Pen, A: P2, sd: number, col = "#6a3e24") => local(p, A[0], A[1] + SHOE_DY, 0, () => {
  const k = 0.95;
  p.poly([[-34 * sd * k, 4], [-36 * sd * k, -26], [-6 * sd * k, -32], [36 * sd * k, -20], [58 * sd * k, -6], [56 * sd * k, 6]], col, 4.6);
  p.stroke([[-30 * sd * k, 0], [54 * sd * k, 0]], 3, rgba("#ffffff", 0.22));
  p.ell(8 * sd, -24, 10, 4, rgba("#ffffff", 0.3), 0);
});

// ======================================================================================================================
// THE MAP-READER
// ======================================================================================================================
export const READER_SC = 1.15;
/** the stick's tap spots on the map (uv): the index (461) + the middle (470) finger, below their pins */
export const TAP_I_UV: [number, number] = [-0.18, 0.27], TAP_M_UV: [number, number] = [0.1, 0.28];
/** his spot (local to HQ): the stamp desk's left corner, a hand's reach from the sheet (contract change: MAPPER_L was 0.7 m too far back) */
// (QA-B fix 1/3) his card stands IN FRONT of the desk's near lip (z -0.17): his hands on the sheet are never buried in the desk / report
export const READER_L: V3 = [0.58, 0, -0.12];
export const readerAt = (_id: number, _t: number): V3 => at(HQ, ...READER_L);
const RD_SKIN = "#f2c49a", RD_NAVY = TN_PAL.reader, RD_CAP = TN_PAL.readerCap, RD_SHIRT = "#f6f2ea", RD_TROUSER = "#323a5e", RD_HAIR = "#7a4a2a";
const RD_A = 0.2 * UM;
/** (QA-B fix 1) the lean over the desk in the stamp close-ups (rad) */
const LEAN = 0.2;
type RdMouth = "smile" | "grin" | "o" | "hmm" | "flat" | "grit" | "smug";
type RdHead = { look: P2; mouth: RdMouth; brow: number; asym: number; lid: number; tilt: number };
type RdS = {
  lt: number; pelvis: P2; hop: number; armR: ArmX; armL: ArmX; topR: boolean; topL: boolean; head: RdHead; hc: P2;
  stick?: [P2, P2]; stickPocket: boolean; marker: "pocket" | "hand" | "desk"; stampHolster: boolean; shrug: number;
  /** (QA-B fix 1) the lean over the desk (rad, + = toward the desk / screen-right) about the pelvis; the marker lying on the sheet */
  lean: number; markerAt?: [P2, number, number];
};
const pocketR = (pv: P2): P2 => [pv[0] - 0.085 * UM, pv[1] - 0.38 * UM];
const pocketL = (pv: P2): P2 => [pv[0] + 0.085 * UM, pv[1] - 0.38 * UM];
/** (QA-B fix 2) the stamp holster rides his LEFT hip (the desk side): the stamp is drawn + slammed by the desk-side arm, never across his chest */
const holster = (pv: P2): P2 => [pv[0] + 0.205 * UM, pv[1] + 0.02 * UM];
/** rotate a card point about the pivot c by a (canvas rotate: + = clockwise on screen) */
const rotAbout = (P: P2, c: P2, a: number): P2 => { const x = P[0] - c[0], y = P[1] - c[1], co = Math.cos(a), si = Math.sin(a); return [c[0] + x * co - y * si, c[1] + x * si + y * co]; };
const markerShape = (p: Pen) => {
  p.poly(rrect(-11, -46, 11, 40, 9), "#2a2a36", 3.4); p.poly(rrect(-11, 14, 11, 22, 3), "#e0403a", 0);
  p.poly([[-7, -46], [7, -46], [4, -60], [-4, -60]], "#3a3a46", 3); p.poly([[-4, -60], [4, -60], [2, -68], [-2, -68]], INK, 2);
  p.stroke([[-5, -30], [-5, 30]], 3, rgba("#ffffff", 0.3));
};
/** the marker's felt tip + the stamp's rubber face (hand-local: drawHeld) */
const MARKER_Q: P2 = [-63, -49], STAMP_Q: P2 = [0, -90];

const readerHead = (p: Pen, s: RdHead, c: P2, lt: number) => local(p, c[0], c[1], s.tilt, () => {
  const a = RD_A, hp = blobPts(0, 0, headBlob(57, a, 0));
  // ears + side hair under the cap
  for (const sd of [-1, 1]) { p.ell(sd * 0.98 * a, 0.08 * a, 0.15 * a, 0.21 * a, RD_SKIN, 4); p.ell(sd * 0.98 * a, 0.08 * a, 0.07 * a, 0.11 * a, rgba("#c87a5a", 0.5), 0); }
  p.shadedFill(hp, RD_SKIN, mul(RD_SKIN, [0.9, 0.78, 0.8]), lt, a, 0.4);
  p.clip(hp, () => { for (const sd of [-1, 1]) glow(p, sd * 0.56 * a, 0.34 * a, 0.2 * a, "#ff8a8a", 0.4); });
  p.poly(hp, null, 5.2);
  for (const sd of [-1, 1]) p.poly([[sd * 0.92 * a, -0.42 * a], [sd * 1.02 * a, -0.18 * a], [sd * 0.86 * a, -0.04 * a], [sd * 0.78 * a, -0.3 * a]], RD_HAIR, 3.5);
  // eyes behind ROUND GLASSES (the lids drop for smug / loving)
  const ex = 0.36 * a, ey = -0.06 * a, R = 0.25 * a;
  for (const sd of [-1, 1]) {
    const x = sd * ex;
    p.ell(x, ey, R, R, rgba("#e8f6ff", 0.4), 0);
    p.ell(x, ey, 0.16 * a, 0.17 * a, WHITE, 2.4);
    p.ell(x + 5 * s.look[0], ey + 4.5 * s.look[1], 6.5, 7.8, INK, 0); p.dot(x + 5 * s.look[0] - 2.2, ey + 4.5 * s.look[1] - 2.8, 2.2, WHITE);
    if (s.lid > 0.02) p.clip([...Array(24)].map((_, i) => [x + Math.cos((i / 24) * Math.PI * 2) * 0.17 * a, ey + Math.sin((i / 24) * Math.PI * 2) * 0.18 * a] as P2), () => {
      p.poly(rrect(x - 0.2 * a, ey - 0.2 * a, x + 0.2 * a, ey - 0.2 * a + 0.38 * a * s.lid, 0), RD_SKIN, 0);
      p.stroke([[x - 0.2 * a, ey - 0.2 * a + 0.38 * a * s.lid], [x + 0.2 * a, ey - 0.2 * a + 0.38 * a * s.lid]], 3.4);
    });
    p.ell(x, ey, R, R, null, 4.2);
    p.arc(x, ey, R * 0.76, R * 0.76, 200, 250, 3, rgba(WHITE, 0.85));
    // brows over the rims
    const by = ey - R - 9 + s.brow + (sd < 0 ? -s.asym : 0.4 * s.asym);
    p.stroke([[x - 13, by + (sd < 0 ? 2 : -1) * (s.brow > 2 ? 2 : 0)], [x + 13, by - (sd < 0 ? -1 : 2) * (s.brow > 2 ? 2 : 0)]], 6.5, RD_HAIR);
  }
  p.stroke([[-ex + R, ey], [ex - R, ey]], 3.8);
  // a small round pink nose
  p.ell(0, 0.2 * a, 0.13 * a, 0.11 * a, "#f0907e", 4); p.dot(-0.04 * a, 0.16 * a, 2.6, rgba(WHITE, 0.8));
  // the mouth
  const my = 0.47 * a;
  if (s.mouth === "o") p.ell(0, my, 7, 9, "#5a1424", 3.6);
  else if (s.mouth === "hmm") { p.stroke([[-12, my + 2], [9, my - 2]], 5); }
  else if (s.mouth === "flat") p.stroke([[-14, my], [14, my]], 5);
  else if (s.mouth === "smile") p.stroke(thru([-18, my - 4], [0, my + 6], [18, my - 4], 8), 5);
  else if (s.mouth === "smug") { p.stroke(thru([-18, my + 2], [2, my + 5], [20, my - 7], 8), 5); p.arc(22, my - 5, 4, 5, 270, 450, 3); }
  else if (s.mouth === "grit") { p.poly(rrect(-17, my - 6, 17, my + 7, 5), WHITE, 3.6); p.stroke([[-17, my + 0.5], [17, my + 0.5]], 2); for (const x of [-8, 0, 8]) p.stroke([[x, my - 6], [x, my + 7]], 1.6); }
  else { const m: P2[] = [...thru([-20, my - 5], [0, my + 13], [20, my - 5], 10), ...thru([20, my - 5], [0, my + 1], [-20, my - 5], 8).slice(1)]; p.poly(m, "#5a1424", 4); }
  // THE NAVY CAP: a dome over the crown + a short brim toward the lens + a plain brass badge (no letters) + the top button
  const cap: P2[] = [...thru([-1.02 * a, -0.36 * a], [-0.7 * a, -1.06 * a], [0, -1.12 * a], 12), ...thru([0, -1.12 * a], [0.7 * a, -1.06 * a], [1.02 * a, -0.36 * a], 12).slice(1), ...thru([1.02 * a, -0.36 * a], [0, -0.48 * a], [-1.02 * a, -0.36 * a], 12).slice(1)];
  p.gradFill(cap, RD_CAP, mul(RD_CAP, [0.7, 0.7, 0.8]), lt, 0.3); p.poly(cap, null, 5);
  p.stroke(thru([0, -1.1 * a], [-0.12 * a, -0.75 * a], [-0.05 * a, -0.47 * a], 8), 2.4, rgba("#ffffff", 0.18));
  const brim: P2[] = [...thru([-0.86 * a, -0.38 * a], [0, -0.58 * a], [0.86 * a, -0.38 * a], 12), ...thru([0.86 * a, -0.38 * a], [0, -0.2 * a], [-0.86 * a, -0.38 * a], 12).slice(1)];
  p.poly(brim, mul(RD_CAP, [0.82, 0.82, 0.9]), 4.6);
  p.ell(0, -0.68 * a, 0.12 * a, 0.1 * a, TN_PAL.brass, 3); p.dot(-0.03 * a, -0.71 * a, 2.5, rgba(WHITE, 0.8));
  p.ell(0, -1.12 * a, 0.07 * a, 0.045 * a, RD_CAP, 3);
});
const readerBody = (p: Pen, s: RdS) => {
  const olS = p.ol; p.ol = 5;
  const pv = s.pelvis, B = bodyPts(pv, 0);
  const [lr, ll] = standLegs(pv, 0.1, s.hop);
  for (const L of [ll, lr]) { rlLeg(p, L, RD_TROUSER, "#20263e"); shoe(p, L.A, L === lr ? -1 : 1); }
  // the stamp holster on his right hip (the stamp knob sticks out while it is holstered)
  const hz = holster(pv);
  // the belt strap the holster hangs from (QA-B fix 24: it never floats)
  p.stroke([[pv[0] - 0.16 * UM, pv[1] - 0.05 * UM], [hz[0] - 0.01 * UM, hz[1] - 0.055 * UM]], 0.026 * UM + 8, INK); p.stroke([[pv[0] - 0.16 * UM, pv[1] - 0.05 * UM], [hz[0] - 0.01 * UM, hz[1] - 0.055 * UM]], 0.026 * UM, "#6a3e24");
  local(p, hz[0], hz[1], -0.12, () => {
    if (s.stampHolster) { p.ell(0, -0.075 * UM, 20, 17, "#c8844a", 3.6); p.poly(rrect(-8, -0.075 * UM, 8, -0.04 * UM, 3), "#a86a3a", 3); }
    p.poly(rrect(-0.045 * UM, -0.045 * UM, 0.045 * UM, 0.06 * UM, 10), "#8a5232", 4.2);
    p.stroke([[-0.035 * UM, -0.03 * UM], [0.035 * UM, -0.03 * UM]], 2.4, rgba("#ffd8a0", 0.5));
  });
  // the neck, the shirt + THE WAISTCOAT (rotated by the lean about the pelvis)
  p.g.save(); p.g.translate(pv[0], pv[1]); p.g.rotate(s.lean); p.g.translate(-pv[0], -pv[1]);
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.06 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), RD_SKIN, 4.5);
  const tp = blobPts(B.torso[0], B.torso[1], { a: TORSO_RX * 0.95, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 33 }, 60);
  p.shadedFill(tp, RD_NAVY, mul(RD_NAVY, [0.72, 0.72, 0.82]), s.lt, TORSO_RX, 0.4);
  const top = B.torso[1] - TORSO_RY, vb = B.torso[1] + 0.02 * UM;
  p.clip(tp, () => {
    p.poly([[B.torso[0] - 0.1 * UM, top - 10], [B.torso[0] + 0.1 * UM, top - 10], [B.torso[0], vb]], RD_SHIRT, 3.6);
    // a little navy bow tie
    local(p, B.torso[0], top + 0.04 * UM, 0, () => { p.poly([[-0.045 * UM, -0.02 * UM], [0, 0], [-0.045 * UM, 0.02 * UM]], RD_CAP, 3); p.poly([[0.045 * UM, -0.02 * UM], [0, 0], [0.045 * UM, 0.02 * UM]], RD_CAP, 3); p.ell(0, 0, 6, 6, RD_CAP, 3); });
    for (let i = 0; i < 3; i++) { const y = vb + 0.035 * UM + i * 0.07 * UM; p.ell(B.torso[0] + 0.012 * UM, y, 6.5, 6.5, TN_PAL.brass, 2.6); p.dot(B.torso[0] + 0.01 * UM, y - 2, 2, rgba(WHITE, 0.8)); }
    p.stroke([[B.torso[0], vb], [B.torso[0] + 0.01 * UM, B.torso[1] + TORSO_RY]], 3, rgba(INK, 0.4));
    // the two chest pockets (welts)
    for (const q of [pocketR(pv), pocketL(pv)]) p.stroke([[q[0] - 0.045 * UM, q[1]], [q[0] + 0.045 * UM, q[1] - 3]], 5, mul(RD_NAVY, [0.6, 0.6, 0.7]));
  });
  p.poly(tp, null, 5);
  // what sits in the pockets
  if (s.marker === "pocket") { const q = pocketL(pv); p.poly(rrect(q[0] - 9, q[1] - 0.06 * UM, q[0] + 9, q[1] + 4, 6), "#2a2a36", 3.2); p.poly(rrect(q[0] - 9, q[1] - 0.06 * UM, q[0] + 9, q[1] - 0.04 * UM, 3), "#e0403a", 0); }
  if (s.stickPocket) { const q = pocketR(pv); p.stroke([[q[0], q[1] + 4], [q[0] - 2, q[1] - 0.06 * UM]], 13, INK); p.stroke([[q[0], q[1] + 4], [q[0] - 2, q[1] - 0.06 * UM]], 7, TN_PAL.brass); p.ell(q[0] - 2, q[1] - 0.06 * UM, 6, 6, "#e8e0d0", 2.6); }
  p.g.restore();
  if (s.markerAt) { const [M, a, k] = s.markerAt; local(p, M[0], M[1], a, () => markerShape(p), k); }
  // the stick (in his right fist), under the hand
  if (s.stick) pointerStick(p, s.stick[0], s.stick[1], 0.022 * UM);
  if (!s.topR) rlArm(p, s.armR);
  if (!s.topL) rlArm(p, s.armL);
  readerHead(p, s.head, s.hc, s.lt);
  if (s.topR) rlArm(p, s.armR);
  if (s.topL) rlArm(p, s.armL);
  p.ol = olS;
};

type RdPlan = { K: Card; J: Proj; s: RdS; bb: [number, number, number, number] };
const readerPlan = (id: number, t: number, C: V3, lt: number): RdPlan => {
  const f = F(t), O = readerAt(id, t), K = cardOf(O, BEAN_SC * READER_SC, C), J = projector(K, C);
  const cp = (X: V3) => worldU(K, X, C);
  const head: RdHead = { look: [0, 0], mouth: "smile", brow: 0, asym: 0, lid: 0, tilt: 0 };
  let hop = 0, shrugK = 0, lean = 0;
  if (id === 3) { hop = 0.035 * UM * Math.max(0, Math.sin(Math.min(1, Math.max(0, (f - 596) / 7)) * Math.PI)); shrugK = mapAt(id, t).shrug; lean = LEAN * ramp(f, 632, 12); }
  else lean = LEAN * ramp(f, 952, 10);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - hop];
  const B = bodyPts(pelvis, 0), shY = -0.035 * UM * shrugK;
  // (QA-B fix 1) the lean carries his shoulders + head over the desk (the torso is drawn rotated by the same angle)
  const lp = (P: P2) => rotAbout(P, pelvis, lean);
  const shR: P2 = lp([B.shR[0], B.shR[1] + shY]), shL: P2 = lp([B.shL[0], B.shL[1] + shY]);
  const hc: P2 = lp([B.head[0], B.head[1] + 0.025 * UM + 0.02 * UM * shrugK]);
  const chin: P2 = [hc[0] + 0.03 * UM, hc[1] + 0.95 * RD_A];
  head.tilt = lean * 0.6;
  let stick: [P2, P2] | undefined, stickPocket = false, marker: "pocket" | "hand" | "desk" = "pocket", stampHolster = true, topR = false, topL = false;
  let markerAt: [P2, number, number] | undefined;
  let armR: ArmX, armL: ArmX;
  const grip = (G: P2, T: P2, z = 0.06 * UM): ArmX => {
    const d = norm([T[0] - G[0], T[1] - G[1]]);
    return armOnto(J, shR, G, z, [0, -FIST_C], haAcross(d), handP("grip", -1, false), [-1, 0.3, -0.45]);
  };
  // (QA-B fix 2) THE STAMP is the desk-side (LEFT, screen-right) arm's: the rubber face ON the card point P (h above it), from the side,
  // the elbow out to the screen-right; never across his chest
  const slamL = (P: P2, h: number, squash: number, zX: number): ArmX =>
    armOnto(J, shL, [P[0], P[1] - h], Math.max(0.03 * UM, zX), STAMP_Q, Math.PI + 0.6, handP("grip", 1, false), [1, -0.2, -0.3], { held: { kind: "stamp", squash } });
  /** the stamp lifted up + right OFF the fresh imprint (smug hold) */
  const upL = (P: P2, zX: number): ArmX => {
    const bob = 0.008 * UM * Math.sin(f * 0.35);
    return armOnto(J, shL, [P[0] + 0.1 * UM, P[1] - 0.34 * UM + bob], Math.max(0.05 * UM, zX), STAMP_Q, Math.PI + 0.55, handP("grip", 1, false), [1, -0.1, -0.3], { held: { kind: "stamp", squash: 0 } });
  };
  const holsterL = (): ArmX => armOnto(J, shL, [holster(pelvis)[0], holster(pelvis)[1] - 0.07 * UM], 0.03 * UM, [0, -FIST_C], Math.PI - 0.2, handP("grip", 1, false), [1, 0.1, -0.6]);
  const hipR = () => hipArm(J, shR, -1, pelvis), hipL = () => hipArm(J, shL, 1, pelvis);
  const zR = (X: V3) => J.zOf(X);

  if (id === 3) {
    const M = mapAt(id, t), Mb = mapBoardAt(id, t), R = reportAt(id, t);
    // ---- the stick: [frame, grip G, tip T] keys (card units); the tip lands ON the projected map points ----
    const S = shR, G0: P2 = [S[0] - 0.05 * UM, S[1] + 0.3 * UM], T0: P2 = [S[0] - 0.26 * UM, S[1] - 0.6 * UM];
    const Gp = (T: P2): P2 => { const d = norm([T[0] - S[0], T[1] - S[1]]); return [S[0] + d[0] * 0.24 * UM, S[1] + d[1] * 0.24 * UM + 0.2 * UM]; };
    const tapK = (f0: number) => (f < f0 ? sm((f - (f0 - 3)) / 3) : Math.exp(-(f - f0) / 3));
    const near = (X: V3, k: number): P2 => { const T = cp(X), G = Gp(T), d = norm([T[0] - G[0], T[1] - G[1]]); return [T[0] - d[0] * 0.07 * UM * (1 - k), T[1] - d[1] * 0.07 * UM * (1 - k)]; };
    const IDX = at(HQ, ...mapPt(TAP_I_UV, 0.03)), MID = at(HQ, ...mapPt(TAP_M_UV, 0.03));
    const below = (X: V3): V3 => [X[0], X[1] - 0.085, X[2]];
    type SP = { G: P2; T: P2 };
    const rest = (): SP => ({ G: G0, T: T0 }), aim = (T: P2): SP => ({ G: Gp(T), T });
    const mixSP = (a: SP, b: SP, u: number): SP => ({ G: mixP(a.G, b.G, u), T: mixP(a.T, b.T, u) });
    const pk = pocketR(pelvis);
    const SPK: [number, () => SP][] = [
      [423, rest], [452, rest], [458, () => aim(near(IDX, 0))], [461, () => aim(near(IDX, tapK(461)))], [465, () => aim(near(IDX, tapK(461)))], [468, () => aim(near(MID, 0))],
      [470, () => aim(near(MID, tapK(470)))], [476, () => aim(near(MID, tapK(470)))], [488, rest], [516, rest], [527, () => aim(cp(below(Mb.pinA.P)))], [532, () => aim(cp(below(Mb.pinA.P)))],
      [537, () => aim(cp(below(Mb.pinB.P)))], [543, () => aim(cp(below(Mb.pinB.P)))], [552, () => aim(cp(below(Mb.marble.P)))], [586, () => aim(cp(below(Mb.marble.P)))], [598, rest],
      [601, () => ({ G: G0, T: [G0[0] - 0.12 * UM, G0[1] - 0.1 * UM] })], [606, () => ({ G: [pk[0] + 0.01 * UM, pk[1] - 0.05 * UM], T: [pk[0] - 0.03 * UM, pk[1] - 0.17 * UM] })],
    ];
    const sp = track(f, SPK, mixSP);
    if (f < 609) {
      const d = norm([sp.T[0] - sp.G[0], sp.T[1] - sp.G[1]]);
      stick = [[sp.G[0] - d[0] * 0.09 * UM, sp.G[1] - d[1] * 0.09 * UM], sp.T];
    } else stickPocket = true;
    // the RIGHT (screen-left, far) arm: the stick -> rest -> shrug -> a fist on his hip from 646 (smug), never toward the desk
    const RK: [number, () => ArmX][] = [
      [609, () => grip(sp.G, sp.T)], [616, () => restArm(J, shR, -1)], [628, () => restArm(J, shR, -1)],
      [633, () => shrugArm(J, shR, -1)], [639, () => shrugArm(J, shR, -1)], [646, hipR],
    ];
    armR = f >= 609 ? track(f, RK, mixArmT) : grip(sp.G, sp.T);
    // ---- the LEFT (desk-side) arm: hip -> chin (ponder) -> shrug -> the pocket (marker) -> draws the nose (641-647, from the sketch's far
    // side) -> drops the marker on the sheet -> QUICK-DRAWS the stamp from his left hip -> slams "2 NOSES!" (655) -> lifts it up + right ----
    const chinA = (): ArmX => {
      // (CHANNEL-SAFETY fix) the chin tap shows the PALM side: the INDEX up with the thumb visibly folded over the curled fingers (never a
      // lone raised digit on the back of a fist)
      const H = handP("point", 1, true), sc = 3 * Math.sin(f * 0.95), tip = tnTip(H, 1);
      return armOnto(J, shL, [chin[0] + 4, chin[1] + sc], 0.1 * UM, tip, -0.75 + 0.08 * Math.sin(f * 0.95), H, [1, 0.6, -0.2]);
    };
    const pkL = lp(pocketL(pelvis));
    const pocketA = (): ArmX => armOnto(J, shL, [pkL[0], pkL[1] - 0.02 * UM], 0.06 * UM, [0, -FIST_C], -0.4, handP("grip", 1, false), [1, 0.3, -0.4]);
    const penA = (): ArmX => { const Pp = cp(R.pen); return armOnto(J, shL, Pp, Math.max(0.03 * UM, zR(R.pen)), MARKER_Q, -2.1, handP("grip", 1, false), [1, 0.4, -0.3]); };
    const MK = onSheet(0.19, 0.135, 0.012), MKp = cp(MK);
    const dropA = (): ArmX => armOnto(J, shL, [MKp[0] + 0.02 * UM, MKp[1] - 0.09 * UM], Math.max(0.04 * UM, zR(MK)), [0, -PALM_C], -2.3, handP("open", 1, false), [1, 0.3, -0.3]);
    const SP3 = stamp2At(), Sp = cp(SP3), zS = zR(SP3);
    const stampH = (1 - Math.min(1, M.stamp)) * 0.16 * UM, sq = Math.max(0, M.stamp - 1) / 0.1;
    const LK: [number, () => ArmX][] = [
      [423, hipL], [600, hipL], [607, chinA], [626, chinA], [632, () => shrugArm(J, shL, 1)], [635, () => shrugArm(J, shL, 1)],
      [638, pocketA], [641, penA], [647, penA], [649, dropA], [651, holsterL], [653, () => slamL(Sp, stampH, sq, zS)], [657, () => slamL(Sp, stampH, sq, zS)], [662, () => upL(Sp, zS)],
    ];
    armL = track(f, LK, mixArmT);
    if (f >= 638 && f < 649) { marker = "hand"; armL = { ...armL, held: { kind: "marker" } }; }
    if (f >= 649) { marker = "desk"; markerAt = [MKp, 1.4, 0.7 * J.k(zR(MK))]; }
    if (f >= 651) { armL = { ...armL, held: { kind: "stamp", squash: f >= 653 ? sq : 0 } }; stampHolster = false; }
    // ---- the face ----
    head.look = [0, 0.05]; head.mouth = "grin"; head.lid = 0.15;
    if (f >= 452 && f < 490) { head.look = [-0.85, -0.7]; head.mouth = "smile"; }
    if (f >= 512 && f < 590) { head.look = [-0.8, -0.85]; head.mouth = f >= 546 ? "o" : "smile"; head.brow = f >= 546 ? -5 : 0; }
    if (f >= 594 && f < 604) { head.look = [0, -0.2]; head.mouth = "o"; head.brow = -9; head.lid = 0; }
    if (f >= 604 && f < 628) { head.look = [0.55, -0.85]; head.mouth = "hmm"; head.asym = 6; head.tilt += 0.06; }
    if (f >= 628 && f < 642) { head.look = [0, 0]; head.mouth = "flat"; head.brow = -7; head.tilt += -0.05 * shrugK; }
    if (f >= 642 && f < 662) { head.look = [0.75, 0.8]; head.mouth = f >= 650 ? "grit" : "smile"; head.brow = 3; }
    if (f >= 662) { const k = M.smug; head.look = [0, 0]; head.mouth = k > 0.3 ? "smug" : "grin"; head.lid = 0.35 * k; head.asym = 7 * k; head.tilt += -0.05 * k; }
  } else {
    // ================ 7 TRUST THE MAP ================
    const Tr = trustAt(id, t), Nd = { P: noteRest() };
    stickPocket = true;
    const catchP = cp(at(HQ, 0.86, 1.08, -0.12)), cr: P2 = cp(at(HQ, 0.74, 1.04, -0.1));
    const catchA = (open: number): ArmX => armOnto(J, shR, catchP, 0.12 * UM, [0, -PALM_C], 0.5, mixTn(handP("open", -1, true), handP("grip", -1, true), 1 - open), [-1, 0.6, -0.4]);
    const wig = Tr.crumple > 0 && Tr.crumple < 1 ? Math.sin(f * 1.6) : 0;
    const crR = (): ArmX => armOnto(J, shR, [cr[0] - 0.03 * UM, cr[1] + 3 * wig], 0.12 * UM, [0, -PALM_C], 1.1 + 0.18 * wig, handP("grip", -1, false), [-1, 0.4, -0.4]);
    const crL = (): ArmX => armOnto(J, shL, [cr[0] + 0.05 * UM, cr[1] - 3 * wig], 0.14 * UM, [0, -PALM_C], -1.2 - 0.18 * wig, handP("grip", 1, false), [1, 0.4, -0.4]);
    const dropA = (sd: -1 | 1): ArmX => { const D = cp(Nd.P); return arm3(J, sd < 0 ? shR : shL, J.un([D[0] + sd * 0.07 * UM, D[1] - 0.16 * UM], 0.1 * UM), [sd, 0.5, -0.4], handP("open", sd, false), { ha: Math.PI + sd * 0.3 }); };
    const PAT = at(HQ, 0.15, 1.32, -1.9);
    const patA = (k: number): ArmX => { const Pp = cp(PAT); return armOnto(J, shR, [Pp[0] + 0.05 * UM * (1 - k), Pp[1] - 0.04 * UM * (1 - k)], 0.02 * UM, [0, -PALM_C], -0.55, handP("flat", -1, false), [-1, 0.2, -0.6]); };
    const patK = Math.max(env(f, 955, 3) * (f >= 955 ? 1 : 0), env(f, 961, 3) * (f >= 961 ? 1 : 0), f >= 953 && f < 955 ? sm((f - 952) / 3) : 0, f >= 959 && f < 961 ? sm((f - 958) / 3) : 0);
    // the desk-side hand rests flat on the sheet's right margin beside the dropped note (never draped across it) until the quick-draw
    // the desk-side fist is raised, ready (a gunslinger's hand: never draped across the note) until the quick-draw
    const deskA = (): ArmX => armOnto(J, shL, [shL[0] + 0.22 * UM, shL[1] - 0.14 * UM + 0.006 * UM * Math.sin(f * 0.9)], 0.1 * UM, [0, -FIST_C], 0.15, handP("fist", 1, false), [1, 0.7, -0.2]);
    const Np = cp(Nd.P), zN = J.zOf(Nd.P), stampH = (1 - Math.min(1, Tr.stamp)) * 0.16 * UM, sq = Math.max(0, Tr.stamp - 1) / 0.1;
    // (QA-B fix 16) both fists on his hips at the cut (never dangling under the desk); the RIGHT (far) arm catches, crumples, pats the map,
    // then rests on his hip; the LEFT (desk-side) arm crumples, drops, quick-draws the stamp from his left hip and slams "MAP" from the side
    const RK: [number, () => ArmX][] = [
      [925, hipR], [930, hipR], [936, () => catchA(1)], [939, () => catchA(1)], [942, () => catchA(0)], [946, crR], [951, crR], [954, () => dropA(-1)],
      [955, () => patA(patK)], [963, () => patA(patK)], [970, hipR],
    ];
    armR = track(f, RK, mixArmT);
    if (f >= 952 && f < 965) armR = patA(patK);
    // (QA-B fix 14) no 2-frame re-holster pop: after the slam he lifts the stamp up + right off the word (978-983) and holds it, smug, to the cut
    const LK: [number, () => ArmX][] = [
      [925, hipL], [940, hipL], [945, crL], [951, crL], [954, () => dropA(1)], [958, deskA], [963, deskA], [966, holsterL],
      [972, () => slamL(Np, stampH, sq, zN)], [978, () => slamL(Np, stampH, sq, zN)], [983, () => upL(Np, zN)],
    ];
    armL = track(f, LK, mixArmT);
    if (f >= 967) { armL = { ...armL, held: { kind: "stamp", squash: f >= 972 ? sq : 0 } }; stampHolster = false; }
    if (f >= 943 && f < 952) topL = true;
    // the face
    head.look = [0, 0]; head.mouth = "smile";
    if (f >= 927 && f < 942) { head.look = [0.85, -0.85]; head.mouth = "o"; head.brow = -6; }
    if (f >= 942 && f < 953) { head.look = [0.15, 0.6]; head.mouth = "grit"; head.brow = 5; }
    if (f >= 953 && f < 964) { head.look = [-0.9, -0.2]; head.mouth = "smile"; head.lid = 0.45; head.tilt += -0.08; }
    if (f >= 964 && f < 980) { head.look = [0.6, 0.8]; head.mouth = f >= 971 ? "grit" : "smile"; head.brow = 3; }
    if (f >= 980) { const k = Tr.smug; head.mouth = k > 0.3 ? "smug" : "grin"; head.lid = 0.35 * k; head.asym = 7 * k; head.tilt += -0.05 * k; }
  }
  const dress = (A: ArmX): ArmX => ({ ...A, skin: RD_SKIN, cloth: RD_SHIRT, stripe: "#dcd6cc", sleeveK: 0.5 });
  armR = dress(armR); armL = dress(armL);
  const s: RdS = { lt, pelvis, hop, armR, armL, topR, topL, head, hc, stick, stickPocket, marker, stampHolster, shrug: shrugK, lean, markerAt };
  const pts: P2[] = [[hc[0] - 1.15 * RD_A, hc[1] - 1.2 * RD_A], [hc[0] + 1.15 * RD_A, hc[1] + 1.1 * RD_A], [300 - 0.3 * UM, 975], [300 + 0.3 * UM, 975 + 0.02 * UM], [B.torso[0] - 0.25 * UM, B.torso[1]], [B.torso[0] + 0.25 * UM, B.torso[1]]];
  for (const A of [armR, armL]) pts.push([A.E[0], A.E[1]], [A.W[0] - 0.16 * UM, A.W[1] - 0.16 * UM], [A.W[0] + 0.16 * UM, A.W[1] + 0.16 * UM]);
  if (stick) pts.push(stick[0], stick[1]);
  return { K, J, s, bb: bbOf(pts, 0.06 * UM) };
};
const rdPlanAt = (id: number, t: number) => readerPlan(id, t, camOf(id, F(t)).C, -2.3);
export const readerHeadW = (id: number, t: number): V3 => { const P = rdPlanAt(id, t); return unitW(P.K, P.s.hc); };
/** the map-reader's hand (world): R = his RIGHT (screen-left) palm centre (7: the TRUTH note rides it 936-951), L = his LEFT */
export const readerHandW = (id: number, t: number, side: "R" | "L"): V3 => {
  const P = rdPlanAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return P.J.world(P.J.un(palmOf(A), A.W[2]));
};
export const readerCards = (out: Place[], id: number, t: number, B: CamB, C: V3, lt: number) => {
  const P = readerPlan(id, t, C, lt), s = P.s;
  const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL) };
  windowed(out, B, `reader|${id}|${fkey(st)}`, P.K, P.bb, (p) => readerBody(p, s), { shadow: false });
};

// ======================================================================================================================
// THE PHILOSOPHER (seated)
// ======================================================================================================================
export const PHIL_SC = 1.0;
/** his card sits just in front of the bench's front face (his knees + shins are in front of it); his soles = PHIL_L */
// (QA-B fix 10) 0.16 -> 0.26: the card stands clear in front of the bench's front face (z +0.10) at every yaw: no seam through his lap
const PHIL_CARD_DZ = 0.26;
export const philAt = (_id: number, _t: number): V3 => at(STOA, ...PHIL_L);
const PH_SKIN = "#e8b08a", PH_TOGA = TN_PAL.toga, PH_TOGA_DK = TN_PAL.togaDk, PH_BEARD = TN_PAL.beard, PH_BEARD_DK = "#b8b4b0";
const PH_A = 0.205 * UM;
const PH_NOSE: P2 = [0, 0.19 * PH_A], PH_NOSE_R: P2 = [0.17 * PH_A, 0.145 * PH_A];
type PhHead = { look: P2; cross: number; brow: number; knit: number; mouth: "hmm" | "o" | "flat" | "smile"; sq: number; tilt: number; lid: number };
type PhS = { lt: number; pelvis: P2; armR: ArmX; armL: ArmX; topR: boolean; head: PhHead; hc: P2; shrug: number };
const curls = (p: Pen, pts: [number, number, number][], col: string, dk: string) => {
  for (const [x, y, r] of pts) p.ell(x, y, r, r, col, 3.6);
  for (const [x, y, r] of pts) p.arc(x + r * 0.1, y + r * 0.1, r * 0.55, r * 0.55, 120, 300, 2.2, rgba(dk, 0.9));
};
const philHead = (p: Pen, s: PhHead, c: P2, lt: number) => local(p, c[0], c[1], s.tilt, () => {
  const a = PH_A, hp = blobPts(0, 0, headBlob(73, a, 0));
  // the grey curly fringe behind the ears (the dome stays bald)
  const fr: [number, number, number][] = [];
  for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) fr.push([sd * (0.88 + 0.08 * Math.sin(i * 2.1)) * a, (-0.3 + i * 0.17) * a, (0.13 - 0.01 * i) * a]);
  curls(p, fr, PH_BEARD, PH_BEARD_DK);
  for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.12 * a, 0.16 * a, 0.23 * a, PH_SKIN, 4); p.ell(sd * 0.97 * a, 0.12 * a, 0.07 * a, 0.12 * a, rgba("#b86a4a", 0.5), 0); }
  p.shadedFill(hp, PH_SKIN, mul(PH_SKIN, [0.88, 0.76, 0.78]), lt, a, 0.4);
  p.clip(hp, () => { glow(p, -0.3 * a, -0.62 * a, 0.32 * a, "#ffffff", 0.5); for (const sd of [-1, 1]) glow(p, sd * 0.55 * a, 0.3 * a, 0.2 * a, "#ff8a7a", 0.35); });
  p.poly(hp, null, 5.2);
  // forehead wrinkles (deeper when puzzled)
  for (let i = 0; i < 3; i++) p.stroke(thru([-0.32 * a, (-0.5 + i * 0.09) * a], [0, (-0.55 + i * 0.09 - 0.03 * s.knit) * a], [0.32 * a, (-0.5 + i * 0.09) * a], 8), 2.4, rgba(INK, 0.3 + 0.2 * s.knit));
  // the eyes
  const ex = 0.34 * a, ey = -0.08 * a;
  for (const sd of [-1, 1]) {
    const x = sd * ex, lx = x + 5 * s.look[0] - sd * 4 * s.cross, ly = ey + 4 * s.look[1];
    p.ell(x, ey, 0.15 * a, 0.16 * a, WHITE, 3);
    p.ell(lx, ly, 6.5, 7.5, INK, 0); p.dot(lx - 2.2, ly - 2.6, 2.2, WHITE);
    if (s.lid > 0.02) p.clip([...Array(24)].map((_, i) => [x + Math.cos((i / 24) * Math.PI * 2) * 0.15 * a, ey + Math.sin((i / 24) * Math.PI * 2) * 0.16 * a] as P2), () => {
      p.poly(rrect(x - 0.2 * a, ey - 0.2 * a, x + 0.2 * a, ey - 0.17 * a + 0.34 * a * s.lid, 0), PH_SKIN, 0);
    });
    p.ell(x, ey, 0.15 * a, 0.16 * a, null, 3);
    // BUSHY grey brows: the inner ends drop when he is puzzled (knit), up with brow (- = up)
    const by = ey - 0.27 * a + s.brow, inner = 8 * s.knit;
    const bw: P2[] = [[x - sd * 0.06 * a, by + inner], [x + sd * 0.1 * a, by - 6], [x + sd * 0.26 * a, by + 2]];
    p.stroke(thru(bw[0], bw[1], bw[2], 8), 15, INK); p.stroke(thru(bw[0], bw[1], bw[2], 8), 11, PH_BEARD);
    for (let i = 0; i < 3; i++) p.stroke([[x + sd * (0.0 + i * 0.09) * a, by - 2 + inner * (1 - i / 2) * 0.6], [x + sd * (0.04 + i * 0.09) * a, by - 8 + inner * (1 - i / 2) * 0.6]], 2, rgba(PH_BEARD_DK, 0.9));
  }
  // THE BIG CURLY BEARD (cheek to cheek, down past the chin) + the moustache; the mouth peeks through
  const bd: [number, number, number][] = [];
  for (let i = 0; i < 9; i++) { const u = i / 8, an = Math.PI * (0.05 + 0.9 * u); bd.push([Math.cos(an) * 0.78 * a, 0.28 * a + Math.sin(an) * 0.72 * a, (0.2 + 0.04 * Math.sin(i * 1.7)) * a]); }
  for (let i = 0; i < 5; i++) { const u = i / 4, an = Math.PI * (0.18 + 0.64 * u); bd.push([Math.cos(an) * 0.46 * a, 0.36 * a + Math.sin(an) * 0.5 * a, 0.19 * a]); }
  bd.push([0, 0.62 * a, 0.22 * a]);
  curls(p, bd, PH_BEARD, PH_BEARD_DK);
  const my = 0.48 * a;
  p.ell(0, my + 2, 0.2 * a, 0.08 * a, mul(PH_BEARD, [0.92, 0.9, 0.88]), 0);
  if (s.mouth === "o") p.ell(0, my + 3, 7, 8, "#5a1424", 3.4);
  else if (s.mouth === "hmm") p.stroke(thru([-14, my + 4], [0, my + 1], [12, my + 6], 6), 4.6);
  else if (s.mouth === "smile") p.stroke(thru([-14, my], [0, my + 7], [14, my], 6), 4.6);
  else p.stroke([[-13, my + 3], [13, my + 3]], 4.6);
  const ms: [number, number, number][] = [[-0.17 * a, 0.36 * a, 0.12 * a], [-0.05 * a, 0.35 * a, 0.12 * a], [0.07 * a, 0.35 * a, 0.12 * a], [0.19 * a, 0.36 * a, 0.12 * a]];
  curls(p, ms, PH_BEARD, PH_BEARD_DK);
  // his own (skin) nose, squashing on the rub
  const sq = s.sq;
  p.ell(PH_NOSE[0], PH_NOSE[1] + 2 * sq, PH_NOSE_R[0] * (1 + 0.06 * Math.abs(sq)), PH_NOSE_R[1] * (1 - 0.08 * sq), mul(PH_SKIN, [1.02, 0.86, 0.84]), 4.4);
  p.dot(PH_NOSE[0] - 0.05 * a, PH_NOSE[1] - 0.05 * a, 3, rgba(WHITE, 0.75));
});
/** the seated figure: sandals + shins, the toga (skirt over the lap, the drape over his left shoulder, his right shoulder bare) */
const philBody = (p: Pen, s: PhS) => {
  const olS = p.ol; p.ol = 5;
  const pv = s.pelvis, B = bodyPts(pv, 0), lt = s.lt;
  // shins + sandals (the knees are under the toga)
  for (const sd of [-1, 1]) {
    const K2 = mU(sd * 0.14, 0.42), A = mU(sd * 0.15, 0.08);
    p.g.lineCap = "round"; p.stroke([K2, A], 0.085 * UM + 10, INK); p.stroke([K2, A], 0.085 * UM, PH_SKIN);
    local(p, A[0], A[1] + 0.05 * UM, 0, () => {
      p.poly([[-0.05 * UM, 0.02 * UM], [-0.055 * UM, -0.03 * UM], [0.05 * UM, -0.035 * UM], [0.07 * UM, 0.0], [0.065 * UM, 0.025 * UM]], PH_SKIN, 4.2);
      p.poly(rrect(-0.065 * UM, 0.015 * UM, 0.08 * UM, 0.04 * UM, 6), "#8a5232", 3.6);
      for (const y of [-0.025, 0.0]) p.stroke([[-0.052 * UM, y * UM], [0.062 * UM, (y - 0.004) * UM]], 5, "#8a5232");
      p.stroke([[0, -0.035 * UM], [0, -0.1 * UM]], 5, "#8a5232");
    });
  }
  // the toga SKIRT over his lap + knees (seated: wide at the knees)
  const sk: P2[] = [mU(-0.2, 0.62), mU(-0.3, 0.46), ...thru(mU(-0.3, 0.46), mU(-0.27, 0.32), mU(-0.24, 0.24), 6).slice(1), ...thru(mU(-0.24, 0.24), mU(0, 0.21), mU(0.24, 0.24), 10).slice(1), ...thru(mU(0.24, 0.24), mU(0.27, 0.32), mU(0.3, 0.46), 6).slice(1), mU(0.2, 0.62)];
  p.gradFill(sk, PH_TOGA, PH_TOGA_DK, lt, 0.3);
  p.clip(sk, () => { for (const x of [-0.18, -0.06, 0.07, 0.17]) p.stroke(thru(mU(x, 0.5), mU(x + 0.02, 0.38), mU(x - 0.01, 0.24), 8), 3, rgba(PH_TOGA_DK, 0.9)); p.ell(mU(0, 0.45)[0], mU(0, 0.45)[1], 0.2 * UM, 0.05 * UM, rgba(PH_TOGA_DK, 0.5), 0); });
  p.poly(sk, null, 5);
  // the bare torso (his right shoulder + chest show), then the toga drape over his LEFT shoulder (screen-right) across the chest
  const tp = blobPts(B.torso[0], B.torso[1], { a: TORSO_RX * 1.05, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 35 }, 60);
  p.shadedFill(tp, PH_SKIN, mul(PH_SKIN, [0.86, 0.74, 0.76]), lt, TORSO_RX, 0.4);
  const T0 = B.torso, rx = TORSO_RX * 1.05, ry = TORSO_RY;
  const drape: P2[] = [[T0[0] + 0.05 * rx, T0[1] - ry * 1.05], [T0[0] + rx * 1.2, T0[1] - ry * 1.1], [T0[0] + rx * 1.2, T0[1] + ry * 1.2], [T0[0] - rx * 1.2, T0[1] + ry * 1.2], [T0[0] - rx * 1.2, T0[1] + ry * 0.05], ...thru([T0[0] - rx * 1.2, T0[1] + ry * 0.05], [T0[0] - rx * 0.3, T0[1] - ry * 0.25], [T0[0] + 0.05 * rx, T0[1] - ry * 1.05], 10).slice(1)];
  p.clip(tp, () => {
    p.gradFill(drape, PH_TOGA, PH_TOGA_DK, lt, 0.3);
    for (let i = 0; i < 4; i++) p.stroke(thru([T0[0] - rx * (0.9 - i * 0.1), T0[1] + ry * (0.2 + i * 0.2)], [T0[0] + rx * (0.1 + i * 0.08), T0[1] - ry * (0.1 - i * 0.18)], [T0[0] + rx * (0.5 + i * 0.1), T0[1] - ry * (0.85 - i * 0.2)], 10), 3, rgba(PH_TOGA_DK, 0.95));
    p.stroke(thru([T0[0] - rx * 1.2, T0[1] + ry * 0.05], [T0[0] - rx * 0.3, T0[1] - ry * 0.25], [T0[0] + 0.05 * rx, T0[1] - ry * 1.05], 10), 4.6);
    p.ell(T0[0] - 0.42 * rx, T0[1] - 0.34 * ry, 0.12 * rx, 0.05 * ry, rgba("#a86a4a", 0.4), 0);
  });
  p.poly(tp, null, 5);
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.06 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.04 * UM, 10), PH_SKIN, 4.5);
  rlArm(p, s.armL);
  if (!s.topR) rlArm(p, s.armR);
  philHead(p, s.head, s.hc, lt);
  if (s.topR) rlArm(p, s.armR);
  p.ol = olS;
};
type PhPlan = { K: Card; J: Proj; s: PhS; bb: [number, number, number, number]; nose: P2 };
const philPlan = (id: number, t: number, C: V3, lt: number): PhPlan => {
  const f = F(t), base = philAt(id, t), O: V3 = [base[0], base[1], base[2] + PHIL_CARD_DZ], K = cardOf(O, BEAN_SC * PHIL_SC, C), J = projector(K, C);
  const S = stoaAt(id, t), shr = S.shrug, breath = Math.sin((f / 68) * Math.PI * 2);
  const pelvis: P2 = mU(0, 0.52), B = bodyPts(pelvis, 0), shY = -0.035 * UM * shr + 0.004 * UM * breath;
  const shR: P2 = [B.shR[0], B.shR[1] + shY], shL: P2 = [B.shL[0], B.shL[1] + shY];
  const hc: P2 = [B.head[0], B.head[1] + 0.03 * UM + 0.02 * UM * shr + 0.003 * UM * breath];
  const tilt = 0.06 * shr - 0.04 * S.puzzle;
  const head: PhHead = { look: [0, 0], cross: 0, brow: 0, knit: 0, mouth: "flat", sq: S.rub, tilt, lid: 0.2 };
  const knee = (sd: -1 | 1): ArmX => armOnto(J, sd < 0 ? shR : shL, mU(sd * 0.15, 0.5), 0.14 * UM, [0, -PALM_C], Math.PI + sd * 0.25, handP("rest", sd, false), [sd, 0.2, -0.5]);
  // THE CROSS + RUB: his crossed fingertip GAP ON his own nose (head-local -> card)
  const rot = (v: P2): P2 => { const c = Math.cos(tilt), s = Math.sin(tilt); return [hc[0] + v[0] * c - v[1] * s, hc[1] + v[0] * s + v[1] * c]; };
  const Nc = rot([PH_NOSE[0], PH_NOSE[1] + 2 * S.rub]);
  const rubA = (): ArmX => {
    // (QA fix A1) the same diagonal rub as BEAN's: the tip GAP on the front / top of his nose ball
    const H = rubHand(crossPose(-1, Math.min(1, S.cross * 1.4))), gp = tnGap(H), z = 0.09 * UM;
    return armOnto(J, shR, rubTarget(Nc, PH_NOSE_R[1], S.rub), z, gp.c, RUB_HA, H, [-1, 0.9, 0.1]);
  };
  let armR = knee(-1);
  if (S.cross > 0.001) armR = mixArmS(knee(-1), rubA(), sm(S.cross));
  let armL = knee(1);
  if (shr > 0.001) armL = mixArmS(armL, shrugArm(J, shL, 1, shr), shr);
  // the face: idle (looking out), the torch flare glance (722-738), puzzled (758+), the glance at his fingers -> the lens (766-778)
  if (f >= 720 && f < 740) { head.look = [-0.9, -0.3]; head.brow = -6 * ramp(f, 720, 3) * (1 - ramp(f, 734, 6)); head.mouth = "o"; head.lid = 0; }
  if (f >= 742) { head.look = [0, 0.15]; head.mouth = "flat"; }
  if (S.puzzle > 0.01) { head.knit = S.puzzle; head.mouth = "hmm"; }
  if (f >= 756) { const g = S.glance; head.look = [lerp(-0.1, 0, (g + 1) / 2), lerp(0.85, 0, (g + 1) / 2)]; head.cross = 0.6 * (1 - (g + 1) / 2); }
  if (shr > 0.01) { head.mouth = "flat"; head.brow = -5 * shr; head.knit = S.puzzle * (1 - shr); }
  armR = { ...armR, skin: PH_SKIN, sleeve: false }; armL = { ...armL, skin: PH_SKIN, cloth: PH_TOGA, stripe: PH_TOGA_DK, sleeveK: 0.75 };
  const s: PhS = { lt, pelvis, armR, armL, topR: S.cross > 0.25, head, hc, shrug: shr };
  const pts: P2[] = [[hc[0] - 1.2 * PH_A, hc[1] - 1.1 * PH_A], [hc[0] + 1.2 * PH_A, hc[1] + 1.4 * PH_A], mU(-0.34, 0), mU(0.34, 0)];
  for (const A of [armR, armL]) pts.push([A.E[0], A.E[1]], [A.W[0] - 0.16 * UM, A.W[1] - 0.16 * UM], [A.W[0] + 0.16 * UM, A.W[1] + 0.16 * UM]);
  return { K, J, s, bb: bbOf(pts, 0.06 * UM), nose: Nc };
};
const phPlanAt = (id: number, t: number) => philPlan(id, t, camOf(id, F(t)).C, -2.3);
export const philHeadW = (id: number, t: number): V3 => { const P = phPlanAt(id, t); return unitW(P.K, P.s.hc); };
export const philNoseW = (id: number, t: number): V3 => { const P = phPlanAt(id, t); return unitW(P.K, P.nose); };
export const philHandW = (id: number, t: number, side: "R" | "L"): V3 => {
  const P = phPlanAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return P.J.world(P.J.un(palmOf(A), A.W[2]));
};
export const philCards = (out: Place[], id: number, t: number, B: CamB, C: V3, lt: number) => {
  const P = philPlan(id, t, C, lt), s = P.s;
  const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL) };
  windowed(out, B, `phil|${id}|${fkey(st)}`, P.K, P.bb, (p) => philBody(p, s), { shadow: false });
};
void tipOf; void INK_W; void SU; void cl01; void rotH;
