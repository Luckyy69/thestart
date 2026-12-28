// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: THE COLOR FELLOWS (broad square boxes with flat caps), the clerks, the chief, THE BEE, the air blocks, the boards, the block of light, the stamp.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, KY_PAL, PL, BEAT, Fel, Bee, felsAt, beeAt, blocksAt, countAt, countPop, turnAt, listAt, beamAt, stampY, at, k1, ring, smooth, hash2, clamp01 } from "./story";
import { P2, UM, rrect, thru, rgba, glow, WHITE, inkScaled, lightOf, camOf, F, lerp } from "./ky_kit";
import { CamB, ndc, visH } from "./ky_cam";
import { mixH } from "./ky_skit";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241736";
/** the clean card of one thing: bb = [x0, y0, x1, y1] (units from the anchor, y up); S = metres per unit; yaw0 = fixed (a door in its wall) */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, S: number, draw: (p: Pen) => void, inkK = 1, yaw0?: number) => {
  const [, , d] = ndc(B, A); if (d < 0.2) return; const w = (bb[2] - bb[0]) * S, h = (bb[3] - bb[1]) * S, ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = (kk * S) / UM, ink = Math.round(inkK * Math.max(0.24, Math.min(2.2, Math.pow(2.2 / ((ppm * S) / UM), 0.6))) * 20) / 20;
  const cx = ((bb[0] + bb[2]) / 2) * S, cy = ((bb[1] + bb[3]) / 2) * S, yaw = yaw0 ?? Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, yaw, roll, p: new THREE.Vector3(A[0] + Math.cos(yaw) * lx, A[1] + ly, A[2] - Math.sin(yaw) * lx), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate((-cx / S) * UM, (cy / S) * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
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
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, KY_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? KY_PAL.oMouth : col, 0);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017) * Math.sin(u * 6)]); } st(q); }
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else if (m === "bliss") st(thru([mx - M(0.075 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.075 * k), my - M(0.012)], 16));
  else st(thru([mx - M(0.1 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012)], 16));
};


