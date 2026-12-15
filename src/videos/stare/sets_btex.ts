// OWNER: agent a (sets). Hand-painted canvas textures for the BODY CITY tower (shots 2 + 4): capillary wallpaper, pool
// tile, the cut-slab section face, grated catwalk, club velvet + carpet, painted municipal signs, elevator dials, the
// guest list. All cached by key ("hrB..."), <= 2048. v 0 = top of the canvas.
import { ctex } from "../bridge/paint";
import { G, rrect, noise } from "./sets_kit";

const TAU = Math.PI * 2;
export const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const SERIF = "'DejaVu Serif', 'Liberation Serif', serif";
const HAND = "'Comic Neue', 'Comic Sans MS', 'DejaVu Sans', sans-serif";
const INK = "#2a1626";
const fit = (g: G, s: string, px: number, maxW: number, weight: string | number = 900, font = SANS) => {
  g.font = `${weight} ${Math.round(px)}px ${font}`;
  const w = g.measureText(s).width;
  if (w > maxW) px *= maxW / w;
  g.font = `${weight} ${Math.round(px)}px ${font}`;
  return px;
};
export const txt = (g: G, s: string, x: number, y: number, px: number, col: string, o: { maxW?: number; stroke?: string; lw?: number; weight?: string | number; font?: string; align?: CanvasTextAlign } = {}) => {
  fit(g, s, px, o.maxW ?? 1e9, o.weight ?? 900, o.font ?? SANS);
  g.textAlign = o.align ?? "center"; g.textBaseline = "middle";
  if (o.stroke) { g.lineJoin = "round"; g.lineWidth = o.lw ?? px * 0.14; g.strokeStyle = o.stroke; g.strokeText(s, x, y); }
  g.fillStyle = col; g.fillText(s, x, y);
};
const rgba = (c: string, a: number) => { const h = c.replace("#", ""), n = parseInt(h, 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };

/** the capillary WALLPAPER (1.6 m tile, 1024): a soft blush-pink plaster with painted branching capillaries + tiny
 *  red-cell dots, a faint vertical stripe. Tinted per level with the vertex colour. */
export const capWallTex = () => ctex("hrBCap", 1024, 1024, (g, r) => {
  g.fillStyle = "#f4c4bc"; g.fillRect(0, 0, 1024, 1024);
  for (let x = 0; x < 1024; x += 128) { g.fillStyle = "rgba(255,226,214,0.45)"; g.fillRect(x, 0, 64, 1024); }
  noise(g, 0, 0, 1024, 1024, r, 3200, 0.05);
  const branch = (x: number, y: number, a: number, len: number, w: number, depth: number, col: string) => {
    if (depth > 4 || len < 14) return;
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round";
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2) / 2 + (r() - 0.5) * len * 0.5, (y + y2) / 2 + (r() - 0.5) * len * 0.5, x2, y2); g.stroke();
    const n = 2 + (r() < 0.4 ? 1 : 0);
    for (let i = 0; i < n; i++) branch(x2, y2, a + (i - (n - 1) / 2) * (0.6 + r() * 0.4), len * (0.62 + r() * 0.15), w * 0.7, depth + 1, col);
  };
  const T = [[180, 190, 0.5], [660, 130, 1.3], [880, 520, 2.4], [330, 600, 0.2], [600, 880, -1.2], [90, 880, -0.4]] as [number, number, number][];
  T.forEach(([x, y, a], i) => branch(x, y, a, 120 + r() * 40, 10, 0, i % 2 ? "rgba(166,74,110,0.5)" : "rgba(204,70,84,0.5)"));
  for (let i = 0; i < 70; i++) {
    const x = r() * 1024, y = r() * 1024, s = 5 + r() * 7;
    g.fillStyle = "rgba(208,66,84,0.4)"; g.beginPath(); g.ellipse(x, y, s, s * 0.8, r() * 3, 0, TAU); g.fill();
    g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.arc(x - s * 0.3, y - s * 0.3, s * 0.25, 0, TAU); g.fill();
  }
  // a faint picture-rail diamond lattice
  g.strokeStyle = "rgba(150,70,100,0.10)"; g.lineWidth = 3;
  for (let i = -1024; i < 2048; i += 128) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 1024, 1024); g.stroke(); }
});

