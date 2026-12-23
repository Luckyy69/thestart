// OWNER: cast. Every ACTOR of "Mint" as window cards (ink outlines), pure functions of (shot id, t): BEAN and MINI in layers (my_body.ts), the penguin, the glass, the mint, the cold sensors, the beetles, the toothpaste box
// (my_things.ts). CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, SIZE, SHOTS, ALL, inShot, FPS, glassAt, mintAt, boxAt, BOXES, BOX_S, BOX_Z, ROOM, beetlesAt, pasteAt, PASTE, foamAt, smooth, BEAT } from "./story";
import { actAt } from "./my_act";
import { camB, unitW, ndc, nearer, Card, visH } from "./my_cam";
import { UM, F, fkey, camOf, lightOf, windowed, local, glow, BB, bbOf } from "./my_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, rimAt } from "./my_body";
import { drawGlass, drawMint, drawPenguin, pengPts, pengState, pengFace, drawBox, drawBeetle, drawPaste } from "./my_things";
import { Pen } from "../bridge/toon";
export type { Who };
/** a card at p turned to the shot camera */
const faceK = (p: V3, C: V3, S = 1): Card => ({ O: p, S, yaw: Math.atan2(C[0] - p[0], C[2] - p[2]), roll: 0 });
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  const C = camOf(id, F(t)).C; if (who === "penguin") { const o = actAt("penguin", t); return unitW(faceK(o.p, C), pengFace(pengState(o, F(t), -2.3))); }
  const s = sitAt(who as Folk, id, t, C); return unitW(seatK(who as Folk, id, t), sqT(s, s.hc));
};
export const headR = (who: Who) => (who === "penguin" ? 0.19 : 0.22) * SIZE[who];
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
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, rim = rimAt(id, f), pl = SHOTS[id - 1].place;
  /** a small actor of height s (m), its foot centre at p: rot about its middle (cy, in its own 0..100 height), squash about the foot; ex = the half width / the top of its box in heights */
  const thing = (key: string, p: V3, s: number, rot: number, sq: number, draw: (p: Pen) => void, ex: [number, number, number] = [0.95, 1.35, 0.35], cap = 1280, halo?: [string, number]) => {
    const bb: BB = bbOf([U(-ex[0] * s, -ex[2] * s), U(ex[0] * s, ex[1] * s)], 0), m = s / 100;
    windowed(out.places, B, `bean${key}|${fkey([s, rot, sq])}`, faceK(p, C), bb, (q) => { const o = U(0, 0); if (halo && halo[1] > 0.02) { const c = U(0, 0.5 * s); glow(q, c[0], c[1], 0.9 * s * UM, halo[0], halo[1]); } q.g.save(); q.g.translate(o[0], o[1]); q.g.scale(m * UM * (1 - 0.75 * sq), m * UM * (1 + sq)); local(q, 0, -46, rot, () => { q.g.translate(0, 46); draw(q); }); q.g.restore(); }, { shadow: false, cap, ink: s < 0.25 ? 0.82 : 1 });
  };
  const gl = glassAt(f); if (gl.on && pl === "isle") thing(`Glass|${fkey({ ...gl, p: 0 })}`, gl.p, gl.s, gl.rot, gl.sq, (p) => drawGlass(p, gl), [1.15, 1.35, 0.45], 1600);
  const mi = mintAt(f); if (mi.on) thing(`Mint|${fkey({ ...mi, p: 0 })}`, mi.p, mi.s, mi.rot, mi.sq, (p) => drawMint(p, mi), [1.0, 1.4, 0.35], 1600);
  if (pl === "room") BOXES.forEach((b, i) => { const s = boxAt(i, f), w = smooth((f - BEAT.on - 6 - 4 * b.r) / 14); thing(`Box${i}|${fkey(s)}|${fkey(w)}`, [ROOM[0] + b.x, b.y + s.hop, BOX_Z], BOX_S * 0.94, s.rot, s.sq, (p) => drawBox(p, i, s, w), [0.72, 1.25, 0.12], 1024); });
  for (const b of beetlesAt(f)) { const k = { ...b, p: 0, hop: 0, sq: 0, rot: 0, s: 0, i: 0, step: Math.round((b.step % 6.2832) * 8) / 8 }; thing(`Bug|${fkey(k)}`, [b.p[0], b.p[1] + b.hop, b.p[2]], b.s, b.rot, b.sq, (p) => drawBeetle(p, { ...b, step: k.step }), [0.95, 1.55, 0.25], b.p[2] < -3 ? 400 : 1024); }
  if (pl === "bath") { const q = pasteAt(f); thing(`Paste|${fkey(q)}`, PASTE, 0.235, q.rot, q.sq, (p) => drawPaste(p, q.turn, q.gl, 0), [0.95, 1.25, 0.2], 1280); } void foamAt; void FPS;
  for (const w of ALL) {
    if (!castOn(id, t, w)) continue; const [nx, , d] = ndc(B, headAt(id, t, w)); if (d < 0.05 || Math.abs(nx) > 3) continue;
    if (w === "penguin") { const o = actAt("penguin", t), s = pengState(o, f, lt); windowed(out.places, B, `beanPeng|${id}|${fkey({ ...s, br: Math.round(s.br * 1000), o: { ...o, p: 0 } })}|${rim[0]}`, faceK(o.p, C), bbOf(pengPts(s), 0.05 * UM), (p) => drawPenguin(p, s, rim[0]), { shadow: false, cap: 2048 }); continue; }
    const q = w as Folk, s = sitAt(q, id, t, C, lt), K = seatK(q, id, t), key = fkey({ ...s, f: 0, id: 0, pz: 0 });
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.14 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(q, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
