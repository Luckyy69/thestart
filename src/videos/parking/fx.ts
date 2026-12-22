// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE TABLE (story EVENTS, volAt, pulseAt) so picture = sound:
//   DUST: soft, flat, warm-tinted clouds without ink (four broad shapes, never two alike side by side) under a brake / a stop / a hop / the blast; PUDDLE RIPPLES: flat round rings on the wet street on every loud beat; the tiny note's soft POP (205).
// GUARDS: nothing NEARER than a head ever crosses its FACE (clouds may roll up behind the heads); nothing enters THE WATERMARK box. Round only; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, EVENTS, NOTES, BEAT, LOUD_BEATS, BEAT_P, CAR, LOT_CARS, shotAt, hookSide, wrapF, hash2, smooth, carAt, lotCarAt, noteAt, volAt, Who } from "./story";
import { F, rgba } from "./cast_pk_kit";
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
type Tint = "neon" | "moon" | "cine" | "warm";
const TINT: Record<Tint, [string, string, string]> = { neon: ["#fff0d8", "#d8b4f0", "#7c5cd0"], moon: ["#f2f6ff", "#b9c8f4", "#7482d4"], cine: ["#fff4cc", "#e6c4ee", "#8f6fd6"], warm: ["#fff0d8", "#d4b6f2", "#7c5cd0"] };   // (a lilac body under a warm light: never skin-coloured)
/** one cloud: a clean flat silhouette (cut out: the ink pass draws the picture's lines OVER anything see-through) painted with soft light only: a lit top melting into a warm body + a tinted foot, no line, no rim */
const cloud = (g: G, v: number, c: Tint) => {
  const L = LOBES[v], [hi, md, dk] = TINT[c], shape = () => { g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } };
  const lob = (x: number, y: number, r: number, col: string, a0: number, core: number) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgba(col, a0)); q.addColorStop(core, rgba(col, a0)); q.addColorStop(1, rgba(col, 0)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  g.save(); g.beginPath(); g.rect(0, 0, 256, 178); g.clip(); shape(); g.fillStyle = md; g.fill(); shape(); g.clip();
  const q = g.createLinearGradient(0, 118, 0, 180); q.addColorStop(0, rgba(dk, 0)); q.addColorStop(1, rgba(dk, 0.75)); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  for (const [x, y, r] of [...L].sort((a, b) => a[1] - b[1])) { lob(x + r * 0.08, y + r * 0.1, r * 1.06, md, 0.9, 0.62); lob(x - r * 0.2, y - r * 0.32, r * 0.86, hi, 0.95, 0.25); }
  g.restore();
};
/** one flat round ripple: a soft light ring with a faint fill (single ring, blue-white) */
const rippleTex = (g: G) => { const q = g.createRadialGradient(128, 128, 0, 128, 128, 126); q.addColorStop(0, "rgba(150,220,255,0)"); q.addColorStop(0.62, "rgba(150,220,255,0.10)"); q.addColorStop(0.84, "rgba(196,238,255,0.30)"); q.addColorStop(0.92, "rgba(240,252,255,0.85)"); q.addColorStop(1, "rgba(200,235,255,0)"); g.fillStyle = q; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); };
/** the puddles that ripple (offsets from the car, street shots) [x, z, size m] */
const PUDS: [number, number, number][] = [[-1.35, 0.7, 0.9], [1.3, 0.95, 1.0], [-0.55, 1.75, 0.75], [1.9, -0.4, 0.8], [-2.0, -0.6, 0.85]];
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), S = shotAt(f), tint: Tint = f >= BEAT.knob ? "neon" : S.look;
  const men = (["bean", "pal", "ada", "bo", "frog"] as Who[]).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  /** one cloud (w0 = its width, m; al 1 .. 0 = it shrinks away); NEARER than a head it shrinks smoothly to the room beside that face; the watermark corner stays free */
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.4));
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = v % 4; out.push({ key: `pkcl|${vv}|${tint}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tint), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
  };
  /** the DUST of an impact: a low bank rolling outward from both sides. c = the foot centre, w = its width, u = the size (m), n = clouds per side, dz = how far to the front it reaches */
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz: number, up0 = 1) => {
    if (g < 0 || g > 26) return;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) {
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 20 : 14) + 6 * h(3), k = g / life; if (k >= 1) continue;
      const e = 1 - Math.pow(1 - k, 3), r = u * (big ? 0.36 : j % 3 === 1 ? 0.24 : 0.15) * (0.85 + 0.35 * h(4)) * (0.5 + 0.5 * smooth((g + 1) / 4) + 0.35 * e), run = u * (big ? 0.35 + 0.4 * h(5) : 0.6 + 0.9 * h(5)), up = u * up0 * (big ? 0.14 : 0.2 + 0.3 * h(6));
      pf([c[0] + sd * (w * (0.5 - 0.2 * h(7)) + run * e), c[1] + r * 0.62 + up * e, c[2] + dz * (0.4 + 0.9 * h(8))], r * 2.3, seed + j + (sd > 0 ? 2 : 0) + (big ? 0 : 1), Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.35) / 0.65)), big ? 0.74 : 0.86);
    }
  };
  if (S.place === "street") {
    const C = carAt(f); EVENTS.forEach((e, i) => { if (e.f < 57 ? !hookSide(f) : hookSide(f) || shotAt(e.f).id !== id) return; const g = (e.f < 57 ? wrapF(f) : f) - e.f; if (e.id === "brake" || e.id === "parked" || e.id === "fullPower" || e.id === "creep") roll(C.p, CAR.W, e.id === "creep" ? 0.42 : 0.6 + 0.45 * e.kick, g - (e.id === "fullPower" ? 8 : 0), i, e.id === "creep" ? 2 : 7, e.id === "parked" ? 1.12 : 1.0); });
    // PUDDLE RIPPLES on every loud beat (each puddle a hair later than the one before it)
    if (volAt(f) > 0.5 && !(f > 256 && f < 477)) LOUD_BEATS.forEach((b) => { const g0 = hookSide(f) ? wrapF(f) - wrapF(b) : f - b; PUDS.forEach(([x, z, s], i) => { const g = g0 - 0.8 * i; if (g < 0 || g >= BEAT_P - 0.8 * i) return; const k = g / (BEAT_P - 0.8 * i), w = s * (0.25 + 0.95 * (1 - Math.pow(1 - k, 2))) * (1 - smooth((k - 0.7) / 0.3) * 0.999), z1 = hookSide(f) ? b0z(f, g0) : 0; out.push({ key: "pkrip2", cw: 256, ch: 256, draw: (p) => rippleTex(p.g), x: C.p[0] + x, y: 0.03 + 0.002 * i, z: C.p[2] + z - z1, w, h: w, flat: true, soft: true }); }); });
    // the tiny note POPS: a round wreath of little clouds that opens and is gone
    const g = f - BEAT.pop1; if (g >= 0 && g < 9) { const n = NOTES.find((q) => q.tiny)!, p = noteAt(n, BEAT.pop1 - 0.01).p; for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + 0.3, e = 1 - Math.pow(1 - g / 9, 2.5), R = 0.05 + 0.15 * e; pf([p[0] + Math.cos(a) * R, p[1] + Math.sin(a) * R, p[2]], (0.13 + 0.03 * (i % 3)) * (1 - 0.55 * g / 9), 2 + 4 * i, 1 - smooth((g - 4) / 5), 0.95); } }
  } else if (f >= BEAT.blast) {
    // THE BLAST: one huge low bank bursts out of the mint car's speakers, rolls up BEHIND the heads and sideways over the lot; smaller banks squeeze out beside every car
    for (const [e, u, n] of [[BEAT.blast, 1.5, 12], [523, 0.95, 7], [542, 0.95, 7]] as [number, number, number][]) {
      const M = LOT_CARS[2].p, g = f - e; const z = M[2] - (f >= 538 ? 0.05 : 0.14); roll([M[0], M[1] + 0.55, z], 1.5, u * 1.7, g, e + 9, n, 0.15, 0.6); if (f < 538) roll([M[0], M[1] + 0.12, z + 0.06], 1.7, u * 1.35, g - 1, e + 23, n - 3, 0.15, 0.5);   // (the second, lower bank breaks the straight lower edge of the first)
      LOT_CARS.forEach((_c, i) => { const c = lotCarAt(i, f).p; roll([c[0], c[1] + 0.02, c[2]], CAR.W * 0.95, u * (i === 0 ? 1.0 : 1.2), g - (i === 2 ? 0 : 2), e + i, n - 4, i === 0 ? -0.65 : 1.15); });
    }
  }
  return out;
};
/** on the drive: a ripple stays behind on the road while the car rolls on (m) */
const b0z = (f: number, g: number) => carAt(f).speed * Math.max(0, g);
