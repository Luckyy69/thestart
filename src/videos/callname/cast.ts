// OWNER: agent c (cast + fx). Every CHARACTER of "Callname" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN (STANDING on the boardwalk: the hook glance + the ear pop, THE STROLL, THE EAR TWITCH, THE SNAP, startled -> puzzled, the curious
//   look-up at the thought bubble, THE GOLD GLOW, the sheepish ask) + PAL (STANDING: coral shirt + round straw SUN HAT: THE WAVE + THE CALL far
//   down the boardwalk, the walk in, deadpan, amused, the exit for THE LOOP): cast_cn_bean.ts: each ONE character on three camera-exact layers
//   of the same card (BODY: the top + head + face + THE EAR GLOW; LAP: the short chunky legs + round shoes; HANDS: the sleeves + round MITTENS),
//   on his LIVE plane (seatK(who, id, t): PAL's moves in z while he walks in).
//   THE CROWD is sets' (sets_cn_crowd.ts); the puffs + rings fx's.
//     RULES: rest = arms relaxed at the sides; BEAN's hands never rise; PAL's ONE raised palm = an OPEN four-lobe mitten at shoulder height,
//     splayed outward; arms short + bent + sleeved, never across a face, never at the belly, never a hand at an ear / the nose / the mouth;
//     legs short + chunky, nothing between them; NO open mouth interior.
// CONTRACTS (fx / lightfx / overlays read these): headAt, earAt, mouthPt, handAt, headScr, beanAt, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot, EAR_DX, EAR_DY } from "./story";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import {
  seatK, baseAt, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, palmOf, headPt, MOUTH_HY, Sitter,
} from "./cast_cn_bean";
import { B_A } from "./cast_bean";

export type { Who };
/** a character's card anchor (world) in shot id: story seatAt (t given: the LIVE base, story beanBaseAt / palAt) */
export const beanAt = (id: number, who: Sitter = "bean", t = -1): V3 => (t < 0 ? seatAt(who, id) : baseAt(who, id, t));

const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const handsK = (id: number, t: number, who: Sitter = "bean") => nearer(seatK(who, id, t), camOf(id, F(t)).C, HAND_DZ);
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => unitW(seatK(who, id, t), stateAt(id, t, who).hc);
/** (fx: THE RINGS + THE GOLD PUFF's landing) BEAN's ear centre (world, BODY card; side 1 = his screen-RIGHT ear) */
export const earAt = (id: number, t: number, side: 1 | -1 = 1): V3 => unitW(seatK("bean", id, t), headPt(stateAt(id, t, "bean"), [side * (EAR_DX / 0.22) * B_A, -(EAR_DY / 0.22) * B_A]));
/** (fx: THE GOLD PUFF's launch) a character's MOUTH centre (world, BODY card) */
export const mouthPt = (id: number, t: number, who: Sitter = "bean"): V3 => unitW(seatK(who, id, t), headPt(stateAt(id, t, who), [0, MOUTH_HY + 8]));
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => {
  const s = stateAt(id, t, who);
  return unitW(handsK(id, t, who), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx / overlays: the face guards, THE THOUGHT BUBBLE's tail) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px
 *  for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (0.22 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  // THE LOOP: PAL is wholly tucked behind BEAN by 792 (story palAt); drop him then so 796 -> 0 matches frame 0 exactly
  for (const who of (["pal", "bean"] as Sitter[]).filter((w) => inShot(id).includes(w) && !(w === "pal" && id === 5 && f >= 792))) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id, t);
    const kB = fkey({ pz: s.pz, hc: s.hc, tilt: s.tilt, yaw: s.yaw, hs: s.hs, br: s.br, eyes: s.eyes, w: s.wide, brows: s.brows, bu: s.browUp, phi: s.phi, mouth: s.mouth, blush: s.blush, gl: s.gloss, ear: s.ear, gold: s.gold, wig: s.wig, sq: s.sq, hip: s.hip, lt });
    const kL = fkey({ pz: s.pz, hip: s.hip, fl: s.floor, li: s.lift, lL: s.liftL, ss: s.shoeSq, br: s.br, sq: s.sq, phi: s.phi, lt });
    const kH = fkey({ pz: s.pz, armR: s.armR, armL: s.armL, sq: s.sq, lt });
    windowed(out.places, B, `cnBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `cnLap|${who}|${id}|${kL}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `cnHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
