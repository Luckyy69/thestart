// OWNER: agent b (interior). The painted Canvas2D pictures of NOSE HQ's machines + props (static, cached by key via ctex). Generic designs
// only: no brands, no logos. Text is drawn BIG (every word fills its plate: the >= 6 % reads).
//   hazardTex        yellow / ink diagonal hazard stripes
//   clockFaceTex     the punch clock's cream face: 60 minute ticks, 12 bold hour ticks, 12 / 3 / 6 / 9, the RED SHIFT MARK at 1 o'clock
//   noseShiftTex     the brass marquee plate over the clock: "NOSE" / "SHIFT" (two stacked lines, cream enamel, ink letters)
//   onShiftTex       the lit green enamel "ON SHIFT" box face: right = arrow pointing RIGHT, left = arrow pointing LEFT
//   neonTubeTex      the "SMELL LAB" neon: the tube strokes (white on transparent; tinted per frame) + a blurred halo copy
//   leverPlateTex    the knife switch's wall plate: hazard border, steel field, a SUN icon by the "up" end, a FLASK icon by the "down" end
//   blindTex         the deep blue roller-blind canvas (a weave, a hem, a little moon + flask icon: no words)
//   punchPlateTex    the upright time clocks' plates "OUT" (red) / "IN" (green)
//   timeCardTex      a time card (a ruled cream card, a coloured stripe: no words)
//   gateBoardTex     the "LEFT" / "RIGHT" gate boards (cream enamel, the crew colour trim)
//   breakTex         the BREAK sign: the blank side (cream, a little hammer icon) / the BREAK side (red, white letters, a tea cup)
//   hammockTex       striped hammock canvas;   duvetTex  the patchwork duvet;   pillowTex  the cosy bed pillow case
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NC_PAL } from "./story";

