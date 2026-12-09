// OWNER: agent a (sets). Hand-painted canvas textures for "Red Alert" (all cached by key "blP...", <= 2048, v 0 = canvas top):
//   HALL : honey herringbone parquet, the cream + teal-dado hall wall, the red stage VELVET, the hand-painted BACKDROP (a cheerful
//          sky + rolling hills), the "TALENT SHOW" banner, the golden view through the tall windows, the apron panelling, a clock
//   STUDY: green Victorian damask over a dark wainscot, dark floorboards, the patterned rug, book spines (no titles), an old map
//          (invented coasts, no names), a butterfly case, a garden view at golden hour
//   HEAD : Brain HQ's sage neuron-sprig wallpaper + honey wainscot + boards (from asleep/yawn), the CALM / RED ALERT status board,
//          the EMBARRASSMENT DEPT. sign, the cheek room's rosy tile floor
//   CORR : the locker door (neutral: tinted by vertex colour), the polished tile floor, the two-tone corridor wall, cork notice
//          boards with BIG simple kid drawings (no small text), classroom door, the dusk view down the corridor
// No real logos, names or places. Every sign: big letters or none.
import { ctex, rng } from "../bridge/paint";
import { G, rrect, noise, star } from "./sets_kit";

const TAU = Math.PI * 2;
const INK = "#1c1420";
const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const rr = rrect;
const fitTxt = (g: G, s: string, x: number, y: number, px: number, maxW: number, fill: string, stroke?: string, lw = 0, weight = 900) => {
  g.font = `${weight} ${Math.round(px)}px ${SANS}`;
  const w = g.measureText(s).width; if (w > maxW) px *= maxW / w;
  g.font = `${weight} ${Math.round(px)}px ${SANS}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.strokeText(s, x, y); }
  g.fillStyle = fill; g.fillText(s, x, y);
};
const blob = (g: G, x: number, y: number, rx: number, ry: number, col: string, a = 1) => { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); g.globalAlpha = 1; };
/** a puffy cartoon cloud (ink outline) */
const cloud = (g: G, x: number, y: number, s: number, fill = "#fff8f0", shade = "#f2d6d8", lw = 6) => {
  const P: [number, number, number][] = [[-1.1, 0.15, 0.55], [-0.45, -0.25, 0.75], [0.35, -0.35, 0.8], [1.05, 0.05, 0.6], [0.0, 0.25, 0.7]];
  g.strokeStyle = INK; g.lineWidth = lw;
  for (const [dx, dy, r] of P) { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, TAU); g.stroke(); }
  for (const [dx, dy, r] of P) { g.fillStyle = fill; g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, TAU); g.fill(); }
  g.fillStyle = shade; g.beginPath(); g.ellipse(x, y + 0.5 * s, 1.5 * s, 0.22 * s, 0, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.ellipse(x + 0.2 * s, y - 0.55 * s, 0.35 * s, 0.14 * s, -0.3, 0, TAU); g.fill();
};

// ================================================================== HALL
/** honey HERRINGBONE parquet (tile 2 m, 1024): varnished blocks with grain + a soft polish sheen */
export const parquetTex = () => ctex("blPParquet", 1024, 1024, (g, r) => {
  g.fillStyle = "#b27a46"; g.fillRect(0, 0, 1024, 1024);
  // herringbone: blocks L x W2 alternating +-45 deg, laid in columns of chevrons (seamless: the period divides 1024)
  const L = 128, W2 = 32, cols = ["#c58a52", "#b77c47", "#cf9a5e", "#a96f3e", "#bf8650"], s2 = Math.SQRT1_2;
  const P = L * s2 + W2 * s2;                                  // one chevron column's width (~113 px); 9 columns ~ 1024
  const colW = 1024 / 9, step = W2 / s2;
  for (let c = -1; c < 10; c++) for (let j = -6; j < Math.ceil(1024 / step) + 6; j++) for (const dir of [-1, 1]) {
    g.save(); g.translate(c * colW + colW / 2, j * step + (dir > 0 ? 0 : step / 2)); g.rotate(dir * Math.PI / 4);
    g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(dir > 0 ? 0 : -L, 0, L, W2);
    for (let k = 0; k < 3; k++) { g.strokeStyle = `rgba(90,50,20,${0.08 + r() * 0.1})`; g.lineWidth = 1.5; g.beginPath(); const y = 4 + r() * (W2 - 8), x0 = dir > 0 ? 0 : -L; g.moveTo(x0, y); g.bezierCurveTo(x0 + L * 0.3, y + 3, x0 + L * 0.6, y - 3, x0 + L, y + 1); g.stroke(); }
    g.strokeStyle = "rgba(50,24,10,0.55)"; g.lineWidth = 2; g.strokeRect(dir > 0 ? 0 : -L, 0, L, W2);
    g.restore();
  }
  void P;
  for (let i = 0; i < 40; i++) { const gr = g.createRadialGradient(r() * 1024, r() * 1024, 0, r() * 1024, r() * 1024, 120); gr.addColorStop(0, "rgba(255,230,190,0.06)"); gr.addColorStop(1, "rgba(255,230,190,0)"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024); }
  noise(g, 0, 0, 1024, 1024, r, 3000, 0.04);
});
/** the HALL WALL (tile 2 m wide x 4 m tall, 512x1024): warm cream plaster above, a teal tongue-and-groove dado to 1.3 m with
 *  a honey rail, a dark skirting */
export const hallWallTex = () => ctex("blPHallWall", 512, 1024, (g, r) => {
  const H = 1024, py = H / 4, d0 = H - 1.3 * py;
  g.fillStyle = "#f1dcb2"; g.fillRect(0, 0, 512, H);
  for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "180,140,90" : "255,250,230"},${r() * 0.06})`; g.fillRect(r() * 512, r() * d0, 4 + r() * 8, 4 + r() * 8); }
  g.fillStyle = "#3f8f8a"; g.fillRect(0, d0, 512, H - d0);
  for (let x = 0; x < 512; x += 32) { g.fillStyle = "rgba(20,50,50,0.35)"; g.fillRect(x, d0, 3, H - d0); g.fillStyle = "rgba(255,255,255,0.08)"; g.fillRect(x + 4, d0, 4, H - d0); }
  g.fillStyle = "#c48a4e"; g.fillRect(0, d0 - 14, 512, 18); g.fillStyle = INK; g.fillRect(0, d0 - 16, 512, 3); g.fillRect(0, d0 + 3, 512, 2);
  g.fillStyle = "#4a2a1a"; g.fillRect(0, H - 30, 512, 30); g.fillStyle = INK; g.fillRect(0, H - 32, 512, 3);
});
/** the stage curtains' red VELVET (1 m tile, 512): a rich crimson with soft vertical sheen + a faint crushed-pile noise.
 *  CurtainWipe should match: base #b3172c, folds #5c0814, highlight #e2404e, gold #e8b040 */
