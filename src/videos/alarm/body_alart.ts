// OWNER: agent b (interior / props). The painted Canvas2D pictures of "Body Alarm"'s gag machines (static ones cached by key via ctex;
// the changing ones (the eyelid blinds, the clock faces, the dial window) are drawn by draw* functions into a Dyn canvas that redraws ONLY
// when its content key changes). Generic designs only. The ONLY words: "SECRET ALARM" (2 lines), "WAKE-UP HORMONE" (2 lines), "1 HOUR
// BEFORE" / "NO HORMONE" (2 lines each), "WAKE" (the dial hand's tag + the gauge), the dial numbers 12 / 3 / 6 / 9 and the clock digits
// (glyph.ts drawClockFace). Every word is drawn BIG: it fills its plate (the >= 6 % reads).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { AL_PAL } from "./story";
import { clampT } from "./body_alkit";
import { drawClockFace } from "./glyph";

type G = CanvasRenderingContext2D;
const P = AL_PAL;
export const INK = P.ink;
export const FONT = "'Inter Display', 'Inter', 'Arial Black', 'DejaVu Sans', sans-serif";
const TAU = Math.PI * 2;
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.lineTo(x + w - k, y); g.quadraticCurveTo(x + w, y, x + w, y + k); g.lineTo(x + w, y + h - k);
  g.quadraticCurveTo(x + w, y + h, x + w - k, y + h); g.lineTo(x + k, y + h); g.quadraticCurveTo(x, y + h, x, y + h - k); g.lineTo(x, y + k);
  g.quadraticCurveTo(x, y, x + k, y); g.closePath();
};
/** bold caps centred on (x, y = the middle of the caps), squeezed horizontally to maxW (never clipped); returns the drawn width */
export const caps = (g: G, s: string, x: number, y: number, size: number, maxW: number, fill: string | CanvasGradient, o: { stroke?: number; sc?: string; spacing?: number } = {}) => {
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textBaseline = "alphabetic"; g.textAlign = "left";
  const sp = (o.spacing ?? 0.02) * size, ws = s.split("").map((ch) => g.measureText(ch).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (s.length - 1);
  const k = Math.min(1, maxW / tw); g.translate(x, y + size * 0.36); g.scale(k, 1);
  let cx = -tw / 2;
  for (let i = 0; i < s.length; i++) {
    if (o.stroke) { g.lineJoin = "round"; g.lineWidth = o.stroke / k; g.strokeStyle = o.sc ?? INK; g.strokeText(s[i], cx, 0); }
    g.fillStyle = fill; g.fillText(s[i], cx, 0); cx += ws[i] + sp;
  }
  g.restore(); return tw * k;
};
const screw = (g: G, x: number, y: number, r: number) => {
  g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = "#e8c060"; g.fill(); g.lineWidth = r * 0.3; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(x - r * 0.6, y - r * 0.2); g.lineTo(x + r * 0.6, y + r * 0.2); g.stroke();
};
/** a cream enamel plate with a brass rim, ink rule, 4 screws */
const creamPlate = (g: G, w: number, h: number, rad: number) => {
  rr(g, 6, 6, w - 12, h - 12, rad); g.fillStyle = P.dial; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#fffaf0"); gr.addColorStop(1, "#f6e6c4");
  rr(g, 30, 30, w - 60, h - 60, rad * 0.7); g.fillStyle = gr; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  const s = Math.min(w, h) * 0.045;
  for (const [x, y] of [[54, 54], [w - 54, 54], [54, h - 54], [w - 54, h - 54]]) screw(g, x, y, s);
};

// ---------------- THE "SECRET ALARM" PLAQUE (2 lines, ink caps on cream) ----------------
export const PLAQUE_PX = { w: 1200, h: 520 };
export const plaqueTex = () => clampT(ctex("al_plaque", PLAQUE_PX.w, PLAQUE_PX.h, (g) => {
  const { w, h } = PLAQUE_PX;
  creamPlate(g, w, h, 70);
  caps(g, "SECRET", w / 2, h * 0.31, 196, w - 170, INK, { spacing: 0.03 });
  caps(g, "ALARM", w / 2, h * 0.69, 196, w - 170, P.clock, { spacing: 0.05, stroke: 14 });
}));

// ---------------- THE DIAL FACE (cream, 60 ticks, 12 bold hour ticks, 12 / 3 / 6 / 9) ----------------
export const dialFaceTex = () => clampT(ctex("al_dialface", 1024, 1024, (g) => {
  const c = 512, R = 508;
  const gr = g.createRadialGradient(c, c * 0.9, 40, c, c, R); gr.addColorStop(0, "#fffdf6"); gr.addColorStop(0.75, "#fff4dc"); gr.addColorStop(1, "#ecd6a8");
  g.beginPath(); g.arc(c, c, R, 0, TAU); g.fillStyle = gr; g.fill();
  // a soft sunrise wedge between 5 and 7 (the wake zone, no words)
  g.beginPath(); g.moveTo(c, c); g.arc(c, c, R * 0.86, Math.PI / 2 - 0.42, Math.PI / 2 + 0.42); g.closePath(); g.fillStyle = "rgba(255,170,80,0.28)"; g.fill();
  g.lineCap = "round"; g.strokeStyle = INK;
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * TAU, big = i % 5 === 0, r0 = big ? R * 0.78 : R * 0.86, r1 = R * 0.93;
    g.lineWidth = big ? 22 : 7;
    g.beginPath(); g.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0); g.lineTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1); g.stroke();
  }
  const num: [number, string][] = [[0, "12"], [3, "3"], [6, "6"], [9, "9"]];
  for (const [k, s] of num) {
    const a = (k / 12) * TAU, r = R * 0.6;
    caps(g, s, c + Math.sin(a) * r, c - Math.cos(a) * r, 150, 220, INK);
  }
  g.beginPath(); g.arc(c, c, R - 4, 0, TAU); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
}));

