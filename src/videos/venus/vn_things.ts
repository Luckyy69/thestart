// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: MONDAY, TUESDAY, the unturned calendar squares, VENUS with her sleeping mask, the satellite, the sun, the bus, the stone, the boards, the counter.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, VN_PAL, PL, TY, Mon, Ven, Sat, Sun, Bus, Stone, Board, monsAt, venusAt, satAt, sunAt, busAt, stoneAt, boardsAt, shotAt, moodAt, shadeEdge, SHADE_K, SHADE_SL, at } from "./story";
import { P2, UM, rrect, thru, rgba, WHITE, inkScaled, lightOf, camOf, F } from "./vn_kit";
import { CamB, ndc, visH } from "./vn_cam";
import { mixH } from "./vn_skit";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number; pitch?: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241232", C = VN_PAL;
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
const wavy = (x0: number, x1: number, y0: number, y1: number, am: number, ph: number, r = 0.03): Q2 => { const q: Q2 = []; const n = 40; for (let i = 0; i <= n; i++) { const u = i / n; q.push([x0 + r + (x1 - x0 - 2 * r) * u, y1 + am * Math.sin(u * 9.5 + ph)]); } q.push([x1, y1 + am * Math.sin(9.5 + ph) - r], [x1, y0 + r]); for (let i = n; i >= 0; i--) { const u = i / n; q.push([x0 + r + (x1 - x0 - 2 * r) * u, y0 + am * 0.8 * Math.sin(u * 8 + ph + 1.3)]); } q.push([x0, y0 + r], [x0, y1 + am * Math.sin(ph) - r]); return q; };

