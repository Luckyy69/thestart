// OWNER: agent b (interior). THE LAB props (shots 7, 8, ONE timeline: functions of the global time; WORLD coords = LAB + local):
//   THE LAB TABLE (LTABLE_L, LTABLE_Y, LTABLE_W): a honey-wood bench with a front panel to the floor (it hides the seated legs),
//     a notepad + pencil, a glass jar of spare pins (candy heads), the dolls' little gift box (its lid lifts off on labAt.give).
//   THE PIN CUSHION (CUSHION_L): a big red TOMATO (0.24 m across, soft segment grooves) with a green felt star calyx + stem,
//     bristling with 16 big round-headed pins (candy-coloured heads, steel shafts). It drops in on "pins" (from frame 608: scales
//     up from nothing while falling 0.45 m, lands with a squash + a damped bounce).
//   THE BOARD (BOARD_L, BOARD_W x BOARD_H, 2 cm off the back wall): cork in a wooden frame: LEFT "HUNGER" + a gauge tube filling
//     on labAt.hunger (a grumpy cartoon stomach bulb, a fork + knife at the hot end); RIGHT "PINS" + a pin icon + chunky FLIP
//     digits counting 0 -> PINS_MAX (the flap is drawn mid-flip: never a swap). One crisp Dyn canvas, redrawn only on change.
import * as THREE from "three";
import { LAB, V3, FPS, LTABLE_L, LTABLE_Y, LTABLE_W, CUSHION_L, BOARD_L, BOARD_W, BOARD_H, FELT_PAL, PINS_MAX, labAt, inLab, smooth } from "./story";
import { Batch, tmat, cylY, sph, rod3, glassMesh } from "./body_mat";
import { rbox, TAU, hash } from "./body_kit";
import { Dyn } from "./props_tex";
import { drawBoard, BOARD_TW, BOARD_TH, notepadTex } from "./props_art";

const W = (x: number, y: number, z: number): V3 => [LAB[0] + x, LAB[1] + y, LAB[2] + z];
/** the dolls' gift box (table-local x): at the table's far left end, clear of the wife's hands */
const BOX_X = -LTABLE_W / 2 + 0.2;
const PIN_COLS = [FELT_PAL.pin, FELT_PAL.pinAlt, "#3a8ae8", "#ff7ab8", "#5ac85a"];
/** the cushion's half height + radius */
const CR = 0.12, CH = 0.09;

const tomatoGeo = () => {
  const g = new THREE.SphereGeometry(CR, 48, 24), P = g.getAttribute("position");
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x), lat = y / CR;
    const groove = Math.pow(1 - Math.abs(Math.sin(a * 4)), 6) * 0.07 * (1 - lat * lat);
    const k = (1 - groove) * (1 + 0.04 * (1 - lat * lat));
    // flattened like a tomato: a dimple at the top + a flat bottom
    let yy = y * (CH / CR); if (lat > 0.7) yy -= (lat - 0.7) * 0.025; if (lat < -0.75) yy = -CH * 0.75 - (-lat - 0.75) * 0.01;
    P.setXYZ(i, x * k, yy, z * k);
  }
  g.computeVertexNormals(); return g;
};

