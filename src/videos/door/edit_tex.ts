// OWNER: agent b (interior). Painted Canvas2D textures for the editing room's big props: the 35 mm FILM STRIP (ten tiny
// painted scenes of BEAN's day on one scrolling atlas), the reel's flange face + its hi-res red HUB (the portal 0 landing),
// the door-shaped SLATE (chalk text, flips SCENE 1: HALLWAY -> SCENE 2: KITCHEN), the floppy SAVE cap, the browser window on
// the monitor (tabs HALLWAY / LEVEL 3 MAP / GET SPOON x, a big spoon page), the desktop, scene TAGS, the clapper stripes and the
// flatbed's little viewing screen. Static textures are cached by key; the ones that change (slate, floppy, browser) are redrawn
// only when their state key changes (Dyn).
import * as THREE from "three";
import { ctex } from "../bridge/paint";

export const INK = "#241726";
const FONT = "'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif";
const HAND = "'Comic Sans MS', 'Chalkboard SE', 'DejaVu Sans', sans-serif";
const MONO = "'JetBrains Mono', 'Courier New', 'DejaVu Sans Mono', monospace";
type G = CanvasRenderingContext2D;
export const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const fillRR = (g: G, x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient, lw = 0, col = INK) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.lineJoin = "round"; g.stroke(); } };
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, lw = 0, col = INK) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = col; g.stroke(); } };
const line = (g: G, pts: [number, number][], lw: number, col = INK) => { g.save(); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.restore(); };
const txt = (g: G, s: string, x: number, y: number, size: number, fill: string, font = FONT, stroke = 0, sc = INK, align: CanvasTextAlign = "center", weight = 900) => {
  g.save(); g.font = `${weight} ${size}px ${font}`; g.textAlign = align; g.textBaseline = "middle"; g.lineJoin = "round";
  if (stroke) { g.lineWidth = stroke; g.strokeStyle = sc; g.strokeText(s, x, y); } g.fillStyle = fill; g.fillText(s, x, y); g.restore();
};
const vg = (g: G, y0: number, y1: number, cols: string[]) => { const gr = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
const clampT = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const hh = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
/** a canvas texture that redraws only when its key changes */
export class Dyn {
  cv: HTMLCanvasElement; tex: THREE.CanvasTexture; key = "";
  constructor(public w: number, public h: number) {
    this.cv = document.createElement("canvas"); this.cv.width = w; this.cv.height = h;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; clampT(this.tex);
  }
  set(key: string, draw: (g: G) => void) { if (key === this.key) return; this.key = key; const g = this.cv.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.w, this.h); draw(g); this.tex.needsUpdate = true; }
}

