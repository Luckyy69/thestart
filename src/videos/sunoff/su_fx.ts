// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): soft flat puffs only.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, PL, TY, SUN0, LAST_X, inShot, hash2, smooth, at } from "./story";
import { F, rgba } from "./su_kit";
import { camB, ndc, visH } from "./su_cam";
import { castOn, headAt, headScr } from "./su_cast";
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
  const B0 = BEAT, ringOf = (c: V3, r0: number, g: number, n: number, w: number, tn: Tint, sy = 0.9, life = 13) => { if (g < 0 || g > life) return; for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + 0.5, e = 1 - Math.pow(1 - g / life, 2.4), r = r0 * (0.55 + 0.75 * e); pf(at(c, r * Math.cos(a), r * sy * Math.sin(a), 0), w * (0.7 + 0.5 * e), k, Math.min(1, (g + 2) / 2) * (1 - smooth((g - 3) / (life - 3))), 0.7, tn); } };
  if (id === 1) ringOf(at(PL.terrace, SUN0[0] + 0.05, SUN0[1], -0.05), 0.2, f - B0.plop, 5, 0.52, "gold", 0.95);
  if (id === 2) roll(at(PL.rev, 0, TY - 0.02, 0.32), 1.0, 0.24, f - B0.board8, 3, 3, 0, 1, "white");
  if (id === 3) for (let k = 0; k < 3; k++) { const u = ((f * 0.9 + k * 5) % 15) / 15; pf(at(PL.route, LAST_X + 0.56 + 0.42 * u, 1.5 + 0.13 * k - 0.05 * u, -0.05), 0.2 + 0.14 * u, k, smooth(u * 5) * (1 - u), 0.66, "violet"); }
  if (id === 4) { roll(at(PL.tan, 0.325, TY, 0.2), 0.62, 0.22, f - B0.flip1, 7, 3, 0, 1, "gold"); for (let k = 0; k < 2; k++) { const g = f - B0.flip1 - 1 - k * 2; if (g >= 0 && g < 12) pf(at(PL.tan, 0.2 + 0.24 * k, 1.08 + 0.014 * g, 0), 0.16 + 0.008 * g, k, 1 - smooth((g - 3) / 9), 0.6, "white"); } }
  if (id === 6) ringOf(at(PL.orbit, 0, 1.74, -0.1), 0.36, f - B0.sign, 6, 0.22, "violet");
  if (id === 7) { roll(at(PL.click, 0.34, 0.9, 0.0), 0.36, 0.18, f - B0.cardLand, 9, 3, 0, 1, "gold"); }
  if (id === 9) { for (const q of [...B0.piles, B0.newIn]) roll(at(PL.post, 0.33, TY, 0.2), 0.6, 0.2, f - q, q, 3, 0, 1, "gold"); }
  if (id === 10) for (let k = 0; k < 3; k++) { const g = f - B0.stamp - k * 0.5; if (g >= 0 && g < 12) pf(at(PL.stamp, 0.44 + 0.012 * g, 0.64 + 0.1 * k + 0.004 * g, -0.2), 0.2 + 0.01 * g, k, 1 - smooth((g - 2) / 10), 0.8, "pink"); };
  if (id === 13) { roll(at(PL.eight, 0.14, 2.14, -0.3), 1.0, 0.3, f - B0.eight, 15, 3, 0, 1.2, "white"); }
  if (id === 12) roll(at(PL.tell, 0.34, TY, 0.2), 0.6, 0.18, f - B0.crocIn, 17, 2, 0, 1, "white", 1);
  return out;
};
