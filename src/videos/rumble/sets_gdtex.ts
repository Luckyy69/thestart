// OWNER: agent a (sets). "Human Ruler" painted canvas textures for THE BACK GARDEN + THE HEART ROOM (all cached by key "rlG...", <= 2048,
// deterministic; v 0 = canvas top). House style: soft mottling, ink contours, tiny speckles. NO words anywhere (the height chart carries
// only its cm numbers 0-200).
import { ctex, rng } from "../bridge/paint";

const TAU = Math.PI * 2, INK = "#241726";
type G = CanvasRenderingContext2D;
const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
/** soft blotches (wrapping) */
const blots = (g: G, W: number, H: number, r: () => number, n: number, rgb: string[], a0: number, a1: number, r0: number, r1: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, s = r0 + (r1 - r0) * r(), c = rgb[Math.floor(r() * rgb.length)], a = a0 + (a1 - a0) * r();
    for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) {
      const cx = x + dx, cy = y + dy;
      if (cx + s < 0 || cx - s > W || cy + s < 0 || cy - s > H) continue;
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, s);
      gr.addColorStop(0, `rgba(${c},${a})`); gr.addColorStop(1, `rgba(${c},0)`);
      g.fillStyle = gr; g.fillRect(cx - s, cy - s, 2 * s, 2 * s);
    }
  }
};

// ============================================================================ THE GARDEN
/** a neutral painted WOOD grain (tinted by vertex colour): light honey with soft streaks + a few knots (512 = 1 m) */
export const woodTex = () => ctex("rlGWood", 512, 512, (g, r) => {
  g.fillStyle = "#f4e6cc"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 18, ["255,246,226", "214,190,150"], 0.25, 0.45, 40, 120);
  g.lineCap = "round";
  for (let i = 0; i < 70; i++) {
    const x = r() * 512, w = 1 + 2.5 * r(), a = 0.08 + 0.16 * r();
    g.strokeStyle = r() < 0.7 ? `rgba(150,110,70,${a})` : `rgba(255,250,235,${a})`; g.lineWidth = w;
    g.beginPath(); g.moveTo(x, -10);
    for (let y = 0; y <= 522; y += 32) g.lineTo(x + 4 * Math.sin(y * 0.02 + i) + 2 * Math.sin(y * 0.07 + i * 2), y);
    g.stroke();
  }
  for (let k = 0; k < 3; k++) {
    const x = 60 + r() * 400, y = 60 + r() * 400;
    g.strokeStyle = "rgba(120,80,45,0.35)"; g.lineWidth = 2.5;
    for (let j = 0; j < 3; j++) { g.beginPath(); g.ellipse(x, y, 5 + j * 5, 11 + j * 8, 0, 0, TAU); g.stroke(); }
    g.fillStyle = "rgba(110,70,40,0.5)"; g.beginPath(); g.ellipse(x, y, 4, 8, 0, 0, TAU); g.fill();
  }
});
/** THE SHED's plank wall: vertical boards (256 px = 1 m wide, 512 tall = 2 m), each with grain + an ink seam; tinted by vertex colour */
export const shedWallTex = () => ctex("rlGShedWall", 512, 1024, (g, r) => {
  const BW = 64;
  for (let i = 0; i < 512 / BW; i++) {
    const k = 0.9 + 0.12 * r();
    g.fillStyle = `rgb(${Math.round(250 * k)},${Math.round(236 * k)},${Math.round(214 * k)})`; g.fillRect(i * BW, 0, BW, 1024);
    for (let s = 0; s < 6; s++) { const x = i * BW + 6 + r() * (BW - 12); g.strokeStyle = `rgba(150,100,60,${0.1 + 0.12 * r()})`; g.lineWidth = 1.5 + r() * 2; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 4, 300, x - 4, 700, x + 2, 1024); g.stroke(); }
    g.fillStyle = "rgba(255,250,240,0.35)"; g.fillRect(i * BW + 2, 0, 5, 1024);
    g.fillStyle = "rgba(40,22,30,0.85)"; g.fillRect(i * BW, 0, 4, 1024);
    for (const y of [130, 900]) { g.fillStyle = "rgba(60,40,40,0.7)"; g.beginPath(); g.arc(i * BW + BW / 2, y, 3.2, 0, TAU); g.fill(); }
  }
  blots(g, 512, 1024, r, 12, ["120,80,50"], 0.06, 0.12, 60, 160);
});
/** THE SHED's roof: overlapping rounded SHINGLES (512 = 1 m), tinted by vertex colour (RL_PAL shedRoof) */
export const shingleTex = () => ctex("rlGShingle", 512, 512, (g, r) => {
  g.fillStyle = "#e8ecf8"; g.fillRect(0, 0, 512, 512);
  const RW = 64, RH = 64;
  for (let row = 0; row < 512 / RH + 1; row++) for (let i = -1; i < 512 / RW + 1; i++) {
    const x = i * RW + (row % 2 ? RW / 2 : 0), y = row * RH, k = 0.86 + 0.18 * r();
    g.fillStyle = `rgb(${Math.round(236 * k)},${Math.round(240 * k)},${Math.round(252 * k)})`;
    g.beginPath(); g.moveTo(x + 2, y); g.lineTo(x + RW - 2, y); g.lineTo(x + RW - 2, y + RH * 0.6); g.quadraticCurveTo(x + RW / 2, y + RH * 1.15, x + 2, y + RH * 0.6); g.closePath(); g.fill();
    g.strokeStyle = "rgba(36,23,38,0.75)"; g.lineWidth = 3; g.stroke();
    g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(x + 6, y + 4, RW - 12, 5);
  }
});
/** the hedge's leafy skin (512 = 1 m): dense round leaf dabs, light crowns + cool hollows (tinted green by vertex colour) */
export const hedgeTex = () => ctex("rlGHedge", 512, 512, (g, r) => {
  g.fillStyle = "#d8ecc4"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 26, ["150,190,120", "235,250,210"], 0.35, 0.6, 40, 110);
  for (let i = 0; i < 900; i++) {
    const x = r() * 512, y = r() * 512, s = 6 + 9 * r(), a = r() * TAU, light = r() < 0.5;
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
      const cx = x + dx, cy = y + dy;
      if (cx < -20 || cx > 532 || cy < -20 || cy > 532) continue;
      g.fillStyle = light ? "rgba(246,255,226,0.5)" : "rgba(96,140,84,0.42)";
      g.beginPath(); g.ellipse(cx, cy, s, s * 0.55, a, 0, TAU); g.fill();
    }
  }
  for (let i = 0; i < 220; i++) { const x = r() * 512, y = r() * 512; g.strokeStyle = "rgba(40,70,40,0.35)"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 5 + 4 * r(), Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
});
/** (ghost) THE CALM HEDGE skin for THE STARE: big soft leaf clumps, low contrast, NO small speckles or ink arcs (every fine edge behind
 *  the portrait becomes a ghost edge on the white): reads as a clipped hedge at phone size, inverts to a smooth soft magenta */
