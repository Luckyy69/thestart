// OWNER: props/fx agent. Painted Canvas2D textures + screen drawings for the 3D props (props.ts): the room TV screens
// (SOCK QUEST pixel-art game x3 drawings, the IT SUPPORT video-call frame, the dark glass, "CONTINUE? > YES" x2 blink,
// channel-flip static), the "DO NOT DISTURB: GAMING" door hanger; BRAIN HQ's switchboard LAMP BOARD face (wood panel,
// brass label plates under every lamp, patch jacks), the body-map CHALKBOARD (the foot wiped off step by step, "???"),
// the MISSING: FOOT poster, the brain TV test card + static noise + "NO SIGNAL"; the IT room's WALL SCREEN, the spinner's
// round IT badge (the portal 1 landing, hi-res), the segmented "REBOOTING... nn%" bar, the DIAGNOSTIC CRT (scanning /
// "DAMAGE: NONE ✓"), the FOOT POWER button face (red / green, hi-res: the portal 2 out face) + its "FOOT" plate.
// Static textures are cached by key (bridge/paint ctex); screens whose content changes redraw ONE canvas (Dyn) only when
// their content key changes. Generic designs only: no real logos.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

export const INK = "#241726";
const FONT = "'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif";
const SANS = "Inter, 'Liberation Sans', Arial, 'DejaVu Sans', sans-serif";
const HAND = "'Comic Sans MS', 'Chalkboard SE', 'DejaVu Sans', sans-serif";
const MONO = "'JetBrains Mono', 'Courier New', 'DejaVu Sans Mono', monospace";
type G = CanvasRenderingContext2D;
type P2 = [number, number];
export const rnd = (seed: number, k: number) => { const x = Math.sin(seed * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };
export const txt = (g: G, s: string, x: number, y: number, size: number, fill: string | CanvasGradient, font = FONT, stroke = 0, sc = INK, maxW?: number, weight = 900, align: CanvasTextAlign = "center") => {
  g.save(); g.font = `${weight} ${size}px ${font}`; g.textAlign = align; g.textBaseline = "middle"; g.lineJoin = "round";
  if (stroke) { g.lineWidth = stroke; g.strokeStyle = sc; g.strokeText(s, x, y, maxW); }
  g.fillStyle = fill; g.fillText(s, x, y, maxW); g.restore();
};
export const rr = (g: G, x0: number, y0: number, x1: number, y1: number, r: number) => {
  g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x1, y0, x1, y1, r); g.arcTo(x1, y1, x0, y1, r); g.arcTo(x0, y1, x0, y0, r); g.arcTo(x0, y0, x1, y0, r); g.closePath();
};
const fillRR = (g: G, x0: number, y0: number, x1: number, y1: number, r: number, fill: string | CanvasGradient, w = 0, col = INK) => { rr(g, x0, y0, x1, y1, r); g.fillStyle = fill; g.fill(); if (w) { g.lineWidth = w; g.strokeStyle = col; g.stroke(); } };
const poly = (g: G, pts: P2[], fill: string | CanvasGradient | null, w = 0, col = INK) => {
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (w) { g.lineWidth = w; g.strokeStyle = col; g.lineJoin = "round"; g.stroke(); }
};
const curve = (g: G, pts: P2[], w: number, col: string) => {
  g.save(); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = col; g.lineWidth = w;
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.restore();
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, w = 0, col = INK) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (w) { g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
};
const check = (g: G, x: number, y: number, s: number, w: number, col: string) => curve(g, [[x - 0.5 * s, y], [x - 0.15 * s, y + 0.35 * s], [x + 0.55 * s, y - 0.45 * s]], w, col);
const vg = (g: G, y0: number, y1: number, cols: string[]) => { const gr = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
const clampT = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
/** the power symbol (⏻) drawn as an arc + a bar, centre (x, y), radius r, stroke w */
export const powerIcon = (g: G, x: number, y: number, r: number, w: number, col: string) => {
  g.save(); g.lineCap = "round"; g.strokeStyle = col; g.lineWidth = w;
  g.beginPath(); g.arc(x, y, r, -Math.PI / 2 + 0.75, -Math.PI / 2 - 0.75 + Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(x, y - r * 1.15); g.lineTo(x, y - r * 0.15); g.stroke(); g.restore();
};
/** a canvas texture that redraws only when its content key changes */
export class Dyn {
  cv: HTMLCanvasElement; tex: THREE.CanvasTexture; key = "";
  constructor(public w: number, public h: number, nearest = false) {
    this.cv = document.createElement("canvas"); this.cv.width = w; this.cv.height = h;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; clampT(this.tex);
    if (nearest) { this.tex.magFilter = THREE.NearestFilter; this.tex.minFilter = THREE.LinearFilter; }
  }
  set(key: string, draw: (g: G) => void) {
    if (key === this.key) return;
    this.key = key; const g = this.cv.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.w, this.h); draw(g); this.tex.needsUpdate = true;
  }
}

// ============================================================ the room TV (1024 x 592 screens, 16:9-ish = TV_SIZE)
export const TVW = 1024, TVH = 592;
const pxRect = (g: G, x: number, y: number, w: number, h: number, col: string, s = 8) => { g.fillStyle = col; g.fillRect(Math.round(x / s) * s, Math.round(y / s) * s, Math.round(w / s) * s, Math.round(h / s) * s); };
/** a pixel sprite from rows of chars (palette map), cell size s, top-left (x, y) */
const sprite = (g: G, rows: string[], pal: Record<string, string>, x: number, y: number, s: number) => {
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const c = pal[row[i]]; if (c) { g.fillStyle = c; g.fillRect(x + i * s, y + j * s, s, s); } } });
};
const SOCK = [
  "..kkkk..",
  ".kwwwwk.",
  ".krrrrk.",
  ".kwwwwk.",
  ".krrrrk.",
  ".kwwwwk.",
  ".kwwwwk.",
  ".kwe.wk.",
  ".kwwwwkk",
  "kwwwwwwk",
  "kwwwwwwk",
  ".kkkkkk.",
];
const BUNNY = [
  "..k..k..",
  ".kgk.kgk",
  ".kggkggk",
  "kggggggk",
  "kgwkgwkk",
  "kggggggk",
  ".kkkkkk.",
];
/** SOCK QUEST: a bright pixel-art platformer (v 0..2: the sock hero's jump phase + the coins' spin) */
export const drawGame = (g: G, v: number, dim = 1) => {
  const s = 8;
  g.fillStyle = vg(g, 0, TVH, ["#5ab8ff", "#9ad8ff", "#c8f0ff"]); g.fillRect(0, 0, TVW, TVH);
  // pixel clouds + far hills
  for (const [cx, cy] of [[150, 120], [620, 90], [880, 170]] as P2[]) { pxRect(g, cx - 64, cy, 128, 24, "#ffffff"); pxRect(g, cx - 40, cy - 16, 80, 16, "#ffffff"); }
  for (let i = 0; i < 6; i++) { const x = i * 200 - 40; pxRect(g, x, 330, 160, 140, "#4ac85a"); pxRect(g, x + 24, 306, 112, 24, "#4ac85a"); pxRect(g, x + 48, 290, 64, 16, "#4ac85a"); }
  // ground bricks
  pxRect(g, 0, 470, TVW, TVH - 470, "#c86a2a");
  for (let y = 470; y < TVH; y += 32) for (let x = ((y / 32) % 2) * 32; x < TVW; x += 64) { g.fillStyle = "#8a4418"; g.fillRect(x, y, 6, 32); g.fillRect(0, y, TVW, 4); }
  pxRect(g, 0, 462, TVW, 16, "#6ae05a");
  // floating ? block + platform
  pxRect(g, 560, 300, 160, 32, "#c86a2a"); pxRect(g, 560, 300, 160, 6, "#ffb070");
  pxRect(g, 400, 250, 48, 48, "#ffc828"); txt(g, "?", 424, 276, 36, "#8a4418", FONT, 0);
  // coins (spin: 3 widths)
  for (let i = 0; i < 4; i++) { const cw = [24, 14, 6][(v + i) % 3]; pxRect(g, 600 + i * 34 - cw / 2 + 12, 250, cw, 32, "#ffe040"); }
  // the dust bunny enemy walking
  sprite(g, BUNNY, { k: "#241726", g: "#b8b8c8", w: "#ffffff" }, 780 - v * 16, 406, s);
  // the sock hero jumping (3 heights)
  const hy = [406, 330, 280][v];
  sprite(g, SOCK, { k: "#241726", w: "#ffffff", r: "#e8302a", e: "#241726" }, 220, hy - 40, s);
  if (v > 0) pxRect(g, 232, hy + 64, 40, 8, "rgba(255,255,255,0.6)");
  // HUD
  txt(g, "SOCK QUEST", TVW / 2, 46, 52, "#ffe040", FONT, 10, INK, 700, 900);
  txt(g, "SCORE 004200", 32, 100, 30, "#ffffff", MONO, 6, INK, 400, 800, "left");
  for (let i = 0; i < 3; i++) { const x = TVW - 150 + i * 42, y = 92; g.fillStyle = "#ff3a5a"; g.beginPath(); g.moveTo(x, y + 12); g.arc(x - 8, y, 10, Math.PI * 0.75, Math.PI * 1.9); g.arc(x + 8, y, 10, Math.PI * 1.1, Math.PI * 0.25); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  if (dim < 1) { g.fillStyle = `rgba(10,10,30,${1 - dim})`; g.fillRect(0, 0, TVW, TVH); }
  scan(g, TVW, TVH);
};
/** the paused game: SOCK QUEST frozen + dimmed, a "PAUSED" banner and the "BRB: SNACK" note with a pixel sandwich (blink: the cursor) */
export const drawPause = (g: G, blink: number, dim = 1) => {
  drawGame(g, 0, 0.5);
  g.fillStyle = "rgba(8,10,40,0.55)"; g.fillRect(0, 0, TVW, TVH);
  const bx = 112, by = 150, bw = 800, bh = 292;
  g.fillStyle = "#0e1230"; g.fillRect(bx - 12, by - 12, bw + 24, bh + 24); g.fillStyle = "#ffe040"; g.fillRect(bx - 4, by - 4, bw + 8, bh + 8); g.fillStyle = "#1a2060"; g.fillRect(bx, by, bw, bh);
  txt(g, "YAWN CHALLENGE", TVW / 2, by + 64, 78, "#ffe040", FONT, 14, INK, 740, 900);
  txt(g, "WATCH 10 YAWNS.", TVW / 2 - 64, by + 150, 40, "#ffffff", FONT, 8, INK, 600, 900);
  txt(g, "DON'T YAWN!", TVW / 2 - 64, by + 206, 40, "#ff8a8a", FONT, 8, INK, 600, 900);
  // a pixel YAWNING face (eyes squeezed shut, a tall open mouth): the game's mascot is losing the challenge
  const sx = 770, sy = by + 124;
  pxRect(g, sx - 64, sy - 64, 128, 128, "#ffe040"); pxRect(g, sx - 72, sy - 56, 144, 112, "#ffe040");
  pxRect(g, sx - 40, sy - 32, 24, 8, "#1a2060"); pxRect(g, sx + 16, sy - 32, 24, 8, "#1a2060");
  pxRect(g, sx - 48, sy - 48, 24, 8, "#1a2060"); pxRect(g, sx + 24, sy - 48, 24, 8, "#1a2060");
  pxRect(g, sx - 24, sy - 8, 48, 64, "#1a2060"); pxRect(g, sx - 16, sy + 32, 32, 16, "#ff6a8a");
  pxRect(g, sx + 80, sy - 72, 16, 16, "#ffffff"); pxRect(g, sx + 104, sy - 96, 24, 24, "#ffffff");
  if (blink) { g.fillStyle = "#ffffff"; g.fillRect(TVW / 2 + 220, by + 190, 18, 34); }
  txt(g, "PRESS START", TVW / 2, by + bh - 28, 26, "#9aa8ff", MONO, 0, INK, 640, 800);
  if (dim < 1) { g.fillStyle = `rgba(10,10,30,${1 - dim})`; g.fillRect(0, 0, TVW, TVH); }
  scan(g, TVW, TVH);
};
/** CRT scanlines + a soft vignette + a glass glare */
const scan = (g: G, w: number, h: number, a = 0.08) => {
  g.fillStyle = `rgba(0,0,0,${a})`; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2);
  const v = g.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, w * 0.62); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.35)");
  g.fillStyle = v; g.fillRect(0, 0, w, h);
  g.fillStyle = "rgba(255,255,255,0.07)"; g.beginPath(); g.moveTo(w * 0.05, 0); g.lineTo(w * 0.42, 0); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.lineTo(0, h * 0.3); g.closePath(); g.fill();
};
/** the IT SUPPORT video call: a blue UI bar on top (red LIVE dot blinking, rec), a dim server-room backdrop for the IT
 *  guy's card (cast puts him on the lower middle), call buttons at the bottom */
