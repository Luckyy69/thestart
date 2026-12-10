// OWNER: agent c (cast + fx). "Own Grey"'s NEW effect drawings (Canvas2D; 512 x 512 unless noted). Drawn, never typed emoji; every word
// spelled exactly; ink outlines so they read at phone size.
//   dFizz       an eigengrau FIZZ sparkle (a grey-white 4-point star + a soft lilac glow + a dark rim so it reads on the dusk room)
//   dHourglass  a cartoon hourglass (256 x 512): wooden caps, glass bulbs, the sand draining (top) + piling (bottom) + the falling stream
//   dSwoosh     a curtain WHOOSH: three curved speed arcs (v 0..1 fades)
//   dGlare      a sun glare star (the squint)
//   dChalkWord  "BLACKER!" stamped in chunky chalk-white caps + a chalk arrow pointing down at the tee (1024 x 512)
//   dHeat       a wavy translucent warm HEAT SHIMMER ribbon (ph = its wave phase)
//   dFlipArc    the backflip's curved motion arc (an ink-edged white swoosh with an arrow head)
//   dSpark      THE SPARK of fake light: a white-gold ball + a 4-point glint
//   dBubble     the "LIGHT!" speech bubble (1024 x 768), the tail ending at canvas (TAIL_X, TAIL_Y) (= the brain bean's mouth)
//   dSirenLines the siren's spin lines
//   dHole       THE BLACK HOLE: a disc of pure black ringed by a swirling GOLDEN accretion ring (ring 0..1 = the BLAZE)
//   dStar       a confetti star
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rgba, local, alpha, glow, starPts, puffPts, letter, vgrad } from "./fx_draw";
import { thru } from "./cast_kit";
import { EG_PAL } from "./story";

