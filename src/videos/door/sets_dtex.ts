// OWNER: agent a (sets). Hand-painted canvas textures for "The Door Did It": the HOUSE (hallway + kitchen + cupboard
// dressing), the brain's EDITING ROOM, the LAB. All <= 2048, cached by key ("dr..."). v 0 = top of the canvas.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { G, noise, blot, rrect, star } from "./sets_kit";

const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const INK = "#241a26";
const hsl = (h: number, s: number, l: number, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2); };
/** outlined text auto-shrunk to maxW */
const otx = (g: G, s: string, x: number, y: number, px: number, col: string, ink: string, lw: number, maxW = 1e9, weight = "bold") => {
  g.font = `${weight} ${Math.round(px)}px ${SANS}`;
  const w = g.measureText(s).width; if (w > maxW) px *= maxW / w;
  g.font = `${weight} ${Math.round(px)}px ${SANS}`; g.textAlign = "center"; g.textBaseline = "middle";
  if (lw > 0) { g.lineJoin = "round"; g.strokeStyle = ink; g.lineWidth = lw; g.strokeText(s, x, y); }
  g.fillStyle = col; g.fillText(s, x, y);
};
const line = (g: G, pts: [number, number][], w: number, col: string) => {
  g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
};
const paper = (g: G, W: number, H: number, r: () => number, n = 1500) => { noise(g, 0, 0, W, H, r, n, 0.04); };