export const velvetRedTex = () => ctex("blPVelvet", 512, 512, (g, r) => {
  g.fillStyle = "#b3172c"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) {
    const gr = g.createLinearGradient(x, 0, x + 64, 0);
    gr.addColorStop(0, "rgba(92,8,20,0.45)"); gr.addColorStop(0.42, "rgba(226,64,78,0.32)"); gr.addColorStop(0.55, "rgba(255,120,120,0.22)"); gr.addColorStop(1, "rgba(92,8,20,0.45)");
    g.fillStyle = gr; g.fillRect(x, 0, 64, 512);
  }
  noise(g, 0, 0, 512, 512, r, 5000, 0.05);
});
/** the hand-painted BACKDROP (10 m x 4.8 m, 2048x1024): a cheerful storybook sky (blue -> peach), puffy inked clouds, a smiling
 *  painted sun up-right, rolling green hills with dotted hedges + lollipop trees + a little red barn far left. The area right
 *  behind BEAN's head (centre, 35-60 % up) is calm sky (no busy pattern behind his cheek). */
const drawBackdrop = (g: G) => {
  const W = 2048, H = 1024, r = rng(77);
  const sky = g.createLinearGradient(0, 0, 0, H * 0.72);
  sky.addColorStop(0, "#5fa2e8"); sky.addColorStop(0.45, "#8cc0f0"); sky.addColorStop(0.8, "#d6e6f0"); sky.addColorStop(1, "#ffd9b0");
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  // soft painted brush streaks in the sky
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.03 + r() * 0.04})`; g.beginPath(); g.ellipse(r() * W, r() * H * 0.6, 60 + r() * 140, 6 + r() * 10, 0, 0, TAU); g.fill(); }
  // the painted sun (up-right, well off centre)
  const sx = W * 0.8, sy = H * 0.2;
  for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU; g.strokeStyle = "#ffcc4a"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(sx + Math.cos(a) * 92, sy + Math.sin(a) * 92); g.lineTo(sx + Math.cos(a) * 128, sy + Math.sin(a) * 128); g.stroke(); }
  g.fillStyle = "#ffd64a"; g.beginPath(); g.arc(sx, sy, 76, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  g.fillStyle = "#ffe98a"; g.beginPath(); g.arc(sx - 20, sy - 22, 26, 0, TAU); g.fill();
  g.lineWidth = 6; g.beginPath(); g.arc(sx, sy + 8, 34, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke();
  blob(g, sx - 24, sy - 8, 7, 10, INK); blob(g, sx + 24, sy - 8, 7, 10, INK); blob(g, sx - 44, sy + 14, 14, 8, "#ff8a7a", 0.8); blob(g, sx + 44, sy + 14, 14, 8, "#ff8a7a", 0.8);
  // clouds (left + right thirds, small + high; the centre stays calm)
  cloud(g, W * 0.12, H * 0.2, 62); cloud(g, W * 0.3, H * 0.1, 40); cloud(g, W * 0.63, H * 0.12, 46); cloud(g, W * 0.93, H * 0.42, 44); cloud(g, W * 0.06, H * 0.46, 38);
  // birds (tiny inked ticks) far right
  g.strokeStyle = INK; g.lineWidth = 4; for (const [bx, by] of [[W * 0.68, H * 0.3], [W * 0.71, H * 0.27], [W * 0.66, H * 0.26]]) { g.beginPath(); g.moveTo(bx - 12, by); g.quadraticCurveTo(bx - 5, by - 8, bx, by); g.quadraticCurveTo(bx + 5, by - 8, bx + 12, by); g.stroke(); }
  // rolling hills: three layers (far blue-green, mid, near bright)
  const hill = (y0: number, amp: number, fq: number, ph: number, fill: string, edge: string) => {
    g.beginPath(); g.moveTo(0, H);
    for (let x = 0; x <= W; x += 16) g.lineTo(x, y0 - amp * (0.6 * Math.sin(x * fq + ph) + 0.4 * Math.sin(x * fq * 2.3 + ph * 1.7)));
    g.lineTo(W, H); g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = edge; g.lineWidth = 6; g.stroke();
  };
  hill(H * 0.66, 40, 0.004, 1.2, "#8fc6a0", INK);
  // far trees + a barn on the far hill (left)
  for (let i = 0; i < 7; i++) { const x = W * (0.05 + i * 0.045), y = H * 0.62 - 20 * Math.sin(x * 0.004 + 1.2); g.fillStyle = "#4a7a5a"; g.fillRect(x - 3, y - 6, 6, 18); blob(g, x, y - 18, 18, 22, "#5e9a6a"); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y - 18, 18, 22, 0, 0, TAU); g.stroke(); }
  { const bx = W * 0.2, by = H * 0.6; g.fillStyle = "#d4483a"; g.fillRect(bx, by - 46, 70, 46); g.beginPath(); g.moveTo(bx - 8, by - 44); g.lineTo(bx + 35, by - 78); g.lineTo(bx + 78, by - 44); g.closePath(); g.fillStyle = "#8a2a2a"; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.strokeRect(bx, by - 46, 70, 46); g.fillStyle = "#fff0d8"; g.fillRect(bx + 26, by - 30, 18, 30); }
  hill(H * 0.76, 46, 0.0031, 3.4, "#7cc070", INK);
  // hedgerows on the mid hill (dotted lines)
  for (let k = 0; k < 3; k++) for (let x = 40; x < W; x += 26) { const y = H * (0.8 + k * 0.05) - 40 * Math.sin(x * 0.0031 + 3.4 + k); blob(g, x, y, 11, 8, k % 2 ? "#5aa25a" : "#4e944e"); }
  hill(H * 0.9, 34, 0.0026, 0.4, "#9ad66e", INK);
  // lollipop trees in the near hill (left + right only)
  for (const x of [W * 0.08, W * 0.16, W * 0.86, W * 0.94]) { const y = H * 0.9 - 34 * Math.sin(x * 0.0026 + 0.4) + 6; g.fillStyle = "#7a4a2a"; g.fillRect(x - 7, y - 70, 14, 72); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x - 7, y - 70, 14, 72); blob(g, x, y - 96, 46, 46, "#4ea84e"); g.beginPath(); g.arc(x, y - 96, 46, 0, TAU); g.lineWidth = 5; g.stroke(); blob(g, x - 14, y - 112, 14, 10, "#8ad87a", 0.8); }
  // flowers dotted in the near grass
  for (let i = 0; i < 90; i++) { const x = r() * W, y = H * 0.9 + r() * H * 0.1; blob(g, x, y, 5, 5, ["#ffe14a", "#ff7aa0", "#ffffff"][i % 3]); }
  // painted-canvas texture: faint brush noise + a seam
  noise(g, 0, 0, W, H, r, 9000, 0.035);
};
/** one FLAT of the backdrop (0 left 2.1 m, 1 centre 4.2 m, 2 right 2.1 m), painted at 2x the design scale (~490 px/m: crisp
 *  behind the close-ups); the flats meet at a thin seam */
export const backdropFlat = (part: 0 | 1 | 2) => ctex("blPBackdrop" + part, part === 1 ? 2048 : 1024, 2048, (g) => {
  g.save(); g.scale(2, 2); g.translate(part === 0 ? 0 : part === 1 ? -512 : -1536, 0); drawBackdrop(g); g.restore();
  g.fillStyle = "rgba(60,40,30,0.07)"; if (part !== 0) g.fillRect(0, 0, 2, 2048); if (part !== 2) g.fillRect(g.canvas.width - 2, 0, 2, 2048);
});
/** the "TALENT SHOW" banner (2.6 x 0.62 m, 1024x244): a cream cloth with a scalloped red-and-gold border + stars, BIG letters */
export const bannerTex = () => ctex("blPBanner", 1024, 244, (g) => {
  g.clearRect(0, 0, 1024, 244);
  g.fillStyle = "#fff3d6"; rr(g, 8, 8, 1008, 228, 22); g.fill();
  g.strokeStyle = "#d8283a"; g.lineWidth = 18; rr(g, 17, 17, 990, 210, 18); g.stroke();
  g.strokeStyle = "#e8b040"; g.lineWidth = 6; rr(g, 34, 34, 956, 176, 12); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 6; rr(g, 8, 8, 1008, 228, 22); g.stroke();
  for (const [x, y] of [[74, 122], [950, 122]]) { star(g, x, y, 34, 15); g.fillStyle = "#ffcf3a"; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
  fitTxt(g, "TALENT SHOW", 512, 128, 150, 780, "#d8283a", INK, 14);
  g.globalAlpha = 0.35; fitTxt(g, "TALENT SHOW", 506, 122, 150, 780, "#ff9aa0"); g.globalAlpha = 1;
  fitTxt(g, "TALENT SHOW", 512, 128, 150, 780, "#e8283c");
});
/** the golden-hour VIEW through the tall windows (one bay = 1 tile, 512x1024): a warm sky (gold low -> blue high), a low hedge
 *  + round trees in silhouette-ish warm green, a far rooftop */
export const hallViewTex = (dusk = false) => ctex("blPHallView" + (dusk ? "D" : ""), 512, 1024, (g, r) => {
  const sky = g.createLinearGradient(0, 0, 0, 1024);
  if (!dusk) { sky.addColorStop(0, "#8ab6ea"); sky.addColorStop(0.45, "#f2d2a8"); sky.addColorStop(0.75, "#ffd890"); sky.addColorStop(1, "#ffc070"); }
  else { sky.addColorStop(0, "#6a5ab8"); sky.addColorStop(0.5, "#e07ab0"); sky.addColorStop(1, "#ffb070"); }
  g.fillStyle = sky; g.fillRect(0, 0, 512, 1024);
  for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(255,240,220,0.45)"; g.beginPath(); g.ellipse(r() * 512, 200 + r() * 300, 90 + r() * 60, 12 + r() * 8, 0, 0, TAU); g.fill(); }
  g.fillStyle = "#c87a5a"; g.fillRect(300, 700, 160, 120); g.beginPath(); g.moveTo(280, 705); g.lineTo(380, 640); g.lineTo(480, 705); g.closePath(); g.fillStyle = "#8a4a4a"; g.fill();
  for (let i = 0; i < 6; i++) { const x = i * 100 + r() * 40, y = 780 + r() * 40, s = 70 + r() * 40; blob(g, x, y, s, s * 1.05, ["#d0a050", "#b89848", "#c8a058"][i % 3]); }
  g.fillStyle = "#a88a44"; g.fillRect(0, 860, 512, 164);
  g.fillStyle = "#8a7a3a"; for (let x = 0; x < 512; x += 20) g.fillRect(x, 850 + r() * 10, 18, 30);
});
/** the stage APRON's face (5 x 0.8 m, 1024x160): honey panelling with darker raised fields + a gold rail */
export const apronTex = () => ctex("blPApron", 1024, 160, (g, r) => {
  g.fillStyle = "#9a5a30"; g.fillRect(0, 0, 1024, 160);
  for (let x = 6; x < 1024; x += 102) { g.fillStyle = "#b06a38"; rr(g, x + 6, 26, 88, 110, 6); g.fill(); g.strokeStyle = "rgba(40,16,6,0.7)"; g.lineWidth = 4; rr(g, x + 6, 26, 88, 110, 6); g.stroke(); g.fillStyle = "rgba(255,210,150,0.18)"; g.fillRect(x + 10, 30, 80, 6); }
  g.fillStyle = "#e8b040"; g.fillRect(0, 0, 1024, 12); g.fillStyle = INK; g.fillRect(0, 12, 1024, 3);
  noise(g, 0, 0, 1024, 160, r, 900, 0.05);
});
/** the hall CLOCK face (no numerals: bold ticks) */
export const hallClockTex = () => ctex("blPClock", 256, 256, (g) => {
  g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(128, 128, 124, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.lineWidth = i % 3 ? 6 : 12; g.beginPath(); g.moveTo(128 + 88 * Math.sin(a), 128 - 88 * Math.cos(a)); g.lineTo(128 + 110 * Math.sin(a), 128 - 110 * Math.cos(a)); g.stroke(); }
  g.lineCap = "round"; g.lineWidth = 11; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 50 * Math.sin(2.6), 128 - 50 * Math.cos(2.6)); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 82 * Math.sin(0.0), 128 - 82 * Math.cos(0.0)); g.stroke();
  g.fillStyle = "#d8283a"; g.beginPath(); g.arc(128, 128, 10, 0, TAU); g.fill();
});
/** a kid's painting pinned on the hall wall (big simple shapes): kind 0 a sun + house, 1 a rainbow, 2 a cat, 3 a rocket */
export const kidArtTex = (kind: number) => ctex("blPKid" + kind, 256, 320, (g, r) => {
  g.fillStyle = "#fffdf6"; g.fillRect(0, 0, 256, 320); noise(g, 0, 0, 256, 320, r, 400, 0.05);
  g.lineWidth = 8; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = INK;
  if (kind === 0) { blob(g, 200, 60, 34, 34, "#ffd23a"); g.fillStyle = "#e84a3a"; g.fillRect(50, 160, 120, 100); g.strokeRect(50, 160, 120, 100); g.beginPath(); g.moveTo(40, 165); g.lineTo(110, 100); g.lineTo(180, 165); g.closePath(); g.fillStyle = "#6a3aa8"; g.fill(); g.stroke(); g.fillStyle = "#3a8ad8"; g.fillRect(95, 200, 30, 60); g.fillStyle = "#58c05a"; g.fillRect(0, 262, 256, 58); }
  if (kind === 1) { const C = ["#e8403a", "#ff9a3a", "#ffd23a", "#58c05a", "#3a8ad8", "#8a4ac8"]; C.forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 16; g.beginPath(); g.arc(128, 250, 110 - i * 15, Math.PI, TAU); g.stroke(); }); blob(g, 40, 252, 34, 20, "#ffffff"); blob(g, 216, 252, 34, 20, "#ffffff"); }
  if (kind === 2) { blob(g, 128, 200, 70, 62, "#ff9a3a"); blob(g, 128, 120, 52, 46, "#ff9a3a"); g.fillStyle = "#ff9a3a"; g.beginPath(); g.moveTo(84, 100); g.lineTo(92, 50); g.lineTo(116, 84); g.fill(); g.beginPath(); g.moveTo(172, 100); g.lineTo(164, 50); g.lineTo(140, 84); g.fill(); blob(g, 110, 118, 7, 9, INK); blob(g, 146, 118, 7, 9, INK); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(118, 140); g.quadraticCurveTo(128, 150, 138, 140); g.stroke(); }
  if (kind === 3) { g.fillStyle = "#e8e8f0"; g.beginPath(); g.moveTo(128, 30); g.quadraticCurveTo(180, 110, 168, 220); g.lineTo(88, 220); g.quadraticCurveTo(76, 110, 128, 30); g.fill(); g.stroke(); blob(g, 128, 120, 22, 22, "#3a8ad8"); g.fillStyle = "#e8403a"; g.beginPath(); g.moveTo(88, 180); g.lineTo(54, 240); g.lineTo(90, 220); g.fill(); g.beginPath(); g.moveTo(168, 180); g.lineTo(202, 240); g.lineTo(166, 220); g.fill(); blob(g, 128, 250, 26, 40, "#ffb03a"); blob(g, 128, 244, 12, 24, "#ffe14a"); }
  g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 4; g.strokeRect(2, 2, 252, 316);
});

// ================================================================== STUDY
/** Victorian WALLPAPER over a dark wainscot (tile 1 m x 3 m, 512x1536): deep green with a gold damask + a picture rail */
export const studyWallTex = () => ctex("blPStudyWall", 512, 1536, (g, r) => {
  const H = 1536, py = H / 3, d0 = H - 0.95 * py;
  g.fillStyle = "#2f5a48"; g.fillRect(0, 0, 512, H);
  for (let x = 0; x < 512; x += 128) { g.fillStyle = "rgba(20,50,38,0.4)"; g.fillRect(x + 60, 0, 68, d0); }
  for (let j = 0; j < 11; j++) for (let i = 0; i < 3; i++) {
    const x = i * 170 + (j % 2 ? 85 : 0) + 42, y = j * 118 + 60;
    g.fillStyle = "rgba(214,170,90,0.42)"; g.beginPath(); g.moveTo(x, y - 40); g.bezierCurveTo(x + 34, y - 16, x + 28, y + 18, x, y + 40); g.bezierCurveTo(x - 28, y + 18, x - 34, y - 16, x, y - 40); g.fill();
    g.fillStyle = "rgba(160,60,60,0.35)"; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill();
    g.strokeStyle = "rgba(214,170,90,0.25)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 50, y + 56); g.quadraticCurveTo(x, y + 26, x + 50, y + 56); g.stroke();
  }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(10,20,10,${r() * 0.08})`; g.fillRect(r() * 512, r() * d0, 5, 5); }
  g.fillStyle = "#4a2614"; g.fillRect(0, d0, 512, H - d0);
  for (let x = 0; x < 512; x += 170) { g.fillStyle = "#5a3018"; rr(g, x + 14, d0 + 30, 142, H - d0 - 70, 8); g.fill(); g.strokeStyle = "rgba(20,8,2,0.8)"; g.lineWidth = 4; rr(g, x + 14, d0 + 30, 142, H - d0 - 70, 8); g.stroke(); g.fillStyle = "rgba(255,200,140,0.14)"; g.fillRect(x + 18, d0 + 34, 134, 5); }
  g.fillStyle = "#6a3a1a"; g.fillRect(0, d0 - 14, 512, 16); g.fillStyle = INK; g.fillRect(0, d0 - 16, 512, 3);
  g.fillStyle = "#7a4a22"; g.fillRect(0, 0.25 * py, 512, 12); g.fillStyle = "#d8a850"; g.fillRect(0, 0.25 * py + 3, 512, 3);
});
/** dark oak floorboards (1 m tile, 512) */
export const studyFloorTex = () => ctex("blPStudyFloor", 512, 512, (g, r) => {
  const n = 5, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#6a3e22", "#5e361e", "#734528", "#62391f"][i % 4]; g.fillRect(i * w, 0, w, 512);
    for (let k = 0; k < 9; k++) { g.strokeStyle = "rgba(30,14,4,0.25)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); g.stroke(); }
    g.fillStyle = "rgba(15,6,2,0.85)"; g.fillRect(i * w, 0, 3, 512); g.fillRect(i * w, r() * 512, w, 3);
  }
  noise(g, 0, 0, 512, 512, r, 1200, 0.05);
});
/** the patterned RUG (2.4 x 1.6 m, 1024x683): crimson field, a navy border with gold lozenges, a central medallion, fringe */
export const studyRugTex = () => ctex("blPStudyRug", 1024, 683, (g, r) => {
  const W = 1024, H = 683;
  g.fillStyle = "#e8d8b0"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#1e2e5a"; g.fillRect(24, 24, W - 48, H - 48);
  g.fillStyle = "#a8262e"; g.fillRect(84, 84, W - 168, H - 168);
  for (let x = 40; x < W - 40; x += 44) for (const y of [54, H - 54]) { g.fillStyle = "#e0b050"; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 14, y); g.lineTo(x, y + 14); g.lineTo(x - 14, y); g.fill(); }
  for (let y = 84; y < H - 84; y += 44) for (const x of [54, W - 54]) { g.fillStyle = "#e0b050"; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 14, y); g.lineTo(x, y + 14); g.lineTo(x - 14, y); g.fill(); }
  g.save(); g.translate(W / 2, H / 2);
  for (const [s, c] of [[200, "#1e2e5a"], [160, "#e0b050"], [120, "#2e6a5a"], [70, "#f0e0b8"], [34, "#a8262e"]] as [number, string][]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, -s * 0.8); g.lineTo(s * 1.3, 0); g.lineTo(0, s * 0.8); g.lineTo(-s * 1.3, 0); g.closePath(); g.fill(); }
  g.restore();
  for (const [x, y] of [[180, 160], [W - 180, 160], [180, H - 160], [W - 180, H - 160]]) { g.fillStyle = "#e0b050"; g.beginPath(); g.arc(x, y, 30, 0, TAU); g.fill(); g.fillStyle = "#1e2e5a"; g.beginPath(); g.arc(x, y, 14, 0, TAU); g.fill(); }
  noise(g, 0, 0, W, H, r, 7000, 0.07);
  g.strokeStyle = "rgba(240,230,200,0.9)"; g.lineWidth = 3; for (let y = 0; y < H; y += 10) { g.beginPath(); g.moveTo(0, y); g.lineTo(18, y + 3); g.stroke(); g.beginPath(); g.moveTo(W, y); g.lineTo(W - 18, y + 3); g.stroke(); }
});
/** a SHELF of book spines (1 m wide x 0.34 m, 1024x348): leather colours, gold bands, NO titles; a few lying flat */
export const spinesTex = (seed: number) => ctex("blPSpines" + seed, 1024, 348, (g, r0) => {
  let s = seed * 9301 + 49297; const r = () => { s = (s * 9301 + 49297) % 233280; return (s / 233280 + r0()) % 1; };
  g.fillStyle = "#1a0e08"; g.fillRect(0, 0, 1024, 348);
  const cols = ["#7a1e1e", "#1e3a5a", "#2a5a3a", "#6a4a1e", "#4a1e4a", "#8a5a2a", "#2a2a3a", "#a8742e", "#5a1e2a"];
  let x = 6;
  while (x < 1010) {
    if (r() < 0.07) { const w = 150 + r() * 60, h = 40 + r() * 20; let y = 340; for (let k = 0; k < 2 + Math.floor(r() * 3); k++) { g.fillStyle = cols[Math.floor(r() * cols.length)]; rr(g, x, y - h, w - k * 12, h - 2, 4); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; rr(g, x, y - h, w - k * 12, h - 2, 4); g.stroke(); g.fillStyle = "#d8a850"; g.fillRect(x + 8, y - h + 6, 6, h - 14); y -= h; } x += w + 6; continue; }
    const w = 26 + r() * 30, h = 200 + r() * 120, c = cols[Math.floor(r() * cols.length)], lean = r() < 0.1 ? 0.12 : 0;
    g.save(); g.translate(x, 342); g.rotate(-lean);
    g.fillStyle = c; rr(g, 0, -h, w, h, 5); g.fill();
    const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "rgba(0,0,0,0.35)"); gr.addColorStop(0.35, "rgba(255,240,200,0.18)"); gr.addColorStop(1, "rgba(0,0,0,0.4)"); g.fillStyle = gr; rr(g, 0, -h, w, h, 5); g.fill();
    g.fillStyle = "#d8a850"; for (const yy of [0.12, 0.18, 0.82]) g.fillRect(2, -h * (1 - yy), w - 4, 5);
    if (r() < 0.5) { g.fillStyle = "rgba(216,168,80,0.85)"; rr(g, w * 0.2, -h * 0.62, w * 0.6, h * 0.16, 3); g.fill(); }
    g.strokeStyle = INK; g.lineWidth = 3; rr(g, 0, -h, w, h, 5); g.stroke();
    g.restore();
    x += w + 2 + lean * 40;
  }
});
/** an old MAP (0.9 x 0.65 m, 768x555): parchment, invented coastlines + islands, sea hatching, a compass rose, a dotted voyage
 *  route with a little ship; NO place names */