/** pool TILE (1 m tile, 6 x 6 glazed aqua tiles with varied glaze + grout + a few chips) */
export const poolTileTex = () => ctex("hrBTile", 768, 768, (g, r) => {
  g.fillStyle = "#e8f6f2"; g.fillRect(0, 0, 768, 768);
  const n = 6, s = 768 / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const hue = 176 + r() * 14, l = 58 + r() * 12;
    g.fillStyle = `hsl(${hue},62%,${l}%)`; rrect(g, i * s + 5, j * s + 5, s - 10, s - 10, 10); g.fill();
    const gr = g.createLinearGradient(i * s, j * s, i * s + s, j * s + s); gr.addColorStop(0, "rgba(255,255,255,0.35)"); gr.addColorStop(0.5, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(0,60,80,0.18)");
    g.fillStyle = gr; rrect(g, i * s + 5, j * s + 5, s - 10, s - 10, 10); g.fill();
    g.strokeStyle = "rgba(20,70,90,0.6)"; g.lineWidth = 3; rrect(g, i * s + 5, j * s + 5, s - 10, s - 10, 10); g.stroke();
    if (r() < 0.12) { g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.arc(i * s + s * (0.2 + r() * 0.6), j * s + s * (0.2 + r() * 0.6), 3 + r() * 5, 0, TAU); g.fill(); }
  }
});

/** the CUT FACE of a slab (the dollhouse section): cream skin, a yellow fat band, red muscle with fibre lines, a darker
 *  inner core. uv v 0..1 across the slab height (top of the canvas = top of the slab); u in metres (repeats every 1.3 m) */
export const cutTex = () => ctex("hrBCut", 512, 256, (g, r) => {
  const H = 256;
  g.fillStyle = "#e0584e"; g.fillRect(0, 0, 512, H);
  for (let i = 0; i < 46; i++) { g.strokeStyle = `rgba(${150 + r() * 40},${30 + r() * 25},${40 + r() * 20},0.5)`; g.lineWidth = 2 + r() * 3; g.beginPath(); const y = 60 + r() * 150; g.moveTo(0, y); g.bezierCurveTo(150, y + (r() - 0.5) * 24, 330, y + (r() - 0.5) * 24, 512, y + (r() - 0.5) * 10); g.stroke(); }
  g.fillStyle = "#f6d279"; g.fillRect(0, 22, 512, 34);
  for (let x = 0; x < 512; x += 24) { g.fillStyle = "rgba(255,240,170,0.55)"; g.beginPath(); g.ellipse(x + 12, 39, 8, 11, 0, 0, TAU); g.fill(); }
  g.fillStyle = "#fbe6cf"; g.fillRect(0, 0, 512, 22);
  g.fillStyle = "rgba(120,30,40,0.55)"; g.fillRect(0, H - 34, 512, 34);
  g.fillStyle = INK; g.fillRect(0, 56, 512, 3); g.fillRect(0, 21, 512, 3);
  for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(255,200,190,0.5)"; g.beginPath(); g.arc(30 + i * 110 + r() * 40, 150 + r() * 40, 4 + r() * 3, 0, TAU); g.fill(); }
});

