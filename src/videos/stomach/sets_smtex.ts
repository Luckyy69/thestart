// OWNER: agent a (sets). "Stomach Eats Itself" painted canvas textures (cached by key "smT...", <= 1024, deterministic, NO words):
//   STOMACH: soft pink plaster (mottled), the warm checked floor, the cream-pink rim tiles, the dusty-rose bricks, the walkway steel tread
//            plate, the sunny-yellow + plum hazard stripe, the porthole's soft pink glow, a wordless round wall dial, the ceiling plaster.
//   PARK   : the hilltop grass (soft clover + tuft dabs), the far fields patchwork.
// v 0 = top of the canvas.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { SM_PAL } from "./story";

type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const INK = "rgba(36,23,38,0.85)";
const blob = (g: G, x: number, y: number, r: number, col: string, a: number) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, col.replace("A", String(a))); gr.addColorStop(1, col.replace("A", "0"));
  g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
};
/** soft mottling that tiles (blobs wrapped round the edges) */
const mottle = (g: G, S: number, r: () => number, n: number, rad: [number, number], light: string, dark: string, a: number) => {
  for (let i = 0; i < n; i++) {
    const x = r() * S, y = r() * S, rr = rad[0] + r() * (rad[1] - rad[0]), c = r() > 0.5 ? light : dark;
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) if (x + dx > -rr && x + dx < S + rr && y + dy > -rr && y + dy < S + rr) blob(g, x + dx, y + dy, rr, c, a);
  }
};
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};

