// OWNER: cast. THE BISON, quizmaster: one broad low box in a plum waistcoat, a flat woolly cap, short broad square horns that lie close to the head, a flat bow tie. He holds nothing and shows nothing. Everything in metres about his base (x right, y up).
import { Pen } from "../bridge/toon";
import { P2, UM, rgba, rrect, thru, local, glow, WHITE } from "./wf_kit";
import { Pose } from "./story";
import { eye } from "./wf_head";
const FUR = "#9a5a3c", FUR_D = "#5a2c34", WOOL = "#5a3038", WOOL_D = "#34182c", VEST = "#8a2f9a", VEST_D = "#4e1668", MUZ = "#d8a07a", HORN = "#75647f", HORN_D = "#43344f", INKC = "#1c1433";
const X = (x: number) => 300 + x * UM, Y = (y: number) => 975 - y * UM, M = (m: number) => m * UM;
const bx = (x0: number, x1: number, y0: number, y1: number, r: number, n = 7): P2[] => rrect(X(x0), Y(y1), X(x1), Y(y0), M(r), n);
export const BIS_H = 0.72, BIS_R = 0.4;
export const drawBison = (p: Pen, o: Pose, lt: number) => {
  const g = p.g, ol = p.ol; p.ol = 5; g.save(); g.translate(300, 975 - M(o.hop)); g.rotate(o.lean); g.scale(1 - 0.6 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; const tx = 0.12 * Math.max(-1, Math.min(1, o.turn)), py = -0.04 * o.pitch;
  for (const s of [-1, 1]) p.poly(bx(s * 0.25 - 0.17, s * 0.25 + 0.17, 0, 0.09, 0.03), "#2c1c34", 5);
  const B = bx(-0.45, 0.45, 0.055, 0.6, 0.09); p.shadedFill(B, FUR, FUR_D, lt, M(0.45), 0.3); p.poly(B, null, 5.4);
  const V = bx(-0.465, 0.465, 0.12, 0.56, 0.05); p.shadedFill(V, VEST, VEST_D, lt, M(0.46), 0.28); p.clip(V, () => { p.poly(bx(-0.6, 0.6, 0.1, 0.175, 0.002), "#ffcf4a", 4); glow(p, X(0), Y(0.54), M(0.42), "#2a0a3a", 0.5); glow(p, X(-0.3), Y(0.34), M(0.2), "#d070e0", 0.4); }); p.poly(V, null, 5.4);
  for (const s of [-1, 1]) { const A = bx(s * 0.485 - 0.075, s * 0.485 + 0.075, 0.26, 0.5, 0.06); p.shadedFill(A, FUR, FUR_D, lt, M(0.08), 0.3); p.poly(A, null, 5); p.poly(bx(s * 0.49 - 0.08, s * 0.49 + 0.08, 0.2, 0.3, 0.035), "#2c1c34", 5); }
  // the head: horns first (short broad flat plum-grey blocks that lie against its sides), the box, the woolly cap, the muzzle
  g.save(); if (o.tilt) { g.translate(X(0), Y(0.5)); g.rotate(o.tilt); g.translate(-X(0), -Y(0.5)); }
  for (const s of [-1, 1]) { const x = s * 0.4 - tx * 0.3, H = bx(x - 0.085, x + 0.085, 0.755 + 0.4 * py, 0.925 + 0.4 * py, 0.045); p.shadedFill(H, HORN, HORN_D, lt, M(0.1), 0.3); p.poly(H, null, 5); }
  const H = bx(-0.41, 0.41, 0.41, 0.97, 0.12); p.shadedFill(H, FUR, FUR_D, lt, M(0.42), 0.32); p.clip(H, () => { glow(p, X(-0.22), Y(0.78), M(0.3), "#e09a6a", 0.4); p.poly(bx(-0.5, 0.5, 0.36, 0.46, 0.01), rgba(FUR_D, 0.55), 0); }); p.inkRing(H, 6, -0.6, 0.35);
  { const cx = tx * 0.55, y0 = 0.885 + py * 0.4, q: P2[] = [[X(cx - 0.335), Y(y0)], [X(cx - 0.335), Y(1.02)], ...thru([X(cx - 0.32), Y(1.045)], [X(cx), Y(1.075)], [X(cx + 0.32), Y(1.045)], 12), [X(cx + 0.335), Y(1.02)], [X(cx + 0.335), Y(y0)]]; for (let i = 3; i > 0; i--) { const x1 = cx - 0.335 + 0.2233 * i, x0 = x1 - 0.2233; q.push(...thru([X(x1), Y(y0)], [X((x0 + x1) / 2), Y(y0 - 0.052)], [X(x0), Y(y0)], 8)); } p.shadedFill(q, WOOL, WOOL_D, lt, M(0.34), 0.3); p.clip(q, () => { g.lineCap = "round"; p.stroke(thru([X(cx - 0.24), Y(0.985)], [X(cx - 0.1), Y(1.025)], [X(cx + 0.06), Y(1.02)], 10), 15, rgba("#a86a62", 0.6)); }); p.poly(q, null, 5.4); }
  const mx = tx * 1.2, my = 0.535 + py, Z = bx(mx - 0.27, mx + 0.27, my - 0.095, my + 0.085, 0.07); p.shadedFill(Z, MUZ, "#a8684e", lt, M(0.26), 0.3); p.poly(Z, null, 5); p.stroke([[X(mx - 0.13), Y(my - 0.045)], [X(mx + 0.13), Y(my - 0.045)]], 7.5);
  const N = bx(mx * 1.05 - 0.125, mx * 1.05 + 0.125, my + 0.02, my + 0.128, 0.04); p.poly(N, "#3a2048", 5); p.ell(X(mx * 1.05 - 0.05), Y(my + 0.1), M(0.036), M(0.012), rgba(WHITE, 0.8), 0);
  for (const [s, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) { const ex = Math.max(-0.29, Math.min(0.29, s * 0.2 + tx * 0.9)), ey = 0.752 + py; local(p, X(ex), Y(ey), 0, () => eye(p, { wide: 1, happy: 0, look: o.look, wet: 0 }, lid, 0, "#7c4232", o.pupil), 1.55); const by = Math.min(0.85, ey + 0.09 + 0.002 * o.brow); p.stroke([[X(ex - 0.08), Y(by)], [X(ex + 0.08), Y(by)]], 15, INKC); }
  g.restore();
  // the bow tie: one flat square block and its knot
  p.poly(bx(-0.15 + tx * 0.3, 0.15 + tx * 0.3, 0.325, 0.425, 0.025), "#ff7a66", 5); p.poly(bx(-0.042 + tx * 0.3, 0.042 + tx * 0.3, 0.335, 0.415, 0.015), "#c4384a", 4.4);
  g.restore(); p.ol = ol;
};
export const bisPts = (o: Pose): P2[] => [[X(-0.68), Y(1.2 + o.hop)], [X(0.68), Y(-0.05)]];
