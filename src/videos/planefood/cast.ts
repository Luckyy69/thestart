// OWNER: agent c (cast + fx). Every CHARACTER of "Planefood" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN (cabin shots 1, 3, 5): cast_pf_bean.ts: ONE seated plane-seat character on three camera-exact layers of the same card (BODY: hoodie
//     torso + head; LAP: the joggers + THE FLAT SEATBELT, behind the tray table; HANDS: the long hoodie sleeves + round MITTENS + the fork /
//     the juice glass / the FOLLOW sign, in front of the tray). SEAT RULES: upright, hands on the tray or chest height and above (clamped),
//     mittens only (no fingers, no thumb: nothing can protrude), arms short + bent, never across his face; fork flat (never up); NO straws.
//   THE BLOBS + THE CREW + THE CART: cast_pf_blobs.ts (SALTY / SWEET / SAVORY on the giant tray in 2 + 4, the tiny SAVORY on his tray + the
//     CREW pushing the CART in 5).
// CONTRACTS (fx / lightfx / overlays read these): headAt, noseAt, eyesAt, mouthAt, earAt, handAt, glassAt, signAt, signHomeAt, headScr,
// beanAt, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, beanSeatAt, BEAN_HEAD_SIT, CABIN, SHOTS, Who as BlobWho } from "./story";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { NOSE_Y, EYE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import { SEAT_K, LAP_DZ, HAND_DZ, seatAt, drawBeanBody, drawBeanLap, drawBeanHands, bodyPts, lapPts, handPts, palmOf, signC, signCenter, headPt, MOUTH_HY, BeanSeat } from "./cast_pf_bean";
import { blobCards, blobHeadAt } from "./cast_pf_blobs";

/** BEAN's card origin (world): story beanSeatAt */
export const beanAt = (id: number, t: number): V3 => beanSeatAt(id, t);
/** every character: BEAN (cabin shots) + the blobs + the crew */
export type Who = "bean" | BlobWho;

const beanShot = (id: number) => SHOTS[id - 1].place === "cabin";
const HEAD0: V3 = [CABIN[0] + BEAN_HEAD_SIT[0], CABIN[1] + BEAN_HEAD_SIT[1], CABIN[2] + BEAN_HEAD_SIT[2]];
const stateAt = (id: number, t: number): BeanSeat => seatAt(t, camOf(id, F(t)).C);
const handsK = (id: number, t: number) => nearer(SEAT_K, camOf(id, F(t)).C, HAND_DZ);
/** the head centre of a character (world, on the card that is drawn); a blob not in the shot -> BEAN's rest head */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return blobHeadAt(id, t, who, camOf(id, F(t)).C) ?? HEAD0;
  if (!beanShot(id)) return HEAD0;
  return unitW(SEAT_K, stateAt(id, t).hc);
};
/** BEAN's red NOSE (world): the numb puff settles on it */
export const noseAt = (id: number, t: number): V3 => (beanShot(id) ? unitW(SEAT_K, headPt(stateAt(id, t), [0, NOSE_Y])) : HEAD0);
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => (beanShot(id) ? unitW(SEAT_K, headPt(stateAt(id, t), [0, EYE_Y])) : HEAD0);
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => (beanShot(id) ? unitW(SEAT_K, headPt(stateAt(id, t), [0, MOUTH_HY + 8])) : HEAD0);
/** BEAN's EAR (world, the drawn head): R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const earAt = (id: number, t: number, side: "R" | "L"): V3 => {
  if (!beanShot(id)) return HEAD0;
  return unitW(SEAT_K, headPt(stateAt(id, t), [(side === "R" ? -1 : 1) * 0.98 * B_A, 0.05 * B_A]));
};
/** a hand (world, the palm centre, on the HANDS layer): R = his RIGHT (screen-left: the fork + the FOLLOW fist), L = his LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return HEAD0;
  const s = stateAt(id, t);
  return unitW(handsK(id, t), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx / lightfx) THE JUICE GLASS centre (world, HANDS layer) while BEAN draws it; null otherwise */
export const glassAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const s = stateAt(id, t);
  return s.glass ? unitW(handsK(id, t), s.glass.c) : null;
};
/** (fx / lightfx) the FOLLOW board centre (world, on the HANDS layer; shot 5 while held; null otherwise) */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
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
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = ((who === "bean" ? 0.22 : 0.3) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const s = seatAt(t, C, lt);
    const kB = fkey({ hip: s.hip, phi: s.phi, hc: s.hc, tilt: s.tilt, br: s.br, head: s.head, eyes: s.eyes, brows: s.brows, mouth: s.mouth, blush: s.blush, gloss: s.gloss, heavy: s.heavy, lt });
    const kH = fkey({ armR: s.armR, armL: s.armL, fork: s.fork, glass: s.glass, sign: s.sign, lt });
    windowed(out.places, B, `pfBean|${id}|${kB}`, SEAT_K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawBeanBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `pfLap|${id}|${fkey({ lt })}`, nearer(SEAT_K, C, LAP_DZ), bbOf(lapPts(), 0.04 * UM), (p) => drawBeanLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `pfHands|${id}|${kH}`, nearer(SEAT_K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawBeanHands(p, s), { shadow: false, cap: 2048 });
  }
  blobCards(out.places, B, id, t, C);
  return out;
};
