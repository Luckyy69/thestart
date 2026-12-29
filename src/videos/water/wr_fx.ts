// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): round soft puffs only.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, PL, inShot, hash2, smooth, at, busAt, fallAt } from "./story";
import { F, rgba } from "./wr_kit";
import { camB, ndc, visH } from "./wr_cam";
import { castOn, headAt, headScr } from "./wr_cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
type Tint = "dust" | "gold" | "white" | "night" | "pink" | "cyan" | "violet";
const TINT: Record<Tint, [string, string, string]> = { dust: ["#fff2dc", "#ffd4a8", "#d8906a"], gold: ["#fff9c8", "#ffe05a", "#f0a030"], white: ["#ffffff", "#f0ecff", "#a8a8e8"], night: ["#d0ccff", "#9a90ec", "#5a50b8"], pink: ["#ffeaf4", "#ffb4d4", "#e86aa4"], violet: ["#ffffff", "#dccbff", "#9a78f0"], cyan: ["#ecffff", "#a8f0f4", "#4ab8cc"] };
/** one cloud: a clean flat silhouette painted with soft light only: a lit top melting into a warm body + a tinted foot, no line, no rim */
const cloud = (g: G, v: number, c: Tint) => {
  const L = LOBES[v], [hi, md, dk] = TINT[c], shape = () => { g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } };
  const lob = (x: number, y: number, r: number, col: string, a0: number, core: number) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgba(col, a0)); q.addColorStop(core, rgba(col, a0)); q.addColorStop(1, rgba(col, 0)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  g.save(); g.beginPath(); g.rect(0, 0, 256, 178); g.clip(); shape(); g.fillStyle = md; g.fill(); shape(); g.clip();
  const q = g.createLinearGradient(0, 118, 0, 180); q.addColorStop(0, rgba(dk, 0)); q.addColorStop(1, rgba(dk, 0.75)); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  for (const [x, y, r] of [...L].sort((a, b) => a[1] - b[1])) lob(x - r * 0.12, y - r * 0.3, r * 1.1, hi, 0.62, 0.2);
  g.restore();
};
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
  const P = (pl: keyof typeof PL, x: number, y: number, z = 0): V3 => at(PL[pl], x, y, z);
  if (id === 2) roll(P("win", 0.16, 1.02, -0.2), 0.62, 0.17, f - BEAT.bonnet, 3, 3, 0.02, 1.4, "white");
  if (id === 3) { roll(P("space", 0.28, 0.42, 0.05), 0.1, 0.16, f - BEAT.bump, 5, 2, 0.02, 1, "cyan"); }
  if (id === 4) { const g = f - BEAT.born; if (g >= 0 && g < 16) for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2 + 0.2, u = g / 16, r = 0.62 + 0.9 * (1 - (1 - u) ** 2); if (Math.sin(a) > -0.45) pf(P("born", Math.cos(a) * r, 1.06 + Math.sin(a) * r * 0.85, -0.8), 0.2 + 0.18 * hash2(i, 2), i, 1 - smooth((u - 0.3) / 0.7), 0.8, i % 2 ? "gold" : "pink"); } }
  if (id === 5) { const [bx, by] = busAt(f); for (let k = 0; k < 5; k++) { const u = ((f + k * 2.6) % 13) / 13; pf(P("ride", bx - 0.72 - 0.42 * u, by - 0.1 + 0.05 * (k % 3) + 0.06 * u, 0.05), 0.15 + 0.17 * u, k, 1 - smooth(u), 0.75, k % 2 ? "gold" : "dust"); } }
  if (id === 6) for (let k = 0; k < 4; k++) { const u = ((f + k * 3) % 12) / 12; pf(P("ride", -0.52 - 0.2 * u, 0.3 + 0.1 * (k % 2) + 0.1 * u, 0.06), 0.1 + 0.12 * u, k, 1 - smooth(u), 0.75, k % 2 ? "gold" : "dust"); }
  if (id === 7) { if (f < BEAT.hit) { const [x, y, s] = fallAt(f); for (let k = 0; k < 6; k++) { const u = ((f + k * 2.2) % 13) / 13; pf(P("earth", x + (0.34 + 0.16 * (k % 2)) * (k % 3 ? 1 : -1) * s + 0.1 * u, y + 0.2 + 0.42 * u, -0.05), (0.12 + 0.16 * u) * s, k, 1 - smooth(u), 0.8, k % 2 ? "gold" : "pink"); } }
    const g = f - BEAT.hit; roll(P("earth", 0.05, 1.07, -0.3), 0.6, 0.5, g, 7, 5, 0.02, 2.2, "cyan"); roll(P("earth", 0.05, 1.2, -0.28), 0.4, 0.42, g - 1, 9, 4, 0.02, 3.5, "white"); if (g >= 0 && g < 7) for (let i = 0; i < 7; i++) pf(P("earth", 0.06 + (i - 3) * 0.13, 1.17 + 0.12 * (i % 2) + 0.012 * g, 0.34), 0.5 - 0.03 * g, i, 1 - smooth((g - 2) / 5), 0.8, i % 2 ? "cyan" : "white"); if (g >= 0 && g < 18) for (let i = 0; i < 12; i++) { const a = Math.PI * (0.06 + 0.88 * (i / 11)), u = g / 18, r = 0.7 * (1 - (1 - u) ** 2); if (Math.abs(Math.cos(a)) > 0.22 || g < 5) pf(P("earth", 0.05 + Math.cos(a) * (0.3 + r), 1.1 + Math.sin(a) * (0.12 + r * 0.8), -0.3), 0.26 * (1 - 0.4 * u), i, 1 - smooth((u - 0.35) / 0.65), 0.8, (["gold", "cyan", "white"] as Tint[])[i % 3]); } }
  if (id === 8) { const g = f - BEAT.sneeze; if (g >= 0 && g < 15) for (let i = 0; i < 10; i++) { const u = g / 15, sd = i % 2 ? 1 : -1; pf(P("cloud", sd * (0.5 + 0.09 * (i % 5) * u + 0.22 * u), 0.62 + 0.09 * (i % 4) + 0.08 * u, 0.04), 0.13 + 0.1 * hash2(i, 5), i, 1 - smooth((u - 0.2) / 0.8), 0.7, i % 3 ? "white" : "pink"); } }
  if (id === 9) { roll(P("sea", 0, 0.34, 0.06), 0.8, 0.26, f - BEAT.waveUp, 11, 4, 0.02, 1.3, "cyan"); for (const [x, a] of [[-0.55, BEAT.fishL], [0.56, BEAT.fishR]]) for (const q of [a, a + 12]) roll(P("sea", x, 0.24, 0.05), 0.2, 0.13, f - q, 13, 2, 0.02, 1.2, "cyan"); }
  if (id === 10) { roll(P("snow", 0.02, 0.43, 0.06), 0.9, 0.2, f - BEAT.mid9, 15, 3, 0.02, 1, "white"); roll(P("snow", 0.02, 0.8, 0.06), 0.74, 0.28, f - BEAT.head9, 17, 4, 0.02, 1.2, "white"); roll(P("snow", 0.02, 1.57, 0.06), 0.5, 0.16, f - BEAT.snowHat, 19, 3, 0.02, 1.2, "white"); }
  if (id === 11) BEAT.sip.forEach((a, i) => roll(P("lake", -0.36, 0.42 - 0.07 * i, 0.02), 0.85, 0.12, f - a, 21 + i, 2, 0.02, 0.8, "cyan"));
  if (id === 13) { const g = f - BEAT.shake; if (g > 0 && g < 18) for (let i = 0; i < 9; i++) { const u = ((g + i * 1.7) % 9) / 9, sd = i % 2 ? 1 : -1; if (g < 14 || u > 0.4) pf(P("tab", -0.34 + sd * (0.1 + 0.2 * u) + 0.02 * i * sd, 0.5 + 0.34 * u * (1.5 - u) + 0.03 * (i % 3), 0.05), 0.09 + 0.05 * hash2(i, 3), i, 1 - smooth(u), 0.8, i % 2 ? "cyan" : "white"); } roll(P("tab", -0.34, 0.68, 0.03), 0.5, 0.13, f - BEAT.used, 23, 2, 0.02, 1.2, "gold"); }
  if (id === 14) roll(P("line", 0.72, 2.81, -0.15), 0.9, 0.2, f - BEAT.next, 25, 3, 0.02, 1, "gold");
  if (id === 15) roll(P("room", 0.31, 0.5, 0.05), 0.42, 0.17, f - BEAT.land14, 27, 3, 0.02, 2, "cyan");
  return out;
};
