// OWNER: agent a (sets). "Contagious Itch" hand-painted canvas textures (all WORDLESS, no logos, no brands; calm at phone size, ink-friendly):
//   THE PARK      pale GRAVEL (the path), honey bench SLATS (wood grain), a soft clover-free lawn tint is grassHD (bridge).
//   ITCH HQ       plum quilted panels (gold buttons), warm honey floor boards, THE VIEW OUT of the eye windows (the golden park in soft focus:
//                 the lawn, the far trees, a lamp post, a bench), the sky card, the painted low sun, a blank framed picture (a heart-free
//                 landscape: hills + a sun, no words).
// (started from name sets_nmtex: quilt / floor / view / sun recipes)
import { ctex } from "../bridge/paint";
import { G, noise, blot } from "./sets_kit";

const TAU = Math.PI * 2, INK = "#241726";
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };

// ======================================================================== THE PARK
/** pale warm GRAVEL (1 tile = 1 m): a soft sandy base, fine pebbles with a lit top + a blue-violet shade dot (reads as texture, never noise) */
export const gravelTex = () => ctex("itGravel", 1024, 1024, (g, r) => {
  g.fillStyle = "#e6d2ae"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 26; i++) blot(g, r() * 1024, r() * 1024, 90 + r() * 200, r() < 0.5 ? "255,240,214" : "196,170,140", 0.14, 1024, 1024);
  const cols = ["#d8c09a", "#cdb48e", "#efe0c2", "#c8a88a", "#e0cfb0", "#b8a49a"];
  for (let i = 0; i < 2600; i++) {
    const x = r() * 1024, y = r() * 1024, s = 2.5 + 6 * r() * r(), c = cols[Math.floor(r() * cols.length)], a = r() * TAU;
    g.fillStyle = "rgba(120,96,130,0.32)"; ell(g, x + s * 0.3, y + s * 0.35, s, s * 0.72, a); g.fill();
    g.fillStyle = c; ell(g, x, y, s, s * 0.72, a); g.fill();
    if (s > 4) { g.fillStyle = "rgba(255,250,236,0.55)"; ell(g, x - s * 0.25, y - s * 0.25, s * 0.38, s * 0.26, a); g.fill(); }
  }
  noise(g, 0, 0, 1024, 1024, r, 6000, 0.03);
});
/** honey bench SLAT wood (1 tile = 1 m along the grain (u), 0.25 m across): soft grain lines, a darker edge band */
export const slatTex = () => ctex("itSlat", 1024, 256, (g, r) => {
  g.fillStyle = "#d29a5c"; g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 8; i++) blot(g, r() * 1024, r() * 256, 80 + r() * 160, r() < 0.5 ? "255,214,160" : "150,90,46", 0.16, 1024, 256);
  for (let k = 0; k < 26; k++) {
    g.strokeStyle = `rgba(${r() < 0.6 ? "130,72,34" : "255,222,170"},${0.12 + 0.16 * r()})`; g.lineWidth = 1.5 + 2.5 * r();
    const y0 = 256 * r(); g.beginPath(); g.moveTo(0, y0);
    for (let x = 0; x <= 1024; x += 64) g.lineTo(x, y0 + 6 * Math.sin(x / 140 + k) + 3 * Math.sin(x / 47 + k * 2));
    g.stroke();
  }
  for (let i = 0; i < 2; i++) { const x = 1024 * r(), y = 60 + 136 * r(); g.fillStyle = "rgba(120,64,30,0.45)"; ell(g, x, y, 14, 7); g.fill(); g.strokeStyle = "rgba(120,64,30,0.3)"; g.lineWidth = 2; ell(g, x, y, 24, 12); g.stroke(); }
  g.fillStyle = "rgba(255,232,190,0.35)"; g.fillRect(0, 0, 1024, 10);
  g.fillStyle = "rgba(110,60,30,0.35)"; g.fillRect(0, 244, 1024, 12);
});

