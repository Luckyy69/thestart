// OWNER: interior agent. Canvas textures for the eye control room: the FRONT wall (white sclera plaster, branching pink
// veins, rivet rows), the side-wall panels (retro teal dado + plaster), the tiled FLOOR with a drain, the ceiling
// panels, the console face (knobs, toggles, lamps), the CRT screens ("AIR QUALITY: OK" -> the red squiggle alert), the
// "DAYS WITHOUT ONION INCIDENT: 0" board, the "CORNEA - DO NOT TOUCH" plate, the framed photo of BEAN, the "WORLD'S
// BEST NERVE" mug wrap, the blurry golden kitchen OUTSIDE the window and BEAN's giant eyelashes.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

const TAU = Math.PI * 2;
const FONT = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const MONO = "'DejaVu Sans Mono', 'Liberation Mono', monospace";
const INK = "#1c1420";
const no = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
/** a branching vein (recursive, deterministic) */
const vein = (g: CanvasRenderingContext2D, r: () => number, x: number, y: number, a: number, len: number, w: number, depth: number) => {
  if (depth <= 0 || w < 0.8) return;
  let px = x, py = y;
  g.lineWidth = w; g.beginPath(); g.moveTo(px, py);
  const n = 6;
  for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.6; px += Math.cos(a) * len / n; py += Math.sin(a) * len / n; g.lineTo(px, py); }
  g.stroke();
  vein(g, r, px, py, a - 0.5 - r() * 0.4, len * 0.7, w * 0.65, depth - 1);
  if (r() < 0.8) vein(g, r, x + (px - x) * 0.5, y + (py - y) * 0.5, a + 0.6 + r() * 0.4, len * 0.6, w * 0.6, depth - 1);
};

