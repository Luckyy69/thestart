// OWNER: agent b (interior). Canvas2D art for the PROPS (props_bath / props_hall / props_studio / props_wall): the shampoo-bottle
// labels (a bubble icon only), the STEAMY MIRROR (a smiley drawn in the steam + drips), the fluffy bath mat; the studio's ECHO
// MODULE face (fx_port drawKnob + a big cream "ECHO" plate: the word ~0.09 m tall), the two VU METERS (warm backlit faces,
// needles on story vuAt), the desk's channel strips / fader lane / LED ladders, the "REC" lamp, the quilted booth door, THE
// BOOTH FOG (milky steam, droplets, drips; wiped clear along story wipeHand, a soft rim, drips running from the patch) and the
// SPEAKER WALL's gadget faces (off + glowing on). Generic: no logos, no brand names, no words except "ECHO" + "REC".
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { INK, rr } from "./props_tex";
import { drawKnob, KNOB_A0, KNOB_SPAN } from "./fx_port";
import { STUDIO_PAL, NOTE_PAL, BOOTHWIN_L, BOOTHWIN_W, BOOTHWIN_H, WIPE_BRUSH, WIPE_C, SINGER_L, wipeHand, clamp01, camAt, singerLift } from "./story";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const FONT = "'Arial Black', 'DejaVu Sans', 'Liberation Sans', Arial, sans-serif";
export const clampT = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export const rng = (seed: number) => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
const circ = (g: G, x: number, y: number, r: number) => { g.beginPath(); g.arc(x, y, r, 0, TAU); };
const fillRR = (g: G, x0: number, y0: number, x1: number, y1: number, r: number, fill: string | CanvasGradient, lw = 0, col = INK) => { rr(g, x0, y0, x1, y1, r); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.stroke(); } };
const vgr = (g: G, y0: number, y1: number, cols: string[]) => { const gr = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
const rgr = (g: G, x: number, y: number, r: number, cols: string[]) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
const word = (g: G, s: string, x: number, y: number, px: number, fill: string, lw = 0, ink = INK, maxW?: number) => {
  g.save(); g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (lw) { g.lineWidth = lw; g.strokeStyle = ink; g.strokeText(s, x, y, maxW); }
  g.fillStyle = fill; g.fillText(s, x, y, maxW); g.restore();
};
const bubbles = (g: G, cx: number, cy: number, s: number, col: string, lw: number) => {
  for (const [x, y, r] of [[-0.22, 0.12, 0.3], [0.24, -0.02, 0.22], [0.06, -0.32, 0.16], [0.3, 0.32, 0.12]] as const) {
    circ(g, cx + x * s, cy + y * s, r * s); g.fillStyle = "rgba(255,255,255,0.9)"; g.fill(); g.lineWidth = lw; g.strokeStyle = col; g.stroke();
    circ(g, cx + (x - r * 0.35) * s, cy + (y - r * 0.35) * s, r * s * 0.22); g.fillStyle = col; g.fill();
  }
};

// ================================================================ BATH
/** a shampoo bottle's label (256 x 320): white with a coloured band + a bubble icon (no words) */
export const labelTex = (col: string) => clampT(ctex(`shp_label_${col}`, 256, 320, (g) => {
  fillRR(g, 6, 6, 250, 314, 26, "#fffaf2", 8);
  g.fillStyle = col; g.fillRect(14, 228, 228, 40); g.fillRect(14, 46, 228, 14);
  bubbles(g, 128, 140, 150, col, 7);
}));
/** the STEAMY MIRROR (512 x 640): a cool reflection, fogged over, a SMILEY drawn in the steam (clear lines) + drips under it */
export const mirrorTex = () => clampT(ctex("shp_mirror", 512, 640, (g) => {
  const r = rng(9);
  g.fillStyle = vgr(g, 0, 640, ["#c8e4f0", "#e8f6fa", "#b8d8e8"]); g.fillRect(0, 0, 512, 640);
  // a vague reflection of the tiles (soft aqua squares)
  for (let y = 0; y < 640; y += 64) for (let x = (y / 64) % 2 ? 0 : 32; x < 512; x += 64) { g.fillStyle = "rgba(150,210,210,0.25)"; g.fillRect(x + 3, y + 3, 58, 58); }
  // the steam: milky, thicker at the bottom + edges
  g.fillStyle = vgr(g, 0, 640, ["rgba(250,252,255,0.62)", "rgba(250,252,255,0.8)", "rgba(250,252,255,0.9)"]); g.fillRect(0, 0, 512, 640);
  for (let i = 0; i < 260; i++) { const x = r() * 512, y = r() * 640, s = 2 + r() * 5; g.fillStyle = "rgba(170,205,220,0.55)"; circ(g, x, y, s); g.fill(); g.fillStyle = "rgba(255,255,255,0.9)"; circ(g, x - s * 0.3, y - s * 0.3, s * 0.35); g.fill(); }
  // the smiley, drawn with a finger: clear lines (the cool mirror shows through), a soft edge
  g.save(); g.globalCompositeOperation = "destination-out"; g.lineCap = "round"; g.lineJoin = "round";
  for (const [w, a] of [[30, 0.45], [20, 0.9]] as const) {
    g.strokeStyle = `rgba(0,0,0,${a})`; g.lineWidth = w;
    circ(g, 256, 290, 150); g.stroke();
    g.beginPath(); g.moveTo(206, 240); g.lineTo(206, 262); g.moveTo(306, 240); g.lineTo(306, 262); g.stroke();
    g.beginPath(); g.arc(256, 300, 88, 0.25, Math.PI - 0.25); g.stroke();
  }
  // drips running down from the lowest points of the drawing
  g.lineWidth = 9;
  for (const [x, y, L] of [[200, 430, 90], [262, 388, 120], [330, 410, 70], [150, 360, 60], [370, 330, 110]] as const) { g.strokeStyle = "rgba(0,0,0,0.8)"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2, y + L); g.stroke(); circ(g, x + 2, y + L + 4, 8); g.fillStyle = "rgba(0,0,0,0.85)"; g.fill(); }
  g.restore();
  // the base mirror under the cleared lines stays cool blue (repaint behind with destination-over)
  g.save(); g.globalCompositeOperation = "destination-over"; g.fillStyle = vgr(g, 0, 640, ["#7ab8d4", "#a8d8ea", "#6aa8c8"]); g.fillRect(0, 0, 512, 640); g.restore();
  // a glossy diagonal glint
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.moveTo(330, 0); g.lineTo(400, 0); g.lineTo(140, 640); g.lineTo(70, 640); g.closePath(); g.fill();
}));
/** the fluffy BATH MAT (512 x 320): soft pink loops with an aqua stripe border */
export const matTex = () => clampT(ctex("shp_mat", 512, 320, (g) => {
  const r = rng(3);
  g.fillStyle = "#ff9ec4"; g.fillRect(0, 0, 512, 320);
  g.fillStyle = "#7fd8d0"; g.fillRect(0, 0, 512, 34); g.fillRect(0, 286, 512, 34);
  for (let i = 0; i < 2600; i++) { const x = r() * 512, y = r() * 320, a = r() * TAU, l = 5 + r() * 8; const stripe = y < 34 || y > 286; g.strokeStyle = stripe ? (r() < 0.5 ? "#a8ece4" : "#5ab8b0") : r() < 0.5 ? "#ffc4dc" : "#e87aa8"; g.lineWidth = 3; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
}));

// ================================================================ STUDIO: THE ECHO MODULE (1024 x 1160; R = 232 px = ECHO_R)
export const EM_W = 1024, EM_H = 1160, EM_R = 232, EM_CX = 512, EM_CY = Math.round(2.9 * 232);
/** THE ECHO MODULE's face: a dark brushed plate with an amber trim, fx_port drawKnob (scale LEDs lit to the pointer, the MIN dot,
 *  the tiny SHOWERHEAD at MAX), a big cream "ECHO" plate over the knob (covers drawKnob's small word), a glint on the showerhead
 *  icon when the knob passes MAX (the overshoot) */
export const drawEchoModule = (g: G, turn: number, glow: number) => {
  const R = EM_R, cx = EM_CX, cy = EM_CY;
  g.fillStyle = vgr(g, 0, EM_H, ["#3a3646", "#2a2734", "#23202b"]); g.fillRect(0, 0, EM_W, EM_H);
  for (let y = 0; y < EM_H; y += 6) { g.fillStyle = y % 12 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.05)"; g.fillRect(0, y, EM_W, 3); }
  g.lineWidth = 14; g.strokeStyle = "#e89a3a"; rr(g, 16, 16, EM_W - 16, EM_H - 16, 40); g.stroke();
  g.lineWidth = 6; g.strokeStyle = INK; rr(g, 6, 6, EM_W - 6, EM_H - 6, 46); g.stroke();
  for (const [x, y] of [[54, 54], [EM_W - 54, 54], [54, EM_H - 54], [EM_W - 54, EM_H - 54]]) { circ(g, x, y, 16); g.fillStyle = "#b8bcc8"; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(x - 10, y); g.lineTo(x + 10, y); g.stroke(); }
  // a dark well round the knob so the LED arc pops
  circ(g, cx, cy, R * 1.5); g.fillStyle = rgr(g, cx, cy, R * 1.5, ["#16141c", "#1c1a24", "rgba(40,36,48,0)"]); g.fill();
  drawKnob(g, cx, cy, R, turn, glow);
  // the BIG "ECHO" plate (cream, ink frame, a soft inner shadow), y from -2.75R to -1.28R
  const y0 = cy - 2.75 * R, y1 = cy - 1.28 * R;
  fillRR(g, cx - 1.82 * R, y0, cx + 1.82 * R, y1, 34, vgr(g, y0, y1, ["#fff6dc", "#ffeec4", "#f4d9a0"]), 12);
  g.fillStyle = "rgba(120,70,20,0.18)"; g.fillRect(cx - 1.74 * R, y1 - 26, 3.48 * R, 14);
  word(g, "ECHO", cx, (y0 + y1) / 2 + 10, 262, "#2a1420", 0, INK, 3.3 * R);
  // the MAX showerhead glint (the knob's overshoot past MAX)
  const gl = clamp01((turn - 0.98) / 0.07);
  if (gl > 0.01) {
    const a1 = KNOB_A0 + KNOB_SPAN + 0.22, x = cx + Math.cos(a1) * R * 1.3, y = cy + Math.sin(a1) * R * 1.3;
    g.fillStyle = rgr(g, x, y, R * 0.6, [`rgba(255,240,180,${0.9 * gl})`, "rgba(255,200,90,0)"]); g.fillRect(x - R * 0.6, y - R * 0.6, R * 1.2, R * 1.2);
    g.fillStyle = `rgba(255,255,240,${gl})`;
    for (let k = 0; k < 4; k++) { g.save(); g.translate(x, y); g.rotate(k * Math.PI / 2 + 0.3); g.beginPath(); g.moveTo(0, -R * 0.5); g.quadraticCurveTo(5, -10, 0, 0); g.quadraticCurveTo(-5, -10, 0, -R * 0.5); g.fill(); g.restore(); }
  }
};

// ================================================================ STUDIO: VU METERS (two faces side by side, 1024 x 360)
export const VU_W = 1024, VU_H = 360;
/** the two analogue VU meters (levels 0..1 each): warm backlit amber faces, an arc scale with a red zone, a black needle */
export const drawVU = (g: G, lv: number[]) => {
  g.fillStyle = "#16121a"; g.fillRect(0, 0, VU_W, VU_H);
  for (let m = 0; m < 2; m++) {
    const x0 = 10 + m * 507, x1 = x0 + 497, cx = (x0 + x1) / 2, py = VU_H + 70, R = 330;
    fillRR(g, x0 + 8, 10, x1 - 8, VU_H - 10, 26, rgr(g, cx, VU_H * 0.35, 330, ["#fff2c0", "#ffd884", "#f0a840", "#c87420"]), 8);
    // the scale arc: ticks from -50 to +50 deg (the red zone from 0.72)
    g.lineCap = "round";
    const A = (u: number) => -Math.PI / 2 + (-50 + 100 * u) * (Math.PI / 180);
    g.lineWidth = 10; g.strokeStyle = "#3a2410"; g.beginPath(); g.arc(cx, py, R, A(0), A(0.72)); g.stroke();
    g.lineWidth = 16; g.strokeStyle = "#d82a1a"; g.beginPath(); g.arc(cx, py, R, A(0.72), A(1)); g.stroke();
    for (let k = 0; k <= 14; k++) { const u = k / 14, a = A(u), L = k % 2 ? 22 : 40; g.lineWidth = k % 2 ? 5 : 8; g.strokeStyle = u > 0.72 ? "#b01a10" : "#3a2410"; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R + 8), py + Math.sin(a) * (R + 8)); g.lineTo(cx + Math.cos(a) * (R + 8 + L), py + Math.sin(a) * (R + 8 + L)); g.stroke(); }
    // + / - marks (shapes, not words)
    g.lineWidth = 9; g.strokeStyle = "#b01a10"; { const a = A(0.92), x = cx + Math.cos(a) * (R - 46), y = py + Math.sin(a) * (R - 46); g.beginPath(); g.moveTo(x - 16, y); g.lineTo(x + 16, y); g.moveTo(x, y - 16); g.lineTo(x, y + 16); g.stroke(); }
    g.strokeStyle = "#3a2410"; { const a = A(0.08), x = cx + Math.cos(a) * (R - 46), y = py + Math.sin(a) * (R - 46); g.beginPath(); g.moveTo(x - 16, y); g.lineTo(x + 16, y); g.stroke(); }
    // the peak LED
    const pk = clamp01((lv[m] - 0.78) / 0.08);
    circ(g, x1 - 52, 52, 18); g.fillStyle = pk > 0.02 ? `rgb(${120 + 135 * pk},${30 + 30 * pk},${20})` : "#5a1810"; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    // the needle
    const a = A(clamp01(lv[m])); g.lineWidth = 7; g.strokeStyle = "#1a1014"; g.beginPath(); g.moveTo(cx + Math.cos(a) * 120, py + Math.sin(a) * 120); g.lineTo(cx + Math.cos(a) * (R + 36), py + Math.sin(a) * (R + 36)); g.stroke();
    // the pivot cover (a dark hood along the bottom)
    g.fillStyle = "#2a2028"; g.beginPath(); g.ellipse(cx, VU_H - 10, 150, 64, 0, Math.PI, TAU); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    g.fillStyle = "rgba(255,255,255,0.22)"; g.beginPath(); g.ellipse(cx - 120, 70, 80, 22, -0.25, 0, TAU); g.fill();
  }
};

