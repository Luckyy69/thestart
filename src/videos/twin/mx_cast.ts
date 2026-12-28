// OWNER: cast. Every ACTOR of "Mirrors do NOT flip left and right" as window cards (ink outlines), pure functions of (shot id, t): the people in layers (mx_body.ts).
// CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, SIZE, ALL, baseOf, inShot } from "./story";
import { actAt } from "./mx_act";
import { camB, unitW, ndc, nearer, visH } from "./mx_cam";
import { UM, F, P2, fkey, camOf, lightOf, windowed, bbOf } from "./mx_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, over, overU } from "./mx_body";
export type { Who };
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => { const C = camOf(id, F(t)).C, s = sitAt(who, id, t, C); return unitW(seatK(who, id, t), overU(s, sqT(s, s.hc))); };
export const headR = (who: Who) => 0.22 * SIZE[baseOf(who)];
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on;
/** a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who) / visH(B, d)) * 2560;
  return d < 0.05 ? [NaN, NaN, NaN] : [(x + 1) * 720, (1 - y) * 1280, r];
};
/** the picture that is pushed through the glass is only light: the same drawing, washed with pale blue */
const soft = (w: Who, p: { g: CanvasRenderingContext2D }, fn: () => void) => { fn(); if (w !== "copy") return; const g = p.g; g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(196,240,255,0.62)"; g.fillRect(-4000, -4000, 9000, 9000); g.restore(); };
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  for (const w of ALL) {
    if (!castOn(id, t, w)) continue; const [nx, , d] = ndc(B, headAt(id, t, w)); if (d < 0.05 || Math.abs(nx) > 3) continue;
    const s = sitAt(w, id, t, C, lt), K = seatK(w, id, t), key = fkey({ ...s, f: 0 }), U = (q: P2[]) => q.map((v) => overU(s, v));
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(U(bodyPts(s)), 0.14 * UM), (p) => soft(w, p, () => over(p, s, () => drawSitBody(p, s))), { shadow: true, cap: 2048 });
    windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz()), bbOf(U(lapPts(s)), 0.04 * UM), (p) => soft(w, p, () => over(p, s, () => drawSitLap(p, s))), { shadow: true, cap: 1600 });
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(U(handPts(s)), 0.04 * UM), (p) => soft(w, p, () => over(p, s, () => drawSitHands(p, s))), { shadow: false, cap: 2048 });
  }
  return out;
};
