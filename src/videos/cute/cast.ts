// OWNER: agent c (cast + fx). Every CHARACTER of "Cute" (window cards, ink outlines), pure functions of (id, t): BEAN + PAL in three layers each (cast_cu_body.ts), THE CHICK on one card
// (cast_cu_chick.ts; the giant outside the brain's windows is the same drawing), all posed by cast_cu_act actAt (story poseAt + the spring).
// CONTRACTS (fx / lightfx / overlays read these): headAt, headR, earAt, mouthPt, handAt, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot } from "./story";
import { actAt } from "./cast_cu_act";
import { camB, unitW, ndc, visH, nearer, Card } from "./fx_cam";
import { UM, F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_cu_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, palmOf, headPt, MOUTH_HY, RIM_C, Sitter } from "./cast_cu_body";
import { chickState, chickT, chickPts, chickFace, drawChick } from "./cast_cu_chick";

export type { Who };
const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const chickK = (id: number, t: number): Card => { const o = actAt("chick", t), b = o.on ? o.p : seatAt("chick", id), C = camOf(id, F(t)).C; return { O: b, S: o.on ? o.size : 1, yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 }; };
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => { if (who !== "chick") return unitW(seatK(who, id, t), sqT(stateAt(id, t, who), stateAt(id, t, who).hc)); const s = chickState(actAt("chick", t), t * 30, 0); return unitW(chickK(id, t), chickT(s, chickFace(s))); };
/** the head radius (m); the chick = its whole round body */
export const headR = (who: Who) => (who === "chick" ? 0.25 : 0.22);
/** (fx: steam) BEAN's / PAL's ear (world), sd = -1 screen-left / 1 screen-right */
export const earAt = (id: number, t: number, sd: number, who: Sitter = "bean"): V3 => unitW(seatK(who, id, t), headPt(stateAt(id, t, who), [sd * 128, 6]));
/** (fx) a character's MOUTH centre (world, BODY card) */
export const mouthPt = (id: number, t: number, who: Sitter = "bean"): V3 => unitW(seatK(who, id, t), headPt(stateAt(id, t, who), [0, MOUTH_HY + 8]));
/** (fx / overlays) is this character drawn in shot id at t (the giant outside the windows does not count) */
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on && !(id === 4 && who === "chick");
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
  if (actAt("chick", t).on) { const s = chickState(actAt("chick", t), f, lt); windowed(out.places, B, `cuChick|${id}|${fkey({ ...s, f: s.f % 2 })}`, chickK(id, t), bbOf(chickPts(s), 0.03 * UM), (p) => drawChick(p, s, RIM_C[id]), { shadow: false, cap: 2048 }); }
  for (const who of (["pal", "bean"] as Sitter[]).filter((w) => castOn(id, t, w))) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id, t);
    const kB = fkey({ pz: s.pz, ph: s.phi * 10, hc: s.hc, h: s.h, br: s.br, sq: s.sq, le: s.lean, tw: s.twist, sh: s.shrug, cos: s.cos, hip: s.hip, lt });
    const kL = fkey({ pz: s.pz, hip: s.hip, fl: s.floor, li: s.lift, lL: s.liftL, ss: s.shoeSq, br: s.br, tw: s.twist, sh: s.shrug, sq: s.sq, le: s.lean, cos: s.cos, phi: s.phi, lt });
    const kH = fkey({ pz: s.pz, armR: s.armR, armL: s.armL, sq: s.sq, le: s.lean, cos: s.cos, lt });
    windowed(out.places, B, `beanBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.09 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${who}|${id}|${kL}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
