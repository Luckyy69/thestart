// OWNER: agent a (sets). Hand-painted canvas textures for "Morning Giant" (all cached by key "tlS...", <= 2048, v 0 = the
// canvas top = the top of the plane):
//   ROOM : BEAN's bedroom wall (warm buttermilk plaster, a faint stencil of tiny stars + rockets), the teal tongue-and-groove
//          DADO, the RULER chart casing (two halves, 1 px per 0.5 mm: crisp ticks + cm numbers), the braided RAG RUG, the
//          curtains (sky blue, yellow stars + moons), two posters (a friendly long-neck DINO, the PLANETS: shapes only, no
//          text), the globe, the MOON (story drawMoonFace: the SAME drawing as fx's MOONPORT card)
//   GARDEN: the striped dewy LAWN, the patio flags, the fence boards, the neighbours' house fronts (+ their lit windows at
//          night), the far hills + tree line strip, painted dawn clouds
//   SPINE: the warm muscle-fibre wall, the pelvis bone, the fleshy floor
//   SPACE: the quilted off-white panels, EARTH (generic blobs of land, swirly clouds: no real map), the deck grille
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { G, noise, blot, rrect, star } from "./sets_kit";
import { drawMoonFace } from "./fx_port";
import { MOON_D } from "./story";

const INK = "#2a1c2a";
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2); };
const hsl = (h: number, s: number, l: number, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
/** a clamped copy (non-repeating planes) */
export const clampT = (t: THREE.Texture) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.ClampToEdgeWrapping; c.needsUpdate = true; return c; };
const rocket = (g: G, x: number, y: number, s: number, a: number, fill: string) => {
  g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = fill;
  g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(s * 0.42, -s * 0.4, s * 0.3, s * 0.5); g.lineTo(-s * 0.3, s * 0.5); g.quadraticCurveTo(-s * 0.42, -s * 0.4, 0, -s); g.fill();
  g.beginPath(); g.moveTo(s * 0.28, s * 0.15); g.lineTo(s * 0.55, s * 0.7); g.lineTo(s * 0.25, s * 0.5); g.fill();
  g.beginPath(); g.moveTo(-s * 0.28, s * 0.15); g.lineTo(-s * 0.55, s * 0.7); g.lineTo(-s * 0.25, s * 0.5); g.fill();
  g.restore();
};

// ======================================================================== ROOM
/** warm buttermilk plaster (1 m tile): soft mottling, dry-brush strokes, a faint stencilled rhythm of tiny stars + rockets */
export const roomWallTex = () => ctex("tlSRoomWall", 1024, 1024, (g, r) => {
  g.fillStyle = "#f8d6a4"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 80; i++) blot(g, r() * 1024, r() * 1024, 60 + r() * 220, r() < 0.5 ? "255,232,196" : "236,186,140", 0.2, 1024, 1024);
  for (let i = 0; i < 1100; i++) {
    const x = r() * 1024, y = r() * 1024, l = 18 + r() * 60, a = (r() - 0.5) * 0.7;
    g.strokeStyle = r() < 0.5 ? "rgba(255,246,226,0.16)" : "rgba(170,120,80,0.07)"; g.lineWidth = 1 + r() * 2;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  // the stencil: offset rows every 25 cm, a star then a tiny rocket (soft, low contrast: a rhythm, never busy)
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 256 + (j % 2 ? 128 : 0) + 64, y = j * 256 + 128;
    for (const ox of [0, 1024, -1024]) {
      if ((i + j) % 2) { g.fillStyle = "rgba(236,170,110,0.26)"; star(g, x + ox, y, 22, 9); g.fill(); }
      else rocket(g, x + ox, y, 24, 0.5, "rgba(120,170,200,0.22)");
    }
  }
  noise(g, 0, 0, 1024, 1024, r, 16000, 0.03);
});
/** the DADO: teal tongue-and-groove boards (10 cm, vertical), a soft painted sheen (1 m tile) */
export const dadoTex = () => ctex("tlSDado", 1024, 1024, (g, r) => {
  for (let i = 0; i < 10; i++) {
    const x = i * 102.4;
    g.fillStyle = hsl(184, 34, 52 + r() * 5); g.fillRect(x, 0, 102.4, 1024);
    for (let k = 0; k < 10; k++) { g.strokeStyle = hsl(184, 30, 44, 0.12); g.lineWidth = 1 + r() * 2; const xx = x + 8 + r() * 86; g.beginPath(); g.moveTo(xx, 0); g.lineTo(xx + (r() - 0.5) * 6, 1024); g.stroke(); }
    g.fillStyle = "rgba(20,50,56,0.55)"; g.fillRect(x, 0, 4, 1024);
    g.fillStyle = "rgba(220,250,250,0.28)"; g.fillRect(x + 4, 0, 4, 1024);
  }
  for (let i = 0; i < 30; i++) blot(g, r() * 1024, r() * 1024, 80 + r() * 160, "220,250,246", 0.08, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 9000, 0.03);
});
/** the RULER chart casing (story CHART_W 0.16 m wide): half 0 covers y 0 .. 1.025 m, half 1 covers 1.025 .. 2.05 m; 256 x 2048
 *  (1 px = 0.5 mm): sunny yellow enamel, crisp ink ticks every cm (5 cm medium, 10 cm long + the number), a red 1 m band */