/** the FRONT wall (4.4 x 2.7 m): white sclera plaster, pink veins creeping in from the edges, rivet rows, a dado */
export const frontWallTex = () => no(ctex("eyFront", 1630, 1000, (g, r) => {
  const W = 1630, H = 1000;
  const gr = g.createRadialGradient(W / 2, H * 0.45, 100, W / 2, H * 0.45, W * 0.7); gr.addColorStop(0, "#fbf8f4"); gr.addColorStop(1, "#ecdcdc");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${220 + r() * 30},${200 + r() * 30},${200 + r() * 30},0.25)`; g.fillRect(r() * W, r() * H, 3, 3); }
  g.lineCap = "round"; g.lineJoin = "round";
  for (let i = 0; i < 9; i++) {
    const side = i % 4, t = r();
    const [x, y, a] = side === 0 ? [0, t * H, 0] : side === 1 ? [W, t * H, Math.PI] : side === 2 ? [t * W, 0, Math.PI / 2] : [t * W, H * 0.62, -Math.PI / 2];
    g.strokeStyle = "rgba(214,70,96,0.75)"; vein(g, r, x, y, a + (r() - 0.5) * 0.5, 260 + r() * 140, 9, 4);
  }
  // the dado: lower 0.75 m teal panels with a chrome rail
  const d0 = H - (0.75 / 2.7) * H;
  g.fillStyle = "#3a8a92"; g.fillRect(0, d0, W, H - d0);
  for (let x = 20; x < W; x += 200) { g.strokeStyle = "rgba(20,50,60,0.5)"; g.lineWidth = 4; rr(g, x, d0 + 26, 170, H - d0 - 52, 14); g.stroke(); }
  g.fillStyle = "#c8d4dc"; g.fillRect(0, d0 - 14, W, 14); g.fillStyle = INK; g.fillRect(0, d0 - 16, W, 3); g.fillRect(0, d0, W, 3);
  // rivet rows
  for (const y of [40, d0 - 40]) for (let x = 30; x < W; x += 70) { g.fillStyle = "#b8a8a8"; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x - 2, y - 2, 2.5, 0, TAU); g.fill(); }
}));
/** side walls (1 m tile x 2.7 m): plaster with faint vein + the teal dado */
export const sideWallTex = () => ctex("eySide", 400, 1080, (g, r) => {
  const H = 1080, d0 = H - (0.75 / 2.7) * H;
  g.fillStyle = "#f4eeee"; g.fillRect(0, 0, 400, H);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(220,${190 + r() * 30},${190 + r() * 30},0.25)`; g.fillRect(r() * 400, r() * H, 3, 3); }
  g.strokeStyle = "rgba(214,70,96,0.35)"; g.lineCap = "round"; vein(g, r, 0, 200 + r() * 300, 0.2, 220, 5, 3);
  g.fillStyle = "#3a8a92"; g.fillRect(0, d0, 400, H - d0);
  g.strokeStyle = "rgba(20,50,60,0.5)"; g.lineWidth = 4; rr(g, 25, d0 + 26, 350, H - d0 - 52, 14); g.stroke();
  g.fillStyle = "#c8d4dc"; g.fillRect(0, d0 - 14, 400, 14); g.fillStyle = INK; g.fillRect(0, d0 - 16, 400, 3); g.fillRect(0, d0, 400, 3);
  for (let x = 30; x < 400; x += 70) { g.fillStyle = "#b8a8a8"; g.beginPath(); g.arc(x, 40, 7, 0, TAU); g.fill(); }
});
/** floor tiles (1 m tile, 0.25 m tiles: off-white + pale blue checks) */
export const floorTex = () => ctex("eyFloor", 512, 512, (g, r) => {
  const s = 128;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? "#cfe2ea" : "#f2f4f2"; g.fillRect(i * s, j * s, s, s); g.fillStyle = `rgba(120,140,150,${r() * 0.06})`; g.fillRect(i * s, j * s, s, s); }
  g.strokeStyle = "#8aa0a8"; g.lineWidth = 4;
  for (let k = 0; k <= 512; k += s) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 512); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(512, k); g.stroke(); }
});
/** the round floor DRAIN grate */
export const drainTex = () => no(ctex("eyDrain", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#8a949c"; g.beginPath(); g.arc(128, 128, 124, 0, TAU); g.fill();
  g.fillStyle = "#2a3038"; for (let i = -4; i <= 4; i++) { g.save(); g.beginPath(); g.arc(128, 128, 104, 0, TAU); g.clip(); g.fillRect(128 + i * 24 - 7, 20, 14, 216); g.restore(); }
  g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 120, 0, TAU); g.stroke();
}));
/** ceiling panels (1 m tile) */
export const ceilTex = () => ctex("eyCeil", 256, 256, (g, r) => {
  g.fillStyle = "#e8ecee"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(150,160,170,${r() * 0.2})`; g.fillRect(r() * 256, r() * 256, 2, 2); }
  g.strokeStyle = "#9aa4ac"; g.lineWidth = 6; g.strokeRect(3, 3, 250, 250);
});
/** the console's sloped face (2.2 x 0.3 m): knobs, toggles, lamps, a VU meter */
export const consoleTex = () => no(ctex("eyConsole", 1468, 200, (g, r) => {
  g.fillStyle = "#5a6a7a"; g.fillRect(0, 0, 1468, 200);
  g.strokeStyle = "rgba(20,30,40,0.6)"; g.lineWidth = 4; for (let x = 0; x < 1468; x += 245) g.strokeRect(x + 8, 10, 229, 180);
  for (let i = 0; i < 26; i++) { const x = 40 + i * 54 + (i % 3) * 4, y = 60 + (i % 2) * 70; const c = ["#ff4a4a", "#ffd23a", "#5ae05a", "#5ac8ff"][Math.floor(r() * 4)];
    if (i % 3 === 0) { g.fillStyle = "#e8e0d0"; g.beginPath(); g.arc(x, y, 16, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 10 * Math.cos(r() * 6), y + 10 * Math.sin(r() * 6)); g.stroke(); }
    else if (i % 3 === 1) { g.fillStyle = c; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
    else { g.fillStyle = "#c0c8d0"; g.fillRect(x - 6, y - 18, 12, 36); g.fillStyle = INK; g.fillRect(x - 3, y - (r() < 0.5 ? 18 : 0), 6, 18); } }
}));
/** a CRT screen: state 0 "AIR QUALITY: OK" (calm green), 1 the alert (red squiggle) */
export const crtTex = (s: number) => no(ctex("eyCrt" + s, 512, 384, (g) => {
  g.fillStyle = s ? "#2a0808" : "#062a12"; g.fillRect(0, 0, 512, 384);
  const c = s ? "#ff5a4a" : "#5aff8a";
  g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 6; g.font = `bold 40px ${MONO}`; g.textAlign = "center";
  g.fillText("AIR QUALITY:", 256, 80);
  g.font = `bold ${s ? 70 : 84}px ${MONO}`; g.fillText(s ? "ONION!!" : "OK", 256, s ? 170 : 180);
  g.beginPath();
  for (let x = 30; x <= 482; x += 4) { const u = (x - 30) / 452; const y = 280 + (s ? Math.sin(u * 60) * 48 * Math.sin(u * 7 + 1) + Math.sin(u * 150) * 14 : Math.sin(u * 12) * 8); if (x === 30) g.moveTo(x, y); else g.lineTo(x, y); }
  g.stroke();
  g.fillStyle = "rgba(0,0,0,0.25)"; for (let y = 0; y < 384; y += 6) g.fillRect(0, y, 512, 2);
  const vg = g.createRadialGradient(256, 192, 120, 256, 192, 340); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.55)"); g.fillStyle = vg; g.fillRect(0, 0, 512, 384);
}));
/** "DAYS WITHOUT ONION INCIDENT: 0" (0.9 x 0.5 m) */
export const daysTex = () => no(ctex("eyDays", 720, 400, (g) => {
  g.fillStyle = "#2a3a4a"; rr(g, 0, 0, 720, 400, 30); g.fill();
  g.fillStyle = "#fff4d8"; rr(g, 16, 16, 688, 368, 22); g.fill();
  g.fillStyle = INK; g.textAlign = "center"; g.font = `bold 46px ${FONT}`; g.fillText("DAYS WITHOUT", 360, 82); g.fillText("ONION INCIDENT:", 360, 136);
  g.fillStyle = "#1c1c1c"; rr(g, 270, 160, 180, 200, 16); g.fill();
  g.fillStyle = "#ff4a3a"; g.font = `bold 170px ${FONT}`; g.fillText("0", 360, 320);
  g.strokeStyle = INK; g.lineWidth = 10; rr(g, 5, 5, 710, 390, 28); g.stroke();
}));
/** the "CORNEA - DO NOT TOUCH" brass plate (0.8 x 0.14 m) */
export const corneaTex = () => no(ctex("eyCornea", 800, 140, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 140); gr.addColorStop(0, "#f8d880"); gr.addColorStop(1, "#b8862a");
  g.fillStyle = gr; rr(g, 0, 0, 800, 140, 26); g.fill();
  g.strokeStyle = INK; g.lineWidth = 8; rr(g, 4, 4, 792, 132, 24); g.stroke();
  g.fillStyle = INK; g.textAlign = "center"; g.font = `bold 52px ${FONT}`; g.fillText("CORNEA – DO NOT TOUCH", 400, 90);
  for (const x of [26, 774]) { g.fillStyle = "#8a6a2a"; g.beginPath(); g.arc(x, 70, 9, 0, TAU); g.fill(); }
}));
/** a framed photo of BEAN (smiling, a thumbs up) "OUR BOSS" */
export const photoTex = () => no(ctex("eyPhoto", 360, 440, (g) => {
  g.fillStyle = "#8a5a32"; g.fillRect(0, 0, 360, 440); g.fillStyle = "#fffaf0"; g.fillRect(22, 22, 316, 396);
  g.fillStyle = "#9ad0f0"; g.fillRect(42, 42, 276, 300);
  g.fillStyle = "#f6c890"; g.beginPath(); g.ellipse(180, 200, 78, 96, 0, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#6a3a1a"; g.beginPath(); g.ellipse(180, 120, 80, 36, 0, Math.PI, TAU); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(152, 190, 9, 0, TAU); g.arc(208, 190, 9, 0, TAU); g.fill();
  g.lineWidth = 6; g.beginPath(); g.arc(180, 222, 34, 0.2, Math.PI - 0.2); g.stroke();
  g.fillStyle = "#e86a5a"; g.fillRect(100, 300, 160, 42);
  g.fillStyle = INK; g.font = `bold 40px ${FONT}`; g.textAlign = "center"; g.fillText("OUR BOSS", 180, 395);
  g.strokeStyle = "#ff4a6a"; g.lineWidth = 5; g.beginPath(); g.moveTo(270, 60); g.bezierCurveTo(250, 40, 230, 70, 270, 95); g.bezierCurveTo(310, 70, 290, 40, 270, 60); g.stroke();
}));
/** the mug wrap "WORLD'S BEST NERVE" */
export const mugTex = () => no(ctex("eyMug", 512, 160, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 160);
  g.fillStyle = "#e84a6a"; g.font = `bold 40px ${FONT}`; g.textAlign = "center"; g.fillText("WORLD'S BEST", 256, 66); g.fillText("NERVE", 256, 118);
  g.strokeStyle = "#e84a6a"; g.lineWidth = 6; g.beginPath(); g.moveTo(60, 140); g.lineTo(90, 110); g.lineTo(110, 150); g.lineTo(140, 100); g.stroke();
}));
/** the blurry golden KITCHEN seen through the cornea (outside, 4 x 4 m) */
export const outsideTex = () => no(ctex("eyOutside", 1024, 1024, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#ffd890"); gr.addColorStop(0.55, "#f4b870"); gr.addColorStop(1, "#c8804a");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  (g as CanvasRenderingContext2D & { filter: string }).filter = "blur(22px)";
  g.fillStyle = "#fff4c8"; g.beginPath(); g.ellipse(250, 300, 170, 150, 0, 0, TAU); g.fill();               // the sunny window
  g.fillStyle = "#8ab08a"; g.fillRect(560, 200, 300, 220); g.fillRect(620, 470, 260, 120);                  // sage cabinets
  g.fillStyle = "#c86a3a"; g.beginPath(); g.ellipse(760, 330, 60, 40, 0, 0, TAU); g.fill();                 // a copper pan
  g.fillStyle = "#a8683a"; g.fillRect(0, 690, 1024, 120);                                                   // the counter
  g.fillStyle = "#e8d0a0"; g.beginPath(); g.ellipse(470, 700, 130, 60, 0, 0, TAU); g.fill();                // the cutting board
  g.fillStyle = "#f8f0d8"; g.beginPath(); g.ellipse(430, 670, 50, 44, 0, 0, TAU); g.ellipse(520, 672, 50, 44, 0, 0, TAU); g.fill(); // the onion halves
  g.fillStyle = "#d8a050"; g.beginPath(); g.ellipse(160, 560, 70, 110, 0, 0, TAU); g.fill();               // a bottle
  (g as CanvasRenderingContext2D & { filter: string }).filter = "none";
  const vg = g.createRadialGradient(512, 512, 250, 512, 512, 720); vg.addColorStop(0, "rgba(255,240,200,0)"); vg.addColorStop(1, "rgba(150,80,40,0.35)"); g.fillStyle = vg; g.fillRect(0, 0, 1024, 1024);
}));
/** BEAN's giant EYELASHES (cut-out card, curving down over the top of the window from outside) */
export const lashTex = () => no(ctex("eyLash", 1024, 512, (g) => {
  g.clearRect(0, 0, 1024, 512);
  // the upper lid rim: a dark-skin arc band
  g.fillStyle = "#c8865a"; g.beginPath(); g.ellipse(512, -60, 560, 200, 0, 0, Math.PI); g.fill();
  g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(512, -60, 560, 200, 0, 0, Math.PI); g.stroke();
  // tapered, curvy lashes: each a chain of short strokes thinning toward a tip that curls outward + up
  g.lineCap = "round"; g.strokeStyle = INK;
  for (let i = 0; i < 19; i++) {
    const u = i / 18, a = Math.PI * (0.05 + 0.9 * u), x0 = 512 + Math.cos(a) * 560, y0 = -60 + Math.sin(a) * 200;
    const dx = (u - 0.5) * 2, L = 230 + 70 * (1 - Math.abs(dx)) + 30 * Math.sin(i * 2.7), sgn = dx === 0 ? 1 : Math.sign(dx);
    let px = x0, py = y0, ang = Math.PI / 2 - dx * 0.5;
    const N = 16;
    for (let k = 0; k < N; k++) {
      const s = k / N;
      ang -= sgn * (0.02 + 0.09 * s * s) * (0.6 + 0.6 * Math.abs(dx)) + (dx === 0 ? 0.04 * s : 0);
      const nx = px + Math.cos(ang) * L / N, ny = py + Math.sin(ang) * L / N;
      g.lineWidth = 15 * (1 - s) + 2; g.beginPath(); g.moveTo(px, py); g.lineTo(nx, ny); g.stroke();
      px = nx; py = ny;
    }
  }
}));
