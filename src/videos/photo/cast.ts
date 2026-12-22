// OWNER: agent c (cast + fx). Every CHARACTER of "Photo" (window cards, ink outlines), pure functions of (id, t): BEAN, PAL, ADA, BO in three layers each (cast_ph_body.ts), THE RACCOON on one
// card (cast_ph_rac.ts), the little crowd (story crowdAt) on one card each. People INSIDE pictures: cast_pic.ts.
// CONTRACTS (fx / lightfx / overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot, crowdAt, FPS } from "./story";
import { actAt, still } from "./cast_ph_act";
import { camB, unitW, ndc, visH, nearer, Card } from "./fx_cam";
import { UM, F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_ph_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, sitState, FLAT, drawSitBody, drawSitLap, drawSitHands, drawFigure, bodyPts, lapPts, handPts, RIM_C, Sitter } from "./cast_ph_body";
import { racState, racT, racPts, racUp, drawRac, RAC_FACE } from "./cast_ph_rac";

export type { Who };
const stateAt = (id: number, t: number, who: Sitter) => sitAt(who, id, t, camOf(id, F(t)).C);
/** (contract: contact shadow) the size of the real raccoon: small beside BEAN; full size only when he jumps close to the lens for the last laugh */
export const racSc = (f: number) => (f >= 189 && f < 230 ? 0.65 : f < 693 ? 0.8 : f < 749 ? 0.74 : f < 759 ? 0.88 : 0.84);
const racK = (id: number, t: number): Card => { const o = actAt("rac", t), b = o.on ? o.p : seatAt("rac", id), C = camOf(id, F(t)).C; return { O: b, S: racSc(F(t)), yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 }; };
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => { if (who !== "rac") return unitW(seatK(who, id, t), sqT(stateAt(id, t, who), stateAt(id, t, who).hc)); const s = racState(actAt("rac", t), t * FPS, 0); return unitW(racK(id, t), racT(s, racUp(s, 0, RAC_FACE))); };
/** the head radius (m) */
export const headR = (who: Who) => (who === "rac" ? 0.2 : 0.22);
/** (fx / overlays) is this character drawn in shot id at t */
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on;
/** (fx / overlays: the face guards) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (castOn(id, t, "rac")) { const s = racState(actAt("rac", t), f, lt); windowed(out.places, B, `beanRac|${id}|${fkey({ ...s, f: 0 })}`, racK(id, t), bbOf(racPts(s), 0.03 * UM), (p) => drawRac(p, s, RIM_C[id]), { shadow: false, cap: 2048 }); }
  for (const m of crowdAt(f)) { const o = still(m.pose), s = sitState("bean", id, f, o, FLAT, lt, RIM_C[id]), K: Card = { O: o.p, S: m.s, yaw: Math.atan2(C[0] - o.p[0], C[2] - o.p[2]), roll: 0 }; windowed(out.places, B, `beanMini|${m.i}|${fkey({ o: { ...o, p: 0 }, lt })}`, K, bbOf([...bodyPts(s), ...lapPts(s), ...handPts(s)], 0.05 * UM), (p) => drawFigure(p, s, m.i > 2), { shadow: false, cap: 1280 }); }
  for (const who of (["ada", "bo", "pal", "bean"] as Sitter[]).filter((w) => castOn(id, t, w))) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id, t), key = fkey({ ...s, f: 0, id: 0 });
    windowed(out.places, B, `beanBody|${who}|${id}|${key}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${who}|${id}|${key}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${who}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