export const drawCall = (g: G, dot: number) => {
  g.fillStyle = vg(g, 0, TVH, ["#1a2a5a", "#14204a", "#0c1430"]); g.fillRect(0, 0, TVW, TVH);
  // the backdrop: server racks with blinking LEDs, a poster
  for (const x of [70, 230, 790, 930]) { fillRR(g, x - 60, 150, x + 60, 560, 8, "#0a1028", 4, "#2a3a6a"); for (let j = 0; j < 9; j++) for (let i = 0; i < 4; i++) { g.fillStyle = rnd(x, j * 4 + i) > 0.6 ? "#4aff7a" : rnd(x + 1, j * 4 + i) > 0.7 ? "#ffb02a" : "#22305a"; g.fillRect(x - 44 + i * 26, 175 + j * 40, 12, 8); } }
  fillRR(g, 400, 150, 620, 300, 6, "#f4ecd0", 4); txt(g, "HAVE YOU", 510, 195, 30, INK, FONT, 0); txt(g, "TRIED...?", 510, 245, 34, "#e8402a", FONT, 0);
  // top UI bar
  g.fillStyle = "#2a7ae0"; g.fillRect(0, 0, TVW, 92); g.fillStyle = "#1a5ab0"; g.fillRect(0, 88, TVW, 6);
  txt(g, "IT SUPPORT · LIVE", 100, 47, 44, "#ffffff", SANS, 0, INK, 640, 900, "left");
  ell(g, 58, 47, 20, 20, dot ? "#ff3a3a" : "#7a1a1a", 4, "#ffffff");
  txt(g, "REC", TVW - 40, 47, 32, dot ? "#ff6a6a" : "#9a4a4a", SANS, 0, INK, 120, 900, "right");
  // bottom call buttons (mute / camera / hang up)
  for (const [x, c] of [[TVW / 2 - 130, "#3a4a7a"], [TVW / 2, "#e8302a"], [TVW / 2 + 130, "#3a4a7a"]] as [number, string][]) ell(g, x, TVH - 46, 32, 32, c, 4, "#ffffff");
  scan(g, TVW, TVH, 0.05);
};
/** "CONTINUE? > YES" over the dimmed game (blink 0/1: the cursor) */
export const drawCont = (g: G, blink: number) => {
  drawGame(g, 0, 0.45);
  fillRR(g, 170, 170, TVW - 170, 430, 18, "rgba(10,14,40,0.88)", 8, "#ffe040");
  txt(g, "CONTINUE?", TVW / 2, 250, 92, "#ffffff", FONT, 12, INK, 620);
  txt(g, (blink ? "> " : "   ") + "YES", TVW / 2 - 40, 350, 64, "#7aff9a", MONO, 8, INK, 300, 900);
  txt(g, "NO", TVW / 2 + 170, 350, 52, "#8a8ab0", MONO, 0, INK, 200, 800);
};
/** the switched-off TV: dark grey-green glass with a faint reflection */
export const drawDark = (g: G) => {
  g.fillStyle = vg(g, 0, TVH, ["#1c2622", "#121a18", "#0a100e"]); g.fillRect(0, 0, TVW, TVH);
  g.fillStyle = "rgba(200,230,255,0.06)"; g.beginPath(); g.moveTo(80, 0); g.lineTo(420, 0); g.lineTo(220, TVH); g.lineTo(-40, TVH); g.closePath(); g.fill();
  g.fillStyle = "rgba(200,230,255,0.04)"; g.beginPath(); g.moveTo(520, 0); g.lineTo(600, 0); g.lineTo(420, TVH); g.lineTo(340, TVH); g.closePath(); g.fill();
};
/** the channel-flip static (v two drawings) */
export const drawFlip = (g: G, v: number) => {
  const cs = 8;
  for (let y = 0; y < TVH; y += cs) for (let x = 0; x < TVW; x += cs) { const k = rnd(7 + v, x * 0.37 + y * 1.31); const c = Math.round(40 + 200 * k); g.fillStyle = `rgb(${c},${c},${c})`; g.fillRect(x, y, cs, cs); }
  g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(0, (v ? 0.3 : 0.62) * TVH, TVW, 30);
};
/** the "DO NOT DISTURB: GAMING" door hanger (256 x 640): a card with a round hole at the top */
export const hangerTex = () => clampT(ctex("as_hanger", 256, 640, (g) => {
  g.beginPath(); rr(g, 12, 12, 244, 628, 30); g.fillStyle = "#ffd23a"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.save(); g.globalCompositeOperation = "destination-out"; ell(g, 128, 92, 52, 52, "#000"); g.restore();
  ell(g, 128, 92, 52, 52, null, 8);
  txt(g, "DO NOT", 128, 210, 44, "#e8302a", FONT, 0); txt(g, "DISTURB", 128, 262, 42, "#e8302a", FONT, 0);
  fillRR(g, 30, 302, 226, 310, 4, INK);
  txt(g, "GAMING", 128, 358, 46, INK, FONT, 0);
  txt(g, "IN", 128, 410, 36, INK, FONT, 0); txt(g, "PROGRESS", 128, 456, 34, INK, FONT, 0);
  // a little gamepad doodle
  fillRR(g, 62, 512, 194, 580, 30, "#2a7ae0", 6); ell(g, 96, 546, 10, 10, "#ffffff"); ell(g, 160, 538, 8, 8, "#ffffff"); ell(g, 176, 556, 8, 8, "#ffffff");
}));

