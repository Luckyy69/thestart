// OWNER: agent a (sets). THE FIELDS of THE COUNTRY ROAD: one deterministic FIELD MAP (1 m cells over the whole valley) that every ground
// layer reads, so the painted ground, the 3D lavender rows and the 3D sunflowers always agree:
//   - the ROAD DISTANCE + SIDE of every cell (east = the OUT lane's right = +x side; west = THE SUN's side), stamped from the road centre
//     line (extended straight past both ends so the road never visibly stops);
//   - the HEIGHT: the valley floor along the road + round HOME is FLAT (y = 0: the car rides on it); EAST of the road the hills roll up
//     (6-10 m); WEST (toward THE LOW SUN) they stay LOW (<= ~2 deg from the road) so THE SUN DISC always sits clear above them; the windmill's
//     round hill;
//   - the FIELDS: a wavy Voronoi patchwork (~32 m patches): LAVENDER rows, SUNFLOWER fields, golden WHEAT stubble, green MEADOW, with soft
//     green grass strips between patches; rows run along or across the road near it.
// The ground shader paints the rows / heads / stubble procedurally from that map (anti-aliased with fwidth: far rows melt into their mean
// colour, never moire). Near the road (the stretches the cameras ride), real 3D LAVENDER ROWS (round bumpy ridges, sage base -> violet
// flowers) and 3D SUNFLOWERS (round heads with a painted ink ring, facing THE SUN in the west; their backs show green bracts + a yellow
// petal fringe) stand on the same rows. Vegetation is NOINK (painted outlines instead of post ink: no black mush in the distance), never
// within 7.5 m of the road centre, never near a camera, nothing on poles, no stems (each head sits on a round leafy bush).
import * as THREE from "three";
import {
  roadPt, roadYaw, rightOf, fwdOf, ROAD_S0, ROAD_S1, HOME_C, DRIVE_C, DRIVE_R, WINDMILL_C, SHOTS, camAt, V3,
} from "./story";
import { rimMat, hm } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

