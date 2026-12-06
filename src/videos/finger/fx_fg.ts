// OWNER: agent c (cast + fx). The effect DRAWINGS for "Puppet Fingers" (Canvas2D, unlit cards, ink outlines; fx.ts decides when / where /
// how big). Canvas sizes noted per drawing. Pure functions of their arguments. Emoji are DRAWN, never typed.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rnd, rgba, local, alpha, glow, starPts, letter, vgrad, rrect, cl01 } from "./fx_draw";
import { FG_PAL } from "./story";

const TAU = Math.PI * 2;
const sparkle = (p: Pen, x: number, y: number, r: number, col: string) => { p.poly(starPts(x, y, r, 4, 0.26), col, Math.max(3, r * 0.14)); p.dot(x, y, r * 0.18, WHITE); };

/** THE "MUSCLES: 0" X-RAY TAG (1024 x 320): a dark-navy rounded tag, a glowing cyan rim, a little bone icon, chunky cyan-white letters,
 *  a tail pointing DOWN (toward the hand) at tailX (0..1 of the width); ding 0..1 = the "zero" sparkle */
export const dMuscleTag = (p: Pen, tailX: number, ding: number) => {
  const tx = 120 + 784 * cl01(tailX), sd = Math.sign(tailX - 0.5);
  p.poly([[tx - 50, 226], [tx + 50, 226], [tx + 10 * sd, 296]], "#0e2240", 10);
  p.poly(rrect(12, 14, 1012, 240, 64), "#0e2240", 12);
  p.g.save(); p.g.lineWidth = 9; p.g.strokeStyle = FG_PAL.xray; p.g.shadowColor = FG_PAL.xray; p.g.shadowBlur = 18; p.path(rrect(30, 30, 994, 224, 50), true); p.g.stroke(); p.g.restore();
  p.poly([[tx - 36, 222], [tx + 36, 222], [tx + 10 * sd, 282]], "#0e2240", 0);
  p.clip(rrect(30, 30, 994, 224, 50), () => { for (let y = 40; y < 224; y += 14) p.stroke([[30, y], [994, y]], 3, rgba(FG_PAL.xray, 0.08)); });
  letter(p, "MUSCLES: 0", 512, 130, 170, vgrad(p, 45, 215, ["#ffffff", "#9af0ff"]), 20, 0, 920);
  if (ding > 0.01) alpha(p, ding, () => { sparkle(p, 968, 44, 40, "#fff6a0"); sparkle(p, 1000, 104, 22, WHITE); });
};
/** little curved MOTION TICKS (256 x 256) round a moving fingertip (two drawings: ph) */
export const dTicks = (p: Pen, ph: number, side = 1) => {
  for (let i = 0; i < 3; i++) {
    const a = -Math.PI / 2 + side * (0.55 + i * 0.45) + (ph ? 0.08 : -0.08), r0 = 46 + (ph ? 10 : 0), r1 = r0 + 60;
    p.stroke([[128 + Math.cos(a) * r0, 150 + Math.sin(a) * r0], [128 + Math.cos(a) * r1, 150 + Math.sin(a) * r1]], 24, INK);
    p.stroke([[128 + Math.cos(a) * r0, 150 + Math.sin(a) * r0], [128 + Math.cos(a) * r1, 150 + Math.sin(a) * r1]], 11, WHITE);
  }
};
/** a "!" mark (256 x 384): fill gradient, tilt */
export const dBangMark = (p: Pen, cols: [string, string], tilt: number) => local(p, 128, 200, tilt, () => letter(p, "!", 0, 0, 300, vgrad(p, -150, 150, cols), 38, 12));
/** a SWEAT DROP (256 x 256) */
export const dDrop = (p: Pen, tilt = 0) => local(p, 128, 140, tilt, () => {
  const P: P2[] = [];
  for (let i = 0; i <= 24; i++) { const t = (i / 24) * TAU, r = 62; P.push([Math.sin(t) * r * (0.55 + 0.45 * Math.cos(t / 2) ** 2) * (t < Math.PI ? 1 : 1), 20 - Math.cos(t) * r * (Math.cos(t) > 0 ? 1.5 : 0.95)]); }
  p.poly(P, "#bfeaff", 10); p.ell(-14, 30, 12, 20, rgba(WHITE, 0.9), 0);
});
/** the GULP (256 x 256): three little curved lines (a throat bob) */
export const dGulp = (p: Pen, ph: number) => {
  for (let i = 0; i < 3; i++) { const y = 80 + i * 44 + (ph ? 6 : 0); p.stroke([[70, y + 10], [128, y - 8], [186, y + 10]], 12, INK); }
};
/** a SPARKLE cluster (512 x 512): ph alternates */
export const dSparkles = (p: Pen, ph: number, seed: number) => {
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TAU + rnd(seed, i), r = 120 + 110 * rnd(seed + 1, i), s = (26 + 26 * rnd(seed + 2, i)) * (((i + ph) % 2) ? 1 : 0.7);
    sparkle(p, 256 + Math.cos(a) * r, 256 + Math.sin(a) * r, s, i % 3 ? "#fff6a0" : WHITE);
  }
};
/** a soft RAY burst (512 x 512) behind the bow */
export const dRayBurst = (p: Pen, ph: number) => {
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * TAU + 0.06 * ph, a2 = a + TAU / 36;
    p.g.fillStyle = i % 2 ? "rgba(255,246,200,0.55)" : "rgba(255,210,90,0.45)";
    p.g.beginPath(); p.g.moveTo(256 + Math.cos(a) * 60, 256 + Math.sin(a) * 60); p.g.lineTo(256 + Math.cos(a) * 250, 256 + Math.sin(a) * 250); p.g.lineTo(256 + Math.cos(a2) * 250, 256 + Math.sin(a2) * 250); p.g.lineTo(256 + Math.cos(a2) * 60, 256 + Math.sin(a2) * 60); p.g.closePath(); p.g.fill();
  }
};
/** a BOING spring curl (256 x 256) under a hopping foot */
export const dCurl = (p: Pen, ph: number) => {
  const P: P2[] = [];
  for (let i = 0; i <= 60; i++) { const t = i / 60, a = t * TAU * 2.5; P.push([128 + Math.cos(a) * (34 + (ph ? 6 : 0)), 210 - t * 150 + Math.sin(a) * 14]); }
  p.stroke(P, 14, INK); p.stroke(P, 6, "#fff4dc");
};
/** a MUSICAL NOTE (256 x 256): col, two drawings */
export const dNote = (p: Pen, col: string, ph: number, dbl: boolean) => local(p, 128, 128, ph ? 0.12 : -0.08, () => {
  p.ell(-34, 60, 34, 26, col, 9);
  p.stroke([[-2, 58], [-2, -78]], 13, INK); p.stroke([[-2, 58], [-2, -78]], 5, col);
  if (dbl) { p.ell(60, 40, 34, 26, col, 9); p.stroke([[92, 38], [92, -96]], 13, INK); p.poly([[-8, -86], [98, -104], [98, -74], [-8, -56]], col, 9); }
  else p.stroke([[-2, -78], [40, -50], [46, -14]], 13, INK);
});
/** a little light PING (512 x 512) off a lens */
export const dPing = (p: Pen, v: number) => alpha(p, 1 - v, () => {
  for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, r0 = 70 + 80 * v, r1 = r0 + 90; p.stroke([[256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0], [256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1]], 14, "#fff6c8"); }
  glow(p, 256, 256, 180, "#fff6dc", 0.7);
});
/** THE FOLD guide arrow (512 x 512): a fat white curved arrow that curls OVER + tucks UNDER (draws on: k 0..1 of its length) */
export const dArrowFold = (p: Pen, k: number) => {
  const P: P2[] = [];
  const N = 40;
  for (let i = 0; i <= N; i++) { const t = i / N, a = -Math.PI * 0.95 + t * Math.PI * 1.55; P.push([256 + Math.cos(a) * 190, 250 + Math.sin(a) * 190 * 0.95]); }
  const n = Math.max(2, Math.round(N * cl01(k)) + 1), Q = P.slice(0, n);
  p.stroke(Q, 64, rgba(INK, 0.25));
  p.stroke(Q, 54, INK); p.stroke(Q, 36, WHITE);
  if (k > 0.85) {
    const a = Q[Q.length - 1], b = Q[Q.length - 2], dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, s = 60 * cl01((k - 0.85) / 0.15);
    p.poly([[a[0] + ux * s * 1.3, a[1] + uy * s * 1.3], [a[0] - uy * s, a[1] + ux * s], [a[0] + uy * s, a[1] - ux * s]], WHITE, 10);
  }
};
/** THE UP guide arrow (256 x 512): straight up, a fat white arrow with ink; wob tilts it (it never moves up) */
export const dArrowUp = (p: Pen, wob: number) => local(p, 128, 300, wob * 0.06, () => {
  p.poly([[-34, 190], [34, 190], [34, -60], [86, -60], [0, -190], [-86, -60], [-34, -60]], WHITE, 12);
});
/** STRAIN LINES (1024 x 1024) radiating round a head (an annulus: the inner disc r < 330 stays EMPTY: the face) */
export const dStrainLines = (p: Pen, ph: number) => {
  const n = 16;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + (ph ? TAU / (2 * n) : 0) + 0.1 * rnd(4, i), r0 = 360 + 30 * rnd(5 + ph, i), r1 = r0 + 90 + 50 * rnd(6 + ph, i);
    p.stroke([[512 + Math.cos(a) * r0, 512 + Math.sin(a) * r0], [512 + Math.cos(a) * r1, 512 + Math.sin(a) * r1]], 18, INK);
  }
};
/** THE NNGH squiggle (512 x 256) */
export const dSquiggle = (p: Pen, ph: number) => {
  const P: P2[] = [];
  for (let i = 0; i <= 50; i++) { const t = i / 50; P.push([40 + t * 432, 128 + Math.sin(t * TAU * 4 + (ph ? 1 : 0)) * 36 * (0.5 + t * 0.5)]); }
  p.stroke(P, 16, INK); p.stroke(P, 6, "#ff6a5a");
};
/** a Z (256 x 256), v = sway */
export const dZ = (p: Pen, v: number, size = 190) => local(p, 128, 132, -0.12 + 0.1 * v, () => letter(p, "Z", 0, 0, size, vgrad(p, -95, 95, ["#ffffff", "#c8c8ff"]), 26, 10));
/** THE RED X STAMP (512 x 512): two hand-stamped red bars + an impact ring (ring 0..1 grows + fades) + ink speckles */
export const dStampX = (p: Pen, ring: number) => {
  const g = p.g, red = FG_PAL.knot;
  if (ring > 0.01 && ring < 0.99) alpha(p, 1 - ring, () => p.arc(256, 256, 160 + 90 * ring, 160 + 90 * ring, 0, 360, 14, rgba(red, 0.7)));
  for (const [a, b] of [[[70, 80], [442, 432]], [[440, 76], [72, 436]]] as [P2, P2][]) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, w = 44;
    p.poly([[a[0] + nx * w, a[1] + ny * w], [b[0] + nx * w * 0.86, b[1] + ny * w * 0.86], [b[0] - nx * w * 0.9, b[1] - ny * w * 0.9], [a[0] - nx * w, a[1] - ny * w]], red, 0);
  }
  g.save(); g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 80; i++) { g.fillStyle = "rgba(0,0,0,0.85)"; g.beginPath(); g.arc(60 + 392 * rnd(701, i), 60 + 392 * rnd(702, i), 2 + 6 * rnd(703, i), 0, TAU); g.fill(); }
  g.restore();
  for (let i = 0; i < 9; i++) p.dot(40 + 432 * rnd(711, i), 40 + 432 * rnd(712, i), 4 + 6 * rnd(713, i), rgba(red, 0.85));
};
/** a "?" (256 x 400) */
export const dQMark = (p: Pen, v: number) => local(p, 128, 200, -0.14 + 0.2 * v, () => letter(p, "?", 0, 0, 300, vgrad(p, -150, 150, ["#ffffff", "#ffe08a"]), 40, 14));
/** THE FOLLOW BADGE (1024 x 320): a generic rounded pink pill, a drawn "+", "FOLLOW"; shine 0..1 a glint sweep */
export const dFollow = (p: Pen, shine: number) => {
  const pill = rrect(10, 14, 1014, 306, 146);
  p.poly(rrect(22, 30, 1020, 318, 146), rgba(INK, 0.3), 0);
  p.poly(pill, FG_PAL.badge, 12);
  p.poly(rrect(40, 30, 984, 120, 50), rgba(WHITE, 0.18), 0);
  p.ell(140, 160, 92, 92, WHITE, 10);
  p.poly(rrect(92, 146, 188, 174, 10), FG_PAL.badge, 0); p.poly(rrect(126, 112, 154, 208, 10), FG_PAL.badge, 0);
  letter(p, "FOLLOW", 600, 166, 236, WHITE, 22, 0, 760);
  if (shine > 0.01) alpha(p, Math.sin(Math.PI * shine), () => p.clip(pill, () => p.poly([[-100 + 1200 * shine, 0], [-20 + 1200 * shine, 0], [-160 + 1200 * shine, 320], [-240 + 1200 * shine, 320]], rgba(WHITE, 0.45), 0)));
};
/** a little DUST puff ring (512 x 512) */
export const dDustPuff = (p: Pen, v: number) => alpha(p, 1 - v, () => {
  const k = 0.5 + 0.5 * v;
  for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + rnd(8, i), r = 170 * k, s = 40 + 20 * rnd(9, i); p.ell(256 + Math.cos(a) * r, 256 + Math.sin(a) * r * 0.6, s, s * 0.8, "rgba(240,228,206,0.95)", 6); }
});