// ================================================================ STUDIO: the desk
export const STRIPS = 24;
/** the sloped CONTROL SURFACE (2048 x 448): 24 channel strips (EQ colour rings where the 3D knob caps sit, buttons, LEDs) */
export const KNOB_ROWS = [0.3, 0.48, 0.66, 0.83];
export const deskTex = () => clampT(ctex("shp_desk", 2048, 448, (g) => {
  const W = 2048, H = 448, sw = W / STRIPS, cols = ["#3a8ae8", "#58c27a", "#e8453c", "#ffd23a"];
  g.fillStyle = "#2a2834"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < STRIPS; i++) {
    const x0 = i * sw, cx = x0 + sw / 2;
    g.fillStyle = i % 2 ? "#2e2c3a" : "#33303f"; g.fillRect(x0 + 2, 0, sw - 4, H);
    g.fillStyle = "#18161e"; g.fillRect(x0, 0, 3, H);
    KNOB_ROWS.forEach((p, k) => { const y = H * (1 - p); circ(g, cx, y, sw * 0.36); g.lineWidth = 5; g.strokeStyle = cols[k]; g.stroke(); });
    // mute / solo buttons (front) + a signal LED (back)
    for (const [dy, c] of [[0.08, i % 5 === 2 ? "#ffd23a" : "#d8d4c8"], [0.15, i % 7 === 3 ? "#e8453c" : "#d8d4c8"]] as const) fillRR(g, cx - sw * 0.32, H * (1 - dy) - 10, cx + sw * 0.32, H * (1 - dy) + 10, 5, c, 3);
    circ(g, cx, H * 0.06, 7); g.fillStyle = i % 3 ? "#7aff6a" : "#ffb23a"; g.fill();
  }
}));
/** the FADER LANE (2048 x 128): slots + scale ticks */
export const faderTex = () => clampT(ctex("shp_fader", 2048, 128, (g) => {
  const W = 2048, H = 128, sw = W / STRIPS;
  g.fillStyle = "#24222c"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < STRIPS; i++) {
    const cx = i * sw + sw / 2;
    g.fillStyle = "#0c0a10"; g.fillRect(cx - 4, 14, 8, H - 28);
    for (let k = 0; k < 6; k++) { g.fillStyle = "#8a8698"; g.fillRect(cx + 12, 18 + k * 18, 12, 3); }
  }
}));
/** the meter BRIDGE's LED ladders (2048 x 96, redrawn per frame): 24 bars of green -> amber -> red segments */
export const drawLadders = (g: G, lv: (i: number) => number) => {
  const W = 2048, H = 96, sw = W / STRIPS;
  g.fillStyle = "#121016"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < STRIPS; i++) {
    const cx = i * sw + sw / 2, n = Math.round(clamp01(lv(i)) * 10);
    for (let k = 0; k < 10; k++) { const on = k < n, c = k < 6 ? (on ? "#6aff5a" : "#16301a") : k < 8 ? (on ? "#ffc23a" : "#3a2c10") : on ? "#ff4a2a" : "#3a1410"; g.fillStyle = c; g.fillRect(cx - sw * 0.3, H - 10 - k * 8.2, sw * 0.6, 6); }
  }
};
/** the RECORDING lamp face (512 x 200): saturated red (never white), "REC" + a dot */
export const recTex = (lit: boolean) => clampT(ctex(`shp_rec_${lit ? 1 : 0}`, 512, 200, (g) => {
  fillRR(g, 4, 4, 508, 196, 30, "#2a0c10", 8);
  fillRR(g, 22, 22, 490, 178, 20, lit ? rgr(g, 256, 100, 280, ["#ff5a3a", "#e8201a", "#a80a10"]) : "#4a1014", 0);
  circ(g, 110, 100, 34); g.fillStyle = lit ? "#ffd0c0" : "#6a2020"; g.fill();
  word(g, "REC", 300, 104, 128, lit ? "#ffd4c4" : "#7a2a2a", lit ? 10 : 0, "#8a0a0a");
}));
/** the quilted BOOTH DOOR (512 x 1024): a deep teal padded leather, diamond tufting + buttons, a darker kick band */
export const doorTex = () => clampT(ctex("shp_door", 512, 1024, (g) => {
  g.fillStyle = "#1f4a52"; g.fillRect(0, 0, 512, 1024);
  const s = 96;
  for (let y = -s; y < 1024 + s; y += s / 2) for (let x = ((y / (s / 2)) % 2) * (s / 2) - s; x < 512 + s; x += s) {
    g.fillStyle = rgr(g, x, y, s * 0.6, ["#3a7a84", "#2a5e68", "#1a3e46"]);
    g.beginPath(); g.moveTo(x, y - s / 2); g.lineTo(x + s / 2, y); g.lineTo(x, y + s / 2); g.lineTo(x - s / 2, y); g.closePath(); g.fill();
    g.strokeStyle = "rgba(10,24,30,0.7)"; g.lineWidth = 3; g.stroke();
    circ(g, x, y - s / 2, 6); g.fillStyle = "#c8a050"; g.fill();
  }
  g.fillStyle = "#14262c"; g.fillRect(0, 930, 512, 94);
}));

