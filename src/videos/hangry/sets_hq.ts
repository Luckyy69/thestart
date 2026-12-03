// OWNER: agent a (sets). BRAIN HQ = the brain's FUEL ROOM + canteen (local to HQ, sets_layout HQD; shots 2-4 "hq" -> "alarm"
// 128-136 -> "hq" 148-160 -> "alarm" 246-254; ONE timeline: everything here is a function of the global t, so the seamless
// boundaries 153 / 215 never change a thing). Chili's final HQ shell (honey-wainscot sage wallpaper, dusty boards, the pink
// brain-fold ceiling, its own sets_kit imat light rig) re-dressed in three zones along the FRONT WALL (z HQ_FRONT):
//   LEFT  THE TANK CORNER (x < -1.05): white pantry TILES to 2.7 m behind body's SUGAR TANK, a hexagon-tiled floor disc under
//         it, a narrow GAUGE PANEL of little round dials + bulbs (no words) left of the tank (low: clear of the watermark
//         corner of the tank framings).
//   MID   THE DINING NOOK (x -1.05 .. 0.6): a warm peach ARCHED ALCOVE behind the brain (calm + plain behind its face), two
//         framed picture MENUS (a cube / a cake / a lollipop; a sugar cube with a heart) at its sides, two brass sconces, a
//         braided rug under its table. Props' "20 %" PIE sign (PIE_L) sits on plain wallpaper above the alcove (CLEAR).
//   RIGHT THE CONTROL CORNER (x > 0.6): a dark plum PADDED wall, a yellow + black CHEVRON "danger" band, a HAZARD-striped
//         floor mat under props' EMERGENCY LEVER, brass pipe brackets along body's pipe run (PIPE_K), the STRESS shelf
//         (SHELF_L) kept clear.
// Own light rig (sets_kit imat) per look: hq (warm dim practicals + the tank's golden SYRUP glow, which dims as the level
// drops + the orange PIPE glow as the hormones flow), alarm (a RED wash, two red lights sweeping from the alarm lamps on
// hqAt.spin: >= 6 frames per sweep; faces readable). HQD's camera space EMPTY; the tank / brain / officer floor clear.
import * as THREE from "three";
import { HQ, Look, SIREN_L, PIE_L, PIE_R, SHELF_L, PIPE_K, TANK_L, TANK_R, TDIAL_L, BTABLE_L, LEVER_L, hqAt } from "./story";
import { ctex } from "../bridge/paint";
import { HQD, rigAt } from "./sets_layout";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, LDef, rrect } from "./sets_kit";
import { dzPal } from "./sets_dzkit";

const D = HQD, FZ = D.front, BZ = D.backZ, X0 = -D.halfW, X1 = D.halfW, CEIL = D.h;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(HQ[0] + x, HQ[1] + y, HQ[2] + z);
const INK = "#1c1420", TAU = Math.PI * 2;
/** the zone borders on the front wall */
const ZL = -1.05, ZR = 0.6, TILE_H = 2.7;
/** keep-outs on the front wall: the PIE sign disc, the shelf box, the alarm lamps */
const kept = (x: number, y: number, pad = 0) =>
  Math.hypot(x - PIE_L[0], y - PIE_L[1]) < PIE_R + 0.35 + pad ||
  (x > SHELF_L[0] - 0.85 - pad && x < SHELF_L[0] + 0.85 + pad && y > SHELF_L[1] - 0.5 - pad && y < SHELF_L[1] + 0.75 + pad) ||
  SIREN_L.some((s) => Math.hypot(x - s[0], y - s[1]) < 0.45 + pad);

