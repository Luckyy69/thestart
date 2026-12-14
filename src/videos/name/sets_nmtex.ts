// OWNER: agent a (sets). "Name Gone" hand-painted canvas textures (all WORDLESS, no logos, no brands; calm at phone size, ink-friendly):
//   THE PARTY        the cream WEATHERBOARD house wall, the honey FENCE boards, terracotta patio flags, the mown lawn's soft clover.
//   THE REHEARSAL    plum quilted panels (gold buttons), warm honey floor boards, the PARTY VIEW out of the eye windows (soft focus: the
//   ROOM             lawn, the hedge, the string lights, Sam's blurry teal shape), the painted low sun, the ear hall's dusty-pink
//                    wainscot, blank framed posters (a star, a mask: no words), the round rug.
// (started from buzz sets_bztex: quilt / floor / view / sun recipes)
import { ctex, rng } from "../bridge/paint";
import { G, noise, blot } from "./sets_kit";

const TAU = Math.PI * 2, INK = "#241726";
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };

// ======================================================================== THE PARTY
/** cream WEATHERBOARDS (1 tile = 1 m; 6 boards, each with a soft lap shadow under its lip) */
export const weatherTex = () => ctex("nmWeather", 512, 512, (g, r) => {
  g.fillStyle = "#f6e6c8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 14; i++) blot(g, r() * 512, r() * 512, 60 + r() * 120, r() < 0.5 ? "255,250,232" : "214,190,160", 0.12, 512, 512);
  const n = 6, h = 512 / n;
  for (let k = 0; k < n; k++) {
    const y = k * h, gr = g.createLinearGradient(0, y, 0, y + h);
    gr.addColorStop(0, "rgba(120,90,110,0.28)"); gr.addColorStop(0.18, "rgba(255,250,235,0.16)"); gr.addColorStop(0.9, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(160,120,120,0.16)");
    g.fillStyle = gr; g.fillRect(0, y, 512, h);
    g.fillStyle = "rgba(90,60,80,0.55)"; g.fillRect(0, y, 512, 3);
  }
  noise(g, 0, 0, 512, 512, r, 2500, 0.025);
});
/** honey FENCE boards (vertical; 1 tile = 1 m wide x 1 m tall; 7 boards with dark gaps + a few knots) */
export const fenceTex = () => ctex("nmFence", 512, 512, (g, r) => {
  g.fillStyle = "#dca468"; g.fillRect(0, 0, 512, 512);
  const n = 7, w = 512 / n;
  for (let i = 0; i < n; i++) {
    const x = i * w, sh = (r() - 0.5) * 0.2;
    g.fillStyle = sh > 0 ? `rgba(255,220,160,${sh * 2})` : `rgba(140,80,40,${-sh * 2})`; g.fillRect(x, 0, w, 512);
    for (let k = 0; k < 6; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? "150,90,40" : "255,220,170"},${0.12 + 0.12 * r()})`; g.lineWidth = 1.5 + 2 * r(); const xx = x + 6 + (w - 12) * r(); g.beginPath(); g.moveTo(xx, 0); for (let y = 0; y <= 512; y += 48) g.lineTo(xx + 3 * Math.sin(y / 70 + k), y); g.stroke(); }
    if (r() < 0.5) { g.fillStyle = "rgba(120,70,30,0.45)"; ell(g, x + w * (0.3 + 0.4 * r()), 512 * r(), 5, 8); g.fill(); }
    g.fillStyle = "rgba(70,40,30,0.85)"; g.fillRect(x, 0, 4, 512);
  }
});
/** terracotta PATIO flags (1 tile = 1.2 m, 3 x 3 squares, soft mortar) */
export const patioTex = () => ctex("nmPatio", 512, 512, (g, r) => {
  g.fillStyle = "#b86a4e"; g.fillRect(0, 0, 512, 512);
  const n = 3, s = 512 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const c = ["#d07a56", "#c87050", "#d8865e", "#c4684a"][Math.floor(r() * 4)];
    g.fillStyle = c; g.fillRect(i * s + 4, j * s + 4, s - 8, s - 8);
    blot(g, i * s + s / 2, j * s + s / 2, s * 0.5, r() < 0.5 ? "255,200,160" : "150,70,50", 0.18, 512, 512);
  }
  noise(g, 0, 0, 512, 512, r, 3000, 0.03);
});

// ======================================================================== THE REHEARSAL ROOM
/** plum quilted panels (1 tile = one 0.6 m panel): a soft pillow gradient, a stitched inset, gold buttons at the corners */
export const plumQuiltTex = () => ctex("nmPlumQ", 512, 512, (g, r) => {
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
export const honeyBoardTex = () => ctex("nmHoneyBd", 1024, 1024, (g, r) => {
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
/** the ear hall's dusty-pink WAINSCOT wall (1 tile = 1 m wide x 1 m tall): a raised panel below a gold dado line, soft plaster above */
export const hallTex = () => ctex("nmHall", 512, 512, (g, r) => {
  g.fillStyle = "#f0b0a8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 10; i++) blot(g, r() * 512, r() * 512, 60 + r() * 100, r() < 0.5 ? "255,220,214" : "200,120,130", 0.12, 512, 512);
  // the lower half: a raised panel (light top-left bevel, dark bottom-right)
  g.fillStyle = "#e0949a"; g.fillRect(0, 256, 512, 256);
  g.fillStyle = "#eca8ac"; g.fillRect(60, 300, 392, 170);
  g.strokeStyle = "rgba(255,230,226,0.8)"; g.lineWidth = 6; g.beginPath(); g.moveTo(60, 470); g.lineTo(60, 300); g.lineTo(452, 300); g.stroke();
  g.strokeStyle = "rgba(140,60,80,0.55)"; g.beginPath(); g.moveTo(452, 300); g.lineTo(452, 470); g.lineTo(60, 470); g.stroke();
  g.fillStyle = "#e0b040"; g.fillRect(0, 244, 512, 14); g.fillStyle = "rgba(255,240,190,0.8)"; g.fillRect(0, 245, 512, 4);
  noise(g, 0, 0, 512, 512, r, 2000, 0.02);
});
/** THE VIEW OUT of his eye windows: the garden party at golden hour in soft focus (the lawn, the back hedge, the string lights, Sam's
 *  blurry teal shape + a guest), transparent above a soft top edge (the sky + the painted sun read above it) */
export const partyViewTex = () => ctex("nmPartyView", 2048, 1024, (g) => {
  const W = 2048, H = 1024, hz = 0.6;
  g.clearRect(0, 0, W, H);
  const soft = (f: () => void, blur: number) => { g.save(); g.filter = `blur(${blur}px)`; f(); g.restore(); };
  // far treetops + the neighbours' low roofs in warm haze
  soft(() => {
    g.fillStyle = "#c89a8a"; for (let i = 0; i < 9; i++) { const x = i * 260 - 60, h2 = 50 + ((i * 37) % 4) * 18; g.beginPath(); g.moveTo(x, H * hz - 10); g.lineTo(x + 120, H * hz - h2 - 50); g.lineTo(x + 240, H * hz - 10); g.fill(); }
    g.fillStyle = "#9aa87a"; for (let i = 0; i < 14; i++) { ell(g, i * 160 + 40, H * hz - 40 - ((i * 53) % 3) * 18, 110, 80); g.fill(); }
  }, 10);
  // the back fence + the hedge
  soft(() => {
    g.fillStyle = "#e0a868"; g.fillRect(0, H * (hz - 0.06), W, H * 0.1);
    g.fillStyle = "#3e8a4a"; for (let i = 0; i < 10; i++) { ell(g, i * 230, H * (hz - 0.02), 150, 70); g.fill(); }
  }, 8);
  // the lawn toward the lens
  soft(() => {
    const lg = g.createLinearGradient(0, H * hz, 0, H); lg.addColorStop(0, "#8ac85a"); lg.addColorStop(1, "#5aa840");
    g.fillStyle = lg; g.fillRect(0, H * (hz + 0.02), W, H);
  }, 4);
  // the string lights (two sagging wires of warm dots)
  soft(() => {
    for (const [y0, sag] of [[0.36, 0.1], [0.4, 0.08]]) {
      g.strokeStyle = "rgba(60,40,50,0.6)"; g.lineWidth = 4; g.beginPath();
      for (let x = 0; x <= W; x += 32) { const u = x / W; const y = H * (y0 + sag * Math.sin(Math.PI * ((u * 2) % 1))); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      for (let x = 40; x < W; x += 110) { const u = x / W, y = H * (y0 + sag * Math.sin(Math.PI * ((u * 2) % 1))) + 14; g.fillStyle = "rgba(255,240,180,0.95)"; ell(g, x, y, 12, 14); g.fill(); g.fillStyle = "rgba(255,210,120,0.25)"; ell(g, x, y, 34, 34); g.fill(); }
    }
  }, 3);
  // Sam's blurry teal shape (left of centre) + a far guest + the grill (right)
  soft(() => {
    g.fillStyle = "#2ab0a8"; ell(g, W * 0.36, H * 0.86, 120, 190); g.fill();
    g.fillStyle = "#c88a5a"; ell(g, W * 0.36, H * 0.6, 92, 100); g.fill();
    g.fillStyle = "#2a1c1a"; ell(g, W * 0.36, H * 0.53, 96, 54); g.fill();
    g.fillStyle = "#e8603a"; ell(g, W * 0.78, H * 0.68, 40, 64); g.fill(); g.fillStyle = "#ffcfa6"; ell(g, W * 0.78, H * 0.6, 30, 32); g.fill();
    g.fillStyle = "#2a2a30"; ell(g, W * 0.86, H * 0.7, 46, 34); g.fill(); g.fillRect(W * 0.86 - 4, H * 0.7, 8, 90);
  }, 9);
  // a golden haze toward the sun + soft fade at the top
  const hzg = g.createRadialGradient(W * 0.5, H * (hz - 0.12), 10, W * 0.5, H * (hz - 0.12), W * 0.5);
  hzg.addColorStop(0, "rgba(255,226,160,0.55)"); hzg.addColorStop(1, "rgba(255,200,150,0.05)");
  g.globalCompositeOperation = "source-atop"; g.fillStyle = hzg; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "destination-in";
  const fade = g.createLinearGradient(0, H * 0.14, 0, H * 0.42); fade.addColorStop(0, "rgba(0,0,0,0)"); fade.addColorStop(1, "rgba(0,0,0,1)");
  g.fillStyle = fade; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "source-over";
});
/** THE SKY CARD behind the eye windows (1 px = 2 cm; bottom = 1 m below the floor, top = 15 m up at the card): the head look's warm sky
 *  gradient (low peach -> salmon -> lilac -> blue), soft */
export const headSkyTex = () => ctex("nmHeadSky", 64, 1024, (g) => {
  const gr = g.createLinearGradient(0, 1024, 0, 0), y = (m: number) => (m + 1) / 16;
  gr.addColorStop(0, "#ffc890"); gr.addColorStop(y(1.6), "#ffc890"); gr.addColorStop(y(2.3), "#ffb482"); gr.addColorStop(y(3.6), "#f09482");
  gr.addColorStop(y(6.5), "#c890c8"); gr.addColorStop(1, "#8a88d8");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 1024);
});
/** the painted low sun (the view out): a hot core, a crisp warm rim, a soft halo */
export const sunTex = () => ctex("nmSun", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const h = g.createRadialGradient(256, 256, 60, 256, 256, 256);
  h.addColorStop(0, "rgba(255,190,110,0.75)"); h.addColorStop(0.35, "rgba(255,170,90,0.35)"); h.addColorStop(1, "rgba(255,150,80,0)");
  g.fillStyle = h; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffb43c"; g.beginPath(); g.arc(256, 256, 92, 0, TAU); g.fill();
  const c = g.createRadialGradient(240, 240, 0, 256, 256, 80);
  c.addColorStop(0, "#fffef2"); c.addColorStop(0.7, "#fff3b0"); c.addColorStop(1, "#ffe070");
  g.fillStyle = c; g.beginPath(); g.arc(256, 256, 80, 0, TAU); g.fill();
});
/** a blank framed POSTER (no words): kind 0 = a big gold star on teal, 1 = a comedy mask on coral, 2 = a spotlight circle + bow on navy */
export const posterTex = (kind: number) => ctex("nmPoster" + kind, 256, 352, (g, r) => {
  const bg = ["#2a8a8a", "#e8705a", "#2a3a7a"][kind % 3];
  g.fillStyle = bg; g.fillRect(0, 0, 256, 352);
  blot(g, 128, 150, 160, "255,240,210", 0.18, 256, 352);
  g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 6;
  if (kind % 3 === 0) {
    g.fillStyle = "#ffd23a"; g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU - Math.PI / 2, rr = k % 2 ? 36 : 84; g.lineTo(128 + Math.cos(a) * rr, 160 + Math.sin(a) * rr); } g.closePath(); g.fill(); g.stroke();
  } else if (kind % 3 === 1) {
    g.fillStyle = "#fff4dc"; ell(g, 128, 160, 78, 92); g.fill(); g.stroke();
    g.fillStyle = INK; ell(g, 98, 140, 16, 12, -0.3); g.fill(); ell(g, 158, 140, 16, 12, 0.3); g.fill();
    g.lineWidth = 8; g.beginPath(); g.arc(128, 180, 40, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  } else {
    const sp = g.createRadialGradient(128, 170, 8, 128, 170, 96); sp.addColorStop(0, "rgba(255,240,190,1)"); sp.addColorStop(1, "rgba(255,220,150,0)");
    g.fillStyle = sp; ell(g, 128, 170, 96, 96); g.fill();
    g.fillStyle = "#e0303a"; g.beginPath(); g.moveTo(128, 170); g.lineTo(80, 140); g.lineTo(80, 200); g.closePath(); g.moveTo(128, 170); g.lineTo(176, 140); g.lineTo(176, 200); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#e0303a"; ell(g, 128, 170, 14, 14); g.fill(); g.stroke();
  }
  // four little bulbs along the bottom (no words)
  for (let k = 0; k < 4; k++) { g.fillStyle = "#fff0b0"; ell(g, 48 + k * 53, 300, 12, 12); g.fill(); g.lineWidth = 3; g.stroke(); }
  noise(g, 0, 0, 256, 352, r, 900, 0.03);
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 6; g.strokeRect(10, 10, 236, 332);
});
export { rng };