// ============================================================ BRAIN HQ
/** the LAMP BOARD face (2048 x 1186 for 1.9 x 1.1 m): a polished wood panel with brass label plates under every lamp
 *  (u, v = lamp centres in 0..1 board coordinates), engraved labels, and patch-cord jacks under each plate */
export const lampBoardTex = (lamps: { u: number; v: number; label: string; foot: boolean }[]) => clampT(ctex("as_lampboard", 2048, 1186, (g) => {
  const W2 = 2048, H2 = 1186;
  g.fillStyle = vg(g, 0, H2, ["#8a5a32", "#6e4424", "#5a3418"]); g.fillRect(0, 0, W2, H2);
  for (let i = 0; i < 60; i++) { const y = rnd(3, i) * H2; curve(g, [[0, y], [W2 * 0.3, y + 6 * Math.sin(i)], [W2 * 0.7, y - 5 * Math.cos(i)], [W2, y + 4]], 2 + 3 * rnd(4, i), `rgba(40,20,8,${0.12 + 0.12 * rnd(5, i)})`); }
  // brass edge trim + a title plate
  g.lineWidth = 28; g.strokeStyle = "#c89a48"; g.strokeRect(14, 14, W2 - 28, H2 - 28); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(2, 2, W2 - 4, H2 - 4); g.strokeRect(30, 30, W2 - 60, H2 - 60);
  fillRR(g, W2 / 2 - 360, 44, W2 / 2 + 360, 118, 14, vg(g, 44, 118, ["#ffe8a0", "#c8962e"]), 6);
  txt(g, "SWITCHBOARD · BODY LINES", W2 / 2, 83, 46, "#3a2410", FONT, 0, INK, 680);
  for (const l of lamps) {
    const x = l.u * W2, y = l.v * H2;
    // a dark recess behind the lamp (the 3D lamp sits on it)
    ell(g, x, y, 82, 82, "#2a1a10", 6);
    // the label plate
    const py = y + 128;
    fillRR(g, x - 160, py - 36, x + 160, py + 36, 10, vg(g, py - 36, py + 36, l.foot ? ["#ffffff", "#ffd0c0"] : ["#fff4c8", "#d6a850"]), 6);
    txt(g, l.label, x, py + 2, l.label.length > 9 ? 36 : 46, l.foot ? "#c8201a" : "#3a2410", FONT, 0, INK, 290);
    // two patch jacks under the plate
    for (const dx of [-40, 40]) { ell(g, x + dx, py + 72, 16, 16, "#c89a48", 5); ell(g, x + dx, py + 72, 7, 7, "#120a06"); }
  }
}));
/** the CHALKBOARD (1024 x 1348 for 0.95 x 1.25 m): a chalk outline of BEAN (bean head, messy hair, stick limbs) with
 *  labelled arrows (all ✓); e 0..1 wipes the FOOT + its arrow off with a sponge smudge (left to right), "???" chalked in
 *  from 0.8. The foot sits at FOOT_UV (0..1 board coords: fx puts chalk dust there). */
