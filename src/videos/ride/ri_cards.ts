// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: THE SOFA, THE COW, THE SPEED CAMERA (+ the speeding photo), EARTH and the other PLANETS, AIR and OCEAN, the flying hair, the garland, the boards.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, RI_PAL, PL, TY, HEAD_Y, BEAT, Sofa, Cow, SpeedCam, Planet, Pal, Rug, EARTH, MILE, sofaAt, cowAt, speedCamAt, earthAt, planetsAt, palsAt, rugsAt, laurelAt, mileX, plaqueAt, shotAt, hash2, smooth, clamp01, at, poseAt } from "./story";
import { P2, UM, rrect, thru, rgba, WHITE, inkScaled, lightOf, camOf, F, HEAD_K, B_A } from "./ri_kit";
import { CamB, ndc, visH } from "./ri_cam";
import { mixH } from "./ri_skit";
import { beanHair, HeadS } from "./ri_head";
import { SPEC } from "./ri_folk";
import { sitState, drawFigure, FLAT } from "./ri_body";
import { still } from "./ri_act";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241232";
/** a point of the subject plane pushed back to depth z along the lens ray: [where, how much bigger things have to be there] */
const far = (B: CamB, P: V3, z: number): [V3, number] => { const r = (B.C[2] - z) / (B.C[2] - P[2]); return [[B.C[0] + (P[0] - B.C[0]) * r, B.C[1] + (P[1] - B.C[1]) * r, B.C[2] + (P[2] - B.C[2]) * r], r]; };
/** the clean card of one thing: bb = [x0, y0, x1, y1] (units from the anchor, y up); S = metres per unit; yaw0 = fixed (a door in its wall) */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, S: number, draw: (p: Pen) => void, inkK = 1, yaw0?: number) => {
  const [, , d] = ndc(B, A); if (d < 0.05) return; const w = (bb[2] - bb[0]) * S, h = (bb[3] - bb[1]) * S, ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = (kk * S) / UM, ink = Math.round(inkK * Math.max(0.24, Math.min(2.2, Math.pow(2.2 / ((ppm * S) / UM), 0.6))) * 20) / 20;
  const cx = ((bb[0] + bb[2]) / 2) * S, cy = ((bb[1] + bb[3]) / 2) * S, yaw = yaw0 ?? Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${rk(bb[0], 500)},${rk(bb[1], 500)}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, yaw, roll, p: new THREE.Vector3(A[0] + Math.cos(yaw) * lx, A[1] + ly, A[2] - Math.sin(yaw) * lx), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate((-cx / S) * UM, (cy / S) * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
};
const R = (x0: number, y0: number, x1: number, y1: number, r: number, n = 8): P2[] => rrect(M(x0), -M(y1), M(x1), -M(y0), M(r), n);   // (y up)
const Z = (q: [number, number][]): P2[] => q.map(([x, y]) => [M(x), -M(y)]);
const box = (p: Pen, q: P2[], a: string, b: string, lt: number, w: number, ink = I) => { p.shadedFill(q, a, b, lt, M(w), 0.32); if (ink) p.poly(q, null, ink); };
const rim = (p: Pen, Q: P2[], lt: number, col: string) => p.clip(Q, () => { const g = p.g, bx = Math.cos(lt) * 10, by = Math.sin(lt) * 9; g.beginPath(); for (const [ox, oy] of [[0, 0], [-bx, -by]]) { Q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = col; g.fill("evenodd"); });
const FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
/** fat display letters: size = metres of the font, centred on (x, y up), at most maxW wide */
const txt = (p: Pen, s: string, x: number, y: number, size: number, fill: string, maxW: number) => { const g = p.g; g.save(); g.font = `900 ${M(size)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = fill; g.fillText(s, M(x), -M(y) + M(size) * 0.364, M(maxW)); g.restore(); };
/** a big eye: round-square white, a big pupil with two lights, a lid of its own colour; happy = a calm closed arc */
const eye = (p: Pen, x: number, y: number, rx: number, ry: number, look: [number, number], lid: number, lidC: string, ink: number, pk: number, happy: number, line = INK) => {
  if (lid > 0.88 || happy > 0.5) { const s = happy > 0.5 ? -1 : 1; p.stroke(thru([x - rx * 0.95, y + ry * 0.12], [x, y + s * ry * 0.5 + ry * 0.12], [x + rx * 0.95, y + ry * 0.12], 14), ink * 2, line); return; }
  const E = rrect(x - rx, y - ry, x + rx, y + ry, Math.min(rx, ry) * 0.8, 10); p.poly(E, WHITE, ink);
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, RI_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? RI_PAL.oMouth : col, 0);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017) * Math.sin(u * 6)]); } st(q); }
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else if (m === "bliss") st(thru([mx - M(0.075 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.075 * k), my - M(0.012)], 16));
  else st(thru([mx - M(0.1 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012)], 16));
};
const poly = (p: Pen, q: [number, number][], c: string | null, ink = I) => p.poly(Z(q), c, ink);
const rct = (p: Pen, x0: number, y0: number, x1: number, y1: number, c: string | null, ink = I, r = 0.001) => p.poly(R(x0, y0, x1, y1, r), c, ink);

const slab = (p: Pen, x0: number, y0: number, x1: number, y1: number, r: number, a: string, b: string, lt: number, ink = I) => { const q = R(x0, y0, x1, y1, r, 6); box(p, q, a, b, lt, Math.max(x1 - x0, y1 - y0), ink); return q; };
// ---------------------------------------------------------------- GOGGLES (one broad flat frame, two square panes): the cow, AIR, OCEAN and the SOFA wear the same pair
const goggles = (p: Pen, y: number, w: number, h: number, o: { look: [number, number]; lid: number; brow?: number }, rimC: string, lidC: string, k = 1) => {
  const g = p.g; rct(p, -w - 0.012 * k, y - h, w + 0.012 * k, y + h, rimC, I, 0.05 * k); p.clip(R(-w - 0.012 * k, y - h, w + 0.012 * k, y + h, 0.05 * k), () => { rct(p, -w, y + h - 0.028 * k, w, y + h - 0.012 * k, rgba("#fff6cc", 0.8), 0); rct(p, -w - 0.1, y - h - 0.01, w + 0.1, y - h + 0.02 * k, rgba("#a8481c", 0.4), 0); });
  for (const sd of [-1, 1]) { const x0 = sd * w * 0.5 - w * 0.4, x1 = sd * w * 0.5 + w * 0.4, y0 = y - h * 0.74, y1 = y + h * 0.74, Q = R(x0, y0, x1, y1, 0.035 * k, 6); p.poly(Q, "#fbffff", 0);
    p.clip(Q, () => { const cx = M((x0 + x1) / 2), cy = -M(y), rx = M((x1 - x0) / 2), ry = M(h * 0.74), q = ry * 0.62, px = cx + o.look[0] * (rx - q) * 0.86, py = cy + o.look[1] * (ry - q) * 0.9 + ry * 0.1; rct(p, x0, y0, x1, y1, rgba("#bfeef4", 0.55), 0); p.dot(px, py, q, RI_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.34, q * 0.34, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.16, rgba(WHITE, 0.9));
      if (o.lid > 0.03) { const yl = -M(y1) + 2 * ry * Math.min(1, o.lid) * 1.0; p.poly([[M(x0) - 20, -M(y1) - 20], [M(x1) + 20, -M(y1) - 20], [M(x1) + 20, yl], [M(x0) - 20, yl]], lidC, I * 0.9); }
      g.globalAlpha = 0.5; p.poly([[M(x0 + 0.1 * (x1 - x0)), -M(y0)], [M(x0 + 0.3 * (x1 - x0)), -M(y0)], [M(x0 + 0.62 * (x1 - x0)), -M(y1)], [M(x0 + 0.42 * (x1 - x0)), -M(y1)]], rgba(WHITE, 0.55), 0); g.globalAlpha = 1; }); p.poly(Q, null, I); }
  rct(p, -w * 0.075, y - h * 0.3, w * 0.075, y + h * 0.3, rimC, I * 0.8, 0.01);
};
// ---------------------------------------------------------------- THE SOFA (the floor under its middle = 0): 1.62 broad; square arms, one broad flat back with one clean edge, two square seat cushions
export const SOFA_W = 0.82;
const drawSofa = (p: Pen, o: Sofa, lt: number) => {
  const S = RI_PAL.sofa, D = RI_PAL.sofaDk, H = RI_PAL.sofaHi, w = SOFA_W, y1 = TY; for (const sd of [-1, 1]) slab(p, sd * 0.6 - 0.09, -0.2, sd * 0.6 + 0.09, -0.1, 0.006, "#5a3422", "#3a1e1c", lt);
  slab(p, -w, 0.0, w, y1, 0.014, S, D, lt); p.clip(R(-w, 0.0, w, y1, 0.014), () => { rct(p, -w, y1 - 0.024, w, y1, H, 0); rct(p, -w, y1 - 0.036, w, y1 - 0.024, D, 0); rct(p, -w, y1 - 0.2, w, y1 - 0.186, rgba(D, 0.8), 0); rct(p, -w, y1 - 0.186, w, y1 - 0.18, rgba(H, 0.7), 0); });
  for (const sd of [-1, 0, 1]) for (const yy of [0.32]) rct(p, sd * 0.42 - 0.016, yy - 0.012, sd * 0.42 + 0.016, yy + 0.012, "#ffb52e", 4, 0.004);
  // the seat: two broad square cushions with a lit top, piped in marigold
  for (const [a, b, c, d] of [[-0.68, 0.0, "#12909c", "#0a5870"], [0.0, 0.68, "#ffb52e", "#e07a28"]] as [number, number, string, string][]) { poly(p, [[a + 0.03, 0.2], [b - 0.03, 0.2], [b, 0.13], [a, 0.13]], mixH(c, "#ffffff", 0.28)); slab(p, a, 0.0, b, 0.135, 0.012, c, d, lt); rct(p, a + 0.02, 0.104, b - 0.02, 0.112, rgba(WHITE, 0.45), 0); const n = 3; for (let i = 0; i < n; i++) rct(p, a + (i + 0.5) * ((b - a) / n) - 0.05, 0.035, a + (i + 0.5) * ((b - a) / n) + 0.05, 0.075, rgba(d, 0.6), 0, 0.004); }
  slab(p, -0.7, -0.13, 0.7, 0.0, 0.006, S, D, lt); for (let i = -3; i <= 3; i++) rct(p, i * 0.2 - 0.075, -0.1, i * 0.2 + 0.075, -0.035, i % 2 ? "#ff9a5c" : "#8a1c58", 4, 0.004);
  for (const sd of [-1, 1]) { slab(p, sd < 0 ? -w : 0.66, -0.13, sd < 0 ? -0.66 : w, 0.33, 0.012, mixH(S, "#ffffff", 0.1), D, lt); rct(p, sd < 0 ? -w : 0.66, 0.29, sd < 0 ? -0.66 : w, 0.33, H, I, 0.004); rct(p, sd * 0.74 - 0.045, -0.06, sd * 0.74 + 0.045, 0.22, rgba(D, 0.55), 0, 0.006); }
  if (o.face > 0.02) { const g = p.g, k = o.face; g.save(); g.translate(0, -M(0.415)); g.scale(k, k); g.translate(0, M(0.415)); goggles(p, 0.415, 0.36, 0.12, o, "#ffb52e", "#d8305e", 1.1); g.restore(); if (k > 0.6) p.stroke(thru([-M(0.12), -M(0.256)], [0, -M(0.238)], [M(0.12), -M(0.256)], 12), 13, INK); }
};
// ---------------------------------------------------------------- THE COW (the middle at the height of the sofa edge = 0): broad, low, boxy; seen from the front, head and shoulders only
const FR0 = "#7a3f8c", FR1 = "#4a2468";
export const drawFringe = (p: Pen, lt: number, wave = 0, ph = 0, blow = 0, wind = 1, fl = 0) => { const n = 4, W0 = 0.36, x0 = -W0 / 2, y0 = 0.665, wv = (x: number) => wave * 0.028 * Math.sin(x * 16 - ph), Q: [number, number][] = []; const lift = (i: number) => blow * (0.045 + 0.012 * Math.sin(fl + i)); for (let i = 0; i <= 12; i++) { const x = x0 + (W0 * i) / 12; Q.push([x + wind * blow * 0.03, 0.765 + wv(x)]); } for (let i = n - 1; i >= 0; i--) { const a = x0 + (W0 * i) / n, b = a + W0 / n, y = y0 - [0.012, -0.008, 0.016, 0][i] + lift(i); Q.push([b + wind * blow * 0.05, y + wv(b)], [a + wind * blow * 0.05, y + wv(a)]); }
  box(p, Z(Q), FR0, FR1, lt, 0.4); p.clip(Z(Q), () => { for (let i = 0; i < n; i++) { const x = x0 + (W0 * i) / n; poly(p, [[x + 0.02, 0.7 + wv(x)], [x + 0.036, 0.7 + wv(x)], [x + 0.036, 0.75 + wv(x)], [x + 0.02, 0.75 + wv(x)]], rgba("#c890e0", 0.8), 0); if (i) p.stroke([[M(x + wind * blow * 0.05), -M(y0 + lift(i) - 0.01 + wv(x))], [M(x), -M(0.725 + wv(x))]], 4, INK); } }); poly(p, Q, null); };
export const drawCow = (p: Pen, o: Cow, lt: number) => {
  const A = "#fff2dc", B = "#e8b89c", g = p.g, N = "#6a3a80";
  // shoulders: one broad low block; two flat square patches
  const Sh = R(-0.275, -0.2, 0.275, 0.3, 0.07, 6); box(p, Sh, A, B, lt, 0.6); p.clip(Sh, () => { poly(p, [[-0.3, 0.1], [-0.16, 0.12], [-0.14, 0.0], [-0.3, -0.02]], N, 5); poly(p, [[0.12, 0.2], [0.3, 0.22], [0.3, 0.06], [0.14, 0.05]], N, 5); }); p.poly(Sh, null, I);
  for (const sd of [-1, 1]) { g.save(); g.translate(M(sd * 0.185), -M(0.6)); g.rotate(-sd * 0.16 * o.ear - sd * 0.06); const x = (v: number) => sd * v; poly(p, [[x(-0.02), -0.05], [x(0.105), -0.06], [x(0.105), 0.045], [x(-0.02), 0.05]], sd < 0 ? N : A); poly(p, [[x(0.02), -0.028], [x(0.085), -0.034], [x(0.085), 0.02], [x(0.02), 0.024]], "#ff9a9a", 0); g.restore(); }
  const H = R(-0.21, 0.25, 0.21, 0.735, 0.055, 6); box(p, H, A, B, lt, 0.5); rim(p, H, lt, "rgba(255,244,205,0.8)"); p.clip(H, () => { poly(p, [[-0.22, 0.75], [-0.06, 0.75], [-0.085, 0.5], [-0.22, 0.46]], N, 5); rct(p, -0.22, 0.505, 0.22, 0.56, "#d8305e", 5); }); p.poly(H, null, I);
  const m = R(-0.24, 0.185, 0.24, 0.39, 0.05, 6); box(p, m, "#f4b8c0", "#c87898", lt, 0.5); for (const sd of [-1, 1]) rct(p, sd * 0.135 - 0.02, 0.325, sd * 0.135 + 0.02, 0.347, "#9a4a5c", 0, 0.008); rct(p, -0.17, 0.378, 0.1, 0.386, rgba(WHITE, 0.7), 0, 0.002);
  if (o.mouth === "smug") { p.stroke(thru([-M(0.09), -M(0.232)], [M(0.02), -M(0.22)], [M(0.105), -M(0.258)], 12), 11, INK); p.stroke([[M(0.095), -M(0.272)], [M(0.118), -M(0.25)]], 9, INK); } else if (o.mouth === "purse") p.stroke([[-M(0.04), -M(0.235)], [M(0.04), -M(0.24)]], 12, INK); else p.stroke([[-M(0.095), -M(0.238)], [M(0.095), -M(0.238)]], 11, INK);
  goggles(p, 0.53, 0.2, 0.092, o, "#ffb52e", "#d8a8c0"); if (o.fringe) drawFringe(p, lt, 0, 0, o.blow, o.wind, o.fl); if (o.brow > 0.5) for (const sd of [-1, 1]) p.stroke([[M(sd * 0.1 - 0.05), -M(0.655)], [M(sd * 0.1 + 0.05), -M(0.655)]], 11, INK);
};
// ---------------------------------------------------------------- THE SPEED CAMERA: a square buoy with two square lamp eyes, a flat traffic board under it (the middle of the board = 0)
const PHOTO: { d?: (p: Pen) => void } = {};
/** the speeding photo: BEAN's terrible face, the cow perfectly posed */
const photoIn = (p: Pen, lt: number) => { const g = p.g; rct(p, -0.5, -0.2, 0.5, 0.2, "#1c7a90", 0); rct(p, -0.5, -0.2, 0.5, -0.03, "#0f5670", 0); for (let i = 0; i < 6; i++) rct(p, -0.5 + i * 0.17, 0.06, -0.415 + i * 0.17, 0.09, i % 2 ? "#ffb52e" : "#d8305e", 0);
  const o = still({ ...poseAt("bean", 0), p: [0, 0, 0], lidL: 0.62, lidR: 0, look: [-0.9, -0.9], eyeK: 1.15, pupil: 0.72, mouth: "wobble", mk: 1.6, brow: 12, bL: -14, worry: 0, tilt: -0.26, cheek: 0.55, blush: 1.7, turn: -0.12, happy: 0, blow: 1.2, wind: 1, wide: 0.95, cross: 0, lean: 0.03, hop: 0, sq: 0, pitch: 0.1 } as never), s = sitState("bean", 1, 3, o as never, FLAT, lt, "#ffc45a");
  g.save(); g.translate(-M(0.23), 0); g.scale(0.62, 0.62); g.translate(-300, -975 + M(1.28)); drawFigure(p, s); g.restore();
  g.save(); g.translate(M(0.25), M(0.262)); g.scale(0.58, 0.58); drawCow(p, { p: [0, 0, 0], s: 1, sq: 0, hop: 0, roll: 0, look: [0, 0], lid: 0.3, brow: 0, mouth: "smug", ear: 0.2, fringe: 1, blow: 0, wind: 1, fl: 0 }, lt); g.restore(); };
const drawSpeed = (p: Pen, o: SpeedCam, lt: number) => {
  void PHOTO; const k = clamp01(o.photo), h = 0.125 + 0.075 * o.photo, w = 0.49 + 0.02 * o.photo, y = h + 0.045; for (const sd of [-1, 1]) rct(p, sd * 0.16 - 0.03, h - 0.01, sd * 0.16 + 0.03, y + 0.03, "#5a2468");
  slab(p, -0.29, y, 0.29, y + 0.155, 0.014, "#d8305e", "#8a1c50", lt); for (const sd of [-1, 1]) rct(p, sd * 0.255 - 0.034, y, sd * 0.255 + 0.034, y + 0.155, "#fff2dc", I, 0.012); rct(p, -0.2, y + 0.015, 0.2, y + 0.14, "#2a1650", 5, 0.02);
  for (const sd of [-1, 1]) eye(p, M(sd * 0.1), -M(y + 0.077), M(0.082), M(0.056), o.look, o.lid, "#ff8a5c", 6, 0.78, 0, INK); const by = y + 0.165 + 0.014 * o.brow; for (const sd of [-1, 1]) poly(p, [[sd * 0.1 - 0.075, by], [sd * 0.1 + 0.075, by], [sd * 0.1 + 0.075, by + 0.024], [sd * 0.1 - 0.075, by + 0.024]], "#ffd23a", 5);
  rct(p, -w - 0.012, -h - 0.012, w + 0.012, h + 0.012, "#ffb52e", I + 1, 0.016); rct(p, -w, -h, w, h, "#241450", 5, 0.008);
  if (k < 0.3) { rct(p, -w + 0.02, h - 0.03, w - 0.02, h - 0.022, rgba(WHITE, 0.25), 0); for (const sd of [-1, 1]) for (const v of [-1, 1]) rct(p, sd * (w - 0.04) - 0.018, v * (h - 0.036) - 0.014, sd * (w - 0.04) + 0.018, v * (h - 0.036) + 0.014, mixH("#a84a3a", "#ffe45a", o.lamp), 4, 0.004); txt(p, o.text, 0, 0, 0.152, "#ffe45a", 0.86); }
  else { const g = p.g, q = R(-w + 0.012, -h + 0.012, w - 0.012, h - 0.012, 0.004); p.clip(q, () => photoIn(p, lt)); p.poly(q, null, 6); void g; }
};
// ---------------------------------------------------------------- EARTH (foot middle = 0; 1 broad): a broad blue-and-green racer, a flat marigold helmet with a square number 3, a lawn with a tiny house on top
const drawEarth = (p: Pen, o: Planet, lt: number) => {
  const g = p.g, Q = R(-0.5, 0.0, 0.5, 0.86, 0.3, 14); p.shadedFill(Q, "#2f9ae0", "#2a4cb0", lt, M(1.0), 0.3);
  p.clip(Q, () => { for (const y of [0.1, 0.2, 0.43]) rct(p, -0.5, y, 0.5, y + 0.02, rgba("#8adcf4", 0.35), 0); for (const [q, c] of [[[[-0.52, 0.5], [-0.33, 0.52], [-0.29, 0.36], [-0.4, 0.33], [-0.42, 0.2], [-0.52, 0.18]], "#4cc058"], [[[0.32, 0.5], [0.52, 0.52], [0.52, 0.16], [0.41, 0.14], [0.38, 0.27], [0.28, 0.33]], "#4cc058"], [[[-0.22, 0.12], [0.04, 0.13], [0.1, 0.05], [0.02, -0.02], [-0.24, -0.02], [-0.28, 0.05]], "#7ad05a"]] as [[number, number][], string][]) { poly(p, q, c, 6); poly(p, q.map(([x, y]): [number, number] => [x * 0.9 + (x < 0 ? -0.03 : 0.03), y * 0.92 + 0.045]), rgba("#c8f07a", 0.5), 0); } }); rim(p, Q, lt, "rgba(255,240,200,0.9)"); p.poly(Q, null, I);
  // the face: two wide angry-calm eyes, a grim straight mouth
  for (const sd of [-1, 1]) { rct(p, sd * 0.3 - 0.05, 0.255, sd * 0.3 + 0.05, 0.29, rgba("#ff7a9a", 0.65), 0, 0.012); eye(p, M(sd * 0.155), -M(0.405), M(0.118), M(0.1), o.look, o.lid, "#2a74c8", 6, 0.62, o.happy, INK); const b = o.brow; if (!o.happy) poly(p, [[sd * 0.06, 0.505 + 0.05 * b], [sd * 0.275, 0.535 - 0.01 * b], [sd * 0.275, 0.565 - 0.01 * b], [sd * 0.06, 0.54 + 0.05 * b]], "#16306e", 0); }
  mouthL(p, o.mouth, 0, -M(0.2), 1.05, INK, 14);
  // the helmet: one broad flat shell, a raspberry stripe, square ear plates with a strap
  const K = R(-0.525, 0.565, 0.525, 0.9, 0.1, 8); box(p, K, "#ffbe3c", "#e07a28", lt, 1.0); p.clip(K, () => { rct(p, -0.6, 0.565, 0.6, 0.605, "#8a1c50", 0); rct(p, -0.6, 0.68, 0.6, 0.79, "#d8305e", 5); rct(p, -0.45, 0.855, 0.3, 0.872, rgba(WHITE, 0.6), 0, 0.004); }); p.poly(K, null, I); for (const sd of [-1, 1]) { rct(p, sd * 0.475 - 0.055, 0.36, sd * 0.475 + 0.055, 0.6, "#ffbe3c", I, 0.012); rct(p, sd * 0.475 - 0.025, 0.42, sd * 0.475 + 0.025, 0.52, "#d8305e", 5, 0.006); }
  rct(p, -0.13, 0.605, 0.13, 0.865, "#fff6e0", I, 0.02); g.save(); txt(p, "3", 0, 0.735, 0.25, "#241450", 0.2); g.restore();
};
/** the lawn on the helmet with the house (the same units as EARTH): the room is open to the front, its back wall lies on the lawn */
const drawLawn = (p: Pen, lt: number) => {
  const q = R(-0.4, 0.885, 0.4, 0.948, 0.012, 5); box(p, q, "#7ad05a", "#2c8a58", lt, 0.8, 5); rct(p, -0.38, 0.935, 0.38, 0.943, rgba("#e8ff9a", 0.8), 0); for (let i = -4; i <= 4; i++) rct(p, i * 0.085 - 0.03, 0.9, i * 0.085 + 0.03, 0.916, rgba("#1c6a50", 0.5), 0);
  const x = -0.17; slab(p, x - 0.13, 0.945, x + 0.13, 1.06, 0.004, "#fff0d0", "#f0b088", lt, 5); rct(p, x - 0.03, 0.945, x + 0.09, 1.035, "#1c98a0", 4); rct(p, x - 0.03, 0.945, x + 0.09, 0.952, "#8a4a3a", 3); rct(p, x + 0.0, 0.985, x + 0.03, 1.015, "#ffd98a", 3); rct(p, x - 0.11, 0.985, x - 0.055, 1.03, "#ffd98a", 4); poly(p, [[x - 0.155, 1.058], [x + 0.155, 1.058], [x + 0.115, 1.115], [x - 0.115, 1.115]], "#d8305e", 5); rct(p, x + 0.05, 1.09, x + 0.09, 1.14, "#ffb52e", 4);
  for (const [a, w, h] of [[0.29, 0.055, 0.045], [0.355, 0.03, 0.03]]) rct(p, a - w, 0.945, a + w, 0.945 + h, "#2c9a68", 4.5, 0.006);
};
// ---------------------------------------------------------------- THE PLANETS (foot middle = 0; 1 broad): broad flat discs with a cap; few and large
const PLN: { a: string; b: string; band: [string, string]; lid: string; cap: string; cap2: string }[] = [
  { a: "#a884f0", b: "#5c3cb4", band: ["#d0b4ff", "#8258d0"], lid: "#8a64d8", cap: "#ffb52e", cap2: "#d8305e" }, { a: "#ff9a5c", b: "#cc4a50", band: ["#ffd08a", "#ea6a4c"], lid: "#ec7a4c", cap: "#12909c", cap2: "#fff2dc" },
  { a: "#4cd0c0", b: "#1c7a94", band: ["#a8f4dc", "#2ca4ac"], lid: "#2ca8a8", cap: "#d8305e", cap2: "#ffd23a" }, { a: "#ff86a8", b: "#b83a80", band: ["#ffc0d0", "#e0588c"], lid: "#e4648c", cap: "#5c3cb4", cap2: "#ffb52e" }];
export const drawPlanet = (p: Pen, o: Planet, lt: number) => {
  const c = PLN[o.kind % 4], Q = R(-0.5, 0, 0.5, 0.8, 0.34, 14); p.shadedFill(Q, c.a, c.b, lt, M(1.0), 0.3); p.clip(Q, () => { [[0.07, 0.09, 1], [0.2, 0.05, 0], [0.53, 0.05, 1], [0.6, 0.07, 0]].forEach(([y, h, i]) => poly(p, [[-0.52, y], [0.52, y + 0.02], [0.52, y + h + 0.02], [-0.52, y + h]], rgba(c.band[i], 0.75), 0)); }); rim(p, Q, lt, "rgba(255,240,200,0.9)"); p.poly(Q, null, I);
  for (const sd of [-1, 1]) { rct(p, sd * 0.31 - 0.05, 0.245, sd * 0.31 + 0.05, 0.28, rgba("#ff5a7a", 0.5), 0, 0.012); eye(p, M(sd * 0.155), -M(0.395), M(0.115), M(0.105), o.look, o.lid, c.lid, 6, 0.6, o.happy, INK); if (!o.happy) p.stroke([[M(sd * 0.155 - 0.06), -M(0.53 + 0.03 * o.brow)], [M(sd * 0.155 + 0.06), -M(0.53 + 0.03 * o.brow)]], 14, INK); }
  mouthL(p, o.mouth, 0, -M(0.19), 0.95, INK, 13);
  // a broad flat cap: a square crown, a straight peak
  slab(p, -0.3, 0.7, 0.3, 0.87, 0.02, c.cap, mixH(c.cap, "#2a1050", 0.35), lt); rct(p, -0.3, 0.735, 0.3, 0.785, c.cap2, 5); rct(p, -0.38, 0.675, 0.38, 0.735, c.cap, I, 0.012);
};
// ---------------------------------------------------------------- AIR and OCEAN (middle = 0; 1 broad): square-ended layers, the same goggles
const wavy = (x0: number, x1: number, y0: number, y1: number, a: number, w: number, ph: number, n = 26): [number, number][] => { const q: [number, number][] = []; for (let i = 0; i <= n; i++) { const u = i / n; q.push([x0 + (x1 - x0) * u, y1 + a * Math.sin(u * w + ph)]); } for (let i = n; i >= 0; i--) { const u = i / n; q.push([x0 + (x1 - x0) * u, y0 + a * 0.6 * Math.sin(u * w + ph + 0.8)]); } return q; };
const drawAir = (p: Pen, o: Pal, lt: number) => { const f = o.ph * 0.22; ([[-0.3, 0.42, 0.2, 0.34, "#ffffff", "#c8dcff", 0], [-0.52, 0.4, -0.33, -0.17, "#cfe0ff", "#8fa8ea", 2], [-0.4, 0.54, -0.2, 0.0, "#e8f2ff", "#a8c0f4", 3], [-0.47, 0.46, -0.13, 0.22, "#fdffff", "#c0d4fa", 1]] as [number, number, number, number, string, string, number][]).forEach(([x0, x1, y0, y1, a, b, k]) => { const d = 0.03 * Math.sin(f + k * 1.7), q = wavy(x0 + d, x1 + d, y0, y1, 0.026, 12, f + k * 1.3); box(p, Z(q), a, b, lt, 0.9); p.clip(Z(q), () => { poly(p, wavy(x0 + d + 0.05, x1 + d - 0.14, y1 - 0.055, y1 - 0.03, 0.024, 10, f + k * 1.3), rgba(WHITE, 0.95), 0); }); });
  for (const sd of [-1, 1]) rct(p, sd * 0.38 - 0.045, -0.095, sd * 0.38 + 0.045, -0.06, rgba("#ff7a9a", 0.7), 0, 0.012); goggles(p, 0.055, 0.31, 0.12, o, "#ffb52e", "#8fb0f4"); mouthL(p, o.mouth, 0, -M(-0.1), 0.72, INK, 11); };
const drawSea = (p: Pen, o: Pal, lt: number) => { const f = o.ph * 0.22, top = (u: number) => 0.24 + 0.055 * Math.sin(u * 8.5 + f), B = (y1: (u: number) => number): [number, number][] => { const q: [number, number][] = []; for (let i = 0; i <= 26; i++) { const u = i / 26; q.push([-0.46 + 0.9 * u, y1(u)]); } q.push([0.53, -0.36], [-0.53, -0.36]); return q; }, Q = Z(B(top)); box(p, Q, "#2cc4cc", "#1450a0", lt, 1.0);
  p.clip(Q, () => { ([[-0.32, "#1a78bc", 0.07], [-0.2, "#62e0dc", 0.03], [0.155, "#8af0e4", 0.03]] as [number, string, number][]).forEach(([y, c, h], i) => poly(p, wavy(-0.6, 0.6, y, y + h, 0.022, 10, f * 1.3 + i), rgba(c, 0.85), 0)); }); p.poly(Q, null, I);
  // the crest: one flat sheet of foam that follows the swell and leans over the front, square drips under it
  for (let i = 0; i < 4; i++) { const u = 0.12 + i * 0.25, x = -0.46 + 0.9 * u; rct(p, x - 0.06, top(u) - 0.075, x + 0.06, top(u) + 0.02, "#f4ffff", 5, 0.012); } const c: [number, number][] = []; for (let i = 0; i <= 26; i++) { const u = i / 26; c.push([-0.55 + 1.02 * u, top(u) + 0.085]); } for (let i = 26; i >= 0; i--) { const u = i / 26; c.push([-0.55 + 1.02 * u + 0.03, top(u) - 0.025]); } box(p, Z(c), "#ffffff", "#c0e8f8", lt, 0.9);
  for (const sd of [-1, 1]) rct(p, sd * 0.37 - 0.045, -0.14, sd * 0.37 + 0.045, -0.105, rgba("#ff7a9a", 0.75), 0, 0.012); goggles(p, 0.01, 0.31, 0.12, o, "#ffb52e", "#1c98b8"); mouthL(p, o.mouth, 0, -M(-0.145), 0.72, INK, 11); };
// ---------------------------------------------------------------- the garland, the boards, the flying hair
/** a broad flat garland along the top edge: square leaves with straight ends, two short square ends hanging at the sides */
const drawLaurel = (p: Pen, lt: number) => { const G = ["#3cb060", "#7ad05a", "#2c9458"]; void lt; const leaf = (x: number, y: number, r: number, c: string) => { const g = p.g; g.save(); g.translate(M(x), -M(y)); g.rotate(r); poly(p, [[-0.05, -0.024], [0.05, -0.024], [0.05, 0.024], [-0.05, 0.024]], c, 5); rct(p, -0.04, -0.004, 0.04, 0.004, rgba("#e8ffb0", 0.7), 0); g.restore(); };
  for (const sd of [-1, 1]) for (let j = 1; j >= 0; j--) { leaf(sd * 0.625, -0.06 - j * 0.05, sd * 0.5, G[(j + 1) % 3]); leaf(sd * 0.685, -0.055 - j * 0.05, -sd * 0.5, G[j % 3]); } rct(p, -0.69, -0.02, 0.69, 0.012, "#1c6a48", 5); for (let i = -8; i <= 8; i++) { leaf(i * 0.08, 0.012, 0.42, G[(i + 9) % 3]); leaf(i * 0.08 + 0.04, -0.024, -0.42, G[(i + 10) % 3]); } };
const drawBoard = (p: Pen, s: string, w: number, h: number, size: number, a: string, b: string, col: string, lt: number, straps = 0) => { for (const sd of [-1, 1]) if (straps) rct(p, sd * w * 0.62 - 0.02, h, sd * w * 0.62 + 0.02, h + straps, "#1c4a64", 4); rct(p, -w - 0.018, -h - 0.018, w + 0.018, h + 0.018, "#fff2dc", I, 0.016); const q = R(-w, -h, w, h, 0.01); p.gradFill(q, a, b, lt, 0.5); p.poly(q, null, 5); rct(p, -w + 0.02, h - 0.026, w - 0.02, h - 0.018, rgba(WHITE, 0.4), 0); txt(p, s, 0, 0, size, col, w * 1.86); };
const headState = (over: Partial<HeadS>, lt: number): HeadS => ({ who: "bean", lt, yaw: 0, pitch: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0], wide: 1, happy: 0, brow: 0, mouth: "flat", mk: 1, blush: 1, hl: 0, hy: 0, bL: 0, bR: 0, worry: 0, cheek: 0, rim: "#ffffff", ear: 0, blow: 0.35, eyeK: 0, fl: 0, pupil: 1, wind: 1, cross: 0, tuft: true, wet: 0, spin: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, bald: 0, nob: 0, ...over });
const drawRug = (p: Pen, r: Rug, lt: number) => { const g = p.g; if (r.kind === "hair") { g.save(); g.scale(HEAD_K, HEAD_K); beanHair(p, headState({}, lt), r.wave, r.ph); g.restore(); void B_A; } else if (r.kind === "fringe") { g.save(); g.translate(0, M(0.71)); drawFringe(p, lt, r.wave, r.ph); g.restore(); } else { const q: P2[] = []; for (let i = 0; i <= 12; i++) { const u = i / 6 - 1; q.push([M(0.042) * u, -M(0.01) * (1 - u * u) + r.wave * M(0.008) * Math.sin(u * 3 - r.ph)]); } p.stroke(q, 16, SPEC.bean.brow); p.stroke(q, 9.5, INK); } };

const infoOf = (o: unknown, n = 100) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, n) : v));
const sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
/** broad square flakes: they drift down behind the winners */
const FLK = Array.from({ length: 18 }, (_, i) => [(hash2(i, 1) - 0.5) * 1.7, hash2(i, 2), 0.035 + 0.03 * hash2(i, 3), 1 + Math.floor(hash2(i, 4) * 2)]);
export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = Math.round(t * 3e4) / 1e3, B = camOf(id, F(t), cam), lt = lightOf(cam), pl = PL[shotAt(f).place], P = (x: number, y: number, z = 0): V3 => at(pl, x, y, z);
  const place = (q: Planet, key: string, dr: (p: Pen, o: Planet, lt: number) => void) => { const { p: X, s, roll, hop, sq, ...r } = q; card(out, B, `${key}|${infoOf(r, 40)}|${rk(sq, 100)}`, at(X, 0, hop, 0), [-0.6, -0.06, 0.6, 0.98], roll, s, (p) => sqz(p, sq, () => dr(p, q, lt)), 1.1, 0); };
  for (const q of planetsAt(f)) place(q, "pl", drawPlanet);
  const e = earthAt(f); if (e) { place(e, "earth", drawEarth); card(out, B, "lawn", at(e.p, 0, 0, -0.012 - (id === 4 ? 0 : 0)), [-0.44, 0.86, 0.44, 1.16], e.roll, e.s, (p) => drawLawn(p, lt), id === 4 ? 0.8 : 1, 0); }
  if (id !== 5 && id !== 15) {
    const s = sofaAt(f), k = s.k, fr = 0.2 * k, [A, r] = far(B, at(s.p, 0, TY * k, 0), s.p[2] + fr), up = laurelAt(f), { p: _p, k: _k, roll: _r, sq, ...i } = s; void _p; void _k; void _r; void r; const rr = (B.C[2] - s.p[2] - fr) / (B.C[2] - s.p[2]);
    card(out, B, `sofa|${s.face > 0.02 ? infoOf(i, 60) : 0}|${rk(sq, 200)}`, A, [-0.86, -0.22 - TY, 0.86, 0.02], s.roll, k * rr, (p) => { p.g.save(); p.g.translate(0, M(TY)); sqz(p, sq, () => drawSofa(p, s, lt)); p.g.restore(); }, 1, 0);
    if (up) { const [A2, r2] = far(B, at(s.p, up[0], TY + 0.012 + up[1], 0), f < BEAT.laurel - 0.5 ? -0.3 : 0.24); card(out, B, "laurel", A2, [-0.78, -0.2, 0.78, 0.08], up[2], r2, (p) => drawLaurel(p, lt), 1, 0); }
  }
  const c = cowAt(f); if (c) { const { p: X, s, roll, hop, sq, ...r } = c; card(out, B, `cow|${infoOf({ ...r, fl: r.blow ? r.fl : 0 }, 30)}|${rk(sq, 200)}`, at(X, 0, hop * s, 0), [-0.36, -0.2, 0.36, 0.82], roll, s, (p) => sqz(p, sq, () => drawCow(p, c, lt)), 1, 0); }
  const sc = speedCamAt(f); if (sc) { const { p: X, s, roll, ...r } = sc; card(out, B, "speed|" + infoOf(r, 30), X, [-0.56, -0.25, 0.56, 0.48], roll, s, (p) => drawSpeed(p, sc, lt), 1, 0); }
  for (const a of palsAt(f)) { const { p: X, s, roll, sq, ...r } = a; card(out, B, `pal|${infoOf(r, 40)}|${rk(sq, 200)}`, X, [-0.58, -0.42, 0.58, 0.42], roll, s, (p) => sqz(p, sq, () => (a.kind === "air" ? drawAir : drawSea)(p, a, lt)), 1, 0); }
  rugsAt(f).forEach((r, i) => card(out, B, `rug|${r.kind}|${rk(r.wave, 50)}|${rk(r.ph, 20)}`, P(r.x, r.y, 0.1 + 0.01 * i), r.kind === "hair" ? [-0.36, -0.06, 0.36, 0.32] : r.kind === "fringe" ? [-0.24, -0.1, 0.24, 0.1] : [-0.07, -0.04, 0.07, 0.04], r.roll, 1, (p) => drawRug(p, r, lt), 1, 0));
  if (id === 7) MILE.forEach((n, i) => { const x = mileX(f, i); if (Math.abs(x) < 1.45) card(out, B, "mile|" + n, P(x, 1.94, -0.1), [-0.4, -0.16, 0.4, 1.12], 0.012 * Math.sin(f * 0.5 + i), 1, (p) => drawBoard(p, `${n} MILES`, 0.36, 0.105, 0.14, "#2cae6c", "#14705c", "#ffffff", lt, 0.98), 1, 0); });
  if (id === 13) { const k = plaqueAt(f), c2 = Math.cos(k * Math.PI), fast = c2 < 0, h = Math.max(0.03, Math.abs(c2)); card(out, B, `plaque|${fast}|${rk(h, 40)}`, P(0.33, 1.94, -0.2), [-0.42, -0.18, 0.42, 0.3], 0.01 * Math.sin(f * 0.3), 1, (p) => { p.g.save(); p.g.scale(1, h); drawBoard(p, fast ? "FAST" : "LAZY", 0.32, 0.12, 0.2, fast ? "#ffd23a" : "#8a9ab8", fast ? "#f0861e" : "#56648c", fast ? "#8a1c50" : "#ffffff", lt); p.g.restore(); }, 1, 0); }
  if (id === 16) { const k = smooth((f - BEAT.laurel) / 3) * (1 - smooth((f - 604) / 10)); if (k > 0.02) FLK.forEach(([x, h, s, n], i) => { const u = (f * 0.013 * n + h) % 1, [A, r] = far(B, P(x, 2.6 - 2.1 * u), -0.9 - 0.05 * i); card(out, B, "flk|" + (i % 5), A, [-0.6, -0.6, 0.6, 0.6], 0.6 * Math.sin(f * 0.08 + i), s * r * k, (p) => rct(p, -0.5, -0.35, 0.5, 0.35, ["#ffffff", "#ffd23a", "#d8305e", "#12909c", "#7ad05a"][i % 5], 8, 0.02), 1.2, 0); }); }
  void EARTH; void HEAD_Y; return out;
};
/** the soft long shadow on the track in front of whoever races (the sun is behind them) */
export const softCards = (_id: number, t: number, _cam: CamInfo): FxPlace[] => { const f = Math.round(t * 3e4) / 1e3, out: FxPlace[] = [], e = earthAt(f); for (const q of [...(e ? [e] : []), ...(shotAt(f).id === 5 ? planetsAt(f) : [])]) out.push({ key: "racesh", cw: 256, ch: 256, soft: true, flat: true, draw: (p) => { const g = p.g; g.filter = "blur(10px)"; g.fillStyle = "rgba(40,12,80,0.6)"; g.beginPath(); g.roundRect(28, 28, 200, 200, 50); g.fill(); g.filter = "none"; }, x: q.p[0], y: 0.035, z: q.p[2] + 0.75 * q.s * 0.5, w: q.s * 1.1, h: q.s * 1.0 }); return out; };
