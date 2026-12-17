// OWNER: agent c (cast + fx). Every CHARACTER of "Laugh" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN + PAL + PIP (every shot): cast_lg_bean.ts: each ONE seated character on three camera-exact layers of the same card (BODY: the top +
//     head; LAP: shorts + knee socks; HANDS: the sleeves + round MITTENS + THE PHONE; SIGN: the FOLLOW sign behind his body plane). BEAN sits
//     on THE BENCH in shots 1 + 4 and on his pouf (with the friends) in shots 2 + 3; PAL + PIP always on their poufs on the blanket.
//     SEAT RULES: upright, hands at chest height and above (clamped), mittens only (no fingers, no thumb), arms short + bent + sleeved, never
//     across a face, never in front of the belly / hips.
//   THE SCIENTISTS + THE CLIPBOARD + THE CRAYON + THE HEADPHONES (shots 2 + 3): cast_lg_sci.ts.
// CONTRACTS (fx / lightfx / overlays read these): headAt, handAt, phoneAt3, signAt, signHomeAt, signPoofAt, headScr, clipAt, beanAt, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, SciWho, headRestPt, seatAt } from "./story";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import {
  seatK, SITTERS, lapDz, HAND_DZ, SIGN_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, drawSitSign, bodyPts, lapPts, handPts, signPts, palmOf, signC, signCenter, Sitter,
} from "./cast_lg_bean";
import { sciCards, sciHeadAt, clipAt as sciClipAt } from "./cast_lg_sci";

/** a sitter's seat (world) in shot id: story seatAt */
export const beanAt = (id: number, who: Sitter = "bean"): V3 => seatAt(who, id);
/** every character */
export type Who = Sitter | SciWho;

const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const handsK = (id: number, t: number, who: Sitter = "bean") => nearer(seatK(who, id), camOf(id, F(t)).C, HAND_DZ);
/** the head centre of a character (world, on the card that is drawn); a scientist not in the shot -> its bush-top rest point */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "sciA" || who === "sciB") return sciHeadAt(id, t, who, camOf(id, F(t)).C) ?? headRestPt("pip", id);
  return unitW(seatK(who, id), stateAt(id, t, who).hc);
};
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => {
  const s = stateAt(id, t, who);
  return unitW(handsK(id, t, who), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx / lightfx) THE PHONE's centre (world, HANDS layer) or null */
export const phoneAt3 = (id: number, t: number): V3 | null => {
  const s = stateAt(id, t);
  return s.phone ? unitW(handsK(id, t), s.phone.c) : null;
};
const signK = (id: number) => (C: V3) => nearer(seatK("bean", id), C, -SIGN_DZ);
/** (fx / lightfx) the FOLLOW board centre (world, on the SIGN layer behind BEAN's body plane; shot 4 while held; null otherwise) */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 4) return null;
  const s = stateAt(id, t);
  return s.sign ? unitW(signK(id)(camOf(id, F(t)).C), signC(s.sign)) : null;
};
/** (fx) the FOLLOW board's full-size centre (world, SIGN layer) */
export const signHomeAt = (id: number, t: number): V3 => {
  const s = stateAt(id, t);
  return unitW(signK(id)(camOf(id, F(t)).C), signCenter(s.sign ? s.sign.grip : palmOf(s.armR), 1));
};
/** (fx) THE POOF's centre (world, SIGN layer): 2/3 of the way from his fist to the board's centre, so ONE round cloud swallows board + pole */
export const signPoofAt = (id: number, t: number): V3 => {
  const s = stateAt(id, t), g = s.sign ? s.sign.grip : palmOf(s.armR), c = signCenter(g, 1);
  return unitW(signK(id)(camOf(id, F(t)).C), [g[0] + (c[0] - g[0]) * 0.72, g[1] + (c[1] - g[1]) * 0.72]);
};
/** (fx / overlays) THE CLIPBOARD's centre (world) or null */
export const clipAt = (id: number, t: number): V3 | null => sciClipAt(id, t, camOf(id, F(t)).C);
/** (fx / overlays) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = ((who === "sciA" || who === "sciB" ? 0.3 : 0.22) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  for (const who of SITTERS) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id);
    const kB = fkey({ hc: s.hc, tilt: s.tilt, br: s.br, eyes: s.eyes, cr: s.crescent, brows: s.brows, mouth: s.mouth, blush: s.blush, gloss: s.gloss, heavy: s.heavy, lt });
    const kH = fkey({ armR: s.armR, armL: s.armL, phone: s.phone, lt });
    windowed(out.places, B, `lgBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `lgLap|${who}|${id}|${fkey({ lt })}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `lgHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
    if (s.sign) windowed(out.places, B, `lgSign|${fkey(s.sign)}`, nearer(K, C, -SIGN_DZ), bbOf(signPts(s), 0.02 * UM), (p) => drawSitSign(p, s), { shadow: false, cap: 2048 });
  }
  sciCards(out.places, B, id, t, C);
  return out;
};
