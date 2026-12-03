// OWNER: agent b (interior). Painted Canvas2D pictures for the Hangry props + HQ machinery (static ones cached by key via
// bridge ctex; the changing ones are draw functions for a Dyn canvas that redraws only when its content key changes):
//   café: the red/white GINGHAM cloth tile, the porcelain PLATE top (a blue rim + crumbs), the meter's "HANGRY" marquee face;
//   HQ: hazard stripes, the "EMERGENCY" plate, the console's little dials, the "20 %" PIE (the body's sugar: the cream 80 % +
//   the pink 20 % slice with a tiny brain), the "20 %" starburst badge, the "STRESS" bottle label + the big "STRESS" header
//   sign, the pipe's exit plate (an arrow + a little BEAN-head pictogram);
//   lab: the BOARD (cork in a wooden frame: the HUNGER gauge + the PIN COUNTER's flip digits), the notepad.
// Generic designs only: no logos, no brands.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { DIAL_PAL, FELT_PAL, STRESS_PAL, PINS_MAX } from "./story";

type G = CanvasRenderingContext2D;
export const INK = "#241726";
export const FONT = "'Arial Black', 'Liberation Sans', 'DejaVu Sans', Arial, sans-serif";
const TAU = Math.PI * 2;
export const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export const repT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const rnd = (s: number, k: number) => { const x = Math.sin(s * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
export const rr = (g: G, x0: number, y0: number, x1: number, y1: number, r: number) => {
  g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x1, y0, x1, y1, r); g.arcTo(x1, y1, x0, y1, r); g.arcTo(x0, y1, x0, y0, r); g.arcTo(x0, y0, x1, y0, r); g.closePath();
};
const fillRR = (g: G, x0: number, y0: number, x1: number, y1: number, r: number, fill: string | CanvasGradient, w = 0, col = INK) => { rr(g, x0, y0, x1, y1, r); g.fillStyle = fill; g.fill(); if (w) { g.lineWidth = w; g.strokeStyle = col; g.stroke(); } };
const lg = (g: G, x0: number, y0: number, x1: number, y1: number, cols: string[]) => { const gr = g.createLinearGradient(x0, y0, x1, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
/** chunky lettering: squeezed to maxW (sx < 1 = condensed), an ink outline + a soft drop shadow */
export const word = (g: G, s: string, cx: number, cy: number, size: number, fill: string | CanvasGradient, o: { maxW?: number; ink?: number; shadow?: string; sx?: number; hi?: string } = {}) => {
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const w0 = g.measureText(s).width, sx = Math.min(o.sx ?? 1, o.maxW ? o.maxW / w0 : 1);
  g.translate(cx, cy); g.scale(sx, 1);
  if (o.shadow) { g.fillStyle = o.shadow; g.fillText(s, size * 0.05 / sx, size * 0.07); }
  if (o.ink) { g.lineWidth = o.ink; g.strokeStyle = INK; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0);
  if (o.hi) { g.save(); g.beginPath(); g.rect(-w0, -size, 2 * w0, size * 0.42); g.clip(); g.fillStyle = o.hi; g.fillText(s, 0, 0); g.restore(); }
  g.restore();
};
/** a lightning bolt (centre x, y, height h) */
export const bolt = (g: G, x: number, y: number, h: number, fill: string, ink = h * 0.06) => {
  const w = h * 0.5, P: [number, number][] = [[0.18, -0.5], [-0.32, 0.06], [-0.02, 0.06], [-0.2, 0.5], [0.34, -0.1], [0.04, -0.1], [0.24, -0.5]];
  g.save(); g.beginPath(); P.forEach(([px, py], i) => (i ? g.lineTo(x + px * w * 2, y + py * h) : g.moveTo(x + px * w * 2, y + py * h))); g.closePath();
  g.fillStyle = fill; g.fill(); if (ink) { g.lineWidth = ink; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); } g.restore();
};
/** a tiny cartoon brain (pink, folds) centred (x, y), radius r */
export const brainIcon = (g: G, x: number, y: number, r: number) => {
  g.save();
  g.fillStyle = "#ff9ec0"; g.strokeStyle = INK; g.lineWidth = r * 0.1; g.lineJoin = "round";
  g.beginPath();
  const n = 9;
  for (let i = 0; i <= n; i++) { const a = Math.PI + (i / n) * Math.PI, bx = x + Math.cos(a) * r, by = y + Math.sin(a) * r * 0.82; if (i) g.quadraticCurveTo(x + Math.cos(a - Math.PI / n / 2) * r * 1.18, y + Math.sin(a - Math.PI / n / 2) * r * 0.98, bx, by); else g.moveTo(bx, by); }
  g.quadraticCurveTo(x + r * 1.05, y + r * 0.6, x + r * 0.55, y + r * 0.62); g.lineTo(x - r * 0.55, y + r * 0.62); g.quadraticCurveTo(x - r * 1.05, y + r * 0.6, x - r, y);
  g.closePath(); g.fill(); g.stroke();
  g.lineWidth = r * 0.07; g.lineCap = "round";
  g.beginPath(); g.moveTo(x, y - r * 0.8); g.lineTo(x, y + r * 0.55); g.stroke();
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(x + sd * r * 0.2, y - r * 0.4); g.quadraticCurveTo(x + sd * r * 0.6, y - r * 0.5, x + sd * r * 0.55, y - r * 0.1); g.stroke(); g.beginPath(); g.moveTo(x + sd * r * 0.25, y + r * 0.2); g.quadraticCurveTo(x + sd * r * 0.6, y + r * 0.05, x + sd * r * 0.75, y + r * 0.3); g.stroke(); }
  g.restore();
};

// ============================================================ café
/** red/white gingham (tiling, 2 checks per tile), soft woven threads */
export const ginghamTex = () => repT(ctex("hg_gingham", 256, 256, (g) => {
  const S = 256, h = S / 2, red = "#d8302c";
  g.fillStyle = "#fff6ee"; g.fillRect(0, 0, S, S);
  g.fillStyle = "rgba(216,48,44,0.55)"; g.fillRect(0, 0, h, S); g.fillRect(0, 0, S, h);
  g.fillStyle = red; g.fillRect(0, 0, h, h);
  for (let i = 0; i < S; i += 4) { g.fillStyle = `rgba(255,255,255,${0.05 + 0.04 * rnd(3, i)})`; g.fillRect(0, i, S, 1.5); g.fillRect(i, 0, 1.5, S); }
}));
/** the porcelain plate top (a blue rim band, a soft well, crumbs if `crumbs`) */
export const plateTex = (crumbs: boolean) => clampT(ctex(`hg_plate${crumbs ? 1 : 0}`, 512, 512, (g) => {
  const c = 256;
  const gr = g.createRadialGradient(c, c, 40, c, c, 256); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.62, "#f6f2ee"); gr.addColorStop(0.66, "#e4e0e6"); gr.addColorStop(0.7, "#ffffff"); gr.addColorStop(1, "#f0eef4");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.lineWidth = 16; g.strokeStyle = "#3a6ad0"; g.beginPath(); g.arc(c, c, 228, 0, TAU); g.stroke();
  g.lineWidth = 5; g.beginPath(); g.arc(c, c, 205, 0, TAU); g.stroke();
  if (crumbs) for (let i = 0; i < 26; i++) {
    const a = rnd(5, i) * TAU, r = 30 + 120 * Math.sqrt(rnd(7, i)), s = 5 + 9 * rnd(9, i);
    g.fillStyle = i % 3 ? "#d89a4a" : "#b8742a"; g.beginPath(); g.ellipse(c + Math.cos(a) * r, c + Math.sin(a) * r, s, s * 0.7, a, 0, TAU); g.fill();
  }
}));
export const MARQ_W = 1024, MARQ_H = 300;
/** the meter's marquee topper: a cream enamel arch panel, "HANGRY" in big red chunky letters (lit = brighter) */
export const marqueeTex = (lit: boolean) => clampT(ctex(`hg_marquee${lit ? 1 : 0}`, MARQ_W, MARQ_H, (g) => {
  const W = MARQ_W, H = MARQ_H;
  g.fillStyle = lit ? "#fff2c8" : "#f3e4c4"; g.fillRect(0, 0, W, H);
  g.fillStyle = lit ? "rgba(255,210,120,0.45)" : "rgba(160,120,80,0.12)"; g.fillRect(0, H * 0.78, W, H * 0.22);
  word(g, "HANGRY", W / 2, H * 0.54, 210, lit ? "#ff2a1a" : DIAL_PAL.hangry, { maxW: W * 0.86, ink: 18, shadow: "rgba(90,20,10,0.35)", hi: lit ? "#ff8a6a" : "#ff6a5a" });
}));
// ============================================================ HQ
export const hazardTex = () => repT(ctex("hg_hazard", 256, 256, (g) => {
  g.fillStyle = "#ffcc1e"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#1d1a20"; for (let k = -4; k < 12; k++) { const c = k * 64; g.beginPath(); g.moveTo(c, 0); g.lineTo(c + 32, 0); g.lineTo(c + 32 - 256, 256); g.lineTo(c - 256, 256); g.closePath(); g.fill(); }
}));
export const EMERG_W = 2048, EMERG_H = 560;
/** "EMERGENCY": white chunky letters on signal red, a hazard-yellow border + four screws (the lever box's front plate) */
export const emergTex = () => clampT(ctex("hg_emerg", EMERG_W, EMERG_H, (g) => {
  const W = EMERG_W, H = EMERG_H;
  g.fillStyle = "#ffcc1e"; g.fillRect(0, 0, W, H);
  fillRR(g, 34, 34, W - 34, H - 34, 40, lg(g, 0, 0, 0, H, ["#ff3a2a", "#e01e1a", "#b8121a"]), 14);
  word(g, "EMERGENCY", W / 2, H * 0.53, 400, "#ffffff", { maxW: W - 190, ink: 26, shadow: "rgba(70,0,0,0.45)", hi: "#fff6e0" });
  for (const [x, y] of [[70, 70], [W - 70, 70], [70, H - 70], [W - 70, H - 70]]) { g.fillStyle = "#cfd4de"; g.beginPath(); g.arc(x, y, 20, 0, TAU); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(x - 12, y); g.lineTo(x + 12, y); g.stroke(); }
}));
export const consoleDialTex = (k: number) => clampT(ctex(`hg_cdial${k}`, 256, 256, (g) => {
  const c = 128, R = 118;
  g.fillStyle = "#fff8e8"; g.beginPath(); g.arc(c, c, R, 0, TAU); g.fill();
  g.lineWidth = 22; g.strokeStyle = "#5ad06a"; g.beginPath(); g.arc(c, c, R - 30, Math.PI * 0.75, Math.PI * 1.6); g.stroke();
  g.strokeStyle = "#ffb020"; g.beginPath(); g.arc(c, c, R - 30, Math.PI * 1.6, Math.PI * 1.95); g.stroke();
  g.strokeStyle = "#ff2a1a"; g.beginPath(); g.arc(c, c, R - 30, Math.PI * 1.95, Math.PI * 2.25); g.stroke();
  for (let i = 0; i <= 8; i++) { const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5; g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.moveTo(c + Math.cos(a) * (R - 8), c + Math.sin(a) * (R - 8)); g.lineTo(c + Math.cos(a) * (R - 46), c + Math.sin(a) * (R - 46)); g.stroke(); }
  const a = Math.PI * (0.9 + 0.35 * k); g.lineWidth = 9; g.strokeStyle = "#e8242c"; g.lineCap = "round"; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a) * (R - 30), c + Math.sin(a) * (R - 30)); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(c, c, 12, 0, TAU); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.beginPath(); g.arc(c, c, R, 0, TAU); g.stroke();
}));
/** THE PIE (S x S, the circle inscribed): slice = false: the cream "body" 80 % with crumb-dots + a little body pictogram, the
 *  wedge hole dark; slice = true: ONLY the pink 20 % wedge with a tiny brain (drawn at the same coordinates). PIE_A0/PIE_A1 =
 *  the slice's angles (canvas, y down). */
