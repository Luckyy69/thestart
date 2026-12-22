// OWNER: agent c (cast). THE RACCOON of "Photo": one simple round body (0.74 m) and a WIDE face with a dark mask, small round ears, tiny flat feet. NO visible tail, NO long arms (none at all).
// Every feature slides round his head with `turn`. star 0..1 = THE MOVIE STAR: sly half lids, one brow up, a perfect smile (one clean white crescent, no mouth interior).
import { Pen, mul } from "../bridge/toon";
import { EG_PAL as P, cycSin } from "./story";
import { P2, UM, local, thru, rgba, glow, cl01, lerp, WHITE, SH_CLOTH } from "./cast_ph_kit";
import { Act } from "./cast_ph_act";
export type RacS = { o: Act; f: number; lt: number; br: number };
const M = (m: number) => m * UM;
/** metres about his feet (x right, y up) -> card units */
const U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
/** his face centre above his feet, the head's half sizes (m) */
export const RAC_FACE = 0.46, RAC_RX = 0.265, RAC_RY = 0.2;
export const racState = (o: Act, f: number, lt: number): RacS => ({ o, f, lt, br: 0.004 * cycSin(f, 1, 0.7) });
const foot = (s: RacS): P2 => U(0, s.o.hop);
/** the head's own frame: tilt + bend about the neck */
export const racUp = (s: RacS, x: number, y: number): P2 => { const a = 0.85 * s.o.tilt, dy = y - 0.3; return U(x * Math.cos(a) + dy * Math.sin(a) + 0.28 * s.o.bend, 0.3 + dy * Math.cos(a) - x * Math.sin(a) + s.o.neck); };
export const racT = (s: RacS, q: P2): P2 => { const o = foot(s), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy, c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
export const racPts = (s: RacS): P2[] => [U(-0.36, -0.03), U(0.36, 0.84), U(-0.36, 0.84), U(0.36, -0.03)].map((q) => racT(s, q));
/** the fluffy cheeks: one soft bump low on each side (a raccoon, not a panda) */
const fluff = (a: number) => { const n = Math.sin(a) + 0.36; return Math.exp(-(n * n) / 0.045); };
const ring = (n: number, fn: (a: number) => P2): P2[] => Array.from({ length: n }, (_, i) => fn((i / n) * Math.PI * 2));
/** THE WET EYE: a big glossy dark ball in a white almond, two lights + a soft wet shine below; the lid = one round flap; shut = a light curve on the mask */
const racEye = (p: Pen, wide: number, happy: number, look: [number, number], lid: number, sd: number) => {
  if (lid > 0.8 || happy > 0.5) { const d = lid > 0.8 ? 0.012 : -0.016; p.stroke(thru([-M(0.036), 0], [0, M(d)], [M(0.036), 0], 12), 9, "#fff4f8"); return; }
  const rx = M(0.047), ry = M(0.043 + 0.013 * wide), E: P2[] = Array.from({ length: 44 }, (_, i) => { const a = (i / 44) * Math.PI * 2; return [Math.cos(a) * rx, Math.sin(a) * ry]; });
  p.poly(E, WHITE, 4.5); p.clip(E, () => {
    const r = M(0.034), x = look[0] * (rx - r) * 1.15, y = look[1] * (ry - r) * 1.1 + M(0.003); p.dot(x, y, r, "#2a1626"); p.ell(x, y + r * 0.45, r * 0.72, r * 0.42, "#8a4a6a", 0); p.ell(x, y + r * 0.1, r * 0.66, r * 0.42, "#2a1626", 0);
    p.dot(x - r * 0.34, y - r * 0.4, r * 0.38, WHITE); p.dot(x + r * 0.4, y + r * 0.3, r * 0.2, WHITE);
    if (lid > 0.04) { const yl = -ry + 2 * ry * lid; p.poly([[-rx * 1.2, -ry * 1.2], [rx * 1.2, -ry * 1.2], ...thru([rx * 1.2, yl + sd * 4], [0, yl + 5], [-rx * 1.2, yl - sd * 4], 10)], "#8a76a0", 5.5); }
  }); p.poly(E, null, 4.5);
};
export const drawRac = (p: Pen, s: RacS, rimC = "#ffd89a") => {
  const o = s.o, g = p.g, T = o.turn, fo = foot(s), olS = p.ol, st = cl01(o.star); p.ol = 5;
  g.save(); g.translate(fo[0], fo[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  const rim = (pts: P2[]) => p.clip(pts, () => { for (const [d, al, c] of [[-8, 0.5, "#fffaf0"], [8, 0.8, rimC]] as [number, number, string][]) { const dx = Math.cos(s.lt) * d, dy = Math.sin(s.lt) * d * 0.7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(c, al); g.fill("evenodd"); } });
  for (const sd of [-1, 1]) { const q = U(sd * 0.085 + 0.015 * T, 0.026); p.ell(q[0], q[1], M(0.06), M(0.032), P.racMask, 5); }
  // the round body + its cream front
  const B = ring(60, (a) => U(0.2 * Math.cos(a) * (1 - 0.1 * Math.sin(a)), 0.185 + 0.165 * Math.sin(a) + s.br)); p.shadedFill(B, P.racFur, mul(P.racFur, SH_CLOTH), s.lt, M(0.2), 0.32); p.clip(B, () => { const c = U(0.06 * T, 0.17); g.save(); g.translate(c[0], c[1]); g.scale(0.9, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, M(0.165)); q.addColorStop(0, P.racCream); q.addColorStop(0.55, rgba(P.racCream, 0.92)); q.addColorStop(1, rgba(P.racCream, 0)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, M(0.165), 0, 7); g.fill(); g.restore(); for (const [x, y] of [[-0.045, 0.2], [0.03, 0.175], [-0.012, 0.14]]) { const k = U(x + 0.06 * T, y); p.stroke(thru([k[0] - M(0.013), k[1] - 3], [k[0], k[1] + 5], [k[0] + M(0.013), k[1] - 3], 6), 4, rgba("#cdb4c4", 0.8)); } });   // (a soft fluffy bib, no hard oval) rim(B); p.inkRing(B, 6, 6, 0.4);
  // ears (behind the head, they lag)
  for (const sd of [-1, 1]) { const e = racUp(s, sd * 0.185 + 0.035 * T + 0.05 * o.hl, 0.625 + 0.02 * o.hy); p.ell(e[0], e[1], M(0.072), M(0.07), P.racFurDk, 5.5); p.ell(e[0] + M(0.008 * T), e[1] + M(0.012), M(0.038), M(0.036), "#ffb0a8", 0); }
  // the wide head: a soft superellipse, a little fuller at the cheeks
  const H = ring(96, (a) => { const c = Math.cos(a), n = Math.sin(a), e = 2 / 2.35; return racUp(s, Math.sign(c) * Math.pow(Math.abs(c), e) * RAC_RX * (1 - 0.07 * n) * (1 + 0.1 * fluff(a)) + 0.012 * T, RAC_FACE + Math.sign(n) * Math.pow(Math.abs(n), e) * RAC_RY + s.br); });
  p.shadedFill(H, P.racFur, mul(P.racFur, SH_CLOTH), s.lt, M(0.26), 0.32);
  const hc = racUp(s, 0, RAC_FACE), X = (u: number) => Math.sin(Math.asin(Math.max(-0.98, Math.min(0.98, u))) * 0.98 + 0.75 * T) * (RAC_RX - 0.012) + 0.012 * T, sx = (u: number) => Math.max(0.5, Math.min(1.1, Math.cos(Math.asin(u) + 0.75 * T) / Math.cos(Math.asin(u)))), py = -0.02 * o.pitch;
  p.clip(H, () => local(p, hc[0], hc[1], 0.85 * o.tilt, () => {
    const L = (x: number, y: number): P2 => [M(x), -M(y + py)];
    // cream brow band + cheeks, THE MASK (one shape: two round patches joined over the nose), the cream muzzle
    for (const sd of [-1, 1]) { const c = L(X(sd * 0.42), 0.075); p.ell(c[0], c[1], M(0.115) * sx(sd * 0.42), M(0.06), P.racCream, 0); const q = L(X(sd * 0.72), -0.085); p.ell(q[0], q[1], M(0.1) * sx(sd * 0.72), M(0.06), P.racCream, 0); }
    for (const sd of [-1, 1]) { const c = L(X(sd * 0.46), -0.004); p.ell(c[0], c[1], M(0.118) * sx(sd * 0.46), M(0.078), P.racMask, 0, 0, 360, sd * 14); } { const c = L(X(0), 0.012); p.ell(c[0], c[1], M(0.075), M(0.036), P.racMask, 0); }
    { const x = X(0) * 0.75; p.poly([...thru(L(x - 0.05, 0.215), L(x - 0.03, 0.11), L(x - 0.022, 0.02), 10), ...thru(L(x + 0.022, 0.02), L(x + 0.03, 0.11), L(x + 0.05, 0.215), 10)], P.racFurDk, 0); }   // (the dark blaze up the forehead)
    { const c = L(X(0) + 0.012 * T, -0.085); p.ell(c[0], c[1], M(0.108), M(0.075), P.racCream, 0); }
    for (const sd of [-1, 1]) { const c = L(X(sd * 0.66), -0.09); glow(p, c[0], c[1], M(0.06), "#ff7a8a", 0.55); }
  }));
  rim(H); p.inkRing(H, 6, 6, 0.4);
  local(p, hc[0], hc[1], 0.85 * o.tilt, () => {
    const L = (x: number, y: number): P2 => [M(x), -M(y + py)];
    const E = { wide: Math.max(0.5, o.wide), happy: o.happy, look: o.look }, lid = [Math.max(o.lidL, 0.4 * st), Math.max(o.lidR, 0.3 * st)];
    for (const sd of [-1, 1]) { const i = sd < 0 ? 0 : 1, c = L(X(sd * 0.42), 0.0), k = sx(sd * 0.42); local(p, c[0], c[1], 0, () => racEye(p, E.wide, E.happy, E.look, lid[i], sd), k, 1);
      const bv = o.brow * 0.6 + (sd > 0 ? 16 * st + o.bR : -3 * st + o.bL), q = L(X(sd * 0.42), 0.082 + bv * 0.0011); p.stroke(thru([q[0] - M(0.036) * sx(sd * 0.42), q[1] + (sd > 0 ? M(0.004) : -M(0.002))], [q[0], q[1] - M(0.014)], [q[0] + M(0.036) * sx(sd * 0.42), q[1] + (sd > 0 ? -M(0.004) : M(0.006))], 8), 9, P.racMask); }
    const nx = X(0) + 0.02 * T, n = L(nx, -0.052); p.ell(n[0], n[1], M(0.031), M(0.023), P.racNose, 0); p.ell(n[0] - M(0.009), n[1] - M(0.008), M(0.009), M(0.006), rgba(WHITE, 0.85), 0);
    if (st > 0.35) { const w = 0.05 + 0.034 * st, A = L(nx - w, -0.09), C = L(nx + w, -0.078), up = L(nx, -0.103), dn = L(nx + 0.008, -0.108 - 0.056 * st), q: P2[] = [...thru(A, up, C, 14), ...thru(C, dn, A, 14).slice(1)]; p.poly(q, WHITE, 4.5); for (const [e, d] of [[A, -1], [C, 1]] as [P2, number][]) p.stroke(thru([e[0] - d * M(0.004), e[1] - M(0.007)], [e[0] + d * M(0.006), e[1] - M(0.003)], [e[0] + d * M(0.004), e[1] + M(0.007)], 5), 5); }
    else if (o.mouth === "o") { const c = L(nx + 0.012, -0.108); p.ell(c[0], c[1], M(0.013), M(0.014), P.racNose, 0); }   // (whistling: who, me?)
    else { const a = L(nx - 0.036, -0.094), b = L(nx, -0.112), c = L(nx + 0.036, -0.094); p.stroke(thru(a, b, c, 10), 6.5); }
  });
  void lerp; g.restore(); p.ol = olS;
};
