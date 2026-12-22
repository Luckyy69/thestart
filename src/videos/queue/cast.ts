// OWNER: agent c (cast + fx). Every CHARACTER of "Queue" (window cards, ink outlines), pure functions of (id, t): BEAN + his doubles, PAL, the tired family ADA, BO, KID in layers (cast_qu_body.ts), THE TURTLE
// + the round aliens on one card each (cast_qu_crit.ts). CONTRACTS (fx / lightfx / overlays / props read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, ALIENS, SIZE, seatAt, inShot, FPS } from "./story";
import { actAt } from "./cast_qu_act";
import { camB, unitW, ndc, visH, nearer, Card } from "./fx_cam";
import { UM, F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_qu_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, rimAt } from "./cast_qu_body";
import { Crit, DIM, critState, critFace, critPts, drawCrit } from "./cast_qu_crit";

export type { Who };
const isCrit = (w: Who): w is Crit => w === "turtle" || (ALIENS as Who[]).includes(w);
const critK = (w: Crit, id: number, t: number): Card => { const o = actAt(w, t), b = o.on ? o.p : seatAt(w, id), C = camOf(id, F(t)).C; return { O: b, S: 1, yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 }; };
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => { if (isCrit(who)) return unitW(critK(who, id, t), critFace(critState(who, actAt(who, t), t * FPS, 0))); const s = sitAt(who, id, t, camOf(id, F(t)).C); return unitW(seatK(who, id, t), sqT(s, s.hc)); };
/** the head radius (m) */
export const headR = (who: Who) => (isCrit(who) ? DIM[who][3] : 0.22 * SIZE[who]);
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
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, rim = rimAt(id, f);
  for (const who of inShot(id)) {
    if (!castOn(id, t, who)) continue; const [nx, , d] = ndc(B, headAt(id, t, who)); if (d < 0.45 || Math.abs(nx) > 2.2) continue;   // (behind the lens / far out of the picture)
    if (isCrit(who)) { const s = critState(who, actAt(who, t), f, lt); windowed(out.places, B, `beanCrit|${who}|${id}|${rim[0]}|${fkey(s)}`, critK(who, id, t), bbOf(critPts(s), 0.04 * UM), (p) => drawCrit(p, s, rim[0]), { shadow: false, cap: 2048 }); continue; }
    const w: Folk = who, s = sitAt(w, id, t, C, lt), K = seatK(w, id, t), key = fkey({ ...s, f: 0, id: 0, pz: 0 });
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(w, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
