// OWNER: cast. Everything in his head and every small thing painted on its own card in the same line as BEAN: THE BRAIN (a violet square with a far too big flat cap), THE EYES (two squares with one big eye each), THE INNER EAR (a sleepy square clerk), HIS LITTLE TRAIN,
// the enamel board RULE, the great arrow, the plate YOU, the feather, the trophy, the ladybird, the departure board, the confetti.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, TR_PAL, Guy, Mini, brainAt, eyesAt, clerkAt, miniAt, ruleAt, arrowTurn, youAt, featherAt, trophyAt, boardAt, confettiFrom, at, hash2, CAB, ARROW, STAGE, SIDE, PLAT, RULEB, AW, POD, RW, clamp01 } from "./story";
import { P2, UM, rrect, thru, rgba, glow, WHITE, inkScaled, lightOf, camOf, F } from "./tr_kit";
import { CamB, ndc, visH } from "./tr_cam";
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
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, TR_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? TR_PAL.oMouth : col, 0);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017) * Math.sin(u * 6)]); } st(q); }
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else if (m === "bliss") st(thru([mx - M(0.075 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.075 * k), my - M(0.012)], 16));
  else st(thru([mx - M(0.1 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012)], 16));
};
const feet = (p: Pen, x: number, w: number, c: string, cd: string, lt: number) => { for (const sd of [-1, 1]) box(p, R(sd * x - w, 0, sd * x + w, 0.09, 0.025), c, cd, lt, 0.2); };


