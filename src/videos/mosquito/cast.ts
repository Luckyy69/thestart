// OWNER: agent c (cast + fx). Every CHARACTER of "Mosquito" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN + PAL (yard shots 1, 3, 4): cast_mq_bean.ts: each ONE seated lawn-chair character on three camera-exact layers of the same card
//     (BODY: the top + head (+ BEAN's crown 686-820); LAP: shorts + knee socks; HANDS: the sleeves + round MITTENS + the watermelon slice /
//     the FOLLOW sign). SEAT RULES: upright, hands at chest height and above (clamped), mittens only (no fingers, no thumb), arms short +
//     bent + sleeved, never across a face, never in front of the lower belly / hips.
//   THE MOSQUITOES + DOC + THE HELPER (+ the crown while carried): cast_mq_bugs.ts.
// CONTRACTS (fx / lightfx / overlays read these): headAt, noseAt, eyesAt, mouthAt, earAt, handAt, melonAt3, signAt, signHomeAt, headScr,
// beanAt, palAt, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, FOLLOW_H, beanSeatAt, palSeatAt, BEAN_HEAD_SIT, PAL_HEAD_SIT, YARD, SHOTS, Who as BlobWho } from "./story";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { NOSE_Y, EYE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import { SEAT_K, LAP_DZ, HAND_DZ, SIGN_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, drawSitSign, bodyPts, lapPts, handPts, signPts, palmOf, signC, signCenter, headPt, MOUTH_HY, Sitter } from "./cast_mq_bean";
import { bugCards, blobHeadAt } from "./cast_mq_bugs";

/** BEAN's / PAL's card origin (world): story beanSeatAt / palSeatAt */
export const beanAt = (id: number, t: number): V3 => beanSeatAt(id, t);
export const palAt = (id: number, t: number): V3 => palSeatAt(id, t);
/** every character: BEAN + PAL (yard shots) + DOC / THE HELPER / the bugs */
export type Who = Sitter | BlobWho;

const yardShot = (id: number) => SHOTS[id - 1].place === "yard";
const HEAD0: Record<Sitter, V3> = { bean: [YARD[0] + BEAN_HEAD_SIT[0], YARD[1] + BEAN_HEAD_SIT[1], YARD[2] + BEAN_HEAD_SIT[2]], pal: [YARD[0] + PAL_HEAD_SIT[0], YARD[1] + PAL_HEAD_SIT[1], YARD[2] + PAL_HEAD_SIT[2]] };
const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, t, camOf(id, F(t)).C);
const handsK = (id: number, t: number, who: Sitter = "bean") => nearer(SEAT_K[who], camOf(id, F(t)).C, HAND_DZ);
/** the head centre of a character (world, on the card that is drawn); a blob not in the shot -> BEAN's rest head */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean" && who !== "pal") return blobHeadAt(id, t, who, camOf(id, F(t)).C) ?? HEAD0.bean;
  if (!yardShot(id)) return HEAD0[who];
  return unitW(SEAT_K[who], stateAt(id, t, who).hc);
};
/** BEAN's red NOSE (world) */
export const noseAt = (id: number, t: number): V3 => (yardShot(id) ? unitW(SEAT_K.bean, headPt(stateAt(id, t), [0, NOSE_Y])) : HEAD0.bean);
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => (yardShot(id) ? unitW(SEAT_K.bean, headPt(stateAt(id, t), [0, EYE_Y])) : HEAD0.bean);
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => (yardShot(id) ? unitW(SEAT_K.bean, headPt(stateAt(id, t), [0, MOUTH_HY + 8])) : HEAD0.bean);
/** BEAN's EAR (world, the drawn head): R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const earAt = (id: number, t: number, side: "R" | "L"): V3 => {
  if (!yardShot(id)) return HEAD0.bean;
  return unitW(SEAT_K.bean, headPt(stateAt(id, t), [(side === "R" ? -1 : 1) * 0.98 * B_A, 0.05 * B_A]));
};
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => {
  if (!yardShot(id)) return HEAD0[who];
  const s = stateAt(id, t, who);
  return unitW(handsK(id, t, who), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx) a sitter's melon slice centre (world, HANDS layer) or null */
export const melonAt3 = (id: number, t: number, who: Sitter = "bean"): V3 | null => {
  if (!yardShot(id)) return null;
  const s = stateAt(id, t, who);
  return s.melon ? unitW(handsK(id, t, who), s.melon.c) : null;
};
const signK = (id: number, t: number) => nearer(SEAT_K.bean, camOf(id, F(t)).C, -SIGN_DZ);
/** (fx / lightfx) the FOLLOW board centre (world, on the SIGN layer behind BEAN's body plane; shot 4 while held; null otherwise) */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 4) return null;
  const s = stateAt(id, t);
  return s.sign ? unitW(signK(id, t), signC(s.sign)) : null;
};
/** (fx) the FOLLOW board's full-size centre (world, SIGN layer) */
export const signHomeAt = (id: number, t: number): V3 => {
  const s = stateAt(id, t);
  return unitW(signK(id, t), signCenter(s.sign ? s.sign.grip : palmOf(s.armR), 1));
};
/** (fx) THE POOF's centre (world, SIGN layer): midway between his fist and the board's top, so ONE round cloud swallows board + pole */
export const signPoofAt = (id: number, t: number): V3 => {
  // (the centre of the board + pole's whole box at full size: x = the board's centre, y = midway between the pole's foot and the board's top)
  const s = stateAt(id, t), g = s.sign ? s.sign.grip : palmOf(s.armR), c = signCenter(g, 1);
  return unitW(signK(id, t), [c[0], (g[1] + 0.03 * UM + c[1] - (FOLLOW_H / 2) * UM) / 2]);
};
/** (fx / overlays) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = ((who === "bean" || who === "pal" ? 0.22 : 0.3) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (yardShot(id)) for (const who of ["pal", "bean"] as Sitter[]) {
    const s = sitAt(who, t, C, lt), K = SEAT_K[who];
    const kB = fkey({ hc: s.hc, tilt: s.tilt, br: s.br, eyes: s.eyes, brows: s.brows, mouth: s.mouth, blush: s.blush, gloss: s.gloss, heavy: s.heavy, crown: s.crown, lt });
    const kH = fkey({ armR: s.armR, armL: s.armL, melon: s.melon, sign: s.sign, lt });
    windowed(out.places, B, `mqBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `mqLap|${who}|${fkey({ lt })}`, nearer(K, C, LAP_DZ), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `mqHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
    if (s.sign) windowed(out.places, B, `mqSign|${fkey(s.sign)}`, nearer(K, C, -SIGN_DZ), bbOf(signPts(s), 0.02 * UM), (p) => drawSitSign(p, s), { shadow: false, cap: 2048 });
  }
  bugCards(out.places, B, id, t, C);
  return out;
};
