// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): round soft clouds only: dust under landings, the thought cubes that burst, the breath of the lid.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, inShot, hookSide, clockOf, hash2, smooth, placeOf, shotAt, SEAT, RING, CONEF, STUDY, PITCH, COCK, DESK, CUBES, CFALL, FALLS } from "./story";
import { F, rgba } from "./wa_kit";
import { camB, ndc, visH } from "./wa_cam";
import { castOn, headAt, headScr } from "./wa_cast";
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
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), tint: Tint = "white"; void hookSide; void clockOf;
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
  if (id === 2) { const p = placeOf("bean", f); if (p) roll([p[0], 0.03, p[2] + 0.12], 0.3, 0.13, f - BEAT.spin - 8, 5, 2, 0.03, 1, "gold"); }
  if (id === 3) roll([SEAT[0], SEAT[1] + 0.02, SEAT[2] + 0.3], 0.46, 0.11, f - BEAT.birdSit, 7, 2, 0.02, 1, "gold");
  if (id === 6) for (const q of [189, 194, 200]) roll([placeOf("bean", f)![0] + 0.1, 0.03, -0.7], 0.2, 0.07, f - q, q, 1, 0.02, 1, "gold");
  // ---- the lid shuts: a soft breath of dust from the rim
  if (id === 8) for (let j = 0; j < 7; j++) burst([-1.5 + 0.5 * j, RING.holeY - 0.3, -1.9], f - BEAT.lidShut, 2, 0.5, -0.5, 0.55, 20, 41 + j, "dust");
  // ---- the pitch: a puff under every falling block, the stumble
  if (id === 12) { for (const [k, L] of CONEF) roll([STUDY[0] + PITCH.laneX + k * PITCH.gap, 0.04, PITCH.laneZ + 0.2], 0.4, 0.12, f - L - 6, k, 2, 0.02, 1, "white"); const p = placeOf("p0", f)!; roll([p[0], 0.04, p[2] + 0.12], 0.34, 0.14, f - BEAT.worse - 6, 61, 2, 0.02, 1, "white"); }
  if (id === 10 || id === 13 || id === 14) for (const w of ["p0", "p1"] as const) for (let j = 0; j < 4; j++) { const s0 = Math.floor(f / 5) * 5 - j * 5; if (s0 < shotAt(f).a) continue; const p = placeOf(w, s0)!; const g = f - s0, k = g / 14; if (k >= 1) continue; pf([p[0] - 0.12, 0.06 + 0.05 * k, p[2] - 0.05], 0.2 * (0.6 + 0.6 * k), j, 0.9 - 0.9 * k, 0.8, "white"); }
  // ---- the wheel lands on the desk
  if (id === 16) roll([COCK[0], DESK.top + 0.03, DESK.z1 + 0.1], 0.95, 0.15, f - BEAT.wheel, 71, 3, 0.02, 1.2, "white");
  // ---- a thought leaves the head
  if (id === 18) for (const c of CUBES) burst([0, 1.62, -0.45], f - c.land + 6, 2, 0.36, 0.2, 0.14, 9, Math.round(c.land), "violet");
  // ---- EVERYTHING comes down: the thought cubes burst, dust all round
  if (id === 19) { CFALL.forEach((c, i) => { if (i < CFALL.length - 1) burst([c[0], c[1], c[2]], f - c[3], 5, 0.4, 0.35, 0.34, 15, 80 + i, "violet"); }); FALLS.forEach((r, i) => roll([r.p[0], r.p[1] + 0.04, r.p[2] + 0.2], 0.4, r.p[2] > 0 ? 0.1 : 0.2, f - r.L, 90 + i, 2, 0.03, 1.1, "white")); for (const sd of [-1, 1]) roll([sd * 0.7, 0.9, 0.9], 0.5, 0.34, f - BEAT.boom, 110 + sd, 4, 0.1, 1.6, "white"); }
  if (id === 20) FALLS.forEach((r, i) => { if (i > 8) roll([r.p[0], r.p[1] + 0.04, r.p[2] + 0.2], 0.4, 0.12, f - r.L, 90 + i, 2, 0.03, 1.1, "white"); });
  return out;
};
