// OWNER: agent c (cast + fx). Every CHARACTER of "Parking" (window cards, ink outlines), pure functions of (id, t): BEAN, PAL, ADA, BO in layers (cast_pk_body.ts), THE FROG on one card (cast_pk_frog.ts).
// CONTRACTS (fx / lightfx / overlays / props read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot, FPS } from "./story";
import { actAt } from "./cast_pk_act";
import { camB, unitW, ndc, visH, nearer, Card } from "./fx_cam";
import { UM, F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_pk_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, rimAt, Sitter } from "./cast_pk_body";
import { frogState, frogT, frogPts, frogUp, drawFrog, FROG_FACE } from "./cast_pk_frog";

export type { Who };
const stateAt = (id: number, t: number, who: Sitter) => sitAt(who, id, t, camOf(id, F(t)).C);
const frogK = (id: number, t: number): Card => { const o = actAt("frog", t), b = o.on ? o.p : seatAt("frog", id), C = camOf(id, F(t)).C; return { O: b, S: 1, yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 }; };
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => { if (who !== "frog") { const s = stateAt(id, t, who); return unitW(seatK(who, id, t), sqT(s, s.hc)); } const s = frogState(actAt("frog", t), t * FPS, 0); return unitW(frogK(id, t), frogT(s, frogUp(s, 0, FROG_FACE))); };
/** the head radius (m) */
export const headR = (who: Who) => (who === "frog" ? 0.21 : 0.22);
/** (fx / overlays) is this character drawn in shot id at t */
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on;
/** (fx / overlays: the face guards) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who) / visH(B, d)) * 2560;
  return d < 0.05 ? [NaN, NaN, NaN] : [(x + 1) * 720, (1 - y) * 1280, r];
};
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (castOn(id, t, "frog")) { const s = frogState(actAt("frog", t), f, lt); windowed(out.places, B, `beanFrog|${id}|${rimAt(id, f)[0]}|${fkey({ ...s, f: 0 })}`, frogK(id, t), bbOf(frogPts(s), 0.03 * UM), (p) => drawFrog(p, s, ...rimAt(id, f)), { shadow: false, cap: 2048 }); }
  for (const who of (["ada", "bo", "pal", "bean"] as Sitter[]).filter((w) => castOn(id, t, w))) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id, t), key = fkey({ ...s, f: 0, id: 0 }), car = s.car;
    windowed(out.places, B, `beanBody|${who}|${id}|${key}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    if (!car) windowed(out.places, B, `beanLap|${who}|${id}|${key}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    if (!car) windowed(out.places, B, `beanHands|${who}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