/** MONDAY's square shadow on whatever stands at A (S = metres per unit) */
const inShade = (p: Pen, A: V3, S: number, f: number) => { const e = shadeEdge(f); if (e === null) return; const g = p.g, ox = PL.station[0], X = (y: number) => (e - SHADE_SL * (y - 1.3) - (A[0] - ox)) / S, y0 = -3, y1 = 4; g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = rgba("#3a2a9a", SHADE_K); g.beginPath(); g.moveTo(M(-9), -M((y1 - A[1]) / S)); g.lineTo(M(X(y1)), -M((y1 - A[1]) / S)); g.lineTo(M(X(y0)), -M((y0 - A[1]) / S)); g.lineTo(M(-9), -M((y0 - A[1]) / S)); g.closePath(); g.fill(); g.restore(); };
/** the veil of a dark hour on a whole card */
const veil = (p: Pen, col: string, k: number) => { if (k < 0.02) return; const g = p.g; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = rgba(col, k); g.fillRect(0, 0, 4096, 4096); g.restore(); };
// ---------------------------------------------------------------- MONDAY, TUESDAY, the calendar squares (their middle = 0, 1 broad, .82 high): broad blocks with sharp corners
const HW = 0.5, HH = 0.41;
/** the block itself: a thick back, the front, the header band with the word */
const block = (p: Pen, lt: number, c: { a: string; b: string; side: string; band: string; band2: string; text: string; word: string; line: string }, bandH = 0.2, size = 0.19) => {
  poly(p, [[-HW + 0.03, HH], [-HW + 0.075, HH + 0.05], [HW + 0.055, HH + 0.05], [HW + 0.055, -HH + 0.045], [HW, -HH], [HW, HH]], c.side); poly(p, [[HW, HH], [HW + 0.055, HH + 0.05], [HW + 0.055, -HH + 0.045], [HW, -HH]], mixH(c.side, "#1a1040", 0.25), I * 0.8);
  const q = Z([[-HW, -HH], [HW, -HH], [HW, HH], [-HW, HH]]); fillV(p, q, c.a, c.b);
  p.clip(q, () => { poly(p, [[-HW, -HH], [HW, -HH], [HW, -HH + 0.05], [-HW, -HH + 0.05]], c.line, 0); poly(p, [[-0.6, 0.3], [-0.38, 0.3], [-0.5, -0.5], [-0.72, -0.5]], rgba(WHITE, 0.16), 0); const b = Z([[-HW, HH - bandH], [HW, HH - bandH], [HW, HH], [-HW, HH]]); fillV(p, b, c.band, c.band2); rct(p, -HW, HH - 0.028, HW, HH - 0.012, rgba(WHITE, 0.28), 0); poly(p, [[-HW, HH - bandH - 0.022], [HW, HH - bandH - 0.022], [HW, HH - bandH], [-HW, HH - bandH]], rgba("#1a1040", 0.35), 0); });
  p.stroke(Z([[-HW, HH - bandH], [HW, HH - bandH]]), I, INK); rim(p, q, lt, rgba("#fff4d8", 0.5), 0.8); p.g.lineJoin = "miter"; p.poly(q, null, I * 1.05); p.g.lineJoin = "round"; if (c.word) txt(p, c.word, 0, HH - bandH / 2 - 0.004, size, c.text, 0.92);
  for (const sd of [-1, 1]) rct(p, sd * 0.41 - 0.032, HH - 0.022, sd * 0.41 + 0.032, HH + 0.05, "#ffd23a", I * 0.7, 0.006);
};
const flatFeet = (p: Pen, ft: [number, number] | null, col: string, sole: string, x0 = 0.27) => { if (!ft) return; for (const [sd, up] of [[-1, ft[0]], [1, ft[1]]] as [number, number][]) { const x = sd * x0, y = -HH - 0.085 + up; rct(p, x - 0.085, y + 0.03, x + 0.085, -HH + 0.03, mixH(col, "#1a1040", 0.3), I * 0.8); rct(p, x - 0.125 + sd * 0.02, y, x + 0.125 + sd * 0.02, y + 0.062, col, I * 0.8, 0.01); rct(p, x - 0.125 + sd * 0.02, y, x + 0.125 + sd * 0.02, y + 0.02, sole, I * 0.5, 0.004); } };
const MONC = { a: C.mon, b: C.monDk, side: C.monLo, band: "#3d3890", band2: C.monBand, text: "#fff6dc", word: "MONDAY", line: rgba("#2a2070", 0.25) };
const drawMon = (p: Pen, o: Mon, lt: number) => {
  const hx = o.k === "mon" ? (o.num ? -0.37 : o.fx > 0.1 ? 0.36 : 0.3) : 0; flatFeet(p, o.feet, "#3d3890", "#1c1850", 0.3);
  block(p, lt, MONC); const x0 = o.fx, ey = o.num ? 0.095 : 0.045, my = o.num ? -0.05 : -0.165;
  // calm rows of small days, far to the sides of the face
  if (!o.num) for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = -0.415 + i * 0.166, y = 0.12 - j * 0.17; if (Math.abs(x - x0) < 0.36) continue; rct(p, x - 0.055, y - 0.05, x + 0.055, y + 0.05, rgba("#3a3590", 0.28), 0, 0.006); }
  for (const sd of [-1, 1]) { const x = x0 + sd * 0.155; rct(p, x - 0.1, ey - 0.135, x + 0.1, ey - 0.1, rgba("#3a3088", 0.42), 0, 0.012); eye(p, M(x), -M(ey), M(0.118), M(0.088), o.look, sd < 0 ? o.lL : o.lR, "#7478cc", I, 0.72); }
  const by = ey + 0.112 + 0.02 * o.brow; for (const sd of [-1, 1]) poly(p, [[x0 + sd * 0.035, by - 0.012], [x0 + sd * 0.28, by - 0.006], [x0 + sd * 0.28, by + 0.024], [x0 + sd * 0.035, by + 0.022]], C.monBand, I * 0.5);
  mouthL(p, o.mouth, M(x0), -M(my), 0.92, 11, "#1c1450");
  if (o.num) { const px0 = -0.45, px1 = 0.085; rct(p, px0 - 0.014, -HH - 0.03, px1 + 0.014, -0.098, "#ffd23a", I, 0.012); const q = R(px0, -HH - 0.02, px1, -0.112, 0.006); fillV(p, q, "#d8366c", "#94205c"); rct(p, px0 + 0.01, -0.13, px1 - 0.01, -0.12, rgba(WHITE, 0.4), 0); p.poly(q, null, I * 0.7); txt(p, "DAY", (px0 + px1) / 2, -0.162, 0.085, "#ffd23a", 0.4); txt(p, String(o.num), (px0 + px1) / 2, -0.3, 0.235, "#ffffff", 0.5, 0.018); }
  // the tiny flat office hat
  p.g.save(); p.g.translate(M(hx), -M(HH + 0.05 + o.hat)); p.g.rotate(-0.04 - o.hatR); rct(p, -0.082, 0.0, 0.082, 0.085, "#d8567a", I * 0.8, 0.008); rct(p, -0.082, 0.0, 0.082, 0.03, "#5c1a50", I * 0.6); rct(p, -0.135, -0.016, 0.135, 0.012, "#c23a68", I * 0.8, 0.006); p.g.restore();
};
const drawTue = (p: Pen, o: Mon, lt: number) => {
  const tn = ((o.tn % 2) + 2) % 2, sx = Math.cos(tn * Math.PI), back = sx < 0, g = p.g, k = Math.max(0.05, Math.abs(sx)); flatFeet(p, o.feet, back ? "#3d3890" : "#1f9a8c", back ? "#1c1850" : "#0c4e58"); g.save(); g.scale(k, 1);
  if (back) { block(p, lt, { ...MONC, word: "" }, 0.001, 0.19); rct(p, -0.45, -0.2, 0.45, 0.16, "#3d3890", I, 0.012); txt(p, "MONDAY", 0, -0.02, 0.235, "#fff6dc", 0.84); rct(p, -0.45, 0.24, 0.45, 0.3, rgba("#3a3590", 0.4), 0, 0.01); rct(p, -0.45, -0.33, 0.45, -0.27, rgba("#3a3590", 0.4), 0, 0.01); g.restore(); return; }
  block(p, lt, { a: "#ffb83a", b: C.tueDk, side: "#a8341c", band: "#e8406c", band2: C.tueBand, text: "#ffffff", word: "TUESDAY", line: rgba("#a02a10", 0.25) });
  for (const sd of [-1, 1]) { rct(p, sd * 0.35 - 0.075, -0.115, sd * 0.35 + 0.075, -0.055, rgba("#ff3a5a", 0.5 + 0.25 * o.blush), 0, 0.02); eye(p, M(sd * 0.165), -M(0.035), M(0.105), M(0.118), o.look, sd < 0 ? o.lL : o.lR, "#ff9a3a", I * 1.1, 0.66); const by = 0.175 + 0.014 * o.brow; poly(p, [[sd * 0.09, by - 0.004], [sd * 0.24, by - 0.014], [sd * 0.24, by + 0.012], [sd * 0.09, by + 0.02]], "#a8341c", I * 0.4); }
  mouthL(p, o.mouth, 0, M(0.19), 1.05, 14); g.restore();
};
/** a calendar square that has not been turned yet: DAY + its number; the second one is a little too narrow (its edge is torn off in square steps) */
const drawDay = (p: Pen, o: Mon, lt: number) => {
  const two = o.torn, q: Q2 = two ? [[-HW, -HH], [0.36, -HH], [0.36, -0.24], [0.42, -0.24], [0.42, -0.04], [0.35, -0.04], [0.35, 0.16], [0.4, 0.16], [0.4, HH], [-HW, HH]] : [[-HW, -HH], [HW, -HH], [HW, HH], [-HW, HH]], K = Z(q), a = two ? "#5ad8c0" : "#ffd23a", b = two ? "#1f8f96" : "#f7941e", cx = two ? -0.055 : 0;
  poly(p, q.map(([x, y]) => [x + 0.04, y + 0.035]), two ? "#0c4e58" : "#a8481c"); fillV(p, K, a, b); p.clip(K, () => { rct(p, -0.6, 0.23, 0.6, 0.5, two ? "#0f6a74" : "#d8366c", I); poly(p, [[-0.6, 0.23], [-0.36, 0.23], [-0.5, -0.5], [-0.74, -0.5]], rgba(WHITE, 0.2), 0); rct(p, -0.6, -HH, 0.6, -HH + 0.045, rgba("#401040", 0.18), 0); }); rim(p, K, lt, rgba("#fff4d8", 0.6), 0.8);
  txt(p, "DAY", cx, 0.318, 0.15, "#ffffff", 0.7); txt(p, String(o.day), cx + 0.1 * o.curl, -0.075 + 0.02 * o.curl, 0.5 - 0.08 * o.curl, "#ffffff", 0.7, 0.045); p.g.lineJoin = "miter"; p.poly(K, null, I * 1.05); p.g.lineJoin = "round";
  // the lower left corner lifts: behind it, dusty blue-violet, and somebody looks out
  if (o.curl > 0.02) { const c = 0.36 * o.curl, T: Q2 = [[-HW - 0.012, -HH - 0.012], [-HW + c * 1.35, -HH - 0.012], [-HW - 0.012, -HH + c]]; const t = Z(T); fillV(p, t, C.mon, C.monDk); p.clip(t, () => { if (o.curl > 0.4) { const x = -HW + 0.125, y = -HH + 0.092; eye(p, M(x), -M(y), M(0.082), M(0.058), o.look, o.lL, "#7478cc", I * 0.9, 0.72); } }); p.poly(t, null, I); const f: Q2 = [[-HW + c * 1.35, -HH - 0.012], [-HW - 0.012, -HH + c], [-HW + c * 0.92, -HH + c * 0.8]]; const u = Z(f); fillV(p, u, "#fff2cf", "#e8b8a0"); p.poly(u, null, I); }
};
// ---------------------------------------------------------------- VENUS (her middle = 0, radius 1): calm broad bands, a half-asleep face, a sleeping mask on her brow, the little hotel on her upper edge
const drawVenus = (p: Pen, o: Ven, lt: number) => {
  const N = 90, D: P2[] = []; for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; D.push([M(Math.cos(a)), M(Math.sin(a))]); }
  // the hotel rides on the edge: it shows how far she has turned
  if (o.hotel) { const g = p.g, an = 0.46 + o.rot * 1.15; g.save(); g.rotate(an); g.translate(0, -M(0.985)); rct(p, -0.2, -0.03, 0.2, 0.09, "#e8505c", 5, 0.004); rct(p, -0.13, 0.08, 0.13, 0.165, "#e8505c", 5, 0.004); rct(p, -0.22, 0.082, 0.22, 0.102, "#4fd8ae", 4); rct(p, -0.15, 0.158, 0.15, 0.178, "#4fd8ae", 4); for (const x of [-0.14, -0.05, 0.05, 0.14]) rct(p, x - 0.025, 0.018, x + 0.025, 0.066, "#ffe88a", 3); for (const x of [-0.06, 0.06]) rct(p, x - 0.022, 0.104, x + 0.022, 0.146, "#ffe88a", 3); g.restore(); }
  fillV(p, D, "#ffcf7a", "#f0785c"); p.clip(D, () => {
    const band = (y: number, h: number, c: string, a: number, ph: number) => { const q: P2[] = [], n = 40; for (let i = 0; i <= n; i++) { const x = -1.1 + (2.2 * i) / n; q.push([M(x), -M(y + 0.13 * (x * x) * (y > 0 ? 1 : -0.6) + 0.022 * Math.sin((x + o.rot) * 5 + ph))]); } for (let i = n; i >= 0; i--) { const x = -1.1 + (2.2 * i) / n; q.push([M(x), -M(y - h + 0.13 * (x * x) * (y > 0 ? 1 : -0.6) + 0.022 * Math.sin((x + o.rot) * 4.4 + ph + 1))]); } p.poly(q, rgba(c, a), 0); };
    band(0.86, 0.13, "#f08a4a", 0.7, 0); band(0.52, 0.12, "#fff0b0", 0.6, 1.4); band(0.2, 0.2, "#f7a05a", 0.55, 2.6); band(-0.16, 0.12, "#fff0b0", 0.42, 3.8); band(-0.46, 0.18, "#e8606a", 0.6, 5); band(-0.78, 0.2, "#c84470", 0.6, 6.2);
    for (const [x, y, w, h, c] of [[-0.62, 0.36, 0.3, 0.05, "#fff6cc"], [0.55, -0.34, 0.34, 0.05, "#fff0c0"], [0.62, 0.62, 0.26, 0.045, "#ffe8a8"], [-0.5, -0.62, 0.3, 0.05, "#ffb890"], [1.15, 0.12, 0.3, 0.05, "#fff6cc"], [-1.2, 0.0, 0.3, 0.05, "#fff0c0"]] as [number, number, number, number, string][]) { const X = Math.sin(Math.max(-1.5, Math.min(1.5, x + o.rot))); p.poly(Z(wavy(X - w, X + w, y - h, y + h, 0.01, x * 5, 0.02)), rgba(c, 0.75), 0); }
    // the night side, far from the sun
    const s: P2[] = []; for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + (i / 40) * Math.PI; s.push([M(-1.02 * Math.cos(a) * 1.0), M(1.02 * Math.sin(a))]); } for (let i = 40; i >= 0; i--) { const a = -Math.PI / 2 + (i / 40) * Math.PI; s.push([M(-0.74 * Math.cos(a) - 0.0), M(1.02 * Math.sin(a))]); } p.poly(s, rgba("#7a2a8c", 0.34), 0);
  }); rim(p, D, lt, rgba("#fff6d0", 0.75), 1.6); p.poly(D, null, 7);
  const X = (x: number) => Math.sin(Math.max(-1.4, Math.min(1.4, x + o.rot))), kx = Math.cos(Math.min(1.2, Math.abs(o.rot))), ck = o.cheek;
  for (const sd of [-1, 1]) { const x = X(sd * 0.62); rct(p, x - 0.12 * (1 + 0.3 * ck), -0.2 - 0.03 * ck, x + 0.12 * (1 + 0.3 * ck), -0.1 + 0.03 * ck, rgba("#ff4a6a", 0.42 + 0.25 * ck), 0, 0.045); }
  for (const sd of [-1, 1]) { const x = X(sd * 0.32); eye(p, M(x), -M(0.1), M(0.185 * kx), M(0.17), o.look, o.lid, "#f79a5c", 7, 0.62); const by = 0.335 + 0.03 * o.brow; if (o.mask < 0.3) poly(p, [[x - 0.14, by - 0.012 + sd * -0.0], [x + 0.14, by - 0.012], [x + 0.135, by + 0.024], [x - 0.135, by + 0.024]], "#a83a50", 4); }
  const mx = X(0), my = -0.33; if (o.mouth === "yawn") mouthL(p, "o", M(mx), -M(my), 1.35 * (1 + 0.3 * o.yk), 12, "#5a1a3a"); else mouthL(p, o.mouth, M(mx), -M(my), 1.35, 12, "#5a1a3a");
  // the sleeping mask: a broad flat band round the brow with two square patches; it drops over her eyes
  { const y = 0.6 - 0.49 * o.mask, h = 0.21 + 0.05 * o.mask, w = Math.sqrt(Math.max(0.05, 1 - y * y)) + 0.02, sg = 0.07 * (1 - o.mask) + 0.02, q: P2[] = [], n = 26; const Yb = (x: number, d: number) => y + d + sg * 0.9 * (1 - (x / w) ** 2) * (y > 0.3 ? 1 : 0.4); p.clip(D, () => { for (let i = 0; i <= n; i++) { const x = -w + (2 * w * i) / n; q.push([M(x), -M(Yb(x, h * 0.34))]); } for (let i = n; i >= 0; i--) { const x = -w + (2 * w * i) / n; q.push([M(x), -M(Yb(x, -h * 0.34))]); } p.poly(q, "#5a3aa8", 7); });
    for (const sd of [-1, 1]) { const x = X(sd * 0.32 * (0.92 + 0.08 * o.mask)), yy = Yb(x, 0), pw = 0.225, ph = h * 0.92; const B0 = R(x - pw, yy - ph, x + pw, yy + ph, 0.05); fillV(p, B0, "#8a62e0", "#4c2f9c"); rct(p, x - pw + 0.03, yy + ph - 0.055, x + pw - 0.03, yy + ph - 0.03, rgba(WHITE, 0.45), 0); p.stroke(thru([M(x - 0.11), -M(yy - 0.005)], [M(x), -M(yy - 0.055)], [M(x + 0.11), -M(yy - 0.005)], 12), 9, "#ffd23a"); p.poly(B0, null, 7); } rct(p, X(0) - 0.09, Yb(X(0), 0) - 0.045, X(0) + 0.09, Yb(X(0), 0) + 0.045, "#5a3aa8", 6); }
};
// ---------------------------------------------------------------- THE SATELLITE (its middle = 0): a square box with a face between two broad square panels
const drawSat = (p: Pen, o: Sat, lt: number) => { for (const sd of [-1, 1]) { rct(p, sd * 0.36 - 0.15, -0.03, sd * 0.36 + 0.15, 0.03, "#c8c0f0", 6); const x0 = sd * 0.66 - 0.29, q = R(x0, -0.24, x0 + 0.58, 0.24, 0.01); fillV(p, q, "#5aa8f8", "#2a50b8"); for (let i = 1; i < 3; i++) rct(p, x0 + i * 0.193 - 0.006, -0.24, x0 + i * 0.193 + 0.006, 0.24, "#fff0cc", 0); rct(p, x0, -0.006, x0 + 0.58, 0.006, "#fff0cc", 0); p.poly(q, null, I * 1.2); } const b = R(-0.3, -0.27, 0.3, 0.29, 0.02); fillV(p, b, "#fff0cc", "#f0a45c"); rct(p, -0.3, 0.2, 0.3, 0.29, "#ff5d4e", 5); rim(p, b, lt, rgba("#ffffff", 0.7), 0.8); p.poly(b, null, I * 1.3); for (const sd of [-1, 1]) eye(p, M(sd * 0.13), -M(0.05), M(0.1), M(0.105), o.look, o.lid, "#f7b870", 7, 0.64); mouthL(p, o.mouth, 0, M(0.14), 0.85, 13); };
// ---------------------------------------------------------------- THE SUN (the middle of its foot = 0, radius 1): a broad half disc with flat square-ended rays
const drawSun = (p: Pen, o: Sun, lt: number) => {
  const n = 9, Q: Q2 = []; for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI; Q.push([Math.cos(a), Math.sin(a)]); } Q.push([-1, -0.5], [1, -0.5]);
  for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * Math.PI + 0.03 * Math.sin(o.ph * 0.18), w = 0.085, r1 = 1.21 + 0.045 * Math.sin(o.ph * 0.5 + i * 2.1), c = Math.cos(a), s = Math.sin(a); poly(p, [[0.98 * c + w * s, 0.98 * s - w * c], [r1 * c + w * 1.35 * s, r1 * s - w * 1.35 * c], [r1 * c - w * 1.35 * s, r1 * s + w * 1.35 * c], [0.98 * c - w * s, 0.98 * s + w * c]], i % 2 ? "#ff8a2c" : "#ffb42e", 5); }
  const q = Z(Q); fillV(p, q, "#ffe04a", "#ff8a3a"); p.clip(q, () => poly(p, [[-0.9, 0.5], [-0.3, 1.0], [-0.05, 1.0], [-0.85, 0.32]], rgba("#fff4b0", 0.55), 0)); rim(p, q, lt, rgba("#fff0a0", 0.7), 1.2); p.poly(q, null, 6);
  const y = 0.52; for (const sd of [-1, 1]) { rct(p, sd * 0.58 - 0.12, 0.25, sd * 0.58 + 0.12, 0.325, rgba("#ff4a5a", 0.4 + 0.3 * o.blush), 0, 0.03); eye(p, M(sd * 0.27), -M(y), M(0.16), M(0.17), o.look, o.lid, "#ffa83a", 6.5, 0.62); const by = y + 0.215 + 0.03 * o.brow; poly(p, [[sd * 0.15, by], [sd * 0.4, by - 0.012], [sd * 0.4, by + 0.02], [sd * 0.15, by + 0.035]], "#a8401c", 3); } mouthL(p, o.mouth, 0, -M(0.24), 1.3, 12);
};
// ---------------------------------------------------------------- THE BUS (the road under its middle = 0; 2.1 long, 1.2 high): long, low, square; two big side windows, its own sleepy face on the front panel, the wheels half hidden by the skirt
export const BUS = { w1: [-0.95, -0.25, 0.47, 1.04] as const, w2: [-0.15, 0.57, 0.47, 1.06] as const };
const hole = (p: Pen, x0: number, y0: number, x1: number, y1: number) => { const g = p.g; g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.fillRect(M(x0), -M(y1), M(x1 - x0), M(y1 - y0)); g.restore(); p.poly(R(x0, y0, x1, y1, 0.012), null, I); };
const drawBusBack = (p: Pen) => { const q = R(-1.0, 0.4, 0.7, 1.12, 0.01); fillV(p, q, "#5a2a7a", "#8a3a72"); for (const x of [-0.6, 0.21]) rct(p, x - 0.3, 0.4, x + 0.3, 0.78, "#b8385c", 5, 0.02); };
const drawBus = (p: Pen, o: Bus, lt: number) => {
  for (const x of [-0.66, 0.6]) { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 2; q.push([M(x + 0.15 * Math.cos(a)), M(-0.115 + 0.115 * Math.sin(a))]); } p.poly(q, "#2a1646", I); rct(p, x - 0.05, 0.07, x + 0.05, 0.1, "#ffd23a", 4); }
  // luggage on the roof: flat square boxes
  for (const [x0, x1, h, c, d] of [[-0.86, -0.46, 0.13, "#ff5d4e", "#ffd23a"], [-0.4, -0.1, 0.1, "#ffd23a", "#c23a5e"]] as [number, number, number, string, string][]) { rct(p, x0, 1.16, x1, 1.17 + h, c, I * 0.8, 0.008); rct(p, x0 + 0.05, 1.16, x0 + 0.1, 1.17 + h, d, 3.5); rct(p, x1 - 0.1, 1.16, x1 - 0.05, 1.17 + h, d, 3.5); }
  const Q = Z([[-1.02, 0.1], [1.06, 0.1], [1.08, 0.42], [1.02, 1.12], [-1.02, 1.12]]); fillV(p, Q, "#5ae0d4", "#1a8f9c"); p.clip(Q, () => { rct(p, -1.1, 0.19, 1.1, 0.37, "#5c1f58", 5); rct(p, -1.1, 0.1, 1.1, 0.15, "#0c5a68", 0); rct(p, -1.1, 0.385, 1.1, 0.405, "#fff0cc", 0); }); rim(p, Q, lt, rgba("#fff8d8", 0.6)); p.poly(Q, null, I * 1.1);
  rct(p, -1.06, 1.1, 1.04, 1.17, "#fff0cc", I, 0.008); txt(p, "SLOW BUS", -0.2, 0.278, 0.155, "#ffd23a", 1.3);
  for (const w of [BUS.w1, BUS.w2]) { rct(p, w[0] - 0.035, w[2] - 0.035, w[1] + 0.035, w[3] + 0.03, "#fff0cc", I, 0.012); hole(p, w[0], w[2], w[1], w[3]); }
  // the face on the front panel
  for (const sd of [-1, 1]) eye(p, M(0.835 + sd * 0.098), -M(0.76), M(0.084), M(0.105), o.look, o.lid, "#2aa8ac", I, 0.64); for (const sd of [-1, 1]) poly(p, [[0.835 + sd * 0.02, 0.895 + 0.02 * o.brow], [0.835 + sd * 0.17, 0.887 + 0.02 * o.brow], [0.835 + sd * 0.17, 0.915 + 0.02 * o.brow], [0.835 + sd * 0.02, 0.922 + 0.02 * o.brow]], "#0c4e58", 3); mouthL(p, o.mouth, M(0.835), -M(0.535), 0.66, 10); rct(p, 0.94, 0.22, 1.07, 0.33, "#ffe88a", I * 0.8, 0.012); rct(p, 0.72, 0.08, 1.12, 0.15, "#fff0cc", I * 0.8, 0.01);
};
/** the side of the bus right in front of the lens: the sill = 0 */
const drawBusNear = (p: Pen, lt: number) => { const Q = R(-1.5, -1.6, 1.5, 1.3, 0.002); fillV(p, Q, "#5ae0d4", "#1a8f9c"); rct(p, -1.5, 1.21, 1.5, 1.34, "#fff0cc", I, 0.004); rct(p, -1.5, -0.4, 1.5, -0.075, "#5c1f58", I); rct(p, -1.5, -0.085, 1.5, -0.06, "#fff0cc", 4); for (let i = -4; i <= 4; i++) { rct(p, i * 0.34 - 0.13, -0.74, i * 0.34 + 0.13, -0.5, i % 2 ? "#ffd23a" : "#ff5d4e", I * 0.8, 0.012); rct(p, i * 0.34 - 0.09, -0.7, i * 0.34 + 0.09, -0.54, i % 2 ? "#ff5d4e" : "#ffd23a", 4, 0.008); } rct(p, -1.5, -1.6, 1.5, -0.86, "#0c5a68", I);
  for (const [a, b] of [[-0.64, -0.015], [0.055, 0.68]] as [number, number][]) { rct(p, a - 0.03, 0.0, b + 0.03, 1.16, "#fff0cc", I, 0.014); hole(p, a, 0.035, b, 1.13); } rct(p, -1.5, -0.03, 1.5, 0.04, "#fff0cc", I, 0.004); rct(p, -1.5, 0.018, 1.5, 0.03, rgba(WHITE, 0.8), 0); void lt; };
