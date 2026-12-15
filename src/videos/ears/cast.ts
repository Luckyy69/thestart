// OWNER: agent c (cast + fx). Every CHARACTER of "Ears" (window cards on the channel kit, ink outlines), pure functions of (id, t) keyed off
// story state.
//   BEAN (shots 1 + 4): cast_ea_bean.ts beanStandState: standing at the vanity (beanStandAt), STARTLE / CHECK / WONDER / DEADPAN / ALARMED /
//     LEAN (hookAt, seriousAt, beanMoodAt), ears earScaleAt(t, "bean"). Two layers: BODY (legs, tee, head) + HANDS (sleeves + mittens,
//     BEAN_HAND_DZ nearer).
//   THE REFLECTION (shots 1 + 4): the same BEAN state MIRRORED (the drawing flipped about its centre line, the light mirrored), its ears at
//     earScaleAt(t, "refl") (bigger: the hook gag), on its own card at reflSoles behind the mirror glass (inside sets' mirrored half-room).
//   GRANDPA BEAN (shot 3): cast_ea_bean.ts gpState: seated in the rocker (gpCard: grandpaSeatAt + THE LIFT; the chair's rock carries him),
//     ageAt, flapAt (THE MEME), gravityAt, THE APPLE (hanging / falling: an fx-style card at appleAt.p; caught + held: drawn IN his mittens on
//     the HANDS layer at APPLE_CATCH), THE FOLLOW sign (board + pole ONE piece about his RIGHT fist, HANDS layer). Three layers: BODY, LAP
//     (knees + shins + slippers in front of the chair's apron), HANDS (in front of the chair's arm tops).
//   THE DOCTOR + THE PATIENTS (shot 2): cast_ea_doc.ts (docAt, lampAt.press, measureAt, blobBlinkAt); the doctor's BODY + HANDS layers (his
//     tapping mitten lands ON body puckTopAt, the ruler ON story MEASURE_EAR, both projected along the camera ray onto his card).
// CONTRACTS (fx / lightfx / overlays read these): headAt, earAt, handAt, rulerTipAt, appleAtW, signAt, signHomeAt, headScr, castAt, Who,
// patientAt, safeTurn. Every contract point is the DRAWN point (world, on the layer it is drawn on) for the story shot camera.
import { Stage, CamInfo, FxPlace, prepStage } from "../bridge/cast";
import { Pen } from "../bridge/toon";
import { V3, FPS, BEAN_HEAD_R, QUEUE, QUEUE_EXIT, CLINIC, MEASURE_EAR, DOC_O, inBath, inClinic, inPorch, measureAt, appleAt, APPLE_R } from "./story";
import { camB, ndc, visH, unitW, nearer, Card } from "./fx_cam";
import { P2 } from "./cast_kit";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import { UM } from "./cast_rl_limb";
import { EAR_ATT, EAR_HH, HEAD_K, palmOf, M, sm } from "./cast_ea_kit";
import { beanStandState, gpState, beanCard, reflCard, gpCard, BeanSt, drawBody, drawHands, drawLap, drawApple, bodyPts, handPts, lapPts, headPt, GP_LAP_DZ, GP_HAND_DZ, BEAN_HAND_DZ } from "./cast_ea_bean";
import { docCard, docState, DocS, drawDocBody, drawDocHands, docBodyPts, docHandPts, rulerTop, DOC_HAND_DZ, DOC_FACE_Y, patState, drawPatient, patPts, PAT_A } from "./cast_ea_doc";
import { puckTopAt } from "./body";
export { safeTurn } from "./cast_dm_arm";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** every character */
export type Who = "bean" | "refl" | "doctor" | "patient";
/** the soles of patient i at t (world): its queue spot (after measureAt.front shuffles), leaving toward QUEUE_EXIT when measured */
export const patientAt = (i: number, t: number): { p: V3; hop: number; on: boolean; spot: number } => {
  const m = measureAt(t), spot = i - m.front - m.shuffle;
  if (spot < 0) { const u = Math.min(1, -spot); return { p: at(CLINIC, QUEUE[0][0] + (QUEUE_EXIT[0] - QUEUE[0][0]) * u, 0, QUEUE[0][2] + (QUEUE_EXIT[2] - QUEUE[0][2]) * u), hop: Math.abs(Math.sin(u * Math.PI * 3)), on: u < 1, spot }; }
  const k = Math.min(QUEUE.length - 1.001, spot), j = Math.floor(k), u = k - j, A = QUEUE[j], B = QUEUE[j + 1];
  return { p: at(CLINIC, A[0] + (B[0] - A[0]) * u, 0, A[2] + (B[2] - A[2]) * u), hop: m.shuffle > 0 ? Math.sin(m.shuffle * Math.PI) : 0, on: spot <= QUEUE.length - 1, spot };
};
const DOC_W: V3 = at(CLINIC, DOC_O[0], DOC_O[1], DOC_O[2]);
const EAR_W: V3 = at(CLINIC, MEASURE_EAR[0], MEASURE_EAR[1], MEASURE_EAR[2]);
const DOC_K = docCard(DOC_W);

