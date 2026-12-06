// (QA-B fix A1-A4, B12) THE TRICK HAND: a dedicated drawing of BEAN's LEFT hand flat on the table for shots 6-7, built for the LOW
// three-quarter camera at table height (C6flat / C6side) and the meme close-up (C7meme). A tiny 3D landmark model (palm centre, frame
// v = along the fingers, n = the back of the hand, u = toward the little finger; four 3-bone fingers + a 2-bone thumb) is posed from
// trickAt / memeAt, then PROJECTED onto one camera-facing card and drawn as a cartoon: a domed back of the hand with knuckle bumps,
// five separate inked fingers with nails, the MIDDLE finger folded UNDER (its knuckle down on the wood), index + little lifting freely
// (rotating up about their knuckles, never bending sideways), the RING finger arching + trembling while its tip stays on the table.
// Planted fingertips are SOLVED onto the table top (TABLE_Y) every frame, so the gap under a fingertip only opens when a finger lifts.
// The same capsules feed the table shadow (cast handShadow) + fingerTipAt (fx anchors).
import { Pen } from "../bridge/toon";
import { SU } from "../bridge/cast";
import { V3, TABLE_Y, FPS, trickAt, memeAt, smooth, clamp01 } from "./story";
import { Card, worldU, cardDist } from "./fx_cam";
import { P2 } from "./cast_kit";
import { add, sub, mul, nrm, dot, cross, mix3, Cap, capPts } from "./cast_p3";
import { SKIN_B } from "./cast_bean";
import { SKIN_SH } from "./cast_fgb";

const INK = "#241726";
const sm = (x: number) => smooth(x);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** finger j (0 index .. 3 little): MCP lateral offset, splay, length scale, radius scale */
const FS = [-0.0285, -0.0095, 0.0098, 0.0282], SP = [-0.17, -0.05, 0.07, 0.21], LS = [1, 1.08, 1.02, 0.8], RS = [1, 1.04, 0.98, 0.86];
const L0 = [0.043, 0.026, 0.022], R0 = [0.0108, 0.0101, 0.0094, 0.0088];
const HT = 0.0125; // palm half thickness
export type Digit = { P: V3[]; r: number[]; nd: V3[]; tuck?: boolean };
export type TrickHand = { Pc: V3; v: V3; n: V3; u: V3; W: V3; fingers: Digit[]; thumb: Digit; top: V3[]; bot: V3[]; dome: V3[]; knuck: V3[]; strain: number; ph: number };

/** the palm outline (a along v, b along u) */
const OUT: [number, number][] = [[-0.05, -0.027], [-0.05, 0.026], [-0.012, 0.034], [0.03, 0.037], [0.046, 0.03], [0.051, 0.01], [0.051, -0.009], [0.046, -0.029], [0.018, -0.039], [-0.022, -0.035]];

const chain = (M: V3, v: V3, n: V3, u: V3, th: number[], sp: number, L: number[], R: number[]): Digit => {
  const P: V3[] = [M], nd: V3[] = [];
  let a = 0, Q = M;
  for (let k = 0; k < 3; k++) {
    a += th[k];
    const d = nrm(add(sub(mul(v, Math.cos(a)), mul(n, Math.sin(a))), mul(u, sp)));
    Q = add(Q, mul(d, L[k])); P.push(Q); nd.push(nrm(add(mul(n, Math.cos(a)), mul(v, Math.sin(a)))));
  }
  return { P, r: R, nd };
};

