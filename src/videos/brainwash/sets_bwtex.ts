// OWNER: agent a (sets). "Brainwash" hand-painted canvas textures (cached by key "bwT...", deterministic, all WORDLESS: no text, no logos,
// no signs; calm at phone size, SHARP painted edges):
//   THE BEDROOM  the periwinkle STAR-DOT wallpaper (1 tile = 1 m), THE MOON disc (+ soft craters + halo), THE MORNING SUN disc, a framed
//                little moon-and-stars picture.
//   THE BATH     cream + mint glazed TILES (1 tile = 1 m), the teal floor tiles, the round pastel MOSAIC medallion under the tub, the tiled
//                DOME (rings of little mosaic), THE OUTFLOW ARCH's soft inside (deep teal, a lit rim, an aqua water glow at its foot: never a
//                pipe, never bars), the fluffy striped TOWEL.
//   THE CELLS    the soft cell-garden BACKDROP (deep navy -> violet, a soft aqua glow low in the middle, big out-of-focus pastel bubbles: never
//                space, never anatomy) + its soft floor.
import { ctex, rng } from "../bridge/paint";
import { G, noise, blot, star, rrect } from "./sets_kit";

const TAU = Math.PI * 2;
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };
const soft = (g: G, x: number, y: number, r: number, rgb: string, a: number, core = 0) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, `rgba(${rgb},${a})`); if (core > 0) gr.addColorStop(core, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
};
/** draw f at x and its wrapped copies (seamless tiles) */
const wrap = (S: number, x: number, y: number, f: (x: number, y: number) => void) => { for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) f(x + dx, y + dy); };

// ======================================================================== THE BEDROOM
/** the periwinkle STAR-DOT wallpaper (512 px = 1 m; seamless): soft cloudy periwinkle, a staggered grid of little cream stars (every 0.25 m)
 *  with tiny dots between, a faint vertical paper seam every metre */
