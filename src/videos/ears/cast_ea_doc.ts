// OWNER: agent c (cast + fx). THE DOCTOR + THE PATIENTS of "Ears" (shot 2, THE CLINIC), rebuilt on the channel kit (cast_ea_kit: cute
// cartoon eyes, round C-ears, 3D-IK mitten arms with sleeves + cuffs; window cards in cast.ts).
// THE DOCTOR: a generic round friendly cartoon BLOB (WIDE + round, DOC_H tall, mint doc / docDk), a white COAT (lapels, two round buttons
// coatBtn, a pocket), a round silver HEAD MIRROR on a dark band (headMirror / headMirrorHi / headBand) on his forehead, cute eyes, rosy
// cheeks, two cute round C-ears, stubby COAT-SLEEVED arms (cuffs), round MITTENS (no thumb bump). NO STETHOSCOPE, no tubes, no cables.
//   TAP (docAt.tap / lampAt.press: his RIGHT (screen-left) flat open mitten DOWN on the switch puck: the palm lands ON body's puckTopAt
//   projected onto his card, 216-234), "HMM" (docAt.hmm: to the lens, brows up, a little smile), RULER (measureAt.ruler: the SHORT FLAT RULER
//   (ruler / rulerDk, ink ticks, NO numbers, ~0.2 m) upright in his LEFT (screen-right) mitten, centred at EAR height beside the front
//   patient's screen-left ear (story MEASURE_EAR projected), a tiny tap on each measureAt.tick; held dead still for the loupe), PROUD.
//   The ruler is in his left mitten (at chest height) from the cut, so it is never a bare stick appearing from nowhere.
// THE PATIENTS (patient0..7): round WIDE cute blob folk in pastels (PATIENT_H tall, wider at the bottom, two cute round C-ears at
//   PATIENT_EAR_Y, cute eyes, a tiny smile, stubby arms with mittens resting at chest height), side by side in the queue (cast.ts patientAt);
//   the measured one looks up at the ruler, then beams + hops off screen-right; the others watch the doctor; blinks (blobBlinkAt).
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, alpha, rrect, glow } from "./cast_kit";
import { V3, EA_PAL, DOC_H, PATIENT_H, PATIENT_EAR_Y, docAt, lampAt, measureAt, blobBlinkAt, cycSin } from "./story";
import { Card, worldU } from "./fx_cam";
import { BEAN_SC } from "./cast_rl_limb";
import { M, U, HEAD_K, MArm, armTo, mixArm, palmOf, sleeve, mitten, Dress, cEar, EAR_HH, HeadS, headS0, setEyes, setBrows, curve, dSmile, drawMouth, sm, E1 } from "./cast_ea_kit";
import { cuteEye } from "./cast_dm_eye";
import { EYE_X, EYE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";

const P = EA_PAL;
// ---------------- THE DOCTOR ----------------
export const DOC_A = 0.37, DOC_FACE_Y = DOC_H * 0.72, DOC_HK = HEAD_K * 0.95, DOC_SH: P2 = [0.3, 0.6];
export const RULER_L = 0.3, RULER_W = 0.054, ARM_K = 0.62;
export const DOC_HAND_DZ = 0.12;
export type DocS = { f: number; lt: number; head: HeadS; armR: MArm; armL: MArm; ruler: P2; br: number };
const docDress: Dress = { cloth: P.coat, clothDk: P.coatDk, cuff: P.coatDk, skin: P.doc, w: M(0.075) };
/** the doctor's card (his soles DOC_O, a hair behind the patients' plane so the cards never fight) */
export const docCard = (O: V3): Card => ({ O: [O[0], O[1], O[2] - 0.03], S: BEAN_SC, yaw: 0 });
export const docState = (t: number, lt: number, K: Card, C: V3, puck: V3, ear: V3): DocS => {
  const f = Math.round(t * 30 * 1000) / 1000, D = docAt(t), L = lampAt(t), Ms = measureAt(t);
  const br = 0.006 * cycSin(f, 1);
  const h = headS0(lt);
  h.mouth = curve(16, dSmile); h.blush = 0.55;
  // the tap: eyes on the puck (screen-left, down); then the patients (screen-right); "hmm" to the lens; proud at the loupe
  const tapK = sm(D.tap);
  setEyes(h, { look: [0.75, 0.05], wide: 0.4, bot: 0.08 }, 1);
  if (tapK > 0.001) setEyes(h, { look: [-0.75, 0.4], wide: 0.45 }, tapK);
  if (D.hmm > 0.001) { const k = D.hmm; setEyes(h, { look: [0, 0], wide: 0.55, bot: 0.04 }, k); setBrows(h, [-10, -14], k); h.browUp = [6 * k, 2 * k]; if (k > 0.3) h.mouth = curve(12, (u) => 5 + 5 * (1 - u * u) - 3 * u); }
  if (D.proud > 0.001) { const k = D.proud; setEyes(h, { bot: 0.2, wide: 0.3, look: [0.6, 0.1] }, k); setBrows(h, [-6, -9], k); h.mouth = curve(18, dSmile); }
  const bl = blobBlinkAt(t, 0);
  h.eyes = h.eyes.map((e) => ({ ...e, lid: Math.max(e.lid, bl) })) as [E1, E1];
  // arms (stubby: ARM_K x BEAN's lengths)
  const SR = U(-DOC_SH[0], DOC_SH[1] + br), SL = U(DOC_SH[0], DOC_SH[1] + br), Z = M(0.08);
  const restR = armTo(SR, U(-0.2, 0.68), 1.2, [-0.6, 1, 0.5], Z, 0, ARM_K);
  const restL = armTo(SL, U(0.22, 0.68), -0.12, [0.6, 1, 0.5], Z, 0, ARM_K);
  // TAP: the flat open mitten DOWN on the puck (pointing screen-left), press = lampAt.press
  const pk = worldU(K, puck, C);
  const tapUp = armTo(SR, [pk[0] + M(0.02), pk[1] - M(0.075)], -1.45, [-0.6, 1, 0.3], Z, 1, ARM_K);
  const tapDn = armTo(SR, [pk[0] + M(0.02), pk[1] - M(0.03)], -1.45, [-0.6, 1, 0.3], Z, 1, ARM_K);
  const armR = mixArm(restR, mixArm(tapUp, tapDn, sm(L.press), 0), tapK, M(0.03));
  // RULER: centred at the measured ear (MEASURE_EAR projected), held upright in his LEFT mitten (its lower third in the mitten)
  const er = worldU(K, ear, C);
  // the arm reaches the ear (its lengths stretch just enough: the ruler's centre lands ON the measured ear, never short at his shoulder)
  const rT: P2 = [er[0] + M(0.04), er[1] + M(RULER_L * 0.3) + M(0.008) * Ms.tick];
  const reach = Math.hypot(rT[0] - SL[0], rT[1] - SL[1], Z) / (M(0.5) * 0.98);
  const rulerUp = armTo(SL, rT, 0, [0.6, 1, 0.3], Z, 0, Math.max(ARM_K, Math.min(1.1, reach)));
  const armL = mixArm(restL, rulerUp, sm(Ms.ruler), M(0.02));
  const pl = palmOf(armL), a = armL.a;
  const ruler: P2 = [pl[0] + Math.sin(a) * M(RULER_L * 0.3), pl[1] - Math.cos(a) * M(RULER_L * 0.3)];
  return { f, lt, head: h, armR, armL, ruler, br };
};
/** a blob body: a wide round bean (soft superellipse, wider at the bottom) */
const blobBody = (cy: number, a: number, b: number, seed: number) => blobPts(300, cy, { a, b, nTop: 2.25, nBot: 2.7, egg: 0.12, asym: 0, rot: 0, noise: 0.006, seed }, 72);
/** a blob's face (head-local B_A units): cute eyes + brows + mouth + cheeks */
const blobFace = (p: Pen, h: HeadS, skin: string) => {
  for (const sd of [-1, 1]) glow(p, sd * 0.66 * B_A, 0.38 * B_A, 0.24 * B_A, "#ff7a8a", 0.25 + 0.35 * h.blush);
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    const e = sd < 0 ? h.eyes[0] : h.eyes[1];
    local(p, sd * EYE_X, EYE_Y, 0, () => {
      cuteEye(p, 0, 0, { ...e, wide: Math.min(1, e.wide ?? 0), sd, skin, iris: "#2a2030" });
      const k = h.gloss * Math.max(0, 1 - e.lid * 1.6);
      if (k > 0.02) alpha(p, k, () => { p.dot(-10, -11, 6.5, rgba(WHITE, 0.95)); p.dot(9, 9, 3, rgba(WHITE, 0.9)); });
    });
    const by = EYE_Y - 46 - (sd < 0 ? h.browUp[0] : h.browUp[1]), b = h.brows;
    p.g.lineCap = "round"; p.stroke(thru([sd * (EYE_X - 21), by + b[0]], [sd * EYE_X, by + (b[0] + b[1]) / 2 - 4], [sd * (EYE_X + 21), by + b[1]], 10), 8.5);
  }
  drawMouth(p, h.mouth);
};
export const drawDocBody = (p: Pen, s: DocS) => {
  const olS = p.ol; p.ol = 5;
  const a = M(DOC_A), b = M(DOC_H / 2), cy = U(0, DOC_H / 2 + s.br * 0.5)[1], fc = U(0, DOC_FACE_Y + s.br)[1];
  // the ears (behind the body outline): attached at the body's edge at eye height
  local(p, 300, fc, 0, () => { for (const sd of [-1, 1]) cEar(p, sd, 1, 0, P.doc, s.lt, P.docDk, [sd * (M(DOC_A * 0.88) / DOC_HK), 6], EAR_HH * 0.85); }, DOC_HK);
  const pts = blobBody(cy, a, b, 17);
  p.shadedFill(pts, P.doc, P.docDk, s.lt, a, 0.4);
  p.clip(pts, () => {
    // THE COAT: covers the lower body, a V opening with lapels, two buttons, a pocket
    const yT = U(0, 0.62)[1], yV = U(0, 0.46)[1], xl = U(-0.6, 0)[0], xr = U(0.6, 0)[0];
    const shape: P2[] = [[xl, yT + M(0.02)], [U(-0.13, 0)[0], yT - M(0.01)], [300, yV], [U(0.13, 0)[0], yT - M(0.01)], [xr, yT + M(0.02)], [xr, 1100], [xl, 1100]];
    p.shadedFill(shape, P.coat, P.coatDk, s.lt, a, 0.45); p.poly(shape, null, 4.5);
    for (const sd of [-1, 1]) p.poly([[300 + sd * M(0.13), yT - M(0.01)], [300 + sd * M(0.03), yV + M(0.03)], [300 + sd * M(0.11), yV - M(0.03)], [300 + sd * M(0.23), yT + M(0.03)]], P.coat, 4);
    p.ell(300, U(0, 0.28)[1], 8, 8, P.coatBtn, 3.5); p.ell(300, U(0, 0.17)[1], 8, 8, P.coatBtn, 3.5);
    p.poly(rrect(U(0.12, 0)[0], U(0, 0.36)[1], U(0.25, 0)[0], U(0, 0.26)[1], 6), rgba(P.coatDk, 0.6), 3.5);
    // the head band
    const yb = U(0, DOC_H * 0.9)[1];
    p.stroke(thru([U(-0.45, 0)[0], yb + M(0.025)], [300, yb - M(0.015)], [U(0.45, 0)[0], yb + M(0.025)], 12), M(0.03), P.headBand);
  });
  p.inkRing(pts, 5, 6, 0.4);
  // THE HEAD MIRROR (a round silver disc on the band, a shine arc)
  const mc = U(-0.13, DOC_H * 0.9 - 0.005);
  p.ell(mc[0], mc[1], M(0.072), M(0.072), P.headMirror, 5);
  p.ell(mc[0], mc[1], M(0.05), M(0.05), null, 3);
  alpha(p, 0.9, () => p.arc(mc[0], mc[1], M(0.056), M(0.056), 200, 260, 5, P.headMirrorHi));
  local(p, 300, fc, 0, () => blobFace(p, s.head, P.doc), DOC_HK);
  p.ol = olS;
};
/** THE SHORT FLAT RULER (upright, centre c): a yellow strip, ink ticks (NO numbers) */
const drawRuler = (p: Pen, c: P2) => {
  const w = M(RULER_W), l = M(RULER_L);
  p.poly(rrect(c[0] - w / 2, c[1] - l / 2, c[0] + w / 2, c[1] + l / 2, 4), P.ruler, 4.5);
  p.stroke([[c[0] + w * 0.28, c[1] - l / 2 + 4], [c[0] + w * 0.28, c[1] + l / 2 - 4]], 3, rgba(P.rulerDk, 0.8));
  for (let i = 1; i < 20; i++) { const y = c[1] - l / 2 + (l * i) / 20, L = i % 5 === 0 ? w * 0.55 : w * 0.3; p.stroke([[c[0] - w / 2 + 2, y], [c[0] - w / 2 + 2 + L, y]], 2.4, P.tick); }
};
export const drawDocHands = (p: Pen, s: DocS) => {
  const olS = p.ol; p.ol = 5;
  sleeve(p, s.armR, docDress); sleeve(p, s.armL, docDress);
  drawRuler(p, s.ruler);
  mitten(p, s.armR, P.doc, s.lt); mitten(p, s.armL, P.doc, s.lt);
  p.ol = olS;
};
export const docBodyPts = (): P2[] => [U(-DOC_A - 0.2, 0), U(DOC_A + 0.2, DOC_H + 0.06)];
export const docHandPts = (s: DocS): P2[] => {
  const pts: P2[] = [];
  for (const A of [s.armR, s.armL]) pts.push(A.S, A.E, [A.W[0] - M(0.12), A.W[1] - M(0.12)], [A.W[0] + M(0.12), A.W[1] + M(0.12)]);
  pts.push([s.ruler[0] - M(0.05), s.ruler[1] - M(RULER_L / 2 + 0.03)], [s.ruler[0] + M(0.05), s.ruler[1] + M(RULER_L / 2 + 0.03)]);
  return pts;
};
/** the ruler's top end (card units) */
export const rulerTop = (s: DocS): P2 => [s.ruler[0], s.ruler[1] - M(RULER_L / 2)];