// ============================================================ the film strip atlas
export const FILM_FRAMES = 10, FILM_PITCH = 0.19;           // frames per tile, metres per frame along the strip
const FD = { w: 512, h: 405 };                              // one scene's design space (drawn scaled into the frame's image area)
const SK = "#ffdcae", HAIR = "#6a4a2e";
/** BEAN's little head + tee (side-on-ish), centre of the head (x, y), head radius r */
const bean = (g: G, x: number, y: number, r: number, o: { eyes?: "open" | "shut" | "dots" | "wide"; mouth?: "smile" | "o" | "flat" | "yell"; body?: boolean; lean?: number } = {}) => {
  const { eyes = "dots", mouth = "flat", body = true } = o;
  if (body) {
    for (let j = 0; j < 5; j++) { g.fillStyle = j % 2 ? "#fff6e8" : "#e8453c"; g.fillRect(x - r * 0.9, y + r * 0.95 + j * r * 0.28, r * 1.8, r * 0.28); }
    g.strokeStyle = INK; g.lineWidth = r * 0.1; g.strokeRect(x - r * 0.9, y + r * 0.95, r * 1.8, r * 1.4);
    g.fillStyle = "#3acf70"; g.fillRect(x - r * 0.9, y + r * 0.9, r * 1.8, r * 0.14);
  }
  ell(g, x, y, r, r, SK, r * 0.1);
  ell(g, x - r * 0.1, y - r * 0.92, r * 0.5, r * 0.3, HAIR, r * 0.08); line(g, [[x - r * 0.2, y - r * 1.15], [x, y - r * 1.4], [x + r * 0.15, y - r * 1.2]], r * 0.14, HAIR);
  if (eyes === "shut") { line(g, [[x - r * 0.55, y - r * 0.1], [x - r * 0.25, y - r * 0.02]], r * 0.1); line(g, [[x + r * 0.25, y - r * 0.02], [x + r * 0.55, y - r * 0.1]], r * 0.1); }
  else if (eyes === "wide") { for (const s of [-1, 1]) { ell(g, x + s * r * 0.38, y - r * 0.12, r * 0.2, r * 0.26, "#fff", r * 0.07); ell(g, x + s * r * 0.38, y - r * 0.1, r * 0.07, r * 0.1, INK); } }
  else for (const s of [-1, 1]) ell(g, x + s * r * 0.38, y - r * 0.1, r * 0.09, r * 0.13, INK);
  if (mouth === "smile") { g.strokeStyle = INK; g.lineWidth = r * 0.09; g.beginPath(); g.arc(x, y + r * 0.2, r * 0.32, 0.15, Math.PI - 0.15); g.stroke(); }
  else if (mouth === "o") ell(g, x, y + r * 0.42, r * 0.14, r * 0.18, "#7a2a2a", r * 0.07);
  else if (mouth === "yell") ell(g, x, y + r * 0.42, r * 0.28, r * 0.24, "#7a2a2a", r * 0.07);
  else line(g, [[x - r * 0.25, y + r * 0.42], [x + r * 0.25, y + r * 0.42]], r * 0.09);
};
const SCENES: ((g: G) => void)[] = [
  // 0 BED: sunny bedroom, Bean asleep, a ringing alarm clock
  (g) => {
    g.fillStyle = "#ffd9a8"; g.fillRect(0, 0, 512, 405); g.fillStyle = "#b8794a"; g.fillRect(0, 300, 512, 105);
    fillRR(g, 300, 40, 130, 120, 8, "#8fd0ff", 8); line(g, [[365, 40], [365, 160]], 6); line(g, [[300, 100], [430, 100]], 6); ell(g, 410, 70, 20, 20, "#fff2a0");
    fillRR(g, 40, 200, 340, 130, 14, "#f6f0e4", 8); fillRR(g, 40, 235, 340, 95, 14, "#5a7cd0", 8);
    for (let i = 0; i < 5; i++) line(g, [[90 + i * 60, 240], [90 + i * 60, 322]], 5, "#7e9ae8");
    fillRR(g, 50, 190, 110, 60, 20, "#fffaf0", 7); bean(g, 112, 205, 40, { eyes: "shut", mouth: "o", body: false });
    txt(g, "z z z", 190, 150, 50, "#2a3f8a", HAND, 0, INK, "center", 700);
    fillRR(g, 400, 250, 80, 70, 14, "#e8453c", 7); ell(g, 440, 283, 24, 24, "#fff", 5); line(g, [[440, 283], [440, 267]], 4); line(g, [[440, 283], [452, 289]], 4); line(g, [[400, 244], [388, 228]], 5); line(g, [[480, 244], [492, 228]], 5);
  },
  // 1 TOAST: a toaster with two slices popping, a surprised Bean
  (g) => {
    g.fillStyle = "#bfe6c4"; g.fillRect(0, 0, 512, 405); g.fillStyle = "#e8b878"; g.fillRect(0, 290, 512, 115); g.fillStyle = "#c48a50"; g.fillRect(0, 290, 512, 14);
    for (let i = 0; i < 8; i++) { g.strokeStyle = "#9bd0a4"; g.lineWidth = 4; g.strokeRect(i * 64, 0, 64, 64); }
    fillRR(g, 250, 190, 200, 110, 26, "#d8dce8", 8); fillRR(g, 250, 190, 200, 30, 14, "#f4f6fc", 0); line(g, [[240, 260], [250, 260]], 4);
    for (const [x, y] of [[290, 110], [370, 90]]) { g.save(); g.translate(x + 30, y + 40); g.rotate(x > 300 ? 0.14 : -0.1); fillRR(g, -34, -48, 68, 96, 20, "#e8b050", 8); fillRR(g, -26, -40, 52, 80, 14, "#f6d890", 0); g.restore(); }
    fillRR(g, 420, 240, 24, 20, 6, "#e8453c", 5); bean(g, 130, 190, 62, { eyes: "wide", mouth: "o" });
    txt(g, "!", 210, 90, 70, "#e8453c", FONT, 8);
  },
  // 2 HALLWAY: a long hall in perspective, the runner, a red door at the end, small Bean marching with a spoon bubble
  (g) => {
    g.fillStyle = "#f0d8a8"; g.fillRect(0, 0, 512, 405);
    g.fillStyle = "#b8794a"; g.beginPath(); g.moveTo(0, 405); g.lineTo(512, 405); g.lineTo(330, 215); g.lineTo(182, 215); g.closePath(); g.fill();
    g.fillStyle = "#e8d098"; g.beginPath(); g.moveTo(0, 0); g.lineTo(182, 90); g.lineTo(182, 215); g.lineTo(0, 405); g.closePath(); g.fill();
    g.fillStyle = "#dcc088"; g.beginPath(); g.moveTo(512, 0); g.lineTo(330, 90); g.lineTo(330, 215); g.lineTo(512, 405); g.closePath(); g.fill();
    g.fillStyle = "#e0553e"; g.beginPath(); g.moveTo(215, 405); g.lineTo(297, 405); g.lineTo(272, 215); g.lineTo(240, 215); g.closePath(); g.fill();
    fillRR(g, 218, 100, 76, 115, 6, "#c2402e", 7); fillRR(g, 228, 112, 24, 40, 3, "#e0553e", 0); fillRR(g, 260, 112, 24, 40, 3, "#e0553e", 0); ell(g, 232, 170, 6, 6, "#ffd466");
    line(g, [[182, 90], [182, 215], [330, 215], [330, 90]], 7);
    ell(g, 70, 300, 14, 14, "#4a3320"); bean(g, 272, 255, 20, { body: true, mouth: "flat" });
    ell(g, 330, 160, 42, 28, "#fff", 7); txt(g, "SPOON", 330, 160, 22, INK, FONT);
  },
  // 3 KITCHEN: fridge, an open empty drawer, a confused Bean
  (g) => {
    g.fillStyle = "#bfe6c4"; g.fillRect(0, 0, 512, 405); g.fillStyle = "#f4e8d0"; g.fillRect(0, 300, 512, 105);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? "#ffd86a" : "#fff"; g.fillRect(i * 64, 300 + j * 52, 64, 52); }
    fillRR(g, 330, 40, 150, 330, 14, "#f4f6fc", 8); line(g, [[330, 170], [480, 170]], 7); line(g, [[345, 70], [345, 140]], 9); line(g, [[345, 200], [345, 280]], 9);
    for (const [x, y, c] of [[390, 80, "#e8453c"], [420, 100, "#3acf70"], [445, 76, "#3a6ad0"]] as [number, number, string][]) ell(g, x, y, 12, 12, c, 4);
    fillRR(g, 30, 220, 210, 80, 8, "#c48a50", 8); fillRR(g, 50, 240, 170, 40, 6, "#2a1a10", 5);
    bean(g, 180, 150, 54, { eyes: "wide", mouth: "flat" }); txt(g, "?", 255, 85, 80, "#e8453c", FONT, 9); txt(g, "?", 105, 120, 46, "#e8453c", FONT, 6);
  },
  // 4 TEETH: the bathroom mirror, foam
  (g) => {
    g.fillStyle = "#bfe3ff"; g.fillRect(0, 0, 512, 405); fillRR(g, 90, 30, 330, 250, 40, "#eaf6ff", 9);
    fillRR(g, 40, 300, 430, 70, 12, "#fff", 8); ell(g, 255, 320, 70, 14, "#9ad0ee", 5);
    bean(g, 255, 160, 70, { eyes: "open", body: false }); fillRR(g, 195, 215, 130, 40, 18, "#ffffff", 6);
    for (const [x, y, r] of [[205, 232, 16], [230, 244, 14], [270, 244, 16], [300, 232, 14]]) ell(g, x, y, r, r, "#fff", 4);
    line(g, [[320, 195], [395, 140]], 15, "#3a6ad0"); line(g, [[320, 195], [395, 140]], 6, "#ffd23a");
    for (let i = 0; i < 5; i++) ell(g, 120 + i * 70, 305 + (i % 2) * 12, 12, 12, "rgba(255,255,255,.9)", 3);
  },
  // 5 CEREAL: a bowl of cereal, a missing spoon
  (g) => {
    g.fillStyle = "#ffe4a8"; g.fillRect(0, 0, 512, 405); g.fillStyle = "#b8794a"; g.fillRect(0, 280, 512, 125);
    ell(g, 256, 270, 190, 40, "#fff", 8); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(66, 262); g.quadraticCurveTo(256, 450, 446, 262); g.closePath(); g.fill(); g.stroke();
    ell(g, 256, 262, 170, 28, "#f4efe0", 6); for (let i = 0; i < 16; i++) ell(g, 140 + hh(i, 1) * 230, 252 + hh(i, 2) * 20, 14, 10, "#e0a040", 4);
    bean(g, 256, 130, 52, { eyes: "wide", mouth: "o", body: false }); txt(g, "NO SPOON", 256, 55, 36, "#e8453c", FONT, 6);
  },
  // 6 SHOES
  (g) => {
    g.fillStyle = "#e0d4f8"; g.fillRect(0, 0, 512, 405); g.fillStyle = "#c8b8e8"; g.fillRect(0, 290, 512, 115);
    bean(g, 150, 120, 56, { eyes: "open", mouth: "smile", body: true });
    g.save(); g.translate(330, 280); fillRR(g, -120, -60, 240, 90, 36, "#f0a030", 9); fillRR(g, -120, 10, 240, 24, 10, "#fff", 7); fillRR(g, -20, -100, 100, 60, 24, "#f0a030", 9);
    for (let i = 0; i < 3; i++) line(g, [[-70 + i * 40, -50], [-40 + i * 40, -20]], 7, "#fff"); g.restore();
    line(g, [[390, 230], [440, 190], [410, 175]], 9, "#e8453c"); line(g, [[390, 230], [430, 215], [455, 235]], 9, "#e8453c");
  },
  // 7 BUS STOP
  (g) => {
    g.fillStyle = "#a8e0ff"; g.fillRect(0, 0, 512, 405); g.fillStyle = "#8ed07a"; g.fillRect(0, 300, 512, 105); g.fillStyle = "#6a6a78"; g.fillRect(0, 330, 512, 50);
    fillRR(g, 200, 120, 290, 170, 26, "#ffd23a", 9); for (let i = 0; i < 3; i++) fillRR(g, 225 + i * 80, 145, 60, 55, 10, "#bfe9ff", 6);
    ell(g, 250, 295, 30, 30, "#2a2a34", 8); ell(g, 430, 295, 30, 30, "#2a2a34", 8); fillRR(g, 440, 215, 40, 30, 6, "#fff2a0", 5);
    bean(g, 90, 200, 46, { eyes: "open", mouth: "smile" }); line(g, [[132, 250], [165, 215]], 12, SK);
    fillRR(g, 20, 40, 90, 70, 10, "#e8453c", 7); txt(g, "BUS", 65, 76, 32, "#fff", FONT);
  },
  // 8 DOOR: Bean about to go through a big door
  (g) => {
    g.fillStyle = "#f0d8a8"; g.fillRect(0, 0, 512, 405); g.fillStyle = "#b8794a"; g.fillRect(0, 330, 512, 75);
    fillRR(g, 300, 50, 170, 300, 10, "#c2402e", 9); for (const [x, y, h] of [[318, 70, 110], [390, 70, 110], [318, 220, 110], [390, 220, 110]]) fillRR(g, x, y, 62, h, 6, "#e0553e", 5);
    ell(g, 330, 215, 12, 12, "#ffd466", 4); fillRR(g, 345, 180, 80, 20, 4, "#ffd466", 4);
    bean(g, 150, 180, 62, { eyes: "open", mouth: "smile" }); line(g, [[205, 250], [270, 215]], 14, SK); ell(g, 275, 215, 12, 12, SK, 5);
    txt(g, "→", 255, 120, 60, "#e8453c", FONT, 7);
  },
  // 9 SPOON: a big shiny spoon with sparkles
  (g) => {
    g.fillStyle = "#2a2c58"; g.fillRect(0, 0, 512, 405);
    const rg = g.createRadialGradient(256, 200, 20, 256, 200, 260); rg.addColorStop(0, "#5a5ca8"); rg.addColorStop(1, "#2a2c58"); g.fillStyle = rg; g.fillRect(0, 0, 512, 405);
    g.save(); g.translate(256, 205); g.rotate(-0.6); ell(g, 0, -100, 62, 88, "#eef2fc", 9); ell(g, 0, -100, 44, 66, "#b0bcd8", 0); ell(g, -14, -120, 12, 22, "#fff"); g.fillStyle = "#eef2fc"; g.beginPath(); g.moveTo(-14, -20); g.lineTo(14, -20); g.lineTo(20, 160); g.lineTo(-20, 160); g.closePath(); g.fill(); g.stroke(); g.restore();
    for (const [x, y, s] of [[90, 90, 30], [430, 120, 24], [380, 320, 34], [110, 300, 22]]) { g.fillStyle = "#fff2a0"; g.beginPath(); for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4, rr2 = k % 2 ? s * 0.3 : s; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.closePath(); g.fill(); }
  },
];
/** the film strip atlas: 2560 x 324 (10 cells of 256 x 324 along the strip, u along it, v across it): sprocket holes along the
 *  top + bottom edges, a landscape painted scene per cell (image 228 x 180). 1350 px per metre both ways. */