// ---------------------------------------------------------------- A COLOR FELLOW (feet = 0, 0; 1 wide): a broad box with a short flat cap
type Two = [string, string];
/** body, lower band, cap, cap band, line of the feet */
const COL: { b: Two; band: string; cap: Two; rib: string; foot: Two }[] = [
  { b: ["#ff6a52", "#c41f3c"], band: "#a3163a", cap: ["#ffe08a", "#d88a2a"], rib: "#7a1f4a", foot: ["#7a1f4a", "#4a1036"] },
  { b: ["#ffa53e", "#e0601a"], band: "#c4481a", cap: ["#2aa8a8", "#0f5f78"], rib: "#fff0c0", foot: ["#8a3a1c", "#56200f"] },
  { b: ["#ffe64e", "#f2a81e"], band: "#e08a16", cap: ["#ff6a52", "#b82c40"], rib: "#fff0c0", foot: ["#9a5a14", "#66360c"] },
  { b: ["#58d874", "#12905a"], band: "#0c7452", cap: ["#ffb63a", "#d0701a"], rib: "#7a2a4a", foot: ["#0c5a4a", "#073a36"] },
  { b: ["#4aa8ff", "#1c54d8"], band: "#163fae", cap: ["#ffffff", "#a8c8f0"], rib: "#ff7a3a", foot: ["#142f88", "#0c1c5a"] },
  { b: ["#c07aff", "#7422dc"], band: "#5a14b4", cap: ["#ffd84a", "#e0901c"], rib: "#e8408a", foot: ["#46108c", "#2a085c"] },
  { b: ["#ff9a6a", "#d0405a"], band: "#a82c50", cap: ["#3a4ab8", "#1c2468"], rib: "#ffd04a", foot: ["#6a1a44", "#40102e"] },
];
const drawFel = (p: Pen, c: Fel, lt: number) => {
  const K0 = COL[c.c], B = COL[4], m = c.blue, X = (a: string, b: string) => (m > 0.01 ? mixH(a, b, m) : a), b: Two = [X(K0.b[0], B.b[0]), X(K0.b[1], B.b[1])], cap: Two = [X(K0.cap[0], "#8ac8ff"), X(K0.cap[1], "#2a6ad8")], rib = X(K0.rib, "#163fae"), foot: Two = [X(K0.foot[0], B.foot[0]), X(K0.foot[1], B.foot[1])], ch = c.kind === "chief", cl = c.kind === "clerk", top = ch ? 0.84 : 0.8;
  for (const sd of [-1, 1]) box(p, R(sd * 0.25 - 0.16, 0, sd * 0.25 + 0.16, 0.11, 0.03), foot[0], foot[1], lt, 0.2);
  const Q = R(-0.48, 0.055, 0.48, top, 0.085, 10); p.shadedFill(Q, b[0], b[1], lt, M(0.95), 0.3);
  p.clip(Q, () => { p.poly(R(-0.6, 0, 0.6, 0.155, 0.001), X(K0.band, B.band), 0); p.poly(R(-0.6, 0.14, 0.6, 0.165, 0.001), rgba("#ffffff", 0.35), 0);
    if (cl) { p.poly(R(-0.6, 0, 0.6, 0.2, 0.001), "#fff2d8", 5); p.poly(R(-0.1, 0.03, 0.1, 0.17, 0.02), KY_PAL.plum, 5); }
    if (ch) { p.poly(R(-0.6, 0, 0.6, 0.2, 0.001), "#2f3a9a", 6); for (const x of [-0.3, -0.1, 0.1, 0.3]) p.poly(R(x - 0.04, 0.085, x + 0.04, 0.15, 0.01), "#ffd04a", 4); }
    glow(p, -M(0.24), -M(top - 0.08), M(0.4), "#ffffff", 0.32); });
  rim(p, Q, lt, rgba("#fffbe8", 0.75)); p.poly(Q, null, I);
  const ey = ch ? 0.56 : cl ? 0.53 : 0.52, ex = ch ? 0.185 : 0.2; for (const sd of [-1, 1]) p.poly(R(sd * 0.36 - 0.07, ey - 0.225, sd * 0.36 + 0.07, ey - 0.155, 0.025), rgba("#ff4a6a", c.c === 0 ? 0.28 : 0.5), 0);
  const e = (ch ? 0.125 : 0.15) * (1 + 0.16 * c.eyeK); for (const sd of [-1, 1]) eye(p, M(sd * ex), -M(ey), M(e), M(e * 1.06), c.look, c.lid, mixH(b[0], b[1], 0.35), 6, 0.6, c.happy);
  if (cl) for (const sd of [-1, 1]) { const q = R(sd * ex - 0.175, ey - 0.165, sd * ex + 0.175, ey + 0.165, 0.03); p.stroke([...q, q[0]], 17, INK); p.stroke([...q, q[0]], 8, "#ffd04a"); }
  if (ch || c.brow > 0.05) { const by = ey + e + (ch ? 0.055 : 0.05) + 0.035 * c.brow, w = ch ? 0.15 : 0.1, h = ch ? 0.036 : 0.022; if (ch || c.happy < 0.5) for (const sd of [-1, 1]) { const g = p.g; g.save(); g.translate(M(sd * ex), -M(by - (ch ? 0 : 0.01))); g.rotate(sd * (ch ? 0.1 - 0.16 * c.brow : 0.12)); p.poly(R(-w, -h, w, h, 0.01), ch ? "#3a1a4a" : INK, 4); g.restore(); } }
  if (ch) { p.poly(Z([[-0.05, 0.37], [-0.26, 0.4], [-0.33, 0.36], [-0.31, 0.27], [-0.05, 0.3], [0.05, 0.3], [0.31, 0.27], [0.33, 0.36], [0.26, 0.4], [0.05, 0.37]]), "#3a1a4a", 6); if (c.mouth === "o") p.poly(R(-0.05, 0.215, 0.05, 0.27, 0.02), KY_PAL.oMouth, 5); else p.stroke(thru([-M(0.09), -M(0.245)], [0, -M(c.mouth === "grin" ? 0.215 : 0.245)], [M(0.09), -M(0.245)], 12), 12); }
  else if (c.mouth === "purse") p.stroke(thru([M(0.03), -M(ey - 0.26)], [M(0.075), -M(ey - 0.245)], [M(0.12), -M(ey - 0.262)], 10), 14); else mouthL(p, c.mouth, 0, -M(ey - 0.27), c.mouth === "grin" ? 1.3 : 1.2, INK, 14);
  if (cl) { box(p, R(-0.42, top - 0.02, 0.42, top + 0.13, 0.03), cap[0], cap[1], lt, 0.5); p.poly(R(-0.42, top - 0.01, 0.42, top + 0.035, 0.01), rib, 5); box(p, R(-0.55, top - 0.075, 0.55, top + 0.0, 0.02), rib, mixH(rib, "#1a1030", 0.3), lt, 0.6); }
  else if (ch) { box(p, Z([[-0.42, top - 0.01], [-0.52, top + 0.2], [0.52, top + 0.2], [0.42, top - 0.01]]), cap[0], cap[1], lt, 0.6); p.poly(R(-0.44, top, 0.44, top + 0.065, 0.01), rib, 5); p.poly(R(-0.075, top + 0.045, 0.075, top + 0.16, 0.015), "#ffe07a", 5); box(p, R(-0.5, top - 0.065, 0.5, top + 0.005, 0.02), "#26307c", "#161c50", lt, 0.6); }
  else { box(p, R(-0.38, top - 0.02, 0.38, top + 0.12, 0.03), cap[0], cap[1], lt, 0.5); p.poly(R(-0.38, top - 0.01, 0.38, top + 0.04, 0.008), rib, 5); box(p, R(-0.5, top - 0.06, 0.5, top + 0.005, 0.02), cap[0], cap[1], lt, 0.7); }
};
// ---------------------------------------------------------------- THE BEE (her middle = 0, 0; 1 wide): broad, low, boxy, square sunglasses, short flat wings, no sting
const drawBee = (p: Pen, b: Bee, lt: number) => {
  const g = p.g, fl = 0.22 * Math.sin(b.wing * 1.05);
  for (const sd of [-1, 1]) { g.save(); g.translate(M(sd * 0.36), -M(0.2)); g.scale(sd, 1); g.rotate(-(0.32 + fl)); const W = R(-0.04, -0.06, 0.34, 0.2, 0.05); p.gradFill(W, "#f4ffff", "#9adcf4", lt, 0.4); p.clip(W, () => p.poly(R(0.0, -0.1, 0.16, 0.04, 0.02), rgba("#5ab4e0", 0.5), 0)); p.poly(W, null, I); g.restore(); }
  for (const sd of [-1, 1]) { p.poly(Z([[sd * 0.15, 0.24], [sd * 0.13, 0.36], [sd * 0.29, 0.38], [sd * 0.29, 0.31], [sd * 0.22, 0.3], [sd * 0.23, 0.24]]), "#4a2a5c", 5); }
  for (const sd of [-1, 1]) box(p, R(sd * 0.22 - 0.11, -0.375, sd * 0.22 + 0.11, -0.28, 0.025), "#5a3270", "#341a4a", lt, 0.2, 5.5);
  const Q = R(-0.48, -0.32, 0.48, 0.29, 0.1, 10); p.shadedFill(Q, "#ffe256", "#f29a1c", lt, M(0.95), 0.3);
  p.clip(Q, () => { p.poly(R(-0.6, -0.4, 0.6, -0.215, 0.001), "#4a2a5c", 6); p.poly(R(-0.6, -0.4, 0.6, -0.3, 0.001), "#ffb62a", 6); for (const sd of [-1, 1]) p.poly(R(sd * 0.47 - 0.055, -0.225, sd * 0.47 + 0.055, 0.35, 0.001), "#4a2a5c", 6); glow(p, -M(0.16), -M(0.22), M(0.34), "#fffbd0", 0.5); });
  rim(p, Q, lt, "rgba(255,253,226,0.85)"); p.poly(Q, null, I);
  const x0 = 0.055 * b.look, y0 = -0.03 * b.nod;
  for (const sd of [-1, 1]) p.poly(R(x0 + sd * 0.3 - 0.05, y0 - 0.095, x0 + sd * 0.3 + 0.05, y0 - 0.045, 0.02), rgba("#ff6a4a", 0.55), 0);
  { const gy = y0 + 0.095 + b.glass; for (const sd of [-1, 1]) { const q = R(x0 + sd * 0.185 - 0.158, gy - 0.1, x0 + sd * 0.185 + 0.158, gy + 0.095, 0.025); p.poly(q, "#2a1650", 6.5); p.clip(q, () => { const s = x0 + sd * 0.185 + 0.05 * b.look; p.poly(Z([[s - 0.13, gy + 0.11], [s - 0.02, gy + 0.11], [s - 0.1, gy - 0.12], [s - 0.21, gy - 0.12]]), "#a45aff", 0); p.poly(Z([[s + 0.03, gy + 0.11], [s + 0.07, gy + 0.11], [s - 0.01, gy - 0.12], [s - 0.05, gy - 0.12]]), rgba("#ffd0ff", 0.7), 0); }); p.poly(q, null, 6.5); } p.poly(R(x0 - 0.05, gy + 0.01, x0 + 0.05, gy + 0.065, 0.01), "#2a1650", 5);
    for (const sd of [-1, 1]) p.poly(R(x0 + sd * 0.185 - 0.1, gy + 0.115 + 0.035 * b.brow * (sd > 0 ? 1 : 0.2), x0 + sd * 0.185 + 0.1, gy + 0.147 + 0.035 * b.brow * (sd > 0 ? 1 : 0.2), 0.008), "#4a2a5c", 3); }
  const my = -M(y0 - 0.1), mx = M(x0 * 1.15); if (b.mouth === "o") p.poly(R(x0 - 0.045, y0 - 0.14, x0 + 0.045, y0 - 0.075, 0.02), KY_PAL.oMouth, 5); else if (b.mouth === "sigh") p.stroke(thru([mx - M(0.07), my + M(0.015)], [mx, my - M(0.02)], [mx + M(0.07), my + M(0.015)], 12), 12); else if (b.mouth === "half") p.stroke(thru([mx - M(0.08), my + M(0.006)], [mx + M(0.01), my + M(0.014)], [mx + M(0.09), my - M(0.022)], 12), 12); else p.stroke([[mx - M(0.075), my], [mx + M(0.075), my]], 12);
};
// ---------------------------------------------------------------- A BLOCK OF AIR (its middle = 0, 0; 2 x 2)
const drawBlk = (p: Pen, face: number, awake: number, lt: number, warm: boolean, word = "") => { const Q = R(-1, -1, 1, 1, 0.14), c: Two = warm ? ["#fff8e4", "#f0b888"] : ["#d8f6ff", "#58b4ea"]; p.shadedFill(Q, c[0], c[1], lt, M(1.9), 0.3); p.clip(Q, () => { p.poly(R(-1.2, -1.2, 1.2, -0.7, 0.001), rgba(warm ? "#d8886a" : "#4a9ad8", 0.6), 0); p.poly(Z([[-0.86, 0.1], [-0.86, 0.84], [-0.2, 0.84], [-0.42, 0.62], [-0.64, 0.6], [-0.64, 0.1]]), "rgba(255,255,255,0.85)", 0); }); p.poly(Q, null, 11); if (word) txt(p, word, 0, 0.0, 1.45, "#1c4a9a", 1.5);
  if (face) { for (const sd of [-1, 1]) { eye(p, M(sd * 0.36), -M(0.12), M(0.27), M(0.27), [-0.8 * awake, 0.1], 1 - awake > 0.5 ? 1 : 0, "#9ad4f0", 11, 0.6, 0); p.poly(R(sd * 0.36 - 0.24, 0.52 + 0.12 * awake, sd * 0.36 + 0.24, 0.62 + 0.12 * awake, 0.02), "#2a6ab0", 5); } if (awake > 0.4) p.poly(R(-0.11, -0.5, 0.11, -0.34, 0.05), KY_PAL.oMouth, 8); else p.stroke([[-M(0.18), -M(-0.42)], [M(0.18), -M(-0.42)]], 24); } };
