// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): round soft puffs only.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, PL, TY, inShot, hash2, smooth, at, BLOWS, gapAt, cubesAt, scaleAt } from "./story";
import { doorXY } from "./cb_cards";
import { F, rgba } from "./cb_kit";
import { camB, ndc, visH } from "./cb_cam";
import { castOn, headAt, headScr } from "./cb_cast";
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
  // soft puffs where something lands: they roll outward along the table, never at anybody's legs
  const cx = () => cubesAt(f)[0]; if (id === 1) { const c = cx(); roll(at(c.p, 0.03, 0.01, -0.3), 0.4, 0.2, f - BEAT.land0, 3, 3, 0.02); }
  if (id === 2) for (let k = 0; k < 7; k++) { const u = ((f + k * 1.7) % 12) / 12, h = hash2(k, 4); if (f > 54 && f < 79) pf(at(PL.swirl, 0.42 + (h - 0.5) * 0.7 * (1 - u), 1.14 + 0.5 * (1 - u), -0.12), 0.16 * (1 - 0.5 * u), k, smooth(u * 4) * (1 - u), 0.7, "gold"); }
  if (id === 3) { roll(at(PL.swirl, 0.3, 1.09, 0.2), 0.5, 0.34, f - BEAT.lid, 5, 4, 0.02, 1.8, "gold"); roll(at(PL.swirl, 0.3, TY, -0.14), 0.5, 0.2, f - BEAT.land3, 6, 2); }
  if (id === 4) for (let i = 0; i < 5; i++) roll(at(PL.atoms, 0, 0.54 + i * 0.13, -0.05), 0.62, 0.14, f - BEAT.boxes0 - 2 - i * 3, 21 + i, 2, 0, 1, i % 2 ? "gold" : "white");
  if (id === 5) BEAT.doors.forEach((q, i) => { const [x, y] = doorXY(i), g = f - q - 2; if (g >= 0 && g < 15) for (let k = 0; k < 3; k++) { const u = g / 15, h = hash2(i, k); pf(at(PL.cab, x + (h - 0.5) * 0.24 + 0.05 * u, y - 0.05 + 0.2 * u + 0.06 * k, 0.05), 0.2 * (0.5 + 0.7 * u), i + k, smooth((g + 1) / 2) * (1 - smooth((u - 0.3) / 0.7)), 0.75, "violet"); } });
  if (id === 7) BEAT.rise.forEach((q, i) => { for (const sd of [-1, 1]) roll(at(PL.stad, sd * (1.6 + i), 1.6 + i * 1.1, -3.6 - i), 2.2, 0.9, f - q - 4, 31 + i, 3, 0, 1, "pink"); });
  if (id === 11) roll(at(PL.stad, 0.185, 0.0, 0.08), 0.09, 0.035, f - BEAT.pennant1, 41, 2, 0.01, 1, "white");
  if (id === 12 || id === 13) BLOWS.forEach((q, i) => { const g = f - q + 1, big = i === 4; if (g < 0 || g > 24) return; for (let k = 0; k < (big ? 16 : 11); k++) { const h = (n: number) => hash2(i * 9 + k, n), life = 14 + 9 * h(1), u = g / life; if (u >= 1) continue; const e = 1 - (1 - u) ** 2, sd = k % 2 ? 1 : -1; pf(at(PL.press, (h(2) - 0.5) * 1.5 * gapAt(q) + sd * e * (0.12 + 0.62 * h(3)), 1.75 + 0.35 * h(4) + e * (0.5 + 0.55 * h(5)), -0.12), (big ? 0.42 : 0.32) * (0.6 + 0.6 * h(6)) * (0.5 + 0.7 * e), k, smooth((g + 1) / 3) * (1 - smooth((u - 0.45) / 0.55)), 0.72, k % 3 ? "white" : "cyan"); } });
  if (id === 13) roll(at(PL.press, 0, 1.43, 0), 0.34, 0.3, f - BEAT.pop, 43, 4, 0.02, 1.4, "gold");
  if (id === 14) roll(at(PL.land, -0.04, TY, -0.14), 0.42, 0.3, f - BEAT.land14, 45, 4, 0.02, 1.2, "gold", 1);
  if (id === 15) roll(at(PL.dune, 0.28, 0.655, -0.14), 0.22, 0.2, f - BEAT.thud, 47, 3, 0.02, 1, "gold");
  if (id === 16) { BEAT.rows.forEach((q, i) => roll(at(PL.scale, scaleAt(f).L[0], scaleAt(f).L[1] + i * 0.074, 0.05), 0.98, 0.15, f - q - 2, 51 + i, 2, 0, 1, "gold")); roll(at(PL.scale, 0.76, 0.72, -0.14), 0.5, 0.34, f - BEAT.slam16, 61, 4, 0.02, 1.2, "gold"); roll(at(PL.scale, 0.965, 0.78, -0.14), 0.3, 0.2, f - BEAT.ponyLands, 63, 2, 0.02, 1, "white"); }
  if (id === 18) for (let k = 0; k < 3; k++) { const u = (f - BEAT.open18 - 1 - k) / 14; if (u > 0 && u < 1) pf(at(PL.blue2, 0.22 + 0.1 * k, TY + 0.44 + 0.3 * u, 0.2), 0.16 * (0.6 + 0.6 * u), k, smooth(u * 6) * (1 - u), 0.75, "night"); }
  if (id === 19) roll(at(PL.relax, 0.32, TY + 0.02, -0.14), 0.44, 0.16, f - 575, 65, 2, 0.02, 1, "gold");
  if (id === 20) roll(at(PL.proud, 0.02, TY, -0.14), 0.36, 0.16, f - 599, 67, 2);
  if (id === 21) for (const q of [BEAT.jump21 + 9, BEAT.jump21b + 9]) roll(at(PL.sci, 0.28, TY, -0.14), 0.64, 0.26, f - q, 69 + q, 3, 0.02, 1, "gold");
  return out;
};
