// OWNER: agent c (cast + fx). Every CHARACTER of "Brainfuel" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN (shots 1 + 3): cast_en_bean.ts: ONE seated sofa character on three camera-exact layers of the same card (BODY: hoodie torso + head;
//     LAP: the blanket + the cushion, in front of the sofa seat; HANDS: the long hoodie sleeves + round MITTENS + the sandwich / phone /
//     FOLLOW sign, in front of the lap, the puck and the plate). SOFA RULES: upright, cushion + blanket over his lap, hands at chest height or
//     above (clamped), mittens only (no fingers, no thumb: nothing can protrude), arms short + bent, never across his face.
//   BRAINY (every shot): cast_en_brainy.ts (rides BEAN's drawn head in the living room; full size on its chair in the control room).
// CONTRACTS (fx / lightfx / overlays read these): headAt, noseAt, eyesAt, openEyeAt, mouthAt, handAt, signAt, signHomeAt, headScr, beanAt,
// castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, beanSeatAt, BEAN_HEAD_SIT, LIVING } from "./story";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { NOSE_Y, EYE_X, EYE_Y } from "./cast_nb";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import { brainyCards, brainyHead, brainyHand } from "./cast_en_brainy";
import { SEAT_K, LAP_DZ, HAND_DZ, seatAt, drawBeanBody, drawBeanLap, drawBeanHands, bodyPts, lapPts, handPts, palmOf, signC, signCenter, headPt, MOUTH_HY, BeanSeat } from "./cast_en_bean";
export { safeTurn } from "./cast_dm_arm";

/** BEAN's card origin (world): story beanSeatAt */
export const beanAt = (id: number, t: number): V3 => beanSeatAt(id, t);
/** every character: BEAN (shots 1, 3), BRAINY (every shot) */
export type Who = "bean" | "brainy";

const beanShot = (id: number) => id === 1 || id === 3;
const HEAD0: V3 = [LIVING[0] + BEAN_HEAD_SIT[0], LIVING[1] + BEAN_HEAD_SIT[1], LIVING[2] + BEAN_HEAD_SIT[2]];
const stateAt = (id: number, t: number): BeanSeat => seatAt(t, camOf(id, F(t)).C);
const handsK = (id: number, t: number) => nearer(SEAT_K, camOf(id, F(t)).C, HAND_DZ);
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return brainyHead(id, t);
  if (!beanShot(id)) return HEAD0;
  return unitW(SEAT_K, stateAt(id, t).hc);
};
/** (lightfx) BEAN's PHONE centre (world, on the HANDS layer) while it is drawn in his hands; null otherwise */
export const phoneAt = (id: number, t: number): V3 | null => {
  if (!beanShot(id)) return null;
  const s = stateAt(id, t);
  return s.phone ? unitW(handsK(id, t), s.phone.c) : null;
};
/** BEAN's NOSE (world) */
export const noseAt = (id: number, t: number): V3 => (beanShot(id) ? unitW(SEAT_K, headPt(stateAt(id, t), [0, NOSE_Y])) : HEAD0);
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => (beanShot(id) ? unitW(SEAT_K, headPt(stateAt(id, t), [0, EYE_Y])) : HEAD0);
/** BEAN's screen-left eye (world): fx glints sit at its outer corner, never on it */
export const openEyeAt = (id: number, t: number): V3 => (beanShot(id) ? unitW(SEAT_K, headPt(stateAt(id, t), [-EYE_X, EYE_Y])) : HEAD0);
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => (beanShot(id) ? unitW(SEAT_K, headPt(stateAt(id, t), [0, MOUTH_HY + 8])) : HEAD0);
/** a hand (world, the palm centre, on the HANDS layer). BEAN: R = his RIGHT (screen-left: the FOLLOW fist), L = his LEFT; brainy via cast_en_brainy */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who !== "bean") return brainyHand(id, t, side);
  if (!beanShot(id)) return HEAD0;
  const s = stateAt(id, t);
  return unitW(handsK(id, t), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx / lightfx) the FOLLOW board centre (world, on the HANDS layer; shot 3 while held; null otherwise) */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 3) return null;
  const s = stateAt(id, t);
  return s.sign ? unitW(handsK(id, t), signC(s.sign)) : null;
};
/** (fx) the FOLLOW board's full-size centre (world, HANDS layer): THE POOF's centre */
export const signHomeAt = (id: number, t: number): V3 => {
  const s = stateAt(id, t);
  return unitW(handsK(id, t), signCenter(s.sign ? s.sign.grip : palmOf(s.armR), 1));
};
/** (fx / overlays) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = ((who === "bean" ? 0.22 : 0.17) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const s = seatAt(t, C, lt);
    const kB = fkey({ hip: s.hip, phi: s.phi, hc: s.hc, tilt: s.tilt, br: s.br, head: s.head, eyes: s.eyes, brows: s.brows, mouth: s.mouth, blush: s.blush, gloss: s.gloss, lt });
    const kH = fkey({ armR: s.armR, armL: s.armL, sand: s.sand, phone: s.phone, sign: s.sign, lt });
    windowed(out.places, B, `enBean|${id}|${kB}`, SEAT_K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawBeanBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `enLap|${id}|${fkey({ hip: s.hip, phi: s.phi, lt })}`, nearer(SEAT_K, C, LAP_DZ), bbOf(lapPts(), 0.04 * UM), (p) => drawBeanLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `enHands|${id}|${kH}`, nearer(SEAT_K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawBeanHands(p, s), { shadow: false, cap: 2048 });
  }
  brainyCards(out.places, B, id, t, C);
  return out;
};
