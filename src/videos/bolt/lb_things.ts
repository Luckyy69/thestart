// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: LIGHTNING, THUNDER, THE SUN, THE AIR (square people), the thermometer board, the boards, the counter, BOOM.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, LB_PAL, PL, TY, BEAT, Bolt, Thun, Sun, Air, Board, boltAt, thunAt, sunAt, airsAt, boardsAt, barAt, heatBoardAt, boomAt, shotAt, moodAt, at } from "./story";
import { P2, UM, rrect, thru, rgba, WHITE, inkScaled, lightOf, camOf, F } from "./lb_kit";
import { CamB, ndc, visH } from "./lb_cam";
import { mixH } from "./lb_skit";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number; pitch?: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241232", C = LB_PAL;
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
// ---------------------------------------------------------------- LIGHTNING (its middle = 0; .72 broad): one broad flat board with stepped zigzag sides and a blunt foot; hot pink behind, violet-white in front; square sunglasses
const BOARD: Q2 = [[-0.27, 0.35], [0.23, 0.35], [0.185, 0.17], [0.365, 0.17], [0.27, -0.09], [0.345, -0.09], [0.13, -0.36], [-0.14, -0.36], [-0.1, -0.17], [-0.32, -0.17], [-0.265, 0.06], [-0.365, 0.06]];
const drawBolt = (p: Pen, o: Bolt, lt: number) => {
  const Q = Z(BOARD), J = Z(BOARD.map(([x, y]) => [x * 0.84 - 0.003, y * 0.85 + 0.006])); p.g.lineJoin = "miter"; p.g.miterLimit = 3; fillV(p, Q, C.pink, C.pinkDk); rim(p, Q, lt, rgba("#ffd0ec", 0.7), 0.7); p.poly(Q, null, I * 1.05); p.g.lineJoin = "round";
  fillV(p, J, C.vio, C.vioDk); p.clip(J, () => { poly(p, [[-0.4, 0.4], [-0.1, 0.4], [-0.32, -0.4], [-0.6, -0.4]], rgba(WHITE, 0.35), 0); poly(p, [[0.12, -0.05], [0.4, -0.05], [0.4, -0.5], [-0.02, -0.5]], rgba("#8a5af0", 0.28), 0); });
  const gy = 0.125 - 0.105 * o.gl, ey = 0.135; // the eyes above the slid-down glasses
  if (o.gl > 0.12) for (const sd of [-1, 1]) eye(p, M(sd * 0.112), -M(ey), M(0.066), M(0.06), o.look, o.lid, "#c8a4ff", 5, 0.66);
  const br = 0.225 + 0.03 * o.brow; for (const sd of [-1, 1]) poly(p, [[sd * 0.05, br - 0.02 + 0.014 * (o.brow < 0 ? -1 : 0.2)], [sd * 0.18, br + 0.004 + (sd > 0 ? 0.02 * Math.max(0, o.brow) : 0)], [sd * 0.18, br + 0.036 + (sd > 0 ? 0.02 * Math.max(0, o.brow) : 0)], [sd * 0.05, br + 0.014 + 0.014 * (o.brow < 0 ? -1 : 0.2)]], C.pinkDk, 4.5);
  const g = p.g; g.save(); g.translate(0, -M(gy)); g.rotate(-o.glR); const w = 0.228, h = 0.066; rct(p, -w - 0.012, h * 0.35, w + 0.012, h + 0.012, "#241450", 5, 0.01);
  for (const sd of [-1, 1]) { const G = R(sd * 0.119 - 0.103, -h, sd * 0.119 + 0.103, h, 0.02, 6); fillV(p, G, "#3a1c78", "#120a34"); p.clip(G, () => { const x0 = sd * 0.119 - 0.103; poly(p, [[x0 - 0.02, -h], [x0 + 0.21, -h], [x0 + 0.21, -h + 0.034], [x0 - 0.02, -h + 0.034]], "#ff5ab0", 0); poly(p, [[x0 + 0.03, -h], [x0 + 0.07, -h], [x0 + 0.115, h], [x0 + 0.075, h]], rgba("#a8f0ff", 0.55), 0); if (o.glint > 0.02) { const u = -0.1 + 0.4 * o.glint; poly(p, [[x0 + u - 0.05, -h], [x0 + u + 0.03, -h], [x0 + u + 0.075, h], [x0 + u - 0.005, h]], rgba(WHITE, 0.9), 0); } }); p.poly(G, null, I); }
  g.restore(); mouthL(p, o.mouth, M(0.005), M(0.085 + (o.gl > 0.5 ? 0.022 : 0)), 0.74, 9);
};
// ---------------------------------------------------------------- THUNDER (the ground under his middle = 0; 1.5 broad): layered broad slabs with square ends and gently wavy long edges, two flat shoes, a tiny flat bowler hat
const wavy = (x0: number, x1: number, y0: number, y1: number, am: number, ph: number, r = 0.03): Q2 => { const q: Q2 = []; const n = 40; for (let i = 0; i <= n; i++) { const u = i / n; q.push([x0 + r + (x1 - x0 - 2 * r) * u, y1 + am * Math.sin(u * 9.5 + ph)]); } q.push([x1, y1 + am * Math.sin(9.5 + ph) - r], [x1, y0 + r]); for (let i = n; i >= 0; i--) { const u = i / n; q.push([x0 + r + (x1 - x0 - 2 * r) * u, y0 + am * 0.8 * Math.sin(u * 8 + ph + 1.3)]); } q.push([x0, y0 + r], [x0, y1 + am * Math.sin(ph) - r]); return q; };
const drawThunder = (p: Pen, o: Thun, lt: number) => {
  const g = p.g, d = o.dark;
  // the shoes: broad, low and flat, on two short square blocks
  for (const [sd, up] of [[-1, o.fR], [1, o.fL]] as [number, number][]) { const x = sd * 0.36, y = up; rct(p, x - 0.12, y + 0.06, x + 0.12, 0.26, C.navyDk); poly(p, [[x - 0.17 + sd * 0.03, y], [x - 0.17 + sd * 0.03, y + 0.075], [x - 0.15 + sd * 0.03, y + 0.095], [x + 0.15 + sd * 0.03, y + 0.095], [x + 0.17 + sd * 0.03, y + 0.075], [x + 0.17 + sd * 0.03, y]], "#f0503c"); rct(p, x - 0.17 + sd * 0.03, y - 0.002, x + 0.17 + sd * 0.03, y + 0.026, "#8a1c44", 4); rct(p, x - 0.12 + sd * 0.03, y + 0.07, x + 0.06 + sd * 0.03, y + 0.082, rgba("#ffd0b0", 0.7), 0); }
  g.save(); g.translate(0, -M(0.12)); g.scale(1, 1); g.translate(0, M(0.12));
  const bk = Z(wavy(-0.79, 0.73, 0.3, 0.9, 0.016, 2.2)); fillV(p, bk, C.navy, C.navyLo); p.poly(bk, null, I);
  const mn = Z(wavy(-0.72, 0.77, 0.14, 0.82, 0.018, 0.4)); fillV(p, mn, C.navyHi, C.navyDk);
  p.clip(mn, () => { const s1 = Z(wavy(-0.9, 0.9, 0.735, 1.0, 0.014, 0.9)); p.poly(s1, rgba("#c0d4ff", 0.5), 0); p.poly(Z(wavy(-0.9, 0.9, 0.0, 0.265, 0.018, 1.8)), rgba(C.navyLo, 0.55), 0); p.poly(Z(wavy(-0.9, 0.9, 0.0, 0.19, 0.014, 3.1)), rgba("#ff7ac0", 0.28), 0); for (const [x, y, w] of [[-0.52, 0.66, 0.13], [0.55, 0.42, 0.12]] as number[][]) p.poly(R(x - w, y - 0.014, x + w, y + 0.014, 0.004), rgba("#dce6ff", 0.4), 0); });
  rim(p, mn, lt, rgba("#ffd8e8", 0.6)); p.poly(mn, null, I * 1.05);
  for (const sd of [-1, 1]) rct(p, sd * 0.37 - 0.075, 0.345, sd * 0.37 + 0.075, 0.385, rgba("#ff7ab0", 0.35 + 0.35 * o.blush), 0, 0.018);
  if (o.mouth === "puff") for (const sd of [-1, 1]) { rct(p, sd * 0.3 - 0.1, 0.3, sd * 0.3 + 0.1, 0.42, rgba("#8aa8f4", 0.95), 5, 0.04); rct(p, sd * 0.3 - 0.06, 0.385, sd * 0.3 + 0.02, 0.4, rgba(WHITE, 0.6), 0, 0.004); }
  if (d > 0.01) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = rgba("#1e1048", 0.93 * d); g.fillRect(0, 0, 4096, 4096); g.restore(); }
  const hat = () => {
  g.save(); g.translate(M(0.34), -M(0.835 + o.hatY)); g.rotate(0.07 - o.hatR); const cr = R(-0.095, 0.0, 0.095, 0.1, 0.03, 6); fillV(p, cr, d > 0.5 ? "#2a1658" : "#ffb63a", d > 0.5 ? "#1e1048" : "#d8741c"); if (d <= 0.5) rct(p, -0.095, 0.0, 0.095, 0.034, "#8a1c50", 4); p.poly(cr, null, 5.5); rct(p, -0.15, -0.02, 0.15, 0.012, d > 0.5 ? "#2a1658" : "#f0982c", 5.5, 0.008); g.restore(); };
  if (d > 0.5) { hat(); if (o.lid < 0.9) for (const sd of [-1, 1]) { const x = sd * 0.23; poly(p, [[x - sd * 0.12, 0.5], [x + sd * 0.13, 0.62], [x + sd * 0.12, 0.5], [x - sd * 0.08, 0.455]], "#ffb43a", 5); } g.restore(); return; }
  for (const sd of [-1, 1]) eye(p, M(sd * 0.2), -M(0.545), M(0.108), M(0.118), o.look, o.lid, "#8aa4ee", 6, 0.62, o.happy);
  for (const sd of [-1, 1]) { const y = 0.725, w = o.worry, a: [number, number] = [sd * 0.11, y + 0.045 * w], b: [number, number] = [sd * 0.3, y - 0.03 * w]; poly(p, [[a[0], a[1] - 0.014], [b[0], b[1] - 0.014], [b[0], b[1] + 0.022], [a[0], a[1] + 0.022]], C.navyLo, 4); }
  mouthL(p, o.mouth, 0, -M(0.345), 1.0, 12);
  // the tiny flat bowler hat, a little to one side
  hat(); g.restore();
};
// ---------------------------------------------------------------- THE SUN (the middle of its foot = 0, radius 1): a broad half disc with flat square-ended rays
const drawSun = (p: Pen, o: Sun, lt: number) => {
  const n = 9, Q: Q2 = []; for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI; Q.push([Math.cos(a), Math.sin(a)]); } Q.push([-1, -0.12], [1, -0.12]);
  for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * Math.PI + 0.03 * Math.sin(o.ph * 0.18), w = 0.085, r1 = 1.24 + 0.05 * Math.sin(o.ph * 0.5 + i * 2.1) - 0.1 * o.hide, c = Math.cos(a), s = Math.sin(a), q: Q2 = [[0.98 * c + w * s, 0.98 * s - w * c], [r1 * c + w * 1.35 * s, r1 * s - w * 1.35 * c], [r1 * c - w * 1.35 * s, r1 * s + w * 1.35 * c], [0.98 * c - w * s, 0.98 * s + w * c]]; poly(p, q, i % 2 ? "#ff8a2c" : "#ffb42e", 4); }
  const q = Z(Q); fillV(p, q, "#ffd640", "#ff7a3a"); p.clip(q, () => { poly(p, [[-0.9, 0.5], [-0.3, 1.0], [-0.05, 1.0], [-0.85, 0.32]], rgba("#fff4b0", 0.55), 0); }); rim(p, q, lt, rgba("#fff0a0", 0.7), 1.2); p.poly(q, null, 4.5);
  const y = 0.52; for (const sd of [-1, 1]) { rct(p, sd * 0.56 - 0.11, 0.27, sd * 0.56 + 0.11, 0.335, rgba("#ff4a5a", 0.4 + 0.4 * o.blush), 0, 0.03); eye(p, M(sd * 0.27), -M(y), M(0.145), M(0.155), o.look, o.lid, "#ffa83a", 4.5, 0.62); const by = y + 0.21 + 0.035 * o.brow, w = o.blush; poly(p, [[sd * 0.13, by + 0.05 * w], [sd * 0.4, by - 0.03 * w], [sd * 0.4, by + 0.025 - 0.03 * w], [sd * 0.13, by + 0.03 + 0.05 * w]], "#a8401c", 3); }
  mouthL(p, o.mouth, 0, -M(0.24), 1.35, 9);
  // the sweat: flat square drops slide down the sides of the forehead, clear of the eyes
  if (o.sweat > 0) for (let i = 0; i < 6; i++) { const sd = i % 2 ? 1 : -1, u = ((o.sweat + i * 3.1) % 11) / 11; if (o.sweat < i * 1.6) continue; const x = sd * (0.6 + 0.09 * (i >> 1) + 0.1 * u), yy = 0.74 - 0.13 * (i >> 1) - 0.34 * u, k = Math.min(1, u * 5) * Math.min(1, (1 - u) * 4); if (k > 0.05) rct(p, x - 0.036 * k, yy - 0.045 * k, x + 0.036 * k, yy + 0.045 * k, "#5ad0f4", 3.5, 0.014); }
};
/** the cloud the ashamed sun pulls over itself: broad flat layered sheets with square ends */
const drawVeil = (p: Pen) => { const A = Z(wavy(-1.32, 1.2, 0.02, 0.36, 0.02, 0.6)); fillV(p, A, "#d8b0f0", "#8a5ac8"); p.poly(A, null, 5); const B0 = Z(wavy(-1.12, 1.42, -0.16, 0.2, 0.022, 2.6)); fillV(p, B0, "#b088e4", "#6a3cae"); p.poly(B0, null, 5); };
// ---------------------------------------------------------------- THE AIR (its middle = 0, side 1)
const heatC = (h: number): [string, string, string] => { const K: [number, string, string, string][] = [[0, "#5ac0f4", "#2478cc", "#3a98e0"], [0.14, "#5ae0c0", "#1ca894", "#2cc0a4"], [0.34, "#ffd84a", "#f0962c", "#f0a834"], [0.7, "#ff9440", "#e8482c", "#f0682e"], [1, "#ff5aa0", "#cc1f6a", "#e83a84"]]; let i = 0; while (i < K.length - 2 && h > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = Math.max(0, Math.min(1, (h - a[0]) / (b[0] - a[0]))); return [mixH(a[1], b[1], u), mixH(a[2], b[2], u), mixH(a[3], b[3], u)]; };
const drawAir = (p: Pen, o: Air, lt: number) => {
  const [a, b, l] = heatC(o.heat), pf = o.puff, bu = 0.045 * pf, q: Q2 = []; const S0 = 0.5, r = 0.09; for (const [cx, cy, a0] of [[S0 - r, S0 - r, 0], [-S0 + r, S0 - r, 90], [-S0 + r, -S0 + r, 180], [S0 - r, -S0 + r, 270]] as number[][]) for (let i = 0; i <= 6; i++) { const an = ((a0 + i * 15) * Math.PI) / 180; q.push([cx + r * Math.cos(an), cy + r * Math.sin(an)]); } const e = q.map(([x, y]): [number, number] => [x * (1 + bu * (1 - Math.min(1, ((y + 0.15) / 0.5) ** 2)) * 1.6), y]);
  const Q = Z(e); fillV(p, Q, a, b); p.clip(Q, () => { rct(p, -0.42, 0.37, 0.1, 0.42, rgba(WHITE, 0.55), 0, 0.02); rct(p, -0.6, -0.55, 0.6, -0.36, rgba("#5a1048", 0.18), 0); }); rim(p, Q, lt, rgba("#fff0d0", 0.55)); p.poly(Q, null, I * 1.5);
  for (const sd of [-1, 1]) { rct(p, sd * 0.33 - 0.085 - 0.02 * pf, -0.17 - 0.03 * pf, sd * 0.33 + 0.085 + 0.02 * pf, -0.08 + 0.03 * pf, rgba("#ff3a5a", 0.35 + 0.35 * pf), 0, 0.03); eye(p, M(sd * 0.185), -M(0.1), M(0.115), M(0.13), o.look, o.lid, l, I * 1.2, 0.6); const h = o.heat; poly(p, [[sd * 0.1, 0.275 + 0.05 * h], [sd * 0.27, 0.285 - 0.02 * h], [sd * 0.27, 0.315 - 0.02 * h], [sd * 0.1, 0.305 + 0.05 * h]], mixH(b, "#200830", 0.55), 0); }
  mouthL(p, o.mouth, 0, M(0.17), 1.15, 15);
  if (o.sweat > 0) for (let i = 0; i < 4; i++) { const sd = i % 2 ? 1 : -1, u = ((o.sweat + i * 4.3) % 13) / 13; if (o.sweat < 5 + i * 3) continue; const x = sd * (0.395 + 0.02 * (i >> 1)), y = 0.36 - 0.5 * u, k = Math.min(1, u * 5) * Math.min(1, (1 - u) * 4); if (k > 0.05) rct(p, x - 0.03 * k, y - 0.04 * k, x + 0.03 * k, y + 0.04 * k, "#aef0ff", 6, 0.014); }
};
// ---------------------------------------------------------------- THE BOARDS
const STY: Record<Board["style"], [string, string, string, string]> = { gold: ["#ffd23a", "#f08a1e", "#7a1a50", "#fff0c0"], teal: ["#1ca49c", "#0d5a74", "#ffffff", "#ffd23a"], rasp: ["#ee3f6e", "#a81a58", "#ffffff", "#ffd23a"], sky: ["#3ab4f0", "#1a66b8", "#ffffff", "#ffe08a"], orange: ["#ff9a34", "#e2561e", "#3a1040", "#ffe4a0"] };
const drawBoard = (p: Pen, o: Board, lt: number) => {
  const [a, b, t, fr] = STY[o.style], { w, h } = o; if (o.feet) for (const [sd, up] of [[-1, o.feet[0]], [1, o.feet[1]]] as [number, number][]) { const x = sd * w * 0.5, y = -h - 0.085 + up; rct(p, x - 0.05, y + 0.03, x + 0.05, -h + 0.02, "#7a2a50", 5); poly(p, [[x - 0.09 + 0.02, y], [x - 0.09 + 0.02, y + 0.05], [x + 0.09 + 0.02, y + 0.05], [x + 0.1 + 0.02, y]], "#1c9aa4", 5); }
  const e = Math.min(0.026, h * 0.13); rct(p, -w - e, -h - e, w + e, h + e, fr, I, e * 0.7); const q = R(-w, -h, w, h, 0.008); fillV(p, q, a, b); p.clip(q, () => { rct(p, -w + e * 0.5, h - e * 1.6, w - e * 0.5, h - e, rgba(WHITE, 0.45), 0); poly(p, [[-w, -h], [w, -h], [w, -h + h * 0.22], [-w, -h + h * 0.22]], rgba("#5a0a50", 0.14), 0); }); rim(p, q, lt, rgba("#fff4d0", 0.4), 0.7); p.poly(q, null, 5);
  if (o.eyes) { for (const sd of [-1, 1]) { eye(p, M(sd * 0.115), -M(h * 0.45), M(0.066), M(0.06), o.eyes.look, o.eyes.lid, "#f07a28", 5, 0.66); const y = h * 0.45 + 0.082 + 0.012 * o.eyes.brow; poly(p, [[sd * 0.05, y - 0.022 * o.eyes.brow], [sd * 0.18, y + 0.012], [sd * 0.18, y + 0.03], [sd * 0.05, y + 0.018 - 0.022 * o.eyes.brow]], "#7a1a30", 3); } txt(p, o.text, 0, -h * 0.42, o.size, t, w * 1.86); return; }
  if (o.sub) { txt(p, o.text, 0, h * 0.34, o.size, t, w * 1.86); txt(p, o.sub, 0, -h * 0.5, o.size * 0.5, "#a81a58", w * 1.86); return; }
  txt(p, o.text, 0, 0, o.size, t, w * 1.86);
};
/** THE THERMOMETER BOARD (its middle = 0): two fat square-ended bars; the second runs almost the whole board */
export const HB = { w: 1.24, h: 0.37, x0: -1.14, L: 2.24 };
const drawHeat = (p: Pen, sun: number, bolt: number, lt: number) => {
  const { w, h, x0, L } = HB; rct(p, -w - 0.03, -h - 0.03, w + 0.03, h + 0.03, "#ffd23a", I, 0.02); const q = R(-w, -h, w, h, 0.01); fillV(p, q, "#2a1a66", "#180c40"); rim(p, q, lt, rgba("#ff9ad0", 0.4), 0.7); p.poly(q, null, 5);
  for (const [y, k, a, b] of [[0.085, sun, "#ffb42e", "#f0641e"], [-0.29, bolt, "#ff5ab4", "#c01c80"]] as [number, number, string, string][]) { rct(p, x0, y, x0 + L, y + 0.16, "#3c2a86", 4); if (k > 0.01) { const Q = R(x0, y, x0 + L * Math.min(1.02, k), y + 0.16, 0.004); fillV(p, Q, a, b); rct(p, x0 + 0.02, y + 0.125, x0 + L * k - 0.02, y + 0.14, rgba(WHITE, 0.5), 0); p.poly(Q, null, 5); } }
  txt(p, "SUN", x0, 0.3, 0.145, "#ffd23a", 0.8, 0, "left"); if (sun > 0.1) txt(p, `${Math.min(5500, Math.round((5500 * Math.min(1, sun / 0.196)) / 100) * 100).toLocaleString("en-US")}°C`, x0 + L * 0.225 + 0.02, 0.165, 0.2, "#ffffff", 1.2, 0, "left");
  txt(p, "LIGHTNING", x0, -0.072, 0.145, "#ff9ad4", 1.2, 0, "left"); if (bolt > 0.35) txt(p, `${Math.min(28000, Math.round((28000 * Math.min(1, bolt)) / 1000) * 1000).toLocaleString("en-US")}°C`, x0 + 0.92, -0.215, 0.21, "#ffffff", 1.6, 0.035, "left");
};
// ---------------------------------------------------------------- THE COUNTER (the middle of its top edge = 0): a wooden top, a plain dark-teal front (the words stand there), painted weather tiles below
const drawCounter = (p: Pen, lt: number, v: number) => {
  const w = 1.75, Q = R(-w, -1.7, w, -0.055, 0.001); fillV(p, Q, v ? "#8a2a5c" : C.teal, v ? "#4a1650" : C.tealDk); p.poly(Q, null, I); rct(p, -w, -0.1, w, -0.055, rgba("#06203a", 0.45), 0);
  const u = 0.3; for (let i = -6; i <= 6; i++) { const x = i * u, k = ((i % 4) + 4) % 4, B0 = ["#f0503c", "#2ea4ea", "#ffc22a", "#8a5af0"][k]; rct(p, x - 0.132, -0.5, x + 0.132, -0.29, B0, 5, 0.01); rct(p, x - 0.115, -0.32, x + 0.115, -0.308, rgba(WHITE, 0.4), 0);
    if (k === 0) { rct(p, x - 0.06, -0.44, x + 0.06, -0.36, "#ffd23a", 4, 0.008); for (const sd of [-1, 1]) rct(p, x + sd * 0.088 - 0.014, -0.415, x + sd * 0.088 + 0.014, -0.385, "#ffd23a", 0); } else if (k === 1) { p.poly(Z(wavy(x - 0.09, x + 0.07, -0.41, -0.36, 0.005, i, 0.008)), "#ffffff", 4); p.poly(Z(wavy(x - 0.06, x + 0.1, -0.445, -0.4, 0.005, i + 1, 0.008)), "#cfe8ff", 4); } else if (k === 2) { const s = 0.17; poly(p, BOARD.map(([a, b]) => [x + a * s * 1.15, -0.4 + b * s]), "#ff3f9c", 4); } else for (const [a, b] of [[-0.06, -0.37], [0.05, -0.39], [-0.02, -0.43]]) rct(p, x + a - 0.018, b - 0.02, x + a + 0.018, b + 0.02, "#7ae0ff", 3.5, 0.006); }
  for (let i = -14; i <= 14; i++) rct(p, i * 0.13 - 0.05, -0.62, i * 0.13 + 0.05, -0.56, i % 2 ? "#ffc22a" : "#f0503c", 4); rct(p, -w, -1.7, w, -0.68, v ? "#3a1048" : "#062e48", 5); for (let i = -6; i <= 6; i++) rct(p, i * 0.3 - 0.12, -0.92, i * 0.3 + 0.12, -0.74, v ? "#6a2060" : "#0d5468", 4, 0.01);
  const T0 = R(-w, -0.055, w, 0.0, 0.004); fillV(p, T0, C.wood, C.woodDk); rct(p, -w, -0.016, w, -0.004, "#ffb870", 0); for (let i = -4; i <= 4; i++) rct(p, i * 0.42 + 0.1, -0.04, i * 0.42 + 0.3, -0.032, rgba("#5a2018", 0.6), 0); p.poly(T0, null, I); void lt;
};
/** DEPARTURES: both brothers leave at the same moment (its middle = 0) */
const drawDepart = (p: Pen, lt: number, on: number) => { const w = 0.92, h = 0.3; rct(p, -w - 0.03, -h - 0.03, w + 0.03, h + 0.03, "#ffd23a", I, 0.02); const q = R(-w, -h, w, h, 0.01); fillV(p, q, "#2a1a66", "#180c40"); rim(p, q, lt, rgba("#ff9ad0", 0.4), 0.7); p.poly(q, null, 5);
  [["LIGHTNING", "12:00", "#ff9ad4"], ["THUNDER", "12:00", "#9ab8ff"]].forEach(([a, b, c], i) => { const y = 0.145 - 0.29 * i; rct(p, -w + 0.05, y - 0.115, w - 0.05, y + 0.115, "#3c2a86", 4, 0.006); txt(p, a, -w + 0.1, y, 0.2, c, 1.1, 0, "left"); rct(p, 0.36, y - 0.1, w - 0.07, y + 0.1, on ? "#ffd23a" : "#5a48b0", 4, 0.006); txt(p, b, 0.605, y, 0.18, on ? "#7a1a50" : "#ffffff", 0.45); }); };
const drawBoom = (p: Pen) => { const g = p.g; g.save(); g.transform(1, -0.05, 0, 1, 0, 0); txt(p, "BOOM!", 0.02, -0.03, 0.5, "#8a1c50", 1.52, 0.16); txt(p, "BOOM!", 0, 0, 0.5, "#ffd23a", 1.52, 0.09); g.restore(); };

const infoOf = (o: unknown, n = 100) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, n) : v));
const sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
/** [colour variant, in front of (0.3) or behind (-0.06) whoever stands there, how much bigger it is painted (the plain band under the words stays free in the wide shots)] */
const COUNTER: Record<number, [number, number, number]> = { 1: [0, 0.3, 1], 7: [0, 0.3, 1.12], 8: [0, 0.3, 1.8], 13: [1, -0.06, 1.42], 15: [0, 0.3, 1.16], 16: [0, 0.42, 1.72], 17: [0, 0.3, 1] };
export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = Math.round(t * 3e4) / 1e3, B = camOf(id, F(t), cam), lt = lightOf(cam), pl = PL[shotAt(f).place], P = (x: number, y: number, z = 0): V3 => at(pl, x, y, z);
  const ct = COUNTER[id]; if (ct) { const [A, r0] = far(B, P(0, TY, 0), ct[1]), r = r0 * ct[2]; card(out, B, "counter" + ct[0], A, [-1.75, -1.7, 1.75, 0.02], 0, r, (p) => drawCounter(p, lt, ct[0]), 1); }
  const s = sunAt(f); if (s) { const { p: X, s: k, sq, ...r } = s; card(out, B, `sun|${infoOf(r, 40)}|${rk(sq)}`, X, [-1.36, -0.16, 1.36, 1.36], 0, k, (p) => sqz(p, sq, () => drawSun(p, s, lt)), 1.2); if (s.hide > 0.01) card(out, B, "veil", at(X, 3.4 * (1 - s.hide), 0.17, 0.15), [-1.5, -0.26, 1.5, 0.46], 0.01 * Math.sin(f * 0.4), k * 0.98, (p) => drawVeil(p), 1.2); }
  const hb = heatBoardAt(f); if (hb) { const [a, b] = barAt(f); card(out, B, `heat|${rk(a)}|${rk(b)}`, P(0, 0.02 + hb.y, 0.6), [-1.32, -0.44, 1.32, 0.44], hb.roll, 0.93, (p) => drawHeat(p, a, b, lt)); }
  const th = thunAt(f); if (th) { const { p: X, s: k, roll, hop, sq, ...r } = th; card(out, B, `thun|${infoOf(r, 40)}|${rk(sq, 120)}`, at(X, 0, hop * k, 0), [-1.0, -0.08, 1.0, 1.32], roll, k, (p) => sqz(p, sq, () => drawThunder(p, th, lt)), 1.05); }
  const b = boltAt(f); if (b) { const { p: X, s: k, roll, sq, ...r } = b; card(out, B, `bolt|${infoOf(r, 40)}|${rk(sq, 120)}`, X, [-0.52, -0.5, 0.52, 0.5], roll, k, (p) => sqz(p, sq, () => drawBolt(p, b, lt)), 0.95); }
  for (const a of airsAt(f)) { const { p: X, s: k, roll, sq, i, sweat, ...r } = a; card(out, B, `air|${infoOf({ ...r, sweat: sweat > 0 ? sweat : 0 }, 25)}|${rk(sq, 100)}`, X, [-0.64, -0.6, 0.64, 0.6], roll, k, (p) => sqz(p, sq, () => drawAir(p, a, lt)), 0.8); void i; }
  for (const q of boardsAt(f)) { const { w, h, feet, eyes, pitch } = q, low = feet ? 0.14 : 0; card(out, B, `board|${q.id}|${infoOf([feet, eyes], 60)}`, pitch !== undefined ? at(q.p, 0, -h, 0) : q.p, pitch !== undefined ? [-w - 0.06, -0.06, w + 0.06, 2 * h + 0.06] : [-w - 0.06, -h - 0.06 - low, w + 0.06, h + 0.1], q.roll, q.s, (p) => { if (pitch !== undefined) { p.g.save(); p.g.translate(0, -M(h)); drawBoard(p, q, lt); p.g.restore(); } else drawBoard(p, q, lt); }, 1, 0, pitch ?? 0); }
  if (id === 9) card(out, B, "depart" + (f >= BEAT.jump ? 1 : 0), P(0, 3.0 + 0.006 * Math.sin(f * 0.3), -0.7), [-1.0, -0.38, 1.0, 0.38], 0.012 * Math.sin(f * 0.21), 1, (p) => drawDepart(p, lt, f >= BEAT.jump ? 1 : 0));
  const bo = boomAt(f); if (bo > 0.02) card(out, B, "boom", P(0, 1.86, -0.2), [-0.92, -0.42, 0.92, 0.42], 0.015 * Math.sin(f * 0.9), bo, (p) => drawBoom(p), 1);
  void BEAT; void moodAt; return out;
};
/** the soft long shadow on the ground under whoever stands on the road */
export const softCards = (_id: number, t: number, _cam: CamInfo): FxPlace[] => { const f = Math.round(t * 3e4) / 1e3, id = shotAt(f).id, out: FxPlace[] = [], o = id === 14 || id === 11 || id === 10 ? thunAt(f) : null; if (o) out.push({ key: "racesh", cw: 256, ch: 256, soft: true, flat: true, draw: (p) => { const g = p.g; g.filter = "blur(10px)"; g.fillStyle = "rgba(60,12,70,0.55)"; g.beginPath(); g.roundRect(28, 28, 200, 200, 40); g.fill(); g.filter = "none"; }, x: o.p[0], y: 0.035, z: o.p[2] + 0.35, w: o.s * 1.7 * (1 - 0.3 * Math.min(1, o.hop)), h: o.s * 1.1 }); return out; };
