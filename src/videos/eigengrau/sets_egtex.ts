// OWNER: agent a (sets). "Own Grey" painted textures (canvas, drawn once, cached by key; every key starts "eg"):
//   HOME  egWall (periwinkle star wallpaper, LOW contrast: the watermark corner stays calm), egFloor (honey boards), egRug (a round
//         rag rug), egDuvet (a striped duvet), egOut (the evening garden + THE LOW SUN beyond the window), egMob* (the star mobile's felt
//         pieces), egBooks (book spines, no words), egMoth (the lamp's moth).
//   EYE   egIris (BEAN's iris = fx_port drawIris, the pupil cut out: the PUPIL GATE's face), egScl (the sclera round it), egField (the
//         retina field: soft hex cells + chalk row lines + the cable gutter), egStand (the stands' seat rows), egHqWall / egHqFloor
//         (Brain HQ), egEyePoster* (drawn-eye posters: no words), egKnobs (console buttons).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { drawIris } from "./fx_port";
import { EYE_PAL, PUPIL_FR, HERO_L, ROW_DZ, SOCKET_L } from "./story";

const TAU = Math.PI * 2, INK = "#241726";
type G = CanvasRenderingContext2D;
const star = (g: G, x: number, y: number, R: number, r: number, rot = -Math.PI / 2) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU + rot, rr = k % 2 ? r : R; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); };

// ================================================================ HOME
/** 1 m tile: soft periwinkle, faint vertical satin stripes, tiny pale stars (low contrast: calm behind faces + the watermark) */
export const wallTex = () => ctex("egWall", 512, 512, (g, r) => {
  g.fillStyle = "#a9b8e2"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,255,255,0.05)"; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 26, 512);
  g.fillStyle = "rgba(60,70,140,0.05)"; for (let x = 40; x < 512; x += 64) g.fillRect(x, 0, 3, 512);
  const pts: [number, number][] = [[64, 70], [320, 50], [192, 200], [448, 180], [96, 330], [352, 310], [224, 450], [480, 440], [20, 470]];
  for (const [x, y] of pts) { g.fillStyle = "rgba(240,244,255,0.42)"; star(g, x, y, 13, 5.5, -Math.PI / 2 + 0.2 * Math.sin(x)); g.fill(); }
  for (const [x, y] of [[150, 110], [400, 110], [280, 260], [30, 240], [160, 400], [410, 380]]) { g.fillStyle = "rgba(240,244,255,0.32)"; g.beginPath(); g.arc(x, y, 3.2, 0, TAU); g.fill(); }
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "40,40,90"},${0.03 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** honey floorboards, 1 m tile (10 boards) */
export const floorTex = () => ctex("egFloor", 1024, 1024, (g, r) => {
  const PW = 1024 / 9;
  for (let i = 0; i < 9; i++) {
    const base = ["#c89060", "#bc865a", "#d29a66", "#c48c5c"][i % 4];
    let y = -r() * 400;
    while (y < 1024) {
      const L = 320 + 300 * r(); g.fillStyle = base; g.fillRect(i * PW, y, PW, L);
      g.fillStyle = "rgba(80,40,20,0.55)"; g.fillRect(i * PW, y, PW, 3);
      for (let k = 0; k < 5; k++) { g.strokeStyle = `rgba(110,60,30,${0.1 + 0.1 * r()})`; g.lineWidth = 2; g.beginPath(); const x0 = i * PW + 10 + r() * (PW - 20); g.moveTo(x0, y + 8); g.bezierCurveTo(x0 + 8, y + L * 0.3, x0 - 8, y + L * 0.6, x0 + 4, y + L - 8); g.stroke(); }
      y += L;
    }
    g.fillStyle = "rgba(70,35,15,0.6)"; g.fillRect(i * PW, 0, 3, 1024);
  }
});
/** a round braided rag rug (concentric bands, a stitched edge) */
export const rugTex = () => ctex("egRug", 1024, 1024, (g) => {
  const cols = ["#f2a6b8", "#fff2dc", "#8fb8ea", "#fff2dc", "#ffd27a", "#fff2dc", "#a8d8a0", "#f2a6b8", "#fff2dc"];
  for (let i = 0; i < cols.length; i++) { g.fillStyle = cols[i]; g.beginPath(); g.arc(512, 512, 506 - i * 56, 0, TAU); g.fill(); }
  g.strokeStyle = "rgba(255,255,255,0.65)"; g.lineWidth = 5; g.setLineDash([14, 16]);
  for (let i = 0; i < cols.length; i++) { g.beginPath(); g.arc(512, 512, 478 - i * 56, 0, TAU); g.stroke(); }
  g.setLineDash([]); g.strokeStyle = "rgba(60,30,50,0.55)"; g.lineWidth = 6; g.beginPath(); g.arc(512, 512, 503, 0, TAU); g.stroke();
});
/** the striped duvet: sunny yellow + cream stripes with little blue stars */
export const duvetTex = () => ctex("egDuvet", 512, 512, (g) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fff4e0" : "#ffc85a"; g.fillRect(i * 64, 0, 64, 512); }
  g.fillStyle = "#6a8ae0"; for (let y = 32; y < 512; y += 96) for (let x = 96; x < 512; x += 128) { star(g, x, y + (x % 256 ? 48 : 0), 12, 5); g.fill(); }
  g.fillStyle = "rgba(120,70,20,0.12)"; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 2, 512);
});
/** THE WORLD BEYOND THE WINDOW (an evening garden, SHARP): a warm sunset sky, THE LOW SUN upper-left (where the light comes from),
 *  lilac rooftops with gold rims, a round tree, a hedge, a picket fence. BD maps metres -> pixels (the plane sits 3 m behind the wall). */
