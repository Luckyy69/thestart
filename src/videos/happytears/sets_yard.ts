// OWNER: agent a (sets). THE SHELTER YARD (local to YARD; every shot): an animal-shelter play yard at golden hour, lit by the world rig +
// lightfx (see sets_layout YARDD). A NEW LOCATION: not the Step stairway, not a street, not an interior: ONE open lawn, ONE kennel, ONE tree.
//   THE GRASS     a painted vertex-colour lawn (soft mown bands, a sun-warmed worn patch round the spots, cool blue-green toward the far
//                 edges, gentle rolling meadow beyond the fence) + tiny round daisies + round clover mounds (NOINK: no ink specks), all off
//                 the puppy's run lane, the spots, the bowl + balls.
//   THE FENCE     a LOW solid palisade of chunky rounded planks with half-round tops (one extruded shape, bevelled: no thin posts, no rails in
//                 view: the rails sit on the far side), along FENCE_Z + down both sides; an arched cream GATE section (no posts: nothing knob-shaped near anyone).
//   THE KENNEL    a ROUND barrel kennel (staved drum + two hoops), a striped SCALLOPED red dome roof with a round finial (the bunting's knot),
//                 a round-topped door with a light trim + a warm dim inside + a little blue cushion (never a black hole), a BLANK cream plate,
//                 a painted paw print.
//   THE TREE      a FAT short trunk (flared roots) + a big crown of ROUND leaf balls with scalloped round tufts (top-lit vertex colours, gold
//                 RIM from the low sun behind): the crown's lower-left skirt hangs low so THE SUN DISC slides down-right and vanishes BEHIND THE
//                 LEAVES 270-292 (sunDipAt; depth occlusion), and comes back out 680-698.
//   THE BUNTING   kennel finial -> into the tree crown (buntPt): a fat line, chunky rounded TRIANGLE flags (4 colours) that hang + flutter
//                 gently (loop-safe cycSin) and THE BULBS (story bulbOn(t, i): pale glass OFF -> warm glowing ON, a pop flash) on short sockets.
//   BEYOND        round lumpy hedges, a few round far trees, rolling hills (vertex-graded; cool to a BRIGHT violet-blue at DUSK) and THE SUN
//                 DISC (story sunDiscPt(t), camera-facing, depth-tested, never fogged).
// The water bowl + ball toys are props'; the characters cast's; dust + bursts fx's; glows + pools + haze lightfx's.
import * as THREE from "three";
import {
  YARD, HY_PAL, BULB_N, buntPt, dusk, bulbOn, sunDiscPt, sunDipAt, cycSin, PUP_START, PUP_MID, PUP_LEAP0, BEAN_SPOT, PAL_SPOT, BOWL_C, BALLS,
  TREE_C, TREE_CANOPY_Y, KENNEL_C, KENNEL_R, KENNEL_H, FENCE_Z, FENCE_X, BUNT_A, BUNT_B,
} from "./story";
import { YARDD } from "./sets_layout";
import { hm, um, rimMat, vn, sm, heightGrid, spread } from "./sets_mat";
import { Bat, TRS, lump } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { ctex, rng } from "../bridge/paint";