const TAU = Math.PI * 2;
export const dFizz = (p: Pen, k: number) => alpha(p, k, () => {
  glow(p, 256, 256, 230, "#c8c0ff", 0.55);
  p.poly(starPts(256, 256, 200, 4, 0.2), "#3a3450", 0);
  p.poly(starPts(256, 256, 180, 4, 0.2), EG_PAL.fizz, 0);
  p.poly(starPts(256, 256, 90, 4, 0.25, Math.PI / 4), "#ffffff", 0);
  p.dot(256, 256, 30, WHITE);
});
export const dHourglass = (p: Pen, sand: number, ph: number) => {
  const g = p.g, s = Math.max(0, Math.min(1, sand));
  const bulb = (top: boolean): P2[] => { const o: P2[] = []; for (let i = 0; i <= 20; i++) { const u = i / 20, y = top ? 70 + 180 * u : 262 + 180 * u, w = top ? 92 * Math.cos(u * Math.PI * 0.48) + 8 : 92 * Math.sin(u * Math.PI * 0.52) + 8; o.push([128 + w, y]); } for (let i = 20; i >= 0; i--) { const u = i / 20, y = top ? 70 + 180 * u : 262 + 180 * u, w = top ? 92 * Math.cos(u * Math.PI * 0.48) + 8 : 92 * Math.sin(u * Math.PI * 0.52) + 8; o.push([128 - w, y]); } return o; };
  const T = bulb(true), Bm = bulb(false);
  p.poly(T, rgba("#e8f6ff", 0.55), 0); p.poly(Bm, rgba("#e8f6ff", 0.55), 0);
  p.clip(T, () => p.poly([[0, 250 - 160 * (1 - s)], [256, 250 - 160 * (1 - s)], [256, 262], [0, 262]], "#ffcf5a", 0));
  p.clip(Bm, () => { const hgt = 170 * s; p.poly([[0, 442], [256, 442], [256, 442 - hgt * 0.55], [128, 442 - hgt], [0, 442 - hgt * 0.55]], "#ffcf5a", 0); });
  if (s > 0.02 && s < 0.98) p.stroke([[128, 252], [128, 440 - 170 * s * 0.9]], 7, "#ffcf5a");
  p.poly(T, null, 9); p.poly(Bm, null, 9);
  p.ell(96, 140, 14, 40, rgba(WHITE, 0.7), 0); p.ell(96, 340, 12, 34, rgba(WHITE, 0.6), 0);
  for (const y of [40, 442]) { p.poly([[18, y], [238, y], [238, y + 32], [18, y + 32]], "#c8945a", 8); p.stroke([[30, y + 10], [226, y + 10]], 4, rgba(WHITE, 0.4)); }
  for (const x of [34, 222]) p.stroke([[x, 72], [x, 442]], 12, INK), p.stroke([[x, 72], [x, 442]], 6, "#a8743a");
  void g; void ph;
};
export const dSwoosh = (p: Pen, v: number, flip: number) => alpha(p, 1 - v * v, () => local(p, 256, 256, 0, () => {
  for (let i = 0; i < 3; i++) {
    const r = 150 + i * 50, pts: P2[] = [];
    for (let k = 0; k <= 14; k++) { const a = -1.2 + (k / 14) * 1.6 + 0.3 * v; pts.push([Math.cos(a) * r - 120, Math.sin(a) * r * 0.8]); }
    p.stroke(pts, 26 - 6 * i, INK); p.stroke(pts, 12 - 3 * i, "#fff2c0");
  }
}, flip, 1));
export const dGlare = (p: Pen, k: number) => alpha(p, k, () => {
  glow(p, 256, 256, 240, "#fff2b0", 0.7);
  p.poly(starPts(256, 256, 230, 8, 0.16), "#fffbe0", 0);
  p.poly(starPts(256, 256, 120, 4, 0.2, Math.PI / 4), WHITE, 0);
});
export const dChalkWord = (p: Pen, word: string, ph: number) => {
  local(p, 512, 170, -0.06 + (ph ? 0.01 : -0.01), () => letter(p, word, 0, 0, 200, vgrad(p, -100, 100, ["#ffffff", "#e8e4f0"]), 30, 12, 960));
  // the chalk arrow (down-left, at the tee)
  const A: P2[] = [[480, 290], [390, 390], [270, 446]];
  p.stroke(A, 40, INK); p.stroke(A, 20, "#ffffff");
  local(p, 262, 450, 1.1, () => { p.poly([[-46, -30], [46, -30], [0, 40]], INK, 0); p.poly([[-32, -22], [32, -22], [0, 26]], WHITE, 0); });
};
/** (QA-B 12) the chalk word at the TOP of a square 1024 card + a long chalk arrow from under it down to `tip` (card px: the tee) */
export const dChalkWordTall = (p: Pen, word: string, ph: number, tip: P2) => {
  local(p, 512, 130, -0.06 + (ph ? 0.01 : -0.01), () => letter(p, word, 0, 0, 200, vgrad(p, -100, 100, ["#ffffff", "#e8e4f0"]), 30, 12, 960));
  if (tip[0] < 40 || tip[0] > 984 || tip[1] < 300 || tip[1] > 1000) return; // (the pop's first frames: the word only)
  const a0: P2 = [430, 262], mid: P2 = [(a0[0] + tip[0]) / 2 + 40, (a0[1] + tip[1]) / 2], A: P2[] = thru(a0, mid, [tip[0], tip[1] - 40], 14);
  p.stroke(A, 40, INK); p.stroke(A, 20, "#ffffff");
  const q = A[A.length - 2], ang = Math.atan2(tip[1] - q[1], tip[0] - q[0]) - Math.PI / 2;
  local(p, tip[0], tip[1] - 24, ang, () => { p.poly([[-46, -30], [46, -30], [0, 40]], INK, 0); p.poly([[-32, -22], [32, -22], [0, 26]], WHITE, 0); });
};
export const dHeat = (p: Pen, ph: number, k: number) => alpha(p, k, () => {
  for (let r = 0; r < 3; r++) {
    const pts: P2[] = [];
    for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([60 + 392 * u, 150 + r * 100 + 26 * Math.sin(u * TAU * 1.5 + ph + r)]); }
    p.stroke(pts, 30, rgba("#ff9a4a", 0.3)); p.stroke(pts, 12, rgba("#ffd08a", 0.75));
  }
});
/** (QA B11) THE BODY HEAT round the hero (512 x 768, he stands at the centre, soles at y 700): a warm floor glow under him + wavy heat
 *  lines RISING up both sides of him (ph = the rise phase 0..2pi, k = strength 0..1) */
