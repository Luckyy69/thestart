// OWNER: agent a (sets). "Pitbull" shared SET building blocks (used by sets_pb.ts): vertex-colour materials, painted canvases (the generic
// blue big-box STORE front, wooden house fronts, the den wallpaper, terrace tiles, tower windows, corrugated hangar skin, the runway),
// snowy mountains (merged, vertex-coloured snow caps), snowy pines, palms, ice floes, snowy rocks, snow ground height-fields, a polar sea.
// Rules: NO logos, NO text except "STORE" on the store band, nothing stick-shaped near the characters.
import * as THREE from "three";
import { PB_PAL, SHOTS, SUN_FROM, camAt } from "./story";
import { ctex, rng } from "../bridge/paint";
import { hm, hp, vn, sm, heightGrid, leafGeo, leafAt } from "./sets_mat";
import { Bat, TRS, lump, clean } from "./sets_kit";
import { LOOKS } from "./looks";

export const P = PB_PAL;
export const TAU = Math.PI * 2;
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ---------------------------------------------------------------- materials (cached by key)
/** a vertex-colour two-tone Lambert */
export const VC = () => hm("pbVC", { vertexColors: true });
export const VC2 = () => hm("pbVC2", { vertexColors: true, side: THREE.DoubleSide });
export const VCg = () => hp("pbVCg", { vertexColors: true, shininess: 50, specular: "#5a6a7a" });
/** a textured two-tone Lambert (key = the texture's key) */
export const TX = (key: string, t: THREE.Texture, o: THREE.MeshLambertMaterialParameters = {}) => hm("pbTX_" + key, { map: t, ...o });