const H = YARDD, P = HY_PAL;
const col = (h: string) => new THREE.Color(h);
const hashU = (a: number) => { const x = Math.sin(a * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const MM = (a: THREE.Matrix4, b: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(a, b);
const sunDiscTex = () => ctex("hySunDisc2", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,250,1)"); gr.addColorStop(0.5, "rgba(255,252,226,1)"); gr.addColorStop(0.8, "rgba(255,226,150,1)");
  gr.addColorStop(0.92, "rgba(255,186,96,1)"); gr.addColorStop(0.975, "rgba(255,170,80,0.6)"); gr.addColorStop(1, "rgba(255,160,70,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** the sun disc's angular radius (deg) */
const SUN_R_DEG = 2.0;

// ---------------------------------------------------------------- helpers
/** per-vertex colours on a (non-indexed) geometry from a function of the (transformed) position + normal */
const paint = (g0: THREE.BufferGeometry, mx: THREE.Matrix4 | null, fn: (p: THREE.Vector3, n: THREE.Vector3, c: THREE.Color) => void) => {
  const g = g0.index ? g0.toNonIndexed() : g0;
  if (mx) g.applyMatrix4(mx);
  if (!g.getAttribute("normal")) g.computeVertexNormals();
  const p = g.getAttribute("position") as THREE.BufferAttribute, n = g.getAttribute("normal") as THREE.BufferAttribute, out = new Float32Array(p.count * 3);
  const v = new THREE.Vector3(), w = new THREE.Vector3(), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); w.fromBufferAttribute(n, i); fn(v, w, c); out.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(out, 3));
  return g;
};
/** per-FACE colours (crisp stripes / gores): fn gets the triangle centroid */
const paintFaces = (g0: THREE.BufferGeometry, mx: THREE.Matrix4 | null, fn: (p: THREE.Vector3, c: THREE.Color) => void) => {
  const g = g0.index ? g0.toNonIndexed() : g0;
  if (mx) g.applyMatrix4(mx);
  const p = g.getAttribute("position") as THREE.BufferAttribute, out = new Float32Array(p.count * 3), v = new THREE.Vector3(), q = new THREE.Vector3(), c = new THREE.Color();
  for (let i = 0; i < p.count; i += 3) {
    v.set(0, 0, 0); for (let j = 0; j < 3; j++) v.add(q.fromBufferAttribute(p, i + j)); v.multiplyScalar(1 / 3);
    fn(v, c); for (let j = 0; j < 3; j++) out.set([c.r, c.g, c.b], (i + j) * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(out, 3));
  return g;
};
/** a patch ON the kennel drum (centre cx/cz, radius R): angle a0..a1 (0 = facing +z, + toward +x), each column from yb(a) to yt(a) */
const drumPatch = (cx: number, cz: number, R: number, a0: number, a1: number, yb: (a: number) => number, yt: (a: number) => number, colAt: (a: number, y: number, c: THREE.Color) => void, nA = 24, nY = 6) => {
  const pos: number[] = [], nor: number[] = [], cl: number[] = [], idx: number[] = [], c = new THREE.Color();
  for (let i = 0; i <= nA; i++) {
    const a = a0 + ((a1 - a0) * i) / nA, b = yb(a), t = Math.max(b, yt(a)), s = Math.sin(a), co = Math.cos(a);
    for (let j = 0; j <= nY; j++) { const y = b + ((t - b) * j) / nY; pos.push(cx + R * s, y, cz + R * co); nor.push(s, 0, co); colAt(a, y, c); cl.push(c.r, c.g, c.b); }
  }
  for (let i = 0; i < nA; i++) for (let j = 0; j < nY; j++) { const k = i * (nY + 1) + j, k2 = k + nY + 1; idx.push(k, k2, k + 1, k + 1, k2, k2 + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx);
  return g;
};
/** a chunky round-topped plank (width w, height 1 (scaled), thickness d): one bevelled extrusion, front face at z = 0 facing +z, base y = 0 */
const plankGeo = (w: number, d: number) => {
  const r = w / 2, b = 0.016, h = 1, s = new THREE.Shape();
  s.moveTo(-r + b, b); s.lineTo(r - b, b); s.lineTo(r - b, h - r); s.absarc(0, h - r, r - b, 0, Math.PI, false); s.lineTo(-r + b, b);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 12 });
  g.translate(0, 0, -d + b);
  return g;
};
/** a rounded triangle flag (top edge along x at y = 0, tip at y = -h) with a little thickness */
const flagGeo = (w: number, h: number) => {
  const s = new THREE.Shape(), r = 0.025;
  s.moveTo(-w / 2 + r, 0); s.lineTo(w / 2 - r, 0); s.quadraticCurveTo(w / 2, 0, w / 2 - r * 0.6, -r * 0.9);
  s.lineTo(r * 0.5, -h + r * 0.9); s.quadraticCurveTo(0, -h - r * 0.2, -r * 0.5, -h + r * 0.9); s.lineTo(-w / 2 + r * 0.6, -r * 0.9); s.quadraticCurveTo(-w / 2, 0, -w / 2 + r, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 1, curveSegments: 6 });
  g.translate(0, 0, -0.004);
  return g;
};
/** distance (xz) from a point to a segment */
const segD = (x: number, z: number, a: number[], b: number[]) => {
  const dx = b[0] - a[0], dz = b[2] - a[2], L = dx * dx + dz * dz, u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[2]) * dz) / (L || 1)));
  return Math.hypot(x - a[0] - dx * u, z - a[2] - dz * u);
};
const RUN = [PUP_START, PUP_MID, PUP_LEAP0, BEAN_SPOT];
/** true where ground dressing must stay off: the run lane, the spots, the kennel, the bowl, the balls */
const keepClear = (x: number, z: number, pad = 0) => {
  for (let i = 0; i < RUN.length - 1; i++) if (segD(x, z, RUN[i], RUN[i + 1]) < 0.55 + pad) return true;
  if (Math.hypot(x - BEAN_SPOT[0], z - BEAN_SPOT[2]) < 1.0 + pad) return true;
  if (Math.hypot(x - PAL_SPOT[0], z - PAL_SPOT[2]) < 0.7 + pad) return true;
  if (Math.hypot(x - KENNEL_C[0], z - KENNEL_C[2]) < KENNEL_R + 0.35 + pad) return true;
  if (Math.hypot(x - BOWL_C[0], z - BOWL_C[2]) < 0.4 + pad) return true;
  for (const b of BALLS) if (Math.hypot(x - b[0], z - b[1]) < b[2] + 0.25 + pad) return true;
  return false;
};

