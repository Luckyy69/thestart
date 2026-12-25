// OWNER: cast. THE FRIDGE FOLK + the archivist, painted on their own wide cards in the same line as BEAN: CHEESE (broad square block), MUSTARD (low wide square jar), CARTON (broad short milk carton), LEFTOVERS (flat square box, very tired), CAKE (a magnificent square slice), THE MOLE (broad, square, glasses, plum waistcoat).
// One face kit for all of them. No arms on the food (a small flat square mitten at the outer edge of the big ones), short flat feet, closed mouths. A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, FI_PAL, Food, FoodK, Mole, folkAt, molesAt, duskAt } from "./story";
import { P2, UM, rrect, thru, rgba, glow, local, WHITE, inkScaled, lightOf, camOf, F } from "./fi_kit";
import { CamB, ndc, visH } from "./fi_cam";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, cl = (x: number) => Math.max(0, Math.min(1, x)), I = 6.6;
/** the clean card of one thing: bb = [x0, y0, x1, y1] (units from the anchor, y up); S = metres per unit */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, S: number, draw: (p: Pen) => void) => {
  const [, , d] = ndc(B, A); if (d < 0.2) return; const w = (bb[2] - bb[0]) * S, h = (bb[3] - bb[1]) * S, ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = (kk * S) / UM, ink = Math.round(Math.max(0.24, Math.min(2.2, Math.pow(2.2 / ((ppm * S) / UM), 0.6))) * 20) / 20;
  const cx = ((bb[0] + bb[2]) / 2) * S, cy = ((bb[1] + bb[3]) / 2) * S, yaw = Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, yaw, roll, p: new THREE.Vector3(A[0] + Math.cos(yaw) * lx, A[1] + ly, A[2] - Math.sin(yaw) * lx), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate((-cx / S) * UM, (cy / S) * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
};
const R = (x0: number, y0: number, x1: number, y1: number, r: number, n = 8): P2[] => rrect(M(x0), -M(y1), M(x1), -M(y0), M(r), n);   // (y up)
const box = (p: Pen, q: P2[], a: string, b: string, lt: number, w: number, ink = I) => { p.shadedFill(q, a, b, lt, M(w), 0.32); if (ink) p.poly(q, null, ink); };
/** a big eye: round-square white, a big pupil with two lights, a lid of its own colour; happy = a calm closed arc */
const eye = (p: Pen, x: number, y: number, rx: number, ry: number, look: [number, number], lid: number, lidC: string, ink: number, pk = 0.6, happy = 0) => {
  if (lid > 0.88 || happy > 0.5) { const s = happy > 0.5 ? -1 : 1; p.stroke(thru([x - rx * 0.95, y + ry * 0.1], [x, y + s * ry * 0.45 + ry * 0.1], [x + rx * 0.95, y + ry * 0.1], 12), ink * 1.7); return; }
  const E = rrect(x - rx, y - ry, x + rx, y + ry, Math.min(rx, ry) * 0.86, 10); p.poly(E, WHITE, ink);
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, FI_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
const rim = (p: Pen, Q: P2[], lt: number, col: string) => p.clip(Q, () => { const g = p.g, bx = Math.cos(lt) * 10, by = Math.sin(lt) * 9; g.beginPath(); for (const [ox, oy] of [[0, 0], [-bx, -by]]) { Q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = col; g.fill("evenodd"); });
type FS = Omit<Food, "p" | "s" | "w" | "hop" | "roll" | "glow"> & { w: FoodK; lt: number };
/** the shared face: cy = the eyes' height (units), dx = how far apart, r = their size */
const face = (p: Pen, s: FS, cy: number, r: number, dx: number, lidC: string, browC: string, lash = false) => {
  const x0 = 0.1 * s.turn, k = 1 + 0.24 * s.eyeK;
  for (const sd of [-1, 1]) p.ell(M(x0 * 1.1 + sd * (dx + r * 1.15)), -M(cy - r * 1.55), M(0.06), M(0.036), rgba("#ff5a6e", 0.55), 0);
  for (const sd of [-1, 1]) { const x = M(x0 + sd * dx), y = -M(cy); eye(p, x, y, M(r * k), M(r * 1.06 * k), s.look, s.lid, lidC, 6, 0.62 * s.pupil, s.happy);
    if (lash && s.happy < 0.5) for (const q of [0, 1]) p.stroke([[x + sd * M(r * k) * (0.72 + 0.2 * q), y - M(r * k) * (0.78 - 0.4 * q)], [x + sd * M(r * k) * (1.08 + 0.26 * q), y - M(r * k) * (1.16 - 0.5 * q)]], 8);
    const by = y - M(r * k + 0.035 + 0.032 * s.brow), t = M(0.03) * s.worry * sd; p.stroke(thru([x - M(0.06), by + (sd > 0 ? -t : t) * 0.9 + M(0.006)], [x, by - M(0.012)], [x + M(0.06), by + (sd > 0 ? t : -t) * 0.9 + M(0.006)], 10), 14, browC); }
  const mx = M(x0 * 1.35), my = -M(cy - r * 1.95), k1 = s.mk; const st = (q: P2[], w = 11) => p.stroke(q, w);
  if (s.mouth === "grin") { st(thru([mx - M(0.12 * k1), my - M(0.022)], [mx, my + M(0.05 * k1)], [mx + M(0.12 * k1), my - M(0.022)], 18), 12); for (const sd of [-1, 1]) st([[mx + sd * M(0.12 * k1 + 0.012), my - M(0.036)], [mx + sd * M(0.12 * k1 - 0.006), my - M(0.012)]], 9); }
  else if (s.mouth === "tight") { st(thru([mx - M(0.09 * k1), my + M(0.002)], [mx, my + M(0.012)], [mx + M(0.09 * k1), my + M(0.002)], 12), 12); for (const sd of [-1, 1]) st([[mx + sd * M(0.09 * k1 + 0.004), my - M(0.022)], [mx + sd * M(0.09 * k1 + 0.004), my + M(0.018)]], 10); }
  else if (s.mouth === "o") p.poly(rrect(mx - M(0.03), my - M(0.02), mx + M(0.03), my + M(0.024), M(0.02), 8), FI_PAL.oMouth, 7);
  else if (s.mouth === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.1), my + M(0.016) * Math.sin(u * 6)]); } st(q, 11); }
  else if (s.mouth === "flat") st([[mx - M(0.07 * k1), my], [mx + M(0.07 * k1), my]], 11);
  else st(thru([mx - M(0.09 * k1), my - M(0.012)], [mx, my + M(0.034 * k1)], [mx + M(0.09 * k1), my - M(0.012)], 16), 11);
  if (s.sweat > 0.5) for (const [x, y, q] of [[-0.36, 0.17, 0.034], [0.37, 0.12, 0.028]] as number[][]) p.poly(rrect(M(x) - M(q), -M(cy + y) - M(q), M(x) + M(q), -M(cy + y) + M(q) * 1.1, M(q) * 0.8, 8), "#c8f4ff", 5);
};
const feet = (p: Pen, x: number, w: number, c: string, cd: string, lt: number) => { for (const sd of [-1, 1]) box(p, R(sd * x - w, 0, sd * x + w, 0.1, 0.03), c, cd, lt, 0.2); };
const mitts = (p: Pen, x: number, y: number, c: string, cd: string, lt: number) => { for (const sd of [-1, 1]) box(p, R(sd > 0 ? x - 0.05 : -x - 0.065, y - 0.06, sd > 0 ? x + 0.065 : -x + 0.05, y + 0.06, 0.035), c, cd, lt, 0.12); };
const swell = (Q: P2[], cy: number, k: number): P2[] => Q.map(([x, y]): P2 => { const u = (y + M(cy)) / M(0.17); return [x * (1 + 0.11 * k * Math.exp(-u * u)), y]; });
const dense = (Q: P2[]): P2[] => { const o: P2[] = []; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 12)); for (let j = 0; j < n; j++) o.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]); }); return o; };

