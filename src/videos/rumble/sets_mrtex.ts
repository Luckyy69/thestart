// OWNER: agent a (sets). "Muscle Rumble" painted canvas textures for THE MUSCLE HALL, THE HUM LAB, THE EAR CANAL and THE STAGE.
// Calm at phone size (soft mottles, no moire), NO words anywhere (posters are pictures only), ink #241726.
import { ctex } from "../bridge/paint";
import { noise, star } from "./sets_kit";

const TAU = Math.PI * 2;
const INK = "#241726";
type G = CanvasRenderingContext2D;
/** soft radial blot, wrapped (seamless tiles) */
const wb = (g: G, x: number, y: number, s: number, rgb: string, a: number, W: number, H: number) => {
  for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) {
    const cx = x + ox, cy = y + oy;
    if (cx + s < 0 || cx - s > W || cy + s < 0 || cy - s > H) continue;
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, s); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(cx - s, cy - s, 2 * s, 2 * s);
  }
};
const blots = (g: G, W: number, H: number, r: () => number, n: number, rgb: string[], a0: number, a1: number, s0: number, s1: number) => {
  for (let i = 0; i < n; i++) wb(g, r() * W, r() * H, s0 + (s1 - s0) * r(), rgb[Math.floor(r() * rgb.length) % rgb.length], a0 + (a1 - a0) * r(), W, H);
};

// ============================================================ THE MUSCLE HALL
/** the SHEATH wall / vault (1 tile = 2 m): warm rose with soft long fibre striations along u (= along the hall) + pearly sheen blots */
export const sheathTex = () => ctex("mrSheath", 1024, 512, (g, r) => {
  g.fillStyle = "#f2a0a6"; g.fillRect(0, 0, 1024, 512);
  blots(g, 1024, 512, r, 26, ["255,214,214", "214,112,130"], 0.12, 0.26, 70, 180);
  for (let k = 0; k < 70; k++) {
    const y = r() * 512, a = 0.05 + 0.08 * r(), lt = r() < 0.5;
    g.strokeStyle = lt ? `rgba(255,236,232,${a})` : `rgba(190,80,100,${a})`; g.lineWidth = 3 + 7 * r();
    g.beginPath(); for (let x = -10; x <= 1034; x += 32) { const yy = y + 5 * Math.sin((x / 1024) * TAU * 2 + k); if (x < 0) g.moveTo(x, yy); else g.lineTo(x, yy); } g.stroke();
  }
  blots(g, 1024, 512, r, 14, ["255,246,250"], 0.1, 0.2, 30, 70);
  noise(g, 0, 0, 1024, 512, r, 2400, 0.03);
});
/** the FIBRE-MAT FLOOR (1 tile = 1.2 m): a soft rose-tan woven mat, long gentle grain along v (= along the hall), very low contrast */
export const fibreFloorTex = () => ctex("mrFibreFloor", 512, 512, (g, r) => {
  g.fillStyle = "#d89a86"; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 24, ["240,184,160", "184,110,104"], 0.1, 0.2, 50, 130);
  for (let k = 0; k < 90; k++) {
    const x = r() * 512, a = 0.04 + 0.06 * r();
    g.strokeStyle = r() < 0.5 ? `rgba(255,226,206,${a})` : `rgba(150,80,80,${a})`; g.lineWidth = 2 + 5 * r();
    g.beginPath(); for (let y = -10; y <= 522; y += 32) { const xx = x + 4 * Math.sin((y / 512) * TAU + k); if (y < 0) g.moveTo(xx, y); else g.lineTo(xx, y); } g.stroke();
  }
  noise(g, 0, 0, 512, 512, r, 1600, 0.03);
});
/** a glowing SKIN WINDOW membrane (uv 0..1, round): the low sun shining through skin: hot cream core (the sun) low-left, warm orange ->
 *  rose rim, soft round skin cells */
