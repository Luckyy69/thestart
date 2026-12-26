// OWNER: cast. EVERYBODY WITHOUT A CHIN, painted on cards in the same line as BEAN: the two FACES OF THE PILLOW (on the front and the back of the slab, they turn with it), THE YAK (broad, low, boxy, a broad woolly fringe), THE POLAR FOX (the night watch, a square body in a
// waistcoat), BEAN's portrait on the monitor. Closed mouths, no tails, no upright horns. A card = an anchor (world), a turn (quaternion), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, PL_PAL, Face, Pil, PIL, Beast, pillowsAt, foxAt, yakAt, portraitAt, shotAt, CTRL, smooth } from "./story";
import { P2, UM, HEAD_K, rrect, thru, rgba, glow, WHITE, inkScaled, lightOf, camOf, F, local } from "./pl_kit";
import { CamB, ndc, visH } from "./pl_cam";
import { drawHead, HeadS } from "./pl_head";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; q: THREE.Quaternion };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6;
const EU = (rx: number, ry: number, rz: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, "YXZ"));
/** the clean card of one thing: bb = [x0, y0, x1, y1] (units from the anchor, y up); S = metres per unit */
const card = (out: Big[], B: CamB, key: string, A: THREE.Vector3, q: THREE.Quaternion, bb: [number, number, number, number], S: number, draw: (p: Pen) => void) => {
  const [, , d] = ndc(B, [A.x, A.y, A.z]); if (d < 0.2) return; const w = (bb[2] - bb[0]) * S, h = (bb[3] - bb[1]) * S, ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = (kk * S) / UM, ink = Math.round(Math.max(0.24, Math.min(2.2, Math.pow(2.2 / ((ppm * S) / UM), 0.6))) * 20) / 20;
  const cx = ((bb[0] + bb[2]) / 2) * S, cy = ((bb[1] + bb[3]) / 2) * S;
  out.push({ key: `${key}|${ink}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, q, p: new THREE.Vector3(cx, cy, 0).applyQuaternion(q).add(A), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate((-cx / S) * UM, (cy / S) * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
};
const facing = (B: CamB, A: V3) => new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), 0));
const R = (x0: number, y0: number, x1: number, y1: number, r: number, n = 8): P2[] => rrect(M(x0), -M(y1), M(x1), -M(y0), M(r), n);   // (y up)
const box = (p: Pen, q: P2[], a: string, b: string, lt: number, w: number, ink = I) => { p.shadedFill(q, a, b, lt, M(w), 0.32); if (ink) p.poly(q, null, ink); };
const rim = (p: Pen, Q: P2[], lt: number, col: string, w = 10) => p.clip(Q, () => { const g = p.g, bx = Math.cos(lt) * w, by = Math.sin(lt) * w * 0.9; g.beginPath(); for (const [ox, oy] of [[0, 0], [-bx, -by]]) { Q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = col; g.fill("evenodd"); });
const mixC = (a: string, b: string, k: number) => { const A = parseInt(a.slice(1), 16), Z = parseInt(b.slice(1), 16), c = (s: number) => Math.round(((A >> s) & 255) * (1 - k) + ((Z >> s) & 255) * k).toString(16).padStart(2, "0"); return `#${c(16)}${c(8)}${c(0)}`; };
/** ice -> lilac -> pink -> coral */
export const heatCol = (k: number, K: [string, string, string, string] = ["#a4e0ff", "#c9b8f6", "#ff9cb0", "#ff7256"]) => { const u = Math.max(0, Math.min(0.9999, k)) * 3, i = Math.floor(u); return mixC(K[i], K[i + 1], u - i); };
const DARK: [string, string, string, string] = ["#5c9cf0", "#8a72d8", "#d8588e", "#d03c50"];
/** a big eye: round-square white, a big pupil with two lights, a lid of its own colour; happy = a calm closed arc */
const eye = (p: Pen, x: number, y: number, rx: number, ry: number, look: [number, number], lid: number, lidC: string, ink: number, pk = 0.6, happy = 0) => {
  if (lid > 0.88 || happy > 0.5) { const s = happy > 0.5 ? -1 : 1; p.stroke(thru([x - rx * 0.95, y + ry * 0.1], [x, y + s * ry * 0.45 + ry * 0.1], [x + rx * 0.95, y + ry * 0.1], 12), ink * 1.7); return; }
  const E = rrect(x - rx, y - ry, x + rx, y + ry, Math.min(rx, ry) * 0.86, 10); p.poly(E, WHITE, ink);
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, PL_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
const mouth = (p: Pen, m: string, x: number, y: number, k: number, w0 = 1) => { const st = (q: P2[], w = 11) => p.stroke(q, w * w0);
  if (m === "grin") { st(thru([x - M(0.12 * k), y - M(0.022)], [x, y + M(0.045 * k)], [x + M(0.12 * k), y - M(0.022)], 18), 12); for (const sd of [-1, 1]) st([[x + sd * M(0.12 * k + 0.012), y - M(0.036)], [x + sd * M(0.12 * k - 0.006), y - M(0.012)]], 9); }
  else if (m === "tight") { st(thru([x - M(0.08 * k), y + M(0.002)], [x, y - M(0.006)], [x + M(0.08 * k), y + M(0.002)], 12), 12); for (const sd of [-1, 1]) st([[x + sd * M(0.08 * k + 0.004), y - M(0.018)], [x + sd * M(0.08 * k + 0.004), y + M(0.016)]], 10); }
  else if (m === "o") p.poly(rrect(x - M(0.034), y - M(0.02), x + M(0.034), y + M(0.026), M(0.02), 8), PL_PAL.oMouth, 7);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([x + u * M(0.1), y + M(0.015) * Math.sin(u * 6)]); } st(q); }
  else if (m === "frown") st(thru([x - M(0.1 * k), y + M(0.018)], [x, y - M(0.022)], [x + M(0.1 * k), y + M(0.018)], 14), 12);
  else if (m === "half") { st(thru([x - M(0.09 * k), y + M(0.004)], [x + M(0.02 * k), y + M(0.026)], [x + M(0.12 * k), y - M(0.03)], 16), 12); st([[x + M(0.105 * k), y - M(0.044)], [x + M(0.138 * k), y - M(0.018)]], 9); }
  else if (m === "flat") st([[x - M(0.075 * k), y], [x + M(0.075 * k), y]]);
  else st(thru([x - M(0.09 * k), y - M(0.012)], [x, y + M(0.032 * k)], [x + M(0.09 * k), y - M(0.012)], 16)); };

// ---------------------------------------------------------------- ONE FACE OF THE PILLOW (0, 0 = the middle of the slab)
type FS = Face & { lt: number };
const FW = PIL.w - 0.045, FH = PIL.h - 0.045;
const drawFace = (p: Pen, s: FS) => {
  const lt = s.lt, c = heatCol(s.heat), d = heatCol(s.heat, DARK), hi = mixC(c, "#ffffff", 0.45), Q = R(-FW, -FH, FW, FH, 0.045), g = p.g; p.shadedFill(Q, mixC(c, "#ffffff", 0.12), mixC(c, d, 0.55), lt, M(0.86), 0.34);
  p.clip(Q, () => { glow(p, Math.cos(lt) * M(0.42), Math.sin(lt) * M(0.42), M(0.6), hi, 0.7); });
  // one broad flat seam all the way round
  const SM = R(-FW + 0.05, -FH + 0.05, FW - 0.05, FH - 0.05, 0.03); g.save(); g.setLineDash([M(0.055), M(0.03)]); g.lineCap = "butt"; p.path(SM, true); g.lineWidth = 9; g.strokeStyle = rgba(d, 0.75); g.stroke(); g.restore(); p.poly(Q, null, 4.5);
  if (s.towel > 0.5) { const T = R(FW - 0.25, FH - 0.19, FW - 0.035, FH + 0.004, 0.012); box(p, T, "#fff6e4", "#e8b8a0", lt, 0.3, 5); p.clip(T, () => { for (const y of [0.035, 0.085]) p.poly(R(FW - 0.3, FH - 0.19 + y, FW, FH - 0.19 + y + 0.026, 0.001), "#2fb8b4", 0); }); p.poly(T, null, 5); }
  const k = s.fs, y0 = s.cy, X = (x: number) => M(x * k + 0.12 * s.turn), Y = (y: number) => -M(y0 + y * k), r = 0.074 * k * (1 + 0.24 * s.eyeK), dx = 0.15, lidC = mixC(c, d, 0.35), w0 = Math.sqrt(k);
  for (const sd of [-1, 1]) { const q = 0.062 * k * (1 + 0.55 * s.cheek); p.ell(X(sd * 0.255), Y(-0.085), M(q), M(q * 0.62), rgba(s.heat > 0.5 ? "#e0243e" : "#7a8cf0", 0.32 + 0.25 * s.cheek), 0); if (s.cheek > 0.25) p.stroke(thru([X(sd * 0.215), Y(-0.035)], [X(sd * (0.265 + 0.05 * s.cheek)), Y(-0.02)], [X(sd * (0.3 + 0.03 * s.cheek)), Y(-0.09)], 10), 6 * s.cheek, rgba(d, 0.9)); }
  for (const sd of [-1, 1]) { const x = X(sd * dx), y = Y(0.06); eye(p, x, y, M(r), M(r * 1.04), s.look, s.lid, lidC, 6 * w0, 0.6 * s.pupil, s.happy);
    if (s.lid > 0.3 && s.lid < 0.88 && s.happy < 0.5) p.stroke(thru([x - M(r * 0.7), y + M(r * 1.3)], [x, y + M(r * 1.55)], [x + M(r * 0.7), y + M(r * 1.3)], 8), 5 * w0, rgba(d, 0.95)); }
  mouth(p, s.mouth, X(0.0), Y(-0.105 - 0.85 * (s.gl > 0.5 ? Math.max(0, Math.min(0.21, -s.gy) - 0.015) * (1 - smooth((-s.gy - 0.25) / 0.5)) : 0)), s.mk * k, w0);
  if (s.band > 0.02) { const u = s.band, by = Math.min(0.215, (FH - 0.012 - y0) / k - 0.036) + 0.25 * (1 - u) * (1 - u), T: P2[] = [[-M(FW + 0.002), Y(by + 0.036)], [M(FW + 0.002), Y(by + 0.036)], [M(FW + 0.002), Y(by - 0.036)], [-M(FW + 0.002), Y(by - 0.036)]]; if (Y(by + 0.036) > -M(FH + 0.02)) { p.shadedFill(T, "#fffaf0", "#e8c4b4", lt, M(0.8), 0.3); p.clip(T, () => p.poly([[-M(1), Y(by + 0.011)], [M(1), Y(by + 0.011)], [M(1), Y(by - 0.011)], [-M(1), Y(by - 0.011)]], "#2fb8b4", 0)); p.poly(T, null, 5.5); } }
  // the brows
  for (const sd of [-1, 1]) { const x = X(sd * dx), by = Y(0.06) - M(r + 0.03 * k + 0.03 * k * s.brow), t = M(0.03 * k) * (s.worry - (s.brow < 0 ? -s.brow * 1.4 : 0)) * sd; p.stroke(thru([x - M(0.055 * k), by + (sd > 0 ? -t : t)], [x, by - M(0.01 * k)], [x + M(0.055 * k), by + (sd > 0 ? t : -t)], 10), 13 * w0, mixC(d, "#241726", 0.45)); }
  // the square sunglasses: two broad dark panes with a sky in them
  if (s.gl > 0.5) local(p, X(0), Y(0.06 + s.gy), -s.gr, () => { const L = M(0.268 * k), H = M(0.078 * k), br: P2[] = [[-L, -H], [L, -H], [L, -H + M(0.045 * k)], [-L, -H + M(0.045 * k)]]; p.poly(br, "#1c2450", 6 * w0);
    for (const sd of [-1, 1]) { const E = rrect(sd > 0 ? M(0.028 * k) : -L, -H, sd > 0 ? L : -M(0.028 * k), H, M(0.022 * k), 6), q = g.createLinearGradient(0, -H, 0, H); q.addColorStop(0, "#26327a"); q.addColorStop(0.55, "#3a5ac8"); q.addColorStop(1, "#54d8d0"); p.path(E, true); g.fillStyle = q; g.fill(); p.clip(E, () => { const x0 = sd > 0 ? M(0.028 * k) : -L; p.poly([[x0 + M(0.03 * k), -H], [x0 + M(0.1 * k), -H], [x0 + M(0.04 * k), H], [x0 - M(0.03 * k), H]], "rgba(235,250,255,0.5)", 0); if (s.mist > 0.02) { p.poly(E, rgba("#f6eef4", 0.82 * s.mist), 0); p.poly([[x0 - M(0.1), H * 0.35], [x0 + M(0.4), H * 0.2], [x0 + M(0.4), H * 2], [x0 - M(0.1), H * 2]], rgba("#ffffff", 0.5 * s.mist), 0); } }); p.poly(E, null, 7 * w0); } });
  if (s.sweat > 0.5) for (const [x, y, q] of [[-0.31, 0.155, 0.026], [0.32, 0.13, 0.022]] as number[][]) p.poly(rrect(X(x) - M(q * k), Y(y) - M(q * k), X(x) + M(q * k), Y(y) + M(q * k) * 1.1, M(q * k) * 0.8, 8), "#d4f6ff", 5);
};
/** the turn of a pillow as a whole */
export const pilQ = (o: Pil) => EU(0, o.ry, 0).multiply(EU(0, 0, o.rz)).multiply(EU(o.a * Math.PI - o.tilt, 0, 0));

// ---------------------------------------------------------------- THE YAK (his feet = 0, 0; 1.5 wide, .95 high)
type YS = Omit<Beast, "p" | "s" | "hop" | "roll"> & { lt: number };
const drawYak = (p: Pen, s: YS) => {
  const lt = s.lt, C = "#8a5568", D = "#4c2a52", H = "#b07a80", tx = 0.05 * s.turn, ny = -0.07 * s.nod;
  for (const x of [-0.5, -0.24, 0.24, 0.5]) box(p, R(x - 0.11, 0, x + 0.11, 0.13, 0.02), "#5a3a5c", "#38203f", lt, 0.2);
  // the coat: one broad box of wool, a gently wavy lower edge
  const W: P2[] = []; const e = (x: number) => 0.09 + 0.018 * Math.sin(x * 21); for (let i = 0; i <= 60; i++) { const x = 0.74 - 1.48 * (i / 60); W.push([M(x), -M(e(x))]); } { const q = R(-0.74, 0.09, 0.74, 0.9, 0.2, 10); W.push(...q.slice(33, 44), ...q.slice(0, 11)); }
  p.shadedFill(W, C, D, lt, M(0.9), 0.34); p.clip(W, () => { for (const [y, a] of [[0.62, 0.35], [0.4, 0.4], [0.2, 0.45]]) { const q: P2[] = []; for (let i = 0; i <= 60; i++) { const x = -0.8 + 1.6 * (i / 60); q.push([M(x), -M(y + 0.02 * Math.sin(x * 14 + y * 9))]); } p.stroke(q, 9, rgba(D, a)); } glow(p, Math.cos(lt) * M(0.5), -M(0.75), M(0.6), H, 0.6); }); rim(p, W, lt, "rgba(255,226,220,0.5)"); p.poly(W, null, I);
  // the head: a broad square block in front, the pale square muzzle that chews from side to side
  const y0 = ny, HD = R(-0.36 + tx, 0.2 + y0, 0.36 + tx, 0.8 + y0, 0.1, 8); p.shadedFill(HD, "#9c6474", "#5e3658", lt, M(0.5), 0.32); p.poly(HD, null, I);
  const mx = tx * 1.4 + 0.018 * Math.sin(s.chew), my = y0 + 0.006 * Math.cos(s.chew * 2), MZ = R(-0.25 + mx, 0.15 + my, 0.25 + mx, 0.375 + my, 0.07, 8); p.shadedFill(MZ, "#f6d9cf", "#c79aa8", lt, M(0.34), 0.32); p.poly(MZ, null, I);
  for (const sd of [-1, 1]) p.poly(R(mx + sd * 0.1 - 0.026, 0.305 + my, mx + sd * 0.1 + 0.026, 0.327 + my, 0.01), "#6a3a58", 0);
  mouth(p, s.mouth, M(mx), -M(0.225 + my), s.mk, 0.95);
  for (const sd of [-1, 1]) eye(p, M(tx + sd * 0.19), -M(0.475 + y0), M(0.066 * (1 + 0.2 * s.eyeK)), M(0.068 * (1 + 0.2 * s.eyeK)), s.look, s.lid, "#b8808c", 6, 0.62, s.happy);
  for (const sd of [-1, 1]) p.ell(M(tx + sd * 0.3), -M(0.385 + y0), M(0.045), M(0.028), rgba("#ff6a7e", 0.5), 0);
  // the broad woolly fringe with the two short blunt horns lying flat inside it
  const y1 = y0 + 0.022 * s.brow, F0: P2[] = []; for (let i = 0; i <= 70; i++) { const x = 0.43 - 0.86 * (i / 70); F0.push([M(x + tx * 0.8), -M(0.545 + y1 + 0.022 * Math.sin(x * 26 + 1) + 0.05 * Math.pow(Math.abs(x) / 0.43, 2) * -1)]); } F0.push([M(-0.44 + tx * 0.8), -M(0.78 + y0)], ...thru([M(-0.44 + tx * 0.8), -M(0.78 + y0)], [M(tx * 0.8), -M(0.985 + y0)], [M(0.44 + tx * 0.8), -M(0.78 + y0)], 24));
  p.shadedFill(F0, "#c08a86", "#7a4a68", lt, M(0.6), 0.34); p.clip(F0, () => { for (const x of [-0.27, -0.1, 0.08, 0.26]) p.stroke(thru([M(x * 0.8 + tx), -M(0.94 + y0)], [M(x * 1.05 + tx), -M(0.74 + y0)], [M(x * 1.02 + tx), -M(0.56 + y0)], 12), 10, rgba("#7a4a68", 0.6)); });
  for (const sd of [-1, 1]) { const q = R(sd > 0 ? 0.2 + tx : -0.43 + tx, 0.745 + y0, sd > 0 ? 0.43 + tx : -0.2 + tx, 0.815 + y0, 0.026, 6); box(p, q, "#fff0d8", "#d8b0a0", lt, 0.2, 5); } p.poly(F0, null, I);
};

// ---------------------------------------------------------------- THE POLAR FOX (his feet = 0, 0; .92 wide, 1.16 high with the flat ears)
const drawFox = (p: Pen, s: YS) => {
  const lt = s.lt, C = "#f4faff", D = "#9cb8e8", tx = 0.055 * s.turn, ny = -0.075 * s.nod, W = "#f0902c", WD = "#b0481c";
  for (const sd of [-1, 1]) box(p, R(sd * 0.23 - 0.15, 0, sd * 0.23 + 0.15, 0.09, 0.03), "#c4d8f4", "#7c98d0", lt, 0.2);
  for (const sd of [-1, 1]) box(p, R(sd > 0 ? 0.41 : -0.55, 0.17, sd > 0 ? 0.55 : -0.41, 0.34, 0.05), C, D, lt, 0.2);   // two broad flat square paws at the outer edge
  const BD = R(-0.45, 0.05, 0.45, 0.56, 0.1, 10); p.shadedFill(BD, W, WD, lt, M(0.62), 0.34); p.clip(BD, () => { p.poly(R(-0.7, 0.13, 0.7, 0.21, 0.001), "#ffe2a8", 0); p.poly(R(-0.7, 0.31, 0.7, 0.39, 0.001), "#ffe2a8", 0); p.poly(R(-0.7, 0.0, 0.7, 0.08, 0.001), "#7a3a9e", 0); glow(p, Math.cos(lt + Math.PI) * M(0.4), -M(0.2), M(0.4), WD, 0.5); }); p.poly(BD, null, I);
  // the ears: two low broad blocks on the corners
  for (const sd of [-1, 1]) { const E: P2[] = ([[sd * 0.17, 0.96], [sd * 0.23, 1.1], [sd * 0.4, 1.11], [sd * 0.45, 0.9]] as P2[]).map(([x, y]) => [M(x + tx * 0.6), -M(y + ny * 1.2)]); p.shadedFill(E, C, D, lt, M(0.24), 0.3); p.poly(E, null, I); p.poly(([[sd * 0.245, 0.98], [sd * 0.275, 1.055], [sd * 0.365, 1.06], [sd * 0.39, 0.95]] as P2[]).map(([x, y]) => [M(x + tx * 0.6), -M(y + ny * 1.2)]), "#7c98d8", 0); }
  const HD = R(-0.48 + tx, 0.44 + ny, 0.48 + tx, 1.0 + ny, 0.12, 10); p.shadedFill(HD, C, D, lt, M(0.6), 0.34); rim(p, HD, lt + Math.PI, "rgba(255,214,150,0.6)"); p.poly(HD, null, I);
  // the broad flat snout
  const fx = tx * 1.5, SN = R(-0.17 + fx, 0.485 + ny, 0.17 + fx, 0.69 + ny, 0.07, 8); p.shadedFill(SN, "#ffffff", "#c4d4f2", lt, M(0.24), 0.3); p.poly(SN, null, 5); box(p, R(fx - 0.062, 0.635 + ny, fx + 0.062, 0.705 + ny, 0.02, 6), "#38407a", "#1c2252", lt, 0.12, 5); p.ell(M(fx - 0.022), -M(0.688 + ny), M(0.018), M(0.007), rgba(WHITE, 0.9), 0);
  mouth(p, s.mouth, M(fx), -M(0.553 + ny), s.mk * 0.9, 0.9);
  for (const sd of [-1, 1]) { const x = M(tx + sd * 0.255), y = -M(0.765 + ny), k = 1 + 0.22 * s.eyeK; eye(p, x, y, M(0.092 * k), M(0.094 * k), s.look, s.lid, "#c2d2f2", 6, 0.6, s.happy); if (s.lid > 0.25 && s.lid < 0.88 && s.happy < 0.5) p.stroke(thru([x - M(0.06), y + M(0.108)], [x, y + M(0.126)], [x + M(0.06), y + M(0.108)], 8), 6, "#8aa2dc"); const by = y - M(0.12 * k + 0.028 * s.brow); p.stroke(thru([x - M(0.06), by + M(0.008)], [x, by - M(0.008)], [x + M(0.06), by + M(0.008)], 10), 13, "#5a70b8"); p.ell(M(tx + sd * 0.38), -M(0.645 + ny), M(0.05), M(0.032), rgba("#ff8aa8", 0.5), 0); }
};

/** everything of shot id at t */
export const beastCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = F(t), B = camOf(id, f, cam), lt = lightOf(cam), q = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, 150) : v));
  for (const o of pillowsAt(f)) { const Qt = pilQ(o), flip = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI), C = new THREE.Vector3(B.C[0] - o.p[0], B.C[1] - o.p[1], B.C[2] - o.p[2]);
    for (const [fc, Qf] of [[o.cold, Qt], [o.hot, Qt.clone().multiply(flip)]] as [Face, THREE.Quaternion][]) { const n = new THREE.Vector3(0, 0, 1).applyQuaternion(Qf); if (n.dot(C) < 0.02) continue; const A = n.multiplyScalar((PIL.t / 2 + 0.006) * o.s).add(new THREE.Vector3(...o.p)), s: FS = { ...fc, lt }; card(out, B, "pil|" + q(s), A, Qf, [-PIL.w, -PIL.h - 0.02, PIL.w, PIL.h + 0.02], o.s * (1 + o.sq), (p) => drawFace(p, s)); } }
  const beast = (o: Beast | null, key: string, bb: [number, number, number, number], dr: (p: Pen, s: YS) => void) => { if (!o) return; const { p: P, s: S, hop, roll, ...r } = o, s: YS = { ...r, lt }, A: V3 = [P[0], P[1] + hop * S, P[2]]; card(out, B, key + q(s), new THREE.Vector3(...A), facing(B, A).multiply(EU(0, 0, roll)), bb, S, (p) => { const g = p.g; g.save(); g.scale(1 - 0.75 * s.sq, 1 + s.sq); dr(p, s); g.restore(); }); };
  beast(yakAt(f), "yak|", [-0.86, -0.06, 0.86, 1.14], drawYak); beast(foxAt(f), "fox|", [-0.72, -0.06, 0.72, 1.34], drawFox);
  if (id === 6 || id === 7) { const o = portraitAt(f), h: HeadS = { who: "bean", lt, yaw: 0, pitch: 0, tilt: 0.05 * o.lid, lidL: o.lid, lidR: o.lid, look: o.look, wide: 0.9, happy: 0, brow: 4 - 4 * o.lid, mouth: o.smile ? "smile" : "flat", mk: 0.9, blush: 1, hl: 0, hy: 0.35 * o.lid, bL: 0, bR: 0, worry: 0, cheek: 0, rim: "#ffce6a", ear: 0, blow: 0, eyeK: 0.15 * (1 - o.lid), fl: 0, pupil: 1, wind: -1, cross: 0, tuft: true, wet: 0, spin: 0, press: 0, hatch: 0, hatY: 0, hatX: 0, hatR: 0, sweat: 0 };
    card(out, B, "por|" + q(h) + rk(o.nod, 100), new THREE.Vector3(CTRL[0] + MON.x, MON.y, MON.z), EU(0, 0, 0), [-MON.w / 2, -MON.h / 2, MON.w / 2, MON.h / 2], 1, (p) => { p.clip(R(-MON.w / 2, -MON.h / 2, MON.w / 2, MON.h / 2, 0.03), () => { const hot = 1 - smooth(o.lid * 1.2); p.poly(R(-2, -2, 2, 2, 0.01), mixC("#7ad0ff", "#ffb08a", hot), 0); p.poly(R(-2, -2, 2, -0.2, 0.01), "#7a3a9e", 6); p.poly(R(-2, -2, 2, -0.29, 0.01), "#1fb5b2", 6); drawHead(p, h, [0, M(0.075 + o.nod)], 1.12); void HEAD_K; }); }); }
  void shotAt; return out;
};
/** the monitor in the control room (from CTRL) */
export const MON = { x: -0.62, y: 2.08, z: -1.165, w: 1.12, h: 0.94 };
