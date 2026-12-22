// OWNER: agent c (cast). THE TURTLE + the round ALIENS of "Queue": small one-card creatures in the same ink + eye style as BEAN. 
// THE TURTLE: very round domed shell with a star pattern, a wide friendly head that sits DIRECTLY on the shell's front (no neck, no tail), two tiny flat feet, a small SQUARE travel case on top of the shell.
// THE ALIENS (three sizes, all WIDER THAN HIGH): al1 = a soft raspberry cube, one big eye; al2 = a wide low blue bun; al3 = a big shaggy amber mop with a fringe. No tentacles, no antennae, no knobs, no arms.
// RULES: closed mouths or a tiny round "o"; no tongue; no toes; nothing hangs, nothing sticks out.
import { Pen, INK, blobPts, mul } from "../bridge/toon";
import { QU_PAL as QP, CRIT, Alien, cycSin } from "./story";
import { P2, UM, HEAD_K, local, thru, rgba, glow, cl01, WHITE, rrect } from "./cast_qu_kit";
import { eye } from "./cast_qu_head";
import { Act } from "./cast_qu_act";
export type Crit = Alien | "turtle";
export type CritS = { who: Crit; o: Act; lt: number; br: number };
const M = (m: number) => m * UM;
/** the drawn sizes [width, height, head centre y, head radius] (m) */
export const DIM: Record<Crit, [number, number, number, number]> = { turtle: CRIT.turtle, al1: [0.58, 0.55, 0.32, 0.26], al2: [0.7, 0.47, 0.27, 0.24], al3: [0.68, 0.68, 0.39, 0.27] };
/** the lit colours (the film's grade darkens: a step lighter + cleaner than the palette) */
const P = { ...QP, tShell: "#7d6cff", tShellDk: "#4a38cc", tSkin: "#96f29a", tSkinDk: "#46bd7c", al1: ["#ff7cc4", "#d6479c", "#ffd0ec"], al2: ["#6cd0ff", "#3590e6", "#dcf6ff"], al3: ["#ffb840", "#e2802a", "#ffeab0"] };
/** metres about the feet (x right, y up) -> card units */
const U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
export const critState = (who: Crit, o: Act, f: number, lt: number): CritS => ({ who, o, lt, br: 0.005 * cycSin(f, 1, 0.3) });
/** squash + lean about the feet */
export const critT = (s: CritS, q: P2): P2 => { const o = U(0, s.o.hop), x = (q[0] - 300) * (1 - 0.75 * s.o.sq), y = (q[1] - 975) * (1 + s.o.sq), c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
export const critFace = (s: CritS): P2 => critT(s, U(0.05 * s.o.turn, DIM[s.who][2]));
export const critPts = (s: CritS): P2[] => { const [w, h] = DIM[s.who]; return ([[-w * 0.62, -0.04], [w * 0.62, h * 1.12]] as P2[]).flatMap(([x, y]) => [U(x, y), U(-x, y)]).map((q) => critT(s, q)); };
const edge = (p: Pen, pts: P2[], lt: number, d: number, al: number, col: string) => p.clip(pts, () => { const g = p.g, dx = Math.cos(lt) * d, dy = Math.sin(lt) * d * 0.7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(col, al); g.fill("evenodd"); });
const mouth = (p: Pen, o: Act, c: P2, w: number) => {
  const k = cl01(o.mk); if (o.mouth === "o") { p.ell(c[0], c[1], M(0.016 + 0.01 * k), M(0.018 + 0.013 * k), P.oMouth, 5); return; }
  const d = o.mouth === "smile" || o.mouth === "grin" ? 0.014 + 0.02 * k : o.mouth === "frown" ? -0.02 : o.mouth === "wobble" ? -0.006 : 0.003; p.g.lineCap = "round"; p.stroke(thru([c[0] - M(w), c[1] - M(d) * 0.5], [c[0], c[1] + M(d) * 0.6], [c[0] + M(w), c[1] - M(d) * 0.5], 16), 8, INK);
};
const eyes = (p: Pen, o: Act, xs: number[], x0: number, y: number, k: number, lidCol: string, cy = 0) => { for (const sd of xs) { const sx = 1 - 0.16 * Math.abs(o.turn), lid = sd <= 0 ? o.lidL : o.lidR; local(p, 300 + M(x0 + sd * sx), 975 - M(y) + cy, 0, () => eye(p, { wide: Math.max(0.6, o.wide), happy: o.happy, look: o.look }, lid, 0, lidCol, o.pupil), HEAD_K * k, HEAD_K * k); } };
const star = (p: Pen, x: number, y: number, r: number, col: string, a = -Math.PI / 2) => { const q: P2[] = []; for (let i = 0; i < 10; i++) { const an = a + (i * Math.PI) / 5, rr = i % 2 ? r * 0.55 : r; q.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr]); } p.poly(q, col, 0); };
const turtle = (p: Pen, s: CritS, rimC: string) => {
  const o = s.o, T = o.turn, hx = 0.13 * T, lit = Math.cos(s.lt) < 0 ? -1 : 1;
  for (const sd of [-1, 1]) { const q = U(sd * 0.2, 0.034); p.ell(q[0], q[1], M(0.108), M(0.044), P.tSkinDk, 5); p.ell(q[0] - M(0.02), q[1] - M(0.014), M(0.06), M(0.014), rgba("#b8ffc0", 0.55), 0); }
  // the domed shell: one big half ball with a soft rim
  const c = U(0, 0.09), D: P2[] = []; for (let i = 0; i <= 40; i++) { const a = Math.PI - (i / 40) * Math.PI; D.push([c[0] + Math.cos(a) * M(0.325), c[1] - Math.pow(Math.sin(a), 0.86) * M(0.37 + s.br)]); } D.push([c[0] + M(0.3), c[1] + M(0.03)], [c[0] - M(0.3), c[1] + M(0.03)]);
  // the little square travel case on top: straps, a square clasp, a lit lid
  { const q = U(-0.02 * T, 0.505); local(p, q[0], q[1], 0.03 * T, () => { const b = rrect(-M(0.125), -M(0.06), M(0.125), M(0.075), M(0.022)); p.gradFill(b, "#ff8a58", P.tCaseDk, s.lt, 0.45); p.clip(b, () => { p.poly(rrect(-M(0.125), -M(0.058), M(0.125), -M(0.04), 2), rgba("#fff2d8", 0.45), 0); p.poly(rrect(-M(0.125), M(0.012), M(0.125), M(0.03), 2), rgba("#8a2a30", 0.8), 0); }); for (const x of [-0.07, 0.07]) p.poly(rrect(M(x) - M(0.013), -M(0.06), M(x) + M(0.013), M(0.075), 2), "#ffe0b0", 3); p.poly(rrect(-M(0.018), M(0.002), M(0.018), M(0.038), 3), P.tStar, 3); p.poly(b, null, 5); }); }
  p.shadedFill(D, P.tShell, mul(P.tShell, [0.62, 0.55, 0.82]), s.lt, M(0.32), 0.42);
  p.clip(D, () => {
    // the night sky on her back: soft clouds, a hint of big round plates, then the stars; the gloss lies over all
    const gl = (x: number, y: number, r: number, col: string, a: number) => { const q = U(x + 0.03 * T, y); glow(p, q[0], q[1], M(r), col, a); }; gl(lit * 0.14, 0.4, 0.2, "#b6aaff", 0.85); gl(-lit * 0.22, 0.24, 0.16, "#ff6fd0", 0.5); gl(lit * 0.27, 0.16, 0.13, "#4fd8ff", 0.45);
    for (const x of [-0.19, 0.0, 0.19]) { const q = U(x + 0.03 * T, 0.3), n: P2[] = []; for (let i = 0; i <= 18; i++) { const a = Math.PI + (i / 18) * Math.PI; n.push([q[0] + Math.cos(a) * M(0.105), q[1] + Math.sin(a) * M(0.12)]); } p.stroke(n, 6, rgba("#33249c", 0.34)); }
    for (const [x, y, r] of [[-0.2, 0.325, 0.044], [-0.015, 0.412, 0.05], [0.185, 0.335, 0.046], [-0.275, 0.18, 0.034], [0.28, 0.19, 0.036]] as [number, number, number][]) { const q = U(x + 0.03 * T, y); glow(p, q[0], q[1], M(r * 1.9), P.tStar, 0.4); star(p, q[0], q[1], M(r), P.tStar, -1.57 + x); star(p, q[0] + lit * M(r * 0.12), q[1] - M(r * 0.1), M(r * 0.5), "#fff8d8", -1.57 + x); }
    for (const [x, y, r] of [[-0.11, 0.39, 0.009], [0.1, 0.36, 0.011], [-0.29, 0.26, 0.009], [0.27, 0.28, 0.009], [0.06, 0.44, 0.008]] as [number, number, number][]) { const q = U(x + 0.03 * T, y); p.dot(q[0], q[1], M(r), "#fff6d0"); }
    { const q = U(lit * 0.155, 0.385); local(p, q[0], q[1], lit * 0.62, () => { p.ell(0, 0, M(0.07), M(0.021), rgba(WHITE, 0.75), 0); }); const r = U(lit * 0.245, 0.3); p.ell(r[0], r[1], M(0.014), M(0.014), rgba(WHITE, 0.7), 0); }
    { const h = U(hx, 0.2); const g = p.g; g.save(); g.translate(h[0], h[1]); g.scale(1, 0.8); glow(p, 0, 0, M(0.27), "#1c0f66", 0.6); g.restore(); }   // (the head's soft shadow on the shell)
  });
  edge(p, D, s.lt, 9, 0.85, rimC); p.inkRing(D, 6, 6, 0.4);
  { const r = U(0, 0.092), b = rrect(r[0] - M(0.345), r[1] - M(0.026), r[0] + M(0.345), r[1] + M(0.026), M(0.026)); p.poly(b, "#a294ff", 0); p.clip(b, () => { p.poly(rrect(r[0] - M(0.34), r[1] - M(0.022), r[0] + M(0.34), r[1] - M(0.008), 4), rgba("#e6e0ff", 0.75), 0); p.poly(rrect(r[0] - M(0.345), r[1] + M(0.01), r[0] + M(0.345), r[1] + M(0.03), 2), rgba("#4a38cc", 0.5), 0); }); p.poly(b, null, 5); }
  // THE HEAD: wide, round, right on the shell's front; heavy wise lids, the smallest content smile
  const H = U(hx, 0.225 + s.br - 0.008 * o.pitch), hp = blobPts(H[0], H[1], { a: M(0.2), b: M(0.158), nTop: 2.1, nBot: 2.5, egg: 0.06, asym: 0, rot: 0, noise: 0, seed: 2 }, 64);
  local(p, H[0], H[1], o.tilt, () => { const q = hp.map(([x, y]): P2 => [x - H[0], y - H[1]]); p.shadedFill(q, P.tSkin, mul(P.tSkin, [0.6, 0.78, 0.74]), s.lt, M(0.19), 0.38); p.clip(q, () => { glow(p, lit * M(0.07), -M(0.09), M(0.11), "#f0ffd8", 0.9); for (const [x, y, r] of [[-0.03, -0.122, 0.012], [0.012, -0.132, 0.015], [0.05, -0.12, 0.011]] as [number, number, number][]) p.ell(M(x + 0.03 * T), M(y), M(r), M(r * 0.7), rgba("#46bd7c", 0.75), 0); for (const sd of [-1, 1]) { const x = sd * M(0.137) + M(0.03) * T, y = M(0.05); glow(p, x, y, M(0.062), "#ff8f98", 0.85); p.ell(x, y, M(0.03), M(0.018), rgba("#ff7d90", 0.5), 0); p.ell(x - M(0.008), y - M(0.007), M(0.009), M(0.005), rgba(WHITE, 0.6), 0); } }); edge(p, q, s.lt, 7, 0.75, rimC); p.inkRing(q, 6, 6, 0.4); });
  local(p, H[0], H[1], o.tilt, () => local(p, -300, -975, 0, () => { eyes(p, o, [-0.088, 0.088], 0.035 * T, 0.03, 1.14, "#6fd488", M(0.008) * o.pitch); const m = U(0.035 * T, -0.062 - 0.006 * o.pitch); mouth(p, o, m, 0.052); for (const sd of [-1, 1]) p.dot(m[0] + sd * M(0.012), m[1] - M(0.045), M(0.0045), P.tSkinDk); }));
};
/** a wide body with a scalloped foot (n broad lobes) */
const mop = (W: number, H: number, y0: number, n: number, d: number): P2[] => { const q: P2[] = []; for (let i = 0; i <= 40; i++) { const a = Math.PI - (i / 40) * Math.PI, e = 2 / 3.4; q.push(U(Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), e) * W / 2, y0 + d + Math.pow(Math.sin(a), e) * (H - y0 - d))); } for (let i = 1; i < n * 10; i++) { const u = i / (n * 10); q.push(U(W / 2 - W * u, y0 + d - d * Math.pow(Math.abs(Math.sin(u * n * Math.PI)), 0.6))); } return q; };
const alien = (p: Pen, s: CritS, rimC: string) => {
  const o = s.o, w = s.who as Alien, [W, H, fy] = DIM[w], C = P[w], lit = Math.cos(s.lt) < 0 ? -1 : 1, c = U(0, 0.05 + (H - 0.05) / 2), fx = 0.07 * o.turn;
  for (const sd of [-1, 1]) { const q = U(sd * W * 0.25, 0.035); p.ell(q[0], q[1], M(0.09), M(0.042), C[1], 5); }
  const B = w === "al3" ? mop(W, H + s.br, 0.045, 5, 0.05) : blobPts(c[0], c[1], { a: M(W / 2), b: M((H - 0.05) / 2 + s.br), nTop: w === "al1" ? 4.4 : 2.3, nBot: w === "al1" ? 4.4 : 3.4, egg: 0, asym: 0, rot: 0, noise: 0, seed: 4 }, 72);
  p.shadedFill(B, C[0], mul(C[1], [0.92, 0.82, 0.98]), s.lt, M(W * 0.5), 0.4);
  p.clip(B, () => {
    const h = U(lit * W * 0.22, H * 0.82), sq = (x: number, y: number, r: number, a = 0.55) => { const q = U(x * W, y * H); p.poly(rrect(q[0] - M(r), q[1] - M(r * 0.8), q[0] + M(r), q[1] + M(r * 0.8), M(r * 0.35)), rgba(C[1], a), 0); }; glow(p, h[0], h[1], M(0.18), C[2], 0.85);
    if (w === "al1") for (const [x, y, r] of [[0.36, 0.86, 0.034], [0.25, 0.93, 0.02], [-0.4, 0.2, 0.03], [-0.3, 0.12, 0.018], [0.41, 0.2, 0.022]]) sq(x, y, r);   // (soft square freckles)
    if (w === "al2") { const q: P2[] = [U(-W, 0)]; for (let i = 0; i <= 30; i++) { const u = i / 30; q.push(U(-W / 2 + W * u, 0.135 + 0.014 * Math.sin(u * 15))); } q.push(U(W, 0)); p.poly(q, rgba(C[2], 0.85), 0); for (const [x, y, r] of [[-0.3, 0.86, 0.02], [-0.21, 0.94, 0.014], [0.33, 0.8, 0.017]]) { const e = U(x * W, y * H); p.ell(e[0], e[1], M(r * 1.4), M(r), rgba(C[1], 0.5), 0); } }   // (a pale wavy hem)
    for (const sd of [-1, 1]) { const q = U(sd * (w === "al1" ? 0.19 : 0.21) + fx * 0.6, fy - 0.075); glow(p, q[0], q[1], M(0.062), "#ff5f8a", 0.6); p.ell(q[0], q[1], M(0.028), M(0.016), rgba("#ff5f86", 0.45), 0); }
    const g1 = U(lit * W * 0.3, H * 0.86); local(p, g1[0], g1[1], lit * 0.45, () => p.ell(0, 0, M(0.055), M(0.017), rgba(WHITE, 0.65), 0));
  });
  edge(p, B, s.lt, 9, 0.85, rimC); p.inkRing(B, 6, 6, 0.4);
  eyes(p, o, w === "al1" ? [0] : [-0.095, 0.095], fx, fy, w === "al1" ? 1.75 : w === "al2" ? 1.15 : 1.25, C[1]); mouth(p, o, U(fx, fy - (w === "al1" ? 0.14 : 0.105)), 0.05);
  if (w === "al3") { const q: P2[] = [], y1 = fy + 0.085 - 0.012 * o.lidL; for (let i = 0; i <= 40; i++) { const u = i / 40; q.push(U((u - 0.5) * W * 0.8 + fx * 0.5, y1 - 0.045 * Math.pow(Math.abs(Math.sin(u * 4 * Math.PI)), 0.6))); } q.push(...B.slice(8, 33).reverse().map(([x, y]): P2 => [c[0] + (x - c[0]) * 0.93, y + M(0.022)])); p.gradFill(q, C[2], C[0], s.lt, 0.35); p.poly(q, null, 4.4); }   // (the shaggy fringe, just over the eyes)
};
export const drawCrit = (p: Pen, s: CritS, rimC: string) => {
  const g = p.g, o = s.o, f0 = U(0, o.hop), olS = p.ol; p.ol = 5; g.save(); g.translate(f0[0], f0[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  if (s.who === "turtle") turtle(p, s, rimC); else alien(p, s, rimC); g.restore(); p.ol = olS;
};
