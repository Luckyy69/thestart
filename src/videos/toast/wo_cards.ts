// OWNER: cast. Every small thing painted on its own card in the same line as BEAN: THE WORD BOARDS (every letter moves by itself; the name badge; BEAN's own face), the five blocks, the golden slices, the plates, the toaster, the pig's slate, THE WORKER (a tiny broad mint-green square
// in a flat cap) and his flat trolley.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, WO_PAL, Guy, Brd, Tst, Trl, workerAt, trolleyAt, wordsAt, tilesAt, toastsAt, plateAt, toasterAt, slateAt } from "./story";
import { P2, UM, rrect, thru, rgba, WHITE, inkScaled, lightOf, camOf, F } from "./wo_kit";
import { CamB, ndc, visH } from "./wo_cam";
import { drawHead, HeadS } from "./wo_head";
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
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, WO_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? WO_PAL.oMouth : col, 0);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017) * Math.sin(u * 6)]); } st(q); }
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else if (m === "bliss") st(thru([mx - M(0.075 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.075 * k), my - M(0.012)], 16));
  else st(thru([mx - M(0.1 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012)], 16));
};

type GS = Omit<Guy, "p" | "s" | "hop" | "roll"> & { lt: number };
const flatEyes = (p: Pen, s: GS, xs: number[], y: number, r: number, lidC: string, browC: string, tx: number) => { const k = 1 + 0.2 * s.eyeK; for (const x0 of xs) { const x = M(tx + x0), yy = -M(y), sd = Math.sign(x0) || 1; eye(p, x, yy, M(r * k), M(r * k * 1.04), s.look, Math.max(0, Math.min(1, s.lid + s.lid2 * (x0 > 0 ? 1 : 0.7))), lidC, 6, 0.6 * s.pupil, s.happy); if (s.happy < 0.5) { const by = yy - M(r * k + 0.03 + 0.016 * s.brow), t = M(0.026) * s.worry * sd; p.stroke([[x - M(r * 0.62), by - t], [x + M(r * 0.62), by + t]], 14, browC); } } };
/** a flat cap: a band, a short dark visor, a crown that is far too wide (w = half width of the head under it) */
const flatCap = (p: Pen, x: number, y: number, w: number, cw: number, h: number, c: [string, string], band: [string, string], lt: number, rot: number, badge = true) => { const g = p.g; g.save(); g.translate(M(x), -M(y)); g.rotate(rot); const T = Z([[-w * 1.02, 0.07], [-cw, 0.07 + h * 0.34], [-cw * 0.97, 0.07 + h], [cw * 0.97, 0.07 + h], [cw, 0.07 + h * 0.34], [w * 1.02, 0.07]]); p.shadedFill(T, c[0], c[1], lt, M(cw), 0.3); p.clip(T, () => p.poly(R(-cw * 1.1, 0.07 + h * 0.82, cw * 1.1, 0.07 + h * 1.1, 0.001), "rgba(255,240,190,0.45)", 0)); p.poly(T, null, I); box(p, R(-w * 1.05, -0.035, w * 1.05, 0.1, 0.025), band[0], band[1], lt, w); box(p, R(-w * 0.86, -0.085, w * 0.86, 0.0, 0.03), "#4a2a6e", "#22103c", lt, w); if (badge) { box(p, R(-0.085, 0.02, 0.085, 0.07 + h * 0.62, 0.02), "#fff0b0", "#f0a030", lt, 0.1, 5); p.poly(R(-0.036, 0.07, 0.036, 0.07 + h * 0.36, 0.01), "#8a5cf0", 0); } g.restore(); };
// ---------------------------------------------------------------- THE WORKER (feet = 0, 0; 1.0 wide)
const MINT: [string, string] = ["#8df5cc", "#2f9f8c"];
const drawWorker = (p: Pen, s: GS) => {
  const lt = s.lt, tx = 0.08 * s.turn, run = s.run >= 0;
  // two broad flat shoes; in the run they circle under him
  for (const sd of [-1, 1]) { const a = s.run + (sd > 0 ? Math.PI : 0), dx = run ? 0.2 * Math.cos(a) * (s.turn < 0 ? -1 : 1) : 0, dy = run ? 0.11 * Math.max(0, Math.sin(a)) : 0, x = sd * 0.24 + dx + (run ? 0 : 0); box(p, R(x - 0.17 + 0.05 * Math.sign(s.turn) * (run ? 1 : 0), dy, x + 0.17 + 0.05 * Math.sign(s.turn) * (run ? 1 : 0), dy + 0.12, 0.025), "#3a2f9a", "#1c1658", lt, 0.2); }
  const sw = run ? 0.07 * Math.sin(s.run) : 0;
  for (const sd of [-1, 1]) box(p, R(sd > 0 ? 0.45 : -0.6, 0.2 + sd * sw, sd > 0 ? 0.6 : -0.45, 0.37 + sd * sw, 0.045), "#c4ffe6", "#4ab8a0", lt, 0.2);
  const Q = R(-0.5, 0.08, 0.5, 0.95, 0.13, 10); p.shadedFill(Q, MINT[0], MINT[1], lt, M(0.78), 0.34);
  // the working shirt: broad stripes
  p.clip(Q, () => { p.poly(R(-0.7, 0, 0.7, 0.335, 0.001), "#fff2d4", I); p.poly(R(-0.7, 0.21, 0.7, 0.28, 0.001), "#ff6a3a", 0); p.poly(R(-0.7, 0, 0.7, 0.15, 0.001), "#ff6a3a", 0); p.poly(R(-0.7, 0, 0.7, 0.105, 0.001), "#c43a34", 0); });
  rim(p, Q, lt, "rgba(246,255,236,0.85)"); p.poly(Q, null, I);
  for (const sd of [-1, 1]) p.ell(M(tx * 1.2 + sd * 0.335), -M(0.455), M(0.065), M(0.04), rgba("#ff5f7a", 0.6), 0);
  flatEyes(p, s, [-0.19, 0.19], 0.62, 0.14, "#55c8a8", "#14605c", tx); mouthL(p, s.mouth, M(tx * 1.5), -M(0.425), 0.95, INK, 13);
  flatCap(p, tx * 0.5, 0.885 - 0.2 * s.cap, 0.5, 0.66, 0.2, ["#ff7a3a", "#c4302e"], ["#ffd24a", "#d8861e"], lt, s.capR);
};
// ---------------------------------------------------------------- THE TROLLEY (the floor = 0; 0.84 long)
const drawTrolley = (p: Pen, t: Omit<Trl, "p" | "s" | "rot">, lt: number) => { for (const x of [-0.27, 0.27]) { p.dot(M(x), -M(0.075), M(0.075), INK); p.dot(M(x), -M(0.075), M(0.048), "#ffc23a"); const c = Math.cos(t.wheel), s = Math.sin(t.wheel); p.poly([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]): P2 => [M(x + 0.018 * (a * c - b * s)), -M(0.075 + 0.018 * (a * s + b * c))]), INK, 0); } box(p, R(-0.42, 0.11, 0.42, 0.21, 0.02), "#9a78ff", "#4c30b8", lt, 0.5); p.poly(R(-0.38, 0.17, 0.38, 0.195, 0.005), "rgba(255,255,255,0.35)", 0); };
// ---------------------------------------------------------------- THE WORD BOARDS (unit 1.0 wide, 0.36 high, the bottom = 0)
const BS: { bg: [string, string]; ed: string; in: string; tx: [string, string]; sh: string }[] = [
  { bg: ["#fff6dc", "#ffdca0"], ed: "#c43424", in: "#e8482e", tx: ["#ff5a3c", "#d42a2e"], sh: "#7a1428" }, { bg: ["#ffd84a", "#ffae2a"], ed: "#a8501a", in: "#c86a1e", tx: ["#4a8af8", "#2450d0"], sh: "#121a4a" }, { bg: ["#2ab8bc", "#0f7a88"], ed: "#064452", in: "#8af0e0", tx: ["#fff8dc", "#ffe29a"], sh: "#073c48" },
  { bg: ["#ff7a4a", "#e03a34"], ed: "#8a1428", in: "#ffc06a", tx: ["#fffbe4", "#ffe49a"], sh: "#7a1428" }, { bg: ["#7a4ae0", "#4a24a0"], ed: "#28106a", in: "#b89aff", tx: ["#ffe66a", "#ffb42a"], sh: "#241058" }, { bg: ["#fff6dc", "#ffe2b0"], ed: "#c43424", in: "#e8482e", tx: ["#f8483a", "#d42a2e"], sh: "#f0b890" }];
