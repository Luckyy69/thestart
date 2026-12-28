// OWNER: cast. Everything that is painted on its own card in the same line as BEAN: THE BRAIN (a violet square in a director's cap), the boards LEFT / RIGHT / FRONT / BACK, the arrows IN / OUT, the X, the cardboard BEAN, the moose on the ceiling.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, MX_PAL, Guy, brainAt, walkAt, wrongAt, xAt, cardHome, boardsAt, arrowsAt, ceilingAt, POSE0, STAGE, TOY } from "./story";
import { P2, UM, rrect, thru, rgba, WHITE, inkScaled, lightOf, camOf, F } from "./mx_kit";
import { CamB, ndc, visH, scrAt } from "./mx_cam";
import { sitState, drawFigure, FLAT } from "./mx_body";
import { drawHead, HeadS } from "./mx_head";
import { still } from "./mx_act";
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
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, MX_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? MX_PAL.oMouth : col, 0);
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
// ---------------------------------------------------------------- THE BOARDS
const plateQ = (p: Pen, w: number, h: number, c: [string, string], ed: string, lt: number, ink = 9) => { p.poly(R(-w, -0.035, w, h, 0.04), INK, ink); p.poly(R(-w, -0.03, w, h, 0.04), ed, 0); const q = R(-w, 0, w, h, 0.04); p.gradFill(q, c[0], c[1], lt, 0.5); p.poly(q, null, ink); };
const BC: Record<string, [string, string, string, string]> = { LEFT: ["#fff6dc", "#ffe2a8", "#e23a5e", "#d4283e"], RIGHT: ["#fff6dc", "#ffe2a8", "#e23a5e", "#d4283e"], FRONT: ["#ffe26a", "#ffb93a", "#7a2f8e", "#3a1a78"], BACK: ["#ffe26a", "#ffb93a", "#7a2f8e", "#3a1a78"] };
const drawBoard = (p: Pen, w: string, lt: number) => { const C = BC[w], H = 0.168; plateQ(p, 0.235, H, [C[0], C[1]], C[2], lt, 6.5); p.poly(R(-0.215, 0.02, 0.215, H - 0.02, 0.018), null, 4); txt(p, w, 0, H / 2, 0.142, C[3], 0.395); };
/** the big flat arrows: the word stands in the shaft; sd = 1 points to the right */
const drawArrow = (p: Pen, w: string, sd: number, lt: number) => { const q = Z(([[0.27, 0], [0.1, 0.165], [0.1, 0.09], [-0.25, 0.09], [-0.25, -0.09], [0.1, -0.09], [0.1, -0.165]] as [number, number][]).map(([x, y]) => [x * sd, y])), sh = q.map(([x, y]): P2 => [x, y + M(0.02)]), C = sd > 0 ? ["#ff7a4a", "#e8392e", "#8a1a34"] : ["#ffd84a", "#f29a22", "#a8501c"]; p.poly(sh, C[2], 7); p.shadedFill(q, C[0], C[1], lt, M(0.3), 0.3); p.poly(q, null, 7); txt(p, w, -0.065 * sd, 0, w.length > 2 ? 0.125 : 0.15, sd > 0 ? "#ffffff" : INK, 0.31, sd > 0 ? 0.12 : 0, C[2]); };
const drawX = (p: Pen, lt: number) => { const bar = (a: number) => { const g = p.g; g.save(); g.rotate(a); const q = R(-0.36, -0.085, 0.36, 0.085, 0.015); p.poly(q.map(([x, y]): P2 => [x + 4, y + 7]), "#7a1228", 7); p.shadedFill(q, "#ff5a48", "#d42434", lt, M(0.4), 0.3); p.poly(q, null, 7); g.restore(); }; p.g.save(); p.g.translate(0, -M(0.3)); bar(0.72); bar(-0.72); p.poly(R(-0.05, -0.05, 0.05, 0.05, 0.01), "#ff5a48", 0); p.g.restore(); };
// ---------------------------------------------------------------- THE CARDBOARD BEAN: the same drawing, cut out with a broad pale edge, on a flat foot
const CUT = document.createElement("canvas"), CT = document.createElement("canvas");
const drawCard = (p: Pen, th: number, lt: number) => {
  const o = still(POSE0({ mouth: "grin", mk: 1, brow: 8, eyeK: 0.25, happy: 0, spin: Math.cos(th) >= 0 ? 0 : Math.PI, look: [0, 0] })), s = sitState("bean", 0, o, FLAT, lt, ["#ffd890", "#fff4cc"]), g = p.g, m = g.getTransform(), k = Math.min(2.4, Math.hypot(m.a, m.b)), W = Math.round(620 * k), H = Math.round(1000 * k);
  for (const c of [CUT, CT]) { c.width = W; c.height = H; } const G = CUT.getContext("2d")!, q = new Pen(G); G.setTransform(k, 0, 0, k, 10 * k, 5 * k); G.lineJoin = "round"; G.lineCap = "round"; q.ol = 5; drawFigure(q, s);
  const tint = (col: string, r: number) => { const t = CT.getContext("2d")!; t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = "source-over"; t.clearRect(0, 0, W, H); for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; t.drawImage(CUT, Math.cos(a) * r * k, Math.sin(a) * r * k); } t.globalCompositeOperation = "source-in"; t.fillStyle = col; t.fillRect(0, 0, W, H); g.drawImage(CT, -310, -980, 620, 1000); };
  g.save(); const c = Math.max(0.14, Math.abs(Math.cos(th))); g.scale(c, 1);
  p.poly(R(-0.36, -0.04, 0.36, 0.05, 0.01), "#b87838", 6); tint(INK, 23); tint("#f0c890", 18); g.drawImage(CUT, -310, -980, 620, 1000);
  g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(240,200,140,0.12)"; g.fillRect(-400, -1000, 800, 1100); g.globalCompositeOperation = "source-over"; p.poly(R(-0.37, -0.075, 0.37, -0.02, 0.01), "#d89a50", 6); g.restore();
};
// ---------------------------------------------------------------- THE MOOSE ON THE CEILING, in a square gold frame
const drawCeil = (p: Pen, c: { look: [number, number]; lid: number; brow: number }, lt: number) => {
  const F0 = R(-0.62, -0.5, 0.62, 0.5, 0.02), I0 = R(-0.53, -0.41, 0.53, 0.41, 0.01), g = p.g; p.shadedFill(F0, "#ffd45a", "#c87a1e", lt, M(0.7), 0.3); p.poly(F0, null, 8); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.poly(R(x * 0.575 - 0.05, y * 0.455 - 0.05, x * 0.575 + 0.05, y * 0.455 + 0.05, 0.01), "#e23a5e", 5);
  const q = g.createLinearGradient(0, -M(0.41), 0, M(0.41)); q.addColorStop(0, "#7ac8e0"); q.addColorStop(0.7, "#ffe0b0"); q.addColorStop(1, "#ffc08a"); p.poly(I0, "#7ac8e0", 7); p.clip(I0, () => { g.fillStyle = q; g.fillRect(-M(1), -M(1), M(2), M(2)); for (const [x, y, w] of [[-0.36, 0.3, 0.24], [0.34, 0.22, 0.3], [-0.4, -0.02, 0.2]]) p.poly(R(x - w / 2, y, x + w / 2, y + 0.04, 0.015), "#fff4dc", 0);
    p.poly(R(-0.36, -0.7, 0.36, -0.2, 0.06), MX_PAL.rasp, 6); p.poly(R(-0.3, -0.27, 0.3, -0.19, 0.01), MX_PAL.silk, 5);
    const h: HeadS = { who: "moose", lt, yaw: 0, pitch: 0.25, tilt: 0.04, lidL: c.lid, lidR: c.lid, look: c.look, wide: 0.9, happy: 0, brow: 4 + c.brow, mouth: "half", mk: 0.9, blush: 0, hl: 0, hy: 0, bL: 0, bR: 0, worry: 0, cheek: 0, rim: "#fff0c0", ear: 0, blow: 0, eyeK: 0.45, fl: 0, pupil: 1, wind: -1, cross: 0, tuft: false, wet: 0, spin: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, inv: 0, sqz: 0 }; drawHead(p, h, [0, M(0.03)], 1.0); }); p.poly(I0, null, 7);
};

