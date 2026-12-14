// OWNER: agent a (sets). "Body Alarm" hand-painted canvas textures (all WORDLESS: no text, no logos; calm at phone size, ink-friendly):
//   THE BEDROOM   dusty-blue WALLPAPER (tiny cream stars + dots, half-drop), the honey floor boards (ghkit), a blank framed picture (a moon
//                 + stars), THE VIEW OUT of the window: the pre-dawn / sunrise SKY cards + the town ROOFTOPS (+ ONE far streetlamp) + the
//                 painted low SUN.
//   THE BRAIN     teal-navy QUILTED panels with brass buttons (cute, never anatomical), the eye-window views (the same town, softer).
import { ctex } from "../bridge/paint";
import { G, noise, blot } from "./sets_kit";

const TAU = Math.PI * 2, INK = "#241726";
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };
const star5 = (g: G, x: number, y: number, R: number, r: number) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU - Math.PI / 2, q = k % 2 ? r : R; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); };

// ======================================================================== THE BEDROOM
/** dusty-blue WALLPAPER (1 tile = 0.6 m): soft mottling, a half-drop of tiny cream stars + little dots (calm, kid-ish) */
export const bedPaperTex = () => ctex("alPaper", 512, 512, (g, r) => {
  g.fillStyle = "#8ea8dc"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 16; i++) blot(g, r() * 512, r() * 512, 60 + r() * 110, r() < 0.5 ? "190,210,250" : "80,100,170", 0.1, 512, 512);
  const motif = (x: number, y: number) => {
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
      g.fillStyle = "rgba(255,246,214,0.85)"; star5(g, x + dx, y + dy, 17, 7.5); g.fill();
      g.fillStyle = "rgba(255,246,214,0.55)"; ell(g, x + dx + 128, y + dy + 64, 5, 5); g.fill(); ell(g, x + dx - 6, y + dy + 128, 4, 4); g.fill();
    }
  };
  motif(128, 128); motif(384, 384);
  noise(g, 0, 0, 512, 512, r, 2200, 0.02);
});
/** the lower WAINSCOT (1 tile = 0.8 m wide x 0.85 m): deeper blue raised panels, a light top-left bevel, a dark bottom-right */
export const bedWainTex = () => ctex("alWain", 512, 512, (g, r) => {
  g.fillStyle = "#5a72b4"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#6a84c4"; g.fillRect(52, 70, 408, 372);
  g.lineWidth = 10; g.strokeStyle = "rgba(200,220,255,0.55)"; g.beginPath(); g.moveTo(52, 442); g.lineTo(52, 70); g.lineTo(460, 70); g.stroke();
  g.strokeStyle = "rgba(30,30,80,0.55)"; g.beginPath(); g.moveTo(460, 70); g.lineTo(460, 442); g.lineTo(52, 442); g.stroke();
  noise(g, 0, 0, 512, 512, r, 1400, 0.02);
});
/** a blank framed PICTURE (no words): a crescent moon + stars over soft hills (navy) */
export const moonPicTex = () => ctex("alMoonPic", 256, 320, (g, r) => {
  const bg = g.createLinearGradient(0, 0, 0, 320); bg.addColorStop(0, "#22306a"); bg.addColorStop(1, "#4a5aa0");
  g.fillStyle = bg; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "#ffe08a"; ell(g, 150, 110, 52, 52); g.fill();
  g.fillStyle = "#22306a"; ell(g, 172, 96, 46, 46); g.fill();
  for (let i = 0; i < 12; i++) { g.fillStyle = "rgba(255,240,190,0.9)"; star5(g, 20 + r() * 216, 20 + r() * 170, 6 + r() * 4, 2.6); g.fill(); }
  g.fillStyle = "#3a8a7a"; ell(g, 70, 330, 150, 90); g.fill(); g.fillStyle = "#2a6a6a"; ell(g, 220, 340, 140, 80); g.fill();
  g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(3, 3, 250, 314);
});

