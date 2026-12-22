// OWNER: agent c (cast). THE HEDGEHOG of "Escalator": one tiny ROUND body (0.34 m) with a rim of short soft zigzag spikes, a cream face whose short snout is part of the round face, two tiny
// flat feet. Drawn on one window card, the same ink + eye style as BEAN and PAL. The face slides round the body with `turn`. RULES: no long nose, no tail, no arms, closed mouth.
import { Pen, INK, blobPts } from "../bridge/toon";
import { ES_PAL as P, cycSin } from "./story";
import { P2, UM, HEAD_K, local, thru, rgba, glow, WHITE } from "./cast_es_kit";
import { eye } from "./cast_es_head";
import { Act } from "./cast_es_act";

export type HogS = { o: Act; f: number; lt: number; br: number };
const M = (m: number) => m * UM;
/** metres about its feet (x right, y up) -> card units */
const U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
const CY = 0.178, A = 0.172, B = 0.158;
export const hogState = (o: Act, f: number, lt: number): HogS => ({ o, f, lt, br: 0.004 * cycSin(f, 1, 0.7) });
/** the face centre (straight, card units) */
export const hogFace = (s: HogS): P2 => U(0.062 * s.o.turn, 0.165 - 0.018 * s.o.pitch);
const foot = (s: HogS): P2 => U(0, s.o.hop);
/** the whole-body affine about its feet */
export const hogT = (s: HogS, q: P2): P2 => { const o = foot(s), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy; return [o[0] + x, o[1] + y]; };
export const hogPts = (s: HogS): P2[] => [U(-0.24, -0.02), U(0.24, 0.42), U(-0.24, 0.42), U(0.24, -0.02)].map((q) => hogT(s, q));
export const drawHog = (p: Pen, s: HogS, rimC = "#ffd89a") => {
  const o = s.o, g = p.g, T = o.turn, fo = foot(s), olS = p.ol; p.ol = 5;
  g.save(); g.translate(fo[0], fo[1]); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  // two tiny flat feet
  for (const sd of [-1, 1]) { const q = U(sd * 0.066 + 0.018 * T, 0.018); p.ell(q[0], q[1], M(0.044), M(0.02), P.hogFoot, 4.6); }
  // the coat: one round body, its edge = short soft zigzag spikes all over the back and crown (smooth at the bottom), swept a little by the spring
  const n = 19, pts: P2[] = [], sw = 0.5 * o.hl;
  for (let i = 0; i <= n; i++) {
    const a0 = Math.PI * (1.17 - (1.34 * i) / n), E = (a: number, e: number): P2 => U((A + e) * Math.cos(a) - 0.012 * T, CY + (B + e) * Math.sin(a) + s.br);
    pts.push(E(a0, 0)); if (i < n) { const h = a0 - (Math.PI * 1.34) / n / 2, tip = E(h + sw * 0.4, 0.034 * (1 + 0.25 * o.hy)), l = E(h + 0.045, 0.022), r = E(h - 0.045, 0.022); pts.push(l, tip, r); }
  }
  for (let i = 1; i < 14; i++) { const a = -Math.PI * 0.17 - (Math.PI * 0.66 * i) / 14; pts.push(U(A * Math.cos(a) - 0.012 * T, CY + B * Math.sin(a))); }
  p.shadedFill(pts, P.spike, P.spikeDk, s.lt, M(A), 0.3);
  p.clip(pts, () => { for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const a = Math.PI * (1.1 - (1.2 * (i + (r % 2) * 0.5)) / 8.5), k = 0.88 - r * 0.2, c = U(A * k * Math.cos(a) - 0.012 * T, CY + B * k * Math.sin(a)); local(p, c[0], c[1], Math.PI / 2 - a, () => p.poly([[-M(0.016), M(0.008)], [0, -M(0.026)], [M(0.016), M(0.008)]], P.spikeHi, 0)); } });
  p.clip(pts, () => { const dx = Math.cos(s.lt) * 8, dy = Math.sin(s.lt) * 5.6; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(rimC, 0.7); g.fill("evenodd"); });
  p.poly(pts, null, 6);
  // the round ears, then the round cream face with its short snout (a soft bulge on the side it looks to)
  const fc = hogFace(s), sx = 1 - 0.1 * Math.abs(T);
  for (const sd of [-1, 1]) { const x = fc[0] + M(sd * 0.088 * sx - 0.02 * T), y = fc[1] - M(0.086); p.ell(x, y, M(0.028), M(0.027), P.spike, 5); p.ell(x, y + 2, M(0.015), M(0.014), "#ffb4a0", 0); }
  const face: P2[] = blobPts(0, 0, { a: M(0.12), b: M(0.103), nTop: 2.1, nBot: 2.2, egg: 0.08, asym: 0, rot: 0, noise: 0, seed: 3 }, 64).map(([x, y]) => { const an = Math.atan2(y - M(0.02), x), d = Math.cos(an - (T >= 0 ? 0 : Math.PI)), b = Math.abs(T) * M(0.026) * Math.pow(Math.max(0, d), 6); return [fc[0] + x * sx + Math.sign(T || 1) * b, fc[1] + y]; });
  p.shadedFill(face, P.hogFace, "#eebf98", s.lt, M(0.11), 0.35); p.clip(face, () => { for (const sd of [-1, 1]) glow(p, fc[0] + M(sd * 0.074 + 0.03 * T), fc[1] + M(0.032), M(0.036), "#ff7a8a", 0.85); }); p.poly(face, null, 5);
  // eyes, brows, the small round nose, the closed mouth
  for (const [sd, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) {
    const x = fc[0] + M(sd * 0.047 * sx + 0.034 * T), y = fc[1] - M(0.02); local(p, x, y, 0, () => eye(p, o, lid, 0, "#e8b890"), HEAD_K * 0.62 * (1 - 0.18 * Math.max(0, sd * T)), HEAD_K * 0.62);
    const by = y - M(0.046 + 0.0009 * (o.brow + (sd < 0 ? o.bL : o.bR))); p.stroke(thru([x - M(0.017), by], [x, by - M(0.006)], [x + M(0.017), by], 6), 6, P.spikeDk);
  }
  const nx = fc[0] + M(0.05 * T), ny = fc[1] + M(0.018); p.ell(nx, ny, M(0.0175), M(0.014), P.nose3, 0); p.ell(nx - M(0.005), ny - M(0.005), M(0.005), M(0.003), rgba(WHITE, 0.9), 0);
  const mx = fc[0] + M(0.045 * T), my = ny + M(0.026), w = M(0.02 + 0.012 * o.mk); if (o.mouth === "flat") p.stroke(thru([mx - w * 0.7, my], [mx, my + 1], [mx + w * 0.7, my], 6), 6); else if (o.mouth === "o") p.ell(mx, my, M(0.009), M(0.011), P.oMouth, 4); else p.stroke(thru([mx - w, my - M(0.004)], [mx, my + M(0.012)], [mx + w, my - M(0.004)], 10), 6);
  void INK; g.restore(); p.ol = olS;
};