export const OUT_BD = { x0: -4.8, x1: 3.0, y0: -1.0, y1: 4.4 };
export const outTex = () => ctex("egOut", 1024, 708, (g, r) => {
  const B = OUT_BD, W = 1024, H = 708, X = (x: number) => ((x - B.x0) / (B.x1 - B.x0)) * W, Y = (y: number) => H - ((y - B.y0) / (B.y1 - B.y0)) * H, M = (m: number) => (m / (B.x1 - B.x0)) * W;
  const sk = g.createLinearGradient(0, Y(B.y1), 0, Y(0.4)); sk.addColorStop(0, "#9a8ad0"); sk.addColorStop(0.35, "#f0a0a0"); sk.addColorStop(0.7, "#ffc078"); sk.addColorStop(1, "#ffe6a8");
  g.fillStyle = sk; g.fillRect(0, 0, W, H);
  // THE LOW SUN (upper-left of the window view, a hot disc + a big soft glow)
  const sx = X(-1.75), sy = Y(1.95), gl = g.createRadialGradient(sx, sy, 0, sx, sy, M(2.2));
  gl.addColorStop(0, "rgba(255,252,225,1)"); gl.addColorStop(0.1, "rgba(255,240,180,0.95)"); gl.addColorStop(0.35, "rgba(255,200,120,0.5)"); gl.addColorStop(1, "rgba(255,170,110,0)");
  g.fillStyle = gl; g.fillRect(0, 0, W, H); g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(sx, sy, M(0.24), 0, TAU); g.fill();
  // long thin sunset cloud streaks
  for (const [x, y, w] of [[-0.6, 2.9, 2.2], [1.4, 3.3, 1.6], [-3.4, 3.6, 1.8], [0.2, 3.9, 1.3]]) {
    g.fillStyle = "rgba(255,214,190,0.75)"; g.beginPath(); g.ellipse(X(x), Y(y), M(w / 2), M(0.07), 0, 0, TAU); g.fill();
    g.fillStyle = "rgba(255,240,210,0.6)"; g.beginPath(); g.ellipse(X(x + 0.1), Y(y + 0.03), M(w / 3), M(0.035), 0, 0, TAU); g.fill();
  }
  // rooftops (sun-backed lilac, gold rims), chimneys, lit windows
  let x = B.x0;
  while (x < B.x1) {
    const w = 0.7 + 0.6 * r(), h = 0.75 + 0.45 * r();
    g.fillStyle = r() < 0.5 ? "#a684aa" : "#987aa0"; g.beginPath(); g.moveTo(X(x), Y(0.3)); g.lineTo(X(x), Y(h)); g.lineTo(X(x + w / 2), Y(h + 0.32)); g.lineTo(X(x + w), Y(h)); g.lineTo(X(x + w), Y(0.3)); g.fill();
    g.strokeStyle = "rgba(255,210,140,0.95)"; g.lineWidth = 3; g.beginPath(); g.moveTo(X(x), Y(h)); g.lineTo(X(x + w / 2), Y(h + 0.32)); g.stroke();
    if (r() < 0.6) { g.fillStyle = "#8a6a90"; g.fillRect(X(x + w * 0.7), Y(h + 0.36), 10, Y(h + 0.1) - Y(h + 0.36)); }
    g.fillStyle = "rgba(255,220,140,0.95)"; g.fillRect(X(x + w * 0.3), Y(h - 0.3), 9, 12); x += w + 0.1;
  }
  // a round tree (screen-right of the sun), the garden hedge + a picket fence
  g.fillStyle = "#6a4a3a"; g.fillRect(X(0.75), Y(1.25), 10, Y(0.2) - Y(1.25));
  for (const [dx, dy, rr, c] of [[0, 0, 0.42, "#5f9a6a"], [-0.25, -0.12, 0.3, "#6aa874"], [0.24, -0.1, 0.3, "#5a9064"]] as [number, number, number, string][]) { g.fillStyle = c; g.beginPath(); g.arc(X(0.78 + dx), Y(1.6 + dy), M(rr), 0, TAU); g.fill(); }
  g.fillStyle = "rgba(255,215,140,0.6)"; g.beginPath(); g.arc(X(0.62), Y(1.75), M(0.18), 0, TAU); g.fill();
  g.fillStyle = "#6fae6a"; g.fillRect(0, Y(0.55), W, H - Y(0.55)); g.fillStyle = "#80be76"; for (let k = 0; k < 44; k++) { g.beginPath(); g.arc((k / 44) * W, Y(0.55), 15, 0, TAU); g.fill(); }
  g.fillStyle = "#fff0dc"; for (let px = 0; px < W; px += 22) { g.beginPath(); g.moveTo(px, Y(0.4)); g.lineTo(px + 6, Y(0.47)); g.lineTo(px + 12, Y(0.4)); g.lineTo(px + 12, Y(0.05)); g.lineTo(px, Y(0.05)); g.fill(); }
  g.fillRect(0, Y(0.3), W, 5);
});
/** a felt mobile piece: 0 star, 1 moon, 2 cloud, 3 little planet (two-sided disc, transparent outside) */
export const mobTex = (k: number) => ctex("egMob" + k, 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128); g.lineWidth = 5; g.strokeStyle = INK;
  if (k === 0) { g.fillStyle = "#ffd84a"; star(g, 64, 66, 56, 24); g.fill(); g.stroke(); }
  if (k === 1) { g.fillStyle = "#fff0a8"; g.beginPath(); g.arc(64, 64, 46, 0.6, TAU - 0.6); g.arc(86, 50, 36, TAU - 0.95, 0.95, true); g.closePath(); g.fill(); g.stroke(); }
  if (k === 2) { g.fillStyle = "#ffffff"; g.beginPath(); g.arc(44, 72, 24, 0, TAU); g.arc(70, 58, 30, 0, TAU); g.arc(94, 74, 22, 0, TAU); g.fill(); g.stroke(); g.beginPath(); g.arc(44, 72, 21, 0, TAU); g.arc(70, 58, 27, 0, TAU); g.arc(94, 74, 19, 0, TAU); g.fill(); }
  if (k === 3) { g.fillStyle = "#ff9ab8"; g.beginPath(); g.arc(64, 64, 34, 0, TAU); g.fill(); g.stroke(); g.strokeStyle = "#7ac8ff"; g.lineWidth = 8; g.beginPath(); g.ellipse(64, 64, 58, 16, -0.3, 0, TAU); g.stroke(); }
  if (k !== 2 && k !== 3) { g.fillStyle = INK; g.beginPath(); g.arc(k === 1 ? 52 : 54, 62, 4, 0, TAU); g.arc(k === 1 ? 52 : 74, 62, 4, 0, TAU); g.fill(); }
});
/** book spines (no words): coloured bands + tiny gold bars */
export const booksTex = () => ctex("egBooks", 512, 128, (g, r) => {
  let x = 0;
  while (x < 512) { const w = 22 + 30 * r(), c = ["#e85a5a", "#5a8ae8", "#ffc83a", "#6ac87a", "#b87ae0", "#ff9a5a"][Math.floor(r() * 6)]; g.fillStyle = c; g.fillRect(x, 128 - (90 + 38 * r()), w - 2, 128); g.fillStyle = "rgba(255,240,200,0.7)"; g.fillRect(x + 4, 40, w - 10, 4); g.fillRect(x + 4, 100, w - 10, 4); x += w; }
});
/** the lamp's moth (a soft cream moth, two dot eyes): one wing (mirrored by the mesh) */
export const mothTex = () => ctex("egMoth", 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128); g.fillStyle = "#f4e6c8"; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.moveTo(4, 64); g.bezierCurveTo(30, 0, 120, 6, 120, 50); g.bezierCurveTo(118, 80, 60, 70, 4, 64); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(4, 66); g.bezierCurveTo(40, 80, 100, 96, 92, 118); g.bezierCurveTo(70, 126, 30, 100, 4, 66); g.fill(); g.stroke();
  g.fillStyle = "#d8b890"; g.beginPath(); g.arc(80, 44, 12, 0, TAU); g.fill();
});