export const CHART_FOOT_UV: P2 = [0.63, 0.83];
export const drawChart = (g: G, e: number) => {
  const W2 = 1024, H2 = 1348;
  g.fillStyle = vg(g, 0, H2, ["#2e4a3c", "#26402f", "#20382a"]); g.fillRect(0, 0, W2, H2);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + 0.03 * rnd(11, i)})`; ell(g, rnd(12, i) * W2, rnd(13, i) * H2, 60 + 120 * rnd(14, i), 20 + 40 * rnd(15, i), g.fillStyle as string); }
  const chalk = (pts: P2[], w = 9, col = "rgba(244,244,236,0.92)") => curve(g, pts, w, col);
  const cl = (s: string, x: number, y: number, size: number, col = "rgba(244,244,236,0.95)", align: CanvasTextAlign = "center") => txt(g, s, x, y, size, col, HAND, 0, INK, undefined, 700, align);
  cl("BODY MAP", W2 / 2, 80, 76);
  chalk([[300, 128], [724, 128]], 6);
  // BEAN: bean head + hair, a body, arms, legs
  const cx = 470;
  g.save(); g.strokeStyle = "rgba(244,244,236,0.92)"; g.lineWidth = 10; g.beginPath(); g.ellipse(cx, 330, 120, 140, 0, 0, Math.PI * 2); g.stroke(); g.restore();
  chalk([[cx - 70, 200], [cx - 40, 160], [cx - 10, 196], [cx + 20, 150], [cx + 50, 196], [cx + 80, 168]], 9);
  chalk([[cx - 40, 320], [cx - 40, 330]], 14); chalk([[cx + 40, 320], [cx + 40, 330]], 14); chalk([[cx - 40, 395], [cx, 412], [cx + 40, 395]], 8);
  g.save(); g.strokeStyle = "rgba(244,244,236,0.92)"; g.lineWidth = 10; g.beginPath(); g.ellipse(cx, 640, 105, 170, 0, 0, Math.PI * 2); g.stroke(); g.restore();
  chalk([[cx - 100, 560], [cx - 200, 650], [cx - 230, 740]], 10); chalk([[cx + 100, 560], [cx + 200, 640], [cx + 240, 720]], 10);
  chalk([[cx - 50, 800], [cx - 70, 960], [cx - 80, 1110]], 10); chalk([[cx + 50, 800], [cx + 70, 960], [cx + 80, 1080]], 10);
  // the left foot (theirs: viewer's left) + the RIGHT foot (screen right: the one that gets erased)
  chalk([[cx - 80, 1110], [cx - 150, 1120], [cx - 160, 1150], [cx - 60, 1150], [cx - 80, 1110]], 9);
  const fx0 = CHART_FOOT_UV[0] * W2, fy0 = CHART_FOOT_UV[1] * H2;
  chalk([[cx + 80, 1080], [fx0 - 20, fy0 - 10], [fx0 + 70, fy0 + 10], [fx0 + 60, fy0 + 40], [cx + 70, fy0 + 40], [cx + 80, 1080]], 9);
  for (let i = 0; i < 5; i++) ell(g, fx0 + 60 + 4 * i, fy0 - 10 + 12 * i, 7, 6, "rgba(244,244,236,0.92)");
  // labelled arrows (all ticked)
  const arrow = (x0: number, y0: number, x1: number, y1: number) => { chalk([[x0, y0], [x1, y1]], 6); const a = Math.atan2(y1 - y0, x1 - x0); chalk([[x1 - 24 * Math.cos(a - 0.5), y1 - 24 * Math.sin(a - 0.5)], [x1, y1], [x1 - 24 * Math.cos(a + 0.5), y1 - 24 * Math.sin(a + 0.5)]], 6); };
  const tick = (x: number, y: number) => check(g, x, y, 34, 7, "rgba(150,255,160,0.95)");
  cl("HAIR", 150, 190, 46); tick(240, 190); arrow(160, 220, cx - 75, 215);
  cl("NOSE", 840, 300, 46); tick(930, 300); arrow(790, 320, cx + 30, 360);
  cl("TUMMY", 135, 630, 46); tick(245, 632); arrow(180, 660, cx - 60, 650);
  cl("KNEE", 820, 920, 46); tick(905, 920); arrow(780, 935, cx + 75, 955);
  cl("FOOT", 860, 1140, 50); tick(950, 1140); arrow(800, 1160, fx0 + 80, fy0 + 20);
  // the sponge wipe: a smudged swath erasing the foot + its arrow + label, left to right
  if (e > 0.01) {
    const x0 = fx0 - 60, x1 = 1010, xe = x0 + (x1 - x0) * Math.min(1, e / 0.8);
    g.save(); g.beginPath(); g.rect(x0 - 10, fy0 - 70, xe - x0 + 10, 210); g.clip();
    g.fillStyle = vg(g, fy0 - 70, fy0 + 140, ["#2c4637", "#2a4434", "#24402f"]); g.fillRect(0, 0, W2, H2);
    for (let i = 0; i < 9; i++) curve(g, [[x0 - 20, fy0 - 50 + i * 22], [xe, fy0 - 44 + i * 22 + 6 * Math.sin(i)]], 14, `rgba(230,236,226,${0.05 + 0.05 * rnd(21, i)})`);
    g.restore();
  }
  if (e > 0.8) { const k = Math.min(1, (e - 0.8) / 0.2); cl("???", fx0 + 40, fy0 + 20, 90 * (0.6 + 0.4 * k), `rgba(255,236,150,${0.95 * k})`); }
};
/** the MISSING poster (512 x 640): "MISSING: FOOT / HAVE YOU SEEN THIS FOOT?" + a drawing of the foot */
export const posterTex = () => clampT(ctex("as_poster", 512, 640, (g) => {
  g.fillStyle = "#f6eed2"; g.fillRect(0, 0, 512, 640);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(150,120,60,${0.04 + 0.05 * rnd(31, i)})`; ell(g, rnd(32, i) * 512, rnd(33, i) * 640, 30 + 60 * rnd(34, i), 20 + 30 * rnd(35, i), g.fillStyle as string); }
  g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, 502, 630);
  txt(g, "MISSING", 256, 78, 86, "#e8302a", FONT, 0, INK, 470);
  txt(g, "FOOT", 256, 160, 74, INK, FONT, 0, INK, 470);
  // the foot drawing (five round toes, a little sleepy face)
  fillRR(g, 96, 210, 416, 470, 20, "#ffffff", 6);
  ell(g, 250, 370, 120, 70, "#ffd0b0", 7);
  for (let i = 0; i < 5; i++) ell(g, 340 + 22 * Math.cos(-1.1 + i * 0.5), 340 + 60 * Math.sin(-1.1 + i * 0.5), 20 - i * 2, 18 - i * 2, "#ffd0b0", 5);
  curve(g, [[200, 360], [225, 372], [250, 360]], 6, INK); curve(g, [[270, 360], [295, 372], [320, 360]], 6, INK);
  txt(g, "HAVE YOU SEEN", 256, 512, 40, INK, FONT, 0, INK, 460);
  txt(g, "THIS FOOT?", 256, 560, 44, INK, FONT, 0, INK, 460);
  txt(g, "reward: 1 sock", 256, 606, 28, "#7a5a3a", HAND, 0, INK, 400, 700);
}));
/** the brain TV test card (1024 x 564): colour bars + a round "BRAIN TV" logo with a cute pink brain */
export const brainTestTex = () => clampT(ctex("as_btv_test", 1024, 564, (g) => {
  const cols = ["#ffffff", "#ffe040", "#40e0e0", "#40e040", "#e040e0", "#e04040", "#4040e0"];
  cols.forEach((c, i) => { g.fillStyle = c; g.fillRect((i * 1024) / 7, 0, 1024 / 7 + 1, 400); });
  for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? "#141414" : cols[6 - i]; g.fillRect((i * 1024) / 7, 400, 1024 / 7 + 1, 44); }
  const gr = g.createLinearGradient(0, 0, 1024, 0); gr.addColorStop(0, "#000"); gr.addColorStop(1, "#fff"); g.fillStyle = gr; g.fillRect(0, 444, 1024, 120);
  ell(g, 512, 230, 170, 170, "#ffffff", 10);
  // the brain: two pink lobes with squiggles
  ell(g, 470, 200, 70, 60, "#ff9ac0", 7); ell(g, 556, 200, 70, 60, "#ff9ac0", 7);
  curve(g, [[440, 180], [470, 165], [490, 195], [470, 220]], 6, "#c8507a"); curve(g, [[530, 190], [560, 170], [590, 200], [560, 225]], 6, "#c8507a");
  ell(g, 485, 205, 6, 7, INK); ell(g, 540, 205, 6, 7, INK); curve(g, [[500, 228], [512, 236], [524, 228]], 5, INK);
  txt(g, "BRAIN TV", 512, 310, 60, INK, FONT, 0, INK, 300);
}));
/** brain TV STATIC (384 x 216, nearest-filtered): v 0..2 noise drawings */
export const brainStaticTex = (v: number) => {
  const t = ctex(`as_btv_static${v}`, 384, 216, (g) => {
    for (let y = 0; y < 216; y += 2) for (let x = 0; x < 384; x += 2) { const k = rnd(17 + v * 3, x * 0.613 + y * 1.917); const c = Math.round(30 + 225 * k * k); g.fillStyle = `rgb(${c},${c},${Math.min(255, c + 12)})`; g.fillRect(x, y, 2, 2); }
    for (let i = 0; i < 4; i++) { g.fillStyle = `rgba(255,255,255,${0.12 + 0.1 * rnd(19, i + v * 5)})`; g.fillRect(0, rnd(18, i + v * 7) * 216, 384, 4 + 8 * rnd(20, i)); }
  });
  clampT(t); t.magFilter = THREE.NearestFilter; return t;
};
/** "NO SIGNAL" box (1024 x 256, transparent around) */
export const noSignalTex = () => clampT(ctex("as_nosignal", 1024, 256, (g) => {
  fillRR(g, 200, 50, 824, 206, 18, "rgba(10,10,20,0.88)", 8, "#ffffff");
  txt(g, "NO SIGNAL", 512, 130, 96, "#ffffff", FONT, 0, INK, 580);
}));