/** the hand at (id, f): Pc/v/n = BEAN's palm centre + frame (from cast leftArm's lay path) */
export const trickHand = (id: number, f: number, Pc0: V3, v: V3, n: V3, lay0: number): TrickHand => {
  const t = f / FPS, Tr = trickAt(id, t), M = memeAt(id, t);
  const lay = id === 7 ? 1 : lay0, fold = id === 7 ? 1 : sm(Tr.fold);
  const plant = sm((lay - 0.62) / 0.38);
  const u = nrm(cross(n, v));
  // the middle knuckle folded under lifts the palm (a little arch)
  let Pc = add(Pc0, mul([0, 1, 0], 0.021 * fold * plant));
  const strain = id === 7 ? 1 : Tr.strain * Tr.lift, ph = id === 7 ? M.ring : Tr.tremble;
  const others = id === 6 ? Tr.others : 0;
  const build = (C: V3) => {
    const fingers: Digit[] = [];
    for (let j = 0; j < 4; j++) {
      const L = L0.map((x) => x * LS[j]), R = [R0[j] * RS[0], R0[j] * 0.94, R0[j] * 0.88, R0[j] * 0.84];
      let off = FS[j];
      if (j === 2 && strain > 0.01) off += 0.0016 * ph * strain; // the ring finger TREMBLES (frame pairs)
      const Mj = add(add(C, mul(v, 0.045 - 0.004 * Math.abs(j - 1.5))), mul(u, off));
      if (j === 1) {
        // THE FOLD: the middle finger curls DOWN + back UNDER the palm, its middle knuckle on the wood
        const th = [lerp(0.08, 1.42, fold), lerp(0.1, 2.25, fold), lerp(0.05, 1.0, fold)];
        const D = chain(Mj, v, n, u, th, SP[j] * (1 - 0.7 * fold), L, R);
        D.tuck = fold > 0.5;
        fingers.push(D);
        continue;
      }
      let th2 = lerp(0.12, 0.3, plant), th3 = lerp(0.06, 0.14, plant);
      if (j === 2) th2 += 0.38 * strain; // the ring finger ARCHES (its knuckle humps) while its tip stays stuck
      const lift = (j === 0 || j === 3) ? others : 0;
      th2 *= 1 - 0.75 * lift; th3 *= 1 - 0.75 * lift;
      // solve the base flex so the tip rests ON the table (planted), then the free lift rotates the whole finger up about the knuckle
      const tipY = (th1: number) => { const D = chain(Mj, v, n, u, [th1, th2, th3], SP[j], L, R); return D.P[3][1] - R[2]; };
      let lo = -0.9, hi = 1.3;
      const goal = TABLE_Y + 0.0008 + (j === 2 ? (id === 7 ? 0.0012 + 0.0008 * ph : Tr.ringUp * Tr.lift) : 0);
      for (let k = 0; k < 28; k++) { const mid = (lo + hi) / 2; if (tipY(mid) > goal) lo = mid; else hi = mid; }
      const th1s = (lo + hi) / 2, th1 = lerp(0.06, th1s, plant) - 0.55 * lift;
      fingers.push(chain(Mj, v, n, u, [th1, th2, th3], SP[j] * (1 - 0.7 * lift), L, R));
    }
    // the thumb: from the heel of the palm out + forward to the table on the thumb side
    const B0 = add(add(add(C, mul(u, -0.026)), mul(v, -0.03)), mul(n, -0.004));
    let Tt = add(add(add(C, mul(u, -0.07)), mul(v, 0.03)), mul(n, -0.012));
    Tt = [Tt[0], lerp(Tt[1], TABLE_Y + 0.0105, plant), Tt[2]];
    const Mid = add(mix3(B0, Tt, 0.52), mul(n, 0.011));
    const thumb: Digit = { P: [B0, Mid, Tt], r: [0.0135, 0.0118, 0.0106], nd: [n, nrm(add(mul(n, 0.8), mul(sub(Tt, Mid), 6)))] };
    const pt = (a: number, b: number, c: number) => add(add(add(C, mul(v, a)), mul(u, b)), mul(n, c));
    const top = OUT.map(([a, b]) => pt(a, b, HT)), bot = OUT.map(([a, b]) => pt(a, b, -HT));
    const dome = [pt(-0.02, -0.012, HT + 0.008), pt(0.0, 0.004, HT + 0.01), pt(0.02, 0.012, HT + 0.007), pt(0.012, -0.02, HT + 0.006)];
    const knuck = fingers.map((D) => add(D.P[0], mul(n, HT * 0.85)));
    return { fingers, thumb, top, bot, dome, knuck };
  };
  let H = build(Pc);
  // never through the table: lift the whole hand by the deepest penetration (the tucked middle finger, the palm)
  let pen = 0;
  for (const Q of H.bot) pen = Math.max(pen, TABLE_Y + 0.001 - Q[1]);
  H.fingers[1].P.forEach((Q, k) => { pen = Math.max(pen, TABLE_Y + H.fingers[1].r[Math.max(0, k - 1)] - Q[1]); });
  if (pen > 0.0003) { Pc = add(Pc, [0, pen, 0]); H = build(Pc); }
  return { Pc, v, n, u, W: sub(Pc, mul(v, 0.049)), ...H, strain, ph };
};

