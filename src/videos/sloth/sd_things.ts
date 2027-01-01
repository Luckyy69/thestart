// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: THE SLOTH (standing and as a ferry), THE DOLPHIN, THE FISH FAMILY, THE HEART and its drum, THE LEAF SANDWICH, the boards, the bench, BEAN's desk, the cup.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, SD_PAL, PL, TY, DECK, DRUM, Sloth, Dolphin, Fish, Heart, Lunch, Board, slothAt, dolphinAt, fishAt, heartAt, lunchAt, boardsAt, rushAt, benchAt, shadowAt, drumAt, shotAt, at, BEAT } from "./story";
import { P2, UM, rrect, thru, rgba, WHITE, inkScaled, lightOf, camOf, F } from "./sd_kit";
import { CamB, ndc, visH } from "./sd_cam";
import { mixH } from "./sd_skit";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number; pitch?: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241232", C = SD_PAL;
/** a point of the subject plane pushed back / forward to depth z along the lens ray: [where, how much bigger things have to be there] */
const far = (B: CamB, P: V3, z: number): [V3, number] => { const r = (B.C[2] - z) / (B.C[2] - P[2]); return [[B.C[0] + (P[0] - B.C[0]) * r, B.C[1] + (P[1] - B.C[1]) * r, B.C[2] + (P[2] - B.C[2]) * r], r]; };
/** the clean card of one thing: bb = [x0, y0, x1, y1] (units from the anchor, y up); S = metres per unit; pitch = tipped backwards about the anchor */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, S: number, draw: (p: Pen) => void, inkK = 1, yaw0 = 0, pitch = 0) => {
  const [, , d] = ndc(B, A); if (d < 0.05) return; const w = (bb[2] - bb[0]) * S, h = (bb[3] - bb[1]) * S, ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = (kk * S) / UM, ink = Math.round(inkK * Math.max(0.24, Math.min(2.2, Math.pow(2.2 / ((ppm * S) / UM), 0.6))) * 20) / 20;
  const cx = ((bb[0] + bb[2]) / 2) * S, cy = ((bb[1] + bb[3]) / 2) * S, c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${rk(bb[0], 500)},${rk(bb[1], 500)}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, yaw: yaw0, roll, pitch: -pitch, p: new THREE.Vector3(A[0] + Math.cos(yaw0) * lx, A[1] + ly * Math.cos(pitch), A[2] - Math.sin(yaw0) * lx - ly * Math.sin(pitch)), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate((-cx / S) * UM, (cy / S) * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
};
const R = (x0: number, y0: number, x1: number, y1: number, r: number, n = 8): P2[] => rrect(M(x0), -M(y1), M(x1), -M(y0), M(r), n);   // (y up)
type Q2 = [number, number][];
const Z = (q: Q2): P2[] => q.map(([x, y]) => [M(x), -M(y)]);
const poly = (p: Pen, q: Q2, c: string | null, ink = I) => p.poly(Z(q), c, ink);
const rct = (p: Pen, x0: number, y0: number, x1: number, y1: number, c: string | null, ink = I, r = 0.001) => p.poly(R(x0, y0, x1, y1, r), c, ink);
/** a vertical two-colour fill */
const fillV = (p: Pen, q: P2[], a: string, b: string) => { const g = p.g; let y0 = 1e9, y1 = -1e9; q.forEach(([, y]) => { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); const G = g.createLinearGradient(0, y0, 0, y1); G.addColorStop(0, a); G.addColorStop(1, b); g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = G; g.fill(); };
const rim = (p: Pen, Q: P2[], lt: number, col: string, k = 1) => p.clip(Q, () => { const g = p.g, bx = Math.cos(lt) * 10 * k, by = Math.sin(lt) * 9 * k; g.beginPath(); for (const [ox, oy] of [[0, 0], [-bx, -by]]) { Q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = col; g.fill("evenodd"); });
const FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
/** fat display letters: size = metres of the font, centred on (x, y up), at most maxW wide */
const txt = (p: Pen, s: string, x: number, y: number, size: number, fill: string, maxW: number, st = 0, align: CanvasTextAlign = "center") => { const g = p.g; g.save(); g.font = `900 ${M(size)}px ${FONT}`; g.textAlign = align; g.textBaseline = "alphabetic"; const Y = -M(y) + M(size) * 0.364; if (st) { g.lineJoin = "round"; g.lineWidth = M(st); g.strokeStyle = INK; g.strokeText(s, M(x), Y, M(maxW)); } g.fillStyle = fill; g.fillText(s, M(x), Y, M(maxW)); g.restore(); };
/** a big eye: round-square white, a big pupil with two lights, a lid of its own colour; happy = a calm closed arc */
const eye = (p: Pen, x: number, y: number, rx: number, ry: number, look: [number, number], lid: number, lidC: string, ink: number, pk: number, happy = 0, line = INK) => {
  if (lid > 0.88 || happy > 0.5) { const s = happy > 0.5 ? -1 : 1; p.stroke(thru([x - rx * 0.95, y + ry * 0.12], [x, y + s * ry * 0.5 + ry * 0.12], [x + rx * 0.95, y + ry * 0.12], 14), ink * 2, line); return; }
  const E = rrect(x - rx, y - ry, x + rx, y + ry, Math.min(rx, ry) * 0.8, 10); p.poly(E, WHITE, ink);
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, C.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, lw = 12, col = INK) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02 * k)], [mx, my + M(0.06 * k)], [mx + M(0.13 * k), my - M(0.02 * k)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.142 * k), my - M(0.036 * k)], [mx + sd * M(0.122 * k), my - M(0.008 * k)]], lw * 0.8); }
  else if (m === "smug") { st(thru([mx - M(0.09 * k), my + M(0.012 * k)], [mx + M(0.02 * k), my + M(0.022 * k)], [mx + M(0.11 * k), my - M(0.03 * k)], 14)); st([[mx + M(0.098 * k), my - M(0.05 * k)], [mx + M(0.126 * k), my - M(0.018 * k)]], lw * 0.8); }
  else if (m === "o" || m === "yawn") { const e = m === "yawn" ? 1.5 : 1; p.poly(rrect(mx - M(0.036 * k * e), my - M(0.028 * k * e), mx + M(0.036 * k * e), my + M(0.034 * k * e), M(0.024 * k), 8), C.oMouth, lw * 0.5); }
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017 * k) * Math.sin(u * 6)]); } st(q); }
  else if (m === "tight" || m === "puff") st([[mx - M(0.045 * k), my], [mx + M(0.045 * k), my]], lw * 1.1);
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else st(thru([mx - M(0.1 * k), my - M(0.012 * k)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012 * k)], 16));
};
// ---------------------------------------------------------------- THE BOARDS
const STY: Record<Board["style"], [string, string, string, string]> = { gold: ["#ffd23a", "#f08a1e", "#7a1a50", "#fff0c0"], teal: ["#1ca49c", "#0d5a74", "#ffffff", "#ffd23a"], rasp: ["#ee3f6e", "#a81a58", "#ffffff", "#ffd23a"], sky: ["#3ab4f0", "#1a66b8", "#ffffff", "#ffe08a"], orange: ["#ff9a34", "#e2561e", "#3a1040", "#ffe4a0"], navy: ["#2a2a88", "#14164c", "#ffffff", "#ff6a5a"] };
const drawBoard = (p: Pen, o: Board, lt: number) => {
  const [a, b, t, fr] = STY[o.style], { w, h } = o; if (o.feet) for (const sd of [-1, 1]) { const x = sd * w * 0.62; rct(p, x - 0.075, -h - o.feet, x + 0.075, -h + 0.02, "#7a2a50", 5); rct(p, x - 0.11, -h - o.feet, x + 0.11, -h - o.feet + Math.min(0.035, o.feet * 0.5), "#4a1a4a", 5); }
  const e = Math.min(0.026, h * 0.13); rct(p, -w - e, -h - e, w + e, h + e, fr, I, e * 0.7); const q = R(-w, -h, w, h, 0.008); fillV(p, q, a, b); p.clip(q, () => { rct(p, -w + e * 0.5, h - e * 1.6, w - e * 0.5, h - e, rgba(WHITE, 0.45), 0); poly(p, [[-w, -h], [w, -h], [w, -h + h * 0.2], [-w, -h + h * 0.2]], rgba("#5a0a50", 0.14), 0); }); rim(p, q, lt, rgba("#fff4d0", 0.4), 0.7); p.poly(q, null, 5);
  if (o.lamps !== undefined) { const n = 9, y = o.lines.length ? -h * 0.42 : 0, hh = o.lines.length ? h * 0.3 : h * 0.55; for (let i = 0; i < n; i++) { const x = -w * 0.84 + (w * 1.68 * (i + 0.5)) / n, on = i < o.lamps, c = ["#4cd8a0", "#ffd23a", "#ff5a4a"][Math.floor(i / 3)]; rct(p, x - w * 0.075, y - hh, x + w * 0.075, y + hh, on ? c : "#3a3c78", 4, 0.006); if (on) rct(p, x - w * 0.05, y + hh * 0.35, x + w * 0.05, y + hh * 0.7, rgba(WHITE, 0.55), 0); } }
  for (const [s, z, y, c] of o.lines) txt(p, s, 0, y, z, c ?? t, w * 1.86);
};
const wavy = (x0: number, x1: number, y0: number, y1: number, am: number, ph: number, r = 0.03): Q2 => { const q: Q2 = [], n = 30; for (let i = 0; i <= n; i++) { const u = i / n; q.push([x0 + r + (x1 - x0 - 2 * r) * u, y1 + am * Math.sin(u * 9.5 + ph)]); } q.push([x1, (y0 + y1) / 2]); for (let i = n; i >= 0; i--) { const u = i / n; q.push([x0 + r + (x1 - x0 - 2 * r) * u, y0 + am * 0.8 * Math.sin(u * 8 + ph + 1.3)]); } q.push([x0, (y0 + y1) / 2]); return q; };
void wavy; void far;

