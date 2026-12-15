// OWNER: agent a (sets). "Past" painted canvas textures (cached by key "psT...", <= 1024, deterministic, NO words, v 0 = canvas top):
//   PARK  : the park lawn (soft blotches, tuft dabs, clover), the far valley fields patchwork, a falling LEAF card (from bones sets_bntex).
//   STUDIO: THE BRAIN STUDIO (a cosy cartoon TV control room): the rose-plum striped wallpaper, the cream panelled WAINSCOT, the tufted
//           lavender ACOUSTIC PANEL, the honey wood PLANK floor, the round RUG, the ceiling tiles, a FILM REEL face, wordless ART prints, a
//           TAPE-BOX spine strip, a soft ceiling LIGHT PANEL.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const INK = "rgba(36,23,38,0.9)";
const blob = (g: G, x: number, y: number, r: number, col: string, a: number) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, col.replace("A", String(a))); gr.addColorStop(1, col.replace("A", "0"));
  g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
};
/** soft mottling that tiles (blobs wrapped round the edges) */
const mottle = (g: G, W: number, H: number, r: () => number, n: number, rad: [number, number], light: string, dark: string, a: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, rr0 = rad[0] + r() * (rad[1] - rad[0]), c = r() > 0.5 ? light : dark;
    for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) if (x + dx > -rr0 && x + dx < W + rr0 && y + dy > -rr0 && y + dy < H + rr0) blob(g, x + dx, y + dy, rr0, c, a);
  }
};
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
export const repT = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };

// ============================================================ THE PARK
/** the park lawn: 1024 px = 2 m: soft painted blotches + short tuft dabs + clover dots */
export const lawnTex = () => ctex("psTLawn", 1024, 1024, (g, r) => {
  g.fillStyle = "#80c24c"; g.fillRect(0, 0, 1024, 1024);
  mottle(g, 1024, 1024, r, 26, [120, 300], "rgba(176,224,100,A)", "rgba(70,140,52,A)", 0.3);
  g.lineCap = "round";
  for (let i = 0; i < 1700; i++) {
    const x = r() * 1024, y = r() * 1024, h = 8 + r() * 12, lean = (r() - 0.5) * 6, light = r() < 0.45;
    g.strokeStyle = light ? "rgba(200,238,124,0.45)" : "rgba(62,128,48,0.42)"; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(x - 3 + lean, y - h); g.lineTo(x, y); g.lineTo(x + 3 + lean, y - h * 0.8); g.stroke();
  }
  for (let i = 0; i < 26; i++) {
    const x = r() * 1024, y = r() * 1024;
    for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU + 0.3; g.fillStyle = "rgba(80,150,60,0.75)"; g.beginPath(); g.arc(x + Math.cos(a) * 6, y + Math.sin(a) * 6, 6, 0, TAU); g.fill(); }
  }
});
/** the far valley fields: a patchwork of soft greens + golds with hedgerow lines */
export const fieldsTex = () => ctex("psTFields", 1024, 1024, (g, r) => {
  const cols = ["#96c86c", "#a8cc78", "#c4d080", "#88ba68", "#d8cc90", "#a0c87a"];
  g.fillStyle = "#8cc060"; g.fillRect(0, 0, 1024, 1024);
  const n = 8;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i * 1024) / n + (r() - 0.5) * 30, y = (j * 1024) / n + (r() - 0.5) * 30;
    g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(x, y, 1024 / n + 30, 1024 / n + 30);
  }
  g.strokeStyle = "rgba(70,120,70,0.45)"; g.lineWidth = 5;
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo((i * 1024) / n, 0); g.lineTo((i * 1024) / n + 20, 1024); g.stroke(); g.beginPath(); g.moveTo(0, (i * 1024) / n); g.lineTo(1024, (i * 1024) / n - 20); g.stroke(); }
  mottle(g, 1024, 1024, r, 20, [100, 260], "rgba(255,240,200,A)", "rgba(60,100,60,A)", 0.15);
});
/** a little falling LEAF (ink outline, warm green-gold, a midrib), transparent background */
export const leafTex = (v: number) => ctex("psTLeaf" + v, 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128);
  g.save(); g.translate(64, 64); g.rotate(-0.5);
  const leaf = () => { g.beginPath(); g.moveTo(0, -50); g.bezierCurveTo(34, -30, 30, 26, 0, 50); g.bezierCurveTo(-30, 26, -34, -30, 0, -50); g.closePath(); };
  g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 9; leaf(); g.stroke();
  g.fillStyle = v ? "#f0b040" : "#8ccc48"; leaf(); g.fill();
  g.fillStyle = v ? "rgba(255,230,140,0.7)" : "rgba(210,240,140,0.7)"; g.beginPath(); g.ellipse(-8, -12, 9, 22, 0.1, 0, TAU); g.fill();
  g.strokeStyle = v ? "#b06a20" : "#4a8a2a"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -42); g.lineTo(0, 58); g.stroke();
  g.restore();
});

