// OWNER: cast. Everybody and everything painted on its own card in the same line as BEAN: THE DOOR (a broad square character), THE CAT, THE CHARGES (square cheeky passengers), the shoe that is a tram, the water drop, the winter air, the storm cloud, the flat stars, the boards.
// A card = an anchor (world), a box round it (units, y up) and a drawing in card units. Pure functions of (id, t).
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { CamInfo } from "../bridge/cast";
import { V3, ZP_PAL, FPS, PL, DR, Door, Cat, Charge, Drop, Star, Slot, SLOTS, BOARD, BEAT, Q0, doorAt, catAt, starsAt, crowdAt, shoeAt, dropAt, signAt, airAt, voltAt, voltPop, flipAt, cloudAt, aboard, leapU, hallX, shotAt, at, k1, ring, smooth, clamp01, lidEnv, hash2, placeOf } from "./story";
import { actAt } from "./zp_act";
import { HAT_UP } from "./zp_head";
import { P2, UM, rrect, thru, rgba, glow, WHITE, inkScaled, lightOf, camOf, F, lerp } from "./zp_kit";
import { CamB, ndc, visH } from "./zp_cam";
export type Big = { key: string; cw: number; ch: number; draw: (p: Pen) => void; p: THREE.Vector3; w: number; h: number; yaw: number; roll: number };
const M = (m: number) => m * UM, rk = (v: number, n = 200) => Math.round(v * n) / n, I = 6.6, INK = "#241736";
/** the clean card of one thing: bb = [x0, y0, x1, y1] (units from the anchor, y up); S = metres per unit; yaw0 = fixed (a door in its wall) */
const card = (out: Big[], B: CamB, key: string, A: V3, bb: [number, number, number, number], roll: number, S: number, draw: (p: Pen) => void, inkK = 1, yaw0?: number) => {
  const [, , d] = ndc(B, A); if (d < 0.2) return; const w = (bb[2] - bb[0]) * S, h = (bb[3] - bb[1]) * S, ppm = 2560 / visH(B, d), k0 = Math.min(ppm * 1.05, 2048 / Math.max(w, h)), k = Math.pow(2, Math.ceil(Math.log2(k0) * 4) / 4), kk = Math.min(k, 2048 / Math.max(w, h)), cw = Math.ceil((w * kk) / 32) * 32, ch = Math.ceil((h * kk) / 32) * 32, u = (kk * S) / UM, ink = Math.round(inkK * Math.max(0.24, Math.min(2.2, Math.pow(2.2 / ((ppm * S) / UM), 0.6))) * 20) / 20;
  const cx = ((bb[0] + bb[2]) / 2) * S, cy = ((bb[1] + bb[3]) / 2) * S, yaw = yaw0 ?? Math.atan2(B.C[0] - A[0], B.C[2] - A[2]), c = Math.cos(roll), s = Math.sin(roll), lx = cx * c - cy * s, ly = cx * s + cy * c;
  out.push({ key: `${key}|${ink}|${cw}x${ch}`, cw, ch, w: cw / kk, h: ch / kk, yaw, roll, p: new THREE.Vector3(A[0] + Math.cos(yaw) * lx, A[1] + ly, A[2] - Math.sin(yaw) * lx), draw: (p) => { const g = p.g; g.save(); g.translate(cw / 2, ch / 2); g.scale(u, u); g.translate((-cx / S) * UM, (cy / S) * UM); g.lineJoin = "round"; g.lineCap = "round"; inkScaled(p, ink, () => { const o = p.ol; p.ol = 5; draw(p); p.ol = o; }); g.restore(); } });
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
  p.clip(E, () => { const q = Math.min(rx, ry) * pk, px = x + look[0] * (rx - q) * 0.92, py = y + look[1] * (ry - q) * 0.95; p.dot(px, py, q, ZP_PAL.pupil); p.dot(px - q * 0.32, py - q * 0.38, q * 0.38, WHITE); p.dot(px + q * 0.36, py + q * 0.4, q * 0.18, rgba(WHITE, 0.9)); if (lid > 0.04) { const yl = y - ry * 1.04 + 2.05 * ry * lid; p.poly([[x - rx * 1.4, y - ry * 1.6], [x + rx * 1.4, y - ry * 1.6], [x + rx * 1.4, yl], [x - rx * 1.4, yl]], lidC, ink); } }); p.poly(E, null, ink);
};
/** closed mouths; col = the line's colour */
const mouthL = (p: Pen, m: string, mx: number, my: number, k: number, col: string, lw = 12) => {
  const st = (q: P2[], w = lw) => p.stroke(q, w, col);
  if (m === "grin") { st(thru([mx - M(0.13 * k), my - M(0.02)], [mx, my + M(0.05 * k)], [mx + M(0.13 * k), my - M(0.02)], 18)); for (const sd of [-1, 1]) st([[mx + sd * M(0.13 * k + 0.012), my - M(0.034)], [mx + sd * M(0.13 * k - 0.006), my - M(0.01)]], lw * 0.8); }
  else if (m === "tight") st([[mx - M(0.09 * k), my], [mx + M(0.09 * k), my]]);
  else if (m === "o") p.poly(rrect(mx - M(0.034 * k), my - M(0.022 * k), mx + M(0.034 * k), my + M(0.028 * k), M(0.02), 8), col === INK ? ZP_PAL.oMouth : col, 0);
  else if (m === "wobble") { const q: P2[] = []; for (let i = 0; i <= 24; i++) { const u = i / 12 - 1; q.push([mx + u * M(0.11 * k), my + M(0.017) * Math.sin(u * 6)]); } st(q); }
  else if (m === "flat") st([[mx - M(0.07 * k), my], [mx + M(0.07 * k), my]]);
  else if (m === "bliss") st(thru([mx - M(0.075 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.075 * k), my - M(0.012)], 16));
  else st(thru([mx - M(0.1 * k), my - M(0.012)], [mx, my + M(0.034 * k)], [mx + M(0.1 * k), my - M(0.012)], 16));
};

