// OWNER: agent a (sets). BEAN's BATHROOM at blue dawn (local to BATH, sets_layout BATHD; shot 6, look "dawn" = THE TURN).
// THE CAMERA IS THE MIRROR: we look out of the mirror (z BATHD.mirrorZ) at BEAN over the sink; the room is BEHIND him. Small,
// cosy, cool blue everywhere, ONE warm low lamp:
//   BACK WALL (z BATH_BACK, behind his head): pastel mint TILES with grout (a darker dado band), the frosted WINDOW upper-left
//     (glowing dawn blue: the cool backlight; the low sun comes in through it and lands on the left wall + the curtain), a
//     little glass SHELF upper-right (a toothpaste tube, a rubber duck, a potted plant), a TOWEL RAIL with a fluffy towel
//     (right). Behind his head: plain tiles (no shelf, window or rail edge tangent to his hair).
//   LEFT: a SHOWER corner with a striped curtain on a rail (half drawn); in front of it a little stool with THE WARM LAMP
//     (WARM_L: a small fabric-shaded lamp: a warm pool on the tiles + a warm rim on BEAN's screen-left side).
//   RIGHT: the DOOR ajar onto a dark hall (a faint cool night-light down the hall), a hook with a dressing gown.
//   FLOOR: small hex tiles, a fluffy BATH MAT. CEILING: plain, a round flush light (off).
// NO wall on the mirror side (z > BATHD.mirrorZ). Own light rig (sets_kit imat): cool dawn ambient, the window's sun, the warm
// lamp, a cool fill from the mirror side (where the camera is). BATHD's camera space stays EMPTY.
import * as THREE from "three";
import { BATH, WARM_L } from "./story";
import { ctex } from "../bridge/paint";
import { BATHD, worldSun } from "./sets_layout";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, Aperture, LDef, rrect, curtain } from "./sets_kit";
import { dzPal } from "./sets_dzkit";

const D = BATHD, BZ = D.back, FZ = D.mirrorZ, X0 = -D.halfW, X1 = D.halfW, CEIL = D.h;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(BATH[0] + x, BATH[1] + y, BATH[2] + z);
const INK = "#1c1420", TAU = Math.PI * 2;
/** the frosted window (back wall, upper-left) */
export const BWIN = { x0: -1.34, x1: -0.68, y0: 1.58, y1: 2.18 };
/** the door opening (right wall): z range + height */
const DOOR = { z0: -1.25, z1: -0.45, h: 2.05 };

