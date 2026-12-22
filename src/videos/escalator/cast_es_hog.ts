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
  for (const sd of [-1, 1]) { const q = U(sd * 0.066 + 0.018 * T, 0.018); p.ell(q[0], q[1], M(0.046), M(0.022), P.hogFoot, 4.8); p.ell(q[0] - M(0.012), q[1] - M(0.007), M(0.018), M(0.006), rgba("#fff2dc", 0.8), 0); }
  // the coat: one round body, its edge = short soft zigzag spikes all over the back and crown (smooth at the bottom), swept a little by the spring
  const n = 15, pts: P2[] = [], sw = 0.5 * o.hl, SPAN = 1.36;
  const E = (a: number, e: number): P2 => U((A + e) * Math.cos(a) - 0.012 * T, CY + (B + e) * Math.sin(a) + s.br);
  for (let i = 0; i < n; i++) {
    // (each spike = a short soft triangle with a ROUND tip, swept a little by the spring; the crown ones are a touch longer)
    const a0 = Math.PI * (1.18 - (SPAN * i) / n), st = (Math.PI * SPAN) / n, h = a0 - st / 2, len = (0.034 + 0.01 * Math.max(0, Math.sin(h))) * (1 + 0.28 * o.hy), tw = sw * 0.4;
    pts.push(E(a0, -0.002), E(a0 - st * 0.18, 0.012), E(h + tw + 0.05, len * 0.9), E(h + tw + 0.018, len * 1.0), E(h + tw - 0.018, len * 1.0), E(h + tw - 0.05, len * 0.9), E(a0 - st * 0.82, 0.012));
  }
  pts.push(E(Math.PI * (1.18 - SPAN), -0.002));
  for (let i = 1; i < 14; i++) { const a = -Math.PI * 0.18 - (Math.PI * 0.64 * i) / 14; pts.push(U(A * Math.cos(a) - 0.012 * T, CY + B * Math.sin(a))); }
  p.shadedFill(pts, P.spike, P.spikeDk, s.lt, M(A), 0.3);
  p.clip(pts, () => {
    // the coat's inner rows of soft tufts (round-tipped, lighter toward the light), then ONE broad silky sheen over the crown
    for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const a = Math.PI * (1.12 - (1.24 * (i + (r % 2) * 0.5)) / 7.5), k = 0.93 - r * 0.2, c = U(A * k * Math.cos(a) - 0.012 * T, CY + B * k * Math.sin(a) + s.br), lit = 0.5 + 0.5 * Math.cos(Math.PI - a + s.lt + Math.PI); local(p, c[0], c[1], Math.PI / 2 - a + sw * 0.3, () => p.poly([[-M(0.017), M(0.012)], [-M(0.012), -M(0.008)], [-M(0.004), -M(0.024)], [M(0.004), -M(0.024)], [M(0.012), -M(0.008)], [M(0.017), M(0.012)], [0, M(0.004)]], rgba(P.spikeHi, 0.5 + 0.45 * lit), 0)); }
    const q = U(-0.055 - 0.012 * T, CY + 0.11), gr = g.createRadialGradient(q[0], q[1], 0, q[0], q[1], M(0.13)); gr.addColorStop(0, rgba("#ffe0a8", 0.6)); gr.addColorStop(1, rgba("#ffe0a8", 0)); g.fillStyle = gr; g.beginPath(); g.arc(q[0], q[1], M(0.13), 0, 7); g.fill();
    const lo = g.createLinearGradient(0, U(0, 0.1)[1], 0, U(0, 0.02)[1]); lo.addColorStop(0, rgba("#3a1826", 0)); lo.addColorStop(1, rgba("#3a1826", 0.45)); g.fillStyle = lo; g.fillRect(0, U(0, 0.12)[1], 600, M(0.14));
    for (const [sx, col, w] of [[1, rimC, 0.85], [-1, "#fff0d0", 0.45]] as [number, string, number][]) { const dx = sx * Math.cos(s.lt) * 9, dy = sx * Math.sin(s.lt) * 6.5; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(col, w); g.fill("evenodd"); }
  });
  p.poly(pts, null, 6);
  // the round ears, then the round cream face with its short snout (a soft bulge on the side it looks to)
  const fc = hogFace(s), sx = 1 - 0.1 * Math.abs(T);
  for (const sd of [-1, 1]) { const x = fc[0] + M(sd * 0.088 * sx - 0.02 * T), y = fc[1] - M(0.086); p.ell(x, y, M(0.028), M(0.027), P.spike, 5); p.ell(x, y + 2, M(0.015), M(0.014), "#ffb4a0", 0); }
  const face: P2[] = blobPts(0, 0, { a: M(0.12), b: M(0.103), nTop: 2.1, nBot: 2.2, egg: 0.08, asym: 0, rot: 0, noise: 0, seed: 3 }, 64).map(([x, y]) => { const an = Math.atan2(y - M(0.02), x), d = Math.cos(an - (T >= 0 ? 0 : Math.PI)), b = Math.abs(T) * M(0.026) * Math.pow(Math.max(0, d), 6); return [fc[0] + x * sx + Math.sign(T || 1) * b, fc[1] + y]; });
  p.shadedFill(face, P.hogFace, "#eebf98", s.lt, M(0.11), 0.35); p.clip(face, () => { for (const sd of [-1, 1]) glow(p, fc[0] + M(sd * 0.074 + 0.03 * T), fc[1] + M(0.032), M(0.036), "#ff7a8a", 0.85); }); p.clip(face, () => { const c: P2 = [fc[0] - M(0.045), fc[1] - M(0.062)], gr = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], M(0.075)); gr.addColorStop(0, rgba(WHITE, 0.75)); gr.addColorStop(1, rgba(WHITE, 0)); g.fillStyle = gr; g.beginPath(); g.arc(c[0], c[1], M(0.075), 0, 7); g.fill(); });
  p.poly(face, null, 5);
  // eyes, brows, the small round nose, the closed mouth
  for (const [sd, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) {
    const x = fc[0] + M(sd * 0.047 * sx + 0.034 * T), y = fc[1] - M(0.02); local(p, x, y, 0, () => eye(p, o, lid, 0, "#e8b890"), HEAD_K * 0.62 * (1 - 0.18 * Math.max(0, sd * T)), HEAD_K * 0.62);
    const by = y - M(0.046 + 0.0009 * (o.brow + (sd < 0 ? o.bL : o.bR))); p.stroke(thru([x - M(0.017), by], [x, by - M(0.006)], [x + M(0.017), by], 6), 6, P.spikeDk);
  }
  const nx = fc[0] + M(0.05 * T), ny = fc[1] + M(0.018); p.ell(nx, ny, M(0.0175), M(0.014), P.nose3, 0); p.ell(nx - M(0.006), ny - M(0.005), M(0.006), M(0.0038), rgba(WHITE, 0.95), 0);
  const mx = fc[0] + M(0.045 * T), my = ny + M(0.026), w = M(0.02 + 0.012 * o.mk); if (o.mouth === "flat") p.stroke(thru([mx - w * 0.7, my], [mx, my + 1], [mx + w * 0.7, my], 6), 6); else if (o.mouth === "o") p.ell(mx, my, M(0.009), M(0.011), P.oMouth, 4); else p.stroke(thru([mx - w, my - M(0.004)], [mx, my + M(0.012)], [mx + w, my - M(0.004)], 10), 6);
  void INK; g.restore(); p.ol = olS;
};
