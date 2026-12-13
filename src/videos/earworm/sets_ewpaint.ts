// OWNER: agent a (sets). "Earworm" hand-painted canvas textures for the three places (all WORDLESS, calm at phone size, ink-friendly):
//   THE KITCHEN   terracotta floor tiles, butter-yellow plaster, the white tile splashback, the cream ceiling, sage cupboard doors.
//   THE HEAD      lilac-pink quilted panels, the plum floor boards, record-sleeve rows (no text), framed ♪ pictures.
//   BACKSTAGE     red-velvet folds, the soft red-velvet palate, gold trim.
//   SHARED        THE VIEW OUT (his warm sunny kitchen seen from inside his head / mouth: soft focus, no hard detail, transparent sky
//                 band on top so the world sky + the sun disc show above it).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { G, noise, blot, rrect } from "./sets_kit";

const TAU = Math.PI * 2;
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };
const rgb = (h: string) => { const c = new THREE.Color(h); return `${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)}`; };

// ======================================================================== THE KITCHEN
/** terracotta floor tiles (1 tile = 0.6 m: 2 x 2 tiles of 0.3 m), warm cream grout, soft sheen + gentle colour drift per tile */
export const terraTex = () => ctex("ewPTerra", 512, 512, (g, r) => {
  g.fillStyle = "#e8cdb0"; g.fillRect(0, 0, 512, 512);
  const cols = ["#d8784a", "#cc6e44", "#e0845a", "#d27248"];
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    const x = i * 256, y = j * 256;
    g.fillStyle = cols[(i + 2 * j + Math.floor(r() * 2)) % 4]; rrect(g, x + 7, y + 7, 242, 242, 16); g.fill();
    const sh = g.createRadialGradient(x + 90, y + 80, 6, x + 128, y + 128, 170); sh.addColorStop(0, "rgba(255,210,170,0.28)"); sh.addColorStop(1, "rgba(150,60,30,0.12)");
    g.fillStyle = sh; rrect(g, x + 7, y + 7, 242, 242, 16); g.fill();
    for (let k = 0; k < 5; k++) blot(g, x + 30 + r() * 196, y + 30 + r() * 196, 40 + r() * 60, r() < 0.5 ? "170,80,46" : "240,150,110", 0.1, 4096, 4096);
    g.strokeStyle = "rgba(120,50,30,0.35)"; g.lineWidth = 3; rrect(g, x + 7, y + 7, 242, 242, 16); g.stroke();
  }
  noise(g, 0, 0, 512, 512, r, 5000, 0.035);
});
/** butter-yellow plaster (1 tile = 1.6 m): soft warm mottling only */
export const butterTex = () => ctex("ewPButter", 512, 512, (g, r) => {
  g.fillStyle = "#ffe08a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 36; i++) blot(g, r() * 512, r() * 512, 60 + r() * 150, r() < 0.5 ? "255,238,170" : "236,196,110", 0.12, 512, 512);
  noise(g, 0, 0, 512, 512, r, 4000, 0.02);
});
/** the lower wall band (1 tile = 0.8 m wide x 0.9 m): soft mint tongue-and-groove boards */
export const mintBoardTex = () => ctex("ewPMintBd", 512, 512, (g, r) => {
  g.fillStyle = "#a8dcc0"; g.fillRect(0, 0, 512, 512);
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) {
    const x = i * w; g.fillStyle = `rgba(${r() < 0.5 ? "255,255,240" : "60,120,96"},${0.04 + 0.05 * r()})`; g.fillRect(x, 0, w, 512);
    g.fillStyle = "rgba(60,110,90,0.55)"; g.fillRect(x, 0, 4, 512); g.fillStyle = "rgba(240,255,248,0.5)"; g.fillRect(x + 4, 0, 3, 512);
  }
  noise(g, 0, 0, 512, 512, r, 3000, 0.02);
});
/** the white tile splashback (1 tile = 0.6 m: 4 x 4 tiles of 0.15 m), pale grout, a soft glaze highlight per tile */
export const splashTex = () => ctex("ewPSplash", 512, 512, (g, r) => {
  g.fillStyle = "#c8cfd8"; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128, y = j * 128;
    g.fillStyle = (i + j) % 5 === 3 ? "#e8f4f0" : "#fbfaf6"; rrect(g, x + 4, y + 4, 120, 120, 10); g.fill();
    const sh = g.createLinearGradient(x, y, x + 128, y + 128); sh.addColorStop(0, "rgba(255,255,255,0.7)"); sh.addColorStop(0.5, "rgba(255,255,255,0)"); sh.addColorStop(1, "rgba(170,180,200,0.25)");
    g.fillStyle = sh; rrect(g, x + 4, y + 4, 120, 120, 10); g.fill();
    g.fillStyle = "rgba(255,255,255,0.85)"; ell(g, x + 34, y + 30, 14, 6, -0.6); g.fill();
  }
  noise(g, 0, 0, 512, 512, r, 2000, 0.02);
});
/** the warm cream ceiling (1 tile = 2 m) */
export const creamCeilTex = () => ctex("ewPCeil", 512, 512, (g, r) => {
  g.fillStyle = "#fff4dc"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 30; i++) blot(g, r() * 512, r() * 512, 80 + r() * 160, r() < 0.5 ? "255,250,236" : "240,226,200", 0.16, 512, 512);
  noise(g, 0, 0, 512, 512, r, 3000, 0.015);
});

