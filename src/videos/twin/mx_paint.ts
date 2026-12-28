// OWNER: lead (sets). THE PAINTED PICTURES: the blue train's side, the station hall, the painted world on its rollers, the land under the viaduct, the sea. All in metres (y up) on one canvas each, in the film's own ink; the fast ones have a second canvas smeared along x (nothing strobes).
import * as THREE from "three";
import { canvasTex } from "./mx_pkit";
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
const tex = (key: string, w: number, h: number, k: number, x0: number, y0: number, draw: (p: Pt) => void, repeat = false, smear = 0) => canvasTex("mx" + key, Math.round(w * k), Math.round(h * k), (g) => {
  if (!smear) { draw(new Pt(g, w, h, k, x0, y0)); return; }
  const c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k); draw(new Pt(c.getContext("2d")!, w, h, k, x0, y0)); const n = 36; for (let i = 0; i < n; i++) { const d = ((i / (n - 1) - 0.5) * smear * k); g.globalAlpha = 1 / (i + 1); g.drawImage(c, d, 0); g.drawImage(c, d + (d > 0 ? -c.width : c.width), 0); } g.globalAlpha = 1;
}, repeat);
/** a flat picture w x h metres, its lower left corner at (x, y) */
export const pic = (parent: THREE.Object3D, map: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { clear?: boolean; order?: number; gain?: number } = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: !!o.clear, depthWrite: !o.clear, fog: false, color: new THREE.Color().setScalar(o.gain ?? 1.06) })); m.position.set(x + w / 2, y + h / 2, z); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = o.order ?? 0; parent.add(m); return m; };

