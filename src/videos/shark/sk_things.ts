// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: THE SHARK, THE TREES, THE DINOSAURS, the bare planet, the boards, the counter, the whistled notes.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, SK_PAL, PL, TY, Shark, Tree, Dino, Board, sharkAt, treesAt, dinosAt, boardsAt, globeAt, notesAt, diveAt, shotAt, at } from "./story";
import { P2, UM, rrect, thru, rgba, WHITE, inkScaled, lightOf, camOf, F } from "./sk_kit";
import { CamB, ndc, visH } from "./sk_cam";
import { mixH } from "./sk_skit";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number; pitch?: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241232", C = SK_PAL;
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
// ---------------------------------------------------------------- THE SHARK (his middle = 0, 1.7 long, he swims to the right): one broad, low, boxy slab with a flat belly and a square snout; angular flat fins; a tiny flat cap
const BODY: Q2 = [[0.665, 0.2], [0.7, 0.165], [0.7, -0.13], [0.665, -0.2], [0.58, -0.245], [-0.12, -0.255], [-0.44, -0.19], [-0.66, -0.095], [-0.66, 0.1], [-0.42, 0.19], [-0.05, 0.25], [0.6, 0.245]];
const drawShark = (p: Pen, o: Shark, lt: number) => {
  const g = p.g; if (o.dir < 0) g.scale(-1, 1); const L = o.dir < 0 ? Math.PI - lt : lt, w = 1 - 0.1 * Math.abs(o.tw), y = 0.05 * o.tw;
  // the tail: one broad angular plane; the fin on his back
  const tail: Q2 = [[-0.6, 0.12], [-0.6 - 0.22 * w, 0.29 + y], [-0.6 - 0.4 * w, 0.31 + y], [-0.6 - 0.33 * w, 0.04 + y * 0.8], [-0.6 - 0.39 * w, -0.21 + y], [-0.6 - 0.21 * w, -0.2 + y], [-0.6, -0.11]], tq = Z(tail);
  fillV(p, tq, C.slate, C.slateLo); p.clip(tq, () => poly(p, [[-0.6 - 0.4 * w, 0.31 + y], [-0.6 - 0.22 * w, 0.29 + y], [-0.6, 0.12], [-0.6, 0.06], [-0.6 - 0.25 * w, 0.21 + y]], rgba(C.slateHi, 0.5), 0)); p.poly(tq, null, I);
  const fin = Z([[-0.02, 0.23], [-0.15, 0.355], [-0.36, 0.355], [-0.34, 0.19]]); fillV(p, fin, C.slate, C.slateDk); p.clip(fin, () => poly(p, [[-0.15, 0.36], [-0.36, 0.36], [-0.36, 0.325], [-0.12, 0.325]], rgba(C.slateHi, 0.7), 0)); p.poly(fin, null, I);
  const Q = Z(BODY); fillV(p, Q, "#7ca2d0", C.slateDk);
  p.clip(Q, () => { poly(p, [[0.8, -0.072], [0.12, -0.075], [0.04, -0.13], [-0.3, -0.13], [-0.7, -0.05], [-0.7, -0.3], [0.8, -0.3]], C.belly, 0); poly(p, [[0.8, -0.205], [-0.7, -0.205], [-0.7, -0.3], [0.8, -0.3]], "#86aed2", 0); poly(p, [[0.8, 0.215], [0.55, 0.2], [-0.05, 0.2], [-0.45, 0.14], [-0.7, 0.07], [-0.7, 0.3], [0.8, 0.3]], rgba(C.slateHi, 0.42), 0);
    for (const [x, yy, q] of [[-0.44, 0.06, 0.07], [-0.3, 0.12, 0.05], [-0.5, -0.02, 0.05]] as number[][]) rct(p, x - q, yy - 0.01, x + q, yy + 0.01, rgba(C.slateHi, 0.4), 0, 0.003); });
  p.stroke(Z([[0.695, -0.072], [0.12, -0.075], [0.04, -0.13], [-0.3, -0.13], [-0.655, -0.052]]), 4, rgba(C.slateLo, 0.55)); rim(p, Q, L, rgba("#fff0d8", 0.55)); p.poly(Q, null, I * 1.05);
  for (let i = 0; i < 3; i++) { const x = -0.03 - 0.055 * i; poly(p, [[x, 0.09], [x + 0.022, 0.09], [x - 0.004, -0.06], [x - 0.026, -0.06]], C.slateLo, 0); }
  // the flat side fin
  const sf = Z([[0.0, -0.17], [-0.12, -0.35], [-0.35, -0.35], [-0.23, -0.15]]); fillV(p, sf, C.slate, C.slateLo); p.clip(sf, () => poly(p, [[0.02, -0.17], [-0.24, -0.15], [-0.255, -0.185], [0.02, -0.205]], rgba(C.slateHi, 0.5), 0)); p.poly(sf, null, I);
  // the face
  const ey = 0.075; for (const [x, lid, k, bw] of [[0.2, o.lid2, 1, o.brow2], [0.51, o.lid, 1, o.brow]] as number[][]) {
    rct(p, x - 0.06, -0.065, x + 0.06, -0.035, rgba("#ff8aa4", 0.1 + 0.3 * o.blush), 0, 0.018); p.stroke(thru([M(x - 0.075), -M(ey - 0.1)], [M(x), -M(ey - 0.118)], [M(x + 0.075), -M(ey - 0.1)], 10), 4, rgba(C.slateLo, 0.6));
    eye(p, M(x), -M(ey), M(0.092 * k), M(0.082 * k), o.look, lid, "#8fb0d8", I, 0.62);
    const b = ey + 0.098 + 0.075 * bw, t = 0.022 * bw; poly(p, [[x - 0.1, b - 0.008 - t * 0.4], [x + 0.1, b - 0.008 + t * 0.2], [x + 0.092, b + 0.034 + t], [x - 0.092, b + 0.03 + t * 0.5]], "#dbe8f6", 4.5); }
  const zz: P2[] = []; for (let i = 0; i <= 10; i++) zz.push([M(0.14 + 0.05 * i), M(0.137 + (i % 2 ? 0.016 : -0.016))]); p.g.lineJoin = "miter"; p.stroke(zz, 9.5, INK); p.g.lineJoin = "round"; p.stroke(Z([[0.122, -0.105], [0.14, -0.12]]), 7.5, INK);
  // the tiny flat cap
  g.save(); g.translate(M(0.115), -M(0.24 + o.hat)); g.rotate(-0.04); const cp: Q2 = [[-0.17, 0], [-0.185, 0.045], [-0.13, 0.098], [0.1, 0.108], [0.2, 0.05], [0.21, 0.0]], cq = Z(cp); fillV(p, cq, C.tweed, C.tweedDk); p.clip(cq, () => { for (let i = -4; i < 6; i++) poly(p, [[i * 0.05, 0], [i * 0.05 + 0.012, 0], [i * 0.05 + 0.03, 0.12], [i * 0.05 + 0.018, 0.12]], rgba("#ffe0a0", 0.35), 0); rct(p, -0.3, 0.035, 0.3, 0.048, rgba("#7a3a18", 0.4), 0); }); p.poly(cq, null, 5.5); poly(p, [[0.1, -0.008], [0.1, 0.03], [0.24, 0.026], [0.29, -0.004], [0.28, -0.014]], C.tweedDk, 5); rct(p, -0.045, 0.1, 0.03, 0.122, C.tweedDk, 4, 0.004); g.restore();
};
// ---------------------------------------------------------------- A TREE (the ground under it = 0, 1.2 broad, 1 high): a broad flat crown of angular planes on a short, very broad trunk
const TV: [string, string, string, string][] = [["#5ecf5a", "#1f8a52", "#2fa85a", "#a0f078"], ["#3ec49a", "#16707c", "#239c8c", "#90f0c8"], ["#a8d63c", "#4a8c30", "#74b434", "#e0f884"], ["#8ce04c", "#2c9a50", "#5cc048", "#d4fa8a"]];
const plane = (x0: number, x1: number, y0: number, y1: number, c: number, ph: number): Q2 => { const q: Q2 = [], n = 24, a = 0.01; for (let i = 0; i <= n; i++) { const u = i / n; q.push([x0 + c + (x1 - x0 - 2 * c) * u, y1 + a * Math.sin(u * 8 + ph)]); } q.push([x1, y0 + (y1 - y0) * 0.42]); q.push([x1 - c * 0.45, y0]); for (let i = n; i >= 0; i--) { const u = i / n; q.push([x0 + c * 0.45 + (x1 - x0 - c * 0.9) * u, y0 + a * Math.sin(u * 7 + ph + 2)]); } q.push([x0, y0 + (y1 - y0) * 0.36]); return q; };
const drawTree = (p: Pen, o: Tree, lt: number) => {
  const [a, b, m, hi] = TV[o.v], g = p.g, fl = o.flap;
  const tk = Z([[-0.3, 0], [-0.2, 0.09], [-0.19, 0.3], [0.19, 0.3], [0.2, 0.09], [0.3, 0]]); fillV(p, tk, "#7c4430", "#b8743c"); p.clip(tk, () => { rct(p, -0.4, 0.2, 0.4, 0.34, rgba("#4a1a4a", 0.45), 0); for (const [x, y] of [[-0.1, 0.09], [0.06, 0.13], [0.0, 0.04]]) rct(p, x - 0.05, y, x + 0.05, y + 0.014, rgba("#ffc8a0", 0.5), 0); }); p.poly(tk, null, I);
  const lay = (q: Q2, c0: string, c1: string, k = 0.14) => { const Q = Z(q); let y1 = -1e9; q.forEach(([, y]) => (y1 = Math.max(y1, y))); fillV(p, Q, c0, c1); p.clip(Q, () => { rct(p, -0.9, y1 - 0.045 - k * 0.1, 0.9, y1 + 0.02, rgba(hi, 0.75), 0); for (let i = 0; i < 5; i++) { const x = -0.44 + 0.2 * i + 0.03 * Math.sin(i * 4); poly(p, [[x, y1 - 0.085], [x + 0.07, y1 - 0.085], [x + 0.055, y1 - 0.105], [x + 0.012, y1 - 0.105]], rgba(hi, 0.4), 0); } }); rim(p, Q, lt, rgba("#fff8c0", 0.5)); p.poly(Q, null, I); };
  lay(plane(-0.31, 0.35, 0.72, 0.98, 0.07, 1).map(([x, y]): [number, number] => [x + 0.012 * fl, y]), a, b); lay(plane(-0.5, 0.47, 0.54, 0.82, 0.08, 2.4).map(([x, y]): [number, number] => [x + 0.006 * fl, y]), mixH(a, m, 0.4), b);
  // the broad leaf at his side: it droops
  g.save(); if (o.flip) g.scale(-1, 1); g.translate(M(0.5), -M(0.42)); g.rotate(1.05 * o.droop - 0.07 * fl * (1 - o.droop)); const lf = Z([[-0.06, -0.075], [0.1, -0.09], [0.2, -0.02], [0.19, 0.045], [0.08, 0.085], [-0.06, 0.075]]); fillV(p, lf, m, b); p.poly(lf, null, I); p.stroke(Z([[0, 0], [0.19, 0.008]]), 5, rgba(hi, 0.8)); g.restore();
  lay(plane(-0.6, 0.58, 0.2, 0.66, 0.09, 0.3), a, mixH(b, m, 0.35));
  const y = 0.455; for (const sd of [-1, 1]) { rct(p, sd * 0.3 - 0.065, 0.3, sd * 0.3 + 0.065, 0.345, rgba("#ff6a7a", 0.3 + 0.4 * o.blush), 0, 0.02); eye(p, M(sd * 0.155), -M(y), M(0.09), M(0.098), o.look, o.lid, mixH(a, "#ffffff", 0.2), I, 0.62); const by = y + 0.115 + 0.02 * o.brow; poly(p, [[sd * 0.08, by + 0.018 * o.brow], [sd * 0.22, by - 0.012 * o.brow], [sd * 0.22, by + 0.022 - 0.012 * o.brow], [sd * 0.08, by + 0.024 + 0.018 * o.brow]], "#14503c", 3); }
  mouthL(p, o.mouth, 0, -M(0.295), 0.86, 10);
  if (o.sweat > 0) for (let i = 0; i < 2; i++) { const u = ((o.sweat + i * 7) % 15) / 15, x = i ? 0.4 : -0.42, yy = 0.56 - 0.2 * u, k = Math.min(1, u * 5) * Math.min(1, (1 - u) * 4); if (o.sweat < i * 7 || k < 0.4) continue; rct(p, x - 0.024 * k, yy - 0.034 * k, x + 0.024 * k, yy + 0.034 * k, "#aef0ff", 4.5, 0.012); }
};
// ---------------------------------------------------------------- THE DINOSAURS (the ground under them = 0, 1.6 long, 1 high, heading right): broad low boxes on four square feet; kind 0 = a square collar and short blunt horns, 1 = broad plates on the back
const DV: { a: string; b: string; belly: string; x: string; x2: string; lid: string }[] = [{ a: "#ff8a4c", b: "#c43c4c", belly: "#ffd08a", x: "#1fb0a8", x2: "#0c6c80", lid: "#ff9c68" }, { a: "#a878f0", b: "#5c34b0", belly: "#dcb8ff", x: "#ffc83a", x2: "#ec7a2c", lid: "#b890f4" }, { a: "#ffd23a", b: "#e08a2c", belly: "#fff0a8", x: "#e8407c", x2: "#9c1c64", lid: "#ffdc60" }];
const drawDino = (p: Pen, o: Dino, lt: number) => {
  const c = DV[o.v % 3], g = p.g; if (o.dir < 0) g.scale(-1, 1); const L = o.dir < 0 ? Math.PI - lt : lt;
  g.save(); g.translate(-M(0.52), -M(0.4)); g.rotate(-0.24 * o.tail); const tl = Z(o.kind ? [[0.05, 0.16], [-0.24, 0.12], [-0.24, 0.17], [-0.46, 0.17], [-0.46, -0.06], [-0.24, -0.06], [-0.24, -0.02], [0.05, -0.14]] : [[0.05, 0.2], [-0.42, 0.16], [-0.47, 0.06], [0.05, -0.14]]); fillV(p, tl, c.a, c.b); if (o.kind) { p.clip(tl, () => rct(p, -0.6, -0.2, -0.24, 0.4, c.x, 4)); } p.poly(tl, null, I); g.restore();
  for (const [x, k, back] of [[-0.42, 0, 1], [0.06, 1, 1], [-0.26, 1, 0], [0.22, 0, 0]] as number[][]) { const up = 0.09 * Math.max(0, Math.sin(o.ph * 2 + k * Math.PI)); rct(p, x - 0.085, up, x + 0.085, 0.34, back ? c.b : c.a, I, 0.01); rct(p, x - 0.085, up, x + 0.085, up + 0.055, c.x2, 5, 0.006); }
  if (o.kind) [-0.5, -0.27, -0.04].forEach((x, i) => { const h = [0.14, 0.2, 0.16][i], q = Z([[x - 0.11, 0.66], [x - 0.085, 0.72 + h * 0.8], [x - 0.02, 0.72 + h], [x + 0.06, 0.72 + h * 0.85], [x + 0.115, 0.66]]); fillV(p, q, c.x, c.x2); p.poly(q, null, I); });
  const bd = R(-0.64, 0.2, 0.32, 0.74, 0.05); fillV(p, bd, c.a, c.b); p.clip(bd, () => { rct(p, -0.8, 0.16, 0.5, 0.31, c.belly, 0); rct(p, -0.6, 0.66, 0.3, 0.7, rgba(WHITE, 0.35), 0); for (const [x, y] of [[-0.5, 0.52], [-0.3, 0.44], [-0.36, 0.58], [-0.12, 0.5]]) rct(p, x - 0.045, y - 0.03, x + 0.045, y + 0.03, rgba(c.x, 0.75), 0, 0.006); }); rim(p, bd, L, rgba("#fff0c8", 0.5)); p.poly(bd, null, I * 1.05);
  if (!o.kind) { const fr = Z([[0.02, 0.3], [-0.09, 0.5], [-0.09, 0.86], [0.0, 0.96], [0.42, 1.0], [0.62, 0.93], [0.68, 0.6], [0.62, 0.3]]); fillV(p, fr, c.x, c.x2); p.clip(fr, () => { for (const [x, y] of [[-0.02, 0.56], [-0.02, 0.74], [0.08, 0.89], [0.27, 0.92], [0.47, 0.91]]) rct(p, x - 0.036, y - 0.03, x + 0.036, y + 0.03, "#ffe08a", 4, 0.006); }); p.poly(fr, null, I); }
  const y0 = 0.24, y1 = o.kind ? 0.74 : 0.8, hd = R(0.06, y0, 0.64, y1, 0.06); fillV(p, hd, mixH(c.a, "#ffffff", 0.12), c.a); p.clip(hd, () => { rct(p, 0, y0 - 0.02, 0.7, y0 + 0.1, c.belly, 0); rct(p, 0.1, y1 - 0.06, 0.6, y1 - 0.03, rgba(WHITE, 0.4), 0); }); rim(p, hd, L, rgba("#fff0c8", 0.5)); p.poly(hd, null, I * 1.05);
  if (!o.kind) for (const [x, y] of [[0.17, y1 - 0.01], [0.53, y1 - 0.01]]) poly(p, [[x - 0.062, y], [x - 0.02, y + 0.085], [x + 0.03, y + 0.085], [x + 0.062, y]], "#fff0c0", I);
  const ey = y1 - 0.2; for (const x of [0.215, 0.485]) { rct(p, x - 0.055, ey - 0.17, x + 0.055, ey - 0.13, rgba("#ff4a6a", 0.4), 0, 0.016); eye(p, M(x), -M(ey), M(0.085), M(0.095), o.look, o.lid, c.lid, I, 0.62, o.happy); const by = ey + 0.108 + 0.018 * o.brow, sd = x < 0.35 ? -1 : 1; poly(p, [[x - sd * 0.07, by + 0.014 * o.brow], [x + sd * 0.07, by - 0.008], [x + sd * 0.07, by + 0.02], [x - sd * 0.07, by + 0.026 + 0.014 * o.brow]], c.x2, 3); }
  mouthL(p, o.mouth, M(0.35), -M(y0 + 0.095), 0.95, 11);
  if (o.dark > 0.01) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = rgba("#2c1458", o.dark); g.fillRect(0, 0, 4096, 4096); g.restore(); }
};
// ---------------------------------------------------------------- THE BOARDS
const STY: Record<Board["style"], [string, string, string, string]> = { gold: ["#ffd23a", "#f08a1e", "#7a1a50", "#fff0c0"], teal: ["#1ca49c", "#0d5a74", "#ffffff", "#ffd23a"], rasp: ["#ee3f6e", "#a81a58", "#ffffff", "#ffd23a"], sky: ["#3ab4f0", "#1a66b8", "#ffffff", "#ffe08a"], orange: ["#ff9a34", "#e2561e", "#3a1040", "#ffe4a0"], navy: ["#2a2a88", "#14164c", "#ffffff", "#ff6a5a"] };
const drawBoard = (p: Pen, o: Board, lt: number) => {
  const [a, b, t, fr] = STY[o.style], { w, h } = o; if (o.feet) for (const sd of [-1, 1]) { const x = sd * w * 0.62; rct(p, x - 0.075, -h - o.feet, x + 0.075, -h + 0.02, "#7a2a50", 5); rct(p, x - 0.11, -h - o.feet, x + 0.11, -h - o.feet + Math.min(0.035, o.feet * 0.5), "#4a1a4a", 5); }
  const e = Math.min(0.026, h * 0.13); rct(p, -w - e, -h - e, w + e, h + e, fr, I, e * 0.7); const q = R(-w, -h, w, h, 0.008); fillV(p, q, a, b); p.clip(q, () => { rct(p, -w + e * 0.5, h - e * 1.6, w - e * 0.5, h - e, rgba(WHITE, 0.45), 0); poly(p, [[-w, -h], [w, -h], [w, -h + h * 0.2], [-w, -h + h * 0.2]], rgba("#5a0a50", 0.14), 0); }); rim(p, q, lt, rgba("#fff4d0", 0.4), 0.7); p.poly(q, null, 5);
  for (const [s, z, y, c] of o.lines) txt(p, s, 0, y, z, c ?? t, w * 1.86);
};
// ---------------------------------------------------------------- THE COUNTER (the middle of its top edge = 0): a coral top, a plain dark navy front (the words stand there), painted sea tiles below
const drawCounter = (p: Pen, lt: number) => {
  const w = 1.75, Q = R(-w, -1.7, w, -0.055, 0.001); fillV(p, Q, C.navy, C.navyDk); p.poly(Q, null, I); rct(p, -w, -0.1, w, -0.055, rgba("#060a30", 0.45), 0);
  const u = 0.3; for (let i = -6; i <= 6; i++) { const x = i * u, k = ((i % 4) + 4) % 4; rct(p, x - 0.132, -0.52, x + 0.132, -0.3, ["#ff6a5a", "#22a8c8", "#ffc22a", "#8a5af0"][k], 5, 0.01); rct(p, x - 0.115, -0.33, x + 0.115, -0.318, rgba(WHITE, 0.4), 0);
    if (k === 0) { const V = (q: P2[]) => q.map(([a, b]): P2 => [x + a, -0.415 + b]); poly(p, V([[-0.03, 0], [-0.095, 0.055], [-0.085, 0], [-0.095, -0.055]]), "#8cc4f0", 4); poly(p, V([[-0.045, 0], [0.0, 0.066], [0.05, 0.058], [0.095, 0.004], [0.05, -0.054], [0.0, -0.062]]), "#dbe8f6", 4); poly(p, V([[-0.004, 0.062], [0.014, 0], [-0.004, -0.058], [0.022, -0.058], [0.04, 0], [0.022, 0.06]]), "#22a8c8", 0); rct(p, x + 0.052, -0.41, x + 0.068, -0.392, "#141440", 0); } else if (k === 1) for (const [a, b] of [[-0.02, -0.38], [0.03, -0.44]]) poly(p, wavy(x + a - 0.07, x + a + 0.07, b - 0.018, b + 0.018, 0.004, i + a * 9, 0.006), "#d8f6ff", 4); else if (k === 2) { const s = 0.15; for (const [y0, y1, hw] of [[-0.415, -0.37, 0.5], [-0.455, -0.41, 0.42]]) poly(p, [[x - hw * s, y0], [x - hw * s * 0.85, y1], [x + hw * s * 0.85, y1], [x + hw * s, y0]], "#2a9c5c", 4); rct(p, x - 0.03, -0.485, x + 0.03, -0.455, "#b0506a", 4); } else { rct(p, x - 0.07, -0.45, x + 0.07, -0.375, "#ffd23a", 4, 0.006); rct(p, x - 0.045, -0.425, x + 0.045, -0.4, "#a81a58", 0); } }
  for (let i = -14; i <= 14; i++) rct(p, i * 0.13 - 0.05, -0.65, i * 0.13 + 0.05, -0.585, i % 2 ? "#ffc22a" : "#ff6a5a", 4); rct(p, -w, -1.7, w, -0.71, "#0c1238", 5); for (let i = -6; i <= 6; i++) rct(p, i * 0.3 - 0.12, -0.95, i * 0.3 + 0.12, -0.77, "#24348c", 4, 0.01);
  const T0 = R(-w, -0.055, w, 0.0, 0.004); fillV(p, T0, C.wood, C.woodDk); rct(p, -w, -0.016, w, -0.004, "#ffb09a", 0); p.poly(T0, null, I); void lt;
};
const wavy = (x0: number, x1: number, y0: number, y1: number, am: number, ph: number, r = 0.03): Q2 => { const q: Q2 = [], n = 30; for (let i = 0; i <= n; i++) { const u = i / n; q.push([x0 + r + (x1 - x0 - 2 * r) * u, y1 + am * Math.sin(u * 9.5 + ph)]); } q.push([x1, (y0 + y1) / 2]); for (let i = n; i >= 0; i--) { const u = i / n; q.push([x0 + r + (x1 - x0 - 2 * r) * u, y0 + am * 0.8 * Math.sin(u * 8 + ph + 1.3)]); } q.push([x0, (y0 + y1) / 2]); return q; };
// ---------------------------------------------------------------- THE BARE PLANET (its middle = 0, radius 1): a flat sea disc, terraced plates of bare rock that turn round it
const drawGlobe = (p: Pen, turn: number, lt: number) => {
  const D: P2[] = []; for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2; D.push([M(Math.cos(a)), M(Math.sin(a))]); } fillV(p, D, "#3cd0d0", "#1668a8");
  p.clip(D, () => { for (let j = 0; j < 7; j++) poly(p, wavy(-1.2, 1.2, -0.95 + j * 0.3, -0.9 + j * 0.3, 0.02, j * 1.7 + turn), rgba("#a0fff0", 0.22), 0);
    const K: [number, number, number, number][] = [[0.0, 0.52, 0.62, 0.3], [-1.05, -0.02, 0.5, 0.26], [1.0, 0.04, 0.5, 0.28], [2.0, 0.5, 0.5, 0.26], [0.1, -0.55, 0.6, 0.22], [2.9, -0.1, 0.55, 0.26], [-2.0, 0.42, 0.45, 0.26]];
    for (const [lon, y, w, h] of K) { const a = lon + turn; if (Math.cos(a) < 0.05) continue; const r = Math.sqrt(Math.max(0, 1 - y * y)), x = Math.sin(a) * r, kx = 0.35 + 0.65 * Math.cos(a), W1 = w * kx; const C1 = [["#8c3460", 1, -0.05], ["#c45a4c", 0.94, 0.0], ["#e88a58", 0.7, 0.045], ["#f8b878", 0.42, 0.085]] as [string, number, number][]; C1.forEach(([c, s, dy], i) => poly(p, [[-0.98, -0.3], [-0.8, 0.5], [-0.42, 0.62], [-0.3, 0.9], [0.28, 1.0], [0.42, 0.66], [0.86, 0.56], [1.0, -0.24], [0.6, -0.5], [0.52, -0.86], [-0.3, -0.98], [-0.4, -0.62]].map(([u, v]) => [x + u * W1 * s, y + dy + v * h * s]), c, i ? 3 : 4.5)); }
    const g = p.g, G = g.createRadialGradient(-M(0.35), -M(0.45), M(0.4), 0, 0, M(1.02)); G.addColorStop(0, "rgba(255,240,190,0.22)"); G.addColorStop(0.6, "rgba(255,240,190,0)"); G.addColorStop(1, "rgba(40,16,110,0.55)"); g.fillStyle = G; g.fillRect(-M(1.1), -M(1.1), M(2.2), M(2.2)); }); p.poly(D, null, 5); void lt;
};
/** one flat square note */
const drawNote = (p: Pen) => { poly(p, [[-0.09, -0.09], [-0.09, 0.0], [0.03, 0.0], [0.03, 0.1], [0.12, 0.07], [0.12, 0.015], [0.065, 0.03], [0.065, -0.09]], "#ffd23a", 5); };
/** the coral frame of the aquarium window: it flies past the lens (its opening = 2 x 3.4) */
const drawFrame = (p: Pen) => { const g = p.g; g.beginPath(); g.rect(-M(2.4), -M(3), M(4.8), M(6)); g.rect(-M(1.2), -M(2.0), M(2.4), M(4.0)); g.fillStyle = "#ff6a5a"; g.fill("evenodd"); g.lineWidth = 26; g.strokeStyle = INK; g.strokeRect(-M(1.2), -M(2.0), M(2.4), M(4.0)); g.lineWidth = 14; g.strokeStyle = "#ffb09a"; g.strokeRect(-M(1.27), -M(2.07), M(2.54), M(4.14)); };

