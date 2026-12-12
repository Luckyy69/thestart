// OWNER: agent a (sets). Hand-painted canvas textures (copied from "Home Smell" sets_smtex, + the "Foot Six" brain fold plaster, attic boards, the cartoon sun),
//   THE LIVING ROOM: cream sprig wallpaper, book spines (blank), framed art (a sunset landscape, the cat's portrait, a vase of flowers, a
//   bean-family photo), a clock face (ticks only), porch tiles, crazy-paving path, the painted street rows seen through the window + the
//   front door (transparent sky: the world sky + the low sun show above them), the doormat.
//   THE NOSE HQ: soft bumpy pink cave plaster, the darker pink floor, a quilted backdrop panel.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { G, noise, blot, rrect } from "./sets_kit";

const INK = "#241726";
const TAU = Math.PI * 2;
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); };
const rgb = (h: string) => { const c = new THREE.Color(h); return `${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)}`; };

// ======================================================================== THE LIVING ROOM
/** warm cream wallpaper (1 tile = 0.5 m): soft twin pin-stripes + a tiny rose sprig per stripe; calm at phone size */
export const wallpaperTex = () => ctex("smTWallpaper", 512, 512, (g, r) => {
  g.fillStyle = "#f7e3c8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26; i++) blot(g, r() * 512, r() * 512, 60 + r() * 140, r() < 0.5 ? "255,244,226" : "226,196,160", 0.16, 512, 512);
  for (let k = 0; k < 4; k++) {
    const x = k * 128 + 64;
    g.fillStyle = "rgba(236,196,160,0.38)"; g.fillRect(x - 22, 0, 4, 512); g.fillRect(x + 18, 0, 4, 512);
    for (let j = 0; j < 2; j++) {
      const y = j * 256 + (k % 2 ? 128 : 0) + 64;
      g.save(); g.translate(x, y); g.rotate(-0.3);
      g.strokeStyle = "rgba(150,170,110,0.45)"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 18); g.quadraticCurveTo(4, 0, 0, -14); g.stroke();
      g.fillStyle = "rgba(150,170,110,0.4)"; ell(g, -6, 4, 6, 3, 0.6); g.fill(); ell(g, 6, -2, 6, 3, -0.6); g.fill();
      g.fillStyle = "rgba(226,132,120,0.55)"; ell(g, 0, -16, 7, 6); g.fill();
      g.fillStyle = "rgba(255,210,190,0.6)"; ell(g, -1.5, -17.5, 3, 2.4); g.fill();
      g.restore();
    }
  }
  noise(g, 0, 0, 512, 512, r, 5000, 0.025);
});
/** book spines (blank: bands only, no titles), transparent above the books */
export const spinesTex = (seed: number) => ctex("smTSpines" + seed, 1024, 256, (g, r) => {
  g.clearRect(0, 0, 1024, 256);
  const cols = ["#c8503a", "#3a6ab8", "#e8b23a", "#4a9a6a", "#8a4a8a", "#e07a4a", "#2e8a8a", "#d8d0b8", "#a8303a", "#5a7ad8"];
  let x = 4;
  while (x < 1000) {
    const w = 26 + r() * 30, h = 150 + r() * 96, c = cols[Math.floor(r() * cols.length)], lean = r() < 0.08;
    if (r() < 0.06) { x += 10 + r() * 20; continue; }
    g.save(); if (lean) { g.translate(x, 256); g.rotate(-0.12); g.translate(-x, -256); }
    g.fillStyle = c; rrect(g, x, 256 - h, w - 3, h, 4); g.fill();
    g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
    g.fillStyle = "rgba(255,240,200,0.75)"; g.fillRect(x + 4, 256 - h + 12, w - 11, 5); g.fillRect(x + 4, 256 - 22, w - 11, 5);
    g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(x + 4, 256 - h + 4, 4, h - 8);
    g.restore();
    x += w;
  }
});
/** framed art: k 0 = a sunset landscape, 1 = the cat's portrait, 2 = a vase of flowers, 3 = a little bean family (all wordless) */
export const artTex = (k: 0 | 1 | 2 | 3) => ctex("smTArt" + k, 256, 320, (g, r) => {
  const W = 256, H = 320;
  if (k === 0) {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#7a90d8"); gr.addColorStop(0.45, "#ffb87a"); gr.addColorStop(0.62, "#ffd890"); gr.addColorStop(1, "#ffd890");
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = "#fff0b0"; ell(g, 150, 170, 34, 34); g.fill();
    g.fillStyle = "#6aa84a"; g.beginPath(); g.moveTo(0, 210); g.quadraticCurveTo(70, 150, 150, 205); g.quadraticCurveTo(210, 240, 256, 200); g.lineTo(256, 320); g.lineTo(0, 320); g.fill();
    g.fillStyle = "#4a8a3a"; g.beginPath(); g.moveTo(0, 260); g.quadraticCurveTo(120, 210, 256, 270); g.lineTo(256, 320); g.lineTo(0, 320); g.fill();
    g.fillStyle = "#3a2a2a"; g.fillRect(56, 190, 6, 40); g.fillStyle = "#3e7a34"; ell(g, 59, 182, 22, 26); g.fill();
  } else if (k === 1) {
    g.fillStyle = "#f4c8b8"; g.fillRect(0, 0, W, H);
    blot(g, 128, 150, 140, "255,230,210", 0.8, W * 4, H * 4);
    g.fillStyle = "#8a8ea8"; g.strokeStyle = INK; g.lineWidth = 6;
    g.beginPath(); g.moveTo(62, 120); g.lineTo(78, 50); g.lineTo(112, 100); g.lineTo(144, 100); g.lineTo(178, 50); g.lineTo(194, 120); g.closePath(); g.fill(); g.stroke();
    ell(g, 128, 160, 80, 70); g.fill(); g.stroke();
    g.fillStyle = "#f8f4ec"; ell(g, 128, 190, 38, 30); g.fill();
    g.fillStyle = INK; g.beginPath(); g.moveTo(88, 150); g.quadraticCurveTo(102, 140, 116, 150); g.lineWidth = 6; g.stroke();
    g.beginPath(); g.moveTo(140, 150); g.quadraticCurveTo(154, 140, 168, 150); g.stroke();
    g.fillStyle = "#e88aa0"; ell(g, 128, 172, 8, 6); g.fill();
    g.fillStyle = "#6a4aa8"; g.fillRect(70, 236, 116, 20); g.fillStyle = "#ffd23a"; ell(g, 128, 246, 12, 12); g.fill();
  } else if (k === 2) {
    g.fillStyle = "#cfe0f0"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#e8d8b8"; g.fillRect(0, 240, W, 80);
    g.strokeStyle = "#3e8a3a"; g.lineWidth = 5; for (const a of [-0.5, -0.2, 0.1, 0.4]) { g.beginPath(); g.moveTo(128, 240); g.quadraticCurveTo(128 + a * 60, 170, 128 + a * 140, 110 + Math.abs(a) * 40); g.stroke(); }
    const fl = (x: number, y: number, c: string) => { g.fillStyle = c; for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; ell(g, x + Math.cos(a) * 14, y + Math.sin(a) * 14, 10, 10); g.fill(); } g.fillStyle = "#ffd23a"; ell(g, x, y, 9, 9); g.fill(); };
    fl(58, 122, "#ff7a8a"); fl(110, 96, "#fffaf0"); fl(152, 112, "#ff9a4a"); fl(196, 128, "#c88aff"); fl(132, 150, "#fffaf0");
    g.fillStyle = "#3a8ad8"; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(100, 220); g.quadraticCurveTo(90, 290, 128, 292); g.quadraticCurveTo(166, 290, 156, 220); g.closePath(); g.fill(); g.stroke();
  } else {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#a8d8f8"); gr.addColorStop(1, "#e8f4ff"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = "#7cc04a"; g.fillRect(0, 250, W, 70);
    const bean = (x: number, y: number, s: number, shirt: string) => {
      g.strokeStyle = INK; g.lineWidth = 4;
      g.fillStyle = shirt; rrect(g, x - 22 * s, y, 44 * s, 60 * s, 14 * s); g.fill(); g.stroke();
      g.fillStyle = "#ffcfa6"; ell(g, x, y - 26 * s, 26 * s, 30 * s); g.fill(); g.stroke();
      g.fillStyle = INK; ell(g, x - 8 * s, y - 30 * s, 3 * s, 4 * s); g.fill(); ell(g, x + 8 * s, y - 30 * s, 3 * s, 4 * s); g.fill();
      g.beginPath(); g.arc(x, y - 20 * s, 8 * s, 0.2, Math.PI - 0.2); g.stroke();
    };
    bean(70, 170, 1.15, "#e0303a"); bean(186, 172, 1.1, "#3a6ad8"); bean(128, 210, 0.75, "#ffb83a");
  }
  noise(g, 0, 0, W, H, r, 1800, 0.03);
});
/** a wall-clock face: cream dial, 12 tick marks (NO numbers), two hands (ten past ten) */
export const clockTex = () => ctex("smTClock", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#fff8e8"; ell(g, 128, 128, 120, 120); g.fill();
  const gr = g.createRadialGradient(128, 110, 10, 128, 128, 124); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(200,160,120,0.35)"); g.fillStyle = gr; g.fill();
  g.strokeStyle = INK; g.lineCap = "round";
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, L = i % 3 ? 10 : 20; g.lineWidth = i % 3 ? 5 : 9; g.beginPath(); g.moveTo(128 + Math.cos(a) * (104 - L), 128 + Math.sin(a) * (104 - L)); g.lineTo(128 + Math.cos(a) * 104, 128 + Math.sin(a) * 104); g.stroke(); }
  const hand = (a: number, L: number, w: number) => { g.lineWidth = w; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(a) * L, 128 - Math.cos(a) * L); g.stroke(); };
  hand((10.2 / 12) * TAU, 58, 10); hand((2 / 12) * TAU, 84, 7);
  g.fillStyle = "#e0303a"; ell(g, 128, 128, 9, 9); g.fill();
});
/** porch floor: big warm terracotta + cream quarry tiles in a chequer (1 tile = 0.6 m: 2 x 2 tiles) */
export const porchTex = () => ctex("smTPorch", 512, 512, (g, r) => {
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    g.fillStyle = (i + j) % 2 ? "#e8d6b8" : "#c8704a"; g.fillRect(i * 256, j * 256, 256, 256);
    blot(g, i * 256 + 128, j * 256 + 128, 140, (i + j) % 2 ? "255,240,220" : "220,130,90", 0.35, 4096, 4096);
  }
  g.strokeStyle = "rgba(90,60,50,0.6)"; g.lineWidth = 8; for (const p of [0, 256, 512]) { g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 512); g.stroke(); g.beginPath(); g.moveTo(0, p); g.lineTo(512, p); g.stroke(); }
  noise(g, 0, 0, 512, 512, r, 4000, 0.04);
});
/** the front path: warm crazy-paving stones in mortar (1 tile = 1.2 m) */
export const pavingTex = () => ctex("smTPaving", 512, 512, (g, r) => {
  g.fillStyle = "#9a8a78"; g.fillRect(0, 0, 512, 512);
  const pts: [number, number][] = []; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) pts.push([i * 102 + 20 + r() * 60, j * 102 + 20 + r() * 60]);
  for (const [x, y] of pts) for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) {
    const c = ["#e8d8c0", "#d8c4a8", "#f0e0c8", "#cdb89a"][Math.floor(r() * 4)];
    g.fillStyle = c; g.beginPath();
    const n = 6; for (let k = 0; k < n; k++) { const a = (k / n) * TAU + r() * 0.4, rr = 34 + r() * 14; const px = x + ox + Math.cos(a) * rr, py = y + oy + Math.sin(a) * rr; if (k) g.lineTo(px, py); else g.moveTo(px, py); }
    g.closePath(); g.fill();
  }
  noise(g, 0, 0, 512, 512, r, 4000, 0.04);
});
/** a plain doormat (coir: woven texture + a darker border, no words) */
export const matTex = () => ctex("smTMat", 512, 320, (g, r) => {
  g.fillStyle = "#8a5a32"; g.fillRect(0, 0, 512, 320);
  g.fillStyle = "#c89a5a"; g.fillRect(26, 26, 460, 268);
  for (let y = 26; y < 294; y += 8) for (let x = 26; x < 486; x += 8) { g.fillStyle = (x + y) % 16 ? "rgba(255,230,180,0.18)" : "rgba(90,50,20,0.15)"; g.fillRect(x, y, 6, 6); }
  noise(g, 0, 0, 512, 320, r, 3000, 0.05);
});
/** a ROW OF HOUSES across the street / the back gardens at golden hour, BACKLIT (fronts in cool violet shade, warm rims on the roofs),
 *  hazy (lighter + bluer with distance), with round trees between; TRANSPARENT above the roofs (the world sky + sun show there) */
