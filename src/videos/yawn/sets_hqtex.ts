// OWNER: agent a (sets). Canvas textures for BRAIN HQ (asleep's switchboard room, re-used as the tower's top floor):
// asleep's sage neuron-sprig wallpaper + honey wainscot + dusty floorboards + clock + EMPLOYEE OF THE MONTH (copied from
// asleep/line_tex.ts under new keys), the JACK PANEL (labelled sockets), the BATTERY housing, and the dynamic EYES SCREEN
// ("what BEAN sees": the golden living room + his sandwich -> GREY + SPARKLY -> snow -> back on -> the SKY with a jet HUD).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { G, rrect, noise, star } from "./sets_kit";
import { txt, SANS } from "./sets_btex";

const TAU = Math.PI * 2;
const INK = "#1c1420", SERIF = "'DejaVu Serif', 'Liberation Serif', serif", HAND = "'Comic Neue', 'Comic Sans MS', 'DejaVu Sans', sans-serif";
const rr = rrect;

/** back + side walls (tile 1 m wide x 3 m tall): honey wainscot to 0.85 m, sage neuron-sprig wallpaper above, a picture rail */
export const hqWallTex = () => ctex("hrHqWall", 512, 1536, (g, r) => {
  const H = 1536, py = H / 3;
  g.fillStyle = "#b9c9a4"; g.fillRect(0, 0, 512, H);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(160,180,140,0.45)"; g.fillRect(x, 0, 30, H); }
  for (let j = 0; j < 14; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + (j % 2 ? 64 : 0) + 32, y = j * 100 + 40;
    g.strokeStyle = "rgba(120,90,110,0.55)"; g.lineWidth = 3; g.fillStyle = "rgba(200,120,150,0.6)";
    g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill();
    for (let k = 0; k < 4; k++) { const a = k * 1.6 + j; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14 * Math.cos(a + 0.4), y + 14 * Math.sin(a + 0.4), x + 22 * Math.cos(a), y + 22 * Math.sin(a)); g.stroke(); }
  }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(90,100,70,${r() * 0.08})`; g.fillRect(r() * 512, r() * H, 6, 6); }
  const st = g.createRadialGradient(360, 300, 4, 360, 300, 90); st.addColorStop(0, "rgba(150,130,70,0.25)"); st.addColorStop(1, "rgba(150,130,70,0)"); g.fillStyle = st; g.fillRect(250, 200, 220, 220);
  const d0 = H - 0.85 * py;
  g.fillStyle = "#b07440"; g.fillRect(0, d0, 512, H - d0);
  for (let x = 0; x < 512; x += 128) {
    g.fillStyle = "#9a6232"; rr(g, x + 16, d0 + 30, 96, H - d0 - 60, 8); g.fill();
    g.strokeStyle = "rgba(60,30,10,0.7)"; g.lineWidth = 4; rr(g, x + 16, d0 + 30, 96, H - d0 - 60, 8); g.stroke();
    g.fillStyle = "rgba(255,220,160,0.25)"; g.fillRect(x + 20, d0 + 34, 88, 6);
  }
  g.fillStyle = "#7a4a22"; g.fillRect(0, d0 - 16, 512, 18); g.fillStyle = INK; g.fillRect(0, d0 - 18, 512, 4);
  g.fillStyle = "#6a3c1a"; g.fillRect(0, H - 26, 512, 26);
  g.fillStyle = "#7a4a22"; g.fillRect(0, 0.2 * py, 512, 10);
});
export const hqFloorTex = () => ctex("hrHqFloor", 512, 512, (g, r) => {
  const n = 6, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#c08a54", "#b47e4a", "#c99460", "#ad7644"][i % 4]; g.fillRect(i * w, 0, w, 512);
    for (let k = 0; k < 10; k++) { g.strokeStyle = "rgba(90,50,20,0.18)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); g.stroke(); }
    g.fillStyle = "rgba(40,20,10,0.75)"; g.fillRect(i * w, 0, 3, 512);
    const yj = r() * 512; g.fillRect(i * w, yj, w, 3);
  }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(230,220,200,${0.05 + r() * 0.12})`; g.beginPath(); g.arc(r() * 512, r() * 512, 1 + r() * 3, 0, TAU); g.fill(); }
});
export const cabTex = (i: number) => ctex("hrHqCab" + i, 256, 512, (g) => {
  const sets = [["MEMORIES", "(MISC.)", "SONG LYRICS", "(WRONG)", "EMBARRASSING", "MOMENTS", "WHERE I PUT", "MY KEYS"], ["FACES", "(NO NAMES)", "SMELLS", "1998-NOW", "DREAMS", "(WEIRD)", "WHY I STOOD", "UP (LOST)"]];
  const L = sets[i % 2];
  g.fillStyle = "#7d8c86"; g.fillRect(0, 0, 256, 512);
  for (let k = 0; k < 4; k++) {
    const y = k * 128;
    g.fillStyle = "#8e9e98"; rr(g, 10, y + 8, 236, 112, 10); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; rr(g, 10, y + 8, 236, 112, 10); g.stroke();
    g.fillStyle = "#c8c2a8"; g.fillRect(60, y + 22, 136, 50); g.strokeStyle = "#3a3a3a"; g.lineWidth = 3; g.strokeRect(60, y + 22, 136, 50);
    txt(g, L[k * 2], 128, y + 38, 19, INK, { maxW: 128 }); txt(g, L[k * 2 + 1], 128, y + 60, 16, "#5a2a2a", { weight: 700, maxW: 128 });
    g.fillStyle = "#d8d0b8"; rr(g, 88, y + 84, 80, 18, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; rr(g, 88, y + 84, 80, 18, 8); g.stroke();
  }
});
export const clockTex = () => ctex("hrHqClock", 256, 256, (g) => {
  g.fillStyle = "#fbf6e8"; g.beginPath(); g.arc(128, 128, 124, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.lineWidth = i % 3 ? 4 : 9; g.beginPath(); g.moveTo(128 + 96 * Math.sin(a), 128 - 96 * Math.cos(a)); g.lineTo(128 + 110 * Math.sin(a), 128 - 110 * Math.cos(a)); g.stroke(); }
  g.lineCap = "round"; g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 52 * Math.sin(1.57), 128 - 52 * Math.cos(1.57)); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 128 - 84); g.stroke();
  txt(g, "BRAIN TIME", 128, 178, 18, "#a03030", { weight: 800 });
});
export const eomTex = () => ctex("hrHqEom", 384, 512, (g) => {
  g.fillStyle = "#c8962a"; g.fillRect(0, 0, 384, 512); g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 374, 502);
  g.strokeStyle = "#f0d070"; g.lineWidth = 8; g.strokeRect(22, 22, 340, 468);
  g.fillStyle = "#f4ead2"; g.fillRect(34, 34, 316, 444);
  txt(g, "EMPLOYEE", 192, 70, 40, "#8a1c1c", { font: SERIF }); txt(g, "OF THE MONTH", 192, 110, 32, "#8a1c1c", { font: SERIF });
  g.fillStyle = "#bfe0f0"; g.fillRect(70, 140, 244, 240); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(70, 140, 244, 240);
  g.lineWidth = 7; g.strokeStyle = INK; g.fillStyle = "#f3b48e";
  g.beginPath(); g.moveTo(170, 175); g.bezierCurveTo(150, 250, 120, 300, 140, 325); g.bezierCurveTo(160, 345, 230, 345, 250, 322); g.bezierCurveTo(265, 300, 230, 250, 215, 175); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(170, 322, 11, 7, 0.3, 0, TAU); g.ellipse(222, 322, 11, 7, -0.3, 0, TAU); g.fill();
  g.beginPath(); g.arc(165, 200, 9, 0, TAU); g.arc(222, 200, 9, 0, TAU); g.fill();
  txt(g, "THE EYES", 192, 420, 46, INK, { font: SERIF });
  txt(g, "“Sees everything”", 192, 458, 22, "#5a4a3a", { font: SERIF, weight: 400 });
});
/** the "RECEIVING" doormat where the tube delivers the red-cell guys */
export const rxMatTex = () => ctex("hrHqRx", 512, 320, (g, r) => {
  g.fillStyle = "#3a6a8a"; rr(g, 0, 0, 512, 320, 30); g.fill();
  for (let i = 0; i < 2400; i++) { g.fillStyle = `rgba(${200 + r() * 55},${220 + r() * 35},255,0.12)`; g.fillRect(r() * 512, r() * 320, 2, 5); }
  g.strokeStyle = "#f6e8c8"; g.lineWidth = 12; rr(g, 16, 16, 480, 288, 22); g.stroke();
  txt(g, "RECEIVING", 256, 120, 84, "#fbf6e8", { maxW: 420, font: HAND });
  txt(g, "WIPE YOUR CELLS", 256, 214, 44, "#ffd23a", { maxW: 420, weight: 800 });
});