// ---------------------------------------------------------------- the grid
export const GX0 = -340, GX1 = 340, GZ0 = -500, GZ1 = 200;
const NX = GX1 - GX0 + 1, NZ = GZ1 - GZ0 + 1;
const IDX = (i: number, j: number) => j * NX + i;
const h21 = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const vh = (x: number, z: number) => h21(x, z);
const vn = (x: number, z: number) => {
  const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = vh(xi, zi), b = vh(xi + 1, zi), c = vh(xi, zi + 1), d = vh(xi + 1, zi + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
};
const ss = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

/** the field types */
export const F_MEADOW = 0, F_LAV = 1, F_SUN = 2, F_WHEAT = 3;
/** the stretches of road the cameras ride / look at (road s, m): 3D vegetation is built only round these */
const RIDE_S: [number, number][] = [[-40, 150], [195, 290]];
const inRide = (s: number) => RIDE_S.some(([a, b]) => s >= a && s <= b);

type Seed = { x: number; z: number; type: number; ang: number; ph: number; hash: number; rd: number };
export type FieldMap = {
  dist: Float32Array; side: Int8Array; sNear: Float32Array; H: Float32Array;
  seedA: Int32Array; border: Float32Array; seeds: Seed[];
};

/** the extended road centre line (straight extrapolation past both ends; the car only uses ROAD_S0..ROAD_S1) */
const roadExt = (s: number): [number, number] => {
  if (s >= ROAD_S0 && s <= ROAD_S1) { const p = roadPt(s); return [p[0], p[2]]; }
  const e = s < ROAD_S0 ? ROAD_S0 : ROAD_S1, p = roadPt(e), f = fwdOf(roadYaw(e - Math.sign(s - e) * 0.8)), k = s - e;
  return [p[0] + f[0] * k, p[2] + f[2] * k];
};
const yawExt = (s: number) => roadYaw(Math.max(ROAD_S0 + 0.7, Math.min(ROAD_S1 - 0.7, s)));

let FM: FieldMap | null = null;
export const fieldMap = (): FieldMap => {
  if (FM) return FM;
  const N = NX * NZ, dist = new Float32Array(N).fill(1e9), side = new Int8Array(N), sNear = new Float32Array(N), H = new Float32Array(N);
  // ---- road distance: stamp samples of the (extended) road centre line ----
  const RS = 48;
  for (let s = -420; s <= 760; s += 0.5) {
    const [px, pz] = roadExt(s), r = rightOf(yawExt(s));
    const i0 = Math.max(0, Math.floor(px - RS - GX0)), i1 = Math.min(NX - 1, Math.ceil(px + RS - GX0));
    const j0 = Math.max(0, Math.floor(pz - RS - GZ0)), j1 = Math.min(NZ - 1, Math.ceil(pz + RS - GZ0));
    for (let j = j0; j <= j1; j++) {
      const z = GZ0 + j, dz = z - pz;
      for (let i = i0; i <= i1; i++) {
        const x = GX0 + i, dx = x - px, d = Math.hypot(dx, dz), k = IDX(i, j);
        if (d < dist[k]) { dist[k] = d; sNear[k] = s; side[k] = dx * r[0] + dz * r[2] >= 0 ? 1 : -1; }
      }
    }
  }
  // far cells: the road runs along z (monotonic), so |x - roadX(z)| is a fine distance + side
  const rx = new Float32Array(NZ);
  {
    let s = -420;
    for (let j = 0; j < NZ; j++) {
      const z = GZ0 + j;
      // walk s until the road z passes z (road z decreases with s)
      while (s < 760 && roadExt(s)[1] > z) s += 0.5;
      rx[j] = roadExt(s)[0];
    }
  }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const k = IDX(i, j);
    if (dist[k] > 1e8) { const dx = GX0 + i - rx[j]; dist[k] = Math.max(RS, Math.abs(dx) * 0.92); side[k] = dx >= 0 ? 1 : -1; sNear[k] = 9999; }
  }
  // ---- the height ----
  const hc = HOME_C, wm = WINDMILL_C;
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const k = IDX(i, j), x = GX0 + i, z = GZ0 + j, d = dist[k];
    const ramp = ss(5.5, 17, d), n1 = vn(x * 0.019 + 3.1, z * 0.019), n2 = vn(x * 0.052 + 9.7, z * 0.052 + 1.3);
    let h: number;
    if (side[k] > 0) h = ramp * (0.7 + Math.min(d - 5.5, 95) * 0.082 * (0.55 + 0.9 * n1) + 1.3 * n2);
    else h = ramp * (0.25 + Math.min(d - 5.5, 170) * 0.026 * (0.55 + 0.9 * n1) + 0.55 * n2);
    const home = Math.hypot(x - hc[0], z - hc[2]);
    h *= ss(15, 30, home);
    const wr2 = (x - wm[0]) ** 2 + (z - wm[2]) ** 2;
    h += 5.2 * Math.exp(-wr2 / (2 * 11 * 11)) * ss(5.5, 14, d);
    H[k] = h;
  }
  // ---- the fields: a wavy Voronoi patchwork ----
  const SP = 32, seeds: Seed[] = [], SX0 = Math.floor(GX0 / SP) - 1, SX1 = Math.ceil(GX1 / SP) + 1, SZ0 = Math.floor(GZ0 / SP) - 1, SZ1 = Math.ceil(GZ1 / SP) + 1;
  const SW = SX1 - SX0 + 1, seedAt = (a: number, b: number) => (b - SZ0) * SW + (a - SX0);
  const near = (x: number, z: number) => { const i = Math.round(x - GX0), j = Math.round(z - GZ0); return i >= 0 && i < NX && j >= 0 && j < NZ ? IDX(i, j) : -1; };
  let cnt = 0;
  for (let b = SZ0; b <= SZ1; b++) for (let a = SX0; a <= SX1; a++) {
    const x = (a + 0.5 + (h21(a, b) - 0.5) * 0.75) * SP, z = (b + 0.5 + (h21(a + 31, b - 7) - 0.5) * 0.75) * SP, hash = h21(a * 3.7, b * 1.3);
    const k = near(x, z), rd = k >= 0 ? dist[k] : 999, sN = k >= 0 ? sNear[k] : 9999;
    let type: number;
    if (rd < 60) { const cyc = [F_LAV, F_SUN, F_LAV, F_SUN, F_MEADOW, F_LAV, F_SUN, F_WHEAT]; type = cyc[(cnt++ + Math.floor(hash * 3)) % cyc.length]; }
    else type = hash < 0.3 ? F_LAV : hash < 0.55 ? F_SUN : hash < 0.8 ? F_MEADOW : F_WHEAT;
    if (Math.hypot(x - HOME_C[0], z - HOME_C[2]) < 30) type = F_LAV;   // lavender round HOME
    // C3ride looks WEST across the car (s ~200-270): lavender + wheat behind it; the sunflowers stand on the EAST side there
    if (rd < 60 && sN > 185 && sN < 295) { const kk = k >= 0 ? side[k] : 1; type = kk < 0 ? (hash < 0.72 ? F_LAV : F_MEADOW) : F_SUN; }
    let ang: number;
    if (rd < 60 && sN < 9000) { const y = yawExt(sN), f = fwdOf(y), r = rightOf(y), along = h21(a + 5, b + 5) < 0.55; const v = along ? r : f; ang = Math.atan2(v[2], v[0]); }
    else ang = h21(a - 3, b + 11) * Math.PI;
    ang = ((ang % Math.PI) + Math.PI) % Math.PI;
    seeds.push({ x, z, type, ang, ph: h21(a + 13, b + 2), hash, rd });
  }
  const seedA = new Int32Array(N), border = new Float32Array(N);
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const x = GX0 + i, z = GZ0 + j;
    const wx = x + 7 * Math.sin(z * 0.043 + 1.1) + 3 * Math.sin(z * 0.11), wz = z + 7 * Math.sin(x * 0.047 + 2.3) + 3 * Math.sin(x * 0.13);
    const a0 = Math.floor(wx / SP), b0 = Math.floor(wz / SP);
    let d1 = 1e9, d2 = 1e9, k1 = 0, k2 = 0;
    for (let b = b0 - 1; b <= b0 + 1; b++) for (let a = a0 - 1; a <= a0 + 1; a++) {
      if (a < SX0 || a > SX1 || b < SZ0 || b > SZ1) continue;
      const q = seedAt(a, b), S = seeds[q], d = (wx - S.x) ** 2 + (wz - S.z) ** 2;
      if (d < d1) { d2 = d1; k2 = k1; d1 = d; k1 = q; } else if (d < d2) { d2 = d; k2 = q; }
    }
    const A = seeds[k1], B = seeds[k2], L = Math.hypot(B.x - A.x, B.z - A.z) || 1;
    const k = IDX(i, j);
    seedA[k] = k1; border[k] = (d2 - d1) / (2 * L);
  }
  FM = { dist, side, sNear, H, seedA, border, seeds };
  return FM;
};
/** bilinear sample of a cell array (clamped to the grid) */
const bil = (A: Float32Array, x: number, z: number) => {
  const fx = Math.max(0, Math.min(NX - 1.001, x - GX0)), fz = Math.max(0, Math.min(NZ - 1.001, z - GZ0));
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j;
  return (A[IDX(i, j)] * (1 - u) + A[IDX(i + 1, j)] * u) * (1 - v) + (A[IDX(i, j + 1)] * (1 - u) + A[IDX(i + 1, j + 1)] * u) * v;
};
/** ground height (m) at a world point (the same surface the ground mesh is built from) */
export const groundH = (x: number, z: number) => bil(fieldMap().H, x, z);
/** the road distance (m, from the centre line) at a world point (field-map resolution) */
export const fieldRoadD = (x: number, z: number) => bil(fieldMap().dist, x, z);
/** the field patch at a world point: its seed + type + the distance to its border (m) */
export const fieldAt = (x: number, z: number) => {
  const M = fieldMap(), i = Math.round(x - GX0), j = Math.round(z - GZ0);
  if (i < 0 || i >= NX || j < 0 || j >= NZ) return { seed: -1, type: F_MEADOW, border: 0 };
  const k = IDX(i, j), q = M.seedA[k];
  return { seed: q, type: M.seeds[q].type, border: M.border[k] };
};