// ---------------- THE DIAL HAND (a red arrow, ink outline; drawn pointing UP, the pivot 18 % up from the bottom) ----------------
export const HAND_PX = { w: 256, h: 1024 }, HAND_PIVOT = 0.18;
export const handTex = () => clampT(ctex("al_dialhand", HAND_PX.w, HAND_PX.h, (g) => {
  const { w, h } = HAND_PX, cx = w / 2, py = h * (1 - HAND_PIVOT);
  const path = () => {
    g.beginPath(); g.moveTo(cx, 26); g.lineTo(cx + 104, 250); g.lineTo(cx + 38, 236); g.lineTo(cx + 30, py); g.arc(cx, py, 30, 0, Math.PI);
    g.lineTo(cx - 38, 236); g.lineTo(cx - 104, 250); g.closePath();
  };
  g.lineJoin = "round"; path(); g.lineWidth = 34; g.strokeStyle = INK; g.stroke();
  path(); const gr = g.createLinearGradient(cx - 100, 0, cx + 100, 0); gr.addColorStop(0, P.clock); gr.addColorStop(0.55, "#ff6a5a"); gr.addColorStop(1, P.clockDk); g.fillStyle = gr; g.fill();
  // the tail counterweight (round)
  g.beginPath(); g.arc(cx, h - 70, 52, 0, TAU); g.fillStyle = P.clock; g.fill(); g.lineWidth = 22; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(cx - 22, py); g.lineTo(cx - 22, h - 110); g.lineTo(cx + 22, h - 110); g.lineTo(cx + 22, py); g.fillStyle = P.clock; g.fill();
  g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.moveTo(cx - 8, 70); g.lineTo(cx - 70, 228); g.lineTo(cx - 20, 222); g.closePath(); g.fill();
}));
/** the little cream "WAKE" tag that hangs (always upright) from the hand's tip */
export const TAG_PX = { w: 640, h: 300 };
export const wakeTagTex = () => clampT(ctex("al_waketag", TAG_PX.w, TAG_PX.h, (g) => {
  const { w, h } = TAG_PX;
  rr(g, 10, 40, w - 20, h - 50, 50); g.fillStyle = "#fff8ec"; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(w / 2, 46, 26, 0, TAU); g.fillStyle = P.dial; g.fill(); g.lineWidth = 10; g.stroke();
  caps(g, "WAKE", w / 2, h * 0.6, 170, w - 90, P.clock, { stroke: 12, spacing: 0.05 });
}));

