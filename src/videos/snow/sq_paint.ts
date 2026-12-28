// OWNER: lead (sets). The painter for the skies and boards of "Snow EATS sound": metres (y up) on one canvas each, in the film's own ink.
import * as THREE from "three";
import { canvasTex } from "./sq_pkit";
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
const tex = (key: string, w: number, h: number, k: number, x0: number, y0: number, draw: (p: Pt) => void, repeat = false, smear = 0) => canvasTex("sq" + key, Math.round(w * k), Math.round(h * k), (g) => {
  if (!smear) { draw(new Pt(g, w, h, k, x0, y0)); return; }
  const c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k); draw(new Pt(c.getContext("2d")!, w, h, k, x0, y0)); const n = 36; for (let i = 0; i < n; i++) { const d = ((i / (n - 1) - 0.5) * smear * k); g.globalAlpha = 1 / (i + 1); g.drawImage(c, d, 0); g.drawImage(c, d + (d > 0 ? -c.width : c.width), 0); } g.globalAlpha = 1;
}, repeat);
/** a flat picture w x h metres, its lower left corner at (x, y) */
export const pic = (parent: THREE.Object3D, map: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { clear?: boolean; order?: number; gain?: number } = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: !!o.clear, depthWrite: !o.clear, fog: false, color: new THREE.Color().setScalar(o.gain ?? 1.06) })); m.position.set(x + w / 2, y + h / 2, z); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = o.order ?? 0; parent.add(m); return m; };

/** a soft light patch in the shape of a window (additive) */
export const patchTex = () => canvasTex("sqpatch", 256, 256, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 256, 256); g.filter = "blur(9px)"; g.fillStyle = "#fff"; g.fillRect(34, 34, 188, 188); g.filter = "none"; });
export const barTex = () => canvasTex("sqbar", 256, 8, (g) => { const q = g.createLinearGradient(0, 0, 256, 0); for (let i = 0; i <= 16; i++) { const u = i / 16, v = Math.round(255 * Math.pow(Math.sin(u * Math.PI), 2)); q.addColorStop(u, `rgb(${v},${v},${v})`); } g.fillStyle = q; g.fillRect(0, 0, 256, 8); });
/** an additive quad for the two above */
export const lightQuad = (parent: THREE.Object3D, map: THREE.Texture, col: string, order = 5) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, color: new THREE.Color(col) })); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; parent.add(m); return m; };