// ---------------------------------------------------------------- the ground (height + paint)
const groundY = (x: number, z: number) => {
  const out = sm((-z + FENCE_Z - 1.2) / 8);                                   // beyond the hedges: a gentle rolling meadow
  const side = sm((Math.abs(x) - FENCE_X - 1.5) / 10);
  const k = Math.max(out, side * sm((-z + 2) / 6));
  return k * (0.35 + 0.9 * vn(x * 0.07 + 3.1, z * 0.07) + 0.4 * vn(x * 0.19, z * 0.19 + 7.7));
};
const G_BASE = col("#7cc054"), G_DK = col("#5aa646"), G_WARM = col("#b4da6e"), G_COOL = col("#5f9e62"), G_WORN = col("#c6dc7a"), G_FAR = col("#9cc87a");
const groundCol = (x: number, z: number, _y: number, c: THREE.Color) => {
  c.copy(G_BASE);
  const inYard = Math.abs(x) < FENCE_X && z > FENCE_Z;
  // soft mown bands (inside the yard: wide, gentle, toward the lens)
  if (inYard) { const band = 0.5 + 0.5 * Math.sin(((x + 0.3) * Math.PI) / 1.25); c.lerp(G_WARM, 0.1 * band * sm((z - FENCE_Z) / 1.5)); }
  // low-frequency painterly patches
  const n = vn(x * 0.45 + 1.7, z * 0.45 - 2.2), n2 = vn(x * 1.6, z * 1.6 + 4.1);
  c.lerp(G_DK, 0.22 * sm((n - 0.45) / 0.4)); c.lerp(G_WARM, 0.18 * sm((0.45 - n) / 0.35)); c.multiplyScalar(0.96 + 0.06 * n2);
  // the sun-warmed worn patch round the spots (feathered, never a hard disc)
  const d = Math.hypot((x - 0.45) / 1.8, (z - 0.25) / 1.3);
  c.lerp(G_WORN, 0.32 * (1 - sm(d)));
  // a cool contact shade at the fence foot + under the kennel's lee (painted: the real shadows come from the rig)
  if (inYard) c.lerp(G_COOL, 0.35 * (1 - sm((z - FENCE_Z) / 0.9)));
  const kd = Math.hypot(x - KENNEL_C[0], (z - KENNEL_C[2]) * 0.8);
  c.lerp(G_COOL, 0.3 * (1 - sm((kd - KENNEL_R * 0.9) / 0.45)));
  // under the tree: a soft cool ring
  const td = Math.hypot(x - TREE_C[0], z - TREE_C[2]);
  c.lerp(G_COOL, 0.35 * (1 - sm((td - 0.6) / 2.2)));
  // far meadow: slightly cooler + paler (aerial perspective; the fog does the rest)
  c.lerp(G_FAR, 0.35 * sm((-z - 14) / 40));
};

