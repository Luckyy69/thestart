// OWNER: cast. THE BRAIN (Brain HQ, shots 2-4): a giant CUTE pink brain character at its little dining table: two lobes with a
// centre fissure, soft squiggly folds, a glossy highlight, two big round greedy eyes, a wide mouth, rosy cheeks, stubby pink arms
// gripping a big FORK (screen-left fist) + a KNIFE (screen-right fist), a white BIB with a little sugar-cube print tied under its
// "chin", little legs dangling from its chair (hidden by the table). Drawn in its card's units (600 x 1000, x 300 = centre, y 975 =
// the floor; cast.ts BRAIN_SC). Its gobbling is TWO drawings on frame pairs that change only the mouth + cheeks (+ which cube is
// on the fork); the arms move on smooth paths.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, thru, glow, limb, tapered, zig, rnd, cl01, mixP } from "./cast_kit";
import { drawEyeFace, drawSugarCube } from "./fx_port";

export const BR_PINK = "#ff9ab8", BR_DK = "#e0628e", BR_FOLD = "#c84a78";
/** the brain blob centre + half-size (units) */
export const BR_C: P2 = [300, 410], BR_RX = 232, BR_RY = 188;
/** the mouth centre (units) */
export const BR_MOUTH: P2 = [300, 522];
/** the shoulders (where the stubby arms come out) */
const SH_F: P2 = [104, 560], SH_K: P2 = [496, 560];
export type BrainS = {
  light: number;
  /** 0/1 the chomp drawing; eat 0..1 (the fork at the mouth) */ chomp: number; eat: number;
  /** the fork's grip point (units) + whether a cube is on it */ fork: P2; cube: boolean;
  /** the knife hand's grip point; the pie slice in it 0..1 (scale) + its bite 0..1 */ knife: P2; slice: number; sliceBite: number;
  /** eyes: look (x, y -1..1), sparkle 0..1 (greedy stars), lids */ look: P2; sparkle: number; top: number;
  /** a happy wiggle (the whole brain sways a little, radians) */ sway: number;
  /** crumbs on the bib 0..1 */ crumbs: number;
};
const lobePts = (): P2[] => {
  // a wide bean with a bumpy (gyri) contour and a notch at the top centre (the fissure)
  const pts: P2[] = [], n = 120;
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const sx = Math.sign(c) * Math.pow(Math.abs(c), 0.8), sy = Math.sign(s) * Math.pow(Math.abs(s), 0.9);
    let r = 1 + 0.035 * Math.sin(t * 13) + 0.02 * Math.sin(t * 7 + 1);
    if (s < 0) r -= 0.09 * Math.exp(-Math.pow((t - Math.PI * 1.5) / 0.12, 2));   // the fissure notch at the top
    if (s > 0) r *= 0.94 + 0.06 * (1 - s);   // a flatter bottom
    pts.push([BR_C[0] + sx * BR_RX * r, BR_C[1] + sy * BR_RY * r]);
  }
  return pts;
};
const LOBE = lobePts();
/** the folds (gyri): fixed squiggles inside each hemisphere (deterministic) */
const FOLDS: P2[][] = (() => {
  const out: P2[][] = [];
  const seeds: [number, number, number, number][] = [[-0.62, -0.42, 0.5, 0.3], [-0.3, -0.6, 0.35, 0.8], [-0.75, -0.05, 0.55, -0.2], [-0.45, -0.2, 0.3, 0.6],
    [0.62, -0.42, 0.5, -0.3 + Math.PI], [0.3, -0.6, 0.35, Math.PI - 0.8], [0.75, -0.05, 0.55, Math.PI + 0.2], [0.45, -0.2, 0.3, Math.PI - 0.6], [-0.85, 0.3, 0.35, -0.6], [0.85, 0.3, 0.35, Math.PI + 0.6]];
  seeds.forEach(([x, y, L, a], k) => {
    const pts: P2[] = [];
    for (let i = 0; i <= 14; i++) { const u = i / 14, w = 0.06 * Math.sin(u * Math.PI * 3 + k); pts.push([BR_C[0] + (x + Math.cos(a) * L * u - Math.sin(a) * w) * BR_RX, BR_C[1] + (y + Math.sin(a) * L * u * 0.8 + Math.cos(a) * w) * BR_RY]); }
    out.push(pts);
  });
  return out;
})();
const utensil = (p: Pen, kind: "fork" | "knife", gp: P2, rot: number, cube: boolean) => local(p, gp[0], gp[1], rot, () => {
  // the handle in the fist (origin), the business end UP (-y)
  p.poly(rrect(-11, -30, 11, 70, 9), "#d8dce6", 4.5);
  p.stroke([[-4, -20], [-4, 60]], 4, rgba(WHITE, 0.8));
  if (kind === "fork") {
    p.poly([[-22, -30], [22, -30], [24, -50], [-24, -50]], "#e4e8f0", 4.5);
    for (const x of [-20, -7, 7, 20]) p.poly(rrect(x - 5, -118, x + 5, -46, 4), "#eef0f6", 4);
    if (cube) drawSugarCube(p.g, 0, -96, 54, 0.12);
  } else {
    p.poly([[-12, -30], [14, -30], [16, -150], [2, -168], [-12, -150]], "#eef0f6", 4.5);
    p.stroke([[-2, -40], [-2, -145]], 4, rgba("#b8bcc8", 0.9));
  }
});
const arm = (p: Pen, sh: P2, gp: P2, sd: number) => {
  // a stubby soft pink arm with a round mitten fist
  const mid = mixP(sh, gp, 0.5), el: P2 = [mid[0] + sd * 26, mid[1] + 18];
  limb(p, [sh, el, gp], BR_PINK, 58, 5);
  p.ell(gp[0], gp[1], 40, 36, BR_PINK, 5);
  for (let i = 0; i < 3; i++) p.arc(gp[0] - sd * 14 + sd * i * 12, gp[1] - 14, 9, 7, 200, 340, 3.5, rgba(INK, 0.6));
  p.ell(gp[0] - sd * 18, gp[1] + 4, 16, 14, BR_PINK, 4);   // the thumb over the handle
};
const slicePic = (p: Pen, c: P2, k: number, bite: number) => local(p, c[0], c[1] - 70 * k, -0.2, () => {
  // a pink pie slice (the "20 %" one) held tip-down in the fist
  const pts: P2[] = [[0, 70], [-56, -40], ...thru([-56, -40], [0, -64], [56, -40], 10).slice(1)];
  p.poly(pts, "#ff6aa0", 5);
  p.poly([...thru([-56, -40], [0, -64], [56, -40], 10), [52, -28], ...thru([52, -28], [0, -50], [-52, -28], 10).slice(1)], "#ffd27a", 4);
  if (bite > 0.05) for (let i = 0; i < 2; i++) p.ell(30 - i * 26, -46, 16 * bite, 14 * bite, "#2a1a2a", 0);
  glow(p, -16, -10, 30, "#ffffff", 0.35);
}, k);
export const drawBrain = (p: Pen, s: BrainS) => {
  const olS = p.ol; p.ol = 5;
  local(p, 300, 975, s.sway, () => local(p, -300, -975, 0, () => {
    // ---- the bib straps (behind) + the little legs are under the table: not drawn ----
    // ---- the brain ----
    p.shadedFill(LOBE, BR_PINK, BR_DK, s.light, BR_RX, 0.35);
    p.clip(LOBE, () => {
      for (const f of FOLDS) { p.stroke(f, 12, rgba(BR_FOLD, 0.55)); p.stroke(f.map(([x, y]) => [x - 3, y - 4] as P2), 5, rgba("#ffd0e0", 0.7)); }
      // the fissure groove down the top centre
      p.stroke(thru([BR_C[0], BR_C[1] - BR_RY], [BR_C[0] + 6, BR_C[1] - BR_RY * 0.6], [BR_C[0] - 2, BR_C[1] - BR_RY * 0.2], 10), 10, rgba(BR_FOLD, 0.7));
      glow(p, BR_C[0] - 0.4 * BR_RX, BR_C[1] - 0.55 * BR_RY, 0.5 * BR_RX, "#ffffff", 0.45);
      for (const sd of [-1, 1]) glow(p, 300 + sd * 140, 488, 56, "#ff5a8a", 0.55);   // rosy cheeks
    });
    p.inkRing(LOBE, 6, -0.8, 0.4);
    p.ell(BR_C[0] - 0.42 * BR_RX, BR_C[1] - 0.6 * BR_RY, 44, 20, rgba(WHITE, 0.85), 0, 0, 360, -24);   // the glossy highlight
    // ---- the bib (tied under the chin, a cube print), crumbs ----
    const bib: P2[] = [[178, 582], [422, 582], ...thru([422, 582], [452, 700], [404, 790], 8).slice(1), ...thru([404, 790], [300, 812], [196, 790], 8).slice(1), ...thru([196, 790], [148, 700], [178, 582], 8).slice(1)];
    p.poly(bib, "#fffaf4", 5);
    p.clip(bib, () => {
      for (let i = 0; i < 9; i++) { const x = 200 + (i % 3) * 100 + (Math.floor(i / 3) % 2) * 50, y = 630 + Math.floor(i / 3) * 62; drawSugarCube(p.g, x, y, 26, 0.2 * (i % 2 ? 1 : -1)); }
      p.stroke(thru([178, 600], [300, 618], [422, 600], 10), 10, rgba("#ff6a9a", 0.85));
      if (s.crumbs > 0.02) for (let i = 0; i < 8; i++) p.ell(220 + 160 * rnd(3, i), 640 + 120 * rnd(5, i), 5 * s.crumbs, 4 * s.crumbs, "#f4e8d0", 2);
    });
    for (const sd of [-1, 1]) { p.ell(300 + sd * 120, 578, 22, 14, "#fffaf4", 4); p.poly([[300 + sd * 132, 574], [300 + sd * 176, 556], [300 + sd * 170, 590]], "#fffaf4", 4); }   // the knot ties
    // ---- the face: big greedy eyes, brows, the mouth ----
    for (const sd of [-1, 1]) {
      const ex = 300 + sd * 86, ey = 432;
      drawEyeFace(p.g, ex, ey, 22, { look: s.look, sclera: [40, 44], top: s.top, skin: BR_PINK, ink: 5, pupil: 0.45 });
      if (s.sparkle > 0.05) local(p, ex + s.look[0] * 14, ey + s.look[1] * 14, 0, () => { const r = 14 * s.sparkle; p.poly([[0, -r], [r * 0.3, -r * 0.3], [r, 0], [r * 0.3, r * 0.3], [0, r], [-r * 0.3, r * 0.3], [-r, 0], [-r * 0.3, -r * 0.3]], "#fff27a", 2.5); });
      tapered(p, [ex - sd * 26, ey - 58], [ex + sd * 30, ey - 70], 13, 8, INK);
    }
    const mx = BR_MOUTH[0], my = BR_MOUTH[1];
    if (s.eat > 0.05 && s.chomp) {
      // the mouth WIDE open, a cube going in
      const mo: P2[] = [...thru([mx - 74, my - 18], [mx, my - 34], [mx + 74, my - 18], 12), ...thru([mx + 74, my - 18], [mx, my + 64], [mx - 74, my - 18], 14).slice(1)];
      p.poly(mo, "#5a1424", 5.5);
      p.clip(mo, () => { p.ell(mx, my + 46, 46, 20, "#ff6f86", 0); p.poly(rrect(mx - 60, my - 34, mx + 60, my - 16, 5), WHITE, 3); drawSugarCube(p.g, mx + 6, my + 6, 46, -0.25); });
      p.poly(mo, null, 5.5);
    } else if (s.eat > 0.05) {
      // CHEEKS STUFFED: the cheeks bulge, the mouth a happy munching squiggle
      for (const sd of [-1, 1]) { p.ell(mx + sd * 112, my - 2, 44, 40, BR_PINK, 5); glow(p, mx + sd * 112, my, 32, "#ff5a8a", 0.6); }
      p.stroke(zig([mx - 46, my + 4], [mx + 46, my + 4], 4, 7, 3), 8);
    } else {
      // a wide hungry grin, the tongue out at one corner
      const mo: P2[] = [...thru([mx - 78, my - 14], [mx, my + 44], [mx + 78, my - 14], 14), ...thru([mx + 78, my - 14], [mx, my + 4], [mx - 78, my - 14], 12).slice(1)];
      p.poly(mo, "#5a1424", 5.5);
      p.clip(mo, () => { p.poly(rrect(mx - 70, my - 16, mx + 70, my - 2, 4), WHITE, 0); p.ell(mx + 30, my + 30, 22, 14, "#ff6f86", 0); });
      p.poly(mo, null, 5.5);
      p.ell(mx + 64, my + 2, 12, 16, "#ff6f86", 4);   // licking its lips
    }
    // ---- the arms + the fork + the knife (+ the pie slice) ----
    utensil(p, "fork", s.fork, -0.12 + 0.5 * s.eat, s.cube);
    arm(p, SH_F, s.fork, -1);
    if (s.slice > 0.01) slicePic(p, s.knife, cl01(s.slice), s.sliceBite);
    else utensil(p, "knife", s.knife, 0.12, false);
    arm(p, SH_K, s.knife, 1);
  }));
  p.ol = olS;
};
/** the fork's rest + mouth grip points, the knife's rest point (units) */
export const BR_FORK_REST: P2 = [128, 700], BR_FORK_EAT: P2 = [196, 622], BR_KNIFE_REST: P2 = [472, 700];