// ---------------- THE TANK LABEL ("WAKE-UP" / "HORMONE") ----------------
export const TANKLBL_PX = { w: 1200, h: 660 };
export const tankLabelTex = () => clampT(ctex("al_tanklabel", TANKLBL_PX.w, TANKLBL_PX.h, (g) => {
  const { w, h } = TANKLBL_PX;
  creamPlate(g, w, h, 80);
  // an orange band behind "WAKE-UP"
  rr(g, 70, 70, w - 140, h * 0.42, 50); g.fillStyle = P.hormone; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  caps(g, "WAKE-UP", w / 2, 70 + h * 0.21, 210, w - 190, "#fffaf0", { stroke: 18, spacing: 0.03 });
  caps(g, "HORMONE", w / 2, h * 0.74, 214, w - 150, INK, { spacing: 0.03 });
}));

// ---------------- THE STATUS BOARD faces (dark board, glowing AMBER caps, 2 lines) + its blank back ----------------
export const STATUS_PX = { w: 1260, h: 640 };
export const statusTex = (l1: string, l2: string) => clampT(ctex(`al_status_${l1}_${l2}`, STATUS_PX.w, STATUS_PX.h, (g) => {
  const { w, h } = STATUS_PX;
  g.fillStyle = "#0c0910"; g.fillRect(0, 0, w, h);
  rr(g, 10, 10, w - 20, h - 20, 60); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#2c2232"); gr.addColorStop(1, "#140f18"); g.fillStyle = gr; g.fill();
  g.lineWidth = 22; g.strokeStyle = P.brTrim; g.stroke();
  for (const [x, y] of [[60, 60], [w - 60, 60], [60, h - 60], [w - 60, h - 60]]) screw(g, x, y, 15);
  for (const [s, y] of [[l1, h * 0.29], [l2, h * 0.71]] as [string, number][]) {
    g.save(); g.shadowColor = "rgba(255,170,50,0.95)"; g.shadowBlur = 36; caps(g, s, w / 2, y, 236, w - 150, P.statusText, { spacing: 0.04 }); g.restore();
    caps(g, s, w / 2, y, 236, w - 150, "#ffd27a", { spacing: 0.04 });
  }
}));
export const statusBackTex = () => clampT(ctex("al_statusback", 512, 256, (g) => {
  g.fillStyle = "#1a1424"; g.fillRect(0, 0, 512, 256);
  rr(g, 6, 6, 500, 244, 26); g.lineWidth = 10; g.strokeStyle = P.brTrim; g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.06)"; g.lineWidth = 4; for (let x = 40; x < 512; x += 36) { g.beginPath(); g.moveTo(x, 20); g.lineTo(x, 236); g.stroke(); }
}));

