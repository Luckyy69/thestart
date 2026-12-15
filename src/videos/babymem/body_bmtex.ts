// OWNER: agent b (interior). The canvas art of "Baby Memory"'s gag machines + dressing (body.ts / props.ts). Every plate, polaroid and cell
// is built on the lead's glyphs (drawPlate / drawPolaroid / drawStarCell / drawSparkle / drawDot); the LABEL capitals are drawn here with a
// controlled CAP HEIGHT (capsText: >= 6 % of the frame height at phone size is a body sizing decision).
//   DynTex        a canvas texture that redraws ONLY when its content key changes (shelf items while blanking, the plate glow).
//   capsText      bold capitals with an exact cap height, horizontally condensed to fit.
//   boardTex      a cream sign board (glyph drawPlate shape) + capitals: "AGE 0".."AGE 3", "MEMORIES".
//   ucTex         the "UNDER|CONSTRUCTION" board: sunny yellow, ink hazard stripes top + bottom, two lines of capitals.
//   centerDraw    the "MEMORY|CENTER" plate face (cream, plum capitals; glow 0..1 = the backlit letters).
//   polaroidDraw  a polaroid (glyph drawPolaroid frame) with body's pictures (blocks, duck, puppy, baby, rattle, mat, cake, fog) + a squeegee
//                 swipe (blank 0..1 from dir) or a soft fade (fade 0..1) to plain white.
//   folderDraw    an upright candy folder (a tab, a round sticker, NO words) fading to plain cream (cream 0..1).
//   matTex / blockTex / cellTex / softDiscTex / moonFaceTex / frameArtTex / bookTex: the rest.
// Words drawn: ONLY "AGE 0", "AGE 1", "AGE 2", "AGE 3", "MEMORIES", "UNDER CONSTRUCTION", "MEMORY CENTER".
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { BM_PAL } from "./story";
import { drawPlate, drawPolaroid, drawStarCell, drawSparkle } from "./glyph";

type G = CanvasRenderingContext2D;
const INK = BM_PAL.ink;
const FONT = "'Inter Display', 'Inter', 'Arial Black', Arial, sans-serif";
const cl = (x: number) => Math.max(0, Math.min(1, x));
export const clampTex = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const mixHex = (a: string, b: string, k: number) => { const A = new THREE.Color(a), B = new THREE.Color(b); return "#" + A.lerp(B, cl(k)).getHexString(); };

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

/** bold capitals centred on (cx, cy) with CAP HEIGHT cap px, horizontally condensed (>= minCond) to fit maxW (then shrunk if needed) */
export const capsText = (g: G, text: string, cx: number, cy: number, cap: number, maxW: number, fill: string, minCond = 0.58, glow = 0) => {
  let px = cap / 0.727;
  g.save(); g.font = `900 ${px}px ${FONT}`;
  let tw = g.measureText(text).width, cond = Math.min(1, maxW / tw);
  if (cond < minCond) { px *= cond / minCond; cond = minCond; g.font = `900 ${px}px ${FONT}`; tw = g.measureText(text).width; }
  g.translate(cx, cy); g.scale(cond, 1); g.textAlign = "center"; g.textBaseline = "alphabetic";
  if (glow > 0.01) { g.shadowColor = `rgba(255,190,90,${0.9 * cl(glow)})`; g.shadowBlur = cap * 0.3; g.fillStyle = fill; g.fillText(text, 0, (px * 0.727) / 2); }
  g.shadowColor = "rgba(0,0,0,0)"; g.shadowBlur = 0; g.fillStyle = fill; g.fillText(text, 0, (px * 0.727) / 2);
  g.restore();
};