// ============================================================ THE IT ROOM
/** the WALL SCREEN background (2048 x 1224 for WALL_SIZE): deep blue with a header strip and corner details (the spinner,
 *  badge and bar are their own meshes on top) */
export const wallTex = (W2: number, H2: number) => clampT(ctex(`as_wall${H2}`, W2, H2, (g) => {
  const gr = g.createRadialGradient(W2 / 2, H2 * 0.4, 100, W2 / 2, H2 / 2, W2 * 0.6); gr.addColorStop(0, "#1e4a8e"); gr.addColorStop(1, "#0a1a40");
  g.fillStyle = gr; g.fillRect(0, 0, W2, H2);
  g.strokeStyle = "rgba(120,180,255,0.08)"; g.lineWidth = 3; for (let x = 0; x < W2; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H2); g.stroke(); } for (let y = 0; y < H2; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(W2, y); g.stroke(); }
  g.fillStyle = "rgba(40,120,240,0.55)"; g.fillRect(0, 0, W2, 110);
  txt(g, "NERVE IT · SYSTEM RESTORE", 60, 56, 56, "#ffffff", SANS, 0, INK, 1300, 900, "left");
  txt(g, "L FOOT  #A-01", W2 - 60, 56, 44, "#9ad0ff", MONO, 0, INK, 600, 800, "right");
  txt(g, "please do not unplug the foot", W2 / 2, H2 - 60, 40, "rgba(170,210,255,0.8)", SANS, 0, INK, 1400, 600);
}));
/** the spinner's round IT badge (2048 x 2048): the department badge (white disc, blue ring, yellow bolt, "IT") on a
 *  transparent ground: dead centre of the spinner (the portal 1 landing: round into round) */
