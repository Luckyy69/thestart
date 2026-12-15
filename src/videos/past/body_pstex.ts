// OWNER: agent b (interior / props). The painted Canvas2D faces of "Past"'s gag machines (body.ts builds the meshes). Static ones are cached
// (ctex); the changing ones draw into a DynTex that redraws ONLY when its content key changes. Generic designs only (no logos, no real UI).
//   drawLiveBoard   THE "LIVE" BOARD's face: a chunky charcoal frame, a dark screen, a red dot + bold red "LIVE", a fat red X (glyph
//                   drawCross) and a tilted "REPLAY" STAMP (glyph drawStamp) slapped across the lower half, overhanging the frame.
//   drawParkPic     THE PARK PICTURE (one art for THE PICTURE's pieces, THE WALL MONITOR and THE EDIT MONITOR's movie): a peach-to-lilac
//                   sky, a low sun, soft hills, the round tree, the lawn, THE FLOWER + the butterfly, BEAN's happy face (simple + bold).
//   drawPiece       ONE JIGSAW PIECE k (3 x 3; classic round knobs, ink rim) cut out of the park picture (alpha outside the outline).
//   drawLightTable  THE PICTURE's light-table glass: a cool-cream glow with 9 faint jigsaw slot outlines.
//   drawStatic      THE WALL MONITOR: soft blue-grey cartoon static (cells, a rolling band) blending into the finished picture.
//   drawOnAir       THE "ON AIR" LAMP's red glass face with fat cream capitals "ON AIR".
//   drawEdMon       THE EDIT MONITOR: standby blue -> a paused park frame -> THE MOVIE (the butterfly lands, BEAN watches) + the green
//                   "SYNCED" STAMP (glyph drawStamp) with its slam scale.
//   drawClockFace   THE DELAY CLOCK's face: cream, ticks, two fat hands (10 + 2 o'clock), the red GAP WEDGE between them (the big lower sector) + "DELAY".
//   drawCover       THE blue "LIVE" COVER panel (a soft pleated blind, bold white "LIVE").
//   drawCanLid      a FILM CAN's lid (metal tint, rim + reel holes) with a cream label sticker + bold ink "EARS" / "TOUCH" / "EYES".
// The ONLY words: "LIVE", "REPLAY", "ON AIR", "SYNCED", "DELAY", "LIVE", "EARS", "TOUCH", "EYES".
import * as THREE from "three";
import { PS_PAL } from "./story";
import { drawCross, drawStamp } from "./glyph";