type GS = Omit<Guy, "p" | "s" | "hop" | "roll"> & { lt: number };
const flatEyes = (p: Pen, s: GS, xs: number[], y: number, r: number, lidC: string, browC: string, tx: number) => { const k = 1 + 0.2 * s.eyeK; for (const x0 of xs) { const x = M(tx + x0), yy = -M(y), sd = Math.sign(x0) || 1; eye(p, x, yy, M(r * k), M(r * k * 1.04), s.look, s.lid, lidC, 6, 0.6 * s.pupil, s.happy); if (s.happy < 0.5) { const by = yy - M(r * k + 0.03 + 0.016 * s.brow), t = M(0.026) * s.worry * sd; p.stroke([[x - M(r * 0.62), by - t], [x + M(r * 0.62), by + t]], 14, browC); } } };
/** a flat cap: a band, a short dark visor, a crown that is far too wide (w = half width of the head under it) */
const flatCap = (p: Pen, x: number, y: number, w: number, cw: number, h: number, c: [string, string], band: [string, string], lt: number, rot: number, badge = true) => { const g = p.g; g.save(); g.translate(M(x), -M(y)); g.rotate(rot); const T = Z([[-w * 1.02, 0.07], [-cw, 0.07 + h * 0.34], [-cw * 0.97, 0.07 + h], [cw * 0.97, 0.07 + h], [cw, 0.07 + h * 0.34], [w * 1.02, 0.07]]); p.shadedFill(T, c[0], c[1], lt, M(cw), 0.3); p.clip(T, () => p.poly(R(-cw * 1.1, 0.07 + h * 0.82, cw * 1.1, 0.07 + h * 1.1, 0.001), "rgba(255,240,190,0.45)", 0)); p.poly(T, null, I); box(p, R(-w * 1.05, -0.035, w * 1.05, 0.1, 0.025), band[0], band[1], lt, w); box(p, R(-w * 0.86, -0.085, w * 0.86, 0.0, 0.03), "#4a2a6e", "#22103c", lt, w); if (badge) { box(p, R(-0.085, 0.02, 0.085, 0.07 + h * 0.62, 0.02), "#fff0b0", "#f0a030", lt, 0.1, 5); p.poly(R(-0.036, 0.07, 0.036, 0.07 + h * 0.36, 0.01), "#8a5cf0", 0); } g.restore(); };
// ---------------------------------------------------------------- THE BRAIN (feet = 0, 0; 1.0 wide, the cap 1.6)
const VI: [string, string] = ["#a878ff", "#5a32c0"];
const drawBrain = (p: Pen, s: GS) => {
  const lt = s.lt, tx = 0.07 * s.turn; feet(p, 0.24, 0.15, "#4a2aa0", "#2a1468", lt);
  for (const sd of [-1, 1]) box(p, R(sd > 0 ? 0.44 : -0.59, 0.17, sd > 0 ? 0.59 : -0.44, 0.33, 0.045), "#c4a4ff", "#6a40d0", lt, 0.2);
  const Q = R(-0.5, 0.06, 0.5, 0.95, 0.15, 10); p.shadedFill(Q, VI[0], VI[1], lt, M(0.78), 0.34);
  p.clip(Q, () => { p.poly(R(-0.7, 0, 0.7, 0.29, 0.001), "#ff7a3a", I); p.poly(R(-0.7, 0.13, 0.7, 0.215, 0.001), "#ffe08a", 0);
    // the folds: three calm square steps on each side, a shade darker
    for (const sd of [-1, 1]) p.stroke(Z([[sd * 0.56, 0.74], [sd * 0.4, 0.74], [sd * 0.4, 0.64], [sd * 0.56, 0.64]].map(([a, b]) => [a + tx * 0.4, b] as [number, number])), 12, "#7a4ae0"); for (const sd of [-1, 1]) p.stroke(Z([[sd * 0.56, 0.42], [sd * 0.42, 0.42], [sd * 0.42, 0.34], [sd * 0.56, 0.34]]), 12, "#7a4ae0"); });
  rim(p, Q, lt, "rgba(240,226,255,0.8)"); p.poly(Q, null, I);
  for (const sd of [-1, 1]) p.ell(M(tx * 1.2 + sd * 0.31), -M(0.44), M(0.07), M(0.038), rgba("#ff5a9a", 0.6), 0);
  if (s.shades < 0.6) flatEyes(p, s, [-0.185, 0.185], 0.6, 0.132, "#8656ea", "#38186e", tx); mouthL(p, s.mouth, M(tx * 1.5), -M(0.385), 1.05, INK, 13);
  if (s.shades > 0.02) { const dy = 0.3 * (1 - s.shades); for (const sd of [-1, 1]) { const q = R(tx + sd * 0.21 - 0.17, 0.5 + dy, tx + sd * 0.21 + 0.17, 0.74 + dy, 0.03); p.poly(q, "#2a1250", I); p.clip(q, () => p.poly(Z([[tx + sd * 0.21 - 0.13, 0.76 + dy], [tx + sd * 0.21 - 0.02, 0.76 + dy], [tx + sd * 0.21 - 0.1, 0.48 + dy], [tx + sd * 0.21 - 0.2, 0.48 + dy]]), "rgba(255,170,90,0.75)", 0)); p.poly(q, null, I); } p.poly(R(tx - 0.06, 0.66 + dy, tx + 0.06, 0.72 + dy, 0.01), "#2a1250", 5); }
  flatCap(p, tx * 0.5, 0.885 - 0.27 * s.cap, 0.5, 0.86, 0.33, ["#ffae34", "#d05a1e"], ["#e8482e", "#94202e"], lt, s.capR);
};
// ---------------------------------------------------------------- THE EYES (feet = 0, 0; 1.3 wide)
const drawEyes = (p: Pen, s: GS) => {
  const lt = s.lt, CC: [string, string, string][] = [["#4fe0d4", "#127a92", "#0a4a68"], ["#ffd850", "#e08a24", "#8a4212"]]; box(p, R(-0.14, 0.4, 0.14, 0.56, 0.02), "#c4a4ff", "#5a32c0", lt, 0.2);
  for (const i of [0, 1]) { const x = i ? 0.345 : -0.345, C = CC[i], g = p.g; for (const sd of [-1, 1]) box(p, R(x + sd * 0.15 - 0.1, 0, x + sd * 0.15 + 0.1, 0.08, 0.025), C[2], "#2a1452", lt, 0.2);
    const Q = R(x - 0.305, 0.05, x + 0.305, 0.84, 0.1, 10); p.shadedFill(Q, C[0], C[1], lt, M(0.5), 0.34); p.clip(Q, () => { p.poly(R(x - 0.5, 0, x + 0.5, 0.17, 0.001), "#e8482e", I); }); rim(p, Q, lt, "rgba(255,255,236,0.75)"); p.poly(Q, null, I);
    const one: GS = { ...s, brow: s.brow }; const k = 1 + 0.13 * s.eyeK; eye(p, M(x), -M(0.55), M(0.205 * k), M(0.205 * k), one.look, one.lid, C[1], 7, 0.54 * s.pupil, s.happy); mouthL(p, s.mouth, M(x), -M(0.255), 0.72, INK, 12);
    void g; flatCap(p, x, 0.85 - 0.12 * s.cap * (i ? 1 : 0.8), 0.28, 0.41, 0.17, ["#ff6a4a", "#b02838"], ["#fff0b0", "#f0a84a"], lt, s.capR + (i ? 1 : -1) * 0.06 * s.cap, false); }
};
// ---------------------------------------------------------------- THE INNER EAR (feet = 0, 0; 0.9 wide)
const drawClerk = (p: Pen, s: GS) => {
  const lt = s.lt, tx = 0.06 * s.turn; feet(p, 0.22, 0.13, "#3a4aa8", "#1e2268", lt); for (const sd of [-1, 1]) box(p, R(sd > 0 ? 0.4 : -0.53, 0.14, sd > 0 ? 0.53 : -0.4, 0.29, 0.04), "#c8f8e0", "#3aa08e", lt, 0.2);
  const Q = R(-0.45, 0.06, 0.45, 0.93, 0.14, 10); p.shadedFill(Q, "#b4f5da", "#3f9f96", lt, M(0.68), 0.34); p.clip(Q, () => { p.poly(R(-0.6, 0, 0.6, 0.3, 0.001), "#ff8a5a", I); p.poly(R(-0.6, 0.12, 0.6, 0.2, 0.001), "#fff0d2", 0); }); rim(p, Q, lt, "rgba(246,255,240,0.8)"); p.poly(Q, null, I);
  for (const sd of [-1, 1]) p.ell(M(tx * 1.2 + sd * 0.29), -M(0.435), M(0.06), M(0.034), rgba("#ff6a7a", 0.55), 0);
  flatEyes(p, s, [-0.17, 0.17], 0.585, 0.12, "#6cc4ac", "#1e5a68", tx); mouthL(p, s.mouth, M(tx * 1.5), -M(0.39), 0.9, INK, 12);
  // the eyeshade of a clerk: a flat green slab on a broad band
  { const g = p.g, dy = 0.86 - 0.12 * s.cap; g.save(); g.translate(0, -M(dy)); box(p, R(-0.49, -0.02, 0.49, 0.13, 0.03), "#ffce4a", "#d8842a", lt, 0.6); box(p, R(-0.42, -0.1, 0.42, 0.02, 0.03), "#3a8a5a", "#1a4a48", lt, 0.6); g.restore(); }
};
// ---------------------------------------------------------------- HIS LITTLE TRAIN (the rails = 0; 2.4 long)
const caseBox = (p: Pen, x0: number, y0: number, x1: number, y1: number, lt: number) => { const q = R(x0, y0, x1, y1, 0.03); box(p, q, "#ff8a5a", "#b83a4a", lt, 0.3); p.clip(q, () => { p.poly(R(x0 - 0.1, (y0 + y1) / 2 - 0.035, x1 + 0.1, (y0 + y1) / 2 + 0.035, 0.001), "#ffe0a0", 4); }); p.poly(q, null, I); };
const drawMini = (p: Pen, m: Omit<Mini, "p" | "s" | "rot">, lt: number) => {
  const g = p.g, wh = (x: number) => { p.dot(M(x), -M(0.1), M(0.1), INK); p.dot(M(x), -M(0.1), M(0.07), "#ffc23a"); p.poly(R(x - 0.03, 0.07, x + 0.03, 0.13, 0.005), "#c4502a", 0); };
  // the wagon with his suitcase and a folded towel
  p.poly(R(-0.8, 0.2, -0.5, 0.26, 0.005), "#3a1a6e", 5); caseBox(p, -1.24, 0.26, -0.8, 0.62, lt); const tw = R(-1.2, 0.62, -0.84, 0.71, 0.01); p.poly(tw, "#fff0d2", I); p.clip(tw, () => { for (const x of [-1.1, -0.96]) p.poly(R(x, 0.6, x + 0.06, 0.75, 0.001), "#17b8b4", 0); }); p.poly(tw, null, I); box(p, R(-1.32, 0.14, -0.72, 0.27, 0.025), "#ffb83a", "#d0641e", lt, 0.4); for (const x of [-1.18, -0.86]) wh(x);
  // the driver
  box(p, R(-0.6, 0.2, -0.44, 0.78, 0.03), VI[0], VI[1], lt, 0.3); g.save(); g.translate(M(0.02), -M(0.2)); g.scale(0.8, 0.8); drawBrain(p, { lt, sq: 0, turn: 0.35, look: m.look, lid: 0, brow: 1, worry: 0, mouth: m.mouth, happy: m.happy, eyeK: 0.3, pupil: 1.05, cap: 0, capR: m.capR, shades: 0 }); g.restore();
  // the engine: a low open tub, a square bonnet
  const H = R(0.46, 0.2, 1.04, 0.68, 0.05); box(p, H, "#8a5cf0", "#4420a0", lt, 0.5); p.clip(H, () => { p.poly(R(0.4, 0.58, 1.2, 0.7, 0.001), "#c4a4ff", 0); }); p.poly(H, null, I); const B0 = R(-0.6, 0.15, 1.06, 0.45, 0.04); box(p, B0, "#9a6cf6", "#4c28b0", lt, 0.8); p.clip(B0, () => p.poly(R(-0.8, 0.24, 1.2, 0.33, 0.001), "#ffc23a", 5)); p.poly(B0, null, I); box(p, R(0.9, 0.46, 1.1, 0.62, 0.03), "#fff6b8", "#ffb83a", lt, 0.2); for (const x of [-0.36, 0.2, 0.76]) wh(x);
};
// ---------------------------------------------------------------- THE BOARDS
const plateQ = (p: Pen, w: number, h: number, c: [string, string], ed: string, lt: number, ink = 9) => { p.poly(R(-w, -h - 0.035, w, h - 0.03, 0.05), INK, ink); p.poly(R(-w, -h - 0.03, w, h - 0.03, 0.05), ed, 0); const q = R(-w, -h, w, h, 0.05); p.gradFill(q, c[0], c[1], lt, 0.5); p.poly(q, null, ink); };
const drawRule = (p: Pen, lt: number) => { for (const sd of [-1, 1]) p.poly(R(sd * 0.46 - 0.06, 0.2, sd * 0.46 + 0.06, 2.4, 0.001), "#5a32c0", 7); plateQ(p, RULEB.w, RULEB.h, ["#fff6dc", "#ffdca4"], "#c4502a", lt); p.poly(R(-RULEB.w + 0.055, -RULEB.h + 0.055, RULEB.w - 0.055, RULEB.h - 0.055, 0.025), "#e8482e", 0); p.poly(R(-RULEB.w + 0.085, -RULEB.h + 0.085, RULEB.w - 0.085, RULEB.h - 0.085, 0.015), "#fff0cc", 0); txt(p, "RULE", 0, 0.0, 0.42, "#d4283e", 1.18); };
const drawYou = (p: Pen, lt: number) => { plateQ(p, 0.42, 0.15, ["#ffe26a", "#ffb02e"], "#c4502a", lt, 8); txt(p, "YOU!", 0, 0.0, 0.24, INK, 0.76); };
const drawArrow = (p: Pen, lt: number) => { const s: [number, number][] = [[0, 0.44], [0.46, 0.04], [0.23, 0.04], [0.23, -0.36], [-0.23, -0.36], [-0.23, 0.04], [-0.46, 0.04]], q = Z(s); p.poly(Z(s.map(([x, y]) => [x * 1.05, y - 0.03])), "#94202e", 9); p.shadedFill(q, "#ff7a3a", "#d83428", lt, M(0.5), 0.3); p.clip(q, () => { p.poly(Z(s.map(([x, y]) => [x * 0.72, y * 0.72 + 0.01])), "#ffd23a", 0); }); p.poly(q, null, 9); };
const drawFeather = (p: Pen) => { const top = thru([-M(0.27), -M(0.015)], [-M(0.02), -M(0.13)], [M(0.25), -M(0.05)], 14), bot = thru([M(0.25), -M(0.0)], [M(0.0), M(0.05)], [-M(0.27), M(0.02)], 14), q = [...top, ...bot]; p.gradFill(q, "#ffd0e4", "#ff7ab0", -2.3, 0.4); p.poly(q, null, 5); p.stroke(thru([-M(0.3), M(0.03)], [-M(0.02), -M(0.03)], [M(0.2), -M(0.03)], 12), 5, "#b03a78"); for (const x of [-0.12, 0.0, 0.11]) p.stroke([[M(x), -M(0.035)], [M(x + 0.04), -M(0.08)]], 4, "#d85a94"); };
const drawTrophy = (p: Pen, lt: number) => { const G: [string, string] = ["#ffe26a", "#e08a1e"]; for (const sd of [-1, 1]) { const q = R(sd > 0 ? 0.25 : -0.42, 0.33, sd > 0 ? 0.42 : -0.25, 0.58, 0.02); box(p, q, G[0], G[1], lt, 0.3); p.poly(R(sd > 0 ? 0.29 : -0.36, 0.39, sd > 0 ? 0.36 : -0.29, 0.52, 0.01), "#8a4212", 4); } box(p, R(-0.13, 0.1, 0.13, 0.26, 0.01), G[0], G[1], lt, 0.3); box(p, R(-0.28, 0, 0.28, 0.13, 0.02), "#7a4ad0", "#3a1a78", lt, 0.4); const C = R(-0.3, 0.23, 0.3, 0.68, 0.05); p.shadedFill(C, G[0], G[1], lt, M(0.42), 0.34); p.clip(C, () => { p.poly(R(-0.4, 0.61, 0.4, 0.72, 0.001), "#fff6c0", 5); p.poly(R(-0.24, 0.3, -0.16, 0.56, 0.01), "rgba(255,255,230,0.75)", 0); }); p.poly(C, null, I);
  const s: P2[] = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, r = i % 2 ? 0.1 : 0.12; s.push([M(0.03) + M(r) * Math.cos(a + Math.PI / 4) * 0.9, -M(0.43) + M(r) * Math.sin(a + Math.PI / 4) * 0.9]); } p.poly(s, "#ff6a3a", 5); };