// ======================================================================== THE HOUSE
/** hall wallpaper (1 m tile): warm cream with sage stripe pairs + a tiny mustard sprig between them */
export const hWallTex = () => ctex("drHWall", 1024, 1024, (g, r) => {
  g.fillStyle = "#f3e0ae"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 40; i++) blot(g, r() * 1024, r() * 1024, 60 + r() * 180, r() < 0.5 ? "255,240,200" : "216,184,120", 0.16, 1024, 1024);
  for (let x = 0; x < 1024; x += 128) {
    g.fillStyle = "#9fba8a"; g.fillRect(x + 8, 0, 34, 1024); g.fillRect(x + 54, 0, 12, 1024);
    g.fillStyle = "rgba(60,90,50,0.22)"; g.fillRect(x + 8, 0, 4, 1024); g.fillRect(x + 54, 0, 3, 1024);
    for (let y = 40; y < 1024; y += 128) { // a tiny mustard sprig between stripes
      const cx = x + 98, cy = y + ((x / 128) % 2 ? 64 : 0);
      g.strokeStyle = "#b8832a"; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy + 14); g.lineTo(cx, cy - 14); g.stroke();
      g.fillStyle = "#d89a2a"; ell(g, cx - 6, cy - 4, 6, 3, -0.5); g.fill(); ell(g, cx + 6, cy + 4, 6, 3, 0.5); g.fill(); ell(g, cx, cy - 15, 4, 4); g.fill();
    }
  }
  for (let i = 0; i < 500; i++) { const x = r() * 1024, y = r() * 1024; g.strokeStyle = "rgba(120,90,40,0.06)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 30, y + 10 + r() * 30); g.stroke(); }
  paper(g, 1024, 1024, r, 14000);
});
/** painted beadboard dado (0.5 m tile): tall planks with a groove + bead, a worn sage-teal */
export const hDadoTex = () => ctex("drHDado", 512, 512, (g, r) => {
  g.fillStyle = "#6f9f94"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) {
    g.fillStyle = "rgba(20,50,45,0.55)"; g.fillRect(x, 0, 4, 512); g.fillStyle = "rgba(20,50,45,0.25)"; g.fillRect(x + 20, 0, 3, 512);
    g.fillStyle = "rgba(255,255,230,0.22)"; g.fillRect(x + 4, 0, 4, 512); g.fillRect(x + 23, 0, 3, 512);
  }
  for (let i = 0; i < 20; i++) blot(g, r() * 512, r() * 512, 40 + r() * 80, "230,255,240", 0.08, 512, 512);
  paper(g, 512, 512, r, 5000);
});
/** honey floorboards running ALONG u (a hall): 8 boards of 12.5 cm per 1 m tile */
export const hBoardsTex = () => ctex("drHBoards", 1024, 1024, (g, r) => {
  const n = 8, h = 1024 / n;
  for (let i = 0; i < n; i++) {
    const y = i * h, hue = 28 + r() * 7, l = 52 + r() * 9;
    g.fillStyle = hsl(hue, 58, l); g.fillRect(0, y, 1024, h);
    for (let k = 0; k < 14; k++) { const yy = y + 8 + r() * (h - 16); g.strokeStyle = hsl(hue - 3, 50, l - 12 - r() * 8, 0.3); g.lineWidth = 1 + r() * 2.2;
      g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(340, yy + (r() - 0.5) * 10, 680, yy + (r() - 0.5) * 10, 1024, yy); g.stroke(); }
    if (r() < 0.7) { const kx = r() * 1024, ky = y + h * 0.5; g.fillStyle = hsl(hue - 6, 54, l - 24, 0.8); ell(g, kx, ky, 12 + r() * 8, 6 + r() * 3); g.fill(); g.strokeStyle = hsl(hue - 4, 44, l - 16, 0.4); g.lineWidth = 2; ell(g, kx, ky, 30, 12); g.stroke(); }
    const jx = r() * 1024; g.fillStyle = "rgba(60,30,12,0.65)"; g.fillRect(jx, y, 3, h);
    for (const nx of [jx - 14, jx + 17]) for (const ny of [y + 12, y + h - 12]) { g.fillStyle = "#3a2618"; g.beginPath(); g.arc((nx + 1024) % 1024, ny, 3, 0, 7); g.fill(); }
    g.fillStyle = "rgba(50,25,10,0.7)"; g.fillRect(0, y, 1024, 3); g.fillStyle = "rgba(255,232,185,0.2)"; g.fillRect(0, y + 3, 1024, 3);
  }
  for (let i = 0; i < 20; i++) blot(g, r() * 1024, r() * 1024, 80 + r() * 140, "255,232,185", 0.1, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 12000, 0.04);
});
/** the long striped hall RUNNER (3.7 x 0.6 m): navy border, brick-red field, mustard + cream stripes, a worn pile */
export const hRunnerTex = () => ctex("drHRunner", 2048, 400, (g, r) => {
  const W = 2048, H = 400;
  g.fillStyle = "#26305a"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#c2472e"; g.fillRect(0, 46, W, H - 92);
  const bands: [number, number, string][] = [[70, 10, "#f1e2c4"], [92, 22, "#e8b23a"], [126, 8, "#2f8a8a"], [H - 80, 10, "#f1e2c4"], [H - 114, 22, "#e8b23a"], [H - 134, 8, "#2f8a8a"]];
  for (const [y, h, c] of bands) { g.fillStyle = c; g.fillRect(0, y, W, h); }
  // a chain of diamonds down the middle
  for (let x = 90; x < W; x += 180) {
    for (const [s, c] of [[62, "#f1e2c4"], [46, "#2f8a8a"], [28, "#e8b23a"], [12, "#7a2a3a"]] as [number, string][]) { g.fillStyle = c; g.beginPath(); g.moveTo(x, H / 2 - s); g.lineTo(x + s * 1.3, H / 2); g.lineTo(x, H / 2 + s); g.lineTo(x - s * 1.3, H / 2); g.closePath(); g.fill(); }
  }
  for (let x = 0; x < W; x += 5) { g.fillStyle = "rgba(60,30,20,0.07)"; g.fillRect(x, 0, 2, H); }
  for (let i = 0; i < 40; i++) blot(g, r() * W, r() * H, 60 + r() * 120, "255,245,225", 0.1, W * 3, H * 3);
  noise(g, 0, 0, W, H, r, 22000, 0.05);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, W - 8, H - 8);
});
/** sunny kitchen floor (1.2 m tile = 4 x 4 squares): butter-cream + terracotta, chipped grout */
export const kCheckerTex = () => ctex("drKCheck", 1024, 1024, (g, r) => {
  const n = 4, s = 1024 / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const a = (i + j) % 2 === 0; g.fillStyle = a ? "#f6e6b8" : "#d9784a"; g.fillRect(i * s, j * s, s, s);
    for (let k = 0; k < 6; k++) blot(g, i * s + r() * s, j * s + r() * s, 20 + r() * 50, a ? "255,250,225" : "180,80,40", 0.14, 1024, 1024);
    g.strokeStyle = a ? "rgba(200,150,80,0.25)" : "rgba(120,40,10,0.25)"; g.lineWidth = 2; for (let k = 0; k < 3; k++) { const x = i * s + r() * s, y = j * s + r() * s; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 70, y + (r() - 0.5) * 70); g.stroke(); }
  }
  g.fillStyle = "rgba(70,40,20,0.7)"; for (let i = 0; i <= n; i++) { g.fillRect(i * s - 2, 0, 4, 1024); g.fillRect(0, i * s - 2, 1024, 4); }
  noise(g, 0, 0, 1024, 1024, r, 9000, 0.04);
});
/** mint subway tiles (0.6 m tile): 4 courses of 4 half-brick tiles, glossy bevels */
export const kMintTex = () => ctex("drKMint", 1024, 1024, (g, r) => {
  g.fillStyle = "#e8f6ec"; g.fillRect(0, 0, 1024, 1024);
  const ch = 1024 / 8, cw = 1024 / 4;
  for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) {
    const x = i * cw + (j % 2 ? cw / 2 : 0), y = j * ch;
    const hue = 150 + r() * 10, l = 74 + r() * 8; g.fillStyle = hsl(hue, 42, l); g.fillRect(x + 4, y + 4, cw - 8, ch - 8);
    const gr = g.createLinearGradient(x, y, x, y + ch); gr.addColorStop(0, "rgba(255,255,255,0.5)"); gr.addColorStop(0.25, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(40,100,80,0.18)");
    g.fillStyle = gr; g.fillRect(x + 4, y + 4, cw - 8, ch - 8);
  }
  g.fillStyle = "rgba(255,255,250,0.9)"; for (let j = 0; j <= 8; j++) g.fillRect(0, j * ch - 3, 1024, 6);
  for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) g.fillRect(i * cw + (j % 2 ? cw / 2 : 0) - 3, j * ch, 6, ch);
  noise(g, 0, 0, 1024, 1024, r, 8000, 0.03);
});
/** butter-yellow plaster (1 m) */
export const kPlasterTex = () => ctex("drKPlaster", 512, 512, (g, r) => {
  g.fillStyle = "#f7dc86"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) blot(g, r() * 512, r() * 512, 40 + r() * 120, r() < 0.5 ? "255,240,170" : "226,180,80", 0.2, 512, 512);
  for (let i = 0; i < 400; i++) { const x = r() * 512, y = r() * 512, l = 10 + r() * 30, a = (r() - 0.5) * 0.6; g.strokeStyle = r() < 0.5 ? "rgba(255,250,210,0.14)" : "rgba(160,110,30,0.08)"; g.lineWidth = 1 + r() * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  paper(g, 512, 512, r, 6000);
});
/** shaker cabinet door / drawer front (0.5 m tile): a painted sage panel with a raised frame + soft wear */
export const kDoorTex = (drawer = false) => ctex(drawer ? "drKDrawer" : "drKDoor", 512, 512, (g, r) => {
  g.fillStyle = "#8fb59a"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,255,230,0.2)"; g.fillRect(0, 0, 512, 6); g.fillRect(0, 0, 6, 512);
  g.fillStyle = "rgba(20,60,40,0.35)"; g.fillRect(0, 506, 512, 6); g.fillRect(506, 0, 6, 512);
  const m = drawer ? 40 : 54;
  g.fillStyle = "#7da98a"; g.fillRect(m, m, 512 - 2 * m, 512 - 2 * m);
  g.strokeStyle = "rgba(20,60,40,0.55)"; g.lineWidth = 6; g.strokeRect(m, m, 512 - 2 * m, 512 - 2 * m);
  g.strokeStyle = "rgba(255,255,230,0.3)"; g.lineWidth = 3; g.strokeRect(m + 5, m + 5, 512 - 2 * m - 10, 512 - 2 * m - 10);
  for (let i = 0; i < 14; i++) blot(g, r() * 512, r() * 512, 30 + r() * 60, "240,255,240", 0.1, 512, 512);
  paper(g, 512, 512, r, 4000);
});
/** a worktop of warm butcher block (1 m tile) */
export const kWoodTex = () => ctex("drKWood", 512, 512, (g, r) => {
  g.fillStyle = "#c98f55"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 8; i++) { const x = i * 64; g.fillStyle = hsl(28 + r() * 8, 56, 50 + r() * 10); g.fillRect(x, 0, 64, 512);
    for (let k = 0; k < 8; k++) { g.strokeStyle = hsl(26, 50, 36, 0.3); g.lineWidth = 1 + r() * 2; const xx = x + 6 + r() * 52; g.beginPath(); g.moveTo(xx, 0); g.bezierCurveTo(xx + 6, 170, xx - 6, 340, xx, 512); g.stroke(); }
    g.fillStyle = "rgba(60,30,10,0.6)"; g.fillRect(x, 0, 3, 512); }
  paper(g, 512, 512, r, 5000);
});
/** a framed school PHOTO of BEAN with a missing front tooth (4:5) */
export const picSchoolTex = () => ctex("drPicSchool", 512, 640, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 512, 640); gr.addColorStop(0, "#7ea6dc"); gr.addColorStop(1, "#4f78b8"); g.fillStyle = gr; g.fillRect(0, 0, 512, 640);
  for (let i = 0; i < 30; i++) blot(g, r() * 512, r() * 640, 30 + r() * 90, "200,225,255", 0.14, 512, 640);
  g.fillStyle = "#d8402a"; ell(g, 256, 560, 150, 130); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();                 // the tee
  g.fillStyle = "#f4f0e4"; for (let k = 0; k < 3; k++) g.fillRect(150, 520 + k * 34, 212, 12);
  g.fillStyle = "#eecb9a"; ell(g, 256, 330, 150, 160); g.fill(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke();                // the head
  g.fillStyle = "#6a4020"; g.beginPath(); g.moveTo(118, 280); g.quadraticCurveTo(150, 150, 256, 160); g.quadraticCurveTo(362, 150, 394, 280); g.quadraticCurveTo(330, 210, 256, 220); g.quadraticCurveTo(190, 210, 118, 280); g.fill(); g.stroke();
  g.fillStyle = INK; ell(g, 206, 320, 14, 18); g.fill(); ell(g, 306, 320, 14, 18); g.fill();
  g.fillStyle = "#fff"; ell(g, 211, 313, 5, 6); g.fill(); ell(g, 311, 313, 5, 6); g.fill();
  g.fillStyle = "#7a2a2a"; g.beginPath(); g.moveTo(190, 392); g.quadraticCurveTo(256, 470, 322, 392); g.quadraticCurveTo(256, 410, 190, 392); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();   // the grin
  g.fillStyle = "#fff"; g.fillRect(212, 396, 22, 22); g.fillRect(280, 396, 22, 22); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(212, 396, 22, 22); g.strokeRect(280, 396, 22, 22);                // the teeth (one gap)
  g.fillStyle = "#7a2a2a"; g.fillRect(238, 398, 38, 20);
  otx(g, "SCHOOL DAYS", 256, 40, 40, "#ffffff", "#243a6a", 7, 400);
});
/** a "WORLD'S OKAYEST KID" certificate with a rosette (3:4) */
export const picCertTex = () => ctex("drPicCert", 480, 640, (g, r) => {
  g.fillStyle = "#fbf2d4"; g.fillRect(0, 0, 480, 640);
  g.strokeStyle = "#b8832a"; g.lineWidth = 12; g.strokeRect(22, 22, 436, 596); g.lineWidth = 3; g.strokeRect(40, 40, 400, 560);
  otx(g, "CERTIFICATE", 240, 100, 46, "#8a2a2a", INK, 0, 380);
  otx(g, "OF OKAY-NESS", 240, 150, 34, "#8a2a2a", INK, 0, 380);
  otx(g, "WORLD'S", 240, 250, 62, "#243a6a", "#fff", 0, 380);
  otx(g, "OKAYEST", 240, 322, 74, "#243a6a", "#fff", 0, 400);
  otx(g, "KID", 240, 396, 70, "#243a6a", "#fff", 0, 380);
  for (const [cx, col] of [[240, "#d8402a"]] as [number, string][]) {
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; g.fillStyle = k % 2 ? col : "#f08a5a"; ell(g, cx + Math.cos(a) * 44, 510 + Math.sin(a) * 44, 22, 14, a); g.fill(); }
    g.fillStyle = "#e8b23a"; g.beginPath(); g.arc(cx, 510, 32, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); otx(g, "OK", cx, 512, 28, "#8a2a2a", INK, 0);
    line(g, [[cx - 20, 548], [cx - 34, 612]], 14, "#d8402a"); line(g, [[cx + 20, 548], [cx + 34, 612]], 14, "#e8b23a");
  }
  paper(g, 480, 640, r, 3000);
});
/** a sticky note (1:1): DON'T FORGET! + a tiny arrow */
export const noteTex = () => ctex("drNote", 512, 512, (g, r) => {
  g.fillStyle = "#ffe14a"; g.fillRect(0, 0, 512, 512);
  const gr = g.createLinearGradient(0, 400, 0, 512); gr.addColorStop(0, "rgba(180,140,0,0)"); gr.addColorStop(1, "rgba(180,140,0,0.3)"); g.fillStyle = gr; g.fillRect(0, 380, 512, 132);
  otx(g, "DON'T", 256, 150, 120, "#2a2a4a", INK, 0, 440); otx(g, "FORGET!", 256, 290, 112, "#c8302a", INK, 0, 450);
  line(g, [[120, 400], [250, 420], [390, 392]], 10, "#2a2a4a");
  paper(g, 512, 512, r, 1500);
});
/** a child's crayon SPOON drawing for the fridge (4:3) */
export const picSpoonTex = () => ctex("drPicSpoon", 512, 400, (g, r) => {
  g.fillStyle = "#fffdf4"; g.fillRect(0, 0, 512, 400);
  g.strokeStyle = "#e8443a"; g.lineWidth = 12; g.lineCap = "round";
  g.beginPath(); ell(g, 330, 150, 80, 56, -0.45); g.fillStyle = "#ffd84a"; g.fill(); g.stroke();
  line(g, [[280, 190], [150, 320]], 22, "#7a7a8a"); line(g, [[280, 190], [150, 320]], 12, "#d8d8e8");
  g.fillStyle = INK; ell(g, 318, 138, 7, 9); g.fill(); ell(g, 352, 134, 7, 9); g.fill(); line(g, [[314, 170], [334, 180], [356, 168]], 6, INK);
  otx(g, "SPOON!!", 256, 360, 54, "#3a6ad0", INK, 0, 400);
  for (let i = 0; i < 30; i++) { g.strokeStyle = `rgba(255,180,60,${0.05 + r() * 0.08})`; g.lineWidth = 5; g.beginPath(); g.moveTo(r() * 512, r() * 400); g.lineTo(r() * 512, r() * 400); g.stroke(); }
});
/** a wall calendar page (3:4): grid, a circled day, "SPOON?" scrawl */
export const calendarTex = () => ctex("drCalendar", 480, 640, (g, r) => {
  g.fillStyle = "#fbf6ea"; g.fillRect(0, 0, 480, 640);
  g.fillStyle = "#c8402a"; g.fillRect(0, 0, 480, 120); otx(g, "NOVEMBER", 240, 62, 58, "#fff", INK, 0, 420);
  const cw = 480 / 7, ch = 70;
  "SMTWTFS".split("").forEach((d, i) => otx(g, d, cw * (i + 0.5), 146, 26, "#5a5a6a", INK, 0));
  for (let k = 0; k < 30; k++) { const i = (k + 3) % 7, j = Math.floor((k + 3) / 7); otx(g, String(k + 1), cw * (i + 0.5), 196 + j * ch, 28, "#2a2a4a", INK, 0, 40, "normal"); }
  g.strokeStyle = "#d8302a"; g.lineWidth = 6; ell(g, cw * 3.5, 196 + 2 * ch, 30, 28); g.stroke(); line(g, [[cw * 3.5 - 28, 196 + 2 * ch + 14], [cw * 3.5 + 30, 196 + 2 * ch - 10]], 4, "#d8302a");
  otx(g, "spoon?", cw * 3.5 + 6, 196 + 2 * ch + 52, 26, "#d8302a", INK, 0, 140);
  g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 2; for (let j = 0; j <= 5; j++) { g.beginPath(); g.moveTo(0, 162 + j * ch); g.lineTo(480, 162 + j * ch); g.stroke(); }
  paper(g, 480, 640, r, 2000);
});
/** a wall clock face (1:1) */
export const clockTex = () => ctex("drClock", 512, 512, (g) => {
  g.fillStyle = "#fffdf0"; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.strokeStyle = INK; g.lineWidth = i % 3 ? 8 : 16; g.beginPath(); g.moveTo(256 + Math.cos(a) * 205, 256 + Math.sin(a) * 205); g.lineTo(256 + Math.cos(a) * 235, 256 + Math.sin(a) * 235); g.stroke(); }
  line(g, [[256, 256], [256 + Math.cos(-1.2) * 120, 256 + Math.sin(-1.2) * 120]], 18, INK); line(g, [[256, 256], [256 + Math.cos(0.9) * 175, 256 + Math.sin(0.9) * 175]], 12, INK);
  g.fillStyle = "#d8302a"; g.beginPath(); g.arc(256, 256, 16, 0, 7); g.fill();
});
/** a can of BEANS label, wrapped round a can (u around, 2:1): red label, a smiling bean */
export const canBeansTex = () => ctex("drCanBeans", 1024, 400, (g) => {
  g.fillStyle = "#d8302a"; g.fillRect(0, 0, 1024, 400);
  g.fillStyle = "#f4c24a"; g.fillRect(0, 0, 1024, 40); g.fillRect(0, 360, 1024, 40);
  for (const x of [250, 760]) { // two sides (the front one at u 0.25 / 0.75)
    g.fillStyle = "#b84a1a"; ell(g, x, 205, 80, 54, -0.4); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
    g.fillStyle = INK; ell(g, x - 22, 192, 7, 9); g.fill(); ell(g, x + 18, 186, 7, 9); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(x - 2, 208, 18, 0.2, Math.PI - 0.2); g.stroke();
    otx(g, "BEANS", x, 90, 70, "#fff6d0", INK, 9, 300);
    otx(g, "(NOT ME)", x, 320, 40, "#fff6d0", INK, 0, 280);
  }
});
/** a cereal box front (3:4) */
export const boxCerealTex = () => ctex("drCerealBox", 480, 640, (g, r) => {
  g.fillStyle = "#f2b630"; g.fillRect(0, 0, 480, 640);
  for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? "#ffd04a" : "#f2b630"; g.beginPath(); g.moveTo(240, 330); g.arc(240, 330, 520, (i / 12) * Math.PI * 2, ((i + 1) / 12) * Math.PI * 2); g.closePath(); g.fill(); }
  otx(g, "CRUNCHY", 240, 90, 78, "#d8302a", INK, 12, 420); otx(g, "O's", 240, 190, 110, "#fff6d0", INK, 14, 300);
  g.fillStyle = "#f4e6c8"; g.beginPath(); g.arc(240, 380, 120, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(); g.fillStyle = "#c8863a"; g.beginPath(); g.arc(240, 380, 52, 0, 7); g.fill(); g.stroke();
  otx(g, "NEEDS A SPOON", 240, 560, 44, "#243a6a", "#fff6d0", 7, 420);
});
/** a jam jar label (1:1) */
export const jamTex = () => ctex("drJam", 512, 256, (g) => {
  g.fillStyle = "#8a1a3a"; g.fillRect(0, 0, 512, 256); g.fillStyle = "#fbf2d4"; rrect(g, 34, 34, 444, 188, 24); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  otx(g, "JAM", 256, 100, 92, "#8a1a3a", INK, 0, 380); otx(g, "(use spoon)", 256, 184, 40, "#243a6a", INK, 0, 380);
});
/** the FRIDGE front (0.65 x 1.8 m = 512 x 1420): enamel, a freezer seam, a chrome handle shadow, alphabet magnets "OUT OF SPOONS" */
export const fridgeTex = () => ctex("drFridge", 512, 1420, (g, r) => {
  const H = 1420;
  const gr = g.createLinearGradient(0, 0, 512, 0); gr.addColorStop(0, "#fafdff"); gr.addColorStop(0.5, "#eef6f6"); gr.addColorStop(1, "#d2e2e4"); g.fillStyle = gr; g.fillRect(0, 0, 512, H);
  for (let i = 0; i < 24; i++) blot(g, r() * 512, r() * H, 30 + r() * 90, "255,255,255", 0.22, 512, H);
  const cols = ["#d8302a", "#3a6ad0", "#e8b23a", "#2f8a4a", "#8a3ab0"];
  let k = 0;
  [["OUT OF", 700, 4], ["SPOONS", 790, -3]].forEach(([w, y, rot]) => { (w as string).split("").forEach((ch, i, a) => { if (ch === " ") return; const x = 256 + (i - (a.length - 1) / 2) * 66; g.save(); g.translate(x, (y as number) + (i % 2) * 8); g.rotate((((rot as number) + (i % 3) * 9 - 9) / 180) * Math.PI); g.fillStyle = cols[k++ % 5]; rrect(g, -26, -30, 52, 60, 10); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); otx(g, ch, 0, 3, 40, "#fff", INK, 0); g.restore(); }); });
  g.fillStyle = "rgba(50,80,90,0.55)"; g.fillRect(0, 420, 512, 8);                  // the freezer door seam
  g.fillStyle = "rgba(255,255,255,0.7)"; g.fillRect(0, 428, 512, 4);
  paperN(g, 512, H, r);
});
const paperN = (g: G, W: number, H: number, r: () => number) => noise(g, 0, 0, W, H, r, 3500, 0.03);
/** an emissive-ish cutout of net curtain lace (alpha) for the hall window (3:4) */
export const netTex = () => ctex("drNet", 512, 768, (g) => {
  g.clearRect(0, 0, 512, 768);
  for (let y = 0; y < 768; y += 14) for (let x = 0; x < 512; x += 14) { const a = 0.55 + 0.25 * Math.sin(x * 0.06) * Math.sin(y * 0.05); g.fillStyle = `rgba(255,250,235,${a})`; g.beginPath(); g.arc(x + (y / 14 % 2 ? 7 : 0), y, 4.5, 0, 7); g.fill(); }
  g.fillStyle = "rgba(255,250,235,0.9)"; g.fillRect(0, 0, 512, 22); g.fillRect(0, 740, 512, 28);
  for (let x = 20; x < 512; x += 40) { g.fillStyle = "rgba(255,250,235,0.9)"; g.beginPath(); g.arc(x, 764, 14, 0, Math.PI); g.fill(); }
});

