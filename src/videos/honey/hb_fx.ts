// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): soft flat puffs only.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, PL, TY, PT, WD, SHELF_Y, SPOON_Y, TANK, shotAt, inShot, hash2, smooth, clamp01, at } from "./story";
import { F, rgba } from "./hb_kit";
import { camB, ndc, visH } from "./hb_cam";
import { castOn, headAt, headScr } from "./hb_cast";
type G = CanvasRenderingContext2D;
/** a puff = three thin broad drifts whose ends taper out, staggered sideways (widest in the middle, never a stack that narrows upward), in a 256 x 256 card: [x0, x1, y0, y1] */
const SHEETS: [number, number, number, number][][] = [[[84, 236, 74, 116], [8, 248, 100, 150], [30, 180, 136, 178]], [[20, 170, 76, 116], [6, 246, 102, 150], [92, 240, 134, 176]], [[100, 244, 78, 116], [10, 236, 98, 146], [48, 210, 132, 174]], [[34, 196, 84, 122], [8, 248, 106, 158]]];
const sheetPath = (g: G, [x0, x1, y0, y1]: [number, number, number, number], ph: number) => { g.beginPath(); const n = 28, m = (y0 + y1) / 2, h = (y1 - y0) / 2, e = (u: number) => Math.pow(Math.sin(Math.PI * (0.03 + 0.94 * u)), 0.62), wv = (u: number) => 5 * Math.sin(u * 5.5 + ph); for (let i = 0; i <= n; i++) { const u = i / n, x = x0 + (x1 - x0) * u, y = m + wv(u) - h * e(u); if (i) g.lineTo(x, y); else g.moveTo(x, y); } for (let i = n; i >= 0; i--) { const u = i / n; g.lineTo(x0 + (x1 - x0) * u, m + wv(u) + h * 0.8 * e(u)); } g.closePath(); };
type Tint = "dust" | "gold" | "white" | "night" | "pink" | "cyan" | "violet";
const TINT: Record<Tint, [string, string, string]> = { dust: ["#fff8e8", "#f0d8b4", "#c89a74"], gold: ["#fff9c8", "#ffe05a", "#f0a030"], white: ["#ffffff", "#f0ecff", "#a8a8e8"], night: ["#d0ccff", "#9a90ec", "#5a50b8"], pink: ["#ffeaf4", "#ffb4d4", "#e86aa4"], violet: ["#ffffff", "#dccbff", "#9a78f0"], cyan: ["#ecffff", "#a8f0f4", "#4ab8cc"] };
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
  const pl = shotAt(f).place, g1 = id === 17 ? f - 624 : f; void PL; void TY;
  /** two small puffs that leave a moustache to both sides */
  const ahem = (c: V3, w: number, q: number, tn: Tint = "white") => { const g = f - q; if (g < 0 || g > 12) return; for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) { const u = clamp01((g - k * 2) / 9); if (g >= k * 2) pf(at(c, sd * (w * 0.4 + w * 0.34 * u), 0.02 * k - 0.03 * u, 0.12), w * (0.16 + 0.1 * u), k + (sd > 0 ? 2 : 0), smooth((g - k * 2 + 1) / 2) * (1 - smooth((u - 0.3) / 0.7)), 0.6, tn); } };
  if (id === 1) { const J = PT(pl, 0.772, 0.735, 0.1), w = WD(pl, 0.415); for (let k = 0; k < 4; k++) { const sd = k % 2 ? 1 : -1, g = g1 - 7 - k; if (g >= 0 && g < 15) pf(at(J, sd * w * (0.52 + 0.012 * g), w * 0.1 + 0.05 * k - 0.002 * g, 0.16), w * (0.3 + 0.014 * g), k, smooth((g + 1) / 3) * (1 - smooth((g - 4) / 11)), 0.6, "dust"); } ahem(at(J, 0, w * 0.24, 0), w, B0.ahem1); }
  if (id === 2) { roll(PT(pl, 0.5, 0.735, 0.2), WD(pl, 0.57), 0.2, f - B0.full, 3, 3, 0, 1, "dust"); for (let k = 0; k < 3; k++) { const g = (f - 30 + k * 4) % 12, u = g / 12; if (f > 31 && f < 58) pf(PT(pl, [0.2, 0.84, 0.5][k] + 0.02 * u, 0.42 + 0.06 * k + 0.1 * u, k === 2 ? -0.1 : 0.2), 0.1 + 0.05 * u, k, smooth(u * 4) * (1 - smooth((u - 0.4) / 0.6)) * 0.9, 0.5, "dust"); } }
  if (id === 3) { roll(PT(pl, 0.418, 0.737, 0.33), WD(pl, 0.15), 0.13, f - B0.plate, 5, 2, 0, 0.8, "dust"); }
  if (id === 4) { B0.poof.forEach((q, i) => { const c = PT(pl, [0.2, 0.5, 0.8][i], SHELF_Y, 0.05); roll(c, WD(pl, 0.2), 0.2, f - q, 7 + i, 3, 0, 1.4, "dust"); for (let k = 0; k < 3; k++) { const g = f - q - k; if (g >= 0 && g < 17) pf(at(c, (k - 1) * 0.1, 0.1 + 0.05 * k + 0.012 * g, 0), 0.22 + 0.014 * g, i + k, smooth((g + 1) / 2) * (1 - smooth((g - 3) / 13)), 0.62, "dust"); } }); ahem(at(PT(pl, 0.5, 0.735, 0.1), 0, WD(pl, 0.5) * 0.24, 0), WD(pl, 0.5), B0.ahem4); roll(PT(pl, 0.5, 0.735, 0.2), WD(pl, 0.5), 0.2, f - B0.shine, 11, 3, 0, 1, "gold"); }
  if (id === 5) { [0.18, 0.49, 0.8].forEach((x, i) => { if (f < 163) for (let k = 0; k < 2; k++) { const u = ((f + k * 4 + i * 3) % 8) / 8; pf(PT(pl, x - 0.16 - 0.06 * u + Math.min(0, (f - 158 - 2 * (2 - i)) * 0.035), 0.725, 0.2), 0.14 + 0.1 * u, k + i, smooth(u * 4) * (1 - u), 0.5, "gold"); } roll(PT(pl, x, 0.735, 0.2), WD(pl, 0.2), 0.16, f - B0.droop[2 - i] - 3, 13 + i, 2, 0, 0.8, "gold"); }); roll(PT(pl, 0.735, 0.4, -0.2), WD(pl, 0.42), 0.26, f - B0.water, 17, 2, 0, 1, "gold"); }
  if (id === 6) { const g = f - B0.pop; for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const h = g - k; if (h >= 0 && h < 16) pf(PT(pl, 0.5 + sd * (0.3 + 0.012 * h + 0.03 * k), 0.5 + 0.03 * k, 0.05), 0.24 + 0.016 * h, k + (sd > 0 ? 1 : 0), smooth((h + 1) / 2) * (1 - smooth((h - 3) / 12)), 0.6, "cyan"); } roll(PT(pl, 0.5, 0.735, 0.3), WD(pl, 0.4), 0.2, g - 2, 19, 2, 0, 0.8, "gold"); }
  if (id === 7) { for (let k = 0; k < 4; k++) { const g = f - 259 - k * 1.5; if (g >= 0 && g < 13) pf(PT(pl, 0.02 + 0.07 * k, 0.5 + 0.03 * (k % 2), -0.1), 0.2 + 0.02 * g, k, smooth((g + 1) / 2) * (1 - smooth((g - 2) / 11)), 0.5, "white"); } roll(PT(pl, 0.5, 0.64, 0.05), WD(pl, 0.5), 0.2, f - B0.salute - 9, 23, 2, 0, 1, "white"); }
  if (id === 8) for (const [q, x] of [[B0.little, 0.64], [B0.tile2, 0.575]]) roll(PT(pl, x, TANK.y0, 0.1), WD(pl, 0.06), 0.1, f - q - 2, 27 + x, 2, 0, 1.2, "gold");
  if (id === 9) { if (f < B0.stop + 6) for (let k = 0; k < 4; k++) { const u = ((f * 1.1 + k * 3.2) % 11) / 11; pf(PT(pl, 0.2 - 0.26 * u, 0.5 + 0.045 * k, 0), 0.2 + 0.16 * u, k, smooth(u * 5) * (1 - u) * (1 - smooth((f - B0.stop) / 6)), 0.45, "white"); } roll(PT(pl, 0.5, 0.33, -0.2), WD(pl, 0.72), 0.24, f - B0.retired, 29, 3, 0, 1, "pink"); }
  if (id === 10) ringOf(PT(pl, 0.5, SPOON_Y - 0.015, 0.1), 0.12, f - B0.tip, 5, 0.12, "gold", 0.35);
  if (id === 11) roll(PT(pl, 0.686, 0.735, 0.37), WD(pl, 0.46), 0.17, f - B0.toast - 9, 31, 3, 0, 0.8, "gold");
  if (id === 13) for (let k = 0; k < 5; k++) { const g = f - B0.rise - k * 0.6; if (g >= 0 && g < 15) pf(PT(pl, 0.06 + 0.22 * k, 0.72, 0.28), 0.3 + 0.02 * g, k, smooth((g + 1) / 2) * (1 - smooth((g - 4) / 11)), 0.5, "white"); }
  if (id === 16) roll(PT(pl, 0.715, 0.735, 0.2), WD(pl, 0.5), 0.15, f - B0.review, 37, 2, 0, 0.8, "white");
  return out;
};
