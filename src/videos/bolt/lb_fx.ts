// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): round soft puffs only.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, PL, MILES, BOLT1, inShot, hash2, smooth, at, poseAt, boltAt, loopG } from "./story";
import { F, rgba } from "./lb_kit";
import { camB, ndc, visH } from "./lb_cam";
import { castOn, headAt, headScr } from "./lb_cast";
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
  const out: FxPlace[] = [], f = Math.round(t * FPS * 1e3) / 1e3, B = camB(id, Math.max(0, F(t))), tint: Tint = "white";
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
  // soft puffs where something lands or leaves: they roll outward, never at anybody's legs, never over a face
  const G0 = loopG(f), B0 = BEAT; /** a little flat curl of smoke over BEAN's hat (it runs through the loop) */
  if (id === 1 || (id === 17 && f > 640)) { const H = headAt(id, t, "bean"), up = poseAt("bean", t).hatY; for (let k = 0; k < 4; k++) { const u = (((G0 + 40 + k * 6) % 24) + 24) % 24 / 24, a = id === 17 ? smooth((f - 640) / 6) : 1 - smooth((f - 9) / 5); if (a > 0.02) pf(at(H, 0.03 + 0.13 * Math.sin(k * 2.4) + 0.05 * Math.sin(u * 5 + k), 0.3 + up + 0.12 * u, -0.05), 0.24 * (0.55 + 0.7 * u) * a, k, smooth(u * 5) * (1 - u), 0.66, k % 2 ? "violet" : "pink"); } }
  if (id === 1) { roll(at(PL.station, BOLT1[0], BOLT1[1] - 0.1, -0.12), 0.3, 0.2, f - B0.zipOut, 3, 4, 0.0, 1, "pink"); roll(at(PL.station, BOLT1[0], BOLT1[1] - 0.12, -0.12), 0.34, 0.2, f - B0.zipIn, 4, 4, 0.0, 1, "pink"); }
  if (id === 2) roll(at(PL.sunset, 0, 0.42, 0.4), 2.2, 0.34, f - B0.barBolt1, 5, 3, 0.02, 1, "pink");
  if (id === 3) { const r = boltAt(f)!; if (f < B0.stop) for (let k = 0; k < 9; k++) { const u = ((f + k * 1.7) % 11) / 11, h = hash2(k, 4), sd = k % 2 ? 1 : -1; pf(at(r.p, sd * (0.1 + 0.35 * u + 0.1 * h), -0.1 + 0.3 * (h - 0.5) - 0.12 * u, -0.25 - 2.2 * u), 0.5 * (0.5 + 0.9 * u), k, smooth(u * 5) * (1 - u), 0.7, k % 3 ? "pink" : "violet"); } roll(at(PL.street, 0, 1.0, -0.2), 0.8, 0.4, f - B0.stop, 6, 5, 0, 1, "pink"); }
  if (id === 6) { const j = f - B0.boom; for (let k = 0; k < 30; k++) { const h = hash2(k, 1), an = k * 2.399, q = Math.max(0, j - 2 * hash2(k, 2)); if (j < 0) continue; const e = 1 - Math.exp(-q / 5), R0 = (0.3 + 1.0 * Math.sqrt(k / 30)) * e, S0 = (0.55 + 0.4 * h) * e * (1 - 0.35 * smooth((f - 200) / 14)); pf(at(PL.choir, Math.cos(an) * R0 * 1.05, 1.42 + Math.sin(an) * R0 * 1.0 + 0.01 * j, -0.5 - 0.02 * k), S0, k, 1, 0.74, (["pink", "gold", "violet"] as Tint[])[k % 3]); } }
  if (id === 7) B0.thumps.forEach((q, i) => roll(at(PL.yard, 0, 1.95, -2.35), 2.2, 0.42 + 0.06 * i, f - q, 11 + i, 4, 0.0, 1, "pink"));
  if (id === 8) roll(at(PL.yard, 0, 1.2, -1.0), 2.4, 0.6, f - 248, 17, 5, 0, 1.4, "violet");
  if (id === 9) { roll(at(PL.door, 0.38, 0.66, -0.1), 1.3, 0.34, f - B0.together, 19, 4, 0, 1, "cyan"); roll(at(PL.door, -0.76, 0.66, -0.1), 0.4, 0.2, f - B0.together, 20, 2, 0, 1, "pink"); }
  if (id === 10) for (let k = 0; k < 7; k++) { const g = f - B0.gone - k * 0.5; if (g >= 0 && g < 14) pf(at(PL.start, -0.93 - 0.12 * (k % 3) + 0.05 * k, 0.46 + 0.08 * (k % 4) + 0.01 * g, -1.1), 0.4 + 0.02 * g, k, 1 - smooth((g - 3) / 11), 0.72, k % 2 ? "pink" : "violet"); }
  if (id === 12) { const go = f - B0.sprout; if (go > 0) for (let k = 0; k < 4; k++) { const u = ((go + k * 2.6) % 10) / 10; pf(at(PL.walk, 0.14 + 0.02 * Math.min(13, go) - 0.12 * u, 0.62 + 0.08 * u + 0.03 * (k % 2), -0.1), 0.16 * (0.6 + u), k, smooth(u * 5) * (1 - u), 0.7, "gold"); } }
  if (id === 14) MILES.slice(1).forEach(([q, z, x], i) => roll(at(PL.mile, x, 0.1, z - 0.2), 1.9, 0.75, f - q, 21 + i, 4, 0, 1, "gold"));
  if (id === 16) roll(at(PL.crash, 0.29, 0.74, -0.15), 1.5, 0.46, f - B0.land, 25, 5, 0, 1.3, "pink");
  if (id === 17) { const q = f - B0.boom2; for (let k = 0; k < 7; k++) { const g = q - k * 0.3; if (g >= 0 && g < 12) pf(at(PL.station, 0.42 + 0.1 * Math.sin(k * 2.4) + 0.012 * g, 0.98 + 0.09 * Math.cos(k * 1.9) + 0.012 * g, -0.3), 0.3 + 0.03 * g, k, 1 - smooth((g - 3) / 9), 0.72, k % 2 ? "white" : "violet"); } roll(at(PL.station, BOLT1[0], BOLT1[1] - 0.12, -0.12), 0.34, 0.2, f - 644, 4, 4, 0.0, 1, "pink"); }
  return out;
};