// ======================================================================== THE EDITING ROOM (inside a brain)
/** soft pink brain-fold wall (2 m tile): meandering gyri ridges + sulci, painterly */
export const brainWallTex = () => ctex("drBrainWall", 1024, 1024, (g, r) => {
  g.fillStyle = "#e9a3b6"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 50; i++) blot(g, r() * 1024, r() * 1024, 80 + r() * 200, r() < 0.5 ? "255,200,215" : "200,110,140", 0.2, 1024, 1024);
  const wob = (seed: number) => {
    const rr = (() => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
    let x = rr() * 1024, y = rr() * 1024, a = rr() * 6.28;
    const pts: [number, number][] = [[x, y]];
    for (let i = 0; i < 26; i++) { a += (rr() - 0.5) * 1.5; x += Math.cos(a) * 44; y += Math.sin(a) * 44; pts.push([x, y]); }
    return pts;
  };
  for (let i = 0; i < 46; i++) {
    const p = wob(7 + i * 13);
    for (const ox of [-1024, 0, 1024]) for (const oy of [-1024, 0, 1024]) {
      const q = p.map(([x, y]) => [x + ox, y + oy] as [number, number]);
      line(g, q, 16, "rgba(150,60,95,0.55)"); line(g, q, 9, "rgba(120,40,75,0.55)");
      line(g, q.map(([x, y]) => [x - 5, y - 6] as [number, number]), 6, "rgba(255,215,225,0.5)");
    }
  }
  noise(g, 0, 0, 1024, 1024, r, 16000, 0.035);
});
/** plum wood panelling (1 m tile): vertical boards, a deep groove, a warm sheen */
export const panelTex = () => ctex("drPanel", 512, 512, (g, r) => {
  g.fillStyle = "#6a3a4e"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 85) { g.fillStyle = hsl(335, 30, 26 + r() * 6); g.fillRect(x, 0, 85, 512);
    for (let k = 0; k < 6; k++) { g.strokeStyle = "rgba(20,5,15,0.28)"; g.lineWidth = 1 + r() * 2; const xx = x + 8 + r() * 70; g.beginPath(); g.moveTo(xx, 0); g.bezierCurveTo(xx + 7, 170, xx - 7, 340, xx, 512); g.stroke(); }
    g.fillStyle = "rgba(10,0,8,0.7)"; g.fillRect(x, 0, 5, 512); g.fillStyle = "rgba(255,200,215,0.18)"; g.fillRect(x + 5, 0, 4, 512); }
  paper(g, 512, 512, r, 4000);
});
/** parquet (1 m tile): herringbone of dark plum-brown blocks */
export const parquetTex = () => ctex("drParquet", 1024, 1024, (g, r) => {
  g.fillStyle = "#1c0e16"; g.fillRect(0, 0, 1024, 1024);
  const bw = 128, bh = 32;
  for (let j = -1; j < 1024 / bh + 1; j++) for (let i = -1; i < 1024 / bw + 1; i++) {
    const hz = (i + j) % 2 === 0; const x = i * (bw / 2) * 2, y = j * bh;
    g.save(); g.beginPath(); g.rect(0, 0, 1024, 1024); g.clip();
    const bx = hz ? x : x, by = y;
    g.fillStyle = hsl(340 + r() * 22, 22, 24 + r() * 5);
    if (hz) g.fillRect(bx + 2, by + 2, bw - 4, bh - 4); else g.fillRect(bx + 2 + bw / 2, by + 2, bw - 4, bh - 4);
    g.restore();
  }
  for (let i = 0; i < 400; i++) { g.strokeStyle = r() < 0.5 ? "rgba(255,190,140,0.1)" : "rgba(0,0,0,0.12)"; g.lineWidth = 1; const x = r() * 1024, y = r() * 1024; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + r() * 50, y + (r() - 0.5) * 3); g.stroke(); }
  for (let i = 0; i < 26; i++) blot(g, r() * 1024, r() * 1024, 90 + r() * 140, "255,170,110", 0.07, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 10000, 0.04);
});
/** film-can lid atlas 4 x 2 cells of 256 (face-out discs): rim, a label band with the day's name */
export const canAtlasTex = () => ctex("drCans", 1024, 512, (g, r) => {
  const names = ["MONDAY", "TUESDAY", "WEDNESDAY", "THAT EMBARRASSING THING (2019)", "BAD HAIR DAY", "TOAST (AGAIN)", "THURSDAY", "WHERE ARE MY KEYS?"];
  const cols = ["#f4e6c8", "#f0d8b4", "#e8f0e4", "#ffe4e4", "#e8e4f8", "#fff0c0", "#e4f0f8", "#f8e4f0"];
  names.forEach((nm, i) => {
    const cx = (i % 4) * 256 + 128, cy = Math.floor(i / 4) * 256 + 128;
    const gr = g.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, 126); gr.addColorStop(0, "#c8ccd4"); gr.addColorStop(1, "#7a808c");
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 124, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
    g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 106, 0, 7); g.stroke();
    g.fillStyle = cols[i]; g.fillRect(cx - 108, cy - 40, 216, 80); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(cx - 108, cy - 40, 216, 80);
    const parts = nm.length > 12 ? [nm.slice(0, nm.lastIndexOf(" ", 18) > 0 ? nm.lastIndexOf(" ", 18) : 14), nm.slice(nm.lastIndexOf(" ", 18) > 0 ? nm.lastIndexOf(" ", 18) + 1 : 14)] : [nm];
    parts.forEach((p, k) => otx(g, p, cx, cy + (parts.length > 1 ? (k - 0.5) * 34 : 0), parts.length > 1 ? 30 : 40, "#2a1a3a", INK, 0, 200));
    g.fillStyle = "#4a4a56"; g.beginPath(); g.arc(cx, cy - 78, 6, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy + 78, 6, 0, 7); g.fill();
  });
});
/** a sign (2:1): kind "forever" (TO: FOREVER ->), "quiet" (QUIET: EDITING), "onair" */
export const edSignTex = (kind: "forever" | "quiet" | "onair") => ctex("drEdSign" + kind, 1024, kind === "onair" ? 512 : 512, (g, r) => {
  if (kind === "forever") {
    g.fillStyle = "#f3ead2"; rrect(g, 8, 8, 1008, 496, 40); g.fill(); g.strokeStyle = INK; g.lineWidth = 14; g.stroke();
    g.strokeStyle = "#c8402a"; g.lineWidth = 8; rrect(g, 36, 36, 952, 440, 28); g.stroke();
    otx(g, "TO: FOREVER", 450, 190, 150, "#c8402a", INK, 0, 800);
    g.fillStyle = "#243a6a"; g.beginPath(); g.moveTo(330, 320); g.lineTo(640, 320); g.lineTo(640, 360); g.lineTo(740, 300); g.lineTo(640, 240); g.lineTo(640, 280); g.lineTo(330, 280); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
    otx(g, "∞", 870, 350, 130, "#243a6a", INK, 0, 200);
  } else if (kind === "quiet") {
    g.fillStyle = "#1c1420"; rrect(g, 8, 8, 1008, 496, 36); g.fill(); g.strokeStyle = "#e8b23a"; g.lineWidth = 12; g.stroke();
    otx(g, "QUIET:", 512, 170, 150, "#f4e6c8", INK, 0, 900); otx(g, "EDITING", 512, 350, 170, "#e8b23a", INK, 0, 900);
  } else {
    g.fillStyle = "#3a0c12"; g.fillRect(0, 0, 1024, 512); g.fillStyle = "#e8302a"; rrect(g, 60, 80, 904, 352, 60); g.fill(); g.strokeStyle = "#ff9a8a"; g.lineWidth = 10; g.stroke();
    otx(g, "ON AIR", 512, 256, 190, "#fff0e0", "#8a1010", 10, 800);
  }
});
/** the cork board (3:2): corkboard grain, pinned storyboard cards with stick-figure panels */
export const corkTex = () => ctex("drCork", 1024, 768, (g, r) => {
  g.fillStyle = "#c8995a"; g.fillRect(0, 0, 1024, 768);
  for (let i = 0; i < 3500; i++) { g.fillStyle = r() < 0.5 ? "rgba(110,70,30,0.3)" : "rgba(240,200,140,0.3)"; g.beginPath(); g.arc(r() * 1024, r() * 768, 1 + r() * 3.5, 0, 7); g.fill(); }
  const card = (x: number, y: number, w: number, h: number, rot: number, art: (g: G) => void) => {
    g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(-w / 2 + 8, -h / 2 + 10, w, h);
    g.fillStyle = "#fbf6e6"; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(-w / 2, -h / 2, w, h);
    g.save(); g.beginPath(); g.rect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 50); g.clip(); art(g); g.restore();
    g.fillStyle = "#d8302a"; g.beginPath(); g.arc(0, -h / 2 + 6, 10, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); g.restore();
  };
  const stick = (g: G, x: number, y: number, s: number) => { g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(x, y - 30 * s, 10 * s, 0, 7); g.moveTo(x, y - 20 * s); g.lineTo(x, y + 14 * s); g.moveTo(x - 14 * s, y - 6 * s); g.lineTo(x + 14 * s, y - 6 * s); g.moveTo(x, y + 14 * s); g.lineTo(x - 10 * s, y + 38 * s); g.moveTo(x, y + 14 * s); g.lineTo(x + 10 * s, y + 38 * s); g.stroke(); };
  card(220, 220, 300, 240, -0.06, (g) => { g.fillStyle = "#cfe6ff"; g.fillRect(0, 0, 400, 400); stick(g, 0, 20, 1.3); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(-90, -100, 70, 130); });
  card(560, 200, 300, 240, 0.05, (g) => { g.fillStyle = "#ffe8b0"; g.fillRect(0, 0, 400, 400); g.fillStyle = "#c8402a"; g.fillRect(-60, 20, 120, 50); stick(g, 60, 10, 1.1); });
  card(850, 230, 260, 220, -0.04, (g) => { g.fillStyle = "#d8f0d0"; g.fillRect(0, 0, 400, 400); stick(g, -30, 10, 1.2); stick(g, 60, 10, 1.2); otx(g, "?", 0, -60, 60, "#d8302a", INK, 0); });
  card(320, 540, 300, 240, 0.07, (g) => { g.fillStyle = "#f4d8e8"; g.fillRect(0, 0, 400, 400); otx(g, "DOOR", 0, 0, 70, "#243a6a", INK, 0, 200); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(-40, -70, 80, 140); });
  card(700, 560, 300, 240, -0.07, (g) => { g.fillStyle = "#e0e0f8"; g.fillRect(0, 0, 400, 400); stick(g, 0, 20, 1.3); otx(g, "...", 0, -70, 80, "#243a6a", INK, 0); });
  for (const [x, y, w, t] of [[150, 380, 160, "SC.1"], [480, 400, 160, "SC.2"], [880, 430, 160, "SC.3"]] as [number, number, number, string][]) { g.fillStyle = "#fff6a0"; g.fillRect(x - w / 2, y - 36, w, 72); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x - w / 2, y - 36, w, 72); otx(g, t, x, y + 2, 40, "#2a2a4a", INK, 0, w - 20); }
  g.strokeStyle = "#6a3e22"; g.lineWidth = 26; g.strokeRect(0, 0, 1024, 768);
  paper(g, 1024, 768, r, 1500);
});
/** film offcuts (4 pieces of strip lying curled; 2:1, alpha) */
export const offcutTex = () => ctex("drOffcut", 1024, 512, (g) => {
  g.clearRect(0, 0, 1024, 512);
  const piece = (pts: [number, number][], w: number) => {
    line(g, pts, w + 10, INK); line(g, pts, w, "#151320");
    g.strokeStyle = "#e8e0c8"; g.lineWidth = 6; g.setLineDash([10, 16]);
    for (const off of [-w * 0.38, w * 0.38]) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y + off) : g.moveTo(x, y + off))); g.stroke(); }
    g.setLineDash([]);
    g.strokeStyle = "#5a6a8a"; g.lineWidth = w * 0.45; g.setLineDash([w * 0.55, w * 0.18]); g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.setLineDash([]);
  };
  piece([[40, 90], [200, 70], [330, 120], [470, 90], [600, 60]], 46);
  piece([[560, 180], [700, 220], [830, 180], [980, 230]], 46);
  piece([[60, 380], [200, 340], [360, 400], [520, 380]], 46);
  piece([[640, 400], [760, 440], [880, 400], [990, 450]], 46);
});