export const streetTex = (kind: "back" | "front") => ctex("smTStreet" + kind, 2048, 768, (g) => {
  const W = 2048, H = 768, r = (() => { let s = kind === "back" ? 77 : 91; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
  g.clearRect(0, 0, W, H);
  // far layer: hazy rooftops + trees (pale lilac)
  const layer = (base: number, hMin: number, hMax: number, wall: string[], roof: string[], tree: string, rim: string, ink: number, wins: boolean) => {
    let x = -60 + r() * 60, i = 0;
    while (x < W + 40) {
      if (r() < 0.28) { // a round tree
        const R = 60 + r() * 50, cy = base - hMin * 0.55 - R * 0.4;
        g.fillStyle = tree; g.strokeStyle = `rgba(36,23,38,${ink})`; g.lineWidth = 5;
        for (const [dx, dy, s] of [[0, -R * 0.5, 0.75], [-R * 0.55, 0, 0.62], [R * 0.55, 0, 0.62], [0, R * 0.1, 0.7]]) { ell(g, x + R + dx, cy + dy, R * s, R * s); g.fill(); g.stroke(); }
        g.fillStyle = rim; ell(g, x + R - R * 0.2, cy - R * 0.95, R * 0.42, R * 0.18, -0.3); g.fill();
        g.fillStyle = `rgba(60,40,50,${ink})`; g.fillRect(x + R - 8, cy + R * 0.5, 16, H);
        x += R * 2 + 10; continue;
      }
      const w = 220 + r() * 160, h = hMin + r() * (hMax - hMin), top = base - h, k = i++ % wall.length, pk = 90 + r() * 60;
      g.fillStyle = wall[k]; g.strokeStyle = `rgba(36,23,38,${ink})`; g.lineWidth = 6;
      g.fillRect(x, top, w, H - top); g.strokeRect(x, top, w, H - top);
      // the roof: a gable (or a hip) + a chimney
      g.fillStyle = roof[k]; g.beginPath(); g.moveTo(x - 18, top + 2); g.lineTo(x + w * 0.5, top - pk); g.lineTo(x + w + 18, top + 2); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = rim; g.lineWidth = 7; g.beginPath(); g.moveTo(x - 10, top - 4); g.lineTo(x + w * 0.5, top - pk - 3); g.stroke();
      if (r() < 0.75) { const cx = x + w * (0.62 + r() * 0.18), ch = top - pk * 0.55; g.fillStyle = roof[(k + 1) % roof.length]; g.fillRect(cx, ch - 50, 34, 70); g.strokeStyle = `rgba(36,23,38,${ink})`; g.lineWidth = 5; g.strokeRect(cx, ch - 50, 34, 70); g.fillStyle = rim; g.fillRect(cx, ch - 56, 34, 8); }
      if (wins) for (let j = 0; j < 2; j++) for (let q = 0; q < 2; q++) {
        const wx = x + w * (0.2 + q * 0.42), wy = top + 34 + j * 104;
        if (wy + 70 > H) continue;
        g.fillStyle = "#8aa0d0"; g.fillRect(wx, wy, 54, 66); g.strokeStyle = `rgba(36,23,38,${ink})`; g.lineWidth = 4; g.strokeRect(wx, wy, 54, 66);
        g.fillStyle = "rgba(255,226,190,0.55)"; g.fillRect(wx + 6, wy + 6, 10, 34);
        g.fillStyle = `rgba(36,23,38,${ink})`; g.fillRect(wx + 25, wy, 4, 66); g.fillRect(wx, wy + 31, 54, 4);
      }
      x += w + 24 + r() * 50;
    }
  };
  layer(520, 150, 230, ["#c0a0cc", "#b49cc8", "#c8a8cc"], ["#a080b4", "#9478ac", "#a884b4"], "#98a8b8", "rgba(255,214,170,0.7)", 0.35, false);
  layer(H - 20, 260, 360, ["#a07ab8", "#8a7ab8", "#b07aa8", "#8890c0"], ["#6a4a8a", "#5a4a86", "#7a4a80", "#5e5490"], "#5a9a6a", "rgba(255,196,130,0.95)", 0.8, true);
  // a soft warm haze band low (the golden air between the streets)
  const hz = g.createLinearGradient(0, H * 0.45, 0, H); hz.addColorStop(0, "rgba(255,214,170,0)"); hz.addColorStop(1, "rgba(255,214,170,0.22)");
  g.globalCompositeOperation = "source-atop"; g.fillStyle = hz; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "source-over";
});

// ======================================================================== THE NOSE HQ
/** soft pink cave plaster (1 tile = 1.2 m): rosy mottling + small soft round bumps (a friendly cartoon cave, never fleshy / wet) */
export const caveTex = () => ctex("smTCave", 1024, 1024, (g, r) => {
  g.fillStyle = "#f4aab4"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 46; i++) blot(g, r() * 1024, r() * 1024, 90 + r() * 220, r() < 0.5 ? "255,206,210" : "214,120,146", 0.22, 1024, 1024);
  for (let i = 0; i < 70; i++) {
    const x = r() * 1024, y = r() * 1024, s = 14 + r() * 26;
    blot(g, x + s * 0.25, y + s * 0.3, s, "200,100,128", 0.22, 1024, 1024);
    blot(g, x - s * 0.2, y - s * 0.25, s * 0.8, "255,222,226", 0.35, 1024, 1024);
  }
  noise(g, 0, 0, 1024, 1024, r, 9000, 0.025);
});
/** the HQ floor: a deeper dusty pink with soft swirls (1 tile = 1.5 m) */
export const caveFloorTex = () => ctex("smTCaveFloor", 1024, 1024, (g, r) => {
  g.fillStyle = "#d88a98"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 40; i++) blot(g, r() * 1024, r() * 1024, 80 + r() * 200, r() < 0.5 ? "240,170,180" : "176,96,116", 0.25, 1024, 1024);
  for (let i = 0; i < 40; i++) { const x = r() * 1024, y = r() * 1024; g.strokeStyle = "rgba(255,220,226,0.18)"; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 20 + r() * 40, r() * 6, r() * 6 + 2); g.stroke(); }
  noise(g, 0, 0, 1024, 1024, r, 8000, 0.03);
});
/** the news backdrop panel: a quilted plum fabric with soft diamond tufts (1 tile = 0.5 m) */
export const quiltTex = () => ctex("smTQuilt", 512, 512, (g, r) => {
  g.fillStyle = "#8a4a8a"; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
    const x = i * 256 - (j % 2) * 128, y = j * 256 - 128;
    for (const ox of [0, 512]) { const gr = g.createRadialGradient(x + ox + 128, y + 128, 10, x + ox + 128, y + 128, 150); gr.addColorStop(0, "rgba(220,150,210,0.55)"); gr.addColorStop(1, "rgba(80,30,80,0.35)"); g.fillStyle = gr; g.beginPath(); g.moveTo(x + ox + 128, y); g.lineTo(x + ox + 256, y + 128); g.lineTo(x + ox + 128, y + 256); g.lineTo(x + ox, y + 128); g.closePath(); g.fill(); }
  }
  g.fillStyle = "#ffd8f0"; for (let j = 0; j <= 4; j++) for (let i = 0; i <= 4; i++) { const x = i * 128, y = j * 128 + (i % 2) * 0; if ((i + j) % 2) continue; ell(g, x, y, 6, 6); g.fill(); }
  noise(g, 0, 0, 512, 512, r, 3000, 0.03);
});
void rgb;

