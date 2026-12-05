// OWNER: agent b (interior). The PROP builders, each LOCAL to its place (props.ts adds the roots to the place groups).
//   HqProps     THE GATE BOARDS "LEFT" / "RIGHT" (1.25 x 0.5 m enamel boards above the arches, crew-colour trims), THE TWO HAMMOCKS
//               (striped canvas, wooden spreader bars, ropes to brass wall hooks either side of the arch: a gentle sway, a deeper sag
//               while occupied), THE BREAK SIGN (hung from the RIGHT arch's keystone on two chains; flap-flips over its horizontal
//               axle on hqAt.brk 368-376), a coat rack + two hard hats, a tea corner (table, kettle, mugs), a toolbox, and THE SMELL
//               LAB's FLOWER STAND: a brass floor hatch whose doors open (496-500) and the lab stand RISES out of it (500-514, a spring
//               overshoot): a heavy base, a rod, a ring clamp, a glass beaker of water, ONE big friendly daisy (bloom at FLOWER_L).
//   BedProps    THE BED side-on (frame, mattress, a patchwork duvet folded back at the head, the PILLOW at the screen-right end behind
//               the head card), headboard + footboard, a bedside table + a warm LAMP (shade glow), a glass of water, slippers, a teddy.
//   TiltProps   the gravity-correct TILTED room: THE TOP CATWALK (deck at CATWALK_Y, a hazard kick plate, a left end rail: NO front rail
//               across the top worker's face), THE LADDER (LADDER_T, up to the deck), the TIPPED top hammock hanging from the deck's
//               underside (the top worker dangles in it at HANG_T until 702; it swings when he climbs out), the bottom hammock re-hung
//               level, the LEFT (low) / RIGHT (high, above the top tunnel) boards UPRIGHT, the fallen coat rack, mugs, a kettle and hard
//               hats on the new floor, the bottom worker's LUNCHBOX by the OUT clock (hidden from 686: cast carries it).
//   StreetProps the golden street: a bench, two flower tubs, a lamp post, a generic bicycle against it, a café table + chairs across the
//               road, a little leaf pile by the kerb + flat leaves on the pavement (3 mm up). All out of STREETD's camera space and away
//               from the areas behind BEAN's head in the close framings.
import * as THREE from "three";
import {
  V3, FPS, HQ_FRONT, GATE_L, GATE_R, GATE_W, GATE_H, GATESIGN_Y, HAMMOCK_L, HAMMOCK_R, FLOWER_L, BED_C, BED_W, BED_D, BED_Y, PILLOW_L,
  CATWALK_Y, LADDER_T, HANG_T, PUNCH_T, NC_PAL, hqAt, tiltAt, inLab, inShift, labRightU,
} from "./story";
import { Batch, tmat, cylY, cylX, cylZ, sph, boxG, rod3, glassMesh, glowSprite } from "./body_mat";
import { rbox, TAU, wig, spr } from "./body_kit";
import { ctex } from "../bridge/paint";
import { plane, noInk } from "./body_hq";
import { gateBoardTex, GATEBOARD, breakTex, BREAKBOARD, hammockTex, duvetTex, pillowTex, hazardTex, INK } from "./body_art";

const WALL = HQ_FRONT;
const KERB_PILE_Z = -2.25;
const fin = (g: THREE.Object3D) => g.traverse((o) => { o.frustumCulled = false; if ((o as THREE.Mesh).isMesh && !o.layers.isEnabled(31)) { o.castShadow = o.castShadow || false; } });
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

/** a gate board on a backing plate, its face at faceZ */
const board = (R: THREE.Object3D, side: "L" | "R", x: number, y: number, faceZ: number, sc = 1) => {
  const B = new Batch(0.3), w = GATEBOARD.w * sc, h = GATEBOARD.h * sc;
  B.add(rbox(w + 0.05, h + 0.05, faceZ - WALL - 0.007, 0.025).translate(x, y, (WALL + faceZ - 0.007) / 2), "#7a4a2a", "paint");
  for (const s of [-1, 1]) B.add(cylZ(0.02, 0.012, x + s * (w / 2 - 0.08), y + h / 2 + 0.035, faceZ - 0.004, 10), "#e2b04a", "brass");
  B.build(R);
  const p = plane(w, h, gateBoardTex(side), 0.4, "gloss", 0.5); p.position.set(x, y, faceZ); R.add(p);
};