// ======================================================================== THE LAB
/** lab wall: mint paint above white tiles (the tiled dado, 1 m tile = 4 x 4 tiles) */
export const labTileTex = () => ctex("drLabTile", 1024, 1024, (g, r) => {
  g.fillStyle = "#fbfffe"; g.fillRect(0, 0, 1024, 1024);
  const s = 256;
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const gr = g.createLinearGradient(i * s, j * s, i * s + s, j * s + s); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#e4f0ee");
    g.fillStyle = gr; g.fillRect(i * s + 5, j * s + 5, s - 10, s - 10);
    g.fillStyle = "rgba(255,255,255,0.8)"; g.fillRect(i * s + 8, j * s + 8, s - 16, 6);
  }
  g.fillStyle = "rgba(120,160,150,0.7)"; for (let i = 0; i <= 4; i++) { g.fillRect(i * s - 3, 0, 6, 1024); g.fillRect(0, i * s - 3, 1024, 6); }
  for (let i = 0; i < 16; i++) blot(g, r() * 1024, r() * 1024, 40 + r() * 100, "120,170,160", 0.06, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 6000, 0.025);
});
export const labMintTex = () => ctex("drLabMint", 512, 512, (g, r) => {
  g.fillStyle = "#a8e0c8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 24; i++) blot(g, r() * 512, r() * 512, 50 + r() * 110, r() < 0.5 ? "220,255,240" : "120,190,165", 0.18, 512, 512);
  paper(g, 512, 512, r, 5000);
});
/** lab floor: pale blue-grey vinyl tiles with a sheen (1.2 m tile = 4 x 4) */
export const labFloorTex = () => ctex("drLabFloor", 1024, 1024, (g, r) => {
  const s = 256;
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = (i + j) % 2 ? "#d2dde4" : "#c4d2dc"; g.fillRect(i * s, j * s, s, s);
    for (let k = 0; k < 4; k++) blot(g, i * s + r() * s, j * s + r() * s, 30 + r() * 60, "255,255,255", 0.14, 1024, 1024); }
  g.fillStyle = "rgba(60,90,110,0.6)"; for (let i = 0; i <= 4; i++) { g.fillRect(i * s - 2, 0, 4, 1024); g.fillRect(0, i * s - 2, 1024, 4); }
  noise(g, 0, 0, 1024, 1024, r, 8000, 0.03);
});
/** a test LANE runway (0.8 x 3.0 m; v 0 = the far end / pedestal, v 1 = START): coloured track, a lane letter at the start,
 *  a START line, distance ticks every 0.5 m, rubbery speckle, scuffs. */
