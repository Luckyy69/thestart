// OWNER: agent b (interior). The painted Canvas2D pictures of the Deja machines (static, cached by key via ctex, or Dyn when a
// state changes): the "NOW SHOWING" monitor picture (the street corner in the low sun + BEAN), the console's backlit button NAME
// PLATES ("NEW" / "SEEN IT!"), the FALSE ALARM lightbox face (off / lit), the cabinet drawer label cards (doodles, no words) + the
// hero drawer's label (the NEW MOMENT's smiling face), a cobweb, the alarm lamp's FACE (Dyn), the SCAN SCREEN layers (the cool
// side-view brain base, the HOT frontal-lobe layer, the "MEMORY" label layer), the lab laptop graph, the IN-tray ticket (fx_port
// drawTicket: ONE drawing) and the board's word cards (fx_port drawWordCard). Generic: no logos, no brands, no real images.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { DEJA_PAL, SCAN_MEM_UV, SCAN_FRONT_UV, SCREEN_W, SCREEN_H } from "./story";
import { drawTicket, drawWordCard, drawBtn } from "./fx_port";

type G = CanvasRenderingContext2D;
type P2 = [number, number];
export const INK = "#241726";
export const FONT = "'Arial Black', 'Liberation Sans', 'DejaVu Sans', Arial, sans-serif";
const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export const rr = (g: G, x0: number, y0: number, x1: number, y1: number, r: number) => {
  g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x1, y0, x1, y1, r); g.arcTo(x1, y1, x0, y1, r); g.arcTo(x0, y1, x0, y0, r); g.arcTo(x0, y0, x1, y0, r); g.closePath();
};
const poly = (g: G, pts: P2[], fill: string | CanvasGradient | null, w = 0, col = INK) => {
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (w) { g.lineWidth = w; g.strokeStyle = col; g.lineJoin = "round"; g.stroke(); }
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, w = 0, col = INK) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (w) { g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
};
const line = (g: G, pts: P2[], w: number, col = INK) => { g.save(); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.restore(); };
const vg = (g: G, y0: number, y1: number, cols: string[]) => { const gr = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; };
/** big bold text fitted to a max width (keeps its height; squeezes horizontally only if it must) */
export const fitText = (g: G, s: string, x: number, y: number, size: number, maxW: number, fill: string | CanvasGradient, stroke = 0, sc = INK) => {
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const w = g.measureText(s).width, k = Math.min(1, maxW / w);
  g.translate(x, y); g.scale(k, 1);
  if (stroke) { g.lineWidth = stroke / k; g.strokeStyle = sc; g.strokeText(s, 0, 0); }
  g.fillStyle = fill; g.fillText(s, 0, 0); g.restore();
};
const rnd = (s: number, k: number) => { const x = Math.sin(s * 91.7 + k * 47.3) * 31871.519; return x - Math.floor(x); };

