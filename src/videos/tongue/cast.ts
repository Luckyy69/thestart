// OWNER: agent c (cast + fx). Every CHARACTER of "Tongue" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN (SITTING in the squashy armchair: the strain, the lean, the deflate, the scrunch, the ceiling stare, the slump, THE POP + delight,
//   the sheepish ask) + PAL (STANDING by the window with his round-cornered QUIZ CARD: the lamp tap, the deadpan): cast_tg_bean.ts: each ONE
//     character on three camera-exact layers of the same card (BODY: the top + head + face + sweat; LAP: BEAN's seated legs + round shoes /
//     PAL's standing legs; HANDS: the sleeves + round MITTENS + PAL's QUIZ CARD).
//     RULES: mittens only (open four-lobe palms / smooth fists), arms short + bent + sleeved, never across a face, NEVER a hand near the
//     face, never at the belly / in the lap; legs short + chunky, nothing between them.
// CONTRACTS (fx / lightfx / overlays read these): headAt, nosePt, mouthPt, handAt, headScr, beanAt, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot } from "./story";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import {
  seatK, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, palmOf, headPt, NOSE_HY, MOUTH_HY, Sitter,
} from "./cast_tg_bean";

export type { Who };
/** a character's card anchor (world) in shot id: story seatAt */
export const beanAt = (id: number, who: Sitter = "bean"): V3 => seatAt(who, id);

const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const handsK = (id: number, t: number, who: Sitter = "bean") => nearer(seatK(who, id), camOf(id, F(t)).C, HAND_DZ);
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => unitW(seatK(who, id), stateAt(id, t, who).hc);
/** (fx) a character's NOSE tip (world, BODY card) */
export const nosePt = (id: number, t: number, who: Sitter): V3 => unitW(seatK(who, id), headPt(stateAt(id, t, who), [0, NOSE_HY + 9]));
/** a character's MOUTH centre (world, BODY card) */
export const mouthPt = (id: number, t: number, who: Sitter = "bean"): V3 => unitW(seatK(who, id), headPt(stateAt(id, t, who), [0, MOUTH_HY + 8]));
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => {
  const s = stateAt(id, t, who);
  return unitW(handsK(id, t, who), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx / overlays: the glow bubble above the head, THE THOUGHT BUBBLE's tail) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px
 *  for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (0.22 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  for (const who of (["pal", "bean"] as Sitter[]).filter((w) => inShot(id).includes(w))) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id);
    const kB = fkey({ sq: s.sq, pf: s.puff, hc: s.hc, tilt: s.tilt, hs: s.hs, br: s.br, eyes: s.eyes, w: s.wide, brows: s.brows, bu: s.browUp, phi: s.phi, mouth: s.mouth, blush: s.blush, sw: s.sweat, bl: s.backL ? s.armL : 0, lt });
    const kL = fkey({ hip: s.hip, fl: s.floor, br: s.br, sq: s.sq, phi: s.phi, lg: s.lg, lt });
    const kH = fkey({ armR: s.armR, armL: s.armL, bl: s.backL, cd: s.card, sq: s.sq, lt });
    windowed(out.places, B, `tgBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `tgLap|${who}|${id}|${kL}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `tgHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
