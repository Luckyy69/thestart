// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: THE SUN, his hat and the patch he leaves in the sky, THE POSTCARDS, THE CROCODILE, EARTH, THE SANDWICH, the houses, the food, the boards, the lunch table.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, SU_PAL, PL, TY, PH, OLDY, Sun, Post, Croc, Earth, Sand, House, Board, Food, sunAt, hatAt, patchAt, postsAt, crocAt, earthAt, sandAt, housesAt, foodAt, boardsAt, shotAt, nightAt, at } from "./story";
import { P2, UM, rrect, thru, rgba, WHITE, inkScaled, lightOf, camOf, F } from "./su_kit";
import { CamB, ndc, visH } from "./su_cam";
import { mixH } from "./su_skit";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number; pitch?: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241232", C = SU_PAL;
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

/** the night on a whole card: moon blue from above, the warm lamps from below */
const nite = (p: Pen, k: number, y0: number, y1: number, w = 1) => { if (k < 0.02) return; const g = p.g; g.save(); g.globalCompositeOperation = "source-atop"; const q = g.createLinearGradient(0, -M(y1), 0, -M(y0)); q.addColorStop(0, rgba("#222c9c", 0.6 * k * w)); q.addColorStop(0.55, rgba("#33249a", 0.46 * k * w)); q.addColorStop(1, rgba("#c0507a", 0.34 * k * w)); g.fillStyle = q; g.fillRect(-9000, -9000, 18000, 18000); g.restore(); };
const circ = (rx: number, ry: number, n = 90): P2[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return [M(rx * Math.cos(a)), M(ry * Math.sin(a))]; });
// ---------------------------------------------------------------- THE SUN (his middle = 0, radius 1): a broad warm disc, flat square rays, a guilty charming face, a tiny flat straw hat, flat sandals
const RX = 1.05, RY = 0.94, RAYS = 14;
/** every ray = a broad flat plank with a straight cut end; r0 .. r1, slowly breathing */
const rays = (ph: number, r0: number, r1: number): Q2[] => Array.from({ length: RAYS }, (_, i) => { const a = ((i + 0.5) / RAYS) * Math.PI * 2, r = r1 + 0.025 * Math.sin(ph * 0.25 + i * 2.1), c = Math.cos(a), s = Math.sin(a), w = 0.125; return [[r0 * c * RX + w * s, r0 * s * RY - w * c], [r * c * RX + w * 1.15 * s, r * s * RY - w * 1.15 * c], [r * c * RX - w * 1.15 * s, r * s * RY + w * 1.15 * c], [r0 * c * RX - w * s, r0 * s * RY + w * c]]; });
const drawHat = (p: Pen) => { rct(p, -0.3, 0.0, 0.3, 0.26, "#ffe08a", 5, 0.02); for (const y of [0.17, 0.22]) rct(p, -0.28, y, 0.28, y + 0.012, "#d89a3a", 0); rct(p, -0.3, 0.0, 0.3, 0.1, "#e8365a", 5); rct(p, -0.56, -0.05, 0.56, 0.035, "#ffd668", 5, 0.02); rct(p, -0.54, -0.035, 0.54, -0.015, "#c8842c", 0); };
const drawSun = (p: Pen, o: Sun, lt: number) => {
  for (const [sd, up] of [[-1, o.feet[0]], [1, o.feet[1]]] as [number, number][]) { const x = sd * 0.34, y = -1.16 + up; rct(p, x - 0.13, y + 0.06, x + 0.13, -0.8, "#e8721e", 5, 0.01); rct(p, x - 0.25 + sd * 0.05, y, x + 0.25 + sd * 0.05, y + 0.12, "#12a8a0", 5, 0.02); rct(p, x - 0.25 + sd * 0.05, y, x + 0.25 + sd * 0.05, y + 0.045, "#0a5a68", 4); }
  rays(o.ph, 0.9, 1.19).forEach((q, i) => { const k = Z(q); p.poly(k, i % 2 ? "#ff8a24" : "#ffb42a", 5.5); });
  const q = circ(RX, RY); fillV(p, q, "#ffe24a", "#ff9630"); p.clip(q, () => { poly(p, Z2(wavy(-0.72, 0.1, 0.6, 0.7, 0.01, 1, 0.04)), rgba("#fff6c0", 0.7), 0); const e: P2[] = []; for (let i = 0; i <= 40; i++) { const a = Math.PI + (i / 40) * Math.PI; e.push([M(1.1 * Math.cos(a)), -M(0.99 * Math.sin(a))]); } for (let i = 40; i >= 0; i--) { const a = Math.PI + (i / 40) * Math.PI; e.push([M(1.1 * Math.cos(a)), -M(0.76 * Math.sin(a))]); } p.poly(e, rgba("#f0601c", 0.35), 0); }); rim(p, q, lt, rgba("#fff6b0", 0.8), 1.2); p.poly(q, null, 7);
  const fx = 0.07 * o.look[0]; for (const sd of [-1, 1]) { rct(p, fx + sd * 0.66 - 0.16, -0.3, fx + sd * 0.66 + 0.16, -0.17, rgba("#ff4a4a", 0.35 + 0.25 * o.blush), 0, 0.05); eye(p, M(fx + sd * 0.33), -M(0.12), M(0.245), M(0.25), o.look, sd < 0 ? o.lL : o.lR, "#ffa838", 7, 0.56); const b = 0.45 + 0.055 * (sd < 0 ? o.bL : o.bR), t = 0.05 * ((sd < 0 ? o.bL : o.bR) - 0.8); poly(p, [[fx + sd * 0.14, b + t * 0.5], [fx + sd * 0.52, b - t], [fx + sd * 0.52, b + 0.065 - t], [fx + sd * 0.14, b + 0.075 + t * 0.5]], "#a8401c", 4); }
  if (o.mouth === "purse") p.stroke(thru([M(fx - 0.02), M(0.42)], [M(fx + 0.1), M(0.4)], [M(fx + 0.2), M(0.35)], 10), 15); else mouthL(p, o.mouth, M(fx), M(0.42), 2.0, 15);
  if (o.hat) { p.g.save(); p.g.translate(M(0.3), -M(0.9 + o.hat[0] * 1.2)); p.g.rotate(0.2 - o.hat[1]); drawHat(p); p.g.restore(); }
};
const Z2 = (q: Q2): Q2 => q;
/** the clean patch: paler sky in exactly his shape, a fine dashed edge */
const drawPatch = (p: Pen, k: number, warm = false) => { const c = warm ? "#ffd795" : mixH("#c4f6f0", "#4a5ec8", k), e = mixH("#ffffff", "#a8b8ff", k); rays(0, 0.9, 1.15).forEach((q) => poly(p, q, c, 0)); const D = circ(RX, RY); p.poly(D, c, 0); rays(0, 0.97, 1.15).forEach((q) => p.stroke(Z([q[0], q[1], q[2], q[3]]), 5, e)); for (let i = 0; i < 28; i++) { const a0 = ((i + 0.15) / 28) * Math.PI * 2, a1 = ((i + 0.72) / 28) * Math.PI * 2, r = 0.86; p.stroke([0, 0.5, 1].map((u) => { const a = a0 + (a1 - a0) * u; return [M(RX * r * Math.cos(a)), M(RY * r * Math.sin(a))] as P2; }), 5, e); } };
// ---------------------------------------------------------------- A POSTCARD (its middle = 0, 1 broad, .62 high): golden, a red-blue edge, a stamp, a small face at the side
const drawPost = (p: Pen, o: Post, lt: number, H = PH) => {
  const Q = Z([[-0.5, -H], [0.5, -H], [0.5, H], [-0.5, H]]), a = mixH("#ffdc4c", "#e8b45c", o.old), b = mixH("#ff9a28", "#c87c3c", o.old), g = p.g;
  if (o.shine > 0.02) for (let i = 0; i < 12; i++) { const an = ((i + 0.5) / 12) * Math.PI * 2, c = Math.cos(an), s = Math.sin(an), k = 0.11 * o.shine * (1 + 0.15 * Math.sin(i * 2.3)), ex = Math.min(0.5 / Math.abs(c || 1e-3), H / Math.abs(s || 1e-3)), x = ex * c, y = ex * s, w = 0.055; poly(p, [[x * 0.9 + w * s, y * 0.9 - w * c], [x + c * k + w * 1.2 * s, y + s * k - w * 1.2 * c], [x + c * k - w * 1.2 * s, y + s * k + w * 1.2 * c], [x * 0.9 - w * s, y * 0.9 + w * c]], i % 2 ? "#fff0a0" : "#ffd23a", I * 0.7); }
  poly(p, [[-0.47, -H - 0.025], [0.525, -H - 0.025], [0.525, H - 0.03], [-0.47, H - 0.03]], "#a8481c", I * 0.8); fillV(p, Q, a, b);
  p.clip(Q, () => { const e = 0.045, n = 14; for (let i = 0; i < n; i++) { const x = -0.5 + i / n, w = 0.5 / n, c = i % 2 ? "#2f6ad8" : "#e8384e"; for (const [y0, y1] of [[H - e, H], [-H, -H + e]]) poly(p, [[x, y0], [x + w, y0], [x + w + 0.02, y1], [x + 0.02, y1]], c, 0); } for (let i = 0; i < 9; i++) { const y = -H + (i / 9) * 2 * H, h = H / 9, c = i % 2 ? "#e8384e" : "#2f6ad8"; for (const [x0, x1] of [[-0.5, -0.5 + e], [0.5 - e, 0.5]]) poly(p, [[x0, y], [x1, y + 0.02], [x1, y + h + 0.02], [x0, y + h]], c, 0); } poly(p, [[-0.44, H - 0.08], [0.05, H - 0.08], [0.0, H - 0.11], [-0.44, H - 0.11]], rgba(WHITE, 0.45), 0); });
  // the stamp: a square of blue with the sun himself on it
  const sx = 0.335, sy = H - 0.145; rct(p, sx - 0.085, sy - 0.085, sx + 0.085, sy + 0.085, "#fff6dc", I * 0.7, 0.006); rct(p, sx - 0.063, sy - 0.063, sx + 0.063, sy + 0.063, "#2aa8d0", 3); g.save(); g.translate(M(sx), -M(sy)); g.scale(0.036, 0.036); rays(0, 0.9, 1.3).forEach((q) => poly(p, q, "#ffd23a", 0)); p.poly(circ(1, 1, 30), "#ffd23a", 0); g.restore();
  for (const y of [-0.005, -0.065, -0.125]) rct(p, 0.1, y - 0.009, 0.42, y + 0.009, rgba("#a8481c", 0.5), 0, 0.004);
  rim(p, Q, lt, rgba("#fffbd8", 0.8), 0.7); g.lineJoin = "miter"; p.poly(Q, null, I); g.lineJoin = "round";
  // the face, on the left half
  const x0 = -0.2, ey = 0.045; for (const sd of [-1, 1]) { rct(p, x0 + sd * 0.185 - 0.045, -0.1, x0 + sd * 0.185 + 0.045, -0.06, rgba("#ff4a4a", 0.5 + 0.3 * o.puff), 0, 0.015); eye(p, M(x0 + sd * 0.1), -M(ey), M(0.078), M(0.085), o.look, o.lid, mixH("#ffb43a", "#d89a50", o.old), I * 0.9, 0.62); const b = ey + 0.115 + 0.016 * o.brow; poly(p, [[x0 + sd * 0.04, b - 0.022 * (o.brow < 0 ? -o.brow : 0) * -1], [x0 + sd * 0.16, b - 0.006], [x0 + sd * 0.16, b + 0.016], [x0 + sd * 0.04, b + 0.022 + 0.022 * (o.brow < 0 ? -o.brow : 0)]], "#8c3a1c", I * 0.35); }
  if (o.mouth === "frown") p.stroke(thru([M(x0 - 0.07), M(0.135)], [M(x0), M(0.095)], [M(x0 + 0.07), M(0.135)], 12), 11); else mouthL(p, o.mouth, M(x0), M(0.1), 0.78, 11);
  if (o.tag) { const nw = o.tag === "NEW", w = nw ? 0.15 : 0.25, h = nw ? 0.07 : 0.082; g.save(); g.translate(M(nw ? 0.25 : 0.222), M(nw ? 0.175 : 0.165)); g.rotate(-o.tr); g.scale(o.tk, o.tk); if (nw) { rct(p, -w, -h, w, h, "#e8365a", I, 0.012); rct(p, -w + 0.012, h - 0.024, w - 0.012, h - 0.014, rgba(WHITE, 0.45), 0); txt(p, "NEW", 0, 0, 0.12, WHITE, 0.27); } else { rct(p, -w, -h, w, h, "#fff2dc", I * 1.1, 0.012); rct(p, -w + 0.016, -h + 0.016, w - 0.016, h - 0.016, null, 0); p.stroke([...R(-w + 0.016, -h + 0.016, w - 0.016, h - 0.016, 0.006), R(-w + 0.016, -h + 0.016, w - 0.016, h - 0.016, 0.006)[0]], 7, "#c81e46"); txt(p, "8 MIN OLD", 0, 0, 0.098, "#c81e46", 0.43); } g.restore(); }
};
/** a card pressed flat on the pile: only its edge, 1 x .1 */
const drawEdge = (p: Pen) => { rct(p, -0.5, -0.048, 0.5, 0.048, "#ffb83a", I, 0.008); for (let i = 0; i < 12; i++) rct(p, -0.48 + i * 0.082, -0.03, -0.44 + i * 0.082, 0.006, i % 2 ? "#2f6ad8" : "#e8384e", 0); rct(p, -0.49, 0.02, 0.49, 0.036, "#fff0a0", 0); };
// ---------------------------------------------------------------- THE CROCODILE on his towel (the table = 0, 1 broad, .5 high): boxy, flat, very short square snout, square sunglasses, closed smile
const drawCroc = (p: Pen, o: Croc, lt: number) => {
  const g = p.g;
  const a = o.turn * Math.PI * 2, c = Math.cos(a), back = c < 0, k = Math.max(0.1, Math.abs(c)), t = o.toast, G0 = mixH("#7ade52", "#e0a838", t), G1 = mixH("#2f9c4c", "#a8642c", t), D = mixH("#1f7a44", "#8a4424", t), L = mixH("#b4f07a", "#ffd478", t); g.save(); g.translate(0, -M(0.24)); g.scale(1, k); g.translate(0, M(0.24));
  // broad feet, body, the row of square plates
  for (const sd of [-1, 1]) { rct(p, sd * 0.43 - 0.1, 0.03, sd * 0.43 + 0.1, 0.13, G1, I, 0.02); for (const d of [-0.05, 0.02]) rct(p, sd * 0.43 + d - 0.004, 0.035, sd * 0.43 + d + 0.014, 0.075, D, 0); }
  for (let i = -2; i <= 2; i++) rct(p, i * 0.17 - 0.06, 0.38, i * 0.17 + 0.06, 0.485 - 0.012 * Math.abs(i), D, I, 0.01);
  const B = Z([[-0.47, 0.06], [-0.5, 0.3], [-0.45, 0.42], [-0.38, 0.445], [0.38, 0.445], [0.45, 0.42], [0.5, 0.3], [0.47, 0.06]]); fillV(p, B, G0, G1);
  if (back) { p.clip(B, () => { for (let i = -2; i <= 2; i++) for (let j = 0; j < 2; j++) rct(p, i * 0.17 - 0.06, 0.1 + j * 0.15, i * 0.17 + 0.06, 0.2 + j * 0.15, D, I * 0.7, 0.012); }); rim(p, B, lt, rgba("#fffbd0", 0.6), 0.9); p.poly(B, null, I * 1.1); g.restore(); return; }
  p.clip(B, () => { for (const sd of [-1, 1]) for (const y of [0.16, 0.27]) rct(p, sd * 0.44 - 0.035, y, sd * 0.44 + 0.035, y + 0.06, rgba(D, 0.55), 0, 0.01); }); rim(p, B, lt, rgba("#fffbd0", 0.6), 0.9); p.poly(B, null, I * 1.1);
  // the head: one broad square block, the short broad snout in front of it
  const H = Z([[-0.33, 0.05], [-0.34, 0.37], [-0.3, 0.405], [0.3, 0.405], [0.34, 0.37], [0.33, 0.05]]); fillV(p, H, mixH(G0, "#ffffff", 0.12), G0); p.poly(H, null, I);
  const S0 = R(-0.3, 0.035, 0.3, 0.215, 0.035); fillV(p, S0, L, G0); rim(p, S0, lt, rgba("#ffffff", 0.6), 0.7); p.poly(S0, null, I); for (const sd of [-1, 1]) { rct(p, sd * 0.075 - 0.026, 0.165, sd * 0.075 + 0.026, 0.188, D, 0, 0.006); rct(p, sd * 0.245 - 0.03, 0.085, sd * 0.245 + 0.03, 0.115, rgba("#ff5a5a", 0.5), 0, 0.01); }
  if (o.mouth === "o") rct(p, -0.03, 0.065, 0.03, 0.105, C.oMouth, I * 0.7, 0.014); else { p.stroke(thru([-M(0.2), -M(0.118)], [0, -M(o.mouth === "flat" ? 0.11 : 0.062)], [M(0.2), -M(0.118)], 20), 12); for (const sd of [-1, 1]) rct(p, sd * 0.105 - 0.022, 0.05, sd * 0.105 + 0.022, 0.083, WHITE, I * 0.55, 0.002); }
  // behind the glasses: clean squares, calm eyes
  const gy = 0.305 + o.gl; if (o.gl > 0.02) for (const sd of [-1, 1]) { rct(p, sd * 0.15 - 0.115, 0.235, sd * 0.15 + 0.115, 0.375, t ? "#c4f09a" : mixH(G0, "#ffffff", 0.3), 0, 0.012); eye(p, M(sd * 0.15), -M(0.3), M(0.066), M(0.058), o.look, 0.25, "#8ad86a", I * 0.8, 0.62); }
  p.stroke([[-M(0.33), -M(gy + 0.03)], [M(0.33), -M(gy + 0.03)]], 15); for (const sd of [-1, 1]) { const x = sd * 0.155, q = R(x - 0.13, gy - 0.07, x + 0.13, gy + 0.072, 0.014); p.poly(q, "#241450", I); p.clip(q, () => { rct(p, x - 0.14, gy + 0.03, x + 0.14, gy + 0.08, "#ff8a3a", 0); poly(p, [[x - 0.06, gy + 0.08], [x + 0.0, gy + 0.08], [x - 0.06, gy - 0.08], [x - 0.12, gy - 0.08]], rgba("#8ae8f0", 0.9), 0); }); p.poly(q, null, I * 1.1); }
  g.restore();
};
const drawTowel = (p: Pen) => { rct(p, -0.56, -0.006, 0.56, 0.035, "#fff2dc", I * 0.8, 0.004); for (let i = 0; i < 7; i++) rct(p, -0.54 + i * 0.16, 0.0, -0.46 + i * 0.16, 0.03, "#e8365a", 0); };
// ---------------------------------------------------------------- EARTH (her middle = 0, radius 1): broad cheerful face, flat wavy lands that slide round, sheets of cloud, a flat red cap
const drawEarth = (p: Pen, o: Earth, lt: number) => {
  const D = circ(1, 1); fillV(p, D, "#4ad4f0", "#1f78d0"); p.clip(D, () => { for (const [x, y, w, h, c] of [[-1.5, 0.52, 0.5, 0.16, "#4cc85c"], [-0.7, 0.62, 0.42, 0.15, "#6ad84e"], [0.35, 0.68, 0.5, 0.13, "#4cc85c"], [1.4, 0.5, 0.5, 0.18, "#6ad84e"], [-0.95, -0.52, 0.42, 0.2, "#6ad84e"], [0.1, -0.72, 0.52, 0.16, "#4cc85c"], [1.05, -0.48, 0.4, 0.2, "#6ad84e"], [2.0, -0.6, 0.5, 0.2, "#4cc85c"], [2.3, 0.55, 0.5, 0.18, "#6ad84e"]] as [number, number, number, number, string][]) { const u = x - o.rot + 0.5, v = ((u + 2) % 4.4 + 4.4) % 4.4 - 2, X = Math.sin(Math.max(-1.5, Math.min(1.5, v))), q = Z(wavy(X - w, X + w, y - h, y + h, 0.03, x * 3, 0.07)); p.poly(q, c, 5); rct(p, X - w * 0.7, y + h * 0.45, X + w * 0.5, y + h * 0.66, rgba("#d8ff9a", 0.6), 0, 0.02); }
    for (const [x, y, w, h] of [[-0.9, 0.1, 0.24, 0.05], [0.95, 0.2, 0.26, 0.05], [0.9, -0.2, 0.2, 0.045]]) p.poly(Z(wavy(x - w, x + w, y - h, y + h, 0.012, x * 5, 0.03)), rgba(WHITE, 0.85), 0); const s: P2[] = []; for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + (i / 40) * Math.PI; s.push([M(-1.02 * Math.cos(a)), M(1.02 * Math.sin(a))]); } for (let i = 40; i >= 0; i--) { const a = -Math.PI / 2 + (i / 40) * Math.PI; s.push([M(-0.8 * Math.cos(a)), M(1.02 * Math.sin(a))]); } p.poly(s, rgba("#2a2a9c", 0.34), 0); }); rim(p, D, lt, rgba("#f0fff0", 0.8), 1.4); p.poly(D, null, 7);
  for (const sd of [-1, 1]) { rct(p, sd * 0.6 - 0.13, -0.24, sd * 0.6 + 0.13, -0.12, rgba("#ff5a7a", 0.62), 0, 0.045); eye(p, M(sd * 0.3), -M(0.1), M(0.215), M(0.225), o.look, sd < 0 ? o.lL : o.lR, "#2f9cdc", 7, 0.6); const b = 0.41 + 0.045 * o.brow; poly(p, [[sd * 0.14, b + 0.012], [sd * 0.46, b - 0.02], [sd * 0.46, b + 0.03], [sd * 0.14, b + 0.07]], "#14407c", 4); } mouthL(p, o.mouth, 0, M(0.32), 1.9, 14);
  const g = p.g; g.save(); g.translate(0, -M(0.84 + o.hat)); g.rotate(o.hatR); rct(p, -0.5, 0.0, 0.5, 0.3, "#f0543c", 7, 0.03); rct(p, -0.48, 0.23, 0.48, 0.265, rgba("#ffd0a0", 0.8), 0); rct(p, -0.5, 0.0, 0.5, 0.11, "#ffd23a", 6); rct(p, -0.66, -0.07, 0.66, 0.045, "#d83a30", 7, 0.02); g.restore();
};
// ---------------------------------------------------------------- THE SANDWICH (the table = 0, 1 broad, about .6 high): flat broad square layers, its face on the upper slice
const drawSand = (p: Pen, o: Sand, lt: number) => {
  const crust = "#b0602c", lay = (x0: number, y0: number, x1: number, y1: number, a: string, b: string, r = 0.012) => { const q = R(x0, y0, x1, y1, r); fillV(p, q, a, b); p.poly(q, null, I); };
  lay(-0.47, 0.0, 0.47, 0.13, "#e8a050", crust, 0.02); p.poly(Z(wavy(-0.52, 0.52, 0.115, 0.175, 0.014, 1, 0.02)), "#6ad84e", I); lay(-0.47, 0.16, 0.47, 0.215, "#f0523e", "#c82e36"); lay(-0.5, 0.2, 0.5, 0.245, "#ffe04a", "#ffb82e", 0.004); for (const x of [-0.3, 0.16]) poly(p, [[x, 0.21], [x + 0.2, 0.21], [x + 0.17, 0.155], [x + 0.03, 0.155]], "#ffd23a", I * 0.8);
  const Q = R(-0.48, 0.235, 0.48, 0.6, 0.03); fillV(p, Q, "#f8bc68", "#dc8a40"); p.clip(Q, () => { rct(p, -0.5, 0.55, 0.5, 0.62, crust, 5); rct(p, -0.42, 0.51, 0.2, 0.53, rgba("#fff0c0", 0.7), 0, 0.006); }); rim(p, Q, lt, rgba("#fff4c8", 0.6), 0.8); p.poly(Q, null, I * 1.1);
  for (const sd of [-1, 1]) { rct(p, sd * 0.33 - 0.055, 0.315, sd * 0.33 + 0.055, 0.36, rgba("#f0483c", 0.55), 0, 0.02); eye(p, M(sd * 0.17), -M(0.42), M(0.095), M(0.092), o.look, o.lid, "#e8a050", I, 0.62); const b = 0.535 + 0.012 * o.brow; if (o.mask < 0.3) poly(p, [[sd * 0.09, b], [sd * 0.25, b - 0.01], [sd * 0.25, b + 0.012], [sd * 0.09, b + 0.02]], "#7a3420", I * 0.35); } mouthL(p, o.mouth, 0, -M(0.298), 0.78, 11);
  // the sleeping mask waits on the crust, then drops over the eyes; the napkin comes up as a blanket
  if (o.mask > -0.5) { const y = 0.64 - 0.22 * o.mask; rct(p, -0.5, y - 0.03, 0.5, y + 0.03, "#2a2f9c", I * 0.8); for (const sd of [-1, 1]) { const q = R(sd * 0.17 - 0.135, y - 0.09, sd * 0.17 + 0.135, y + 0.085, 0.03); fillV(p, q, "#7a8cf8", "#4450c8"); p.stroke(thru([M(sd * 0.17 - 0.07), -M(y)], [M(sd * 0.17), -M(y - 0.035)], [M(sd * 0.17 + 0.07), -M(y)], 12), 9, "#ffe08a"); p.poly(q, null, I); } }
  if (o.nap > 0.02) { const t = 0.245 * o.nap, q = Z([[-0.6, -0.01], [-0.58, t], [0.58, t], [0.6, -0.01]]); p.poly(q, "#fff0dc", 0); p.clip(q, () => { for (let i = 0; i < 8; i++) rct(p, -0.6 + i * 0.16, -0.05, -0.52 + i * 0.16, 0.3, rgba("#e8365a", 0.6), 0); for (const y of [t - 0.15, t - 0.02]) rct(p, -0.7, y - 0.05, 0.7, y, rgba("#e8365a", 0.6), 0); rct(p, -0.7, t - 0.016, 0.7, t, WHITE, 0); }); p.poly(q, null, I); }
};
// ---------------------------------------------------------------- A HOUSE (its foot = 0, 1 broad): low, boxy, a broad flat red roof, three square windows
const WALL: [string, string, string][] = [["#fff0cc", "#f4c888", "#3a78c8"], ["#ffd88a", "#f0a858", "#1f8a8c"], ["#c8f0ec", "#7accc8", "#c83a5a"], ["#ffc8a8", "#ee9478", "#3a6ab8"]];
const drawHouse = (p: Pen, o: House, lt: number, n: number) => {
  const [a, b, sh] = WALL[o.v % 4], q = Z([[-0.46, -0.1], [-0.46, 0.36], [0.46, 0.36], [0.46, -0.1]]); fillV(p, q, a, b); rct(p, -0.46, -0.1, 0.46, -0.03, mixH(b, "#7a3a4c", 0.4), 4); rct(p, -0.46, 0.31, 0.46, 0.36, rgba("#8a3a4c", 0.35), 0); rim(p, q, lt, rgba("#fffbe0", 0.7), 0.7); p.poly(q, null, I);
  const r = Z([[-0.56, 0.335], [-0.47, 0.53], [0.47, 0.53], [0.56, 0.335]]); fillV(p, r, "#f8664a", "#c42e38"); p.clip(r, () => { for (let i = -4; i <= 4; i++) poly(p, [[i * 0.12, 0.33], [i * 0.11, 0.54], [i * 0.11 + 0.02, 0.54], [i * 0.12 + 0.022, 0.33]], rgba("#8a1a34", 0.35), 0); rct(p, -0.6, 0.33, 0.6, 0.365, rgba("#8a1a34", 0.45), 0); }); p.poly(r, null, I); rct(p, 0.2, 0.5, 0.34, 0.6, "#c42e38", I * 0.8);
  nite(p, n, -0.1, 0.6, 1.15);
  const wx = o.eyes ? [-0.2, 0.2] : [-0.28, 0, 0.28], hw = o.eyes ? 0.115 : 0.085; wx.forEach((x, i) => { const l = o.lit[i] ?? 0, y = 0.165; if (l > 0.05) { const g = p.g, G = g.createRadialGradient(M(x), -M(y), 0, M(x), -M(y), M(0.26)); G.addColorStop(0, rgba("#ffb43a", 0.7 * Math.min(1, l))); G.addColorStop(1, rgba("#ffb43a", 0)); g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = G; g.fillRect(M(x - 0.3), -M(y + 0.3), M(0.6), M(0.6)); g.restore(); }
    rct(p, x - hw - 0.02, y - hw - 0.02, x + hw + 0.02, y + hw + 0.02, n > 0.5 ? "#6a5aa8" : "#fffbe8", I * 0.7, 0.006); if (o.eyes) { eye(p, M(x), -M(y), M(hw), M(hw), o.look, o.lid, sh, I * 0.8, 0.58); return; } rct(p, x - hw, y - hw, x + hw, y + hw, l > 0.05 ? "#ffd85a" : n > 0.5 ? "#232a7c" : "#3a78c0", I * 0.7); if (l > 0.05) rct(p, x - hw + 0.012, y, x + hw - 0.012, y + hw - 0.012, "#fff2a8", 0); rct(p, x - 0.008, y - hw, x + 0.008, y + hw, n > 0.5 ? "#6a5aa8" : "#fffbe8", 0); rct(p, x - hw, y - 0.008, x + hw, y + 0.008, n > 0.5 ? "#6a5aa8" : "#fffbe8", 0); });
  if (o.eyes) rct(p, -0.085, 0.005, 0.085, 0.032, "#8a2a44", I * 0.5, 0.004);
};
// ---------------------------------------------------------------- THE FOOD: flat, square (the table = 0, 1 broad)
const drawFood = (p: Pen, k: Food["k"]) => {
  rct(p, -0.55, -0.01, 0.55, 0.06, "#eaf6ff", I, 0.02); rct(p, -0.5, 0.03, 0.5, 0.05, "#8ac0e8", 0);
  if (k === "cheese") { rct(p, -0.42, 0.06, 0.42, 0.36, "#ffd23a", I, 0.006); rct(p, -0.42, 0.28, 0.42, 0.36, "#fff0a0", 0); for (const [x, y] of [[-0.28, 0.12], [0.02, 0.17], [0.25, 0.11]]) rct(p, x - 0.05, y - 0.03, x + 0.05, y + 0.04, "#e8982a", 4, 0.01); rct(p, -0.42, 0.06, 0.42, 0.36, null, I, 0.006); }
  else if (k === "waffle") for (const [y, d] of [[0.06, 0], [0.2, 0.03], [0.34, -0.02]]) { rct(p, -0.42 + d, y, 0.42 + d, y + 0.14, "#eaa040", I, 0.01); for (let i = 0; i < 5; i++) rct(p, -0.37 + d + i * 0.16, y + 0.035, -0.27 + d + i * 0.16, y + 0.1, "#b8662a", 0, 0.004); if (y > 0.3) rct(p, -0.2, 0.46, 0.14, 0.53, "#ffe88a", I * 0.8, 0.01); }
  else if (k === "cake") { rct(p, -0.38, 0.06, 0.38, 0.46, "#f8c070", I, 0.006); rct(p, -0.38, 0.2, 0.38, 0.28, "#e8365a", 4); rct(p, -0.4, 0.4, 0.4, 0.52, "#ff8ab0", I, 0.01); rct(p, -0.09, 0.5, 0.09, 0.6, "#c81e46", I * 0.8, 0.01); }
  else if (k === "box") { rct(p, -0.34, 0.2, 0.3, 0.44, "#5cc850", I, 0.02); rct(p, -0.12, 0.26, 0.38, 0.4, "#f0523e", I, 0.02); rct(p, -0.46, 0.04, 0.46, 0.27, "#2f8ad8", I, 0.01); rct(p, -0.4, 0.12, 0.4, 0.17, "#a8e0ff", 0); }
  else { rct(p, -0.44, 0.06, 0.44, 0.38, "#d8883c", I, 0.05); for (const x of [-0.24, 0, 0.24]) rct(p, x - 0.03, 0.2, x + 0.05, 0.34, "#f8cc80", 0, 0.01); }
};
// ---------------------------------------------------------------- THE BOARDS
const STY: Record<Board["style"], [string, string, string, string]> = { gold: ["#ffd23a", "#f08a1e", "#6a1a4c", "#fff0c0"], teal: ["#1ca49c", "#0d5a74", "#ffffff", "#ffd23a"], rasp: ["#ee3f6e", "#a81a58", "#ffffff", "#ffd23a"], sky: ["#5a7cf0", "#2f3cb0", "#ffffff", "#ffe08a"], plum: ["#5c2470", "#351250", "#ffd84a", "#ffb02e"] };
const drawBoard = (p: Pen, o: Board, lt: number) => {
  const [a, b, t, fr] = STY[o.style], { w, h } = o, e = Math.min(0.026, h * 0.16); rct(p, -w - e, -h - e, w + e, h + e, fr, I, e * 0.7); const q = R(-w, -h, w, h, 0.008); fillV(p, q, a, b); p.clip(q, () => { rct(p, -w + e * 0.5, h - e * 1.5, w - e * 0.5, h - e, rgba(WHITE, 0.4), 0); rct(p, -w, -h, w, -h + h * 0.1, rgba("#2a0a50", 0.18), 0); }); rim(p, q, lt, rgba("#fff4d0", 0.35), 0.7); p.poly(q, null, 5);
  if (o.text2) { txt(p, o.text, 0, h * 0.45, o.size, t, w * 1.84); txt(p, o.text2, 0, -h * 0.45, o.size, t, w * 1.84); } else txt(p, o.text, 0, 0, o.size, t, w * 1.84);
};
// ---------------------------------------------------------------- THE LUNCH TABLE (the middle of its top edge = 0): a wooden edge, the dark aubergine cloth (the words stand there), below it a broad square pattern; v 1 = the desk of the post office
const drawTable = (p: Pen, v: number, n: number) => {
  const w = 1.75, [c0, c1, c2, c3, c4] = v ? ["#7a2c4c", "#561a40", "#3c1030", "#f0a030", "#ffd24a"] : ["#52205e", "#3a1348", "#2c0d3a", "#7a3284", "#a8489a"], Q = R(-w, -1.7, w, -0.055, 0.001); fillV(p, Q, c0, c1); p.poly(Q, null, I); rct(p, -w, -0.1, w, -0.055, rgba("#1a0630", 0.5), 0);
  const u = 0.34, y0 = -0.285; rct(p, -w, y0 - 0.02, w, y0, v ? c3 : "#ff8a3a", 4);
  for (let j = 0; j < 4; j++) for (let i = -6; i <= 6; i++) { const x = i * u + (v ? 0 : 0), y = y0 - 0.02 - (j + 1) * u; if ((i + j) % 2 === 0) { rct(p, x - u / 2, y, x + u / 2, y + u, c3 === "#f0a030" ? mixH(c0, "#d8683c", 0.5) : c3, 0); rct(p, x - u * 0.3, y + u * 0.2, x + u * 0.3, y + u * 0.8, v ? c4 : c4, 4, 0.006); rct(p, x - u * 0.15, y + u * 0.35, x + u * 0.15, y + u * 0.65, v ? "#e8384e" : "#ffc24a", 4, 0.004); } else { rct(p, x - u / 2, y, x + u / 2, y + u, c2, 0); rct(p, x - u * 0.12, y + u * 0.38, x + u * 0.12, y + u * 0.62, c0, 0, 0.004); } }
  for (let j = 0; j < 5; j++) rct(p, -w, y0 - 0.026 - j * u, w, y0 - 0.014 - j * u, rgba("#1a0630", 0.5), 0); nite(p, n, -1.7, 0, 0.7);
  const T0 = R(-w, -0.055, w, 0.0, 0.003); fillV(p, T0, v ? "#ffd868" : "#ffc07a", v ? "#c8742c" : "#b8583c"); nite(p, n * 0.0, -0.05, 0); rct(p, -w, -0.016, w, -0.004, "#ffe8b8", 0); for (let i = -4; i <= 4; i++) rct(p, i * 0.42 + 0.1, -0.04, i * 0.42 + 0.3, -0.032, rgba("#7a2030", 0.45), 0); if (n > 0.02) rct(p, -w, -0.055, w, 0, rgba("#4a2a9c", 0.42 * n), 0); p.poly(T0, null, I);
  // the lamps: broad flat warm squares under the edge
  if (n > 0.5) for (let i = -5; i <= 5; i++) { const x = i * 0.3; rct(p, x - 0.07, -0.066, x + 0.07, -0.02, "#ffd85a", I * 0.8, 0.006); rct(p, x - 0.055, -0.036, x + 0.055, -0.026, "#fff8d0", 0); }
};
/** the shelf of the older cards */
const drawShelf = (p: Pen) => { rct(p, -1, -0.07, 1, 0, "#a8485a", I, 0.004); rct(p, -1, -0.02, 1, -0.008, "#ffc08a", 0); rct(p, -1, -0.12, 1, -0.07, "#5c1a40", I); };