export const mapTex = () => ctex("blPMap", 768, 555, (g, r) => {
  const W = 768, H = 555;
  g.fillStyle = "#e8d2a0"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { const gr = g.createRadialGradient(r() * W, r() * H, 0, r() * W, r() * H, 140); gr.addColorStop(0, "rgba(160,110,50,0.1)"); gr.addColorStop(1, "rgba(160,110,50,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  g.fillStyle = "rgba(120,170,180,0.35)"; g.fillRect(30, 30, W - 60, H - 60);
  const land = (cx: number, cy: number, R: number, n: number) => { g.beginPath(); for (let k = 0; k <= n; k++) { const a = (k / n) * TAU, rr2 = R * (0.75 + 0.35 * Math.sin(a * 3 + cx) + 0.15 * Math.sin(a * 7 + cy)); g.lineTo(cx + Math.cos(a) * rr2 * 1.3, cy + Math.sin(a) * rr2); } g.closePath(); g.fillStyle = "#d8bc80"; g.fill(); g.strokeStyle = "#5a3a1a"; g.lineWidth = 4; g.stroke(); };
  land(230, 220, 120, 40); land(560, 340, 90, 36); land(470, 140, 40, 24); land(640, 170, 26, 20); land(180, 420, 34, 20);
  g.fillStyle = "#6a8a4a"; for (let i = 0; i < 20; i++) { g.beginPath(); g.moveTo(170 + r() * 120, 200 + r() * 60); g.lineTo(178 + r() * 120, 180 + r() * 60); g.lineTo(186 + r() * 120, 200 + r() * 60); g.fill(); }
  g.strokeStyle = "#8a2a1a"; g.setLineDash([10, 10]); g.lineWidth = 4; g.beginPath(); g.moveTo(90, 480); g.bezierCurveTo(300, 470, 380, 300, 520, 260); g.bezierCurveTo(600, 230, 660, 260, 700, 330); g.stroke(); g.setLineDash([]);
  g.save(); g.translate(660, 450); for (let k = 0; k < 8; k++) { g.rotate(TAU / 8); g.fillStyle = k % 2 ? "#5a3a1a" : "#a8742e"; g.beginPath(); g.moveTo(0, 0); g.lineTo(10, -14); g.lineTo(0, k % 2 ? -46 : -60); g.lineTo(-10, -14); g.fill(); } g.fillStyle = "#e8d2a0"; g.beginPath(); g.arc(0, 0, 9, 0, TAU); g.fill(); g.restore();
  g.strokeStyle = "#5a3a1a"; g.lineWidth = 10; g.strokeRect(14, 14, W - 28, H - 28); g.lineWidth = 3; g.strokeRect(30, 30, W - 60, H - 60);
  noise(g, 0, 0, W, H, r, 4000, 0.05);
});
/** a BUTTERFLY case (0.6 x 0.45 m, 512x384): cream felt, 6 pinned butterflies + 2 beetles */
export const butterflyTex = () => ctex("blPButter", 512, 384, (g, r) => {
  g.fillStyle = "#efe4c8"; g.fillRect(0, 0, 512, 384); noise(g, 0, 0, 512, 384, r, 1500, 0.05);
  const fly = (x: number, y: number, s: number, a: string, b: string) => {
    for (const sd of [-1, 1]) { g.fillStyle = a; g.beginPath(); g.ellipse(x + sd * s * 0.55, y - s * 0.25, s * 0.6, s * 0.45, sd * 0.5, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.fillStyle = b; g.beginPath(); g.ellipse(x + sd * s * 0.4, y + s * 0.35, s * 0.38, s * 0.3, -sd * 0.4, 0, TAU); g.fill(); g.stroke(); blob(g, x + sd * s * 0.6, y - s * 0.3, s * 0.14, s * 0.14, "#fff8e0"); }
    g.fillStyle = INK; g.beginPath(); g.ellipse(x, y, s * 0.08, s * 0.5, 0, 0, TAU); g.fill();
    g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - s * 0.45); g.lineTo(x - s * 0.2, y - s * 0.8); g.moveTo(x, y - s * 0.45); g.lineTo(x + s * 0.2, y - s * 0.8); g.stroke();
  };
  fly(100, 110, 50, "#3a8ad8", "#1e4a8a"); fly(256, 100, 56, "#ff9a3a", "#c8501e"); fly(412, 112, 48, "#ffd23a", "#e8a020"); fly(110, 270, 46, "#e8508a", "#8a1e4a"); fly(412, 272, 52, "#58c05a", "#2a7a3a");
  for (const [x, y] of [[230, 270], [290, 280]]) { blob(g, x, y, 16, 24, "#2a5a4a"); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 16, 24, 0, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(x, y - 22); g.lineTo(x, y + 22); g.stroke(); }
});
/** the GARDEN VIEW behind the study window (golden hour; 1.2 x 1.9 m, 512x810): a glowing amber sky, a low sun, garden trees */
export const studyViewTex = () => ctex("blPStudyView", 512, 810, (g, r) => {
  const sky = g.createLinearGradient(0, 0, 0, 810);
  sky.addColorStop(0, "#f0b888"); sky.addColorStop(0.55, "#ffd29a"); sky.addColorStop(0.8, "#ffe0a8"); sky.addColorStop(1, "#e8a868");
  g.fillStyle = sky; g.fillRect(0, 0, 512, 810);
  const gr = g.createRadialGradient(150, 560, 0, 150, 560, 260); gr.addColorStop(0, "rgba(255,250,220,1)"); gr.addColorStop(0.2, "rgba(255,236,180,0.8)"); gr.addColorStop(1, "rgba(255,220,160,0)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 810);
  for (let i = 0; i < 6; i++) { const x = r() * 512, y = 620 + r() * 60, s = 70 + r() * 50; blob(g, x, y, s, s * 1.1, ["#a8884a", "#9a7a44", "#b8945a"][i % 3]); }
  g.fillStyle = "#8a7038"; g.fillRect(0, 700, 512, 110);
});

// ================================================================== HEAD (Brain HQ + the cheek room)
/** HQ walls (tile 1 m x 3 m): asleep's sage neuron-sprig wallpaper + honey wainscot (re-keyed) */
export const hqWallTex = () => ctex("blPHqWall", 512, 1536, (g, r) => {
  const H = 1536, py = H / 3;
  g.fillStyle = "#d8b8b0"; g.fillRect(0, 0, 512, H);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(200,150,150,0.4)"; g.fillRect(x, 0, 30, H); }
  for (let j = 0; j < 14; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + (j % 2 ? 64 : 0) + 32, y = j * 100 + 40;
    g.strokeStyle = "rgba(140,70,90,0.5)"; g.lineWidth = 3; g.fillStyle = "rgba(230,110,130,0.6)";
    g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill();
    for (let k = 0; k < 4; k++) { const a = k * 1.6 + j; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14 * Math.cos(a + 0.4), y + 14 * Math.sin(a + 0.4), x + 22 * Math.cos(a), y + 22 * Math.sin(a)); g.stroke(); }
  }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(110,70,70,${r() * 0.07})`; g.fillRect(r() * 512, r() * H, 6, 6); }
  const d0 = H - 0.85 * py;
  g.fillStyle = "#b07440"; g.fillRect(0, d0, 512, H - d0);
  for (let x = 0; x < 512; x += 128) { g.fillStyle = "#9a6232"; rr(g, x + 16, d0 + 30, 96, H - d0 - 60, 8); g.fill(); g.strokeStyle = "rgba(60,30,10,0.7)"; g.lineWidth = 4; rr(g, x + 16, d0 + 30, 96, H - d0 - 60, 8); g.stroke(); g.fillStyle = "rgba(255,220,160,0.25)"; g.fillRect(x + 20, d0 + 34, 88, 6); }
  g.fillStyle = "#7a4a22"; g.fillRect(0, d0 - 16, 512, 18); g.fillStyle = INK; g.fillRect(0, d0 - 18, 512, 4);
  g.fillStyle = "#6a3c1a"; g.fillRect(0, H - 26, 512, 26);
  g.fillStyle = "#7a4a22"; g.fillRect(0, 0.2 * py, 512, 10);
});
export const hqFloorTex = () => ctex("blPHqFloor", 512, 512, (g, r) => {
  const n = 6, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#c08a54", "#b47e4a", "#c99460", "#ad7644"][i % 4]; g.fillRect(i * w, 0, w, 512);
    for (let k = 0; k < 10; k++) { g.strokeStyle = "rgba(90,50,20,0.18)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); g.stroke(); }
    g.fillStyle = "rgba(40,20,10,0.75)"; g.fillRect(i * w, 0, 3, 512); g.fillRect(i * w, r() * 512, w, 3);
  }
});
/** the STATUS BOARD (1.5 x 0.5 m, 1024x340): "CALM" (green, a smiley) or "RED ALERT" (red, a hazard band); emissive */
export const statusTex = (alert: boolean) => ctex("blPStatus" + (alert ? "A" : "C"), 1024, 340, (g) => {
  g.fillStyle = "#1a1418"; g.fillRect(0, 0, 1024, 340);
  g.fillStyle = alert ? "#3a060c" : "#0c2a18"; rr(g, 24, 24, 976, 292, 26); g.fill();
  if (alert) { for (let x = -80; x < 1100; x += 80) { g.fillStyle = "#ffcf3a"; g.beginPath(); g.moveTo(x, 300); g.lineTo(x + 40, 300); g.lineTo(x + 70, 270); g.lineTo(x + 30, 270); g.fill(); } }
  fitTxt(g, alert ? "RED ALERT" : "CALM", 512, alert ? 150 : 170, alert ? 190 : 210, 900, alert ? "#ff3a4a" : "#5aff8a", alert ? "#ffd0d0" : "#d0ffe0", 6);
  g.strokeStyle = alert ? "#ff6a6a" : "#7affa0"; g.lineWidth = 10; rr(g, 24, 24, 976, 292, 26); g.stroke();
});
/** the department SIGN "EMBARRASSMENT DEPT." (1.9 x 0.42 m, 1024x226): a brass plate, two lines, BIG */
export const deptTex = () => ctex("blPDept", 1024, 226, (g) => {
  g.clearRect(0, 0, 1024, 226);
  g.fillStyle = "#e8b84a"; rr(g, 6, 6, 1012, 214, 26); g.fill();
  const gr = g.createLinearGradient(0, 0, 0, 226); gr.addColorStop(0, "rgba(255,250,220,0.45)"); gr.addColorStop(0.5, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(120,70,10,0.3)"); g.fillStyle = gr; rr(g, 6, 6, 1012, 214, 26); g.fill();
  g.strokeStyle = INK; g.lineWidth = 8; rr(g, 6, 6, 1012, 214, 26); g.stroke();
  g.strokeStyle = "#8a5a1a"; g.lineWidth = 4; rr(g, 26, 26, 972, 174, 16); g.stroke();
  for (const [x, y] of [[30, 30], [994, 30], [30, 196], [994, 196]]) { blob(g, x, y, 9, 9, "#c8923a"); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.stroke(); }
  fitTxt(g, "EMBARRASSMENT", 512, 88, 108, 900, "#7a1424");
  fitTxt(g, "DEPT.", 512, 168, 64, 400, "#3a1a10");
});
/** the cheek room's floor: rosy glazed tiles with cream grout (1 m tile, 512) */
export const cheekTileTex = () => ctex("blPCheekTile", 512, 512, (g, r) => {
  g.fillStyle = "#f2e0d0"; g.fillRect(0, 0, 512, 512);
  const n = 4, w = 512 / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const c = (i + j) % 2 ? "#e88a8a" : "#f4b0a0";
    g.fillStyle = c; rr(g, i * w + 5, j * w + 5, w - 10, w - 10, 10); g.fill();
    g.fillStyle = "rgba(255,255,255,0.22)"; rr(g, i * w + 12, j * w + 10, w - 40, 12, 6); g.fill();
    g.fillStyle = "rgba(120,30,40,0.1)"; g.beginPath(); g.arc(i * w + w / 2 + r() * 20, j * w + w / 2 + r() * 20, 14, 0, TAU); g.fill();
  }
});

// ================================================================== CORRIDOR
/** a LOCKER column face (0.38 x 1.9 m, 256x1280): NEUTRAL light grey (vertex colour tints it blue / orange / yellow): two
 *  doors, louvre vents, a handle, a little number plate (blank), the odd sticker shape (star / heart / bolt) */
export const lockerTex = (v: number) => ctex("blPLocker" + v, 256, 1280, (g, r) => {
  g.fillStyle = "#e8eaf0"; g.fillRect(0, 0, 256, 1280);
  const door = (y0: number, h: number) => {
    g.fillStyle = "#f4f6fa"; rr(g, 14, y0, 228, h, 10); g.fill(); g.strokeStyle = "#5a5e6a"; g.lineWidth = 6; rr(g, 14, y0, 228, h, 10); g.stroke();
    for (let k = 0; k < 5; k++) { g.fillStyle = "#6a6e7a"; rr(g, 60, y0 + 30 + k * 22, 136, 9, 4); g.fill(); g.fillStyle = "rgba(255,255,255,0.7)"; g.fillRect(62, y0 + 41 + k * 22, 132, 3); }
    g.fillStyle = "#b8bcc6"; rr(g, 196, y0 + h * 0.45, 22, 70, 6); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; rr(g, 196, y0 + h * 0.45, 22, 70, 6); g.stroke();
    g.fillStyle = "#ffffff"; rr(g, 90, y0 + h - 70, 76, 34, 6); g.fill(); g.strokeStyle = "#5a5e6a"; g.lineWidth = 3; rr(g, 90, y0 + h - 70, 76, 34, 6); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(22, y0 + 8, 10, h - 16);
  };
  door(16, 600); door(640, 600);
  if (v % 3 === 1) { star(g, 120, 420 + r() * 60, 40, 18); g.fillStyle = "#ffd23a"; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
  if (v % 3 === 2) { g.fillStyle = "#ff5a8a"; g.beginPath(); const x = 110, y = 1000; g.moveTo(x, y + 36); g.bezierCurveTo(x - 60, y - 4, x - 24, y - 44, x, y - 14); g.bezierCurveTo(x + 24, y - 44, x + 60, y - 4, x, y + 36); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
  if (v % 5 === 3) { g.fillStyle = "#3ac0ff"; g.beginPath(); g.moveTo(130, 340); g.lineTo(96, 410); g.lineTo(124, 410); g.lineTo(104, 470); g.lineTo(156, 390); g.lineTo(126, 390); g.lineTo(146, 340); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
  g.fillStyle = "#3a3e4a"; g.fillRect(0, 0, 256, 10); g.fillRect(0, 1270, 256, 10);
});
/** the polished corridor FLOOR (1.2 m tile, 512): big cream + slate-blue linoleum squares, a fine speckle, a polish sheen */
export const corrFloorTex = () => ctex("blPCorrFloor", 512, 512, (g, r) => {
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { g.fillStyle = (i + j) % 2 ? "#7a8aa8" : "#e6dcc8"; g.fillRect(i * 256, j * 256, 256, 256); }
  for (let k = 0; k < 6000; k++) { g.fillStyle = r() < 0.5 ? `rgba(40,40,60,${0.1 + r() * 0.15})` : `rgba(255,255,255,${0.1 + r() * 0.2})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
  g.strokeStyle = "rgba(40,40,60,0.45)"; g.lineWidth = 3; g.strokeRect(0, 0, 256, 256); g.strokeRect(256, 256, 256, 256); g.strokeRect(256, 0, 256, 256); g.strokeRect(0, 256, 256, 256);
});
/** the CORRIDOR WALL above the lockers (tile 2 m x 1.3 m, 512x333): a soft periwinkle paint with a mustard stripe */
export const corrWallTex = () => ctex("blPCorrWall", 512, 333, (g, r) => {
  g.fillStyle = "#c8cfe6"; g.fillRect(0, 0, 512, 333);
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "90,100,140" : "255,255,255"},${r() * 0.06})`; g.fillRect(r() * 512, r() * 333, 6, 6); }
  g.fillStyle = "#f0b840"; g.fillRect(0, 286, 512, 22); g.fillStyle = INK; g.fillRect(0, 284, 512, 3); g.fillRect(0, 308, 512, 3);
});
/** a cork NOTICE BOARD (1.4 x 0.9 m, 768x494) with BIG simple kid drawings + pinned papers: kind 0 "volcano + planets",
 *  1 "big star + rainbow" (no small text) */
export const noticeTex = (kind: number) => ctex("blPNotice" + kind, 768, 494, (g, r) => {
  g.fillStyle = "#c8945a"; g.fillRect(0, 0, 768, 494);
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "120,70,30" : "230,190,140"},${0.2 + r() * 0.3})`; g.fillRect(r() * 768, r() * 494, 2, 2); }
  const paper = (x: number, y: number, w: number, h: number, rot: number, bg: string, draw: () => void) => {
    g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = "rgba(0,0,0,0.2)"; g.fillRect(-w / 2 + 6, -h / 2 + 6, w, h);
    g.fillStyle = bg; g.fillRect(-w / 2, -h / 2, w, h); draw(); g.restore();
    blob(g, x, y - h / 2 + 12, 8, 8, ["#e8403a", "#3a8ad8", "#ffd23a"][Math.floor(r() * 3)]);
  };
  g.lineWidth = 7; g.strokeStyle = INK; g.lineJoin = "round";
  if (kind === 0) {
    paper(190, 250, 260, 300, -0.05, "#fffdf6", () => { g.fillStyle = "#8a5a3a"; g.beginPath(); g.moveTo(-90, 110); g.lineTo(-20, -40); g.lineTo(20, -40); g.lineTo(90, 110); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#ff5a8a"; for (const [dx, dy, s] of [[0, -70, 30], [-30, -90, 22], [30, -96, 24], [0, -120, 20]]) { g.beginPath(); g.arc(dx, dy, s, 0, TAU); g.fill(); g.stroke(); } });
    paper(520, 220, 330, 250, 0.04, "#1e2a5a", () => { blob(g, -80, 0, 50, 50, "#ffb03a"); g.strokeStyle = "#ffe0a0"; g.lineWidth = 6; g.beginPath(); g.ellipse(-80, 0, 80, 18, -0.3, 0, TAU); g.stroke(); blob(g, 60, -50, 26, 26, "#5ad0ff"); blob(g, 100, 60, 18, 18, "#ff6a5a"); for (let k = 0; k < 14; k++) blob(g, -150 + r() * 300, -110 + r() * 220, 3, 3, "#ffffff"); });
  } else {
    paper(230, 240, 300, 300, 0.03, "#fffdf6", () => { star(g, 0, 0, 110, 46); g.fillStyle = "#ffd23a"; g.fill(); g.stroke(); blob(g, -26, -8, 9, 12, INK); blob(g, 26, -8, 9, 12, INK); g.lineWidth = 6; g.beginPath(); g.arc(0, 14, 24, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); });
    paper(560, 260, 300, 240, -0.06, "#e8f4ff", () => { const C = ["#e8403a", "#ff9a3a", "#ffd23a", "#58c05a", "#3a8ad8"]; C.forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 18; g.beginPath(); g.arc(0, 90, 120 - i * 18, Math.PI, TAU); g.stroke(); }); });
  }
  g.strokeStyle = "#7a4a22"; g.lineWidth = 24; g.strokeRect(12, 12, 744, 470); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(2, 2, 764, 490);
});
/** the DUSK VIEW through the far window (2.2 x 2.6 m, 512x605): the low setting sun on the horizon, a warm band, a purple-blue
 *  sky, rooftops + trees in cool silhouette */
