// OWNER: fx. Every EFFECT card, pure functions of (id, t): only round soft puffs of pale mist where a raft or two feet land hard. No spray, no foam, no lines. (The bass itself is drawn into the water: ba_water.ts.)
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, inShot, hookSide, clockOf, hash2, smooth, HOPS, placeOf, cutAt, Who } from "./story";
import { F, rgba } from "./ba_kit";
import { camB, ndc, visH } from "./ba_cam";
import { castOn, headAt, headScr } from "./ba_cast";
type G = CanvasRenderingContext2D;
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
type Tint = "warm" | "night";
const TINT: Record<Tint, [string, string, string]> = { warm: ["#fffaf0", "#ffe6c8", "#e8a890"], night: ["#d8f8ff", "#8ac8ff", "#5a5ae0"] };
/** one cloud: a clean flat silhouette painted with soft light only, no line, no rim */
const cloud = (g: G, v: number, c: Tint) => {
  const L = LOBES[v], [hi, md, dk] = TINT[c], shape = () => { g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } };
  const lob = (x: number, y: number, r: number, col: string, a0: number, core: number) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgba(col, a0)); q.addColorStop(core, rgba(col, a0)); q.addColorStop(1, rgba(col, 0)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  g.save(); g.beginPath(); g.rect(0, 0, 256, 178); g.clip(); shape(); g.fillStyle = md; g.fill(); shape(); g.clip();
  const q = g.createLinearGradient(0, 118, 0, 180); q.addColorStop(0, rgba(dk, 0)); q.addColorStop(1, rgba(dk, 0.75)); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  for (const [x, y, r] of [...L].sort((a, b) => a[1] - b[1])) lob(x - r * 0.12, y - r * 0.3, r * 1.1, hi, 0.62, 0.2);
  g.restore();
};
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), hk = hookSide(f), c = clockOf(f), tint: Tint = f >= 186 && f < 805 ? "night" : "warm";
  const men = inShot(id).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 90) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.2));
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = v % 4; out.push({ key: `bacl|${vv}|${tint}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tint), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
  };
  /** the puffs of a landing: a low bank rolling outward from both sides. c = the foot centre, w = its width, u = the size (m), g = frames since, n = clouds per side */
  const roll = (q0: V3, w: number, u: number, g: number, seed: number, n: number) => {
    if (g < 0 || g > 22) return;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) {
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 15 : 11) + 5 * h(3), k = g / life; if (k >= 1) continue;
      const e = 1 - Math.pow(1 - k, 3), r = u * (big ? 0.36 : j % 3 === 1 ? 0.26 : 0.19) * (0.9 + 0.3 * h(4)) * (0.5 + 0.5 * smooth((g + 1) / 3) + 0.35 * e), run = u * (big ? 0.35 + 0.4 * h(5) : 0.6 + 0.9 * h(5)), up = u * (big ? 0.06 : 0.05 + 0.1 * h(6));
      pf([q0[0] + sd * (w * (0.5 - 0.1 * h(7)) + run * e), q0[1] + r * 0.62 + up * e, q0[2] + 0.03 * (0.4 + 0.9 * h(8))], r * 2.3, seed + j + (sd > 0 ? 2 : 0) + (big ? 0 : 1), Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.35) / 0.65)), big ? 0.74 : 0.86);
    }
  };
  for (const h of HOPS) { if (hk) continue; const L = f - h.f - h.n, [a, b] = cutAt(h.f + h.n); if (L < 0 || L > 20 || f < a || f >= b) continue; const p = placeOf(h.w, f); if (p) roll([p[0], p[1] + 0.02, p[2] + 0.1], 0.34, 0.12, L, h.f, 3); }
  // the take-off out of the picture; the deep landings of the great dance
  const bean = placeOf("bean" as Who, f); if (hk && bean && c < 60) roll([0, bean[1] + 0.02, 0.1], 0.36, 0.2, c - BEAT.bounceOut, 7, 4);
  return out;
};