export const badgeTex = () => clampT(ctex("as_badge", 2048, 2048, (g) => {
  const C = 1024, r = 1000;
  ell(g, C, C, r - 8, r - 8, "#ffffff", 0); g.lineWidth = 60; g.strokeStyle = INK; g.beginPath(); g.arc(C, C, r - 30, 0, Math.PI * 2); g.stroke();
  g.lineWidth = r * 0.14; g.strokeStyle = "#2a7ae0"; g.beginPath(); g.arc(C, C, r * 0.8, 0, Math.PI * 2); g.stroke();
  poly(g, [[C - r * 0.05, C - r * 0.6], [C - r * 0.38, C + r * 0.08], [C - r * 0.08, C + r * 0.08], [C - r * 0.22, C + r * 0.62], [C + r * 0.3, C - r * 0.12], [C + r * 0.02, C - r * 0.12], [C + r * 0.16, C - r * 0.6]], "#ffd23a", r * 0.05);
  txt(g, "IT", C + r * 0.34, C + r * 0.38, r * 0.42, "#2a7ae0", FONT, r * 0.06, INK);
}));
/** the REBOOTING bar (2048 x 400 for 1.2 x 0.234 m): "REBOOTING... nn%" + a segmented retro bar (pct 0..1) */
export const BARW = 2048, BARH = 400;
export const drawBar = (g: G, pct: number) => {
  const n = 20, on = Math.round(pct * n), p = Math.round(pct * 100);
  txt(g, "REBOOTING...", 40, 90, 118, "#ffffff", FONT, 14, "#0a1a40", 1300, 900, "left");
  txt(g, `${p}%`, BARW - 40, 90, 130, "#7affa0", FONT, 14, "#0a1a40", 600, 900, "right");
  fillRR(g, 30, 200, BARW - 30, 370, 26, "#061028", 12, "#9ad0ff");
  const x0 = 64, w = (BARW - 128) / n;
  for (let i = 0; i < n; i++) {
    const lit = i < on;
    fillRR(g, x0 + i * w + 8, 232, x0 + (i + 1) * w - 8, 338, 10, lit ? vg(g, 232, 338, ["#b8ffcc", "#3ae06a", "#1aa04a"]) : "#14244a", 0);
  }
};
/** the DIAGNOSTIC CRT (1024 x 768): green phosphor; ok 0 = "NERVE DIAGNOSTIC... scanning" with a sweeping scan (ph
 *  0..3), ok 1 = "DAMAGE: NONE ✓" in big green */