// ---------------- THE WAKE GAUGE face (moon -> "WAKE" arc on top, the bold word "WAKE" below the pivot) ----------------
export const GAUGE_A = 1.05; // the needle's half sweep (rad from straight up)
export const gaugeTex = () => clampT(ctex("al_gauge", 1024, 1024, (g) => {
  const c = 512, R = 506;
  g.beginPath(); g.arc(c, c, R, 0, TAU); g.fillStyle = "#fff6e2"; g.fill();
  const r0 = R * 0.62, r1 = R * 0.84;
  for (let i = 0; i <= 24; i++) {
    const u = i / 24, a = -GAUGE_A + 2 * GAUGE_A * u, big = i % 4 === 0;
    const col = u < 0.5 ? "#3a4a8a" : u < 0.8 ? "#f0a030" : P.needle;
    g.strokeStyle = col; g.lineWidth = big ? 22 : 10; g.lineCap = "round";
    const ra = big ? r0 - 20 : r0;
    g.beginPath(); g.moveTo(c + Math.sin(a) * ra, c - Math.cos(a) * ra); g.lineTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1); g.stroke();
  }
  // the moon (left end)
  const ml = -GAUGE_A - 0.32, mx = c + Math.sin(ml) * R * 0.7, my = c - Math.cos(ml) * R * 0.7;
  g.beginPath(); g.arc(mx, my, 62, 0, TAU); g.fillStyle = "#ffe8a0"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(mx + 30, my - 22, 56, 0, TAU); g.fillStyle = "#fff6e2"; g.fill();
  // the sun (right end)
  const sl = GAUGE_A + 0.32, sx = c + Math.sin(sl) * R * 0.7, sy = c - Math.cos(sl) * R * 0.7;
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; g.beginPath(); g.moveTo(sx + Math.cos(a) * 58, sy + Math.sin(a) * 58); g.lineTo(sx + Math.cos(a) * 86, sy + Math.sin(a) * 86); g.lineWidth = 14; g.strokeStyle = "#f0a030"; g.lineCap = "round"; g.stroke(); }
  g.beginPath(); g.arc(sx, sy, 48, 0, TAU); g.fillStyle = "#ffc23a"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  caps(g, "WAKE", c, c + R * 0.44, 250, R * 1.3, P.needle, { stroke: 18, spacing: 0.04 });
  g.beginPath(); g.arc(c, c, R - 6, 0, TAU); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
}));

// ---------------- THE EYELID BLIND (Dyn: a round pink lid with a lash fringe, clipped to the round window) ----------------
export const LID_PX = 512;
/** open 0..1.08 (0 = shut: the lid's lash edge low across the window; 1 = rolled up out of the window), flutter 0..1, ph = a phase */
export const drawLid = (g: G, open: number, flutter: number, ph: number) => {
  const S = LID_PX, c = S / 2, R = S / 2 - 2;
  g.save(); g.beginPath(); g.arc(c, c, R, 0, TAU); g.clip();
  // the lower lid (a thin pink crescent at the bottom)
  const lowY = c + R * (0.86 - 0.34 * (1 - Math.min(1, Math.max(0, open))));
  g.beginPath(); g.moveTo(0, S); g.lineTo(0, lowY + 14); g.quadraticCurveTo(c, lowY - 20, S, lowY + 14); g.lineTo(S, S); g.closePath();
  g.fillStyle = "#ffb6d0"; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  // the upper lid: from the top down to its lash edge (a soft downward sag)
  const yShut = c + R * 0.5, yOpen = c - R - 40, ye = yShut + (yOpen - yShut) * Math.min(1.08, Math.max(0, open)), sag = 26;
  if (ye > -60) {
    const gr = g.createLinearGradient(0, ye - 340, 0, ye); gr.addColorStop(0, P.lid); gr.addColorStop(0.8, "#ffb0cc"); gr.addColorStop(1, P.lidDk);
    g.beginPath(); g.moveTo(0, -10); g.lineTo(S, -10); g.lineTo(S, ye - sag * 0.3); g.quadraticCurveTo(c, ye + sag, 0, ye - sag * 0.3); g.closePath(); g.fillStyle = gr; g.fill();
    // the blind's soft horizontal folds
    g.strokeStyle = "rgba(200,80,130,0.28)"; g.lineWidth = 5;
    for (let y = ye - 60; y > -10; y -= 58) { g.beginPath(); g.moveTo(0, y - sag * 0.3); g.quadraticCurveTo(c, y + sag * 0.7, S, y - sag * 0.3); g.stroke(); }
    // the eyelid crease (a soft darker arc above the edge)
    g.beginPath(); g.moveTo(S * 0.08, ye - 64); g.quadraticCurveTo(c, ye - 64 + sag * 1.6, S * 0.92, ye - 64); g.lineWidth = 8; g.strokeStyle = "rgba(170,60,110,0.55)"; g.stroke();
    // THE LASH FRINGE: 7 slim curled lashes fanning out from the hem (thin tips, curling outward: never a comb, never teeth)
    const n = 7;
    g.lineCap = "round"; g.strokeStyle = INK;
    for (let i = 0; i < n; i++) {
      const u = 0.12 + (0.76 * i) / (n - 1), x = u * S, yb = ye - sag * 0.3 + (1 - (2 * u - 1) ** 2) * sag * 0.62 + 4;
      const sd = u < 0.5 ? -1 : 1, out = (u - 0.5) * 1.7 + flutter * 0.4 * Math.sin(ph * 2 + i * 1.7), L = 58 + 8 * Math.cos(i * 1.3);
      const mx = x + Math.sin(out) * L * 0.55, my = yb + Math.cos(out) * L * 0.6, tx = x + Math.sin(out) * L + sd * 16, ty = yb + Math.cos(out) * L * 0.78;
      for (const [w, a] of [[11, 0.45], [7, 0.8], [4, 1]] as [number, number][]) {
        g.lineWidth = w; g.beginPath(); g.moveTo(x, yb); g.quadraticCurveTo(mx, my, x + (tx - x) * a, yb + (ty - yb) * a); g.stroke();
      }
    }
    // the weighted hem bar (a thick ink line) on top of the lash roots
    g.beginPath(); g.moveTo(0, ye - sag * 0.3); g.quadraticCurveTo(c, ye + sag, S, ye - sag * 0.3); g.lineWidth = 20; g.strokeStyle = INK; g.lineCap = "round"; g.stroke();
  }
  g.restore();
};