// ---------------- THE PATIENTS ----------------
export const PAT_A = 0.3, PAT_HK = HEAD_K * 0.85;
export type PatS = { i: number; lt: number; head: HeadS; hop: number; armR: MArm; armL: MArm; br: number; role: number };
/** patient i's state: role 0 = being measured (front), 1 = waiting, 2 = leaving (a beaming hop) */
export const patState = (i: number, t: number, lt: number, hop: number, role: 0 | 1 | 2): PatS => {
  const f = t * 30, h = headS0(lt), Ms = measureAt(t);
  h.blush = 0.5; h.mouth = curve(13, dSmile);
  if (role === 1) setEyes(h, { look: [-0.7, 0.1], wide: 0.35, bot: 0.06 }, 1);
  if (role === 0) { setEyes(h, { look: [-0.65, -0.45], wide: 0.6, bot: 0 }, 1); setBrows(h, [-8, -10], 1); h.mouth = Ms.tick > 0.3 ? { kind: "o", k: 0.35 } : curve(14, dSmile); }
  if (role === 2) { setEyes(h, { look: [0.3, -0.1], wide: 0.4, bot: 0.22 }, 1); setBrows(h, [-9, -12], 1); h.mouth = { kind: "grin", k: 0.7 }; h.blush = 0.8; }
  const bl = blobBlinkAt(t, i + 1);
  h.eyes = h.eyes.map((e) => ({ ...e, lid: Math.max(e.lid, bl) })) as [E1, E1];
  const br = 0.005 * cycSin(f, 1, i * 0.23);
  const ak = 0.45, SR = U(-PAT_A * 0.84, 0.47 + br), SL = U(PAT_A * 0.84, 0.47 + br);
  // resting at chest height on the round front (the leaving one: open mittens up at shoulder height, a happy "yay")
  const yay = role === 2;
  const armR = yay ? armTo(SR, U(-0.36, 0.6), -0.45, [-0.8, 1, 0.3], M(0.04), 0.6, ak) : armTo(SR, U(-0.14, 0.46 + br), 1.25, [-0.6, 1, 0.5], M(0.06), 0, ak);
  const armL = yay ? armTo(SL, U(0.36, 0.6), 0.45, [0.8, 1, 0.3], M(0.04), 0.6, ak) : armTo(SL, U(0.14, 0.46 + br), -1.25, [0.6, 1, 0.5], M(0.06), 0, ak);
  return { i, lt, head: h, hop, armR, armL, br, role };
};
const mixShade = (c: string) => { const n = parseInt(c.slice(1), 16), k = 0.8; return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k).toString(16).padStart(2, "0")).join(""); };
export const drawPatient = (p: Pen, s: PatS) => {
  const olS = p.ol; p.ol = 5;
  const col = (P as Record<string, string>)[`patient${s.i % 8}`], dy = M(0.05 * s.hop);
  local(p, 0, -dy, 0, () => {
    const a = M(PAT_A), b = M(PATIENT_H / 2), cy = U(0, PATIENT_H / 2 + s.br * 0.4)[1], fc = U(0, PATIENT_EAR_Y - 0.03 + s.br)[1];
    local(p, 300, fc, 0, () => { for (const sd of [-1, 1]) cEar(p, sd, 1, 0, col, s.lt, "#e89a90", [sd * (M(PAT_A * 0.86) / PAT_HK), 10], EAR_HH * 0.85); }, PAT_HK);
    const pts = blobBody(cy, a, b, 40 + s.i);
    p.shadedFill(pts, col, mixShade(col), s.lt, a, 0.4);
    p.clip(pts, () => p.ell(U(-0.1, 0)[0], U(0, PATIENT_H * 0.86)[1], M(0.08), M(0.05), rgba(WHITE, 0.3), 0));
    p.inkRing(pts, 5, 6, 0.4);
    local(p, 300, fc, 0, () => blobFace(p, s.head, col), PAT_HK);
    const d: Dress = { cloth: col, clothDk: mixShade(col), cuff: col, skin: col, w: M(0.07) };
    sleeve(p, s.armR, d); sleeve(p, s.armL, d);
    mitten(p, s.armR, col, s.lt); mitten(p, s.armL, col, s.lt);
  });
  p.ol = olS;
};
export const patPts = (): P2[] => [U(-PAT_A - 0.16, 0), U(PAT_A + 0.16, PATIENT_H + 0.14)];
export { INK };