// ================================================================ STUDIO: THE BOOTH FOG (1024 x FOG_H, the window's control-room face)
export const FOG_W = 1024, FOG_H = Math.round((1024 * BOOTHWIN_H) / BOOTHWIN_W);
const fogU = (x: number) => ((x - (BOOTHWIN_L[0] - BOOTHWIN_W / 2)) / BOOTHWIN_W) * FOG_W;
const fogV = (y: number) => ((BOOTHWIN_L[1] + BOOTHWIN_H / 2 - y) / BOOTHWIN_H) * FOG_H;
const PXM = FOG_W / BOOTHWIN_W;   // px per metre
/** the base fog (cached separately so a wipe frame only re-composites + cuts) */
let fogBase: HTMLCanvasElement | null = null;
const fogBaseCanvas = () => {
  if (fogBase) return fogBase;
  const cv = document.createElement("canvas"); cv.width = FOG_W; cv.height = FOG_H; const g = cv.getContext("2d")!, r = rng(77);
  // (QA-B A#8) cool blue-grey steam (not a white sheet): thinner at the top, denser low, a faint warm glow where the booth light is
  g.fillStyle = vgr(g, 0, FOG_H, ["rgba(176,196,216,0.66)", "rgba(190,206,224,0.76)", "rgba(206,218,232,0.88)"]); g.fillRect(0, 0, FOG_W, FOG_H);
  g.fillStyle = rgr(g, FOG_W * 0.5, FOG_H * 0.42, FOG_W * 0.5, ["rgba(255,226,214,0.22)", "rgba(255,226,214,0)"]); g.fillRect(0, 0, FOG_W, FOG_H);
  for (let i = 0; i < 40; i++) { const x = r() * FOG_W, y = r() * FOG_H, s = 60 + r() * 160; g.fillStyle = rgr(g, x, y, s, [`rgba(232,240,250,${0.06 + r() * 0.08})`, "rgba(232,240,250,0)"]); g.fillRect(x - s, y - s, 2 * s, 2 * s); }
  // condensation droplets: a clear spot (cut) + a dark rim + a highlight
  for (let i = 0; i < 520; i++) {
    const x = r() * FOG_W, y = r() * FOG_H, s = 2.5 + Math.pow(r(), 2.2) * 9;
    g.save(); g.globalCompositeOperation = "destination-out"; circ(g, x, y, s); g.fillStyle = "rgba(0,0,0,0.55)"; g.fill(); g.restore();
    g.lineWidth = Math.max(1, s * 0.25); g.strokeStyle = "rgba(120,140,160,0.45)"; circ(g, x, y, s); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.95)"; circ(g, x - s * 0.35, y - s * 0.35, s * 0.3); g.fill();
  }
  // a few long drips (clear trails with a bead)
  for (let i = 0; i < 14; i++) {
    const x = 40 + r() * (FOG_W - 80), y0 = r() * FOG_H * 0.6, L = 80 + r() * (FOG_H - y0) * 0.7;
    g.save(); g.globalCompositeOperation = "destination-out"; g.lineCap = "round"; g.lineWidth = 5 + r() * 4; g.strokeStyle = "rgba(0,0,0,0.6)";
    g.beginPath(); g.moveTo(x, y0); for (let k = 1; k <= 8; k++) g.lineTo(x + Math.sin(k * 1.7 + i) * 3, y0 + (L * k) / 8); g.stroke(); g.restore();
    g.fillStyle = "rgba(150,170,190,0.6)"; circ(g, x, y0 + L + 4, 7); g.fill(); g.fillStyle = "rgba(255,255,255,0.9)"; circ(g, x - 2, y0 + L + 1, 2.5); g.fill();
  }
  fogBase = cv; return cv;
};
/** THE FOG at global frame f: the base fog, cleared along wipeHand from 712 to f (a soft-edged WIPE_BRUSH stroke), a brighter
 *  ridge of pushed-aside fog round the patch, drips running down from its bottom rim after the wipe */
