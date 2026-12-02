// OWNER: agent b (interior). Canvas2D drawings for the props (props_hq / props_park / props_bath): the three BORING-SIGNAL
// CARDS (NOSE = fx_port drawNoseBlob + nostrils, SOCKS, CLOCK TICK: big simple pictures, no small text), the red rubber-stamp
// "IGNORED" mark (ink texture, double border), the DELETE plunger's pictogram plate (a big backspace "erase" key), the
// hazard stripes, the BLACKOUT COUNTER's rolling digit drums (a Dyn: redraws only while a digit rolls) + its shut-eye
// pictogram plate, the ice-cream cart's painted cone panel + its scalloped striped canopy, the film-can lid. Generic designs
// only: no names, no logos.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { drawNoseBlob } from "./fx_port";

type G = CanvasRenderingContext2D;
export const INK = "#241726";
const TAU = Math.PI * 2;
const FONT = "'Arial Black', 'Liberation Sans', 'DejaVu Sans', Arial, sans-serif";
const rnd = (seed: number, k: number) => { const x = Math.sin(seed * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
const clampT = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export const rr = (g: G, x0: number, y0: number, x1: number, y1: number, r: number) => {
  g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x1, y0, x1, y1, r); g.arcTo(x1, y1, x0, y1, r); g.arcTo(x0, y1, x0, y0, r); g.arcTo(x0, y0, x1, y0, r); g.closePath();
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, lw = 0, col = INK, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.stroke(); }
};
const path = (g: G, pts: number[][], fill: string | CanvasGradient | null, lw = 0, col = INK, close = true) => {
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.lineJoin = "round"; g.lineCap = "round"; g.stroke(); }
};

// ============================================================ the INBOX CARDS (0.19 x 0.25 m: 512 x 672)
export const CARD_W = 0.21, CARD_H = 0.27;   // (QA B#8) bigger
const CARD_BAND = ["#ff8aa8", "#6aa8ff", "#ffd23a"];
export const cardTex = (i: number) => clampT(ctex(`ns_card${i}`, 512, 672, (g) => {
  // paper + a coloured header band + a paper clip
  g.clearRect(0, 0, 512, 672);
  rr(g, 10, 10, 502, 662, 34); g.fillStyle = "#fffaf0"; g.fill();
  g.save(); rr(g, 10, 10, 502, 662, 34); g.clip();
  g.fillStyle = CARD_BAND[i]; g.fillRect(0, 0, 512, 96);
  g.strokeStyle = "rgba(120,150,200,0.22)"; g.lineWidth = 3; for (let y = 150; y < 660; y += 44) { g.beginPath(); g.moveTo(10, y); g.lineTo(502, y); g.stroke(); }
  g.restore();
  for (const x of [150, 362]) ell(g, x, 52, 16, 16, "#fffaf0", 6);
  if (i === 0) {
    // THE NOSE: the shared translucent blob, firmed up with an ink contour + nostrils so it reads as a nose on a card
    const cx = 256, by = 560, w = 380;
    drawNoseBlob(g, cx, by, w, { k: 1, dbl: 0 });
    path(g, [[cx - 150, by], [cx - 150, by - 40], [cx - 95, by - 70], [cx - 60, by - 240], [cx - 25, by - 330], [cx + 25, by - 330], [cx + 60, by - 240], [cx + 95, by - 70], [cx + 150, by - 40], [cx + 150, by]], "rgba(246,180,162,0.55)", 12, INK, false);
    g.beginPath(); g.moveTo(cx - 150, by); g.quadraticCurveTo(cx - 150, by + 60, cx - 60, by + 40); g.quadraticCurveTo(cx, by + 75, cx + 60, by + 40); g.quadraticCurveTo(cx + 150, by + 60, cx + 150, by); g.fillStyle = "rgba(246,180,162,0.55)"; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
    for (const sx of [-1, 1]) ell(g, cx + sx * 62, by + 12, 30, 18, "#7a2a3a", 8, INK, sx * 0.35);
    ell(g, cx - 40, by - 220, 18, 60, "rgba(255,240,230,0.8)", 0, INK, 0.15);
  } else if (i === 1) {
    // SOCKS: a pair of striped socks
    const sock = (x: number, y: number, rot: number, c1: string, c2: string) => {
      g.save(); g.translate(x, y); g.rotate(rot);
      const shape = [[-55, -200], [55, -200], [60, 40], [150, 95], [160, 150], [120, 185], [-10, 170], [-60, 110]];
      path(g, shape, c1, 0);
      g.save(); path(g, shape, null); g.clip(); g.fillStyle = c2; for (let k = 0; k < 6; k++) g.fillRect(-80, -200 + k * 48, 260, 22);
      g.fillStyle = "#ffffff"; g.fillRect(-80, -205, 260, 30);   // the cuff
      ell(g, 140, 150, 42, 42, c2); ell(g, -40, 130, 40, 40, c2); g.restore();
      path(g, shape, null, 12);
      g.restore();
    };
    sock(196, 400, -0.12, "#ff6a5a", "#ffd23a");
    sock(300, 430, 0.1, "#6ac8ff", "#2a5ad8");
  } else {
    // CLOCK TICK: an alarm clock (bells, feet), hands at ten-past-ten, tick marks either side
    const cx = 256, cy = 400, R = 150;
    for (const sx of [-1, 1]) { path(g, [[cx + sx * 80, cy + 120], [cx + sx * 120, cy + 190]], null, 16); ell(g, cx + sx * 110, cy - 140, 52, 40, "#ffd23a", 12, INK, sx * 0.6); }
    path(g, [[cx - 60, cy - 175], [cx + 60, cy - 175]], null, 14);
    ell(g, cx, cy, R + 18, R + 18, "#ff6a5a", 12); ell(g, cx, cy, R - 6, R - 6, "#fffaf0", 10);
    for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU, r0 = k % 3 ? R - 34 : R - 46; g.lineWidth = k % 3 ? 8 : 14; g.strokeStyle = INK; g.lineCap = "round"; g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * (R - 22), cy + Math.sin(a) * (R - 22)); g.stroke(); }
    g.lineCap = "round"; g.strokeStyle = INK;
    g.lineWidth = 18; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx - 70, cy - 50); g.stroke();
    g.lineWidth = 12; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 88, cy - 70); g.stroke();
    ell(g, cx, cy, 16, 16, INK);
    for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const a = -0.5 + k * 0.5; g.lineWidth = 10; g.beginPath(); g.moveTo(cx + sx * (R + 48) * Math.cos(a), cy + (R + 48) * Math.sin(a)); g.lineTo(cx + sx * (R + 80) * Math.cos(a), cy + (R + 80) * Math.sin(a)); g.stroke(); }
  }
  rr(g, 10, 10, 502, 662, 34); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
}));