// ---------------- memoised states (per t + camera position) ----------------
const memo = new Map<string, unknown>();
const remember = <T>(key: string, fn: () => T): T => {
  const hit = memo.get(key);
  if (hit !== undefined) return hit as T;
  const v = fn(); memo.set(key, v); if (memo.size > 160) memo.delete(memo.keys().next().value as string);
  return v;
};
const ck = (C: V3) => C.map((v) => v.toFixed(4)).join(",");
const beanAt = (id: number, t: number, lt: number, mirror: boolean) => remember(`b|${id}|${t.toFixed(4)}|${lt}|${mirror}`, () => beanStandState(id, t, lt, mirror));
const gpAt = (id: number, t: number, lt: number, C: V3) => remember(`g|${id}|${t.toFixed(4)}|${lt}|${ck(C)}`, () => gpState(id, t, lt, C));
const docAtS = (t: number, lt: number, C: V3) => remember(`d|${t.toFixed(4)}|${lt}|${ck(C)}`, () => docState(t, lt, DOC_K, C, puckTopAt(t), EAR_W));
const C0 = (id: number, t: number): V3 => camOf(id, F(t)).C;
/** the mirrored card-unit point (THE REFLECTION is drawn flipped about x 300) */
const mir = (q: P2): P2 => [600 - q[0], q[1]];

/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "doctor") return unitW(DOC_K, [300, 975 - DOC_FACE_Y * UM]);
  if (who === "patient") { const m = measureAt(t), pa = patientAt(Math.max(0, m.front), t); return at(pa.p, 0, 0.67 + 0.05 * pa.hop, 0); }
  if (inPorch(id)) return unitW(gpCard(id, t), gpAt(id, t, -2.3, C0(id, t)).hc);
  if (who === "refl") return unitW(reflCard(id, t), mir(beanAt(id, t, -2.3, true).hc));
  return unitW(beanCard(id, t), beanAt(id, t, -2.3, false).hc);
};
/** an ear's centre (world): side -1 = screen-left, +1 = screen-right (BEAN / the reflection / GRANDPA; the doctor + the front patient approx.) */
export const earAt = (id: number, t: number, side: -1 | 1 = 1, who: Who = "bean"): V3 => {
  const earC = (s: BeanSt, sd: number): P2 => { const a = EAR_ATT(sd), w = EAR_HH * 0.74; return headPt(s, [a[0] + sd * w * 0.78 * s.head.earK, a[1]]); };
  if (who === "doctor" || who === "patient") { const h = headAt(id, t, who); return [h[0] + side * (who === "doctor" ? 0.38 : 0.31), h[1] + 0.03, h[2]]; }
  if (inPorch(id)) return unitW(gpCard(id, t), earC(gpAt(id, t, -2.3, C0(id, t)), side));
  if (who === "refl") return unitW(reflCard(id, t), mir(earC(beanAt(id, t, -2.3, true), -side)));
  return unitW(beanCard(id, t), earC(beanAt(id, t, -2.3, false), side));
};
/** a hand (world, the palm centre, on the HANDS layer). R = his RIGHT (screen-left; the reflection's R is mirrored), L = his LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  const C = C0(id, t);
  if (who === "doctor") { const s = docAtS(t, -2.3, C); return unitW(nearer(DOC_K, C, DOC_HAND_DZ), palmOf(side === "R" ? s.armR : s.armL)); }
  if (who === "patient") return headAt(id, t, "patient");
  if (inPorch(id)) { const s = gpAt(id, t, -2.3, C); return unitW(nearer(gpCard(id, t), C, GP_HAND_DZ), palmOf(side === "R" ? s.armR : s.armL)); }
  if (who === "refl") { const s = beanAt(id, t, -2.3, true); return unitW(nearer(reflCard(id, t), C, BEAN_HAND_DZ), mir(palmOf(side === "R" ? s.armR : s.armL))); }
  const s = beanAt(id, t, -2.3, false);
  return unitW(nearer(beanCard(id, t), C, BEAN_HAND_DZ), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx) the doctor's ruler top (world, on his HANDS layer) */