const drawCheese = (p: Pen, s: FS) => {
  const lt = s.lt; feet(p, 0.23, 0.12, "#f0901c", "#b8541c", lt); const Q = swell(dense(R(-0.45, 0.07, 0.45, 0.72, 0.075, 10)), 0.28, s.cheek); p.shadedFill(Q, "#ffd23a", "#f09a1c", lt, M(0.62), 0.34);
  p.clip(Q, () => { // the lighter top, broad flat square hollows at the edges only
    const t: P2[] = [[-M(0.6), -M(0.8)], [M(0.6), -M(0.8)], [M(0.6), -M(0.63)], [-M(0.6), -M(0.63)]]; p.poly(t, "#ffec86", 0); p.stroke([[-M(0.6), -M(0.63)], [M(0.6), -M(0.63)]], I);
    for (const [x, y, w, h] of [[-0.47, 0.45, 0.1, 0.075], [0.43, 0.2, 0.1, 0.07], [-0.36, 0.115, 0.1, 0.055], [0.47, 0.55, 0.08, 0.05]] as number[][]) { const q = R(x - w, y - h, x + w, y + h, 0.045); p.poly(q, "#e88a1a", I * 0.8); p.clip(q, () => p.poly(R(x - w + 0.02, y - h - 0.04, x + w + 0.02, y + h - 0.025, 0.045), "#ffb42a", 0)); } });
  rim(p, Q, lt, "rgba(255,250,215,0.8)"); p.poly(Q, null, I); face(p, s, 0.42, 0.088, 0.15, "#ffc02c", "#9a4a14");
  if (s.crown > 0.02) { const k = s.crown, dy = M(0.42) * (1 - k) * (1 - k); p.g.save(); p.g.globalAlpha = Math.min(1, k * 4); p.g.translate(0, -dy); const y0 = 0.67, C: P2[] = ([[-0.27, y0], [-0.31, y0 + 0.24], [-0.155, y0 + 0.24], [-0.155, y0 + 0.13], [-0.085, y0 + 0.13], [-0.085, y0 + 0.27], [0.085, y0 + 0.27], [0.085, y0 + 0.13], [0.155, y0 + 0.13], [0.155, y0 + 0.24], [0.31, y0 + 0.24], [0.27, y0]] as P2[]).map(([x, y]) => [M(x), -M(y)]); p.shadedFill(C, "#ff4a6e", "#a8184e", lt, M(0.4), 0.3); p.poly(C, null, I); const b = R(-0.285, y0 - 0.02, 0.285, y0 + 0.06, 0.015); p.poly(b, "#fff2c8", I); for (const x of [-0.17, 0, 0.17]) p.poly(R(x - 0.026, y0 - 0.002, x + 0.026, y0 + 0.042, 0.008), "#17b8b4", 4); p.g.restore(); }
};
const hat = (p: Pen, y: number, lt: number) => { const T: P2[] = ([[-0.24, y], [-0.13, y + 0.2], [0.13, y + 0.2], [0.24, y]] as P2[]).map(([a, b]) => [M(a), -M(b)]); p.shadedFill(T, "#17c8c0", "#0c7a92", lt, M(0.4), 0.3); p.clip(T, () => { p.poly(R(-0.4, y + 0.06, 0.4, y + 0.115, 0.001), "#ffe25a", 0); }); p.poly(T, null, I); box(p, R(-0.08, y + 0.18, 0.08, y + 0.27, 0.03), "#ff5a8a", "#b81e5e", lt, 0.14); };
const drawMustard = (p: Pen, s: FS) => {
  const lt = s.lt; feet(p, 0.21, 0.11, "#a83a5a", "#6a1a44", lt); const Q = swell(dense(R(-0.42, 0.07, 0.42, 0.6, 0.1, 10)), 0.25, s.cheek); p.shadedFill(Q, "#e8951a", "#a8501c", lt, M(0.6), 0.34);
  p.clip(Q, () => { p.poly(R(-0.6, 0.14, 0.6, 0.53, 0.001), "#fff2d8", I); const g = p.g; g.save(); g.beginPath(); g.rect(-M(0.6), -M(0.53), M(1.2), M(0.39)); g.clip(); glow(p, Math.cos(lt + Math.PI) * M(0.4), -M(0.2), M(0.4), "#e8a860", 0.5); g.restore(); }); rim(p, Q, lt, "rgba(255,240,200,0.75)"); p.poly(Q, null, I);
  box(p, R(-0.46, 0.57, 0.46, 0.7, 0.03), "#e8305e", "#8e1448", lt, 0.7); p.clip(R(-0.46, 0.57, 0.46, 0.7, 0.03), () => p.poly(R(-0.44, 0.655, 0.44, 0.69, 0.01), "rgba(255,190,200,0.55)", 0)); p.poly(R(-0.46, 0.57, 0.46, 0.7, 0.03), null, I);
  if (s.hat > 0.5) hat(p, 0.69, lt); face(p, s, 0.385, 0.082, 0.145, "#f0c890", "#7a3414");
};
const drawCarton = (p: Pen, s: FS) => {
  const lt = s.lt; feet(p, 0.2, 0.11, "#2f6ae0", "#1c3a9a", lt); const G: P2[] = ([[-0.4, 0.64], [-0.27, 0.86], [0.27, 0.86], [0.4, 0.64]] as P2[]).map(([a, b]) => [M(a), -M(b)]); p.shadedFill(G, "#d4ecff", "#86a8ea", lt, M(0.6), 0.3); p.poly(G, null, I); box(p, R(-0.31, 0.83, 0.31, 0.96, 0.02), "#4aa8ff", "#2456c8", lt, 0.5);
  const Q = swell(dense(R(-0.41, 0.07, 0.41, 0.67, 0.03, 6)), 0.28, s.cheek); p.shadedFill(Q, "#ffffff", "#a4b8f0", lt, M(0.62), 0.34); p.clip(Q, () => { p.poly(R(-0.6, 0.0, 0.6, 0.18, 0.001), "#3a8cf8", I); }); rim(p, Q, lt, "rgba(255,255,255,0.8)"); p.poly(Q, null, I); face(p, s, 0.47, 0.085, 0.15, "#c8d8ff", "#2a3a8a");
};
const drawLeft = (p: Pen, s: FS) => {
  const lt = s.lt; feet(p, 0.27, 0.13, "#7a4ac8", "#48288a", lt); const Q = swell(dense(R(-0.5, 0.07, 0.5, 0.5, 0.08, 10)), 0.2, s.cheek); p.shadedFill(Q, "#c8a4ff", "#7a4cc8", lt, M(0.62), 0.34); p.clip(Q, () => p.poly(R(-0.7, 0.0, 0.7, 0.14, 0.001), "#ff9a4a", I)); rim(p, Q, lt, "rgba(250,236,255,0.75)"); p.poly(Q, null, I);
  box(p, R(-0.55, 0.47, 0.55, 0.59, 0.035), "#2ad0a8", "#0e7a7a", lt, 0.8); box(p, R(-0.13, 0.57, 0.13, 0.63, 0.02), "#2ad0a8", "#0e7a7a", lt, 0.3);
  face(p, s, 0.335, 0.08, 0.155, "#a47ce8", "#48288a"); if (s.happy < 0.5) for (const sd of [-1, 1]) { const x = M(0.1 * s.turn + sd * 0.155), y = -M(0.335 - 0.108); p.stroke(thru([x - M(0.05), y - M(0.006)], [x, y + M(0.014)], [x + M(0.05), y - M(0.006)], 8), 6, "#6a3cb8"); }
};
const drawCake = (p: Pen, s: FS) => {
  const lt = s.lt; feet(p, 0.26, 0.13, "#d8285a", "#8e1448", lt); mitts(p, 0.52, 0.32, "#ff9ab8", "#d84a86", lt); const Q = R(-0.5, 0.07, 0.5, 0.86, 0.05, 8); p.shadedFill(Q, "#ffd27a", "#e08a3a", lt, M(0.7), 0.32);
  p.clip(Q, () => { const row = (a: number, b: number, c: string) => p.poly(R(-0.7, a, 0.7, b, 0.001), c, I * 0.85); row(0.24, 0.31, "#fff6e4"); row(0.0, 0.13, "#e8305e"); row(0.68, 1.0, "#ff7aa8"); p.poly(R(-0.7, 0.79, 0.7, 1.0, 0.001), "#ffa8c8", 0); glow(p, Math.cos(lt) * M(0.3), -M(0.5), M(0.5), "#fff2b8", 0.45); });
  { const f: P2[] = [[-M(0.54), -M(0.7)]]; for (let i = 0; i <= 40; i++) { const x = -0.54 + 1.08 * (i / 40); f.push([M(x), -M(0.655 + 0.016 * Math.sin(x * 17))]); } f.push([M(0.54), -M(0.88)], [-M(0.54), -M(0.88)]); p.shadedFill(f, "#ff8ab4", "#d84a86", lt, M(0.7), 0.25); p.clip(f, () => p.poly(R(-0.6, 0.815, 0.6, 0.95, 0.001), "#ffc4d8", 0)); p.poly(f, null, I); }
  box(p, R(-0.17, 0.87, 0.17, 1.03, 0.035), "#e8244e", "#96143e", lt, 0.3); box(p, R(-0.085, 1.02, 0.085, 1.07, 0.015), "#3ccc7a", "#17885a", lt, 0.2); for (const sd of [-1, 1]) box(p, R(sd * 0.36 - 0.075, 0.87, sd * 0.36 + 0.075, 0.94, 0.02), "#fff8ea", "#f0b8c8", lt, 0.2);
  rim(p, Q, lt, "rgba(255,248,214,0.7)"); face(p, s, 0.49, 0.088, 0.16, "#ffb060", "#9a3a3a", true);
};
// ---------------------------------------------------------------- THE MOLE (his feet = 0, 0; 0.96 wide, 1.0 high)
type MS = Omit<Mole, "p" | "s" | "hop" | "roll"> & { lt: number } & { fr: number };
const drawMole = (p: Pen, s: MS) => {
  const lt = s.lt, C = s.chief ? "#6a5c9c" : "#8474b4", CD = s.chief ? "#382c68" : "#4a3c80", W = s.chief ? "#8e2f7e" : "#1a9a98", WD = s.chief ? "#54175a" : "#0c5a72", tx = 0.05 * s.turn;
  for (const sd of [-1, 1]) box(p, R(sd * 0.23 - 0.15, 0, sd * 0.23 + 0.15, 0.09, 0.03), "#ff9a8a", "#c85a6e", lt, 0.2);
  for (const sd of [-1, 1]) box(p, R(sd > 0 ? 0.41 : -0.56, 0.17, sd > 0 ? 0.56 : -0.41, 0.35, 0.05), "#ff9a8a", "#c85a6e", lt, 0.2);   // two broad flat square paws at the outer edge
  const Q = R(-0.46, 0.05, 0.46, 0.98, 0.2, 12); p.shadedFill(Q, C, CD, lt, M(0.62), 0.34);
  p.clip(Q, () => { p.poly(R(-0.6, 0.0, 0.6, 0.37, 0.001), W, I); p.poly(R(-0.6, 0.0, 0.6, 0.13, 0.001), "#ffd23a", I); glow(p, Math.cos(lt + Math.PI) * M(0.4), -M(0.2), M(0.4), WD, 0.6); const f = R(-0.31 + tx, 0.425, 0.31 + tx, 0.63, 0.1, 10); p.shadedFill(f, "#d8c8ec", "#a48cc8", lt, M(0.4), 0.3); }); rim(p, Q, lt, "rgba(230,220,255,0.6)"); p.poly(Q, null, I);
  for (const sd of [-1, 1]) { const x = M(sd * 0.175 + tx), y = -M(0.71), q = rrect(x - M(0.135), y - M(0.105), x + M(0.135), y + M(0.105), M(0.03)); p.poly(q, "#f4f8ff", 0); p.clip(q, () => eye(p, x, y, M(0.088), M(0.088), s.look, s.lid, "#a898d0", 6, 0.56, s.happy)); p.poly(q, null, 21 * s.fr); p.g.lineWidth = 8; p.poly(q, null, 0); }
  p.stroke([[M(tx - 0.045), -M(0.73)], [M(tx + 0.045), -M(0.73)]], 18 * s.fr);
  for (const sd of [-1, 1]) { const x = M(sd * 0.175 + tx), by = -M(0.855 + 0.03 * s.brow); p.stroke(thru([x - M(0.07), by + M(0.006)], [x, by - M(0.01)], [x + M(0.07), by + M(0.006)], 10), 14, CD); }
  const nx = M(tx * 1.5), n = rrect(nx - M(0.085), -M(0.61), nx + M(0.085), -M(0.525), M(0.03), 8); box(p, n, "#ff7a94", "#c83a68", lt, 0.2); p.ell(nx - M(0.03), -M(0.588), M(0.024), M(0.009), rgba(WHITE, 0.8), 0);
  const my = -M(0.465); if (s.mouth === "grin") p.stroke(thru([nx - M(0.17), my - M(0.022)], [nx, my + M(0.04)], [nx + M(0.17), my - M(0.022)], 18), 12); else if (s.mouth === "o") p.poly(rrect(nx - M(0.034), my - M(0.016), nx + M(0.034), my + M(0.022), M(0.016), 8), FI_PAL.oMouth, 7); else if (s.mouth === "smile") p.stroke(thru([nx - M(0.08), my - M(0.01)], [nx, my + M(0.02)], [nx + M(0.08), my - M(0.01)], 14), 11); else p.stroke([[nx - M(0.07), my], [nx + M(0.07), my]], 11);
};
const DRAW: Record<FoodK, (p: Pen, s: FS) => void> = { cheese: drawCheese, mustard: drawMustard, carton: drawCarton, leftovers: drawLeft, cake: drawCake };
/** the blue veil of the dark kitchen: the eyes keep shining */
const veil = (p: Pen, k: number) => { if (k < 0.02) return; const g = p.g; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = rgba("#17205e", k); g.fillRect(0, 0, 4100, 4100); g.restore(); };
const eyesOver = (p: Pen, s: FS) => { const [cy, r, dx] = s.w === "cheese" ? [0.42, 0.088, 0.15] : [0.385, 0.082, 0.145], k = 1 + 0.24 * s.eyeK; for (const sd of [-1, 1]) eye(p, M(0.1 * s.turn + sd * dx), -M(cy), M(r * k), M(r * 1.06 * k), s.look, s.lid, "#4a4a8a", 6, 0.62 * s.pupil, 0); };