// ============================================================ the IGNORED rubber stamp (1024 x 360, transparent)
// (QA B#7/#8) fits the card (0.2 < CARD_W 0.21), taller condensed letters + a fatter border: it reads at phone size
export const STAMP_W = 0.2, STAMP_H = STAMP_W * (420 / 1024);
export const stampTex = () => clampT(ctex("ns_stamp2", 1024, 420, (g) => {
  g.clearRect(0, 0, 1024, 420);
  const red = "#d61f2c";
  g.strokeStyle = red; g.lineJoin = "round";
  g.lineWidth = 36; rr(g, 24, 24, 1000, 396, 44); g.stroke();
  g.lineWidth = 11; rr(g, 66, 66, 958, 354, 24); g.stroke();
  g.fillStyle = red; g.font = `900 262px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.save(); g.translate(512, 220); g.fillText("IGNORED", 0, 0, 860); g.restore();
  // ink texture: speckle holes, a dry streak, ragged pressure
  g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 1600; i++) { const x = rnd(1, i) * 1024, y = rnd(2, i) * 420, r = 1 + 4 * rnd(3, i) * rnd(4, i); g.fillStyle = `rgba(0,0,0,${0.4 + 0.6 * rnd(5, i)})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  for (let k = 0; k < 3; k++) { const y = 80 + k * 125 + 30 * rnd(6, k); g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(0, y, 1024, 6 + 6 * rnd(7, k)); }
  const fade = g.createLinearGradient(0, 0, 1024, 0); fade.addColorStop(0, "rgba(0,0,0,0)"); fade.addColorStop(0.85, "rgba(0,0,0,0)"); fade.addColorStop(1, "rgba(0,0,0,0.35)");
  g.fillStyle = fade; g.fillRect(0, 0, 1024, 420);
  g.globalCompositeOperation = "source-over";
}));

