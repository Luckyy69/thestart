// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story BEAT, HOPS): round soft clouds only: sea spray round the box, the whale and the ship, dust under every landing, golden puffs round 11:11, warm steam at the oven.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, inShot, hookSide, clockOf, hash2, smooth, SHOTS, HOPS, placeOf, cutAt, boxAt, PASS, SEA, ROCK, MUSEUM, DESK, CITY, STAGE_D, tileAt, CASE, WALL, BOX, C0 } from "./story";
import { F, rgba } from "./el_kit";
import { camB, ndc, visH } from "./el_cam";
import { castOn, headAt, headScr } from "./el_cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
type Tint = "spray" | "dust" | "gold" | "white" | "steam";
const TINT: Record<Tint, [string, string, string]> = { spray: ["#ffffff", "#c4f6f6", "#5cc8dc"], dust: ["#fff2dc", "#ffd4a8", "#d8906a"], gold: ["#fff9c8", "#ffe05a", "#f0a030"], white: ["#ffffff", "#f0ecff", "#a8a8e8"], steam: ["#ffffff", "#fff0dc", "#ffc890"] };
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
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), hk = hookSide(f), c = clockOf(f), pl = SHOTS[id - 1].place, tint: Tint = pl === "isle" ? "dust" : "white";
  const men = inShot(id).filter((w) => castOn(id, t, w) && !PASS.includes(w as never)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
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
  for (const h of HOPS) { if (hk !== h.f < 60) continue; const g = hk ? c : f, L = g - h.f - h.n, [a, b] = hk ? [C0, 51] : cutAt(h.f + h.n); if (L < 0 || L > 20 || g < a || g >= b || h.h < 0.05 || pl === "isle") continue; const p = placeOf(h.w, f); if (p) roll([p[0], p[1] + 0.02, p[2] + 0.1], 0.34, 0.12, L, h.f, 3); }
  // ---- the hook: spray at the box on its wave, a wide splash when it lands
  if (hk) { const q = boxAt(f), L = c - BEAT.land; if (c > -10 && c < BEAT.land) for (let j = 0; j < 7; j++) { const h = (n: number) => hash2(j, n), k = ((c + 40) / 9 + h(1)) % 1; pf([q.p[0] - 0.2 - 0.2 * k * h(2) + 0.1 * (h(3) - 0.5), ROCK + 0.05 + 0.12 * k + 0.08 * h(4), 0.62 + 0.2 * h(5)], (0.13 + 0.08 * h(6)) * Math.sin(Math.PI * k), j, 1, 0.8, "spray"); } if (L >= 0) { roll([q.p[0], ROCK + 0.01, 0.66], 0.42, 0.24, L, 5, 5, 0.03, 1.4, "spray"); burst([q.p[0], ROCK + 0.05, 0.4], L, 8, 0.4, 0.2, 0.16, 15, 9, "spray"); } }
  // ---- the whale comes up / the boxes land on the pile
  if (id === 3) { for (const x of [-2.3, -1, 0.3, 1.5, 2.6]) roll([x, SEA + 0.05, -4.3], 0.9, 0.7, f - 63, 20 + Math.round(x * 3), 3, 0.1, 1.2, "spray"); }
  if (id === 4) { const Y = 0.62 + BOX.h * 1.5; roll([0.84, Y, -0.36], 0.6, 0.16, f - 76, 31, 3, 0.02, 1, "dust"); roll([-0.95, Y, -0.36], 0.6, 0.16, f - 80, 33, 3, 0.02, 1, "dust"); roll([0.86, Y + BOX.h * 1.5, -0.36], 0.6, 0.16, f - 84, 35, 3, 0.02, 1, "dust"); }
  // ---- the oven sighs, the lift breathes out
  if (id === 11) { const p = CITY[0] + 3 * STAGE_D; for (const sd of [-1, 1]) for (let j = 0; j < 6; j++) { const h = (q: number) => hash2(j + sd * 9, q), g = f - BEAT.ovenDing - 1.6 * j, k = g / 26; if (k <= 0 || k >= 1) continue; pf([p + sd * (0.42 + 0.34 * k + 0.1 * h(1)), 1.55 + 0.7 * k, -0.55 + 0.1 * h(2)], (0.14 + 0.14 * h(3)) * (0.5 + k), j, 1 - smooth((k - 0.4) / 0.6), 0.86, "steam"); } }
  // ---- golden puffs round the special one
  if (id === 14 || id === 15 || id === 16) { const T = tileAt(f), P: V3 = [MUSEUM[0] + T.p[0], T.p[1] + 0.14, T.p[2]]; if (id === 14) roll([P[0], DESK.top + 0.01, P[2] + 0.12], 0.36, 0.14, f - BEAT.tileStop, 41, 3, 0.02, 1, "gold"); if (id === 15) burst(P, f - BEAT.special, 12, 0.34, 0.3, 0.13, 20, 43, "gold"); if (id === 16) { roll([MUSEUM[0] + CASE[0], DESK.top + 0.02, CASE[2] + 0.26], 0.56, 0.16, f - BEAT.keeps, 45, 4, 0.02, 1, "white"); burst([MUSEUM[0] + CASE[0], DESK.top + 0.3, CASE[2] - 0.3], f - BEAT.keeps, 9, 0.5, 0.34, 0.16, 20, 47, "gold"); } }
  // ---- the magic round the box ... pff
  if (id === 19) { const q = boxAt(f); if (f < BEAT.magicOff + 3) for (let j = 0; j < 14; j++) { const h = (n: number) => hash2(j, n), k = (f / 24 + h(1)) % 1, a = 6.283 * h(2) + f * 0.05; pf([q.p[0] + 0.33 * Math.cos(a), ROCK + 0.04 + 0.42 * k, q.p[2] + 0.12 * Math.sin(a)], (0.08 + 0.06 * h(3)) * Math.sin(Math.PI * k) * (f < BEAT.magicOff ? 1 : 0.5), j, 1, 1, "gold"); } burst([q.p[0], ROCK + 0.18, q.p[2] - 0.1], f - BEAT.magicOff, 11, 0.42, 0.26, 0.15, 17, 51, "white"); }
  // ---- the last box of the collection
  if (id === 20) { const w = BOX.w * WALL.s, h = BOX.h * WALL.s; roll([(3 - 2) * w, WALL.y0 + 4 * h + 0.02, WALL.z + 0.2], 0.66, 0.2, f - BEAT.collector, 61, 4, 0.02, 1, "gold"); }
  // ---- the bow wave of the ship, the crab's plop
  if (id === 22) { for (let j = 0; j < 6; j++) roll([-2.6 + j * 1.05, SEA + 0.06, -6.7], 0.8, 0.8, f - 780 - (5 - j) * 1.2, 70 + j, 3, 0.1, 1.1, "spray"); roll([-0.53, ROCK + 0.01, 0.5], 0.3, 0.11, f - BEAT.crabPlop, 81, 3, 0.02, 1, "dust"); }
  return out;
};
