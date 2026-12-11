// OWNER: agent b (interior / props). The small PROPS of "Spare Part", pure functions of (id, t). Built:
//   PARK (1, 2, 5, 6; all STILL: loop-safe): THE PICNIC TABLE beside the friend (TABLE_L, top TABLE_H: a little plank table + a red-white
//     checked cloth hanging over its edges; JAR_L kept clear: the jar is cast's) + a wicker picnic basket on the lawn beside it; FLOWER BEDS
//     along the front of the hedge (low, never near a face, a gap behind BEAN); a park LAMP POST behind the hedge (screen-right of BEAN) with
//     a diamond KITE stuck on its lamp, its bow-tail dangling (the background gag); a bench + a bin far back along the hedge.
//   JUNGLE (3): THE MANGO BRANCH reaching in from screen-right to MANGO_L (a stem nub where the mango hangs: the mango is cast's; the branch
//     springs up + its leaves flutter when the ape plucks it, 509+), a STARTLED cartoon BIRD on a little branch screen-left (its feathers
//     puff + its eyes pop each time the ape whooshes past), big hibiscus flowers low on both sides; nothing in the swing sweep.
//   GARAGE (4): THE PATIENT's STOOL (STOOL_L, seat STOOL_H: a red round shop stool, chrome legs + foot ring) + THE TYRE STACK (TYRE_L: two
//     treaded tyres, top TYRE_H; the friend's ankle rests on it), a red rolling tool chest (+ an oil can on top), a coiled yellow air hose, a
//     creeper board; NO medical gear, nothing sharp, no words; off the crew paths, the door sweep, the button, the shelf front.
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, PARK, JUNGLE, GARAGE, Place, SP_PAL, FPS, TABLE_L, TABLE_H, STOOL_L, STOOL_H, TYRE_L, TYRE_H, MANGO_L, HEDGE_Z, apeAt, swingAt, wob } from "./story";
import { Batch, pmat, cylY, cylZ, sph, boxG, rod3 } from "./body_mat";
import { rbox, tint } from "./body_kit";
import { paintMat } from "./props_rl";
import { clothTex, INK } from "./body_sp_tex";

const hsh = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const mk = (g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
/** a flat leaf blade (double-sided) from base along dir, normal ~n */
const leaf = (base: THREE.Vector3, dir: THREE.Vector3, n: THREE.Vector3, L: number, w = 0.42) => {
  const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(w * L, 0.35 * L, 0, L); s.quadraticCurveTo(-w * L, 0.35 * L, 0, 0);
  const g = new THREE.ShapeGeometry(s, 6), Y = dir.clone().normalize(), X = new THREE.Vector3().crossVectors(Y, n).normalize(), Z = new THREE.Vector3().crossVectors(X, Y).normalize();
  g.applyMatrix4(new THREE.Matrix4().makeBasis(X, Y, Z)); g.translate(base.x, base.y, base.z); return g;
};
/** a cartoon flower: a stem, 5 round petals round a yellow centre, facing ~the lens */
const flower = (B: Batch, x: number, y: number, z: number, col: string, r = 0.045, stem = 0.0) => {
  if (stem > 0) B.add(cylY(0.006, stem, x, y - stem / 2, z, 6), SP_PAL.leafB);
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; B.add(sph(r * 0.55, x + r * 0.62 * Math.cos(a), y + r * 0.62 * Math.sin(a), z, 1, 1, 0.45, 10), col); }
  B.add(sph(r * 0.36, x, y, z + r * 0.12, 1, 1, 0.6, 10), "#ffd23a");
};

