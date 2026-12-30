// OWNER: cast. Everything painted on its own card in the same line as BEAN: THE CAKE (broad, low, two square layers, a sleepy face; two halves when it splits), the guests, the framed pairs, the months of doors, the big doors, the boards, the meter, the beam, the school window.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, PL, BD_PAL, Cake, Guest, Frame, Door, Month, Label, Folk, cakeAt, crowdAt, framesAt, doorsAt, monthsAt, labelsAt, meterAt, beamAt, guestPose, WIN13, HEAD_Y, at } from "./story";
import { P2, UM, rrect, thru, rgba, WHITE, inkScaled, lightOf, camOf, F } from "./bd_kit";
import { CamB, ndc, visH } from "./bd_cam";
import { mixH, litAt, h1 } from "./bd_paint";
import { still } from "./bd_act";
import { FLAT, sitState, drawFigure, drawSitBody, drawSitHands } from "./bd_body";
import { drawHead } from "./bd_head";
import { SPEC } from "./bd_folk";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241736";
/** a point of the subject plane pushed back to depth z along the lens ray: [where, how much bigger things have to be there] */
const far = (B: CamB, P: V3, z: number): [V3, number] => { const r = (B.C[2] - z) / (B.C[2] - P[2]); return [[B.C[0] + (P[0] - B.C[0]) * r, B.C[1] + (P[1] - B.C[1]) * r, B.C[2] + (P[2] - B.C[2]) * r], r]; };
/** the clean card of one thing: bb = [x0, y0, x1, y1] (units from the anchor, y up); S = metres per unit; yaw0 = fixed (a door in its wall) */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, S: number, draw: (p: Pen) => void, inkK = 1, yaw0?: number, dim = 0) => {
  const [, , d] = ndc(B, A); if (d < 0.2) return; const w = (bb[2] - bb[0]) * S, h = (bb[3] - bb[1]) * S, ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = (kk * S) / UM, ink = Math.round(inkK * Math.max(0.24, Math.min(2.2, Math.pow(2.2 / ((ppm * S) / UM), 0.6))) * 20) / 20;
  const cx = ((bb[0] + bb[2]) / 2) * S, cy = ((bb[1] + bb[3]) / 2) * S, yaw = yaw0 ?? Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${rk(bb[0], 500)},${rk(bb[1], 500)}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, yaw, roll, p: new THREE.Vector3(A[0] + Math.cos(yaw) * lx, A[1] + ly, A[2] - Math.sin(yaw) * lx), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate((-cx / S) * UM, (cy / S) * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); if (dim > 0.01) { g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = rgba("#1c2478", dim); g.fillRect(-9, -9, 9999, 9999); g.restore(); } } });
};
const R = (x0: number, y0: number, x1: number, y1: number, r: number, n = 8): P2[] => rrect(M(x0), -M(y1), M(x1), -M(y0), M(r), n);   // (y up)
const Z = (q: [number, number][]): P2[] => q.map(([x, y]) => [M(x), -M(y)]);
const FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
/** fat display letters: size = metres of the font, centred on (x, y up), at most maxW wide */
const txt = (p: Pen, s: string, x: number, y: number, size: number, fill: string, maxW: number) => { const g = p.g; g.save(); g.font = `900 ${M(size)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = fill; g.fillText(s, M(x), -M(y) + M(size) * 0.364, M(maxW)); g.restore(); };
/** a big eye: round-square white, a big pupil with two lights, a lid of its own colour; happy = a calm closed arc */
const eye = (p: Pen, x: number, y: number, rx: number, ry: number, look: [number, number], lid: number, lidC: string, ink: number, pk: number, happy: number, line = INK) => {
  if (lid > 0.88 || happy > 0.5) { const s = happy > 0.5 ? -1 : 1; p.stroke(thru([x - rx * 0.95, y + ry * 0.12], [x, y + s * ry * 0.5 + ry * 0.12], [x + rx * 0.95, y + ry * 0.12], 14), ink * 2, line); return; }
  const E = rrect(x - rx, y - ry, x + rx, y + ry, Math.min(rx, ry) * 0.8, 10); p.poly(E, WHITE, ink);
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, BD_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "frown") { st(thru([mx - M(0.085 * k), my + M(0.018)], [mx, my - M(0.02 * k)], [mx + M(0.085 * k), my + M(0.018)], 16)); return; }
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? BD_PAL.oMouth : col, 0);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017) * Math.sin(u * 6)]); } st(q); }
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else if (m === "bliss") st(thru([mx - M(0.075 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.075 * k), my - M(0.012)], 16));
  else st(thru([mx - M(0.1 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012)], 16));
};
const mouthR = (p: Pen, m: string, x: number, y: number, k: number, lw: number) => { if (m === "o") p.poly(rrect(x - M(0.04 * k), y - M(0.028 * k), x + M(0.04 * k), y + M(0.036 * k), M(0.022 * k), 8), BD_PAL.oMouth, 0); else mouthL(p, m, x, y, k, INK, lw); };
/** a flat bar with a light strip under its top edge */
const bar = (p: Pen, x0: number, y0: number, x1: number, y1: number, a: string, b: string, lt: number, r = 0.03, ink = 6) => { const Q = R(x0, y0, x1, y1, r); p.gradFill(Q, a, b, lt, 0.45); p.clip(Q, () => p.poly(R(x0, y1 - (y1 - y0) * 0.26, x1, y1 - (y1 - y0) * 0.1, 0.001), rgba("#ffffff", 0.32), 0)); if (ink) p.poly(Q, null, ink); return Q; };
type C2 = [string, string];
const TUR: C2 = ["#2cc0bc", "#0f7088"], SUN: C2 = ["#ffd45a", "#dc8428"], RAS: C2 = ["#e8447a", "#8c1c58"], COB: C2 = ["#3c68e8", "#20389c"], MIN: C2 = ["#7ce0bc", "#2c9c84"], LIL: C2 = ["#b896f0", "#6c4cb4"], TOM: C2 = ["#ff6a50", "#b82e48"], CRM: C2 = ["#fff0d0", "#f0c090"], CHO: C2 = ["#7a4438", "#43202c"], AUB: C2 = ["#7a3a90", "#441c60"], PEA: C2 = ["#ffb48c", "#e07868"];
// ---------------------------------------------------------------- THE CAKE (its foot = 0, 0; 1 broad): mint below, raspberry on top, flat square chocolate tiles and square berries in even rows
export const CAKE_H = 0.68;
const cakeBody = (p: Pen, c: Cake, lt: number) => {
  const bot = R(-0.5, 0, 0.5, 0.37, 0.035), top = R(-0.395, 0.37, 0.395, 0.61, 0.03);
  p.gradFill(bot, "#8cecc8", "#34a88e", lt, 0.5); p.clip(bot, () => { p.poly(R(-0.6, -0.01, 0.6, 0.055, 0.001), CHO[0], 5); p.poly(R(-0.6, 0.0, 0.6, 0.015, 0.001), CHO[1], 0); }); p.poly(bot, null, I);
  p.gradFill(top, "#ff6a94", "#b8285c", lt, 0.5); p.clip(top, () => { p.poly(R(-0.5, 0.45, 0.5, 0.495, 0.001), "#ffd45a", 4.5); for (let i = -4; i < 4; i++) p.poly(R(i * 0.1 + 0.025, 0.385, i * 0.1 + 0.075, 0.432, 0.006), "#ffb0c8", 3); }); p.poly(top, null, I);
  // a flat square border along the upper edge of the lower layer
  for (let i = 0; i < 10; i++) { const x = -0.5 + i * 0.1; p.poly(R(x + 0.004, 0.315, x + 0.096, i % 2 ? 0.4 : 0.375, 0.012), i % 2 ? "#fff0c4" : "#ffd45a", 4.5); }
  // tiles and berries on the top, all of one height
  for (let i = 0; i < 6; i++) { const x = -0.33 + i * 0.132, Qt = R(x - 0.05, 0.6, x + 0.05, i % 2 ? 0.675 : 0.665, 0.012); p.gradFill(Qt, i % 2 ? "#ff5a50" : CHO[0], i % 2 ? "#b0203c" : CHO[1], lt, 0.5); p.poly(Qt, null, 5); p.poly(R(x - 0.03, 0.648, x + 0.01, 0.658, 0.002), rgba(WHITE, 0.55), 0); }
};
const cakeFace = (p: Pen, c: Cake, x: number, k: number) => { const y = 0.215; for (const sd of [-1, 1]) { p.poly(R(x + sd * 0.27 * k - 0.045 * k, y - 0.09 * k, x + sd * 0.27 * k + 0.045 * k, y - 0.045 * k, 0.012), rgba("#ff5a7a", 0.55 * Math.min(1.4, c.blush)), 0); eye(p, M(x + sd * 0.135 * k), -M(y + 0.015), M(0.075 * k), M(0.082 * k), c.look, c.lid, "#58c4a4", 5.5, 0.62, c.happy); if (c.happy < 0.5) { const by = y + 0.1 * k + 0.012 * c.brow * k, tl = c.brow < 0 ? -0.02 : 0.016 * Math.min(1, c.brow); p.stroke([[M(x + sd * 0.085 * k), -M(by + tl * k)], [M(x + sd * 0.19 * k), -M(by - tl * k)]], 9, "#1c6a60"); } } mouthR(p, c.mouth, M(x), -M(y - 0.085 * k), 0.85 * k, 9); };
const drawCake = (p: Pen, c: Cake, lt: number) => {
  const tw = 0.6 + c.split, dx = c.trayDx / c.s, TR = R(dx - tw, 0, dx + tw, 0.05, 0.012); p.gradFill(TR, "#fff0b8", "#e09a3a", lt, 0.4); p.poly(TR, null, I); p.poly(R(dx - tw + 0.04, 0.032, dx + tw - 0.04, 0.04, 0.002), rgba(WHITE, 0.7), 0);
  const g = p.g; g.save(); g.translate(0, -M(0.05)); g.transform(1, 0, -Math.tan(c.roll) , 1, 0, 0);
  sqz(p, c.sq, () => {
    if (c.split < 0.012) { cakeBody(p, c, lt); cakeFace(p, c, 0, 1); return; }
    for (const sd of [-1, 1]) { g.save(); g.translate(M(sd * c.split), 0); p.clip(sd < 0 ? R(-0.6, -0.05, 0, 0.8, 0.001) : R(0, -0.05, 0.6, 0.8, 0.001), () => cakeBody(p, c, lt)); p.stroke([[0, -M(0.006)], [0, -M(0.605)]], I * 1.1); cakeFace(p, { ...c, look: [c.look[0] || -sd * 0.7, c.look[1]] }, sd * 0.25, 0.72); g.restore(); }
  });
  g.restore();
};
// ---------------------------------------------------------------- THE GUESTS (the middle of the head = 0, 0; metres of BEAN's own size)
const drawGuest = (p: Pen, q: Guest, lt: number, full: boolean) => { const g = p.g, o = still(guestPose(q)), s = sitState(q.kind as never, 1, 0, o, FLAT, lt, "#ffc45a"); g.save(); g.translate(-300, -(975 - HEAD_Y * UM)); if (full) drawFigure(p, s); else { drawSitBody(p, s); drawSitHands(p, s); } g.restore(); };
/** a framed pair: 1 broad, .9 high */
const FC: C2[] = [TUR, SUN, RAS, COB, MIN, TOM];
const drawFrame = (p: Pen, q: Frame, lt: number, lk: number) => {
  const O = R(-0.5, -0.45, 0.5, 0.45, 0.03), N = R(-0.435, -0.385, 0.435, 0.385, 0.012), c = FC[q.c % 6]; p.poly(R(-0.47, -0.49, 0.53, 0.41, 0.03), rgba("#2a1048", 0.35), 0); p.gradFill(O, "#ffe07a", "#d07a24", lt, 0.5); p.poly(O, null, 8); p.gradFill(N, c[0], c[1], lt, 0.5); p.poly(N, null, 6);
  p.clip(N, () => { p.poly(Z([[-0.3, -0.5], [0.0, -0.5], [0.45, 0.5], [0.15, 0.5]]), rgba("#fff0b0", 0.22), 0); ([[q.a, -1], [q.b, 1]] as [Folk, number][]).forEach(([w, sd]) => { const S = SPEC[w], o = still(guestPose({ key: "", kind: w, p: [0, 0, 0], z: 0, s: 1, turn: -sd * 0.4 * lk, pitch: 0, look: [-sd * 0.9 * lk, 0], lid: 0.05, mouth: lk > 0.5 ? "grin" : "o", happy: 0, brow: 8, eyeK: 0.5, sq: 0, tilt: -sd * 0.05, hatY: 0 })), s = sitState(w as never, 1, 0, o, FLAT, lt, "#ffc45a"), x = sd * 0.225; const Bd = R(x - 0.2, -0.6, x + 0.2, -0.2, 0.05); p.gradFill(Bd, S.cos.top, S.cos.dk, lt, 0.4); p.clip(Bd, () => p.poly(R(x - 0.3, -0.34, x + 0.3, -0.28, 0.001), S.cos.col, 4)); p.poly(Bd, null, 5); drawHead(p, s.h, [M(x), M(0.045)], w === "lady" ? 0.72 : 0.78); }); }); p.poly(N, null, 6);
};
// ---------------------------------------------------------------- A MONTH: a broad house of as many doors as it has days
const MC: C2[] = [COB, LIL, MIN, SUN, TUR, TOM, RAS, ["#ff9a4a", "#c8502c"], AUB, PEA, TUR, RAS], DC: C2[] = [CRM, SUN, TOM, RAS, CRM, SUN, CRM, TUR, SUN, COB, TOM, SUN];
const drawMonth = (p: Pen, m: Month, lt: number) => { const [a, b] = MC[m.c], [d, e] = DC[m.c], Q = R(-0.455, 0, 0.455, 0.64, 0.012); p.gradFill(Q, a, b, lt, 0.5); p.poly(Q, null, 7); p.clip(Q, () => p.poly(Z([[-0.2, -0.1], [0.05, -0.1], [0.4, 0.7], [0.15, 0.7]]), rgba("#fff0b0", 0.2), 0)); bar(p, -0.475, 0.585, 0.475, 0.665, mixH(a, "#ffffff", 0.35), a, lt, 0.01, 6); for (let i = 0; i < m.n; i++) { const c = i % 7, r = Math.floor(i / 7), x = -0.375 + c * 0.125, y = 0.525 - r * 0.112, D = R(x - 0.049, y - 0.045, x + 0.049, y + 0.045, 0.006); p.gradFill(D, d, e, lt, 0.4); p.poly(D, null, 3.6); p.poly(R(x - 0.026, y + 0.004, x + 0.026, y + 0.028, 0.002), b, 0); p.poly(R(x + 0.02, y - 0.022, x + 0.034, y - 0.008, 0.002), "#2a1448", 0); } };
const drawDoor = (p: Pen, d: Door, lt: number) => { const [a, b] = [TUR, COB, LIL, MIN, AUB, TUR][d.c], g = p.g, k = 1 - d.open; g.save(); g.translate(-M(d.w / 2), 0); g.scale(Math.max(0.03, k), 1); g.translate(M(d.w / 2), 0); const Q = R(-d.w / 2, 0, d.w / 2, d.h, 0.004); p.gradFill(Q, a, b, lt, 0.5); p.poly(Q, null, 7); for (const [x, y] of [[-0.16, 0.15], [0.16, 0.15], [-0.16, 0.4], [0.16, 0.4]]) { const N = R(x - 0.12, y - 0.09, x + 0.12, y + 0.09, 0.01); p.gradFill(N, mixH(a, b, 0.35), mixH(a, "#ffffff", 0.12), lt, 0.5); p.poly(N, null, 5); } const H = R(0.265, 0.25, 0.315, 0.3, 0.008); p.poly(H, SUN[0], 5); if (d.open > 0.02) p.poly(Q, rgba("#1a1048", 0.35 * d.open), 0); g.restore(); };
// ---------------------------------------------------------------- BOARDS: flat, square, a double frame
const drawLabel = (p: Pen, l: Label, lt: number) => { if (l.stand) { p.poly(R(-l.hw * 0.7, -l.hh - 0.012, l.hw * 0.7, -l.hh + 0.03, 0.004), "#5a1c3c", 5); } p.poly(R(-l.hw, -l.hh - (l.stand ? 0.006 : 0.024), l.hw, l.hh - 0.02, 0.025), "#3a1450", 7); const q = R(-l.hw, -l.hh, l.hw, l.hh, 0.025); p.gradFill(q, l.bg[0], l.bg[1], lt, 0.5); p.poly(q, null, 7); const b = Math.min(0.02, l.hh * 0.14), f = R(-l.hw + b, -l.hh + b, l.hw - b, l.hh - b, 0.012); p.stroke([...f, f[0]], 5, "#ffd45a"); const n = l.lines.length; l.lines.forEach(([s, z], i) => txt(p, s, 0, n === 1 ? 0 : (0.5 - i) * l.hh * 0.82, z, l.c, (l.hw - b * 2.6) * 2)); };
const drawMeter = (p: Pen, w: number, h: number, fill: number, lt: number) => { const O = R(-w / 2, -h / 2, w / 2, h / 2, 0.03), m = 0.04, N = R(-w / 2 + m, -h / 2 + m, w / 2 - m, h / 2 - m, 0.012), x = -w / 2 + m + (w - 2 * m) * fill; p.poly(R(-w / 2, -h / 2 - 0.028, w / 2, h / 2 - 0.02, 0.03), "#3a1450", 7); p.gradFill(O, "#ffe07a", "#d07a24", lt, 0.5); p.poly(O, null, 8); p.poly(N, "#3a2a90", 6); p.clip(N, () => { p.gradFill(R(-w, -h, x, h, 0.001), "#ff6a90", "#c02860", lt, 0.4); p.poly(R(-w, -h, x, h, 0.001), null, 6); for (let i = 1; i < 10; i++) { const X = -w / 2 + m + ((w - 2 * m) * i) / 10; p.poly(R(X - 0.004, -h / 2, X + 0.004, -h / 2 + m + 0.035, 0.001), rgba("#fff0d0", 0.8), 0); } }); p.poly(N, null, 6); const g = p.g; g.lineWidth = 16; g.strokeStyle = INK; g.lineJoin = "round"; g.font = `900 ${M(0.21)}px ${FONT}`; g.textAlign = "center"; g.strokeText("50%", 0, M(0.21) * 0.364); txt(p, "50%", 0, 0, 0.21, "#fff6d0", 0.9); };
/** the beam under the awning: it bends up where the cake pushes (b = m) */
const drawBeam = (p: Pen, b: number, lt: number) => { const y = (x: number) => b * Math.exp(-((x / 0.42) ** 2)), n = 40, W = 1.3, up: P2[] = [], dn: P2[] = []; for (let i = 0; i <= n; i++) { const x = -W + (2 * W * i) / n; up.push([M(x), -M(0.12 + y(x))]); dn.push([M(x), -M(y(x))]); }
  const g = p.g; for (let i = -8; i < 8; i++) { const x0 = i * 0.17, c = i % 2 ? CRM : TOM, q: P2[] = [[M(x0), -M(0.1 + y(x0))], [M(x0 + 0.17), -M(0.1 + y(x0 + 0.17))], [M(x0 + 0.17), -M(1.2)], [M(x0), -M(1.2)]]; p.poly(q, i % 2 ? mixH(c[0], "#a84a78", 0.35) : c[1], 5); } void g;
  const Q = [...up, ...dn.slice().reverse()]; p.gradFill(Q, SUN[0], SUN[1], lt, 0.5); p.clip(Q, () => { for (let i = -6; i < 7; i++) { const x = i * 0.2; p.poly(Z([[x - 0.035, 0.035 + y(x)], [x + 0.035, 0.035 + y(x)], [x + 0.035, 0.085 + y(x)], [x - 0.035, 0.085 + y(x)]]), i % 2 ? RAS[0] : TUR[0], 4); } }); p.poly(Q, null, 7); };
/** the school's own wall round the one window (sharp at every distance) */
const drawWin = (p: Pen, lt: number, part: "wall" | "sill") => { void lt; const box2 = (x0: number, y0: number, x1: number, y1: number, a: string, b: string, ink: number) => { const q = R(x0, y0, x1, y1, 0.002); p.gradFill(q, a, b, -Math.PI / 2, 0.4); if (ink) p.poly(q, null, ink); };
  if (part === "wall") { p.poly(R(-0.339, -0.35, 0.339, 0.352, 0.0), "#f9deb4", 0); for (let i = 0; i < 24; i++) { const y = -0.35 + i * 0.0295; p.poly(R(-0.339, y, 0.339, y + 0.0014, 0), "#e8b084", 0); for (let c = -6; c < 6; c++) { const x = c * 0.06 + (i % 2) * 0.03; if (h1(c * 7 + 1, i) > 0.55) p.poly(R(x, y + 0.0014, x + 0.06, y + 0.0295, 0), h1(i, c) > 0.5 ? "#ffe9c4" : "#f4cfa0", 0); p.poly(R(x, y, x + 0.0014, y + 0.0295, 0), "#e8b084", 0); } } for (let r = -1; r <= 1; r++) for (let c = -1; c <= 1; c++) { const x = c * 0.226, y = r * 0.235, lit = r || c ? litAt(7 + c, 3 + r) : true; box2(x - 0.086, y - 0.072, x + 0.086, y + 0.09, PEA[0], PEA[1], 3.4); box2(x - 0.066, y - 0.052, x + 0.066, y + 0.07, lit ? "#fff0a8" : "#58c4cc", lit ? "#ffb050" : "#1c7898", 3); if (r || c) p.poly(R(x - 0.066, y + 0.005, x + 0.066, y + 0.014, 0), PEA[1], 0); else { p.poly(R(-0.064, -0.05, 0.064, 0.068, 0), "#4ab4c0", 0); p.poly(R(-0.064, 0.045, 0.064, 0.068, 0), "#1f8aa0", 0); } } return; }
  box2(-0.086, -0.074, 0.086, -0.05, PEA[0], PEA[1], 3); };

const infoOf = (o: unknown, n = 100) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, n) : v));
const sqz = (p: Pen, sq: number, fn: () => void, y0 = 0, fl = 1) => { const g = p.g; g.save(); g.translate(0, y0); g.scale(1 - 0.75 * sq, (1 + sq) * fl); g.translate(0, -y0); fn(); g.restore(); };
export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = Math.round(t * 3e4) / 1e3, B = camOf(id, F(t), cam), lt = lightOf(cam);
  const rest = <T extends { p: V3 }>(o: T, ...no: (keyof T)[]) => { const q: Partial<T> = { ...o }; delete q.p; for (const k of no) delete q[k]; return q; };
  for (const m of monthsAt(f)) { const [A, r] = far(B, m.p, m.z); card(out, B, "month|" + m.c, A, [-0.5, -0.02, 0.5, 0.69], 0, r, (p) => drawMonth(p, m, lt), 1, 0); }
  if (id === 13) { const [A, r] = far(B, at(PL.school, WIN13[0], WIN13[1], 0), -0.48); card(out, B, "win", A, [-0.337, -0.34, 0.337, 0.34], 0, r, (p) => drawWin(p, lt, "wall"), 0.7, 0); const [A2, r2] = far(B, at(PL.school, WIN13[0], WIN13[1], 0), -0.2); card(out, B, "sill", A2, [-0.1, -0.1, 0.1, -0.04], 0, r2, (p) => drawWin(p, lt, "sill"), 0.7, 0);
    const [A3, r3] = far(B, at(PL.school, 0, WIN13[1] - 0.052, 0), -0.25), ck: Cake = { p: [0, 0, 0], z: 0, s: 0.036, sq: 0.03 * Math.sin(f * 1.6), roll: 0, look: [Math.sign(Math.sin(f * 0.5)) * 0.9, -0.4], lid: 0.05, mouth: "wobble", brow: 1.2, happy: 0, blush: 1, split: 0, tray: 1, trayDx: 0 }; card(out, B, "minicake|" + infoOf([ck.sq, ck.look[0]], 40), A3, [-0.8, -0.05, 0.8, 0.85], 0, ck.s * r3, (p) => drawCake(p, ck, lt), 1, 0); }
  for (const g of crowdAt(f)) { const [A, r] = far(B, g.p, g.z), full = id === 10 || id === 16, mini = g.kind === "lady" ? 1 : 0; card(out, B, `guest|${g.kind}|${full ? 1 : 0}|` + infoOf([g.turn, g.pitch, g.look, g.lid, g.mouth, g.happy, g.brow, g.eyeK, g.sq, g.tilt, g.hatY], 30), A, [-0.52 - 0.02 * mini, full ? -1.33 : -0.62, 0.52, 0.56 + 0.1], 0, g.s * r, (p) => drawGuest(p, g, lt, full), 1, 0); }
  for (const q of framesAt(f)) { const [A, r] = far(B, q.p, q.z), lk = Math.round(8 * Math.max(0, Math.min(1, (f - q.f0 - 4) / 4))) / 8; card(out, B, `frame|${q.a}|${q.b}|${q.c}|${lk}`, A, [-0.56, -0.53, 0.58, 0.5], q.roll, q.s * q.k * r, (p) => drawFrame(p, q, lt, lk), 1, 0); }
  for (const d of doorsAt(f)) { if (d.open > 0.97) continue; const [A, r] = far(B, d.p, 0.26); card(out, B, `door|${d.c}|${rk(d.open, 20)}`, A, [-0.36, -0.02, 0.36, 0.58], 0, r, (p) => drawDoor(p, d, lt), 1, 0); }
  if (id === 12) { const b = beamAt(f), [A, r] = far(B, at(PL.level, 0, 1.63, 0), -0.55); card(out, B, "beam|" + rk(b, 300), A, [-1.25, -0.03, 1.25, 0.75], 0, r, (p) => drawBeam(p, b, lt), 1, 0); }
  const me = meterAt(f); if (me && me.k > 0.02) { const [A, r] = far(B, me.p, -0.3); card(out, B, "meter|" + rk(me.fill, 100), A, [-me.w / 2 - 0.05, -me.h / 2 - 0.06, me.w / 2 + 0.05, me.h / 2 + 0.05], 0, me.k * r, (p) => drawMeter(p, me.w, me.h, me.fill, lt), 1, 0); }
  const c = cakeAt(f); if (c) { const [A, r] = far(B, c.p, c.z); card(out, B, "cake|" + infoOf(rest(c, "z", "s"), 60), A, [-1.2, -0.06, 1.2, 0.86], 0, c.s * r, (p) => drawCake(p, c, lt), 1, 0); }
  for (const l of labelsAt(f)) if (l.k > 0.02) { const [A, r] = far(B, l.p, l.z); card(out, B, "lab|" + l.key + l.bg[0], A, [-l.hw - 0.05, -l.hh - 0.07, l.hw + 0.05, l.hh + 0.05], l.roll, l.k * r, (p) => drawLabel(p, l, lt), 1, 0); }
  return out;
};
export const softCards = (_id: number, _t: number, _cam: CamInfo): FxPlace[] => [];
