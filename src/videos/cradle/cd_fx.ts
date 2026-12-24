// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): round soft clouds only: the dust of the landing car, small puffs behind the wheels, the soft ground of deep sleep.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, inShot, hash2, smooth, shotAt, carAt, nightAt, speedOf, CAR, TH, DEEP, BEDS, sinkAt, FLOOR_H } from "./story";
import { F, rgba } from "./cd_kit";
import { camB, ndc, visH } from "./cd_cam";
import { castOn, headAt, headScr } from "./cd_cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
/** the clouds of deep sleep [floor, x, y over its foot, width, shape] */
const CLOUDS: [number, number, number, number, number][] = [[2, 0.85, -0.5, 0.7, 0], [2, -0.85, -1.4, 0.6, 1], [3, -0.85, -0.6, 0.8, 1], [3, 0.9, -1.5, 0.7, 0], [4, 0.85, -0.5, 0.8, 1], [4, -0.9, -1.4, 0.8, 0], [5, -0.9, -0.4, 0.8, 0], [5, 0.9, -1.2, 0.8, 1], [6, -0.92, 0.75, 0.85, 1], [6, 0.95, 0.95, 0.8, 0], [6, -0.75, 0.12, 0.9, 0], [6, 0.8, 0.08, 1.0, 1]];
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
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = v % 4; out.push({ key: `kecl|${vv}|${tn}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tn), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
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
  // ---- the car lands with its whole weight
  if (id === 2) for (const x of [-0.46, 0.62]) { roll([x, 0.04, CAR.side + 0.12], 0.4, 0.26, f - BEAT.land, 5 + Math.round(x * 10), 5, 0.05, 1.2, "dust", Math.sign(x)) /* (outward only: the word stands between the wheels) */; }
  // ---- a small puff at every thump
  if (id === 3) TH.forEach((t, i) => roll([-0.46, 0.04, CAR.side + 0.1], 0.3, 0.1, f - t, 20 + i, 2, 0.03, 1, "dust"));
  // ---- little puffs that stay behind on the road
  if (shotAt(f).place === "land" && id !== 16 && id !== 18 && speedOf(f) > 0.05 && (id !== 2 || f > BEAT.land)) for (let j = 0; j < 4; j++) { const p = 7, s0 = Math.floor(f / p) * p - j * p, g = f - s0, k = g / 26; if (k >= 1 || shotAt(s0).id !== shotAt(f).id) continue; pf([carAt(f).x + CAR.x0 - 0.1 - 0.05 * g, 0.1 + 0.1 * k, 0.42], 0.24 * (0.6 + 0.9 * k), (s0 / p) & 3, 0.85 * (1 - k), 0.8, nightAt(f) > 0.5 ? "night" : "dust"); }
  // ---- soft clouds hang between the deeper floors; a bank of them lies round the bed at the bottom
  if (id === 10) for (const [j, x, y, w, v] of CLOUDS) { const wy = sinkAt(f) + BEDS.piv + 0.2 - j * FLOOR_H + y; if (wy > -1.2 && wy < 3) pf([DEEP[0] + x + 0.02 * Math.sin(f * 0.06 + j + x), wy, -1.1], w, v, 1, 0.66, "violet"); }
  // ---- the bed comes to rest on the ground of deep sleep
  if (id === 10) { roll([DEEP[0], BEDS.piv + 0.24, 0.95], 0.9, 0.3, f - BEAT.bottom, 41, 4, 0.05, 1.3, "cyan"); }
  return out;
};