// ---------------------------------------------------------------- the ground textures (field map -> GPU)
const fieldTextures = () => {
  const M = fieldMap(), N = NX * NZ, T = new Uint8Array(N * 4), L = new Uint8Array(N * 4);
  for (let k = 0; k < N; k++) {
    const S = M.seeds[M.seedA[k]], x = GX0 + (k % NX), z = GZ0 + Math.floor(k / NX);
    T[k * 4] = S.type * 60; T[k * 4 + 1] = Math.round((S.ang / Math.PI) * 255); T[k * 4 + 2] = Math.round(S.ph * 255); T[k * 4 + 3] = Math.round(S.hash * 255);
    L[k * 4] = Math.round(Math.min(1, M.border[k] / 6) * 255); L[k * 4 + 1] = Math.round(Math.min(1, M.dist[k] / 40) * 255);
    const home = Math.hypot(x - HOME_C[0], z - HOME_C[2]);
    L[k * 4 + 2] = Math.round(Math.min(1, Math.max(0, (13 - home) / 3)) * 255);
    // A = the 3D-vegetation zone: road distance / 100 along the ridden stretches (1 elsewhere)
    L[k * 4 + 3] = inRide(M.sNear[k]) ? Math.round(Math.min(1, M.dist[k] / 100) * 255) : 255;
  }
  const mk = (a: Uint8Array, filt: THREE.MagnificationTextureFilter) => {
    const t = new THREE.DataTexture(a, NX, NZ, THREE.RGBAFormat, THREE.UnsignedByteType);
    t.magFilter = filt; t.minFilter = filt === THREE.NearestFilter ? THREE.NearestFilter : THREE.LinearFilter; t.generateMipmaps = false; t.flipY = false;
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t;
  };
  return { T: mk(T, THREE.NearestFilter), L: mk(L, THREE.LinearFilter) };
};