// ======================================================================== "Foot Six": THE BRAIN ATTIC (agent a)
/** soft pink attic plaster with gentle PAINTED brain-fold swirls (1 tile = 1.4 m): rounded meandering grooves in a deeper rose with a light
 *  highlight beside each (cute, calm at phone size, never anatomical, nothing wet) */
export const foldTex = () => ctex("sxTFold", 1024, 1024, (g, r) => {
  g.fillStyle = "#f6b4c6"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 30; i++) blot(g, r() * 1024, r() * 1024, 120 + r() * 260, r() < 0.5 ? "255,214,224" : "232,150,176", 0.14, 1024, 1024);
  // the swirls: wandering rounded worm-free curves (wide, soft strokes; each a gentle S / U bend)
  const curve = (x: number, y: number, n: number, ang: number) => {
    const pts: [number, number][] = [[x, y]];
    let a = ang;
    for (let k = 0; k < n; k++) { a += (r() - 0.5) * 1.6; x += Math.cos(a) * 110; y += Math.sin(a) * 110; pts.push([x, y]); }
    return pts;
  };
  const strokeP = (pts: [number, number][], col: string, w: number, dx = 0, dy = 0) => {
    g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(pts[0][0] + dx, pts[0][1] + dy);
    for (let k = 1; k < pts.length - 1; k++) { const mx = (pts[k][0] + pts[k + 1][0]) / 2, my = (pts[k][1] + pts[k + 1][1]) / 2; g.quadraticCurveTo(pts[k][0] + dx, pts[k][1] + dy, mx + dx, my + dy); }
    g.stroke();
  };
  for (let i = 0; i < 14; i++) {
    const pts = curve(r() * 1024, r() * 1024, 3 + Math.floor(r() * 3), r() * TAU);
    for (const ox of [-1024, 0, 1024]) for (const oy of [-1024, 0, 1024]) {
      strokeP(pts, "rgba(255,226,234,0.3)", 30, ox - 6, oy - 7);
      strokeP(pts, "rgba(222,130,160,0.26)", 22, ox, oy);
    }
  }
  noise(g, 0, 0, 1024, 1024, r, 9000, 0.02);
});
/** the attic floor: wide rosy-pink painted boards (1 tile = 1 m) */
export const attFloorTex = () => ctex("sxTAttFloor", 1024, 1024, (g, r) => {
  g.fillStyle = "#c86a8a"; g.fillRect(0, 0, 1024, 1024);
  const n = 5, h = 1024 / n;
  for (let i = 0; i < n; i++) {
    const x = i * h, sh = (r() - 0.5) * 0.16;
    g.fillStyle = sh > 0 ? `rgba(240,150,180,${sh * 2.5})` : `rgba(140,60,96,${-sh * 2.5})`; g.fillRect(x, 0, h, 1024);
    for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? "150,70,100" : "236,150,176"},${0.1 + 0.12 * r()})`; g.lineWidth = 2 + 3 * r(); const xx = x + 10 + (h - 20) * r(); g.beginPath(); g.moveTo(xx, 0); for (let y = 0; y <= 1024; y += 64) g.lineTo(xx + 4 * Math.sin(y / 90 + k), y); g.stroke(); }
    g.fillStyle = "rgba(110,40,72,0.75)"; g.fillRect(x, 0, 4, 1024);
    const j = (i % 2 ? 0.3 : 0.8) * 1024 + (r() - 0.5) * 120; g.fillRect(x, j, h, 4);
  }
});
/** THE VISIBLE SUN (room window + brain eye): a READABLE cartoon sun: a hot pale-yellow core, a crisp warm-orange rim, a soft warm halo
 *  (transparent outside) */
export const sunTex = () => ctex("sxTSun", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const h = g.createRadialGradient(256, 256, 60, 256, 256, 256);
  h.addColorStop(0, "rgba(255,190,110,0.75)"); h.addColorStop(0.35, "rgba(255,170,90,0.35)"); h.addColorStop(1, "rgba(255,150,80,0)");
  g.fillStyle = h; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffb43c"; g.beginPath(); g.arc(256, 256, 92, 0, TAU); g.fill();
  const c = g.createRadialGradient(240, 240, 0, 256, 256, 80);
  c.addColorStop(0, "#fffef2"); c.addColorStop(0.7, "#fff3b0"); c.addColorStop(1, "#ffe070");
  g.fillStyle = c; g.beginPath(); g.arc(256, 256, 80, 0, TAU); g.fill();
});