class Cushion {
  root = new THREE.Group();
  private body = new THREE.Group();
  constructor() {
    this.root.position.set(...W(...CUSHION_L)); this.root.add(this.body);
    const B = new Batch(0.3);
    B.add(tomatoGeo().translate(0, CH * 0.8, 0), FELT_PAL.cushion, "matte");
    // the felt calyx: a flat 5-point star + a stem
    const st = new THREE.Shape(); for (let k = 0; k <= 10; k++) { const a = (k / 10) * TAU + Math.PI / 2, r = k % 2 ? 0.025 : 0.07; if (k) st.lineTo(Math.cos(a) * r, Math.sin(a) * r); else st.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    B.add(new THREE.ExtrudeGeometry(st, { depth: 0.008, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, CH * 1.62, 0), "#3aa04a", "matte");
    B.add(cylY(0.012, 0.05, 0, CH * 1.62 + 0.025, 0, 10), "#2a7a3a", "matte");
    // 16 pins in the upper half, leaning out (big round candy heads)
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU + 0.3 * hash(i, 3), el = 0.55 + 0.6 * hash(i, 7), r0 = CR * 0.75;
      const dx = Math.cos(a) * Math.cos(el), dy = Math.sin(el), dz = Math.sin(a) * Math.cos(el);
      const bx = dx * r0, by = CH * 0.8 + dy * CH * 0.75, bz = dz * r0, L = 0.08 + 0.02 * hash(i, 9);
      const hx = bx + dx * L, hy = by + dy * L * 1.2, hz = bz + dz * L;
      B.add(rod3([bx, by, bz], [hx, hy, hz], 0.0035, 6), "#d8dce8", "chrome");
      B.add(sph(0.032, hx, hy, hz, 1, 1, 1, 14), PIN_COLS[i % PIN_COLS.length], "gloss");   // QA-B #13: candy heads ~2x
    }
    B.build(this.body);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, f: number) {
    const tau = f - 603;   // QA-B #13: lands at 608, resting by "pins" (612)
    this.root.visible = inLab(id) && tau > 0;
    if (!this.root.visible) return;
    // the drop (5 frames, scale up from nothing) then the squash + a damped bounce
    const D = 5, u = Math.min(1, tau / D), drop = 0.3 * (1 - u * u), s = Math.min(1, 0.15 + 0.85 * smooth(u * 1.4));
    const k = tau > D ? (tau - D) / FPS : 0, sq = tau > D ? Math.exp(-k * 9) * Math.cos(k * 30) : 0;
    this.body.position.y = drop + (tau > D ? Math.max(0, 0.03 * Math.exp(-k * 8) * Math.sin(k * 22)) : 0);
    this.body.scale.set(s * (1 + 0.16 * sq), s * (1 - 0.24 * sq), s * (1 + 0.16 * sq));
  }
}

class LabTable {
  root = new THREE.Group();
  private lid = new THREE.Group();
  constructor() {
    const C = W(LTABLE_L[0], 0, LTABLE_L[2]); this.root.position.set(...C);
    const TD = 0.76, Y = LTABLE_Y, wood = "#b8865a", woodDk = "#6e4c34", B = new Batch(0.3);
    B.add(rbox(LTABLE_W, 0.06, TD, 0.02, 3).translate(0, Y - 0.03, 0), wood, "gloss");
    // the front panel to the floor (raised panels) + side panels
    B.add(rbox(LTABLE_W - 0.04, Y - 0.06, 0.04, 0.012, 2).translate(0, (Y - 0.06) / 2, TD / 2 - 0.06), woodDk, "paint");
    for (const sx of [-1, 0, 1]) B.add(rbox(LTABLE_W / 3 - 0.12, Y - 0.24, 0.016, 0.01, 2).translate(sx * (LTABLE_W / 3), (Y - 0.06) / 2, TD / 2 - 0.035), wood, "paint");
    for (const sx of [-1, 1]) B.add(rbox(0.04, Y - 0.06, TD - 0.1, 0.012, 2).translate(sx * (LTABLE_W / 2 - 0.04), (Y - 0.06) / 2, -0.02), woodDk, "paint");
    // a notepad + pencil (left, near the scientist), a jar of spare pins (right)
    const nx = -LTABLE_W / 2 + 0.3, nz = 0.12;
    B.add(rbox(0.18, 0.012, 0.24, 0.004, 2).rotateY(0.2).translate(nx, Y + 0.006, nz), "#fff8d8", "matte");
    B.add(rod3([nx + 0.1, Y + 0.016, nz - 0.1], [nx + 0.16, Y + 0.016, nz + 0.08], 0.008, 6), "#ffc83a", "paint");
    const jx = LTABLE_W / 2 - 0.25, jz = 0.08;
    B.add(cylY(0.055, 0.02, jx, Y + 0.165, jz, 24), "#e2b04a", "brass");
    for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.03 * Math.sqrt(hash(i, 2)); B.add(sph(0.014, jx + Math.cos(a) * r, Y + 0.03 + 0.1 * hash(i, 5), jz + Math.sin(a) * r, 1, 1, 1, 10), PIN_COLS[i % PIN_COLS.length], "gloss"); }
    // the dolls' gift box (left-back): a box + a ribbon; its lid lifts off on the hand-over
    const bx = BOX_X, bz = -0.18;
    B.add(rbox(0.22, 0.1, 0.16, 0.01, 2).translate(bx, Y + 0.05, bz), "#6ab0ff", "paint");
    B.add(rbox(0.226, 0.1, 0.03, 0.006, 2).translate(bx, Y + 0.05, bz), "#ff8ab0", "paint");
    B.build(this.root);
    const nt = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.23).rotateX(-Math.PI / 2).rotateY(0.2), tmat(notepadTex(), "matte", 0.3)); nt.position.set(nx, Y + 0.0125, nz); this.root.add(nt);
    this.root.add(glassMesh(cylY(0.05, 0.15, jx, Y + 0.075, jz, 24), "#d8f0ff", 0.25, 0.6));
    const Bl = new Batch(0.3);
    Bl.add(rbox(0.235, 0.03, 0.175, 0.008, 2), "#6ab0ff", "paint");
    Bl.add(rbox(0.24, 0.032, 0.03, 0.006, 2), "#ff8ab0", "paint");
    Bl.add(sph(0.03, -0.02, 0.025, 0, 1.2, 0.6, 1, 10), "#ff8ab0", "gloss"); Bl.add(sph(0.03, 0.025, 0.025, 0, 1.2, 0.6, 1, 10), "#ff8ab0", "gloss");
    Bl.build(this.lid); this.lid.position.set(bx, Y + 0.115, bz); this.root.add(this.lid);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const g = labAt(id, t).give, P = labAt(id, t).present;
    // the lid lifts off + leans against the box's back (smooth)
    const k = Math.max(P, g);
    this.lid.position.set(BOX_X + 0.03 * k, LTABLE_Y + 0.115 + 0.02 * Math.sin(Math.PI * k), -0.18 - 0.13 * k);
    this.lid.rotation.x = -1.2 * k;
  }
}

class Board {
  root = new THREE.Group();
  private dyn = new Dyn(BOARD_TW, BOARD_TH);
  constructor() {
    const C = W(...BOARD_L); this.root.position.set(...C);
    const B = new Batch(0.3);
    B.add(rbox(BOARD_W + 0.02, BOARD_H + 0.02, 0.03, 0.012, 2).translate(0, 0, -0.005), "#5a3820", "gloss");
    B.build(this.root);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(BOARD_W, BOARD_H), tmat(this.dyn.tex, "matte", 0.55)); face.position.z = 0.0115; face.receiveShadow = true; this.root.add(face);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const L = labAt(id, t), h = Math.round(L.hunger * 200) / 200, c = Math.round(PINS_MAX * smooth(L.pinsK) * 40) / 40;
    this.dyn.set(`${h}_${c}`, (g) => drawBoard(g, h, c));
  }
}

export class LabProps {
  root = new THREE.Group();
  private table = new LabTable(); private cushion = new Cushion(); private board = new Board();
  constructor() { this.root.add(this.table.root, this.cushion.root, this.board.root); }
  update(id: number, t: number, f: number) { this.table.update(id, t); this.cushion.update(id, f); this.board.update(id, t); }
}