const infoOf = (o: unknown, n = 100) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, n) : v));
const sqz = (p: Pen, sq: number, y0: number, fn: () => void) => { const g = p.g; g.save(); g.translate(0, -M(y0)); g.scale(1 - 0.75 * sq, 1 + sq); g.translate(0, M(y0)); fn(); g.restore(); };
/** [variant, in front of whoever stands there, how much bigger it is painted (the plain band under the words stays free in the wide shots)] */
const TABLE: Record<number, [number, number, number]> = { 1: [0, 0.3, 1.1], 2: [0, 0.3, 1.25], 4: [0, 0.3, 1.1], 7: [0, 0.3, 1.25], 8: [0, 0.3, 1.2], 9: [1, 0.3, 1.2], 10: [1, 0.3, 1.05], 11: [0, 0.3, 1.5], 12: [0, 0.3, 1.1], 13: [0, 0.3, 1.5], 14: [0, 0.3, 1.1] };
export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = Math.round(t * 3e4) / 1e3, B = camOf(id, F(t), cam), lt = lightOf(cam), pl = PL[shotAt(f).place], P = (x: number, y: number, z = 0): V3 => at(pl, x, y, z), n = rk(nightAt(f), 4), nk = `|n${n}`;
  const ct = TABLE[id]; if (ct) { const [A, r0] = far(B, P(0, TY, 0), ct[1]), r = r0 * ct[2]; card(out, B, "table" + ct[0] + nk, A, [-1.75, -1.7, 1.75, 0.02], 0, r, (p) => drawTable(p, ct[0], n), 1); }
  const pa = patchAt(f); if (pa) card(out, B, "patch" + nk + (shotAt(f).look === "gold"), pa.p, [-1.35, -1.25, 1.35, 1.25], 0, pa.s, (p) => drawPatch(p, n, shotAt(f).look === "gold"), 0.9);
  const s = sunAt(f); if (s) { const { p: X, s: k, sq, roll, ...r } = s; card(out, B, `sun|${infoOf(r, 40)}|${rk(sq, 120)}`, X, [-1.42, -1.3, 1.42, 1.5], roll, k, (p) => sqz(p, sq, -1.16, () => drawSun(p, s, lt)), 1.05); }
  const h = hatAt(f); if (h) card(out, B, "hat", h.p, [-0.62, -0.1, 0.62, 0.32], h.roll - 0.2, h.s, drawHat, 1.05);
  for (const o of housesAt(f)) { const { p: X, s: k, sq, id: _n, ...r } = o; void _n; card(out, B, `house|${infoOf(r, 20)}|${rk(sq, 100)}${nk}`, X, [-0.62, -0.14, 0.62, 0.72], 0, k, (p) => sqz(p, sq, 0, () => drawHouse(p, o, lt, n)), 0.9); }
  const e = earthAt(f); if (e) { const { p: X, s: k, tilt, sq, ...r } = e; card(out, B, `earth|${infoOf(r, 40)}|${rk(sq, 120)}`, X, [-1.15, -1.1, 1.15, 1.4], -tilt, k, (p) => sqz(p, sq, -1, () => drawEarth(p, e, lt)), 1); }
  if (id === 10) card(out, B, "shelf", P(0, OLDY, -0.35), [-1, -0.14, 1, 0.02], 0, 1, drawShelf, 1);
  for (const o of postsAt(f)) { const { p: X, s: k, roll, sq, id: nm, ...r } = o; if (sq < -1) { card(out, B, "edge", X, [-0.53, -0.07, 0.53, 0.07], roll, k, drawEdge, 1); continue; } card(out, B, `post|${nm.startsWith("d") ? "d" : ""}${infoOf(r, 40)}|${rk(sq, 100)}${nk}`, X, [-0.72, -0.5, 0.72, 0.5], -roll, k, (p) => sqz(p, sq, -PH, () => { drawPost(p, o, lt); nite(p, n, -PH, PH); }), 0.95); }
  const c = crocAt(f); if (c) { card(out, B, "towel" + nk, [c.p[0], pl[1] + TY, c.p[2] - 0.01], [-0.6, -0.04, 0.6, 0.07], 0, c.s, (p) => { drawTowel(p); nite(p, n, 0, 0.5); }, 0.95); const { p: X, s: k, roll, sq, ...r } = c; card(out, B, `croc|${infoOf(r, 40)}|${rk(sq, 120)}${nk}`, X, [-0.64, -0.06, 0.64, 0.62], -roll, k, (p) => { sqz(p, sq, 0, () => drawCroc(p, c, lt)); nite(p, n, 0, 0.5); }, 0.95); }
  const sa = sandAt(f); if (sa) { const { p: X, s: k, roll, sq, ...r } = sa; card(out, B, `sand|${infoOf(r, 40)}|${rk(sq, 120)}${nk}`, X, [-0.66, -0.06, 0.66, 0.84], -roll, k, (p) => { sqz(p, sq, 0, () => drawSand(p, sa, lt)); nite(p, n, 0, 0.7, 0.68); }, 0.95); }
  for (const q of foodAt(f)) card(out, B, `food|${q.k}${nk}`, q.p, [-0.6, -0.05, 0.6, 0.66], 0, q.s, (p) => { drawFood(p, q.k); nite(p, n, 0, 0.6); }, 0.9);
  for (const q of boardsAt(f)) card(out, B, `board|${q.id}|${q.style}|${rk(q.fl, 40)}${nk}`, q.p, [-q.w - 0.06, -q.h - 0.06, q.w + 0.06, q.h + 0.06], q.roll, q.s, (p) => { p.g.save(); p.g.scale(1, q.fl); drawBoard(p, q, lt); p.g.restore(); nite(p, n * 0.25, -q.h, q.h); }, 1);
  return out;
};
export const softCards = (_id: number, _t: number, _cam: CamInfo): FxPlace[] => [];
