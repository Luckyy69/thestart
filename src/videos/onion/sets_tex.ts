// OWNER: sets agent ("Tiny Bomb"). Hand-painted canvas textures for the KITCHEN and the moonlit GARDEN.
// All <= 2048, cached by key (bridge/paint ctex). v 0 = top of the canvas = top of the plane.
import * as THREE from "three";
import { ctex, rng } from "../bridge/paint";
import { G, otxt, noise, blot, rrect } from "./sets_kit";

const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const INK = "#241a26";
const txt = (g: G, s: string, x: number, y: number, px: number, col: string, weight = "bold", align: CanvasTextAlign = "center", font = SANS) => {
  g.font = `${weight} ${Math.round(px)}px ${font}`; g.textAlign = align; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(s, x, y);
};
const hsl = (h: number, s: number, l: number, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
const ell = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2); };
/** a hand-drawn wobbly line */
const wob = (g: G, pts: [number, number][], w: number, col: string) => {
  g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
};
const clampT = (t: THREE.Texture) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.ClampToEdgeWrapping; c.needsUpdate = true; return c; };

// ======================================================================== KITCHEN
/** butter-yellow plaster (1 m tile): soft mottling, fine dry-brush strokes, a few hairline cracks */
export const plasterTex = () => ctex("onPlaster", 1024, 1024, (g, r) => {
  g.fillStyle = "#f7d98a"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 70; i++) blot(g, r() * 1024, r() * 1024, 60 + r() * 200, r() < 0.5 ? "255,236,170" : "232,190,110", 0.22, 1024, 1024);
  for (let i = 0; i < 900; i++) {
    const x = r() * 1024, y = r() * 1024, l = 20 + r() * 60, a = (r() - 0.5) * 0.6;
    g.strokeStyle = r() < 0.5 ? "rgba(255,246,200,0.16)" : "rgba(200,150,80,0.10)"; g.lineWidth = 1 + r() * 2;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  noise(g, 0, 0, 1024, 1024, r, 16000, 0.035);
});
/** the checkerboard floor (1.2 m tile = 4 x 4 tiles of 30 cm): cream + terracotta, grout, wear, per-tile jitter */
export const checkerTex = () => ctex("onChecker", 1024, 1024, (g, r) => {
  const T = 256;
  g.fillStyle = "#8a6a58"; g.fillRect(0, 0, 1024, 1024);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const dark = (i + j) % 2 === 1, x = i * T, y = j * T;
    const base = dark ? hsl(12 + r() * 6, 52 + r() * 8, 50 + r() * 5) : hsl(42 + r() * 4, 60, 88 + r() * 4);
    g.fillStyle = base; rrect(g, x + 4, y + 4, T - 8, T - 8, 10); g.fill();
    for (let k = 0; k < 6; k++) blot(g, x + 30 + r() * (T - 60), y + 30 + r() * (T - 60), 30 + r() * 60, dark ? "120,40,20" : "200,170,120", 0.14, 1024, 1024);
    g.strokeStyle = dark ? "rgba(255,190,150,0.35)" : "rgba(255,255,255,0.7)"; g.lineWidth = 4;
    g.beginPath(); g.moveTo(x + 14, y + T - 16); g.lineTo(x + 14, y + 14); g.lineTo(x + T - 16, y + 14); g.stroke();
    g.strokeStyle = "rgba(60,30,20,0.25)"; g.beginPath(); g.moveTo(x + 16, y + T - 12); g.lineTo(x + T - 12, y + T - 12); g.lineTo(x + T - 12, y + 16); g.stroke();
    if (r() < 0.35) { g.strokeStyle = "rgba(50,30,20,0.35)"; g.lineWidth = 1.5; g.beginPath(); const cx = x + r() * T, cy = y + r() * T; g.moveTo(cx, cy); g.lineTo(cx + 20 + r() * 30, cy + (r() - 0.5) * 40); g.lineTo(cx + 40 + r() * 30, cy + (r() - 0.5) * 50); g.stroke(); }
  }
  noise(g, 0, 0, 1024, 1024, r, 20000, 0.04);
});
/** white subway-tile backsplash (0.6 m tile: 4 x 8 bricks of 15 x 7.5 cm) with two hand-painted blue tiles */
export const subwayTex = () => ctex("onSubway", 1024, 1024, (g, r) => {
  g.fillStyle = "#cfc6b4"; g.fillRect(0, 0, 1024, 1024);
  const W = 256, H = 128;
  for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) {
    const x = i * W + (j % 2 ? W / 2 : 0), y = j * H;
    const gr = g.createLinearGradient(0, y, 0, y + H); gr.addColorStop(0, "#fffdf6"); gr.addColorStop(1, "#ece6d8");
    g.fillStyle = gr; rrect(g, x + 5, y + 5, W - 10, H - 10, 14); g.fill();
    g.fillStyle = "rgba(255,255,255,0.8)"; g.fillRect(x + 20, y + 14, W - 60, 6);
    if ((i === 1 && j === 2) || (i === 3 && j === 6)) { // the painted delft tiles: a little onion + a windmill-ish flower
      g.strokeStyle = "#3a5ab0"; g.lineWidth = 6; g.fillStyle = "rgba(90,130,210,0.35)";
      ell(g, x + W / 2, y + H / 2 + 8, 34, 30); g.fill(); g.stroke();
      wob(g, [[x + W / 2, y + H / 2 - 22], [x + W / 2 + 8, y + H / 2 - 44]], 6, "#3a5ab0");
      for (const s of [-1, 1]) wob(g, [[x + W / 2 + s * 70, y + 30], [x + W / 2 + s * 90, y + H - 30]], 5, "#3a5ab0");
    }
  }
  noise(g, 0, 0, 1024, 1024, r, 6000, 0.025);
});
/** butcher-block (1 m tile): long strips of maple / walnut, end joints, knife marks, an oiled sheen */
export const butcherTex = () => ctex("onButcher", 1024, 1024, (g, r) => {
  let y = 0;
  while (y < 1024) {
    const h = 40 + Math.floor(r() * 30), hue = 28 + r() * 10, l = 52 + r() * 14;
    g.fillStyle = hsl(hue, 48, l); g.fillRect(0, y, 1024, h);
    for (let k = 0; k < 10; k++) { g.strokeStyle = hsl(hue - 4, 40, l - 12, 0.35); g.lineWidth = 1 + r() * 2; g.beginPath(); const yy = y + r() * h; g.moveTo(0, yy); g.bezierCurveTo(300, yy + (r() - 0.5) * 8, 700, yy + (r() - 0.5) * 8, 1024, yy); g.stroke(); }
    const jx = r() * 1024; g.fillStyle = "rgba(60,30,10,0.45)"; g.fillRect(jx, y, 3, h);
    g.fillStyle = "rgba(40,20,10,0.5)"; g.fillRect(0, y + h - 2, 1024, 2);
    y += h;
  }
  for (let i = 0; i < 260; i++) { // knife marks: short pale nicks + darker scores
    const x = 200 + r() * 620, yy = 180 + r() * 660, a = (r() - 0.5) * 1.2, l = 14 + r() * 50;
    g.strokeStyle = r() < 0.6 ? "rgba(255,235,200,0.45)" : "rgba(70,35,15,0.35)"; g.lineWidth = 1 + r() * 1.5;
    g.beginPath(); g.moveTo(x, yy); g.lineTo(x + Math.cos(a) * l, yy + Math.sin(a) * l); g.stroke();
  }
  for (let i = 0; i < 20; i++) blot(g, r() * 1024, r() * 1024, 80 + r() * 140, "255,220,170", 0.12, 1024, 1024);
  noise(g, 0, 0, 1024, 1024, r, 12000, 0.04);
});
/** warm ceiling planks + beams (1 m tile; planks run along u) */
export const plankTex = () => ctex("onPlank", 1024, 1024, (g, r) => {
  const n = 7, h = 1024 / n;
  for (let i = 0; i < n; i++) {
    const l = 58 + r() * 10, hue = 30 + r() * 6;
    g.fillStyle = hsl(hue, 42, l); g.fillRect(0, i * h, 1024, h);
    for (let k = 0; k < 16; k++) { g.strokeStyle = hsl(hue, 40, l - 14, 0.3); g.lineWidth = 1 + r() * 2.5; const yy = i * h + r() * h; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(340, yy + (r() - 0.5) * 16, 680, yy + (r() - 0.5) * 16, 1024, yy); g.stroke(); }
    if (r() < 0.7) { const kx = r() * 1024, ky = i * h + h * (0.3 + r() * 0.4); g.fillStyle = hsl(hue - 6, 45, l - 25, 0.7); ell(g, kx, ky, 10 + r() * 8, 6 + r() * 4); g.fill(); }
    g.fillStyle = "rgba(50,25,10,0.55)"; g.fillRect(0, i * h, 1024, 4);
    for (const nx of [60 + r() * 60, 560 + r() * 60]) { g.fillStyle = "#3a2a20"; g.beginPath(); g.arc(nx, i * h + 14, 4, 0, 7); g.arc(nx, i * h + h - 14, 4, 0, 7); g.fill(); }
  }
  noise(g, 0, 0, 1024, 1024, r, 10000, 0.04);
});
/** a sage-green shaker cabinet DOOR (0..1 on the door): a recessed panel, painted bevels, brush texture, worn edges */
export const doorTex = (drawer = false) => ctex(drawer ? "onDrawer" : "onDoor", 512, drawer ? 256 : 768, (g, r) => {
  const W = 512, H = drawer ? 256 : 768, b = drawer ? 46 : 70;
  g.fillStyle = "#8fae8a"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 500; i++) { g.strokeStyle = r() < 0.5 ? "rgba(255,255,240,0.08)" : "rgba(40,70,40,0.08)"; g.lineWidth = 1 + r() * 2; const x = r() * W; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (r() - 0.5) * 6, H); g.stroke(); }
  g.fillStyle = "#7f9f7b"; g.fillRect(b, b, W - 2 * b, H - 2 * b);
  g.fillStyle = "rgba(255,255,235,0.45)"; g.fillRect(b, H - b, W - 2 * b, 8); g.fillRect(W - b, b, 8, H - 2 * b + 8);
  g.fillStyle = "rgba(30,50,30,0.45)"; g.fillRect(b - 8, b - 8, W - 2 * b + 8, 10); g.fillRect(b - 8, b - 8, 10, H - 2 * b + 8);
  g.fillStyle = "rgba(255,255,235,0.35)"; g.fillRect(0, 0, W, 6); g.fillRect(0, 0, 6, H);
  g.fillStyle = "rgba(30,50,30,0.5)"; g.fillRect(0, H - 8, W, 8); g.fillRect(W - 8, 0, 8, H);
  g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(2.5, 2.5, W - 5, H - 5); g.lineWidth = 3; g.strokeRect(b, b, W - 2 * b, H - 2 * b);
  for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(240,230,200,0.5)"; const e = r() < 0.5; g.fillRect(e ? r() * W : (r() < 0.5 ? 4 : W - 10), e ? (r() < 0.5 ? 4 : H - 10) : r() * H, 4 + r() * 10, 3 + r() * 4); }
  noise(g, 0, 0, W, H, r, 3000, 0.03);
});
/** the retro cream FRIDGE's upper door (0.6 x 0.95 m): magnets, a shopping list, a photo, and THE DRAWING: a child's
 *  crayon onion with ANGRY eyebrows ("MY ONION by BEAN age 6"), stuck up with a tomato magnet */
