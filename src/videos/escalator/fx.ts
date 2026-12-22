// OWNER: agent c (cast + fx). Every EFFECT card, pure functions of (id, t) off THE TABLE (story FALLS, PUFFS, HOPS) so picture = sound:
//   DUST: soft, wide, flat banks that roll out from under a shoe that lands, sized by its weight (Fall.k); the machine's cough; the lurches; THE ONE single puff at 537; the bump at the pad.
// LOOK: ONE soft-edged low cloud per side (no ink, no hard balls), the colour of the place's own dust, lit on top; it spreads, flattens and FADES. Banks of the same burst never touch.
// GUARDS: nothing in front of a person ever crosses a FACE, a mitten or a hip; nothing enters THE WATERMARK box.
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, TEST, FPS, BEAT, FALLS, PUFFS, HOPS, LV, QB, shotAt, hogAt, CUTS, hookSide, clockOf, hash2, smooth, lerp, cloudAt, Who } from "./story";
import { F, rgba } from "./cast_es_kit";
import { camB, ndc, visH } from "./fx_cam";
import { castOn, headScr, headR } from "./cast";
type G = CanvasRenderingContext2D;
/** the dust's body, its shaded foot, its lit crown */
const SK = { hall: ["#ffecca", "#eaae84", "#fffaf0"], blue: ["#d9e6ff", "#8ea6e6", "#ffffff"], ride: ["#ffe6d0", "#e8a090", "#fffaf0"], test: ["#e6fff2", "#8edcc0", "#ffffff"] } as const;
type Look = keyof typeof SK;
/** [x, y, r] in a 256 x 128 card: three low banks (a flat foot at y ~ 108) + THE ONE (256 x 256: a small round cloud) */
const BANK: [number, number, number][][] = [
  [[56, 92, 30], [92, 76, 44], [138, 70, 50], [180, 82, 42], [210, 94, 26]], [[50, 94, 28], [88, 82, 40], [128, 72, 48], [170, 72, 48], [206, 90, 32]], [[58, 88, 36], [100, 70, 48], [142, 78, 46], [178, 86, 38], [212, 96, 24]],
];
const ONE: [number, number, number][] = [[92, 144, 56], [130, 112, 60], [168, 142, 58], [130, 152, 62]];
const paint = (g: G, L: [number, number, number][], k: Look, al: number, h: number, soft: number) => {
  const [c0, c1, c2] = SK[k]; g.save();
  for (const [x, y, r] of L) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(c0, 1)); gr.addColorStop(soft, rgba(c0, 0.96)); gr.addColorStop(1, rgba(c0, 0)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  // ONE light over the whole cloud (never a ball per lobe): a tinted foot, a bright crown, two faint folds
  g.globalCompositeOperation = "source-atop"; const v = g.createLinearGradient(0, h * 0.2, 0, h * 0.92); v.addColorStop(0, rgba(c2, 0.95)); v.addColorStop(0.42, rgba(c2, 0.25)); v.addColorStop(0.55, rgba(c1, 0.05)); v.addColorStop(1, rgba(c1, 0.85)); g.fillStyle = v; g.fillRect(0, 0, 256, h);
  for (const [x, y, r] of L.slice(1, 3)) { g.strokeStyle = rgba(c1, k === "test" ? 0.12 : 0.32); g.lineWidth = r * 0.16; g.lineCap = "round"; g.beginPath(); g.arc(x, y + r * 0.12, r * 0.52, Math.PI * 1.15, Math.PI * 1.75); g.stroke(); }
  g.globalCompositeOperation = "destination-in"; g.fillStyle = `rgba(0,0,0,${al.toFixed(3)})`; g.fillRect(0, 0, 256, 256); g.restore();
};
/** the same shot piece (a puff never survives a hard cut) */
const pieceOf = (f: number) => { const g = clockOf(f); return hookSide(f) ? (g < CUTS[0] ? 0 : 1) : CUTS.filter((c) => c <= f).length; };
/** how a bank lives: bursts in 2 frames, spreads, thins out (alpha in 12 steps: a small texture set) */
const AL = (v: number) => Math.round(Math.max(0, Math.min(1, v)) * 12) / 12;
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), sh = shotAt(f), look: Look = sh.place === "metro" ? (sh.look === "blue" || (f >= 262 && f < 386 && Math.abs(cloudAt(f)) < 1.2) ? "blue" : "hall") : sh.look;
  const men = (["bean", "pal", "hog"] as Who[]).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r: w === "hog" ? r * 1.15 : r * 1.12, m: r / headR(w), w }; });
  /** one soft card: c = the middle of its foot (world), w x h (m), al; near a face or the watermark corner it THINS OUT smoothly (never a blink, never an overlap) */
  const card = (c: V3, w: number, h: number, al0: number, v: number, one = false) => {
    if (w < 0.02 || out.length >= 160) return; const m: V3 = [c[0] + B.U[0] * h * 0.36, c[1] + B.U[1] * h * 0.36, c[2] + B.U[2] * h * 0.36], [nx, ny, d] = ndc(B, m); if (d < 0.25) return;
    const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d), rx = 0.44 * w * px, ry = 0.42 * h * px; let al = al0;
    if (x + rx < -10 || x - rx > 1450 || y - ry > 2570 || y + ry < -10) return;
    const free = (dx: number, dy: number, r: number) => smooth((Math.hypot(Math.max(0, Math.abs(dx) - rx), Math.max(0, Math.abs(dy) - ry)) - r) / (0.07 * px));
    al *= smooth(Math.max(x - rx - 0.46 * 1440, y - ry - 0.135 * 2560) / 60); for (const q of men) if (!one || q.w !== "hog") al *= free(x - q.x, y - q.y, q.r);
    const A = AL(al); if (A <= 0) return;
    // two cards at one spot: a solid CORE (it writes depth, so the set's ink lines never run through the cloud) that melts away inside the soft, fading HALO of the very same cloud
    const key = `dust|${look}|${one ? "one" : v}`, dr = (al2: number) => (p: { g: G }) => paint(p.g, one ? ONE : BANK[v], look, al2, one ? 200 : 118, one ? 0.72 : 0.6), ch = one ? 256 : 128;
    out.push({ key: `${key}|${A.toFixed(2)}`, cw: 256, ch, draw: dr(A), x: m[0], y: m[1], z: m[2], w, h, soft: true });
    const ck = one ? (al > 0.6 ? 0.985 : 0) : 0.985 * smooth((al - 0.3) / 0.45); if (ck > 0.12) out.push({ key: `${key}|core`, cw: 256, ch, draw: dr(1), x: m[0] - B.F[0] * 0.02, y: m[1] - B.F[1] * 0.02 - B.U[1] * h * 0.2 * (1 - ck), z: m[2] - B.F[2] * 0.02, w: w * ck, h: h * ck, soft: false });
  };
  /** the DUST of a landing: one low bank on each side that bursts out from under the edge, rolls outward, flattens and thins (along the screen's right R); a big one is followed by a smaller, later
   *  bank further out, always with clear air between them */
  const roll = (c0: V3, w: number, u: number, g0: number, seed: number, big: boolean, dz0 = 0.3, sides: number[] = [-1, 1]) => {
    // (the test hall: born flat on the floor in front of the sled, never across its edge)
    const gym = sh.place === "test", c: V3 = gym ? [c0[0], 0, TEST[2] + 0.8] : c0, dz = gym ? 0 : dz0;
    for (const sd of sides) for (let j = 0; j < (big ? 2 : 1); j++) {
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), g = g0 - j * 1.5, life = (big ? 19 : 12) + 4 * h(3) - 3 * j, k = g / life; if (g < 0 || k >= 1) continue; const e = 1 - Math.pow(1 - k, 3), pop = 0.45 + 0.55 * smooth((g + 0.7) / 2.6);
      const W = u * (j ? 0.6 : 1.3) * (0.9 + 0.25 * h(4)) * pop * (1 + 0.45 * e), H = W * lerp(0.56, 0.4, e) * (gym ? 0.72 : 1), X = sd * (w * 0.46 + W * 0.33 + u * (j ? 0.95 + 0.4 * e : 0.42 * e)), up = u * 0.1 * e;
      card([c[0] + B.R[0] * X, c[1] + up * (gym ? 0 : 1) - 0.03, c[2] + B.R[2] * X + dz + 0.03 * j], W, H, (gym ? 0.8 : 0.92) * (1 - smooth((k - 0.3) / 0.7)), (seed + j + (sd > 0 ? 1 : 0)) % 3);
    }
  };
  const rel = (f0: number) => (pieceOf(f0) === pieceOf(f) ? clockOf(f) - clockOf(f0) : -1), swell = f >= 484 && f < 530 ? 0.6 : 1;
  // (a step that falls together with a bigger PUFF at the same spot leaves the dust to it)
  const near = (q: { f: number; p: V3 }) => PUFFS.some((b) => b.kind !== "one" && Math.abs(b.f - q.f) <= 4 && Math.hypot(b.p[0] - q.p[0], b.p[2] - q.p[2]) < 1);
  FALLS.forEach((q, i) => { if (q.k >= 0.3 && !q.tap && !near(q)) roll([q.p[0] + B.R[0] * q.sd * 0.1, q.p[1], q.p[2] + B.R[2] * q.sd * 0.1], 0.2, 0.2 + 0.24 * q.k, rel(q.f), i, q.k >= 1, 0.42, q.k > 0.75 ? [-1, 1] : [q.sd]); });
  HOPS.forEach(([land], i) => { if (land < 762 || land >= 768) { const g = rel(land); if (g >= 0 && g < 16) roll(hogAt(Math.min(f, 772)).p, 0.26, 0.17, g, 90 + i, false, 0.1); } });
  PUFFS.forEach((q, i) => {
    const g = rel(q.f) * swell;
    if (q.kind !== "one") { const bump = q.f === BEAT.bump, p: V3 = bump ? [q.p[0] + 0.12, 0, q.p[2]] : q.p; roll(p, q.w * 0.8, bump ? 0.32 : q.u * 0.82, g, 200 + i, q.u > 0.45 && !bump, 0.5, bump ? [-1] : [-1, 1]); return; }
    // THE ONE single puff: pops up, hangs there alone for a moment, sinks onto its step and shrinks away as one
    const life = q.f === BEAT.onePuff ? 24 : 16; if (g < 0 || g > life) return; const k = g / life, pop = g < 4 ? 1.12 * smooth((g + 1) / 4) : 1 + 0.12 * Math.exp(-(g - 4) / 2) * Math.cos((g - 4) * 0.9), w = q.u * pop * (1 + 0.12 * k) * (1 - 0.5 * smooth((k - 0.55) / 0.45));
    card([q.p[0], q.p[1] + 0.02 + 0.12 * smooth(g / 5) * (1 - smooth((k - 0.3) / 0.7)), q.p[2]], w, w * (1 - 0.2 * k), 1 - smooth((k - 0.7) / 0.3), 0, true);
  });
  return out;
};
