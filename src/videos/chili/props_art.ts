// OWNER: agent b (interior). Canvas2D drawings for the props (props_hq / props_jungle / props_street): the FIRE button's flame
// pictogram plate, the "FIRE" box sign (unlit + lit faces), the console's dial faces, THE NO MAMMALS ALLOWED board (3 BIG
// hand-painted lines on weathered planks) + its round crossed-out-mammal plate, the street chalkboard (a chalk chili picture, no
// words), the crate side stencil (a chili). Static, cached by key (ctex). Generic designs only: no names, no logos.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { drawFlame } from "./body_scr";
import { drawChili } from "./fx_port";

type G = CanvasRenderingContext2D;
export const INK = "#241726";
const TAU = Math.PI * 2;
const FONT = "'Arial Black', 'Liberation Sans', 'DejaVu Sans', Arial, sans-serif";
const rnd = (seed: number, k: number) => { const x = Math.sin(seed * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export const rr = (g: G, x0: number, y0: number, x1: number, y1: number, r: number) => {
  g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x1, y0, x1, y1, r); g.arcTo(x1, y1, x0, y1, r); g.arcTo(x0, y1, x0, y0, r); g.arcTo(x0, y0, x1, y0, r); g.closePath();
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, lw = 0, col = INK, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.stroke(); }
};

// ============================================================ the FIRE button's plate (512 x 512): a big white flame on red
export const firePlateTex = () => clampT(ctex("ch_fireplate", 512, 512, (g) => {
  rr(g, 8, 8, 504, 504, 52); g.fillStyle = "#ffcc1e"; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  rr(g, 44, 44, 468, 468, 32); g.fillStyle = "#e8242c"; g.fill(); g.lineWidth = 9; g.stroke();
  // a white flame silhouette with an ink outline (reads at any size)
  g.save();
  const fl = (s: number, col: string, lw: number) => {
    const x = 256, y = 420, H = 330 * s, w = 250 * s;
    g.beginPath(); g.moveTo(x, y);
    g.bezierCurveTo(x - w * 0.62, y, x - w * 0.66, y - H * 0.45, x - w * 0.32, y - H * 0.66);
    g.quadraticCurveTo(x - w * 0.3, y - H * 0.4, x - w * 0.08, y - H * 0.52);
    g.quadraticCurveTo(x - w * 0.24, y - H * 0.86, x + w * 0.06, y - H);
    g.quadraticCurveTo(x + w * 0.08, y - H * 0.7, x + w * 0.28, y - H * 0.64);
    g.quadraticCurveTo(x + w * 0.26, y - H * 0.48, x + w * 0.36, y - H * 0.42);
    g.bezierCurveTo(x + w * 0.66, y - H * 0.3, x + w * 0.62, y, x, y); g.closePath();
    g.fillStyle = col; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
  };
  fl(1, "#fffaf0", 12);
  g.translate(0, -4); fl(0.45, "#ffd23a", 0);
  g.restore();
  g.fillStyle = "rgba(255,255,255,0.28)"; rr(g, 56, 52, 456, 110, 22); g.fill();
}));