export const rulerTipAt = (id: number, t: number): V3 => { const C = C0(id, t); return unitW(nearer(DOC_K, C, DOC_HAND_DZ), rulerTop(docAtS(t, -2.3, C))); };
/** (fx) THE APPLE's world point (hanging / falling: story appleAt.p; held: drawn in his mittens on the HANDS layer) */
export const appleAtW = (id: number, t: number): V3 => {
  const a = appleAt(t);
  if (!a.held || !inPorch(id)) return a.p;
  const C = C0(id, t), s = gpAt(id, t, -2.3, C);
  return s.apple ? unitW(nearer(gpCard(id, t), C, GP_HAND_DZ), s.apple.c) : a.p;
};
/** (fx / lightfx) the FOLLOW board centre (world, HANDS layer; shot 3 while shown; null otherwise) */
export const signAt = (id: number, t: number): V3 | null => {
  if (!inPorch(id)) return null;
  const C = C0(id, t), s = gpAt(id, t, -2.3, C);
  if (!s.sign) return null;
  const g = s.sign.grip, b = s.sign.board, k = s.sign.s;
  return unitW(nearer(gpCard(id, t), C, GP_HAND_DZ), [g[0] + (b[0] - g[0]) * k, g[1] + (b[1] - g[1]) * k]);
};
/** (fx) the FOLLOW board's full-size centre (world, HANDS layer): THE POOF's centre */
export const signHomeAt = (id: number, t: number): V3 => {
  const C = C0(id, Math.min(t, 685 / FPS)), tt = Math.max(640 / FPS, Math.min(t, 685 / FPS)), s = gpAt(3, tt, -2.3, C);
  void id;
  return s.sign ? unitW(nearer(gpCard(3, tt), C, GP_HAND_DZ), s.sign.board) : unitW(gpCard(3, tt), [300, 0]);
};
/** (fx / overlays) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (BEAN_HEAD_R / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

// ---------------- the cards ----------------
const mirrored = (fn: (p: Pen) => void) => (p: Pen) => { const g = p.g; g.save(); g.translate(600, 0); g.scale(-1, 1); fn(p); g.restore(); };
const mirBB = (pts: P2[]): P2[] => pts.map(mir);
const beanCards = (out: Stage, B: ReturnType<typeof camOf>, id: number, s: BeanSt, K: Card, tag: string, mirror: boolean) => {
  const kB = fkey({ hip: s.hip, phi: s.phi, hc: s.hc, tilt: s.tilt, br: s.br, head: s.head, lt: s.lt, age: s.age });
  const kH = fkey({ armR: { S: s.armR.S, E: s.armR.E, W: s.armR.W, a: s.armR.a, f: s.armR.flat }, armL: { S: s.armL.S, E: s.armL.E, W: s.armL.W, a: s.armL.a, f: s.armL.flat }, apple: s.apple, sign: s.sign, lt: s.lt, age: s.age });
  const bp = bodyPts(s), hp = handPts(s);
  windowed(out.places, B, `ea${tag}B|${id}|${kB}`, K, bbOf(mirror ? mirBB(bp) : bp, M(0.06)), mirror ? mirrored((p) => drawBody(p, s)) : (p) => drawBody(p, s), { shadow: false, cap: 2048 });
  if (s.mode === "seat") windowed(out.places, B, `ea${tag}L|${id}|${fkey({ age: s.age, lt: s.lt })}`, nearer(K, B.C, GP_LAP_DZ), bbOf(lapPts(), M(0.04)), (p) => drawLap(p, s), { shadow: false, cap: 1600 });
  const HK = nearer(K, B.C, s.mode === "seat" ? GP_HAND_DZ : BEAN_HAND_DZ);
  windowed(out.places, B, `ea${tag}H|${id}|${kH}`, HK, bbOf(mirror ? mirBB(hp) : hp, M(0.04)), mirror ? mirrored((p) => drawHands(p, s)) : (p) => drawHands(p, s), { shadow: false, cap: 2048 });
};
/** THE APPLE as an fx-style card (hanging from the branch / falling) */
const appleCard = (out: Stage, t: number) => {
  const a = appleAt(t);
  if (!a.on || a.held) return;
  const r = 64 * 0.62;
  out.fx.push({ key: "eaApple", cw: 128, ch: 128, draw: (p: Pen) => drawApple(p, [64, 70], r), x: a.p[0], y: a.p[1] + APPLE_R * 0.07, z: a.p[2], w: (APPLE_R * 2 * 64) / r, h: (APPLE_R * 2 * 64) / r } as FxPlace);
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (inBath(id)) {
    const s = beanAt(id, t, lt, false);
    beanCards(out, B, id, s, beanCard(id, t), "bean", false);
    const r = beanAt(id, t, lt, true);
    beanCards(out, B, id, r, reflCard(id, t), "refl", true);
  } else if (inClinic(id)) {
    const d: DocS = docAtS(t, lt, C);
    windowed(out.places, B, `eaDocB|${fkey({ h: d.head, br: d.br, lt })}`, DOC_K, bbOf(docBodyPts(), M(0.05)), (p) => drawDocBody(p, d), { shadow: false, cap: 2048 });
    windowed(out.places, B, `eaDocH|${fkey({ R: [d.armR.S, d.armR.E, d.armR.W, d.armR.a], L: [d.armL.S, d.armL.E, d.armL.W, d.armL.a], r: d.ruler, lt })}`, nearer(DOC_K, C, DOC_HAND_DZ), bbOf(docHandPts(d), M(0.04)), (p) => drawDocHands(p, d), { shadow: false, cap: 2048 });
    const m = measureAt(t);
    for (let i = 0; i < 8; i++) {
      const pa = patientAt(i, t);
      if (!pa.on) continue;
      const role: 0 | 1 | 2 = pa.spot < -0.001 ? 2 : i === m.front && m.shuffle === 0 && m.ruler > 0.5 ? 0 : 1;
      const s = patState(i, t, lt, pa.hop, role);
      const K: Card = { O: pa.p, S: 0.98, yaw: 0 };
      windowed(out.places, B, `eaPat|${i}|${fkey({ h: s.head, hop: s.hop, br: s.br, role, lt })}`, K, bbOf(patPts(), M(0.03)), (p) => drawPatient(p, s), { shadow: false, cap: 1600 });
    }
    void PAT_A;
  } else if (inPorch(id)) {
    const s = gpAt(id, t, lt, C);
    beanCards(out, B, id, s, gpCard(id, t), "gp", false);
    appleCard(out, t);
  }
  void HEAD_K; void sm;
  return out;
};