// ===================================================================== hammocks
/** a hammock's canvas: length along x (u), width along z (v), sagging -y (scaled per frame), the long edges curl up */
const canvasGeo = (len: number, wid: number, sag: number, curl: number) => {
  const nu = 24, nv = 8, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const u = i / nu, v = j / nv, x = (u - 0.5) * len, q = (v - 0.5) * 2, p = (u - 0.5) * 2;
    pos.push(x, -sag * (1 - p * p) + curl * q * q * (1 - 0.6 * p * p), q * wid * 0.5 * (1 - 0.25 * p * p)); uv.push(u * 2, v);
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
// (QA fix A#3) bigger, deeper canvas with a tall front lip: it reads as a hammock (not a plank) from the swap + right-tunnel frames
export const HAM = { len: 1.25, wid: 0.5, barY: 0.22, hookDx: 0.66, hookY: 0.55, sagEmpty: 0.16, sagFull: 0.3 };
class Hammock {
  root = new THREE.Group();
  private canvas: THREE.Mesh;
  /** c = the sag centre when occupied (HAMMOCK_L / R); the hooks are on the wall either side of the arch */
  constructor(side: "L" | "R", c: V3) {
    const R = this.root, B = new Batch(0.26), [cx, cy, cz] = c, by = cy + HAM.sagFull, hy = cy + HAM.hookY, hx = HAM.hookDx;
    R.position.set(cx, hy, WALL + 0.02);   // pivot on the hook line (the sway axis)
    const ly = by - hy, lz = cz - (WALL + 0.02);
    for (const s of [-1, 1]) {
      B.add(cylZ(0.022, HAM.wid + 0.08, s * HAM.len / 2, ly, lz, 10), "#a8683a", "paint");
      const ring: V3 = [s * (HAM.len / 2 + 0.12), ly + 0.12, lz];
      for (const dz of [-1, 1]) B.add(rod3([s * HAM.len / 2, ly, lz + dz * (HAM.wid / 2 + 0.02)], ring, 0.007, 6), "#e8dcc0", "matte");
      B.add(new THREE.TorusGeometry(0.03, 0.008, 6, 16).rotateY(Math.PI / 2).translate(...ring), "#e2b04a", "brass");
      B.add(rod3(ring, [s * hx, 0, 0.0], 0.009, 6), "#e8dcc0", "matte");
      B.add(cylZ(0.035, 0.03, s * hx, 0, -0.005, 12), "#c8923a", "brass");
      B.add(new THREE.TorusGeometry(0.03, 0.009, 6, 16, Math.PI * 1.3).rotateZ(-0.3).translate(s * hx, -0.02, 0.025), "#e2b04a", "brass");
    }
    B.build(R);
    this.canvas = new THREE.Mesh(canvasGeo(HAM.len, HAM.wid, 1, 0.17 / HAM.sagFull), tmat(hammockTex(side), "matte", 0.22, { side: THREE.DoubleSide }));
    this.canvas.position.set(0, ly, lz); this.canvas.castShadow = true; this.canvas.receiveShadow = true; R.add(this.canvas);
    fin(R);
  }
  update(occ: number, t: number, ph: number) {
    this.canvas.scale.y = HAM.sagEmpty + (HAM.sagFull - HAM.sagEmpty) * occ;
    this.root.rotation.x = 0.02 * Math.sin(t * 1.5 + ph) * (1 - 0.5 * occ);
  }
}

// ===================================================================== the FLOWER (shared by the lab stand)
const daisy = (B: THREE.Group, x: number, y: number, z: number, r: number) => {
  const Bq = new Batch(0.36);
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * TAU, g = new THREE.SphereGeometry(r * 0.5, 14, 8); g.scale(1, 0.34, 0.12); g.translate(r * 0.55, 0, (k % 2) * 0.006); g.rotateZ(a); g.translate(x, y, z);
    Bq.add(g, k % 2 ? "#fff6fa" : "#ffffff", "gloss");
  }
  Bq.add(sph(r * 0.34, x, y, z + 0.02, 1, 1, 0.5, 18), NC_PAL.lemon, "gloss");
  for (let k = 0; k < 9; k++) { const a = k * 2.4, rr2 = 0.14 * r * Math.sqrt(k); Bq.add(sph(r * 0.045, x + Math.cos(a) * rr2, y + Math.sin(a) * rr2, z + 0.02 + r * 0.16, 1, 1, 0.6, 6), "#e8a020", "gloss"); }
  Bq.build(B);
};