// ---------------------------------------------------------------- THE DOOR (feet = 0, 0; 1 wide, 2 high)
const drawDoor = (p: Pen, d: Door, lt: number) => {
  const N = d.next, BR: [string, string] = N ? ["#ff9a6a", "#c4483a"] : ["#ffd76a", "#c8801e"], ST: [string, string] = N ? ["#3fc4a8", "#137a78"] : ["#6f9ede", "#33569c"], HI: [string, string] = N ? ["#7fe4c4", "#2fa894"] : ["#a4c8f4", "#5f8ed0"], w = DR.w, h = DR.h, m = d.mir;
  const Q = R(-w, 0, w, h, 0.035); p.shadedFill(Q, BR[0], BR[1], lt, M(0.9), 0.4); p.poly(Q, null, I);
  const S0 = R(-w + 0.065, 0.065, w - 0.065, h - 0.065, 0.02); p.gradFill(S0, ST[0], ST[1], lt, 0.4); p.poly(S0, null, 5);
  // the face panel: one calm light field; under it a brass rail and a low field
  const F0 = R(-w + 0.11, 1.12, w - 0.11, h - 0.11, 0.03); p.gradFill(F0, HI[0], HI[1], lt, 0.35); p.poly(F0, null, 5); const L0 = R(-w + 0.11, 0.11, w - 0.11, 0.52, 0.03); p.gradFill(L0, HI[1], ST[1], lt, 0.35); p.poly(L0, null, 5);
  { const r0 = R(-w + 0.07, 0.505, w - 0.07, 0.56, 0.01); p.gradFill(r0, BR[0], BR[1], lt, 0.4); p.poly(r0, null, 5); }
  p.clip(S0, () => p.poly(Z([[-0.5, 1.0], [-0.12, 1.0], [0.62, 2.2], [0.3, 2.2]]), "rgba(255,255,255,0.12)", 0));
  // the plate: big, square, polished; no hole, no knob
  { const x = -m * DR.px, P0 = R(x - DR.pw, DR.p0, x + DR.pw, DR.p1, 0.02); p.poly(R(x - DR.pw - 0.012, DR.p0 - 0.024, x + DR.pw + 0.012, DR.p1, 0.02), rgba(INK, 0.45), 0); p.gradFill(P0, "#fff0a4", "#e8a02c", lt, 0.45); p.clip(P0, () => { p.poly(Z([[x - 0.16, DR.p0 + 0.06], [x - 0.16, DR.p0 + 0.2], [x + 0.06, DR.p1 + 0.04], [x + 0.2, DR.p1 + 0.04]]), rgba("#fffbe0", 0.55 + 0.35 * d.glint), 0); }); p.poly(P0, null, I); const q = R(x - DR.pw + 0.035, DR.p0 + 0.035, x + DR.pw - 0.035, DR.p1 - 0.035, 0.012); p.stroke([...q, q[0]], 5, "#a8641a"); }
  // the face
  const y = DR.face, col = "#2a1a4a"; for (const sd of [-1, 1]) p.poly(R(sd * 0.27 - 0.055, y - 0.21, sd * 0.27 + 0.055, y - 0.145, 0.02), rgba("#ff6a5a", 0.3 + 0.4 * d.blush), 0);
  for (const sd of [-1, 1]) { const x = sd * 0.16, r = 0.108; eye(p, M(x), -M(y), M(r), M(r * 1.06), d.look, d.lid, HI[1], 6, 0.56 * d.pupil, d.happy);
    // the eyebrows: broad flat bars; the shock has scorched and bent them
    const by = y + r + 0.055 + 0.026 * d.brow + (d.crook ? (sd < 0 ? 0.03 : -0.012) * d.crook : 0), tilt = sd * 0.26 * d.worry * -1 + d.crook * (sd < 0 ? 0.42 : 0.3), c = d.singe > 0.3 ? "#2a2036" : N ? "#8a3428" : "#7a4a1e", g = p.g; g.save(); g.translate(M(x), -M(by)); g.rotate(-tilt * -1); const q: P2[] = d.singe > 0.3 ? Z([[-0.098, -0.022], [-0.05, -0.028], [-0.028, -0.012], [0.006, -0.028], [0.1, -0.022], [0.092, 0.024], [0.044, 0.03], [0.018, 0.016], [-0.02, 0.03], [-0.1, 0.02]]) : R(-0.098, -0.024, 0.098, 0.024, 0.008); p.poly(q, c, 3.5); if (d.singe > 0.3) p.poly(Z([[-0.08, 0.008], [0.03, 0.006], [0.03, 0.016], [-0.08, 0.018]]), "#6a5a78", 0); g.restore(); }
  { const mx = M(0.012 * d.look[0]), my = -M(y - 0.245); if (d.mouth === "sad") p.stroke(thru([mx - M(0.075), my + M(0.022)], [mx, my - M(0.022)], [mx + M(0.075), my + M(0.022)], 14), 12, col); else if (d.mouth === "purse") { p.stroke(thru([mx + M(0.0), my + M(0.004)], [mx + M(0.035), my - M(0.008)], [mx + M(0.07), my + M(0.002)], 10), 13, col); } else mouthL(p, d.mouth, mx, my, d.mouth === "grin" ? 1.1 : 1, INK, 12); }
};
/** the rubber mat, the next door's own idea: broad, dark, with big square dimples; its top edge hides everything metal */
const drawMat = (p: Pen, u: number, lt: number) => { const y1 = 1.16 * u - 0.02, w = 0.47, Q = R(-w, -0.4, w, y1, 0.03); p.gradFill(Q, "#5a4a8a", "#2a1f52", lt, 0.4); p.clip(Q, () => { for (let j = 0; j < 5; j++) for (let i = -2; i <= 2; i++) p.poly(R(i * 0.178 - 0.06, y1 - 0.25 - j * 0.178, i * 0.178 + 0.06, y1 - 0.13 - j * 0.178, 0.015), "#3c2f6c", 0); p.poly(R(-w - 0.1, y1 - 0.075, w + 0.1, y1 + 0.1, 0.001), "#ff7a4a", 5); }); p.poly(Q, null, I); };
// ---------------------------------------------------------------- THE CAT (feet = 0, 0): broad, square, short legs; never impressed
const drawCat = (p: Pen, c: Cat, lt: number) => {
  const fl = c.fl, W = 0.25 + 0.27 * fl, Ht = 0.33 + 0.36 * fl, y0 = c.loaf ? 0.0 : 0.05, A = "#93b4f0", B0 = "#4a62b4", CR = "#fff0d8", cy = y0 + Ht / 2;
  if (!c.loaf) { const w = ((c.step - 149) / 10.9) * Math.PI; [-0.62, -0.24, 0.24, 0.62].forEach((x, i) => { const l = 0.035 * Math.max(0, Math.sin(w + (i % 2 ? Math.PI : 0))); box(p, R(x * W - 0.052, l, x * W + 0.052, 0.16 + l, 0.02), i % 3 ? CR : A, B0, lt, 0.12, 5.5); }); }
  for (const sd of [-1, 1]) { const x = sd * W * 0.66, yb = y0 + Ht * 0.9, k = 0.085 + 0.03 * fl; const e = Z([[x - k, yb - 0.04], [x - k * 0.5 + sd * 0.02, yb + k * 1.15], [x + k * 0.5 + sd * 0.02, yb + k * 1.15], [x + k, yb - 0.04]]); box(p, e, A, B0, lt, 0.2); p.poly(Z([[x - k * 0.42, yb - 0.02], [x - k * 0.16 + sd * 0.012, yb + k * 0.66], [x + k * 0.16 + sd * 0.012, yb + k * 0.66], [x + k * 0.42, yb - 0.02]]), "#ff9a8a", 0); }
  // the fur: a square cushion; the more charge, the more of it stands off in broad flat tufts
  const n = 32, q: P2[] = []; for (let i = 0; i < n; i++) for (const [du, tip] of [[0, 0], [0.5, 1]]) { const an = ((i + du) / n) * Math.PI * 2, co = Math.cos(an), si = Math.sin(an), e = 0.42, x = Math.sign(co) * Math.pow(Math.abs(co), e), y = Math.sign(si) * Math.pow(Math.abs(si), e), low = y < -0.9 ? 0 : 1, k = 1 + tip * low * (0.012 + 0.075 * fl) * (0.8 + 0.4 * hash2(i, 3)); q.push([M(x * W * k), -M(cy + y * (Ht / 2) * k)]); }
  p.shadedFill(q, A, B0, lt, M(W * 1.7), 0.3); p.clip(q, () => { glow(p, -M(W * 0.4), -M(y0 + Ht * 0.9), M(W * 0.9), "#dce8ff", 0.6); for (const sd of [-1, 1]) for (const y of [0.3, 0.62]) p.poly(Z([[sd * W * 1.2, y0 + Ht * y], [sd * W * 0.8, y0 + Ht * y + 0.004], [sd * W * 0.8, y0 + Ht * (y + 0.12)], [sd * W * 1.2, y0 + Ht * (y + 0.12)]]), "#5f7cd0", 0); for (const x of [-1, 0, 1]) p.poly(R(x * 0.066 - 0.02, y0 + Ht * 0.86, x * 0.066 + 0.02, y0 + Ht * 1.2, 0.004), "#5f7cd0", 0); p.poly(R(-W * 1.2, y0 - 0.1, W * 1.2, y0 + Ht * 0.1, 0.001), rgba("#38489a", 0.5), 0); }); rim(p, q, lt, "rgba(244,248,255,0.8)"); p.poly(q, null, I);
  const k = 1 + 0.22 * fl, ey = y0 + Ht * 0.6, mz = R(-0.105 * k, ey - 0.165 * k, 0.105 * k, ey - 0.052 * k, 0.045); p.poly(mz, CR, 0); if (c.loaf) for (const sd of [-1, 1]) box(p, R(sd * 0.1 * k - 0.058, 0, sd * 0.1 * k + 0.058, 0.062, 0.02), CR, "#d8a888", lt, 0.12, 5);
  for (const sd of [-1, 1]) { eye(p, M(sd * 0.1 * k), -M(ey), M(0.064 * k), M(0.064 * k), c.look, c.lid, "#6f8ee0", 5.5, 0.62, 0); const by = -M(ey + 0.098 * k + 0.03 * c.brow * (sd > 0 ? 1 : 0)); p.stroke([[M(sd * 0.1 * k - 0.045), by], [M(sd * 0.1 * k + 0.045), by]], 11, "#33488f"); }
  p.poly(R(-0.03 * k, ey - 0.088 * k, 0.03 * k, ey - 0.054 * k, 0.01), "#ff7a7a", 4); p.stroke([[-M(0.04 * k), -M(ey - 0.128 * k)], [M(0.04 * k), -M(ey - 0.128 * k)]], 10, INK);
};
// ---------------------------------------------------------------- A CHARGE (feet = 0, 0; 1 x 1): a cheeky square passenger
const HATS: [string, string][] = [["#2ab4b0", "#0f6a7c"], ["#ff6a52", "#b82c40"], ["#8a5cf0", "#4a28a0"], ["#3f9a4a", "#1c5a40"], ["#3a5ad0", "#1c2c80"]];
const drawCharge = (p: Pen, c: Charge, lt: number) => {
  const g = p.g, fx = 1 + 0.2 * c.flat; g.save(); g.scale(fx, 1 + 0.04 * c.flat); for (const sd of [-1, 1]) box(p, R(sd * 0.24 - 0.13, 0, sd * 0.24 + 0.13, 0.13, 0.04), "#d8701c", "#8a3a1c", lt, 0.2);
  const Q = R(-0.47, 0.07, 0.47, 0.96, 0.13, 10); p.shadedFill(Q, "#fff06a", "#f59a1a", lt, M(0.85), 0.3); p.clip(Q, () => { p.poly(R(-0.6, 0, 0.6, 0.2, 0.001), "#f0861e", 0); if (c.flat) glow(p, 0, -M(0.5), M(0.55), "#fff8c0", 0.7); }); rim(p, Q, lt, "rgba(255,255,226,0.9)"); p.poly(Q, null, I);
  for (const sd of [-1, 1]) p.poly(R(sd * 0.33 - 0.075, 0.33, sd * 0.33 + 0.075, 0.42, 0.03), rgba("#ff5a4a", 0.55), 0);
  const e = 0.158 * (1 + 0.16 * c.eyeK); for (const sd of [-1, 1]) { const x = M(sd * 0.195), y = -M(0.6); eye(p, x, y, M(e), M(e * 1.06), c.look, c.lid, "#f5a62a", 6, 0.6, c.happy); if (c.glint > 0.05 && c.happy < 0.5) { const s = M(0.085) * c.glint, px = x + c.look[0] * M(0.05); p.poly([[px, y - s], [px + s * 0.36, y - s * 0.36], [px + s, y], [px + s * 0.36, y + s * 0.36], [px, y + s], [px - s * 0.36, y + s * 0.36], [px - s, y], [px - s * 0.36, y - s * 0.36]], "#ffe45a", 0); } }
  mouthL(p, c.mouth, 0, -M(0.31), c.mouth === "grin" ? 1.35 : 1.25, INK, 15);
  const [h0, h1] = HATS[c.hat]; if (c.hat === 0) { box(p, R(-0.36, 0.92, 0.36, 1.12, 0.04), h0, h1, lt, 0.4); box(p, R(-0.5, 0.86, 0.5, 0.95, 0.03), h0, h1, lt, 0.6); } else if (c.hat === 1) { box(p, R(-0.49, 0.8, 0.49, 0.93, 0.03), h0, h1, lt, 0.6); p.poly(R(-0.1, 0.78, 0.1, 0.95, 0.02), "#fff0c0", 5); } else if (c.hat === 2) { box(p, Z([[-0.42, 0.93], [-0.56, 1.1], [0.56, 1.1], [0.42, 0.93]]), h0, h1, lt, 0.5); box(p, R(-0.47, 0.86, 0.47, 0.95, 0.03), "#ffce4a", "#d8842a", lt, 0.6); } else if (c.hat === 3) { box(p, R(-0.4, 0.92, 0.4, 1.05, 0.05), h0, h1, lt, 0.4); box(p, R(-0.42, 0.84, 0.62, 0.93, 0.03), h0, h1, lt, 0.6); }
  g.restore();
};
// ---------------------------------------------------------------- THE SHOE THAT IS A TRAM (sole = 0; 1.7 long)
const drawShoe = (p: Pen, lt: number, board = true) => {
  // the trouser leg, as broad as the shoe is long at the heel, with its turn-up
  const TR = Z([[-0.86, 0.66], [0.28, 0.66], [0.3, 2.6], [-0.9, 2.6]]); p.poly(TR, ZP_PAL.brick, 9); p.clip(TR, () => { p.poly(Z([[-0.62, 0.6], [-0.38, 0.6], [-0.4, 2.7], [-0.66, 2.7]]), "#d8482c", 0); p.poly(Z([[0.02, 0.6], [0.4, 0.6], [0.4, 2.7], [0.02, 2.7]]), ZP_PAL.brickDk, 0); }); p.poly(TR, null, 9);
  const U = Z([[-0.88, 0.16], [-0.88, 0.62], [0.34, 0.62], [0.42, 0.55], [0.86, 0.5], [0.94, 0.42], [0.95, 0.16]]); p.shadedFill(U, "#6a58c8", "#33286e", lt, M(1.1), 0.36); p.clip(U, () => { p.poly(R(-1, 0.2, 1.1, 0.27, 0.001), ZP_PAL.saff, 5); p.poly(R(0.7, 0.3, 1.1, 0.7, 0.001), rgba("#8a7ae8", 0.6), 0); }); p.poly(U, null, 9);
  const C0 = R(-0.95, 0.52, 0.37, 0.84, 0.03); p.gradFill(C0, "#fff4da", "#f0c890", lt, 0.4); p.poly(C0, null, 9);
  // the destination board
  const D0 = R(-0.79, 0.575, 0.21, 0.785, 0.02); if (board) p.poly(D0, "#241a4c", 7); if (board) txt(p, "TO THE DOOR", -0.29, 0.68, 0.142, "#ffd23a", 0.91);
  const S0 = R(-0.98, 0, 1.0, 0.18, 0.03); p.gradFill(S0, "#4a3a72", "#231844", lt, 0.4); p.clip(S0, () => p.poly(R(-1.1, 0.115, 1.2, 0.2, 0.001), "#7a66b0", 0)); p.poly(S0, null, 9);
};
// ---------------------------------------------------------------- THE WATER DROP (feet = 0, 0; 0.9 wide), on holiday
const drawDrop = (p: Pen, d: Drop, lt: number) => {
  { const q = R(0.36, 0.02, 0.82, 0.42, 0.03); box(p, q, "#ff8a5a", "#b83a4a", lt, 0.4); p.clip(q, () => p.poly(R(0.3, 0.18, 0.9, 0.26, 0.001), "#ffe0a0", 5)); p.poly(q, null, I); box(p, R(0.5, 0.41, 0.68, 0.46, 0.012), "#7a4ad0", "#3a1a78", lt, 0.1, 5); }   // (his flat square case)
  for (const sd of [-1, 1]) box(p, R(sd * 0.2 - 0.13, 0, sd * 0.2 + 0.13, 0.09, 0.025), "#1f6ac0", "#123c84", lt, 0.2);
  const Q: P2[] = [...R(-0.45, 0.05, 0.45, 0.8, 0.13, 10)], top = Z([[-0.45, 0.62], [-0.4, 0.75], [-0.29, 0.84], [-0.16, 0.92], [-0.07, 1.02], [0.0, 1.13], [0.07, 1.02], [0.16, 0.92], [0.29, 0.84], [0.4, 0.75], [0.45, 0.62]]); const B0: P2[] = [...top, ...Z([[0.45, 0.16], [0.42, 0.08], [0.34, 0.05], [-0.34, 0.05], [-0.42, 0.08], [-0.45, 0.16]])]; void Q;
  p.shadedFill(B0, "#8af0ff", "#1f86dc", lt, M(0.8), 0.32); p.clip(B0, () => { p.poly(R(-0.6, 0, 0.6, 0.22, 0.001), "#ff6a52", I); p.poly(R(-0.6, 0.09, 0.6, 0.15, 0.001), "#ffe9a8", 0); p.poly(Z([[-0.36, 0.42], [-0.28, 0.42], [-0.28, 0.72], [-0.36, 0.68]]), "rgba(255,255,255,0.6)", 0); }); rim(p, B0, lt, "rgba(236,255,255,0.85)"); p.poly(B0, null, I);
  for (const sd of [-1, 1]) p.poly(R(sd * 0.31 - 0.055, 0.35, sd * 0.31 + 0.055, 0.41, 0.02), rgba("#ff5a7a", 0.55), 0);
  if (d.shades < 0.6) for (const sd of [-1, 1]) eye(p, M(sd * 0.165), -M(0.55), M(0.125), M(0.13), d.look, 0, "#3aa0e0", 6, 0.6, 0);
  if (d.shades > 0.02) { const dy = 0.32 * (1 - d.shades); for (const sd of [-1, 1]) { const q = R(sd * 0.19 - 0.155, 0.45 + dy, sd * 0.19 + 0.155, 0.66 + dy, 0.03); p.poly(q, "#1f1648", I); p.clip(q, () => p.poly(Z([[sd * 0.19 - 0.12, 0.68 + dy], [sd * 0.19 - 0.02, 0.68 + dy], [sd * 0.19 - 0.09, 0.43 + dy], [sd * 0.19 - 0.18, 0.43 + dy]]), "rgba(255,180,90,0.8)", 0)); p.poly(q, null, I); } p.poly(R(-0.05, 0.58 + dy, 0.05, 0.64 + dy, 0.01), "#1f1648", 5); }
  mouthL(p, d.mouth, 0, -M(0.345), 1.15, INK, 13);
};
// ---------------------------------------------------------------- A BLOCK OF WINTER AIR (1 x 1), bored
const drawAir = (p: Pen, lid: number, lt: number) => { const Q = R(-0.5, 0, 0.5, 1, 0.07); p.shadedFill(Q, "#d4f0ff", "#74aae8", lt, M(0.9), 0.3); p.clip(Q, () => { p.poly(Z([[-0.42, 0.62], [-0.42, 0.9], [-0.2, 0.9], [-0.28, 0.62]]), "rgba(255,255,255,0.65)", 0); p.poly(R(-0.6, 0, 0.6, 0.14, 0.001), "#6a98dc", 0); }); p.poly(Q, null, I); for (const sd of [-1, 1]) { eye(p, M(sd * 0.17), -M(0.66), M(0.12), M(0.12), [-0.5, 0], lid, "#94c4f0", 6, 0.6, 0); p.stroke([[M(sd * 0.17 - 0.09), -M(0.825)], [M(sd * 0.17 + 0.09), -M(0.825)]], 13, "#3a68b0"); } p.stroke([[-M(0.08), -M(0.44)], [M(0.08), -M(0.44)]], 13, INK); };
// ---------------------------------------------------------------- THE STARS: broad flat boards, three colours, no lines
const starQ = (r: number, n: number, dip: number, seed: number): P2[] => { const o: P2[] = []; for (let i = 0; i < n * 2; i++) { const an = (i / (n * 2)) * Math.PI * 2, q = i % 2 ? dip : 1 - 0.16 * hash2(i, seed); o.push([M(r * q * Math.cos(an)), M(r * q * Math.sin(an))]); } return o; };
const drawStar = (p: Pen, s: Star) => { const n = s.big ? 13 : 9; p.poly(starQ(1, n, 0.66, 4), "#ff6a2e", s.big ? 9 : 8); p.poly(starQ(0.84, n, 0.66, 4), "#ffb41e", 0); p.poly(starQ(0.63, n, 0.68, 4), "#ffe04a", 0); p.poly(starQ(0.38, n, 0.72, 4), "#fff6b4", 0); };
// ---------------------------------------------------------------- THE STORM CLOUD: broad flat sheets, one over the other, their edges gently wavy
type Sheet = [number, number, number, number, number];
const sheetQ = ([x0, x1, y0, y1, ph]: Sheet): P2[] => { const n = 30, q: P2[] = [], w = x1 - x0, rd = (i: number) => { const e = Math.min(1, Math.min(i, n - i) / 3); return (y1 - y0) * 0.36 * (1 - Math.sqrt(1 - (1 - e) * (1 - e))); }, wv = (x: number, a: number) => a * Math.sin(x * 6.4 + ph) + a * 0.45 * Math.sin(x * 11 + ph * 2); for (let i = 0; i <= n; i++) { const x = x0 + 0.025 + ((w - 0.05) * i) / n; q.push([M(x), -M(y1 + wv(x, 0.014) - rd(i))]); } for (let i = n; i >= 0; i--) { const x = x0 + ((w * i) / n); q.push([M(x), -M(y0 + wv(x + 1, 0.009) + rd(i))]); } return q; };
/** one cloud = one closed outline round all its sheets; inside, every sheet has a light flat top and the lowest one a golden foot */
const drawCloud = (p: Pen, L: Sheet[], lt: number, dark = 0) => { const g = p.g, S = L.map((s) => ({ s, q: sheetQ(s) })); g.lineJoin = "round"; for (const { q } of S) { p.path(q, true); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); } const C = dark ? ["#9a68e4", "#6436b8"] : ["#c8a0fa", "#8a56e0"], lo = Math.min(...L.map((s) => s[2]));
  for (const { s, q } of S) { p.path(q, true); g.fillStyle = C[1]; g.fill(); p.clip(q, () => { const h = s[3] - s[2], b = sheetQ([s[0] - 0.1, s[1] + 0.1, s[3] - h * 0.36, s[3] + 0.2, s[4]]); p.poly(b, C[0], 0); if (s[2] <= lo + 0.001) p.poly(sheetQ([s[0] - 0.1, s[1] + 0.1, s[2] - 0.2, s[2] + h * 0.26, s[4] + 1]), "#ffae48", 0); }); } void lt; };