// ---------------------------------------------------------------- the VIEW OUT (sky cards + the town)
/** THE SKY CARD (1 px column = the card height; bottom = the horizon band): kind "predawn" (a faint peach band -> mauve -> deep blue + stars),
 *  "sunrise" (warm gold -> peach -> lilac -> soft blue), "glare" (washed pale gold, the dry look) */
export const skyCardTex = (kind: "predawn" | "sunrise" | "glare") => ctex("alSky" + kind, 512, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 1024, 0, 0);
  if (kind === "predawn") {
    gr.addColorStop(0, "#8a6a96"); gr.addColorStop(0.1, "#c88c92"); gr.addColorStop(0.16, "#7a6aa8"); gr.addColorStop(0.32, "#3e4c96"); gr.addColorStop(0.6, "#25306e"); gr.addColorStop(1, "#141c48");
  } else if (kind === "sunrise") {
    gr.addColorStop(0, "#ffe2a0"); gr.addColorStop(0.12, "#ffc47e"); gr.addColorStop(0.3, "#ffa88a"); gr.addColorStop(0.55, "#d8a0c0"); gr.addColorStop(1, "#8aa0e0");
  } else {
    gr.addColorStop(0, "#fff4d8"); gr.addColorStop(0.3, "#ffe8c8"); gr.addColorStop(1, "#d8e0f0");
  }
  g.fillStyle = gr; g.fillRect(0, 0, 512, 1024);
  if (kind === "predawn") {
    for (let i = 0; i < 70; i++) {
      const y = 1024 * (0.04 + 0.6 * r()), a = 0.35 + 0.55 * r() * (1 - y / 1024);
      g.fillStyle = `rgba(255,248,230,${a.toFixed(3)})`; ell(g, r() * 512, y, 1.6 + r() * 2.2, 1.6 + r() * 2.2); g.fill();
    }
    for (let i = 0; i < 4; i++) { const x = 40 + r() * 430, y = 80 + r() * 380; g.fillStyle = "rgba(255,250,236,0.95)"; star5(g, x, y, 7, 2.4); g.fill(); }
  } else {
    // soft lit cloud streaks low over the horizon
    for (let i = 0; i < 6; i++) { const y = 1024 * (0.72 - 0.25 * r()); g.fillStyle = kind === "sunrise" ? "rgba(255,226,190,0.35)" : "rgba(255,255,255,0.3)"; ell(g, r() * 512, y, 120 + r() * 160, 10 + r() * 10); g.fill(); }
  }
});
/** the streetlamp's lamp head on the town texture (u of the post, v px of the head centre from the top of 1024) */
export const LAMP_U = 0.62, LAMP_V = 590;
/** THE TOWN seen out of the window (2048 x 1024, transparent above the roofline): far roofs in haze, near roofs + chimneys, a round tree,
 *  ONE far STREETLAMP on the right (predawn: its lamp head painted warm; the glow is lightfx's), a couple of tiny warm windows;
 *  "sunrise": warm violet silhouettes with gold rims on the roof tops (the low sun behind them) */
