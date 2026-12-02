// OWNER: agent c (cast + fx). The "Fake Fire" effect DRAWINGS (Canvas2D, unlit cards, ink outlines; fx.ts decides when / where /
// how big). Pure functions of their arguments (seeded), two-drawing alternations via `ph` (frame pairs, never a strobe).
//   fxFlame      THE FLAMETHROWER (2048 x 1024): a roaring jet of layered cartoon fire, its ROOT at the right-middle edge (his
//                mouth), widening to screen-left: inked red outer tongues -> orange -> yellow -> a white-hot core, licks
//                breaking off the edges, a rolling fireball + curling smoke at the tip, sparks.
//   fxSteamJet   a kettle STEAM jet (256 x 768, base at the bottom centre) (from blush).
//   fxPopRing    the pop-art ring behind the meme head (1024 x 1024, soft) (from blush).
//   fxSprinkler  the SPRINKLER sweat (1536 x 1024): two arcing jets of sweat drops from his scalp (the top-centre), sweeping
//                like a lawn sprinkler (ang).
//   fxFountain   a TEAR FOUNTAIN (1024 x 1024): a thick arcing stream from the top-left corner (the eye) over to the bottom-right
//                (the puddle), drops spraying off it, a splash at the end (mirror it for the other eye).
//   fxPuddle     a tear puddle (512 x 256, flat on the ground), growing.
//   fxSeeds      the seed sprinkle (512 x 512): pale chili seeds with little glints + a dotted trail.
//   fxLeafPuff   a sprout pop (512 x 512): a ring of little leaves + a dust puff.
//   fxSparkles   twinkly 4-point stars (512 x 512), the CANDY moment's wrapped candies; fxBadgeTing.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, puffPts } from "./fx_draw";

const TAU = Math.PI * 2;
/** THE FLAMETHROWER (2048 x 1024). The root (his mouth) is at (2000, 512); the jet runs to the left, widening into a billowing
 *  cartoon blaze: a union of round fire lobes (one bold ink outline round the whole), orange -> yellow -> white-hot inner
 *  lobes, a white core streak, licks breaking off, a rolling fireball + smoke at the tip, sparks. k = intensity (1 roaring ..
 *  0.75 guttering), ph = the two drawings (frame pairs). */
