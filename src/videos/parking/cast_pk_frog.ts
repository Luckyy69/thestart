// OWNER: agent c (cast). THE FROG of "Parking" = THE MUSIC: small, VERY round, bright green (0.42 m), drawn on one window card with the same ink + eye style as BEAN and PAL. He stands on the boombox.
// RULES: closed smiles or a tiny round "o" only; no tongue; no long legs; no toes; the short arms stay flat against the sides (never a raised mitten); belly = one soft cream oval, no rings, no badge.
// THE FACE: eyes ride in two big domes (they grow with `eyeK`, look cross with `slant`, sparkle with `spark`); one wide line mouth (`smirk` pulls one corner up); feet tap one after the other (`ft`).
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
/** the upper body tilts + sways as one soft form over the feet */
export const frogUp = (s: FrogS, x: number, y: number): P2 => { const k = cl01((y - 0.08) / 0.26), a = 0.8 * s.o.tilt * k, dy = y - 0.12, sw = s.o.sway * (Math.sin(k * Math.PI * 0.75) - 0.35 * k); return U(x * Math.cos(a) + dy * Math.sin(a) + 0.3 * s.o.bend * k + sw, 0.12 + dy * Math.cos(a) - x * Math.sin(a)); };
export const frogT = (s: FrogS, q: P2): P2 => { const o = foot(s), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy, c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
export const frogPts = (s: FrogS): P2[] => [U(-0.34, -0.03), U(0.34, 0.54), U(-0.34, 0.54), U(0.34, -0.03)].map((q) => frogT(s, q));
export const drawFrog = (p: Pen, s: FrogS, rimC = "#ff9ad8", rim2 = "#fbffe0") => {
  const o = s.o, g = p.g, T = o.turn, fo = foot(s), olS = p.ol, ck = o.cheek, ek = o.eyeK; p.ol = 5;
  g.save(); g.translate(fo[0], fo[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  // two flat round feet; the tapping one tips up a little (never a leg)
  for (const sd of [-1, 1]) { const up = Math.max(0, sd * o.ft), q = U(sd * (0.115 + 0.012 * up) + 0.012 * T, 0.024 + 0.03 * up); local(p, q[0], q[1], -sd * 0.3 * up, () => { p.ell(0, 0, M(0.07), M(0.031), P.frogDk, 5); p.ell(-M(0.012), -M(0.01), M(0.034), M(0.01), rgba("#a8f06a", 0.55), 0); }); }
  // the eye domes (behind the body's outline: one silhouette), they lag behind a little
  const D = (sd: number): P2 => frogUp(s, sd * (0.1 + 0.014 * ek) * (1 - 0.12 * Math.abs(T)) + 0.05 * T + 0.07 * o.hl, 0.335 + 0.012 * ek + 0.026 * o.hy - 0.016 * o.pitch), dr = M(0.079 + 0.012 * ek);
  for (const sd of [-1, 1]) { const c = D(sd); p.ell(c[0], c[1], dr, dr, P.frog, 6); }
  // the round body + head in ONE shape: a soft bun, wider at the cheeks when he sulks / holds his breath
  const B = ring(84, (a) => { const y = 0.185 + 0.165 * Math.sin(a) + s.br * Math.max(0, Math.sin(a)), u = (y - 0.2) / 0.1; return frogUp(s, 0.215 * Math.cos(a) * (1 - 0.06 * Math.sin(a)) + 0.03 * ck * Math.exp(-u * u) * Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.6), y); });
  const edge = (pts: P2[], d: number, al: number, c2: string) => { const dx = Math.cos(s.lt) * d, dy = Math.sin(s.lt) * d * 0.7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(c2, al); g.fill("evenodd"); };
  p.shadedFill(B, P.frog, mul(P.frog, SH_CLOTH), s.lt, M(0.2), 0.32);
  p.clip(B, () => {
    // the belly: one soft cream oval with a gentle shade at its foot
    const c = frogUp(s, 0.05 * T, 0.078); g.save(); g.translate(c[0], c[1]); g.scale(1, 0.68); const bg = g.createLinearGradient(0, -M(0.14), 0, M(0.12)); bg.addColorStop(0, "#f4ffd0"); bg.addColorStop(1, "#c9ee86"); g.fillStyle = bg; g.beginPath(); g.arc(0, 0, M(0.148), 0, 7); g.fill(); g.restore();
    const h = frogUp(s, -0.1, 0.3); glow(p, h[0], h[1], M(0.11), "#f0ffb0", 0.75);
    // three soft darker freckles on the near shoulder (skin, not a pattern in a row)
    for (const [x, y, r] of [[0.13, 0.285, 0.012], [0.158, 0.262, 0.0085], [0.112, 0.312, 0.007]] as [number, number, number][]) { const q = frogUp(s, x + 0.02 * T, y); p.ell(q[0], q[1], M(r), M(r * 0.8), rgba(P.frogDk, 0.5), 0); }
    edge(B, -7, 0.6, rim2); edge(B, 10, 0.9, rimC);
  });
  p.inkRing(B, 6, 6, 0.4);
  for (const sd of [-1, 1]) { const c = D(sd); p.ell(c[0], c[1] + M(0.004), dr * 0.95, dr * 0.95, P.frog, 0); const hl: P2[] = []; for (let i = 0; i <= 10; i++) { const a = -2.75 + (i / 10) * 1.1; hl.push([c[0] + Math.cos(a) * dr * 0.86, c[1] + Math.sin(a) * dr * 0.86]); } p.stroke(hl, 6, rgba("#f0ffb0", 0.75)); }   // (the domes flow into the head: no line between)
  // the short arms: flat round flippers against his sides, swinging out a hand's width when he dances
  for (const sd of [-1, 1]) { const sw = 0.2 * cl01(o.hop * 8) + 0.12 * Math.max(0, o.hy) + 0.42 * Math.max(0, Math.min(1, sd < 0 ? o.fl[0] : o.fl[1])), q = frogUp(s, sd * (0.188 + 0.012 * ck) + 0.02 * T, 0.168); local(p, q[0], q[1], -sd * (0.18 + sw), () => { p.ell(sd * M(0.008), M(0.03), M(0.036), M(0.058), P.frog, 5); p.ell(sd * M(0.004) - M(0.006), M(0.02), M(0.018), M(0.034), rgba("#d0ff86", 0.7), 0); }); }
  // THE FACE slides round the head with the turn, up + down with the nod
  const fy = 0.205 - 0.02 * o.pitch, fx = (u: number) => Math.sin(Math.asin(u) + 0.62 * T) * 0.2, sx = (u: number) => Math.max(0.6, Math.cos(Math.asin(u) + 0.62 * T) / Math.cos(Math.asin(u)));
  for (const sd of [-1, 1]) { const c = frogUp(s, fx(sd * 0.7), fy); if (ck > 0.05) { glow(p, c[0], c[1], M(0.06), P.frogBlush, 0.6 * ck); p.ell(c[0] - M(0.008), c[1] - M(0.024), M(0.016), M(0.007), rgba(WHITE, 0.6 * ck), 0, 0, 360, -18); } p.ell(c[0], c[1], M(0.031) * sx(sd * 0.7), M(0.02), rgba(P.frogBlush, 0.55 + 0.35 * cl01(o.blush)), 0); }
  for (const [sd, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) {
    const c = D(sd), ex = c[0] + M(0.014 * T), ey = c[1] - M(0.002), k = HEAD_K * (1.06 + 0.12 * o.wide + 0.24 * ek), shut = lid > 0.8 && o.happy < 0.5;
    // (a peeking eye next to a happy shut one: `peek` opens only the left dome)
    const E = { ...o, happy: sd < 0 && o.peek > 0.5 ? 0 : o.happy, wide: Math.max(0.6, o.wide) };
    local(p, ex, ey, sd * 0.3 * o.slant, () => { eye(p, E, lid, o.spark, "#5fc428", o.pupil); if (o.spark > 0.3 && !shut && E.happy < 0.5) { p.dot(9 * (1 - sd * 0.1), -9, 4.2 * o.spark, WHITE); p.dot(-3, 11, 3 * o.spark, rgba(WHITE, 0.95)); } }, k, k);
    const bv = o.brow + (sd < 0 ? o.bL : o.bR), hurt = bv < -2 ? -bv : 0; if (hurt) { const cr = hurt * M(0.0016), yb = ey - M(0.05) * (1 + 0.2 * ek); p.stroke(thru([ex - M(0.045), yb + (sd > 0 ? cr : -cr * 0.3)], [ex, yb - M(0.006) + cr * 0.4], [ex + M(0.045), yb + (sd < 0 ? cr : -cr * 0.3)], 8), 12, "#2c7a22"); }
  }
  const m = frogUp(s, fx(0), fy), w = M(0.075) * sx(0), mk = cl01(o.mk), y = m[1], sm = o.smirk;
  if (o.mouth === "o" || o.mouth === "purse") p.ell(m[0], y + M(0.008), M(o.mouth === "o" ? 0.016 + 0.011 * mk : 0.013), M(o.mouth === "o" ? 0.018 + 0.015 * mk : 0.011), P.oMouth, 5);
  else {
    const gk = Math.min(1, 1.8 * mk), d = o.mouth === "grin" ? (0.045 + 0.012 * mk) * gk : o.mouth === "smile" ? 0.02 + 0.012 * mk : o.mouth === "frown" ? -0.018 - 0.012 * mk : 0.004, k = o.mouth === "grin" ? 1 + 0.3 * gk : o.mouth === "frown" ? 0.85 : 1;
    const A: P2 = [m[0] - w * k * (1 - 0.15 * sm), y - M(d) * 0.4 + M(0.012) * sm], Z: P2 = [m[0] + w * k * (1 + 0.1 * sm), y - M(d) * 0.4 - M(0.013) * sm], q: P2[] = [], c0 = y + M(d) * (o.mouth === "frown" ? 0.9 : 1.05);
    for (let i = 0; i <= 26; i++) { const u = i / 26, b = 4 * u * (1 - u), lin = A[1] + (Z[1] - A[1]) * (u * (1 - sm) + sm * Math.pow(u, 1.7)); q.push([A[0] + (Z[0] - A[0]) * u, lin + (c0 - y + M(d) * 0.4) * b * (1 - 0.45 * sm) + (o.mouth === "wobble" ? M(0.0055) * Math.sin(u * 16) : 0)]); }
    p.stroke(q, 9, INK);
    // round cheek corners close a real smile
    if ((o.mouth === "grin" && gk > 0.5) || sm > 0.4) for (const sd of sm > 0.4 ? [1] : [-1, 1]) { const e = sd < 0 ? A : Z; p.stroke(thru([e[0] - sd * M(0.003), e[1] - M(0.012)], [e[0] + sd * M(0.009), e[1] - M(0.004)], [e[0] + sd * M(0.008), e[1] + M(0.012)], 6), 6.5, INK); }
  }
  p.dot(m[0] - M(0.012) * sx(0), y - M(0.034), M(0.0045), P.frogDk); p.dot(m[0] + M(0.012) * sx(0), y - M(0.034), M(0.0045), P.frogDk);
  g.restore(); p.ol = olS;
};
