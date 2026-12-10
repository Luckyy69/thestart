// OWNER: agent a (sets). "Floating Arm" painted canvas textures (wordless, generic, calm at phone size; every tile seamless where it repeats).
//   THE HALLWAY: the striped cream wallpaper, the blue wainscot, the runner rug, the window views (golden + THE TURN's deep sunset), the end
//     window's garden view, the lamp-shade linen, two little framed pictures, the next room's mint plaster.
//   THE CONTROL ROOM: the tufted pink quilting, the console face (dials, lamps, toggles: no words, no numbers), the porthole view, the bay's
//     padded blue-violet wall, the gasket diaphragm.
//   THE AUCTION ROOM: walnut panelling, red velvet, gilt, the patterned carpet, generic paintings (hills, a sailboat, fruit, a cow in a ruff).
import * as THREE from "three";
import { ctex } from "../bridge/paint";

const TAU = Math.PI * 2;
const INK = "#241726";
type G = CanvasRenderingContext2D;
const rgba = (h: string, a: number) => { const c = new THREE.Color(h); return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`; };
const noise = (g: G, w: number, h: number, r: () => number, n: number, a: number) => {
  for (let i = 0; i < n; i++) { g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
};
/** soft seamless blots (wrapped) */
const blots = (g: G, W: number, H: number, r: () => number, n: number, cols: string[], a0: number, a1: number, r0: number, r1: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, s = r0 + (r1 - r0) * r(), c = cols[Math.floor(r() * cols.length)], a = a0 + (a1 - a0) * r();
    for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) {
      const cx = x + dx, cy = y + dy;
      if (cx + s < 0 || cx - s > W || cy + s < 0 || cy - s > H) continue;
      const gr = g.createRadialGradient(cx, cy, 0, cx, cy, s); gr.addColorStop(0, rgba(c, a)); gr.addColorStop(1, rgba(c, 0));
      g.fillStyle = gr; g.fillRect(cx - s, cy - s, 2 * s, 2 * s);
    }
  }
};
const vgrad = (g: G, w: number, h: number, stops: [number, string][]) => { const gr = g.createLinearGradient(0, 0, 0, h); for (const [k, c] of stops) gr.addColorStop(k, c); g.fillStyle = gr; g.fillRect(0, 0, w, h); };
const glow = (g: G, x: number, y: number, r: number, c: string, a: number) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(c, a)); gr.addColorStop(0.35, rgba(c, a * 0.45)); gr.addColorStop(1, rgba(c, 0));
  g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
};
const cloud = (g: G, x: number, y: number, s: number, c: string) => {
  g.fillStyle = c; g.beginPath();
  g.ellipse(x, y, 70 * s, 16 * s, 0, 0, TAU); g.ellipse(x - 32 * s, y - 9 * s, 34 * s, 18 * s, 0, 0, TAU); g.ellipse(x + 22 * s, y - 13 * s, 40 * s, 22 * s, 0, 0, TAU);
  g.fill();
};

// ============================================================ THE HALLWAY
/** the hall WALLPAPER (1 tile = 0.5 m wide x 0.5 m): warm cream with soft wide stripes + a tiny cream leaf sprig row (calm) */
export const hallPaperTex = () => ctex("faHallPaper", 512, 512, (g, r) => {
  g.fillStyle = "#f6e4c2"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(255,246,226,0.55)"; g.fillRect(i * 128 + 8, 0, 56, 512); g.fillStyle = "rgba(226,190,140,0.16)"; g.fillRect(i * 128 + 64, 0, 3, 512); }
  g.strokeStyle = "rgba(214,170,120,0.28)"; g.lineWidth = 3; g.lineCap = "round";
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const x = i * 128 + 96, y = j * 128 + (i % 2 ? 64 : 0) + 40;
    g.beginPath(); g.moveTo(x, y + 18); g.quadraticCurveTo(x + 2, y, x, y - 16); g.stroke();
    g.beginPath(); g.ellipse(x - 6, y - 4, 6, 3, -0.6, 0, TAU); g.ellipse(x + 6, y + 4, 6, 3, 0.6, 0, TAU); g.stroke();
  }
  blots(g, 512, 512, r, 30, ["#e8c898", "#fff4dc"], 0.04, 0.1, 40, 120);
  noise(g, 512, 512, r, 1500, 0.025);
});
/** painted WAINSCOT (1 tile = 0.6 m wide x the wainscot height): soft blue raised panels, a lighter bevel, a deeper shadow line */
export const wainBlueTex = () => ctex("faWainBlue", 512, 512, (g, r) => {
  g.fillStyle = "#7c9ccc"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,255,255,0.10)"; g.fillRect(64, 70, 384, 372);
  g.lineWidth = 14; g.strokeStyle = "rgba(210,228,255,0.55)"; g.beginPath(); g.moveTo(58, 448); g.lineTo(58, 64); g.lineTo(454, 64); g.stroke();
  g.strokeStyle = "rgba(40,52,100,0.45)"; g.beginPath(); g.moveTo(454, 64); g.lineTo(454, 448); g.lineTo(58, 448); g.stroke();
  g.lineWidth = 4; g.strokeStyle = "rgba(40,52,100,0.3)"; g.strokeRect(78, 84, 356, 344);
  blots(g, 512, 512, r, 16, ["#6a88c0", "#9ab4e0"], 0.05, 0.1, 40, 120);
  noise(g, 512, 512, r, 1200, 0.025);
});
/** a hall RUNNER rug (1 tile = 0.9 m along u x the whole width in v): blue field, cream + orange border, a repeating diamond medallion */
export const runnerTex = () => ctex("faRunner", 1024, 512, (g, r) => {
  g.fillStyle = "#e8a04a"; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "#fff0d8"; g.fillRect(0, 26, 1024, 460);
  g.fillStyle = "#3a62b0"; g.fillRect(0, 48, 1024, 416);
  g.strokeStyle = "#fff0d8"; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 82); g.lineTo(1024, 82); g.moveTo(0, 430); g.lineTo(1024, 430); g.stroke();
  for (const cx of [256, 768]) {
    g.fillStyle = "#e8a04a"; g.beginPath(); g.moveTo(cx, 120); g.lineTo(cx + 170, 256); g.lineTo(cx, 392); g.lineTo(cx - 170, 256); g.closePath(); g.fill();
    g.fillStyle = "#2a4a90"; g.beginPath(); g.moveTo(cx, 152); g.lineTo(cx + 128, 256); g.lineTo(cx, 360); g.lineTo(cx - 128, 256); g.closePath(); g.fill();
    g.fillStyle = "#fff0d8"; g.beginPath(); g.arc(cx, 256, 34, 0, TAU); g.fill();
    g.fillStyle = "#e0505a"; g.beginPath(); g.arc(cx, 256, 16, 0, TAU); g.fill();
  }
  g.fillStyle = "#fff0d8"; for (const cx of [0, 512, 1024]) for (const cy of [150, 362]) { g.beginPath(); g.arc(cx, cy, 14, 0, TAU); g.fill(); }
  // the fringe dots along both long edges
  g.fillStyle = "#c8783a"; for (let x = 8; x < 1024; x += 32) { g.fillRect(x, 0, 10, 18); g.fillRect(x, 494, 10, 18); }
  noise(g, 1024, 512, r, 6000, 0.05);
});
/** THE WINDOW's VIEW (uv 0..1, 640 x 768): the low late-afternoon sun just off the left edge (its glow floods the sky's left side),
 *  soft clouds, far lilac hills, a few rooftops + a round tree, a hedge at the bottom. sunset = THE TURN: a deep orange sky, a plum zenith,
 *  the sun disc sitting low at the left, every silhouette deeper. Calm low in the frame (it sits behind his head on the bench). */
export const hallViewTex = (sunset: boolean) => ctex("faHallView" + (sunset ? "S" : "G"), 640, 768, (g, r) => {
  const W = 640, H = 768;
  vgrad(g, W, H, sunset
    ? [[0, "#4a3a8a"], [0.3, "#a8487a"], [0.52, "#f0604a"], [0.68, "#ff8a3a"], [0.8, "#ffb04a"], [1, "#ffc060"]]
    : [[0, "#7a9ae0"], [0.32, "#b8b4e8"], [0.55, "#ffc8a8"], [0.72, "#ffdca0"], [0.86, "#ffe8b4"], [1, "#ffe0a0"]]);
  const sx = 40, sy = sunset ? 520 : 470;
  glow(g, sx, sy, sunset ? 560 : 520, sunset ? "#ffd070" : "#fff4d0", sunset ? 0.95 : 0.9);
  glow(g, sx, sy, 150, "#fffbe8", sunset ? 0.9 : 1);
  if (sunset) { g.fillStyle = "#fff0b0"; g.beginPath(); g.arc(sx + 10, sy + 6, 62, 0, TAU); g.fill(); }
  const cc = sunset ? "rgba(255,150,120,0.85)" : "rgba(255,240,232,0.85)", cl = sunset ? "rgba(150,70,120,0.55)" : "rgba(220,210,240,0.5)";
  cloud(g, 430, 150, 1.3, cl); cloud(g, 420, 140, 1.25, cc); cloud(g, 200, 250, 0.9, cl); cloud(g, 194, 242, 0.85, cc); cloud(g, 540, 330, 0.7, cc);
  // far hills
  g.fillStyle = sunset ? "#b0507a" : "#c8a0c8"; g.beginPath(); g.moveTo(0, H); g.lineTo(0, 560); g.quadraticCurveTo(180, 510, 340, 560); g.quadraticCurveTo(500, 600, W, 540); g.lineTo(W, H); g.fill();
  g.fillStyle = sunset ? "#7a3a6a" : "#a080b0"; g.beginPath(); g.moveTo(0, H); g.lineTo(0, 610); g.quadraticCurveTo(220, 580, 420, 620); g.quadraticCurveTo(540, 640, W, 610); g.lineTo(W, H); g.fill();
  // rooftops (right) + a round tree (centre-right)
  const roof = sunset ? "#4a2448" : "#7a5a8a", wall = sunset ? "#5a2c50" : "#9a7aa0";
  for (const [x, w, h] of [[400, 110, 70], [520, 130, 90]] as [number, number, number][]) {
    g.fillStyle = wall; g.fillRect(x, 640 - h + 30, w, h + 200);
    g.fillStyle = roof; g.beginPath(); g.moveTo(x - 14, 640 - h + 34); g.lineTo(x + w / 2, 640 - h - 26); g.lineTo(x + w + 14, 640 - h + 34); g.closePath(); g.fill();
    g.fillStyle = sunset ? "#ffb04a" : "#ffe8a8"; g.fillRect(x + w / 2 - 12, 640 - h + 56, 24, 28);
  }
  g.fillStyle = sunset ? "#3a2040" : "#6a8a5a"; g.fillRect(318, 600, 14, 120);
  g.beginPath(); g.arc(325, 590, 52, 0, TAU); g.arc(296, 610, 36, 0, TAU); g.arc(356, 612, 38, 0, TAU); g.fill();
  // the hedge at the bottom (soft, calm)
  g.fillStyle = sunset ? "#3a2a48" : "#5a8a4a"; g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W; x += 40) g.quadraticCurveTo(x + 20, 676 - 14 * r(), x + 40, 690); g.lineTo(W, H); g.fill();
  // the sun's warm wash over the left half (light grazing the silhouettes)
  const lw = g.createLinearGradient(0, 0, W, 0); lw.addColorStop(0, sunset ? "rgba(255,170,80,0.35)" : "rgba(255,236,190,0.35)"); lw.addColorStop(0.6, "rgba(255,200,140,0)");
  g.fillStyle = lw; g.fillRect(0, 0, W, H);
  noise(g, W, H, r, 2500, 0.025);
});
/** the END WINDOW's garden view (never framed; the glass door at the hall's far left end) */
export const endViewTex = () => ctex("faEndView", 256, 512, (g) => {
  vgrad(g, 256, 512, [[0, "#9ab0e8"], [0.5, "#ffd8a8"], [0.75, "#ffe8b0"], [1, "#6a9a5a"]]);
  glow(g, 128, 300, 220, "#fff4d0", 0.9);
});
/** the floor-lamp SHADE linen (u around, v up): warm cream with soft vertical pleats + a trim band top and bottom */
export const shadeTex = () => ctex("faShade", 512, 256, (g, r) => {
  g.fillStyle = "#fff0cc"; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 32; i++) { const x = i * 16; const gr = g.createLinearGradient(x, 0, x + 16, 0); gr.addColorStop(0, "rgba(200,150,90,0.18)"); gr.addColorStop(0.5, "rgba(255,255,255,0.12)"); gr.addColorStop(1, "rgba(200,150,90,0.18)"); g.fillStyle = gr; g.fillRect(x, 0, 16, 256); }
  g.fillStyle = "#e8904a"; g.fillRect(0, 0, 512, 16); g.fillRect(0, 240, 512, 16);
  g.fillStyle = "#fff6e0"; for (let x = 0; x < 512; x += 16) { g.beginPath(); g.arc(x + 8, 8, 3, 0, TAU); g.arc(x + 8, 248, 3, 0, TAU); g.fill(); }
  noise(g, 512, 256, r, 800, 0.03);
});
/** two small framed HALL PICTURES (uv 0..1): 0 = a sun over two green hills, 1 = a potted cactus with a pink flower (no words) */
export const hallPicTex = (k: 0 | 1) => ctex("faHallPic" + k, 256, 320, (g, r) => {
  if (k === 0) {
    vgrad(g, 256, 320, [[0, "#9ac8f0"], [0.6, "#fff0c8"], [1, "#ffe0a0"]]);
    g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(170, 120, 34, 0, TAU); g.fill();
    g.fillStyle = "#6aa85a"; g.beginPath(); g.moveTo(0, 320); g.lineTo(0, 210); g.quadraticCurveTo(90, 160, 180, 230); g.lineTo(180, 320); g.fill();
    g.fillStyle = "#4a8a4a"; g.beginPath(); g.moveTo(60, 320); g.quadraticCurveTo(170, 190, 256, 220); g.lineTo(256, 320); g.fill();
  } else {
    g.fillStyle = "#f4e8f0"; g.fillRect(0, 0, 256, 320);
    g.fillStyle = "#e8784a"; g.beginPath(); g.moveTo(80, 230); g.lineTo(176, 230); g.lineTo(162, 296); g.lineTo(94, 296); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
    g.fillStyle = "#4aa86a"; g.beginPath(); g.roundRect(108, 110, 40, 124, 20); g.fill(); g.stroke();
    g.beginPath(); g.roundRect(70, 150, 30, 56, 15); g.fill(); g.stroke(); g.beginPath(); g.roundRect(156, 132, 30, 60, 15); g.fill(); g.stroke();
    g.fillStyle = "#ff6aa8"; g.beginPath(); g.arc(128, 104, 14, 0, TAU); g.fill(); g.stroke();
  }
  noise(g, 256, 320, r, 600, 0.03);
});
/** the NEXT ROOM's mint plaster (1 tile = 1.6 m) */
export const mintTex = () => ctex("faMint", 512, 512, (g, r) => {
  g.fillStyle = "#a8d4c4"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 36, ["#8cbcae", "#c4ecdc"], 0.06, 0.13, 60, 160);
  blots(g, 512, 512, r, 50, ["#8cbcae", "#d4f4e8"], 0.03, 0.06, 14, 40);
});
/** cream PLASTER (1 tile = 1.6 m) for ceilings */
export const creamTex = (key: string, base: string, dk: string, lt: string) => ctex("faCream" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 30, [dk, lt], 0.05, 0.12, 60, 160);
  blots(g, 512, 512, r, 50, [dk, lt], 0.02, 0.05, 14, 40);
});

// ============================================================ THE CONTROL ROOM
/** the tufted QUILTING (1 tile = 0.5 m): puffy diamond cushions, a deep stitched seam, a button at every crossing (base / dark / light) */
export const quiltTex = (key: string, base: string, dk: string, lt: string) => ctex("faQuilt" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  const n = 2, s = 512 / n;
  for (let i = -1; i <= n; i++) for (let j = -1; j <= n; j++) for (const off of [0, 0.5]) {
    const cx = (i + off) * s + s / 2, cy = (j + off) * s + s / 2;
    const gr = g.createRadialGradient(cx - s * 0.12, cy - s * 0.16, 4, cx, cy, s * 0.62);
    gr.addColorStop(0, rgba(lt, 0.75)); gr.addColorStop(0.55, rgba(base, 0)); gr.addColorStop(1, rgba(dk, 0.55));
    g.save(); g.beginPath(); g.moveTo(cx, cy - s / 2); g.lineTo(cx + s / 2, cy); g.lineTo(cx, cy + s / 2); g.lineTo(cx - s / 2, cy); g.closePath(); g.clip();
    g.fillStyle = gr; g.fillRect(cx - s, cy - s, 2 * s, 2 * s); g.restore();
  }
  g.strokeStyle = rgba(dk, 0.85); g.lineWidth = 5;
  for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(k * s, 0); g.lineTo(k * s + 512, 512); g.stroke(); g.beginPath(); g.moveTo(k * s + 512, 0); g.lineTo(k * s, 512); g.stroke(); }
  g.strokeStyle = rgba(lt, 0.4); g.lineWidth = 2; g.setLineDash([8, 8]);
  for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(k * s + 6, 0); g.lineTo(k * s + 518, 512); g.stroke(); }
  g.setLineDash([]);
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) for (const off of [0, 0.5]) {
    const x = (i + off) * s, y = (j + off) * s; if (x > 512 || y > 512) continue;
    for (const [dx, dy] of [[0, 0], [512, 0], [0, 512], [512, 512], [-512, 0], [0, -512]]) {
      const bx = x + dx, by = y + dy; if (bx < -20 || bx > 532 || by < -20 || by > 532) continue;
      g.fillStyle = rgba(dk, 0.9); g.beginPath(); g.arc(bx, by, 13, 0, TAU); g.fill();
      g.fillStyle = rgba(lt, 0.95); g.beginPath(); g.arc(bx - 3, by - 3, 6, 0, TAU); g.fill();
    }
  }
  noise(g, 512, 512, r, 1500, 0.03);
});
/** the CONSOLE FACE (1 tile = 1.2 m wide x 0.4 m high): navy panel, chunky round dials (cream faces, tick marks, red needles), rows of
 *  little coloured lamps, chrome toggle plates. NO words, NO numbers. */
export const consoleTex = () => ctex("faConsole", 1024, 340, (g, r) => {
  g.fillStyle = "#34437a"; g.fillRect(0, 0, 1024, 340);
  g.fillStyle = "rgba(255,255,255,0.07)"; g.fillRect(0, 0, 1024, 40);
  g.strokeStyle = "#20284a"; g.lineWidth = 6; for (let x = 0; x <= 1024; x += 256) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 340); g.stroke(); }
  for (let k = 0; k < 4; k++) {
    const x0 = k * 256;
    // a big dial
    const cx = x0 + 74, cy = 150;
    g.fillStyle = "#c8a03a"; g.beginPath(); g.arc(cx, cy, 56, 0, TAU); g.fill();
    g.fillStyle = "#fff4dc"; g.beginPath(); g.arc(cx, cy, 46, 0, TAU); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3;
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.8 + 1.4 * i / 10); g.beginPath(); g.moveTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34); g.lineTo(cx + Math.cos(a) * (i % 5 ? 41 : 44), cy + Math.sin(a) * (i % 5 ? 41 : 44)); g.stroke(); }
    g.strokeStyle = "#e0303a"; g.lineWidth = 5; const na = Math.PI * (1.0 + 0.9 * r()); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(na) * 38, cy + Math.sin(na) * 38); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, 6, 0, TAU); g.fill();
    // little lamps
    const cols = ["#ff5a5a", "#ffd23a", "#5ae07a", "#5ac8ff"];
    for (let i = 0; i < 4; i++) { const lx = x0 + 150 + (i % 2) * 34, ly = 70 + Math.floor(i / 2) * 36; g.fillStyle = "#1a2040"; g.beginPath(); g.arc(lx, ly, 13, 0, TAU); g.fill(); g.fillStyle = cols[(i + k) % 4]; g.beginPath(); g.arc(lx, ly, 9, 0, TAU); g.fill(); g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(lx - 3, ly - 3, 3, 0, TAU); g.fill(); }
    // toggle plates
    for (let i = 0; i < 3; i++) { const tx = x0 + 142 + i * 30, ty = 200; g.fillStyle = "#c8ccd8"; g.fillRect(tx - 10, ty, 20, 34); g.fillStyle = "#8a90a8"; g.fillRect(tx - 3, ty + (i % 2 ? 4 : 16), 6, 14); }
    // a row of slider slots
    g.fillStyle = "#1a2040"; g.fillRect(x0 + 140, 262, 96, 10); g.fillStyle = "#ffd23a"; g.fillRect(x0 + 150 + 60 * r(), 256, 12, 22);
  }
  g.fillStyle = "rgba(0,0,0,0.18)"; g.fillRect(0, 316, 1024, 24);
  noise(g, 1024, 340, r, 2500, 0.03);
});
/** the PORTHOLE's VIEW (uv 0..1): a warm low sun over soft pink cloud hills (a cosy dream sky inside his head) */
export const portViewTex = () => ctex("faPortView", 512, 512, (g, r) => {
  vgrad(g, 512, 512, [[0, "#8a8ae0"], [0.4, "#f4a8c8"], [0.62, "#ffc89a"], [0.8, "#ffe0a8"], [1, "#ffd090"]]);
  glow(g, 170, 330, 300, "#fff0c0", 0.9);
  g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(170, 330, 46, 0, TAU); g.fill();
  cloud(g, 380, 160, 1.1, "rgba(255,236,240,0.85)"); cloud(g, 120, 120, 0.8, "rgba(255,236,240,0.8)");
  g.fillStyle = "#f0a0c0"; g.beginPath(); g.moveTo(0, 512); g.lineTo(0, 400); g.quadraticCurveTo(140, 360, 260, 410); g.quadraticCurveTo(400, 450, 512, 390); g.lineTo(512, 512); g.fill();
  g.fillStyle = "#c878a8"; g.beginPath(); g.moveTo(0, 512); g.lineTo(0, 450); g.quadraticCurveTo(200, 420, 330, 460); g.quadraticCurveTo(440, 480, 512, 450); g.lineTo(512, 512); g.fill();
  noise(g, 512, 512, r, 1200, 0.025);
});
/** the bay's GASKET diaphragm (uv 0..1): a soft dark-red rubber disc with radial slits (the arm beam pushes through it) */
export const gasketTex = () => ctex("faGasket", 512, 512, (g) => {
  const gr = g.createRadialGradient(256, 256, 20, 256, 256, 256); gr.addColorStop(0, "#5a1a2a"); gr.addColorStop(0.7, "#8a2a3a"); gr.addColorStop(1, "#b84a5a");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(30,6,14,0.8)"; g.lineWidth = 6;
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.beginPath(); g.moveTo(256 + Math.cos(a) * 26, 256 + Math.sin(a) * 26); g.lineTo(256 + Math.cos(a) * 240, 256 + Math.sin(a) * 240); g.stroke(); }
  g.strokeStyle = "rgba(255,170,180,0.25)"; g.lineWidth = 3;
  for (let i = 0; i < 12; i++) { const a = (i / 12 + 0.02) * TAU; g.beginPath(); g.moveTo(256 + Math.cos(a) * 40, 256 + Math.sin(a) * 40); g.lineTo(256 + Math.cos(a) * 236, 256 + Math.sin(a) * 236); g.stroke(); }
});

// ============================================================ THE AUCTION ROOM
/** WALNUT PANELLING (1 tile = 0.9 m wide x 1.2 m): raised panels with a lit top-left bevel + a dark bottom-right one, soft grain */
export const walnutPanelTex = () => ctex("faWalnut", 512, 683, (g, r) => {
  g.fillStyle = "#6a3424"; g.fillRect(0, 0, 512, 683);
  for (let k = 0; k < 40; k++) { g.strokeStyle = r() < 0.5 ? "rgba(40,16,8,0.18)" : "rgba(160,90,50,0.14)"; g.lineWidth = 2 + 3 * r(); const x = r() * 512; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= 683; y += 40) g.lineTo(x + 6 * Math.sin(y / 70 + k), y); g.stroke(); }
  const P = (x: number, y: number, w: number, h: number) => {
    g.fillStyle = "rgba(140,70,40,0.35)"; g.fillRect(x, y, w, h);
    g.lineWidth = 12; g.strokeStyle = "rgba(220,150,100,0.5)"; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y); g.lineTo(x + w, y); g.stroke();
    g.strokeStyle = "rgba(30,10,6,0.65)"; g.beginPath(); g.moveTo(x + w, y); g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.stroke();
    g.lineWidth = 3; g.strokeStyle = "rgba(255,200,110,0.35)"; g.strokeRect(x + 16, y + 16, w - 32, h - 32);
  };
  P(50, 50, 412, 583);
  noise(g, 512, 683, r, 2500, 0.04);
});
/** red VELVET (1 tile = 0.5 m across): soft vertical fold bands, a fine pile grain */
export const velvetTex = (key: string, base: string, dk: string, lt: string) => ctex("faVelvet" + key, 256, 256, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  const gr = g.createLinearGradient(0, 0, 256, 0);
  gr.addColorStop(0, dk); gr.addColorStop(0.3, base); gr.addColorStop(0.5, lt); gr.addColorStop(0.7, base); gr.addColorStop(1, dk);
  g.globalAlpha = 0.45; g.fillStyle = gr; g.fillRect(0, 0, 256, 256); g.globalAlpha = 1;
  noise(g, 256, 256, r, 2000, 0.05);
});
/** GILT moulding (1 tile = 0.5 m): gold with a carved bead + leaf band */
export const giltTex = () => ctex("faGilt", 256, 256, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#f8d870"); gr.addColorStop(0.5, "#d8a03a"); gr.addColorStop(1, "#f0c860");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(120,70,20,0.6)"; g.lineWidth = 4;
  for (let x = 0; x <= 256; x += 32) { g.beginPath(); g.ellipse(x + 16, 128, 12, 40, 0, 0, TAU); g.stroke(); }
  g.fillStyle = "rgba(255,248,210,0.5)"; for (let x = 0; x <= 256; x += 32) { g.beginPath(); g.arc(x, 36, 7, 0, TAU); g.arc(x + 16, 220, 7, 0, TAU); g.fill(); }
  noise(g, 256, 256, r, 600, 0.05);
});
/** the auction CARPET (1 tile = 1.2 m): deep red with a gold trellis + little rosettes */
export const aucCarpetTex = () => ctex("faAucCarpet", 512, 512, (g, r) => {
  g.fillStyle = "#8a1a2a"; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(240,180,70,0.7)"; g.lineWidth = 6;
  for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 256, 0); g.lineTo(k * 256 + 512, 512); g.stroke(); g.beginPath(); g.moveTo(k * 256 + 512, 0); g.lineTo(k * 256, 512); g.stroke(); }
  for (const [x, y] of [[0, 0], [256, 256], [512, 0], [0, 512], [512, 512], [256, 0], [0, 256], [512, 256], [256, 512]] as [number, number][]) {
    const big = (x + y) % 512 === 0;
    g.fillStyle = big ? "#f0b446" : "#2a3a6a"; g.beginPath(); g.arc(x, y, big ? 30 : 20, 0, TAU); g.fill();
    g.fillStyle = big ? "#8a1a2a" : "#f0b446"; g.beginPath(); g.arc(x, y, big ? 12 : 8, 0, TAU); g.fill();
  }
  noise(g, 512, 512, r, 5000, 0.05);
});
/** generic gallery PAINTINGS (uv 0..1, 320 x 400): 0 rolling hills + a tree, 1 a sailboat at sea, 2 a bowl of fruit, 3 a cow in a ruff collar */
export const paintingTex = (k: 0 | 1 | 2 | 3) => ctex("faPaint" + k, 320, 400, (g, r) => {
  const W = 320, H = 400;
  if (k === 0) {
    vgrad(g, W, H, [[0, "#8ab0d8"], [0.55, "#f4dcb0"], [1, "#e8c890"]]);
    g.fillStyle = "#6a8a4a"; g.beginPath(); g.moveTo(0, H); g.lineTo(0, 260); g.quadraticCurveTo(140, 200, 320, 270); g.lineTo(W, H); g.fill();
    g.fillStyle = "#4a6a3a"; g.beginPath(); g.moveTo(0, H); g.lineTo(0, 320); g.quadraticCurveTo(180, 280, 320, 330); g.lineTo(W, H); g.fill();
    g.fillStyle = "#4a3020"; g.fillRect(214, 190, 12, 80); g.fillStyle = "#3a5a2a"; g.beginPath(); g.arc(220, 180, 40, 0, TAU); g.arc(196, 196, 26, 0, TAU); g.arc(246, 198, 28, 0, TAU); g.fill();
  } else if (k === 1) {
    vgrad(g, W, H, [[0, "#9ab8e0"], [0.5, "#f8e4c0"], [0.6, "#4a7ab0"], [1, "#2a4a80"]]);
    g.fillStyle = "#5a3a2a"; g.beginPath(); g.moveTo(90, 250); g.lineTo(230, 250); g.lineTo(206, 280); g.lineTo(114, 280); g.closePath(); g.fill();
    g.fillStyle = "#fff4e0"; g.beginPath(); g.moveTo(160, 100); g.lineTo(160, 240); g.lineTo(226, 240); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(152, 120); g.lineTo(152, 240); g.lineTo(104, 240); g.closePath(); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(30 + i * 50, 310 + (i % 2) * 30); g.lineTo(60 + i * 50, 310 + (i % 2) * 30); g.stroke(); }
  } else if (k === 2) {
    vgrad(g, W, H, [[0, "#3a2a2a"], [1, "#6a4a3a"]]);
    g.fillStyle = "#8a6a4a"; g.fillRect(0, 300, W, 100);
    for (const [x, y, rr, c] of [[120, 250, 40, "#e0303a"], [190, 245, 38, "#f0a030"], [158, 210, 36, "#7ab83a"], [220, 210, 28, "#8a3a8a"]] as [number, number, number, string][]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, rr, 0, TAU); g.fill(); g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.arc(x - rr * 0.35, y - rr * 0.35, rr * 0.25, 0, TAU); g.fill(); }
    g.fillStyle = "#d8c8a8"; g.beginPath(); g.ellipse(165, 290, 110, 36, 0, 0, Math.PI); g.fill();
  } else {
    vgrad(g, W, H, [[0, "#4a3a3a"], [1, "#2a2020"]]);
    // a stately cow in a white ruff collar (a deadpan old-master portrait)
    g.fillStyle = "#f4ece0"; g.beginPath(); g.ellipse(160, 330, 120, 80, 0, Math.PI, TAU); g.fill();
    g.fillStyle = "#fff8f0"; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(70 + i * 22.5, 280, 16, 24, 0, 0, TAU); g.fill(); }
    g.strokeStyle = "rgba(120,100,90,0.6)"; g.lineWidth = 2; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(70 + i * 22.5, 280, 16, 24, 0, 0, TAU); g.stroke(); }
    g.fillStyle = "#f4ece0"; g.beginPath(); g.ellipse(160, 180, 70, 86, 0, 0, TAU); g.fill();
    g.fillStyle = "#3a2a2a"; g.beginPath(); g.ellipse(130, 150, 30, 36, 0.3, 0, TAU); g.fill();
    g.fillStyle = "#f4b8b0"; g.beginPath(); g.ellipse(160, 236, 46, 30, 0, 0, TAU); g.fill();
    g.fillStyle = "#3a2a2a"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(160 + s * 16, 236, 6, 9, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(160 + s * 26, 170, 7, 0, TAU); g.fill(); }
    g.fillStyle = "#f4ece0"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(160 + s * 78, 128, 26, 12, s * 0.4, 0, TAU); g.fill(); }
    g.fillStyle = "#e8d8b0"; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(160 + s * 40, 104); g.quadraticCurveTo(160 + s * 60, 70, 160 + s * 50, 60); g.lineTo(160 + s * 34, 100); g.fill(); }
  }
  // varnish
  const vg = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 260); vg.addColorStop(0, "rgba(255,220,150,0.08)"); vg.addColorStop(1, "rgba(60,30,10,0.35)");
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  noise(g, W, H, r, 1200, 0.04);
});

// ============================================================ THE CONTROL ROOM (extra)
/** the little round SCREENS' wave lines (1024 x 384: three rows, seamless along u; u scrolls): a green sine, an amber heartbeat blip, a
 *  cyan wobble on a dark teal glass with a faint grid. NO words, NO numbers. */
export const waveTex = () => {
  const t = ctex("faWaves", 1024, 384, (g) => {
    const rows: [string, (x: number) => number][] = [
      ["#7aff9a", (x) => Math.sin((x / 1024) * TAU * 4) * 34],
      ["#ffd060", (x) => { const u = ((x / 1024) * 3) % 1; return u > 0.42 && u < 0.58 ? -Math.sin(((u - 0.42) / 0.16) * TAU) * 46 * (u < 0.5 ? 1 : 0.5) : 0; }],
      ["#7ae8ff", (x) => Math.sin((x / 1024) * TAU * 2) * 22 + Math.sin((x / 1024) * TAU * 6) * 12],
    ];
    rows.forEach(([c, fn], k) => {
      const y0 = k * 128, yc = y0 + 64;
      g.fillStyle = "#0e3a40"; g.fillRect(0, y0, 1024, 128);
      g.strokeStyle = "rgba(120,220,200,0.14)"; g.lineWidth = 2;
      for (let x = 0; x <= 1024; x += 32) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + 128); g.stroke(); }
      for (let y = y0 + 16; y < y0 + 128; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
      for (const [lw, a] of [[14, 0.18], [8, 0.35], [4, 1]] as [number, number][]) {
        g.strokeStyle = rgba(c, a); g.lineWidth = lw; g.lineJoin = "round"; g.beginPath();
        for (let x = 0; x <= 1024; x += 4) { const y = yc + fn(x); if (x === 0) g.moveTo(x, y); else g.lineTo(x, y); }
        g.stroke();
      }
    });
  });
  t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true;
  return t;
};
/** a round wall GAUGE face (uv 0..1): cream, tick marks, a coloured arc band, NO numbers (the needle is a separate mesh) */
export const gaugeTex = () => ctex("faGauge", 256, 256, (g) => {
  const c = 128;
  g.fillStyle = "#fff4dc"; g.fillRect(0, 0, 256, 256);
  const gr = g.createRadialGradient(c - 30, c - 40, 10, c, c, 140); gr.addColorStop(0, "rgba(255,255,255,0.5)"); gr.addColorStop(1, "rgba(180,140,100,0.3)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (const [a0, a1, col] of [[0.75, 1.45, "#7ad08a"], [1.45, 1.95, "#ffd060"], [1.95, 2.25, "#ff6a6a"]] as [number, number, string][]) {
    g.strokeStyle = col; g.lineWidth = 16; g.beginPath(); g.arc(c, c, 92, Math.PI * a0, Math.PI * a1); g.stroke();
  }
  g.strokeStyle = INK; g.lineWidth = 4;
  for (let i = 0; i <= 15; i++) { const a = Math.PI * (0.75 + (1.5 * i) / 15), r1 = i % 5 ? 104 : 112; g.beginPath(); g.moveTo(c + Math.cos(a) * 82, c + Math.sin(a) * 82); g.lineTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1); g.stroke(); }
});
