// OWNER: agent b (props). THE ESCALATOR'S SKIN: painted maps (grooved metal step, comb plate, glossy wall panels, dark belt) + the two sweeps they sit on. Every fine groove is PAINT (mip-mapped),
// never geometry: the ink pass then draws one clean line per step instead of a brick pattern.
import * as THREE from "three";
import { canvasTex, hsh } from "./props_kit";
export type EscCol = { key: string; tread: string; rib: string; grooveT: string; groove: string; riser: string; riserLo: string; nose: string; side: string; sideHi: string; sideLo: string; belt: string; beltHi: string; brass: string };
type G = CanvasRenderingContext2D;
const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const blob = (g: G, x: number, y: number, rx: number, ry: number, hex: string, a: number) => { g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, rgba(hex, a)); q.addColorStop(0.55, rgba(hex, a * 0.55)); q.addColorStop(1, rgba(hex, 0)); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
const grad = (g: G, y0: number, y1: number, st: [number, string][]) => { const q = g.createLinearGradient(0, y0, 0, y1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
/** the groove pitch (m): fat enough for a phone, fine enough for metal */
export const PITCH = 0.062;
/** the step profile's painted length (m): tread, the round nose, the riser */
export const RISER_L = 0.3, NOSE_L = 0.045;
/** ribs across [x0, x1] px, between y0 and y1 px */
const ribs = (g: G, n: number, x0: number, x1: number, y0: number, y1: number, col: string, hi: string, lo: string, r: number) => {
  const p = (x1 - x0) / n; for (let i = 0; i < n; i++) { const a = x0 + i * p + p * 0.17, w = p * 0.66; const q = g.createLinearGradient(a, 0, a + w, 0); q.addColorStop(0, hi); q.addColorStop(0.3, col); q.addColorStop(0.72, col); q.addColorStop(1, lo); g.fillStyle = q; g.beginPath(); g.roundRect(a, y0, w, y1 - y0, r); g.fill(); }
};
/** one step: canvas top = the tread's back edge, then the yellow safety edge, the nose, the riser */
export const stepTex = (c: EscCol, w: number, run: number) => canvasTex("esStep" + c.key, 4096, 1024, (g) => {
  const W = 4096, H = 1024, k = H / (run + NOSE_L + RISER_L), X = W / w, yF = run * k, yN = (run + NOSE_L) * k, yb = (run - 0.062) * k, sd = 0.075 * X, n = Math.round((w - 0.15) / PITCH);
  g.fillStyle = c.grooveT; g.fillRect(0, 0, W, H);
  ribs(g, n, sd, W - sd, -20, yb + 4, c.tread, "#ffffff", c.rib, 8);
  g.fillStyle = grad(g, 0, yb, [[0, rgba(c.groove, 0.62)], [0.2, rgba(c.groove, 0.2)], [0.55, rgba(c.groove, 0)], [1, "rgba(255,255,255,.12)"]]); g.fillRect(0, 0, W, yb);
  // the riser: the same grooves, a clear value step darker, falling into shade
  g.fillStyle = c.riserLo; g.fillRect(0, yN, W, H - yN); ribs(g, n, sd * 0.4, W - sd * 0.4, yN + 0.02 * k, H + 20, c.riser, c.rib, c.riserLo, 10); g.fillStyle = grad(g, yN, H, [[0, "rgba(255,255,255,.1)"], [0.35, rgba(c.groove, 0.05)], [0.75, rgba(c.groove, 0.62)], [1, rgba(c.groove, 0.8)]]); g.fillRect(0, yN, W, H - yN);
  // the yellow safety edge: front + both sides, worn pale where everybody steps
  g.fillStyle = c.nose; g.fillRect(0, yb, W, yN - yb + 0.012 * k); g.fillRect(0, 0, sd, yN); g.fillRect(W - sd, 0, sd, yN);
  g.fillStyle = "rgba(140,70,20,.32)"; { const p = (W - 2 * sd) / n; for (let i = 0; i <= n; i++) g.fillRect(sd + i * p - p * 0.1, yb + 6, p * 0.2, 0.03 * k); }
  for (const x of [0.33, 0.5, 0.66]) blob(g, W * x, (yb + yF) / 2, W * 0.13, 0.06 * k, "#fff6d0", 0.75);
  g.fillStyle = grad(g, yF, yN + 0.012 * k, [[0, "rgba(255,255,255,.55)"], [0.4, "rgba(255,255,255,0)"], [1, "rgba(150,70,10,.4)"]]); g.fillRect(0, yF, W, yN - yF + 0.012 * k);
  // a broad soft metal sheen, dust asleep in the back corners
  blob(g, W * 0.3, yb * 0.6, W * 0.2, yb * 0.8, "#ffffff", 0.34); blob(g, W * 0.8, yb * 0.6, W * 0.13, yb * 0.7, "#ffffff", 0.2);
  for (let i = 0; i < 16; i++) { const e = hsh(i, 3), x = e < 0.5 ? e * 0.34 : 1 - (1 - e) * 0.34; blob(g, x * W, yb * (0.04 + 0.3 * hsh(i, 5)), W * (0.02 + 0.035 * hsh(i, 7)), yb * (0.1 + 0.12 * hsh(i, 9)), "#f2dcc0", 0.42); }
});
/** the comb plate: canvas bottom = the comb (yellow teeth that reach into the grooves), above it the grooved landing plate */
export const combTex = (c: EscCol, w: number, len: number) => canvasTex("esComb" + c.key + len, 2048, 512, (g) => {
  const W = 2048, H = 512, k = H / len, n = Math.round((w - 0.15) / PITCH), p = W / n, yc = H - 0.13 * k; g.fillStyle = grad(g, 0, H, [[0, c.rib], [0.5, c.tread], [1, c.rib]]); g.fillRect(0, 0, W, H);
  g.fillStyle = rgba(c.groove, 0.5); for (let j = 0; j < 5; j++) g.fillRect(W * 0.03, (0.12 + 0.17 * j) * yc, W * 0.94, 0.05 * yc); g.fillStyle = "rgba(255,255,255,.5)"; for (let j = 0; j < 5; j++) g.fillRect(W * 0.03, (0.17 + 0.17 * j) * yc, W * 0.94, 0.02 * yc);
  g.strokeStyle = c.groove; g.lineWidth = 7; g.strokeRect(5, 5, W - 10, yc - 10); g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, yc); g.stroke(); blob(g, W * 0.3, yc * 0.5, W * 0.25, yc * 0.7, "#ffffff", 0.35);
  g.fillStyle = c.groove; g.fillRect(0, yc, W, H - yc); g.fillStyle = c.nose; g.fillRect(0, yc, W, 0.07 * k); for (let i = 0; i < n; i++) { g.beginPath(); g.roundRect(i * p + p * 0.17, yc, p * 0.66, 0.118 * k, p * 0.28); g.fill(); } g.fillStyle = "rgba(255,255,255,.4)"; g.fillRect(0, yc + 3, W, 0.014 * k);
});
/** one wall panel (u repeats every PANEL m, v = 0 .. 1 over the wall's top WALL_V m): steel skirt, brass line, a glossy inset panel, brass line */
export const PANEL = 1.32, WALL_V = 0.66;
export const wallTex = (c: EscCol) => canvasTex("esWall" + c.key, 1024, 512, (g) => {
  const W = 1024, H = 512, Y = (v: number) => H * (1 - v); g.fillStyle = grad(g, 0, H, [[0, c.side], [0.6, c.sideLo], [1, c.sideLo]]); g.fillRect(0, 0, W, H);
  g.fillStyle = grad(g, Y(0.9), Y(0.47), [[0, c.sideHi], [0.3, c.side], [1, c.sideLo]]); g.beginPath(); g.roundRect(26, Y(0.87), W - 52, Y(0.49) - Y(0.87), 46); g.fill(); g.strokeStyle = rgba("#1a0c20", 0.35); g.lineWidth = 9; g.stroke();
  g.save(); g.clip(); g.fillStyle = "rgba(255,255,255,.42)"; g.beginPath(); g.roundRect(64, Y(0.835), W * 0.62, 26, 13); g.fill(); g.beginPath(); g.roundRect(64 + W * 0.66, Y(0.835), 70, 26, 13); g.fill(); blob(g, W * 0.3, Y(0.5), W * 0.4, 70, c.sideHi, 0.55); g.restore();
  for (const v of [0.94, 0.45]) { g.fillStyle = grad(g, Y(v), Y(v - 0.055), [[0, "#fff0b0"], [0.4, c.brass], [1, "#a8621c"]]); g.fillRect(0, Y(v), W, 0.055 * H); }
  g.fillStyle = grad(g, Y(0.395), H, [[0, c.rib], [0.25, c.tread], [0.7, c.rib], [1, c.riserLo]]); g.fillRect(0, Y(0.395), W, H - Y(0.395)); g.fillStyle = rgba(c.groove, 0.7); g.fillRect(W - 8, Y(0.395), 8, H);
}, true);
/** the belt: one step length per repeat; dark, matt, a soft top light and one flat pale oval mark (the only thing that shows it gliding) */
export const beltTex = (c: EscCol) => canvasTex("esBelt" + c.key, 512, 512, (g) => {
  g.fillStyle = c.belt; g.fillRect(0, 0, 512, 512); const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0.1, "rgba(0,0,0,.35)"); q.addColorStop(0.28, rgba(c.beltHi, 0.85)); q.addColorStop(0.42, rgba(c.beltHi, 0.25)); q.addColorStop(0.75, rgba(c.beltHi, 0.1)); q.addColorStop(0.92, "rgba(0,0,0,.35)"); g.fillStyle = q; g.fillRect(0, 0, 512, 512);
  g.fillStyle = rgba(c.brass, 0.9); g.beginPath(); g.roundRect(196, 226, 120, 60, 30); g.fill(); g.fillStyle = "rgba(255,250,220,.6)"; g.beginPath(); g.roundRect(212, 234, 80, 14, 7); g.fill();
}, true);
/** a grid (rows x cols) -> an indexed geometry with smooth normals */
const grid = (rows: { p: [number, number, number]; uv: [number, number] }[][]) => {
  const P: number[] = [], U: number[] = [], I: number[] = [], m = rows[0].length; rows.forEach((r) => r.forEach((q) => { P.push(...q.p); U.push(...q.uv); }));
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j; I.push(a, a + 1, a + m, a + 1, a + m + 1, a + m); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
};
/** the step's skin (local: x across, y 0 = the tread, z 0 = the front, -run = the back): tread -> round nose -> riser */
export const stepGeo = (w: number, run: number) => {
  const r = 0.03, L = run + NOSE_L + RISER_L, pts: [number, number, number][] = [[-run, 0, 0], [-r - 0.004, 0, run - r], [-r, 0, run - r + 0.004]];
  for (let i = 1; i <= 5; i++) { const a = (i / 5) * (Math.PI / 2); pts.push([-r + r * Math.sin(a), -r + r * Math.cos(a), run - r + (r + NOSE_L - 0.01) * (i / 5)]); } pts.push([0, -r - 0.004, run + NOSE_L - 0.006], [0, -0.55, L + 0.24]);
  return grid(pts.map(([z, y, l]) => [-1, 1].map((x) => ({ p: [(x * w) / 2, y, z] as [number, number, number], uv: [(x + 1) / 2, 1 - Math.min(1, l / L)] as [number, number] }))).reverse());
};
/** a polyline with round corners (radius per inner corner) */
export const roundPath = (P: [number, number][], R: number[], seg = 10) => {
  const o: [number, number][] = [P[0]]; for (let i = 1; i < P.length - 1; i++) { const [A, B, C] = [P[i - 1], P[i], P[i + 1]], d = (a: [number, number], b: [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]), r = Math.min(R[i - 1], d(A, B) * 0.49, d(B, C) * 0.49), m = (a: [number, number], b: [number, number]): [number, number] => { const k = r / d(a, b); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }, a = m(B, A), c = m(B, C); for (let j = 0; j <= seg; j++) { const u = j / seg, v = 1 - u; o.push([v * v * a[0] + 2 * u * v * B[0] + u * u * c[0], v * v * a[1] + 2 * u * v * B[1] + u * u * c[1]]); } } o.push(P[P.length - 1]); return o;
};
/** the belt: a wide flat band (W across, t thick, rounded edges) swept along the path (s, y) at q; u = the path length / pitch */
export const beltGeo = (path: [number, number][], q: number, W: number, t: number, pitch: number) => {
  const sec: [number, number, number][] = [], h = W / 2, r = t * 0.48; sec.push([-h * 0.7, -t, 0]); for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 - (i / 8) * Math.PI; sec.push([-h + r + r * Math.cos(a), -t / 2 + r * Math.sin(a), 0.02 + 0.1 * (i / 8)]); } for (let i = 1; i < 8; i++) sec.push([lerpN(-h + r, h - r, i / 8), -t / 2 + r, lerpN(0.12, 0.88, i / 8)]); for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 - (i / 8) * Math.PI; sec.push([h - r + r * Math.cos(a), -t / 2 + r * Math.sin(a), 0.88 + 0.1 * (i / 8)]); } sec.push([h * 0.7, -t, 1]);
  let l = 0; return grid(path.map(([s, y], i) => { const A = path[Math.max(0, i - 1)], B = path[Math.min(path.length - 1, i + 1)], d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, ns = -(B[1] - A[1]) / d, ny = (B[0] - A[0]) / d; if (i) l += Math.hypot(s - path[i - 1][0], y - path[i - 1][1]); return sec.map(([x, n, v]) => ({ p: [q + x, y + ny * n, -(s + ns * n)] as [number, number, number], uv: [l / pitch, v] as [number, number] })); }));
};
const lerpN = (a: number, b: number, u: number) => a + (b - a) * u;
