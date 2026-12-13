// OWNER: agent b (interior / props). The painted Canvas2D pictures of "Earworm"'s gag machines + props (static ones cached by key via ctex;
// the changing ones are drawn into a Dyn canvas that redraws ONLY when its content key changes). Generic designs only: no brands, no logos.
// The ONLY marks that read as text: "REPEAT" (the cap) and "99%" (the marquee readout), spelled exactly, drawn BIG with a thick ink edge.
//   recordTex     the black vinyl: fine grooves, two soft sheen wedges, a gold label (red ring, a centre hole); no text
//   sliceTex      THE SLICE: the wedge SLICE_A0..A1 of the disc painted hot yellow (grooves, a white-hot core, an ink edge); alpha elsewhere
//   grilleTex     the speaker grille: a woven chrome mesh with a sunburst of brass bars
//   drawBar       THE MARQUEE progress bar (Dyn): a dark slot of 20 rounded LED cells, lit green (or red on the flash)
//   pctTex        THE "99%" readout plate: 0 green-lit, 1 red-bright, 2 red-dim (the 2 Hz flash = two drawings)
//   capTex        THE REPEAT cap's top: glossy red, "REPEAT" in fat white caps (lit: glowing; unlit: dull cream); arrowsTex the loop-arrows ring
//   packTex       THE GUM PACK's front (mint-green, a white stripe, a window of round pink pellets; NO logo, NO word)
//   woodTex / plankTex / velvetTex / fringeTex / rugTex / radioTex / meshTex   surfaces
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { EW_PAL, SLICE_A0, SLICE_A1 } from "./story";

export const INK = EW_PAL.ink;
export const FONT = "'Inter Display', 'Inter', 'Liberation Sans', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 8; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
const hh = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
/** fat caps fitted to maxW (squeezed, never cropped) with a round-joined ink edge under the fill; optional glow */
export const caps = (g: G, s: string, x: number, y: number, size: number, fill: string | CanvasGradient, o: { stroke?: number; sc?: string; maxW?: number; glow?: string; blur?: number; spacing?: number } = {}) => {
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
  (g as unknown as { letterSpacing: string }).letterSpacing = `${(o.spacing ?? 0) * size}px`;
  const m = g.measureText(s), tw = m.width, sx = o.maxW && tw > o.maxW ? o.maxW / tw : 1;
  const capH = m.actualBoundingBoxAscent;
  g.translate(x, y + capH / 2); g.scale(sx, 1);
  if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = o.blur ?? size * 0.25; g.fillStyle = o.glow; g.fillText(s, 0, 0); g.shadowBlur = 0; }
  if (o.stroke) { g.lineWidth = o.stroke / sx; g.strokeStyle = o.sc ?? INK; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
};

