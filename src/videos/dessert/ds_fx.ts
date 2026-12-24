// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story BEAT, HOPS): round soft clouds only: the puff when he is thin again, dust under landings, golden puffs round the dessert, the smoke of the train.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, inShot, hookSide, clockOf, hash2, smooth, HOPS, placeOf, cutAt, C0, AISLE, INNER, CTRL, LAB, OUT, STATION, TABLE, CAKE_P, CAKE_S, BITES, DISHES, PIES, BUTTON, DAIS, BAR, CRATES, CRATE, cakeAt, flipAt, loopF } from "./story";
import { TIER } from "./ds_food";
import { F, rgba } from "./ds_kit";
import { camB, ndc, visH } from "./ds_cam";
import { castOn, headAt, headScr } from "./ds_cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
type Tint = "dust" | "gold" | "white" | "night" | "pink" | "cyan";
const TINT: Record<Tint, [string, string, string]> = { dust: ["#fff2dc", "#ffd4a8", "#d8906a"], gold: ["#fff9c8", "#ffe05a", "#f0a030"], white: ["#ffffff", "#f0ecff", "#a8a8e8"], night: ["#d0ccff", "#9a90ec", "#5a50b8"], pink: ["#ffeaf4", "#ffb4d4", "#e86aa4"], cyan: ["#ecffff", "#a8f0f4", "#4ab8cc"] };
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
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), hk = hookSide(f), c = clockOf(f), tint: Tint = "white";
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
  // ---- landings (behind tables only the big ones)
  for (const h of HOPS) { if (hk !== h.f < 39) continue; const g = hk ? c : f, L = g - h.f - h.n, [a, b] = hk ? [C0, 39] : cutAt(h.f + h.n); if (L < 0 || L > 20 || g < a || g >= b || h.h < 0.12) continue; const p = placeOf(h.w, f); if (p) roll([p[0], p[1] + 0.7, p[2] + 0.1], 0.4, 0.14, L, h.f, 3); }
  if (hk) roll([0.42, TABLE.top + 0.24, 0.72], 0.34, 0.09, c - BEAT.plate, 3, 2, 0.02, 1, "white");
  if (id === 3) roll([-0.1, TABLE.top + 0.01, 0.9], 0.12, 0.05, f - BEAT.crumbStop, 11, 2, 0.02, 1, "gold");
  // ---- the doors, the dessert glides in
  if (id === 5) { const z = cakeAt(f).p[2]; roll([AISLE[0], 0.12, -5.0], 2.4, 0.5, f - BEAT.doors, 21, 4, 0.2, 1.4, "gold"); roll([AISLE[0], 0.1, z + 0.8], 2.0, 0.42, f - BEAT.cakeStop + 1, 23, 5, 0.1, 1.2, "gold"); }
  // ---- THE PUFF: thin again
  if (id === 7) { const g = f - BEAT.room; for (const sd of [-1, 1]) for (let j = 0; j < 9; j++) { const h = (q: number) => hash2(j + sd * 17, q), k = g / (15 + 6 * h(1)); if (g < 0 || k >= 1) continue; const e = 1 - Math.pow(1 - k, 3); pf([sd * (0.34 + (0.3 + 0.32 * h(2)) * e), 0.84 + 0.055 * j + 0.1 * e * (h(3) - 0.3), 0.16 + 0.1 * h(4)], (0.2 + 0.16 * h(5)) * (0.7 + 0.5 * e), j, 1 - smooth((k - 0.35) / 0.65), 0.8, "white"); } }
  // ---- the crates, the crate marked 2
  if (id === 9) for (const [col, r, L] of CRATES) if (L && L >= 243) roll([INNER[0] + (col - 2) * (CRATE.p + 0.075), r * CRATE.p + 0.01, 0.06], 0.24, 0.08, f - L, L + col, 2, 0.02, 1, "dust");
  if (id === 17) { roll([-0.44, TABLE.top + 0.01, 0.74], 0.36, 0.11, f - BEAT.second, 31, 3, 0.02, 1, "white"); burst([-0.44, TABLE.top + 0.16, 0.6], f - BEAT.no2 - 1, 7, 0.24, 0.2, 0.13, 16, 33, "white"); }
  // ---- the courses land
  if (id === 12) PIES.forEach((L, i) => roll([LAB[0] + STATION - 0.51 + 0.34 * i, 0.81, 0.84], 0.26, 0.07, f - L, 40 + i, 2, 0.02, 1, "dust"));
  if (id === 13) DISHES.forEach((L, i) => { const x = LAB[0] + 2 * STATION - 0.51 + 0.34 * i; roll([x, 0.81, 0.84], 0.28, 0.1, f - L, 44 + i, 3, 0.02, 1, (["gold", "pink", "gold", "cyan"] as Tint[])[i]); });
  if (id === 14) roll([LAB[0] + 3 * STATION + BAR.xb, BAR.y + 0.05 + BAR.b * BAR.step, BAR.z + 0.1], 0.42, 0.13, f - BEAT.barB, 49, 3, 0.02, 1.2, "gold");
  // ---- the button
  if (id === 16) { const L = f - BEAT.reset; roll([CTRL[0] + BUTTON.x, DAIS.top + 0.03, DAIS.z1 - 0.06], 0.9, 0.17, L, 51, 5, 0.03, 1.3, "white"); burst([CTRL[0] + BUTTON.x, 1.5, 0.3], L, 9, 0.5, 0.3, 0.16, 18, 53, "gold"); }
  // ---- the new cloth: little puffs along its crest
  if (id === 19) { const q = flipAt(f); if (q.on) for (let j = 0; j < 5; j++) pf([q.x + 0.12 * (hash2(j, Math.floor(f / 2)) - 0.5) - 0.12, TABLE.top + 0.1 + 0.07 * j, 0.62 + 0.05 * j], 0.13, j, 1, 0.8, "cyan"); }
  // ---- tier by tier it is gone: pf
  if (id === 20) BITES.forEach((L, i) => { const n = 5 - i, y = (TIER.y0 + (n + 0.45) * TIER.h) * CAKE_S, w = TIER.w[n] * CAKE_S, g = f - L; if (g < 0 || g > 12) return; for (let j = 0; j < 6 + n; j++) { const h = (q: number) => hash2(j + i * 9, q), k = g / (8 + 4 * h(1)); if (k >= 1) continue; const u = (j + 0.5) / (6 + n) - 0.5; pf([CAKE_P[0] + u * w * (1 + 0.5 * k), y + 0.12 * (h(2) - 0.5) + 0.12 * k, CAKE_P[2] + w * 0.4 + 0.1], (0.24 + 0.1 * h(3)) * (0.8 + 0.4 * k), j, 1 - smooth((k - 0.3) / 0.7), 0.85, (["pink", "gold", "cyan"] as Tint[])[i % 3]); } });
  // ---- soft smoke over the train, dust under the wheels when it bounces
  if (id === 2 || id === 22) { for (let j = 0; j < 9; j++) { const h = (q: number) => hash2(j, q), k = (loopF(f) / 30 + j / 9) % 1; pf([OUT[0] + 3.4 - 7.6 * k, 3.1 + 0.55 * k + 0.22 * (h(1) - 0.5), -1.1], (0.5 + 1.0 * k) * (0.9 + 0.3 * h(2)), j, Math.min(1, 5 * k) * (1 - smooth((k - 0.7) / 0.3)), 0.72, "night"); } if (id === 22) for (const L of [837, 842]) roll([OUT[0] - 1.25, 0.06, 0.3], 1.5, 0.34, f - L, L, 4, 0.05, 1.1, "night"); }
  return out;
};
