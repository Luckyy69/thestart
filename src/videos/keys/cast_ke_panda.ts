// OWNER: cast. THE RED PANDA of "Keys", tiny and unimpressed: a wide fluffy loaf with a round head, white cheeks + brow spots, dark legs, a big banded tail lying on the snow at its side. One window card, the same ink + eye
// style as the people. blow 0..1 = the shout blows all its fur back (to screen-right). RULES: closed mouth only; the tail lies LOW and wide; paws = one dark front with two toes; lean = it tips over sideways about its base.
import { Pen, mul } from "../bridge/toon";
import { KE_PAL as P, cycSin, hash2 } from "./story";
import { P2, UM, HEAD_K, local, thru, rgba, glow, cl01, WHITE } from "./cast_ke_kit";
import { eye } from "./cast_ke_head";
import { Act } from "./cast_ke_act";
export type PandaS = { o: Act; f: number; lt: number; br: number };
const M = (m: number) => m * UM, U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
export const PANDA_FACE = 0.36;
export const pandaState = (o: Act, f: number, lt: number): PandaS => ({ o, f: o.blow > 0.02 ? f : 0, lt, br: 0.004 * cycSin(f, 1, 0.3) });
const foot = (s: PandaS): P2 => U(0, s.o.hop);
export const pandaT = (s: PandaS, q: P2): P2 => { const o = foot(s), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy, c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
export const pandaPts = (s: PandaS): P2[] => [U(-0.27, -0.03), U(0.46, -0.03), U(-0.27, 0.66), U(0.46, 0.66)].map((q) => pandaT(s, q));
/** the face centre (card units) */
export const pandaFace = (s: PandaS): P2 => pandaT(s, U(0.03 * s.o.turn, PANDA_FACE + s.o.neck));
/** a fluffy closed outline: every other point bulges (soft jags); blown: the lee side streams out in long soft locks */
const fluffy = (q: P2[], amp: number, bl: number, f: number, cx: number, n0 = 3): P2[] => q.map(([x, y], i) => { const j = i % n0 === 1 ? 1 : i % n0 === 2 ? 0.35 : 0, a = q[(i + q.length - 1) % q.length], b = q[(i + 1) % q.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l, lee = cl01((x - cx) / M(0.16)), wv = 1 + 0.3 * Math.sin(f * 1.3 + i * 0.9); return [x + nx * M(amp) * j * (1 - 0.7 * bl) + bl * M(0.012 + 0.062 * lee * j) * wv, y + ny * M(amp) * j * (1 - 0.7 * bl) - bl * M(0.012) * j * lee]; });
const rims = (p: Pen, q: P2[], w: number, lt: number, rimC: string) => p.clip(q, () => { const g = p.g, dx = Math.cos(lt), dy = Math.sin(lt); for (const [k, c, a] of [[1, rimC, 0.8], [-0.75, "#fff6da", 0.7]] as [number, string, number][]) { g.beginPath(); for (const [ox, oy] of [[0, 0], [dx * w * k, dy * w * 0.8 * k]]) { q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(c, a); g.fill("evenodd"); } });
const spl = (hp: [number, number][], m = 6): [number, number][] => { const cr = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), o: [number, number][] = []; for (let i = 0; i < hp.length - 1; i++) { const A = hp[Math.max(0, i - 1)], B = hp[i], C = hp[i + 1], D = hp[Math.min(hp.length - 1, i + 2)]; for (let j = 0; j < m; j++) o.push([cr(A[0], B[0], C[0], D[0], j / m), cr(A[1], B[1], C[1], D[1], j / m)]); } o.push(hp[hp.length - 1]); return o; };
export const drawPanda = (p: Pen, s: PandaS, rimC = "#ffd89a") => {
  const o = s.o, g = p.g, T = o.turn, bl = o.blow, fo = foot(s), olS = p.ol, sw = o.hl; p.ol = 5;
  g.save(); g.translate(fo[0], fo[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round"; const dk = mul(P.panda, [0.72, 0.6, 0.72]);
  // THE TAIL: big, banded, it comes from behind and lies on the snow at the right
  { const n = 34, c: P2[] = []; for (let i = 0; i <= n; i++) { const u = i / n; c.push(U(0.05 + 0.33 * u + 0.012 * sw * u, 0.075 + 0.012 * Math.sin(u * 2.6) + 0.03 * u * u + 0.03 * bl * u)); }
    const wd = (u: number) => M(0.05 + 0.036 * Math.sin(Math.PI * Math.min(1, 0.1 + 0.8 * u))) * Math.pow(Math.max(0, 1 - Math.pow(u, 7)), 0.5), A: P2[] = [], B: P2[] = []; for (let i = 0; i <= n; i++) { const d = c[Math.min(n, i + 1)], e = c[Math.max(0, i - 1)], l = Math.hypot(d[0] - e[0], d[1] - e[1]) || 1, nx = -(d[1] - e[1]) / l, ny = (d[0] - e[0]) / l, z = 1 + (i % 3 === 1 ? 0.13 : 0), w = wd(i / n) * z, sh = i % 3 === 1 ? M(0.008 + 0.02 * bl) : 0; A.push([c[i][0] + nx * w + sh, c[i][1] + ny * w]); B.push([c[i][0] - nx * w + sh, c[i][1] - ny * w]); }
    const Q = [...A, ...B.slice().reverse()]; p.shadedFill(Q, P.panda, dk, s.lt, M(0.24), 0.3); p.clip(Q, () => { for (const [i0, i1, col] of [[7, 11, P.cream], [15, 19, P.cream], [23, 27, P.cream], [30, 34, P.pandaLeg]] as [number, number, string][]) { const q: P2[] = []; for (let i = i0; i <= i1; i++) q.push([A[i][0], A[i][1] - 20]); for (let i = i1; i >= i0; i--) q.push([B[i][0], B[i][1] + 20]); const z = q.map(([x, y], k): P2 => [x + (k % 2 ? 6 : -5), y]); p.poly(z, rgba(col, col === P.cream ? 0.9 : 1), 0); } const h = c[16]; const gr = g.createLinearGradient(0, h[1] - M(0.02), 0, h[1] + M(0.09)); gr.addColorStop(0, rgba("#4a1430", 0)); gr.addColorStop(1, rgba("#4a1430", 0.55)); g.fillStyle = gr; g.fillRect(c[0][0] - 80, h[1] - M(0.1), M(0.6), M(0.25)); }); rims(p, Q, 8, s.lt, rimC); p.poly(Q, null, 5.4); }
  // THE BODY: a wide soft pear; dark belly and legs
  { const raw: P2[] = Array.from({ length: 96 }, (_, i) => { const a = (i / 96) * Math.PI * 2, c = Math.cos(a), n = Math.sin(a), w = 0.166 * (1 - 0.16 * n); return U(w * Math.sign(c) * Math.pow(Math.abs(c), 0.84) - 0.01 * T, 0.152 + s.br + 0.152 * Math.sign(n) * Math.pow(Math.abs(n), n < 0 ? 0.62 : 1)); });
    const body = fluffy(raw, 0.01, bl, s.f, 300); p.shadedFill(body, P.panda, dk, s.lt, M(0.18), 0.35); p.clip(body, () => {
      const bx = 0.016 * T, belly = spl([[-0.1, 0.32], [-0.112, 0.2], [-0.122, 0.09], [-0.108, -0.02], [0.108, -0.02], [0.122, 0.09], [0.112, 0.2], [0.1, 0.32]]).map(([x, y], i): P2 => U(x + bx + (i % 2 ? 0.004 : -0.004), y)); p.poly(belly, P.pandaLeg, 0); const h = U(bx - 0.02, 0.17); glow(p, h[0], h[1], M(0.1), "#8a4a62", 0.5);
      for (const sd of [-1, 1]) { const q = U(sd * 0.068 + bx, 0.02); p.ell(q[0], q[1], M(0.066), M(0.036), "#6a3048", 5); p.ell(q[0] - M(0.02), q[1] - M(0.014), M(0.022), M(0.008), rgba("#c08aa0", 0.6), 0); }
      const n = U(0, 0.29), gr = g.createRadialGradient(n[0], n[1], 0, n[0], n[1], M(0.17)); gr.addColorStop(0, rgba("#3a0f28", 0.65)); gr.addColorStop(1, rgba("#3a0f28", 0)); g.fillStyle = gr; g.fillRect(n[0] - M(0.25), n[1] - M(0.25), M(0.5), M(0.5));
      for (let i = 0; i < 16; i++) { const sd = i % 2 ? 1 : -1, q = U(sd * (0.13 + 0.03 * hash2(i, 1)), 0.05 + 0.2 * hash2(i, 2)); p.stroke([q, [q[0] + sd * 5 + bl * 14, q[1] + 11 * (1 - bl)]], 4, rgba(P.pandaDk, 0.6)); }
    }); rims(p, body, 9, s.lt, rimC); p.poly(body, null, 5.6); }
  // ---- THE HEAD
  const h0 = U(0.03 * T + 0.2 * o.bend, PANDA_FACE + o.neck + s.br); g.translate(h0[0], h0[1]); g.rotate(o.tilt); const X = (x: number, y: number): P2 => [M(x), -M(y)], fc = 0.03 * T;
  // ears: wide, round, white with a rust middle; blown back they lie flat to the right
  for (const sd of [-1, 1]) { const k = 1 - 0.22 * cl01(sd * T), r = X(sd * 0.128 - 0.018 * T + 0.012 * bl, 0.108 + 0.01 * o.hy - 0.018 * bl); local(p, r[0], r[1], sd * 0.5 + 0.5 * sw + 0.62 * bl, () => { const q = spl([[-0.062, -0.03], [-0.066, 0.03], [-0.034, 0.078], [0, 0.088], [0.034, 0.078], [0.066, 0.03], [0.062, -0.03]]).map(([x, y], i): P2 => X(x * k * (i % 3 === 1 ? 1.06 : 1), y * (1 - 0.15 * bl) * (i % 3 === 1 ? 1.05 : 1))); p.shadedFill(q, P.cream, "#d8a8a0", s.lt, M(0.08), 0.35); const q2 = spl([[-0.034, -0.03], [-0.038, 0.018], [-0.018, 0.052], [0, 0.058], [0.018, 0.052], [0.038, 0.018], [0.034, -0.03]]).map(([x, y]): P2 => X(x * k, y)); p.poly(q2, P.pandaDk, 0); p.poly(q, null, 5.2); }); }
  const half = spl([[0, 0.142], [0.07, 0.136], [0.13, 0.104], [0.166, 0.05], [0.184, -0.008], [0.193, -0.05], [0.162, -0.076], [0.138, -0.106], [0.08, -0.132], [0, -0.14]], 7), raw: P2[] = [...half.map(([x, y]) => X(x * (1 - 0.06 * T) + fc * 0.4, y)), ...half.slice(1, -1).reverse().map(([x, y]) => X(-x * (1 + 0.06 * T) + fc * 0.4, y))], head = fluffy(raw, 0.007, bl, s.f + 3, 0, 4);
  p.shadedFill(head, P.panda, mul(P.panda, [0.8, 0.62, 0.66]), s.lt, M(0.18), 0.35);
  const an = (u: number) => Math.asin(Math.max(-0.98, Math.min(0.98, u))) + 0.5 * T, fx = (u: number) => fc * 0.5 + Math.sin(an(u)) * 0.165 + 0.006 * bl, sx = (u: number) => Math.max(0.6, Math.min(1.1, Math.cos(an(u)) / Math.cos(Math.asin(u)))), py = -0.014 * o.pitch;
  p.clip(head, () => {
    const c0 = X(-0.04, 0.12); glow(p, c0[0], c0[1], M(0.12), P.pandaHi, 0.75);
    // white cheeks, white brow spots, the rust stripe from the eye down between cheek and muzzle
    for (const sd of [-1, 1]) { const c = X(fx(sd * 0.86), -0.048 + py), k = sx(sd * 0.8); p.ell(c[0], c[1], M(0.062) * k, M(0.066), P.cream, 0, 0, 360, sd * -18); const b = X(fx(sd * 0.42), 0.075 + py); p.ell(b[0], b[1], M(0.04) * k, M(0.022), P.cream, 0, 0, 360, sd * 16); }
    { const c = X(fx(0), -0.078 + py); p.ell(c[0], c[1], M(0.076), M(0.062), P.cream, 0); const d = X(fx(0), -0.032 + py); p.ell(d[0], d[1], M(0.034), M(0.04), P.cream, 0); }
    for (const sd of [-1, 1]) { const c = X(fx(sd * 0.8), -0.062 + py); glow(p, c[0], c[1], M(0.05), "#ff6f7c", 0.3 + 0.55 * o.blush); }
    for (let i = 0; i < 18; i++) { const x = -0.13 + 0.26 * hash2(i, 5), q = X(x, 0.118 - 1.7 * x * x - 0.03 * hash2(i, 6)); p.stroke([q, [q[0] + 4 + bl * 16, q[1] - 9 * (1 - bl)]], 4, rgba(P.pandaDk, 0.5)); }
  }); rims(p, head, 8, s.lt, rimC); p.poly(head, null, 5.8);
  for (const [sd, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) { const ek = 1.12 * (1 + 0.24 * Math.min(1.2, o.eyeK)), c = X(fx(sd * 0.44), 0.008 + py); local(p, c[0], c[1], 0, () => eye(p, o, lid, 1, P.pandaHi, o.pupil), HEAD_K * ek * sx(sd * 0.44), HEAD_K * ek); const y = c[1] - M(0.063 + 0.0011 * o.brow + 0.014 * o.eyeK), b = M(0.022), fl = o.brow < 0 ? 0 : 3; p.stroke(thru([c[0] - b, y + fl], [c[0], y - M(0.003 * (fl + 0.5))], [c[0] + b, y + fl], 8), 9, P.pandaDk); }
  // nose + mouth (a flat line, a crooked corner, a small dark o)
  { const n = X(fx(0) + 0.012 * T, -0.05 + py), m: P2 = [n[0], n[1] + M(0.036)], k = cl01(o.mk), nq: P2[] = [...thru([n[0] - M(0.024), n[1] - M(0.006)], [n[0], n[1] - M(0.015)], [n[0] + M(0.024), n[1] - M(0.006)], 10), ...thru([n[0] + M(0.016), n[1] + M(0.008)], [n[0], n[1] + M(0.017)], [n[0] - M(0.016), n[1] + M(0.008)], 10)];
    if (o.mouth === "o") p.ell(m[0], m[1] + 3, M(0.013 + 0.007 * k), M(0.014 + 0.009 * k), P.oMouth, 5);
    else if (o.mouth === "wobble") { const q: P2[] = []; for (let i = 0; i <= 20; i++) { const u = (i / 20) * 2 - 1; q.push([m[0] + u * M(0.036), m[1] + 4 * Math.sin(u * 6 + s.f)]); } p.stroke(q, 6.4); }
    else if (o.mouth === "half") p.stroke(thru([m[0] - M(0.03), m[1] + 3], [m[0] + M(0.012), m[1] + 5], [m[0] + M(0.042), m[1] - M(0.016) * k], 12), 6.6);
    else if (o.mouth === "flat" || o.mouth === "purse") p.stroke([[m[0] - M(0.028), m[1] + 2], [m[0] + M(0.028), m[1] + 2]], 6.6);
    else p.stroke(thru([m[0] - M(0.036), m[1] - 5], [m[0], m[1] + M(0.014 + 0.01 * k)], [m[0] + M(0.036), m[1] - 5], 14), 6.6);
    p.poly(nq, "#33162a", 4.6); p.ell(n[0] - M(0.008), n[1] - M(0.005), M(0.007), M(0.0032), rgba(WHITE, 0.9), 0); }
  g.restore(); p.ol = olS;
};