export const drawDiag = (g: G, ok: number, ph: number) => {
  g.fillStyle = vg(g, 0, 768, ["#0a2a18", "#06200f", "#031408"]); g.fillRect(0, 0, 1024, 768);
  const G1 = "#7aff9a";
  txt(g, "NERVE DIAGNOSTIC", 512, 90, 70, G1, MONO, 0, INK, 940, 800);
  curve(g, [[60, 150], [964, 150]], 6, "rgba(122,255,154,0.6)");
  if (!ok) {
    txt(g, "scanning" + ".".repeat(1 + (ph % 3)), 80, 250, 64, G1, MONO, 0, INK, 860, 700, "left");
    // a little waveform with a sweep line
    const pts: P2[] = []; for (let i = 0; i <= 60; i++) { const x = 80 + i * 14.4; pts.push([x, 470 + 70 * Math.sin(i * 0.6 + ph) * Math.exp(-((i - 30) ** 2) / 300)]); }
    curve(g, pts, 7, G1);
    const sx = 80 + ((ph + 0.5) / 4) * 864; g.fillStyle = "rgba(122,255,154,0.25)"; g.fillRect(sx - 30, 330, 60, 280);
    txt(g, "SIGNAL: ...weird", 80, 660, 52, "rgba(122,255,154,0.8)", MONO, 0, INK, 860, 700, "left");
  } else {
    txt(g, "DAMAGE:", 512, 300, 120, G1, FONT, 0, INK, 900);
    fillRR(g, 150, 380, 874, 560, 24, "rgba(60,255,120,0.16)", 8, G1);
    txt(g, "NONE", 450, 474, 140, "#c8ffd8", FONT, 0, INK, 480);
    check(g, 740, 466, 120, 30, "#c8ffd8");
    txt(g, "just rebooting :)", 512, 660, 52, "rgba(122,255,154,0.85)", MONO, 0, INK, 860, 700);
  }
  g.fillStyle = "rgba(0,0,0,0.18)"; for (let y = 0; y < 768; y += 6) g.fillRect(0, y, 1024, 2);
  const v = g.createRadialGradient(512, 384, 250, 512, 384, 640); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.45)"); g.fillStyle = v; g.fillRect(0, 0, 1024, 768);
};
/** the FOOT POWER button face (2048 x 2048: the portal 2 out face): a glossy red (green = lit) dome face with a white
 *  ⏻ symbol dead centre, a chunky ring rim (the face edge = POWER_D) */
