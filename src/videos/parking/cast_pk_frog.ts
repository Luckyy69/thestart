// OWNER: agent c (cast). THE FROG of "Parking" = THE MUSIC: small, VERY round, bright green (0.42 m), drawn on one window card with the same ink + eye style as BEAN and PAL. He stands on the boombox.
// RULES: closed smiles or a tiny round "o" only; no tongue; no long legs; no toes; the short arms stay flat against the sides (never a raised mitten); belly = one soft cream oval, no rings, no badge.
import { Pen, INK, mul } from "../bridge/toon";
import { PK_PAL as P, cycSin } from "./story";
import { P2, UM, HEAD_K, local, thru, rgba, glow, cl01, WHITE, SH_CLOTH } from "./cast_pk_kit";
import { eye } from "./cast_pk_head";
import { Act } from "./cast_pk_act";
export type FrogS = { o: Act; f: number; lt: number; br: number };
const M = (m: number) => m * UM;
/** metres about his feet (x right, y up) -> card units */
const U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
/** the face centre above his feet (m) */
export const FROG_FACE = 0.23;
const ring = (n: number, fn: (a: number) => P2): P2[] => Array.from({ length: n }, (_, i) => fn((i / n) * Math.PI * 2));
export const frogState = (o: Act, f: number, lt: number): FrogS => ({ o, f, lt, br: 0.004 * cycSin(f, 1, 0.7) });
const foot = (s: FrogS): P2 => U(0, s.o.hop);
/** the upper body tilts as one soft form over the feet */
export const frogUp = (s: FrogS, x: number, y: number): P2 => { const k = cl01((y - 0.08) / 0.26), a = 0.8 * s.o.tilt * k, dy = y - 0.12; return U(x * Math.cos(a) + dy * Math.sin(a) + 0.3 * s.o.bend * k, 0.12 + dy * Math.cos(a) - x * Math.sin(a)); };
export const frogT = (s: FrogS, q: P2): P2 => { const o = foot(s), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy, c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
export const frogPts = (s: FrogS): P2[] => [U(-0.32, -0.03), U(0.32, 0.52), U(-0.32, 0.52), U(0.32, -0.03)].map((q) => frogT(s, q));
export const drawFrog = (p: Pen, s: FrogS, rimC = "#ff9ad8") => {
  const o = s.o, g = p.g, T = o.turn, fo = foot(s), olS = p.ol, ck = o.cheek; p.ol = 5;
  g.save(); g.translate(fo[0], fo[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  // two flat round feet
  for (const sd of [-1, 1]) { const q = U(sd * 0.115 + 0.012 * T, 0.024); p.ell(q[0], q[1], M(0.066), M(0.03), P.frogDk, 5); }
  // the eye domes (behind the body's outline: one silhouette), they lag behind a little
  const D = (sd: number): P2 => frogUp(s, sd * 0.098 * (1 - 0.12 * Math.abs(T)) + 0.05 * T + 0.05 * o.hl, 0.335 + 0.02 * o.hy - 0.012 * o.pitch), dr = M(0.078);
  for (const sd of [-1, 1]) { const c = D(sd); p.ell(c[0], c[1], dr, dr, P.frog, 6); }
  // the round body + head in ONE shape: a soft bun, wider at the cheeks when he sulks
  const B = ring(72, (a) => { const y = 0.185 + 0.165 * Math.sin(a) + s.br * Math.max(0, Math.sin(a)), u = (y - 0.2) / 0.06; return frogUp(s, 0.215 * Math.cos(a) * (1 - 0.06 * Math.sin(a)) + 0.03 * ck * Math.exp(-u * u) * Math.sign(Math.cos(a)), y); });
  p.shadedFill(B, P.frog, mul(P.frog, SH_CLOTH), s.lt, M(0.2), 0.32);
  p.clip(B, () => { const c = U(0.05 * T, 0.075); g.save(); g.translate(c[0], c[1]); g.scale(1, 0.66); g.fillStyle = P.frogBelly; g.beginPath(); g.arc(0, 0, M(0.145), 0, 7); g.fill(); g.restore(); const h = frogUp(s, -0.1, 0.3); glow(p, h[0], h[1], M(0.1), "#e8ff9a", 0.6);
    for (const [d, al, c2] of [[-7, 0.5, "#fbffe0"], [8, 0.8, rimC]] as [number, number, string][]) { const dx = Math.cos(s.lt) * d, dy = Math.sin(s.lt) * d * 0.7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { B.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(c2, al); g.fill("evenodd"); } });
  p.inkRing(B, 6, 6, 0.4);
  for (const sd of [-1, 1]) { const c = D(sd); p.ell(c[0], c[1] + M(0.004), dr * 0.95, dr * 0.95, P.frog, 0); }   // (the domes flow into the head: no line between)
  // the short arms: flat round flippers against his sides, swinging out a hand's width when he dances
  const sw = 0.25 * cl01(o.hop * 8) + 0.12 * Math.max(0, o.hy);
  for (const sd of [-1, 1]) { const q = frogUp(s, sd * 0.188 + 0.02 * T, 0.16); local(p, q[0], q[1], -sd * (0.18 + sw), () => { p.ell(sd * M(0.008), M(0.03), M(0.034), M(0.058), P.frog, 5); p.ell(sd * M(0.004), M(0.02), M(0.02), M(0.036), rgba("#c8ff7a", 0.6), 0); }); }
  // THE FACE slides round the head with the turn
  const fx = (u: number) => Math.sin(Math.asin(u) + 0.62 * T) * 0.2, sx = (u: number) => Math.max(0.6, Math.cos(Math.asin(u) + 0.62 * T) / Math.cos(Math.asin(u)));
  for (const sd of [-1, 1]) { const c = frogUp(s, fx(sd * 0.7), 0.205); p.ell(c[0], c[1], M(0.03) * sx(sd * 0.7), M(0.02), rgba(P.frogBlush, 0.55 + 0.35 * cl01(o.blush)), 0); if (ck > 0.05) glow(p, c[0], c[1], M(0.05), P.frogBlush, 0.5 * ck); }
  for (const [sd, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) {
    const c = D(sd), ex = c[0] + M(0.014 * T), ey = c[1] - M(0.002); local(p, ex, ey, 0, () => eye(p, { ...o, wide: Math.max(0.6, o.wide) }, lid, 0, "#5fc428"), HEAD_K * (1.06 + 0.12 * o.wide), HEAD_K * (1.06 + 0.12 * o.wide));
    const bv = o.brow + (sd < 0 ? o.bL : o.bR); if (bv < -2) { const cr = -bv * M(0.0014); p.stroke(thru([ex - M(0.045), ey - M(0.05) + (sd > 0 ? cr : -cr * 0.3)], [ex, ey - M(0.056) + cr * 0.4], [ex + M(0.045), ey - M(0.05) + (sd < 0 ? cr : -cr * 0.3)], 8), 11, P.frogDk); }
  }
  const m = frogUp(s, fx(0), 0.205), w = M(0.075) * sx(0), mk = cl01(o.mk), y = m[1];
  if (o.mouth === "o" || o.mouth === "purse") p.ell(m[0], y + M(0.008), M(o.mouth === "o" ? 0.016 + 0.008 * mk : 0.013), M(o.mouth === "o" ? 0.018 + 0.01 * mk : 0.011), P.oMouth, 5);
  else { const d = o.mouth === "grin" ? 0.045 + 0.012 * mk : o.mouth === "smile" ? 0.028 : o.mouth === "frown" ? -0.024 : 0.004, k = o.mouth === "grin" ? 1.3 : o.mouth === "frown" ? 0.8 : 1; p.stroke(thru([m[0] - w * k, y - M(d) * 0.4], [m[0], y + M(d) * 0.7], [m[0] + w * k, y - M(d) * 0.4], 16), 9, INK); }
  p.dot(m[0] - M(0.012) * sx(0), y - M(0.034), M(0.0045), P.frogDk); p.dot(m[0] + M(0.012) * sx(0), y - M(0.034), M(0.0045), P.frogDk);
  void WHITE; g.restore(); p.ol = olS;
};
