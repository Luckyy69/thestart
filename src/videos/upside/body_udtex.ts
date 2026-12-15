// OWNER: agent b (interior / props). The painted Canvas2D pictures of "Upside Down"'s gag machines + props (body.ts / props.ts build the
// meshes). Static ones are cached by key (ctex / a module cache); the changing ones (THE SCREEN picture, the dials, the calendar pages) draw
// into a DynTex that redraws ONLY when its content key changes.
//   parkCanvas    THE PARK PICTURE: a bright painted golden-hour park (lilac -> peach sky, THE LOW SUN DISC, soft clouds, far lilac hills, a
//                 green lawn, THE BIG ROUND TREE with a clear brown trunk + its long shadow, two little ink birds, daisies). NO BEAN, no words.
//                 Which way up it is reads at a glance (the sun sits low, the trunk stands on the lawn).
//   drawScreen    THE SCREEN: cream screen + the park picture spun about the screen centre (clipped to the screen), faded in by `on`,
//                 a happy brighten by `glow`.
//   windowViewTex THE LENS WINDOW's view (square, softly blurred, brighter: it is the cinema's light source).
//   glassHiTex    the glass highlight (a white crescent + two round glints, transparent).
//   plateTex      a PLATE face (sunny rim + cream plate + condensed plum capitals: "LENS", "FLIP"). capsText as in "Stomach".
//   drawCalPageUD a tear-off calendar page with BIG ink "DAY" + numeral (the ONLY words: "DAY 1" .. "DAY 8").
//   reelTex, doilyTex, clockFaceTex, globeTex, landscapeTex, bookTex, velvetTex.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { UD_PAL } from "./story";
import { drawPlate } from "./glyph";

type G = CanvasRenderingContext2D;
export const INK = UD_PAL.ink;
const FONT = "'Inter Display', 'Inter', 'Arial Black', Arial, sans-serif";
const TAU = Math.PI * 2;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const clampTex = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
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

