// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story BEAT, HOPS): round soft clouds only: dust at the giant wall, the floor block and the slabs, a puff under every landing, soft green puffs at the splash.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, TOTAL, BEAT, inShot, hookSide, clockOf, hash2, smooth, SHOTS, HOPS, placeOf, cutAt, PASS, C0, COURT, WALLZ, HALL, SLAB_Z, slabAt, FALL, CUBES, OFFICE, DESK, GATES, NEAR } from "./story";
import { F, rgba } from "./lr_kit";
import { camB, ndc, visH } from "./lr_cam";
import { castOn, headAt, headScr } from "./lr_cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
type Tint = "green" | "dust" | "gold" | "white";
const TINT: Record<Tint, [string, string, string]> = { green: ["#d8ff8a", "#8ae04a", "#3a9a34"], dust: ["#fff2dc", "#ffd4a8", "#d8906a"], gold: ["#fff9c8", "#ffe05a", "#f0a030"], white: ["#ffffff", "#f0ecff", "#a8a8e8"] };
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
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), hk = hookSide(f), c = clockOf(f), pl = SHOTS[id - 1].place, tint: Tint = pl === "temple" || pl === "gates" ? "dust" : "white";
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
  // ---- landings
  for (const h of HOPS) { if (hk !== h.f < 60) continue; const g = hk ? c : f, L = g - h.f - h.n, [a, b] = hk ? [C0, 51] : cutAt(h.f + h.n); if (L < 0 || L > 20 || g < a || g >= b || h.h < 0.05 || h.w === "mini" || (id === 3)) continue; const p = placeOf(h.w, f); if (p) roll([p[0], p[1] + 0.02, p[2] + 0.1], 0.34, 0.12, L, h.f, 3); }
  const P = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
  // ---- the gates fly open, the giant wall stops: dust along its foot
  if (hk) { for (const [L, u] of [[BEAT.wallStop - TOTAL, 1], [BEAT.gatesOpen, 0.8]]) for (const x of [-5.6, -2.6, 0, 2.6, 5.6]) roll([x, COURT + 0.7, WALLZ + 1.8], 1.4, 1.5 * u, c - L, 20 + Math.round(x * 3), 3, 0.2, 1); if (c < 1) for (let j = 0; j < 14; j++) { const h = (q: number) => hash2(j, q), k = ((c + 20) / 10 + h(1)) % 1; pf([-6.5 + 13 * h(2), COURT + 0.8 + 0.7 * k, WALLZ + 2 + h(3)], 1.6 * Math.sin(Math.PI * k), j, 1, 0.8); } }
  // ---- BOING: the floor block, up and down
  if (id === 3) { for (const L of [BEAT.boing, BEAT.down]) roll([0, 0.03, 0.2], 1.1, 0.24, f - L, L, 5, 0.03, 1.2); }
  // ---- the slabs grind apart
  if (id === 5) { const k = slabAt(f); if (f > BEAT.slabs - 1 && f < BEAT.slabsOpen + 12) for (const sd of [-1, 1]) for (let j = 0; j < 7; j++) { const h = (q: number) => hash2(j + sd * 5, q), g = ((f - BEAT.slabs) / 11 + h(1)) % 1; pf(P(HALL, sd * (0.2 + 2.45 * k + 0.5 * h(2)), 0.08 + 0.42 * g, SLAB_Z + 0.5 + 0.5 * h(3)), 0.62 * Math.sin(Math.PI * g) * (1 - smooth((f - BEAT.slabsOpen) / 11)), j, 1, 0.8, "gold"); } }
  // ---- the cubes and the pillow land
  if (id === 7) FALL.forEach((q, i) => roll(P(CUBES, q.x, q.y + 0.02, q.z + q.s * 0.4), q.s * 1.1, 0.17, f - q.L, 40 + i, 3, 0.04, 1));
  // ---- the question block lands: every, single, TIME
  if (pl === "office") { const L = id === 12 ? BEAT.tile1 : id === 13 ? BEAT.every + 1 : id === 14 ? BEAT.single + 1 : BEAT.time + 1; roll(P(OFFICE, 0, DESK.top + 0.01, 0.84), 0.24, 0.13 + 0.03 * (id - 12), f - L, id, 4); if (id === 15) for (const sd of [-1, 1]) roll(P(OFFICE, sd * 0.74, DESK.top + 0.01, 0.8), 0.5, 0.2, f - L - 1, 60 + sd, 4); }
  // ---- the halves close
  if (id === 20) for (const sd of [-1, 1]) roll([sd * 0.6, COURT + 0.7, WALLZ + 1.8], 3, 1.6, f - BEAT.folded, 70, 4, 0.2, 1);
  // ---- the run and the splash
  if (id === 22) { if (f < BEAT.leap + 14) roll(P(GATES, NEAR.x, 0.03, 0.7), 0.4, 0.14, f - BEAT.leap, 81, 4, 0.05, 1); for (const sd of [-1, 1]) roll(P(GATES, NEAR.x + sd * 0.28, NEAR.rim, 0.12), 0.5, 0.2, f - BEAT.splash, 83 + sd, 4, 0.04, 1.3, "green"); }
  return out;
};
