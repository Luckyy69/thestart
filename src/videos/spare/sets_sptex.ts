// OWNER: agent a (sets). "Spare Part" painted canvas textures for THE PARK + THE GARAGE (cached by key "spT...", <= 2048, deterministic;
// v 0 = canvas top). House style: soft mottling, ink contours, tiny speckles. NO words, NO numbers anywhere (the on-screen text list is
// exhaustive: the posters + the pegboard carry pictures only).
import { ctex } from "../bridge/paint";

const TAU = Math.PI * 2, INK = "#241726";
type G = CanvasRenderingContext2D;
/** soft blotches (wrapping) */
const blots = (g: G, W: number, H: number, r: () => number, n: number, rgb: string[], a0: number, a1: number, r0: number, r1: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, s = r0 + (r1 - r0) * r(), c = rgb[Math.floor(r() * rgb.length)], a = a0 + (a1 - a0) * r();
    for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) {
      const cx = x + dx, cy = y + dy;
      if (cx + s < 0 || cx - s > W || cy + s < 0 || cy - s > H) continue;
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, s);
      gr.addColorStop(0, `rgba(${c},${a})`); gr.addColorStop(1, `rgba(${c},0)`);
      g.fillStyle = gr; g.fillRect(cx - s, cy - s, 2 * s, 2 * s);
    }
  }
};
const speck = (g: G, W: number, H: number, r: () => number, n: number, cols: string[], s0: number, s1: number) => {
  for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(r() * cols.length)]; g.beginPath(); g.arc(r() * W, r() * H, s0 + (s1 - s0) * r(), 0, TAU); g.fill(); }
};
const rr = (g: G, x: number, y: number, w: number, h: number, q: number) => { g.beginPath(); g.moveTo(x + q, y); g.arcTo(x + w, y, x + w, y + h, q); g.arcTo(x + w, y + h, x, y + h, q); g.arcTo(x, y + h, x, y, q); g.arcTo(x, y, x + w, y, q); g.closePath(); };

// ============================================================================ THE PARK
/** a neutral painted WOOD grain (tinted by vertex colour; 512 = 1 m) */
export const woodTex = () => ctex("spTWood", 512, 512, (g, r) => {
  g.fillStyle = "#f4e6cc"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 18, ["255,246,226", "214,190,150"], 0.25, 0.45, 40, 120);
  g.lineCap = "round";
  for (let i = 0; i < 70; i++) {
    const x = r() * 512, w = 1 + 2.5 * r(), a = 0.08 + 0.16 * r();
    g.strokeStyle = r() < 0.7 ? `rgba(150,110,70,${a})` : `rgba(255,250,235,${a})`; g.lineWidth = w;
    g.beginPath(); g.moveTo(x, -10);
    for (let y = 0; y <= 522; y += 32) g.lineTo(x + 4 * Math.sin(y * 0.02 + i) + 2 * Math.sin(y * 0.07 + i * 2), y);
    g.stroke();
  }
});
/** the hedge's leafy skin (512 = 1 m): dense round leaf dabs, light crowns + cool hollows (tinted green by vertex colour) */
export const hedgeTex = () => ctex("spTHedge", 512, 512, (g, r) => {
  g.fillStyle = "#d8ecc4"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 26, ["150,190,120", "235,250,210"], 0.35, 0.6, 40, 110);
  for (let i = 0; i < 900; i++) {
    const x = r() * 512, y = r() * 512, s = 6 + 9 * r(), a = r() * TAU, light = r() < 0.5;
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
      const cx = x + dx, cy = y + dy;
      if (cx < -20 || cx > 532 || cy < -20 || cy > 532) continue;
      g.fillStyle = light ? "rgba(246,255,226,0.5)" : "rgba(96,140,84,0.42)";
      g.beginPath(); g.ellipse(cx, cy, s, s * 0.55, a, 0, TAU); g.fill();
    }
  }
  for (let i = 0; i < 220; i++) { const x = r() * 512, y = r() * 512; g.strokeStyle = "rgba(40,70,40,0.35)"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 5 + 4 * r(), Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
});
/** the park's raked GRAVEL path (1024 = 2 m): warm sand with pebbles + soft rake streaks along u */
export const gravelTex = () => ctex("spTGravel", 1024, 1024, (g, r) => {
  g.fillStyle = "#f2dcae"; g.fillRect(0, 0, 1024, 1024);
  blots(g, 1024, 1024, r, 40, ["255,240,206", "214,182,132"], 0.3, 0.5, 50, 160);
  for (let i = 0; i < 26; i++) { const y = r() * 1024; g.strokeStyle = `rgba(190,150,100,${0.08 + 0.08 * r()})`; g.lineWidth = 3 + 5 * r(); g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 1024; x += 64) g.lineTo(x, y + 6 * Math.sin(x * 0.006 + i)); g.stroke(); }
  for (let i = 0; i < 2600; i++) {
    const x = r() * 1024, y = r() * 1024, s = 1.5 + 4.5 * r() * r(), k = r();
    g.fillStyle = k < 0.4 ? "rgba(170,130,90,0.55)" : k < 0.75 ? "rgba(255,248,230,0.7)" : k < 0.9 ? "rgba(200,170,150,0.6)" : "rgba(140,120,110,0.5)";
    g.beginPath(); g.ellipse(x, y, s, s * 0.75, r() * 3, 0, TAU); g.fill();
  }
});
/** a round flagstone (paving round the lamp + bench) */
export const flagTex = () => ctex("spTFlag", 256, 256, (g, r) => {
  g.fillStyle = "#ece4d4"; g.fillRect(0, 0, 256, 256);
  blots(g, 256, 256, r, 14, ["200,190,170", "255,250,240"], 0.3, 0.5, 20, 60);
  speck(g, 256, 256, r, 140, ["rgba(150,140,120,0.35)", "rgba(255,255,255,0.35)"], 1, 3);
});
/** a soft round glow (additive sprites: lamp globes, window glows) */
export const glowTex = () => ctex("spTGlow", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(255,255,255,0.55)"); gr.addColorStop(0.6, "rgba(255,255,255,0.12)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});