type Q2 = [number, number][];
export type SkyK = "blue" | "melt" | "night" | "morn" | "dusk";
/** [sky top .. horizon], far ridge, near ridge, snow on them, cloud sheet, glow */
const SK: Record<SkyK, { s: string[]; far: string[]; near: string[]; cap: string[]; cl: string; gl: string }> = {
  blue: { s: ["#2b2f9c", "#4e4fc8", "#8a72dc", "#f09a9c", "#ffc27a"], far: ["#8f86e4", "#c79ad8"], near: ["#5a55c0", "#8a70cc"], cap: ["#d8ccff", "#ffd6c8"], cl: "#7a74e0", gl: "#ffb05a" },
  melt: { s: ["#4a9ae8", "#86c4f4", "#ffd9a0", "#ffc468", "#ffb04a"], far: ["#d89ac0", "#ffc08a"], near: ["#9a78c8", "#e0948c"], cap: ["#fff0d8", "#ffe0a0"], cl: "#bfe0fa", gl: "#fff0a0" },
  night: { s: ["#082a4a", "#0c4a6a", "#14707e", "#2a9a90", "#6cc8a8"], far: ["#1c6a84", "#3a9a98"], near: ["#0e4864", "#1c6c7e"], cap: ["#8ae0d8", "#58b8b8"], cl: "#127084", gl: "#9affd8" },
  morn: { s: ["#e86aa4", "#ff94ac", "#ffb8a0", "#ffd88a", "#ffe9a8"], far: ["#e08ac8", "#ffb4a8"], near: ["#a860b8", "#e07a9c"], cap: ["#ffeae0", "#ffd0b0"], cl: "#ffb0bc", gl: "#fff4c0" },
  dusk: { s: ["#4a3aa8", "#8456c4", "#d878b8", "#ff9c8c", "#ffc878"], far: ["#a878d0", "#f09ab0"], near: ["#6e50b4", "#a868b4"], cap: ["#f0d0ff", "#ffd0c0"], cl: "#9a68cc", gl: "#ffc070" },
};
/** broad mountains with cut-off tops: a polyline as y(x) */
const ridge = (q: Q2) => (x: number) => { if (x <= q[0][0]) return q[0][1]; for (let i = 0; i < q.length - 1; i++) if (x < q[i + 1][0]) return q[i][1] + ((q[i + 1][1] - q[i][1]) * (x - q[i][0])) / (q[i + 1][0] - q[i][0]); return q[q.length - 1][1]; };
export const skyTex = (k: SkyK) => tex("sky" + k, 10, 10.5, 170, -5, -3.5, (p) => {
  const c0 = SK[k], rv = (q: string[]) => q.slice().reverse(), c = { ...c0, s: rv(c0.s), far: rv(c0.far), near: rv(c0.near), cap: rv(c0.cap) }, g = p.g; g.fillStyle = p.lg(-0.2, 6.4, c.s); g.fillRect(0, 0, p.w * p.k, p.h * p.k); p.glow(1.2, 1.4, 4.2, c.gl, 0.55);
  // flat cloud sheets, one layer over the other, low over the ridges; the sky for the words stays calm
  for (const [x, y, w, h, a] of [[-3.1, 3.1, 3.4, 0.22, 0.5], [2.6, 3.35, 3.2, 0.2, 0.45], [-2.2, 2.75, 3.0, 0.2, 0.55], [2.3, 2.85, 3.6, 0.24, 0.55], [-3.6, 6.1, 3, 0.26, 0.35], [3.4, 5.8, 3.4, 0.24, 0.35]] as number[][]) { g.globalAlpha = a; const q: Q2 = []; for (let i = 0; i <= 40; i++) { const u = i / 40; q.push([x - w / 2 + w * u, y + h * 0.5 + 0.05 * Math.sin(u * 9 + x)]); } for (let i = 40; i >= 0; i--) { const u = i / 40; q.push([x - w / 2 + w * u + 0.25, y - h * 0.5 + 0.03 * Math.sin(u * 7 + y)]); } p.p(q, c.cl, 0); } g.globalAlpha = 1;
  const F: Q2 = [[-5.2, 2.0], [-4.2, 2.85], [-3.3, 2.9], [-2.4, 2.1], [-1.7, 2.35], [-0.9, 2.95], [0.1, 3.0], [1.0, 2.2], [1.8, 2.05], [2.7, 2.8], [3.7, 2.82], [5.2, 1.7]], N: Q2 = [[-5.2, 1.6], [-3.9, 1.75], [-3.0, 2.1], [-2.1, 2.05], [-1.0, 1.5], [0.2, 1.35], [1.2, 1.7], [2.2, 2.0], [3.1, 1.95], [4.2, 1.4], [5.2, 1.3]];
  const rd = (q: Q2, body: string[], d: number) => { const y = ridge(q); p.under(y, c.cap, 0.02); p.under((x) => y(x) - d - 0.14 * Math.sin(x * 2.7 + d * 9) - 0.06 * Math.sin(x * 6.1), body, 0.012); };
  rd(F, c.far, 0.36); rd(N, c.near, 0.24);
  // broad layered firs far away and the lights of the valley
  for (let i = 0; i < 11; i++) { const x = -4.7 + i * 0.95, y = 0.95 + 0.12 * Math.sin(i * 2.3); for (let j = 0; j < 3; j++) p.p([[x - 0.44 + j * 0.09, y + j * 0.18], [x + 0.44 - j * 0.09, y + j * 0.18], [x + 0.3 - j * 0.08, y + 0.26 + j * 0.18], [x - 0.3 + j * 0.08, y + 0.26 + j * 0.18]], [c.near[0], c.near[1]], 0.01); }
  p.under((x) => 0.95 + 0.05 * Math.sin(x * 1.7), [c.near[1], c.cap[0]], 0.014);
});
/** THE RAIL: the low front in every picture, painted in widths of the picture (x -.6 .. .6; y 0 = the top edge, the words stand on -.02 .. -.155) */
export type RailK = "blue" | "hush" | "roofs" | "cut" | "inn" | "grid" | "shaft" | "dorm" | "melt" | "night" | "frost" | "gate" | "ice" | "bounce" | "tuck" | "full";
type RC = { cap: string[]; band: string[]; low: string[]; low2: string[]; gold: string; mark: string; kind: "tracks" | "carpet" | "ice" | "panel" };
const RAIL: Record<RailK, RC> = {
  blue: { cap: ["#fff0e6", "#b9b0fa"], band: ["#2c2f7e", "#1c1e58"], low: ["#c9bcff", "#7c78e4"], low2: ["#8f86ee", "#4c4cb8"], gold: "#ffb45e", mark: "#5a58c8", kind: "tracks" }, hush: { cap: ["#e8ecff", "#9aa8f4"], band: ["#202a72", "#141a4c"], low: ["#a4b0fa", "#5c68d4"], low2: ["#6c78e0", "#3a42a4"], gold: "#c89ae8", mark: "#4450b8", kind: "tracks" },
  roofs: { cap: ["#fff0e6", "#b9b0fa"], band: ["#7a2440", "#4a1434"], low: ["#c9bcff", "#7c78e4"], low2: ["#8f86ee", "#4c4cb8"], gold: "#ffb45e", mark: "#5a58c8", kind: "tracks" }, cut: { cap: ["#cfeaff", "#8ab4f8"], band: ["#1f3a96", "#152468"], low: ["#5a80e0", "#3450b8"], low2: ["#ffb45a", "#e8783a"], gold: "#ffd884", mark: "#8ab8ff", kind: "panel" },
  inn: { cap: ["#ffe08a", "#f0982e"], band: ["#5a1c54", "#361238"], low: ["#e8505a", "#a82c50"], low2: ["#ffc95a", "#ee8a2c"], gold: "#ffe08a", mark: "#2456c8", kind: "carpet" }, grid: { cap: ["#d4f0ff", "#86bcf4"], band: ["#1f3a96", "#152468"], low: ["#6a96ec", "#3a5cc4"], low2: ["#3a5cc4", "#24409c"], gold: "#ffd884", mark: "#ffb84a", kind: "panel" },
  shaft: { cap: ["#ffe08a", "#f0982e"], band: ["#1d5a72", "#123c54"], low: ["#5cc4d8", "#2a86ac"], low2: ["#2a86ac", "#1c5c88"], gold: "#ffe08a", mark: "#ff8a7a", kind: "panel" }, dorm: { cap: ["#ffc890", "#c8705a"], band: ["#3c2468", "#261648"], low: ["#7a4ab0", "#4c2e88"], low2: ["#4c2e88", "#321e62"], gold: "#ffc070", mark: "#ff9a7a", kind: "carpet" },
  melt: { cap: ["#fff6d0", "#f0b0a8"], band: ["#7a2f68", "#521e50"], low: ["#f6c0b0", "#c884bc"], low2: ["#d890b8", "#9060b0"], gold: "#ffe27a", mark: "#a860a8", kind: "tracks" }, night: { cap: ["#c8fff4", "#6cc8cc"], band: ["#0e4058", "#08283e"], low: ["#58b4bc", "#267c98"], low2: ["#3490a4", "#185a7a"], gold: "#8af0d8", mark: "#145a78", kind: "ice" },
  frost: { cap: ["#c8fff4", "#6cc8cc"], band: ["#0e4058", "#08283e"], low: ["#4aa4b4", "#1f6c8c"], low2: ["#2a7c98", "#144c6c"], gold: "#8af0d8", mark: "#8af0d8", kind: "panel" }, gate: { cap: ["#d8fff8", "#78d0d4"], band: ["#123a66", "#0a2444"], low: ["#3f9cc8", "#1f5c98"], low2: ["#2a78b0", "#143e74"], gold: "#ffd884", mark: "#ffd884", kind: "ice" },
  ice: { cap: ["#fff4e8", "#ffb0b8"], band: ["#8a2a64", "#5a1a4c"], low: ["#ffc4c0", "#d886c8"], low2: ["#e89ac8", "#9a68c8"], gold: "#ffe07a", mark: "#b860b0", kind: "ice" }, bounce: { cap: ["#fff4e8", "#ffb0b8"], band: ["#1f6a74", "#124454"], low: ["#ffc4c0", "#d886c8"], low2: ["#e89ac8", "#9a68c8"], gold: "#ffe07a", mark: "#b860b0", kind: "ice" },
  tuck: { cap: ["#fff0ee", "#d8b4f4"], band: ["#4a2478", "#301654"], low: ["#e4c4f8", "#a084e4"], low2: ["#ac8ce8", "#6c54bc"], gold: "#ffb87a", mark: "#7a58c0", kind: "tracks" }, full: { cap: ["#fff0ee", "#d8b4f4"], band: ["#2c2f7e", "#1c1e58"], low: ["#e4c4f8", "#a084e4"], low2: ["#ac8ce8", "#6c54bc"], gold: "#ffb87a", mark: "#7a58c0", kind: "tracks" },
};
export const RAIL_W = 1.24, RAIL_H = 0.56, RAIL_UP = 0.05;
export const railTex = (k: RailK) => tex("rail" + k, RAIL_W, RAIL_H, 1500, -RAIL_W / 2, RAIL_UP - RAIL_H, (p) => {
  const c0 = RAIL[k], rv = (q: string[]) => q.slice().reverse(), c = { ...c0, cap: rv(c0.cap), band: rv(c0.band), low: rv(c0.low), low2: rv(c0.low2) }, g = p.g, wv = (y: number, a: number, w: number, ph: number) => (x: number) => y + a * Math.sin(x * w + ph) + a * 0.4 * Math.sin(x * w * 2.3 + ph * 2), snowy = c.kind === "tracks", ink = 0.0042;
  if (snowy) p.under(wv(0.004, 0.005, 9, 1), c.cap, ink); else p.r(-0.7, -0.03, 0.7, 0.006, c.cap, ink, 0.008);
  p.r(-0.7, -0.6, 0.7, -0.021, c.band, ink, 0.004); g.globalAlpha = 0.16; for (let i = -4; i <= 4; i++) p.r(i * 0.17 - 0.079, -0.148, i * 0.17 + 0.079, -0.03, "#ffffff", 0, 0.008); g.globalAlpha = 1;
  if (snowy || c.kind === "ice") { // snow (or ice) in broad layers, tracks and long fields of low light
    p.under(wv(-0.166, 0.006, 8, 0.4), c.low, ink); g.globalAlpha = 0.75; for (const [x, w, y] of [[-0.45, 0.24, -0.196], [0.12, 0.3, -0.192], [0.46, 0.16, -0.2]] as number[][]) p.p([[x, y], [x + w, y + 0.006], [x + w - 0.05, y - 0.03], [x - 0.05, y - 0.034]], c.gold, 0); g.globalAlpha = 1;
    if (snowy) for (let i = 0; i < 9; i++) { const x = -0.56 + i * 0.13, y = -0.262 - 0.018 * (i % 2); p.r(x, y, x + 0.052, y + 0.026, c.mark, 0.003, 0.006); p.r(x + 0.006, y + 0.0, x + 0.046, y + 0.007, c.low[0], 0, 0.002); }
    p.under(wv(-0.31, 0.008, 6, 2), c.low2, ink); g.globalAlpha = 0.6; for (const [x, w, y] of [[-0.3, 0.3, -0.345], [0.25, 0.26, -0.35]] as number[][]) p.p([[x, y], [x + w, y + 0.008], [x + w - 0.07, y - 0.04], [x - 0.07, y - 0.046]], c.gold, 0); g.globalAlpha = 1;
    if (snowy) for (let i = 0; i < 8; i++) { const x = -0.6 + i * 0.16, y = -0.44 - 0.022 * (i % 2); p.r(x, y, x + 0.07, y + 0.034, c.mark, 0.003, 0.008); }
    else { g.globalAlpha = 0.5; for (const [x, w] of [[-0.62, 0.05], [-0.52, 0.02], [-0.16, 0.07], [0.2, 0.025], [0.27, 0.06], [0.5, 0.03]] as number[][]) p.p([[x, -0.52], [x + w, -0.52], [x + w + 0.24, -0.172], [x + 0.24, -0.172]], "#ffffff", 0); g.globalAlpha = 1; }
  } else if (c.kind === "carpet") { p.r(-0.7, -0.6, 0.7, -0.165, c.low, ink, 0.004); p.r(-0.7, -0.205, 0.7, -0.178, c.low2, ink, 0.002); for (let i = -4; i <= 4; i++) { const x = i * 0.155; p.r(x - 0.062, -0.335, x + 0.062, -0.225, i % 2 ? c.low2 : c.mark, ink, 0.012); p.r(x - 0.034, -0.307, x + 0.034, -0.253, i % 2 ? c.low[1] : c.gold, 0.003, 0.008); } p.r(-0.7, -0.382, 0.7, -0.355, c.low2, ink, 0.002); for (let i = -5; i <= 5; i++) p.r(i * 0.125 - 0.05, -0.47, i * 0.125 + 0.05, -0.4, i % 2 ? c.low[1] : c.low2[1], 0.003, 0.01); }
  else { p.r(-0.7, -0.6, 0.7, -0.165, c.low, ink, 0.004); for (let i = -3; i <= 3; i++) { const x = i * 0.205; p.r(x - 0.088, -0.34, x + 0.088, -0.195, c.low2, ink, 0.012); p.r(x - 0.06, -0.312, x + 0.06, -0.223, i % 2 ? c.mark : c.low[0], 0.0035, 0.008); g.globalAlpha = 0.4; p.p([[x - 0.045, -0.3], [x - 0.015, -0.3], [x + 0.03, -0.235], [x, -0.235]], "#ffffff", 0); g.globalAlpha = 1; } p.r(-0.7, -0.39, 0.7, -0.362, c.cap, ink, 0.002); for (let i = -4; i <= 4; i++) p.r(i * 0.15 - 0.066, -0.5, i * 0.15 + 0.066, -0.412, i % 2 ? c.low2 : c.low, ink, 0.01); }
});
/** a shutter of ice, and the back of a passage */
export const shutTex = () => tex("shut", 0.4, 0.4, 900, 0, 0, (p) => { p.r(0.006, 0.006, 0.394, 0.394, ["#c4fbf4", "#4aa8c8"], 0.012, 0.02); p.g.globalAlpha = 0.6; for (const x of [0.03, 0.16]) p.p([[x, 0.03], [x + 0.045, 0.03], [x + 0.19, 0.37], [x + 0.145, 0.37]], "#ffffff", 0); p.g.globalAlpha = 1; for (const y of [0.075, 0.325]) p.r(0.02, y - 0.02, 0.38, y + 0.02, ["#3a88b8", "#2a6aa0"], 0.007, 0.004); });
export const cellTex = () => tex("cell", 0.42, 0.42, 500, 0, 0, (p) => { p.r(-0.1, -0.1, 0.6, 0.6, ["#c89088", "#e0b8a8", "#f4dcc8"], 0); p.r(-0.1, -0.1, 0.6, 0.085, ["#a86878", "#c08a88"], 0.005, 0.001); p.r(0.07, 0.13, 0.35, 0.34, ["#fff6e0", "#ffffff"], 0.006, 0.02); p.r(0.1, 0.16, 0.2, 0.31, ["#e8b0a0", "#f8d8c0"], 0.004, 0.01); p.r(0.22, 0.16, 0.32, 0.31, ["#e8b0a0", "#f8d8c0"], 0.004, 0.01); p.glow(0.21, 0.24, 0.24, "#ffffff", 0.45); });
export const runnerTex = () => tex("run", 1, 1, 512, 0, 0, (p) => { p.r(-0.1, -0.1, 1.1, 1.1, "#c03a58", 0); p.r(-0.1, -0.1, 0.09, 1.1, "#ffc95a", 0.012, 0.001); p.r(0.91, -0.1, 1.1, 1.1, "#ffc95a", 0.012, 0.001); p.r(0.22, 0.15, 0.78, 0.6, "#2456c8", 0.012, 0.05); p.r(0.34, 0.26, 0.66, 0.49, "#ffd884", 0.01, 0.03); }, true);
export const sunTex = () => tex("sun", 1.24, 1.0, 400, 0, 0, (p) => { p.g.fillStyle = "#ffcf3a"; p.g.fillRect(0, 0, 496, 400); p.r(0.012, 0.012, 1.228, 0.988, ["#ff9a24", "#ffd640"], 0.02, 0.01); p.r(0.12, 0.12, 1.12, 0.88, ["#ffb42e", "#ffe570"], 0, 0.05); });
