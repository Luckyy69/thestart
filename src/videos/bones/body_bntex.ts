// OWNER: agent b (interior / props). The painted Canvas2D faces of "Bones"'s gag machines (body.ts builds the meshes). Static ones are
// cached (ctex); the changing ones draw into a DynTex that redraws ONLY when its content key changes.
//   drawDeadPlate  THE "DEAD ROCK" PLATE: a sunny gold rim, a cream plate, TWO lines "DEAD" / "ROCK" in fat plum capitals, + THE RED MARKER X
//                  (glyph drawCross, deadAt.s1 / s2).
//   drawPlan       THE RENOVATION PLAN: a blueprint-blue board with a white grid, the cream header strip "RENOVATION" / "PLAN", and THE BONE
//                  BUDDY OUTLINE (T-shirt + shorts; 8 blocks: shoes, 2 legs, shorts, shirt, 2 sleeves, head; NO ribs, NO pelvis, NO knobs)
//                  filling grey -> fresh white block by block with a soft squish, + the finished glow.
//   drawCounter    THE YEARS COUNTER face: two cream FLIP-DIGIT windows (split-flap: the top flap falls on each step) over a "YEARS" strip.
//   drawSky        THE SUN WINDOW's round sky: noon blue (a warm low band, two soft clouds, a round cartoon sun) / night navy (stars, a crescent
//                  moon) by dayAt (night blend, sun + moon arcs).
//   xrayTex        THE X-RAY POSTER: dark navy, the bone buddy chest-up drawn in glowing blue lines (round skull + BIG CUTE EYES + smile +
//                  T-shirt; NO ribs), a little film-corner mark.
// The ONLY words: "DEAD" / "ROCK", "RENOVATION" / "PLAN", the digits "0".."9" (+ "1" "0"), "YEARS".
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { BN_PAL } from "./story";
import { drawCross } from "./glyph";

type G = CanvasRenderingContext2D;
export const INK = BN_PAL.ink;
const FONT = "'Inter Display', Inter, 'Liberation Sans', Arial, sans-serif";
const TAU = Math.PI * 2;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const mixHex = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), cl(u)).getHexString();
export const clampTex = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
const disc = (g: G, x: number, y: number, r: number, fill: string | CanvasGradient, lw = 0, stroke = INK) => {
  g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = fill; g.fill(); if (lw > 0) { g.lineWidth = lw; g.strokeStyle = stroke; g.stroke(); }
};

/** a canvas texture that redraws only when its key changes */
export class DynTex {
  cv: HTMLCanvasElement; g: G; tex: THREE.CanvasTexture; private key = "";
  constructor(public w: number, public h: number) {
    this.cv = document.createElement("canvas"); this.cv.width = w; this.cv.height = h; this.g = this.cv.getContext("2d")!;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; clampTex(this.tex);
  }
  draw(key: string, fn: (g: G) => void) {
    if (key === this.key) return;
    this.key = key; this.g.clearRect(0, 0, this.w, this.h); fn(this.g); this.tex.needsUpdate = true;
  }
}

/** bold capitals centred on (cx, cy) with CAP HEIGHT cap px, horizontally condensed (>= minCond) to fit maxW */
export const capsText = (g: G, text: string, cx: number, cy: number, cap: number, maxW: number, fill: string, o: { minCond?: number; stroke?: number; sc?: string } = {}) => {
  let px = cap / 0.727;
  const minCond = o.minCond ?? 0.6;
  g.save(); g.font = `900 ${px}px ${FONT}`;
  let tw = g.measureText(text).width, cond = Math.min(1, maxW / tw);
  if (cond < minCond) { px *= cond / minCond; cond = minCond; g.font = `900 ${px}px ${FONT}`; tw = g.measureText(text).width; }
  g.translate(cx, cy); g.scale(cond, 1); g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
  if (o.stroke) { g.lineWidth = o.stroke / cond; g.strokeStyle = o.sc ?? INK; g.strokeText(text, 0, (px * 0.727) / 2); }
  g.fillStyle = fill; g.fillText(text, 0, (px * 0.727) / 2);
  g.restore();
};

