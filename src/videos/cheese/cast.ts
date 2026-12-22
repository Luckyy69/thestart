// OWNER: agent c (cast + fx). Every CHARACTER of "Cheese" (window cards, ink outlines), pure functions of (id, t): BEAN + PAL in three layers each (cast_ce_body.ts), THE GOAT on one card (its brain cells are 3D: cast_cells.ts, driven by world.ts)
// (cast_ce_goat.ts), all posed by cast_ce_act actAt (story poseAt + the spring).
// CONTRACTS (fx / lightfx / overlays read these): headAt, mouthPt, handAt, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot } from "./story";
import { actAt } from "./cast_ce_act";
import { camB, unitW, ndc, visH, nearer, Card } from "./fx_cam";
import { UM, F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_ce_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, palmOf, headPt, MOUTH_HY, RIM_C, Sitter } from "./cast_ce_body";
import { goatState, goatT, goatPts, faceU, drawGoat } from "./cast_ce_goat";

export type { Who };
const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
/** (800-831: THE LAST LAUGH: with six letters inside the goat is twice the size) (tight two-shots: the goat stands a little deeper, so its face stays free between the two heads) */
const goatS = (id: number, f: number) => (id === 5 ? 0.8 : f >= 501 && f < 518 ? 0.86 : f >= 357 && f < 379 ? 0.88 : (f >= 657 && f < 667) || (f >= 740 && f < 776) ? 0.84 : f >= 776 && f < 800 ? 0.78 : f >= 800 && f < 831 ? 1.42 : f >= 122 && f < 164 ? 0.86 : 1);
const goatK = (id: number, t: number): Card => { const o = actAt("goat", t), b = o.on ? o.p : seatAt("goat", id), C = camOf(id, F(t)).C; return { O: b, S: goatS(id, t * 30), yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 }; };
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => who === "goat" ? unitW(goatK(id, t), goatT(goatState(actAt("goat", t), t * 30, 0), faceU(goatState(actAt("goat", t), t * 30, 0)))) : unitW(seatK(who, id, t), sqT(stateAt(id, t, who), stateAt(id, t, who).hc));
/** the head radius (m) */
export const headR = (who: Who) => (who === "goat" ? 0.2 : 0.22);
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
  if (castOn(id, t, "goat")) { const s = goatState(actAt("goat", t), f, lt); windowed(out.places, B, `beanGoat|${id}|${fkey({ ...s, f: 0, o: { ...s.o, jaw: s.o.chew > 0.01 ? s.o.jaw % (2 * Math.PI) : 0, p: 0 } })}`, goatK(id, t), bbOf(goatPts(s), 0.03 * UM), (p) => drawGoat(p, s, RIM_C[id]), { shadow: false, cap: 2048 }); }
  for (const who of (["pal", "bean"] as Sitter[]).filter((w) => castOn(id, t, w))) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id, t);
    const kB = fkey({ pz: s.pz, ph: s.phi * 10, hc: s.hc, h: s.h, br: s.br, sq: s.sq, le: s.lean, tw: s.twist, sh: s.shrug, cos: s.cos, hip: s.hip, lt });
    const kL = fkey({ pz: s.pz, hip: s.hip, fl: s.floor, li: s.lift, lL: s.liftL, ss: s.shoeSq, br: s.br, tw: s.twist, sh: s.shrug, sq: s.sq, le: s.lean, cos: s.cos, phi: s.phi, lt });
    const kH = fkey({ pz: s.pz, armR: s.armR, armL: s.armL, sq: s.sq, le: s.lean, cos: s.cos, lt });
    windowed(out.places, B, `beanBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${who}|${id}|${kL}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
