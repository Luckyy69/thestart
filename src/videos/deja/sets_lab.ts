// OWNER: agent a (sets). THE SCANNER LAB (local to LAB, sets_layout LABD; shots 6 "lab", 7 "lab" -> "scan" 433-445 = THE TURN).
// A friendly, clean science lab in the LATE AFTERNOON (hangry lab technique: merged vertex-colour batches + its own sets_kit imat
// rig): pale MINT wall tiles to 1.2 m, warm-white plaster above, a speckled vinyl floor, ceiling light panels (OFF: the sun lights
// the room), a wall clock (no numbers), a coat hook with a spare lab coat, a glass cabinet + a potted plant back-left, a sink + a
// bench on the screen-right wall (out of the scanner's way).
//   THE WINDOW (screen-left wall, WIN_L, WIN_W x WIN_H): a multi-pane window, a deep sill, a sunny painted view (sky, a tree,
//     rooftops). The low sun pours through it (an imat APERTURE: the window's pane pattern lands on the floor in front of the
//     scanner + on the bench; the world shadow map (uMapK) adds every prop's shadow). Body owns the VENETIAN BLINDS.
//   THE TURN (labAt.blinds 432-440, rigAt lab -> scan 433-445): the sun's aperture SHRINKS from the top with the blinds' bottom rail
//     (the covered part leaks thin slat stripes that fade with the rig) and the sun's colour fades with the ramp: never a pop.
//     "scan": a DARK COOL navy room lit by the scanner ring's cyan + the screen's cool light (labAt.screen) + a faint magenta rim; the
//     frontal lobe's hot orange on labAt.front.
//   THE BACK WALL round body's SCAN SCREEN: a plain darker slate panel, so the screen reads before + after the turn.
// LABD's camera space EMPTY, the word board's front + the scanner's footprint clear. Nothing readable (no words).
import * as THREE from "three";
import { LAB, Look, labAt, WIN_L, WIN_W, WIN_H, SCREEN_L, SCREEN_W, SCREEN_H, SCANNER_L, BORE_Y, scanPt, SCAN_FRONT_UV } from "./story";
import { ctex, rng } from "../bridge/paint";
import { LABD, rigAt, worldSun } from "./sets_layout";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, LDef, rrect } from "./sets_kit";
import { dzPal } from "./sets_dzkit";

const D = LABD, X0 = -D.halfW, X1 = D.halfW, BZ = D.back, FZ = 5.2, CEIL = D.h, TILE = 1.2, TAU = Math.PI * 2;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(LAB[0] + x, LAB[1] + y, LAB[2] + z);
/** the window opening (on the wall x = X0): z wz0..wz1, y wy0..wy1 */
const wz0 = WIN_L[2] - WIN_W / 2, wz1 = WIN_L[2] + WIN_W / 2, wy0 = WIN_L[1] - WIN_H / 2, wy1 = WIN_L[1] + WIN_H / 2;
/** the slate panel round the screen */
const SP = { x0: SCREEN_L[0] - SCREEN_W / 2 - 0.3, x1: SCREEN_L[0] + SCREEN_W / 2 + 0.3, y0: SCREEN_L[1] - SCREEN_H / 2 - 0.25, y1: SCREEN_L[1] + SCREEN_H / 2 + 0.2 };

