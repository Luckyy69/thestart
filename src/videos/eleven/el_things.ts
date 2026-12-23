// OWNER: cast. THE CRAB of "Eleven" as one 2D drawing: a wide, square, deadpan crab (two short square eyes right on the shell, both claws folded flat under it) that sits on its own little square clock.
// The foot centre of the clock = the origin, y up is negative, 100 = the height of both (0.34 m).
import { Pen, INK, mul } from "../bridge/toon";
import { P2, thru, rgba, glow, cl01, rrect, WHITE } from "./el_kit";
import { EL_PAL as P, Crab } from "./story";
import { drawTime } from "./el_digits";
export const CRAB_S = 0.34;
export const drawCrab = (p: Pen, o: Crab, rim: string) => {
  const g = p.g, ol = p.ol; p.ol = 3; g.lineJoin = "round"; g.lineCap = "round"; const L = -2.3;
  // its own little clock: a flat square box with two square feet
  for (const sd of [-1, 1]) p.poly(rrect(sd * 26 - 8, -5, sd * 26 + 8, 1, 2), "#3a2a6a", 2.8);
  const c = rrect(-42, -47, 42, -3, 7); p.shadedFill(c, "#22c4c0", "#0c7a92", L, 48, 0.3); p.clip(c, () => { glow(p, -30, -42, 26, "#b8fff0", 0.7); glow(p, 40, -14, 26, rim, 0.5); }); p.poly(c, null, 3.4);
  const sc = rrect(-34, -40, 34, -10, 4); p.poly(sc, P.screen, 2.8); glow(p, 0, -25, 34, P.digit, 0.16 + 0.25 * o.glow); drawTime(g, o.time, 0, -25, { h: 22, w: 58, on: o.glow > 1 ? "#fff7a0" : P.digit });
  // the crab: its body squashes on top of the clock
  g.save(); g.translate(0, -47 - o.hop / (0.0034 * o.s)); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.rotate(o.tilt);
  for (const sd of [-1, 1]) for (const k of [0, 1]) { const q = rrect(sd * (43 + k * 1.5) - 7, -16 + k * 9, sd * (43 + k * 1.5) + 7, -9 + k * 9, 3); p.poly(q, P.crabDk, 2.6); }   // (four short square feet at the sides)
  const b: P2[] = [...thru([-45, -4], [-49, -20], [-41, -34], 8), ...thru([-38, -37.5], [0, -41.5], [38, -37.5], 14), ...thru([41, -34], [49, -20], [45, -4], 8), ...thru([42, -0.5], [0, 1], [-42, -0.5], 10)];
  p.shadedFill(b, P.crab, P.crabDk, L, 50, 0.35); p.clip(b, () => { glow(p, -26, -34, 30, P.crabHi, 0.85); glow(p, 46, -10, 24, rim, 0.6); for (const [x, y, r] of [[-31, -28, 3.4], [-22, -33, 2.3], [31, -29, 3.2], [38, -21, 2.2], [-39, -20, 2.4]]) p.poly(rrect(x - r, y - r, x + r, y + r, r * 0.5), rgba("#ff9ab4", 0.8), 0); }); p.poly(b, null, 3.4);
  // both claws folded flat under the shell: two low wide mitts that rest side by side on the clock's top edge, far apart
  for (const sd of [-1, 1]) { const q = rrect(sd * 27 - 15, -9.5, sd * 27 + 15, 1.5, 5); p.shadedFill(q, mul(P.crab, [1.06, 1.15, 1.05]), P.crabDk, L, 18, 0.3); p.poly(q, null, 2.8); p.stroke([[sd * 13.5, -4], [sd * 22, -4]], 2.4); }
  // THE FACE: two short square eyes, half shut; one flat line
  for (const sd of [-1, 1]) { const x = sd * 15, E = rrect(x - 11.5, -51, x + 11.5, -28, 6.5); p.poly(E, "#ffffff", 3.2); p.clip(E, () => { const px = x + o.look[0] * 5.2, py = -38 + o.look[1] * 6; p.dot(px, py, 5.6, P.pupil); p.dot(px - 1.8, py - 2.1, 1.7, WHITE); const yl = -51 + 23 * cl01(o.lid); p.poly([[x - 20, -60], [x + 20, -60], [x + 20, yl], [x - 20, yl]], "#c01a54", 0); if (o.lid < 0.97) p.stroke([[x - 20, yl], [x + 20, yl]], 3.6); else p.stroke([[x - 20, -31], [x + 20, -31]], 3.4); }); p.poly(E, null, 3.2); }
  p.stroke([[-7.5, -18], [7.5, -18]], 3.6); for (const sd of [-1, 1]) p.ell(sd * 27, -20, 5, 3.4, rgba("#ff9ab4", 0.75), 0);
  g.restore(); void INK; p.ol = ol;
};
