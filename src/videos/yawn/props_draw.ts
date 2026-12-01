// OWNER: agent b (interior). Painted Canvas2D drawings for the "Catch This Yawn" props (generic, no real logos):
//   the BRAIN TEMP gauge (drawThermoFace: the full dial; drawThermoCore: the crisp centre disc (the portal 1 out picture:
//     fx's forehead x-ray should reuse these two so the round-into-round match is exact), the EYES screen (BEAN's golden view
//     of the bus from his seat; "squint": eyelids + lashes + a watery blur), the TEMP chart monitor, plates, the lever's
//     hazard base plate "EMERGENCY YAWN", the HQ desk lamp labels, the dog bed's bone-print fleece.
// Screens are drawn on a 1024 x 576 design grid (scaled to the canvas).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { txt, rr, rnd, INK } from "./props_tex";

type G = CanvasRenderingContext2D;
export const DW = 1024, DH = 576;
const FONT = "'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif";
const MONO = "'JetBrains Mono', 'Courier New', 'DejaVu Sans Mono', monospace";
const lin = (g: G, x0: number, y0: number, x1: number, y1: number, cols: string[]) => { const gr = g.createLinearGradient(x0, y0, x1, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
const rad = (g: G, x: number, y: number, r0: number, r1: number, cols: string[]) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
export const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, w = 0, col = INK, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (w) { g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
};
export const fillRR = (g: G, x0: number, y0: number, x1: number, y1: number, r: number, fill: string | CanvasGradient, w = 0, col = INK) => { rr(g, x0, y0, x1, y1, r); g.fillStyle = fill; g.fill(); if (w) { g.lineWidth = w; g.strokeStyle = col; g.lineJoin = "round"; g.stroke(); } };
const fit = (g: G, w: number, h: number) => { g.setTransform(w / DW, 0, 0, h / DH, 0, 0); };
const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };

// ============================================================ the BRAIN TEMP gauge
/** needle angle convention (props thermoAng): radians from straight up, + = clockwise toward HOT (right) */
export const THERMO_ARC = { cool: [-1.32, -0.42], ok: [-0.42, 0.42], hot: [0.42, 1.32] } as const;
/** a snowflake / a flame icon */
const flake = (g: G, x: number, y: number, r: number, col: string, w: number) => {
  g.save(); g.translate(x, y); g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round";
  for (let k = 0; k < 6; k++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r); g.moveTo(0, -r * 0.55); g.lineTo(r * 0.28, -r * 0.8); g.moveTo(0, -r * 0.55); g.lineTo(-r * 0.28, -r * 0.8); g.stroke(); }
  g.restore();
};
const flame = (g: G, x: number, y: number, s: number) => {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(0, 50); g.bezierCurveTo(-40, 48, -46, 6, -18, -20); g.bezierCurveTo(-14, -2, -4, 2, -2, -8); g.bezierCurveTo(-8, -30, 4, -48, 14, -56); g.bezierCurveTo(10, -30, 44, -14, 40, 16); g.bezierCurveTo(38, 38, 22, 50, 0, 50); g.closePath();
  g.fillStyle = "#ff6a2a"; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(0, 44); g.bezierCurveTo(-18, 42, -22, 20, -6, 4); g.bezierCurveTo(-2, 16, 10, 14, 10, 4); g.bezierCurveTo(22, 18, 18, 42, 0, 44); g.fillStyle = "#ffd23a"; g.fill();
  g.restore();
};
/** the full dial face (square S, the face circle fills it): cream face, COOL (blue) | OK (green) | HOT (red) arcs + ticks */
export const drawThermoFace = (g: G, S: number) => {
  const C = S / 2, k = S / 1024;
  g.save(); g.scale(k, k);
  const c = 512;
  ell(g, c, c, 508, 508, "#2a1c22"); ell(g, c, c, 492, 492, lin(g, 0, 0, 0, 1024, ["#fffaf0", "#f1e2c2"]));
  const arc = (a0: number, a1: number, col: string, r = 372, w = 92) => { g.beginPath(); g.arc(c, c, r, -Math.PI / 2 + a0, -Math.PI / 2 + a1); g.lineWidth = w; g.strokeStyle = col; g.lineCap = "butt"; g.stroke(); };
  arc(-1.36, 1.36, INK, 372, 116);
  arc(THERMO_ARC.cool[0], THERMO_ARC.cool[1], "#3a9cff"); arc(THERMO_ARC.ok[0], THERMO_ARC.ok[1], "#5ad27a"); arc(THERMO_ARC.hot[0], THERMO_ARC.hot[1], "#ff3a2a");
  // inner bright stripe on each band (cartoon gloss)
  arc(THERMO_ARC.cool[0] + 0.02, THERMO_ARC.cool[1] - 0.02, "rgba(255,255,255,0.35)", 400, 14); arc(THERMO_ARC.ok[0] + 0.02, THERMO_ARC.ok[1] - 0.02, "rgba(255,255,255,0.35)", 400, 14); arc(THERMO_ARC.hot[0] + 0.02, THERMO_ARC.hot[1] - 0.02, "rgba(255,255,255,0.35)", 400, 14);
  g.strokeStyle = INK;
  for (let i = -16; i <= 16; i++) { const a = (i / 16) * 1.32 - Math.PI / 2, big = i % 4 === 0, r0 = 438, r1 = big ? 486 : 462; g.lineWidth = big ? 12 : 6; g.beginPath(); g.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0); g.lineTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1); g.stroke(); }
  const lab = (a: number, s: string, col: string) => { const r = 268, x = c + Math.sin(a) * r, y = c - Math.cos(a) * r; txt(g, s, x, y, 66, col, FONT, 12, "#fffaf0", 260); };
  lab(-0.92, "COOL", "#1a6ad8"); lab(0, "OK", "#1a8a3a"); lab(0.92, "HOT", "#d81a10");
  flake(g, c + Math.sin(-1.2) * 300 - 10, c - Math.cos(-1.2) * 300 + 70, 34, "#3a9cff", 10);
  flame(g, c + Math.sin(1.2) * 300 + 6, c - Math.cos(1.2) * 300 + 66, 0.8);
  txt(g, "BRAIN TEMP", c, 812, 70, "#3a2412", FONT, 0, INK, 520);
  txt(g, "°BEAN", c, 880, 38, "#8a6a3a", FONT, 0, INK, 300);
  g.lineWidth = 18; g.strokeStyle = INK; g.beginPath(); g.arc(c, c, 494, 0, 7); g.stroke();
  g.restore(); void C;
};
/** the crisp CENTRE disc (square S covers the disc of radius THERMO_CORE x the dial radius): the little brain mascot above
 *  the hub (hot: red, sweating, "HOT!" warning lamp; cool: blue, a happy smile, a scarf) */