// ======================================================================================================================
const buildPark = (p: THREE.Group) => {
  const B = new Batch(0.12), W = new Batch(0.12);
  // ---- THE PICNIC TABLE (0.7 x 0.5) + the checked cloth ----
  const [tx, , tz] = TABLE_L, tw = 0.7, td = 0.5;
  for (let i = 0; i < 4; i++) W.add(rbox(tw, 0.035, td / 4 - 0.006, 0.006, 2).translate(tx, TABLE_H - 0.018, tz - td / 2 + (td / 4) * (i + 0.5)), i % 2 ? SP_PAL.table : "#d4a066");
  for (const s of [-1, 1]) {
    W.add(rod3([tx + s * 0.27, 0, tz - 0.2], [tx + s * 0.22, TABLE_H - 0.04, tz], 0.022), SP_PAL.tableDk);
    W.add(rod3([tx + s * 0.27, 0, tz + 0.2], [tx + s * 0.22, TABLE_H - 0.04, tz], 0.022), SP_PAL.tableDk);
  }
  W.add(rod3([tx - 0.25, 0.25, tz], [tx + 0.25, 0.25, tz], 0.016), SP_PAL.tableDk);
  W.build(p, true);
  const cloth = new THREE.BoxGeometry(tw + 0.08, 0.006, td + 0.08); cloth.translate(tx, TABLE_H + 0.004, tz);
  p.add(mk(cloth, paintMat(clothTex(), { glow: 0.12 }), true));
  // the cloth's hanging front + side flaps (a gentle wavy hem)
  for (const [w, cx, cz, ry] of [[tw + 0.08, tx, tz + td / 2 + 0.04, 0], [td + 0.08, tx + tw / 2 + 0.04, tz, Math.PI / 2], [td + 0.08, tx - tw / 2 - 0.04, tz, -Math.PI / 2]] as [number, number, number, number][]) {
    const fl = new THREE.PlaneGeometry(w, 0.12, 16, 1), pa = fl.getAttribute("position");
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, y < 0 ? 0.008 * Math.sin(x * 40) : 0); }
    fl.computeVertexNormals(); fl.rotateY(ry); fl.translate(cx, TABLE_H - 0.055, cz);
    p.add(mk(fl, paintMat(clothTex(), { glow: 0.12, side: THREE.DoubleSide }), false));
  }
  // a wicker picnic basket on the lawn beside the table (screen-right of it, never at the friend's spot)
  B.add(rbox(0.36, 0.2, 0.24, 0.04, 3).translate(tx + 0.62, 0.1, tz + 0.1), "#c8904a");
  for (let i = 0; i < 4; i++) B.add(boxG(0.37, 0.012, 0.245, tx + 0.62, 0.04 + i * 0.045, tz + 0.1), "#9a6a32");
  B.add(new THREE.TorusGeometry(0.13, 0.012, 6, 20, Math.PI).translate(tx + 0.62, 0.2, tz + 0.1), "#8a5a2a");
  B.add(boxG(0.3, 0.02, 0.1, tx + 0.62, 0.21, tz + 0.04).rotateX(0), "#e0303a");
  // ---- FLOWER BEDS along the front of the hedge (a gap behind BEAN + behind the lineup) ----
  const cols = ["#ff5a7a", "#ffd23a", "#ffffff", "#ff8a3a", "#b07aff"];
  for (const [x0, x1] of [[-4.2, -1.0], [1.0, 6.4]] as [number, number][]) {
    for (let x = x0, i = 0; x <= x1; x += 0.16, i++) {
      const z = HEDGE_Z + 0.42 + 0.08 * hsh(i, x0), h = 0.12 + 0.12 * hsh(i, 2);
      B.add(sph(0.08, x, 0.04, z, 1.3, 0.7, 1, 8), i % 2 ? SP_PAL.leafB : SP_PAL.leafA);
      flower(B, x + 0.03 * (hsh(i, 3) - 0.5), h, z + 0.05, cols[i % cols.length], 0.03 + 0.012 * hsh(i, 4), h - 0.04);
    }
  }
  // ---- THE LAMP POST behind the hedge (screen-right of BEAN) + THE KITE stuck on its lamp ----
  // (QA2-B17) shorter + a little left, the kite on its LEFT: the whole lamp head + kite sit inside C5peek (never cut by the corner)
  const lx = 1.18, lz = HEDGE_Z - 0.9, lh = 1.72;
  B.add(cylY(0.05, lh, lx, lh / 2, lz, 12, 0.035), "#2a3a4a", "gloss");
  B.add(cylY(0.09, 0.25, lx, 0.125, lz, 14, 0.12), "#2a3a4a", "gloss");
  B.add(cylY(0.13, 0.08, lx, lh + 0.02, lz, 6, 0.08), "#2a3a4a", "gloss");
  B.add(cylY(0.095, 0.22, lx, lh + 0.15, lz, 6, 0.075), "#fff0c0", "gloss");
  B.add(cylY(0.02, 0.18, lx, lh + 0.31, lz, 6, 0.15), "#2a3a4a", "gloss");
  B.build(p, true);
  // the kite: a diamond (two-tone quarters) caught on the lamp top, tilted, a tail of little bows dangling down the post
  const K = new THREE.Group(); K.position.set(lx - 0.12, lh + 0.3, lz + 0.08); K.rotation.set(0.15, 0.2, 0.55); p.add(K);
  const kc = ["#ff4a6a", "#ffd23a", "#2ab0a8", "#ff8a3a"], quad: [number, number][] = [[0, 0.34], [0.22, 0], [0, -0.22], [-0.22, 0]];
  const KB = new Batch(0.25);
  for (let i = 0; i < 4; i++) {
    const a = quad[i], b = quad[(i + 1) % 4], g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, a[0], a[1], 0, b[0], b[1], 0], 3)); g.computeVertexNormals();
    KB.add(g, kc[i], "paint", THREE.DoubleSide);
  }
  KB.add(rod3([0, 0.34, 0.005], [0, -0.22, 0.005], 0.006), "#8a5a2a", "paint", THREE.DoubleSide); KB.add(rod3([-0.22, 0, 0.005], [0.22, 0, 0.005], 0.006), "#8a5a2a", "paint", THREE.DoubleSide);
  KB.build(K, true);
  const tail: THREE.Vector3[] = []; for (let i = 0; i <= 10; i++) { const u = i / 10; tail.push(new THREE.Vector3(lx - 0.05 - 0.08 * Math.sin(u * 5), lh + 0.12 - u * 0.9, lz + 0.1)); }
  const TB = new Batch(0.2);
  TB.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tail), 30, 0.004, 5), INK);
  for (let i = 2; i <= 9; i += 2) { const q = tail[i]; for (const s of [-1, 1]) TB.add(new THREE.ConeGeometry(0.025, 0.05, 4).rotateZ((s * Math.PI) / 2).translate(q.x + s * 0.022, q.y, q.z), kc[(i / 2) % 4]); }
  TB.build(p, false);
  // ---- a bench + a bin far back along the hedge (between BEAN's spot and the lineup) ----
  const bx = 4.4, bz = HEDGE_Z + 0.45, BN = new Batch(0.12);
  for (let i = 0; i < 3; i++) BN.add(rbox(1.2, 0.03, 0.09, 0.008, 2).translate(bx, 0.44, bz - 0.1 + i * 0.1), "#c8945a");
  for (let i = 0; i < 2; i++) BN.add(rbox(1.2, 0.09, 0.03, 0.008, 2).translate(bx, 0.6 + i * 0.12, bz - 0.17).rotateX(0), "#c8945a");
  for (const s of [-1, 1]) { BN.add(boxG(0.05, 0.44, 0.3, bx + s * 0.52, 0.22, bz), "#2a3a4a", "gloss"); BN.add(boxG(0.05, 0.4, 0.04, bx + s * 0.52, 0.62, bz - 0.17), "#2a3a4a", "gloss"); }
  BN.add(cylY(0.17, 0.62, bx + 1.0, 0.31, bz, 16, 0.15), "#3aa86a", "gloss"); BN.add(cylY(0.19, 0.05, bx + 1.0, 0.64, bz, 16), "#2a7a48", "gloss");
  BN.build(p, true);
};

