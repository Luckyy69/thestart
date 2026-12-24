// OWNER: lead (sets). THE PAINTED PICTURES: the brain's colossal mural (a smiling sun over hills), the picture wall of the living room, the gates' signs. Flat colours, one ink, calm big squares.
import * as THREE from "three";
import { canvasTex } from "./cl_pkit";
import { sign } from "./cl_geo";
import { MUR, WALL } from "./story";
type G = CanvasRenderingContext2D;
const INK = "#160c2c";
/** the soft joints of the tiles */
const joints = (g: G, W: number, H: number, nx: number, ny: number, col: string, w: number) => { g.fillStyle = col; for (let i = 1; i < nx; i++) g.fillRect((i * W) / nx - w / 2, 0, w, H); for (let j = 1; j < ny; j++) g.fillRect(0, (j * H) / ny - w / 2, W, w); };
const hill = (g: G, W: number, H: number, y0: number, a: number, ph: number, k: number, col: string, ink: number) => { g.beginPath(); g.moveTo(-20, H + 20); for (let i = 0; i <= 60; i++) { const u = i / 60; g.lineTo(u * W, y0 - a * Math.sin(u * k + ph)); } g.lineTo(W + 20, H + 20); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = ink; g.strokeStyle = INK; g.stroke(); };
/** THE MURAL: a tile = P px */
export const mural = (g: G, P: number) => {
  const W = MUR.nx * P, H = MUR.ny * P, X = (x: number) => W / 2 + (x / MUR.t) * P, Y = (y: number) => H - (y / MUR.t) * P, k = P / MUR.t, ink = P * 0.075; g.lineJoin = "round"; g.lineCap = "round";
  const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, "#1f8fe0"); q.addColorStop(0.55, "#35c0ea"); q.addColorStop(1, "#a8f0e0"); g.fillStyle = q; g.fillRect(0, 0, W, H);
  // the square rays: broad wedges round the disc, the disc, its face
  g.save(); g.translate(X(0), Y(2.3)); for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.fillStyle = i % 2 ? "#ffb02e" : "#ff8a3a"; g.beginPath(); g.moveTo(-0.33 * k, -1.7 * k); g.lineTo(0.33 * k, -1.7 * k); g.lineTo(0.24 * k, -2.32 * k); g.lineTo(-0.24 * k, -2.32 * k); g.closePath(); g.fill(); g.lineWidth = ink; g.strokeStyle = INK; g.stroke(); } g.restore();
  g.beginPath(); g.arc(X(0), Y(2.3), 1.72 * k, 0, 7); g.fillStyle = "#ffd93a"; g.fill(); g.save(); g.clip(); g.fillStyle = "#ffef7a"; g.beginPath(); g.arc(X(-0.3), Y(2.75), 1.4 * k, 0, 7); g.fill(); g.restore(); g.beginPath(); g.arc(X(0), Y(2.3), 1.72 * k, 0, 7); g.lineWidth = ink * 1.2; g.strokeStyle = INK; g.stroke();
  for (const s of [-1, 1]) { g.fillStyle = "#ff8a5a"; g.beginPath(); g.ellipse(X(s * 1.05), Y(1.95), 0.27 * k, 0.17 * k, 0, 0, 7); g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.ellipse(X(-0.68), Y(2.45), 0.17 * k, 0.23 * k, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(X(-0.74), Y(2.54), 0.06 * k, 0, 7); g.fill();
  g.beginPath(); g.arc(X(0), Y(2.2), 0.72 * k, 0.16 * Math.PI, 0.84 * Math.PI); g.lineWidth = ink * 1.5; g.strokeStyle = INK; g.stroke();
  // two flat square clouds, the hills
  for (const [x, y, w] of [[-2.35, 5.2, 1.5], [2.2, 6.1, 1.7], [-1.7, 7.1, 1.3]]) { g.beginPath(); g.roundRect(X(x) - (w / 2) * k, Y(y) - 0.2 * k, w * k, 0.42 * k, 0.2 * k); g.roundRect(X(x + 0.12) - 0.4 * k, Y(y) - 0.46 * k, 0.8 * k, 0.5 * k, 0.2 * k); g.fillStyle = "#ffffff"; g.lineWidth = ink * 2; g.strokeStyle = INK; g.stroke(); g.fill(); }
  hill(g, W, H, Y(1.02), 0.24 * k, 0.6, 5.2, "#38c46a", ink); hill(g, W, H, Y(0.5), 0.18 * k, 2.6, 6.4, "#1f9a7a", ink);
  joints(g, W, H, MUR.nx, MUR.ny, "rgba(22,20,90,0.34)", P * 0.034);
};
export const muralTex = () => canvasTex("clMural", MUR.nx * 200, MUR.ny * 200, (g) => mural(g, 200));
/** the living room's picture wall (u right, v up): a quiet dusk-blue sky, one big sun, two hills. It is painted WITH the last tile; the hole is a thing of its own */
export const wallArt = (g: G, P: number) => {
  const W = WALL.nx * P, H = WALL.ny * P, ink = P * 0.05, cx = (WALL.cx + 0.5) * P, cy = H - 3 * P; g.lineJoin = "round";
  const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, "#3a5ad8"); q.addColorStop(1, "#5a86f0"); g.fillStyle = q; g.fillRect(0, 0, W, H);
  g.beginPath(); g.arc(cx, cy, 0.9 * P, 0, 7); g.fillStyle = "#ffcf2e"; g.fill(); g.save(); g.clip(); g.fillStyle = "#ffe766"; g.beginPath(); g.arc(cx - 0.18 * P, cy - 0.2 * P, 0.72 * P, 0, 7); g.fill(); g.restore(); g.beginPath(); g.arc(cx, cy, 0.9 * P, 0, 7); g.lineWidth = ink; g.strokeStyle = INK; g.stroke();
  hill(g, W, H, H - 1.45 * P, 0.3 * P, 0.4, 4.4, "#7a4ae0", ink); hill(g, W, H, H - 0.8 * P, 0.22 * P, 2.4, 5.4, "#4a2ab0", ink);
  joints(g, W, H, WALL.nx, WALL.ny, "rgba(18,12,70,0.4)", P * 0.03);
};
export const wallTex = () => canvasTex("clWall", WALL.nx * 256, WALL.ny * 256, (g) => wallArt(g, 256));
/** a gate's plate: one big number */
export const numTex = (n: number, c: string) => canvasTex("clNum" + n + c, 256, 256, (g) => { g.fillStyle = INK; g.fillRect(0, 0, 256, 256); g.fillStyle = "#fff6dc"; g.beginPath(); g.roundRect(13, 13, 230, 230, 30); g.fill(); sign(g, String(n), 128, 138, n > 9 ? 158 : 200, c, INK, 0.1); });
/** a big word on a flat board; w : h of the board = W : H */
export const wordTex = (key: string, s: string, W: number, H: number, px: number, bg: string, fg = "#ffffff", rim = "#ffffff", dy = 0.04) => canvasTex("clWord" + key, W, H, (g) => { g.fillStyle = INK; g.fillRect(0, 0, W, H); const r = H * 0.07; g.fillStyle = rim; g.beginPath(); g.roundRect(r * 0.5, r * 0.5, W - r, H - r, r); g.fill(); g.fillStyle = bg; g.beginPath(); g.roundRect(r * 1.5, r * 1.5, W - 3 * r, H - 3 * r, r * 0.7); g.fill(); sign(g, s, W / 2, H * (0.5 + dy), px, fg, INK, 0.12, W * 0.88); });
/** the little pictures of the test people: 3 x 3 tiles: a house, a boat, a cake box */
export const picTex = (i: number) => canvasTex("clPic" + i, 480, 480, (g) => {
  const P = 160, ink = 11; g.lineJoin = "round"; g.lineWidth = ink; g.strokeStyle = INK; const poly = (c: string, ...p: number[]) => { g.beginPath(); for (let k = 0; k < p.length; k += 2) if (k) g.lineTo(p[k] * P, p[k + 1] * P); else g.moveTo(p[k] * P, p[k + 1] * P); g.closePath(); g.fillStyle = c; g.fill(); g.stroke(); };
  g.fillStyle = ["#6ad4ff", "#ffe27a", "#c8b4ff"][i]; g.fillRect(0, 0, 480, 480);
  if (i === 0) { poly("#3cc46a", -1, 2.55, 4, 2.55, 4, 4, -1, 4); poly("#ff9a4a", 0.65, 1.45, 2.35, 1.45, 2.35, 2.6, 0.65, 2.6); poly("#e8344e", 0.35, 1.5, 1.5, 0.45, 2.65, 1.5); poly("#fff0a0", 1.2, 1.75, 1.8, 1.75, 1.8, 2.25, 1.2, 2.25); }
  if (i === 1) { poly("#2f7af0", -1, 2.3, 4, 2.3, 4, 4, -1, 4); poly("#ff6a5a", 0.35, 1.95, 2.65, 1.95, 2.3, 2.6, 0.7, 2.6); poly("#ffffff", 0.75, 1.75, 2.25, 1.75, 2.25, 0.5, 0.75, 0.9); }
  if (i === 2) { poly("#8a4ae0", -1, 2.55, 4, 2.55, 4, 4, -1, 4); poly("#ffffff", 0.45, 1.75, 2.55, 1.75, 2.55, 2.6, 0.45, 2.6); poly("#ff7ab0", 0.45, 1.15, 2.55, 1.15, 2.55, 1.8, 0.45, 1.8); poly("#ffd23c", 0.95, 0.55, 2.05, 0.55, 2.05, 1.2, 0.95, 1.2); }
  joints(g, 480, 480, 3, 3, "rgba(18,12,70,0.45)", 7);
});
/** one tile cut out of a map: a plane w x h that shows cell (c, r from the bottom) of nx x ny */
export const cell = (w: number, h: number, c: number, r: number, nx: number, ny: number) => { const g = new THREE.PlaneGeometry(w, h), uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, (c + uv.getX(i)) / nx, (r + uv.getY(i)) / ny); return g; };
