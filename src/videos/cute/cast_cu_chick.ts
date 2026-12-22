// OWNER: agent c (cast). THE STAR: the baby penguin CHICK, one almost round ball of down (0.52 m), drawn on one window card, the same ink as BEAN and PAL. Also the GIANT outside the brain
// room's windows (the same drawing, Pose.size). Every feature slides round its round body with `turn`.
// THE DOWN: one feathery rim of soft hooked tufts, all combed downward (tuftRing), little commas of light + dark down on the ball, tufted edges where the dark cap and the white mask meet the
// grey. The rim lags behind the body: hl sways it, hy flattens it or lets it fly (cast_cu_act's spring), puffed makes every tuft stand out.
// RULES: closed beak, no tongue; short flat feet on the snow; flippers = two small flat leaves at the OUTER sides (aR / aL = how far they lift, never above the shoulder); no hard spikes.
// It is innocent: it never looks angry, only not impressed (660) and the clenched "you are so cute" face at the very end (clenchMouth + squint: the same drawing as BEAN's).
import { Pen, INK, mul } from "../bridge/toon";
import { CU_PAL as P, CHICK_FACE, cycSin, hash2 } from "./story";
import { P2, UM, HEAD_K, local, thru, rgba, glow, cl01, lerp, alpha, WHITE } from "./cast_cu_kit";
import { clenchMouth } from "./cast_cu_head";
import { Act } from "./cast_cu_act";
export type ChickS = { o: Act; f: number; lt: number };
const M = (m: number) => m * UM;
/** metres about its feet (x right, y up) -> card units */
const U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
const CY = 0.262;
export const chickState = (o: Act, f: number, lt: number): ChickS => ({ o, f, lt });
/** half width / height of the ball: sitting + snuggling = wider, lower; the fluff settles after a landing (hy) */
const dims = (s: ChickS) => { const k = 0.75 * s.o.sit + 0.9 * s.o.snug, fl = Math.max(-1, Math.min(1, s.o.hy)); return { rx: 0.23 + 0.03 * k - 0.012 * fl, up: 0.25 - 0.035 * k + 0.012 * fl, dn: 0.236, cy: CY - 0.022 * k }; };

