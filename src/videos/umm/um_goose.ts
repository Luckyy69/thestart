// OWNER: cast. THE GOOSE: the strictest teacher in the village, one broad boxy white bird on the front wall: low, square, short thick neck, a flat broad beak that never opens, square glasses, folded wings, broad flat feet.
// A window card like the people (um_kit windowed), posed by story gooseAt. SAFETY: she stands alone on the wall: nobody's legs near her, she touches nobody.
import { Pen, INK } from "../bridge/toon";
import { Place } from "../bridge/cast";
import { P2, rgba, glow, local, thru, rrect, WHITE, UM, windowed, fkey, bbOf } from "./um_kit";
import { CamB, Card } from "./um_cam";
import { GOOSE, V3, gooseAt, GooseS, shadeOf, quakeAt } from "./story";
import { dimmed } from "./um_body";
export const GOOSE_IN = [2, 8, 18, 20];
const M = (m: number) => m * UM, U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM], clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
/** a soft square: half sizes a, b, exponent n */
const sq = (cx: number, cy: number, a: number, b: number, n = 4, k = 64): P2[] => Array.from({ length: k }, (_, i) => { const t = (i / k) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); return [cx + a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), cy + b * Math.sign(s) * Math.pow(Math.abs(s), 2 / n)]; });
const draw = (p: Pen, s: GooseS, lt: number, dim: number) => {
  const g = p.g, o = U(0, 0), W0 = "#fffaf0", W1 = "#b4bce8", OR = "#ff9a2a", ORD = "#d8601e", tx = s.turn; p.ol = 5; g.save(); g.translate(o[0], o[1] - M(s.hop)); g.lineJoin = "round"; g.lineCap = "round";
  // the feet stay on the wall; one of them stamps
  for (const sd of [-1, 1]) { const up = sd > 0 ? s.foot : 0, x = sd * 0.165 + (sd > 0 ? 0.05 * Math.min(1, s.foot * 8) : 0); local(p, M(x), -M(up), -sd * up * 0.5, () => { const F: P2[] = rrect(-M(0.115), -M(0.062), M(0.115), 0, M(0.024)); p.shadedFill(F, OR, ORD, lt, M(0.12), 0.3); p.poly(F, null, 5); for (const q of [-0.04, 0.04]) p.stroke([[M(q), -M(0.004)], [M(q), -M(0.026)]], 4.5); }); }
  g.rotate(s.lean); g.scale(1 - 0.7 * s.sq, 1 + s.sq);
  // the body: one broad white box
  const by = -M(0.29), B = sq(0, by, M(0.33), M(0.245), 4.6); p.shadedFill(B, W0, W1, lt, M(0.34), 0.35); p.clip(B, () => { glow(p, Math.cos(lt) * M(0.2), by - M(0.1), M(0.3), "#fff0c8", 0.5); p.ell(0, by + M(0.27), M(0.34), M(0.09), rgba("#7a84c8", 0.35), 0); }); p.poly(B, null, 5.6);
  // the folded wings: broad flat plates at both sides
  for (const sd of [-1, 1]) { const x = sd * M(0.27) + tx * M(0.015), Q = sq(x, by + M(0.015), M(0.1), M(0.165), 4); p.shadedFill(Q, "#dfe4ff", "#8a94d4", lt, M(0.12), 0.35); p.poly(Q, null, 5); p.clip(Q, () => { for (const y of [0.05, 0.11]) p.stroke(thru([x - M(0.12), by + M(y)], [x, by + M(y + 0.025)], [x + M(0.12), by + M(y)], 8), 4.5, rgba("#5a64a8", 0.8)); }); }
  // the neck: short and thick; a teal collar band
  const nk = s.neck, hx = M(0.03 * tx), hy = -M(0.77 + nk) + M(0.02 * s.pitch), N: P2[] = [[-M(0.15), -M(0.44)], [-M(0.145) + hx, hy + M(0.1)], [M(0.145) + hx, hy + M(0.1)], [M(0.15), -M(0.44)]]; p.shadedFill(N, W0, W1, lt, M(0.16), 0.3); p.poly(N, null, 5); p.clip(N, () => p.ell(hx, hy + M(0.2), M(0.2), M(0.055), rgba("#5a64b8", 0.45), 0)); p.poly(rrect(-M(0.17), -M(0.515), M(0.17), -M(0.45), M(0.02)), "#12a090", 5);
  // the head: a square with soft corners
  local(p, hx, hy, s.tilt, () => {
    const a = M(0.245), b = M(0.2), H = sq(0, 0, a, b, 4.4); p.shadedFill(H, W0, W1, lt, a, 0.35); p.clip(H, () => glow(p, Math.cos(lt) * a * 0.5, -b * 0.5, a * 0.9, "#fff4d8", 0.6)); p.inkRing(H, 6, 6, 0.3);
    const px = tx * M(0.055), py = s.pitch * M(0.07);
    // eyes, lids, brows
    for (const sd of [-1, 1]) { const x = sd * M(0.112) + px, y = -M(0.045) + py, r = M(0.062); const E = sq(x, y, r, r * 1.02, 3); p.poly(E, WHITE, 0); p.clip(E, () => { const q = r * 0.42, ex = x + s.look[0] * (r - q) * 0.95, ey = y + s.look[1] * (r - q) * 0.95; p.dot(ex, ey, q, "#2a1a4a"); p.dot(ex - q * 0.35, ey - q * 0.38, q * 0.34, WHITE); if (s.lid > 0.03) { const yl = y - r * 1.05 + 2.1 * r * Math.min(1, s.lid); p.poly([[x - r * 1.3, y - r * 1.4], [x + r * 1.3, y - r * 1.4], [x + r * 1.3, yl], [x - r * 1.3, yl]], "#c4cbf0", 0); p.stroke([[x - r * 1.3, yl], [x + r * 1.3, yl]], 7); } });
      const G = rrect(x - r * 1.36, y - r * 1.28, x + r * 1.36, y + r * 1.3, r * 0.34); p.path(G, true); g.lineWidth = 17; g.strokeStyle = INK; g.stroke(); p.path(G, true); g.lineWidth = 9; g.strokeStyle = "#e8325e"; g.stroke();
      const bv = s.brow, yb = y - r * 1.62 - Math.max(0, bv) * 1.1, inn = bv < 0 ? -bv * 1.5 : 0; p.stroke([[x - sd * r * 0.95, yb + inn], [x + sd * r * 0.95, yb - inn * 0.4]], 15); }
    p.stroke([[-M(0.034) + px, -M(0.05) + py], [M(0.034) + px, -M(0.05) + py]], 17); p.stroke([[-M(0.03) + px, -M(0.05) + py], [M(0.03) + px, -M(0.05) + py]], 9, "#e8325e");
    // the beak: flat, broad, shut
    const bx = px * 1.5, yb = M(0.098) + py * 1.35, K: P2[] = rrect(bx - M(0.135), yb - M(0.047), bx + M(0.135), yb + M(0.047), M(0.036)); p.shadedFill(K, OR, ORD, lt, M(0.13), 0.3); p.clip(K, () => p.ell(bx - M(0.05), yb - M(0.028), M(0.06), M(0.01), rgba("#fff0b0", 0.9), 0)); p.poly(K, null, 5.4); p.stroke(thru([bx - M(0.128), yb + M(0.006)], [bx, yb + M(0.013)], [bx + M(0.128), yb + M(0.006)], 10), 5);
  });
  g.restore(); dimmed(p, { dim });
};
/** her card for shot id, frame f */
export const gooseCard = (out: Place[], B: CamB, C: V3, id: number, f: number, lt: number) => {
  const q = gooseAt(f), O: V3 = [GOOSE[0], GOOSE[1] + quakeAt(f) * 0.6, GOOSE[2]], K: Card = { O, S: 0.98, yaw: Math.atan2(C[0] - O[0], C[2] - O[2]), roll: 0 }, dim = shadeOf("v1", f), s: GooseS = { ...q, look: [clamp(q.look[0], -1, 1), clamp(q.look[1], -1, 1)] };
  windowed(out, B, `goose|${id}|${dim}|${lt}|${fkey(s)}`, K, bbOf([U(-0.42, -0.02), U(0.42, 1.12 + q.hop)], 6), (p) => draw(p, s, lt, dim), { cap: 2048 });
};