// ======================================== THE PARK PICTURE ========================================
const PIC: Record<string, HTMLCanvasElement> = {};
/** the painted park (W x H px), cached per size */
export const parkCanvas = (W: number, H: number): HTMLCanvasElement => {
  const key = `${W}x${H}`;
  if (PIC[key]) return PIC[key];
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const g = cv.getContext("2d")!;
  const lw = Math.max(2, H * 0.008), hz = H * 0.6;
  // sky: lilac top -> peach -> warm orange at the horizon
  const sk = g.createLinearGradient(0, 0, 0, hz);
  sk.addColorStop(0, "#9e8ad8"); sk.addColorStop(0.45, "#e8a8c0"); sk.addColorStop(0.8, "#ffbe86"); sk.addColorStop(1, "#ffd49a");
  g.fillStyle = sk; g.fillRect(0, 0, W, hz + 4);
  // THE SUN: low, screen-right, a soft glow + a bright disc
  const sx = W * 0.74, sy = hz - H * 0.075, sr = H * 0.075;
  const gl = g.createRadialGradient(sx, sy, sr * 0.6, sx, sy, sr * 4.2);
  gl.addColorStop(0, "rgba(255,240,190,0.9)"); gl.addColorStop(0.35, "rgba(255,214,150,0.45)"); gl.addColorStop(1, "rgba(255,200,140,0)");
  g.fillStyle = gl; g.fillRect(0, 0, W, hz + 4);
  disc(g, sx, sy, sr, "#fff3c0", lw * 0.8, "#e89a4a");
  // soft clouds (white puffs with a lilac underside)
  const cloud = (cx: number, cy: number, s: number) => {
    g.save();
    for (const [dx, dy, r] of [[-0.9, 0.1, 0.55], [-0.3, -0.25, 0.75], [0.4, -0.15, 0.65], [0.95, 0.12, 0.5], [0, 0.2, 0.7]]) disc(g, cx + dx * s, cy + dy * s, r * s, "rgba(255,248,250,0.92)");
    g.fillStyle = "rgba(200,170,220,0.35)"; g.fillRect(cx - 1.5 * s, cy + 0.25 * s, 3 * s, 0.5 * s);
    g.restore();
  };
  cloud(W * 0.32, H * 0.14, H * 0.06); cloud(W * 0.86, H * 0.24, H * 0.045);
  // two little ink birds
  g.strokeStyle = INK; g.lineWidth = lw; g.lineCap = "round";
  for (const [bx, by, bs] of [[0.55, 0.2, 1], [0.61, 0.26, 0.75]]) {
    const x = W * bx, y = H * by, s = H * 0.022 * bs;
    g.beginPath(); g.moveTo(x - s, y - s * 0.3); g.quadraticCurveTo(x - s * 0.45, y - s * 0.8, x, y); g.quadraticCurveTo(x + s * 0.45, y - s * 0.8, x + s, y - s * 0.3); g.stroke();
  }
  // far lilac hills + a nearer green hill
  g.beginPath(); g.moveTo(0, hz);
  for (let i = 0; i <= 24; i++) { const x = (i / 24) * W; g.lineTo(x, hz - H * (0.04 + 0.025 * Math.sin(i * 0.9) + 0.015 * Math.sin(i * 2.3))); }
  g.lineTo(W, hz + 4); g.lineTo(0, hz + 4); g.closePath(); g.fillStyle = "#a890c8"; g.fill();
  g.beginPath(); g.moveTo(0, hz + H * 0.02);
  for (let i = 0; i <= 24; i++) { const x = (i / 24) * W; g.lineTo(x, hz + H * (0.01 - 0.02 * Math.sin(i * 0.5 + 1))); }
  g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fillStyle = "#6aa850"; g.fill();
  // the lawn (front): bright green, soft mowing stripes
  const lt = hz + H * 0.03;
  const lg = g.createLinearGradient(0, lt, 0, H); lg.addColorStop(0, "#8ccc58"); lg.addColorStop(1, "#5aa848");
  g.beginPath(); g.moveTo(0, lt); g.quadraticCurveTo(W * 0.5, lt - H * 0.03, W, lt); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fillStyle = lg; g.fill();
  g.save(); g.clip();
  for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? "rgba(255,255,200,0.07)" : "rgba(40,100,40,0.06)"; g.beginPath(); g.moveTo(W * (i / 7) - W * 0.3, H); g.lineTo(W * ((i + 1) / 7) - W * 0.3, H); g.lineTo(W * 0.5 + (i - 3) * W * 0.03, lt); g.closePath(); g.fill(); }
  g.restore();
  // the tree's long shadow (away from the sun: to the left)
  const tx = W * 0.25, tb = H * 0.82;
  g.beginPath(); g.ellipse(tx - W * 0.12, tb + H * 0.01, W * 0.16, H * 0.03, 0, 0, TAU); g.fillStyle = "rgba(40,70,90,0.35)"; g.fill();
  // THE TREE: a clear brown trunk + a big round canopy
  const tw = W * 0.045;
  g.lineJoin = "round";
  g.beginPath(); g.moveTo(tx - tw * 0.6, tb); g.lineTo(tx - tw * 0.45, H * 0.5); g.lineTo(tx + tw * 0.45, H * 0.5); g.lineTo(tx + tw * 0.7, tb); g.closePath();
  g.fillStyle = "#7a4e30"; g.fill(); g.lineWidth = lw * 1.2; g.strokeStyle = INK; g.stroke();
  const cy = H * 0.36, cr = H * 0.2;
  const lobes: [number, number, number][] = [[0, 0, 1], [-0.75, 0.25, 0.62], [0.75, 0.22, 0.66], [-0.4, -0.55, 0.62], [0.45, -0.5, 0.6], [0, 0.45, 0.6]];
  g.beginPath(); for (const [dx, dy, r] of lobes) { g.moveTo(tx + dx * cr + r * cr, cy + dy * cr); g.arc(tx + dx * cr, cy + dy * cr, r * cr, 0, TAU); }
  g.lineWidth = lw * 2.4; g.strokeStyle = INK; g.stroke(); g.fillStyle = "#3e9a4a"; g.fill();
  for (const [dx, dy, r] of lobes) disc(g, tx + dx * cr + r * cr * 0.25, cy + dy * cr - r * cr * 0.25, r * cr * 0.55, "rgba(200,230,110,0.35)");
  // daisies on the lawn
  for (let i = 0; i < 16; i++) {
    const x = W * (0.05 + 0.9 * hs(i, 3)), y = lt + (H - lt) * (0.25 + 0.7 * hs(i, 7)), r = H * (0.006 + 0.004 * hs(i, 9));
    disc(g, x, y, r * 1.6, "#ffffff"); disc(g, x, y, r * 0.6, "#ffd23a");
  }
  PIC[key] = cv; return cv;
};