/** the hand's world capsules (table shadow) */
export const trickCaps = (T: TrickHand): Cap[] => {
  const out: Cap[] = [];
  for (const D of [...T.fingers, T.thumb]) for (let k = 0; k < D.P.length - 1; k++) out.push({ a: D.P[k], b: D.P[k + 1], ra: D.r[k], rb: D.r[Math.min(k + 1, D.r.length - 1)] });
  const N = T.bot.length;
  for (let k = 0; k < N / 2; k++) out.push({ a: T.bot[k], b: T.bot[(k + N / 2) % N], ra: 0.014, rb: 0.014 });
  return out;
};
/** fingertip i (0 thumb .. 4 little), world */
export const trickTip = (T: TrickHand, i: number): V3 => {
  if (i === 0) return T.thumb.P[2];
  const D = T.fingers[i - 1];
  if (D.tuck) return add(D.P[1], [0, -D.r[0], 0]);
  const a = D.P[2], b = D.P[3];
  return add(b, mul(nrm(sub(b, a)), D.r[2]));
};

// ---------------- the drawing ----------------
type Pr = { p: P2; s: number; d: number };
export type TrickDraw = { T: TrickHand; K: Card; C: V3; F: V3 };
const projector = (K: Card, C: V3) => {
  const nK: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)], dK = cardDist(K, C), u = SU * K.S;
  return (P: V3, r = 0): Pr => { const dp = dot(nK, sub(C, P)); return { p: worldU(K, P, C), s: (r / u) * (dK / Math.max(1e-3, dp)), d: dp }; };
};
const shadeA = (g: CanvasRenderingContext2D, pts: P2[], col: string) => { g.beginPath(); pts.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); g.closePath(); g.fillStyle = col; g.fill(); };
const ellipseAx = (c: P2, a: P2, b: P2, n = 24): P2[] => { const o: P2[] = []; for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; o.push([c[0] + a[0] * Math.cos(t) + b[0] * Math.sin(t), c[1] + a[1] * Math.cos(t) + b[1] * Math.sin(t)]); } return o; };
const chaikin = (pts: P2[], it = 2): P2[] => {
  let P = pts;
  for (let k = 0; k < it; k++) { const o: P2[] = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; o.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } P = o; }
  return P;
};
const hull2 = (pts: P2[]): P2[] => {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: P2[] = [], up: P2[] = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};

/** a stable key for the drawing (quantised projected geometry) */
export const trickKey = (R: TrickDraw) => {
  const pj = projector(R.K, R.C);
  let h = 0;
  const mixN = (x: number) => { h = (h * 31 + Math.round(x * 2)) | 0; };
  for (const D of [...R.T.fingers, R.T.thumb]) for (const Q of D.P) { const a = pj(Q).p; mixN(a[0]); mixN(a[1]); }
  for (const Q of R.T.top) { const a = pj(Q).p; mixN(a[0]); mixN(a[1]); }
  return `${h}|${Math.round(R.T.strain * 10)}|${R.T.fingers[1].tuck ? 1 : 0}`;
};

