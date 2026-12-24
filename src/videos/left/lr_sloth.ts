// OWNER: cast. THE SLOTH of "Left" as one 2D drawing: broad and boxy, half asleep, standing on its own wide stone block like a piece of furniture. Its arms are never shown (only the fur of its sides). In the end: a square gold crown.
// The foot centre of the block = the origin, y up is negative, 100 = the height of both (SLOTH_S metres).
import { Pen, mul } from "../bridge/toon";
import { P2, thru, rgba, glow, cl01, rrect, WHITE } from "./lr_kit";
import { Sloth } from "./story";
export const SLOTH_S = 0.72;
const FUR = "#a98f8a", FURD = "#6a5468", FACE = "#ffe6c4", MASK = "#7a5a5c";
export const drawSloth = (p: Pen, o: Sloth, rim: string) => {
  const g = p.g, ol = p.ol; p.ol = 3; g.lineJoin = "round"; g.lineCap = "round"; const L = -2.3;
  // its block: one wide slab with a turquoise inlay
  if (!o.blockless) { const c = rrect(-54, -23, 54, 0, 3.5); p.shadedFill(c, "#ffd694", "#c0785a", L, 60, 0.3); p.clip(c, () => { glow(p, -40, -23, 34, "#fff2c8", 0.8); glow(p, 52, -4, 30, rim, 0.4); }); p.poly(c, null, 2.8); p.poly(rrect(-40, -16, 40, -7, 2), "#2fc0b0", 2.2); }
  g.save(); g.translate(0, -22 - o.hop); g.scale(1 - 0.75 * o.sq, 1 + o.sq);
  // two flat wide feet
  for (const sd of [-1, 1]) p.poly(rrect(sd * 20 - 13, -7, sd * 20 + 13, 0.5, 4), FURD, 2.8);
  // the body: one square loaf of fur; its long side fur only as two soft seams
  const b: P2[] = [...thru([-39, -3], [-43, -22], [-37, -42], 8), ...thru([-37, -42], [0, -50], [37, -42], 10).slice(1), ...thru([37, -42], [43, -22], [39, -3], 8).slice(1), ...thru([39, -3], [0, 0], [-39, -3], 10).slice(1)];
  p.shadedFill(b, FUR, FURD, L, 50, 0.35); p.clip(b, () => { glow(p, -24, -34, 30, "#e8cfae", 0.55); glow(p, 44, -14, 26, rim, 0.55); for (const sd of [-1, 1]) p.stroke(thru([sd * 31, -40], [sd * 34, -22], [sd * 31, -4], 10), 2.6, rgba("#4a3650", 0.55)); }); p.poly(b, null, 3.2);
  // THE HEAD: as wide as the body, a pale wide mask, a dark soft patch round each eye
  g.save(); g.translate(0, -36); g.rotate(o.tilt);
  const h: P2[] = [...thru([-34, -2], [-41, -20], [-33, -38], 10), ...thru([-33, -38], [0, -48], [33, -38], 14).slice(1), ...thru([33, -38], [41, -20], [34, -2], 10).slice(1), ...thru([34, -2], [0, 7], [-34, -2], 14).slice(1)];
  p.shadedFill(h, FUR, FURD, L, 44, 0.35); p.clip(h, () => { glow(p, -20, -38, 26, "#f0d8b4", 0.7); glow(p, 40, -14, 22, rim, 0.6); });
  const f: P2[] = [...thru([-28, -4], [-34, -17], [-26, -29], 10), ...thru([-26, -29], [0, -36], [26, -29], 14).slice(1), ...thru([26, -29], [34, -17], [28, -4], 10).slice(1), ...thru([28, -4], [0, 4], [-28, -4], 14).slice(1)];
  p.poly(f, FACE, 2.2); p.clip(f, () => { glow(p, -14, -28, 26, "#fffbe8", 0.7); for (const sd of [-1, 1]) { g.save(); g.translate(sd * 17.5, -15); g.rotate(sd * 0.3); p.ell(sd * 2, 0, 13.5, 8.6, MASK, 0); g.restore(); } });
  p.poly(h, null, 3.2);
  // short square bangs, parted in the middle
  for (const sd of [-1, 1]) { const q: P2[] = [...thru([0, -45], [sd * 14, -46], [sd * 24, -42], 8), ...thru([sd * 24, -42], [sd * 24, -36], [sd * 20, -31.5], 6).slice(1), ...thru([sd * 20, -31.5], [sd * 9, -31], [0, -37.5], 8).slice(1)]; p.poly(q, mul(FUR, [0.84, 0.8, 0.84]), 2.6); }
  // the eyes: half shut, very patient
  for (const sd of [-1, 1]) { const x = sd * 14.5, y = -16.5, r = 7.6, E: P2[] = Array.from({ length: 32 }, (_, i) => { const a = (i / 32) * 6.2832; return [x + r * Math.cos(a), y + r * Math.sin(a)]; }), lid = cl01(o.lid);
    if (lid > 0.93) { p.stroke(thru([x - r, y + 1.4], [x, y + 4.4], [x + r, y + 1.4], 12), 3); continue; }
    p.poly(E, "#ffffff", 2.6); p.clip(E, () => { const px = x + o.look[0] * 3, py = y + o.look[1] * 3 + 0.6; p.dot(px, py, 4.5, "#2a1a20"); p.dot(px - 1.5, py - 1.7, 1.5, WHITE); const yl = y - r + 2 * r * lid; p.poly([[x - 12, y - 12], [x + 12, y - 12], [x + 12, yl], [x - 12, yl]], "#c9a08c", 0); }); const yl = y - r + 2 * r * lid, hw = Math.sqrt(Math.max(0, r * r - (yl - y) ** 2)); if (lid > 0.04) p.stroke([[x - hw, yl], [x + hw, yl]], 3); p.poly(E, null, 2.6); }
  // a broad flat nose, one long flat line of a mouth
  p.shadedFill(rrect(-6.6, -13.4, 6.6, -5.8, 3.2), "#4a2e44", "#2a1830", L, 8, 0.3); p.ell(-2.6, -11.6, 1.8, 1, rgba(WHITE, 0.8), 0);
  p.stroke(thru([-15, -2.6], [0, 0.2], [15, -2.6], 14), 2.8); for (const sd of [-1, 1]) p.ell(sd * 24, -4.6, 3.8, 2.4, rgba("#ff8a8a", 0.5), 0);
  if (o.crown) { const q: P2[] = [[-25, -39], [-28, -58], [-15.5, -50.5], [-9.5, -61], [0, -51.5], [9.5, -61], [15.5, -50.5], [28, -58], [25, -39]]; const cq: P2[] = [[-25, -39], [-27, -60], [-15, -60], [-15, -52], [-6.5, -52], [-6.5, -62], [6.5, -62], [6.5, -52], [15, -52], [15, -60], [27, -60], [25, -39], [0, -42]]; void q; p.shadedFill(cq, "#ffd23a", "#d8861a", L, 30, 0.3); p.clip(cq, () => { glow(p, -16, -58, 20, "#fff8c0", 0.9); }); p.poly(cq, null, 3.2); p.poly(rrect(-4.4, -50, 4.4, -43.4, 1.5), "#ff3d6a", 2.4); for (const sd of [-1, 1]) p.poly(rrect(sd * 17 - 3.4, -48.6, sd * 17 + 3.4, -43, 1.3), "#2fd0c0", 2.4); }
  g.restore(); g.restore(); p.ol = ol;
};
