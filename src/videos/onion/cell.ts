// OWNER: interior agent (with eyeroom.ts). INSIDE THE ONION (shot 2), ONION = (1000,0,0): ONE onion CELL drawn as a
// cutaway two-room APARTMENT with an open front: the CUT FACE (z +CELL.z1) is the onion SLICE (cell_slice.ts), a
// block of glossy cream onion-flesh flats where every neighbour cell is a closed little apartment with lit windows;
// ours is the one sliced open (a dollhouse). A THICK DIVIDING WALL (poured onion flesh, a light-leaking HAIRLINE down
// its middle) splits it into the ENZYME's LAB (left) and SULFUR's bachelor PAD (right) (cell_room.ts); the round
// "DO NOT MIX" plaque on the wall's front face is props' (PLAQUE_AT). The roof (tar paper, a chimney, a TV aerial, the
// purple onion-skin lip; it CASTS shadows for the looks agent's god rays) sits under the gap between onion layers: the
// next layer arches overhead as a glowing paper-lantern VAULT, and rows of neighbour cells climb away behind ours.
// On "cut" a GIANT gleaming KNIFE BLADE (yawed BLADE_YAW so the camera sees its steel flank, a bevelled edge, a riveted
// bolster + the wooden handle rising out of frame) creeps down out of frame (its shadow sweeps the roof), SLAMS through
// the roof (the roof halves sag apart along the cut), the wall and into the floor, twangs, then pulls back out
// (bladeY). Then the wall CRACKS (crack lines grow from the hairline along the pre-fractured chunks) and CRUMBLES
// (wallBreak): the lower wall falls apart into chunky ink-lined blocks that hop, tumble and settle into two low rubble
// strips OUTSIDE the 1.0 m running lane round MIX_AT; a jagged remnant (with the plaque) stays up.
// Everything is a pure function of (id, t); nothing pops.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { SHOTS, ONION, V3, W, FPS, cellAt } from "./story";
import { IU, imat, rbox, rodGeo, merge, at, mesh, prismGeo, shapeGeo, v3, h1, lerp, cl01, sm, spr, wig, TAU, refreshTint } from "./cell_kit";
import { sliceMat, vaultMat } from "./cell_slice";
import { labWallTex, labFloorTex, sulWallTex, sulFloorTex, roofTex, facadeTex } from "./cell_tex";
import { buildLab, buildPad, LabParts, PadParts } from "./cell_room";

const On = (x: number, y: number, z: number): V3 => [ONION[0] + x, ONION[1] + y, ONION[2] + z];
// ---------------- CONTRACTS (world metres; LOCAL = relative to ONION) ----------------
/** the cell building (local): floor y 0, ceiling y CELL.h (the roof slab on top, ~0.25 thick), side walls x0/x1, back
 *  wall front face z0, the open CUT front z1 (the cameras stand at z > 1.4, never in a wall) */
export const CELL = { x0: -2.4, x1: 2.4, z0: -1.2, z1: 1.0, h: 2.4, roof: 0.25 };
/** the DIVIDING WALL (local x range; full height + depth z0..z1). Its front face at z1 carries the props' plaque. */
export const WALL = { x0: -0.25, x1: 0.25 };
/** the two flats' home spots (world soles: cast draws ENZYME + SULFUR there) and the crash point in the middle */
export const ENZ_HOME: V3 = On(-1.05, 0, -0.2);
export const SUL_HOME: V3 = On(1.05, 0, -0.2);
export const MIX_AT: V3 = On(0, 0, 0.15);
/** the giant knife BLADE: a vertical steel plane through local x = BLADE_X at the wall's mid-depth (its flat faces
 *  ~+-x, its cutting edge DOWN, spanning z BLADE_Z), bladeY(id,t) = the world y of the edge. ADDED: the blade is YAWED
 *  by BLADE_YAW about the vertical through (BLADE_X, BLADE_PIVOT_Z) so the cameras (all near x 0, looking -z) see its
 *  steel flank instead of a hairline; it crosses the front face at x ~ +0.31 (clear of the plaque) and the back wall
 *  at x ~ -0.3. Timeline: hangs high (12 m), CREEPS down to 7 m on cellAt.shadow (312-322: its real shadow sweeps the
 *  roof), SLAMS to just under the floor on cellAt.blade ("cut" 325), twangs, then PULLS BACK OUT (338-352) so the
 *  crash at MIX_AT is clear. */
export const BLADE_X = 0, BLADE_Z: [number, number] = [-1.6, 1.4];
export const BLADE_YAW = 0.28, BLADE_PIVOT_Z = -0.1;
const T_UP0 = 338 / FPS, T_UP1 = 352 / FPS;
export const bladeY = (id: number, t: number) => {
  if (id !== 2) return 12;
  const c = cellAt(id, t);
  const down = 7.0 - (7.0 + 0.1) * c.blade;
  const hover = 12 - 5 * sm(c.shadow);
  const up = sm((t - T_UP0) / (T_UP1 - T_UP0));
  return (c.blade > 0 ? down : hover) + 12.1 * up * up;
};
/** 0..1 how broken the dividing wall is (0 whole, 1 a jagged gap the two can run through); its debris settles by 1 */
export const wallBreak = (id: number, t: number) => cellAt(id, t).crack;

