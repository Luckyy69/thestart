// OWNER: agent c (cast + fx). Every CHARACTER of "Eyetwitch" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN + PAL (every shot): cast_et_bean.ts: each ONE seated character at THE ROUND TABLE on three camera-exact layers of the same card
//     (BODY: the top + head + face + sweat + THE TWITCH on BEAN's lower lid; LAP: the trousers on the drum chair; HANDS: the sleeves + round
//     MITTENS + BEAN's CUP / BEAN's HAND MIRROR / PAL's MAGNIFIER).
//     SEAT RULES: upright, hands at chest height and above (clamped), mittens only (open palms / fists), arms short + bent + sleeved, never
//     across a face, never at the belly, never a hand at the nose or the eye.
//   THE BARISTA (behind THE COUNTER; turns THE WALL DIAL at 392): cast_et_barista.ts.
// CONTRACTS (fx / lightfx / overlays read these): headAt, nosePt, twitchEyeAt, handAt, cupAt3, mirrorAt3, magAt3, headScr, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, headRestPt, seatAt, baristaHeadRest, BARISTA_SC } from "./story";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import {
  seatK, SITTERS, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, palmOf, headPt, NOSE_HY, TWITCH_EYE_H,
  Sitter,
} from "./cast_et_bean";
import { baristaCards, baristaHeadAt } from "./cast_et_barista";

export type { Who };
/** a sitter's seat (world) in shot id: story seatAt */
export const beanAt = (id: number, who: Sitter = "bean"): V3 => seatAt(who, id);

const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const handsK = (id: number, t: number, who: Sitter = "bean") => nearer(seatK(who, id), camOf(id, F(t)).C, HAND_DZ);
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "barista") return baristaHeadAt(id, t, camOf(id, F(t)).C) ?? baristaHeadRest(id, t) ?? headRestPt("bean", id);
  return unitW(seatK(who, id), stateAt(id, t, who).hc);
};
/** (fx) a sitter's NOSE tip (world, BODY card) */
export const nosePt = (id: number, t: number, who: Sitter): V3 => unitW(seatK(who, id), headPt(stateAt(id, t, who), [0, NOSE_HY + 9]));
/** (fx / overlays) BEAN's TWITCHING eye centre (world, BODY card) */
export const twitchEyeAt = (id: number, t: number): V3 => unitW(seatK("bean", id), headPt(stateAt(id, t, "bean"), TWITCH_EYE_H));
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => {
  const s = stateAt(id, t, who);
  return unitW(handsK(id, t, who), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx: the steam) BEAN's held CUP centre (world, HANDS layer) or null (on the table: props draws it) */
export const cupAt3 = (id: number, t: number): V3 | null => { const s = stateAt(id, t); return s.cup ? unitW(handsK(id, t), s.cup.c) : null; };
/** (fx: the ting sparkle) BEAN's MIRROR glass centre (world, HANDS layer) or null */
export const mirrorAt3 = (id: number, t: number): V3 | null => { const s = stateAt(id, t); return s.mirror ? unitW(handsK(id, t), s.mirror.c) : null; };
/** (fx: the glint) PAL's MAGNIFIER lens centre (world, HANDS layer) or null */
export const magAt3 = (id: number, t: number): V3 | null => { const s = stateAt(id, t, "pal"); return s.mag ? unitW(handsK(id, t, "pal"), s.mag.c) : null; };
/** (fx / overlays) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = ((who === "barista" ? 0.29 * BARISTA_SC : 0.22) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  for (const who of SITTERS) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id);
    const kB = fkey({ hc: s.hc, tilt: s.tilt, br: s.br, eyes: s.eyes, w: s.wide, brows: s.brows, bu: s.browUp, phi: s.phi, mouth: s.mouth, blush: s.blush, sw: s.sweat, tw: s.twitch, lt });
    const kH = fkey({ armR: s.armR, armL: s.armL, cup: s.cup, mi: s.mirror, mg: s.mag, lt });
    windowed(out.places, B, `etBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `etLap|${who}|${id}|${fkey({ lt })}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `etHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  baristaCards(out.places, B, id, t, C);
  return out;
};
