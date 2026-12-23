// OWNER: cast. Every ACTOR of "Keys" as window cards (ink outlines), pure functions of (shot id, t): BEAN, PAL, ADA, MINI in layers (cast_ke_body.ts), the red panda (cast_ke_panda.ts), the useless things on the wall +
// the yellow duck (cast_ke_things.ts), the keys when they move on their own (cast_ke_keys.ts). CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, SIZE, SHOTS, ALL, thingsAt, keysAt, duckAt, inShot, poseAt, FPS, STUDY, barsAt, bubbleKAt, whip, ring, BEAT } from "./story";
import { actAt } from "./cast_ke_act";
import { camB, unitW, ndc, nearer, Card, visH } from "./fx_cam";
import { UM, F, fkey, camOf, lightOf, windowed, local, glow, BB } from "./cast_ke_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, rimAt } from "./cast_ke_body";
import { bbOf } from "./cast_ke_kit";
import { drawPanda, pandaPts, pandaState, pandaFace } from "./cast_ke_panda";
import { drawThing, drawBar, drawBubble } from "./cast_ke_things";
import { drawKeys } from "./cast_ke_keys";
export type { Who };
/** a card at p turned to the shot camera */
const faceK = (p: V3, C: V3, S = 1): Card => ({ O: p, S, yaw: Math.atan2(C[0] - p[0], C[2] - p[2]), roll: 0 });
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  const C = camOf(id, F(t)).C; if (who === "panda") { const o = actAt("panda", t); return unitW(faceK(o.p, C), pandaFace(pandaState(o, F(t), -2.3))); }
  const s = sitAt(who as Folk, id, t, C); return unitW(seatK(who as Folk, id, t), sqT(s, s.hc));
};
export const headR = (who: Who) => (who === "panda" ? 0.2 : 0.22) * SIZE[who];
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on;
/** a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who) / visH(B, d)) * 2560;
  return d < 0.05 ? [NaN, NaN, NaN] : [(x + 1) * 720, (1 - y) * 1280, r];
};
const U = (x: number, y: number): [number, number] => [300 + x * UM, 975 - y * UM];
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, rim = rimAt(id, f);
  // the things on the wall (behind one another by their own z)
  for (const s of thingsAt(id, f)) {
    const m = s.s / 100, bb: BB = bbOf([U(-0.75 * s.s, -0.4 * s.s), U(0.75 * s.s, 1.35 * s.s)], 0.02 * UM), key = `beanThing|${fkey({ k: s.k, c: s.col, r: s.rot, q: s.sq, l: s.lit, s: s.s })}`;
    windowed(out.places, B, key, faceK(s.p, C), bb, (p) => { const o = U(0, 0); if (s.lit > 0.02) { const c = U(0, 0.45 * s.s); glow(p, c[0], c[1], 0.95 * s.s * UM, "#ffdf8a", 0.75 * s.lit); } p.g.save(); p.g.translate(o[0], o[1]); p.g.scale(m * UM * (1 - 0.75 * s.sq), m * UM * (1 + s.sq)); local(p, 0, -44, s.rot, () => { p.g.translate(0, 44); drawThing(p, s.k, s.col); }); p.g.restore(); }, { shadow: false, cap: 800, ink: Math.max(0.6, Math.min(1.1, 1)) });
  }
  if (SHOTS[id - 1].place === "study") {
    const d = duckAt(f), m = d.s / 100, bb: BB = bbOf([U(-1.3 * d.s, -0.9 * d.s), U(1.3 * d.s, 1.8 * d.s)], 0);
    windowed(out.places, B, `beanDuck|${fkey(d)}`, faceK(d.p, C), bb, (p) => { const o = U(0, 0), c = U(0, 0.45 * d.s); if (d.glow > 0.02) glow(p, c[0], c[1], 1.25 * d.s * UM, "#fff0a0", 0.95 * d.glow); p.g.save(); p.g.translate(o[0], o[1]); p.g.scale(m * UM * (1 - 0.75 * d.sq), m * UM * (1 + d.sq)); local(p, 0, -44, d.rot, () => { p.g.translate(0, 44); drawThing(p, "duck", 0); }); p.g.restore(); }, { shadow: false, cap: 1024, ink: 1 });
  }
  // the two search bars over their heads + ADA's bubble with the picture and its name
  if (SHOTS[id - 1].place === "study" && f >= 390) {
    const q = barsAt(f), k = f < 444 ? whip(f, 390, 7, 0, 0.14) : 1; for (const [x, v, c, sd] of [[-0.4, q.ada, q.ada >= 1 ? "#ffcf34" : "#5fd06a", 1], [0.4, q.pal, "#ff8a3c", 2]] as [number, number, string, number][]) { const full = v >= 1, s = k * (full ? 1 + ring(f, BEAT.full, 0.16, 5, 0.7) : 1); if (s < 0.03) continue; windowed(out.places, B, `beanBar|${fkey([x, v, s, c])}`, faceK([STUDY[0] + x * 0.98, 1.75 + 0.9 * poseAt(sd === 1 ? "ada" : "pal", f / FPS).hop, 0.05], C), bbOf([U(-0.44, -0.12), U(0.44, 0.12)], 0), (p) => { const o = U(0, 0); p.g.save(); p.g.translate(o[0], o[1]); p.g.scale(s, s); drawBar(p, 0.62 * UM, 0.125 * UM, v, c); p.g.restore(); }, { shadow: false, cap: 800, ink: 1 }); }
    const b = bubbleKAt(f); if (b > 0.03) windowed(out.places, B, `beanBub|${fkey(b)}|${f < 424 ? 0 : f}`, faceK([STUDY[0] - 0.33, 2.14, 0.04], C), bbOf([U(-0.42, -0.4), U(0.42, 0.33)], 0), (p) => { const o = U(0, 0); p.g.save(); p.g.translate(o[0], o[1]); p.g.scale(b, b); drawBubble(p, 0.64 * UM, 0.44 * UM); p.g.restore(); }, { shadow: false, cap: 1280, ink: 1 });
  }
  for (const w of ALL) {
    if (!castOn(id, t, w)) continue; const [nx, , d] = ndc(B, headAt(id, t, w)); if (d < 0.05 || Math.abs(nx) > 3) continue;
    if (w === "panda") { const o = actAt("panda", t), s = pandaState(o, f, lt); windowed(out.places, B, `beanPanda|${id}|${fkey({ ...s, br: Math.round(s.br * 1000), o: { ...o, p: 0 } })}|${rim[0]}`, faceK(o.p, C), bbOf(pandaPts(s), 0.05 * UM), (p) => drawPanda(p, s, rim[0]), { shadow: false, cap: 2048 }); continue; }
    const q = w as Folk, s = sitAt(q, id, t, C, lt), K = seatK(q, id, t), key = fkey({ ...s, f: 0, id: 0, pz: 0 });
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.14 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(q, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  const k = SHOTS[id - 1].place === "porch" ? keysAt(f) : null;
  if (k && k.mode === "free") windowed(out.places, B, `beanKeys|${fkey({ ...k, p: 0 })}|${f % 26}`, faceK(k.p, C), bbOf([U(-0.95 * k.s, -0.95 * k.s), U(0.95 * k.s, 0.95 * k.s)], 0), (p) => {
    const o = U(0, 0), L = k.s * UM; p.g.save(); p.g.translate(o[0], o[1]); if (k.glow > 0.02) glow(p, 0, 0, 0.92 * L, "#ffe08a", 0.7 * k.glow); p.g.scale(1 - 0.75 * k.sq, 1 + k.sq); local(p, 0, 0, k.rot, () => { p.g.translate(0, -0.5 * L); drawKeys(p, { L, face: 0, tagA: 0.95 + 0.6 * k.sq, glint: (f % 26) / 26, happy: 0 }); }); p.g.restore();
  }, { shadow: false, cap: 1600 });
  return out;
};