/** the field palette (on-screen-ish sRGB hex; converted to linear for the shader) */
export const FIELD_COL = {
  lav: "#9670dc", lavHi: "#c8a4ff", lavLo: "#6a4cb0", soil: "#6f7a44",
  sunY: "#ffc832", sunC: "#7a4a1c", leaf: "#3f8c38", leafHi: "#66b048",
  wheat: "#ecd488", wheatDk: "#d2b06a", grass: "#92cc50", grassDk: "#5ea040", verge: "#e4cf98", strip: "#6eb04a", lawn: "#8ed05a",
};

const GROUND_GLSL = /* glsl */ `
uniform sampler2D uFT; uniform sampler2D uFL; uniform vec4 uG;
uniform vec3 uLav, uLavHi, uLavLo, uSoil, uSunY, uSunC, uLeaf, uLeafHi, uWheat, uWheatDk, uGrass, uGrassDk, uVerge, uStrip, uLawn;
varying vec3 vWP;
float fh21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float fvn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(fh21(i), fh21(i + vec2(1.0, 0.0)), f.x), mix(fh21(i + vec2(0.0, 1.0)), fh21(i + vec2(1.0, 1.0)), f.x), f.y); }
vec3 fieldCol(){
  vec2 p = vWP.xz, uv = (p - uG.xy + 0.5) * uG.zw;
  vec4 T = texture2D(uFT, uv), L = texture2D(uFL, uv);
  float type = floor(T.r * 255.0 / 60.0 + 0.5), ang = T.g * 3.14159265, ph = T.b * 7.0, sd = T.a;
  float border = L.r * 6.0, rd = L.g * 40.0, home = L.b;
  vec2 n = vec2(cos(ang), sin(ang)), td = vec2(-n.y, n.x);
  float nz = fvn(p * 0.21), nz2 = fvn(p * 1.3 + 3.0), nz3 = fvn(p * 0.05 + 11.0);
  vec3 c;
  if (type < 0.5) {            // MEADOW: soft green with lighter patches
    c = mix(uGrassDk, uGrass, 0.45 + 0.4 * nz + 0.15 * nz2);
  } else if (type < 1.5) {     // LAVENDER ROWS (row centres at fract = 0.5, 1.5 m apart)
    float r = dot(p, n) / 1.5 + ph, w = fwidth(r), f = abs(fract(r) - 0.5) * 2.0;
    float ridge = 1.0 - smoothstep(0.42, 0.78, f);
    vec3 lc = mix(mix(uLavLo, uLav, 0.55 + 0.45 * ridge), uLavHi, ridge * smoothstep(0.55, 0.95, nz2) * 0.6);
    vec3 cc = mix(uSoil, lc, ridge), mean = mix(uSoil, uLav, 0.66);
    c = mix(cc, mean, smoothstep(0.12, 0.45, w));
  } else if (type < 2.5) {     // SUNFLOWERS: round heads in rows on dark leaves
    float r = dot(p, n) / 1.1 + ph, q = dot(p, td) / 0.75 + ph * 3.0;
    vec2 cell = floor(vec2(r, q)), fr = fract(vec2(r, q)) - 0.5;
    vec2 jit = (vec2(fh21(cell), fh21(cell + 17.0)) - 0.5) * 0.3;
    float dd = length((fr - jit) * vec2(1.1, 0.75));
    float petal = 1.0 - smoothstep(0.19, 0.23, dd), eye = 1.0 - smoothstep(0.075, 0.095, dd);
    vec3 cc = mix(mix(uLeaf, uLeafHi, 0.3 + 0.5 * nz2), uSunY, petal); cc = mix(cc, uSunC, eye);
    float w = max(fwidth(r), fwidth(q));
    vec3 mean = mix(uLeaf, uSunY, 0.4);
    c = mix(cc, mean, smoothstep(0.1, 0.4, w));
    // near the road the real 3D sunflowers stand here: paint only their leafy ground (no flat yellow rings under the camera)
    vec3 leafy = mix(uLeaf * 0.8, uLeafHi, 0.25 + 0.5 * nz2);
    c = mix(leafy, c, smoothstep(0.55, 0.64, L.a));
  } else {                     // golden WHEAT stubble
    float r = dot(p, n) / 0.6 + ph, w = fwidth(r), s = 0.5 + 0.5 * sin(r * 6.2832);
    c = mix(uWheatDk, uWheat, mix(s, 0.5, smoothstep(0.15, 0.5, w)) * 0.65 + 0.35 * nz);
  }
  // per-patch tint variation + big soft value variation (painted, not flat)
  c *= 0.93 + 0.12 * sd; c *= 0.94 + 0.1 * nz3;
  // grass strips between the patches
  c = mix(c, mix(uStrip, uGrass, 0.35 * nz), 1.0 - smoothstep(0.55, 1.25, border));
  // HOME's lawn
  c = mix(c, mix(uGrassDk, uLawn, 0.6 + 0.4 * nz), home);
  // the road verges: grass, then the sandy edge under the road ribbon's own verge
  c = mix(c, mix(uGrassDk, uGrass, 0.55 + 0.35 * nz + 0.1 * nz2), 1.0 - smoothstep(4.9, 6.4, rd));
  c = mix(c, uVerge, 1.0 - smoothstep(2.6, 3.3, rd));
  return c;
}
`;

