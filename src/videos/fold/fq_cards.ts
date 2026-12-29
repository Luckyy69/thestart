// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: THE GUINEA PIG (judge), THE MOON, THE SKYSCRAPER, THE PAPER (block with a face, layers), the labels, the mat.
// A card = an anchor (in the frame of the cards), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, FQ_PAL, Prop, Face, propsAt, tiltAt, at } from "./story";
import { P2, UM, rrect, thru, rgba, glow, WHITE, inkScaled, lightOf, camOf, F } from "./fq_kit";
import { CamB, ndc, visH } from "./fq_cam";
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
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, FQ_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? FQ_PAL.oMouth : col, 0);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017) * Math.sin(u * 6)]); } st(q); }
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else if (m === "bliss") st(thru([mx - M(0.075 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.075 * k), my - M(0.012)], 16));
  else st(thru([mx - M(0.1 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012)], 16));
};


/** ANY FACE: two big round-square eyes, two broad flat brows, a closed mouth. ex / ey = the eyes, r = their half size, my = the mouth (m) */
const faceD = (p: Pen, F: Face, o: { ex: number; ey: number; r: number; my: number; mk?: number; lidC: string; brow: string; ck?: string; bw?: number }) => {
  const { ex, ey, r } = o, bw = o.bw ?? 0.24; for (const sd of [-1, 1]) {
    if (o.ck) p.poly(R(sd * (ex + r * 0.95) - r * 0.5, ey - r * 1.75, sd * (ex + r * 0.95) + r * 0.5, ey - r * 1.2, r * 0.18), rgba(o.ck, Math.min(0.9, 0.55 * F.blush)), 0);
    eye(p, M(sd * ex), -M(ey), M(r), M(r * 1.04), F.look, F.lid, o.lidC, 6.5, 0.6, F.happy, INK);
    if (F.lid < 0.88 && F.happy < 0.5) { const by = ey + r * (1.22 + 0.24 * F.brow), t = r * 0.32 * F.slant * -sd, h = r * bw; p.poly(Z([[sd * ex - r * 0.95, by - t], [sd * ex + r * 0.95, by + t], [sd * ex + r * 0.95, by + t + h], [sd * ex - r * 0.95, by - t + h]]), o.brow, 4.5); } }
  const k = (o.mk ?? 1) * F.mk, mx = M(0.04 * r * 6 * F.look[0] * 0.3), my = -M(o.my); if (F.mouth === "frown") p.stroke(thru([mx - M(0.1 * k), my + M(0.014)], [mx, my - M(0.024 * k)], [mx + M(0.1 * k), my + M(0.014)], 16), 13, INK); else if (F.mouth === "tight") p.stroke([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]], 13, INK); else mouthL(p, F.mouth, mx, my, k, INK, 13);
};
const band = (p: Pen, Q: P2[], x0: number, y0: number, x1: number, y1: number, c: string, a = 1) => p.clip(Q, () => p.poly(R(x0, y0, x1, y1, 0.001), rgba(c, a), 0));
type G<K> = Extract<Prop, { k: K }>;
// ---------------------------------------------------------------- THE GUINEA PIG (feet = 0; .66 broad, .5 high): low, square, three broad colours, the red sash of the judge
const drawPig = (p: Pen, m: G<"pig">, lt: number) => {
  const W = 0.33, H = 0.49, C = ["#8a4a30", "#fff0d8", "#e8923a"], D = ["#4e2430", "#d8a890", "#a8502a"], e = m.ear * 0.05;
  for (const sd of [-1, 1]) box(p, R(sd * 0.19 - 0.09, 0, sd * 0.19 + 0.09, 0.06, 0.02), "#ffb0a0", "#c8685a", lt, 0.12, 6);
  for (const sd of [-1, 1]) { const g = p.g; g.save(); g.translate(M(sd * 0.27), -M(0.44)); g.rotate(sd * (0.28 + 2.2 * e)); box(p, R(-0.075, -0.03, 0.075, 0.1, 0.03), sd < 0 ? C[0] : C[2], sd < 0 ? D[0] : D[2], lt, 0.14, 6); p.poly(R(-0.04, 0.0, 0.04, 0.066, 0.015), "#ff9c8c", 0); g.restore(); }
  const Q = R(-W, 0.035, W, H, 0.085, 10); p.shadedFill(Q, C[1], D[1], lt, M(0.6), 0.3); p.clip(Q, () => { const L = Z([[-0.5, 0], [-0.13, 0], [-0.17, 0.2], [-0.09, 0.34], [-0.12, 0.6], [-0.5, 0.6]]), O = Z([[0.5, 0], [0.12, 0], [0.16, 0.2], [0.1, 0.34], [0.13, 0.6], [0.5, 0.6]]); p.shadedFill(L, C[0], D[0], lt, M(0.5), 0.3); p.shadedFill(O, C[2], D[2], lt, M(0.5), 0.3);
    p.poly(R(-0.5, -0.1, 0.5, 0.085, 0.001), rgba("#4a2440", 0.28), 0); p.poly(R(-0.5, 0.085, 0.5, 0.165, 0.001), "#e23a4e", 6); p.poly(R(-0.5, 0.085, 0.5, 0.106, 0.001), "#9a1f44", 0); p.poly(R(-0.5, 0.142, 0.5, 0.153, 0.001), "#ffd05a", 0); }); rim(p, Q, lt, "rgba(255,232,180,0.8)"); p.poly(Q, null, I);
  p.poly(R(0.165, 0.072, 0.262, 0.17, 0.012), "#ffcf4a", 5); p.poly(R(0.19, 0.097, 0.237, 0.145, 0.005), "#e8803a", 0);
  faceD(p, m.face, { ex: 0.148, ey: 0.375, r: 0.082, my: 0.21, mk: 0.7, lidC: "#d88a5a", brow: "#4e2430", ck: "#ff7a7a", bw: 0.26 }); p.poly(R(-0.046, 0.262, 0.046, 0.306, 0.014), "#ff8a86", 5);
};
// ---------------------------------------------------------------- THE MOON (middle = 0; 1 broad, .94 high): one single softly squared disc
const drawMoon = (p: Pen, m: G<"moon">, lt: number) => {
  const Q: P2[] = []; for (let i = 0; i < 96; i++) { const a = (i / 96) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), n = 2 / 3.3; Q.push([M(0.5 * Math.sign(c) * Math.pow(Math.abs(c), n)), -M(0.47 * Math.sign(s) * Math.pow(Math.abs(s), n))]); }
  p.shadedFill(Q, "#ffe68a", "#f0a848", lt, M(0.9), 0.28); p.clip(Q, () => { glow(p, -M(0.2), -M(0.24), M(0.42), "#fffbd8", 0.55); for (const [x, y, w, h] of [[-0.35, 0.3, 0.15, 0.1], [0.27, 0.34, 0.2, 0.09], [-0.36, -0.27, 0.19, 0.11], [0.34, -0.22, 0.14, 0.13], [0.02, -0.36, 0.17, 0.08], [0.44, 0.1, 0.1, 0.1], [-0.02, 0.4, 0.11, 0.06]] as number[][]) { p.poly(R(x - w / 2, y - h / 2, x + w / 2, y + h / 2, 0.022), "#eeb04e", 0); p.poly(R(x - w / 2, y - h / 2, x + w / 2, y - h / 2 + h * 0.3, 0.012), "#fff0a8", 0); } }); rim(p, Q, lt, "rgba(255,252,224,0.9)"); p.poly(Q, null, I + 0.6);
  faceD(p, m.face, { ex: 0.165 + 0.05 * 0, ey: 0.07, r: 0.098 * m.big, my: -0.155, mk: 1.05, lidC: "#f6c05a", brow: "#c47a2c", ck: "#ff7a5a", bw: 0.26 });
};
// ---------------------------------------------------------------- THE SKYSCRAPER (foot = 0; 1.5 broad, 3.9 high): broad, flat roof, no spire; two big windows are its eyes
const TH = 3.9;
const drawTower = (p: Pen, m: G<"tower">, lt: number) => {
  const Q = R(-0.75, -0.2, 0.75, TH, 0.02); p.gradFill(Q, "#5fb4e8", "#3a5cc0", lt, 0.5); p.clip(Q, () => { for (let j = 0; j < 14; j++) for (let i = -3; i <= 3; i++) { const y = TH - 0.34 - j * 0.27, x = i * 0.205; if (y < TH - 0.42 && y > TH - 1.5 && Math.abs(i) < 4) continue; p.poly(R(x - 0.07, y - 0.09, x + 0.07, y + 0.09, 0.01), (i * 3 + j * 5 + 40) % 4 ? "#ffd884" : "#bfe8ff", 4.5); } p.poly(R(-0.8, TH - 1.66, 0.8, TH - 1.58, 0.001), "#ffd884", 5); p.poly(R(-0.8, TH - 0.2, 0.8, TH - 0.14, 0.001), "#ffd884", 4.5); band(p, Q, -0.75, -0.2, -0.66, TH, "#ffffff", 0.22); }); rim(p, Q, lt, "rgba(255,230,180,0.7)"); p.poly(Q, null, I + 0.6);
  box(p, R(-0.86, TH - 0.03, 0.86, TH + 0.1, 0.015), "#ffb858", "#d8643a", lt, 0.9); box(p, R(-0.45, TH + 0.1, 0.35, TH + 0.26, 0.015), "#ee6a4a", "#b03448", lt, 0.5);
  faceD(p, m.face, { ex: 0.28, ey: TH - 0.86, r: 0.185, my: TH - 1.32, mk: 1.5, lidC: "#4a8ad4", brow: "#223a86", ck: "#ff7a8a", bw: 0.26 });
};
// ---------------------------------------------------------------- PAPER as a card: a broad flat-topped block of layers (foot = 0), its top as a flat strip
const paperB = (p: Pen, w: number, h: number, n: number, dep: number, lt: number) => {
  const T0 = Z([[-w / 2, h], [w / 2, h], [w / 2 - dep * 0.9, h + dep], [-w / 2 + dep * 0.9, h + dep]]); p.gradFill(T0, "#8accff", "#5aa8f4", lt, 0.4); p.clip(T0, () => { for (let i = -6; i <= 6; i++) p.stroke([[M((i * w) / 13), -M(h)], [M(((i * w) / 13) * (1 - (1.8 * dep) / w)), -M(h + dep)]], 3, "#c4e8ff"); p.stroke([[-M(w), -M(h + dep * 0.52)], [M(w), -M(h + dep * 0.52)]], 3, "#c4e8ff"); }); p.poly(T0, null, I);
  const Q = R(-w / 2, 0, w / 2, h, 0.012); p.poly(Q, "#2f78dc", 0); p.clip(Q, () => { const e = Math.min(0.03, (h / n) * 0.3); for (let i = 0; i < n; i++) { const y1 = h - (i * h) / n, y0 = h - ((i + 1) * h) / n; p.poly(R(-w, y0, w, y1 - e, 0.001), i % 2 ? "#2768cc" : "#3a86ea", 0); p.poly(R(-w, y1 - e, w, y1, 0.001), i ? "#a8d8ff" : "#f4fbff", 0); if (i) p.stroke([[-M(w), -M(y1)], [M(w), -M(y1)]], 2.6, "#143a86"); } }); rim(p, Q, lt, "rgba(230,246,255,0.7)"); p.poly(Q, null, I);
};
const drawPaper = (p: Pen, m: G<"paper">, lt: number) => { paperB(p, m.w, m.h, m.n, m.dep, lt); if (m.face) { const h = m.h, r = Math.min(0.14, h * 0.24), Q = R(-0.2 - r * 2, h * 0.13, 0.2 + r * 2, h * 0.87, 0.05); void Q; faceD(p, m.face, { ex: r * 1.75, ey: h * 0.55, r, my: h * 0.2, mk: Math.max(0.6, h * 1.7), lidC: "#1f58b4", brow: "#143a86", ck: "#ff8aa0", bw: 0.3 }); } };
/** 1, 2, 4, 8 layers, every one with a face of its own */
const LC: [string, string, string][] = [["#3a86ea", "#1f58b4", "#143a86"], ["#ffcf4a", "#e88a2a", "#9a4a1a"], ["#ff6a54", "#c8344a", "#7a1a3a"], ["#3fd0a6", "#14907e", "#0c5a5c"]];
const drawStack = (p: Pen, m: G<"stack">, lt: number) => {
  let y = 0; const w = m.w; m.g.forEach((g, i) => { const h = m.lh * g; if (h < 0.004) return; const [a, b, c] = LC[i % 4], Q = R(-w / 2, y, w / 2, y + h, Math.min(0.02, h * 0.3)); p.shadedFill(Q, a, b, lt, M(1.3), 0.25); p.clip(Q, () => p.poly(R(-w, y + h - 0.02 * g, w, y + h, 0.001), rgba("#ffffff", 0.55), 0)); p.poly(Q, null, I); if (g > 0.6) { const F = m.faces[i], G0 = p.g, dx = [-0.02, 0.2, -0.24, 0.1, -0.12, 0.26, -0.28, 0.04][i % 8]; G0.save(); G0.translate(M(dx), 0); G0.translate(0, -M(y + h / 2)); G0.scale(1, Math.min(1.1, g)); faceD(p, F, { ex: 0.13, ey: 0.018, r: 0.056, my: -0.056, mk: 0.5, lidC: b, brow: c, ck: "#ff7a8a", bw: 0.3 }); G0.restore(); } y += h; });
  const T0 = Z([[-w / 2, y], [w / 2, y], [w / 2 - 0.07, y + 0.05], [-w / 2 + 0.07, y + 0.05]]); p.poly(T0, m.g.length > 1 ? "#ffe6a0" : "#8accff", I);
};
// ---------------------------------------------------------------- LABELS + the mat
const LBC: Record<string, [string, string, string, string]> = { sun: ["#fff6c8", "#ffc83a", "#b8501e", "#33206a"], mint: ["#d8fff0", "#4fd8b0", "#0f7a72", "#123a5c"], red: ["#ff9a7a", "#e23a44", "#8a1a3c", "#fffbe8"], blue: ["#bfe4ff", "#3a86ea", "#1c3f96", "#ffffff"] };
export const labelW = (s: string) => Math.max(0.74, [...s].reduce((a, c) => a + (c === " " ? 0.13 : /[1!]/.test(c) ? 0.22 : c === "x" ? 0.27 : 0.315), 0.26));
const drawLabel = (p: Pen, m: G<"label">, lt: number) => { const w = labelW(m.text) / 2, [a, b, e, t] = LBC[m.c]; p.poly(R(-w, -0.32, w, 0.24, 0.05), e, 8); const Q = R(-w, -0.27, w, 0.28, 0.05); p.gradFill(Q, a, b, lt, 0.5); p.poly(Q, null, 8); p.poly(R(-w + 0.045, -0.225, w - 0.045, 0.235, 0.03), null, 4.5); txt(p, m.text, 0, 0.004, 0.43, t, 2 * w - 0.16); };
const drawMat = (p: Pen, lt: number) => { p.poly(R(-0.6, -0.03, 0.6, 0.36, 0.02), "#7a1f3c", 7); const Q = R(-0.6, 0.0, 0.6, 0.38, 0.02); p.gradFill(Q, "#ff7a5a", "#d8344a", lt, 0.4); p.poly(Q, null, 7); { const q = R(-0.53, 0.055, 0.53, 0.325, 0.012); p.stroke([...q, q[0]], 6, "#ffd86a"); } txt(p, "HELLO", 0, 0.19, 0.24, "#fff6d8", 0.94); };