export const INK = "#241726";
export const FONT = "'Arial Black', 'Inter Display', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
const vgrad = (g: G, y0: number, y1: number, cols: string[]) => { const gr = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
/** bold text fitted to maxW (squeezed horizontally, never cropped), an optional ink stroke under the fill */
export const word = (g: G, s: string, x: number, y: number, size: number, fill: string | CanvasGradient, o: { stroke?: number; sc?: string; maxW?: number; w?: number } = {}) => {
  g.save(); g.font = `${o.w ?? 900} ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const tw = g.measureText(s).width, sx = o.maxW && tw > o.maxW ? o.maxW / tw : 1;
  g.translate(x, y); g.scale(sx, 1);
  if (o.stroke) { g.lineWidth = o.stroke / sx; g.strokeStyle = o.sc ?? INK; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
};
export const rivet = (g: G, x: number, y: number, r: number) => {
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.arc(x + r * 0.2, y + r * 0.25, r, 0, TAU); g.fill();
  g.fillStyle = "#f0d890"; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.35, 0, TAU); g.fill();
};
const sheen = (g: G, x: number, y: number, w: number, h: number, a = 0.16) => {
  g.save(); g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.ellipse(x + w * 0.32, y + h * 0.14, w * 0.42, h * 0.16, -0.06, 0, TAU); g.fill(); g.restore();
};
/** a cream enamel plate with a coloured trim band + an ink edge (fills the whole canvas) */
const enamel = (g: G, W: number, H: number, trim: string, face: string, r: number) => {
  g.clearRect(0, 0, W, H);
  rr(g, 3, 3, W - 6, H - 6, r); g.fillStyle = INK; g.fill();
  rr(g, 12, 12, W - 24, H - 24, r * 0.85); g.fillStyle = trim; g.fill();
  const b = Math.round(Math.min(W, H) * 0.075);
  rr(g, b, b, W - 2 * b, H - 2 * b, r * 0.6); g.fillStyle = face; g.fill();
  g.lineWidth = 5; g.strokeStyle = "rgba(36,23,38,0.55)"; g.stroke();
  sheen(g, b, b, W - 2 * b, H - 2 * b);
};

// ================================================================ hazard stripes
export const hazardTex = () => ctex("ncb_hazard", 512, 512, (g) => {
  g.fillStyle = "#ffcc1e"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#241a22";
  for (let k = -5; k < 6; k++) { g.beginPath(); g.moveTo(k * 128, 0); g.lineTo(k * 128 + 64, 0); g.lineTo(k * 128 + 64 + 512, 512); g.lineTo(k * 128 + 512, 512); g.closePath(); g.fill(); }
});

// ================================================================ THE PUNCH CLOCK face (1024: the face disc fills the square)
/** the hour of the red SHIFT MARK (clockHands lands at 1 o'clock when the whistle blows) */
export const SHIFT_MARK_H = 1;
export const clockFaceTex = () => clampT(ctex("ncb_clockface", 1024, 1024, (g) => {
  const c = 512, R = 508;
  g.clearRect(0, 0, 1024, 1024);
  const rg = g.createRadialGradient(c - 120, c - 160, 40, c, c, R);
  rg.addColorStop(0, "#fffbee"); rg.addColorStop(0.75, NC_PAL.clock); rg.addColorStop(1, "#ecd8b0");
  g.fillStyle = rg; g.beginPath(); g.arc(c, c, R, 0, TAU); g.fill();
  // the red shift-mark wedge (a soft red sector at 1 o'clock) under the ticks
  const am = (SHIFT_MARK_H / 12) * TAU - Math.PI / 2;
  g.fillStyle = "rgba(224,52,58,0.85)"; g.beginPath(); g.moveTo(c + Math.cos(am - 0.13) * 300, c + Math.sin(am - 0.13) * 300);
  g.arc(c, c, 470, am - 0.13, am + 0.13); g.lineTo(c + Math.cos(am + 0.13) * 300, c + Math.sin(am + 0.13) * 300); g.arc(c, c, 300, am + 0.13, am - 0.13, true); g.fill();
  g.lineCap = "round";
  for (let k = 0; k < 60; k++) {
    const a = (k / 60) * TAU - Math.PI / 2, big = k % 5 === 0, r0 = big ? 380 : 432, r1 = 468;
    g.strokeStyle = INK; g.lineWidth = big ? 30 : 9;
    g.beginPath(); g.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0); g.lineTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1); g.stroke();
  }
  for (const [h, s] of [[12, "12"], [3, "3"], [6, "6"], [9, "9"]] as [number, string][]) {
    const a = (h / 12) * TAU - Math.PI / 2; word(g, s, c + Math.cos(a) * 300, c + Math.sin(a) * 300 + 6, 120, INK);
  }
  // a tiny friendly nose icon (no words)
  g.fillStyle = "#f2a0aa"; g.strokeStyle = INK; g.lineWidth = 9;
  g.beginPath(); g.moveTo(c, c + 120); g.bezierCurveTo(c + 30, c + 150, c + 70, c + 175, c + 52, c + 200); g.bezierCurveTo(c + 30, c + 222, c - 30, c + 222, c - 52, c + 200);
  g.bezierCurveTo(c - 70, c + 175, c - 30, c + 150, c, c + 120); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(c + s * 20, c + 202, 9, 6, 0, 0, TAU); g.fill(); }
  g.strokeStyle = "rgba(36,23,38,0.6)"; g.lineWidth = 10; g.beginPath(); g.arc(c, c, R - 6, 0, TAU); g.stroke();
}));

// ================================================================ "NOSE / SHIFT" marquee plate (1024 x 532 = 0.96 x 0.5 m)
export const NSPLATE = { w: 0.96, h: 0.5 };
export const noseShiftTex = () => clampT(ctex("ncb_noseshift", 1024, 532, (g) => {
  const W = 1024, H = 532;
  enamel(g, W, H, vgrad(g, 0, H, ["#f4d27a", NC_PAL.brass, "#a8782a"]) as unknown as string, NC_PAL.clock, 60);
  word(g, "NOSE", W / 2, 150, 216, INK, { maxW: W - 150 });
  word(g, "SHIFT", W / 2, 378, 216, "#c8343a", { maxW: W - 120, stroke: 10 });
  for (const [x, y] of [[52, 52], [W - 52, 52], [52, H - 52], [W - 52, H - 52]]) rivet(g, x, y, 15);
}));

// ================================================================ "ON SHIFT" lit box faces (1024 x 592 = SHIFTSIGN_W x SHIFTSIGN_H)
// (QA fix B#15) a small "ON" + the arrow on the top row, a BIG "SHIFT" filling the bottom (the key word reads >= 6 % of the frame)
export const onShiftTex = (dir: "R" | "L") => clampT(ctex(`ncb_onshift2_${dir}`, 1024, 592, (g) => {
  const W = 1024, H = 592;
  g.clearRect(0, 0, W, H);
  rr(g, 3, 3, W - 6, H - 6, 50); g.fillStyle = INK; g.fill();
  rr(g, 14, 14, W - 28, H - 28, 42); g.fillStyle = "#f4f8ee"; g.fill();
  rr(g, 28, 28, W - 56, H - 56, 34); g.fillStyle = vgrad(g, 28, H - 28, ["#7cf08e", NC_PAL.onShift, "#24a848"]); g.fill();
  sheen(g, 28, 28, W - 56, H - 56, 0.2);
  // the arrow (a fat arrow, top row) on the pointing side, "ON" on the other
  const ay = 150, ax = dir === "R" ? W - 270 : 270, s = dir === "R" ? 1 : -1;
  g.beginPath();
  g.moveTo(ax - s * 190, ay - 40); g.lineTo(ax + s * 60, ay - 40); g.lineTo(ax + s * 60, ay - 96); g.lineTo(ax + s * 200, ay);
  g.lineTo(ax + s * 60, ay + 96); g.lineTo(ax + s * 60, ay + 40); g.lineTo(ax - s * 190, ay + 40); g.closePath();
  g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
  word(g, "ON", dir === "R" ? 250 : W - 250, ay + 4, 170, "#ffffff", { stroke: 16, maxW: 400 });
  word(g, "SHIFT", W / 2, 418, 300, "#ffffff", { stroke: 20, maxW: W - 90 });
}));

// ================================================================ "SMELL LAB" neon (2048 x 512 = NEON_W x NEON_H)
const neonPath = (g: G, lw: number) => {
  g.save(); g.font = `900 300px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineCap = "round";
  const tw = g.measureText("SMELL LAB").width, sx = Math.min(1, 1640 / tw);
  g.translate(1024 + 90, 262); g.scale(sx, 1);
  g.lineWidth = lw / sx; g.strokeText("SMELL LAB", 0, 0); g.restore();
  // a little flask tube on the left
  g.save(); g.lineWidth = lw; g.lineJoin = "round"; g.lineCap = "round";
  g.beginPath(); g.moveTo(130, 120); g.lineTo(130, 230); g.lineTo(68, 380); g.lineTo(262, 380); g.lineTo(200, 230); g.lineTo(200, 120); g.stroke();
  g.beginPath(); g.moveTo(110, 120); g.lineTo(220, 120); g.stroke(); g.restore();
};
export const neonTubeTex = () => clampT(ctex("ncb_neontube", 2048, 512, (g) => {
  g.clearRect(0, 0, 2048, 512); g.strokeStyle = "#ffffff"; neonPath(g, 22);
}));
export const neonHaloTex = () => clampT(ctex("ncb_neonhalo", 1024, 256, (g) => {
  g.clearRect(0, 0, 1024, 256); g.save(); g.scale(0.5, 0.5); g.filter = "blur(26px)"; g.strokeStyle = "#ffffff"; neonPath(g, 70); g.restore();
  g.save(); g.scale(0.5, 0.5); g.filter = "blur(8px)"; g.strokeStyle = "#ffffff"; neonPath(g, 36); g.restore();
}));
export const neonBoardTex = () => clampT(ctex("ncb_neonboard", 1024, 256, (g) => {
  rr(g, 2, 2, 1020, 252, 30); g.fillStyle = INK; g.fill();
  rr(g, 10, 10, 1004, 236, 24); g.fillStyle = vgrad(g, 0, 256, ["#6e3d50", "#5a3142", "#4a2837"]); g.fill();
  rr(g, 22, 22, 980, 212, 18); g.strokeStyle = "#c9964a"; g.lineWidth = 6; g.stroke();
  g.strokeStyle = "rgba(255,220,235,0.10)"; g.lineWidth = 3; for (let x = 80; x < 960; x += 64) { g.beginPath(); g.moveTo(x, 40); g.lineTo(x, 216); g.stroke(); }
  for (const [x, y] of [[34, 34], [990, 34], [34, 222], [990, 222]]) rivet(g, x, y, 9);
}));

// ================================================================ the knife switch's wall plate (800 x 1000 px = 0.8 x 1.0 m; 1 px = 1 mm)
/** the plate is centred at (0, LEVER_PLATE_CY) on the wall; the pivot sits at canvas (400, 500 + (LEVER_PLATE_CY - pivotY) * 1000) */
export const LEVER_PLATE = { w: 0.8, h: 1.0 };
export const leverPlateTex = (pivotPx: [number, number], sunA: number, flaskA: number) => clampT(ctex("ncb_leverplate", 800, 1000, (g) => {
  const W = 800, H = 1000;
  g.clearRect(0, 0, W, H);
  rr(g, 2, 2, W - 4, H - 4, 70); g.fillStyle = INK; g.fill();
  g.save(); rr(g, 12, 12, W - 24, H - 24, 62); g.clip();
  g.fillStyle = "#ffcc1e"; g.fillRect(0, 0, W, H); g.fillStyle = "#241a22";
  for (let k = -12; k < 12; k++) { g.beginPath(); g.moveTo(k * 110, 0); g.lineTo(k * 110 + 55, 0); g.lineTo(k * 110 + 55 + H, H); g.lineTo(k * 110 + H, H); g.closePath(); g.fill(); }
  g.restore();
  rr(g, 70, 70, W - 140, H - 140, 40); g.fillStyle = vgrad(g, 70, H - 70, ["#6a7488", "#525a6c", "#444a5a"]); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  sheen(g, 70, 70, W - 140, H - 140, 0.12);
  const [px, py] = pivotPx, ic = (a: number, r: number): [number, number] => [px + Math.sin(a) * r, py - Math.cos(a) * r];
  // the SUN icon (the "day" end)
  const [sx, sy] = ic(sunA, 300);
  g.strokeStyle = "#ffd23a"; g.lineWidth = 16; g.lineCap = "round";
  for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; g.beginPath(); g.moveTo(sx + Math.cos(a) * 62, sy + Math.sin(a) * 62); g.lineTo(sx + Math.cos(a) * 92, sy + Math.sin(a) * 92); g.stroke(); }
  g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(sx, sy, 48, 0, TAU); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  // the FLASK icon (the "lab" end)
  const [fx, fy] = ic(flaskA, 300);
  g.beginPath(); g.moveTo(fx - 22, fy - 82); g.lineTo(fx - 22, fy - 22); g.lineTo(fx - 72, fy + 66); g.quadraticCurveTo(fx - 78, fy + 80, fx - 60, fy + 80);
  g.lineTo(fx + 60, fy + 80); g.quadraticCurveTo(fx + 78, fy + 80, fx + 72, fy + 66); g.lineTo(fx + 22, fy - 22); g.lineTo(fx + 22, fy - 82); g.closePath();
  g.fillStyle = "#e8f6ff"; g.fill();
  g.save(); g.clip(); g.fillStyle = "#5ab8ff"; g.fillRect(fx - 90, fy + 18, 180, 80); g.restore();
  g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
  g.lineWidth = 10; g.beginPath(); g.moveTo(fx - 34, fy - 84); g.lineTo(fx + 34, fy - 84); g.stroke();
  for (const [x, y] of [[100, 100], [W - 100, 100], [100, H - 100], [W - 100, H - 100]]) rivet(g, x, y, 14);
}));

