// OWNER: interior agent. Canvas textures for the onion cell: the ENZYME's lab (mint wall with a tile dado, checker
// lino, the CHALKBOARD of formulas, the framed diploma "ALLIINASE, PhD", the clock), SULFUR's bachelor pad (mustard
// wallpaper with stink-swirl damask + stains, the "EAU DE SULFUR" poster, a stained shag rug, the pizza box lid), the
// neighbour cells' facades (windows, doors) and the roof's tar-paper.
import * as THREE from "three";
import { ctex } from "../bridge/paint";

const TAU = Math.PI * 2;
const FONT = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const SERIF = "'DejaVu Serif', 'Liberation Serif', serif";
const HAND = "'Comic Neue', 'Comic Sans MS', 'DejaVu Sans', sans-serif";
const INK = "#1c1420";
const no = (t: THREE.Texture) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};

/** the lab wall: soft mint paint over a white tile dado (tile = 1 m wide x 2.4 m tall texture, dado to 0.9 m) */
export const labWallTex = () => ctex("onLabWall", 512, 1228, (g, r) => {
  const H = 1228, py = H / 2.4;
  g.fillStyle = "#bfe8d6"; g.fillRect(0, 0, 512, H);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${150 + r() * 60},${210 + r() * 40},${190 + r() * 40},0.25)`; g.fillRect(r() * 512, r() * H, 4, 4); }
  const d0 = H - 0.9 * py;
  g.fillStyle = "#f6f8f4"; g.fillRect(0, d0, 512, H - d0);
  const ts = 0.15 * py;
  for (let y = d0; y < H; y += ts) for (let x = 0; x < 512; x += ts) { g.fillStyle = `rgba(200,220,230,${0.15 + r() * 0.2})`; g.fillRect(x + 2, y + 2, ts - 4, ts - 4); }
  g.strokeStyle = "#a8c0c4"; g.lineWidth = 3;
  for (let y = d0; y < H; y += ts) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  for (let x = 0; x <= 512; x += ts) { g.beginPath(); g.moveTo(x, d0); g.lineTo(x, H); g.stroke(); }
  g.fillStyle = "#5aa88e"; g.fillRect(0, d0 - 14, 512, 14); g.fillStyle = INK; g.fillRect(0, d0 - 16, 512, 3);
});
/** the lab floor: black + white checker lino (tile = 1 m) */
export const labFloorTex = () => ctex("onLabFloor", 512, 512, (g, r) => {
  const n = 4, s = 512 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? "#3a3550" : "#f2eee4"; g.fillRect(i * s, j * s, s, s); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(120,110,140,${r() * 0.15})`; g.fillRect(r() * 512, r() * 512, 3, 3); }
});
/** SULFUR's wallpaper: mustard with olive stink-swirl damask, a water stain, a tidemark (tile = 1 m x 2.4 m) */
export const sulWallTex = () => ctex("onSulWall", 512, 1228, (g, r) => {
  const H = 1228;
  g.fillStyle = "#e2b84a"; g.fillRect(0, 0, 512, H);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(160,120,30,0.18)"; g.fillRect(x, 0, 22, H); }
  g.strokeStyle = "rgba(110,100,30,0.55)"; g.lineWidth = 7; g.lineCap = "round";
  for (let y = 60; y < H; y += 170) for (let x = (y / 170) % 2 ? 0 : 128; x < 560; x += 256) {
    g.beginPath(); for (let a = 0; a < 3.2 * Math.PI; a += 0.2) { const rad = 6 + a * 7; g.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad * 0.8 - a * 4); } g.stroke();
    g.beginPath(); g.moveTo(x - 30, y + 50); g.bezierCurveTo(x - 10, y + 30, x + 10, y + 70, x + 30, y + 50); g.stroke();
  }
  // a brown water stain + a grubby tidemark at sofa height
  const st = g.createRadialGradient(360, 300, 10, 360, 300, 140); st.addColorStop(0, "rgba(140,90,20,0.35)"); st.addColorStop(0.8, "rgba(140,90,20,0.2)"); st.addColorStop(1, "rgba(120,70,10,0)");
  g.fillStyle = st; g.beginPath(); g.ellipse(360, 300, 150, 120, 0.3, 0, TAU); g.fill();
  g.strokeStyle = "rgba(110,70,20,0.45)"; g.lineWidth = 4; g.beginPath(); g.ellipse(360, 300, 140, 112, 0.3, 0, TAU); g.stroke();
  g.fillStyle = "rgba(120,90,40,0.25)"; g.fillRect(0, H - 0.95 * (H / 2.4), 512, 40);
  g.fillStyle = "#8a5a2a"; g.fillRect(0, H - 40, 512, 40); g.fillStyle = INK; g.fillRect(0, H - 42, 512, 3);
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(120,90,20,${r() * 0.12})`; g.fillRect(r() * 512, r() * H, 5, 5); }
});
/** SULFUR's floor: a stained olive shag carpet (tile = 1 m) */
export const sulFloorTex = () => ctex("onSulFloor", 512, 512, (g, r) => {
  g.fillStyle = "#8a9a3a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 6000; i++) { const x = r() * 512, y = r() * 512, l = 4 + r() * 6; g.strokeStyle = `rgba(${90 + r() * 80},${110 + r() * 70},${30 + r() * 30},0.6)`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 4, y - l); g.stroke(); }
  for (const [x, y, s] of [[140, 180, 60], [380, 400, 44], [400, 120, 30]]) { const gr = g.createRadialGradient(x, y, 2, x, y, s); gr.addColorStop(0, "rgba(90,60,10,0.45)"); gr.addColorStop(1, "rgba(90,60,10,0)"); g.fillStyle = gr; g.fillRect(x - s, y - s, 2 * s, 2 * s); }
});
/** the CHALKBOARD (1.0 x 0.62 m) */
export const chalkTex = () => no(ctex("onChalk", 1024, 640, (g, r) => {
  g.fillStyle = "#2c4a3c"; g.fillRect(0, 0, 1024, 640);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.04})`; g.beginPath(); g.ellipse(r() * 1024, r() * 640, 60 + r() * 120, 20 + r() * 30, r() * 3, 0, TAU); g.fill(); }
  g.fillStyle = "#f4f4ec"; g.strokeStyle = "#f4f4ec"; g.lineWidth = 5; g.lineCap = "round"; g.lineJoin = "round";
  g.font = `bold 64px ${HAND}`; g.fillText("ALLIIN", 60, 120);
  g.beginPath(); g.moveTo(330, 100); g.lineTo(440, 100); g.moveTo(420, 86); g.lineTo(442, 100); g.lineTo(420, 114); g.stroke();
  g.font = `bold 56px ${HAND}`; g.fillText("??", 470, 120);
  g.font = `bold 44px ${HAND}`; g.fillText("C₃H₅-S(O)-R", 60, 220);
  g.fillText("+ ✂ = TEARS", 60, 300);
  // a tiny onion doodle with angry brows + "DON'T" circled
  g.beginPath(); g.arc(800, 220, 70, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(800, 150); g.quadraticCurveTo(790, 110, 815, 90); g.stroke();
  g.beginPath(); g.moveTo(770, 200); g.lineTo(792, 212); g.moveTo(830, 200); g.lineTo(808, 212); g.stroke();
  g.beginPath(); g.arc(780, 228, 5, 0, TAU); g.arc(820, 228, 5, 0, TAU); g.fill();
  g.beginPath(); g.arc(800, 262, 14, Math.PI, 0); g.stroke();
  g.font = `bold 48px ${HAND}`; g.fillText("NO MIXING!!", 60, 420);
  g.beginPath(); g.ellipse(215, 405, 185, 52, -0.04, 0, TAU); g.stroke();
  g.beginPath(); g.moveTo(50, 470); g.lineTo(380, 470); g.stroke(); g.beginPath(); g.moveTo(50, 480); g.lineTo(370, 482); g.stroke();
  g.font = `40px ${HAND}`; g.fillText("pH 6.5  ✓", 600, 420); g.fillText("t = whole ✓", 600, 490);
  g.fillStyle = "#ffb0c8"; g.font = `bold 40px ${HAND}`; g.fillText("♡ science", 640, 580);
  // frame
  g.strokeStyle = "#8a5a32"; g.lineWidth = 28; g.strokeRect(14, 14, 996, 612); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 1018, 634); g.strokeRect(28, 28, 968, 584);
}));
/** the framed DIPLOMA (0.42 x 0.32 m) */
export const diplomaTex = () => no(ctex("onDiploma", 512, 390, (g) => {
  g.fillStyle = "#6a3a1a"; g.fillRect(0, 0, 512, 390);
  g.fillStyle = "#c8962a"; g.fillRect(14, 14, 484, 362);
  g.fillStyle = "#fbf4dc"; g.fillRect(34, 34, 444, 322);
  g.strokeStyle = "#b8a070"; g.lineWidth = 3; g.strokeRect(46, 46, 420, 298);
  g.fillStyle = INK; g.textAlign = "center";
  g.font = `italic 26px ${SERIF}`; g.fillText("University of Onion", 256, 92);
  g.font = `bold 58px ${SERIF}`; g.fillText("ALLIINASE", 256, 172);
  g.font = `bold 44px ${SERIF}`; g.fillText("PhD", 256, 228);
  g.font = `italic 20px ${SERIF}`; g.fillText("in Cutting Things", 256, 266);
  g.fillStyle = "#c83a3a"; g.beginPath(); g.arc(400, 300, 30, 0, TAU); g.fill(); g.strokeStyle = "#8a1a1a"; g.lineWidth = 3; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(90, 318); g.bezierCurveTo(120, 296, 150, 330, 190, 308); g.stroke();
  g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, 506, 384);
}));
/** the wall CLOCK face (round) */
export const clockTex = () => no(ctex("onClock", 256, 256, (g) => {
  g.fillStyle = "#fffdf4"; g.beginPath(); g.arc(128, 128, 120, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
  g.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.fillRect(128 + Math.cos(a) * 96 - 5, 128 + Math.sin(a) * 96 - 5, 10, 10); }
  g.font = `bold 22px ${FONT}`; g.textAlign = "center"; g.fillText("LAB", 128, 88);
}));
/** the "EAU DE SULFUR" poster (0.5 x 0.7 m): a perfume ad with a stinky bottle */
export const posterTex = () => no(ctex("onPoster", 512, 716, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 716); gr.addColorStop(0, "#3a2a5a"); gr.addColorStop(1, "#b04a8a");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 716);
  for (let i = 0; i < 18; i++) { g.fillStyle = "rgba(255,240,180,0.5)"; g.beginPath(); g.arc(40 + ((i * 97) % 440), 60 + ((i * 53) % 260), 3 + (i % 3), 0, TAU); g.fill(); }
  // the bottle
  g.fillStyle = "#e8d84a"; rr(g, 186, 300, 140, 200, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  g.fillStyle = "#c89a2a"; g.fillRect(226, 250, 60, 52); g.strokeRect(226, 250, 60, 52);
  g.fillStyle = INK; g.font = `bold 72px ${SERIF}`; g.textAlign = "center"; g.fillText("S", 256, 430);
  // stink lines
  g.strokeStyle = "#a8e050"; g.lineWidth = 8; g.lineCap = "round";
  for (const x of [200, 256, 312]) { g.beginPath(); g.moveTo(x, 240); g.bezierCurveTo(x - 20, 210, x + 20, 180, x, 150); g.bezierCurveTo(x - 20, 120, x + 10, 100, x, 80); g.stroke(); }
  g.fillStyle = "#fff4d0"; g.font = `bold 62px ${SERIF}`; g.fillText("EAU DE", 256, 580); g.fillText("SULFUR", 256, 648);
  g.font = `italic 22px ${SERIF}`; g.fillText("for the man who lingers", 256, 690);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 504, 708);
  g.fillStyle = "#e0e0e0"; for (const [x, y] of [[20, 20], [492, 20]]) { g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill(); }
}));
/** the pizza box lid (top) */
export const pizzaTex = () => no(ctex("onPizza", 256, 256, (g) => {
  g.fillStyle = "#d8b07a"; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(120,80,40,0.35)"; g.lineWidth = 2; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(0, i * 22); g.lineTo(256, i * 22 + 4); g.stroke(); }
  g.fillStyle = "#c83a2a"; g.beginPath(); g.arc(128, 118, 62, 0, TAU); g.fill();
  g.fillStyle = "#fff4d8"; g.font = `bold 30px ${FONT}`; g.textAlign = "center"; g.fillText("PIZZA", 128, 112); g.font = `bold 20px ${FONT}`; g.fillText("extra onion", 128, 140);
  g.fillStyle = "rgba(140,80,20,0.4)"; g.beginPath(); g.ellipse(200, 210, 30, 18, 0.4, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 250, 250);
}));
/** the roof: warm tar-paper strips (tile = 1 m) */
export const roofTex = () => ctex("onRoof", 512, 512, (g, r) => {
  g.fillStyle = "#c79a6a"; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 128) {
    g.fillStyle = `rgb(${180 + r() * 20},${140 + r() * 15},${100 + r() * 15})`; g.fillRect(0, y, 512, 122);
    g.fillStyle = "rgba(90,50,30,0.6)"; g.fillRect(0, y + 120, 512, 8);
  }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(80,50,30,${r() * 0.2})`; g.fillRect(r() * 512, r() * 512, 3, 3); }
});
/** a neighbour cell's FACADE (front, 4.8 x 2.4 m): cream flesh, two warm lit windows (one with a silhouette), a door */
export const facadeTex = (v: number) => no(ctex("onFacade" + v, 1024, 512, (g, r) => {
  g.fillStyle = "#f3e5c2"; g.fillRect(0, 0, 1024, 512);
  for (let x = 0; x < 1024; x += 18) { g.fillStyle = `rgba(200,170,110,${0.08 + r() * 0.1})`; g.fillRect(x + r() * 6, 0, 3, 512); }
  const win = (x: number, y: number, w: number, h: number, lit: boolean, who: number) => {
    g.fillStyle = INK; rr(g, x - 6, y - 6, w + 12, h + 12, 22); g.fill();
    const gr = g.createLinearGradient(0, y, 0, y + h);
    if (lit) { gr.addColorStop(0, "#fff2b0"); gr.addColorStop(1, "#ffb84a"); } else { gr.addColorStop(0, "#7a6a8a"); gr.addColorStop(1, "#4a3a5a"); }
    g.fillStyle = gr; rr(g, x, y, w, h, 18); g.fill();
    g.fillStyle = INK; g.fillRect(x + w / 2 - 3, y, 6, h); g.fillRect(x, y + h / 2 - 3, w, 6);
    if (lit && who === 1) { g.fillStyle = "rgba(60,30,40,0.7)"; g.beginPath(); g.arc(x + w * 0.3, y + h * 0.55, 22, 0, TAU); g.fill(); g.fillRect(x + w * 0.3 - 26, y + h * 0.55 + 14, 52, 60); }
    if (lit && who === 2) { g.fillStyle = "#ff8aa0"; g.fillRect(x, y, w * 0.22, h); g.fillRect(x + w * 0.78, y, w * 0.22, h); }
  };
  win(110, 40, 210, 170, v % 3 !== 2, v % 2 ? 1 : 2);
  win(700, 40, 210, 170, v % 3 !== 1, v % 2 ? 2 : 0);
  // the door
  g.fillStyle = INK; rr(g, 438, 150, 148, 362, 60); g.fill();
  g.fillStyle = ["#c86a5a", "#5a8ac8", "#6aa86a", "#a86ac8"][v % 4]; rr(g, 448, 160, 128, 352, 52); g.fill();
  g.fillStyle = "#f8d060"; g.beginPath(); g.arc(552, 370, 9, 0, TAU); g.fill();
  g.fillStyle = "#fff4d8"; g.font = `bold 34px ${FONT}`; g.textAlign = "center"; g.fillText(String(100 + v * 7), 512, 202);
  // a little door lamp glow
  const lg = g.createRadialGradient(512, 130, 2, 512, 130, 50); lg.addColorStop(0, "rgba(255,230,150,0.9)"); lg.addColorStop(1, "rgba(255,230,150,0)"); g.fillStyle = lg; g.fillRect(450, 80, 124, 100);
}));