export const THERMO_CORE = 0.46;
export const drawThermoCore = (g: G, S: number, hot: boolean) => {
  const k = S / 1024; g.save(); g.scale(k, k);
  const c = 512;
  g.beginPath(); g.arc(c, c, 512, 0, 7); g.clip();
  g.fillStyle = lin(g, 0, 0, 0, 1024, ["#fff8ea", "#f6e9cc"]); g.fillRect(0, 0, 1024, 1024);
  // fine guide rings
  g.strokeStyle = "rgba(120,90,50,0.22)"; g.lineWidth = 6; for (const r of [470, 430]) { g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); }
  // the brain mascot (above the hub, clear of the needle cap)
  g.save(); g.translate(c, 236); g.scale(0.86, 0.86); g.translate(-c, -236);
  const bx = c, by = 236, body = hot ? "#ff7a8a" : "#9ad8ff", dark = hot ? "#c8304a" : "#3a8ad8";
  if (hot) { g.fillStyle = rad(g, bx, by, 40, 250, ["rgba(255,90,40,0.55)", "rgba(255,90,40,0)"]); g.beginPath(); g.arc(bx, by, 250, 0, 7); g.fill(); }
  const lobes: [number, number, number][] = [[-120, 10, 84], [-60, -52, 88], [24, -66, 92], [104, -30, 86], [132, 40, 74], [-130, 74, 66], [0, 30, 120], [70, 78, 80], [-60, 86, 76]];
  g.lineJoin = "round";
  for (const [x, y, r] of lobes) ell(g, bx + x, by + y, r, r * 0.86, INK);
  for (const [x, y, r] of lobes) ell(g, bx + x, by + y, r - 14, r * 0.86 - 14, body);
  g.strokeStyle = dark; g.lineWidth = 10; g.lineCap = "round";
  for (const [x0, y0, x1, y1, cx, cy] of [[-150, 0, -70, -20, -110, 40], [-60, -90, 20, -80, -20, -40], [40, -40, 130, -10, 90, 30], [-120, 90, -40, 70, -80, 120], [40, 70, 120, 90, 80, 40]]) { g.beginPath(); g.moveTo(bx + x0, by + y0); g.quadraticCurveTo(bx + cx, by + cy, bx + x1, by + y1); g.stroke(); }
  // face
  if (hot) {
    for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(bx + sx * 52, by + 34, 26, 18, 0, Math.PI, 0); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); ell(g, bx + sx * 52, by + 28, 10, 10, INK); }
    g.lineWidth = 10; g.strokeStyle = INK; g.beginPath(); g.moveTo(bx - 40, by + 98); for (let i = 0; i <= 8; i++) g.lineTo(bx - 40 + i * 10, by + 98 + (i % 2 ? -10 : 8)); g.stroke();
    // sweat drops
    for (const [x, y, s] of [[-178, -40, 1], [170, -70, 0.85], [188, 40, 0.7], [-196, 70, 0.75]] as [number, number, number][]) {
      g.save(); g.translate(bx + x, by + y); g.scale(s, s); g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(26, -6, 26, 26, 0, 28); g.bezierCurveTo(-26, 26, -26, -6, 0, -40); g.fillStyle = "#8ae0ff"; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); ell(g, -6, 6, 7, 10, "#ffffff"); g.restore();
    }
  } else {
    for (const sx of [-1, 1]) { g.beginPath(); g.arc(bx + sx * 52, by + 40, 22, Math.PI, 0); g.lineWidth = 11; g.strokeStyle = INK; g.stroke(); }
    g.beginPath(); g.arc(bx, by + 78, 46, 0.15 * Math.PI, 0.85 * Math.PI); g.lineWidth = 11; g.stroke();
    ell(g, bx - 100, by + 76, 26, 16, "rgba(255,120,160,0.7)"); ell(g, bx + 100, by + 76, 26, 16, "rgba(255,120,160,0.7)");
    // a little scarf
    g.fillStyle = "#ffd23a"; g.beginPath(); g.roundRect(bx - 150, by + 140, 300, 44, 20); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.fillStyle = "#ff5a4a"; for (let i = 0; i < 6; i++) g.fillRect(bx - 130 + i * 50, by + 146, 22, 32);
  }
  g.restore();
  // the status lamp + word under the hub
  const sy = 760;
  fillRR(g, c - 190, sy - 62, c + 190, sy + 62, 40, hot ? "#d81a10" : "#1a7ad8", 12);
  txt(g, hot ? "HOT!" : "COOL", c, sy + 4, 92, "#ffffff", FONT, 0, INK, 330);
  g.restore();
};
/** (qa) THE gauge needle + its brass hub cap (S x S canvas, centred, pointing UP; rotate the canvas / plane by the angle): ONE
 *  drawing shared by the HQ gauge (a flat plane over the face) and fx's forehead x-ray, so the portal 1 dissolve lands exactly */