export const filmTex = () => {
  const t = ctex("dr_film", 2560, 324, (g) => {
    g.fillStyle = "#1c1410"; g.fillRect(0, 0, 2560, 324);
    for (let k = 0; k < FILM_FRAMES; k++) {
      g.save(); g.translate(k * 256, 0);
      g.fillStyle = "#2a1c12"; g.fillRect(0, 0, 256, 324);
      for (let h = 0; h < 4; h++) for (const y of [20, 268]) { g.fillStyle = "#f0e0b8"; rr(g, 14 + h * 64, y, 36, 36, 9); g.fill(); g.fillStyle = "#c8a870"; g.fillRect(16 + h * 64, y + 26, 32, 8); }
      g.save(); g.beginPath(); g.rect(14, 72, 228, 180); g.clip(); g.translate(14, 72); g.scale(228 / FD.w, 180 / FD.h); SCENES[k](g); g.restore();
      g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(14, 72, 228, 180);
      g.fillStyle = "rgba(255,170,60,.12)"; g.fillRect(14, 72, 228, 180);
      txt(g, String(k + 1) + "A", 226, 62, 15, "#ffb050", MONO, 0, INK, "center", 700);
      g.restore();
    }
  });
  t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; return t;
};
/** the flatbed's viewing screen (a still of the hallway frame) */
export const viewTex = () => ctex("dr_view", 512, 405, (g) => { SCENES[2](g); g.fillStyle = "rgba(255,200,120,.1)"; g.fillRect(0, 0, 512, 405); txt(g, "REC", 60, 30, 26, "#e8453c", FONT, 5); });
/** a single frame k as a texture (for the pieces on the rail: the same painting as the strip's frames) */
export const frameTex = (k: number) => ctex("dr_frame" + k, 512, 405, (g) => { g.fillStyle = "#2a1c12"; g.fillRect(0, 0, 512, 405); g.save(); g.translate(14, 14); g.scale(484 / 512, 377 / 405); SCENES[k](g); g.restore(); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(14, 14, 484, 377); });

