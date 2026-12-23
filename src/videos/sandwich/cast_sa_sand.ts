// OWNER: cast. THE FOOD ACTORS of "Sandwich", ink + eye style as the people: drawSand = one square toast sandwich (toast slab, frilled salad, tomato, cheese with its folded corners, a thick top toast with the FACE on its
// front), layer by layer (parts), with a square bite, sagging (droop), greying (grey) or as a pale see-through ghost; drawCandy = one soft square candy cube with a tiny face.
// Units: metres x UM about the base centre (x = 300 + dx * UM, y = 975 - dy * UM).
import { Pen } from "../bridge/toon";
import { P2, UM, thru, rgba, glow, local, WHITE, rrect } from "./cast_sa_kit";
import { SA_PAL as P, Sand, Face, CandyS, CANDY_COL, clamp01 } from "./story";
import { eye, mouth } from "./cast_sa_head";
const M = (m: number) => m * UM, U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
const hx = (c: string) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const toHex = (v: number[]) => "#" + v.map((q) => Math.max(0, Math.min(255, Math.round(q))).toString(16).padStart(2, "0")).join("");
export const blend = (a: string, b: string, k: number) => { const A = hx(a), B = hx(b); return toHex(A.map((v, i) => v + (B[i] - v) * k)); };
/** half width, the fronts' heights (m) */
export const SW = 0.172, TOP0 = 0.13, TOP1 = 0.242, BACK = 0.305;
/** a small square-eyed face at (x, y) (units), k = scale of the head kit's face */
const face = (p: Pen, F: Face, x: number, y: number, k: number, dx: number, my: number, lidC: string, ink = 1) => {
  for (const [sd] of [[-1], [1]]) { const ek = 1 + 0.25 * F.eyeK; local(p, x + sd * dx, y, 0, () => eye(p, { wide: 1, happy: F.happy, look: F.look }, F.lid, F.mouth === "grin" ? 1 : 0, lidC), k * ek);
    const cr = (F.brow < -2 ? -F.brow * 0.9 : 0) - F.worry * 0.75, by = y - (35 + F.brow * 1.1 + 6 * F.eyeK) * k; if (F.brow > 2.5 || F.brow < -2 || F.worry > 2) p.stroke(thru([x + sd * (dx - 17 * k), by + cr * k], [x + sd * (dx + 3 * k), by - 5 * k], [x + sd * (dx + 21 * k), by + (5 + F.worry * 0.6) * k], 10), 8.5 * k * ink); }
  local(p, x + 2 * F.look[0], y + my, 0, () => mouth(p, F.mouth, F.mk), k * 0.92);
};
const SX = (s: Sand) => 1 - 0.75 * s.sq, SY = (s: Sand) => 1 + s.sq;
/** the picture's transform: squash + lean about the base */
const sandT = (s: Sand, q: P2): P2 => { const x = (q[0] - 300) * SX(s), y = (q[1] - 975) * SY(s), c = Math.cos(s.lean), n = Math.sin(s.lean); return [300 + x * c - y * n, 975 + x * n + y * c]; };
export const sandPts = (s: Sand): P2[] => { const out: P2[] = []; for (const q of s.parts) if (q) for (const [x, y] of [[-0.23, -0.05], [0.23, -0.05], [-0.23, 0.35], [0.23, 0.35]]) out.push(sandT(s, U(x + q[0], y + q[1]))); return out; };
export const drawSand = (p: Pen, s: Sand) => {
  const g = p.g, olS = p.ol; p.ol = 5; g.save(); g.translate(300, 975); g.rotate(s.lean); g.scale(SX(s), SY(s)); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  const lum = (c: string) => { const v = hx(c), l = 0.3 * v[0] + 0.55 * v[1] + 0.15 * v[2]; return toHex([l * 0.93, l * 0.9, l * 0.98]); };
  const C = (c: string) => (s.ghost ? blend(c, "#bfe4ff", 0.56) : blend(c, lum(c), 0.62 * s.grey)), al = (c: string, a: number) => rgba(C(c), a), dr = (x: number, k = 1) => { const u = x / SW; return -0.04 * s.droop * k * u * u * (u > 0 ? 1.35 : 0.75); };
  const w = SW, n = 12;
  const notch: P2[] | null = s.bite ? (() => { const sd = s.bite > 0 ? -1 : 1, X = (x: number) => sd * x; return [U(X(w + 0.05), 0.118), U(X(w - 0.03), 0.118), U(X(w - 0.036), 0.15), U(X(w - 0.082), 0.156), U(X(w - 0.088), 0.21), U(X(w - 0.108), 0.216), U(X(w - 0.112), 0.36)]; })() : null;
  g.save(); if (notch) { g.beginPath(); g.rect(-900, -400, 2400, 2400); notch.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); const sd = s.bite > 0 ? -1 : 1, o = U(sd * (w + 0.05), 0.36); g.lineTo(o[0], o[1]); g.closePath(); g.clip("evenodd"); }
  const at = (i: number, fn: () => void) => { const q = s.parts[i]; if (!q) return; g.save(); g.translate(q[0] * UM, -q[1] * UM); fn(); g.restore(); };
  /** a toast slab: its front (golden crust, baked darker at the foot) and its top (crumb inside a crust rim) */
  const toast = (y0: number, y1: number, back: number, k: number) => {
    const N = 16, e = (y: number, inset: number, r: number): P2[] => Array.from({ length: N + 1 }, (_, i) => { const u = (i / N) * 2 - 1, x = u * (w - inset); return U(x, y + dr(x, k) - r * Math.pow(Math.abs(u), 14)); });
    const top = [...e(back, 0.02, 0.012), ...e(y1, -0.001, 0.004).reverse()], front = [...e(y1, 0, 0.006), ...e(y0, 0.004, -0.012).reverse()];
    if (back > y1) { p.poly(top, C(P.crust), 5); p.clip(top, () => { const c: P2[] = [...e(back - 0.011, 0.042, 0.006), ...e(y1 + 0.011, 0.026, 0.004).reverse()]; p.poly(c, C(P.crumb), 0); p.poly([...e(back - 0.011, 0.042, 0.006), ...e((y1 + back) / 2 + 0.006, 0.034, 0.004).reverse()], al(P.crumbHi, 0.8), 0); for (const [x, z] of [[-0.09, 0.4], [-0.03, 0.65], [0.05, 0.35], [0.1, 0.62], [0.0, 0.2]]) { const q = U(x, y1 + (back - y1) * z + dr(x, k)); p.ell(q[0], q[1], M(0.008), M(0.003), al(P.toast, 0.9), 0); } }); p.poly(top, null, 5); }
    p.shadedFill(front, C(P.toast), C(P.crust), -2.2, M(w * 1.1), 0.35);
    p.clip(front, () => { const a = U(0, y0), b = U(0, y1), q = g.createLinearGradient(0, b[1], 0, a[1]); q.addColorStop(0, al("#ffe2a0", 0.75)); q.addColorStop(0.28, al("#ffd58a", 0)); q.addColorStop(0.7, al(P.crust, 0)); q.addColorStop(1, al(P.crustDk, 0.6)); g.fillStyle = q; g.fillRect(a[0] - M(0.3), b[1] - M(0.06), M(0.6), M(0.25)); for (let i = 0; i < 9; i++) { const x = -0.145 + 0.036 * i, h = y0 + (y1 - y0) * (0.22 + 0.5 * ((i * 0.618) % 1)), c = U(x, h + dr(x, k)); p.ell(c[0], c[1], M(0.006), M(0.0035), al(P.crust, 0.5), 0); } });
    p.poly(front, null, 5);
  };
  at(0, () => toast(0, 0.064, s.parts[1] && s.parts[1]![0] === 0 && s.parts[1]![1] === 0 ? 0.075 : 0.105, 0));
  at(1, () => { const up: P2[] = [], lo: P2[] = []; for (let i = 0; i <= n * 4; i++) { const u = (i / (n * 4)) * 2 - 1, x = u * 0.196; up.push(U(x, 0.102 + dr(x, 0.6))); lo.push(U(x, 0.062 - 0.02 * Math.pow(Math.abs(Math.sin(u * 8.6 + 0.4)), 0.7) + 0.012 * Math.abs(u) + dr(x, 1.5))); } const q = [...up, ...lo.reverse()]; p.shadedFill(q, C(P.salad), C(P.saladDk), -2.2, M(0.2), 0.35); p.clip(q, () => { for (let i = 0; i < 9; i++) { const x = -0.17 + 0.0425 * i, a = U(x, 0.1 + dr(x, 0.6)), b = U(x + 0.006, 0.055 + dr(x, 1.5)); p.stroke([a, b], 3.4, al("#d6f59a", 0.9)); } }); p.poly(q, null, 4.6); });
  at(2, () => { const q: P2[] = []; for (let i = 0; i <= n; i++) { const x = -0.162 + (0.324 * i) / n; q.push(U(x, 0.118 + dr(x, 0.8))); } for (let i = n; i >= 0; i--) { const x = -0.162 + (0.324 * i) / n; q.push(U(x, 0.094 + dr(x, 0.8))); } p.poly(q, C(P.tomato), 4.4); p.stroke(q.slice(1, n).map(([x, y]): P2 => [x, y + 5]), 3.6, al("#ff9a86", 0.95)); });
  at(3, () => { const y1 = 0.136, q: P2[] = []; for (let i = 0; i <= n; i++) { const x = -0.184 + (0.368 * i) / n; q.push(U(x, y1 + dr(x, 0.9))); } const lo: [number, number][] = [[0.184, 0.112], [0.15, 0.108], [0.105, 0.066 - 0.014 * s.droop], [0.058, 0.108], [-0.03, 0.11], [-0.072, 0.082 - 0.02 * s.droop], [-0.118, 0.11], [-0.184, 0.113]]; for (const [x, y] of lo) q.push(U(x, y + dr(x, 0.9))); p.shadedFill(q, C(P.cheese), C(P.cheeseDk), -2.2, M(0.2), 0.35); p.stroke([U(-0.16, y1 - 0.009 + dr(-0.16, 0.9)), U(0.04, y1 - 0.009)], 4, al("#fff0a0", 0.95)); p.poly(q, null, 4.6); });
  at(4, () => { toast(TOP0, TOP1, BACK, 1); const F = s.face; if (F) { const y = 0.19, bl = F.blush * (1 - 0.7 * s.grey); for (const sd of [-1, 1]) { const c = U(sd * 0.128, 0.166 + dr(sd * 0.128)); glow(p, c[0], c[1], M(0.042), "#ff5a6a", 0.75 * bl); p.ell(c[0], c[1], M(0.022), M(0.013), rgba("#ff6a78", 0.65 * bl), 0); } const c = U(0, y + dr(0.05) * 0.5); face(p, F, c[0], c[1], 0.66, M(0.07), M(0.034), C("#eeb060")); } });
  g.restore(); if (notch) { g.save(); g.globalCompositeOperation = "source-atop"; p.stroke(notch, 30, C(P.crumb)); p.stroke(notch, 13, C(P.crumbHi)); g.restore(); }
  if (notch) { const v = notch.slice(1, -1), e = s.droop * M(0.02); p.stroke([...v, [v[v.length - 1][0], U(0, BACK - 0.004)[1] + e]], 5); }
  g.restore(); p.ol = olS;
};
/** ONE CANDY: a soft cube, .1 m */
export const candyPts = (): P2[] => [U(-0.085, -0.03), U(0.085, 0.15)];
export const drawCandy = (p: Pen, s: CandyS) => {
  const g = p.g, h = 0.05, c = s.c, dk = blend(c, "#4a1a70", 0.32), hi = blend(c, "#ffffff", 0.55); g.save(); g.translate(300, 975 - h * UM); g.rotate(s.rot); g.scale(1 - 0.75 * s.sq, 1 + s.sq); g.translate(-300, -(975 - h * UM)); g.lineCap = "round"; g.lineJoin = "round";
  const a = U(-0.052, 0.092), b = U(0.052, 0), top: P2[] = [U(-0.05, 0.088), U(-0.04, 0.113), U(0.04, 0.113), U(0.05, 0.088)], fr = rrect(a[0], a[1], b[0], b[1], M(0.016), 5);
  p.poly(top, hi, 4.4); p.shadedFill(fr, c, dk, -2.2, M(0.06), 0.35); p.poly(fr, null, 4.4); p.stroke([U(-0.034, 0.081), U(-0.006, 0.081)], 4.5, rgba(WHITE, 0.85)); const q = U(0, 0.052), F = s.face; for (const sd of [-1, 1]) p.ell(q[0] + sd * M(0.036), q[1] + M(0.014), M(0.008), M(0.005), rgba("#ff3a6a", 0.5 * F.blush), 0); face(p, F, q[0], q[1], 0.36, M(0.021), M(0.021), c); g.restore();
};

