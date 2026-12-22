// OWNER: agent a (sets). THE PAINTED FAIR PANELS: big canvas paintings for the calm walls. walkWall = the mirror walk's rose wall (round-topped gold panels, a tone-on-tone scale pattern, a draped
// valance, warm lamp light from above). stageDrape = the vote stage's back drape (soft folds, a warm glow where the portraits stand). cloudBank = one long cloud bank lit from below.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { hash2 } from "./story";
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2, INK = "#2c0c26";
const glow = (g: G, x: number, y: number, rx: number, ry: number, rgb: string, a: number) => { g.save(); g.translate(x, y); g.scale(1, ry / rx); const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(0.45, `rgba(${rgb},${a * 0.46})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(-rx, -rx, 2 * rx, 2 * rx); g.restore(); };
const lin = (g: G, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const q = g.createLinearGradient(x0, y0, x1, y1); s.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
/** a round-topped panel outline: centre x, half width w, foot y1, crown y0 (canvas y down) */
const arch = (g: G, x: number, w: number, y0: number, y1: number, r = 26) => { g.beginPath(); g.moveTo(x - w, y1 - r); g.lineTo(x - w, y0 + w); g.arc(x, y0 + w, w, Math.PI, 0); g.lineTo(x + w, y1 - r); g.quadraticCurveTo(x + w, y1, x + w - r, y1); g.lineTo(x - w + r, y1); g.quadraticCurveTo(x - w, y1, x - w, y1 - r); g.closePath(); };
/** a soft draped swag between two points (its folds follow the hang), gold hem */
const swag = (g: G, x0: number, x1: number, y: number, d: number, c: [string, string, string], hem = "#ffc23a") => {
  const cx = (x0 + x1) / 2, w = (x1 - x0) / 2, path = (k: number, dy: number) => { g.beginPath(); g.moveTo(cx - w * k, y); g.bezierCurveTo(cx - w * 0.72 * k, y + dy * 1.32, cx + w * 0.72 * k, y + dy * 1.32, cx + w * k, y); g.closePath(); };
  path(1, d); g.fillStyle = lin(g, 0, y, 0, y + d, [[0, c[0]], [0.55, c[1]], [1, c[2]]]); g.fill(); g.save(); path(1, d); g.clip();
  for (let i = 0; i < 4; i++) { const k = 0.9 - i * 0.2, dd = d * (0.82 - i * 0.2); path(k, dd); g.lineWidth = d * 0.1; g.strokeStyle = "rgba(60,8,40,0.26)"; g.stroke(); path(k * 0.985, dd * 0.93); g.lineWidth = d * 0.05; g.strokeStyle = "rgba(255,190,170,0.28)"; g.stroke(); }
  g.restore(); path(1, d); g.lineJoin = "round"; g.lineWidth = 17; g.strokeStyle = INK; g.stroke(); g.lineWidth = 9; g.strokeStyle = hem; g.stroke();
};
/** the mirror walk's wall, W x H metres at K px / m */
export const walkWall = (W: number, H: number, K = 440) => ctex("phWalkWall2", Math.round(W * K), Math.round(H * K), (g) => {
  const w = W * K, h = H * K; g.fillStyle = lin(g, 0, 0, 0, h, [[0, "#7a1c52"], [0.4, "#a02858"], [1, "#6a1f62"]]); g.fillRect(0, 0, w, h);
  const N = 6, S = w / N;
  for (let i = 0; i < N; i++) {
    const x = (i + 0.5) * S, a = S * 0.42, y0 = 0.5 * K, y1 = h - 0.72 * K, warm = i % 2 === 0;
    arch(g, x, a + 13, y0 - 13, y1 + 13); g.fillStyle = INK; g.fill(); arch(g, x, a + 8, y0 - 8, y1 + 8); g.fillStyle = lin(g, x - a, 0, x + a, 0, [[0, "#ffd87a"], [0.35, "#f2a234"], [1, "#b8662a"]]); g.fill(); arch(g, x, a - 11, y0 + 11, y1 - 11); g.fillStyle = INK; g.fill();
    g.save(); arch(g, x, a - 16, y0 + 16, y1 - 16); g.clip(); g.fillStyle = lin(g, 0, y0, 0, y1, warm ? [[0, "#f0567a"], [0.5, "#cf3a70"], [1, "#8c2468"]] : [[0, "#b83a8c"], [0.5, "#8c2c84"], [1, "#5c2070"]]); g.fillRect(x - a, y0, 2 * a, y1 - y0);
    // the scale pattern: round fans, each with a lit rim, fading toward the foot
    const q = 0.155 * K; for (let r = 24; r >= -1; r--) for (let c = -4; c <= 4; c++) { const px = x + (c + (r % 2 ? 0.5 : 0)) * q * 2 * 0.62, py = y0 + 40 + r * q * 0.62, k = 1 - 0.6 * (r / 24); g.beginPath(); g.arc(px, py, q * 0.62, 0, TAU); g.fillStyle = lin(g, 0, py - q * 0.3, 0, py + q * 0.62, warm ? [[0, "#c43269"], [1, "#e85280"]] : [[0, "#7c2680"], [1, "#a63c94"]]); g.globalAlpha = 0.85 * k; g.fill(); g.lineWidth = 4; g.strokeStyle = warm ? "#ff9a94" : "#d868b0"; g.globalAlpha = 0.5 * k; g.stroke(); g.globalAlpha = 1; }
    g.fillStyle = lin(g, 0, y0, 0, y1, [[0, "rgba(255,200,120,0.30)"], [0.4, "rgba(255,170,120,0.06)"], [1, "rgba(50,10,70,0.42)"]]); g.fillRect(x - a, y0, 2 * a, y1 - y0); g.fillStyle = lin(g, x - a, 0, x + a, 0, [[0, "rgba(40,6,50,0.42)"], [0.2, "rgba(40,6,50,0)"], [0.85, "rgba(40,6,50,0)"], [1, "rgba(40,6,50,0.28)"]]); g.fillRect(x - a, y0, 2 * a, y1 - y0); g.restore();
    glow(g, x, y0 + 0.2 * K, 0.62 * K, 0.8 * K, "255,196,110", 0.34);
  }
  for (let i = 0; i < N; i++) swag(g, (i - 0.04) * S, (i + 1.04) * S, 0.1 * K, 0.42 * K, i % 2 ? ["#5a1a78", "#8a3aa8", "#c06ad0"] : ["#a01a44", "#e03a5c", "#ff7a78"]);
});
/** the stage's back drape, x -W/2 .. W/2, H high; gy = the portraits' height from the top (0..1) */
export const stageDrape = (W: number, H: number, gy: number, K = 380) => ctex("phStageDrape", Math.round(W * K), Math.round(H * K), (g) => {
  const w = W * K, h = H * K; g.fillStyle = "#6a1f78"; g.fillRect(0, 0, w, h); let x = -20, i = 0;
  while (x < w + 40) { const q = 58 + 46 * hash2(i, 3), hi = i % 3 === 1; g.fillStyle = lin(g, x, 0, x + q, 0, [[0, "#3c1050"], [0.22, "#6a1f78"], [0.52, hi ? "#c04a9c" : "#a03a94"], [0.7, "#8a2c88"], [1, "#3c1050"]]); g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 10 * Math.sin(i), h * 0.35, x - 12 * Math.sin(i * 2), h * 0.7, x, h); g.lineTo(x + q + 1, h); g.bezierCurveTo(x + q - 12 * Math.sin(i * 2 + 2), h * 0.7, x + q + 10 * Math.sin(i + 1), h * 0.35, x + q + 1, 0); g.fill(); x += q; i++; }
  g.fillStyle = lin(g, 0, 0, 0, h, [[0, "rgba(30,6,50,0.5)"], [0.35, "rgba(30,6,50,0.05)"], [1, "rgba(30,6,50,0.4)"]]); g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = "screen"; for (const s of [-1, 1]) glow(g, w / 2 + s * 0.86 * K, h * gy, 1.5 * K, 1.75 * K, "255,150,90", 0.62); g.globalCompositeOperation = "source-over";
});
/** one long cloud bank, lit from below: v = variant, lit / mid / top colours */
export const cloudBank = (key: string, v: number, lit: string, mid: string, top: string) => ctex(`${key}${v}`, 1024, 512, (g) => {
  const rgba = (c: string, a: number) => { const n = parseInt(c.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };
  // three overlapping rows of big soft lobes, each row ONE flat painted shape with its own light from below (never single balls)
  const lobes = (row: number) => Array.from({ length: 7 - row }, (_, i): [number, number, number] => { const n = 7 - row, u = (i + 0.5 + 0.55 * (hash2(i, row + v * 9) - 0.5)) / n, e = Math.pow(Math.sin((0.08 + 0.84 * u) * Math.PI), 0.8), q = hash2(i + 3, row * 3 + v), r = (52 + 74 * q) * (0.45 + 0.65 * e); return [110 + u * 804, 350 - r * 0.62 - (2 - row) * 58 * e * (0.55 + 0.45 * Math.sin(u * 6.1 + v * 2.1)), r]; });
  const foot = Array.from({ length: 9 }, (_, i): [number, number, number] => { const u = (i + 0.5) / 9, e = Math.sin((0.06 + 0.88 * u) * Math.PI); return [120 + u * 784, 356 - 6 * hash2(i, v), 20 + 20 * e + 14 * hash2(i, v + 4)]; });
  [[top, top, mid], [top, mid, mid], [mid, mid, lit]].forEach((c, row) => { const L = lobes(row); g.beginPath(); for (const [x, y, r] of row < 2 ? L : [...L, ...foot]) { g.moveTo(x + r * 1.25, y); g.ellipse(x, y, r * 1.25, r, 0, 0, TAU); } const y0 = Math.min(...L.map((q) => q[1] - q[2])); g.fillStyle = lin(g, 0, y0, 0, 392, [[0, c[0]], [0.55, c[1]], [1, c[2]]]); g.fill(); });
  // the light under the front lobes: soft crescents
  g.globalCompositeOperation = "source-atop"; for (const [x, y, r] of [...lobes(2), ...foot]) glow(g, x - r * 0.1, y + r * 0.75, r * 1.1, r * 0.62, rgba(lit, 1).slice(5, -3), 0.7);
  g.globalCompositeOperation = "source-over";
});
/** a tile (1 m) of lit round scales, painted as a light / dark factor on a coloured board (multiply map) */
export const scaleTile = () => ctex("phScaleTile", 512, 512, (g) => {
  g.fillStyle = "#e8d8d8"; g.fillRect(0, 0, 512, 512); const q = 512 / 6; for (let r = 13; r >= -1; r--) for (let c = -1; c <= 6; c++) { const x = (c + (((r % 2) + 2) % 2 ? 0.5 : 0)) * q + q / 2, y = r * q * 0.5; g.beginPath(); g.arc(x, y, q * 0.56, 0, TAU); g.fillStyle = lin(g, 0, y - q * 0.3, 0, y + q * 0.56, [[0, "#b89aa8"], [1, "#fff4ea"]]); g.fill(); g.lineWidth = 5; g.strokeStyle = "rgba(90,14,50,0.55)"; g.stroke(); }
});
void THREE;

/** THE VOTE CURTAIN: crisp gold embroidery with ink lines (two scalloped braids, a row of diamonds with stars, a fringed hem) on a red cloth, the folds painted deep, a warm pool of lamp light
 *  low in the middle. u = 0 at the outer edge; fold(u, v) = -1 (valley) .. 1 (crest) */
export const curtainCloth = (W: number, H: number, sd: number, fold: (u: number, v: number) => number, K = 460) => ctex("phCurtainCloth" + sd, Math.round(W * K), Math.round(H * K), (g) => {
  const w = Math.round(W * K), h = Math.round(H * K), Y = (v: number) => (1 - v) * h, N = 9, c = w / N; g.fillStyle = "#e23a4e"; g.fillRect(0, 0, w, h); g.lineJoin = g.lineCap = "round";
  for (let r = 0; r < 24; r++) for (let i = 0; i <= N * 2; i++) { const x = (i + (r % 2) * 0.5) * (c / 2), y = (r + 0.5) * (h / 24); g.fillStyle = "rgba(255,150,120,0.5)"; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); }
  const braid = (v: number, up: number) => { const path = () => { g.beginPath(); for (let i = 0; i < N * 2; i++) { const x = (i * c) / 2; g.moveTo(x, Y(v)); g.quadraticCurveTo(x + c / 4, Y(v) + up * c * 0.36, x + c / 2, Y(v)); } }; path(); g.lineWidth = 40; g.strokeStyle = INK; g.stroke(); path(); g.lineWidth = 26; g.strokeStyle = "#ffc23a"; g.stroke(); path(); g.lineWidth = 8; g.strokeStyle = "#ffe9a0"; g.stroke(); for (let i = 0; i <= N * 2; i++) { g.beginPath(); g.arc((i * c) / 2, Y(v), 22, 0, TAU); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc((i * c) / 2, Y(v), 15, 0, TAU); g.fillStyle = "#fff0d8"; g.fill(); } };
  const dia = (x: number, y: number, a: number, b: number, col: string, ink = true) => { g.beginPath(); g.moveTo(x, y - b); g.lineTo(x + a, y); g.lineTo(x, y + b); g.lineTo(x - a, y); g.closePath(); if (ink) { g.lineWidth = 26; g.strokeStyle = INK; g.stroke(); } g.lineWidth = 10; g.strokeStyle = g.fillStyle = col; g.stroke(); g.fill(); };
  for (let i = 0; i < N; i++) { const x = (i + 0.5) * c, y = Y(0.625); dia(x, y, c * 0.33, c * 0.6, "#ffc23a"); dia(x, y, c * 0.2, c * 0.37, i % 2 ? "#7a3f9c" : "#18938f"); g.beginPath(); g.arc(x, y, c * 0.085, 0, TAU); g.fillStyle = "#ffe9a0"; g.fill(); }
  braid(0.5, 1); braid(0.75, -1); braid(0.3, 1); g.fillStyle = INK; g.fillRect(0, Y(0.07) - 6, w, h); g.fillStyle = "#ffc23a"; g.fillRect(0, Y(0.066), w, h);
  const im = g.getImageData(0, 0, w, h), d = im.data, sm = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
  for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) { const u = x / w, v = 1 - y / h, f = fold(u, v), lamp = Math.exp(-(((u - 1) / 0.42) ** 2) - ((v - 0.32) / 0.24) ** 2), k = (0.5 + 0.5 * sm((f + 0.95) / 1.25)) * (1 - 0.5 * sm((v - 0.8) / 0.2) - 0.16 * (1 - sm(v / 0.35))) * (0.86 + 0.34 * lamp), hi = 0.2 * sm((f - 0.55) / 0.45), q = (y * w + x) * 4; d[q] = Math.min(255, d[q] * k + hi * 160 + 26 * lamp); d[q + 1] = Math.min(255, d[q + 1] * k * 0.98 + hi * 80 + 20 * lamp); d[q + 2] = Math.min(255, d[q + 2] * (k * 0.9 + 0.1) + hi * 60); }
  g.putImageData(im, 0, 0);
});