// ======================================================================== ITCH HQ
/** plum quilted panels (1 tile = one 0.6 m panel): a soft pillow gradient, a stitched inset, gold buttons at the corners */
export const plumQuiltTex = () => ctex("itPlumQ", 512, 512, (g, r) => {
  g.fillStyle = "#8a4a86"; g.fillRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(256, 236, 20, 256, 256, 330); gr.addColorStop(0, "rgba(236,170,220,0.7)"); gr.addColorStop(0.6, "rgba(180,110,170,0.28)"); gr.addColorStop(1, "rgba(60,20,70,0.5)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) blot(g, r() * 512, r() * 512, 60 + r() * 120, r() < 0.5 ? "240,190,230" : "70,30,80", 0.08, 512, 512);
  g.strokeStyle = "rgba(60,20,70,0.55)"; g.lineWidth = 7; g.strokeRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(255,210,240,0.35)"; g.lineWidth = 4; g.strokeRect(9, 9, 494, 494);
  g.setLineDash([16, 12]); g.strokeStyle = "rgba(255,210,120,0.4)"; g.lineWidth = 3; g.strokeRect(30, 30, 452, 452); g.setLineDash([]);
  for (const [x, y] of [[0, 0], [512, 0], [0, 512], [512, 512]]) { g.fillStyle = "#e0b040"; ell(g, x, y, 20, 20); g.fill(); g.fillStyle = "rgba(255,244,200,0.9)"; ell(g, x - 5, y - 6, 8, 7); g.fill(); }
  noise(g, 0, 0, 512, 512, r, 3000, 0.02);
});
/** warm honey floor boards (1 tile = 1 m) */
export const honeyBoardTex = () => ctex("itHoneyBd", 1024, 1024, (g, r) => {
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
/** THE VIEW OUT of his eye windows: the golden-hour PARK in soft focus (far trees, the hedge, a lamp post, the lawn, a bench), transparent
 *  above a soft top edge (the sky card + the painted sun read above it) */
export const parkViewTex = () => ctex("itParkView", 2048, 1024, (g) => {
  const W = 2048, H = 1024, hz = 0.6;
  g.clearRect(0, 0, W, H);
  const soft = (f: () => void, blur: number) => { g.save(); g.filter = `blur(${blur}px)`; f(); g.restore(); };
  // a far hazy skyline + round tree crowns in warm haze
  soft(() => {
    g.fillStyle = "#c8a0b4"; for (let i = 0; i < 16; i++) { const x = i * 136 - 30, hh = 40 + ((i * 53) % 5) * 22; g.fillRect(x, H * hz - hh - 30, 90 + ((i * 31) % 3) * 20, hh + 40); }
    g.fillStyle = "#98a878"; for (let i = 0; i < 14; i++) { ell(g, i * 160 + 40, H * hz - 46 - ((i * 53) % 3) * 22, 120, 92); g.fill(); }
  }, 10);
  // the hedge
  soft(() => { g.fillStyle = "#3e8a4a"; for (let i = 0; i < 10; i++) { ell(g, i * 230, H * (hz - 0.01), 150, 60); g.fill(); } }, 8);
  // the lawn toward the lens
  soft(() => {
    const lg = g.createLinearGradient(0, H * hz, 0, H); lg.addColorStop(0, "#8ac85a"); lg.addColorStop(1, "#5aa840");
    g.fillStyle = lg; g.fillRect(0, H * (hz + 0.02), W, H);
    g.fillStyle = "#ead8b4"; g.beginPath(); g.moveTo(0, H * 0.84); g.bezierCurveTo(W * 0.4, H * 0.76, W * 0.6, H * 0.8, W, H * 0.74); g.lineTo(W, H * 0.86); g.bezierCurveTo(W * 0.6, H * 0.92, W * 0.4, H * 0.9, 0, H * 0.98); g.fill();
  }, 5);
  // a black lamp post with a warm lantern (left) + a honey bench (right)
  soft(() => {
    g.fillStyle = "#2a2a34"; g.fillRect(W * 0.22 - 7, H * 0.36, 14, H * 0.5);
    g.fillStyle = "#ffd890"; ell(g, W * 0.22, H * 0.34, 24, 30); g.fill(); g.fillStyle = "rgba(255,220,150,0.3)"; ell(g, W * 0.22, H * 0.34, 70, 70); g.fill();
    g.fillStyle = "#c8945a"; g.fillRect(W * 0.68, H * 0.7, 300, 22); g.fillRect(W * 0.68, H * 0.62, 300, 16);
    g.fillStyle = "#2a4a3a"; g.fillRect(W * 0.68 - 6, H * 0.6, 14, 120); g.fillRect(W * 0.68 + 292, H * 0.6, 14, 120);
  }, 6);
  // a golden haze toward the sun + a soft fade at the top
  const hzg = g.createRadialGradient(W * 0.5, H * (hz - 0.12), 10, W * 0.5, H * (hz - 0.12), W * 0.5);
  hzg.addColorStop(0, "rgba(255,226,160,0.55)"); hzg.addColorStop(1, "rgba(255,200,150,0.05)");
  g.globalCompositeOperation = "source-atop"; g.fillStyle = hzg; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "destination-in";
  const fade = g.createLinearGradient(0, H * 0.14, 0, H * 0.4); fade.addColorStop(0, "rgba(0,0,0,0)"); fade.addColorStop(1, "rgba(0,0,0,1)");
  g.fillStyle = fade; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "source-over";
});
/** THE SKY CARD behind the eye windows (1 px = 2 cm; bottom = 1 m below the floor, top = 15 m up at the card): the hq look's warm sky */
export const headSkyTex = () => ctex("itHeadSky", 64, 1024, (g) => {
  const gr = g.createLinearGradient(0, 1024, 0, 0), y = (m: number) => (m + 1) / 16;
  gr.addColorStop(0, "#ffc890"); gr.addColorStop(y(1.6), "#ffc890"); gr.addColorStop(y(2.4), "#ffb482"); gr.addColorStop(y(3.6), "#f09482");
  gr.addColorStop(y(6.5), "#c890c8"); gr.addColorStop(1, "#8a88d8");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 1024);
});
/** the painted low sun (the view out): a hot core, a crisp warm rim, a soft halo */
export const sunTex = () => ctex("itSun", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const h = g.createRadialGradient(256, 256, 60, 256, 256, 256);
  h.addColorStop(0, "rgba(255,190,110,0.75)"); h.addColorStop(0.35, "rgba(255,170,90,0.35)"); h.addColorStop(1, "rgba(255,150,80,0)");
  g.fillStyle = h; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffb43c"; g.beginPath(); g.arc(256, 256, 92, 0, TAU); g.fill();
  const c = g.createRadialGradient(240, 240, 0, 256, 256, 80);
  c.addColorStop(0, "#fffef2"); c.addColorStop(0.7, "#fff3b0"); c.addColorStop(1, "#ffe070");
  g.fillStyle = c; g.beginPath(); g.arc(256, 256, 80, 0, TAU); g.fill();
});
/** a blank framed PICTURE (no words): kind 0 = green hills + a low sun on peach, 1 = a teal sea + a sailboat */
export const pictureTex = (kind: number) => ctex("itPic" + kind, 320, 256, (g, r) => {
  const sky = g.createLinearGradient(0, 0, 0, 256); sky.addColorStop(0, kind ? "#8ac8e8" : "#ffc890"); sky.addColorStop(1, kind ? "#e8f4f0" : "#ff9a78");
  g.fillStyle = sky; g.fillRect(0, 0, 320, 256);
  g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 5;
  if (!kind) {
    g.fillStyle = "#ffe070"; ell(g, 210, 130, 34, 34); g.fill(); g.stroke();
    g.fillStyle = "#7cc04a"; g.beginPath(); g.moveTo(0, 190); g.bezierCurveTo(80, 120, 150, 150, 200, 180); g.bezierCurveTo(250, 150, 300, 150, 320, 170); g.lineTo(320, 256); g.lineTo(0, 256); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#4a9a3a"; g.beginPath(); g.moveTo(0, 230); g.bezierCurveTo(120, 190, 220, 210, 320, 220); g.lineTo(320, 256); g.lineTo(0, 256); g.closePath(); g.fill(); g.stroke();
  } else {
    g.fillStyle = "#2a9aa8"; g.fillRect(0, 170, 320, 86); g.beginPath(); g.moveTo(0, 170); g.lineTo(320, 170); g.stroke();
    g.fillStyle = "#fff4dc"; g.beginPath(); g.moveTo(160, 70); g.lineTo(160, 150); g.lineTo(212, 150); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#e0503a"; g.beginPath(); g.moveTo(120, 158); g.lineTo(220, 158); g.lineTo(204, 178); g.lineTo(136, 178); g.closePath(); g.fill(); g.stroke();
  }
  noise(g, 0, 0, 320, 256, r, 900, 0.03);
});