export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = t * 30, B = camOf(id, F(t), cam), lt = lightOf(cam), q = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v) : v)), sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
  const o = brainAt(f); if (o) { const { p: P, s: S, hop, roll, ...r } = o, s: GS = { ...r, lt }; card(out, B, "brain|" + q(s), [P[0], P[1] + (hop + 0.45 * Math.abs(Math.sin(roll))) * S, P[2]], [-1.0, -0.06, 1.0, 1.62], roll, S, (p) => sqz(p, s.sq, () => drawBrain(p, s))); }
  const cut = (key: string, P: V3, th: number, roll: number, sq: number, S: number) => card(out, B, `cut|${key}|${rk(th, 60)}|${rk(sq)}`, P, [-0.62, -0.12, 0.62, 2.0], roll, S, (p) => sqz(p, sq, () => drawCard(p, th, lt)));
  const w = walkAt(f); if (id === 9 || id === 10) { cut("home", cardHome, Math.PI, 0, 0, 0.84); if (w) cut("walk", [w.p[0], w.hop + 0.05 * Math.abs(Math.sin(w.roll)), w.p[2]], w.th, w.roll, w.sq, 0.84); }
  const x = xAt(f); if (x) card(out, B, "x", [STAGE[0] + TOY.x, TOY.y1 + 0.1 + x.dy, TOY.z + 0.12], [-0.42, -0.06, 0.42, 0.66], x.rot, 1.0, (p) => drawX(p, lt));
  const wr = wrongAt(f); if (wr) cut("wrong", wr.p, 0, wr.roll, wr.sq, 1);
  for (const b of boardsAt(f)) { if (b.up < 0.02) continue; const h = b.up < 0.999 || b.up > 1.001 ? rk(b.up, 40) : 1, c = rk(Math.max(0.05, Math.abs(Math.cos(b.spin))), 40), a = scrAt(id, f, 0.5 + b.sd * 0.262, 0.3225, -0.9); card(out, B, `board|${b.w}|${h}|${c}`, a.p, [-0.27, -0.06, 0.27, 0.24], 0, a.k * 0.86, (p) => { p.g.save(); p.g.scale(c, Math.max(0.06, h)); drawBoard(p, b.w, lt); p.g.restore(); }); }
  arrowsAt(f).forEach((u, i) => { if (u < 0.01) return; const sd = i ? -1 : 1, a = scrAt(id, f, 0.5 - sd * (0.25 + 0.55 * (1 - u)), 0.262, -0.5); card(out, B, "arrow" + i, a.p, [-0.3, -0.21, 0.3, 0.2], 0, a.k * 0.92, (p) => drawArrow(p, i ? "OUT" : "IN", sd, lt)); });
  const ce = ceilingAt(f); if (ce) { const a = scrAt(id, f, 0.655, 0.172, -0.6); card(out, B, "ceil|" + q(ce), a.p, [-0.68, -0.56, 0.68, 0.56], -0.02, a.k * 0.58, (p) => drawCeil(p, ce, lt)); }
  void thru; void WHITE; return out;
};