/** the ladybird: a low broad beetle with square spots, on her way home */
const drawBug = (p: Pen, st: number) => { for (let i = 0; i < 3; i++) { const x = -0.05 + i * 0.05 + 0.008 * Math.sin(st + i * 2.1); p.stroke([[M(x), -M(0.02)], [M(x - 0.006), 0]], 7); } p.poly(rrect(-M(0.125), -M(0.075), -M(0.06), -M(0.008), M(0.02), 8), "#3a2050", 5); const q: P2[] = [...thru([-M(0.09), -M(0.014)], [-M(0.045), -M(0.098)], [M(0.02), -M(0.104)], 10), ...thru([M(0.02), -M(0.104)], [M(0.1), -M(0.096)], [M(0.115), -M(0.014)], 10).slice(1)]; p.shadedFill(q, "#ff4a34", "#a81c34", -2.3, M(0.1), 0.3); p.clip(q, () => { for (const [x, y] of [[-0.03, 0.066], [0.035, 0.082], [0.07, 0.04], [0.01, 0.03]]) p.poly(R(x - 0.014, y - 0.012, x + 0.014, y + 0.012, 0.006), "#2a1430", 0); }); p.poly(q, null, 5); p.dot(-M(0.103), -M(0.05), M(0.015), WHITE); p.dot(-M(0.108), -M(0.05), M(0.0075), INK); };
/** the departure board: three square flaps, no letters at all: which train > where to */
const tile = (p: Pen, x: number, k: number, after: boolean) => {
  const w = 0.145, h = 0.15; p.poly(R(x - w, -h, x + w, h, 0.02), after ? (k === 2 ? "#ffd86a" : "#fff0cc") : "#fff0cc", 5);
  p.clip(R(x - w, -h, x + w, h, 0.02), () => {
    if (k === 0) { const c = after ? "#8a5cf0" : "#e0382e"; p.poly(R(x - 0.11, -0.05, x + 0.11, 0.08, 0.02), c, 4); p.poly(R(x - 0.085, 0.01, x - 0.01, 0.055, 0.004), "#ffe9a8", 0); p.poly(R(x + 0.015, 0.01, x + 0.085, 0.055, 0.004), "#ffe9a8", 0); for (const e of [-0.06, 0.06]) p.dot(M(x + e), M(0.06), M(0.024), INK); }
    if (k === 1) { if (after) p.poly(Z([[x + 0.11, 0], [x + 0.01, 0.1], [x + 0.01, 0.042], [x - 0.11, 0.042], [x - 0.11, -0.042], [x + 0.01, -0.042], [x + 0.01, -0.1]]), "#e8482e", 4); else for (const y of [0.04, -0.04]) p.poly(R(x - 0.09, y - 0.02, x + 0.09, y + 0.02, 0.004), "#a89ac0", 0); }
    if (k === 2) { if (after) { p.dot(M(x), -M(0.02), M(0.078), "#ff7a3a"); p.poly(R(x - 0.2, -0.2, x + 0.2, -0.02, 0.001), "#17a8b4", 4); p.poly(R(x - 0.09, -0.075, x + 0.05, -0.055, 0.002), "#a8f0ec", 0); p.poly(R(x - 0.03, -0.115, x + 0.1, -0.095, 0.002), "#a8f0ec", 0); } else for (const y of [0.04, -0.04]) p.poly(R(x - 0.09, y - 0.02, x + 0.09, y + 0.02, 0.004), "#a89ac0", 0); }
  }); p.poly(R(x - w, -h, x + w, h, 0.02), null, 5);
};
const drawDep = (p: Pen, u: number[]) => { for (const sd of [-1, 1]) p.poly(R(sd * 0.36 - 0.035, 0.18, sd * 0.36 + 0.035, 1.3, 0.001), "#2a9aa0", 5); plateQ(p, 0.53, 0.205, ["#4a2a7e", "#2a1452"], "#1c0e38", -2.3, 7); u.forEach((v, k) => { const x = -0.335 + k * 0.335, c = Math.abs(Math.cos(v * Math.PI)); p.g.save(); p.g.scale(1, Math.max(0.06, c)); tile(p, x, k, v > 0.5); p.g.restore(); }); };