// ---------------------------------------------------------------- THE STARS + THE BOARDS
const starQ = (r: number, n: number, dip: number, seed: number): P2[] => { const o: P2[] = []; for (let i = 0; i < n * 2; i++) { const an = (i / (n * 2)) * Math.PI * 2, q = i % 2 ? dip : 1 - 0.16 * hash2(i, seed); o.push([M(r * q * Math.cos(an)), M(r * q * Math.sin(an))]); } return o; };
const drawStar = (p: Pen) => { p.poly(starQ(1, 13, 0.7, 4), "#ff5a5a", 9); p.poly(starQ(0.86, 13, 0.7, 4), "#ff9a3a", 0); p.poly(starQ(0.68, 13, 0.72, 4), "#ffd24a", 0); p.poly(starQ(0.46, 13, 0.74, 4), "#fff0a8", 0); };
const plateQ = (p: Pen, w: number, h: number, c: [string, string], ed: string, lt: number, ink = 9) => { p.poly(R(-w, -h - 0.035, w, h - 0.03, 0.05), INK, ink); p.poly(R(-w, -h - 0.03, w, h - 0.03, 0.05), ed, 0); const q = R(-w, -h, w, h, 0.05); p.gradFill(q, c[0], c[1], lt, 0.5); p.poly(q, null, ink); };
/** a sign on two broad flat straps: lines [text, size, colour, y], w / h = half sizes */
const drawSign = (p: Pen, w: number, h: number, L: [string, number, string, number][], c: Two, ed: string, lt: number, straps = true) => { if (straps) for (const sd of [-1, 1]) p.poly(R(sd * 0.2 - 0.05, h - 0.05, sd * 0.2 + 0.05, h + 1.6, 0.001), "#c4781e", 7); plateQ(p, w, h, c, ed, lt, 9); const q = R(-w + 0.045, -h + 0.045, w - 0.045, h - 0.045, 0.03); p.stroke([...q, q[0]], 5, rgba("#ffffff", 0.55)); for (const [s, z, col, y] of L) txt(p, s, 0, y, z, col, 2 * w - 0.16); };
const drawCount = (p: Pen, v: number, blue: boolean, lt: number) => { for (const sd of [-1, 1]) p.poly(R(sd * 0.2 - 0.045, 0.15, sd * 0.2 + 0.045, 1.6, 0.001), "#c4781e", 7); plateQ(p, 0.56, 0.24, ["#ffd65a", "#f0962a"], "#a8481e", lt, 9); const F1 = R(-0.5, -0.06, 0.5, 0.19, 0.025); p.poly(F1, "#2a1650", 6); const s = v >= 1000 ? `${Math.floor(v / 1000)},${String(v % 1000).padStart(3, "0")}` : String(v); txt(p, s, 0, 0.066, 0.235, blue ? "#7ac8ff" : "#d89aff", 0.94); txt(p, v === 1 ? "BOUNCE" : "BOUNCES", 0, -0.148, 0.125, "#5a1a3a", 0.94); };
/** the walls of the block of light: 0 back, 1 the header with its word, 2 the foot, 3 left, 4 right */
const drawWall = (p: Pen, k: number, lt: number) => { const c: Two = ["#fffbe0", "#ffce5a"]; if (k === 0) { const Q = R(-0.66, -0.05, 0.66, 1.05, 0.03); p.gradFill(Q, "#fff4b8", "#ffb43c", lt, 0.4); p.poly(Q, null, 8); return; } const Q = k === 1 ? R(-0.74, -0.13, 0.74, 0.13, 0.05) : k === 2 ? R(-0.74, -0.08, 0.74, 0.08, 0.05) : R(-0.075, -0.6, 0.075, 0.6, 0.04); p.shadedFill(Q, c[0], c[1], lt, M(0.9), 0.35); p.clip(Q, () => { if (k > 1) p.poly(k === 2 ? R(-0.8, -0.1, 0.8, -0.045, 0.001) : R(0.035, -0.7, 0.1, 0.7, 0.001), "#f0a030", 0); }); p.poly(Q, null, 9); if (k === 1) txt(p, "SUNLIGHT", 0, 0, 0.2, "#c43a2c", 1.3); };
/** the sunbeam platform: two broad steps of light */
const drawBeam = (p: Pen, lt: number) => { const A = R(-0.95, -0.02, 0.95, 0.6, 0.03); p.gradFill(A, "#ffe27a", "#f0962e", lt, 0.4); p.clip(A, () => { for (let i = -3; i <= 3; i++) p.poly(R(i * 0.28 - 0.1, 0.08, i * 0.28 + 0.1, 0.46, 0.02), "#ffb84a", 0); p.poly(R(-1, 0.52, 1, 0.62, 0.001), "#fff6c4", 6); }); p.poly(A, null, 8); };
const drawBeam2 = (p: Pen, lt: number) => { const A = R(-1.0, -0.17, 1.0, 0.03, 0.03); p.gradFill(A, "#fff2b0", "#ffb23a", lt, 0.4); p.clip(A, () => { p.poly(R(-1.1, -0.2, 1.1, -0.095, 0.001), "#e0701e", 0); p.poly(R(-1.1, -0.03, 1.1, 0.05, 0.001), "#fffbe0", 5); }); p.poly(A, null, 8); };
/** the giant stamp: one broad low block; under it the ink pad */
const drawStamp = (p: Pen, lt: number) => { const A = R(-0.54, -0.36, 0.54, 0, 0.03); p.shadedFill(A, "#ffd45a", "#e08a22", lt, M(0.9), 0.35); p.clip(A, () => { p.poly(R(-0.7, -0.4, 0.7, -0.285, 0.001), "#2f7cf4", 7); p.poly(R(-0.7, -0.055, 0.7, 0.02, 0.001), "#fff0a8", 5); }); p.poly(A, null, I + 2); const L0 = R(-0.38, -0.255, 0.38, -0.085, 0.02); p.poly(L0, "#3a1a4a", 6); txt(p, "BRAIN", 0, -0.17, 0.15, "#ffd84a", 0.68); };
const drawPad = (p: Pen, lt: number) => { const A = R(-0.66, 0, 0.66, 0.16, 0.03); p.gradFill(A, "#3a5ad8", "#1c2c88", lt, 0.4); p.clip(A, () => p.poly(R(-0.8, 0.1, 0.8, 0.2, 0.001), "#7ab8ff", 5)); p.poly(A, null, I + 2); };

