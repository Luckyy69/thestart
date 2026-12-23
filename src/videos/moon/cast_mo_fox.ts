// OWNER: cast. THE FENNEC FOX of "Moon", the star: tiny (0.6 m with her ears), golden, huge soft ears, cream bib, a wide bushy tail with a cream tip lying round her feet. One window card, the same ink +
// eye style as the people. drawBall = the same fox ROLLED UP (the last laugh): a golden ball with "craters" (soft darker coat patches), her tail wrapped round it, the sleeping face, two ears that flop up, one eye.
// RULES: closed mouth only, no tongue; the tail lies LOW and wide, never upright; paws hidden in one cream front; lean = she tips over stiff as a board about her base.
import { Pen, INK, mul, blobPts } from "../bridge/toon";
import { MO_PAL as P, cycSin } from "./story";
import { P2, UM, HEAD_K, local, thru, rgba, glow, cl01, sm } from "./cast_mo_kit";
import { eye } from "./cast_mo_head";
import { Act } from "./cast_mo_act";
export type FoxS = { o: Act; f: number; lt: number; br: number };
const M = (m: number) => m * UM;
const U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
export const FOX_FACE = 0.31;
export const foxState = (o: Act, f: number, lt: number): FoxS => ({ o, f: o.tail > 0.02 ? f : 0, lt, br: 0.004 * cycSin(f, 1, 0.7) });
/** her base point (she tips over about her side: the base lifts by her half width so that she lies ON the rock) */
const foot = (s: FoxS): P2 => U(0, s.o.hop + 0.135 * Math.abs(Math.sin(s.o.lean)));
export const foxT = (s: FoxS, q: P2): P2 => { const o = foot(s), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy, c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
export const foxPts = (s: FoxS): P2[] => [U(-0.36, -0.05), U(0.42, -0.05), U(-0.36, 0.74), U(0.42, 0.74)].map((q) => foxT(s, q));
export const foxFace = (s: FoxS): P2 => foxT(s, U(0.035 * s.o.turn, FOX_FACE + s.o.neck));
/** ONE EAR from its root: a big soft leaf; e = 0 up .. 1 flopped (it bends over its own length); L = its length (m) */
const ear = (p: Pen, r0: P2, sd: number, e: number, sw: number, L: number, near: number) => {
  const n = 22, c: P2[] = [[r0[0], r0[1]]], a0 = sd * (0.36 + 0.35 * e) + sw * 0.5; let x = r0[0], y = r0[1];
  const an = (u: number) => a0 + sd * e * 1.75 * u * u + sw * 1.1 * u; for (let i = 1; i <= n; i++) { const t = an(i / n); x += (Math.sin(t) * M(L)) / n; y -= (Math.cos(t) * M(L)) / n; c.push([x, y]); }
  const wd = (u: number) => M(L) * (0.265 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.2 + 0.8 * u)), 0.85) + 0.03 * (1 - u)) * near;
  const ring = (k: number, u0: number, u1: number, dx = 0): P2[] => { const A: P2[] = [], B: P2[] = []; for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n, j = Math.min(n - 1, Math.floor(u * n)), q = u * n - j, X = c[j][0] + (c[j + 1][0] - c[j][0]) * q + dx * wd(u), Y = c[j][1] + (c[j + 1][1] - c[j][1]) * q, t = an(u), w = wd(u) * k * (k < 1 ? Math.pow(Math.sin(Math.min(1, 0.12 + (i / n) * 0.88) * Math.PI), 0.5) : 1); A.push([X + Math.cos(t) * w, Y + Math.sin(t) * w]); B.push([X - Math.cos(t) * w, Y - Math.sin(t) * w]); } return [...A, ...B.reverse()]; };
  const q = ring(1, 0, 1); p.poly(q, P.fox, 0); p.clip(q, () => { p.poly(ring(1, 0, 1, sd * 0.42), P.foxDk, 0); const h = ring(0.62, 0.06, 0.9, -sd * 0.08); p.poly(h, P.foxEar, 0); p.clip(h, () => { glow(p, r0[0], r0[1], M(L * 0.62), "#b8445a", 0.75); }); for (const k of [-0.16, 0.12]) p.stroke(thru([r0[0] + k * M(L * 0.4), r0[1] + 4], [c[6][0] + k * M(L * 0.7), c[6][1]], [c[12][0] + k * M(L * 0.75), c[12][1]], 10), 7, rgba(P.foxCream, 0.95)); }); p.poly(q, null, 5.2);
};
/** the small dark mouth shapes under the nose */
const mouthF = (p: Pen, m: P2, o: Act, k = 1) => {
  const kk = cl01(o.mk); if (o.mouth === "o") { p.ell(m[0], m[1] + M(0.012), M(0.0125 + 0.008 * kk) * k, M(0.014 + 0.012 * kk) * k, P.oMouth, 5); return; }
  if (o.mouth === "flat" || o.mouth === "purse") { p.stroke(thru([m[0] - M(0.022), m[1] + 5], [m[0], m[1] + 3], [m[0] + M(0.022), m[1] + 5], 8), 6); return; }
  const w = M(0.03 + (o.mouth === "grin" ? 0.016 : 0.004) * kk) * k, d = M(0.012 + (o.mouth === "grin" ? 0.012 : 0.002) * kk) * k; p.stroke([...thru([m[0] - w, m[1] - 3], [m[0] - w * 0.55, m[1] + d], [m[0], m[1] + M(0.003)], 8), ...thru([m[0], m[1] + M(0.003)], [m[0] + w * 0.55, m[1] + d], [m[0] + w, m[1] - 3], 8)], 6.4);
};
const rims = (p: Pen, q: P2[], w: number, lt: number, rimC: string) => p.clip(q, () => { const g = p.g, dx = Math.cos(lt), dy = Math.sin(lt); for (const [k, c, a] of [[1, rimC, 0.8], [-0.75, "#fff6da", 0.75]] as [number, string, number][]) { g.beginPath(); for (const [ox, oy] of [[0, 0], [dx * w * k, dy * w * 0.8 * k]]) { q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(c, a); g.fill("evenodd"); } });
export const drawFox = (p: Pen, s: FoxS, rimC = "#ffd89a") => {
  const o = s.o, g = p.g, T = o.turn, fo = foot(s), olS = p.ol, sw = o.hl; p.ol = 5; const fly = Math.max(0, o.fly);
  g.save(); g.translate(fo[0], fo[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  // THE TAIL: wide + bushy, it starts behind her, sweeps out to the right along the ground and curls up a little; it wags softly
  { const wg = 0.18 * o.tail * Math.sin(s.f * 0.42) + 0.5 * sw, n = 26, c: P2[] = []; let x = 0.03, y = 0.075, a = 1.62 + fly * 0.2; for (let i = 0; i <= n; i++) { const u = i / n; c.push(U(x, y)); a = 1.75 - 1.35 * u * u + wg * u - 0.1 * o.hop * 10 * u; x += (Math.sin(a) * 0.335) / n; y = Math.max(0.05 + 0.028 * u, y + (Math.cos(a) * 0.335) / n); }
    const wd = (u: number) => M(0.028 + 0.062 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.08 + 0.8 * u)), 1.2)) * Math.sqrt(Math.max(0, 1 - Math.pow(u, 6))), A: P2[] = [], B: P2[] = [], tip: P2[] = []; for (let i = 0; i <= n; i++) { const q = c[i], d = c[Math.min(n, i + 1)], e = c[Math.max(0, i - 1)], l = Math.hypot(d[0] - e[0], d[1] - e[1]) || 1, nx = -(d[1] - e[1]) / l, ny = (d[0] - e[0]) / l, z = 1 + 0.09 * Math.sin(i * 1.7), w = wd(i / n) * z; A.push([q[0] + nx * w, q[1] + ny * w]); B.push([q[0] - nx * w, q[1] - ny * w]); }
    const Q = [...A, ...B.slice().reverse()]; p.shadedFill(Q, P.fox, P.foxDk, s.lt, M(0.17), 0.35); const i0 = 17; for (let i = i0; i <= n; i++) tip.push(A[i]); for (let i = n; i >= i0; i--) tip.push(B[i]); const z: P2[] = []; for (let i = 1; i < 6; i++) { const u = i / 6; z.push([B[i0][0] + (A[i0][0] - B[i0][0]) * u + (i % 2 ? -1 : 1) * M(0.012), B[i0][1] + (A[i0][1] - B[i0][1]) * u + (i % 2 ? 6 : -6)]); } p.poly([...tip, ...z], P.foxCream, 0); p.clip(Q, () => { for (const k of [6, 10, 14]) p.stroke(thru(A[k], [(c[k + 1][0] + A[k + 1][0]) / 2, (c[k + 1][1] + A[k + 1][1]) / 2], c[k + 2], 6), 4, rgba(P.foxDk, 0.6)); }); rims(p, Q, 8, s.lt, rimC); p.poly(Q, null, 5.2); }
  // THE BODY: a soft pear, a big cream bib, the two front legs = one cream-toed block
  const body: P2[] = Array.from({ length: 90 }, (_, i) => { const a = (i / 90) * Math.PI * 2, c = Math.cos(a), n = Math.sin(a), w = 0.112 * (1 - 0.2 * n) + 0.014 * Math.exp(-(((n + 0.55) / 0.3) ** 2)); return U(w * Math.sign(c) * Math.pow(Math.abs(c), 0.86) - 0.012 * T, 0.148 + s.br + 0.146 * Math.sign(n) * Math.pow(Math.abs(n), n < 0 ? 0.7 : 1)); });
  p.shadedFill(body, P.fox, P.foxDk, s.lt, M(0.13), 0.35); p.clip(body, () => {
    const bx = 0.02 * T, bib: P2[] = [U(bx - 0.075, 0.27), ...thru(U(bx - 0.078, 0.2), U(bx - 0.06, 0.12), U(bx - 0.03, 0.075), 8), U(bx - 0.012, 0.088), U(bx, 0.066), U(bx + 0.012, 0.088), ...thru(U(bx + 0.03, 0.075), U(bx + 0.06, 0.12), U(bx + 0.078, 0.2), 8), U(bx + 0.075, 0.27)]; p.poly(bib, P.foxCream, 0); p.stroke(bib.slice(1, -1), 4, rgba(P.foxDk, 0.55));
    for (const sd of [-1, 1]) { const q = U(sd * 0.05 + 0.01 * T, 0.014); p.ell(q[0], q[1], M(0.05), M(0.026), P.foxCream, 4.4); } p.stroke([U(0.004 * T, 0.0), U(0.004 * T, 0.05)], 4.2);
    const h = U(0, 0.262); const gr = g.createRadialGradient(h[0], h[1], 0, h[0], h[1], M(0.13)); gr.addColorStop(0, rgba("#8a3a2c", 0.6)); gr.addColorStop(1, rgba("#8a3a2c", 0)); g.fillStyle = gr; g.fillRect(h[0] - M(0.2), h[1] - M(0.2), M(0.4), M(0.4));
  }); rims(p, body, 8, s.lt, rimC); p.inkRing(body, 6, 6, 0.4);
  // ---- THE HEAD
  const h0 = U(0.035 * T + 0.25 * o.bend, FOX_FACE + o.neck); g.translate(h0[0], h0[1]); g.rotate(o.tilt); const X = (x: number, y: number): P2 => [M(x), -M(y)], fc = 0.028 * T, ch = Math.min(1.2, o.cheek);
  const e0 = o.ear - 0.25 * Math.max(0, o.hy) * 0.6; for (const sd of [-1, 1]) ear(p, X(sd * (0.098 - 0.012 * sd * T) + 0.02 * T, 0.062), sd, Math.max(-0.15, Math.min(1.15, e0 + (sd < 0 ? 0 : 0.04))), sw, 0.262, 1 - 0.24 * cl01(sd * T));
  // broad cheeks with soft fur points, a gently pointed chin
  const hp: [number, number][] = [[0, 0.118], [0.06, 0.113], [0.112, 0.082], [0.143, 0.03], [0.158 + 0.02 * ch, -0.018], [0.172 + 0.026 * ch, -0.05], [0.138 + 0.035 * ch, -0.062], [0.128 + 0.03 * ch, -0.09], [0.085 + 0.02 * ch, -0.1], [0.04, -0.124], [0, -0.13]], cr = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), half: [number, number][] = [];
  for (let i = 0; i < hp.length - 1; i++) { const A = hp[Math.max(0, i - 1)], B = hp[i], C = hp[i + 1], D = hp[Math.min(hp.length - 1, i + 2)]; for (let j = 0; j < 7; j++) { const t = j / 7; half.push([cr(A[0], B[0], C[0], D[0], t), cr(A[1], B[1], C[1], D[1], t)]); } } half.push(hp[hp.length - 1]);
  const head: P2[] = [...half.map(([x, y]) => X(x * (1 - 0.07 * T) + fc * 0.5, y)), ...half.slice(1, -1).reverse().map(([x, y]) => X(-x * (1 + 0.07 * T) + fc * 0.5, y))];
  p.shadedFill(head, P.fox, mul(P.fox, [0.84, 0.66, 0.62]), s.lt, M(0.16), 0.35);
  const fx = (u: number) => fc + Math.sin(Math.asin(u) + 0.55 * T) * 0.138, sx = (u: number) => Math.max(0.6, Math.cos(Math.asin(u) + 0.55 * T) / Math.cos(Math.asin(u)));
  p.clip(head, () => {
    // cream cheeks + muzzle (one soft mask), a darker blaze on the brow
    for (const sd of [-1, 1]) { const c = X(fx(sd * 0.68), -0.075); p.ell(c[0], c[1], M(0.088) * sx(sd * 0.6), M(0.068), P.foxCream, 0, 0, 360, sd * -12); } { const c = X(fx(0), -0.082); p.ell(c[0], c[1], M(0.07), M(0.066), P.foxCream, 0); }
    { const c = X(fx(0), 0.11), k = M(0.026); p.poly([...thru([c[0] - k, c[1] - 14], [c[0] - k * 0.8, c[1] + M(0.05)], [c[0], c[1] + M(0.088)], 8), ...thru([c[0], c[1] + M(0.088)], [c[0] + k * 0.8, c[1] + M(0.05)], [c[0] + k, c[1] - 14], 8)], rgba(P.foxHi, 0.95), 0); }
    for (const sd of [-1, 1]) { const c = X(fx(sd * 0.78), -0.056); glow(p, c[0], c[1], M(0.052 + 0.02 * ch), "#ff6f7c", 0.42 + 0.5 * o.blush); if (ch > 0.3) p.ell(c[0] - M(0.012), c[1] - M(0.022), M(0.015), M(0.008), rgba("#ffffff", 0.8), 0); }
  }); rims(p, head, 7, s.lt, rimC); p.inkRing(head, 6, 6, 0.4);
  for (const [sd, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) { const ek = 0.98 * (1 + 0.24 * Math.min(1.2, o.eyeK)), c = X(fx(sd * 0.5), 0.006 - 0.018 * o.pitch); local(p, c[0], c[1], 0, () => eye(p, o, lid, 1, P.foxHi, o.pupil), HEAD_K * ek * sx(sd * 0.5), HEAD_K * ek); const y = c[1] - M(0.058 + 0.0011 * o.brow + 0.014 * o.eyeK), b = M(0.02); p.stroke(thru([c[0] - b, y + 3 + sd * 1.5], [c[0], y - M(0.007)], [c[0] + b, y + 3 - sd * 1.5], 8), 8, P.foxDk); }
  { const n = X(fx(0) + 0.012 * T, -0.052 - 0.012 * o.pitch), m = X(fx(0) + 0.01 * T, -0.086 - 0.012 * o.pitch), nq: P2[] = [...thru([n[0] - M(0.022), n[1] - M(0.004)], [n[0], n[1] - M(0.013)], [n[0] + M(0.022), n[1] - M(0.004)], 10), ...thru([n[0] + M(0.016), n[1] + M(0.008)], [n[0], n[1] + M(0.017)], [n[0] - M(0.016), n[1] + M(0.008)], 10)]; if (o.mouth !== "o") p.stroke([[n[0], n[1] + M(0.012)], [m[0], m[1] + M(0.003)]], 4.4); mouthF(p, m, o); p.poly(nq, P.foxNose, 4.4); p.ell(n[0] - M(0.007), n[1] - M(0.003), M(0.006), M(0.003), rgba("#ffffff", 0.9), 0); }
  g.restore(); p.ol = olS;
};
/** THE ROLLED-UP FOX, drawn in ball units: radius 100 about (0, 0). ear 0 = the ears lie flat on the ball (unseen) .. 1 = up (> 1 = the bounce); eye 0..1 = her one open eye; br = breathing -1..1 */
export const drawBall = (p: Pen, e: number, ey: number, br: number, lt = -2.4) => {
  const g = p.g, R = 100, olS = p.ol; p.ol = 3; g.lineCap = "round"; g.lineJoin = "round"; g.save(); g.scale(1 + 0.012 * br, 1 - 0.012 * br);
  // two ears flop UP behind the crown
  if (e > 0.02) for (const sd of [-1, 1]) { const k = Math.max(0.05, e), r: P2 = [sd * 47, -76], L = 104 * Math.min(1.12, k), a = sd * (1.2 - 0.9 * Math.min(1.12, k)), n = 18, c: P2[] = [r]; let x = r[0], y = r[1]; const an = (u: number) => a + sd * (1 - Math.min(1, k)) * 1.2 * u + sd * 0.1 * u; for (let i = 1; i <= n; i++) { const t = an(i / n); x += (Math.sin(t) * L) / n; y -= (Math.cos(t) * L) / n; c.push([x, y]); }
    const wd = (u: number) => L * (0.28 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.2 + 0.8 * u)), 0.85) + 0.03 * (1 - u)), rg = (q: number, u1: number, dx: number): P2[] => { const A: P2[] = [], B: P2[] = []; for (let i = 0; i <= n; i++) { const u = (i / n) * u1, j = Math.min(n - 1, Math.floor(u * n)), z = u * n - j, X = c[j][0] + (c[j + 1][0] - c[j][0]) * z + dx * wd(u), Y = c[j][1] + (c[j + 1][1] - c[j][1]) * z, t = an(u), w = wd(u) * q; A.push([X + Math.cos(t) * w, Y + Math.sin(t) * w]); B.push([X - Math.cos(t) * w, Y - Math.sin(t) * w]); } return [...A, ...B.reverse()]; };
    const q = rg(1, 1, 0); p.poly(q, P.fox, 0); p.clip(q, () => { p.poly(rg(1, 1, sd * 0.45), P.foxDk, 0); p.poly(rg(0.6, 0.88, -sd * 0.08), P.foxEar, 0); }); p.poly(q, null, 3.4); }
  // the ball: fluffy at its edge, golden like the moon, the "craters" = darker coat patches
  const ball: P2[] = Array.from({ length: 200 }, (_, i) => { const a = (i / 200) * Math.PI * 2, r = R * (1 + 0.012 * Math.sin(a * 13 + 1) + 0.009 * Math.sin(a * 29)); return [Math.cos(a) * r, Math.sin(a) * r]; });
  p.shadedFill(ball, "#ffd77a", P.foxDk, lt, R, 0.3); p.clip(ball, () => {
    glow(p, -34, -42, 92, "#fff3c0", 0.85); for (const [x, y, a, b, r] of [[-52, -40, 17, 12, -20], [38, -58, 21, 13, 12], [66, -16, 11, 9, 0], [-8, -74, 10, 6, 0], [-76, 2, 9, 11, 0]] as number[][]) p.ell(x, y, a, b, rgba("#e59a3c", 0.55), 0, 0, 360, r);
    for (let i = 0; i < 26; i++) { const a = i * 2.399, r = 30 + 62 * Math.sqrt(i / 26), x = Math.cos(a) * r, y = Math.sin(a) * r - 14; if (y > 8) continue; p.stroke(thru([x - 5, y], [x, y + 3], [x + 4, y - 2], 5), 1.6, rgba(P.foxDk, 0.5)); }
  }); rims(p, ball, 7, lt, "#ffb25a"); p.poly(ball, null, 3.6);
  // THE FACE, asleep on her own tail (a sleeping moon's face ... until the eye opens)
  const fy = 6; for (const sd of [-1, 1]) { glow(p, sd * 43, fy + 17, 20, "#ff6f7c", 0.6); const c: P2 = [sd * 27, fy - 2]; if (sd > 0 && ey > 0.12) local(p, c[0], c[1], 0, () => eye(p, { wide: 1, happy: 0, look: [-0.05, 0.3] }, ey > 0.9 ? 0.02 : 1 - ey, 1, P.foxHi, 0.95), 0.62, 0.62); else p.stroke(thru([c[0] - 13, c[1] - 1], [c[0], c[1] + 8], [c[0] + 13, c[1] - 1], 12), 4.4); }
  const nq: P2[] = [...thru([-8, fy + 16], [0, fy + 12.5], [8, fy + 16], 8), ...thru([6, fy + 20], [0, fy + 24], [-6, fy + 20], 8)]; p.poly(nq, P.foxNose, 2.6); p.ell(-2.5, fy + 16.5, 2.2, 1.2, rgba("#ffffff", 0.9), 0);
  // THE TAIL wrapped round the front, from the right, its bushy cream tip under her chin
  { const n = 40, c: P2[] = Array.from({ length: n + 1 }, (_, i) => { const u = i / n, a = -0.05 + u * 2.55; return [Math.cos(a) * (84 - 6 * u), Math.sin(a) * (78 - 14 * u) + 4]; }), wd = (u: number) => (9 + 23 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + 0.74 * u)), 1.1)) * Math.sqrt(Math.max(0, 1 - Math.pow(u, 5))) * Math.pow(Math.min(1, u * 3.4 + 0.02), 0.7), A: P2[] = [], B: P2[] = []; for (let i = 0; i <= n; i++) { const d = c[Math.min(n, i + 1)], b = c[Math.max(0, i - 1)], l = Math.hypot(d[0] - b[0], d[1] - b[1]) || 1, nx = -(d[1] - b[1]) / l, ny = (d[0] - b[0]) / l, w = wd(i / n) * (1 + 0.06 * Math.sin(i * 1.6)); A.push([c[i][0] + nx * w, c[i][1] + ny * w]); B.push([c[i][0] - nx * w, c[i][1] - ny * w]); }
    const Q = [...A, ...B.slice().reverse()]; p.shadedFill(Q, P.fox, "#c4682a", lt, 100, 0.3); const i0 = 27, tip: P2[] = [...A.slice(i0), ...B.slice(i0).reverse()], z: P2[] = []; for (let i = 1; i < 6; i++) { const u = i / 6, w = i % 2 ? 7 : -5; z.push([B[i0][0] + (A[i0][0] - B[i0][0]) * u + w, B[i0][1] + (A[i0][1] - B[i0][1]) * u + w * 0.3]); } p.poly([...tip, ...z], P.foxCream, 0); p.clip(Q, () => { for (const k of [8, 14, 20]) p.stroke(thru(A[k], c[k + 1], [(c[k + 3][0] + B[k + 3][0]) / 2, (c[k + 3][1] + B[k + 3][1]) / 2], 8), 2.2, rgba(P.foxDk, 0.7)); }); rims(p, Q, 5, lt, "#ffb25a"); p.poly(Q, null, 3.4); }
  g.restore(); p.ol = olS; void sm; void INK; void blobPts;
};
