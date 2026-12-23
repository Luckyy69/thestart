// OWNER: cast. Every ACTOR of "Eleven" as window cards (ink outlines), pure functions of (shot id, t): the people in layers (el_body.ts), the crab on its clock (el_things.ts).
// CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, SIZE, ALL, PASS, inShot, crabAt, growOf } from "./story";
import { actAt } from "./el_act";
import { camB, unitW, ndc, nearer, Card, visH } from "./el_cam";
import { UM, F, fkey, camOf, lightOf, windowed, BB, bbOf } from "./el_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, rimAt } from "./el_body";
import { drawCrab, CRAB_S } from "./el_things";
export type { Who };
/** a card at p turned to the shot camera */
const faceK = (p: V3, C: V3, S = 1): Card => ({ O: p, S, yaw: Math.atan2(C[0] - p[0], C[2] - p[2]), roll: 0 });
/** where the crab's beach really is (shot 2 is played on its own strip of sand, 30 m along) */
const off = (id: number, p: V3): V3 => (id === 2 ? [p[0] + 30, p[1], p[2]] : p);
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "crab") { const o = crabAt(F(t)), p = off(id, o.p); return [p[0], p[1] + 0.25 * o.s + o.hop, p[2]]; }
  const C = camOf(id, F(t)).C, s = sitAt(who as Folk, id, t, C); return unitW(seatK(who as Folk, id, t), sqT(s, s.hc));
};
export const headR = (who: Who, f = 0) => (who === "crab" ? 0.16 * crabAt(f).s : 0.22 * SIZE[who] * growOf(who, f));
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && (who === "crab" ? crabAt(F(t)).on : actAt(who, t).on);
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
  const o = crabAt(f); if (o.on) {
    const s = CRAB_S * o.s, m = s / 100, top = 1.12 + o.hop / s, bb: BB = bbOf([U(-0.62 * s, -0.08 * s), U(0.62 * s, (top + 0.1) * s)], 0);
    windowed(out.places, B, `beanCrab|${rim[0]}|${fkey({ ...o, p: 0, k: 1 })}`, faceK(off(id, o.p), C), bb, (q) => { const u = U(0, 0); q.g.save(); q.g.translate(u[0], u[1]); q.g.scale(m * UM, m * UM); drawCrab(q, o, rim[0]); q.g.restore(); }, { cap: 1600, ink: 1 });
  }
  for (const w of ALL) {
    if (w === "crab" || !castOn(id, t, w)) continue; const [nx, , d] = ndc(B, headAt(id, t, w)); if (d < 0.05 || Math.abs(nx) > (PASS.includes(w as Folk) ? 1.6 : 3)) continue;
    const q = w as Folk, s = sitAt(q, id, t, C, lt), K = seatK(q, id, t), key = fkey({ ...s, f: 0, id: 0, pz: 0 }), far = PASS.includes(q), sh = !far;
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.14 * UM), (p) => drawSitBody(p, s), { shadow: sh, cap: 2048 });
    if (far) { windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, 0.1), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 1280 }); continue; }   // (behind the railing: chest up)
    windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(q, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: sh, cap: 1600 });
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