export const townTex = (kind: "predawn" | "sunrise") => ctex("alTown" + kind, 2048, 1024, (g, r) => {
  const W = 2048, H = 1024, pre = kind === "predawn";
  g.clearRect(0, 0, W, H);
  const far = pre ? "#3a3a7a" : "#c08aa8", mid = pre ? "#262a5e" : "#8a5a8e", near = pre ? "#181c44" : "#5a3a6e", rim = pre ? "rgba(140,150,230,0.5)" : "rgba(255,214,140,0.95)";
  const roofRow = (y0: number, n: number, col: string, hMin: number, hMax: number, seed: number, rimW: number, lit: boolean) => {
    let x = -40 - seed * 30;
    while (x < W + 40) {
      const w = 150 + ((x * 7 + seed * 131) % 120), h = hMin + (((x * 13 + seed * 77) % 100) / 100) * (hMax - hMin), peak = (x * 3 + seed) % 3 !== 0;
      g.fillStyle = col; g.beginPath();
      g.moveTo(x, H); g.lineTo(x, y0 - h);
      if (peak) g.lineTo(x + w / 2, y0 - h - w * 0.32); g.lineTo(x + w, y0 - h); g.lineTo(x + w, H); g.closePath(); g.fill();
      g.strokeStyle = rim; g.lineWidth = rimW; g.beginPath(); g.moveTo(x, y0 - h); if (peak) g.lineTo(x + w / 2, y0 - h - w * 0.32); g.lineTo(x + w, y0 - h); g.stroke();
      if ((x * 11 + seed) % 2 === 0) { const cx = x + w * 0.72; g.fillStyle = col; g.fillRect(cx, y0 - h - w * 0.32 - 30, 26, 60); g.strokeRect(cx, y0 - h - w * 0.32 - 30, 26, 60); }
      if (lit && pre && (x * 5 + seed) % 7 === 0) { g.fillStyle = "rgba(255,200,120,0.85)"; g.fillRect(x + w * 0.3, y0 - h * 0.5, 16, 20); }
      x += w + 6;
    }
    void n;
  };
  const sky0 = H * 0.62;
  g.save(); g.filter = "blur(5px)"; roofRow(sky0 + 40, 0, far, 30, 90, 3, 3, false); g.restore();
  // a round tree (soft) between the rows
  g.save(); g.filter = "blur(3px)"; g.fillStyle = pre ? "#22305a" : "#6a5a7a"; ell(g, W * 0.22, sky0 + 50, 120, 100); g.fill(); ell(g, W * 0.3, sky0 + 70, 90, 80); g.fill(); g.restore();
  g.save(); g.filter = "blur(2px)"; roofRow(sky0 + 160, 0, mid, 60, 150, 7, 4, true); g.restore();
  roofRow(sky0 + 300, 0, near, 90, 170, 11, 5, true);
  // ONE far streetlamp (right): a slim post + a lamp head (warm when "predawn")
  const lx = W * LAMP_U, ly = LAMP_V + 16;
  g.fillStyle = pre ? "#141838" : "#4a2e5a"; g.fillRect(lx - 5, ly, 10, H - ly);
  g.beginPath(); g.moveTo(lx, ly + 6); g.quadraticCurveTo(lx + 4, ly - 30, lx + 34, ly - 26); g.lineWidth = 8; g.strokeStyle = g.fillStyle; g.stroke();
  if (pre) {
    const hg = g.createRadialGradient(lx + 36, ly - 14, 2, lx + 36, ly - 14, 90); hg.addColorStop(0, "rgba(255,226,150,0.9)"); hg.addColorStop(0.25, "rgba(255,200,120,0.35)"); hg.addColorStop(1, "rgba(255,190,110,0)");
    g.fillStyle = hg; g.fillRect(lx - 60, ly - 110, 200, 200);
    g.fillStyle = "#fff0c0"; ell(g, lx + 36, ly - 16, 13, 9); g.fill();
  } else { g.fillStyle = "#4a2e5a"; ell(g, lx + 36, ly - 18, 14, 9); g.fill(); }
  noise(g, 0, sky0 - 200, W, H - sky0 + 200, r, 2500, 0.02);
});
/** the painted low SUN: a hot core, a crisp warm rim, a soft halo */
export const sunTex = () => ctex("alSun", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const h = g.createRadialGradient(256, 256, 60, 256, 256, 256);
  h.addColorStop(0, "rgba(255,196,110,0.8)"); h.addColorStop(0.35, "rgba(255,170,90,0.35)"); h.addColorStop(1, "rgba(255,150,80,0)");
  g.fillStyle = h; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffb43c"; g.beginPath(); g.arc(256, 256, 92, 0, TAU); g.fill();
  const c = g.createRadialGradient(240, 240, 0, 256, 256, 80);
  c.addColorStop(0, "#fffef2"); c.addColorStop(0.7, "#fff3b0"); c.addColorStop(1, "#ffe070");
  g.fillStyle = c; g.beginPath(); g.arc(256, 256, 80, 0, TAU); g.fill();
});