/** (QA-B A#8) THE GHOST: the singer's pale, blurred magenta silhouette in the steam (where the C8booth lens sees the real singer
 *  through the glass), swaying with story ghost, ducking + popping up with singerLift; the wipe cuts it with the fog */
const GHOST = (() => {
  const c = camAt(8, 735), wz = WIPE_C[2], sz = SINGER_L[2], k = (c.pos[2] - wz) / (c.pos[2] - sz);
  const px = (x: number) => fogU(c.pos[0] - 1000 + (x - (c.pos[0] - 1000)) * k), py = (y: number) => fogV(c.pos[1] + (y - c.pos[1]) * k);
  return { px, py, s: PXM * k };
})();
const drawGhost = (g: G, f: number, a: number) => {
  const lift = singerLift(f), sw = 0.03 * Math.sin((f / 60) * TAU), hx = SINGER_L[0] + sw, hy = 1.46 + lift, s = GHOST.s;
  const X = GHOST.px(hx), Y = GHOST.py(hy);
  g.save(); g.filter = "blur(16px)"; g.globalAlpha = a;
  // curls + head, the sparkly top, the pumping arm, the duck hand
  g.fillStyle = "rgba(150,40,110,0.9)"; circ(g, X, Y, 0.3 * s); g.fill();
  g.fillStyle = "rgba(236,150,170,0.9)"; circ(g, X, Y + 0.02 * s, 0.19 * s); g.fill();
  g.fillStyle = "rgba(216,58,168,0.95)"; g.beginPath(); g.ellipse(X, Y + 0.62 * s, 0.27 * s, 0.4 * s, 0, 0, TAU); g.fill();
  g.lineCap = "round"; g.strokeStyle = "rgba(216,58,168,0.9)"; g.lineWidth = 0.1 * s;
  g.beginPath(); g.moveTo(X + 0.2 * s, Y + 0.4 * s); g.lineTo(X + 0.36 * s, Y + 0.05 * s); g.lineTo(X + 0.34 * s, Y - 0.2 * s); g.stroke();
  g.fillStyle = "rgba(255,210,58,0.8)"; circ(g, X - 0.18 * s, Y + 0.5 * s, 0.08 * s); g.fill();
  g.restore();
};
export const drawFog = (g: G, f: number) => {
  g.clearRect(0, 0, FOG_W, FOG_H);
  g.drawImage(fogBaseCanvas(), 0, 0);
  drawGhost(g, f, 0.4 * (1 - 0.5 * clamp01((f - 734) / 8)));
  if (f <= 712) return;
  const fe = Math.min(f, 734), pts: [number, number][] = [];
  for (let s = 712; s <= fe + 1e-6; s += 0.25) { const p = wipeHand(s); pts.push([fogU(p[0]), fogV(p[1])]); }
  const bw = WIPE_BRUSH * PXM;
  // the ridge (pushed fog): a soft brighter ring just outside the current patch
  const u = clamp01((fe - 712) / 22);
  const pc = wipeHand(712 + 22 * u), ctr: [number, number] = [fogU(WIPE_C[0]), fogV(WIPE_C[1])];
  const rx = Math.hypot(fogU(pc[0]) - ctr[0], (fogV(pc[1]) - ctr[1]) / 0.8) + bw * 0.55;
  g.save(); g.lineWidth = bw * 0.35; g.strokeStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(ctr[0], ctr[1], rx, rx * 0.8 + bw * 0.1, 0, 0, TAU); g.stroke(); g.restore();
  // the cut: three passes (wide + faint -> narrow + full) = a soft edge
  g.save(); g.globalCompositeOperation = "destination-out"; g.lineCap = "round"; g.lineJoin = "round";
  for (const [w, a] of [[1.3, 0.35], [1.1, 0.6], [0.92, 1]] as const) {
    g.lineWidth = bw * w; g.strokeStyle = `rgba(0,0,0,${a})`;
    g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
  }
  // the very first dab (a round clean spot where the palm lands)
  circ(g, pts[0][0], pts[0][1], bw * 0.5); g.fillStyle = "rgba(0,0,0,1)"; g.fill();
  // drips from the patch's bottom rim (grow from 726 on, slowly)
  const dg = clamp01((f - 726) / 60);
  if (dg > 0) {
    g.lineWidth = 7; g.strokeStyle = "rgba(0,0,0,0.75)";
    for (const [dx, L] of [[-0.55, 140], [-0.15, 200], [0.3, 120], [0.62, 170]] as const) {
      const x = ctr[0] + dx * rx, y = ctr[1] + Math.sqrt(Math.max(0, 1 - dx * dx)) * (rx * 0.8) + bw * 0.25;
      g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x + 2, y + L * dg); g.stroke(); circ(g, x + 2, y + L * dg + 4, 8); g.fill();
    }
  }
  g.restore();
};
/** the booth glass's sheen (512): a couple of diagonal glints in the top-right corner (never over the singer) */
export const glassSheenTex = () => clampT(ctex("shp_glasssheen", 512, 420, (g) => {
  g.clearRect(0, 0, 512, 420);
  g.fillStyle = "rgba(255,255,255,0.22)"; g.beginPath(); g.moveTo(420, 0); g.lineTo(480, 0); g.lineTo(512, 0); g.lineTo(512, 40); g.lineTo(470, 110); g.lineTo(400, 110); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.16)"; g.beginPath(); g.moveTo(370, 0); g.lineTo(395, 0); g.lineTo(330, 110); g.lineTo(305, 110); g.closePath(); g.fill();
}));

