// OWNER: agent b (interior). The static props of the HALL, the STUDY and the CORRIDOR (WORLD coords; merged per material):
//   HALL: the acts' BENCH (BENCH_AT, BENCH_W, seat top BENCH_SEAT_Y: royal blue with yellow legs + a starry backboard), the
//     dog's striped HOOP leaning on its right end, the chimp's CYMBAL CASE by its left end, a MUSIC STAND at BEAN's screen-right
//     (desk top ~1.53 m: under his chest, off the portal cheek), a little side table at stage right (a brass bell, a glass jug).
//   STUDY: the naturalist's DESK (DESK_AT, top DESK_TOP; front edge z +0.29: out of STUDYD's camera space) with an oil lamp
//     (a warm flame), a brass microscope, an inkwell + quill, a stack of field notebooks, a pinned-beetle tray, an ammonite, a
//     pocket watch: the tall things at the sides (|x| > 0.55) so nothing rises into the notebook's sightline.
//   CORR: (all |x| <= 1.7, clear of the lockers, the walk lines and the camera space) a slatted bench + a bin on the right, two
//     backpacks, a WET-FLOOR A-frame (pictogram only), a science-fair table with a tri-fold board,
//     a potato clock, a planet model and a plant in a jar.
import * as THREE from "three";
import { HALL, STUDY, CORR, V3, BENCH_L, BENCH_W, BENCH_SEAT_Y, DESK_L, DESK_TOP } from "./story";
import { sheetTex, starBoardTex, wetTex, posterTex, beetleTex } from "./props_draw";
import { Batch, tmat, glassMat, cylY, cylZ, cylX, sph, rod3, boxG } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { NOINK } from "../bridge/ink";

const plane = (g: THREE.Object3D, w: number, h: number, map: THREE.Texture, x: number, y: number, z: number, rx = 0, ry = 0, glow = 0.35) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, "paint", glow)); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, "YXZ"); m.frustumCulled = false; m.receiveShadow = true; g.add(m); return m;
};
const glass = (g: THREE.Object3D, geo: THREE.BufferGeometry, hex: string, a: number) => { const m = new THREE.Mesh(geo, glassMat(hex, a, 0.6, "blprop")); m.layers.set(NOINK); m.renderOrder = 4; m.frustumCulled = false; g.add(m); return m; };

