// OWNER: cast. THE HIPPO of "Bass" as one 2D drawing: a broad, boxy head, up to its eyes in the water, no expression at all. Its mouth is always shut (and under water); no body, no limbs are ever shown.
// Units: 100 = 1 m; the waterline = y 0, up is negative. The water of the lagoon hides everything below the line.
import { Pen, mul } from "../bridge/toon";
import { P2, thru, rgba, glow, cl01, rrect, WHITE } from "./ba_kit";
import { Hippo } from "./story";
const SK = "#9a8ce0", DK = "#51429c", SN = "#b9aef0";
/** half its width (m), the height of its brow over the water (m) */
export const HIPPO_W = 0.78, HIPPO_H = 0.62;
export const drawHippo = (p: Pen, o: Hippo, rim: string) => {
  const g = p.g, ol = p.ol, L = -2.3; p.ol = 4; g.lineJoin = "round"; g.lineCap = "round"; g.save(); g.translate(0, o.sink * 100 - 21);
  // the ears: small, square, set wide apart at the corners of the head
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * 55, -53); g.rotate(sd * (0.5 + 0.35 * o.ear)); const e = rrect(-9, -15, 9, 8, 6); p.shadedFill(e, SK, DK, L, 16, 0.35); p.poly(e, null, 3.6); p.poly(rrect(-4.6, -9.5, 4.6, 5, 3.6), "#6a4ab0", 0); g.restore(); }
  // the head: one wide square loaf
  const h: P2[] = [...thru([-70, 60], [-72, 6], [-63, -34], 12), ...thru([-63, -34], [-58, -52], [-38, -55], 10).slice(1), ...thru([-38, -55], [0, -59], [38, -55], 14).slice(1), ...thru([38, -55], [58, -52], [63, -34], 10).slice(1), ...thru([63, -34], [72, 6], [70, 60], 12).slice(1)];
  p.shadedFill(h, SK, DK, L, 72, 0.35); p.clip(h, () => { glow(p, -34, -52, 46, "#d8d0ff", 0.75); glow(p, 74, -10, 40, rim, 0.6); }); p.poly(h, null, 4.2);
  // two flat square brow ridges, the eyes half shut
  for (const sd of [-1, 1]) {
    const x = sd * 36, y = -31, r = 12.6, rd = rrect(x - 20, y - 19, x + 20, y + 10, 11); p.shadedFill(rd, mul(SK, [1.06, 1.05, 1.03]), DK, L, 24, 0.35); p.poly(rd, null, 3.6);
    const E: P2[] = Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * 6.2832; return [x + r * Math.cos(a), y - 3 + r * Math.sin(a)]; }), lid = cl01(o.lid), yl = y - 3 - r + 2 * r * lid;
    if (lid > 0.93) { p.stroke(thru([x - r, y], [x, y + 4], [x + r, y], 12), 4.4); continue; }
    p.poly(E, "#ffffff", 3.4); p.clip(E, () => { const px = x + o.look[0] * 5, py = y - 3 + o.look[1] * 5 + 1; p.dot(px, py, 7.2, "#2a1a20"); p.dot(px - 2.4, py - 2.6, 2.4, WHITE); p.poly([[x - 16, y - 24], [x + 16, y - 24], [x + 16, yl], [x - 16, yl]], "#8474cc", 0); });
    const hw = Math.sqrt(Math.max(0, r * r - (yl - y + 3) ** 2)); if (lid > 0.04) p.stroke([[x - hw, yl], [x + hw, yl]], 4.4); p.poly(E, null, 3.4);
  }
  // the snout: a second, still broader square block in front; two flat wide nostrils; one long flat line of a mouth (under water)
  const n: P2[] = [...thru([-78, 60], [-80, 20], [-72, -4], 12), ...thru([-72, -4], [-66, -16], [-44, -18], 10).slice(1), ...thru([-44, -18], [0, -21], [44, -18], 14).slice(1), ...thru([44, -18], [66, -16], [72, -4], 10).slice(1), ...thru([72, -4], [80, 20], [78, 60], 12).slice(1)];
  p.shadedFill(n, SN, mul(DK, [1.25, 1.25, 1.12]), L, 78, 0.35); p.clip(n, () => { glow(p, -36, -20, 44, "#eae4ff", 0.8); glow(p, 80, 8, 36, rim, 0.6); for (const sd of [-1, 1]) p.ell(sd * 58, 6, 9, 5, rgba("#ff8aa8", 0.35), 0); }); p.poly(n, null, 4.2);
  for (const sd of [-1, 1]) p.poly(rrect(sd * 30 - 8, -10.5, sd * 30 + 8, -4, 3.2), "#3a2a72", 0);
  p.stroke(thru([-52, 19], [0, 22], [52, 19], 14), 3.6);
  g.restore(); p.ol = ol;
};