// ---------------------------------------------------------------- textures
const tilesTex = () => ctex("djLabTiles", 512, 512, (g, r) => {
  const n = 8, s = 512 / n;
  g.fillStyle = "#8aa898"; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = r(); g.fillStyle = k < 0.15 ? "#c4e4d0" : k < 0.3 ? "#b4d8c4" : "#bcdeca"; rrect(g, i * s + 2, j * s + 2, s - 4, s - 4, 4); g.fill();
    g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(i * s + 6, j * s + 6, s - 16, 3);
  }
});
const plasterTex = () => ctex("djLabPlaster", 256, 256, (g, r) => {
  g.fillStyle = "#f6eedc"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,250" : "160,140,110"},${0.04 * r()})`; g.fillRect(r() * 256, r() * 256, 4, 4); }
});
const vinylTex = () => ctex("djLabVinyl", 512, 512, (g, r) => {
  g.fillStyle = "#c8ccc0"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5200; i++) { const c = ["#8a9488", "#e8ece0", "#a8b0a0", "#6a7a8a", "#d8c8a8"][Math.floor(r() * 5)]; g.fillStyle = c; g.globalAlpha = 0.35 + 0.4 * r(); g.fillRect(r() * 512, r() * 512, 2 + r() * 3, 2 + r() * 2); }
  g.globalAlpha = 1; g.strokeStyle = "rgba(80,90,80,0.35)"; g.lineWidth = 2;
  for (let k = 0; k <= 512; k += 256) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 512); g.moveTo(0, k); g.lineTo(512, k); g.stroke(); }
});
const ceilTex = () => ctex("djLabCeil", 256, 256, (g, r) => {
  g.fillStyle = "#ece8de"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,110,90,${0.08 * r()})`; g.beginPath(); g.arc(r() * 256, r() * 256, 1 + r(), 0, TAU); g.fill(); }
  g.strokeStyle = "#b8b4a8"; g.lineWidth = 6; g.strokeRect(0, 0, 256, 256);
});
/** the slate panel round the screen: plain, a soft vignette */
const slateTex = () => ctex("djLabSlate", 256, 256, (g, r) => {
  const gr = g.createRadialGradient(128, 128, 20, 128, 128, 200); gr.addColorStop(0, "#5a6a78"); gr.addColorStop(1, "#46525e");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "200,220,240" : "0,10,20"},${0.03 * r()})`; g.fillRect(r() * 256, r() * 256, 3, 3); }
});
/** the sunny VIEW out of the window: a warm low-sun sky, a big round tree, rooftops + chimneys (no words) */
const viewTex = () => ctex("djLabView", 1024, 768, (g, r) => {
  const sky = g.createLinearGradient(0, 0, 0, 768); sky.addColorStop(0, "#8ab8e8"); sky.addColorStop(0.55, "#f8d8a8"); sky.addColorStop(1, "#ffc888");
  g.fillStyle = sky; g.fillRect(0, 0, 1024, 768);
  const sun = g.createRadialGradient(240, 560, 10, 240, 560, 420); sun.addColorStop(0, "rgba(255,250,220,0.95)"); sun.addColorStop(0.3, "rgba(255,220,150,0.5)"); sun.addColorStop(1, "rgba(255,200,120,0)");
  g.fillStyle = sun; g.fillRect(0, 0, 1024, 768);
  for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(255,240,230,0.55)"; g.beginPath(); g.ellipse(120 + i * 210 + r() * 40, 120 + r() * 90, 90 + r() * 50, 24 + r() * 10, 0, 0, TAU); g.fill(); }
  // rooftops
  let x = -20;
  while (x < 1024) {
    const w = 130 + r() * 90, h = 120 + r() * 90, y = 768 - h;
    g.fillStyle = ["#c88a6a", "#d8a07a", "#b87a6a", "#e0b088"][Math.floor(r() * 4)]; g.fillRect(x, y + 40, w, h);
    g.fillStyle = ["#7a4a4a", "#8a5a4a", "#6a4a5a"][Math.floor(r() * 3)]; g.beginPath(); g.moveTo(x - 10, y + 44); g.lineTo(x + w / 2, y - 14); g.lineTo(x + w + 10, y + 44); g.closePath(); g.fill();
    g.fillStyle = "#6a4a40"; g.fillRect(x + w * 0.7, y - 10, 18, 40);
    for (let k = 0; k < 2; k++) { g.fillStyle = "#ffe0a0"; g.fillRect(x + 20 + k * (w - 60), y + 70, 24, 30); }
    g.strokeStyle = "#2a1c24"; g.lineWidth = 3; g.strokeRect(x, y + 40, w, h);
    x += w + 10;
  }
  // the big round tree, sun-rimmed
  g.fillStyle = "#5a3a2a"; g.fillRect(700, 420, 30, 348);
  for (let i = 0; i < 26; i++) { const a = r() * TAU, d = r() * 150; g.fillStyle = ["#5a8a3a", "#6a9a42", "#4a7a34", "#8ab04a"][Math.floor(r() * 4)]; g.beginPath(); g.arc(715 + Math.cos(a) * d, 330 + Math.sin(a) * d * 0.8, 60 + r() * 40, 0, TAU); g.fill(); }
  for (let i = 0; i < 12; i++) { const a = Math.PI * (0.6 + r() * 0.8), d = 150 + r() * 30; g.fillStyle = "rgba(255,230,140,0.55)"; g.beginPath(); g.arc(715 + Math.cos(a) * d, 330 + Math.sin(a) * d * 0.8, 24 + r() * 14, 0, TAU); g.fill(); }
});
/** a clock face (ticks only, no numbers) */
const clockTex = () => ctex("djLabClock", 256, 256, (g) => {
  g.fillStyle = "#fbf6ea"; g.beginPath(); g.arc(128, 128, 124, 0, TAU); g.fill();
  for (let i = 0; i < 60; i++) { const a = (i / 60) * TAU, l = i % 5 ? 8 : 20; g.strokeStyle = "#2a2430"; g.lineWidth = i % 5 ? 2 : 6; g.beginPath(); g.moveTo(128 + Math.cos(a) * (116 - l), 128 + Math.sin(a) * (116 - l)); g.lineTo(128 + Math.cos(a) * 116, 128 + Math.sin(a) * 116); g.stroke(); }
  g.lineCap = "round"; g.strokeStyle = "#2a2430"; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 52, 128 + 22); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 - 18, 128 - 86); g.stroke();
  g.fillStyle = "#d84a3a"; g.beginPath(); g.arc(128, 128, 9, 0, TAU); g.fill();
});
/** bottles + jars on glass shelves (cabinet back) */
const jarsTex = () => ctex("djLabJars", 256, 512, (g, r) => {
  g.fillStyle = "#e8f0ec"; g.fillRect(0, 0, 256, 512);
  for (let s = 0; s < 4; s++) {
    const y = 120 + s * 125; g.fillStyle = "#b8c8c4"; g.fillRect(0, y, 256, 6);
    let x = 8;
    while (x < 240) {
      const w = 24 + r() * 26, h = 50 + r() * 50, c = ["#6ac8b8", "#e8a84a", "#a86ad8", "#e86a6a", "#6a9ae8", "#f0e0a0"][Math.floor(r() * 6)];
      g.fillStyle = c; g.globalAlpha = 0.85; rrect(g, x, y - h, w, h, 6); g.fill(); g.globalAlpha = 1;
      g.fillStyle = "#4a4a52"; g.fillRect(x + w * 0.25, y - h - 10, w * 0.5, 12);
      g.fillStyle = "rgba(255,255,255,0.55)"; g.fillRect(x + 4, y - h + 6, 4, h - 14);
      x += w + 6;
    }
  }
});

