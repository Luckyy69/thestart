// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: THE CARS (boxy toys, front view), THE DROPS (square, soft corners), THE PUFFIN, the cloud sheets, the trays of air, the tickets, the BEEP tags.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, CQ_PAL, PL, Car, Drop, Puff, Tray, Sheet, Cloud, cloudAt, sheetsAt, carsAt, dropsAt, seaAt, traysAt, puffAt, ticketsAt, tagsAt, clamp01 } from "./story";
import { P2, UM, rrect, thru, rgba, glow, WHITE, inkScaled, lightOf, camOf, F, lerp } from "./cq_kit";
import { CamB, ndc, visH } from "./cq_cam";
import { mixH } from "./cq_skit";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241736";
/** the clean card of one thing: bb = [x0, y0, x1, y1] (units from the anchor, y up); S = metres per unit; yaw0 = fixed (a door in its wall) */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, S: number, draw: (p: Pen) => void, inkK = 1, yaw0?: number, sx = 1, sy = 1) => {
  const [, , d] = ndc(B, A); if (d < 0.2) return; const w = (bb[2] - bb[0]) * S, h = (bb[3] - bb[1]) * S, ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = (kk * S) / UM, ink = Math.round(inkK * Math.max(0.24, Math.min(2.2, Math.pow(2.2 / ((ppm * S) / UM), 0.6))) * 20) / 20;
  const cx0 = ((bb[0] + bb[2]) / 2) * S, cy0 = ((bb[1] + bb[3]) / 2) * S, cx = cx0 * sx, cy = cy0 * sy, yaw = yaw0 ?? Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${cw}x${ch}`, cw, ch, w: (cw / kk) * sx, h: (ch / kk) * sy, yaw, roll, p: new THREE.Vector3(A[0] + Math.cos(yaw) * lx, A[1] + ly, A[2] - Math.sin(yaw) * lx), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate((-cx0 / S) * UM, (cy0 / S) * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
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
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, CQ_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? CQ_PAL.oMouth : col, 0);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017) * Math.sin(u * 6)]); } st(q); }
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else if (m === "bliss") st(thru([mx - M(0.075 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.075 * k), my - M(0.012)], 16));
  else st(thru([mx - M(0.1 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012)], 16));
};



type Two = [string, string];
/** the colours of cars and drops: light, dark, second light, second dark */
const COL: { b: Two; t: Two }[] = [
  { b: ["#ff7458", "#d42c3c"], t: ["#ffb08a", "#e8583e"] }, { b: ["#ffd63e", "#ee941c"], t: ["#fff0a0", "#f8b830"] }, { b: ["#26c0b4", "#0c7a8c"], t: ["#a4f0dc", "#30b4ac"] }, { b: ["#fff0d0", "#eab884"], t: ["#ffffff", "#f6d6a8"] },
  { b: ["#a878f8", "#5c2cc8"], t: ["#dcc0ff", "#8a54e8"] }, { b: ["#5cbcff", "#1c6ce0"], t: ["#c4ecff", "#4c9cf4"] }, { b: ["#ff90c0", "#dc3c8c"], t: ["#ffd0e4", "#f060a4"] }, { b: ["#8ce45c", "#2c9c4c"], t: ["#dcfaa0", "#5cc454"] },
  { b: ["#ff9c40", "#dc5418"], t: ["#ffd098", "#f07c2c"] }, { b: ["#5a5a94", "#2c2a5c"], t: ["#9090c8", "#4c4880"] },
];
// ---------------------------------------------------------------- A CAR (under the wheels = 0, 0; 1 wide): a broad body with two square lamps, a cabin with a windscreen that holds the eyes
const drawCar = (p: Pen, c: Car, lt: number) => {
  const K = COL[c.c], lite = c.lamp > 0.5;
  for (const sd of [-1, 1]) p.poly(R(sd * 0.32 - 0.13, 0, sd * 0.32 + 0.13, 0.16, 0.03), "#2c2348", I);
  // the roof load, broad and flat
  if (c.v === 1) { box(p, R(-0.27, 0.7, 0.27, 0.8, 0.02), "#ffb85a", "#c86a2c", lt, 0.4); p.poly(R(-0.12, 0.7, -0.05, 0.8, 0.001), "#8a3c2c", 4); p.poly(R(0.05, 0.7, 0.12, 0.8, 0.001), "#8a3c2c", 4); }
  if (c.v === 2) box(p, R(-0.4, 0.71, 0.4, 0.765, 0.02), "#fff4d8", "#e8a86a", lt, 0.4);
  if (c.v === 3) { box(p, R(-0.17, 0.69, 0.17, 0.79, 0.02), "#fff4a0", "#f0b02c", lt, 0.4); }
  const Q = R(-0.385, 0.32, 0.385, 0.72, 0.075, 8); p.shadedFill(Q, K.t[0], K.t[1], lt, M(0.75), 0.3); rim(p, Q, lt, rgba("#fffbe8", 0.7)); p.poly(Q, null, I);
  const G = R(-0.335, 0.37, 0.335, 0.665, 0.05, 8); p.gradFill(G, "#2c4a9c", "#5cb0e4", lt, 0.5); p.clip(G, () => { p.poly(Z([[-0.3, 0.7], [-0.17, 0.7], [-0.27, 0.35], [-0.4, 0.35]]), rgba("#ffffff", 0.3), 0); }); p.poly(G, null, 5.5);
  const B = R(-0.49, 0.075, 0.49, 0.405, 0.07, 8); p.shadedFill(B, K.b[0], K.b[1], lt, M(0.95), 0.3); p.clip(B, () => { p.poly(R(-0.6, 0.0, 0.6, 0.14, 0.001), mixH(K.b[1], "#1c1440", 0.35), 0); p.poly(R(-0.6, 0.355, 0.6, 0.42, 0.001), rgba("#ffffff", 0.35), 0); }); rim(p, B, lt, rgba("#fffbe8", 0.75)); p.poly(B, null, I);
  if (c.grid > 0.02) p.clip([...R(-0.5, 0.0, 0.5, 0.74, 0.03)], () => { for (let i = 1; i < 6; i++) { const x = -0.5 + i / 6, h = 0.74 * clamp01(c.grid * 1.6 - i * 0.1); p.stroke([[M(x), -M(0.0)], [M(x), -M(h)]], 4, rgba(K.t[0], 0.95)); } for (let j = 1; j < 4; j++) { const y = (j * 0.72) / 4, w = clamp01(c.grid * 1.6 - j * 0.12); p.stroke([[-M(0.5), -M(y)], [M(-0.5 + w), -M(y)]], 4, rgba(K.t[0], 0.95)); } });
  for (const sd of [-1, 1]) { const L = R(sd * 0.385 - 0.075, 0.19, sd * 0.385 + 0.075, 0.33, 0.025); p.poly(L, lite ? "#fffbd0" : "#ffe08a", I); if (lite) p.poly(R(sd * 0.385 - 0.05, 0.215, sd * 0.385 + 0.05, 0.305, 0.015), "#ffffff", 0); else p.poly(R(sd * 0.385 - 0.05, 0.27, sd * 0.385 + 0.01, 0.305, 0.01), "#ffffff", 0); p.poly(R(sd * 0.23 - 0.045, 0.205, sd * 0.23 + 0.045, 0.25, 0.015), rgba("#ff5a7a", c.c === 0 || c.c === 6 ? 0.35 : 0.6), 0); }
  p.poly(R(-0.1, 0.088, 0.1, 0.155, 0.01), "#fff4d8", 4);
  for (const sd of [-1, 1]) eye(p, M(sd * 0.155), -M(0.52), M(0.135), M(0.13), c.look, c.lid, mixH(K.t[0], K.t[1], 0.5), 5.5, 0.6, c.happy);
  if (c.brow > 0.05) for (const sd of [-1, 1]) { const g = p.g; g.save(); g.translate(M(sd * 0.155), -M(0.69 + 0.03 * c.brow)); g.rotate(sd * 0.14 * c.brow); p.poly(R(-0.09, -0.018, 0.09, 0.018, 0.006), INK, 3); g.restore(); }
  mouthL(p, c.mouth, 0, -M(0.27), 0.92, INK, 11);
};
// ---------------------------------------------------------------- A DROP (its foot = 0, 0; 1 wide): a square block of water with soft corners
const drawDrop = (p: Pen, d: Drop, lt: number, plain = 0) => {
  const K = COL[d.c], fw = 1 + 0.3 * d.fat, X = (v: number) => v * fw, Q = R(X(-0.475), 0.015, X(0.475), 0.95, 0.2, 12), ln = plain ? I * 1.25 : I;
  p.shadedFill(Q, K.b[0], K.b[1], lt, M(0.95), 0.28);
  p.clip(Q, () => { glow(p, X(M(0.12)), -M(0.12), M(0.5), K.t[0], 0.75); p.poly(R(X(-0.6), 0, X(0.6), 0.07, 0.001), rgba(mixH(K.b[1], "#1c1440", 0.4), 0.55), 0); if (d.car) { p.poly(R(X(-0.6), 0.86, X(0.6), 1, 0.001), K.t[1], 5); } if (d.fat > 0.4) { p.stroke(thru([-M(X(0.3)), -M(0.115)], [0, -M(0.075)], [M(X(0.3)), -M(0.115)], 16), 8, rgba(mixH(K.b[1], "#1c1440", 0.3), 0.8)); } });
  rim(p, Q, lt, rgba("#ffffff", 0.75)); p.poly(Q, null, ln);
  // the glassy light in the upper corner: a square bracket
  p.poly(Z([[X(-0.4), 0.6], [X(-0.4), 0.8], [X(-0.36), 0.86], [X(-0.2), 0.86], [X(-0.2), 0.8], [X(-0.33), 0.79], [X(-0.34), 0.6]]), "rgba(255,255,255,0.9)", 0);
  const ey = 0.545, ex = X(0.205), er = 0.158 * (1 + 0.12 * d.fat);
  for (const sd of [-1, 1]) p.poly(R(sd * X(0.35) - 0.07 * fw, 0.315, sd * X(0.35) + 0.07 * fw, 0.375, 0.03), rgba("#ff4a78", d.c === 0 || d.c === 6 ? 0.4 : 0.6), 0);
  if (d.car) { p.poly(R(X(-0.4), ey - 0.2, X(0.4), ey + 0.2, 0.08, 8), rgba("#a8ecff", 0.55), 5); for (const sd of [-1, 1]) { const L = R(sd * 0.34 - 0.075, 0.13, sd * 0.34 + 0.075, 0.27, 0.025); p.poly(L, d.lamp > 0.5 ? "#fff6b0" : "#ffe08a", 6); if (d.lamp > 1.5) p.poly(R(sd * 0.34 - 0.05, 0.155, sd * 0.34 + 0.05, 0.245, 0.015), "#ffffff", 0); } p.poly(R(-0.09, 0.055, 0.09, 0.12, 0.01), "#fff4d8", 4); }
  for (const sd of [-1, 1]) eye(p, M(sd * ex), -M(ey), M(er), M(er * 1.05), d.look, d.lid, mixH(K.b[0], K.b[1], 0.4), 6, 0.6, d.happy);
  if (d.brow > 0.05 && d.happy < 0.5) for (const sd of [-1, 1]) { const g = p.g; g.save(); g.translate(M(sd * ex), -M(ey + er + 0.045 + 0.025 * d.brow)); g.rotate(sd * 0.12 * d.brow); p.poly(R(-0.115, -0.022, 0.115, 0.022, 0.008), INK, 3); g.restore(); }
  mouthL(p, d.mouth, 0, -M(d.car ? 0.235 : 0.265), d.car ? 0.85 : 1.25, INK, 14);
  if (d.hat === 1) { box(p, R(-0.4, 0.86, 0.4, 1.03, 0.04), "#ffb0d0", "#e0508c", lt, 0.5); p.poly(R(-0.45, 0.82, 0.45, 0.91, 0.03), "#fff4e0", 6); }
};
/** a tiny drop of the sea: few big shapes */
const drawTiny = (p: Pen, c: number, e: number, lt: number) => { const K = COL[c], Q = R(-0.46, 0.02, 0.46, 0.94, 0.2, 8); p.shadedFill(Q, K.b[0], K.b[1], lt, M(0.95), 0.28); p.clip(Q, () => { p.poly(R(-0.6, 0.8, 0.6, 1, 0.001), rgba(K.t[0], 0.9), 0); }); p.poly(Q, null, 10); const l: [number, number] = e === 1 ? [0.6, 0] : e === 2 ? [-0.6, 0] : [0, -0.2]; for (const sd of [-1, 1]) eye(p, M(sd * 0.2), -M(0.54), M(0.165), M(0.17), l, 0, "#ffffff", 7, 0.66, e === 3 ? 1 : 0); if (e === 1) p.poly(R(-0.07, 0.17, 0.07, 0.29, 0.03), CQ_PAL.oMouth, 0); else p.stroke(thru([-M(0.14), -M(0.27)], [0, -M(0.19)], [M(0.14), -M(0.27)], 10), 17); };
// ---------------------------------------------------------------- THE PUFFIN (feet = 0, 0; 1 wide): low, broad, boxy; a warden's cap
const drawPuff = (p: Pen, b: Puff, lt: number) => {
  const g = p.g, nav: Two = ["#3a4488", "#1c1e50"];
  for (const sd of [-1, 1]) box(p, R(sd * 0.21 - 0.14, 0, sd * 0.21 + 0.14, 0.07, 0.025), "#ff9a3a", "#d8541e", lt, 0.2);
  for (const sd of [-1, 1]) { g.save(); g.translate(M(sd * 0.4), -M(0.5)); g.scale(sd, 1); g.rotate(-0.95 * b.flap - 0.08); box(p, R(-0.02, -0.3, 0.13, 0.05, 0.04), nav[0], nav[1], lt, 0.2); p.poly(R(-0.02, -0.3, 0.13, -0.22, 0.02), "#ffc83a", 5); g.restore(); }
  const Q = R(-0.44, 0.045, 0.44, 0.78, 0.1, 10); p.shadedFill(Q, nav[0], nav[1], lt, M(0.9), 0.3);
  p.clip(Q, () => { p.poly(R(-0.31, -0.1, 0.31, 0.2, 0.03), "#fff2dc", 6); p.poly(R(-0.6, 0.185, 0.6, 0.285, 0.001), "#ffc83a", 6); p.poly(R(-0.6, 0.22, 0.6, 0.25, 0.001), "#fff6c0", 0); });
  const F1 = R(-0.375, 0.315, 0.375, 0.72, 0.1, 10); p.poly(F1, "#fffaf0", 6); p.clip(F1, () => { glow(p, M(0.3), -M(0.36), M(0.4), "#f0a88a", 0.45); for (const sd of [-1, 1]) p.poly(R(sd * 0.29 - 0.055, 0.42, sd * 0.29 + 0.055, 0.465, 0.02), rgba("#ff5a6a", 0.7), 0); }); p.poly(F1, null, 6);
  rim(p, Q, lt, rgba("#cfe0ff", 0.6)); p.poly(Q, null, I);
  for (const sd of [-1, 1]) eye(p, M(sd * 0.185), -M(0.575), M(0.108), M(0.105), b.look, b.lid, "#f07a4a", 6, 0.6, 0);
  // the beak: a broad, short, flat bill, shut: a slate root, a yellow stripe, a coral front
  const K = Z([[-0.12, 0.487], [0.12, 0.487], [0.225, 0.425], [0.225, 0.395], [0.13, 0.345], [-0.13, 0.345], [-0.225, 0.395], [-0.225, 0.425]]); p.poly(K, "#ff7a2c", 6); p.clip(K, () => { p.poly(R(-0.3, 0.452, 0.3, 0.6, 0.001), "#4a5ab0", 4); p.poly(R(-0.3, 0.436, 0.3, 0.456, 0.001), "#ffd84a", 0); }); p.poly(K, null, 6); p.stroke(thru([-M(0.215), -M(0.41)], [0, -M(0.378)], [M(0.215), -M(0.41)], 12), 7);
  for (const sd of [-1, 1]) { g.save(); g.translate(M(sd * 0.185), -M(0.688 + 0.012 * b.brow)); g.rotate(sd * (0.05 - 0.22 * Math.min(1, b.brow))); p.poly(R(-0.1, -0.02, 0.1, 0.02, 0.006), INK, 3); g.restore(); }
  g.save(); g.translate(0, -M(b.hat * 2)); box(p, Z([[-0.4, 0.77], [-0.47, 0.93], [-0.44, 0.96], [0.44, 0.96], [0.47, 0.93], [0.4, 0.77]]), "#ff7a4a", "#c8302e", lt, 0.7); p.poly(R(-0.41, 0.765, 0.41, 0.845, 0.01), "#fff2dc", 6); box(p, R(-0.36, 0.715, 0.36, 0.775, 0.02), "#4a3a80", "#241c4c", lt, 0.5); p.poly(R(-0.085, 0.775, 0.085, 0.935, 0.02), "#2f66e8", 6); txt(p, "P", 0, 0.855, 0.15, "#ffffff", 0.14); g.restore();
};
// ---------------------------------------------------------------- THE SHEETS OF CLOUD: flat layers, gently wavy edges, thin tapering ends
/** the closed outline of one sheet: half width W, from y0 to y1 */
const sheetQ = (W: number, y0: number, y1: number, ph: number, tp = 0.3): P2[] => { const n = 120, h = y1 - y0, a = Math.min(0.016, h * 0.16), U: P2[] = [], L: P2[] = [], e = (u: number) => { const k = Math.min(1, (1 - Math.abs(u)) / tp); return Math.pow(k * (2 - k), 0.8); }, mid = y0 + h * 0.28; for (let i = 0; i <= n; i++) { const u = (i / n) * 2 - 1, x = u * W, k = e(u); U.push([M(x), -M(mid + (y1 - mid) * k + a * k * (Math.sin(x * 9.5 + ph * 2.1) + 0.6 * Math.sin(x * 17 + ph * 3.7)))]); L.push([M(x), -M(mid - (mid - y0) * k + a * 0.7 * k * Math.sin(x * 8 + ph * 1.3 + 1))]); } return [...U, ...L.reverse()]; };
const TONES: [string, string, string][] = [["#ffffff", "#f6f0ff", "#b8b0ec"], ["#ffffff", "#ecf4ff", "#a0b4ec"], ["#ffffff", "#f4ecff", "#b0a0e4"], ["#ffffff", "#f0f8ff", "#a8c4ec"]];
const paintSheet = (p: Pen, Q: P2[], W: number, y0: number, y1: number, ph: number, c: [string, string, string], ink = I) => { const g = p.g, h = y1 - y0, q = g.createLinearGradient(0, -M(y1), 0, -M(y0)); q.addColorStop(0, c[0]); q.addColorStop(0.45, c[1]); q.addColorStop(1, c[2]); p.poly(Q, c[1], 0); p.clip(Q, () => { g.fillStyle = q; g.fillRect(-M(W) - 50, -M(y1) - 60, 2 * M(W) + 100, M(h) + 120); const n = 3; for (let i = 1; i < n; i++) { const yy = y1 - (h * i) / n, l: P2[] = []; for (let k = 0; k <= 60; k++) { const x = -W + (2 * W * k) / 60; l.push([M(x), -M(yy + 0.008 * Math.sin(x * 7 + ph + i * 2) - 0.0 * h)]); } p.stroke(l, 5, rgba(c[2], 0.55)); } }); p.poly(Q, null, ink); };
const drawSheet = (p: Pen, s: Sheet, lt: number) => {
  void lt; const W = s.hw, h = s.h;
  if (s.kind === 0) paintSheet(p, sheetQ(W, -h / 2, h / 2, s.ph, 0.14), W, -h / 2, h / 2, s.ph, TONES[s.tone % 4]);
  if (s.kind === 3) { paintSheet(p, sheetQ(W, -h / 2, h / 2, s.ph, 0.05), W, -h / 2, h / 2, s.ph, ["#ffffff", "#b8b4ec", "#5c58b8"]); }
  if (s.kind === 2) { const Q = R(-W, 0, W, h, 0.02), g = p.g, q = g.createLinearGradient(0, -M(h), 0, 0); q.addColorStop(0, "#7a3a8c"); q.addColorStop(0.55, "#d8607c"); q.addColorStop(1, "#ffb05a"); p.poly(Q, "#d8607c", 0); p.clip(Q, () => { g.fillStyle = q; g.fillRect(-M(W), -M(h), 2 * M(W), M(h)); if (h < 0.35) for (let i = -14; i <= 14; i++) p.poly(R(i * 0.29 - 0.008 + (s.tone % 2) * 0.145, 0, i * 0.29 + 0.008 + (s.tone % 2) * 0.145, h * 0.75, 0.001), rgba("#ffe6b0", 0.5), 0); }); }
  if (s.kind === 1) { // the lid: a broad sheet, a smaller one on top of it (from 0 up)
    const k = clamp01((h - 0.15) / 0.3), kt = Math.min(1, k * 2.4), mixK = (u: number, v: number) => u + (v - u) * k, y1 = mixK(0.088, h * 0.42), x = 0.06 * W, W2 = W * (0.6 + 0.35 * kt), g = p.g; g.save(); g.translate(M(x), 0); paintSheet(p, sheetQ(W2, y1 * 0.62, h, s.ph + 2.2, 0.42 - 0.28 * kt), W2, y1 * 0.62, h, s.ph + 2, ["#ffffff", "#ffffff", "#dcd8fa"]); g.restore(); paintSheet(p, sheetQ(W, 0, y1, s.ph, 0.34 - 0.22 * kt), W, 0, y1, s.ph, ["#ffffff", "#f8f6ff", "#c0bcf0"]); }
};
/** the base with the face (its middle = 0, 0) + the slit of the hook with three pairs of eyes */
const drawCloud = (p: Pen, c: Cloud, lt: number) => {
  const W = c.hw; if (c.slit > 0.003) { const q = R(-0.33, 0.0, 0.33, 0.05 + c.slit, 0.01); p.poly(q, "#5a2a78", 6); p.clip(q, () => { [0, 5, 1].forEach((k, i) => { const x = (i - 1) * 0.205, y = 0.012 + c.slit * 0.62; p.poly(R(x - 0.088, -0.05, x + 0.088, y + 0.042, 0.012), COL[k].b[0], 5); for (const sd of [-1, 1]) eye(p, M(x + sd * 0.038), -M(y), M(0.032), M(0.03), [i === 0 ? 0.3 : i === 1 ? -0.1 : -0.5, 0.75], 0, COL[k].b[1], 4.5, 0.62, 0); }); }); }
  const Q = sheetQ(W, -0.115, 0.055, 1.4, Math.min(0.34, 0.16 / W)); paintSheet(p, Q, W, -0.115, 0.055, 1.4, ["#ffffff", "#f0f0ff", "#a8b0ea"]);
  if (!c.face) return; const x0 = 0.066 + 0.016 * c.look[0];
  for (const sd of [-1, 1]) { p.poly(R(x0 + sd * 0.185 - 0.03, -0.07, x0 + sd * 0.185 + 0.03, -0.045, 0.01), rgba("#ff5a7a", 0.6), 0); eye(p, M(x0 + sd * 0.095), M(0.018), M(0.043), M(0.045), c.look, c.lid, "#d4d4f8", 5.5, 0.62, 0); }
  const my = M(0.066); if (c.mouth === "purse") p.poly(R(x0 - 0.016, -0.08, x0 + 0.016, -0.055, 0.008), CQ_PAL.oMouth, 0); else if (c.mouth === "o") p.poly(R(x0 - 0.02, -0.09, x0 + 0.02, -0.054, 0.012), CQ_PAL.oMouth, 0); else p.stroke(thru([M(x0 - 0.04), my - M(0.008)], [M(x0), my + M(0.014)], [M(x0 + 0.04), my - M(0.008)], 14), 9); void lt;
};
// ---------------------------------------------------------------- A TRAY OF AIR (the middle of its top = 0, 0): broad flat bands, like a waiter's tray
const TT: Two[] = [["#f4fffc", "#58c8d8"], ["#fffdf0", "#88b8f4"], ["#fff6fc", "#c89cf0"], ["#e4f4ff", "#a0c4f4"]];
const drawTray = (p: Pen, t: Tray, lt: number) => {
  const c = TT[t.tone], W = t.hw, yc = (x: number) => -t.bend * (1 - (x / W) * (x / W)), band = (w: number, d0: number, d1: number, col: Two, ink: number, dx = 0) => { const U: P2[] = [], L: P2[] = []; for (let i = 0; i <= 60; i++) { const u = (i / 60) * 2 - 1, x = u * w + dx, k = Math.min(1, (1 - Math.abs(u)) / 0.16), e = 0.2 + 0.8 * Math.pow(k * (2 - k), 0.8), y = yc(x) + 0.05 * Math.pow(Math.abs(u), 6), m = (d0 + d1) / 2; U.push([M(x), -M(y - m + (m - d0) * e)]); L.push([M(x), -M(y - m - (d1 - m) * e)]); } const Q = [...U, ...L.reverse()]; p.gradFill(Q, col[0], col[1], lt, 0.5); p.clip(Q, () => p.stroke(U.map(([x, y]): P2 => [x, y + M(0.012)]), 12, "#ffffff")); p.poly(Q, null, ink); };
  band(W * 0.62, 0.19, 0.235, [c[0], c[1]], I * 0.8, W * 0.2); band(W * 0.8, 0.125, 0.18, [c[0], c[1]], I * 0.9, -W * 0.08); band(W, 0, 0.115, c, I);
  if (t.word) { const y = yc(0) - 0.066; p.poly(R(-0.17, y - 0.062, 0.17, y + 0.062, 0.02), "#ff7a4a", 6); txt(p, t.word, 0, y, 0.115, "#ffffff", 0.3); for (const sd of [-1, 1]) p.poly(Z([[sd * 0.17, y + 0.02], [sd * 0.3, y + 0.056], [sd * 0.3, y - 0.056], [sd * 0.17, y - 0.02]]), "#d8402e", 6); }
};
/** the little newspaper that stands in front of the reader */
const drawNews = (p: Pen, lt: number) => { for (const sd of [-1, 1]) { const Q = Z([[0, 0.0], [sd * 0.2, 0.012], [sd * 0.2, 0.152], [0, 0.135]]); p.gradFill(Q, "#fffdf0", "#f0d0a8", lt, 0.4); p.poly(Q, null, 5.5); for (const y of [0.04, 0.066]) p.poly(R(sd * 0.105 - 0.065, y, sd * 0.105 + 0.065, y + 0.01, 0.001), "#8a7aa0", 0); } p.poly(R(-0.17, 0.092, -0.03, 0.126, 0.004), "#d8402e", 0); p.poly(R(0.04, 0.09, 0.16, 0.126, 0.004), "#4c9cf4", 0); };
// ---------------------------------------------------------------- A TICKET (its middle = 0, 0; 1 x 1) + A TAG
const drawTicket = (p: Pen) => { const Q = R(-0.5, -0.5, 0.5, 0.5, 0.06); p.poly(Q, "#fffdf2", 9); p.clip(Q, () => { p.poly(R(-0.6, 0.12, 0.6, 0.6, 0.001), "#e8342e", 7); p.poly(R(-0.36, -0.12, 0.36, -0.02, 0.01), "#6a5a90", 0); p.poly(R(-0.36, -0.32, 0.12, -0.22, 0.01), "#6a5a90", 0); p.poly(R(0.2, -0.36, 0.38, -0.18, 0.02), "#ffc83a", 5); }); p.poly(Q, null, 9); txt(p, "TICKET", 0, 0.3, 0.26, "#ffffff", 0.86); };
const TG: Two[] = [["#ffe04a", "#f09a1c"], ["#5cbcff", "#1c6ce0"], ["#ff9a70", "#e0402e"], ["#ffffff", "#c8c0f4"]];
const drawTag = (p: Pen, w: string, c: number, lt: number) => { if (w === "Z") { txt(p, "Z", 0.03, -0.03, 0.9, "#5a3aa8", 1); txt(p, "Z", 0, 0, 0.9, "#ffffff", 1); return; } const Q = R(-0.5, -0.2, 0.5, 0.2, 0.06); p.poly(R(-0.5, -0.24, 0.5, 0.16, 0.06), INK, 8); p.gradFill(Q, TG[c][0], TG[c][1], lt, 0.5); p.poly(Q, null, 8); txt(p, w, 0, 0, 0.29, c === 0 ? "#5a1a3a" : "#ffffff", 0.88); };

export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = Math.round(t * 30000) / 1000, B = camOf(id, F(t), cam), lt = lightOf(cam), q = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, 100) : v));
  for (const [i, s] of sheetsAt(f).entries()) { const W = rk(s.hw, 50), h = rk(s.h, 100), a = s.kind === 0 || s.kind === 3 ? [-h / 2 - 0.05, h / 2 + 0.05] : [-0.05, h + 0.06]; void i; card(out, B, `sheet|${s.kind}|${W}|${h}|${rk(s.ph, 20)}|${s.tone}`, s.p, [-W * 1.06 - 0.06, a[0], W * 1.06 + 0.06, a[1]], 0, 1, (p) => drawSheet(p, { ...s, hw: W, h }, lt), 1, 0); }
  const cl = cloudAt(f); if (cl) { const { p: P, roll, sq, ...r } = cl, W = rk(cl.hw, 50); card(out, B, "cloud|" + q({ ...r, hw: W, look: cl.look.map((v) => rk(v, 12)), lid: rk(cl.lid, 10) }), P, [-W - 0.08, -0.17, W + 0.08, 0.19], roll, 1, (p) => drawCloud(p, { ...cl, hw: W }, lt), 1, 0, 1 - 0.6 * sq, 1 + sq); }
  for (const c of carsAt(f)) { const { p: P, s: S, roll, sy, sq, ...r } = c; card(out, B, "car|" + q({ ...r, look: c.look.map((v) => rk(v, 10)), lid: rk(c.lid, 8), brow: rk(c.brow, 6), grid: rk(c.grid, 12) }), P, [-0.56, -0.04, 0.56, 0.86], roll, S, (p) => drawCar(p, c, lt), S > 0.5 ? 1 : 1.12, 0, 1 - 0.75 * sq, (1 + sq) * sy); }
  for (const d of dropsAt(f)) { const { p: P, s: S, roll, sq, ...r } = d, w = 0.5 * (1 + 0.3 * d.fat) + 0.06; card(out, B, "drop|" + q({ ...r, look: d.look.map((v) => rk(v, 10)), lid: rk(d.lid, 10), brow: rk(d.brow, 6), lamp: Math.round(d.lamp) }), P, [-w, -0.05, w, 1.12], roll, S, (p) => drawDrop(p, d, lt), S < 0.18 ? 1.25 : 1.05, 0, 1 - 0.75 * sq, 1 + sq); }
  for (const s of seaAt(f)) out.push({ key: `tiny|${s.c}|${s.e}`, cw: 128, ch: 128, w: s.s * 1.1, h: s.s * 1.1, yaw: 0, roll: s.roll, p: new THREE.Vector3(PL.sea[0] + s.x, PL.sea[1] + s.y + s.s * 0.5, PL.sea[2] + s.z), draw: (p) => { const g = p.g, k = 128 / (1.1 * UM); g.save(); g.translate(64, 64 + 0.5 * UM * k); g.scale(k, k); g.lineJoin = "round"; g.lineCap = "round"; drawTiny(p, s.c, s.e, lt); g.restore(); } });
  for (const y of traysAt(f)) { const b = rk(y.bend, 150), W = y.hw; card(out, B, `tray|${W}|${b}|${y.word}|${y.tone}`, y.p, [-W - 0.06, -b - 0.3, W + 0.06, 0.1], y.roll, 1, (p) => drawTray(p, { ...y, bend: b }, lt), 1, 0); if (y.tone === 1 && id === 7) card(out, B, "news", at3(y.p, 0, -0.03, 0.08), [-0.24, -0.03, 0.24, 0.18], y.roll, 1, (p) => drawNews(p, lt), 1, 0); }
  const u = puffAt(f); if (u) { const { p: P, s: S, roll, sq, ...r } = u; card(out, B, "puff|" + q({ ...r, look: u.look.map((v) => rk(v, 12)), lid: rk(u.lid, 10), brow: rk(u.brow, 10), flap: rk(u.flap, 12), hat: rk(u.hat, 100) }), P, [-0.86, -0.04, 0.86, 1.16], roll, S, (p) => drawPuff(p, u, lt), 1.1, 0, 1 - 0.75 * sq, 1 + sq); }
  for (const k of ticketsAt(f)) card(out, B, "ticket", k.p, [-0.6, -0.6, 0.6, 0.6], k.roll, k.s, (p) => drawTicket(p), 1, 0, k.fx, k.sy);
  for (const g of tagsAt(f)) card(out, B, `tag|${g.w}|${g.c}`, g.p, g.w === "Z" ? [-0.6, -0.6, 0.6, 0.6] : [-0.6, -0.34, 0.6, 0.3], g.roll, g.s, (p) => drawTag(p, g.w, g.c, lt), 1, 0, g.k, g.k);
  void lerp; return out;
};
const at3 = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
