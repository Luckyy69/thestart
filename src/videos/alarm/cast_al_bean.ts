// OWNER: agent c (cast). BEAN IN BED for "Body Alarm" (shots 1, 3, 5): ONE card in the vertical plane z = BEAN_CARD_Z (yaw 0, facing the
// lens), drawn in BED SPACE (card units = world metres x UM: x = 300 + wx * UM, y = 975 - wy * UM; the card origin is the ROOM origin on that
// plane, so every drawn point IS its world point). The figure is the name BEAN (rlHead: the same face, hair, red nose) in a SKY-BLUE PYJAMA
// top (white piping, cream buttons, sleeves to the wrist).
//   LYING (sit 0): his head on a big puffy PILLOW at BEAN_HEAD_BED (the head rolled 60 deg toward the headboard so the face reads 3/4 to the
//     lens), THE QUILT a FLAT patchwork panel from the quilt edge (QUILT_EDGE_X, under his chin) to the foot of the bed (rounded top edge,
//     straight hem: never shaped to his body; it only breathes as one panel), + its FRONT DRAPE over the bed's front edge (a second flat
//     card at the bed front: the mattress top never shows bare). His body is under the quilt (never drawn: nothing under it moves); BOTH
//     FISTS grip the quilt's top corner under his chin; the arms are drawn BEFORE the quilt (only the forearm that leaves the quilt shows).
//   SITTING (sit 1, shot 3's jolt): the body frame swings up about the hips (hidden under the quilt) to BEAN_SIT_HEAD; the pyjama torso
//     rises out of the quilt, the quilt stays a flat panel over his lap (its edge slides out behind his back), the hands up beside his head.
// THE BED LAW + THE HAND LAW (cast.ts header): hands ABOVE the quilt at chest / face height, never across the face; sleeves to the wrist.
import { Pen, INK, mul, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, glow, alpha } from "./cast_kit";
import { V3, AL_PAL, BEAN_CARD_Z, BEAN_HEAD_BED, QUILT_EDGE_X, QUILT_Y, BED_X1, ROOM, FPS, cyc, cycSin, pair, hookAt, surpriseAt, memeAt, endAt, clockAt, keys, wob, loopF } from "./story";
import { Card } from "./fx_cam";
import { clockBodyAt } from "./body";
import { UM, handP, mixHand, PALM_C, L_HAND, HandP, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K, followSignRl } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, IRIS_N, EYE_X, EYE_Y, MOUTH_C } from "./cast_nb";
import { B_A } from "./cast_bean";
import { Proj, ArmX, rotH, lerpAng, sm } from "./cast_tn_kit";
import { alArm, Dress, safeTurn } from "./cast_al_arm";
import { tnHandP, mixTn } from "./cast_tn_hand";

// ---------------- bed space ----------------
export const BED_SC = 0.98;
/** BEAN's bed card (the ROOM origin on the plane z = BEAN_CARD_Z) */
export const BED_K: Card = { O: [ROOM[0], ROOM[1], ROOM[2] + BEAN_CARD_Z], S: BED_SC, yaw: 0, roll: 0 };
/** the quilt's FRONT DRAPE card (the same units, on the plane just in front of the bed's front edge) */
export const DRAPE_Z = -0.23;
export const DRAPE_K: Card = { O: [ROOM[0], ROOM[1], ROOM[2] + DRAPE_Z], S: BED_SC, yaw: 0, roll: 0 };
/** world metres (x, y) on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + (wx - ROOM[0]) * UM, 975 - (wy - ROOM[1]) * UM];
const M = (m: number) => m * UM;

/** the body frame: hip pivot (world) + the spine angle phi (0 = upright, + = the head toward the headboard / -x) */
const HIP_LIE: P2 = [-0.138, 0.597], PHI_LIE = 1.345, HIP_SIT: P2 = [-0.565, 0.575], PHI_SIT = 0.05;
/** the head's canvas tilt lying (rad; - = the crown toward the headboard) */
export const TILT_LIE = -0.85;
const HEAD_UP = 0.73;
/** the body frame point (bx = his LEFT (screen-right when upright), by = up the spine, metres) -> card units */
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));