// ============================================================ THE "NOW SHOWING" MONITOR picture (what BEAN sees: the corner)
export const MON_TW = 1024, MON_TH = 640;
export const monitorPicTex = () => clampT(ctex("dj_monpic", MON_TW, MON_TH, (g) => {
  const W = MON_TW, H = MON_TH, hz = H * 0.5;
  // late-afternoon sky: warm at the horizon, blue up top
  g.fillStyle = vg(g, 0, hz, ["#5a8ad8", "#9ab8e8", "#ffc890", "#ffb070"]); g.fillRect(0, 0, W, hz + 4);
  // the low sun out of the cross street (screen-right)
  const sg = g.createRadialGradient(W * 0.86, hz - 40, 0, W * 0.86, hz - 40, 260); sg.addColorStop(0, "rgba(255,250,210,1)"); sg.addColorStop(0.18, "rgba(255,226,150,0.9)"); sg.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = sg; g.fillRect(0, 0, W, hz + 40);
  ell(g, W * 0.86, hz - 40, 44, 44, "#fff6d0");
  // distant houses down the street (blue shade)
  for (let i = 0; i < 6; i++) { const x0 = 40 + i * 92, h = 70 + 40 * rnd(3, i); poly(g, [[x0, hz], [x0, hz - h], [x0 + 40, hz - h - 34], [x0 + 80, hz - h], [x0 + 80, hz]], i % 2 ? "#8a88b8" : "#7a7aa8", 5); }
  // the road + the pavement (warm light, long blue shadows)
  g.fillStyle = vg(g, hz, H, ["#c89a88", "#a87a78"]); g.fillRect(0, hz, W, H - hz);
  poly(g, [[W * 0.22, H], [W * 0.46, hz], [W * 0.66, hz], [W * 0.8, H]], "#f0c8a0", 6);
  for (let i = 1; i < 6; i++) { const u = i / 6, yy = hz + (H - hz) * u * u; line(g, [[W * (0.46 - 0.24 * u * u), yy], [W * (0.66 + 0.14 * u * u), yy]], 3, "rgba(120,80,80,0.5)"); }
  // the CORNER SHOP (screen-right): warm plaster, a striped awning, a bay window, a flower box (no words)
  poly(g, [[W * 0.66, hz + 4], [W * 0.66, H * 0.12], [W, H * 0.02], [W, H]], "#f4b088", 7);
  poly(g, [[W * 0.66, H * 0.12], [W * 0.7, H * 0.1], [W * 0.7, hz], [W * 0.66, hz + 4]], "#d88a70", 6);
  const aw: P2[] = [[W * 0.7, H * 0.26], [W, H * 0.2], [W, H * 0.36], [W * 0.7, H * 0.36]];
  poly(g, aw, "#fff0e0", 0);
  g.save(); poly(g, aw, null); g.clip(); for (let i = 0; i < 8; i++) { g.fillStyle = "#e8404a"; g.fillRect(W * 0.7 + i * 50, 0, 25, H); } g.restore();
  poly(g, aw, null, 7);
  for (let i = 0; i < 6; i++) ell(g, W * 0.72 + i * 50, H * 0.365, 25, 14, i % 2 ? "#e8404a" : "#fff0e0", 5);
  poly(g, [[W * 0.74, H * 0.42], [W * 0.95, H * 0.4], [W * 0.95, H * 0.6], [W * 0.74, H * 0.6]], "#7ac0e8", 7);
  line(g, [[W * 0.845, H * 0.41], [W * 0.845, H * 0.6]], 6);
  poly(g, [[W * 0.73, H * 0.6], [W * 0.96, H * 0.6], [W * 0.95, H * 0.66], [W * 0.74, H * 0.66]], "#9a6a4a", 6);
  for (let i = 0; i < 7; i++) ell(g, W * 0.76 + i * 30, H * 0.585, 15, 13, ["#ff5a7a", "#ffd23a", "#ff8a3a"][i % 3], 4);
  // the long raking shadow of the building over the pavement (blue shade)
  poly(g, [[W * 0.66, hz + 4], [W * 0.22, H], [W * 0.5, H], [W * 0.68, hz + 30]], "rgba(70,70,150,0.35)");
  // BEAN on the corner (tiny, the bean head + his long shadow)
  const bx = W * 0.5, by = H * 0.8;
  poly(g, [[bx - 20, by], [bx - 260, by + 50], [bx - 250, by + 70], [bx + 10, by + 6]], "rgba(60,50,120,0.45)");
  rr(g, bx - 34, by - 120, bx + 34, by, 26); g.fillStyle = "#3a6ad8"; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  ell(g, bx, by - 160, 52, 58, "#ffe0c0", 6);
  ell(g, bx - 16, by - 166, 7, 9, INK); ell(g, bx + 16, by - 166, 7, 9, INK);
  line(g, [[bx - 14, by - 136], [bx, by - 130], [bx + 14, by - 136]], 5);
  // a warm haze
  g.fillStyle = "rgba(255,200,150,0.12)"; g.fillRect(0, 0, W, H);
}));
/** the "NOW SHOWING" marquee plate under the monitor (cream letters on a deep red plate, bulbs) */
export const nowShowingTex = () => clampT(ctex("dj_nowshowing", 1024, 200, (g) => {
  rr(g, 6, 6, 1018, 194, 40); g.fillStyle = vg(g, 0, 200, ["#c0303a", "#8a1824"]); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  rr(g, 26, 26, 998, 174, 28); g.lineWidth = 5; g.strokeStyle = "#ffd27a"; g.stroke();
  fitText(g, "NOW SHOWING", 512, 104, 118, 860, "#fff2c8", 10, INK);
}));

