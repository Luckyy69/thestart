// OWNER: cast. THE BRAIN CELLS: broad square blocks with one face each, a crown of three flat blocks, eyes with roller shutters, a square picture on the chest. WAFFLE-CELL is the golden one. Everything in metres about the base (x right, y up).
import { Pen, mul } from "../bridge/toon";
import { P2, UM, rgba, rrect, thru, glow, WHITE, cl01 } from "./wf_kit";
import { Pose, Who } from "./story";
import { mouth } from "./wf_head";
const INKC = "#1c1433", X = (x: number) => 300 + x * UM, Y = (y: number) => 975 - y * UM, M = (m: number) => m * UM;
const bx = (x0: number, x1: number, y0: number, y1: number, r: number, n = 7): P2[] => rrect(X(x0), Y(y1), X(x1), Y(y0), M(r), n);
const COL: Record<string, [string, string, string]> = { wc: ["#ffbe2e", "#e07a1a", "#ffe07a"], c1: ["#8a6af0", "#4a30a8", "#b8a2ff"], c2: ["#ff7a8a", "#b8345a", "#ffb0b4"], c3: ["#4ab0ff", "#2060b8", "#9ad8ff"], c4: ["#7ad86a", "#2f8a4a", "#bcf09a"] };
export const CELL_H = 0.36, CELL_R = 0.27;
/** the picture on the chest: waffle, house, boat, sun, cloud */
const badge = (p: Pen, w: Who, s: number) => { const g = p.g, sq = (x: number, y: number, a: number, b: number, c: string, l = 0) => p.poly(rrect(x, y, x + a, y + b, Math.min(a, b) * 0.12), c, l); p.poly(rrect(-s, -s, s, s, s * 0.2), w === "wc" ? "#fff2c8" : "#fff6e6", 4.6); g.save();
  if (w === "wc") { const q = s * 0.76; sq(-q, -q, 2 * q, 2 * q, "#f09a1c", 3.6); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) sq(-q + q * 0.2 + i * q * 0.9, -q + q * 0.2 + j * q * 0.9, q * 0.7, q * 0.7, "#a8500e"); }
  if (w === "c1") { sq(-s * 0.5, -s * 0.1, s, s * 0.75, "#ff7a66", 3); p.poly([[-s * 0.72, -s * 0.06], [0, -s * 0.72], [s * 0.72, -s * 0.06]], "#5a2378", 3); }
  if (w === "c2") { p.poly([[-s * 0.72, s * 0.15], [s * 0.72, s * 0.15], [s * 0.45, s * 0.62], [-s * 0.45, s * 0.62]], "#2f6af0", 3); p.poly([[-s * 0.45, s * 0.02], [s * 0.3, s * 0.02], [s * 0.3, -s * 0.66]], "#ffd23c", 3); }
  if (w === "c3") { sq(-s * 0.68, s * 0.05, s * 1.36, s * 0.5, "#8ac0ff", 3); sq(-s * 0.34, -s * 0.38, s * 0.76, s * 0.7, "#8ac0ff"); }
  if (w === "c4") { p.ell(0, 0, s * 0.5, s * 0.5, "#ffb02e", 3); } g.restore(); };
/** one eye: a rounded square window, a round pupil, a roller shutter that comes down from the top (three slats) */
const eyeSq = (p: Pen, x: number, y: number, r: number, ry: number, o: Pose, lid: number, c: [string, string, string]) => { const g = p.g, k = 1 + 0.14 * o.eyeK, a = r * k, b = ry * k, E = rrect(x - a, y - b, x + a, y + b, Math.min(a, b) * 0.42); if (o.happy > 0.5) { p.g.lineCap = "round"; p.stroke(thru([x - a * 0.8, y + b * 0.3], [x, y - b * 0.55], [x + a * 0.8, y + b * 0.3], 12), 8); return; }
  p.poly(E, WHITE, 5); p.clip(E, () => { const pr = Math.min(a, b) * 0.52 * o.pupil, px = x + o.look[0] * (a - pr) * 0.86, py = y + o.look[1] * (b - pr) * 0.86; p.dot(px, py, pr, "#2a1a20"); p.dot(px - pr * 0.34, py - pr * 0.38, pr * 0.36, WHITE);
    const L = cl01(lid), yl = y - b + 2 * b * L; if (L > 0.03) { p.poly([[x - a - 9, y - b - 9], [x + a + 9, y - b - 9], [x + a + 9, yl], [x - a - 9, yl]], mul(c[0], [0.86, 0.8, 0.86]), 0); for (let i = 1; i < 4; i++) { const yy = yl - i * b * 0.5; if (yy > y - b) p.stroke([[x - a, yy], [x + a, yy]], 3.4, rgba(c[1], 0.9)); } p.stroke([[x - a - 5, yl], [x + a + 5, yl]], 7); } }); p.poly(E, null, 5); g.lineCap = "round"; };