// ================================================================ the roller blind canvas (512 x 1024; the visible part is its BOTTOM)
export const blindTex = () => ctex("ncb_blind", 512, 1024, (g) => {
  g.fillStyle = "#2a3a8a"; g.fillRect(0, 0, 512, 1024);
  for (let y = 0; y < 1024; y += 6) { g.fillStyle = y % 12 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.07)"; g.fillRect(0, y, 512, 3); }
  for (let x = 0; x < 512; x += 8) { g.fillStyle = "rgba(0,0,0,0.04)"; g.fillRect(x, 0, 3, 1024); }
  // side hems + a bottom hem band
  g.fillStyle = "rgba(0,0,0,0.22)"; g.fillRect(0, 0, 16, 1024); g.fillRect(496, 0, 16, 1024);
  g.fillStyle = "#3a4ca8"; g.fillRect(0, 940, 512, 50); g.strokeStyle = "rgba(255,255,255,0.35)"; g.setLineDash([14, 10]); g.lineWidth = 4;
  g.beginPath(); g.moveTo(10, 948); g.lineTo(502, 948); g.moveTo(10, 982); g.lineTo(502, 982); g.stroke(); g.setLineDash([]);
  // the icon: a crescent moon + a little flask (no words)
  const cx = 256, cy = 560;
  g.fillStyle = "#ffe8a0"; g.beginPath(); g.arc(cx - 40, cy - 40, 70, 0, TAU); g.fill();
  g.fillStyle = "#2a3a8a"; g.beginPath(); g.arc(cx - 10, cy - 64, 62, 0, TAU); g.fill();
  g.strokeStyle = "#c8e8ff"; g.lineWidth = 10; g.lineJoin = "round";
  g.beginPath(); g.moveTo(cx + 40, cy - 30); g.lineTo(cx + 40, cy + 10); g.lineTo(cx + 10, cy + 70); g.lineTo(cx + 110, cy + 70); g.lineTo(cx + 80, cy + 10); g.lineTo(cx + 80, cy - 30); g.stroke();
  g.fillStyle = "rgba(122,240,255,0.7)"; g.beginPath(); g.moveTo(cx + 22, cy + 46); g.lineTo(cx + 98, cy + 46); g.lineTo(cx + 108, cy + 66); g.lineTo(cx + 12, cy + 66); g.closePath(); g.fill();
});