// ======================================== THE "DEAD ROCK" PLATE ========================================
/** W x H px: a gold rim, a cream plate, "DEAD" / "ROCK" (cap capFrac x H each), the red marker X (s1, s2 0..1) */
export const drawDeadPlate = (g: G, W: number, H: number, s1: number, s2: number) => {
  const lw = Math.max(6, H * 0.03), rim = H * 0.065;
  g.save(); g.lineJoin = "round";
  rr(g, lw / 2, lw / 2, W - lw, H - lw, H * 0.12); g.fillStyle = BN_PAL.plateRim; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  const ix = rim, iy = rim, iw = W - 2 * rim, ih = H - 2 * rim;
  rr(g, ix, iy, iw, ih, H * 0.08);
  const gr = g.createLinearGradient(0, iy, 0, iy + ih); gr.addColorStop(0, "#fffaf0"); gr.addColorStop(1, BN_PAL.plateBg);
  g.fillStyle = gr; g.fill(); g.lineWidth = lw * 0.7; g.stroke();
  for (const [x, y] of [[rim * 0.5, rim * 0.5], [W - rim * 0.5, rim * 0.5], [rim * 0.5, H - rim * 0.5], [W - rim * 0.5, H - rim * 0.5]]) disc(g, x, y, rim * 0.22, BN_PAL.goldDk, lw * 0.35);
  const cap = ih * 0.335;
  capsText(g, "DEAD", W / 2, iy + ih * 0.285, cap, iw * 0.92, BN_PAL.plateInk, { minCond: 0.55 });
  capsText(g, "ROCK", W / 2, iy + ih * 0.725, cap, iw * 0.92, BN_PAL.plateInk, { minCond: 0.55 });
  drawCross(g, W / 2, H / 2, iw * 1.0, ih * 1.0, s1, s2);
  g.restore();
};

// ======================================== THE RENOVATION PLAN ========================================
/** the plan's 8 blocks (fill order = PLAN_BLOCKS order): 0 shoes, 1 left leg, 2 right leg, 3 shorts, 4 shirt, 5 left sleeve, 6 right
 *  sleeve, 7 head. Each: a path builder in board px (1024 board) + its centre (for the squish). */