/** everything of shot id at t */
export const foodCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = F(t), B = camOf(id, f, cam), lt = lightOf(cam), q = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, 150) : v));
  for (const o of folkAt(f)) { const { p: P, s: S, hop, roll, glow: _g, ...r } = o, s: FS = { ...r, lt }, lift = 0.36 * Math.abs(Math.sin(roll)); void _g;
    card(out, B, "food|" + q(s), [P[0], P[1] + (hop + lift) * S, P[2]], [-0.72, -0.05, 0.72, 1.3], roll, S, (p) => { const g = p.g; g.save(); g.scale(1 - 0.75 * s.sq, 1 + s.sq); DRAW[s.w](p, s); veil(p, s.dk); if (s.dk > 0.3) eyesOver(p, s); g.restore(); }); }
  for (const o of molesAt(f)) { const { p: P, s: S, hop, roll, ...r } = o, s: MS = { ...r, lt, fr: S > 0.8 ? 1 : S > 0.5 ? 0.75 : 0.42 }; card(out, B, "mole|" + q(s), [P[0], P[1] + (hop + 0.36 * Math.abs(Math.sin(roll))) * S, P[2]], [-0.74, -0.05, 0.74, 1.2], roll, S, (p) => { const g = p.g; g.save(); g.scale(1 - 0.75 * s.sq, 1 + s.sq); drawMole(p, s); g.restore(); }); }
  void cl; void local; void duskAt; return out;
};