// ============================================================ the reel
/** the front flange: a chrome disc, three big spoke windows showing the wound film, a hub ring (the hub itself is the hi-res disc) */
export const reelFaceTex = () => ctex("dr_reelface", 2048, 2048, (g) => {
  const c = 1024, R = 1024;
  ell(g, c, c, R - 6, R - 6, vg(g, 0, 2048, ["#f4f6fc", "#a8aec0", "#e4e8f4"]), 20);
  g.strokeStyle = "#8a90a8"; g.lineWidth = 6; for (const r of [980, 940, 900]) { g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); }
  g.save(); g.translate(c, c);
  for (let k = 0; k < 3; k++) {
    g.save(); g.rotate((k * 2 * Math.PI) / 3 - Math.PI / 2);
    g.beginPath(); g.arc(0, 0, 790, -0.46, 0.46); g.arc(0, 0, 215, 0.46, -0.46, true); g.closePath();
    g.fillStyle = "#1a1210"; g.fill(); g.save(); g.clip();
    for (let r = 220; r < 800; r += 14) { g.strokeStyle = r % 28 === 0 ? "#3a2616" : "#7a5632"; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, r, -0.6, 0.6); g.stroke(); }
    g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, -300, 800, 120); g.restore();
    g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.restore();
  }
  g.restore();
  ell(g, c, c, 230, 230, vg(g, c - 230, c + 230, ["#dde2f0", "#8a90a8"]), 16);
  txt(g, "REEL 01", c, 1940, 62, "#4a5068", FONT, 0, INK, "center");
});
/** the hi-res hub (r 0.15): red enamel, a brass ring, three ribs, a brass centre cap with a slot, text round the ring */
export const reelHubTex = () => ctex("dr_reelhub", 2048, 2048, (g) => {
  const c = 1024;
  ell(g, c, c, 1010, 1010, "#2a1420", 0);
  ell(g, c, c, 1000, 1000, vg(g, 0, 2048, ["#ff6a52", "#c42a1e", "#8a1c14"]), 24);
  ell(g, c, c, 930, 930, null, 8, "rgba(255,255,255,.25)");
  for (let k = 0; k < 3; k++) {
    g.save(); g.translate(c, c); g.rotate((k * 2 * Math.PI) / 3 + Math.PI / 6); fillRR(g, 280, -90, 640, 180, 70, vg(g, -90, 90, ["#e8483a", "#9a2218"]), 16); g.restore();
  }
  ell(g, c, c, 520, 520, vg(g, c - 520, c + 520, ["#ffe9a0", "#c8962e", "#8a6418"]), 22);
  ell(g, c, c, 440, 440, null, 10, "rgba(60,40,10,.55)");
  // text round the brass ring
  const ring = "BEAN'S BRAIN  ·  HANDLE WITH CARE  ·  MAY FORGET  ·  ";
  g.save(); g.translate(c, c); g.font = `900 78px ${FONT}`; g.fillStyle = "#4a3410"; g.textAlign = "center"; g.textBaseline = "middle";
  for (let i = 0; i < ring.length; i++) { const a = (i / ring.length) * Math.PI * 2 - Math.PI / 2; g.save(); g.rotate(a); g.translate(0, -480); g.fillText(ring[i], 0, 0); g.restore(); }
  g.restore();
  ell(g, c, c, 330, 330, vg(g, c - 330, c + 330, ["#fff4c0", "#d8a840", "#a07824"]), 18);
  ell(g, c, c, 190, 190, vg(g, c - 190, c + 190, ["#9aa0b8", "#e8ecf8"]), 16);
  g.save(); g.translate(c, c); g.rotate(0.5); g.fillStyle = INK; g.fillRect(-170, -20, 340, 40); g.restore();
  for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; ell(g, c + Math.cos(a) * 640, c + Math.sin(a) * 640, 34, 34, "#d8dce8", 8); line(g, [[c + Math.cos(a) * 640 - 22, c + Math.sin(a) * 640], [c + Math.cos(a) * 640 + 22, c + Math.sin(a) * 640]], 7); }
});