/** THE SCREEN (W x H px): the cream screen + the park picture rotated by rot about the centre (clipped), on 0..1 fade, glow 0..1 */
export const drawScreen = (g: G, W: number, H: number, rot: number, on: number, glow: number) => {
  g.save();
  g.fillStyle = UD_PAL.screen; g.fillRect(0, 0, W, H);
  if (on > 0.005) {
    const P = parkCanvas(W, H), m = 0.035;
    g.globalAlpha = cl(on);
    g.translate(W / 2, H / 2); g.rotate(rot);
    g.drawImage(P, -W * (0.5 - m), -H * (0.5 - m * 1.4), W * (1 - 2 * m), H * (1 - 2 * m * 1.4));
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (glow > 0.01) { g.globalAlpha = 0.18 * cl(glow); g.fillStyle = "#fff6d8"; g.fillRect(0, 0, W, H); }
    g.globalAlpha = 1;
  }
  // a soft projection vignette (darker corners, warm)
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.62);
  v.addColorStop(0, "rgba(120,60,40,0)"); v.addColorStop(1, "rgba(120,60,40,0.22)");
  g.fillStyle = v; g.fillRect(0, 0, W, H);
  g.restore();
};

/** THE LENS WINDOW's view: the park, upright, softly blurred + brighter, square (CircleGeometry UVs) */
export const windowViewTex = () => clampTex(ctex("ud_winView", 512, 512, (g) => {
  const P = parkCanvas(768, 512);
  g.filter = "blur(3px)";
  g.drawImage(P, -128, -10, 768, 532);
  g.filter = "none";
  g.fillStyle = "rgba(255,240,200,0.18)"; g.fillRect(0, 0, 512, 512);
}));
/** the glass highlight (transparent): a white crescent upper-left + two round glints */
export const glassHiTex = () => clampTex(ctex("ud_glassHi", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineCap = "round"; g.lineWidth = 26;
  g.beginPath(); g.arc(256, 256, 196, Math.PI * 1.08, Math.PI * 1.42); g.stroke();
  g.lineWidth = 12; g.strokeStyle = "rgba(255,255,255,0.5)";
  g.beginPath(); g.arc(256, 256, 160, Math.PI * 1.12, Math.PI * 1.3); g.stroke();
  disc(g, 372, 150, 16, "rgba(255,255,255,0.7)"); disc(g, 400, 182, 8, "rgba(255,255,255,0.6)");
  const e = g.createRadialGradient(256, 256, 200, 256, 256, 256); e.addColorStop(0, "rgba(255,240,200,0)"); e.addColorStop(1, "rgba(255,230,170,0.35)");
  g.fillStyle = e; g.beginPath(); g.arc(256, 256, 256, 0, TAU); g.fill();
}));

// ======================================== PLATES ========================================
/** bold capitals centred on (cx, cy) with CAP HEIGHT cap px, horizontally condensed (>= minCond) to fit maxW */
export const capsText = (g: G, text: string, cx: number, cy: number, cap: number, maxW: number, fill: string, minCond = 0.6) => {
  let px = cap / 0.73;
  g.save(); g.font = `900 ${px}px ${FONT}`;
  let tw = g.measureText(text).width, cond = Math.min(1, maxW / tw);
  if (cond < minCond) { px *= cond / minCond; cond = minCond; g.font = `900 ${px}px ${FONT}`; tw = g.measureText(text).width; }
  g.translate(cx, cy); g.scale(cond, 1); g.textAlign = "center"; g.textBaseline = "alphabetic";
  g.fillStyle = fill; g.fillText(text, 0, (px * 0.73) / 2);
  g.restore();
};
export const drawPlateFace = (g: G, W: number, H: number, text: string, capFrac: number) => {
  const rw = Math.min(W, H) * 0.12, lw = Math.max(4, Math.min(W, H) * 0.04);
  g.save(); g.lineJoin = "round";
  rr(g, lw / 2, lw / 2, W - lw, H - lw, Math.min(W, H) * 0.24); g.fillStyle = UD_PAL.plateRim; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  drawPlate(g, "", W / 2, H / 2, W - 2 * rw, H - 2 * rw, UD_PAL.plateBg, UD_PAL.plateInk, 0);
  // four brass screw heads in the rim
  for (const [x, y] of [[rw * 0.5, H / 2], [W - rw * 0.5, H / 2]]) { disc(g, x, y, rw * 0.22, UD_PAL.brassDk, lw * 0.4); }
  capsText(g, text, W / 2, H / 2, H * capFrac, W - 2 * rw - W * 0.06, UD_PAL.plateInk, 0.62);
  g.restore();
};
export const plateTex = (text: string, W: number, H: number, capFrac: number) => clampTex(ctex(`udp_${text}_${W}x${H}`, W, H, (g) => drawPlateFace(g, W, H, text, capFrac)));