export type BedArm = ArmX & { S3: V3u };
export type BeanBed = {
  f: number; lt: number; sit: number; tilt: number; hc: P2; hip: P2; phi: number;
  head: NbHeadS; mouth: "" | "smug" | "grin" | "wha" | "snore" | "stare";
  armR: BedArm; armL: BedArm; dress: Dress;
  quilt: { x0: number; top: number };
  meme: { k: number; hair: number; spiral: number; ph: number };
  drool: number; sign: { grip: P2; s: number } | null; ding: number;
};

export const PJ_DRESS: Dress = { skin: "#ffd8b8", cloth: AL_PAL.pj, clothDk: AL_PAL.pjDk, cuff: AL_PAL.piping, sleeve: 1, fat: 18 };

// ---------------- arms (3D IK at exact lengths, the shoulder may lift toward the lens) ----------------
const arm3z = (J: Proj, S: V3u, Wt: V3u, pole: V3u, H: HandP, ha: number): BedArm => {
  const [E, W] = solveArm(S, Wt, pole);
  const pS = J.pr(S), pE = J.pr(E), pW = J.pr(W);
  return { S: [pS[0], pS[1], S[2]], E: [pE[0], pE[1], E[2]], W: [pW[0], pW[1], W[2]], H, ha, hk: J.k(W[2]), W3: Wt, pole, J, S3: S };
};
/** the wrist target that puts hand-local point q exactly ON card point P at depth z (hand angle ha) */
const ontoW = (J: Proj, P: P2, z: number, q: P2, ha: number): V3u => { const hk = J.k(z), r = rotH(q, ha); return J.un([P[0] - hk * r[0], P[1] - hk * r[1]], z); };
/** blend two arms: shoulder + WRIST TARGET + pole + hand per joint + the hand angle on the shortest path, then RE-SOLVED; `lift` raises the
 *  wrist mid-way (metres: the transit stays at chest / shoulder height) */
const mixBed = (J: Proj, a: BedArm, b: BedArm, u: number, lift = 0): BedArm => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const W = mix3u(a.W3!, b.W3!, u), up = lift * Math.sin(Math.PI * u) * UM;
  return arm3z(J, mix3u(a.S3, b.S3, u), [W[0], W[1] - up, W[2]], mix3u(a.pole!, b.pole!, u), mixHand(a.H, b.H, u), lerpAng(a.ha ?? 0, b.ha ?? 0, u));
};

/** the REST: both fists on the quilt's top corner under his chin (world, the palm centres) */
const REST_R: V3 = [-0.6, 0.692, 0.03], REST_L: V3 = [-0.54, 0.702, -0.02];
const SH_LIE_R: V3 = [-0.47, 0.37, 0.0], SH_LIE_L: V3 = [-0.43, 0.39, 0.0];
const restArm = (J: Proj, sd: -1 | 1, br: number, sh?: V3u): BedArm => {
  const P = sd < 0 ? REST_R : REST_L, S = sh ?? J.un(U(sd < 0 ? SH_LIE_R[0] : SH_LIE_L[0], sd < 0 ? SH_LIE_R[1] : SH_LIE_L[1]), 0);
  const ha = sd < 0 ? -0.95 : -0.75;
  return arm3z(J, S, ontoW(J, U(P[0], P[1] + br), M(P[2]), [0, -PALM_C], ha), [1, 0.7, 0.2], handP("grip", sd, false), ha);
};

// ---------------- the head ----------------
/** a look vector (head-local, x right / y down) toward a world direction (dx, dy up) on the card plane, for head tilt `tilt` */
const lookTo = (dx: number, dy: number, tilt: number, k = 0.9): P2 => {
  const sx = dx, sy = -dy, c = Math.cos(-tilt), s = Math.sin(-tilt), lx = sx * c - sy * s, ly = sx * s + sy * c, n = Math.hypot(lx, ly) || 1;
  return [(lx / n) * k, (ly / n) * k];
};
/** THE STARE (frame 0 == 649): eyes snapped WIDE, tiny pupils locked on the clock, brows up, a small tight mouth */
const stare = (h: NbHeadS, k: number) => {
  if (k < 0.001) return;
  h.R = lerp(h.R, IRIS_N * 0.62, k); h.bulge = lerp(h.bulge, 0.42, k); h.top = lerp(h.top, -0.05, k);
  h.brow = [lerp(h.brow[0], -20, k), lerp(h.brow[1], -22, k)];
  h.look = mixP(h.look, lookTo(0.43, -0.1, TILT_LIE, 0.95), k);
};

