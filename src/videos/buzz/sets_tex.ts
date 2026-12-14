// OWNER: sets agent ("Off and On Again"). Hand-painted canvas textures for the golden-hour LIVING ROOM and the IT HELP
// DESK inside the nerve. All <= 2048, cached by key (bridge/paint ctex; keys "asS..."). v 0 = top of the canvas = top of
// the plane.
import * as THREE from "three";
import { ctex, rng } from "../bridge/paint";
import { G, noise, blot, rrect, star } from "./sets_kit";

const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const INK = "#241a26";
const txt = (g: G, s: string, x: number, y: number, px: number, col: string, weight = "bold", align: CanvasTextAlign = "center") => {
  g.font = `${weight} ${Math.round(px)}px ${SANS}`; g.textAlign = align; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(s, x, y);
};
/** outlined text, auto-shrunk to fit maxW */
const otx = (g: G, s: string, x: number, y: number, px: number, col: string, ink: string, lw: number, maxW = 1e9) => {
  g.font = `bold ${Math.round(px)}px ${SANS}`;
  const w = g.measureText(s).width; if (w > maxW) px *= maxW / w;
  g.font = `bold ${Math.round(px)}px ${SANS}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineJoin = "round"; g.strokeStyle = ink; g.lineWidth = lw; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y);
};
const hsl = (h: number, s: number, l: number, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2); };
const wob = (g: G, pts: [number, number][], w: number, col: string) => {
  g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
};
export const clampT = (t: THREE.Texture) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.ClampToEdgeWrapping; c.needsUpdate = true; return c; };
/** the power symbol (a ring with a gap + a bar) */
const power = (g: G, x: number, y: number, R: number, w: number, col: string) => {
  g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round";
  g.beginPath(); g.arc(x, y, R, -Math.PI / 2 + 0.75, -Math.PI / 2 - 0.75 + Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(x, y - R * 1.15); g.lineTo(x, y - R * 0.1); g.stroke();
};

// ======================================================================== THE LIVING ROOM
/** dusty-sage plaster (1 m tile): soft mottling, fine dry-brush strokes, a faint stencilled leaf sprig pattern */
export const wallTex = () => ctex("asSWall", 1024, 1024, (g, r) => {
  g.fillStyle = "#a9bf9c"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 70; i++) blot(g, r() * 1024, r() * 1024, 60 + r() * 200, r() < 0.5 ? "205,222,190" : "130,160,130", 0.2, 1024, 1024);
  for (let i = 0; i < 1000; i++) {
    const x = r() * 1024, y = r() * 1024, l = 20 + r() * 60, a = (r() - 0.5) * 0.6;
    g.strokeStyle = r() < 0.5 ? "rgba(235,245,220,0.14)" : "rgba(80,110,80,0.09)"; g.lineWidth = 1 + r() * 2;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  // a faint stencilled sprig every 25 cm (offset rows): reads as a soft wallpaper rhythm, not noise
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 256 + (j % 2 ? 128 : 0) + 64, y = j * 256 + 128;
    for (const ox of [0, 1024, -1024]) {
      g.save(); g.translate(x + ox, y); g.rotate(-0.4);
      g.strokeStyle = "rgba(240,248,228,0.28)"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 26); g.quadraticCurveTo(4, 0, 0, -26); g.stroke();
      g.fillStyle = "rgba(240,248,228,0.22)";
      for (const [lx, ly, s] of [[-9, -12, 1], [9, -2, -1], [-9, 10, 1]] as [number, number, number][]) { ell(g, lx, ly, 10, 5, s * 0.6); g.fill(); }
      g.restore();
    }
  }
  noise(g, 0, 0, 1024, 1024, r, 16000, 0.035);
});
/** honey-oak floorboards (1.2 m tile): 8 boards of 15 cm running along v (toward the camera), staggered end joints,
 *  grain, knots, nail heads, a soft varnish sheen */
export const floorTex = () => ctex("asSFloor", 1024, 1024, (g, r) => {
  const n = 8, w = 1024 / n;
  for (let i = 0; i < n; i++) {
    const x = i * w, ends = [r() * 1024];
    const hue = 30 + r() * 6, l = 56 + r() * 10;
    g.fillStyle = hsl(hue, 52, l); g.fillRect(x, 0, w, 1024);
    for (let k = 0; k < 18; k++) {
      g.strokeStyle = hsl(hue - 3, 46, l - 12 - r() * 8, 0.32); g.lineWidth = 1 + r() * 2.5;
      const xx = x + 6 + r() * (w - 12); g.beginPath(); g.moveTo(xx, 0);
      g.bezierCurveTo(xx + (r() - 0.5) * 14, 340, xx + (r() - 0.5) * 14, 680, xx, 1024); g.stroke();
    }
    if (r() < 0.8) { const kx = x + w * (0.3 + r() * 0.4), ky = r() * 1024; g.fillStyle = hsl(hue - 6, 50, l - 26, 0.75); ell(g, kx, ky, 6 + r() * 4, 12 + r() * 8); g.fill();
      g.strokeStyle = hsl(hue - 4, 40, l - 18, 0.4); g.lineWidth = 2; for (const s of [1.8, 2.8]) { ell(g, kx, ky, 6 * s, 14 * s); g.stroke(); } }
    // one end joint per board (staggered) + nail heads
    const jy = ends[0];
    g.fillStyle = "rgba(60,30,12,0.6)"; g.fillRect(x, jy, w, 3);
    for (const ny of [jy - 14, jy + 16]) for (const nx of [x + 14, x + w - 14]) { g.fillStyle = "#3a2618"; g.beginPath(); g.arc(nx, (ny + 1024) % 1024, 3, 0, 7); g.fill(); }
    g.fillStyle = "rgba(50,25,10,0.62)"; g.fillRect(x, 0, 3, 1024);
    g.fillStyle = "rgba(255,230,180,0.18)"; g.fillRect(x + 3, 0, 3, 1024);
  }
  for (let i = 0; i < 24; i++) blot(g, r() * 1024, r() * 1024, 80 + r() * 160, "255,230,180", 0.1, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 14000, 0.04);
});
/** the RUG (2.6 x 1.75 m, one canvas): a bold kilim: cream field, terracotta / teal / mustard stepped diamonds in a row,
 *  zig-zag bands, a deep red border, woven texture; strong flat shapes so the blinds' stripes read across it */
export const rugTex = () => ctex("asSRug", 2048, 1380, (g, r) => {
  const W = 2048, H = 1380;
  g.fillStyle = "#26305a"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#f1e2c4"; g.fillRect(70, 70, W - 140, H - 140);
  // border motifs: little teal + mustard triangles running round the red border
  for (let x = 90; x < W - 90; x += 60) for (const y of [35, H - 35]) { g.fillStyle = (x / 60) % 2 < 1 ? "#2f8a8a" : "#e8b23a"; g.beginPath(); g.moveTo(x, y - 18); g.lineTo(x + 22, y + 18); g.lineTo(x - 22, y + 18); g.closePath(); g.fill(); }
  for (let y = 100; y < H - 90; y += 60) for (const x of [35, W - 35]) { g.fillStyle = (y / 60) % 2 < 1 ? "#e8b23a" : "#2f8a8a"; g.beginPath(); g.moveTo(x - 18, y); g.lineTo(x + 18, y - 22); g.lineTo(x + 18, y + 22); g.closePath(); g.fill(); }
  // zig-zag bands top + bottom of the field
  for (const [y0, col] of [[150, "#2f8a8a"], [H - 190, "#2f8a8a"], [210, "#e8b23a"], [H - 250, "#e8b23a"]] as [number, string][]) {
    g.fillStyle = col; g.beginPath(); g.moveTo(80, y0 + 40);
    for (let x = 80; x <= W - 80; x += 80) { g.lineTo(x, y0 + 40); g.lineTo(x + 40, y0); }
    g.lineTo(W - 80, y0 + 40); g.lineTo(W - 80, y0 + 60); for (let x = W - 80; x >= 80; x -= 80) { g.lineTo(x, y0 + 60); g.lineTo(x - 40, y0 + 20); } g.closePath(); g.fill();
  }
  // the big stepped diamonds (3), each nested in rings of colour, a medallion centre
  const dia = (cx: number, cy: number, R: number, cols: string[]) => {
    cols.forEach((c, i) => {
      const s = R * (1 - i / cols.length); g.fillStyle = c; g.beginPath();
      const st = 6, d = s / st;
      for (let k = 0; k < st; k++) { g.lineTo(cx + k * d, cy - s + k * d); g.lineTo(cx + (k + 1) * d, cy - s + k * d); }
      for (let k = 0; k < st; k++) { g.lineTo(cx + s - k * d, cy + k * d); g.lineTo(cx + s - k * d, cy + (k + 1) * d); }
      for (let k = 0; k < st; k++) { g.lineTo(cx - k * d, cy + s - k * d); g.lineTo(cx - (k + 1) * d, cy + s - k * d); }
      for (let k = 0; k < st; k++) { g.lineTo(cx - s + k * d, cy - k * d); g.lineTo(cx - s + k * d, cy - (k + 1) * d); }
      g.closePath(); g.fill();
    });
  };
  dia(W * 0.22, H / 2, 330, ["#c2472e", "#f1e2c4", "#2f8a8a", "#e8b23a", "#7a2a3a"]);
  dia(W * 0.5, H / 2, 390, ["#2f8a8a", "#f1e2c4", "#c2472e", "#f1e2c4", "#e8b23a", "#2a2a4a"]);
  dia(W * 0.78, H / 2, 330, ["#c2472e", "#f1e2c4", "#2f8a8a", "#e8b23a", "#7a2a3a"]);
  // little hooks / crosses scattered on the cream field
  for (let i = 0; i < 40; i++) {
    const x = 120 + r() * (W - 240), y = 300 + r() * (H - 600);
    if (Math.abs(x - W * 0.22) + Math.abs(y - H / 2) < 380 || Math.abs(x - W * 0.5) + Math.abs(y - H / 2) < 440 || Math.abs(x - W * 0.78) + Math.abs(y - H / 2) < 380) continue;
    g.fillStyle = r() < 0.5 ? "#7a2a3a" : "#2f8a8a"; g.fillRect(x - 14, y - 4, 28, 8); g.fillRect(x - 4, y - 14, 8, 28);
  }
  // the weave: fine warp lines + wear + a soft dark edge
  for (let x = 0; x < W; x += 6) { g.fillStyle = "rgba(60,30,20,0.06)"; g.fillRect(x, 0, 2, H); }
  for (let y = 0; y < H; y += 9) { g.fillStyle = "rgba(255,250,235,0.05)"; g.fillRect(0, y, W, 3); }
  for (let i = 0; i < 30; i++) blot(g, r() * W, r() * H, 120 + r() * 200, "255,245,225", 0.08, W * 3, H * 3);
  noise(g, 0, 0, W, H, r, 30000, 0.05);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, W - 8, H - 8);
});
/** corduroy (0.25 m tile): soft ribs (light, tinted by vertex colour) */
export const corduroyTex = () => ctex("asSCord", 512, 512, (g, r) => {
  g.fillStyle = "#e8e0d8"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 16) {
    const gr = g.createLinearGradient(x, 0, x + 16, 0); gr.addColorStop(0, "#9a8e86"); gr.addColorStop(0.35, "#fffaf4"); gr.addColorStop(0.7, "#e2d8ce"); gr.addColorStop(1, "#8a7e76");
    g.fillStyle = gr; g.fillRect(x, 0, 16, 512);
  }
  for (let i = 0; i < 30; i++) blot(g, r() * 512, r() * 512, 40 + r() * 80, "255,255,255", 0.1, 512, 512);
  noise(g, 0, 0, 512, 512, r, 5000, 0.05);
});
/** the crocheted granny-square throw (0.4 m tile = 4 x 4 squares): multicolour rounds on cream, a dark joining row */
export const crochetTex = () => ctex("asSCrochet", 512, 512, (g, r) => {
  const cols = ["#e8b23a", "#d8543a", "#2f8a8a", "#8a5ab0", "#f08aa0", "#6aa84a"];
  g.fillStyle = "#3a2a3a"; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + 64, y = j * 128 + 64, c0 = cols[Math.floor(r() * 6)], c1 = cols[Math.floor(r() * 6)];
    g.fillStyle = "#f4ead4"; g.fillRect(x - 58, y - 58, 116, 116);
    g.fillStyle = c1; g.fillRect(x - 42, y - 42, 84, 84);
    g.fillStyle = c0; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill();
    g.fillStyle = "#f4ead4"; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill();
    // stitch clusters
    for (let k = 0; k < 40; k++) { const a = r() * 6.28, d = 10 + r() * 46; g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d, 3, 3); }
    for (let k = 0; k < 12; k++) { g.fillStyle = "rgba(0,0,0,0.25)"; const s = -54 + k * 9.5; g.fillRect(x + s, y - 50, 3, 3); g.fillRect(x + s, y + 48, 3, 3); g.fillRect(x - 50, y + s, 3, 3); g.fillRect(x + 48, y + s, 3, 3); }
  }
  noise(g, 0, 0, 512, 512, r, 4000, 0.05);
});
/** throw pillows: "dots" (mustard, cream polka dots), "p1" (teal, a pixel heart + "PLAYER 1"), "stripe" (rust + cream) */
export const pillowTex = (kind: "dots" | "p1" | "stripe") => ctex("asSPillow" + kind, 512, 512, (g, r) => {
  if (kind === "dots") {
    g.fillStyle = "#e8b23a"; g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { g.fillStyle = "#fbf1d8"; g.beginPath(); g.arc(i * 64 + (j % 2 ? 32 : 0) + 16, j * 64 + 32, 12, 0, 7); g.fill(); }
  } else if (kind === "p1") {
    g.fillStyle = "#2f8a8a"; g.fillRect(0, 0, 512, 512);
    const px = 34, hx = 256 - px * 3.5, hy = 110;
    const H = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];
    H.forEach((row, j) => [...row].forEach((c, i) => { if (c === "1") { g.fillStyle = "#ff5a6a"; g.fillRect(hx + i * px, hy + j * px, px - 3, px - 3); g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(hx + i * px, hy + j * px, px - 3, 6); } }));
    otx(g, "PLAYER 1", 256, 400, 64, "#fbf1d8", "#1a3a4a", 10);
  } else {
    for (let j = 0; j < 8; j++) { g.fillStyle = j % 2 ? "#fbf1d8" : "#26305a"; g.fillRect(0, j * 64, 512, 64); }
  }
  for (let i = 0; i < 20; i++) blot(g, r() * 512, r() * 512, 60 + r() * 100, "255,255,255", 0.08, 512, 512);
  noise(g, 0, 0, 512, 512, r, 6000, 0.05);
  g.strokeStyle = "rgba(40,20,20,0.45)"; g.lineWidth = 10; g.strokeRect(5, 5, 502, 502);
});
/** walnut furniture wood (0.5 m tile): darker grain along u */
export const walnutTex = () => ctex("asSWalnut", 512, 512, (g, r) => {
  g.fillStyle = "#8a5a36"; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 60; k++) { g.strokeStyle = hsl(24, 45, 22 + r() * 18, 0.4); g.lineWidth = 1 + r() * 3; const y = r() * 512; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(170, y + (r() - 0.5) * 16, 340, y + (r() - 0.5) * 16, 512, y); g.stroke(); }
  for (let i = 0; i < 10; i++) blot(g, r() * 512, r() * 512, 60 + r() * 90, "255,210,160", 0.12, 512, 512);
  noise(g, 0, 0, 512, 512, r, 5000, 0.04);
});
/** the floor lamp's drum shade (wraps round: u = angle): mustard linen with a cream trim + little stitched stars */
export const shadeTex = () => ctex("asSShade", 1024, 256, (g, r) => {
  g.fillStyle = "#e8a23a"; g.fillRect(0, 0, 1024, 256);
  for (let x = 0; x < 1024; x += 4) { g.fillStyle = `rgba(255,240,200,${0.05 + r() * 0.08})`; g.fillRect(x, 0, 2, 256); }
  g.fillStyle = "#fbf1d8"; g.fillRect(0, 0, 1024, 22); g.fillRect(0, 234, 1024, 22);
  for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(255,245,215,0.85)"; star(g, 60 + i * 114, 128 + (i % 2 ? 30 : -30), 16, 7); g.fill(); }
  noise(g, 0, 0, 1024, 256, r, 3000, 0.05);
});
/** the window VIEW (5 x 4 m plane 1.5 m behind the wall): "day" golden hour (a low peach sun upper-left, rooftops, a big
 *  tree, a street lamp), "dusk" (deep blue, first stars, a lit window across the street, the street lamp on), "home" (the
 *  last warm ember of sunset, the lamp + windows on) */
export const viewTex = (kind: "day" | "dusk" | "home") => ctex("asSView" + kind, 2048, 1640, (g) => {
  const W = 2048, H = 1640, r = rng(kind === "day" ? 11 : kind === "dusk" ? 23 : 37);
  const hz = H * 0.66;
  const P = kind === "day" ? { sky: ["#7aa2dc", "#b8c8e8", "#ffd2a0", "#ffb878"], glow: "255,214,150", roof: ["#c86a4a", "#a85a5a", "#8a6a8a"], wall: ["#f4d8a8", "#e8c090", "#d8b0a0"], tree: "#5a8a3a", treeHi: "255,220,140", win: "#ffe6b0", winK: 0.0, lampK: 0 }
    : kind === "dusk" ? { sky: ["#0c1440", "#1c2a68", "#3a4a8e", "#5a64a8"], glow: "120,140,230", roof: ["#2a2a5a", "#24244e", "#30305e"], wall: ["#3a4278", "#343a6a", "#40467a"], tree: "#182844", treeHi: "120,150,230", win: "#ffc870", winK: 1, lampK: 1 }
      : { sky: ["#2a2a6a", "#6a4a8e", "#e07a6a", "#ffa860"], glow: "255,150,100", roof: ["#5a3a5a", "#4a3050", "#6a4a6a"], wall: ["#a87a8a", "#8a6a80", "#b0808a"], tree: "#3a3a4a", treeHi: "255,160,120", win: "#ffd890", winK: 1, lampK: 1 };
  const gr = g.createLinearGradient(0, 0, 0, hz); P.sky.forEach((c, i) => gr.addColorStop(i / (P.sky.length - 1), c));
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  blot(g, W * 0.3, hz - 120, 900, P.glow, kind === "dusk" ? 0.22 : 0.55, W * 4, H * 4);
  if (kind !== "day") for (let i = 0; i < (kind === "dusk" ? 140 : 40); i++) { g.fillStyle = `rgba(240,240,255,${0.3 + r() * 0.6})`; g.beginPath(); g.arc(r() * W, r() * hz * 0.6, 1.2 + r() * 2.6, 0, 7); g.fill(); }
  if (kind !== "day") { g.fillStyle = "rgba(255,255,240,0.95)"; star(g, 1500, 220, 14, 5, 4, 0); g.fill(); } // the first bright star
  for (let i = 0; i < 8; i++) { // soft lit cloud streaks
    const x = r() * W, y = hz * (0.2 + r() * 0.55), w = 200 + r() * 420;
    g.fillStyle = kind === "day" ? "rgba(255,232,205,0.6)" : kind === "dusk" ? "rgba(110,120,190,0.35)" : "rgba(255,170,150,0.5)"; ell(g, x, y, w, 16 + r() * 18); g.fill();
    g.fillStyle = kind === "day" ? "rgba(210,160,190,0.35)" : "rgba(60,50,110,0.35)"; ell(g, x + 24, y + 13, w * 0.9, 9 + r() * 8); g.fill();
  }
  // the rooftops across the street: a row of houses with chimneys + windows (ink outlines)
  let x = -40;
  let hi = 0;
  while (x < W) {
    const w = 260 + r() * 200, h = 260 + r() * 180, ry = hz - h + 160, k = hi++ % 3;
    g.fillStyle = P.wall[k]; g.strokeStyle = "rgba(25,15,35,0.85)"; g.lineWidth = 6;
    g.fillRect(x, ry, w, H - ry); g.strokeRect(x, ry, w, H - ry);
    g.fillStyle = P.roof[k]; g.beginPath(); g.moveTo(x - 24, ry + 4); g.lineTo(x + w / 2, ry - 130 - r() * 40); g.lineTo(x + w + 24, ry + 4); g.closePath(); g.fill(); g.stroke();
    if (r() < 0.7) { const cx = x + w * (0.6 + r() * 0.2); g.fillStyle = P.roof[(k + 1) % 3]; g.fillRect(cx, ry - 140, 40, 100); g.strokeRect(cx, ry - 140, 40, 100); }
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
      const wx = x + w * (0.22 + i * 0.36), wy = ry + 50 + j * 120, lit = P.winK > 0 && r() < 0.55;
      g.fillStyle = lit ? P.win : kind === "day" ? "#8ab0d8" : "#1a1e3a"; g.fillRect(wx, wy, 60, 72); g.strokeRect(wx, wy, 60, 72);
      if (lit) blot(g, wx + 30, wy + 36, 80, "255,200,120", 0.3, W * 4, H * 4);
      else if (kind === "day") { g.fillStyle = "rgba(255,240,210,0.7)"; g.fillRect(wx + 8, wy + 8, 12, 40); }
      g.fillStyle = "rgba(25,15,35,0.85)"; g.fillRect(wx + 28, wy, 4, 72); g.fillRect(wx, wy + 34, 60, 4);
    }
    x += w + 30 + r() * 60;
  }
  // the big round street tree (right) + a street lamp (left)
  { const tx = 1640, ty = hz - 40, R = 260;
    g.fillStyle = kind === "day" ? "#6a4a2a" : "#1a1424"; g.fillRect(tx - 24, ty, 48, H - ty);
    g.fillStyle = P.tree; g.strokeStyle = "rgba(20,20,30,0.75)"; g.lineWidth = 7;
    for (const [dx, dy, s] of [[0, -R * 0.4, 0.7], [-R * 0.5, -R * 0.05, 0.58], [R * 0.5, 0, 0.6], [0, R * 0.12, 0.66], [-R * 0.2, -R * 0.75, 0.5]]) { g.beginPath(); g.arc(tx + dx, ty + dy, R * s, 0, 7); g.fill(); g.stroke(); }
    g.fillStyle = `rgba(${P.treeHi},0.35)`; for (const [dx, dy, s] of [[-R * 0.4, -R * 0.6, 0.35], [-R * 0.7, -R * 0.15, 0.3]]) { g.beginPath(); g.arc(tx + dx, ty + dy, R * s, 0, 7); g.fill(); } }
  { const lx = 380, ly = hz + 40;
    g.strokeStyle = "rgba(25,15,35,0.9)"; g.lineWidth = 16; g.beginPath(); g.moveTo(lx, H); g.lineTo(lx, ly - 260); g.quadraticCurveTo(lx, ly - 320, lx + 60, ly - 320); g.stroke();
    g.fillStyle = P.lampK > 0 ? "#fff0b0" : "#d8d0c0"; ell(g, lx + 70, ly - 300, 30, 18); g.fill(); g.lineWidth = 5; g.stroke();
    if (P.lampK > 0) blot(g, lx + 70, ly - 290, 220, "255,220,140", 0.45, W * 4, H * 4); }
  noise(g, 0, 0, W, H, r, 9000, 0.02);
});
/** a soft disc for the sun beyond the blinds */
export const discTex = () => ctex("asSSunDisc", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.34, "rgba(255,255,255,1)"); gr.addColorStop(0.42, "rgba(255,255,255,0.5)"); gr.addColorStop(0.7, "rgba(255,255,255,0.12)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
});
/** framed photos / art for the gallery wall (portrait 3:4 unless noted) */
export const photoTex = (kind: "foot" | "family" | "sock" | "cert") => ctex("asSPhoto" + kind, 512, kind === "sock" ? 704 : 640, (g, r) => {
  const W = 512, H = kind === "sock" ? 704 : 640;
  const bean = (x: number, y: number, s: number, body: string, hair: string) => {
    g.fillStyle = body; g.strokeStyle = INK; g.lineWidth = 6; ell(g, x, y + s * 1.25, s * 0.8, s * 0.95); g.fill(); g.stroke();
    g.fillStyle = "#f6d2b0"; ell(g, x, y, s * 0.7, s * 0.72); g.fill(); g.stroke();
    g.fillStyle = hair; g.beginPath(); g.arc(x, y - s * 0.2, s * 0.62, Math.PI * 1.05, Math.PI * 1.95); g.fill();
    g.fillStyle = INK; for (const d of [-1, 1]) { g.beginPath(); g.arc(x + d * s * 0.24, y + s * 0.04, s * 0.08, 0, 7); g.fill(); }
    g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(x, y + s * 0.2, s * 0.24, 0.2, Math.PI - 0.2); g.stroke();
  };
  if (kind === "foot") { // BABY'S FIRST FOOT: a pink studio backdrop, one chubby baby foot in a tiny bonnet, a ribbon
    const gr = g.createRadialGradient(256, 300, 40, 256, 300, 380); gr.addColorStop(0, "#ffe4ee"); gr.addColorStop(1, "#f0a8c0"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = "#ffd6b8"; g.strokeStyle = INK; g.lineWidth = 7;
    ell(g, 256, 330, 120, 150); g.fill(); g.stroke();                                                     // the sole
    [[176, 178, 34], [228, 160, 28], [272, 158, 25], [310, 168, 22], [342, 188, 19]].forEach(([x, y, s]) => { ell(g, x, y, s, s * 1.1); g.fill(); g.stroke(); });
    g.fillStyle = INK; for (const d of [-1, 1]) { g.beginPath(); g.arc(256 + d * 34, 330, 10, 0, 7); g.fill(); }  // a little face on it
    g.lineWidth = 6; g.beginPath(); g.arc(256, 362, 26, 0.25, Math.PI - 0.25); g.stroke();
    g.fillStyle = "rgba(255,120,140,0.45)"; for (const d of [-1, 1]) { ell(g, 256 + d * 62, 360, 16, 10); g.fill(); }
    g.fillStyle = "#fbf6ff"; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(256, 170, 118, Math.PI * 1.05, Math.PI * 1.95); g.closePath(); g.fill(); g.stroke(); // bonnet brim over the toes
    otx(g, "BABY'S FIRST FOOT", 256, 560, 44, "#ffffff", "#b04a70", 10, 460);
  } else if (kind === "family") { // three beans on a beach-day picnic: BEAN small in the middle with a controller
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#8ac8f0"); gr.addColorStop(0.6, "#d8f0ff"); gr.addColorStop(0.61, "#f2d89a"); gr.addColorStop(1, "#e8c070"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = "#fff6b0"; g.beginPath(); g.arc(420, 90, 46, 0, 7); g.fill();
    bean(130, 280, 78, "#3a6ad0", "#5a3a2a"); bean(386, 270, 82, "#d8543a", "#2a1a1a"); bean(258, 360, 56, "#e8b23a", "#7a4a2a");
    g.fillStyle = "#2a2a3a"; rrect(g, 222, 480, 72, 34, 12); g.fill();
  } else if (kind === "sock") { // the game poster: SOCK QUEST (the hero sock leaping, pixel clouds)
    g.fillStyle = "#3a2a8a"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(255,255,255,0.7)"; g.fillRect(r() * W, r() * H * 0.5, 4, 4); }
    g.fillStyle = "#5ad06a"; g.fillRect(0, H - 150, W, 150); g.fillStyle = "#3a9a4a"; for (let x = 0; x < W; x += 32) g.fillRect(x, H - 150, 16, 16);
    g.save(); g.translate(256, 380); g.rotate(-0.3);
    g.fillStyle = "#fbf6f0"; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-50, -150); g.lineTo(40, -150); g.lineTo(40, 40); g.quadraticCurveTo(40, 100, 110, 100); g.quadraticCurveTo(150, 100, 150, 140); g.lineTo(150, 150); g.lineTo(-20, 150); g.quadraticCurveTo(-50, 150, -50, 100); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#e84a3a"; g.fillRect(-48, -150, 86, 30); g.fillRect(-48, -100, 86, 18);
    g.fillStyle = INK; g.beginPath(); g.arc(-12, -20, 9, 0, 7); g.arc(18, -20, 9, 0, 7); g.fill();
    g.restore();
    otx(g, "SOCK", 256, 90, 120, "#ffd23a", "#1a0a3a", 16, 460); otx(g, "QUEST", 256, 200, 120, "#ffd23a", "#1a0a3a", 16, 460);
  } else { // a framed certificate: WORLD'S OKAYEST GAMER
    g.fillStyle = "#fbf3dc"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#c8a040"; g.lineWidth = 14; g.strokeRect(24, 24, W - 48, H - 48); g.lineWidth = 3; g.strokeRect(46, 46, W - 92, H - 92);
    txt(g, "CERTIFICATE", 256, 120, 46, "#7a4a1a"); txt(g, "awarded to", 256, 190, 30, "#7a5a3a", "normal");
    otx(g, "BEAN", 256, 270, 80, "#2a4ad0", "#fbf3dc", 2);
    txt(g, "WORLD'S", 256, 360, 44, "#7a2a1a"); txt(g, "OKAYEST GAMER", 256, 414, 44, "#7a2a1a");
    g.fillStyle = "#d8443a"; g.beginPath(); g.arc(380, 520, 44, 0, 7); g.fill(); star(g, 380, 520, 30, 14); g.fillStyle = "#ffd23a"; g.fill();
    wob(g, [[90, 530], [150, 500], [200, 540], [260, 510]], 4, "#2a2a6a");
  }
  noise(g, 0, 0, W, H, r, 3000, 0.03);
});
/** book spines (1 m wide shelf strip x 0.26 m): a run of chunky coloured spines with titles */
export const spinesTex = () => ctex("asSSpines", 1024, 266, (g, r) => {
  g.clearRect(0, 0, 1024, 266);
  let x = 0;
  const T = ["FEET!", "NERVES", "SOCKS", "COMICS", "MAPS", "BUGS", "JOKES", "SPACE", "DINOS", "CATS"];
  let i = 0;
  while (x < 1024) {
    const w = 40 + r() * 34, h = 180 + r() * 80, c = hsl(Math.floor(r() * 360), 50 + r() * 20, 40 + r() * 20);
    g.fillStyle = c; g.fillRect(x, 266 - h, w - 3, h); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x + 1.5, 266 - h + 1.5, w - 6, h - 3);
    g.fillStyle = "rgba(255,240,200,0.8)"; g.fillRect(x + 4, 266 - h + 14, w - 11, 6); g.fillRect(x + 4, 266 - 26, w - 11, 6);
    g.save(); g.translate(x + w / 2, 266 - h / 2); g.rotate(-Math.PI / 2); txt(g, T[i++ % T.length], 0, 0, Math.min(26, w * 0.5), "#fff6e0"); g.restore();
    x += w;
  }
});
/** board-game box lids (top faces): stacked on the shelf */
export const gameBoxTex = (kind: "toe" | "bean" | "sock") => ctex("asSGame" + kind, 512, 352, (g, r) => {
  const C = kind === "toe" ? ["#e84a3a", "#ffd23a", "TOE TWISTER"] : kind === "bean" ? ["#2f8a8a", "#fbf1d8", "BEAN-GO!"] : ["#6a3ab0", "#ffd23a", "SOCK QUEST II"];
  g.fillStyle = C[0]; g.fillRect(0, 0, 512, 352);
  for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(255,255,255,0.14)"; g.beginPath(); g.arc(r() * 512, r() * 352, 30 + r() * 60, 0, 7); g.fill(); }
  otx(g, C[2], 256, 176, 70, C[1], "#1a1020", 12, 470);
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 502, 342);
});
/** the comic on the side table: CAPTAIN SOCK #12 */
export const comicTex = () => ctex("asSComic", 384, 512, (g) => {
  g.fillStyle = "#ffd23a"; g.fillRect(0, 0, 384, 512);
  g.fillStyle = "#e84a3a"; g.fillRect(0, 0, 384, 100); otx(g, "CAPTAIN SOCK", 192, 52, 50, "#ffffff", "#1a1020", 9, 360);
  g.fillStyle = "#3a6ad0"; g.beginPath(); for (let k = 0; k < 16; k++) { const a = (k / 16) * 6.28, R = k % 2 ? 90 : 160; g.lineTo(192 + Math.cos(a) * R, 300 + Math.sin(a) * R); } g.closePath(); g.fill();
  otx(g, "POW!", 192, 300, 84, "#ffffff", "#1a1020", 12);
  txt(g, "#12", 340, 470, 40, "#1a1020");
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 376, 504);
});
/** monstera leaf (alpha cut-out): a heart-shaped leaf with deep splits + holes, a midrib, veins */
export const monsteraTex = () => ctex("asSMonstera", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  g.save();
  g.beginPath(); g.moveTo(256, 500);
  g.bezierCurveTo(40, 470, 0, 200, 140, 70); g.bezierCurveTo(200, 20, 240, 40, 256, 70);
  g.bezierCurveTo(272, 40, 312, 20, 372, 70); g.bezierCurveTo(512, 200, 472, 470, 256, 500); g.closePath();
  g.fillStyle = "#3f8f3a"; g.fill(); g.strokeStyle = "#163a1a"; g.lineWidth = 8; g.stroke();
  g.clip();
  const gr = g.createLinearGradient(0, 0, 512, 0); gr.addColorStop(0, "rgba(10,40,10,0.3)"); gr.addColorStop(0.5, "rgba(140,220,100,0.25)"); gr.addColorStop(1, "rgba(10,40,10,0.3)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.restore();
  g.strokeStyle = "#a8d870"; g.lineWidth = 7; g.beginPath(); g.moveTo(256, 500); g.quadraticCurveTo(250, 280, 256, 72); g.stroke();
  // the splits: wedges cut in from the edge (clear) + a few holes
  g.globalCompositeOperation = "destination-out";
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
    const y = 140 + k * 85, ex = 256 + s * 250, a = 256 + s * 70;
    g.beginPath(); g.moveTo(ex, y - 20 + k * 4); g.lineTo(a, y + 18); g.lineTo(ex, y + 6 + k * 6); g.closePath(); g.fill();
  }
  for (const [x, y] of [[200, 200], [312, 210], [190, 320], [322, 330]]) { ell(g, x, y, 12, 20, 0.3); g.fill(); }
  g.globalCompositeOperation = "source-over";
  g.strokeStyle = "rgba(170,220,120,0.55)"; g.lineWidth = 3;
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { const y = 120 + k * 80; g.beginPath(); g.moveTo(256, y + 20); g.quadraticCurveTo(256 + s * 90, y - 10, 256 + s * 170, y - 30); g.stroke(); }
});
/** the TV stand's media shelf front (game cartridges + a little controller dock) */
export const cartsTex = () => ctex("asSCarts", 1024, 192, (g, r) => {
  g.fillStyle = "#2a1a14"; g.fillRect(0, 0, 1024, 192);
  let x = 20;
  while (x < 620) { const w = 30 + r() * 10; g.fillStyle = hsl(Math.floor(r() * 360), 60, 50); g.fillRect(x, 40, w - 4, 140); g.fillStyle = "rgba(255,255,255,0.75)"; g.fillRect(x + 4, 56, w - 12, 30); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, 40, w - 4, 140); x += w; }
});

// ======================================================================== THE IT HELP DESK
/** navy acoustic wall panels (1.2 m tile = 4 x 3 quilted panels) with little rivets */
export const navyTex = () => ctex("asSNavy", 1024, 1024, (g, r) => {
  g.fillStyle = "#141c36"; g.fillRect(0, 0, 1024, 1024);
  const pw = 256, ph = 1024 / 3;
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) {
    const x = i * pw, y = j * ph, l = 22 + r() * 5;
    const gr = g.createLinearGradient(x, y, x + pw, y + ph); gr.addColorStop(0, hsl(226, 42, l + 6)); gr.addColorStop(1, hsl(228, 46, l - 4));
    g.fillStyle = gr; rrect(g, x + 6, y + 6, pw - 12, ph - 12, 18); g.fill();
    g.strokeStyle = "rgba(120,150,230,0.18)"; g.lineWidth = 3; rrect(g, x + 10, y + 10, pw - 20, ph - 20, 14); g.stroke();
    for (let k = 0; k < 9; k++) { const px = x + 40 + (k % 3) * 88, py = y + 50 + Math.floor(k / 3) * 110; g.fillStyle = "rgba(0,0,10,0.35)"; g.beginPath(); g.arc(px, py, 5, 0, 7); g.fill(); g.fillStyle = "rgba(160,180,255,0.18)"; g.beginPath(); g.arc(px - 1.5, py - 1.5, 2.5, 0, 7); g.fill(); }
  }
  noise(g, 0, 0, 1024, 1024, r, 12000, 0.035);
});
/** the raised-floor tiles (0.6 m tile): grey-blue with perforated vent tiles + a scuffed edge */
export const itFloorTex = () => ctex("asSItFloor", 1024, 1024, (g, r) => {
  g.fillStyle = "#0e1424"; g.fillRect(0, 0, 1024, 1024);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    const x = i * 512, y = j * 512, vent = i === j;
    g.fillStyle = vent ? "#3a4462" : "#46506e"; g.fillRect(x + 6, y + 6, 500, 500);
    if (vent) for (let a = 0; a < 14; a++) for (let b = 0; b < 14; b++) { g.fillStyle = "#1a2036"; g.beginPath(); g.arc(x + 46 + a * 32, y + 46 + b * 32, 8, 0, 7); g.fill(); }
    g.fillStyle = "rgba(200,215,255,0.16)"; g.fillRect(x + 6, y + 6, 500, 6); g.fillRect(x + 6, y + 6, 6, 500);
    for (let k = 0; k < 8; k++) blot(g, x + r() * 512, y + r() * 512, 40 + r() * 90, "10,14,30", 0.18, 1024, 1024);
  }
  noise(g, 0, 0, 1024, 1024, r, 14000, 0.04);
});
/** a server rack's front (0.54 x 2.0 m): rack units, vents, handles, labels; the LEDs are a separate emissive layer */
export const rackTex = (seed: number) => ctex("asSRack" + seed, 512, 1896, (g) => {
  const r = rng(seed * 7 + 3), W = 512, H = 1896;
  g.fillStyle = "#14161e"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#2a2e3a"; g.fillRect(0, 0, 36, H); g.fillRect(W - 36, 0, 36, H);
  for (let y = 10; y < H; y += 12) for (const x of [14, W - 22]) { g.fillStyle = "#0a0a10"; g.fillRect(x, y, 8, 6); }
  let y = 60;
  while (y < H - 120) {
    const u = [1, 1, 2, 2, 3, 4][Math.floor(r() * 6)], h = u * 44;
    g.fillStyle = hsl(222, 12, 18 + r() * 10); g.fillRect(40, y, W - 80, h - 4);
    g.fillStyle = "rgba(255,255,255,0.08)"; g.fillRect(40, y, W - 80, 4);
    for (let vx = 120; vx < W - 140; vx += 10) { g.fillStyle = "rgba(0,0,0,0.5)"; g.fillRect(vx, y + 10, 5, h - 24); }
    g.fillStyle = "#8a90a0"; g.fillRect(48, y + h / 2 - 10, 12, 20); g.fillRect(W - 60, y + h / 2 - 10, 12, 20);
    if (r() < 0.5) { g.fillStyle = "#e8e0c8"; g.fillRect(W - 150, y + 8, 70, 18); txt(g, ["DNS", "FEET", "TOES", "HEEL", "WIFI", "SOCK"][Math.floor(r() * 6)], W - 115, y + 18, 13, "#1a1a2a"); }
    y += h;
  }
  g.fillStyle = "#e8b23a"; g.fillRect(60, H - 90, W - 120, 50); txt(g, "DO NOT UNPLUG", W / 2, H - 65, 30, "#1a1020");
});
/** the rack LED layer (transparent, additive): little round dots on the rack units; phase 0 / 1 = two blink drawings */
export const ledTex = (seed: number, phase: number) => ctex("asSLed" + seed + "_" + phase, 512, 1896, (g) => {
  const r = rng(seed * 7 + 3), q = rng(seed * 13 + 5 + phase * 101), W = 512, H = 1896;
  g.fillStyle = "#000000"; g.fillRect(0, 0, W, H);
  let y = 60;
  while (y < H - 120) {
    const u = [1, 1, 2, 2, 3, 4][Math.floor(r() * 6)], h = u * 44;
    r(); r(); // keep in step with rackTex's label draws (approximately)
    for (let k = 0; k < 4; k++) {
      const on = q() < 0.62, c = k === 0 ? [90, 255, 140] : k === 3 ? [255, 180, 60] : q() < 0.5 ? [80, 200, 255] : [90, 255, 140];
      const x = 76 + k * 18, yy = y + 12;
      const gr = g.createRadialGradient(x, yy, 0, x, yy, 12); gr.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${on ? 1 : 0.12})`); gr.addColorStop(0.45, `rgba(${c[0]},${c[1]},${c[2]},${on ? 0.5 : 0.04})`); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(x - 12, yy - 12, 24, 24);
    }
    y += h;
  }
});
/** the nerve cable's skin (wraps round: u = round, v = along; 0.5 m tile): glossy yellow-orange insulation, a copper
 *  band, a lighter flowing stripe */