export const drawThermoNeedle = (g: G, S: number) => {
  const k = S / 1024, C = 512 * k, R = 512 * k, w = 0.055 * R;
  g.save(); g.translate(C, C);
  g.fillStyle = "#e8241a"; g.strokeStyle = INK; g.lineWidth = 6 * k; g.lineJoin = "round";
  g.beginPath(); g.moveTo(0, -0.99 * R); g.lineTo(w, -0.06 * R); g.lineTo(0.032 * R, 0.3 * R); g.lineTo(-0.032 * R, 0.3 * R); g.lineTo(-w, -0.06 * R); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#2a2630"; g.beginPath(); g.arc(0, 0.3 * R, 0.071 * R, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#f2d27a"; g.lineWidth = 5 * k; g.beginPath(); g.arc(0, 0, 0.071 * R, 0, Math.PI * 2); g.fill(); g.stroke();
  g.restore();
};
export const thermoNeedleTex = () => clampT(ctex("yw_thermo_needle", 1024, 1024, (g) => drawThermoNeedle(g, 1024)));
export const thermoFaceTex = () => clampT(ctex("yw_thermo_face", 2048, 2048, (g) => drawThermoFace(g, 2048)));
export const thermoCoreTex = (hot: boolean) => clampT(ctex(`yw_thermo_core_${hot ? "h" : "c"}`, 2048, 2048, (g) => drawThermoCore(g, 2048, hot)));
/** frost creeping over the gauge glass (white ice flowers from the rim, transparent centre) */
export const frostRingTex = () => clampT(ctex("yw_frost_ring", 1024, 1024, (g) => {
  // an ALPHA mask (opaque canvas: black = clear, white = frost): no dark fringes on the transparent edges
  const c = 512;
  g.fillStyle = "#000"; g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = rad(g, c, c, 340, 512, ["rgba(255,255,255,0)", "rgba(255,255,255,0.7)"]); g.beginPath(); g.arc(c, c, 512, 0, 7); g.fill();
  g.strokeStyle = "#fff"; g.lineCap = "round";
  for (let i = 0; i < 40; i++) {
    const a = rnd(3, i) * Math.PI * 2, r0 = 505, L = 50 + rnd(5, i) * 90; g.lineWidth = 6 + rnd(7, i) * 5;
    const x0 = c + Math.cos(a) * r0, y0 = c + Math.sin(a) * r0, x1 = c + Math.cos(a) * (r0 - L), y1 = c + Math.sin(a) * (r0 - L);
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    for (const s of [-1, 1]) { const m = 0.45, xm = x0 + (x1 - x0) * m, ym = y0 + (y1 - y0) * m, b = a + Math.PI + s * 0.7; g.beginPath(); g.moveTo(xm, ym); g.lineTo(xm + Math.cos(b) * L * 0.35, ym + Math.sin(b) * L * 0.35); g.stroke(); }
  }
}));

