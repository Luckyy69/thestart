// OWNER: agent c (cast + fx). Every CHARACTER of "Blocks" (window cards, ink outlines), pure functions of (id, t): BEAN + PAL in three layers each
// (cast_bx_bean.ts), posed by cast_bx_act actAt (story poseAt + the staged acting). THE BLOCK CONTRACT: a falling crate never crosses a face and never lands on a person.
// CONTRACTS (fx / lightfx / overlays read these): headAt, mouthPt, handAt, headScr, beanAt, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot } from "./story";
import { actAt } from "./cast_bx_act";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import {
  seatK, baseAt, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, palmOf, headPt, MOUTH_HY, Sitter,
} from "./cast_bx_bean";

export type { Who };
/** a character's card anchor (world) in shot id: story seatAt (t given: the LIVE base, story beanBaseAt / palAt) */
export const beanAt = (id: number, who: Sitter = "bean", t = -1): V3 => (t < 0 ? seatAt(who, id) : baseAt(who, id, t));

const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const handsK = (id: number, t: number, who: Sitter = "bean") => nearer(seatK(who, id, t), camOf(id, F(t)).C, HAND_DZ);
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => unitW(seatK(who, id, t), sqT(stateAt(id, t, who), stateAt(id, t, who).hc));
/** (fx) a character's MOUTH centre (world, BODY card) */
export const mouthPt = (id: number, t: number, who: Sitter = "bean"): V3 => unitW(seatK(who, id, t), headPt(stateAt(id, t, who), [0, MOUTH_HY + 8]));
/** (fx) a HEAD-LOCAL point (head units: B_A = the head radius, y down) of a character -> world (BODY card, live: tilt + lift) */
export const headLocalW = (id: number, t: number, who: Sitter, v: [number, number]): V3 => unitW(seatK(who, id, t), headPt(stateAt(id, t, who), v));
/** (fx / overlays) is this character drawn in shot id at t */
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on;
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => {
  const s = stateAt(id, t, who);
  return unitW(handsK(id, t, who), sqT(s, palmOf(side === "R" ? s.armR : s.armL)));
};
/** (fx / overlays: the face guards, THE THOUGHT BUBBLE's tail) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px
 *  for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (0.22 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  for (const who of (["pal", "bean"] as Sitter[]).filter((w) => castOn(id, t, w))) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id, t);
    const kB = fkey({ pz: s.pz, hc: s.hc, h: s.h, br: s.br, sq: s.sq, le: s.lean, tw: s.twist, sh: s.shrug, cos: s.cos, hip: s.hip, lt });
    const kL = fkey({ pz: s.pz, hip: s.hip, fl: s.floor, li: s.lift, lL: s.liftL, ss: s.shoeSq, br: s.br, tw: s.twist, sh: s.shrug, sq: s.sq, le: s.lean, cos: s.cos, phi: s.phi, lt });
    const kH = fkey({ pz: s.pz, armR: s.armR, armL: s.armL, sq: s.sq, le: s.lean, cos: s.cos, lt });
    windowed(out.places, B, `beanBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${who}|${id}|${kL}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