// ================================================================ the upright time clocks' plates "OUT" / "IN" (1024 x 560)
export const punchPlateTex = (w: "OUT" | "IN") => clampT(ctex(`ncb_punch_${w}`, 1024, 560, (g) => {
  const W = 1024, H = 560;
  enamel(g, W, H, w === "OUT" ? "#e0404a" : "#2fb85a", "#fff8e8", 70);
  word(g, w, W / 2, H / 2 + 14, 420, w === "OUT" ? "#d8343c" : "#1f9a48", { stroke: 16, maxW: W - 150 });
  for (const [x, y] of [[54, 54], [W - 54, 54], [54, H - 54], [W - 54, H - 54]]) rivet(g, x, y, 15);
}));
/** the time clock's round dial (no words: ticks + hands baked in at ~6 / ~10) */
export const punchDialTex = (night: boolean) => clampT(ctex(`ncb_punchdial_${night ? 1 : 0}`, 256, 256, (g) => {
  g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 126, 0, TAU); g.fill();
  g.fillStyle = "#fff4dc"; g.beginPath(); g.arc(128, 128, 112, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineCap = "round";
  for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; g.lineWidth = k % 3 ? 5 : 11; g.beginPath(); g.moveTo(128 + Math.cos(a) * 84, 128 + Math.sin(a) * 84); g.lineTo(128 + Math.cos(a) * 104, 128 + Math.sin(a) * 104); g.stroke(); }
  const hr = night ? 11.2 : 6, mn = night ? 0.6 : 0.1;
  for (const [a, L, w] of [[(hr / 12) * TAU, 50, 13], [mn * TAU, 78, 8]] as [number, number, number][]) { g.lineWidth = w; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(a) * L, 128 - Math.cos(a) * L); g.stroke(); }
  g.fillStyle = "#e0343a"; g.beginPath(); g.arc(128, 128, 12, 0, TAU); g.fill();
}));
/** a time card (no words: a coloured top stripe + ruled rows + a few stamped marks) */
export const timeCardTex = (k: number) => clampT(ctex(`ncb_timecard_${k}`, 128, 256, (g) => {
  g.fillStyle = NC_PAL.card; g.fillRect(0, 0, 128, 256);
  g.fillStyle = [NC_PAL.leftCrew, NC_PAL.rightCrew, "#b88aff", "#ffcc1e"][k % 4]; g.fillRect(0, 0, 128, 40);
  g.strokeStyle = "rgba(36,23,38,0.35)"; g.lineWidth = 3;
  for (let y = 60; y < 250; y += 22) { g.beginPath(); g.moveTo(10, y); g.lineTo(118, y); g.stroke(); }
  g.fillStyle = "rgba(200,40,50,0.7)"; for (let r = 0; r < 3 + (k % 3); r++) g.fillRect(70, 64 + r * 22, 38, 12);
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 122, 250);
}));