// ---------------------------------------------------------------- textures
/** wall tiles (1 m tile of 10 x 10 cm tiles): pastel mint with soft grout + a little glaze variation */
const tileTex = (base: string, key: string) => ctex("nsBathTile" + key, 512, 512, (g, r) => {
  g.fillStyle = "#d8e4e0"; g.fillRect(0, 0, 512, 512);
  const n = 10, s = 512 / n, c = new THREE.Color(base);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = 0.95 + 0.07 * r(), cc = c.clone().multiplyScalar(k);
    g.fillStyle = "#" + cc.getHexString(); rrect(g, i * s + 2.5, j * s + 2.5, s - 5, s - 5, 4); g.fill();
    g.fillStyle = "rgba(255,255,255,0.28)"; g.fillRect(i * s + 6, j * s + 6, s * 0.4, 3);
  }
});
const hexFloorTex = () => ctex("nsBathHex", 512, 512, (g, r) => {
  g.fillStyle = "#8a9aa8"; g.fillRect(0, 0, 512, 512);
  const R = 512 / 16, h = R * Math.sqrt(3);
  for (let j = -1; j < 512 / h + 1; j++) for (let i = -1; i < 512 / (R * 3) + 1; i++) for (const o of [0, 1]) {
    const cx = i * R * 3 + o * R * 1.5, cy = j * h + o * h / 2;
    const white = (Math.abs(i * 7 + j * 3 + o) % 9) !== 0;
    g.fillStyle = white ? `rgb(${238 + 10 * r()},${240 + 8 * r()},${236 + 10 * r()})` : "#5a8ab0";
    g.beginPath(); for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; g.lineTo(cx + Math.cos(a) * (R - 2), cy + Math.sin(a) * (R - 2)); } g.closePath(); g.fill();
  }
});
const curtainTex = () => ctex("nsBathCurtain", 512, 512, (g) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = ["#fbf6ec", "#5ab0d8", "#fbf6ec", "#f0a0b8"][i % 4]; g.fillRect(i * 64, 0, 64, 512); }
  g.fillStyle = "rgba(255,255,255,0.18)"; for (let i = 0; i < 8; i++) g.fillRect(i * 64 + 8, 0, 6, 512);
});
const towelTex = () => ctex("nsBathTowel", 256, 256, (g, r) => {
  g.fillStyle = "#f6a8b8"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,230,236,0.5)" : "rgba(200,110,140,0.35)"; g.fillRect(r() * 256, r() * 256, 2, 2); }
  g.fillStyle = "#fbf6ec"; g.fillRect(0, 200, 256, 16); g.fillRect(0, 222, 256, 6);
});
const matTex = () => ctex("nsBathMat", 256, 256, (g, r) => {
  g.fillStyle = "#7ac0e0"; rrect(g, 0, 0, 256, 256, 40); g.fill();
  for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.35)" : "rgba(40,90,140,0.3)"; g.fillRect(r() * 256, r() * 256, 2, 3); }
  g.strokeStyle = "#fbf6ec"; g.lineWidth = 12; rrect(g, 22, 22, 212, 212, 28); g.stroke();
});
const frostTex = () => ctex("nsBathFrost", 256, 256, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#cfe0ff"); gr.addColorStop(0.6, "#a8c4f4"); gr.addColorStop(1, "#ffd8c0");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${0.18 * r()})`; g.beginPath(); g.arc(r() * 256, r() * 256, 1 + 3 * r(), 0, TAU); g.fill(); }
  g.fillStyle = "rgba(60,90,70,0.22)"; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(30 + i * 22, 230 - i * 14, 26, 50, 0.4, 0, TAU); g.fill(); }   // a blurred plant shape outside
});
const doorTex = () => ctex("nsBathDoor", 256, 512, (g) => {
  g.fillStyle = "#e8e2d4"; g.fillRect(0, 0, 256, 512);
  g.strokeStyle = "rgba(120,110,90,0.6)"; g.lineWidth = 6;
  for (const [x, y, w, h] of [[28, 28, 200, 200], [28, 270, 200, 214]]) { rrect(g, x, y, w, h, 10); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 250, 506);
});
const duckTex = () => ctex("nsBathDuck", 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128);
  g.fillStyle = "#ffd23a"; g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.ellipse(70, 88, 46, 28, 0, 0, TAU); g.fill(); g.stroke();
  g.beginPath(); g.arc(52, 50, 24, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#ff8a2a"; g.beginPath(); g.moveTo(28, 48); g.lineTo(8, 56); g.lineTo(28, 60); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(48, 44, 4.5, 0, TAU); g.fill();
});

// ---------------------------------------------------------------- the rig (one look: dawn)
type Rig = { au: C3; ad: C3; sun: C3; lamp: C3; fill: C3; hall: C3 };
const RIG: Rig = { au: [0.12, 0.18, 0.4], ad: [0.05, 0.07, 0.15], sun: [0.8, 1.05, 1.6], lamp: [2.6, 1.4, 0.55], fill: [0.13, 0.19, 0.42], hall: [0.06, 0.09, 0.2] };