// ---------------- the wall fracture (static layout) ----------------
const T_CRACK = W.walls - 0.05;                    // crack starts (s); the chunk clock is in frames after it
const hair = (y: number) => 0.025 * Math.sin(y * 7.0) + 0.012 * Math.sin(y * 23.0 + 1.0); // == the shader's hairline
/** the remnant's jagged bottom edge (left -> right); the plaque (y >= 1.29) stays on the remnant */
const TOPJ: [number, number][] = [[-0.25, 1.17], [-0.15, 1.25], [-0.06, 1.2], [hair(1.24), 1.24], [0.08, 1.27], [0.17, 1.19], [0.25, 1.22]];
const LAYERS = [1.0, 0.45, -0.1, -0.65, -1.2];      // z bounds of the 4 depth layers (front first)
type Chunk = { m: THREE.Mesh; c: THREE.Vector3; p1: THREE.Vector3; q1: THREE.Quaternion; ts: number; dur: number; hop: number; spin: THREE.Vector3; top: number; slot: THREE.Vector3; mat: THREE.MeshPhongMaterial; tint: THREE.Color; scl: THREE.Vector3 };
// (qa1) the settled rubble must read as broken onion-flesh lumps, not sugar cubes: each piece settles to its own
// squashed / slabby proportions, a real tilt, and its own bruised flesh tone (cream, straw, a pink skin tinge), and
// faceted crumbs spill round the two strips. The wall looks exactly as before until a piece starts to move.
const RUB_TINTS = ["#efdcae", "#e4cc9a", "#f4e6c2", "#e8c8b6", "#dfd6a2", "#ead0a2"];
const CRUMBS = 46;
const SC1 = 0.56, SCZ = 0.38; // crumble scale when settled (bits dust off; the long z bars crumble into chunky cubes)