export const buildHall = (G: THREE.Group) => {
  const B = new Batch(0.3), o = HALL, b: V3 = [o[0] + BENCH_L[0], o[1] + BENCH_L[1], o[2] + BENCH_L[2]], sy = b[1] + BENCH_SEAT_Y, hw = BENCH_W / 2;
  // ---- the acts' bench ----
  B.add(rbox(BENCH_W, 0.07, 0.42, 0.025).translate(b[0], sy - 0.035, b[2]), "#2f5fd0", "gloss");
  B.add(rbox(BENCH_W + 0.02, 0.025, 0.44, 0.01).translate(b[0], sy - 0.075, b[2]), "#ffcc1e", "gloss");
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { B.add(cylY(0.042, BENCH_SEAT_Y - 0.08, b[0] + sx * (hw - 0.1), b[1] + (BENCH_SEAT_Y - 0.08) / 2, b[2] + sz * 0.15, 14, 0.05), "#ffcc1e", "gloss"); B.add(sph(0.05, b[0] + sx * (hw - 0.1), b[1] + 0.02, b[2] + sz * 0.15, 1, 0.5, 1, 12), "#e8302a", "gloss"); }
  B.add(cylX(0.022, BENCH_W - 0.2, b[0], b[1] + 0.12, b[2], 10), "#ffcc1e", "gloss");
  for (const sx of [-1, 1]) B.add(cylY(0.035, 0.46, b[0] + sx * (hw - 0.06), sy + 0.23, b[2] - 0.19, 12), "#ffcc1e", "gloss");
  B.add(rbox(BENCH_W, 0.24, 0.05, 0.02).translate(b[0], sy + 0.33, b[2] - 0.2), "#2f5fd0", "gloss");
  plane(G, BENCH_W - 0.08, 0.2, starBoardTex(), b[0], sy + 0.33, b[2] - 0.174, 0, 0, 0.35);
  // ---- the dog's hoop (red/white stripes) leaning on the bench's right end ----
  const hoop = new THREE.Group(), Bh = new Batch(0.32);
  for (let k = 0; k < 16; k++) Bh.add(new THREE.TorusGeometry(0.3, 0.024, 10, 6, TAU / 16).rotateZ((k / 16) * TAU), k % 2 ? "#ffffff" : "#e8302a", "gloss");
  Bh.build(hoop); hoop.position.set(b[0] + hw + 0.1, b[1] + 0.31, b[2] - 0.05); hoop.rotation.set(0, 1.25, -0.16); G.add(hoop);
  // ---- the cymbal case by the left end ----
  B.add(cylY(0.24, 0.1, b[0] - hw - 0.12, b[1] + 0.05, b[2] + 0.22, 30), "#241e28", "gloss");
  B.add(cylY(0.245, 0.015, b[0] - hw - 0.12, b[1] + 0.05, b[2] + 0.22, 30), "#e2b04a", "brass");
  B.add(rbox(0.12, 0.03, 0.04, 0.01).translate(b[0] - hw - 0.12, b[1] + 0.11, b[2] + 0.22), "#9aa0ac", "chrome");
  // ---- the music stand (BEAN's screen-right; desk faces between BEAN and the hall) ----
  const ms = new THREE.Group(), Bm = new Batch(0.3), desk = new THREE.Group(), Bk = new Batch(0.3);
  for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU + 0.3; Bm.add(rod3([Math.cos(a) * 0.22, 0.01, Math.sin(a) * 0.22], [0, 0.22, 0], 0.012, 6), "#2a2630", "gloss"); }
  Bm.add(cylY(0.014, 0.42, 0, 0.4, 0, 8), "#2a2630", "gloss"); Bm.build(ms);
  Bk.add(rbox(0.46, 0.3, 0.015, 0.01).translate(0, 0, -0.012), "#2a2630", "gloss"); Bk.add(rbox(0.46, 0.03, 0.05, 0.01).translate(0, -0.15, 0.02), "#2a2630", "gloss"); Bk.build(desk);
  plane(desk, 0.42, 0.27, sheetTex(), 0, 0.01, 0.0, 0, 0, 0.4);
  desk.position.set(0, 0.62, 0); desk.rotation.set(-0.45, 0, 0); ms.add(desk);
  ms.position.set(o[0] + 1.32, o[1] + 0.8, o[2] - 0.25); ms.rotation.y = -0.9;   // (qa B) further stage-right: clear of the teaser's head in C4tease G.add(ms);
  // ---- the side table at stage right: a brass bell + a jug ----
  const tx = o[0] + 1.8, tz = o[2] - 1.45, ty = o[1] + 0.8;
  B.add(cylY(0.3, 0.04, tx, ty + 0.62, tz, 30), "#c98542", "gloss"); B.add(cylY(0.04, 0.6, tx, ty + 0.3, tz, 12), "#a86a34", "paint"); B.add(cylY(0.2, 0.03, tx, ty + 0.015, tz, 24), "#a86a34", "paint");
  B.add(new THREE.SphereGeometry(0.07, 18, 10, 0, TAU, 0, Math.PI / 2).translate(tx + 0.1, ty + 0.64, tz + 0.05), "#f2d27a", "brass");
  B.add(cylY(0.012, 0.03, tx + 0.1, ty + 0.725, tz + 0.05, 8), "#f2d27a", "brass"); B.add(cylY(0.085, 0.012, tx + 0.1, ty + 0.646, tz + 0.05, 20), "#2a2630", "gloss");
  glass(G, cylY(0.07, 0.24, tx - 0.12, ty + 0.76, tz - 0.02, 20, 0.055), "#d8f4ff", 0.22);
  B.add(cylY(0.062, 0.14, tx - 0.12, ty + 0.71, tz - 0.02, 18, 0.06), "#9ad0f0", "gloss");
  B.build(G);
};

