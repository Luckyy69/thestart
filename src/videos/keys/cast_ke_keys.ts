// OWNER: cast. THE KEYS: ONE flat gold key: a big square, house-shaped head with a square hole, a short wide blade with blocky teeth; behind it a square red leather tag with a white star. Drawn in head / card units
// from the ring (0, 0), hanging along +y; L = its whole length. RULES: always tilted (the caller turns it), one key only, a face only inside the brain.
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, rrect, thru, glow } from "./cast_ke_kit";
import { KE_PAL as P } from "./story";
/** the key's outline: u = L / 100, head y 4 .. 58 (half width 27), blade to y 100 */
const outline = (u: number): P2[] => ([[-14, 5], [14, 5], [28, 20], [28, 55], [10, 60], [10, 68], [21, 68], [21, 77], [10, 77], [10, 84], [21, 84], [21, 94], [10, 94], [8, 99], [-6, 99], [-9, 95], [-9, 60], [-28, 55], [-28, 20]] as P2[]).map(([x, y]): P2 => [x * u, y * u]);
export type KeyDraw = { L: number; /** 0..1 = the cute face */ face: number; tagA: number; glint: number; happy: number; look?: P2; lid?: number };
export const starP = (x: number, y: number, r: number, rot = 0): P2[] => Array.from({ length: 10 }, (_, i) => { const a = rot - Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.48 : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
export const drawKeys = (p: Pen, o: KeyDraw) => {
  const u = o.L / 100, w = Math.max(3.4, Math.min(6, 6.2 * u)), g = p.g; g.lineJoin = "round"; g.lineCap = "round";
  // the tag, fanned out behind the key
  local(p, 0, 0, o.tagA, () => { const q = rrect(-22 * u, 8 * u, 22 * u, 54 * u, 6 * u, 4); p.shadedFill(q, P.tag, P.tagDk, -2.2, 34 * u, 0.4); p.poly(rrect(-17.5 * u, 12.5 * u, 17.5 * u, 49.5 * u, 4 * u, 4), null, 0); g.save(); g.setLineDash([5 * u, 4 * u]); p.path(rrect(-17.5 * u, 12.5 * u, 17.5 * u, 49.5 * u, 4 * u, 4), true); g.lineWidth = 1.8 * u; g.strokeStyle = rgba("#ffb0a0", 0.9); g.stroke(); g.restore(); p.poly(starP(0, 32 * u, 13 * u), "#ffffff", 0); p.poly(q, null, w); });
  // the key
  const q = outline(u), sd = q.map(([x, y]): P2 => [x + 4 * u, y + 3 * u]); p.poly(sd, P.goldDk, w); p.shadedFill(q, P.gold, "#f09a1e", -2.2, 44 * u, 0.4);
  p.clip(q, () => { p.stroke([[-22 * u, 24 * u], [-11 * u, 11 * u], [8 * u, 11 * u]], 5 * u, P.goldHi); p.stroke([[-5 * u, 64 * u], [-5 * u, 92 * u]], 4 * u, rgba(P.goldHi, 0.9)); });
  if (o.face < 0.5) { const h = rrect(-10 * u, 24 * u, 10 * u, 43 * u, 3 * u, 3); p.poly(h, "#7a3a24", w * 0.8); p.stroke([[-7 * u, 41 * u], [8 * u, 41 * u]], 2.4 * u, rgba("#ffcf5a", 0.7)); }
  else { const lk = o.look ?? [0, 0], lid = o.lid ?? 0; for (const s of [-1, 1]) { const x = s * 11 * u, y = 30 * u; if (o.happy > 0.5) p.stroke(thru([x - 6 * u, y + 2 * u], [x, y - 5 * u], [x + 6 * u, y + 2 * u], 10), 3.4 * u); else if (lid > 0.6) p.stroke(thru([x - 6 * u, y], [x, y + 4 * u], [x + 6 * u, y], 10), 3.2 * u); else { p.ell(x, y, 7 * u, 8 * u, "#ffffff", w * 0.7); p.dot(x + lk[0] * 2.6 * u, y + lk[1] * 3 * u, 4.4 * u, P.pupil); p.dot(x + lk[0] * 2.6 * u - 1.6 * u, y + lk[1] * 3 * u - 1.8 * u, 1.7 * u, "#ffffff"); } glow(p, s * 19 * u, 42 * u, 7 * u, "#ff5a4a", 0.75); } p.stroke(thru([-7 * u, 42 * u], [0, 49 * u], [7 * u, 42 * u], 10), 3.4 * u); }
  p.poly(q, null, w);
  // the square ring
  local(p, 0, 2 * u, Math.PI / 4, () => { p.poly(rrect(-9 * u, -9 * u, 9 * u, 9 * u, 4 * u, 4), null, 8.5 * u + w * 0.6); g.save(); p.path(rrect(-9 * u, -9 * u, 9 * u, 9 * u, 4 * u, 4), true); g.lineWidth = 5 * u; g.strokeStyle = "#e8ecff"; g.stroke(); g.restore(); });
  // a soft glint runs over the head
  const k = Math.sin(Math.PI * Math.max(0, Math.min(1, o.glint * 3.2))); if (k > 0.05) { const x = 17 * u, y = 17 * u, r = 17 * u * k; glow(p, x, y, r * 1.5, "#fff6c8", 0.9 * k); const s: P2[] = []; for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, z = i % 2 ? r * 0.26 : r; s.push([x + Math.cos(a) * z, y + Math.sin(a) * z]); } p.poly(s, "#ffffff", 0); }
  void INK;
};
/** a tiny flat key (the pupils), centred, length L */
export const miniKey = (p: Pen, L: number) => { const u = L / 100; p.g.save(); p.g.translate(0, -52 * u); p.poly(outline(u), P.gold, 4.4); p.poly(rrect(-9 * u, 24 * u, 9 * u, 42 * u, 2 * u, 3), "#6a3020", 0); p.stroke([[-19 * u, 24 * u], [-10 * u, 13 * u], [4 * u, 13 * u]], 5 * u, P.goldHi); p.g.restore(); };