type G = CanvasRenderingContext2D;
export const INK = PS_PAL.ink;
const FONT = "'Inter Display', Inter, 'Liberation Sans', Arial, sans-serif";
const TAU = Math.PI * 2;
const cl = (x: number) => Math.max(0, Math.min(1, x));
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const clampTex = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  const k = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + k, y); g.arcTo(x + w, y, x + w, y + h, k); g.arcTo(x + w, y + h, x, y + h, k); g.arcTo(x, y + h, x, y, k); g.arcTo(x, y, x + w, y, k); g.closePath();
};
const disc = (g: G, x: number, y: number, r: number, fill: string | CanvasGradient, lw = 0, stroke = INK) => {
  g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = fill; g.fill(); if (lw > 0) { g.lineWidth = lw; g.strokeStyle = stroke; g.stroke(); }
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string, lw = 0, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); g.fillStyle = fill; g.fill(); if (lw > 0) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); }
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
/** a static cached canvas texture (clamped) */
export const stex = (key: string, w: number, h: number, fn: (g: G) => void) => {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; fn(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; clampTex(t); t.name = key; return t;
};

/** bold capitals centred on (cx, cy) with CAP HEIGHT cap px, horizontally condensed (>= minCond) to fit maxW; optional ink stroke */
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

// ======================================== THE "LIVE" BOARD ========================================
/** the board face px (the frame rim included); the frame rim fraction of the height */
export const LIVE_PX = { w: 1024, h: 800 };
export const LIVE_RIM = 0.1;
/** the board's whole face (W x H px): frame, dark screen, red dot + "LIVE", the red X, the "REPLAY" stamp; dot 0..1 the dot's pulse */
export const drawLiveBoard = (g: G, W: number, H: number, dot: number) => {
  const lw = H * 0.022, rim = H * LIVE_RIM;
  g.save(); g.lineJoin = "round";
  rr(g, lw / 2, lw / 2, W - lw, H - lw, H * 0.12); g.fillStyle = PS_PAL.liveFrame; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  // a soft top highlight on the frame
  rr(g, lw * 2, lw * 2, W - lw * 4, H * 0.06, H * 0.04); g.fillStyle = "rgba(255,255,255,0.12)"; g.fill();
  const sx = rim, sy = rim, sw = W - 2 * rim, sh = H - 2 * rim;
  rr(g, sx, sy, sw, sh, H * 0.06);
  const gr = g.createLinearGradient(0, sy, 0, sy + sh); gr.addColorStop(0, "#2c3152"); gr.addColorStop(1, PS_PAL.liveScreen);
  g.fillStyle = gr; g.fill(); g.lineWidth = lw * 0.7; g.stroke();
  g.save(); rr(g, sx, sy, sw, sh, H * 0.06); g.clip();
  for (let y = sy; y < sy + sh; y += H * 0.03) { g.fillStyle = "rgba(255,255,255,0.035)"; g.fillRect(sx, y, sw, H * 0.012); }
  // a glossy diagonal sheen
  g.beginPath(); g.moveTo(sx + sw * 0.55, sy); g.lineTo(sx + sw * 0.8, sy); g.lineTo(sx + sw * 0.45, sy + sh); g.lineTo(sx + sw * 0.2, sy + sh); g.closePath();
  g.fillStyle = "rgba(255,255,255,0.05)"; g.fill();
  g.restore();
  // the red dot + "LIVE" (upper part of the screen)
  const cy = sy + sh * 0.34, cap = sh * 0.46;
  const dx = sx + sw * 0.15, dr = cap * 0.34;
  const glow = g.createRadialGradient(dx, cy, 0, dx, cy, dr * (2.2 + 0.6 * dot)); glow.addColorStop(0, `rgba(255,80,70,${0.35 + 0.35 * dot})`); glow.addColorStop(1, "rgba(255,80,70,0)");
  g.fillStyle = glow; g.fillRect(dx - dr * 3, cy - dr * 3, dr * 6, dr * 6);
  disc(g, dx, cy, dr, dot > 0.5 ? "#ff5a50" : PS_PAL.liveRed, lw * 0.6);
  disc(g, dx - dr * 0.3, cy - dr * 0.3, dr * 0.28, "rgba(255,255,255,0.55)");
  capsText(g, "LIVE", sx + sw * 0.6, cy, cap, sw * 0.7, PS_PAL.liveRed, { stroke: lw * 1.3, sc: "#fff0e8", minCond: 0.7 });
  capsText(g, "LIVE", sx + sw * 0.6, cy, cap, sw * 0.7, PS_PAL.liveRed, { stroke: lw * 0.5, minCond: 0.7 });
  // the fat red X over "LIVE"
  g.save(); g.globalAlpha = 0.92; drawCross(g, sx + sw * 0.53, cy, sw * 0.8, sh * 0.46, 1, 1, PS_PAL.crossRed); g.restore();
  g.restore();
  // the "REPLAY" stamp slapped across the lower half (overhangs the frame's bottom rim)
  drawStamp(g, "REPLAY", W * 0.5, H * 0.74, W * 0.9, H * 0.36, -0.09, PS_PAL.stampRed, 1);
};

// ======================================== THE PARK PICTURE ========================================
/** THE PARK PICTURE into the box (x, y, w, h): bfly 0..1 the butterfly's landing (0 = up in the sky screen-left, 1 = ON the flower), flap 0..1
 *  its wing phase, ink line width scale lwK */
export const drawParkPic = (g: G, x: number, y: number, w: number, h: number, bfly = 1, flap = 0.5, lwK = 1) => {
  const lw = Math.max(2, h * 0.012 * lwK), u = (a: number) => x + a * w, v = (b: number) => y + b * h, s = Math.min(w, h);
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.lineJoin = "round"; g.lineCap = "round";
  // sky
  const sk = g.createLinearGradient(0, y, 0, v(0.62)); sk.addColorStop(0, "#9a7ae0"); sk.addColorStop(0.55, "#ff9a7a"); sk.addColorStop(1, "#ffc860");
  g.fillStyle = sk; g.fillRect(x, y, w, h);
  // the low sun (screen-right) + halo
  const sg = g.createRadialGradient(u(0.8), v(0.42), 0, u(0.8), v(0.42), s * 0.28); sg.addColorStop(0, "rgba(255,240,180,0.9)"); sg.addColorStop(1, "rgba(255,220,150,0)");
  g.fillStyle = sg; g.fillRect(x, y, w, h);
  disc(g, u(0.8), v(0.42), s * 0.09, "#fff2b0", lw); disc(g, u(0.8), v(0.42), s * 0.065, "#fffbe0");
  // two soft clouds
  for (const [cx, cy, r] of [[0.28, 0.14, 0.06], [0.6, 0.22, 0.045]]) { for (const [ox, oy, k] of [[-1, 0.2, 0.8], [0, 0, 1], [1, 0.25, 0.75]]) ell(g, u(cx + ox * r * 0.9), v(cy + oy * r), s * r * k, s * r * k * 0.75, "#fff8f4"); }
  // far hills
  g.beginPath(); g.moveTo(x, v(0.6)); g.bezierCurveTo(u(0.2), v(0.46), u(0.42), v(0.5), u(0.6), v(0.56)); g.bezierCurveTo(u(0.75), v(0.5), u(0.9), v(0.48), u(1), v(0.54)); g.lineTo(u(1), v(1)); g.lineTo(x, v(1)); g.closePath();
  g.fillStyle = "#7a6ab8"; g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke();
  // lawn
  g.beginPath(); g.moveTo(x, v(0.66)); g.bezierCurveTo(u(0.3), v(0.6), u(0.7), v(0.64), u(1), v(0.6)); g.lineTo(u(1), v(1)); g.lineTo(x, v(1)); g.closePath();
  const lg = g.createLinearGradient(0, v(0.6), 0, v(1)); lg.addColorStop(0, "#8ad048"); lg.addColorStop(1, "#3e8a30"); g.fillStyle = lg; g.fill(); g.lineWidth = lw; g.stroke();
  // the round tree (screen-left)
  g.fillStyle = PS_PAL.trunk; rr(g, u(0.12), v(0.42), w * 0.05, h * 0.26, w * 0.015); g.fill(); g.lineWidth = lw; g.stroke();
  for (const [cx, cy, r] of [[0.1, 0.36, 0.1], [0.2, 0.3, 0.11], [0.15, 0.22, 0.09], [0.07, 0.27, 0.08]]) disc(g, u(cx), v(cy), s * r, PS_PAL.tree, lw);
  for (const [cx, cy, r] of [[0.13, 0.26, 0.05], [0.19, 0.33, 0.04]]) disc(g, u(cx), v(cy), s * r, "#5ab85a");
  // BEAN's happy face (centre-right)
  const bx = u(0.6), by = v(0.6), br = s * 0.16;
  ell(g, bx, by + br * 1.25, br * 1.05, br * 0.6, PS_PAL.hoodie, lw);
  disc(g, bx, by, br, PS_PAL.skin, lw);
  g.beginPath(); g.moveTo(bx - br * 1.02, by - br * 0.05); g.bezierCurveTo(bx - br * 1.1, by - br * 1.2, bx + br * 0.9, by - br * 1.35, bx + br * 1.02, by - br * 0.1);
  g.bezierCurveTo(bx + br * 0.5, by - br * 0.55, bx, by - br * 0.75, bx - br * 0.3, by - br * 0.45); g.bezierCurveTo(bx - br * 0.6, by - br * 0.5, bx - br * 0.85, by - br * 0.3, bx - br * 1.02, by - br * 0.05);
  g.fillStyle = PS_PAL.hair; g.fill(); g.lineWidth = lw; g.stroke();
  for (const sx of [-1, 1]) { ell(g, bx + sx * br * 0.36, by + br * 0.05, br * 0.17, br * 0.21, "#ffffff", lw * 0.8); disc(g, bx + sx * br * 0.36 - br * 0.05, by + br * 0.08, br * 0.09, INK); disc(g, bx + sx * br * 0.36 - br * 0.08, by + br * 0.02, br * 0.035, "#ffffff"); }
  disc(g, bx, by + br * 0.32, br * 0.13, "#e8303a", lw * 0.7);
  g.beginPath(); g.arc(bx, by + br * 0.42, br * 0.36, 0.2 * Math.PI, 0.8 * Math.PI); g.lineWidth = lw * 1.2; g.strokeStyle = INK; g.stroke();
  for (const sx of [-1, 1]) ell(g, bx + sx * br * 0.66, by + br * 0.42, br * 0.14, br * 0.09, "rgba(255,120,120,0.55)");
  // THE FLOWER (screen-left of centre) + the butterfly
  const fx = u(0.3), fy = v(0.72), fr = s * 0.07;
  g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx, v(0.98)); g.lineWidth = lw * 2.2; g.strokeStyle = INK; g.stroke(); g.lineWidth = lw * 1.2; g.strokeStyle = PS_PAL.leaf; g.stroke();
  ell(g, fx - fr * 0.9, v(0.88), fr * 0.8, fr * 0.4, PS_PAL.leaf, lw * 0.8, -0.4); ell(g, fx + fr * 0.9, v(0.9), fr * 0.8, fr * 0.4, PS_PAL.leaf, lw * 0.8, 0.4);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; ell(g, fx + Math.cos(a) * fr * 0.85, fy + Math.sin(a) * fr * 0.85, fr * 0.55, fr * 0.38, PS_PAL.flowerHero, lw * 0.7, a); }
  disc(g, fx, fy, fr * 0.55, PS_PAL.flowerEye, lw * 0.8);
  const k = cl(bfly), bxx = fx + (1 - k) * (-w * 0.12) + (1 - k) * Math.sin(k * 7) * w * 0.03, byy = fy - fr * 1.75 - (1 - k) * h * 0.3;
  const wo = 0.35 + 0.65 * Math.abs(Math.cos(flap * Math.PI)), bw = s * 0.085;
  for (const sx of [-1, 1]) {
    ell(g, bxx + sx * bw * 0.55 * wo, byy - bw * 0.25, bw * 0.6 * wo, bw * 0.55, PS_PAL.bflyA, lw * 0.7);
    ell(g, bxx + sx * bw * 0.42 * wo, byy + bw * 0.32, bw * 0.36 * wo, bw * 0.3, "#ff7a3a", lw * 0.7);
  }
  ell(g, bxx, byy, bw * 0.12, bw * 0.5, PS_PAL.bflyBody);
  g.restore();
};
/** the park picture as a static texture (cached; the pieces + the finished wall monitor) */
export const PIC_PX = { w: 960, h: 636 };
let picCanvas: HTMLCanvasElement | null = null;
export const parkPicCanvas = () => {
  if (!picCanvas) { picCanvas = document.createElement("canvas"); picCanvas.width = PIC_PX.w; picCanvas.height = PIC_PX.h; drawParkPic(picCanvas.getContext("2d")!, 0, 0, PIC_PX.w, PIC_PX.h, 1, 0.3); }
  return picCanvas;
};