/** PAL'S THOUGHT CLOUD (units: metres x UM about its middle): a wide soft bank, the counter on a square tag, three rows of ten candies that drop in one by one (story countAt). k = its size 0..1.1, f = the frame */
export type CloudS = { k: number; n: number; f: number };
export const cloudPts = (): P2[] => [U(-0.6, -0.5), U(0.6, 0.4)];
const LOB: [number, number, number][] = [[-0.44, -0.12, 0.1], [-0.41, 0.03, 0.115], [-0.31, 0.14, 0.13], [-0.13, 0.2, 0.125], [0.07, 0.215, 0.13], [0.25, 0.165, 0.13], [0.4, 0.06, 0.12], [0.44, -0.09, 0.1], [0.33, -0.2, 0.105], [0.14, -0.225, 0.105], [-0.07, -0.23, 0.105], [-0.28, -0.205, 0.105]];
export const drawCloud = (p: Pen, s: CloudS) => {
  const g = p.g, olS = p.ol; p.ol = 5; g.save(); g.lineCap = "round"; g.lineJoin = "round"; const kk = Math.max(0.02, s.k); g.translate(300, 975); g.scale(kk, kk); g.translate(-300, -975);
  const bob = (i: number) => 0.004 * Math.sin(s.f * 0.21 + i * 1.7), all = (d: number, col: string) => { g.fillStyle = col; g.beginPath(); for (const [i, [x, y, r]] of LOB.entries()) { const c = U(x, y), q = M(r + bob(i)) + d; g.moveTo(c[0] + q, c[1]); g.arc(c[0], c[1], q, 0, 7); } g.fill(); const a = U(-0.42, 0.16), b = U(0.42, -0.2); g.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); };
  for (const [x, y, r] of [[0.3, -0.385, 0.036], [0.24, -0.455, 0.022]]) { const c = U(x, y); p.dot(c[0], c[1], M(r) + 5, "#241726"); p.dot(c[0], c[1], M(r), "#ffffff"); }
  all(6, "#241726"); all(0, "#ffffff"); g.save(); g.globalCompositeOperation = "source-atop"; const a0 = U(0, 0.34), a1 = U(0, -0.34), q = g.createLinearGradient(0, a0[1], 0, a1[1]); q.addColorStop(0, "rgba(255,240,220,0.5)"); q.addColorStop(0.4, "rgba(255,255,255,0)"); q.addColorStop(1, "rgba(120,170,240,0.55)"); g.fillStyle = q; const l = U(-0.6, 0.36); g.fillRect(l[0], l[1], M(1.2), M(0.66)); g.restore();
  // the parade
  const S = 0.074, X0 = -0.392, DX = 0.0871, Y = [0.075, -0.045, -0.165]; for (let i = 0; i < 30; i++) { const age = (s.n - i - 0.001) * 0.9; if (age <= 0) continue; const u = clamp01(age / 3.2), x = X0 + (i % 10) * DX, y = Y[Math.floor(i / 10)] - 0.024 + 0.11 * (1 - u) * (1 - u) + (s.n >= 29.99 ? 0.022 * Math.abs(Math.sin((s.f - 409) * 0.42 - (i % 10) * 0.35)) : 0), sq = u >= 1 ? -0.16 * Math.exp(-(age - 3.2) / 2) : 0.08, c = CANDY_COL[i % 7], w = S * (1 - 0.7 * sq), h = S * (1 + sq), a = U(x - w / 2, y + h), b = U(x + w / 2, y);
    const fr = rrect(a[0], a[1], b[0], b[1], M(0.013), 4); p.shadedFill(fr, c, blend(c, "#4a1a70", 0.3), -2.2, M(0.045), 0.35); p.poly(fr, null, 4); p.stroke([[a[0] + M(0.014), a[1] + M(0.012)], [a[0] + M(0.032), a[1] + M(0.012)]], 4, rgba(WHITE, 0.9)); const m = (a[1] + b[1]) / 2 + 1; for (const sd of [-1, 1]) p.dot((a[0] + b[0]) / 2 + sd * M(0.014), m, 3.6, "#2a1a20"); p.stroke(thru([(a[0] + b[0]) / 2 - 6, m + 7], [(a[0] + b[0]) / 2, m + 11], [(a[0] + b[0]) / 2 + 6, m + 7], 6), 3.2); }
  // the counter
  const n = Math.floor(s.n + 0.001); if (n >= 2) { const pop = n >= 30 ? 1 + 0.16 * Math.exp(-(s.f - 409) / 4) * Math.cos((s.f - 409) * 0.7) : 1 + 0.03 * (n % 2), c = U(0, 0.232); local(p, c[0], c[1], 0, () => { const w = M(n > 9 ? 0.168 : 0.125), h = M(0.078), r = rrect(-w, -h, w, h, M(0.032), 6); p.poly(r.map(([x, y]): P2 => [x + 4, y + 11]), "#e8941e", 5); p.poly(r, n >= 30 ? "#ffd23a" : "#fff0a8", 6); g.font = `900 ${M(0.142)}px 'Inter Display', 'Inter', 'Arial Black', sans-serif`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = "#241736"; g.fillText("\u00d7" + n, 0, M(0.051)); }, pop); }
  g.restore(); p.ol = olS;
};