export const fxFlame = (p: Pen, ph: number, k: number) => {
  const g = p.g, X0 = 2000, Y0 = 512, L = 1860 * (0.86 + 0.14 * k);
  const half = (u: number) => (70 + 340 * Math.pow(u, 0.7)) * (0.9 + 0.1 * k);
  type Lobe = [number, number, number];
  // the lobe chain: centres along the jet (a gentle upward drift), radii = the local half-width, jittered per drawing
  const lobes = (wf: number, lf: number, seed: number): Lobe[] => {
    const out: Lobe[] = [];
    for (let i = 0; i < 26; i++) {
      const u = Math.pow(i / 25, 1.1) * lf, x = X0 - u * L - 40 * u, r = half(u) * wf * (0.82 + 0.3 * rnd(seed + ph, i));
      const y = Y0 - 40 * u * u + (rnd(seed + 7 + ph, i) - 0.5) * half(u) * 0.5 * wf;
      out.push([x, y, r]);
    }
    return out;
  };
  const fillL = (Ls: Lobe[], col: string, ink = 0) => {
    if (ink > 0) { g.strokeStyle = INK; g.lineWidth = ink * 2; for (const [x, y, r] of Ls) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); } }
    g.fillStyle = col; for (const [x, y, r] of Ls) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  };
  const clampL = (Ls: Lobe[]): Lobe[] => Ls.map(([x, y, r]) => { const rr = Math.min(r, x - 14, y - 14, 1010 - y, 2034 - x); return [x, y, Math.max(4, rr)] as Lobe; });
  // smoke curling off the far tip (behind)
  for (let i = 0; i < 5; i++) {
    const x = X0 - L * (0.9 + 0.08 * rnd(12 + ph, i)) - 30, y = Y0 - 260 + 80 * i - 40 * rnd(13 + ph, i), r = 60 + 40 * rnd(14, i);
    if (x - r < 16 || y - r < 16 || y + r > 1008) continue;
    p.poly(puffPts(x, y, r, r * 0.86, 8, i + 5 * ph, 1.14), rgba(i % 2 ? "#5a4a58" : "#7a6a78", 0.94), 6);
    p.ell(x - r * 0.25, y - r * 0.3, r * 0.35, r * 0.22, rgba("#a898a6", 0.6), 0);
  }
  // licks breaking off the outer edge (teardrops trailing back toward the root), under the blaze
  for (let i = 0; i < 10; i++) {
    const u = 0.22 + 0.7 * rnd(21 + ph, i), sd = i % 2 ? -1 : 1, x = X0 - u * L, w = half(u), y = Y0 - 40 * u * u + sd * (w * 0.95 + 20 + 40 * rnd(23, i)), r = 20 + 34 * u;
    if (x - r * 1.8 < 20 || y - r < 16 || y + r > 1008) continue;
    local(p, x, y, sd * 0.35, () => p.poly([[-r * 1.7, 0], ...Array.from({ length: 11 }, (_, j) => { const a = -Math.PI / 2 + (j / 10) * Math.PI; return [Math.cos(a) * r, Math.sin(a) * r * 0.8] as P2; }), [-r * 1.7, 0]], i % 3 ? "#ff6a1a" : "#ffb02a", 7));
  }
  // THE BLAZE: the red outer union (inked), orange, yellow, the white-hot inner lobes
  fillL(clampL(lobes(1.0, 1.0, 1)), "#e8281a", 9);
  fillL(clampL(lobes(0.76, 0.96, 4)), "#ff6a1a");
  fillL(clampL(lobes(0.52, 0.9, 7)), "#ffb42a");
  fillL(clampL(lobes(0.3, 0.8, 9)), "#ffe680");
  fillL(clampL(lobes(0.14, 0.6, 11)), "#fffbe8");
  // the white core streak from the mouth + speed ticks
  g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineCap = "round";
  for (let j = 0; j < 3; j++) { g.lineWidth = 34 - 10 * j; g.beginPath(); g.moveTo(X0 - 10, Y0 + (j - 1) * 22); g.quadraticCurveTo(X0 - L * 0.3, Y0 + (j - 1) * 30 - 10, X0 - L * (0.5 - 0.08 * j), Y0 + (j - 1) * 46 - 40); g.stroke(); }
  // sparks + embers flying off
  for (let i = 0; i < 18; i++) {
    const u = 0.15 + 0.85 * rnd(31 + ph, i), x = X0 - u * L, sd = rnd(33 + ph, i) < 0.5 ? -1 : 1, y = Y0 + sd * (half(u) + 50 + 120 * rnd(35 + ph, i)), r = 12 + 14 * rnd(37, i);
    if (x - r * 1.6 < 10 || y - r * 1.6 < 10 || y + r * 1.6 > 1014) continue;
    if (i % 3) p.poly(starPts(x, y, r * 1.6, 4, 0.3, rnd(39, i)), i % 2 ? "#fff27a" : "#ffb02a", 4); else p.ell(x, y, r * 0.6, r * 0.6, "#ffd23a", 3.5);
  }
};
/** a kettle STEAM jet (256 x 768, soft; base at the bottom centre): a tight hot core that billows into puffs; two drawings */
export const fxSteamJet = (p: Pen, ph: number, k: number) => {
  const g = p.g;
  const core = g.createLinearGradient(0, 768, 0, 300);
  core.addColorStop(0, "rgba(255,255,255,0.95)"); core.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = core; g.beginPath(); g.moveTo(112, 768); g.lineTo(144, 768); g.lineTo(170, 340); g.lineTo(86, 340); g.closePath(); g.fill();
  for (let i = 0; i < 7; i++) {
    const u = (i + 0.5 * ph) / 7, y = 700 - 620 * u, r = (24 + 70 * u) * (0.7 + 0.3 * k), x = 128 + (rnd(7 + ph, i) - 0.5) * 60 * u;
    if (y - r < 0) continue;
    // (qa) opaque white puffs with an ink rim (they read at phone size); only the top ones thin out
    p.poly(puffPts(x, y, r, r * 0.9, 7, i + 3 * ph, 1.12), rgba("#eceaf4", 1 - 0.3 * u * u), 7);
    p.poly(puffPts(x - r * 0.15, y - r * 0.2, r * 0.7, r * 0.6, 6, i + 9, 1.1), rgba("#ffffff", 1 - 0.3 * u * u), 0);
  }
  for (let i = 0; i < 3; i++) p.stroke([[128 + (i - 1) * 30, 620 - 40 * ph], [128 + (i - 1) * 40, 520 - 40 * ph]], 6, rgba("#ffffff", 0.9));
};
/** the pop-art RING behind the meme head (1024 x 1024, soft): hot rays + a halftone ring, empty middle (alpha a) */
export const fxPopRing = (p: Pen, a: number, ph: number) => alpha(p, a, () => {
  const g = p.g;
  for (let i = 0; i < 24; i++) {
    const a0 = (i / 24) * TAU + 0.04 * ph, a1 = a0 + TAU / 48;
    g.fillStyle = i % 2 ? "rgba(255,60,140,0.85)" : "rgba(255,226,60,0.9)";
    g.beginPath(); g.moveTo(512 + Math.cos(a0) * 250, 512 + Math.sin(a0) * 250); g.lineTo(512 + Math.cos(a0) * 500, 512 + Math.sin(a0) * 500); g.lineTo(512 + Math.cos(a1) * 500, 512 + Math.sin(a1) * 500); g.lineTo(512 + Math.cos(a1) * 250, 512 + Math.sin(a1) * 250); g.closePath(); g.fill();
  }
  for (let r = 270; r < 470; r += 28) for (let i = 0; i < Math.round(r / 7); i++) { const an = (i / Math.round(r / 7)) * TAU + (r / 28) * 0.2; p.dot(512 + Math.cos(an) * r, 512 + Math.sin(an) * r, 4 + 3 * ((r - 270) / 200), "rgba(255,255,255,0.55)"); }
  const fade = g.createRadialGradient(512, 512, 380, 512, 512, 512);
  fade.addColorStop(0, "rgba(0,0,0,0)"); fade.addColorStop(1, "rgba(0,0,0,1)");
  g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = fade; g.fillRect(0, 0, 1024, 1024); g.restore();
});
const drop = (p: Pen, x: number, y: number, r: number, rot: number, col = "#bfe8ff") => local(p, x, y, rot, () => {
  // a smooth teardrop: a round belly + a soft pointed tail
  const pts: P2[] = [[0, -r * 1.75]];
  for (let i = 0; i <= 16; i++) { const a = -Math.PI * 0.18 + (i / 16) * Math.PI * 1.36; pts.push([Math.cos(a) * r, r * 0.1 + Math.sin(a) * r]); }
  p.poly(pts, col, Math.max(3, r * 0.2));
  p.ell(-r * 0.32, -r * 0.05, r * 0.2, r * 0.34, rgba(WHITE, 0.9), 0, 0, 360, 0.3);
});
/** THE SPRINKLER (1536 x 1024): the nozzle (his scalp) at (768, 1000); two FANS of sweat arcing out to both sides like an
 *  oscillating lawn sprinkler (ang, radians: the sweep), k = strength (0..1), ph = the drop-train phase; kl / kr = each side's
 *  reach (1 = to the card edge). Bold drops + streams (they must read at phone size). */