// ============================================================================ THE GARAGE
/** painted CONCRETE floor (1024 = 2 m): cool grey-blue, soft trowel mottling, a slab seam on the border (tiles every 2 m), speckles */
export const concreteTex = () => ctex("spTConcrete", 1024, 1024, (g, r) => {
  g.fillStyle = "#dfe2e8"; g.fillRect(0, 0, 1024, 1024);
  blots(g, 1024, 1024, r, 60, ["250,250,252", "180,188,204", "206,200,196"], 0.25, 0.5, 40, 200);
  for (let i = 0; i < 30; i++) { const x = r() * 1024, y = r() * 1024, a = r() * TAU; g.strokeStyle = "rgba(255,255,255,0.18)"; g.lineWidth = 18 + 20 * r(); g.lineCap = "round"; g.beginPath(); g.arc(x, y, 90 + 120 * r(), a, a + 0.8); g.stroke(); }
  speck(g, 1024, 1024, r, 1800, ["rgba(110,116,130,0.35)", "rgba(255,255,255,0.4)", "rgba(150,140,130,0.3)"], 0.8, 2.4);
  for (let i = 0; i < 5; i++) { const x = r() * 1024, y = r() * 1024; g.strokeStyle = "rgba(80,86,100,0.28)"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) g.lineTo(x + (r() - 0.5) * 120 * k / 3, y + 26 * k); g.stroke(); }
  g.fillStyle = "rgba(60,66,84,0.55)"; g.fillRect(0, 0, 1024, 5); g.fillRect(0, 0, 5, 1024);
  g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(0, 5, 1024, 3); g.fillRect(5, 0, 3, 1024);
});
/** a soft OIL STAIN decal (alpha): a dark rainbow-sheen puddle with drips (on the floor, polygon-offset) */
export const oilTex = () => ctex("spTOil", 512, 512, (g, r) => {
  g.clearRect(0, 0, 512, 512);
  const blob = (cx: number, cy: number, R: number, col: string) => {
    g.fillStyle = col; g.beginPath();
    for (let k = 0; k <= 40; k++) { const a = (k / 40) * TAU, rad = R * (1 + 0.16 * Math.sin(a * 3 + cx) + 0.08 * Math.sin(a * 7 + cy)); const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad * 0.8; if (k) g.lineTo(x, y); else g.moveTo(x, y); }
    g.fill();
  };
  blob(256, 256, 170, "rgba(40,42,60,0.35)"); blob(240, 262, 120, "rgba(30,30,46,0.45)");
  for (let i = 0; i < 7; i++) { const a = r() * TAU, d = 150 + 50 * r(); blob(256 + Math.cos(a) * d, 256 + Math.sin(a) * d * 0.8, 14 + 20 * r(), "rgba(36,36,52,0.4)"); }
  g.globalCompositeOperation = "source-atop";
  for (const [c, dx] of [["rgba(120,90,200,0.25)", -40], ["rgba(60,170,170,0.22)", 20], ["rgba(220,170,90,0.2)", 60]] as [string, number][]) { g.strokeStyle = c; g.lineWidth = 16; g.beginPath(); g.ellipse(256 + dx * 0.3, 250, 90 + dx, 60 + dx * 0.4, 0.3, 0, TAU); g.stroke(); }
  g.globalCompositeOperation = "source-over";
});
/** painted BLOCK wall (1024 = 2 m wide x 2 m): cream cinder blocks (0.4 x 0.2 m, running bond) with soft mortar lines + scuffs (tinted) */
export const blockTex = () => ctex("spTBlock", 1024, 1024, (g, r) => {
  g.fillStyle = "#fbf4e6"; g.fillRect(0, 0, 1024, 1024);
  const BW = 204.8, BH = 102.4;
  for (let row = 0; row < 10; row++) for (let i = -1; i < 6; i++) {
    const x = i * BW + (row % 2 ? BW / 2 : 0), y = row * BH, k = 0.95 + 0.07 * r();
    g.fillStyle = `rgb(${Math.round(251 * k)},${Math.round(244 * k)},${Math.round(230 * k)})`; rr(g, x + 4, y + 4, BW - 8, BH - 8, 10); g.fill();
    g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(x + 10, y + 8, BW - 20, 6);
  }
  g.strokeStyle = "rgba(150,130,110,0.45)"; g.lineWidth = 5;
  for (let row = 0; row <= 10; row++) { g.beginPath(); g.moveTo(0, row * BH); g.lineTo(1024, row * BH); g.stroke(); }
  for (let row = 0; row < 10; row++) for (let i = 0; i < 6; i++) { const x = i * BW + (row % 2 ? BW / 2 : 0); g.beginPath(); g.moveTo(x, row * BH); g.lineTo(x, row * BH + BH); g.stroke(); }
  blots(g, 1024, 1024, r, 22, ["170,150,130", "255,255,250"], 0.08, 0.18, 40, 140);
  speck(g, 1024, 1024, r, 500, ["rgba(140,120,100,0.3)", "rgba(255,255,255,0.4)"], 0.8, 2);
});
/** PEGBOARD (512 = 1 m): warm hardboard with a grid of punched holes (tinted) */
export const pegTex = () => ctex("spTPeg", 512, 512, (g, r) => {
  g.fillStyle = "#e8c896"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 16, ["250,220,170", "200,160,110"], 0.25, 0.45, 30, 110);
  for (let y = 16; y < 512; y += 32) for (let x = 16; x < 512; x += 32) {
    g.fillStyle = "rgba(90,60,40,0.75)"; g.beginPath(); g.arc(x, y, 4.2, 0, TAU); g.fill();
    g.fillStyle = "rgba(255,240,210,0.6)"; g.beginPath(); g.arc(x + 1, y + 2.5, 3, 0, Math.PI); g.fill();
  }
});
/** the TOOLS hung on the pegboard (one alpha sheet, 1024 x 512 = 2 x 1 m): two spanners, a hammer, pliers, a coiled red air hose, a
 *  screwdriver set, a big yellow torch (no words, ink-lined) */
