// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story BEAT, HOPS): round soft clouds only: under every landing, under the blocks of the chair, under the paper sheets, at the golden frame.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, inShot, hookSide, hash2, smooth, SHOTS, HOPS, placeOf, cutAt, CH, GALA, GCHAIR, PAPER, COUNTER, STACK_LAND, sunAt } from "./story";
import { F, rgba } from "./bt_kit";
import { camB, ndc, visH } from "./bt_cam";
import { castOn, headAt, headScr } from "./bt_cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
type Tint = "sand" | "gold" | "white" | "pink" | "dust";
const TINT: Record<Tint, [string, string, string]> = { sand: ["#fff6dc", "#ffe0b0", "#e8a070"], gold: ["#fff0b0", "#ffc070", "#d86a6a"], white: ["#ffffff", "#e8f4ff", "#9ac0ea"], pink: ["#ffe0f4", "#ff9ad0", "#a03ab0"], dust: ["#fff2c8", "#ffd8a4", "#d8906a"] };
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
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, F(t)), hk = hookSide(f), pl = SHOTS[id - 1].place, tint: Tint = pl === "gala" ? "pink" : pl === "paper" ? "white" : sunAt(f) > 0.5 ? "gold" : "sand";
  const men = inShot(id).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  /** one cloud (w0 = its width, m; al 1 .. 0 = it shrinks away); NEARER than a head it shrinks smoothly to the room beside that face; the watermark corner stays free */
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8, tn: Tint = tint) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.2));
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = v % 4; out.push({ key: `kecl|${vv}|${tn}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tn), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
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
  /** a round burst of n puffs from p: sideways reach rx, height ry, life L */
  const burst = (p: V3, g: number, n: number, rx: number, ry: number, u: number, L: number, seed: number, tn: Tint = tint, dirx = 0) => { if (g < 0 || g >= L) return; for (let j = 0; j < n; j++) { const h = (q: number) => hash2(seed * 11 + j, q), k = Math.min(1, g / (L * (0.7 + 0.3 * h(1)))), e = 1 - Math.pow(1 - k, 2.4), a = (j / n) * 6.283 + h(2); pf([p[0] + (Math.cos(a) * rx + dirx) * e, p[1] + (Math.sin(a) * 0.5 + 0.4) * ry * e - 0.1 * k * k, p[2] + 0.1 * Math.sin(a)], u * (0.7 + 0.6 * h(3)) * (0.6 + 0.5 * e), j, Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.3) / 0.7)), 0.8, tn); } };
  // ---- landings
  if (!hk) for (const h of HOPS) { const L = f - h.f - h.n, [a, b] = cutAt(h.f + h.n); if (L < 0 || L > 20 || f < a || f >= b || h.h < 0.05) continue; const p = placeOf(h.w, f); if (p) roll([p[0], p[1] + 0.02, p[2] + 0.1], 0.34, 0.12, L, h.f, 3); }
  // ---- the blocks of the chair land
  const c = CH.p; if (id === 1) { roll([c[0], c[1] + 0.02, c[2] + 0.2], 0.55, 0.16, f, 3, 3); roll([c[0], c[1] + 0.02, c[2] + 0.2], 0.66, 0.3, f - BEAT.lastSlam, 7, 5); } if (id === 24) for (const i of [0, 1, 2, 3]) roll([c[0] + (i % 2 ? 0.24 : -0.24), c[1] + 0.02, c[2] + 0.2], 0.2, 0.15, f - 852 - STACK_LAND[i], i + 2, 2);
  if (id === 4) for (const [q, x] of [[BEAT.tok1, 1], [BEAT.tok2, -1], [BEAT.tok3, 1]]) burst([c[0] + 0.24 * x * 0.5, c[1] + 0.04, c[2] + 0.27 * x * 0.87], f - q, 5, 0.18, 0.1, 0.13, 10, q);
  if (id === 22) { roll([c[0], c[1] + 0.02, c[2] + 0.25], 0.7, 0.34, f - BEAT.fall - 5, 9, 6); burst([c[0], c[1] + 0.3, c[2]], f - BEAT.fall - 1, 9, 0.6, 0.3, 0.22, 14, 12); }
  // ---- the sheets land, the packets pop open
  if (id === 8) [2, 0, 4].forEach((d, i) => roll([PAPER[0] + [-0.53, 0, 0.55][i], COUNTER.step + 0.02, 1.0], 0.2, 0.13, f - BEAT.sheets - d, i + 40, 2));
  if (id === 10) [3, 0, 5].forEach((d, i) => burst([PAPER[0] + [-0.53, 0, 0.55][i], COUNTER.step + 0.2, 0.92], f - BEAT.ugly - d, 9, 0.36, 0.34, 0.2, 13, i + 50));
  if (id === 15) for (let q = BEAT.roll0; q < BEAT.rollStop; q += 4) burst([GALA[0] + GCHAIR[0] - 2.4 * Math.pow(1 - (q - BEAT.roll0) / (BEAT.rollStop - BEAT.roll0), 1.7) - 0.45, GCHAIR[1] + 0.06, -0.3], f - q, 3, 0.15, 0.1, 0.15, 12, q);
  if (id === 17) roll([GALA[0] + GCHAIR[0], GCHAIR[1] + 0.02, -0.1], 1.2, 0.36, f - BEAT.frameLand, 81, 6);
  return out;
};