// ---------------------------------------------------------------- the rig per look
type Rig = { au: C3; ad: C3; sun: C3; win: C3; bounce: C3; fill: C3; ring: C3; scr: C3; mag: C3; hot: C3; view: number; idle: number };
const RIGS: Partial<Record<Look, Rig>> = {
  // the late afternoon: the warm low sun through the window, BLUE shade, a warm floor bounce, the scanner idle
  lab: { au: [0.56, 0.62, 0.78], ad: [0.5, 0.46, 0.42], sun: [2.3, 1.7, 1.0], win: [0.6, 0.5, 0.36], bounce: [0.5, 0.36, 0.2], fill: [0.3, 0.32, 0.4],
    ring: [0.1, 0.25, 0.3], scr: [0.05, 0.08, 0.12], mag: [0, 0, 0], hot: [0, 0, 0], view: 1.0, idle: 0.3 },
  // THE TURN: dark, cool navy; the scanner ring's cyan + the screen's cool blue (powered by labAt.screen), a magenta rim
  scan: { au: [0.07, 0.1, 0.2], ad: [0.03, 0.04, 0.09], sun: [0, 0, 0], win: [0.03, 0.05, 0.1], bounce: [0, 0, 0], fill: [0.05, 0.07, 0.16],
    ring: [0.3, 1.1, 1.45], scr: [0.12, 0.28, 0.7], mag: [0.42, 0.1, 0.48], hot: [1.6, 0.75, 0.18], view: 0.3, idle: 1 },
};