const BACK: Sheet[] = [[-0.72, 0.7, 0.9, 1.14, 0.4], [-0.6, 0.56, 1.12, 1.3, 2.0], [-0.42, 0.46, 1.28, 1.44, 3.7]], FRONT: Sheet[] = [[-0.46, 0.4, 0.86, 1.0, 1.1], [-0.74, 0.6, 0.66, 0.88, 2.6], [-0.56, 0.74, 0.5, 0.69, 4.4]], SMALL: Sheet[] = [[-0.62, 0.6, 0.0, 0.17, 1.4], [-0.44, 0.7, -0.15, 0.03, 3.1]];
// ---------------------------------------------------------------- THE BOARDS
const plateQ = (p: Pen, w: number, h: number, c: [string, string], ed: string, lt: number, ink = 9) => { p.poly(R(-w, -h - 0.035, w, h - 0.03, 0.05), INK, ink); p.poly(R(-w, -h - 0.03, w, h - 0.03, 0.05), ed, 0); const q = R(-w, -h, w, h, 0.05); p.gradFill(q, c[0], c[1], lt, 0.5); p.poly(q, null, ink); };
const drawVolt = (p: Pen, v: number, lt: number) => { p.poly(R(-0.1, 0.2, 0.1, 1.4, 0.001), "#c4781e", 7); plateQ(p, 0.67, 0.27, ["#ffd65a", "#f0962a"], "#a8481e", lt); const F1 = R(-0.61, -0.06, 0.61, 0.215, 0.025); p.poly(F1, "#2a1650", 6); const s = String(v), D = s.padStart(5, " "); [...D].forEach((ch, i) => { const x = -0.485 + i * 0.226 + (i > 1 ? 0.066 : 0); p.poly(R(x - 0.098, -0.035, x + 0.098, 0.19, 0.016), "#46307c", 0); if (ch !== " ") txt(p, ch, x, 0.078, 0.232, v >= 10000 ? "#ffe45a" : "#ffb648", 0.2); }); if (v >= 1000) txt(p, ",", -0.113, 0.07, 0.232, v >= 10000 ? "#ffe45a" : "#ffb648", 0.1); txt(p, "VOLTS", 0, -0.158, 0.15, "#5a1a3a", 0.8); };
const drawArrow = (p: Pen, u: number, lt: number) => { const g = p.g, c = Math.cos(u * Math.PI); for (const sd of [-1, 1]) void sd; p.poly(R(-0.05, 0.1, 0.05, 1.2, 0.001), "#c4781e", 7); g.save(); g.scale(Math.abs(c) < 0.07 ? 0.07 * (c < 0 ? -1 : 1) : c, 1); const s: [number, number][] = [[0.42, 0], [0.12, 0.23], [0.12, 0.115], [-0.4, 0.115], [-0.4, -0.115], [0.12, -0.115], [0.12, -0.23]], q = Z(s); p.poly(Z(s.map(([x, y]) => [x, y - 0.03])), "#94202e", 8); p.shadedFill(q, "#ffd84a", "#f08a1e", lt, M(0.5), 0.3); p.clip(q, () => p.poly(Z(s.map(([x, y]) => [x * 0.8 - 0.005, y * 0.62])), "#ff5a3a", 0)); p.poly(q, null, 8); g.restore(); };
const drawSign = (p: Pen, lt: number) => { p.poly(R(-0.09, 0.15, 0.09, 1.9, 0.001), "#c4781e", 6); plateQ(p, 0.64, 0.17, ["#fff4d4", "#ffd89a"], "#c4502a", lt, 8); txt(p, "ON HOLIDAY", 0, 0.0, 0.2, "#c42c3e", 1.16); };