// ================================================================ STUDIO: THE SPEAKER WALL gadget faces (off / on)
export type GadgetKind = "radio" | "tv" | "smart" | "gramo" | "boombox" | "phone" | "tablet" | "phones" | "carradio" | "buds" | "transistor" | "cabinet";
const cone = (g: G, x: number, y: number, r: number, on: boolean, lw: number) => {
  circ(g, x, y, r); g.fillStyle = on ? rgr(g, x, y, r, ["#eaffff", "#7ae6ff", "#2a8ab8", "#103048"]) : rgr(g, x, y, r, ["#5a5868", "#2a2834", "#1a1820"]); g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  for (const k of [0.72, 0.45]) { circ(g, x, y, r * k); g.lineWidth = lw * 0.6; g.strokeStyle = on ? "rgba(20,80,120,0.7)" : "#14121a"; g.stroke(); }
  circ(g, x, y, r * 0.2); g.fillStyle = on ? "#ffffff" : "#4a4858"; g.fill(); g.lineWidth = lw * 0.6; g.strokeStyle = INK; g.stroke();
};
const grille = (g: G, x0: number, y0: number, x1: number, y1: number, on: boolean, warm = false, lw = 6) => {
  fillRR(g, x0, y0, x1, y1, 18, on ? (warm ? rgr(g, (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.7, ["#fff0b0", "#ffb84a", "#a85a1a"]) : rgr(g, (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.7, ["#e8ffff", "#6ae0ff", "#1a6a98"])) : "#3a3442", lw);
  g.fillStyle = on ? "rgba(20,40,60,0.45)" : "#1a1620";
  for (let y = y0 + 14; y < y1 - 8; y += 14) for (let x = x0 + 14 + ((y / 14) % 2) * 7; x < x1 - 8; x += 14) { circ(g, x, y, 3.2); g.fill(); }
};
const wave = (g: G, x0: number, x1: number, y: number, a: number, lw: number, col: string) => {
  g.strokeStyle = col; g.lineWidth = lw; g.lineCap = "round"; g.beginPath();
  for (let i = 0; i <= 60; i++) { const u = i / 60, x = x0 + (x1 - x0) * u, env = Math.sin(Math.PI * u); g.lineTo(x, y + Math.sin(u * 26) * a * env * (0.6 + 0.4 * Math.sin(u * 7))); }
  g.stroke();
};
const note = (g: G, x: number, y: number, s: number, col: string) => {
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = s * 0.08;
  g.beginPath(); g.ellipse(x, y, s * 0.28, s * 0.2, -0.4, 0, TAU); g.fill(); g.stroke();
  g.fillRect(x + s * 0.22, y - s * 0.9, s * 0.09, s * 0.9); g.strokeRect(x + s * 0.22, y - s * 0.9, s * 0.09, s * 0.9);
  g.beginPath(); g.moveTo(x + s * 0.31, y - s * 0.9); g.quadraticCurveTo(x + s * 0.7, y - s * 0.7, x + s * 0.55, y - s * 0.38); g.lineWidth = s * 0.1; g.strokeStyle = col; g.stroke();
};
/** a gadget's FACE (its canvas is w x h px, the face's aspect); on = the glowing state */
export const drawGadget = (g: G, k: GadgetKind, w: number, h: number, on: boolean) => {
  const lw = Math.max(5, w * 0.014);
  g.clearRect(0, 0, w, h);
  const screen = (x0: number, y0: number, x1: number, y1: number, r: number) => {
    fillRR(g, x0, y0, x1, y1, r, on ? vgr(g, y0, y1, ["#2a5ab8", "#3a8ae8", "#1a3a88"]) : vgr(g, y0, y1, ["#2a3a3a", "#1a2424", "#101818"]), lw);
    if (on) { wave(g, x0 + (x1 - x0) * 0.1, x1 - (x1 - x0) * 0.1, (y0 + y1) / 2, (y1 - y0) * 0.22, lw * 1.4, "#9aeeff"); note(g, x0 + (x1 - x0) * 0.22, y0 + (y1 - y0) * 0.36, (y1 - y0) * 0.26, NOTE_PAL.shiny); note(g, x1 - (x1 - x0) * 0.2, y0 + (y1 - y0) * 0.4, (y1 - y0) * 0.22, NOTE_PAL.note); }
    else { g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.moveTo(x0 + (x1 - x0) * 0.6, y0 + 6); g.lineTo(x1 - 6, y0 + 6); g.lineTo(x1 - 6, y0 + (y1 - y0) * 0.3); g.closePath(); g.fill(); }
  };
  switch (k) {
    case "radio": {
      fillRR(g, 6, h * 0.12, w - 6, h - 6, 30, vgr(g, 0, h, ["#a8642a", "#7a4218", "#5a2e10"]), lw);
      g.fillStyle = "#7a4218"; g.beginPath(); g.ellipse(w / 2, h * 0.16, w * 0.46, h * 0.14, 0, Math.PI, TAU); g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
      grille(g, w * 0.1, h * 0.14, w * 0.62, h * 0.86, on, true, lw);
      for (let i = 0; i < 4; i++) { g.strokeStyle = "#e8c070"; g.lineWidth = lw * 0.8; g.beginPath(); g.arc(w * 0.36, h * 0.86, (h * 0.18) * (i + 1), Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
      fillRR(g, w * 0.68, h * 0.2, w * 0.92, h * 0.46, 10, on ? rgr(g, w * 0.8, h * 0.33, w * 0.2, ["#fff4c0", "#ffc04a"]) : "#e8d8b0", lw * 0.8);
      g.strokeStyle = "#d82a1a"; g.lineWidth = lw * 0.6; g.beginPath(); g.moveTo(w * 0.78, h * 0.22); g.lineTo(w * 0.78, h * 0.44); g.stroke();
      for (const y of [0.62, 0.8]) { circ(g, w * 0.8, h * y, w * 0.06); g.fillStyle = "#f0e0c0"; g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke(); }
      break;
    }
    case "tv": {
      fillRR(g, 6, 6, w - 6, h - 6, 34, vgr(g, 0, h, ["#e86a4a", "#c84a2a"]), lw);
      screen(w * 0.07, h * 0.08, w * 0.76, h * 0.9, 40);
      for (const y of [0.25, 0.48]) { circ(g, w * 0.88, h * y, w * 0.05); g.fillStyle = "#f4e8d8"; g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke(); }
      g.fillStyle = "#3a1810"; for (let y = 0.64; y < 0.88; y += 0.06) g.fillRect(w * 0.82, h * y, w * 0.12, h * 0.025);
      break;
    }
    case "phone": {
      fillRR(g, 6, 6, w - 6, h - 6, w * 0.16, "#2a2a34", lw);
      fillRR(g, w * 0.1, h * 0.07, w * 0.9, h * 0.93, w * 0.1, on ? vgr(g, 0, h, ["#ff6ab0", "#a86ae8", "#3a6ae8"]) : "#101418", lw * 0.6);
      if (on) {
        fillRR(g, w * 0.2, h * 0.14, w * 0.8, h * 0.48, 14, "#fff2a0", lw * 0.6); note(g, w * 0.46, h * 0.38, h * 0.2, NOTE_PAL.gold);
        wave(g, w * 0.16, w * 0.84, h * 0.6, h * 0.045, lw, "#ffffff");
        g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(w * 0.42, h * 0.72); g.lineTo(w * 0.62, h * 0.79); g.lineTo(w * 0.42, h * 0.86); g.closePath(); g.fill();
      }
      break;
    }
    case "tablet": {
      fillRR(g, 6, 6, w - 6, h - 6, 30, "#e8e8f0", lw);
      screen(w * 0.07, h * 0.1, w * 0.93, h * 0.9, 16);
      break;
    }
    case "boombox": {
      fillRR(g, 6, 6, w - 6, h - 6, 26, vgr(g, 0, h, ["#c8ccd8", "#9aa0b0", "#7a8090"]), lw);
      cone(g, w * 0.2, h * 0.55, h * 0.34, on, lw); cone(g, w * 0.8, h * 0.55, h * 0.34, on, lw);
      fillRR(g, w * 0.38, h * 0.3, w * 0.62, h * 0.62, 10, "#2a2834", lw * 0.8);
      if (on) for (let i = 0; i < 7; i++) { const bh = h * (0.08 + 0.2 * Math.abs(Math.sin(i * 1.9 + 1))); g.fillStyle = i < 5 ? "#6aff5a" : "#ffc23a"; g.fillRect(w * 0.4 + i * w * 0.03, h * 0.6 - bh, w * 0.022, bh); }
      else { circ(g, w * 0.45, h * 0.46, h * 0.07); g.fillStyle = "#5a5868"; g.fill(); circ(g, w * 0.55, h * 0.46, h * 0.07); g.fill(); }
      for (let i = 0; i < 5; i++) fillRR(g, w * (0.37 + i * 0.054), h * 0.12, w * (0.41 + i * 0.054), h * 0.2, 4, i === 1 ? "#e8453c" : "#3a3846", lw * 0.5);
      break;
    }
    case "phones": {
      // the cups' outer faces (two discs) on a transparent card
      for (const x of [0.25, 0.75]) { circ(g, w * x, h * 0.5, w * 0.22); g.fillStyle = "#e8453c"; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); circ(g, w * x, h * 0.5, w * 0.14); g.fillStyle = on ? rgr(g, w * x, h * 0.5, w * 0.14, ["#ffffff", "#8af0ff", "#2a9ad8"]) : "#5a1a1a"; g.fill(); g.lineWidth = lw * 0.6; g.stroke(); }
      break;
    }
    case "carradio": {
      fillRR(g, 6, 6, w - 6, h - 6, 16, "#1e1c24", lw);
      fillRR(g, w * 0.22, h * 0.16, w * 0.78, h * 0.56, 8, on ? vgr(g, 0, h, ["#2ae87a", "#14a858"]) : "#0e2216", lw * 0.6);
      if (on) { for (let i = 0; i < 9; i++) { const bh = h * (0.06 + 0.24 * Math.abs(Math.sin(i * 1.3 + 0.5))); g.fillStyle = "#e8ffe8"; g.fillRect(w * 0.26 + i * w * 0.056, h * 0.52 - bh, w * 0.036, bh); } }
      for (const x of [0.11, 0.89]) { circ(g, w * x, h * 0.42, h * 0.22); g.fillStyle = "#5a5868"; g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke(); if (on) { g.strokeStyle = "#8af0ff"; g.lineWidth = lw * 0.6; circ(g, w * x, h * 0.42, h * 0.27); g.stroke(); } }
      for (let i = 0; i < 6; i++) fillRR(g, w * (0.22 + i * 0.095), h * 0.66, w * (0.3 + i * 0.095), h * 0.84, 6, on ? "#7affc0" : "#3a3846", lw * 0.5);
      break;
    }
    case "buds": {
      fillRR(g, w * 0.08, h * 0.34, w * 0.92, h * 0.94, h * 0.26, "#f4f4f8", lw);
      g.fillStyle = "#d8d8e4"; g.beginPath(); g.ellipse(w / 2, h * 0.34, w * 0.42, h * 0.3, 0, Math.PI, TAU); g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
      for (const x of [0.33, 0.67]) { circ(g, w * x, h * 0.46, h * 0.13); g.fillStyle = on ? rgr(g, w * x, h * 0.46, h * 0.13, ["#ffffff", "#8af0ff"]) : "#ffffff"; g.fill(); g.lineWidth = lw * 0.8; g.stroke(); }
      circ(g, w * 0.5, h * 0.8, h * 0.045); g.fillStyle = on ? "#6aff5a" : "#2a4a2a"; g.fill();
      break;
    }
    case "transistor": {
      fillRR(g, 6, 6, w - 6, h - 6, 22, vgr(g, 0, h, ["#4ac8b0", "#2a9a88"]), lw);
      grille(g, w * 0.08, h * 0.14, w * 0.6, h * 0.86, on, false, lw);
      fillRR(g, w * 0.66, h * 0.14, w * 0.92, h * 0.5, 8, on ? "#fff4c0" : "#e8e0c8", lw * 0.8);
      circ(g, w * 0.79, h * 0.7, h * 0.13); g.fillStyle = "#f4e8d0"; g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke();
      break;
    }
    case "cabinet": {
      fillRR(g, 6, 6, w - 6, h - 6, 18, vgr(g, 0, h, ["#4a3428", "#2e2018"]), lw);
      cone(g, w / 2, h * 0.27, w * 0.24, on, lw); cone(g, w / 2, h * 0.68, w * 0.36, on, lw);
      break;
    }
    default: break;
  }
};
/** a static gadget face texture (cached) */
export const gadgetTex = (k: GadgetKind, w: number, h: number, on: boolean) => clampT(ctex(`shp_gad_${k}_${on ? 1 : 0}`, w, h, (g) => drawGadget(g, k, w, h, on)));
void STUDIO_PAL;
