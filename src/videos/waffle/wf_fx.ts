// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): round soft clouds only: the dust of the landing sheet, of his feet, of the cabinet, of the laboratory's stage.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, HOPS, SLABS, BOARD, SIGN, HB, inShot, hash2, smooth, placeOf, onSlab, floorY, at, SKY, SKY_FOV, fallXY } from "./story";
import { F, rgba } from "./wf_kit";
import { camB, ndc, visH } from "./wf_cam";
import { castOn, headAt, headScr } from "./wf_cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
type Tint = "dust" | "gold" | "white" | "night" | "pink" | "cyan" | "violet";
const TINT: Record<Tint, [string, string, string]> = { dust: ["#fff2dc", "#ffd4a8", "#d8906a"], gold: ["#fffbe6", "#ffe8b0", "#eeb070"], white: ["#ffffff", "#f0ecff", "#a8a8e8"], night: ["#d0ccff", "#9a90ec", "#5a50b8"], pink: ["#ffeaf4", "#ffb4d4", "#e86aa4"], violet: ["#ffffff", "#dccbff", "#9a78f0"], cyan: ["#ecffff", "#a8f0f4", "#4ab8cc"] };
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
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), tint: Tint = "gold"; 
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
  // ---- a giant waffle lands: a bank of golden flour rolls out of its foot, two big ones jump up behind it (in the frozen moment they simply hang there)
  const place = id === 5 ? Math.min(f, BEAT.freeze) : f, slam = (i: number, k = 1) => { const q = SLABS[i], g = place - q.F, a = (q.yaw * Math.PI) / 180; if (g < 0) return; const s = Math.sin(a), c = Math.cos(a); for (const sd of [-1, 1]) for (let j = 0; j < 5; j++) { const h = (n: number) => hash2(i * 11 + j * 3 + sd, n), life = 18 + 8 * h(1), u = (id === 5 ? g * 0.55 : g) / life; if (u >= 1) continue; const e = 1 - Math.pow(1 - u, 2.6), l = sd * (q.q * (0.3 + 0.08 * j) + k * (0.5 + 1.1 * h(2)) * e), d = 0.25 + 0.6 * e * (0.4 + h(3)), r = k * (0.42 + 0.34 * h(4)) * (0.55 + 0.6 * e), P = onSlab(i, l, 0, d); pf([P[0], r * 0.55 + k * (0.15 + 0.5 * h(5)) * e, P[2]], r * 2.3, j + (sd > 0 ? 1 : 0), (1 - smooth((u - 0.4) / 0.6)) * Math.min(1, (g + 1) / 2), 0.78, j % 2 ? "white" : "gold"); } void s; void c; };
  if (id === 1) slam(0); if (id === 2) slam(1); if (id === 3) slam(2, 1.2); if (id === 4) slam(3); if (id === 5) slam(4, 2.4);
  // the small feet come down again
  for (const h of HOPS) if (h.w === "bean" && inShot(id).includes("bean")) { const L = h.f + h.n; if (f >= L && f < L + 20 && !(id === 5 && f > 135)) { const p = placeOf("bean", f); if (p) roll([p[0], floorY(p[0], p[2]), p[2] + 0.05], 0.4, 0.13 + h.h * 0.5, f - L, 70 + h.f, 3, 0.05, 1, "gold"); } }
  // ---- the hall: the soft puffs under WAFFLE-CELL
  for (const h of HOPS) if (h.w === "wc" && inShot(id).includes("wc")) { const L = h.f + h.n, p = placeOf("wc", f); if (p && f >= L && f < L + 20) roll(at(p, 0, 0, 0.08), 0.42, 0.05 + 0.16 * h.h, f - L, 90 + h.f, 3, 0.04, 1, "gold"); }
  // ---- the meaning comes loose; it falls into the last cloud; it is back
  if (id === 15) { const g = f - BEAT.loose; if (g >= 0) for (let j = 0; j < 5; j++) { const u = g / (10 + 3 * hash2(j, 3)); if (u < 1) { const P = onSlab(BOARD, -1.25 + 0.5 * j - 0.3 * u, 0.25 + 0.12 * hash2(j, 4) + 0.3 * u, 0.3 + 0.3 * u); pf(P, 0.5 * (0.6 + 0.6 * u), j, 1 - smooth((u - 0.4) / 0.6), 0.8, "white"); } } }
  if (id === 16) { const g = f - BEAT.plop, D = 4, H = 2 * D * Math.tan((SKY_FOV * Math.PI) / 360), [X, Y] = fallXY(BEAT.plop); if (g >= 0) for (let j = 0; j < 5; j++) { const u = g / (11 + (j % 2)); if (u < 1) { const e = 1 - Math.pow(1 - u, 2.2); pf(at(SKY, (X - 0.5) * 0.5625 * H + (j - 2) * (0.055 + 0.05 * e) * H * 0.5, (0.5 - Y + 0.004 + (0.03 - 0.006 * Math.abs(j - 2)) * e) * H, -D), 0.62 * (0.6 + 0.5 * u), j, 1 - smooth((u - 0.5) / 0.5), 0.6, "gold"); } } }
  if (id === 20) { const g = f - BEAT.slap, q = SLABS[BOARD].q; if (g >= 0) for (let j = 0; j < 10; j++) { const u = g / (12 + 4 * hash2(j, 7)); if (u >= 1) continue; const sd = j % 2 ? 1 : -1, y = 0.25 + (Math.floor(j / 2) / 4) * (q - 0.5), e = 1 - Math.pow(1 - u, 2.5); pf(onSlab(BOARD, sd * (q / 2 + 0.1 + 0.55 * e), y + 0.2 * e, 0.15), 0.62 * (0.6 + 0.5 * e), j, 1 - smooth((u - 0.4) / 0.6), 0.8, "gold"); } }
  if (id === 21) { const g = f - BEAT.open, s = SLABS[0]; if (g >= 0) for (let j = 0; j < 8; j++) { const u = g / 16; if (u < 1) pf(onSlab(0, (j - 3.5) * s.q * 0.17, 0.3 + 0.7 * u, 0.2 - 1.2 * (j % 3)), 1.1 * (0.6 + 0.5 * u), j, 1 - smooth((u - 0.4) / 0.6), 0.8, j % 2 ? "white" : "gold"); } }
  void SIGN; void HB;
  void placeOf; void smooth; return out;
};