// ---------------- the state ----------------
export const beanBedState = (id: number, t: number, J: Proj, lt: number): BeanBed => {
  const f = Math.round(t * FPS * 1000) / 1000, ph = Math.floor(f / 2) % 2;
  const br = 0.004 * cycSin(f, 1, 0.25);                          // the breath (loop-safe): the whole quilt panel + his fists + head
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0];
  let mouth: BeanBed["mouth"] = "stare", sit = 0, drool = 0, sign: BeanBed["sign"] = null, ding = 0, tiltX = 0;
  const meme = { k: 0, hair: 0, spiral: 0, ph };
  const lie = (sd: -1 | 1) => restArm(J, sd, br);
  let armR = lie(-1), armL = lie(1);
  // the eye-snap "ding" (loop time since the snap 640; frame 0 sits inside it)
  const dd = loopF(f - 640);
  ding = dd < 26 ? Math.pow(1 - dd / 26, 1.3) : 0;
  if (id === 1) {
    const Hk = hookAt(id, t), K = clockAt(id, t);
    stare(h, Hk.stare);
    // "woke" 8: a tiny eye twitch; the suspicious squint 20-40 (the lids narrow, the inner brows down)
    h.twitchE = Hk.twitch > 0.3 ? 1 : 0;
    if (Hk.squint > 0.001) { h.top = lerp(h.top, 0.42, Hk.squint); h.bot = lerp(h.bot, 0.22, Hk.squint); h.brow = [lerp(h.brow[0], 6, Hk.squint), lerp(h.brow[1], -12, Hk.squint)]; h.R = lerp(h.R, IRIS_N * 0.75, Hk.squint); }
    // the ring: a flinch (eyes pop, the head jerks) -> the smug tap -> smug
    if (Hk.flinch > 0.02) { h.bulge = Math.max(h.bulge, 0.6 * Hk.flinch); h.brow = [h.brow[0] - 8 * Hk.flinch, h.brow[1] - 8 * Hk.flinch]; tiltX = 0.05 * Hk.flinch; }
    if (Hk.smug > 0.001) {
      const u = Hk.smug;
      h.top = lerp(h.top, 0.4, u); h.bot = lerp(h.bot, 0.1, u); h.bulge = lerp(h.bulge, 0, u); h.R = lerp(h.R, IRIS_N, u);
      h.brow = [lerp(h.brow[0], 4, u), lerp(h.brow[1], -6, u)]; h.browAsym = 10 * u;
      h.look = mixP(h.look, lookTo(0.43, -0.1, TILT_LIE, 0.8), u);
      mouth = "smug";
    }
    if (Hk.lookCam > 0.001) h.look = mixP(h.look, [0.04, -0.02], Hk.lookCam);
    if (Math.abs(Hk.waggle) > 0.001) { const w = Hk.waggle; h.brow = [h.brow[0] - 14 * w, h.brow[1] - 16 * w]; h.browAsym += 8 * w; }
    // THE TAP: his RIGHT hand leaves the quilt corner, travels at chest / shoulder height (an arc UP), lands its flat fingertips ON the button
    if (Hk.reach > 0.001) {
      const btn = J.w3(clockBodyAt(1, t).btn), press = K.tap, hover = 0.05 * (1 - press);
      const ha = 2.45, Hd: HandP = { ...mixTn(tnHandP("flat", -1, false), tnHandP("rest", -1, false), 0.35) };
      const S: V3u = J.un(U(-0.52, 0.66), M(0.12));
      const tgt = J.pr([btn[0], btn[1] - M(hover), btn[2]]);
      const tap = arm3z(J, S, ontoW(J, tgt, btn[2], [0, -0.92 * L_HAND], ha), [0.6, 0.9, 0.25], Hd, ha);
      armR = safeTurn(mixBed(J, armR, tap, sm(Hk.reach), 0.07), 1) as BedArm;
    }
  } else if (id === 3) {
    const S = surpriseAt(id, t), Me = memeAt(id, t);
    sit = cl01(S.jolt);
    if (S.asleep > 0.5) {
      h.shut = 1; mouth = "snore"; drool = S.drool;
      h.brow = [4 - 10 * S.startle, 2 - 10 * S.startle]; tiltX = 0.05 * S.startle;
    }
    if (Me.meme > 0.001 || sit > 0.001) {
      meme.k = Math.max(Me.meme, sit); meme.hair = Me.hair; meme.spiral = Me.spiral;
      h.shutE = [0, 0.36]; h.shut = 0; h.brow = [-26, -30]; // (QA B11) a small squinting OPEN eye, not a wink
      h.browAsym = -14; h.look = [0, 0]; h.R = IRIS_N;
      mouth = "wha"; tiltX = 0.1 * Me.wobble;
    }
  } else if (id === 5) {
    const E = endAt(id, t);
    h.look = [0.02, -0.02]; h.brow = [-10, -12];
    if (E.grin > 0.001) { mouth = "grin"; h.top = 0.08; }
    else mouth = "smug";
    if (E.wink > 0.02) h.wink = Math.min(1, 1.6 * Math.sin(Math.PI * cl01((f - 600) / 12)));
    if (E.shut > 0.001) { h.shut = E.shut; h.brow = [lerp(h.brow[0], 2, E.shut), lerp(h.brow[1], 0, E.shut)]; if (E.shut > 0.5) mouth = "smug"; }
    if (E.snap > 0.001) { h.shut = Math.max(0, h.shut * (1 - E.snap)); stare(h, E.snap); if (E.snap > 0.5) mouth = "stare"; }
    // FOLLOW: his LEFT fist on the pole at CHEST height above the quilt (the forearm out of the quilt), the board up beside his head
    const sgS = (E.sign > 0.001 ? Math.min(E.sign, 1.06) : 0) * (1 - sm(E.poof));
    const gripT: V3 = [-0.505, 0.815 + br, 0.04];
    const SgS: V3u = J.un(U(-0.5, 0.64), M(0.04));
    const gripA = arm3z(J, SgS, ontoW(J, U(gripT[0], gripT[1]), M(gripT[2]), [0, -PALM_C], 0.1), [1, 0.6, 0.3], handP("grip", 1, false), 0.1);
    // after the poof the fist opens (never an empty fist) and settles back on the quilt corner, travelling at chest height
    const openA: BedArm = { ...gripA, H: mixTn(handP("grip", 1, false), tnHandP("rest", 1, false), 1) };
    let L = gripA;
    if (f >= 604) L = mixBed(J, gripA, openA, sm((f - 604) / 8));
    if (f >= 614) L = mixBed(J, openA, lie(1), E.settle, 0.03);
    armL = safeTurn(L, 1) as BedArm;
    if (sgS > 0.08 && f < 614) sign = { grip: palmOfB(armL), s: sgS };
  }
  // ---- the body frame (lying -> sitting) ----
  const hip = mixP(HIP_LIE, HIP_SIT, sit), phi = lerp(PHI_LIE, PHI_SIT, Math.min(1.1, Math.max(0, (surpriseAt(id, t).jolt))));
  const hcLie = U(BEAN_HEAD_BED[0], BEAN_HEAD_BED[1] + br * 0.6), hcBody = bodyU(hip, phi, 0, HEAD_UP);
  const hc = sit > 0.001 ? mixP(hcLie, hcBody, cl01(sit * 1.0)) : hcLie;
  const tilt = lerp(TILT_LIE, 0, sit) + tiltX;
  if (sit > 0.001) {
    // THE MEME pose: both hands UP beside his head (palms out, fingers up, a dazed tremble), elbows down + out: never across his face
    const tr = 0.004 * pair(f) * meme.k;
    const up = (sd: -1 | 1): BedArm => {
      const S = J.un(bodyU(hip, phi, sd * 0.155, 0.47), 0);
      const P = [hc[0] + sd * M(0.31), hc[1] + M(0.03 + tr)] as P2, ha = sd * 0.3;
      const Hd: HandP = { ...mixTn(tnHandP("open", sd, true), tnHandP("rest", sd, true), 0.25), pt: 0.15 };
      return arm3z(J, S, ontoW(J, P, M(0.06), [0, -PALM_C], ha), [sd, 1, 0.2], Hd, ha);
    };
    armR = safeTurn(mixBed(J, armR, up(-1), sit), 1) as BedArm;
    armL = safeTurn(mixBed(J, armL, up(1), sit), 1) as BedArm;
  }
  const quilt = { x0: lerp(QUILT_EDGE_X, -0.8, sit), top: QUILT_Y + br };
  return { f, lt, sit, tilt, hc, hip, phi, head: h, mouth, armR, armL, dress: PJ_DRESS, quilt, meme, drool, sign, ding };
};
/** the palm centre of an arm (card units) */
export const palmOfB = (A: ArmX): P2 => { const an = A.ha ?? 0, k = A.hk ?? 1, r = rotH([0, -PALM_C], an); return [A.W[0] + k * r[0], A.W[1] + k * r[1]]; };
/** the FOLLOW board centre (card units) for a grip + scale */
export const signCenter = (grip: P2, s: number): P2 => [grip[0] + M(0.1) * s, grip[1] - M(0.47) * s];
const SIGN_K = 0.64;