export const buildStudy = (G: THREE.Group) => {
  const B = new Batch(0.3), d: V3 = [STUDY[0] + DESK_L[0], STUDY[1] + DESK_L[1], STUDY[2] + DESK_L[2]], T = d[1] + DESK_TOP, x = d[0], z = d[2];
  // ---- the desk ----
  B.add(rbox(1.5, 0.05, 0.58, 0.015).translate(x, T - 0.025, z), "#6a3a1e", "gloss");
  B.add(boxG(1.28, 0.004, 0.44, x, T + 0.002, z - 0.01), "#2e5a3a", "matte");
  for (const sx of [-1, 1]) {
    B.add(rbox(0.42, T - 0.06, 0.54, 0.015).translate(x + sx * 0.52, (T - 0.05) / 2, z), "#7a4422", "paint");
    for (let k = 0; k < 3; k++) { const y = 0.14 + k * 0.22; B.add(rbox(0.36, 0.17, 0.02, 0.008).translate(x + sx * 0.52, y, z + 0.27), "#8a5028", "gloss"); B.add(sph(0.018, x + sx * 0.52, y, z + 0.29, 1, 1, 1, 10), "#f2d27a", "brass"); }
  }
  B.add(rbox(0.62, T - 0.24, 0.03, 0.01).translate(x, (T - 0.05) / 2 + 0.1, z - 0.24), "#6a3a1e", "paint");
  // ---- the oil lamp (left back) ----
  const lx = x - 0.6, lz = z - 0.12;
  B.add(cylY(0.09, 0.03, lx, T + 0.015, lz, 24, 0.1), "#e2b04a", "brass"); B.add(cylY(0.03, 0.1, lx, T + 0.08, lz, 14), "#e2b04a", "brass");
  B.add(sph(0.08, lx, T + 0.2, lz, 1, 0.8, 1, 20), "#8a2a3a", "gloss"); B.add(cylY(0.045, 0.04, lx, T + 0.28, lz, 16), "#e2b04a", "brass");
  glass(G, cylY(0.04, 0.2, lx, T + 0.4, lz, 18, 0.055), "#fff4e0", 0.18);
  const flame = new THREE.Mesh(sph(0.018, lx, T + 0.345, lz, 1, 2.2, 1, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 1.9, 0.7), toneMapped: false })); flame.layers.set(NOINK); G.add(flame);
  // ---- the brass microscope (right back) ----
  const mx = x + 0.6, mz = z - 0.08;
  B.add(rbox(0.16, 0.03, 0.2, 0.02).translate(mx, T + 0.015, mz), "#c9922e", "brass");
  B.add(cylY(0.022, 0.16, mx, T + 0.11, mz - 0.07, 12), "#e2b04a", "brass");
  B.add(rbox(0.12, 0.012, 0.1, 0.004).translate(mx, T + 0.14, mz + 0.0), "#2a2630", "paint");
  B.add(rod3([mx, T + 0.18, mz - 0.07], [mx, T + 0.3, mz - 0.02], 0.018, 10), "#e2b04a", "brass");
  B.add(rod3([mx, T + 0.17, mz + 0.03], [mx, T + 0.38, mz - 0.03], 0.024, 16), "#d9a63a", "brass");
  B.add(rod3([mx, T + 0.38, mz - 0.03], [mx, T + 0.42, mz - 0.04], 0.016, 12), "#2a2630", "paint");
  B.add(cylX(0.022, 0.06, mx, T + 0.26, mz - 0.05, 14), "#f2d27a", "brass");
  // ---- inkwell + quill, the notebooks, the beetle tray, the ammonite, the pocket watch ----
  B.add(rbox(0.07, 0.06, 0.07, 0.012).translate(x + 0.32, T + 0.03, z + 0.12), "#1a2a3a", "gloss"); B.add(cylY(0.018, 0.02, x + 0.32, T + 0.07, z + 0.12, 10), "#e2b04a", "brass");
  { const q = new THREE.SphereGeometry(0.03, 10, 8); q.scale(0.35, 3.6, 0.08); q.rotateZ(-0.35); q.rotateY(0.5); q.translate(x + 0.355, T + 0.16, z + 0.12); B.add(q, "#fffaf0", "paint"); }
  [["#6a3a1e", 0.0, 0.12], ["#2e5a3a", 0.035, -0.08], ["#7a1e2a", 0.07, 0.18]].forEach(([c, y, r]) => B.add(rbox(0.2, 0.034, 0.27, 0.008).rotateY(r as number).translate(x - 0.32, T + 0.018 + (y as number), z + 0.06), c as string, "paint"));
  B.add(rbox(0.3, 0.035, 0.22, 0.008).translate(x + 0.02, T + 0.0175, z + 0.14), "#5a3420", "gloss");
  plane(G, 0.27, 0.19, beetleTex(), x + 0.02, T + 0.036, z + 0.14, -Math.PI / 2, 0, 0.35);
  glass(G, boxG(0.27, 0.004, 0.19, x + 0.02, T + 0.04, z + 0.14), "#eaf6ff", 0.12);
  B.add(cylY(0.07, 0.025, x - 0.08, T + 0.0125, z - 0.15, 22), "#b8a888", "matte");
  for (const [r, w] of [[0.055, 0.012], [0.035, 0.01], [0.017, 0.008]]) B.add(new THREE.TorusGeometry(r, w, 6, 24).rotateX(Math.PI / 2).translate(x - 0.08, T + 0.026, z - 0.15), "#8a7a5a", "matte");
  B.add(cylY(0.035, 0.012, x + 0.2, T + 0.006, z + 0.2, 22), "#f2d27a", "brass"); B.add(cylY(0.03, 0.002, x + 0.2, T + 0.013, z + 0.2, 22), "#fffaf0", "paint");
  for (let k = 0; k < 6; k++) B.add(new THREE.TorusGeometry(0.008, 0.002, 4, 8).rotateY(k).translate(x + 0.2 - 0.04 - k * 0.014, T + 0.004, z + 0.2 + 0.01 * Math.sin(k)), "#f2d27a", "brass");
  B.build(G);
};