// ============================================================ the EYES screen: BEAN's view of the bus (from his window seat, golden)
const busView = (g: G) => {
  // the windscreen: a golden road + low sun, the dashboard; the aisle; seats; yellow poles; the route display
  g.fillStyle = lin(g, 0, 0, 0, DH, ["#ffd79a", "#f4a85a", "#e98a4a"]); g.fillRect(0, 0, DW, DH);
  // the far windscreen (golden street)
  fillRR(g, 220, 60, 800, 250, 26, lin(g, 0, 60, 0, 250, ["#ffe6a8", "#ffc066", "#ff9a4a"]), 8);
  ell(g, 640, 190, 58, 58, "#fff6d0"); g.fillStyle = "rgba(255,246,208,0.35)"; g.beginPath(); g.arc(640, 190, 100, 0, 7); g.fill();
  g.fillStyle = "#c8784a"; for (let i = 0; i < 5; i++) fillRR(g, 240 + i * 112, 170 - (i % 2) * 30, 320 + i * 112, 250, 6, i % 2 ? "#b86a4a" : "#d88a5a", 5);
  g.fillStyle = "#6a5a6a"; g.beginPath(); g.moveTo(420, 250); g.lineTo(600, 250); g.lineTo(700, 252); g.lineTo(320, 252); g.closePath(); g.fill();
  // the route display above the windscreen
  fillRR(g, 340, 18, 680, 58, 8, "#1a1420", 5); txt(g, "42 SLEEPY HOLLOW", 510, 39, 26, "#ffb02a", MONO, 0, INK, 320, 900);
  // the driver's cab partition + cap silhouette
  fillRR(g, 560, 230, 820, 420, 18, "#3a5a8a", 8); ell(g, 690, 236, 54, 46, "#2a3a6a", 7); fillRR(g, 630, 206, 750, 232, 10, "#1a2a4a", 6);
  // the aisle floor + a yellow edge strip
  g.fillStyle = "#7a6a7a"; g.beginPath(); g.moveTo(380, 576); g.lineTo(470, 300); g.lineTo(560, 300); g.lineTo(700, 576); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = "#ffd23a"; g.stroke();
  // seat backs in front (rows), moquette blue with dots
  for (const [x0, y0, x1, y1] of [[40, 320, 330, 576], [740, 380, 1000, 576], [180, 280, 360, 360], [660, 300, 800, 380]] as [number, number, number, number][]) {
    fillRR(g, x0, y0, x1, y1, 30, "#2f6ac8", 8);
    g.fillStyle = "rgba(255,210,80,0.6)"; for (let i = 0; i < 14; i++) ell(g, x0 + 20 + rnd(1, i + x0) * (x1 - x0 - 40), y0 + 20 + rnd(2, i + y0) * (y1 - y0 - 40), 6, 6, "rgba(255,210,80,0.6)");
  }
  // yellow grab poles
  for (const x of [372, 650]) { g.fillStyle = "#ffd23a"; g.fillRect(x - 9, 0, 18, 576); g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(x - 9, -4, 18, 584); }
  // golden light shafts from the left
  g.fillStyle = "rgba(255,230,150,0.22)"; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 40 + i * 120); g.lineTo(0, 90 + i * 120); g.lineTo(1024, 260 + i * 120); g.lineTo(1024, 180 + i * 120); g.closePath(); g.fill(); }
};
const hud = (g: G, status: string, col: string) => {
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 6; g.lineCap = "round";
  for (const [x, y, sx, sy] of [[22, 22, 1, 1], [DW - 22, 22, -1, 1], [22, DH - 22, 1, -1], [DW - 22, DH - 22, -1, -1]] as [number, number, number, number][]) { g.beginPath(); g.moveTo(x, y + sy * 46); g.lineTo(x, y); g.lineTo(x + sx * 46, y); g.stroke(); }
  fillRR(g, 40, 476, 190, 524, 12, "#e8302a", 5); ell(g, 70, 500, 10, 10, "#ffffff"); txt(g, "LIVE", 128, 502, 32, "#ffffff", FONT, 0);
  fillRR(g, DW - 360, 476, DW - 40, 524, 12, "rgba(10,14,30,0.8)", 5); ell(g, DW - 334, 500, 9, 9, col); txt(g, status, DW - 190, 502, 28, "#ffffff", FONT, 0, INK, 270);
  const vg = rad(g, DW / 2, DH / 2, DH * 0.45, DW * 0.62, ["rgba(0,0,0,0)", "rgba(40,10,30,0.35)"]); g.fillStyle = vg; g.fillRect(0, 0, DW, DH);
};
/** mode "bus": the clear view; "squint": the yawn squeezes the eyes: heavy lids + lashes from top and bottom, a watery blur, tears */
export const drawEyes = (g: G, w: number, h: number, mode: "bus" | "squint" | "blur") => {
  fit(g, w, h);
  if (mode === "bus") busView(g);
  else {
    g.save(); g.filter = mode === "squint" ? "blur(7px)" : "blur(3px)"; busView(g); g.restore(); g.filter = "none";
    g.fillStyle = "rgba(150,210,255,0.18)"; g.fillRect(0, 0, DW, DH);
    // wobbly tear blobs
    for (let i = 0; i < 7; i++) ell(g, 120 + rnd(4, i) * 800, 140 + rnd(6, i) * 300, 26 + rnd(8, i) * 40, 34 + rnd(9, i) * 46, "rgba(200,240,255,0.35)", 4, "rgba(255,255,255,0.6)");
  }
  if (mode === "squint") {
    // the lids: skin-coloured, curved, almost meeting; chunky lashes on their edges
    const lid = (top: boolean) => {
      const e = top ? 196 : 380, s = top ? -1 : 1;
      g.beginPath(); g.moveTo(-10, top ? -10 : DH + 10); g.lineTo(-10, e + s * 30); g.quadraticCurveTo(DW / 2, e - s * 60, DW + 10, e + s * 30); g.lineTo(DW + 10, top ? -10 : DH + 10); g.closePath();
      g.fillStyle = lin(g, 0, top ? 0 : DH, 0, e, ["#d89a6a", "#f6c79a"]); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
      g.lineCap = "round"; g.lineWidth = 11;
      for (let i = 1; i < 12; i++) { const x = (i / 12) * DW, u = x / DW, y = (1 - u) * (1 - u) * (e + s * 30) + 2 * u * (1 - u) * (e - s * 60) + u * u * (e + s * 30); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - s * 30, x + 26 * (u - 0.5), y - s * 52); g.stroke(); }
    };
    lid(true); lid(false);
    ell(g, 860, 360, 18, 26, "#bfeaff", 6); ell(g, 160, 350, 14, 20, "#bfeaff", 6);
  }
  hud(g, mode === "squint" ? "SQUINTING..." : mode === "blur" ? "WATERY" : "VIEW: BUS", mode === "squint" ? "#ffd23a" : "#5aff9a");
};