/** GRATED catwalk (1 m tile): a dark plum steel plate with rows of punched slots + brass rivets, bright edge bevel */
export const grateTex = () => ctex("hrBGrate", 512, 512, (g, r) => {
  g.fillStyle = "#5a3a56"; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + (j % 2 ? 64 : 0), y = j * 64;
    g.fillStyle = "#1c1020"; rrect(g, x + 14, y + 20, 100, 26, 13); g.fill();
    g.fillStyle = "rgba(255,196,168,0.28)"; rrect(g, x + 14, y + 44, 100, 3, 1.5); g.fill();
  }
  g.fillStyle = "rgba(255,196,168,0.2)"; for (let j = 0; j < 8; j++) g.fillRect(0, j * 64 + 3, 512, 3);
  for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(255,220,190,${0.04 + r() * 0.06})`; g.fillRect(r() * 512, r() * 512, 20 + r() * 40, 2); }
});

/** the boiler-room steel plate (rivets, brass seams) for the heart level's lower wall */
export const plateTex = () => ctex("hrBPlate", 512, 512, (g, r) => {
  g.fillStyle = "#8a4a52"; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    const x = i * 256, y = j * 256;
    const gr = g.createLinearGradient(x, y, x + 256, y + 256); gr.addColorStop(0, "#b4666c"); gr.addColorStop(1, "#7a3a44"); g.fillStyle = gr; g.fillRect(x + 6, y + 6, 244, 244);
    g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(x + 6, y + 6, 244, 244);
    for (const [px, py] of [[22, 22], [234, 22], [22, 234], [234, 234], [128, 22], [128, 234], [22, 128], [234, 128]]) {
      g.fillStyle = "#e8c070"; g.beginPath(); g.arc(x + px, y + py, 7, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke();
      g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.arc(x + px - 2, y + py - 2, 2, 0, TAU); g.fill();
    }
    if (r() < 0.6) { g.fillStyle = "rgba(30,10,20,0.16)"; g.beginPath(); g.ellipse(x + 60 + r() * 130, y + 60 + r() * 130, 30, 12, r() * 3, 0, TAU); g.fill(); }
  }
});

/** the club's burgundy VELVET damask (1 m tile): deep wine with a gold fleur lattice */
export const velvetTex = () => ctex("hrBVelvet", 512, 512, (g, r) => {
  g.fillStyle = "#4a1030"; g.fillRect(0, 0, 512, 512);
  noise(g, 0, 0, 512, 512, r, 2600, 0.08);
  for (let j = -1; j < 5; j++) for (let i = -1; i < 4; i++) {
    const x = i * 170 + (j % 2 ? 85 : 0) + 85, y = j * 128 + 64;
    g.fillStyle = "rgba(255,196,96,0.34)";
    g.beginPath(); g.moveTo(x, y - 46); g.bezierCurveTo(x + 40, y - 20, x + 34, y + 20, x, y + 46); g.bezierCurveTo(x - 34, y + 20, x - 40, y - 20, x, y - 46); g.fill();
    g.fillStyle = "rgba(255,120,150,0.22)"; g.beginPath(); g.arc(x, y, 12, 0, TAU); g.fill();
    g.strokeStyle = "rgba(255,196,96,0.18)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 60, y + 64); g.quadraticCurveTo(x, y + 30, x + 60, y + 64); g.stroke();
  }
  for (let x = 0; x < 512; x += 128) { const gr = g.createLinearGradient(x, 0, x + 128, 0); gr.addColorStop(0, "rgba(0,0,0,0.25)"); gr.addColorStop(0.5, "rgba(255,255,255,0.05)"); gr.addColorStop(1, "rgba(0,0,0,0.25)"); g.fillStyle = gr; g.fillRect(x, 0, 128, 512); }
});

/** the RED CARPET runner (1 x 2.4 m): crimson with a gold border + lozenges */
export const carpetTex = () => ctex("hrBCarpet", 256, 640, (g, r) => {
  g.fillStyle = "#b0182e"; g.fillRect(0, 0, 256, 640);
  noise(g, 0, 0, 256, 640, r, 1800, 0.08);
  g.strokeStyle = "#f6c64a"; g.lineWidth = 12; g.strokeRect(14, 14, 228, 612); g.lineWidth = 4; g.strokeRect(34, 34, 188, 572);
  for (let y = 80; y < 620; y += 92) { g.fillStyle = "rgba(246,198,74,0.85)"; g.beginPath(); g.moveTo(128, y - 28); g.lineTo(160, y); g.lineTo(128, y + 28); g.lineTo(96, y); g.closePath(); g.fill(); g.strokeStyle = "#6a0a1a"; g.lineWidth = 3; g.stroke(); }
});

/** generic painted SIGN (cached by key). kind: "board" cream, "banner" scalloped bright, "metal" brass plate, "neon" dark panel
 *  (neon letters on a black ground: use as an emissive map), "warn" yellow hazard */
export type SignOpt = { bg?: string; fg?: string; sub?: string; subCol?: string; kind?: "board" | "banner" | "metal" | "neon" | "warn"; icon?: "heart" | "droplet" | "wave" | "bolt" | "none"; fontPx?: number };
export const signTex = (key: string, title: string, o: SignOpt = {}, w = 1024, h = 256) => ctex("hrBSign" + key, w, h, (g) => {
  const kind = o.kind ?? "board", bg = o.bg ?? "#f6e8c8", fg = o.fg ?? "#3a1a34";
  g.clearRect(0, 0, w, h);
  if (kind === "neon") {
    g.fillStyle = "#08050c"; rrect(g, 0, 0, w, h, 26); g.fill();
    g.strokeStyle = o.fg ?? "#ff4fa0"; g.lineWidth = 8; rrect(g, 14, 14, w - 28, h - 28, 20); g.stroke();
    g.shadowColor = o.fg ?? "#ff4fa0"; g.shadowBlur = 28;
    txt(g, title, w / 2, h * (o.sub ? 0.42 : 0.5), o.fontPx ?? h * 0.5, "#fff0f8", { maxW: w * 0.86, weight: 900, font: HAND });
    g.shadowBlur = 0;
    if (o.sub) txt(g, o.sub, w / 2, h * 0.78, h * 0.18, o.subCol ?? "#ffd23a", { maxW: w * 0.8, weight: 800 });
    return;
  }
  if (kind === "banner") {
    g.fillStyle = bg; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h * 0.82);
    const n = 12; for (let i = n; i >= 0; i--) { g.quadraticCurveTo(((i + 0.5) / n) * w, h * 1.02, (i / n) * w, h * 0.82); }
    g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
    g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(0, 0, w, h * 0.08);
  } else if (kind === "metal") {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#f0d27a"); gr.addColorStop(0.5, "#c89a3a"); gr.addColorStop(1, "#e8c46a"); g.fillStyle = gr; rrect(g, 4, 4, w - 8, h - 8, 22); g.fill();
    g.strokeStyle = INK; g.lineWidth = 10; rrect(g, 5, 5, w - 10, h - 10, 22); g.stroke();
    for (const [x, y] of [[26, 26], [w - 26, 26], [26, h - 26], [w - 26, h - 26]]) { g.fillStyle = "#8a6a28"; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); }
  } else if (kind === "warn") {
    g.fillStyle = "#ffd23a"; rrect(g, 4, 4, w - 8, h - 8, 24); g.fill();
    g.save(); rrect(g, 4, 4, w - 8, h - 8, 24); g.clip(); g.fillStyle = INK; for (let x = -h; x < w + h; x += 64) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 28, h); g.lineTo(x + 28 + 40, h - 40); g.lineTo(x + 40, h - 40); g.closePath(); g.fill(); g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 28, 0); g.lineTo(x + 68, 40); g.lineTo(x + 40, 40); g.closePath(); g.fill(); } g.restore();
    g.strokeStyle = INK; g.lineWidth = 10; rrect(g, 5, 5, w - 10, h - 10, 24); g.stroke();
    g.fillStyle = "#ffd23a"; g.fillRect(24, 44, w - 48, h - 88);
  } else {
    g.fillStyle = bg; rrect(g, 4, 4, w - 8, h - 8, 26); g.fill();
    g.strokeStyle = INK; g.lineWidth = 10; rrect(g, 5, 5, w - 10, h - 10, 26); g.stroke();
    g.strokeStyle = rgba(fg, 0.5); g.lineWidth = 4; rrect(g, 22, 22, w - 44, h - 44, 16); g.stroke();
  }
  const ic = o.icon ?? "none", ix = ic === "none" ? 0 : h * 0.62;
  const bodyX = w / 2 + ix / 2, bw = w * 0.86 - ix;
  const ty = o.sub ? h * (kind === "banner" ? 0.36 : 0.4) : h * (kind === "banner" ? 0.42 : 0.5);
  txt(g, title, bodyX, ty, o.fontPx ?? h * (o.sub ? 0.36 : 0.46), fg, { maxW: bw, weight: 900, font: kind === "metal" ? SERIF : SANS });
  if (o.sub) txt(g, o.sub, bodyX, h * (kind === "banner" ? 0.66 : 0.74), h * 0.17, o.subCol ?? fg, { maxW: bw, weight: 700 });
  if (ic !== "none") {
    g.save(); g.translate(h * 0.5 + 12, h * 0.5); g.lineWidth = 9; g.strokeStyle = INK;
    if (ic === "heart") { g.fillStyle = "#e0303e"; g.beginPath(); g.moveTo(0, 36); g.bezierCurveTo(-60, -4, -34, -52, 0, -22); g.bezierCurveTo(34, -52, 60, -4, 0, 36); g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.arc(-22, -20, 8, 0, TAU); g.fill(); }
    else if (ic === "droplet") { g.fillStyle = "#e0303e"; g.beginPath(); g.moveTo(0, -48); g.bezierCurveTo(50, 8, 40, 46, 0, 46); g.bezierCurveTo(-40, 46, -50, 8, 0, -48); g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255,0.55)"; g.beginPath(); g.arc(-14, 12, 9, 0, TAU); g.fill(); }
    else if (ic === "wave") { g.strokeStyle = "#2a8ad0"; g.lineWidth = 14; for (let k = 0; k < 3; k++) { g.beginPath(); for (let x = -50; x <= 50; x += 6) g.lineTo(x, -28 + k * 28 + Math.sin(x * 0.11 + k) * 9); g.stroke(); } }
    else if (ic === "bolt") { g.fillStyle = "#ffd23a"; g.beginPath(); g.moveTo(8, -52); g.lineTo(-30, 8); g.lineTo(-2, 8); g.lineTo(-12, 52); g.lineTo(32, -12); g.lineTo(4, -12); g.closePath(); g.fill(); g.stroke(); }
    g.restore();
  }
});

/** the NO RUNNING sign (square: a running red-cell stick figure with a red slash) */
export const noRunTex = () => ctex("hrBNoRun", 512, 640, (g) => {
  g.fillStyle = "#f6e8c8"; rrect(g, 4, 4, 504, 632, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; rrect(g, 5, 5, 502, 630, 30); g.stroke();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(256, 200, 150, 0, TAU); g.fill();
  // a round red cell running
  g.fillStyle = "#e0303e"; g.beginPath(); g.arc(256, 150, 52, 0, TAU); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(238, 146, 7, 0, TAU); g.arc(278, 146, 7, 0, TAU); g.fill();
  g.lineCap = "round"; g.lineWidth = 12; g.beginPath(); g.moveTo(256, 202); g.lineTo(256, 262); g.moveTo(256, 222); g.lineTo(206, 246); g.moveTo(256, 222); g.lineTo(306, 200); g.moveTo(256, 262); g.lineTo(214, 308); g.moveTo(256, 262); g.lineTo(306, 290); g.stroke();
  g.strokeStyle = "#d42a2a"; g.lineWidth = 24; g.beginPath(); g.arc(256, 200, 150, 0, TAU); g.moveTo(150, 94); g.lineTo(362, 306); g.stroke();
  txt(g, "NO RUNNING", 256, 420, 74, "#d42a2a", { maxW: 440 });
  txt(g, "(YOU ARE LITERALLY BLOOD)", 256, 500, 34, INK, { maxW: 440, weight: 800 });
  txt(g, "walk. at a normal 0.3 m/s.", 256, 566, 28, "#6a4a5a", { maxW: 440, weight: 700, font: HAND });
});

/** the DAYS WITHOUT A SKIPPED BEAT board (black with white flip digits) */
export const daysTex = () => ctex("hrBDays", 1024, 512, (g) => {
  g.fillStyle = "#17121e"; rrect(g, 0, 0, 1024, 512, 30); g.fill();
  g.strokeStyle = "#c89a3a"; g.lineWidth = 14; rrect(g, 8, 8, 1008, 496, 28); g.stroke();
  txt(g, "DAYS WITHOUT A", 512, 76, 78, "#f6e8c8", { maxW: 900 });
  txt(g, "SKIPPED BEAT", 512, 160, 78, "#f6e8c8", { maxW: 900 });
  const dg = ["3", ",", "2", "8", "4"];
  let x = 150;
  for (const d of dg) {
    if (d === ",") { txt(g, ",", x + 12, 410, 120, "#f6e8c8"); x += 54; continue; }
    g.fillStyle = "#2a2432"; rrect(g, x, 250, 134, 200, 14); g.fill(); g.strokeStyle = "#0a0810"; g.lineWidth = 5; rrect(g, x, 250, 134, 200, 14); g.stroke();
    g.fillStyle = "rgba(0,0,0,0.65)"; g.fillRect(x, 348, 134, 6);
    txt(g, d, x + 67, 352, 190, "#fff4d6", { weight: 900 });
    x += 160;
  }
  g.fillStyle = "#ff5a5a"; g.beginPath(); g.arc(950, 100, 14, 0, TAU); g.fill();
});

/** the clocking-in MACHINE face: a punch-clock dial + a slot + "CLOCK IN: HEART SHIFT" */
export const clockinTex = () => ctex("hrBClockin", 512, 640, (g) => {
  g.fillStyle = "#6a4a58"; rrect(g, 0, 0, 512, 640, 36); g.fill(); g.strokeStyle = INK; g.lineWidth = 12; rrect(g, 6, 6, 500, 628, 36); g.stroke();
  g.fillStyle = "#fbf6e8"; g.beginPath(); g.arc(256, 176, 120, 0, TAU); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.lineWidth = i % 3 ? 4 : 9; g.beginPath(); g.moveTo(256 + 90 * Math.sin(a), 176 - 90 * Math.cos(a)); g.lineTo(256 + 106 * Math.sin(a), 176 - 106 * Math.cos(a)); g.stroke(); }
  g.lineWidth = 11; g.lineCap = "round"; g.beginPath(); g.moveTo(256, 176); g.lineTo(256 + 54 * Math.sin(2.4), 176 - 54 * Math.cos(2.4)); g.stroke(); g.lineWidth = 7; g.beginPath(); g.moveTo(256, 176); g.lineTo(256 + 86 * Math.sin(0.3), 176 - 86 * Math.cos(0.3)); g.stroke();
  g.fillStyle = "#e0303e"; g.beginPath(); g.arc(256, 176, 10, 0, TAU); g.fill();
  g.fillStyle = "#17121e"; rrect(g, 76, 340, 360, 56, 12); g.fill(); g.fillStyle = "#d8d0b8"; g.fillRect(100, 330, 312, 18);
  txt(g, "CLOCK IN", 256, 450, 72, "#f6e8c8", { maxW: 400 }); txt(g, "HEART SHIFT: 24/7", 256, 520, 38, "#ffd23a", { maxW: 400, weight: 800 });
  g.fillStyle = "#f6e8c8"; rrect(g, 150, 560, 212, 56, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); txt(g, "B. EAN  ♥", 256, 589, 30, INK, { maxW: 190 });
});

/** a small brass elevator DIAL (4 floors: LEGS / HEART / NECK / BRAIN, the needle at `at` 0..3) */
export const elevDialTex = (at: number) => ctex("hrBDial" + at, 512, 512, (g) => {
  g.fillStyle = "#b88a3a"; g.beginPath(); g.arc(256, 256, 250, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
  g.fillStyle = "#fbf0d4"; g.beginPath(); g.arc(256, 256, 214, 0, TAU); g.fill(); g.lineWidth = 6; g.stroke();
  const L = ["LEGS", "HEART", "NECK", "BRAIN"];
  for (let i = 0; i < 4; i++) {
    const a = -2.35 + (i / 3) * 4.7, c = Math.cos(a - Math.PI / 2), s = Math.sin(a - Math.PI / 2);
    g.lineWidth = 8; g.strokeStyle = i === at ? "#d42a2a" : INK; g.beginPath(); g.moveTo(256 + c * 160, 256 + s * 160); g.lineTo(256 + c * 200, 256 + s * 200); g.stroke();
    g.save(); g.translate(256 + c * 120, 256 + s * 120); g.rotate(a); txt(g, L[i], 0, 0, 34, i === at ? "#d42a2a" : INK, { weight: 900 }); g.restore();
  }
  const na = -2.35 + (at / 3) * 4.7 - Math.PI / 2;
  g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + Math.cos(na) * 92, 256 + Math.sin(na) * 92); g.stroke();
  g.fillStyle = "#d42a2a"; g.beginPath(); g.arc(256, 256, 16, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  txt(g, "FLOOR", 256, 360, 32, "#6a4a3a", { weight: 800 });
});

/** the guest list on the lectern (a clipboard page, readable-ish) */
export const guestTex = () => ctex("hrBGuest", 384, 512, (g) => {
  g.fillStyle = "#fbf6e8"; g.fillRect(0, 0, 384, 512); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 376, 504);
  txt(g, "GUEST LIST", 192, 48, 44, INK, { maxW: 320 });
  const n = ["OXYGEN  ✓", "GLUCOSE  ✓", "PLATELETS +1", "VITAMIN C  ✓", "ADRENALINE (VIP)", "CAFFEINE ??", "NOT: CHOLESTEROL"];
  n.forEach((s, i) => { txt(g, s, 40, 108 + i * 52, 30, i === 6 ? "#c02a2a" : "#3a2a4a", { align: "left", weight: 700, maxW: 310, font: HAND }); g.strokeStyle = "rgba(60,40,80,0.3)"; g.lineWidth = 2; g.beginPath(); g.moveTo(30, 126 + i * 52); g.lineTo(354, 126 + i * 52); g.stroke(); });
});

/** a floor sticker: round cloud-less "THE NECK" doormat on the carpet (unused spare) + bunting flag colours */
export const buntingTex = () => ctex("hrBBunt", 128, 128, (g) => {
  g.fillStyle = "#fff"; g.beginPath(); g.moveTo(4, 4); g.lineTo(124, 4); g.lineTo(64, 124); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
});

export const ink = INK;
export type { G };

/** hazard stripes (yellow / black diagonals) for the catwalk lips */
export const hazardTex = () => ctex("hrBHaz", 256, 64, (g) => {
  g.fillStyle = "#ffd23a"; g.fillRect(0, 0, 256, 64);
  g.fillStyle = INK; for (let x = -64; x < 320; x += 64) { g.beginPath(); g.moveTo(x, 64); g.lineTo(x + 32, 64); g.lineTo(x + 64, 0); g.lineTo(x + 32, 0); g.closePath(); g.fill(); }
});

/** a round pressure-gauge face: a green OK arc, a red arc, ticks, the needle at `k` (0..1). variant 0 PSI, 1 BPM */
export const gaugeFaceTex = (variant: number) => ctex("hrBGauge" + variant, 512, 512, (g) => {
  g.fillStyle = "#d8b04a"; g.beginPath(); g.arc(256, 256, 252, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
  g.fillStyle = "#fbf3dc"; g.beginPath(); g.arc(256, 256, 214, 0, TAU); g.fill(); g.lineWidth = 6; g.stroke();
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  g.lineWidth = 28; g.strokeStyle = "#3cae5a"; g.beginPath(); g.arc(256, 256, 160, a0, a0 + (a1 - a0) * 0.55); g.stroke();
  g.strokeStyle = "#f0b83a"; g.beginPath(); g.arc(256, 256, 160, a0 + (a1 - a0) * 0.55, a0 + (a1 - a0) * 0.78); g.stroke();
  g.strokeStyle = "#d42a2a"; g.beginPath(); g.arc(256, 256, 160, a0 + (a1 - a0) * 0.78, a1); g.stroke();
  for (let i = 0; i <= 20; i++) { const a = a0 + ((a1 - a0) * i) / 20; g.strokeStyle = INK; g.lineWidth = i % 5 ? 4 : 8; g.beginPath(); g.moveTo(256 + Math.cos(a) * 184, 256 + Math.sin(a) * 184); g.lineTo(256 + Math.cos(a) * 204, 256 + Math.sin(a) * 204); g.stroke(); }
  txt(g, variant ? "BPM" : "PSI", 256, 340, 52, INK, { weight: 900 }); txt(g, variant ? "(HEART)" : "(BLOOD)", 256, 392, 30, "#6a4a3a", { weight: 700 });
  const na = a0 + (a1 - a0) * (variant ? 0.3 : 0.45);
  g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + Math.cos(na) * 150, 256 + Math.sin(na) * 150); g.stroke();
  g.fillStyle = "#d42a2a"; g.beginPath(); g.arc(256, 256, 18, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(190, 160, 70, 34, -0.6, 0, TAU); g.fill();
});

/** a striped TOWEL / flag (cols) */
export const stripeTex = (key: string, cols: string[]) => ctex("hrBStripe" + key, 128, 128, (g) => {
  const n = cols.length, w = 128 / n; cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(i * w, 0, w, 128); });
  g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, 120, 128, 8);
});