// ============================================================ the console's NAME PLATES (backlit) + the button faces
export const btnPlateTex = (kind: "new" | "seen", lit: boolean) => clampT(ctex(`dj_btnplate2_${kind}_${lit ? 1 : 0}`, 1024, 440, (g) => {
  const col = kind === "new" ? DEJA_PAL.newBtn : DEJA_PAL.seenBtn, s = kind === "new" ? "NEW" : "SEEN IT!";
  rr(g, 8, 8, 1016, 432, 46); g.fillStyle = "#2a2430"; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  rr(g, 36, 36, 988, 404, 30);
  if (lit) { const gr = g.createRadialGradient(512, 220, 40, 512, 220, 560); gr.addColorStop(0, "#fff6d8"); gr.addColorStop(0.55, kind === "new" ? "#c8ffd0" : "#ffd8a0"); gr.addColorStop(1, col); g.fillStyle = gr; }
  else g.fillStyle = kind === "new" ? "#dff4dc" : "#f6e6cc";
  g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  fitText(g, s, 512, 228, 300, 910, lit ? (kind === "new" ? "#0e7a2a" : "#c83a00") : col, 16, INK);
}));
/** the dome face: fx_port drawBtn, the canvas = the bezel radius (the dome is 0.8 of it) */
export const drawBtnFace = (g: G, S: number, kind: "new" | "seen", lit: number, press: number) => {
  g.clearRect(0, 0, S, S); g.fillStyle = "#c8ccd8"; g.fillRect(0, 0, S, S);
  drawBtn(g, S / 2, S / 2, S / 2 - 2, kind, { lit, press });
};

// ============================================================ THE FALSE ALARM lightbox face
export const signFaceTex = (lit: boolean) => clampT(ctex(`dj_fasign_${lit ? 1 : 0}`, 1400, 500, (g) => {
  const W = 1400, H = 500;
  rr(g, 0, 0, W, H, 40); g.fillStyle = lit ? vg(g, 0, H, ["#fff8e8", "#ffe8c8"]) : "#e8dcc8"; g.fill();
  // hazard corners
  for (const [x, y] of [[0, 0], [W, 0], [0, H], [W, H]] as P2[]) { g.save(); g.beginPath(); g.arc(x, y, 92, 0, Math.PI * 2); g.clip(); for (let i = -6; i < 6; i++) { g.fillStyle = i % 2 ? "#ffcc1e" : INK; g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(i * 26, -200, 26, 400); g.restore(); } g.restore(); }
  const red = lit ? DEJA_PAL.alarm : "#b02a2a";
  fitText(g, "FALSE", W / 2, H * 0.29, 222, W * 0.74, red, 18, INK);
  fitText(g, "ALARM", W / 2, H * 0.73, 222, W * 0.74, red, 18, INK);
  rr(g, 12, 12, W - 12, H - 12, 34); g.lineWidth = 22; g.strokeStyle = INK; g.stroke();
}));
/** the sign's back (seen while it is folded up: plain riveted steel, nothing readable) */
export const signBackTex = () => clampT(ctex("dj_fasign_back", 512, 184, (g) => {
  g.fillStyle = vg(g, 0, 184, ["#6a6478", "#4a4458"]); g.fillRect(0, 0, 512, 184);
  for (const x of [24, 488]) for (const y of [24, 160]) ell(g, x, y, 9, 9, "#9a94a8", 3);
  line(g, [[40, 92], [472, 92]], 4, "rgba(30,20,40,0.5)");
}));