type Blk = { c: [number, number]; path: (g: G) => void };
const P_CX = 512;
const BLOCKS: Blk[] = [
  { c: [P_CX, 948], path: (g) => { g.beginPath(); g.ellipse(P_CX - 58, 948, 50, 26, 0, 0, TAU); g.moveTo(P_CX + 58 + 50, 948); g.ellipse(P_CX + 58, 948, 50, 26, 0, 0, TAU); } },
  { c: [P_CX - 50, 868], path: (g) => rr(g, P_CX - 84, 812, 64, 126, 30) },
  { c: [P_CX + 50, 868], path: (g) => rr(g, P_CX + 20, 812, 64, 126, 30) },
  { c: [P_CX, 784], path: (g) => { g.beginPath(); g.moveTo(P_CX - 118, 740); g.lineTo(P_CX + 118, 740); g.lineTo(P_CX + 126, 826); g.quadraticCurveTo(P_CX + 126, 836, P_CX + 112, 836); g.lineTo(P_CX + 14, 836); g.lineTo(P_CX, 806); g.lineTo(P_CX - 14, 836); g.lineTo(P_CX - 112, 836); g.quadraticCurveTo(P_CX - 126, 836, P_CX - 126, 826); g.closePath(); } },
  { c: [P_CX, 650], path: (g) => { g.beginPath(); g.moveTo(P_CX - 112, 566); g.quadraticCurveTo(P_CX - 60, 548, P_CX - 34, 550); g.quadraticCurveTo(P_CX, 578, P_CX + 34, 550); g.quadraticCurveTo(P_CX + 60, 548, P_CX + 112, 566); g.lineTo(P_CX + 120, 748); g.lineTo(P_CX - 120, 748); g.closePath(); } },
  { c: [P_CX - 168, 640], path: (g) => { g.save(); g.translate(P_CX - 104, 572); g.rotate(0.5); rr(g, -32, -6, 64, 150, 30); g.moveTo(30, 162); g.arc(0, 162, 30, 0, TAU); g.restore(); } },
  { c: [P_CX + 168, 640], path: (g) => { g.save(); g.translate(P_CX + 104, 572); g.rotate(-0.5); rr(g, -32, -6, 64, 150, 30); g.moveTo(30, 162); g.arc(0, 162, 30, 0, TAU); g.restore(); } },
  { c: [P_CX, 458], path: (g) => { g.beginPath(); g.ellipse(P_CX, 458, 104, 96, 0, 0, TAU); } },
];
/** the head's face (big cute eyes + shine, a smile with a simple tooth line, rosy cheeks); k = 0 line-art (unfilled), 1 = full */
const planFace = (g: G, k: number) => {
  const y = 458;
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  for (const s of [-1, 1]) {
    g.beginPath(); g.ellipse(P_CX + s * 40, y - 6, 24, 30, 0, 0, TAU);
    g.fillStyle = mixHex("#46506c", BN_PAL.buddyEye, k); g.fill();
    disc(g, P_CX + s * 40 + 8, y - 16, 9, "#ffffff");
    disc(g, P_CX + s * 40 - 7, y + 6, 4, "#ffffff");
    if (k > 0.05) { g.globalAlpha = 0.55 * k; disc(g, P_CX + s * 70, y + 34, 14, BN_PAL.cheek); g.globalAlpha = 1; }
  }
  g.beginPath(); g.moveTo(P_CX - 38, y + 38); g.quadraticCurveTo(P_CX, y + 74, P_CX + 38, y + 38); g.closePath();
  g.fillStyle = mixHex("#c8d2e4", "#ffffff", k); g.fill(); g.lineWidth = 6; g.strokeStyle = mixHex("#ffffff", INK, k); g.stroke();
  g.beginPath(); for (const x of [-13, 13]) { g.moveTo(P_CX + x, y + 42); g.lineTo(P_CX + x, y + 52 + (x ? 0 : 0)); } g.lineWidth = 4; g.stroke();
  g.restore();
};
/** draw THE PLAN board (S = 1024 square): fills[8] 0..1, glow 0..1 */
export const drawPlan = (g: G, S: number, fills: number[], glow: number) => {
  g.save(); g.scale(S / 1024, S / 1024);
  // board
  g.fillStyle = BN_PAL.planBoard; g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = BN_PAL.planGrid; g.lineWidth = 3;
  for (let i = 1; i < 16; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 1024); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(1024, i * 64); g.stroke(); }
  g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 5; g.strokeRect(26, 26, 972, 972);
  g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, 1010, 1010);
  // header strip "RENOVATION" / "PLAN"
  rr(g, 44, 40, 936, 300, 30); g.fillStyle = BN_PAL.plateBg; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  capsText(g, "RENOVATION", 512, 118, 112, 880, BN_PAL.plateInk, { minCond: 0.6 });
  capsText(g, "PLAN", 512, 262, 112, 880, BN_PAL.plateInk, { minCond: 0.6 });
  // blueprint dimension marks (no words): a height bracket + ticks
  g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = 5; g.lineCap = "round";
  g.beginPath(); g.moveTo(820, 364); g.lineTo(820, 972); g.moveTo(800, 364); g.lineTo(840, 364); g.moveTo(800, 972); g.lineTo(840, 972); g.stroke();
  for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(820, 364 + i * 76); g.lineTo(834, 364 + i * 76); g.stroke(); }
  g.beginPath(); g.moveTo(130, 600); g.quadraticCurveTo(170, 560, 210, 600); g.quadraticCurveTo(250, 640, 290, 600); g.stroke();
  g.beginPath(); g.moveTo(130, 660); g.lineTo(250, 660); g.stroke();
  // the glow behind the finished outline
  if (glow > 0.01) {
    g.save(); g.shadowColor = `rgba(255,255,240,${0.95 * cl(glow)})`; g.shadowBlur = 60; g.fillStyle = "rgba(255,255,255,0.01)";
    for (const b of BLOCKS) { b.path(g); g.fillStyle = `rgba(255,255,255,${0.35 * cl(glow)})`; g.fill(); }
    g.restore();
  }
  // the blocks
  BLOCKS.forEach((b, i) => {
    const u = cl(fills[i] ?? 0), sq = Math.sin(Math.PI * u) * (u < 1 ? 1 : 0);
    g.save(); g.translate(b.c[0], b.c[1]); g.scale(1 + 0.1 * sq, 1 - 0.07 * sq); g.translate(-b.c[0], -b.c[1]);
    b.path(g); g.fillStyle = mixHex(BN_PAL.planOld, BN_PAL.planNew, u); g.fill();
    g.lineJoin = "round";
    if (u < 0.5) { g.setLineDash([16, 12]); g.lineWidth = 6; g.strokeStyle = "#ffffff"; g.stroke(); g.setLineDash([]); }
    else { g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
    if (i === 7) planFace(g, u);
    if (i === 4 && u > 0.02) { // the shirt's little star print
      g.globalAlpha = u; g.beginPath();
      for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 14 : 32; g.lineTo(P_CX + Math.cos(a) * r, 650 + Math.sin(a) * r); }
      g.closePath(); g.fillStyle = BN_PAL.buddyShirt; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.globalAlpha = 1;
    }
    g.restore();
  });
  g.restore();
};

