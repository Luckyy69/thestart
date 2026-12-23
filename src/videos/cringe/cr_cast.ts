// OWNER: cast. Every ACTOR of "Cringe" as window cards (ink outlines), pure functions of (shot id, t): the people in layers (cr_body.ts), the owl, the slice, the thoughts, the lost shoe (cr_things.ts).
// CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, SIZE, SHOTS, ALL, inShot, VT, hookSide, owlAt, sliceAt, thoughtAt, THINK, growOf, FPS, SHOE } from "./story";
import { actAt } from "./cr_act";
import { camB, unitW, ndc, nearer, Card, visH } from "./cr_cam";
import { UM, F, fkey, camOf, lightOf, windowed, local, glow, BB, bbOf } from "./cr_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, rimAt, headPt } from "./cr_body";
import { drawOwl, drawSlice, drawThought, drawShoe } from "./cr_things";
import { cosOf } from "./cr_folk";
import { Pen } from "../bridge/toon";
export type { Who };
/** a card at p turned to the shot camera */
const faceK = (p: V3, C: V3, S = 1): Card => ({ O: p, S, yaw: Math.atan2(C[0] - p[0], C[2] - p[2]), roll: 0 });
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "owl") { const o = owlAt(F(t)); return [o.p[0], o.p[1] + 0.6 * o.s, o.p[2]]; }
  const C = camOf(id, F(t)).C, s = sitAt(who as Folk, id, t, C); return unitW(seatK(who as Folk, id, t), sqT(s, s.hc));
};
export const headR = (who: Who, f = 0) => 0.22 * SIZE[who] * growOf(who, f);
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && (who === "owl" ? owlAt(F(t)).on : actAt(who, t).on);
/** a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who, F(t)) / visH(B, d)) * 2560;
  return d < 0.05 ? [NaN, NaN, NaN] : [(x + 1) * 720, (1 - y) * 1280, r];
};
const U = (x: number, y: number): [number, number] => [300 + x * UM, 975 - y * UM];
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, rim = rimAt(id, f), pl = hookSide(f) ? "party" : SHOTS[id - 1].place;
  /** a small actor of height s (m), its foot centre at p: rot about its middle (in its own 0..100 height), squash about the foot; ex = the half width / the top / the bottom of its box in heights */
  const thing = (key: string, p: V3, s: number, rot: number, sq: number, draw: (p: Pen) => void, ex: [number, number, number] = [0.95, 1.35, 0.35], cap = 1280, halo?: [string, number], ink?: number) => {
    const bb: BB = bbOf([U(-ex[0] * s, -ex[2] * s), U(ex[0] * s, ex[1] * s)], 0), m = s / 100;
    windowed(out.places, B, `bean${key}|${fkey([s, rot, sq])}`, faceK(p, C), bb, (q) => { const o = U(0, 0); if (halo && halo[1] > 0.02) { const c = U(0, 0.5 * s); glow(q, c[0], c[1], 0.9 * s * UM, halo[0], halo[1]); } q.g.save(); q.g.translate(o[0], o[1]); q.g.scale(m * UM * (1 - 0.75 * sq), m * UM * (1 + sq)); local(q, 0, -46, rot, () => { q.g.translate(0, 46); draw(q); }); q.g.restore(); }, { shadow: false, cap, ink: ink ?? (s < 0.25 ? 0.82 : 1) });
  };
  const o = owlAt(f); if (o.on && !hookSide(f)) thing(`Owl|${fkey({ ...o, p: 0, sq: 0 })}|${rim[0]}`, [o.p[0], o.p[1] + o.hop, o.p[2]], o.s, 0, o.sq, (p) => drawOwl(p, o, rim[0]), [0.8, 1.2, 0.12], 1600);
  if (pl === "party" && !hookSide(f) && f >= 657 && f < 677) { const c = cosOf("g3", "party"); thing("Shoe", SHOE, 0.13, 0.1, 0, (p) => drawShoe(p, c.sh, c.shDk), [0.8, 1.1, 0.15], 800); }
  // THE SLICE: in the air, on the head, sliding off to the right and down behind the shoulder
  const sl = sliceAt(f); if (sl.on && castOn(id, t, "bean")) {
    const s = sitAt("bean", id, t, C, lt), K = seatK("bean", id, t), W0 = 0.2, u = sl.slip, X = unitW(K, headPt(s, [0.16 * 114 * (u < 0.35 ? 1 : 1) + u * 1.75 * 114, (-0.86 + 1.9 * Math.max(0, u - 0.25) * u) * 114])), K2 = nearer({ ...K, O: X }, C, u > 0.3 ? -0.06 : 0.02);
    thing("Slice", [K2.O[0], K2.O[1] + sl.fall, K2.O[2]], W0, sl.rot + s.tilt + s.lean + 1.15 * u, 0, (p) => drawSlice(p), [1.3, 1.35, 0.3], 1280, undefined, 0.7);
  }
  for (const w of ALL) {
    if (w === "owl" || !castOn(id, t, w)) continue; const [nx, , d] = ndc(B, headAt(id, t, w)); if (d < 0.05 || Math.abs(nx) > 3) continue;
    const q = w as Folk, s = sitAt(q, id, t, C, lt), K = seatK(q, id, t), key = fkey({ ...s, f: w === "pal" ? s.f : 0, id: 0, pz: 0 });
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.14 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    if (pl === "bed") continue;   // (in bed: the head and the collar, nothing else exists)
    if (pl === "party") windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(q, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
    const k = thoughtAt(q, f), th = THINK[q]; if (k > 0.03 && th && pl !== "party") { const big = pl === "row", S0 = (big ? 0.8 : 0.36) * k, h = headAt(id, t, w); thing(`Think|${w}|${big ? Math.round(f) : Math.round(f / 2)}`, big ? [h[0] + 0.02, h[1] + 0.4, h[2] - 0.05] : [h[0] + 0.05, h[1] + 0.26, h[2] + 0.12], S0, 0.03 * Math.sin(f * 0.14 + s.hip[0] * 9 + ALL.indexOf(w)), 0, (p) => drawThought(p, q, th, big ? f : 2 * Math.round(f / 2), big), [0.6, 1.1, 0.12], big ? 2048 : 1024, undefined, 1); }
  }
  void VT; void FPS; return out;
};