export const PIE_S = 2048;
export const PIE_MID = Math.PI / 3;                                                  // the slice points down-right (canvas y down)
export const PIE_A0 = PIE_MID - 0.5 * (TAU * 0.2), PIE_A1 = PIE_MID + 0.5 * (TAU * 0.2);
export const pieTex = (slice: boolean) => clampT(ctex(`hg_pie${slice ? 1 : 0}`, PIE_S, PIE_S, (g) => {
  const S = PIE_S, c = S / 2, R = S / 2 - 6;
  if (!slice) {
    g.fillStyle = "#3a2a2a"; g.fillRect(0, 0, S, S);
    g.save(); g.beginPath(); g.moveTo(c, c); g.arc(c, c, R, PIE_A1, PIE_A0 + TAU); g.closePath(); g.clip();
    const gr = g.createRadialGradient(c - R * 0.3, c - R * 0.3, R * 0.1, c, c, R); gr.addColorStop(0, "#fff4d8"); gr.addColorStop(1, "#f0d8a8");
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
    // pie crust rim
    g.lineWidth = R * 0.11; g.strokeStyle = "#d89a4a"; g.beginPath(); g.arc(c, c, R - R * 0.055, 0, TAU); g.stroke();
    for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; g.fillStyle = "#b8742a"; g.beginPath(); g.ellipse(c + Math.cos(a) * (R - R * 0.055), c + Math.sin(a) * (R - R * 0.055), R * 0.02, R * 0.045, a, 0, TAU); g.fill(); }
    // a little body pictogram (a bean figure) in the big part: "the body"
    const bx = c - R * 0.42, by = c + R * 0.05, s = R * 0.36;
    g.fillStyle = "#c8b080"; g.strokeStyle = INK; g.lineWidth = s * 0.06;
    g.beginPath(); g.arc(bx, by - s * 0.55, s * 0.26, 0, TAU); g.fill(); g.stroke();
    rr(g, bx - s * 0.3, by - s * 0.22, bx + s * 0.3, by + s * 0.55, s * 0.18); g.fill(); g.stroke();
    // little sugar cubes scattered on the body part
    for (let i = 0; i < 9; i++) { const a = PIE_A1 + 0.3 + (TAU * 0.8 - 0.6) * rnd(11, i), r = R * (0.35 + 0.45 * rnd(13, i)), x = c + Math.cos(a) * r, y = c + Math.sin(a) * r, q = R * 0.055; if (Math.hypot(x - bx, y - by) < s * 0.8) continue; g.save(); g.translate(x, y); g.rotate(rnd(15, i)); g.fillStyle = "#ffffff"; g.fillRect(-q, -q, 2 * q, 2 * q); g.lineWidth = q * 0.2; g.strokeStyle = INK; g.strokeRect(-q, -q, 2 * q, 2 * q); g.restore(); }
    g.restore();
    // the wedge hole (dark, an inner shadow)
    g.save(); g.beginPath(); g.moveTo(c, c); g.arc(c, c, R, PIE_A0, PIE_A1); g.closePath();
    g.fillStyle = "#2a1a1e"; g.fill(); g.restore();
    g.lineWidth = R * 0.025; g.strokeStyle = INK; g.beginPath(); g.arc(c, c, R, 0, TAU); g.stroke();
    g.beginPath(); g.moveTo(c + Math.cos(PIE_A0) * R, c + Math.sin(PIE_A0) * R); g.lineTo(c, c); g.lineTo(c + Math.cos(PIE_A1) * R, c + Math.sin(PIE_A1) * R); g.stroke();
  } else {
    g.clearRect(0, 0, S, S);
    g.save(); g.beginPath(); g.moveTo(c, c); g.arc(c, c, R, PIE_A0, PIE_A1); g.closePath(); g.clip();
    const mx = c + Math.cos(PIE_MID) * R * 0.5, my = c + Math.sin(PIE_MID) * R * 0.5, gr = g.createRadialGradient(mx, my - R * 0.1, R * 0.05, mx, my, R * 0.7); gr.addColorStop(0, "#ffd0e4"); gr.addColorStop(1, "#ff6aa8");
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
    g.lineWidth = R * 0.11; g.strokeStyle = "#e84a8a"; g.beginPath(); g.arc(c, c, R - R * 0.055, 0, TAU); g.stroke();
    brainIcon(g, c + Math.cos(PIE_MID) * R * 0.6, c + Math.sin(PIE_MID) * R * 0.6, R * 0.15);
    g.restore();
    g.lineWidth = R * 0.03; g.strokeStyle = INK; g.lineJoin = "round"; g.beginPath(); g.moveTo(c, c); g.arc(c, c, R - R * 0.012, PIE_A0, PIE_A1); g.closePath(); g.stroke();
  }
}));
export const BADGE_W = 1024, BADGE_H = 720;
/** the "20 %" badge: a pink starburst with a big white "20%" (ink outline) */
export const badgeTex = () => clampT(ctex("hg_badge20", BADGE_W, BADGE_H, (g) => {
  const W = BADGE_W, H = BADGE_H, cx = W / 2, cy = H / 2, n = 16;
  g.clearRect(0, 0, W, H);
  g.beginPath();
  for (let i = 0; i <= 2 * n; i++) { const a = (i / (2 * n)) * TAU, r = i % 2 ? 0.8 : 1; const x = cx + Math.cos(a) * (W / 2 - 14) * r, y = cy + Math.sin(a) * (H / 2 - 14) * r; if (i) g.lineTo(x, y); else g.moveTo(x, y); }
  g.closePath(); g.fillStyle = "#ff4a9a"; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
  word(g, "20%", cx, cy + 10, 400, "#ffffff", { maxW: W * 0.7, ink: 26, shadow: "rgba(90,0,40,0.4)", hi: "#fff0f6" });
}));
export const LABEL_W = 512, LABEL_H = 400;
/** a STRESS bottle label: cream paper, a red lightning bolt, "STRESS" big (no brand) */
export const stressLabelTex = () => clampT(ctex("hg_stresslabel", LABEL_W, LABEL_H, (g) => {
  const W = LABEL_W, H = LABEL_H;
  g.fillStyle = STRESS_PAL.label; g.fillRect(0, 0, W, H);
  g.lineWidth = 10; g.strokeStyle = "#8a4a2a"; g.strokeRect(18, 18, W - 36, H - 36);
  bolt(g, W / 2, H * 0.32, H * 0.36, "#ff7a1a", 8);
  word(g, "STRESS", W / 2, H * 0.72, 150, "#c8241e", { maxW: W - 60, ink: 8 });
}));
export const SIGN_W = 2048, SIGN_H = 600;
/** the big STRESS header sign over the shelf: dark wood, cream panel, "STRESS" huge, lightning bolts at both ends */
export const stressSignTex = () => clampT(ctex("hg_stresssign", SIGN_W, SIGN_H, (g) => {
  const W = SIGN_W, H = SIGN_H;
  g.fillStyle = "#5a3220"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(30,12,6,${0.15 + 0.15 * rnd(1, i)})`; g.fillRect(0, (i / 26) * H, W, 3); }
  fillRR(g, 40, 40, W - 40, H - 40, 50, lg(g, 0, 0, 0, H, ["#fff2c0", STRESS_PAL.label, "#f0d080"]), 14);
  for (const sx of [-1, 1]) bolt(g, W / 2 + sx * (W / 2 - 190), H / 2, H * 0.62, "#ff7a1a", 14);
  word(g, "STRESS", W / 2, H * 0.54, 420, "#d8241e", { maxW: W - 560, ink: 26, shadow: "rgba(90,30,0,0.35)", hi: "#ff6a4a" });
}));
/** the pipe's exit plate: a big orange arrow pointing screen-left + a little BEAN-head pictogram */
export const exitPlateTex = () => clampT(ctex("hg_exitplate", 768, 384, (g) => {
  const W = 768, H = 384;
  fillRR(g, 10, 10, W - 10, H - 10, 40, "#f6ead0", 14);
  g.fillStyle = STRESS_PAL.flow; g.strokeStyle = INK; g.lineWidth = 12; g.lineJoin = "round";
  g.beginPath(); g.moveTo(60, H / 2); g.lineTo(230, 70); g.lineTo(230, 140); g.lineTo(430, 140); g.lineTo(430, 244); g.lineTo(230, 244); g.lineTo(230, 314); g.closePath(); g.fill(); g.stroke();
  // BEAN's head: a peach bean with brown hair, two dots, a frown
  const hx = 590, hy = H / 2 + 10;
  g.fillStyle = "#ffd6b0"; g.beginPath(); g.ellipse(hx, hy, 95, 110, 0, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#6a3a1e"; g.beginPath(); g.ellipse(hx, hy - 75, 100, 52, 0, Math.PI, TAU); g.fill(); g.stroke();
  g.fillStyle = INK; for (const sd of [-1, 1]) { g.beginPath(); g.arc(hx + sd * 34, hy, 11, 0, TAU); g.fill(); g.lineWidth = 9; g.beginPath(); g.moveTo(hx + sd * 58, hy - 34); g.lineTo(hx + sd * 14, hy - 22); g.stroke(); }
  g.lineWidth = 9; g.beginPath(); g.arc(hx, hy + 62, 26, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
}));
// ============================================================ lab
export const BOARD_TW = 2048, BOARD_TH = 838;
const digitCard = (g: G, x: number, y: number, w: number, h: number, d: string, part: "top" | "bot" | "all") => {
  g.save();
  rr(g, x, y, x + w, y + h, w * 0.12); g.clip();
  g.beginPath(); if (part === "top") g.rect(x, y, w, h / 2); else if (part === "bot") g.rect(x, y + h / 2, w, h / 2); else g.rect(x, y, w, h); g.clip();
  g.fillStyle = lg(g, 0, y, 0, y + h, ["#3a3442", "#2a2430", "#1e1a24"]); g.fillRect(x, y, w, h);
  g.font = `900 ${Math.round(h * 0.9)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff6e0";
  g.fillText(d, x + w / 2, y + h * 0.53, w * 0.9);
  g.restore();
};
/** the BOARD face: cork in a wooden frame. LEFT: "HUNGER" + a horizontal gauge tube (a stomach bulb at the left, a fork + knife
 *  at the hot end) filled to `hunger` 0..1. RIGHT: "PINS" + a pin icon + the 2-digit FLIP counter at value c (continuous 0..51:
 *  the ones flap is mid-flip at frac(c)). */
export const drawBoard = (g: G, hunger: number, c: number) => {
  const W = BOARD_TW, H = BOARD_TH;
  // frame + cork
  g.fillStyle = "#8a5a32"; g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(255,220,170,0.25)"; g.fillRect(0, 0, W, 10); g.fillStyle = "rgba(40,16,4,0.3)"; g.fillRect(0, H - 10, W, 10);
  const F = 46;
  g.fillStyle = "#d6a868"; g.fillRect(F, F, W - 2 * F, H - 2 * F);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(1, i) > 0.5 ? "120,70,30" : "250,220,170"},${0.18 + 0.2 * rnd(2, i)})`; g.fillRect(F + rnd(3, i) * (W - 2 * F), F + rnd(4, i) * (H - 2 * F), 3 + 5 * rnd(5, i), 3 + 4 * rnd(6, i)); }
  g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(F, F, W - 2 * F, H - 2 * F); g.strokeRect(4, 4, W - 8, H - 8);
  // a divider (a strip of washi tape)
  g.fillStyle = "rgba(255,240,220,0.8)"; g.fillRect(W / 2 - 14, F + 30, 28, H - 2 * F - 60);
  // ---- LEFT: HUNGER ----
  const lx0 = F + 60, lx1 = W / 2 - 60;
  fillRR(g, lx0, F + 34, lx1, F + 214, 30, "#fff6e4", 8);
  word(g, "HUNGER", (lx0 + lx1) / 2, F + 128, 150, "#e8382e", { maxW: lx1 - lx0 - 60, ink: 10 });
  const ty = H * 0.67, tr = 64, bxx = lx0 + 110, tx1 = lx1 - 150;
  // the tube (glass, a scale), the bulb = a cartoon stomach
  fillRR(g, bxx, ty - tr * 0.62, tx1, ty + tr * 0.62, tr * 0.62, "#f4f0ec", 10);
  const lev = bxx + (tx1 - bxx) * Math.max(0.05, Math.min(1, hunger));
  const fill = lg(g, bxx, 0, tx1, 0, ["#ffc83a", "#ff7a1a", "#e8241e"]);
  fillRR(g, bxx, ty - tr * 0.4, lev, ty + tr * 0.4, tr * 0.4, fill);
  g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(bxx + 10, ty - tr * 0.36, Math.max(0, lev - bxx - 20), tr * 0.14);
  for (let k = 1; k < 10; k++) { const x = bxx + (tx1 - bxx) * (k / 10); g.lineWidth = k % 5 ? 5 : 9; g.strokeStyle = INK; g.beginPath(); g.moveTo(x, ty + tr * 0.62); g.lineTo(x, ty + tr * (k % 5 ? 0.95 : 1.15)); g.stroke(); }
  // the stomach bulb
  g.save(); g.translate(bxx - 20, ty);
  g.fillStyle = hunger > 0.5 ? "#ff8a7a" : "#ffb0a0"; g.strokeStyle = INK; g.lineWidth = 10;
  g.beginPath(); g.moveTo(-30, -tr * 1.25); g.bezierCurveTo(60, -tr * 1.3, 80, -tr * 0.3, 40, tr * 0.2); g.bezierCurveTo(10, tr * 1.2, -100, tr * 1.3, -110, tr * 0.4); g.bezierCurveTo(-115, -tr * 0.1, -60, tr * 0.1, -50, -tr * 0.5); g.closePath(); g.fill(); g.stroke();
  // its face: grumpy as the hunger climbs
  g.fillStyle = INK; g.beginPath(); g.arc(-50, -4, 9, 0, TAU); g.arc(-12, -10, 9, 0, TAU); g.fill();
  g.lineWidth = 7; g.beginPath(); g.moveTo(-64, -26 + 10 * hunger); g.lineTo(-38, -18); g.moveTo(-24, -30); g.lineTo(2, -32 + 10 * hunger); g.stroke();
  g.beginPath(); g.arc(-30, 34, 18, Math.PI * (1.1 + 0.0 * hunger), Math.PI * 1.9); g.stroke();
  g.restore();
  // fork + knife at the hot end
  g.save(); g.translate(tx1 + 80, ty); g.strokeStyle = INK; g.fillStyle = "#e4e8f0"; g.lineWidth = 8;
  rr(g, -46, -10, -26, 110, 10); g.fill(); g.stroke();
  for (let k = 0; k < 4; k++) { rr(g, -62 + k * 12, -110, -54 + k * 12, -30, 4); g.fill(); g.stroke(); }
  rr(g, -62, -40, -18, -10, 8); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(20, 110); g.lineTo(20, -110); g.quadraticCurveTo(58, -80, 50, 10); g.lineTo(34, 10); g.lineTo(34, 110); g.closePath(); g.fill(); g.stroke();
  g.restore();
  // ---- RIGHT: PINS + the flip counter ----
  const rx0 = W / 2 + 60, rx1 = W - F - 60;
  fillRR(g, rx0, F + 34, rx1, F + 214, 30, "#fff6e4", 8);
  word(g, "PINS", (rx0 + rx1) / 2 + 70, F + 128, 150, "#2a62c8", { maxW: rx1 - rx0 - 260, ink: 10 });
  // a pin icon left of "PINS"
  g.save(); g.lineCap = "round"; g.strokeStyle = "#9aa0aa"; g.lineWidth = 12; g.beginPath(); g.moveTo(rx0 + 90, F + 190); g.lineTo(rx0 + 170, F + 90); g.stroke();
  g.fillStyle = FELT_PAL.pin; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(rx0 + 175, F + 84, 34, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(rx0 + 164, F + 72, 10, 0, TAU); g.fill(); g.restore();
  // the counter housing
  const cw = 250, ch = 400, gap = 34, cx = (rx0 + rx1) / 2, cy0 = F + 262;
  fillRR(g, cx - cw - gap / 2 - 36, cy0 - 26, cx + cw + gap / 2 + 36, cy0 + ch + 26, 36, "#4a4250", 10);
  const v = Math.max(0, Math.min(PINS_MAX, c)), n0 = Math.floor(v + 1e-6), ph = v - n0, n1 = Math.min(PINS_MAX, n0 + 1);
  const D = (n: number) => [String(Math.floor(n / 10) % 10), String(n % 10)];
  const d0 = D(n0), d1 = D(n1);
  for (let k = 0; k < 2; k++) {
    const x = cx + (k === 0 ? -cw - gap / 2 : gap / 2), y = cy0;
    const flips = d0[k] !== d1[k] && ph > 0.001;
    if (!flips) digitCard(g, x, y, cw, ch, d0[k], "all");
    else {
      // a flap mid-flip: the new top behind, the old bottom below; the flap (old top falling, then new bottom landing)
      digitCard(g, x, y, cw, ch, d1[k], "top"); digitCard(g, x, y, cw, ch, d0[k], "bot");
      const s = Math.cos(ph * Math.PI);
      g.save();
      if (s > 0) { g.translate(0, y + ch / 2); g.scale(1, s); g.translate(0, -(y + ch / 2)); digitCard(g, x, y, cw, ch, d0[k], "top"); }
      else { g.translate(0, y + ch / 2); g.scale(1, -s); g.translate(0, -(y + ch / 2)); digitCard(g, x, y, cw, ch, d1[k], "bot"); }
      g.restore();
      g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(x, y + ch / 2 - 3, cw, 6);
    }
    g.fillStyle = "#14101a"; g.fillRect(x, y + ch / 2 - 4, cw, 8);
    g.lineWidth = 8; g.strokeStyle = INK; rr(g, x, y, x + cw, y + ch, cw * 0.12); g.stroke();
    // hinge pins
    g.fillStyle = "#9aa0aa"; g.fillRect(x - 10, y + ch / 2 - 12, 12, 24); g.fillRect(x + cw - 2, y + ch / 2 - 12, 12, 24);
  }
  // push-pins in the board corners (candy heads)
  const pp: [number, number, string][] = [[F + 26, F + 26, "#ffd23a"], [W - F - 26, F + 26, FELT_PAL.pin], [F + 26, H - F - 26, FELT_PAL.pin], [W - F - 26, H - F - 26, "#ffd23a"]];
  for (const [x, y, col] of pp) { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 18, 0, TAU); g.fill(); g.stroke(); }
};
/** the notepad on the lab table (lines + a doodled heart, no words) */
export const notepadTex = () => clampT(ctex("hg_notepad", 384, 512, (g) => {
  g.fillStyle = "#fff8d8"; g.fillRect(0, 0, 384, 512);
  g.fillStyle = "#e8584a"; g.fillRect(0, 0, 384, 46);
  for (let y = 90; y < 500; y += 34) { g.fillStyle = "rgba(90,140,220,0.5)"; g.fillRect(24, y, 336, 3); }
  g.strokeStyle = "rgba(40,30,60,0.7)"; g.lineWidth = 5; g.lineCap = "round";
  for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(40, 112 + k * 68); for (let x = 40; x < 300 - 30 * rnd(3, k); x += 18) g.lineTo(x, 110 + k * 68 + 6 * Math.sin(x * 0.2 + k)); g.stroke(); }
  g.strokeStyle = "#e8382e"; g.lineWidth = 7; g.beginPath(); g.moveTo(300, 440); g.bezierCurveTo(250, 400, 280, 360, 300, 390); g.bezierCurveTo(320, 360, 350, 400, 300, 440); g.stroke();
}));
