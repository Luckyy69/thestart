// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): round soft puffs only.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, SNOW, RAFT, CTRL, DORM, DORMS, BTN, inShot, hash2, smooth, at, raftAt } from "./story";
import { F, rgba } from "./pl_kit";
import { camB, ndc, visH } from "./pl_cam";
import { castOn, headAt, headScr } from "./pl_cast";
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
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), tint: Tint = "white"; 
  const men = inShot(id).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  /** one cloud (w0 = its width, m; al 1 .. 0 = it shrinks away); NEARER than a head it shrinks smoothly to the room beside that face; the watermark corner stays free */
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8, tn: Tint = tint) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.2));
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = Math.abs(Math.round(v)) % 4; out.push({ key: `kecl|${vv}|${tn}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tn), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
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
  /** flat puffs leaving a point in all directions (upright, behind the heads) */
  const burst = (c: V3, rx: number, ry: number, u: number, g: number, seed: number, n: number, tn: Tint) => { if (g < 0 || g > 20) return; for (let j = 0; j < n; j++) { const a = ((j + 0.5 * hash2(seed, j)) / n) * Math.PI * 2, life = 12 + 6 * hash2(seed + j, 3), k = g / life; if (k >= 1) continue; const e = 1 - Math.pow(1 - k, 2.6), d = 1 + 0.75 * e; pf([c[0] + Math.cos(a) * rx * d, c[1] + Math.sin(a) * ry * d, c[2]], u * (0.8 + 0.5 * hash2(seed + j, 5)) * (0.6 + 0.5 * e), j, Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.35) / 0.65)), 0.62, tn); } };
  /** flat little steam beside a head: it rises and thins out */
  const steam = (c: V3, sd: number, u: number, a: number, seed: number, tn: Tint) => { const n = 4, per = 30; for (let j = 0; j < n; j++) { const g = ((f - a + (j * per) / n) % per + per) % per, k = g / per; if (f - a < g) continue; pf([c[0] + sd * (0.04 + 0.12 * k + 0.02 * Math.sin(g * 0.3 + j)), c[1] + 0.42 * k, c[2]], u * (0.55 + 0.7 * k), seed + j, smooth(k * 5) * (1 - smooth((k - 0.45) / 0.55)), 0.55, tn); } };
  // ---- BOOM: a ring of frost
  if (id === 1) { burst([0, 1.42, -0.34], 0.66, 0.56, 0.42, f - BEAT.BOOM, 3, 16, "white"); burst([0, 1.42, -0.36], 0.8, 0.7, 0.3, f - BEAT.BOOM - 1, 9, 12, "cyan"); }
  if (id === 11) { burst([0, 1.42, -0.34], 0.66, 0.56, 0.42, f - BEAT.land, 5, 16, "white"); roll([0, 0.95, -0.45], 1.3, 0.24, f - BEAT.flip, 7, 3, 0.03, 1, "pink"); }
  if (id === 22) roll([0, 0.95, -0.45], 1.3, 0.24, f - BEAT.launch, 7, 3, 0.03, 1, "pink");
  // ---- the snow
  if (id === 3) roll(at(SNOW, -0.42, 0.03, 0.34), 1.1, 0.34, f - BEAT.hotLands, 11, 4, 0.04, 1.2, "white");
  if (id === 3 || id === 14) for (const s of [-1, 1]) steam(at(SNOW, (id === 3 ? -0.42 : -0.62) + s * 0.5, 1.05, 0.02), s, 0.17, id === 3 ? BEAT.hotLands + 2 : 500, 21 + s, "white");
  if (id === 17) roll(at(SNOW, 0.06, 0.04, 0.4), 0.9, 0.3, f - BEAT.sucked, 13, 4, 0.04, 1.4, "white");
  if (id === 21) { for (const s of [-1, 1]) steam(at(SNOW, 0.42 + s * 0.52, 2.5, -1.0), s, 0.15, 776, 31 + s, "pink"); roll(at(SNOW, -0.5, 0.04, 0.4), 1.0, 0.16, f - BEAT.rumble, 15, 3, 0.03, 1, "white"); }
  // ---- the raft: snow spray under the front edge, the splash
  if (id === 15) for (let i = 0; i < 9; i++) { const n = 11, a = (f + i * 1.7) % n, k = a / n; pf(at(RAFT, raftAt(f).x + (i % 3 === 0 ? 0.62 : -0.5) - 0.5 * k - 0.05 * (i % 4), 0.06 + 0.09 * k, 0.5 - 0.12 * (i % 4)), 0.24 * (0.6 + 0.8 * k), i, smooth(k * 4) * (1 - smooth((k - 0.4) / 0.6)), 0.62, i % 2 ? "white" : "cyan"); }
  if (id === 16) { if (raftAt(f).hop < 0.02) for (let i = 0; i < 10; i++) { const n = 12, a = (f + i * 1.9) % n, k = a / n, sd = i % 2 ? 1 : -1; pf(at(RAFT, sd * (0.6 + 0.42 * k), 0.07 + 0.1 * k, 0.5 - 0.1 * (i % 5)), 0.26 * (0.6 + 0.8 * k), i, smooth(k * 4) * (1 - smooth((k - 0.4) / 0.6)), 0.62, i % 3 ? "white" : "cyan"); } roll(at(RAFT, 0, 0.05, 0.55), 1.3, 0.42, f - BEAT.splash, 17, 5, 0.04, 1.4, "white"); }
  // ---- OVERHEATING: small flat clouds beside the head and beside the board
  if (id === 18) { for (const s of [-1, 1]) { steam([s * 0.5, 1.36, 0.05], s, 0.2, BEAT.sign, 41 + s, "white"); steam([s * 0.62, 2.0, -0.2], s, 0.18, BEAT.sign + 5, 51 + s, "white"); } roll([0, 0.98, -0.4], 1.2, 0.2, f - BEAT.hotBack, 19, 3, 0.03, 1, "pink"); }
  if (id === 10) for (const s of [-1, 1]) if (f > 388) steam([s * 0.55, 1.95, -0.25], s, 0.16, 388, 61 + s, "white");
  if (id === 13) roll(at(CTRL, BTN[0], 0.03, 0.16), 0.8, 0.2, f - 513, 23, 3, 0.03, 1, "gold");
  if (id === 19) for (const [d, t] of [[DORMS[0], BEAT.flipB], [DORMS[1], BEAT.flipA], [DORMS[2], BEAT.flipC]] as const) burst(at(DORM, d.p[0], d.p[1] + 1.42 * d.s, d.p[2] - 0.34), 0.62 * d.s, 0.52 * d.s, 0.3 * d.s, f - t - 8, 7, 12, "white");
  return out;
};