export const toolsTex = () => ctex("spTTools", 1024, 512, (g) => {
  g.clearRect(0, 0, 1024, 512); g.lineJoin = "round"; g.lineCap = "round";
  const ink = (w = 7) => { g.strokeStyle = INK; g.lineWidth = w; };
  const spanner = (x: number, y: number, L: number, a: number, col: string) => {
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = col; ink();
    g.beginPath(); rr(g, -12, -L / 2, 24, L, 10); g.fill(); g.stroke();
    for (const s of [-1, 1]) { g.beginPath(); g.arc(0, s * L / 2, 26, 0, TAU); g.fill(); g.stroke(); }
    g.fillStyle = "#e8d8c0"; g.beginPath(); g.moveTo(-10, -L / 2 - 30); g.lineTo(10, -L / 2 - 30); g.lineTo(8, -L / 2 - 4); g.lineTo(-8, -L / 2 - 4); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,255,255,0.45)"; g.fillRect(-6, -L / 2 + 10, 4, L - 20);
    g.restore();
  };
  spanner(90, 250, 250, 0.08, "#b8c4d8"); spanner(170, 270, 200, -0.06, "#c8d0e0");
  // hammer
  g.save(); g.translate(300, 250); g.rotate(-0.1);
  g.fillStyle = "#c8834a"; ink(); g.beginPath(); rr(g, -14, -60, 28, 230, 12); g.fill(); g.stroke();
  g.fillStyle = "#7a8698"; g.beginPath(); rr(g, -70, -110, 140, 56, 12); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.4)"; g.fillRect(-60, -102, 110, 8);
  g.restore();
  // pliers (red grips)
  g.save(); g.translate(430, 250);
  for (const s of [-1, 1]) { g.fillStyle = "#e0403a"; ink(); g.beginPath(); g.moveTo(s * 8, -20); g.quadraticCurveTo(s * 40, 60, s * 30, 160); g.lineTo(s * 12, 160); g.quadraticCurveTo(s * 20, 60, s * 2, -10); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = "#8a96a8"; ink(); g.beginPath(); g.moveTo(-18, -20); g.lineTo(-6, -120); g.lineTo(6, -120); g.lineTo(18, -20); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#5a6478"; g.beginPath(); g.arc(0, -18, 12, 0, TAU); g.fill(); g.stroke();
  g.restore();
  // a coiled red air hose
  g.save(); g.translate(610, 250);
  g.strokeStyle = INK; g.lineWidth = 30; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(0, 10 + k * 8, 92 - k * 4, 108 - k * 3, 0.1, 0, TAU); g.stroke(); }
  g.strokeStyle = "#e0303a"; g.lineWidth = 18; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(0, 10 + k * 8, 92 - k * 4, 108 - k * 3, 0.1, 0, TAU); g.stroke(); }
  g.strokeStyle = "rgba(255,200,190,0.55)"; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 6, 88, 104, 0.1, 3.6, 5.2); g.stroke();
  g.fillStyle = "#c8ccd4"; ink(5); g.beginPath(); rr(g, 70, 110, 26, 60, 6); g.fill(); g.stroke();
  g.fillStyle = "#5a6478"; g.beginPath(); rr(g, -14, -122, 28, 30, 6); g.fill(); g.stroke();
  g.restore();
  // screwdrivers (3, coloured handles)
  ([["#ffcc1e", 770], ["#3a6ad8", 815], ["#2ab0a8", 860]] as [string, number][]).forEach(([c, x], i) => {
    g.save(); g.translate(x, 160 + i * 12);
    g.fillStyle = "#b8c4d8"; ink(6); g.beginPath(); rr(g, -6, 70, 12, 150, 4); g.fill(); g.stroke();
    g.fillStyle = c; g.beginPath(); rr(g, -18, -20, 36, 100, 14); g.fill(); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.4)"; g.fillRect(-10, -10, 6, 80);
    g.restore();
  });
  // the big yellow torch
  g.save(); g.translate(955, 260); g.rotate(0.05);
  g.fillStyle = "#ffcc1e"; ink(); g.beginPath(); rr(g, -26, -40, 52, 200, 16); g.fill(); g.stroke();
  g.fillStyle = "#3a3a4a"; g.beginPath(); g.moveTo(-40, -40); g.lineTo(40, -40); g.lineTo(30, -90); g.lineTo(-30, -90); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#fff4c8"; g.beginPath(); g.ellipse(0, -90, 30, 8, 0, 0, TAU); g.fill(); g.stroke();
  g.restore();
});
/** POSTERS without words (each 512 x 704): 0 a smiling cartoon TYRE with a wrench (pit-stop mascot), 1 a chequered flag + a speed swoosh,
 *  2 a little racing car silhouette over sunset stripes */