// ---------------------------------------------------------------- THE PALACE HALL: one wall, x = metres from the glass (0 .. 3.8), y 0 .. 3.8; broad square windows with the last low sun. cool = the same wall behind the glass
type Pal = { wall: string[]; dado: string[]; gold: string[]; sky: string[]; sun: string; land: string[]; land2: string[]; cur: string[]; curD: string; panel: string[] };
const WARM: Pal = { wall: ["#f09a5a", "#ffc074", "#ffd890"], dado: ["#b83a5e", "#e0647a"], gold: ["#e8962a", "#ffd860"], sky: ["#fff2a0", "#ffd478", "#ffae68", "#f48a78"], sun: "#fffbd0", land: ["#c8705a", "#f0a070"], land2: ["#8a4a6a", "#c8685a"], cur: ["#0c4a3c", "#1a7a58"], curD: "#08332e", panel: ["#e87a6a", "#ffa88a"] };
const COOL: Pal = { wall: ["#4a48b4", "#6a6ad8", "#8c90f0"], dado: ["#34288a", "#5444b0"], gold: ["#8a80d8", "#d0ccff"], sky: ["#f0f4ff", "#c0d4ff", "#98b0fa", "#8088e8"], sun: "#ffffff", land: ["#6878d0", "#90a8ec"], land2: ["#4a4aa8", "#6c74cc"], cur: ["#14407c", "#2a68a4"], curD: "#0e2c5c", panel: ["#5a54c4", "#8480e4"] };
const wallP = (p: Pt, P: Pal) => {
  p.r(-0.2, -0.2, 4, 4, P.wall, 0, 0);
  for (const x of [0.86, 2.86]) { // a broad square window, the sun low in it, calm hills
    const g = p.g; p.r(x - 0.74, 0.62, x + 0.74, 2.62, P.gold, 0.016, 0.02); g.save(); g.beginPath(); g.rect(p.X(x - 0.63), p.Y(2.51), 1.26 * p.k, 1.78 * p.k); g.clip(); g.fillStyle = p.lg(0.9, 2.5, P.sky); g.fillRect(0, 0, 4 * p.k, 4 * p.k); p.glow(x - 0.15, 1.32, 0.95, P.sun, 0.9); g.fillStyle = P.sun; g.beginPath(); g.arc(p.X(x - 0.15), p.Y(1.34), 0.27 * p.k, 0, 7); g.fill();
    p.under((u) => 1.14 + 0.09 * Math.sin(u * 2.3 + x), P.land, 0.01); p.under((u) => 0.93 + 0.06 * Math.sin(u * 3.1 + 1 + x), P.land2, 0.01); g.restore(); p.r(x - 0.63, 0.73, x + 0.63, 2.51, null, 0.014, 0.01);
    p.r(x - 0.03, 0.73, x + 0.03, 2.51, P.gold, 0.012, 0); p.r(x - 0.63, 1.95, x + 0.63, 2.01, P.gold, 0.012, 0);
    // flat square curtains at both sides, a flat pelmet
    for (const sd of [-1, 1]) for (const k of [0, 1]) { const a = x + sd * (0.72 + 0.12 * k), b = a + sd * 0.13; p.r(Math.min(a, b), 0.5, Math.max(a, b), 2.72, k ? P.cur : [P.curD, P.cur[1]], 0.012, 0.005); } p.r(x - 0.99, 2.6, x + 0.99, 2.94, P.cur, 0.014, 0.01); p.r(x - 0.99, 2.6, x + 0.99, 2.66, P.gold, 0.012, 0);
  }
  p.r(-0.2, -0.2, 4, 0.5, P.dado, 0.014, 0); for (let i = 0; i < 5; i++) p.r(0.1 + i * 0.78, 0.1, 0.74 + i * 0.78, 0.38, P.panel, 0.011, 0.01); p.r(-0.2, 0.48, 4, 0.56, P.gold, 0.012, 0); p.r(-0.2, 3.1, 4, 3.22, P.gold, 0.014, 0); p.r(-0.2, 3.22, 4, 4, P.dado, 0, 0); for (let i = 0; i < 5; i++) p.r(0.1 + i * 0.78, 3.34, 0.74 + i * 0.78, 3.66, P.gold, 0.012, 0.01);
};
export const wallTex = (cool: boolean) => tex("wall" + cool, 3.8, 3.8, 420, 0, 0, (p) => wallP(p, cool ? COOL : WARM));
/** the polished chequered floor (x 7.2, z 3.6; the windows lie on it as long soft panes) */
export const floorTex = (cool: boolean) => tex("floor" + cool, 7.2, 3.6, 240, 0, 0, (p) => {
  const g = p.g, A = cool ? ["#8c92f0", "#5650bc"] : ["#ffe0a0", "#c85a62"], n = 0.6; for (let i = 0; i < 12; i++) for (let j = 0; j < 6; j++) { g.fillStyle = A[(i + j) % 2]; g.fillRect(i * n * p.k, j * n * p.k, n * p.k + 1, n * p.k + 1); }
  g.strokeStyle = cool ? "#3c3694" : "#8a3450"; g.lineWidth = 0.014 * p.k; for (let i = 0; i <= 12; i++) { g.beginPath(); g.moveTo(i * n * p.k, 0); g.lineTo(i * n * p.k, 3.6 * p.k); g.stroke(); } for (let j = 0; j <= 6; j++) { g.beginPath(); g.moveTo(0, j * n * p.k); g.lineTo(7.2 * p.k, j * n * p.k); g.stroke(); }
  g.save(); g.filter = "blur(14px)"; g.globalCompositeOperation = "screen"; g.fillStyle = cool ? "rgba(200,220,255,0.4)" : "rgba(255,226,130,0.55)"; for (const y of [0.85, 2.85]) for (const [a, b] of [[0.3, 1.5], [1.75, 3.1], [3.4, 5.2]]) { g.beginPath(); g.moveTo(a * p.k, (y - 0.5) * p.k); g.lineTo(b * p.k, (y - 0.42) * p.k); g.lineTo(b * p.k, (y + 0.52) * p.k); g.lineTo(a * p.k, (y + 0.44) * p.k); g.fill(); } g.restore();
});
/** what fills the top of the picture behind the signs: a flat deep green pelmet in broad folds over a gold beam (1.24 wide x 0.76 high, its lower edge = the beam) */
export const pelmetTex = () => tex("pelmet", 1.24, 0.76, 1100, 0, 0, (p) => {
  p.r(-0.1, 0, 1.4, 0.9, ["#12584a", "#0e4a42", "#0a3a38"], 0, 0); for (let i = 0; i < 6; i++) { const x = 0.01 + i * 0.205; p.r(x, 0.1, x + 0.195, 0.84, ["#1a7a60", "#13604e", "#0f4c44"], 0.006, 0.006); p.r(x + 0.012, 0.1, x + 0.035, 0.84, "rgba(120,220,170,0.16)", 0, 0); p.r(x + 0.15, 0.1, x + 0.19, 0.84, "rgba(4,30,34,0.28)", 0, 0); }
  p.r(-0.1, 0.112, 1.4, 0.13, ["#c87a1e", "#ffd25a"], 0.005, 0); p.r(-0.1, 0.0, 1.4, 0.052, ["#c06e18", "#f0a82e", "#ffe07a"], 0.009, 0); p.r(-0.1, 0.018, 1.4, 0.026, "#a85a14", 0, 0); for (let i = 0; i < 9; i++) p.r(0.03 + i * 0.145, 0.029, 0.09 + i * 0.145, 0.043, "#fff0b0", 0.003, 0.003);
});
/** the ceiling seen from below: gold beams that run together, rose squares between them */
export const ceilTex = () => tex("ceil", 1.24, 0.92, 1000, 0, 0, (p) => {
  p.r(-0.1, -0.1, 1.4, 1, ["#ffd48a", "#f4a868", "#e88a62"], 0, 0); const V = [0.95, -0.35], row = [0.92, 0.7, 0.52, 0.375, 0.26, 0.17], X = (u: number, y: number) => V[0] + u * (y - V[1]);
  for (let r = 0; r < row.length - 1; r++) for (let i = -9; i < 4; i++) { const y1 = row[r] - 0.02 * (row[r] - V[1]), y0 = row[r + 1] + 0.02 * (row[r] - V[1]), a = i * 0.24 + 0.028, b = (i + 1) * 0.24 - 0.028; p.p([[X(a, y1), y1], [X(b, y1), y1], [X(b, y0), y0], [X(a, y0), y0]], (i + r) % 2 ? ["#c84a6a", "#e87a7a"] : ["#d8607a", "#f49a8a"], 0.005); }
  p.r(-0.1, 0.09, 1.4, 0.17, ["#d8862a", "#ffdc6a"], 0.008, 0); p.r(-0.1, 0.0, 1.4, 0.09, ["#ffc474", "#ffdc9a"], 0, 0); p.r(-0.1, 0.0, 1.4, 0.025, ["#d8862a", "#ffdc6a"], 0.006, 0);
});
/** the shine on the glass: two broad slanted sheets of light over a breath of violet */
export const glassTex = () => canvasTex("mxglass", 512, 512, (g) => { g.clearRect(0, 0, 512, 512); g.fillStyle = "rgba(120,140,255,0.05)"; g.fillRect(0, 0, 512, 512); const b = (x: number, w: number, a: number) => { g.fillStyle = `rgba(235,245,255,${a})`; g.beginPath(); g.moveTo(x, 512); g.lineTo(x + w, 512); g.lineTo(x + w + 210, 0); g.lineTo(x + 210, 0); g.fill(); }; b(-150, 90, 0.2); b(-40, 26, 0.14); b(270, 60, 0.16); });
/** a soft light patch in the shape of a window (additive) */
export const patchTex = () => canvasTex("mxpatch", 256, 256, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 256, 256); g.filter = "blur(9px)"; g.fillStyle = "#fff"; g.fillRect(34, 34, 188, 188); g.filter = "none"; });
export const barTex = () => canvasTex("mxbar", 256, 8, (g) => { const q = g.createLinearGradient(0, 0, 256, 0); for (let i = 0; i <= 16; i++) { const u = i / 16, v = Math.round(255 * Math.pow(Math.sin(u * Math.PI), 2)); q.addColorStop(u, `rgb(${v},${v},${v})`); } g.fillStyle = q; g.fillRect(0, 0, 256, 8); });
/** an additive quad for the two above */
export const lightQuad = (parent: THREE.Object3D, map: THREE.Texture, col: string, order = 5) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, color: new THREE.Color(col) })); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; parent.add(m); return m; };