/** a point of BEAN's own body -> world: a seat on his hat or his shoulders follows every squash, lean, hop and nod */
export const seatW = (s: Slot, t: number): { p: V3; roll: number } | null => {
  const o = actAt("bean", t), P = placeOf("bean", t * FPS); if (!o.on || !P) return null; const sx = 1 - 0.75 * o.sq, sy = 1 + o.sq; let x: number, y: number, r = o.lean;
  if (s.on === "hat") { const hx = 0.74 * Math.sin(o.bend) + 0.03 * o.turn, hy = 0.56 + 0.74 * Math.cos(o.bend) - o.neck - 0.008 * o.pitch, k = 0.22, R0 = o.hatR + o.hl * 0.25, bx = (-0.09 + 0.05 * Math.sin(0.76 * o.turn) + o.hl * 0.18) * k + o.hatX, by = (0.79 - 0.05 * o.pitch + 0.05 * o.hy + HAT_UP * o.zap) * k + o.hatY, lx = s.x, ly = 0.62 * k + s.y, qx = bx + lx * Math.cos(R0) + ly * Math.sin(R0), qy = by - lx * Math.sin(R0) + ly * Math.cos(R0), c = Math.cos(o.tilt), n = Math.sin(o.tilt); x = hx + qx * c + qy * n; y = hy - qx * n + qy * c; r += o.tilt + R0; }
  else { const sd = s.on === "L" ? 1 : -1; x = sd * s.x + 0.35 * o.bend; y = s.y + o.shrug; r += 0.1 * sd; }
  x *= sx; y *= sy; const c = Math.cos(o.lean), n = Math.sin(o.lean); return { p: [P[0] + x * c + y * n, P[1] + o.hop - x * n + y * c, P[2] + s.z], roll: -r };
};
const bez = (a: V3, c: V3, b: V3, u: number): V3 => [0, 1, 2].map((i) => (1 - u) * (1 - u) * a[i] + 2 * u * (1 - u) * c[i] + u * u * b[i]) as V3;
/** every passenger that is on him, on his way up, or in THE LEAP */
export const crewAt = (f: number): Charge[] => {
  const out: Charge[] = [], id = shotAt(f).id, t = f / FPS; if (![5, 8, 9, 11, 13, 14, 15].includes(id)) return out;
  SLOTS.forEach((s, i) => {
    if (id === 14 && s.on !== "hat") { /* all of them look at the metal */ }
    const mode = aboard(i, f), hat = [0, 2, 1, 4, 3][i % 5], bl = lidEnv(f, 40 * Math.floor(f / 40) + 7 + ((i * 11) % 30), 1.2, 1, 1.5);
    if (id === 15 && mode === "no") { // THE LEAP
      const a = seatW(s, (BEAT.jump - 0.01) / FPS); if (!a) return; const u = leapU(i, f), e = 0.5 * u + 0.5 * smooth(u), D = PL.leap, col = i % 4, row = Math.floor(i / 4), T: V3 = i < 14 ? at(D, 0.56 - 0.33 + col * 0.225 + (row % 2) * 0.04, 0.06 + row * 0.245, -0.12 + 0.01 * i) : at(D, 0.56 - 0.3 + (i - 14) * 0.2, DR.h, -0.12), C: V3 = s.on === "R" ? [a.p[0] - 0.36, 3.05 + 0.25 * hash2(i, 2), 0.35] : at(D, -0.3 + 0.36 * hash2(i, 1), 2.3 + 0.38 * hash2(i, 2), 0.35); const g = f - BEAT.once, land = u >= 1, big = Math.sin(u * Math.PI), P = at(bez(a.p, C, T, e), 0, s.on === "hat" ? 0.15 * smooth((f - BEAT.jump + 2) / 2) * (1 - smooth(u)) : 0, 0); if (s.on === "hat" && f < BEAT.jump + 4) { const w = seatW(s, t); if (w) { const k = 1 - smooth((f - BEAT.jump - 1) / 3); P[1] = Math.max(P[1], lerp(P[1], w.p[1] + 0.03, k)); P[0] = lerp(P[0], w.p[0], 0.7 * k); } }
      out.push(Q0(land ? at(P, 0, 0.05 * Math.abs(Math.sin(clamp01(g / 7) * Math.PI)), 0) : P, lerp(s.s, 0.2, u) + 0.13 * big, hat, { sq: land ? ring(f, BEAT.once, -0.2, 4, 0.9) : 0.16 * Math.cos(u * Math.PI * 2) * 0.6, roll: land ? 0.12 * (hash2(i, 5) - 0.5) : (hash2(i, 7) - 0.5) * 0.9 * big, look: land ? [0, 0] : [0.8, u < 0.5 ? -0.5 : 0.7], mouth: land && g < 5 ? "o" : "grin", happy: land ? (g > 6 && i % 3 ? 1 : 0) : u < 0.8 && i % 2 ? 1 : 0, eyeK: 0.6 })); return; }
    if (mode === "no") { // still waiting on the carpet: a neat little queue
      if (id === 5 && i < 3) out.push(Q0(waitAt(i, f), 0.15, hat, { look: [-0.85, -0.5], sq: 0.05 * Math.sin(f * 0.58 + i), lid: bl })); return; }
    const seat = seatW(s, t); if (!seat) return; const b = BOARD[i];
    if (mode === "hop") { const g = clamp01((f - b + 11) / 11), e = 0.35 * g + 0.65 * smooth(g), X = placeOf("bean", f)!, sd = s.on === "L" ? 1 : s.on === "R" ? -1 : 1; const from: V3 = id === 5 ? waitAt(i, b - 11) : sd > 0 ? at(X, id === 8 ? 0.62 : 0.6, 0.75 + 0.3 * (i % 3), 0.25) : at(X, id === 8 ? -1.4 : -1.5, 1.0, 0.25); const C: V3 = [id === 5 ? X[0] + (s.on === "hat" ? 0.72 : 0.66) : lerp(from[0], seat.p[0], 0.4), Math.max(from[1], seat.p[1]) + (s.on === "hat" ? 0.42 : 0.25), 0.3 + X[2]]; out.push(Q0(bez(from, C, seat.p, e), lerp(id === 5 ? 0.15 : s.s, s.s, e), hat, { sq: 0.14 * Math.cos(g * Math.PI * 2) * 0.7, roll: 0.5 * Math.sin(g * Math.PI) * (sd > 0 ? 1 : -1), look: [sd > 0 ? -0.7 : 0.7, 0.4], mouth: "grin", happy: g > 0.3 && g < 0.8 ? 1 : 0 })); return; }
    // seated: they sway a hair late, look about, and at the metal they all look the same way
    const g = f - b, sw = Math.sin(f * 0.29 + i * 1.3), lk: [number, number] = id === 13 ? [f > 457 ? -0.9 : 0.6 * sw, 0] : id === 14 ? [f < 476 ? 0 : 0.9, f < 476 ? 0 : 0.25] : id === 15 ? [0.9, 0.15] : id === 11 ? [0.8, 0] : [Math.round(Math.sin(Math.floor(f / 13 + i * 0.37) * 2.4 + i) * 1.4) * 0.6, 0], cr = id === 15 ? smooth((f - BEAT.crouch - 0.3 * (i % 4)) / 5) : 0;
    out.push(Q0(seat.p, s.s, hat, { roll: seat.roll + 0.05 * sw, sq: ([5, 8, 9].includes(id) ? ring(f, b, -0.2, 3, 0.9) : 0) + 0.03 * sw + (id === 14 ? ring(f, 476 + (i % 4), 0.14, 4, 0.9) : 0) - 0.3 * cr, look: lk, lid: id === 14 || id === 15 ? 0 : bl, glint: id === 14 ? smooth((f - 476 - (i % 4)) / 2) : id === 15 ? 1 : 0, eyeK: id === 14 ? 0.9 * smooth((f - 476) / 3) : 0.2, happy: [8, 9].includes(id) && g > 14 && (Math.floor((f + i * 9) / 24) % 3 === 0) ? 1 : 0, mouth: id === 11 ? "flat" : id === 14 && f < 482 && f > 475 ? "o" : id === 13 && f > 457 && i % 2 ? "o" : "grin" }));
  });
  return out;
};
const waitAt = (i: number, _f: number): V3 => at(PL.hall, hallX(BOARD[i] - 11) + 0.36 + 0.1 * (i % 2), 0.0, 0.3);