// ======================================================================================================================
class JungleProps {
  root = new THREE.Group(); private branch = new THREE.Group(); private bird = new THREE.Group(); private eyes: THREE.Group[] = [];
  constructor() {
    const j = this.root;
    // ---- THE MANGO BRANCH: from off-frame right to the mango's stem nub (local origin = the nub, above MANGO_L) ----
    const nub = new THREE.Vector3(MANGO_L[0], MANGO_L[1] + 0.09, MANGO_L[2]), base = new THREE.Vector3(MANGO_L[0] + 1.6, MANGO_L[1] + 0.55, MANGO_L[2] - 0.2);
    this.branch.position.copy(base); j.add(this.branch);
    const B = new Batch(0.14), rel = (v: THREE.Vector3) => v.clone().sub(base);
    const crv = new THREE.CatmullRomCurve3([rel(base), rel(new THREE.Vector3(MANGO_L[0] + 1.0, MANGO_L[1] + 0.42, MANGO_L[2] - 0.1)), rel(new THREE.Vector3(MANGO_L[0] + 0.35, MANGO_L[1] + 0.22, MANGO_L[2])), rel(nub.clone().add(new THREE.Vector3(0.0, 0.03, 0)))]);
    B.add(new THREE.TubeGeometry(crv, 30, 0.035, 8), SP_PAL.trunk);
    B.add(cylY(0.008, 0.06, 0, 0, 0).translate(...rel(nub).toArray() as [number, number, number]), SP_PAL.vineDk);       // the stem nub
    const lv = [0.25, 0.4, 0.55, 0.7, 0.85];
    lv.forEach((u, i) => {
      const p = crv.getPointAt(u), s = i % 2 ? 1 : -1;
      B.add(leaf(p, new THREE.Vector3(-0.3, 0.8 * s, 0.25), new THREE.Vector3(0, 0, 1), 0.2 + 0.05 * (i % 2), 0.4), i % 2 ? SP_PAL.leafA : SP_PAL.mangoLeaf, "paint", THREE.DoubleSide);
    });
    B.build(this.branch, true);
    // ---- THE BIRD on a little branch screen-left ----
    const bb = new THREE.Vector3(-0.98, 2.56, -1.75), L = new Batch(0.14);
    L.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-2.4, 2.7, -1.9), new THREE.Vector3(-1.5, 2.54, -1.8), new THREE.Vector3(-0.8, 2.52, -1.75)]), 20, 0.03, 8), SP_PAL.trunk);
    for (let i = 0; i < 4; i++) L.add(leaf(new THREE.Vector3(-1.9 + i * 0.28, 2.58, -1.8), new THREE.Vector3(0.3 * (i % 2 ? 1 : -1), 1, 0.1), new THREE.Vector3(0, 0, 1), 0.2, 0.4), i % 2 ? SP_PAL.leafA : SP_PAL.leafB, "paint", THREE.DoubleSide);
    L.build(j, true);
    this.bird.position.set(bb.x, bb.y + 0.02, bb.z); j.add(this.bird);
    const BD = new Batch(0.25);
    BD.add(sph(0.085, 0, 0.09, 0, 1, 0.95, 0.85, 18), "#3a8ad8");
    BD.add(sph(0.06, 0.0, 0.07, 0.045, 1, 0.9, 0.6, 14), "#fff0d8");
    BD.add(new THREE.ConeGeometry(0.022, 0.06, 10).rotateX(Math.PI / 2).translate(0, 0.1, 0.1), "#ff9a1e");
    BD.add(sph(0.04, -0.075, 0.07, -0.01, 0.6, 1, 1.2, 10), "#2a6ab0");
    BD.add(sph(0.04, 0.075, 0.07, -0.01, 0.6, 1, 1.2, 10), "#2a6ab0");
    for (const s of [-1, 1]) BD.add(new THREE.ConeGeometry(0.012, 0.05, 6).rotateZ(s * 0.5).translate(s * 0.015, 0.2, -0.01), "#2a6ab0");
    for (const s of [-1, 1]) BD.add(rod3([s * 0.025, 0.02, 0], [s * 0.025, -0.02, 0.01], 0.005), "#ff9a1e");
    BD.add(boxG(0.06, 0.03, 0.08, 0, 0.06, -0.09).rotateX(0.5), "#2a6ab0");
    BD.build(this.bird, true);
    for (const s of [-1, 1]) {
      const e = new THREE.Group(); e.position.set(s * 0.035, 0.135, 0.06); this.bird.add(e); this.eyes.push(e);
      const E = new Batch(0.4); E.add(sph(0.026, 0, 0, 0, 1, 1, 0.7, 12), "#ffffff"); E.add(sph(0.012, 0, 0, 0.016, 1, 1, 0.6, 10), INK); E.build(e, false);
    }
    // ---- big hibiscus flowers low on both sides (outside the swing sweep) ----
    const F = new Batch(0.18);
    for (const [x, y, z, c] of [[-1.55, 0.45, -1.0, "#ff4a6a"], [-1.3, 0.25, -0.6, "#ffd23a"], [1.5, 0.4, -1.1, "#ff8a3a"], [1.3, 0.2, -0.5, "#ff4a6a"], [1.75, 0.6, -1.4, "#b07aff"]] as [number, number, number, string][]) {
      F.add(sph(0.22, x, y - 0.15, z - 0.12, 1.4, 0.9, 1, 10), SP_PAL.leafB);
      for (let k = 0; k < 3; k++) F.add(leaf(new THREE.Vector3(x, y - 0.12, z), new THREE.Vector3(Math.cos(k * 2.1), 0.5, 0.2), new THREE.Vector3(0, 0.4, 1), 0.28, 0.45), SP_PAL.leafA, "paint", THREE.DoubleSide);
      flower(F, x, y, z + 0.05, c, 0.085);
    }
    F.build(j, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const f = t * FPS, A = apeAt(id, t), S = swingAt(id, t);
    // the branch springs up when the mango is plucked (509-514) + bobs back; a little dip while he tugs it
    const tug = A.mango > 0 && A.mango < 1 ? 0.04 * Math.sin(A.mango * Math.PI) : 0;
    this.branch.rotation.z = -tug + 0.06 * wob(f, 513, 1, 9) * Math.sin(Math.max(0, f - 513) * 0.6);
    // the bird: feathers puff + eyes pop as the ape whooshes past (the swing's speed), a nervous lean away
    const sp = Math.min(1, Math.abs(S.vel) * 22), puff = 1 + 0.16 * sp;
    this.bird.scale.set(1.45 * puff, 1.45 * (1 + 0.08 * sp), 1.45 * puff); this.bird.rotation.z = -0.12 * sp;
    for (const e of this.eyes) e.scale.setScalar(1 + 0.55 * sp);
  }
}

