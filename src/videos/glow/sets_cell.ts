// OWNER: agent a (sets). THE CELL (local to CELL; shot 2: look "cell"). A ROUND, COSY, rosy-peach cartoon FURNACE ROOM inside one of BEAN's
// cheek cells, lit by the WORLD rig (two-tone + the shadow map: the low sun CELL_SUN 265 / 8 sits BEHIND the back wall and only shines in
// through the two portholes: a backlight) + lightfx (the furnace fire, the hanging bulb, the porthole beams).
//   SHELL: soft QUILTED membrane-cushion walls (real pillow puffs: a smooth displacement per 0.6 m panel, a button at every crossing; cute,
//     never anatomical, nothing wet), straight up to WALL_TOP, then a smooth ribbed DOME peaking at CL_CEIL (a superellipse vault: the walls
//     curve into it); a big round ROOF HATCH (HATCH_R) round the chimney with a brass coaming + its lid propped open, the sky above it (the
//     chimney top + the photon puffs show through it in C2wide); a darker rosy rounded-tile floor; baked violet AO; the front wall.
//   THE TWO ROUND PORTHOLES (back wall, PORT_C, PORT_D across): smooth bulkhead plates round them (framed), a short tunnel through the thick
//     wall, a THICK BRASS RIM with rivets; OUTSIDE: the world sky (cell look), THE LOW SUN as a cartoon disc seen through the LEFT porthole
//     (CELL_SUN_P, on the line from C2wide), and THE NEIGHBOURING CELLS: rosy quilted domes with lit round windows + a chimney each
//     (chimney top neighbourChimney(i): props_glphoton puffs there). Extra filler domes stand on the porthole sight lines from C2wide
//     (NB_FILL; dropped when a NEIGHBOURS entry is already near: see the report's proposed NEIGHBOURS).
//   DRESSING: copper pipes along both side walls with round dials (no numbers) + red valve wheels, a coal-scuttle food bin (round apples) in
//     the back-right corner, a little tool rack (left wall), the hanging bulb's ceiling rose + cord + brass socket + glass bulb (CELL_BULB;
//     its glow is lightfx's).
// The watermark corner (inWatermarkOf([2])) = plain wall / dome only: dressing there is dropped. Keep clear: the furnace + chimney +
// conveyor + lever (body's), the crate (props'), the workers (cast's) + their reach, the chimney's photon column (props').
import * as THREE from "three";
import { CELL, CHIMNEY_TOP } from "./story";
import { CELLD, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts, ellPts, funnel } from "./sets_kit";
import { hm, rep2 } from "./sets_mat";
import { cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, ellRing } from "./sets_glkit";
import * as T from "./sets_gltex";