// ===================================================================== NOSE HQ
export const BREAK_C: V3 = [GATE_R[0], 1.98, WALL + 0.22];
export const LUNCH_T: V3 = [-1.2, 0, -2.32];
export class HqProps {
  root = new THREE.Group();
  private ham: { L: Hammock; R: Hammock } = { L: new Hammock("L", HAMMOCK_L), R: new Hammock("R", HAMMOCK_R) };
  private brk = new THREE.Group(); private stand = new THREE.Group(); private doors: THREE.Group[] = [];
  constructor() {
    const R = this.root, B = new Batch(0.26);
    R.add(this.ham.L.root, this.ham.R.root);
    // ---- the gate boards ----
    for (const s of ["L", "R"] as const) board(R, s, (s === "L" ? GATE_L : GATE_R)[0], GATESIGN_Y, WALL + 0.034);
    // ---- the BREAK sign on two chains from the RIGHT arch's keystone ----
    const [bx, by, bz] = BREAK_C, top = GATE_H + 0.02;
    B.add(rbox(0.12, 0.1, bz - WALL, 0.02).translate(bx, top + 0.04, (WALL + bz) / 2), "#c8923a", "brass");
    for (const s of [-1, 1]) {
      const cx = bx + s * (BREAKBOARD.w / 2 + 0.04);
      for (let k = 0; k < 5; k++) { const y = top - 0.01 - k * ((top - by) / 5); B.add(new THREE.TorusGeometry(0.016, 0.005, 5, 10).rotateY(k % 2 ? Math.PI / 2 : 0).translate(cx, y - 0.016, bz), "#d8c070", "brass"); }
      B.add(rod3([bx, top + 0.01, bz], [cx, top + 0.005, bz], 0.008, 6), "#c8923a", "brass");
      B.add(cylX(0.02, 0.03, cx - s * 0.015, by, bz, 10), "#e2b04a", "brass");
    }
    const K = this.brk; K.position.set(bx, by, bz); R.add(K);
    const Bk = new Batch(0.3); Bk.add(rbox(BREAKBOARD.w, BREAKBOARD.h, 0.03, 0.03), "#6a7080", "gloss"); Bk.build(K);
    const f0 = plane(BREAKBOARD.w - 0.01, BREAKBOARD.h - 0.01, breakTex(false), 0.36, "gloss", 0.5); f0.position.z = 0.0165; K.add(f0);
    const f1 = plane(BREAKBOARD.w - 0.01, BREAKBOARD.h - 0.01, breakTex(true), 0.36, "gloss", 0.5); f1.rotation.x = Math.PI; f1.position.z = -0.0165; K.add(f1);
    // ---- a coat rack + two hard hats (screen-left, by the side wall) ----
    const [rx, rz] = [-2.35, -2.95];
    for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU + 0.4; B.add(rod3([rx, 0.08, rz], [rx + Math.cos(a) * 0.28, 0.0, rz + Math.sin(a) * 0.28], 0.018, 6), "#5a3a22", "paint"); }
    B.add(cylY(0.026, 1.75, rx, 0.9, rz, 10), "#7a4a2a", "paint"); B.add(sph(0.045, rx, 1.79, rz, 1, 1, 1, 12), "#e2b04a", "brass");
    for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU + 0.3; B.add(rod3([rx, 1.6, rz], [rx + Math.cos(a) * 0.17, 1.68, rz + Math.sin(a) * 0.17], 0.012, 6), "#e2b04a", "brass"); }
    for (const [dx, dz, col] of [[0.16, 0.05, NC_PAL.leftCrew], [-0.13, 0.1, NC_PAL.rightCrew]] as [number, number, string][]) {
      B.add(new THREE.SphereGeometry(0.13, 20, 10, 0, TAU, 0, Math.PI / 2).scale(1, 0.85, 1.05).rotateZ(dx > 0 ? -0.35 : 0.35).translate(rx + dx, 1.62, rz + dz), col, "gloss");
      B.add(cylY(0.16, 0.015, rx + dx, 1.6, rz + dz, 22).rotateZ(0), col, "gloss");
    }
    // ---- the tea corner (screen-right): a round table, a kettle, two mugs, a biscuit tin ----
    const [tx, tz] = [2.4, -2.95];
    B.add(cylY(0.3, 0.04, tx, 0.74, tz, 28), "#f4ead8", "gloss"); B.add(cylY(0.03, 0.72, tx, 0.36, tz, 10), "#5a4a5a", "gloss"); B.add(cylY(0.2, 0.03, tx, 0.015, tz, 20), "#5a4a5a", "gloss");
    B.add(sph(0.11, tx - 0.08, 0.86, tz - 0.05, 1, 0.82, 1, 18), "#e0404a", "gloss"); B.add(sph(0.025, tx - 0.08, 0.955, tz - 0.05, 1, 1, 1, 8), INK, "gloss");
    B.add(new THREE.CylinderGeometry(0.014, 0.026, 0.12, 8).rotateZ(-1.0).translate(tx + 0.05, 0.89, tz - 0.05), "#e0404a", "gloss");
    B.add(new THREE.TorusGeometry(0.07, 0.012, 6, 16, Math.PI).translate(tx - 0.08, 0.95, tz - 0.05), INK, "gloss");
    for (const [dx, dz, col] of [[0.14, 0.1, NC_PAL.leftCrew], [0.06, 0.18, NC_PAL.rightCrew]] as [number, number, string][]) { B.add(cylY(0.035, 0.08, tx + dx, 0.8, tz + dz, 14), col, "gloss"); B.add(new THREE.TorusGeometry(0.022, 0.007, 6, 12).translate(tx + dx + 0.04, 0.8, tz + dz), col, "gloss"); }
    B.add(cylY(0.06, 0.1, tx - 0.16, 0.81, tz + 0.14, 18), "#2a7ab8", "gloss");
    // ---- a red toolbox on the floor (screen-left) ----
    const [ox, oz] = [-1.68, -2.25];
    B.add(rbox(0.46, 0.2, 0.22, 0.02).translate(ox, 0.1, oz), "#d8343a", "gloss"); B.add(rbox(0.48, 0.03, 0.24, 0.01).translate(ox, 0.2, oz), "#b8242a", "gloss");
    B.add(new THREE.TorusGeometry(0.09, 0.012, 6, 16, Math.PI).translate(ox, 0.215, oz), "#3a3440", "gloss");
    B.add(rod3([ox + 0.06, 0.22, oz - 0.02], [ox + 0.24, 0.26, oz + 0.08], 0.012, 6), "#9aa0ac", "chrome");
    // ---- THE FLOWER STAND's floor hatch (always there: a brass frame flush with the floor) ----
    const [fx, , fz] = FLOWER_L, hw = 0.27;
    for (const [w, d, x, z] of [[2 * hw + 0.06, 0.03, fx, fz - hw - 0.015], [2 * hw + 0.06, 0.03, fx, fz + hw + 0.015], [0.03, 2 * hw, fx - hw - 0.015, fz], [0.03, 2 * hw, fx + hw + 0.015, fz]] as [number, number, number, number][]) B.add(boxG(w, 0.008, d, x, 0.004, z), "#c8923a", "brass");
    B.build(R);
    const hole = new THREE.Mesh(new THREE.PlaneGeometry(2 * hw, 2 * hw), new THREE.MeshBasicMaterial({ color: "#140c14" })); hole.rotation.x = -Math.PI / 2; hole.position.set(fx, 0.002, fz); R.add(hole);
    for (const s of [-1, 1]) {
      const D = new THREE.Group(); D.position.set(fx + s * hw, 0.004, fz); R.add(D); this.doors.push(D);
      const Bd = new Batch(0.26);
      Bd.add(rbox(hw, 0.012, 2 * hw, 0.004).translate(-s * hw / 2, 0.006, 0), "#a87a4a", "paint");
      for (const z of [-0.15, 0.15]) Bd.add(boxG(hw * 0.8, 0.006, 0.03, -s * hw / 2, 0.014, z), "#c8923a", "brass");
      Bd.build(D);
    }
    // ---- THE LAB STAND + the flower (rises out of the hatch) ----
    const S = this.stand; S.position.set(fx, 0, fz); R.add(S);
    const Bs = new Batch(0.3), by0 = FLOWER_L[1];
    Bs.add(cylY(0.18, 0.05, 0, 0.025, 0, 28), "#3a3440", "gloss"); Bs.add(cylY(0.05, 0.03, 0, 0.06, 0, 16), "#9aa0ac", "chrome");
    Bs.add(cylY(0.014, 0.98, 0, 0.55, -0.13, 10), "#cfd4de", "chrome");
    Bs.add(new THREE.TorusGeometry(0.085, 0.011, 8, 28).rotateX(Math.PI / 2).translate(0, 0.84, 0), "#cfd4de", "chrome");
    Bs.add(rod3([0, 0.84, -0.13], [0, 0.84, -0.085], 0.011, 6), "#cfd4de", "chrome"); Bs.add(cylZ(0.02, 0.04, 0, 0.84, -0.13, 10), "#e2b04a", "brass");
    // the stem (a gentle S curve up to the bloom) + two leaves
    const stem = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.78, 0), new THREE.Vector3(0.015, 0.92, 0.01), new THREE.Vector3(-0.012, 1.06, 0.02), new THREE.Vector3(0, by0 - 0.03, 0.03)]);
    Bs.add(new THREE.TubeGeometry(stem, 20, 0.011, 8, false), "#3a9a4a", "matte");
    for (const s of [-1, 1]) { const g = new THREE.SphereGeometry(0.06, 12, 8); g.scale(1, 0.32, 0.12); g.translate(0.06, 0, 0); g.rotateZ(s > 0 ? 0.5 : Math.PI - 0.5); g.translate(0.005 * s, 0.98 + 0.05 * s, 0.015); Bs.add(g, "#4ab05a", "gloss"); }
    Bs.build(S);
    const bl = new THREE.Group(); S.add(bl); daisy(bl, 0, by0, 0.04, 0.15);
    const beaker = glassMesh(cylY(0.075, 0.2, 0, 0.88, 0, 28).toNonIndexed(), "#d8f0ff", 0.22, 0.55); S.add(beaker);
    const water = glassMesh(cylY(0.068, 0.12, 0, 0.84, 0, 24), "#7ac8ff", 0.35, 0.2); water.renderOrder = 3; S.add(water);
    fin(R);
  }
  update(id: number, t: number) {
    const H = hqAt(id, t), f = t * FPS, lab = inLab(id), shift = inShift(id);
    // hammocks: the LEFT lounger until the hop (283-296); the RIGHT one from the flop (286-300) until he rolls out in the lab (497-)
    const occL = shift ? 1 - H.hop : 0, occR = shift ? H.flop : lab ? 1 - labRightU(f) : 0;
    this.ham.L.update(occL, t, 0); this.ham.R.update(occR, t, 1.7);
    this.brk.rotation.x = -Math.PI * (lab ? 1 : H.brk);
    // the hatch opens 496-500, the stand rises 500-514 with a spring overshoot (lab timeline only)
    const open = lab ? sm((f - 496) / 5) : 0;
    this.doors.forEach((d, i) => { d.rotation.z = (i ? -1 : 1) * Math.PI * open; d.position.y = 0.004 + 0.024 * open; });   // (QA-B fix C1) they swing right over and lie FLAT on the floor
    const r = lab && f >= 500 ? spr((f - 500) / FPS, 6.5, 15) : 0;
    this.stand.visible = r > 0.001; this.stand.position.y = -1.45 * (1 - r);
    this.stand.rotation.z = lab && f >= 500 ? 0.03 * wig((f - 510) / FPS, 14, 0.25) : 0;
  }
}