export class LabShell {
  root = new THREE.Group();
  private S = lset();
  private viewM: THREE.ShaderMaterial; private panelM: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...LAB);
    const tileM = imat(S, { map: tilesTex(), rep: [1 / TILE, 1 / TILE], spec: 60, specK: 0.35, rim: 0.05 });
    const plM = imat(S, { map: plasterTex(), rep: [0.5, 0.5], rim: 0.03 });
    const floorM = imat(S, { map: vinylTex(), rep: [0.5, 0.5], spec: 50, specK: 0.3 });
    const ceilM = imat(S, { map: ceilTex(), rep: [1 / 0.6, 1 / 0.6] });
    const slateM = imat(S, { map: slateTex(), rep: [1 / (SP.x1 - SP.x0), 1 / (SP.y1 - SP.y0)], spec: 30, specK: 0.15 });
    const hole = [[wz0, wz1, wy0, wy1]];
    // ================================================== THE SHELL (it CASTS: the world sun only gets in through the window)
    b.add(flat(X0, BZ, X1, FZ, 0), floorM);
    b.add(flat(X0, BZ, X1, FZ, CEIL), ceilM);
    b.add(wallZ(X0, X1, 0, TILE, BZ), tileM);
    b.add(wallZ(X0, X1, TILE, CEIL, BZ, [[SP.x0, SP.x1, SP.y0, SP.y1]]), plM);
    b.add(wallZ(SP.x0, SP.x1, Math.max(TILE, SP.y0), SP.y1, BZ + 0.004), slateM);
    b.add(wallX(X0, BZ, FZ, 0, TILE, hole), tileM); b.add(wallX(X0, BZ, FZ, TILE, CEIL, hole), plM);
    b.add(wallX(X1, BZ, FZ, 0, TILE), tileM); b.add(wallX(X1, BZ, FZ, TILE, CEIL), plM);
    // the wall's outer skin round the window (so the shadow map has a clean window-shaped hole: the walls are 0.2 thick)
    b.add(wallX(X0 - 0.2, BZ - 0.2, FZ, -0.1, CEIL + 0.2, hole), P.paint);
    b.box(P.paint, X0 - 0.2, CEIL + 0.02, BZ - 0.2, X1 + 0.2, CEIL + 0.2, FZ, "#e8e4da");   // QA-B: 2 cm off the ceiling flat (coplanar z-fight)
    b.box(P.paint, X0 - 0.2, -0.1, BZ - 0.2, X1 + 0.2, CEIL + 0.2, BZ - 0.02, "#e8e4da");   // QA-B: 2 cm behind the tile wall (its face sat on z = BZ: z-fight 505-572)
    // the tile cap rail + skirting (ink-friendly lines)
    for (const [x0, z0, x1, z1] of [[X0, BZ, X1, BZ + 0.03], [X0, BZ, X0 + 0.03, FZ], [X1 - 0.03, BZ, X1, FZ]] as number[][]) {
      c.box(P.paint, x0, TILE - 0.02, z0, x1, TILE + 0.03, z1, "#6a9a84");
      c.box(P.paint, x0, 0, z0, x1, 0.1, z1, "#5a7a6a");
    }
    // the slate panel's thin steel frame
    for (const [x0, y0, x1, y1] of [[SP.x0 - 0.03, SP.y1, SP.x1 + 0.03, SP.y1 + 0.04], [SP.x0 - 0.03, SP.y0 - 0.04, SP.x1 + 0.03, SP.y0], [SP.x0 - 0.04, SP.y0 - 0.04, SP.x0, SP.y1 + 0.04], [SP.x1, SP.y0 - 0.04, SP.x1 + 0.04, SP.y1 + 0.04]] as number[][])
      c.box(P.metal, x0, Math.max(TILE + 0.03, y0), BZ, x1, y1, BZ + 0.025, "#8a96a0");
    // ================================================== THE WINDOW: reveals, frame + mullions, a deep sill, a pelmet, the view
    {
      const fx = X0 + 0.005;
      for (const [za, zb, ya, yb] of [[wz0 - 0.08, wz1 + 0.08, wy1, wy1 + 0.08], [wz0 - 0.08, wz0, wy0, wy1], [wz1, wz1 + 0.08, wy0, wy1]] as number[][])
        c.box(P.paint, fx, ya, za, fx + 0.06, yb, zb, "#f8f4ea");
      // reveals (the wall's depth)
      c.box(P.paint, X0 - 0.2, wy0, wz0 - 0.02, X0, wy1, wz0, "#ece6d8"); c.box(P.paint, X0 - 0.2, wy0, wz1, X0, wy1, wz1 + 0.02, "#ece6d8");
      c.box(P.paint, X0 - 0.2, wy1, wz0, X0, wy1 + 0.02, wz1, "#ece6d8");
      // the sash frame: 3 x 2 panes (mullions + a transom), sitting 0.12 into the reveal
      const sx = X0 - 0.12;
      for (let i = 0; i <= 3; i++) { const z = wz0 + (i * WIN_W) / 3; c.box(P.paint, sx - 0.025, wy0, z - 0.025, sx + 0.025, wy1, z + 0.025, "#fbf8f0"); }
      for (const y of [wy0, wy0 + WIN_H * 0.62, wy1]) c.box(P.paint, sx - 0.025, y - 0.025, wz0, sx + 0.025, y + 0.025, wz1, "#fbf8f0");
      // a pale glass sheen (no depth write: the view reads through it)
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(WIN_W, WIN_H), new THREE.MeshBasicMaterial({ color: "#fff4e0", transparent: true, opacity: 0.08, depthWrite: false }));
      gl.position.set(sx, WIN_L[1], WIN_L[2]); gl.rotation.y = Math.PI / 2; G.add(gl);
      // the deep sill + a small plant + a beaker on it
      c.rbox(P.paint, 0.36, 0.05, WIN_W + 0.3, 0.015, TRS(X0 + 0.02, wy0 - 0.025, WIN_L[2]), "#fbf8f0");
      c.box(P.paint, X0, wy0 - 0.12, wz0 - 0.1, X0 + 0.06, wy0 - 0.05, wz1 + 0.1, "#e8e2d4");
      c.cyl(P.paint, 0.07, 0.055, 0.12, 14, TRS(X0 + 0.07, wy0 + 0.06, wz1 - 0.2), "#d8784a");
      const q = rng(71);
      for (let i = 0; i < 7; i++) c.add(new THREE.SphereGeometry(0.05 + q() * 0.03, 10, 8), P.cloth, TRS(X0 + 0.07 + (q() - 0.5) * 0.08, wy0 + 0.17 + q() * 0.1, wz1 - 0.2 + (q() - 0.5) * 0.1), "#5aa04a");
      c.cyl(P.glass, 0.04, 0.045, 0.14, 14, TRS(X0 + 0.07, wy0 + 0.07, wz0 + 0.3), "#bfe8e0");
      // the PELMET (body's blinds stack hides under it)
      c.box(P.wood, X0, wy1 + 0.08, wz0 - 0.15, X0 + 0.16, wy1 + 0.3, wz1 + 0.15, "#f0ece0");
      // the view (outside, self-lit; dims with the rig)
      this.viewM = imat(S, { map: viewTex(), emap: true, em: [1, 1, 1] });
      const vb = new Bat(); vb.add(new THREE.PlaneGeometry(WIN_W * 1.9, WIN_H * 1.6), this.viewM, TRS(X0 - 1.4, WIN_L[1] + 0.1, WIN_L[2], Math.PI / 2), "#ffffff"); vb.build(G, false); // (never casts: the sun comes through it)
    }
    // ================================================== CEILING LIGHT PANELS (off: the sun lights the room)
    this.panelM = imat(S, { col: "#f4f6f8", self: [0.12, 0.13, 0.15], spec: 40, specK: 0.3 });
    for (const [px, pz] of [[-1.6, -1.2], [1.6, -1.2], [-1.6, 1.3], [1.6, 1.3], [0, 3.6]] as [number, number][]) {
      c.box(P.metal, px - 0.66, CEIL - 0.05, pz - 0.36, px + 0.66, CEIL, pz + 0.36, "#c8ccd0");
      c.box(this.panelM, px - 0.6, CEIL - 0.055, pz - 0.3, px + 0.6, CEIL - 0.05, pz + 0.3, "#ffffff");
    }
    // ================================================== BACK-LEFT: a tall glass cabinet + a potted plant (clear of the word board)
    {
      const x0 = X0 + 0.32, x1 = X0 + 1.12, z0 = BZ, z1 = BZ + 0.45, h = 2.1;
      c.box(P.wood, x0, 0, z0, x1, 0.75, z1, "#e8e0cc");                                                // the base cupboard
      c.box(P.metal, (x0 + x1) / 2 - 0.12, 0.6, z1, (x0 + x1) / 2 + 0.12, 0.63, z1 + 0.02, "#8a96a0");
      c.box(P.wood, x0, 0.75, z0, x1, 0.78, z1, "#d8d0bc");
      c.add(new THREE.PlaneGeometry(x1 - x0 - 0.08, h - 0.88), imat(S, { map: jarsTex(), self: [0.1, 0.1, 0.1], spec: 70, specK: 0.5 }), TRS((x0 + x1) / 2, 0.78 + (h - 0.78) / 2, z0 + 0.04), "#ffffff");
      for (const x of [x0, x1 - 0.04]) c.box(P.wood, x, 0.78, z0, x + 0.04, h, z1, "#e8e0cc");
      c.box(P.wood, x0, h - 0.04, z0, x1, h + 0.04, z1 + 0.02, "#e8e0cc");
      c.box(P.metal, (x0 + x1) / 2 - 0.01, 0.78, z1 - 0.02, (x0 + x1) / 2 + 0.01, h - 0.04, z1, "#c8ccd0");
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 - 0.08, h - 0.86), new THREE.MeshBasicMaterial({ color: "#e8fff8", transparent: true, opacity: 0.1, depthWrite: false }));
      glass.position.set((x0 + x1) / 2, 0.78 + (h - 0.78) / 2, z1 - 0.01); G.add(glass);
      // the potted plant beside it
      const px = X0 + 1.42, pz = BZ + 0.35;   // QA fix: shifted with the cabinet
      c.lathe(P.paint, [[0.001, 0], [0.16, 0], [0.2, 0.36], [0.22, 0.38], [0.001, 0.38]], TRS(px, 0, pz), 20, "#e8a04a");
      const q = rng(83);
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * TAU + q() * 0.3, len = 0.45 + q() * 0.4;
        c.tube(P.cloth, [v3(px, 0.36, pz), v3(px + Math.cos(a) * 0.12, 0.36 + len * 0.6, pz + Math.sin(a) * 0.08), v3(px + Math.cos(a) * 0.32, 0.36 + len, pz + Math.sin(a) * 0.2)], 0.03, 10, i % 2 ? "#4a9a4a" : "#6ab85a", 5);
      }
    }
    // ================================================== THE BACK WALL extras: the clock, a coat hook + spare lab coat
    {
      c.cyl(P.paint, 0.26, 0.26, 0.05, 32, TRS(2.4, 2.6, BZ + 0.025, 0, Math.PI / 2), "#3a4a5a");
      c.add(new THREE.CircleGeometry(0.22, 36), imat(S, { map: clockTex(), self: [0.12, 0.12, 0.12] }), TRS(2.4, 2.6, BZ + 0.052), "#ffffff");
      const hx = 2.95, hy = 1.9;
      c.box(P.wood, hx - 0.22, hy, BZ, hx + 0.22, hy + 0.06, BZ + 0.03, "#b08050");
      c.rod(P.metal, v3(hx, hy + 0.03, BZ + 0.03), v3(hx, hy + 0.06, BZ + 0.12), 0.012, 6, "#8a96a0");
      c.add(new THREE.CapsuleGeometry(0.16, 0.7, 4, 12), P.cloth, TRS(hx, hy - 0.42, BZ + 0.12, 0, 0, 0, [1, 1, 0.35]), "#f8f8f4");
      c.box(P.cloth, hx - 0.012, hy - 0.85, BZ + 0.18, hx + 0.012, hy - 0.05, BZ + 0.19, "#d8dce0");
    }
    // ================================================== SCREEN-RIGHT WALL: a bench + a sink (clear of the scanner), a shelf
    {
      const z0 = -0.6, z1 = 1.8, xb = X1 - 0.65;
      c.box(P.wood, xb, 0, z0, X1, 0.86, z1, "#e8e0cc");
      c.box(P.paint, xb - 0.03, 0.86, z0 - 0.03, X1, 0.92, z1 + 0.03, "#4a5a5a");
      for (let i = 0; i < 4; i++) { const zc = z0 + 0.3 + i * 0.6; c.box(P.metal, xb - 0.01, 0.72, zc - 0.1, xb, 0.74, zc + 0.1, "#8a96a0"); c.box(P.paint, xb - 0.005, 0.08, zc - 0.29, xb, 0.84, zc - 0.28, "#c8c0ac"); }
      // the sink + the gooseneck tap
      const sz = 1.25;
      c.box(P.metal, xb + 0.08, 0.78, sz - 0.25, X1 - 0.08, 0.925, sz + 0.25, "#b8c0c8");
      c.tube(P.metal, [v3(X1 - 0.08, 0.92, sz), v3(X1 - 0.12, 1.25, sz), v3(X1 - 0.26, 1.32, sz), v3(X1 - 0.33, 1.15, sz)], 0.018, 20, "#c8d0d8", 8);
      // a few things on the bench: a microscope-ish block, beakers, a rack of test tubes
      c.rbox(P.paint, 0.22, 0.12, 0.3, 0.03, TRS(X1 - 0.32, 0.98, 0.0), "#f0f0f0");
      c.rod(P.paint, v3(X1 - 0.38, 1.0, 0.0), v3(X1 - 0.32, 1.35, 0.0), 0.04, 10, "#f0f0f0");
      c.cyl(P.metal, 0.035, 0.035, 0.12, 12, TRS(X1 - 0.44, 1.3, 0.0, 0, 0, 0.6), "#3a3a42");
      ([[0.45, "#6ac8b8"], [0.6, "#e8a84a"]] as [number, string][]).forEach(([z, col]) => { c.cyl(P.glass, 0.05, 0.05, 0.14, 14, TRS(X1 - 0.3, 0.99, z), "#e8fff8"); c.cyl(P.paint, 0.046, 0.046, 0.07, 14, TRS(X1 - 0.3, 0.955, z), col); });
      c.box(P.wood, X1 - 0.5, 0.92, 1.7, X1 - 0.1, 0.97, 1.78, "#b08050");
      for (let i = 0; i < 5; i++) c.cyl(P.glass, 0.016, 0.016, 0.16, 8, TRS(X1 - 0.46 + i * 0.08, 1.02, 1.74), ["#e86a6a", "#6a9ae8", "#e8c84a", "#6ac8b8", "#a86ad8"][i]);
      // a wall shelf above the bench with binders + a globe-ish model brain (pink)
      c.box(P.wood, X1 - 0.3, 1.75, z0 + 0.2, X1, 1.78, z1 - 0.2, "#b08050");
      for (let i = 0; i < 8; i++) c.box(P.paint, X1 - 0.27, 1.78, z0 + 0.3 + i * 0.07, X1 - 0.03, 2.08 - (i % 3) * 0.03, z0 + 0.36 + i * 0.07, ["#3a6aa8", "#e8b84a", "#4a8a5a", "#c84a3a"][i % 4]);
      c.add(new THREE.SphereGeometry(0.13, 18, 12), P.paint, TRS(X1 - 0.16, 1.9, z1 - 0.45, 0, 0, 0, [0.85, 0.75, 1.1]), "#f0a0b0");
    }
    b.build(G, true); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (rigAt(RIGS as Record<string, Rig>, id, f) ?? RIGS.lab) as Rig, st = labAt(id, t);
    S.u.uMapK.value = 1; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.15; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...LAB);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, FZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.45; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    // ---- the SUN through the window: the world's frozen lab sun; the blinds' bottom rail comes down 432-440 (aperture 0 = the clear
    // part under the rail, with the sash's 3 panes; aperture 1 = the covered part above it: thin slat gaps). All continuous in f.
    const sd = worldSun(id), bl = Math.min(1, Math.max(0, st.blinds)), yb = wy1 - WIN_H * bl;
    (S.u.uSD.value as THREE.Vector3).copy(sd);
    (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    const n = v3(1, 0, 0), u = v3(0, 0, 1), vv = v3(0, 1, 0), cz = W(0, 0, WIN_L[2]).z, sx = W(X0 - 0.12, 0, 0).x;
    if (yb - wy0 > 0.004) setAperture(S, 0, { c: v3(sx, W(0, (wy0 + yb) / 2, 0).y, cz), n, u, v: vv, hw: WIN_W / 2, hh: (yb - wy0) / 2, bays: 1, pier: 0, arch: false, cols: 3, rows: 0, bar: 0.022 });
    else setAperture(S, 0, null);
    const cov = wy1 - yb, pitch = 0.055;
    // the slats leak thin gaps; they also close up as they settle (the leak fades out over the drop)
    if (cov > 0.004 && bl < 0.999) setAperture(S, 1, { c: v3(sx, W(0, (yb + wy1) / 2, 0).y, cz), n, u, v: vv, hw: WIN_W / 2, hh: cov / 2, bays: 1, pier: 0, arch: false, cols: 3, rows: Math.max(2, cov / pitch), bar: pitch * (0.36 + 0.13 * bl) });
    else setAperture(S, 1, null);
    // ---- the point lights
    const scr = st.screen, idle = rg.idle, k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];
    const [gx, , gz] = SCANNER_L, [fx, fy, fz] = scanPt(...SCAN_FRONT_UV), sunLeft = Math.max(0, 1 - Math.max(0, (bl - 0.5) / 0.5));   // QA fix: the blinds hang half-down (slats open) until 432
    const pow = Math.max(0.25, scr);                                                                     // the scanner idles at 25 %
    const L: LDef[] = [
      { p: W(X0 + 0.5, WIN_L[1] - 0.1, WIN_L[2]), c: k3(rg.win, 0.4 + 0.6 * sunLeft), r: 1.8 },          // the window's soft sky glow
      { p: W(0.6, 0.35, 0.6), c: k3(rg.bounce, sunLeft), r: 2.6 },                                      // the sun patch's warm floor bounce
      { p: W(X1 - 0.5, 0.6, 1.0), c: k3(rg.bounce, 0.5 * sunLeft), r: 1.4 },                            // ... and on the bench
      { p: W(0.3, 2.2, 4.4), c: rg.fill, r: 5.5 },                                                     // the cool camera-side fill
      { p: W(gx - 0.35, BORE_Y, gz + 0.55), c: k3(rg.ring, pow * idle), r: 1.9 },                        // the scanner ring's cyan
      { p: W(gx + 0.5, BORE_Y + 0.9, gz + 0.3), c: k3(rg.ring, 0.45 * pow * idle), r: 1.6 },
      { p: W(SCREEN_L[0], SCREEN_L[1] - 0.75, SCREEN_L[2] + 1.0), c: k3(rg.scr, 0.2 + 0.8 * scr), r: 2.0 },  // the screen's cool light
      { p: W(SCREEN_L[0] - 1.6, 1.2, SCREEN_L[2] + 1.6), c: k3(rg.scr, 0.25 * scr), r: 1.8 },
      { p: W(X1 - 0.4, 2.6, 2.4), c: rg.mag, r: 3.2 },                                                 // the faint magenta rim
      { p: W(fx, fy, fz + 0.6), c: k3(rg.hot, st.front), r: 1.5 },                                      // the frontal lobe's hot glow
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.viewM.uniforms.uEm.value as THREE.Vector3).set(rg.view, rg.view * 0.97, rg.view * 0.93);
    (this.panelM.uniforms.uSelf.value as THREE.Vector3).set(0.12 * rg.view + 0.03, 0.13 * rg.view + 0.04, 0.15 * rg.view + 0.06);
  }
}
