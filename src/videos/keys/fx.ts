// OWNER: cast + fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story PILE, BOUNCE, HOPS, BEAT): soft flat round PUFFS of snow under every plop, the snow blown off the bushes by the shout, the hops of the keys, the pictures the word bounces off.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink). Round only.
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, inShot, clockOf, hookSide, hash2, smooth, SHOTS, auroraAt, joyAt, PILE, BOUNCE, BRAIN, STUDY, GAL_Z, DUCK_D, TABLE, PANDA_W } from "./story";
import { F, rgba } from "./cast_ke_kit";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headAt, headScr } from "./cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
/** the tint per place: [light, body, shade] */
type Tint = "blue" | "aurora" | "warm" | "study" | "brain" | "gold";
const TINT: Record<Tint, [string, string, string]> = { blue: ["#ffffff", "#e6eeff", "#8fa8f0"], aurora: ["#f4fff8", "#cfe8f8", "#6f94d8"], warm: ["#fffaf0", "#ffe6cc", "#c08ac8"], study: ["#ffffff", "#fff0dc", "#e0a08a"], brain: ["#fff0ff", "#cdb4f4", "#6a4ab8"], gold: ["#fffbe0", "#ffe08a", "#f09a3a"] };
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
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), pl = SHOTS[id - 1].place, tint: Tint = pl === "study" ? "study" : pl === "brain" ? "brain" : joyAt(id, f) > 0.5 ? "warm" : auroraAt(id, f) > 0.5 ? "aurora" : "blue";
  const men = inShot(id).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  /** one cloud (w0 = its width, m; al 1 .. 0 = it shrinks away); NEARER than a head it shrinks smoothly to the room beside that face; the watermark corner stays free */
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8, tn: Tint = tint) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.4));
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
  const Y = TABLE.top, hk = hookSide(f), c = hk ? clockOf(f) : f;
  /** a round burst of n puffs from p: sideways reach rx, height ry, life L */
  const burst = (p: V3, g: number, n: number, rx: number, ry: number, u: number, L: number, seed: number, tn: Tint = tint, dirx = 0) => { if (g < 0 || g >= L) return; for (let j = 0; j < n; j++) { const h = (q: number) => hash2(seed * 11 + j, q), k = Math.min(1, g / (L * (0.7 + 0.3 * h(1)))), e = 1 - Math.pow(1 - k, 2.4), a = (j / n) * 6.283 + h(2); pf([p[0] + (Math.cos(a) * rx + dirx) * e, p[1] + (Math.sin(a) * 0.5 + 0.4) * ry * e - 0.1 * k * k, p[2] + 0.1 * Math.sin(a)], u * (0.7 + 0.6 * h(3)) * (0.6 + 0.5 * e), j, Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.3) / 0.7)), 0.8, tn); } };
  if (id === 1 || hk) PILE.forEach((q, i) => { const L = q[7]; if (L < 0) return; if ((c < 50) !== (L < 50)) return; roll([q[1], q[2], q[3] + 0.06], q[4] * 0.8, 0.16, c - L, 3 + i, 3); });
  // the snow he shakes off his hat and shoulders (behind him, to both sides)
  if (hk && c < 50) for (const g0 of [-9, 4, 17, 30, 43]) for (const sd of [-1, 1]) burst([sd * 0.3, 1.12, -0.08], c - g0 - 2, 3, 0.16, 0.14, 0.16, 11, g0 + 60 + sd, tint, sd * 0.2);
  if (id === 2) {
    const g = f - BEAT.shout; if (f >= 117 && f < 157) {
      // the shout: a bank of round snow clouds rolls away from him over the bushes; every bush loses its pillow
      for (let j = 0; j < 9; j++) burst([-0.55 - 0.42 * j, 0.95 + 0.12 * (j % 3), -0.9 - 0.62 * j], g - 1.2 * j, 4, 0.34 + 0.05 * j, 0.36, 0.4 + 0.06 * j, 17, 100 + j, tint, -0.3);
      ([[-1.0, 0.75, -2.7], [-2.15, 0.85, -3.4], [-3.5, 0.95, -4.2], [-0.72, 0.75, -4.2], [-5.4, 1.0, -4.9], [-1.75, 0.95, -5.6], [-3.3, 0.95, -6.6]] as V3[]).forEach((p, i) => burst(p, g - 1, 7, 0.75, 0.7, 0.62, 20, 130 + i, tint, -0.5));
      roll([PANDA_W[0], PANDA_W[1], PANDA_W[2] + 0.12], 0.36, 0.14, g - 2, 151, 3); roll([-0.05, Y + 0.02, 1.0], 0.9, 0.16, g - 1, 153, 5);
    }
  }
  if (id === 4) roll([DUCK_D[0], DUCK_D[1], DUCK_D[2] + 0.06], 0.22, 0.2, f - BEAT.full, 41, 4);
  if (id === 5) { BOUNCE.slice(1).forEach(([q, x, y], i) => burst([BRAIN[0] + x, y - 0.12, GAL_Z + 0.2], f - q, i === 2 ? 10 : 7, i === 2 ? 0.62 : 0.34, i === 2 ? 0.4 : 0.26, i === 2 ? 0.3 : 0.22, i === 2 ? 15 : 11, 200 + i, "brain")); burst([BRAIN[0], 2.2, GAL_Z + 0.1], f - BEAT.picture, 14, 0.95, 0.75, 0.3, 17, 211, "gold"); }
  if (id === 6 && f >= 666) { roll([0, Y + 0.02, 0.98], 0.8, 0.2, f - BEAT.smart - 1, 61, 5); roll([0, Y + 0.02, 0.98], 0.8, 0.16, f - BEAT.smart - 14, 63, 4); roll([PANDA_W[0], PANDA_W[1], PANDA_W[2] + 0.1], 0.36, 0.13, f - 685, 65, 3); }
  if (id === 7 && !hk && f >= BEAT.laugh) { roll([0.5, Y + 0.02, 0.62], 0.24, 0.13, f - BEAT.hop1 - 7, 71, 3); roll([0.68, Y + 0.02, 0.6], 0.24, 0.15, f - BEAT.hop2 - 7, 73, 3); for (let j = 0; j < 5; j++) burst([0.2 + 0.2 * j, 2.2, -0.62], f - BEAT.open - j * 0.7, 2, 0.14, -0.5, 0.2, 15, 81 + j, "warm"); }
  void STUDY; void hash2; return out;
};
