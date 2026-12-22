// OWNER: agent c (cast + fx). Every CHARACTER of "Escalator" (window cards, ink outlines), pure functions of (id, t): BEAN + PAL in three layers each (cast_es_body.ts), THE HEDGEHOG on one card
// (cast_es_hog.ts), all posed by cast_es_act actAt (story poseAt + the spring).
// CONTRACTS (fx / lightfx / overlays read these): headAt, mouthPt, handAt, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot } from "./story";
import { actAt } from "./cast_es_act";
import { camB, unitW, ndc, visH, nearer, Card } from "./fx_cam";
import { UM, F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_es_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, palmOf, headPt, MOUTH_HY, rimAt, Sitter } from "./cast_es_body";
import { hogState, hogT, hogPts, drawHog, hogFace } from "./cast_es_hog";

export type { Who };
const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const hogK = (id: number, t: number): Card => { const o = actAt("hog", t), b = o.on ? o.p : seatAt("hog", id), C = camOf(id, F(t)).C; return { O: b, S: 1, yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 }; };
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => { if (who === "hog") { const h = hogState(actAt("hog", t), t * 30, 0); return unitW(hogK(id, t), hogT(h, hogFace(h))); } const s = stateAt(id, t, who); return unitW(seatK(who, id, t), sqT(s, s.hc)); };
/** the head radius (m) */
export const headR = (who: Who) => (who === "hog" ? 0.17 : 0.22);
/** (fx) a character's MOUTH centre (world, BODY card) */
export const mouthPt = (id: number, t: number, who: Sitter = "bean"): V3 => unitW(seatK(who, id, t), headPt(stateAt(id, t, who), [0, MOUTH_HY + 8]));
/** (fx / overlays) is this character drawn in shot id at t */
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on;
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => { const s = stateAt(id, t, who); return unitW(nearer(seatK(who, id, t), camOf(id, F(t)).C, HAND_DZ), sqT(s, palmOf(side === "R" ? s.armR : s.armL))); };
/** (fx / overlays: the face guards) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (castOn(id, t, "hog")) { const s = hogState(actAt("hog", t), f, lt); windowed(out.places, B, `beanHog|${id}|${rimAt(id, f)}|${fkey({ ...s, f: 0 })}`, hogK(id, t), bbOf(hogPts(s), 0.03 * UM), (p) => drawHog(p, s, rimAt(id, f)), { shadow: false, cap: 2048 }); }
  for (const who of (["pal", "bean"] as Sitter[]).filter((w) => castOn(id, t, w))) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id, t);
    const kB = fkey({ pz: s.pz, tp: s.top * 10, hc: s.hc, h: s.h, br: s.br, sq: s.sq, le: s.lean * 5, tw: s.twist, sh: s.shrug, cos: s.cos, hip: s.hip, sw: [s.sway * 20, s.hemT * 20, s.hemB * 20], rim: s.rimC, lt });
    const kL = fkey({ pz: s.pz, hip: s.hip, ft: s.feet, ss: s.shoeSq, br: s.br, tw: s.twist, sq: s.sq, le: s.lean * 5, cos: s.cos, tp: s.top * 10, ap: s.ap, sw: [s.sway * 20, s.hemT * 20, s.hemB * 20], lt });
    const kH = fkey({ pz: s.pz, tp: s.top * 10, armR: s.armR, armL: s.armL, sq: s.sq, le: s.lean * 5, cos: s.cos, lt });
    windowed(out.places, B, `beanBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${who}|${id}|${kL}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
