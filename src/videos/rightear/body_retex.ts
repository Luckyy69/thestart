// OWNER: agent b (interior). The painted Canvas2D textures of "Right Ear"'s gag machines: THE RIGHT ARROW BOARD (dynamic: lit + chase,
// glyph drawArrow + the big condensed "RIGHT"), the scoreboard plates "LEFT|EAR" / "RIGHT|EAR" + the bar slots, THE SAD FACE (dynamic), the
// room plates "LEFT" / "RIGHT", THE "YES" NEON tube letters, the club / head dressing panels. Words drawn: ONLY "RIGHT", "LEFT|EAR",
// "RIGHT|EAR", "LEFT", "YES" (+ nothing in the dressing). Labels are drawn HORIZONTALLY CONDENSED (cond) so the capitals reach >= 6 % of the
// frame height while the whole board / plate stays inside the frame (the cap height is what reads at phone size).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { RE_PAL } from "./story";
import { drawArrow, drawPlate, drawSadFace } from "./glyph";

type G = CanvasRenderingContext2D;
const INK = RE_PAL.ink;
const FONT = "'Inter Display', 'Inter', Arial, sans-serif";
export const clampTex = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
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

/** bold capitals, horizontally condensed by cond, centred on (cx, cy), cap-fitted: px = font size */
const condText = (g: G, text: string, cx: number, cy: number, px: number, cond: number, fill: string, maxW = 1e9) => {
  g.save(); g.font = `900 ${px}px ${FONT}`;
  const tw = g.measureText(text).width * cond;
  if (tw > maxW) { px *= maxW / tw; g.font = `900 ${px}px ${FONT}`; }
  g.translate(cx, cy); g.scale(cond, 1); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = fill; g.fillText(text, 0, px * 0.05);
  g.restore();
};

// ======================================== THE RIGHT ARROW BOARD ========================================
/** px size of the board canvas (the board's w : h aspect) */
export const ARW_PX = (w: number, h: number) => ({ w: 1024, h: Math.round((1024 * h) / w) });
/** the body's geometry inside drawArrow's box (x, y, w, h): body height + top (for the bulbs + the word) */
export const arrowBodyBox = (w: number, h: number) => ({ bh: h * 0.62, by: h * 0.04, x0: 0, x1: w * 0.74 });
/** the board: drawArrow (no word) + "RIGHT" big + condensed on the body (red capitals, a warm glow with lit), pad = canvas margin */
export const drawArrowBoard = (g: G, W: number, H: number, pad: number, lit: number, chase: number) => {
  const w = W - 2 * pad, h = H - 2 * pad;
  drawArrow(g, pad, pad, w, h, lit, chase, "");
  const B = arrowBodyBox(w, h);
  g.save();
  if (lit > 0.01) { g.shadowColor = `rgba(255,120,90,${0.85 * Math.min(1, lit)})`; g.shadowBlur = B.bh * 0.22; }
  // the word sits between the two bulb rows; white ink keyline so it reads on the yellow + over the glow
  // fit ONCE (the ink keyline + the red fill share the same size), condensed 0.66, inside the body between the bulb rows
  const cond = 0.66, cx = pad + w * 0.375, cy = pad + B.by + B.bh * 0.52;
  let px = B.bh * 0.84;
  g.font = `900 ${px}px ${FONT}`;
  const tw = g.measureText("RIGHT").width * cond, maxW = w * 0.6;
  if (tw > maxW) px *= maxW / tw;
  g.save(); g.font = `900 ${px}px ${FONT}`; g.translate(cx, cy); g.scale(cond, 1); g.textAlign = "center"; g.textBaseline = "middle";
  g.lineJoin = "round"; g.lineWidth = px * 0.1; g.strokeStyle = INK; g.strokeText("RIGHT", 0, px * 0.05);
  g.restore();
  condText(g, "RIGHT", cx, cy, px, cond, RE_PAL.boardInk);
  g.restore();
};

// ======================================== PLATES ========================================
/** a plate (glyph drawPlate) on a transparent canvas, condensed horizontally by cond (the plate keeps its true size: drawn in a squeezed
 *  frame at w / cond); w x h px */