export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = t * 30, B = camOf(id, F(t), cam), lt = lightOf(cam), q = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v) : v)), sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
  const guy = (key: string, o: Guy | null, bb: [number, number, number, number], hw: number, draw: (p: Pen, s: GS) => void) => { if (!o) return; const { p: P, s: S, hop, roll, ...r } = o, s: GS = { ...r, lt }; card(out, B, key + "|" + q(s), [P[0], P[1] + (hop + hw * Math.abs(Math.sin(roll))) * S, P[2]], bb, roll, S, (p) => sqz(p, s.sq, () => draw(p, s))); };
  const ru = ruleAt(f); if (ru) card(out, B, "rule", [CAB[0], RULEB.y + ru.dy, RULEB.z], [-0.85, -0.45, 0.85, 1.6], ru.rot, 1, (p) => drawRule(p, lt));
  guy("brain", brainAt(f), [-1.0, -0.06, 1.0, 1.62], 0.45, drawBrain); guy("eyes", eyesAt(f), [-0.86, -0.06, 0.86, 1.36], 0.6, drawEyes); guy("clerk", clerkAt(f), [-0.66, -0.06, 0.66, 1.2], 0.4, drawClerk);
  const m = miniAt(f); if (m) { const { p: P, s: S, rot, ...r } = m; card(out, B, "mini|" + q({ ...r, wheel: 0 }), P, [-1.42, -0.05, 1.2, 1.5], rot, S, (p) => sqz(p, m.sq, () => drawMini(p, r, lt))); }
  if (id === 7) { card(out, B, "arrow", at(ARROW, 0, AW.pivot, 0.32), [-0.56, -0.46, 0.56, 0.52], -arrowTurn(f), 0.86, (p) => drawArrow(p, lt)); const y = youAt(f); if (y > 0.03) card(out, B, "you", at(ARROW, 0, AW.py0 - 0.03, 0.3), [-0.5, -0.24, 0.5, 0.22], 0, y, (p) => drawYou(p, lt)); }
  const fe = featherAt(f); if (fe) card(out, B, "feather|" + q(fe.sq), fe.p, [-0.36, -0.1, 0.32, 0.16], fe.rot, 1.05, (p) => sqz(p, fe.sq, () => drawFeather(p)));
  const tr = trophyAt(f); if (tr) card(out, B, "trophy|" + q(tr.sq), at(STAGE, 0.88, POD.y + 0.1 + tr.dy, 0.06), [-0.5, -0.04, 0.5, 0.78], 0, 0.72, (p) => sqz(p, tr.sq, () => drawTrophy(p, lt)));
  if (id === 3) { const st = Math.floor(f / 2) * 1.7; card(out, B, "bug|" + q(st % 6.283), at(SIDE, 1.62 - 0.036 * (f - 82), RW.ledge + 0.004 * Math.abs(Math.sin(f * 0.8)), 0.1), [-0.17, -0.02, 0.17, 0.13], 0, 1.35, (p) => drawBug(p, st)); }
  if (id === 15) { const u = boardAt(f); card(out, B, "dep|" + q(u), at(PLAT, 0.4, 2.2, 0.1), [-0.6, -0.3, 0.6, 1.2], 0, 0.86, (p) => drawDep(p, u)); }
  if (id === 10 && f >= confettiFrom) { const C = ["#ff5a4a", "#ffd23a", "#17b8b4", "#a878ff", "#fff0d2"], g = f - confettiFrom; for (let i = 0; i < 30; i++) { const h = (k: number) => hash2(i * 3 + 7, k), x = -1.05 + 2.1 * h(1), v = 0.035 + 0.02 * h(2), y = 3.25 + 1.3 * h(3) - v * g * (1 + 0.0) + 0; if (y < 0.4 || (y > 2.45 && x < 0.1)) continue; const dx = 0.07 * Math.sin(g * 0.16 + i), P = at(STAGE, x + dx, y, h(4) > 0.6 ? 0.35 : -0.42), w = 0.06 + 0.03 * h(5), sq = 0.45 + 0.55 * Math.abs(Math.cos(g * 0.12 + i)); card(out, B, `conf|${i % 5}|${rk(sq, 8)}|${rk(w, 60)}`, P, [-0.08, -0.08, 0.08, 0.08], 0.5 * Math.sin(i + g * 0.05), 1, (p) => p.poly(R(-w, -w * rk(sq, 8) * 0.7, w, w * rk(sq, 8) * 0.7, 0.006), C[i % 5], 4)); } }
  void clamp01; void glow; void WHITE; return out;
};