/** the ground material: the world's two-tone Lambert + the procedural field colours */
export const groundMat = () => {
  const m = hm("tbGround2", { color: "#ffffff" }) as THREE.MeshLambertMaterial;
  if ((m.userData as { field?: boolean }).field) return m;
  (m.userData as { field?: boolean }).field = true;
  const { T, L } = fieldTextures(), base = m.onBeforeCompile;
  const U: Record<string, { value: unknown }> = { uFT: { value: T }, uFL: { value: L }, uG: { value: new THREE.Vector4(GX0, GZ0, 1 / NX, 1 / NZ) } };
  const name: Record<string, string> = { lav: "uLav", lavHi: "uLavHi", lavLo: "uLavLo", soil: "uSoil", sunY: "uSunY", sunC: "uSunC", leaf: "uLeaf", leafHi: "uLeafHi", wheat: "uWheat", wheatDk: "uWheatDk", grass: "uGrass", grassDk: "uGrassDk", verge: "uVerge", strip: "uStrip", lawn: "uLawn" };
  for (const [k, u] of Object.entries(name)) U[u] = { value: new THREE.Color((FIELD_COL as Record<string, string>)[k]) };
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r);
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + GROUND_GLSL)
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb *= fieldCol();");
  };
  m.customProgramCacheKey = () => "tbGround2";
  return m;
};

/** the ground mesh: a non-uniform grid (fine round the road the cameras ride, coarser out to the edges) */
export const groundMesh = () => {
  const M = fieldMap();
  const axis = (a0: number, a1: number, c0: number, c1: number, fine: number) => {
    const out: number[] = [];
    for (let v = c0; v <= c1 + 1e-6; v += fine) out.push(v);
    let st = fine, v = c0;
    while (v > a0) { st = Math.min(st * 1.1, 14); v -= st; out.unshift(Math.max(a0, v)); }
    st = fine; v = out[out.length - 1];
    while (v < a1) { st = Math.min(st * 1.1, 14); v += st; out.push(Math.min(a1, v)); }
    return out;
  };
  const xs = axis(GX0, GX1, -70, 70, 1.5), zs = axis(GZ0, GZ1, -300, 60, 1.5);
  const nx = xs.length, pos = new Float32Array(nx * zs.length * 3), idx: number[] = [];
  let k = 0;
  for (const z of zs) for (const x of xs) { pos[k++] = x; pos[k++] = bil(M.H, x, z) - 0.015; pos[k++] = z; }
  for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, d, b, b, d, e); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, groundMat());
  mesh.receiveShadow = true; mesh.frustumCulled = false;
  return mesh;
};