export const powerTex = (green: boolean) => clampT(ctex(`as_power_${green ? "g" : "r"}`, 2048, 2048, (g) => {
  const C = 1024, R = 1012;
  const base = green ? ["#c8ffd0", "#3ae06a", "#108a3a"] : ["#ffb0a0", "#e8302a", "#8a1010"];
  g.fillStyle = "#2a2e3a"; g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.fill();
  const rg = g.createLinearGradient(0, C - R, 0, C + R); rg.addColorStop(0, "#f0f2f8"); rg.addColorStop(0.5, "#9aa2b4"); rg.addColorStop(1, "#5a6274");
  g.fillStyle = rg; g.beginPath(); g.arc(C, C, R - 6, 0, Math.PI * 2); g.fill();
  g.lineWidth = 26; g.strokeStyle = INK; g.beginPath(); g.arc(C, C, R - 14, 0, Math.PI * 2); g.stroke();
  const fg = g.createRadialGradient(C - 260, C - 300, 80, C, C, 860); fg.addColorStop(0, base[0]); fg.addColorStop(0.45, base[1]); fg.addColorStop(1, base[2]);
  g.fillStyle = fg; g.beginPath(); g.arc(C, C, 840, 0, Math.PI * 2); g.fill();
  g.lineWidth = 22; g.strokeStyle = INK; g.stroke();
  powerIcon(g, C, C + 30, 380, 120, INK);
  powerIcon(g, C, C + 30, 380, 84, "#ffffff");
  g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.ellipse(C - 330, C - 420, 230, 110, -0.6, 0, Math.PI * 2); g.fill();
}));
/** the brass "FOOT" plate under the power button (512 x 160) */
export const footPlateTex = () => clampT(ctex("as_footplate", 512, 160, (g) => {
  fillRR(g, 6, 6, 506, 154, 24, vg(g, 6, 154, ["#fff0b0", "#d8a848", "#9a6a1e"]), 8);
  txt(g, "FOOT", 256, 84, 96, "#3a2410", FONT, 0, INK, 420);
  for (const x of [40, 472]) ell(g, x, 80, 12, 12, "#7a5418", 3);
}));
/** the power button's small caption on the wall ("press to reboot", 512 x 96, transparent) */
export const powerCapTex = () => clampT(ctex("as_powercap", 512, 96, (g) => {
  txt(g, "HOLD 3 SEC TO REBOOT", 256, 48, 40, "#cfe4ff", SANS, 0, INK, 490, 800);
}));