// ============================================================ THE STOMACH
/** soft pink plaster, 1024 px = 2 m (tileable) */
export const plasterTex = (key = "wall", base: string = SM_PAL.smWall) => ctex("smTPlaster" + key + base, 1024, 1024, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
  mottle(g, 1024, r, 40, [90, 260], "rgba(255,236,240,A)", "rgba(200,110,140,A)", 0.16);
  mottle(g, 1024, r, 160, [8, 26], "rgba(255,245,248,A)", "rgba(190,100,130,A)", 0.12);
});
/** the warm checked floor: 2 x 2 squares of 0.5 m per 1024 px (= 1 m), soft rounded grout, mottled */
export const floorTex = () => ctex("smTFloor", 1024, 1024, (g, r) => {
  g.fillStyle = "#f3d6d4"; g.fillRect(0, 0, 1024, 1024);
  const A = ["#c98c96", "#ecc6c2"];
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    g.fillStyle = A[(i + j) % 2]; rr(g, i * 512 + 7, j * 512 + 7, 498, 498, 34); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.28)"; g.lineWidth = 10; rr(g, i * 512 + 22, j * 512 + 22, 468, 468, 26); g.stroke();
  }
  mottle(g, 1024, r, 50, [40, 140], "rgba(255,240,236,A)", "rgba(120,60,80,A)", 0.1);
  g.strokeStyle = "rgba(120,60,80,0.35)"; g.lineWidth = 3;
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { rr(g, i * 512 + 7, j * 512 + 7, 498, 498, 34); g.stroke(); }
});
/** the pool rim tiles: cream-pink, 4 x 4 rounded tiles per 1024 px (= 0.6 m) */
export const rimTex = () => ctex("smTRim", 1024, 1024, (g, r) => {
  g.fillStyle = "#f2c4c8"; g.fillRect(0, 0, 1024, 1024);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const v = r() * 0.06;
    g.fillStyle = `rgb(${255 - v * 120},${222 - v * 160},${224 - v * 150})`; rr(g, i * 256 + 9, j * 256 + 9, 238, 238, 30); g.fill();
    g.fillStyle = "rgba(255,255,255,0.35)"; rr(g, i * 256 + 26, j * 256 + 22, 120, 26, 12); g.fill();
  }
  g.strokeStyle = "rgba(160,90,110,0.45)"; g.lineWidth = 3;
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { rr(g, i * 256 + 9, j * 256 + 9, 238, 238, 30); g.stroke(); }
});
/** dusty-rose bricks with cream mortar: 1024 px = 1.2 m wide, 8 courses */
export const brickTex = () => ctex("smTBrick", 1024, 1024, (g, r) => {
  g.fillStyle = "#f6e2d8"; g.fillRect(0, 0, 1024, 1024);
  const H = 128, W = 256;
  for (let row = 0; row < 8; row++) for (let i = -1; i < 5; i++) {
    const x = i * W + (row % 2 ? W / 2 : 0), v = r();
    g.fillStyle = v < 0.33 ? SM_PAL.brick : v < 0.66 ? "#e09a96" : "#cc7e82";
    rr(g, x + 8, row * H + 8, W - 16, H - 16, 22); g.fill();
    g.fillStyle = "rgba(255,230,225,0.3)"; rr(g, x + 22, row * H + 18, W * 0.45, 16, 8); g.fill();
    g.strokeStyle = "rgba(110,50,60,0.4)"; g.lineWidth = 3; rr(g, x + 8, row * H + 8, W - 16, H - 16, 22); g.stroke();
  }
});
/** the walkway steel tread plate: 1024 px = 1 m, soft lilac-steel, raised diamond lozenges, rivets at the panel seams */
export const treadTex = () => ctex("smTTread", 1024, 1024, (g, r) => {
  g.fillStyle = "#c9c6d6"; g.fillRect(0, 0, 1024, 1024);
  mottle(g, 1024, r, 30, [60, 160], "rgba(240,240,250,A)", "rgba(110,100,130,A)", 0.12);
  for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
    const x = i * 64 + 32, y = j * 64 + 32, a = (i + j) % 2 ? 0.6 : -0.6;
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = "rgba(255,255,255,0.45)"; rr(g, -18, -5, 36, 10, 5); g.fill();
    g.fillStyle = "rgba(90,80,110,0.35)"; rr(g, -18, 1, 36, 5, 3); g.fill();
    g.restore();
  }
  g.strokeStyle = "rgba(80,70,100,0.55)"; g.lineWidth = 5; g.strokeRect(2, 2, 1020, 1020);
  for (let k = 0; k < 8; k++) for (const [x, y] of [[24 + k * 128, 24], [24 + k * 128, 1000], [24, 24 + k * 128], [1000, 24 + k * 128]]) {
    g.fillStyle = "#8a86a0"; g.beginPath(); g.arc(x, y, 10, 0, TAU); g.fill();
    g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(x - 3, y - 3, 4, 0, TAU); g.fill();
  }
});
/** sunny-yellow + plum diagonal hazard stripes: 512 x 128 px (u: 4 stripes) */
export const hazTex = () => ctex("smTHaz", 512, 128, (g) => {
  g.fillStyle = SM_PAL.hazard; g.fillRect(0, 0, 512, 128);
  g.fillStyle = SM_PAL.hazardDk;
  for (let i = -2; i < 6; i++) { g.beginPath(); g.moveTo(i * 128, 128); g.lineTo(i * 128 + 64, 128); g.lineTo(i * 128 + 192, 0); g.lineTo(i * 128 + 128, 0); g.closePath(); g.fill(); }
  g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(0, 8, 512, 10);
});
/** the porthole's glass: a soft pink-peach glow (brighter centre, a gentle curved glint), no view */
export const portTex = () => ctex("smTPort", 512, 512, (g) => {
  const gr = g.createRadialGradient(230, 220, 10, 256, 256, 256);
  gr.addColorStop(0, "#fff4ee"); gr.addColorStop(0.45, "#ffd0d8"); gr.addColorStop(1, "#f29ab4");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 22; g.lineCap = "round";
  g.beginPath(); g.arc(256, 256, 170, Math.PI * 1.08, Math.PI * 1.42); g.stroke();
  g.lineWidth = 12; g.beginPath(); g.arc(256, 256, 130, Math.PI * 1.12, Math.PI * 1.3); g.stroke();
});
/** a WORDLESS round wall dial: cream face, ink ticks, a green -> red arc, a plum needle (variant = needle angle) */
export const dialTex = (variant: number) => ctex("smTDial" + variant, 512, 512, (g) => {
  g.fillStyle = SM_PAL.gaugeFace; g.beginPath(); g.arc(256, 256, 250, 0, TAU); g.fill();
  g.lineCap = "round";
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  g.lineWidth = 34; g.strokeStyle = SM_PAL.gaugeGreen; g.beginPath(); g.arc(256, 256, 180, a0, a0 + (a1 - a0) * 0.6); g.stroke();
  g.strokeStyle = SM_PAL.hazard; g.beginPath(); g.arc(256, 256, 180, a0 + (a1 - a0) * 0.62, a0 + (a1 - a0) * 0.8); g.stroke();
  g.strokeStyle = SM_PAL.gaugeRed; g.beginPath(); g.arc(256, 256, 180, a0 + (a1 - a0) * 0.82, a1); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 9;
  for (let i = 0; i <= 10; i++) { const a = a0 + ((a1 - a0) * i) / 10, c = Math.cos(a), s = Math.sin(a); g.beginPath(); g.moveTo(256 + c * 140, 256 + s * 140); g.lineTo(256 + c * (i % 5 ? 118 : 100), 256 + s * (i % 5 ? 118 : 100)); g.stroke(); }
  const na = a0 + (a1 - a0) * (0.25 + 0.2 * variant);
  g.strokeStyle = SM_PAL.needle; g.lineWidth = 16; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + Math.cos(na) * 160, 256 + Math.sin(na) * 160); g.stroke();
  g.fillStyle = SM_PAL.brass; g.beginPath(); g.arc(256, 256, 30, 0, TAU); g.fill();
  g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 250, 0, TAU); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = 14; g.beginPath(); g.arc(256, 256, 215, Math.PI * 1.1, Math.PI * 1.4); g.stroke();
});
/** the porthole's simple flat colour fill for its brass ring (a little painted shine) */
export const brassTex = () => ctex("smTBrass", 256, 256, (g, r) => {
  g.fillStyle = SM_PAL.brass; g.fillRect(0, 0, 256, 256);
  mottle(g, 256, r, 20, [20, 60], "rgba(255,240,170,A)", "rgba(140,100,30,A)", 0.3);
});