export class Cell {
  root = new THREE.Group();
  private blade = new THREE.Group();
  private chunks: Chunk[] = []; private remnant: THREE.Mesh; private backer: THREE.Mesh;
  private roofL = new THREE.Group(); private roofR = new THREE.Group(); private roofAxis = new THREE.Vector3();
  private floorSlit: THREE.Mesh; private roofSlit: THREE.Mesh;
  private drops: THREE.InstancedMesh; private lab: LabParts; private pad: PadParts;
  private crumbs!: THREE.InstancedMesh; private crumbD: { p: THREE.Vector3; q: THREE.Quaternion; s: THREE.Vector3; t0: number; from: THREE.Vector3 }[] = [];
  private base = new THREE.Color("#f8e8c8"); private tv = new THREE.Vector3(); private tv2 = new THREE.Vector3(); private q = new THREE.Quaternion(); private qi = new THREE.Quaternion(); private m4 = new THREE.Matrix4(); private e = new THREE.Euler();
  constructor() {
    const G = new THREE.Group(); G.position.set(...ONION); this.root.add(G);
    const C0 = CELL, zf = C0.z1 - 0.01; // structure stops 1 cm behind the slice (no coplanar faces)
    const fleshD = imat("flesh", { color: "#ecdcb4", spec: 0.3, shin: 40, glow: 0.3 });
    // ---- the SLICE (the cut face) with our cell's opening (the two flats + the wall strip up to the ceiling) ----
    const FY = 1.98, R0 = 0.3, R1 = 0.1;
    const fil = (cx: number, cy: number, r: number, a0: number, a1: number, n: number) => { const o: [number, number][] = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n); o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return o; };
    const holeF: [number, number][] = [[C0.x0, 0], [C0.x1, 0],
      ...fil(C0.x1 - R0, FY - R0, R0, 0, Math.PI / 2, 7),
      ...fil(WALL.x1 + R1, FY + R1, R1, -Math.PI / 2, -Math.PI, 4),
      [WALL.x1, C0.h], [WALL.x0, C0.h],
      ...fil(WALL.x0 - R1, FY + R1, R1, 0, -Math.PI / 2, 4),
      ...fil(C0.x0 + R0, FY - R0, R0, Math.PI / 2, Math.PI, 7)];
    const outer: [number, number][] = [[-11, -7], [11, -7], [11, 2.65], [2.7, 2.65], [2.7, C0.h], [-2.7, C0.h], [-2.7, 2.65], [-11, 2.65]];
    G.add(mesh(shapeGeo(outer, [holeF], C0.z1), sliceMat(), 0, 0, 0, false));
    // the opening's REVEAL (the cut cell wall's thickness, 0.22 deep) along the flats' sides + fascia undersides
    const rv: THREE.BufferGeometry[] = [];
    for (let i = 1; i < holeF.length; i++) {
      const a = holeF[i], b = holeF[(i + 1) % holeF.length];
      if (Math.abs(a[1]) < 1e-3 && Math.abs(b[1]) < 1e-3) continue;                      // the floor edge
      if (Math.abs(a[0]) <= 0.2501 && Math.abs(b[0]) <= 0.2501) continue;                // the wall strip
      const g = new THREE.BufferGeometry(), z0 = C0.z1 - 0.22, z1 = zf;
      g.setAttribute("position", new THREE.Float32BufferAttribute([a[0], a[1], z1, b[0], b[1], z1, b[0], b[1], z0, a[0], a[1], z1, b[0], b[1], z0, a[0], a[1], z0], 3));
      g.computeVertexNormals(); rv.push(g);
    }
    G.add(mesh(merge(rv), imat("flesh", { color: "#f6ecd0", spec: 0.35, shin: 50, glow: 0.42, side: THREE.DoubleSide }), 0, 0, 0, false));
    // ---- the structure behind the slice: floor slab, back wall, side walls ----
    const box = (m: THREE.Material, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, shadow = true) => {
      const o = mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, shadow); G.add(o); return o;
    };
    box(fleshD, -2.7, -0.4, C0.z0 - 0.3, 2.7, -0.005, zf);
    box(fleshD, -2.7, 0, C0.z0 - 0.3, 2.7, C0.h, C0.z0 - 0.02);
    box(fleshD, -2.7, 0, C0.z0, C0.x0 - 0.005, C0.h, zf);
    box(fleshD, C0.x1 + 0.005, 0, C0.z0, 2.7, C0.h, zf);
    // room skins: wallpapers on the back + side walls, floors, the ceiling (1-2 cm off the structure)
    const pap = (tex: THREE.Texture, w: number) => { const t = tex.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w, 1); t.needsUpdate = true; return imat("plain", { map: t, spec: 0.08, shin: 10, glow: 0.16 }); };
    const lw = WALL.x0 - C0.x0, rwW = C0.x1 - WALL.x1, dz = zf - C0.z0;
    G.add(mesh(new THREE.PlaneGeometry(lw, C0.h), pap(labWallTex(), lw), (C0.x0 + WALL.x0) / 2, C0.h / 2, C0.z0, false));
    G.add(mesh(new THREE.PlaneGeometry(rwW, C0.h), pap(sulWallTex(), rwW), (WALL.x1 + C0.x1) / 2, C0.h / 2, C0.z0, false));
    const sideL = mesh(new THREE.PlaneGeometry(dz, C0.h), pap(labWallTex(), dz), C0.x0, C0.h / 2, (C0.z0 + zf) / 2, false); sideL.rotation.y = Math.PI / 2; G.add(sideL);
    const sideR = mesh(new THREE.PlaneGeometry(dz, C0.h), pap(sulWallTex(), dz), C0.x1, C0.h / 2, (C0.z0 + zf) / 2, false); sideR.rotation.y = -Math.PI / 2; G.add(sideR);
    const flr = (tex: THREE.Texture, x0: number, x1: number) => {
      const t = tex.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x1 - x0, dz); t.needsUpdate = true;
      const f = mesh(new THREE.PlaneGeometry(x1 - x0, dz), imat("plain", { map: t, spec: 0.25, shin: 30, glow: 0.12 }), (x0 + x1) / 2, 0.002, (C0.z0 + zf) / 2, false);
      f.rotation.x = -Math.PI / 2; G.add(f);
    };
    flr(labFloorTex(), C0.x0, WALL.x0 - 0.001); flr(sulFloorTex(), WALL.x1 + 0.001, C0.x1);
    const wf = mesh(new THREE.PlaneGeometry(WALL.x1 - WALL.x0, dz), imat("flesh", { color: "#efe2c0", glow: 0.3 }), 0, 0.001, (C0.z0 + zf) / 2, false); wf.rotation.x = -Math.PI / 2; G.add(wf);
    const sk: THREE.BufferGeometry[] = [at(new THREE.BoxGeometry(lw, 0.07, 0.02), (C0.x0 + WALL.x0) / 2, 0.035, C0.z0 + 0.01), at(new THREE.BoxGeometry(rwW, 0.07, 0.02), (WALL.x1 + C0.x1) / 2, 0.035, C0.z0 + 0.01)];
    G.add(mesh(merge(sk), imat("wood", { color: "#8a5a32" })));
    // ---- the ROOF: two halves split along the blade's line (they sag apart on the cut); casts shadows ----
    const tz = Math.tan(BLADE_YAW), cutX = (z: number) => BLADE_X + (z - BLADE_PIVOT_Z) * tz;
    const zb = C0.z0 - 0.3, zF = C0.z1;
    const roofM = imat("flesh", { color: "#f2e4c0", spec: 0.3, glow: 0.38 }), tar = roofTex().clone(); tar.wrapS = tar.wrapT = THREE.RepeatWrapping; tar.needsUpdate = true;
    const tarM = imat("plain", { map: tar, spec: 0.1, glow: 0.1 });
    const lip = imat("plain", { color: "#9a3a7a", spec: 0.5, shin: 40, glow: 0.15 });
    const ceilM = imat("flesh", { color: "#f8f0dc", glow: 0.55 });
    const mkHalf = (sgn: number, P: THREE.Group) => {
      const px = sgn * 2.7; P.position.set(px, C0.h, 0); G.add(P);
      const xa = cutX(zb), xb = cutX(zF);
      const poly: [number, number][] = sgn < 0 ? [[-2.7, -zF], [-2.7, -zb], [xa, -zb], [xb, -zF]] : [[xb, -zF], [xa, -zb], [2.7, -zb], [2.7, -zF]];
      const loc = poly.map((p) => [p[0] - px, p[1]] as [number, number]);
      const slab = (y0: number, y1: number) => { const g = prismGeo(loc, y0, y1, v3(0, 0, 0)); g.rotateX(-Math.PI / 2); g.deleteAttribute("aE"); g.deleteAttribute("aRest"); return g; };
      P.add(mesh(slab(0, C0.roof), roofM, 0, 0, 0, true));
      const tp = slab(C0.roof + 0.004, C0.roof + 0.012);
      { const p = tp.getAttribute("position"), uv: number[] = []; for (let i = 0; i < p.count; i++) uv.push(p.getX(i) + px, -p.getZ(i)); tp.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); }
      P.add(mesh(tp, tarM, 0, 0, 0, true));
      // the ceiling under this half (rides with it)
      const cg = slab(-0.012, -0.004); P.add(mesh(cg, ceilM, 0, 0, 0, false));
      const x0 = sgn < 0 ? -2.7 : xb, x1 = sgn < 0 ? xb : 2.7;
      P.add(mesh(rbox(x1 - x0 - 0.02, 0.05, 0.05, 0.02), lip, (x0 + x1) / 2 - px, C0.roof, zF - 0.03));
    };
    mkHalf(-1, this.roofL); mkHalf(1, this.roofR);
    this.roofAxis.set(Math.sin(BLADE_YAW), 0, Math.cos(BLADE_YAW)).normalize();
    { // roof dressing: a brick CHIMNEY (left half), a TV AERIAL + a tiny satellite dish (right half)
      this.roofL.add(mesh(rbox(0.26, 0.42, 0.26, 0.03), imat("plain", { color: "#c86a4a", spec: 0.1, glow: 0.1 }), -1.55 + 2.7, C0.roof + 0.21, -0.6));
      this.roofL.add(mesh(rbox(0.32, 0.05, 0.32, 0.02), imat("plain", { color: "#8a4a3a" }), -1.55 + 2.7, C0.roof + 0.44, -0.6));
      const al = imat("metal", { color: "#b0b8c4", spec: 0.8, shin: 70 });
      const ax = 1.55 - 2.7, ae: THREE.BufferGeometry[] = [rodGeo(v3(ax, C0.roof, -0.7), v3(ax, C0.roof + 0.75, -0.7), 0.012, 6)];
      for (let i = 0; i < 4; i++) { const y = C0.roof + 0.45 + i * 0.08, w = 0.3 - i * 0.05; ae.push(rodGeo(v3(ax - w, y, -0.7), v3(ax + w, y, -0.7), 0.007, 5)); }
      this.roofR.add(mesh(merge(ae), al));
      const dish = mesh(new THREE.SphereGeometry(0.16, 16, 8, 0, TAU, 0, 1.1), imat("plain", { color: "#f0ece4", spec: 0.4, side: THREE.DoubleSide }), 2.05 - 2.7, C0.roof + 0.24, -0.2);
      dish.rotation.set(-1.0, -0.6, 0); this.roofR.add(dish);
      this.roofR.add(mesh(rodGeo(v3(2.05 - 2.7, C0.roof, -0.22), v3(2.05 - 2.7, C0.roof + 0.2, -0.2), 0.012, 6), al));
    }
    // the slits the blade leaves (a dark line on the floor, a glowing line in the ceiling): shown once it has passed
    const sLen = dz / Math.cos(BLADE_YAW);
    this.floorSlit = new THREE.Mesh(new THREE.PlaneGeometry(0.035, sLen), new THREE.MeshBasicMaterial({ color: "#2a1424", polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    this.floorSlit.rotation.set(-Math.PI / 2, 0, BLADE_YAW); this.floorSlit.position.set(cutX((C0.z0 + zf) / 2), 0.004, (C0.z0 + zf) / 2); G.add(this.floorSlit);
    this.roofSlit = new THREE.Mesh(new THREE.PlaneGeometry(0.05, sLen), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.3) }));
    this.roofSlit.rotation.set(Math.PI / 2, 0, -BLADE_YAW); this.roofSlit.position.set(cutX((C0.z0 + zf) / 2), C0.h - 0.02, (C0.z0 + zf) / 2); this.roofSlit.layers.set(NOINK); G.add(this.roofSlit);
    // ---- the DIVIDING WALL: a jagged REMNANT (top, keeps the plaque) + pre-fractured CHUNKS (bottom) ----
    const chunkM = imat("chunk", { color: "#f8e8c8", spec: 0.45, shin: 60, glow: 0.5 });
    const remPoly: [number, number][] = [[WALL.x0, C0.h], ...TOPJ, [WALL.x1, C0.h]];
    const rg = prismGeo(remPoly, C0.z0 - 0.02, C0.z1, v3(0, 0, 0));
    { // only the jagged bottom edge carries crack lines (no lines along the top + sides)
      const e = rg.getAttribute("aE") as THREE.BufferAttribute, p = rg.getAttribute("aRest") as THREE.BufferAttribute;
      for (let i = 0; i < e.count; i += 3) if (e.getX(i) === 1 && e.getX(i + 1) === 0 && Math.max(p.getY(i + 1), p.getY(i + 2)) > 1.4) { e.setX(i + 1, 1); e.setX(i + 2, 1); }
    }
    // a backer 6 mm behind the wall's face: any seam pixel between the fractured chunks shows flesh, not the next depth
    // layer (no ink specks); removed before the first chunk moves
    this.backer = mesh(new THREE.PlaneGeometry(WALL.x1 - WALL.x0 - 0.002, 1.3), imat("flesh", { color: "#f8e8c8", glow: 0.5 }), 0, 0.65, C0.z1 - 0.006, false);
    this.backer.receiveShadow = false; G.add(this.backer);
    this.remnant = mesh(rg, chunkM, 0, 0, 0, true); this.remnant.receiveShadow = false; G.add(this.remnant); // (no acne along the fracture seams)
    const seam = (y0: number, y1: number): [number, number][] => { const n = Math.max(2, Math.ceil((y1 - y0) / 0.08)), o: [number, number][] = []; for (let i = 0; i <= n; i++) { const y = lerp(y0, y1, i / n); o.push([hair(y), y]); } return o; };
    // slots (x is |x|; sign = side): front strip rows 0.9 (layer 0) + 0.75 (layer 1), 3 floor + 1 stacked per side;
    // back strip rows -0.56/-0.74 (layer 2) + -0.92/-1.1 (layer 3), 2 x 2 per side
    let li = 0;
    for (let L = 0; L < 4; L++) {
      const z1 = LAYERS[L], z0 = LAYERS[L + 1];
      const rows = [0, 0.3 + 0.05 * (h1(L * 7 + 1) - 0.5), 0.62 + 0.06 * (h1(L * 7 + 2) - 0.5), 0.92 + 0.05 * (h1(L * 7 + 3) - 0.5)];
      const ry = (k: number, x: number) => rows[k] + 0.045 * Math.sin(x * 19 + k * 3.1 + L * 1.7) + 0.012 * Math.sin(x * 47 + k);
      const ys = (k: number) => (k === 0 ? 0 : k === 4 ? 1.24 : ry(k, 0));
      /** boundary k on one side, listed outer -> seam (seam point excluded) */
      const bnd = (k: number, s: number): [number, number][] => {
        if (k === 0) return [[s * 0.25, 0]];
        if (k === 4) return s < 0 ? TOPJ.slice(0, 3) : TOPJ.slice(4).reverse();
        return [0.25, 0.13, 0.05].map((x) => [s * x, ry(k, s * x)] as [number, number]);
      };
      for (let k = 0; k < 4; k++) for (const side of [-1, 1]) {
        const sm0 = seam(ys(k), ys(k + 1));
        const poly: [number, number][] = side < 0
          ? [...bnd(k, -1), ...sm0, ...bnd(k + 1, -1).reverse()]
          : [...bnd(k, 1).reverse(), ...bnd(k + 1, 1), ...sm0.slice().reverse()];
        let cx = 0, cy = 0; for (const p of poly) { cx += p[0]; cy += p[1]; } cx /= poly.length; cy /= poly.length;
        const c = v3(cx, cy, (z0 + z1) / 2);
        const g = prismGeo(poly, z0, z1, v3(0, 0, 0));
        const cm = chunkM.clone(); cm.onBeforeCompile = chunkM.onBeforeCompile; cm.customProgramCacheKey = chunkM.customProgramCacheKey; // own colour, shared program
        const m = mesh(g, cm, 0, 0, 0, true); m.receiveShadow = false; G.add(m);
        const scl = v3(SC1 * (0.85 + 0.45 * h1(li + 51)), SC1 * (0.6 + 0.45 * h1(li + 53)), SCZ * (0.9 + 0.7 * h1(li + 57)));
        // slots: layer 0 -> the front strip (z 0.86: 3 on the floor + 1 stacked per side); layers 2 + 3 -> the back
        // strip (4 rows x 2 per side); layer 1 crosses the lane last and stacks on the back rows
        let slot: THREE.Vector3;
        if (L === 0) slot = k === 3 ? v3(side * 0.42, 1, 0.86) : v3(side * [1.0, 0.62, 0.22][k], 0, 0.86);
        else if (L === 1) slot = v3(side * 0.42, 1, [-0.56, -0.74, -0.92, -1.1][k]);
        else { const zr = L === 2 ? [-0.56, -0.74] : [-0.92, -1.1]; slot = v3(side * (k < 2 ? 0.62 : 0.22), 0, zr[k % 2]); }
        const roll = h1(li * 3 + 5) < 0.5 ? 0 : Math.PI / 2;
        const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler((h1(li + 11) - 0.5) * 0.62, Math.PI / 2 + (h1(li + 13) - 0.5) * 0.9, roll + (h1(li + 17) - 0.5) * 0.55, "YXZ"));
        const gp = g.getAttribute("position"), tv = new THREE.Vector3(); let minY = 1e9, maxY = -1e9;
        for (let i = 0; i < gp.count; i++) { tv.set(gp.getX(i) - c.x, gp.getY(i) - c.y, gp.getZ(i) - c.z).multiply(scl).applyQuaternion(q1); minY = Math.min(minY, tv.y); maxY = Math.max(maxY, tv.y); }
        const p1 = v3(slot.x + (h1(li + 19) - 0.5) * 0.04, -minY + 0.002, slot.z + (h1(li + 23) - 0.5) * 0.02);
        const ts = 5 + [0, 4.0, 1.4, 2.2][L] + k * 0.8 + h1(li + 29) * 1.0;
        const dur = 8 + 5 * (cy / 1.25) + (L === 1 ? 3 : 0.5 * L);
        this.chunks.push({ m, c, p1, q1, ts, dur, hop: 0.1 + 0.06 * h1(li + 31) + (k === 0 ? 0.08 : 0) + (L === 1 ? 0.25 : 0), spin: v3((h1(li + 37) - 0.5) * 2, (h1(li + 41) - 0.5) * 2, (h1(li + 43) - 0.5) * 2), top: maxY - minY, slot, mat: cm, tint: new THREE.Color(RUB_TINTS[li % RUB_TINTS.length]), scl });
        li++;
      }
    }
    // stacked pieces rest on the two floor pieces under them
    for (const k of this.chunks) if (k.slot.y > 0.5) {
      let base = 0;
 for (const o of this.chunks) if (o.slot.y < 0.5 && o.slot.z === k.slot.z && Math.sign(o.slot.x) === Math.sign(k.slot.x) && Math.abs(Math.abs(o.slot.x) - 0.42) < 0.25) base = Math.max(base, o.top);
      k.p1.y += base - 0.01;
    }
    // ---- the BLADE (local frame: u along +z, up +y, thickness x; the edge at y 0) ----
    {
      const B = this.blade; G.add(B);
      const H = 2.95, T = 0.07, U0 = BLADE_Z[0] - BLADE_PIVOT_Z, U1 = BLADE_Z[1] - BLADE_PIVOT_Z, N = 40;
      const top = (u: number) => { const s = (u - U0) / (U1 - U0); return s < 0.28 ? lerp(0.25, H, Math.sqrt(sm(s / 0.28))) : H; };
      const bot = (u: number) => { const s = (u - U0) / (U1 - U0); return s < 0.2 ? 0.25 * (1 - s / 0.2) ** 2 : 0; };
      const P: number[] = [];
      const ring = (u: number) => { const b = bot(u), tp = top(u), bv = b + Math.min(0.42, (tp - b) * 0.4); return [[0, b], [T / 2, bv], [T / 2, tp], [-T / 2, tp], [-T / 2, bv]] as [number, number][]; };
      for (let i = 0; i < N; i++) {
        const ua = lerp(U0, U1, i / N), ub = lerp(U0, U1, (i + 1) / N), ra = ring(ua), rb = ring(ub);
        for (let j = 0; j < 5; j++) {
          const a0 = ra[j], a1 = ra[(j + 1) % 5], b0 = rb[j], b1 = rb[(j + 1) % 5];
          P.push(a0[0], a0[1], ua, b1[0], b1[1], ub, b0[0], b0[1], ub, a0[0], a0[1], ua, a1[0], a1[1], ua, b1[0], b1[1], ub);
        }
      }
      const re = ring(U1); for (let j = 1; j < 4; j++) P.push(re[0][0], re[0][1], U1, re[j][0], re[j][1], U1, re[j + 1][0], re[j + 1][1], U1);
      const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); bg.computeVertexNormals();
      B.add(mesh(bg, imat("metal", { color: "#dfe6ee", spec: 1.0, shin: 120, fl: 0.6 }), 0, 0, 0, true));
      // the riveted BOLSTER at the heel + the wooden HANDLE rising up-forward out of frame
      const hx = U1 - 0.05;
      const bol = mesh(rbox(0.16, 0.3, 0.36, 0.05), imat("metal", { color: "#c8d0da", spec: 1.0, shin: 100 }), 0, H + 0.02, hx); bol.rotation.x = -0.62; B.add(bol);
      const handle = new THREE.Group(); handle.position.set(0, H + 0.1, hx + 0.08); handle.rotation.x = -0.62; B.add(handle);
      handle.add(mesh(rbox(0.13, 2.4, 0.34, 0.06), imat("wood", { color: "#7a4422", spec: 0.3 }), 0, 1.3, 0));
      const rv2: THREE.BufferGeometry[] = []; for (const y of [0.45, 1.25, 2.05]) for (const s of [-1, 1]) rv2.push(at(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 14).rotateZ(Math.PI / 2), s * 0.068, y, 0));
      handle.add(mesh(merge(rv2), imat("metal", { color: "#e8c070", spec: 1.0, shin: 90 })));
      B.rotation.y = BLADE_YAW; B.position.set(BLADE_X, 12, BLADE_PIVOT_Z);
    }
    // juice droplets flicked off the blade on the slam (instanced, pure function of time)
    this.drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.028, 10, 8).scale(1, 1.35, 1), imat("plain", { color: "#eaf6ff", spec: 1.0, shin: 90, glow: 0.6 }), 10);
    G.add(this.drops);
    { // (qa1) faceted CRUMBS spilling round the rubble strips (outside the running lane), each popping out of the wall
      // with a chunk and rolling to rest (scale grows from 0: no pops)
      const cg = new THREE.IcosahedronGeometry(1, 0);
      this.crumbs = new THREE.InstancedMesh(cg, imat("flesh", { color: "#ffffff", spec: 0.3, shin: 40, glow: 0.28 }), CRUMBS);
      const col = new THREE.Color();
      for (let i = 0; i < CRUMBS; i++) {
        const side = i % 2 ? 1 : -1, back = h1(i + 201) < 0.5, r = 0.018 + 0.03 * h1(i + 203) ** 1.5;
        const x = side * (0.12 + 1.0 * h1(i + 205)), z = back ? -0.5 - 0.65 * h1(i + 207) : 0.72 + 0.26 * h1(i + 209);
        const s = v3(r * (0.8 + 0.6 * h1(i + 211)), r * (0.5 + 0.4 * h1(i + 213)), r * (0.8 + 0.6 * h1(i + 215)));
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(h1(i + 217) * TAU, h1(i + 219) * TAU, h1(i + 221) * TAU));
        this.crumbD.push({ p: v3(x, s.y * 0.75, z), q, s, t0: 3 + 18 * h1(i + 223), from: v3(side * 0.12 * h1(i + 225), 0.2 + 0.9 * h1(i + 227), back ? -0.4 : 0.9) });
        col.set(RUB_TINTS[(i * 7) % RUB_TINTS.length]).multiplyScalar(0.92 + 0.1 * h1(i + 229)); this.crumbs.setColorAt(i, col);
        this.m4.makeScale(0, 0, 0); this.crumbs.setMatrixAt(i, this.m4);
      }
      this.crumbs.castShadow = false; this.crumbs.receiveShadow = true; G.add(this.crumbs);
    }
    // ---- the rooms' dressing ----
    this.lab = buildLab(G, C0.z0); this.pad = buildPad(G, C0.z0);
    // ---- above: the onion-layer VAULT + rows of neighbour cells climbing away behind ours ----
    {
      const R = 10.5, yc = -2.0, A = 1.25, NA = 64, NZ = 24, z0 = C0.z1, z1 = -40;
      const P: number[] = [], AA: number[] = [], I: number[] = [];
      for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NA; i++) { const a = -A + (2 * A * i) / NA, z = lerp(z0, z1, j / NZ); P.push(R * Math.sin(a), yc + R * Math.cos(a), z); AA.push(a); }
      for (let j = 0; j < NZ; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + 1, c = a + NA + 1, d = c + 1; I.push(a, b, c, b, d, c); }
      const vg = new THREE.BufferGeometry(); vg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); vg.setAttribute("aA", new THREE.Float32BufferAttribute(AA, 1)); vg.setIndex(I); vg.computeVertexNormals();
      const vm = vaultMat(); vm.side = THREE.DoubleSide;
      G.add(mesh(vg, vm, 0, 0, 0, false));
      const rb: THREE.BufferGeometry[] = [];
      for (let z = -1.6; z > -40; z -= 2.6) { const tg = new THREE.TorusGeometry(R - 0.06, 0.07, 6, 64, 2 * A); tg.rotateZ(Math.PI / 2 - A); tg.translate(0, yc, z); rb.push(tg); }
      G.add(mesh(merge(rb), imat("flesh", { color: "#e8c890", glow: 0.9, spec: 0.2 }), 0, 0, 0, false));
      const ring = new THREE.RingGeometry(R, R + 0.45, 64, 1, Math.PI / 2 - A, 2 * A); ring.translate(0, yc, C0.z1);
      G.add(mesh(ring, imat("flesh", { color: "#f6ecd0", glow: 0.5, side: THREE.DoubleSide }), 0, 0, 0, false));
      const ring2 = new THREE.RingGeometry(R + 0.45, R + 0.53, 64, 1, Math.PI / 2 - A, 2 * A); ring2.translate(0, yc, C0.z1);
      G.add(mesh(ring2, imat("plain", { color: "#9a3a7a", glow: 0.2, side: THREE.DoubleSide }), 0, 0, 0, false));
      // neighbour cells: rows climbing back under the vault (instanced bodies + roofs + facade cards)
      const vaultY = (x: number) => (Math.abs(x) >= R ? -99 : yc + Math.sqrt(R * R - x * x));
      const spots: THREE.Matrix4[] = [], facs: THREE.Matrix4[][] = [[], [], [], []];
      for (let r = 1; r <= 3; r++) for (let cI = -2; cI <= 2; cI++) {
        const x = cI * 5.4 + (r % 2 ? 2.7 : 0), y = 1.55 * r - 0.35, z = -0.25 - 3.0 * r;
        if (y + 3.5 > vaultY(Math.abs(x) + 2.7)) continue;
        spots.push(new THREE.Matrix4().makeTranslation(x, y + 1.475, z));
        facs[(r * 3 + cI + 8) % 4].push(new THREE.Matrix4().makeTranslation(x, y + 1.6, z + 1.28));
      }
      const bodies = new THREE.InstancedMesh(new THREE.BoxGeometry(5.3, 2.95, 2.5), imat("flesh", { color: "#f0e2bc", glow: 0.5, spec: 0.2 }), spots.length);
      spots.forEach((m, i) => bodies.setMatrixAt(i, m)); bodies.receiveShadow = true; G.add(bodies);
      const roofs = new THREE.InstancedMesh(merge([at(new THREE.BoxGeometry(5.4, 0.12, 2.6), 0, 1.53, 0), at(rbox(0.3, 0.4, 0.3, 0.03), -1.3, 1.78, -0.4), at(new THREE.BoxGeometry(5.42, 0.06, 0.06), 0, 1.6, 1.28)]), imat("plain", { color: "#b86a8a", spec: 0.2, glow: 0.2 }), spots.length);
      spots.forEach((m, i) => roofs.setMatrixAt(i, m)); G.add(roofs);
      facs.forEach((list, v) => {
        if (!list.length) return;
        const fm = new THREE.InstancedMesh(new THREE.PlaneGeometry(4.8, 2.4), imat("plain", { map: facadeTex(v), glow: 0.55, spec: 0.05 }), list.length);
        list.forEach((m, i) => fm.setMatrixAt(i, m)); G.add(fm);
      });
    }
    G.traverse((o) => { o.frustumCulled = false; });
  }

  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    this.root.visible = SHOTS[id - 1].place === "onion";
    if (!this.root.visible) return;
    IU.uT.value = t; refreshTint([2.0, 1.8, 1.3], 0.6);
    const c = cellAt(id, t);
    const fc = (t - T_CRACK) * FPS;                                    // frames since the crack started
    // ---- the blade ----
    const by = bladeY(id, t), tSlam = W.cut + 0.04;
    const twang = c.blade >= 1 ? 0.05 * wig(t - tSlam, 34, 0.16) : 0;
    this.blade.visible = by < 11.9;
    this.blade.position.set(BLADE_X, by, BLADE_PIVOT_Z);
    this.blade.rotation.set(0, BLADE_YAW, twang);
    // ---- roof halves sag apart on the slam (spring), slits appear once the blade has passed ----
    const hitRoof = W.cut - 0.08 + 0.12 * 0.4, hitFloor = W.cut + 0.04;
    const sag = 0.04 * spr(t - hitRoof, 6, 18);
    this.roofL.quaternion.setFromAxisAngle(this.roofAxis, sag);
    this.roofR.quaternion.setFromAxisAngle(this.roofAxis, -sag);
    this.roofSlit.visible = t > hitRoof; this.floorSlit.visible = t > hitFloor;
    // ---- juice droplets: flicked off the blade on the slam, fall + shrink as they land ----
    for (let i = 0; i < 10; i++) {
      const tau = t - (hitRoof + 0.02 * i), life = 0.75 + 0.2 * h1(i);
      if (id === 2 && tau > 0 && tau < life) {
        const u = (h1(i + 3) - 0.5) * 2.4, vy = 1.4 + 1.4 * h1(i + 5), vx = (h1(i + 7) > 0.5 ? 1 : -1) * (0.6 + 0.7 * h1(i + 9));
        const x = BLADE_X + u * Math.sin(BLADE_YAW) + vx * tau, z = BLADE_PIVOT_Z + u * Math.cos(BLADE_YAW) * 0.6 + 0.3, y = 2.1 + vy * tau - 4.9 * tau * tau;
        const s = Math.min(1, tau / 0.05) * sm((y - 0.02) / 0.15) * sm((life - tau) / 0.1);
        this.m4.compose(new THREE.Vector3(x, Math.max(0.02, y), z), this.qi.identity(), new THREE.Vector3(s, s, s));
      } else this.m4.makeScale(0, 0, 0);
      this.drops.setMatrixAt(i, this.m4);
    }
    this.drops.instanceMatrix.needsUpdate = true;
    // ---- the wall: hairline glow, crack lines growing, chunks falling ----
    IU.uK.value.set(fc < 0 ? 0 : 1.7 * sm(fc / 8), 1 - sm(fc / 5), 1, 0);
    IU.uKo.value.set(0.02, 0.62);
    const shake = fc > 0 && fc < 14 ? 0.004 * Math.sin(f * 2.7) * (1 - fc / 14) : 0;
    this.remnant.position.set(shake, 0, 0);
    this.backer.visible = fc < 4.5;
    for (let i = 0; i < this.chunks.length; i++) {
      const k = this.chunks[i], m = k.m, tau = fc - k.ts;
      if (tau <= 0) { m.position.set(fc > 0 ? shake * (1 + (i % 3)) : 0, 0, 0); m.quaternion.identity(); m.scale.setScalar(1); k.mat.color.copy(this.base); continue; }
      const u = cl01(tau / k.dur), ue = 1 - (1 - u) * (1 - u);
      const x = lerp(k.c.x, k.p1.x, ue), z = lerp(k.c.z, k.p1.z, ue);
      let y = lerp(k.c.y, k.p1.y, u * u) + k.hop * Math.sin(Math.PI * Math.min(1, u * 1.15));
      const tumble = Math.sin(Math.PI * u) * 0.9;
      this.e.set(k.spin.x * tumble, k.spin.y * tumble, k.spin.z * tumble); this.q.setFromEuler(this.e);
      m.quaternion.identity().slerp(k.q1, sm(u)).premultiply(this.q);
      const v = (tau - k.dur) / 7;
      if (v > 0 && v < 1) { y += 0.03 * Math.sin(Math.PI * v) * (1 - v); this.e.set(0.07 * Math.sin(Math.PI * v * 2) * (1 - v), 0, 0); this.q.setFromEuler(this.e); m.quaternion.multiply(this.q); }
      { const k2 = sm(u * 1.2); m.scale.set(lerp(1, k.scl.x, k2), lerp(1, k.scl.y, k2), lerp(1, k.scl.z, k2)); }
      k.mat.color.copy(this.base).lerp(k.tint, sm(u * 1.4));
      // the geometry is in rest coords: place the piece's centre c at (x, y, z) under its rotation + scale
      this.tv.copy(k.c).multiply(m.scale).applyQuaternion(m.quaternion);
      m.position.set(x - this.tv.x, y - this.tv.y, z - this.tv.z);
    }
    for (let i = 0; i < CRUMBS; i++) {
      const d = this.crumbD[i], tau = fc - d.t0;
      if (tau <= 0) { this.m4.makeScale(0, 0, 0); this.crumbs.setMatrixAt(i, this.m4); continue; }
      const u = cl01(tau / 9), ue = 1 - (1 - u) * (1 - u), g = sm(tau / 4);
      this.tv.set(lerp(d.from.x, d.p.x, ue), lerp(d.from.y, d.p.y, u * u) + 0.06 * Math.sin(Math.PI * u), lerp(d.from.z, d.p.z, ue));
      this.e.set(3 * (1 - u), 2 * (1 - u), 0); this.q.setFromEuler(this.e).multiply(d.q);
      this.m4.compose(this.tv, this.q, this.tv2.copy(d.s).multiplyScalar(g)); this.crumbs.setMatrixAt(i, this.m4);
    }
    this.crumbs.instanceMatrix.needsUpdate = true;
    // ---- room life: the lab clock ticks, the lava lamp blobs, the fan + stink lines ----
    this.lab.hand.rotation.z = -Math.floor(t) * (TAU / 60) - 0.3;
    this.pad.fan.rotation.z = -t * 14;
    this.pad.blobs.forEach((b, i) => { const ph = (t * 0.22 + i / 3) % 1; b.position.y = 0.48 + 0.22 * ph; b.scale.set(1 + 0.25 * Math.sin(t * 2 + i), 1.2 + 0.4 * Math.sin(t * 1.3 + i * 2), 1); });
    this.pad.stink.forEach((s, i) => {
      const p = (s.geometry as THREE.BufferGeometry).getAttribute("position") as THREE.BufferAttribute;
      const ox = i < 2 ? 0.66 : 1.4, oy = i < 2 ? 0.42 + 0.06 * i : 0.66, oz = i < 2 ? 0.58 : -0.66;
      for (let j = 0; j < p.count; j++) {
        const s0 = (j % 25) / 24, row = Math.floor(j / 25), along = s0 * 0.5;
        const wav = 0.035 * Math.sin(s0 * 12 - t * 6 + i * 2) * s0, yy = (row ? 0.009 : -0.009) * (1 - 0.6 * s0);
        if (i < 2) p.setXYZ(j, ox - along * 0.9, oy + wav + yy + along * 0.15, oz - along * 0.35);
        else p.setXYZ(j, ox + wav * 0.8 + yy, oy + along * 0.9, oz + 0.05 * Math.sin(s0 * 5 + t * 2));
      }
      p.needsUpdate = true;
    });
    // ---- fake lights (world): the lab tube (cool), Sulfur's bulb (warm), a front fill, the event light ----
    const P = IU.uPLp.value, Cc = IU.uPLc.value, Rr = IU.uPLr.value;
    const red = sm((t - (W.but - 0.05)) / 0.4) * (1 - c.mix), mix = c.mix;
    P[0].set(ONION[0] - 1.2, 2.0, -0.3); Cc[0].set(0.75, 0.82, 0.95).multiplyScalar(1 - 0.5 * red); Rr[0] = 1.5;
    P[1].set(ONION[0] + 0.95, 1.95, -0.3); Cc[1].set(1.0, 0.72, 0.32).multiplyScalar(1 - 0.5 * red); Rr[1] = 1.4;
    P[2].set(ONION[0], 1.7, 3.2); Cc[2].set(0.42, 0.36, 0.26); Rr[2] = 3.2;
    const pulse = 0.85 + 0.15 * Math.sin(t * 9);
    P[3].set(ONION[0], 0.9, 0.2);
    Cc[3].set(lerp(1.4 * red, 0.9, mix) * pulse, lerp(0.15 * red, 1.3, mix) * pulse, lerp(0.1 * red, 0.6, mix) * pulse);
    Rr[3] = 1.2 + 0.6 * mix;
  }
}