// ---------------------------------------------------------------- 3D vegetation (near the ridden road only)
/** camera positions of every shot (vegetation keeps clear of the lens) */
let CAMP: THREE.Vector3[] | null = null;
const camPts = () => {
  if (CAMP) return CAMP;
  CAMP = [];
  for (const s of SHOTS) for (let f = s.a; f < s.b; f += 2) { const c = camAt(s.id, f); CAMP.push(new THREE.Vector3(...c.pos)); }
  return CAMP;
};
const nearCam = (x: number, y: number, z: number, r: number) => { for (const p of camPts()) if ((p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2 < r * r) return true; return false; };
/** is a world point a valid 3D-vegetation spot of field type `type` (inside its patch, off the road, off HOME, near a ridden stretch)? */
const vegOK = (x: number, z: number, type: number, seed: number, edge: number) => {
  const M = fieldMap(), i = Math.round(x - GX0), j = Math.round(z - GZ0);
  if (i < 0 || i >= NX || j < 0 || j >= NZ) return false;
  const k = IDX(i, j);
  if (M.seedA[k] !== seed || M.seeds[seed].type !== type || M.border[k] < edge) return false;
  const d = M.dist[k];
  if (d < 7.6 || d > 58 || !inRide(M.sNear[k])) return false;
  if (Math.hypot(x - HOME_C[0], z - HOME_C[2]) < 7.5 || Math.hypot(x - DRIVE_C[0], z - DRIVE_C[2]) < DRIVE_R + 3) return false;
  return true;
};

const sunHeadTex = () => ctex("tbSunHead", 512, 256, (g) => {
  // left half = the FRONT (petals + seed centre + an ink ring), right half = the BACK (green bracts + a yellow petal fringe)
  const petals = (cx: number, cy: number, R: number, col: string, dk: string, ink: boolean) => {
    for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 18; i++) {
      const a = ((i + ring * 0.5) / 18) * Math.PI * 2;
      g.save(); g.translate(cx, cy); g.rotate(a);
      g.beginPath(); g.ellipse(R * 0.62, 0, R * 0.36, R * 0.13, 0, 0, Math.PI * 2);
      const gr = g.createLinearGradient(R * 0.25, 0, R, 0); gr.addColorStop(0, dk); gr.addColorStop(0.5, col); gr.addColorStop(1, col);
      g.fillStyle = gr; g.fill();
      if (ink) { g.lineWidth = 3; g.strokeStyle = "rgba(40,20,10,0.75)"; g.stroke(); }
      g.restore();
    }
  };
  // FRONT
  petals(128, 128, 120, "#ffd23c", "#f0a020", true);
  let gr = g.createRadialGradient(118, 118, 4, 128, 128, 48);
  gr.addColorStop(0, "#9a5a26"); gr.addColorStop(0.7, "#6a3a18"); gr.addColorStop(1, "#4a2610");
  g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 46, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,200,120,0.25)"; for (let i = 0; i < 40; i++) { const a = i * 2.4, r = 6 + (i % 7) * 5.5; g.beginPath(); g.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 2.2, 0, 7); g.fill(); }
  g.lineWidth = 5; g.strokeStyle = "rgba(36,18,8,0.9)"; g.beginPath(); g.arc(128, 128, 46, 0, Math.PI * 2); g.stroke();
  // BACK
  petals(384, 128, 120, "#ffc838", "#e8a020", true);
  gr = g.createRadialGradient(378, 120, 6, 384, 128, 80);
  gr.addColorStop(0, "#7ac04a"); gr.addColorStop(0.75, "#4e9a3a"); gr.addColorStop(1, "#3a7a30");
  g.fillStyle = gr; g.beginPath(); g.arc(384, 128, 78, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(40,90,30,0.55)"; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; g.beginPath(); g.ellipse(384 + Math.cos(a) * 58, 128 + Math.sin(a) * 58, 16, 7, a, 0, 7); g.fill(); }
  g.lineWidth = 5; g.strokeStyle = "rgba(24,40,16,0.85)"; g.beginPath(); g.arc(384, 128, 78, 0, Math.PI * 2); g.stroke();
});
/** a two-sided head quad: front (+z) = the left atlas half, back (-z) = the right half */
const headGeo = () => {
  const pos = [-0.5, -0.5, 0.004, 0.5, -0.5, 0.004, 0.5, 0.5, 0.004, -0.5, 0.5, 0.004, 0.5, -0.5, -0.004, -0.5, -0.5, -0.004, -0.5, 0.5, -0.004, 0.5, 0.5, -0.004];
  const nor = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1];
  // the back face is mirrored so its picture reads the right way round from behind
  const uv = [0, 0, 0.5, 0, 0.5, 1, 0, 1, 0.5, 0, 1, 0, 1, 1, 0.5, 1];
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
  return g;
};
/** a round leafy bush (a lumpy ball, flattened bottom) */
const bushGeo = (seg = 10) => {
  const g = new THREE.SphereGeometry(1, seg, Math.max(6, seg >> 1)), p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.12 * Math.sin(x * 5 + 1) * Math.sin(z * 5 + 2) + 0.08 * Math.sin((x + y) * 7);
    p.setXYZ(i, x * k, Math.max(-0.35, y) * k, z * k);
  }
  g.computeVertexNormals();
  return g;
};

