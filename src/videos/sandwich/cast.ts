// OWNER: cast. Every ACTOR of "Sandwich" as window cards (ink outlines), pure functions of (shot id, t): BEAN, MOM, PAL, MINI in layers (cast_sa_body.ts), the sandwiches + candies (cast_sa_sand.ts; ghosts are drawn
// by fx.ts as see-through cards), the capybara (cast_sa_capy.ts). CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, SIZE, inShot, SHOTS, sandsAt, candiesAt, capyAt, CAPY, cycSin, cloudK, countAt, LAB } from "./story";
import { actAt } from "./cast_sa_act";
import { camB, unitW, ndc, nearer, Card, visH } from "./fx_cam";
import { UM, F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_sa_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, rimAt } from "./cast_sa_body";
import { drawSand, sandPts, drawCandy, candyPts, drawCloud, cloudPts } from "./cast_sa_sand";
import { drawCapy, capyPts } from "./cast_sa_capy";
export type { Who };
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => { const s = sitAt(who, id, t, camOf(id, F(t)).C); return unitW(seatK(who, id, t), sqT(s, s.hc)); };
export const headR = (who: Who) => 0.22 * SIZE[who];
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on;
/** a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who) / visH(B, d)) * 2560;
  return d < 0.05 ? [NaN, NaN, NaN] : [(x + 1) * 720, (1 - y) * 1280, r];
};
/** a card at p turned to the shot camera */
const faceK = (p: V3, C: V3, S = 1): Card => ({ O: p, S, yaw: Math.atan2(C[0] - p[0], C[2] - p[2]), roll: 0 });
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, rim = rimAt(id, f);
  for (const w of inShot(id)) {
    if (!castOn(id, t, w)) continue; const [nx, , d] = ndc(B, headAt(id, t, w)); if (d < 0.05 || Math.abs(nx) > 3) continue;
    const s = sitAt(w, id, t, C, lt), K = seatK(w, id, t), key = fkey({ ...s, f: 0, id: 0, pz: 0 });
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.14 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(w, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  for (const s of sandsAt(id, f)) if (!s.ghost && s.parts.some((q) => q)) windowed(out.places, B, `beanSand|${fkey({ ...s, p: 0, s: 0 })}`, faceK(s.p, C, s.s), bbOf(sandPts(s), 0.02 * UM), (p) => drawSand(p, s), { shadow: false, cap: 1600 });
  if (id === 5) for (const c of candiesAt(f)) windowed(out.places, B, `beanCandy|${fkey({ ...c, p: 0 })}`, faceK(c.p, C, c.s), bbOf(candyPts(), 0.03 * UM), (p) => drawCandy(p, c), { shadow: false, cap: 800 });
  if (id === 5 && cloudK(f) > 0.02) { const s = { k: cloudK(f), n: countAt(f), f }; windowed(out.places, B, `beanCloud|${f}`, faceK([LAB[0], 1.975, 0.03], C), bbOf(cloudPts(), 0.06 * UM), (p) => drawCloud(p, s), { shadow: false, cap: 2048 }); }
  const cp = capyAt(f); if (cp.on && SHOTS[id - 1].place === "terrace") { const s = { ...cp, lt, rim: rim[0], br: 0.004 * cycSin(f, 1, 0.3) }; windowed(out.places, B, `beanCapy|${fkey({ ...s, br: Math.round(s.br * 1000) })}`, faceK(CAPY, C), bbOf(capyPts(), 0.02 * UM), (p) => drawCapy(p, s), { shadow: false, cap: 2048 }); }
  return out;
};