export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = Math.round(t * 3e4) / 1e3, B = camOf(id, F(t), cam), lt = lightOf(cam), q = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, 100) : v)), sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
  for (const m of propsAt(f)) {
    const { p: P, s, roll, key: _k, ...r } = m; void _k; const key = "fq|" + q({ ...r, sq: rk(m.sq, 100) });
    if (m.k === "pig") card(out, B, key, at(P, 0, m.hop, 0), [-0.48, -0.06, 0.48, 0.66], roll, s, (p) => sqz(p, m.sq, () => drawPig(p, m, lt)), 1, tiltAt(f) > 0.02 ? 0 : undefined);
    if (m.k === "moon") card(out, B, key, P, [-0.62, -0.6, 0.62, 0.6], roll, s, (p) => sqz(p, m.sq, () => drawMoon(p, m, lt)));
    if (m.k === "tower") card(out, B, key, P, [-0.95, 1.2, 0.95, TH + 0.36], roll, s, (p) => sqz(p, m.sq, () => drawTower(p, m, lt)));
    if (m.k === "paper") card(out, B, key, P, [-m.w * 0.62, -0.05, m.w * 0.62, m.h * 1.3 + m.dep + 0.08], roll, s, (p) => sqz(p, m.sq, () => drawPaper(p, m, lt)), 1, 0);
    if (m.k === "stack") { const H = m.g.reduce((a, b) => a + b * m.lh, 0); card(out, B, key, P, [-m.w * 0.6, -0.05, m.w * 0.6, H * 1.15 + 0.14], roll, s, (p) => sqz(p, m.sq, () => drawStack(p, m, lt)), 1, 0); }
    if (m.k === "label") { const w = labelW(m.text) / 2 + 0.08; card(out, B, key, P, [-w, -0.4, w, 0.36], roll, s, (p) => drawLabel(p, m, lt)); }
    if (m.k === "mat") card(out, B, key, P, [-0.68, -0.08, 0.68, 0.46], roll, s, (p) => sqz(p, m.sq, () => drawMat(p, lt)));
  }
  return out;
};
