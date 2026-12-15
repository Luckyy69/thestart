// OWNER: agent b (interior / props). The DRESSING of "Dreams" (props.ts holds the Props class). Static, generic, no words, built from tinted
// primitives (Batch per material kind) + a few painted maps. Pieces that would show in the watermark corner of a still story camera are
// dropped (sets_layout inWatermarkOf).
//   bedroom()  THE BED (honey-wood frame + side rails + short legs, a round-topped HEADBOARD with a star cut-out, a short footboard, the
//              mattress sides) + the QUILT's FAR part (a patchwork slab from QUILT_EDGE_X to the foot, draping over the front + the foot);
//              THE NIGHTSTAND (a rounded sage cabinet, a drawer line + a FLAT round knob) with THE NIGHT-LIGHT (a small round mushroom lamp, a
//              warm self-glow; its light is a's), 3 picture books (shapes only), a cup of water (no straw); a round RUG, a pair of fuzzy
//              slippers; a low toy cube shelf beside the bed's foot with a teddy + a squat toy rocket.
//   cinema()   two short rows of round-backed velvet SEATS (facing the screen: screen-left, behind the box), a striped popcorn tub (no brand)
//              on one seat, a gold-bordered aisle runner, a small round side table by the console with the operator's mug.
import * as THREE from "three";
import { DM_PAL, V3, BED_X0, BED_X1, BED_Z0, BED_Z1, MATTRESS_Y, HEADBOARD_H, QUILT_EDGE_X, QUILT_Y, NIGHTSTAND_C, NIGHTSTAND_W, NIGHTSTAND_TOP, NIGHTLIGHT_C, CONSOLE_C, CONSOLE_W } from "./story";
import { Batch, cylY, cylZ, cylX, sph, boxG, torusZ, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, colMat, extrude, hotMat } from "./body_dm_kit";
import { quiltTex, woodTex, rugTex, tubTex, runnerTex, teddyFaceTex, bookTex } from "./body_dm_art";
import { inWatermarkOf } from "./sets_layout";
import { NOINK } from "../bridge/ink";

const P = DM_PAL;
type Piece = { c: V3; r: number; build: (B: Batch, G: THREE.Group) => void };
const place = (root: THREE.Group, ids: number[], o: V3, pieces: Piece[]) => {
  const B = new Batch(0.24);
  for (const p of pieces) {
    if (inWatermarkOf(ids, new THREE.Vector3(o[0] + p.c[0], o[1] + p.c[1], o[2] + p.c[2]), p.r, true)) continue;
    p.build(B, root);
  }
  B.build(root);
};
const put = (m: THREE.Object3D, x: number, y: number, z: number) => { m.position.set(x, y, z); return m; };
/** a 5-point star THREE.Path / Shape (outer R, inner r) centred (cx, cy) */
const starPts = (cx: number, cy: number, R: number, r: number) => Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + (i / 10) * Math.PI * 2, q = i % 2 ? r : R; return new THREE.Vector2(cx + Math.cos(a) * q, cy + Math.sin(a) * q); });