// ===================================================================== THE BEDROOM
export class BedProps {
  root = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.26), [cx, , cz] = BED_C, hw = BED_W / 2, hd = BED_D / 2, wood = "#b8784a", wdk = "#8a5432";
    // the frame + legs, the mattress
    B.add(rbox(BED_W, 0.2, BED_D + 0.04, 0.03).translate(cx, 0.2, cz), wood, "paint");
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(rbox(0.08, 0.12, 0.08, 0.02).translate(cx + sx * (hw - 0.06), 0.06, cz + sz * (hd - 0.02)), wdk, "paint");
    B.add(rbox(BED_W - 0.06, BED_Y - 0.3, BED_D - 0.02, 0.06).translate(cx, (0.3 + BED_Y) / 2, cz), "#eef0ff", "paint");
    // the headboard (screen-right, at the pillow end) + the footboard
    B.add(rbox(0.08, 1.02, BED_D + 0.08, 0.04).translate(cx + hw + 0.02, 0.51, cz), wood, "paint");
    B.add(new THREE.CylinderGeometry(0.06, 0.06, BED_D + 0.12, 16).rotateX(Math.PI / 2).translate(cx + hw + 0.02, 1.03, cz), wdk, "paint");
    B.add(rbox(0.08, 0.72, BED_D + 0.08, 0.04).translate(cx - hw - 0.02, 0.36, cz), wood, "paint");
    B.add(new THREE.CylinderGeometry(0.055, 0.055, BED_D + 0.12, 16).rotateX(Math.PI / 2).translate(cx - hw - 0.02, 0.73, cz), wdk, "paint");
    for (const s of [-1, 1]) B.add(sph(0.045, cx + hw + 0.02, 1.03, cz + s * (hd + 0.08), 1, 1, 1, 12), "#e2b04a", "brass");
    // the sheet's folded-back top edge (the duvet stops short of the pillow)
    B.add(new THREE.CylinderGeometry(0.05, 0.05, BED_D + 0.02, 16).rotateX(Math.PI / 2).scale(1, 0.75, 1).translate(cx + 0.42, BED_Y + 0.06, cz), "#ffffff", "paint");
    // a bedside table (screen-right) + the LAMP + a glass of water; slippers; a teddy at the foot end
    const [tx, tz] = [cx + hw + 0.4, cz - 0.25];
    B.add(rbox(0.44, 0.5, 0.4, 0.03).translate(tx, 0.25, tz), "#d89a6a", "paint"); B.add(rbox(0.36, 0.14, 0.02, 0.01).translate(tx, 0.32, tz + 0.205), "#c8844a", "paint");
    B.add(sph(0.018, tx, 0.32, tz + 0.222, 1, 1, 1, 8), "#e2b04a", "brass");
    B.add(cylY(0.08, 0.04, tx - 0.06, 0.52, tz - 0.05, 18), "#3a7ab8", "gloss"); B.add(cylY(0.015, 0.3, tx - 0.06, 0.69, tz - 0.05, 8), "#e2b04a", "brass");
    for (const [sx, col] of [[-0.62, "#ff8aa8"], [-0.42, "#ff8aa8"]] as [number, string][]) {
      B.add(rbox(0.11, 0.06, 0.24, 0.03).rotateY(sx < -0.5 ? 0.25 : -0.1).translate(cx + sx, 0.03, cz + hd + 0.42), col, "paint");
      B.add(sph(0.035, cx + sx + 0.01, 0.075, cz + hd + 0.5, 1, 1, 1, 10), "#ffffff", "matte");
    }
    const [ex, ey, ez] = [cx - hw + 0.28, BED_Y + 0.06, cz - 0.3];
    B.add(sph(0.11, ex, ey + 0.1, ez, 1, 1.1, 0.9, 16), "#c8884a", "matte"); B.add(sph(0.09, ex, ey + 0.29, ez + 0.01, 1, 1, 1, 16), "#c8884a", "matte");
    for (const s of [-1, 1]) { B.add(sph(0.035, ex + s * 0.07, ey + 0.36, ez, 1, 1, 0.6, 10), "#c8884a", "matte"); B.add(sph(0.04, ex + s * 0.1, ey + 0.04, ez + 0.07, 1, 0.8, 1.2, 10), "#c8884a", "matte"); B.add(sph(0.035, ex + s * 0.12, ey + 0.15, ez + 0.03, 1, 1.3, 1, 10), "#c8884a", "matte"); }
    B.add(sph(0.04, ex, ey + 0.27, ez + 0.08, 1, 0.8, 0.8, 10), "#f0d8b0", "matte"); B.add(sph(0.014, ex, ey + 0.285, ez + 0.115, 1, 1, 1, 8), INK, "gloss");
    for (const s of [-1, 1]) B.add(sph(0.013, ex + s * 0.035, ey + 0.32, ez + 0.08, 1, 1, 1, 8), INK, "gloss");
    B.add(sph(0.03, ex, ey + 0.21, ez + 0.08, 1.6, 0.8, 0.8, 10), "#e0404a", "gloss");
    B.build(R);
    // the patchwork duvet (a slab + its front drape), the pillow (textured)
    const dvx0 = cx - hw + 0.02, dvx1 = cx + 0.4, dw = dvx1 - dvx0;
    const duv = new THREE.Mesh(rbox(dw, 0.1, BED_D + 0.06, 0.04), tmat(duvetTex(), "matte", 0.22)); duv.position.set((dvx0 + dvx1) / 2, BED_Y + 0.03, cz); duv.castShadow = duv.receiveShadow = true; R.add(duv);
    const drp = new THREE.Mesh(rbox(dw, 0.3, 0.035, 0.015), tmat(duvetTex(), "matte", 0.22)); drp.position.set((dvx0 + dvx1) / 2, BED_Y - 0.13, cz + hd + 0.045); drp.receiveShadow = true; R.add(drp);
    const pil = new THREE.Mesh(rbox(0.5, 0.15, 0.44, 0.07, 4), tmat(pillowTex(), "matte", 0.28)); pil.position.set(PILLOW_L[0], PILLOW_L[1] + 0.005, cz - 0.12); pil.castShadow = pil.receiveShadow = true; R.add(pil);
    // the lamp shade (warm, self-lit) + its halo; the glass of water
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 0.18, 24, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 0.9, 0.55), side: THREE.DoubleSide, toneMapped: false }));
    shade.position.set(tx - 0.06, 0.88, tz - 0.05); R.add(shade);
    const halo = glowSprite("ncp_lamphalo", "rgba(255,214,150,0.55)", "rgba(255,180,100,0.16)"); halo.position.set(tx - 0.06, 0.88, tz - 0.02); halo.scale.set(0.9, 0.9, 1); R.add(halo);
    const gl = glassMesh(cylY(0.035, 0.11, tx + 0.11, 0.555, tz + 0.06, 18), "#d8f0ff", 0.25, 0.6); R.add(gl);
    fin(R);
  }
}