// ---------------- the clock faces (glyph drawClockFace into a Dyn canvas: CLOCKF_PX; the face fills the canvas) ----------------
export const CLOCKF_PX = { w: 640, h: 360 };
export const drawFace = (g: G, text: string, o: { glow?: number; roll?: number; flip?: number; k?: number }) => {
  const { w, h } = CLOCKF_PX, k = o.k ?? 1;
  if (k < 0.01) return;
  g.save(); g.translate(w / 2, h / 2); g.scale(k, k);
  drawClockFace(g, text, 0, 0, w - 16, { glow: o.glow, roll: o.roll, flip: o.flip });
  g.restore();
};
/** the dial's "6:00" window: a dark brass slot; the face pops in with k (dialAt.setK) */
export const drawDialWindow = (g: G, k: number) => {
  const { w, h } = CLOCKF_PX;
  rr(g, 4, 4, w - 8, h - 8, 80); g.fillStyle = "#1a1424"; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.06)"; rr(g, 30, 24, w - 60, h * 0.3, 50); g.fill();
  if (k > 0.01) drawFace(g, "6:00", { glow: 0.8, k: 0.96 * k });
};

// ---------------- small static pictures ----------------
/** a knitted blanket (cream + teal + coral stripes, a stitch texture) */
export const knitTex = () => ctex("al_knit", 512, 512, (g) => {
  const cols = [P.quiltD, P.quiltB, P.quiltD, P.quiltC, P.quiltD, P.quiltA];
  for (let i = 0; i < 12; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(0, i * 43, 512, 43); }
  g.strokeStyle = "rgba(40,20,30,0.18)"; g.lineWidth = 3;
  for (let y = 0; y < 512; y += 14) for (let x = 0; x < 512; x += 16) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y + 10); g.lineTo(x + 16, y); g.stroke(); }
});
/** a dust-and-cobweb decal for the dry tap (transparent) */
export const webTex = () => clampT(ctex("al_web", 256, 256, (g) => {
  g.strokeStyle = "rgba(240,240,250,0.85)"; g.lineWidth = 3; const c = 20;
  for (let i = 0; i < 6; i++) { const a = (i / 5) * Math.PI / 2; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a) * 230, c + Math.sin(a) * 230); g.stroke(); }
  for (let r = 50; r < 230; r += 40) { g.beginPath(); for (let i = 0; i <= 5; i++) { const a = (i / 5) * Math.PI / 2, x = c + Math.cos(a) * r, y = c + Math.sin(a) * r; if (i) g.quadraticCurveTo(c + Math.cos(a - 0.15) * r * 0.9, c + Math.sin(a - 0.15) * r * 0.9, x, y); else g.moveTo(x, y); } g.stroke(); }
}));
export { THREE };