/** a cream SIGN BOARD w x h px (the glyph plate shape + rim) with `text` capitals at cap = capK * h; nails at both ends */
export const boardTex = (key: string, text: string, w: number, h: number, capK: number, bg: string = BM_PAL.signBoard, fg: string = INK) => clampTex(ctex(`bmb_${key}`, w, h, (g) => {
  drawPlate(g, "", w / 2, h / 2, w - 8, h - 8, bg, fg);
  g.fillStyle = "rgba(255,255,255,0.35)"; rr(g, w * 0.06, h * 0.1, w * 0.88, h * 0.12, h * 0.06); g.fill();
  for (const x of [w * 0.055, w * 0.945]) { g.fillStyle = "#8a8a98"; g.beginPath(); g.arc(x, h / 2, h * 0.045, 0, Math.PI * 2); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
  capsText(g, text, w / 2, h / 2, h * capK, w * 0.8, fg);
}));

/** "UNDER CONSTRUCTION": a sunny board, ink hazard stripes along the top + bottom, two lines of capitals (cap = capK * h each) */
export const ucTex = (w: number, h: number, capK: number) => clampTex(ctex("bmb_uc", w, h, (g) => {
  rr(g, 6, 6, w - 12, h - 12, h * 0.08); g.fillStyle = BM_PAL.ucBoard; g.fill();
  g.save(); rr(g, 6, 6, w - 12, h - 12, h * 0.08); g.clip();
  const sh = h * 0.1;
  for (const y0 of [6, h - 6 - sh]) {
    g.fillStyle = INK; g.fillRect(0, y0, w, sh);
    g.fillStyle = BM_PAL.ucBoard;
    for (let x = -sh; x < w + sh; x += sh * 1.6) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x + sh * 0.8, y0); g.lineTo(x + sh * 0.8 - sh, y0 + sh); g.lineTo(x - sh, y0 + sh); g.closePath(); g.fill(); }
  }
  g.restore();
  rr(g, 6, 6, w - 12, h - 12, h * 0.08); g.lineWidth = h * 0.035; g.strokeStyle = INK; g.stroke();
  const cap = h * capK, mid = h / 2, gap = cap * 0.42;
  capsText(g, "UNDER", w / 2, mid - (cap + gap) / 2, cap, w * 0.9, INK, 0.55);
  capsText(g, "CONSTRUCTION", w / 2, mid + (cap + gap) / 2, cap, w * 0.84, INK, 0.5);
}));

/** "MEMORY CENTER": the plate face, two lines (cap = capK * h each); glow 0..1 = the backlit letters + a warm inner rim */
export const centerDraw = (g: G, w: number, h: number, capK: number, glow: number) => {
  drawPlate(g, "", w / 2, h / 2, w - 10, h - 10, BM_PAL.centerPlate, BM_PAL.centerInk);
  if (glow > 0.01) {
    g.save(); rr(g, w * 0.04, h * 0.06, w * 0.92, h * 0.88, h * 0.16); g.lineWidth = h * 0.03; g.strokeStyle = `rgba(255,200,90,${0.85 * glow})`; g.stroke(); g.restore();
    const gr = g.createRadialGradient(w / 2, h / 2, h * 0.1, w / 2, h / 2, w * 0.5); gr.addColorStop(0, `rgba(255,236,170,${0.35 * glow})`); gr.addColorStop(1, "rgba(255,236,170,0)");
    g.fillStyle = gr; rr(g, w * 0.05, h * 0.07, w * 0.9, h * 0.86, h * 0.15); g.fill();
  }
  // (QA B12) unlit: the letters a dim grey-plum; they come up to full ink as the plate lights (539-545)
  const mixHex = (a: string, b: string, k: number) => { const pa = [1, 3, 5].map((j) => parseInt(a.slice(j, j + 2), 16)), pb = [1, 3, 5].map((j) => parseInt(b.slice(j, j + 2), 16)); return `rgb(${pa.map((v, j) => Math.round(v + (pb[j] - v) * Math.max(0, Math.min(1, k)))).join(",")})`; };
  const cap = h * capK, gap = cap * 0.34, ink = mixHex("#8a7a8e", BM_PAL.centerInk, glow);
  capsText(g, "MEMORY", w / 2, h / 2 - (cap + gap) / 2, cap, w * 0.84, ink, 0.6, glow);
  capsText(g, "CENTER", w / 2, h / 2 + (cap + gap) / 2, cap, w * 0.84, ink, 0.6, glow);
};