export const buildCorr = (G: THREE.Group) => {
  const B = new Batch(0.3), o = CORR, X = (v: number) => o[0] + v, Z = (v: number) => o[2] + v;
  // ---- a slatted bench on the right ----
  for (let k = 0; k < 3; k++) B.add(rbox(0.11, 0.035, 1.5, 0.01).translate(X(1.42 + k * 0.13), 0.44, Z(-4.6)), "#c98542", "gloss");
  for (const dz of [-0.62, 0.62]) { B.add(rbox(0.38, 0.04, 0.05, 0.01).translate(X(1.55), 0.405, Z(-4.6 + dz)), "#3a4256", "paint"); for (const dx of [-0.15, 0.15]) B.add(cylY(0.02, 0.4, X(1.55 + dx), 0.2, Z(-4.6 + dz), 8), "#3a4256", "paint"); }
  // ---- a bin + a crumpled paper ball ----
  B.add(cylY(0.2, 0.56, X(1.5), 0.28, Z(-6.3), 26, 0.17), "#2f8a5a", "gloss"); B.add(new THREE.TorusGeometry(0.2, 0.018, 8, 26).rotateX(Math.PI / 2).translate(X(1.5), 0.56, Z(-6.3)), "#dfe4ee", "chrome");
  B.add(new THREE.IcosahedronGeometry(0.06, 0).translate(X(1.47), 0.6, Z(-6.28)), "#fffaf0", "paint");
  // ---- backpacks ----
  const pack = (x: number, z: number, ry: number, c: string, c2: string) => {
    const g = new THREE.Group(), Bp = new Batch(0.32);
    Bp.add(rbox(0.32, 0.4, 0.18, 0.08).translate(0, 0.2, 0), c, "paint"); Bp.add(rbox(0.3, 0.14, 0.2, 0.06).translate(0, 0.33, 0.01), c2, "paint");
    Bp.add(rbox(0.22, 0.14, 0.06, 0.04).translate(0, 0.13, 0.1), c2, "paint"); Bp.add(new THREE.TorusGeometry(0.05, 0.012, 6, 14, Math.PI).translate(0, 0.4, -0.02), c2, "paint");
    Bp.build(g); g.position.set(X(x), 0, Z(z)); g.rotation.set(0.12, ry, 0); G.add(g);
  };
  pack(-1.55, -5.2, 0.5, "#e8453c", "#ffcc1e"); pack(1.45, -3.6, -0.9, "#3a8ae8", "#58c27a");
  // ---- the WET FLOOR A-frame (pictogram only) ----
  const af = new THREE.Group();
  for (const s of [-1, 1]) {
    const p = new THREE.Group(), Bq = new Batch(0.32); Bq.add(rbox(0.32, 0.62, 0.015, 0.02).translate(0, -0.31, 0), "#ffcc1e", "gloss"); Bq.build(p);
    plane(p, 0.26, 0.26, wetTex(), 0, -0.36, 0.009, 0, 0, 0.4);
    p.position.set(0, 0.62, 0); p.rotation.set(s * 0.22, s > 0 ? 0 : Math.PI, 0, "YXZ"); af.add(p);
  }
  af.position.set(X(-1.2), 0, Z(-8.4)); af.rotation.y = 0.5; G.add(af);
  // (cam) the standalone water fountain is dropped: sets_corr already has a wall drinking fountain
  // ---- the science-fair table (left, past PIP's door) ----
  const sx = X(-1.45), sz = Z(-3.85), sy = 0.74;
  B.add(rbox(0.5, 0.04, 1.4, 0.015).translate(sx, sy - 0.02, sz), "#f4f0e6", "paint");
  B.add(boxG(0.52, 0.32, 1.42, sx, sy - 0.2, sz), "#3a8ae8", "matte");   // a blue table skirt
  for (const dz of [-0.62, 0.62]) for (const dx of [-0.18, 0.18]) B.add(cylY(0.02, sy - 0.36, sx + dx, (sy - 0.36) / 2, sz + dz, 8), "#9aa0ac", "chrome");
  // the tri-fold board (three panels with simple posters), standing at the back edge facing +x (into the corridor)
  const tb = new THREE.Group(), Bt = new Batch(0.3);
  [[-0.42, 0.45], [0, 0], [0.42, -0.45]].forEach(([dz, ry], k) => {
    const pg = new THREE.Group(); Bt.add(boxG(0.012, 0.52, 0.4, 0, 0, 0).applyMatrix4(new THREE.Matrix4().makeRotationY(ry)).translate(0, 0.26, dz), "#ffffff", "paint");
    plane(pg, 0.36, 0.48, posterTex(k), 0, 0, 0, 0, Math.PI / 2 + ry, 0.35); pg.position.set(0.012, 0.26, dz + (ry ? -Math.sign(ry) * 0.0 : 0)); tb.add(pg);
  });
  Bt.build(tb); tb.position.set(sx - 0.18, sy, sz); G.add(tb);
  // a potato clock, a planet model, a plant in a jar
  B.add(sph(0.06, sx + 0.06, sy + 0.04, sz - 0.45, 1.3, 0.7, 1, 12), "#c8a060", "matte"); B.add(sph(0.06, sx + 0.08, sy + 0.04, sz - 0.3, 1.2, 0.7, 1, 12), "#c8a060", "matte");
  B.add(rbox(0.1, 0.1, 0.03, 0.01).translate(sx + 0.05, sy + 0.12, sz - 0.38).rotateY(0), "#ffffff", "paint");
  B.add(cylY(0.012, 0.3, sx + 0.08, sy + 0.15, sz + 0.1, 8), "#3a3640", "paint");
  [[0.09, "#ffd23a", 0], [0.035, "#3a8ae8", 0.18], [0.03, "#e8453c", -0.16], [0.025, "#58c27a", 0.12]].forEach(([r, c, dz], k) => B.add(sph(r as number, sx + 0.08, sy + 0.32 - k * 0.04, sz + 0.1 + (dz as number), 1, 1, 1, 14), c as string, "gloss"));
  glass(G, cylY(0.07, 0.18, sx + 0.06, sy + 0.09, sz + 0.45, 20), "#e0fff0", 0.18);
  B.add(cylY(0.06, 0.05, sx + 0.06, sy + 0.025, sz + 0.45, 16), "#6a4a2a", "matte");
  for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; B.add(sph(0.05, sx + 0.06 + Math.cos(a) * 0.04, sy + 0.2 + 0.03 * (k % 2), sz + 0.45 + Math.sin(a) * 0.04, 0.5, 1.2, 0.25, 8).rotateY(0), "#58c27a", "gloss"); }
  B.build(G);
  void cylZ;
};
