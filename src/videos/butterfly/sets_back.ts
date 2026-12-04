// OWNER: agent a (sets). BACKSTAGE (local to BACK, sets_layout BACKD; shots 1 "back", 4 "back", 7 THE PEAK "meme", 11 "back").
// The wings of a small school theatre at a TALENT SHOW, GOLDEN HOUR, lit by the WORLD rig (bridge two-tone + the world sun's shadow
// map: the cast, the props and the set agree; the "meme" look re-lights it at once). Thick (box) walls so the low sun only gets in
// through the DOCK DOOR:
//   THE MAIN CURTAIN (z CURT_Z, x +-BACK_HW): heavy red VELVET with real sine-pleated folds (vertex-shaded troughs, a pile texture),
//     a thick rounded LEADING EDGE at the gap, a gold FRINGE at the hem (1.2 cm in front of the cloth: no coplanar faces), a swagged
//     VALANCE above. backAt.part (798-812) slides + bunches the two halves (scale about their outer edges: never a pop).
//   THE STAGE beyond: the PROSCENIUM wall (z -2.5) round a big opening, the warm-lit APRON (self-lit boards: the stage lights), the
//     SPOTLIGHT pool decal (SPOT_L, r SPOT_R), a footlight lip, the dim AUDITORIUM (raked rows of red seat backs, generic silhouette
//     heads, a dark back wall, a green exit glow with NO words, dim warm sconces).
//   THE WINGS: dark painted boards (planks along z, scuffs, no words), the screen-left wall with THE DOCK DOOR (a steel reveal, a
//     roller shutter rolled up into its drum, a sunny loading yard outside: warm concrete, a low wall, round trees), a PIN RAIL with
//     ropes up to the fly loft + hanging sandbags, the screen-right wall (a fixed steel ladder, a grey fuse box, a red hose reel, conduit),
//     a lighting BOOM (two warm lanterns), the fly loft (battens + black borders), a back wall.
//   THE MEME BACKDROP (shot 7 only): a slow-turning queasy GREEN / VIOLET SPIRAL disc right behind BEAN (in front of the curtain, an
//     inked flat plane: 6 identical arms, one 1/6 turn per memeAt.spiral cycle: no wrap jump).
// BACKD's camera space + BEAN_OUT stay EMPTY (props own the costume rail, the prop table, the mirror, the stool, the bucket, tape).
import * as THREE from "three";
import { BACK, GAP_W, GAP_W2, SHOTS, SPOT_L, SPOT_R, backAt, memeAt } from "./story";
import { BACKD } from "./sets_layout";
import { Bat, TRS, V3, curtain } from "./sets_kit";
import { hm, rep2 } from "./sets_mat";
import { ctex, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const D = BACKD, HW = D.halfW, CZ = D.curtZ, TAU = Math.PI * 2;
/** the proscenium wall (z), the apron's front lip (z), the auditorium floor (y), the fly-loft ceiling (y), the back wall (z) */
const PZ = -2.5, LIP = -5.0, AUD_Y = -1.0, CEIL = 5.8, BZ = 6.2, WT = 0.3;
const DK = D.dock, DZ0 = DK.c[2] - DK.w / 2, DZ1 = DK.c[2] + DK.w / 2, DH = DK.h;
/** the roller shutter's bottom edge (the door's clear opening is y 0 .. SHUT_Y): lightfx's sun shaft uses it */
export const SHUT_Y = DH - 0.55;

// ---------------------------------------------------------------- painted textures
/** dark painted stage boards (2 x 2 m tile, planks along z): worn black paint over brown, seams, scuffs, a few old paint specks */
const boardsTex = () => ctex("bfBkBoards", 1024, 1024, (g, r) => {
  const n = 14, w = 1024 / n;
  for (let i = 0; i < n; i++) {
    const v = 0.85 + 0.3 * r();
    g.fillStyle = `rgb(${Math.round(118 * v)},${Math.round(86 * v)},${Math.round(68 * v)})`; g.fillRect(i * w, 0, w, 1024);
    for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? "130,104,86" : "20,12,14"},${0.12 + 0.12 * r()})`; g.lineWidth = 1 + r() * 2; g.beginPath(); const x = i * w + 4 + r() * (w - 8); g.moveTo(x, 0); g.bezierCurveTo(x + 5, 340, x - 5, 680, x + 2, 1024); g.stroke(); }
    g.fillStyle = "rgba(12,8,10,0.9)"; g.fillRect(i * w, 0, 3, 1024);
    for (let k = 0; k < 2; k++) { const y = r() * 1024; g.fillStyle = "rgba(12,8,10,0.85)"; g.fillRect(i * w, y, w, 3); g.fillStyle = "rgba(160,130,110,0.18)"; g.fillRect(i * w, y + 3, w, 2); }
  }
  for (let i = 0; i < 70; i++) { const x = r() * 1024, y = r() * 1024, gr = g.createRadialGradient(x, y, 0, x, y, 30 + r() * 70); gr.addColorStop(0, `rgba(170,140,120,${0.05 + 0.06 * r()})`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - 100, y - 100, 200, 200); }
  for (let i = 0; i < 220; i++) { g.fillStyle = ["rgba(240,220,190,0.5)", "rgba(90,140,200,0.4)", "rgba(220,90,80,0.35)", "rgba(250,210,90,0.4)"][i % 4]; g.beginPath(); g.arc(r() * 1024, r() * 1024, 1 + r() * 2.5, 0, TAU); g.fill(); }
});
/** red velvet pile (1 x 1 m): fine vertical streaks + a soft nap shimmer (the folds come from the geometry) */
const velvetTex = () => ctex("bfBkVelvet", 512, 512, (g, r) => {
  g.fillStyle = "#d42a3c"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 2) { g.fillStyle = `rgba(${r() < 0.5 ? "255,120,130" : "70,0,16"},${0.03 + 0.05 * r()})`; g.fillRect(x, 0, 2, 512); }
  for (let i = 0; i < 40; i++) { const x = r() * 512, gr = g.createLinearGradient(x - 20, 0, x + 20, 0); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.5, `rgba(255,150,150,${0.05 * r()})`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - 20, 0, 40, 512); }
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,190,190" : "40,0,10"},${0.05 * r()})`; g.fillRect(r() * 512, r() * 512, 1, 3); }
});
/** the gold bullion FRINGE (0.625 m x 0.14 m tile, alpha-cut): a braided header band + twisted strands */
const fringeTex = () => ctex("bfBkFringe", 512, 128, (g, r) => {
  g.clearRect(0, 0, 512, 128);
  g.fillStyle = "#c8902a"; g.fillRect(0, 0, 512, 30);
  for (let x = 0; x < 512; x += 16) { g.fillStyle = "#f4cc5a"; g.beginPath(); g.ellipse(x + 8, 15, 9, 11, 0.6, 0, TAU); g.fill(); g.strokeStyle = "rgba(90,50,10,0.7)"; g.lineWidth = 2; g.stroke(); }
  for (let x = 2; x < 512; x += 7) {
    const len = 84 + r() * 10; g.strokeStyle = r() < 0.5 ? "#e8b440" : "#c8902a"; g.lineWidth = 5;
    g.beginPath(); g.moveTo(x, 28); g.lineTo(x + 1, 28 + len); g.stroke();
    g.strokeStyle = "rgba(255,240,170,0.6)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 1, 30); g.lineTo(x, 28 + len * 0.7); g.stroke();
  }
});
/** dark painted wall (2 x 2 m): matt black-plum paint over block work */
const blackWallTex = () => ctex("bfBkWall", 512, 512, (g, r) => {
  g.fillStyle = "#3a3040"; g.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) {
    const x = i * 128 + (j % 2 ? 64 : 0) - 64, y = j * 64;
    g.fillStyle = `rgba(${r() < 0.5 ? "110,100,120" : "10,6,12"},${0.12 * r()})`; g.fillRect(x + 2, y + 2, 124, 60);
    g.strokeStyle = "rgba(10,6,12,0.5)"; g.lineWidth = 3; g.strokeRect(x, y, 128, 64);
  }
  for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "120,110,130" : "0,0,0"},${0.05 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** warm concrete (the loading yard outside the dock door, 2 x 2 m) */
const yardTex = () => ctex("bfBkYard", 512, 512, (g, r) => {
  g.fillStyle = "#d0b090"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) { const x = r() * 512, y = r() * 512, gr = g.createRadialGradient(x, y, 0, x, y, 40 + r() * 60); gr.addColorStop(0, `rgba(${r() < 0.5 ? "255,240,220" : "120,90,70"},0.08)`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - 100, y - 100, 200, 200); }
  g.strokeStyle = "rgba(90,70,60,0.5)"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 256); g.lineTo(512, 256); g.moveTo(256, 0); g.lineTo(256, 512); g.stroke();
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,240" : "60,40,30"},${0.08 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** roller-shutter slats (1 x 1 m) */
const slatTex = () => ctex("bfBkSlat", 256, 256, (g) => {
  g.fillStyle = "#8a8e96"; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) { const gr = g.createLinearGradient(0, y, 0, y + 16); gr.addColorStop(0, "#b8bcc4"); gr.addColorStop(0.5, "#8a8e96"); gr.addColorStop(1, "#5a5e66"); g.fillStyle = gr; g.fillRect(0, y, 256, 16); g.fillStyle = "rgba(20,20,30,0.6)"; g.fillRect(0, y + 14, 256, 2); }
});
/** the apron's STAGE-LIGHT glow mask (u = x -4..4, v = z PZ (top) .. LIP (bottom)): a warm wash, hottest round the spotlight */
const apronGlowTex = () => ctex("bfBkApronGlow", 512, 256, (g) => {
  g.fillStyle = "#000"; g.fillRect(0, 0, 512, 256);
  const W = 512, H = 256, X = (x: number) => ((x + HW) / (2 * HW)) * W, Y = (z: number) => ((z - PZ) / (LIP - PZ)) * H;
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "rgba(255,190,110,0.5)"); gr.addColorStop(1, "rgba(255,170,90,0.3)");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const sx = X(SPOT_L[0]), sy = Y(SPOT_L[2]), sp = g.createRadialGradient(sx, sy, 0, sx, sy, 170); sp.addColorStop(0, "rgba(255,230,170,0.7)"); sp.addColorStop(1, "rgba(255,200,120,0)");
  g.fillStyle = sp; g.fillRect(0, 0, W, H);
  const ed = g.createLinearGradient(0, 0, W, 0); ed.addColorStop(0, "rgba(0,0,0,0.75)"); ed.addColorStop(0.22, "rgba(0,0,0,0)"); ed.addColorStop(0.78, "rgba(0,0,0,0)"); ed.addColorStop(1, "rgba(0,0,0,0.75)");
  g.fillStyle = ed; g.fillRect(0, 0, W, H);
});
/** the SPOTLIGHT pool (a crisp warm ellipse with a soft hot core) */
const spotTex = () => ctex("bfBkSpot", 512, 512, (g) => {
  g.clearRect(0, 0, 512, 512);
  const gr = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  gr.addColorStop(0, "rgba(255,246,214,1)"); gr.addColorStop(0.72, "rgba(255,232,180,0.95)"); gr.addColorStop(0.9, "rgba(255,214,150,0.75)"); gr.addColorStop(0.97, "rgba(255,200,130,0.2)"); gr.addColorStop(1, "rgba(255,200,130,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
});
/** the auditorium's back wall (12 x 4 m): dark plum panels, two warm sconces, a green exit glow box with NO words */
const audWallTex = () => ctex("bfBkAudWall", 1024, 384, (g, r) => {
  g.fillStyle = "#2a1e2c"; g.fillRect(0, 0, 1024, 384);
  for (let i = 0; i < 12; i++) { g.strokeStyle = "rgba(80,60,80,0.6)"; g.lineWidth = 4; g.strokeRect(i * 85 + 8, 40, 70, 300); }
  for (const x of [250, 770]) { const gr = g.createRadialGradient(x, 150, 0, x, 150, 70); gr.addColorStop(0, "rgba(255,200,120,0.9)"); gr.addColorStop(1, "rgba(255,160,80,0)"); g.fillStyle = gr; g.fillRect(x - 80, 70, 160, 160); g.fillStyle = "#ffe0a0"; g.beginPath(); g.ellipse(x, 150, 10, 16, 0, 0, TAU); g.fill(); }
  g.fillStyle = "rgba(60,255,140,0.25)"; g.fillRect(470, 100, 104, 70); g.fillStyle = "#2ad06a"; g.fillRect(492, 120, 60, 30);
  for (let i = 0; i < 1200; i++) { g.fillStyle = `rgba(0,0,0,${0.08 * r()})`; g.fillRect(r() * 1024, r() * 384, 2, 2); }
});
/** THE MEME SPIRAL (shot 7): 6 queasy green / violet arms swirling out of a pale sickly core, halftone dots, a soft round edge */
const spiralTex = () => ctex("bfBkSpiral", 2048, 2048, (g) => {
  const c = 1024, n = 6, cols = ["#b8f07a", "#8a4ad0", "#d8ff9a", "#6a2aa8", "#a8e870", "#9a5ae0"];
  g.fillStyle = "#4a2a7a"; g.fillRect(0, 0, 2048, 2048);
  const arm = (i: number, k: number, j: number) => { const u = k / 60, rr = u * 1500, a = ((i + j) / n) * TAU + u * 3.2; return [c + Math.cos(a) * rr, c + Math.sin(a) * rr]; };
  for (let i = 0; i < n; i++) {
    g.fillStyle = cols[i]; g.beginPath(); g.moveTo(c, c);
    for (let k = 0; k <= 60; k++) { const [x, y] = arm(i, k, 0); g.lineTo(x, y); }
    for (let k = 60; k >= 0; k--) { const [x, y] = arm(i, k, 1); g.lineTo(x, y); }
    g.closePath(); g.fill();
  }
  for (let i = 0; i < n; i++) {
    g.strokeStyle = "rgba(40,10,60,0.55)"; g.lineWidth = 10; g.beginPath();
    for (let k = 4; k <= 60; k++) { const [x, y] = arm(i, k, 0); if (k === 4) g.moveTo(x, y); else g.lineTo(x, y); }
    g.stroke();
  }
  for (let y = 0; y < 2048; y += 40) for (let x = (y / 40) % 2 ? 20 : 0; x < 2048; x += 40) {
    const d = Math.hypot(x - c, y - c) / 1024; if (d < 0.3) continue;
    g.fillStyle = "rgba(30,60,20,0.22)"; g.beginPath(); g.arc(x, y, Math.min(16, 3 + 15 * (d - 0.3)), 0, TAU); g.fill();
  }
  const core = g.createRadialGradient(c, c, 0, c, c, 420); core.addColorStop(0, "rgba(236,255,200,1)"); core.addColorStop(0.5, "rgba(200,250,150,0.9)"); core.addColorStop(1, "rgba(180,240,120,0)");
  g.fillStyle = core; g.beginPath(); g.arc(c, c, 420, 0, TAU); g.fill();
  const ed = g.createRadialGradient(c, c, 840, c, c, 1024); ed.addColorStop(0, "rgba(0,0,0,0)"); ed.addColorStop(1, "rgba(0,0,0,1)");
  g.globalCompositeOperation = "destination-out"; g.fillStyle = ed; g.fillRect(0, 0, 2048, 2048); g.globalCompositeOperation = "source-over";
});

// ---------------------------------------------------------------- the set
type Half = { g: THREE.Group; w0: number; side: -1 | 1 };
export class BackShell {
  root = new THREE.Group();
  private halves: Half[] = [];
  private spiral: THREE.Mesh;
  constructor() {
    const R = this.root;
    R.position.set(...BACK);
    const plain = hm("bfBkPlainV", { vertexColors: true }), b = new Bat(), nc = new Bat(), em = new Bat();
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true, parent: THREE.Object3D = R) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; ms.frustumCulled = false; parent.add(ms); return ms; };
    const box = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, col: string, m: THREE.Material = plain) => b.box(m, x0, y0, z0, x1, y1, z1, col);
    const metricUV = (g: THREE.BufferGeometry) => { const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i)); return g; };
    // ================================================== FLOORS: the wings, the APRON (self-lit by the stage lights), the auditorium
    {
      addM(metricUV(new THREE.PlaneGeometry(2 * (HW + WT), BZ - PZ).rotateX(-Math.PI / 2).translate(0, 0, (PZ + BZ) / 2)), hm("bfBkBoardsM", { map: rep2(boardsTex(), 0.5, 0.5) }), false);
      const gm = apronGlowTex().clone(); gm.wrapS = gm.wrapT = THREE.ClampToEdgeWrapping; gm.repeat.set(1 / (2 * HW), 1 / (LIP - PZ)); gm.offset.set(0.5, 1 + PZ / (LIP - PZ)); gm.needsUpdate = true;
      addM(metricUV(new THREE.PlaneGeometry(2 * HW, PZ - LIP).rotateX(-Math.PI / 2).translate(0, 0, (PZ + LIP) / 2)), hm("bfBkApronM", { map: rep2(boardsTex(), 0.5, 0.5), emissive: "#ffb870", emissiveMap: gm, emissiveIntensity: 1.0 }), false);
      // the SPOTLIGHT pool (6 mm over the boards: no coplanar faces)
      const sp = new THREE.Mesh(new THREE.CircleGeometry(SPOT_R, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: spotTex(), transparent: true, depthWrite: false, color: new THREE.Color(1.1, 1.0, 0.86), fog: false }));
      sp.position.set(SPOT_L[0], 0.006, SPOT_L[2]); sp.layers.set(NOINK); sp.renderOrder = 2; R.add(sp);
      // the apron's front LIP (a dark wood face + a nosing) + little footlight hoods with warm bulbs
      box(-HW, AUD_Y, LIP - 0.06, HW, -0.004, LIP, "#3a2228");
      box(-HW, -0.004, LIP - 0.1, HW, 0.03, LIP + 0.04, "#5a3a2a");
      const bulb = hm("bfBkFootBulb", { color: "#ffe8b0", emissive: "#ffc060", emissiveIntensity: 1.3 });
      for (let i = 0; i < 13; i++) {
        const x = -3.3 + i * 0.55;
        nc.box(plain, x - 0.09, 0.03, LIP - 0.02, x + 0.09, 0.09, LIP + 0.06, "#2a2a30");
        em.add(new THREE.SphereGeometry(0.03, 10, 6), bulb, TRS(x, 0.06, LIP + 0.075));
      }
      // the AUDITORIUM: a dark floor, RAKED rows of red seat backs, generic silhouette heads, side + back walls, a ceiling
      box(-12, AUD_Y - 0.1, -17, 12, AUD_Y, LIP - 0.06, "#2a1a24");
      const q = rng(2601), seat = hm("bfBkSeat", { vertexColors: true }), head = hm("bfBkHeads", { color: "#1e1824" });
      for (let row = 0; row < 11; row++) {
        const z = LIP - 1.0 - row * 0.95, y = AUD_Y + row * 0.24;
        if (row > 0) box(-11, y - 0.24, z - 0.5, 11, y, z + 0.45, "#2a1a24");
        for (let s = -14; s <= 14; s++) {
          const x = s * 0.62 + (row % 2) * 0.31;
          if (Math.abs(x) < 0.5) continue;                                                          // the centre aisle
          b.rbox(seat, 0.52, 0.62, 0.12, 0.04, TRS(x, y + 0.42, z + 0.25), row % 3 === 1 ? "#7a1a2a" : "#8a2030");
          if (q() < 0.62) {                                                                         // a generic head silhouette + shoulders
            const hs = 0.11 + 0.025 * q(), hx = x + (q() - 0.5) * 0.08;
            nc.add(new THREE.SphereGeometry(1, 12, 8), head, TRS(hx, y + 0.86 + 0.05 * q(), z + 0.12, 0, 0, 0, [hs, hs * 1.18, hs]));
            nc.add(new THREE.CapsuleGeometry(0.15, 0.1, 4, 8), head, TRS(hx, y + 0.66, z + 0.12, 0, 0, Math.PI / 2, [1, 0.75, 0.6]));
          }
        }
      }
      box(-12, AUD_Y, -17.2, 12, 4.5, -17, "#2a1e2c");
      addM(new THREE.PlaneGeometry(12, 4).translate(0, AUD_Y + 2.6, -16.98), hm("bfBkAudWallM", { map: audWallTex(), emissive: "#ffffff", emissiveMap: audWallTex(), emissiveIntensity: 0.35 }), false);
      for (const s of [-1, 1]) box(s * 12, AUD_Y, -17, s * 12.3, 4.5, LIP, "#2a1e2c");
      box(-12, 4.5, -17.2, 12, 4.7, PZ - 0.26, "#1a1420");
    }
    // ================================================== THE PROSCENIUM (beyond the curtain): a wall round a big opening + a gilt edge
    {
      const OX = 3.5, OY = 4.4;
      box(-HW - WT, 0, PZ - 0.25, -OX, CEIL, PZ, "#3a2a34"); box(OX, 0, PZ - 0.25, HW + WT, CEIL, PZ, "#3a2a34");
      box(-OX, OY, PZ - 0.25, OX, CEIL, PZ, "#3a2a34");
      const gilt = hm("bfBkGilt", { color: "#c8963a" });
      b.box(gilt, -OX - 0.12, 0, PZ - 0.32, -OX, OY + 0.12, PZ - 0.255, "#ffffff"); b.box(gilt, OX, 0, PZ - 0.32, OX + 0.12, OY + 0.12, PZ - 0.255, "#ffffff");
      b.box(gilt, -OX - 0.115, OY, PZ - 0.32, OX + 0.115, OY + 0.12, PZ - 0.255, "#ffffff");
    }
    // ================================================== THE WINGS' SHELL: thick walls (the low sun only enters by the dock door), loft
    {
      const wall = hm("bfBkWallM", { map: rep2(blackWallTex(), 0.5, 0.5) }), wb = new Bat();
      const X0 = -HW - WT, X1 = -HW;
      wb.box(wall, X0, 0, PZ, X1, CEIL, DZ0); wb.box(wall, X0, 0, DZ1, X1, CEIL, BZ); wb.box(wall, X0, DH, DZ0, X1, CEIL, DZ1);   // the left wall (the door hole)
      wb.box(wall, HW, 0, PZ, HW + WT, CEIL, BZ);                                                    // the screen-right wall
      wb.box(wall, -HW - WT, 0, BZ, HW + WT, CEIL, BZ + WT);                                         // the back wall
      wb.box(wall, -HW - WT, CEIL, PZ - 0.3, HW + WT, CEIL + 0.3, BZ + WT);                         // the fly-loft roof
      wb.build(R, true);
      // the dock door's REVEAL (steel channel jambs + a head), a steel threshold plate, the ROLLER SHUTTER half-way down in the
      // opening (its slats) + its drum + the chain box
      for (const z of [DZ0, DZ1]) box(X0 - 0.02, 0, z - 0.06, X1 + 0.03, DH, z + 0.06, "#5a5e66");
      box(X0 - 0.02, DH - 0.06, DZ0 - 0.06, X1 + 0.03, DH + 0.06, DZ1 + 0.06, "#5a5e66");
      box(X0 - 0.4, -0.02, DZ0 + 0.06, X1 + 0.02, 0.012, DZ1 - 0.06, "#8a8e96");
      addM(new THREE.PlaneGeometry(DK.w - 0.12, DH - SHUT_Y).rotateY(Math.PI / 2).translate(X1 - 0.15, (DH + SHUT_Y) / 2, DK.c[2]), hm("bfBkSlatM", { map: rep2(slatTex(), 1, 1), side: THREE.DoubleSide }));
      box(X1 - 0.19, SHUT_Y - 0.04, DZ0 + 0.06, X1 - 0.11, SHUT_Y, DZ1 - 0.06, "#4a4e56");
      b.cyl(plain, 0.24, 0.24, DK.w + 0.2, 20, TRS(X1 + 0.28, DH + 0.3, DK.c[2], 0, Math.PI / 2), "#4a4e56");
      for (const z of [DZ0 - 0.12, DZ1 + 0.12]) b.cyl(plain, 0.27, 0.27, 0.04, 20, TRS(X1 + 0.28, DH + 0.3, z, 0, Math.PI / 2), "#3a3e46");
      nc.box(plain, X1, 0.9, DZ1 + 0.18, X1 + 0.05, 1.3, DZ1 + 0.3, "#c8a028");
      nc.rod(plain, V3(X1 + 0.03, 1.3, DZ1 + 0.24), V3(X1 + 0.18, DH + 0.3, DZ1 + 0.05), 0.008, 4, "#8a8e96");
      // the LOADING YARD outside: warm concrete, a low brick wall, round trees, a lamp post (all in the low sun)
      addM(metricUV(new THREE.PlaneGeometry(16, 26).rotateX(-Math.PI / 2).translate(X0 - 8, -0.001, 0.4)), hm("bfBkYardM", { map: rep2(yardTex(), 0.5, 0.5) }), false);
      const brick = hm("bfBkBrick", { color: "#b8644a" });
      b.box(brick, -11.5, 0, -7, -11.2, 1.1, 9, "#ffffff"); b.box(brick, -11.6, 1.1, -7, -11.1, 1.2, 9, "#ffffff");
      const leaf = hm("bfBkLeaf", { color: "#7a9a3a" }), bark = hm("bfBkBark", { color: "#6a4a2e" }), q = rng(2603);
      for (const [x, z, h] of [[-13.5, -1.8, 4.2], [-14.2, 1.6, 5.0], [-12.8, 3.9, 3.6], [-15.5, -4.2, 4.6], [-16, 6.2, 5.4]] as [number, number, number][]) {
        b.cyl(bark, 0.1, 0.16, h * 0.55, 8, TRS(x, h * 0.27, z), "#ffffff");
        for (let k = 0; k < 6; k++) b.sph(leaf, TRS(x + (q() - 0.5) * h * 0.35, h * (0.62 + 0.25 * q()), z + (q() - 0.5) * h * 0.35, 0, 0, 0, h * (0.2 + 0.08 * q())), 14, "#ffffff");
      }
      nc.rod(plain, V3(-9.6, 0, -2.6), V3(-9.6, 3.4, -2.6), 0.05, 8, "#3a3a42");
      nc.sph(plain, TRS(-9.6, 3.5, -2.6, 0, 0, 0, [0.16, 0.12, 0.16]), 10, "#fff0c8");
    }
    // ================================================== THE PIN RAIL (screen-left wall, between the door + the curtain) + ROPES + SANDBAGS
    {
      const X1 = -HW, z0 = -2.05, z1 = DZ0 - 0.25, rail = 1.05;
      box(X1, rail - 0.05, z0, X1 + 0.22, rail + 0.05, z1, "#6a4a32");
      for (const z of [z0 + 0.1, z1 - 0.1]) box(X1, 0, z - 0.04, X1 + 0.2, rail - 0.05, z + 0.04, "#4a3a2a");
      const q = rng(2611), n = 9;
      for (let i = 0; i < n; i++) {
        const z = z0 + 0.12 + ((z1 - z0 - 0.24) * i) / (n - 1), x = X1 + 0.14;
        nc.rod(plain, V3(x, rail - 0.12, z), V3(x, rail + 0.18, z), 0.014, 6, "#c8a878");
        nc.rod(plain, V3(x, rail + 0.06, z), V3(x + 0.02 * (q() - 0.5), CEIL, z + 0.03 * (q() - 0.5)), 0.011, 5, "#e0c89a");
        nc.torus(plain, 0.07, 0.014, TRS(x + 0.05, rail - 0.24, z, Math.PI / 2, 0, 0), "#d8bc8a");
        if (i % 3 === 1) {
          const y = 1.7 + 0.5 * q();
          nc.rod(plain, V3(x + 0.12, y + 0.22, z), V3(x + 0.12, CEIL, z), 0.01, 5, "#e0c89a");
          nc.add(new THREE.CapsuleGeometry(0.09, 0.22, 4, 8), plain, TRS(x + 0.12, y, z), "#b89a6a");
          nc.torus(plain, 0.04, 0.008, TRS(x + 0.12, y + 0.22, z), "#6a6a72");
        }
      }
    }
    // ================================================== THE SCREEN-RIGHT WALL: a fixed steel ladder, a fuse box, a hose reel, conduit
    {
      const X = HW;
      for (const z of [-0.3, 0.15]) nc.rod(plain, V3(X - 0.12, 0, z), V3(X - 0.12, CEIL, z), 0.02, 6, "#6a6e76");
      for (let y = 0.3; y < CEIL; y += 0.3) nc.rod(plain, V3(X - 0.12, y, -0.3), V3(X - 0.12, y, 0.15), 0.012, 5, "#6a6e76");
      for (let y = 0.3; y < CEIL; y += 1.2) { box(X - 0.12, y - 0.02, -0.33, X, y + 0.02, -0.27, "#4a4e56"); box(X - 0.12, y - 0.02, 0.12, X, y + 0.02, 0.18, "#4a4e56"); }
      box(X - 0.16, 1.3, 1.1, X, 1.95, 1.6, "#7a7e86"); box(X - 0.175, 1.62, 1.33, X - 0.16, 1.68, 1.37, "#c8c8cc");
      b.cyl(plain, 0.26, 0.26, 0.16, 24, TRS(X - 0.1, 1.35, 2.4, 0, 0, Math.PI / 2), "#c8302a");
      b.torus(plain, 0.18, 0.05, TRS(X - 0.2, 1.35, 2.4, Math.PI / 2, 0, 0), "#e8d8b8");
      for (const y of [2.4, 2.48]) nc.rod(plain, V3(X - 0.04, y, PZ + 0.05), V3(X - 0.04, y, BZ), 0.018, 6, "#5a5e66");
      nc.rod(plain, V3(X - 0.04, 2.4, 1.35), V3(X - 0.04, 1.95, 1.35), 0.018, 6, "#5a5e66");
    }
    // ================================================== A LIGHTING BOOM (screen-right, by the curtain): two warm lanterns aimed on stage
    {
      const x = 2.35, z = -1.75, lens = hm("bfBkLens", { color: "#fff0c8", emissive: "#ffc070", emissiveIntensity: 1.1 });
      b.cyl(plain, 0.22, 0.24, 0.06, 20, TRS(x, 0.03, z), "#2a2a30");
      nc.rod(plain, V3(x, 0, z), V3(x, 2.9, z), 0.028, 8, "#3a3a42");
      for (const [y, yaw] of [[1.6, 0.6], [2.45, 0.35]] as [number, number][]) {
        const m = TRS(x - 0.12, y, z - 0.05, Math.PI + yaw, -0.12, 0);
        b.cyl(plain, 0.11, 0.13, 0.36, 16, new THREE.Matrix4().multiplyMatrices(m, TRS(0, 0, 0, 0, Math.PI / 2, 0)), "#22222a");
        em.add(new THREE.CircleGeometry(0.095, 20), lens, new THREE.Matrix4().multiplyMatrices(m, TRS(0, 0, 0.185)));
        nc.rod(plain, V3(x, y, z), V3(x - 0.08, y, z - 0.03), 0.02, 6, "#3a3a42");
      }
      nc.tube(plain, [V3(x, 0.022, z), V3(x + 0.3, 0.025, z + 0.5), V3(x + 0.9, 0.025, z + 0.6), V3(HW - 0.05, 0.025, z + 0.9)], 0.02, 24, "#1a1a1e");
    }
    // ================================================== THE FLY LOFT: battens with black masking borders (high, out of the camera space)
    const border = hm("bfBkBorder", { color: "#1a1418", vertexColors: true, side: THREE.DoubleSide });
    for (const z of [-1.4, 0.6, 2.6, 4.6]) {
      nc.rod(plain, V3(-HW + 0.1, 4.9, z), V3(HW - 0.1, 4.9, z), 0.03, 6, "#3a3a42");
      for (const x of [-3.0, 0, 3.0]) nc.rod(plain, V3(x, 4.9, z), V3(x, CEIL, z), 0.008, 4, "#6a6a70");
      addM(curtain(-HW + 0.1, HW - 0.1, 4.95, CEIL - 0.02, z + 0.06, 0.04, 14, z * 3), border, false);
    }
    b.build(R, true); nc.build(R, false); em.build(R, false);
    // ================================================== THE MAIN CURTAIN: two halves pleated round their outer edges (part = scale)
    {
      const vel = hm("bfBkVelvetM", { map: rep2(velvetTex(), 4, 5), vertexColors: true, side: THREE.DoubleSide, emissive: "#ff5a50", emissiveMap: rep2(velvetTex(), 4, 5), emissiveIntensity: 0.16 });
      const frM = hm("bfBkFringeM", { map: rep2(fringeTex(), 1, 1), alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#c88a2a", emissiveMap: rep2(fringeTex(), 1, 1), emissiveIntensity: 0.35 });
      const edge = hm("bfBkEdgeM", { map: rep2(velvetTex(), 1, 6), color: "#e8b0b8", emissive: "#ff5a50", emissiveMap: rep2(velvetTex(), 1, 6), emissiveIntensity: 0.16 });
      const gx = D.gap[0], A = 0.075, K = 21, Y0 = 0.13, Y1 = CEIL - 0.05;
      for (const side of [-1, 1] as const) {
        const w0 = side < 0 ? gx - GAP_W / 2 + HW : HW - (gx + GAP_W / 2), g = new THREE.Group();
        g.position.set(side * HW, 0, 0); R.add(g);
        const x0 = side < 0 ? 0 : -w0, x1 = side < 0 ? w0 : 0, seed = side < 0 ? 1.3 : 4.1;
        // the fold surface (z = CZ + fold(x, y)); the same fold drives the fringe + the leading edge
        const fold = (x: number, y: number) => A * Math.sin(x * K + seed + 0.6 * Math.sin(x * K * 0.37 + seed)) * (0.85 + 0.15 * Math.sin(y * 1.3 + seed));
        addM(curtain(x0, x1, Y0, Y1, CZ, A, K, seed), vel, true, g);
        // the gold FRINGE: the same folds, 1.2 cm toward the wings (camera side), from just over the boards up over the hem
        const fg = curtain(x0, x1, 0.015, Y0 + 0.02, CZ + 0.012, A, K, seed), fuv = fg.getAttribute("uv") as THREE.BufferAttribute, fp = fg.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < fp.count; i++) fuv.setX(i, fp.getX(i) * 1.6);
        addM(fg, frM, false, g);
        // the thick rounded LEADING EDGE at the gap (a soft velvet roll following the fold)
        const ex = side < 0 ? x1 : x0, pts: THREE.Vector3[] = [];
        for (let k = 0; k <= 16; k++) { const y = 0.02 + ((Y1 - 0.02) * k) / 16; pts.push(V3(ex, y, CZ + fold(ex, y))); }
        addM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.045, 10, false), edge, true, g);
        this.halves.push({ g, w0, side });
      }
      // the swagged VALANCE across the top (in front of the curtain head) + its fringe
      addM(curtain(-HW, HW, 4.55, CEIL - 0.05, CZ + 0.22, 0.09, 9, 2.2), vel, false);
      const vf = curtain(-HW, HW, 4.42, 4.58, CZ + 0.235, 0.09, 9, 2.2), vuv = vf.getAttribute("uv") as THREE.BufferAttribute, vp = vf.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < vp.count; i++) vuv.setX(i, vp.getX(i) * 1.6);
      addM(vf, frM, false);
    }
    // ================================================== THE MEME BACKDROP (shot 7 only): the queasy spiral disc right behind BEAN
    // (inked layer + depth write: the ink pass sees one flat plane, so no curtain folds show through the arms)
    this.spiral = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: spiralTex(), transparent: true, depthWrite: true, fog: false, color: new THREE.Color(0.92, 0.95, 0.9) }));
    this.spiral.position.set(0.2, 1.3, CZ + 0.17); this.spiral.scale.set(3.6, 3.6, 1); this.spiral.renderOrder = 2; this.spiral.visible = false; R.add(this.spiral);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    // the curtain parts (798-812): each half shrinks about its outer edge (its folds bunch up): continuous, never a pop
    const part = backAt(id, t).part, gx = D.gap[0], w = GAP_W + (GAP_W2 - GAP_W) * part;
    for (const h of this.halves) h.g.scale.x = (h.side < 0 ? gx - w / 2 + HW : HW - (gx + w / 2)) / h.w0;
    // the meme spiral: one 1/6 turn per memeAt.spiral cycle (6 identical arms: no wrap jump)
    const meme = SHOTS[id - 1].look === "meme";
    this.spiral.visible = meme;
    if (meme) this.spiral.rotation.z = -memeAt(id, t).spiral * (TAU / 6);
  }
}
