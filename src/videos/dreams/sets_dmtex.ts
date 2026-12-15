// OWNER: agent a (sets). "Dreams" hand-painted canvas textures (cached by key "dmT...", <= 2048, deterministic, all WORDLESS: no text, no
// logos; calm at phone size):
//   THE BEDROOM  soft periwinkle STAR WALLPAPER (tiny cream stars + dots, half-drop), the deeper-blue WAINSCOT panels, honey FLOOR BOARDS,
//                a framed STAR picture, THE VIEW OUT of the window: the NIGHT sky card (deep blue + stars) / the DAWN sky card (gold -> peach
//                -> lilac), a soft CLOUD-streak card (the time-lapse sky race), the far ROOFTOPS + a round tree (night / dawn), THE MOON +
//                THE SUN discs.
//   THE CINEMA   plum QUILTED velvet walls (tufted diamonds + gold buttons), a dark-wood WAINSCOT, pleated crimson curtain VELVET, the red
//                patterned CARPET (little gold stars), the deep plum STARRY ceiling, a gold ROSETTE.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { G, noise, blot, star, rrect } from "./sets_kit";

const TAU = Math.PI * 2;
const INK = "#241726";
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };
export const repT = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };

// ======================================================================== THE BEDROOM
/** soft periwinkle STAR WALLPAPER (1 tile = 0.6 m): gentle mottling, a half-drop of little cream stars + tiny dots (low contrast: calm behind
 *  the bubbles + the hook band) */