// ================================================================ the gate boards "LEFT" / "RIGHT" (1280 x 512 = 1.25 x 0.5 m)
export const GATEBOARD = { w: 1.25, h: 0.5 };
export const gateBoardTex = (side: "L" | "R") => clampT(ctex(`ncb_gate_${side}`, 1280, 512, (g) => {
  const W = 1280, H = 512, trim = side === "L" ? NC_PAL.leftCrew : NC_PAL.rightCrew, dk = side === "L" ? NC_PAL.leftCrewDk : NC_PAL.rightCrewDk;
  enamel(g, W, H, trim, "#fff6e4", 70);
  word(g, side === "L" ? "LEFT" : "RIGHT", W / 2, H / 2 + 14, 330, dk, { maxW: W - 170, stroke: 10, sc: INK });
  for (const [x, y] of [[56, 56], [W - 56, 56], [56, H - 56], [W - 56, H - 56]]) rivet(g, x, y, 16);
}));

// ================================================================ the BREAK sign (1024 x 456 = 0.9 x 0.4 m)
export const BREAKBOARD = { w: 1.2, h: 0.533 };
export const breakTex = (on: boolean) => clampT(ctex(`ncb_break_${on ? 1 : 0}`, 1024, 456, (g) => {
  const W = 1024, H = 456;
  if (on) {
    enamel(g, W, H, "#ffffff", NC_PAL.offShift, 56);
    word(g, "BREAK", 430, H / 2 + 14, 320, "#ffffff", { stroke: 18, maxW: 700 });   // (QA fix B#15) bigger
    // a little steaming tea cup
    const cx = W - 150, cy = H / 2 + 30;
    g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 9;
    g.beginPath(); g.moveTo(cx - 60, cy - 40); g.lineTo(cx + 50, cy - 40); g.quadraticCurveTo(cx + 50, cy + 50, cx - 5, cy + 50); g.quadraticCurveTo(cx - 60, cy + 50, cx - 60, cy - 40); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.arc(cx + 58, cy - 6, 20, -1.4, 1.4); g.stroke();
    g.strokeStyle = "#ffffff"; g.lineWidth = 8; g.lineCap = "round";
    for (const dx of [-30, 0, 28]) { g.beginPath(); g.moveTo(cx + dx - 8, cy - 58); g.bezierCurveTo(cx + dx + 10, cy - 78, cx + dx - 16, cy - 96, cx + dx + 2, cy - 118); g.stroke(); }
  } else {
    enamel(g, W, H, "#a8b0c0", "#fff6e4", 56);
    // a small crossed hammer + wrench icon (the "working" side: no words)
    g.save(); g.translate(W / 2, H / 2 + 6); g.lineCap = "round"; g.strokeStyle = "#8a92a4"; g.lineWidth = 30;
    for (const s of [-1, 1]) { g.save(); g.rotate(s * 0.7); g.beginPath(); g.moveTo(0, -100); g.lineTo(0, 100); g.stroke(); g.restore(); }
    g.fillStyle = "#8a92a4"; g.save(); g.rotate(-0.7); g.fillRect(-60, -130, 120, 46); g.restore();
    g.save(); g.rotate(0.7); g.beginPath(); g.arc(0, -110, 44, 0, TAU); g.fill(); g.fillStyle = "#fff6e4"; g.fillRect(-14, -160, 28, 50); g.restore();
    g.restore();
  }
}));