// ================================================================ EYE
/** BEAN's iris (fx_port drawIris: the SAME fibres / flecks / limbal rim / collarette as his drawn eye), the pupil cut out = the hole.
 *  2048 px across = the iris's outer diameter (GATE_D). No catch-light (a reflection must not be painted on the wall). */
export const irisTex = () => {
  const t = ctex("egIris", 2048, 2048, (g) => {
    g.clearRect(0, 0, 2048, 2048);
    drawIris(g, 1024, 1024, 1020, { pupil: PUPIL_FR, shine: false });
    g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(1024, 1024, 1020 * PUPIL_FR * 0.985, 0, TAU); g.fill(); g.globalCompositeOperation = "source-over";
    // an inked pupil edge (crisp at any distance)
    g.strokeStyle = EYE_PAL.pupil; g.lineWidth = 14; g.beginPath(); g.arc(1024, 1024, 1020 * PUPIL_FR * 0.985 + 6, 0, TAU); g.stroke();
    g.strokeStyle = "rgba(36,23,38,0.95)"; g.lineWidth = 16; g.beginPath(); g.arc(1024, 1024, 1012, 0, TAU); g.stroke();
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true;
  return t;
};
/** the white of the eye round the gate (1024 px = 2 * sclR; the iris covers the middle), warm toward the rim */
export const sclTex = (irisK: number) => ctex("egScl", 1024, 1024, (g, r) => {
  const c = 512, gr = g.createRadialGradient(c, c, c * irisK, c, c, c);
  gr.addColorStop(0, EYE_PAL.sclera); gr.addColorStop(0.5, "#fbefe8"); gr.addColorStop(0.85, "#f2d6d0"); gr.addColorStop(1, "#e0b8b4");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  const lg = g.createRadialGradient(c, c, c * irisK * 0.98, c, c, c * irisK * 1.3); lg.addColorStop(0, "rgba(120,110,140,0.32)"); lg.addColorStop(1, "rgba(120,110,140,0)");
  g.fillStyle = lg; g.fillRect(0, 0, 1024, 1024);
  g.lineCap = "round";
  // (QA B6) no red veins: during THE PORTAL dissolve this ring lies over BEAN's skin + hair (they read as cracks / bloodshot)
  for (let i = 0; i < 0; i++) {
    let a = r() * TAU, rad = c * 0.99; g.strokeStyle = `rgba(${210 + 30 * r()},${90 + 30 * r()},${100 + 20 * r()},0.45)`; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(c + Math.cos(a) * rad, c + Math.sin(a) * rad); const stop = c * (irisK + 0.3 + 0.25 * r());
    while (rad > stop) { rad -= 10; a += (r() - 0.5) * 0.06; g.lineTo(c + Math.cos(a) * rad, c + Math.sin(a) * rad); }
    g.stroke();
  }
});
/** THE RETINA FIELD (texture space = metres: u = x / FW + 0.5, v = (z - Z1) / FD): a dark violet floor of soft hex cells, white chalk row
 *  lines BETWEEN the light catchers' rows (rows at HERO_L z - k * ROW_DZ), side lines, the CABLE GUTTER (an inked recessed strip from the
 *  socket to the back). */
export const FIELD_T = { x0: -7, x1: 7, z0: 5.0, z1: -7.6, px: 2048 };
export const fieldTex = () => ctex("egField", FIELD_T.px, Math.round((FIELD_T.px * (FIELD_T.z0 - FIELD_T.z1)) / (FIELD_T.x1 - FIELD_T.x0)), (g, r) => {
  const F = FIELD_T, W = F.px, H = Math.round((W * (F.z0 - F.z1)) / (F.x1 - F.x0)), sc = W / (F.x1 - F.x0);
  const X = (x: number) => (x - F.x0) * sc, Z = (z: number) => (F.z0 - z) * sc;
  g.fillStyle = "#2c2a4e"; g.fillRect(0, 0, W, H);
  // soft hex cells (the retina's mosaic, painted: low contrast)
  const hr = 0.16 * sc;
  for (let row = 0, y = 0; y < H + hr; row++, y += hr * 1.5) {
    for (let x = row % 2 ? hr * 0.866 : 0; x < W + hr; x += hr * 1.732) {
      const v = r();
      g.fillStyle = `rgba(${70 + 30 * v},${66 + 26 * v},${120 + 30 * v},0.35)`;
      g.beginPath(); for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU + Math.PI / 6; g.lineTo(x + Math.cos(a) * hr * 0.9, y + Math.sin(a) * hr * 0.9); } g.closePath(); g.fill();
    }
  }
  // a soft lighter "lawn" stripe pattern (mown stadium turf, in violet)
  for (let k = 0; k < 30; k++) { g.fillStyle = k % 2 ? "rgba(140,130,210,0.06)" : "rgba(20,16,50,0.05)"; g.fillRect(0, Z(F.z0 - k * 0.42 * 2), W, 0.42 * 2 * sc); }
  // chalk row lines between the rows (hand-drawn wobble), from just in front of the hero's row back to the field's end
  g.lineCap = "round";
  for (let k = -1; k < 26; k++) {
    const z = HERO_L[2] + ROW_DZ / 2 - (k + 1) * ROW_DZ; if (z < -7.0) break;
    g.strokeStyle = `rgba(236,236,255,${k < 0 ? 0.75 : 0.42})`; g.lineWidth = k < 0 ? 5 : 3.2;
    g.beginPath(); for (let x = -5.6; x <= 5.6; x += 0.2) { const yy = Z(z) + 2.2 * Math.sin(x * 3.1 + k); if (x === -5.6) g.moveTo(X(x), yy); else g.lineTo(X(x), yy); } g.stroke();
  }
  // side lines + the front line
  g.strokeStyle = "rgba(236,236,255,0.6)"; g.lineWidth = 5;
  for (const x of [-5.7, 5.7]) { g.beginPath(); g.moveTo(X(x), Z(4.0)); g.lineTo(X(x), Z(-7.0)); g.stroke(); }
  g.beginPath(); g.moveTo(X(-5.7), Z(4.0)); g.lineTo(X(5.7), Z(4.0)); g.stroke();
  // THE CABLE GUTTER: a recessed dark strip with inked lips + little rivets, socket -> the back
  const gx = SOCKET_L[0], gw = 0.075;
  g.fillStyle = "#151330"; g.fillRect(X(gx - gw), Z(SOCKET_L[2] + 0.06), 2 * gw * sc, Z(-7.6) - Z(SOCKET_L[2] + 0.06));
  g.fillStyle = "rgba(90,200,255,0.10)"; g.fillRect(X(gx - gw * 0.4), Z(SOCKET_L[2]), 0.8 * gw * sc, Z(-7.6) - Z(SOCKET_L[2]));
  g.strokeStyle = INK; g.lineWidth = 4; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X(gx + s * gw), Z(SOCKET_L[2] + 0.06)); g.lineTo(X(gx + s * gw), Z(-7.6)); g.stroke(); }
  g.strokeStyle = "rgba(190,190,240,0.35)"; g.lineWidth = 2; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X(gx + s * (gw + 0.012)), Z(SOCKET_L[2] + 0.06)); g.lineTo(X(gx + s * (gw + 0.012)), Z(-7.6)); g.stroke(); }
  g.fillStyle = "rgba(200,200,250,0.35)"; for (let z = SOCKET_L[2] - 0.3; z > -7.5; z -= 0.6) for (const s of [-1, 1]) { g.beginPath(); g.arc(X(gx + s * (gw + 0.03)), Z(z), 3, 0, TAU); g.fill(); }
});
/** the stands' riser face: rows of little round seat-backs (violet, cosy), 1 tile = 2 m along x 0.4 m high */
export const standTex = () => ctex("egStand", 512, 128, (g) => {
  g.fillStyle = "#3a3468"; g.fillRect(0, 0, 512, 128);
  for (let x = 16; x < 512; x += 32) { g.fillStyle = "#5a4e96"; g.beginPath(); g.ellipse(x, 70, 12, 26, 0, 0, TAU); g.fill(); g.fillStyle = "rgba(255,255,255,0.08)"; g.beginPath(); g.ellipse(x - 3, 58, 5, 12, 0, 0, TAU); g.fill(); }
  g.fillStyle = "#24204a"; g.fillRect(0, 0, 512, 10); g.fillStyle = "rgba(255,230,200,0.12)"; g.fillRect(0, 10, 512, 4);
});
/** Brain HQ wall: warm pink-cream plaster with a dado band + soft round "neuron" dots (1 tile = 2 m x 2 m) */
export const hqWallTex = () => ctex("egHqWall", 512, 512, (g, r) => {
  g.fillStyle = "#f3c8a6"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,255,255,0.08)"; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 30, 512);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(230,150,150,${0.06 + 0.06 * r()})`; g.beginPath(); g.arc(r() * 512, r() * 512, 6 + 10 * r(), 0, TAU); g.fill(); }
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "120,60,40"},${0.03 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** Brain HQ floor: a warm checker of rose + cream tiles (1 tile = 1 m) */
export const hqFloorTex = () => ctex("egHqFloor", 512, 512, (g, r) => {
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? "#e89a92" : "#fbe4cc"; g.fillRect(i * 128, j * 128, 128, 128); }
  g.strokeStyle = "rgba(90,40,40,0.35)"; g.lineWidth = 3; for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(k * 128, 0); g.lineTo(k * 128, 512); g.moveTo(0, k * 128); g.lineTo(512, k * 128); g.stroke(); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(120,60,40,${0.04 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** a drawn-eye poster (NO words): k 0 a big friendly eye, 1 an eye with a lightbulb glint, 2 a sleepy shut eye with "z"-less dots */
export const eyePosterTex = (k: number) => ctex("egEyePoster" + k, 384, 512, (g) => {
  g.fillStyle = ["#fff4dc", "#dff0ff", "#ffe6ee"][k]; g.fillRect(0, 0, 384, 512);
  g.strokeStyle = INK; g.lineWidth = 12; g.strokeRect(6, 6, 372, 500);
  g.fillStyle = ["#ffd27a", "#9ad0ff", "#ffb0c8"][k]; g.fillRect(30, 30, 324, 452);
  const cx = 192, cy = 250;
  g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(cx, cy, 140, k === 2 ? 30 : 90, 0, 0, TAU); g.fill(); g.lineWidth = 9; g.stroke();
  if (k !== 2) { drawIris(g, cx, cy, 62, { pupil: 0.42, shine: true }); g.lineWidth = 7; g.beginPath(); g.arc(cx, cy, 62, 0, TAU); g.stroke(); }
  else { g.lineWidth = 9; g.beginPath(); g.moveTo(cx - 120, cy); g.quadraticCurveTo(cx, cy + 40, cx + 120, cy); g.stroke(); for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(cx + i * 34, cy + 22 - Math.abs(i) * 4); g.lineTo(cx + i * 40, cy + 50 - Math.abs(i) * 5); g.stroke(); } }
  if (k === 1) { g.fillStyle = "#fff6b0"; g.beginPath(); g.arc(cx + 120, cy - 120, 34, 0, TAU); g.fill(); g.lineWidth = 6; g.stroke(); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; g.beginPath(); g.moveTo(cx + 120 + Math.cos(a) * 46, cy - 120 + Math.sin(a) * 46); g.lineTo(cx + 120 + Math.cos(a) * 64, cy - 120 + Math.sin(a) * 64); g.stroke(); } }
  if (k === 0) { g.lineWidth = 8; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(cx + i * 30, cy - 86 + Math.abs(i) * 6); g.lineTo(cx + i * 36, cy - 120 + Math.abs(i) * 8); g.stroke(); } }
});
/** (QA A2 / B9) THE BRAIN SKY: the inside-of-the-head backdrop dome (equirect 2048 x 1024: x = longitude, y = 0 the zenith .. 1024 the
 *  nadir): a soft violet haze gradient (plum up high, the stadium's violet at the horizon, dark below), painted BRAIN FOLDS (meandering
 *  gyri: a dark sulcus stroke + a soft mauve ridge) fading out toward the horizon, faint warm twinkles. Never black, never a flat wall. */
export const brainSkyTex = () => ctex("egBrainSky", 2048, 1024, (g, r) => {
  const W = 2048, H = 1024;
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#5a3a78"); bg.addColorStop(0.3, "#56407e"); bg.addColorStop(0.47, "#4a4482"); bg.addColorStop(0.53, "#3e3a6a"); bg.addColorStop(0.75, "#2c2850"); bg.addColorStop(1, "#221e40");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // soft haze blobs (pink + violet), wrapped in x
  for (let i = 0; i < 40; i++) {
    const x = r() * W, y = 80 + r() * 460, rr = 120 + 220 * r(), c = r() < 0.5 ? "255,150,200" : "170,150,255";
    for (const dx of [-W, 0, W]) { const gr = g.createRadialGradient(x + dx, y, 0, x + dx, y, rr); gr.addColorStop(0, `rgba(${c},0.12)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x + dx - rr, y - rr, 2 * rr, 2 * rr); }
  }
  // THE BRAIN FOLDS: meandering gyri (random walks with a smooth turning rate), strongest up high, gone by the horizon
  g.lineCap = "round"; g.lineJoin = "round";
  for (let i = 0; i < 150; i++) {
    let x = r() * W, y = 30 + Math.pow(r(), 1.3) * 470, a = r() * Math.PI * 2, da = (r() - 0.5) * 0.3;
    const pts: [number, number][] = [[x, y]], n = 18 + Math.floor(r() * 26);
    for (let k = 0; k < n; k++) { da += (r() - 0.5) * 0.22; da = Math.max(-0.35, Math.min(0.35, da)); a += da; x += Math.cos(a) * 14; y += Math.sin(a) * 10; pts.push([x, y]); }
    const fade = Math.max(0, Math.min(1, (520 - y) / 220));
    if (fade <= 0.02) continue;
    for (const dx of [-W, 0, W]) {
      const path = () => { g.beginPath(); g.moveTo(pts[0][0] + dx, pts[0][1]); for (const [px, py] of pts) g.lineTo(px + dx, py); };
      path(); g.strokeStyle = `rgba(40,20,60,${0.42 * fade})`; g.lineWidth = 16; g.stroke();
      path(); g.strokeStyle = `rgba(206,150,210,${0.3 * fade})`; g.lineWidth = 7; g.stroke();
    }
  }
  // faint warm twinkles (the brain's own sparks)
  for (let i = 0; i < 260; i++) {
    const x = r() * W, y = 20 + r() * 520, s = 1.2 + 2.6 * r() * r(), a = (0.25 + 0.5 * r()) * Math.max(0, Math.min(1, (560 - y) / 160));
    const gr = g.createRadialGradient(x, y, 0, x, y, s * 4); gr.addColorStop(0, `rgba(255,236,200,${a})`); gr.addColorStop(1, "rgba(255,236,200,0)");
    g.fillStyle = gr; g.fillRect(x - s * 4, y - s * 4, s * 8, s * 8);
  }
});
/** a soft round glow (white, radial falloff) for additive halos */
export const haloTex = () => ctex("egHalo", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(0.35, "rgba(255,255,255,0.35)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