// ---------------- polaroid pictures ----------------
export type Pic = "blocks" | "duck" | "puppy" | "baby" | "rattle" | "mat" | "cake" | "fog";
export const PICS: Pic[] = ["blocks", "duck", "puppy", "baby", "rattle", "mat"];
const BGS: Record<string, string> = { blocks: "#bfe0ff", duck: "#c8f0e0", puppy: "#ffe4c8", baby: "#ffd8e8", rattle: "#e4d8ff", mat: "#bfe0ff", cake: "#fff0c8", fog: BM_PAL.fogged };
/** the picture inside the square (x0, y0, s) */
const drawPic = (g: G, pic: Pic, x0: number, y0: number, s: number) => {
  g.save(); g.beginPath(); g.rect(x0, y0, s, s); g.clip();
  g.fillStyle = BGS[pic]; g.fillRect(x0, y0, s, s);
  const cx = x0 + s / 2, cy = y0 + s / 2, lw = Math.max(1.5, s * 0.03);
  g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = "round";
  // a soft floor band
  if (pic !== "fog") { g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(x0, y0 + s * 0.78, s, s * 0.22); }
  if (pic === "blocks") {
    const b = s * 0.22, cols = [BM_PAL.blockA, BM_PAL.blockB, BM_PAL.blockC, BM_PAL.blockD];
    for (let i = 0; i < 4; i++) { const x = cx - b / 2 + (i % 2 ? b * 0.12 : -b * 0.08), y = y0 + s * 0.86 - (i + 1) * b; rr(g, x, y, b, b, b * 0.12); g.fillStyle = cols[i]; g.fill(); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x + b / 2, y + b / 2, b * 0.16, 0, Math.PI * 2); g.fill(); }
  } else if (pic === "duck") {
    g.fillStyle = BM_PAL.duck; g.beginPath(); g.ellipse(cx - s * 0.02, cy + s * 0.14, s * 0.27, s * 0.17, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.arc(cx + s * 0.12, cy - s * 0.1, s * 0.14, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = BM_PAL.duckBeak; g.beginPath(); g.ellipse(cx + s * 0.29, cy - s * 0.07, s * 0.07, s * 0.04, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(cx + s * 0.15, cy - s * 0.13, s * 0.022, 0, Math.PI * 2); g.fill();
  } else if (pic === "puppy") {
    g.fillStyle = BM_PAL.puppy; g.beginPath(); g.ellipse(cx, cy + s * 0.2, s * 0.24, s * 0.16, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.arc(cx, cy - s * 0.04, s * 0.19, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = BM_PAL.puppyEar;
    for (const d of [-1, 1]) { g.beginPath(); g.ellipse(cx + d * s * 0.19, cy - s * 0.02, s * 0.06, s * 0.12, -d * 0.3, 0, Math.PI * 2); g.fill(); g.stroke(); }
    g.fillStyle = INK; g.beginPath(); g.arc(cx - s * 0.07, cy - s * 0.07, s * 0.022, 0, Math.PI * 2); g.arc(cx + s * 0.07, cy - s * 0.07, s * 0.022, 0, Math.PI * 2); g.arc(cx, cy + s * 0.01, s * 0.032, 0, Math.PI * 2); g.fill();
  } else if (pic === "baby" || pic === "rattle") {
    g.fillStyle = BM_PAL.romper; g.beginPath(); g.ellipse(cx, cy + s * 0.34, s * 0.28, s * 0.2, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = BM_PAL.duckPatch; g.beginPath(); g.arc(cx, cy + s * 0.32, s * 0.05, 0, Math.PI * 2); g.fill();
    g.fillStyle = BM_PAL.skin; g.beginPath(); g.arc(cx, cy - s * 0.02, s * 0.21, 0, Math.PI * 2); g.fill(); g.stroke();
    g.strokeStyle = BM_PAL.curl; g.lineWidth = lw * 1.6; g.beginPath(); g.arc(cx + s * 0.02, cy - s * 0.26, s * 0.045, Math.PI * 0.9, Math.PI * 2.6); g.stroke();
    g.strokeStyle = INK; g.lineWidth = lw;
    g.fillStyle = INK; g.beginPath(); g.arc(cx - s * 0.075, cy - s * 0.05, s * 0.025, 0, Math.PI * 2); g.arc(cx + s * 0.075, cy - s * 0.05, s * 0.025, 0, Math.PI * 2); g.fill();
    g.fillStyle = BM_PAL.tomato; g.beginPath(); g.arc(cx, cy + s * 0.01, s * 0.03, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(cx, cy + s * 0.05, s * 0.07, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    g.fillStyle = BM_PAL.cheek; g.globalAlpha = 0.6; g.beginPath(); g.arc(cx - s * 0.13, cy + s * 0.03, s * 0.03, 0, Math.PI * 2); g.arc(cx + s * 0.13, cy + s * 0.03, s * 0.03, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    if (pic === "rattle") {
      g.fillStyle = BM_PAL.rattle; rr(g, cx + s * 0.2, cy + s * 0.04, s * 0.06, s * 0.16, s * 0.03); g.fill(); g.stroke();
      g.fillStyle = BM_PAL.rattleHead; g.beginPath(); g.arc(cx + s * 0.23, cy, s * 0.08, 0, Math.PI * 2); g.fill(); g.stroke();
    }
  } else if (pic === "mat") {
    g.fillStyle = BM_PAL.mat; g.beginPath(); g.ellipse(cx, cy + s * 0.18, s * 0.42, s * 0.2, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    for (let i = 0; i < 4; i++) drawSparkle(g, cx + (i - 1.5) * s * 0.18, cy + s * 0.18 + (i % 2 ? -1 : 1) * s * 0.05, s * 0.06, 1, BM_PAL.matStar);
    for (let i = 0; i < 3; i++) drawSparkle(g, x0 + s * (0.2 + 0.3 * i), y0 + s * (0.22 + 0.08 * (i % 2)), s * 0.07, 1, BM_PAL.sparkGold);
  } else if (pic === "fog") {
    for (let i = 0; i < 4; i++) { const x = x0 + s * (0.2 + 0.25 * i), y = y0 + s * (0.35 + 0.25 * hs(i, 3)); const gr = g.createRadialGradient(x, y, 0, x, y, s * 0.35); gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(x0, y0, s, s); }
  }
  g.restore();
};
/** a POLAROID w px wide centred on (cx, cy): the glyph frame + body's picture; blank 0..1 = the squeegee swipe to white from dir (-1 = from the
 *  right, 1 = from the left: a clean edge with a soft wet sheen line), fade 0..1 = a soft fade to white */
export const polaroidDraw = (g: G, cx: number, cy: number, w: number, pic: Pic, blank = 0, dir = 1, fade = 0) => {
  if (pic === "cake") { drawPolaroid(g, cx, cy, w, "cake", 0, cl(blank), dir); return; }
  drawPolaroid(g, cx, cy, w, "blank");
  const h = w * 1.2, m = w * 0.07, ps = w - 2 * m, px0 = cx - ps / 2, py0 = cy - h / 2 + m;
  drawPic(g, pic, px0, py0, ps);
  g.save(); g.beginPath(); g.rect(px0, py0, ps, ps); g.clip();
  if (fade > 0.001) { g.globalAlpha = cl(fade); g.fillStyle = BM_PAL.blank; g.fillRect(px0, py0, ps, ps); g.globalAlpha = 1; }
  if (blank > 0.001) {
    const bw = ps * cl(blank), x = dir > 0 ? px0 : px0 + ps - bw;
    g.fillStyle = BM_PAL.blank; g.fillRect(x, py0, bw, ps);
    if (blank < 0.999) { const ex = dir > 0 ? px0 + bw : px0 + ps - bw; g.fillStyle = "rgba(190,232,255,0.9)"; g.fillRect(ex - ps * 0.025, py0, ps * 0.05, ps); }
  }
  g.restore();
  g.lineWidth = Math.max(1.5, w * 0.015); g.strokeStyle = INK; g.strokeRect(px0, py0, ps, ps);
};
/** a static polaroid texture (flights, the overflow, the signposts) */
export const polaroidTex = (pic: Pic) => clampTex(ctex(`bmp_${pic}`, 200, 240, (g) => polaroidDraw(g, 100, 120, 192, pic)));

// ---------------- folders ----------------
export const FOLDER_COLS = [BM_PAL.folderA, BM_PAL.folderB, BM_PAL.folderC, BM_PAL.folderD, BM_PAL.folderE];
const STICK = ["#ffffff", "#ff7a7a", "#ffd23a", "#7ad0e8", "#8ae07a"];
/** an upright FOLDER w x h px: a tab on top, a little round sticker (a star or a dot: no words); cream 0..1 = faded to plain cream; wipe
 *  0..1 from dir = a squeegee sweep to cream */
export const folderDraw = (g: G, w: number, h: number, hue: number, cream = 0, wipe = 0, dir = 1) => {
  const col = mixHex(FOLDER_COLS[hue % 5], "#fff4dc", cream), lw = Math.max(2, w * 0.03);
  const body = () => { g.beginPath(); g.moveTo(w * 0.06, h * 0.16); g.lineTo(w * 0.12, h * 0.16); g.lineTo(w * 0.18, h * 0.04); g.lineTo(w * 0.5, h * 0.04); g.lineTo(w * 0.56, h * 0.16); g.lineTo(w * 0.94, h * 0.16); g.lineTo(w * 0.94, h * 0.97); g.lineTo(w * 0.06, h * 0.97); g.closePath(); };
  body(); g.fillStyle = col; g.fill();
  g.fillStyle = "rgba(0,0,0,0.08)"; g.fillRect(w * 0.06, h * 0.86, w * 0.88, h * 0.11);
  g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(w * 0.1, h * 0.2, w * 0.8, h * 0.05);
  if (cream < 0.98) {
    g.globalAlpha = 1 - cl(cream);
    g.fillStyle = STICK[(hue + 2) % 5]; g.beginPath(); g.arc(w / 2, h * 0.52, w * 0.17, 0, Math.PI * 2); g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
    if (hue % 2) drawSparkle(g, w / 2, h * 0.52, w * 0.12, 1, "#ffffff"); else { g.fillStyle = "#fff"; g.beginPath(); g.arc(w / 2, h * 0.52, w * 0.06, 0, Math.PI * 2); g.fill(); }
    g.globalAlpha = 1;
  }
  if (wipe > 0.001) {
    g.save(); body(); g.clip();
    const bw = w * cl(wipe), x = dir > 0 ? 0 : w - bw; g.fillStyle = "#fff4dc"; g.fillRect(x, 0, bw, h);
    if (wipe < 0.999) { const ex = dir > 0 ? bw : w - bw; g.fillStyle = "rgba(190,232,255,0.9)"; g.fillRect(ex - w * 0.025, 0, w * 0.05, h); }
    g.restore();
  }
  body(); g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke();
};

// ---------------- the rest ----------------
/** the round star PLAYMAT top (sky blue, a lighter scalloped border band, yellow stars) */
export const matTex = () => clampTex(ctex("bm_mat", 1024, 1024, (g) => {
  const c = 512;
  g.fillStyle = BM_PAL.matDk; g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = BM_PAL.mat; g.beginPath(); g.arc(c, c, 470, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#a8e4f4"; g.beginPath(); g.arc(c, c, 470, 0, Math.PI * 2); g.arc(c, c, 400, 0, Math.PI * 2, true); g.fill();
  g.strokeStyle = "#ffffff"; g.lineWidth = 8; g.setLineDash([22, 18]); g.beginPath(); g.arc(c, c, 435, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + 0.3, r = 250 + 60 * hs(i, 2); drawStar(g, c + Math.cos(a) * r, c + Math.sin(a) * r, 46 + 16 * hs(i, 5), BM_PAL.matStar); }
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 1.1; drawStar(g, c + Math.cos(a) * 110, c + Math.sin(a) * 110, 38, i % 2 ? "#ffffff" : "#ff9ab8"); }
  drawStar(g, c, c, 70, BM_PAL.matStar);
}));
export const drawStar = (g: G, cx: number, cy: number, r: number, col: string, ink = true) => {
  g.beginPath();
  for (let j = 0; j < 10; j++) { const a = (j / 10) * Math.PI * 2 - Math.PI / 2, q = j % 2 ? r * 0.48 : r; const x = cx + Math.cos(a) * q, y = cy + Math.sin(a) * q; if (j) g.lineTo(x, y); else g.moveTo(x, y); }
  g.closePath(); g.fillStyle = col; g.fill(); if (ink) { g.lineJoin = "round"; g.lineWidth = Math.max(2, r * 0.1); g.strokeStyle = INK; g.stroke(); }
};
/** a wooden toy BLOCK face: a colour + a white star / dot / heart-free circle motif (NO letters) */
export const blockTex = (i: number) => clampTex(ctex(`bm_block${i}`, 256, 256, (g) => {
  const cols = [BM_PAL.blockA, BM_PAL.blockB, BM_PAL.blockC, BM_PAL.blockD, "#c8a0ff"];
  g.fillStyle = cols[i % 5]; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = 14; rr(g, 22, 22, 212, 212, 30); g.stroke();
  if (i % 2) drawStar(g, 128, 132, 64, "#ffffff"); else { g.fillStyle = "#ffffff"; g.beginPath(); g.arc(128, 128, 56, 0, Math.PI * 2); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.fillStyle = cols[(i + 2) % 5]; g.beginPath(); g.arc(128, 128, 26, 0, Math.PI * 2); g.fill(); }
}));
/** a NEW BRAIN CELL card (glyph drawStarCell) */
export const cellTex = (hue: number, kind: number) => clampTex(ctex(`bm_cell${hue}_${kind}`, 256, 256, (g) => {
  drawStarCell(g, 128, 128, 78, [BM_PAL.cellA, BM_PAL.cellB, BM_PAL.cellC, BM_PAL.cellD][hue % 4], kind, 1);
}));
/** a soft FILLED round glow disc (flash, pop glow: never a ring outline) */
export const softDiscTex = (key: string, inner: string, mid: string) => clampTex(ctex(`bm_disc_${key}`, 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 126); gr.addColorStop(0, inner); gr.addColorStop(0.4, mid); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
}));
/** the moon night-light's sleepy face (closed happy arcs + a small smile) on transparent */
export const moonFaceTex = () => clampTex(ctex("bm_moonface", 256, 256, (g) => {
  g.strokeStyle = INK; g.lineWidth = 9; g.lineCap = "round";
  g.beginPath(); g.arc(150, 104, 16, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke();
  g.beginPath(); g.arc(150, 156, 22, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.fillStyle = "rgba(255,150,150,0.55)"; g.beginPath(); g.arc(176, 136, 12, 0, Math.PI * 2); g.fill();
}));
/** a framed nursery picture (no words): k 0 = a sun over a hill, 1 = a balloon, 2 = a big star */
export const frameArtTex = (k: number) => clampTex(ctex(`bm_frameart${k}`, 256, 320, (g) => {
  g.fillStyle = ["#fff0c8", "#d8ecff", "#ffe0ec"][k % 3]; g.fillRect(0, 0, 256, 320);
  g.lineWidth = 6; g.strokeStyle = INK;
  if (k % 3 === 0) { g.fillStyle = "#ffc84a"; g.beginPath(); g.arc(128, 120, 54, 0, Math.PI * 2); g.fill(); g.stroke(); g.fillStyle = "#8ad07a"; g.beginPath(); g.ellipse(128, 330, 190, 110, 0, 0, Math.PI * 2); g.fill(); g.stroke(); }
  else if (k % 3 === 1) { g.fillStyle = "#ff7a7a"; g.beginPath(); g.ellipse(128, 130, 62, 74, 0, 0, Math.PI * 2); g.fill(); g.stroke(); g.beginPath(); g.moveTo(128, 204); g.quadraticCurveTo(110, 240, 132, 280); g.stroke(); }
  else drawStar(g, 128, 160, 90, "#ffd23a");
  g.lineWidth = 22; g.strokeStyle = "#ffffff"; g.strokeRect(11, 11, 234, 298); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, 250, 314);
}));
/** blank book spines (stripes only, NO words) */
export const bookTex = () => ctex("bm_books", 512, 128, (g) => {
  const cols = ["#ff7a7a", "#7ad0e8", "#ffd23a", "#8ae07a", "#c8a0ff", "#ffb08a"];
  for (let i = 0; i < 16; i++) { g.fillStyle = cols[i % 6]; g.fillRect(i * 32, 0, 32, 128); g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(i * 32 + 6, 20, 20, 8); g.fillRect(i * 32 + 6, 100, 20, 8); g.fillStyle = INK; g.fillRect(i * 32, 0, 3, 128); }
});
export { mixHex };