export const fridgeTex = () => ctex("onFridge", 1024, 1600, (g, r) => {
  const W = 1024, H = 1600;
  const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, "#efe6cf"); gr.addColorStop(0.55, "#fbf5e4"); gr.addColorStop(1, "#e2d6ba");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 20; i++) blot(g, r() * W, r() * H, 80 + r() * 160, "255,255,250", 0.2, W, H);
  // the DRAWING (crayon on paper, slightly tilted)
  g.save(); g.translate(500, 560); g.rotate(-0.06);
  g.fillStyle = "#fffdf4"; g.fillRect(-300, -380, 600, 720); g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 3; g.strokeRect(-300, -380, 600, 720);
  for (let y = -330; y < 330; y += 46) { g.strokeStyle = "rgba(120,160,220,0.35)"; g.lineWidth = 2; g.beginPath(); g.moveTo(-290, y); g.lineTo(290, y); g.stroke(); }
  const cray = (pts: [number, number][], w: number, col: string) => { for (let k = 0; k < 3; k++) wob(g, pts.map(([x, y]) => [x + (r() - 0.5) * 6, y + (r() - 0.5) * 6]), w, col); };
  g.fillStyle = "rgba(210,140,40,0.55)"; ell(g, 0, 40, 200, 180); g.fill();
  for (let k = 0; k < 160; k++) { g.strokeStyle = "rgba(200,110,20,0.25)"; g.lineWidth = 6; const a = r() * 6.28, d = r() * 170; g.beginPath(); g.moveTo(Math.cos(a) * d, 40 + Math.sin(a) * d * 0.88); g.lineTo(Math.cos(a) * d + 30, 40 + Math.sin(a) * d * 0.88 + 12); g.stroke(); }
  const ring: [number, number][] = []; for (let k = 0; k <= 40; k++) { const a = (k / 40) * 6.28; ring.push([Math.cos(a) * 205, 40 + Math.sin(a) * 185 - (Math.abs(Math.cos(a)) < 0.25 && Math.sin(a) < 0 ? 40 : 0)]); }
  cray(ring, 9, "#8a4a10");
  cray([[-10, -150], [-30, -230], [10, -300]], 10, "#2a9a2a"); cray([[10, -150], [40, -240], [80, -270]], 10, "#2a9a2a");
  cray([[-120, -30], [-40, 10]], 16, "#1a1a1a"); cray([[120, -30], [40, 10]], 16, "#1a1a1a");       // ANGRY eyebrows
  g.fillStyle = "#1a1a1a"; for (const s of [-1, 1]) { ell(g, s * 72, 50, 18, 22); g.fill(); }
  cray([[-60, 140], [-20, 115], [20, 115], [60, 140]], 10, "#c81a1a");                           // a grumpy frown
  for (const [x, y] of [[-230, -40], [240, 60], [-220, 160]]) cray([[x, y - 30], [x + 10, y], [x - 6, y + 26]], 8, "#e8a020");
  txt(g, "MY ONION", 0, -320, 64, "#d02a2a", "bold"); txt(g, "by BEAN  age 6", 70, 300, 40, "#2a4ad0", "bold");
  g.restore();
  // the tomato magnet pinning it
  g.fillStyle = "#e0352a"; ell(g, 500, 190, 48, 42); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#3aa03a"; g.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k / 5) * 6.28; g.lineTo(500 + Math.cos(a) * 28, 160 + Math.sin(a) * 12); g.lineTo(500 + Math.cos(a + 0.6) * 10, 160 + Math.sin(a + 0.6) * 5); } g.fill();
  g.fillStyle = "rgba(255,255,255,0.6)"; ell(g, 482, 178, 12, 8, -0.5); g.fill();
  // a shopping list under a banana magnet
  g.save(); g.translate(250, 1180); g.rotate(0.08);
  g.fillStyle = "#fff8c8"; g.fillRect(-170, -150, 340, 360); g.strokeStyle = "rgba(0,0,0,0.2)"; g.lineWidth = 3; g.strokeRect(-170, -150, 340, 360);
  txt(g, "SHOPPING", 0, -100, 40, "#3a3a6a"); txt(g, "- soup stuff", -150, -30, 34, "#3a3a6a", "normal", "left"); txt(g, "- tissues", -150, 30, 34, "#3a3a6a", "normal", "left"); txt(g, "- MORE tissues", -150, 90, 34, "#c83030", "bold", "left"); txt(g, "- goggles?", -150, 150, 34, "#3a3a6a", "normal", "left");
  g.restore();
  g.fillStyle = "#f4d03a"; g.beginPath(); g.moveTo(170, 1015); g.quadraticCurveTo(250, 1070, 330, 1010); g.quadraticCurveTo(250, 1040, 170, 1015); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  // a little photo (BEAN + a giant soup pot) + letter magnets
  g.save(); g.translate(770, 1230); g.rotate(-0.1);
  g.fillStyle = "#ffffff"; g.fillRect(-130, -150, 260, 300); g.fillStyle = "#9ad0f0"; g.fillRect(-110, -130, 220, 210);
  g.fillStyle = "#e8b04a"; g.beginPath(); g.arc(-30, -20, 46, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  g.fillStyle = "#2a2a2a"; g.beginPath(); g.arc(-45, -25, 5, 0, 7); g.arc(-15, -25, 5, 0, 7); g.fill();
  g.fillStyle = "#8a8a9a"; g.fillRect(20, 10, 80, 70); g.strokeRect(20, 10, 80, 70);
  txt(g, "SOUP 2025", 0, 115, 30, "#3a3a3a"); g.restore();
  const LET: [string, string][] = [["S", "#e0352a"], ["O", "#2a7ae0"], ["U", "#f0b020"], ["P", "#3aa03a"]];
  LET.forEach(([c, col], i) => { g.save(); g.translate(640 + i * 80, 160 + (i % 2) * 18); g.rotate((r() - 0.5) * 0.4); otxt(g, c, 0, 0, 90, col, INK, 8); g.restore(); });
  // the chrome handle shadow edge + the door seal at the bottom
  g.fillStyle = "rgba(90,80,60,0.25)"; g.fillRect(0, H - 22, W, 22);
  noise(g, 0, 0, W, H, r, 8000, 0.02);
});
/** the wall CALENDAR (a month page; today circled "SOUP DAY!") */
export const calendarTex = () => ctex("onCalendar", 512, 768, (g, r) => {
  g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 512, 768);
  g.fillStyle = "#e88a3a"; g.fillRect(0, 0, 512, 330);
  g.fillStyle = "#ffd27a"; g.beginPath(); g.arc(380, 120, 70, 0, 7); g.fill(); // a picture: sunny hills
  g.fillStyle = "#6ab04a"; g.beginPath(); g.moveTo(0, 330); g.quadraticCurveTo(140, 170, 300, 300); g.quadraticCurveTo(420, 200, 512, 260); g.lineTo(512, 330); g.fill();
  g.fillStyle = "#2a2a2a"; g.beginPath(); g.arc(256, 14, 10, 0, 7); g.fill();
  txt(g, "NOVEMBER", 256, 370, 46, "#c8402a");
  for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) {
    const x = 40 + i * 62, y = 420 + j * 66, d = j * 7 + i + 1;
    g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 2; g.strokeRect(x - 30, y - 30, 62, 66);
    if (d <= 30) txt(g, String(d), x - 12, y - 14, 20, "#3a3a3a", "normal");
  }
  g.strokeStyle = "#d0202a"; g.lineWidth = 7; ell(g, 40 + 3 * 62, 420 + 3 * 66 + 2, 40, 36); g.stroke();
  txt(g, "SOUP!", 40 + 3 * 62, 420 + 3 * 66 + 14, 22, "#d0202a");
  noise(g, 0, 0, 512, 768, r, 1500, 0.02);
});
/** gingham cloth (red or blue checks on cream; 0.3 m tile) */
export const ginghamTex = (col: "red" | "blue" | "yellow") => ctex("onGingham" + col, 512, 512, (g, r) => {
  const c = col === "red" ? "214,58,52" : col === "blue" ? "60,100,200" : "232,170,40";
  g.fillStyle = "#fdf6e6"; g.fillRect(0, 0, 512, 512);
  const s = 64;
  for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(${c},0.45)`; g.fillRect(i * s, 0, s / 2, 512); g.fillRect(0, i * s, 512, s / 2); }
  for (let k = 0; k < 4000; k++) { g.fillStyle = r() < 0.5 ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.06)"; g.fillRect(r() * 512, r() * 512, 1, 3); }
});
/** a little label (jars / tins / the radio dial) */
export const labelTex = (s: string, bg: string, fg: string) => ctex("onLabel" + s + bg, 256, 160, (g, r) => {
  g.fillStyle = bg; rrect(g, 4, 4, 248, 152, 18); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.strokeStyle = fg; g.lineWidth = 3; rrect(g, 16, 16, 224, 128, 12); g.stroke();
  g.font = `bold 60px ${SANS}`; const w = g.measureText(s).width; txt(g, s, 128, 82, Math.min(60, 60 * 200 / Math.max(1, w)), fg);
  noise(g, 0, 0, 256, 160, r, 600, 0.03);
});
/** the retro radio's front: a speaker grille + the dial */
export const radioTex = () => ctex("onRadio", 512, 320, (g, r) => {
  g.fillStyle = "#d8483a"; g.fillRect(0, 0, 512, 320);
  g.fillStyle = "#f4e6c4"; rrect(g, 24, 30, 290, 260, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  for (let y = 60; y < 270; y += 18) { g.strokeStyle = "rgba(90,60,40,0.55)"; g.lineWidth = 6; g.beginPath(); g.moveTo(50, y); g.lineTo(290, y); g.stroke(); }
  g.fillStyle = "#fff6d8"; rrect(g, 340, 40, 150, 110, 14); g.fill(); g.stroke();
  for (let i = 0; i < 9; i++) { g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(356 + i * 15, 120); g.lineTo(356 + i * 15, i % 2 ? 108 : 100); g.stroke(); }
  g.strokeStyle = "#d02020"; g.lineWidth = 4; g.beginPath(); g.moveTo(420, 60); g.lineTo(420, 135); g.stroke();
  for (const x of [380, 452]) { g.fillStyle = "#3a2a2a"; g.beginPath(); g.arc(x, 220, 34, 0, 7); g.fill(); g.fillStyle = "#c8b8a0"; g.beginPath(); g.arc(x, 220, 22, 0, 7); g.fill(); }
  noise(g, 0, 0, 512, 320, r, 1500, 0.03);
});
/** the OUTSIDE VIEW through the kitchen window (emissive; 5 x 4 m at 2 m behind the wall). kind: "day" = golden hour
 *  (peach sky, a garden, a picket fence, a big tree, distant hills), "night" = dark blue rain (the moon, wet glints, a
 *  far lit window), "dusk" = the button's warm sunset. The sun / moon DISC is a separate mesh (on the true sun line). */
export const viewTex = (kind: "day" | "night" | "dusk") => ctex("onView" + kind, 2048, 1640, (g) => {
  const W = 2048, H = 1640, r = rng(kind === "day" ? 11 : kind === "night" ? 23 : 37);
  const hz = H * 0.58; // horizon (y ~ 1.3 m: just below the sill seen from BEAN's height)
  const P = kind === "day" ? { sky: ["#6a9ad8", "#a8c4e8", "#ffd9a6", "#ffc48a"], hill: ["#9a9ac0", "#7f9a8a", "#5f8a4f"], grass: "#7aa84a", fence: "#fff4e0", tree: "#4a7a3a", glow: "255,220,150" }
    : kind === "night" ? { sky: ["#0c1030", "#18204a", "#2a3468", "#36407a"], hill: ["#232a52", "#1a2440", "#141c30"], grass: "#1a2a2a", fence: "#6a7298", tree: "#101828", glow: "150,170,255" }
    : { sky: ["#4a4a98", "#b06aa0", "#ff8a5a", "#ffb060"], hill: ["#8a6aa0", "#7a5a6a", "#5a4a3a"], grass: "#7a7a3a", fence: "#ffe0c0", tree: "#4a3a3a", glow: "255,170,110" };
  const gr = g.createLinearGradient(0, 0, 0, hz); P.sky.forEach((c, i) => gr.addColorStop(i / (P.sky.length - 1), c));
  g.fillStyle = gr; g.fillRect(0, 0, W, hz + 4);
  blot(g, W * 0.35, hz, 700, P.glow, kind === "night" ? 0.12 : 0.5, W * 4, H * 4);
  if (kind === "night") { for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(230,235,255,${0.3 + r() * 0.6})`; g.beginPath(); g.arc(r() * W, r() * hz * 0.8, 1 + r() * 2.5, 0, 7); g.fill(); } }
  else for (let i = 0; i < 9; i++) { // soft lit cloud streaks
    const x = r() * W, y = hz * (0.15 + r() * 0.6), w = 200 + r() * 400;
    g.fillStyle = kind === "day" ? "rgba(255,236,210,0.55)" : "rgba(255,190,170,0.5)"; ell(g, x, y, w, 18 + r() * 20); g.fill();
    g.fillStyle = kind === "day" ? "rgba(200,170,200,0.35)" : "rgba(150,90,140,0.4)"; ell(g, x + 20, y + 14, w * 0.9, 10 + r() * 8); g.fill();
  }
  // hills (3 layers), with ink tops
  P.hill.forEach((c, k) => {
    g.fillStyle = c; g.beginPath(); g.moveTo(0, H);
    for (let x = 0; x <= W; x += 32) g.lineTo(x, hz - 120 + k * 70 - 90 * Math.sin(x * (0.002 + k * 0.0012) + k * 2) - 40 * Math.sin(x * 0.007 + k));
    g.lineTo(W, H); g.closePath(); g.fill();
    g.strokeStyle = "rgba(30,20,40,0.5)"; g.lineWidth = 4; g.stroke();
  });
  // the near lawn
  g.fillStyle = P.grass; g.fillRect(0, hz + 60, W, H - hz - 60);
  for (let i = 0; i < 700; i++) { const x = r() * W, y = hz + 60 + r() * (H - hz - 60); g.strokeStyle = kind === "night" ? "rgba(80,110,140,0.25)" : "rgba(40,80,20,0.35)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 8, y - 10 - r() * 16); g.stroke(); }
  // a big round tree (left) + a smaller one
  for (const [tx, ty, R] of [[1780, hz - 20, 150], [260, hz + 30, 100]] as [number, number, number][]) {
    g.fillStyle = kind === "night" ? "#1a1420" : "#6a4a2a"; g.fillRect(tx - R * 0.1, ty, R * 0.2, R * 1.1);
    g.fillStyle = P.tree; g.strokeStyle = "rgba(20,20,30,0.7)"; g.lineWidth = 6;
    for (const [dx, dy, s] of [[0, -R * 0.3, 0.75], [-R * 0.45, 0, 0.6], [R * 0.45, 0, 0.62], [0, R * 0.15, 0.7]]) { g.beginPath(); g.arc(tx + dx, ty + dy, R * s, 0, 7); g.fill(); g.stroke(); }
    g.fillStyle = kind === "night" ? "rgba(140,160,220,0.18)" : "rgba(255,220,140,0.35)";
    g.beginPath(); g.arc(tx + R * 0.3, ty - R * 0.45, R * 0.4, 0, 7); g.fill();
  }
  // a picket fence across the lawn
  const fy = hz + 230;
  g.fillStyle = P.fence; g.strokeStyle = "rgba(30,20,30,0.85)"; g.lineWidth = 5;
  g.fillRect(0, fy + 40, W, 22); g.strokeRect(-5, fy + 40, W + 10, 22); g.fillRect(0, fy + 120, W, 22); g.strokeRect(-5, fy + 120, W + 10, 22);
  for (let x = 10; x < W; x += 74) { g.beginPath(); g.moveTo(x, fy + 200); g.lineTo(x, fy + 10); g.lineTo(x + 22, fy - 16); g.lineTo(x + 44, fy + 10); g.lineTo(x + 44, fy + 200); g.closePath(); g.fill(); g.stroke(); }
  // a garden bed with onion sprouts beyond the fence (foreshadowing the garden)
  g.fillStyle = kind === "night" ? "#2a1a1a" : "#7a4a2a"; g.fillRect(1100, hz + 130, 420, 70); g.strokeRect(1100, hz + 130, 420, 70);
  for (let x = 1130; x < 1500; x += 46) wob(g, [[x, hz + 132], [x - 6, hz + 90], [x + 4, hz + 70]], 7, kind === "night" ? "#3a5a4a" : "#4aa040");
  if (kind === "night") { // a far lit window + wet glints
    g.fillStyle = "#1a1a2a"; g.fillRect(1500, hz - 170, 220, 160); g.fillStyle = "#ffc870"; g.fillRect(1560, hz - 120, 50, 50);
    blot(g, 1585, hz - 95, 90, "255,200,120", 0.35, W * 4, H * 4);
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(200,220,255,${0.2 + r() * 0.4})`; g.fillRect(r() * W, hz + 80 + r() * (H - hz - 80), 3 + r() * 10, 2); }
  }
  noise(g, 0, 0, W, H, r, 9000, 0.02);
});
/** rain streaks on the glass (alpha; scrolled down by the set) */
export const rainTex = () => ctex("onRain", 512, 1024, (g, r) => {
  g.clearRect(0, 0, 512, 1024);
  for (let i = 0; i < 260; i++) { const x = r() * 512, y = r() * 1024, l = 30 + r() * 90; g.strokeStyle = `rgba(210,225,255,${0.25 + r() * 0.4})`; g.lineWidth = 1 + r() * 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + l); g.stroke(); }
  for (let i = 0; i < 70; i++) { const x = r() * 512, y = r() * 1024, s = 3 + r() * 6; g.fillStyle = "rgba(220,235,255,0.55)"; ell(g, x, y, s * 0.7, s); g.fill(); g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.arc(x - s * 0.2, y - s * 0.3, s * 0.25, 0, 7); g.fill(); }
});
/** a soft disc for the sun / moon beyond the window (the moon gets craters) */
export const discTex = (moon: boolean) => ctex(moon ? "onMoonDisc" : "onSunDisc", 512, 512, (g, r) => {
  g.clearRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.36, "rgba(255,255,255,1)"); gr.addColorStop(0.42, "rgba(255,255,255,0.55)"); gr.addColorStop(0.7, "rgba(255,255,255,0.12)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  if (moon) for (let i = 0; i < 7; i++) { const a = r() * 6.28, d = r() * 60; g.fillStyle = "rgba(120,130,170,0.35)"; g.beginPath(); g.arc(256 + Math.cos(a) * d, 256 + Math.sin(a) * d, 10 + r() * 22, 0, 7); g.fill(); }
});
/** the wicker basket weave (0.25 m tile) */
export const wickerTex = () => ctex("onWicker", 512, 512, (g, r) => {
  g.fillStyle = "#8a5a2a"; g.fillRect(0, 0, 512, 512);
  const s = 32;
  for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
    const over = (i + j) % 2 === 0, x = i * s, y = j * s;
    const gr = over ? g.createLinearGradient(x, y, x, y + s) : g.createLinearGradient(x, y, x + s, y);
    gr.addColorStop(0, "#b07a3a"); gr.addColorStop(0.5, "#e0b06a"); gr.addColorStop(1, "#9a6a30");
    g.fillStyle = gr; rrect(g, x + 2, y + 2, s - 4, s - 4, 8); g.fill();
    g.strokeStyle = "rgba(60,30,10,0.5)"; g.lineWidth = 2; g.stroke();
  }
  noise(g, 0, 0, 512, 512, r, 3000, 0.05);
});

// ======================================================================== GARDEN
/** the soil CUT FACE of the raised bed (a cross-section): crumbly loam, a darker topsoil band with grass roots, pebbles,
 *  little burrows, roots + soft POCKETS where the onion cards sit. part "mid" = x -0.5..0.5 (2048 x 1228, the hero's
 *  pocket at the centre + the EARTHWORM asleep in a nightcap); "l" / "r" = the outer panels x -1.6..-0.5 / 0.5..1.6. */
export const soilCutTex = (part: "mid" | "l" | "r", pockets: [number, number][]) => {
  const W = part === "mid" ? 2048 : 1024, H = part === "mid" ? 1228 : 558, x0 = part === "mid" ? -0.5 : part === "l" ? -1.6 : 0.5, w = part === "mid" ? 1.0 : 1.1;
  return ctex("onSoilCut" + part, W, H, (g) => {
    const r = rng(part === "mid" ? 5 : part === "l" ? 7 : 9), px = W / w, X = (x: number) => (x - x0) * px, Y = (y: number) => (0.6 - y) * px;
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#3a2418"); gr.addColorStop(0.12, "#4e3020"); gr.addColorStop(0.55, "#6a4428"); gr.addColorStop(1, "#7a5232");
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // strata + clods
    for (let i = 0; i < 26; i++) { const y = r() * H; g.strokeStyle = `rgba(${r() < 0.5 ? "30,18,10" : "140,95,55"},0.22)`; g.lineWidth = 3 + r() * 10; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= W; x += 60) g.lineTo(x, y + Math.sin(x * 0.01 + i) * 10 + (r() - 0.5) * 8); g.stroke(); }
    for (let i = 0; i < (W * H) / 900; i++) { // crumbs (lit tops, dark undersides)
      const x = r() * W, y = r() * H, s = (2 + r() * 7) * (W / 2048 + 0.5);
      g.fillStyle = "rgba(20,10,5,0.5)"; ell(g, x + s * 0.3, y + s * 0.35, s, s * 0.8); g.fill();
      g.fillStyle = hsl(24 + r() * 10, 35 + r() * 15, 22 + r() * 20); ell(g, x, y, s, s * 0.8); g.fill();
    }
    for (let i = 0; i < (W * H) / 40000; i++) { // pebbles (ink outlined)
      const x = r() * W, y = H * 0.15 + r() * H * 0.85, s = (8 + r() * 22) * (W / 2048 + 0.5);
      g.fillStyle = hsl(30 + r() * 30, 10 + r() * 15, 52 + r() * 22); ell(g, x, y, s, s * (0.6 + r() * 0.3), r() * 3); g.fill();
      g.strokeStyle = "rgba(25,15,15,0.85)"; g.lineWidth = 3; g.stroke();
      g.fillStyle = "rgba(255,255,255,0.35)"; ell(g, x - s * 0.3, y - s * 0.25, s * 0.35, s * 0.18, -0.4); g.fill();
    }
    // grass + roots hanging from the top band
    for (let i = 0; i < W / 10; i++) { const x = r() * W; wob(g, [[x, 0], [x + (r() - 0.5) * 20, 20 + r() * 40], [x + (r() - 0.5) * 30, 40 + r() * 90]], 1.5 + r() * 2, "rgba(220,190,140,0.45)"); }
    // little burrows (dark tunnels with a lighter rim)
    for (let i = 0; i < (part === "mid" ? 3 : 2); i++) {
      const y = H * (0.6 + r() * 0.3), xa = r() * W;
      const pts: [number, number][] = []; for (let k = 0; k < 8; k++) pts.push([xa + k * 40 * (W / 2048 + 0.5), y + Math.sin(k * 0.9 + i) * 18]);
      wob(g, pts, 30 * (W / 2048 + 0.5), "rgba(140,95,60,0.6)"); wob(g, pts, 20 * (W / 2048 + 0.5), "#1e120c");
    }
    // the onion POCKETS (a hollow behind each card: dark, a pale crumbly rim) + their roots
    for (const [bx, by] of pockets) {
      if (bx < x0 - 0.2 || bx > x0 + w + 0.2) continue;
      const cx = X(bx), cy = Y(by), rx = 0.13 * px, ry = 0.13 * px;
      for (let k = 0; k < 14; k++) { const a = Math.PI * (0.25 + 0.5 * (k / 13)), L = (0.08 + r() * 0.1) * px; wob(g, [[cx + Math.cos(a) * rx * 0.4, cy + ry * 0.6], [cx + Math.cos(a) * (rx * 0.5 + L * 0.4) + (r() - 0.5) * 10, cy + ry * 0.6 + L * 0.5], [cx + Math.cos(a) * (rx * 0.5 + L * 0.8), cy + ry * 0.6 + L]], 2 + r() * 2.5, "rgba(235,220,190,0.8)"); }
      const pg = g.createRadialGradient(cx, cy, rx * 0.2, cx, cy, rx); pg.addColorStop(0, "#1a0f0a"); pg.addColorStop(0.75, "#24150e"); pg.addColorStop(1, "rgba(40,24,14,0)");
      g.fillStyle = "rgba(170,120,80,0.55)"; ell(g, cx, cy + 6, rx * 1.08, ry * 1.04); g.fill();
      g.fillStyle = pg; ell(g, cx, cy, rx, ry); g.fill();
      g.strokeStyle = "rgba(20,12,8,0.9)"; g.lineWidth = 4; ell(g, cx, cy, rx * 0.98, ry * 0.96); g.stroke();
    }
    if (part === "mid") { // the EARTHWORM asleep in its burrow, wearing a nightcap (gag), x +0.27, y 0.12
      const cx = X(0.08), cy = Y(0.115);
      g.fillStyle = "#1e120c"; ell(g, cx, cy, 190, 62); g.fill(); g.strokeStyle = "rgba(150,100,60,0.8)"; g.lineWidth = 8; ell(g, cx, cy, 196, 68); g.stroke();
      const body: [number, number][] = []; for (let k = 0; k <= 24; k++) { const u = k / 24; body.push([cx - 140 + u * 250, cy + 16 + Math.sin(u * 7) * 14]); }
      wob(g, body, 44, INK); wob(g, body, 34, "#e88a90");
      for (let k = 2; k < 22; k += 2) { const [x, y] = body[k]; g.strokeStyle = "rgba(160,60,70,0.7)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x, y + 14); g.stroke(); }
      g.fillStyle = "#d86070"; ell(g, body[8][0], body[8][1], 22, 19); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); // the clitellum band
      const [hx, hy] = body[24];
      g.fillStyle = "#f0a0a8"; ell(g, hx + 10, hy - 6, 34, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
      wob(g, [[hx + 2, hy - 8], [hx + 12, hy - 4], [hx + 22, hy - 8]], 4, INK); wob(g, [[hx + 14, hy + 8], [hx + 20, hy + 10]], 3, INK); // a closed eye + a tiny smile
      g.fillStyle = "#4a6ad0"; g.beginPath(); g.moveTo(hx - 18, hy - 22); g.quadraticCurveTo(hx + 10, hy - 70, hx + 70, hy - 52); g.quadraticCurveTo(hx + 40, hy - 40, hx + 40, hy - 22); g.closePath(); g.fill();
      g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
      g.fillStyle = "#f4f0e8"; g.fillRect(hx - 22, hy - 28, 66, 14); g.strokeRect(hx - 22, hy - 28, 66, 14);
      for (let k = 0; k < 3; k++) { g.fillStyle = "#f4f0e8"; g.beginPath(); g.arc(hx + 2 + k * 18, hy - 50 + k * 4, 4, 0, 7); g.fill(); }
      g.fillStyle = "#ffffff"; g.beginPath(); g.arc(hx + 76, hy - 50, 14, 0, 7); g.fill(); g.stroke();
      otxt(g, "z", hx + 110, hy - 90, 40, "#dfe6ff", INK, 6); otxt(g, "z", hx + 140, hy - 130, 30, "#dfe6ff", INK, 5);
    }
    noise(g, 0, 0, W, H, r, (W * H) / 120, 0.05);
  });
};
/** the soil top (1 m tile): dark crumbly loam with clods + a few fallen leaves */
export const soilTopTex = () => ctex("onSoilTop", 1024, 1024, (g, r) => {
  g.fillStyle = "#4a2e1c"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 40; i++) blot(g, r() * 1024, r() * 1024, 50 + r() * 120, r() < 0.5 ? "30,18,10" : "110,72,44", 0.3, 1024, 1024);
  for (let i = 0; i < 2600; i++) { const x = r() * 1024, y = r() * 1024, s = 2 + r() * 7; g.fillStyle = "rgba(15,8,4,0.5)"; ell(g, x + 2, y + 3, s, s * 0.8); g.fill(); g.fillStyle = hsl(24 + r() * 8, 38, 24 + r() * 18); ell(g, x, y, s, s * 0.8); g.fill(); }
  for (let i = 0; i < 6; i++) { const x = r() * 1024, y = r() * 1024; g.save(); g.translate(x, y); g.rotate(r() * 6); g.fillStyle = hsl(30 + r() * 20, 60, 40); ell(g, 0, 0, 24, 10); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); g.restore(); }
  noise(g, 0, 0, 1024, 1024, r, 12000, 0.05);
});
/** dewy night lawn (1 m tile): blade strokes + dew glints */
export const lawnTex = () => ctex("onLawn", 1024, 1024, (g, r) => {
  g.fillStyle = "#3f7a3a"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 50; i++) blot(g, r() * 1024, r() * 1024, 60 + r() * 160, r() < 0.5 ? "40,90,40" : "90,150,70", 0.3, 1024, 1024);
  for (let i = 0; i < 9000; i++) { const x = r() * 1024, y = r() * 1024, l = 8 + r() * 18; g.strokeStyle = r() < 0.5 ? "rgba(20,60,20,0.45)" : "rgba(140,200,110,0.4)"; g.lineWidth = 1.5 + r() * 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 8, y - l); g.stroke(); }
  for (let i = 0; i < 260; i++) { const x = r() * 1024, y = r() * 1024; g.fillStyle = "rgba(220,240,255,0.85)"; g.beginPath(); g.arc(x, y, 1.5 + r() * 2, 0, 7); g.fill(); }
});
/** the gravel PATH (1 m tile): pale pebbles, packed earth */
export const gravelTex = () => ctex("onGravel", 1024, 1024, (g, r) => {
  g.fillStyle = "#9a8a72"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 30; i++) blot(g, r() * 1024, r() * 1024, 60 + r() * 140, r() < 0.5 ? "120,100,80" : "190,175,150", 0.3, 1024, 1024);
  for (let i = 0; i < 3200; i++) { const x = r() * 1024, y = r() * 1024, s = 3 + r() * 8; g.fillStyle = "rgba(40,30,25,0.45)"; ell(g, x + 2, y + 3, s, s * 0.75, r() * 3); g.fill(); g.fillStyle = hsl(30 + r() * 20, 8 + r() * 14, 55 + r() * 25); ell(g, x, y, s, s * 0.75, r() * 3); g.fill(); }
  noise(g, 0, 0, 1024, 1024, r, 12000, 0.05);
});
/** weathered grey-brown planks (raised bed, fence): grain, knots, cracks (0.5 m tile along u) */
export const oldWoodTex = () => ctex("onOldWood", 1024, 512, (g, r) => {
  g.fillStyle = "#8a7258"; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 70; i++) { const y = r() * 512; g.strokeStyle = r() < 0.5 ? "rgba(50,35,25,0.35)" : "rgba(200,180,150,0.3)"; g.lineWidth = 1 + r() * 4; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(340, y + (r() - 0.5) * 30, 680, y + (r() - 0.5) * 30, 1024, y); g.stroke(); }
  for (let i = 0; i < 5; i++) { const x = r() * 1024, y = r() * 512; g.fillStyle = "rgba(50,30,20,0.6)"; ell(g, x, y, 16 + r() * 12, 8 + r() * 5); g.fill(); g.strokeStyle = "rgba(50,30,20,0.4)"; g.lineWidth = 2; ell(g, x, y, 30, 15); g.stroke(); }
  for (let i = 0; i < 30; i++) blot(g, r() * 1024, r() * 512, 40 + r() * 100, r() < 0.5 ? "90,110,80" : "60,50,40", 0.15, 1024, 512);
  noise(g, 0, 0, 1024, 512, r, 9000, 0.05);
});
/** the MOON (a crisp pale disc with soft craters and a painted darker rim; alpha outside) */
export const moonTex = () => ctex("onMoon", 1024, 1024, (g, r) => {
  g.clearRect(0, 0, 1024, 1024);
  const gr = g.createRadialGradient(440, 420, 40, 512, 512, 500); gr.addColorStop(0, "#fffdf2"); gr.addColorStop(0.7, "#eef0e8"); gr.addColorStop(1, "#c8d0e0");
  g.fillStyle = gr; g.beginPath(); g.arc(512, 512, 500, 0, 7); g.fill();
  for (const [x, y, s] of [[380, 360, 90], [640, 300, 60], [600, 620, 120], [330, 640, 50], [760, 520, 40], [470, 520, 34], [700, 780, 46]]) {
    g.fillStyle = "rgba(160,170,190,0.45)"; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
    g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.arc(x + s * 0.15, y + s * 0.15, s * 0.8, 0, 7); g.fill();
    g.fillStyle = "rgba(170,178,200,0.4)"; g.beginPath(); g.arc(x - s * 0.08, y - s * 0.08, s * 0.75, 0, 7); g.fill();
  }
  for (let i = 0; i < 40; i++) blot(g, 120 + r() * 780, 120 + r() * 780, 30 + r() * 80, "180,186,205", 0.18, 4096, 4096);
  g.strokeStyle = "rgba(120,130,170,0.9)"; g.lineWidth = 12; g.beginPath(); g.arc(512, 512, 494, 0, 7); g.stroke();
});
/** the night STARS backdrop (alpha; twinkle is not needed: still) */
export const starsTex = () => ctex("onStars", 2048, 1024, (g, r) => {
  g.clearRect(0, 0, 2048, 1024);
  for (let i = 0; i < 900; i++) { const x = r() * 2048, y = r() * 1024, s = r() < 0.92 ? 1 + r() * 1.8 : 2.5 + r() * 2.5; g.fillStyle = `rgba(235,240,255,${0.35 + r() * 0.65})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
  for (let i = 0; i < 14; i++) { const x = r() * 2048, y = r() * 900; g.strokeStyle = "rgba(240,245,255,0.9)"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - 12, y); g.lineTo(x + 12, y); g.moveTo(x, y - 12); g.lineTo(x, y + 12); g.stroke(); }
});
/** the far HILLS + TREE line silhouette (alpha above the ridge), painted moonlit rims; layer 0 = far, 1 = near */
export const hillsTex = (layer: number) => ctex("onHills" + layer, 2048, 512, (g) => {
  const r = rng(40 + layer);
  g.clearRect(0, 0, 2048, 512);
  const base = layer === 0 ? "#2a3466" : "#1a2244", rim = layer === 0 ? "rgba(150,170,230,0.6)" : "rgba(130,150,210,0.55)";
  const ridge = (x: number) => (layer === 0 ? 230 - 90 * Math.sin(x * 0.0021 + 1) - 50 * Math.sin(x * 0.0057) : 300 - 60 * Math.sin(x * 0.003 + 2) - 30 * Math.sin(x * 0.011));
  g.fillStyle = base; g.beginPath(); g.moveTo(0, 512); for (let x = 0; x <= 2048; x += 16) g.lineTo(x, ridge(x)); g.lineTo(2048, 512); g.closePath(); g.fill();
  // trees: round + pointy silhouettes on the ridge
  for (let i = 0; i < (layer === 0 ? 26 : 16); i++) {
    const x = r() * 2048, y = ridge(x) + 6, s = (layer === 0 ? 30 : 50) + r() * (layer === 0 ? 30 : 60);
    g.fillStyle = base;
    if (r() < 0.5) { g.beginPath(); g.moveTo(x - s * 0.5, y); g.lineTo(x, y - s * 2.2); g.lineTo(x + s * 0.5, y); g.fill(); }
    else { g.beginPath(); g.arc(x, y - s * 0.9, s, 0, 7); g.fill(); g.fillRect(x - s * 0.12, y - s * 0.2, s * 0.24, s * 0.4); }
  }
  // moonlit rim along the ridge (the moon is behind-left: brighten the left-facing slopes)
  g.strokeStyle = rim; g.lineWidth = 4; g.beginPath(); for (let x = 0; x <= 2048; x += 16) g.lineTo(x, ridge(x) + 2); g.stroke();
  g.strokeStyle = "rgba(10,10,25,0.8)"; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= 2048; x += 16) g.lineTo(x, ridge(x)); g.stroke();
  if (layer === 1) for (let i = 0; i < 3; i++) { const x = 300 + r() * 1500, y = ridge(x) + 40 + r() * 60; g.fillStyle = "#ffcf80"; g.fillRect(x, y, 8, 8); }
});
/** the PUDDLE (emissive mirror): deep night-blue water, the reflected MOON near the centre, a few stars, soft wet rim */
export const puddleTex = () => ctex("onPuddle", 2048, 2048, (g, r) => {
  const gr = g.createRadialGradient(1024, 1024, 0, 1024, 1024, 1024); gr.addColorStop(0, "#2c3c7e"); gr.addColorStop(0.75, "#1a2250"); gr.addColorStop(1, "#10163a");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 2048);
  for (let i = 0; i < 26; i++) blot(g, r() * 2048, r() * 2048, 120 + r() * 300, r() < 0.5 ? "70,90,170" : "20,24,60", 0.2, 2048, 2048);
  for (let i = 0; i < 110; i++) { const a = r() * 6.28, d = 210 + r() * 760, x = 1024 + Math.cos(a) * d, y = 1024 + Math.sin(a) * d, s = r() < 0.85 ? 2.5 + r() * 3 : 5 + r() * 4; g.fillStyle = `rgba(235,240,255,${0.45 + r() * 0.55})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); if (s > 5) { g.strokeStyle = "rgba(235,240,255,0.7)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x - s * 3, y); g.lineTo(x + s * 3, y); g.moveTo(x, y - s * 3); g.lineTo(x, y + s * 3); g.stroke(); } }
  for (let i = 0; i < 8; i++) { const y = 1500 + i * 40 + r() * 20, x = 700 + r() * 500; g.strokeStyle = "rgba(200,215,255,0.22)"; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 120 + r() * 160, y); g.stroke(); }
});
/** the farmhouse front (3 x 2.2 m: clapboard, a door, a dark window; the lit window is a separate glow mesh) */
export const houseTex = () => ctex("onHouse", 1024, 768, (g, r) => {
  g.fillStyle = "#5a5a7a"; g.fillRect(0, 0, 1024, 768);
  for (let y = 0; y < 768; y += 36) { g.fillStyle = "rgba(20,20,40,0.5)"; g.fillRect(0, y + 30, 1024, 6); g.fillStyle = "rgba(200,210,255,0.08)"; g.fillRect(0, y, 1024, 4); }
  g.fillStyle = "#2a2440"; g.fillRect(620, 380, 150, 388); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(620, 380, 150, 388);
  g.fillStyle = "#d8b060"; g.beginPath(); g.arc(745, 580, 8, 0, 7); g.fill();
  g.fillStyle = "#1a1a30"; g.fillRect(830, 300, 130, 120); g.strokeRect(830, 300, 130, 120);
  noise(g, 0, 0, 1024, 768, r, 6000, 0.05);
});
/** a SCARECROW face sack (with its own tiny swim goggles: gag) on alpha */
export const scarecrowTex = () => ctex("onScarecrow", 512, 768, (g) => {
  g.clearRect(0, 0, 512, 768);
  // hat
  g.fillStyle = "#6a4a2a"; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.moveTo(60, 200); g.lineTo(452, 200); g.lineTo(380, 170); g.lineTo(340, 40); g.lineTo(170, 40); g.lineTo(132, 170); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#c83a2a"; g.fillRect(140, 150, 232, 24); g.strokeRect(140, 150, 232, 24);
  // sack head
  g.fillStyle = "#d8c08a"; ell(g, 256, 330, 140, 130); g.fill(); g.stroke();
  for (let i = 0; i < 10; i++) wob(g, [[150 + i * 22, 220], [140 + i * 24, 260]], 3, "rgba(120,90,50,0.6)");
  // the GOGGLES (two round blue lenses + a strap)
  g.fillStyle = "#3a3a4a"; g.fillRect(110, 300, 292, 24);
  for (const x of [196, 316]) { g.fillStyle = "#6ad0f0"; g.beginPath(); g.arc(x, 312, 50, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = "#e8402a"; g.stroke(); g.fillStyle = "rgba(255,255,255,0.75)"; ell(g, x - 16, 296, 16, 9, -0.6); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(x + 6, 318, 12, 0, 7); g.fill(); }
  g.lineWidth = 6; g.strokeStyle = INK; wob(g, [[196, 400], [230, 412], [280, 412], [316, 398]], 6, INK);
  for (let i = 0; i < 6; i++) wob(g, [[208 + i * 18, 404], [208 + i * 18, 420]], 4, INK); // stitched grin
  // shirt + straw
  g.fillStyle = "#4a6ab0"; g.beginPath(); g.moveTo(256, 440); g.lineTo(20, 500); g.lineTo(40, 580); g.lineTo(170, 560); g.lineTo(180, 768); g.lineTo(332, 768); g.lineTo(342, 560); g.lineTo(472, 580); g.lineTo(492, 500); g.closePath(); g.fill(); g.lineWidth = 8; g.stroke();
  for (let k = 0; k < 4; k++) { g.fillStyle = "#c83a2a"; g.fillRect(200 + (k % 2) * 60, 600 + k * 30, 50, 22); }
  for (const x of [20, 492]) for (let i = 0; i < 6; i++) wob(g, [[x, 530], [x + (x < 256 ? -30 : 30), 510 + i * 14]], 4, "#e8c060");
});
export { clampT };