// ================================================================ fabrics
export const hammockTex = (side: "L" | "R") => ctex(`ncb_hammock_${side}`, 256, 256, (g) => {
  const a = side === "L" ? NC_PAL.leftCrew : NC_PAL.rightCrew;
  for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? "#fff2dc" : a; g.fillRect(0, k * 32, 256, 32); }
  g.fillStyle = "rgba(0,0,0,0.05)"; for (let x = 0; x < 256; x += 6) g.fillRect(x, 0, 2, 256);
  g.fillStyle = "rgba(36,23,38,0.25)"; for (let k = 0; k < 8; k++) g.fillRect(0, k * 32, 256, 2);
});
export const duvetTex = () => ctex("ncb_duvet", 1024, 512, (g, r) => {
  const cols = ["#ffb8c8", "#ffd27a", "#8ad0ff", "#b8e08a", "#c8a8ff", "#ff9a7a", "#fff2dc"], n = 8, m = 4, w = 1024 / n, h = 512 / m;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    g.fillStyle = cols[(i * 3 + j * 5) % cols.length]; g.fillRect(i * w, j * h, w, h);
    const k = (i + j) % 3;
    g.fillStyle = "rgba(255,255,255,0.5)";
    if (k === 0) for (let d = 0; d < 6; d++) { g.beginPath(); g.arc(i * w + 18 + (d % 3) * 40, j * h + 26 + Math.floor(d / 3) * 60, 7, 0, TAU); g.fill(); }
    if (k === 1) for (let d = 0; d < 4; d++) g.fillRect(i * w + 8, j * h + 12 + d * 30, w - 16, 9);
    if (k === 2) { g.save(); g.translate(i * w + w / 2, j * h + h / 2); g.rotate(0.3); g.fillStyle = "rgba(255,255,255,0.6)"; for (let a = 0; a < 5; a++) { g.rotate(TAU / 5); g.fillRect(-6, 0, 12, 38); } g.restore(); }
    g.strokeStyle = "rgba(36,23,38,0.45)"; g.setLineDash([10, 8]); g.lineWidth = 4; g.strokeRect(i * w + 6, j * h + 6, w - 12, h - 12); g.setLineDash([]);
  }
  void r;
});
export const pillowTex = () => ctex("ncb_pillow", 256, 256, (g) => {
  g.fillStyle = "#f4f0ff"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#c8d0ff"; for (let k = 0; k < 20; k++) { const x = (k * 53) % 256, y = (k * 97) % 256; g.beginPath(); const s = 10; for (let a = 0; a < 10; a++) { const rr2 = a % 2 ? s * 0.45 : s; g.lineTo(x + Math.cos((a / 10) * TAU - Math.PI / 2) * rr2, y + Math.sin((a / 10) * TAU - Math.PI / 2) * rr2); } g.closePath(); g.fill(); }
});
