// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): soft flat drifts, now and then one small square bubble.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, PL, inShot, hash2, smooth, at, shotAt, seasonAt, breadAt } from "./story";
import { F, rgba } from "./kr_kit";
import { camB, ndc, visH } from "./kr_cam";
import { castOn, headAt, headScr } from "./kr_cast";
type G = CanvasRenderingContext2D;
/** a puff = three thin broad drifts whose ends taper out, staggered sideways (widest in the middle, never a stack that narrows upward), in a 256 x 256 card: [x0, x1, y0, y1] */
const SHEETS: [number, number, number, number][][] = [[[84, 236, 74, 116], [8, 248, 100, 150], [30, 180, 136, 178]], [[20, 170, 76, 116], [6, 246, 102, 150], [92, 240, 134, 176]], [[100, 244, 78, 116], [10, 236, 98, 146], [48, 210, 132, 174]], [[34, 196, 84, 122], [8, 248, 106, 158]]];
const sheetPath = (g: G, [x0, x1, y0, y1]: [number, number, number, number], ph: number) => { g.beginPath(); const n = 28, m = (y0 + y1) / 2, h = (y1 - y0) / 2, e = (u: number) => Math.pow(Math.sin(Math.PI * (0.03 + 0.94 * u)), 0.62), wv = (u: number) => 5 * Math.sin(u * 5.5 + ph); for (let i = 0; i <= n; i++) { const u = i / n, x = x0 + (x1 - x0) * u, y = m + wv(u) - h * e(u); if (i) g.lineTo(x, y); else g.moveTo(x, y); } for (let i = n; i >= 0; i--) { const u = i / n; g.lineTo(x0 + (x1 - x0) * u, m + wv(u) + h * 0.8 * e(u)); } g.closePath(); };
type Tint = "dust" | "gold" | "white" | "night" | "pink" | "cyan" | "violet";
const TINT: Record<Tint, [string, string, string]> = { dust: ["#fff2dc", "#ffd4a8", "#d8906a"], gold: ["#fff9c8", "#ffe05a", "#f0a030"], white: ["#ffffff", "#f0ecff", "#a8a8e8"], night: ["#d0ccff", "#9a90ec", "#5a50b8"], pink: ["#ffeaf4", "#ffb4d4", "#e86aa4"], violet: ["#ffffff", "#dccbff", "#9a78f0"], cyan: ["#ecffff", "#a8f0f4", "#4ab8cc"] };
/** one puff: flat layered sheets, every one lit along its top, tinted at its foot */
const cloud = (g: G, v: number, c: Tint) => { const [hi, md, dk] = TINT[c]; SHEETS[v].forEach((r, i) => { const [, , y0, y1] = r; sheetPath(g, r, v * 2 + i * 1.9); const q = g.createLinearGradient(0, y0, 0, y1 + 6); q.addColorStop(0, hi); q.addColorStop(0.45, md); q.addColorStop(1, dk); g.fillStyle = q; g.fill(); g.lineWidth = 2; g.strokeStyle = rgba(dk, 0.55); g.stroke(); }); };
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS * 1e3) / 1e3, B = camB(id, Math.max(0, F(t))), tint: Tint = "white";
  const men = inShot(id).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  /** one cloud (w0 = its width, m; al 1 .. 0 = it shrinks away); NEARER than a head it shrinks smoothly to the room beside that face; the watermark corner stays free */
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8, tn: Tint = tint) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.2));
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = Math.abs(Math.round(v)) % 4; out.push({ key: `kecl|${vv}|${tn}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tn), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
  };
  /** the puffs of a landing: a low bank rolling outward from both sides. c = the foot centre, w = its width, u = the size (m), g = frames since, n = clouds per side */
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz = 0.03, up0 = 1, tn: Tint = tint, side = 0) => {
    if (g < 0 || g > 22) return;
    for (const sd of [-1, 1]) if (sd !== -side) for (let j = 0; j < n; j++) {
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 15 : 11) + 5 * h(3), k = g / life; if (k >= 1) continue;
      const e = 1 - Math.pow(1 - k, 3), r = u * (big ? 0.36 : j % 3 === 1 ? 0.26 : 0.19) * (0.9 + 0.3 * h(4)) * (0.5 + 0.5 * smooth((g + 1) / 3) + 0.35 * e), run = u * (big ? 0.35 + 0.4 * h(5) : 0.6 + 0.9 * h(5)), up = u * up0 * (big ? 0.06 : 0.05 + 0.1 * h(6));
      pf([c[0] + sd * (w * (0.5 - 0.1 * h(7)) + run * e), c[1] + r * 0.62 + up * e, c[2] + dz * (0.4 + 0.9 * h(8))], r * 2.3, seed + j + (sd > 0 ? 2 : 0) + (big ? 0 : 1), Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.35) / 0.65)), big ? 0.74 : 0.86, tn);
    }
  };
  const pl = PL[shotAt(f).place], B0 = BEAT, P = (x: number, y: number, z = 0.02) => at(pl, x, y, z);
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  /** one small flat square (a crumb, a flake) */
  const sq1 = (x: number, y: number, c: string, w: number, rot: number, z = 0.1) => out.push({ key: "sq" + c, cw: 64, ch: 64, draw: (p) => { const g = p.g; g.beginPath(); g.roundRect(8, 12, 48, 40, 7); g.fillStyle = c; g.fill(); g.lineWidth = 6; g.strokeStyle = "#241232"; g.stroke(); }, x: pl[0] + x, y: pl[1] + y, z, w, h: w, rot });
  /** one broad flat angular leaf */
  const leafAt = (x: number, y: number, c: string, w: number, rot: number, z: number) => out.push({ key: "leaf" + c, cw: 64, ch: 64, draw: (p) => { const g = p.g; g.beginPath(); [[6, 34], [16, 16], [44, 12], [58, 28], [48, 48], [18, 50]].forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 4; g.lineJoin = "round"; g.strokeStyle = "#241232"; g.stroke(); g.beginPath(); g.moveTo(14, 34); g.lineTo(50, 30); g.lineWidth = 3; g.stroke(); }, x: pl[0] + x, y: pl[1] + y, z, w, h: w, rot });
  /** a few leaves blowing across behind everybody */
  const leaves = (n: number, w: number, top: number, sp: number, C = ["#ffb83c", "#f0703c", "#c84c6c"]) => { for (let k = 0; k < n; k++) { const u = ((((f * sp * (0.8 + 0.4 * hash2(k, 2))) / 100 + hash2(k, 3)) % 1) + 1) % 1, x = (0.62 - 1.24 * u) * w, y = top * (0.35 + 0.6 * hash2(k, 1)) + 0.08 * Math.sin(f * 0.12 + k * 2); leafAt(x, y, C[k % C.length], 0.09, 0.6 * Math.sin(f * 0.1 + k), -0.6); } };
  const flakes = (n: number) => { for (let k = 0; k < n; k++) { const u = (f * 0.03 + hash2(k, 5)) % 1; sq1((hash2(k, 4) - 0.5) * 1.7, 2.0 - 2 * u, "#f4f8ff", 0.05, k, -0.4); } };
  /** a broad four-cornered glint beside a shiny thing */
  const glint = (x: number, y: number, g0: number) => { if (g0 < 0 || g0 > 8) return; const k = Math.sin(((g0 + 0.5) / 9) * Math.PI), w = 0.15 * k; out.push({ key: "glint", cw: 64, ch: 64, draw: (p) => { const g = p.g; g.beginPath(); [[32, 4], [40, 24], [60, 32], [40, 40], [32, 60], [24, 40], [4, 32], [24, 24]].forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.fillStyle = "#fffbe0"; g.fill(); g.lineWidth = 3; g.strokeStyle = "#e8943c"; g.stroke(); }, x: pl[0] + x, y: pl[1] + y, z: 0.35, w, h: w }); };
  if (id === 1) roll(P(0.04, 1.0, -0.08), 0.5, 0.1, f - B0.plop, 3, 2, 0, 1, "gold");
  if (id === 2) { roll(P(0, 0.4, -0.15), 0.9, 0.2, f - B0.pic1, 4, 3, 0, 1, "gold"); roll(P(0.35, 0.08, 0.02), 0.6, 0.2, f - B0.label, 5, 3, 0, 1, "gold"); }
  if (id === 3) { roll(P(0, 1.1, -0.2), 1.6, 0.18, f - B0.row1, 6, 3, 0, 1, "gold"); roll(P(0, 0.5, -0.2), 1.6, 0.18, f - B0.row2 - 2, 7, 3, 0, 1, "gold"); }
  if (id === 5) roll(P(0, 0.62, -0.15), 0.7, 0.22, f - B0.mask, 8, 3, 0, 2, "pink");
  if (id === 6) { const s = seasonAt(f); B0.wipes.forEach((w, i) => { const u = (f - w) / 5; if (u > 0 && u < 1.1) { const e = 1.02 - 2.04 * smooth(u); for (let k = 0; k < 7; k++) leafAt(e + 0.08 * Math.sin(k * 2 + f), 0.3 + 0.22 * k, ["#e8f0ff", "#ffb0cc", "#ffb83c"][i], 0.13, f * 0.3 + k, -0.12); } }); if (s > 0.9 && s < 1.5) flakes(12); }
  if (id === 7 || id === 8) leaves(6, 1.7, 2.1, 0.9); if (id === 10) leaves(10, 1.5, 1.6, 7); if (id === 9) leaves(8, 1.7, 2, 4);
  if (id === 11) leaves(5, 1.5, 1.8, 1.2); if (id === 12) roll(P(0, 0.5, -0.06), 0.7, 0.16, f - B0.hatch, 10, 3, 0, 1.6, "white");
  if (id === 14) roll(P(0, 0.42, -0.06), 0.9, 0.16, f - B0.hats, 11, 3, 0, 1.4, "gold");
  if (id === 16) { const c = B0.chew.reduce((a: number, h) => (f >= h ? f - h : a), 99); for (let k = 0; k < 6; k++) { const u = c / 9; if (u < 1) { const sd = k % 2 ? 1 : -1; sq1(sd * (0.2 + 0.11 * k * u + 0.1 * u), 0.14 + 0.35 * u - 0.5 * u * u + 0.02 * k, "#ffcf70", 0.036 * (1 - 0.5 * u), f * 0.4 + k, 0.2); } } }
  if (id === 17) [B0.gift1, B0.gift2, B0.gift3].forEach((g, i) => { roll(P([-0.5, -0.02, 0.46][i], 0.02, 0.05), 0.36, 0.14, f - g, 12 + i, 2, 0, 1, "gold"); glint([-0.38, 0.1, 0.6][i], 0.3, f - g - 2); });
  if (id === 18) { glint(-0.5, 0.15, f - 466); glint(-0.3, 0.12, f - 470); glint(0.6, 0.12, f - 474); leaves(5, 1.2, 1.7, 0.8, ["#ffb0cc", "#ffe08c"]); } if (id === 15) leaves(5, 1.5, 1.9, 0.8, ["#ffb0cc", "#ffe08c"]);
  if (id === 19) { leaves(5, 1.6, 2, 0.9); roll(P(-0.26, 0.02, -0.05), 0.7, 0.16, f - B0.bow, 15, 2, 0, 1, "dust"); }
  if (id === 20) { for (let k = 0; k < 4; k++) { const b = breadAt(f) ?? 0, u = f - B0.bread0; if (b > 0.05 && u > 0) pf(P(b - 0.0 + 0.5 + 0.2 * k, 0.1 + 0.08 * k, 0.1), 0.34, k, clamp(u / 3), 0.5, "gold"); } roll(P(0, 0.03, 0.2), 1.2, 0.26, f - B0.bread, 16, 4, 0, 1, "gold"); }
  if (id === 21) leaves(4, 1.35, 1.7, 0.9); if (id === 22) leaves(4, 1.6, 2, 0.6);
  if (id === 23) { if (f >= B0.ride0) for (let k = 0; k < 4; k++) { const u = ((f - B0.ride0) / 9 + k * 0.25) % 1, b = breadAt(f) ?? 0; pf(P(b + 0.6 + 0.35 * u, 0.06 + 0.06 * k, 0.0), 0.3, k, smooth(u * 4) * (1 - u) * (b < -0.02 ? 1 : 0), 0.5, "gold"); } roll(P(0, 1.1, -0.15), 1.0, 0.16, f - B0.stroke, 17, 3, 0, 1, "pink"); }
  if (id === 24) roll(P(0.06, 0.62, -0.1), 0.6, 0.14, f - B0.back1, 12, 2, 0, 1, "gold");
  return out;
};