export const bedroom = (root: THREE.Group, o: V3) => {
  const bz = (BED_Z0 + BED_Z1) / 2, bd = BED_Z1 - BED_Z0, bl = BED_X1 - BED_X0, bx = (BED_X0 + BED_X1) / 2;
  const wood = texMat(woodTex("bed", P.bedWood, P.bedWoodDk), 0.22);
  // ---- THE BED: side rails, short legs, the mattress sides ----
  const B = new Batch(0.24);
  B.add(rbox(bl, 0.2, 0.06, 0.02).translate(bx, MATTRESS_Y - 0.19, BED_Z1 - 0.03), P.bedWood, "paint");        // the front rail
  B.add(rbox(bl, 0.03, 0.08, 0.01).translate(bx, MATTRESS_Y - 0.085, BED_Z1 - 0.02), P.bedWoodDk, "paint");   // its lip
  for (const x of [BED_X0 + 0.05, BED_X1 - 0.05]) for (const z of [BED_Z0 + 0.05, BED_Z1 - 0.05]) B.add(cylY(0.045, 0.18, x, 0.09, z, 16, 0.035), P.bedWoodDk, "paint");
  B.add(rbox(bl - 0.04, 0.12, bd - 0.02, 0.04).translate(bx, MATTRESS_Y - 0.06, bz), P.mattress, "matte");    // the mattress
  B.add(rbox(bl - 0.03, 0.025, 0.012, 0.006).translate(bx, MATTRESS_Y - 0.06, BED_Z1 - 0.004), "#d8c8e8", "matte");   // its piping
  B.build(root);
  // the HEADBOARD: a round-topped board in the zy plane (a star cut-out) at the head (-x); the FOOTBOARD: shorter, round-topped
  const board = (h: number, star: boolean) => {
    const w = bd + 0.08, s = new THREE.Shape();
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w * 0.32); s.quadraticCurveTo(w / 2, h, 0, h); s.quadraticCurveTo(-w / 2, h, -w / 2, h - w * 0.32); s.closePath();
    if (star) s.holes.push(new THREE.Path(starPts(0, h - 0.24, 0.12, 0.05)));
    const g = extrude(s, 0.07, 0.018); g.rotateY(Math.PI / 2); return g;
  };
  root.add(put(mk(board(HEADBOARD_H, true), wood), BED_X0 - 0.035, 0, bz));
  root.add(put(mk(board(0.78, false), wood), BED_X1 + 0.035, 0, bz));
  // the QUILT's far part: a patchwork slab from the chest line to the foot, over the front + the foot (drapes)
  const qt = quiltTex().clone(); qt.needsUpdate = true; qt.wrapS = qt.wrapT = THREE.RepeatWrapping; qt.repeat.set(2, 1.4);
  const qm = texMat(qt, 0.26);
  const qx0 = QUILT_EDGE_X, qx1 = BED_X1 + 0.03, qz0 = BED_Z0 + 0.02, qz1 = BED_Z1 + 0.05;
  root.add(put(mk(rbox(qx1 - qx0, 0.16, qz1 - qz0, 0.06), qm), (qx0 + qx1) / 2, QUILT_Y - 0.08, (qz0 + qz1) / 2));
  root.add(put(mk(rbox(qx1 - qx0 - 0.04, 0.24, 0.05, 0.025), qm), (qx0 + qx1) / 2 + 0.02, QUILT_Y - 0.2, qz1 - 0.02));   // the front drape
  const Q = new Batch(0.25);
  Q.add(rbox(qx1 - qx0 - 0.04, 0.025, 0.03, 0.012).translate((qx0 + qx1) / 2 + 0.02, QUILT_Y - 0.315, qz1 - 0.005), P.quiltEdge, "matte");   // the hem piping
  Q.build(root);
  // ---- the dressing ----
  const [nx, , nz] = NIGHTSTAND_C, nw = NIGHTSTAND_W, nt = NIGHTSTAND_TOP, nd = nw * 0.8;
  place(root, [1, 3], o, [
    { c: [nx, nt / 2, nz], r: 0.3, build: (b) => {              // THE NIGHTSTAND: a rounded sage cabinet, a drawer line, a FLAT round knob
      b.add(rbox(nw, nt - 0.04, nd, 0.05).translate(nx, (nt - 0.04) / 2 + 0.04, nz), P.stand, "paint");
      b.add(rbox(nw + 0.03, 0.035, nd + 0.03, 0.015).translate(nx, nt - 0.0175, nz), P.standDk, "paint");
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(cylY(0.025, 0.05, nx + sx * (nw / 2 - 0.05), 0.025, nz + sz * (nd / 2 - 0.05), 10), P.standDk, "paint");
      b.add(boxG(nw - 0.06, 0.012, 0.01, nx, nt - 0.17, nz + nd / 2 + 0.002), P.standDk, "paint");
      b.add(cylZ(0.028, 0.012, nx, nt - 0.1, nz + nd / 2 + 0.006, 20), P.bell, "brass");          // the flat knob (a disc)
    } },
    { c: [...NIGHTLIGHT_C] as V3, r: 0.1, build: (b, G) => {    // THE NIGHT-LIGHT: a little round mushroom lamp (the cap glows warm)
      const [lx, , lz] = NIGHTLIGHT_C;
      b.add(cylY(0.045, 0.014, lx, nt + 0.007, lz, 20), P.standDk, "paint");
      b.add(cylY(0.022, 0.05, lx, nt + 0.035, lz, 14, 0.026), "#fff4e4", "matte");
      const cap = mk(new THREE.SphereGeometry(0.06, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.8, 1), hotMat(P.nightLight, 1.25)); put(cap, lx, nt + 0.058, lz); G.add(cap);
    } },
    { c: [nx - 0.16, nt + 0.05, nz + 0.12], r: 0.12, build: (_b, G) => {   // 3 picture books (shapes only)
      [0, 1, 2].forEach((i) => { const m = mk(rbox(0.16 - i * 0.012, 0.028, 0.12 - i * 0.008, 0.006), [colMat("#fff4e4"), colMat("#fff4e4"), texMat(bookTex(i), 0.25), colMat("#fff4e4"), colMat("#fff4e4"), colMat("#fff4e4")]); put(m, nx - 0.16, nt + 0.014 + i * 0.029, nz + 0.12); m.rotation.y = 0.25 * (i - 1); G.add(m); });
    } },
    { c: [nx + 0.16, nt + 0.05, nz - 0.12], r: 0.07, build: (b, G) => {    // a cup of water (no straw)
      b.add(cylY(0.035, 0.09, nx + 0.17, nt + 0.045, nz - 0.12, 20, 0.03), "#e8f4ff", "gloss");
      const w = mk(new THREE.CircleGeometry(0.031, 20), colMat("#8ac8f0", {}, 0.3)); w.rotation.x = -Math.PI / 2; put(w, nx + 0.17, nt + 0.08, nz - 0.12); G.add(w);
    } },
    { c: [-0.2, 0.01, 0.4], r: 0.75, build: (_b, G) => {        // the round rug
      const m = mk(new THREE.CircleGeometry(0.75, 48), texMat(rugTex(), 0.2)); m.rotation.x = -Math.PI / 2; put(m, -0.2, 0.006, 0.4); m.receiveShadow = true; G.add(m);
    } },
    { c: [-0.75, 0.04, 0.25], r: 0.22, build: (b) => {           // the fuzzy slippers (pale blue, a pompom each)
      for (const [x, z, a] of [[-0.84, 0.22, 0.3], [-0.64, 0.3, -0.1]]) {
        const s = sph(0.065, 0, 0.032, 0, 0.75, 0.42, 1.6, 18); s.rotateY(a); s.translate(x, 0.008, z); b.add(s, "#a8c8f0", "matte");
        const p = sph(0.028, 0, 0.06, 0.055, 1, 1, 1, 12); p.rotateY(a); p.translate(x, 0.008, z); b.add(p, "#ffffff", "matte");
      }
    } },
    { c: [1.55, 0.4, -1.15], r: 0.4, build: (b, G) => {           // the toy cube shelf + a teddy + a squat toy rocket
      const sx = 1.55, sz = -1.15;
      b.add(rbox(0.62, 0.5, 0.34, 0.03).translate(sx, 0.25, sz), "#fff4e4", "paint");
      for (const x of [-0.15, 0.15]) b.add(rbox(0.26, 0.2, 0.02, 0.01).translate(sx + x, 0.14, sz + 0.165), x < 0 ? P.quiltB : P.quiltC, "paint");   // two cube bins
      // the teddy (round, sitting on top)
      const tx = sx - 0.13, ty = 0.5;
      b.add(sph(0.1, tx, ty + 0.09, sz, 1, 0.95, 0.85), "#c8945a", "matte"); b.add(sph(0.08, tx, ty + 0.24, sz, 1, 0.95, 0.9), "#c8945a", "matte");
      for (const s of [-1, 1]) { b.add(sph(0.03, tx + s * 0.06, ty + 0.31, sz), "#a87a4a", "matte"); b.add(sph(0.035, tx + s * 0.09, ty + 0.05, sz + 0.05), "#a87a4a", "matte"); b.add(sph(0.032, tx + s * 0.1, ty + 0.13, sz + 0.02), "#a87a4a", "matte"); }
      const f = mk(new THREE.PlaneGeometry(0.14, 0.14), new THREE.MeshBasicMaterial({ map: teddyFaceTex(), transparent: true, alphaTest: 0.3 })); f.layers.set(NOINK); put(f, tx, ty + 0.235, sz + 0.075); G.add(f);
      // the squat toy rocket (round, chunky: a fat round body, a red cone cap, 3 fins; shorter than the teddy)
      const rx = sx + 0.15;
      b.add(sph(0.075, rx, ty + 0.12, sz, 1, 1.15, 1, 20), "#f4f0ff", "gloss");
      b.add(cylY(0.062, 0.08, rx, ty + 0.235, sz, 20, 0), P.balloon, "gloss");
      b.add(cylZ(0.028, 0.01, rx, ty + 0.13, sz + 0.074, 16), "#7ad8ff", "gloss");
      for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; b.add(rbox(0.05, 0.07, 0.012, 0.005).rotateY(-a).translate(rx + Math.cos(a) * 0.07, ty + 0.04, sz + Math.sin(a) * 0.07), P.balloon, "gloss"); }
    } },
  ]);
  void sph; void rod3; void cylX; void torusZ;
};

