// OWNER: cast. Every ACTOR of "Left" as window cards (ink outlines), pure functions of (shot id, t): the people in layers (lr_body.ts), the sloth on its block (lr_sloth.ts).
// CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, SIZE, ALL, inShot, slothAt, growOf, shotAt, BEAT } from "./story";
import { actAt } from "./lr_act";
import { camB, unitW, ndc, nearer, Card, visH } from "./lr_cam";
import { UM, F, fkey, camOf, lightOf, windowed, BB, bbOf } from "./lr_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, rimAt } from "./lr_body";
import { drawSloth, SLOTH_S } from "./lr_sloth";
export type { Who };
/** a card at p turned to the shot camera */
const faceK = (p: V3, C: V3, S = 1): Card => ({ O: p, S, yaw: Math.atan2(C[0] - p[0], C[2] - p[2]), roll: 0 });
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "sloth") { const o = slothAt(F(t)); return [o.p[0], o.p[1] + 0.72 * SLOTH_S * o.s, o.p[2]]; }
  const C = camOf(id, F(t)).C, s = sitAt(who as Folk, id, t, C); return unitW(seatK(who as Folk, id, t), sqT(s, s.hc));
};
export const headR = (who: Who, f = 0) => (who === "sloth" ? 0.36 * SLOTH_S * slothAt(f).s : 0.22 * SIZE[who] * growOf(who, f));
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && (who === "sloth" ? slothAt(F(t)).on : actAt(who, t).on);
/** a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who, F(t)) / visH(B, d)) * 2560;
  return d < 0.05 ? [NaN, NaN, NaN] : [(x + 1) * 720, (1 - y) * 1280, r];
};
const U = (x: number, y: number): [number, number] => [300 + x * UM, 975 - y * UM];
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, rim = rimAt(id, f);
  const o = slothAt(f); if (o.on && inShot(id).includes("sloth")) {
    const s = SLOTH_S * o.s, m = s / 100, bb: BB = bbOf([U(-0.6 * s, -0.05 * s), U(0.6 * s, (o.crown ? 1.28 : 1.1) * s)], 0), K = faceK(o.p, C), far = ndc(B, o.p)[2] > 7;
    windowed(out.places, B, `beanSloth|${rim[0]}|${fkey({ ...o, p: 0 })}`, K, bb, (q) => { const u = U(0, 0); q.g.save(); q.g.translate(u[0], u[1]); q.g.scale(m * UM, m * UM); drawSloth(q, o, rim[0]); q.g.restore(); }, { cap: far ? 1280 : 2048, ink: far ? 0.8 : 1, shadow: true });
  }
  for (const w of ALL) {
    if (w === "sloth" || !castOn(id, t, w)) continue; const [nx, , d] = ndc(B, headAt(id, t, w)); if (d < 0.05 || Math.abs(nx) > 3) continue;
    const q = w as Folk, s = sitAt(q, id, t, C, lt), K = seatK(q, id, t), key = fkey({ ...s, f: 0, id: 0, pz: 0 }), up = shotAt(f).place === "gates" && f >= BEAT.splash;
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.14 * UM), (p: Pen) => drawSitBody(p, s), { shadow: true, cap: 2048 });
    if (up) continue;   // (only his head ever comes out of the pudding)
    windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(q, id)), bbOf(lapPts(s), 0.04 * UM), (p: Pen) => drawSitLap(p, s), { shadow: true, cap: 1600 });
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p: Pen) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
