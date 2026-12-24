// OWNER: lead (sets). THE TREETOP RESTAURANT: broad teal decks one behind the other, square tables with cloths that hang straight, broad square lanterns standing on ledges; the hero's table with plate, lasagne, lid and the two letter boards; two more corners of it: the door that opens by itself, the long ledge walk; the ledge behind the back of his head. Everything that moves reads story.ts.
import * as THREE from "three";
import { Bat } from "./yo_bat";
import { cleanMat, texMat } from "./yo_mat";
import { blk, Rmp } from "./yo_blk";
import { canvasTex } from "./yo_pkit";
import { outline } from "./yo_line";
import { sign } from "./yo_geo";
import { Glows } from "./yo_glow";
import { Plate, Lasagne, Lid } from "./yo_food";
import { NOINK } from "../bridge/ink";
import { TAB, CART, PLATE, DECKS, VP, DOOR, WALK, BACK, HALL, CHOIR, V3, Place, boardsAt, doorAt, duskAt, foodAt, lampsAt, lidAt, shineAt, shotAt, tipAt } from "./story";
const grp = (p: THREE.Object3D, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const TEAL: Rmp[] = [["#0c5c6a", "#22a8a0"], ["#0e6472", "#2cb4aa"]], WOOD: Rmp = ["#a04a34", "#f09a58"], WOOD2: Rmp = ["#7a3450", "#b8606a"], FARW: Rmp = ["#c87a64", "#f0b888"], FARW2: Rmp = ["#b0687a", "#e09a88"], NAVY: Rmp = ["#1f1c66", "#3c3aa8"], GOLD: Rmp = ["#d88a1c", "#ffd45a"];
/** a deck of broad boards with a thick wooden edge; every board is laid in short pieces (a long triangle that runs past the lens gets a wrong depth in single frames) */
const deck = (B: Bat, x0: number, x1: number, z0: number, z1: number, y: number, bw = 0.98) => { const n = Math.round((x1 - x0) / bw), w = (x1 - x0) / n; for (let i = 0; i < n; i++) for (let a = z0, j = 0; a < z1 - 0.13; j++) { const e = Math.min(z1 - 0.12, a + (j === 0 && i % 2 ? 0.8 : 1.6)); blk(B, x0 + i * w + 0.004, x0 + (i + 1) * w - 0.004, y - 0.14, y, a, e, TEAL[i % 2], 0.012); a = e; } blk(B, x0 - 0.06, x1 + 0.06, y - 0.42, y + 0.012, z1 - 0.13, z1, WOOD, 0.03); };
/** a square table: the cloth hangs straight down */
const table = (B: Bat, x0: number, x1: number, z0: number, z1: number, y0: number, y1: number, c: Rmp, band: Rmp) => { blk(B, x0, x1, y0 + 0.05, y1, z0, z1, c, 0.018); const w = y0 < 0.01 && y1 < 0.75 ? 0.42 : 0.2; blk(B, x0 - 0.008, x1 + 0.008, y0 + w, y0 + w + 0.11, z0 - 0.008, z1 + 0.008, band, 0.008); };
export type Lamp = { r: number; g: THREE.Group; mat: THREE.MeshBasicMaterial; p: THREE.Vector3 };
const OFF = new THREE.Color("#ffd9a8"), DIM = new THREE.Color("#7a88d8"), ON = new THREE.Color("#ffcf4a");
export class Tree {
  root = new THREE.Group(); private tree: THREE.Group; private door: THREE.Group; private walk: THREE.Group; private back: THREE.Group; private hall: THREE.Group; private lamps: Lamp[] = []; private glow: Glows; private tip: THREE.Group; private plate: Plate; private food: Lasagne; private smear: THREE.Group; private lid: Lid; private bd: THREE.Group[] = []; private bdRoot: THREE.Group; private shine: Glows; private panel: THREE.Group; private eye: THREE.MeshBasicMaterial;
  /** a broad square lantern: dark flat foot + roof, a big square of paper */
  private lantern(p: THREE.Object3D, O: V3, r: number, x: number, y: number, z: number, s = 1): THREE.Group {
    const g = grp(p, x, y, z), h = grp(g, 0.24 * s, 0, 0), T = new Bat(), k = (v: number) => v * s; blk(T, k(-0.5), k(0.02), 0, k(0.07), k(-0.23), k(0.23), ["#1c2a5a", "#2e4684"], 0.02 * s); blk(T, k(-0.53), k(0.05), k(0.4), k(0.48), k(-0.26), k(0.26), ["#1c2a5a", "#2e4684"], 0.02 * s); outline(T.build(h, true), 0.004);
    const mat = new THREE.MeshBasicMaterial({ color: OFF.clone(), fog: false }), Q = new Bat(); blk(Q, k(-0.46), k(-0.02), k(0.06), k(0.41), k(-0.19), k(0.19), "#ffffff", 0.02 * s, mat); outline(Q.build(h, true), 0.004); this.lamps.push({ r, g: h, mat, p: new THREE.Vector3(O[0] + x, O[1] + y + 0.24 * s, O[2] + z) }); return h;
  }
  constructor() {
    const R = (this.tree = grp(this.root)), B = new Bat(), Z: V3 = [0, 0, 0];
    deck(B, -4.6, 4.6, DECKS[0][0], DECKS[0][1], 0); deck(B, -5.4, 5.4, DECKS[1][0], DECKS[1][1], DECKS[1][2]); deck(B, -6.2, 6.2, DECKS[2][0], DECKS[2][1], DECKS[2][2]);
    // the hero's table + the serving cart
    table(B, TAB.x0, TAB.x1, TAB.z0, TAB.z1, 0, TAB.y, NAVY, GOLD); blk(B, CART.x0, CART.x1, 0.05, CART.y, CART.z0, CART.z1, WOOD2, 0.03); blk(B, CART.x0 - 0.03, CART.x1 + 0.03, CART.y - 0.07, CART.y, CART.z0 - 0.03, CART.z1 + 0.03, WOOD, 0.02);
    // the broad ledges the lanterns stand on
    const led = (x0: number, x1: number, y0: number, y1: number, z: number, d = 0.5) => { const far = z < -7; blk(B, x0, x1, y0, y1 - 0.07, z - d / 2 + 0.04, z + d / 2 - 0.04, far ? FARW2 : WOOD2, 0.02); blk(B, x0 - 0.04, x1 + 0.04, y1 - 0.08, y1, z - d / 2, z + d / 2, far ? FARW : WOOD, 0.02); };
    led(0.62, 1.95, 0, 0.8, -2.05); led(-3.6, -2.2, 0, 0.8, -2.05); led(-4.6, -3.0, 0.4, 1.0, -4.45); led(1.9, 3.0, 0.4, 1.0, -4.45); led(-0.5, 0.95, 0.4, 1.2, -4.45); led(-6.2, 6.2, 0.95, 1.55, -7.3);
    // the guests' high tables (each one behind its own)
    const CL: Record<string, [Rmp, Rmp]> = { v1: [["#0e6a7a", "#2cb0a8"], ["#e8b070", "#ffe8b8"]], v2: [["#8a2a5e", "#d8508a"], ["#e8b070", "#ffe8b8"]], v3: [["#c04a2c", "#ff9a54"], ["#e8b070", "#ffe8b8"]], v4: [["#0e6a7a", "#2cb0a8"], ["#e8b070", "#ffe8b8"]], v5: [["#8a2a5e", "#d8508a"], ["#e8b070", "#ffe8b8"]] };
    for (const [w, p] of Object.entries(VP)) table(B, p[0] - 0.52, p[0] + 0.52, p[2] + 0.3, p[2] + 0.82, p[1], p[1] + 0.7, CL[w][0], CL[w][1]);
    // one more long platform far out in front of the crowns
    deck(B, -10, 10, -20, -17.2, 1.1, 2.0); led(-10, 10, 1.1, 1.7, -17.8, 0.8);
    outline(B.build(R, true), 0.004);
    this.tip = this.lantern(R, Z, 0, 0.36, 1.2, -4.45); for (const x of [-2.9, 1.05, 1.62]) this.lantern(R, Z, 0, x, 0.8, -2.05);
    for (const x of [-4.1, -3.4, 2.45]) this.lantern(R, Z, 1, x, 1.0, -4.45); for (const x of [-4.6, -2.4, 1.05, 3.2, 5.2]) this.lantern(R, Z, 2, x, 1.55, -7.3, 1.35);
    for (const x of [-6.6, -3.3, 0, 3.3, 6.6]) this.lantern(R, Z, 3, x, 1.7, -17.8, 2.2);
    this.plate = new Plate(R); this.plate.g.position.set(...PLATE); this.food = new Lasagne(this.plate.g); { const g = (this.smear = grp(this.plate.g)), Q = new Bat(); blk(Q, -0.2, 0.05, 0.036, 0.039, -0.12, 0.12, "#ff8a4a", 0.002); blk(Q, 0.1, 0.17, 0.036, 0.05, 0.04, 0.1, ["#e08a24", "#ffc85a"], 0.006); blk(Q, 0.15, 0.2, 0.036, 0.046, -0.12, -0.07, ["#e08a24", "#ffc85a"], 0.005); Q.build(g, false, NOINK); } this.lid = new Lid(R); this.shine = new Glows(R, [{ p: new THREE.Vector3(PLATE[0], 0.95, 0.5), s: 1.5 }, { p: new THREE.Vector3(PLATE[0], 0.86, 1.02), s: 1.2 }], 0.2, true);
    // THE TWO BOARDS: hinged on the table top
    this.bdRoot = grp(R, 0.0, TAB.y + 0.002, 0.62); (["YOU", "TOO!"] as const).forEach((s, i) => { const h = grp(this.bdRoot, i ? 0.174 : -0.174, 0, 0), T = new Bat(), w = 0.166; blk(T, -w, w, 0.0, 0.25, -0.022, 0.022, ["#e8941c", "#ffe25a"], 0.018); outline(T.build(h, true), 0.004); const pl = new THREE.Mesh(new THREE.PlaneGeometry(2 * w - 0.012, 0.236), texMat(canvasTex("yoBd" + s, 640, 456, (g) => { sign(g, s, 320, 240, i ? 262 : 300, "#4a1a5a", "#4a1a5a", 0.03, 600); }), 0.05)); (pl.material as THREE.Material).transparent = true; pl.position.set(0, 0.125, 0.0235); pl.layers.set(NOINK); pl.frustumCulled = false; pl.renderOrder = 3; h.add(pl); this.bd.push(h); });
    // ================ THE DOOR
    { const D = (this.door = grp(this.root, ...DOOR)), Q = new Bat(), W: Rmp = ["#8a3e3c", "#e89058"], x0 = 0.12, x1 = 1.12, h = 1.74; deck(Q, -4, 4, -2, 0.98, 0); blk(Q, -4, x0, -0.1, 3.6, -0.6, -0.3, W, 0.03); blk(Q, x1, 4, -0.1, 3.6, -0.6, -0.3, W, 0.03); blk(Q, x0 - 0.02, x1 + 0.02, h, 3.6, -0.6, -0.3, W, 0.03);
      blk(Q, x0 - 0.13, x0 + 0.0, 0, h + 0.12, -0.34, -0.2, GOLD, 0.02); blk(Q, x1, x1 + 0.13, 0, h + 0.12, -0.34, -0.2, GOLD, 0.02); blk(Q, x0 - 0.13, x1 + 0.13, h, h + 0.14, -0.34, -0.18, GOLD, 0.02); blk(Q, -4, 4, -0.6, 0.56, 1.0, 1.2, WOOD2, 0.03); blk(Q, -4, 4, 0.1, 0.22, 1.0, 1.215, GOLD, 0.008); blk(Q, -4, 4, 0.54, 0.66, 0.94, 1.28, ["#0c5c6a", "#2cb4aa"], 0.025); outline(Q.build(D, true), 0.004);
      const In = new Bat(), warm = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }); blk(In, x0 - 0.4, x1 + 0.4, 0, 2.2, -1.9, -1.7, ["#ffb050", "#fff0b0"], 0.01, warm); blk(In, x0 - 0.4, x1 + 0.4, -0.05, 0.005, -1.8, -0.5, TEAL[1], 0.01); In.build(D, false, NOINK);
      this.panel = grp(D, (x0 + x1) / 2, 0, -0.43); const P = new Bat(); blk(P, -0.52, 0.52, 0.0, h + 0.02, -0.04, 0.04, ["#0c5c6a", "#2cb4aa"], 0.02); blk(P, -0.38, 0.38, 0.86, 1.52, 0.02, 0.06, ["#0a4a5c", "#1c8a90"], 0.02); blk(P, -0.38, 0.38, 0.2, 0.68, 0.02, 0.06, ["#0a4a5c", "#1c8a90"], 0.02); outline(P.build(this.panel, true), 0.004);
      this.eye = new THREE.MeshBasicMaterial({ color: "#ff5a4a" }); const E = new Bat(); blk(E, (x0 + x1) / 2 - 0.13, (x0 + x1) / 2 + 0.13, h + 0.035, h + 0.105, -0.2, -0.165, "#ffffff", 0.02, this.eye); outline(E.build(D, false), 0.003); }
    // ================ THE LEDGE WALK
    { const D = (this.walk = grp(this.root, ...WALK)), Q = new Bat(); deck(Q, -5, 7, -1.6, 0.5, 0); blk(Q, -5, 7, -0.6, 0.62, 0.52, 0.7, WOOD2, 0.03); blk(Q, -5, 7, 0.1, 0.22, 0.52, 0.715, GOLD, 0.008); blk(Q, -5, 7, 0.6, 0.72, 0.46, 0.78, ["#0c5c6a", "#2cb4aa"], 0.025); for (const x of [-2.6, 0.4, 3.4]) { blk(Q, x - 0.6, x + 0.6, -0.1, 0.86, -2.7, -2.2, WOOD2, 0.03); blk(Q, x - 0.65, x + 0.65, 0.8, 0.9, -2.75, -2.15, WOOD, 0.02); } outline(Q.build(D, true), 0.004); for (const x of [-2.6, 0.4, 3.4]) this.lantern(D, WALK, 4, x, 0.9, -2.45, 1.15); }
    // ================ THE TERRACES of the choir
    { const D = (this.hall = grp(this.root, ...HALL)), Q = new Bat(); deck(Q, -3, 3, -1.3, 0.5, 0); deck(Q, -3, 3, -2.7, -1.3, 0.12); deck(Q, -3.4, 3.4, -4.4, -2.7, 0.86); blk(Q, -3, 3, -0.6, 0.62, 0.52, 0.7, WOOD2, 0.03); blk(Q, -3, 3, 0.1, 0.22, 0.52, 0.715, GOLD, 0.008); blk(Q, -3, 3, 0.6, 0.72, 0.46, 0.78, ["#0c5c6a", "#2cb4aa"], 0.025); blk(Q, -3.4, 3.4, 0.86, 1.42, -4.4, -4.0, FARW2, 0.02); blk(Q, -3.45, 3.45, 1.4, 1.48, -4.45, -3.95, FARW, 0.02); outline(Q.build(D, true), 0.004); void CHOIR; for (const x of [-1.75, 1.75]) this.lantern(D, HALL, 5, x, 1.48, -4.2, 1.1); }
    // ================ BEHIND HIS BACK: he looks out over the blue forest
    { const D = (this.back = grp(this.root, ...BACK)), Q = new Bat(); blk(Q, -3, 3, 0.3, 0.92, -1.35, -0.95, WOOD2, 0.02); blk(Q, -3, 3, 0.86, 0.96, -1.4, -0.9, WOOD, 0.02); outline(Q.build(D, false), 0.004); this.lantern(D, BACK, 4, -0.62, 0.96, -1.15, 0.8); this.lantern(D, BACK, 4, 0.62, 0.96, -1.15, 0.8); }
    this.glow = new Glows(this.root, this.lamps.map((l) => ({ p: l.p, s: l.r === 3 ? 4.2 : 1.9, bias: 0.35 })), 0.3, true);
  }
  update(f: number, pl: Place) {
    this.tree.visible = pl === "tree"; this.door.visible = pl === "door"; this.walk.visible = pl === "walk"; this.back.visible = pl === "back"; this.hall.visible = pl === "hall"; const k = duskAt(f), id = shotAt(f).id;
    this.lamps.forEach((l, i) => { const on = l.r >= 4 ? (pl === "back" ? 1 : 0) : lampsAt(f, l.r); l.mat.color.copy(OFF).lerp(DIM, k).lerp(ON, Math.min(1, on)).multiplyScalar(1 + 0.5 * on); this.glow.col(i, new THREE.Color("#ffa838"), (l.r >= 4) === (pl === "back") ? 0.5 * on : 0); }); this.glow.commit(k > 0.01);
    { const a = tipAt(f); this.tip.rotation.z = a; this.tip.position.set(0.36 - 0.5 + 0.5 * Math.cos(a), 0.5 * Math.sin(a), 0); }   // (it turns about its left foot edge)
    if (pl === "tree") { const d = foodAt(f), L = lidAt(f), b = boardsAt(f), s = shineAt(f); this.food.g.visible = d.on; this.smear.visible = !d.on; if (d.on) this.food.pose(d.h, d.wob, f); this.lid.g.position.set(...L.p); this.lid.g.rotation.z = -L.rz; this.lid.g.scale.set(1 - 0.5 * L.sq, 1 + L.sq, 1); this.bdRoot.visible = id >= 3 && id <= 5; this.plate.g.visible = id !== 3 && id !== 5; this.bd.forEach((h, i) => (h.rotation.x = (Math.PI / 2) * (1 - b[i]))); this.shine.col(0, new THREE.Color("#ffb84a"), 0.62 * s); this.shine.col(1, new THREE.Color("#ffd880"), 0.24 * s); this.shine.commit(s > 0.01 && !L.closed); } else this.shine.commit(false);
    if (pl === "door") { const o = doorAt(f); this.panel.position.x = 0.62 + 1.02 * o; this.eye.color.set(o > 0.15 ? "#5affa0" : "#ff5a4a").multiplyScalar(1.2); }
    void cleanMat;
  }
}