// ---------------------------------------------------------------- textures
const hqWallTex = () => ctex("hgHqWall", 512, 1536, (g, r) => {
  const H = 1536, py = H / 3;
  g.fillStyle = "#b9c9a4"; g.fillRect(0, 0, 512, H);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(160,180,140,0.45)"; g.fillRect(x, 0, 30, H); }
  for (let j = 0; j < 14; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + (j % 2 ? 64 : 0) + 32, y = j * 100 + 40;
    g.strokeStyle = "rgba(120,90,110,0.5)"; g.lineWidth = 3; g.fillStyle = "rgba(200,120,150,0.55)";
    g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill();
    for (let k = 0; k < 4; k++) { const a = k * 1.6 + j; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14 * Math.cos(a + 0.4), y + 14 * Math.sin(a + 0.4), x + 22 * Math.cos(a), y + 22 * Math.sin(a)); g.stroke(); }
  }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(90,100,70,${r() * 0.08})`; g.fillRect(r() * 512, r() * H, 6, 6); }
  const d0 = H - 0.85 * py;
  g.fillStyle = "#b07440"; g.fillRect(0, d0, 512, H - d0);
  for (let x = 0; x < 512; x += 128) {
    g.fillStyle = "#9a6232"; rrect(g, x + 16, d0 + 30, 96, H - d0 - 60, 8); g.fill();
    g.strokeStyle = "rgba(60,30,10,0.7)"; g.lineWidth = 4; rrect(g, x + 16, d0 + 30, 96, H - d0 - 60, 8); g.stroke();
    g.fillStyle = "rgba(255,220,160,0.25)"; g.fillRect(x + 20, d0 + 34, 88, 6);
  }
  g.fillStyle = "#7a4a22"; g.fillRect(0, d0 - 16, 512, 18); g.fillStyle = INK; g.fillRect(0, d0 - 18, 512, 4);
  g.fillStyle = "#6a3c1a"; g.fillRect(0, H - 26, 512, 26);
});
/** the plain wallpaper (no wainscot) for the front wall above the tiles + round the pie (tile 1.2 m) */
const paperTex = () => ctex("hgHqPaper", 512, 512, (g, r) => {
  g.fillStyle = "#b9c9a4"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(160,180,140,0.45)"; g.fillRect(x, 0, 30, 512); }
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + (j % 2 ? 64 : 0) + 32, y = j * 102 + 50;
    g.fillStyle = "rgba(200,120,150,0.4)"; g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill();
  }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(90,100,70,${r() * 0.07})`; g.fillRect(r() * 512, r() * 512, 6, 6); }
});
const hqFloorTex = () => ctex("hgHqFloor", 512, 512, (g, r) => {
  const n = 6, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#c08a54", "#b47e4a", "#c99460", "#ad7644"][i % 4]; g.fillRect(i * w, 0, w, 512);
    for (let k = 0; k < 10; k++) { g.strokeStyle = "rgba(90,50,20,0.18)"; g.lineWidth = 2; g.beginPath(); const x = i * w + 6 + r() * (w - 12); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); g.stroke(); }
    g.fillStyle = "rgba(40,20,10,0.75)"; g.fillRect(i * w, 0, 3, 512); g.fillRect(i * w, r() * 512, w, 3);
  }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(230,220,200,${0.05 + r() * 0.12})`; g.beginPath(); g.arc(r() * 512, r() * 512, 1 + r() * 3, 0, TAU); g.fill(); }
});
/** white subway pantry tiles (0.1 x 0.2 m; 1.2 m tile) with a honey border course */
const subwayTex = () => ctex("hgHqSubway", 512, 512, (g, r) => {
  g.fillStyle = "#c8c0b0"; g.fillRect(0, 0, 512, 512);
  const th = 512 / 12, tw = th * 2;
  for (let j = 0; j < 12; j++) for (let i = -1; i < 7; i++) {
    const x = i * tw + (j % 2 ? tw / 2 : 0), y = j * th, l = 240 + Math.floor(r() * 12);
    g.fillStyle = `rgb(${l},${l - 6},${l - 18})`; rrect(g, x + 2, y + 2, tw - 4, th - 4, 5); g.fill();
    g.fillStyle = "rgba(255,255,255,0.55)"; g.fillRect(x + 6, y + 5, tw * 0.4, 3);
  }
});
/** hexagon floor tiles (cream + sage) for the disc under the tank */
const hexTex = () => ctex("hgHqHex", 512, 512, (g) => {
  g.fillStyle = "#6a6a5a"; g.fillRect(0, 0, 512, 512);
  const s = 32, h = s * Math.sqrt(3);
  for (let j = -1; j < 512 / h + 1; j++) for (let i = -1; i < 512 / (s * 1.5) + 1; i++) {
    const cx = i * s * 1.5, cy = j * h + (i % 2 ? h / 2 : 0);
    g.fillStyle = (i * 7 + j * 3) % 5 === 0 ? "#8fae8a" : "#f0e8d8"; g.beginPath();
    for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; g.lineTo(cx + Math.cos(a) * (s - 3), cy + Math.sin(a) * (s - 3)); }
    g.closePath(); g.fill();
  }
});
/** the padded wall: quilted diamond tufting in deep plum, buttons, a soft sheen (tile 1.2 x 1.2 m) */
const padTex = () => ctex("hgHqPad", 512, 512, (g, r) => {
  g.fillStyle = "#4e2a46"; g.fillRect(0, 0, 512, 512);
  const n = 4, s = 512 / n;
  for (let j = -1; j <= n * 2; j++) for (let i = -1; i <= n; i++) {
    const cx = i * s + (j % 2 ? s / 2 : 0), cy = (j * s) / 2;
    const gr = g.createRadialGradient(cx - s * 0.1, cy - s * 0.12, 4, cx, cy, s * 0.62); gr.addColorStop(0, "#7a4672"); gr.addColorStop(0.6, "#5a3254"); gr.addColorStop(1, "#3e1e38");
    g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy - s * 0.5); g.lineTo(cx + s * 0.5, cy); g.lineTo(cx, cy + s * 0.5); g.lineTo(cx - s * 0.5, cy); g.closePath(); g.fill();
    g.strokeStyle = "rgba(30,12,28,0.7)"; g.lineWidth = 3; g.stroke();
  }
  for (let j = -1; j <= n * 2; j++) for (let i = -1; i <= n; i++) {
    const cx = i * s + (j % 2 ? 0 : s / 2), cy = (j * s) / 2;
    g.fillStyle = "#24101e"; g.beginPath(); g.arc(cx, cy, 7, 0, TAU); g.fill(); g.fillStyle = "#c89ab8"; g.beginPath(); g.arc(cx - 2, cy - 2, 2.5, 0, TAU); g.fill();
  }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,220,255" : "20,0,20"},${r() * 0.05})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** the warm peach ALCOVE plaster (soft, calm: behind the brain's face) */
const alcoveTex = () => ctex("hgHqAlc", 512, 512, (g, r) => {
  const gr = g.createRadialGradient(256, 200, 20, 256, 260, 380); gr.addColorStop(0, "#ffd8a8"); gr.addColorStop(1, "#f0b888");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,240,220" : "160,90,60"},${0.04 * r()})`; g.fillRect(r() * 512, r() * 512, 4, 4); }
});
/** yellow + black CHEVRONS ("danger" band + the hazard mat) */
const chevTex = () => ctex("hgHqChev", 256, 64, (g) => {
  g.fillStyle = "#1e1a1e"; g.fillRect(0, 0, 256, 64);
  g.fillStyle = "#ffc82a";
  for (let i = -1; i < 9; i++) { const x = i * 32; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 16, 0); g.lineTo(x + 32, 32); g.lineTo(x + 16, 64); g.lineTo(x, 64); g.lineTo(x + 16, 32); g.closePath(); g.fill(); }
});
const hazTex = () => ctex("hgHqHaz", 256, 256, (g) => {
  g.fillStyle = "#1e1a1e"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#ffc82a";
  for (let i = -8; i < 8; i++) { g.beginPath(); g.moveTo(i * 48, 0); g.lineTo(i * 48 + 24, 0); g.lineTo(i * 48 + 24 + 256, 256); g.lineTo(i * 48 + 256, 256); g.closePath(); g.fill(); }
  g.strokeStyle = "#1e1a1e"; g.lineWidth = 18; g.strokeRect(0, 0, 256, 256);
});
/** a little round GAUGE (no words): brass rim, cream face, green / amber / red zones, a needle */
const dialTex = (k: number) => ctex("hgHqDial" + k, 256, 256, (g) => {
  g.fillStyle = "#d8a83a"; g.beginPath(); g.arc(128, 128, 126, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#fbf3dc"; g.beginPath(); g.arc(128, 128, 106, 0, TAU); g.fill(); g.lineWidth = 3; g.stroke();
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  g.lineWidth = 16;
  for (const [u0, u1, c] of [[0, 0.5, "#3cae5a"], [0.5, 0.75, "#f0b83a"], [0.75, 1, "#d42a2a"]] as [number, number, string][]) { g.strokeStyle = c; g.beginPath(); g.arc(128, 128, 80, a0 + (a1 - a0) * u0, a0 + (a1 - a0) * u1); g.stroke(); }
  for (let i = 0; i <= 16; i++) { const a = a0 + ((a1 - a0) * i) / 16; g.strokeStyle = INK; g.lineWidth = i % 4 ? 2 : 4; g.beginPath(); g.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.lineTo(128 + Math.cos(a) * 102, 128 + Math.sin(a) * 102); g.stroke(); }
  // a tiny sugar-cube icon
  g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 3; g.fillRect(114, 160, 28, 28); g.strokeRect(114, 160, 28, 28);
  const na = a0 + (a1 - a0) * k;
  g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(na) * 78, 128 + Math.sin(na) * 78); g.stroke();
  g.fillStyle = "#d42a2a"; g.beginPath(); g.arc(128, 128, 10, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.4)"; g.beginPath(); g.ellipse(96, 80, 36, 16, -0.6, 0, TAU); g.fill();
});
/** the picture MENUS (no words): 0 = a sugar cube, a cake slice, a lollipop stacked; 1 = a sugar cube with a heart */
const menuTex = (k: 0 | 1) => ctex("hgHqMenu" + k, 256, 384, (g) => {
  g.fillStyle = "#c8923a"; g.fillRect(0, 0, 256, 384); g.fillStyle = "#2c3a34"; g.fillRect(16, 16, 224, 352);
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 250, 378);
  const chalk = "rgba(250,246,232,0.95)"; g.lineCap = "round"; g.lineJoin = "round";
  const cube = (x: number, y: number, s: number) => {
    g.fillStyle = "#fffaf0"; g.strokeStyle = chalk; g.lineWidth = 5;
    g.beginPath(); g.moveTo(x - s, y - s * 0.4); g.lineTo(x, y - s * 0.9); g.lineTo(x + s, y - s * 0.4); g.lineTo(x + s, y + s * 0.6); g.lineTo(x, y + s * 1.1); g.lineTo(x - s, y + s * 0.6); g.closePath(); g.fill();
    g.strokeStyle = "#c8c0d0"; g.beginPath(); g.moveTo(x - s, y - s * 0.4); g.lineTo(x, y + s * 0.1); g.lineTo(x + s, y - s * 0.4); g.moveTo(x, y + s * 0.1); g.lineTo(x, y + s * 1.1); g.stroke();
  };
  if (k === 0) {
    cube(128, 80, 34);
    g.fillStyle = "#f0a0b0"; g.beginPath(); g.moveTo(80, 230); g.lineTo(176, 200); g.lineTo(176, 240); g.lineTo(80, 262); g.closePath(); g.fill();
    g.fillStyle = "#fff4e0"; g.beginPath(); g.moveTo(80, 230); g.lineTo(176, 200); g.lineTo(166, 190); g.lineTo(84, 220); g.fill();
    g.fillStyle = "#e8241e"; g.beginPath(); g.arc(150, 192, 9, 0, TAU); g.fill();
    g.strokeStyle = chalk; g.lineWidth = 6; g.beginPath(); g.moveTo(128, 300); g.lineTo(128, 352); g.stroke();
    for (let i = 0; i < 4; i++) { g.strokeStyle = ["#ff6a9a", "#ffe04a", "#6ad0ff", "#9aff8a"][i]; g.lineWidth = 7; g.beginPath(); g.arc(128, 300, 30 - i * 7, 0, TAU); g.stroke(); }
  } else {
    cube(128, 200, 56);
    g.fillStyle = "#ff6a8a"; g.beginPath(); g.moveTo(128, 120); g.bezierCurveTo(92, 92, 100, 56, 128, 74); g.bezierCurveTo(156, 56, 164, 92, 128, 120); g.fill();
    for (const [x, y] of [[60, 300], [196, 300], [128, 330]] as [number, number][]) { g.strokeStyle = "rgba(255,220,120,0.9)"; g.lineWidth = 4; g.beginPath(); for (let a = 0; a < 4; a++) { g.moveTo(x, y); g.lineTo(x + Math.cos(a * 1.57) * 12, y + Math.sin(a * 1.57) * 12); } g.stroke(); }
  }
});

