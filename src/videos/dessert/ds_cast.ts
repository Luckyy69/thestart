// OWNER: cast. Every ACTOR of "Dessert" as window cards (ink outlines), pure functions of (shot id, t): the people in layers (ds_body.ts), the badger (ds_badger.ts).
// CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, SIZE, ALL, inShot, badgerAt, growOf, tiltAt } from "./story";
import { actAt } from "./ds_act";
import { camB, unitW, ndc, nearer, Card, visH } from "./ds_cam";
import { UM, F, fkey, camOf, lightOf, windowed, BB, bbOf } from "./ds_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, rimAt } from "./ds_body";
import { drawBadger } from "./ds_badger";
export type { Who };
/** a card at p turned to the shot camera */
const faceK = (p: V3, C: V3, S = 1): Card => ({ O: p, S, yaw: Math.atan2(C[0] - p[0], C[2] - p[2]), roll: 0 });
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "badger") { const p = badgerAt(F(t)).p; return [p[0], p[1] + 1.24, p[2]]; }
  const C = camOf(id, F(t)).C, s = sitAt(who as Folk, id, t, C); return unitW(seatK(who as Folk, id, t), sqT(s, s.hc));
};
export const headR = (who: Who, f = 0) => (who === "badger" ? 0.26 : 0.22 * SIZE[who] * growOf(who, f));
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && (who === "badger" ? badgerAt(F(t)).on : actAt(who, t).on);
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
  const o = badgerAt(f); if (o.on) {   // (he stands upright whatever the carriage does)
    const K: Card = { ...faceK(o.p, C), roll: -0.7 * tiltAt(f) }, bb: BB = bbOf([U(-0.42, 0.3), U(0.42, 1.62)], 0);
    windowed(out.places, B, `beanBadger|${rim[0]}|${fkey({ ...o, p: 0, k: 1 })}`, K, bb, (q) => { const u = U(0, 0); q.g.save(); q.g.translate(u[0], u[1]); q.g.scale(0.01 * UM, 0.01 * UM); drawBadger(q, o, rim[0]); q.g.restore(); }, { cap: 2048, ink: 1, shadow: true });
  }
  for (const w of ALL) {
    if (w === "badger" || !castOn(id, t, w)) continue; const [nx, , d] = ndc(B, headAt(id, t, w)); if (d < 0.05 || Math.abs(nx) > 3) continue;
    const q = w as Folk, s = sitAt(q, id, t, C, lt), K = seatK(q, id, t), key = fkey({ ...s, f: 0, id: 0, pz: 0 }), sh = true;
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.14 * UM), (p) => drawSitBody(p, s), { shadow: sh, cap: 2048 });
    if (!(w === "mini" && id < 11)) windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(q, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: sh, cap: 1600 });
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