const drawBusNearBack = (p: Pen) => { rct(p, -1.5, -0.4, 1.5, 0.34, "#8a2a5c", I, 0.004); rct(p, -1.5, 0.28, 1.5, 0.34, "#c84474", 4); rct(p, -0.02, -0.4, 0.05, 1.2, "#fff0cc", I); };
// ---------------------------------------------------------------- THE STONE (the ground under it = 0, 1 broad): a broad square boulder with small feet
const drawStone = (p: Pen, o: Stone, lt: number) => { for (const sd of [-1, 1]) rct(p, sd * 0.24 - 0.13, 0, sd * 0.24 + 0.13, 0.08, "#5c1f58", I * 1.4, 0.012); const Q = Z([[-0.5, 0.06], [-0.54, 0.34], [-0.46, 0.6], [-0.3, 0.68], [0.28, 0.7], [0.47, 0.6], [0.54, 0.3], [0.5, 0.06]]); fillV(p, Q, "#c89ae0", "#7a4a9c"); p.clip(Q, () => { rct(p, -0.6, 0.0, 0.6, 0.13, rgba("#3a1c58", 0.3), 0); poly(p, [[-0.42, 0.62], [0.2, 0.65], [0.24, 0.6], [-0.42, 0.57]], rgba(WHITE, 0.45), 0); }); rim(p, Q, lt, rgba("#fff0d0", 0.6)); p.poly(Q, null, I * 1.7); for (const sd of [-1, 1]) { eye(p, M(sd * 0.17), -M(0.42), M(0.115), M(0.115), o.look, o.lid, "#a87acc", I * 1.4, 0.64); } mouthL(p, "grin", 0, -M(0.22), 0.9, 15); };
// ---------------------------------------------------------------- THE BOARDS
const STY: Record<Board["style"], [string, string, string, string]> = { gold: ["#ffd23a", "#f08a1e", "#7a1a50", "#fff0c0"], teal: ["#1ca49c", "#0d5a74", "#ffffff", "#ffd23a"], rasp: ["#ee3f6e", "#a81a58", "#ffffff", "#ffd23a"], sky: ["#4a90f0", "#2a50b8", "#ffffff", "#ffe08a"], orange: ["#ff9a34", "#e2561e", "#3a1040", "#ffe4a0"], plum: ["#8a3a8c", "#5a2068", "#ffffff", "#ffd23a"] };
const drawBoard = (p: Pen, o: Board, lt: number) => {
  const [a, b, t, fr] = STY[o.style], { w, h } = o, e = Math.min(0.026, h * 0.13); rct(p, -w - e, -h - e, w + e, h + e, fr, I, e * 0.7); const q = R(-w, -h, w, h, 0.008); fillV(p, q, a, b); p.clip(q, () => { rct(p, -w + e * 0.5, h - e * 1.6, w - e * 0.5, h - e, rgba(WHITE, 0.45), 0); poly(p, [[-w, -h], [w, -h], [w, -h + h * 0.12], [-w, -h + h * 0.12]], rgba("#5a0a50", 0.14), 0); }); rim(p, q, lt, rgba("#fff4d0", 0.4), 0.7); p.poly(q, null, 5);
  if (o.arrow !== undefined) { const g = p.g, k = o.arrow; g.save(); g.scale(-k || 0.02, 1); poly(p, [[-0.26, -0.052], [0.06, -0.052], [0.06, -0.135], [0.3, 0], [0.06, 0.135], [0.06, 0.052], [-0.26, 0.052]], "#ffffff", 6); g.restore(); return; }
  if (o.id === "cal") { rct(p, -w + 0.03, -h + 0.03, w - 0.03, h - 0.24, "#4a1650", 4, 0.006); for (const sd of [-1, 1]) rct(p, sd * 0.6 - 0.05, h - 0.02, sd * 0.6 + 0.05, h + 0.07, "#ffd23a", 5, 0.006); }
  if (o.text) txt(p, o.text, 0, 0, o.size, t, w * 1.86);
};
// ---------------------------------------------------------------- THE COUNTER of the resort (the middle of its top edge = 0): a flat stone top, a plain dark plum front (the words stand there), painted holiday tiles below
const CT: [string, string, string][] = [["#7a2660", "#4c1748", "#3a1048"], ["#3c3a92", "#262468", "#1c1a56"], ["#0f6a74", "#0a4460", "#083650"]];
const drawCounter = (p: Pen, v: number) => {
  const w = 1.75, [c0, c1, c2] = CT[v], Q = R(-w, -1.7, w, -0.055, 0.001); fillV(p, Q, c0, c1); p.poly(Q, null, I); rct(p, -w, -0.1, w, -0.055, rgba("#1a0a30", 0.45), 0);
  const u = 0.32; rct(p, -w, -0.52, w, -0.272, mixH(c1, "#100820", 0.35), 5); for (let i = -6; i <= 6; i++) { const x = i * u, k = ((i % 4) + 4) % 4, B0 = ["#ff5d4e", "#ffd23a", "#4fd8ae", "#8f97e2"][k]; rct(p, x - 0.145, -0.505, x + 0.145, -0.288, B0, 5, 0.008); rct(p, x - 0.13, -0.315, x + 0.13, -0.303, rgba(WHITE, 0.45), 0);
    if (k === 0) { const q: P2[] = []; for (let j = 0; j <= 20; j++) { const a = (j / 20) * Math.PI; q.push([M(x + 0.075 * Math.cos(a)), -M(-0.45 + 0.075 * Math.sin(a))]); } p.poly(q, "#ffd23a", 4); rct(p, x - 0.11, -0.47, x + 0.11, -0.45, "#fff0cc", 3); } else if (k === 1) { rct(p, x - 0.1, -0.46, x + 0.1, -0.345, "#c23a5e", 4, 0.004); for (const d of [-0.055, 0.015]) rct(p, x + d, -0.43, x + d + 0.04, -0.39, "#fff2a0", 3); } else if (k === 2) { for (const [d, y] of [[-0.02, -0.365], [0.015, -0.405], [-0.01, -0.445]]) p.poly(Z(wavy(x - 0.09 + d, x + 0.09 + d, y - 0.014, y + 0.014, 0.004, i, 0.006)), "#fff6dc", 3); } else { rct(p, x - 0.095, -0.465, x + 0.095, -0.34, "#5a5cb4", 4, 0.004); rct(p, x - 0.095, -0.375, x + 0.095, -0.34, "#2f2b78", 3); } }
  rct(p, -w, -0.6, w, -0.545, "#ff8a5c", 5); for (let i = -10; i <= 10; i++) rct(p, i * 0.17 - 0.045, -0.592, i * 0.17 + 0.045, -0.553, "#fff0cc", 3); rct(p, -w, -1.7, w, -0.64, c2, 5); for (let i = -6; i <= 6; i++) rct(p, i * 0.3 - 0.12, -0.92, i * 0.3 + 0.12, -0.72, c0, 4, 0.008);
  const T0 = R(-w, -0.055, w, 0.0, 0.003); fillV(p, T0, v === 1 ? "#ffb070" : C.wood, C.woodDk); rct(p, -w, -0.016, w, -0.004, "#ffd8a0", 0); for (let i = -4; i <= 4; i++) rct(p, i * 0.42 + 0.1, -0.04, i * 0.42 + 0.3, -0.032, rgba("#7a2030", 0.5), 0); p.poly(T0, null, I);
};

