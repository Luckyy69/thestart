// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: THE RAINBOWS (one very broad flat arch each, two square eyes, seven bands in six patterns), THE CHAMELEON who wears those patterns, the visitors, THE DROPS, the squares of light, the sign.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, RQ_PAL, SEVEN, PL, Arch, Pat, Cham, Vis, VK, Drop, Lt, archesAt, chamAt, visAt, dropsAt, lightsAt, throughAt, signAt, at, clamp01 } from "./story";
import { P2, UM, rrect, thru, rgba, glow, WHITE, inkScaled, lightOf, camOf, F } from "./rq_kit";
import { CamB, ndc, visH, fromNdc, ASPECT } from "./rq_cam";
import { mixH } from "./rq_skit";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241736";
/** a point of the subject plane pushed back to depth z along the lens ray: [where, how much bigger things have to be there] */
const far = (B: CamB, P: V3, z: number): [V3, number] => { const r = (B.C[2] - z) / (B.C[2] - P[2]); return [[B.C[0] + (P[0] - B.C[0]) * r, B.C[1] + (P[1] - B.C[1]) * r, B.C[2] + (P[2] - B.C[2]) * r], r]; };
/** the part of a box the picture can see (units from the anchor), so a huge arch is only painted where it shows */
const crop = (B: CamB, A: V3, S: number, bb: [number, number, number, number]): [number, number, number, number] | null => { const d = ndc(B, A)[2], q = ([[-1.03, -1.03], [1.03, 1.03], [-1.03, 1.03], [1.03, -1.03]] as [number, number][]).map(([x, y]) => fromNdc(B, x, y, d)), X = q.map((v) => (v[0] - A[0]) / S), Y = q.map((v) => (v[1] - A[1]) / S), r: [number, number, number, number] = [Math.max(bb[0], Math.min(...X)), Math.max(bb[1], Math.min(...Y)), Math.min(bb[2], Math.max(...X)), Math.min(bb[3], Math.max(...Y))]; return r[2] - r[0] > 0.02 && r[3] - r[1] > 0.02 ? r : null; };
/** the clean card of one thing: bb = [x0, y0, x1, y1] (units from the anchor, y up); S = metres per unit; yaw0 = fixed (a door in its wall) */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, S: number, draw: (p: Pen) => void, inkK = 1, yaw0?: number) => {
  const [, , d] = ndc(B, A); if (d < 0.2) return; const w = (bb[2] - bb[0]) * S, h = (bb[3] - bb[1]) * S, ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = (kk * S) / UM, ink = Math.round(inkK * Math.max(0.24, Math.min(2.2, Math.pow(2.2 / ((ppm * S) / UM), 0.6))) * 20) / 20;
  const cx = ((bb[0] + bb[2]) / 2) * S, cy = ((bb[1] + bb[3]) / 2) * S, yaw = yaw0 ?? Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${rk(bb[0], 500)},${rk(bb[1], 500)}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, yaw, roll, p: new THREE.Vector3(A[0] + Math.cos(yaw) * lx, A[1] + ly, A[2] - Math.sin(yaw) * lx), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate((-cx / S) * UM, (cy / S) * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
};
const R = (x0: number, y0: number, x1: number, y1: number, r: number, n = 8): P2[] => rrect(M(x0), -M(y1), M(x1), -M(y0), M(r), n);   // (y up)
const Z = (q: [number, number][]): P2[] => q.map(([x, y]) => [M(x), -M(y)]);
const box = (p: Pen, q: P2[], a: string, b: string, lt: number, w: number, ink = I) => { p.shadedFill(q, a, b, lt, M(w), 0.32); if (ink) p.poly(q, null, ink); };
const rim = (p: Pen, Q: P2[], lt: number, col: string) => p.clip(Q, () => { const g = p.g, bx = Math.cos(lt) * 10, by = Math.sin(lt) * 9; g.beginPath(); for (const [ox, oy] of [[0, 0], [-bx, -by]]) { Q.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = col; g.fill("evenodd"); });
const FONT = "'Inter Display', 'Inter', 'Arial Black', sans-serif";
/** fat display letters: size = metres of the font, centred on (x, y up), at most maxW wide */
const txt = (p: Pen, s: string, x: number, y: number, size: number, fill: string, maxW: number) => { const g = p.g; g.save(); g.font = `900 ${M(size)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = fill; g.fillText(s, M(x), -M(y) + M(size) * 0.364, M(maxW)); g.restore(); };
/** a big eye: round-square white, a big pupil with two lights, a lid of its own colour; happy = a calm closed arc */
const eye = (p: Pen, x: number, y: number, rx: number, ry: number, look: [number, number], lid: number, lidC: string, ink: number, pk: number, happy: number, line = INK) => {
  if (lid > 0.88 || happy > 0.5) { const s = happy > 0.5 ? -1 : 1; p.stroke(thru([x - rx * 0.95, y + ry * 0.12], [x, y + s * ry * 0.5 + ry * 0.12], [x + rx * 0.95, y + ry * 0.12], 14), ink * 2, line); return; }
  const E = rrect(x - rx, y - ry, x + rx, y + ry, Math.min(rx, ry) * 0.8, 10); p.poly(E, WHITE, ink);
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, RQ_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? RQ_PAL.oMouth : col, 0);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017) * Math.sin(u * 6)]); } st(q); }
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else if (m === "bliss") st(thru([mx - M(0.075 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.075 * k), my - M(0.012)], 16));
  else st(thru([mx - M(0.1 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012)], 16));
};

// ---------------------------------------------------------------- SEVEN BANDS IN SIX PATTERNS (the same paint on an arch and on the chameleon)
/** map (u along 0..1, v across 0..1, 0 = the outer edge) -> card point; N = how many cells along */
export const paintBands = (p: Pen, map: (u: number, v: number) => P2, pat: Pat, N: number, n = 56, u0 = 0, u1 = 1) => {
  const cols = pat === "check" || pat === "brick" ? SEVEN.slice().reverse() : SEVEN, sqw = (x: number) => (((Math.floor(x) % 2) + 2) % 2 ? 1 : -1);
  const bd = (i: number, u: number) => (i <= 0 ? 0 : i >= 7 ? 1 : (i + (pat === "wave" ? 0.36 * Math.sin(u * N * Math.PI) : pat === "step" ? 0.3 * sqw(u * N * 1.2) : 0)) / 7), U: number[] = [];
  if (pat === "step") { const m = N * 1.2; for (let j = Math.floor(u0 * m); j <= Math.ceil(u1 * m); j++) for (const e of [1e-5, 0.25, 0.5, 0.75, 1 - 1e-5]) { const u = (j + e) / m; if (u >= u0 && u <= u1) U.push(u); } U.unshift(u0); U.push(u1); } else for (let j = 0; j <= n; j++) U.push(u0 + ((u1 - u0) * j) / n);
  const line = (i: number, dv = 0) => U.map((u) => map(u, bd(i, u) + dv));
  for (let i = 0; i < 7; i++) p.poly([...line(i), ...line(i + 1).reverse()], cols[i], 0);
  const cell = (a: number, b: number, v0: number, v1: number, c: string) => { const A = Math.max(u0, a), Z = Math.min(u1, b); if (Z - A < 1e-4) return; const q: P2[] = []; for (let k = 0; k <= 3; k++) q.push(map(A + ((Z - A) * k) / 3, v0)); for (let k = 3; k >= 0; k--) q.push(map(A + ((Z - A) * k) / 3, v1)); p.poly(q, c, 0); };
  if (pat === "check") for (let i = 0; i < 7; i++) for (let j = 0; j < N; j++) if ((i + j) % 2) cell(j / N, (j + 1) / N, i / 7, (i + 1) / 7, mixH(cols[i], i === 2 || i === 4 ? "#a02890" : "#fff4b0", 0.62));
  if (pat === "dots") for (let i = 0; i < 7; i++) for (let j = 0; j < N; j++) cell((j + 0.26 + 0.5 * (i % 2) * 0) / N, (j + 0.74) / N, (i + 0.24) / 7, (i + 0.76) / 7, i % 2 ? "#fff6d8" : mixH(cols[i], "#2a1050", 0.55));
  if (pat === "brick") for (let i = 0; i < 7; i++) for (let j = -1; j < N; j++) { const o = i % 2 ? 0.5 : 0; cell((j + o + 0.05) / N, (j + o + 0.95) / N, (i + 0.1) / 7, (i + 0.42) / 7, rgba("#ffffff", 0.3)); cell((j + o - 0.04) / N, (j + o + 0.04) / N, i / 7, (i + 1) / 7, INK); }
  if (pat === "plain" || pat === "wave" || pat === "step") for (let i = 0; i < 7; i++) p.poly([...line(i, 0.012), ...line(i, 0.05).reverse()], rgba("#ffffff", 0.36), 0);
  for (let i = 1; i < 7; i++) p.stroke(line(i), 3.4, rgba(INK, 0.75));
};
const PN: Record<Pat, number> = { plain: 10, check: 13, wave: 9, step: 12, brick: 8, dots: 13 };
// ---------------------------------------------------------------- A RAINBOW (the middle of its foot line = 0, 0): one broad flat arch, its ends run on down behind the hills
const archMap = (a: Arch) => { const m = (a.R + a.H) / 2, L = Math.PI * m * 0.98, tot = L + 2 * a.leg, bend = (x: number, y: number): P2 => { const k = clamp01(0.5 - x / (a.R * 1.4)), Y = y + a.hl * k + a.hr * (1 - k) - a.dip * Math.exp(-((x / (0.55 * a.R)) ** 2)); return [M(x + a.lean * Math.max(0, y)), -M(Y * a.flat)]; };
  return { tot, f: (u: number, v: number): P2 => { const s = u * tot, t = a.T * v; if (s < a.leg) return bend(-a.R + t, s - a.leg); if (s > a.leg + L) return bend(a.R - t, -(s - a.leg - L)); const A = Math.PI * (1 - (s - a.leg) / L); return bend(Math.cos(A) * (a.R - t), Math.sin(A) * (a.H - t)); }, u0: (A: number) => (a.leg + L * (1 - A / Math.PI)) / tot }; };
const mouthR = (p: Pen, m: string, x: number, y: number, k: number, lw: number) => { if (m === "o") p.poly(rrect(x - M(0.036 * k), y - M(0.024 * k), x + M(0.036 * k), y + M(0.032 * k), M(0.02 * k), 8), RQ_PAL.oMouth, 0); else mouthL(p, m, x, y, k, INK, lw); };
const drawArch = (p: Pen, a: Arch) => {
  const Q = archMap(a), N = Math.round(PN[a.pat] * (Q.tot / 3.4) * (0.25 / a.T) ** 0.5), out: P2[] = [], n = 80; for (let i = 0; i <= n; i++) out.push(Q.f(i / n, 0)); for (let i = n; i >= 0; i--) out.push(Q.f(i / n, 1));
  p.clip(out, () => { paintBands(p, Q.f, a.pat, N, 80); const L: P2[] = []; for (let i = 0; i <= n; i++) L.push(Q.f(i / n, 0.0)); p.stroke(L, 15, rgba("#fff6d0", 0.75)); }); p.poly(out, null, I + 1);
  if (!a.face || a.flat < 0.25) return;
  const c = Q.f(Q.u0(Math.PI / 2 + a.fa), 0.42), g = p.g, r = 0.3 * a.T * a.es; g.save(); g.translate(c[0], c[1]); g.rotate(-a.fa * 0.42 + a.roll); g.scale(1, Math.min(1.1, a.flat));
  const ex = r * 1.62, lid = a.pat === "check" || a.pat === "brick" ? "#7fa8ff" : "#ffb45a"; for (const sd of [-1, 1]) { p.poly(R(sd * (ex + r * 1.75) - r * 0.42, -r * 1.35, sd * (ex + r * 1.75) + r * 0.42, -r * 0.75, r * 0.16), rgba("#ff5a8a", Math.min(1, 0.45 + 0.35 * a.blush)), a.blush > 1.3 ? 3.5 : 0); eye(p, M(sd * ex), 0, M(r * 1.02), M(r), a.look, a.lid, lid, 6.5, 0.62 * a.pupil, a.happy, INK); if (a.lid < 0.88 && a.happy < 0.5) { const by = r * 1.22 + r * 0.16 * a.brow, d = r * 0.36 * a.worry; p.stroke([[M(sd * ex - r * 0.72), -M(by + (sd < 0 ? -d : d) * 0.5)], [M(sd * ex + r * 0.72), -M(by + (sd < 0 ? d : -d) * 0.5)]], 13, INK); } }
  mouthR(p, a.mouth, 0, M(r * 1.05), (r / 0.105) * a.mk * 0.95, 13); g.restore();
};
/** the calm brighter sky inside the bow (true of every real one) */
const drawInner = (p: Pen, a: Arch) => { const Q = archMap(a), q: P2[] = [], g = p.g; for (let i = 0; i <= 60; i++) q.push(Q.f(Q.u0(Math.PI) + (Q.u0(0) - Q.u0(Math.PI)) * (i / 60), 0.9)); const top = q.reduce((m, v) => Math.min(m, v[1]), 1e9), l = g.createLinearGradient(0, top, 0, M(0.1)); l.addColorStop(0, rgba("#ffe9c0", 0.42 * a.glow)); l.addColorStop(1, rgba("#ffd9a0", 0)); g.fillStyle = l; p.path(q, true); g.fill(); };
// ---------------------------------------------------------------- THE CHAMELEON (feet = 0; .92 broad, .57 high): low, broad, square, his tail one flat square folded against the back; the mouth stays shut
const drawCham = (p: Pen, c: Cham, lt: number) => {
  const SK = "#c0e85a", SD = "#5aa03a", LID = "#8ecc48", g = p.g;
  /** the old pattern, then the new one runs over him from the tail in uneven squares */
  const skin = (Q: P2[], x0: number, x1: number, y0: number, y1: number) => { const mp = (u: number, v: number): P2 => [M(x0 + (x1 - x0) * u), -M(y1 + (y0 - y1) * v)], cells = (x1 - x0) / 0.074; p.clip(Q, () => { paintBands(p, mp, c.pat, cells, 24); if (c.mix > 0.001) { const X = (x: number) => (0.5 - x) / 0.95, n = Math.ceil((x1 - x0) / 0.08); for (let i = 0; i < n; i++) for (let j = 0; j < 7; j++) { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n, w = 0.13 * ((i * 5 + j * 3) % 4) / 3; if (c.mix * 1.14 < X((a + b) / 2) * 0.99 + w) continue; const t = y1 + ((y0 - y1) * j) / 7, d = y1 + ((y0 - y1) * (j + 1)) / 7; g.save(); g.beginPath(); g.rect(M(a) - 0.6, -M(t) - 0.6, M(b - a) + 1.2, M(t - d) + 1.2); g.clip(); paintBands(p, mp, c.pat2, cells, 24); g.restore(); if (c.mix < 1 && c.mix * 1.14 < X((a + b) / 2) * 0.99 + w + 0.16) p.poly(R(a, d, b, t, 0.001), rgba("#fffbe0", 0.75), 4); } } const s = g.createLinearGradient(0, -M(y0 + 0.16), 0, -M(y0)); s.addColorStop(0, rgba("#2a1050", 0)); s.addColorStop(1, rgba("#2a1050", 0.38)); g.fillStyle = s; g.fillRect(M(x0), -M(y1), M(x1 - x0), M(y1 - y0)); }); };
  const w = c.wind; for (const [x, k] of [[-0.3, 0], [-0.1, 1], [0.14, 2], [0.32, 3]] as number[][]) { const sx = w * (0.05 + 0.015 * Math.sin(k * 2)); box(p, R(x - 0.07 + sx, -0.0 - 0.012 * w * (k % 2), x + 0.07 + sx, 0.085, 0.022), SK, SD, lt, 0.14, 6); }
  { const Q = R(0.2, 0.1, 0.5, 0.41, 0.045); skin(Q, 0.2, 0.5, 0.1, 0.41); p.poly(Q, null, I); p.stroke(Z([[0.43, 0.41], [0.43, 0.17], [0.27, 0.17], [0.27, 0.33], [0.35, 0.33]]), 13, INK); }
  { const Q = R(-0.2, 0.05, 0.4, 0.45, 0.07, 10); skin(Q, -0.2, 0.4, 0.05, 0.45); rim(p, Q, lt, "rgba(255,250,214,0.8)"); p.poly(Q, null, I); }
  { const K = R(-0.33, 0.5, 0.0, 0.585, 0.02); p.gradFill(K, "#ffd23a", "#f0861e", lt, 0.4); p.poly(K, null, 6); for (const x of [-0.25, -0.165, -0.08]) p.stroke(Z([[x, 0.515], [x, 0.585]]), 5, INK); }
  const H = R(-0.45, 0.085, 0.115, 0.525, 0.075, 10); skin(H, -0.45, 0.115, 0.3, 0.525); p.clip(H, () => { const L = R(-0.6, -0.1, 0.3, 0.3, 0.001); p.gradFill(L, SK, SD, lt, 0.4); p.stroke(Z([[-0.6, 0.3], [0.3, 0.3]]), 6, INK); for (const [x, y] of [[-0.4, 0.13], [0.05, 0.14], [0.02, 0.19]]) p.poly(R(x - 0.016, y - 0.012, x + 0.016, y + 0.012, 0.004), rgba("#3f8a34", 0.7), 0); }); rim(p, H, lt, "rgba(255,255,220,0.85)"); p.poly(H, null, I);
  for (const [sd, lk, ld] of [[-1, c.lookL, c.lid], [1, c.lookR, c.lidR]] as [number, [number, number], number][]) { const x = -0.168 + sd * 0.142, y = 0.345; box(p, R(x - 0.124, y - 0.112, x + 0.124, y + 0.122, 0.035), SK, SD, lt, 0.2, 6); p.poly(R(x - 0.1, y + 0.092, x + 0.1, y + 0.108, 0.004), rgba("#f8ffc8", 0.85), 0); eye(p, M(x), -M(y), M(0.088), M(0.084), lk, ld, LID, 6, 0.6, 0, INK); }
  for (const x of [-0.2, -0.136]) p.poly(R(x - 0.011, 0.205, x + 0.011, 0.219, 0.003), "#2f6a30", 0);
  const my = -M(0.158); if (c.mouth === "flat") { p.stroke(thru([M(-0.37), my + 8], [M(-0.168), my - 2], [M(0.035), my + 8], 14), 12, INK); for (const sd of [-1, 1]) p.stroke([[M(-0.168 + sd * 0.2), my + 5], [M(-0.168 + sd * 0.222), my + 15]], 10, INK); } else mouthL(p, c.mouth, M(-0.168), my, 1.6, INK, 12);
};
// ---------------------------------------------------------------- THE VISITORS (feet = 0; 1 broad): broad low boxes with a short neck
const VC: Record<VK, { a: string; b: string; f: string; lid: string }> = { sheep: { a: "#fff2e4", b: "#c8a8d8", f: "#4a3a7a", lid: "#6a58a0" }, cow: { a: "#e8743a", b: "#a03838", f: "#ffc890", lid: "#e89a68" }, puffin: { a: "#3a3a8a", b: "#1c1c50", f: "#fff4e8", lid: "#c8b8e0" }, badger: { a: "#8a78b8", b: "#4a3a78", f: "#fff0e4", lid: "#c0a8d0" } };
const drawVis = (p: Pen, v: Vis, lt: number) => {
  const C = VC[v.k], g = p.g; void g; for (const sd of [-1, 1]) box(p, R(sd * 0.26 - 0.13, 0, sd * 0.26 + 0.13, 0.1, 0.02), v.k === "puffin" ? "#ff9a3a" : "#4a3a6a", v.k === "puffin" ? "#d05a24" : "#241a44", lt, 0.2, 6);
  const wav: P2[] = R(-0.5, 0.06, 0.5, 0.82, 0.1, 6), Q = v.k === "sheep" ? wav.flatMap((q, i): P2[] => { const z = wav[(i + 1) % wav.length], l = Math.hypot(z[0] - q[0], z[1] - q[1]), n = Math.max(1, Math.round(l / M(0.045))); return Array.from({ length: n }, (_, k) => { const u = k / n, x = q[0] + (z[0] - q[0]) * u, y = q[1] + (z[1] - q[1]) * u, e = l > M(0.2) ? M(0.013) * Math.sin(u * Math.round(l / M(0.17)) * Math.PI * 2) : 0; return Math.abs(z[0] - q[0]) > Math.abs(z[1] - q[1]) ? [x, y + e] : [x + e, y]; }); }) : wav;
  if (v.k === "cow") for (const sd of [-1, 1]) { box(p, R(sd * 0.52 - 0.13, 0.62, sd * 0.52 + 0.13, 0.72, 0.03), C.a, C.b, lt, 0.2, 6); box(p, R(sd * 0.36 - 0.17, 0.8, sd * 0.36 + 0.17, 0.89, 0.03), "#fff0c8", "#d8a878", lt, 0.2, 6); }
  if (v.k === "sheep" || v.k === "badger") for (const sd of [-1, 1]) box(p, R(sd * 0.47 - 0.12, 0.6, sd * 0.47 + 0.12, 0.71, 0.03), v.k === "sheep" ? "#5a4a90" : C.a, v.k === "sheep" ? "#2f2458" : C.b, lt, 0.2, 6);
  p.shadedFill(Q, C.a, C.b, lt, M(0.95), 0.3); const fy = 0.46;
  p.clip(Q, () => {
    if (v.k === "sheep") { for (const y of [0.18, 0.72]) p.stroke(Array.from({ length: 25 }, (_, i): P2 => [M(-0.5 + i / 24), -M(y + 0.014 * Math.sin(i * 0.9))]), 5, rgba("#8a68b0", 0.6)); }
    if (v.k === "cow") { p.poly(Z([[-0.6, 0.9], [0.6, 0.9], [0.6, 0.7], [0.3, 0.665], [0.02, 0.695], [-0.26, 0.66], [-0.6, 0.7]]), "#ffa050", 6); p.poly(R(-0.6, 0, 0.6, 0.16, 0.001), "#8a2c3c", 0); }
    if (v.k === "puffin") p.poly(R(-0.6, 0, 0.6, 0.22, 0.001), "#fff4e8", 5);
    if (v.k === "badger") p.poly(R(-0.6, 0, 0.6, 0.18, 0.001), "#ff6a8a", 5);
  }); rim(p, Q, lt, "rgba(255,244,205,0.85)"); p.poly(Q, null, I);
  const face = v.k === "cow" ? R(-0.34, 0.12, 0.34, 0.36, 0.05) : R(-0.4, 0.17, 0.4, 0.7, 0.08); p.gradFill(face, C.f, mixH(C.f, "#5a2a6a", 0.25), lt, 0.4); if (v.k === "badger") p.clip(face, () => { for (const sd of [-1, 1]) p.poly(R(sd * 0.21 - 0.1, 0.1, sd * 0.21 + 0.1, 0.8, 0.001), "#3a2c66", 0); }); p.poly(face, null, 5.5);
  const e = 0.125; for (const sd of [-1, 1]) { eye(p, M(sd * 0.2), -M(fy + 0.05), M(e), M(e), v.look, v.lid, C.lid, 6, 0.6, v.happy, v.k === "sheep" || v.k === "badger" ? (v.happy || v.lid > 0.88 ? "#fff0e0" : INK) : INK); if (v.brow > 0.4 && v.lid < 0.85 && v.happy < 0.5) p.stroke([[M(sd * 0.2 - 0.07), -M(fy + 0.05 + e + 0.04 + 0.012 * v.brow)], [M(sd * 0.2 + 0.07), -M(fy + 0.05 + e + 0.04 + 0.012 * v.brow)]], 11, v.k === "sheep" || v.k === "badger" ? "#e8c8ff" : INK); p.poly(R(sd * 0.36 - 0.055, 0.29, sd * 0.36 + 0.055, 0.35, 0.02), rgba("#ff5a7a", 0.75), 0); if (v.spec > 0.03) SEVEN.forEach((c, i) => p.poly(R(sd * 0.31 - 0.1 + i * 0.029, 0.2, sd * 0.31 - 0.1 + (i + 1) * 0.029, 0.4, 0.001), rgba(c, 0.85 * v.spec), 0)); }
  if (v.k === "puffin") { box(p, R(-0.13, 0.22, 0.13, 0.38, 0.03), "#ff9a3a", "#d8483a", lt, 0.2, 6); p.stroke(Z([[-0.13, 0.29], [0.13, 0.29]]), 7, INK); p.poly(R(-0.13, 0.33, 0.13, 0.355, 0.004), "#ffe08a", 0); return; }
  const ln = v.k === "sheep" ? "#ffe8f0" : INK; p.poly(R(-0.05, 0.33, 0.05, 0.375, 0.015), v.k === "sheep" ? "#ff9ab0" : "#3a1c44", 0); if (v.mouth === "o") p.poly(R(-0.035, 0.215, 0.035, 0.28, 0.025), v.k === "sheep" ? "#1c1238" : RQ_PAL.oMouth, 0); else mouthL(p, v.mouth, 0, -M(0.255), 0.95, ln, 12);
};
// ---------------------------------------------------------------- A RAINDROP (middle = 0, 0; 1 broad, .94 high): one square, soft-cornered block of glass with a face
const drawDrop = (p: Pen, d: Drop, lt: number) => {
  const Q = R(-0.5, -0.47, 0.5, 0.47, 0.13, 12), g = p.g, k = d.glow, a = k < 0.5 ? mixH("#a4c2ff", "#9cf0dc", k * 2) : mixH("#9cf0dc", "#ffe27a", k * 2 - 1), b = k < 0.5 ? mixH("#5a4ad8", "#2aa8b8", k * 2) : mixH("#2aa8b8", "#f0a838", k * 2 - 1); p.shadedFill(Q, a, b, lt, M(1.0), 0.3);
  p.clip(Q, () => { if (k > 0.02) glow(p, 0, 0, M(0.62), "#fff3a0", 0.6 * k); p.poly(R(-0.6, -0.6, 0.6, -0.33, 0.001), rgba("#3a2ca8", 0.3 * (1 - k * 0.6)), 0); p.poly(Z([[-0.43, 0.14], [-0.43, 0.37], [-0.2, 0.41], [-0.24, 0.355], [-0.36, 0.33], [-0.375, 0.14]]), rgba("#ffffff", 0.95), 0); p.poly(R(-0.13, 0.36, -0.05, 0.4, 0.012), rgba("#ffffff", 0.9), 0); p.poly(Z([[0.44, -0.12], [0.44, -0.36], [0.2, -0.41], [0.26, -0.35], [0.38, -0.32], [0.39, -0.12]]), rgba("#ffffff", 0.45), 0);
    const T = R(-0.42, -0.39, 0.42, 0.39, 0.09); p.stroke([...T, T[0]], 5, rgba("#ffffff", 0.38)); }); void g; rim(p, Q, lt, "rgba(255,240,205,0.9)"); p.poly(Q, null, I + 0.6);
  const e = 0.115; for (const sd of [-1, 1]) { p.poly(R(sd * 0.32 - 0.05, -0.125, sd * 0.32 + 0.05, -0.065, 0.02), rgba("#ff5a9a", 0.7), 0); eye(p, M(sd * 0.18), -M(0.055), M(e), M(e), d.look, d.lid, mixH("#9a94f0", "#ffd890", k), 6, 0.6, d.happy, INK); if (d.brow > 0.4 && d.lid < 0.85 && d.happy < 0.5) p.stroke([[M(sd * 0.18 - 0.065), -M(0.055 + e + 0.03 + 0.016 * d.brow)], [M(sd * 0.18 + 0.065), -M(0.055 + e + 0.03 + 0.016 * d.brow)]], 11, "#4a34a0"); }
  mouthR(p, d.mouth, 0, M(0.135), 0.85, 12);
};
const LC7 = [...SEVEN, "#ffd23a"];
const drawLight = (p: Pen, c: number) => { const Q = R(-0.5, -0.5, 0.5, 0.5, 0.12, 8); p.poly(Q, LC7[c], 0); p.poly(R(-0.32, -0.32, 0.32, 0.32, 0.08), mixH(LC7[c], "#ffffff", c === 7 ? 0.65 : 0.45), 0); p.poly(Q, null, 9); };
const drawSign = (p: Pen, lt: number) => { p.poly(R(-0.37, -0.03, 0.37, 0.34, 0.03), "#8a3048", 8); const q = R(-0.37, 0, 0.37, 0.375, 0.03); p.gradFill(q, "#fff2c8", "#ffc468", lt, 0.5); p.poly(q, null, 8); p.poly(R(-0.335, 0.035, 0.335, 0.34, 0.02), null, 5); txt(p, "NOPE", 0, 0.187, 0.245, "#c02048", 0.6); };

const infoOf = (o: unknown, n = 100) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, n) : v));
const sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
const archBB = (a: Arch): [number, number, number, number] => [-a.R - 0.06 - Math.abs(a.lean), -a.leg - 0.05, a.R + 0.06 + Math.abs(a.lean) * 2, a.H * Math.max(1, a.flat) + Math.abs(a.hl) + Math.abs(a.hr) + 0.14];
export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = Math.round(t * 3e4) / 1e3, B = camOf(id, F(t), cam), lt = lightOf(cam);
  archesAt(f).forEach((a, i) => { const [A, r] = far(B, a.p, a.z - 0.02 * i), bb = crop(B, A, r, archBB(a)); if (!bb) return; const { p: _p, key: _k, z: _z, ...o } = a; void _p; void _k; void _z; card(out, B, "arch|" + infoOf(o, 400), A, bb, 0, r, (p) => drawArch(p, a), 1, 0); });
  const c = chamAt(f); if (c) { const { p: P, s, roll, hop, ...r } = c; card(out, B, "cham|" + infoOf(r), at(P, 0, hop, 0), [-0.52, -0.06, 0.6, 0.68], roll, s, (p) => sqz(p, c.sq, () => drawCham(p, c, lt)), 1, 0); }
  for (const v of visAt(f)) { const [A, r] = far(B, v.p, v.z), { p: _p, key: _k, z: _z, s, hop, roll, ...o } = v; void _p; void _k; void _z; card(out, B, "vis|" + infoOf(o, 50), at(A, 0, hop * r, 0), [-0.7, -0.05, 0.7, 1.05], roll, s * r, (p) => sqz(p, v.sq, () => drawVis(p, v, lt)), 1, 0); }
  for (const d of dropsAt(f)) { const [A, r] = far(B, d.p, d.z), { p: _p, key: _k, z: _z, s, roll, ...o } = d; void _p; void _k; void _z; card(out, B, "drop|" + infoOf(o, 25), A, [-0.6, -0.58, 0.6, 0.58], roll, s * r, (p) => sqz(p, d.sq, () => drawDrop(p, d, lt)), 1, 0); }
  lightsAt(f).forEach((l: Lt, i) => { const [A, r] = far(B, l.p, l.z + 0.0012 * (i % 40)); card(out, B, "light|" + l.c, A, [-0.56, -0.56, 0.56, 0.56], l.roll, l.s * r, (p) => drawLight(p, l.c), 1.1, 0); });
  const sg = signAt(f); if (sg > 0.02) card(out, B, "sign|" + rk(sg, 50), at(PL.nope, 0.375, 0.385, 0.03), [-0.42, -0.08, 0.42, 0.5], 0.02 * Math.sin((f - 537) * 0.8) * Math.exp(-Math.max(0, f - 537) / 5), 1, (p) => { p.g.save(); p.g.scale(1, sg); drawSign(p, lt); p.g.restore(); }, 1, 0);
  void ASPECT; return out;
};
/** see-through cards: the bright sky inside every bow, and the arch that lies over BEAN while he sinks straight through it */
export const softCards = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * 3e4) / 1e3, B = camOf(id, F(t), cam), put = (key: string, a: Arch, z: number, bb0: [number, number, number, number], K: number, draw: (p: Pen) => void) => { const [A, r] = far(B, a.p, z), bb = crop(B, A, r, bb0); if (!bb) return; const w = bb[2] - bb[0], h = bb[3] - bb[1], k = K / Math.max(w, h), cw = Math.ceil((w * k) / 32) * 32, ch = Math.ceil((h * k) / 32) * 32, cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2; out.push({ key: key + bb.map((v) => rk(v, 300)).join(), cw, ch, soft: true, x: A[0] + cx * r, y: A[1] + cy * r, z: A[2], w: (cw / k) * r, h: (ch / k) * r, draw: (p) => { const g = p.g, u = k / UM; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate(-cx * UM, cy * UM); g.lineJoin = "round"; draw(p); g.restore(); } } as FxPlace); };
  archesAt(f).forEach((a, i) => { if (a.glow > 0.02 && a.flat > 0.9) put(`inner|${i}|` + infoOf([a.R, a.H, a.T, a.dip, a.glow, a.lean], 100), a, a.z - 0.03 - 0.02 * i, archBB(a), 384, (p) => drawInner(p, a)); });
  const th = throughAt(f), a = archesAt(f)[0]; if (th > 0.02 && a) put("thr|" + rk(th, 30) + infoOf([a.H, a.dip], 200), a, 0.3, [-0.56, -0.2, 0.3, 1.4], 900, (p) => { p.g.globalAlpha = 0.5 * th; const Q = archMap(a); const u: P2[] = []; for (let i = 0; i <= 80; i++) u.push(Q.f(i / 80, 0)); for (let i = 80; i >= 0; i--) u.push(Q.f(i / 80, 1)); p.clip(u, () => paintBands(p, Q.f, a.pat, 10, 80)); p.g.globalAlpha = 1; });
  return out;
};
