// OWNER: agent c (cast). THE GOAT of "Cheese": one small very round fluffy white goat (0.7 m), drawn on one window card, the same ink + eye style as BEAN and PAL. It stands on a solid thing (boulder / bank / slab)
// and turns on the spot: every feature slides round the head with `turn`. fat 0..1 = the letters inside (1 = round as a ball); chew = slow round jaw circles; cheek = full cheeks.
// RULES: short curved horns lying CLOSE to the head (curling back + down, never upright); closed mouth only, no tongue, no udder, no visible tail; the legs are hidden in fluff (four low hooves peek out);
// the neckerchief is a tiny flat round-cornered band, never a round badge.
import { Pen, INK, mul } from "../bridge/toon";
import { CE_PAL as P, cycSin } from "./story";
import { P2, UM, HEAD_K, local, thru, rgba, glow, cl01, WHITE } from "./cast_ce_kit";
import { eye } from "./cast_ce_head";
import { Act } from "./cast_ce_act";
export type GoatS = { o: Act; f: number; lt: number; br: number };
const M = (m: number) => m * UM;
/** metres about its feet (x right, y up) -> card units */
const U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
/** its face centre above its feet (m) */
export const GOAT_FACE = 0.46;
export const goatState = (o: Act, f: number, lt: number): GoatS => ({ o, f, lt, br: 0.004 * cycSin(f, 1, 0.7) });
const foot = (s: GoatS): P2 => U(0, s.o.hop);
/** the whole-body affine about its feet */
export const goatT = (s: GoatS, q: P2): P2 => { const o = foot(s), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy, c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
export const goatPts = (_s: GoatS): P2[] => [U(-0.42, -0.04), U(0.42, 0.82), U(-0.42, 0.82), U(0.42, -0.04)].map((q) => goatT(_s, q));
export const faceU = (s: GoatS): P2 => U(0.05 * s.o.turn, GOAT_FACE + s.o.neck);
/** a FLUFF outline: an oval whose edge is n soft round scallops */
const fluff = (cx: number, cy: number, rx: number, ry: number, n: number, k: number, ph = 0): P2[] => Array.from({ length: 160 }, (_, i) => { const a = (i / 160) * Math.PI * 2, r = 1 - k + k * 2 * Math.pow(Math.abs(Math.sin((a * n) / 2 + ph)), 0.75); return U(cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a)); });
export const drawGoat = (p: Pen, s: GoatS, rimC = "#ffd89a") => {
  const o = s.o, g = p.g, T = o.turn, fo = foot(s), olS = p.ol, F = cl01(o.fat), sw = o.hl; p.ol = 5;
  g.save(); g.translate(fo[0], fo[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  // the low hooves, half hidden in fluff
  for (const x of [-0.13, 0.13, -0.055, 0.055]) { const q = U(x * (1 + 0.25 * F) + 0.01 * T, 0.03); p.ell(q[0], q[1], M(0.042), M(0.034), P.hoof, 4.5); }
  // THE BODY: a ball of wool; every letter makes it rounder
  const rx = 0.25 + 0.12 * F, ry = 0.225 + 0.075 * F, by = 0.255 + 0.065 * F, body = fluff(-0.03 * T, by, rx, ry, 24, 0.028, 0.4), hd = mul(P.goat, [0.8, 0.78, 0.93]);
  p.shadedFill(body, P.goat, hd, s.lt, M(rx), 0.32); p.clip(body, () => { for (let r = 0; r < 3; r++) for (let i = -3; i <= 3; i++) { const a = U((i + (r % 2) * 0.5) * 0.085 - 0.03 * T, 0.3 + 0.1 * F - r * 0.085); p.stroke(thru([a[0] - M(0.028), a[1]], [a[0], a[1] + M(0.024)], [a[0] + M(0.028), a[1]], 8), 4, rgba("#b9aed2", 0.8)); } const dx = Math.cos(s.lt) * 9, dy = Math.sin(s.lt) * 6; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { body.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(rimC, 0.75); g.fill("evenodd"); }); p.inkRing(body, 6, 6, 0.4);
  // ---- the head
  const h0 = faceU(s); g.translate(h0[0] + M(0.3 * o.bend), h0[1]); g.rotate(o.tilt * 0.9); const X = (x: number, y: number): P2 => [M(x), -M(y)];
  // the tiny neckerchief: a flat soft band under the chin
  { const q: P2[] = [...thru(X(-0.15, -0.1), X(0, -0.2), X(0.15, -0.1), 14), ...thru(X(0.135, -0.155), X(0, -0.262), X(-0.135, -0.155), 14)]; p.poly(q, P.scarf, 5); }
  // ears: soft leaves out to the sides, swinging late
  for (const sd of [-1, 1]) { const near = 1 - 0.35 * cl01(sd * T), a = X(sd * 0.165 * near + 0.015 * T, 0.035); local(p, a[0], a[1], sd * (0.32 + 0.12 * o.cheek) + sw * 0.9 - sd * 0.35 * o.hy, () => { p.ell(sd * M(0.062) * near, 0, M(0.082) * near, M(0.043), P.goatFace, 5); p.ell(sd * M(0.066) * near, M(0.006), M(0.05) * near, M(0.022), rgba("#ff9aa8", 0.6), 0); }); }
  // horns: two short thick curls lying on the crown, tips turned back down toward the ears
  for (const sd of [-1, 1]) { const x = (u: number) => u * (1 - 0.3 * cl01(sd * T)) + 0.05 * T, c = thru(X(x(sd * 0.05), 0.145), X(x(sd * 0.085), 0.198), X(x(sd * 0.148), 0.2), 14); p.stroke(c, 25, INK); p.stroke(c, 16, P.horn); p.stroke(c.slice(2, 8).map(([a, b]) => [a - 1, b - 4] as P2), 5, rgba("#fff0d8", 0.7)); for (const i of [6, 9]) p.stroke([[c[i][0] - sd * 2, c[i][1] - 6], [c[i][0] + sd * 1, c[i][1] + 6]], 3.4, rgba(P.hornDk, 0.9)); }
  const local2 = (q: P2[]): P2[] => q.map(([x, y]) => [x - U(0, 0)[0], y - U(0, 0)[1]]), wool = local2(fluff(0.012 * T, 0.0, 0.18 + 0.012 * o.cheek, 0.17, 22, 0.026, 0.2)); p.shadedFill(wool, P.goat, hd, s.lt, M(0.19), 0.35); p.inkRing(wool, 6, 6, 0.4);
  // the wide kind face plate, cheeks full of cheese
  const ch = o.cheek, jw = o.chew, ja = s.f * 0.42, jx = 0.012 * jw * Math.sin(ja), jy = 0.009 * jw * Math.cos(ja), fc = 0.045 * T, plate: P2[] = Array.from({ length: 90 }, (_, i) => { const a = (i / 90) * Math.PI * 2, y = 0.125 * Math.sin(a), k = Math.exp(-(((y + 0.055) / 0.05) ** 2)); return X(fc + Math.cos(a) * 0.146 + Math.sign(Math.cos(a)) * 0.03 * ch * k + jx * cl01(-y * 9), y - 0.012 + jy * cl01(-y * 9)); });
  p.shadedFill(plate, P.goatFace, mul(P.goatFace, [0.93, 0.84, 0.88]), s.lt, M(0.15), 0.4); p.poly(plate, null, 4);
  const fx = (u: number) => fc + Math.sin(Math.asin(u) + 0.55 * T) * 0.12, sx = (u: number) => Math.max(0.55, Math.cos(Math.asin(u) + 0.55 * T) / Math.cos(Math.asin(u)));
  for (const sd of [-1, 1]) { const c = X(fx(sd * 0.8), -0.052 + jy); glow(p, c[0] + sd * M(0.012 * ch), c[1], M(0.05 + 0.014 * ch), "#ff8a9c", 0.45 + 0.3 * ch); if (ch > 0.2) p.stroke(thru([c[0] - sd * M(0.03), c[1] - M(0.028)], [c[0] - sd * M(0.041), c[1]], [c[0] - sd * M(0.03), c[1] + M(0.026)], 8), 4.4, rgba(INK, 0.55 * ch)); }
  for (const [sd, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) { const c = X(fx(sd * 0.52), 0.03 - 0.02 * o.pitch); local(p, c[0], c[1], 0, () => eye(p, o, lid, 1, "#f3d7bf"), HEAD_K * 0.8 * sx(sd * 0.52), HEAD_K * 0.8); const y = c[1] - M(0.058 + 0.0009 * (o.brow + (sd < 0 ? o.bL : o.bR))); p.stroke(thru([c[0] - M(0.022), y + 2], [c[0], y - M(0.007)], [c[0] + M(0.022), y + 2], 8), 7.5, "#a89ac4"); }
  { const n = X(fx(0) + 0.6 * jx, -0.035), m = X(fx(0) + jx, -0.072 + jy); p.ell(n[0], n[1], M(0.021), M(0.014), P.nose, 4); const w = M(0.032), d = M(0.014) * (1 - 0.5 * ch); p.stroke(thru([m[0] - w, m[1]], [m[0], m[1] + d], [m[0] + w, m[1]], 10), 6.5); }
  // the chin tuft (what makes it a goat): one short soft tuft, chewing along
  { const c = X(fc + jx, -0.128 + jy), q = thru([c[0] - M(0.052), c[1] - 5], [c[0] + sw * 10, c[1] + M(0.062)], [c[0] + M(0.052), c[1] - 5], 16); p.poly(q, P.goat, 0); p.stroke(q, 5); }
  // the woolly fringe between the horns
  { const q = local2(fluff(0.03 * T + 0.02 * sw, 0.128 + 0.006 * o.hy, 0.075, 0.046, 7, 0.08, 0.3)); p.poly(q, P.goat, 0); p.stroke(q.slice(80, 160), 4.5); void WHITE; }
  g.restore(); p.ol = olS;
};
