// OWNER: cast. Everything painted on its own card in the same line as BEAN: THE BRAIN (a broad square robot, brain folds as a flat square cap, a loading bar on its forehead, a big screen face), THE EAR STAFF (two small squares with square headphones), THE BUBBLES and boards, THE BUBBLE INSIDE on its tray, THE PIZZA BOX.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, HU_PAL, Robot, Staff, Board, robotAt, staffAt, boardsAt, bubAt, boxAt } from "./story";
import { P2, UM, rrect, thru, rgba, glow, WHITE, inkScaled, lightOf, camOf, F } from "./hu_kit";
import { CamB, ndc, visH, fromNdc, camB } from "./hu_cam";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241736";
/** the clean card of one thing: bb = [x0, y0, x1, y1] (units from the anchor, y up); S = metres per unit; face = turned flat to the lens (boards) */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, S: number, draw: (p: Pen) => void, inkK = 1) => {
  const [, , d] = ndc(B, A); if (d < 0.2) return; const w = (bb[2] - bb[0]) * S, h = (bb[3] - bb[1]) * S, ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = (kk * S) / UM, ink = Math.round(inkK * Math.max(0.24, Math.min(2.2, Math.pow(2.2 / ((ppm * S) / UM), 0.6))) * 20) / 20;
  const cx = ((bb[0] + bb[2]) / 2) * S, cy = ((bb[1] + bb[3]) / 2) * S, yaw = Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, yaw, roll, p: new THREE.Vector3(A[0] + Math.cos(yaw) * lx, A[1] + ly, A[2] - Math.sin(yaw) * lx), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate((-cx / S) * UM, (cy / S) * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
};
const R = (x0: number, y0: number, x1: number, y1: number, r: number, n = 8): P2[] => rrect(M(x0), -M(y1), M(x1), -M(y0), M(r), n);   // (y up)
const Z = (q: [number, number][]): P2[] => q.map(([x, y]) => [M(x), -M(y)]);
const box = (p: Pen, q: P2[], a: string, b: string, lt: number, w: number, ink = I) => { p.shadedFill(q, a, b, lt, M(w), 0.32); if (ink) p.poly(q, null, ink); };
const rim = (p: Pen, Q: P2[], lt: number, col: string) => p.clip(Q, () => { const g = p.g, bx = Math.cos(lt) * 10, by = Math.sin(lt) * 9; g.beginPath(); for (const [ox, oy] of [[0, 0], [-bx, -by]]) { Q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = col; g.fill("evenodd"); });
const FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
/** fat display letters: size = metres of the font, centred on (x, y up), at most maxW wide; an ink edge ew (share of the size) */
const txt = (p: Pen, s: string, x: number, y: number, size: number, fill: string, maxW: number, ew = 0, ec = INK) => { const g = p.g; g.save(); g.font = `900 ${M(size)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round"; const yy = -M(y) + M(size) * 0.364; if (ew) { g.lineWidth = M(size) * ew / 1; g.strokeStyle = ec; const q = g.lineWidth; g.lineWidth = q; g.strokeText(s, M(x), yy, M(maxW)); } g.fillStyle = fill; g.fillText(s, M(x), yy, M(maxW)); g.restore(); };
/** a big eye: round-square white, a big pupil with two lights, a lid of its own colour; happy = a calm closed arc */
const eye = (p: Pen, x: number, y: number, rx: number, ry: number, look: [number, number], lid: number, lidC: string, ink: number, pk: number, happy: number, line = INK) => {
  if (lid > 0.88 || happy > 0.5) { const s = happy > 0.5 ? -1 : 1; p.stroke(thru([x - rx * 0.95, y + ry * 0.12], [x, y + s * ry * 0.5 + ry * 0.12], [x + rx * 0.95, y + ry * 0.12], 14), ink * 2, line); return; }
  const E = rrect(x - rx, y - ry, x + rx, y + ry, Math.min(rx, ry) * 0.8, 10); p.poly(E, WHITE, ink);
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, HU_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? HU_PAL.oMouth : col, 0);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017) * Math.sin(u * 6)]); } st(q); }
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else if (m === "bliss") st(thru([mx - M(0.075 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.075 * k), my - M(0.012)], 16));
  else st(thru([mx - M(0.1 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012)], 16));
};
const feet = (p: Pen, x: number, w: number, c: string, cd: string, lt: number) => { for (const sd of [-1, 1]) box(p, R(sd * x - w, 0, sd * x + w, 0.09, 0.025), c, cd, lt, 0.2); };

// ---------------------------------------------------------------- THE BRAIN (feet = 0, 0; 1.08 wide, 1.2 high)
type RS = Omit<Robot, "p" | "s" | "hop" | "roll"> & { lt: number };
const drawRobot = (p: Pen, s: RS) => {
  const lt = s.lt, C = "#b79cff", CD = "#6a48c8", tx = 0.06 * s.turn;
  feet(p, 0.24, 0.16, "#5a3cb0", "#33207a", lt);
  for (const sd of [-1, 1]) box(p, R(sd > 0 ? 0.38 : -0.54, 0.16, sd > 0 ? 0.54 : -0.38, 0.33, 0.045), "#d9c8ff", "#8a6ae0", lt, 0.2);   // two broad square mittens at the outer edge
  const Bq = R(-0.42, 0.06, 0.42, 0.46, 0.07); box(p, Bq, "#8a68e8", "#4c2ea8", lt, 0.6); p.clip(Bq, () => { p.poly(R(-0.6, 0.1, 0.6, 0.2, 0.001), HU_PAL.mint, I); }); p.poly(Bq, null, I);
  // the folds of the brain: one flat square cap, calm square meanders
  const K = R(-0.5, 0.8, 0.5, 1.19, 0.13, 10); p.shadedFill(K, "#ff9fb0", "#d8547e", lt, M(0.75), 0.3);
  p.clip(K, () => { const L = (q: [number, number][]) => { const c = Z(q), o: P2[] = [c[0]]; for (let i = 1; i < c.length - 1; i++) { const a = c[i - 1], b = c[i], d = c[i + 1], r = M(0.035), la = Math.hypot(b[0] - a[0], b[1] - a[1]), ld = Math.hypot(d[0] - b[0], d[1] - b[1]), P: P2 = [b[0] + ((a[0] - b[0]) / la) * r, b[1] + ((a[1] - b[1]) / la) * r], Qq: P2 = [b[0] + ((d[0] - b[0]) / ld) * r, b[1] + ((d[1] - b[1]) / ld) * r]; for (let j = 0; j <= 6; j++) { const t = j / 6, u = 1 - t; o.push([u * u * P[0] + 2 * u * t * b[0] + t * t * Qq[0], u * u * P[1] + 2 * u * t * b[1] + t * t * Qq[1]]); } } o.push(c[c.length - 1]); p.stroke(o, 15, "#b83a68"); };
    L([[-0.6, 1.06], [-0.4, 1.06], [-0.4, 0.98], [-0.22, 0.98], [-0.22, 1.1], [-0.08, 1.1]]); L([[-0.1, 0.99], [0.08, 0.99], [0.08, 1.1], [0.26, 1.1], [0.26, 0.99], [0.38, 0.99], [0.38, 1.08], [0.6, 1.08]]); p.poly(R(-0.34, 1.13, 0.06, 1.155, 0.01), "rgba(255,232,232,0.8)", 0); }); p.poly(K, null, I);
  const H = R(-0.52, 0.38, 0.52, 0.965, 0.09, 10); p.shadedFill(H, C, CD, lt, M(0.8), 0.34); rim(p, H, lt, "rgba(245,236,255,0.8)"); p.poly(H, null, I);
  // the loading bar on the forehead
  p.poly(R(-0.4, 0.86, 0.4, 0.935, 0.01), "#2a1650", I); { const n = 8, g = 0.012, w = (0.8 - g * (n + 1)) / n; for (let i = 0; i < n; i++) { const u = Math.max(0, Math.min(1, s.bar * n - i)); if (u > 0.02) p.poly(R(-0.4 + g + i * (w + g), 0.874, -0.4 + g + i * (w + g) + w * u, 0.921, 0.004), s.hot > 0.05 ? "#fff0a0" : "#4fe8b8", 0); } }
  // the screen: his whole face
  const S = R(-0.45, 0.42, 0.45, 0.83, 0.07, 10); p.shadedFill(S, "#4a2a7e", "#2a1452", lt, M(0.7), 0.3); p.poly(S, null, I);
  p.clip(S, () => { p.poly(Z([[-0.45, 0.83], [-0.2, 0.83], [-0.38, 0.42], [-0.45, 0.42]]), "rgba(200,170,255,0.13)", 0); const k = 1 + 0.2 * s.eyeK; for (const sd of [-1, 1]) { const x = M(tx * 1.2 + sd * 0.2), y = -M(0.665); p.ell(M(tx * 1.3 + sd * 0.335), -M(0.525), M(0.055), M(0.03), rgba("#ff6f9a", 0.7), 0); eye(p, x, y, M(0.108 * k), M(0.108 * k), s.look, s.lid, "#a083f0", 5, 0.58 * s.pupil, s.happy, "#fff2c8"); const by = y - M(0.108 * k + 0.026 + 0.012 * s.brow), t = M(0.024) * s.worry * sd; if (s.happy < 0.5) p.stroke([[x - M(0.065), by - t], [x + M(0.065), by + t]], 13, "#ffd75a"); }
    mouthL(p, s.mouth, M(tx * 1.6), -M(0.5), 1, "#fff2c8", 12); });
  p.poly(S, null, I);
};
// ---------------------------------------------------------------- THE EAR STAFF (feet = 0, 0; 0.98 wide, 0.98 high)
type TS = Omit<Staff, "p" | "s" | "hop" | "roll"> & { lt: number };
const drawStaff = (p: Pen, s: TS) => {
  const lt = s.lt, A = s.v ? ["#ffe27a", "#e0962a", "#2f8ae0", "#1c4a9e"] : ["#a4f5dc", "#2fae9c", "#ff7a5a", "#b8345a"], tx = 0.06 * s.turn;
  feet(p, 0.22, 0.13, A[3], "#2a1452", lt); for (const sd of [-1, 1]) box(p, R(sd > 0 ? 0.36 : -0.49, 0.13, sd > 0 ? 0.49 : -0.36, 0.27, 0.04), A[0], A[1], lt, 0.2);
  const Q = R(-0.41, 0.06, 0.41, 0.9, 0.12, 10); p.shadedFill(Q, A[0], A[1], lt, M(0.62), 0.34); p.clip(Q, () => { p.poly(R(-0.6, 0, 0.6, 0.32, 0.001), A[2], I); p.poly(R(-0.6, 0.12, 0.6, 0.2, 0.001), "#fff0d2", 0); }); rim(p, Q, lt, "rgba(255,255,240,0.75)"); p.poly(Q, null, I);
  // the headphones: a flat broad band over the top, two square pads
  const b = R(-0.45, 0.83, 0.45, 0.94, 0.04); box(p, b, A[2], A[3], lt, 0.7); for (const sd of [-1, 1]) { const o = 0.02 * s.pad, q = R(sd > 0 ? 0.36 + o : -0.53 - o, 0.46 - o, sd > 0 ? 0.53 + o : -0.36 - o, 0.86 + o, 0.04); box(p, q, A[2], A[3], lt, 0.4); p.poly(R(sd > 0 ? 0.42 + o : -0.5 - o, 0.55, sd > 0 ? 0.5 + o : -0.42 - o, 0.77, 0.02), "rgba(255,255,255,0.35)", 0); }
  const k = 1 + 0.24 * s.eyeK; for (const sd of [-1, 1]) { const x = M(tx + sd * 0.155), y = -M(0.635); p.ell(M(tx * 1.1 + sd * 0.27), -M(0.505), M(0.05), M(0.03), rgba("#ff5a6e", 0.5), 0); eye(p, x, y, M(0.092 * k), M(0.096 * k), s.look, s.lid, A[1], 6, 0.6 * s.pupil, s.happy); if (s.happy < 0.5) { const by = y - M(0.092 * k + 0.028 + 0.012 * s.brow), t = M(0.026) * s.worry * sd; p.stroke([[x - M(0.055), by - t], [x + M(0.055), by + t]], 13, A[3]); } }
  mouthL(p, s.mouth, M(tx * 1.5), -M(0.455), 0.85, INK, 12);
  if (s.sweat > 0.5) for (const [x, y, q] of [[-0.3, 0.77, 0.03], [0.31, 0.74, 0.026]]) p.poly(rrect(M(x) - M(q), -M(y) - M(q), M(x) + M(q), -M(y) + M(q) * 1.1, M(q) * 0.8, 8), "#d4f8ff", 5);
};
// ---------------------------------------------------------------- THE WORDS
/** a square slice of pizza: a broad crust, cheese, three flat square bits */
const slice = (p: Pen, x: number, y: number, r: number, ink = 5) => { p.poly(R(x - r, y - r, x + r, y + r, r * 0.22), "#e89a3c", ink); p.poly(R(x - r * 0.72, y - r * 0.72, x + r * 0.72, y + r * 0.72, r * 0.12), "#ffd84e", 0); for (const [a, b] of [[-0.32, 0.3], [0.34, 0.12], [-0.12, -0.38]]) p.poly(R(x + (a - 0.2) * r, y + (b - 0.2) * r, x + (a + 0.2) * r, y + (b + 0.2) * r, r * 0.06), "#e0452e", 0); };
/** the speech bubble's body: broad and square, a short wide tail (tx = where it points), a coloured underside */
const bub = (p: Pen, w: number, h: number, tail: number, fill: string, under: string, r = 0.075, ink = 8) => {
  const tl = 0.12, body = (dy: number): P2[] => { const q = R(-w, -h + dy, w, h + dy, r, 8), t = Math.max(-w * 0.62, Math.min(w * 0.62, tail)), n = q.findIndex(([, y]) => y > -M(-h + dy) - 1e-3 && true); void n; const o: P2[] = []; q.forEach((v, i) => { o.push(v); if (i === 17) o.push([M(t + 0.1), -M(-h + dy)], [M(t + 0.1 + 0.22 * Math.sign(tail) * 0.35), -M(-h - tl + dy)], [M(t - 0.09), -M(-h + dy)]); }); return o; };
  p.poly(body(-0.035), under, ink); p.poly(body(0), fill, ink);
};
const drawBoard = (p: Pen, b: Board) => {
  if (b.w === "want") { bub(p, 0.48, 0.275, b.tail, "#ffffff", HU_PAL.mint); txt(p, "WANT", -0.105, 0.125, 0.225, INK, 0.64); slice(p, 0.335, 0.125, 0.085); txt(p, "PIZZA?", 0, -0.115, 0.255, "#e0402e", 0.86); }
  else if (b.w === "share") { bub(p, 0.48, 0.17, b.tail, "#ffffff", HU_PAL.mustard); txt(p, "SHARE?", 0, 0.005, 0.265, INK, 0.84); }
  else if (b.w === "what") { bub(p, 0.48, 0.15, b.tail, "#ffd23a", "#ff6f5a", 0.05); txt(p, "WHAT?!", 0, 0.002, 0.272, "#ffffff", 0.88, 0.17); }
  else if (b.w === "yes") { bub(p, 0.48, 0.21, b.tail, "#4fe0a4", "#17808a", 0.05); txt(p, "YES!", 0, 0.002, 0.4, "#ffffff", 0.88, 0.16); }
  else { bub(p, 0.48, 0.23, b.tail, "#ffffff", "#c79bf5"); for (let i = 0; i < 3; i++) p.poly(R(-0.32 + i * 0.25, -0.075, -0.18 + i * 0.25, 0.065, 0.02), i < b.n ? "#4a2a7e" : "#e4dcf4", 0); }
};
/** the bubble inside: the same card, standing in a mint tray with a broad plate; tag = RECORDED on the plate */
const drawBub = (p: Pen, tag: number, dim: number) => {
  const g = p.g; g.save(); g.translate(0, -M(0.5)); bub(p, 0.46, 0.255, 0, "#ffffff", "#ffd9c4", 0.07); txt(p, "WANT", -0.1, 0.115, 0.21, INK, 0.62); slice(p, 0.315, 0.115, 0.08); txt(p, "PIZZA?", 0, -0.105, 0.24, "#e0402e", 0.82); g.restore();
  if (dim > 0.01) { g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = rgba("#5a3a8e", dim); g.fillRect(-M(1), -M(1.2), M(2), M(1.5)); g.restore(); }
  const T = R(-0.52, 0, 0.52, 0.25, 0.03); p.gradFill(T, "#8af5cc", "#2aa890", -2.3, 0.4); p.poly(T, null, 8); const P = R(-0.46, 0.035, 0.46, 0.215, 0.015); p.poly(P, "#fff4dc", 5);
  if (tag > 0.03) { g.save(); g.translate(0, -M(0.125)); g.scale(tag, tag); txt(p, "RECORDED", 0, 0, 0.148, "#d4283e", 0.84); g.restore(); }
};
/** the flat square box: a low front, the lid leaning back behind; square slices */
const drawBox = (p: Pen, open: number, gl: number) => {
  const o = Math.max(0, Math.min(1.1, open)), y = 0.13, d = 0.12 * o, L = 0.05 + 0.24 * o;
  if (o > 0.03) { const Q = Z([[-0.5, y + d], [0.5, y + d], [0.53, y + d + L], [-0.53, y + d + L]]); p.poly(Q, "#ffe2b4", 8); p.clip(Q, () => { p.poly(Z([[-0.43, y + d + 0.03], [0.43, y + d + 0.03], [0.46, y + d + L - 0.04], [-0.46, y + d + L - 0.04]]), "#f0a860", 0); glow(p, 0, -M(y + d), M(0.5), "#fff0a0", 0.6 * gl); }); p.poly(Q, null, 8);
    const T = Z([[-0.5, y], [0.5, y], [0.48, y + d], [-0.48, y + d]]); p.poly(T, "#a8542a", 7); p.clip(T, () => { for (let i = 0; i < 3; i++) { const x0 = -0.44 + i * 0.3, q = Z([[x0, y + 0.012], [x0 + 0.27, y + 0.012], [x0 + 0.262, y + d - 0.012], [x0 + 0.008, y + d - 0.012]]); p.poly(q, "#ffcf3e", 4); for (const [a, b, w] of [[0.05, 0.3, 0.05], [0.15, 0.6, 0.05]]) p.poly(Z([[x0 + a, y + d * b], [x0 + a + w, y + d * b], [x0 + a + w, y + d * (b + 0.25)], [x0 + a, y + d * (b + 0.25)]]), "#e0452e", 0); } }); p.poly(T, null, 7); }
  else p.poly(Z([[-0.5, y], [0.5, y], [0.48, y + 0.05], [-0.48, y + 0.05]]), "#ffd6a0", 8);
  const Fq = R(-0.5, 0, 0.5, y, 0.012); p.gradFill(Fq, "#ffe8c0", "#e8a868", -2.3, 0.4); p.poly(Fq, null, 8); p.poly(R(-0.5, 0.035, 0.5, 0.085, 0.001), "#e0452e", 0); p.poly(Fq, null, 8);
};

/** everything of shot id at t */
export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = F(t), B = camOf(id, f, cam), lt = lightOf(cam), q = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, 150) : v));
  const sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
  const o = robotAt(f); if (o) { const { p: P, s: S, hop, roll, ...r } = o, s: RS = { ...r, lt }; card(out, B, "robot|" + q(s), [P[0], P[1] + hop + 0.4 * Math.abs(Math.sin(roll)) * S, P[2]], [-0.78, -0.05, 0.78, 1.5], roll, S, (p) => sqz(p, s.sq, () => drawRobot(p, s))); }
  for (const e of staffAt(f)) { const { p: P, s: S, hop, roll, ...r } = e, s: TS = { ...r, lt }; card(out, B, "staff|" + q(s), [P[0], P[1] + (hop + 0.36 * Math.abs(Math.sin(roll))) * S, P[2]], [-0.7, -0.05, 0.7, 1.2], roll, S, (p) => sqz(p, s.sq, () => drawStaff(p, s))); }
  const b = bubAt(f); if (b) { const { p: P, s: S, sq, roll, tag, dim } = b; card(out, B, "bub|" + q({ sq, tag, dim }), P, [-0.62, -0.06, 0.62, 0.95], roll, S, (p) => sqz(p, sq, () => drawBub(p, tag, dim))); }
  const x = boxAt(f); if (x) card(out, B, "box|" + q({ o: x.open, s: x.sq, g: x.glow }), x.p, [-0.62, -0.05, 0.62, 0.78], x.rot, 0.4, (p) => sqz(p, x.sq, () => drawBox(p, x.open, x.glow)));
  // the boards: laid out on the SCREEN (their size and place never swim with the camera), just nearer than the figures
  const B2 = camB(id, f); for (const w of boardsAt(f)) { const d = 1.3, P = fromNdc(B2, w.x * 2 - 1, 1 - w.y * 2, d), S = visH(B2, d) * 0.5625 * w.s * w.k; card(out, B2, `board|${w.w}|${w.n}|${rk(w.tail)}`, P, [-0.56, -0.5, 0.56, 0.4], w.rot, S, (p) => drawBoard(p, w), 1); }
  void glow; return out;
};