export const laneTex = (kind: "A" | "B") => ctex("drLane" + kind, 512, 1920, (g, r) => {
  const W = 512, H = 1920, col = kind === "A" ? "#58c08a" : "#f08a58", dk = kind === "A" ? "#2f8a58" : "#c25a2a", lt = kind === "A" ? "#9ae8b8" : "#ffc29a";
  g.fillStyle = col; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 400; i++) { g.fillStyle = r() < 0.5 ? dk : lt; g.globalAlpha = 0.18; g.beginPath(); g.arc(r() * W, r() * H, 1 + r() * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  for (let i = 0; i < 30; i++) blot(g, r() * W, r() * H, 30 + r() * 80, "255,255,255", 0.1, W, H);
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 14, H); g.fillRect(W - 14, 0, 14, H);                       // the lane lines
  const per = H / 3;                                                                                      // 3 m long: per = px / metre
  for (let m = 0; m <= 6; m++) { const y = H - m * per * 0.5; g.fillStyle = "rgba(255,255,255,0.92)"; g.fillRect(m % 2 === 0 ? 40 : 90, y - 5, m % 2 === 0 ? W - 80 : W - 180, 10); }
  g.fillStyle = "#ffffff"; g.fillRect(0, H - 70, W, 30);                                                  // START
  g.save(); g.translate(W / 2, H - 150); g.scale(1, -1); otx(g, "START", 0, 0, 50, "#ffffff", dk, 0, 300); g.restore();
  otx(g, kind, W / 2, H - 330, 280, "#ffffff", dk, 18);
  g.fillStyle = "#fff4c0"; g.beginPath(); g.arc(W / 2, 90, 54, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();   // the spoon target ring
  otx(g, "SPOON", W / 2, 90, 28, "#8a2a2a", INK, 0, 90);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, W - 8, H - 8);
});
/** THE BOARD: a whiteboard (1.4 x 1.18 = 6:5): "DOORWAY EFFECT · TEST 1" + a hand-drawn door + brain + arrow diagram */
export const boardTex = () => ctex("drBoard", 2048, 1700, (g, r) => {
  const W = 2048, H = 1700;
  const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#e8f0f4"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 24; i++) blot(g, r() * W, r() * H, 80 + r() * 200, "200,215,225", 0.1, W, H);
  g.fillStyle = "rgba(120,150,170,0.3)"; g.fillRect(W / 2 - 4, 0, 8, H);                                   // the two-panel seam
  otx(g, "DOORWAY EFFECT", W / 2, 170, 190, "#243a6a", INK, 0, 1800);
  otx(g, "· TEST 1 ·", W / 2, 360, 150, "#c8402a", INK, 0, 1200);
  const marker = (pts: [number, number][], w: number, c: string) => line(g, pts, w, c);
  // a door (left): frame + panels + knob
  g.save(); g.translate(540, 1080);
  marker([[-150, 330], [-150, -330], [150, -330], [150, 330]], 22, "#243a6a"); marker([[-110, 290], [-110, -290], [110, -290], [110, 290]], 12, "#243a6a");
  marker([[-70, -240], [70, -240], [70, -80], [-70, -80], [-70, -240]], 12, "#243a6a"); marker([[-70, 20], [70, 20], [70, 220], [-70, 220], [-70, 20]], 12, "#243a6a");
  g.fillStyle = "#e8b23a"; g.beginPath(); g.arc(95, 40, 22, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.restore();
  // an arrow
  marker([[760, 1060], [1150, 1060]], 22, "#c8402a"); marker([[1080, 990], [1160, 1060], [1080, 1130]], 22, "#c8402a");
  // a brain (right) with a question mark
  g.save(); g.translate(1560, 1060);
  g.fillStyle = "#f4a0b8"; g.beginPath(); for (let k = 0; k <= 40; k++) { const a = (k / 40) * Math.PI * 2, rr = 250 + 34 * Math.sin(a * 7); g.lineTo(Math.cos(a) * rr * 1.15, Math.sin(a) * rr * 0.86); } g.closePath(); g.fill(); g.strokeStyle = "#243a6a"; g.lineWidth = 16; g.stroke();
  marker([[0, -190], [0, 190]], 12, "#b04a78"); marker([[-120, -100], [-40, -60], [-110, 10]], 10, "#b04a78"); marker([[120, -100], [40, -60], [110, 10]], 10, "#b04a78");
  otx(g, "?", 0, 40, 220, "#c8402a", "#fff", 14);
  g.restore();
  otx(g, "same distance · door vs no door", W / 2, 1560, 84, "#4a4a5a", INK, 0, 1700, "normal");
  g.strokeStyle = "#9aa8b4"; g.lineWidth = 28; g.strokeRect(14, 14, W - 28, H - 28);
  g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 6; g.strokeRect(44, 44, W - 88, H - 88);
  noise(g, 0, 0, W, H, r, 5000, 0.02);
});
/** small lab signs (2:1 / 1:1): "BRAIN FUEL" coffee machine label, "NO RUNNING", the lab clock, a safety poster */
export const labSignTex = (kind: "fuel" | "norun" | "poster" | "lanes") => ctex("drLabSign" + kind, 512, kind === "poster" ? 640 : 256, (g, r) => {
  if (kind === "fuel") { g.fillStyle = "#2a2230"; g.fillRect(0, 0, 512, 256); otx(g, "BRAIN", 256, 90, 100, "#ffd84a", INK, 0, 440); otx(g, "FUEL", 256, 190, 100, "#ff7a4a", INK, 0, 440); }
  else if (kind === "norun") { g.fillStyle = "#fff4c0"; g.fillRect(0, 0, 512, 256); g.strokeStyle = "#d8302a"; g.lineWidth = 12; g.strokeRect(8, 8, 496, 240); otx(g, "NO RUNNING", 256, 100, 70, "#d8302a", INK, 0, 440); otx(g, "(except test beans)", 256, 188, 38, "#2a2a4a", INK, 0, 440, "normal"); }
  else if (kind === "lanes") { g.fillStyle = "#243a6a"; g.fillRect(0, 0, 512, 256); otx(g, "TEST LANES", 256, 100, 70, "#ffffff", INK, 0, 440); otx(g, "A: NO DOOR   B: DOOR", 256, 190, 44, "#ffd84a", INK, 0, 460); }
  else { g.fillStyle = "#fbf6e2"; g.fillRect(0, 0, 512, 640); g.fillStyle = "#3a6ad0"; g.fillRect(0, 0, 512, 110); otx(g, "SCIENCE!", 256, 58, 64, "#fff", INK, 0, 440);
    g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(190, 200); g.lineTo(190, 330); g.lineTo(110, 500); g.quadraticCurveTo(256, 540, 400, 500); g.lineTo(322, 330); g.lineTo(322, 200); g.stroke();
    g.fillStyle = "#58c08a"; g.beginPath(); g.moveTo(140, 450); g.quadraticCurveTo(256, 490, 372, 450); g.lineTo(400, 500); g.quadraticCurveTo(256, 540, 110, 500); g.closePath(); g.fill();
    otx(g, "WASH YOUR HANDS", 256, 590, 40, "#2a2a4a", INK, 0, 440); }
  paper(g, 512, 256, r, 800);
});
/** small prop atlas helper used by the lab clock (round) */
export const labClockTex = () => ctex("drLabClock", 512, 512, (g) => {
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.strokeStyle = INK; g.lineWidth = i % 3 ? 8 : 16; g.beginPath(); g.moveTo(256 + Math.cos(a) * 205, 256 + Math.sin(a) * 205); g.lineTo(256 + Math.cos(a) * 235, 256 + Math.sin(a) * 235); g.stroke(); }
  line(g, [[256, 256], [256 + Math.cos(-0.6) * 120, 256 + Math.sin(-0.6) * 120]], 18, INK); line(g, [[256, 256], [256 + Math.cos(1.4) * 175, 256 + Math.sin(1.4) * 175]], 12, INK);
  g.strokeStyle = "#d8302a"; g.lineWidth = 6; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + Math.cos(3.4) * 200, 256 + Math.sin(3.4) * 200); g.stroke();
});