export const cableTex = () => ctex("asSCable", 256, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, "#e88a1a"); gr.addColorStop(0.5, "#ffd24a"); gr.addColorStop(1, "#e88a1a");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
  g.fillStyle = "rgba(255,250,200,0.75)"; g.fillRect(100, 0, 40, 512);
  for (let y = 0; y < 512; y += 64) { g.fillStyle = "rgba(255,255,230,0.35)"; g.fillRect(100, y, 40, 26); }
  g.fillStyle = "#b8602a"; g.fillRect(0, 230, 256, 52); g.fillStyle = "#e8a060"; g.fillRect(0, 236, 256, 10); g.fillStyle = "#7a3a1a"; g.fillRect(0, 274, 256, 6);
});
/** signs + posters: "days" (DAYS SINCE LAST REBOOT: 0), "tried" (HAVE YOU TRIED TURNING IT OFF AND ON AGAIN? poster),
 *  "manual" (manual spine), "sticky" (sticky notes), "coaster" (I ♥ NERVES), "fridge" (IT ONLY sticker), "kbd" (keyboard) */
export const itSignTex = (kind: "days" | "tried" | "manual" | "sticky" | "coaster" | "fridge" | "kbd" | "help" | "probe") => {
  const S: Record<string, [number, number]> = { help: [1024, 256], probe: [512, 256], days: [1024, 256], tried: [512, 704], manual: [128, 512], sticky: [256, 256], coaster: [256, 256], fridge: [512, 256], kbd: [1024, 320] };
  const [W, H] = S[kind];
  return ctex("asSIt" + kind, W, H, (g, r) => {
    if (kind === "help") {
      g.fillStyle = "#1a2a5a"; g.fillRect(0, 0, W, H); g.strokeStyle = "#5ae0ff"; g.lineWidth = 14; rrect(g, 10, 10, W - 20, H - 20, 30); g.stroke();
      otx(g, "HELP DESK", 560, 132, 130, "#ffffff", "#0a1030", 10, 760);
      power(g, 130, 128, 58, 18, "#ffd23a");
    } else if (kind === "probe") {
      g.fillStyle = "#e8e4d8"; g.fillRect(0, 0, W, H); g.fillStyle = "#1a1a24"; g.fillRect(0, 0, W, 70);
      txt(g, "DIAGNOSTIC", 256, 37, 44, "#ffd23a"); txt(g, "NERVE PROBE  v2", 256, 130, 36, "#1a1a24");
      g.fillStyle = "#2a2a34"; for (let i = 0; i < 5; i++) g.fillRect(70 + i * 80, 180, 50, 40);
    } else if (kind === "days") {
      g.fillStyle = "#1a1a24"; g.fillRect(0, 0, W, H); g.strokeStyle = "#c8a040"; g.lineWidth = 12; g.strokeRect(6, 6, W - 12, H - 12);
      txt(g, "DAYS SINCE", 300, 80, 62, "#fbf1d8"); txt(g, "LAST REBOOT:", 300, 170, 62, "#fbf1d8");
      g.fillStyle = "#fbf1d8"; rrect(g, 690, 36, 260, 184, 16); g.fill(); g.fillStyle = "#1a1a24"; g.fillRect(690, 124, 260, 6);
      otx(g, "0", 820, 132, 170, "#e8443a", "#1a1a24", 4);
    } else if (kind === "tried") {
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#2a1a6a"); gr.addColorStop(1, "#0a2a5a"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`; g.fillRect(r() * W, r() * H * 0.6, 3, 3); }
      g.fillStyle = "rgba(90,220,255,0.25)"; g.beginPath(); g.arc(256, 290, 150, 0, 7); g.fill();
      power(g, 256, 300, 100, 30, "#5ae0ff");
      otx(g, "HAVE YOU TRIED", 256, 500, 50, "#ffd23a", "#0a0a20", 8, 470);
      txt(g, "turning it off and on again?", 256, 570, 30, "#fbf1d8", "bold");
      g.strokeStyle = "#fbf1d8"; g.lineWidth = 3; g.strokeRect(20, 20, W - 40, H - 40);
      txt(g, "PATIENCE.", 256, 650, 26, "#8ab0ff", "bold");
    } else if (kind === "manual") {
      const c = ["#d8443a", "#3a6ad0", "#e8b23a"][Math.floor(r() * 3)];
      g.fillStyle = c; g.fillRect(0, 0, W, H); g.fillStyle = "rgba(255,255,255,0.8)"; g.fillRect(0, 30, W, 12); g.fillRect(0, H - 42, W, 12);
      g.save(); g.translate(W / 2, H / 2); g.rotate(-Math.PI / 2); txt(g, "OFF & ON", 0, 0, 52, "#ffffff"); g.restore();
    } else if (kind === "sticky") {
      g.fillStyle = "#ffe66a"; g.fillRect(0, 0, W, H); g.fillStyle = "rgba(0,0,0,0.08)"; g.fillRect(0, 0, W, 30);
      wob(g, [[40, 110], [90, 96], [140, 112], [200, 98]], 7, "#2a2a6a"); wob(g, [[40, 170], [110, 160], [180, 176]], 7, "#2a2a6a");
    } else if (kind === "coaster") {
      g.fillStyle = "#fbf1d8"; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = "#d8443a"; g.lineWidth = 10; g.stroke();
      txt(g, "I", 70, 128, 70, "#1a1a2a"); g.fillStyle = "#e8443a"; g.beginPath(); g.moveTo(128, 160); g.bezierCurveTo(80, 120, 96, 80, 128, 104); g.bezierCurveTo(160, 80, 176, 120, 128, 160); g.fill();
      txt(g, "NERVES", 128, 200, 34, "#1a1a2a");
    } else if (kind === "fridge") {
      g.fillStyle = "#fbf1d8"; g.fillRect(0, 0, W, H); g.strokeStyle = "#d8443a"; g.lineWidth = 14; g.strokeRect(7, 7, W - 14, H - 14);
      txt(g, "SNACKS", 256, 90, 70, "#d8443a"); txt(g, "IT DEPT ONLY", 256, 180, 46, "#1a1a2a");
    } else {
      g.fillStyle = "#2a2e3a"; g.fillRect(0, 0, W, H);
      for (let j = 0; j < 5; j++) for (let i = 0; i < 15; i++) {
        const w = j === 4 && i > 3 && i < 11 ? 0 : 58, x = 14 + i * 67, y = 16 + j * 60;
        if (!w) continue; g.fillStyle = "#d8dae2"; rrect(g, x, y, w, 50, 8); g.fill(); g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(x, y + 42, w, 8);
      }
      g.fillStyle = "#d8dae2"; rrect(g, 14 + 4 * 67, 16 + 4 * 60, 6 * 67 + 58, 50, 8); g.fill();
      g.fillStyle = "#e8443a"; rrect(g, 14 + 13 * 67, 16, 58, 50, 8); g.fill(); // a red ESC... er, the PANIC key
    }
    noise(g, 0, 0, W, H, r, Math.round(W * H * 0.01), 0.03);
  });
};

/** the "BRB: SNACK" sticky note on the TV (yellow, a hand-written note + a sandwich doodle) */
export const stickyTex = () => ctex("hrSticky", 256, 256, (g) => {
  g.fillStyle = "#fff27a"; g.fillRect(0, 0, 256, 256);
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "rgba(255,255,255,0.25)"); gr.addColorStop(1, "rgba(180,140,0,0.2)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(0,0,0,0.12)"; g.beginPath(); g.moveTo(256, 236); g.lineTo(236, 256); g.lineTo(256, 256); g.closePath(); g.fill();
  txt(g, "BRB", 128, 62, 80, "#c02a2a"); txt(g, "SNACK", 128, 134, 64, INK);
  g.fillStyle = "#e8b070"; g.fillRect(66, 178, 124, 14); g.fillStyle = "#6cc04a"; g.fillRect(62, 192, 132, 8); g.fillStyle = "#d9a05a"; g.fillRect(66, 200, 124, 16);
  g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(66, 178, 124, 38);
  g.strokeStyle = "rgba(60,40,10,0.5)"; g.lineWidth = 3; g.beginPath(); g.arc(128, 240, 0.1, 0, 1); g.stroke();
});