// ---------------------------------------------------------------- the sun's world bearing per shot (the world disc sits there)
/** the world bearing (deg, atan2(z, x)) of shot id's sun disc: the mean view of the shot + the look's camera-relative disc az */
const MV = new Map<number, number>();
/** the world bearing (deg) of shot id's MEAN VIEW (sampled like world.ts relDir, through SUN_FROM) */
export const viewBearing = (id0: number) => {
  const id = SUN_FROM[id0] ?? id0;
  let v = MV.get(id);
  if (v !== undefined) return v;
  const s = SHOTS[id - 1];
  let fx = 0, fz = 0;
  for (let f = s.a; f < s.b; f += 3) { const c = camAt(id, f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1; fx += x / n; fz += z / n; }
  v = (Math.atan2(fz, fx) * 180) / Math.PI; MV.set(id, v);
  return v;
};
export const discBearing = (id: number) => viewBearing(id) + LOOKS[SHOTS[id - 1].look].discAz;
/** angular distance (deg) */
export const angD = (a: number, b: number) => { let d = (a - b) % 360; if (d > 180) d -= 360; if (d < -180) d += 360; return Math.abs(d); };

// ---------------------------------------------------------------- painted canvases
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const INK = "#1c1424";
/** THE STORE FRONT (w x h metres): blue cladding panels, a darker base, the white band with "STORE", two long window strips either side of
 *  the entrance bay (the entrance itself is 3D). glow = the window-only emissive mask. */
export const storeFront = (w: number, h: number, glow = false) => ctex(`pbStoreFront${glow ? "G" : ""}_${w}_${h}`, 2048, Math.round((2048 * h) / w), (g) => {
  const W = 2048, H = Math.round((2048 * h) / w), m = W / w;
  if (glow) { g.fillStyle = "#000"; g.fillRect(0, 0, W, H); }
  else {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#3a86e8"); gr.addColorStop(1, "#2462c4");
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // vertical cladding seams + a soft sheen per panel
    for (let x = 0; x < W; x += m * 0.9) {
      g.fillStyle = "rgba(255,255,255,0.07)"; g.fillRect(x + m * 0.06, 0, m * 0.32, H);
      g.fillStyle = "rgba(10,30,90,0.35)"; g.fillRect(x, 0, Math.max(2, m * 0.035), H);
    }
    // the base course + the top cornice line
    g.fillStyle = "#1a4a9a"; g.fillRect(0, H - m * 0.55, W, m * 0.55);
    g.fillStyle = "#cfd8e8"; g.fillRect(0, H - m * 0.62, W, m * 0.07);
    g.fillStyle = "#e8eef8"; g.fillRect(0, 0, W, m * 0.16);
  }
  // window strips (glass + mullions): left + right of the entrance bay
  const wy = H - m * 2.45, wh = m * 1.5, bay = w * 0.16;
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? m * 0.9 : W / 2 + m * bay + m * 0.5, x1 = s < 0 ? W / 2 - m * bay - m * 0.5 : W - m * 0.9;
    if (glow) { const gg = g.createLinearGradient(0, wy, 0, wy + wh); gg.addColorStop(0, "#ffe2a0"); gg.addColorStop(1, "#ffb860"); g.fillStyle = gg; g.fillRect(x0, wy, x1 - x0, wh); continue; }
    g.fillStyle = INK; rr(g, x0 - 6, wy - 6, x1 - x0 + 12, wh + 12, 8); g.fill();
    const gg = g.createLinearGradient(0, wy, 0, wy + wh); gg.addColorStop(0, "#d4f0ff"); gg.addColorStop(0.55, "#8cc8ec"); gg.addColorStop(1, "#5a9ad0");
    g.fillStyle = gg; g.fillRect(x0, wy, x1 - x0, wh);
    for (let x = x0; x < x1; x += m * 1.2) { g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.moveTo(x + m * 0.2, wy); g.lineTo(x + m * 0.5, wy); g.lineTo(x + m * 0.15, wy + wh); g.lineTo(x - m * 0.15, wy + wh); g.fill(); }
    g.fillStyle = "#e8eef8"; for (let x = x0 + m * 1.2; x < x1 - m * 0.3; x += m * 1.2) g.fillRect(x - 5, wy, 10, wh);
  }
  if (glow) return;
  // THE BAND: a white rounded plate with the word STORE (the only text in the world)
  const bw = W * 0.46, bh = m * 0.95, bx = (W - bw) / 2, by = m * 0.42;
  g.fillStyle = "rgba(10,30,80,0.35)"; rr(g, bx + 8, by + 12, bw, bh, bh * 0.22); g.fill();
  g.fillStyle = "#ffffff"; rr(g, bx, by, bw, bh, bh * 0.22); g.fill();
  g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "#1e58c0"; g.font = `900 ${Math.round(bh * 0.72)}px 'DejaVu Sans', 'Liberation Sans', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  // (fix) no word on the band: a partial "STORE" never shows (the generic blue big-box reads as a store by itself)
  // a small blue SHOPPING-BAG icon centred on the plate instead (no text, no brand)
  { const cx = W / 2, cy = by + bh * 0.56, s2 = bh * 0.3; g.lineWidth = Math.max(4, s2 * 0.18); g.strokeStyle = "#1e58c0";
    g.beginPath(); g.arc(cx, cy - s2 * 0.55, s2 * 0.42, Math.PI, 0); g.stroke(); rr(g, cx - s2 * 0.8, cy - s2 * 0.6, s2 * 1.6, s2 * 1.35, s2 * 0.2); g.fill(); }
});
/** a snowy wooden HOUSE front (w x h metres, the wall colour): horizontal clapboards, 2 warm windows with white trim + shutters, a door */
export const houseFront = (wall: string, w: number, h: number, seed: number, glow = false) => ctex(`pbHouse${glow ? "G" : ""}_${wall}_${w}_${h}_${seed}`, 512, Math.round((512 * h) / w), (g) => {
  const W = 512, H = Math.round((512 * h) / w), m = W / w, r = rng(seed + 3);
  if (glow) { g.fillStyle = "#000"; g.fillRect(0, 0, W, H); }
  else {
    g.fillStyle = wall; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += m * 0.22) { g.fillStyle = "rgba(0,0,0,0.13)"; g.fillRect(0, y, W, 3); g.fillStyle = "rgba(255,255,255,0.08)"; g.fillRect(0, y + 3, W, 4); }
    g.fillStyle = "#f4f0e8"; g.fillRect(0, 0, m * 0.14, H); g.fillRect(W - m * 0.14, 0, m * 0.14, H);
  }
  const door = r() < 0.5 ? -1 : 1, wins = door < 0 ? [0.62, 0.86] : [0.14, 0.38];
  for (const u of wins) {
    const ww = m * 0.75, wh = m * 0.95, x = u * W - ww / 2 + (u > 0.5 ? -m * 0.1 : m * 0.1), y = H * 0.28;
    if (glow) { g.fillStyle = "#ffcf70"; g.fillRect(x, y, ww, wh); continue; }
    g.fillStyle = "#2e5a8a"; g.fillRect(x - m * 0.32, y - 4, m * 0.26, wh + 8); g.fillRect(x + ww + m * 0.06, y - 4, m * 0.26, wh + 8);
    g.fillStyle = "#ffffff"; g.fillRect(x - 10, y - 10, ww + 20, wh + 20);
    const gg = g.createLinearGradient(0, y, 0, y + wh); gg.addColorStop(0, "#ffe9a8"); gg.addColorStop(1, "#ffb85a"); g.fillStyle = gg; g.fillRect(x, y, ww, wh);
    g.fillStyle = "#ffffff"; g.fillRect(x + ww / 2 - 4, y, 8, wh); g.fillRect(x, y + wh / 2 - 4, ww, 8);
    g.fillStyle = "#ffffff"; g.fillRect(x - 16, y + wh + 6, ww + 32, 12);
  }
  if (glow) return;
  const dx = (door < 0 ? 0.24 : 0.74) * W, dw = m * 0.8, dh = m * 1.75;
  g.fillStyle = "#ffffff"; g.fillRect(dx - dw / 2 - 9, H - dh - 9, dw + 18, dh + 9);
  g.fillStyle = r() < 0.5 ? "#7a3a2a" : "#2a4a6a"; g.fillRect(dx - dw / 2, H - dh, dw, dh);
  g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(dx - dw / 2 + 10, H - dh + 12, dw - 20, dh * 0.35);
  g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(dx + dw * 0.3, H - dh * 0.48, 6, 0, TAU); g.fill();
  // a snow bank along the foot
  g.fillStyle = "#f4f8ff"; for (let x = 0; x < W; x += 24) { g.beginPath(); g.arc(x, H + 6, 18 + r() * 14, 0, TAU); g.fill(); }
});
/** a pastel art-deco TOWER face (Miami skyline): window rows, no signs */
export const towerFace = (wall: string, seed: number) => ctex(`pbTower_${wall}_${seed}`, 256, 512, (g) => {
  const r = rng(seed);
  g.fillStyle = wall; g.fillRect(0, 0, 256, 512);
  const rows = 16 + Math.floor(r() * 6), cols = 4 + Math.floor(r() * 3), band = r() < 0.5;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = 18 + (i * (220 / cols)), y = 20 + j * (480 / rows), w = 220 / cols - 12, h = 480 / rows - (band ? 6 : 12);
    const gg = g.createLinearGradient(x, y, x + w, y + h); gg.addColorStop(0, "#9ad8f0"); gg.addColorStop(1, "#4a8ac8");
    g.fillStyle = gg; g.fillRect(x, y, band ? 220 / cols : w, h);
    if (r() < 0.12) { g.fillStyle = "rgba(255,230,170,0.7)"; g.fillRect(x, y, w, h); }
  }
  g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(0, 0, 40, 512);
});
/** the den WALLPAPER: warm cream with soft stripes + tiny dots */
export const wallpaper = () => ctex("pbWallpaper", 512, 512, (g) => {
  g.fillStyle = "#f6dcb4"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "rgba(232,150,110,0.16)"; g.fillRect(x, 0, 26, 512); }
  for (let y = 16; y < 512; y += 64) for (let x = 45; x < 512; x += 64) { g.fillStyle = "rgba(200,110,90,0.32)"; g.beginPath(); g.arc(x, y + ((x / 64) % 2) * 32, 4, 0, TAU); g.fill(); }
});
/** warm wide FLOOR planks */
export const floorPlanks = () => ctex("pbPlanks", 512, 512, (g, r) => {
  const cols = ["#b07a4a", "#a8703f", "#bc8654", "#a47448"];
  for (let i = 0; i < 8; i++) {
    g.fillStyle = cols[i % 4]; g.fillRect(0, i * 64, 512, 64);
    for (let k = 0; k < 10; k++) { g.strokeStyle = "rgba(90,50,20,0.14)"; g.lineWidth = 2; g.beginPath(); const y = i * 64 + 8 + r() * 48; g.moveTo(0, y); g.bezierCurveTo(170, y + r() * 8 - 4, 340, y + r() * 8 - 4, 512, y); g.stroke(); }
    g.fillStyle = "rgba(60,30,10,0.55)"; g.fillRect(0, i * 64, 512, 3);
    const cut = (i * 197) % 512; g.fillRect(cut, i * 64, 3, 64);
  }
});
/** sunny cream TERRACE tiles */
export const terraceTiles = () => ctex("pbTiles", 512, 512, (g, r) => {
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const c = 236 - Math.floor(r() * 14); g.fillStyle = `rgb(${c + 6},${c - 14},${c - 42})`; g.fillRect(i * 128, j * 128, 128, 128);
    g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(i * 128 + 10, j * 128 + 10, 50, 8);
  }
  g.fillStyle = "#c8a07a"; for (let k = 0; k <= 4; k++) { g.fillRect(k * 128 - 3, 0, 6, 512); g.fillRect(0, k * 128 - 3, 512, 6); }
});
/** CORRUGATED hangar skin (ribs along v) */
export const corrugated = () => ctex("pbCorr", 256, 256, (g) => {
  for (let x = 0; x < 256; x += 32) {
    const gr = g.createLinearGradient(x, 0, x + 32, 0); gr.addColorStop(0, "#c8d0e0"); gr.addColorStop(0.5, "#ffffff"); gr.addColorStop(0.8, "#a8b0c4"); gr.addColorStop(1, "#c8d0e0");
    g.fillStyle = gr; g.fillRect(x, 0, 32, 256);
  }
  g.fillStyle = "rgba(60,70,90,0.25)"; g.fillRect(0, 0, 256, 4);
});
/** THE RUNWAY: blue-grey asphalt, white edge lines + centre dashes (u along x in metres / 60, v across the 26 m) */
export const runwayTex = () => ctex("pbRunway", 1024, 256, (g, r) => {
  g.fillStyle = "#4e5566"; g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "0,0,0"},0.05)`; g.fillRect(r() * 1024, r() * 256, 3 + r() * 8, 2 + r() * 4); }
  g.fillStyle = "rgba(30,34,44,0.35)"; for (let k = 0; k < 6; k++) g.fillRect(0, 60 + k * 24 + r() * 8, 1024, 6 + r() * 6);
  g.fillStyle = "#f4f6fa"; g.fillRect(0, 14, 1024, 8); g.fillRect(0, 234, 1024, 8);
  for (let x = 0; x < 1024; x += 256) g.fillRect(x + 40, 124, 150, 9);
});
/** THE STAGE SKIRT: red pleats + a gold trim + a row of warm bulbs (glow = the bulbs only) */
export const skirtTex = (glow = false) => ctex(`pbSkirt${glow ? "G" : ""}`, 1024, 128, (g) => {
  if (glow) { g.fillStyle = "#000"; g.fillRect(0, 0, 1024, 128); }
  else {
    for (let x = 0; x < 1024; x += 32) { const gr = g.createLinearGradient(x, 0, x + 32, 0); gr.addColorStop(0, "#8a1424"); gr.addColorStop(0.5, "#e83a4a"); gr.addColorStop(1, "#8a1424"); g.fillStyle = gr; g.fillRect(x, 0, 32, 128); }
    g.fillStyle = "#ffc83a"; g.fillRect(0, 0, 1024, 18); g.fillStyle = "#c88a14"; g.fillRect(0, 18, 1024, 4);
  }
  for (let x = 16; x < 1024; x += 32) { g.fillStyle = glow ? "#ffe6a0" : "#fff2c8"; g.beginPath(); g.arc(x, 9, 6, 0, TAU); g.fill(); }
});
/** THE STAGE BACKDROP: a deep-blue velvet with gold star bursts + soft arcs (no insignia, no text) */
export const backdropTex = () => ctex("pbBackdrop", 1024, 512, (g, r) => {
  const gr = g.createRadialGradient(512, 300, 40, 512, 300, 620); gr.addColorStop(0, "#3a4ab8"); gr.addColorStop(0.6, "#1e2a7a"); gr.addColorStop(1, "#121a4a");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  for (let x = 0; x < 1024; x += 40) { g.fillStyle = "rgba(0,0,20,0.18)"; g.fillRect(x, 0, 14, 512); }
  const star = (x: number, y: number, R: number, c: string) => { g.fillStyle = c; g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU - Math.PI / 2, q = k % 2 ? R * 0.45 : R; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); };
  for (let k = 0; k < 7; k++) { g.strokeStyle = `rgba(255,200,58,${0.5 - k * 0.05})`; g.lineWidth = 10; g.beginPath(); g.arc(512, 560, 150 + k * 55, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); }
  for (let i = 0; i < 26; i++) star(40 + r() * 944, 30 + r() * 440, 7 + r() * 12, r() < 0.7 ? "#ffd23a" : "#ffffff");
  star(512, 160, 46, "#ffd23a");
});
/** a framed abstract POSTER (no text): a sun over hills / waves / circles */
export const posterTex = (kind: number) => ctex(`pbPoster${kind}`, 256, 340, (g) => {
  const pal = [["#ffcf6a", "#ff7a5a", "#3aa8a0", "#2a5a8a"], ["#bfe8ff", "#ff9ac0", "#ffd23a", "#5a4ab0"], ["#ffe8c8", "#3ab0e8", "#ff6a4a", "#2a3a6a"]][kind % 3];
  g.fillStyle = pal[0]; g.fillRect(0, 0, 256, 340);
  g.fillStyle = pal[1]; g.beginPath(); g.arc(128, 150, 62, 0, TAU); g.fill();
  g.fillStyle = pal[2]; g.beginPath(); g.moveTo(0, 340); g.lineTo(0, 230); g.quadraticCurveTo(80, 170, 150, 230); g.quadraticCurveTo(210, 270, 256, 210); g.lineTo(256, 340); g.fill();
  g.fillStyle = pal[3]; g.beginPath(); g.moveTo(0, 340); g.lineTo(0, 290); g.quadraticCurveTo(128, 250, 256, 300); g.lineTo(256, 340); g.fill();
});
/** the sunny view OUT of the den window (self-lit): a warm sky, a soft sun glow, a round tree, far rooftops */
export const windowView = () => ctex("pbWinView", 512, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#7ac4f4"); gr.addColorStop(0.55, "#cfe8f8"); gr.addColorStop(1, "#ffe8b8");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  const sg = g.createRadialGradient(150, 150, 0, 150, 150, 220); sg.addColorStop(0, "rgba(255,250,220,1)"); sg.addColorStop(0.25, "rgba(255,236,170,0.8)"); sg.addColorStop(1, "rgba(255,230,160,0)");
  g.fillStyle = sg; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffffff"; for (const [x, y, s] of [[360, 110, 40], [400, 100, 50], [440, 115, 36], [90, 300, 30], [125, 290, 38]]) { g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  g.fillStyle = "#e89a7a"; for (let i = 0; i < 6; i++) { const x = i * 95 - 20, h = 60 + (i % 3) * 30; g.fillRect(x, 512 - h, 80, h); g.fillStyle = i % 2 ? "#c86a5a" : "#e89a7a"; g.beginPath(); g.moveTo(x - 8, 512 - h); g.lineTo(x + 40, 512 - h - 36); g.lineTo(x + 88, 512 - h); g.fill(); }
  g.fillStyle = "#4aa85a"; for (const [x, y, s] of [[400, 330, 90], [460, 380, 80], [350, 400, 70]]) { g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  g.fillStyle = "#6ac86a"; for (const [x, y, s] of [[380, 300, 50], [440, 350, 40]]) { g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
});

// ---------------------------------------------------------------- geometry builders
const col = (h: string) => new THREE.Color(h);
/** a SNOWY MOUNTAIN: a noisy cone, vertex-coloured (rock below a ragged snow line, white above), rock lit a little at its foot */
export const peakGeo = (r: number, h: number, seed: number, snowLine = 0.5, rock = "#5a6ea8", snow = "#ffffff", rockLo = "#34467a") => {
  const g = new THREE.ConeGeometry(r, h, 40, 12, true); g.translate(0, h / 2, 0);
  const p = g.getAttribute("position") as THREE.BufferAttribute, c = new Float32Array(p.count * 3);
  const cR = col(rock), cS = col(snow), cL = col(rockLo), tmp = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), u = y / h, a = Math.atan2(z, x), ca = Math.cos(a), sa = Math.sin(a);
    const n = vn(ca * 1.6 + seed, sa * 1.6 + u * 2.5 + seed * 0.7), ridge = Math.abs(Math.sin(a * 3 + seed + n * 2));
    const k = (0.78 + 0.5 * n + 0.12 * ridge) * (1 - 0.1 * u);
    p.setXYZ(i, x * k, y + (n - 0.5) * h * 0.14 * Math.sin(Math.PI * u), z * k);
    const sl = snowLine + (vn(ca * 4 + seed * 3, sa * 4 + 9) - 0.5) * 0.32 + 0.08 * Math.sin(a * 7 + seed);
    const s = sm((u - sl) / 0.03);
    tmp.copy(cL).lerp(cR, sm(u / Math.max(0.2, sl))).lerp(cS, s);
    c.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals();
  return g;
};
/** a RANGE of snowy mountains along an arc / line: list of [x, z, r, h, seed] (local); merged into one batch on mat VC */
export const addPeaks = (b: Bat, list: [number, number, number, number, number][], y0: number, snowLine = 0.5, rock?: string, rockLo?: string) => {
  for (const [x, z, r, h, s] of list) {
    b.add(peakGeo(r, h, s, snowLine, rock, undefined, rockLo), VC(), TRS(x, y0, z, s));
    // a shoulder peak beside it
    b.add(peakGeo(r * 0.7, h * 0.62, s + 11, snowLine - 0.05, rock, undefined, rockLo), VC(), TRS(x + r * 0.75 * Math.cos(s * 2.3), y0, z + r * 0.4 * Math.sin(s * 2.3), s + 1));
  }
};
/** a SNOWY PINE: a trunk + 3 tiers, snow resting on each tier's top */
export const addPine = (b: Bat, x: number, y: number, z: number, s: number, seed: number) => {
  b.cyl(VC(), 0.12 * s, 0.16 * s, 0.6 * s, 8, TRS(x, y + 0.3 * s, z), "#6a4a34");
  const tiers = [[1.1, 1.3, 0.45], [0.86, 1.15, 1.05], [0.6, 1.0, 1.6]];
  tiers.forEach(([r, h, yy], i) => {
    const g = new THREE.ConeGeometry(r * s, h * s, 14, 3); g.translate(0, (h * s) / 2, 0);
    const p = g.getAttribute("position") as THREE.BufferAttribute, c = new Float32Array(p.count * 3), G = col(i % 2 ? "#2f7a52" : "#2a6e4a"), S = col("#f4f8ff"), t = new THREE.Color();
    for (let k = 0; k < p.count; k++) {
      const u = p.getY(k) / (h * s), a = Math.atan2(p.getZ(k), p.getX(k)), w = 1 + 0.12 * Math.sin(a * 7 + seed + i);
      p.setX(k, p.getX(k) * w); p.setZ(k, p.getZ(k) * w);
      const sn = sm((u - 0.55 - 0.12 * Math.sin(a * 5 + seed)) / 0.06) + (u < 0.04 ? 0.7 : 0);
      t.copy(G).lerp(S, Math.min(1, sn)); c.set([t.r, t.g, t.b], k * 3);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals();
    b.add(g, VC(), TRS(x, y + yy * s, z, seed));
  });
};
/** a snowy ROCK: a slate lump with a snow cap */
export const addRock = (b: Bat, x: number, y: number, z: number, s: number, seed: number) => {
  b.add(lump(1.0 * s, 0.75 * s, 0.85 * s, seed, 0.16, 14), VC(), TRS(x, y, z, seed), "#56627e");
  b.add(lump(0.86 * s, 0.32 * s, 0.72 * s, seed + 5, 0.12, 14), VC(), TRS(x + 0.05 * s, y + 0.5 * s, z, seed), "#f6f9ff");
};
/** an ICE FLOE: a flat white slab with a cyan rim */
export const addFloe = (b: Bat, x: number, y: number, z: number, s: number, seed: number) => {
  b.add(lump(1.0 * s, 0.16 * s, 0.7 * s, seed, 0.22, 12, false), VC(), TRS(x, y - 0.02 * s, z, seed), "#c8ecf8");
  b.add(lump(0.9 * s, 0.1 * s, 0.6 * s, seed + 3, 0.18, 12), VC(), TRS(x, y + 0.04 * s, z, seed), "#ffffff");
};
/** a PALM: a curved ringed trunk + arching notched fronds + coconuts. base (x, y, z), lean dir (dx, dz), height h */
export const addPalm = (b: Bat, x: number, y: number, z: number, h: number, dx: number, dz: number, seed: number) => {
  const r = rng(seed), pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push(V(x + dx * h * 0.35 * u * u, y + h * u, z + dz * h * 0.35 * u * u)); }
  for (let i = 0; i < 8; i++) {
    const a = pts[i], c = pts[i + 1], rad = 0.2 * (1 - 0.45 * (i / 8));
    b.rod(VC(), a, c, rad, 10, i % 2 ? "#b88a5a" : "#9a6c40", rad * 0.92);
    b.add(new THREE.TorusGeometry(rad * 1.02, rad * 0.16, 6, 14), VC(), new THREE.Matrix4().compose(c, new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), c.clone().sub(a).normalize()), V(1, 1, 1)), "#7a5230");
  }
  const top = pts[8];
  for (let k = 0; k < 13; k++) {
    const a = (k / 13) * TAU + r() * 0.25, out = V(Math.cos(a), 0, Math.sin(a)), up = k % 3 === 0 ? 0.75 : 0.05 + r() * 0.3;
    const dir = out.clone().add(V(0, up, 0)).normalize();
    const L = h * (0.3 + r() * 0.1), lg = leafGeo(L, L * 0.34, 12, 0.18, 0.6, 1);
    // blades turned to face the lens (+z) a little: full fronds, never edge-on green wires
    b.add(clean(lg, col(["#2a9a4a", "#3cb056", "#22864a"][k % 3])), VC2(), leafAt(top, dir, V(0, 0.6, 1)));
  }
  for (let k = 0; k < 3; k++) { const a = k * 2.1; b.sph(VC(), TRS(top.x + Math.cos(a) * 0.18, top.y - 0.15, top.z + Math.sin(a) * 0.18, 0, 0, 0, 0.14), 10, "#6a4a2a"); }
};
/** a polar SEA disc around (cx, cz) at y: rings radii, vertex colour by radius (shallows -> deep -> horizon) */
export const seaDisc = (cx: number, cz: number, y: number, radii: number[], colAt: (r: number) => string, seg = 96) => {
  const pos: number[] = [], cl: number[] = [], uv: number[] = [], idx: number[] = [];
  radii.forEach((R) => {
    const c = col(colAt(R));
    for (let i = 0; i <= seg; i++) { const a = (i / seg) * TAU, X = cx + Math.cos(a) * R, Z = cz + Math.sin(a) * R; pos.push(X, y, Z); cl.push(c.r, c.g, c.b); uv.push(X / 9, -Z / 9); }
  });
  for (let j = 0; j < radii.length - 1; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b2 = a + 1, c2 = a + seg + 1, d = c2 + 1; idx.push(a, b2, c2, b2, d, c2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setIndex(idx);
  return g;
};
/** painted RIPPLES (multiplied on the sea: soft darker wave dashes) */
export const ripples = () => ctex("pbRipples", 256, 256, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(40,90,150,0.22)"; g.lineWidth = 3; g.lineCap = "round";
  for (let i = 0; i < 40; i++) { const x = r() * 256, y = r() * 256, w = 14 + r() * 24; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 5, x + w, y); g.stroke(); }
});
/** a SNOW GROUND height-field: h(x, z), vertex colour snow -> blue hollows (by height below the local mean + noise) */
export const snowGround = (xs: number[], zs: number[], h: (x: number, z: number) => number, tint: (x: number, z: number, y: number, c: THREE.Color) => void = () => {}) =>
  heightGrid(xs, [...zs].sort((a, b) => b - a), h, (x, z, y, c) => {   // z DESCENDING: the grid's faces then point up
    const n = vn(x * 0.4 + 3, z * 0.4 + 7);
    c.set("#ffffff").lerp(new THREE.Color("#d2e2fa"), 0.05 + 0.4 * (1 - n) * (1 - n));
    tint(x, z, y, c);
  }, 3);