export const bwWallTex = () => ctex("bwTWall", 512, 512, (g, r) => {
  g.fillStyle = "#a9b4ea"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 20; i++) { const x = r() * 512, y = r() * 512, s = 80 + r() * 150, c = r() < 0.5 ? "196,204,250" : "130,140,210"; blot(g, x, y, s, c, 0.12, 512, 512); }
  noise(g, 0, 0, 512, 512, r, 2600, 0.016);
  const step = 128;
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * step + (j % 2 ? step / 2 : 0) + 64, y = j * step + 64, rot = -Math.PI / 2 + (r() - 0.5) * 0.5;
    wrap(512, x, y, (a, b) => {
      g.fillStyle = "rgba(255,246,214,0.42)"; star(g, a, b, 13, 5.6, 5, rot); g.fill();
    });
    const dx = x + step / 2, dy = y + step / 2;
    wrap(512, dx, dy, (a, b) => { g.fillStyle = "rgba(255,246,214,0.32)"; ell(g, a, b, 3.4, 3.4); g.fill(); });
    wrap(512, x + step / 2, y, (a, b) => { g.fillStyle = "rgba(255,246,214,0.22)"; ell(g, a, b, 2.2, 2.2); g.fill(); });
  }
  g.fillStyle = "rgba(120,128,200,0.09)"; g.fillRect(0, 0, 3, 512);
});
/** THE MOON (radius = 0.36 of the texture, like sunTex): a soft cream disc, a few gentle round craters (never a face), a cool soft halo */
export const bwMoonTex = () => ctex("bwTMoon", 256, 256, (g) => {
  const R = 256 * 0.36;
  soft(g, 128, 128, 128, "220,232,255", 0.32, 0.36);
  g.fillStyle = "#fff6dc"; ell(g, 128, 128, R, R); g.fill();
  g.save(); ell(g, 128, 128, R, R); g.clip();
  const sh = g.createLinearGradient(80, 70, 190, 200); sh.addColorStop(0, "rgba(255,255,240,0)"); sh.addColorStop(1, "rgba(200,190,170,0.35)");
  g.fillStyle = sh; g.fillRect(0, 0, 256, 256);
  for (const [x, y, rr, a] of [[108, 104, 16, 0.22], [150, 140, 11, 0.2], [118, 158, 8, 0.18], [158, 100, 7, 0.15]] as [number, number, number, number][]) {
    g.fillStyle = `rgba(214,200,170,${a})`; ell(g, x, y, rr, rr); g.fill();
    g.fillStyle = `rgba(255,255,240,${a * 1.3})`; ell(g, x - rr * 0.25, y - rr * 0.25, rr * 0.55, rr * 0.55); g.fill();
  }
  g.restore();
  g.strokeStyle = "rgba(255,250,226,0.9)"; g.lineWidth = 3; ell(g, 128, 128, R - 1.5, R - 1.5); g.stroke();
});
/** THE MORNING SUN: a paler, crisper cream-gold cartoon sun with a soft white halo (radius 0.36) */
export const bwMornSunTex = () => ctex("bwTMornSun", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,246,1)"); gr.addColorStop(0.24, "rgba(255,248,200,1)"); gr.addColorStop(0.33, "rgba(255,214,90,1)");
  gr.addColorStop(0.37, "rgba(255,196,70,0.95)"); gr.addColorStop(0.42, "rgba(255,236,170,0.5)"); gr.addColorStop(0.7, "rgba(255,250,230,0.12)"); gr.addColorStop(1, "rgba(255,250,230,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** a little framed picture: a crescent-free sleepy MOON + stars over soft hills (no words) */
export const bwPicTex = () => ctex("bwTPic", 256, 320, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, "#2e3a8a"); gr.addColorStop(0.7, "#5a64b8"); gr.addColorStop(1, "#8a8ad0");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(255,246,214,${(0.4 + 0.5 * r()).toFixed(2)})`; ell(g, 16 + r() * 224, 14 + r() * 170, 1.6 + r() * 1.6, 1.6 + r() * 1.6); g.fill(); }
  g.fillStyle = "#ffe48a"; star(g, 70, 70, 16, 6.5, 5); g.fill(); star(g, 200, 120, 11, 4.5, 5); g.fill();
  soft(g, 150, 110, 70, "255,240,200", 0.35);
  g.fillStyle = "#fff2c8"; ell(g, 150, 110, 38, 38); g.fill();
  g.fillStyle = "#7ac0a8"; g.beginPath(); g.moveTo(0, 320); g.lineTo(0, 240); g.quadraticCurveTo(90, 190, 170, 240); g.quadraticCurveTo(220, 270, 256, 230); g.lineTo(256, 320); g.fill();
  g.fillStyle = "#5aa090"; g.beginPath(); g.moveTo(0, 320); g.lineTo(0, 280); g.quadraticCurveTo(120, 240, 256, 290); g.lineTo(256, 320); g.fill();
  g.strokeStyle = "#fff4e0"; g.lineWidth = 22; g.strokeRect(0, 0, 256, 320);
});

// ======================================================================== THE BATH
/** glazed square TILES (512 px = 1 m; n x n tiles; seamless): per-tile soft colour variation, cream grout, a soft glaze highlight in each
 *  tile's upper-left, a darker lower-right edge. kind "cream" (the upper wall), "mint" (the wainscot, a few teal + coral accent tiles),
 *  "floor" (teal), "dome" (small cream + mint mosaic) */
export const bwTileTex = (kind: "cream" | "mint" | "floor" | "dome") => ctex("bwTTile" + kind, 512, 512, (g) => {
  const q = rng(kind.length * 977 + 13);
  const n = kind === "cream" ? 6 : kind === "mint" ? 7 : kind === "floor" ? 4 : 5, s = 512 / n, gw = kind === "floor" ? 7 : 5;
  g.fillStyle = kind === "floor" ? "#8ed0c8" : kind === "mint" ? "#e8f4ec" : "#e2d2ba"; g.fillRect(0, 0, 512, 512);
  const pal = kind === "cream" ? ["#fff6e6", "#fdf0dc", "#fff9ee", "#fbeed8"]
    : kind === "mint" ? ["#bfe8d8", "#b4e2d0", "#c8eede", "#aedccb"]
    : kind === "floor" ? ["#3aa8a8", "#34a0a2", "#40b0ae", "#2e9698"]
    : ["#fff4e4", "#fdeed8", "#d8f0e4", "#c8ecdc"];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    let c = pal[Math.floor(q() * pal.length)];
    if (kind === "mint" && j === n - 1 && i % 2 === 0) c = i % 4 === 0 ? "#5ac0b0" : "#ffb8a0";       // the accent row (top of the wainscot)
    if (kind === "dome" && (i + j) % 5 === 0) c = "#bfe8d8";
    const x = i * s + gw / 2, y = j * s + gw / 2, w = s - gw;
    g.fillStyle = c; rrect(g, x, y, w, w, Math.min(10, w * 0.14)); g.fill();
    const hl = g.createLinearGradient(x, y, x + w, y + w);
    hl.addColorStop(0, "rgba(255,255,255,0.34)"); hl.addColorStop(0.35, "rgba(255,255,255,0.06)"); hl.addColorStop(0.75, "rgba(0,0,0,0)"); hl.addColorStop(1, "rgba(40,60,80,0.1)");
    // (cam pass) the WALL tiles get no diagonal sheen gradient: under the night-wash light it read as soft diagonal light bands
    if (kind === "floor") { g.fillStyle = hl; rrect(g, x, y, w, w, Math.min(10, w * 0.14)); g.fill(); }
    g.fillStyle = "rgba(255,255,255,0.4)"; ell(g, x + w * 0.24, y + w * 0.2, w * 0.1, w * 0.045, -0.5); g.fill();
  }
  noise(g, 0, 0, 512, 512, q, 1400, 0.012);
});
/** the round pastel MOSAIC medallion under the tub (transparent outside its circle) */
export const bwMedalTex = () => ctex("bwTMedal", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const rings: [number, string][] = [[250, "#fff4e4"], [232, "#ffb8a0"], [212, "#fff4e4"], [196, "#5ac0b0"], [150, "#bfe8d8"], [104, "#fff4e4"], [60, "#ffd86a"]];
  for (const [rr, c] of rings) { g.fillStyle = c; ell(g, 256, 256, rr, rr); g.fill(); }
  // little mosaic tile seams round each ring
  g.strokeStyle = "rgba(230,214,190,0.9)"; g.lineWidth = 3;
  for (const [r0, r1, k] of [[212, 250, 48], [150, 196, 36], [60, 104, 20]] as [number, number, number][]) {
    for (let i = 0; i < k; i++) { const a = (i / k) * TAU; g.beginPath(); g.moveTo(256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0); g.lineTo(256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1); g.stroke(); }
  }
  for (const rr of [250, 232, 212, 196, 150, 104, 60]) { ell(g, 256, 256, rr, rr); g.stroke(); }
  g.fillStyle = "#ffffff"; star(g, 256, 256, 46, 20, 8); g.fill();
});
/** THE OUTFLOW ARCH's inside (mapped over the arch opening: u 0..1 across, v 0..1 up): a soft deep teal going darker toward the top-middle
 *  (the depth), a lit cream rim inside the edges, an aqua glow + soft ripples at its foot (the wash flows in) */
export const bwArchTex = () => ctex("bwTArch", 512, 512, (g) => {
  const gr = g.createLinearGradient(0, 512, 0, 0); gr.addColorStop(0, "#5ab8c4"); gr.addColorStop(0.35, "#3a8a9c"); gr.addColorStop(1, "#2c6684");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  soft(g, 256, 220, 220, "24,64,96", 0.45);
  for (const x of [0, 512]) { const e = g.createLinearGradient(x, 0, x === 0 ? 70 : 442, 0); e.addColorStop(0, "rgba(160,220,220,0.45)"); e.addColorStop(1, "rgba(160,220,220,0)"); g.fillStyle = e; g.fillRect(x === 0 ? 0 : 442, 0, 70, 512); }
  soft(g, 256, 520, 300, "120,230,255", 0.6);
  g.strokeStyle = "rgba(200,250,255,0.5)"; g.lineWidth = 5;
  for (const [y, a] of [[470, 0.5], [440, 0.35], [415, 0.2]] as [number, number][]) { g.globalAlpha = a / 0.5; g.beginPath(); for (let x = 30; x <= 482; x += 8) g.lineTo(x, y + 5 * Math.sin(x * 0.05 + y)); g.stroke(); }
  g.globalAlpha = 1;
});
/** the fluffy striped TOWEL (coral with cream bands, soft fuzz) */
export const bwTowelTex = () => ctex("bwTTowel", 256, 256, (g, r) => {
  g.fillStyle = "#ff9a8a"; g.fillRect(0, 0, 256, 256);
  for (const y of [40, 200]) { g.fillStyle = "#fff4e4"; g.fillRect(0, y, 256, 18); g.fillStyle = "#ffd86a"; g.fillRect(0, y + 22, 256, 6); }
  for (let i = 0; i < 1800; i++) { const x = r() * 256, y = r() * 256; g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.1)" : "rgba(160,60,60,0.08)"; g.fillRect(x, y, 2, 3); }
});

// ======================================================================== THE CELLS
/** the cell garden BACKDROP (on the half-cylinder: u around, v up): deep navy at the foot -> a soft violet -> indigo at the top, a soft
 *  aqua glow low in the middle (the night wash), big soft out-of-focus PASTEL BUBBLES (bokeh rings + fills) */
export const bwCellBackTex = () => ctex("bwTCeBack", 2048, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 1024, 0, 0);
  gr.addColorStop(0, "#1a2a5e"); gr.addColorStop(0.3, "#2c3a7c"); gr.addColorStop(0.55, "#3e3a88"); gr.addColorStop(1, "#22285e");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  soft(g, 1024, 720, 760, "90,200,230", 0.22);
  soft(g, 1024, 420, 520, "170,150,240", 0.22);
  const cols = ["255,200,220", "200,232,255", "216,244,200", "255,240,184", "224,208,255", "138,240,255"];
  for (let i = 0; i < 70; i++) {
    const x = r() * 2048, y = 80 + r() * 880, rr = 22 + r() * 70, c = cols[Math.floor(r() * cols.length)], a = 0.1 + 0.22 * r();
    soft(g, x, y, rr * 1.25, c, a * 0.6, 0.55);
    g.strokeStyle = `rgba(${c},${(a * 0.9).toFixed(3)})`; g.lineWidth = 2 + rr * 0.06; ell(g, x, y, rr, rr); g.stroke();
    g.fillStyle = `rgba(255,255,255,${(a * 0.8).toFixed(3)})`; ell(g, x - rr * 0.35, y - rr * 0.38, rr * 0.18, rr * 0.11, -0.6); g.fill();
  }
  noise(g, 0, 0, 2048, 1024, r, 6000, 0.012);
});
/** the cells' soft FLOOR (on a disc: uv centre 0.5): a soft aqua glow under the garden fading to deep navy, faint round ripples */
export const bwCellFloorTex = () => ctex("bwTCeFloor", 1024, 1024, (g, r) => {
  g.fillStyle = "#16224e"; g.fillRect(0, 0, 1024, 1024);
  soft(g, 512, 470, 470, "70,170,210", 0.55);
  soft(g, 512, 470, 220, "140,230,255", 0.3);
  g.strokeStyle = "rgba(160,240,255,0.12)"; g.lineWidth = 5;
  for (const rr of [140, 230, 330, 420]) { ell(g, 512, 470, rr, rr * 0.92); g.stroke(); }
  for (let i = 0; i < 30; i++) { const x = 200 + r() * 624, y = 200 + r() * 560, rr = 6 + r() * 16; g.strokeStyle = `rgba(200,250,255,${(0.1 + 0.2 * r()).toFixed(2)})`; g.lineWidth = 2; ell(g, x, y, rr, rr); g.stroke(); }
});