// ======================================== THE YEARS COUNTER ========================================
const DIG_W = 300, DIG_H = 330;
/** one split-flap window at (x, y) (top-left), DIG_W x DIG_H: showing `cur` with the top flap falling to `nxt` by fr 0..1 */
const flapWin = (g: G, x: number, y: number, cur: string, nxt: string, fr: number) => {
  const W = DIG_W, H = DIG_H, hy = y + H / 2;
  const face = (ch: string, half: "top" | "bot", sy = 1) => {
    g.save();
    g.beginPath(); if (half === "top") g.rect(x, y, W, H / 2); else g.rect(x, hy, W, H / 2); g.clip();
    g.translate(0, hy); g.scale(1, sy); g.translate(0, -hy);
    rr(g, x + 6, y + 6, W - 12, H - 12, 34); g.fillStyle = half === "top" ? "#fffaf0" : BN_PAL.digitBg; g.fill();
    if (ch) capsText(g, ch, x + W / 2, y + H / 2 + 4, 232, W - 40, BN_PAL.digit, { minCond: 0.7 });
    g.restore();
  };
  rr(g, x, y, W, H, 40); g.fillStyle = BN_PAL.counterDk; g.fill();
  if (fr <= 0.001 || cur === nxt) { face(cur, "top"); face(cur, "bot"); }
  else {
    face(nxt, "top"); face(cur, "bot");
    const c = Math.cos(Math.PI * fr);
    if (c > 0) face(cur, "top", c); else face(nxt, "bot", -c);
  }
  // the hinge line + side pins
  g.strokeStyle = BN_PAL.counterDk; g.lineWidth = 8; g.beginPath(); g.moveTo(x + 6, hy); g.lineTo(x + W - 6, hy); g.stroke();
  for (const sx of [x + 4, x + W - 4]) disc(g, sx, hy, 10, "#8a8a9a", 4);
  rr(g, x, y, W, H, 40); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
};
/** draw THE YEARS COUNTER face (W x H px, ~1024 x 640): value v (0..10 float) */
export const drawCounter = (g: G, W: number, H: number, v: number) => {
  g.save(); g.scale(W / 1024, H / 640);
  rr(g, 8, 8, 1008, 624, 60); g.fillStyle = BN_PAL.counter; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  rr(g, 30, 30, 964, 580, 46); g.lineWidth = 6; g.strokeStyle = "rgba(255,255,255,0.12)"; g.stroke();
  const n = Math.min(10, Math.floor(v + 1e-6)), fr = n >= 10 ? 0 : v - n;
  const str = (k: number) => (k >= 10 ? ["1", "0"] : ["", String(k)]);
  const a = str(n), b = str(Math.min(10, n + 1));
  flapWin(g, 512 - DIG_W - 14, 44, a[0], b[0], a[0] === b[0] ? 0 : fr);
  flapWin(g, 512 + 14, 44, a[1], b[1], fr);
  // the YEARS strip
  rr(g, 120, 410, 784, 196, 34); g.fillStyle = BN_PAL.digitBg; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  capsText(g, "YEARS", 512, 508, 128, 720, BN_PAL.digit, { minCond: 0.7 });
  // four corner bolts
  for (const [x, y] of [[44, 44], [980, 44], [44, 596], [980, 596]]) disc(g, x, y, 12, "#6a6a7a", 4);
  g.restore();
};