// ============================================================ THE PARK
/** the hilltop grass: 1024 px = 2 m: soft painted blotches + short tuft dabs + clover dots (no flowers: daisies are props') */
export const lawnTex = () => ctex("smTLawn", 1024, 1024, (g, r) => {
  g.fillStyle = "#7fc04c"; g.fillRect(0, 0, 1024, 1024);
  mottle(g, 1024, r, 26, [120, 300], "rgba(170,220,96,A)", "rgba(70,140,52,A)", 0.3);
  g.lineCap = "round";
  for (let i = 0; i < 1600; i++) {
    const x = r() * 1024, y = r() * 1024, h = 8 + r() * 12, lean = (r() - 0.5) * 6, light = r() < 0.45;
    g.strokeStyle = light ? "rgba(196,236,120,0.45)" : "rgba(62,128,48,0.45)"; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(x - 3 + lean, y - h); g.lineTo(x, y); g.lineTo(x + 3 + lean, y - h * 0.8); g.stroke();
  }
  for (let i = 0; i < 26; i++) {
    const x = r() * 1024, y = r() * 1024;
    for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU + 0.3; g.fillStyle = "rgba(80,150,60,0.75)"; g.beginPath(); g.arc(x + Math.cos(a) * 6, y + Math.sin(a) * 6, 6, 0, TAU); g.fill(); }
  }
});
/** the far valley fields: a patchwork of soft greens + golds with hedgerow lines, 1024 px tile */
export const fieldsTex = () => ctex("smTFields", 1024, 1024, (g, r) => {
  const cols = ["#96c86c", "#a8cc78", "#c4d080", "#88ba68", "#d8cc90", "#a0c87a"];
  g.fillStyle = "#8cc060"; g.fillRect(0, 0, 1024, 1024);
  const n = 8;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i * 1024) / n + (r() - 0.5) * 30, y = (j * 1024) / n + (r() - 0.5) * 30;
    g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(x, y, 1024 / n + 30, 1024 / n + 30);
  }
  g.strokeStyle = "rgba(70,120,70,0.45)"; g.lineWidth = 5;
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo((i * 1024) / n, 0); g.lineTo((i * 1024) / n + 20, 1024); g.stroke(); g.beginPath(); g.moveTo(0, (i * 1024) / n); g.lineTo(1024, (i * 1024) / n - 20); g.stroke(); }
  mottle(g, 1024, r, 20, [100, 260], "rgba(255,240,200,A)", "rgba(60,100,60,A)", 0.15);
});
export const repT = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
