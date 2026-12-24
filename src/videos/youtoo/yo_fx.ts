// OWNER: fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story): round soft puffs only.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, inShot, hash2, smooth, at, clamp01, shotAt, pandaAt, quokkaAt, KIT, TRK, RACE, PLATE, TAB, BELT, ANS, SLABS, STEP_Y, frenzyAt, foodAt, racerAt } from "./story";
import { F, rgba } from "./yo_kit";
import { camB, ndc, visH } from "./yo_cam";
import { castOn, headAt, headScr } from "./yo_cast";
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
  const TT = TAB.y + 0.02, TC: V3 = [PLATE[0], TT, 0.98];
  // ---- the steam of the lasagne: a few flat round puffs that rise one by one, spread wide and shrink away
  if ((id === 1 || id === 2 || id === 21) && foodAt(f).on) for (let i = 0; i < 6; i++) { const P0 = 34, a = (((f + i * (P0 / 6) + 17) % P0) + P0) % P0, k = a / P0, x = PLATE[0] + (hash2(i, 3) - 0.5) * 0.5 + 0.03 * Math.sin(f * 0.09 + i * 2); pf([x, 0.97 + 0.17 * k, 0.6], 0.15 * (0.6 + 0.9 * k), i, smooth(k * 5) * (1 - smooth((k - 0.35) / 0.6)) * (id === 1 ? 1 : 0.8), 0.7, "gold"); }
  // ---- the lid opens: light and a flat bank to both sides
  if (id === 1) { roll([PLATE[0], TT + 0.1, 1.0], 0.6, 0.24, f + 3, 5, 4, 0.02, 1.6, "gold"); roll([-1.82, TT, 0.98], 0.7, 0.1, f - BEAT.lidLands, 7, 2, 0.02, 0.8, "white"); }
  if (id === 2) roll([PLATE[0], TT + 0.12, 1.0], 0.62, 0.17, f - BEAT.meal, 9, 3, 0.02, 1.4, "gold");
  // ---- YOU / TOO!
  if (id === 3) { roll([-0.17, TT, 0.5], 0.5, 0.17, f - BEAT.you, 11, 3, 0.03, 1, "white"); roll([0.17, TT, 0.5], 0.5, 0.21, f - BEAT.too, 13, 4, 0.03, 1.1, "gold"); }
  if (id === 4) { roll([0.0, TT, 0.5], 0.76, 0.16, 7, 13, 3, 0.03, 1.1, "gold"); }   // (they hang in the air, frozen)
  if (id === 5) { roll([-0.17, TT, 0.9], 0.34, 0.13, f - BEAT.fall1 - 5, 15, 2, 0.03, 1, "white"); roll([0.17, TT, 0.9], 0.34, 0.15, f - BEAT.fall2 - 5, 17, 3, 0.03, 1, "white"); }
  // ---- the kitchen: landings; soft puffs over the pans while it is mad
  if (id >= 8 && id <= 11) { const F0 = frenzyAt(f); for (let i = 0; i < 6; i++) { const n = 20, a = (f + i * 7) % n, k = a / n, x = [-1.12, 0.02, 1.16][i % 3]; pf(at(KIT, x + (hash2(i, 5) - 0.5) * 0.4, 1.3 + 0.3 * k, -0.8), 0.24 * (0.6 + 0.8 * k), i, F0 * smooth(k * 4) * (1 - smooth((k - 0.4) / 0.6)), 0.7, "white"); } }
  if (id === 8) { roll(at(KIT, 0, STEP_Y, 0.12), 0.7, 0.11, f - BEAT.plate1 - 10, 19, 3, 0.02, 1, "dust"); roll(at(KIT, 0, STEP_Y, 0.12), 0.7, 0.13, f - BEAT.ding - 9, 21, 3, 0.02, 1, "dust"); }
  if (id === 9) for (const [e] of SLABS) roll(at(KIT, ANS.x, BELT.y + 0.12 + 0.09 * SLABS.findIndex((q) => q[0] === e), ANS.z + 0.24), 0.56, 0.1, f - e, e, 2, 0.02, 1, "gold");
  if (id === 10) { roll(at(KIT, ANS.x, BELT.y + 0.03, ANS.z + 0.3), 0.7, 0.15, f - BEAT.answer - 2, 23, 3, 0.02, 1.2, "gold"); roll(at(KIT, ANS.x - 0.1, BELT.y + 0.03, ANS.z + 0.2), 0.4, 0.2, f - BEAT.send, 25, 4, 0.02, 1, "white", -1); }
  if (id === 12) for (const x of [-2.6, 2.6]) roll(at(KIT, x, 0.45, -2.4), 1.2, 0.34, f - BEAT.slid, 27 + x, 3, 0.05, 1, "violet");
  if (id === 13) roll(at(KIT, 0.94, 0.45, -2.5), 0.8, 0.24, f - BEAT.boxOut, 29, 3, 0.04, 1, "violet");
  if (id === 14) { roll(at(KIT, 0.52, STEP_Y + 0.02, 0.46), 0.84, 0.2, f - BEAT.boxOn, 31, 4, 0.02, 1.1, "white"); roll(at(KIT, 0.52, STEP_Y + 0.12, 0.2), 0.95, 0.13, f - BEAT.stamp, 33, 3, 0.02, 1.2, "gold"); }
  // ---- the race
  if (id === 19) { const m = racerAt("mouth", f); if (f < BEAT.go + 2) for (let i = 0; i < 4; i++) { const a = (f + i * 4) % 12, k = a / 12; pf(at(TRK, RACE.mx + (i % 2 ? 0.42 : -0.42) * (1 + 0.3 * k), 0.06 + 0.08 * k, m.p[2] - 0.1), 0.2 * (0.5 + k), i, smooth((f - BEAT.rev + 3) / 3) * (1 - smooth((k - 0.4) / 0.6)), 0.7, "white"); } roll(at(TRK, RACE.mx, 0.02, RACE.start + 0.1), 0.7, 0.26, f - BEAT.go, 35, 4, 0.03, 1, "white"); }
  if (id === 20) { const m = racerAt("mouth", f); roll(at(TRK, m.p[0], 0.02, m.p[2] + 0.1), 0.8, 0.24, f - BEAT.finish - 7, 37, 4, 0.03, 1.1, "gold"); roll(at(TRK, m.p[0] - 0.1, 0.02, -1.4), 0.9, 0.34, f - BEAT.finish + 2, 39, 4, 0.05, 1, "white"); }
  // ---- lids that clap, land, rattle
  if (id === 17) roll(TC, 0.72, 0.14, f - BEAT.clap - 1, 41, 3, 0.02, 1, "white");
  if (id === 22) { roll([PLATE[0], TT + 0.1, 1.0], 0.6, 0.24, f - 765, 5, 4, 0.02, 1.6, "gold"); roll(TC, 0.72, 0.15, f - BEAT.lidDown, 43, 3, 0.02, 1, "white"); for (const e of [724, 727, 730]) roll(TC, 0.74, 0.11, f - e, e, 2, 0.02, 1.4, "gold"); roll([-1.82, TT, 0.98], 0.7, 0.1, f - BEAT.lidUp - 9, 45, 2, 0.02, 0.8, "white"); }
  void clamp01; void shotAt; void pandaAt; void quokkaAt;
  return out;
};