// ---------------------------------------------------------------- the JACK PANEL
export const JACK = { cx: -1.4, cy: 14.5, w: 1.9, h: 1.3, cols: [-2.0, -1.45, -0.9], rows: [14.78, 14.2], labels: [["TASTE", "SMELL", "BALANCE"], ["FUN FACTS", "SONG STUCK IN HEAD", "EYES"]] };
export const jackTex = () => ctex("hrHqJack", 1024, 700, (g, r) => {
  const W = 1024, H = 700;
  g.fillStyle = "#26262e"; rr(g, 0, 0, W, H, 34); g.fill();
  noise(g, 0, 0, W, H, r, 2600, 0.06);
  g.strokeStyle = "#b88a3a"; g.lineWidth = 16; rr(g, 12, 12, W - 24, H - 24, 30); g.stroke(); g.strokeStyle = INK; g.lineWidth = 6; rr(g, 4, 4, W - 8, H - 8, 34); g.stroke();
  const X = (x: number) => ((x - (JACK.cx - JACK.w / 2)) / JACK.w) * W, Y = (y: number) => ((JACK.cy + JACK.h / 2 - y) / JACK.h) * H;
  txt(g, "SENSES SWITCHBOARD", W / 2, 54, 54, "#e8c060", { maxW: 800, font: SERIF });
  JACK.rows.forEach((y, j) => JACK.cols.forEach((x, i) => {
    const px = X(x), py = Y(y);
    g.fillStyle = "#0c0c10"; g.beginPath(); g.arc(px, py, 46, 0, TAU); g.fill(); g.strokeStyle = "#b8b0a0"; g.lineWidth = 8; g.stroke();
    g.fillStyle = "#050507"; g.beginPath(); g.arc(px, py, 26, 0, TAU); g.fill();
    g.fillStyle = "#e8dcc0"; rr(g, px - 108, py + 62, 216, 52, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; rr(g, px - 108, py + 62, 216, 52, 8); g.stroke();
    const lab = JACK.labels[j][i];
    txt(g, lab, px, py + 89, 34, lab === "EYES" ? "#c02a2a" : INK, { maxW: 200, weight: 900 });
    g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.arc(px - 14, py - 14, 12, 0, TAU); g.fill();
  }));
  // sticky notes
  g.save(); g.translate(X(-2.2) + 36, Y(14.5) + 4); g.rotate(-0.08); g.fillStyle = "#fff6a0"; g.fillRect(-60, -56, 120, 112); txt(g, "FUN FACTS", 0, -30, 20, INK, { maxW: 110, font: HAND }); txt(g, "OUT OF", 0, -2, 22, "#c02a2a", { maxW: 110, font: HAND }); txt(g, "ORDER", 0, 24, 22, "#c02a2a", { maxW: 110, font: HAND }); g.restore();
});

/** the BATTERY housing front (a big retro cell gauge): a chunky label "BATTERY" + a bolt, segments are geometry */
export const battTex = () => ctex("hrHqBatt", 512, 800, (g) => {
  g.fillStyle = "#2a2a34"; rr(g, 0, 0, 512, 800, 50); g.fill(); g.strokeStyle = "#b88a3a"; g.lineWidth = 16; rr(g, 12, 12, 488, 776, 44); g.stroke(); g.strokeStyle = INK; g.lineWidth = 6; rr(g, 4, 4, 504, 792, 50); g.stroke();
  txt(g, "BATTERY", 256, 62, 70, "#f6e8c8", { maxW: 400 });
  g.fillStyle = "#08080c"; rr(g, 64, 116, 384, 620, 24); g.fill();
  g.save(); g.translate(256, 424); g.globalAlpha = 0.16; g.fillStyle = "#ffd23a"; g.beginPath(); g.moveTo(30, -130); g.lineTo(-70, 20); g.lineTo(-6, 20); g.lineTo(-30, 130); g.lineTo(74, -34); g.lineTo(8, -34); g.closePath(); g.fill(); g.restore();
});

// ---------------------------------------------------------------- the dynamic EYES SCREEN
export const EYES_PX: [number, number] = [1800, 1008];
const S0 = EYES_PX[1] / 504; // design units: 900 x 504

/** "what BEAN sees": the golden living room from his eyes: the sunlit blinds window (left), the TV playing his game (right),
 *  the lamp, and the SANDWICH on a plate in the foreground (the snack). */
const sceneRoom = (g: G, w: number, h: number) => {
  g.save(); g.scale(S0, S0);
  // back wall + floor
  g.fillStyle = "#c2cfa6"; g.fillRect(0, 0, 900, 504);
  for (let x = 0; x < 900; x += 42) { g.fillStyle = "rgba(150,170,120,0.35)"; g.fillRect(x, 0, 18, 360); }
  g.fillStyle = "#b8783a"; g.fillRect(0, 352, 900, 152);
  for (let x = 0; x < 900; x += 70) { g.fillStyle = "rgba(60,30,10,0.4)"; g.fillRect(x, 352, 3, 152); }
  g.fillStyle = "#6a3c1a"; g.fillRect(0, 340, 900, 14);
  // the rug
  g.fillStyle = "#2a5a7a"; g.beginPath(); g.moveTo(120, 504); g.lineTo(220, 380); g.lineTo(720, 380); g.lineTo(840, 504); g.fill();
  g.fillStyle = "#e8c070"; g.beginPath(); g.moveTo(170, 504); g.lineTo(246, 396); g.lineTo(694, 396); g.lineTo(790, 504); g.closePath(); g.lineWidth = 8; g.strokeStyle = "#e8c070"; g.stroke();
  // the window with golden blinds
  const wx = 40, wy = 54, ww = 250, wh = 232;
  const sky = g.createLinearGradient(0, wy, 0, wy + wh); sky.addColorStop(0, "#ffe2a0"); sky.addColorStop(1, "#ff9a5a"); g.fillStyle = sky; g.fillRect(wx, wy, ww, wh);
  for (let i = 0; i < 13; i++) { const y = wy + 6 + i * 17.5; g.fillStyle = "#fbf1dc"; g.fillRect(wx, y, ww, 9); g.fillStyle = "rgba(120,70,20,0.35)"; g.fillRect(wx, y + 9, ww, 3); }
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(wx, wy, ww, wh); g.fillStyle = "#fbf6ea"; g.fillRect(wx - 10, wy + wh, ww + 20, 12); g.strokeRect(wx - 10, wy + wh, ww + 20, 12);
  // sun beams on the floor
  for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(255,210,120,0.28)"; g.beginPath(); g.moveTo(100 + i * 36, 360); g.lineTo(150 + i * 36, 360); g.lineTo(250 + i * 56, 504); g.lineTo(180 + i * 56, 504); g.closePath(); g.fill(); }
  // the TV (right): a chunky retro set playing a platformer
  const tx = 560, ty = 100, tw = 290, th = 220;
  g.fillStyle = "#6a3a3a"; rr(g, tx, ty, tw, th, 22); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; rr(g, tx, ty, tw, th, 22); g.stroke();
  const gx = tx + 18, gy = ty + 18, gw = tw - 36, gh = th - 36;
  const gs = g.createLinearGradient(0, gy, 0, gy + gh); gs.addColorStop(0, "#5ac8ff"); gs.addColorStop(1, "#bff0ff"); g.fillStyle = gs; rr(g, gx, gy, gw, gh, 10); g.fill();
  g.fillStyle = "#3cae5a"; g.fillRect(gx, gy + gh - 40, gw, 40); g.fillStyle = "#8a5a2a"; g.fillRect(gx, gy + gh - 18, gw, 18);
  g.fillStyle = "#fff"; g.beginPath(); g.arc(gx + 60, gy + 36, 18, 0, TAU); g.arc(gx + 84, gy + 40, 24, 0, TAU); g.arc(gx + 112, gy + 36, 16, 0, TAU); g.fill();
  g.fillStyle = "#ffd23a"; g.fillRect(gx + 150, gy + 70, 34, 34); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(gx + 150, gy + 70, 34, 34); txt(g, "?", gx + 167, gy + 88, 26, INK);
  g.fillStyle = "#e8443a"; g.beginPath(); g.arc(gx + 70, gy + gh - 60, 20, 0, TAU); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(gx + 62, gy + gh - 64, 5, 0, TAU); g.fill();
  txt(g, "BRB: SNACK", gx + gw / 2, gy + 20, 26, "#fff", { stroke: INK, lw: 6, maxW: gw - 20 });
  g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.ellipse(gx + 60, gy + 30, 70, 20, -0.4, 0, TAU); g.fill();
  g.fillStyle = "#5a2e2e"; g.fillRect(tx + 40, ty + th, tw - 80, 24); g.fillStyle = "#3a2a24"; g.fillRect(tx - 10, ty + th + 24, tw + 20, 40);
  // the floor lamp (centre-left)
  g.strokeStyle = "#d8a840"; g.lineWidth = 7; g.beginPath(); g.moveTo(400, 350); g.lineTo(400, 150); g.stroke();
  g.fillStyle = "#e8b83a"; g.beginPath(); g.moveTo(372, 150); g.lineTo(428, 150); g.lineTo(442, 96); g.lineTo(358, 96); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  // THE SNACK: a sandwich on a plate, foreground centre (a little large: it is what he is thinking about)
  const px = 420, py = 440;
  g.fillStyle = "#fbf6ea"; g.beginPath(); g.ellipse(px, py + 24, 200, 46, 0, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  g.fillStyle = "rgba(0,0,0,0.12)"; g.beginPath(); g.ellipse(px, py + 30, 150, 28, 0, 0, TAU); g.fill();
  const layer = (y: number, hh: number, c: string, wx2 = 130) => { g.fillStyle = c; rr(g, px - wx2, y, wx2 * 2, hh, hh / 2.2); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); };
  layer(py - 16, 30, "#d9a05a"); layer(py - 40, 18, "#e8443a", 140); layer(py - 58, 16, "#6cc04a", 150); layer(py - 76, 16, "#ffd23a", 132); layer(py - 104, 34, "#e8b070");
  g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(px - 100, py - 98, 120, 8);
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(px - 30, py - 140); g.lineTo(px - 30, py - 104); g.stroke(); g.fillStyle = "#e8443a"; g.beginPath(); g.arc(px - 30, py - 146, 12, 0, TAU); g.fill(); g.stroke();
  txt(g, "yum", px + 150, py - 120, 34, "#a02a2a", { font: HAND, weight: 800 });
  g.restore();
};
/** the sky + the jet's HUD (the portal-2 landing's picture: horizon, cloud sea, the sun, green HUD) */
const sceneSky = (g: G) => {
  g.save(); g.scale(S0, S0);
  const sk = g.createLinearGradient(0, 0, 0, 340); sk.addColorStop(0, "#2a5ab8"); sk.addColorStop(0.5, "#5a94e0"); sk.addColorStop(0.85, "#a8c8f0"); sk.addColorStop(1, "#ffd6a0"); g.fillStyle = sk; g.fillRect(0, 0, 900, 340);
  const sun = g.createRadialGradient(250, 320, 4, 250, 320, 200); sun.addColorStop(0, "rgba(255,244,200,1)"); sun.addColorStop(0.15, "rgba(255,226,160,0.8)"); sun.addColorStop(1, "rgba(255,200,120,0)"); g.fillStyle = sun; g.fillRect(0, 120, 700, 240);
  const sea = g.createLinearGradient(0, 330, 0, 504); sea.addColorStop(0, "#ffe2b8"); sea.addColorStop(0.35, "#f6eef0"); sea.addColorStop(1, "#9ab4e0"); g.fillStyle = sea; g.fillRect(0, 330, 900, 174);
  const puff = (x: number, y: number, s: number, c: string) => { g.fillStyle = c; g.strokeStyle = "rgba(60,50,90,0.55)"; g.lineWidth = 4; g.beginPath(); g.arc(x, y, s, Math.PI, 0); g.arc(x + s * 1.1, y, s * 0.8, Math.PI, 0); g.arc(x - s * 1.1, y, s * 0.7, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); };
  for (let i = 0; i < 14; i++) puff((i * 83 + 40) % 900, 345 + ((i * 37) % 120), 16 + ((i * 29) % 36), i % 3 ? "#ffffff" : "#ffeacc");
  // HUD
  g.strokeStyle = "#7cff9a"; g.fillStyle = "#7cff9a"; g.lineWidth = 3;
  g.beginPath(); g.moveTo(250, 336); g.lineTo(420, 336); g.moveTo(480, 336); g.lineTo(650, 336); g.stroke();
  g.beginPath(); g.arc(450, 336, 8, 0, TAU); g.stroke();
  for (const dy of [-60, -30, 30, 60]) { g.beginPath(); g.moveTo(400, 336 + dy); g.lineTo(430, 336 + dy); g.moveTo(470, 336 + dy); g.lineTo(500, 336 + dy); g.stroke(); }
  g.strokeRect(120, 310, 100, 54); txt(g, "1.0 G", 170, 337, 30, "#7cff9a", { weight: 800 });
  txt(g, "SPD 0.8", 760, 300, 24, "#7cff9a", { weight: 700 }); txt(g, "ALT 9 km", 760, 340, 24, "#7cff9a", { weight: 700 });
  g.restore();
};

export class EyesScreen {
  cv = document.createElement("canvas"); tex: THREE.CanvasTexture;
  private base = document.createElement("canvas"); private sky = document.createElement("canvas"); private last = "";
  constructor() {
    const [w, h] = EYES_PX;
    this.cv.width = this.base.width = this.sky.width = w; this.cv.height = this.base.height = this.sky.height = h;
    sceneRoom(this.base.getContext("2d")!, w, h); sceneSky(this.sky.getContext("2d")!);
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.draw(0, 0, 0);
  }
  /** grey 0..1 (-> 10 states), skyK 0..1 (-> 8 states), live badge blink phase 0/1 */
  update(grey: number, skyK: number, blink: number) {
    const gq = Math.round(grey * 10), sq = Math.round(skyK * 8);
    const key = `${gq}|${sq}|${blink}`;
    if (key === this.last) return;
    this.last = key; this.draw(gq / 10, sq / 8, blink);
  }
  private draw(grey: number, skyK: number, blink: number) {
    const g = this.cv.getContext("2d")!, [W2, H2] = EYES_PX;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
    g.drawImage(this.base, 0, 0);
    if (skyK > 0.001) { g.globalAlpha = skyK; g.drawImage(this.sky, 0, 0); g.globalAlpha = 1; }
    // the BEAN-CAM badge row (fades with the sky)
    if (skyK < 0.9) {
      g.save(); g.scale(S0, S0); g.globalAlpha = 1 - skyK;
      g.fillStyle = "rgba(20,10,30,0.75)"; rr(g, 18, 14, 150, 46, 10); g.fill();
      g.fillStyle = blink ? "#ff3a3a" : "#7a1a1a"; g.beginPath(); g.arc(44, 37, 11, 0, TAU); g.fill();
      txt(g, "LIVE", 98, 38, 28, "#fff", { weight: 900 });
      g.fillStyle = "rgba(20,10,30,0.75)"; rr(g, 690, 14, 192, 46, 10); g.fill(); txt(g, "BEAN-CAM 1", 786, 38, 24, "#ffd23a", { weight: 900, maxW: 176 });
      g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = 5; for (const [x, y, sx, sy] of [[24, 70, 1, 1], [876, 70, -1, 1], [24, 486, 1, -1], [876, 486, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * 34); g.lineTo(x, y); g.lineTo(x + sx * 34, y); g.stroke(); }
      g.restore();
    }
    if (grey > 0.001) {
      // desaturate (the "saturation" blend of a mid grey), darken, vignette to a tunnel, sparkle
      g.globalCompositeOperation = "saturation"; g.globalAlpha = Math.min(1, grey * 1.05); g.fillStyle = "#808080"; g.fillRect(0, 0, W2, H2);
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      g.fillStyle = `rgba(14,20,40,${0.5 * grey})`; g.fillRect(0, 0, W2, H2);
      const vg = g.createRadialGradient(W2 / 2, H2 / 2, H2 * 0.25, W2 / 2, H2 / 2, W2 * 0.62); vg.addColorStop(0, "rgba(0,0,10,0)"); vg.addColorStop(1, `rgba(0,0,10,${0.95 * grey})`);
      g.fillStyle = vg; g.fillRect(0, 0, W2, H2);
      // sparkles (seeded per state: held while the state holds), then snow at the very top
      let s = 91 + Math.round(grey * 10) * 17;
      const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
      const n = Math.round(260 * grey * grey);
      for (let i = 0; i < n; i++) { const x = rnd() * W2, y = rnd() * H2, R = (4 + rnd() * 16) * (0.5 + grey) * S0 / 1.3, a = (0.35 + rnd() * 0.65) * Math.min(1, grey * 1.3); g.fillStyle = `rgba(255,${240 + Math.floor(rnd() * 15)},${200 + Math.floor(rnd() * 55)},${a})`; star(g, x, y, R, R * 0.28, 4, rnd() * 0.8); g.fill(); }
      if (grey > 0.85) {
        const k = (grey - 0.85) / 0.15;
        for (let i = 0; i < 9000 * k; i++) { const v = 90 + Math.floor(rnd() * 150); g.fillStyle = `rgba(${v},${v},${v + 8},${0.5 * k})`; g.fillRect(rnd() * W2, rnd() * H2, 4 + rnd() * 10, 2 + rnd() * 3); }
        g.save(); g.scale(S0, S0); g.globalAlpha = k; g.fillStyle = "rgba(0,0,0,0.6)"; rr(g, 270, 214, 360, 84, 14); g.fill(); txt(g, "NO SIGNAL", 450, 246, 54, "#e8e8f0", { weight: 900, maxW: 330 }); txt(g, "(brain is busy)", 450, 282, 22, "#aab", { weight: 700 }); g.restore();
      }
    }
    this.tex.needsUpdate = true;
  }
}
export { SANS };

/** a small brass label plate (title + sub) */
export const hqLabel = (a: string, b: string) => ctex("hrHqLab" + a, 512, 128, (g) => {
  g.fillStyle = "#2a2a34"; rr(g, 2, 2, 508, 124, 22); g.fill(); g.strokeStyle = "#e8c060"; g.lineWidth = 8; rr(g, 8, 8, 496, 112, 18); g.stroke();
  txt(g, a, 130, 64, 82, "#ffd23a", { maxW: 200, weight: 900 }); txt(g, b, 340, 66, 40, "#f6e8c8", { maxW: 220, weight: 800 });
});