/** THE 3D SUNFLOWERS (instanced heads + bushes) */
export const buildSunflowers = (parent: THREE.Object3D, sunBearingDeg: number) => {
  const M = fieldMap(), pts: { x: number; z: number; y: number; s: number; yaw: number; tilt: number; c: number }[] = [];
  const sb = (sunBearingDeg * Math.PI) / 180, faceYaw = Math.atan2(Math.cos(sb), Math.sin(sb));   // yaw whose +z faces the sun
  M.seeds.forEach((S, q) => {
    if (S.type !== F_SUN || S.rd > 75) return;
    const n = [Math.cos(S.ang), Math.sin(S.ang)], t = [-n[1], n[0]];
    for (let a = -40; a <= 40; a++) for (let b = -60; b <= 60; b++) {
      const r = a + 0.5 - ((S.ph * 7) % 1), qq = b + 0.5 - ((S.ph * 21) % 1);
      const jr = (h21(a + q * 0.37, b) - 0.5) * 0.3, jq = (h21(a + 17 + q * 0.37, b + 17) - 0.5) * 0.3;
      const R = (r + jr) * 1.1, Q = (qq + jq) * 0.75;
      const x = S.x + n[0] * R + t[0] * Q, z = S.z + n[1] * R + t[1] * Q;
      if (!vegOK(x, z, F_SUN, q, 1.1)) continue;
      const d = M.dist[IDX(Math.round(x - GX0), Math.round(z - GZ0))], h0 = bil(M.H, x, z);
      const hh = (d < 11 ? 1.05 : 1.2) + 0.2 * h21(a * 1.3 + q, b * 0.7);
      if (nearCam(x, h0 + hh, z, 5.0)) continue;
      pts.push({ x, z, y: h0, s: 0.64 + 0.14 * h21(a + q, b - 3), yaw: faceYaw + (h21(a - q, b) - 0.5) * 1.5, tilt: 0.12 + 0.18 * h21(a, b + q), c: h21(a + 2, b + q * 3) });
      // keep the field's own rows readable: the heights live in y below
      pts[pts.length - 1].y = h0 + hh;
    }
  });
  const n = pts.length;
  const headM = rimMat("tbSunHead", { map: sunHeadTex(), alphaTest: 0.5, rim: 0.6, trans: 0.75, rimCol: "#ffc070", transCol: "#ffd860" });
  const bushM = rimMat("tbSunBush", { color: "#ffffff", rim: 0.8, trans: 0.4, rimCol: "#ffc070", transCol: "#c8ff60" });
  const heads = new THREE.InstancedMesh(headGeo(), headM, n), bushes = new THREE.InstancedMesh(bushGeo(9), bushM, n), tops = new THREE.InstancedMesh(bushGeo(8), bushM, n);
  // the head's round green BACK (a shallow dome behind the petals: edge-on a head still reads round, never a line)
  const domeG = new THREE.SphereGeometry(0.3, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2); domeG.rotateX(-Math.PI / 2); domeG.scale(1, 1, 0.42); domeG.translate(0, 0, -0.008);
  const domes = new THREE.InstancedMesh(domeG, rimMat("tbSunDome", { color: "#ffffff", rim: 0.7, trans: 0.3, rimCol: "#ffc070", transCol: "#c8ff60" }), n);
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(), lc = [new THREE.Color("#4e9a3c"), new THREE.Color("#3e8a36"), new THREE.Color("#5aa844")];
  pts.forEach((p, i) => {
    e.set(p.tilt, p.yaw, 0, "YXZ"); q4.setFromEuler(e);
    m4.compose(new THREE.Vector3(p.x, p.y, p.z), q4, new THREE.Vector3(p.s, p.s, p.s)); heads.setMatrixAt(i, m4);
    heads.setColorAt(i, c.setRGB(1, 0.94 + 0.06 * p.c, 0.9 + 0.1 * p.c)); domes.setMatrixAt(i, m4); domes.setColorAt(i, lc[Math.floor(p.c * 2.99)]);
    e.set(0, p.yaw * 3.1, 0); q4.setFromEuler(e);
    // the plant: a round leafy ball low down + a smaller leafy ball under the head (a soft column, no stem)
    const g0 = bil(M.H, p.x, p.z), top = p.y - 0.16 * p.s - g0;
    m4.compose(new THREE.Vector3(p.x, g0 + top * 0.3, p.z), q4, new THREE.Vector3(0.34, top * 0.36, 0.34)); bushes.setMatrixAt(i, m4);
    e.set(0, p.yaw * 1.7 + 1, 0); q4.setFromEuler(e);
    m4.compose(new THREE.Vector3(p.x, g0 + top * 0.72, p.z), q4, new THREE.Vector3(0.24, top * 0.28, 0.24)); tops.setMatrixAt(i, m4);
    bushes.setColorAt(i, lc[Math.floor(p.c * 2.99)]); tops.setColorAt(i, lc[(Math.floor(p.c * 2.99) + 1) % 3]);
  });
  for (const m of [heads, bushes, tops, domes]) { m.layers.set(NOINK); m.frustumCulled = false; m.receiveShadow = true; m.castShadow = false; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; parent.add(m); }
  return n;
};

