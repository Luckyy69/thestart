// OWNER: agent c (cast). THE HEN of "Egg": one fat round cream hen (0.74 m), drawn on one window card, the same ink + eye style as BEAN and PAL. She stands on a solid thing (bale / rock /
// desk) and turns on the spot: every feature (eyes, beak, bib, wings) slides round her body with `turn`.
// RULES: closed beak; short flat feet (no tube legs); one three-scallop crest; no paired wattles; wings + tail = slim layered FEATHERS (never balls), never across a face; puffed = her feather rim stands out.
import { Pen, INK, mul } from "../bridge/toon";
import { EG_PAL as P, cycSin } from "./story";
import { P2, UM, HEAD_K, local, thru, rgba, glow, cl01, lerp, WHITE, SH_CLOTH } from "./cast_eg_kit";
import { eye } from "./cast_eg_head";
import { Act } from "./cast_eg_act";

export type HenS = { o: Act; f: number; lt: number; br: number };
const M = (m: number) => m * UM;
/** metres about her feet (x right, y up) -> card units */
const U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
/** her face centre above her feet (m) */
export const HEN_FACE = 0.5;
const CY = 0.35, B = 0.3, half = (y: number) => lerp(0.238, 0.158, cl01((y - 0.24) / 0.3) ** 1.1);
/** THE NECK: her upper body bends + tilts as one soft form (feet and belly stay put): metres -> card units */
export const henUp = (s: HenS, x: number, y: number): P2 => { const k = cl01((y - 0.24) / 0.26), w = k * k * (3 - 2 * k), a = 0.8 * s.o.tilt * w, dy = y - 0.4; return U(x * Math.cos(a) + dy * Math.sin(a) + 0.3 * s.o.bend * w, 0.4 + dy * Math.cos(a) - x * Math.sin(a)); };
const outline = (s: HenS, e = 0): P2[] => {
  const pts: P2[] = [], pf = s.o.puffed;
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2, y = CY + (B + e) * Math.sin(a), sc = 1 + pf * 0.075 * Math.abs(Math.sin(i * 0.52)) * (Math.sin(a) < 0.75 ? 1 : 0.3), u = (y - 0.475) / 0.055, ch = 0.042 * s.o.cheek * Math.exp(-u * u) * Math.sign(Math.cos(a));
    pts.push(henUp(s, (half(y) + e) * Math.cos(a) * sc + ch + 0.02 * s.o.turn * cl01((y - 0.3) / 0.3), y));
  }
  return pts;
};
/** ONE FEATHER from its root (card units): a slim leaf with a soft point and a quill line; an = its direction (0 = up, + = clockwise) */
const feather = (p: Pen, x: number, y: number, L: number, w: number, an: number, col: string, dk: string) => local(p, x, y, an, () => {
  const side = (d: number): P2[] => thru([d * w * 0.3, 0], [d * w * 1.02, -L * 0.52], [d * w * 0.3, -L * 0.95], 10), q: P2[] = [...side(-1), [0, -L], ...side(1).reverse()];
  p.gradFill(q, col, dk, -2.3, 0.3); p.poly(q, null, 5); p.stroke(thru([0, -L * 0.2], [w * 0.06, -L * 0.5], [0, -L * 0.8], 8), 3.4, rgba(INK, 0.45));
});
export const henState = (o: Act, f: number, lt: number): HenS => ({ o, f, lt, br: 0.004 * cycSin(f, 1, 0.7) });
/** the whole-body affine about her feet */
const foot = (s: HenS): P2 => U(0, s.o.hop);
export const henT = (s: HenS, q: P2): P2 => { const o = foot(s), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy, c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
export const henPts = (s: HenS): P2[] => [U(-0.36, -0.03), U(0.36, 0.86), U(-0.36, 0.86), U(0.36, -0.03)].map((q) => henT(s, q));
export const drawHen = (p: Pen, s: HenS, rimC = "#ffd89a") => {
  const o = s.o, g = p.g, T = o.turn, fo = foot(s), olS = p.ol; p.ol = 5;
  g.save(); g.translate(fo[0], fo[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  // the tail: a fan of slim layered feathers behind her, swinging over as she turns (hidden while she faces us)
  const ts = Math.max(-1, Math.min(1, -2.6 * T)), at = Math.abs(ts), sg = ts < 0 ? -1 : 1, tr = U(0.115 * ts, 0.3);
  if (at > 0.12) for (const [d, L, i] of [[96, 0.155, 0], [22, 0.215, 1], [74, 0.185, 0], [46, 0.21, 1]] as [number, number, number][]) feather(p, tr[0], tr[1], M(L) * (0.55 + 0.45 * at), M(0.04), sg * (d * (Math.PI / 180)) * (0.4 + 0.6 * at) + 0.5 * o.hl - sg * 0.12 * o.hy, i ? P.henWing : "#ffc98a", P.henDk);
  // the flat round feet
  for (const sd of [-1, 1]) { const q = U(sd * 0.085 + 0.02 * T, 0.022); for (const d of [-0.034, 0, 0.034]) p.ell(q[0] + M(d), q[1] + M(0.004 * Math.abs(d) * 20), M(0.026), M(0.024), P.foot, 4.5); p.ell(q[0], q[1] - M(0.012), M(0.046), M(0.026), P.foot, 0); }
  // the comb: ONE soft crest with three scallops (never loose balls), swinging late
  { const q: P2[] = [], lit: P2[] = []; const pt = (x: number, y: number): P2 => { const h = Math.max(0, y); return henUp(s, x + 0.03 * T + o.hl * h * 1.7, CY + B - 0.016 + y * (1 + 0.25 * o.hy)); };
    for (let i = 0; i <= 60; i++) { const a = Math.PI * (1 - i / 60), r = (0.054 + 0.03 * Math.pow(Math.abs(Math.sin(3 * a)), 0.7)) * (0.86 + 0.3 * Math.sin(a)); q.push(pt(Math.cos(a) * r * 1.12, Math.sin(a) * r)); if (i > 24 && i < 34) lit.push(pt(Math.cos(a) * r * 0.86 - 0.01, Math.sin(a) * r * 0.8)); }
    q.push(pt(0.05, -0.03), pt(-0.05, -0.03)); p.gradFill(q, P.comb, "#c81f3c", s.lt, 0.3); p.poly(q, null, 5.5); p.stroke(lit, 7, rgba(WHITE, 0.65)); }
  const pts = outline(s); p.shadedFill(pts, P.hen, mul(P.hen, SH_CLOTH), s.lt, M(0.24), 0.32);
  p.clip(pts, () => {
    // the warm belly + three rows of round breast feathers sliding with the turn
    const q = U(0.09 * T, 0.13); glow(p, q[0], q[1], M(0.26), "#ffb48a", 0.5);
    for (let r = 0; r < 3; r++) for (let i = -2; i <= 2; i++) { const a = U(0.1 * T + (i + (r % 2) * 0.5) * 0.07, 0.3 - r * 0.062); p.stroke(thru([a[0] - M(0.025), a[1]], [a[0], a[1] + M(0.022)], [a[0] + M(0.025), a[1]], 8), 4, rgba("#d99a86", 0.8)); }
  });
  // a warm key rim + the place's back light on the far edge
  p.clip(pts, () => { for (const [d, al, c] of [[-8, 0.55, "#fffaf0"], [8, 0.75, rimC]] as [number, number, string][]) { const dx = Math.cos(s.lt) * d, dy = Math.sin(s.lt) * d * 0.7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(c, al); g.fill("evenodd"); } });
  p.inkRing(pts, 6, 6, 0.4);
  // the wings: ONE folded wing per side (a broad shoulder sweeping to a single soft tip at the back, a scalloped lower edge), rows of small feathers inside; they lift a little in a hop / a fright
  const flap = 0.45 * cl01(o.hop * 7) + 0.4 * o.puffed + 0.2 * Math.max(0, o.hy);
  for (const sd of [-1, 1]) {
    const k = 1 - 0.3 * cl01(sd * T), w = henUp(s, sd * 0.176 + 0.045 * T, 0.36); local(p, w[0], w[1], -sd * (0.05 + 0.5 * flap), () => {
      const X = (x: number, y: number): P2 => [sd * M(x) * k, M(y)];   // (x + = outward, y + = down)
      const tip = X(0.05, 0.155), c: P2[] = [...thru(X(-0.058, 0.01), X(-0.04, -0.045), X(0.012, -0.055), 10), ...thru(X(0.012, -0.055), X(0.066, 0.03), tip, 16).slice(1)];
      const lo: [P2, P2, P2][] = [[tip, X(0.024, 0.15), X(0.012, 0.115)], [X(0.012, 0.115), X(-0.014, 0.112), X(-0.024, 0.078)], [X(-0.024, 0.078), X(-0.05, 0.062), X(-0.058, 0.01)]];
      for (const [A, K, Z] of lo) c.push(...thru(A, K, Z, 9).slice(1));
      p.gradFill(c, "#ffe2b8", "#eeb283", s.lt, 0.3); p.clip(c, () => { p.stroke(thru(X(-0.05, -0.005), X(-0.01, -0.044), X(0.03, -0.034), 10), 7, rgba("#fff8ea", 0.8)); }); p.poly(c, null, 5.2);
      for (const [x, y, r] of [[-0.026, 0.02, 0.015], [0.012, 0.022, 0.015], [-0.004, 0.058, 0.014], [0.03, 0.064, 0.013]] as [number, number, number][]) p.stroke(thru(X(x - r, y), X(x, y + r * 0.85), X(x + r, y), 8), 3.8, rgba("#9a5a3c", 0.8));
    });
  }
  // THE FACE: turns round the head
  const inside = (x: number, m: number) => { const v = Math.abs(x), k = 0.6 * m; return Math.sign(x) * (v < k ? v : k + (m - k) * (1 - Math.exp(-(v - k) / (m - k)))); }, fx = (u: number, m = 0.113) => inside(Math.sin(Math.asin(u) + 0.9 * T) * 0.158 + 0.012 * T, m),   // (every feature stays ON her round head, also in the three-quarter view)
     sx = (u: number) => Math.max(0.5, Math.cos(Math.asin(u) + 0.95 * T) / Math.cos(Math.asin(u))), fy = HEN_FACE + 0.03 - 0.03 * o.pitch + o.neck;
  const hc = U(0, 0.4); g.translate(hc[0] + M(0.3 * o.bend), hc[1]); g.rotate(o.tilt * 0.8); g.translate(-hc[0], -hc[1]);
  for (const sd of [-1, 1]) { const c = U(fx(sd * 0.68, 0.135), fy - 0.062); p.ell(c[0], c[1], M(0.026) * sx(sd * 0.68), M(0.018), rgba("#ff7d90", 0.55), 0);
    if (o.cheek > 0.05) { const k = sx(sd * 0.68), x = c[0] + sd * M(0.012); glow(p, x, c[1], M(0.05), "#ff7a8a", 0.55 * o.cheek); p.stroke(thru([x - sd * M(0.026) * k, c[1] - M(0.028)], [x - sd * M(0.042) * k, c[1]], [x - sd * M(0.026) * k, c[1] + M(0.028)], 8), 5, rgba("#b0705a", 0.9 * o.cheek)); } }
  for (const [sd, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) { const c = U(fx(sd * 0.42), fy); local(p, c[0], c[1], 0, () => eye(p, o, lid, 0, "#f2c9a8"), HEAD_K * 0.86 * sx(sd * 0.42), HEAD_K * 0.86);
    const bv = o.brow + (sd < 0 ? o.bL : o.bR), by = c[1] - M(0.075 + 0.0011 * bv), cr = (bv < -2 ? -bv * M(0.0012) : 0) - o.worry * M(0.0009); p.stroke(thru([c[0] - M(0.028) * sx(sd * 0.42), by + (sd > 0 ? cr : 0)], [c[0], by - M(0.01) + cr / 2], [c[0] + M(0.028) * sx(sd * 0.42), by + (sd < 0 ? cr : 0)], 8), 8, "#b0705a"); }
  // the small closed beak: a soft rounded diamond with its line
  const b = U(fx(0, 0.15) + 0.022 * T, fy - 0.056), bw = M(0.042) * Math.max(0.75, sx(0)), bh = M(0.03);
  const D: P2[] = [...thru([b[0] - bw, b[1]], [b[0] - bw * 0.35, b[1] - bh * 0.86], [b[0], b[1] - bh], 6), ...thru([b[0], b[1] - bh], [b[0] + bw * 0.35, b[1] - bh * 0.86], [b[0] + bw, b[1]], 6), ...thru([b[0] + bw, b[1]], [b[0] + bw * 0.35, b[1] + bh * 0.86], [b[0], b[1] + bh], 6), ...thru([b[0], b[1] + bh], [b[0] - bw * 0.35, b[1] + bh * 0.86], [b[0] - bw, b[1]], 6)];
  p.poly(D, P.beak, 5); p.stroke(thru([b[0] - bw * 0.8, b[1] + 1], [b[0], b[1] + bh * 0.3], [b[0] + bw * 0.8, b[1] + 1], 8), 4.5); p.ell(b[0] - bw * 0.3, b[1] - bh * 0.42, bw * 0.22, bh * 0.16, rgba(WHITE, 0.7), 0);
  g.restore(); p.ol = olS;
};