export const cinema = (root: THREE.Group, o: V3) => {
  const seat = (b: Batch, x: number, z: number) => {
    b.add(rbox(0.5, 0.14, 0.46, 0.06).translate(x, 0.42, z), P.seat, "matte");                      // the cushion
    b.add(rbox(0.52, 0.66, 0.14, 0.09).translate(x, 0.66, z + 0.24), P.seat, "matte");              // the round back (toward the lens)
    b.add(rbox(0.46, 0.3, 0.02, 0.01).translate(x, 0.2, z), P.seatDk, "paint");                     // the base
    b.add(torusZ(0.24, 0.022, 0, 0, 0, 24, 6).scale(1, 0.5, 1).translate(x, 0.99, z + 0.24), "#e8b84a", "brass");
  };
  const row = (b: Batch, x0: number, z: number, n: number) => {
    for (let i = 0; i < n; i++) seat(b, x0 - i * 0.56, z);
    for (let i = 0; i <= n; i++) b.add(rbox(0.06, 0.5, 0.5, 0.025).translate(x0 + 0.28 - i * 0.56, 0.32, z + 0.04), P.seatDk, "paint");   // the arms
  };
  place(root, [2], o, [
    { c: [-2.0, 0.6, -2.1], r: 0.9, build: (b) => row(b, -1.35, -2.1, 3) },
    { c: [-2.3, 0.6, -2.85], r: 0.9, build: (b) => row(b, -1.6, -2.85, 3) },
    { c: [-1.91, 0.6, -2.1], r: 0.15, build: (b, G) => {        // the popcorn tub (red / white stripes, no brand) on the middle seat
      const t = mk(new THREE.CylinderGeometry(0.1, 0.075, 0.18, 24, 1, true), texMat(tubTex(), 0.25, { side: THREE.DoubleSide })); put(t, -1.91, 0.58, -2.12); G.add(t);
      for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.06 * Math.sqrt((i + 0.5) / 9); b.add(sph(0.032, -1.91 + Math.cos(a) * r, 0.67 + (i % 3) * 0.012, -2.12 + Math.sin(a) * r, 1, 0.85, 1, 10), "#fff6d0", "matte"); }
    } },
    { c: [0.75, 0.01, 1.2], r: 0.5, build: (_b, G) => {         // the aisle runner (between the console and the projector)
      const t = runnerTex().clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 6);
      const m = mk(new THREE.PlaneGeometry(0.55, 6.6), texMat(t, 0.15)); m.rotation.x = -Math.PI / 2; put(m, 0.72, 0.006, 1.3); m.receiveShadow = true; G.add(m);
    } },
    { c: [CONSOLE_C[0] + CONSOLE_W / 2 + 0.35, 0.5, CONSOLE_C[2] - 0.1], r: 0.25, build: (b) => {   // the side table + the operator's mug
      const x = CONSOLE_C[0] + CONSOLE_W / 2 + 0.35, z = CONSOLE_C[2] - 0.1;
      b.add(cylY(0.17, 0.035, x, 0.52, z, 28), P.box, "paint"); b.add(cylY(0.03, 0.5, x, 0.26, z, 12), P.boxDk, "paint"); b.add(cylY(0.12, 0.025, x, 0.0125, z, 24), P.boxDk, "paint");
      b.add(cylY(0.042, 0.09, x + 0.02, 0.583, z, 18), P.mug, "gloss"); b.add(torusZ(0.026, 0.009, 0, 0, 0, 14, 6).rotateY(Math.PI / 2).translate(x + 0.065, 0.585, z), P.mug, "gloss");
      b.add(cylY(0.036, 0.004, x + 0.02, 0.626, z, 18), P.coffee, "matte");
    } },
  ]);
};