export const skinWinTex = (v: number) => ctex("mrSkinWin" + v, 256, 256, (g, r) => {
  const cx = 110 + v * 9, cy = 150 - v * 6;
  const gr = g.createRadialGradient(cx, cy, 0, 128, 128, 150);
  gr.addColorStop(0, "#fffbe6"); gr.addColorStop(0.2, "#ffe6a8"); gr.addColorStop(0.5, "#ffb070"); gr.addColorStop(0.82, "#f47a70"); gr.addColorStop(1, "#d8566a");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) {
    const x = r() * 256, y = r() * 256, s = 12 + r() * 16;
    g.strokeStyle = "rgba(220,110,90,0.16)"; g.lineWidth = 2.5; g.beginPath(); g.ellipse(x, y, s, s * 0.85, r() * 3, 0, TAU); g.stroke();
  }
  const sg = g.createRadialGradient(cx, cy, 0, cx, cy, 40); sg.addColorStop(0, "rgba(255,255,248,1)"); sg.addColorStop(0.55, "rgba(255,250,220,0.9)"); sg.addColorStop(1, "rgba(255,240,200,0)");
  g.fillStyle = sg; g.fillRect(0, 0, 256, 256);
});
/** THE TENDON WALL (far end, uv 0..1, 2048 x 680 = 10.4 x 3.4 m): silver-white braided cords converging down into a big round ivory BONE
 *  GATE (closed, bolted), soft warm light */
export const tendonTex = () => ctex("mrTendon", 2048, 680, (g, r) => {
  const H = 680, W = 2048, gx = 1024, gy = 430;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#f6d8d0"); bg.addColorStop(1, "#ecc8bc"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // the cords: braided bands fanning from the top edge into the gate
  for (let i = 0; i < 34; i++) {
    const x0 = (i + 0.5) * (W / 34), w = 40 + 10 * r(), x1 = gx + (x0 - gx) * 0.18;
    const col = i % 3 === 0 ? "#fffaf0" : i % 3 === 1 ? "#ece8f0" : "#f6efe4";
    g.fillStyle = col; g.strokeStyle = "rgba(36,23,38,0.55)"; g.lineWidth = 5;
    g.beginPath(); g.moveTo(x0 - w / 2, -4); g.quadraticCurveTo(x0 - w / 2, gy * 0.6, x1 - w * 0.25, gy); g.lineTo(x1 + w * 0.25, gy); g.quadraticCurveTo(x0 + w / 2, gy * 0.6, x0 + w / 2, -4); g.closePath(); g.fill(); g.stroke();
    // the braid: little chevrons down the cord
    g.strokeStyle = "rgba(170,160,190,0.45)"; g.lineWidth = 3;
    for (let k = 1; k < 12; k++) {
      const u = k / 12, yy = gy * u, xc = x0 + (x1 - x0) * u * u, ww = w * (1 - 0.75 * u * u) * 0.45;
      g.beginPath(); g.moveTo(xc - ww, yy - 8); g.lineTo(xc, yy); g.lineTo(xc + ww, yy - 8); g.stroke();
    }
  }
  // the floor fold (where the cords meet the floor)
  const fg = g.createLinearGradient(0, H - 120, 0, H); fg.addColorStop(0, "rgba(200,120,120,0)"); fg.addColorStop(1, "rgba(190,110,110,0.55)"); g.fillStyle = fg; g.fillRect(0, H - 120, W, 120);
  // THE BONE GATE: an ivory disc, a ring of bolts, a soft highlight
  const R = 210;
  g.fillStyle = "#f4ead6"; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(gx, gy, R, 0, TAU); g.fill(); g.stroke();
  const hg = g.createRadialGradient(gx - 70, gy - 80, 10, gx, gy, R); hg.addColorStop(0, "rgba(255,255,250,0.85)"); hg.addColorStop(1, "rgba(220,196,170,0.5)");
  g.fillStyle = hg; g.beginPath(); g.arc(gx, gy, R - 6, 0, TAU); g.fill();
  g.lineWidth = 6; g.beginPath(); g.arc(gx, gy, R - 44, 0, TAU); g.stroke();
  for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU; g.fillStyle = "#d8c4a4"; g.beginPath(); g.arc(gx + Math.cos(a) * (R - 22), gy + Math.sin(a) * (R - 22), 9, 0, TAU); g.fill(); g.lineWidth = 3; g.stroke(); }
  // a big cartoon knot in the middle
  g.fillStyle = "#e8dcc4"; g.lineWidth = 6; g.beginPath(); g.ellipse(gx, gy, 62, 48, 0, 0, TAU); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(gx - 40, gy - 10); g.quadraticCurveTo(gx, gy + 30, gx + 40, gy - 10); g.stroke();
  noise(g, 0, 0, W, H, r, 3000, 0.025);
});
/** the FAR TEAMS (instanced silhouettes beyond k >= 4): a little bean worker seen from the front, orange coveralls, yellow hard hat, both
 *  hands forward on the rope (uv 0..1, 128 x 192; the soles at v = 0.02, the rope grip at v ~0.5) */
