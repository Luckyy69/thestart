// OWNER: agent b (interior). Painted Canvas2D drawings for the Dizzy props (all generic, no real logos): the EYES screen
// (BEAN's room view WHIRLING / still, the dancer's stage view, the BRAIN SCAN picture), the BRAIN SCAN lightbox picture (the same
// drawing: the "SPIN FEELING" blob shrinks), the SPIN-O-METER dial face + stickers, the EAR CAM monitor, plates.
// Every screen is drawn on a 1024 x 576 design grid (scaled to the canvas), so one drawing serves any resolution.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { txt, rr, rnd, INK } from "./props_tex";

type G = CanvasRenderingContext2D;
export const DW = 1024, DH = 576;
const FONT = "'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif";
const MONO = "'JetBrains Mono', 'Courier New', 'DejaVu Sans Mono', monospace";
const lin = (g: G, x0: number, y0: number, x1: number, y1: number, cols: string[]) => { const gr = g.createLinearGradient(x0, y0, x1, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
const rad = (g: G, x: number, y: number, r0: number, r1: number, cols: string[]) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, w = 0, col = INK, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (w) { g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
};
const fillRR = (g: G, x0: number, y0: number, x1: number, y1: number, r: number, fill: string | CanvasGradient, w = 0, col = INK) => { rr(g, x0, y0, x1, y1, r); g.fillStyle = fill; g.fill(); if (w) { g.lineWidth = w; g.strokeStyle = col; g.lineJoin = "round"; g.stroke(); } };
/** scale the design grid to the canvas */
const fit = (g: G, w: number, h: number) => { g.setTransform(w / DW, 0, 0, h / DH, 0, 0); };

// ============================================================ BEAN's view of the living room (the EYES screen)
/** one cartoon living-room panorama strip (period 1024): a blinds window, a sofa, the retro TV, a lamp, a plant, a poster */
const roomStrip = (g: G, off: number, crisp: boolean) => {
  for (const o of [off - DW, off, off + DW]) {
    g.save(); g.translate(o, 0);
    // window with blinds
    fillRR(g, 70, 92, 300, 330, 10, "#ffe9a8", 8); for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? "#fff6d0" : "#f4c864"; g.fillRect(80, 102 + i * 25, 210, 20); }
    fillRR(g, 62, 330, 308, 352, 8, "#c58a4a", 7);
    // poster
    fillRR(g, 350, 130, 450, 270, 6, "#ff8aa8", 7); ell(g, 400, 198, 28, 28, "#ffe6ee", 5); txt(g, "SPIN", 400, 244, 26, "#ffffff", FONT, 6, INK, 90);
    // sofa
    fillRR(g, 500, 258, 800, 410, 34, "#2fa89a", 8); fillRR(g, 470, 332, 530, 430, 22, "#2a8f84", 8); fillRR(g, 770, 332, 830, 430, 22, "#2a8f84", 8); fillRR(g, 520, 350, 780, 424, 18, "#3cc2b2", 7);
    for (const x of [570, 650, 730]) ell(g, x, 330, 38, 26, "#ffd23a", 6);
    // TV
    fillRR(g, 880, 250, 1012, 372, 16, "#e8743a", 8); fillRR(g, 894, 262, 998, 340, 8, "#2a3a6a", 6); txt(g, "SPIN?", 946, 300, 24, "#ffe040", FONT, 5, INK, 90);
    g.restore();
  }
  void crisp;
};
export const drawRoomView = (g: G, w: number, h: number, mode: "whirl" | "still", v: number) => {
  fit(g, w, h);
  g.fillStyle = lin(g, 0, 0, 0, DH, ["#f6c56a", "#eaa64a"]); g.fillRect(0, 0, DW, DH);
  g.fillStyle = lin(g, 0, 430, 0, DH, ["#b87a44", "#8a5a30"]); g.fillRect(0, 430, DW, DH - 430);
  g.fillStyle = "rgba(255,230,160,0.35)"; for (let i = 0; i < 4; i++) g.fillRect(0, 440 + i * 30, DW, 8);
  if (mode === "still") {
    roomStrip(g, 0, true);
  } else {
    // a whirl: the strip scrolls fast (4 drawings, 1/4 period apart), smeared over 5 ghost copies, tilted by the spin
    g.save(); g.translate(DW / 2, DH / 2); g.rotate(0.05 * Math.sin(v * 1.7)); g.translate(-DW / 2, -DH / 2);
    for (let k = 0; k < 6; k++) { g.globalAlpha = k === 0 ? 1 : 0.34; roomStrip(g, -(v * 211) - k * 46 - 20, false); }
    g.restore(); g.globalAlpha = 1;
    g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 6; g.lineCap = "round";
    for (let i = 0; i < 12; i++) { const y = 40 + rnd(v + 3, i) * 500, x = rnd(v + 9, i) * 900, l = 120 + rnd(v, i * 2) * 260; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.stroke(); }
  }
  hud(g, mode === "whirl" ? "WHIRLING!" : "ROOM: STEADY", mode === "whirl" ? "#ff5a4a" : "#5aff9a");
};
/** a camera-feed overlay: corner brackets, a LIVE badge + status */
const hud = (g: G, status: string, col: string) => {
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 6; g.lineCap = "round";
  for (const [x, y, sx, sy] of [[22, 22, 1, 1], [DW - 22, 22, -1, 1], [22, DH - 22, 1, -1], [DW - 22, DH - 22, -1, -1]] as [number, number, number, number][]) { g.beginPath(); g.moveTo(x, y + sy * 46); g.lineTo(x, y); g.lineTo(x + sx * 46, y); g.stroke(); }
  fillRR(g, 40, 36, 190, 84, 12, "#e8302a", 5); ell(g, 70, 60, 10, 10, "#ffffff"); txt(g, "LIVE", 128, 62, 32, "#ffffff", FONT, 0);
  fillRR(g, DW - 330, 36, DW - 40, 84, 12, "rgba(10,14,30,0.78)", 5); ell(g, DW - 304, 60, 9, 9, col); txt(g, status, DW - 176, 62, 28, "#ffffff", FONT, 0, INK, 250);
  const vg = rad(g, DW / 2, DH / 2, DH * 0.45, DW * 0.62, ["rgba(0,0,0,0)", "rgba(10,6,30,0.4)"]); g.fillStyle = vg; g.fillRect(0, 0, DW, DH);
};
/** the dancer's view of the theatre (EYES screen, shot 5 after 1084) */
export const drawStageView = (g: G, w: number, h: number) => {
  fit(g, w, h);
  g.fillStyle = lin(g, 0, 0, 0, DH, ["#1a2a6a", "#3a5ab0", "#7a8ad0"]); g.fillRect(0, 0, DW, DH);
  ell(g, 800, 120, 46, 46, "#fff6d0", 5); // the moon
  g.fillStyle = "#d8a24a"; g.fillRect(0, 410, DW, 80);
  g.fillStyle = "rgba(255,220,140,0.22)"; g.beginPath(); g.moveTo(440, 0); g.lineTo(584, 0); g.lineTo(760, 470); g.lineTo(264, 470); g.closePath(); g.fill();
  // curtains
  for (const sx of [0, 1]) { g.save(); if (sx) { g.translate(DW, 0); g.scale(-1, 1); } g.fillStyle = lin(g, 0, 0, 240, 0, ["#8a1020", "#d8283a", "#8a1020"]); g.beginPath(); g.moveTo(0, 0); g.lineTo(230, 0); g.quadraticCurveTo(120, 280, 190, DH); g.lineTo(0, DH); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.restore(); }
  // the audience: dark heads along the bottom
  g.fillStyle = "#1a1030"; for (let i = 0; i < 14; i++) { ell(g, 40 + i * 76 + (i % 2) * 20, 520 + (i % 3) * 8, 36, 44, "#1a1030"); }
  fillRR(g, 0, 536, DW, DH, 0, "#2a1440");
  // a tiny ballerina in the spot
  ell(g, 512, 336, 50, 18, "#ffb8d0", 5); ell(g, 512, 392, 18, 70, "#ffd8e8", 5); ell(g, 512, 300, 24, 24, "#f0c8a0", 5); ell(g, 512, 270, 12, 12, "#5a3a2a", 4);
  hud(g, "STAGE: CALM", "#5aff9a");
};

// ============================================================ the BRAIN SCAN picture (lightbox + the EYES screen "scan")
const SCAN_OUT: [number, number][] = [[300, 335], [248, 280], [262, 205], [338, 150], [455, 118], [590, 108], [715, 140], [790, 205], [802, 285], [762, 348], [690, 380], [616, 392], [540, 384], [470, 396], [396, 388], [340, 366]];
const smoothPath = (g: G, P: [number, number][]) => {
  const n = P.length; g.beginPath(); g.moveTo((P[0][0] + P[n - 1][0]) / 2, (P[0][1] + P[n - 1][1]) / 2);
  for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
};
/** shrink 0 = the big glowing blob, 1 = the tiny one (a little deflate wobble on the way) */
export const drawScan = (g: G, w: number, h: number, shrink: number) => {
  fit(g, w, h);
  g.fillStyle = lin(g, 0, 0, 0, DH, ["#04222f", "#06384a", "#04222f"]); g.fillRect(0, 0, DW, DH);
  // scan grid + concentric rings
  g.strokeStyle = "rgba(80,230,255,0.13)"; g.lineWidth = 2;
  for (let x = 0; x <= DW; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, DH); g.stroke(); } for (let y = 0; y <= DH; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(DW, y); g.stroke(); }
  for (let r = 150; r < 520; r += 70) { g.strokeStyle = "rgba(80,230,255,0.10)"; g.lineWidth = 3; g.beginPath(); g.arc(520, 280, r, 0, 7); g.stroke(); }
  // the brain: a bumpy cerebrum (gyri lobes), soft cyan fill, dark ink under-stroke, bright line, meandering folds clipped inside
  const cv = new THREE.CatmullRomCurve3(SCAN_OUT.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, "centripetal"), bump: [number, number][] = [];
  for (const p of cv.getPoints(220)) { const dx = p.x - 545, dy = p.y - 255, l = Math.hypot(dx, dy) || 1, k = 1 + 10 * Math.abs(Math.sin(Math.atan2(dy, dx) * 9 + 0.4)) / l; bump.push([545 + dx * k, 255 + dy * k]); }
  const outline = () => { g.beginPath(); bump.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
  outline(); g.fillStyle = rad(g, 540, 250, 40, 330, ["rgba(110,235,255,0.5)", "rgba(40,150,200,0.4)"]); g.fill();
  g.save(); outline(); g.clip(); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "rgba(170,250,255,0.9)"; g.lineWidth = 7;
  for (let k = 0; k < 9; k++) { const y0 = 150 + k * 27; g.beginPath(); for (let i = 0; i <= 70; i++) { const x = 240 + i * 8.4, yy = y0 + Math.sin(i * 0.55 + k * 2.1) * 13 + Math.sin(i * 1.3 + k) * 5; if (i) g.lineTo(x, yy); else g.moveTo(x, yy); } g.stroke(); }
  g.restore();
  outline(); g.lineWidth = 17; g.strokeStyle = "#02131c"; g.lineJoin = "round"; g.stroke(); g.lineWidth = 8; g.strokeStyle = "#7ff0ff"; g.stroke();
  // the cerebellum (back, low): ridged ellipse; the stem
  g.save(); g.translate(700, 408); g.rotate(-0.2); ell(g, 0, 0, 112, 62, "rgba(70,200,235,0.5)", 14, "#02131c"); ell(g, 0, 0, 112, 62, null, 7, "#7ff0ff"); g.strokeStyle = "rgba(160,250,255,0.85)"; g.lineWidth = 5; for (let i = -3; i <= 3; i++) { g.beginPath(); g.ellipse(0, 0, 108 - Math.abs(i) * 4, 14 + 6 * (i + 4), 0, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); } g.restore();
  g.save(); g.translate(600, 410); g.rotate(0.28); fillRR(g, -30, 0, 30, 130, 24, "rgba(70,200,235,0.5)", 14, "#02131c"); rr(g, -30, 0, 30, 130, 24); g.lineWidth = 7; g.strokeStyle = "#7ff0ff"; g.stroke(); g.restore();
  // the SPIN FEELING blob on the cerebellum: a big hot-magenta glow that SHRINKS (with a deflate wobble)
  const s = Math.max(0, Math.min(1, shrink)), wob = 1 + 0.1 * Math.sin(s * 22) * (1 - s) * s * 4, r = (92 - 62 * s) * wob;
  g.fillStyle = rad(g, 700, 408, r * 0.2, r * 2.4, ["rgba(255,80,200,0.55)", "rgba(255,60,190,0.0)"]); g.beginPath(); g.arc(700, 408, r * 2.4, 0, 7); g.fill();
  ell(g, 700, 408, r, r * 0.82, rad(g, 690, 396, 2, r, ["#ffffff", "#ff7ad8", "#e8209a"]), 9, "#3a0a2a");
  ell(g, 676 + 4, 386, r * 0.26, r * 0.16, "rgba(255,255,255,0.85)", 0, INK, -0.5);
  // label: a leader line + a plate "SPIN FEELING"
  g.strokeStyle = "#ffd0f0"; g.lineWidth = 6; g.setLineDash([14, 10]); g.beginPath(); g.moveTo(700 + r * 0.7, 408 + r * 0.6); g.lineTo(800, 480); g.stroke(); g.setLineDash([]);
  fillRR(g, 690, 478, 1004, 548, 16, "#2a0a24", 6, "#ff7ad8"); txt(g, "SPIN FEELING", 847, 514, 38, "#ffb0ea", FONT, 0, INK, 290);
  // HUD
  txt(g, "BRAIN SCAN", 40, 52, 34, "#9ff0ff", FONT, 0, INK, 300, 900, "left"); txt(g, "SLICE 07 / 24", 40, 90, 22, "#5ad0e8", MONO, 0, INK, 300, 800, "left");
  txt(g, "SUBJECT: BALLERINA", 40, 540, 22, "#5ad0e8", MONO, 0, INK, 360, 800, "left");
  g.strokeStyle = "#9ff0ff"; g.lineWidth = 5; g.beginPath(); g.moveTo(40, 500); g.lineTo(140, 500); g.moveTo(40, 490); g.lineTo(40, 510); g.moveTo(140, 490); g.lineTo(140, 510); g.stroke(); txt(g, "1 cm", 90, 478, 20, "#9ff0ff", MONO, 0, INK, 90);
  g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 6; for (const [x, y, sx, sy] of [[18, 18, 1, 1], [DW - 18, 18, -1, 1], [18, DH - 18, 1, -1], [DW - 18, DH - 18, -1, -1]] as [number, number, number, number][]) { g.beginPath(); g.moveTo(x, y + sy * 40); g.lineTo(x, y); g.lineTo(x + sx * 40, y); g.stroke(); }
};

// ============================================================ the SPIN-O-METER dial face (square, centre = the pivot)
export const spinoFaceTex = () => ctex("dz_spino", 1024, 1024, (g) => {
  const C = 512;
  ell(g, C, C, 500, 500, "#f6ecd2", 0); ell(g, C, C, 470, 470, lin(g, 0, 0, 0, 1024, ["#fffaf0", "#efe0bc"]), 0);
  // the coloured arc (green STILL in the middle, amber, red TURNING at both ends); angle 0 = straight up, +- 69 deg
  const arc = (a0: number, a1: number, col: string, r = 350, w = 74) => { g.beginPath(); g.arc(C, C, r, -Math.PI / 2 + a0, -Math.PI / 2 + a1); g.lineWidth = w; g.strokeStyle = col; g.lineCap = "butt"; g.stroke(); };
  g.lineWidth = 96; arc(-1.25, 1.25, "#241726", 350, 96);
  arc(-1.2, -0.7, "#ff5a4a"); arc(-0.7, -0.28, "#ffb23a"); arc(-0.28, 0.28, "#58d27a"); arc(0.28, 0.7, "#ffb23a"); arc(0.7, 1.2, "#ff5a4a");
  g.strokeStyle = "#241726"; for (let i = -12; i <= 12; i++) { const a = (i / 12) * 1.2 - Math.PI / 2, big = i % 4 === 0, r0 = 410, r1 = big ? 470 : 440; g.lineWidth = big ? 10 : 5; g.beginPath(); g.moveTo(C + Math.cos(a) * r0, C + Math.sin(a) * r0); g.lineTo(C + Math.cos(a) * r1, C + Math.sin(a) * r1); g.stroke(); }
  txt(g, "STILL", C, 220, 66, "#1a6a3a", FONT, 0, INK, 220);
  txt(g, "<- TURNING", 250, 640, 46, "#c8281c", FONT, 0, INK, 300); txt(g, "TURNING ->", 774, 640, 46, "#c8281c", FONT, 0, INK, 300);
  txt(g, "BRAIN DEPT.", C, 800, 44, "#7a5a2a", FONT, 0, INK, 360);
  g.lineWidth = 16; g.strokeStyle = "#241726"; g.beginPath(); g.arc(C, C, 478, 0, 7); g.stroke();
});
export const stickerTex = (key: string, text: string, bg: string, fg: string) => ctex(`dz_stk_${key}`, 512, 512, (g) => {
  g.translate(256, 256); g.rotate(-0.18);
  fillRR(g, -220, -150, 220, 150, 70, bg, 16); txt(g, text, 0, 6, text.length > 3 ? 120 : 190, fg, FONT, 0, INK, 400);
  g.setTransform(1, 0, 0, 1, 0, 0);
});
export const plaqueTex = (key: string, text: string, bg = "#e8c56a", fg = "#3a2412", w = 512, h = 128) => ctex(`dz_plq_${key}`, w, h, (g) => {
  fillRR(g, 6, 6, w - 6, h - 6, h / 4, bg, 8); fillRR(g, 16, 16, w - 16, h - 16, h / 5, "rgba(255,255,255,0.0)", 4, "rgba(60,36,18,0.6)");
  txt(g, text, w / 2, h / 2 + 3, Math.min(h * 0.52, (w * 1.5) / Math.max(5, text.length)), fg, FONT, 0, INK, w - 40);
});

// ============================================================ the EAR CAM monitor (live cartoon of the swirling loop; MUTED in shot 5)
export const drawEarCam = (g: G, w: number, h: number, phase: number, bend: number, blink: number, muted: boolean) => {
  g.setTransform(w / 512, 0, 0, h / 362, 0, 0);
  g.fillStyle = lin(g, 0, 0, 0, 362, ["#0c3a4a", "#0a2a3a"]); g.fillRect(0, 0, 512, 362);
  if (muted) {
    g.fillStyle = "rgba(20,30,40,0.55)"; g.fillRect(0, 0, 512, 362);
    ell(g, 256, 181, 62, 62, null, 14, "#6a7a88");
    g.fillStyle = "#6a7a88"; g.beginPath(); g.moveTo(210, 150); g.lineTo(240, 150); g.lineTo(272, 120); g.lineTo(272, 242); g.lineTo(240, 212); g.lineTo(210, 212); g.closePath(); g.fill();
    g.strokeStyle = "#ff5a4a"; g.lineWidth = 16; g.lineCap = "round"; g.beginPath(); g.moveTo(190, 110); g.lineTo(324, 250); g.stroke();
    txt(g, "MUTED", 256, 296, 56, "#ff8a7a", FONT, 6, INK, 380); txt(g, "EAR CAM", 90, 30, 24, "#8aa0ac", FONT, 0, INK, 150);
    return;
  }
  // the loop (a thick blue ring) with dashes riding the fluid phase, a tiny jelly cupula at the bottom leaning with bend
  ell(g, 256, 170, 118, 118, null, 40, "#041a24"); ell(g, 256, 170, 118, 118, null, 30, "#2fa8e8");
  g.lineCap = "round"; g.strokeStyle = "#d8f8ff"; g.lineWidth = 7;
  for (let k = 0; k < 14; k++) { const a = (k / 14 + phase) * Math.PI * 2 - Math.PI / 2, da = 0.12 + 0.05 * (k % 3); g.beginPath(); g.arc(256, 170, 118 + ((k * 5) % 3 - 1) * 8, a, a + da); g.stroke(); }
  const lean = bend * 26; g.fillStyle = "rgba(255,120,170,0.9)"; g.beginPath(); g.moveTo(256 - 24, 288); g.quadraticCurveTo(256 - 22 + lean, 240, 256 + lean * 1.4, 232); g.quadraticCurveTo(256 + 22 + lean, 240, 256 + 24, 288); g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  txt(g, "EAR CAM", 90, 30, 26, "#9ff0ff", FONT, 0, INK, 150);
  if (blink) ell(g, 462, 30, 11, 11, "#ff3a3a"); txt(g, "REC", 424, 30, 22, "#ff8a8a", FONT, 0, INK, 60);
  txt(g, bend < -0.15 ? "<- LAGGING" : bend > 0.15 ? "SWIRLING ->" : "STEADY", 256, 336, 30, bend === 0 ? "#9ff0ff" : "#ffd23a", FONT, 0, INK, 300);
  g.fillStyle = "rgba(255,255,255,0.05)"; for (let y = 0; y < 362; y += 6) g.fillRect(0, y, 512, 2);
};
void THREE;
