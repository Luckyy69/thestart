// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): soft flat puffs only.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, PL, inShot, hash2, smooth, at, runAt } from "./story";
import { F, rgba } from "./vn_kit";
import { camB, ndc, visH } from "./vn_cam";
import { castOn, headAt, headScr } from "./vn_cast";
type G = CanvasRenderingContext2D;
/** a puff = three thin broad drifts whose ends taper out, staggered sideways (widest in the middle, never a stack that narrows upward), in a 256 x 256 card: [x0, x1, y0, y1] */
const SHEETS: [number, number, number, number][][] = [[[84, 236, 74, 116], [8, 248, 100, 150], [30, 180, 136, 178]], [[20, 170, 76, 116], [6, 246, 102, 150], [92, 240, 134, 176]], [[100, 244, 78, 116], [10, 236, 98, 146], [48, 210, 132, 174]], [[34, 196, 84, 122], [8, 248, 106, 158]]];
const sheetPath = (g: G, [x0, x1, y0, y1]: [number, number, number, number], ph: number) => { g.beginPath(); const n = 28, m = (y0 + y1) / 2, h = (y1 - y0) / 2, e = (u: number) => Math.pow(Math.sin(Math.PI * (0.03 + 0.94 * u)), 0.62), wv = (u: number) => 5 * Math.sin(u * 5.5 + ph); for (let i = 0; i <= n; i++) { const u = i / n, x = x0 + (x1 - x0) * u, y = m + wv(u) - h * e(u); if (i) g.lineTo(x, y); else g.moveTo(x, y); } for (let i = n; i >= 0; i--) { const u = i / n; g.lineTo(x0 + (x1 - x0) * u, m + wv(u) + h * 0.8 * e(u)); } g.closePath(); };
type Tint = "dust" | "gold" | "white" | "night" | "pink" | "cyan" | "violet";
const TINT: Record<Tint, [string, string, string]> = { dust: ["#fff2dc", "#ffd4a8", "#d8906a"], gold: ["#fff9c8", "#ffe05a", "#f0a030"], white: ["#ffffff", "#f0ecff", "#a8a8e8"], night: ["#d0ccff", "#9a90ec", "#5a50b8"], pink: ["#ffeaf4", "#ffb4d4", "#e86aa4"], violet: ["#ffffff", "#dccbff", "#9a78f0"], cyan: ["#ecffff", "#a8f0f4", "#4ab8cc"] };
/** one puff: flat layered sheets, every one lit along its top, tinted at its foot */
const cloud = (g: G, v: number, c: Tint) => { const [hi, md, dk] = TINT[c]; SHEETS[v].forEach((r, i) => { const [, , y0, y1] = r; sheetPath(g, r, v * 2 + i * 1.9); const q = g.createLinearGradient(0, y0, 0, y1 + 6); q.addColorStop(0, hi); q.addColorStop(0.45, md); q.addColorStop(1, dk); g.fillStyle = q; g.fill(); g.lineWidth = 2; g.strokeStyle = rgba(dk, 0.55); g.stroke(); }); };
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS * 1e3) / 1e3, B = camB(id, Math.max(0, F(t))), tint: Tint = "dust";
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
  // soft puffs where something lands or leaves: they roll outward, never at anybody's legs, never over a face
  const B0 = BEAT;
  if (id === 1) roll(at(PL.station, 0.62, 0.64, -0.1), 0.3, 0.26, f - B0.tueOut, 3, 4, 0, 1, "gold", 1);
  if (id === 2) { roll(at(PL.land, 0.02, 0.72, -0.62), 1.7, 0.56, f - B0.land, 5, 6, 0, 1.6, "dust"); }
  if (id === 4) for (let k = 0; k < 5; k++) { const g = f - B0.notch - k * 0.6, sd = k % 2 ? 1 : -1; if (g >= 0 && g < 14) pf(at(PL.space, sd * (0.92 + 0.03 * g), 1.2 + 0.14 * k - 0.2, 0.1), 0.3 + 0.02 * g, k, 1 - smooth((g - 3) / 11), 0.7, "violet"); }
  if (id === 8) { const go = f - B0.rev; if (go > 0 && go < 26) for (let k = 0; k < 7; k++) { const u = ((go + k * 1.9) % 12) / 12, h = hash2(k, 4); pf(at(PL.back, -0.9 + 0.3 * k + 0.5 * u, 0.5 + 1.4 * h, -0.8), 0.3 * (0.6 + 0.6 * u), k, smooth(u * 5) * (1 - u) * Math.min(1, (26 - go) / 6), 0.6, k % 2 ? "gold" : "dust"); } roll(at(PL.back, -0.38, 0.02, -0.15), 0.8, 0.3, f - B0.monHere, 7, 3, 0, 1, "dust"); }
  if (id === 10) for (let k = 0; k < 5; k++) { const g = f - B0.round - k * 0.5, sd = k % 2 ? 1 : -1; if (g >= 0 && g < 12) pf(at(PL.year, 0.72 + sd * (0.27 + 0.012 * g), 1.66 + 0.06 * k, -0.3), 0.24 + 0.02 * g, k, 1 - smooth((g - 3) / 9), 0.7, "gold"); }
  if (id === 11) { for (let k = 0; k < 3; k++) { const g = f - B0.stamp - k * 0.6; if (g >= 0 && g < 12) pf(at(PL.days, 0.55 + 0.17 * k, 2.44 + 0.012 * g + 0.02 * k, -0.4), 0.2 + 0.012 * g, k, 1 - smooth((g - 3) / 9), 0.7, "gold"); } }
  if (id === 12) { roll(at(PL.first, 0.12, 1.5, -0.75), 1.16, 0.4, f - B0.flip1 - 2, 11, 4, 0, 1.2, "violet"); roll(at(PL.first, 0.62, 0.62, -0.1), 0.3, 0.26, f - B0.tueOut2 - 2, 13, 3, 0, 1, "gold", 1); }
  if (id === 14) roll(at(PL.twice, 0.53, 2.0, -0.65), 1.0, 0.44, f - B0.flip2 - 2, 15, 4, 0, 1.2, "violet");
  if (id === 15) { roll(at(PL.station, 0.12, 0.75, -0.9), 1.6, 0.4, f - B0.jump - 2, 17, 4, 0, 1.2, "dust"); }
  void runAt; return out;
};