// ======================================================================================================================
const buildGarage = (g: THREE.Group) => {
  const B = new Batch(0.2);
  // ---- THE STOOL ----
  const [sx, , sz] = STOOL_L;
  B.add(cylY(0.19, 0.07, sx, STOOL_H - 0.035, sz, 28, 0.2), SP_PAL.stool, "gloss");
  B.add(new THREE.TorusGeometry(0.19, 0.018, 8, 28).rotateX(Math.PI / 2).translate(sx, STOOL_H - 0.035, sz), "#b02028", "gloss");
  B.add(cylY(0.13, 0.03, sx, STOOL_H - 0.085, sz, 20), "#c8ccd4", "chrome");
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.3; B.add(rod3([sx + 0.1 * Math.cos(a), STOOL_H - 0.09, sz + 0.1 * Math.sin(a)], [sx + 0.2 * Math.cos(a), 0.02, sz + 0.2 * Math.sin(a)], 0.014), "#c8ccd4", "chrome"); B.add(sph(0.022, sx + 0.2 * Math.cos(a), 0.015, sz + 0.2 * Math.sin(a), 1, 0.6, 1), INK, "rubber"); }
  B.add(new THREE.TorusGeometry(0.155, 0.01, 6, 28).rotateX(Math.PI / 2).translate(sx, 0.18, sz), "#c8ccd4", "chrome");
  // ---- THE TYRE STACK (two tyres; top TYRE_H) ----
  const [tx, , tz] = TYRE_L, th = TYRE_H / 2;
  for (let k = 0; k < 2; k++) {
    const y = th / 2 + k * th;
    B.add(new THREE.TorusGeometry(0.2, th / 2, 14, 36).rotateX(Math.PI / 2).scale(1, 1, 1).translate(tx, y, tz), SP_PAL.tyre, "rubber");
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; B.add(boxG(0.035, th * 0.46, 0.022).rotateY(-a).translate(tx + 0.293 * Math.cos(a), y, tz + 0.293 * Math.sin(a)), SP_PAL.tyreHi, "rubber"); }
    B.add(cylY(0.12, th * 0.6, tx, y, tz, 20), "#c8ccd4", "chrome");
    B.add(cylY(0.05, th * 0.62, tx, y, tz, 12), "#8a90a0", "chrome");
  }
  // ---- the red rolling tool chest (back-left corner) + an oil can on top ----
  const cx = -2.55, cz = -2.35, ch = 0.92;
  B.add(rbox(0.62, ch, 0.46, 0.03, 3).translate(cx, 0.08 + ch / 2, cz), "#d8302a", "gloss");
  for (let i = 0; i < 5; i++) { B.add(boxG(0.56, 0.008, 0.01, cx, 0.2 + i * 0.16, cz + 0.232), INK, "paint"); B.add(rod3([cx - 0.12, 0.25 + i * 0.16, cz + 0.25], [cx + 0.12, 0.25 + i * 0.16, cz + 0.25], 0.008), "#d8dce6", "chrome"); }
  for (const s of [-1, 1]) for (const t of [-1, 1]) B.add(cylZ(0.035, 0.03, cx + s * 0.25, 0.04, cz + t * 0.17, 12).rotateY(Math.PI / 2).translate(0, 0, 0), INK, "rubber");
  B.add(cylY(0.06, 0.1, cx + 0.12, 0.08 + ch + 0.05, cz, 16, 0.07), "#3aa86a", "gloss");
  B.add(rod3([cx + 0.12, 0.08 + ch + 0.1, cz], [cx + 0.2, 0.08 + ch + 0.2, cz + 0.02], 0.008, 6, 0.004), "#c8ccd4", "chrome");
  B.add(rod3([cx - 0.15, 0.08 + ch + 0.012, cz - 0.05], [cx + 0.02, 0.08 + ch + 0.012, cz + 0.08], 0.012), "#c8ccd4", "chrome");      // a spanner lying on top
  // ---- the coiled yellow air hose on the floor beside the chest ----
  for (let i = 0; i < 4; i++) B.add(new THREE.TorusGeometry(0.2 - i * 0.012, 0.014, 6, 32).rotateX(Math.PI / 2).translate(-2.45, 0.014 + i * 0.026, -1.7), "#ffd23a", "rubber");
  // ---- a creeper board (low, by the right wall, away from every path) ----
  B.add(rbox(0.42, 0.04, 0.95, 0.015).translate(2.55, 0.08, 1.5), "#3a6ad8", "gloss");
  B.add(rbox(0.3, 0.03, 0.16, 0.012).translate(2.55, 0.11, 1.12), "#241726", "rubber");
  for (const s of [-1, 1]) for (const t of [-1, 1]) B.add(sph(0.03, 2.55 + s * 0.17, 0.03, 1.5 + t * 0.4), INK, "rubber");
  B.build(g, true);
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), jungle: new THREE.Group(), garage: new THREE.Group() };
  private jungle = new JungleProps();
  constructor() {
    const p = this.groups.park, j = this.groups.jungle, g = this.groups.garage;
    this.root.add(p, j, g); p.position.set(...PARK); j.position.set(...JUNGLE); g.position.set(...GARAGE);
    buildPark(p); j.add(this.jungle.root); buildGarage(g);
    void tint;
    this.root.traverse((m) => { m.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "jungle") this.jungle.update(id, t);
  }
}