export const farWorkerTex = () => ctex("mrFarWorker", 128, 192, (g) => {
  g.clearRect(0, 0, 128, 192);
  g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 6;
  // legs + boots
  g.fillStyle = "#e86a3a"; for (const s of [-1, 1]) { g.beginPath(); g.roundRect(64 + s * 14 - 9, 132, 18, 46, 6); g.fill(); g.stroke(); }
  g.fillStyle = "#4a3a3a"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(64 + s * 15, 182, 14, 7, 0, 0, TAU); g.fill(); g.stroke(); }
  // the body: an orange coverall bean
  g.fillStyle = "#ff8a5a"; g.beginPath(); g.ellipse(64, 112, 34, 38, 0, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#e86a3a"; g.beginPath(); g.roundRect(50, 98, 28, 22, 5); g.fill(); g.lineWidth = 4; g.stroke();
  // the head (skin) + hard hat
  g.lineWidth = 6; g.fillStyle = "#ffcfa6"; g.beginPath(); g.arc(64, 60, 27, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(55, 62, 3.5, 0, TAU); g.arc(73, 62, 3.5, 0, TAU); g.fill();
  g.lineWidth = 3.5; g.beginPath(); g.arc(64, 70, 7, 0.2, Math.PI - 0.2); g.stroke();
  g.lineWidth = 6; g.fillStyle = "#ffd23a"; g.beginPath(); g.moveTo(34, 52); g.quadraticCurveTo(36, 22, 64, 22); g.quadraticCurveTo(92, 22, 94, 52); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.roundRect(28, 48, 72, 9, 4); g.fill(); g.stroke();
  // arms forward to the rope (both hands meet at the centre, v ~0.5)
  g.fillStyle = "#ff8a5a"; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(64 + s * 30, 94); g.quadraticCurveTo(64 + s * 30, 112, 64 + s * 10, 100); g.lineTo(64 + s * 6, 92); g.quadraticCurveTo(64 + s * 22, 86, 64 + s * 30, 94); g.fill(); g.stroke(); }
  g.fillStyle = "#ffcfa6"; g.beginPath(); g.arc(64, 96, 9, 0, TAU); g.fill(); g.stroke();
});

