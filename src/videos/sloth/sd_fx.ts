// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): soft flat drifts, now and then one small square bubble.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, PL, inShot, hash2, smooth, at, shotAt } from "./story";
import { F, rgba } from "./sd_kit";
import { camB, ndc, visH } from "./sd_cam";
import { castOn, headAt, headScr } from "./sd_cast";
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
  /** ONE small flat square bubble at a time: [from, per frames, size] */
  const bub = (x: number, y: number, c: number, w0: number, ph = 0, rise = 0.5) => { const u = (((f + ph) % c) + c) % c / c, al = smooth(u * 6) * (1 - smooth((u - 0.7) / 0.3)); if (al > 0.05) { const w = w0 * al; out.push({ key: "bub", cw: 64, ch: 64, draw: (p) => { const g = p.g; g.beginPath(); g.roundRect(8, 8, 48, 48, 15); g.fillStyle = "rgba(220,255,235,0.75)"; g.fill(); g.lineWidth = 5; g.strokeStyle = "rgba(10,80,80,0.75)"; g.stroke(); g.fillStyle = "#ffffff"; g.fillRect(17, 16, 14, 8); }, x: pl[0] + x + 0.03 * Math.sin(u * 9), y: pl[1] + y + rise * u, z: pl[2] - 0.1, w, h: w }); } };
  /** flat square leaf confetti: n pieces sinking behind everybody */
  const conf = (n: number, w: number, y0: number, y1: number, sp: number, z: number) => { const C = ["#ffd23a", "#ff6a8a", "#8ce85a", "#ff9a3c", "#6ad8ff"]; for (let k = 0; k < n; k++) { const u = ((f * sp) / 100 + hash2(k, 3)) % 1, x = (hash2(k, 1) - 0.5) * w + 0.06 * Math.sin(f * 0.12 + k * 2), c = C[k % 5]; out.push({ key: "conf" + (k % 5), cw: 64, ch: 64, draw: (p) => { const g = p.g; g.beginPath(); [[8, 34], [20, 14], [48, 10], [58, 28], [46, 50], [18, 54]].forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 4; g.lineJoin = "round"; g.strokeStyle = "#241232"; g.stroke(); }, x: pl[0] + x, y: pl[1] + y1 + (y0 - y1) * u, z, w: 0.085, h: 0.085, rot: 0.6 * Math.sin(f * 0.1 + k) }); } };
  if (id === 1 || id === 19) bub(0.9, 1.0, 34, 0.05, 6, 0.3);
  if (id === 2) { bub(-0.6, 0.25, 26, 0.06); roll(P(0, 0.98, -0.1), 0.9, 0.16, f - B0.score, 3, 3, 0, 1, "gold"); }
  if (id === 3 && f >= B0.shoot) { const g = f - B0.shoot; for (let k = 0; k < 7; k++) { const q = g - k * 0.5; if (q >= 0) pf(P(-0.6 + 0.16 * ((k % 3) - 1), 0.4 + 0.24 * k, -0.05), 0.5 + 0.03 * q, k, 1 - smooth((q - 2) / 9), 0.6, "cyan"); } }
  if (id === 4) { const g = f - B0.burst; if (g < 14) for (let k = 0; k < 5; k++) pf(P(0.2 + 0.17 * (k - 2), 0.72 + 0.045 * g - 0.003 * g * g + 0.05 * (k % 2), -0.14), 0.42, k, 1 - smooth((g - 4) / 10), 0.6, "cyan"); const h = f - B0.landed; if (h >= 0) { roll(P(0.43, 0.63, -0.1), 0.8, 0.3, h, 5, 4, 0, 1.6, "cyan"); roll(P(-0.4, 0.9, -0.2), 0.6, 0.26, h - 1, 6, 3, 0, 2, "cyan"); } const q = f - B0.relief; if (q >= 0 && q < 14) pf(P(0.0 - 0.014 * q, 0.9 + 0.012 * q, 0), 0.24 + 0.01 * q, 1, smooth((q + 1) / 3) * (1 - smooth((q - 6) / 8)), 0.6, "white"); }
  if (id === 5) { bub(-0.72, 0.3, 30, 0.05, 4, 0.9); roll(P(0, 1.55, -0.12), 1.0, 0.16, f - B0.forty, 8, 3, 0, 1, "gold"); }
  if (id === 6 || id === 7) roll(P(0, 0.33, -0.05), 1.1, 0.2, [211, 219, 227, 235, 243, 253].reduce((a, h) => (f >= h ? f - h : a), 99), 9, 2, 0, 1, "gold");
  if (id === 8) { roll(P(-0.3, 0.33, -0.05), 1.1, 0.2, f - B0.third, 10, 3, 0, 1, "pink"); roll(P(-0.3, 0.33, -0.05), 1.1, 0.16, f - B0.beat2, 11, 2, 0, 1, "pink"); }
  if (id === 9) for (let k = 0; k < 5; k++) { const u = ((f - 305) / 14 + k * 0.2) % 1; pf(P(-0.85 - 0.7 * u, 0.72 + 0.09 * k, -0.06), 0.34, k, smooth(u * 5) * (1 - u), 0.5, "cyan"); }
  if (id === 10) { if (f < B0.stop + 2) for (let k = 0; k < 4; k++) { const u = ((f - 357) / 10 + k * 0.25) % 1; pf(P(-0.8 - 0.6 * u, 0.66 + 0.03 * k, -0.06), 0.34, k, smooth(u * 5) * (1 - u), 0.6, "dust"); } roll(P(0, 0.64, -0.05), 1.5, 0.28, f - B0.stop, 12, 4, 0, 1, "dust"); const b = f - B0.bench + 1; if (b > 0) { const s = Math.floor(b / 5) * 5; pf(P(-1.6 + 0.19 * s, 0.12, 0.1), 0.3 + 0.02 * (b - s), s, 1 - (b - s) / 5, 0.5, "dust"); } }
  if (id === 11) roll(P(0, 1.28, -0.08), 0.9, 0.14, f - B0.day1, 13, 2, 0, 1, "gold"); if (id === 13) roll(P(0, 1.4, -0.08), 1.2, 0.18, f - B0.day30, 14, 3, 0, 1, "pink");
  if (id === 14) { const Y = f < 500 ? 3.75 : 0; conf(f < 500 ? 16 : 14, 1.9, Y + 0.1, Y + 2.6, f < 500 ? 1.6 : 0.5, -0.6); }
  if (id === 15 || id === 16) bub(id === 15 ? 0.85 : -0.5, id === 15 ? 1.2 : 1.15, 32, 0.05, 9, 0.4);
  if (id === 17) conf(10, 1.9, 0.2, 2.6, 0.4, -0.6); if (id === 18) conf(18, 1.3, 0.6, 2.3, 2.2, -0.5);
  return out;
};