// ---------------- drawing ----------------
const PATCH = [AL_PAL.quiltA, AL_PAL.quiltB, AL_PAL.quiltC, AL_PAL.quiltD];
/** a FLAT patchwork panel (card units): rounded top corners, a straight hem; the patches stay put (only the panel's top edge breathes) */
const patchwork = (p: Pen, x0: number, x1: number, yTop: number, yBot: number, rl: number, rr: number, lt: number, sheet: boolean) => {
  const q: P2[] = [];
  for (let i = 0; i <= 8; i++) { const a = Math.PI + (i / 8) * (Math.PI / 2); q.push([x0 + rl + Math.cos(a) * rl, yTop + rl + Math.sin(a) * rl]); }
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2); q.push([x1 - rr + Math.cos(a) * rr, yTop + rr + Math.sin(a) * rr]); }
  q.push([x1, yBot], [x0, yBot]);
  p.poly(q, PATCH[0], 0);
  const P = M(0.17);
  p.clip(q, () => {
    const i0 = Math.floor((x0 - 300) / P) - 1, i1 = Math.ceil((x1 - 300) / P) + 1, j0 = Math.floor((yTop - 975) / P) - 1, j1 = Math.ceil((yBot - 975) / P) + 1;
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const c = PATCH[(((i * 3 + j * 5) % 4) + 4) % 4], X = 300 + i * P, Y = 975 + j * P;
      p.poly(rrect(X, Y, X + P, Y + P, 3), c, 0);
      if (c === AL_PAL.quiltD) for (let k = 0; k < 3; k++) p.dot(X + P * (0.25 + 0.25 * k), Y + P * (0.3 + 0.2 * (k % 2)), 4, rgba(AL_PAL.quiltC, 0.7));
      else p.stroke(thru([X + P * 0.2, Y + P * 0.5], [X + P * 0.5, Y + P * 0.38], [X + P * 0.8, Y + P * 0.5], 8), 3, rgba(WHITE, 0.35));
    }
    // dashed stitches along the seams
    const g = p.g; g.save(); g.setLineDash([9, 7]); g.lineCap = "butt";
    for (let i = i0; i <= i1; i++) p.stroke([[300 + i * P, yTop - 20], [300 + i * P, yBot + 20]], 2.4, rgba("#7a4a3a", 0.45));
    for (let j = j0; j <= j1; j++) p.stroke([[x0 - 20, 975 + j * P], [x1 + 20, 975 + j * P]], 2.4, rgba("#7a4a3a", 0.45));
    g.restore();
    // the puffy top edge: a soft highlight roll + a shade toward the hem (light from up-left)
    p.stroke([[x0 + rl * 0.6, yTop + 16], [x1 - rr * 0.6, yTop + 16]], 22, rgba(WHITE, 0.22));
    const gr = g.createLinearGradient(0, yTop, 0, yBot); gr.addColorStop(0, "rgba(40,20,60,0)"); gr.addColorStop(1, "rgba(40,20,60,0.28)");
    g.fillStyle = gr; g.fillRect(x0 - 10, yTop, x1 - x0 + 20, yBot - yTop + 10);
    if (sheet) {
      // the turned-down cream SHEET band along the quilt edge under his chin
      const w = M(0.055);
      p.poly([[x0 - 10, yTop - 10], [x0 + w, yTop - 10], [x0 + w * 0.8, yBot + 10], [x0 - 10, yBot + 10]], AL_PAL.quiltHem, 0);
      p.stroke([[x0 + w, yTop], [x0 + w * 0.8, yBot]], 3.4, rgba(INK, 0.55));
      p.stroke([[x0 + w * 0.45, yTop + 20], [x0 + w * 0.35, yBot]], 2.4, rgba("#c8b8a8", 0.6));
    }
  });
  p.poly(q, null, 5);
  void lt;
};
/** the big puffy pillow under his head (card units) */
const pillow = (p: Pen, lt: number) => {
  const c = U(-0.97, 0.585), rx = M(0.33), ry = M(0.105);
  const pts = blobPts(c[0], c[1], { a: rx, b: ry, nTop: 2.6, nBot: 3.2, egg: 0, asym: 0, rot: 0, noise: 0.015, seed: 7 }, 60);
  p.shadedFill(pts, AL_PAL.pillow, AL_PAL.pillowDk, lt, rx, 0.35);
  p.clip(pts, () => { p.stroke(thru([c[0] - rx * 0.8, c[1] + ry * 0.2], [c[0], c[1] + ry * 0.45], [c[0] + rx * 0.8, c[1] + ry * 0.2], 10), 3, rgba(AL_PAL.pillowDk, 0.8)); p.ell(c[0] - rx * 0.4, c[1] - ry * 0.45, rx * 0.35, ry * 0.18, rgba(WHITE, 0.5), 0); });
  p.inkRing(pts, 5, 6, 0.4);
  for (const sd of [-1, 1]) p.stroke(thru([c[0] + sd * rx * 0.97, c[1] - ry * 0.5], [c[0] + sd * rx * 1.06, c[1]], [c[0] + sd * rx * 0.97, c[1] + ry * 0.55], 6), 4, INK);
};
/** the sky-blue pyjama TORSO (body frame), white piping + cream buttons; collar */
const pjTorso = (p: Pen, s: BeanBed) => {
  const c = bodyU(s.hip, s.phi, 0, 0.25), RX = M(0.19), RY = M(0.255);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 33 }, 60);
    p.shadedFill(pts, AL_PAL.pj, AL_PAL.pjDk, s.lt, RX, 0.4);
    p.clip(pts, () => {
      p.stroke([[-8, -RY], [-8, RY]], 4, AL_PAL.piping);
      for (let i = 0; i < 4; i++) p.ell(4, -RY * 0.55 + i * RY * 0.36, 7, 7, AL_PAL.button, 2.6);
      p.stroke([[-RX, RY * 0.62], [RX, RY * 0.62]], 3, rgba(AL_PAL.pjDk, 0.5));
    });
    p.inkRing(pts, 5, 6, 0.4);
    // the collar (two white-piped points)
    for (const sd of [-1, 1]) { p.poly([[sd * 6, -RY * 0.98], [sd * 54, -RY * 1.04], [sd * 40, -RY * 0.7]], AL_PAL.pj, 4); p.stroke([[sd * 54, -RY * 1.04], [sd * 40, -RY * 0.7]], 3, AL_PAL.piping); }
  });
  const nk = bodyU(s.hip, s.phi, 0, 0.52);
  local(p, nk[0], nk[1], -s.phi, () => p.poly(rrect(-M(0.055), -M(0.05), M(0.055), M(0.06), 12), PJ_DRESS.skin, 4.5));
};
/** the pyjama collar + shoulder peeking under his chin (lying) */
const pjCollar = (p: Pen) => {
  const c = U(-0.6, 0.645);
  p.ell(c[0], c[1], M(0.09), M(0.07), AL_PAL.pj, 5);
  p.stroke(thru([c[0] - M(0.07), c[1] - M(0.045)], [c[0] - M(0.04), c[1] - M(0.06)], [c[0] + M(0.0), c[1] - M(0.065)], 6), 3.4, AL_PAL.piping);
};