// ============================================================ the ARCHIVE: drawer label cards + the hero drawer's label
/** an atlas of 8 little label cards (doodle icons: a sun, a cake, a dog, a key, a star, a boat, a cat, a balloon; no words) */
export const LABEL_N = 8;
export const labelAtlasTex = () => clampT(ctex("dj_labels", 1024, 128, (g) => {
  for (let i = 0; i < LABEL_N; i++) {
    const x0 = i * 128, cx = x0 + 64, cy = 64;
    g.fillStyle = ["#fff6e2", "#f4f0dc", "#fff2e8", "#f0f4e4"][i % 4]; g.fillRect(x0 + 2, 2, 124, 124);
    g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(x0 + 4, 4, 120, 120);
    g.save(); g.lineWidth = 6; g.strokeStyle = INK; g.lineCap = "round"; g.lineJoin = "round";
    const c = ["#ffc23a", "#ff7a9a", "#c8945a", "#e8b84a", "#ffd23a", "#5aa8e8", "#9a9aa8", "#ff5a5a"][i];
    if (i === 0) { ell(g, cx, cy, 22, 22, c, 5); for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; line(g, [[cx + Math.cos(a) * 30, cy + Math.sin(a) * 30], [cx + Math.cos(a) * 42, cy + Math.sin(a) * 42]], 5); } }
    if (i === 1) { poly(g, [[cx - 34, cy + 30], [cx + 34, cy + 30], [cx + 34, cy - 4], [cx - 34, cy - 4]], c, 5); poly(g, [[cx - 34, cy - 4], [cx + 34, cy - 4], [cx + 30, cy - 16], [cx - 30, cy - 16]], "#fff", 5); line(g, [[cx, cy - 16], [cx, cy - 36]], 5); ell(g, cx, cy - 40, 5, 7, "#ffb23a", 3); }
    if (i === 2) { ell(g, cx, cy + 6, 30, 26, c, 5); ell(g, cx - 26, cy - 12, 10, 18, "#8a5a3a", 5); ell(g, cx + 26, cy - 12, 10, 18, "#8a5a3a", 5); ell(g, cx - 10, cy, 4, 5, INK); ell(g, cx + 10, cy, 4, 5, INK); ell(g, cx, cy + 14, 7, 5, INK); }
    if (i === 3) { ell(g, cx - 20, cy, 16, 16, c, 5); ell(g, cx - 20, cy, 5, 5, "#fff6e2", 3); line(g, [[cx - 4, cy], [cx + 38, cy], [cx + 38, cy + 14], [cx + 26, cy], [cx + 26, cy + 10]], 6); }
    if (i === 4) { const pts: P2[] = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 16 : 38; pts.push([cx + Math.cos(a) * r, cy + 4 + Math.sin(a) * r]); } poly(g, pts, c, 5); }
    if (i === 5) { poly(g, [[cx - 40, cy + 12], [cx + 40, cy + 12], [cx + 26, cy + 32], [cx - 26, cy + 32]], c, 5); line(g, [[cx, cy + 12], [cx, cy - 36]], 5); poly(g, [[cx + 2, cy - 34], [cx + 30, cy + 6], [cx + 2, cy + 6]], "#fff", 5); }
    if (i === 6) { ell(g, cx, cy + 8, 30, 26, c, 5); poly(g, [[cx - 28, cy - 4], [cx - 22, cy - 34], [cx - 6, cy - 16]], c, 5); poly(g, [[cx + 28, cy - 4], [cx + 22, cy - 34], [cx + 6, cy - 16]], c, 5); ell(g, cx - 10, cy + 4, 4, 6, INK); ell(g, cx + 10, cy + 4, 4, 6, INK); }
    if (i === 7) { ell(g, cx, cy - 10, 26, 32, c, 5); line(g, [[cx, cy + 22], [cx - 6, cy + 36], [cx + 4, cy + 50]], 4); }
    g.restore();
  }
}));
/** the hero drawer's label: the NEW MOMENT's smiling face (a fresh shiny bean) */
export const heroLabelTex = () => clampT(ctex("dj_herolabel", 256, 160, (g) => {
  g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 256, 160); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, 248, 152);
  ell(g, 128, 82, 46, 52, "#ffe2c4", 6);
  ell(g, 112, 74, 6, 8, INK); ell(g, 144, 74, 6, 8, INK);
  g.save(); g.lineWidth = 6; g.strokeStyle = INK; g.lineCap = "round"; g.beginPath(); g.arc(128, 88, 18, 0.2, Math.PI - 0.2); g.stroke(); g.restore();
  for (const s of [-1, 1]) { const x = 128 + s * 78, y = 40; line(g, [[x - 10, y], [x + 10, y]], 5, "#ffb23a"); line(g, [[x, y - 10], [x, y + 10]], 5, "#ffb23a"); }
}));
/** a dusty cobweb corner (alpha) */
export const cobwebTex = () => clampT(ctex("dj_cobweb", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256); g.strokeStyle = "rgba(240,236,230,0.85)"; g.lineWidth = 3; g.lineCap = "round";
  for (let k = 0; k <= 5; k++) { const a = (k / 5) * (Math.PI / 2); g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 250, Math.sin(a) * 250); g.stroke(); }
  for (let r = 40; r < 240; r += 44) { g.beginPath(); for (let k = 0; k <= 5; k++) { const a = (k / 5) * (Math.PI / 2), rr2 = r * (k % 5 === 0 ? 1 : 0.86); const x = Math.cos(a) * rr2, y = Math.sin(a) * rr2; if (k) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }
}));
/** the empty drawer's inside floor (bare wood + a dust film) */
export const drawerFloorTex = () => clampT(ctex("dj_drawerfloor", 512, 512, (g) => {
  g.fillStyle = "#b88a5a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(120,80,40,${0.15 + 0.2 * rnd(5, i)})`; g.lineWidth = 2 + 4 * rnd(6, i); g.beginPath(); const y = rnd(7, i) * 512; g.moveTo(0, y); g.bezierCurveTo(170, y + 20 * (rnd(8, i) - 0.5), 340, y - 20, 512, y + 10 * (rnd(9, i) - 0.5)); g.stroke(); }
  const gr = g.createRadialGradient(256, 256, 60, 256, 256, 380); gr.addColorStop(0, "rgba(220,210,190,0.25)"); gr.addColorStop(1, "rgba(80,60,40,0.35)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
}));

// ============================================================ THE ALARM LAMP's face (a Dyn: eyes + mouth, drawn on a clear card)
/** mood: 0 calm (sleepy content), 1 "wee-oo" (worried, mouth open, eyes up), sheep 0..1 (embarrassed: eyes down + aside, blush) */
export const drawLampFace = (g: G, S: number, woo: number, sheep: number) => {
  g.clearRect(0, 0, S, S);
  const cx = S / 2, cy = S * 0.52, ex = S * 0.17, ey = cy - S * 0.08, look = -0.6 * sheep, up = 0.5 * woo * (1 - sheep);
  g.save();
  // white eye discs + pupils
  for (const s of [-1, 1]) {
    const x = cx + s * ex, er = S * 0.11;
    ell(g, x, ey, er, er * (1 - 0.25 * sheep), "#fffaf2", S * 0.025);
    ell(g, x + look * er * 0.45, ey + (sheep * 0.4 - up * 0.45) * er, er * 0.5, er * 0.55, INK);
    ell(g, x + look * er * 0.45 - er * 0.18, ey + (sheep * 0.4 - up * 0.45) * er - er * 0.2, er * 0.14, er * 0.14, "#fff");
    // brows: worried (inner up) on woo, a little sad tilt on sheep
    const by = ey - er * 1.35, tilt = (0.5 * woo + 0.35 * sheep) * er;
    line(g, [[x + s * er * 0.9, by + tilt * 0.6], [x - s * er * 0.6, by - tilt]], S * 0.03);   // inner end UP = worried
  }
  // mouth: calm smile -> a little round "oo" (woo) -> a wobbly embarrassed line (sheep)
  const my = cy + S * 0.17;
  if (sheep > 0.5) line(g, [[cx - S * 0.12, my], [cx - S * 0.06, my - S * 0.025], [cx, my + S * 0.01], [cx + S * 0.06, my - S * 0.025], [cx + S * 0.12, my]], S * 0.03);
  else if (woo > 0.3) ell(g, cx, my, S * (0.04 + 0.03 * woo), S * (0.05 + 0.04 * woo), "#5a0a10", S * 0.028);
  else { g.lineWidth = S * 0.03; g.strokeStyle = INK; g.lineCap = "round"; g.beginPath(); g.arc(cx, my - S * 0.06, S * 0.08, 0.5, Math.PI - 0.5); g.stroke(); }
  if (sheep > 0.05) { g.globalAlpha = Math.min(1, sheep) * 0.75; for (const s of [-1, 1]) { ell(g, cx + s * S * 0.3, my - S * 0.04, S * 0.07, S * 0.04, "#ff8aa0"); for (let k = 0; k < 3; k++) line(g, [[cx + s * S * 0.3 - S * 0.04 + k * S * 0.03, my - S * 0.06], [cx + s * S * 0.3 - S * 0.05 + k * S * 0.03, my - S * 0.02]], S * 0.012, "#c84060"); } }
  g.restore();
};

// ============================================================ THE SCAN SCREEN layers (side-view cartoon brain, FRONT to the LEFT)
export const SCAN_TW = 2048, SCAN_TH = Math.round((2048 * SCREEN_H) / SCREEN_W);
const U = (u: number) => u * SCAN_TW, V = (v: number) => v * SCAN_TH;
/** the brain outline (uv), clockwise from the frontal pole */
const BRAIN: P2[] = [[0.13, 0.42], [0.14, 0.3], [0.2, 0.2], [0.3, 0.14], [0.42, 0.11], [0.55, 0.11], [0.67, 0.14], [0.78, 0.21], [0.85, 0.31], [0.87, 0.43], [0.85, 0.53], [0.8, 0.59], [0.7, 0.61], [0.63, 0.68], [0.52, 0.72], [0.4, 0.71], [0.31, 0.65], [0.26, 0.58], [0.19, 0.55], [0.14, 0.5]];
const smoothPath = (g: G, pts: P2[]) => {
  const P = pts.map(([u, v]) => [U(u), V(v)] as P2), n = P.length;
  g.beginPath();
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n], m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (i === 0) { const z = P[n - 1]; g.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2); }
    g.quadraticCurveTo(a[0], a[1], m[0], m[1]);
  }
  g.closePath();
};
/** the folds (sulci) as polylines in uv */
const SULCI: P2[][] = [
  [[0.42, 0.12], [0.44, 0.22], [0.41, 0.3], [0.45, 0.38], [0.43, 0.46]],                 // the central-ish groove (front | back)
  [[0.28, 0.52], [0.36, 0.5], [0.46, 0.53], [0.56, 0.52], [0.66, 0.55], [0.74, 0.54]],    // the side groove over the temporal lobe
  [[0.2, 0.28], [0.27, 0.25], [0.31, 0.3], [0.36, 0.24]], [[0.18, 0.4], [0.25, 0.36], [0.31, 0.41], [0.36, 0.36]],
  [[0.52, 0.18], [0.56, 0.26], [0.62, 0.22], [0.66, 0.3]], [[0.52, 0.36], [0.58, 0.32], [0.64, 0.4], [0.72, 0.36], [0.78, 0.42]],
  [[0.7, 0.2], [0.72, 0.28], [0.8, 0.3]], [[0.38, 0.62], [0.46, 0.6], [0.54, 0.64], [0.62, 0.61]],
];
const CEREB: P2 = [0.76, 0.66];
export const scanBaseTex = () => clampT(ctex("dj_scanbase", SCAN_TW, SCAN_TH, (g) => {
  const W = SCAN_TW, H = SCAN_TH;
  g.fillStyle = vg(g, 0, H, ["#061230", "#0a1a44", "#061230"]); g.fillRect(0, 0, W, H);
  // a faint scan grid + corner brackets
  g.strokeStyle = "rgba(60,150,220,0.16)"; g.lineWidth = 3;
  for (let x = 0; x <= W; x += W / 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let y = 0; y <= H; y += H / 14) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  for (const [x, y, sx, sy] of [[60, 60, 1, 1], [W - 60, 60, -1, 1], [60, H - 60, 1, -1], [W - 60, H - 60, -1, -1]]) line(g, [[x, y + sy * 120], [x, y], [x + sx * 120, y]], 12, "rgba(90,210,255,0.7)");
  // the cerebellum + the brain stem (behind the brain)
  const st: P2[] = [[0.6, 0.66], [0.66, 0.66], [0.68, 0.8], [0.63, 0.8]];
  poly(g, st.map(([u, v]) => [U(u), V(v)] as P2), "#1a4a8a", 14, "#5ad8ff");
  ell(g, U(CEREB[0]), V(CEREB[1]), U(0.1), V(0.075), "#1a4a8a", 14, "#5ad8ff");
  g.save(); g.beginPath(); g.ellipse(U(CEREB[0]), V(CEREB[1]), U(0.1), V(0.075), 0, 0, Math.PI * 2); g.clip();
  for (let k = -3; k <= 3; k++) line(g, [[U(0.66), V(CEREB[1] + k * 0.02)], [U(0.86), V(CEREB[1] + k * 0.02 - 0.01)]], 8, "rgba(90,210,255,0.55)");
  g.restore();
  // the brain: a cool scan gradient (deep blue rim -> cyan glow inside) + soft blotches of calm activity
  smoothPath(g, BRAIN);
  const gr = g.createRadialGradient(U(0.5), V(0.4), 50, U(0.5), V(0.4), U(0.45)); gr.addColorStop(0, "#2a8ad8"); gr.addColorStop(0.6, "#1a5ab0"); gr.addColorStop(1, DEJA_PAL.scanDeep);
  g.fillStyle = gr; g.fill();
  g.save(); smoothPath(g, BRAIN); g.clip();
  for (let i = 0; i < 18; i++) { const x = U(0.2 + 0.62 * rnd(11, i)), y = V(0.16 + 0.48 * rnd(12, i)), r = 60 + 90 * rnd(13, i); const b = g.createRadialGradient(x, y, 0, x, y, r); b.addColorStop(0, "rgba(90,220,255,0.35)"); b.addColorStop(1, "rgba(90,220,255,0)"); g.fillStyle = b; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (const s of SULCI) { line(g, s.map(([u, v]) => [U(u), V(v)] as P2), 22, "rgba(4,16,50,0.55)"); line(g, s.map(([u, v]) => [U(u), V(v)] as P2), 7, "rgba(140,230,255,0.75)"); }
  // THE MEMORY AREA (the hippocampus, deep + low): DARK, asleep, dull navy (a tiny nightcap)
  const [mu, mv] = SCAN_MEM_UV;
  ell(g, U(mu), V(mv), U(0.085), V(0.05), DEJA_PAL.scanMem, 0);
  g.restore();
  smoothPath(g, BRAIN); g.lineWidth = 22; g.strokeStyle = "#7ae6ff"; g.stroke();
  smoothPath(g, BRAIN); g.lineWidth = 8; g.strokeStyle = "#e0fbff"; g.stroke();
  // the seahorse curl, dull (asleep)
  line(g, [[U(mu - 0.06), V(mv + 0.01)], [U(mu - 0.02), V(mv + 0.03)], [U(mu + 0.03), V(mv + 0.02)], [U(mu + 0.06), V(mv - 0.01)], [U(mu + 0.05), V(mv - 0.03)], [U(mu + 0.02), V(mv - 0.02)]], 16, "#3a4a7a");
  // a tiny nightcap on the curl's head
  poly(g, [[U(mu + 0.035), V(mv - 0.035)], [U(mu + 0.075), V(mv - 0.03)], [U(mu + 0.09), V(mv - 0.075)]], "#4a5a9a", 6, "#2a3460");
  ell(g, U(mu + 0.09), V(mv - 0.078), 12, 12, "#8a9ad0", 4, "#2a3460");
}));
/** the HOT frontal-lobe layer (alpha = the region): orange -> gold core at SCAN_FRONT_UV, folds in deep orange, activity pixels */
export const scanHotTex = () => clampT(ctex("dj_scanhot", SCAN_TW, SCAN_TH, (g) => {
  g.clearRect(0, 0, SCAN_TW, SCAN_TH);
  g.save(); smoothPath(g, BRAIN); g.clip();
  // the frontal region: everything in front of the central groove (a soft-edged mask)
  g.beginPath(); g.moveTo(0, 0); g.lineTo(U(0.43), 0); g.lineTo(U(0.445), V(0.22)); g.lineTo(U(0.415), V(0.3)); g.lineTo(U(0.455), V(0.38)); g.lineTo(U(0.43), V(0.47)); g.lineTo(U(0.3), V(0.52)); g.lineTo(U(0.2), V(0.6)); g.lineTo(0, V(0.6)); g.closePath();
  g.save(); g.clip();
  const [fu, fv] = SCAN_FRONT_UV, gr = g.createRadialGradient(U(fu), V(fv), 30, U(fu), V(fv), U(0.25));
  gr.addColorStop(0, "#fff0a8"); gr.addColorStop(0.35, "#ffd24a"); gr.addColorStop(0.75, DEJA_PAL.scanHot); gr.addColorStop(1, "#ff9a2a");
  g.fillStyle = gr; g.fillRect(0, 0, SCAN_TW, SCAN_TH);
  for (const s of SULCI.slice(2, 4)) { line(g, s.map(([u, v]) => [U(u), V(v)] as P2), 22, "rgba(180,60,0,0.6)"); line(g, s.map(([u, v]) => [U(u), V(v)] as P2), 7, "rgba(255,240,180,0.85)"); }
  for (let i = 0; i < 40; i++) { const x = U(fu + 0.2 * (rnd(21, i) - 0.5)), y = V(fv + 0.3 * (rnd(22, i) - 0.5)), s = 14 + 18 * rnd(23, i); g.fillStyle = rnd(24, i) > 0.5 ? "rgba(255,250,210,0.9)" : "rgba(255,210,90,0.9)"; g.fillRect(x - s / 2, y - s / 2, s, s); }
  g.restore();
  g.restore();
}));
/** the "MEMORY" label layer (shown from 516): a dashed ring round the sleeping area + a leader to a big pill label */
export const MEM_LABEL = { u: 0.5, v: 0.875, hu: 0.38, hv: 0.068 };
export const scanMemTex = () => clampT(ctex("dj_scanmem", SCAN_TW, SCAN_TH, (g) => {
  g.clearRect(0, 0, SCAN_TW, SCAN_TH);
  const [mu, mv] = SCAN_MEM_UV, L = MEM_LABEL;
  g.save(); g.setLineDash([34, 22]); g.lineWidth = 12; g.strokeStyle = "#b8f0ff"; g.beginPath(); g.ellipse(U(mu), V(mv), U(0.105), V(0.068), 0, 0, Math.PI * 2); g.stroke(); g.restore();
  line(g, [[U(mu - 0.02), V(mv + 0.068)], [U(L.u - 0.02), V(L.v - L.hv)]], 12, "#b8f0ff");
  rr(g, U(L.u - L.hu), V(L.v - L.hv), U(L.u + L.hu), V(L.v + L.hv), V(L.hv) * 0.9);
  g.fillStyle = "#0c1c4a"; g.fill(); g.lineWidth = 16; g.strokeStyle = "#b8f0ff"; g.stroke();
  fitText(g, "MEMORY", U(L.u), V(L.v) + 8, Math.round(V(L.hv) * 2 * 0.86), U(2 * L.hu) * 0.9, "#d8f6ff", 0);
}));

// ============================================================ small props
/** the lab laptop's screen (a bar chart + a little brain icon; no words, no logo) */
export const laptopTex = () => clampT(ctex("dj_laptop", 512, 320, (g) => {
  g.fillStyle = "#1a2a4a"; g.fillRect(0, 0, 512, 320);
  for (let i = 0; i < 6; i++) { const h = 40 + 180 * rnd(31, i); g.fillStyle = i === 3 ? "#ff8a3a" : "#5ad8ff"; g.fillRect(40 + i * 62, 280 - h, 40, h); }
  line(g, [[30, 282], [480, 282]], 4, "#8ab8e8");
  ell(g, 440, 60, 40, 30, "#ff9ab8", 4, "#fff");
}));
export const ticketTex = (err = 0) => clampT(ctex(`dj_ticket_${err}`, 512, 300, (g) => { g.clearRect(0, 0, 512, 300); drawTicket(g, 256, 150, 480, 0, { err }); }));
export const wordCardTex = (word: string) => clampT(ctex(`dj_card_${word}`, 680, 270, (g) => { g.clearRect(0, 0, 680, 270); drawWordCard(g, 340, 135, 250, word); }));
/** a ticket stack's top sheet with a green tick (the CHECKED pile: no words) */
export const tickedTex = () => clampT(ctex("dj_ticked", 256, 150, (g) => {
  g.fillStyle = DEJA_PAL.ticket; g.fillRect(0, 0, 256, 150); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, 250, 144);
  for (let k = 0; k < 3; k++) line(g, [[30, 40 + k * 30], [150, 40 + k * 30]], 8, "rgba(36,23,38,0.35)");
  line(g, [[170, 80], [195, 110], [235, 40]], 16, "#2a9a3a");
}));