// ======================================================================== LIVING ROOM extras (shot 5)
/** a game case on the rug (2:3): "LEVEL 3" / pixel hero */
export const gameCaseTex = () => ctex("drGameCase", 384, 512, (g, r) => {
  g.fillStyle = "#243a8a"; g.fillRect(0, 0, 384, 512);
  for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? "#2f4aa8" : "#243a8a"; g.beginPath(); g.moveTo(192, 330); g.arc(192, 330, 600, (i / 12) * 6.283, ((i + 1) / 12) * 6.283); g.closePath(); g.fill(); }
  otx(g, "DOOR", 192, 90, 90, "#ffd84a", INK, 12, 330); otx(g, "QUEST", 192, 180, 90, "#ff7a4a", INK, 12, 330);
  g.fillStyle = "#a0602a"; g.fillRect(142, 240, 100, 170); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(142, 240, 100, 170); g.fillStyle = "#ffd84a"; g.beginPath(); g.arc(222, 330, 9, 0, 7); g.fill();
  otx(g, "LEVEL 3", 192, 460, 54, "#fff", INK, 8, 330);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 376, 504);
});
/** a "LEVEL 3" sticky note (1:1) */
export const levelNoteTex = () => ctex("drLevelNote", 256, 256, (g, r) => {
  g.fillStyle = "#7ae8a8"; g.fillRect(0, 0, 256, 256); otx(g, "LEVEL", 128, 90, 66, "#243a6a", INK, 0, 220); otx(g, "3!!", 128, 170, 90, "#d8302a", INK, 0, 220);
  paper(g, 256, 256, r, 600);
});
/** the milk-and-cereal bowl top (1:1): milk with floating cereal O's, a sad empty spot */
export const bowlTopTex = () => ctex("drBowlTop", 512, 512, (g, r) => {
  g.fillStyle = "#f4f0e4"; g.beginPath(); g.arc(256, 256, 256, 0, 7); g.fill();
  const gr = g.createRadialGradient(240, 230, 20, 256, 256, 250); gr.addColorStop(0, "#fffdf4"); gr.addColorStop(1, "#e4dcc4"); g.fillStyle = gr; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill();
  for (let i = 0; i < 34; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 200, x = 256 + Math.cos(a) * d, y = 256 + Math.sin(a) * d;
    g.strokeStyle = "#c8863a"; g.lineWidth = 16; g.beginPath(); g.arc(x, y, 18, 0, 7); g.stroke(); g.strokeStyle = "#e8b05a"; g.lineWidth = 9; g.beginPath(); g.arc(x - 1, y - 1, 18, 0, 7); g.stroke(); }
});
/** gingham (red / cream check) for the kitchen curtains (0.25 m tile) */
export const ginghamT = () => ctex("drGingham", 256, 256, (g) => {
  g.fillStyle = "#fbf2dc"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(216,48,42,0.55)"; for (let i = 0; i < 4; i++) { g.fillRect(i * 64, 0, 32, 256); g.fillRect(0, i * 64, 256, 32); }
});
export { star };
export const clampT = (t: THREE.Texture) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.ClampToEdgeWrapping; c.needsUpdate = true; return c; };