// ============================================================ THE BRAIN STUDIO
/** the upper wall: 512 x 512 px = 1 m: soft rose-plum STRIPES (two tones, painted edges) with a tiny cream diamond motif (calm at phone size) */
export const wallTex = () => ctex("psTWall", 512, 512, (g, r) => {
  g.fillStyle = "#cc7890"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4; i++) { g.fillStyle = "#bf6a84"; g.fillRect(i * 128 + 64, 0, 64, 512); }
  for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(255,226,220,0.18)"; g.fillRect(i * 64 + 2, 0, 3, 512); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const x = i * 128 + 32, y = j * 128 + (i % 2 ? 64 : 0) + 32;
    g.fillStyle = "rgba(255,236,224,0.42)"; g.beginPath(); g.moveTo(x, y - 9); g.lineTo(x + 7, y); g.lineTo(x, y + 9); g.lineTo(x - 7, y); g.closePath(); g.fill();
  }
  mottle(g, 512, 512, r, 16, [60, 160], "rgba(255,230,220,A)", "rgba(120,50,80,A)", 0.08);
});
/** the WAINSCOT (lower wall): 1024 x 512 px = 2 m wide x 1 m tall: warm cream boards with two raised rounded panels, soft shading, ink edges */
export const wainTex = () => ctex("psTWain", 1024, 512, (g, r) => {
  g.fillStyle = "#e2bf94"; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 2; i++) {
    const x = i * 512 + 40, y = 60, w = 432, h = 360;
    g.fillStyle = "rgba(170,120,80,0.35)"; rr(g, x + 6, y + 8, w, h, 30); g.fill();
    const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, "#f0d4ac"); gr.addColorStop(1, "#d8b286");
    g.fillStyle = gr; rr(g, x, y, w, h, 30); g.fill();
    g.strokeStyle = INK; g.lineWidth = 6; rr(g, x, y, w, h, 30); g.stroke();
    g.strokeStyle = "rgba(255,250,236,0.7)"; g.lineWidth = 5; rr(g, x + 14, y + 14, w - 28, h - 28, 20); g.stroke();
  }
  g.fillStyle = "rgba(36,23,38,0.55)"; g.fillRect(0, 0, 1024, 5); g.fillRect(510, 0, 4, 512);
  mottle(g, 1024, 512, r, 18, [50, 140], "rgba(255,250,236,A)", "rgba(180,130,90,A)", 0.08);
});
/** a TUFTED ACOUSTIC PANEL face (512 px square): soft lavender quilting in diamonds, round cream buttons, a padded rim + soft AO, ink edge */
export const quiltTex = (v = 0) => ctex("psTQuilt" + v, 512, 512, (g) => {
  const base = v ? "#7e62a8" : "#8a70b8", lite = v ? "#a088c8" : "#ac96d6", dark = v ? "#4e3a74" : "#5a4684";
  g.fillStyle = dark; g.fillRect(0, 0, 512, 512);
  g.fillStyle = base; rr(g, 10, 10, 492, 492, 54); g.fill();
  const n = 4, s = 512 / n;
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
    const x = i * s, y = j * s;
    const gr = g.createRadialGradient(x - s * 0.18, y - s * 0.2, 4, x, y, s * 0.7);
    gr.addColorStop(0, lite); gr.addColorStop(0.65, base); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.save(); g.beginPath(); rr(g, 10, 10, 492, 492, 54); g.clip();
    g.fillStyle = gr; g.beginPath(); g.moveTo(x, y - s * 0.5); g.lineTo(x + s * 0.5, y); g.lineTo(x, y + s * 0.5); g.lineTo(x - s * 0.5, y); g.closePath(); g.fill();
    g.restore();
  }
  g.save(); g.beginPath(); rr(g, 10, 10, 492, 492, 54); g.clip();
  g.strokeStyle = "rgba(50,30,80,0.45)"; g.lineWidth = 4;
  for (let k = -n; k <= 2 * n; k++) {
    g.beginPath(); g.moveTo(k * s - s / 2, 0); g.lineTo(k * s - s / 2 + 512, 512); g.stroke();
    g.beginPath(); g.moveTo(k * s - s / 2, 512); g.lineTo(k * s - s / 2 + 512, 0); g.stroke();
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i + 0.5) * s, y = (j + 0.5) * s;
    g.fillStyle = "rgba(40,20,60,0.35)"; g.beginPath(); g.arc(x + 2, y + 3, 10, 0, TAU); g.fill();
    g.fillStyle = "#fff0d8"; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill();
  }
  const ao = g.createRadialGradient(256, 256, 160, 256, 256, 360); ao.addColorStop(0, "rgba(0,0,0,0)"); ao.addColorStop(1, "rgba(30,10,50,0.35)");
  g.fillStyle = ao; g.fillRect(0, 0, 512, 512);
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 9; rr(g, 10, 10, 492, 492, 54); g.stroke();
});
/** the warm honey PLANK floor: 1024 px = 1.6 m, 6 planks along v (= world z), soft grain, warm gaps, dowels */
export const plankTex = () => ctex("psTPlank", 1024, 1024, (g, r) => {
  const n = 6, w = 1024 / n;
  const cols = ["#c88a52", "#c0824c", "#cf935a", "#ba7c46", "#c4884f", "#cc8e56"];
  for (let i = 0; i < n; i++) {
    g.fillStyle = cols[i]; g.fillRect(i * w, 0, w, 1024);
    for (let k = 0; k < 9; k++) { g.strokeStyle = `rgba(110,60,26,${0.12 + r() * 0.12})`; g.lineWidth = 2 + r() * 2; g.beginPath(); const x = i * w + 10 + r() * (w - 20); g.moveTo(x, 0); g.bezierCurveTo(x + 8, 340, x - 8, 680, x + 4, 1024); g.stroke(); }
    g.fillStyle = "rgba(255,226,180,0.2)"; g.fillRect(i * w + 6, 0, 8, 1024);
    const e = (i * 397) % 1024;
    g.fillStyle = "rgba(70,36,16,0.75)"; g.fillRect(i * w, e, w, 5);
    for (const dx of [0.3, 0.7]) { g.fillStyle = "rgba(100,56,24,0.7)"; g.beginPath(); g.arc(i * w + w * dx, (e + 22) % 1024, 6, 0, TAU); g.fill(); }
    g.fillStyle = "rgba(70,36,16,0.85)"; g.fillRect(i * w, 0, 5, 1024);
  }
  mottle(g, 1024, 1024, r, 30, [60, 180], "rgba(255,226,190,A)", "rgba(100,56,24,A)", 0.1);
});
/** THE ROUND RUG (1024 px = its diameter): concentric bands (teal-blue, cream, mustard, coral) + a scalloped cream edge, soft pile */
export const rugTex = () => ctex("psTRug", 1024, 1024, (g, r) => {
  g.fillStyle = "#b8784a"; g.fillRect(0, 0, 1024, 1024);
  const c = 512, bands: [number, string][] = [[512, "#f4e2c0"], [492, "#3a78a8"], [430, "#f4e2c0"], [408, "#e8b040"], [352, "#3a78a8"], [300, "#f08a6a"], [262, "#f4e2c0"], [240, "#3a78a8"], [150, "#e8b040"], [70, "#f4e2c0"]];
  for (const [rad, col] of bands) { g.fillStyle = col; g.beginPath(); g.arc(c, c, rad, 0, TAU); g.fill(); }
  for (let k = 0; k < 36; k++) { const a = (k / 36) * TAU; g.fillStyle = "#f4e2c0"; g.beginPath(); g.arc(c + Math.cos(a) * 380, c + Math.sin(a) * 380, 12, 0, TAU); g.fill(); }
  for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; g.fillStyle = "#f08a6a"; g.beginPath(); g.arc(c + Math.cos(a) * 196, c + Math.sin(a) * 196, 16, 0, TAU); g.fill(); }
  for (let i = 0; i < 2400; i++) { const a = r() * TAU, d = r() * 500; g.fillStyle = `rgba(${r() < 0.5 ? "255,250,240" : "40,20,30"},0.06)`; g.fillRect(c + Math.cos(a) * d, c + Math.sin(a) * d, 3, 3); }
  g.strokeStyle = INK; g.lineWidth = 8;
  for (const rad of [508, 430, 300, 150]) { g.beginPath(); g.arc(c, c, rad, 0, TAU); g.stroke(); }
});
/** the ceiling: 512 px = 1.2 m: warm cream tiles with soft grooves */
export const ceilTex = () => ctex("psTCeil", 512, 512, (g, r) => {
  g.fillStyle = "#f0dcc4"; g.fillRect(0, 0, 512, 512);
  mottle(g, 512, 512, r, 14, [40, 120], "rgba(255,250,240,A)", "rgba(170,120,100,A)", 0.12);
  g.fillStyle = "rgba(120,70,70,0.4)"; g.fillRect(0, 0, 512, 6); g.fillRect(0, 0, 6, 512); g.fillRect(0, 254, 512, 4); g.fillRect(254, 0, 4, 512);
});
/** a FILM REEL face (256 px): a round silver / tinted platter with 5 rounded holes, a hub, ink rims; transparent outside */
export const reelTex = (v: number) => ctex("psTReel" + v, 256, 256, (g) => {
  const tints = ["#d8dce6", "#f0c060", "#9ac8ea", "#e89ab0", "#b8e0a0"], c = 128;
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = tints[v % tints.length]; g.beginPath(); g.arc(c, c, 118, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(c - 40, c - 50, 40, 22, -0.6, 0, TAU); g.fill();
  g.fillStyle = "#5a3a4a";
  for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU - Math.PI / 2; g.beginPath(); g.arc(c + Math.cos(a) * 66, c + Math.sin(a) * 66, 28, 0, TAU); g.fill(); }
  g.fillStyle = "#3a2a3a"; g.beginPath(); g.arc(c, c, 18, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(c, c, 118, 0, TAU); g.stroke();
  g.lineWidth = 5; g.beginPath(); g.arc(c, c, 100, 0, TAU); g.stroke();
});
/** a wordless ART PRINT (256 x 320): 0 = a sunset over hills, 1 = soft bubbles, 2 = a happy film-strip of colour squares, 3 = a rainbow arc */
export const artTex = (k: number) => ctex("psTArt" + k, 256, 320, (g, r) => {
  const bg = ["#ffe6c0", "#dff0ff", "#fff0f4", "#f0ffe6"][k % 4];
  g.fillStyle = bg; g.fillRect(0, 0, 256, 320);
  if (k % 4 === 0) {
    g.fillStyle = "#ffb060"; g.beginPath(); g.arc(128, 170, 60, 0, TAU); g.fill();
    g.fillStyle = "#7ab860"; g.beginPath(); g.moveTo(0, 320); g.quadraticCurveTo(70, 170, 150, 230); g.quadraticCurveTo(210, 190, 256, 220); g.lineTo(256, 320); g.fill();
    g.fillStyle = "#5a9a50"; g.beginPath(); g.moveTo(0, 320); g.quadraticCurveTo(120, 230, 256, 290); g.lineTo(256, 320); g.fill();
  } else if (k % 4 === 1) {
    const cs = ["#7ac8f0", "#f0a0c0", "#ffd060", "#a0e0a0"];
    for (let i = 0; i < 9; i++) { g.fillStyle = cs[i % 4]; g.beginPath(); g.arc(30 + r() * 196, 30 + r() * 260, 16 + r() * 30, 0, TAU); g.fill(); }
  } else if (k % 4 === 2) {
    g.fillStyle = "#3a2a3a"; g.fillRect(70, 0, 116, 320);
    const cs = ["#ffb060", "#7ac8f0", "#f08aa8", "#a0e080"];
    for (let i = 0; i < 4; i++) { g.fillStyle = cs[i]; rr(g, 84, 12 + i * 77, 88, 62, 10); g.fill(); }
    g.fillStyle = "#fff4e0"; for (let i = 0; i < 10; i++) { g.fillRect(76, 8 + i * 32, 10, 14); g.fillRect(170, 8 + i * 32, 10, 14); }
  } else {
    const cs = ["#f06a6a", "#ffb04a", "#ffe060", "#7ad07a", "#6aa8f0"];
    g.lineWidth = 18; cs.forEach((c, i) => { g.strokeStyle = c; g.beginPath(); g.arc(128, 250, 150 - i * 18, Math.PI, TAU); g.stroke(); });
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(50, 254, 26, 0, TAU); g.arc(80, 262, 22, 0, TAU); g.arc(206, 254, 26, 0, TAU); g.arc(176, 262, 22, 0, TAU); g.fill();
  }
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 248, 312);
});
/** a row of TAPE-BOX spines (512 x 128 = 1 m x 0.25 m): chunky colourful boxes, no text (a little round sticker dot each) */
export const boxesTex = (v: number) => ctex("psTBoxes" + v, 512, 128, (g, r) => {
  g.clearRect(0, 0, 512, 128);
  const cs = ["#3a78a8", "#e8b040", "#f08a6a", "#7ab860", "#8a70b8", "#f4e2c0", "#e8607a"];
  let x = 4 + v * 7;
  while (x < 500) {
    const w = 26 + r() * 22, h = 84 + r() * 40, c = cs[Math.floor(r() * cs.length)];
    if (x + w > 508) break;
    g.fillStyle = c; rr(g, x, 128 - h, w, h, 5); g.fill();
    g.fillStyle = "rgba(255,255,255,0.22)"; g.fillRect(x + 4, 128 - h + 4, 5, h - 8);
    g.fillStyle = "#fff4e0"; g.beginPath(); g.arc(x + w / 2, 128 - h * 0.62, Math.min(7, w * 0.22), 0, TAU); g.fill();
    g.strokeStyle = INK; g.lineWidth = 4; rr(g, x, 128 - h, w, h, 5); g.stroke();
    x += w + 3 + r() * 4;
  }
});
/** a soft ceiling LIGHT PANEL (256 px): a warm-cream glowing pillow, brighter in the middle, a cream rim (self-lit) */
export const lightPanelTex = () => ctex("psTLightPanel", 256, 256, (g) => {
  g.fillStyle = "#e8c8a0"; g.fillRect(0, 0, 256, 256);
  const gr = g.createRadialGradient(128, 128, 10, 128, 128, 150); gr.addColorStop(0, "#fffbec"); gr.addColorStop(0.7, "#ffeec8"); gr.addColorStop(1, "#ffd8a0");
  g.fillStyle = gr; rr(g, 18, 18, 220, 220, 30); g.fill();
  g.strokeStyle = INK; g.lineWidth = 7; rr(g, 18, 18, 220, 220, 30); g.stroke();
});