export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = t * 30, B = camOf(id, F(t), cam), lt = lightOf(cam), q = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, 100) : v)), sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
  for (const h of felsAt(f)) { const { p: P, s: S, roll, ...r } = h; card(out, B, "fel|" + q({ ...r, sq: rk(h.sq, 40), look: h.look.map((v) => rk(v, 12)), lid: rk(h.lid, 12), blue: rk(h.blue, 10) }), P, [-0.74, -0.05, 0.74, 1.3], roll, S, (p) => sqz(p, rk(h.sq, 40), () => drawFel(p, h, lt)), h.s > 0.3 ? 1.15 : 1.3, 0); }
  const b = beeAt(f); if (b) { const { p: P, s: S, roll, ...r } = b; card(out, B, "bee|" + q({ ...r, wing: rk(Math.sin(b.wing * 1.05), 8), sq: rk(b.sq, 40) }), P, [-0.86, -0.56, 0.86, 0.7], roll, S, (p) => sqz(p, rk(b.sq, 40), () => drawBee(p, b, lt)), 1.15, 0); }
  for (const k of blocksAt(f)) card(out, B, "blk|" + q([k.sq, k.face, k.awake, id]), at(k.p, k.dx, 0, 0), [-1.25, -1.2, 1.25, 1.2], 0, k.h, (p) => sqz(p, k.sq, () => drawBlk(p, k.face, k.awake, lt, id === 6)), 1, 0);
  if (id === 3) { const g = f - BEAT.pop, O = PL.light, pu = 1 + 0.02 * Math.sin(f * 1.9) * smooth((f - 108) / 12) + 0.05 * smooth((f - 125) / 4), s = g < 0 ? 0 : k1(g, [[0, 0.7], [2.5, 1.12], [5, 0.98], [8, 1.03], [20, 1.0]]);
    if (g < 1) card(out, B, "wall0", at(O, 0, 0.94 - 0.5 * pu, -0.04), [-0.76, -0.12, 0.76, 1.12], 0, pu, (p) => drawWall(p, 0, lt), 1, 0); if (s > 0) card(out, B, "star", at(O, 0, 1.05, -0.5), [-1.06, -1.06, 1.06, 1.06], 0.05 * Math.sin(g * 0.2), 1.05 * s, (p) => drawStar(p), 1, 0);
    const u = g < 0 ? 0 : g + 1; if (u < 12) for (const [k, x, y, dx, dy, r] of [[1, 0, 1.52, 0.0, 0.34, 0.03], [2, 0, 0.42, 0, -0.34, -0.03], [3, -0.68, 0.96, -0.3, 0.02, 0.05], [4, 0.68, 0.96, 0.3, 0.02, -0.05]]) card(out, B, "wall" + k, at(O, x * pu + dx * u, 0.97 + (y - 0.97) * pu + dy * u, 0.12 + (k < 3 ? 0.02 : 0)), k < 3 ? [-0.8, -0.2, 0.8, 0.2] : [-0.12, -0.66, 0.12, 0.66], r * u, 1, (p) => drawWall(p, k, lt), 1, 0); }
  if (id === 4) { const y = beamAt(f), O = PL.air; card(out, B, "beam", at(O, 0, y, -0.02), [-1.0, -0.06, 1.0, 0.66], 0, 1, (p) => drawBeam(p, lt), 1, 0); card(out, B, "beam2", at(O, 0, y, 0.12), [-1.05, -0.22, 1.05, 0.08], 0, 1, (p) => drawBeam2(p, lt), 1, 0); const a = ring(f, BEAT.bump, 0.5, 4, 0.8) + ring(f, BEAT.land, 1, 5, 0.75); "AIR".split("").forEach((w, i) => card(out, B, `air|${w}|${rk(a, 30)}`, at(O, (i - 1) * 0.5, 1.93 + 0.02 * Math.sin(f * 0.2 + i * 2) + 0.09 * a * (i === 1 ? 1 : 0.6), -0.4), [-1.25, -1.2, 1.25, 1.2], (i - 1) * -0.06 + 0.12 * a * (i - 1), 0.215, (p) => sqz(p, 0.1 * a, () => drawBlk(p, 0, 0, lt, false, w)), 1, 0));}
  if (id === 6 || id === 7) { const v = countAt(f), O = id === 6 ? PL.pin : PL.max; card(out, B, `count|${v}|${id}`, at(O, 0, id === 6 ? 2.27 : 2.46, -0.05), [-0.66, -0.34, 0.66, 1.7], 0, (id === 6 ? 0.94 : 1.08) * countPop(f), (p) => drawCount(p, v, id === 6, lt), 1, 0); }
  if (id === 9 || id === 10) { const u = turnAt(f), k = Math.max(0.06, Math.abs(Math.cos(u * Math.PI))), two = u > 0.5, pop = 1 + (id === 10 ? ring(f, BEAT.stamp + 3, 0.09, 4, 0.85) : ring(f, BEAT.nobody + 3, 0.05, 4, 0.85)); const L: [string, number, string, number][] = id === 9 ? (two ? [["NOBODY HERE", 0.2, "#c42c3e", 0]] : [["EYE OFFICE", 0.22, "#0f5a6a", 0]]) : two ? [["BLUE!", 0.36, "#ffffff", 0]] : [["SKY = ?", 0.29, "#5a1a4a", 0]], c: Two = id === 9 ? (two ? ["#ffe9c0", "#ffc070"] : ["#fff6dc", "#ffd890"]) : two ? ["#4aa8ff", "#1c4ad0"] : ["#ffe9b0", "#ffb84a"], h = id === 9 ? 0.17 : 0.24; const O = id === 9 ? PL.eye : PL.brain; card(out, B, `sign|${two}|${rk(k, 40)}`, at(O, 0, id === 9 ? 1.82 : 1.9, -0.3), [-0.86, -0.4, 0.86, 1.2], 0, pop, (p) => { for (const sd of [-1, 1]) p.poly(R(sd * 0.2 - 0.05, 0, sd * 0.2 + 0.05, 1.6, 0.001), "#c4781e", 7); const g = p.g; g.save(); g.scale(1, k); drawSign(p, id === 9 ? 0.72 : 0.64, h, L, c, two && id === 10 ? "#12307c" : "#b8502a", lt, false); g.restore(); }, 1, 0); }
  if (id === 10) { const O = PL.brain, y = stampY(f); card(out, B, "stamp", at(O, 0.3, y, 0.0), [-0.62, -0.42, 0.62, 0.06], 0, 1, (p) => drawStamp(p, lt), 1, 0); card(out, B, "pad", at(O, 0.3, 0.0, -0.03), [-0.72, -0.05, 0.72, 0.22], 0, 0.86, (p) => drawPad(p, lt), 1, 0); }
  if (id === 13) card(out, B, "list", at(PL.door, 0, 2.065 + listAt(f), 0.06), [-0.72, -0.3, 0.72, 1.8], 0.02 * Math.sin((f - 584) * 0.5) * Math.exp(-Math.max(0, f - 584) / 8) * (f > 583 ? 1 : 0), 0.87, (p) => drawSign(p, 0.62, 0.215, [["NOT ON", 0.17, "#c42c3e", 0.088], ["THE LIST", 0.17, "#c42c3e", -0.092]], ["#fff6dc", "#ffd890"], "#b8502a", lt), 1, 0);
  void lerp; void clamp01; return out;
};
