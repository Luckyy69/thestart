// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE TABLE (story HOPS, EVENTS, ROUNDS): soft flat ink-free DUST under a landing / a dead stop, round SPARKLES round a winner.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink). Round only.
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, CUTS, HOPS, ROUNDS, GATE_BEAN, LANE_X, GATE, shotAt, inShot, hookSide, hash2, smooth, nightAt, poseAt } from "./story";
import { F, rgba } from "./cast_qu_kit";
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
/** the tint per light: [light, body, shade] */
type Tint = "day" | "night" | "cine";
const TINT: Record<Tint, [string, string, string]> = { day: ["#fff8ea", "#ffe0d0", "#c79ae0"], night: ["#f2ecff", "#c9b8f4", "#7c66d4"], cine: ["#fff0dc", "#dcc0f2", "#7a5cc8"] };
/** one cloud: a clean flat silhouette (cut out: the ink pass draws the picture's lines OVER anything see-through) painted with soft light only: a lit top melting into a warm body + a tinted foot, no line, no rim */
const cloud = (g: G, v: number, c: Tint) => {
  const L = LOBES[v], [hi, md, dk] = TINT[c], shape = () => { g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } };
  const lob = (x: number, y: number, r: number, col: string, a0: number, core: number) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgba(col, a0)); q.addColorStop(core, rgba(col, a0)); q.addColorStop(1, rgba(col, 0)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  g.save(); g.beginPath(); g.rect(0, 0, 256, 178); g.clip(); shape(); g.fillStyle = md; g.fill(); shape(); g.clip();
  const q = g.createLinearGradient(0, 118, 0, 180); q.addColorStop(0, rgba(dk, 0)); q.addColorStop(1, rgba(dk, 0.75)); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  for (const [x, y, r] of [...L].sort((a, b) => a[1] - b[1])) lob(x - r * 0.12, y - r * 0.3, r * 1.1, hi, 0.62, 0.2);
  g.restore();
};
const spark = (g: G, v: number) => { const q = g.createRadialGradient(64, 64, 4, 64, 64, 60); q.addColorStop(0, "#ffffff"); q.addColorStop(0.3, "#ffffff"); q.addColorStop(0.62, ["#ffe27a", "#9af4ff", "#ffb0d8"][v]); q.addColorStop(1, ["#ffb52a", "#3ac8e8", "#ff6aa8"][v]); g.fillStyle = q; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.fill(); };
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), S = shotAt(f), tint: Tint = S.place === "cinema" ? "cine" : nightAt(f) > 0.5 ? "night" : "day";
  const men = (inShot(id)).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  /** one cloud (w0 = its width, m; al 1 .. 0 = it shrinks away); NEARER than a head it shrinks smoothly to the room beside that face; the watermark corner stays free */
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.4));
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = v % 4; out.push({ key: `qucl|${vv}|${tint}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tint), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
  };
  /** the DUST of an impact: a low bank rolling outward from both sides. c = the foot centre, w = its width, u = the size (m), n = clouds per side, dz = how far to the front it reaches */
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz: number, up0 = 1) => {
    if (g < 0 || g > 26) return;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) {
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 20 : 14) + 6 * h(3), k = g / life; if (k >= 1) continue;
      const e = 1 - Math.pow(1 - k, 3), r = u * (big ? 0.36 : j % 3 === 1 ? 0.26 : 0.19) * (0.9 + 0.3 * h(4)) * (0.5 + 0.5 * smooth((g + 1) / 4) + 0.35 * e), run = u * (big ? 0.35 + 0.4 * h(5) : 0.6 + 0.9 * h(5)), up = u * up0 * (big ? 0.06 : 0.05 + 0.1 * h(6));
      pf([c[0] + sd * (w * (0.5 - 0.2 * h(7)) + run * e), c[1] + r * 0.62 + up * e, c[2] + dz * (0.4 + 0.9 * h(8))], r * 2.3, seed + j + (sd > 0 ? 2 : 0) + (big ? 0 : 1), Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.35) / 0.65)), big ? 0.74 : 0.86);
    }
  };
  // THE DUST of every landing, stop, winning hop: off EVENTS / HOPS, at the feet (the turtle never makes any)
  if (!hookSide(f)) for (const h of HOPS) { const g = f - h.f - h.n; if (g >= 0 && CUTS.some((c) => c > h.f + h.n && c <= f)) continue; const q = h.quiet ? undefined : poseAt(h.w, t); if (!q || !q.on || h.w === "kid" || g < 0 || shotAt(h.f).id !== id) continue; const p0 = poseAt(h.w, (h.f + h.n) / FPS).p; roll(p0, h.h > 0.3 ? 0.95 : 0.6, 0.24 + 0.5 * h.h, g, h.f, h.h > 0.3 ? 7 : 3, 0.12, 0.6); }
  const go = f - BEAT.stop; if (S.id === 2 && f < 160) roll(poseAt("bean", t).p, 0.7, 0.36, go, 5, 4, 0.14, 0.6);
  // (the glass comes down: one small bank rolls out before the outer pillar, never at BEAN's shoes behind it or at the turtle)
  if (S.id === 6 && f >= BEAT.shut && f < BEAT.loopCut) { const g = f - BEAT.shut; for (const sd of [-1]) for (let j = 0; j < 3; j++) { const k = g / (10 + 3 * j); if (k >= 1) continue; const e = 1 - Math.pow(1 - k, 3), r = [0.12, 0.085, 0.06][j] * (0.6 + 0.4 * e); pf([LANE_X[0] + sd * (GATE.open / 2 + 0.08 + [0.02, 0.09, 0.14][j] + 0.16 * e), r * 0.6 + 0.05 * e, GATE.z + GATE.d / 2 + 0.12 + 0.05 * j], r * 2.2, j, Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.4) / 0.6)), 0.76); } }
  // THE SPARKLES belong to THE WINNER alone: round lights that rise behind his own shoulders, inside his own column, never over a face, never near a neighbour
  const w = ROUNDS.find((r) => f >= r.f && f < r.b);
  if (w) {
    const me = GATE_BEAN[w.lane], c = poseAt(me, t), mx = headScr(id, t, me), oth = GATE_BEAN.filter((q) => q !== me).map((q) => headScr(id, t, q)).filter((h) => isFinite(h[0]));
    for (let i = 0; i < 16; i++) {
      const sd = i % 2 ? 1 : -1, born = 1 + (i % 8) * 1.7, k = (f - w.f - born) / (11 + 4 * hash2(i, 3)); if (k <= 0 || k >= 1) continue; const e = 1 - (1 - k) * (1 - k);
      const P: V3 = [c.p[0] + sd * (0.27 + 0.13 * hash2(i, 5) + 0.05 * e), c.p[1] + c.hop + 0.75 + 0.75 * hash2(i, 7) + 0.3 * e, c.p[2] - 0.22], [nx, ny, d] = ndc(B, P), X = (nx + 1) * 720, Y = (1 - ny) * 1280, q = (0.075 + 0.06 * hash2(i, 9)) * Math.sin(k * Math.PI), rp = (q / 2 / visH(B, d)) * 2560;
      if (d < 0.4 || Math.hypot(X - mx[0], Y - mx[1]) < mx[2] * 1.3 + rp || Math.abs(X - mx[0]) > mx[2] * 1.6 || (X - rp < 700 && Y - rp < 400) || oth.some((h) => Math.abs(X - h[0]) < h[2] * 1.75 + rp && Y > h[1] - h[2] * 1.7)) continue;
      out.push({ key: "quspk|" + (i % 3), cw: 128, ch: 128, draw: (p) => spark(p.g, i % 3), x: P[0], y: P[1], z: P[2], w: q, h: q });
    }
  }
  return out;
};