// ======================================== THE CALENDAR PAGE ========================================
/** a tear-off page (fills W x H px): cream paper, a red header bar with two ring holes, a BIG "DAY" + a BIG numeral (ink) */
export const drawCalPageUD = (g: G, W: number, H: number, n: number) => {
  const lw = Math.max(4, W * 0.035), m = lw;
  g.save(); g.lineJoin = "round";
  rr(g, m, m, W - 2 * m, H - 2 * m, W * 0.05); g.fillStyle = UD_PAL.calendar; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  g.save(); rr(g, m, m, W - 2 * m, H - 2 * m, W * 0.05); g.clip();
  g.fillStyle = UD_PAL.calRed; g.fillRect(0, 0, W, H * 0.15);
  g.fillStyle = "rgba(0,0,0,0.05)"; for (let i = 0; i < 5; i++) g.fillRect(0, H * (0.4 + i * 0.12), W, 2);
  g.restore();
  g.beginPath(); g.moveTo(m, H * 0.15); g.lineTo(W - m, H * 0.15); g.lineWidth = lw * 0.8; g.stroke();
  for (const dx of [-0.25, 0.25]) disc(g, W / 2 + dx * W, H * 0.075, W * 0.035, INK);
  capsText(g, "DAY", W / 2, H * 0.3, H * 0.15, W * 0.8, UD_PAL.calInk, 0.7);
  capsText(g, String(n), W / 2, H * 0.66, H * 0.42, W * 0.8, UD_PAL.calInk, 0.7);
  g.restore();
};

