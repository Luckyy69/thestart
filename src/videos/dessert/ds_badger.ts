// OWNER: cast. THE WAITER: a broad, boxy, deadpan badger: a wide square head with two dark bands over the eyes, a dark waistcoat, one flat bow tie. He holds nothing, he says nothing, he blinks once.
// Drawing space: the foot at (0, 0), 100 units = one metre, y down.
import { Pen, mul } from "../bridge/toon";
import { P2, rgba, thru, rrect, glow, cl01, WHITE, local } from "./ds_kit";
import { Badger } from "./story";
const eye = (p: Pen, x: number, y: number, r: number, lid: number, look: P2, sd: number) => {
  const E = rrect(x - r, y - r * 0.92, x + r, y + r * 0.92, r * 0.62); if (lid > 0.93) { p.stroke(thru([x - r, y + 0.4], [x, y + r * 0.42], [x + r, y + 0.4], 12), 2.0, "#f4f0ff"); return; }
  p.poly(E, "#ffffff", 1.3); p.clip(E, () => { const px = x + look[0] * r * 0.42, py = y + look[1] * r * 0.45 + r * 0.06; p.dot(px, py, r * 0.55, "#241736"); p.dot(px - r * 0.18, py - r * 0.2, r * 0.18, WHITE); const yl = y - r * 0.92 + 1.84 * r * cl01(lid); p.poly([[x - 2 * r, y - 2 * r], [x + 2 * r, y - 2 * r], [x + 2 * r, yl + 0.4 * sd * 0], [x - 2 * r, yl]], "#5a5480", 0); p.stroke([[x - 2 * r, yl], [x + 2 * r, yl]], 1.7); }); p.poly(E, null, 1.3);
};
export const drawBadger = (p: Pen, o: Badger, rim: string) => {
  const g = p.g, ol = p.ol; p.ol = 1.4; g.lineJoin = "round"; g.lineCap = "round"; const L = -2.3, f = "#8a90b4", d = "#565a84", k = "#2e2a52", w = "#fbf6ff";
  g.save(); g.scale(1 - 0.75 * o.sq, 1 + o.sq);
  // the body: one broad block, sleeves close to the sides
  const B: P2[] = [[-29, 0], [-29.5, -78], ...thru([-29.5, -78], [-27, -98], [-10, -101], 10), [10, -101], ...thru([10, -101], [27, -98], [29.5, -78], 10), [29, 0]]; p.shadedFill(B, f, d, L, 30, 0.35); p.poly(B, null, 1.5);
  const V: P2[] = [[-21, 0], [-21, -92], ...thru([-21, -92], [0, -84], [21, -92], 10), [21, 0]]; p.shadedFill(V, "#4a2a86", "#26144e", L, 24, 0.3); p.poly(V, null, 1.5); const S: P2[] = [[-10.5, -100], [10.5, -100], [0, -66]]; p.poly(S, "#fffaf0", 1.4); p.poly([[-21, -60], [21, -60], [21, -57.4], [-21, -57.4]], rgba("#ffc23a", 0.95), 0); p.poly(rrect(9, -80, 16.5, -72, 1.2), "#ffc23a", 1.2);   // (one folded square in the pocket)
  for (const sd of [-1, 1]) { const A = rrect(sd * 28 - 7.5, -92, sd * 28 + 7.5, -58, 7); p.shadedFill(A, f, d, L, 12, 0.35); p.poly(A, null, 1.5); const C = rrect(sd * 28 - 7.5, -63, sd * 28 + 7.5, -56.5, 2); p.poly(C, "#fffaf0", 1.4); const m = rrect(sd * 28 - 7.8, -57.5, sd * 28 + 7.8, -45, 6); p.shadedFill(m, k, "#17132e", L, 9, 0.3); p.poly(m, null, 1.4); }
  local(p, 0, -99, o.tilt, () => {
    p.poly(rrect(-13, -4.5, 13, 4.5, 1.6), "#ff4f7a", 1.5); p.poly(rrect(-3.4, -4, 3.4, 4, 1.2), "#c01a50", 1.3);
    for (const sd of [-1, 1]) { const q = rrect(sd * 22 - 6.5, -52, sd * 22 + 6.5, -38, 5); p.shadedFill(q, k, "#17132e", L, 8, 0.3); p.poly(q, null, 1.5); p.poly(rrect(sd * 22 - 3.2, -48.5, sd * 22 + 3.2, -40, 2.4), w, 0); }
    const H: P2[] = [[-28, -14], ...thru([-28, -14], [-28.5, -34], [-21, -45], 8), ...thru([-17, -47.5], [0, -50], [17, -47.5], 12), ...thru([21, -45], [28.5, -34], [28, -14], 8), ...thru([27, -9], [22, -2.5], [12, -1.5], 6), [-12, -1.5], ...thru([-12, -1.5], [-22, -2.5], [-27, -9], 6)];
    p.shadedFill(H, w, "#c0bce0", L, 28, 0.3); p.clip(H, () => { for (const sd of [-1, 1]) { const Q: P2[] = [[sd * 6.4, -52], [sd * 21, -52], ...thru([sd * 24, -40], [sd * 24, -22], [sd * 15.5, -12.5], 10), ...thru([sd * 15.5, -12.5], [sd * 8.4, -20], [sd * 6.4, -34], 10)]; p.shadedFill(Q, k, "#17132e", L, 14, 0.3); } glow(p, -14, -44, 16, "#ffffff", 0.35); glow(p, 27, -16, 14, rim, 0.5); }); p.poly(H, null, 1.7);
    for (const sd of [-1, 1]) eye(p, sd * 14, -28.5, 5.6, o.lid, o.look, sd); for (const sd of [-1, 1]) p.stroke([[sd * 18.6, -38 - o.brow], [sd * 10, -36.6 - o.brow]], 2.2, "#f4f0ff");
    const n = rrect(-6.2, -21, 6.2, -12.5, 3.6); p.shadedFill(n, "#4a3a66", "#1a1230", L, 7, 0.35); p.poly(n, null, 1.4); p.ell(-2, -18.6, 2.2, 1.1, rgba(WHITE, 0.65), 0); p.stroke([[-6.5, -7.6], [6.5, -7.6]], 1.9);
  });
  g.restore(); void mul; p.ol = ol;
};
