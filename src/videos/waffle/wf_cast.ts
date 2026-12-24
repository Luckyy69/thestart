// OWNER: cast. Every ACTOR of "Waffle" as window cards (ink outlines), pure functions of (shot id, t): the people in layers (wf_body.ts).
// CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, SIZE, ALL, inShot, growOf, partOf, fireAt, shadeOf } from "./story";
import { drawBison, bisPts, BIS_H, BIS_R } from "./wf_bison";
import { drawCell, cellPts, CELL_H, CELL_R } from "./wf_cell";
import { actAt } from "./wf_act";
import { camB, unitW, ndc, nearer, visH } from "./wf_cam";
import { UM, F, fkey, camOf, lightOf, windowed, bbOf } from "./wf_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawHeadOnly, drawSitBody, drawSitLap, drawSitHands, dimmed, bodyPts, lapPts, handPts } from "./wf_body";
export type { Who };
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") { const o = actAt(who, t), C = camOf(id, F(t)).C; return unitW({ O: o.p, S: SIZE[who], yaw: Math.atan2(C[0] - o.p[0], C[2] - o.p[2]), roll: 0 }, [300, 975 - ((who === "bison" ? BIS_H : CELL_H * (1 + o.sq)) + o.hop) * UM]); }
  const C = camOf(id, F(t)).C, s = sitAt(who as Folk, id, t, C); return unitW(seatK(who as Folk, id, t), sqT(s, s.hc));
};
export const headR = (who: Who, f = 0) => (who === "bison" ? BIS_R : who === "bean" ? 0.22 : CELL_R) * SIZE[who] * growOf(who, f);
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
    if (w !== "bean") { const o = actAt(w, t), bi = w === "bison", li = w === "wc" ? Math.round(12 * fireAt(f)) / 12 : 0, dim = Math.round(20 * shadeOf(w, f)) / 20, K = { O: o.p, S: SIZE[w], yaw: Math.atan2(C[0] - o.p[0], C[2] - o.p[2]), roll: 0 }; windowed(out.places, B, `beanX|${w}|${id}|${li}|${fkey({ ...o, lt, p: 0 })}`, K, bbOf(bi ? bisPts(o) : cellPts(o), 0.05 * UM), (p) => { if (bi) drawBison(p, o, lt); else drawCell(p, w, o, lt, li); dimmed(p, { dim }); }, { shadow: true, cap: 2048 }); continue; }
    const part = partOf(w, id), q = w as Folk, s = sitAt(q, id, t, C, lt), K = seatK(q, id, t), key = fkey({ ...s, f: 0, id: 0, pz: 0 }), sh = true;
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.14 * UM), (p) => (part === "head" ? drawHeadOnly : drawSitBody)(p, s), { shadow: sh, cap: 2048 });
    if (part === "all") windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(q, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: sh, cap: 1600 });
    if (part !== "head") windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
