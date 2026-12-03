// OWNER: agent a (sets). The MOODY RECORDING STUDIO at night (local to STUDIO, sets_layout STUDIOD; shots 7, 8 "studio" -> "booth"
// 734-748; ONE timeline: a pure function of the global t, so the seamless boundary 659 never changes a thing). THE TURN: nothing
// like the bathroom: deep night blue everywhere, warm amber practicals:
//   THE BOOTH WALL (z STUDIO_BACK, 0.22 m thick): warm walnut SLATS on the control-room face, the big WINDOW opening (BOOTHWIN_L:
//     a deep wood reveal; props own the glass + its FOG) and the DOOR opening (BOOTHDOOR_L; props own the door + the REC lamp);
//     a plain gold DISC in a frame (no words) on its left section.
//   THE SIDE WALLS: acoustic FOAM wedge panels (deep blue / charcoal) framed in walnut, with walnut slat strips between them; the
//     screen-right wall keeps the SPEAKER WALL rectangle (SPKWALL_L, SPKWALL_W x SPKWALL_H) CLEAR (a dark fabric backing only).
//   THE CEILING: dark navy fabric baffles between dark beams, dim warm downlights. FLOOR: dark boards + a deep blue rug with an
//     amber pattern under the desk. A cable bundle, a big potted monstera, an empty teal velvet couch (back screen-right),
//     THE WARM FLOOR LAMP (LAMP_L: a brass pole + a fabric drum shade glowing amber: the warm key + a pool on the floor).
//   THE BOOTH (z STUDIO_BACK .. BOOTH_BACK, x -1.9 .. 1.3): TILED LIKE A SHOWER (the bathroom's big aqua tiles + a cream row), a
//     tiled floor + a duck bath mat, a little chrome corner shelf with a (generic) shampoo bottle + a soap, a towel on a hook,
//     a shower curtain bunched at its left side on a chrome rail (the joke), a warm shower-gold ceiling light + a glow: all only a
//     soft blur behind the fog until BEAN's wipe (734), then THE PUNCHLINE reads round the singer (SINGER_L, MIC_L).
// Keep the SPEAKER WALL rectangle (props) + the desk (props) + STUDIOD's camera space clear.
// Rigs: studio (cool deep blue ambient + fill, warm amber pools: the lamp, the VU meters, the desk LEDs; a red touch from the REC
// lamp), booth (from 734: the wiped window spills a warm shower-gold light into the room).
import * as THREE from "three";
import { STUDIO, Look, LAMP_L, BOOTHDOOR_L, RECLAMP_L, VU_L, DESK_L, DESK_W, DESK_Y, SPKWALL_L, SPKWALL_W, SPKWALL_H, studioAt, vuAt, FPS } from "./story";
import { ctex } from "../bridge/paint";
import { STUDIOD, rigAt } from "./sets_layout";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, LDef, rrect, lump, curtain } from "./sets_kit";
import { dzPal } from "./sets_dzkit";
import { monsteraTex } from "./sets_tex";

const D = STUDIOD, BZ = D.back, BB = D.boothBack, X0 = -D.halfW, X1 = D.halfW, FZ = 4.4, CEIL = D.h;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(STUDIO[0] + x, STUDIO[1] + y, STUDIO[2] + z);
const TAU = Math.PI * 2;
const WT = 0.22;                                         // the booth wall's thickness (z BZ - WT .. BZ)
/** the booth interior (local): x range, ceiling */
export const BOOTH = { x0: -1.9, x1: 1.3, h: 2.65 };
/** the window opening (local) */
export const SWIN = { x0: D.win.c[0] - D.win.w / 2, x1: D.win.c[0] + D.win.w / 2, y0: D.win.c[1] - D.win.h / 2, y1: D.win.c[1] + D.win.h / 2 };
/** the door opening (local) */
export const SDOOR = { x0: BOOTHDOOR_L[0] - 0.42, x1: BOOTHDOOR_L[0] + 0.42, h: 2.08 };
/** the warm downlights (local) */
export const DOWNLIGHTS: [number, number, number][] = [[-1.6, CEIL - 0.03, -0.6], [1.6, CEIL - 0.03, -0.6], [-1.6, CEIL - 0.03, 1.6], [1.6, CEIL - 0.03, 1.6], [0, CEIL - 0.03, 2.8]];