const infoOf = (o: unknown, n = 100) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, n) : v));
const sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = Math.round(t * 3e4) / 1e3, B = camOf(id, F(t), cam), lt = lightOf(cam), pl = PL[shotAt(f).place], P = (x: number, y: number, z = 0): V3 => at(pl, x, y, z);
  if (id === 1 || id === 17) { const [A, r] = far(B, P(0, TY, 0), 0.3); card(out, B, "counter", A, [-1.75, -1.7, 1.75, 0.02], 0, r, (p) => drawCounter(p, lt), 1); }
  if (id === 4) { const G = globeAt(f); card(out, B, `globe|${rk(G.turn, 400)}`, G.p, [-1.04, -1.04, 1.04, 1.04], 0, G.r, (p) => drawGlobe(p, G.turn, lt), 1.1); }
  for (const d of dinosAt(f)) { const { p: X, s: k, roll, sq, hop, i, ...r } = d; card(out, B, `dino|${infoOf(r, 40)}|${rk(sq, 120)}`, at(X, 0, hop, 0), [-1.12, -0.06, 1.12, 1.2], roll, k, (p) => sqz(p, sq, () => drawDino(p, d, lt))); void i; }
  for (const q of treesAt(f)) { const { p: X, s: k, roll, sq, g, i, ...r } = q; if (g < 0.02) continue; card(out, B, `tree|${infoOf(r, 40)}|${rk(sq, 120)}|${rk(g, 60)}`, X, [-0.86, -0.05, 0.86, 1.3], roll, k, (p) => { const c = p.g; c.save(); c.scale(0.55 + 0.45 * Math.min(1.1, g), Math.max(0.02, g)); sqz(p, sq, () => drawTree(p, q, lt)); c.restore(); }); void i; }
  const s = sharkAt(f); if (s) { const { p: X, s: k, roll, sq, ...r } = s; card(out, B, `shark|${infoOf(r, 40)}|${rk(sq, 120)}`, X, [-1.08, -0.42, 1.08, 0.52], roll * s.dir, k, (p) => sqz(p, sq, () => drawShark(p, s, lt)), 1); }
  for (const q of boardsAt(f)) { const { w, h } = q, low = q.feet ?? 0; card(out, B, `board|${q.id}|${q.lines[0][0]}`, q.p, [-w - 0.06, -h - 0.06 - low, w + 0.06, h + 0.06], q.roll, q.s, (p) => drawBoard(p, q, lt)); }
  notesAt(f).forEach(([x, y, k, r], i) => { if (k > 0.2) card(out, B, "note", P(x, y, 0.03 + 0.002 * i), [-0.13, -0.13, 0.16, 0.14], r, k, (p) => drawNote(p)); });
  const dv = diveAt(f); if (dv > 0) card(out, B, "frame", P(0, 0.2, 0.3), [-2.4, -3, 2.4, 3], 0, dv, (p) => drawFrame(p), 1);
  return out;
};
export const softCards = (_id: number, _t: number, _cam: CamInfo): FxPlace[] => [];
