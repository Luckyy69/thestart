// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): soft flat drifts, now and then one small square bubble.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, PL, LEDGE, inShot, hash2, smooth, at, sharkAt, dinosAt, shotAt } from "./story";
import { F, rgba } from "./sk_kit";
import { camB, ndc, visH } from "./sk_cam";
import { castOn, headAt, headScr } from "./sk_cast";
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
  // ONE small flat square bubble at a time leaves his snout and shrinks away under the surface
  const s = sharkAt(f); if (s && id !== 9) { const c = 34, u = (f % c) / c, k = Math.floor(f / c), al = smooth(u * 6) * (1 - smooth((u - 0.6) / 0.4)); if (al > 0.05) { const w = 0.045 * s.s * al; out.push({ key: "bub", cw: 64, ch: 64, draw: (p) => { const g = p.g; g.beginPath(); g.roundRect(8, 8, 48, 48, 15); g.fillStyle = "rgba(200,250,255,0.8)"; g.fill(); g.lineWidth = 5; g.strokeStyle = "rgba(30,60,120,0.8)"; g.stroke(); g.fillStyle = "#ffffff"; g.fillRect(17, 16, 14, 8); }, x: s.p[0] + s.dir * (0.76 + 0.03 * Math.sin(u * 9 + k)) * s.s, y: s.p[1] + (-0.02 + 0.2 * u) * s.s, z: s.p[2] + 0.02, w, h: w }); } }
  if (id === 1) roll(at(PL.aqua, 0.35, 1.5, -0.2), 0.5, 0.14, f - B0.years, 3, 3, 0, 1, "cyan");
  if (id === 2) roll(P(0, 0.05, -0.2), 2.0, 0.5, f - B0.rewind1 + 2, 5, 4, 0, 1, "pink");
  if (id === 3) roll(P(0.6, LEDGE + 0.02, -0.06), 0.8, 0.26, f - B0.soon, 7, 4, 0, 1, "dust");
  if (id === 5) { roll(P(-0.86, LEDGE + 0.02, -0.08), 0.5, 0.26, f - B0.tree1, 9, 4, 0, 1, "gold"); roll(P(0.97, LEDGE + 0.02, -0.08), 0.5, 0.26, f - B0.tree2, 10, 4, 0, 1, "gold"); for (let k = 0; k < 9; k++) { const g = f - B0.woods1 - 0.5 * (k % 4); if (g >= 0 && g < 16) pf(P(-1.25 + 0.31 * k, 0.62 + 0.1 * (k % 3) + 0.012 * g, -2.6), 0.62 + 0.02 * g, k, 1 - smooth((g - 3) / 13), 0.7, k % 2 ? "gold" : "white"); } }
  if (id === 6) { dinosAt(f).forEach((d) => { if (f < B0.dinos + 2 && d.i < 2) for (let k = 0; k < 4; k++) { const u = ((f + k * 2.7) % 9) / 9; pf(at(d.p, -d.dir * (0.5 + 0.35 * u), 0.05 + 0.1 * u + 0.04 * (k % 2), -0.04), 0.34 * (0.5 + u), k, smooth(u * 5) * (1 - u), 0.7, "dust"); } }); roll(P(-0.6, LEDGE + 0.02, -0.08), 1.0, 0.3, f - B0.dinos, 11, 4, 0, 1, "dust"); roll(P(0.6, LEDGE + 0.02, -0.08), 1.0, 0.3, f - B0.dinos - 1, 12, 4, 0, 1, "dust"); roll(P(0.12, 1.03, -0.14), 0.7, 0.2, f - B0.dino3, 13, 3, 0, 1, "dust"); }
  if (id === 8) { dinosAt(f).forEach((d) => { for (let k = 0; k < 3; k++) { const u = ((f + k * 3.1 + d.i * 2) % 10) / 10; pf(at(d.p, -0.3 - 0.3 * u, 0.04 + 0.08 * u, -0.05), 0.22 * (0.5 + u), k, smooth(u * 5) * (1 - u), 0.7, "pink"); } }); roll(P(0.03, LEDGE + 0.02, -0.06), 1.1, 0.34, f - B0.gone, 15, 5, 0, 1, "pink"); for (let k = 0; k < 4; k++) { const u = ((f - 299 + k * 23) % 92) / 92; pf(P(1.6 - 3.2 * u, 0.5 + 0.16 * k, -1.2), 0.5, k, smooth(u * 6) * smooth((1 - u) * 6), 0.5, "violet"); } }
  if (id === 11) B0.c.forEach((c, i) => roll(P(0, 0.06, -0.3), 2.3, 0.34, f - c, 17 + i, 4, 0, 1, (["cyan", "pink", "violet", "gold", "dust"] as Tint[])[i]));
  if (id === 12) for (let k = 0; k < 10; k++) { const u = ((f - 480) / 16 + k * 0.1 + hash2(k, 2)) % 1, d = k % 2 ? 1 : -1; pf(P(d * (-1.3 + 2.6 * u), 0.2 + 0.5 * hash2(k, 5) + 0.1 * u, -0.8), 0.42, k, smooth(u * 5) * smooth((1 - u) * 5), 0.6, (["dust", "pink", "violet"] as Tint[])[k % 3]); }
  if (id === 15) roll(P(0.56, LEDGE + 0.02, -0.08), 0.5, 0.2, f - B0.badge - 13, 21, 3, 0, 1, "gold");
  return out;
};