// ---------------------------------------------------------------- textures
/** acoustic FOAM wedges (0.6 m panel = 1 texture): a 4 x 4 checker of wedge cells, alternating direction, deep blue */
const foamTex = (base: string, key: string) => ctex("shSFoam" + key, 512, 512, (g) => {
  const c = new THREE.Color(base), hi = "#" + c.clone().lerp(new THREE.Color("#aab8ff"), 0.14).getHexString(), lo = "#" + c.clone().multiplyScalar(0.62).getHexString(), mid = "#" + c.getHexString();
  const n = 4, s = 512 / n, k = 4;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * s, y = j * s, vert = (i + j) % 2 === 0;
    for (let q = 0; q < k; q++) {
      const a = (q * s) / k, w = s / k;
      const gr = vert ? g.createLinearGradient(x + a, 0, x + a + w, 0) : g.createLinearGradient(0, y + a, 0, y + a + w);
      gr.addColorStop(0, lo); gr.addColorStop(0.3, mid); gr.addColorStop(0.55, hi); gr.addColorStop(1, lo);
      g.fillStyle = gr; if (vert) g.fillRect(x + a, y, w, s); else g.fillRect(x, y + a, s, w);
    }
    g.strokeStyle = "rgba(5,8,20,0.6)"; g.lineWidth = 3; g.strokeRect(x + 1.5, y + 1.5, s - 3, s - 3);
  }
});
/** warm walnut SLATS (1 m): vertical slats with dark gaps */
const slatTex = () => ctex("shSSlats", 512, 512, (g, r) => {
  g.fillStyle = "#1a1210"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 42.6) {
    const c = ["#7a4a2a", "#6e4226", "#83502e", "#744628"][Math.floor(r() * 4)];
    g.fillStyle = c; g.fillRect(x + 5, 0, 32, 512);
    for (let k = 0; k < 5; k++) { g.strokeStyle = "rgba(40,20,8,0.25)"; g.lineWidth = 2; g.beginPath(); const xx = x + 8 + r() * 26; g.moveTo(xx, 0); g.bezierCurveTo(xx + 3, 170, xx - 3, 340, xx + 2, 512); g.stroke(); }
    g.fillStyle = "rgba(255,210,150,0.16)"; g.fillRect(x + 6, 0, 4, 512);
  }
});
const boardsTex = () => ctex("shSStudioFloor", 512, 512, (g, r) => {
  const n = 6, h = 512 / n;
  for (let j = 0; j < n; j++) {
    g.fillStyle = ["#3a2a22", "#34261e", "#40302a", "#382820", "#3c2c24", "#32241c"][j]; g.fillRect(0, j * h, 512, h);
    for (let k = 0; k < 6; k++) { g.strokeStyle = "rgba(10,5,2,0.25)"; g.lineWidth = 2; g.beginPath(); const y = j * h + 6 + r() * (h - 12); g.moveTo(0, y); g.bezierCurveTo(170, y + 4, 340, y - 4, 512, y + 2); g.stroke(); }
    g.fillStyle = "rgba(0,0,0,0.6)"; g.fillRect(0, j * h, 512, 3); g.fillRect(r() * 512, j * h, 3, h);
  }
});
/** the deep blue rug with an amber geometric pattern */
const rugTex = () => ctex("shSStudioRug", 1024, 768, (g, r) => {
  g.fillStyle = "#1c2450"; g.fillRect(0, 0, 1024, 768);
  g.strokeStyle = "#c88a3a"; g.lineWidth = 10; g.strokeRect(30, 30, 964, 708); g.lineWidth = 4; g.strokeRect(54, 54, 916, 660);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) {
    const cx = 150 + i * 145, cy = 150 + j * 155;
    g.strokeStyle = (i + j) % 2 ? "#c88a3a" : "#6a7ac8"; g.lineWidth = 6;
    g.beginPath(); g.moveTo(cx, cy - 50); g.lineTo(cx + 50, cy); g.lineTo(cx, cy + 50); g.lineTo(cx - 50, cy); g.closePath(); g.stroke();
    g.fillStyle = "#c88a3a"; g.beginPath(); g.arc(cx, cy, 9, 0, TAU); g.fill();
  }
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,240,220" : "0,0,20"},${0.06 * r()})`; g.fillRect(r() * 1024, r() * 768, 2, 2); }
});
const fabricTex = () => ctex("shSStudioFabric", 256, 256, (g, r) => {
  g.fillStyle = "#1a2040"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "120,130,200" : "0,0,10"},${0.08 * r()})`; g.fillRect(r() * 256, r() * 256, 2, 1); }
});
/** the bathroom's BIG GLOSSY TILES (0.2 m; same look, own key) */
const boothTileTex = (base: string, key: string, grout: string) => ctex("shSBoothTile" + key, 1024, 1024, (g, r) => {
  g.fillStyle = grout; g.fillRect(0, 0, 1024, 1024);
  const n = 5, s = 1024 / n, gw = 7, c = new THREE.Color(base);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * s + gw / 2, y = j * s + gw / 2, w = s - gw, cc = c.clone().multiplyScalar(0.965 + 0.06 * r());
    const gr = g.createLinearGradient(x, y, x + w, y + w); gr.addColorStop(0, "#" + cc.clone().lerp(new THREE.Color("#ffffff"), 0.35).getHexString()); gr.addColorStop(0.45, "#" + cc.getHexString()); gr.addColorStop(1, "#" + cc.clone().multiplyScalar(0.86).getHexString());
    g.fillStyle = gr; rrect(g, x, y, w, w, 10); g.fill();
    g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.ellipse(x + w * 0.2, y + w * 0.16, w * 0.07, w * 0.035, -0.7, 0, TAU); g.fill();
  }
});
const duckMatTex = () => ctex("shSDuckMat", 256, 256, (g, r) => {
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#f4a0b8"; rrect(g, 4, 4, 248, 248, 50); g.fill();
  for (let i = 0; i < 2200; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.3)" : "rgba(150,60,90,0.25)"; g.fillRect(r() * 256, r() * 256, 2, 3); }
  g.fillStyle = "#ffd23a"; g.beginPath(); g.ellipse(132, 150, 54, 32, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(98, 104, 28, 0, TAU); g.fill();
  g.fillStyle = "#ff8a2a"; g.beginPath(); g.moveTo(72, 100); g.lineTo(50, 110); g.lineTo(72, 118); g.closePath(); g.fill();
});
const discTex = () => ctex("shSGoldDisc", 512, 640, (g) => {
  g.fillStyle = "#141626"; g.fillRect(0, 0, 512, 640);
  const gr = g.createRadialGradient(220, 230, 20, 256, 280, 190); gr.addColorStop(0, "#fff2b0"); gr.addColorStop(0.4, "#e8b84a"); gr.addColorStop(1, "#9a6a1a");
  g.fillStyle = gr; g.beginPath(); g.arc(256, 280, 180, 0, TAU); g.fill();
  g.strokeStyle = "rgba(120,80,20,0.5)"; g.lineWidth = 2; for (let rr = 70; rr < 178; rr += 7) { g.beginPath(); g.arc(256, 280, rr, 0, TAU); g.stroke(); }
  g.fillStyle = "#c8323a"; g.beginPath(); g.arc(256, 280, 52, 0, TAU); g.fill(); g.fillStyle = "#141626"; g.beginPath(); g.arc(256, 280, 9, 0, TAU); g.fill();
  g.fillStyle = "#c8a04a"; g.fillRect(156, 520, 200, 36);                                          // a plain brass plate (no words)
});
const velvetTex = () => ctex("shSVelvet", 256, 256, (g, r) => {
  g.fillStyle = "#1f5a5e"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "150,220,210" : "0,20,20"},${0.08 * r()})`; g.fillRect(r() * 256, r() * 256, 2, 2); }
});