// ======================================== THE JIGSAW ========================================
/** the knob size (fraction of the cell's short side) + the margin round a piece's cell in its own canvas */
export const KNOB = 0.2, PIECE_PAD = 0.28;
/** the edge sign (+1 tab out / -1 blank in / 0 border) of piece k's edges [top, right, bottom, left] (neighbours agree) */
export const pieceEdges = (k: number): [number, number, number, number] => {
  const c = k % 3, r = Math.floor(k / 3);
  const hE = (cc: number, rr2: number) => ((cc + rr2) % 2 ? 1 : -1);          // the vertical edge right of (cc, rr2)
  const vE = (cc: number, rr2: number) => ((cc + rr2) % 2 ? -1 : 1);         // the horizontal edge below (cc, rr2)
  return [r === 0 ? 0 : -vE(c, r - 1), c === 2 ? 0 : hE(c, r), r === 2 ? 0 : vE(c, r), c === 0 ? 0 : -hE(c - 1, r)];
};
/** the jigsaw outline of a cell (x, y, w, h) with edges [t, r, b, l] */
export const piecePath = (g: G, x: number, y: number, w: number, h: number, e: [number, number, number, number]) => {
  const kn = Math.min(w, h) * KNOB;
  const edge = (ax: number, ay: number, bx: number, by: number, s: number) => {
    // along a->b; the outward normal is to the LEFT of travel in screen coords (we travel clockwise: outward = (dy, -dx))
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), tx = dx / L, ty = dy / L, nx = ty, ny = -tx;
    if (!s) { g.lineTo(bx, by); return; }
    const P = (a: number, n: number): [number, number] => [ax + tx * a * L + nx * n * kn * s, ay + ty * a * L + ny * n * kn * s];
    const p1 = P(0.38, 0), p2 = P(0.36, 0.55), c = P(0.5, 1.15), p3 = P(0.64, 0.55), p4 = P(0.62, 0);
    g.lineTo(...p1);
    g.bezierCurveTo(...P(0.42, 0.25), ...P(0.3, 0.6), ...p2);
    g.bezierCurveTo(...P(0.34, 1.15), ...P(0.42, 1.2), ...c);
    g.bezierCurveTo(...P(0.58, 1.2), ...P(0.66, 1.15), ...p3);
    g.bezierCurveTo(...P(0.7, 0.6), ...P(0.58, 0.25), ...p4);
    g.lineTo(bx, by);
  };
  g.beginPath(); g.moveTo(x, y);
  edge(x, y, x + w, y, e[0]);                       // top: outward = up
  edge(x + w, y, x + w, y + h, e[1]);
  edge(x + w, y + h, x, y + h, e[2]);
  edge(x, y + h, x, y, e[3]);
  g.closePath();
};
/** ONE JIGSAW PIECE k into a canvas of (cw x ch) px = its cell + PIECE_PAD each side: the park picture clipped to the outline + an ink rim +
 *  a soft bevel highlight */