/** painted SNOW (multiplied: soft blue wind streaks, tiny cold sparkles) */
export const snowTex = () => ctex("pbSnowTex", 512, 512, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 512);
  g.lineCap = "round";
  for (let i = 0; i < 70; i++) { const x = r() * 512, y = r() * 512, w = 40 + r() * 120; g.strokeStyle = `rgba(140,172,228,${0.16 + r() * 0.2})`; g.lineWidth = 4 + r() * 8; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 6 - r() * 8, x + w, y + r() * 4); g.stroke(); }
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(170,200,240,${0.25 + r() * 0.3})`; g.beginPath(); g.arc(r() * 512, r() * 512, 1 + r() * 2, 0, TAU); g.fill(); }
});
export const SNOW = () => hm("pbSnowM", { vertexColors: true, map: snowTex() });
/** a range of n values from a to b */
export const lin = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

/** THE STORE (generic blue big-box): front-face centre c (on the ground), w x h x d. Returns the emissive window material (sunset glow). */
export const buildStore = (b: Bat, g: THREE.Group, c: [number, number, number], w: number, h: number, d: number, key: string) => {
  const [cx, , cz] = c;
  // the body (the front face is the painted canvas plane)
  b.box(VC(), cx - w / 2, 0, cz - d, cx + w / 2, h, cz - 0.02, "#2a6ad0");
  b.box(VC(), cx - w / 2 - 0.12, h - 0.05, cz - d - 0.12, cx + w / 2 + 0.12, h + 0.22, cz + 0.12, "#dfe6f2");
  // the roof snow: a rounded slab + soft drifts + rooftop units
  b.rbox(VC(), w + 0.4, 0.42, d + 0.4, 0.2, TRS(cx, h + 0.36, cz - d / 2), "#f6f9ff");
  for (const [u, v, s] of [[-0.3, -0.2, 1], [0.25, -0.8, 0.8]]) {
    const uz = cz - d * 0.5 + v;
    b.rbox(VC(), 1.3 * s, 0.7 * s, 1.0 * s, 0.1, TRS(cx + u * w, h + 0.75 * s, uz), "#b8c4d8");
    b.rbox(VC(), 1.42 * s, 0.22 * s, 1.12 * s, 0.1, TRS(cx + u * w, h + 0.75 * s + 0.4 * s, uz), "#f6f9ff");
  }
  // THE ENTRANCE BAY: a protruding darker-blue vestibule with glass doors + a white canopy with snow on it
  const bw = w * 0.26, bh = h * 0.66, bd = 1.1;
  b.box(VC(), cx - bw / 2, 0, cz, cx + bw / 2, bh, cz + bd, "#1a4a9a");
  b.box(VC(), cx - bw / 2 - 0.35, bh, cz - 0.05, cx + bw / 2 + 0.35, bh + 0.24, cz + bd + 0.45, "#f2f6fc");
  b.rbox(VC(), bw + 0.75, 0.2, bd + 0.55, 0.09, TRS(cx, bh + 0.31, cz + bd / 2 + 0.2), "#ffffff");
  // the sliding glass doors (the window-glow material) + their frames
  const glass = hm("pbStoreDoor_" + key, { color: "#9fd6f2", emissive: "#000000" });
  const dg = new THREE.PlaneGeometry(bw * 0.84, bh * 0.82); dg.translate(cx, bh * 0.41, cz + bd + 0.012);
  const dm = new THREE.Mesh(dg, glass); dm.receiveShadow = true; g.add(dm);
  b.box(VC(), cx - 0.04, 0, cz + bd, cx + 0.04, bh * 0.82, cz + bd + 0.03, "#e8eef8");
  b.box(VC(), cx - bw * 0.42 - 0.05, bh * 0.82, cz + bd, cx + bw * 0.42 + 0.05, bh * 0.82 + 0.08, cz + bd + 0.03, "#e8eef8");
  // the painted front (+ its glow mask)
  const face = hm("pbStoreFace_" + key, { map: storeFront(w, h), emissiveMap: storeFront(w, h, true), emissive: "#000000" });
  const fg = new THREE.PlaneGeometry(w, h); fg.translate(cx, h / 2, cz);
  const fm = new THREE.Mesh(fg, face); fm.receiveShadow = true; g.add(fm);
  // snow drifts banked against the walls
  for (let i = 0; i < 9; i++) { const u = -0.48 + i * 0.12; if (Math.abs(u) < 0.16) continue; b.add(lump(0.9, 0.38, 0.5, 40 + i, 0.18, 12), VC(), TRS(cx + u * w, 0, cz + 0.12), "#f2f6ff"); }
  return [face, glass] as THREE.MeshLambertMaterial[];
};
/** a snowy wooden HOUSE: body (painted front), a gable roof with a thick snow blanket, a chimney. front faces +z rotated by ry */
export const addHouse = (b: Bat, g: THREE.Group, x: number, z: number, ry: number, w: number, h: number, d: number, wall: string, roof: string, seed: number, glowMats: THREE.MeshLambertMaterial[]) => {
  const M = TRS(x, 0, z, ry);
  b.add(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, -d / 2 - 0.01), VC(), M, wall);
  const m = hm(`pbHouseF_${wall}_${seed}`, { map: houseFront(wall, w, h, seed), emissiveMap: houseFront(wall, w, h, seed, true), emissive: "#ffb050", emissiveIntensity: 0.35 });
  glowMats.push(m);
  const fg = new THREE.PlaneGeometry(w, h); fg.translate(0, h / 2, 0.0); fg.applyMatrix4(M);
  const fm = new THREE.Mesh(fg, m); fm.receiveShadow = true; g.add(fm);
  // the gable (a prism) + the roof slabs + the snow blanket
  const rh = w * 0.42, sh = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, rh)]);
  const gab = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }); gab.translate(0, h, -d);
  b.add(gab, VC(), M, wall);
  const sl = Math.hypot(w / 2, rh) + 0.35, ang = Math.atan2(rh, w / 2);
  for (const s of [-1, 1]) {
    const cxr = (s * w) / 4, cyr = h + rh / 2;
    b.add(new THREE.BoxGeometry(sl, 0.14, d + 0.5).translate(0, 0.07, 0), VC(), MMx(M, TRS(cxr + s * 0.05, cyr + 0.03, -d / 2, 0, 0, s * -ang)), roof);
    b.add(new THREE.BoxGeometry(sl * 0.98, 0.24, d + 0.4).translate(0, 0.26, 0), VC(), MMx(M, TRS(cxr + s * 0.04, cyr + 0.04, -d / 2, 0, 0, s * -ang)), "#f6f9ff");
  }
  b.cyl(VC(), 0.3, 0.3, 0.2, 10, MMx(M, TRS(0, h + rh + 0.12, -d / 2, 0, Math.PI / 2, 0, [1, d * 2.2, 1])), "#f6f9ff");
  b.box(VC(), -w * 0.22 - 0.22, h + rh * 0.4, -d * 0.6 - 0.22, -w * 0.22 + 0.22, h + rh + 0.4, -d * 0.6 + 0.22, "#8a4a3a", M);
  b.box(VC(), -w * 0.22 - 0.27, h + rh + 0.4, -d * 0.6 - 0.27, -w * 0.22 + 0.27, h + rh + 0.58, -d * 0.6 + 0.27, "#f6f9ff", M);
};
const MMx = (a: THREE.Matrix4, b2: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(a, b2);
