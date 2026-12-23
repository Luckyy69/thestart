// OWNER: cast. Every ACTOR of "Crunch" as window cards (ink outlines), pure functions of (shot id, t): the people in layers (cp_body.ts), the hedgehog, the chips, the soft chip, the bag, the descending headphones, the singers (cp_things.ts).
// CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, SIZE, ALL, inShot, viewsAt, SHOTS, chipsAt, bagAt, flopAt, phonesAt, LAB_X, LAB, singerAt, STAGE, placeOf, starAt, cycSin } from "./story";
import { actAt } from "./cp_act";
import { camB, unitW, ndc, nearer, Card, visH } from "./cp_cam";
import { UM, F, fkey, camOf, lightOf, windowed, local, glow, BB, bbOf, HEAD_K, P2 } from "./cp_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, rimAt } from "./cp_body";
import { drawChip, drawBag, drawFlop, drawHog, drawSinger } from "./cp_things";
import { headset, HeadS } from "./cp_head";
import { Pen } from "../bridge/toon";
export type { Who };
/** a card at p turned to the shot camera */
const faceK = (p: V3, C: V3, S = 1): Card => ({ O: p, S, yaw: Math.atan2(C[0] - p[0], C[2] - p[2]), roll: 0 });
/** the hedgehog's height (m) */
export const HOG_H = 0.43;
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  const C = camOf(id, F(t)).C; if (who === "hog") { const o = actAt("hog", t); return unitW(faceK(o.p, C), U(0.02 * o.turn + 0.2 * o.lean, HOG_H * 0.57 * (1 + o.sq) + o.hop)); }
  const s = sitAt(who as Folk, id, t, C); return unitW(seatK(who as Folk, id, t), sqT(s, s.hc));
};
export const headR = (who: Who) => (who === "hog" ? 0.19 : 0.22) * SIZE[who];
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on;
/** a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who) / visH(B, d)) * 2560;
  return d < 0.05 ? [NaN, NaN, NaN] : [(x + 1) * 720, (1 - y) * 1280, r];
};
const U = (x: number, y: number): [number, number] => [300 + x * UM, 975 - y * UM];
const PH = { lt: -2.3, yaw: 0, hy: 0, hl: 0 } as unknown as HeadS;
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, rim = rimAt(id, f), pl = SHOTS[viewsAt(f)[0].id - 1].place;
  /** a small actor of height s (m), its foot centre at p: rot about its middle, squash about the foot; ex = the half width / the top / the bottom of its box in heights */
  const thing = (key: string, p: V3, s: number, rot: number, sq: number, draw: (p: Pen) => void, ex: [number, number, number] = [0.95, 1.35, 0.35], cap = 1280, halo?: [string, number], cy = 48, ink = 1) => {
    const bb: BB = bbOf([U(-ex[0] * s, -ex[2] * s), U(ex[0] * s, ex[1] * s)], 0), m = s / 100;
    windowed(out.places, B, `bean${key}|${fkey([s, rot, sq])}`, faceK(p, C), bb, (q) => { const o = U(0, 0); if (halo && halo[1] > 0.02) { const c = U(0, 0.5 * s); glow(q, c[0], c[1], 0.95 * s * UM, halo[0], halo[1]); } q.g.save(); q.g.translate(o[0], o[1]); q.g.scale(m * UM * (1 - 0.75 * sq), m * UM * (1 + sq)); local(q, 0, -cy, rot, () => { q.g.translate(0, cy); draw(q); }); q.g.restore(); }, { shadow: false, cap, ink });
  };
  for (const c of chipsAt(f)) thing(`Chip|${fkey({ ...c, p: 0, key: 0 })}`, c.p, c.s, c.rot, c.sq, (p) => drawChip(p, c), [0.95, 1.5, 0.4], 1600, c.gold > 0.75 && pl === "lab" ? ["#ffe060", 0.55 * (c.gold - 0.75) * 4 * Math.min(1, 0.5 + 0.5 * starAt(f))] : undefined);
  const bg = bagAt(f); if (bg.on && pl === "opera") thing(`Bag`, bg.p, bg.s, bg.rot, bg.sq, drawBag, [0.8, 1.3, 0.1], 1024);
  const fl = flopAt(f); if (fl.on) thing(`Flop|${fkey({ ...fl, p: 0 })}`, fl.p, fl.w, fl.rot, fl.sq, (p) => drawFlop(p, fl), [0.75, 0.6, 0.75], 1600, undefined, 0);
  if (id === 4) for (const i of [0, 1]) { const y = phonesAt(i, f); if (y <= 0 || y > 3) continue; thing(`Phones`, [LAB[0] + LAB_X[i] - 0.004 + 0.36 * y, 1.28 + y, 0.02], 0.44 * (i ? 1 : 0.98), 0.05 * Math.sin(f * 0.4 + i), 0, (p) => local(p, 0, 0, 0, () => headset(p, PH), HEAD_K / (0.0044 * UM)), [1.1, 1.1, 0.7], 1024, undefined, 0); }
  if (pl === "opera") for (const i of [0, 1]) { const s = singerAt(i, f), X = STAGE.x0 + (STAGE.x1 - STAGE.x0) * (i ? 0.76 : 0.36), k = { eye: s.eye, o: Math.round(s.o * 5) / 5, hat: Math.round(s.hat * 40) / 40, look: s.look, rot: Math.round(s.rot * 50) / 50 }; thing(`Sing${i}|${fkey(k)}`, [X, STAGE.y0 + 0.05 + s.hop, STAGE.z - 1.0 - 0.3 * i], 1.5, 0, Math.round(s.sq * 50) / 50, (p) => drawSinger(p, i, k), [0.62, 1.7, 0.05], 1024); }
  for (const w of ALL) {
    if (!castOn(id, t, w) || !placeOf(w, f)) continue; const [nx, , d] = ndc(B, headAt(id, t, w)); if (d < 0.05 || Math.abs(nx) > 3) continue;
    if (w === "hog") { const o = actAt("hog", t), k = { ...o, p: 0, hop: 0, sq: 0 }; thing(`Hog|${id}|${fkey(k)}|${rim[0]}|${Math.round(cycSin(f, 1, 0.3) * 20)}`, [o.p[0], o.p[1] + o.hop, o.p[2]], HOG_H, 0, o.sq, (p) => drawHog(p, { o, f }, rim[0]), [0.95, 1.55, 0.12], 2048); continue; }
    const q = w as Folk, s = sitAt(q, id, t, C, lt), K = seatK(q, id, t), key = fkey({ ...s, f: 0, id: 0, pz: 0 });
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.14 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(q, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  void ([] as P2[]); return out;
};