// ---------------------------------------------------------------- the rigs
type Rig = { au: C3; ad: C3; lamp: C3; spot: C3; vu: C3; led: C3; rec: C3; booth: C3; down: C3; fill: C3; spill: C3; wall: C3 };
const RIGS: Partial<Record<Look, Rig>> = {
  // MOODY NIGHT: deep blue ambient + a cool fill, ONE warm lamp (a point + a spot cone onto the floor + desk end), amber VU + LEDs
  studio: { au: [0.14, 0.2, 0.46], ad: [0.05, 0.07, 0.17], lamp: [2.4, 1.35, 0.55], spot: [1.3, 0.75, 0.3], vu: [1.1, 0.62, 0.16], led: [0.42, 0.26, 0.08], rec: [0.9, 0.08, 0.05], booth: [2.4, 1.75, 0.95], down: [0.2, 0.15, 0.1], fill: [0.1, 0.14, 0.34], spill: [0, 0, 0], wall: [0.25, 0.7, 0.95] },
  // "shower": the wiped window SPILLS warm shower-gold light out into the moody room
  booth: { au: [0.18, 0.2, 0.42], ad: [0.07, 0.07, 0.15], lamp: [2.4, 1.35, 0.55], spot: [1.3, 0.75, 0.3], vu: [1.1, 0.62, 0.16], led: [0.42, 0.26, 0.08], rec: [0.9, 0.08, 0.05], booth: [3.0, 2.2, 1.2], down: [0.2, 0.15, 0.1], fill: [0.12, 0.13, 0.3], spill: [2.2, 1.55, 0.7], wall: [0.25, 0.7, 0.95] },
};