// ---------------------------------------------------------------- THE SLOTH (the floor under him = 0, 1.16 high, 1.1 broad): one broad shaggy block on two broad flat feet, a wide pale gold mask, heavy lids, a flat leaf on his head
/** a shaggy edge from (x, y0) down to y1: n broad flat steps, d = how far they stand out */
const shag = (x0: number, y0: number, x1: number, y1: number, n: number, d: number, sd: number): Q2 => { const q: Q2 = []; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 0.84) / n, X = (u: number) => x0 + (x1 - x0) * u, Y = (u: number) => y0 + (y1 - y0) * u; q.push([X(a), Y(a)], [X(b) + sd * d, Y(b) + 0.006], [X(b) + sd * d * 0.9, Y(b) - 0.012]); } return q; };
const block = (wt: number, wb: number, y0: number, y1: number, n: number, d: number): Q2 => { const r = shag(wt, y1 - 0.03, wb, y0 + 0.02, n, d, 1); return [[-wt + 0.05, y1], [wt - 0.05, y1], ...r, [wb - 0.02, y0], [-wb + 0.02, y0], ...r.map(([x, y]): [number, number] => [-x, y]).reverse()]; };
const sn9 = (f: number) => Math.sin(f * 0.9);
const drawLeaf = (p: Pen, fl: number) => { const lf = Z([[-0.3, 0.01], [-0.2, 0.062 + 0.012 * fl], [0.04, 0.078], [0.22, 0.066 + 0.02 * fl], [0.34, 0.03 + 0.045 * fl], [0.2, -0.004 + 0.015 * fl], [-0.04, -0.018], [-0.22, -0.016]]); fillV(p, lf, "#8ce85a", "#2c9a4c"); p.poly(lf, null, I); p.stroke(Z([[-0.24, 0.018], [0.0, 0.03], [0.27, 0.032 + 0.036 * fl]]), 5, "#1f7a40"); };
/** the little house of the fish family (the middle of its foot = 0, .6 broad, .36 high) */
const drawHouse = (p: Pen, glow: number) => { const w = Z([[-0.25, 0], [-0.25, 0.25], [0.25, 0.25], [0.25, 0]]); fillV(p, w, "#ff8a5c", "#d8406c"); p.poly(w, null, I); rct(p, -0.31, 0.235, 0.31, 0.31, "#2a6ad8", I, 0.006); rct(p, -0.31, 0.285, 0.31, 0.3, "#8ab8ff", 0); rct(p, 0.1, 0.31, 0.2, 0.36, "#d8406c", 5); const L0 = mixH("#ffb84a", "#fff4b0", glow); for (const x of [-0.16, 0.16]) { rct(p, x - 0.062, 0.095, x + 0.062, 0.195, L0, 5, 0.004); rct(p, x - 0.006, 0.095, x + 0.006, 0.195, INK, 0); } rct(p, -0.05, 0, 0.05, 0.17, "#26349a", 5, 0.004); rct(p, 0.018, 0.075, 0.034, 0.091, "#ffd23a", 0); };
const drawSlothHead = (p: Pen, o: Sloth, lt: number) => {
  const g = p.g, t = 0.05 * o.turn, Q = Z(block(0.455, 0.47, 0.5, 1.12, 4, 0.03)); fillV(p, Q, C.fur, C.furDk);
  p.clip(Q, () => { // moss in flat broad strands along the top
    poly(p, [[-0.6, 1.2], [0.6, 1.2], [0.6, 1.0], [0.42, 1.02], [0.38, 0.985], [0.2, 1.03], [0.14, 1.0], [-0.04, 1.04], [-0.1, 1.005], [-0.28, 1.035], [-0.33, 0.985], [-0.44, 1.01], [-0.6, 0.97]], C.moss, 0); poly(p, [[-0.6, 1.2], [0.6, 1.2], [0.6, 1.085], [-0.6, 1.085]], mixH(C.moss, "#ffffff", 0.22), 0);
    for (const [x, y, w] of [[-0.44, 0.84, 0.07], [0.44, 0.8, 0.07], [-0.43, 0.68, 0.06], [0.43, 0.64, 0.06]] as number[][]) rct(p, x - w, y - 0.012, x + w, y + 0.012, rgba(C.furHi, 0.7), 0, 0.004); });
  rim(p, Q, lt, rgba("#fff0b8", 0.5)); p.poly(Q, null, I * 1.05);
  // the mask: wide, flat, calm
  const mk: Q2 = [[-0.33, 0.965], [-0.1, 0.99], [0.1, 0.99], [0.33, 0.965], [0.385, 0.9], [0.385, 0.68], [0.33, 0.585], [0.18, 0.55], [-0.18, 0.55], [-0.33, 0.585], [-0.385, 0.68], [-0.385, 0.9]], mq = Z(mk.map(([x, y]): [number, number] => [x + t, y])); fillV(p, mq, mixH(C.mask, "#ffffff", 0.25), C.maskDk); p.clip(mq, () => { for (const sd of [-1, 1]) { poly(p, [[sd * 0.065 + t, 0.91], [sd * 0.25 + t, 0.93], [sd * 0.45 + t, 0.83], [sd * 0.45 + t, 0.68], [sd * 0.3 + t, 0.7], [sd * 0.1 + t, 0.76]], C.patch, 0); rct(p, sd * 0.235 + t - 0.055, 0.635, sd * 0.235 + t + 0.055, 0.668, rgba("#ff6a7a", 0.25 + 0.4 * o.blush), 0, 0.016); } }); p.poly(mq, null, I);
  const tx = t * 1.35, ey = 0.828; for (const [sd, lid] of [[-1, o.lid], [1, o.lid2]] as number[][]) { const x = sd * 0.175 + tx; eye(p, M(x), -M(ey), M(0.092), M(0.085), o.look, lid, "#c08a52", I, 0.64); const b = ey + 0.105 + 0.05 * o.brow; poly(p, [[x - 0.075, b - 0.004], [x + 0.075, b - 0.004], [x + 0.068, b + 0.026], [x - 0.068, b + 0.026]], C.furDk, 3.5); }
  const nx = t * 1.7, nz = R(nx - 0.07, 0.69, nx + 0.07, 0.758, 0.022); p.poly(nz, C.nose, I); rct(p, nx - 0.045, 0.732, nx + 0.0, 0.746, rgba(WHITE, 0.6), 0, 0.004);
  mouthL(p, o.mouth === "crook" ? "smug" : o.mouth, M(nx), -M(0.628), o.mouth === "smile" ? 0.95 : 0.85, 10);
  // what the fish brought: the doormat under the leaf, the house on it
  const [mat, , , house] = o.home; if (mat > 0) { g.save(); g.translate(M(0.5 * (1 - Math.min(1, mat))), -M(1.118 + 0.42 * (1 - Math.min(1, mat)))); rct(p, -0.24, 0, 0.24, 0.04, "#e8406c", I, 0.008); for (let i = 0; i < 6; i++) rct(p, -0.2 + 0.072 * i, 0.01, -0.165 + 0.072 * i, 0.03, "#ffd23a", 0); g.restore(); }
  if (house > 0) { g.save(); g.translate(0, -M(1.158)); drawHouse(p, o.glow); g.restore(); }
  else { const y = 1.118 + (mat >= 1 ? 0.04 : 0) + o.leaf; g.save(); g.translate(-M(0.02), -M(y)); g.rotate(-0.03 + 0.03 * o.flap); drawLeaf(p, o.flap); g.restore(); }
};
const fishWindow = (p: Pen, x: number, y: number, k: number, glow: number, s = 1) => { if (k < 0.1) return; const w = 0.078 * k * s, h = 0.072 * k * s; rct(p, x - w - 0.014, y - h - 0.014, x + w + 0.014, y + h + 0.014, "#2a6ad8", 5, 0.008); rct(p, x - w, y - h, x + w, y + h, mixH("#8a5a3a", "#fff0a0", glow), 4, 0.003); rct(p, x - 0.006, y - h, x + 0.006, y + h, INK, 0); rct(p, x - w, y - 0.006, x + w, y + 0.006, INK, 0); };
const drawSloth = (p: Pen, o: Sloth, lt: number) => {
  const g = p.g; if (o.ferry) { drawFerry(p, o, lt); return; }
  for (const sd of [-1, 1]) { const q = Z([[sd * 0.14, 0], [sd * 0.14, 0.12], [sd * 0.42, 0.12], [sd * 0.44, 0.04], [sd * 0.44, 0]]); fillV(p, q, C.furDk, "#3c2430"); p.poly(q, null, I); }
  const B0 = Z(block(0.44, 0.475, 0.06, 0.64, 4, 0.03)); fillV(p, B0, C.fur, C.furDk);
  p.clip(B0, () => { poly(p, [[-0.7, 0.3], [-0.3, 0.27], [-0.34, 0.2], [-0.1, 0.17], [0.1, 0.17], [0.34, 0.2], [0.3, 0.27], [0.7, 0.3], [0.7, 0], [-0.7, 0]], rgba(C.mossDk, 0.55), 0); for (const [x, y, w] of [[-0.06, 0.45, 0.09], [0.08, 0.39, 0.09], [-0.02, 0.33, 0.08]] as number[][]) rct(p, x - w, y - 0.011, x + w, y + 0.011, rgba(C.furHi, 0.55), 0, 0.004); rct(p, -0.7, 0.5, 0.7, 0.55, rgba("#2c1030", 0.35), 0); }); rim(p, B0, lt, rgba("#fff0b8", 0.45)); p.poly(B0, null, I * 1.05);
  const [, win, box] = o.home; for (const sd of [-1, 1]) fishWindow(p, sd * 0.235, 0.385, win, o.glow);
  // the short arms at the sides, plain square paws
  for (const sd of [-1, 1]) { g.save(); g.translate(0, -M(o.paw)); const a = Z(shag(sd * 0.475, 0.5, sd * 0.55, 0.27, 3, 0.025, sd).concat([[sd * 0.4, 0.25], [sd * 0.37, 0.5]])); fillV(p, a, C.fur, mixH(C.fur, C.furDk, 0.6)); p.clip(a, () => poly(p, [[sd * 0.3, 0.55], [sd * 0.7, 0.55], [sd * 0.7, 0.455], [sd * 0.3, 0.43]], C.moss, 0)); p.poly(a, null, I); const pw = R(Math.min(sd * 0.39, sd * 0.575), 0.165, Math.max(sd * 0.39, sd * 0.575), 0.285, 0.035); fillV(p, pw, "#6c4438", "#452a34"); p.poly(pw, null, I); g.restore(); }
  drawSlothHead(p, o, lt);
  if (box > 0) { const u = Math.min(1, box); g.save(); g.translate(M(0.6 * (1 - u)), 0); rct(p, 0.455, 0.555, 0.735, 0.68, "#ffd23a", I, 0.012); rct(p, 0.455, 0.655, 0.735, 0.7, "#e8406c", 5, 0.008); txt(p, "FISH", 0.595, 0.605, 0.085, "#7a1a50", 0.25); g.restore(); }
};
/** HE GLIDES: the same head in front, his body a long flat ferry behind him (the middle of the whole = 0) */
const drawFerry = (p: Pen, o: Sloth, lt: number) => {
  const g = p.g, k = o.paw; for (const [x, u] of [[-0.78, k], [-0.5, 1 - k]] as number[][]) { rct(p, x - 0.14 - 0.03 * u, -0.3 + 0.02 * u, x + 0.1 - 0.03 * u, -0.17, "#4a2c34", I, 0.02); }
  const top = 0.2, q: Q2 = [[0.3, top]]; for (let i = 0; i < 7; i++) { const x = 0.2 - 0.155 * i; q.push([x, top + 0.008 * Math.sin(i * 2)], [x - 0.11, top + 0.02], [x - 0.13, top - 0.012]); } q.push([-0.92, 0.1], [-0.97, 0.05], [-0.93, -0.02], [-0.98, -0.08], [-0.92, -0.16], [-0.84, -0.22], [0.3, -0.24]); const B0 = Z(q); fillV(p, B0, C.fur, C.furDk);
  p.clip(B0, () => { const z: Q2 = [[-1.1, 0.4], [0.4, 0.4]]; for (let i = 0; i <= 8; i++) { const x = 0.4 - 0.18 * i; z.push([x, 0.125 - 0.035 * (i % 2)], [x - 0.1, 0.1 - 0.02 * (i % 3)]); } poly(p, z, C.moss, 0); rct(p, -1.1, 0.165, 0.4, 0.3, mixH(C.moss, "#ffffff", 0.22), 0); rct(p, -1.1, -0.3, 0.4, -0.15, rgba("#2c1030", 0.25), 0); }); rim(p, B0, lt, rgba("#fff0b8", 0.45)); p.poly(B0, null, I * 1.05);
  for (const x of [-0.72, -0.5, -0.28]) fishWindow(p, x, -0.02, o.home[1], o.glow + 0.4, 0.9);
  // a front paw reaches under the chin, short and sleeved
  const d = 0.06 * k; rct(p, 0.0 + d, -0.33, 0.27 + d, -0.19, C.fur, I, 0.03); rct(p, 0.24 + d, -0.34, 0.43 + d, -0.2, "#5c3a34", I, 0.035);
  g.save(); g.translate(M(0.38), M(0.8)); drawSlothHead(p, { ...o, home: [0, 0, 0, 0], turn: o.turn + 0.5 }, lt); g.restore();
};
// ---------------------------------------------------------------- THE DOLPHIN (his middle = 0, 1.26 long, he heads to the right): a low broad box with a short wide square snout, angular fins, cobalt squares, pink below, a red sweatband
const PC = ["#2f62ee", "#8a4ae8", "#e83a80", "#ff8a2c", "#ffd23a", "#46cf98"];
const drawDolphin = (p: Pen, o: Dolphin, lt: number) => {
  const g = p.g; if (o.dir < 0) g.scale(-1, 1); const L = o.dir < 0 ? Math.PI - lt : lt, w = o.tail * (1 - 0.12 * Math.abs(o.tw)), y = 0.04 * o.tw, pf = 0.028 * o.puff;
  const tl = Z([[-0.4, 0.11], [-0.4 - 0.06 * w, 0.1 + y], [-0.4 - 0.11 * w, 0.24 + y], [-0.4 - 0.22 * w, 0.24 + y], [-0.4 - 0.18 * w, 0.02 + y], [-0.4 - 0.22 * w, -0.17 + y], [-0.4 - 0.11 * w, -0.17 + y], [-0.4 - 0.06 * w, -0.06 + y], [-0.4, -0.1]]); fillV(p, tl, C.cobalt, C.cobaltDk); p.poly(tl, null, I);
  const fin = Z([[-0.05, 0.24], [-0.15, 0.345], [-0.31, 0.335], [-0.28, 0.2]]); fillV(p, fin, C.cobalt, C.cobaltDk); p.clip(fin, () => poly(p, [[-0.1, 0.4], [-0.33, 0.4], [-0.33, 0.315], [-0.1, 0.315]], rgba(C.cobaltHi, 0.8), 0)); p.poly(fin, null, I);
  // the snout: short, wide, square
  const sn = Z([[0.3, 0.075], [0.59, 0.05], [0.64, 0.01], [0.64, -0.18], [0.59, -0.225], [0.3, -0.24]]); fillV(p, sn, "#4a7cf6", C.cobaltDk); p.clip(sn, () => { rct(p, 0.2, -0.3, 0.7, -0.095, C.belly, 0); rct(p, 0.2, -0.3, 0.7, -0.17, C.bellyDk, 0); rct(p, 0.3, 0.0, 0.7, 0.02, rgba(C.cobaltHi, 0.8), 0); }); p.poly(sn, null, I);
  const Bq: Q2 = [[-0.44, 0.12], [-0.34, 0.21], [-0.1, 0.262 + pf * 0.5], [0.34, 0.262 + pf], [0.42 + pf, 0.2], [0.43 + pf, -0.19], [0.36, -0.255 - pf], [-0.14, -0.262 - pf * 0.5], [-0.36, -0.2], [-0.44, -0.11]], Q = Z(Bq); fillV(p, Q, "#4a7cf6", C.cobaltDk);
  p.clip(Q, () => {
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2 === 0) rct(p, -0.43 + 0.085 * i, 0.05 + 0.075 * j, -0.35 + 0.085 * i, 0.12 + 0.075 * j, rgba(C.cobaltHi, 0.55), 0, 0.006);
    // his face changes colour in clean squares
    const c = 0.092, n = PC.length; if (o.patch > 0) for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { const h = ((i * 5 + j * 3) % 7) / 7, v = Math.max(0, o.patch * 1.0 - h * 0.85), k = Math.floor(v + 0.001), x = -0.16 + c * i, yy = 0.3 - c * j; if (v <= 0.05) continue; const col = PC[(k + (v % 1 > 0.05 ? 1 : 0)) % n], gr = Math.min(1, (v % 1) * 4); if (k > 0) rct(p, x, yy - c, x + c, yy, PC[k % n], 0); const e = (c / 2) * (1 - gr); rct(p, x + e, yy - c + e, x + c - e, yy - e, mixH(col, "#ffffff", ((i + j) % 2) * 0.09), 0, 0.004); }
    poly(p, [[0.6, -0.14], [0.05, -0.15], [-0.06, -0.19], [-0.5, -0.1], [-0.5, -0.4], [0.6, -0.4]], C.belly, 0); poly(p, [[0.6, -0.225], [-0.5, -0.225], [-0.5, -0.4], [0.6, -0.4]], C.bellyDk, 0);
  });
  p.stroke(Z([[0.42, -0.14], [0.05, -0.15], [-0.06, -0.19], [-0.37, -0.13]]), 4, rgba("#5a1a6a", 0.6)); rim(p, Q, L, rgba("#fff0d8", 0.5)); p.poly(Q, null, I * 1.05);
  const sf = Z([[-0.06, -0.14], [-0.15, -0.35], [-0.33, -0.35], [-0.25, -0.13]]); fillV(p, sf, "#4a7cf6", C.cobaltDk); p.poly(sf, null, I);
  // the sweatband
  g.save(); g.translate(0, -M(o.band)); const bd = Z([[-0.115, 0.175], [-0.105, 0.285 + pf], [0.36, 0.285 + pf], [0.44 + pf, 0.2], [0.44 + pf, 0.172]]); fillV(p, bd, "#ff5060", "#c41838"); p.clip(bd, () => rct(p, -0.3, 0.222, 0.6, 0.244, "#ffffff", 0)); p.poly(bd, null, I); g.restore();
  const ek = o.eyeK, ey = 0.03 + 0.008 * ek; for (const [x, lid] of [[0.02, o.lid2], [0.275, o.lid]] as number[][]) { const r = 0.082 + 0.034 * ek; eye(p, M(x), -M(ey), M(Math.min(0.122, r)), M(r * 1.06), o.look, lid, "#7aa0f8", I, 0.6 * o.pupil, o.happy); const sd = x < 0.1 ? -1 : 1, b = ey + r * 1.06 + 0.012 + 0.02 * o.brow; poly(p, [[x - sd * 0.075, b + 0.03 * o.worry], [x + sd * 0.075, b - 0.014 * o.worry], [x + sd * 0.075, b + 0.032 - 0.014 * o.worry], [x - sd * 0.075, b + 0.034 + 0.03 * o.worry]], "#101c5c", 3.5); }
  for (const x of [0.0, 0.33]) rct(p, x - 0.045, -0.135, x + 0.045, -0.108, rgba("#ff5a8a", 0.55), 0, 0.012);
  const mx = M(0.45), my = M(0.095); if (o.mouth === "grin" || o.mouth === "smug" || o.mouth === "relief") p.stroke(thru([M(0.3), my - M(0.02)], [M(0.45), my + M(0.028)], [M(0.6), my - M(0.03)], 14), 11, INK); else if (o.mouth === "tight") { const q: P2[] = []; for (let i = 0; i <= 8; i++) q.push([M(0.32 + 0.037 * i), my + M(i % 2 ? 0.011 : -0.011)]); p.g.lineJoin = "miter"; p.stroke(q, 9.5, INK); p.g.lineJoin = "round"; } else mouthL(p, o.mouth, mx, my, 0.9, 10.5);
  if (o.sweat > 0) for (let i = 0; i < 2; i++) { const u = ((o.sweat + i * 8) % 16) / 16, x = [-0.36, -0.54][i] - 0.05 * u, yy = 0.25 + 0.09 * i + 0.05 * u, k = Math.min(1, u * 5) * Math.min(1, (1 - u) * 4); if (o.sweat < i * 8 || k < 0.4) continue; rct(p, x - 0.025 * k, yy - 0.025 * k, x + 0.025 * k, yy + 0.025 * k, "#c8f6ff", 4.5, 0.01); }
};
// ---------------------------------------------------------------- THE FISH FAMILY (the middle = 0, 1 long at 1, heading right): small boxes with one big eye
const FV: [string, string, string][] = [["#ff9a2c", "#d8501c", "#ffd87a"], ["#ff5c8c", "#b82464", "#ffb4cc"], ["#ffe04c", "#e89a1c", "#fff6b8"]];
const drawFish = (p: Pen, o: Fish) => {
  const [a, b, h] = FV[o.v], g = p.g; if (o.dir < 0) g.scale(-1, 1); const t = 0.06 * o.wag; const tl = Z([[-0.28, 0.07], [-0.5, 0.2 + t], [-0.5, -0.18 + t], [-0.28, -0.08]]); fillV(p, tl, a, b); p.poly(tl, null, I);
  const q = Z([[-0.3, 0.16], [-0.18, 0.27], [0.34, 0.27], [0.47, 0.15], [0.47, -0.13], [0.34, -0.25], [-0.18, -0.25], [-0.3, -0.14]]); fillV(p, q, a, b); p.clip(q, () => { rct(p, -0.5, 0.18, 0.5, 0.23, rgba(WHITE, 0.45), 0); for (let i = 0; i < 2; i++) rct(p, -0.2 + 0.13 * i, -0.3, -0.13 + 0.13 * i, 0.3, h, 0); }); p.poly(q, null, I);
  eye(p, M(0.24), -M(0.045), M(0.135), M(0.145), o.look, o.lid, h, I, 0.62); mouthL(p, o.mouth === "o" ? "o" : "smile", M(0.33), M(0.155), 0.75, 9);
  if (o.v === 0) { rct(p, -0.1, 0.25, 0.36, 0.3, "#26349a", 5); rct(p, 0.0, 0.29, 0.28, 0.4, "#26349a", 5, 0.01); } if (o.v === 1) { rct(p, 0.0, 0.25, 0.26, 0.33, "#4cd8c0", 5, 0.012); rct(p, 0.1, 0.235, 0.16, 0.345, "#ffffff", 4, 0.008); }
};
// ---------------------------------------------------------------- THE HEART (the floor under his shoes = 0, .94 broad, .74 high): chunky, angular, a flat navy cap over the notch; THE BIG SQUARE DRUM
const drawHeart = (p: Pen, o: Heart, lt: number) => {
  const g = p.g; for (const sd of [-1, 1]) { const q = Z([[sd * 0.05, 0], [sd * 0.05, 0.1], [sd * 0.2, 0.1], [sd * 0.3, 0.045], [sd * 0.3, 0]]); p.poly(q, "#26349a", I); p.clip(q, () => rct(p, -0.4, 0, 0.4, 0.022, "#ffd23a", 0)); }
  const Q = Z([[-0.2, 0.07], [0.2, 0.07], [0.44, 0.32], [0.47, 0.42], [0.46, 0.6], [0.39, 0.7], [0.1, 0.71], [0, 0.66], [-0.1, 0.71], [-0.39, 0.7], [-0.46, 0.6], [-0.47, 0.42], [-0.44, 0.32]]); fillV(p, Q, mixH(C.heart, "#ffffff", 0.1), C.heartDk); p.clip(Q, () => { rct(p, -0.5, 0.63, 0.5, 0.665, rgba(C.heartHi, 0.8), 0); poly(p, [[-0.5, 0.24], [0.5, 0.24], [0.5, 0], [-0.5, 0]], rgba("#7a0c48", 0.35), 0); }); rim(p, Q, lt, rgba("#fff0c8", 0.5)); p.poly(Q, null, I * 1.1);
  for (const sd of [-1, 1]) { rct(p, sd * 0.3 - 0.06, 0.27, sd * 0.3 + 0.06, 0.31, rgba("#ffb0a0", 0.3 + 0.35 * o.blush), 0, 0.016); const x = sd * 0.155, ey = 0.43; eye(p, M(x), -M(ey), M(0.105), M(0.108), o.look, o.lid, "#ff6a78", I, 0.62, o.happy); const b = ey + 0.122 + 0.016 * o.brow; poly(p, [[sd * 0.08, b + 0.028 * o.worry], [sd * 0.235, b - 0.014 * o.worry], [sd * 0.235, b + 0.024 - 0.014 * o.worry], [sd * 0.08, b + 0.026 + 0.028 * o.worry]], "#5c0830", 3.5); }
  mouthL(p, o.mouth === "relief" ? "smile" : o.mouth, 0, -M(0.255), 0.9, 10.5);
  g.save(); g.translate(0, -M(0.655 + o.cap)); g.rotate(-0.05); const cq = Z([[-0.3, 0], [-0.33, 0.06], [-0.25, 0.125], [0.22, 0.135], [0.32, 0.07], [0.31, 0]]); fillV(p, cq, "#4458d0", "#1c2878"); p.clip(cq, () => rct(p, -0.4, 0.02, 0.4, 0.045, "#ffd23a", 0)); p.poly(cq, null, I); poly(p, [[0.12, -0.012], [0.12, 0.022], [0.42, 0.016], [0.45, -0.014]], "#1c2878", 5); g.restore();
  if (o.sweat > 0) for (let i = 0; i < 2; i++) { const u = ((o.sweat + i * 6) % 12) / 12, sd = i ? 1 : -1, x = sd * (0.52 + 0.08 * u), yy = 0.62 + 0.12 * u - 0.2 * u * u, k = Math.min(1, u * 5) * Math.min(1, (1 - u) * 4); if (k < 0.4) continue; rct(p, x - 0.026 * k, yy - 0.026 * k, x + 0.026 * k, yy + 0.026 * k, "#aef0ff", 4.5, 0.01); }
};
const drawDrum = (p: Pen, k: number, lt: number) => { const q = R(-0.66, 0, 0.66, DRUM, 0.012); fillV(p, q, "#3a4ac0", "#1c2470"); p.clip(q, () => rct(p, -0.7, 0, 0.7, 0.05, "#141a58", 0)); rim(p, q, lt, rgba("#fff0c8", 0.4)); p.poly(q, null, I); rct(p, -0.7, DRUM - 0.06, 0.7, DRUM, mixH("#ffb02e", "#fff6c0", k), I, 0.008); const c = ["#ff5a8a", "#4cd8c0", "#ffd23a", "#8a6af8", "#ff8a3c"]; c.forEach((h, i) => { const x = -0.5 + 0.25 * i; rct(p, x - 0.09, 0.085, x + 0.09, 0.235, mixH(mixH(h, "#1c2470", 0.35), mixH(h, "#ffffff", 0.45), k), 5, 0.012); rct(p, x - 0.065, 0.2, x + 0.065, 0.214, rgba(WHITE, 0.5), 0); }); };
// ---------------------------------------------------------------- THE LEAF SANDWICH (the belt under it = 0, .84 broad, .58 high): square leaf slabs, a face on the middle one
const drawLunch = (p: Pen, o: Lunch, lt: number) => {
  const g = p.g; if (o.stage > 0) { rct(p, -0.62, 0, 0.62, 0.028, "#e8406c", 5); for (let i = 0; i < 9; i++) rct(p, -0.56 + 0.13 * i, 0.007, -0.5 + 0.13 * i, 0.02, "#ffd23a", 0); }
  if (o.stage === 2) { // he has furnished his place: a picture of a leaf, a broad flat lamp on a chest
    rct(p, 0.56, 0, 0.9, 0.3, "#3a78d8", I, 0.008); rct(p, 0.6, 0.165, 0.86, 0.265, "#6aa8ff", 5); rct(p, 0.6, 0.04, 0.86, 0.14, "#6aa8ff", 5); rct(p, 0.69, 0.3, 0.77, 0.345, "#26349a", 5); poly(p, [[0.6, 0.345], [0.64, 0.49], [0.82, 0.49], [0.86, 0.345]], "#ffe27a", I);
    g.save(); g.translate(-M(0.5), -M(0.82)); g.rotate(-0.06 + o.frame); rct(p, -0.17, -0.13, 0.17, 0.13, "#ffb02e", I, 0.006); rct(p, -0.13, -0.09, 0.13, 0.09, "#c8f4ff", 4); poly(p, [[-0.1, -0.02], [-0.03, 0.045], [0.07, 0.035], [0.1, -0.01], [0.03, -0.05], [-0.06, -0.05]], "#3cb45c", 4); g.restore(); }
  g.save(); g.translate(0, -M(o.hop)); g.rotate(-o.roll); const s = 1 - 0 * lt;
  const slab = (x0: number, y0: number, x1: number, y1: number, a: string, b: string, ph = 0) => { const q = Z([[x0, y0], [x0 - 0.01, (y0 + y1) / 2], [x0 + 0.012, y1], [x1 - 0.01, y1 + 0.006 * Math.cos(ph)], [x1, (y0 + y1) / 2 + 0.01], [x1 - 0.008, y0]]); fillV(p, q, a, b); rim(p, q, lt, rgba("#fff8c8", 0.5), 0.8); p.poly(q, null, I); };
  slab(-0.42 * s, 0.03, 0.42, 0.13, "#3ca84c", "#1c6c44"); rct(p, -0.45, 0.12, 0.45, 0.155, "#ff6a8a", 5, 0.006); slab(-0.4, 0.15, 0.4, 0.44, "#b8ec6a", "#62bc4a", 1); rct(p, -0.44, 0.43, -0.02, 0.47, "#ffd23a", 5, 0.005); rct(p, 0.04, 0.43, 0.45, 0.47, "#ff8a3c", 5, 0.005); slab(-0.43, 0.465, 0.43, 0.58, "#62cc54", "#2c8c48", 2); rct(p, -0.34, 0.535, 0.26, 0.552, rgba("#d8ff9a", 0.8), 0); for (let i = 0; i < 4; i++) rct(p, -0.3 + 0.17 * i, 0.495, -0.22 + 0.17 * i, 0.508, "#1c6c44", 0);
  for (const sd of [-1, 1]) { rct(p, sd * 0.29 - 0.05, 0.2, sd * 0.29 + 0.05, 0.232, rgba("#ff7a6a", 0.6), 0, 0.014); const x = sd * 0.15, ey = 0.33; eye(p, M(x), -M(ey), M(0.085), M(0.082), o.look, o.lid, "#8cd05a", I, 0.64); const b = ey + 0.088 + 0.014 * o.brow; poly(p, [[x - 0.065, b + 0.0], [x + 0.065, b + 0.0], [x + 0.06, b + 0.02], [x - 0.06, b + 0.02]], "#1c5c3c", 3); }
  mouthL(p, o.mouth === "relief" ? "smile" : o.mouth, 0, -M(0.212), 0.72, 10); g.restore();
};
// ---------------------------------------------------------------- the garden bench that hops past, his own shadow, the prize, BEAN's desk
const drawBench = (p: Pen) => { for (const sd of [-1, 1]) { rct(p, sd * 0.36 - 0.07, 0, sd * 0.36 + 0.07, 0.17, "#b8406c", I, 0.008); } rct(p, -0.5, 0.15, 0.5, 0.225, "#ff7a5c", I, 0.01); for (const sd of [-1, 1]) rct(p, sd * 0.36 - 0.04, 0.22, sd * 0.36 + 0.04, 0.3, "#b8406c", 5); rct(p, -0.5, 0.28, 0.5, 0.39, "#ff9a6c", I, 0.01); rct(p, -0.46, 0.355, 0.46, 0.37, "#ffd0a8", 0); for (const x of [-0.13, 0.13]) { p.poly(R(x - 0.065, 0.285, x + 0.065, 0.37, 0.02), WHITE, 5); rct(p, x + 0.004, 0.3, x + 0.044, 0.35, INK, 0, 0.006); } };
const drawShade = (p: Pen) => { const q: Q2 = [[-0.92, 0], [-0.95, 0.12], [-0.86, 0.2], [-0.3, 0.22], [-0.1, 0.2], [-0.08, 0.34], [0.0, 0.42], [0.62, 0.42], [0.72, 0.34], [0.74, 0.1], [0.66, 0]]; p.poly(Z(q), rgba("#4a1c5c", 0.86), 0); poly(p, [[0.06, 0.44], [0.2, 0.49], [0.46, 0.5], [0.62, 0.455], [0.4, 0.435]], rgba("#4a1c5c", 0.86), 0); for (const x of [0.22, 0.5]) p.stroke(thru([M(x - 0.06), -M(0.28)], [M(x), -M(0.25)], [M(x + 0.06), -M(0.28)], 10), 9, "#e8b0d8"); };
const drawCup = (p: Pen, lt: number, gl: number) => { for (const sd of [-1, 1]) { rct(p, sd * 0.38 - 0.075, -0.03, sd * 0.38 + 0.075, 0.15, "#e08a1c", I, 0.01); rct(p, sd * 0.37 - 0.03, 0.01, sd * 0.37 + 0.03, 0.11, "#8a3c5c", 5, 0.004); } const q = Z([[-0.37, 0.2], [0.37, 0.2], [0.34, 0.0], [0.2, -0.13], [-0.2, -0.13], [-0.34, 0.0]]); fillV(p, q, "#fff0a0", "#f09a1c"); p.clip(q, () => { rct(p, -0.4, 0.14, 0.4, 0.165, "#ffffff", 0); const x = -0.6 + 1.2 * gl; poly(p, [[x, -0.2], [x + 0.1, -0.2], [x + 0.2, 0.25], [x + 0.1, 0.25]], rgba(WHITE, 0.7), 0); }); rim(p, q, lt, rgba(WHITE, 0.5)); p.poly(q, null, I); rct(p, -0.24, -0.175, 0.24, -0.12, "#e08a1c", I, 0.006); txt(p, "BREATH", 0, 0.065, 0.13, "#7a1a50", 0.56); txt(p, "CUP", 0, -0.055, 0.11, "#7a1a50", 0.4); };
const drawStep = (p: Pen) => { const q = R(-0.38, 0, 0.38, 0.86, 0.01); fillV(p, q, "#ffc83a", "#d8641c"); p.poly(q, null, I); rct(p, -0.41, 0.8, 0.41, 0.87, "#fff0a8", I, 0.008); for (const sd of [-1, 1]) for (let j = 0; j < 3; j++) rct(p, sd * 0.27 - 0.07, 0.1 + 0.22 * j, sd * 0.27 + 0.07, 0.26 + 0.22 * j, "#ff9a3c", 5, 0.008); txt(p, "1", 0, 0.62, 0.3, "#7a1a50", 0.3); };
const drawDesk = (p: Pen) => {
  const w = 1.75, Q = R(-w, -1.7, w, -0.05, 0.001); fillV(p, Q, C.desk, C.deskDk); p.poly(Q, null, I); rct(p, -w, -0.095, w, -0.05, rgba("#060a30", 0.45), 0);
  const u = 0.3; for (let i = -6; i <= 6; i++) { const x = i * u, k = ((i % 3) + 3) % 3; rct(p, x - 0.132, -0.56, x + 0.132, -0.32, ["#0fa868", "#ff8a1e", "#e8307c"][k], 5, 0.01); rct(p, x - 0.115, -0.35, x + 0.115, -0.338, rgba(WHITE, 0.4), 0); if (k === 0) poly(p, [[x - 0.09, -0.46], [x - 0.03, -0.405], [x + 0.05, -0.405], [x + 0.09, -0.44], [x + 0.03, -0.49], [x - 0.05, -0.495]], "#a8f07a", 4); else if (k === 1) { rct(p, x - 0.07, -0.49, x + 0.05, -0.41, "#ffe08a", 4, 0.01); poly(p, [[x + 0.04, -0.45], [x + 0.095, -0.4], [x + 0.095, -0.5]], "#ffe08a", 4); rct(p, x - 0.045, -0.455, x - 0.025, -0.435, INK, 0); } else { rct(p, x - 0.07, -0.5, x + 0.07, -0.4, "#ffc0d8", 4, 0.006); rct(p, x - 0.035, -0.47, x + 0.035, -0.43, "#8a1a5c", 0); } }
  rct(p, -w, -1.7, w, -0.6, "#0c1238", 5); for (let i = -6; i <= 6; i++) rct(p, i * 0.3 - 0.12, -0.84, i * 0.3 + 0.12, -0.66, i % 2 ? "#2a3a98" : "#3a2a88", 4, 0.01);
  const T0 = R(-w, -0.05, w, 0.0, 0.004); fillV(p, T0, C.wood, C.woodDk); rct(p, -w, -0.015, w, -0.004, "#ffe09a", 0); p.poly(T0, null, I);
};
const infoOf = (o: unknown, n = 100) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, n) : v));
const sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = Math.round(t * 3e4) / 1e3, B = camOf(id, F(t), cam), lt = lightOf(cam), pl = PL[shotAt(f).place], P = (x: number, y: number, z = 0): V3 => at(pl, x, y, z);
  const bd = boardsAt(f), put = (q: Board) => { const { w, h } = q, low = q.feet ?? 0; card(out, B, `board|${q.id}|${q.lines.map((l) => l[0] + (l[3] ?? "")).join("_")}|${q.lamps}|${q.style}`, q.p, [-w - 0.06, -h - 0.06 - low, w + 0.06, h + 0.06], q.roll, q.s, (p) => drawBoard(p, q, lt)); };
  const sloth = (s: Sloth) => { const { p: X, s: k, roll, tilt, sq, ...r } = s; card(out, B, `sloth|${infoOf(r, 40)}|${rk(sq, 200)}`, X, s.ferry ? [-1.1, -0.42, 1.0, 0.5] : [-0.82, -0.04, 1.24, 1.72], roll + 0.35 * tilt, k, (p) => sqz(p, sq, () => drawSloth(p, s, lt))); };
  const dolphin = (s: Dolphin) => { const { p: X, s: k, roll, sq, ...r } = s; card(out, B, `dol|${infoOf(r, 40)}|${rk(sq, 120)}`, X, [-0.8, -0.44, 0.8, 0.6], roll * s.dir, k, (p) => sqz(p, sq, () => drawDolphin(p, s, lt))); };
  const fish = (o: Fish) => { const { p: X, s: k, roll, carry, ...r } = o; if (carry) card(out, B, `house`, at(X, 0.0, 0.14, -0.01), [-0.36, -0.03, 0.36, 0.4], roll, 0.85, (p) => drawHouse(p, 0.8)); card(out, B, `fish|${infoOf(r, 30)}`, X, [-0.62, -0.36, 0.56, 0.48], roll * o.dir, k, (p) => drawFish(p, o), 0.75); };
  for (const q of bd) if (q.id !== "todo") put(q);
  if (id === 10) card(out, B, "shade", P(0.02 + shadowAt(f), 0.19, 0.005), [-1, -0.04, 1, 0.56], 0, 0.78, (p) => drawShade(p));
  const s = slothAt(f), d = dolphinAt(f), fs = fishAt(f); if (id === 9) { rushAt(f).forEach(([x, y, k, r], i) => { if (Math.abs(x) < 2.2) card(out, B, `rush|${rk(sn9(f + i), 6)}`, P(x, y, -0.08 - 0.01 * i), [-0.36, -0.06, 0.42, 0.14], r, k, (p) => drawLeaf(p, rk(sn9(f + i), 6)), 0.7); }); fs.forEach(fish); } if (s) sloth(s); if (id === 14) { card(out, B, "step", at(pl, 0.4, DECK, -0.06), [-0.46, -0.03, 0.46, 0.92], 0, 1, (p) => drawStep(p)); card(out, B, `cup|${rk(Math.max(0, Math.min(1, (f - BEAT.cupGlint) / 12)), 30)}`, at(pl, 0.4, DECK + 1.05, -0.05), [-0.5, -0.22, 0.5, 0.26], 0, 0.9, (p) => drawCup(p, lt, Math.max(0, Math.min(1, (f - BEAT.cupGlint) / 12)))); }
  if (d) dolphin(d); if (id !== 9) fs.forEach(fish); for (const q of bd) if (q.id === "todo") put(q);
  if (id === 4 || id === 18) { const r = 1; card(out, B, "desk", P(0, TY, 0.05), [-1.75, -1.7, 1.75, 0.02], 0, r, (p) => drawDesk(p), 1); }
  const h = heartAt(f); if (h) { const k = drumAt(f); card(out, B, `drum|${rk(k, 20)}`, P(h.p[0] - pl[0], 0, -0.02), [-0.74, -0.03, 0.74, 0.4], 0, 1, (p) => drawDrum(p, k, lt)); const { p: X, s: z, roll, sq, ...r } = h; card(out, B, `heart|${infoOf(r, 40)}|${rk(sq, 120)}`, X, [-0.72, -0.05, 0.72, 1.1], roll, z, (p) => sqz(p, sq, () => drawHeart(p, h, lt))); }
  const l = lunchAt(f); if (l) { const { p: X, s: z, sq, ...r } = l; card(out, B, `lunch|${infoOf(r, 60)}|${rk(sq, 120)}`, X, [-0.8, -0.04, 1.0, 1.02], 0, z, (p) => sqz(p, sq, () => drawLunch(p, l, lt))); }
  const b = benchAt(f); if (b) card(out, B, "bench", P(b[0], 0.1 + b[1], 0.12), [-0.58, -0.05, 0.58, 0.5], 0.04 * Math.sin(f), 1.05, (p) => sqz(p, b[2], () => drawBench(p)));
  return out;
};
export const softCards = (_id: number, _t: number, _cam: CamInfo): FxPlace[] => [];
