// OWNER: cast. THE BEAVER, foreman of the brain: one broad low box, a yellow vest, a flat helmet, two small teeth, a flat tail lying to the side on the ground. Everything in metres about his base (x right, y up).
import { Pen, mul } from "../bridge/toon";
import { P2, UM, rgba, rrect, thru, local, glow, WHITE } from "./cl_kit";
import { Pose } from "./story";
import { eye } from "./cl_head";
const FUR = "#a2603a", FUR_D = "#5e2c34", VEST = "#ffd02a", VEST_D = "#e08a1e", MUZ = "#ffe0b0", TAIL = "#5a4a8a", TAIL_D = "#342a62", INKC = "#1c1433";
const X = (x: number) => 300 + x * UM, Y = (y: number) => 975 - y * UM, M = (m: number) => m * UM;
/** a rounded box from corner to corner (m) */
const bx = (x0: number, x1: number, y0: number, y1: number, r: number, n = 7): P2[] => rrect(X(x0), Y(y1), X(x1), Y(y0), M(r), n);
export const BEAV_H = 0.79, BEAV_R = 0.34;
/** the head only (the TV shows it too); lt = the painted light */
export const beavHead = (p: Pen, o: Pose, lt: number) => {
  const tx = 0.13 * Math.max(-1, Math.min(1, o.turn)), py = -0.045 * o.pitch; p.g.lineCap = "round";
  for (const s of [-1, 1]) { const e = bx(s * 0.345 - 0.085 - tx * 0.4, s * 0.345 + 0.085 - tx * 0.4, 0.9, 1.06, 0.05); p.poly(e, FUR_D, 5); p.poly(bx(s * 0.345 - 0.045 - tx * 0.4, s * 0.345 + 0.045 - tx * 0.4, 0.93, 1.02, 0.03), "#d88a6a", 0); }
  const H = bx(-0.4, 0.4, 0.5, 1.03, 0.12); p.shadedFill(H, FUR, FUR_D, lt, M(0.4), 0.32); p.clip(H, () => { glow(p, X(-0.2), Y(0.9), M(0.3), "#ffc080", 0.35); p.poly(bx(-0.5, 0.5, 0.46, 0.55, 0.01), rgba(FUR_D, 0.55), 0); }); p.inkRing(H, 6, -0.6, 0.35);
  // the helmet: a low flat box, a broad brim
  const hy = 0.985 + py * 0.3, C = bx(-0.27 + tx * 0.35, 0.27 + tx * 0.35, hy, hy + 0.15, 0.05); p.shadedFill(C, "#ffffff", "#b4c0f0", lt, M(0.3), 0.3); p.clip(C, () => p.poly(bx(-0.5, 0.5, hy + 0.02, hy + 0.062, 0.002), "#18b4c0", 4)); p.poly(C, null, 5); const B = bx(-0.345 + tx * 0.4, 0.345 + tx * 0.4, hy - 0.035, hy + 0.022, 0.026); p.poly(B, "#ffffff", 5);
  // the muzzle, the broad flat nose, a mouth that never moves, two small teeth
  const mx = tx * 1.25, my = 0.625 + py, Z = bx(mx - 0.2, mx + 0.2, my - 0.085, my + 0.075, 0.07); if (true) { const tw = 0.042; for (const s of [-1, 1]) p.poly(bx(mx + s * tw * 0.52 - tw / 2, mx + s * tw * 0.52 + tw / 2, my - 0.125, my - 0.07, 0.008), WHITE, 4.4); }
  p.shadedFill(Z, MUZ, "#e8b088", lt, M(0.2), 0.3); p.poly(Z, null, 5); const sm = o.mouth === "smile"; p.stroke(sm ? thru([X(mx - 0.11), Y(my - 0.015)], [X(mx), Y(my - 0.05)], [X(mx + 0.11), Y(my - 0.015)], 12) : [[X(mx - 0.1), Y(my - 0.035)], [X(mx + 0.1), Y(my - 0.035)]], 7);
  const N = bx(mx * 1.06 - 0.085, mx * 1.06 + 0.085, my + 0.02, my + 0.115, 0.036); p.poly(N, "#3a2048", 5); p.ell(X(mx * 1.06 - 0.03), Y(my + 0.09), M(0.026), M(0.011), rgba(WHITE, 0.85), 0);
  for (const [s, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) {
    const k = 1.62 * (1 + 0.2 * o.eyeK), ex = Math.max(-0.285, Math.min(0.285, s * 0.185 + tx * 0.95)), ey = 0.815 + py; local(p, X(ex), Y(ey), 0, () => eye(p, { wide: 1, happy: o.happy, look: o.look, wet: 0 }, lid, 0, "#8a4a34", o.pupil), k);
    const bv = 0.0021 * (o.brow + (s < 0 ? o.bL : o.bR)), by = Math.min(0.938 + 0.3 * py, ey + 0.118 + 0.022 * o.eyeK + bv); p.stroke([[X(ex - 0.075), Y(by)], [X(ex + 0.075), Y(by)]], 15, INKC);
  }
};
export const drawBeav = (p: Pen, o: Pose, lt: number) => {
  const g = p.g, ol = p.ol; p.ol = 5; g.save(); g.translate(300, 975 - M(o.hop)); g.rotate(o.lean); g.scale(1 - 0.6 * o.sq, 1 + o.sq); g.translate(-300, -975); const sh = 0.03 * o.turn;
  // the tail: a broad flat paddle on the ground, to the side
  { const T: P2[] = ([[0.34, 0.03], [0.62, 0.02], [0.93, 0.03], [0.99, 0.08], [0.99, 0.27], [0.93, 0.32], [0.62, 0.27], [0.34, 0.17]] as P2[]).map(([x, y]) => [X(x), Y(y)]); p.shadedFill(T, TAIL, TAIL_D, lt, M(0.3), 0.25); p.clip(T, () => { for (let i = -3; i < 9; i++) { p.stroke([[X(0.4 + i * 0.105), Y(0.0)], [X(0.52 + i * 0.105), Y(0.36)]], 4, rgba(INKC, 0.55)); p.stroke([[X(0.52 + i * 0.105), Y(0.0)], [X(0.4 + i * 0.105), Y(0.36)]], 4, rgba(INKC, 0.55)); } }); p.poly(T, null, 5.4); }
  for (const s of [-1, 1]) p.poly(bx(s * 0.23 - 0.16, s * 0.23 + 0.16, 0, 0.085, 0.035), "#3a2048", 5);
  const B = bx(-0.42, 0.42, 0.055, 0.62, 0.09); p.shadedFill(B, FUR, FUR_D, lt, M(0.42), 0.3); p.poly(B, null, 5.4);
  const V: P2[] = [...bx(-0.435, 0.435, 0.12, 0.6, 0.05)]; p.shadedFill(V, VEST, VEST_D, lt, M(0.44), 0.28); p.clip(V, () => { p.poly(bx(-0.6, 0.6, 0.27, 0.36, 0.002), "#ff6a3a", 4); p.poly(bx(-0.6, 0.6, 0.3, 0.33, 0.002), "#fff4c0", 0); glow(p, X(0), Y(0.58), M(0.42), "#7a3a10", 0.4); }); p.poly(V, null, 5.4);
  // two short arms, the paws at the outer edge
  for (const s of [-1, 1]) { const A = bx(s * 0.455 - 0.07, s * 0.455 + 0.07, 0.3, 0.53, 0.06); p.shadedFill(A, FUR, FUR_D, lt, M(0.08), 0.3); p.poly(A, null, 5); const W = bx(s * 0.462 - 0.075, s * 0.462 + 0.075, 0.24, 0.355, 0.05); p.shadedFill(W, "#7a4038", "#4a2434", lt, M(0.08), 0.3); p.poly(W, null, 5); }
  g.save(); g.translate(M(sh), 0); if (o.tilt) { g.translate(X(0), Y(0.55)); g.rotate(o.tilt); g.translate(-X(0), -Y(0.55)); } beavHead(p, o, lt); g.restore(); g.restore(); p.ol = ol; void mul;
};
export const beavPts = (o: Pose): P2[] => [[X(-0.62), Y(1.32 + o.hop + 0.3 * Math.max(0, o.sq))], [X(1.1), Y(-0.05)]];