export const drawPiece = (g: G, cw: number, ch: number, k: number) => {
  const pic = parkPicCanvas(), c = k % 3, r = Math.floor(k / 3);
  const iw = cw / (1 + 2 * PIECE_PAD), ih = ch / (1 + 2 * PIECE_PAD), ox = iw * PIECE_PAD, oy = ih * PIECE_PAD;
  const e = pieceEdges(k);
  g.save();
  piecePath(g, ox, oy, iw, ih, e);
  g.save(); g.clip();
  const sx = PIC_PX.w / 3, sy = PIC_PX.h / 3;
  // the picture region of this cell + its pad (sampled from the big picture; outside the picture -> a sky / lawn fill)
  g.fillStyle = r === 2 ? "#6aac48" : "#ffc8a0"; g.fillRect(0, 0, cw, ch);
  g.drawImage(pic, c * sx - sx * PIECE_PAD, r * sy - sy * PIECE_PAD, sx * (1 + 2 * PIECE_PAD), sy * (1 + 2 * PIECE_PAD), 0, 0, cw, ch);
  // a soft top-left bevel light + bottom-right shade
  const bg = g.createLinearGradient(0, 0, cw, ch); bg.addColorStop(0, "rgba(255,255,255,0.18)"); bg.addColorStop(0.5, "rgba(255,255,255,0)"); bg.addColorStop(1, "rgba(40,20,60,0.14)");
  g.fillStyle = bg; g.fillRect(0, 0, cw, ch);
  g.restore();
  piecePath(g, ox, oy, iw, ih, e);
  g.lineJoin = "round"; g.lineWidth = Math.max(4, iw * 0.035); g.strokeStyle = INK; g.stroke();
  g.restore();
};