export const drawTrickHand = (p: Pen, R: TrickDraw) => {
  const g = p.g, T = R.T, pj = projector(R.K, R.C);
  const toC = (P: V3) => nrm(sub(R.C, P));
  const inkW = pj(T.Pc, 0.0021).s;
  const skin = SKIN_B, sh = SKIN_SH, red = "#ff9a8a";
  const ringRed = clamp01(T.strain);
  const digit = (D: Digit, j: number) => {
    const col = j === 3 && ringRed > 0.05 ? mixHex(skin, red, 0.55 * ringRed) : skin;
    const segs: { a: Pr; b: Pr; ra: number; rb: number }[] = [];
    const n0 = D.tuck ? 1 : D.P.length - 1;
    for (let k = 0; k < n0; k++) { const a = pj(D.P[k], D.r[Math.max(0, k - 1)] * (k === 0 ? 1.0 : 1)), b = pj(D.P[k + 1], D.r[Math.min(k, D.r.length - 1)]); segs.push({ a, b, ra: a.s, rb: b.s }); }
    const polys = segs.map((s) => capPts({ a: s.a.p, b: s.b.p, ra: s.ra, rb: s.rb }, 12));
    const inkP = segs.map((s) => capPts({ a: s.a.p, b: s.b.p, ra: s.ra + inkW, rb: s.rb + inkW }, 12));
    for (const q of inkP) shadeA(g, q, INK);
    for (const q of polys) shadeA(g, q, col);
    // a soft shade along the side away from the lamp (lower right), clipped to the finger
    g.save(); g.beginPath(); for (const q of polys) { q.forEach((z, i) => (i ? g.lineTo(z[0], z[1]) : g.moveTo(z[0], z[1]))); g.closePath(); } g.clip();
    for (const s of segs) { const ox = 0.45 * s.ra, oy = 0.55 * s.ra; g.lineCap = "round"; g.strokeStyle = j === 3 && ringRed > 0.05 ? mixHex(sh, "#e06a5a", 0.5 * ringRed) : sh; g.lineWidth = s.ra * 0.9; g.beginPath(); g.moveTo(s.a.p[0] + ox, s.a.p[1] + oy); g.lineTo(s.b.p[0] + ox, s.b.p[1] + oy); g.stroke(); }
    g.restore();
    // crease ticks at the joints
    g.strokeStyle = "rgba(36,23,38,0.55)"; g.lineCap = "round"; g.lineWidth = inkW * 0.55;
    for (let k = 1; k < segs.length; k++) {
      const A = segs[k - 1].a.p, B = segs[k].b.p, c = segs[k].a.p, dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, r = segs[k].ra * 0.55;
      if (l < segs[k].ra * 1.2) continue;
      for (const o of [-0.18, 0.18]) { g.beginPath(); g.moveTo(c[0] - nx * r + (dx / l) * o * r, c[1] - ny * r + (dy / l) * o * r); g.lineTo(c[0] + nx * r * 0.6 + (dx / l) * o * r, c[1] + ny * r * 0.6 + (dy / l) * o * r); g.stroke(); }
    }
    // the nail (on the back of the last segment, if it faces the lens)
    if (!D.tuck && D.P.length === 4) {
      const a = D.P[2], b = D.P[3], d = nrm(sub(b, a)), nd = D.nd[2], r = D.r[2];
      if (dot(nd, toC(b)) > 0.05) {
        const c0 = add(add(b, mul(d, -r * 0.55)), mul(nd, r * 0.8)), side = nrm(cross(d, nd));
        const C2 = pj(c0).p, A2 = pj(add(c0, mul(d, r * 0.6))).p, B2 = pj(add(c0, mul(side, r * 0.62))).p;
        const E = ellipseAx(C2, [A2[0] - C2[0], A2[1] - C2[1]], [B2[0] - C2[0], B2[1] - C2[1]]);
        shadeA(g, E, "#ffe6df"); g.strokeStyle = "rgba(36,23,38,0.8)"; g.lineWidth = inkW * 0.6; g.beginPath(); E.forEach((z, i) => (i ? g.lineTo(z[0], z[1]) : g.moveTo(z[0], z[1]))); g.closePath(); g.stroke();
        g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(C2[0] - (B2[0] - C2[0]) * 0.3, C2[1] - (B2[1] - C2[1]) * 0.3 - (A2[1] - C2[1]) * 0.2, Math.hypot(B2[0] - C2[0], B2[1] - C2[1]) * 0.28, 0, Math.PI * 2); g.fill();
      }
    }
    // the folded middle finger: a round KNUCKLE on the wood (crease + highlight)
    if (D.tuck) {
      const k = pj(D.P[1], D.r[0]);
      g.strokeStyle = "rgba(36,23,38,0.6)"; g.lineWidth = inkW * 0.6; g.beginPath(); g.arc(k.p[0], k.p[1] - k.s * 0.1, k.s * 0.55, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
      g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.ellipse(k.p[0] - k.s * 0.3, k.p[1] - k.s * 0.45, k.s * 0.28, k.s * 0.16, -0.4, 0, Math.PI * 2); g.fill();
    }
  };
  // the folded middle finger's tucked segments: BEHIND the palm (only seen through the arch gap)
  const mid = T.fingers[1];
  if (mid.tuck) {
    const segs: P2[][] = [], ink: P2[][] = [];
    for (let k = 1; k < 3; k++) { const a = pj(mid.P[k], mid.r[k - 1]), b = pj(mid.P[k + 1], mid.r[k]); segs.push(capPts({ a: a.p, b: b.p, ra: a.s, rb: b.s }, 10)); ink.push(capPts({ a: a.p, b: b.p, ra: a.s + inkW, rb: b.s + inkW }, 10)); }
    for (const q of ink) shadeA(g, q, INK); for (const q of segs) shadeA(g, q, sh);
  }
  // the thumb (behind the palm's edge)
  digit(T.thumb, 0);
  // THE BACK OF THE HAND: a domed silhouette (top + bottom outlines + the dome), lit from the lamp (upper left)
  const sil = chaikin(hull2([...T.top, ...T.bot, ...T.dome].map((Q) => pj(Q).p)), 2);
  shadeA(g, sil.map((q) => q), INK);
  g.save(); g.lineJoin = "round"; g.lineWidth = inkW * 2; g.strokeStyle = INK; g.beginPath(); sil.forEach((z, i) => (i ? g.lineTo(z[0], z[1]) : g.moveTo(z[0], z[1]))); g.closePath(); g.stroke(); g.restore();
  let cx = 0, cy = 0, mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9;
  for (const q of sil) { cx += q[0] / sil.length; cy += q[1] / sil.length; mnx = Math.min(mnx, q[0]); mxx = Math.max(mxx, q[0]); mny = Math.min(mny, q[1]); mxy = Math.max(mxy, q[1]); }
  const gr = g.createLinearGradient(mnx, mny, mxx, mxy);
  gr.addColorStop(0, "#fff0e0"); gr.addColorStop(0.35, skin); gr.addColorStop(1, sh);
  shadeA(g, sil, gr as unknown as string);
  // the warm lamp glow on top of the hand
  const rg = g.createRadialGradient(cx - (mxx - mnx) * 0.15, mny + (mxy - mny) * 0.3, 0, cx, cy, (mxx - mnx) * 0.6);
  rg.addColorStop(0, "rgba(255,214,150,0.45)"); rg.addColorStop(1, "rgba(255,214,150,0)");
  shadeA(g, sil, rg as unknown as string);
  // the tendons on the back of the hand (the STRINGS!), wrist -> each knuckle
  g.strokeStyle = "rgba(200,120,110,0.35)"; g.lineCap = "round"; g.lineWidth = inkW * 0.9;
  const wr = pj(add(T.W, mul(T.n, HT + 0.004))).p;
  for (const Kn of T.knuck) { const b = pj(add(Kn, mul(T.n, 0.003))).p; g.beginPath(); g.moveTo(wr[0] * 0.6 + b[0] * 0.4, wr[1] * 0.6 + b[1] * 0.4); g.lineTo(b[0] * 0.85 + wr[0] * 0.15, b[1] * 0.85 + wr[1] * 0.15); g.stroke(); }
  // the fingers (farthest first), the ring finger + the tucked middle in the depth order
  const order = [0, 1, 2, 3].map((j) => ({ j, d: pj(T.fingers[j].P[1]).d })).sort((a, b) => b.d - a.d);
  for (const o of order) digit(T.fingers[o.j], o.j + 1);
  // the KNUCKLE bumps on the back (over the finger bases): highlight + an ink arc on top
  T.knuck.forEach((Kn, j) => {
    const k = pj(add(Kn, mul(T.n, 0.002)), T.fingers[j].r[0] * 0.95);
    g.fillStyle = "rgba(255,246,236,0.35)"; g.beginPath(); g.ellipse(k.p[0], k.p[1], k.s * 0.5, k.s * 0.28, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "rgba(36,23,38,0.7)"; g.lineWidth = inkW * 0.7; g.beginPath(); g.ellipse(k.p[0], k.p[1] + k.s * 0.1, k.s * 0.7, k.s * 0.42, 0, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
  });
  // the ring finger's STRAIN: tremble ticks either side of its middle knuckle + a sweat drop flying off (frame pairs)
  if (T.strain > 0.2) {
    const D = T.fingers[2], k = pj(D.P[1], D.r[1]), a = T.strain;
    g.strokeStyle = `rgba(36,23,38,${(0.9 * a).toFixed(2)})`; g.lineWidth = inkW * 1.1; g.lineCap = "round";
    const L = k.s * 1.1, o = T.ph > 0 ? 1 : -1;
    for (const sd of [-1, 1]) for (const yy of [-0.9, 0, 0.9]) {
      const x0 = k.p[0] + sd * (k.s * 1.55 + 0.15 * k.s * o), y0 = k.p[1] + yy * k.s * 0.8 - k.s * 0.4;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + sd * L * 0.75, y0 + yy * L * 0.35 - L * 0.1); g.stroke();
    }
  }
};
const mixHex = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * k)).join(",")})`;
};