// ======================================================================== THE JUKEBOX ROOM
/** lilac-pink quilted panels (1 tile = 0.6 m, matched to the pillow displacement): soft puffs, gentle seams, a brass button per crossing */
export const lilacQuiltTex = () => ctex("ewPLilacQ", 512, 512, (g, r) => {
  g.fillStyle = "#e4b0de"; g.fillRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(256, 236, 20, 256, 256, 330); gr.addColorStop(0, "rgba(255,226,246,0.9)"); gr.addColorStop(0.6, "rgba(240,190,232,0.3)"); gr.addColorStop(1, "rgba(160,100,170,0.5)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 18; i++) blot(g, r() * 512, r() * 512, 60 + r() * 120, r() < 0.5 ? "255,226,248" : "200,140,200", 0.1, 512, 512);
  g.strokeStyle = "rgba(140,80,150,0.5)"; g.lineWidth = 7; g.strokeRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(255,230,250,0.45)"; g.lineWidth = 4; g.strokeRect(9, 9, 494, 494);
  g.setLineDash([16, 12]); g.strokeStyle = "rgba(170,100,170,0.32)"; g.lineWidth = 3; g.strokeRect(30, 30, 452, 452); g.setLineDash([]);
  for (const [x, y] of [[0, 0], [512, 0], [0, 512], [512, 512]]) { g.fillStyle = "#d8a83a"; ell(g, x, y, 20, 20); g.fill(); g.fillStyle = "rgba(255,240,190,0.85)"; ell(g, x - 5, y - 6, 8, 7); g.fill(); }
  noise(g, 0, 0, 512, 512, r, 3000, 0.02);
});
/** the plum floor boards (1 tile = 1 m) */
export const plumBoardTex = () => ctex("ewPPlumBd", 1024, 1024, (g, r) => {
  g.fillStyle = "#9a6aa8"; g.fillRect(0, 0, 1024, 1024);
  const n = 5, h = 1024 / n;
  for (let i = 0; i < n; i++) {
    const x = i * h, sh = (r() - 0.5) * 0.16;
    g.fillStyle = sh > 0 ? `rgba(220,170,230,${sh * 2.5})` : `rgba(70,30,80,${-sh * 2.5})`; g.fillRect(x, 0, h, 1024);
    for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? "100,50,110" : "200,150,210"},${0.1 + 0.12 * r()})`; g.lineWidth = 2 + 3 * r(); const xx = x + 10 + (h - 20) * r(); g.beginPath(); g.moveTo(xx, 0); for (let y = 0; y <= 1024; y += 64) g.lineTo(xx + 4 * Math.sin(y / 90 + k), y); g.stroke(); }
    g.fillStyle = "rgba(60,24,70,0.75)"; g.fillRect(x, 0, 4, 1024);
    const j = (i % 2 ? 0.3 : 0.8) * 1024 + (r() - 0.5) * 120; g.fillRect(x, j, h, 4);
  }
});
/** a row of RECORD SLEEVES on a shelf (no text): bold flat colours, simple shapes (a circle, stripes, a star, a ♪ blob), transparent above */
export const sleevesTex = (seed: number) => ctex("ewPSleeves" + seed, 1024, 256, (g, r) => {
  g.clearRect(0, 0, 1024, 256);
  const pal = ["#ff5a6a", "#ffd23a", "#4aa8ff", "#5ab85a", "#ff9a4a", "#c88aff", "#2ad0c0", "#ffffff", "#e0303a"];
  let x = 8 + r() * 10;
  while (x < 1000) {
    const w = r() < 0.7 ? 18 + r() * 10 : 150 + r() * 40, h = 200 + r() * 40, tilt = w > 100 ? (r() - 0.5) * 0.12 : 0;
    if (x + w > 1016) break;
    g.save(); g.translate(x + w / 2, 256); g.rotate(tilt);
    const c = pal[Math.floor(r() * pal.length)];
    g.fillStyle = c; g.fillRect(-w / 2, -h, w, h); g.strokeStyle = "#241726"; g.lineWidth = 4; g.strokeRect(-w / 2, -h, w, h);
    if (w > 100) {   // a face-out sleeve: a simple graphic
      const k = Math.floor(r() * 4), c2 = pal[(pal.indexOf(c) + 3) % pal.length];
      g.fillStyle = c2;
      if (k === 0) { ell(g, 0, -h / 2, w * 0.3, w * 0.3); g.fill(); g.fillStyle = "#241726"; ell(g, 0, -h / 2, 8, 8); g.fill(); }
      else if (k === 1) for (let s = 0; s < 4; s++) g.fillRect(-w / 2, -h + 24 + s * 44, w, 18);
      else if (k === 2) { g.beginPath(); for (let q = 0; q < 10; q++) { const a = (q / 10) * TAU - Math.PI / 2, rr = q % 2 ? 22 : 52; g.lineTo(Math.cos(a) * rr, -h / 2 + Math.sin(a) * rr); } g.closePath(); g.fill(); }
      else { ell(g, -10, -h / 2 + 30, 26, 20, -0.4); g.fill(); g.fillRect(10, -h / 2 - 50, 10, 82); }
    } else { g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(-w / 2 + 3, -h + 10, 4, h - 20); }
    g.restore();
    x += w + 2;
  }
});
/** a framed ♪ picture (k: 0 a ♪ on a sunset, 1 a ♫ on mint, 2 a tiny record) */
export const noteArtTex = (k: 0 | 1 | 2) => ctex("ewPNoteArt" + k, 256, 320, (g, r) => {
  const W = 256, H = 320, bg = [["#ffb070", "#ff6a8a"], ["#9ae8c8", "#4ac0a8"], ["#8a9ae8", "#5a5ac8"]][k];
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, bg[0]); gr.addColorStop(1, bg[1]); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = "#241726"; g.strokeStyle = "#241726"; g.lineWidth = 16; g.lineCap = "round";
  if (k === 2) { g.fillStyle = "#1a1620"; ell(g, 128, 160, 90, 90); g.fill(); g.fillStyle = "#ffc23a"; ell(g, 128, 160, 30, 30); g.fill(); g.fillStyle = "#1a1620"; ell(g, 128, 160, 6, 6); g.fill(); }
  else {
    g.fillStyle = "#fffaf0"; ell(g, 100, 220, 40, 30, -0.4); g.fill(); g.fillRect(126, 70, 16, 150);
    if (k === 1) { ell(g, 196, 200, 36, 27, -0.4); g.fill(); g.fillRect(218, 56, 16, 146); g.fillRect(126, 56, 108, 26); }
    else { g.beginPath(); g.moveTo(140, 70); g.quadraticCurveTo(200, 100, 190, 160); g.lineTo(178, 156); g.quadraticCurveTo(184, 116, 140, 100); g.closePath(); g.fill(); }
  }
  noise(g, 0, 0, W, H, r, 1500, 0.03);
});

// ======================================================================== BACKSTAGE
/** red-velvet (1 tile = 0.5 m wide): vertical soft folds + a sheen */
export const velvetTex = () => ctex("ewPVelvet", 512, 512, (g, r) => {
  for (let x = 0; x < 512; x++) {
    const s = Math.sin((x / 512) * TAU * 3 + 0.4 * Math.sin((x / 512) * TAU * 7)), k = 0.5 + 0.5 * s;
    g.fillStyle = `rgb(${Math.round(150 + 70 * k)},${Math.round(20 + 24 * k)},${Math.round(40 + 22 * k)})`; g.fillRect(x, 0, 1, 512);
  }
  for (let i = 0; i < 20; i++) blot(g, r() * 512, r() * 512, 60 + r() * 120, r() < 0.5 ? "255,90,110" : "110,10,30", 0.08, 512, 512);
  noise(g, 0, 0, 512, 512, r, 6000, 0.03);
});
/** the palate vault (1 tile = 0.8 m): soft quilted red velvet with gold buttons */
export const palateTex = () => ctex("ewPPalate", 512, 512, (g, r) => {
  g.fillStyle = "#c82a44"; g.fillRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(256, 236, 20, 256, 256, 330); gr.addColorStop(0, "rgba(255,120,140,0.7)"); gr.addColorStop(0.6, "rgba(220,60,90,0.25)"); gr.addColorStop(1, "rgba(110,10,40,0.55)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(100,10,30,0.55)"; g.lineWidth = 7; g.strokeRect(0, 0, 512, 512);
  for (const [x, y] of [[0, 0], [512, 0], [0, 512], [512, 512]]) { g.fillStyle = "#e8b440"; ell(g, x, y, 18, 18); g.fill(); g.fillStyle = "rgba(255,240,190,0.9)"; ell(g, x - 4, y - 5, 7, 6); g.fill(); }
  noise(g, 0, 0, 512, 512, r, 3000, 0.025);
});

// ======================================================================== SHARED: THE VIEW OUT (his kitchen, soft focus)
/** his sunny kitchen seen from INSIDE him (eye windows / lips): butter walls, the bright window with the sun glow, the mint counter, a
 *  terracotta floor, the honey pantry; everything soft-edged (out of focus) and warm. The top 22 % fades to transparent (the world sky +
 *  the sun disc read above it). k: 0 the eye view (higher, sees more wall), 1 the mouth view (lower, sees more counter + floor). */
export const kitchenViewTex = (k: 0 | 1) => ctex("ewPKView" + k, 2048, 1024, (g, r) => {
  const W = 2048, H = 1024, hz = k ? 0.42 : 0.55;   // the counter top line (fraction of H)
  g.clearRect(0, 0, W, H);
  const soft = (f: () => void, blur: number) => { g.save(); g.filter = `blur(${blur}px)`; f(); g.restore(); };
  // the wall
  soft(() => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#ffe6a0"); gr.addColorStop(1, "#f4c870"); g.fillStyle = gr; g.fillRect(0, H * 0.1, W, H); }, 0);
  // the bright window (left third) + its sun glow
  soft(() => {
    g.fillStyle = "#fff8e8"; rrect(g, W * 0.1, H * (hz - 0.42), W * 0.26, H * 0.36, 30); g.fill();
    const s = g.createRadialGradient(W * 0.2, H * (hz - 0.28), 10, W * 0.2, H * (hz - 0.28), W * 0.28); s.addColorStop(0, "rgba(255,250,220,0.95)"); s.addColorStop(0.4, "rgba(255,214,140,0.45)"); s.addColorStop(1, "rgba(255,200,120,0)");
    g.fillStyle = s; g.fillRect(0, 0, W, H);
    g.fillStyle = "#7cc04a"; g.fillRect(W * 0.11, H * (hz - 0.14), W * 0.24, H * 0.08);
  }, 10);
  // the honey pantry (right) + a framed picture
  soft(() => {
    g.fillStyle = "#c8945a"; g.fillRect(W * 0.72, H * (hz - 0.5), W * 0.16, H); g.fillStyle = "#a8743a"; g.fillRect(W * 0.735, H * (hz - 0.46), W * 0.13, H);
    g.fillStyle = "#e0b070"; g.fillRect(W * 0.86, H * (hz - 0.2), 14, 40);
    g.fillStyle = "#ff8a6a"; rrect(g, W * 0.48, H * (hz - 0.36), W * 0.09, H * 0.14, 10); g.fill();
  }, 12);
  // the counter + the floor
  soft(() => {
    g.fillStyle = "#f4ece0"; g.fillRect(0, H * hz, W * 0.66, H * 0.05);
    g.fillStyle = "#8ac0a0"; g.fillRect(0, H * (hz + 0.05), W * 0.66, H * 0.32);
    for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(60,110,90,0.45)"; g.fillRect(W * (0.02 + i * 0.13), H * (hz + 0.08), 6, H * 0.27); g.fillStyle = "#f0d070"; ell(g, W * (0.08 + i * 0.13), H * (hz + 0.12), 10, 10); g.fill(); }
    g.fillStyle = "#ff8a3a"; for (const [x, s] of [[0.3, 34], [0.335, 30], [0.318, 28]]) { ell(g, W * x, H * hz - s * 0.9, s, s); g.fill(); }
    g.fillStyle = "#d8784a"; g.fillRect(0, H * (hz + 0.37), W, H);
  }, 9);
  // a gentle warm haze over everything (depth)
  const hzg = g.createLinearGradient(0, 0, 0, H); hzg.addColorStop(0, "rgba(255,226,180,0.25)"); hzg.addColorStop(1, "rgba(255,200,150,0.15)");
  g.globalCompositeOperation = "source-atop"; g.fillStyle = hzg; g.fillRect(0, 0, W, H);
  // fade the top to transparent (the sky + the sun read above the view)
  g.globalCompositeOperation = "destination-in";
  const fade = g.createLinearGradient(0, 0, 0, H * 0.3); fade.addColorStop(0, "rgba(0,0,0,0)"); fade.addColorStop(1, "rgba(0,0,0,1)");
  g.fillStyle = fade; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "source-over";
  void r; void rgb;
});
/** BACKSTAGE's view out between his lips: his sunny kitchen from mouth height, OPAQUE (no sky): the butter wall, THE WINDOW with THE LOW SUN
 *  in it (the visible source: centred at (sunU, sunV) of the texture, radius sunR of W), the mint counter + a fruit bowl below, soft focus. */
export const MOUTH_VIEW = { sunU: 0.345, sunV: 0.46, sunR: 0.05 };
export const mouthViewTex = () => ctex("ewPMView", 2048, 1024, (g, r) => {
  const W = 2048, H = 1024, { sunU, sunV, sunR } = MOUTH_VIEW, hz = 0.7;
  const soft = (f: () => void, blur: number) => { g.save(); g.filter = `blur(${blur}px)`; f(); g.restore(); };
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#ffe2a0"); gr.addColorStop(1, "#f0c070"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // the window (round-cornered, bright sky) with the sun low in it + a warm bloom round it on the wall
  soft(() => {
    const wx = W * (sunU - 0.13), wy = H * (sunV - 0.3), ww = W * 0.26, wh = H * 0.5;
    const bl = g.createRadialGradient(W * sunU, H * sunV, 10, W * sunU, H * sunV, W * 0.3); bl.addColorStop(0, "rgba(255,240,200,0.9)"); bl.addColorStop(0.5, "rgba(255,210,150,0.35)"); bl.addColorStop(1, "rgba(255,200,140,0)");
    g.fillStyle = bl; g.fillRect(0, 0, W, H);
    g.fillStyle = "#fff6e6"; rrect(g, wx - 18, wy - 18, ww + 36, wh + 36, 34); g.fill();
    const sk = g.createLinearGradient(0, wy, 0, wy + wh); sk.addColorStop(0, "#a8c0f0"); sk.addColorStop(0.55, "#ffc8a0"); sk.addColorStop(1, "#ffe0a0");
    g.fillStyle = sk; rrect(g, wx, wy, ww, wh, 24); g.fill();
    g.fillStyle = "#8ac0e0"; g.fillRect(wx, wy + wh * 0.78, ww, wh * 0.22);
    g.fillStyle = "#7cc04a"; g.fillRect(wx, wy + wh * 0.84, ww, wh * 0.16);
  }, 6);
  soft(() => {
    const s = g.createRadialGradient(W * sunU, H * sunV, W * sunR * 0.6, W * sunU, H * sunV, W * sunR * 2.6); s.addColorStop(0, "rgba(255,240,190,0.95)"); s.addColorStop(1, "rgba(255,190,110,0)");
    g.fillStyle = s; g.fillRect(0, 0, W, H);
    g.fillStyle = "#ffb43c"; ell(g, W * sunU, H * sunV, W * sunR * 1.12, W * sunR * 1.12); g.fill();
    const c = g.createRadialGradient(W * sunU - 8, H * sunV - 8, 0, W * sunU, H * sunV, W * sunR); c.addColorStop(0, "#fffef2"); c.addColorStop(0.7, "#fff3b0"); c.addColorStop(1, "#ffe070");
    g.fillStyle = c; ell(g, W * sunU, H * sunV, W * sunR, W * sunR); g.fill();
  }, 2);
  // the honey pantry (right) + a framed print
  soft(() => {
    g.fillStyle = "#c8945a"; g.fillRect(W * 0.74, H * 0.05, W * 0.17, H); g.fillStyle = "#a8743a"; g.fillRect(W * 0.755, H * 0.09, W * 0.14, H);
    g.fillStyle = "#e0b070"; g.fillRect(W * 0.885, H * 0.45, 16, 48);
    g.fillStyle = "#ff8a6a"; rrect(g, W * 0.56, H * 0.2, W * 0.08, H * 0.16, 10); g.fill();
  }, 12);
  // the counter + a bowl of round fruit + the floor
  soft(() => {
    g.fillStyle = "#f4ece0"; g.fillRect(0, H * hz, W * 0.68, H * 0.04);
    g.fillStyle = "#8ac0a0"; g.fillRect(0, H * (hz + 0.04), W * 0.68, H);
    for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(60,110,90,0.45)"; g.fillRect(W * (0.02 + i * 0.135), H * (hz + 0.07), 6, H); g.fillStyle = "#f0d070"; ell(g, W * (0.08 + i * 0.135), H * (hz + 0.12), 10, 10); g.fill(); }
    g.fillStyle = "#ff8a3a"; for (const [x, s] of [[0.5, 40], [0.535, 36], [0.518, 32]]) { ell(g, W * x, H * hz - s * 0.9, s, s); g.fill(); }
    g.fillStyle = "#ff5a5a"; ell(g, W * 0.56, H * hz - 30, 32, 30); g.fill();
  }, 9);
  noise(g, 0, 0, W, H, r, 8000, 0.015);
});