// ============================================================ THE HUM LAB
/** the view through the lab window (uv 0..1): a low warm sun over soft lilac hills, a gold-to-blue sky */
export const labViewTex = () => ctex("mrLabView", 512, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, "#6a86d8"); gr.addColorStop(0.42, "#f4a8a0"); gr.addColorStop(0.66, "#ffcc80"); gr.addColorStop(0.8, "#ffe0a0"); gr.addColorStop(1, "#ffd090");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  const sx = 300, sy = 330;
  const sg = g.createRadialGradient(sx, sy, 0, sx, sy, 200); sg.addColorStop(0, "rgba(255,250,224,1)"); sg.addColorStop(0.2, "rgba(255,236,180,0.85)"); sg.addColorStop(1, "rgba(255,210,150,0)");
  g.fillStyle = sg; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(sx, sy, 38, 0, TAU); g.fill();
  // soft clouds
  g.fillStyle = "rgba(255,236,226,0.8)"; for (const [x, y, s] of [[110, 150, 1], [400, 110, 0.8], [230, 210, 0.6]]) { g.beginPath(); g.ellipse(x, y, 70 * s, 18 * s, 0, 0, TAU); g.ellipse(x - 30 * s, y - 10 * s, 34 * s, 20 * s, 0, 0, TAU); g.ellipse(x + 26 * s, y - 12 * s, 40 * s, 22 * s, 0, 0, TAU); g.fill(); }
  // two hill rows
  g.fillStyle = "#c88aa8"; g.beginPath(); g.moveTo(0, 512); g.lineTo(0, 370); g.quadraticCurveTo(120, 330, 250, 380); g.quadraticCurveTo(380, 420, 512, 360); g.lineTo(512, 512); g.fill();
  g.fillStyle = "#8a6aa0"; g.beginPath(); g.moveTo(0, 512); g.lineTo(0, 430); g.quadraticCurveTo(150, 400, 290, 440); g.quadraticCurveTo(420, 470, 512, 430); g.lineTo(512, 512); g.fill();
});
/** a wordless science POSTER (uv 0..1, 384 x 512): 0 = sine waves (big slow / small fast), 1 = a cartoon ear, 2 = a tuning fork with rings */
export const posterTex = (kind: 0 | 1 | 2) => ctex("mrPoster" + kind, 384, 512, (g, r) => {
  const bgs = ["#fff4dc", "#e8f4ec", "#f4ecf8"];
  g.fillStyle = bgs[kind]; g.fillRect(0, 0, 384, 512);
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 374, 502);
  g.lineWidth = 3; g.strokeRect(22, 22, 340, 468);
  g.lineCap = "round"; g.lineJoin = "round";
  if (kind === 0) {
    const wave = (y: number, amp: number, n: number, col: string) => { g.strokeStyle = col; g.lineWidth = 9; g.beginPath(); for (let x = 50; x <= 334; x += 3) { const yy = y + amp * Math.sin(((x - 50) / 284) * TAU * n); if (x === 50) g.moveTo(x, yy); else g.lineTo(x, yy); } g.stroke(); };
    wave(140, 50, 1.5, "#3a8ad8"); wave(290, 30, 5, "#e8505a"); wave(420, 16, 12, "#ff7a2a");
    g.fillStyle = INK; for (const y of [140, 290, 420]) { g.beginPath(); g.arc(40, y, 7, 0, TAU); g.fill(); }
  } else if (kind === 1) {
    g.fillStyle = "#ffcfa6"; g.strokeStyle = INK; g.lineWidth = 9;
    g.beginPath(); g.moveTo(230, 120); g.bezierCurveTo(330, 90, 340, 260, 260, 300); g.bezierCurveTo(230, 320, 250, 380, 200, 400); g.bezierCurveTo(150, 420, 130, 360, 160, 340); g.bezierCurveTo(120, 280, 120, 140, 230, 120); g.closePath(); g.fill(); g.stroke();
    g.lineWidth = 7; g.beginPath(); g.moveTo(240, 170); g.bezierCurveTo(290, 170, 290, 240, 245, 255); g.bezierCurveTo(215, 265, 220, 300, 200, 310); g.stroke();
    g.strokeStyle = "#3a8ad8"; g.lineWidth = 6; for (let i = 1; i <= 3; i++) { g.beginPath(); g.arc(110, 250, 22 * i, -0.9, 0.9); g.stroke(); }
  } else {
    g.strokeStyle = INK; g.fillStyle = "#c8ccd8"; g.lineWidth = 8;
    g.beginPath(); g.moveTo(150, 90); g.lineTo(150, 300); g.quadraticCurveTo(150, 350, 192, 350); g.quadraticCurveTo(234, 350, 234, 300); g.lineTo(234, 90); g.lineTo(212, 90); g.lineTo(212, 300); g.quadraticCurveTo(212, 326, 192, 326); g.quadraticCurveTo(172, 326, 172, 300); g.lineTo(172, 90); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.roundRect(182, 348, 20, 90, 6); g.fill(); g.stroke();
    g.strokeStyle = "#ff7a2a"; g.lineWidth = 6; for (let i = 1; i <= 3; i++) for (const s of [-1, 1]) { g.beginPath(); g.arc(192, 160, 50 + 26 * i, s > 0 ? -0.5 : Math.PI - 0.5, s > 0 ? 0.5 : Math.PI + 0.5); g.stroke(); }
  }
  noise(g, 0, 0, 384, 512, r, 900, 0.03);
});
/** a little wordless DIAL face for the old radio / the wall gauge (uv 0..1) */
export const dialTex = () => ctex("mrDial", 256, 128, (g) => {
  g.fillStyle = "#fff2c8"; g.fillRect(0, 0, 256, 128);
  g.strokeStyle = INK; g.lineWidth = 3;
  for (let i = 0; i <= 24; i++) { const x = 16 + i * 9.3; g.beginPath(); g.moveTo(x, 70); g.lineTo(x, i % 4 ? 84 : 96); g.stroke(); }
  g.strokeStyle = "#e0303a"; g.lineWidth = 4; g.beginPath(); g.moveTo(150, 40); g.lineTo(150, 112); g.stroke();
  const gr = g.createRadialGradient(128, 64, 10, 128, 64, 150); gr.addColorStop(0, "rgba(255,220,140,0)"); gr.addColorStop(1, "rgba(200,140,60,0.35)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
});
/** the speaker cloth of the old radio / amp grille (1 tile = 0.3 m) */
export const grilleTex = (key: string, base: string, line: string) => ctex("mrGrille" + key, 128, 128, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = line; g.lineWidth = 2;
  for (let i = -128; i < 256; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke(); g.beginPath(); g.moveTo(i + 128, 0); g.lineTo(i, 128); g.stroke(); }
});