// ============================================================ the TEMP CHART monitor
/** u 0..1 how far the line has been drawn (the shot's timeline), vals = sampled temps (+1 hot .. -1 cool), cool 0..1 */
export const drawChart = (g: G, w: number, h: number, vals: number[], u: number, blink: number) => {
  g.setTransform(w / 512, 0, 0, h / 362, 0, 0);
  g.fillStyle = lin(g, 0, 0, 0, 362, ["#0e2a3a", "#08202e"]); g.fillRect(0, 0, 512, 362);
  const x0 = 54, x1 = 492, y0 = 70, y1 = 320, Y = (v: number) => y0 + (1 - (v + 1.2) / 2.4) * (y1 - y0);
  // zones
  g.fillStyle = "rgba(255,60,40,0.28)"; g.fillRect(x0, y0, x1 - x0, Y(0.42) - y0);
  g.fillStyle = "rgba(60,150,255,0.22)"; g.fillRect(x0, Y(-0.42), x1 - x0, y1 - Y(-0.42));
  g.strokeStyle = "rgba(160,240,255,0.14)"; g.lineWidth = 2; for (let x = x0; x <= x1; x += 44) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); } for (let y = y0; y <= y1; y += 50) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
  txt(g, "HOT", 30, Y(0.85), 20, "#ff8a7a", FONT, 0, INK, 50); txt(g, "OK", 30, Y(0), 20, "#9affb0", FONT, 0, INK, 50); txt(g, "COOL", 30, Y(-0.85), 18, "#8ac8ff", FONT, 0, INK, 52);
  // the line
  const n = vals.length, m = Math.max(2, Math.round(u * (n - 1)) + 1);
  g.lineJoin = "round"; g.lineCap = "round";
  const path = () => { g.beginPath(); for (let i = 0; i < m; i++) { const x = x0 + (i / (n - 1)) * (x1 - x0), y = Y(vals[i]); if (i) g.lineTo(x, y); else g.moveTo(x, y); } };
  path(); g.lineWidth = 16; g.strokeStyle = "rgba(255,255,255,0.12)"; g.stroke();
  path(); g.lineWidth = 8; g.strokeStyle = vals[m - 1] > 0.42 ? "#ff5a3a" : vals[m - 1] < -0.42 ? "#5ac8ff" : "#ffd23a"; g.stroke();
  const ex = x0 + ((m - 1) / (n - 1)) * (x1 - x0), ey = Y(vals[m - 1]); ell(g, ex, ey, 11, 11, "#ffffff", 4, INK);
  const hot = vals[m - 1] > 0.42;
  txt(g, "BRAIN TEMP LOG", 160, 34, 26, "#9ff0ff", FONT, 0, INK, 280);
  fillRR(g, 330, 14, 498, 54, 10, hot ? (blink ? "#d81a10" : "#7a1a10") : "#1a6ad8", 4); txt(g, hot ? "OVERHEAT!" : "COOLED ✓", 414, 35, 22, "#ffffff", FONT, 0, INK, 150);
  g.fillStyle = "rgba(255,255,255,0.05)"; for (let y = 0; y < 362; y += 6) g.fillRect(0, y, 512, 2);
};

