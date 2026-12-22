// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE TABLE (story FALLS, PUFFS, HOPS) so picture = sound:
//   DUST: round puffs that roll out from under a shoe that lands, sized by its weight (Fall.k); the machine's cough; the lurches; THE ONE single puff at 537; the bump at the pad.
// GUARDS: nothing in front of a person ever crosses a FACE; nothing enters THE WATERMARK box. Round only; every card is a hard cut-out that SHRINKS away (never a fade).
import { INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, FALLS, PUFFS, HOPS, LV, hogQ, TOTAL, CUTS, shotAt, hookSide, clockOf, hash2, smooth, Who } from "./story";
import { F } from "./cast_es_kit";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headScr, headR } from "./cast";
type G = CanvasRenderingContext2D;
const disc = (g: G, x: number, y: number, r: number, c: string, lw = 0) => { if (lw) { g.fillStyle = INK; g.beginPath(); g.arc(x, y, r + lw, 0, 7); g.fill(); } g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const SK = { hall: ["#ffecc8", "#e8b080", "#fff8e6"], blue: ["#dcecff", "#8fa8e0", "#ffffff"], ride: ["#fff4dc", "#f0c0a0", "#ffffff"], test: ["#fffbe0", "#e8cc70", "#ffffff"] } as const;
/** three puff clouds, each a few fused ROUND lobes with one clean outline, a soft shade and a bright top */
const LOBES: [number, number, number][][] = [[[64, 64, 50]], [[46, 74, 33], [80, 72, 35], [62, 50, 38]], [[42, 68, 30], [66, 56, 38], [90, 76, 27], [62, 82, 30]]];
const puff = (g: G, k: keyof typeof SK, v: number) => {
  const L = LOBES[v]; for (const [x, y, r] of L) disc(g, x, y, r + 3.6, INK); for (const [x, y, r] of L) disc(g, x, y, r, SK[k][1]);
  g.save(); g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.clip(); for (const [x, y, r] of L) disc(g, x - 5, y - 13, r * 0.97, SK[k][0]); for (const [x, y, r] of L) disc(g, x - 11, y - 27, r * 0.9, SK[k][2]); g.restore();
};
/** the same shot piece (a puff never survives a hard cut) */
const pieceOf = (f: number) => { const g = clockOf(f); return hookSide(f) ? (g < CUTS[0] ? 0 : 1) : CUTS.filter((c) => c <= f).length; };
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), look = shotAt(f).look;
  const men = (["bean", "pal", "hog"] as Who[]).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, m: r / headR(w) }; });
  /** one puff; near a face or the watermark corner it SHRINKS smoothly to the free room (never a blink, never an overlap) */
  const pf = (Pt: V3, w0: number, v = 0) => {
    if (w0 < 0.01 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.2) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return;
    r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.25));
    if (r < 3) return; const w = (2 * r) / px;
    out.push({ key: `pf|${look}|${v}`, cw: 256, ch: 256, draw: (p) => { p.g.save(); p.g.scale(2, 2); puff(p.g, look, v); p.g.restore(); }, x: Pt[0], y: Pt[1], z: Pt[2], w, h: w, soft: false });
  };
  /** the DUST of a landing: a low bank that bursts out from under the edge, rolls outward and settles (along the screen's right R) */
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz = 0.3) => {
    if (g < 0 || g > 17) return;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) {
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 13 : 8) + 5 * h(3), k = g / life; if (k >= 1) continue; const e = 1 - Math.pow(1 - k, 3.2);
      const r = u * (big ? 0.27 : j % 3 === 1 ? 0.17 : 0.1) * (0.85 + 0.35 * h(4)) * (0.55 + 0.55 * Math.min(1, g / 2.5)) * (1 - smooth((k - 0.4) / 0.6)), run = u * (big ? 0.35 + 0.35 * h(5) : 0.7 + 0.8 * h(5)), up = u * (big ? 0.12 : 0.55 + 0.6 * h(6)), X = sd * (w * 0.4 + run * e);
      pf([c[0] + B.R[0] * X, c[1] + r * 0.75 + up * (big ? e : 4 * k * (1 - k) * 0.8), c[2] + B.R[2] * X + dz + 0.04 * j], r * 2, 1 + ((seed + j) % 2));
    }
  };
  const rel = (f0: number) => (pieceOf(f0) === pieceOf(f) ? clockOf(f) - clockOf(f0) : -1), swell = f >= 484 && f < 530 ? 0.6 : 1;
  FALLS.forEach((q, i) => { if (q.k >= 0.3 && !q.tap) roll(q.p, 0.3, 0.2 + 0.26 * q.k, rel(q.f), i, q.k > 0.7 ? 4 : 2, 0.52); });
  HOPS.forEach(([land, L], i) => { if (land < 762 || land >= 768) roll(LV(L, hogQ(L)), 0.2, 0.2, rel(land), 90 + i, 2, 0.12); });
  PUFFS.forEach((q, i) => {
    const g = rel(q.f) * swell; if (q.kind !== "one") { roll(q.p, q.w, q.u, g, 200 + i, q.n, 0.55); return; }
    // THE ONE single puff: pops up, hangs, looks at nobody, shrinks away
    if (g < 0 || g > 22) return; const k = g / 22, r = q.u * 0.5 * Math.min(1, 0.4 + g / 4) * (1 - smooth((k - 0.55) / 0.45)); pf([q.p[0] - 0.05 * k, q.p[1] + r + 0.22 * (1 - Math.pow(1 - k, 2)), q.p[2] + 0.5], r * 2, 2);
  });
  void TOTAL; return out;
};