// ---------------------------------------------------------------- the rig per look
type Rig = { au: C3; ad: C3; lamp: C3; syrup: C3; red: C3; fill: C3; bulb: C3; bulbRed: C3; em: number; pipe: C3 };
const RIGS: Partial<Record<Look, Rig>> = {
  // the dim, cosy fuel room: warm sconces + pendants, the tank's golden syrup glow, a cool fill from the camera side
  hq: { au: [0.3, 0.24, 0.28], ad: [0.2, 0.13, 0.09], lamp: [1.35, 0.92, 0.5], syrup: [1.5, 0.95, 0.3], red: [0, 0, 0], fill: [0.18, 0.2, 0.34], bulb: [0.25, 1.6, 0.45], bulbRed: [0.6, 0.08, 0.06], em: 1, pipe: [1.4, 0.55, 0.12] },
  // RED ALARM: the room washed red, maroon shade, the practicals tinted, two red beams sweeping from the alarm lamps
  alarm: { au: [0.6, 0.15, 0.17], ad: [0.34, 0.06, 0.08], lamp: [1.45, 0.58, 0.44], syrup: [1.5, 0.6, 0.2], red: [3.0, 0.35, 0.25], fill: [0.3, 0.14, 0.2], bulb: [0.25, 0.4, 0.2], bulbRed: [2.4, 0.25, 0.15], em: 1, pipe: [1.6, 0.5, 0.1] },
};

