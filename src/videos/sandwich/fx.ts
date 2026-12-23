// OWNER: cast + fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story LANDS, GHOSTS, HOPS, EVENTS): soft flat round PUFFS under every landing, the pale blue GHOST sandwiches, PAL's THOUGHT CLOUD with its parade
// of thirty candies, warm steam over the basins + the star sandwich.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink). Round only.
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, LANDS, sandsAt, inShot, clockOf, hookSide, hash2, smooth, duskAt, SHOTS, LAB, PT, PZ, BEAT_P, loopF, TOTAL } from "./story";
import { F, rgba, UM } from "./cast_sa_kit";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headAt, headScr } from "./cast";
import { drawSand } from "./cast_sa_sand";
import { SU } from "../bridge/cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
/** the tint per place: [light, body, shade] */
type Tint = "gold" | "dusk" | "diner" | "lab" | "ghost" | "grey";
const TINT: Record<Tint, [string, string, string]> = { gold: ["#fffaf0", "#ffe6d0", "#d8a0c8"], dusk: ["#fff0e0", "#c9c4f4", "#6f74c8"], diner: ["#fff6ea", "#ffd8d0", "#c47ab0"], lab: ["#ffffff", "#e8fff8", "#8ad0cc"], ghost: ["#ffffff", "#d8f2ff", "#8ab8f0"], grey: ["#e8e4f0", "#b8b2cc", "#7a729a"] };
/** one cloud: a clean flat silhouette painted with soft light only: a lit top melting into a warm body + a tinted foot, no line, no rim */
const cloud = (g: G, v: number, c: Tint) => {
  const L = LOBES[v], [hi, md, dk] = TINT[c], shape = () => { g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } };
  const lob = (x: number, y: number, r: number, col: string, a0: number, core: number) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgba(col, a0)); q.addColorStop(core, rgba(col, a0)); q.addColorStop(1, rgba(col, 0)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  g.save(); g.beginPath(); g.rect(0, 0, 256, 178); g.clip(); shape(); g.fillStyle = md; g.fill(); shape(); g.clip();
  const q = g.createLinearGradient(0, 118, 0, 180); q.addColorStop(0, rgba(dk, 0)); q.addColorStop(1, rgba(dk, 0.75)); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  for (const [x, y, r] of [...L].sort((a, b) => a[1] - b[1])) lob(x - r * 0.12, y - r * 0.3, r * 1.1, hi, 0.62, 0.2);
  g.restore();
};
/** a soft round wisp of steam (see-through) */
const wisp = (g: G, a: number) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 62); q.addColorStop(0, rgba("#ffffff", a)); q.addColorStop(0.5, rgba("#ffffff", a * 0.55)); q.addColorStop(1, rgba("#ffffff", 0)); g.fillStyle = q; g.fillRect(0, 0, 128, 128); };
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), pl = SHOTS[id - 1].place, tint: Tint = pl === "lab" ? "lab" : pl === "diner" ? "diner" : duskAt(id, f) > 0.5 ? "dusk" : "gold";
  const men = inShot(id).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  /** one cloud (w0 = its width, m; al 1 .. 0 = it shrinks away); NEARER than a head it shrinks smoothly to the room beside that face; the watermark corner stays free */
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8, tn: Tint = tint) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.4));
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = v % 4; out.push({ key: `sacl|${vv}|${tn}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tn), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
  };
  /** the puffs of a landing: a low bank rolling outward from both sides. c = the foot centre, w = its width, u = the size (m), g = frames since, n = clouds per side */
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz = 0.03, up0 = 1, tn: Tint = tint) => {
    if (g < 0 || g > 22) return;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) {
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 15 : 11) + 5 * h(3), k = g / life; if (k >= 1) continue;
      const e = 1 - Math.pow(1 - k, 3), r = u * (big ? 0.36 : j % 3 === 1 ? 0.26 : 0.19) * (0.9 + 0.3 * h(4)) * (0.5 + 0.5 * smooth((g + 1) / 3) + 0.35 * e), run = u * (big ? 0.35 + 0.4 * h(5) : 0.6 + 0.9 * h(5)), up = u * up0 * (big ? 0.06 : 0.05 + 0.1 * h(6));
      pf([c[0] + sd * (w * (0.5 - 0.1 * h(7)) + run * e), c[1] + r * 0.62 + up * e, c[2] + dz * (0.4 + 0.9 * h(8))], r * 2.3, seed + j + (sd > 0 ? 2 : 0) + (big ? 0 : 1), Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.35) / 0.65)), big ? 0.74 : 0.86, tn);
    }
  };
  const Y = PT - 0.02, Zp = PZ + 0.12, hk = hookSide(f), c = hk ? clockOf(f) : f;
  if (hk && id !== 3) { if (c < 46) { roll([0.13, Y, Zp], 0.34, 0.24, c - BEAT.land0, 3, 4); roll([0.13, Y, Zp], 0.34, 0.12, c - 38, 5, 2); } }
  if (id === 2) { if (f < 137) for (const s of [-1, 1]) LANDS.twins.forEach((L, i) => roll([s * 0.27, Y, Zp], 0.34, i === 4 ? 0.2 : 0.12, f - L, 11 + i + s, i === 4 ? 3 : 2)); else roll([-0.3, Y, Zp], 0.34, 0.16, f - BEAT.boring - 3, 23, 3, 0.03, 1, "grey"); }
  if (id === 3 && f >= 243) LANDS.own.forEach((L, i) => roll([-0.24, Y, Zp], 0.34, i === 4 ? 0.2 : 0.12, f - L, 31 + i, i === 4 ? 3 : 2));
  if (id === 5) { roll([LAB[0], Y - 0.02, 0.9], 0.62, 0.22, f - BEAT.bowlLand, 41, 3); if (f >= BEAT.pop && f < BEAT.pop + 7) for (let j = 0; j < 9; j++) { const a = j * 0.7, e = 1 - Math.pow(1 - (f - BEAT.pop) / 7, 2); pf([LAB[0] + Math.cos(a) * (0.25 + 0.34 * e), 2.02 + Math.sin(a) * (0.1 + 0.2 * e), 0.02], 0.3 * (1 - 0.3 * e), j, 1 - (f - BEAT.pop) / 7.2, 0.8, "ghost"); } }
  if (id === 7 && f >= 627) { [648, 655, 662].forEach((L, i) => roll([200.42, i ? 0.03 : 0.23, [-3.85, -2.2, -0.9][i]], 0.45, 0.3, f - L, 51 + i, 3, 0.06)); roll([200.34, Y, Zp], 0.34, 0.24, f - BEAT.arrive, 57, 4); roll([200.34, Y, Zp], 0.34, 0.14, f - 711, 59, 2); }
  if (id === 9) roll([-0.24, Y, Zp], 0.34, 0.2, f - 700, 61, 3);
  if (id === 7 && f >= BEAT.bored && f < 608) roll([200, Y, 0.42], 0.4, 0.2, f - BEAT.bored - 3, 63, 3, 0.03, 1, "grey");
  // THE GHOSTS: pale blue, glowing sandwiches (their poof when they melt into him)
  for (const s of sandsAt(id, f)) if (s.ghost && s.fade > 0.03) { const w = 0.56 * s.s * (0.35 + 0.65 * s.fade), N = 640, k = N / (0.56 * UM); out.push({ key: `sagh|${JSON.stringify([s.parts, s.sq.toFixed(3), s.lean.toFixed(3), s.face])}`, cw: N, ch: N, draw: (p) => { const g = p.g; g.save(); g.translate(N / 2, N * 0.84); g.scale(k, k); g.translate(-300, -975); drawSand(p, s); g.restore(); g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(120,196,255,0.3)"; g.fillRect(0, 0, N, N); const q = g.createLinearGradient(0, N * 0.3, 0, N * 0.85); q.addColorStop(0, "rgba(255,255,255,0.45)"); q.addColorStop(0.6, "rgba(255,255,255,0)"); q.addColorStop(1, "rgba(90,150,255,0.35)"); g.fillStyle = q; g.fillRect(0, 0, N, N); g.restore(); }, x: s.p[0], y: s.p[1] + 0.34 * w, z: s.p[2], w, h: w }); }
  // STEAM: over the basins, over the star sandwich (round soft wisps, they never stop at the seam)
  if (pl === "terrace") { const S: [number, number, number, number, number][] = [[1.05, 0.4, -2.95, 0.75, 7], [-1.55, 0.34, -3.35, 0.6, 5]]; for (const [x, y, z, w, n] of S) for (let i = 0; i < n; i++) { const m = 8 + (i % 3) * 2, u = ((loopF(f) / TOTAL) * m + i / n) % 1, a = Math.sin(u * Math.PI); out.push({ key: `sawi|${Math.round(a * 8)}`, cw: 128, ch: 128, soft: true, draw: (p) => wisp(p.g, (0.34 * Math.round(a * 8)) / 8), x: x + (hash2(i, 3) - 0.5) * w * 1.3 + 0.12 * Math.sin(u * 5 + i), y: y + 0.85 * u, z, w: 0.45 + 0.5 * u, h: 0.42 + 0.45 * u }); } }
  void BEAT_P; void SU; return out;
};