// ======================================== THE LIGHT TABLE ========================================
/** THE PICTURE's glass (W x H px = PIC_W x PIC_H): a cool-cream glow, a soft grid, 9 faint dashed jigsaw slot outlines */
export const drawLightTable = (g: G, W: number, H: number) => {
  const gr = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.7); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#e4f2ff");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(120,150,200,0.18)"; g.lineWidth = 2;
  for (let i = 1; i < 12; i++) { g.beginPath(); g.moveTo((i / 12) * W, 0); g.lineTo((i / 12) * W, H); g.stroke(); g.beginPath(); g.moveTo(0, (i / 12) * H); g.lineTo(W, (i / 12) * H); g.stroke(); }
  g.setLineDash([W * 0.018, W * 0.014]); g.lineWidth = Math.max(4, W * 0.008); g.strokeStyle = "rgba(70,90,160,0.7)";
  for (let k = 0; k < 9; k++) { const c = k % 3, r = Math.floor(k / 3); piecePath(g, (c * W) / 3, (r * H) / 3, W / 3, H / 3, pieceEdges(k)); g.stroke(); }
  g.setLineDash([]);
  g.lineWidth = Math.max(6, W * 0.012); g.strokeStyle = INK; g.strokeRect(0, 0, W, H);
};

// ======================================== THE WALL MONITOR ========================================
/** THE WALL MONITOR's screen (W x H px): soft static (step = the 4-frame static pattern index) blended into the finished picture (pic 0..1) */
export const drawStatic = (g: G, W: number, H: number, step: number, pic: number) => {
  if (pic < 1) {
    g.fillStyle = PS_PAL.staticA; g.fillRect(0, 0, W, H);
    const n = 56, m = Math.round((n * H) / W), cw = W / n, chh = H / m;
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
      const q = hs(i + step * 31.7, j + step * 17.3);
      g.fillStyle = q < 0.33 ? PS_PAL.staticB : q < 0.66 ? "#a8b2cc" : "#e2e8f4"; g.fillRect(i * cw, j * chh, cw + 1, chh + 1);
    }
    const by = ((step * 0.37) % 1) * H; g.fillStyle = "rgba(255,255,255,0.22)"; g.fillRect(0, by, W, H * 0.08);
  }
  if (pic > 0) { g.save(); g.globalAlpha = cl(pic); g.drawImage(parkPicCanvas(), 0, 0, W, H); g.restore(); }
  // a soft screen vignette + gloss
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.65); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(20,10,40,0.28)");
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.beginPath(); g.moveTo(W * 0.62, 0); g.lineTo(W * 0.82, 0); g.lineTo(W * 0.6, H); g.lineTo(W * 0.4, H); g.closePath(); g.fillStyle = "rgba(255,255,255,0.06)"; g.fill();
};

