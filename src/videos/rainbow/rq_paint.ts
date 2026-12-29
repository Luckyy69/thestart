// OWNER: lead (sets). The painter for the skies and boards of "Nobody else can see YOUR rainbow": metres (y up) on one canvas each, in the film's own ink.
import * as THREE from "three";
import { canvasTex } from "./rq_pkit";
import { NOINK } from "../bridge/ink";
type G = CanvasRenderingContext2D;
export const INKC = "#241232";
/** a painter in metres: x0 = the left edge, y0 = the bottom */
export class Pt {
  constructor(public g: G, public w: number, public h: number, public k: number, public x0 = 0, public y0 = 0) { g.lineJoin = "round"; g.lineCap = "round"; }
  X = (x: number) => (x - this.x0) * this.k; Y = (y: number) => this.h * this.k - (y - this.y0) * this.k;
  lg(y0: number, y1: number, c: string[]) { const q = this.g.createLinearGradient(0, this.Y(y0), 0, this.Y(y1)); c.forEach((v, i) => q.addColorStop(i / (c.length - 1), v)); return q; }
  fill(c: string | string[], y0: number, y1: number) { this.g.fillStyle = typeof c === "string" ? c : this.lg(y0, y1, c); }
  r(x0: number, y0: number, x1: number, y1: number, c: string | string[] | null, ink = 0.012, rad = 0.02) { const g = this.g; g.beginPath(); g.roundRect(this.X(x0), this.Y(y1), (x1 - x0) * this.k, (y1 - y0) * this.k, Math.min(rad, (x1 - x0) / 2, (y1 - y0) / 2) * this.k); if (c) { this.fill(c, y0, y1); g.fill(); } if (ink) { g.lineWidth = ink * this.k; g.strokeStyle = INKC; g.stroke(); } }
  p(q: [number, number][], c: string | string[], ink = 0.012, close = true) { const g = this.g; g.beginPath(); let a = 1e9, b = -1e9; q.forEach(([x, y], i) => { a = Math.min(a, y); b = Math.max(b, y); if (i) g.lineTo(this.X(x), this.Y(y)); else g.moveTo(this.X(x), this.Y(y)); }); if (close) g.closePath(); this.fill(c, a, b); g.fill(); if (ink) { g.lineWidth = ink * this.k; g.strokeStyle = INKC; g.stroke(); } }
  /** everything under a line y(x) */
  under(f: (x: number) => number, c: string[], ink = 0.012, yb = this.y0 - 1) { const n = 240, q: [number, number][] = [[this.x0 - 0.2, yb]]; for (let i = 0; i <= n; i++) { const x = this.x0 - 0.2 + ((this.w + 0.4) * i) / n; q.push([x, f(x)]); } q.push([this.x0 + this.w + 0.2, yb]); const g = this.g; let b = -1e9; q.forEach(([, y]) => (b = Math.max(b, y))); g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(this.X(x), this.Y(y)) : g.moveTo(this.X(x), this.Y(y)))); g.closePath(); this.fill(c, Math.max(yb, this.y0), b); g.fill(); if (ink) { g.beginPath(); q.slice(1, -1).forEach(([x, y], i) => (i ? g.lineTo(this.X(x), this.Y(y)) : g.moveTo(this.X(x), this.Y(y)))); g.lineWidth = ink * this.k; g.strokeStyle = INKC; g.stroke(); } }
  glow(x: number, y: number, r: number, c: string, a: number) { const g = this.g, q = g.createRadialGradient(this.X(x), this.Y(y), 0, this.X(x), this.Y(y), r * this.k); q.addColorStop(0, c + Math.round(a * 255).toString(16).padStart(2, "0")); q.addColorStop(1, c + "00"); g.fillStyle = q; g.fillRect(0, 0, this.w * this.k, this.h * this.k); }
}
const tex = (key: string, w: number, h: number, k: number, x0: number, y0: number, draw: (p: Pt) => void, repeat = false, smear = 0) => canvasTex("rq" + key, Math.round(w * k), Math.round(h * k), (g) => {
  if (!smear) { draw(new Pt(g, w, h, k, x0, y0)); return; }
  const c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k); draw(new Pt(c.getContext("2d")!, w, h, k, x0, y0)); const n = 36; for (let i = 0; i < n; i++) { const d = ((i / (n - 1) - 0.5) * smear * k); g.globalAlpha = 1 / (i + 1); g.drawImage(c, d, 0); g.drawImage(c, d + (d > 0 ? -c.width : c.width), 0); } g.globalAlpha = 1;
}, repeat);
/** a flat picture w x h metres, its lower left corner at (x, y) */
export const pic = (parent: THREE.Object3D, map: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { clear?: boolean; order?: number; gain?: number } = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: !!o.clear, depthWrite: !o.clear, fog: false, color: new THREE.Color().setScalar(o.gain ?? 1.06) })); m.position.set(x + w / 2, y + h / 2, z); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = o.order ?? 0; parent.add(m); return m; };