// ============================================================ the "FIRE" box sign face (2048 x 640): unlit / lit
export const FIRESIGN_W = 2.1, FIRESIGN_H = 0.66;
export const fireSignTex = (lit: boolean) => clampT(ctex(`ch_firesign_${lit ? "on" : "off"}`, 2048, 644, (g) => {
  const W = 2048, H = 644;
  g.fillStyle = lit ? "#5a0a08" : "#1c1416"; g.fillRect(0, 0, W, H);
  if (lit) { const gr = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.55); gr.addColorStop(0, "rgba(255,120,40,0.85)"); gr.addColorStop(1, "rgba(160,10,10,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  // the letters: chunky, tall, a bulb-dot border
  g.save(); g.font = `900 600px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const x = W / 2, y = H / 2 + 30, mw = W - 520;
  if (lit) {
    g.shadowColor = "rgba(255,90,20,0.95)"; g.shadowBlur = 60;
    g.fillStyle = "#ffe36a"; g.fillText("FIRE", x, y, mw);
    g.shadowBlur = 0; g.lineWidth = 16; g.strokeStyle = "#ff5a14"; g.strokeText("FIRE", x, y, mw);
    g.fillStyle = "#fff6c8"; g.fillText("FIRE", x, y - 6, mw);
  } else {
    g.fillStyle = "#3a2a2a"; g.fillText("FIRE", x, y, mw); g.lineWidth = 10; g.strokeStyle = "#5a3a36"; g.strokeText("FIRE", x, y, mw);
  }
  g.restore();
  // flame pictograms either side of the word
  if (lit) { drawFlame(g, 150, H - 110, 380, 0); drawFlame(g, W - 150, H - 110, 380, 1); }
  else { g.globalAlpha = 0.35; drawFlame(g, 150, H - 110, 380, 0); drawFlame(g, W - 150, H - 110, 380, 1); g.globalAlpha = 1; }
  // marquee bulbs round the edge
  for (let i = 0; i < 46; i++) {
    const u = i / 46, per = 2 * (W + H), d = u * per;
    let bx: number, by: number;
    if (d < W) { bx = d; by = 22; } else if (d < W + H) { bx = W - 22; by = d - W; } else if (d < 2 * W + H) { bx = W - (d - W - H); by = H - 22; } else { bx = 22; by = H - (d - 2 * W - H); }
    ell(g, Math.min(W - 22, Math.max(22, bx)), Math.min(H - 22, Math.max(22, by)), 14, 14, lit ? (i % 2 ? "#fff2a0" : "#ffb040") : "#4a3a32");
  }
  g.lineWidth = 18; g.strokeStyle = INK; g.strokeRect(9, 9, W - 18, H - 18);
}));

// ============================================================ console dial faces (no words)
export const consoleDialTex = (k: number) => clampT(ctex(`ch_cdial${k}`, 256, 256, (g) => {
  const c = 128, R = 118;
  g.fillStyle = "#fff8e8"; g.beginPath(); g.arc(c, c, R, 0, TAU); g.fill();
  g.lineWidth = 22; g.strokeStyle = "#5ad06a"; g.beginPath(); g.arc(c, c, R - 30, Math.PI * 0.75, Math.PI * 1.6); g.stroke();
  g.strokeStyle = "#ffb020"; g.beginPath(); g.arc(c, c, R - 30, Math.PI * 1.6, Math.PI * 1.95); g.stroke();
  g.strokeStyle = "#ff2a1a"; g.beginPath(); g.arc(c, c, R - 30, Math.PI * 1.95, Math.PI * 2.25); g.stroke();
  for (let i = 0; i <= 8; i++) { const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5; g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.moveTo(c + Math.cos(a) * (R - 8), c + Math.sin(a) * (R - 8)); g.lineTo(c + Math.cos(a) * (R - 46), c + Math.sin(a) * (R - 46)); g.stroke(); }
  const a = Math.PI * (0.9 + 0.35 * k); g.lineWidth = 9; g.strokeStyle = "#e8242c"; g.lineCap = "round"; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a) * (R - 30), c + Math.sin(a) * (R - 30)); g.stroke();
  ell(g, c, c, 12, 12, INK); g.lineWidth = 10; g.strokeStyle = INK; g.beginPath(); g.arc(c, c, R, 0, TAU); g.stroke();
}));

// ============================================================ THE SIGN: "NO / MAMMALS / ALLOWED" on weathered planks (2048 x 1260)
export const SIGNTEX_W = 2048, SIGNTEX_H = 1260;
/** a hand-painted word: each letter a little rotated / bobbed, the whole word squeezed to fit maxW, cap height ~0.72 size */
const paintWord = (g: G, s: string, cx: number, cy: number, size: number, maxW: number, fill: string, seed: number, ink: string, inkW: number) => {
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textBaseline = "middle"; g.textAlign = "left";
  const ws = [...s].map((ch) => g.measureText(ch).width), track = size * 0.02, tot = ws.reduce((a, b) => a + b, 0) + track * (s.length - 1);
  const k = Math.min(1, maxW / tot);
  g.translate(cx - (tot * k) / 2, cy); g.scale(k, 1);
  let x = 0;
  [...s].forEach((ch, i) => {
    const rot = (rnd(seed, i) - 0.5) * 0.09, dy = (rnd(seed + 3, i) - 0.5) * size * 0.05;
    g.save(); g.translate(x + ws[i] / 2, dy); g.rotate(rot);
    g.lineJoin = "round"; g.lineWidth = inkW / k; g.strokeStyle = ink; g.strokeText(ch, -ws[i] / 2, 0);
    g.fillStyle = fill; g.fillText(ch, -ws[i] / 2, 0);
    // a brush-drip under some letters
    if (rnd(seed + 7, i) > 0.7) { g.fillStyle = fill; const dx = (rnd(seed + 9, i) - 0.5) * ws[i] * 0.5; g.fillRect(dx - size * 0.018, size * 0.3, size * 0.036, size * (0.08 + 0.1 * rnd(seed + 11, i))); ell(g, dx, size * (0.38 + 0.1 * rnd(seed + 11, i)), size * 0.026, size * 0.03, fill); }
    g.restore();
    x += ws[i] + track;
  });
  g.restore();
};
export const signBoardTex = () => clampT(ctex("ch_signboard", SIGNTEX_W, SIGNTEX_H, (g) => {
  const W = SIGNTEX_W, H = SIGNTEX_H;
  // three horizontal planks: warm weathered wood, whitewashed in the middle (the painted field)
  const pk = H / 3;
  for (let p = 0; p < 3; p++) {
    const y0 = p * pk, gr = g.createLinearGradient(0, y0, 0, y0 + pk);
    gr.addColorStop(0, ["#e9cf9a", "#f0d8a4", "#e6c890"][p]); gr.addColorStop(1, ["#d8b47a", "#dcbc84", "#d2ae74"][p]);
    g.fillStyle = gr; g.fillRect(0, y0, W, pk);
    // grain
    for (let i = 0; i < 26; i++) {
      const yy = y0 + 18 + (pk - 36) * rnd(p * 7 + 1, i), a = 0.1 + 0.12 * rnd(p * 7 + 2, i);
      g.strokeStyle = `rgba(120,72,30,${a})`; g.lineWidth = 3 + 5 * rnd(p * 7 + 3, i);
      g.beginPath(); g.moveTo(0, yy); for (let x = 0; x <= W; x += 128) g.lineTo(x, yy + 10 * Math.sin(x * 0.004 + i + p)); g.stroke();
    }
    for (let k = 0; k < 2; k++) { const kx = W * (0.15 + 0.7 * rnd(p * 5 + 4, k)), ky = y0 + pk * (0.3 + 0.4 * rnd(p * 5 + 5, k)); ell(g, kx, ky, 34, 18, "rgba(110,60,24,0.35)"); ell(g, kx, ky, 14, 8, "rgba(80,40,16,0.5)"); }
    // the gap between planks
    if (p) { g.fillStyle = "rgba(70,36,14,0.85)"; g.fillRect(0, y0 - 5, W, 10); }
  }
  // a painted red-brown frame band
  g.lineWidth = 56; g.strokeStyle = "#8a2a1a"; g.strokeRect(28, 28, W - 56, H - 56);
  g.lineWidth = 8; g.strokeStyle = "rgba(60,20,10,0.7)"; g.strokeRect(58, 58, W - 116, H - 116);
  // the words (big): NO in red, MAMMALS + ALLOWED in deep ink
  const L = [{ s: "NO", c: "#d8201a", y: 0.205 }, { s: "MAMMALS", c: "#2a1610", y: 0.5 }, { s: "ALLOWED", c: "#2a1610", y: 0.795 }];
  L.forEach((l, i) => paintWord(g, l.s, W / 2, H * l.y + 6, 440, W - 250, l.c, 11 + i * 13, i === 0 ? "#fff4dc" : "rgba(255,244,220,0.9)", 26));
  // nails in the corners + plank ends
  for (const [x, y] of [[90, 90], [W - 90, 90], [90, H - 90], [W - 90, H - 90], [90, H / 2], [W - 90, H / 2]]) { ell(g, x, y, 17, 17, "#5a5a62", 4, INK); ell(g, x - 4, y - 5, 6, 5, "rgba(255,255,255,0.6)"); }
  // weathering: chipped paint flecks + edge darkening
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(90,50,20,${0.08 + 0.12 * rnd(41, i)})`; ell(g, W * rnd(42, i), H * rnd(43, i), 3 + 9 * rnd(44, i), 2 + 5 * rnd(45, i), g.fillStyle as string); }
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, W * 0.62); vg.addColorStop(0, "rgba(60,30,10,0)"); vg.addColorStop(1, "rgba(60,30,10,0.35)");
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.lineWidth = 20; g.strokeStyle = INK; g.strokeRect(10, 10, W - 20, H - 20);
}));
/** the round NO-MAMMALS plate (1024, transparent outside the disc): white enamel, a fat red ring + slash over two dark mammal
 *  silhouettes: BEAN (a bean head with a hair tuft, little body) + a mouse (round ears, snout, curly tail) */
