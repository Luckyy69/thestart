// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: THE SNOW (a broad flat polite creature), THE MARMOT (the town crier), THE NOISES (square blocks with faces), AIR (the hotel guests), the old car, the boards, the cushions.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, SQ_PAL, PL, Snow, Mar, Noise, Air, Kind, snowAt, marAt, blocksAt, airsAt, carAt, boardAt, flakeAt, gateAt, shaftY, shotAt, at, cellAt, DO, BEAT, k1, smooth, clamp01, hash2, placeOf } from "./story";
import { actAt } from "./sq_act";
import { P2, UM, rrect, thru, rgba, glow, WHITE, inkScaled, lightOf, camOf, F } from "./sq_kit";
import { CamB, ndc, visH } from "./sq_cam";
import { mixH } from "./sq_skit";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241736";
/** the clean card of one thing: bb = [x0, y0, x1, y1] (units from the anchor, y up); S = metres per unit; yaw0 = fixed (a door in its wall) */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, S: number, draw: (p: Pen) => void, inkK = 1, yaw0?: number) => {
  const [, , d] = ndc(B, A); if (d < 0.2) return; const w = (bb[2] - bb[0]) * S, h = (bb[3] - bb[1]) * S, ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = (kk * S) / UM, ink = Math.round(inkK * Math.max(0.24, Math.min(2.2, Math.pow(2.2 / ((ppm * S) / UM), 0.6))) * 20) / 20;
  const cx = ((bb[0] + bb[2]) / 2) * S, cy = ((bb[1] + bb[3]) / 2) * S, yaw = yaw0 ?? Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, yaw, roll, p: new THREE.Vector3(A[0] + Math.cos(yaw) * lx, A[1] + ly, A[2] - Math.sin(yaw) * lx), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate((-cx / S) * UM, (cy / S) * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
};
const R = (x0: number, y0: number, x1: number, y1: number, r: number, n = 8): P2[] => rrect(M(x0), -M(y1), M(x1), -M(y0), M(r), n);   // (y up)
const Z = (q: [number, number][]): P2[] => q.map(([x, y]) => [M(x), -M(y)]);
const box = (p: Pen, q: P2[], a: string, b: string, lt: number, w: number, ink = I) => { p.shadedFill(q, a, b, lt, M(w), 0.32); if (ink) p.poly(q, null, ink); };
const rim = (p: Pen, Q: P2[], lt: number, col: string) => p.clip(Q, () => { const g = p.g, bx = Math.cos(lt) * 10, by = Math.sin(lt) * 9; g.beginPath(); for (const [ox, oy] of [[0, 0], [-bx, -by]]) { Q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = col; g.fill("evenodd"); });
const FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
/** fat display letters: size = metres of the font, centred on (x, y up), at most maxW wide */
const txt = (p: Pen, s: string, x: number, y: number, size: number, fill: string, maxW: number) => { const g = p.g; g.save(); g.font = `900 ${M(size)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = fill; g.fillText(s, M(x), -M(y) + M(size) * 0.364, M(maxW)); g.restore(); };
/** a big eye: round-square white, a big pupil with two lights, a lid of its own colour; happy = a calm closed arc */
const eye = (p: Pen, x: number, y: number, rx: number, ry: number, look: [number, number], lid: number, lidC: string, ink: number, pk: number, happy: number, line = INK) => {
  if (lid > 0.88 || happy > 0.5) { const s = happy > 0.5 ? -1 : 1; p.stroke(thru([x - rx * 0.95, y + ry * 0.12], [x, y + s * ry * 0.5 + ry * 0.12], [x + rx * 0.95, y + ry * 0.12], 14), ink * 2, line); return; }
  const E = rrect(x - rx, y - ry, x + rx, y + ry, Math.min(rx, ry) * 0.8, 10); p.poly(E, WHITE, ink);
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, SQ_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? SQ_PAL.oMouth : col, 0);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017) * Math.sin(u * 6)]); } st(q); }
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else if (m === "bliss") st(thru([mx - M(0.075 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.075 * k), my - M(0.012)], 16));
  else st(thru([mx - M(0.1 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012)], 16));
};

// ---------------------------------------------------------------- THE SNOW (base = 0): one broad flat cover, many times wider than tall; its mouth is only a line
type SP = { top: string; mid: string; low: string; deep: string; gold: string; ln: string; lid: string; brow: string; ch: string };
const SPAL: Record<Snow["pal"], SP> = {
  blue: { top: "#f4eaff", mid: "#b9b8fb", low: "#7f86ee", deep: "#4f55c8", gold: "#ffb45e", ln: "#4a48b0", lid: "#9d9cf4", brow: "#5a58c4", ch: "#ff7fa8" },
  melt: { top: "#fff2c4", mid: "#f6bfa6", low: "#c98cc0", deep: "#8a62b8", gold: "#ffd04a", ln: "#8a4a90", lid: "#eaa49c", brow: "#a05a98", ch: "#ff6a7a" },
  night: { top: "#c4f6ee", mid: "#6cc4cc", low: "#3a8cae", deep: "#1f5a8c", gold: "#8af0d8", ln: "#145078", lid: "#58b0c0", brow: "#1a5a80", ch: "#5aa0d8" },
  morn: { top: "#fff0e0", mid: "#ffb8b4", low: "#d886c8", deep: "#8a6ad0", gold: "#ffd86a", ln: "#8a3e8c", lid: "#f29cb4", brow: "#a04a98", ch: "#ff7a90" },
  dusk: { top: "#ffe8ee", mid: "#d0acf2", low: "#9276e0", deep: "#5c48b8", gold: "#ffb06a", ln: "#5a3aa0", lid: "#b592ee", brow: "#6a48b8", ch: "#ff7ca4" },
};
/** a square corner pushing the cover up: steep on one side, flatter on the other, its tip cut off a little */
const corner = (x: number, [cx, a, l, r]: [number, number, number, number]) => { if (Math.abs(a) < 0.004) return 0; const d = x - cx, s = Math.abs(a), v = s * 1.12 - (d < 0 ? -d * l : d * r), u = Math.max(0, Math.min(s, v)); return Math.sign(a) * (u < s * 0.16 ? (u * u) / (s * 0.32) : u - s * 0.08); };
const topY = (s: Snow, x: number) => { const X = x + s.p[0] * 0.37, soft = 1 - 0.85 * s.ice; let y = s.h + soft * (0.018 * Math.sin(X * 2.3 + 0.6) + 0.009 * Math.sin(X * 5.1 + 1.9)); for (const [x0, a, t] of s.rip) { const d = Math.abs(x - x0); y += a * Math.exp(-t / 6) * Math.exp(-d * 0.9) * Math.cos(d * 7.5 - t * 0.62) * -1 * Math.min(1, (t + 1) / 2) * (1 - smooth((t - 15) / 7)); } for (const b of s.bul) y = Math.max(y, y + corner(x, b)) + Math.min(0, corner(x, b)); return y; };
const drawSnow = (p: Pen, s: Snow) => {
  const P = SPAL[s.pal], g = p.g, w = s.w, x1 = Math.min(w, s.edge), n = Math.round(w * 90), ice = s.ice, C = (c: string, i: string) => (ice > 0.01 && s.frost > 8 ? mixH(c, i, 0.5 * ice) : c);
  const line = (dy: number, a = 0, ph = 0, k = 1): P2[] => { const q: P2[] = []; for (let i = 0; i <= n; i++) { const x = -w + ((x1 + w) * i) / n, st = s.edge < 8 ? Math.min(1, Math.max(0, (x1 - x) / 0.05)) : 1, e = st < 1 ? s.h * 0.5 * (1 - Math.sqrt(1 - (1 - st) * (1 - st))) : 0; q.push([M(x), -M((topY(s, x) - s.h) * k + s.h - dy - e + a * Math.sin(x * 3.1 + ph) * (1 - 0.7 * ice))]); } return q; };
  const top = line(0), B: P2[] = [...top, [M(x1), M(1.2)], [-M(w), M(1.2)]];
  const lg = g.createLinearGradient(0, -M(s.h), 0, -M(s.h - 0.78)); lg.addColorStop(0, C(P.mid, "#c4f2ff")); lg.addColorStop(0.55, C(P.low, "#7cc0f0")); lg.addColorStop(1, C(P.deep, "#4a7cd4")); p.path(B, true); g.fillStyle = lg; g.fill();
  p.clip(B, () => {
    // three broad layers, one over the other, each with its own gently wavy edge
    const band = (dy: number, a: number, ph: number, c: string, al: number, ink: number) => { const q = line(dy, a, ph, 0.75); g.globalAlpha = al; p.path([...top, ...q.slice().reverse()], true); g.fillStyle = c; g.fill(); g.globalAlpha = 1; if (ink) p.stroke(q, ink, rgba(P.ln, 0.55)); };
    band(0.36, 0.016, 0.8, C(P.mid, "#a8e4fc"), 0.55, 4.5); band(0.2, 0.014, 2.6, C(P.top, "#dcf8ff"), 0.42, 4.5); band(0.088, 0.01, 0.2, C(P.top, "#f0fdff"), 1, 5);
    // the low golden light lies along the cover in long flat fields
    for (const [x, l, k] of [[-0.95, 0.5, 0.9], [-0.18, 0.34, 0.65], [0.62, 0.46, 1]] as number[][]) { const q: P2[] = []; for (let i = 0; i <= 12; i++) { const X = x + (l * i) / 12; q.push([M(X), -M(topY(s, X) - 0.012)]); } for (let i = 12; i >= 0; i--) { const X = x - 0.07 + (l * i) / 12; q.push([M(X), -M(topY(s, X) - 0.058)]); } p.poly(q, rgba(P.gold, 0.7 * k * (1 - 0.3 * ice)), 0); }
    for (const [x, y, z, r, c] of s.bul2) { const h = z / 2, q = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]): P2 => [M(x + a * Math.cos(r) - b * Math.sin(r)), -M(y + a * Math.sin(r) + b * Math.cos(r))]); g.save(); p.path(q, true); const l = g.createLinearGradient(0, q[2][1], 0, q[0][1]); l.addColorStop(0, rgba(P.top, 0.75)); l.addColorStop(0.5, rgba(c, 0.32)); l.addColorStop(1, rgba(P.deep, 0.1)); g.fillStyle = l; g.fill(); g.restore(); p.stroke([q[3], q[2]], 9, rgba(P.ln, 0.95)); p.stroke([q[2], q[1]].map(([a, b], i): P2 => (i ? [q[2][0] + (a - q[2][0]) * 0.72, q[2][1] + (b - q[2][1]) * 0.72] : [a, b])), 9, rgba(P.ln, 0.95)); p.stroke([q[3], q[0]].map(([a, b], i): P2 => (i ? [q[3][0] + (a - q[3][0]) * 0.45, q[3][1] + (b - q[3][1]) * 0.45] : [a, b])), 9, rgba(P.ln, 0.95)); p.stroke([[q[3][0] + 14, q[3][1] + 16], [q[2][0] - 14, q[2][1] + 16]], 8, rgba("#ffffff", 0.55)); }
    // melting: a broad wet shine; ice: hard straight slanting lights
    if (s.melt > 0.02) for (const [x, y, l] of [[-0.8, 0.16, 0.5], [0.1, 0.13, 0.42], [0.55, 0.27, 0.5], [-0.45, 0.33, 0.36]] as number[][]) { const q: P2[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14; q.push([M(x + l * u), -M(s.h - y + 0.012 * Math.sin(u * 5 + x))]); } p.stroke(q, 17 * s.melt, rgba("#ffffff", 0.7 * s.melt)); }
    if (ice > 0.01) { const X1 = s.frost > 8 ? w : s.frost; const F0: P2[] = [[-M(w), -M(2.6)], [M(X1 + 0.1), -M(2.6)], [M(X1 - 0.12), M(1)], [-M(w), M(1)]]; p.clip(F0, () => { if (s.frost < 8) { p.path(B, true); g.fillStyle = rgba("#7fe8f0", 0.42); g.fill(); } for (const [x, l, k] of [[-0.92, 0.1, 0.55], [-0.72, 0.035, 0.5], [-0.05, 0.13, 0.3], [0.7, 0.05, 0.5], [0.82, 0.12, 0.45], [1.3, 0.1, 0.4]] as number[][]) p.poly([[M(x), M(1)], [M(x + l), M(1)], [M(x + l + 0.62), -M(s.h + 0.3)], [M(x + 0.62), -M(s.h + 0.3)]], rgba("#ffffff", k), 0); p.stroke(line(0.03), 13, rgba("#ffffff", 0.95)); }); if (s.frost < 8 && s.frost > -1 && s.frost < 1.1) p.stroke(F0.slice(1, 3), 12, rgba("#ffffff", 0.9)); }
    if (s.face) {
      const y = s.ey, r = 0.105 * s.es, lk = s.look;
      for (const sd of [-1, 1]) p.poly(R(sd * (s.ex + r * 1.5) - 0.05 * s.es + sd * 0.03, y - r * 1.45, sd * (s.ex + r * 1.5) + 0.05 * s.es + sd * 0.03, y - r * 0.85, 0.02), rgba(P.ch, 0.35 + 0.35 * Math.min(1.4, s.blush)), 0);
      for (const sd of [-1, 1]) { const lid = sd < 0 ? s.lid : s.lid2; eye(p, M(sd * s.ex), -M(y), M(r * 1.06), M(r), lk, lid, P.lid, 7, 0.62, 0, SQ_PAL.ink); if (lid < 0.85) { const by = y + r + 0.035 + 0.022 * s.brow, tl = -sd * 0.03 * s.worry; p.poly(Z([[sd * s.ex - r * 0.85, by + (sd < 0 ? tl : -tl) * (sd < 0 ? -1 : 1) * 0], [sd * s.ex + r * 0.85, by], [sd * s.ex + r * 0.85, by + 0.034 * s.es], [sd * s.ex - r * 0.85, by + 0.034 * s.es]].map(([X, Y]): [number, number] => [X, Y + (sd < 0 ? 1 : -1) * (X - sd * s.ex) * 0.55 * s.worry])), P.brow, 4.5); } }
      const mx = 0.02 * lk[0], my = -M(s.my), k = s.mk; if (s.mouth === "gulp") p.stroke(thru([M(mx - 0.05 * k), my + 3], [M(mx), my - 6], [M(mx + 0.05 * k), my + 3], 10), 15, INK); else if (s.mouth === "full") { p.stroke(thru([M(mx - 0.135 * k), my + 2], [M(mx), my - 5], [M(mx + 0.135 * k), my + 2], 18), 15, INK); for (const sd of [-1, 1]) p.stroke(thru([M(mx + sd * 0.135 * k - sd * 0.008), my + 16], [M(mx + sd * (0.135 * k + 0.014)), my], [M(mx + sd * (0.135 * k - 0.004)), my - 18], 8), 12, INK); } else if (s.mouth === "tight") mouthL(p, "tight", M(mx), my, k, INK, 14); else mouthL(p, s.mouth, M(mx), my, k, INK, 14);
    }
  });
  p.stroke(top, 7.5, SQ_PAL.ink); if (s.edge < 8) p.stroke([top[top.length - 1], [M(x1), M(1.2)]], 7.5, SQ_PAL.ink);
};
// ---------------------------------------------------------------- THE MARMOT (feet = 0, 0; .62 broad): low, square, a short neck, the crier's flat hat
const drawMar = (p: Pen, m: Mar, lt: number) => {
  const A = "#a8705a", B0 = "#5c3048", CR = "#ffe2b8", W = 0.31, H0 = 0.5, g = p.g;
  for (const sd of [-1, 1]) box(p, R(sd * 0.17 - 0.095, 0, sd * 0.17 + 0.095, 0.06, 0.02), "#6a3c44", "#3a1c34", lt, 0.12, 6);
  for (const sd of [-1, 1]) { const o = 0.024 * m.arm; box(p, R(sd * (W + 0.012 + o) - 0.05, 0.15 + o, sd * (W + 0.012 + o) + 0.05, 0.27 + o, 0.028), "#8a5450", "#4e2a40", lt, 0.1, 6); }
  for (const sd of [-1, 1]) { box(p, R(sd * 0.235 - 0.062, 0.45, sd * 0.235 + 0.062, 0.555, 0.03), A, B0, lt, 0.12, 6); p.poly(R(sd * 0.235 - 0.03, 0.46, sd * 0.235 + 0.03, 0.525, 0.015), "#ff9a92", 0); }
  const Q = R(-W, 0.035, W, H0, 0.075, 10); p.shadedFill(Q, A, B0, lt, M(0.55), 0.3); p.clip(Q, () => {
    glow(p, -M(0.12), -M(0.44), M(0.3), "#ffc890", 0.4); for (const sd of [-1, 1]) p.poly(Z([[sd * 0.4, 0.28], [sd * 0.235, 0.285], [sd * 0.235, 0.34], [sd * 0.4, 0.35]]), rgba("#4e2840", 0.7), 0);
    // the scarf: one flat band right across, a square badge of office
    p.poly(R(-0.5, 0.085, 0.5, 0.165, 0.001), "#e23a4e", 6); p.poly(R(-0.5, 0.085, 0.5, 0.108, 0.001), "#9a1f44", 0); p.poly(R(-0.5, 0.138, 0.5, 0.15, 0.001), "#ffd05a", 0); p.poly(R(-0.5, -0.1, 0.5, 0.082, 0.001), rgba("#4a2440", 0.35), 0);
    p.poly(R(-0.185, 0.17, 0.185, 0.315, 0.05), CR, 0); }); rim(p, Q, lt, "rgba(255,226,170,0.85)"); p.poly(Q, null, I);
  p.poly(R(0.17, 0.07, 0.255, 0.155, 0.012), "#ffcf4a", 5); p.poly(R(0.192, 0.092, 0.233, 0.133, 0.005), "#c4721e", 0);
  const e = 0.081 * (1 + 0.14 * m.eyeK), y = 0.375; for (const sd of [-1, 1]) { p.poly(R(sd * 0.255 - 0.035, 0.275, sd * 0.255 + 0.035, 0.315, 0.012), rgba("#ff6a6a", 0.6), 0); eye(p, M(sd * 0.122), -M(y), M(e), M(e * 1.02), m.look, m.lid, "#c48870", 5.5, 0.6 * m.pupil, m.happy, INK); const by = -M(y + e + 0.012 + 0.014 * m.brow), d = -sd * M(0.018) * m.worry; if (m.lid < 0.88 || m.happy) p.stroke([[M(sd * 0.122 - 0.05), by - (sd < 0 ? -d : 0) * -1 * (sd < 0 ? 1 : 0) + (sd > 0 ? d : 0)], [M(sd * 0.122 + 0.05), by + (sd < 0 ? -d * -1 : 0) * -1]], 12, "#3a1c34"); else p.stroke([[M(sd * 0.122 - 0.05), by + (sd < 0 ? 0 : 9)], [M(sd * 0.122 + 0.05), by + (sd < 0 ? 9 : 0)]], 12, "#3a1c34"); }
  p.poly(R(-0.044, 0.275, 0.044, 0.318, 0.012), "#3a1c34", 0); p.poly(R(-0.03, 0.3, 0.0, 0.31, 0.004), "#a07a90", 0);
  if (m.mouth === "o") p.poly(R(-0.026 * m.mk, 0.222 - 0.019 * m.mk, 0.026 * m.mk, 0.222 + 0.021 * m.mk, 0.016 * m.mk), SQ_PAL.oMouth, 4); else mouthL(p, m.mouth, 0, -M(0.222), m.mk * 0.85, INK, 11);
  // the hat: broad, flat, square
  g.save(); g.translate(0, -M(0.5 + m.hatY)); g.rotate(m.hatR); box(p, R(-0.165, 0.03, 0.165, 0.15, 0.018), "#2aa8a4", "#0d5a70", lt, 0.3, 6); p.clip(R(-0.165, 0.03, 0.165, 0.15, 0.018), () => { p.poly(R(-0.3, 0.03, 0.3, 0.075, 0.001), "#ffcf4a", 5); p.poly(R(-0.3, 0.135, 0.3, 0.16, 0.001), "#7ae0d0", 0); }); p.poly(R(-0.165, 0.03, 0.165, 0.15, 0.018), null, 6); box(p, R(-0.265, -0.012, 0.265, 0.04, 0.014), "#2aa8a4", "#0d5a70", lt, 0.4, 6); g.restore();
};
// ---------------------------------------------------------------- A NOISE (middle = 0, 0; 1 broad, .86 high)
const NC: Record<Kind, [string, string, string, string]> = { hey: ["#ffd23a", "#f0861e", "#d8501e", "HEY!"], honk: ["#ff6a4e", "#c42a48", "#8a1a44", "HONK!"], ding: ["#3fd0c0", "#128a96", "#0c5a72", "DING!"], boom: ["#a86af4", "#5a2cc0", "#38188c", "BOOM!"] };
const drawNoise = (p: Pen, b: Noise, lt: number) => {
  const [c0, c1, c2, word] = NC[b.k], v = 1 - b.vol, pale = (c: string) => mixH(c, "#a8b4e8", 0.62 * v), Q = R(-0.5, -0.43, 0.5, 0.43, 0.075, 10);
  p.shadedFill(Q, pale(c0), pale(c1), lt, M(0.85), 0.3); p.clip(Q, () => { p.poly(R(-0.6, -0.6, 0.6, -0.075, 0.001), pale(c2), I); p.poly(R(-0.6, -0.11, 0.6, -0.085, 0.001), rgba("#ffffff", 0.35), 0); p.poly(Z([[-0.45, 0.24], [-0.45, 0.39], [-0.2, 0.39], [-0.26, 0.345], [-0.4, 0.335], [-0.41, 0.24]]), rgba("#ffffff", 0.55), 0); }); rim(p, Q, lt, "rgba(255,250,226,0.85)"); p.poly(Q, null, I + 0.6);
  txt(p, word, 0, -0.265, (word.length > 4 ? 0.265 : 0.32) * (1 - 0.12 * v), mixH("#fffbe8", "#dce4ff", v), 0.88);
  const e = 0.122; for (const sd of [-1, 1]) { p.poly(R(sd * 0.36 - 0.055, 0.02, sd * 0.36 + 0.055, 0.075, 0.02), rgba("#ff4a5a", b.k === "honk" ? 0.75 : 0.45), 0); eye(p, M(sd * 0.185), -M(0.19), M(e), M(e * 1.04), b.look, b.lid, pale(c1), 6, 0.6, b.happy, INK); if (b.lid < 0.88 && b.happy < 0.5) { const by = 0.19 + e + 0.03 + 0.016 * b.brow, tl = b.brow < 0 ? -0.03 : 0.025 * Math.min(1, b.brow); p.stroke([[M(sd * 0.185 - 0.075), -M(by + (sd < 0 ? -tl : tl) * 1)], [M(sd * 0.185 + 0.075), -M(by + (sd < 0 ? tl : -tl))]], 13, pale(c2)); } }
  if (b.mouth === "o") p.poly(R(-0.036, -0.022, 0.036, 0.05, 0.03), SQ_PAL.oMouth, 0); else mouthL(p, b.mouth, 0, -M(0.018), 0.95, INK, 13);
};
// ---------------------------------------------------------------- AIR (middle = 0, 0; 1 broad, .84 high): the guests of the hotel, pale and light
const drawAirS = (p: Pen, a: Air, lt: number) => {
  const Q = R(-0.5, -0.42, 0.5, 0.42, 0.1, 10); p.shadedFill(Q, "#f4ffff", "#9adcf4", lt, M(0.95), 0.3); p.clip(Q, () => { p.poly(Z([[-0.43, 0.12], [-0.43, 0.35], [-0.2, 0.35], [-0.27, 0.3], [-0.38, 0.28], [-0.385, 0.12]]), rgba("#ffffff", 0.95), 0); if (a.tag) { p.poly(R(-0.6, -0.5, 0.6, -0.14, 0.001), "#2456c8", I); p.poly(R(-0.6, -0.175, 0.6, -0.15, 0.001), "#7ab4ff", 0); } else p.poly(R(-0.6, -0.5, 0.6, -0.26, 0.001), "#7cc4ee", 0); }); rim(p, Q, lt, "rgba(255,240,200,0.9)"); p.poly(Q, null, I);
  if (a.tag) txt(p, "AIR", 0, -0.285, 0.24, "#ffffff", 0.7); const e = 0.13, y = a.tag ? 0.13 : 0.08; for (const sd of [-1, 1]) { p.poly(R(sd * 0.365 - 0.055, y - 0.18, sd * 0.365 + 0.055, y - 0.115, 0.02), rgba("#ff8a9a", 0.7), 0); eye(p, M(sd * 0.19), -M(y), M(e), M(e), a.look, a.lid, "#b4e4f6", 6, 0.6, a.happy, INK); if (a.brow > 0.3 && a.lid < 0.85 && a.happy < 0.5) p.stroke([[M(sd * 0.19 - 0.07), -M(y + e + 0.03 + 0.02 * a.brow)], [M(sd * 0.19 + 0.07), -M(y + e + 0.03 + 0.02 * a.brow)]], 11, "#3a7cc8"); }
  if (a.mouth === "o") p.poly(R(-0.032, y - 0.205, 0.032, y - 0.14, 0.025), SQ_PAL.oMouth, 0); else mouthL(p, a.mouth, 0, -M(y - 0.175), 0.8, INK, 12);
  if (a.cap) { box(p, R(-0.25, 0.4, 0.25, 0.56, 0.02), "#ff8a3a", "#c44426", lt, 0.4, 6); p.poly(R(-0.25, 0.415, 0.25, 0.462, 0.004), "#ffe08a", 5); box(p, R(-0.33, 0.375, 0.33, 0.425, 0.015), "#ff8a3a", "#c44426", lt, 0.5, 6); }
};
// ---------------------------------------------------------------- THE OLD CAR (wheels = 0; .86 broad): square, sleepy, a slab of snow on its roof
const drawCar = (p: Pen, c: { lid: number; look: [number, number]; mouth: string }, lt: number) => {
  for (const sd of [-1, 1]) box(p, R(sd * 0.29 - 0.075, 0, sd * 0.29 + 0.075, 0.12, 0.02), "#4a3a6a", "#231a40", lt, 0.1, 6);
  box(p, Z([[-0.31, 0.4], [-0.27, 0.68], [0.27, 0.68], [0.31, 0.4]]), "#ff7a50", "#b8283c", lt, 0.5); p.poly(Z([[-0.25, 0.43], [-0.225, 0.62], [0.225, 0.62], [0.25, 0.43]]), "#2c3f94", 6); p.poly(Z([[-0.2, 0.45], [-0.12, 0.6], [-0.02, 0.6], [-0.1, 0.45]]), rgba("#ffd08a", 0.85), 0);
  box(p, R(-0.43, 0.08, 0.43, 0.44, 0.04), "#ff7a50", "#b8283c", lt, 0.7); p.poly(R(-0.45, 0.06, 0.45, 0.14, 0.015), "#ffe0a8", 6);
  for (const sd of [-1, 1]) eye(p, M(sd * 0.27), -M(0.31), M(0.085), M(0.08), c.look, c.lid, "#d8463c", 6, 0.58, 0, INK); mouthL(p, c.mouth, 0, -M(0.23), 1.1, INK, 12);
  const S1 = R(-0.32, 0.66, 0.32, 0.79, 0.035); p.gradFill(S1, "#f6f0ff", "#9aa0f0", lt, 0.4); p.poly(S1, null, I); const S2 = R(-0.4, 0.425, 0.4, 0.475, 0.015); p.poly(S2, "#dcd8ff", 5);
};
// ---------------------------------------------------------------- THE BOARDS, the cushions, the flake, the last shutter
const plateQ = (p: Pen, w: number, h: number, c: [string, string], ed: string, lt: number, ink = 8) => { p.poly(R(-w, -h - 0.035, w, h - 0.03, 0.04), ed, ink); const q = R(-w, -h, w, h, 0.04); p.gradFill(q, c[0], c[1], lt, 0.5); p.poly(q, null, ink); };
const draw90 = (p: Pen, lt: number) => { p.poly(R(-0.12, 0.1, 0.12, 1.9, 0.001), "#d8842a", 6); plateQ(p, 0.66, 0.2, ["#fff6da", "#ffd884"], "#b8501e", lt); p.poly(R(-0.61, -0.155, 0.61, 0.155, 0.02), null, 5); txt(p, "90% AIR", 0, 0.0, 0.265, "#1f3fae", 1.1); };
const drawOut = (p: Pen, sd: number, lt: number) => { const Q = Z([[sd * 0.5, 0], [sd * 0.25, 0.3], [sd * 0.25, 0.2], [-sd * 0.46, 0.2], [-sd * 0.46, -0.2], [sd * 0.25, -0.2], [sd * 0.25, -0.3]]); p.poly(Q.map(([x, y]): P2 => [x, y + M(0.04)]), "#9a3a1c", 8); p.gradFill(Q, "#ffd44a", "#f58a1e", lt, 0.4); p.poly(Q, null, 8); txt(p, "OUT", -sd * 0.095, 0, 0.27, "#5a1a4a", 0.58); };
const drawGate = (p: Pen, lt: number) => { const Q = R(-0.8, -0.86, 0.8, 0.86, 0.03); p.gradFill(Q, "#aef2f4", "#3f9cc8", lt, 0.4); p.clip(Q, () => { for (const x of [-0.62, 0.02, 0.3]) p.poly(Z([[x, -1], [x + 0.16, -1], [x + 0.7, 1], [x + 0.54, 1]]), rgba("#ffffff", 0.32), 0); for (const y of [-0.62, 0.62]) p.poly(R(-0.9, y - 0.05, 0.9, y + 0.05, 0.001), "#2a78b0", 6); for (const x of [-0.7, 0.7]) for (const y of [-0.62, 0.62]) p.poly(R(x - 0.032, y - 0.032, x + 0.032, y + 0.032, 0.008), "#ffd884", 5); }); p.poly(Q, null, 9); p.g.save(); p.g.translate(0, -M(0.28)); plateQ(p, 0.6, 0.18, ["#fff6da", "#ffd884"], "#b8501e", lt); txt(p, "CLOSED", 0, 0, 0.245, "#c42c4a", 1.02); p.g.restore(); };
const drawCushion = (p: Pen, c: [string, string], lt: number) => { const Q = R(-0.5, 0, 0.5, 0.17, 0.05); p.shadedFill(Q, c[0], c[1], lt, M(0.7), 0.3); p.clip(Q, () => { p.poly(R(-0.6, 0.07, 0.6, 0.1, 0.001), rgba("#fff0c0", 0.9), 4); }); p.poly(Q, null, I); };
const drawFlake = (p: Pen) => { const q = R(-0.5, -0.5, 0.5, 0.5, 0.06); p.gradFill(q, "#ffffff", "#b8c4ff", -2.3, 0.4); p.poly(q, null, 7); for (const sd of [-1, 1]) p.poly(R(sd * 0.2 - 0.11, -0.11, sd * 0.2 + 0.11, 0.11, 0.02), "#a4b0fa", 0); for (const sd of [-1, 1]) p.poly(R(-0.11, sd * 0.32 - 0.07, 0.11, sd * 0.32 + 0.07, 0.02), "#a4b0fa", 0); };

export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = t * 30, B = camOf(id, F(t), cam), lt = lightOf(cam), q = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, 100) : v)), sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
  const sn = snowAt(f); if (sn) { const { p: P, ...r } = sn; card(out, B, "snow|" + JSON.stringify(r, (_k, v) => (typeof v === "number" ? rk(v, 500) : v)), P, [-sn.w, -0.7, sn.w, sn.h + 0.3], sn.tilt, 1, (p) => drawSnow(p, sn), 1, 0); }
  const m = marAt(f); if (m) { const { p: P, s, roll, hop, ...r } = m; card(out, B, "mar|" + q(r), at(P, 0, hop, 0), [-0.44, -0.05, 0.44, 0.86], roll, s, (p) => sqz(p, m.sq, () => drawMar(p, m, lt))); }
  const car = carAt(f); if (car) card(out, B, "car|" + q({ ...car, p: 0 }), car.p, [-0.52, -0.04, 0.52, 0.94], 0, 0.95, (p) => sqz(p, car.sq, () => drawCar(p, car, lt)));
  for (const b of blocksAt(f)) { const { p: P, s, roll, key: _k, ...r } = b; void _k; card(out, B, "no|" + q({ ...r, sq: rk(b.sq, 50), vol: rk(b.vol, 20), lid: rk(b.lid, 20) }), P, [-0.6, -0.56, 0.6, 0.56], roll, s, (p) => sqz(p, b.sq, () => drawNoise(p, b, lt))); }
  for (const a of airsAt(f)) { const { p: P, s, roll, key: _k, ...r } = a; void _k; card(out, B, "air|" + q({ ...r, sq: rk(a.sq, 50), look: a.look.map((v) => rk(v, 16)), lid: rk(a.lid, 16) }), P, [-0.6, -0.54, 0.6, 0.68], roll, s, (p) => sqz(p, a.sq, () => drawAirS(p, a, lt))); }
  if (id === 7) card(out, B, "b90", at(PL.hall, 0, 1.72 + 1.25 * boardAt(f), 0.05), [-0.74, -0.27, 0.74, 1.9], 0.02 * Math.sin((f - 171) * 0.4) * Math.exp(-Math.max(0, f - 171) / 9), 1, (p) => draw90(p, lt));
  if (id === 11) for (const sd of [-1, 1]) { const [x, y] = cellAt(sd, 2); card(out, B, "out" + sd, at(PL.grid, x - sd * 0.0, y, 0.07), [-0.56, -0.38, 0.56, 0.36], 0.03 * Math.sin(f * 0.21 + sd), 0.42 + 0.03 * smooth((f - 286) / 2) * Math.abs(Math.sin((f - 286) * 0.4)), (p) => drawOut(p, sd, lt)); }
  if (id === 16) { const u = gateAt(f); card(out, B, "gate", at(PL.gate, 1.72 * (1 - u), 1.24, -0.12), [-0.84, -0.92, 0.84, 0.92], 0, 1, (p) => drawGate(p, lt), 1, 0); }
  if (id === 10) { const y = shaftY(f), l = f - BEAT.cushion, sq = l < 0 ? 0 : -0.35 * Math.exp(-l / 5) * Math.cos(l * 0.7); card(out, B, "cus|" + rk(sq, 50), at(PL.shaft, 0, 0.71 + y, 0.02), [-0.56, -0.03, 0.56, 0.26], 0, 0.95, (p) => sqz(p, sq, () => drawCushion(p, ["#ff9ab8", "#d84a8a"], lt)), 1, 0); }
  if (id === 12) for (let j = 0; j < 4; j++) for (let i = -1; i <= 1; i++) { const C: [string, string][] = [["#ff9ab8", "#d84a8a"], ["#ffcf6a", "#e8862a"], ["#8ae0b8", "#2a9a88"]], c = C[(i + 1 + j) % 3]; card(out, B, "cu" + c[0], at(PL.dorm, i * DO.p, DO.y0 + j * DO.p - 0.225, -0.21), [-0.56, -0.03, 0.56, 0.22], 0, 0.5, (p) => drawCushion(p, c, lt), 1, 0); }
  const fk = flakeAt(f); if (fk !== null) { const o = actAt("bean", t), X = placeOf("bean", f)!, top = 0.56 + 0.74 + 1.41 * 0.22 + 0.045, y = (top + 0) * (1 + o.sq) + o.hop, tl = o.tilt * 0.5; card(out, B, "flake", at(X, 0.03 * o.turn - 0.02 + 0.32 * tl + 0.05 * Math.sin(f * 0.3) * Math.min(1, fk * 2), y + fk, 0.02), [-0.56, -0.56, 0.56, 0.56], -tl + 0.4 * Math.min(1, fk * 1.5), 0.125, (p) => drawFlake(p)); }
  void k1; void clamp01; void hash2; void THREE; return out;
};