// ---- the mouths (head-local, B_A units; NEVER a tongue) ----
const MY = 0.45 * B_A;
const drawMouth = (p: Pen, m: BeanBed["mouth"], ph: number, snore: number) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  switch (m) {
    case "stare": p.stroke(thru([-13, MY + 4], [0, MY + 1], [13, MY + 4], 8), 7); break;
    case "smug": p.stroke(thru([-22, MY + 6], [2, MY + 9], [24, MY - 5], 8), 7); p.arc(27, MY - 2, 5, 6, 270, 450, 3.5); break;
    case "snore": { const k = 0.8 + 0.25 * snore; p.ell(0, MY + 5, 9 * k, 11 * k, MOUTH_C, 5); break; }
    case "grin": {
      const m2: P2[] = [...thru([-30, MY - 2], [0, MY + 24], [30, MY - 2], 12), ...thru([30, MY - 2], [0, MY + 4], [-30, MY - 2], 10).slice(1)];
      p.poly(m2, MOUTH_C, 5); p.clip(m2, () => p.poly(rrect(-30, MY - 6, 30, MY + 7, 3), WHITE, 0)); p.poly(m2, null, 5);
      for (const sd of [-1, 1]) p.arc(sd * 33, MY - 3, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3); break;
    }
    case "wha": {
      // the crooked dazed "wha?": a lopsided open mouth sagging to one side, top teeth, NO tongue
      const w = ph ? 1 : 0.96, m2: P2[] = [...thru([-22, MY + 2], [-4, MY - 6], [20, MY - 12], 10), ...thru([20, MY - 12], [10 * w, MY + 18], [-22, MY + 2], 12).slice(1)];
      p.poly(m2, MOUTH_C, 5);
      p.clip(m2, () => p.poly([[-24, MY - 14], [24, MY - 22], [24, MY - 6], [-24, MY + 4]], WHITE, 0));
      p.poly(m2, null, 5);
      p.stroke([[-6, MY - 3], [-5, MY + 3]], 2, rgba(INK, 0.5)); p.stroke([[7, MY - 7], [8, MY - 1]], 2, rgba(INK, 0.5));
      break;
    }
  }
};
/** THE MEME overlays (head-local): the huge SPIRAL eye (screen-left), the crest of hair BLASTED UP, the pillow crease */
const memeOver = (p: Pen, s: BeanBed) => {
  const k = s.meme.k, a = B_A;
  if (k < 0.01) return;
  alpha(p, Math.min(1, k * 1.5), () => {
    // the pillow CREASE: red wavy lines across the screen-right cheek
    for (const dy of [0, 13]) p.stroke(thru([0.36 * a, 0.18 * a + dy], [0.58 * a, 0.28 * a + dy], [0.84 * a, 0.2 * a + dy], 8), 4.5, rgba(AL_PAL.crease, 0.85));
    // THE HUGE ROUND EYE with a turning spiral pupil
    const ex = -EYE_X - 4, ey = EYE_Y - 4, R = 40 * (0.6 + 0.4 * k);
    p.ell(ex, ey, R, R * 1.04, "#fffaf2", 5.5);
    const g = p.g; g.save(); g.translate(ex, ey); g.rotate(-s.meme.spiral);
    const sp: P2[] = []; for (let i = 0; i <= 64; i++) { const th = (i / 64) * Math.PI * 5, r = 2 + (R * 0.78 - 2) * (i / 64); sp.push([Math.cos(th) * r, Math.sin(th) * r]); }
    p.stroke(sp, 4.5, INK); g.restore();
    p.dot(ex - R * 0.42, ey - R * 0.45, 6, WHITE);
  });
  // the HAIR blasted straight UP: a tall spiky crest (springs up, quivers on frame pairs)
  const hk = Math.max(0, s.meme.hair);
  if (hk > 0.01) {
    const sp: [number, number, number][] = [[-0.62, -0.62, -0.5], [-0.36, -0.86, -0.22], [-0.1, -0.96, -0.06], [0.16, -0.95, 0.1], [0.42, -0.84, 0.26], [0.66, -0.62, 0.52]];
    sp.forEach(([x, y, an], i) => {
      const L = (0.78 + 0.2 * ((i * 7) % 3) / 2) * a * hk, q = (s.meme.ph ? 1 : -1) * 0.035 * (i % 2 ? 1 : -1);
      local(p, x * a, y * a, an + q, () => p.poly([[-0.17 * a, 0.12 * a], [-0.05 * a, -L * 0.55], [0.0, -L], [0.06 * a, -L * 0.5], [0.17 * a, 0.12 * a]], mul(AL_PAL.hair, [1.12, 1.08, 1]), 4.5));
    });
  }
};
/** the drool bead (head-local): a tiny shiny drop at the mouth corner */
const droolBead = (p: Pen, k: number) => { if (k < 0.05) return; local(p, 14, MY + 14, 0, () => { p.poly([[0, -6], [7, 4], [0, 12], [-7, 4]], AL_PAL.drool, 3); p.dot(-2, 2, 2.4, WHITE); }, k); };

