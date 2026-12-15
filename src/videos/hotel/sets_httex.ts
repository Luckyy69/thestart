// OWNER: agent a (sets). "Hotel" hand-painted canvas textures (cached by key "htT...", <= 2048, deterministic, all WORDLESS: no text, no
// logos, no brand signs; calm at phone size):
//   THE HOTEL ROOM  warm greige GRASSCLOTH wallcovering, the teal vertical-CHANNEL upholstered accent wall, the plum hotel CARPET (a soft
//                   lattice), the walnut DOOR leaf (two inset panels), a framed abstract HILL print, THE VIEW OUT: the DUSK sky (gold -> peach ->
//                   rose -> violet) / the NIGHT sky (deep blue + a warm city glow low), the CITY SKYLINE (generic flat towers in two depths,
//                   unlit window grids) + its LIT WINDOWS on two twinkle layers (A / B: the same towers, two random subsets).
//   THE BRAIN HOUSE the THATCH (soft brown tufts like BEAN's messy hair), cream PLASTER, dotted office wallpaper, moon + star bedroom
//                   wallpaper, warm wood planks, the knoll GRASS, the starry night sky dome, a little framed star picture, a round rug.
import * as THREE from "three";
import { ctex, rng } from "../bridge/paint";
import { G, noise, blot, star, rrect } from "./sets_kit";

const TAU = Math.PI * 2;
const INK = "#241726";
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };
export const repT = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };

