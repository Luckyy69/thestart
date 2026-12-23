// OWNER: cast. THE CAPYBARA, the calmest animal in the world: one wide sleepy block behind the end of the table (upper half + head only), a small orange with a leaf lying on its head. Nothing moves but its cheeks
// and its lids. Units: metres x UM about its base (= the table's top, y .72).
import { Pen, mul, blobPts } from "../bridge/toon";
import { P2, UM, thru, rgba, glow, local, WHITE, lerp } from "./cast_sa_kit";
import { SA_PAL as P, capyAt, hash2 } from "./story";
import { eye } from "./cast_sa_head";
const M = (m: number) => m * UM, U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
export type CapyS = ReturnType<typeof capyAt> & { lt: number; rim: string; br: number };
export const capyPts = (): P2[] => [U(-0.5, -0.34), U(0.5, 0.9)];
const blk = (cx: number, cy: number, a: number, b: number, nT: number, nB: number, egg = 0): P2[] => { const c = U(cx, cy); return blobPts(c[0], c[1], { a: M(a), b: M(b), nTop: nT, nBot: nB, egg, asym: 0, rot: 0, noise: 0, seed: 1 }, 80); };
/** a rim of light just inside a shape */
const rim = (p: Pen, pts: P2[], an: number, w: number, col: string, al: number) => p.clip(pts, () => { const g = p.g, dx = -Math.cos(an) * w, dy = -Math.sin(an) * w; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(col, al); g.fill("evenodd"); });
/** short soft hairs in rows (all pointing down), never a stripe */
const fur = (p: Pen, x0: number, x1: number, y0: number, y1: number, n: number, col: string, al: number, sd: number) => { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, hash2(i, sd)), y = lerp(y0, y1, hash2(i, sd + 1)), a = U(x, y), l = M(0.016 + 0.012 * hash2(i, sd + 2)); p.stroke([a, [a[0] + l * (x > 0 ? 0.25 : -0.25), a[1] + l]], 4, rgba(col, al)); } };
export const drawCapy = (p: Pen, s: CapyS) => {
  const g = p.g, olS = p.ol; p.ol = 5; g.save(); g.lineCap = "round"; g.lineJoin = "round"; const dk = mul(P.capy, [0.74, 0.66, 0.78]);
  // the body: a wide loaf
  const body = blk(0, 0.03 + s.br * 0.4, 0.42, 0.37, 2.6, 6); p.shadedFill(body, P.capy, dk, s.lt, M(0.42), 0.35); p.clip(body, () => { const c = U(0, -0.02); g.save(); g.scale(1, 1); glow(p, c[0], c[1], M(0.27), P.capyHi, 0.65); g.restore(); fur(p, -0.38, 0.38, -0.2, 0.3, 46, P.capyDk, 0.45, 3); const h = U(0, 0.27); glow(p, h[0], h[1], M(0.3), "#4a1a3c", 0.55); }); rim(p, body, s.lt + Math.PI, 11, s.rim, 0.75); rim(p, body, s.lt, 8, "#fff0cc", 0.55); p.poly(body, null, 6);
  // tiny ears on the top corners
  for (const sd of [-1, 1]) { const e = blk(sd * 0.198, 0.7 + s.br, 0.037, 0.036, 2.2, 2.4); p.shadedFill(e, P.capy, dk, s.lt, M(0.05), 0.35); const c = U(sd * 0.198, 0.697 + s.br); p.ell(c[0], c[1], M(0.018), M(0.017), "#7a4038", 0); p.poly(e, null, 5); }
  // the head: a big soft box; the food travels from cheek to cheek behind its outline (a soft bulge, never a ball)
  const cw = s.chew, fl = s.full; for (const sd of [-1, 1]) { const k = fl * (0.45 + 0.55 * sd * cw); if (k < 0.04) continue; const c = blk(sd * (0.185 + 0.05 * k), 0.4 + s.br, 0.1, 0.105, 2.8, 2.8); p.shadedFill(c, P.capy, dk, s.lt, M(0.12), 0.4); p.poly(c, null, 6); }
  const head = blk(0, 0.475 + s.br, 0.262, 0.232, 3.4, 3.2); p.shadedFill(head, P.capy, dk, s.lt, M(0.27), 0.38); p.clip(head, () => { const c = U(-0.05, 0.63 + s.br); glow(p, c[0], c[1], M(0.18), P.capyHi, 0.7); fur(p, -0.24, 0.24, 0.52, 0.69, 30, P.capyDk, 0.42, 9); }); rim(p, head, s.lt + Math.PI, 10, s.rim, 0.8); rim(p, head, s.lt, 8, "#fff0cc", 0.6); p.poly(head, null, 6);
  for (const sd of [-1, 1]) { const k = fl * Math.max(0, 0.45 + 0.55 * sd * cw), q = U(sd * 0.23, 0.4 + s.br); glow(p, q[0], q[1], M(0.08), "#ff7a5a", 0.4 * k); }
  // the blunt muzzle: a wide soft box, two flat nostrils, a small mouth line that goes round and round
  const mx = 0.013 * cw, my = -0.006 * Math.abs(cw); const mz = blk(mx, 0.385 + my + s.br, 0.224, 0.142, 4.4, 3.4); p.shadedFill(mz, P.capyMuz, mul(P.capyMuz, [0.8, 0.7, 0.8]), s.lt, M(0.2), 0.36);
  p.clip(mz, () => { const g2 = g.createLinearGradient(0, U(0, 0.53 + s.br)[1], 0, U(0, 0.4 + s.br)[1]); g2.addColorStop(0, rgba("#b87848", 1)); g2.addColorStop(0.35, rgba("#94593a", 0.95)); g2.addColorStop(0.62, rgba("#a86c44", 0.7)); g2.addColorStop(1, rgba("#c98a54", 0)); g.fillStyle = g2; const q = U(-0.3, 0.56); g.fillRect(q[0], q[1], M(0.6), M(0.2)); const c = U(mx - 0.05, 0.36 + s.br); glow(p, c[0], c[1], M(0.12), "#ffe8c0", 0.6); for (let i = 0; i < 12; i++) { const x = (i < 6 ? -1 : 1) * (0.1 + 0.017 * (i % 6)), y = 0.37 - 0.02 * (i % 3), d = U(x + mx, y + s.br); p.dot(d[0], d[1], 2.4, rgba("#7a4630", 0.8)); } }); { const cy = U(0, 0.44 + s.br)[1], sd = mz.map(([x, y]): P2 => [x, y]), lo = [...sd.filter(([, y]) => y > cy)].sort((a, b) => Math.atan2(a[1] - cy + 40, a[0] - 300) - Math.atan2(b[1] - cy + 40, b[0] - 300)); p.stroke(lo, 5.4); const tp = blk(mx, 0.385 + my + s.br, 0.224, 0.142, 4.4, 3.4).filter(([, y]) => y <= cy).sort((a, b) => a[0] - b[0] || b[1] - a[1]); p.stroke(tp, 3, rgba("#7a4630", 0.55)); }
  // the blunt nose: two flat nostrils set WIDE apart, no pad
  for (const sd of [-1, 1]) { const c = U(mx + sd * 0.098, 0.468 + my + s.br); local(p, c[0], c[1], sd * 0.35, () => p.ell(0, 0, M(0.026), M(0.013), "#2a1420", 0)); } { const c = U(mx - 0.02, 0.503 + my + s.br); p.ell(c[0], c[1], M(0.09), M(0.006), rgba(WHITE, 0.35), 0); }
  const m0 = 0.335 + my * 2 + s.br; p.stroke(thru(U(mx * 2 - 0.058, m0 + 0.008), U(mx * 2, m0 - 0.012), U(mx * 2 + 0.058, m0 + 0.008), 12), 7);
  if (s.crumbs) for (const [x, y, r, a] of [[-0.12, 0.31, 0.011, 0.3], [-0.085, 0.288, 0.008, 0.9], [0.112, 0.302, 0.012, 0.6], [0.075, 0.276, 0.008, 0.1], [0.145, 0.335, 0.007, 0.5]]) { const c = U(x + mx * 1.6, y + s.br); local(p, c[0], c[1], a, () => p.poly([[-M(r), -M(r)], [M(r), -M(r) * 0.8], [M(r) * 0.9, M(r)], [-M(r), M(r) * 0.9]], "#ffe3a6", 3.6)); }
  // the eyes: small, far apart, half asleep
  for (const sd of [-1, 1]) { const c = U(sd * 0.176, 0.592 + s.br); local(p, c[0], c[1], 0, () => eye(p, { wide: 1, happy: 0, look: s.look }, s.lid, 0, "#a5663a", 1.15), 0.74); }
  // THE ORANGE: lies flat, one leaf
  { const y = 0.752 + s.br, c = U(0.0, y); const o = blk(0, y, 0.078, 0.062, 2.1, 2.3); p.shadedFill(o, P.orange, "#e0601a", s.lt, M(0.08), 0.4); p.clip(o, () => { for (let i = 0; i < 9; i++) { const q = U(-0.055 + 0.11 * hash2(i, 41), y - 0.045 + 0.08 * hash2(i, 42)); p.dot(q[0], q[1], 1.8, rgba("#c8501a", 0.55)); } p.ell(c[0] - M(0.026), c[1] - M(0.026), M(0.022), M(0.011), rgba(WHITE, 0.75), 0, 0, 360, -20); }); p.poly(o, null, 5); const a = U(0.004, y + 0.056), b = U(0.088, y + 0.07), lf: P2[] = [...thru(a, U(0.045, y + 0.094), b, 8), ...thru(b, U(0.05, y + 0.05), a, 8).slice(1)]; p.poly(lf, "#4fb34a", 4.4); p.stroke([a, U(0.066, y + 0.068)], 3, "#2a7a3a"); }
  g.restore(); p.ol = olS;
};
