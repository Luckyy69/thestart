// OWNER: agent c (cast). THE GOAT of "Cheese", the star: one small round white goat (0.7 m) with caramel ears, forelock and one caramel eye patch, drawn on one window card, the same ink + eye style as BEAN and
// PAL. It stands on a solid thing (boulder / bank / slab) and turns on the spot: every feature slides round the head with `turn`. fat 0..1 = the letters inside (0 = a slim kid, 1 = round as a ball);
// chew = slow round jaw circles, one per beat of the music (Act.jaw), the lump wanders from cheek to cheek; cheek = full cheeks.
// IT READS AS A GOAT: long soft FLOPPY ears, two short horns swept BACK over the crown, a clear little chin beard, a smooth wide face with a broad muzzle, silky hair (no wool curls).
// RULES: horns lie close to the head, never upright; closed mouth only, no tongue, no udder, no visible tail; the legs are hidden in the hair (low hooves peek out); the neckerchief is a flat band, no badge.
import { Pen, INK, mul } from "../bridge/toon";
import { CE_PAL as P, cycSin } from "./story";
import { P2, UM, HEAD_K, local, thru, rgba, glow, cl01, sm } from "./cast_ce_kit";
import { eye } from "./cast_ce_head";
import { Act } from "./cast_ce_act";
export type GoatS = { o: Act; f: number; lt: number; br: number };
const CAR = "#d9925a", CAR_DK = "#a9643c", CAR_HI = "#f0b581", MUZ = "#ffe4cd";
const M = (m: number) => m * UM;
/** metres about its feet (x right, y up) -> card units */
const U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
/** its face centre above its feet (m) */
export const GOAT_FACE = 0.46;
export const goatState = (o: Act, f: number, lt: number): GoatS => ({ o, f, lt, br: 0.004 * cycSin(f, 1, 0.7) });
const foot = (s: GoatS): P2 => U(0, s.o.hop);
/** the whole-body affine about its feet */
export const goatT = (s: GoatS, q: P2): P2 => { const o = foot(s), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy, c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
export const goatPts = (_s: GoatS): P2[] => [U(-0.4, -0.04), U(0.4, 0.86), U(-0.4, 0.86), U(0.4, -0.04)].map((q) => goatT(_s, q));
/** (the head rides a little higher on the ball) */
export const faceU = (s: GoatS): P2 => U(0.05 * s.o.turn, GOAT_FACE + 0.05 * cl01(s.o.fat) + s.o.neck);
export const drawGoat = (p: Pen, s: GoatS, rimC = "#ffd89a") => {
  const o = s.o, g = p.g, T = o.turn, fo = foot(s), olS = p.ol, F = cl01(o.fat), sw = o.hl; p.ol = 5;
  const HD: [number, number, number] = [0.8, 0.78, 0.93], hd = mul(P.goat, HD), dx = Math.cos(s.lt), dy = Math.sin(s.lt);
  /** the place's back light along the far edge + a thin cream edge on the key side */
  const rims = (q: P2[], w: number) => p.clip(q, () => { for (const [k, c, a] of [[1, rimC, 0.85], [-0.7, "#ffffff", 0.7]] as [number, string, number][]) { g.beginPath(); for (const [ox, oy] of [[0, 0], [dx * w * k, dy * w * 0.8 * k]]) { q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(c, a); g.fill("evenodd"); } });
  g.save(); g.translate(fo[0], fo[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  // the low hooves, half hidden in the hair
  for (const x of [-0.135, 0.135, -0.055, 0.055]) { const q = U(x * (0.86 + 0.3 * F) + 0.01 * T, 0.028); p.ell(q[0], q[1], M(0.042), M(0.032), P.hoof, 4.5); p.ell(q[0] - 4, q[1] - 4, M(0.016), M(0.008), rgba("#ffffff", 0.3), 0); }
  // THE BODY: a smooth silky ball with a skirt of long soft locks; every letter makes it rounder; it lags behind every hop
  const wob = 1 + (0.03 + 0.09 * F) * -o.hy, rx = (0.212 + 0.098 * F) * wob, ry = (0.2 + 0.105 * F) / wob, by = 0.045 + ry, cx = -0.03 * T + 0.05 * sw * (0.4 + F);
  const body: P2[] = Array.from({ length: 220 }, (_, i) => {
    const a = (i / 220) * Math.PI * 2, c = Math.cos(a), n = Math.sin(a), low = sm((-n + 0.35) / 1.0), lk = Math.pow(Math.abs(Math.sin(a * 9 + 0.35)), 0.7);   // (the locks fade out toward the smooth back)
    const r = 1 + 0.055 * low * (lk - 0.45) + 0.012 * Math.sin(a * 5 + 1); return U(cx + rx * r * Math.sign(c) * Math.pow(Math.abs(c), 0.94), by + ry * r * n);
  });
  p.shadedFill(body, P.goat, hd, s.lt, M(rx), 0.32, 0.95, 1.3);
  p.clip(body, () => {
    const b = U(cx, by - ry * 1.02), gr = g.createRadialGradient(b[0], b[1], 0, b[0], b[1], M(rx * 0.95)); gr.addColorStop(0, rgba("#a99bd0", 0.55)); gr.addColorStop(1, rgba("#a99bd0", 0)); g.fillStyle = gr; g.fillRect(b[0] - M(0.5), b[1] - M(0.5), M(1), M(0.7));
    // the head's soft shadow on the chest
    const h = U(cx, by + ry * 0.75), g2 = g.createRadialGradient(h[0], h[1], 0, h[0], h[1], M(0.2)); g2.addColorStop(0, rgba("#7d6cae", 0.55)); g2.addColorStop(1, rgba("#7d6cae", 0)); g.fillStyle = g2; g.fillRect(h[0] - M(0.3), h[1] - M(0.3), M(0.6), M(0.6));
    // a few long silky strands on the flanks, following the round form
    for (const sd of [-1, 1]) for (let j = 0; j < 4; j++) { const u = 0.5 + 0.13 * j, y0 = by + ry * (0.38 - 0.24 * j), x0 = cx + sd * rx * u; p.stroke(thru(U(x0, y0), U(x0 + sd * rx * 0.06, y0 - ry * 0.16), U(x0 - sd * rx * 0.02, y0 - ry * 0.34), 10), 4, rgba("#b3a6d2", 0.75)); }
    if (F > 0.3) { const q = U(cx - 0.33 * rx, by + 0.12 * ry); p.ell(q[0], q[1], M(rx * 0.2), M(ry * 0.12), rgba("#ffffff", 0.5 * F), 0, 0, 360, -28); }   // (the tight shine of a full belly)
  });
  rims(body, 9); p.inkRing(body, 6, 6, 0.4);
  // ---- the head
  const h0 = faceU(s); g.translate(h0[0] + M(0.3 * o.bend), h0[1]); g.rotate(o.tilt * 0.9); const X = (x: number, y: number): P2 => [M(x), -M(y)];
  const ch = Math.min(1.25, o.cheek), jw = o.chew, ja = o.jaw, jx = 0.017 * jw * Math.sin(ja), jy = -0.006 * jw + 0.012 * jw * Math.cos(ja), side = Math.sin(ja) * jw;
  /** how full each cheek is (the lump wanders) */
  const cs = (sd: number) => ch * (1 + 0.45 * sd * side);
  // the neckerchief: a flat soft band under the chin (it gets tight)
  { const w = 0.135 + 0.05 * F, q: P2[] = [...thru(X(-w, -0.095), X(0, -0.2), X(w, -0.095), 14), ...thru(X(w - 0.012, -0.152), X(0, -0.262), X(-w + 0.012, -0.152), 14)]; p.poly(q, P.scarf, 0); p.clip(q, () => { const a = X(0, -0.262); p.ell(a[0], a[1], M(0.17), M(0.035), P.scarfDk, 0); }); p.poly(q, null, 5); }
  // THE EARS: long soft leaves: out from the head, then they flop down; they swing late and flap in a hop
  for (const sd of [-1, 1]) {
    const nr = 1 - 0.34 * cl01(sd * T), r0 = X(sd * 0.142 * (1 - 0.12 * cl01(sd * T)) + 0.02 * T, 0.062), up = 0.55 * o.hy + 0.05 * jw * Math.cos(ja + 0.8), L = M(0.182) * nr;
    local(p, r0[0], r0[1], sd * (0.4 - 0.35 * up) + sw * 0.8, () => {
      const cen = (u: number): P2 => [sd * L * (u * 1.02 - 0.2 * u * u), M(-0.012 * Math.sin(u * Math.PI) + (0.098 - 0.07 * up) * u * u)], wd = (u: number) => M(0.021 + 0.021 * Math.sin(Math.min(1, u * 1.12) * Math.PI * 0.86)) * Math.sqrt(Math.max(0, 1 - Math.pow(u, 7)));
      const ring = (k: number, u0: number, u1: number): P2[] => { const a: P2[] = [], b: P2[] = []; for (let i = 0; i <= 18; i++) { const u = u0 + ((u1 - u0) * i) / 18, c = cen(u), d = cen(Math.min(1, u + 0.02)), e = cen(Math.max(0, u - 0.02)), l = Math.hypot(d[0] - e[0], d[1] - e[1]) || 1, n: P2 = [-(d[1] - e[1]) / l, (d[0] - e[0]) / l], w = wd(u) * k * (k < 1 ? Math.sin((i / 18) * Math.PI) * 0.4 + 0.6 : 1); a.push([c[0] + n[0] * w, c[1] + n[1] * w]); b.push([c[0] - n[0] * w, c[1] - n[1] * w]); } return [...a, ...b.reverse()]; };
      const q = ring(1, 0, 1); p.poly(q, CAR, 0); p.clip(q, () => p.poly(q.map(([x, y]) => [x + 3, y + 9] as P2), rgba(CAR_DK, 0.45), 0)); p.poly(ring(0.52, 0.16, 0.86), rgba("#ffb3a8", 0.9), 0); p.poly(q, null, 5);
    });
  }
  // THE HORNS: two short thick tapered horns, swept back over the crown: up a little, then out and down again
  for (const sd of [-1, 1]) {
    const k = 1 - 0.32 * cl01(sd * T), x = (u: number) => u * k + 0.045 * T, A = X(x(sd * 0.052), 0.118), K = X(x(sd * 0.082), 0.193), B = X(x(sd * 0.158), 0.186), c = thru(A, K, B, 20), a: P2[] = [], b: P2[] = [];
    c.forEach((q, i) => { const d = c[Math.min(20, i + 1)], e = c[Math.max(0, i - 1)], l = Math.hypot(d[0] - e[0], d[1] - e[1]) || 1, w = M(0.0265 - 0.0165 * (i / 20)) * (i === 20 ? 0.55 : 1); a.push([q[0] - ((d[1] - e[1]) / l) * w, q[1] + ((d[0] - e[0]) / l) * w]); b.push([q[0] + ((d[1] - e[1]) / l) * w, q[1] - ((d[0] - e[0]) / l) * w]); });
    const tip: P2 = [c[20][0] + (c[20][0] - c[19][0]) * 0.9, c[20][1] + (c[20][1] - c[19][1]) * 0.9], q: P2[] = [...a, tip, ...b.reverse()]; p.poly(q, P.horn, 0); p.clip(q, () => { p.stroke(c.map(([u, v]) => [u - 2, v - 7] as P2), 7, rgba("#fff0d8", 0.75)); for (const i of [5, 9, 13]) p.stroke([a[i], [c[i][0] + sd * 3, c[i][1]], b[20 - i]], 4, rgba(P.hornDk, 0.85)); }); p.poly(q, null, 5);
  }
  // THE BEARD (behind the chin line): ONE soft pointed tuft, a little curl at its tip, swinging along with the jaw
  const fc = 0.03 * T;
  { const c = X(fc * 1.3 + jx * 1.1, -0.125 + jy), k = sw * 26 + side * 7 + 7, q: P2[] = [[c[0] - M(0.06), c[1] - 14], ...thru([c[0] - M(0.06), c[1] + M(0.01)], [c[0] - M(0.052) + k * 0.2, c[1] + M(0.056)], [c[0] - M(0.004) + k * 0.8, c[1] + M(0.098)], 12), ...thru([c[0] + M(0.008) + k, c[1] + M(0.104)], [c[0] + M(0.02) + k * 1.4, c[1] + M(0.1)], [c[0] + M(0.024) + k * 1.4, c[1] + M(0.088)], 6), ...thru([c[0] + M(0.024) + k * 1.2, c[1] + M(0.084)], [c[0] + M(0.052) + k * 0.2, c[1] + M(0.048)], [c[0] + M(0.058), c[1] + M(0.01)], 10), [c[0] + M(0.06), c[1] - 14]];
    p.poly(q, CAR_HI, 0); p.clip(q, () => { p.ell(c[0], c[1] - 4, M(0.085), M(0.036), rgba(CAR_DK, 0.7), 0); p.poly(q.map(([x, y]) => [x + 9, y + 7] as P2), rgba(CAR, 0.55), 0); p.stroke(thru([c[0] - M(0.006), c[1] + M(0.05)], [c[0] + k * 0.4, c[1] + M(0.066)], [c[0] + M(0.008) + k * 0.8, c[1] + M(0.084)], 8), 4, rgba(CAR_DK, 0.65)); }); p.poly(q, null, 5); }
  // THE HEAD: a smooth wide form, broad at the cheeks; the jaw slides along when it chews
  const head: P2[] = Array.from({ length: 120 }, (_, i) => { const a = (i / 120) * Math.PI * 2, c = Math.cos(a), n = Math.sin(a), y = 0.15 * n - 0.003, k = Math.exp(-(((y + 0.062) / 0.052) ** 2)), lo = cl01(-n * 1.4); return X(fc + (0.15 * Math.sign(c) * Math.pow(Math.abs(c), 0.86)) + Math.sign(c) * (0.01 + 0.034 * cs(Math.sign(c))) * k + jx * lo, y + jy * lo); });
  p.shadedFill(head, P.goat, hd, s.lt, M(0.17), 0.35, 1.0, 1.3);
  const fx = (u: number) => fc + Math.sin(Math.asin(u) + 0.55 * T) * 0.132, sx = (u: number) => Math.max(0.55, Math.cos(Math.asin(u) + 0.55 * T) / Math.cos(Math.asin(u)));
  p.clip(head, () => {
    { const c = X(fx(0.56), 0.05); p.ell(c[0], c[1], M(0.075) * sx(0.56), M(0.088), CAR_HI, 0); p.ell(c[0] + 3, c[1] - 6, M(0.066) * sx(0.56), M(0.08), CAR, 0); }   // (the one caramel eye patch)
    { const c = X(fx(0) + jx * 0.7, -0.088 + jy * 0.8); p.ell(c[0], c[1], M(0.108), M(0.07), MUZ, 0); glow(p, c[0] - M(0.03), c[1] - M(0.03), M(0.06), "#ffffff", 0.7); }   // the broad muzzle
    for (const sd of [-1, 1]) { const q = cs(sd), c = X(fx(sd * 0.82) + sd * 0.012 * q, -0.052 + jy * 0.6); glow(p, c[0], c[1], M(0.05 + 0.016 * q), "#ff8a9c", 0.5 + 0.3 * q); if (q > 0.35) p.ell(c[0] - M(0.012), c[1] - M(0.02), M(0.014), M(0.008), rgba("#ffffff", 0.8 * cl01(q)), 0); }
  });
  rims(head, 7); p.inkRing(head, 6, 6, 0.4);
  // the inner fold of a full cheek
  for (const sd of [-1, 1]) { const q = cs(sd); if (q > 0.3) { const c = X(fx(sd * 0.82) + sd * 0.012 * q, -0.056 + jy * 0.6); p.stroke(thru([c[0] - sd * M(0.026), c[1] - M(0.03)], [c[0] - sd * M(0.043), c[1]], [c[0] - sd * M(0.026), c[1] + M(0.03)], 8), 4.6, rgba(INK, 0.6 * cl01(q))); } }
  for (const [sd, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) { const c = X(fx(sd * 0.52), 0.034 - 0.02 * o.pitch); local(p, c[0], c[1], 0, () => eye(p, o, lid, 1, sd > 0 ? CAR_HI : "#efe2ee"), HEAD_K * 0.86 * sx(sd * 0.52), HEAD_K * 0.86); const bv = o.brow + (sd < 0 ? o.bL : o.bR), y = c[1] - M(0.06 + 0.0011 * bv + 0.012 * o.big); p.stroke(thru([c[0] - M(0.024), y + 2 + (sd > 0 ? -2 : 2)], [c[0], y - M(0.009)], [c[0] + M(0.024), y + 2 + (sd > 0 ? 2 : -2)], 8), 8, sd > 0 ? CAR_DK : "#b3a3cc"); }
  // the soft nose, its little groove and the closed, very pleased mouth
  { const n = X(fx(0) + 0.6 * jx, -0.05 + 0.4 * jy), m = X(fx(0) + jx, -0.094 + jy), nq: P2[] = [...thru([n[0] - M(0.027), n[1] - M(0.006)], [n[0], n[1] - M(0.015)], [n[0] + M(0.027), n[1] - M(0.006)], 10), ...thru([n[0] + M(0.02), n[1] + M(0.008)], [n[0], n[1] + M(0.019)], [n[0] - M(0.02), n[1] + M(0.008)], 10)];
    p.stroke([[n[0], n[1] + M(0.014)], [m[0], m[1] + M(0.004)]], 4.4); p.poly(nq, P.nose, 4.4); p.ell(n[0] - M(0.009), n[1] - M(0.004), M(0.007), M(0.0035), rgba("#ffffff", 0.85), 0);
    const w = M(0.045 - 0.008 * cl01(ch)), d = M(0.015) * (1 - 0.45 * cl01(ch)), l = side * M(0.004); p.stroke([...thru([m[0] - w, m[1] - 3 + l], [m[0] - w * 0.5, m[1] + d], [m[0], m[1] + M(0.004)], 8), ...thru([m[0], m[1] + M(0.004)], [m[0] + w * 0.5, m[1] + d], [m[0] + w, m[1] - 3 - l], 8)], 6); }
  // the caramel forelock between the horns, falling to one side
  { const b = X(0.04 * T, 0.148), k = sw * 24, hy = o.hy * 10, q: P2[] = [[b[0] - M(0.052), b[1] + M(0.004)], ...thru([b[0] - M(0.045), b[1] - M(0.022)], [b[0], b[1] - M(0.038) - hy * 0.5], [b[0] + M(0.046), b[1] - M(0.02)], 10), ...thru([b[0] + M(0.055), b[1]], [b[0] + M(0.052) + k, b[1] + M(0.024) - hy], [b[0] + M(0.036) + k, b[1] + M(0.044) - hy], 6), [b[0] + M(0.02) + k * 0.4, b[1] + M(0.02)], ...thru([b[0] + M(0.016) + k * 0.5, b[1] + M(0.034)], [b[0] + M(0.008) + k, b[1] + M(0.052) - hy], [b[0] - M(0.006) + k * 0.7, b[1] + M(0.044) - hy], 6), [b[0] - M(0.014) + k * 0.3, b[1] + M(0.018)], ...thru([b[0] - M(0.022) + k * 0.5, b[1] + M(0.03)], [b[0] - M(0.034) + k * 0.7, b[1] + M(0.034) - hy], [b[0] - M(0.044) + k * 0.4, b[1] + M(0.024)], 6)];
    p.poly(q, CAR, 0); p.clip(q, () => p.stroke(thru([b[0] - M(0.03), b[1] - M(0.012)], [b[0], b[1] - M(0.024)], [b[0] + M(0.026), b[1] - M(0.012)], 8), 9, rgba(CAR_HI, 0.9))); p.poly(q, null, 4.8); }
  g.restore(); p.ol = olS;
};