// ============================================================ THE EAR CANAL
/** the warm FLESH cut face (1 tile = 1 m): soft rose mottles + little round cells, low contrast */
export const fleshTex = (key: string, base: string, lt: string, dk: string) => ctex("mrFlesh" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  blots(g, 512, 512, r, 30, [lt, dk], 0.14, 0.28, 50, 130);
  for (let i = 0; i < 70; i++) { const x = r() * 512, y = r() * 512, s = 8 + 16 * r(); g.strokeStyle = `rgba(${dk},0.08)`; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, s, s * (0.7 + 0.3 * r()), r() * 3, 0, TAU); g.stroke(); }
  blots(g, 512, 512, r, 30, [lt], 0.16, 0.3, 6, 16);
  noise(g, 0, 0, 512, 512, r, 1500, 0.03);
});
/** the canal's glossy inner wall (u around 0..1, v along in metres; 1 tile = 0.5 m along): soft fold bands across the tunnel */
export const canalWallTex = () => ctex("mrCanalWall", 256, 256, (g, r) => {
  g.fillStyle = "#f08a90"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) {
    const y = i * 64, gr = g.createLinearGradient(0, y, 0, y + 64);
    gr.addColorStop(0, "rgba(190,70,90,0.35)"); gr.addColorStop(0.35, "rgba(255,180,180,0.25)"); gr.addColorStop(0.6, "rgba(255,210,206,0.18)"); gr.addColorStop(1, "rgba(190,70,90,0.35)");
    g.fillStyle = gr; g.fillRect(0, y, 256, 64);
  }
  blots(g, 256, 256, r, 18, ["255,206,206", "200,90,110"], 0.1, 0.2, 20, 50);
});
/** OUTSIDE the ear (uv 0..1): a warm evening sky, the low SUN glowing (the visible source), soft clouds */
export const earSkyTex = () => ctex("mrEarSky", 512, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, "#f8a890"); gr.addColorStop(0.5, "#ffc888"); gr.addColorStop(1, "#ffe2a8");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  const sx = 330, sy = 300, sg = g.createRadialGradient(sx, sy, 0, sx, sy, 260);
  sg.addColorStop(0, "rgba(255,252,232,1)"); sg.addColorStop(0.18, "rgba(255,240,190,0.95)"); sg.addColorStop(0.5, "rgba(255,210,140,0.45)"); sg.addColorStop(1, "rgba(255,190,130,0)");
  g.fillStyle = sg; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#fffdf0"; g.beginPath(); g.arc(sx, sy, 46, 0, TAU); g.fill();
  g.fillStyle = "rgba(255,226,214,0.75)"; for (const [x, y, s] of [[110, 130, 1], [420, 90, 0.7]]) { g.beginPath(); g.ellipse(x, y, 80 * s, 20 * s, 0, 0, TAU); g.ellipse(x - 34 * s, y - 12 * s, 38 * s, 22 * s, 0, 0, TAU); g.ellipse(x + 30 * s, y - 14 * s, 44 * s, 24 * s, 0, 0, TAU); g.fill(); }
});