const TW = [0.66, 0.75, 0.76, 0.69, 0.66], WORD = "TOAST", BH = 0.36;
const EW = (st: number) => (st === 5 ? 0.05 : 0.13);
const frame = (p: Pen, st: number, lt: number, w = 0.5, h = BH, legs = 0) => { const S = BS[st]; if (legs) for (const sd of [-1, 1]) box(p, R(sd * 0.34 - 0.075, -0.0, sd * 0.34 + 0.075, 0.06, 0.012), S.ed, INK, lt, 0.2); p.poly(R(-w, -0.012, w, h - 0.03, 0.035), S.ed, 9); const q = R(-w, 0.022, w, h, 0.035); p.gradFill(q, S.bg[0], S.bg[1], lt, 0.5); p.poly(q, null, 9); p.g.lineJoin = "round"; p.g.lineWidth = M(0.011); p.g.strokeStyle = S.in; p.path(R(-w + 0.026, 0.046, w - 0.026, h - 0.024, 0.02), true); p.g.stroke(); };
const letterGeo = (i: number): [number, number] => { const tot = TW.reduce((a, b) => a + b, 0), px = 0.86 / tot; let x = -0.43; for (let k = 0; k < i; k++) x += TW[k] * px; return [x + (TW[i] * px) / 2, px]; };
const TILE = ["#ff5a42", "#ffb62a", "#1fa8b0", "#8a5cf0", "#ff8a3a"];
const drawBoard = (p: Pen, b: Omit<Brd, "p" | "s" | "rot">, lt: number) => {
  const g = p.g, S = BS[b.st]; if (b.k === "badge") { drawBadge(p, b.turn, lt); return; } if (b.k === "face") { drawFace(p, b.st, lt); return; }
  frame(p, b.st, lt, 0.5, BH, b.legs); const cy = BH / 2 + 0.012;
  if (b.flip > 0.001) { // the letters stand on five tiles; all of them turn to their plain backs at once, then the board is empty
    const c = Math.abs(Math.cos(b.flip * Math.PI)); for (let i = b.gone; i < 5; i++) { const x = (i - 2) * 0.173, w = 0.082, hh = 0.12 * Math.max(0.08, c); g.save(); if (b.flip < 0.5) { box(p, R(x - w, cy - hh, x + w, cy + hh, 0.012), "#fff6dc", "#ffdca0", lt, 0.1, 5); g.translate(M(x), -M(cy)); g.scale(1, Math.max(0.08, c)); g.translate(0, M(cy)); txt(p, WORD[i], 0, cy, 0.185, "#e23a2c", 1, 0.12, "#7a1428"); } else box(p, R(x - w, cy - hh, x + w, cy + hh, 0.012), TILE[i], "#5a1c5a", lt, 0.16, 6); g.restore(); } for (let i = 0; i < b.gone; i++) { const x = (i - 2) * 0.173; p.poly(R(x - 0.05, cy - 0.012, x + 0.05, cy + 0.012, 0.004), S.ed, 0); } return; }
  for (let i = 0; i < 5; i++) { const [x, px] = letterGeo(i), [dy, rot, sx, sy] = b.L[i]; g.save(); g.translate(M(x), -M(cy + dy)); g.rotate(rot); g.scale(sx, sy); g.translate(-0, 0); const k = px * 1.02; g.save(); g.translate(M(0.004), M(0.014)); txt(p, WORD[i], 0, 0, k, S.sh, 1, EW(b.st), S.sh); g.restore(); const gr = g.createLinearGradient(0, -M(0.1), 0, M(0.1)); gr.addColorStop(0, S.tx[0]); gr.addColorStop(1, S.tx[1]); txt(p, WORD[i], 0, 0, k, S.tx[1], 1, EW(b.st), b.st === 5 ? "#7a1428" : INK); g.save(); g.font = `900 ${M(k)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = gr; g.fillText(WORD[i], 0, M(k) * 0.364); g.restore(); g.restore(); }
};
/** the empty name badge: its back is a plain board; it tips over like a flap */
const drawBadge = (p: Pen, turn: number, lt: number) => { const g = p.g, c = Math.cos(turn * Math.PI), w = Math.max(0.06, Math.abs(c)), front = c > 0; g.save(); g.scale(1, w); for (const sd of [-1, 1]) box(p, R(sd * 0.3 - 0.075, 0, sd * 0.3 + 0.075, 0.06, 0.012), "#8a1428", INK, lt, 0.2);
  p.poly(R(-0.48, -0.0, 0.48, 0.54, 0.04), "#8a1428", 9); const q = R(-0.48, 0.03, 0.48, 0.58, 0.04); if (!front) { p.gradFill(q, "#f0a04a", "#b8602a", lt, 0.5); p.poly(q, null, 9); for (const y of [0.17, 0.42]) p.poly(R(-0.43, y - 0.03, 0.43, y + 0.03, 0.006), "#8a4a20", 6); g.restore(); return; }
  p.gradFill(q, "#ff6a4a", "#d8302e", lt, 0.5); p.poly(q, null, 9); txt(p, "MY NAME", 0, 0.485, 0.135, "#fff8dc", 0.8); const W = R(-0.43, 0.075, 0.43, 0.4, 0.02); p.poly(W, "#fffdf2", 7); p.poly(R(-0.34, 0.135, 0.34, 0.158, 0.004), "#e0c8a8", 0); txt(p, "?", 0, 0.255, 0.23, "#ffbe32", 1, 0.13, INK); g.restore(); };
/** BEAN himself as an order: his beaming face on a board */
const drawFace = (p: Pen, i: number, lt: number) => { const g = p.g, S = BS[[0, 2, 1][i]]; p.poly(R(-0.4, -0.012, 0.4, 0.72, 0.04), S.ed, 9); const q = R(-0.4, 0.022, 0.4, 0.76, 0.04); p.gradFill(q, S.bg[0], S.bg[1], lt, 0.5); p.poly(q, null, 9); const inn = R(-0.35, 0.07, 0.35, 0.71, 0.03); p.poly(inn, "#ffc24a", 6); const h: HeadS = { who: "bean", lt, yaw: 0.08, pitch: 0, tilt: -0.05, lidL: 0, lidR: 0, look: [0, 0], wide: 0.9, happy: 0, brow: 12, mouth: "grin", mk: 1.5, blush: 1.4, hl: 0, hy: 0, bL: 0, bR: 0, worry: 0, cheek: 0, rim: "#ffb84a", ear: 0, blow: 0, spin: 0, eyeK: 0.5, fl: 0, pupil: 1.05, wind: -1, cross: 0, tuft: true, wet: 0.4, press: 0, hatch: 0, hatY: 0, hatX: 0, hatR: 0, hwin: 0 }; g.save(); drawHead(p, h, [M(0.015), -M(0.325)], 1.02); g.restore(); };
const drawTile = (p: Pen, c: number, lt: number) => { box(p, R(-0.5, -0.5, 0.5, 0.5, 0.06), TILE[c], "#5a1c5a", lt, 0.9, 13); p.poly(R(-0.36, 0.26, 0.3, 0.36, 0.02), "rgba(255,255,255,0.35)", 0); };
// ---------------------------------------------------------------- THE TOAST (unit 1.0 wide; its middle = 0; lay 0 = the face, 1 = flat)
const drawToast = (p: Pen, lay: number, glow: number, lt: number) => { const H = 0.47 * (1 - lay) + 0.1 * lay, T = 0.05 * (1 - lay) + 0.15 * lay, y0 = lay * 0.02, w = 0.5, r = 0.075 * (1 - 0.5 * lay); void glow;
  const crust = R(-w, -H - T + y0, w, H + y0, r); p.shadedFill(crust, "#c8742a", "#8a3e1c", lt, M(0.7), 0.3); p.poly(crust, null, 11); const top = R(-w, -H + y0, w, H + y0, r); p.poly(top, "#d88a34", 0); const k = 0.82, ih = H * (0.8 - 0.06 * lay), f = R(-w * k, -ih + y0, w * k, ih + y0, r * 0.6); p.shadedFill(f, "#ffd870", "#f0a038", lt, M(0.55), 0.3); p.clip(f, () => { for (const [x, y, a] of [[-0.24, 0.2, 0.07], [0.17, 0.26, 0.05], [0.24, -0.06, 0.07], [-0.12, -0.08, 0.05], [-0.28, -0.26, 0.05], [0.08, -0.28, 0.06]]) p.poly(R(x - a, (y / 0.47) * H - a * 0.5 * (H / 0.47) + y0, x + a, (y / 0.47) * H + a * 0.5 * (H / 0.47) + y0, 0.012), "#f2ae48", 0); p.poly(R(-0.36, ih * 0.62 + y0, 0.1, ih * 0.82 + y0, 0.01), "rgba(255,255,236,0.75)", 0); }); };
const drawPlate = (p: Pen, lt: number) => { p.poly([[-M(0.5), -M(0.02)], [M(0.5), -M(0.02)], [M(0.36), M(0.1)], [-M(0.36), M(0.1)]], "#0a5a68", 10); const q = Z([[-0.4, 0.14], [0.4, 0.14], [0.52, -0.06], [-0.52, -0.06]]); p.gradFill(q, "#fffdf0", "#ffdcae", lt, 0.5); p.poly(q, null, 10); p.poly(Z([[-0.31, 0.105], [0.31, 0.105], [0.4, -0.025], [-0.4, -0.025]]), "#ffcf98", 0); p.poly(Z([[-0.3, 0.095], [0.3, 0.095], [0.385, -0.025], [-0.385, -0.025]]), "#fff4d8", 0); };
const drawToaster = (p: Pen, lt: number) => { for (const sd of [-1, 1]) p.poly(R(sd * 0.3 - 0.09, -0.01, sd * 0.3 + 0.09, 0.06, 0.01), INK, 5); p.poly(R(-0.42, 0.5, 0.42, 0.64, 0.03), "#5a1428", 10); p.poly(R(-0.36, 0.55, 0.36, 0.6, 0.01), "#ffb43a", 0); const q = R(-0.5, 0.04, 0.5, 0.57, 0.06); p.shadedFill(q, "#ff6a4a", "#b8283a", lt, M(0.7), 0.3); p.clip(q, () => { p.poly(R(-0.6, 0.12, 0.6, 0.23, 0.001), "#ffe8b8", 7); p.poly(R(-0.4, 0.44, 0.2, 0.49, 0.01), "rgba(255,255,255,0.55)", 0); }); p.poly(q, null, 10); box(p, R(0.22, 0.27, 0.4, 0.42, 0.02), "#ffd24a", "#c87a1e", lt, 0.2, 7); };
/** the pig's square slate: one small slice for every order */
const drawSlate = (p: Pen, n: number, lt: number) => { p.poly(R(-0.5, -0.02, 0.5, 0.86, 0.04), "#7a3a1c", 10); box(p, R(-0.5, 0.02, 0.5, 0.92, 0.04), "#e8963a", "#a8542a", lt, 0.8, 10); p.poly(R(-0.4, 0.12, 0.4, 0.82, 0.02), "#24406a", 7); for (let i = 0; i < 4; i++) { const x = -0.19 + (i % 2) * 0.38, y = 0.63 - Math.floor(i / 2) * 0.32; if (i < n) { p.poly(R(x - 0.13, y - 0.12, x + 0.13, y + 0.12, 0.02), "#d8862c", 5); p.poly(R(x - 0.09, y - 0.08, x + 0.09, y + 0.08, 0.01), "#ffd870", 0); } else p.poly(R(x - 0.05, y - 0.02, x + 0.05, y + 0.02, 0.004), "#5a7aa8", 0); } };

export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = t * 30, B = camOf(id, F(t), cam), lt = lightOf(cam), q = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v) : v)), sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
  for (const b of wordsAt(f)) { const { p: P, s, rot, ...r } = b, h = b.k === "word" ? BH : b.k === "badge" ? 0.6 : 0.78, m = b.k === "word" ? 0.05 : 0.02; card(out, B, `brd|${q(r)}`, P, [-0.62, -0.05, 0.62, h + m + 0.06], rot, s, (p) => sqz(p, b.sq, () => drawBoard(p, r, lt)), 0.9); }
  for (const b of tilesAt(f)) card(out, B, `tile|${b.c}|${rk(b.sq, 50)}`, [b.p[0], b.p[1] + 0.5 * b.s * (1 + b.sq), b.p[2]], [-0.6, -0.6, 0.6, 0.6], b.rot, b.s, (p) => sqz(p, b.sq, () => drawTile(p, b.c, lt)), 0.6);
  const slice = (o: Tst) => card(out, B, `toast|${rk(o.lay, 40)}|${rk(o.sq, 60)}|${o.glow}`, [o.p[0], o.p[1], o.p[2] + (id === 7 || o.p[2] < -0.05 ? 0 : 0.035)], [-0.6, -0.62, 0.6, 0.62], o.rot, o.s, (p) => sqz(p, o.sq, () => drawToast(p, o.lay, o.glow, lt)), 0.62); toastsAt(f).forEach(slice);
  for (const o of plateAt(f)) card(out, B, "plate", o.p, [-0.6, -0.16, 0.6, 0.24], 0, o.s, (p) => drawPlate(p, lt), 0.62);
  const tr = toasterAt(f); if (tr) card(out, B, `toaster|${rk(tr.sq, 50)}`, tr.p, [-0.64, -0.06, 0.64, 0.86], 0, 0.36, (p) => sqz(p, tr.sq, () => drawToaster(p, lt)), 0.7); const sl = slateAt(f); if (sl) card(out, B, "slate|" + sl, [0.5, 0.8, 0.5], [-0.58, -0.08, 0.58, 1.0], 0.03, 0.2, (p) => drawSlate(p, sl, lt), 0.55);
  const w = workerAt(f); if (w) { const { p: P, s: S, hop, roll, ...r } = w, s: GS = { ...r, lt }; card(out, B, "worker|" + q(s), [P[0], P[1] + (hop + 0.45 * Math.abs(Math.sin(roll))) * S, P[2]], w.sq < -0.2 ? [-1.1, -0.06, 1.1, 1.0] : [-0.86, -0.08, 0.86, 1.6], roll, S, (p) => sqz(p, s.sq, () => drawWorker(p, s))); }
  const c = trolleyAt(f); if (c && c.s > 0.1) { const { p: P, s: S, rot, ...r } = c; card(out, B, "trolley|" + q({ ...r, wheel: rk(r.wheel % 6.2832, 20) }), P, [-0.52, -0.04, 0.52, 0.3], rot, S, (p) => drawTrolley(p, r, lt), 0.9); }
  void WHITE; return out;
};