// ===================================================================== THE TILTED NOSE HQ (local to TILT)
export const DECK = { x0: -1.85, x1: 0.45, z0: -3.33, z1: -2.35 };
export class TiltProps {
  root = new THREE.Group();
  private sack = new THREE.Group(); private lunch = new THREE.Group(); private ham: Hammock;
  constructor() {
    const R = this.root, B = new Batch(0.24), Y = CATWALK_Y;
    // ---- the boards, re-hung UPRIGHT: LEFT low (left of the bottom tunnel), RIGHT high (above the top tunnel) ----
    // (QA-B fix B1) bigger boards (letters ~6 %); RIGHT shifted right, clear of the bigger IN plate
    board(R, "L", -2.05, 2.85, WALL + 0.034, 1.3);
    board(R, "R", -0.05, 6.15, WALL + 0.085, 1.25);   // proud of the (tilted) wall rail that ran across it
    // ---- THE TOP CATWALK ----
    const { x0, x1, z0, z1 } = DECK, dx = (x0 + x1) / 2, dz = (z0 + z1) / 2;
    B.add(rbox(x1 - x0, 0.1, z1 - z0, 0.02).translate(dx, Y - 0.05, dz), "#7a8090", "gloss");
    for (let k = 0; k < 9; k++) B.add(boxG(0.02, 0.006, z1 - z0 - 0.06, x0 + 0.13 + k * ((x1 - x0 - 0.26) / 8), Y + 0.003, dz), "#5a606c", "gloss");
    B.add(rbox(x1 - x0, 0.05, 0.05, 0.01).translate(dx, Y - 0.16, z0 + 0.03), "#5a606c", "gloss");
    B.add(rod3([x0 + 0.12, Y - 0.75, WALL + 0.02], [x0 + 0.12, Y - 0.1, z1 - 0.1], 0.03, 8), "#5a606c", "gloss");
    for (const z of [z0 + 0.07, z1 - 0.07]) B.add(cylY(0.022, 0.92, x0 + 0.04, Y + 0.46, z, 8), "#e2b04a", "brass");
    B.add(rod3([x0 + 0.04, Y + 0.9, z0 + 0.07], [x0 + 0.04, Y + 0.9, z1 - 0.07], 0.022, 8), "#e2b04a", "brass");
    B.add(rod3([x0 + 0.04, Y + 0.5, z0 + 0.07], [x0 + 0.04, Y + 0.5, z1 - 0.07], 0.016, 8), "#e2b04a", "brass");
    // ---- THE LADDER (beside the deck's right end) ----
    const [lx, , lz] = LADDER_T, top = Y + 0.65;
    for (const s of [-1, 1]) B.add(cylY(0.025, top, lx + s * 0.21, top / 2, lz, 10), "#c8a878", "paint");
    for (let y = 0.28; y < top - 0.05; y += 0.28) B.add(cylX(0.018, 0.42, lx, y, lz, 8), "#b89868", "paint");
    for (const s of [-1, 1]) B.add(rod3([lx + s * 0.21, Y - 0.02, lz], [x1 - 0.02, Y - 0.04, lz], 0.014, 6), "#5a606c", "gloss");
    // ---- the hook under the deck for the tipped hammock + the bottom hammock's hooks ----
    const [hx, , hz] = HANG_T;
    B.add(cylY(0.02, 0.06, hx, Y - 0.13, hz, 8), "#c8923a", "brass"); B.add(new THREE.TorusGeometry(0.03, 0.009, 6, 14).translate(hx, Y - 0.19, hz), "#e2b04a", "brass");
    // ---- things that FELL to the new floor: the coat rack, mugs, a kettle, hard hats ----
    B.add(cylX(0.026, 1.6, -2.15, 0.026, -3.2, 10), "#7a4a2a", "paint"); B.add(sph(0.045, -1.33, 0.045, -3.2, 1, 1, 1, 12), "#e2b04a", "brass");
    for (let k = 0; k < 3; k++) B.add(rod3([-2.92, 0.03, -3.2], [-2.98, 0.03 + 0.25 * Math.cos(k * 2.1), -3.2 + 0.25 * Math.sin(k * 2.1)], 0.018, 6), "#5a3a22", "paint");
    for (const [x, z, col, a] of [[-0.55, -3.05, NC_PAL.leftCrew, 0.4], [-0.95, -2.95, NC_PAL.rightCrew, -0.8]] as [number, number, string, number][]) {
      B.add(cylX(0.035, 0.08, 0, 0, 0, 14).rotateY(a).translate(x, 0.035, z), col, "gloss");
    }
    B.add(sph(0.1, -2.55, 0.085, -2.75, 1, 0.82, 1, 16).rotateX(0).translate(0, 0, 0), "#e0404a", "gloss");
    for (const [x, z, col] of [[-2.4, -2.35, NC_PAL.rightCrew], [-0.25, -2.4, NC_PAL.leftCrew]] as [number, number, string][]) {
      B.add(new THREE.SphereGeometry(0.13, 20, 10, 0, TAU, 0, Math.PI / 2).scale(1, 0.85, 1.05).rotateZ(1.2).translate(x, 0.12, z), col, "gloss");
    }
    B.build(R);
    // ---- the bottom hammock, re-hung level under the bottom tunnel ----
    this.ham = new Hammock("L", [-0.5, 1.55, -3.15]); R.add(this.ham.root);
    // ---- THE TIPPED top hammock: a canvas sack hanging from the deck's underside (behind the dangling worker's card) ----
    const S = this.sack; S.position.set(hx, Y - 0.2, hz); R.add(S);
    const len = 1.3, nu = 18, nv = 8, pos: number[] = [], uv: number[] = [], idx: number[] = [];
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const u = i / nu, v = j / nv, q = (v - 0.5) * 2, w = 0.21 * (0.75 + 0.25 * Math.sin(Math.PI * u));
      pos.push(q * w, -0.12 - u * len, -0.03 - 0.13 * (1 - q * q) * Math.sin(Math.PI * Math.min(1, u * 1.2))); uv.push(u * 2.4, v);
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); sg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); sg.setIndex(idx); sg.computeVertexNormals();
    const sm2 = new THREE.Mesh(sg, tmat(hammockTex("R"), "matte", 0.22, { side: THREE.DoubleSide })); sm2.castShadow = true; S.add(sm2);
    const Bh = new Batch(0.26);
    Bh.add(cylX(0.02, 0.5, 0, -0.12, -0.03, 10), "#a8683a", "paint"); Bh.add(cylX(0.02, 0.5, 0, -0.12 - len, -0.03, 10), "#a8683a", "paint");
    for (const s of [-1, 1]) { Bh.add(rod3([s * 0.24, -0.12, -0.03], [0, 0.0, 0], 0.007, 6), "#e8dcc0", "matte"); Bh.add(rod3([s * 0.24, -0.12 - len, -0.03], [s * 0.2, -0.32 - len, -0.02], 0.007, 6), "#e8dcc0", "matte"); }
    Bh.build(S);
    // ---- the bottom worker's lunchbox by the OUT clock ----
    const Lb = this.lunch; Lb.position.set(...LUNCH_T); R.add(Lb);
    const Bl = new Batch(0.3);
    Bl.add(rbox(0.28, 0.17, 0.16, 0.03).translate(0, 0.085, 0), NC_PAL.leftCrew, "gloss"); Bl.add(rbox(0.29, 0.04, 0.17, 0.015).translate(0, 0.17, 0), NC_PAL.leftCrewDk, "gloss");
    Bl.add(new THREE.TorusGeometry(0.06, 0.01, 6, 14, Math.PI).translate(0, 0.19, 0), "#3a3440", "gloss"); Bl.add(boxG(0.04, 0.03, 0.01, 0, 0.13, 0.085), "#e2b04a", "brass");
    Bl.build(Lb);
    noInk([]); fin(R);
    void PUNCH_T; void hazardTex;
  }
  update(id: number, t: number) {
    const T = tiltAt(id, t), f = t * FPS;
    this.lunch.visible = f < 686;
    this.ham.update(0, t, 0.4);
    // the sack holds still while he dangles; it swings once he scrambles out (702-713), then settles
    this.sack.rotation.z = f >= 704 ? 0.12 * wig((f - 704) / FPS, 6, 0.6) : 0.015 * Math.sin(t * 1.3);
    this.sack.rotation.x = 0.02 * T.wake * Math.sin(t * 9) * (1 - T.climb);
  }
}