const H = CELLD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
/** the walls rise straight to WALL_TOP, then the dome vaults up to CL_CEIL */
export const WALL_TOP = 3.0;
/** the round roof hatch round the chimney (local centre x / z = CHIMNEY_TOP's) */
export const HATCH_R = 0.7;
const TH = 0.3;                               // the back wall's thickness (the porthole tunnels)
const PQ = 0.6;                               // the quilt panel pitch (m)
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(CELL[0] + x, CELL[1] + y, CELL[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([2], W(x, y, z), rad);
const XC = (X0 + X1) / 2, ZC = (BZ + FZ) / 2, HX = (X1 - X0) / 2, HZ = (FZ - BZ) / 2;
/** the dome's height at (x, z): a superellipse vault, vertical where it meets the walls */
export const domeY = (x: number, z: number) => {
  const ax = Math.abs(x - XC) / HX, az = Math.abs(z - ZC) / HZ, q = Math.pow(ax ** 4 + az ** 4, 0.25);
  return WALL_TOP + (CEIL - WALL_TOP) * Math.sqrt(Math.max(0, 1 - q * q));
};
/** THE VISIBLE SUN (local): a far point on the line from C2wide (first pass) through the LEFT porthole's upper inner part (clear of the rim;
 *  the world's own sun disc is off in "cell") */
const SUN_PORT = new THREE.Vector3(H.ports[0][0] + 0.13, H.ports[0][1] + 0.14, BZ), SUN_CAM = new THREE.Vector3(0, 1.75, 4.7);
export const CELL_SUN_P = SUN_PORT.clone().sub(SUN_CAM).normalize().multiplyScalar(300).add(SUN_CAM);
/** a neighbouring cell's dome radius + height, and its chimney top (local) */
export const NB_R = 1.5, NB_H = 2.1;
export const neighbourChimney = (n: readonly number[]): [number, number, number] => [n[0] + 0.35, 3.0, n[2]];
/** filler domes on the porthole sight lines from C2wide (drawn only where no NEIGHBOURS entry stands within 1.6 m) */
// QA fix A4: no fillers (the near fillers blocked the porthole sight lines to the puffing neighbours)
export const NB_FILL: [number, number, number][] = [];
const AO = C("#a07ac8"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.4, 0.45); add(p.x - X0, 0.6, 0.42); add(X1 - p.x, 0.6, 0.42); add(p.z - BZ, 0.5, 0.38); add(FZ - p.z);
  if (p.y > WALL_TOP - 0.4) k = 1 - (1 - k) * (1 - 0.2 * Math.min(1, (p.y - WALL_TOP + 0.4) / 0.9));
  return WHITE.clone().lerp(AO, Math.min(0.78, k * 0.95));
};
/** a quilted pillow puff (0..1) for panel-local coords */
const puff = (a: number, b: number) => { const fa = a - Math.floor(a), fb = b - Math.floor(b); return Math.sin(Math.PI * fa) * Math.sin(Math.PI * fb); };

export class CellShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...CELL);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const qtex = T.cellQuiltTex();
    /** a quilted wall material whose texture tiles match the pillow pitch p, phase-locked to u0 */
    const quilt = (key: string, p: number, u0: number) => {
      const map = rep2(qtex, 1 / p, 1 / PQ); map.offset.set(-u0 / p, 0);
      return hm("glcQuilt" + key, { map, vertexColors: true });
    };
    const mFloor = hm("glcFloor", { map: rep2(T.cellFloorTex(), 1 / 1.6, 1 / 1.6), vertexColors: true });
    const mDome = hm("glcDome", { vertexColors: true }), mPlate = hm("glcPlate", { vertexColors: true }), mShell = hm("glcShell", { vertexColors: true });
    const mTun = hm("glcTunnel", { vertexColors: true, side: THREE.DoubleSide }), mBrass = hm("glcBrass", { vertexColors: true });
    const mCopper = hm("glcCopper", { vertexColors: true }), mWood = hm("glcWood", { vertexColors: true }), mRed = hm("glcRed", { vertexColors: true });
    const mNb = hm("glcNb", { vertexColors: true }), mFood = hm("glcFood", { vertexColors: true });
    // ================================================== SHELL: floor + quilted walls (pillow displacement, seams at every 0.6 m)
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    const qwall = (key: string, o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      const n = Math.max(1, Math.round((u1 - u0) / PQ)), p = (u1 - u0) / n, A = 0.05;
      const disp = (u: number, v: number) => A * puff((u - u0) / p, v / PQ) * (v < WALL_TOP ? 1 : 0);
      B.add(surf(o, U, Y, u0, u1, 0, WALL_TOP, holes, 0.075, ao, disp), quilt(key, p, u0));
    };
    // the back wall: two bulkhead plates round the portholes (cut on the pillow seams)
    const [PA, PB] = H.ports, pr = H.portD / 2;
    const plate = (c: readonly number[]): [number, number, number, number] => {
      const u0 = X0 + PQ * Math.floor((c[0] - pr - 0.3 - X0) / PQ), u1 = X0 + PQ * Math.ceil((c[0] + pr + 0.3 - X0) / PQ);
      return [u0, u1, PQ * Math.floor((c[1] - pr - 0.25) / PQ), WALL_TOP];
    };
    const plates = [plate(PA), plate(PB)];
    qwall("B", V(0, 0, BZ), X, X0, X1, plates);
    qwall("L", V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    qwall("R", V(X1, 0, 0), Z, BZ, FZ);
    qwall("F", V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // the plates (smooth plaster, round holes) + their rosy-wood frames + the tunnels + the thick brass rims with rivets
    const holes = [PA, PB].map((c) => ellPts(c[0], c[1], pr, pr, 64));
    plates.forEach((P, i) => {
      const cHex = "#" + ao(V((P[0] + P[1]) / 2, (P[2] + P[3]) / 2, BZ)).multiply(C("#ffc8b4")).getHexString();
      B.add(shapeWall(rectPts(P[0], P[1], P[2], P[3]), [holes[i]], (u, v) => V(u, v, BZ)), mPlate, undefined, cHex);
      const f = 0.05, d = 0.035, fc = "#c86a6a";
      B.box(mWood, P[0], P[2] - f / 2, BZ, P[1], P[2] + f / 2, BZ + d, fc);
      for (const u of [P[0], P[1]]) B.box(mWood, u - f / 2, P[2], BZ, u + f / 2, P[3], BZ + d, fc);
    });
    const outer = shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.3), holes, (u, v) => V(u, v, BZ - TH));
    { const ix = outer.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, flip: number[] = []; for (let i = 0; i < a.length; i += 3) flip.push(a[i], a[i + 2], a[i + 1]); outer.setIndex(flip); outer.computeVertexNormals(); } }
    B.add(outer, mShell, undefined, "#e8a090");
    for (const c of [PA, PB]) {
      const a = ellPts(c[0], c[1], pr, pr, 64);
      B.add(funnel(a, a, 0, -TH, (u, v, d) => V(u, v, BZ + d)), mTun, undefined, "#f0b4a0");
      B.add(ellRing(pr + 0.05, pr + 0.05, 0.085, 96, 16), mBrass, TRS(c[0], c[1], BZ + 0.025), "#e8b440");
      B.add(ellRing(pr + 0.02, pr + 0.02, 0.03, 96, 10), mBrass, TRS(c[0], c[1], BZ - TH + 0.02), "#c8902a");
      for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; B.sph(mBrass, TRS(c[0] + Math.cos(an) * (pr + 0.17), c[1] + Math.sin(an) * (pr + 0.17), BZ + 0.012, 0, 0, 0, [0.022, 0.022, 0.014]), 10, "#f0c860"); }
    }
    // the outer shell (sides, front, floor slab, a roof slab with the hatch hole: closed for the sun's shadow map)
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.3, FZ + WT, "#e8a090"); B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, "#e8a090");
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, CEIL + 0.3, FZ + WT, "#e8a090"); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.003, FZ + WT, "#8a4a56");
    const hx = CHIMNEY_TOP[0], hz = CHIMNEY_TOP[2], hs = HATCH_R + 0.06, ry0 = CEIL + 0.06, ry1 = CEIL + 0.3;
    B.box(mShell, X0 - WT, ry0, BZ - TH, hx - hs, ry1, FZ + WT, "#d88a80"); B.box(mShell, hx + hs, ry0, BZ - TH, X1 + WT, ry1, FZ + WT, "#d88a80");
    B.box(mShell, hx - hs, ry0, BZ - TH, hx + hs, ry1, hz - hs, "#d88a80"); B.box(mShell, hx - hs, ry0, hz + hs, hx + hs, ry1, FZ + WT, "#d88a80");
    // ================================================== THE DOME (a fine grid following domeY, the round hatch cut out) + its ribs
    {
      const st = 0.08, nx = Math.round((X1 - X0) / st), nz = Math.round((FZ - BZ) / st), pos: number[] = [], cl: number[] = [], idx: number[] = [];
      const p = new THREE.Vector3();
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = X0 + ((X1 - X0) * i) / nx, z = BZ + ((FZ - BZ) * j) / nz;
        p.set(x, domeY(x, z), z); pos.push(p.x, p.y, p.z);
        const c = ao(p).multiply(C("#ffd0c0")); cl.push(c.r, c.g, c.b);
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const xm = X0 + ((X1 - X0) * (i + 0.5)) / nx, zm = BZ + ((FZ - BZ) * (j + 0.5)) / nz;
        if (Math.hypot(xm - hx, zm - hz) < HATCH_R - 0.02) continue;
        const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 2, e = a + nx + 1;
        idx.push(a, c, e, a, b, c);   // facing DOWN (into the room)
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.setIndex(idx); g.computeVertexNormals();
      B.add(g, mDome);
      // ribs: arcs across the room (fixed z) + two long arcs (fixed x), a hair inside the dome
      const rib = (pts: THREE.Vector3[]) => { if (pts.length > 2) B.tube(mWood, pts, 0.035, pts.length * 2, "#d87a72", 8); };
      for (const z of [-1.55, 0.25, 1.6, 2.95, 4.3]) {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 40; i++) { const x = X0 + 0.03 + ((X1 - X0 - 0.06) * i) / 40; if (Math.hypot(x - hx, z - hz) < HATCH_R + 0.1) { rib(pts.splice(0)); continue; } pts.push(V(x, domeY(x, z) - 0.025, z)); }
        rib(pts);
      }
      for (const x of [-1.5, 1.5]) {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 50; i++) { const z = BZ + 0.03 + ((FZ - BZ - 0.06) * i) / 50; pts.push(V(x, domeY(x, z) - 0.025, z)); }
        rib(pts);
      }
      // a rosy wood ring where the walls meet the dome
      for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X1, FZ - 0.05, FZ], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ]]) B.box(mWood, a0, WALL_TOP - 0.06, b0, a1, WALL_TOP, b1, "#d87a72");
    }
    // ================================================== THE ROOF HATCH: a brass coaming (an open tube through the dome), its lid propped open
    {
      B.cyl(mBrass, HATCH_R, HATCH_R, 0.62, 48, TRS(hx, CEIL - 0.08, hz), "#e0a83a", true);
      B.torus(mBrass, HATCH_R, 0.05, TRS(hx, CEIL - 0.39, hz, 0, Math.PI / 2), "#f0c050", Math.PI * 2, 12);
      B.torus(mBrass, HATCH_R, 0.04, TRS(hx, CEIL + 0.23, hz, 0, Math.PI / 2), "#f0c050", Math.PI * 2, 12);
      // the lid: a brass-rimmed rosy disc hinged on the back edge, propped open at ~110 deg (above the roof, behind the chimney)
      const lid = TRS(hx, CEIL + 0.25, hz - HATCH_R, 0, -1.95);
      B.cyl(mShell, HATCH_R * 0.98, HATCH_R * 0.98, 0.05, 40, new THREE.Matrix4().multiplyMatrices(lid, TRS(0, 0, HATCH_R)), "#e89a8a");
      B.torus(mBrass, HATCH_R * 0.98, 0.03, new THREE.Matrix4().multiplyMatrices(lid, TRS(0, 0.03, HATCH_R, 0, Math.PI / 2)), "#e0a83a");
    }
    // ================================================== DRESSING
    // copper pipes along both side walls (two runs + vertical drops), round dials + red valve wheels
    {
      const dialMat = (k: number) => hm("glcDial" + k, { map: T.dialTex(k), transparent: true, alphaTest: 0.5 });
      for (const side of [-1, 1]) {
        const xw = side < 0 ? X0 + 0.12 : X1 - 0.12;
        for (const y of [0.42, 2.35]) {
          const za = BZ + 0.35, zb = FZ - 1.2;
          if (corner(xw, y, (za + zb) / 2, 0.2) && y > 2) continue;
          B.rod(mCopper, V(xw, y, za), V(xw, y, zb), 0.045, 12, "#e08a4a");
          for (let z = za + 0.6; z < zb; z += 1.4) B.box(mBrass, xw - 0.06 * side, y - 0.06, z - 0.03, xw + 0.09 * side, y + 0.06, z + 0.03, "#c8902a");
        }
        for (const z of [BZ + 0.35, 2.6]) B.rod(mCopper, V(xw, 0.42, z), V(xw, 2.35, z), 0.045, 12, "#e08a4a");
        for (const [k, z, y] of [[0, 0.9, 1.55], [1, 1.9, 1.3], [2, 3.4, 1.6]] as [number, number, number][]) {
          if (corner(xw, y, z, 0.2)) continue;
          B.cyl(mBrass, 0.13, 0.13, 0.05, 28, TRS(xw - 0.02 * side, y, z, 0, 0, Math.PI / 2), "#e8b440");
          B.rod(mCopper, V(xw, y - 0.13, z), V(xw, 0.42, z), 0.02, 8, "#d07a3a");
          const face = new THREE.Mesh(new THREE.CircleGeometry(0.105, 32), dialMat(k + (side > 0 ? 3 : 0)));
          face.position.set(xw - 0.05 * side, y, z); face.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; face.receiveShadow = true; face.frustumCulled = false; R.add(face);
        }
        for (const z of [1.3, 3.9]) { B.torus(mRed, 0.09, 0.018, TRS(xw - 0.09 * side, 2.35, z, Math.PI / 2), "#e0303a"); B.rod(mRed, V(xw - 0.09 * side, 2.27, z), V(xw - 0.09 * side, 2.43, z), 0.012, 6, "#e0303a"); B.rod(mRed, V(xw - 0.09 * side, 2.35, z - 0.08), V(xw - 0.09 * side, 2.35, z + 0.08), 0.012, 6, "#e0303a"); }
      }
    }
    // a coal-scuttle food bin (round apples) in the back-right corner
    {
      const sx = 2.3, sz = -1.55;
      B.lathe(mCopper, [[0, 0], [0.22, 0], [0.27, 0.28], [0.3, 0.42], [0.28, 0.44], [0, 0.44]], TRS(sx, 0, sz), 28, "#d8783a");
      B.torus(mBrass, 0.29, 0.02, TRS(sx, 0.43, sz, 0, Math.PI / 2), "#e8b440");
      B.torus(mBrass, 0.2, 0.014, TRS(sx, 0.48, sz, 0, 0, 0.35), "#e8b440", Math.PI);
      const ap = [[0.0, 0.0], [0.12, 0.05], [-0.1, 0.08], [0.05, -0.12], [-0.08, -0.08], [0.0, 0.0]];
      ap.forEach(([dx, dz], k) => B.sph(mFood, TRS(sx + dx, 0.45 + (k === 5 ? 0.1 : 0), sz + dz, 0, 0, 0, 0.075), 14, k % 2 ? "#e8303a" : "#ffd84a"));
    }
    // a little tool rack on the left wall (a round-headed mallet, a big cartoon wrench, a ladle), short tools only
    if (!corner(X0 + 0.05, 1.5, 2.2, 0.5)) {
      const x = X0 + 0.06, z0 = 1.75, z1 = 2.75, y = 1.62;
      B.box(mWood, X0, y - 0.03, z0, x + 0.03, y + 0.03, z1, "#b0703a");
      B.rod(mWood, V(x + 0.05, y - 0.32, 2.0), V(x + 0.05, y + 0.02, 2.0), 0.018, 8, "#c8945a"); B.cyl(mRed, 0.06, 0.06, 0.16, 16, TRS(x + 0.05, y - 0.36, 2.0, 0, 0, Math.PI / 2), "#e0303a");
      B.box(mBrass, x + 0.03, y - 0.34, 2.24, x + 0.06, y + 0.02, 2.29, "#c8ccd4"); B.torus(mBrass, 0.05, 0.02, TRS(x + 0.045, y - 0.36, 2.265, Math.PI / 2), "#c8ccd4", Math.PI * 1.6);
      B.rod(mBrass, V(x + 0.05, y - 0.2, 2.5), V(x + 0.05, y + 0.02, 2.5), 0.012, 8, "#c8ccd4"); B.sph(mBrass, TRS(x + 0.07, y - 0.26, 2.5, 0, 0, 0, [0.05, 0.03, 0.06]), 12, "#c8ccd4");
    }
    // ================================================== THE HANGING BULB: ceiling rose, cord, brass socket, glass bulb (lit: lightfx glows it)
    {
      // the cord drops straight from a swag point above the bulb and SAGS across to a hook on the dome toward the room's centre (a cord
      // straight up from the bulb would cross the watermark corner in C2wide)
      const [bx, by, bz] = H.bulb, sw = V(bx, by + 0.3, bz);
      let hk = V(bx + 0.9, 0, bz - 0.35); hk.y = domeY(hk.x, hk.z);
      if (corner(hk.x, hk.y, hk.z, 0.15)) hk = V(bx, domeY(bx, bz), bz);
      B.cyl(mWood, 0.07, 0.08, 0.035, 20, TRS(hk.x, hk.y - 0.017, hk.z), "#d8a870");
      B.rod(mWood, V(bx, by + 0.12, bz), sw, 0.007, 6, "#4a2a3a");
      const sag: THREE.Vector3[] = [];
      for (let i = 0; i <= 12; i++) { const u = i / 12, p = sw.clone().lerp(V(hk.x, hk.y - 0.03, hk.z), u); p.y -= 0.16 * Math.sin(Math.PI * u); sag.push(p); }
      B.tube(mWood, sag, 0.007, 24, "#4a2a3a", 6);
      B.torus(mBrass, 0.03, 0.008, TRS(sw.x, sw.y + 0.005, sw.z, 0, 0, Math.PI / 2), "#e8b440");
      B.cyl(mBrass, 0.028, 0.032, 0.075, 14, TRS(bx, by + 0.09, bz), "#d8a83a");
      const glass = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.3), fog: false }));
      glass.scale.set(1, 1.15, 1); glass.position.set(bx, by, bz); glass.layers.set(NOINK); R.add(glass);
    }
    // ================================================== OUTSIDE: THE NEIGHBOURING CELLS (rosy quilted domes, lit round windows, a chimney each)
    {
      const domeProf: [number, number][] = [];
      for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI / 2; domeProf.push([NB_R * Math.cos(a) ** 0.8, NB_H * Math.sin(a)]); }
      domeProf.push([0, NB_H]);
      const cols = ["#f08070", "#f4907a", "#e87878", "#f0886e"];
      const nb = (n: readonly number[], i: number) => {
        const [x, , z] = n;
        B.lathe(mNb, domeProf.map(([r, y]) => [r, y]), TRS(x, -0.02, z, i * 0.7), 32, cols[i % cols.length]);
        // quilted seams: a few rings + a door + round lit windows facing the portholes (+z)
        for (const y of [0.55, 1.15]) { const rr = NB_R * Math.cos(Math.asin(Math.min(1, y / NB_H))) ** 0.8; B.torus(mNb, rr, 0.035, TRS(x, y, z, 0, Math.PI / 2), "#b85a62"); }
        for (const dx of [-0.6, 0.55]) B.sph(mNb, TRS(x + dx, 1.0, z + Math.sqrt(Math.max(0, NB_R * NB_R * 0.72 - dx * dx)), 0, 0, 0, [0.17, 0.17, 0.05]), 14, "#fff2a0");
        B.rbox(mNb, 0.42, 0.7, 0.08, 0.15, TRS(x - 0.05, 0.33, z + NB_R * 0.97), "#c86a6a");
        const ch = neighbourChimney(n);
        B.cyl(mNb, 0.22, 0.26, ch[1] - 1.2, 16, TRS(ch[0], (ch[1] + 1.2) / 2, ch[2]), "#5a3a40");   // QA fix A4: fat enough to read far off
        B.cyl(mBrass, 0.32, 0.32, 0.14, 18, TRS(ch[0], ch[1] - 0.07, ch[2]), "#e8b440");
      };
      H.neighbours.forEach((n, i) => nb(n, i));
      NB_FILL.forEach((n, i) => { if (!H.neighbours.some((m) => Math.hypot(m[0] - n[0], m[2] - n[2]) < 1.6)) nb(n, i + 1); });
      // far little domes on the horizon (no chimneys: just the rosy neighbourhood)
      for (let i = 0; i < 9; i++) {
        const x = -14 + i * 3.5 + (i % 2) * 0.8, z = -20 - (i % 3) * 2.5, s = 0.7 + 0.25 * ((i * 7) % 3);
        B.lathe(mNb, domeProf.map(([r, y]) => [r * s, y * s]), TRS(x, -0.02, z), 24, cols[(i + 2) % cols.length]);
      }
      // the ground outside (a soft rosy plain)
      B.add(new THREE.PlaneGeometry(120, 80).rotateX(-Math.PI / 2).translate(0, -0.03, BZ - 40), mNb, undefined, "#e8a094");
    }
    // ---- two gold clouds in the sky beyond the portholes ----
    {
      const cl: [number, number, number][] = [[262, 9, 220], [282, 12, 260]];
      cl.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 1500;
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, 1.75 + Math.sin(e) * d, 4.7 + Math.sin(b) * Math.cos(e) * d);
        if (inWatermarkOf([2], W(cp.x, cp.y, cp.z), w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(741 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.copy(cp); m.lookAt(0, cp.y, 4.7); m.scale.set(w, w, 1); m.layers.set(NOINK); m.renderOrder = 1; R.add(m);
      });
    }
    // ---- THE LOW SUN through the left porthole: a hot cartoon disc (depth-tested: the wall + rims hide it) ----
    {
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.25, 1.12, 1.02), transparent: true, depthWrite: false, fog: false }));
      disc.position.copy(CELL_SUN_P); disc.lookAt(SUN_CAM); disc.scale.setScalar(2 * 300 * Math.tan(THREE.MathUtils.degToRad(2.6)));
      disc.layers.set(NOINK); disc.renderOrder = 2; disc.frustumCulled = false; R.add(disc);
    }
    B.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* nothing moves in the shell */ }
}