// ======================================== small props ========================================
/** a film reel face (transparent outside): a plum disc, 5 round holes, a brass hub, an ink rim */
export const reelTex = () => clampTex(ctex("ud_reel", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  disc(g, 128, 128, 120, "#3a3a52", 7);
  disc(g, 128, 128, 96, "#4a4a66");
  for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU - Math.PI / 2; disc(g, 128 + Math.cos(a) * 62, 128 + Math.sin(a) * 62, 24, "#1c1626", 4); }
  disc(g, 128, 128, 26, UD_PAL.brass, 5); disc(g, 128, 128, 8, INK);
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 6; g.beginPath(); g.arc(128, 128, 108, Math.PI * 1.1, Math.PI * 1.45); g.stroke();
}));
/** a lace doily (transparent outside): white, scalloped edge, little round holes */
export const doilyTex = () => clampTex(ctex("ud_doily", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.beginPath();
  for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; g.moveTo(128 + Math.cos(a) * 112 + 16, 128 + Math.sin(a) * 112); g.arc(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112, 16, 0, TAU); }
  g.moveTo(240, 128); g.arc(128, 128, 112, 0, TAU);
  g.fillStyle = "#fffdf6"; g.fill();
  for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + 0.17; disc(g, 128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92, 6, "#e8dcc8"); }
  for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; disc(g, 128 + Math.cos(a) * 58, 128 + Math.sin(a) * 58, 7, "#e8dcc8"); }
  g.strokeStyle = "#e8dcc8"; g.lineWidth = 3; g.beginPath(); g.arc(128, 128, 76, 0, TAU); g.stroke();
}));
/** a numberless clock face: cream, 12 ink ticks, two ink hands, a brass hub */
export const clockFaceTex = () => clampTex(ctex("ud_clock", 256, 256, (g) => {
  disc(g, 128, 128, 126, "#fff6e4");
  g.strokeStyle = INK; g.lineCap = "round";
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, r0 = i % 3 ? 98 : 88; g.lineWidth = i % 3 ? 5 : 9; g.beginPath(); g.moveTo(128 + Math.cos(a) * r0, 128 + Math.sin(a) * r0); g.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112); g.stroke(); }
  g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(-2.3) * 58, 128 + Math.sin(-2.3) * 58); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(-0.9) * 86, 128 + Math.sin(-0.9) * 86); g.stroke();
  disc(g, 128, 128, 11, UD_PAL.brass, 4);
}));
/** a generic globe (ocean + soft made-up green blobs, a few latitude lines) */
export const globeTex = () => ctex("ud_globe", 512, 256, (g) => {
  g.fillStyle = "#5aa0c8"; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 9; i++) {
    const x = 512 * hs(i, 2), y = 50 + 156 * hs(i, 5), s = 18 + 34 * hs(i, 8);
    g.fillStyle = i % 3 ? "#8ac060" : "#c8b070";
    g.beginPath(); for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU, r = s * (0.6 + 0.5 * hs(i, k)); g.lineTo(x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r); } g.closePath(); g.fill();
  }
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 2;
  for (const y of [64, 128, 192]) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
});
/** a framed LANDSCAPE painting (hills + a lake + a sky; never a portrait) */
export const landscapeTex = () => ctex("ud_landscape", 320, 240, (g) => {
  const s = g.createLinearGradient(0, 0, 0, 140); s.addColorStop(0, "#9ab8e0"); s.addColorStop(1, "#f0d8b0"); g.fillStyle = s; g.fillRect(0, 0, 320, 240);
  g.fillStyle = "#8a90b8"; g.beginPath(); g.moveTo(0, 130); g.quadraticCurveTo(90, 60, 170, 120); g.quadraticCurveTo(240, 80, 320, 125); g.lineTo(320, 240); g.lineTo(0, 240); g.fill();
  g.fillStyle = "#6a9a58"; g.beginPath(); g.moveTo(0, 160); g.quadraticCurveTo(160, 120, 320, 165); g.lineTo(320, 240); g.lineTo(0, 240); g.fill();
  g.fillStyle = "#7ab0d0"; g.beginPath(); g.ellipse(190, 195, 90, 18, 0, 0, TAU); g.fill();
  g.fillStyle = "#3e7a40"; for (const x of [40, 70, 270]) { g.beginPath(); g.arc(x, 150, 16, 0, TAU); g.fill(); }
  g.fillStyle = "rgba(255,240,200,0.12)"; g.fillRect(0, 0, 320, 240);
});
/** a book cover / spine: a colour with two gold bands */
export const bookTex = (col: string) => ctex(`ud_book_${col}`, 64, 128, (g) => {
  g.fillStyle = col; g.fillRect(0, 0, 64, 128);
  g.fillStyle = UD_PAL.gold; g.fillRect(0, 16, 64, 7); g.fillRect(0, 105, 64, 7);
  g.fillStyle = "rgba(255,255,255,0.15)"; g.fillRect(6, 0, 8, 128);
});
/** a small round dial face (no words): brass rim, cream face, 7 ticks, a needle at angle a */
export const drawMiniDial = (g: G, S: number, a: number) => {
  const c = S / 2, r = S * 0.46;
  disc(g, c, c, r, UD_PAL.brass, S * 0.035); disc(g, c, c, r * 0.8, UD_PAL.gaugeFace, S * 0.025);
  g.beginPath(); g.arc(c, c, r * 0.62, -0.5, 0.1); g.lineWidth = r * 0.14; g.strokeStyle = UD_PAL.gaugeRed; g.stroke();
  g.strokeStyle = INK; g.lineWidth = S * 0.02; g.lineCap = "round";
  for (let i = 0; i < 7; i++) { const t = Math.PI * 0.8 + (i / 6) * Math.PI * 1.4; g.beginPath(); g.moveTo(c + Math.cos(t) * r * 0.56, c + Math.sin(t) * r * 0.56); g.lineTo(c + Math.cos(t) * r * 0.7, c + Math.sin(t) * r * 0.7); g.stroke(); }
  g.save(); g.translate(c, c); g.rotate(a); g.beginPath(); g.moveTo(-r * 0.12, r * 0.06); g.lineTo(r * 0.62, 0); g.lineTo(-r * 0.12, -r * 0.06); g.closePath(); g.fillStyle = INK; g.fill(); g.restore();
  disc(g, c, c, r * 0.12, UD_PAL.brass, S * 0.02);
};