// ===================================================================== THE STREET (local to STREET)
const leafTex = () => ctex("ncp_leaf", 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128); g.translate(64, 64);
  g.beginPath(); g.moveTo(0, -54); g.bezierCurveTo(34, -40, 46, -4, 30, 22); g.bezierCurveTo(20, 40, 6, 50, 0, 58); g.bezierCurveTo(-6, 50, -20, 40, -30, 22); g.bezierCurveTo(-46, -4, -34, -40, 0, -54); g.closePath();
  const gr = g.createLinearGradient(-40, -50, 40, 50); gr.addColorStop(0, "#ffc83a"); gr.addColorStop(1, "#e8782a"); g.fillStyle = gr; g.fill();
  g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = "#a8481a"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -44); g.lineTo(0, 56); for (const s of [-1, 1]) for (const y of [-20, 4, 26]) { g.moveTo(0, y + 10); g.lineTo(s * 22, y - 6); } g.stroke();
});
export class StreetProps {
  root = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.26);
    // a bench (screen-right, on the pavement, facing the camera)
    const [bx, bz] = [1.95, -1.95];
    for (let k = 0; k < 3; k++) B.add(rbox(1.3, 0.04, 0.1, 0.015).translate(bx, 0.45, bz - 0.12 + k * 0.12), "#c8844a", "paint");
    for (let k = 0; k < 2; k++) B.add(rbox(1.3, 0.1, 0.035, 0.015).rotateX(-0.15).translate(bx, 0.62 + k * 0.14, bz - 0.21 - k * 0.02), "#c8844a", "paint");
    for (const s of [-1, 1]) { B.add(rbox(0.05, 0.45, 0.4, 0.015).translate(bx + s * 0.56, 0.225, bz), "#2f5a40", "gloss"); B.add(rbox(0.05, 0.4, 0.05, 0.015).translate(bx + s * 0.56, 0.62, bz - 0.22), "#2f5a40", "gloss"); }
    // two flower tubs either side, in front of the kerb
    for (const [fx, fz, k] of [[-1.45, -2.15, 0], [1.25, -2.2, 1]] as [number, number, number][]) {
      B.add(cylY(0.24, 0.36, fx, 0.18, fz, 24, 0.19), "#c8704a", "paint"); B.add(new THREE.TorusGeometry(0.235, 0.025, 8, 28).rotateX(Math.PI / 2).translate(fx, 0.36, fz), "#b8603a", "paint");
      B.add(cylY(0.22, 0.03, fx, 0.355, fz, 22), "#5a3a2a", "matte");
      for (let j = 0; j < 8; j++) { const a = (j / 8) * TAU + k, r = j ? 0.13 : 0; B.add(sph(0.07, fx + r * Math.cos(a), 0.43 + (j ? 0 : 0.06), fz + r * Math.sin(a), 1, 0.9, 1, 10), "#4a9a50", "matte"); B.add(sph(0.038, fx + r * Math.cos(a), 0.5 + (j ? 0 : 0.06), fz + r * Math.sin(a), 1, 1, 1, 8), ["#ffd23a", "#ff6aa8", "#ffffff", "#b88aff"][(j + k) % 4], "gloss"); }
    }
    // a lamp post (screen-left, by the kerb) + a generic bicycle leaning on it
    const [px, pz] = [-2.05, -2.15];
    B.add(cylY(0.13, 0.3, px, 0.15, pz, 16, 0.1), "#2f5a40", "gloss"); B.add(cylY(0.055, 2.75, px, 1.67, pz, 12, 0.045), "#2f5a40", "gloss");
    B.add(cylY(0.09, 0.06, px, 3.05, pz, 14), "#1f3e2c", "gloss"); B.add(cylY(0.16, 0.05, px, 3.47, pz, 4, 0.1).rotateY(0), "#1f3e2c", "gloss");
    B.add(rod3([px - 0.3, 2.65, pz], [px + 0.3, 2.65, pz], 0.022, 8), "#1f3e2c", "gloss");
    B.build(R);
    const lan = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.08, 0.36, 4, 1, false), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 0.95, 0.7), toneMapped: false })); lan.position.set(px, 3.26, pz); lan.rotation.y = Math.PI / 4; R.add(lan);
    const Bb = new Batch(0.26), bx2 = px + 0.18, wz0 = pz + 0.05, wz1 = pz + 0.95, wr = 0.3;
    for (const wz of [wz0, wz1]) { Bb.add(new THREE.TorusGeometry(wr, 0.022, 8, 36).rotateY(Math.PI / 2).translate(bx2, wr + 0.02, wz), "#2a2630", "rubber"); Bb.add(cylX(0.03, 0.05, bx2, wr + 0.02, wz, 10), "#cfd4de", "chrome"); }
    const pc: V3 = [bx2, wr + 0.08, (wz0 + wz1) / 2 + 0.05], seat: V3 = [bx2, 0.82, wz0 + 0.32], head: V3 = [bx2, 0.88, wz1 - 0.12];
    for (const [a, b] of [[[bx2, wr + 0.02, wz0], pc], [pc, seat], [seat, [bx2, wr + 0.02, wz0]], [pc, head], [seat, head], [head, [bx2, wr + 0.02, wz1]]] as [V3, V3][]) Bb.add(rod3(a, b, 0.02, 8), "#2aa8a0", "gloss");
    Bb.add(rbox(0.06, 0.03, 0.18, 0.012).translate(bx2, 0.85, seat[2]), "#2a2630", "paint");
    Bb.add(rod3([bx2 - 0.2, 0.95, head[2]], [bx2 + 0.2, 0.95, head[2]], 0.016, 8), "#9aa0aa", "chrome"); Bb.add(rod3(head, [bx2, 0.95, head[2]], 0.016, 8), "#9aa0aa", "chrome");
    Bb.add(cylY(0.09, 0.08, bx2, 0.97, head[2] + 0.12, 14), "#c8844a", "paint");
    // the café table + two chairs across the road (screen-right, in front of the houses)
    const [cx, cz] = [2.35, -5.35];
    Bb.add(cylY(0.32, 0.04, cx, 0.72, cz, 28), "#f4ead8", "gloss"); Bb.add(cylY(0.03, 0.7, cx, 0.36, cz, 10), "#3a3a4a", "gloss"); Bb.add(cylY(0.18, 0.03, cx, 0.015, cz, 20), "#3a3a4a", "gloss");
    for (const [dx, dz, yaw] of [[-0.48, 0.1, Math.PI / 2], [0.42, 0.2, -Math.PI / 2]] as [number, number, number][]) {
      const chx = cx + dx, chz = cz + dz;
      Bb.add(cylY(0.17, 0.035, chx, 0.46, chz, 20), "#ff8aa8", "gloss");
      for (const [lx2, lz2] of [[-0.11, -0.11], [0.11, -0.11], [-0.11, 0.11], [0.11, 0.11]]) Bb.add(cylY(0.014, 0.45, chx + lx2, 0.225, chz + lz2, 6), "#3a3a4a", "gloss");
      Bb.add(rbox(0.3, 0.3, 0.03, 0.08).rotateY(yaw).translate(chx + 0.15 * Math.sin(yaw + Math.PI), 0.68, chz + 0.15 * Math.cos(yaw + Math.PI)), "#ff8aa8", "gloss");
    }
    Bb.add(sph(0.075, cx - 0.06, 0.8, cz, 1, 0.85, 1, 16), "#7ac8e8", "gloss");
    for (const [dx, dz] of [[0.14, 0.12], [0.1, -0.15]]) Bb.add(cylY(0.03, 0.045, cx + dx, 0.765, cz + dz, 12, 0.025), "#ffffff", "gloss");
    Bb.build(R);
    // flat leaves on the pavement (3 mm+ up, never coplanar) + a little pile by the kerb
    const lt = leafTex(), lm = tmat(lt, "matte", 0.3, { alphaTest: 0.5, side: THREE.DoubleSide });
    const spots: [number, number, number][] = [];
    for (let k = 0; k < 16; k++) { const a = k * 2.399, r = 0.5 + 0.9 * ((k * 0.618) % 1); spots.push([Math.cos(a) * r * 1.6, -1.6 + Math.sin(a) * r * 0.5, k]); }
    for (let k = 0; k < 18; k++) spots.push([0.55 + 0.35 * Math.cos(k * 1.7) * ((k * 0.37) % 1), KERB_PILE_Z + 0.15 * Math.sin(k * 2.3), 100 + k]);
    for (const [x, z, k] of spots) {
      if (Math.abs(x) < 0.45 && z > -1.6) continue;   // keep BEAN's feet clear
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.11), lm); m.rotation.set(-Math.PI / 2, 0, k * 1.3); m.position.set(x, 0.003 + 0.0015 * (k % 5), z); m.receiveShadow = true; R.add(m);
    }
    R.traverse((o) => { o.frustumCulled = false; if ((o as THREE.Mesh).isMesh && o !== lan) { o.castShadow = true; o.receiveShadow = true; } });
  }
}
void BED_D; void GATE_W; void BED_Y; void cylZ; void noInk;