// ======================================================================== THE HOTEL ROOM
/** warm greige GRASSCLOTH (1 tile = 1 m): soft vertical fibre streaks + faint seams every 0.5 m, very low contrast (calm behind the hook) */
export const wallTex = () => ctex("htTWall", 512, 512, (g, r) => {
  g.fillStyle = "#eadfcb"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 14; i++) blot(g, r() * 512, r() * 512, 80 + r() * 140, r() < 0.5 ? "255,248,232" : "200,184,160", 0.12, 512, 512);
  for (let i = 0; i < 260; i++) {
    const x = r() * 512, a = 0.03 + 0.05 * r();
    g.fillStyle = r() < 0.5 ? `rgba(150,128,100,${a})` : `rgba(255,250,236,${a})`; g.fillRect(x, 0, 1 + r() * 2.2, 512);
  }
  g.fillStyle = "rgba(150,128,100,0.08)"; g.fillRect(0, 0, 2, 512); g.fillRect(256, 0, 2, 512);
  noise(g, 0, 0, 512, 512, r, 2400, 0.016);
});
/** the teal vertical-CHANNEL upholstered accent wall (1 tile = 0.9 m wide x 1 m: three soft rounded channels with sewn seams) */
export const accentTex = () => ctex("htTAccent", 384, 256, (g, r) => {
  g.fillStyle = "#3a8a8e"; g.fillRect(0, 0, 384, 256);
  for (let i = 0; i < 3; i++) {
    const x = i * 128, gr = g.createLinearGradient(x, 0, x + 128, 0);
    gr.addColorStop(0, "#22646a"); gr.addColorStop(0.12, "#2e7a7e"); gr.addColorStop(0.42, "#4a9ea0"); gr.addColorStop(0.6, "#46989a"); gr.addColorStop(0.9, "#2e7478"); gr.addColorStop(1, "#1e5a60");
    g.fillStyle = gr; g.fillRect(x, 0, 128, 256);
    g.fillStyle = "rgba(20,60,64,0.65)"; g.fillRect(x, 0, 3, 256);
    g.fillStyle = "rgba(190,240,236,0.10)"; g.fillRect(x + 46, 0, 10, 256);
  }
  noise(g, 0, 0, 384, 256, r, 1800, 0.025);
});
/** the plum hotel CARPET (1 tile = 0.8 m): a soft diamond lattice + tiny gold dots, low contrast */
export const carpetTex = () => ctex("htTCarpet", 512, 512, (g, r) => {
  g.fillStyle = "#77577a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 10; i++) blot(g, r() * 512, r() * 512, 90 + r() * 120, r() < 0.5 ? "140,108,146" : "80,56,90", 0.14, 512, 512);
  g.strokeStyle = "rgba(60,36,70,0.42)"; g.lineWidth = 7;
  for (const s of [-1, 1]) for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 256 - 300, s > 0 ? -300 : 812); g.lineTo(k * 256 + 812, s > 0 ? 812 : -300); g.stroke(); }
  g.strokeStyle = "rgba(170,140,176,0.22)"; g.lineWidth = 2;
  for (const s of [-1, 1]) for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 256 - 300 + 7, s > 0 ? -300 : 812); g.lineTo(k * 256 + 812 + 7, s > 0 ? 812 : -300); g.stroke(); }
  for (const [x, y] of [[0, 128], [256, 128], [128, 0], [128, 256], [384, 0], [384, 256], [0, 384], [256, 384], [128, 512], [384, 512], [512, 128], [512, 384]]) {
    g.fillStyle = "rgba(232,190,110,0.55)"; ell(g, x, y, 7, 7); g.fill();
  }
  noise(g, 0, 0, 512, 512, r, 9000, 0.035);
});
/** the walnut DOOR leaf (whole leaf, 0.82 x 2.05): vertical grain, two softly bevelled inset panels (no peephole text, no number) */
export const doorTex = () => ctex("htTDoor", 256, 640, (g, r) => {
  g.fillStyle = "#a8744a"; g.fillRect(0, 0, 256, 640);
  for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? "110,66,34" : "220,170,120"},${0.06 + 0.08 * r()})`; g.lineWidth = 1.5 + 2.5 * r(); const x = r() * 256; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= 640; y += 40) g.lineTo(x + 3 * Math.sin(y / 70 + k), y); g.stroke(); }
  for (const [y0, y1] of [[46, 290], [340, 600]]) {
    g.fillStyle = "rgba(80,44,20,0.18)"; rrect(g, 40, y0, 176, y1 - y0, 8); g.fill();
    g.lineWidth = 7; g.strokeStyle = "rgba(70,38,18,0.55)"; g.beginPath(); g.moveTo(40, y1); g.lineTo(40, y0); g.lineTo(216, y0); g.stroke();
    g.strokeStyle = "rgba(255,214,160,0.45)"; g.beginPath(); g.moveTo(216, y0); g.lineTo(216, y1); g.lineTo(40, y1); g.stroke();
  }
  noise(g, 0, 0, 256, 640, r, 1200, 0.03);
});
/** a framed abstract HILL print (no words): two soft rolling hills under a peach sky + a round pale sun */
export const printTex = () => ctex("htTPrint", 256, 320, (g) => {
  const bg = g.createLinearGradient(0, 0, 0, 320); bg.addColorStop(0, "#f8d8b8"); bg.addColorStop(1, "#f4c0a8");
  g.fillStyle = bg; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "#fff0c8"; ell(g, 170, 110, 34, 34); g.fill();
  g.fillStyle = "#e08a6a"; g.beginPath(); g.moveTo(0, 230); g.quadraticCurveTo(90, 150, 180, 220); g.quadraticCurveTo(220, 240, 256, 210); g.lineTo(256, 320); g.lineTo(0, 320); g.fill();
  g.fillStyle = "#3a8a8e"; g.beginPath(); g.moveTo(0, 270); g.quadraticCurveTo(120, 210, 256, 268); g.lineTo(256, 320); g.lineTo(0, 320); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 26; g.strokeRect(0, 0, 256, 320);
});
// ---------------------------------------------------------------- THE VIEW OUT
/** THE SKY CARD (bottom = the horizon). "dusk": a hot gold horizon -> peach -> rose -> violet -> dusky blue. "night": a warm city glow low ->
 *  violet-blue -> deep blue (the stars are their own card). */
export const skyTex = (kind: "dusk" | "night") => ctex("htTSky" + kind, 512, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 1024, 0, 0);
  if (kind === "night") {
    gr.addColorStop(0, "#c08a9a"); gr.addColorStop(0.08, "#7a6aa8"); gr.addColorStop(0.2, "#4a52a0"); gr.addColorStop(0.45, "#2e3c88"); gr.addColorStop(1, "#1c2666");
  } else {
    gr.addColorStop(0, "#ffd890"); gr.addColorStop(0.1, "#ffb870"); gr.addColorStop(0.22, "#ff9a78"); gr.addColorStop(0.36, "#f08a98"); gr.addColorStop(0.55, "#b884b8"); gr.addColorStop(0.8, "#7a78b8"); gr.addColorStop(1, "#5a68b0");
  }
  g.fillStyle = gr; g.fillRect(0, 0, 512, 1024);
  noise(g, 0, 0, 512, 1024, r, 1600, 0.012);
});
/** the stars (transparent): soft dots + a few little 4-point twinkles, denser up high */
export const starsTex = () => ctex("htTStars", 1024, 1024, (g, r) => {
  g.clearRect(0, 0, 1024, 1024);
  for (let i = 0; i < 120; i++) {
    const y = 1024 * (0.02 + 0.66 * r()), a = 0.4 + 0.55 * r() * (1 - y / 1024);
    g.fillStyle = `rgba(255,248,226,${a.toFixed(3)})`; ell(g, r() * 1024, y, 1.8 + r() * 2.4, 1.8 + r() * 2.4); g.fill();
  }
  for (let i = 0; i < 10; i++) { const x = 40 + r() * 944, y = 40 + r() * 460; g.fillStyle = "rgba(255,248,220,0.95)"; star(g, x, y, 10 + r() * 4, 2.6, 4); g.fill(); }
});
/** soft cloud streaks (transparent, tileable in x) */
export const cloudsTex = (kind: "dusk" | "night") => ctex("htTClouds" + kind, 1024, 512, (g, r) => {
  g.clearRect(0, 0, 1024, 512);
  const col = kind === "night" ? "140,150,214" : "255,214,196";
  for (let i = 0; i < 12; i++) {
    const x = r() * 1024, y = 80 + r() * 280, w = 100 + r() * 170, h = 9 + r() * 14;
    for (const dx of [-1024, 0, 1024]) {
      const gr = g.createRadialGradient(x + dx, y, 0, x + dx, y, w);
      gr.addColorStop(0, `rgba(${col},0.6)`); gr.addColorStop(1, `rgba(${col},0)`);
      g.save(); g.translate(x + dx, y); g.scale(1, h / w); g.translate(-(x + dx), -y); g.fillStyle = gr; g.fillRect(x + dx - w, y - w, 2 * w, 2 * w); g.restore();
    }
  }
});
/** THE CITY SKYLINE layout (texture px, 2048 x 1024; the ground row CITY_BASE; the window's sill sees row ~700): generic flat towers in two
 *  depths, some with a stepped crown or a slim flat roof box (no spires that read as a stick, no signs, no logos) */
export const CITY_W = 2048, CITY_H = 1024, CITY_BASE = 760;
type Tower = { x: number; w: number; top: number; depth: 0 | 1; step: number; cols: number; rows: number };
let TOWERS: Tower[] | null = null;
const towers = () => {
  if (TOWERS) return TOWERS;
  const q = rng(4127), out: Tower[] = [];
  // far row (hazy, taller), then near row (darker, lower); the gap round x ~940 (the sunset sun sinks between the near roofs)
  for (const depth of [0, 1] as const) {
    let x = -60 + q() * 40;
    while (x < CITY_W + 60) {
      const w = depth === 0 ? 90 + q() * 110 : 110 + q() * 140;
      const cx = x + w / 2, nearSun = Math.abs(cx - 940) < 140;
      let top = depth === 0 ? 300 + q() * 230 : 470 + q() * 160;
      if (nearSun) top = depth === 0 ? 470 + q() * 60 : 560 + q() * 50;
      out.push({ x, w, top, depth, step: q() < 0.35 ? 1 : 0, cols: Math.max(2, Math.floor(w / 26)), rows: Math.floor((CITY_BASE - top) / 30) });
      x += w + (depth === 0 ? 4 + q() * 30 : 8 + q() * 40);
    }
  }
  TOWERS = out;
  return out;
};
const towerPath = (g: G, t: Tower) => {
  g.beginPath();
  if (t.step) {
    const s = t.w * 0.2;
    g.moveTo(t.x, CITY_H); g.lineTo(t.x, t.top + 34); g.lineTo(t.x + s, t.top + 34); g.lineTo(t.x + s, t.top); g.lineTo(t.x + t.w - s, t.top); g.lineTo(t.x + t.w - s, t.top + 34); g.lineTo(t.x + t.w, t.top + 34); g.lineTo(t.x + t.w, CITY_H);
  } else { g.rect(t.x, t.top, t.w, CITY_H - t.top); }
  g.closePath();
};
const winRect = (t: Tower, i: number, j: number) => {
  const pad = 12, cw = (t.w - 2 * pad) / t.cols;
  return [t.x + pad + i * cw + cw * 0.22, t.top + (t.step ? 50 : 18) + j * 30, cw * 0.56, 15] as const;
};
/** the SKYLINE silhouettes (transparent above the roofs): "dusk" warm violet towers with gold rims (the sun behind them); "night" navy
 *  towers, faint unlit window grids */
export const cityTex = (kind: "dusk" | "night") => ctex("htTCity" + kind, CITY_W, CITY_H, (g) => {
  const nt = kind === "night";
  g.clearRect(0, 0, CITY_W, CITY_H);
  for (const depth of [0, 1] as const) {
    const col = depth === 0 ? (nt ? "#3e4688" : "#a07aa8") : (nt ? "#262c5e" : "#6a4a7a");
    const rim = nt ? "rgba(150,166,240,0.5)" : "rgba(255,206,130,0.95)";
    g.save(); if (depth === 0) g.filter = "blur(2px)";
    for (const t of towers().filter((q) => q.depth === depth)) {
      g.fillStyle = col; towerPath(g, t); g.fill();
      g.strokeStyle = rim; g.lineWidth = depth === 0 ? 3 : 4; g.beginPath(); g.moveTo(t.x, t.top + (t.step ? 34 : 0)); g.lineTo(t.x + t.w, t.top + (t.step ? 34 : 0)); g.stroke();
      // a soft vertical shade on each tower's right side (form)
      const sh = g.createLinearGradient(t.x, 0, t.x + t.w, 0); sh.addColorStop(0.55, "rgba(10,8,40,0)"); sh.addColorStop(1, "rgba(10,8,40,0.22)");
      g.fillStyle = sh; towerPath(g, t); g.fill();
      g.fillStyle = nt ? "rgba(120,130,200,0.16)" : "rgba(60,30,80,0.16)";
      for (let i = 0; i < t.cols; i++) for (let j = 0; j < t.rows; j++) { const [x, y, w, h] = winRect(t, i, j); g.fillRect(x, y, w, h); }
    }
    g.restore();
  }
  // the ground haze band (hides the tower feet below the sill)
  const gh = g.createLinearGradient(0, CITY_BASE - 80, 0, CITY_H);
  gh.addColorStop(0, nt ? "rgba(255,170,110,0)" : "rgba(255,190,140,0)"); gh.addColorStop(1, nt ? "rgba(255,170,110,0.35)" : "rgba(255,190,140,0.4)");
  g.fillStyle = gh; g.fillRect(0, CITY_BASE - 80, CITY_W, CITY_H - CITY_BASE + 80);
});
/** the LIT WINDOWS (transparent; additive-friendly): layer "a" / "b" = two random subsets of the same window grid (they twinkle on offset
 *  loop-safe phases); warm + cream */
export const litTex = (layer: "a" | "b") => ctex("htTLit" + layer, CITY_W, CITY_H, (g) => {
  const q = rng(layer === "a" ? 811 : 977);
  g.clearRect(0, 0, CITY_W, CITY_H);
  for (const t of towers()) {
    for (let i = 0; i < t.cols; i++) for (let j = 0; j < t.rows; j++) {
      const v = q();
      if (v > (t.depth === 0 ? 0.2 : 0.26)) continue;
      const [x, y, w, h] = winRect(t, i, j);
      g.fillStyle = q() < 0.55 ? "rgba(255,214,120,1)" : "rgba(255,244,206,1)";
      g.globalAlpha = t.depth === 0 ? 0.7 : 1; g.fillRect(x, y, w, h);
    }
  }
  g.globalAlpha = 1;
});

// ======================================================================== THE BRAIN HOUSE
/** THATCH (1 tile = 0.6 m): rows of soft rounded brown tufts like BEAN's messy hair (cute, never strand-realistic) */
export const thatchTex = () => ctex("htTThatch", 512, 512, (g, r) => {
  g.fillStyle = "#6a3e22"; g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 9; row++) {
    const y = row * 64 - 16, off = (row % 2) * 32;
    for (let k = -1; k < 9; k++) {
      const x = k * 64 + off + (r() - 0.5) * 10;
      const gr = g.createLinearGradient(0, y, 0, y + 80);
      gr.addColorStop(0, "#9a6036"); gr.addColorStop(0.6, "#7a4a2a"); gr.addColorStop(1, "#4e2c18");
      g.fillStyle = gr; g.beginPath(); g.moveTo(x - 36, y); g.quadraticCurveTo(x - 30, y + 70, x, y + 84); g.quadraticCurveTo(x + 30, y + 70, x + 36, y); g.closePath(); g.fill();
      g.strokeStyle = "rgba(60,30,14,0.55)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 16, y + 14); g.quadraticCurveTo(x - 10, y + 56, x - 2, y + 72); g.stroke();
      g.strokeStyle = "rgba(200,140,90,0.35)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 8, y + 10); g.quadraticCurveTo(x + 12, y + 46, x + 6, y + 64); g.stroke();
    }
  }
  noise(g, 0, 0, 512, 512, r, 1600, 0.03);
});
/** cream PLASTER (1 tile = 1 m): soft mottling */
export const plasterTex = () => ctex("htTPlaster", 256, 256, (g, r) => {
  g.fillStyle = "#fff0dc"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 10; i++) blot(g, r() * 256, r() * 256, 40 + r() * 70, r() < 0.5 ? "255,250,240" : "220,200,170", 0.18, 256, 256);
  noise(g, 0, 0, 256, 256, r, 900, 0.02);
});
/** the LEFT room's wallpaper (1 tile = 0.5 m): soft periwinkle-cream with little golden polka dots */
export const dotPaperTex = () => ctex("htTDotPaper", 256, 256, (g, r) => {
  g.fillStyle = "#e6e2f4"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6; i++) blot(g, r() * 256, r() * 256, 50 + r() * 60, "200,196,236", 0.2, 256, 256);
  for (const [x, y] of [[64, 64], [192, 192], [192, 64], [64, 192]] as [number, number][]) { g.fillStyle = x === y ? "rgba(232,180,80,0.7)" : "rgba(150,150,214,0.6)"; ell(g, x, y, 9, 9); g.fill(); }
  noise(g, 0, 0, 256, 256, r, 600, 0.02);
});
/** the RIGHT room's wallpaper (1 tile = 0.6 m): soft dusky blue with cream crescent moons + tiny stars */
export const moonPaperTex = () => ctex("htTMoonPaper", 256, 256, (g, r) => {
  g.fillStyle = "#9aaade"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6; i++) blot(g, r() * 256, r() * 256, 50 + r() * 60, "176,190,236", 0.2, 256, 256);
  const moon = (x: number, y: number, s: number) => { g.fillStyle = "rgba(255,246,214,0.7)"; ell(g, x, y, s, s); g.fill(); g.fillStyle = "#9aaade"; ell(g, x + s * 0.45, y - s * 0.2, s * 0.85, s * 0.85); g.fill(); };
  moon(64, 70, 18); moon(192, 198, 18);
  g.fillStyle = "rgba(255,246,214,0.6)"; star(g, 190, 62, 9, 4); g.fill(); star(g, 62, 190, 9, 4); g.fill();
  noise(g, 0, 0, 256, 256, r, 600, 0.02);
});
/** warm WOOD planks (1 tile = 1 m) */
export const plankTex = () => ctex("htTPlank", 512, 512, (g, r) => {
  g.fillStyle = "#c8945a"; g.fillRect(0, 0, 512, 512);
  const n = 6, h = 512 / n;
  for (let i = 0; i < n; i++) {
    const y = i * h, sh = (r() - 0.5) * 0.2;
    g.fillStyle = sh > 0 ? `rgba(255,220,170,${sh * 2})` : `rgba(110,60,30,${-sh * 2})`; g.fillRect(0, y, 512, h);
    for (let k = 0; k < 6; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? "120,64,30" : "250,200,140"},${0.08 + 0.1 * r()})`; g.lineWidth = 2 + 2 * r(); const yy = y + 8 + (h - 16) * r(); g.beginPath(); g.moveTo(0, yy); for (let x = 0; x <= 512; x += 64) g.lineTo(x, yy + 3 * Math.sin(x / 70 + k)); g.stroke(); }
    g.fillStyle = "rgba(80,40,24,0.6)"; g.fillRect(0, y, 512, 3);
  }
});
/** the knoll GRASS (1 tile = 2 m): soft greens, little tufts + a few round flowers */
export const grassTex = () => ctex("htTGrass", 512, 512, (g, r) => {
  g.fillStyle = "#5a9a5e"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 16; i++) blot(g, r() * 512, r() * 512, 60 + r() * 110, r() < 0.5 ? "130,190,110" : "50,110,70", 0.22, 512, 512);
  for (let i = 0; i < 260; i++) { const x = r() * 512, y = r() * 512; g.strokeStyle = r() < 0.5 ? "rgba(40,100,60,0.45)" : "rgba(160,214,130,0.4)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 6, y - 8 - r() * 6); g.stroke(); }
  for (let i = 0; i < 14; i++) { const x = r() * 512, y = r() * 512; g.fillStyle = r() < 0.5 ? "#fff4dc" : "#ffd23a"; ell(g, x, y, 5, 5); g.fill(); g.fillStyle = "#ffb04a"; ell(g, x, y, 2, 2); g.fill(); }
});
/** a little framed STAR picture (no words) */
export const starPicTex = () => ctex("htTStarPic", 256, 256, (g, r) => {
  const bg = g.createLinearGradient(0, 0, 0, 256); bg.addColorStop(0, "#2a3a7a"); bg.addColorStop(1, "#5a6ab0");
  g.fillStyle = bg; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 12; i++) { g.fillStyle = "rgba(255,240,190,0.8)"; ell(g, 14 + r() * 228, 14 + r() * 228, 2 + r() * 2, 2 + r() * 2); g.fill(); }
  g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 7; g.fillStyle = "#ffd23a"; star(g, 128, 132, 80, 34); g.fill(); g.stroke();
  g.strokeStyle = "#fff8ec"; g.lineWidth = 18; g.strokeRect(0, 0, 256, 256);
});
/** a round RUG (top view): concentric soft rings */
export const rugTex = (kind: "l" | "r") => ctex("htTRug" + kind, 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  const cs = kind === "l" ? ["#c8604a", "#f0c070", "#c8604a", "#f4e4c4"] : ["#6a7ac8", "#f4e4c4", "#8a9ad8", "#c8d0f0"];
  cs.forEach((c, i) => { g.fillStyle = c; ell(g, 128, 128, 126 - i * 26, 126 - i * 26); g.fill(); });
});
/** THE BRAIN HOUSE's night sky dome (equirect-ish strip, bottom = the horizon): a soft lilac glow low -> deep blue, cream dots + twinkles */
export const nightDomeTex = () => ctex("htTNightDome", 2048, 512, (g, r) => {
  const gr = g.createLinearGradient(0, 512, 0, 0);
  gr.addColorStop(0, "#7a7ac0"); gr.addColorStop(0.18, "#4a58a8"); gr.addColorStop(0.5, "#2a3884"); gr.addColorStop(1, "#18225a");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  for (let i = 0; i < 260; i++) { const y = 512 * (0.02 + 0.8 * r()); g.fillStyle = `rgba(255,248,226,${(0.35 + 0.6 * r() * (1 - y / 600)).toFixed(3)})`; ell(g, r() * 2048, y, 1.4 + r() * 2.2, 1.4 + r() * 2.2); g.fill(); }
  for (let i = 0; i < 18; i++) { g.fillStyle = "rgba(255,248,220,0.95)"; star(g, r() * 2048, 30 + r() * 300, 8 + r() * 5, 2.4, 4); g.fill(); }
});
/** far rolling HILLS (transparent above): two night-blue rows with a soft moonlit rim */
export const hillsTex = () => ctex("htTHills", 2048, 512, (g) => {
  g.clearRect(0, 0, 2048, 512);
  const row = (y0: number, amp: number, col: string, rim: string, k: number, ph: number) => {
    g.fillStyle = col; g.beginPath(); g.moveTo(0, 512);
    for (let x = 0; x <= 2048; x += 16) g.lineTo(x, y0 - amp * (0.6 * Math.sin(x / 260 * k + ph) + 0.4 * Math.sin(x / 110 * k + ph * 2)));
    g.lineTo(2048, 512); g.closePath(); g.fill();
    g.strokeStyle = rim; g.lineWidth = 4; g.beginPath();
    for (let x = 0; x <= 2048; x += 16) g.lineTo(x, y0 - amp * (0.6 * Math.sin(x / 260 * k + ph) + 0.4 * Math.sin(x / 110 * k + ph * 2)));
    g.stroke();
  };
  row(250, 70, "#4a5694", "rgba(170,186,250,0.55)", 1, 0.5);
  row(340, 60, "#36427a", "rgba(150,170,240,0.45)", 1.3, 2.1);
});