export const signIconTex = () => clampT(ctex("ch_signicon", 1024, 1024, (g) => {
  const c = 512, R = 500;
  g.clearRect(0, 0, 1024, 1024);
  ell(g, c, c, R, R, "#fffaf0", 20, INK);
  const S = "#2a1610";
  // BEAN (big, centre-left): the bean head with a hair tuft + ears, eyes + an "AAH" mouth punched out, a little body + arms
  g.save(); g.translate(470, 500); g.scale(1.22, 1.22);
  g.fillStyle = S;
  g.beginPath(); g.ellipse(0, -110, 118, 132, -0.12, 0, TAU); g.fill();
  // (qa C23) BEAN's messy spiky hair crown (not a baby's curl): five spikes over the round bean head
  for (const [x, a, L] of [[-78, -0.75, 74], [-36, -0.35, 92], [6, 0.0, 104], [48, 0.38, 90], [86, 0.78, 70]] as [number, number, number][]) {
    g.save(); g.translate(x, -205 - Math.cos(a) * 30); g.rotate(a); g.beginPath(); g.moveTo(-26, 30); g.lineTo(0, -L); g.lineTo(26, 30); g.closePath(); g.fill(); g.restore();
  }
  ell(g, -122, -100, 26, 36, S); ell(g, 112, -118, 26, 36, S);
  rr(g, -86, 6, 86, 230, 50); g.fill();
  g.lineCap = "round"; g.lineWidth = 46; g.strokeStyle = S;
  g.beginPath(); g.moveTo(-80, 50); g.lineTo(-150, 150); g.stroke(); g.beginPath(); g.moveTo(80, 50); g.lineTo(150, 130); g.stroke();
  ell(g, -42, -126, 22, 27, "#fffaf0"); ell(g, 44, -132, 22, 27, "#fffaf0"); ell(g, 4, -56, 36, 26, "#fffaf0");
  g.restore();
  // the mouse (small, bottom-right at his feet): round ears, a pointy snout, a curly tail
  g.save(); g.translate(735, 720); g.scale(0.78, 0.78);
  g.fillStyle = S;
  g.beginPath(); g.ellipse(0, 0, 112, 78, 0, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(90, -40); g.quadraticCurveTo(200, -20, 208, 22); g.quadraticCurveTo(150, 40, 80, 40); g.closePath(); g.fill();
  ell(g, 64, -82, 40, 40, S); ell(g, 10, -92, 34, 34, S);
  g.lineWidth = 16; g.strokeStyle = S; g.lineCap = "round"; g.beginPath(); g.moveTo(-108, 10); g.bezierCurveTo(-200, 20, -190, -90, -130, -80); g.stroke();
  ell(g, 120, -10, 9, 9, "#fffaf0");
  g.restore();
  // the red NO ring + slash (top-left -> bottom-right)
  g.save(); g.beginPath(); g.arc(c, c, R - 10, 0, TAU); g.clip();
  g.strokeStyle = "#e01e1a"; g.lineWidth = 92; g.beginPath(); g.arc(c, c, R - 56, 0, TAU); g.stroke();
  g.lineWidth = 70; g.lineCap = "butt"; g.beginPath(); g.moveTo(c - (R - 60) * 0.707, c - (R - 60) * 0.707); g.lineTo(c + (R - 60) * 0.707, c + (R - 60) * 0.707); g.stroke();
  g.restore();
  g.lineWidth = 20; g.strokeStyle = INK; g.beginPath(); g.arc(c, c, R, 0, TAU); g.stroke();
  // a little enamel shine
  g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.arc(c, c, R - 26, Math.PI * 1.1, Math.PI * 1.35); g.stroke();
}));

// ============================================================ the street chalkboard (768 x 1024): a chalk chili + heat squiggles
export const chalkboardTex = () => clampT(ctex("ch_chalkboard", 768, 1024, (g) => {
  const W = 768, H = 1024;
  g.fillStyle = "#a8743c"; g.fillRect(0, 0, W, H);
  rr(g, 46, 46, W - 46, H - 46, 18); g.fillStyle = "#24302c"; g.fill();
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + 0.03 * rnd(3, i)})`; ell(g, 46 + (W - 92) * rnd(1, i), 46 + (H - 92) * rnd(2, i), 30 + 60 * rnd(4, i), 10 + 20 * rnd(5, i), g.fillStyle as string, 0, INK, rnd(6, i)); }
  // a chalky chili (colour chalk): red pod, green cap
  g.save(); g.globalAlpha = 0.92;
  drawChili(g, 300, 330, 520, -0.45, {});
  g.restore();
  // heat squiggles above it
  g.strokeStyle = "rgba(255,200,120,0.9)"; g.lineWidth = 16; g.lineCap = "round";
  for (let k = 0; k < 3; k++) { const x0 = 420 + k * 90; g.beginPath(); g.moveTo(x0, 380); g.bezierCurveTo(x0 - 40, 320, x0 + 40, 280, x0, 220); g.bezierCurveTo(x0 - 40, 170, x0 + 30, 130, x0, 100); g.stroke(); }
  // three little chalk chilies (a heat scale) under it
  for (let k = 0; k < 3; k++) drawChili(g, 220 + k * 160, 830, 120, -0.3, {});
  g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 10; g.beginPath(); g.moveTo(120, 790); g.lineTo(W - 120, 790); g.stroke();
  g.lineWidth = 14; g.strokeStyle = INK; rr(g, 46, 46, W - 46, H - 46, 18); g.stroke();
}));