export class BathShell {
  root = new THREE.Group();
  private S = lset();
  private ap: Aperture = { c: W((BWIN.x0 + BWIN.x1) / 2, (BWIN.y0 + BWIN.y1) / 2, BZ), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: (BWIN.x1 - BWIN.x0) / 2, hh: (BWIN.y1 - BWIN.y0) / 2, bays: 1, pier: 0, arch: false, cols: 2, rows: 2, bar: 0.016 };
  private lampEm: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...BATH);
    const tileM = imat(S, { map: tileTex("#a6d6d0", "mint"), rep: [1, 1], spec: 70, specK: 0.35, rim: 0.04 });
    const dadoM = imat(S, { map: tileTex("#7ab8c8", "teal"), rep: [1, 1], spec: 70, specK: 0.35 });
    const upperM = imat(S, { col: "#b8c8e4", rim: 0.03 });
    const floorM = imat(S, { map: hexFloorTex(), rep: [1.6, 1.6], spec: 60, specK: 0.3 });
    // ---- the shell: floor, back + side walls (tiled to 1.85 m, painted above; the right one holed for the door), ceiling ----
    const zF = FZ + 0.45;   // the side walls + floor run a little past the mirror plane (the camera sits there: never a gap)
    b.add(flat(X0, BZ, X1, zF, 0), floorM);
    b.add(wallZ(X0, X1, 0, 0.18, BZ), dadoM);
    b.add(wallZ(X0, X1, 0.18, 1.85, BZ, [[BWIN.x0, BWIN.x1, BWIN.y0, BWIN.y1]]), tileM);
    b.add(wallZ(X0, X1, 1.85, CEIL, BZ, [[BWIN.x0, BWIN.x1, BWIN.y0, BWIN.y1]]), upperM);
    b.add(wallX(X0, BZ, zF, 0, 1.85), tileM); b.add(wallX(X0, BZ, zF, 1.85, CEIL), upperM);
    b.add(wallX(X1, BZ, zF, 0, 1.85, [[DOOR.z0, DOOR.z1, 0, DOOR.h]]), tileM); b.add(wallX(X1, BZ, zF, 1.85, CEIL, [[DOOR.z0, DOOR.z1, 1.85, DOOR.h]]), upperM);
    b.add(flat(X0, BZ, X1, zF, CEIL), upperM);
    // tile trims: a teal pencil border at 1.85 + 0.18 on all three walls
    for (const y of [0.18, 1.85]) {
      c.box(P.pearl, X0, y - 0.015, BZ, X1, y + 0.015, BZ + 0.02, "#5a9ab8");
      c.box(P.pearl, X0, y - 0.015, BZ, X0 + 0.02, y + 0.015, zF, "#5a9ab8");
      for (const [za, zb] of [[BZ, DOOR.z0], [DOOR.z1, zF]]) c.box(P.pearl, X1 - 0.02, y - 0.015, za, X1, y + 0.015, zb, "#5a9ab8");
    }
    // ---- the frosted WINDOW (upper-left): a white frame, glazing bars, the glowing dawn glass behind ----
    {
      const { x0, x1, y0, y1 } = BWIN, t = 0.045, z = BZ;
      c.box(P.paint, x0 - t, y0 - t, z - 0.02, x1 + t, y0, z + 0.06, "#f4f6fa"); c.box(P.paint, x0 - t, y1, z - 0.02, x1 + t, y1 + t, z + 0.05, "#f4f6fa");
      c.box(P.paint, x0 - t, y0, z - 0.02, x0, y1, z + 0.05, "#f4f6fa"); c.box(P.paint, x1, y0, z - 0.02, x1 + t, y1, z + 0.05, "#f4f6fa");
      c.box(P.paint, (x0 + x1) / 2 - 0.014, y0, z - 0.01, (x0 + x1) / 2 + 0.014, y1, z + 0.03, "#f4f6fa");
      c.box(P.paint, x0, (y0 + y1) / 2 - 0.014, z - 0.01, x1, (y0 + y1) / 2 + 0.014, z + 0.03, "#f4f6fa");
      c.box(P.paint, x0 - 0.08, y0 - t - 0.04, z, x1 + 0.08, y0 - t, z + 0.1, "#ffffff");                                 // the sill
      b.add(new THREE.PlaneGeometry(x1 - x0, y1 - y0), imat(S, { map: frostTex(), emap: true, em: [1.15, 1.15, 1.2] }), TRS((x0 + x1) / 2, (y0 + y1) / 2, z - 0.015));
      // a little succulent on the sill
      c.cyl(P.paint, 0.05, 0.04, 0.08, 12, TRS(x1 - 0.12, y0 - t + 0.04, z + 0.06), "#e88a5a");
      for (let k = 0; k < 6; k++) c.add(new THREE.SphereGeometry(0.025, 8, 6), P.paint, TRS(x1 - 0.12 + 0.03 * Math.cos(k), y0 - t + 0.1 + 0.01 * (k % 2), z + 0.06 + 0.03 * Math.sin(k), 0, 0, 0, [1, 1.6, 1]), "#6ab07a");
    }
    // ---- the SHOWER corner (left): a tray, a chrome rail, the striped curtain half drawn ----
    {
      const sx1 = -0.72, sz1 = -0.98;
      c.rbox(P.pearl, X1 - X1 + (sx1 - X0), 0.1, sz1 - BZ, 0.02, TRS((X0 + sx1) / 2, 0.05, (BZ + sz1) / 2), "#f4f8fb");
      c.rod(P.metal, v3(X0, 2.12, sz1), v3(sx1, 2.12, sz1), 0.014, 8, "#d8dee8"); c.rod(P.metal, v3(sx1, 2.12, sz1), v3(sx1, 2.12, BZ), 0.014, 8, "#d8dee8");
      const cm = imat(S, { map: curtainTex(), rep: [2.2, 1], rim: 0.18 });
      c.add(curtain(X0 + 0.02, X0 + 0.5, 0.12, 2.08, 0, 0.05, 26, 3.1), cm, TRS(0, 0, sz1));                              // bunched left
      const g2 = curtain(-1.7, -0.95, 0.12, 2.08, 0, 0.035, 18, 1.3); g2.rotateY(-Math.PI / 2); c.add(g2, cm, TRS(sx1 + 0.0, 0, 0)); // along the side
      for (let i = 0; i < 9; i++) c.torus(P.metal, 0.018, 0.004, TRS(X0 + 0.04 + i * 0.06, 2.1, sz1, 0, 0, Math.PI / 2), "#d8dee8");
      // the shower head + its hose on the back wall (inside the corner)
      c.rod(P.metal, v3(-1.25, 1.2, BZ + 0.03), v3(-1.25, 1.95, BZ + 0.03), 0.012, 6, "#d8dee8");
      c.lathe(P.metal, [[0.001, 0], [0.06, 0.0], [0.035, 0.08], [0.012, 0.12]], TRS(-1.25, 1.98, BZ + 0.08, 0, -Math.PI / 2 - 0.5), 14, "#d8dee8");
    }
    // ---- THE WARM LAMP: a little stool in front of the shower, a lamp with a fabric shade (shade centre = WARM_L) ----
    this.lampEm = imat(S, { em: [2.0, 1.25, 0.55] });
    {
      const [lx, ly, lz] = WARM_L, top = ly - 0.36;
      c.cyl(P.wood, 0.19, 0.19, 0.04, 20, TRS(lx, top - 0.02, lz), "#c8925a");
      for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU + 0.4; c.rod(P.wood, v3(lx + Math.cos(a) * 0.12, top - 0.04, lz + Math.sin(a) * 0.12), v3(lx + Math.cos(a) * 0.17, 0, lz + Math.sin(a) * 0.17), 0.016, 6, "#a8743a"); }
      c.lathe(P.pearl, [[0.001, 0], [0.07, 0], [0.08, 0.04], [0.05, 0.16], [0.02, 0.2], [0.001, 0.2]], TRS(lx, top, lz), 18, "#f0d8a8");     // a ceramic base
      c.lathe(this.lampEm, [[0.001, 0.0], [0.13, -0.08], [0.09, 0.1], [0.001, 0.1]], TRS(lx, ly - 0.02, lz), 18, "#ffffff");
      c.lathe(P.cloth, [[0.135, -0.085], [0.14, -0.085], [0.095, 0.105], [0.09, 0.105]], TRS(lx, ly - 0.02, lz), 22, "#f2c890");
      c.add(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 10), P.cloth, TRS(lx + 0.12, top + 0.03, lz + 0.06), "#fbf6ec");        // a folded flannel
    }
    // ---- the glass SHELF (upper right): toothpaste, the rubber duck, a little plant; the TOWEL RAIL + a fluffy towel ----
    {
      const sx = 0.98, sy = 1.5, z = BZ + 0.1;
      c.box(P.glass, sx - 0.32, sy - 0.012, BZ, sx + 0.32, sy + 0.012, BZ + 0.17, "#d8f0f8");
      for (const s of [-1, 1]) c.box(P.metal, sx + s * 0.26 - 0.012, sy - 0.06, BZ, sx + s * 0.26 + 0.012, sy - 0.012, BZ + 0.12, "#d8dee8");
      c.rbox(P.paint, 0.05, 0.16, 0.04, 0.012, TRS(sx - 0.2, sy + 0.09, z, 0.1, 0, 0.12), "#f4f6fa"); c.cyl(P.paint, 0.016, 0.016, 0.03, 8, TRS(sx - 0.21, sy + 0.17, z), "#3a8ad8");
      c.add(new THREE.PlaneGeometry(0.13, 0.13), imat(S, { map: duckTex(), self: [0.15, 0.15, 0.15], cut: true }), TRS(sx + 0.02, sy + 0.075, z));
      c.cyl(P.paint, 0.045, 0.035, 0.07, 12, TRS(sx + 0.2, sy + 0.045, z), "#e88a5a");
      for (let k = 0; k < 7; k++) c.add(new THREE.SphereGeometry(0.03, 8, 6), P.paint, TRS(sx + 0.2 + 0.03 * Math.cos(k * 2), sy + 0.11 + 0.025 * (k % 3), z + 0.03 * Math.sin(k * 2), 0, 0, 0, [1, 1.3, 1]), "#5aa86a");
      // towel rail (chrome) + the towel draped over it (lower right)
      const tx = 1.05, ty = 1.08;
      c.rod(P.metal, v3(tx - 0.3, ty, BZ + 0.07), v3(tx + 0.3, ty, BZ + 0.07), 0.013, 8, "#d8dee8");
      for (const s of [-1, 1]) c.rod(P.metal, v3(tx + s * 0.3, ty, BZ), v3(tx + s * 0.3, ty, BZ + 0.07), 0.013, 8, "#d8dee8");
      const tw = new THREE.PlaneGeometry(0.46, 0.62, 10, 12), tp = tw.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), y = tp.getY(i); tp.setZ(i, 0.015 * Math.sin(x * 22) + 0.03 * Math.max(0, (y + 0.31) / 0.62 - 0.7)); }
      tw.computeVertexNormals();
      c.add(tw, imat(S, { map: towelTex(), rim: 0.3 }), TRS(tx, ty - 0.3, BZ + 0.1));
      c.rbox(P.cloth, 0.46, 0.06, 0.06, 0.028, TRS(tx, ty + 0.01, BZ + 0.075), "#f6a8b8");
    }
    // ---- the DOOR (right wall), ajar onto a dark hall; a hook with a dressing gown ----
    {
      const { z0, z1, h } = DOOR, x = X1, t = 0.05;
      c.box(P.paint, x - 0.04, 0, z0 - t, x + 0.03, h + t, z0, "#f4f2ea"); c.box(P.paint, x - 0.04, 0, z1, x + 0.03, h + t, z1 + t, "#f4f2ea"); c.box(P.paint, x - 0.04, h, z0 - t, x + 0.03, h + t, z1 + t, "#f4f2ea");
      // the door leaf swung into the room (hinged at z0), ~55 degrees open
      const leafW = z1 - z0, ang = 0.95, hx = x - 0.02, hz = z0;
      const leaf = new THREE.BoxGeometry(0.04, h - 0.02, leafW).translate(0, (h - 0.02) / 2, leafW / 2);
      c.add(leaf, imat(S, { map: doorTex(), rim: 0.04 }), TRS(hx, 0, hz, -ang));
      // the dark hall beyond: a floor, the far wall with a faint cool night-light glow
      b.add(flat(x, z0 - 0.4, x + 2.2, z1 + 0.6, 0), imat(S, { col: "#3a3a4a" }));
      b.add(wallX(x + 2.2, z0 - 0.4, z1 + 0.6, 0, 2.6), imat(S, { col: "#4a5068" }));
      b.add(wallZ(x, x + 2.2, 0, 2.6, z0 - 0.4), imat(S, { col: "#3a4058" })); b.add(wallZ(x, x + 2.2, 0, 2.6, z1 + 0.6), imat(S, { col: "#3a4058" }));
      b.add(flat(x, z0 - 0.4, x + 2.2, z1 + 0.6, 2.6), imat(S, { col: "#2a2e3e" }));
      c.add(new THREE.CircleGeometry(0.04, 16), imat(S, { em: [0.5, 0.7, 1.2] }), TRS(x + 2.18, 0.35, (z0 + z1) / 2, -Math.PI / 2));
      // the hook + dressing gown (on the right wall, nearer the mirror)
      c.sph(P.metal, TRS(x - 0.03, 1.75, 0.05, 0, 0, 0, 0.025), 8, "#d8dee8");
      const gown = curtain(-0.2, 0.25, 0.85, 1.72, 0, 0.03, 30, 2.2); gown.rotateY(-Math.PI / 2);
      c.add(gown, imat(S, { col: "#6a7ad8", rim: 0.25 }), TRS(x - 0.06, 0, 0.05));
    }
    // ---- the fluffy BATH MAT, a flush ceiling light (off), a small bin ----
    c.add(new THREE.PlaneGeometry(0.9, 0.55), imat(S, { map: matTex(), rim: 0.1, cut: true }), TRS(0.0, 0.008, -0.55, 0, -Math.PI / 2));
    c.cyl(P.pearl, 0.17, 0.17, 0.05, 24, TRS(0.15, CEIL - 0.025, -0.6), "#f4f6fa");
    c.cyl(P.metal, 0.11, 0.1, 0.26, 16, TRS(-0.55, 0.13, -1.5), "#c8d0e0");
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    const S = this.S, rg = RIG, sun = worldSun(id);
    S.u.uMapK.value = 1; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.15; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, this.ap); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...BATH);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, FZ + 1.2);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.5; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const [lx, ly, lz] = WARM_L;
    const L: LDef[] = [
      { p: W(lx + 0.05, ly - 0.06, lz + 0.08), c: rg.lamp, r: 1.55 },                              // THE warm lamp (a warm pool + BEAN's warm side)
      { p: W(lx + 0.1, 0.25, lz + 0.2), c: [rg.lamp[0] * 0.25, rg.lamp[1] * 0.25, rg.lamp[2] * 0.25], r: 0.9 },   // its pool on the floor
      { p: W((BWIN.x0 + BWIN.x1) / 2, (BWIN.y0 + BWIN.y1) / 2, BZ + 0.35), c: [0.5, 0.65, 1.05], r: 1.4 },          // the window's sky glow
      { p: W(0.0, 1.5, FZ + 0.9), c: rg.fill, r: 2.6 },                                             // cool fill from the mirror side
      { p: W(X1 + 1.6, 0.5, -0.85), c: rg.hall, r: 2.0 },                                          // the hall's night-light
      { p: W(0.6, 2.4, -0.9), c: [0.07, 0.1, 0.2], r: 2.0 },                                      // a soft cool top light (bounce off the ceiling)
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.lampEm.uniforms.uEm.value as THREE.Vector3).set(2.2, 1.35, 0.6);
  }
}