const infoOf = (o: unknown, n = 100) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, n) : v));
const sqz = (p: Pen, sq: number, y0: number, fn: () => void) => { const g = p.g; g.save(); g.translate(0, -M(y0)); g.scale(1 - 0.75 * sq, 1 + sq); g.translate(0, M(y0)); fn(); g.restore(); };
/** [colour variant, in front of whoever stands there, how much bigger it is painted (the plain band under the words stays free in the wide shots)] */
const COUNTER: Record<number, [number, number, number]> = { 1: [0, 0.3, 1], 2: [0, 0.3, 1.24], 3: [1, 0.3, 1.14], 11: [2, 0.3, 1.34], 12: [0, 0.3, 1.2], 13: [1, 0.3, 0.94], 14: [2, 0.3, 1.72], 15: [0, 0.3, 1] };
export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = Math.round(t * 3e4) / 1e3, B = camOf(id, F(t), cam), lt = lightOf(cam), pl = PL[shotAt(f).place], P = (x: number, y: number, z = 0): V3 => at(pl, x, y, z), ek = shadeEdge(f), dk = id === 13 ? 0.34 * moodAt(f)[0] : id === 9 ? 0.3 * (1 - moodAt(f)[0]) : 0, vk = `|${rk(dk, 20)}`;
  const ct = COUNTER[id]; if (ct) { const [A, r0] = far(B, P(0, TY, 0), ct[1]), r = r0 * ct[2]; card(out, B, "counter" + ct[0] + (ek === null ? "" : rk(ek)) + vk, A, [-1.75, -1.7, 1.75, 0.02], 0, r, (p) => { drawCounter(p, ct[0]); if (ek !== null) { const g = p.g, e = (ek - SHADE_SL * (TY - 1.3) - 0) / r; g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = rgba("#1e1660", SHADE_K); g.beginPath(); g.moveTo(M(-3), -M(0.05)); g.lineTo(M(e - SHADE_SL * 0.05), -M(0.05)); g.lineTo(M(e + SHADE_SL * 1.8), M(1.8)); g.lineTo(M(-3), M(1.8)); g.closePath(); g.fill(); g.restore(); } veil(p, "#2a1a70", dk); }, 1); }
  const s = sunAt(f); if (s) { const { p: X, s: k, sq, ...r } = s; card(out, B, `sun|${infoOf(r, 40)}|${rk(sq)}`, X, [-1.36, -0.55, 1.36, 1.36], 0, k, (p) => sqz(p, sq, 0, () => drawSun(p, s, lt)), 1.1); }
  const v = venusAt(f); if (v) { const { p: X, s: k, tilt, sq, ...r } = v; card(out, B, `venus|${infoOf(r, 60)}|${rk(sq, 120)}`, X, [-1.14, -1.1, 1.14, 1.26], -tilt, k, (p) => sqz(p, sq, -1, () => drawVenus(p, v, lt)), 1); }
  const sa = satAt(f); if (sa) { const { p: X, s: k, roll, ...r } = sa; card(out, B, `sat|${infoOf(r, 40)}`, X, [-1.02, -0.36, 1.02, 0.36], roll, k, (p) => drawSat(p, sa, lt), 0.8); }
  const bu = busAt(f); if (bu) { const [A1, r1] = far(B, bu.p, -0.26), [A2, r2] = far(B, bu.p, 0.14), { p: X, roll, ...r } = bu; void X; card(out, B, "busback", A1, [-1.06, 0.3, 0.8, 1.16], roll, r1, (p) => drawBusBack(p)); card(out, B, `bus|${infoOf(r, 40)}`, A2, [-1.12, -0.04, 1.18, 1.36], roll, r2, (p) => drawBus(p, bu, lt)); }
  const st = stoneAt(f); if (st) { const { p: X, s: k, roll, sq, ...r } = st; card(out, B, `stone|${infoOf(r, 40)}|${rk(sq, 100)}`, X, [-0.66, -0.06, 0.66, 0.8], roll, k, (p) => sqz(p, sq, 0, () => drawStone(p, st, lt)), 0.9); }
  if (id === 7) { const [A1, r1] = far(B, P(0, TY, 0), -0.35), [A2, r2] = far(B, P(0, TY, 0), 0.3); card(out, B, "nearback", A1, [-1.4, -0.4, 1.4, 1.4], 0, r1, (p) => drawBusNearBack(p)); card(out, B, "nearbus", A2, [-1.4, -1.6, 1.4, 1.36], 0, r2, (p) => drawBusNear(p, lt)); }
  for (const o of monsAt(f)) { const { p: X, s: k, roll, sq, sx, id: _n, ...r } = o; void _n; const shade = id === 1 || id === 15 ? (o.k === "tue" ? 1 : 0) : 0, bot = o.feet ? -HH - 0.085 : -HH; card(out, B, `mon|${infoOf(r, 40)}|${rk(sq, 120)}|${rk(sx, 60)}|${shade && ek !== null ? rk(ek - X[0]) : ""}${vk}`, X, [-0.72, -0.62, 0.72, 0.74], -roll, k, (p) => { sqz(p, sq, bot, () => { p.g.save(); p.g.scale(Math.max(0.04, sx), 1); if (o.k === "mon") drawMon(p, o, lt); else if (o.k === "tue") drawTue(p, o, lt); else drawDay(p, o, lt); p.g.restore(); }); if (shade) inShade(p, X, k, f); veil(p, "#2a1a70", dk); }, 0.95); }
  for (const q of boardsAt(f)) card(out, B, `board|${q.id}|${q.style}|${rk(q.arrow ?? 0, 40)}${vk}`, q.p, [-q.w - 0.06, -q.h - 0.06, q.w + 0.06, q.h + 0.1], q.roll, q.s, (p) => { drawBoard(p, q, lt); veil(p, "#2a1a70", dk * 0.6); }, 1);
  return out;
};
/** the long soft evening shadow on the ground under whoever stands on the terrace */
export const softCards = (_id: number, _t: number, _cam: CamInfo): FxPlace[] => [];