/** a soft light patch in the shape of a window (additive) */
export const patchTex = () => canvasTex("rqpatch", 256, 256, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 256, 256); g.filter = "blur(9px)"; g.fillStyle = "#fff"; g.fillRect(34, 34, 188, 188); g.filter = "none"; });
export const barTex = () => canvasTex("rqbar", 256, 8, (g) => { const q = g.createLinearGradient(0, 0, 256, 0); for (let i = 0; i <= 16; i++) { const u = i / 16, v = Math.round(255 * Math.pow(Math.sin(u * Math.PI), 2)); q.addColorStop(u, `rgb(${v},${v},${v})`); } g.fillStyle = q; g.fillRect(0, 0, 256, 8); });
/** an additive quad for the two above */
export const lightQuad = (parent: THREE.Object3D, map: THREE.Texture, col: string, order = 5) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, color: new THREE.Color(col) })); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; parent.add(m); return m; };

type Q2 = [number, number][];

export type SkyK = "gold" | "rose" | "teal" | "eve" | "rain";
const rv = (q: string[]) => q.slice().reverse();
/** [sky top .. horizon], the flat rain sheets, the glow over the hills */
const SK: Record<SkyK, { s: string[]; cl: string[]; gl: string }> = {
  gold: { s: ["#2a1c78", "#3c2a98", "#5a3cb4", "#a05cb8", "#ffae78"], cl: ["#4a34a8", "#6a48bc"], gl: "#ffc060" },
  rose: { s: ["#6a1e80", "#a8308c", "#e8588c", "#ff8c84", "#ffd08a"], cl: ["#8a2a8c", "#d04a90"], gl: "#ffe08a" },
  teal: { s: ["#0c3a70", "#105a88", "#1a8a9c", "#5cc4a4", "#e8f0a0"], cl: ["#124c7c", "#1f7a98"], gl: "#f8ffb0" },
  eve: { s: ["#5a2478", "#9a3678", "#e8604e", "#ff9a40", "#ffd860"], cl: ["#7a2c78", "#c84a68"], gl: "#fff08a" },
  rain: { s: ["#241868", "#38248c", "#5434ac", "#7a48c4", "#a868d0"], cl: ["#30207c", "#5a3ab4"], gl: "#d090ff" },
};
export const skyTex = (k: SkyK) => tex("sky" + k, 10, 10.5, 150, -5, -3.5, (p) => {
  const c = SK[k], g = p.g; g.fillStyle = p.lg(-0.4, 5.6, rv(c.s)); g.fillRect(0, 0, p.w * p.k, p.h * p.k); p.glow(-1.0, 1.1, 4.4, c.gl, 0.5);
  // the rain hangs in broad flat sheets, one behind the other, with nearly straight, gently wavy lower edges
  for (const [y, a, w, ph, al, i] of [[5.3, 0.09, 0.9, 0, 0.8, 0], [4.35, 0.08, 1.2, 1.7, 0.62, 1], [3.5, 0.07, 0.8, 3.1, 0.6, 0]] as number[][]) { g.globalAlpha = al; const q: Q2 = [[-5.2, 8]]; for (let j = 0; j <= 80; j++) { const x = -5.2 + (10.4 * j) / 80; q.push([x, y + a * Math.sin(x * w + ph) + a * 0.5 * Math.sin(x * w * 2.7 + ph * 2) + 0.05 * x]); } q.push([5.2, 8]); p.p(q, c.cl[i], 0); g.globalAlpha = al * 0.55; const e = q.slice(1, 82); p.p([...e, ...e.slice().reverse().map(([a2, b2]): [number, number] => [a2, b2 + 0.035])], c.s[3], 0); } g.globalAlpha = 1;
  for (const [x, y, w, h, a] of [[-2.9, 2.75, 3.2, 0.2, 0.6], [2.6, 2.95, 3.4, 0.2, 0.55], [0.4, 2.35, 3.0, 0.16, 0.5]] as number[][]) { g.globalAlpha = a; const q: Q2 = []; for (let i = 0; i <= 40; i++) { const u = i / 40; q.push([x - w / 2 + w * u, y + h * 0.5 + 0.04 * Math.sin(u * 9 + x)]); } for (let i = 40; i >= 0; i--) { const u = i / 40; q.push([x - w / 2 + w * u + 0.25, y - h * 0.5 + 0.03 * Math.sin(u * 7 + y)]); } p.p(q, c.cl[1], 0); } g.globalAlpha = 1;
});
// ---------------------------------------------------------------- THE HILLS: three layers, each one repeating picture PERIOD metres wide
export const PERIOD = 6.4, LAND_H = [2.4, 2.4, 2.2];
type LC = { b: string[]; hi: string; ln: string; roof: string[]; wall: string[] };
const LAND: Record<SkyK, LC[]> = {
  gold: [{ b: ["#4a8ab8", "#3a5a9c"], hi: "#8ac0c8", ln: "#5a6ab0", roof: ["#c84a6a", "#7a2a5a"], wall: ["#f0c8a0", "#c890a0"] }, { b: ["#1fae90", "#0f6a72"], hi: "#8fdc78", ln: "#0f7a78", roof: ["#ff7a4a", "#b8304a"], wall: ["#fff0d0", "#f0b890"] }, { b: ["#4fca68", "#118058"], hi: "#d8ea58", ln: "#1a9a60", roof: ["#ff5a5a", "#b02850"], wall: ["#fff4dc", "#ffc890"] }],
  rose: [{ b: ["#c86ab0", "#8a4898"], hi: "#ffa8b0", ln: "#a858a8", roof: ["#ffd070", "#d87a4a"], wall: ["#ffe0d0", "#e898a8"] }, { b: ["#4aa89a", "#4a5a90"], hi: "#ffc890", ln: "#3a7a90", roof: ["#ffb03a", "#d05a3a"], wall: ["#ffeadc", "#f0a8a0"] }, { b: ["#8acc5a", "#2a8a6a"], hi: "#ffe07a", ln: "#4aa860", roof: ["#ffb83a", "#d8603a"], wall: ["#fff0dc", "#ffb898"] }],
  teal: [{ b: ["#3aa4c8", "#24689c"], hi: "#8ae0d0", ln: "#2a80a8", roof: ["#ff8a6a", "#b8406a"], wall: ["#e8f8d8", "#90c8c0"] }, { b: ["#1cb8a0", "#0c6a80"], hi: "#b0f090", ln: "#108a88", roof: ["#ffc04a", "#d8703a"], wall: ["#fbffe0", "#b8e0b0"] }, { b: ["#4adc94", "#0f8a78"], hi: "#f0ff8a", ln: "#1aa880", roof: ["#ff7a5a", "#c03860"], wall: ["#fffce0", "#d0f0a8"] }],
  eve: [{ b: ["#d87a6a", "#8a4a88"], hi: "#ffc070", ln: "#b05a78", roof: ["#8a3a78", "#5a2464"], wall: ["#ffd8a0", "#e08a78"] }, { b: ["#a8b048", "#4a7a58"], hi: "#ffe068", ln: "#6a8a48", roof: ["#c83a5a", "#7a2458"], wall: ["#ffecc0", "#ffb070"] }, { b: ["#d0d048", "#3f9250"], hi: "#fff080", ln: "#78a840", roof: ["#d8405a", "#8a2858"], wall: ["#fff0c8", "#ffc070"] }],
  rain: [{ b: ["#6a4cc0", "#4a34a0"], hi: "#9a78e0", ln: "#5a40b0", roof: ["#8a58d0", "#5a38a8"], wall: ["#b898f0", "#8060c8"] }, { b: ["#5a44b8", "#3a2c90"], hi: "#8a70e0", ln: "#4a38a8", roof: ["#a050c0", "#6a3098"], wall: ["#c8a8f8", "#8a68d0"] }, { b: ["#4a70b0", "#34408c"], hi: "#8aa8f0", ln: "#4058a0", roof: ["#a050c0", "#6a3098"], wall: ["#c8a8f8", "#8a68d0"] }],
};
const W0 = (2 * Math.PI) / PERIOD;
/** the edge of a layer (m above its foot), repeating */
export const edgeY = (l: number, x: number) => (l === 0 ? 1.75 + 0.3 * Math.sin(W0 * x + 0.4) + 0.13 * Math.sin(3 * W0 * x + 1) : l === 1 ? 1.7 + 0.2 * Math.sin(W0 * x + 2.6) + 0.1 * Math.sin(2 * W0 * x + 0.6) : 1.45 + 0.1 * Math.sin(W0 * x + 4.4) + 0.05 * Math.sin(3 * W0 * x));
/** a broad square croft with a flat-pitched coloured roof */
const croft = (p: Pt, x: number, y: number, k: number, c: LC, ink: number) => { p.r(x - 0.4 * k, y - 0.25 * k, x + 0.4 * k, y + 0.34 * k, rv(c.wall), ink, 0.01); p.r(x - 0.4 * k, y - 0.25 * k, x + 0.4 * k, y + 0.05 * k, "#3a2a7a30", 0); for (const s of [-0.24, 0.24]) { p.r(x + (s - 0.095) * k, y + 0.07 * k, x + (s + 0.095) * k, y + 0.24 * k, ["#ffa83a", "#fff0a0"], ink * 0.8, 0.005); p.r(x + (s - 0.012) * k, y + 0.07 * k, x + (s + 0.012) * k, y + 0.24 * k, INKC, 0); } p.p([[x - 0.52 * k, y + 0.31 * k], [x + 0.52 * k, y + 0.31 * k], [x + 0.36 * k, y + 0.56 * k], [x - 0.36 * k, y + 0.56 * k]], rv(c.roof), ink); p.p([[x - 0.42 * k, y + 0.45 * k], [x + 0.42 * k, y + 0.45 * k], [x + 0.4 * k, y + 0.48 * k], [x - 0.4 * k, y + 0.48 * k]], "#ffffff40", 0); };
/** a long low wall of square stones that follows a line */
const dyke = (p: Pt, y: (x: number) => number, h: number, w: number, c: string[], ink: number) => { const n = Math.round(PERIOD / w); for (let i = 0; i < n; i++) { const x = (i * PERIOD) / n, yy = y(x + w / 2); p.r(x, yy, x + PERIOD / n, yy + h * (0.86 + 0.24 * ((i * 7) % 3) / 2), c[(i * 5) % 3], ink, 0.02); } };
export const landTex = (k: SkyK, l: number) => { const H = LAND_H[l], K = [260, 300, 400][l]; return tex(`land${k}${l}`, PERIOD, H, K, 0, 0, (p) => {
  const c = LAND[k][l], ink = [0.011, 0.012, 0.012][l], y = (x: number) => edgeY(l, x); if (l) for (const [x, s] of (l === 1 ? [[1.1, 0.62], [3.6, 0.7], [5.1, 0.55]] : [[2.1, 0.72], [5.3, 0.8]]) as number[][]) croft(p, x, y(x) - 0.06, s, c, ink);
  p.under(y, [c.b[1], c.b[0]], ink, 0); const g = p.g, clipTo = (fn: () => void) => { g.save(); g.beginPath(); g.moveTo(p.X(-1), p.Y(-1)); for (let i = 0; i <= 200; i++) { const x = (PERIOD * i) / 200; g.lineTo(p.X(x), p.Y(y(x) - ink * 0.6)); } g.lineTo(p.X(PERIOD + 1), p.Y(-1)); g.closePath(); g.clip(); fn(); g.restore(); };
  clipTo(() => { // long flat fields of low light along the slope, folds of the hill
    g.globalAlpha = 0.85; for (const [x0, w, d] of [[0.3, 1.5, 0.07], [2.7, 1.2, 0.1], [4.6, 1.3, 0.06], [1.5, 1.1, 0.42], [3.9, 1.4, 0.5]] as number[][]) { const q: Q2 = []; for (let i = 0; i <= 14; i++) { const x = x0 + (w * i) / 14; q.push([x, y(x) - d]); } for (let i = 14; i >= 0; i--) { const x = x0 - 0.16 + (w * i) / 14; q.push([x, y(x) - d - 0.12 - 0.03 * Math.sin(i * 0.4)]); } p.p(q, c.hi, 0); } g.globalAlpha = 1;
    for (const [d, m, ph] of [[0.62, 2, 1], [1.05, 1, 3]] as number[][]) { g.globalAlpha = 0.5; p.under((x) => y(x) * 0.5 + 0.86 - d + 0.05 * Math.sin(m * W0 * x + ph), [c.b[1], c.ln], ink * 0.8, 0); g.globalAlpha = 1; } });
  if (l === 1) dyke(p, (x) => y(x) - 0.42 + 0.06 * Math.sin(W0 * 2 * x + 2), 0.085, 0.13, [c.wall[1], c.hi, c.wall[0]], ink * 0.8);
  if (l === 2) dyke(p, (x) => y(x) - 0.34 + 0.05 * Math.sin(W0 * 2 * x), 0.13, 0.19, [c.wall[1], c.wall[0], c.hi], ink);
}, true); };
/** the bank he hides behind: a broad low hill right behind BEAN, its edge almost straight */
export const HIDE_W = 5, HIDE_H = 1.5, hideY = (x: number) => 0.93 + 0.035 * Math.sin(x * 1.5 + 0.8) + 0.012 * Math.sin(x * 4.1);
export const hideTex = (k: SkyK) => tex("hide" + k, HIDE_W, HIDE_H, 560, -HIDE_W / 2, 0, (p) => { const c = LAND[k][2], g = p.g; p.under(hideY, [c.b[1], c.b[0]], 0.011, 0); g.globalAlpha = 0.8; for (const [x0, w, d] of [[-1.5, 0.9, 0.05], [0.05, 0.62, 0.05], [0.95, 0.9, 0.06]] as number[][]) { const q: Q2 = []; for (let i = 0; i <= 14; i++) { const x = x0 + (w * i) / 14; q.push([x, hideY(x) - d]); } for (let i = 14; i >= 0; i--) { const x = x0 - 0.08 + (w * i) / 14; q.push([x, hideY(x) - d - 0.06]); } p.p(q, c.hi, 0); } g.globalAlpha = 1;
  p.under((x) => hideY(x) - 0.26 + 0.02 * Math.sin(x * 2.2), ["#2a7a50", "#8ab048"], 0.01, 0); { const n = 34; for (let i = 0; i < n; i++) { const x = -2.5 + (i * 5) / n, y = hideY(x) - 0.36; p.r(x, y, x + 5 / n, y + 0.1 + 0.02 * ((i * 7) % 3), [["#e8a878", "#ffe0a8"], ["#c88088", "#f0b890"], ["#d89868", "#ffd090"]][(i * 5) % 3], 0.009, 0.014); } } p.under((x) => hideY(x) * 0.4 + 0.12, ["#2a6a50", "#6a9a48"], 0.01, 0); });