// ======================================== THE "ON AIR" LAMP ========================================
/** THE ON AIR lamp's glass face (W x H px): a red glass panel, fat cream "ON AIR" (cap ~0.6 H), a soft inner glow + gloss */
export const drawOnAir = (g: G, W: number, H: number) => {
  const gr = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.6); gr.addColorStop(0, "#ff5a4a"); gr.addColorStop(1, "#c81a24");
  rr(g, 0, 0, W, H, H * 0.18); g.fillStyle = gr; g.fill();
  capsText(g, "ON AIR", W / 2, H * 0.52, H * 0.6, W * 0.9, PS_PAL.onAirText, { minCond: 0.6, stroke: H * 0.05, sc: "#7a0a14" });
  g.beginPath(); rr(g, W * 0.04, H * 0.06, W * 0.92, H * 0.18, H * 0.09); g.fillStyle = "rgba(255,255,255,0.18)"; g.fill();
};

// ======================================== THE EDIT MONITOR ========================================
/** THE EDIT MONITOR (W x H px): mon 0..1 warm-up (dark standby blue -> the paused frame), movie 0..1 (the play fades up), ph (frames since
 *  play: the butterfly lands + flaps, loops), synced (the "SYNCED" stamp's slam scale), sk (0..1 the stamp's fade-in) */