export class HqShell {
  root = new THREE.Group();
  private S = lset();
  private sconceEm: THREE.ShaderMaterial; private pendEm: THREE.ShaderMaterial; private bulbG: THREE.ShaderMaterial; private bulbR: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...HQ);
    const wallM = imat(S, { map: hqWallTex(), rep: [1, 1 / 3], rim: 0.04 }), floorM = imat(S, { map: hqFloorTex(), rep: [0.8, 0.8], spec: 40, specK: 0.25 });
    const padM = imat(S, { map: padTex(), rep: [1 / 1.2, 1 / 1.2], spec: 18, specK: 0.12, rim: 0.08 });
    const paperM = imat(S, { map: paperTex(), rep: [1 / 1.2, 1 / 1.2], rim: 0.04 });
    const tileM = imat(S, { map: subwayTex(), rep: [1 / 1.2, 1 / 1.2], spec: 70, specK: 0.45 });
    // ---- the shell: the floor, the front wall in its three zones, the side + back walls, the pink brain-fold ceiling ----
    b.add(flat(X0, FZ, X1, BZ, 0), floorM);
    b.add(wallZ(X0, ZL, 0, TILE_H, FZ), tileM);
    b.add(wallZ(X0, ZR, TILE_H, CEIL, FZ), paperM);
    b.add(wallZ(ZL, ZR, 0, TILE_H, FZ), paperM);
    b.add(wallZ(ZR, X1, 0, CEIL, FZ), padM);
    b.add(wallZ(X0, X1, 0, CEIL, BZ), wallM);
    b.add(wallX(X0, FZ, BZ, 0, CEIL), wallM);
    b.add(wallX(X1, FZ, BZ, 0, CEIL), wallM);
    b.add(flat(X0, FZ, X1, BZ, CEIL), P.cut, undefined, "#ffb8c8");
    for (let i = 0; i < 16; i++) c.add(new THREE.SphereGeometry(0.34 + (i % 3) * 0.06, 14, 8, 0, TAU, 0, Math.PI / 2), P.paint, TRS(-3.2 + (i % 8) * 0.9, CEIL + 0.02, -2.4 + Math.floor(i / 8) * 1.6 + ((i * 37) % 5) * 0.12, 0, Math.PI, 0, [1.3, 0.45, 1.1]), "#f4a8b8");
    for (let i = 0; i < 9; i++) c.add(new THREE.CapsuleGeometry(0.09, 1.2, 4, 10), P.paint, TRS(-3.2 + i * 0.8, CEIL - 0.03, FZ + 0.35, 0.3 * Math.sin(i), 0, Math.PI / 2), "#e88aa0");
    const wood = P.wood;
    // the skirting + the crown rail along the front wall; the honey zone posts
    c.box(wood, X0, 0, FZ, X1, 0.14, FZ + 0.05, "#7a4a22");
    c.box(wood, X0, CEIL - 0.1, FZ, X1, CEIL, FZ + 0.06, "#7a4a22");
    for (const x of [ZL, ZR]) c.box(wood, x - 0.05, 0, FZ, x + 0.05, TILE_H + 0.06, FZ + 0.06, "#b8824a");
    c.box(wood, X0, TILE_H - 0.03, FZ, ZR, TILE_H + 0.05, FZ + 0.06, "#b8824a");                                     // the tiles' honey cap rail
    // ================================================== LEFT: the tank corner (tile disc, the gauge panel)
    {
      c.add(new THREE.CircleGeometry(TANK_R + 0.45, 40), imat(S, { map: hexTex(), rep: [1.5, 1.5], spec: 50, specK: 0.3 }), TRS(TANK_L[0], 0.004, TANK_L[2], 0, -Math.PI / 2), "#ffffff");
      c.torus(P.brass, TANK_R + 0.45, 0.02, TRS(TANK_L[0], 0.006, TANK_L[2], 0, Math.PI / 2), "#c8923a");
      // the narrow GAUGE PANEL left of the tank: three little dials + a column of bulbs (low: y 0.7 .. 2.45)
      const px = -3.55, y0 = 0.7, y1 = 2.45;
      c.rbox(P.wood, 0.62, y1 - y0, 0.06, 0.03, TRS(px, (y0 + y1) / 2, FZ + 0.03), "#5a3420");
      c.rbox(P.brass, 0.68, y1 - y0 + 0.06, 0.03, 0.02, TRS(px, (y0 + y1) / 2, FZ + 0.01), "#c8923a");
      ([[px - 0.1, 2.15, 0.17, 0.75], [px - 0.1, 1.7, 0.15, 0.4], [px - 0.1, 1.26, 0.17, 0.6]] as [number, number, number, number][]).forEach(([x, y, rr, k]) => {
        c.cyl(P.brass, rr * 1.02, rr * 1.06, 0.06, 28, TRS(x, y, FZ + 0.09, 0, Math.PI / 2), "#d8a83a");
        c.add(new THREE.CircleGeometry(rr, 36), imat(S, { map: dialTex(k), self: [0.12, 0.1, 0.08], spec: 60, specK: 0.5 }), TRS(x, y, FZ + 0.122));
      });
      this.bulbG = imat(S, { em: [0.25, 1.6, 0.45] }); this.bulbR = imat(S, { em: [0.6, 0.08, 0.06] });
      for (let i = 0; i < 6; i++) {
        const x = px + 0.2, y = 0.9 + i * 0.27, red = i % 3 === 0;
        c.cyl(P.metal, 0.04, 0.045, 0.03, 12, TRS(x, y, FZ + 0.075, 0, Math.PI / 2), "#3a3a42");
        c.add(new THREE.SphereGeometry(0.032, 12, 8, 0, TAU, 0, Math.PI / 2), red ? this.bulbR : this.bulbG, TRS(x, y, FZ + 0.09, 0, Math.PI / 2), "#ffffff");
      }
      // a brass pipe stub + valve wheel low on the tiles (the tank's feed: decorative)
      c.rod(P.brass, v3(-3.0, 0.4, FZ + 0.02), v3(-3.0, 0.4, FZ + 0.3), 0.05, 12, "#c8923a");
      c.torus(P.paint, 0.11, 0.018, TRS(-3.0, 0.4, FZ + 0.32), "#d82a2a");
      for (let k = 0; k < 3; k++) c.rod(P.paint, v3(-3.0, 0.4, FZ + 0.32), v3(-3.0 + 0.11 * Math.cos(k * 2.1), 0.4 + 0.11 * Math.sin(k * 2.1), FZ + 0.32), 0.01, 5, "#d82a2a");
    }
    // ================================================== MID: the dining NOOK (the arched alcove, menus, sconces, rug)
    {
      const ax = (ZL + ZR) / 2, aw = 1.3, ay0 = 0.85, ay1 = 2.3, cr = aw / 2;
      const sh = new THREE.Shape();
      sh.moveTo(-aw / 2, 0); sh.lineTo(aw / 2, 0); sh.lineTo(aw / 2, ay1 - ay0 - cr); sh.absarc(0, ay1 - ay0 - cr, cr, 0, Math.PI, false); sh.lineTo(-aw / 2, 0);
      const ag = new THREE.ShapeGeometry(sh, 24), auv = ag.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < auv.count; i++) auv.setXY(i, auv.getX(i) / aw + 0.5, auv.getY(i) / (ay1 - ay0));
      c.add(ag, imat(S, { map: alcoveTex(), rim: 0.03 }), TRS(ax, ay0, FZ + 0.012), "#ffffff");
      // its honey moulding (an arch of short segments) + the sill
      const N = 20;
      for (let i = 0; i < N; i++) {
        const a0 = (i / N) * Math.PI, a1 = ((i + 1) / N) * Math.PI, yc = ay0 + ay1 - ay0 - cr;
        c.rod(wood, v3(ax + Math.cos(a0) * (cr + 0.03), yc + Math.sin(a0) * (cr + 0.03), FZ + 0.03), v3(ax + Math.cos(a1) * (cr + 0.03), yc + Math.sin(a1) * (cr + 0.03), FZ + 0.03), 0.03, 6, "#b8824a");
      }
      for (const s of [-1, 1]) c.box(wood, ax + s * (aw / 2) - 0.03, ay0, FZ, ax + s * (aw / 2) + 0.03, ay1 - cr, FZ + 0.06, "#b8824a");
      c.box(wood, ax - aw / 2 - 0.08, ay0 - 0.05, FZ, ax + aw / 2 + 0.08, ay0, FZ + 0.1, "#9a6232");
      // the honey wainscot under the alcove (plain boards)
      c.box(wood, ZL + 0.05, 0.14, FZ, ZR - 0.05, ay0 - 0.05, FZ + 0.03, "#c08a54");
      for (let x = ZL + 0.2; x < ZR - 0.1; x += 0.24) c.box(wood, x - 0.006, 0.14, FZ + 0.03, x + 0.006, ay0 - 0.05, FZ + 0.034, "#8a5a30");
      // two framed picture MENUS at the alcove's sides (no words)
      for (const [x, k] of [[ZL - 0.32, 0], [ZR + 0.32, 1]] as [number, 0 | 1][]) c.add(new THREE.PlaneGeometry(0.4, 0.6), imat(S, { map: menuTex(k), self: [0.12, 0.1, 0.08], rim: 0.04 }), TRS(x, 1.72, FZ + 0.02), "#ffffff");
      // two brass SCONCES high beside the alcove (outside the pie's keep-out)
      this.sconceEm = imat(S, { em: [1.6, 1.0, 0.5] });
      for (const sx of [ZL - 0.32, ZR + 0.32]) {
        c.cyl(P.brass, 0.06, 0.06, 0.03, 16, TRS(sx, 2.38, FZ + 0.015, 0, Math.PI / 2), "#e8b84a");
        c.rod(P.brass, v3(sx, 2.38, FZ + 0.03), v3(sx, 2.43, FZ + 0.17), 0.014, 6, "#e8b84a");
        c.lathe(this.sconceEm, [[0.001, 0.13], [0.06, 0.13], [0.1, 0.0], [0.001, 0.0]], TRS(sx, 2.43, FZ + 0.2), 18, "#ffffff");
        c.lathe(P.paint, [[0.06, 0.135], [0.101, -0.005], [0.105, -0.005], [0.064, 0.135]], TRS(sx, 2.43, FZ + 0.2), 18, "#7a2a3a");
      }
      // the braided RUG under the brain's table
      for (const [rr, col, dy] of [[1.0, "#7a3a2a", 0.004], [0.92, "#e8c86a", 0.006], [0.84, "#8a4a3a", 0.008], [0.5, "#e8c86a", 0.01], [0.44, "#7a3a2a", 0.012]] as [number, string, number][])
        c.add(new THREE.CircleGeometry(rr, 48), P.cloth, TRS(BTABLE_L[0], dy, BTABLE_L[2] - 0.2, 0, -Math.PI / 2, 0, [1.35, 0.85, 1]), col);
    }
    // ================================================== RIGHT: the control corner (battens, chevron band, hazard mat, pipe brackets)
    {
      for (const x of [1.2, 3.0, 3.6]) for (let y = 0.14; y < CEIL - 0.1; y += 0.1) if (!kept(x, y + 0.05, 0.08)) c.box(wood, x - 0.025, y, FZ, x + 0.025, y + 0.1, FZ + 0.035, "#b8824a");
      const chev = imat(S, { map: chevTex(), rep: [1, 1], self: [0.15, 0.13, 0.05], rim: 0.04 });
      const cg = new THREE.PlaneGeometry(X1 - ZR - 0.06, 0.16), cuv = cg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < cuv.count; i++) cuv.setX(i, (cuv.getX(i) * (X1 - ZR)) / 0.64);
      c.add(cg, chev, TRS((ZR + X1) / 2, 1.02, FZ + 0.04), "#ffffff");
      c.box(wood, ZR, 0.92, FZ, X1, 0.94, FZ + 0.05, "#b8824a"); c.box(wood, ZR, 1.1, FZ, X1, 1.12, FZ + 0.05, "#b8824a");
      // the HAZARD-striped rubber mat under the lever
      c.rbox(P.rubber, 1.2, 0.02, 1.0, 0.008, TRS(LEVER_L[0], 0.01, LEVER_L[2] - 0.05), "#2a2626");
      c.add(new THREE.PlaneGeometry(1.08, 0.88), imat(S, { map: hazTex(), self: [0.12, 0.1, 0.04], spec: 30, specK: 0.2 }), TRS(LEVER_L[0], 0.021, LEVER_L[2] - 0.05, 0, -Math.PI / 2), "#ffffff");
      // brass pipe BRACKETS on the wall behind body's pipe run (plates + short arms to the pipe's axis)
      const pz = PIPE_K[0][2];
      const brk = (x: number, y: number) => { c.rbox(P.brass, 0.14, 0.14, 0.02, 0.01, TRS(x, y, FZ + 0.01), "#c8923a"); c.rod(P.brass, v3(x, y, FZ + 0.02), v3(x, y, pz - 0.07), 0.018, 8, "#c8923a"); };
      for (const y of [3.2, 3.9]) brk(PIPE_K[0][0], y);
      for (let x = PIPE_K[1][0] - 1.0; x > PIPE_K[2][0] + 0.3; x -= 1.2) if (!kept(x, PIPE_K[1][1])) brk(x, PIPE_K[1][1]);
      // a red fire BUCKET + a first-aid tin on a little shelf (low, right of the shelf's column)
      c.lathe(P.paint, [[0.001, 0], [0.13, 0], [0.17, 0.34], [0.18, 0.34], [0.14, 0.02], [0.001, 0.02]], TRS(3.45, 0.55, FZ + 0.22), 20, "#d82a2a");
      c.rod(P.metal, v3(3.45, 1.2, FZ + 0.03), v3(3.45, 1.0, FZ + 0.22), 0.008, 5, "#8a8a92");
      c.cyl(P.paint, 0.16, 0.16, 0.02, 18, TRS(3.45, 0.84, FZ + 0.22), "#e8d8a8");
    }
    // ---- two green pendant shades high at the sides (outside the camera space) ----
    this.pendEm = imat(S, { em: [2.0, 1.5, 0.8] });
    for (const sx of [-3.2, 3.2]) {
      c.rod(P.metal, v3(sx, CEIL, -1.0), v3(sx, 4.62, -1.0), 0.006, 4, "#3a3a42");
      c.lathe(P.paint, [[0.001, 0.2], [0.06, 0.2], [0.2, 0.02], [0.22, 0], [0.2, 0.01], [0.001, 0.18]], TRS(sx, 4.42, -1.0), 20, "#2f7a52");
      c.sph(this.pendEm, TRS(sx, 4.43, -1.0, 0, 0, 0, 0.06), 10);
    }
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (rigAt(RIGS as Record<string, Rig>, id, f) ?? RIGS.hq) as Rig, st = hqAt(id, t);
    S.u.uMapK.value = 0; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.25; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).set(0, 1, 0); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...HQ);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, FZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, BZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.55; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];
    // the alarm lamps' sweeping red lights: a light circling in front of each lamp (one turn per 16 frames: story hqAt.spin)
    const sp = st.spin, on = st.alarm;
    const sw = (i: number) => { const s = SIREN_L[i], a = sp + i * Math.PI; return W(s[0] + 1.0 * Math.cos(a), s[1] - 1.4, s[2] + 0.6 + 0.8 * Math.abs(Math.sin(a))); };
    const syr = 0.35 + 0.65 * st.sugar, flow = st.flow;
    const L: LDef[] = [
      { p: W(ZL - 0.32, 2.43, FZ + 0.35), c: k3(rg.lamp, 0.55), r: 1.4 },                                   // the nook's sconces
      { p: W(ZR + 0.32, 2.43, FZ + 0.35), c: k3(rg.lamp, 0.55), r: 1.4 },
      { p: W(TANK_L[0] + 0.2, 1.4, TANK_L[2] + TANK_R + 0.35), c: k3(rg.syrup, 0.75 * syr), r: 1.9 },        // the tank's golden SYRUP glow
      { p: W(TANK_L[0], 0.4, TANK_L[2]), c: k3(rg.syrup, 0.45 * syr), r: 1.3 },                              // ... its pool on the hex floor
      { p: W(-3.2, 4.3, -1.0), c: k3(rg.lamp, 0.8), r: 2.4 },                                                // the pendants
      { p: W(3.2, 4.3, -1.0), c: k3(rg.lamp, 0.8), r: 2.4 },
      { p: W(0.2, 2.6, 3.4), c: rg.fill, r: 4.5 },                                                           // a soft cool fill from the camera side
      { p: sw(0), c: k3(rg.red, on), r: 2.6 },                                                               // the alarm sweeps
      { p: sw(1), c: k3(rg.red, on), r: 2.6 },
      { p: W(BTABLE_L[0], 1.9, BTABLE_L[2] - 0.2), c: k3(rg.lamp, 0.35), r: 1.3 },                           // a warm pool on the brain's table
      { p: W(PIPE_K[0][0] - 0.1, 2.4 + 2.0 * flow, PIPE_K[0][2] + 0.45), c: k3(rg.pipe, 0.9 * Math.min(1, flow * 3)), r: 1.6 },      // the hormone flow up the pipe
      { p: W(PIPE_K[1][0] - 5.6 * Math.max(0, flow - 0.4) / 0.6, PIPE_K[1][1] - 0.3, PIPE_K[1][2] + 0.45), c: k3(rg.pipe, 0.8 * Math.min(1, Math.max(0, flow - 0.35) * 3)), r: 1.6 },   // ... along the top run
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.sconceEm.uniforms.uEm.value as THREE.Vector3).set(1.7 * rg.em, 1.05 * rg.em, 0.5 * rg.em);
    (this.pendEm.uniforms.uEm.value as THREE.Vector3).set(2.0 * rg.em, 1.5 * rg.em, 0.8 * rg.em);
    (this.bulbG.uniforms.uEm.value as THREE.Vector3).set(...rg.bulb);
    (this.bulbR.uniforms.uEm.value as THREE.Vector3).set(...rg.bulbRed);
  }
}
void TDIAL_L;