// ============================================================ the DELETE plate: a big backspace / erase key pictogram (512 x 384)
export const deletePlateTex = () => clampT(ctex("ns_delplate", 512, 384, (g) => {
  rr(g, 8, 8, 504, 376, 40); g.fillStyle = "#ffcc1e"; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  rr(g, 40, 40, 472, 344, 26); g.fillStyle = "#e8242c"; g.fill(); g.lineWidth = 8; g.stroke();
  // the erase key: a left-pointing pentagon with an X
  const pts = [[96, 192], [176, 92], [420, 92], [420, 292], [176, 292]];
  path(g, pts, "#fffaf0", 14);
  g.lineCap = "round"; g.strokeStyle = "#e8242c"; g.lineWidth = 38;
  g.beginPath(); g.moveTo(232, 140); g.lineTo(352, 244); g.moveTo(352, 140); g.lineTo(232, 244); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.3)"; rr(g, 50, 46, 462, 90, 20); g.fill();
}));
/** diagonal yellow/black hazard stripes, tiling both ways (256 x 256, period 64) */
export const hazardTex = () => { const t = ctex("ns_hazard", 256, 256, (g) => {
  g.fillStyle = "#ffcc1e"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#1d1a20"; for (let k = -4; k < 12; k++) { const c = k * 64; g.beginPath(); g.moveTo(c, 0); g.lineTo(c + 32, 0); g.lineTo(c + 32 - 256, 256); g.lineTo(c - 256, 256); g.closePath(); g.fill(); }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

// ============================================================ the BLACKOUT COUNTER: rolling digit drums (Dyn) + its plate
export const DRUMW = 1024, DRUMH = 366, NDIG = 4;   // (QA2 A#2) four big drums (the last four digits)
/** v = the counter value (fractional while a digit rolls: odometer carry) */
export const drawDrums = (g: G, v: number) => {
  g.fillStyle = "#0e0b10"; g.fillRect(0, 0, DRUMW, DRUMH);
  const cw = (DRUMW - 40) / NDIG;
  for (let k = 0; k < NDIG; k++) {
    const p = NDIG - 1 - k, unit = Math.pow(10, p), whole = Math.floor(v / unit), lower = v - whole * unit;
    // a digit only rolls while every digit below it is 9 rolling to 0 (classic odometer carry)
    const frac = p === 0 ? v - Math.floor(v) : lower > unit - 1 ? lower - (unit - 1) : 0;
    const d = whole % 10, x0 = 20 + k * cw, last = k === NDIG - 1;
    const bg = g.createLinearGradient(0, 0, 0, DRUMH); bg.addColorStop(0, last ? "#5a0c10" : "#151218"); bg.addColorStop(0.5, last ? "#e8242c" : "#2e2a34"); bg.addColorStop(1, last ? "#5a0c10" : "#151218");
    g.fillStyle = bg; g.fillRect(x0 + 6, 8, cw - 12, DRUMH - 16);
    g.save(); g.beginPath(); g.rect(x0 + 6, 8, cw - 12, DRUMH - 16); g.clip();
    g.font = `900 ${Math.round(DRUMH * 0.8)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fffaf0";
    for (const [dd, off] of [[d, 0], [(d + 1) % 10, 1]] as [number, number][]) g.fillText(String(dd), x0 + cw / 2, DRUMH / 2 + 8 + (off - frac) * DRUMH * 0.92);
    const sh = g.createLinearGradient(0, 0, 0, DRUMH); sh.addColorStop(0, "rgba(0,0,0,0.75)"); sh.addColorStop(0.25, "rgba(0,0,0,0)"); sh.addColorStop(0.75, "rgba(0,0,0,0)"); sh.addColorStop(1, "rgba(0,0,0,0.75)");
    g.fillStyle = sh; g.fillRect(x0, 0, cw, DRUMH);
    g.restore();
  }
  g.fillStyle = "rgba(255,255,255,0.1)"; g.fillRect(0, 10, DRUMW, 22);
};
/** the brass plate over the digits: a SHUT EYE pictogram (lid curve + lashes) + three little "z"s */
export const shutEyeTex = () => clampT(ctex("ns_shuteye", 512, 192, (g) => {
  rr(g, 6, 6, 506, 186, 30); const bg = g.createLinearGradient(0, 0, 0, 192); bg.addColorStop(0, "#fbe3a0"); bg.addColorStop(1, "#c9922e"); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 16;
  g.beginPath(); g.moveTo(130, 82); g.quadraticCurveTo(230, 160, 330, 82); g.stroke();
  for (let k = 0; k < 5; k++) { const u = 0.12 + k * 0.19, x = 130 + 200 * u, y = 82 + 78 * 2 * u * (1 - u) * 1.0; g.lineWidth = 11; g.beginPath(); g.moveTo(x, y + 8); g.lineTo(x + (u - 0.5) * 30, y + 40); g.stroke(); }
  g.fillStyle = INK; g.font = `900 52px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("z", 380, 112); g.font = `900 40px ${FONT}`; g.fillText("z", 420, 78); g.font = `900 30px ${FONT}`; g.fillText("z", 452, 52);
}));

// ============================================================ the ICE-CREAM CART: the cone panel + the scalloped canopy valance
export const cartPanelTex = () => clampT(ctex("ns_cartpanel", 1024, 512, (g) => {
  g.fillStyle = "#a8ecd4"; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "#ff8ab0"; g.fillRect(0, 0, 1024, 40); g.fillRect(0, 472, 1024, 40);
  for (let i = 0; i < 40; i++) ell(g, rnd(20, i) * 1024, 60 + rnd(21, i) * 400, 6, 6, ["#fffaf0", "#ffd23a", "#ff8ab0"][i % 3]);
  const cone = (x: number, y: number, s: number, cols: string[]) => {
    path(g, [[x - 60 * s, y], [x + 60 * s, y], [x, y + 200 * s]], "#f0b060", 8 * s);
    g.save(); path(g, [[x - 60 * s, y], [x + 60 * s, y], [x, y + 200 * s]], null); g.clip(); g.strokeStyle = "#c8803a"; g.lineWidth = 5 * s;
    for (let k = -6; k < 8; k++) { g.beginPath(); g.moveTo(x - 80 * s + k * 26 * s, y); g.lineTo(x - 80 * s + k * 26 * s + 120 * s, y + 200 * s); g.moveTo(x + 80 * s - k * 26 * s, y); g.lineTo(x + 80 * s - k * 26 * s - 120 * s, y + 200 * s); g.stroke(); }
    g.restore();
    cols.forEach((c, k) => ell(g, x + (k - (cols.length - 1) / 2) * 30 * s, y - 40 * s - k * 52 * s, 70 * s, 58 * s, c, 8 * s));
    ell(g, x + 10 * s, y - 40 * s - (cols.length - 1) * 52 * s - 62 * s, 18 * s, 18 * s, "#e8242c", 6 * s);
  };
  cone(220, 260, 1, ["#ff9ab8", "#fff0c8"]);
  cone(512, 230, 1.15, ["#9a5a3a", "#ff9ab8", "#b8f0a0"]);
  cone(804, 260, 1, ["#fff0c8", "#9a5a3a"]);
  for (let k = 0; k < 4; k++) { const x = 90 + k * 290, y = 110; g.fillStyle = "#ffd23a"; g.beginPath(); for (let j = 0; j < 10; j++) { const a = (j / 10) * TAU - Math.PI / 2, r = j % 2 ? 12 : 28; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  g.lineWidth = 14; g.strokeStyle = INK; g.strokeRect(7, 7, 1010, 498);
}));
export const canopyTex = () => { const t = ctex("ns_canopy", 1024, 256, (g) => {
  g.clearRect(0, 0, 1024, 256);
  const n = 8, w = 1024 / n;
  g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(1024, 0); g.lineTo(1024, 150);
  for (let k = n - 1; k >= 0; k--) g.arc(k * w + w / 2, 150, w / 2, 0, Math.PI, false);
  g.closePath(); g.clip();
  for (let k = 0; k < n * 2; k++) { g.fillStyle = k % 2 ? "#fffaf0" : "#ff6a98"; g.fillRect(k * w / 2, 0, w / 2, 256); }
  g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, 130, 1024, 120);
  g.restore();
  g.lineWidth = 10; g.strokeStyle = INK; g.beginPath(); g.moveTo(1024, 150); for (let k = n - 1; k >= 0; k--) g.arc(k * w + w / 2, 150, w / 2, 0, Math.PI, false); g.stroke();
}); t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; return t; };
/** a film can lid (silver, embossed rings, a coloured tape label without text) */
export const canLidTex = (c: string) => clampT(ctex(`ns_canlid${c}`, 256, 256, (g) => {
  const gr = g.createRadialGradient(100, 90, 10, 128, 128, 128); gr.addColorStop(0, "#f4f6fa"); gr.addColorStop(1, "#8a909c"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (const r of [118, 96, 60]) ell(g, 128, 128, r, r, null, 5, "rgba(36,23,38,0.5)");
  g.fillStyle = c; g.fillRect(60, 112, 136, 32); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(60, 112, 136, 32);
}));
