// OWNER: agent c (cast + fx). Every CHARACTER of "Lemon" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN (on his drum stool in front of THE STALL) + PAL (the vendor BEHIND THE STALL; his lap hidden by the counter): cast_lm_bean.ts: each
//     ONE character on three camera-exact layers of the same card (BODY: the top + head + face + sweat + THE DROOL-DROP; LAP: the trousers;
//     HANDS: the sleeves + round MITTENS + THE LEMON (whole / halves / bite-notch / phantom flicker / hologram)).
//     SEAT RULES: upright, hands at chest height and above (clamped), mittens only (open palms / fists), arms short + bent + sleeved, never
//     across a face, never at the belly, never a hand at the nose, the mouth or the eye.
// CONTRACTS (fx / lightfx / overlays read these): headAt, nosePt, mouthPt, handAt, lemonAt3, lemonScr, headScr, beanAt, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, LEMON_R } from "./story";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import {
  seatK, SITTERS, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, palmOf, headPt, NOSE_HY, MOUTH_HY, Sitter,
  LEMON_DRAW,
} from "./cast_lm_bean";

export type { Who };
/** a character's seat (world) in shot id: story seatAt */
export const beanAt = (id: number, who: Sitter = "bean"): V3 => seatAt(who, id);

const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const handsK = (id: number, t: number, who: Sitter = "bean") => nearer(seatK(who, id), camOf(id, F(t)).C, HAND_DZ);
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => unitW(seatK(who, id), stateAt(id, t, who).hc);
/** (fx) a character's NOSE tip (world, BODY card) */
export const nosePt = (id: number, t: number, who: Sitter): V3 => unitW(seatK(who, id), headPt(stateAt(id, t, who), [0, NOSE_HY + 9]));
/** (fx: the gulp ring, the sour sparks) a character's MOUTH centre (world, BODY card) */
export const mouthPt = (id: number, t: number, who: Sitter = "bean"): V3 => unitW(seatK(who, id), headPt(stateAt(id, t, who), [0, MOUTH_HY + 8]));
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => {
  const s = stateAt(id, t, who);
  return unitW(handsK(id, t, who), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx: the swoosh / splash / poof / pop-back; overlays: the beam) THE LEMON's centre (world, HANDS layer): the whole lemon / the halves'
 *  midpoint / the hologram; null while it is gone */
export const lemonAt3 = (id: number, t: number): V3 | null => { const s = stateAt(id, t); return s.lemon ? unitW(handsK(id, t), s.lemon.c) : null; };
/** (overlays) THE LEMON on screen: [x, y, r] in 1440 x 2560 px for the shot camera (while it is gone: the midpoint of BEAN's open palms) */
export const lemonScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), s = stateAt(id, t), pR = palmOf(s.armR), pL = palmOf(s.armL);
  const Pt = unitW(handsK(id, t), s.lemon ? s.lemon.c : [(pR[0] + pL[0]) / 2, (pR[1] + pL[1]) / 2]);
  const [x, y, d] = ndc(B, Pt), r = ((LEMON_R * LEMON_DRAW) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx / overlays) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (0.22 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  for (const who of SITTERS) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id);
    const kB = fkey({ pf: s.puff, hc: s.hc, tilt: s.tilt, hs: s.hs, br: s.br, eyes: s.eyes, w: s.wide, brows: s.brows, bu: s.browUp, phi: s.phi, mouth: s.mouth, blush: s.blush, sw: s.sweat, dr: s.drool, gl: s.glint, lt });
    const kH = fkey({ armR: s.armR, armL: s.armL, lm: s.lemon, lt, cr: s.f >= 138 && s.f < 146 ? s.f : 0 });
    windowed(out.places, B, `lmBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `lmLap|${who}|${id}|${fkey({ lt })}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `lmHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