// ============================================================ THE RECORD + THE SLICE (1024 px = the disc diameter)
export const recordTex = () => clampT(ctex("ew_record", 1024, 1024, (g) => {
  const c = 512, R = 508;
  g.fillStyle = "#16121c"; g.beginPath(); g.arc(c, c, R, 0, TAU); g.fill();
  for (let r = 150; r < R - 6; r += 3.2) { g.strokeStyle = `rgba(${70 + 40 * hh(r, 1)},${64 + 30 * hh(r, 2)},${86 + 40 * hh(r, 3)},${0.25 + 0.25 * hh(r, 4)})`; g.lineWidth = 1.3; g.beginPath(); g.arc(c, c, r, 0, TAU); g.stroke(); }
  for (const r of [230, 330, 420]) { g.strokeStyle = "rgba(0,0,0,0.85)"; g.lineWidth = 7; g.beginPath(); g.arc(c, c, r, 0, TAU); g.stroke(); }  // the track gaps
  // two soft sheen wedges (painted: they spin with the disc, which reads as the spin)
  for (const a0 of [-0.9, Math.PI - 0.9]) {
    const gr = g.createRadialGradient(c, c, 150, c, c, R); gr.addColorStop(0, "rgba(190,180,230,0)"); gr.addColorStop(0.55, "rgba(190,180,230,0.22)"); gr.addColorStop(1, "rgba(190,180,230,0.05)");
    g.fillStyle = gr; g.beginPath(); g.moveTo(c, c); g.arc(c, c, R - 4, a0, a0 + 0.55); g.closePath(); g.fill();
  }
  g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(c, c, R - 5, 0, TAU); g.stroke();
  // the gold label
  const lr = 142, lg = g.createRadialGradient(c - 40, c - 50, 10, c, c, lr); lg.addColorStop(0, "#ffe38a"); lg.addColorStop(1, EW_PAL.label);
  g.fillStyle = lg; g.beginPath(); g.arc(c, c, lr, 0, TAU); g.fill();
  g.strokeStyle = "#e0303a"; g.lineWidth = 16; g.beginPath(); g.arc(c, c, lr - 26, 0, TAU); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(c, c, lr, 0, TAU); g.stroke();
  g.fillStyle = "#2a2030"; g.beginPath(); g.arc(c, c, 16, 0, TAU); g.fill();
}));
/** THE SLICE on the same disc UVs: the wedge between SLICE_A0..A1 (clockwise from 12 o'clock), from the label edge to the rim */
export const sliceTex = () => clampT(ctex("ew_slice", 1024, 1024, (g) => {
  const c = 512, R = 504, r0 = 150, a0 = -Math.PI / 2 + SLICE_A0, a1 = -Math.PI / 2 + SLICE_A1;   // canvas angles (y down = clockwise)
  const wedge = (inset: number) => { g.beginPath(); g.arc(c, c, R - inset, a0 + inset / R, a1 - inset / R); g.arc(c, c, r0 + inset, a1 - inset / r0, a0 + inset / r0, true); g.closePath(); };
  g.save(); wedge(0); g.clip();
  const gr = g.createRadialGradient(c, c, r0, c, c, R); gr.addColorStop(0, "#ffd21e"); gr.addColorStop(0.5, "#ffec5a"); gr.addColorStop(1, "#ffd21e");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  for (let r = r0; r < R; r += 9) { g.strokeStyle = "rgba(230,140,20,0.45)"; g.lineWidth = 2; g.beginPath(); g.arc(c, c, r, a0, a1); g.stroke(); }
  // the white-hot core along the middle of the wedge
  const am = (a0 + a1) / 2; g.strokeStyle = "rgba(255,255,236,0.9)"; g.lineWidth = 46; g.lineCap = "round"; g.beginPath(); g.moveTo(c + Math.cos(am) * (r0 + 60), c + Math.sin(am) * (r0 + 60)); g.lineTo(c + Math.cos(am) * (R - 60), c + Math.sin(am) * (R - 60)); g.stroke();
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 12; g.lineJoin = "round"; wedge(6); g.stroke();
}));
// ============================================================ the speaker grille
export const grilleTex = () => clampT(ctex("ew_grille", 1024, 640, (g) => {
  const W = 1024, H = 640; rr(g, 0, 0, W, H, 120); g.fillStyle = "#3a2a3e"; g.fill();
  g.save(); rr(g, 0, 0, W, H, 120); g.clip();
  g.strokeStyle = "rgba(220,215,235,0.55)"; g.lineWidth = 3;
  for (let x = -H; x < W + H; x += 18) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + H, H); g.stroke(); g.beginPath(); g.moveTo(x + H, 0); g.lineTo(x, H); g.stroke(); }
  // the sunburst bars (brass) from the bottom centre
  g.strokeStyle = "#e0b04a"; g.lineWidth = 22; g.lineCap = "round";
  for (let k = 0; k < 7; k++) { const a = Math.PI + 0.35 + (k / 6) * (Math.PI - 0.7); g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * 110, H + 40 + Math.sin(a) * 110); g.lineTo(W / 2 + Math.cos(a) * 760, H + 40 + Math.sin(a) * 760); g.stroke(); }
  g.fillStyle = "#e0b04a"; g.beginPath(); g.arc(W / 2, H + 40, 150, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(W / 2, H + 40, 150, 0, TAU); g.stroke();
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 16; rr(g, 8, 8, W - 16, H - 16, 112); g.stroke();
}));
// ============================================================ THE MARQUEE progress bar (Dyn 1024 x 192)
export const BAR_PX = { w: 1024, h: 192 }, BAR_CELLS = 20;
export const drawBar = (g: G, lit: number, red: boolean) => {
  const W = BAR_PX.w, H = BAR_PX.h;
  rr(g, 4, 4, W - 8, H - 8, 60); g.fillStyle = EW_PAL.barBg; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  const x0 = 40, cw = (W - 80) / BAR_CELLS;
  for (let i = 0; i < BAR_CELLS; i++) {
    const on = i < lit, x = x0 + i * cw + 5, y = 36, w = cw - 10, h = H - 72;
    if (on) { g.save(); g.shadowColor = red ? "#ff3a3a" : "#5aff7a"; g.shadowBlur = 22; rr(g, x, y, w, h, 14); g.fillStyle = red ? "#ff5a4a" : "#6af08a"; g.fill(); g.restore(); rr(g, x + 6, y + 6, w - 12, h * 0.3, 8); g.fillStyle = "rgba(255,255,255,0.55)"; g.fill(); }
    else { rr(g, x, y, w, h, 14); g.fillStyle = red ? "#3a1418" : "#14301e"; g.fill(); }
  }
};
// ============================================================ THE "99%" readout (1024 x 520)
export const PCT_PX = { w: 1024, h: 520 };
export const pctTex = (state: 0 | 1 | 2) => clampT(ctex(`ew_pct_${state}`, PCT_PX.w, PCT_PX.h, (g) => {
  const W = PCT_PX.w, H = PCT_PX.h, bg = state === 0 ? "#10241a" : state === 1 ? "#d8202a" : "#3a0e14";
  rr(g, 0, 0, W, H, 96); g.fillStyle = INK; g.fill();
  rr(g, 22, 22, W - 44, H - 44, 78); g.fillStyle = bg; g.fill();
  const fill = state === 0 ? "#8affa0" : state === 1 ? "#ffffff" : "#ff4a4a", glow = state === 0 ? "#3aff6a" : state === 1 ? "#ffe0a0" : "#ff2a2a";
  caps(g, "99%", W / 2, H / 2 + 6, 380, fill, { stroke: 40, sc: INK, maxW: W - 130, glow, blur: 50 });
  rr(g, 60, 46, W - 120, 60, 30); g.fillStyle = "rgba(255,255,255,0.12)"; g.fill();   // the glass sheen
}));
// ============================================================ THE REPEAT cap (top face, 1024; the word fills the middle band) + the loop-arrows ring
export const capTex = (lit: boolean) => clampT(ctex(`ew_cap_${lit ? 1 : 0}`, 1024, 1024, (g) => {
  const c = 512;
  const gr = g.createRadialGradient(c - 160, c - 200, 40, c, c, 520); gr.addColorStop(0, lit ? "#ff6a5a" : "#f0483e"); gr.addColorStop(0.6, EW_PAL.capRed); gr.addColorStop(1, "#a8141c");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.ellipse(c - 150, c - 260, 230, 90, -0.5, 0, TAU); g.fill();
  drawArrows(g, lit);
  caps(g, "REPEAT", c, c, 340, lit ? "#ffffff" : "#f6d8cc", { stroke: 46, sc: INK, maxW: 880, glow: lit ? "#fff2a0" : undefined, blur: 40, spacing: -0.02 });
  g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.arc(c, c, 505, 0, TAU); g.stroke();
}));
/** the loop-arrows ring (two curved arrows chasing round; the word passes through their gaps at 3 + 9 o'clock) */
const drawArrows = (g: G, lit: boolean) => {
  const c = 512, R = 440, w = 54, col = lit ? "#fff6c8" : "#f2c8bc";
  g.lineCap = "round";
  for (let k = 0; k < 2; k++) {
    const a0 = k * Math.PI + 0.25, a1 = a0 + Math.PI - 0.62;
    const draw = () => { g.beginPath(); g.arc(c, c, R, a0, a1); g.stroke(); g.beginPath(); const ax = c + Math.cos(a1 + 0.12) * R, ay = c + Math.sin(a1 + 0.12) * R, tx = -Math.sin(a1), ty = Math.cos(a1), nx = Math.cos(a1), ny = Math.sin(a1); g.moveTo(ax + tx * 70, ay + ty * 70); g.lineTo(ax - tx * 20 + nx * 72, ay - ty * 20 + ny * 72); g.lineTo(ax - tx * 20 - nx * 72, ay - ty * 20 - ny * 72); g.closePath(); };
    g.strokeStyle = INK; g.lineWidth = w + 26; g.fillStyle = INK; draw(); g.lineJoin = "round"; g.stroke(); g.fill();
    if (lit) { g.shadowColor = "#fff2a0"; g.shadowBlur = 30; }
    g.strokeStyle = col; g.lineWidth = w; g.fillStyle = col; draw(); g.fill(); g.shadowBlur = 0;
  }
};
// ============================================================ THE GUM PACK front (512 x 300 = 0.12 x 0.07)
export const packTex = () => clampT(ctex("ew_pack", 512, 300, (g) => {
  const W = 512, H = 300;
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#7ae8bc"); gr.addColorStop(1, EW_PAL.gumPack);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = "#ffffff"; g.fillRect(0, 74, W, 46);                         // the white stripe
  g.fillStyle = "#2a9a78"; g.fillRect(0, 120, W, 8);
  rr(g, 56, 150, W - 112, 118, 46); g.fillStyle = "#d8fff0"; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();   // the window
  for (let i = 0; i < 4; i++) {
    const x = 128 + i * 86, y = 209;
    const pg = g.createRadialGradient(x - 10, y - 12, 4, x, y, 34); pg.addColorStop(0, "#ffc8e4"); pg.addColorStop(1, EW_PAL.gum);
    g.fillStyle = pg; g.beginPath(); g.ellipse(x, y, 34, 30, 0, 0, TAU); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  }
  g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(0, 10, W, 18);
  g.lineWidth = 14; g.strokeStyle = INK; g.strokeRect(7, 7, W - 14, H - 14);
}));
// ============================================================ surfaces
export const woodTex = (key: string, base: string, dark: string) => ctex(`ew_wood_${key}`, 512, 1024, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 1024);
  for (let i = 0; i < 46; i++) {
    const x = hh(i, 3) * 512, w = 2 + hh(i, 4) * 5; g.strokeStyle = dark; g.globalAlpha = 0.12 + 0.18 * hh(i, 5); g.lineWidth = w;
    g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= 1024; y += 64) g.lineTo(x + 10 * Math.sin(y * 0.01 + i), y); g.stroke();
  }
  g.globalAlpha = 1;
});
export const plankTex = () => ctex("ew_planks", 1024, 1024, (g) => {
  const n = 6, ph = 1024 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#e0a866", "#d89c5a", "#e6b070", "#d4985a", "#dca462", "#e2ac6c"][i]; g.fillRect(0, i * ph, 1024, ph);
    for (let k = 0; k < 9; k++) { g.strokeStyle = "rgba(150,90,40,0.25)"; g.lineWidth = 2 + hh(i, k) * 3; const y = i * ph + 12 + hh(k, i) * (ph - 24); g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y + 6, 700, y - 6, 1024, y + 3); g.stroke(); }
    g.fillStyle = INK; g.fillRect(0, i * ph - 3, 1024, 6);
    const cut = (hh(i, 7) * 0.5 + 0.25) * 1024; g.fillRect(cut - 3, i * ph, 6, ph);
    for (const x of [cut - 24, cut + 24]) for (const y of [i * ph + 20, (i + 1) * ph - 20]) { g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
  }
});
export const velvetTex = () => ctex("ew_velvet", 256, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#a81830"); gr.addColorStop(0.5, EW_PAL.velvet); gr.addColorStop(1, "#b01c34");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(255,${120 + 60 * hh(i, 1)},${140 + 40 * hh(i, 2)},0.06)`; g.fillRect(hh(i, 3) * 256, hh(i, 4) * 512, 2, 6); }
});
/** the gold fringe strip (alpha: the tassel tips) */
export const fringeTex = () => clampT(ctex("ew_fringe", 512, 128, (g) => {
  g.fillStyle = "#e8b83a"; g.fillRect(0, 0, 512, 40); g.fillStyle = INK; g.fillRect(0, 36, 512, 6);
  for (let x = 8; x < 512; x += 21) { g.fillStyle = "#f0c44a"; g.beginPath(); g.moveTo(x - 7, 40); g.lineTo(x + 7, 40); g.lineTo(x + 3, 112); g.arc(x, 112, 6, 0, Math.PI); g.lineTo(x - 7, 40); g.fill(); g.strokeStyle = "rgba(36,23,38,0.6)"; g.lineWidth = 2; g.stroke(); }
}));
export const rugTex = () => clampT(ctex("ew_rug2", 1024, 1024, (g) => {
  const c = 512, cols = ["#c8704e", "#dc9a68", "#c8704e", "#e8b884"];
  for (let r = 500, i = 0; r > 60; r -= 88, i++) {
    g.fillStyle = cols[i % cols.length]; g.beginPath(); g.arc(c, c, r, 0, TAU); g.fill();
    g.strokeStyle = "rgba(90,40,30,0.22)"; g.lineWidth = 3; g.setLineDash([16, 12]); g.beginPath(); g.arc(c, c, r - 20, 0, TAU); g.stroke(); g.setLineDash([]);
  }
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(c, c, 502, 0, TAU); g.stroke();
}));
/** the radio's front: a round grille (left) + a dial window with ticks + a pointer (no numbers, no brand) */
export const radioTex = () => clampT(ctex("ew_radio", 1024, 576, (g) => {
  g.fillStyle = "#f4e6c8"; g.fillRect(0, 0, 1024, 576);
  g.fillStyle = "#c86a4a"; g.beginPath(); g.arc(300, 300, 210, 0, TAU); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  for (let y = 130; y < 480; y += 34) { const dx = Math.sqrt(Math.max(0, 190 * 190 - (y - 300) * (y - 300))); g.strokeStyle = "#8a3a2a"; g.lineWidth = 12; g.beginPath(); g.moveTo(300 - dx, y); g.lineTo(300 + dx, y); g.stroke(); }
  rr(g, 580, 150, 360, 140, 30); g.fillStyle = "#fff8e0"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  for (let k = 0; k < 15; k++) { g.fillStyle = INK; g.fillRect(612 + k * 21, 170 + (k % 2 ? 20 : 0), 6, k % 2 ? 30 : 50); }
  g.fillStyle = "#e0303a"; g.fillRect(745, 160, 10, 120);
  for (const x of [660, 860]) { g.fillStyle = "#3a2a3e"; g.beginPath(); g.arc(x, 410, 56, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke(); g.fillStyle = "#d8dce4"; g.beginPath(); g.arc(x - 14, 396, 14, 0, TAU); g.fill(); }
  g.lineWidth = 18; g.strokeStyle = INK; g.strokeRect(9, 9, 1006, 558);
}));
/** a fine chrome mesh (the mic's ball grille) */
export const meshTex = () => ctex("ew_micmesh", 256, 256, (g) => {
  g.fillStyle = "#c8ccd8"; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "#5a5a6a"; g.lineWidth = 3;
  for (let i = -256; i < 512; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 256, 256); g.stroke(); g.beginPath(); g.moveTo(i + 256, 0); g.lineTo(i, 256); g.stroke(); }
});