/** THE RAIL: the top of the low stone wall in front of every picture, painted in widths of the picture (y 0 = its top edge; the words stand on the dark course -.02 .. -.155); it repeats sideways */
export const RAIL_W = 1.24, RAIL_H = 0.56, RAIL_UP = 0.05;
type RC = { cap: string[]; band: string[]; st: string[][]; gr: string[]; gr2: string[]; hi: string; fl: string[] };
const RAIL: Record<SkyK, RC> = {
  gold: { cap: ["#ffe8c8", "#c8a0c0"], band: ["#2a3a72", "#1a2450"], st: [["#8a90c8", "#5c5c9c"], ["#a89cc8", "#7068a4"], ["#7ab0b8", "#48788c"]], gr: ["#4fca68", "#118058"], gr2: ["#1fa870", "#0c6458"], hi: "#d8ea58", fl: ["#ffffff", "#b88aff"] }, rose: { cap: ["#fff0d8", "#ffa8a8"], band: ["#7a2468", "#521a50"], st: [["#d88ac0", "#9a589c"], ["#f0a0b0", "#b868a0"], ["#a888c8", "#6c589c"]], gr: ["#8acc5a", "#2a8a6a"], gr2: ["#4aa870", "#206a68"], hi: "#ffe07a", fl: ["#fff0f8", "#ff9ae0"] },
  teal: { cap: ["#f8ffd8", "#8ad8c0"], band: ["#0e4a68", "#0a304c"], st: [["#5ab8c8", "#2f7898"], ["#88ccb8", "#4a8c98"], ["#6aa8d0", "#3c6c9c"]], gr: ["#4adc94", "#0f8a78"], gr2: ["#1cb088", "#0c6470"], hi: "#f0ff8a", fl: ["#ffffff", "#c0a0ff"] }, eve: { cap: ["#fff0b8", "#ffa868"], band: ["#6a2450", "#48183e"], st: [["#d8886a", "#985068"], ["#f0a868", "#b86a60"], ["#b87898", "#784a7c"]], gr: ["#d0d048", "#3f9250"], gr2: ["#7aa848", "#2a6a50"], hi: "#fff080", fl: ["#fff8e0", "#e098ff"] },
  rain: { cap: ["#e0c8ff", "#9a78e8"], band: ["#2c1c78", "#1e1256"], st: [["#7a58d0", "#4c349c"], ["#9068d8", "#5c40a8"], ["#6a70d8", "#4048a0"]], gr: ["#6a54c8", "#40309a"], gr2: ["#4c3cac", "#2c2078"], hi: "#a890ff", fl: ["#e8d8ff", "#8ad0ff"] },
};
export const railTex = (k: SkyK) => tex("rail" + k, RAIL_W, RAIL_H, 1500, -RAIL_W / 2, RAIL_UP - RAIL_H, (p) => {
  const c = RAIL[k], n = 8, w = RAIL_W / n, ink = 0.0042, V = (2 * Math.PI) / RAIL_W, g = p.g; p.r(-0.7, -0.33, 0.7, -0.01, c.band, 0);
  for (let i = -1; i <= n; i++) { const x = -RAIL_W / 2 + i * w, h = 0.003 * ((((i + n) % n) * 5) % 3); p.r(x, -0.034, x + w, 0.002 + h, rv(c.cap), ink, 0.007); p.r(x + 0.02, -0.006 + h, x + w - 0.05, -0.001 + h, "#ffffff70", 0, 0.002); }
  p.r(-0.7, -0.6, 0.7, -0.034, rv(c.band), ink, 0.001); g.globalAlpha = 0.13; for (let i = -1; i <= n; i++) { const x = -RAIL_W / 2 + (i + 0.5) * w; p.r(x + 0.006, -0.146, x + w - 0.006, -0.044, "#ffffff", 0, 0.008); } g.globalAlpha = 1;
  for (let i = -1; i <= n; i++) { const x = -RAIL_W / 2 + i * w, q = c.st[((i + n) % n * 5) % 3]; p.r(x, -0.262, x + w, -0.156, rv(q), ink, 0.012); p.r(x + 0.014, -0.178, x + w - 0.045, -0.169, "#ffffff48", 0, 0.004); }
  for (let i = -1; i <= n; i++) { const x = -RAIL_W / 2 + (i + 0.5) * w, q = c.st[((i + n) % n * 7 + 1) % 3]; p.r(x, -0.36, x + w, -0.262, rv(q), ink, 0.012); p.r(x + 0.014, -0.283, x + w - 0.06, -0.275, "#ffffff38", 0, 0.004); }
  p.under((x) => -0.312 + 0.011 * Math.sin(V * 2 * x + 1) + 0.005 * Math.sin(V * 5 * x), rv(c.gr), ink, -0.6); g.globalAlpha = 0.8; for (const [x, l, y] of [[-0.5, 0.26, -0.345], [-0.02, 0.2, -0.335], [0.3, 0.24, -0.35]] as number[][]) p.p([[x, y], [x + l, y + 0.006], [x + l - 0.05, y - 0.026], [x - 0.05, y - 0.03]], c.hi, 0); g.globalAlpha = 1;
  p.under((x) => -0.425 + 0.012 * Math.sin(V * x + 3) + 0.005 * Math.sin(V * 4 * x), rv(c.gr2), ink, -0.6);
  for (let i = 0; i < 9; i++) { const x = -0.56 + i * 0.137, y = [-0.385, -0.47, -0.4][i % 3] + 0.006 * (i % 2), s = i % 3 === 1 ? 0.03 : 0.024, q = c.fl[i % 2]; for (const [a, b] of [[-1, 0], [1, 0], [0, 0.62], [0, -0.62]]) p.r(x + a * s * 0.95 - s * 0.62, y + b * s - s * 0.36, x + a * s * 0.95 + s * 0.62, y + b * s + s * 0.36, q, 0.003, 0.006); p.r(x - s * 0.45, y - s * 0.3, x + s * 0.45, y + s * 0.3, "#ffc42e", 0.003, 0.004); }
}, true);
/** the wall of drops far away: tidy rows of broad soft squares */
export const dropWallTex = () => tex("dropwall", 1.0, 1.0, 420, 0, 0, (p) => { const g = p.g; g.clearRect(0, 0, 2000, 2000); for (const [x, y, a] of [[0.06, 0.08, 0.5], [0.56, 0.08, 0.4], [0.06, 0.58, 0.4], [0.56, 0.58, 0.5]]) { g.globalAlpha = a; p.r(x, y, x + 0.38, y + 0.36, ["#4a34a8", "#9a7ae8"], 0.008, 0.07); g.globalAlpha = a * 0.8; p.p([[x + 0.05, y + 0.2], [x + 0.05, y + 0.31], [x + 0.17, y + 0.31], [x + 0.13, y + 0.27], [x + 0.09, y + 0.26], [x + 0.08, y + 0.2]], "#ffffff", 0); } g.globalAlpha = 1; }, true);
/** THE HILLSIDE of the meadow of many bows: two broad steps of grass one behind the other (metres of the subject plane) */
export const TERR_W = 4;
export const terrY = (l: number, x: number) => (l === 0 ? 1.6 + 0.03 * Math.sin(x * 2.1 + 1) - 0.62 * (1 - 1 / (1 + Math.exp(-(x + 0.62) * 9))) : l === 2 ? 0.52 + 0.4 / (1 + Math.exp((x + 0.28) * 9)) + 0.02 * Math.sin(x * 3) : 1.62 + 0.6 * Math.exp(-(((x - 0.52) / 0.62) ** 4)));
export const terrTex = (k: SkyK, l: number) => tex(`terr${k}${l}`, TERR_W, 2.6, 420, -TERR_W / 2, 0, (p) => { const c = LAND[k][l === 1 ? 1 : 2], y = (x: number) => terrY(l, x), g = p.g; p.under(y, [c.b[1], c.b[0]], 0.012, 0); g.globalAlpha = 0.85; for (const [x0, w, d] of (l === 2 ? [[-1.2, 0.7, 0.06], [-0.1, 0.6, 0.06], [0.7, 0.7, 0.07], [-0.5, 0.7, 0.3]] : l ? [[0.2, 0.6, 0.06]] : [[-0.3, 0.75, 0.06], [0.72, 0.7, 0.07], [0.3, 0.5, 0.2], [-0.4, 0.6, 0.62], [1.2, 0.6, 0.3]]) as number[][]) { const q: Q2 = []; for (let i = 0; i <= 14; i++) { const x = x0 + (w * i) / 14; q.push([x, y(x) - d]); } for (let i = 14; i >= 0; i--) { const x = x0 - 0.1 + (w * i) / 14; q.push([x, y(x) - d - 0.07]); } p.p(q, c.hi, 0); } g.globalAlpha = 1;
  if (!l) { p.under((x) => 0.62 + 0.05 * Math.sin(x * 1.7), [c.b[1], c.ln], 0.011, 0); const n = 24; for (let i = 0; i < n; i++) { const x = -2 + (i * 4) / n, yy = 0.5 + 0.05 * Math.sin(x * 1.7); p.r(x, yy, x + 4 / n, yy + 0.1 + 0.02 * ((i * 7) % 3), [c.wall[1], c.wall[0], c.hi][(i * 5) % 3], 0.01, 0.018); } } });