export const drawEdMon = (g: G, W: number, H: number, mon: number, movie: number, ph: number, synced: number, sk: number) => {
  g.fillStyle = "#1c2a4a"; g.fillRect(0, 0, W, H);
  const lit = cl(mon);
  if (lit > 0) {
    g.save(); g.globalAlpha = 0.35 + 0.65 * lit;
    // the paused frame (butterfly up in the sky) -> the movie (lands over ~40 frames, then perched + flapping)
    const land = movie > 0 ? cl(ph / 36) : 0, flap = movie > 0 ? (ph % 8) / 8 : 0.25;
    drawParkPic(g, 0, 0, W, H, 1 - (1 - land) * (1 - land) * 1, flap, 1.1);
    g.restore();
    if (movie < 1) { g.fillStyle = `rgba(28,42,74,${(1 - lit) * 0.6 + (1 - movie) * 0.25})`; g.fillRect(0, 0, W, H); }
    // a PAUSE (two bars) / PLAY progress bar (no text)
    if (movie < 0.99) { g.save(); g.globalAlpha = 1 - movie; for (const sx of [-1, 1]) { rr(g, W / 2 + sx * W * 0.035 - W * 0.02, H * 0.4, W * 0.04, H * 0.2, W * 0.01); g.fillStyle = "rgba(255,255,255,0.85)"; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); } g.restore(); }
    rr(g, W * 0.05, H * 0.9, W * 0.9, H * 0.035, H * 0.017); g.fillStyle = "rgba(255,255,255,0.4)"; g.fill();
    rr(g, W * 0.05, H * 0.9, W * 0.9 * (0.08 + 0.92 * cl(ph / 58)), H * 0.035, H * 0.017); g.fillStyle = "#ff5a5a"; g.fill();
  }
  // gloss
  g.beginPath(); g.moveTo(W * 0.6, 0); g.lineTo(W * 0.78, 0); g.lineTo(W * 0.55, H); g.lineTo(W * 0.37, H); g.closePath(); g.fillStyle = "rgba(255,255,255,0.05)"; g.fill();
  if (synced > 0.01 && sk > 0.01) {
    g.save(); g.translate(W / 2, H * 0.46); g.scale(synced, synced);
    drawStamp(g, "SYNCED", 0, 0, W * 0.9, H * 0.46, -0.07, "#14903a", sk);
    g.restore();
  }
};

// ======================================== THE DELAY CLOCK ========================================
/** the clock face geometry in face-radius units: the hands (clock angles, 0 = 12 o'clock, cw), the "DELAY" word centre (y down) */
export const CLOCK_HANDS = [2 / 12, 10 / 12];
export const DELAY_Y = 0.42, DELAY_CAP = 0.42;
/** THE DELAY CLOCK's face (S x S px): cream face, ticks, the red wedge between the hands (10 + 2 o'clock: the big lower sector), "DELAY" (white, ink outline),
 *  wedge 0..1 (the soft pulse) */
