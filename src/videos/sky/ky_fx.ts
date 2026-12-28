// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): round soft puffs only.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, PL, inShot, hash2, smooth, at, shotAt, beeAt, pinAt, BLUE_PATH, VIOLET_PATH } from "./story";
import { F, rgba } from "./ky_kit";
import { camB, ndc, visH } from "./ky_cam";
import { castOn, headAt, headScr } from "./ky_cast";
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
  const id0 = PL[shotAt(f).place];
  if (id === 2) { roll(at(id0, 0.5, 2.05, -1.95), 1.6, 0.5, f - BEAT.open, 5, 3, 0.03, 1, "gold", -1); roll(at(id0, 0.35, 1.5, -1.5), 1.6, 0.45, f - BEAT.shutAll + 1, 8, 3, 0.03, 1, "white"); }
  if (id === 3) roll(at(id0, 0, 0.55, 0.05), 1.3, 0.55, f - BEAT.pop, 11, 4, -0.1, 1.5, "gold");
  if (id === 4) roll(at(id0, 0, -0.14, 0.14), 1.7, 0.36, f - BEAT.land, 7, 4, 0.03, 1, "white");
  if (id === 5) { for (const [b, x, y, sd] of [[BEAT.bounce, 0.46, 1.62, 1], [BEAT.bounce2, -0.66, 2.02, -1], [BEAT.bounce3, 0.52, 1.72, 1]]) roll(at(id0, x, y, 0.16), 0.1, 0.32, f - b, b, 2, 0.02, 1, "white", sd); }
  if (id === 6) BEAT.blueHits.forEach((b, i) => { const k = BLUE_PATH[i + 1]; roll(at(id0, k[1] + Math.sign(k[1]) * 0.24 * (Math.abs(k[1]) > 0.3 ? 1 : 0), k[2] + (Math.abs(k[1]) > 0.3 ? 0.2 : k[2] > 1 ? 0.5 : 0), -0.2), 0.12, 0.3, i === 2 ? -1 : f - b, i, 2, 0.02, 1, "cyan"); }); if (id === 6 || id === 7) { const M = id === 7; if (!M || f < BEAT.flood + 6) for (let j = 2; j < 13; j++) { const k = Math.floor(f / 2) * 2 - j * 2 + 2, g = f - k; if (k < (M ? 282 : 240) || k > (M ? BEAT.flood : 281) || g < 2) continue; const v = pinAt(k, M ? VIOLET_PATH : BLUE_PATH), S = M ? v.s : 0.56; pf(at(id0, v.x, v.y + 0.42 * S, -0.45), 0.3 * (1 - g / 28), k / 2, 1 - smooth(g / 26), 0.8, M ? "violet" : "cyan"); } }
  if (id === 7) { BEAT.violetHits.forEach((b, i) => { const k = VIOLET_PATH[i + 1]; roll(at(id0, k[1] * 1.45, k[2] + 0.25, -0.5), 0.12, 0.42, f - b, i, 2, 0.02, 1, "violet"); }); roll(at(id0, 0, 0.75, -0.5), 1.0, 0.6, f - BEAT.more, 9, 4, 0.02, 1, "violet"); }
  if (id === 9) for (const b of [393, BEAT.terrible + 9, BEAT.jump2 + 9]) roll(at(id0, 0, 0.02, 0.46), 0.55, 0.22, f - b, b, 3, 0.02, 1, "dust");
  if (id === 10) { roll(at(id0, 0.3, 0.12, -0.1), 1.2, 0.5, f - BEAT.stamp, 13, 4, 0.03, 1, "cyan"); }
  if (id === 11) roll(at(id0, 0, 0.02, 0.36), 0.5, 0.34, f - BEAT.party, 13, 3, 0.02, 1, "gold");
  if (id === 12) for (const x of [-0.53, 0, 0.53]) roll(at(id0, x, 0.02, 0.2), 0.3, 0.2, f - BEAT.day - 10, 3 + x * 10, 2, 0.02, 1, "gold");
  if (id === 14) { const g = f - BEAT.sigh - 2, b = beeAt(f); if (b && g >= 0 && g < 14) { const u = g / 14; pf(at(b.p, -0.02 + 0.02 * u, -0.17 - 0.14 * u, 0.05), 0.09 + 0.1 * u, 3, Math.min(1, (g + 1) / 3) * (1 - smooth((u - 0.4) / 0.6)), 0.8, "white"); } }
  return out;
};
