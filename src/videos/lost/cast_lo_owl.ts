// OWNER: agent c (cast). THE OWL of "Lost": one round, fat, deadpan owl (0.8 m) on her stump, drawn on one window card, the same ink + eye style as BEAN and PAL. She turns only her HEAD
// (every feature slides round her head ball with `turn` + `spin`; spin PI = the back of her head) and is a little more TIRED (story `tired`) every time she is passed.
// RULES: closed beak; short round feet; folded wings that stay at her sides; no motion toward a face; she never leaves the stump.
import { Pen, INK, mul } from "../bridge/toon";
import { LO_PAL as P, OWL_H, OWL_FACE, cycSin } from "./story";
import { P2, UM, HEAD_K, local, thru, rgba, glow, cl01, lerp, WHITE, SH_CLOTH } from "./cast_lo_kit";
import { Act } from "./cast_lo_act";
export type OwlS = { o: Act; f: number; lt: number; br: number };
const M = (m: number) => m * UM, P0 = P.pupil;
/** metres about her feet (x right, y up) -> card units */
const U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
export { OWL_FACE };
export const owlState = (o: Act, f: number, lt: number): OwlS => ({ o, f, lt, br: 0.005 * cycSin(f, 1, 0.7) });
const foot = (s: OwlS): P2 => U(0, s.o.hop);
/** the whole-body affine about her feet */
export const owlT = (s: OwlS, q: P2): P2 => { const o = foot(s), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy, c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
export const owlPts = (s: OwlS): P2[] => [U(-0.44, -0.04), U(0.44, OWL_H + 0.14), U(-0.44, OWL_H + 0.14), U(0.44, -0.04)].map((q) => owlT(s, q));
const egg = (cx: number, cy: number, rx: number, ry: number, flat = 0): P2[] => Array.from({ length: 90 }, (_, i) => { const a = (i / 90) * Math.PI * 2, y = Math.sin(a); return U(cx + rx * Math.cos(a) * (1 - 0.1 * flat * y), cy + ry * y); });
export const owlFaceU = (s: OwlS): P2 => owlT(s, U(0.02 * s.o.turn, OWL_FACE));

/** one soft FEATHER from its root (0, 0) down to its round-pointed tip (0, L): fat in the middle, with a quill line */
const feather = (p: Pen, x: number, y: number, a: number, L: number, w: number, c0: string, c1: string, lt: number, ol = 4.6, quill = true) => local(p, x, y, a, () => {
  const q: P2[] = [...thru([-w * 0.5, 0], [-w, L * 0.56], [-w * 0.16, L * 0.985], 10), ...thru([-w * 0.16, L * 0.985], [0, L * 1.015], [w * 0.16, L * 0.985], 6).slice(1), ...thru([w * 0.16, L * 0.985], [w, L * 0.56], [w * 0.5, 0], 10).slice(1)];
  p.gradFill(q, c0, c1, lt, 0.3); p.poly(q, null, ol); if (quill) p.stroke(thru([0, L * 0.25], [w * 0.1, L * 0.55], [0, L * 0.84], 8), 3, rgba(INK, 0.32));
});
/** her folded WING (sd = -1 screen-left, 1 = right): three long flight feathers, a row of shorter ones over them, a smooth round shoulder. open 0..1 = a hair away from the body; droop 0..1 */
const wing = (p: Pen, s: OwlS, sd: number) => {
  const o = s.o, open = cl01(0.8 * o.wide + Math.max(0, 3 * o.sq)), w = U(sd * 0.252, 0.372 - 0.012 * o.droop + s.br), D = mul(P.owlDk, [0.86, 0.84, 0.95]); p.g.save(); p.g.translate(w[0], w[1]); p.g.scale(sd * 0.92, 0.96); p.g.rotate(-0.07 - 0.12 * open + 0.05 * o.droop - 0.35 * o.hl * sd);
  const lt = sd < 0 ? Math.PI - s.lt : s.lt, f = (x: number, y: number, a: number, L: number, W: number, c0: string, c1: string) => feather(p, M(x), M(y), a, M(L), M(W), c0, c1, lt);
  f(-0.012, 0.05, 0.1, 0.205, 0.04, P.owlDk, D); f(0.02, 0.05, -0.02, 0.2, 0.042, P.owlDk, D); f(0.044, 0.04, -0.13, 0.18, 0.04, P.owlDk, D);
  f(-0.008, 0.02, 0.1, 0.145, 0.038, P.owl, P.owlDk); f(0.024, 0.02, -0.03, 0.148, 0.04, P.owl, P.owlDk); f(0.05, 0.01, -0.16, 0.13, 0.036, P.owl, P.owlDk);
  const c: P2[] = [...thru([-M(0.05), M(0.02)], [-M(0.02), -M(0.075)], [M(0.045), -M(0.045)], 12), ...thru([M(0.045), -M(0.045)], [M(0.092), M(0.01)], [M(0.074), M(0.085)], 10).slice(1), ...thru([M(0.074), M(0.085)], [M(0.05), M(0.112)], [M(0.03), M(0.082)], 6).slice(1), ...thru([M(0.03), M(0.082)], [M(0.006), M(0.112)], [-M(0.018), M(0.078)], 6).slice(1), ...thru([-M(0.018), M(0.078)], [-M(0.046), M(0.092)], [-M(0.05), M(0.02)], 6).slice(1)];
  p.gradFill(c, P.owlHi, P.owl, lt, 0.35); p.poly(c, null, 5); for (const [x, y] of [[0.0, 0.03], [0.042, 0.022]]) p.stroke(thru([M(x - 0.014), M(y)], [M(x), M(y + 0.012)], [M(x + 0.014), M(y)], 6), 3.4, rgba(INK, 0.35));
  p.g.restore();
};
/** a row of soft round breast feathers */
const scales = (p: Pen, pts: [number, number, number][], col: string) => { for (const [x, y, k] of pts) { const a = U(x, y); p.stroke(thru([a[0] - M(0.028) * k, a[1]], [a[0], a[1] + M(0.026)], [a[0] + M(0.028) * k, a[1]], 8), 4, col); } };
export const drawOwl = (p: Pen, s: OwlS, rimC = "#ffd89a") => {
  const o = s.o, g = p.g, fo = foot(s), olS = p.ol, an0 = o.spin + 0.8 * o.turn, dk = mul(P.owl, SH_CLOTH); p.ol = 5;
  g.save(); g.translate(fo[0], fo[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  for (const sd of [-1, 1]) { const q = U(sd * 0.092, 0.018); for (const d of [-0.036, 0.036, 0]) { p.shadedFill(Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * 6.2832; return [q[0] + M(d) + M(0.026) * Math.cos(a), q[1] + M(0.022) * Math.sin(a)] as P2; }), P.foot, "#d86a1c", s.lt, M(0.026)); p.ell(q[0] + M(d), q[1], M(0.026), M(0.022), null, 4.4); } }
  // THE BODY: a fat round pear, a warm cream belly with soft overlapping feather rows; tired feathers stand off her sides
  const B = egg(0, 0.29 + s.br, 0.3, 0.27, 1);
  for (const [sd, y, a] of [[-1, 0.1, 0.9], [1, 0.13, -0.95], [-1, 0.17, 1.15], [1, 0.07, -0.75]] as [number, number, number][]) if (o.ruff > 0.08) { const q = U(sd * 0.225, y + 0.05); feather(p, q[0], q[1], a, M(0.115 * o.ruff), M(0.026), P.owl, P.owlDk, s.lt, 4.4, false); }
  p.shadedFill(B, P.owl, dk, s.lt, M(0.28), 0.32);
  p.clip(B, () => {
    const bx = 0.035 * o.turn, Y = egg(bx, 0.215, 0.205, 0.25); p.shadedFill(Y, P.owlBelly, "#f0b48e", s.lt, M(0.215), 0.3); p.poly(Y, null, 3.4);
    p.clip(Y, () => scales(p, [0, 1, 2, 3].flatMap((r) => [-2, -1, 0, 1, 2, 3].map((i): [number, number, number] => [bx + (i - (r % 2) * 0.5) * 0.074, 0.335 - r * 0.068 - 0.006 * o.droop, 1 - 0.05 * r])), rgba("#c07a5c", 0.8)));
    g.fillStyle = rgba("#2a1440", 0.3); g.beginPath(); g.ellipse(...U(0, 0.41), M(0.27), M(0.075), 0, 0, 7); g.fill();   // (her head's soft shadow on the breast)
    for (const [d, al, c] of [[-8, 0.35, "#fffaf0"], [8, 0.65, rimC]] as [number, number, string][]) { const dx = Math.cos(s.lt) * d, dy = Math.sin(s.lt) * d * 0.7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { B.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(c, al); g.fill("evenodd"); }
  });
  p.inkRing(B, 6, 6, 0.4);
  for (const sd of [-1, 1]) wing(p, s, sd);
  // THE HEAD: a wide round ball; it tilts and sinks a little as she tires. The ear tufts are three small overlapping feathers each; they hang lower and lower
  const hy = 0.545 - 0.008 * o.tired - 0.02 * o.pitch + o.neck, hp = U(0, 0.4); g.translate(hp[0], hp[1]); g.rotate(o.tilt * 0.9 + 0.4 * o.bend); g.translate(-hp[0], -hp[1]);
  const HR = 0.285, H = egg(0, hy, HR, 0.215), cz = Math.cos(an0), tuft = (sd: number) => {
    const b = U(sd * 0.178 * (Math.abs(cz) < 0.3 ? 0.3 * Math.sign(cz || 1) : cz) + 0.03 * Math.sin(an0), hy + 0.12 - 0.006 * o.droop), dir = sd * Math.sign(cz || 1), L = 0.155 - 0.02 * o.droop + 0.02 * o.hy, a = dir * (0.5 + 0.72 * o.droop) + 1.2 * o.hl;
    for (const [d, l, w, c] of [[0.42, 0.8, 0.034, P.owlDk], [-0.34, 0.74, 0.034, P.owlDk], [0.04, 1, 0.042, P.owl]] as [number, number, number, string][]) feather(p, b[0], b[1] + M(0.03), Math.PI + a + dir * d, M(L * l + 0.03), M(w), c, P.owlDk, s.lt, 4.8, l === 1);
  };
  for (const sd of cz >= 0 ? [-1, 1] : [1, -1]) tuft(sd);
  // (ruffled: a few little feathers stick out of the crown)
  if (o.ruff > 0.08) for (const [x, a, k] of [[-0.05, -0.28, 0.75], [0.015, 0.1, 1], [0.07, 0.5, 0.65]]) { const q = U(x, hy + 0.195); feather(p, q[0], q[1], Math.PI + a + 1.6 * o.hl, M(0.075 * k * o.ruff + 0.005), M(0.017), P.owl, P.owlDk, s.lt, 4.2, false); }
  p.shadedFill(H, P.owl, dk, s.lt, M(0.26), 0.3);
  // a point of her face: angle a (rad, 0 = the middle) round the head ball -> x (m) + its cosine (< 0 = behind)
  const at = (a: number): [number, number] => [Math.sin(a + an0) * HR * 0.9, Math.cos(a + an0)];
  p.clip(H, () => {
    // the crown + the back of her head: soft feather rows all the way round (so the turning head never shows an empty or a broken side)
    for (const [r, n] of [[0.15, 9], [0.075, 11], [0, 12], [-0.075, 11], [-0.14, 9]] as [number, number][]) for (let i = 0; i < n; i++) { const an = ((i + (n % 2) * 0.5) / n) * Math.PI * 2, rel = Math.atan2(Math.sin(an), Math.cos(an)); if (Math.abs(rel) < 1.1 && r < 0.14) continue; const [x, c] = at(an); if (c > 0.08) scales(p, [[x * Math.sqrt(Math.max(0.1, 1 - (r / 0.225) ** 2)), hy + r, c * 0.9]], rgba(P.owlDk, 0.8)); }
    glow(p, ...U(-0.12, hy + 0.14), M(0.15), "#fff2ff", 0.28);
    // the face: two big soft discs in one, a darker feather edge round them, a dark peak between the brows
    const disc = (k: number, col: string, ol: number) => { for (const sd of [-1, 1]) { const [x, c] = at(sd * 0.42); if (c > 0.06) { const q = U(x, hy - 0.008); p.ell(q[0], q[1], M(0.128 * k) * Math.min(1, c * 1.1), M(0.134 * k), col, ol); } } };
    disc(1.1, P.owlDk, 0); disc(1, P.owlBelly, 0); { const [x, c] = at(0); if (c > 0.15) { const b = U(x, hy + 0.1), w = M(0.05) * c; p.poly([...thru([b[0] - w, b[1] - M(0.05)], [b[0] - w * 0.2, b[1] + M(0.0)], [b[0], b[1] + M(0.055)], 8), ...thru([b[0], b[1] + M(0.055)], [b[0] + w * 0.2, b[1] + M(0.0)], [b[0] + w, b[1] - M(0.05)], 8).slice(1)], P.owlDk, 0); } }
    for (const [sd, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) {
      const [x, c] = at(sd * 0.42); if (c < 0.1) continue; const k = Math.min(1, c * 1.06), l = cl01(lid), wk = cl01(o.wide), R = 0.092 + 0.006 * wk, Q = U(x, hy);
      const ring = (r: number, n = 48): P2[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return U(x + r * k * Math.cos(a), hy + r * Math.sin(a)); }), E = ring(R);
      // tired: soft violet folds under the eye
      if (o.bags > 0.03) { for (const [j, d] of [[0, 0.015], [1, 0.03]]) if (o.bags > 0.45 * j) p.stroke(thru(U(x - (0.062 - 0.012 * j) * k, hy - R * 0.72 - d), U(x, hy - R - d * 1.05), U(x + (0.062 - 0.012 * j) * k, hy - R * 0.72 - d), 10), 4.4, rgba("#8a5a9a", 0.75 * cl01(o.bags * 1.4 - 0.4 * j))); }
      p.poly(E, P.owlEye, 0);
      p.clip(E, () => {
        const gr = g.createRadialGradient(Q[0], Q[1], M(0.03), Q[0], Q[1], M(R)); gr.addColorStop(0, rgba("#fff0a0", 0.85)); gr.addColorStop(0.55, rgba("#ffc21e", 0)); gr.addColorStop(1, rgba("#d85a10", 0.75)); g.fillStyle = gr; g.fillRect(Q[0] - M(0.12), Q[1] - M(0.12), M(0.24), M(0.24));
        const pr = lerp(0.05, 0.036, wk), px = x + o.look[0] * 0.031 * k, py = hy - o.look[1] * 0.03, e = U(px, py); p.ell(e[0], e[1], M(pr) * k, M(pr), P0, 0); p.dot(e[0] - M(pr * 0.36) * k, e[1] - M(pr * 0.4), M(pr * 0.34), WHITE); p.dot(e[0] + M(pr * 0.36) * k, e[1] + M(pr * 0.38), M(pr * 0.17), rgba(WHITE, 0.85));
        // the lid's soft shadow on the eye, the lower lid that creeps up as she tires
        const yl = R - 2 * R * l * 0.985; g.fillStyle = rgba("#5a2a10", 0.35); g.fillRect(Q[0] - M(0.12), Q[1] - M(R), M(0.24), M(R - yl + 0.014));
        const lo = -R + 2 * R * 0.12 * cl01(o.bags * 1.1 + 0.2 * l); if (o.bags > 0.1) { const q: P2[] = [...thru(U(x - R * k * 1.1, lo - 0.012), U(x, lo), U(x + R * k * 1.1, lo - 0.012), 10), U(x + R * k * 1.1, hy - 0.2), U(x - R * k * 1.1, hy - 0.2)].map((v, i) => (i < 11 ? [v[0], v[1] - M(hy)] as P2 : v)); p.poly(q, P.owlHi, 3.4); }
        // THE HEAVY LID: her own feather colour, one soft fold, a fat ink edge
        if (l > 0.02) { const y0 = hy + yl, sag = 0.01 * (1 - 1.6 * Math.abs(l - 0.45)), q: P2[] = [...thru(U(x - R * k * 1.12, y0 + 0.003), U(x, y0 - sag), U(x + R * k * 1.12, y0 + 0.003), 12), U(x + R * k * 1.12, hy + 0.2), U(x - R * k * 1.12, hy + 0.2)]; p.gradFill(q, P.owlHi, P.owl, -Math.PI / 2 + Math.PI, 0.1); p.stroke(q.slice(0, 13), 8); if (l > 0.25) p.stroke(thru(U(x - R * k * 0.7, y0 + 0.028 + 0.012 * l), U(x, y0 + 0.02 + 0.01 * l), U(x + R * k * 0.7, y0 + 0.028 + 0.012 * l), 10), 3.6, rgba(P.owlDk, 0.75)); }
      });
      p.poly(E, null, 5.2);
      // the brow: one small flat dark feather over each eye; it says everything
      const bv = (o.brow + (sd < 0 ? o.bL : o.bR)) * 0.0011, by = hy + R + 0.012 + Math.max(-0.012, bv), sl = k * sd * (0.012 * o.droop - Math.max(0, -bv) * 0.7), W = 0.058 * k, bw: P2[] = [...thru(U(x - W, by + sl), U(x, by + (0.02 + Math.max(0, bv) * 0.5) * k), U(x + W, by - sl), 10), ...thru(U(x + W, by - sl), U(x, by - 0.004), U(x - W, by + sl), 10).slice(1)]; if (c > 0.35) p.poly(bw, P.owlDk, 3.6);
    }
    for (const [d, al, c] of [[-8, 0.45, "#fffaf0"], [8, 0.75, rimC]] as [number, number, string][]) { const dx = Math.cos(s.lt) * d, dy = Math.sin(s.lt) * d * 0.7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { H.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(c, al); g.fill("evenodd"); }
    { const [x, c] = at(0); if (c > 0.12) { const b = U(x * 1.06, hy - 0.062), w = M(0.036) * Math.max(0.55, c), h = M(0.042), q: P2[] = [...thru([b[0] - w, b[1] - h * 0.5], [b[0], b[1] - h * 1.15], [b[0] + w, b[1] - h * 0.5], 8), ...thru([b[0] + w, b[1] - h * 0.5], [b[0] + w * 0.7, b[1] + h * 0.55], [b[0], b[1] + h], 8).slice(1), ...thru([b[0], b[1] + h], [b[0] - w * 0.7, b[1] + h * 0.55], [b[0] - w, b[1] - h * 0.5], 8).slice(1)]; p.gradFill(q, "#ffb040", "#e8701a", s.lt, 0.35); p.poly(q, null, 5); p.ell(b[0] - w * 0.3, b[1] - h * 0.4, w * 0.24, h * 0.16, rgba(WHITE, 0.75), 0); } }
  });
  p.inkRing(H, 6, 6, 0.4);
  g.restore(); p.ol = olS;
};