export const drawClockFace = (g: G, S: number, wedge: number) => {
  const c = S / 2, R = S / 2 - 2, lw = S * 0.018;
  g.save(); g.lineJoin = "round"; g.lineCap = "round";
  disc(g, c, c, R * 0.995, PS_PAL.clockFace, lw);
  // the red GAP WEDGE (between the hands, the lower sector)
  const a0 = -Math.PI / 2 + CLOCK_HANDS[0] * TAU, a1 = -Math.PI / 2 + CLOCK_HANDS[1] * TAU;
  g.beginPath(); g.moveTo(c, c); g.arc(c, c, R * 0.9, a0, a1); g.closePath();
  const wg = g.createRadialGradient(c, c, 0, c, c, R); wg.addColorStop(0, "#ff6a5a"); wg.addColorStop(1, PS_PAL.delayRed);
  g.fillStyle = wg; g.fill(); g.lineWidth = lw * 0.8; g.strokeStyle = INK; g.stroke();
  if (wedge > 0) { g.save(); g.globalAlpha = 0.45 * wedge; g.fillStyle = "#ffd0b0"; g.fill(); g.restore(); }
  // ticks
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU, r0 = R * (i % 3 ? 0.84 : 0.78), r1 = R * 0.92;
    g.beginPath(); g.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0); g.lineTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1); g.lineWidth = lw * (i % 3 ? 0.9 : 1.6); g.strokeStyle = INK; g.stroke();
  }
  // "DELAY" (inside the red lower half)
  capsText(g, "DELAY", c, c + DELAY_Y * R, DELAY_CAP * R, R * 1.5, "#ffffff", { minCond: 0.6, stroke: S * 0.035 });
  // the two fat hands (along the centre line, above the word)
  const hand = (frac: number, len: number, wd: number) => {
    const a = frac * TAU, x = c + Math.sin(a) * len * R, y = c - Math.cos(a) * len * R;
    g.beginPath(); g.moveTo(c, c); g.lineTo(x, y); g.lineWidth = wd + lw * 1.4; g.strokeStyle = INK; g.stroke(); g.lineWidth = wd; g.strokeStyle = PS_PAL.clockHand; g.stroke();
    disc(g, x, y, wd * 0.7, PS_PAL.clockHand, lw * 0.6);
  };
  hand(CLOCK_HANDS[0], 0.78, S * 0.035); hand(CLOCK_HANDS[1], 0.6, S * 0.045);
  disc(g, c, c, S * 0.04, PS_PAL.clockBodyDk, lw * 0.6);
  // gloss
  g.beginPath(); g.ellipse(c - R * 0.3, c - R * 0.45, R * 0.4, R * 0.16, -0.5, 0, TAU); g.fillStyle = "rgba(255,255,255,0.3)"; g.fill();
  g.restore();
};
/** THE blue "LIVE" COVER (W x H px): a rounded blue panel with soft pleats + bold white "LIVE" (ink outline) */
export const drawCover = (g: G, W: number, H: number) => {
  const lw = H * 0.05;
  rr(g, lw / 2, lw / 2, W - lw, H - lw, H * 0.2); g.fillStyle = PS_PAL.liveBlue; g.fill();
  g.save(); g.clip();
  for (let i = 0; i < 9; i++) { const x = (i / 9) * W; const gr = g.createLinearGradient(x, 0, x + W / 9, 0); gr.addColorStop(0, "rgba(255,255,255,0.1)"); gr.addColorStop(1, "rgba(0,0,40,0.12)"); g.fillStyle = gr; g.fillRect(x, 0, W / 9, H); }
  g.restore();
  rr(g, lw / 2, lw / 2, W - lw, H - lw, H * 0.2); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  capsText(g, "LIVE", W / 2, H * 0.52, H * 0.6, W * 0.84, "#ffffff", { minCond: 0.7, stroke: H * 0.07 });
};

// ======================================== THE FILM CANS ========================================
/** a FILM CAN's lid (S x S px): a metal tint disc, a rolled rim, reel holes peeking above + below, the cream label sticker across with bold ink
 *  `label` (cap ~0.27 S), the sticker overhangs the lid a little (alpha outside) */
export const drawCanLid = (g: G, S: number, tintHex: string, label: string) => {
  const c = S / 2, R = S * 0.44, lw = S * 0.016;
  g.save(); g.lineJoin = "round";
  const mg = g.createLinearGradient(0, 0, S, S); mg.addColorStop(0, "#ffffff"); mg.addColorStop(0.35, tintHex); mg.addColorStop(1, new THREE.Color(tintHex).multiplyScalar(0.7).getStyle());
  disc(g, c, c, R, mg, lw);
  disc(g, c, c, R * 0.86, "rgba(255,255,255,0.0)", lw * 0.6);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.3; if (Math.abs(Math.sin(a)) < 0.55) continue; disc(g, c + Math.cos(a) * R * 0.6, c + Math.sin(a) * R * 0.6, R * 0.13, "rgba(36,23,38,0.55)", lw * 0.5); }
  disc(g, c, c - R * 0.66, R * 0.08, "rgba(255,255,255,0.5)");
  // the label sticker (overhangs the lid)
  const sw = S * 0.9, sh = S * 0.46;   // cam pass: a taller sticker = bigger letters (>= 6 % in C3belt)
  rr(g, c - sw / 2, c - sh / 2, sw, sh, sh * 0.22); g.fillStyle = PS_PAL.canLabel; g.fill(); g.lineWidth = lw * 1.2; g.strokeStyle = INK; g.stroke();
  capsText(g, label, c, c + sh * 0.02, sh * 0.72, sw * 0.9, INK, { minCond: 0.62 });
  g.restore();
};
