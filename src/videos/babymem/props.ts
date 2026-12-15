// OWNER: agent b (interior / props + overlays). The PROPS (dressing) of "Baby Memory", pure functions of (id, t). BUILT (agent b).
//   THE GARDEN (1, 5; loop-safe: everything still except two butterflies on cyc() paths, low over the border, clear of every face, the
//     polaroid, the "?" puff and FOLLOW): a green watering can (a short chunky spout, no hose), two terracotta flower pots, a stone bird bath
//     far back screen-right, a little garden bench far screen-left (behind the shrug row's spot, no one sits), daisy + clover tufts.
//   MEMORY LANE (2): a little wooden bench beyond AGE 3 on the path's right (clear of the sign + the cake bubble), round flower tubs, flat
//     stepping stones on the path, a short picket fence far down on the right, a few extra lavender clumps; nothing taller than 0.6 m in
//     the glide corridor (the path's right half).
//   THE NURSERY (3): a white wooden CRIB (CRIB_C) with a soft blanket + pillow, a STAR MOBILE over it (five stars on SHORT threads from a ring,
//     slowly turning), a low white shelf with a round plush bear + bunny (no faces), a pastel toy chest, a big soft round cream rug under the
//     playmat, framed pictures (no words).
//   THE MEMORY LIBRARY (4): two traffic cones by the UC sign, spare folder stacks + book stacks (plain covers) in the back corners, a little
//     ladder LEANING on the right unit's side, two potted round plants, a round reading armchair + a pouf + a side table front-right, STAR
//     BUNTING (star pennants, no string) along the top of the back wall.
//   Every piece that would show in THE WATERMARK CORNER of its shot's cameras is dropped (sets_layout inWatermarkOf).
// Rules: nothing pops; NO words anywhere; nothing in the watermark corner; nothing long + rounded near anyone (no hoses).
import * as THREE from "three";
import { SHOTS, GARDEN, LANE, NURSERY, LIBRARY, V3, Place, BM_PAL, FPS, CRIB_C, MAT_C, NU_BACK_Z, NU_X0, NU_CEIL, LB_BACK_Z, SHELF_X, SHELF_W, SHELF_Z, SHELF_D, cyc, hash2 } from "./story";
import { Batch, tmat, cylY, sph, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { frameArtTex, drawStar } from "./body_bmtex";
import { inWatermarkOf } from "./sets_layout";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const T = (g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z); return g;
};
const rb = (w: number, h: number, d: number, r: number, x = 0, y = 0, z = 0, ry = 0) => T(rbox(w, h, d, r), x, y, z, 0, ry, 0);
const SHOT_OF: Record<Place, number[]> = { garden: [1, 5], lane: [2], nursery: [3], library: [4] };
const OFF: Record<Place, V3> = { garden: GARDEN, lane: LANE, nursery: NURSERY, library: LIBRARY };
/** false when a piece (local centre + radius) would show in the watermark corner of its place's cameras */
const keep = (p: Place, x: number, y: number, z: number, r: number) => !inWatermarkOf(SHOT_OF[p], new THREE.Vector3(OFF[p][0] + x, OFF[p][1] + y, OFF[p][2] + z), r);
const butterflyTex = (k: number) => ctex(`bm_bfly${k}`, 128, 128, (g) => {
  const col = k ? "#ff9ad0" : "#ffd23a";
  g.lineWidth = 5; g.strokeStyle = BM_PAL.ink; g.fillStyle = col;
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(64 + s * 26, 50, 26, 30, s * 0.4, 0, Math.PI * 2); g.fill(); g.stroke(); g.beginPath(); g.ellipse(64 + s * 20, 88, 16, 18, -s * 0.3, 0, Math.PI * 2); g.fill(); g.stroke(); }
  g.fillStyle = BM_PAL.ink; g.beginPath(); g.ellipse(64, 68, 6, 26, 0, 0, Math.PI * 2); g.fill();
});
const STAR_COLS = ["#ffd23a", "#ff9ab8", "#7ad0e8", "#8ae07a", "#c8a0ff"];
const starTex = (k: number) => ctex(`bm_star${k % 5}`, 128, 128, (g) => drawStar(g, 64, 66, 54, STAR_COLS[k % 5]));

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { garden: new THREE.Group(), lane: new THREE.Group(), nursery: new THREE.Group(), library: new THREE.Group() };
  private flies: { g: THREE.Group; wings: THREE.Mesh[]; c: V3; k: number }[] = [];
  private mobile = new THREE.Group();
  constructor() {
    const g = this.groups;
    this.root.add(g.garden, g.lane, g.nursery, g.library);
    g.garden.position.set(...GARDEN); g.lane.position.set(...LANE); g.nursery.position.set(...NURSERY); g.library.position.set(...LIBRARY);
    this.buildGarden(g.garden);
    this.buildLane(g.lane);
    this.buildNursery(g.nursery);
    this.buildLibrary(g.library);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= THE GARDEN =======================
  private buildGarden(gr: THREE.Group) {
    const B = new Batch(0.26);
    // the watering can (by the border, screen-right of BEAN; a short chunky spout)
    if (keep("garden", 0.8, 0.15, -1.05, 0.3)) {
      const x = 0.8, z = -1.05;
      B.add(cylY(0.13, 0.24, x, 0.12, z, 20), "#4ab86a", "gloss"); B.add(cylY(0.135, 0.03, x, 0.245, z, 20), "#3a9a58", "gloss");
      B.add(rod3([x + 0.11, 0.1, z], [x + 0.25, 0.26, z], 0.035, 10, 0.045), "#4ab86a", "gloss"); B.add(cylY(0.055, 0.04, x + 0.26, 0.28, z, 12), "#3a9a58", "gloss");
      B.add(T(new THREE.TorusGeometry(0.09, 0.022, 8, 20, Math.PI), x - 0.02, 0.25, z), "#3a9a58", "gloss");
    }
    // two flower pots with round flower puffs
    const pot = (x: number, z: number, s: number, col: string) => {
      B.add(cylY(0.13 * s, 0.24 * s, x, 0.12 * s, z, 18, 0.1 * s), "#d8784a", "matte"); B.add(cylY(0.145 * s, 0.05 * s, x, 0.235 * s, z, 18), "#c8683a", "matte");
      B.add(sph(0.12 * s, x, 0.3 * s, z, 1.2, 0.8, 1.2, 12), BM_PAL.hedge, "matte");
      for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; B.add(sph(0.045 * s, x + Math.cos(a) * 0.08 * s, 0.38 * s, z + Math.sin(a) * 0.08 * s, 1, 1, 1, 8), col, "paint"); }
    };
    if (keep("garden", -0.85, 0.2, -1.15, 0.3)) pot(-0.85, -1.15, 1, BM_PAL.flowerB);
    if (keep("garden", 1.25, 0.2, -1.2, 0.3)) pot(1.25, -1.2, 1.15, BM_PAL.flowerC);
    // the bird bath (far back screen-right)
    if (keep("garden", 2.4, 0.5, -2.1, 0.5)) {
      B.add(cylY(0.22, 0.06, 2.4, 0.03, -2.1, 18), "#c8c4bc", "matte"); B.add(cylY(0.07, 0.6, 2.4, 0.33, -2.1, 14, 0.09), "#d8d4cc", "matte");
      B.add(cylY(0.3, 0.1, 2.4, 0.66, -2.1, 22, 0.2), "#d8d4cc", "matte"); B.add(cylY(0.25, 0.012, 2.4, 0.71, -2.1, 22), "#9ad0f0", "gloss");
    }
    // a little bench far screen-left
    if (keep("garden", -3.6, 0.4, -1.2, 0.7)) {
      B.add(rb(1.1, 0.06, 0.38, 0.02, -3.6, 0.42, -1.2), BM_PAL.signWood, "matte"); B.add(rb(1.1, 0.2, 0.05, 0.02, -3.6, 0.66, -1.38), BM_PAL.signWood, "matte");
      for (const dx of [-0.45, 0.45]) { B.add(rb(0.06, 0.42, 0.32, 0.015, -3.6 + dx, 0.21, -1.2), BM_PAL.signWoodDk, "matte"); B.add(rb(0.05, 0.3, 0.05, 0.015, -3.6 + dx, 0.6, -1.38), BM_PAL.signWoodDk, "matte"); }
    }
    // daisies + clover tufts (clear of every sole)
    const soles: [number, number][] = [[0, 0.1], [-1.1, 0.1], [-1.85, 0.1], [-2.6, 0.1]];
    for (let i = 0; i < 46; i++) {
      const x = -3.6 + 6.2 * hash2(i, 1), z = -1.15 + 3.6 * hash2(i, 2);
      if (soles.some(([sx, sz]) => Math.hypot(x - sx, z - sz) < 0.5)) continue;
      if (hash2(i, 3) < 0.55) { for (let p = 0; p < 5; p++) { const a = (p / 5) * Math.PI * 2; B.add(sph(0.018, x + Math.cos(a) * 0.022, 0.025, z + Math.sin(a) * 0.022, 1, 0.4, 1, 6), "#ffffff", "matte"); } B.add(sph(0.014, x, 0.03, z, 1, 0.6, 1, 6), "#ffd23a", "matte"); }
      else for (let p = 0; p < 3; p++) { const a = (p / 3) * Math.PI * 2 + i; B.add(sph(0.022, x + Math.cos(a) * 0.022, 0.02, z + Math.sin(a) * 0.022, 1, 0.35, 1, 6), BM_PAL.lawnDk, "matte"); }
    }
    B.build(gr);
    // butterflies (loop-safe cyc paths, low over the border, screen-right + far screen-left)
    ([[1.15, 0.62, -1.45, 0], [-1.9, 0.7, -1.6, 1]] as [number, number, number, number][]).forEach(([x, y, z, k]) => {
      const g = new THREE.Group(); gr.add(g);
      const mat = tmat(butterflyTex(k), "paint", 0.35, { side: THREE.DoubleSide, alphaTest: 0.5 });
      const wings: THREE.Mesh[] = [];
      for (const s of [-1, 1]) {
        const geo = new THREE.PlaneGeometry(0.06, 0.12); geo.translate(s * 0.03, 0, 0);
        const uv = geo.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setX(i, s < 0 ? uv.getX(i) * 0.5 : 0.5 + uv.getX(i) * 0.5);
        const m = new THREE.Mesh(geo, mat); m.layers.set(NOINK); g.add(m); wings.push(m);
      }
      this.flies.push({ g, wings, c: [x, y, z], k });
    });
  }

  // ======================= MEMORY LANE =======================
  private buildLane(l: THREE.Group) {
    const B = new Batch(0.26);
    // the bench beyond AGE 3 (path's right, facing the path)
    const by = -Math.PI / 2 + 0.2, bx = 1.2, bz = -7.7;
    B.add(rb(1.0, 0.06, 0.36, 0.02, bx, 0.42, bz, by), BM_PAL.signWood, "matte");
    B.add(rb(1.0, 0.2, 0.05, 0.02, bx + 0.17 * Math.cos(0.2), 0.66, bz + 0.17 * Math.sin(0.2), by), BM_PAL.signWood, "matte");
    for (const d of [-0.42, 0.42]) B.add(rb(0.06, 0.42, 0.32, 0.015, bx - d * Math.sin(0.2), 0.21, bz + d * Math.cos(0.2), by), BM_PAL.signWoodDk, "matte");
    // flower tubs
    const tub = (x: number, z: number, col: string) => {
      B.add(cylY(0.2, 0.26, x, 0.13, z, 20, 0.16), "#c8784a", "matte"); B.add(cylY(0.21, 0.04, x, 0.26, z, 20), "#a85a2a", "matte");
      B.add(sph(0.18, x, 0.3, z, 1.15, 0.7, 1.15, 12), BM_PAL.hedge, "matte");
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; B.add(sph(0.05, x + Math.cos(a) * 0.12, 0.4, z + Math.sin(a) * 0.12, 1, 1, 1, 8), col, "paint"); }
    };
    tub(1.15, -2.6, BM_PAL.flowerA); tub(1.2, -5.2, BM_PAL.flowerD); tub(-1.35, -8.6, BM_PAL.flowerB);
    // stepping stones on the path (just above the gravel)
    for (let i = 0; i < 7; i++) { const z = 2.6 - 1.75 * i, x = 0.15 + 0.12 * Math.sin(i * 1.7); B.add(T(new THREE.CylinderGeometry(0.17 + 0.03 * hash2(i, 5), 0.18 + 0.03 * hash2(i, 5), 0.025, 9), x, 0.018, z, 0, hash2(i, 6) * 3, 0).scale(1, 1, 1), "#f0e2c8", "matte"); }
    // a short picket fence far down on the right
    for (let i = 0; i < 12; i++) B.add(rb(0.07, 0.5, 0.03, 0.015, 1.55, 0.25, -8.6 - 0.28 * i), "#f4ece0", "matte");
    for (const y of [0.15, 0.38]) B.add(rb(0.03, 0.05, 3.3, 0.01, 1.55, y, -10.15), "#e8dcc8", "matte");
    // extra lavender clumps far down
    for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1, x = s * (1.05 + 0.25 * hash2(i, 7)), z = -7.2 - 0.6 * i; B.add(sph(0.22, x, 0.18, z, 1, 0.9, 1, 10), BM_PAL.lavender, "matte"); }
    B.build(l);
  }

  // ======================= THE NURSERY =======================
  private buildNursery(n: THREE.Group) {
    const B = new Batch(0.28);
    // the big soft round rug under the playmat
    B.add(cylY(1.25, 0.008, MAT_C[0], 0.004, MAT_C[2], 48), "#ffe2d0", "matte");
    // THE CRIB (back-left)
    const cx = CRIB_C[0], cz = CRIB_C[2], W = 1.2, D = 0.7, H = 0.9;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { B.add(rb(0.07, H, 0.07, 0.02, cx + (sx * W) / 2, H / 2, cz + (sz * D) / 2), BM_PAL.crib, "paint"); B.add(sph(0.045, cx + (sx * W) / 2, H + 0.03, cz + (sz * D) / 2, 1, 1, 1, 10), BM_PAL.crib, "paint"); }
    for (const sz of [-1, 1]) for (const y of [0.32, H - 0.05]) B.add(rb(W, 0.05, 0.05, 0.02, cx, y, cz + (sz * D) / 2), BM_PAL.crib, "paint");
    for (const sx of [-1, 1]) for (const y of [0.32, H - 0.05]) B.add(rb(0.05, 0.05, D, 0.02, cx + (sx * W) / 2, y, cz), BM_PAL.crib, "paint");
    for (let i = 1; i < 9; i++) for (const sz of [-1, 1]) B.add(rb(0.03, H - 0.37, 0.03, 0.01, cx - W / 2 + (i * W) / 9, (0.32 + H - 0.05) / 2, cz + (sz * D) / 2), BM_PAL.crib, "paint");
    B.add(rb(W - 0.06, 0.12, D - 0.06, 0.04, cx, 0.4, cz), "#d8ecff", "matte");                                         // the mattress
    B.add(rb(0.4, 0.08, 0.28, 0.04, cx - 0.35, 0.5, cz), "#ffffff", "matte");                                          // the pillow
    B.add(rb(0.6, 0.06, D - 0.1, 0.03, cx + 0.2, 0.49, cz), "#ffc8dc", "matte");                                       // the blanket
    // the low white shelf + a plush bear + bunny (round, no faces)
    const shx = -0.95, shz = NU_BACK_Z + 0.2;
    B.add(rb(0.95, 0.62, 0.32, 0.03, shx, 0.31, shz), "#fffaf2", "paint");
    B.add(rb(0.85, 0.24, 0.02, 0.01, shx, 0.18, shz + 0.16), "#f0e4d4", "paint");
    B.add(sph(0.13, shx - 0.22, 0.74, shz, 1, 0.95, 0.9, 14), "#c8844a", "matte"); B.add(sph(0.1, shx - 0.22, 0.94, shz, 1, 1, 1, 14), "#c8844a", "matte");
    for (const s of [-1, 1]) B.add(sph(0.045, shx - 0.22 + s * 0.08, 1.03, shz, 1, 1, 0.6, 10), "#a8643a", "matte");
    B.add(sph(0.035, shx - 0.22, 0.92, shz + 0.09, 1.2, 0.9, 0.7, 10), "#ffe0c0", "matte");
    B.add(sph(0.12, shx + 0.22, 0.73, shz, 1, 0.95, 0.9, 14), "#f8f4ff", "matte"); B.add(sph(0.09, shx + 0.22, 0.91, shz, 1, 1, 1, 14), "#f8f4ff", "matte");
    for (const s of [-1, 1]) B.add(sph(0.03, shx + 0.22 + s * 0.04, 1.04, shz, 1, 2.4, 0.7, 10), "#ffd8e8", "matte");
    // the pastel toy chest (left of the mat) + a star on its front
    B.add(rb(0.62, 0.38, 0.4, 0.04, -1.62, 0.19, -1.2, 0.25), "#ffc8a8", "paint"); B.add(rb(0.66, 0.07, 0.44, 0.03, -1.62, 0.41, -1.2, 0.25), "#ff9a8a", "paint");
    B.build(n);
    const cs = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.16), tmat(starTex(0), "paint", 0.3, { alphaTest: 0.5 }));
    cs.position.set(-1.62 + 0.205 * Math.sin(0.25), 0.2, -1.2 + 0.205 * Math.cos(0.25)); cs.rotation.y = 0.25; n.add(cs);
    // framed pictures (no words)
    ([[-0.95, 1.2, 0], [-2.0, 1.45, 2]] as [number, number, number][]).forEach(([x, y, k]) => {
      if (!keep("nursery", x, y, NU_BACK_Z + 0.03, 0.25)) return;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.4), tmat(frameArtTex(k), "paint", 0.3)); m.position.set(x, y, NU_BACK_Z + 0.03); n.add(m);
    });
    if (keep("nursery", NU_X0 + 0.03, 1.4, -0.6, 0.25)) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.4), tmat(frameArtTex(1), "paint", 0.3)); m.position.set(NU_X0 + 0.03, 1.4, -0.6); m.rotation.y = Math.PI / 2; n.add(m); }
    // THE STAR MOBILE over the crib (a ring, five stars on short threads, slowly turning; one short cord to a ceiling hook)
    const my = 2.25;
    this.mobile.position.set(cx + 0.1, my, cz); n.add(this.mobile);
    const MB = new Batch(0.3);
    MB.add(T(new THREE.TorusGeometry(0.2, 0.012, 8, 32), 0, 0, 0, Math.PI / 2), "#ffffff", "paint");
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; MB.add(rod3([Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2], [0, 0.22, 0], 0.004, 4), "#d8ccb0", "matte"); }
    MB.add(sph(0.025, 0, 0.23, 0, 1, 1, 1, 8), "#ffffff", "paint");
    MB.add(rod3([0, 0.23, 0], [0, NU_CEIL - my, 0], 0.006, 4), "#d8ccb0", "matte");
    MB.add(cylY(0.05, 0.02, 0, NU_CEIL - my - 0.01, 0, 12), "#ffffff", "paint");
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2, x = Math.cos(a) * 0.2, z = Math.sin(a) * 0.2; MB.add(rod3([x, 0, z], [x, -0.12, z], 0.003, 4), "#d8ccb0", "matte"); }
    MB.build(this.mobile);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2, m = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.11), tmat(starTex(k), "paint", 0.35, { side: THREE.DoubleSide, alphaTest: 0.5 }));
      m.position.set(Math.cos(a) * 0.2, -0.17, Math.sin(a) * 0.2); this.mobile.add(m);
    }
  }

  // ======================= THE MEMORY LIBRARY =======================
  private buildLibrary(b: THREE.Group) {
    const B = new Batch(0.28);
    // two traffic cones by the UC sign
    const cone = (x: number, z: number) => {
      B.add(rb(0.34, 0.04, 0.34, 0.015, x, 0.02, z), "#ff6a2a", "paint");
      B.add(cylY(0.13, 0.44, x, 0.26, z, 18, 0.03), "#ff7a2a", "gloss");
      B.add(cylY(0.105, 0.07, x, 0.2, z, 18, 0.085), "#ffffff", "gloss"); B.add(cylY(0.07, 0.06, x, 0.34, z, 18, 0.055), "#ffffff", "gloss");
    };
    cone(-1.15, 1.35); cone(-0.82, 1.62);
    // folder stacks + book stacks (back corners)
    const FC = [BM_PAL.folderA, BM_PAL.folderB, BM_PAL.folderC, BM_PAL.folderD, BM_PAL.folderE];
    const folderStack = (x: number, z: number, n: number) => { for (let i = 0; i < n; i++) B.add(rb(0.36, 0.05, 0.28, 0.01, x + 0.02 * Math.sin(i * 2.1), 0.025 + i * 0.052, z, 0.2 * Math.sin(i * 1.3)), FC[i % 5], "paint"); };
    folderStack(-2.95, -2.55, 7); folderStack(-2.95, -2.05, 4);
    const BC = ["#ff7a7a", "#7ad0e8", "#ffd23a", "#8ae07a", "#c8a0ff", "#ffb08a"];
    const books = (x: number, z: number, n: number, rot: number, y0 = 0) => { for (let i = 0; i < n; i++) B.add(rb(0.3 - 0.02 * (i % 3), 0.08, 0.22, 0.015, x, y0 + 0.04 + i * 0.082, z, rot + 0.15 * Math.sin(i * 2.3)), BC[i % 6], "paint"); };
    books(2.98, -2.55, 6, 0.3);
    // the little ladder leaning on the right unit's side
    const lx0 = SHELF_X[2] + SHELF_W / 2 + 0.1, lz = SHELF_Z - SHELF_D / 2;
    for (const dz of [-0.16, 0.16]) B.add(rod3([lx0 + 0.42, 0.0, lz + dz], [lx0 + 0.02, 2.2, lz + dz], 0.022, 8), BM_PAL.shelf, "paint");
    for (let i = 1; i < 7; i++) { const u = i / 7.3, x = lx0 + 0.42 - 0.4 * u, y = 2.2 * u; B.add(rod3([x, y, lz - 0.16], [x, y, lz + 0.16], 0.016, 6), BM_PAL.shelfDk, "paint"); }
    // potted round plants
    const plant = (x: number, z: number, s: number) => {
      B.add(cylY(0.2 * s, 0.34 * s, x, 0.17 * s, z, 18, 0.15 * s), "#e8a070", "matte"); B.add(cylY(0.22 * s, 0.05 * s, x, 0.33 * s, z, 18), "#c8784a", "matte");
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; B.add(sph(0.15 * s, x + Math.cos(a) * 0.13 * s, (0.55 + 0.1 * (i % 2)) * s, z + Math.sin(a) * 0.13 * s, 1, 1, 1, 10), i % 2 ? "#4ab86a" : "#3a9a58", "matte"); }
      B.add(sph(0.17 * s, x, 0.78 * s, z, 1, 1, 1, 10), "#4ab86a", "matte");
    };
    plant(3.0, 0.7, 1.1); plant(-3.05, 1.7, 1.0);
    // a round reading armchair + pouf + side table (front-right)
    const ax = 2.45, az = 2.0;
    B.add(cylY(0.45, 0.38, ax, 0.19, az, 24), "#ff9ab8", "matte"); B.add(cylY(0.4, 0.1, ax, 0.43, az, 24), "#ffc8dc", "matte");
    const back = new THREE.CylinderGeometry(0.47, 0.47, 0.5, 24, 1, true, Math.PI * 0.6, Math.PI); B.add(T(back, ax, 0.6, az), "#ff7aa8", "matte", THREE.DoubleSide);
    B.add(cylY(0.26, 0.3, 1.75, 0.15, 2.45, 20), "#c8a0ff", "matte"); B.add(sph(0.26, 1.75, 0.3, 2.45, 1, 0.25, 1, 18), "#d8b8ff", "matte");
    B.add(cylY(0.22, 0.04, 3.05, 0.62, 1.45, 20), BM_PAL.shelf, "paint"); B.add(cylY(0.05, 0.6, 3.05, 0.3, 1.45, 10), BM_PAL.shelfDk, "paint"); B.add(cylY(0.16, 0.03, 3.05, 0.015, 1.45, 16), BM_PAL.shelfDk, "paint");
    books(3.05, 1.45, 3, 0.6, 0.64);
    B.build(b);
    // STAR BUNTING along the top of the back wall (star pennants, no string)
    for (let i = 0; i < 23; i++) {
      const x = -3.25 + (6.5 * i) / 22, y = 4.18 - 0.1 * Math.sin((Math.PI * ((i % 8) + 0.5)) / 8), z = LB_BACK_Z + 0.04;
      if (!keep("library", x, y, z, 0.15) || !keep("library", -x, y, z, 0.15)) continue;   // symmetric: a garland over the plate
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), tmat(starTex(i), "paint", 0.35, { alphaTest: 0.5 })); m.position.set(x, y, z); m.rotation.z = 0.12 * Math.sin(i * 1.9); b.add(m);
    }
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "garden") {
      // butterflies: loop-safe (cyc: whole cycles per loop), a lazy figure-eight + wing flaps
      for (const B of this.flies) {
        const u = cyc(f, 1 + B.k) * Math.PI * 2, flap = Math.sin(cyc(f, 24 + 4 * B.k) * Math.PI * 2);
        B.g.position.set(B.c[0] + 0.28 * Math.sin(u), B.c[1] + 0.08 * Math.sin(2 * u), B.c[2] + 0.12 * Math.cos(u));
        B.g.rotation.set(-0.5, 0.6 * Math.cos(u), 0);
        B.wings[0].rotation.y = 0.9 * flap; B.wings[1].rotation.y = -0.9 * flap;
      }
    }
    if (place === "nursery") this.mobile.rotation.y = f * 0.012;
  }
}