export const hedgeCalmTex = () => ctex("ghCalmHedge", 512, 512, (g, r) => {
  g.fillStyle = "#d4e8c0"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 34, ["168,204,138", "228,244,206"], 0.32, 0.5, 60, 140);
  blots(g, 512, 512, r, 70, ["150,192,124", "236,250,214"], 0.18, 0.3, 22, 46);
});
/** THE HEIGHT CHART (0.9 m x 2.08 m panel, 880 x 2034 px: 978 px per metre; y = 0 cm at the panel bottom): a cream board with a rounded
 *  ink rim; ink cm ticks up the LEFT edge (1 cm short, 5 cm mid, 10 cm long) with numbers every 10 cm (50 / 100 / 150 big); ticks up the
 *  RIGHT edge too; a soft blue band at 100-110 and a playful RED band at 150-160; a smiling cartoon GIRAFFE whose neck runs up the right
 *  side, its head peeking over 200. NO words. */
export const CHART_W = 0.9, CHART_H = 2.08;
export const chartTex = () => ctex("rlGChart", 880, 2034, (g) => {
  const W = 880, H = 2034, PPM = H / CHART_H, Y = (cm: number) => H - 14 - (cm / 100) * PPM;
  g.fillStyle = "#fff4dc"; g.fillRect(0, 0, W, H);
  // soft alternate 10 cm bands (very calm), the blue 100-110 band + the red 150-160 band
  for (let c = 0; c < 200; c += 20) { g.fillStyle = "rgba(240,214,170,0.22)"; g.fillRect(0, Y(c + 10), W, Y(c) - Y(c + 10)); }
  g.fillStyle = "rgba(58,106,216,0.26)"; g.fillRect(0, Y(110), W, Y(100) - Y(110));
  g.fillStyle = "rgba(224,64,58,0.42)"; g.fillRect(0, Y(160), W, Y(150) - Y(160));
  for (const [c, col] of [[100, "rgba(58,106,216,0.75)"], [110, "rgba(58,106,216,0.75)"], [150, "rgba(200,40,40,0.8)"], [160, "rgba(200,40,40,0.8)"]] as [number, string][]) { g.fillStyle = col; g.fillRect(0, Y(c) - 2, W, 4); }
  // ticks: left edge (+ numbers) and right edge
  g.strokeStyle = INK; g.lineCap = "butt";
  for (let c = 0; c <= 200; c++) {
    const y = Y(c), L = c % 10 === 0 ? 120 : c % 5 === 0 ? 74 : 40, w = c % 10 === 0 ? 7 : c % 5 === 0 ? 5 : 3.5;
    g.lineWidth = w; g.beginPath(); g.moveTo(24, y); g.lineTo(24 + L, y); g.stroke();
    g.beginPath(); g.moveTo(W - 24, y); g.lineTo(W - 24 - L * 0.7, y); g.stroke();
  }
  g.textAlign = "left"; g.textBaseline = "middle";
  for (let c = 10; c <= 200; c += 10) {
    const big = c % 50 === 0, px = big ? 92 : 60;
    g.font = `900 ${px}px ${SANS}`; g.lineJoin = "round";
    g.strokeStyle = "#fff4dc"; g.lineWidth = 12; g.strokeText(String(c), 156, Y(c));
    g.fillStyle = big ? "#c8282e" : INK; g.fillText(String(c), 156, Y(c));
  }
  g.font = `900 60px ${SANS}`; g.fillStyle = INK; g.fillText("0", 156, Y(0) - 30);
  // THE GIRAFFE: neck up the right side (x ~ 700), head peeking over the top, a smile; ink outlined, spots
  const nx = 716, ny0 = Y(120), ny1 = Y(196);
  g.lineJoin = "round"; g.lineCap = "round";
  g.fillStyle = "#ffc84a"; g.strokeStyle = INK; g.lineWidth = 9;
  g.beginPath(); g.moveTo(nx - 38, ny0 + 40); g.bezierCurveTo(nx - 44, ny0 - 200, nx - 30, ny1 + 140, nx - 22, ny1 + 40); g.lineTo(nx + 30, ny1 + 40);
  g.bezierCurveTo(nx + 36, ny1 + 160, nx + 44, ny0 - 200, nx + 46, ny0 + 40); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#c8782a";
  for (const [dx, dy, s] of [[-10, 60, 16], [18, 150, 13], [-14, 240, 15], [14, 330, 12], [-8, 420, 14], [16, 500, 11], [-6, 580, 13]] as [number, number, number][]) { g.beginPath(); g.ellipse(nx + dx, ny0 - dy + 40, s, s * 1.2, 0.3, 0, TAU); g.fill(); }
  const hx = nx + 6, hy = ny1 + 10;
  g.fillStyle = "#ffc84a"; g.beginPath(); g.ellipse(hx, hy, 78, 56, -0.12, 0, TAU); g.fill(); g.stroke();                 // head
  g.fillStyle = "#ffdc8a"; g.beginPath(); g.ellipse(hx + 52, hy + 14, 40, 30, -0.1, 0, TAU); g.fill(); g.stroke();       // muzzle
  for (const s of [-1, 1]) { g.fillStyle = "#c8782a"; g.beginPath(); g.moveTo(hx + s * 22 - 6, hy - 50); g.lineTo(hx + s * 26 - 6, hy - 96); g.stroke(); g.beginPath(); g.arc(hx + s * 26 - 6, hy - 100, 12, 0, TAU); g.fill(); g.stroke(); }
  g.fillStyle = "#ffc84a"; g.beginPath(); g.ellipse(hx - 74, hy - 22, 26, 12, -0.5, 0, TAU); g.fill(); g.stroke();         // ear
  g.fillStyle = "#fffaf2"; g.beginPath(); g.ellipse(hx + 8, hy - 14, 16, 19, 0, 0, TAU); g.fill(); g.lineWidth = 6; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(hx + 12, hy - 11, 8, 0, TAU); g.fill();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(hx + 15, hy - 15, 3, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(hx + 54, hy + 14, 22, 0.3, 1.9); g.stroke();                   // smile
  g.fillStyle = INK; g.beginPath(); g.arc(hx + 70, hy + 4, 4, 0, TAU); g.fill();
  // the board's rounded ink rim + soft painted wear
  g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, W - 14, H - 14);
  const r = rng(77);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(160,120,80,${0.03 + 0.05 * r()})`; g.beginPath(); g.arc(r() * W, r() * H, 6 + 30 * r(), 0, TAU); g.fill(); }
});
/** the crate's slat face (512 x 512 = one side, tinted): three horizontal slats with stencil-free grain + nail heads */
export const crateTex = () => ctex("rlGCrate", 512, 512, (g, r) => {
  g.fillStyle = "#3a2a22"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3; i++) {
    const y = 14 + i * 168, k = 0.92 + 0.1 * r();
    g.fillStyle = `rgb(${Math.round(250 * k)},${Math.round(228 * k)},${Math.round(190 * k)})`; g.fillRect(10, y, 492, 140);
    for (let s = 0; s < 8; s++) { const yy = y + 10 + r() * 120; g.strokeStyle = `rgba(150,100,60,${0.12 + 0.1 * r()})`; g.lineWidth = 2; g.beginPath(); g.moveTo(10, yy); g.bezierCurveTo(180, yy + 5, 330, yy - 5, 502, yy + 2); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(10, y, 492, 140);
    for (const x of [34, 478]) for (const dy of [36, 104]) { g.fillStyle = "#5a4a4a"; g.beginPath(); g.arc(x, y + dy, 6, 0, TAU); g.fill(); }
  }
});
/** a far cottage's warm lit WINDOW (dusk) */
export const winGlowTex = () => ctex("rlGWin", 64, 64, (g) => {
  const gr = g.createRadialGradient(32, 36, 2, 32, 32, 40); gr.addColorStop(0, "#fff2c0"); gr.addColorStop(0.6, "#ffc870"); gr.addColorStop(1, "#e88a40");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); g.fillStyle = "rgba(90,40,20,0.85)"; g.fillRect(29, 0, 6, 64); g.fillRect(0, 26, 64, 5);
});
/** tool silhouettes for the shed wall (cut-outs, alpha): 0 a saw, 1 a hammer, 2 a yellow FOLDING RULE (zig-zag), 3 a trowel */
export const toolTex = (k: 0 | 1 | 2 | 3) => ctex("rlGTool" + k, 256, 512, (g) => {
  g.clearRect(0, 0, 256, 512); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 8;
  if (k === 0) {
    g.fillStyle = "#d8dde8"; g.beginPath(); g.moveTo(96, 150); g.lineTo(170, 150); g.lineTo(150, 480); g.lineTo(110, 480); g.closePath(); g.fill(); g.stroke();
    g.lineWidth = 3; for (let y = 160; y < 476; y += 14) { g.beginPath(); g.moveTo(150 - (y - 150) * 0.06 + 20, y); g.lineTo(150 - (y - 150) * 0.06 + 28, y + 7); g.stroke(); }
    g.lineWidth = 8; g.fillStyle = "#e0603a"; g.beginPath(); g.ellipse(132, 100, 62, 66, 0, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = "rgba(0,0,0,0)"; g.globalCompositeOperation = "destination-out"; g.beginPath(); g.ellipse(132, 96, 30, 34, 0, 0, TAU); g.fill(); g.globalCompositeOperation = "source-over"; g.beginPath(); g.ellipse(132, 96, 30, 34, 0, 0, TAU); g.stroke();
  } else if (k === 1) {
    g.fillStyle = "#b8844a"; g.beginPath(); g.roundRect(108, 150, 40, 330, 14); g.fill(); g.stroke();
    g.fillStyle = "#8a96a8"; g.beginPath(); g.roundRect(48, 80, 160, 70, 16); g.fill(); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.4)"; g.fillRect(60, 90, 130, 10);
  } else if (k === 2) {
    g.fillStyle = "#ffd23a"; const P = [[60, 40], [196, 150], [60, 260], [196, 370], [60, 480]];
    for (let i = 0; i < P.length - 1; i++) {
      const [ax, ay] = P[i], [bx, by] = P[i + 1], a = Math.atan2(by - ay, bx - ax), L = Math.hypot(bx - ax, by - ay);
      g.save(); g.translate(ax, ay); g.rotate(a); g.beginPath(); g.roundRect(-10, -18, L + 20, 36, 8); g.fill(); g.stroke();
      g.lineWidth = 3; for (let t = 10; t < L; t += 18) { g.beginPath(); g.moveTo(t, -18); g.lineTo(t, t % 36 < 18 ? -4 : -10); g.stroke(); } g.lineWidth = 8;
      g.restore();
    }
    for (const [x, y] of P) { g.fillStyle = "#c8c8d0"; g.beginPath(); g.arc(x, y, 10, 0, TAU); g.fill(); g.stroke(); g.fillStyle = "#ffd23a"; }
  } else {
    g.fillStyle = "#3a8a5a"; g.beginPath(); g.roundRect(104, 40, 48, 190, 18); g.fill(); g.stroke();
    g.fillStyle = "#c0c8d4"; g.beginPath(); g.moveTo(128, 230); g.bezierCurveTo(210, 260, 200, 420, 128, 490); g.bezierCurveTo(56, 420, 46, 260, 128, 230); g.fill(); g.stroke();
  }
});
/** the shed window: four panes of warm-dark interior with a soft reflection streak + a pot plant silhouette on the sill */
export const shedWinTex = () => ctex("rlGShedWin", 512, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#6a5a8a"); gr.addColorStop(1, "#3a2e4a");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,240,220,0.22)"; g.beginPath(); g.moveTo(60, 0); g.lineTo(180, 0); g.lineTo(40, 512); g.lineTo(-80, 512); g.fill();
  g.fillStyle = "rgba(255,240,220,0.12)"; g.beginPath(); g.moveTo(240, 0); g.lineTo(290, 0); g.lineTo(150, 512); g.lineTo(100, 512); g.fill();
  g.fillStyle = "#4a8a3a"; for (const [x, y, a] of [[300, 330, -0.6], [340, 300, 0], [380, 330, 0.6], [320, 360, -1], [365, 355, 1]]) { g.beginPath(); g.ellipse(x, y, 22, 50, a, 0, TAU); g.fill(); }
  g.fillStyle = "#d0703a"; g.beginPath(); g.moveTo(290, 400); g.lineTo(390, 400); g.lineTo(375, 470); g.lineTo(305, 470); g.closePath(); g.fill();
  g.strokeStyle = "#f4ead8"; g.lineWidth = 34; g.strokeRect(17, 17, 478, 478); g.beginPath(); g.moveTo(256, 0); g.lineTo(256, 512); g.moveTo(0, 256); g.lineTo(512, 256); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 504, 504);
});
/** the stepping stones / flagstones (tinted) */
export const flagTex = () => ctex("rlGFlag", 256, 256, (g, r) => {
  g.fillStyle = "#ece4d4"; g.fillRect(0, 0, 256, 256);
  blots(g, 256, 256, r, 14, ["200,190,170", "255,250,240"], 0.3, 0.5, 20, 60);
  for (let i = 0; i < 140; i++) { g.fillStyle = r() < 0.5 ? "rgba(150,140,120,0.35)" : "rgba(255,255,255,0.35)"; g.beginPath(); g.arc(r() * 256, r() * 256, 1 + 2 * r(), 0, TAU); g.fill(); }
});

// ============================================================================ THE HEART ROOM
/** BEAN's TEE as a giant wall (the portal's inn side around the porthole): his warm red tee with cream stripes (horizontal), soft fabric
 *  shading; 512 x 1024 = 1 x 2 stripe periods (tile vertically by the stripe period) */
export const teeWallTex = () => ctex("rlGTeeWall", 512, 512, (g, r) => {
  g.fillStyle = "#ff6a4a"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#fff0d8"; g.fillRect(0, 300, 512, 160);
  blots(g, 512, 512, r, 16, ["255,140,110", "200,70,50"], 0.12, 0.25, 50, 140);
  for (let i = 0; i < 1600; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.08)" : "rgba(120,30,20,0.08)"; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** the room's VELVET walls (warm red-pink, soft vertical folds of light + a tiny heart stencil pattern), 512 = 1 m */
export const roomWallTex = () => ctex("rlGRoomWall", 512, 512, (g, r) => {
  g.fillStyle = "#f4a0a0"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x++) { const s = Math.sin((x / 512) * TAU * 3); g.fillStyle = s > 0 ? `rgba(255,220,215,${0.14 * s})` : `rgba(140,40,60,${-0.12 * s})`; g.fillRect(x, 0, 1, 512); }
  blots(g, 512, 512, r, 10, ["255,200,200", "190,80,100"], 0.1, 0.2, 60, 140);
  const heart = (x: number, y: number, s: number) => { g.beginPath(); g.moveTo(x, y + s * 0.35); g.bezierCurveTo(x - s, y - s * 0.4, x - s * 0.3, y - s, x, y - s * 0.4); g.bezierCurveTo(x + s * 0.3, y - s, x + s, y - s * 0.4, x, y + s * 0.35); g.fill(); };
  g.fillStyle = "rgba(255,236,230,0.32)";
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) heart(64 + i * 128 + (j % 2) * 64, 64 + j * 128, 16);
});
/** the padded QUILTED floor (diamond tufts, buttons), 512 = 1 m */
export const quiltTex = () => ctex("rlGQuilt", 512, 512, (g, r) => {
  g.fillStyle = "#e88a8a"; g.fillRect(0, 0, 512, 512);
  const S = 128;
  for (let j = -1; j < 5; j++) for (let i = -1; i < 5; i++) {
    const cx = i * S + (j % 2 ? S / 2 : 0), cy = j * S / 2 * 1;
    const gr = g.createRadialGradient(cx, cy, 4, cx, cy, S * 0.55); gr.addColorStop(0, "rgba(255,210,205,0.6)"); gr.addColorStop(1, "rgba(150,50,70,0.25)");
    g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy - S / 2); g.lineTo(cx + S / 2, cy); g.lineTo(cx, cy + S / 2); g.lineTo(cx - S / 2, cy); g.closePath(); g.fill();
  }
  g.strokeStyle = "rgba(120,30,50,0.45)"; g.lineWidth = 4;
  for (let k = -4; k < 8; k++) { g.beginPath(); g.moveTo(k * S, 0); g.lineTo(k * S + 512, 512); g.stroke(); g.beginPath(); g.moveTo(k * S, 512); g.lineTo(k * S + 512, 0); g.stroke(); }
  for (let j = 0; j <= 8; j++) for (let i = 0; i <= 4; i++) { const x = i * S + (j % 2 ? S / 2 : 0), y = (j * S) / 2; g.fillStyle = "#fff0e0"; g.beginPath(); g.arc(x % 512, y % 512, 7, 0, TAU); g.fill(); g.strokeStyle = "rgba(90,20,40,0.6)"; g.lineWidth = 2.5; g.stroke(); }
  void r;
});
/** the stage's VELVET drum skirt (deep red, vertical folds, a gold fringe at the bottom); 1024 x 256 wraps once round the drum */
export const skirtTex = () => ctex("rlGSkirt", 1024, 256, (g) => {
  g.fillStyle = "#b8283a"; g.fillRect(0, 0, 1024, 256);
  for (let x = 0; x < 1024; x++) { const s = Math.sin((x / 1024) * TAU * 18); g.fillStyle = s > 0 ? `rgba(255,140,150,${0.22 * s})` : `rgba(60,0,20,${-0.3 * s})`; g.fillRect(x, 0, 1, 256); }
  g.fillStyle = "#f2c24a"; g.fillRect(0, 0, 1024, 22); g.fillRect(0, 212, 1024, 14);
  g.strokeStyle = "#f2c24a"; g.lineWidth = 4; for (let x = 4; x < 1024; x += 12) { g.beginPath(); g.moveTo(x, 226); g.lineTo(x + 2, 252); g.stroke(); }
  g.fillStyle = "#241726"; g.fillRect(0, 20, 1024, 4); g.fillRect(0, 210, 1024, 3);
});