export class StudioShell {
  root = new THREE.Group();
  private S = lset();
  private lampEm: THREE.ShaderMaterial; private downEm: THREE.ShaderMaterial; private boothEm: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...STUDIO);
    const foamM = imat(S, { map: foamTex("#243270", "blue"), rep: [1 / 0.6, 1 / 0.6], rim: 0.06 });
    const foamC = imat(S, { map: foamTex("#262838", "char"), rep: [1 / 0.6, 1 / 0.6], rim: 0.06 });
    const slatM = imat(S, { map: slatTex(), rep: [1, 1], spec: 30, specK: 0.25, rim: 0.05 });
    const floorM = imat(S, { map: boardsTex(), rep: [1 / 1.8, 1 / 1.8], spec: 40, specK: 0.3 });
    const fabM = imat(S, { map: fabricTex(), rep: [2, 2], rim: 0.04 });
    const tileM = imat(S, { map: boothTileTex("#b6e4de", "aqua", "#5f8e96"), spec: 90, specK: 0.6, rim: 0.05 });
    const creamM = imat(S, { map: boothTileTex("#f4ead2", "cream", "#8a8a7a"), spec: 90, specK: 0.6, rim: 0.05 });
    const chrome = imat(S, { col: "#dfe6ee", spec: 120, specK: 1.2, rim: 0.5 });
    const wood = P.wood, wal = "#5a3820", walD = "#3a2416";
    // ================================================== the shell: floor, ceiling, the front wall (behind the cameras)
    b.add(flat(X0, BZ, X1, FZ, 0), floorM);
    b.add(flat(X0, BZ, X1, FZ, CEIL), fabM);
    b.add(wallZ(X0, X1, 0, CEIL, FZ), foamC);
    // dark ceiling beams (across x) + dim warm downlights
    for (const z of [-1.6, -0.2, 1.2, 2.6, 4.0]) c.box(wood, X0, CEIL - 0.14, z - 0.07, X1, CEIL, z + 0.07, walD);
    this.downEm = imat(S, { em: [1.1, 0.85, 0.55] });
    for (const [x, y, z] of DOWNLIGHTS) { c.cyl(P.metal, 0.08, 0.08, 0.03, 20, TRS(x, y + 0.01, z), "#2a2a30"); c.cyl(this.downEm, 0.055, 0.055, 0.01, 20, TRS(x, y - 0.008, z), "#ffffff"); }
    // ================================================== THE BOOTH WALL (control-room face: walnut slats; the window + door openings)
    {
      const holes = [[SWIN.x0, SWIN.x1, SWIN.y0, SWIN.y1], [SDOOR.x0, SDOOR.x1, 0, SDOOR.h]];
      b.add(wallZ(X0, X1, 0.12, CEIL, BZ, holes), foamM);
      for (const x of [-2.62, -1.78, 1.62, 2.4]) c.box(wood, x - 0.05, 0.12, BZ, x + 0.05, CEIL, BZ + 0.04, wal);   // walnut battens between the foam
      c.box(wood, X0, 0, BZ, X1, 0.12, BZ + 0.03, walD);                                               // the skirting
      b.add(wallZ(X0, X1, 0, CEIL, BZ - WT, [[SWIN.x0, SWIN.x1, SWIN.y0, SWIN.y1], [SDOOR.x0, SDOOR.x1, 0, SDOOR.h]]), tileM); // the booth face
      // the window: a deep walnut reveal + a thick sill + a frame lip
      const { x0, x1, y0, y1 } = SWIN, zr0 = BZ - WT, zr1 = BZ;
      c.box(wood, x0 - 0.01, y0, zr0, x0, y1, zr1, wal); c.box(wood, x1, y0, zr0, x1 + 0.01, y1, zr1, wal);
      c.box(wood, x0, y1, zr0, x1, y1 + 0.01, zr1, wal); c.box(wood, x0 - 0.08, y0 - 0.05, zr0, x1 + 0.08, y0, zr1 + 0.09, "#6a4226");
      for (const [a, bb] of [[x0 - 0.08, x0], [x1, x1 + 0.08]]) c.box(wood, a, y0, zr1, bb, y1 + 0.08, zr1 + 0.035, "#4a2c18");
      c.box(wood, x0 - 0.08, y1, zr1, x1 + 0.08, y1 + 0.08, zr1 + 0.035, "#4a2c18");
      // the door opening: a walnut architrave + reveal (props own the door leaf)
      const { x0: dx0, x1: dx1, h } = SDOOR;
      c.box(wood, dx0 - 0.01, 0, zr0, dx0, h, zr1, wal); c.box(wood, dx1, 0, zr0, dx1 + 0.01, h, zr1, wal); c.box(wood, dx0, h, zr0, dx1, h + 0.01, zr1, wal);
      for (const [a, bb] of [[dx0 - 0.07, dx0], [dx1, dx1 + 0.07]]) c.box(wood, a, 0, zr1, bb, h + 0.07, zr1 + 0.03, "#4a2c18");
      c.box(wood, dx0 - 0.07, h, zr1, dx1 + 0.07, h + 0.07, zr1 + 0.03, "#4a2c18");
      // a plain GOLD DISC in a frame (no words), on the wall's left section (over the lamp)
      const gx = -2.25, gy = 1.85;
      c.box(wood, gx - 0.3, gy - 0.36, BZ, gx + 0.3, gy + 0.36, BZ + 0.04, "#1a1210");
      c.add(new THREE.PlaneGeometry(0.52, 0.65), imat(S, { map: discTex(), self: [0.08, 0.07, 0.05], spec: 80, specK: 0.8, rim: 0.05 }), TRS(gx, gy, BZ + 0.042));
    }
    // ================================================== THE SIDE WALLS: foam panels framed in walnut, slat strips between
    for (const x of [X0, X1]) {
      const s = x < 0 ? 1 : -1;
      b.add(wallX(x, BZ, FZ, 0, CEIL), fabM);
      c.box(wood, x, 0, BZ, x + s * 0.03, 0.12, FZ, walD);
      const isR = x > 0, sz0 = SPKWALL_L[2] - SPKWALL_W / 2 - 0.1, sz1 = SPKWALL_L[2] + SPKWALL_W / 2 + 0.1;
      // foam panels (1.2 m wide, 0.5 .. 2.6 high) every 1.5 m; on the right wall, the SPEAKER WALL zone gets a dark fabric backing
      for (let z = BZ + 0.2; z < FZ - 0.9; z += 1.5) {
        const za = z, zb = z + 1.2;
        if (zb + 0.3 < FZ && !(isR && zb + 0.3 > sz0 && zb < sz1)) c.box(slatM, x, 0.12, zb + 0.06, x + s * 0.05, CEIL - 0.14, zb + 0.24, "#ffffff");   // a walnut slat strip in the gap
        if (isR && zb > sz0 && za < sz1) continue;
        c.box(foamM, x + s * 0.02, 0.5, za, x + s * 0.09, 2.6, zb, "#ffffff");
        c.box(wood, x + s * 0.01, 0.46, za - 0.04, x + s * 0.1, 0.5, zb + 0.04, wal); c.box(wood, x + s * 0.01, 2.6, za - 0.04, x + s * 0.1, 2.64, zb + 0.04, wal);
        c.box(wood, x + s * 0.01, 0.5, za - 0.04, x + s * 0.1, 2.6, za, wal); c.box(wood, x + s * 0.01, 0.5, zb, x + s * 0.1, 2.6, zb + 0.04, wal);
      }
      if (isR) {
        c.box(fabM, x - 0.025, SPKWALL_L[1] - SPKWALL_H / 2 - 0.12, sz0, x, SPKWALL_L[1] + SPKWALL_H / 2 + 0.12, sz1, "#ffffff");
        c.box(wood, x - 0.05, SPKWALL_L[1] + SPKWALL_H / 2 + 0.12, sz0 - 0.04, x, SPKWALL_L[1] + SPKWALL_H / 2 + 0.17, sz1 + 0.04, wal);
      }
    }
    // ================================================== THE BOOTH: tiled like a SHOWER
    {
      const { x0, x1, h } = BOOTH;
      b.add(flat(x0, BB, x1, BZ - WT, 0), tileM);
      for (const [y0, y1, m] of [[0, 1.0, tileM], [1.0, 1.2, creamM], [1.2, h, tileM]] as [number, number, THREE.ShaderMaterial][]) {
        b.add(wallZ(x0, x1, y0, y1, BB), m); b.add(wallX(x0, BB, BZ - WT, y0, y1), m); b.add(wallX(x1, BB, BZ - WT, y0, y1), m);
      }
      b.add(flat(x0, BB, x1, BZ - WT, h), imat(S, { col: "#f4ece0", rim: 0.02 }));
      c.box(P.pearl, x0, 1.2 - 0.012, BB, x1, 1.2 + 0.012, BB + 0.018, "#3f8a92");
      // the warm shower-gold ceiling light
      this.boothEm = imat(S, { em: [2.0, 1.5, 0.8] });
      c.cyl(P.pearl, 0.16, 0.16, 0.04, 24, TRS(-0.66, h - 0.02, -3.3), "#f4f2ee"); c.cyl(this.boothEm, 0.13, 0.13, 0.012, 24, TRS(-0.66, h - 0.042, -3.3), "#ffffff");
      // a chrome corner shelf (back-left) with a generic shampoo bottle (a bubble dot, no words) + a soap bar
      const sx = x0 + 0.17, sz = BB + 0.17, sy = 1.32;
      c.cyl(chrome, 0.24, 0.24, 0.014, 4, TRS(x0 + 0.02, sy, BB + 0.02, Math.PI / 4), "#ffffff");
      c.rbox(P.paint, 0.08, 0.2, 0.05, 0.02, TRS(sx, sy + 0.1, sz), "#ff7ab0"); c.cyl(P.paint, 0.016, 0.02, 0.04, 10, TRS(sx, sy + 0.22, sz), "#f4f0e4");
      c.sph(P.paint, TRS(sx, sy + 0.12, sz + 0.027, 0, 0, 0, [0.02, 0.02, 0.004]), 10, "#ffffff");
      c.rbox(P.paint, 0.08, 0.03, 0.05, 0.012, TRS(sx + 0.11, sy + 0.022, sz - 0.05), "#9ae0c0");
      // a towel on a hook (back-right) + a shower curtain bunched on a rail along the booth's left side (the joke)
      c.sph(chrome, TRS(0.55, 1.62, BB + 0.02, 0, 0, 0, 0.025), 10, "#ffffff");
      const tw = curtain(-0.16, 0.16, 0.95, 1.6, 0, 0.03, 20, 3.3); c.add(tw, imat(S, { col: "#f48a7a", rim: 0.3 }), TRS(0.55, 0, BB + 0.06));
      c.rod(chrome, v3(x0 + 0.06, 2.3, BB), v3(x0 + 0.06, 2.3, BZ - WT), 0.012, 8, "#ffffff");
      const cur = curtain(BB + 0.05, BB + 0.5, 0.5, 2.28, 0, 0.06, 24, 5.1); cur.rotateY(-Math.PI / 2); cur.translate(0, 0, 0);
      c.add(cur, imat(S, { col: "#bfeef0", rim: 0.25 }), TRS(x0 + 0.08, 0, 0));
      for (let i = 0; i < 8; i++) c.torus(chrome, 0.02, 0.004, TRS(x0 + 0.06, 2.28, BB + 0.06 + i * 0.06, Math.PI / 2, 0, Math.PI / 2), "#ffffff");
      c.add(new THREE.PlaneGeometry(0.6, 0.42), imat(S, { map: duckMatTex(), cut: true, rim: 0.05 }), TRS(-0.66, 0.006, -3.0, 0, -Math.PI / 2));
    }
    // ================================================== THE WARM FLOOR LAMP (LAMP_L): brass pole, round base, a fabric drum shade
    {
      const [lx, , lz] = LAMP_L, sy = 1.52;
      c.cyl(P.brass, 0.16, 0.18, 0.03, 28, TRS(lx, 0.015, lz), "#b8862a");
      c.rod(P.brass, v3(lx, 0.03, lz), v3(lx, sy, lz), 0.014, 10, "#c8963a");
      this.lampEm = imat(S, { em: [2.2, 1.35, 0.6] });
      c.cyl(this.lampEm, 0.19, 0.21, 0.3, 28, TRS(lx, sy + 0.12, lz), "#ffffff", true);
      c.cyl(P.cloth, 0.195, 0.215, 0.3, 28, TRS(lx, sy + 0.12, lz), "#e8b070", true);
      c.sph(this.lampEm, TRS(lx, sy + 0.06, lz, 0, 0, 0, 0.05), 12, "#ffffff");
    }
    // ================================================== a big potted MONSTERA (back-left corner), the COUCH (back-right), cables
    {
      const px = -2.55, pz = -1.75;
      c.lathe(P.paint, [[0.001, 0], [0.2, 0], [0.25, 0.42], [0.26, 0.44], [0.001, 0.44]], TRS(px, 0, pz), 22, "#2a2c38");
      const lm = imat(S, { map: monsteraTex(), cut: true, rim: 0.12 });
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * TAU + 0.4, h = 0.75 + 0.5 * ((k * 37) % 9) / 9, r0 = 0.12 + 0.18 * ((k * 53) % 7) / 7;
        const tip = v3(px + Math.cos(a) * (r0 + 0.2), h + 0.35, pz + Math.sin(a) * (r0 + 0.2));
        c.rod(P.paint, v3(px + Math.cos(a) * 0.05, 0.4, pz + Math.sin(a) * 0.05), tip, 0.008, 5, "#3a6a2a");
        const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-0.9 + 0.3 * Math.sin(k), -a + Math.PI / 2, 0, "YXZ")).setPosition(tip);
        c.add(new THREE.PlaneGeometry(0.42, 0.42).translate(0, 0.17, 0), lm, m, "#ffffff");
      }
      // the couch: an empty teal velvet two-seater against the booth wall, screen-right of the door
      const vel = imat(S, { map: velvetTex(), rep: [2, 2], rim: 0.35 }), cx = 1.95, cz = BZ + 0.42;
      c.rbox(vel, 1.25, 0.24, 0.7, 0.08, TRS(cx, 0.3, cz), "#ffffff", 3);
      c.rbox(vel, 1.25, 0.5, 0.18, 0.08, TRS(cx, 0.62, cz - 0.28), "#ffffff", 3);
      for (const s of [-1, 1]) c.rbox(vel, 0.16, 0.4, 0.72, 0.07, TRS(cx + s * 0.62, 0.42, cz), "#ffffff", 3);
      for (const s of [-1, 1]) c.rbox(vel, 0.56, 0.12, 0.56, 0.05, TRS(cx + s * 0.28, 0.48, cz + 0.04), "#ffffff", 3);
      c.rbox(P.cloth, 0.32, 0.3, 0.1, 0.05, TRS(cx + 0.35, 0.66, cz - 0.16, -0.2, 0, 0.15), "#e8a04a", 3);
      for (const s of [-1, 1]) for (const t of [-1, 1]) c.cyl(wood, 0.025, 0.02, 0.18, 8, TRS(cx + s * 0.6, 0.09, cz + t * 0.28), walD);
      // a bundle of cables from the desk to the wall (low, never in a camera space)
      for (let k = 0; k < 3; k++) c.tube(P.rubber, [v3(DESK_L[0] + 0.6 + k * 0.04, 0.02, DESK_L[2] - 0.3), v3(1.4 + k * 0.04, 0.02, -1.35), v3(2.5, 0.02, -1.45 + k * 0.03), v3(2.96, 0.08 + k * 0.03, -1.6)], 0.012, 30, ["#1a1a20", "#2a2a40", "#3a2020"][k], 6);
    }
    // ================================================== the RUG under the desk
    c.add(new THREE.PlaneGeometry(3.6, 2.6), imat(S, { map: rugTex(), rim: 0.04 }), TRS(DESK_L[0], 0.006, DESK_L[2] + 0.55, 0, -Math.PI / 2));
    b.build(G, false); c.build(G, false);
    G.traverse((o) => { o.frustumCulled = false; });
    void DESK_W; void DESK_Y; void lump;
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (rigAt(RIGS as Record<string, Rig>, id, f) ?? RIGS.studio) as Rig, st = studioAt(id, t);
    S.u.uMapK.value = 0; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.15; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).set(0, 1, 0); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...STUDIO);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, FZ);
    (S.u.uBB0.value as THREE.Vector3).set(BOOTH.x0, 0, BB); (S.u.uBB1.value as THREE.Vector3).set(BOOTH.x1, BOOTH.h, BZ - WT);
    S.u.uAO.value = 0.5;
    // the lamp's warm SPOT cone down + out onto the floor, the desk's left end and the engineer
    const [lx, , lz] = LAMP_L;
    (S.u.uSpP.value as THREE.Vector4).set(STUDIO[0] + lx, 1.6, STUDIO[2] + lz, Math.cos(1.05));
    (S.u.uSpD.value as THREE.Vector3).set(0.55, -1, 0.35).normalize();
    (S.u.uSpC.value as THREE.Vector3).set(...rg.spot);
    const vu = 0.75 + 0.5 * (vuAt(f, 0) + vuAt(f, 1)) / 2, wall = st.wall, spill = 0.4 + 0.6 * st.reveal;
    const L: LDef[] = [
      { p: W(lx + 0.05, 1.6, lz + 0.1), c: rg.lamp, r: 1.3 },                                               // THE LAMP (warm key)
      { p: W(VU_L[0], VU_L[1] + 0.12, VU_L[2] + 0.25), c: [rg.vu[0] * vu, rg.vu[1] * vu, rg.vu[2] * vu], r: 0.55 }, // the VU meters' amber glow
      { p: W(DESK_L[0] - 0.6, DESK_Y + 0.12, DESK_L[2] + 0.45), c: rg.led, r: 0.6 },                       // desk LEDs (left)
      { p: W(DESK_L[0] + 0.6, DESK_Y + 0.12, DESK_L[2] + 0.45), c: rg.led, r: 0.6 },                       // desk LEDs (right)
      { p: W(RECLAMP_L[0], RECLAMP_L[1] - 0.1, RECLAMP_L[2] + 0.25), c: [rg.rec[0] * st.rec, rg.rec[1] * st.rec, rg.rec[2] * st.rec], r: 0.55 }, // the REC lamp
      { p: W(-0.5, BOOTH.h - 0.3, -3.3), c: rg.booth, r: 1.9 },                                            // the BOOTH's warm shower light
      { p: W(-0.6, 0.8, -3.6), c: [rg.booth[0] * 0.3, rg.booth[1] * 0.3, rg.booth[2] * 0.3], r: 1.4 },      // ... its bounce
      { p: W(0.0, CEIL - 0.4, 1.0), c: rg.down, r: 2.2 },                                                  // the downlights (dim)
      { p: W(0.2, 1.7, 3.6), c: rg.fill, r: 3.2 },                                                         // a cool fill from the camera side
      { p: W(SWIN.x0 + 0.65, 1.3, BZ + 0.42), c: [rg.spill[0] * spill * 1.15, rg.spill[1] * spill * 1.15, rg.spill[2] * spill * 1.15], r: 1.0 }, // "booth": the window's warm SPILL ((QA-B B#20) a tight radial pool round the window: the upper wall + corners stay deep blue)
      { p: W(SPKWALL_L[0] - 0.6, SPKWALL_L[1], SPKWALL_L[2]), c: [rg.wall[0] * wall, rg.wall[1] * wall, rg.wall[2] * wall], r: 1.5 }, // the speaker wall's glow
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.lampEm.uniforms.uEm.value as THREE.Vector3).set(2.2, 1.35, 0.6);
    (this.downEm.uniforms.uEm.value as THREE.Vector3).set(1.1, 0.85, 0.55);
    (this.boothEm.uniforms.uEm.value as THREE.Vector3).set(rg.booth[0] * 0.8, rg.booth[1] * 0.8, rg.booth[2] * 0.8);
    void FPS;
  }
}