/** draw BEAN in bed (card units) */
export const drawBeanBed = (p: Pen, s: BeanBed) => {
  const olS = p.ol; p.ol = 5;
  pillow(p, s.lt);
  if (s.sit > 0.08) pjTorso(p, s); else pjCollar(p);
  // the arms go BEFORE the quilt (only what leaves the quilt shows); the hands over it
  alArm(p, s.armL, s.dress, "arm"); alArm(p, s.armR, s.dress, "arm");
  const yTop = U(0, s.quilt.top)[1], yBot = U(0, 0.4)[1], x0 = U(s.quilt.x0, 0)[0], x1 = U(BED_X1 - 0.02, 0)[0];
  patchwork(p, x0, x1, yTop, yBot, M(0.07), M(0.05), s.lt, true);
  const headFirst = s.sit > 0.5;
  const head = () => {
    rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K);
    local(p, s.hc[0], s.hc[1], s.tilt, () => { drawMouth(p, s.mouth, s.meme.ph, s.head.mouth === "flat" ? 0 : 0); droolBead(p, s.drool); memeOver(p, s); }, HEAD_K);
  };
  if (headFirst) head();
  if (s.sign) drawSignAt(p, s.sign.grip, s.sign.s);
  alArm(p, s.armL, s.dress, "hand"); alArm(p, s.armR, s.dress, "hand");
  if (!headFirst) head();
  p.ol = olS;
};
const drawSignAt = (p: Pen, grip: P2, s: number) => {
  const g = p.g, c = signCenter(grip, 1);
  g.save(); g.translate(grip[0], grip[1]); g.scale(s, s); g.rotate(0.05); g.translate(-grip[0], -grip[1]);
  followSignRl(p, c, grip, SIGN_K);
  g.restore();
};
/** the quilt's FRONT DRAPE (on DRAPE_K): the same patchwork hanging over the bed's front edge */
export const drawDrape = (p: Pen, x0w: number) => {
  const olS = p.ol; p.ol = 5;
  patchwork(p, U(x0w + 0.03, 0)[0], U(BED_X1 + 0.02, 0)[0], U(0, 0.6)[1], U(0, 0.26)[1], M(0.06), M(0.05), -2.3, false);
  p.ol = olS;
};
/** the card-unit bbox points of BEAN in bed */
export const bedPts = (s: BeanBed): P2[] => {
  const a = HEAD_K * B_A * 1.7, pts: P2[] = [U(-1.32, 0.45), U(BED_X1, 0.38), U(BED_X1, s.quilt.top + 0.03), [s.hc[0] - a, s.hc[1] - a], [s.hc[0] + a, s.hc[1] + a], [s.hc[0] - a, s.hc[1] + a], [s.hc[0] + a, s.hc[1] - a]];
  if (s.meme.hair > 0.01) pts.push([s.hc[0], s.hc[1] - a * 1.6]);
  for (const A of [s.armR, s.armL]) pts.push([A.E[0], A.E[1]], [A.W[0] - M(0.16), A.W[1] - M(0.16)], [A.W[0] + M(0.16), A.W[1] + M(0.16)]);
  if (s.sign) { const c = signCenter(s.sign.grip, s.sign.s); pts.push([c[0] - M(0.32), c[1] - M(0.16)], [c[0] + M(0.32), c[1] + M(0.16)]); }
  return pts;
};
void glow; void QUILT_Y; void keys; void wob; void cyc;