// ======================================================================== THE BRAIN NIGHT SHIFT
/** teal-navy QUILTED panels (1 tile = one 0.6 m panel): a soft pillow gradient, a stitched inset, brass buttons at the corners */
export const navyQuiltTex = () => ctex("alNavyQ", 512, 512, (g, r) => {
  g.fillStyle = "#2e5a7e"; g.fillRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(256, 236, 20, 256, 256, 330); gr.addColorStop(0, "rgba(150,210,230,0.6)"); gr.addColorStop(0.6, "rgba(80,140,170,0.25)"); gr.addColorStop(1, "rgba(14,30,60,0.55)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) blot(g, r() * 512, r() * 512, 60 + r() * 120, r() < 0.5 ? "160,220,236" : "16,40,70", 0.08, 512, 512);
  g.strokeStyle = "rgba(10,26,50,0.6)"; g.lineWidth = 7; g.strokeRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(180,230,240,0.3)"; g.lineWidth = 4; g.strokeRect(9, 9, 494, 494);
  g.setLineDash([16, 12]); g.strokeStyle = "rgba(255,210,120,0.38)"; g.lineWidth = 3; g.strokeRect(30, 30, 452, 452); g.setLineDash([]);
  for (const [x, y] of [[0, 0], [512, 0], [0, 512], [512, 512]]) { g.fillStyle = "#e0b040"; ell(g, x, y, 20, 20); g.fill(); g.fillStyle = "rgba(255,244,200,0.9)"; ell(g, x - 5, y - 6, 8, 7); g.fill(); }
  noise(g, 0, 0, 512, 512, r, 3000, 0.02);
});
/** warm honey floor boards (1 tile = 1 m) */
export const honeyBoardTex = () => ctex("alHoneyBd", 1024, 1024, (g, r) => {
  g.fillStyle = "#c8864a"; g.fillRect(0, 0, 1024, 1024);
  const n = 6, h = 1024 / n;
  for (let i = 0; i < n; i++) {
    const x = i * h, sh = (r() - 0.5) * 0.2;
    g.fillStyle = sh > 0 ? `rgba(255,214,160,${sh * 2.2})` : `rgba(110,60,30,${-sh * 2.2})`; g.fillRect(x, 0, h, 1024);
    for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? "120,64,30" : "250,200,140"},${0.1 + 0.12 * r()})`; g.lineWidth = 2 + 3 * r(); const xx = x + 10 + (h - 20) * r(); g.beginPath(); g.moveTo(xx, 0); for (let y = 0; y <= 1024; y += 64) g.lineTo(xx + 4 * Math.sin(y / 90 + k), y); g.stroke(); }
    g.fillStyle = "rgba(80,40,24,0.75)"; g.fillRect(x, 0, 4, 1024);
    const j = (i % 2 ? 0.3 : 0.8) * 1024 + (r() - 0.5) * 120; g.fillRect(x, j, h, 4);
  }
});
/** a blank framed PICTURE for the control room (no words): a cosy cartoon bed under a crescent moon */
export const bedPicTex = () => ctex("alBedPic", 256, 200, (g) => {
  g.fillStyle = "#f4e2c0"; g.fillRect(0, 0, 256, 200);
  g.fillStyle = "#ffd23a"; ell(g, 196, 52, 26, 26); g.fill(); g.fillStyle = "#f4e2c0"; ell(g, 208, 44, 22, 22); g.fill();
  g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 5;
  g.fillStyle = "#c8945a"; g.fillRect(40, 96, 20, 70); g.strokeRect(40, 96, 20, 70);
  g.fillStyle = "#4a7ad8"; g.fillRect(60, 120, 150, 36); g.strokeRect(60, 120, 150, 36);
  g.fillStyle = "#fff8ee"; ell(g, 82, 112, 20, 12); g.fill(); g.stroke();
  g.strokeRect(3, 3, 250, 194);
});