export const posterTex = (k: 0 | 1 | 2) => ctex("spTPoster" + k, 512, 704, (g, r) => {
  const bg = ["#ffcc1e", "#3a6ad8", "#ff8a5a"][k];
  g.fillStyle = "#fff8ea"; g.fillRect(0, 0, 512, 704);
  g.fillStyle = bg; rr(g, 24, 24, 464, 656, 18); g.fill();
  g.lineJoin = "round"; g.lineCap = "round";
  if (k === 0) {
    g.fillStyle = "#ffe27a"; g.beginPath(); g.arc(256, 330, 230, 0, TAU); g.fill();
    g.fillStyle = "#2a2a32"; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(256, 360, 170, 0, TAU); g.fill(); g.stroke();
    for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; g.fillStyle = "#4a4a56"; g.save(); g.translate(256 + Math.cos(a) * 155, 360 + Math.sin(a) * 155); g.rotate(a); g.fillRect(-10, -18, 20, 36); g.restore(); }
    g.fillStyle = "#c8ccd4"; g.beginPath(); g.arc(256, 360, 92, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = "#fff"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(256 + s * 34, 340, 20, 26, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(256 + s * 34 + 5, 346, 9, 0, TAU); g.fill(); g.fillStyle = "#fff"; }
    g.lineWidth = 9; g.beginPath(); g.arc(256, 380, 42, 0.25, Math.PI - 0.25); g.stroke();
    g.fillStyle = "#e0403a"; g.beginPath(); g.ellipse(256, 410, 18, 10, 0, 0, Math.PI); g.fill();
  } else if (k === 1) {
    g.fillStyle = "#8ab8ff"; for (let i = 0; i < 4; i++) { g.globalAlpha = 0.5; g.fillRect(40, 480 + i * 40, 432 - i * 60, 14); } g.globalAlpha = 1;
    g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(130, 620); g.lineTo(150, 110); g.stroke();
    const fx = 150, fy = 110;
    for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) {
      const wav = (x: number) => 14 * Math.sin(x / 50 + 1);
      g.fillStyle = (i + j) % 2 ? "#ffffff" : INK; const x0 = fx + i * 46, y0 = fy + j * 46;
      g.beginPath(); g.moveTo(x0, y0 + wav(x0)); g.lineTo(x0 + 46, y0 + wav(x0 + 46)); g.lineTo(x0 + 46, y0 + 46 + wav(x0 + 46)); g.lineTo(x0, y0 + 46 + wav(x0)); g.closePath(); g.fill();
    }
    g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(fx, fy + 10, 276, 230);
  } else {
    for (let i = 0; i < 6; i++) { g.fillStyle = ["#ffd27a", "#ffb060", "#ff8a5a", "#e8607a", "#a85aa8", "#5a4a9a"][i]; g.fillRect(24, 24 + i * 70, 464, 70); }
    g.fillStyle = "#fff4c8"; g.beginPath(); g.arc(256, 380, 70, Math.PI, 0); g.fill();
    g.fillStyle = "#3a3060"; g.fillRect(24, 444, 464, 236);
    g.fillStyle = "#e0303a"; g.strokeStyle = INK; g.lineWidth = 9;
    g.beginPath(); g.moveTo(90, 470); g.quadraticCurveTo(120, 410, 210, 410); g.lineTo(300, 400); g.quadraticCurveTo(340, 380, 360, 420); g.lineTo(430, 440); g.lineTo(430, 470); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#2a2a32"; for (const x of [150, 380]) { g.beginPath(); g.arc(x, 478, 34, 0, TAU); g.fill(); g.stroke(); g.fillStyle = "#c8ccd4"; g.beginPath(); g.arc(x, 478, 13, 0, TAU); g.fill(); g.fillStyle = "#2a2a32"; }
    g.fillStyle = "#8ad8ff"; g.beginPath(); g.moveTo(250, 412); g.lineTo(300, 404); g.lineTo(320, 418); g.lineTo(250, 420); g.closePath(); g.fill();
    void r;
  }
  g.strokeStyle = INK; g.lineWidth = 10; rr(g, 24, 24, 464, 656, 18); g.stroke();
  for (const [x, y] of [[40, 40], [472, 40]]) { g.fillStyle = "#8a96a8"; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill(); }
});
/** the pit-crew CHEQUER band (512 x 64 = 2 m x 0.25 m): two rows of black / white squares, ink edged */
export const checkTex = () => ctex("spTCheck", 512, 64, (g) => {
  for (let j = 0; j < 2; j++) for (let i = 0; i < 16; i++) { g.fillStyle = (i + j) % 2 ? "#fbf6ec" : "#2a2232"; g.fillRect(i * 32, j * 32, 32, 32); }
  g.fillStyle = INK; g.fillRect(0, 0, 512, 3); g.fillRect(0, 61, 512, 3);
});
/** the ceiling: painted tongue-and-groove boards (1024 = 2 m), cream, soft seams (tinted) */
export const ceilTex = () => ctex("spTCeil", 1024, 1024, (g, r) => {
  g.fillStyle = "#fbf4e6"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 16; i++) {
    const k = 0.95 + 0.06 * r();
    g.fillStyle = `rgb(${Math.round(251 * k)},${Math.round(244 * k)},${Math.round(230 * k)})`; g.fillRect(i * 64, 0, 64, 1024);
    g.fillStyle = "rgba(150,130,110,0.4)"; g.fillRect(i * 64, 0, 3, 1024);
    g.fillStyle = "rgba(255,255,255,0.4)"; g.fillRect(i * 64 + 3, 0, 3, 1024);
  }
  blots(g, 1024, 1024, r, 14, ["190,170,150"], 0.06, 0.12, 60, 200);
});
/** the forecourt outside the door: warm sunny concrete slabs (1024 = 4 m) with grass in the joints */
export const forecourtTex = () => ctex("spTFore", 1024, 1024, (g, r) => {
  g.fillStyle = "#efe2c8"; g.fillRect(0, 0, 1024, 1024);
  blots(g, 1024, 1024, r, 30, ["255,246,226", "214,196,160"], 0.25, 0.45, 40, 160);
  for (let i = 0; i <= 4; i++) {
    g.fillStyle = "rgba(120,160,70,0.8)"; g.fillRect(i * 256 - 4, 0, 8, 1024); g.fillRect(0, i * 256 - 4, 1024, 8);
    g.fillStyle = "rgba(150,130,100,0.6)"; g.fillRect(i * 256 - 6, 0, 2, 1024); g.fillRect(0, i * 256 - 6, 1024, 2);
  }
  speck(g, 1024, 1024, r, 900, ["rgba(150,130,100,0.35)", "rgba(255,255,255,0.4)"], 0.8, 2.4);
});
/** red BRICK (512 = 1 m x 1 m): for the forecourt's low wall (tinted) */
export const brickTex = () => ctex("spTBrick", 512, 512, (g, r) => {
  g.fillStyle = "#e8dccc"; g.fillRect(0, 0, 512, 512);
  const BW = 128, BH = 42.67;
  for (let row = 0; row < 12; row++) for (let i = -1; i < 5; i++) {
    const x = i * BW + (row % 2 ? BW / 2 : 0), y = row * BH, k = 0.85 + 0.2 * r();
    g.fillStyle = `rgb(${Math.round(214 * k)},${Math.round(110 * k)},${Math.round(80 * k)})`; rr(g, x + 3, y + 3, BW - 6, BH - 6, 5); g.fill();
    g.fillStyle = "rgba(255,220,190,0.3)"; g.fillRect(x + 8, y + 6, BW - 16, 4);
  }
});