export const CHART_SPLIT = 1.025;
export const chartTex = (half: 0 | 1) => ctex("tlSChart" + half, 256, 2048, (g, r) => {
  const H = 2048, mPx = H / CHART_SPLIT, y0 = half * CHART_SPLIT;
  g.fillStyle = "#ffd23e"; g.fillRect(0, 0, 256, H);
  for (let i = 0; i < 26; i++) blot(g, r() * 256, r() * H, 40 + r() * 120, r() < 0.5 ? "255,238,140" : "236,170,40", 0.18, 256, H);
  for (let i = 0; i < 200; i++) { g.strokeStyle = "rgba(190,130,20,0.07)"; g.lineWidth = 1 + r() * 2; const x = r() * 256; g.beginPath(); g.moveTo(x, r() * H); g.lineTo(x + (r() - 0.5) * 4, r() * H); g.stroke(); }
  // the edges: a darker painted bevel each side
  g.fillStyle = "rgba(170,100,20,0.45)"; g.fillRect(0, 0, 8, H); g.fillRect(248, 0, 8, H);
  g.fillStyle = "rgba(255,250,210,0.5)"; g.fillRect(8, 0, 4, H);
  const Y = (m: number) => H - (m - y0) * mPx;   // metres from the floor -> canvas y
  for (let cm = Math.floor(y0 * 100) - 1; cm <= Math.ceil((y0 + CHART_SPLIT) * 100) + 1; cm++) {
    const y = Y(cm / 100); if (y < -40 || y > H + 40) continue;
    const ten = cm % 10 === 0, five = cm % 5 === 0;
    const L = ten ? 118 : five ? 78 : 44, w = ten ? 7 : five ? 5 : 3.5;
    g.fillStyle = INK; g.fillRect(12, y - w / 2, L, w); g.fillRect(256 - 12 - (ten ? 40 : five ? 26 : 16), y - w / 2, ten ? 40 : five ? 26 : 16, w);
    if (ten && cm > 0) {
      g.font = `bold 50px ${SANS}`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = cm === 100 ? "#d8302a" : INK;
      g.fillText(String(cm), 136, y + 2);
    }
  }
  // the 1 m band: a red stripe
  const yb = Y(1.0); if (yb > -10 && yb < H + 10) { g.fillStyle = "#d8302a"; g.fillRect(12, yb - 5, 232, 10); }
  noise(g, 0, 0, 256, H, r, 5000, 0.03);
});
/** the braided RAG RUG (oval, alpha outside): concentric braided rings of cheerful scraps */
export const ragRugTex = () => ctex("tlSRagRug", 2048, 1280, (g, r) => {
  g.clearRect(0, 0, 2048, 1280);
  const cols = ["#d8503a", "#f2b03a", "#3a8ab0", "#6ab06a", "#e87a9a", "#f4e4c4", "#8a5ab0", "#2f6a8a", "#e8843a"];
  const N = 22, cx = 1024, cy = 640;
  for (let k = N; k >= 1; k--) {
    const rx = 1000 * (k / N), ry = 620 * (k / N), c = cols[(k * 7) % cols.length];
    g.fillStyle = c; ell(g, cx, cy, rx, ry); g.fill();
    // the braid: little slanted plaits round the ring
    const n = Math.round(rx * 0.25);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, x = cx + Math.cos(a) * (rx - 14), y = cy + Math.sin(a) * (ry - 14 * (ry / rx));
      g.save(); g.translate(x, y); g.rotate(a + (i % 2 ? 0.7 : -0.7)); g.fillStyle = i % 2 ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.14)"; g.fillRect(-14, -5, 28, 10); g.restore();
    }
    g.strokeStyle = "rgba(40,20,20,0.35)"; g.lineWidth = 3; ell(g, cx, cy, rx, ry); g.stroke();
  }
  g.globalCompositeOperation = "source-atop"; noise(g, 0, 0, 2048, 1280, r, 30000, 0.05); g.globalCompositeOperation = "source-over";
});
/** the CURTAINS: soft sky blue cotton, little yellow stars + cream moons, gentle weave (0.5 m tile) */
export const curtainTex = () => ctex("tlSCurtain", 512, 512, (g, r) => {
  g.fillStyle = "#7cb4e4"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 30; i++) blot(g, r() * 512, r() * 512, 40 + r() * 90, r() < 0.5 ? "170,210,245" : "70,120,190", 0.16, 512, 512);
  for (let y = 0; y < 512; y += 4) { g.fillStyle = "rgba(255,255,255,0.05)"; g.fillRect(0, y, 512, 1.5); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + (j % 2 ? 64 : 0) + 32, y = j * 128 + 40;
    for (const ox of [0, 512]) {
      g.fillStyle = "#ffd84a"; star(g, x + ox, y, 18, 7.5); g.fill();
      g.fillStyle = "#fff4d8"; g.beginPath(); g.arc(x + ox + 50, y + 60, 15, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#7cb4e4"; g.beginPath(); g.arc(x + ox + 57, y + 54, 13, 0, Math.PI * 2); g.fill();
    }
  }
  noise(g, 0, 0, 512, 512, r, 6000, 0.04);
});
/** the DINO poster (no text): a friendly green long-neck dinosaur on a sunny hill, a volcano, a palm, a cream border */
export const dinoPosterTex = () => ctex("tlSDino", 512, 680, (g) => {
  g.fillStyle = "#fff2d8"; g.fillRect(0, 0, 512, 680);
  const gr = g.createLinearGradient(0, 30, 0, 650); gr.addColorStop(0, "#ffb070"); gr.addColorStop(0.55, "#ffd98a"); gr.addColorStop(0.56, "#9ac85a"); gr.addColorStop(1, "#6aa040");
  g.fillStyle = gr; rrect(g, 30, 30, 452, 620, 14); g.fill();
  g.fillStyle = "#c86a4a"; g.beginPath(); g.moveTo(280, 370); g.lineTo(380, 180); g.lineTo(420, 180); g.lineTo(482, 370); g.fill();
  g.fillStyle = "#ff8a3a"; g.beginPath(); g.moveTo(380, 180); g.lineTo(400, 150); g.lineTo(420, 180); g.fill();
  for (const [x, y, s] of [[392, 120, 22], [410, 90, 16], [398, 64, 12]] as number[][]) { g.fillStyle = "rgba(120,100,110,0.6)"; g.beginPath(); g.arc(x, y, s, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "#fff4a0"; g.beginPath(); g.arc(120, 140, 52, 0, Math.PI * 2); g.fill();
  g.lineWidth = 9; g.strokeStyle = INK; g.lineJoin = "round"; g.lineCap = "round";
  // the dino: body, tail, neck, head, legs, spots, a big smile
  g.fillStyle = "#5ac86a";
  g.beginPath(); g.moveTo(110, 520); g.quadraticCurveTo(40, 560, 40, 600); g.quadraticCurveTo(120, 560, 170, 560); g.lineTo(150, 500); g.closePath(); g.fill(); g.stroke();
  ell(g, 235, 500, 115, 70); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(290, 470); g.quadraticCurveTo(350, 380, 330, 270); g.lineTo(370, 260); g.quadraticCurveTo(400, 390, 335, 495); g.closePath(); g.fill(); g.stroke();
  ell(g, 368, 248, 52, 34, -0.15); g.fill(); g.stroke();
  for (const x of [170, 205, 270, 305]) { g.beginPath(); rrect(g, x - 18, 540, 36, 80, 14); g.fill(); g.stroke(); }
  g.fillStyle = "#3a9a4a"; for (const [x, y, s] of [[200, 470, 16], [250, 455, 12], [280, 505, 14], [225, 515, 10]] as number[][]) { g.beginPath(); g.arc(x, y, s, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.arc(380, 236, 7, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(372, 252, 26, 0.3, 1.6); g.stroke();
  g.fillStyle = "#ff9ab0"; ell(g, 395, 258, 10, 6); g.fill();
  // palm
  g.strokeStyle = "#8a5a2a"; g.lineWidth = 12; g.beginPath(); g.moveTo(450, 640); g.quadraticCurveTo(440, 520, 460, 430); g.stroke();
  g.fillStyle = "#3a9a4a"; for (const a of [-2.6, -2.0, -1.2, -0.5]) { g.save(); g.translate(460, 430); g.rotate(a); ell(g, 40, 0, 44, 12); g.fill(); g.restore(); }
  g.strokeStyle = "#2a1c2a"; g.lineWidth = 6; rrect(g, 30, 30, 452, 620, 14); g.stroke();
});
/** the PLANETS poster (no text): deep navy, a glowing sun at the left edge, eight cheerful planets in a curve, a ringed one */
export const planetsPosterTex = () => ctex("tlSPlanets", 512, 680, (g, r) => {
  g.fillStyle = "#fff2d8"; g.fillRect(0, 0, 512, 680);
  g.fillStyle = "#1e2a5a"; rrect(g, 30, 30, 452, 620, 14); g.fill();
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,250,220,${0.4 + r() * 0.6})`; g.beginPath(); g.arc(40 + r() * 432, 40 + r() * 600, 1 + r() * 2.2, 0, Math.PI * 2); g.fill(); }
  const sg = g.createRadialGradient(30, 340, 20, 30, 340, 200); sg.addColorStop(0, "#fff6b0"); sg.addColorStop(0.5, "#ffb84a"); sg.addColorStop(1, "rgba(255,140,40,0)");
  g.fillStyle = sg; g.fillRect(30, 140, 230, 400);
  const P: [number, number, number, string][] = [[150, 120, 14, "#c8a080"], [200, 190, 22, "#f2c070"], [250, 260, 24, "#4a9ae8"], [290, 320, 18, "#e8603a"], [330, 400, 52, "#e8b07a"], [380, 510, 42, "#f0d090"], [420, 580, 28, "#8ae0e8"], [445, 630, 24, "#4a6ae8"]];
  g.lineWidth = 6; g.strokeStyle = INK;
  for (const [x, y, s, c] of P) {
    g.fillStyle = c; g.beginPath(); g.arc(x, y, s, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.arc(x - s * 0.35, y - s * 0.35, s * 0.3, 0, Math.PI * 2); g.fill();
  }
  g.strokeStyle = "#f6e2b0"; g.lineWidth = 8; ell(g, 380, 510, 78, 18, -0.3); g.stroke();
  g.strokeStyle = "#2a1c2a"; g.lineWidth = 6; rrect(g, 30, 30, 452, 620, 14); g.stroke();
});
/** the toy GLOBE (generic: soft blue sea, invented green-tan blobs, no names) */
export const globeTex = () => ctex("tlSGlobe", 512, 256, (g, r) => {
  g.fillStyle = "#4aa0e0"; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 14; i++) { const x = r() * 512, y = 40 + r() * 176; g.fillStyle = r() < 0.6 ? "#7ac05a" : "#d8b878"; for (let k = 0; k < 5; k++) { ell(g, x + (r() - 0.5) * 60, y + (r() - 0.5) * 30, 14 + r() * 26, 10 + r() * 18); g.fill(); } }
  g.strokeStyle = "rgba(255,255,255,0.3)"; g.lineWidth = 2; for (let y = 32; y < 256; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
});
/** the MOON disc (night only): drawMoonFace (fx_port: the SAME drawing as fx's MOONPORT card), R = 0.333 of the canvas so the
 *  halo (1.3 R) stays inside: a 0.9 m plane shows a 0.6 m disc (story MOON_D) */
export const MOON_PLANE = 1.5 * MOON_D;   // (cam) follows story MOON_D
export const moonTex = () => ctex("tlSMoon", 1024, 1024, (g) => { g.clearRect(0, 0, 1024, 1024); drawMoonFace(g, 512, 512, 512 * (MOON_D / MOON_PLANE)); });

// ======================================================================== GARDEN
/** the dewy LAWN (2 m tile): two greens, blade strokes, clover, a few daisies + dew sparkles */
export const lawnTex = () => ctex("tlSLawn", 1024, 1024, (g, r) => {
  g.fillStyle = "#6aae48"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 90; i++) blot(g, r() * 1024, r() * 1024, 40 + r() * 140, r() < 0.5 ? "140,200,90" : "70,130,50", 0.24, 1024, 1024);
  g.lineCap = "round";
  for (let i = 0; i < 9000; i++) {
    const x = r() * 1024, y = r() * 1024, l = 6 + r() * 12;
    g.strokeStyle = ["#5a9a3a", "#8ccc5c", "#6aae48", "#9ad866", "#4a8a34"][Math.floor(r() * 5)]; g.lineWidth = 1.5 + r();
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 5, y - l); g.stroke();
  }
  for (let i = 0; i < 40; i++) { const x = r() * 1024, y = r() * 1024; g.fillStyle = "#ffffff"; for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; ell(g, x + Math.cos(a) * 4, y + Math.sin(a) * 4, 3.5, 1.6, a); g.fill(); } g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill(); }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${0.35 + r() * 0.5})`; g.beginPath(); g.arc(r() * 1024, r() * 1024, 0.8 + r() * 1.4, 0, 7); g.fill(); }
});
/** the patio FLAGS (1.2 m tile): warm sandstone slabs, soft moss in the joints */
export const flagsTex = () => ctex("tlSFlags", 1024, 1024, (g, r) => {
  g.fillStyle = "#7a8a5a"; g.fillRect(0, 0, 1024, 1024);
  const rows = [0, 300, 560, 820, 1024];
  for (let j = 0; j < 4; j++) {
    let x = -r() * 200;
    while (x < 1024) {
      const w = 220 + r() * 200, y0 = rows[j] + 6, y1 = rows[j + 1] - 6;
      g.fillStyle = hsl(32 + r() * 10, 30 + r() * 12, 66 + r() * 10); rrect(g, x + 6, y0, w - 12, y1 - y0, 10); g.fill();
      for (let k = 0; k < 4; k++) blot(g, x + r() * w, y0 + r() * (y1 - y0), 30 + r() * 60, "120,90,60", 0.1, 1024, 1024);
      x += w;
    }
  }
  noise(g, 0, 0, 1024, 1024, r, 20000, 0.05);
});
/** the FENCE boards (a 2 m x 1.6 m panel): sage-painted feather-edge boards, weathered, a rail shadow */
export const fenceTex = () => ctex("tlSFence", 1024, 820, (g, r) => {
  for (let i = 0; i < 16; i++) {
    const x = i * 64;
    g.fillStyle = hsl(96 + r() * 10, 18 + r() * 8, 52 + r() * 8); g.fillRect(x, 0, 64, 820);
    for (let k = 0; k < 8; k++) { g.strokeStyle = "rgba(40,60,30,0.14)"; g.lineWidth = 1 + r() * 2; const xx = x + 6 + r() * 52; g.beginPath(); g.moveTo(xx, 0); g.lineTo(xx + (r() - 0.5) * 6, 820); g.stroke(); }
    g.fillStyle = "rgba(30,40,20,0.55)"; g.fillRect(x, 0, 3, 820);
    g.fillStyle = "rgba(240,255,220,0.2)"; g.fillRect(x + 3, 0, 3, 820);
    g.fillStyle = "rgba(30,40,20,0.3)"; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 32, -10); g.lineTo(x + 64, 0); g.fill();
  }
  for (const y of [120, 690]) { g.fillStyle = "rgba(30,40,20,0.25)"; g.fillRect(0, y, 1024, 18); }
  noise(g, 0, 0, 1024, 820, r, 9000, 0.04);
});
/** a neighbour's HOUSE FRONT (6 x 5.2 m wall below the eaves), 4 variants: brick or render, two floors of windows + a door,
 *  window boxes; `lit` = the same windows ONLY (warm curtains glowing) on black (the night layer, additive) */
const HOUSE_COLS = ["#e8c8a0", "#c8d8e0", "#f0d8c8", "#d8a080"];
export const houseTex = (v: number, lit = false) => ctex("tlSHouse" + v + (lit ? "L" : ""), 1024, 888, (g, r) => {
  const W = 1024, H = 888, m = W / 6;
  if (lit) { g.fillStyle = "#000000"; g.fillRect(0, 0, W, H); }
  else {
    g.fillStyle = HOUSE_COLS[v % 4]; g.fillRect(0, 0, W, H);
    if (v % 2 === 1) for (let y = 0, row = 0; y < H; y += m * 0.085, row++) for (let x = -(row % 2) * m * 0.125; x < W; x += m * 0.25) { g.fillStyle = hsl(12 + r() * 10, 40 + r() * 15, 46 + r() * 10); g.fillRect(x + 1, y + 1, m * 0.25 - 2, m * 0.085 - 2); }
    for (let i = 0; i < 20; i++) blot(g, r() * W, r() * H, 40 + r() * 120, "90,60,50", 0.08, W, H);
  }
  const win = (x: number, y: number, w: number, h: number, on: boolean) => {
    if (lit) { if (!on) return; const gr = g.createLinearGradient(x, y, x, y + h); gr.addColorStop(0, "#ffd890"); gr.addColorStop(1, "#ff9a4a"); g.fillStyle = gr; g.fillRect(x, y, w, h); g.fillStyle = "rgba(120,50,20,0.5)"; g.fillRect(x + w / 2 - 3, y, 6, h); g.fillRect(x, y + h * 0.45, w, 6); return; }
    g.fillStyle = "#f6f2ea"; g.fillRect(x - 10, y - 10, w + 20, h + 20);
    const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, "#5a6a8a"); gr.addColorStop(1, "#2a3450"); g.fillStyle = gr; g.fillRect(x, y, w, h);
    g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.moveTo(x, y + h * 0.7); g.lineTo(x + w * 0.5, y); g.lineTo(x + w * 0.7, y); g.lineTo(x, y + h); g.fill();
    g.fillStyle = "#f6f2ea"; g.fillRect(x + w / 2 - 4, y, 8, h); g.fillRect(x, y + h * 0.45, w, 8);
    g.fillStyle = "#e8e0d0"; g.fillRect(x - 16, y + h + 8, w + 32, 14);
  };
  const on = (k: number) => ((v * 5 + k * 3) % 4) < 2;
  win(0.7 * m, 0.7 * m, 1.1 * m, 1.3 * m, on(0)); win(4.2 * m, 0.7 * m, 1.1 * m, 1.3 * m, on(1));
  win(0.7 * m, 3.1 * m, 1.3 * m, 1.4 * m, on(2)); win(2.5 * m, 0.8 * m, 0.9 * m, 1.1 * m, on(3));
  if (!lit) {
    g.fillStyle = ["#d8443a", "#2f6a8a", "#3a8a4a", "#e8b23a"][v % 4]; g.fillRect(3.6 * m, 2.9 * m, 1.0 * m, 2.3 * m);
    g.fillStyle = "#f6f2ea"; g.fillRect(3.55 * m, 2.82 * m, 1.1 * m, 0.1 * m);
    g.fillStyle = "#e8c040"; g.beginPath(); g.arc(4.45 * m, 4.0 * m, 8, 0, 7); g.fill();
    for (let k = 0; k < 9; k++) { g.fillStyle = ["#e8443a", "#ffd23a", "#f08ab0", "#ffffff"][k % 4]; g.beginPath(); g.arc(0.6 * m + k * 0.15 * m, 3.1 * m + 1.45 * m + 18, 10, 0, 7); g.fill(); }
  }
});
/** the far HILLS + TREE LINE strip (alpha above): layered rolling hills, round trees, a distant church-less village of tiny
 *  roofs (no landmarks) */
export const hillsTex = () => ctex("tlSHills", 2048, 512, (g, r) => {
  g.clearRect(0, 0, 2048, 512);
  const layer = (y0: number, amp: number, col: string, f: number, ph: number) => {
    g.fillStyle = col; g.beginPath(); g.moveTo(0, 512);
    for (let x = 0; x <= 2048; x += 16) g.lineTo(x, y0 - amp * (0.6 * Math.sin(x * f + ph) + 0.4 * Math.sin(x * f * 2.7 + ph * 1.7)));
    g.lineTo(2048, 512); g.fill();
  };
  layer(250, 60, "#8aa0c8", 0.0031, 1.2);
  for (let i = 0; i < 26; i++) { const x = r() * 2048, y = 250 + r() * 40, s = 10 + r() * 14; g.fillStyle = "#7a90b8"; g.fillRect(x, y - s, s * 1.6, s); g.beginPath(); g.moveTo(x - 3, y - s); g.lineTo(x + s * 0.8, y - s * 1.8); g.lineTo(x + s * 1.6 + 3, y - s); g.fill(); }
  layer(330, 46, "#6a8a9a", 0.0047, 0.4);
  for (let i = 0; i < 90; i++) { const x = r() * 2048, y = 330 + r() * 30, s = 16 + r() * 26; g.fillStyle = r() < 0.5 ? "#5a7a7a" : "#4a6a6a"; g.beginPath(); g.arc(x, y - s * 0.5, s, 0, 7); g.fill(); }
  layer(420, 30, "#4a6a5a", 0.006, 2.2);
});

// ======================================================================== SPINE
/** the cavern WALL: warm pink-amber muscle fibres running vertically, soft bands + glossy streaks (1.6 m tile) */
export const muscleTex = () => ctex("tlSMuscle", 1024, 1024, (g, r) => {
  g.fillStyle = "#f0a08a"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 46; i++) {
    const x = (i / 46) * 1024, w = 1024 / 46;
    g.fillStyle = hsl(12 + r() * 16, 62 + r() * 12, 68 + r() * 9); g.fillRect(x, 0, w + 1, 1024);
    g.fillStyle = "rgba(120,40,40,0.25)"; g.fillRect(x, 0, 2, 1024);
    g.fillStyle = "rgba(255,220,190,0.25)"; g.fillRect(x + 3, 0, 2, 1024);
  }
  for (let i = 0; i < 2200; i++) { const x = r() * 1024, y = r() * 1024, l = 30 + r() * 120; g.strokeStyle = r() < 0.5 ? "rgba(255,210,180,0.12)" : "rgba(130,40,50,0.1)"; g.lineWidth = 1 + r() * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 6, y + l); g.stroke(); }
  for (let i = 0; i < 40; i++) blot(g, r() * 1024, r() * 1024, 60 + r() * 180, r() < 0.5 ? "255,200,150" : "170,70,80", 0.16, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 14000, 0.03);
});
/** BONE (pelvis, rib arches): warm ivory, soft porous speckle, faint growth lines (1 m tile) */
export const spineBoneTex = () => ctex("tlSBone", 1024, 1024, (g, r) => {
  g.fillStyle = "#f2e2c2"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 60; i++) blot(g, r() * 1024, r() * 1024, 50 + r() * 170, r() < 0.5 ? "255,246,226" : "214,186,140", 0.22, 1024, 1024);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(170,130,90,${0.08 + r() * 0.12})`; ell(g, r() * 1024, r() * 1024, 1.5 + r() * 4, 1 + r() * 3, r() * 3); g.fill(); }
  for (let i = 0; i < 30; i++) { g.strokeStyle = "rgba(190,150,100,0.12)"; g.lineWidth = 2; g.beginPath(); const y = r() * 1024; g.moveTo(0, y); g.bezierCurveTo(300, y + (r() - 0.5) * 60, 700, y + (r() - 0.5) * 60, 1024, y); g.stroke(); }
  noise(g, 0, 0, 1024, 1024, r, 12000, 0.03);
});
/** the fleshy cavern FLOOR: soft rose-amber, cushiony mottling, little glossy wet patches (2 m tile) */
export const fleshFloorTex = () => ctex("tlSFleshFloor", 1024, 1024, (g, r) => {
  g.fillStyle = "#e09478"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 120; i++) blot(g, r() * 1024, r() * 1024, 40 + r() * 140, r() < 0.5 ? "250,180,150" : "180,90,100", 0.2, 1024, 1024);
  for (let i = 0; i < 70; i++) { g.fillStyle = "rgba(255,230,210,0.18)"; ell(g, r() * 1024, r() * 1024, 6 + r() * 26, 3 + r() * 10, r() * 3); g.fill(); }
  for (let i = 0; i < 60; i++) { g.strokeStyle = "rgba(200,80,90,0.25)"; g.lineWidth = 2 + r() * 3; g.beginPath(); let x = r() * 1024, y = r() * 1024; g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (r() - 0.5) * 80; y += (r() - 0.5) * 80; g.lineTo(x, y); } g.stroke(); }
  noise(g, 0, 0, 1024, 1024, r, 14000, 0.03);
});

// ======================================================================== SPACE
/** the station's quilted padded PANEL (0.6 m tile): off-white fabric, diamond stitching, soft puffs, a seam border */
export const quiltTex = () => ctex("tlSQuilt", 1024, 1024, (g, r) => {
  g.fillStyle = "#eceef2"; g.fillRect(0, 0, 1024, 1024);
  const n = 6, s = 1024 / n;
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const x = i * s, y = j * s;
    const gr = g.createRadialGradient(x - s * 0.12, y - s * 0.12, 4, x, y, s * 0.62); gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(1, "rgba(190,196,214,0.5)");
    g.fillStyle = gr; g.beginPath(); g.moveTo(x, y - s * 0.5); g.lineTo(x + s * 0.5, y); g.lineTo(x, y + s * 0.5); g.lineTo(x - s * 0.5, y); g.closePath(); g.fill();
  }
  g.strokeStyle = "rgba(120,128,150,0.6)"; g.lineWidth = 3; g.setLineDash([10, 7]);
  for (let k = -2 * n; k <= 2 * n; k++) {
    const c = (k + 0.5) * s;
    g.beginPath(); g.moveTo(c, 0); g.lineTo(c - 1024, 1024); g.stroke();   // x + y = c
    g.beginPath(); g.moveTo(c, 0); g.lineTo(c + 1024, 1024); g.stroke();   // x - y = c
  }
  g.setLineDash([]);
  g.fillStyle = "rgba(120,128,150,0.5)"; g.fillRect(0, 0, 1024, 8); g.fillRect(0, 0, 8, 1024);
  g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(8, 8, 1016, 4); g.fillRect(8, 8, 4, 1016);
  noise(g, 0, 0, 1024, 1024, r, 12000, 0.025);
});
/** the deck GRILLE (0.5 m tile): light grey anodised plates with round holes, a few velcro squares */
export const grilleTex = () => ctex("tlSGrille", 512, 512, (g, r) => {
  g.fillStyle = "#b8bec8"; g.fillRect(0, 0, 512, 512);
  for (let y = 16; y < 512; y += 32) for (let x = 16 + ((y / 32) % 2) * 16; x < 512; x += 32) { g.fillStyle = "#5a6070"; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.arc(x - 1.5, y - 1.5, 3, 0, 7); g.fill(); }
  g.fillStyle = "rgba(40,44,56,0.6)"; g.fillRect(0, 0, 512, 5); g.fillRect(0, 0, 5, 512);
  noise(g, 0, 0, 512, 512, r, 5000, 0.04);
});
/** EARTH (equirect, 2048 x 1024): deep friendly blue seas, generic green / sand blobs (no real coastlines), swirly white cloud
 *  bands + a soft spiral storm */
export const earthTex = () => ctex("tlSEarth", 2048, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#2a6ad0"); gr.addColorStop(0.5, "#1e5ac4"); gr.addColorStop(1, "#2a6ad0");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 40; i++) blot(g, r() * 2048, r() * 1024, 80 + r() * 200, r() < 0.5 ? "60,140,230" : "20,70,170", 0.25, 2048, 1024);
  for (let i = 0; i < 9; i++) {
    const cx = r() * 2048, cy = 260 + r() * 500, s = 90 + r() * 150;
    for (let k = 0; k < 14; k++) {
      const x = cx + (r() - 0.5) * s * 2, y = cy + (r() - 0.5) * s;
      g.fillStyle = r() < 0.65 ? hsl(100 + r() * 30, 40, 44 + r() * 10) : hsl(38, 46, 64 + r() * 8);
      for (const ox of [0, -2048, 2048]) { ell(g, x + ox, y, 30 + r() * 70, 20 + r() * 40, r() * 3); g.fill(); }
    }
  }
  g.lineCap = "round";
  for (let i = 0; i < 70; i++) {
    const y = r() * 1024, x = r() * 2048, l = 200 + r() * 500;
    g.strokeStyle = `rgba(255,255,255,${0.35 + r() * 0.4})`; g.lineWidth = 8 + r() * 26;
    for (const ox of [0, -2048]) { g.beginPath(); g.moveTo(x + ox, y); g.bezierCurveTo(x + ox + l * 0.3, y - 30 + r() * 60, x + ox + l * 0.6, y - 30 + r() * 60, x + ox + l, y + (r() - 0.5) * 50); g.stroke(); }
  }
  for (const [sx, sy] of [[700, 420], [1500, 640]]) for (let k = 0; k < 40; k++) { const a = k * 0.45, rr = 6 + k * 3.2; g.fillStyle = "rgba(255,255,255,0.45)"; ell(g, sx + Math.cos(a) * rr, sy + Math.sin(a) * rr * 0.6, 14, 8, a); g.fill(); }
});
/** a little velcro / label-free STOWAGE BAG face (grey-white cloth, a zip, straps) */
export const bagTex = (v: number) => ctex("tlSBag" + v, 512, 384, (g, r) => {
  g.fillStyle = ["#e4e6ea", "#d8dce4", "#e8e4dc"][v % 3]; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 20; i++) blot(g, r() * 512, r() * 384, 40 + r() * 90, "150,156,170", 0.12, 512, 384);
  g.strokeStyle = "#7a808e"; g.lineWidth = 6; g.setLineDash([12, 8]); g.strokeRect(20, 20, 472, 344); g.setLineDash([]);
  g.fillStyle = "#5a6070"; g.fillRect(40, 60, 432, 12); for (let x = 44; x < 470; x += 10) { g.fillStyle = "#9aa0b0"; g.fillRect(x, 58, 5, 16); }
  g.fillStyle = "#3a4050"; rrect(g, 440, 54, 30, 24, 6); g.fill();
  g.fillStyle = ["#e8b23a", "#3a8ad0", "#d8503a"][v % 3]; g.fillRect(120, 0, 34, 384); g.fillRect(358, 0, 34, 384);
  noise(g, 0, 0, 512, 384, r, 4000, 0.04);
});