export const dHeatUp = (p: Pen, ph: number, k: number) => alpha(p, k, () => {
  const g = p.g; g.save(); g.translate(256, 700); g.scale(1, 0.3);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, 240); gr.addColorStop(0, "rgba(255,200,110,1)"); gr.addColorStop(0.5, "rgba(255,130,60,0.6)"); gr.addColorStop(1, "rgba(255,90,40,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 240, 0, TAU); g.fill(); g.restore();
  glow(p, 256, 420, 250, "#ff8a3a", 0.22);
  for (let i = 0; i < 6; i++) {
    const sd = i % 2 ? 1 : -1, x0 = 256 + sd * (120 + 46 * Math.floor(i / 2)), u0 = ((ph / TAU) + i * 0.17) % 1, pts: P2[] = [];
    for (let j = 0; j <= 16; j++) { const v = j / 16, y = 690 - 560 * v - 90 * u0; pts.push([x0 + 22 * Math.sin(v * TAU * 1.3 + ph * 2 + i), y]); }
    const a = Math.sin(Math.PI * u0) * (1 - 0.15 * Math.floor(i / 2));
    p.stroke(pts, 40, rgba("#ff7a3a", 0.3 * a)); p.stroke(pts, 15, rgba("#ffe0a0", 0.95 * a));
  }
});
export const dFlipArc = (p: Pen, v: number) => alpha(p, 1 - v * 0.6, () => {
  const pts: P2[] = [];
  for (let i = 0; i <= 24; i++) { const a = Math.PI * 1.1 - (i / 24) * Math.PI * 1.25; pts.push([256 + Math.cos(a) * 190, 300 + Math.sin(a) * 190]); }
  p.stroke(pts, 34, INK); p.stroke(pts, 18, "#ffffff");
  const e = pts[pts.length - 1];
  local(p, e[0], e[1], 0.6, () => { p.poly([[-34, -10], [30, 0], [-20, 40]], INK, 0); p.poly([[-22, -2], [18, 2], [-12, 26]], WHITE, 0); });
});
export const dSpark = (p: Pen, ph: number) => {
  glow(p, 256, 256, 250, EG_PAL.sparkGlow, 0.85);
  glow(p, 256, 256, 140, "#ffffff", 0.9);
  p.poly(starPts(256, 256, 236, 4, 0.13, ph ? 0.12 : 0), EG_PAL.spark, 0);
  p.dot(256, 256, 64, WHITE);
};
export const TAIL_X = 40, TAIL_Y = 640;
export const dBubble = (p: Pen, word: string, ph: number) => {
  const cx = 600, cy = 300, rx = 400, ry = 230;
  const tail: P2[] = [[cx - 360, cy + 90], [TAIL_X, TAIL_Y], [cx - 250, cy + 170]];
  p.poly(tail.map(([x, y]) => [x + 12, y + 12] as P2), rgba(INK, 0.3), 0);
  p.ell(cx + 12, cy + 12, rx, ry, rgba(INK, 0.3), 0);
  p.poly(tail, WHITE, 14); p.ell(cx, cy, rx, ry, WHITE, 14); p.poly(tail.map(([x, y], i) => (i === 1 ? [x + 8, y - 8] : [x + 14, y - 16]) as P2), WHITE, 0);
  local(p, cx, cy + 10, -0.05 + (ph ? 0.012 : -0.012), () => letter(p, word, 0, 0, 230, vgrad(p, -115, 115, ["#fff27a", "#ff7a2a"]), 34, 10, 720));
};
export const dSirenLines = (p: Pen, ph: number) => {
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + (ph ? 0.2 : 0), r0 = 150, r1 = 230;
    const A: P2 = [256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], B: P2 = [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1];
    p.stroke([A, B], 26, INK); p.stroke([A, B], 12, i % 2 ? "#ff5a3a" : "#ffe27a");
  }
};
export const dHole = (p: Pen, ph: number, ring: number) => {
  const g = p.g, R = 118;
  glow(p, 256, 256, 250, EG_PAL.ringGold, 0.55 + 0.4 * ring);
  // the accretion ring: a tilted golden ellipse band, swirled (arcs rotating with ph)
  local(p, 256, 256, -0.25, () => {
    p.arc(0, 0, 210 + 14 * ring, 90 + 6 * ring, 0, 360, 44 + 24 * ring, rgba(EG_PAL.ringGold, 0.95));
    p.arc(0, 0, 210 + 14 * ring, 90 + 6 * ring, 0, 360, 18 + 10 * ring, EG_PAL.ringHot);
    for (let i = 0; i < 6; i++) { const a = ph * 2 + (i / 6) * 360; p.arc(0, 0, 214, 92, a % 360, (a % 360) + 30, 8, WHITE); }
  });
  // the black disc (pure black: next to the light it is the blackest thing on screen)
  p.ell(256, 256, R, R, EG_PAL.hole, 0);
  // the front half of the ring over the disc
  local(p, 256, 256, -0.25, () => {
    const pts: P2[] = []; for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI; pts.push([Math.cos(a) * (210 + 14 * ring), Math.sin(a) * (90 + 6 * ring)]); }
    p.stroke(pts, 44 + 24 * ring, rgba(EG_PAL.ringGold, 0.95)); p.stroke(pts, 18 + 10 * ring, EG_PAL.ringHot);
  });
  void g;
};
export const dStar = (p: Pen, col: string, rot: number) => local(p, 256, 256, rot, () => { p.poly(starPts(0, 0, 220, 5, 0.45), col, 22); p.ell(-50, -60, 40, 24, rgba(WHITE, 0.6), 0); });
/** impact ticks (512 x 512): n short ink-edged strokes fanning out round the centre; v 0..1 = they fly out + fade */
export const dTicks = (p: Pen, n: number, a0: number, a1: number, v: number, col = "#ffffff") => alpha(p, 1 - v * v, () => {
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * (i + 0.5)) / n, r0 = 120 + 90 * v, r1 = r0 + 110 - 40 * v;
    const L: P2[] = [[256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1]];
    p.stroke(L, 30, INK); p.stroke(L, 14, col);
  }
});
/** the KA-BOOM puff RING (512 x 512, no centre puff: it rings his head): v 0..1 = it expands + fades */
export const dPuffRing = (p: Pen, v: number) => alpha(p, 1 - Math.max(0, (v - 0.5) / 0.5), () => {
  const k = 0.6 + 0.4 * (1 - (1 - v) * (1 - v));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + 0.2, r = 196 * k, x = 256 + Math.cos(a) * r, y = 256 + Math.sin(a) * r * 0.9, s = (40 + 12 * ((i * 7) % 3)) * k;
    p.poly(puffPts(x, y, s, s * 0.9, 6, 30 + i, 1.16), i % 2 ? "#fff2c0" : WHITE, 8);
  }
});
/** a soft glow blob (comet tail / blip) */
export const dGlow = (p: Pen, col: string, a: number) => { glow(p, 256, 256, 250, col, a); glow(p, 256, 256, 110, WHITE, a * 0.8); };
/** a small 4-point glint (256 x 256) */
export const dGlint = (p: Pen, col: string) => { glow(p, 128, 128, 120, col, 0.5); p.poly(starPts(128, 128, 110, 4, 0.18), col, 7); p.dot(128, 128, 14, WHITE); };