export const drawCell = (p: Pen, w: Who, o: Pose, lt: number, lit: number) => {
  const g = p.g, ol = p.ol, c0 = COL[w], k = Math.min(1, lit), c: [string, string, string] = w === "wc" ? [k > 0.5 ? c0[0] : mul(c0[0], [0.78 + 0.44 * k, 0.76 + 0.48 * k, 0.9 + 0.2 * k]), mul(c0[1], [0.8 + 0.2 * k, 0.8 + 0.2 * k, 1]), c0[2]] : c0; p.ol = 5; g.save(); g.translate(300, 975 - M(o.hop)); g.rotate(o.lean + o.tilt * 0.6); g.translate(-300, -975);
  const v = 1 + o.sq, h = 1 - 0.62 * o.sq, W = 0.255 * h, y0 = 0.045, H = 0.545 * v, top = y0 + H, yy = (u: number) => y0 + u * H, tx = 0.03 * o.turn;
  for (const s of [-1, 1]) p.poly(bx(s * W * 0.5 - 0.085, s * W * 0.5 + 0.085, 0, 0.075, 0.025), "#3a2050", 5);
  // the crown of three flat blocks, the short arms
  for (const s of [-1, 0, 1]) { const q = bx(s * W * 0.64 - 0.066 * h, s * W * 0.64 + 0.066 * h, top - 0.05, top + 0.062 * Math.max(0.55, v), 0.022); p.shadedFill(q, c[2], c[0], lt, M(0.07), 0.3); p.poly(q, null, 5); }
  if (!o.press) for (const s of [-1, 1]) { const u = 0.02 * Math.max(0, o.hop > 0.05 ? 1 : 0), q = bx(s * (W + 0.018) - 0.042, s * (W + 0.018) + 0.042, yy(0.3) + u, yy(0.52) + u, 0.03); p.shadedFill(q, c[0], c[1], lt, M(0.06), 0.3); p.poly(q, null, 5); }
  const B = bx(-W, W, y0, top, 0.075); p.shadedFill(B, c[0], c[1], lt, M(0.27), 0.3); p.clip(B, () => { glow(p, X(-0.12), Y(yy(0.82)), M(0.26), c[2], 0.75); if (w === "wc" && lit > 0.05) glow(p, X(0), Y(yy(0.5)), M(0.42), "#fffbe0", Math.min(0.8, 0.62 * lit)); }); p.poly(B, null, 5.6);
  const ey = yy(0.66), er = 0.068, ery = 0.076 * (0.42 + 0.58 * v), ex = 0.106 * (0.5 + 0.5 * h); eyeSq(p, X(-ex + tx), Y(ey), M(er), M(ery), o, o.lidL, c); eyeSq(p, X(ex + tx), Y(ey), M(er), M(ery), o, o.lidR, c);
  for (const s of [-1, 1]) { const by = ey + ery * (1 + 0.14 * o.eyeK) + 0.026 + 0.0016 * o.brow, d = -0.0012 * o.worry; g.lineCap = "round"; if (v > 0.62) p.stroke([[X(s * ex - 0.045 + tx), Y(by + (s > 0 ? -d : d))], [X(s * ex + 0.045 + tx), Y(by + (s > 0 ? d : -d))]], 9, INKC); }
  g.save(); g.translate(X(tx), Y(yy(0.425))); g.scale(0.82, 0.82 * Math.max(0.6, v)); mouth(p, o.mouth, o.mk); g.restore();
  if (o.blush > 0.2) for (const s of [-1, 1]) glow(p, X(s * 0.185 * h + tx), Y(yy(0.46)), M(0.055), "#ff5a5a", 0.35);
  g.save(); g.translate(X(0), Y(yy(0.185))); g.scale(1, Math.max(0.5, v)); badge(p, w, M(0.072)); g.restore(); g.restore(); p.ol = ol;
};
export const cellPts = (o: Pose): P2[] => [[X(-0.5), Y(0.8 + o.hop + 0.5 * Math.max(0, o.sq))], [X(0.5), Y(-0.05)]];
