// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): round soft puffs only.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, FORM, STG, FR0, ISL, IN, ARCH, SHOW, DREAM, DESK_Y, doorX, inFr, inShot, hash2, smooth, at, runX } from "./story";
import { F, rgba } from "./fi_kit";
import { camB, ndc, visH } from "./fi_cam";
import { castOn, headAt, headScr } from "./fi_cast";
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
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), tint: Tint = "white"; 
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
  // ---- inside the fridge: everybody lands
  if (id === 4) { const land = (w: keyof typeof FORM, e: number, s: number) => roll(at(IN, FORM[w][0], FORM[w][1] + 0.02, FORM[w][2] + 0.16), 0.9, 0.2, f - e, s, 3, 0.03, 1, "white"); land("mustard", 107, 3); land("cheese", 107, 5); land("carton", 107, 7); land("leftovers", 111, 9); roll(at(IN, 0, 0.02, 0.44), 0.9, 0.2, f - BEAT.hidden, 11, 3, 0.03, 1, "white"); }
  // ---- it GROWS: puffs roll out from under the mountain
  if (id === 7) { roll(at(DREAM, 0.42, 0.5, -1.0), 0.5, 0.12, f - BEAT.food - 2, 13, 2, 0.03, 1, "gold"); roll(at(DREAM, 0.42, 0.15, -1.0), 2.3, 0.42, f - BEAT.grow - 4, 15, 4, 0.05, 1.2, "pink"); }
  // ---- the archive: CAKE; hops
  if (id === 11) { roll(at(ARCH, 0, 2.0, -0.6), 1.5, 0.42, f - BEAT.cake, 17, 4, 0.03, 1.2, "gold"); for (const [x, z, e] of [[0, 0.12, 405], [-0.98, -0.36, 407], [0.98, -0.36, 409]]) roll(at(ARCH, x, DESK_Y + 0.02, z), 0.8, 0.14, f - e, e, 2, 0.02, 1, "gold"); }
  // ---- the game show: the leaf shoots up; he skids; the CAKE
  if (id === 12) for (const [i, e] of [[0, BEAT.d1], [1, BEAT.d2], [2, BEAT.d3]]) roll(at(SHOW, doorX(i), 0.04, -0.98), 0.7, 0.2, f - e + 1, e, 2, 0.03, 1, "white");
  if (id === 13) roll(at(SHOW, doorX(3), 0.95, -1.3), 0.8, 0.3, f - BEAT.d4 - 3, 21, 4, 0.03, 1, "gold");
  if (id === 14) for (let i = 0; i < 5; i++) { const n = 10, a = (f + i * 2) % n, k = a / n; pf(at(SHOW, runX(f - a) - 0.12 - 0.05 * i, 0.07 + 0.06 * k, 0.06), 0.2 * (0.6 + 0.7 * k), i, smooth(k * 4) * (1 - smooth((k - 0.4) / 0.6)), 0.75, "white"); }
  if (id === 15) { roll(at(SHOW, doorX(14) + 0.1, 0.03, 0.12), 0.5, 0.24, f - BEAT.stop, 23, 4, 0.03, 1, "white"); roll(at(SHOW, doorX(15), 0.04, -0.98), 0.7, 0.2, f - BEAT.d6 + 1, 25, 2, 0.03, 1, "white"); }
  // ---- the fridge shuts
  if (id === 3 || id === 20) for (const e of id === 3 ? [BEAT.shut] : [BEAT.shut2, BEAT.slam]) roll([FR0.x0 + 0.34, 1.0, FR0.z + 0.2], 0.5, 0.18, f - e, e, 3, 0.03, 1, "night");
  if (id === 20) { const c = inFr([0.32, 0.85, -0.4]); roll(c, 0.42, 0.13, f - BEAT.cakeOut - 6, 27, 3, 0.02, 1, "gold"); }
  void STG; void ISL;
  return out;
};
