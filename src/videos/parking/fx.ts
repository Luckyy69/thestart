// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE TABLE (story EVENTS, volAt, pulseAt) so picture = sound:
//   DUST: soft round puffs (no ink) under a brake / a stop / a hop / the blast; PUDDLE RIPPLES: flat round rings on the wet street on every loud beat; the tiny note's soft POP (205).
// GUARDS: nothing in front of a person ever crosses a FACE; nothing enters THE WATERMARK box. Round only; a puff SHRINKS away (never a blink).
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, PK_PAL as P, EVENTS, NOTES, BEAT, LOUD_BEATS, BEAT_P, CAR, LOT_CARS, shotAt, hookSide, wrapF, hash2, smooth, carAt, noteAt, volAt, Who } from "./story";
import { F } from "./cast_pk_kit";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headScr } from "./cast";
type G = CanvasRenderingContext2D;
const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const LOBES: [number, number, number][][] = [[[64, 64, 52]], [[46, 74, 34], [82, 72, 36], [62, 50, 40]], [[42, 68, 31], [66, 56, 39], [90, 76, 28], [62, 82, 31]]];
const puff = (g: G, v: number) => { const L = LOBES[v]; for (const [x, y, r] of L) disc(g, x, y, r, P.puffDk); g.save(); g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.clip(); for (const [x, y, r] of L) disc(g, x - 4, y - 11, r * 0.98, P.puff); for (const [x, y, r] of L) disc(g, x - 9, y - 24, r * 0.9, P.puffHi); g.restore(); };
const rippleTex = (g: G) => { g.lineWidth = 13; g.strokeStyle = "rgba(214,236,255,0.9)"; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke(); g.lineWidth = 7; g.strokeStyle = "rgba(255,170,230,0.6)"; g.beginPath(); g.arc(128, 128, 78, 0, 7); g.stroke(); };
/** the puddles that ripple (offsets from the car, street shots) [x, z, size m] */
const PUDS: [number, number, number][] = [[-1.35, 0.7, 0.9], [1.3, 0.95, 1.0], [-0.55, 1.75, 0.75], [1.9, -0.4, 0.8], [-2.0, -0.6, 0.85]];
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), S = shotAt(f);
  const men = (["bean", "pal", "ada", "bo", "frog"] as Who[]).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r }; }).filter((h) => isFinite(h.x));
  /** one puff; near a face or the watermark corner it SHRINKS smoothly to the free room */
  const pf = (Pt: V3, w0: number, v = 0) => {
    if (w0 < 0.01 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.25) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, 330, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.35));
    if (r < 3) return; const w = (2 * r) / px; out.push({ key: `pkpf|${v}`, cw: 256, ch: 256, draw: (p) => { p.g.save(); p.g.scale(2, 2); puff(p.g, v); p.g.restore(); }, x: Pt[0], y: Pt[1], z: Pt[2], w, h: w });
  };
  /** the DUST of an impact: a low bank rolling outward from both sides. c = the foot centre, w = its width, u = the puff size (m), n = puffs per side */
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz: number) => {
    if (g < 0 || g > 18) return;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) { const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 13 : 9) + 5 * h(3), k = g / life; if (k >= 1) continue; const e = 1 - Math.pow(1 - k, 3.2), r = u * (big ? 0.27 : j % 3 === 1 ? 0.17 : 0.1) * (0.85 + 0.35 * h(4)) * (0.55 + 0.55 * Math.min(1, g / 2.5)) * (1 - smooth((k - 0.4) / 0.6)), run = u * (big ? 0.35 + 0.35 * h(5) : 0.7 + 0.8 * h(5)), up = u * (big ? 0.1 : 0.5 + 0.5 * h(6)); pf([c[0] + sd * (w * (0.5 - 0.2 * h(7)) + run * e), c[1] + r * 0.75 + up * (big ? e : 4 * k * (1 - k) * 0.8), c[2] + dz * (0.4 + 0.9 * h(8))], r * 2, 1 + ((seed + j) % 2)); }
  };
  if (S.place === "street") {
    const C = carAt(f); EVENTS.forEach((e, i) => { if (e.f < 57 ? !hookSide(f) : hookSide(f) || shotAt(e.f).id !== id) return; const g = (e.f < 57 ? wrapF(f) : f) - e.f; if (e.id === "brake" || e.id === "parked" || e.id === "fullPower" || e.id === "creep") roll(C.p, CAR.W, e.id === "creep" ? 0.3 : 0.55 + 0.4 * e.kick, g - (e.id === "fullPower" ? 8 : 0), i, e.id === "creep" ? 2 : 6, 1.0); });
    // PUDDLE RIPPLES on every loud beat
    if (volAt(f) > 0.5 && !(f > 256 && f < 477)) LOUD_BEATS.forEach((b) => { const g = (hookSide(f) ? wrapF(f) - wrapF(b) : f - b); if (g < 0 || g >= BEAT_P) return; const k = g / BEAT_P; PUDS.forEach(([x, z, s], i) => { const w = s * (0.25 + 0.95 * (1 - Math.pow(1 - k, 2))); out.push({ key: "pkrip", cw: 256, ch: 256, draw: (p) => rippleTex(p.g), x: C.p[0] + x, y: 0.03 + 0.002 * i, z: C.p[2] + z, w: w * (1 - smooth((k - 0.75) / 0.25) * 0.999), h: w * (1 - smooth((k - 0.75) / 0.25) * 0.999), flat: true, soft: true }); }); });
    // the tiny note POPS
    const g = f - BEAT.pop1; if (g >= 0 && g < 8) { const n = NOTES.find((q) => q.tiny)!, p = noteAt(n, BEAT.pop1 - 0.01).p; for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3, e = 1 - Math.pow(1 - g / 8, 2.5); pf([p[0] + Math.cos(a) * 0.17 * e, p[1] + Math.sin(a) * 0.17 * e, p[2]], 0.085 * (1 - g / 8), 0); } }
  } else if (f >= BEAT.blast) {
    // THE BLAST: one huge low bank rolls from the mint car over the lot toward us
    for (const [e, u, n] of [[514, 1.5, 12], [528, 0.9, 6], [542, 0.9, 6]] as [number, number, number][]) { const M = LOT_CARS[2].p, g = f - e; roll([M[0], M[1] + 0.75, M[2] - 1.0], 1.3, u * 1.9, g, e + 9, n, 0.5); LOT_CARS.forEach((c, i) => roll([c.p[0], c.p[1] + 0.02, c.p[2]], CAR.W * 0.8, u * (i === 2 ? 1.25 : 0.8), f - e - (i === 2 ? 0 : 2), e + i, n, 1.0)); }
  }
  return out;
};