// ======================================== THE SUN WINDOW's SKY ========================================
/** draw the round sky (S x S px; the window frame (a's) covers the rim): night 0..1, sunA / moonA (rad; 0 = top centre) */
export const drawSky = (g: G, S: number, night: number, sunA: number, moonA: number) => {
  const c = S / 2, R = S / 2;
  g.save(); g.beginPath(); g.arc(c, c, R, 0, TAU); g.clip();
  const day = g.createLinearGradient(0, 0, 0, S); day.addColorStop(0, "#5ab4ff"); day.addColorStop(0.55, BN_PAL.winDay); day.addColorStop(1, BN_PAL.winDayLow);
  g.fillStyle = day; g.fillRect(0, 0, S, S);
  // day clouds
  g.globalAlpha = 1 - night;
  for (const [x, y, r] of [[0.28, 0.62, 0.09], [0.72, 0.7, 0.075]]) for (let k = 0; k < 3; k++) disc(g, S * (x + (k - 1) * r * 0.95), S * (y - (k === 1 ? r * 0.5 : 0)), S * r * (k === 1 ? 1.15 : 0.85), "#ffffff");
  g.globalAlpha = night;
  const nt = g.createLinearGradient(0, 0, 0, S); nt.addColorStop(0, "#141c52"); nt.addColorStop(0.6, BN_PAL.winNight); nt.addColorStop(1, BN_PAL.winNightLow);
  g.fillStyle = nt; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 18; i++) {
    const x = S * (0.12 + 0.76 * hs(i, 1)), y = S * (0.1 + 0.6 * hs(i, 2)), r = S * (0.006 + 0.008 * hs(i, 3));
    g.fillStyle = BN_PAL.winStar; g.beginPath();
    for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4, rk = k % 2 ? r * 0.45 : r * 1.8; g.lineTo(x + Math.cos(a) * rk, y + Math.sin(a) * rk); }
    g.closePath(); g.fill();
  }
  g.globalAlpha = 1;
  const arcPt = (a: number): [number, number] => [c + Math.sin(a) * R * 0.62, c + (0.22 - Math.cos(a) * 0.62) * R];
  // THE SUN
  if (Math.abs(sunA) < Math.PI * 0.8) {
    const [x, y] = arcPt(sunA), r = R * 0.2;
    const gl = g.createRadialGradient(x, y, r * 0.8, x, y, r * 2.6); gl.addColorStop(0, "rgba(255,240,170,0.8)"); gl.addColorStop(1, "rgba(255,240,170,0)");
    g.fillStyle = gl; g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
    disc(g, x, y, r, "#ffe25a", S * 0.012); disc(g, x - r * 0.3, y - r * 0.3, r * 0.35, "rgba(255,255,255,0.55)");
  }
  // THE MOON (a crescent)
  if (Math.abs(moonA) < Math.PI * 0.8) {
    const [x, y] = arcPt(moonA), r = R * 0.17;
    g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.arc(x + r * 0.55, y - r * 0.2, r * 0.85, 0, TAU, true);
    g.fillStyle = BN_PAL.moon; g.fill("evenodd"); g.lineWidth = S * 0.01; g.strokeStyle = INK; g.stroke(); g.restore();
  }
  g.restore();
};

// ======================================== THE X-RAY POSTER ========================================
export const xrayTex = () => clampTex(ctex("bn_xray", 512, 672, (g) => {
  const W = 512, H = 672, gl = BN_PAL.xrayGlow;
  rr(g, 4, 4, W - 8, H - 8, 18); g.fillStyle = BN_PAL.xray; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  const vg = g.createRadialGradient(W / 2, H * 0.45, 20, W / 2, H * 0.45, W * 0.7); vg.addColorStop(0, "rgba(90,150,255,0.35)"); vg.addColorStop(1, "rgba(90,150,255,0)");
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.save(); g.shadowColor = gl; g.shadowBlur = 22; g.strokeStyle = gl; g.lineWidth = 12; g.lineCap = "round"; g.lineJoin = "round";
  const cx = W / 2, hy = 250;
  // T-shirt (shoulders + short torso + two sleeves), chest-up
  g.beginPath(); g.moveTo(cx - 150, H - 40); g.lineTo(cx - 150, 470); g.quadraticCurveTo(cx - 150, 420, cx - 95, 405); g.quadraticCurveTo(cx, 440, cx + 95, 405);
  g.quadraticCurveTo(cx + 150, 420, cx + 150, 470); g.lineTo(cx + 150, H - 40); g.stroke();
  g.beginPath(); g.moveTo(cx - 150, 470); g.lineTo(cx - 205, 560); g.moveTo(cx + 150, 470); g.lineTo(cx + 205, 560); g.stroke();
  // the round skull-head
  g.beginPath(); g.ellipse(cx, hy, 128, 118, 0, 0, TAU); g.stroke();
  g.restore();
  // big cute eyes (filled glow, dark pupils, white shine), a smile + tooth line
  for (const s of [-1, 1]) {
    g.beginPath(); g.ellipse(cx + s * 48, hy - 6, 32, 40, 0, 0, TAU); g.fillStyle = gl; g.fill();
    g.beginPath(); g.ellipse(cx + s * 48, hy + 2, 20, 26, 0, 0, TAU); g.fillStyle = "#14204a"; g.fill();
    disc(g, cx + s * 48 + 8, hy - 8, 8, "#ffffff");
  }
  g.strokeStyle = gl; g.lineWidth = 9; g.lineCap = "round";
  g.beginPath(); g.moveTo(cx - 50, hy + 54); g.quadraticCurveTo(cx, hy + 92, cx + 50, hy + 54); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 16, hy + 62); g.lineTo(cx - 16, hy + 76); g.moveTo(cx + 16, hy + 62); g.lineTo(cx + 16, hy + 76); g.stroke();
  // a film-corner mark (no words): a little round dot + an L corner
  g.strokeStyle = "rgba(160,220,255,0.7)"; g.lineWidth = 6;
  g.beginPath(); g.moveTo(40, 90); g.lineTo(40, 40); g.lineTo(90, 40); g.stroke();
  disc(g, W - 60, 60, 12, "rgba(160,220,255,0.7)");
}));