export const plateTex = (key: string, text: string, w: number, h: number, bg: string, fg: string, cond = 1, glow = 0) =>
  clampTex(ctex(`re_plate_${key}`, w, h, (g) => {
    g.save(); g.scale(cond, 1); drawPlate(g, text, w / 2 / cond, h / 2, (w - 12) / cond, h - 12, bg, fg, glow); g.restore();
  }));

// ======================================== THE SCOREBOARD ========================================
/** a bar slot: a deep navy recess with faint tick lines + little dots (no numbers, no words) */
export const slotTex = () => clampTex(ctex("re_slot", 256, 512, (g) => {
  g.fillStyle = "#121838"; g.fillRect(0, 0, 256, 512);
  const gr = g.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, "rgba(0,0,0,0.35)"); gr.addColorStop(0.2, "rgba(0,0,0,0)"); gr.addColorStop(0.8, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,0.35)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
  g.strokeStyle = "rgba(255,244,220,0.22)"; g.lineWidth = 4;
  for (let i = 1; i < 10; i++) { const y = 512 - i * 51.2; g.beginPath(); g.moveTo(18, y); g.lineTo(i % 5 ? 46 : 70, y); g.moveTo(238, y); g.lineTo(i % 5 ? 210 : 186, y); g.stroke(); }
}));
/** THE SAD TROMBONE FACE (glyph drawSadFace) on a transparent 256 canvas */
export const SAD_PX = 256;
export const drawSad = (g: G, sigh: number) => drawSadFace(g, SAD_PX / 2, SAD_PX / 2, SAD_PX * 0.44, 1, sigh);

// ======================================== THE "YES" NEON ========================================
/** the neon TUBE letters "YES" (rounded stroked capitals: a pink glass tube + a hot white core), transparent canvas; on = 0 draws the unlit
 *  glass (dusty pink, no core) */
export const neonTex = (on: boolean, w = 1024, h = 780) => clampTex(ctex(`re_neon_${on ? 1 : 0}`, w, h, (g) => {
  const px = h * 0.72, cond = 0.7;
  g.save(); g.translate(w / 2, h / 2 + px * 0.04); g.scale(cond, 1);
  g.font = `900 ${px}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineCap = "round";
  if (on) {
    g.shadowColor = "rgba(255,90,176,0.9)"; g.shadowBlur = px * 0.12;
    g.strokeStyle = RE_PAL.yesNeon; g.lineWidth = px * 0.13; g.strokeText("YES", 0, 0);
    g.shadowBlur = 0; g.strokeStyle = "#ffb8dc"; g.lineWidth = px * 0.075; g.strokeText("YES", 0, 0);
    g.strokeStyle = RE_PAL.yesNeonHi; g.lineWidth = px * 0.035; g.strokeText("YES", 0, 0);
  } else {
    g.strokeStyle = "#8a4a6e"; g.lineWidth = px * 0.13; g.strokeText("YES", 0, 0);
    g.strokeStyle = "#b27a98"; g.lineWidth = px * 0.05; g.strokeText("YES", 0, 0);
  }
  g.restore();
}));
/** the neon's backing plate: a deep plum rounded panel with a thin gold edge + four little screw dots (wordless) */
export const neonBackTex = () => clampTex(ctex("re_neonback", 512, 256, (g) => {
  rr(g, 6, 6, 500, 244, 46); g.fillStyle = "#2a1630"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  rr(g, 22, 22, 468, 212, 34); g.lineWidth = 5; g.strokeStyle = "rgba(255,210,58,0.55)"; g.stroke();
  for (const [x, y] of [[44, 44], [468, 44], [44, 212], [468, 212]]) { g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.fillStyle = "#c8a050"; g.fill(); }
}));

// ======================================== DRESSING PANELS ========================================
/** the in-tray / out-tray paper top: a white sheet with a few grey scribble lines (no words) */
export const paperTex = () => clampTex(ctex("re_paper", 256, 320, (g) => {
  g.fillStyle = "#fffdf6"; g.fillRect(0, 0, 256, 320); g.strokeStyle = "rgba(60,60,90,0.35)"; g.lineWidth = 10; g.lineCap = "round";
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(34, 60 + i * 42); g.lineTo(34 + 160 * (0.6 + 0.4 * ((i * 37) % 7) / 7), 60 + i * 42); g.stroke(); }
}));