export const fxSprinkler = (p: Pen, ang: number, k: number, ph: number, kl = 1, kr = 1) => {
  const N: P2 = [768, 1000];
  for (const sd of [-1, 1]) for (let j = 0; j < 2; j++) {
    const reach = (sd < 0 ? kl : kr) * k;
    if (reach < 0.05) continue;
    // a ballistic arc that lands ~reach * 700 px out: v from the range formula (gy fixed)
    const a = sd * (0.7 + 0.16 * j + 0.22 * Math.sin(ang + (sd > 0 ? 0 : Math.PI * 0.6))), gy = 0.6, R0 = 700 * reach * (1 - 0.14 * j);
    const v = Math.sqrt((R0 * gy) / Math.max(0.2, Math.sin(2 * Math.abs(a)))), vx = Math.sin(a) * v, vy = -Math.cos(a) * v;
    const pts: P2[] = [];
    for (let i = 0; i <= 80; i++) { const tt = i * 0.9; const x = N[0] + vx * tt, y = N[1] + vy * tt + 0.5 * gy * tt * tt; if (x < 50 || x > 1486 || y > 1000) break; pts.push([x, y]); }
    if (pts.length > 2) { p.stroke(pts, 40 - 10 * j, INK); p.stroke(pts, 26 - 8 * j, "#bfe8ff"); p.stroke(pts.map(([x, y]) => [x, y - 5] as P2), 7, rgba(WHITE, 0.9)); }
    const T = (2 * -vy) / gy;
    for (let i = 0; i < 6; i++) {
      const tt = ((i + 0.5 * ph + 0.5 * j) / 6.5) * T * 0.95 + 2, x = N[0] + vx * tt, y = N[1] + vy * tt + 0.5 * gy * tt * tt;
      const r = 38 + 8 * ((i + j) % 2);
      if (x < 40 + r || x > 1496 - r || y < 30 + 2 * r || y > 990 - r) continue;
      const dx = vx, dy = vy + gy * tt, off = (i % 2 ? 1 : -1) * 30;
      drop(p, x + off * Math.cos(a), y + off * Math.sin(a), r, Math.atan2(dy, dx) - Math.PI / 2, "#bfe8ff");
    }
  }
  // the burst of spray at the nozzle
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.4; p.dot(N[0] + Math.cos(a) * (50 + 14 * ph), N[1] - 26 + Math.sin(a) * (50 + 14 * ph), 14, rgba("#e8f8ff", 0.95)); }
};
/** a TEAR FOUNTAIN (1024 x 1024): from the eye at (70, 120) arcing up-out and down into (930, 960); k = flow 0..1, ph = phase */
export const fxFountain = (p: Pen, k: number, ph: number) => {
  const E: P2 = [70, 120], T: P2 = [930, 960];
  const pt = (u: number): P2 => [E[0] + (T[0] - E[0]) * u, E[1] + (T[1] - E[1]) * u * u - 300 * u * (1 - u) * 1.4];
  const pts: P2[] = []; for (let i = 0; i <= 32; i++) pts.push(pt(i / 32));
  const w = 62 * k;   // (qa) 2x thicker + a heavier ink rim: the streams read at phone size
  p.stroke(pts, w + 18, INK); p.stroke(pts, w, "#9ad8ff"); p.stroke(pts.map(([x, y]) => [x - 4, y - 6] as P2), w * 0.35, rgba(WHITE, 0.85));
  // drops spraying off the stream (travelling with ph)
  for (let i = 0; i < 10; i++) {
    const u = ((i + 0.5 * ph) / 10) * 0.95 + 0.03, [x, y] = pt(u), off = (rnd(5 + ph, i) - 0.5) * 70;
    drop(p, x + off * 0.6, y - 26 - Math.abs(off) * 0.4, 12 + 6 * rnd(7, i), 0.3 * (rnd(9, i) - 0.5), "#bfe8ff");
  }
  // the splash at the far end
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.34, r = 60 + 20 * ((i + ph) % 2); drop(p, T[0] + Math.cos(a) * r, T[1] - 20 + Math.sin(a) * r, 11, a + Math.PI / 2, "#bfe8ff"); }
};
/** a tear PUDDLE (512 x 256, laid flat): a wobbly pale-blue pool with a rim + highlight; k = size 0..1 */
export const fxPuddle = (p: Pen, k: number, ph: number) => {
  const pts = puffPts(256, 128, 230 * k, 110 * k, 12, 3, 1.06);
  p.poly(pts, "#9ad8ff", 7);
  p.ell(220, 110, 120 * k, 40 * k, rgba(WHITE, 0.6), 0);
  for (let i = 0; i < 2; i++) p.ell(256 + (i ? 90 : -70) * k, 128 + (i ? 20 : -10) * k, (30 + 20 * ((ph + i) % 2)) * k, (14 + 9 * ((ph + i) % 2)) * k, null, 4);
};
/** the seed sprinkle (512 x 512): pale chili seeds (flat teardrops) in a falling cluster + a dotted sparkle trail */
export const fxSeeds = (p: Pen, ph: number) => {
  for (let i = 0; i < 7; i++) { const y = 40 + i * 30, x = 256 + 30 * Math.sin(i * 1.3 + ph); p.dot(x, y, 6 - 0.5 * i, rgba("#fff6c8", 0.9)); }
  for (let i = 0; i < 9; i++) {
    const x = 256 + 150 * (rnd(41, i) - 0.5), y = 250 + 200 * rnd(43, i) + 10 * ph, r = 18 + 6 * rnd(45, i);
    local(p, x, y, rnd(47 + ph, i) * TAU, () => { p.poly([[0, -r], [r * 0.7, -r * 0.2], [r * 0.6, r * 0.5], [0, r * 0.8], [-r * 0.6, r * 0.5], [-r * 0.7, -r * 0.2]], "#fff0b8", 4.5); p.dot(-r * 0.2, -r * 0.2, r * 0.18, WHITE); });
  }
  for (let i = 0; i < 3; i++) p.poly(starPts(140 + 120 * i, 200 + 60 * ((i + ph) % 2), 18, 4, 0.3), "#fff6a0", 3.5);
};
/** a sprout POP (512 x 512): a ring of little flying leaves + a soft dust puff, v 0..1 life */
export const fxLeafPuff = (p: Pen, v: number, dust = 1) => alpha(p, 1 - v * v, () => {
  if (dust > 0.01) p.poly(puffPts(256, 330, 120 + 90 * v, 60 + 40 * v, 9, 4, 1.15), rgba("#e8dcc0", 0.8 * dust), 0);
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + (i - 3.5) * 0.36, r = 70 + 170 * v, x = 256 + Math.cos(a) * r, y = 300 + Math.sin(a) * r * 0.9;
    local(p, x, y, a + Math.PI / 2 + v * 2 * (i % 2 ? 1 : -1), () => p.poly([[0, -26], [14, -6], [0, 22], [-14, -6]], i % 3 ? "#5ad04a" : "#8ae86a", 4));
  }
});
/** twinkly SPARKLES (512 x 512): 4-point stars (ph two drawings), n of them */
export const fxSparkles = (p: Pen, ph: number, n = 6, seed = 3) => {
  for (let i = 0; i < n; i++) {
    const x = 70 + 372 * rnd(seed, i), y = 70 + 372 * rnd(seed + 1, i), r = (30 + 34 * rnd(seed + 2, i)) * ((i + ph) % 2 ? 1 : 0.6);
    p.poly(starPts(x, y, r, 4, 0.24, 0), i % 3 ? "#fff6a0" : "#ffffff", 5); p.dot(x, y, r * 0.14, WHITE);
  }
};
/** a wrapped CANDY (256 x 128): a striped sweet with twisted wrapper ends (rot via the card) */
export const fxCandy = (p: Pen, col: string) => {
  for (const sd of [-1, 1]) p.poly([[128 + sd * 34, 64], [128 + sd * 100, 22], [128 + sd * 88, 64], [128 + sd * 100, 106]], col, 5);
  p.ell(128, 64, 46, 36, "#ffffff", 5);
  p.clip([[82, 28], [174, 28], [174, 100], [82, 100]], () => { for (let i = -3; i <= 3; i++) p.stroke([[128 + i * 24 - 30, 100], [128 + i * 24 + 30, 28]], 10, col); });
  p.ell(128, 64, 46, 36, null, 5); p.ell(114, 50, 12, 7, rgba(WHITE, 0.85), 0);
};
/** the alarm RAYS round the hero lamp (512 x 512, soft): red rays, empty middle (v 0..1 life) */
export const fxRays = (p: Pen, v: number, ph: number) => alpha(p, 1 - v, () => {
  const g = p.g;
  for (let i = 0; i < 14; i++) {
    const a0 = (i / 14) * TAU + 0.1 * ph, a1 = a0 + 0.12, r0 = 150 + 30 * v, r1 = 240;
    g.fillStyle = i % 2 ? "rgba(255,40,30,0.75)" : "rgba(255,200,60,0.7)";
    g.beginPath(); g.moveTo(256 + Math.cos(a0) * r0, 256 + Math.sin(a0) * r0); g.lineTo(256 + Math.cos(a0) * r1, 256 + Math.sin(a0) * r1); g.lineTo(256 + Math.cos(a1) * r1, 256 + Math.sin(a1) * r1); g.lineTo(256 + Math.cos(a1) * r0, 256 + Math.sin(a1) * r0); g.closePath(); g.fill();
  }
});
/** an alarm "!" (256 x 384): a fat red exclamation mark with a white halo */
export const fxBangMark = (p: Pen, ph: number) => local(p, 128, 200, ph ? 0.08 : -0.06, () => {
  p.poly([[-34, -170], [34, -170], [22, 60], [-22, 60]], "#ff3a2a", 12);
  p.ell(0, 128, 34, 34, "#ff3a2a", 12);
  p.stroke([[-14, -150], [-8, 20]], 8, rgba(WHITE, 0.7));
});
void glow;