/** THE 3D LAVENDER ROWS: one round bumpy ridge per row segment (sage base -> violet flower top, round tapered ends) */
export const buildLavender = (parent: THREE.Object3D) => {
  const M = fieldMap(), pos: number[] = [], col: number[] = [], idx: number[] = [];
  const RING = 9, base = new THREE.Color("#6f8a58"), mid = new THREE.Color("#8466c8"), top = new THREE.Color("#a884ec"), hi = new THREE.Color("#c4a2ff"), cc = new THREE.Color();
  let rows = 0;
  M.seeds.forEach((S, q) => {
    if (S.type !== F_LAV || S.rd > 75) return;
    const n = [Math.cos(S.ang), Math.sin(S.ang)], t = [-n[1], n[0]], ph = S.ph * 7;
    for (let a = -36; a <= 36; a++) {
      // row centre: dot(p, n) / 1.5 + ph = k + 0.5  ->  dot(p, n) = 1.5 * (k + 0.5 - ph)
      const base0 = S.x * n[0] + S.z * n[1], k = Math.floor(base0 / 1.5 + ph) + a, off = 1.5 * (k + 0.5 - ph);
      const ox = n[0] * off, oz = n[1] * off;   // a point on the row line = ox,oz + t * u (in world, relative to the origin)
      // project the seed onto the row line to centre the march
      const u0 = S.x * t[0] + S.z * t[1];
      let seg: [number, number][] = [];
      const flush = () => {
        if (seg.length >= 3) { emit(seg); rows++; }
        seg = [];
      };
      const emit = (P: [number, number][]) => {
        const L = P.length, v0 = pos.length / 3;
        for (let i = 0; i < L; i++) {
          const [x, z] = P[i], gy = bil(M.H, x, z) - 0.02;
          // round dome ends (a quarter-ellipse cap ~0.55 m long), never a pointed taper
          const eu = Math.min(1, (Math.min(i, L - 1 - i) * 0.45) / 0.55), endS = Math.sqrt(Math.max(0, 1 - (1 - eu) * (1 - eu)));
          const bump = 0.9 + 0.1 * Math.sin(i * 1.9 + q) + 0.04 * Math.sin(i * 4.3 + a);
          const W = 0.55 * bump * endS, Hh = 0.44 * bump * endS;
          for (let j = 0; j <= RING; j++) {
            const th = (j / RING) * Math.PI, cx = Math.cos(th), sy = Math.sin(th);
            pos.push(x + n[0] * cx * W, gy + sy * Hh, z + n[1] * cx * W);
            const up = sy, fl = h21(i * 0.7 + a, j + q) > 0.6 ? 1 : 0;
            cc.copy(base).lerp(mid, ss(0.15, 0.6, up)).lerp(top, ss(0.6, 0.95, up)); if (fl && up > 0.5) cc.lerp(hi, 0.5);
            col.push(cc.r, cc.g, cc.b);
          }
          if (i > 0) for (let j = 0; j < RING; j++) { const A = v0 + (i - 1) * (RING + 1) + j, B = A + 1, C2 = A + RING + 1, D = C2 + 1; idx.push(A, C2, B, B, C2, D); }
        }
      };
      for (let u = -60; u <= 60; u += 0.45) {
        const x = ox + t[0] * (u0 + u), z = oz + t[1] * (u0 + u);
        if (vegOK(x, z, F_LAV, q, 0.9) && !nearCam(x, bil(M.H, x, z) + 0.4, z, 2.2)) seg.push([x, z]); else flush();
      }
      flush();
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, rimMat("tbLavRows", { vertexColors: true, side: THREE.DoubleSide, rim: 1.0, trans: 0.35, rimCol: "#ffb878", transCol: "#e0b8ff" }));
  m.layers.set(NOINK); m.frustumCulled = false; m.receiveShadow = true; m.castShadow = false; parent.add(m);
  return rows;
};
export type { V3 };