export const bigCards = (id: number, t: number, cam: CamInfo): Big[] => {
  const out: Big[] = [], f = t * 30, B = camOf(id, F(t), cam), lt = lightOf(cam), q = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? rk(v, 100) : v)), sqz = (p: Pen, sq: number, fn: () => void) => { const g = p.g; g.save(); g.scale(1 - 0.75 * sq, 1 + sq); fn(); g.restore(); };
  for (const s of starsAt(f)) card(out, B, `star|${s.big}`, s.p, [-1.06, -1.06, 1.06, 1.06], s.rot, s.r, (p) => drawStar(p, s), 1, s.big ? 0 : undefined);
  const d = doorAt(f); if (d) { const { p: P, roll, ...r } = d; card(out, B, "door|" + q({ ...r, mat: 0 }), P, [-0.6, -0.05, 0.6, 2.2], roll, 1, (p) => sqz(p, d.sq, () => drawDoor(p, d, lt)), 1, 0); if (id === 1 && f >= BEAT.zap) card(out, B, "doorface|" + q({ ...r, mat: 0 }), at(P, 0, 0, 0.14), [-0.6, -0.05, 0.6, 2.2], roll, 0.99, (p) => sqz(p, d.sq, () => { const F1 = R(-DR.w + 0.075, 1.075, DR.w - 0.075, DR.h - 0.075, 0.04); p.clip(F1, () => drawDoor(p, d, lt)); p.poly(F1, null, I); }), 1, 0); if (d.next) card(out, B, "mat|" + q(d.mat), at(P, 0, 0, 0.05), [-0.52, -0.45, 0.52, 1.25], 0, 1, (p) => drawMat(p, d.mat, lt), 1, 0); }
  const c = catAt(f); if (c) { const { p: P, roll, hop, ...r } = c; card(out, B, "cat|" + q(r), at(P, 0, hop, 0), [-0.68, -0.04, 0.68, 0.96], roll, c.s * (id === 8 ? 0.78 : 1), (p) => sqz(p, c.sq, () => drawCat(p, c, lt))); if (id === 17) card(out, B, "catcloud", at(P, 0, -0.03, 0.03), [-0.72, -0.24, 0.8, 0.28], 0, 0.6, (p) => drawCloud(p, SMALL, lt)); }
  for (const h of [...crowdAt(f), ...crewAt(f)]) { const { p: P, s: S, roll, ...r } = h; card(out, B, "ch|" + q({ ...r, sq: rk(h.sq, 40), look: h.look.map((v) => rk(v, 12)), lid: rk(h.lid, 12) }), P, [-0.68, -0.04, 0.7, 1.2], roll, S, (p) => sqz(p, rk(h.sq, 40), () => drawCharge(p, h, lt))); }
  const sh = shoeAt(f); if (sh) card(out, B, "shoe|" + q(sh.sq), sh.p, [-1.05, -0.05, 1.05, 2.65], sh.rot, 1, (p) => sqz(p, sh.sq, () => drawShoe(p, lt)));
  if (id === 7) card(out, B, "shoe2", at(PL.tuft, -0.5, 0.40 + rideDy(f), 0.2), [-1.05, -0.05, 1.05, 2.65], 0, 1.25, (p) => drawShoe(p, lt, false), 1, 0);
  const dr = dropAt(f); if (dr) { const { p: P, s: S, hop, roll, ...r } = dr; card(out, B, "drop|" + q(r), at(P, 0, hop, 0), [-0.72, -0.04, 0.92, 1.24], roll, S, (p) => sqz(p, dr.sq, () => drawDrop(p, dr, lt))); }
  if (id === 10) card(out, B, "sign", at(PL.air, 0.04, 1.97 + 1.35 * signAt(f), 0.05), [-0.72, -0.24, 0.72, 2.0], 0.02 * Math.sin((f - 360) * 0.4) * Math.exp(-Math.max(0, f - 360) / 10), 1, (p) => drawSign(p, lt));
  for (const a of airAt(f)) card(out, B, "air|" + q([a.sq, a.lid]), at(PL.win, a.x, a.y + a.dy, -0.62), [-0.56, -0.03, 0.56, 1.06], 0, a.s, (p) => sqz(p, a.sq, () => drawAir(p, a.lid, lt)));
  if (id === 9) { const v = voltAt(f); card(out, B, "volt|" + v, at(PL.volt, 0, 2.3, 0.1), [-0.75, -0.36, 0.75, 1.5], 0, voltPop(f), (p) => drawVolt(p, v, lt)); }
  if (id === 4) { const u = flipAt(f); card(out, B, "arrow|" + rk(u, 60), at(PL.rev, 0.35, 2.12, 0.05), [-0.5, -0.32, 0.5, 1.3], 0, 0.74, (p) => drawArrow(p, u, lt)); }
  const cl = cloudAt(f); if (cl && id === 17) { const X = placeOf("bean", f)!, o = actAt("bean", t), sw = 0.02 * Math.sin((f - 565) * 0.29), A = (z: number, dy: number): V3 => at(X, 0.6 * o.lean + sw, o.hop + 0.8 + dy, z), sub = (L: Sheet[]): Sheet[] => L.map(([a, b, y0, y1, ph]) => [a, b, y0 - 0.8, y1 - 0.8, ph]); card(out, B, "cb", A(-0.12, 0), [-1.0, 0.1, 1.02, 0.8], 0, cl, (p) => drawCloud(p, sub(BACK), lt, 1)); card(out, B, "cf", A(0.24, 0), [-1.0, -0.4, 1.02, 0.3], -0.5 * o.lean, cl, (p) => drawCloud(p, sub(FRONT), lt)); }
  if (cl && id === 18) { const X = placeOf("bean", f)!; card(out, B, "cs", at(X, 0, 1.06, -0.12), [-0.72, -0.24, 0.8, 0.28], 0, 0.6, (p) => drawCloud(p, SMALL, lt, 1)); }
  void k1; return out;
};
const rideDy = (f: number) => 0.035 * Math.sin(((f - 229) / 10.9) * Math.PI);