/** the tufts of a rim, shared by the ink outline and the soft second row: angle bounds with uneven widths */
const bounds = (n: number, seed: number) => { const w = Array.from({ length: n }, (_, i) => 0.7 + 0.6 * hash2(i, seed)), sum = w.reduce((a, b) => a + b, 0); let a = 0; return [0, ...w.map((v) => (a += v / sum))]; };
const RIM = bounds(27, 5), ROW2 = bounds(21, 9);
/** one tuft 0..1 along its foot: a soft hooked hump, its tip at pk */
const hump = (u: number, pk: number) => (u < pk ? Math.pow(Math.sin((Math.PI / 2) * (u / pk)), 0.72) : Math.pow(Math.cos((Math.PI / 2) * ((u - pk) / (1 - pk))), 0.72));
const ring = (s: ChickS, e: number, L: number, B: number[]): P2[] => {
  const d = dims(s), o = s.o, pts: P2[] = [], ck = 0.03 * cl01(o.press), T = o.turn;
  for (let i = 0; i < B.length - 1; i++) for (let j = 0; j < 9; j++) {
    const u = j / 9, a0 = (B[i] + (B[i + 1] - B[i]) * u) * Math.PI * 2, side = Math.cos(a0), S0 = Math.sin(a0), pk = 0.5 - 0.27 * Math.max(-1, Math.min(1, side * 1.5)), h = hump(u, pk);
    const low = S0 < -0.7 ? 0.35 : 1, l = L * low * (0.75 + 0.5 * hash2(i, B.length));
    // the tips hook downward and lag behind the body's own movement
    const a = a0 - (0.045 * Math.max(-1, Math.min(1, side * 1.5)) + 0.16 * o.hl * Math.max(0, S0) - 0.05 * o.hy * side) * h * low, c = Math.cos(a), S = Math.sin(a);
    const jl = 0.034 * o.jelly * Math.sin(2 * a + 0.4), sw = ck * Math.exp(-(((S - 0.05) / 0.3) ** 2)), r = 1 + jl;
    pts.push(U((d.rx + e + l * h + sw) * c * r * (1 - 0.1 * Math.max(0, S)) + 0.015 * T * Math.max(0, S) + o.hl * 0.075 * Math.max(0, S) ** 2, d.cy + ((S > 0 ? d.up : d.dn) + e + l * h) * S * (1 + 0.034 * o.jelly * Math.cos(2 * a))));
  }
  return pts;
};
const fluffL = (s: ChickS) => 0.0125 + 0.0085 * cl01(s.o.puffed) + 0.005 * Math.min(1, Math.abs(s.o.hy));
/** a soft tufted edge from x0 to x1 (units), y(x); the tips point down (sd 1) or up (-1) */
const tuftLine = (x0: number, x1: number, y: (x: number) => number, n: number, L: number, sd: 1 | -1, seed: number): P2[] => {
  const q: P2[] = []; for (let i = 0; i < n; i++) for (let j = 0; j < 7; j++) { const u = j / 7, x = lerp(x0, x1, (i + u) / n); q.push([x, y(x) + sd * L * (0.6 + 0.7 * hash2(i, seed)) * hump(u, 0.5 + 0.25 * Math.sign(i - n / 2 + 0.01))]); }
  q.push([x1, y(x1)]); return q;
};
const foot = (s: ChickS): P2 => U(0, s.o.hop);
/** the whole-body affine about its feet */
export const chickT = (s: ChickS, q: P2): P2 => { const o = foot(s), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy, c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
export const chickPts = (s: ChickS): P2[] => [U(-0.35, -0.03), U(0.35, 0.62), U(-0.35, 0.62), U(0.35, -0.03)].map((q) => chickT(s, q));
/** the face centre (units, before the affine) */
export const chickFace = (s: ChickS): P2 => U(0.02 * s.o.turn, CHICK_FACE - 0.035 * s.o.snug - 0.02 * s.o.sit);
export const drawChick = (p: Pen, s: ChickS, rimC = "#ffc4dc") => {
  const o = s.o, g = p.g, T = o.turn, fo = foot(s), olS = p.ol, d = dims(s), pr = cl01(o.press); p.ol = 5;
  g.save(); g.translate(fo[0], fo[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); g.translate(-300, -975); g.lineCap = "round"; g.lineJoin = "round";
  // the flat round feet, three soft toes (sitting: they swing up in front, toes at us)
  const hide = cl01((o.snug - 0.06) / 0.62), hs = hide * hide * (3 - 2 * hide);   // (snuggling: the feet draw in behind its own fluff)
  for (const sd of [-1, 1]) if (hide < 1) {
    const q = U(sd * (0.084 + 0.035 * o.sit - 0.02 * hs) + 0.02 * T, 0.034 + 0.026 * o.sit + 0.055 * hs), rx = M(0.06), ry = M(0.027 + 0.02 * o.sit), toe = [-0.62, 0, 0.62].map((k): [number, number, number] => [q[0] + k * rx, q[1] + (o.sit > 0.5 ? -0.5 : 0.3) * ry, rx * 0.4]);
    for (const [x, y, r] of toe) p.ell(x, y, r, Math.min(r, ry * 0.8), P.foot, 9); p.ell(q[0], q[1], rx, ry, P.foot, 9); for (const [x, y, r] of toe) p.ell(x, y, r, Math.min(r, ry * 0.8), P.foot, 0); p.ell(q[0], q[1], rx, ry, P.foot, 0);
    p.ell(q[0] - rx * 0.2, q[1] - ry * 0.35, rx * 0.42, ry * 0.22, rgba("#ffd08a", 0.9), 0);
  }
  const L = fluffL(s), pts = ring(s, 0, L, RIM);
  p.shadedFill(pts, "#b4bdd8", P.fluffLo, s.lt, M(0.25), 0.4);
  const down = () => {
    for (let i = 0; i < 74; i++) {
      const lat = -0.92 + 1.0 * hash2(i, 21), lon = -1.35 + 2.7 * ((i * 0.618) % 1) + 0.75 * T, cl = Math.sqrt(1 - lat * lat); if (Math.abs(lon) > 1.3) continue;
      const x = d.rx * Math.sin(lon) * cl, y = d.cy + d.dn * lat, k = Math.cos(lon), l = 0.012 + 0.012 * hash2(i, 4), q = U(x, y), cu = (hash2(i, 8) - 0.5) * 0.5 + 0.35 * Math.sin(lon) + 0.8 * o.hl;
      local(p, q[0], q[1], cu, () => p.stroke(thru([0, -M(l)], [M(l * 0.28) * (i % 2 ? 1 : -1), 0], [0, M(l)], 6), 4.6 * (0.6 + 0.4 * k), i % 3 ? rgba("#ffffff", 0.62 * k) : rgba("#6b78a8", 0.5 * k)));
    }
  };
  p.clip(pts, () => {
    glow(p, ...U(0.05 * T - 0.02, 0.1), M(0.23), "#eef2ff", 0.95); glow(p, ...U(0.05 * T, 0.0), M(0.12), "#8f9ac8", 0.55);                      // the pale tummy, a soft shade where it sits on the snow
    // the second row of the rim: a paler ring of down just inside the edge
    const r2 = ring(s, -0.026, L * 0.95, ROW2); p.path(r2, true); g.strokeStyle = rgba("#e6ebfa", 0.55); g.lineWidth = 5; g.stroke();
    // commas of down, light and dark, on the round ball (they slide with the turn)
    down();
  });
  // THE FACE: the dark cap, the white round mask (two round cheeks in one soft shape), huge wet eyes, a tiny beak
  const F = chickFace(s), cx = (u: number) => F[0] + M(Math.sin(Math.asin(Math.max(-0.98, Math.min(0.98, u))) + 0.8 * T) * 0.2), kx = (u: number) => Math.max(0.55, Math.cos(Math.asin(u) + 0.8 * T) / Math.cos(Math.asin(u))), fy = (v: number) => F[1] - M(v - 0.028 * o.pitch);
  const rot = (q: P2): P2 => { const c = Math.cos(-o.tilt), n = Math.sin(-o.tilt), x = q[0] - F[0], y = q[1] - F[1]; return [F[0] + x * c - y * n, F[1] + x * n + y * c]; };
  g.save(); g.translate(F[0], F[1]); g.rotate(o.tilt); g.translate(-F[0], -F[1]);
  p.clip(pts.map(rot), () => {
    const e = (x: number) => fy(-0.012) + M(0.05) * Math.max(0, 1 - ((x - F[0] - M(0.05 * T)) / M(0.25)) ** 2);
    const soft = tuftLine(F[0] - M(0.32), F[0] + M(0.32), (x) => e(x) + M(0.008), 13, M(0.024), 1, 3); p.poly([...soft, [F[0] + M(0.4), F[1] - M(0.5)], [F[0] - M(0.4), F[1] - M(0.5)]], "#7c87b4", 0);
    const cap = tuftLine(F[0] - M(0.32), F[0] + M(0.32), (x) => e(x) - M(0.004), 15, M(0.022), 1, 7), all: P2[] = [...cap, [F[0] + M(0.4), F[1] - M(0.5)], [F[0] - M(0.4), F[1] - M(0.5)]];
    const top = U(0, d.cy + d.up), gr = g.createLinearGradient(0, top[1], 0, fy(-0.03)); gr.addColorStop(0, "#565f94"); gr.addColorStop(0.45, P.cap); gr.addColorStop(1, "#2f3558"); p.path(all, true); g.fillStyle = gr; g.fill();
    // the sheen on the crown + short strokes of down in it
    glow(p, F[0] + M(0.05 * T - 0.07), top[1] + M(0.075), M(0.13), "#93a4ee", 0.6);
    for (let i = 0; i < 26; i++) { const lon = -1.25 + 2.5 * ((i * 0.618) % 1) + 0.6 * T, h = 0.12 + 0.85 * hash2(i, 31), x = d.rx * Math.sin(lon) * Math.sqrt(1 - h * h * 0.92), k = Math.cos(lon); if (Math.abs(lon) > 1.25) continue; const q = U(x, d.cy + 0.02 + d.up * h), l = 0.013 + 0.01 * hash2(i, 2); local(p, q[0], q[1], 0.9 * Math.sin(lon) + 0.9 * o.hl, () => p.stroke(thru([0, -M(l)], [M(l * 0.25), 0], [0, M(l)], 6), 4.2, rgba(i % 3 ? "#8593d4" : "#232845", 0.55 * k))); }
  });
  // the white mask: two round cheeks, a downy edge, a soft cool shade under it
  const jw = 1 + 0.09 * o.jelly, mk = (e: number, tl: number): P2[] => { const q: P2[] = []; for (let i = 0; i < 26; i++) for (let j = 0; j < 6; j++) { const a = ((i + j / 6) / 26) * Math.PI * 2, c = Math.cos(a), S = Math.sin(a), notch = S > 0 ? 0.036 * Math.exp(-((c / 0.24) ** 2)) : 0, low = S < 0 ? 0.92 : 1, h = tl * hump(j / 6, 0.5 - 0.2 * Math.sign(c)) * (0.6 + 0.7 * hash2(i, 13)); q.push([cx(0) + M((0.18 + 0.014 * pr + e + h) * c * jw * (1 - 0.12 * Math.abs(T)) + 0.012 * T), fy(-0.002) - M(((0.13 * low + e + h) * S) / jw - notch * S)]); } return q; };
  p.poly(mk(0.007, 0.011), rgba("#9aa5d2", 0.75), 0); const mask = mk(0, 0.0095); p.poly(mask, P.mask, 0);
  p.clip(mask, () => { glow(p, cx(0), fy(-0.135), M(0.17), "#c9d2f4", 0.8); glow(p, cx(0), fy(0.02), M(0.1), "#ffffff", 0.9); });
  // the cheeks (round, pink; they swell + get rosier with the pressure, wobble like jelly)
  for (const sd of [-1, 1]) { const c: P2 = [cx(sd * 0.68), fy(-0.062) + M(0.014 * o.jelly * sd)], r = 0.043 * (1 + 0.34 * pr); glow(p, c[0], c[1], M(r * 1.9), pr > 0.1 ? "#ff7f98" : P.cheek, 0.7); p.ell(c[0], c[1], M(r) * kx(sd * 0.68) * jw, (M(r) * 0.74) / jw, rgba("#ff8aa6", 0.72 + 0.12 * pr), 0); p.ell(c[0] - M(r * 0.3), c[1] - M(r * 0.32), M(r * 0.28) * kx(sd * 0.68), M(r * 0.13), rgba(WHITE, 0.7), 0); }
  // snuggled: its own fluff comes up over the cheeks
  if (o.snug > 0.03) p.clip(pts.map(rot), () => { const y0 = fy(-0.155 + 0.083 * cl01(o.snug)), top = (x: number) => y0 - M(0.05) * cl01(o.snug) * Math.min(1, Math.abs((x - F[0]) / M(0.2))) ** 2; for (const [dy, c, n, sd] of [[0, "#8f9bc8", 11, 5], [0.009, "#c7d0ea", 12, 6], [0.04, "#e3e8f8", 13, 8]] as [number, string, number, number][]) p.poly([...tuftLine(F[0] - M(0.32), F[0] + M(0.32), (x) => top(x) + M(dy), n, M(0.019), -1, sd), [F[0] + M(0.4), F[1] + M(0.5)], [F[0] - M(0.4), F[1] + M(0.5)]], rgba(c, dy > 0.02 ? 0.75 : 1), 0); alpha(p, cl01(o.snug * 1.5), () => p.clip([...tuftLine(F[0] - M(0.32), F[0] + M(0.32), (x) => top(x) + M(0.04), 13, M(0.012), -1, 8), [F[0] + M(0.4), F[1] + M(0.5)], [F[0] - M(0.4), F[1] + M(0.5)]], down)); });
  // the eyes: deep, wet, a lit pool below, three round highlights
  const sp = cl01(o.spark), R = 0.0505 + 0.0125 * sp, sqz = 0.8 * cl01((pr - 0.25) / 0.6);
  for (const [sd, lid] of [[-1, o.lidL], [1, o.lidR]] as [number, number][]) {
    const u = sd * 0.445, x = cx(u) + M(0.006 * o.look[0]), y = fy(0.024 - 0.008 * o.look[1]), k = kx(u), rx = M(R) * k, ry = M(R * 1.13), l = cl01(lid);
    if (l > 0.85) { p.stroke(thru([x - rx * 0.95, y], [x, y + ry * 0.55], [x + rx * 0.95, y], 14), 10); p.stroke(thru([x + sd * rx * 0.95, y], [x + sd * rx * 1.06, y + ry * 0.04], [x + sd * rx * 1.16, y - ry * 0.02], 4), 7); continue; }
    const E: P2[] = Array.from({ length: 48 }, (_, i): P2 => { const a = (i / 48) * Math.PI * 2; return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; });
    p.poly(E, "#1a1130", 4); p.clip(E, () => {
      const lx = o.look[0] * rx * 0.16, ly = o.look[1] * ry * 0.16; glow(p, x + lx, y + ry * 0.6 + ly, rx * 1.2, "#5b4be8", 0.85); glow(p, x + lx, y + ry * 0.82 + ly, rx * 0.95, "#79dcff", 0.75); glow(p, x + lx + rx * 0.1, y + ry * 0.95 + ly, rx * 0.6, "#ffd9f0", 0.55);
      const h = 0.35 + 0.075 * sp; p.ell(x - rx * 0.3 + lx, y - ry * 0.36 + ly, rx * h, ry * h, WHITE, 0); p.ell(x + rx * 0.4 + lx, y + ry * 0.3 + ly, rx * 0.19, ry * 0.19, rgba(WHITE, 0.97), 0); p.ell(x + rx * 0.38 + lx, y - ry * 0.44 + ly, rx * (0.07 + 0.08 * sp), ry * (0.07 + 0.08 * sp), WHITE, 0); p.ell(x - rx * 0.2 + lx, y + ry * 0.62 + ly, rx * 0.1 * sp, ry * 0.08 * sp, rgba(WHITE, 0.9), 0);
    });
    if (l > 0.04) { const yl = y - ry + 2 * ry * l, w = rx * Math.sqrt(Math.max(0, 1 - ((yl - y) / ry) ** 2)); const bow = o.brow < -1 ? 2 : ry * 0.26 * Math.sin(Math.PI * l), q = thru([x - w, yl - bow * 0.4], [x, yl + bow], [x + w, yl - bow * 0.4], 14); p.clip(E, () => p.poly([...q, [x + rx * 1.2, y - ry * 1.3], [x - rx * 1.2, y - ry * 1.3]], "#dfe4f8", 0)); p.stroke(q, lerp(8.5, 5, cl01(o.snug * 2))); }
    // the clench: the round cheeks push the lower lids up (the same squint as BEAN's)
    if (sqz > 0.02) { const yl = y + ry * (1 - 0.62 * sqz), w = rx * Math.sqrt(Math.max(0, 1 - ((yl - y) / ry) ** 2)), up = ry * 0.24 * sqz, q = thru([x - w - 2, yl + 3], [x, yl - up], [x + w + 2, yl + 3], 14); const E2 = E.map(([a, b]): P2 => [x + (a - x) * 1.07, y + (b - y) * 1.07]); p.clip([...q, [x + rx * 1.3, y + ry * 1.3], [x - rx * 1.3, y + ry * 1.3]], () => p.poly(E2, "#ffd3e0", 0)); p.stroke(q, 6.5); }
  }
  // two soft pale brow dabs on the cap: only when it has an opinion (flat = not impressed, lifted = melting)
  const bk = cl01(Math.max(-o.brow / 6, (pr - 0.2) / 0.4)); if (bk > 0.03) for (const sd of [-1, 1]) { const x = cx(sd * 0.43), y = fy(0.111 + 0.012 * pr), w = M(0.02) * bk * kx(sd * 0.43), wy = M(0.013) * pr; p.stroke(thru([x - sd * w, y - wy], [x, y - M(0.004) * pr], [x + sd * w, y + wy * 0.5], 8), 9.5, "#aebcf4"); }
  // the tiny closed beak; under it THE CLENCH (last laugh)
  const by = fy(-0.03 + 0.012 * pr), bw = M(0.028) * Math.max(0.8, kx(0)), bh = M(0.02), bx = cx(0) + M(0.012 * T);
  if (pr > 0.3) for (const sd of [-1, 1]) glow(p, bx + sd * M(0.085), fy(-0.082), M(0.07), "#ff6f92", 0.7 * cl01((pr - 0.3) / 0.4));
  if (pr > 0.3) local(p, bx, fy(-0.09), 0, () => clenchMouth(p, 0.1 + 0.9 * pr, HEAD_K * 0.92, 1.45));
  const D: P2[] = [...thru([bx - bw, by], [bx - bw * 0.4, by - bh * 0.85], [bx, by - bh], 6), ...thru([bx, by - bh], [bx + bw * 0.4, by - bh * 0.85], [bx + bw, by], 6), ...thru([bx + bw, by], [bx + bw * 0.45, by + bh * 0.8], [bx, by + bh], 6), ...thru([bx, by + bh], [bx - bw * 0.45, by + bh * 0.8], [bx - bw, by], 6)];
  p.poly(D, P.beak, 5); p.clip(D, () => p.ell(bx, by + bh * 0.9, bw, bh * 0.6, rgba("#e06a1e", 0.6), 0)); p.ell(bx - bw * 0.25, by - bh * 0.4, bw * 0.26, bh * 0.2, rgba(WHITE, 0.9), 0);
  g.restore();
  // a warm key rim, the place's back light, the ink
  p.clip(pts, () => { for (const [q, al, c] of [[-10, 0.65, "#ffffff"], [12, 0.85, rimC]] as [number, number, string][]) { const dx = Math.cos(s.lt) * q, dy = Math.sin(s.lt) * q * 0.7; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { pts.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(c, al); g.fill("evenodd"); } });
  p.inkRing(pts, 6, 6, 0.4);
  // the little flippers: flat downy leaves resting on its sides; they lift a hair for balance
  const flap = 0.4 * cl01(o.hop * 7) + 0.18 * o.puffed + 0.2 * Math.max(0, o.hy);
  for (const [sd, own] of [[-1, o.aR[1]], [1, o.aL[1]]] as [number, number][]) {
    const k = 1 - 0.35 * cl01(sd * T), q = U(sd * (d.rx - 0.03) + 0.03 * T, 0.25 - 0.02 * o.snug - 0.02 * o.sit);
    local(p, q[0], q[1], -sd * (0.06 + 0.6 * Math.min(1, flap + own)), () => {
      const X = (x: number, y: number): P2 => [sd * M(x) * k, M(y)], c: P2[] = [...thru(X(-0.032, 0), X(-0.004, -0.032), X(0.027, 0.004), 10), ...thru(X(0.027, 0.004), X(0.042, 0.07), X(0.03, 0.122), 10).slice(1), ...thru(X(0.03, 0.122), X(0.024, 0.136), X(0.013, 0.128), 5).slice(1), ...thru(X(0.013, 0.128), X(0.006, 0.143), X(-0.003, 0.126), 5).slice(1), ...thru(X(-0.003, 0.126), X(-0.029, 0.07), X(-0.032, 0), 10).slice(1)];
      p.gradFill(c, "#8e9ac4", "#5f6b9c", s.lt, 0.25); p.clip(c, () => { for (const [x, y] of [[0.004, 0.03], [0.018, 0.06], [-0.006, 0.075], [0.012, 0.098]]) { const a = X(x, y), b = X(x - 0.002, y + 0.018); p.stroke([a, b], 4.2, rgba("#d5dcf4", 0.7)); } }); p.poly(c, null, 5);
    });
  }
  // two tiny soft down curls on the crown (they whip after the head)
  { const q = U(0.02 * T + 0.075 * o.hl, d.cy + d.up + 0.008); for (const [an, l] of [[-0.35, 0.052], [0.42, 0.043]] as [number, number][]) local(p, q[0], q[1], an + o.hl * 1.9 + 0.1 * cycSin(s.f, 1, an), () => { const c = thru([0, 5], [M(0.007) * Math.sign(an), -M(l * 0.6)], [M(0.02) * Math.sign(an), -M(l) * (1 + 0.35 * o.hy)], 8); p.stroke(c, 15, INK); p.stroke(c.slice(0, -1), 6, "#565f94"); }); }
  g.restore(); p.ol = olS; void mul;
};