// ============================================================ THE STAGE
/** the calm NIGHT BACKDROP (uv 0..1, 2048 x 1024 = 9.2 x 4.6 m): deep night blue, a soft moon, painted stars, rolling painted hills */
export const nightDropTex = () => ctex("mrNightDrop", 2048, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#141a48"); gr.addColorStop(0.6, "#28306e"); gr.addColorStop(1, "#3a3a80");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 26; i++) { const x = r() * 2048, y = r() * 640, s = 4 + r() * 7; g.fillStyle = `rgba(255,244,210,${0.35 + 0.3 * r()})`; star(g, x, y, s * 1.6, s * 0.6, 5, r()); g.fill(); }
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,250,230,${0.2 + 0.3 * r()})`; g.beginPath(); g.arc(r() * 2048, r() * 700, 1.5 + 2 * r(), 0, TAU); g.fill(); }
  const mx = 1560, my = 230, mg = g.createRadialGradient(mx, my, 40, mx, my, 220); mg.addColorStop(0, "rgba(255,240,200,0.5)"); mg.addColorStop(1, "rgba(255,240,200,0)");
  g.fillStyle = mg; g.fillRect(mx - 230, my - 230, 460, 460);
  g.fillStyle = "#fff0c8"; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(mx, my, 92, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#e8d6a8"; for (const [dx, dy, s] of [[-30, -20, 18], [26, 24, 13], [18, -40, 9]]) { g.beginPath(); g.arc(mx + dx, my + dy, s, 0, TAU); g.fill(); }
  g.fillStyle = "#1e2858"; g.beginPath(); g.moveTo(0, 1024); g.lineTo(0, 800); g.quadraticCurveTo(420, 690, 900, 820); g.quadraticCurveTo(1400, 940, 2048, 760); g.lineTo(2048, 1024); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#151c44"; g.beginPath(); g.moveTo(0, 1024); g.lineTo(0, 900); g.quadraticCurveTo(600, 840, 1100, 930); g.quadraticCurveTo(1600, 1010, 2048, 900); g.lineTo(2048, 1024); g.fill();
});
/** the ROCK BACKDROP (shot 6, uv 0..1, 2048 x 1024): a hot magenta-to-violet blaze with big painted LIGHTNING BOLTS + starbursts */
export const rockDropTex = () => ctex("mrRockDrop", 2048, 1024, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#2a0c4a"); gr.addColorStop(0.55, "#6a1a8a"); gr.addColorStop(1, "#c82a9a");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  const rays = g.createRadialGradient(1024, 560, 40, 1024, 560, 900); rays.addColorStop(0, "rgba(255,170,240,0.55)"); rays.addColorStop(1, "rgba(255,120,220,0)");
  g.fillStyle = rays; g.fillRect(0, 0, 2048, 1024);
  g.save(); g.translate(1024, 560);
  for (let i = 0; i < 18; i++) { g.rotate(TAU / 18); g.fillStyle = i % 2 ? "rgba(255,90,200,0.22)" : "rgba(90,220,255,0.16)"; g.beginPath(); g.moveTo(0, 0); g.lineTo(-90, -1100); g.lineTo(90, -1100); g.closePath(); g.fill(); }
  g.restore();
  const bolt = (x: number, y: number, s: number, flip: number, col: string) => {
    g.save(); g.translate(x, y); g.scale(s * flip, s);
    g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 10 / s; g.lineJoin = "miter";
    g.beginPath(); g.moveTo(10, -150); g.lineTo(70, -150); g.lineTo(30, -40); g.lineTo(80, -40); g.lineTo(-30, 150); g.lineTo(5, 10); g.lineTo(-40, 10); g.closePath(); g.fill(); g.stroke();
    g.restore();
  };
  bolt(330, 420, 2.0, 1, "#ffe23a"); bolt(1720, 420, 2.0, -1, "#3ae0ff"); bolt(700, 300, 1.1, -1, "#ff7a2a"); bolt(1360, 300, 1.1, 1, "#ff7a2a");
  for (let i = 0; i < 40; i++) { const x = r() * 2048, y = r() * 700, s = 6 + r() * 12; g.fillStyle = `rgba(255,250,230,${0.5 + 0.4 * r()})`; star(g, x, y, s * 1.7, s * 0.5, 4, 0); g.fill(); }
  g.fillStyle = "#1a0830"; g.beginPath(); g.moveTo(0, 1024); g.lineTo(0, 930); for (let x = 0; x <= 2048; x += 128) g.lineTo(x, 930 - 30 * Math.abs(Math.sin(x * 0.01))); g.lineTo(2048, 1024); g.fill();
});
/** stage BOARDS running across x (1 tile = 1.4 m): dark honey boards, spike tape marks, worn centre */
export const stageBoardsTex = () => ctex("mrStageBoards", 1024, 1024, (g, r) => {
  const n = 10, h = 1024 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#9a6a40", "#8a5c36", "#a8744a", "#93633c", "#a06e44"][i % 5]; g.fillRect(0, i * h, 1024, h);
    for (let k = 0; k < 6; k++) { g.strokeStyle = "rgba(60,30,12,0.18)"; g.lineWidth = 2; g.beginPath(); const y = i * h + 6 + r() * (h - 12); g.moveTo(0, y); g.bezierCurveTo(340, y + 5, 680, y - 5, 1024, y + 2); g.stroke(); }
    g.fillStyle = "rgba(36,18,10,0.8)"; g.fillRect(0, i * h, 1024, 3);
    const xj = r() * 1024; g.fillRect(xj, i * h, 3, h);
  }
  const wg = g.createRadialGradient(512, 512, 40, 512, 512, 520); wg.addColorStop(0, "rgba(255,230,190,0.12)"); wg.addColorStop(1, "rgba(255,230,190,0)"); g.fillStyle = wg; g.fillRect(0, 0, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 3000, 0.04);
});
/** red VELVET (1 tile = 0.5 m across): deep folds in the texture too (soft vertical bands), a fine pile grain */
export const velvetTex = (key: string, base: string, dk: string, lt: string) => ctex("mrVelvet" + key, 256, 256, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  const gr = g.createLinearGradient(0, 0, 256, 0);
  gr.addColorStop(0, dk); gr.addColorStop(0.3, base); gr.addColorStop(0.5, lt); gr.addColorStop(0.7, base); gr.addColorStop(1, dk);
  g.globalAlpha = 0.45; g.fillStyle = gr; g.fillRect(0, 0, 256, 256); g.globalAlpha = 1;
  noise(g, 0, 0, 256, 256, r, 2000, 0.05);
});
/** the gilded PROSCENIUM moulding (1 tile = 0.5 m): gold with a carved bead + leaf band */
export const giltTex = () => ctex("mrGilt", 256, 256, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#f8d870"); gr.addColorStop(0.5, "#d8a03a"); gr.addColorStop(1, "#f0c860");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(120,70,20,0.6)"; g.lineWidth = 4;
  for (let x = 0; x <= 256; x += 32) { g.beginPath(); g.ellipse(x + 16, 128, 12, 40, 0, 0, TAU); g.stroke(); }
  g.fillStyle = "rgba(255,248,210,0.5)"; for (let x = 0; x <= 256; x += 32) { g.beginPath(); g.arc(x, 36, 7, 0, TAU); g.arc(x + 16, 220, 7, 0, TAU); g.fill(); }
  noise(g, 0, 0, 256, 256, r, 600, 0.05);
});