export const paperTex = () => ctex("dmTPaper", 512, 512, (g, r) => {
  g.fillStyle = "#9eb0e8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) blot(g, r() * 512, r() * 512, 70 + r() * 120, r() < 0.5 ? "196,212,252" : "110,126,196", 0.1, 512, 512);
  const motif = (x: number, y: number, big: boolean) => {
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
      g.fillStyle = "rgba(255,246,214,0.62)"; star(g, x + dx, y + dy, big ? 15 : 10, big ? 6.5 : 4.4); g.fill();
      g.fillStyle = "rgba(255,246,214,0.4)"; ell(g, x + dx + 128, y + dy + 64, 4.5, 4.5); g.fill(); ell(g, x + dx - 10, y + dy + 128, 3.5, 3.5); g.fill();
    }
  };
  motif(128, 128, true); motif(384, 384, true); motif(384, 128, false); motif(128, 384, false);
  noise(g, 0, 0, 512, 512, r, 2200, 0.018);
});
/** the lower WAINSCOT (1 tile = 0.8 m wide x 0.88 m): deeper blue raised panels with a soft bevel */
export const wainTex = () => ctex("dmTWain", 512, 512, (g, r) => {
  g.fillStyle = "#6a80c4"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#7890d2"; rrect(g, 52, 72, 408, 368, 14); g.fill();
  g.lineWidth = 10; g.strokeStyle = "rgba(210,226,255,0.5)"; g.beginPath(); g.moveTo(52, 440); g.lineTo(52, 72); g.lineTo(460, 72); g.stroke();
  g.strokeStyle = "rgba(34,36,96,0.5)"; g.beginPath(); g.moveTo(460, 72); g.lineTo(460, 440); g.lineTo(52, 440); g.stroke();
  noise(g, 0, 0, 512, 512, r, 1400, 0.02);
});
/** warm honey FLOOR BOARDS (1 tile = 1 m): planks with grain + staggered joints */
export const boardTex = () => ctex("dmTBoards", 1024, 1024, (g, r) => {
  g.fillStyle = "#c8884c"; g.fillRect(0, 0, 1024, 1024);
  const n = 7, h = 1024 / n;
  for (let i = 0; i < n; i++) {
    const x = i * h, sh = (r() - 0.5) * 0.22;
    g.fillStyle = sh > 0 ? `rgba(255,214,160,${sh * 2})` : `rgba(110,60,30,${-sh * 2})`; g.fillRect(x, 0, h, 1024);
    for (let k = 0; k < 9; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? "120,64,30" : "250,200,140"},${0.08 + 0.1 * r()})`; g.lineWidth = 2 + 3 * r(); const xx = x + 10 + (h - 20) * r(); g.beginPath(); g.moveTo(xx, 0); for (let y = 0; y <= 1024; y += 64) g.lineTo(xx + 4 * Math.sin(y / 90 + k), y); g.stroke(); }
    g.fillStyle = "rgba(255,226,180,0.16)"; g.fillRect(x + 4, 0, 5, 1024);
    g.fillStyle = "rgba(80,40,24,0.72)"; g.fillRect(x, 0, 4, 1024);
    const j = (i % 2 ? 0.3 : 0.8) * 1024 + (r() - 0.5) * 120; g.fillRect(x, j, h, 4);
  }
});
/** a framed PICTURE (no words): one big friendly golden STAR (no face) over a little crescent + dots on navy */
export const starPicTex = () => ctex("dmTStarPic", 256, 320, (g, r) => {
  const bg = g.createLinearGradient(0, 0, 0, 320); bg.addColorStop(0, "#2a3a7a"); bg.addColorStop(1, "#5a6ab0");
  g.fillStyle = bg; g.fillRect(0, 0, 256, 320);
  for (let i = 0; i < 16; i++) { g.fillStyle = "rgba(255,240,190,0.8)"; ell(g, 14 + r() * 228, 14 + r() * 292, 2 + r() * 2, 2 + r() * 2); g.fill(); }
  g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 7;
  g.fillStyle = "#ffd23a"; star(g, 128, 150, 92, 40); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,250,214,0.75)"; star(g, 112, 132, 34, 15); g.fill();
  g.fillStyle = "#fff0b0"; ell(g, 206, 262, 26, 26); g.fill(); g.fillStyle = "#4a5aa6"; ell(g, 218, 254, 22, 22); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 250, 314);
});
// ---------------------------------------------------------------- THE VIEW OUT (sky cards + the town + the discs)
/** THE SKY CARD (bottom = the horizon): "night" (a soft lilac horizon glow -> deep blue + stars), "dawn" (gold -> peach -> rose -> lilac ->
 *  soft blue, a few lit cloud streaks). Stars are on their own card (starsTex: they twinkle + fade). */
export const skyTex = (kind: "night" | "dawn") => ctex("dmTSky" + kind, 512, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 1024, 0, 0);
  if (kind === "night") {
    gr.addColorStop(0, "#6a6ab8"); gr.addColorStop(0.12, "#5462b0"); gr.addColorStop(0.3, "#3a4a98"); gr.addColorStop(0.6, "#28367c"); gr.addColorStop(1, "#1a2662");
  } else {
    gr.addColorStop(0, "#ffe6a0"); gr.addColorStop(0.1, "#ffc47a"); gr.addColorStop(0.24, "#ffa888"); gr.addColorStop(0.42, "#f0a0b4"); gr.addColorStop(0.65, "#c0a8dc"); gr.addColorStop(1, "#8aa8e8");
  }
  g.fillStyle = gr; g.fillRect(0, 0, 512, 1024);
  noise(g, 0, 0, 512, 1024, r, 1600, 0.012);
});
/** the STARS (transparent; night only): soft round dots + a few cute 5-point stars, denser up high */
export const starsTex = () => ctex("dmTStars", 1024, 1024, (g, r) => {
  g.clearRect(0, 0, 1024, 1024);
  for (let i = 0; i < 110; i++) {
    const y = 1024 * (0.02 + 0.72 * r()), a = 0.4 + 0.55 * r() * (1 - y / 1024);
    g.fillStyle = `rgba(255,248,226,${a.toFixed(3)})`; ell(g, r() * 1024, y, 1.8 + r() * 2.4, 1.8 + r() * 2.4); g.fill();
  }
  for (let i = 0; i < 9; i++) { const x = 40 + r() * 944, y = 50 + r() * 520; g.fillStyle = "rgba(255,248,220,0.95)"; star(g, x, y, 9 + r() * 4, 3.4); g.fill(); }
});
/** soft CLOUD streaks (transparent, tileable in x): the time-lapse sky race slides this card fast */
export const cloudsTex = (kind: "night" | "dawn") => ctex("dmTClouds" + kind, 1024, 512, (g, r) => {
  g.clearRect(0, 0, 1024, 512);
  const col = kind === "night" ? "150,160,220" : "255,226,200";
  for (let i = 0; i < 14; i++) {
    const x = r() * 1024, y = 90 + r() * 300, w = 90 + r() * 170, h = 10 + r() * 16;
    for (const dx of [-1024, 0, 1024]) {
      const gr = g.createRadialGradient(x + dx, y, 0, x + dx, y, w);
      gr.addColorStop(0, `rgba(${col},0.55)`); gr.addColorStop(1, `rgba(${col},0)`);
      g.save(); g.translate(x + dx, y); g.scale(1, h / w); g.translate(-(x + dx), -y); g.fillStyle = gr; g.fillRect(x + dx - w, y - w, 2 * w, 2 * w); g.restore();
    }
  }
});
/** THE TOWN seen out of the window (2048 x 1024, transparent above the roofline): far roofs in haze, a big ROUND TREE, near roofs + chimneys,
 *  a few tiny warm windows ("night"); "dawn": warm violet silhouettes with gold rims (the low sun behind them) */
export const townTex = (kind: "night" | "dawn") => ctex("dmTTown" + kind, 2048, 1024, (g) => {
  const W = 2048, H = 1024, nt = kind === "night";
  g.clearRect(0, 0, W, H);
  const far = nt ? "#46488c" : "#c890b0", mid = nt ? "#30346e" : "#9a6698", near = nt ? "#20244e" : "#6a4278", rim = nt ? "rgba(170,180,250,0.55)" : "rgba(255,216,140,0.95)";
  const roofRow = (y0: number, col: string, hMin: number, hMax: number, seed: number, rimW: number, lit: boolean) => {
    let x = -40 - seed * 30;
    while (x < W + 40) {
      const w = 150 + ((x * 7 + seed * 131) % 120), h = hMin + (((x * 13 + seed * 77) % 100) / 100) * (hMax - hMin), peak = (Math.floor(x) * 3 + seed) % 3 !== 0;
      g.fillStyle = col; g.beginPath();
      g.moveTo(x, H); g.lineTo(x, y0 - h);
      if (peak) g.lineTo(x + w / 2, y0 - h - w * 0.32); g.lineTo(x + w, y0 - h); g.lineTo(x + w, H); g.closePath(); g.fill();
      g.strokeStyle = rim; g.lineWidth = rimW; g.beginPath(); g.moveTo(x, y0 - h); if (peak) g.lineTo(x + w / 2, y0 - h - w * 0.32); g.lineTo(x + w, y0 - h); g.stroke();
      if ((Math.floor(x) * 11 + seed) % 2 === 0) { const cx = x + w * 0.72; g.fillStyle = col; g.fillRect(cx, y0 - h - w * 0.32 - 26, 26, 56); g.strokeStyle = rim; g.lineWidth = rimW * 0.8; g.beginPath(); g.moveTo(cx, y0 - h - w * 0.32 - 26); g.lineTo(cx + 26, y0 - h - w * 0.32 - 26); g.stroke(); }
      if (lit && nt && (Math.floor(x) * 5 + seed) % 4 === 0) { g.fillStyle = "rgba(255,206,120,0.9)"; rrect(g, x + w * 0.3, y0 - h * 0.55, 18, 22, 3); g.fill(); }
      x += w + 6;
    }
  };
  const sky0 = H * 0.6;
  g.save(); g.filter = "blur(5px)"; roofRow(sky0 + 40, far, 30, 90, 3, 3, false); g.restore();
  // the big round tree (two soft lobes + a trunk)
  g.save(); g.filter = "blur(2px)"; g.fillStyle = nt ? "#283a66" : "#7a6a8a";
  ell(g, W * 0.38, sky0 + 10, 130, 120); g.fill(); ell(g, W * 0.44, sky0 + 50, 100, 90); g.fill(); g.fillRect(W * 0.4 - 12, sky0 + 60, 24, 200);
  g.strokeStyle = rim; g.lineWidth = 4; g.beginPath(); g.arc(W * 0.38, sky0 + 10, 130, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.restore();
  g.save(); g.filter = "blur(1.5px)"; roofRow(sky0 + 160, mid, 60, 150, 7, 4, true); g.restore();
  roofRow(sky0 + 290, near, 90, 160, 11, 5, true);
});
/** THE MOON: a cream disc with a crisp ink-friendly rim, two soft craters, a soft cool halo (no face) */
export const moonTex = () => ctex("dmTMoon", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  const h = g.createRadialGradient(128, 128, 40, 128, 128, 128);
  h.addColorStop(0, "rgba(220,232,255,0.65)"); h.addColorStop(0.45, "rgba(190,206,255,0.22)"); h.addColorStop(1, "rgba(180,200,255,0)");
  g.fillStyle = h; g.fillRect(0, 0, 256, 256);
  const c = g.createRadialGradient(116, 112, 4, 128, 128, 52);
  c.addColorStop(0, "#fffef4"); c.addColorStop(0.75, "#fff4d0"); c.addColorStop(1, "#f4e2b0");
  g.fillStyle = c; g.beginPath(); g.arc(128, 128, 50, 0, TAU); g.fill();
  g.fillStyle = "rgba(220,200,160,0.55)"; ell(g, 112, 118, 11, 10); g.fill(); ell(g, 146, 144, 8, 7); g.fill(); ell(g, 140, 106, 5, 5); g.fill();
});
/** THE SUN: a hot cream core, a crisp warm-orange rim, a soft halo */
export const sunTex = () => ctex("dmTSun", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const h = g.createRadialGradient(256, 256, 60, 256, 256, 256);
  h.addColorStop(0, "rgba(255,200,110,0.85)"); h.addColorStop(0.35, "rgba(255,170,90,0.35)"); h.addColorStop(1, "rgba(255,150,80,0)");
  g.fillStyle = h; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffb43c"; g.beginPath(); g.arc(256, 256, 96, 0, TAU); g.fill();
  const c = g.createRadialGradient(240, 240, 0, 256, 256, 84);
  c.addColorStop(0, "#fffef2"); c.addColorStop(0.7, "#fff3b0"); c.addColorStop(1, "#ffe070");
  g.fillStyle = c; g.beginPath(); g.arc(256, 256, 84, 0, TAU); g.fill();
});

// ======================================================================== THE DREAM CINEMA
/** plum QUILTED velvet (1 tile = 0.6 m): tufted diamonds with a soft pillow gradient + little gold buttons */
export const plumQuiltTex = () => ctex("dmTPlumQ", 512, 512, (g, r) => {
  g.fillStyle = "#8a4a80"; g.fillRect(0, 0, 512, 512);
  const s = 128;
  for (let j = -1; j <= 9; j++) for (let i = -1; i <= 4; i++) {
    const cx = i * s + (j % 2 ? s / 2 : 0), cy = j * (s / 2);
    const gr = g.createRadialGradient(cx - 10, cy - 14, 4, cx, cy, s * 0.62);
    gr.addColorStop(0, "rgba(214,140,200,0.5)"); gr.addColorStop(0.55, "rgba(150,80,140,0.2)"); gr.addColorStop(1, "rgba(60,20,60,0.42)");
    g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy - s / 2); g.lineTo(cx + s / 2, cy); g.lineTo(cx, cy + s / 2); g.lineTo(cx - s / 2, cy); g.closePath(); g.fill();
  }
  g.strokeStyle = "rgba(50,14,50,0.45)"; g.lineWidth = 3;
  for (let k = -8; k <= 8; k++) { g.beginPath(); g.moveTo(k * s, 0); g.lineTo(k * s + 512, 512); g.stroke(); g.beginPath(); g.moveTo(k * s + 512, 0); g.lineTo(k * s, 512); g.stroke(); }
  for (let j = 0; j <= 8; j++) for (let i = 0; i <= 4; i++) {
    const x = i * s + (j % 2 ? s / 2 : 0), y = j * (s / 2);
    g.fillStyle = "#b8882a"; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill();
    g.fillStyle = "#ffe08a"; g.beginPath(); g.arc(x - 2, y - 2, 3.5, 0, TAU); g.fill();
  }
  noise(g, 0, 0, 512, 512, r, 2500, 0.02);
});
/** dark cherry-wood WAINSCOT (1 tile = 0.8 m wide x 0.9 m): raised panels */
export const cnWainTex = () => ctex("dmTCnWain", 512, 576, (g, r) => {
  g.fillStyle = "#5a2a2a"; g.fillRect(0, 0, 512, 576);
  for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(30,8,4,${0.05 + r() * 0.1})`; g.lineWidth = 2; const y = r() * 576, x = r() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40 + r() * 60, y + (r() - 0.5) * 4); g.stroke(); }
  for (const x0 of [24, 280]) {
    g.fillStyle = "#6e3634"; rrect(g, x0, 64, 208, 450, 10); g.fill();
    g.fillStyle = "rgba(255,200,150,0.16)"; g.fillRect(x0 + 4, 68, 200, 9); g.fillRect(x0 + 4, 68, 9, 440);
    g.fillStyle = "rgba(20,4,4,0.4)"; g.fillRect(x0 + 4, 503, 200, 9); g.fillRect(x0 + 195, 72, 9, 436);
    g.strokeStyle = "rgba(20,4,4,0.8)"; g.lineWidth = 4; rrect(g, x0, 64, 208, 450, 10); g.stroke();
  }
});
/** pleated crimson curtain VELVET (512 px = 0.5 m wide): vertical folds with warm highlights */
export const pleatTex = () => ctex("dmTPleat", 512, 512, (g, r) => {
  g.fillStyle = "#c0304c"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) {
    const gr = g.createLinearGradient(x, 0, x + 64, 0);
    gr.addColorStop(0, "rgba(90,8,30,0.5)"); gr.addColorStop(0.4, "rgba(232,84,104,0.3)"); gr.addColorStop(0.55, "rgba(255,146,156,0.24)"); gr.addColorStop(1, "rgba(90,8,30,0.5)");
    g.fillStyle = gr; g.fillRect(x, 0, 64, 512);
  }
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,210,210" : "40,0,10"},${r() * 0.05})`; g.fillRect(r() * 512, r() * 512, 2, 4); }
});
/** the red patterned CARPET (1 tile = 0.8 m): crimson with a soft lattice + tiny gold stars */
export const carpetTex = () => ctex("dmTCarpet", 512, 512, (g, r) => {
  g.fillStyle = "#b02e48"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 14; i++) blot(g, r() * 512, r() * 512, 60 + r() * 100, r() < 0.5 ? "220,80,100" : "110,16,40", 0.12, 512, 512);
  g.strokeStyle = "rgba(120,20,44,0.55)"; g.lineWidth = 5;
  for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(k * 256, 0); g.lineTo(k * 256 + 512, 512); g.stroke(); g.beginPath(); g.moveTo(k * 256 + 512, 0); g.lineTo(k * 256, 512); g.stroke(); }
  for (const [x, y] of [[0, 0], [256, 256], [512, 0], [0, 512], [512, 512], [256, 0], [0, 256], [512, 256], [256, 512]] as [number, number][]) {
    const big = (x + y) % 512 === 0;
    g.fillStyle = big ? "#f0c050" : "rgba(240,192,80,0.7)"; star(g, x, y, big ? 22 : 12, big ? 9 : 5); g.fill();
  }
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,190,200" : "40,0,12"},${r() * 0.07})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** the deep plum STARRY ceiling (1 tile = 1.2 m): soft mottling + little gold stars + dots */
export const cnCeilTex = () => ctex("dmTCnCeil", 512, 512, (g, r) => {
  g.fillStyle = "#4a2452"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 16; i++) blot(g, r() * 512, r() * 512, 80 + r() * 120, r() < 0.5 ? "110,60,120" : "30,10,40", 0.14, 512, 512);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(255,220,140,${0.35 + 0.4 * r()})`; ell(g, r() * 512, r() * 512, 2 + r() * 2, 2 + r() * 2); g.fill(); }
  for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(255,214,120,0.8)"; star(g, 40 + r() * 432, 40 + r() * 432, 10, 4); g.fill(); }
});
/** a gold ROSETTE (round petals + a centre boss), transparent background */
export const rosetteTex = () => ctex("dmTRosette", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  g.translate(256, 256); g.lineJoin = "round";
  for (let k = 0; k < 16; k++) {
    g.save(); g.rotate((k / 16) * TAU);
    g.fillStyle = k % 2 ? "#a8782a" : "#e8b84a"; g.strokeStyle = INK; g.lineWidth = 6;
    g.beginPath(); g.moveTo(0, -60); g.bezierCurveTo(48, -120, 40, -220, 0, -240); g.bezierCurveTo(-40, -220, -48, -120, 0, -60); g.fill(); g.stroke();
    g.restore();
  }
  g.fillStyle = "#e8b84a"; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 80, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,246,200,0.8)"; g.beginPath(); g.arc(-22, -24, 26, 0, TAU); g.fill();
  g.setTransform(1, 0, 0, 1, 0, 0);
});
