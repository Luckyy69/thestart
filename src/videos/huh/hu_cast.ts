// OWNER: cast. Every ACTOR of "What?!" as window cards (ink outlines), pure functions of (shot id, t): the people in layers (hu_body.ts).
// CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, SIZE, ALL, inShot, growOf, partOf } from "./story";
import { actAt } from "./hu_act";
import { camB, unitW, ndc, nearer, visH } from "./hu_cam";
import { UM, F, fkey, camOf, lightOf, windowed, bbOf } from "./hu_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawHeadOnly, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts } from "./hu_body";
export type { Who };
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  const C = camOf(id, F(t)).C, s = sitAt(who as Folk, id, t, C); return unitW(seatK(who as Folk, id, t), sqT(s, s.hc));
};
export const headR = (who: Who, f = 0) => 0.22 * SIZE[who] * growOf(who, f);
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on;
/** a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who, F(t)) / visH(B, d)) * 2560;
  return d < 0.05 ? [NaN, NaN, NaN] : [(x + 1) * 720, (1 - y) * 1280, r];
};
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  for (const w of ALL) {
    if (!castOn(id, t, w)) continue; const [nx, , d] = ndc(B, headAt(id, t, w)); if (d < 0.05 || Math.abs(nx) > 3) continue;
    const part = partOf(w, id), q = w as Folk, s = sitAt(q, id, t, C, lt), K = seatK(q, id, t), key = fkey({ ...s, f: 0, id: 0, pz: 0 }), sh = true;
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.14 * UM), (p) => (part === "head" ? drawHeadOnly : drawSitBody)(p, s), { shadow: sh, cap: 2048 });
    if (part === "all") windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(q, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: sh, cap: 1600 });
    if (part !== "head") windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
/** the parts of the picture BUFFERING never touches: head + body of everybody, [x0, y0, x1, y1] in 0..1 with y UP */
export const keepRects = (id: number, f: number): [number, number, number, number][] => { const out: [number, number, number, number][] = []; for (const w of inShot(id)) { const [x, y, r] = headScr(id, f / 30, w); if (!isFinite(x)) continue; const X = x / 1440, Y = 1 - y / 2560, a = r / 1440, b = r / 2560, L = w === "lion"; out.push([X - a * (L ? 1.62 : 1.34), Y - b * 1.3, X + a * (L ? 1.62 : 1.34), Y + b * (L ? 1.95 : 1.62)], [X - a * (L ? 1.75 : 1.62), 0.26, X + a * (L ? 1.75 : 1.62), Y - b * 0.9]); } return out; };