export class YardShell {
  root = new THREE.Group();
  private bulbs: THREE.MeshBasicMaterial[] = [];
  private bulbMesh: THREE.Mesh[] = [];
  private flags: { m: THREE.Object3D; ph: number; yaw: number }[] = [];
  private hillMat: THREE.MeshBasicMaterial;
  private farMat: THREE.MeshBasicMaterial;
  private sun: THREE.Mesh;
  private sunMat: THREE.MeshBasicMaterial;
  private tmp = new THREE.Vector3();
  private cp = new THREE.Vector3();
  constructor() {
    const R = this.root, B = new Bat();
    R.position.set(YARD[0], YARD[1], YARD[2]);
    const M = (k: string) => hm("hy" + k, { color: "#ffffff", vertexColors: true });
    const r = rng(4242);

    // ================= THE GROUND =================
    const xs = spread(8, 0.4, 130, 1.1, 14), zs = spread(8, 0.4, 130, 1.1, 14).filter((z) => z < 45).reverse();   // (descending z: the grid faces UP)
    B.add(heightGrid(xs, zs, groundY, groundCol, 4), M("Grass"));

    // ================= THE FENCE (a solid palisade of chunky round-topped planks; rails on the far side) =================
    const PW = 0.22, PD = 0.06, fz = H.fenceZ, plank = plankGeo(PW, PD), fC = col(P.fence), fK = col(P.fenceDk), fT = col(P.fenceTop);
    const GATE: [number, number] = [3.3, 4.5];
    const plankCol = (seed: number, gate: boolean) => {
      const c = gate ? col("#fff0d8") : fC.clone(), v = hashU(seed);
      if (!gate) c.lerp(v < 0.33 ? fK : fT, 0.18 + 0.12 * hashU(seed + 7)); else c.multiplyScalar(0.97 + 0.05 * v);
      return c;
    };
    const fenceRun = (len: number, place: (s: number) => THREE.Matrix4, gateAt: [number, number] | null, seed0: number) => {
      const n = Math.round(len / (PW + 0.012));
      for (let i = 0; i < n; i++) {
        const s = (i + 0.5) * (len / n), gate = !!gateAt && s > gateAt[0] && s < gateAt[1];
        let hgt = H.fenceH * (0.96 + 0.05 * hashU(seed0 + i * 3.1));
        if (gate && gateAt) { const u = (s - gateAt[0]) / (gateAt[1] - gateAt[0]); hgt = H.fenceH * (0.92 + 0.16 * Math.sin(Math.PI * u)); }
        const c = plankCol(seed0 + i, gate);
        B.add(paint(plank.clone(), MM(place(s), TRS(0, 0, 0, 0, 0, (hashU(seed0 + i * 1.7) - 0.5) * 0.03, [1, hgt, 1])), (p, _n, cc) => {
          cc.copy(c).multiplyScalar(0.9 + 0.14 * Math.min(1, Math.max(0, p.y / hgt)));
        }), M("Wood"));
      }
    };
    // back fence (x -FX .. FX at z = fz, front faces +z) + its rails behind (out of view)
    fenceRun(2 * H.fenceX, (s) => TRS(-H.fenceX + s, 0, fz + PD), [GATE[0] + H.fenceX, GATE[1] + H.fenceX], 11);
    for (const y of [0.18, 0.52]) B.box(M("Wood"), -H.fenceX, y, fz - 0.05, H.fenceX, y + 0.08, fz, P.fenceDk);
    // side fences (x = +-FX, z fz .. 6, front faces inward) + rails on their outer side
    const SL = 6 - fz;
    fenceRun(SL, (s) => TRS(-H.fenceX, 0, fz + s, Math.PI / 2), null, 300);
    fenceRun(SL, (s) => TRS(H.fenceX, 0, fz + s, -Math.PI / 2), null, 600);
    for (const sx of [-1, 1]) for (const y of [0.18, 0.52]) B.box(M("Wood"), sx * (H.fenceX + 0.0), y, fz, sx * (H.fenceX + 0.05), y + 0.08, 6, P.fenceDk);
    // ================= THE KENNEL =================
    const [kx, , kz] = KENNEL_C, kr = KENNEL_R, bodyH = 0.72, domeH = KENNEL_H - bodyH - 0.02, DA = 0.37;
    const kC = col(P.kennel), kD = col(P.kennelDk), kL = col("#f4bc78");
    // the staved drum (soft stave grooves + a warm top-lit gradient)
    B.add(drumPatch(kx, kz, kr, 0, Math.PI * 2, () => 0, () => bodyH, (a, y, c) => {
      const st = 0.5 + 0.5 * Math.cos(a * 22);
      c.copy(kC).lerp(kD, 0.28 * Math.pow(st, 6)).lerp(kL, 0.18 * (y / bodyH)).multiplyScalar(0.92 + 0.08 * (y / bodyH));
    }, 132, 4), M("Kennel"));
    // two hoops (the low one skips the door)
    B.add(drumPatch(kx, kz, kr + 0.008, DA + 0.06, Math.PI * 2 - DA - 0.06, () => 0.07, () => 0.125, (_a, _y, c) => c.copy(col(P.trunk)), 96, 1), M("Kennel"));
    B.add(drumPatch(kx, kz, kr + 0.008, 0, Math.PI * 2, () => bodyH - 0.1, () => bodyH - 0.05, (_a, _y, c) => c.copy(col(P.trunk)), 96, 1), M("Kennel"));
    // the door: a light wood trim, the warm dim inside, a little blue cushion at its foot
    const arch = (A: number, top: number, ah: number) => (a: number) => top + ah * Math.sqrt(Math.max(0, 1 - (a / A) ** 2));
    B.add(drumPatch(kx, kz, kr + 0.004, -DA - 0.05, DA + 0.05, () => 0.012, arch(DA + 0.05, 0.3, 0.22), (_a, _y, c) => c.copy(col(P.fenceTop))), M("Kennel"));
    B.add(drumPatch(kx, kz, kr + 0.009, -DA, DA, () => 0.02, arch(DA, 0.29, 0.18), (a, y, c) => {
      c.copy(col("#5e3a34")).lerp(col("#a8704c"), 0.6 * (1 - sm(y / 0.42)) * (1 - 0.6 * Math.abs(a / DA)));
    }), M("Kennel"));
    B.add(drumPatch(kx, kz, kr + 0.013, -DA * 0.86, DA * 0.86, () => 0.02, (a) => 0.03 + 0.08 * Math.sqrt(Math.max(0, 1 - (a / (DA * 0.86)) ** 2)), (_a, y, c) => c.copy(col("#7ab0e8")).lerp(col("#b8dcff"), sm((y - 0.03) / 0.08))), M("Kennel"));
    // the BLANK name plate (no words)
    const PA = 0.2, plateY = 0.5, plateH = 0.085, cr = (a: number) => 0.02 * Math.max(0, (Math.abs(a) - PA + 0.05) / 0.05) ** 2;
    B.add(drumPatch(kx, kz, kr + 0.006, -PA, PA, (a) => plateY + 0.015 + cr(a), (a) => plateY + 0.015 + plateH - cr(a), (_a, y, c) => c.copy(col("#fff4dc")).multiplyScalar(0.94 + 0.08 * ((y - plateY) / plateH))), M("Kennel"));
    // a painted paw print on the drum (screen-left front)
    const paw = (a0: number, y0: number, rr: number) => B.add(drumPatch(kx, kz, kr + 0.006, a0 - rr / kr, a0 + rr / kr, (a) => y0 - Math.sqrt(Math.max(0, rr * rr - ((a - a0) * kr) ** 2)), (a) => y0 + Math.sqrt(Math.max(0, rr * rr - ((a - a0) * kr) ** 2)), (_a, _y, c) => c.copy(col("#a8643a")), 10, 3), M("Kennel"));
    paw(-0.95, 0.28, 0.06); paw(-1.06, 0.38, 0.026); paw(-0.98, 0.405, 0.026); paw(-0.89, 0.4, 0.026); paw(-0.83, 0.36, 0.024);
    // the striped dome roof (gores) + its scalloped eave + the round finial (THE BUNTING's knot)
    const RR = kr * 1.14, rC = col(P.kennelRoof), rL = col("#f2786a");
    B.add(paintFaces(new THREE.SphereGeometry(1, 48, 14, 0, Math.PI * 2, 0, Math.PI / 2), TRS(kx, bodyH - 0.01, kz, 0, 0, 0, [RR, domeH, RR]), (p, c) => {
      const a = Math.atan2(p.x - kx, p.z - kz), gore = Math.floor((a / (Math.PI * 2)) * 12 + 12.5) % 2;
      c.copy(gore ? rL : rC).multiplyScalar(0.9 + 0.14 * ((p.y - bodyH) / domeH));
    }), M("Roof"));
    const NS = 18;
    for (let i = 0; i < NS; i++) {
      const a = ((i + 0.5) / NS) * Math.PI * 2;
      B.add(paint(new THREE.SphereGeometry(1, 16, 10), TRS(kx + Math.sin(a) * RR * 0.99, bodyH - 0.02, kz + Math.cos(a) * RR * 0.99, a, 0, 0, [0.115, 0.085, 0.05]), (_p, n, c) => {
        c.copy(i % 2 ? rC : col(P.kennelRoofDk)).multiplyScalar(0.95 + 0.1 * n.y);
      }), M("Roof"));
    }
    B.sph(M("Roof"), TRS(BUNT_A[0], KENNEL_H - 0.005, BUNT_A[2], 0, 0, 0, 0.065), 16, "#ffd23a");
    B.build(R, true);

    // ================= THE TREE =================
    const [tx, , tz] = TREE_C, cy = TREE_CANOPY_Y;
    const trunkProf: [number, number][] = [[0.001, -0.05], [0.62, -0.05], [0.56, 0.06], [0.44, 0.25], [0.38, 0.7], [0.35, 1.4], [0.31, 2.3], [0.27, 3.2], [0.001, 3.3]];
    B.add(paint(new THREE.LatheGeometry(trunkProf.map(([a, b]) => new THREE.Vector2(a, b)), 28), TRS(tx, 0, tz), (p, n, c) => {
      const a = Math.atan2(p.x - tx, p.z - tz), bark = 0.5 + 0.5 * Math.sin(a * 9 + p.y * 1.3);
      c.copy(col(P.trunk)).lerp(col(P.trunkDk), 0.25 * bark + 0.2 * (1 - sm(p.y / 1.2))).multiplyScalar(0.92 + 0.12 * Math.max(0, n.y + 0.3));
    }), M("Trunk"));
    for (const [a, s] of [[0.5, 1], [2.3, 0.85], [4.1, 0.95], [5.4, 0.8]]) B.sph(M("Trunk"), TRS(tx + Math.sin(a) * 0.42, 0.04, tz + Math.cos(a) * 0.42, a, 0, 0, [0.3 * s, 0.16 * s, 0.45 * s]), 14, P.trunkDk);
    // a short fat branch reaching toward the bunting knot (it ends inside the tie tuft)
    B.tube(M("Trunk"), [new THREE.Vector3(tx - 0.05, 2.1, tz + 0.1), new THREE.Vector3(tx - 0.45, 2.45, tz + 0.7), new THREE.Vector3(BUNT_B[0] + 0.15, BUNT_B[1] + 0.05, BUNT_B[2] - 0.15)], 0.085, 20, P.trunk, 10);
    B.build(R, false);   // (no sun shadow: the trunk + branch sit INSIDE the crown, their shadow would streak its face)
    // the crown: round leaf balls [x, y, z, r] relative to (tx, cy, tz); the lower-left skirt (last rows) hides THE SUN at the dip
    // ONE big smooth ball (the face of the crown) + round balls set a little BEHIND it round its rim (they only show as scallops on the
    // silhouette: few inner ink lines) + the bunting's tie tuft in front. The lower-left skirt (225-270 deg) hides THE SUN at the dip.
    const LEAF: [number, number, number, number][] = [[0, -0.05, 0.15, 1.97]];   // (its front reaches the bunting's knot BUNT_B)
    for (const [deg, d, rr] of [[0, 1.55, 0.95], [38, 1.6, 0.9], [72, 1.62, 0.95], [108, 1.62, 0.95], [145, 1.55, 0.9], [183, 1.5, 0.85], [222, 1.5, 0.92], [252, 1.55, 0.85], [285, 1.55, 0.8], [318, 1.5, 0.88]] as [number, number, number][]) {
      const a = (deg * Math.PI) / 180;
      LEAF.push([Math.cos(a) * d, Math.sin(a) * d * 0.95 - 0.05, -0.38, rr]);
    }
    for (const deg of [58, 92, 126]) { const a = (deg * Math.PI) / 180; LEAF.push([Math.cos(a) * 2.0, Math.sin(a) * 2.0 * 0.95, -0.55, 0.5]); }
    const lC = col(P.leaf), lD = col(P.leafDk), lH = col(P.leafHi);
    const leafMat = rimMat("hyLeaf", { color: "#ffffff", vertexColors: true, rim: 1.4, trans: 0.3, rimCol: "#ffc070", transCol: "#d8ff70" });
    const LB = new Bat();
    LEAF.forEach(([x, y, z, rr], i) => {
      const hue = (hashU(i * 5.3) - 0.5) * 0.12;
      LB.add(paint(lump(rr, rr, rr, 900 + i, 0.035, 40, false), TRS(tx + x, cy + y, tz + z), (p, n, c) => {
        const up = n.y, h = (p.y - (cy - 2.4)) / 4.8;
        c.copy(lC).lerp(lD, 0.55 * sm(-up * 1.4 + 0.1) + 0.2 * (1 - h)).lerp(lH, 0.45 * sm(up * 1.3 - 0.15) * h);
        c.offsetHSL(hue * 0.3, 0, hue * 0.4);
      }), leafMat);
    });
    LB.build(R, false);

    // ================= HEDGES + FAR TREES + HILLS =================
    const hedgeMat = rimMat("hyHedge", { color: "#ffffff", vertexColors: true, rim: 1.0, trans: 0.2, rimCol: "#ffc070" });
    const HB = new Bat();
    for (let i = 0; i < 16; i++) {
      const x = -9.5 + i * 1.3 + (hashU(i * 2.2) - 0.5) * 0.4;
      if (x > 0.7 && x < 3.4) continue;       // the trunk stays readable
      const zz = fz - 1.0 - (i % 2) * 0.35, s = 0.75 + 0.3 * hashU(i * 9.1);
      HB.add(paint(lump(0.95 * s, 0.75 * s, 0.7 * s, 50 + i, 0.06, 28, true), TRS(x, groundY(x, zz) - 0.05, zz), (_p, n, c) => {
        c.copy(col(P.hedge)).lerp(col(P.leafHi), 0.35 * sm(n.y)).lerp(col(P.leafDk), 0.3 * sm(-n.z * 0.5 + 0.2 - n.y));
      }), hedgeMat);
    }
    // a few round far trees on the meadow (depth layers; low + small so THE SUN stays clear)
    for (const [x, z, s] of [[-14, -26, 1.4], [-7.5, -34, 1.2], [9, -30, 1.3], [15, -22, 1.5], [-21, -40, 1.6], [24, -44, 1.8]] as [number, number, number][]) {
      const y0 = groundY(x, z);
      HB.cyl(M("Trunk"), 0.16 * s, 0.22 * s, 1.2 * s, 10, TRS(x, y0 + 0.6 * s, z), P.trunk);
      HB.add(paint(lump(1.2 * s, 1.1 * s, 1.2 * s, 700 + Math.round(x), 0.05, 24, false), TRS(x, y0 + 1.9 * s, z), (_p, n, c) => {
        c.copy(col("#5aa850")).lerp(col("#9ad86a"), 0.4 * sm(n.y)).lerp(col("#3f8a48"), 0.35 * sm(-n.y));
      }), hedgeMat);
    }
    HB.build(R, false);
    // ROLLING HILLS (vertex-graded; the colour tints to dusk per frame)
    this.hillMat = new THREE.MeshBasicMaterial({ color: "#ffffff", vertexColors: true });
    this.farMat = new THREE.MeshBasicMaterial({ color: "#ffffff", vertexColors: true });
    for (const [x, z, rr, far] of [[-34, -70, 30, 0], [14, -80, 34, 0], [50, -66, 26, 0], [-70, -110, 40, 1], [30, -125, 46, 1]] as [number, number, number, number][]) {
      const g = paint(new THREE.SphereGeometry(rr, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), TRS(x, -0.6, z, 0, 0, 0, [1, 0.2, 0.55]), (p, _n, c) => {
        const h = Math.max(0, p.y + 0.6) / (rr * 0.2);
        c.copy(col(far ? "#b8cc9a" : "#9cc874")).lerp(col(far ? "#dce6b8" : "#c4e090"), 0.5 * h);
      });
      const m = new THREE.Mesh(g, far ? this.farMat : this.hillMat); m.frustumCulled = false; R.add(m);
    }

    // ================= THE DAISIES + CLOVER MOUNDS + THE FENCE-FOOT FRINGE (NOINK: painted, no ink specks) =================
    const DB = new Bat(), dm = M("Daisy");
    let placed = 0;
    for (let tries = 0; tries < 1200 && placed < 150; tries++) {
      const x = (r() * 2 - 1) * (H.fenceX - 0.3), z = FENCE_Z + 0.4 + r() * (5.5 - FENCE_Z);
      if (keepClear(x, z, 0.1)) continue;
      placed++;
      const s = 0.8 + 0.5 * r();
      DB.sph(dm, TRS(x, 0.012, z, 0, 0, 0, [0.03 * s, 0.01, 0.03 * s]), 10, r() < 0.8 ? "#fffdf4" : "#ffd8ec");
      DB.sph(dm, TRS(x, 0.02, z, 0, 0, 0, [0.012 * s, 0.008, 0.012 * s]), 8, "#ffd23a");
    }
    placed = 0;
    for (let tries = 0; tries < 800 && placed < 70; tries++) {
      const x = (r() * 2 - 1) * (H.fenceX - 0.2), z = FENCE_Z + 0.2 + r() * (5.5 - FENCE_Z);
      if (keepClear(x, z, 0.15)) continue;
      placed++;
      const s = 0.06 + 0.07 * r();
      DB.add(paint(new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), TRS(x, -0.005, z, r() * 3, 0, 0, [s * 1.4, s * 0.55, s]), (_p, n, c) => {
        c.copy(col("#5aa646")).lerp(col("#a8dc68"), 0.55 * sm(n.y));
      }), dm);
    }
    for (let x = -H.fenceX + 0.1; x < H.fenceX; x += 0.28) {
      const s = 0.1 + 0.06 * hashU(x * 13.1);
      DB.add(paint(new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), TRS(x, -0.01, fz + PD + 0.05, 0, 0, 0, [s * 1.6, s * 0.9, s]), (_p, n, c) => {
        c.copy(col("#4f9a44")).lerp(col("#94cc60"), 0.5 * sm(n.y));
      }), dm);
    }
    DB.build(R, false, NOINK);

    // ================= THE BUNTING: a fat line + chunky triangle flags (own meshes: they flutter) + THE BULBS =================
    const SB = new Bat();
    const pts = Array.from({ length: 41 }, (_, i) => new THREE.Vector3(...buntPt(i / 40)));
    SB.tube(hm("hyLine", { color: "#ffffff", vertexColors: true }), pts, 0.013, 80, "#6a4a38", 8);
    SB.build(R, false);
    const FL = [P.flagA, P.flagB, P.flagC, P.flagD].map((h) => paint(flagGeo(0.2, 0.25), null, (p, _n, c) => c.copy(col(h)).multiplyScalar(0.92 + 0.12 * (1 + p.y / 0.25))));
    const flagMat = hm("hyFlag", { color: "#ffffff", vertexColors: true, side: THREE.DoubleSide });
    // flags: two between each pair of bulbs + one before the first (never over a bulb)
    const bu = (i: number) => (i + 0.75) / (BULB_N + 0.5);
    const us: number[] = [bu(0) * 0.45];
    for (let i = 0; i < BULB_N; i++) { const a = bu(i), b = i < BULB_N - 1 ? bu(i + 1) : 1.0; us.push(a + (b - a) * 0.34, a + (b - a) * 0.68); }
    us.forEach((u, i) => {
      if (u > 0.985) return;
      const p = buntPt(u), m = new THREE.Mesh(FL[i % 4], flagMat), yaw = (hashU(i * 3.3) - 0.5) * 0.5;
      m.position.set(p[0], p[1] + 0.004, p[2]); m.scale.setScalar(0.85 + 0.3 * u); m.rotation.order = "YXZ"; m.rotation.set(0, yaw, 0);
      m.receiveShadow = true; m.frustumCulled = false; R.add(m);
      this.flags.push({ m, ph: hashU(i * 7.7), yaw });
    });
    // THE BULBS (own materials: colour per bulbOn) on short sockets
    const KB = new Bat(), sock = hm("hySock", { color: "#ffffff", vertexColors: true });
    for (let i = 0; i < BULB_N; i++) {
      const p = H.bulbs[i], m = new THREE.MeshBasicMaterial({ color: P.bulbOff, toneMapped: false });
      const b = new THREE.Mesh(new THREE.SphereGeometry(H.bulbR, 20, 14), m); b.position.set(p[0], p[1], p[2]); b.frustumCulled = false; R.add(b);
      this.bulbs.push(m); this.bulbMesh.push(b);
      const top = buntPt(bu(i)), y0 = p[1] + H.bulbR * 0.75;
      KB.cyl(sock, 0.024, 0.028, Math.max(0.02, top[1] - y0), 12, TRS(p[0], (top[1] + y0) / 2, p[2]), "#7a6a5a");
    }
    KB.build(R, false);

    // ================= THE SUN DISC (camera-facing, depth-tested: the crown occludes it as it sinks) =================
    this.sunMat = um("hySun2", { map: sunDiscTex(), transparent: true, depthWrite: false, fog: false, toneMapped: false });
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.sunMat); this.sun.layers.set(NOINK); this.sun.renderOrder = 1; this.sun.frustumCulled = false; R.add(this.sun);
  }
  update(_id: number, t: number, f: number, cam?: THREE.Camera) {
    const D = dusk(t), s = sunDiscPt(t), dip = sunDipAt(t).k;
    const lp = this.tmp.set(s[0] - YARD[0], s[1] - YARD[1], s[2] - YARD[2]);
    this.sun.position.copy(lp);
    if (cam) {
      this.cp.copy(cam.position).sub(this.root.position);
      this.sun.quaternion.copy(cam.quaternion); this.sun.scale.setScalar(this.cp.distanceTo(lp) * Math.tan((SUN_R_DEG * Math.PI) / 180));
    }
    this.sun.visible = dip < 0.999;
    // the disc warms + deepens as it sinks (a richer orange low on the horizon)
    this.sunMat.color.set("#ffffff").lerp(col("#ffb878"), 0.55 * Math.max(dip, D));
    this.hillMat.color.set("#ffffff").lerp(col("#b6a8ee"), D);
    this.farMat.color.set("#ffffff").lerp(col("#c8b4f0"), D);
    this.bulbs.forEach((m, i) => { const k = bulbOn(t, i); m.color.set(P.bulbOff).lerp(col("#ffc24a"), Math.min(1, k)).multiplyScalar(1 + 0.1 * k); this.bulbMesh[i].scale.setScalar(1 + 0.45 * Math.min(1, k) + 0.2 * Math.max(0, k - 1)); });
    // the flags hang + flutter gently (loop-safe)
    for (const F of this.flags) { F.m.rotation.x = 0.1 * cycSin(f, 1, F.ph) - 0.04; F.m.rotation.z = 0.05 * cycSin(f, 1, F.ph + 0.25); F.m.rotation.y = F.yaw + 0.06 * cycSin(f, 1, F.ph + 0.5); }
  }
}