// ============================================================ plates + small textures
export const plateTex = (key: string, text: string, bg = "#e8c56a", fg = "#3a2412", w = 512, h = 128) => clampT(ctex(`yw_plq_${key}`, w, h, (g) => {
  fillRR(g, 6, 6, w - 6, h - 6, h / 4, bg, 8); fillRR(g, 16, 16, w - 16, h - 16, h / 5, "rgba(255,255,255,0.0)", 4, "rgba(60,36,18,0.6)");
  txt(g, text, w / 2, h / 2 + 3, Math.min(h * 0.5, (w * 1.5) / Math.max(5, text.length)), fg, FONT, 0, INK, w - 44);
}));
/** the lever's base plate (top view, square-ish): hazard stripes round a black centre with "EMERGENCY YAWN" */
export const leverPlateTex = () => clampT(ctex("yw_lever_plate", 1024, 768, (g) => {
  fillRR(g, 8, 8, 1016, 760, 70, "#ffd23a", 14);
  g.save(); rr(g, 20, 20, 1004, 748, 60); g.clip(); g.fillStyle = INK;
  for (let x = -800; x < 1100; x += 120) { g.beginPath(); g.moveTo(x, 768); g.lineTo(x + 60, 768); g.lineTo(x + 60 + 768, 0); g.lineTo(x + 768, 0); g.closePath(); g.fill(); }
  g.restore();
  fillRR(g, 130, 110, 894, 658, 46, "#2a2430", 12);
  fillRR(g, 170, 150, 854, 290, 26, "#e8302a", 8); txt(g, "EMERGENCY", 512, 222, 92, "#ffffff", FONT, 0, INK, 640);
  txt(g, "YAWN", 512, 420, 170, "#ffd23a", FONT, 14, INK, 640);
  txt(g, "PULL  ↓", 512, 580, 64, "#ffffff", FONT, 0, INK, 400);
}));
/** the dog bed's fleece cushion: soft blue with cream bone prints (repeat) */
export const bonePrintTex = () => ctex("yw_boneprint", 512, 512, (g) => {
  g.fillStyle = "#5a8ad8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${0.03 + 0.04 * rnd(11, i)})`; g.fillRect(rnd(12, i) * 512, rnd(13, i) * 512, 3, 3); }
  const bone = (x: number, y: number, a: number, s: number) => {
    g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = "#fff4dc"; g.strokeStyle = "rgba(36,23,38,0.55)"; g.lineWidth = 5;
    g.beginPath(); g.roundRect(-34, -10, 68, 20, 8); g.fill(); g.stroke();
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { g.beginPath(); g.arc(sx * 36, sy * 11, 13, 0, 7); g.fill(); g.stroke(); }
    g.beginPath(); g.roundRect(-34, -9, 68, 18, 8); g.fill();
    g.restore();
  };
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) bone(64 + i * 128 + (j % 2) * 64, 64 + j * 128, (i + j) % 2 ? 0.6 : -0.5, 0.9);
});
/** a soft fleece (repeat): the dog bed's rim */
export const fleeceTex = (key: string, base: string) => ctex(`yw_fleece_${key}`, 256, 256, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) { const l = rnd(21, i), c = l > 0.5 ? `rgba(255,255,255,${0.05 + 0.06 * l})` : `rgba(40,20,30,${0.04 + 0.05 * l})`; ell(g, rnd(22, i) * 256, rnd(23, i) * 256, 2 + rnd(24, i) * 3, 1.5 + rnd(25, i) * 2, c); }
});