export const corrViewTex = (warm: boolean) => ctex("blPCorrView" + (warm ? "W" : ""), 512, 605, (g, r) => {
  const sky = g.createLinearGradient(0, 0, 0, 605);
  if (!warm) { sky.addColorStop(0, "#3a4a9a"); sky.addColorStop(0.45, "#8a7ac0"); sky.addColorStop(0.68, "#ff9a7a"); sky.addColorStop(0.8, "#ffd08a"); }
  else { sky.addColorStop(0, "#5a2a7a"); sky.addColorStop(0.45, "#d05a8a"); sky.addColorStop(0.68, "#ff7a5a"); sky.addColorStop(0.8, "#ffc070"); }
  g.fillStyle = sky; g.fillRect(0, 0, 512, 605);
  const gr = g.createRadialGradient(256, 470, 0, 256, 470, 260); gr.addColorStop(0, "rgba(255,248,210,1)"); gr.addColorStop(0.18, "rgba(255,226,150,0.9)"); gr.addColorStop(1, "rgba(255,180,120,0)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 605);
  for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(255,190,170,0.4)"; g.beginPath(); g.ellipse(r() * 512, 160 + r() * 160, 120, 14, 0, 0, TAU); g.fill(); }
  g.fillStyle = "#3a3a6a";
  for (const [x, w, h] of [[0, 120, 90], [110, 90, 60], [330, 110, 100], [430, 90, 70]]) { g.fillRect(x, 520 - h, w, h + 90); g.beginPath(); g.moveTo(x - 6, 522 - h); g.lineTo(x + w / 2, 490 - h); g.lineTo(x + w + 6, 522 - h); g.fill(); }
  for (const x of [200, 300]) blob(g, x, 520, 40, 46, "#2e3a5a");
  g.fillStyle = "#2a2e50"; g.fillRect(0, 520, 512, 85);
});
/** the SKULL BAND's cross-section (the shaft walls + the band's cut face; 1 m wide x 1.4 m tall, 512x716): a pink dura skin on
 *  top, the outer table (cream bone), the spongy diploe (honeycomb), the inner table, a pink membrane underneath: a layer cake */
export const strataTex = () => ctex("blPStrata", 512, 716, (g, r) => {
  const H = 716, band = (y0: number, y1: number, c: string) => { g.fillStyle = c; g.fillRect(0, y0, 512, y1 - y0); };
  band(0, 60, "#e88a9a"); band(60, 200, "#f6ead2"); band(200, 520, "#e8c88a"); band(520, 640, "#f6ead2"); band(640, H, "#e8909c");
  for (let i = 0; i < 420; i++) { const x = r() * 512, y = 214 + r() * 292, s = 3 + r() * 7; g.fillStyle = "rgba(190,130,70,0.45)"; g.beginPath(); g.ellipse(x, y, s, s * 0.7, r() * 3, 0, TAU); g.fill(); g.fillStyle = "rgba(255,240,200,0.5)"; g.beginPath(); g.arc(x - s * 0.3, y - s * 0.3, s * 0.25, 0, TAU); g.fill(); }
  for (let i = 0; i < 18; i++) { g.strokeStyle = "rgba(200,60,80,0.5)"; g.lineWidth = 4; g.beginPath(); const x = r() * 512; g.moveTo(x, 10); g.quadraticCurveTo(x + 20, 30, x + 40, 50); g.stroke(); }
  g.fillStyle = INK; for (const y of [60, 200, 520, 640]) g.fillRect(0, y - 2, 512, 4);
  noise(g, 0, 0, 512, H, r, 3000, 0.05);
});
/** a "DAYS CALM: 0" counter (0.9 x 0.7 m, 512x400): big letters only */
export const daysTex = () => ctex("blPDays", 512, 400, (g) => {
  g.fillStyle = "#f6ead0"; rr(g, 6, 6, 500, 388, 22); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; rr(g, 6, 6, 500, 388, 22); g.stroke();
  fitTxt(g, "DAYS CALM", 256, 74, 78, 440, "#2a3a6a");
  g.fillStyle = "#1a1418"; rr(g, 146, 130, 220, 230, 16); g.fill();
  fitTxt(g, "0", 256, 252, 210, 200, "#ff3a4a");
});
/** a blush-WARNING poster (0.6 x 0.8 m, 384x512): a big red-faced bean icon in a hazard triangle (no text) */
export const warnTex = () => ctex("blPWarn", 384, 512, (g) => {
  g.fillStyle = "#fff4d8"; g.fillRect(0, 0, 384, 512); g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 374, 502);
  g.fillStyle = "#ffcf3a"; g.beginPath(); g.moveTo(192, 60); g.lineTo(350, 440); g.lineTo(34, 440); g.closePath(); g.fill(); g.lineWidth = 14; g.lineJoin = "round"; g.stroke();
  blob(g, 192, 320, 82, 92, "#ff4a5a"); g.lineWidth = 7; g.beginPath(); g.ellipse(192, 320, 82, 92, 0, 0, TAU); g.stroke();
  blob(g, 162, 300, 12, 16, INK); blob(g, 222, 300, 12, 16, INK); blob(g, 140, 340, 20, 12, "#ff9aa0"); blob(g, 244, 340, 20, 12, "#ff9aa0");
  g.lineWidth = 6; g.beginPath(); g.moveTo(166, 370); for (let k = 0; k < 6; k++) g.lineTo(172 + k * 10, 362 + (k % 2) * 14); g.stroke();
  for (const sx of [-1, 1]) { g.strokeStyle = "#ffffff"; g.lineWidth = 8; g.beginPath(); g.moveTo(192 + sx * 92, 250); g.quadraticCurveTo(192 + sx * 120, 200, 192 + sx * 100, 160); g.stroke(); }
});
/** the corridor's DROP CEILING (1.2 m tile, 512): pale lilac-grey fissured tiles in a 2 x 1 grid with a thin grey T-bar (painted:
 *  no geometry, so the far ceiling never builds a moire of ink lines) */
export const ceilTex = () => ctex("blPCeil", 512, 512, (g, r) => {
  g.fillStyle = "#dfe0ec"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(120,120,150,${0.05 + r() * 0.12})`; g.fillRect(r() * 512, r() * 512, 2 + r() * 4, 1 + r() * 2); }
  g.fillStyle = "#9a9cb4"; g.fillRect(0, 0, 512, 6); g.fillRect(0, 253, 512, 6); g.fillRect(0, 0, 6, 512);
});
