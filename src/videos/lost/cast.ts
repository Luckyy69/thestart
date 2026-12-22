// OWNER: agent c (cast + fx). Every CHARACTER of "Lost" (window cards, ink outlines), pure functions of (id, t): BEAN + PAL in three layers each (cast_lo_body.ts), THE OWL on one card
// (cast_lo_owl.ts), all posed by cast_lo_act actAt (story poseAt + the spring).
// CONTRACTS (fx / lightfx / overlays read these): headAt, mouthPt, handAt, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot, layK } from "./story";
import { actAt } from "./cast_lo_act";
import { camB, unitW, ndc, visH, nearer, Card } from "./fx_cam";
import { UM, F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_lo_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, palmOf, headPt, MOUTH_HY, RIM_C, Sitter } from "./cast_lo_body";
import { owlState, owlPts, owlFaceU, drawOwl } from "./cast_lo_owl";

export type { Who };
const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const owlK = (id: number, t: number): Card => { const o = actAt("owl", t), b = o.on ? o.p : seatAt("owl", id), C = camOf(id, F(t)).C; return { O: b, S: 1, yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 }; };
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => who === "owl" ? unitW(owlK(id, t), owlFaceU(owlState(actAt("owl", t), t * 30, 0))) : unitW(seatK(who, id, t), sqT(stateAt(id, t, who), stateAt(id, t, who).hc));
/** the head radius (m) */
export const headR = (who: Who) => (who === "owl" ? 0.27 : 0.22);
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
/** the rise: his card lies back towards the lens (world.ts), so he is DRAWN for the pitch that is left: arms, shoes and body stay one figure from every height */
const flatC = (C: V3, o: V3, f: number): V3 => { const y = C[1] - o[1] - 0.8, h = Math.hypot(C[0] - o[0], C[2] - o[2]) || 1, pt = Math.atan2(y, h), k = layK(f, pt); if (k <= 0) return C; const L = Math.hypot(y, h), q = pt * (1 - k), r = (L * Math.cos(q)) / h; return [o[0] + (C[0] - o[0]) * r, o[1] + 0.8 + L * Math.sin(q), o[2] + (C[2] - o[2]) * r]; };
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (castOn(id, t, "owl")) { const s = owlState(actAt("owl", t), f, lt); windowed(out.places, B, `beanOwl|${id}|${fkey({ ...s, f: 0 })}`, owlK(id, t), bbOf(owlPts(s), 0.03 * UM), (p) => drawOwl(p, s, RIM_C[id]), { shadow: false, cap: 2048 }); }
  for (const who of (["pal", "bean"] as Sitter[]).filter((w) => castOn(id, t, w))) {
    const C1 = flatC(C, actAt(who, t).p, f), s = sitAt(who, id, t, C1, lt), K = seatK(who, id, t);
    const kB = fkey({ pz: s.pz, ph: s.phi * 10, hc: s.hc, h: s.h, br: s.br, sq: s.sq, le: s.lean, tw: s.twist, sh: s.shrug, cos: s.cos, hip: s.hip, lv: s.leaves, vy: s.vy * 5, lt });
    const kL = fkey({ pz: s.pz, hip: s.hip, fl: s.floor, ft: s.ft, vy: s.vy * 5, ss: s.shoeSq, br: s.br, tw: s.twist, sh: s.shrug, sq: s.sq, le: s.lean, cos: s.cos, phi: s.phi, lt });
    const kH = fkey({ pz: s.pz, armR: s.armR, armL: s.armL, sq: s.sq, le: s.lean, cos: s.cos, vy: s.vy * 5, hip: s.hip, lt });
    windowed(out.places, B, `beanBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${who}|${id}|${kL}`, nearer(K, C1, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${who}|${id}|${kH}`, nearer(K, C1, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