// ============================================================ the door slate (chalk on a painted door)
export const SLATE_W = 640, SLATE_H = 1200;
const chalk = (g: G, s: string, x: number, y: number, size: number, a = 1) => { g.save(); g.globalAlpha = a; g.font = `700 ${size}px ${HAND}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#f4f4ea"; g.fillText(s, x, y); g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 1.5; g.strokeText(s, x + 1, y + 1); g.restore(); };
/** step: 0 = SCENE 1: HALLWAY .. 1 = SCENE 2: KITCHEN with a wipe between (0..6); a clap smudge is the clapper's job */
export const drawSlate = (g: G, step: number) => {
  const W2 = SLATE_W, H2 = SLATE_H;
  fillRR(g, 0, 0, W2, H2, 18, vg(g, 0, H2, ["#2f5fa8", "#244a88"]), 0);
  // a classic 4-panel door in painted blue: stiles, rails, slate-black chalk panels
  g.strokeStyle = "#e8e0d0"; g.lineWidth = 6; g.strokeRect(6, 6, W2 - 12, H2 - 12);
  const panel = (x: number, y: number, w: number, h: number) => { fillRR(g, x, y, w, h, 14, "#161a22", 10, "#6a4a2a"); g.save(); rr(g, x, y, w, h, 14); g.clip(); const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, "rgba(255,255,255,.07)"); gr.addColorStop(0.5, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(255,255,255,.04)"); g.fillStyle = gr; g.fillRect(x, y, w, h); g.restore(); };
  panel(70, 70, 500, 470); panel(70, 590, 225, 490); panel(345, 590, 225, 490);
  fillRR(g, 40, 1130, 560, 30, 8, "#e8d8b0", 6);                    // a brass-ish kick strip
  const k = Math.max(0, Math.min(1, step));
  // upper panel: the scene card (cross-fade through a smeared wipe)
  const a1 = Math.max(0, 1 - k * 2), a2 = Math.max(0, k * 2 - 1);
  chalk(g, "SCENE", 320, 160, 68, a1 + 0.0); chalk(g, "1", 320, 280, 150, a1); chalk(g, "HALLWAY", 320, 430, 84, a1);
  chalk(g, "SCENE", 320, 160, 68, a2); chalk(g, "2", 320, 280, 150, a2); chalk(g, "KITCHEN", 320, 430, 84, a2);
  if (k > 0.2 && k < 0.8) { g.save(); g.globalAlpha = 0.28; g.fillStyle = "#d8d8cc"; g.rotate(-0.1); g.fillRect(60, 250, 560, 120); g.restore(); }
  chalk(g, "TAKE", 182, 710, 52); chalk(g, k < 0.5 ? "1" : "2", 182, 810, 120);
  chalk(g, "DIR:", 458, 700, 52); chalk(g, "THE DOOR", 458, 790, 40);
  // doodles: a tiny door + arrow + a smiling sun
  g.strokeStyle = "#f4f4ea"; g.lineWidth = 5; g.strokeRect(410, 850, 80, 130); g.beginPath(); g.moveTo(190, 920); g.lineTo(300, 920); g.lineTo(280, 900); g.moveTo(300, 920); g.lineTo(280, 940); g.stroke();
  g.beginPath(); g.arc(120, 1010, 22, 0, 7); g.stroke(); g.beginPath(); g.arc(120, 1010, 10, 0.2, 2.9); g.stroke();
  chalk(g, "PROD: BEAN'S BRAIN", 320, 1040, 30, 0.9);
};
export const slateStatic = () => ctex("dr_slateframe", 64, 64, (g) => { g.fillStyle = "#e8e0d0"; g.fillRect(0, 0, 64, 64); });
/** the clapper stick stripes (black / white diagonal), 1024 x 128 */
export const stickTex = () => ctex("dr_sticks", 1024, 128, (g) => {
  g.fillStyle = "#f4f4f0"; g.fillRect(0, 0, 1024, 128);
  g.fillStyle = "#1a1a22"; for (let i = -2; i < 14; i++) { g.beginPath(); g.moveTo(i * 96, 128); g.lineTo(i * 96 + 48, 128); g.lineTo(i * 96 + 112, 0); g.lineTo(i * 96 + 64, 0); g.closePath(); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 1016, 120);
});

// ============================================================ the floppy SAVE cap
export const drawFloppy = (g: G, saved: boolean) => {
  fillRR(g, 6, 6, 500, 500, 30, vg(g, 0, 512, ["#4a82e8", "#2a58c0"]), 12);
  g.fillStyle = "#4a82e8"; g.beginPath(); g.moveTo(506, 6); g.lineTo(506, 90); g.lineTo(422, 6); g.closePath(); g.fillStyle = "#2a2230"; g.fill();            // the clipped corner
  fillRR(g, 120, 6, 270, 150, 6, vg(g, 6, 156, ["#f0f2f8", "#a0a8bc"]), 10); fillRR(g, 306, 28, 60, 100, 4, "#2a2230", 6);                                     // the metal shutter + its slot
  line(g, [[132, 26], [132, 136]], 6, "rgba(255,255,255,.7)");
  fillRR(g, 66, 210, 380, 250, 12, saved ? "#c8f4cc" : "#fffaf0", 10);                                                                                       // the label
  for (let i = 0; i < 4; i++) line(g, [[90, 290 + i * 42], [420, 290 + i * 42]], 3, "rgba(80,100,160,.35)");
  txt(g, saved ? "SAVED" : "SAVE", 256, 262, 96, saved ? "#1a8a3a" : "#e8453c", HAND, 6, "#fff", "center", 900);
  if (saved) { g.save(); g.lineCap = "round"; g.strokeStyle = "#1a8a3a"; g.lineWidth = 26; g.beginPath(); g.moveTo(180, 390); g.lineTo(232, 436); g.lineTo(340, 330); g.stroke(); g.restore(); }
  else txt(g, "MY DAY.avi", 256, 405, 40, "#4a5a90", HAND, 0, INK, "center", 700);
};

// ============================================================ the browser window + the desktop
export const BW = 1024, BH = 683;                    // browser window canvas (1.2 x 0.8 m)
/** the browser window (tabs HALLWAY / LEVEL 3 MAP / GET SPOON x; page = a big spoon + "GET SPOON"); xHot = the X is red */
export const drawBrowser = (g: G, xHot: boolean) => {
  fillRR(g, 4, 4, BW - 8, BH - 8, 22, "#eef0f6", 8);
  g.fillStyle = "#c8ccdc"; g.save(); rr(g, 4, 4, BW - 8, 130, 22); g.clip(); g.fillRect(0, 0, BW, 134); g.restore();
  for (const [i, c] of ["#ff6a5a", "#ffc83a", "#4ad06a"].entries()) ell(g, 40 + i * 36, 28, 11, 11, c, 3);
  const tab = (x: number, w: number, label: string, active: boolean) => {
    g.save(); g.beginPath(); g.moveTo(x, 134); g.lineTo(x + 14, 62); g.quadraticCurveTo(x + 18, 52, x + 30, 52); g.lineTo(x + w - 30, 52); g.quadraticCurveTo(x + w - 18, 52, x + w - 14, 62); g.lineTo(x + w, 134); g.closePath();
    g.fillStyle = active ? "#ffffff" : "#aeb4cc"; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore();
    txt(g, label, x + (active ? 42 : w / 2), 96, active ? 36 : 28, active ? "#241726" : "#4a5070", FONT, 0, INK, active ? "left" : "center", 800);
  };
  tab(30, 250, "HALLWAY", false); tab(270, 300, "LEVEL 3 MAP", false); tab(548, 470, "", true);
  // the active tab: a little spoon icon, "GET SPOON", and the close X at its right (centre (906, 96): == TAB_X_AT)
  g.save(); g.translate(600, 98); g.rotate(-0.8); ell(g, 0, -10, 10, 15, "#eef1fa", 4); line(g, [[0, 4], [0, 30]], 7, "#a4aecb"); g.restore();
  txt(g, "GET SPOON", 632, 98, 38, "#241726", FONT, 0, INK, "left", 900);
  ell(g, 906, 96, 30, 30, xHot ? "#ff3a3a" : "#e0e4f0", 6);
  line(g, [[894, 84], [918, 108]], 8, xHot ? "#fff" : "#4a5070"); line(g, [[918, 84], [894, 108]], 8, xHot ? "#fff" : "#4a5070");
  // address bar
  fillRR(g, 28, 150, BW - 56, 56, 28, "#e4e8f4", 5); txt(g, "https://my-brain.local/to-do/get-spoon", 70, 180, 28, "#6a7090", MONO, 0, INK, "left", 700);
  // the page: a big spoon + the task
  g.fillStyle = vg(g, 220, BH - 10, ["#fff8e0", "#ffe4a8"]); g.fillRect(14, 218, BW - 28, BH - 232);
  g.save(); g.translate(300, 450); g.rotate(-0.7);
  g.beginPath(); g.moveTo(-22, -6); g.quadraticCurveTo(-14, 130, -30, 262); g.quadraticCurveTo(0, 290, 30, 262); g.quadraticCurveTo(14, 130, 22, -6); g.closePath(); g.fillStyle = vg(g, 0, 270, ["#e4e8f6", "#a4aecb"]); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  ell(g, 0, -122, 96, 134, vg(g, -260, 10, ["#ffffff", "#c4cce2"]), 12); ell(g, 4, -112, 70, 102, vg(g, -214, -10, ["#d8def0", "#eef1fa"]), 0); ell(g, -38, -160, 14, 40, "rgba(255,255,255,.95)");
  g.restore();
  for (const [x, y, s2] of [[470, 270, 26], [150, 300, 20], [520, 600, 18]]) { g.fillStyle = "#fff2a0"; g.beginPath(); for (let k = 0; k < 8; k++) { const a2 = (k * Math.PI) / 4, r2 = k % 2 ? s2 * 0.3 : s2; g.lineTo(x + Math.cos(a2) * r2, y + Math.sin(a2) * r2); } g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); }
  txt(g, "GET", 700, 330, 120, "#e8453c", FONT, 14, INK); txt(g, "SPOON", 700, 450, 130, "#241726", FONT, 0, INK);
  fillRR(g, 560, 520, 290, 70, 14, "#3acf70", 8); txt(g, "DO IT NOW", 705, 556, 38, "#fff", FONT, 6);
  txt(g, "(priority: URGENT)", 705, 622, 24, "#a04a3a", HAND, 0, INK, "center", 700);
};
/** the monitor's desktop: a deep-blue wallpaper with dithered clouds, desktop icons, a taskbar, a clock */
export const desktopTex = () => ctex("dr_desktop", 1440, 880, (g) => {
  g.fillStyle = vg(g, 0, 880, ["#3a4a9a", "#6a78c8", "#a8b0e8"]); g.fillRect(0, 0, 1440, 880);
  for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(255,255,255,.1)"; g.beginPath(); g.ellipse(80 + hh(i, 3) * 1300, 120 + hh(i, 4) * 520, 120 + hh(i, 5) * 160, 28 + hh(i, 6) * 30, 0, 0, 7); g.fill(); }
  const icon = (x: number, y: number, c: string, label: string) => { fillRR(g, x, y, 90, 100, 14, c, 7); txt(g, label, x + 45, y + 128, 24, "#fff", FONT, 5); };
  icon(40, 40, "#ffd23a", "MEMORIES"); icon(40, 200, "#e8453c", "TO-DO (0)"); icon(40, 360, "#3acf70", "DREAMS"); icon(40, 520, "#a870e8", "TRASH");
  g.fillStyle = "#1a1a2a"; g.fillRect(0, 828, 1440, 52); fillRR(g, 10, 836, 120, 36, 10, "#3a6ad0", 4); txt(g, "START", 70, 855, 24, "#fff");
  txt(g, "10:37 AM", 1370, 855, 26, "#d8dcf0", MONO, 0, INK, "right", 700); txt(g, "now where was I...", 700, 855, 24, "#8a90b8", HAND, 0, INK, "center", 700);
});
/** the desk viewing-screen glow bezel label + misc labels */
export const labelTex = (key: string, text: string, w: number, h: number, bg: string, fg: string, border = INK) => ctex(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = Math.max(6, h * 0.06); g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth);
  txt(g, text, w / 2, h / 2 + h * 0.03, Math.min(h * 0.5, (w * 1.5) / Math.max(5, text.length)), fg, FONT);
});
/** a cardboard scene TAG with a string hole */
export const tagTex = (text: string) => ctex("dr_tag_" + text, 512, 200, (g) => {
  g.fillStyle = "#e8d098"; g.beginPath(); g.moveTo(0, 60); g.lineTo(60, 8); g.lineTo(512, 8); g.lineTo(512, 192); g.lineTo(0, 192); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 12; g.stroke(); ell(g, 52, 62, 14, 14, "#241726");
  txt(g, text, 290, 106, 66, "#3a2616", HAND, 0, INK, "center", 900);
});
