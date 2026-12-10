// OWNER: agent a (sets). THE BACK GARDEN (local to HOME = world origin, sets_layout GARDEND; shots 1 "gold" THE HOOK, 2 "gold" THE
// WORKBENCH, 3 "gold" THE FENCE + the artist, 4 "gold" -> "dusk" 595-625 THE TURN (THE SUN SINKS BEHIND THE HILL), 6 "meme" THE PEAK at
// dusk, 7 "gold" FOLLOW + THE LOOP). Lit by the WORLD rig (bridge two-tone: the look's lit / shade colours + the world sun's shadow map;
// foliage, pickets + the hill add a warm BACKLIGHT RIM that fades out as the sun sets), so cast, props and set always agree.
// Started from nose/sets_park (the ground grid, clouds, veg batches), re-dressed as a storybook back garden at golden hour:
//   THE LAWN: a striped mown lawn (vertex-colour mown bands + grassHD), daisies + clover kept off every contract spot, a stepping-stone path
//     through THE HEDGE GAP (x -2.35..-1.3): the low sun (bearing 235, el 9) pours through that gap onto THE HOOK SPOT, so BEAN stands in a
//     strip of gold with his long shadow toward camera-right while the hedge throws long blue shade either side (RULE 3).
//   THE HOOK SPOT (x 0): a low clipped HEDGE (0.9 m, a soft leafy skin + backlit rim) across the back at HEDGE_Z, a flower bed at its foot
//     (tulips, daisies), the deckchair is props'. Frame 0: calm hedge top + sky behind his head; a BUTTERFLY loops over the bed (period 136).
//   THE WORKBENCH (x +3): the garden SHED (orange plank walls, a blue shingle gable, a window with a pot plant, a door, tools hung on the
//     front: a saw, a yellow FOLDING RULE, a hammer; a water butt + pots + a watering can), the low WORKBENCH (flat clear top at BENCH_H, a
//     vice at the far end, a shelf of pots), the upturned slatted CRATE; a SNAIL creeps along the bench's front edge (only grows).
//   THE FENCE (x -3.5): a picket fence at FENCE_Z (pickets with gaps: the low sun throws golden stripes onto the lawn), posts + rails, the
//     painted HEIGHT CHART board (sets_gdtex chartTex: cm ticks, 0-200, red 150-160, a giraffe; no words; 0 cm exactly at the lawn), a
//     flower strip at its foot (clear of the chart), sunflowers hiding the fence end, (twonose: the robin hops on THE HEDGE TOP screen-left of BEAN, period 136).
//   BEYOND: a meadow, a patchwork of far fields, tree belts, far cottages (their windows glow at dusk), THE HILL (HILL_L, a broad round dome
//     on the sun bearing; its ridge OCCLUDES the sun disc in THE TURN: depth-written, rim-lit), a hazy far range LOWER than the ridge on the
//     sun line, painted clouds (gold + dusk sets crossfading with the sunset).
// Every dressing piece is tested against the story cameras: nothing in THE WATERMARK CORNER of any garden camera (sets_layout
// inWatermark) and nothing but the hill in C4turn's line to the sun (blocksSunset). THE LOOP: every idle gag is a pure function of
// loopF(f) with periods dividing 1088 (8 / 34 / 136).
// (twonose) THE HOOK SPOT is the only spot in camera: the workbench, shed + fence stay as far dressing (out of every camera); the far
// cottages moved off the view axis (never behind BEAN's head or the inserts); the HEAD guard tests the twonose garden cameras.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { HOME, RL_PAL, loopF, smooth, FENCE_Z, HEDGE_Z, BENCH_H, CHART_L, CRATE_L, CRATE_H, SHED_L, HILL_L, HILL_H, SUN_BEARING, SHOTS, BEAN3_L, EASEL_L, ARTIST_IN_L, DECK_L, SHOE_L } from "./story";
import { duskAt, inWatermark, blocksSunset } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { twoTone } from "../bridge/shade";
import { ctex, rng, grassHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg, VegKind } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import * as GT from "./sets_gdtex";
import { untone } from "../bridge/shade";
import { LOOKS } from "./looks";
import { TOTAL } from "./story";

// ---------------------------------------------------------------- noise + materials
const vh = (x: number, z: number) => { const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return s - Math.floor(s); };
const vn = (x: number, z: number) => {
  const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = vh(xi, zi), b = vh(xi + 1, zi), c = vh(xi, zi + 1), d = vh(xi + 1, zi + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
};
const MC = new Map<string, THREE.Material>();
const hm = (key: string, o: THREE.MeshLambertMaterialParameters = {}) => {
  let m = MC.get(key) as THREE.MeshLambertMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(o)); MC.set(key, m); }
  return m;
};
/** the BACKLIGHT RIM strength (1 gold -> 0 dusk: the sun has set behind the hill, the rims go out with it) */
const RIMK = { value: 1 };
/** a two-tone Lambert + a warm BACKLIGHT RIM (fresnel x how far the sun sits behind the surface) + a soft leaf translucency */
const rimM = (key: string, o: THREE.MeshLambertMaterialParameters, rim = 0.9, trans = 0.25, rimCol = "#ffb060", transCol = "#d8ff70") => {
  let m = MC.get(key) as THREE.MeshLambertMaterial | undefined;
  if (m) return m;
  const mm = twoTone(new THREE.MeshLambertMaterial(o));
  const base = mm.onBeforeCompile, rc = new THREE.Color(rimCol).multiplyScalar(rim), tc = new THREE.Color(transCol).multiplyScalar(trans);
  mm.onBeforeCompile = (sh, r) => {
    base.call(mm, sh, r);
    Object.assign(sh.uniforms, { uRimK: RIMK, uRimC: { value: new THREE.Vector3(rc.r, rc.g, rc.b) }, uTrC: { value: new THREE.Vector3(tc.r, tc.g, tc.b) } });
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uRimC; uniform vec3 uTrC; uniform float uRimK;")
      .replace("#include <aomap_fragment>", `#if NUM_DIR_LIGHTS > 0
{
  vec3 sV = directionalLights[ 0 ].direction;
  float back = clamp( dot( -geometryViewDir, sV ), 0.0, 1.0 );
  float fr = pow( 1.0 - clamp( abs( dot( geometryNormal, geometryViewDir ) ), 0.0, 1.0 ), 2.4 );
  float vis = max( sunVis, 0.35 );
  reflectedLight.directDiffuse += uRimK * uRimC * fr * smoothstep( 0.05, 0.8, back ) * vis;
  reflectedLight.directDiffuse += uRimK * diffuseColor.rgb * uTrC * smoothstep( 0.0, 0.9, back ) * clamp( dot( -geometryNormal, sV ) * 0.5 + 0.5, 0.0, 1.0 ) * vis;
}
#endif
#include <aomap_fragment>`);
  };
  mm.customProgramCacheKey = () => `rlRim_${rim}_${trans}_${rimCol}_${transCol}`;
  MC.set(key, mm);
  return mm;
};
const rep2 = (t: THREE.Texture, x = 1, y = 1) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
const INK = "#241726";
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const glideG = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(HOME[0] + x, HOME[1] + y, HOME[2] + z);
const hex = (c: THREE.Color) => "#" + c.getHexString();

// ---------------------------------------------------------------- layout (local = world: HOME is the origin)
const HEDGE_H = 0.9, HEDGE_D = 0.72;
/** the hedge's top surface height near x -1 (the robin's perch) */
const HEDGE_TOP = HEDGE_H - 0.03;
/** the hedge runs: [x0, x1] at HEDGE_Z (the GAP x -2.35..-1.3 lets the low sun onto THE HOOK SPOT) */
const HEDGES: [number, number][] = [[-9.5, -2.35], [-1.3, 2.4], [4.45, 10.5]];
const FENCE_X0 = -8.6, FENCE_X1 = -1.72, PICKET_W = 0.11, PICKET_GAP = 0.05, PICKET_H = 1.72;
const SH = { x0: SHED_L[0] - 0.8, x1: SHED_L[0] + 0.8, z0: SHED_L[2] - 0.72, z1: SHED_L[2] + 0.7, h: 1.86, ridge: 2.42 };
const BENCH = { x0: 2.07, x1: 2.83, z0: -0.22, z1: 0.216 };
const SUNB = THREE.MathUtils.degToRad(SUN_BEARING);
/** THE HILL: a broad round dome centred on HILL_L (summit HILL_H), long across the sun line, short along it, two lower shoulders */
// (QA-B fix B8) a ROUND KNOLL (was a 124 m wide flat bank that read as a ruler-straight horizon): ~14 deg wide x 4 deg high from
// the garden, a clear dome silhouette under the setting sun
const HILL_RR = 16, HILL_RA = 12;
const hillH = (x: number, z: number) => {
  const dx = x - HILL_L[0], dz = z - HILL_L[2], ux = Math.cos(SUNB), uz = Math.sin(SUNB);
  const dr = dx * ux + dz * uz, da = -dx * uz + dz * ux;
  const q = (dr / HILL_RR) ** 2 + (da / HILL_RA) ** 2;
  const main = q < 1 ? HILL_H * Math.pow(1 - q, 1.35) : -1.2 * smooth((q - 1) / 0.25);
  const q2 = ((dr + 6) / 22) ** 2 + ((da - 46) / 26) ** 2, q3 = ((dr + 4) / 20) ** 2 + ((da + 44) / 24) ** 2;
  return Math.max(main, q2 < 1 ? 4.6 * Math.pow(1 - q2, 1.3) : -9, q3 < 1 ? 3.9 * Math.pow(1 - q3, 1.3) : -9);
};
/** the open ground: flat in the garden, gently rolling beyond */
const groundH = (x: number, z: number) => {
  const r = Math.hypot(x, z * 0.8), k = smooth((r - 22) / 40);
  return k * (0.7 * Math.sin(x / 17 + 1) + 0.55 * Math.sin(z / 23 - 0.5) + 0.5 * vn(x / 30, z / 30));
};
/** contract spots that stay clear of lawn dressing [x, z, r] */
const SPOTS: [number, number, number][] = [
  [0, 0, 0.75], [DECK_L[0], DECK_L[2], 0.7], [CRATE_L[0], CRATE_L[2], 0.6], [2.45, 0, 0.6], [SHOE_L[0], SHOE_L[2], 0.3], [BEAN3_L[0], 0.1, 1.15],
  [EASEL_L[0], EASEL_L[2], 0.7], [-5.6, 1.1, 0.7], [ARTIST_IN_L[0], ARTIST_IN_L[2], 0.6],
];
const spotD = (x: number, z: number) => Math.min(...SPOTS.map(([sx, sz, sr]) => Math.hypot(x - sx, z - sz) - sr));
/** (ghost) THE STARE CONE: everything the garden cameras (C1hook, C1stare, C8follow: all look down -z from x ~0) see beyond the hedge, +-26 deg
 *  round -z (+ the object's own angular radius). Dressing there is dropped: the GOLDEN HAZE (below) is the whole background of THE STARE. */
const inStareCone = (x: number, z: number, rad: number) => z < -3 && Math.abs(Math.atan2(x, -z)) < THREE.MathUtils.degToRad(26) + Math.atan(rad / Math.hypot(x, z));
/** (ghost) a SOFT painted cloud: overlapping warm puffs, lit from the upper left, then blurred (no ink, no hard limb: it ghosts as a soft blob) */
const softCloudTex = (seed: number) => ctex("ghSoftCloud" + seed, 1024, 512, (g, r) => {
  const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 512;
  const h = cv.getContext("2d")!;
  for (let i = 0; i < 16; i++) {
    const u = i / 15, x = 190 + 640 * u + (r() - 0.5) * 50, rad = 70 + 85 * Math.sin(Math.PI * u) * (0.7 + 0.5 * r()), y = 360 - rad * 0.55;
    const gr = h.createRadialGradient(x - rad * 0.3, y - rad * 0.45, rad * 0.1, x, y, rad);
    gr.addColorStop(0, "rgba(255,250,228,1)"); gr.addColorStop(0.6, "rgba(255,232,190,1)"); gr.addColorStop(1, "rgba(255,214,170,1)");
    h.fillStyle = gr; h.beginPath(); h.arc(x, y, rad, 0, Math.PI * 2); h.fill();
  }
  h.globalCompositeOperation = "destination-out"; h.fillStyle = "#000"; h.fillRect(0, 372, 1024, 140);
  // the colour fills the WHOLE tile (no dark fringe where the blurred alpha falls off); the blurred puffs only shape the alpha
  const gr = g.createLinearGradient(0, 120, 0, 380); gr.addColorStop(0, "#fff6dc"); gr.addColorStop(1, "#ffdcae");
  g.globalCompositeOperation = "source-over"; g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  g.globalCompositeOperation = "destination-in"; g.filter = "blur(26px)"; g.drawImage(cv, 0, 0); g.filter = "none"; g.globalCompositeOperation = "source-over";
});

type Fly = { g: THREE.Group; wl: THREE.Mesh; wr: THREE.Mesh };
export class GardenShell {
  root = new THREE.Group();
  private gold: THREE.MeshBasicMaterial[] = []; private duskC: THREE.MeshBasicMaterial[] = [];
  private winMat!: THREE.MeshBasicMaterial; private farMat!: THREE.MeshBasicMaterial;
  private hazeMat!: THREE.ShaderMaterial; private hazeKey = ""; private fly!: Fly; private bird = new THREE.Group(); private snail = new THREE.Group(); private sunflower = new THREE.Group();
  constructor() {
    const R = this.root, r = rng(4711);
    R.position.set(...HOME);
    const near = new Bat(), nearNC = new Bat(), vegNear = new Batch(), vegFar = new Batch();
    const plain = hm("rlPlainV", { vertexColors: true });
    // ================================================== THE GROUND (tensor grid: fine near, coarse far; mown stripes, meadow, far fields)
    {
      const xs: number[] = [];
      for (let x = -16; x <= 16 + 1e-6; x += 0.25) xs.push(x);
      { let x = 16, s = 0.25; while (x < 2600) { s = Math.min(220, s * 1.1); x += s; xs.push(x); xs.unshift(-x); } }
      const zs: number[] = [];
      { const a: number[] = []; let z = 14, s = 0.25; while (z < 300) { s = Math.min(40, s * 1.15); z += s; a.push(z); } zs.push(...a.reverse()); }
      for (let z = 14; z > -24; z -= 0.25) zs.push(z);
      { let z = -24, s = 0.25; while (z > -3400) { s = Math.min(240, s * 1.09); z -= s; zs.push(z); } }
      const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2);
      const c = new THREE.Color(), meadow = new THREE.Color(1.1, 1.04, 0.66), hillC = new THREE.Color();
      const FIELDS = [[1.42, 1.16, 0.5], [0.86, 1.0, 0.74], [1.16, 1.14, 0.62], [0.72, 0.86, 0.66], [1.3, 1.06, 0.58]];
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const x = xs[i], z = zs[j], k = j * nx + i;
        pos.set([x, groundH(x, z), z], k * 3); uv.set([x / 4, -z / 4], k * 2);
        const n = vn(x / 3.1, z / 3.1) * 0.6 + vn(x / 9, z / 11) * 0.4;
        c.setRGB(0.93 + 0.14 * n, 0.97 + 0.1 * n, 0.86 + 0.1 * n);
        // the garden lawn: mown stripes (0.8 m bands along z), fading out past the garden
        const inLawn = 1 - smooth((Math.abs(x) - 9) / 1.5), front = smooth((z - HEDGE_Z + 0.35) / 0.3);
        const st = Math.sin((x / 0.8) * Math.PI) > 0 ? 1.07 : 0.93;
        c.multiplyScalar(1 + (st - 1) * inLawn * front);
        // the meadow beyond the hedge (warmer), then a patchwork of far fields with darker hedgerow seams
        const behind = 1 - front * inLawn;
        c.lerp(c.clone().multiply(meadow), behind * (1 - smooth((Math.hypot(x, z) - 30) / 10)));
        const fk = smooth((Math.hypot(x, z) - 32) / 12);
        if (fk > 0) {
          const ci = Math.floor(x / 26), cj = Math.floor(z / 19), F = FIELDS[Math.floor(vh(ci, cj) * FIELDS.length) % FIELDS.length];
          const ex = Math.min(x / 26 - ci, 1 - (x / 26 - ci)) * 26, ez = Math.min(z / 19 - cj, 1 - (z / 19 - cj)) * 19, seam = 1 - smooth(Math.min(ex, ez) / 1.2);
          const fc = new THREE.Color(F[0], F[1], F[2]).lerp(new THREE.Color(0.62, 0.74, 0.55), seam * 0.85);
          c.lerp(fc.multiplyScalar(0.92 + 0.12 * n), fk);
        }
        const hk = hillH(x, z);
        if (hk > -0.5) c.lerp(hillC.setRGB(0.86 + 0.1 * n, 1.0, 0.8), smooth(hk / 1.5) * 0.6);
        col.set([c.r, c.g, c.b], k * 3);
      }
      const idx: number[] = [];
      for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, b, d, b, e, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, hm("rlGround", { map: rep2(grassHD()), vertexColors: true }));
      m.receiveShadow = true; m.castShadow = false; R.add(m);
    }
    // ================================================== THE HILL (a smooth polar dome: a clean round ridge silhouette for the sunset)
    {
      const NR = 70, NA = 200, pos: number[] = [], cl: number[] = [], uvs: number[] = [], idx: number[] = [];
      const ux = Math.cos(SUNB), uz = Math.sin(SUNB);
      for (let i = 0; i <= NR; i++) for (let j = 0; j <= NA; j++) {
        const rho = 1.25 * Math.pow(i / NR, 0.8), a = (j / NA) * Math.PI * 2;
        const dr = Math.cos(a) * rho * HILL_RR * 1.15, da = Math.sin(a) * rho * HILL_RA * 1.15;
        const x = HILL_L[0] + dr * ux - da * uz, z = HILL_L[2] + dr * uz + da * ux;
        const y = Math.max(hillH(x, z), groundH(x, z) - 0.6);
        pos.push(x, y, z); uvs.push(x / 6, -z / 6);
        const n = vn(x / 7, z / 7), top = smooth(y / HILL_H);
        cl.push(0.84 + 0.12 * n - 0.06 * top, 0.98 + 0.06 * n, 0.74 + 0.1 * n + 0.08 * top);
      }
      for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j, b = a + 1, d = a + NA + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, rimM("rlHill", { map: rep2(grassHD()), vertexColors: true }, 1.1, 0.12, "#ffb878"));
      m.receiveShadow = false; m.castShadow = false; R.add(m);
      // a few round trees on the hill's shoulders (never on the sun line)
      for (const [db, dd, h, k] of [[7.5, 96, 7.5, "round"], [10.5, 94, 6.2, "tall"], [12.5, 99, 6.8, "round"], [-11, 95, 6.5, "round"], [-14, 92, 5.6, "tall"]] as [number, number, number, VegKind][]) {
        const b = SUNB + THREE.MathUtils.degToRad(db), x = Math.cos(b) * dd, z = Math.sin(b) * dd;
        addVeg(vegFar, k, x, Math.max(hillH(x, z), groundH(x, z)) - 0.3, z, h, 777 + Math.round(db * 10), 2);
      }
    }
    // ================================================== THE FAR RANGE (a hazy painted ridge band, LOWER than the hill on the sun line)
    {
      const N = 360, Rr = 430, pos: number[] = [], cl: number[] = [], idx: number[] = [];
      for (let i = 0; i <= N; i++) {
        const b = THREE.MathUtils.degToRad(150 + (i / N) * 240), x = Math.cos(b) * Rr, z = Math.sin(b) * Rr;
        let db = b - SUNB; while (db > Math.PI) db -= 2 * Math.PI; while (db < -Math.PI) db += 2 * Math.PI;
        const nr = smooth((Math.abs(db) - 0.12) / 0.2);
        const el = 1.3 + (0.9 + 1.1 * nr) * (0.5 + 0.5 * Math.sin(b * 7.3 + 1.2)) * (0.6 + 0.4 * Math.sin(b * 17.1)) + 0.35 * Math.sin(b * 31);
        const top = Math.tan(THREE.MathUtils.degToRad(Math.min(el, 1.6 + 2.6 * nr))) * Rr + 1;
        pos.push(x, top, z, x, -30, z);
        cl.push(1, 1, 1, 1.25, 1.12, 1.05);
      }
      for (let i = 0; i < N; i++) { const a = i * 2, b = a + 1, c2 = a + 2, d = a + 3; idx.push(a, c2, b, b, c2, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.setIndex(idx);
      this.farMat = new THREE.MeshBasicMaterial({ vertexColors: true, color: C("#c4aed8"), fog: false, side: THREE.DoubleSide });
      const m = new THREE.Mesh(g, this.farMat); m.frustumCulled = false; R.add(m);
    }
    // ================================================== THE HEDGE (a long clipped hedge: lumpy rounded section, round caps, leafy skin, rim)
    {
      const hedgeM = rimM("ghHedgeCalm", { map: rep2(GT.hedgeCalmTex()), vertexColors: true }, 0.8, 0.35);
      const base = C(RL_PAL.hedge), dk = C(RL_PAL.hedgeDk), top = C("#5aa85a");
      for (const [x0, x1] of HEDGES) {
        const L = x1 - x0, NX = Math.max(8, Math.round(L / 0.02)), NS = 22,   // (QA fix B8) fine steps: the round end caps really render round (no flat end sheet)
           pos: number[] = [], cl: number[] = [], uvs: number[] = [], idx: number[] = [];
        for (let i = 0; i <= NX; i++) {
          const x = x0 + (L * i) / NX, cap = 0.34, e = Math.sqrt(Math.max(0, 1 - Math.max(0, (Math.abs(x - (x0 + x1) / 2) - (L / 2 - cap)) / cap) ** 2));
          let arc = 0;
          for (let j = 0; j <= NS; j++) {
            const th = (j / NS) * Math.PI, cs = Math.cos(th), sn = Math.sin(th);
            const wob = 1 + 0.06 * (vn(x * 3.1, j * 0.7) - 0.5) + 0.04 * Math.sin(x * 9 + j);
            const zz = (HEDGE_D / 2) * Math.sign(cs) * Math.pow(Math.abs(cs), 0.42) * e * wob, yy = HEDGE_H * Math.pow(sn, 0.32) * (0.25 + 0.75 * e) * (1 + 0.03 * (vn(x * 2.3, 7) - 0.5));
            pos.push(x, Math.max(0, yy) - 0.02, HEDGE_Z + zz);
            if (j) { const p = pos.length - 3; arc += Math.hypot(pos[p + 1] - pos[p - 2], pos[p + 2] - pos[p - 1]); }
            uvs.push(x, arc);
            const k = smooth(yy / HEDGE_H), c = dk.clone().lerp(base, Math.min(1, k * 1.6)).lerp(top, Math.max(0, k - 0.6) * 1.6);
            cl.push(c.r * 1.9, c.g * 1.5, c.b * 1.8);
          }
        }
        for (let i = 0; i < NX; i++) for (let j = 0; j < NS; j++) { const a = i * (NS + 1) + j, b = a + 1, d = a + NS + 1, e = d + 1; idx.push(a, b, d, b, e, d); }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
        g.setIndex(idx); g.computeVertexNormals();
        // (ghost QA-A 11) the hedge is NOT inked: its top is the horizon behind THE STARE portrait, and an ink line there ghosted as a hard
        // edge through the afterimage (a soft colour edge only, in every garden shot: no pop)
        const m = new THREE.Mesh(g, hedgeM); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.layers.set(NOINK); R.add(m);
      }
    }
    // ================================================== FLOWER BEDS (the hook's bed at the hedge foot; the fence-foot strip; tulips + daisies)
    const leafM = hm("rlLeafV", { vertexColors: true }), petalM = hm("rlPetalV", { vertexColors: true });
    const soilM = hm("rlSoil", { vertexColors: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    const cupGeo = new THREE.LatheGeometry([[0.001, 0], [0.026, 0.008], [0.042, 0.035], [0.045, 0.07], [0.036, 0.1], [0.02, 0.092], [0.001, 0.08]].map(([a, b]) => new THREE.Vector2(a, b)), 9);
    const cupM = (c: string) => hm("rlTulip" + c, { color: c, emissive: new THREE.Color(c).multiplyScalar(0.2) });
    const daisy = (x: number, z: number, h: number, sc: number, pink = false) => {
      nearNC.add(new THREE.CylinderGeometry(0.0035, 0.0045, h, 4), leafM, TRS(x, h / 2, z), "#5a9a38");
      const M = TRS(x, h, z, r() * 6.28, 0.35 + 0.3 * r(), 0, sc);
      near.add(new THREE.CylinderGeometry(0.034, 0.03, 0.006, 12), petalM, M, pink ? "#ffd6e6" : "#fffdf6");
      near.add(new THREE.SphereGeometry(0.011, 8, 5), petalM, M.clone().multiply(TRS(0, 0.006, 0, 0, 0, 0, [1, 0.6, 1])), "#ffcc2a");
    };
    const tulip = (x: number, z: number, h: number, c: string) => {
      nearNC.add(new THREE.CylinderGeometry(0.008, 0.01, h, 4), leafM, TRS(x, h / 2, z, 0, (r() - 0.5) * 0.15), "#5a9a3a");
      for (let k = 0; k < 2; k++) near.add(new THREE.ConeGeometry(0.028, 0.18, 4), leafM, TRS(x, 0.09, z, r() * 6, 0.3 * (k ? 1 : -1)), "#4e9638");
      near.add(cupGeo, cupM(c), TRS(x, h - 0.01, z, r() * 6, (r() - 0.5) * 0.2), "#ffffff");
    };
    const bed = (x0: number, x1: number, z0: number, z1: number, n: number, hMax: number, cols: string[], skip: (x: number) => boolean = () => false) => {
      const pts: THREE.Vector2[] = [];   // shape (x, -z): rotateX(-PI/2) lays it face-up on the lawn
      // (QA fix C4) an irregular ROUNDED soil patch (a soft superellipse with a wobbly rim), never a square quad
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, rx = (x1 - x0) / 2 + 0.06, rz = (z1 - z0) / 2 + 0.04;
      for (let i = 0; i < 96; i++) {
        const th = (i / 96) * Math.PI * 2, c = Math.cos(th), sn = Math.sin(th), w = 1 + 0.05 * Math.sin(th * 7 + x0) + 0.03 * Math.sin(th * 13);
        pts.push(new THREE.Vector2(cx + rx * w * Math.sign(c) * Math.pow(Math.abs(c), 0.5), -(cz + rz * w * Math.sign(sn) * Math.pow(Math.abs(sn), 0.7))));
      }
      const sg = new THREE.ShapeGeometry(new THREE.Shape(pts)); sg.rotateX(-Math.PI / 2);
      near.add(sg, soilM, TRS(0, 0.006, 0), "#7a5238");
      for (let i = 0; i < n; i++) {
        const x = x0 + 0.06 + (x1 - x0 - 0.12) * r(), z = z0 + 0.05 + (z1 - z0 - 0.1) * r();
        if (skip(x)) continue;
        if (r() < 0.55) tulip(x, z, hMax * (0.7 + 0.3 * r()), cols[Math.floor(r() * cols.length)]); else daisy(x, z, hMax * (0.35 + 0.3 * r()), 1.1, r() < 0.3);
      }
    };
    bed(1.05, 2.25, HEDGE_Z + 0.36, HEDGE_Z + 0.72, 30, 0.34, ["#e8303a", "#ffd23a", "#ff7ab0", "#ff8a3a"]);
    bed(FENCE_X0 + 0.2, FENCE_X1 - 0.15, FENCE_Z + 0.03, FENCE_Z + 0.18, 90, 0.2, ["#ff7ab0", "#ffd23a", "#e8303a", "#b07aff"], (x) => Math.abs(x - CHART_L[0]) < 0.62);
    // ================================================== THE STEPPING-STONE PATH (through the hedge gap toward the front-left)
    {
      const fm = hm("rlFlag", { map: rep2(GT.flagTex(), 1, 1), vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      const path = new THREE.CatmullRomCurve3([W(-1.8, 0, -5.5), W(-1.85, 0, -2.6), W(-1.6, 0, -1.1), W(-1.25, 0, 0.6), W(-1.15, 0, 2.6), W(-1.6, 0, 4.6)]);
      for (let i = 0; i < 18; i++) {
        const p = path.getPointAt(i / 17), s = 0.17 + 0.04 * r();
        if (Math.abs(p.z - HEDGE_Z) < 0.42) continue;
        const sg = new THREE.CircleGeometry(1, 14); const pp = sg.getAttribute("position") as THREE.BufferAttribute;
        for (let k = 1; k < pp.count; k++) { const a = Math.atan2(pp.getY(k), pp.getX(k)), w = 1 + 0.12 * Math.sin(a * 3 + i) + 0.06 * Math.sin(a * 5 - i); pp.setXY(k, pp.getX(k) * w, pp.getY(k) * w * 0.82); }
        near.add(sg, fm, TRS(p.x, 0.012, p.z, r() * 6, -Math.PI / 2, 0, s), ["#f2ead8", "#e6dcc8", "#fbf3e4"][i % 3]);
      }
    }
    // ================================================== THE FENCE (pickets with gaps + rails + posts) + THE HEIGHT CHART
    {
      const woodM = rimM("rlFenceWood", { map: rep2(GT.woodTex(), 1, 1), vertexColors: true }, 0.9, 0.0, "#ffc070");
      const shape = new THREE.Shape([new THREE.Vector2(-PICKET_W / 2, 0), new THREE.Vector2(PICKET_W / 2, 0), new THREE.Vector2(PICKET_W / 2, PICKET_H), new THREE.Vector2(0, PICKET_H + 0.075), new THREE.Vector2(-PICKET_W / 2, PICKET_H)]);
      const pg = new THREE.ExtrudeGeometry(shape, { depth: 0.022, bevelEnabled: false });
      const uvA = pg.getAttribute("uv") as THREE.BufferAttribute, pA = pg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < uvA.count; i++) uvA.setXY(i, pA.getX(i) * 2, pA.getY(i) * 1.0);
      const fc = C(RL_PAL.fence);
      for (let x = FENCE_X0; x <= FENCE_X1 + 1e-6; x += PICKET_W + PICKET_GAP) {
        const k = 0.94 + 0.1 * r(), lean = (r() - 0.5) * 0.012, hh = 1 + (r() - 0.5) * 0.02;
        near.add(pg, woodM, TRS(x, -0.02, FENCE_Z - 0.011, 0, 0, lean, [1, hh, 1]), hex(fc.clone().multiplyScalar(k * 1.05)));
      }
      for (const y of [0.32, 1.42]) near.box(woodM, FENCE_X0 - 0.1, y, FENCE_Z - 0.06, FENCE_X1 + 0.06, y + 0.085, FENCE_Z - 0.012, RL_PAL.fenceDk);
      for (let x = FENCE_X0 - 0.05; x <= FENCE_X1 + 0.1; x += 2.0) {
        const px = Math.min(x, FENCE_X1 + 0.02);
        near.box(woodM, px - 0.05, -0.02, FENCE_Z - 0.16, px + 0.05, PICKET_H + 0.05, FENCE_Z - 0.06, RL_PAL.fenceDk);
        near.add(new THREE.ConeGeometry(0.075, 0.08, 4), woodM, TRS(px, PICKET_H + 0.09, FENCE_Z - 0.11, Math.PI / 4), RL_PAL.fenceDk);
      }
      // the chunky end post where the fence stops
      near.box(woodM, FENCE_X1 + 0.06, -0.02, FENCE_Z - 0.09, FENCE_X1 + 0.18, PICKET_H + 0.12, FENCE_Z + 0.03, RL_PAL.fenceDk);
      near.add(new THREE.SphereGeometry(0.07, 12, 8), woodM, TRS(FENCE_X1 + 0.12, PICKET_H + 0.18, FENCE_Z - 0.03), RL_PAL.fenceDk);
      // THE HEIGHT CHART: a cream board on the pickets, 0 cm EXACTLY at the lawn (the texture's 0 line sits 14 px above its bottom)
      const zero = (14 / 2034) * GT.CHART_H, cx = CHART_L[0], zf = CHART_L[2] + 0.012;
      near.box(hm("rlChartBack", { vertexColors: true }), cx - GT.CHART_W / 2 - 0.02, -zero - 0.01, CHART_L[2] - 0.016, cx + GT.CHART_W / 2 + 0.02, GT.CHART_H - zero + 0.01, zf - 0.003, "#c89a68");
      near.add(new THREE.PlaneGeometry(GT.CHART_W, GT.CHART_H), hm("rlChart", { map: GT.chartTex() }), TRS(cx, GT.CHART_H / 2 - zero, zf), "#ffffff");
      // sunflowers hiding the fence's end (the middle one sways: a gag)
      const sf = (x: number, z: number, h: number, sway: boolean) => {
        const B = sway ? new Bat() : near, ox = sway ? 0 : x, oz = sway ? 0 : z;
        B.add(new THREE.CylinderGeometry(0.014, 0.02, h, 6), leafM, TRS(ox, h / 2, oz), "#4e8a30");
        for (const [yy, a] of [[0.35, 0.8], [0.6, -2.1], [0.85, 2.6]]) B.add(new THREE.SphereGeometry(1, 10, 6), leafM, TRS(ox + Math.cos(a) * 0.09, h * yy, oz + Math.sin(a) * 0.09, -a, 0, 0.6, [0.1, 0.012, 0.05]), "#5aa03a");
        const head = TRS(ox, h + 0.02, oz + 0.02, 0.15, -0.25);
        for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; B.add(new THREE.SphereGeometry(1, 8, 5), petalM, head.clone().multiply(TRS(Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0, 0, 0, a, [0.06, 0.028, 0.012])), k % 2 ? "#ffc81e" : "#ffd84a"); }
        B.add(new THREE.CylinderGeometry(0.075, 0.08, 0.03, 18), petalM, head.clone().multiply(TRS(0, 0, 0.01, 0, Math.PI / 2)), "#6a3a1a");
        if (sway) { this.sunflower.position.set(x, 0, z); B.build(this.sunflower, true); R.add(this.sunflower); }
      };
      sf(-1.6, -0.14, 1.55, false); sf(-1.4, -0.05, 1.32, true); sf(-1.8, 0.0, 1.18, false);
      for (let i = 0; i < 6; i++) near.add(new THREE.ConeGeometry(0.03, 0.25, 4), leafM, TRS(-1.6 + (r() - 0.5) * 0.4, 0.1, -0.06 + (r() - 0.5) * 0.2, r() * 6, 0.4 * (r() - 0.5)), "#4e9638");
    }
    // ================================================== THE SHED (orange planks, blue shingle gable facing the lens, window, door, tools)
    {
      const wallM = hm("rlShedWall", { map: rep2(GT.shedWallTex(), 1, 1), vertexColors: true });
      const trimM = hm("rlShedTrim", { vertexColors: true }), roofM = hm("rlShedRoof", { map: rep2(GT.shingleTex(), 1, 1), vertexColors: true, side: THREE.DoubleSide });
      const { x0, x1, z0, z1, h, ridge } = SH, cx = (x0 + x1) / 2, w = x1 - x0, d = z1 - z0, sc = hex(C(RL_PAL.shed).multiplyScalar(1.25));
      near.box(wallM, x0, 0, z1 - 0.05, x1, h, z1, sc);
      near.box(wallM, x0, 0, z0, x1, h, z0 + 0.05, sc);
      near.box(wallM, x0, 0, z0, x0 + 0.05, h, z1, sc);
      near.box(wallM, x1 - 0.05, 0, z0, x1, h, z1, sc);
      for (const [zz, flip] of [[z1, false], [z0, true]] as [number, boolean][]) {
        const P = flip ? [x1, h, zz, x0, h, zz, cx, ridge, zz] : [x0, h, zz, x1, h, zz, cx, ridge, zz];
        const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); tg.setAttribute("uv", new THREE.Float32BufferAttribute([P[0], P[1], P[3], P[4], P[6], P[7]], 2)); tg.computeVertexNormals();
        near.add(tg, wallM, undefined, sc);
      }
      // the roof: two shingled planes (ridge along z) with an overhang + a cream ridge board + barge boards
      const o = 0.14, ang = Math.atan2(ridge - h, w / 2), rl = (w / 2 + o) / Math.cos(ang), roofC = hex(C(RL_PAL.shedRoof).multiplyScalar(1.3));
      for (const s of [-1, 1]) {
        const mx = cx + (s * (w / 2 + o)) / 2, my = (ridge + h - o * Math.tan(ang)) / 2;
        near.add(new THREE.BoxGeometry(rl, 0.04, d + 2 * o), roofM, TRS(mx, my + 0.03, (z0 + z1) / 2, 0, 0, s * -ang), roofC);
        near.add(new THREE.BoxGeometry(rl, 0.07, 0.04), trimM, TRS(mx, my + 0.0, z1 + o + 0.02, 0, 0, s * -ang), "#f4ead8");
      }
      near.box(trimM, cx - 0.05, ridge - 0.02, z0 - o, cx + 0.05, ridge + 0.08, z1 + o, "#f4ead8");
      // corner trims, the door (darker planks + a knob + hinges), the window (+ sill + a pot), a step
      for (const xx of [x0, x1 - 0.06]) near.box(trimM, xx, 0, z1, xx + 0.06, h, z1 + 0.02, "#f4ead8");
      const dx0 = cx - 0.06, dx1 = cx + 0.46;
      near.box(wallM, dx0, 0.02, z1, dx1, 1.62, z1 + 0.025, hex(C(RL_PAL.shed).multiplyScalar(0.82)));
      near.box(trimM, dx0 - 0.04, 1.62, z1, dx1 + 0.04, 1.68, z1 + 0.035, "#f4ead8");
      for (const xx of [dx0 - 0.04, dx1]) near.box(trimM, xx, 0, z1, xx + 0.04, 1.66, z1 + 0.035, "#f4ead8");
      near.add(new THREE.SphereGeometry(0.03, 10, 8), hm("rlBrass", { color: "#e8b84a", emissive: "#3a2800" }), TRS(dx1 - 0.08, 0.86, z1 + 0.05), "#ffffff");
      for (const yy of [0.3, 1.3]) near.box(trimM, dx0, yy, z1 + 0.025, dx0 + 0.22, yy + 0.04, z1 + 0.035, "#3a3a4a");
      near.box(plain, dx0 - 0.08, 0, z1, dx1 + 0.08, 0.06, z1 + 0.22, "#d8ccb8");
      const wx = x1 - 0.26;
      near.add(new THREE.PlaneGeometry(0.34, 0.36), hm("rlShedWin", { map: GT.shedWinTex() }), TRS(wx, 1.22, z1 + 0.012), "#ffffff");
      near.box(trimM, wx - 0.21, 1.0, z1, wx + 0.21, 1.035, z1 + 0.1, "#f4ead8");
      near.add(new THREE.CylinderGeometry(0.06, 0.045, 0.09, 12), plain, TRS(wx + 0.1, 1.08, z1 + 0.06), "#d0703a");
      near.add(new THREE.SphereGeometry(0.07, 10, 8), leafM, TRS(wx + 0.1, 1.16, z1 + 0.06, 0, 0, 0, [1, 0.8, 1]), "#4e9a3a");
      // tools hung on the front wall (left of the door): a saw, a yellow folding rule, a hammer (painted cut-outs on a peg rail)
      near.box(trimM, x0 + 0.08, 1.5, z1, dx0 - 0.08, 1.54, z1 + 0.04, "#8a5a3a");
      const tools: [0 | 1 | 2 | 3, number, number, number][] = [[0, x0 + 0.2, 1.28, 0.42], [2, x0 + 0.42, 1.24, 0.5], [1, x0 + 0.58, 1.33, 0.34]];
      for (const [k, tx, ty, th] of tools) {
        if (tx > dx0 - 0.1) continue;
        near.add(new THREE.PlaneGeometry(th * 0.5, th), hm("rlTool" + k, { map: GT.toolTex(k), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }), TRS(tx, ty, z1 + 0.03 + k * 0.002), "#ffffff");
        near.add(new THREE.CylinderGeometry(0.012, 0.012, 0.06, 6), trimM, TRS(tx, 1.52, z1 + 0.05, 0, Math.PI / 2), "#5a4a3a");
      }
      // a water butt (barrel) + stacked clay pots + a watering can by the shed
      const barM = hm("rlBarrel", { map: rep2(GT.woodTex(), 2, 1), vertexColors: true });
      near.lathe(barM, [[0.001, 0], [0.24, 0], [0.27, 0.15], [0.285, 0.36], [0.27, 0.57], [0.24, 0.72], [0.22, 0.73], [0.001, 0.73]], TRS(x1 + 0.34, 0, z1 - 0.28), 20, "#a86a3a");
      for (const yy of [0.12, 0.6]) near.torus(trimM, 0.27 + 0.01 * Math.sin(yy * 4), 0.015, TRS(x1 + 0.34, yy, z1 - 0.28, 0, Math.PI / 2), "#4a4a5a");
      for (let i = 0; i < 3; i++) near.lathe(plain, [[0.001, 0], [0.07, 0], [0.095, 0.11], [0.1, 0.12], [0.1, 0.14], [0.001, 0.14]], TRS(x0 - 0.22, i * 0.085, z1 + 0.18, i), 14, "#d0703a");
      const canM = hm("rlCan", { color: "#3aa88a" });
      near.cyl(canM, 0.1, 0.11, 0.22, 16, TRS(x0 - 0.2, 0.11, z1 + 0.55));
      near.rod(canM, V3(x0 - 0.12, 0.08, z1 + 0.55), V3(x0 + 0.08, 0.26, z1 + 0.6), 0.016, 6);
      near.torus(canM, 0.08, 0.014, TRS(x0 - 0.2, 0.22, z1 + 0.55, Math.PI / 2, 0, 0), undefined, Math.PI);
    }
    // ================================================== THE WORKBENCH (flat clear top at BENCH_H, legs, a shelf of pots, a vice) + THE CRATE
    {
      const bw = hm("rlBenchWood", { map: rep2(GT.woodTex(), 1, 1), vertexColors: true }), bc = C(RL_PAL.bench).multiplyScalar(1.3);
      const { x0, x1, z0, z1 } = BENCH, t = 0.05;
      for (let i = 0; i < 3; i++) { const za = z0 + ((z1 - z0) * i) / 3, zb = z0 + ((z1 - z0) * (i + 1)) / 3 - (i < 2 ? 0.004 : 0); near.box(bw, x0, BENCH_H - t, za, x1, BENCH_H, zb, hex(bc.clone().multiplyScalar(0.95 + 0.08 * (i % 2)))); }
      for (const xx of [x0 + 0.04, x1 - 0.1]) for (const zz of [z0 + 0.03, z1 - 0.09]) near.box(bw, xx, 0, zz, xx + 0.06, BENCH_H - t, zz + 0.06, hex(bc.clone().multiplyScalar(0.8)));
      near.box(bw, x0 + 0.04, 0.14, z0 + 0.04, x1 - 0.04, 0.17, z1 - 0.04, hex(bc.clone().multiplyScalar(0.9)));
      near.box(bw, x0 + 0.04, BENCH_H - t - 0.06, z1 - 0.05, x1 - 0.04, BENCH_H - t, z1 - 0.03, hex(bc.clone().multiplyScalar(0.85)));
      for (let i = 0; i < 3; i++) near.lathe(plain, [[0.001, 0], [0.05, 0], [0.068, 0.08], [0.072, 0.09], [0.072, 0.1], [0.001, 0.1]], TRS(x0 + 0.16 + i * 0.2, 0.17, (z0 + z1) / 2, i), 14, "#d0703a");
      // the vice at the far (left) end, clear of the foot
      const steel = hm("rlSteel", { color: "#6a7a9a" });
      near.box(steel, x0 - 0.06, BENCH_H - 0.07, 0.04, x0 + 0.02, BENCH_H + 0.05, 0.2);
      near.box(steel, x0 - 0.13, BENCH_H - 0.07, 0.04, x0 - 0.08, BENCH_H + 0.05, 0.2);
      near.rod(steel, V3(x0 - 0.2, BENCH_H - 0.01, 0.12), V3(x0 + 0.01, BENCH_H - 0.01, 0.12), 0.012, 8);
      near.rod(hm("rlVHandle", { color: "#c83a3a" }), V3(x0 - 0.2, BENCH_H - 0.08, 0.12), V3(x0 - 0.2, BENCH_H + 0.06, 0.12), 0.01, 6);
      // THE CRATE (upturned): four slatted sides + a slatted top + corner posts
      const cr = hm("rlCrate", { map: GT.crateTex(), vertexColors: true }), cc = C(RL_PAL.crate).multiplyScalar(1.15);
      const [qx, , qz] = CRATE_L, hw = 0.21, hd = 0.18, H = CRATE_H;
      near.add(new THREE.PlaneGeometry(2 * hw, H), cr, TRS(qx, H / 2, qz + hd), hex(cc));
      near.add(new THREE.PlaneGeometry(2 * hw, H), cr, TRS(qx, H / 2, qz - hd, Math.PI), hex(cc));
      near.add(new THREE.PlaneGeometry(2 * hd, H), cr, TRS(qx + hw, H / 2, qz, Math.PI / 2), hex(cc));
      near.add(new THREE.PlaneGeometry(2 * hd, H), cr, TRS(qx - hw, H / 2, qz, -Math.PI / 2), hex(cc));
      for (let i = 0; i < 4; i++) near.box(bw, qx - hw, H - 0.02, qz - hd + i * 0.093, qx + hw, H, qz - hd + i * 0.093 + 0.08, hex(cc));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) near.box(bw, qx + sx * hw - (sx > 0 ? 0.035 : 0), 0, qz + sz * hd - (sz > 0 ? 0.035 : 0), qx + sx * hw + (sx < 0 ? 0.035 : 0), H - 0.02, qz + sz * hd + (sz < 0 ? 0.035 : 0), hex(cc.clone().multiplyScalar(0.85)));
      // THE SNAIL (its group crawls along the bench top's front face in update(): only grows)
      const shellM = hm("rlSnailShell", { color: "#e8a050" }), bodyM = hm("rlSnailBody", { color: "#c8d8a0" });
      const sb = new Bat();
      sb.add(new THREE.CapsuleGeometry(0.008, 0.04, 4, 8), bodyM, TRS(0, 0, 0, 0, 0, Math.PI / 2));
      sb.add(new THREE.TorusGeometry(0.013, 0.008, 8, 16), shellM, TRS(-0.004, 0.017, 0));
      sb.add(new THREE.SphereGeometry(0.011, 10, 8), shellM, TRS(-0.004, 0.017, 0));
      for (const s of [-1, 1]) sb.rod(bodyM, V3(0.022, 0.004, s * 0.004), V3(0.03, 0.02, s * 0.007), 0.0025, 4);
      sb.build(this.snail, false); R.add(this.snail);
    }
    // ================================================== TREES + BUSHES (tested against the watermark corner + C4turn's sun line)
    {
      // (QA-B fix B10) no tree crown sitting on BEAN's head ("broccoli hat") from C4turn or C6meme (the hook spot's head, + margin)
      const HEAD_CAMS: [number, number, number][] = [[0, 0.84, 3.75], [0.39, 0.86, 3.85], [0.2, 1.0, 2.9], [0.06, 1.12, 2.3], [-0.08, 1.16, 1.9]], HD: [number, number, number] = [0, 1.36, 0];
      const onHead = (x: number, y: number, z: number, rad: number) => HEAD_CAMS.some(([cx, cy, cz]) => {
        const a = [x - cx, y - cy, z - cz], b = [HD[0] - cx, HD[1] - cy, HD[2] - cz], la = Math.hypot(a[0], a[1], a[2]), lb = Math.hypot(b[0], b[1], b[2]);
        const ang = Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (la * lb))));
        return la > lb && ang < Math.atan(rad / la) + Math.atan(0.42 / lb);
      });
      const veg = (b: Batch, k: VegKind, x: number, z: number, h: number, seed: number, q = 0) => {
        const rad = k === "bush" ? 0.85 * h : k === "tall" ? 0.24 * h : k === "fat" ? 0.46 * h : 0.4 * h, cy = k === "bush" ? 0.45 * h : 0.62 * h;
        if (inWatermark(W(x, cy, z), rad + 0.2) || blocksSunset(W(x, cy, z), rad, h) || onHead(x, groundH(x, z) - 0.15 + cy, z, rad) || inStareCone(x, z, rad)) return;
        addVeg(b, k, x, groundH(x, z) - 0.15, z, h, seed, q);
      };
      veg(vegNear, "round", 6.7, -4.9, 6.4, 501); veg(vegNear, "fat", 8.9, -9.5, 7.2, 502); veg(vegNear, "bush", 5.3, -1.3, 1.15, 503);
      veg(vegNear, "bush", 5.6, 2.2, 1.0, 504); veg(vegNear, "bush", -9.6, -1.4, 1.3, 505); veg(vegNear, "tall", -9.4, -5.5, 6.0, 506);
      veg(vegNear, "bush", -1.05, -3.6, 0.95, 507); veg(vegNear, "round", -4.6, -6.8, 5.2, 508); veg(vegNear, "bush", -6.5, -3.4, 1.4, 509);
      veg(vegNear, "round", 2.0, -8.5, 4.6, 510); veg(vegNear, "bush", 3.6, -5.2, 1.6, 511); veg(vegNear, "tall", 11.5, -3, 7.5, 512);
      for (let i = 0; i < 70; i++) {
        const x = -70 + 140 * (i / 69) + (r() - 0.5) * 4, z = -19 - 9 * r() - 4 * Math.sin(i * 0.7);
        veg(vegFar, r() < 0.3 ? "tall" : r() < 0.5 ? "fat" : "round", x, z, 4 + 3.5 * r(), 9300 + i, 1);
      }
      for (let i = 0; i < 60; i++) {
        const b = THREE.MathUtils.degToRad(195 + 150 * (i / 59)) + (r() - 0.5) * 0.05, d = 48 + 30 * r(), x = Math.cos(b) * d, z = Math.sin(b) * d;
        if (hillH(x, z) > -0.5) continue;
        veg(vegFar, r() < 0.35 ? "tall" : "round", x, z, 5 + 4 * r(), 9500 + i, 2);
      }
      vegNear.build(R, true); vegFar.build(R, false);
    }
    // ================================================== FAR COTTAGES (cream walls, red / blue roofs, chimneys; their windows glow at dusk)
    {
      const cot = new Bat(), wins: THREE.Matrix4[] = [];
      const wallM = hm("rlCotWall", { vertexColors: true }), roofM = hm("rlCotRoof", { vertexColors: true }), winM = hm("rlCotWin", { vertexColors: true });
      for (const [x, z, w, d, h, yaw, wall, roof] of [[-30.5, -36.4, 6.5, 5, 3.4, 0.62, "#f4e4c8", "#d0583a"], [33.5, -40.9, 7.5, 5.5, 3.8, -0.6, "#f0d8c0", "#5a6ab8"], [44, -33, 6, 5, 3.2, -0.8, "#e8e0d0", "#c8683a"]] as [number, number, number, number, number, number, string, string][]) {
        if (inWatermark(W(x, h * 0.7, z), Math.max(w, d) * 0.7)) continue;
        const gy = groundH(x, z) - 0.2, M = TRS(x, gy, z, yaw);
        cot.add(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), wallM, M, wall);
        const rs = new THREE.Shape([new THREE.Vector2(-d / 2 - 0.35, 0), new THREE.Vector2(d / 2 + 0.35, 0), new THREE.Vector2(0, d * 0.48)]);
        cot.add(new THREE.ExtrudeGeometry(rs, { depth: w + 0.5, bevelEnabled: false }).translate(0, 0, -(w + 0.5) / 2).rotateY(Math.PI / 2).translate(0, h - 0.05, 0), roofM, M, roof);
        cot.add(new THREE.BoxGeometry(0.6, 1.4, 0.6).translate(w * 0.28, h + d * 0.3, 0), wallM, M, "#c8785a");
        cot.add(new THREE.BoxGeometry(0.95, 1.7, 0.08).translate(0, 0.85, d / 2 + 0.02), winM, M, "#6a4a3a");
        for (const [wx2, wy] of [[-w * 0.3, 1.0], [w * 0.3, 1.0], [-w * 0.3, 2.4], [w * 0.3, 2.4], [0, 2.4]]) {
          if (wy > h - 0.6) continue;
          cot.add(new THREE.BoxGeometry(0.9, 0.9, 0.06).translate(wx2, wy + 0.45, d / 2 + 0.01), winM, M, "#4a4a7a");
          wins.push(M.clone().multiply(TRS(wx2, wy + 0.45, d / 2 + 0.06)));
        }
      }
      cot.build(R, false);
      this.winMat = new THREE.MeshBasicMaterial({ map: GT.winGlowTex(), color: new THREE.Color(1.5, 1.15, 0.75), transparent: true, opacity: 0, fog: false, depthWrite: false });
      const wg = new THREE.PlaneGeometry(0.8, 0.8), wl = wins.map((M) => wg.clone().applyMatrix4(M));
      if (wl.length) { const wm = new THREE.Mesh(mergeGeometries(wl, false), this.winMat); wm.layers.set(NOINK); wm.frustumCulled = false; R.add(wm); }
    }
    // ================================================== LAWN DRESSING: daisies + clover (low, off the contract spots + camera paths)
    {
      const ok = (x: number, z: number) => spotD(x, z) > 0.05 && Math.abs(z - HEDGE_Z) > 0.75 && !(x < FENCE_X1 + 0.35 && z < FENCE_Z + 0.35) &&
        !(x > SH.x0 - 0.6 && x < SH.x1 + 0.8 && z < SH.z1 + 0.4 && z > SH.z0 - 0.4) && !(x > BENCH.x0 - 0.4 && x < BENCH.x1 + 0.4 && Math.abs(z) < 0.6) && Math.abs(x + 1.3) > 0.3;
      // (cam pass) the open-lawn daisies are gone: at the cameras' grazing angles their inked heads read as black "sprouts"; the seeded draws stay
      for (let i = 0; i < 260; i++) { const x = -9 + 18 * r(), z = -2.2 + 9 * r(); if (!ok(x, z)) continue; void (0.04 + 0.05 * r()); void (0.85 + 0.35 * r()); void (r() < 0.15); void r(); void r(); }
      for (let i = 0; i < 50; i++) {
        const sx = -9 + 18 * r(), sz = -2 + 8 * r(); if (!ok(sx, sz)) continue;
        for (let k = 0; k < 8; k++) { const a = r() * 6.28, d = 0.08 * Math.sqrt(r()), px = sx + Math.cos(a) * d, pz = sz + Math.sin(a) * d, py = 0.015 + 0.02 * r(); void px; void pz; void py; } // (cam pass) the clover patches are gone: flat inked leaf discs read as black ink SQUIGGLES on the lawn (shot 3 at (-3.8, 0, 1.2)); the r() draws stay so the seeded daisies keep their spots
      }
      // (QA fix C-sticks) the far-lawn daisies are gone: at distance their inked stems read as scattered black sticks (shot 2); r() draws stay
      for (let i = 0; i < 160; i++) for (let k = 0; k < 6; k++) void r();
    }
    near.build(R, true); nearNC.build(R, false);
    // ================================================== BACKGROUND GAGS: the BUTTERFLY (hook bed), the BIRD (fence top)
    {
      const wingTex = ctex("rlButterfly", 128, 128, (g) => {
        g.clearRect(0, 0, 128, 128); g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 7;
        g.fillStyle = "#ff8a2a"; g.beginPath(); g.moveTo(4, 64); g.bezierCurveTo(30, 0, 110, -4, 120, 40); g.bezierCurveTo(124, 62, 90, 66, 70, 66); g.bezierCurveTo(100, 76, 112, 118, 80, 122); g.bezierCurveTo(50, 124, 20, 96, 4, 64); g.fill(); g.stroke();
        g.fillStyle = "#ffe07a"; for (const [x, y, s] of [[88, 30, 12], [70, 98, 9], [104, 46, 7]]) { g.beginPath(); g.arc(x, y, s, 0, Math.PI * 2); g.fill(); }
        g.fillStyle = INK; for (const [x, y] of [[112, 26], [96, 112]]) { g.beginPath(); g.arc(x, y, 6, 0, Math.PI * 2); g.fill(); }
      });
      const wm = new THREE.MeshBasicMaterial({ map: wingTex, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, fog: false });
      const g = new THREE.Group(), wg = new THREE.PlaneGeometry(0.06, 0.06).rotateX(-Math.PI / 2).translate(0.03, 0, 0);
      const wl = new THREE.Mesh(wg, wm), wr = new THREE.Mesh(wg, wm); wr.scale.x = -1;
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.005, 0.03, 3, 6).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: INK }));
      for (const m of [wl, wr, body]) { m.layers.set(NOINK); g.add(m); }
      R.add(g);
      this.fly = { g, wl, wr };
      // the bird: a round little robin (spheres), on the fence top (screen-right of the chart)
      const bm = (c: string) => hm("rlBird" + c, { color: c });
      const b = new Bat();
      b.add(new THREE.SphereGeometry(0.055, 14, 10), bm("#8a6a5a"), TRS(0, 0.055, 0, 0, 0, 0, [1.15, 1, 0.95]));
      b.add(new THREE.SphereGeometry(0.04, 12, 8), bm("#ff6a3a"), TRS(0.03, 0.05, 0, 0, 0, 0, [0.8, 1, 0.9]));
      b.add(new THREE.SphereGeometry(0.036, 12, 8), bm("#8a6a5a"), TRS(0.05, 0.11, 0));
      b.add(new THREE.ConeGeometry(0.011, 0.03, 6), bm("#ffb02a"), TRS(0.09, 0.11, 0, 0, 0, -Math.PI / 2));
      b.add(new THREE.BoxGeometry(0.06, 0.012, 0.04), bm("#6a4a3a"), TRS(-0.075, 0.075, 0, 0, 0, 0.5));
      for (const s of [-1, 1]) b.add(new THREE.SphereGeometry(0.008, 8, 6), bm("#1a1218"), TRS(0.068, 0.122, s * 0.024));
      for (const s of [-1, 1]) b.rod(bm("#c88a3a"), V3(0, 0.005, s * 0.015), V3(0.005, -0.02, s * 0.015), 0.004, 4);
      b.build(this.bird, true); R.add(this.bird);
    }
    // ================================================== CLOUDS (painted billboards, NOINK): gold + dusk sets crossfade with the sunset
    {
      const CLOUD_DUSK = { lit: "#ffb08a", mid: "#c888b0", shade: "#6a68b0" };
      const mk = (pal: typeof CLOUD_GOLD, list: THREE.MeshBasicMaterial[], seed: number, spots: [number, number, number][]) => {
        spots.forEach(([bd, el, w], i) => {
          const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 2200;
          const p = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, Math.sin(e) * d + 0.12 * w, Math.sin(b) * Math.cos(e) * d);
          if (inWatermark(p, w * 0.45) || (Math.abs(bd - 270) < 30 && el < 16)) return;
          const mat = new THREE.MeshBasicMaterial({ map: cloudHD(seed + i, pal), transparent: true, depthWrite: false, fog: false, opacity: 0 });
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), mat);
          m.position.copy(p); m.lookAt(0, p.y, 0); m.scale.set(i % 2 ? -w : w, w, 1);
          m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m); list.push(mat);
        });
      };
      // [bearing deg, elevation deg, width m]: low on the horizon, clear of the sun (235) + the watermark corner
      const SP: [number, number, number][] = [[214, 3.5, 520], [252, 4.0, 420], [263, 2.6, 600], [281, 5.2, 520], [296, 3.4, 640], [312, 6.0, 500], [248, 11.5, 380], [288, 13, 460], [326, 9, 560]];
      mk(CLOUD_GOLD, this.gold, 61, SP);
      mk(CLOUD_DUSK, this.duskC, 83, SP.map(([b, e, w]) => [b + 2, e - 0.4, w * 1.05] as [number, number, number]));
      // (ghost) SOFT clouds in the stare cone: big, blurred, warm cream (no ink): calm soft shapes that read inverted AND normal
      ([[256.5, 9.5, 560, 0.62], [283.5, 13.5, 620, 0.55]] as [number, number, number, number][]).forEach(([bd, el, w, op], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 2150;
        const p = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(b) * Math.cos(e) * d);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: softCloudTex(7 + i), transparent: true, depthWrite: false, fog: false, opacity: op }));
        m.position.copy(p); m.lookAt(0, p.y, 0); m.scale.set(i % 2 ? -w : w, w, 1);
        m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m);
      });
    }
    // ================================================== (ghost) THE GOLDEN HAZE: a curtain beyond the hedge that paints EXACTLY the look's sky
    // colour for its view direction (the world sky's own formula + untone), so the whole background of THE STARE is ONE smooth warm gradient
    // down to the hedge top: below the horizon it holds the warm horizon gold with a faint, soft far tree line (low contrast, feathered);
    // it fades out above 6-11 deg (the clouds + sky above are the real sky). NOINK, no fog: no line, no seam, nothing busy.
    {
      this.hazeMat = new THREE.ShaderMaterial({
        uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, c3: { value: new THREE.Color() }, c4: { value: new THREE.Color() }, e: { value: new THREE.Vector4() } },
        vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
        fragmentShader: `uniform vec3 c0, c1, c2, c3, c4; uniform vec4 e; varying vec3 vW;
          void main(){
            vec3 d = normalize(vW - cameraPosition); float el = asin(clamp(d.y, -1.0, 1.0)), az = atan(d.x, -d.z);
            vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el)); c = mix(c, c2, smoothstep(e.x, e.y, el));
            c = mix(c, c3, smoothstep(e.y, e.z, el)); c = mix(c, c4, smoothstep(e.z, e.w, el));
            float th = radians(0.9) + radians(1.1) * (0.5 + 0.5 * sin(az * 19.0 + 1.3)) * (0.65 + 0.35 * sin(az * 37.0 + 0.4)) + radians(0.35) * sin(az * 61.0);
            float tm = 1.0 - smoothstep(th - radians(0.7), th + radians(0.7), el);
            c = mix(c, c * vec3(0.93, 0.85, 0.86), 0.5 * tm);
            gl_FragColor = vec4(c, 1.0 - smoothstep(radians(6.0), radians(11.0), el)); }`,
        // depthWrite ON: the world's ink pass skips everything behind the haze (no far horizon line ghosting through it)
        transparent: true, depthWrite: true, fog: false,
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(34, 14), this.hazeMat);
      m.position.set(0, 4, -8); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 2; R.add(m);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, f: number) {
    const k = duskAt(id, f), lf = loopF(f);
    // the sunset: backlight rims go out, gold clouds -> dusk clouds, cottage windows light up, the far range deepens
    RIMK.value = 1 - smooth(k * 1.4);
    for (const m of this.gold) m.opacity = 1 - k;
    for (const m of this.duskC) m.opacity = k;
    this.winMat.opacity = smooth((k - 0.3) / 0.6);
    this.farMat.color.set("#c4aed8").lerp(C("#7a6aac"), k);
    // (rumble) THE LOOP: 1147 = 31 x 37: no idle gag may run on any other period. The garden gags only move inside closed WINDOWS and rest
    // in ONE pose outside them (frame 0 == 1147; NOTHING moves in THE PAUSE 197-309: the hook window ends at 98).
    // THE BUTTERFLY: perched on a tulip at the right end of the bed (out of C1hook / C1stare), wings up + still; it flutters one lazy loop
    // over the bed in the hook (10-98) and in FOLLOW (1066-1110) and lands back on the same tulip.
    {
      const F = this.fly, REST = [1.4, 0.375, HEDGE_Z + 0.52], win = f >= 10 && f < 98 ? [10, 98] : f >= 1066 && f < 1110 ? [1066, 1110] : null;
      let x = REST[0], y = REST[1], z = REST[2], yaw = 0.6, flap = 1.25;
      if (win) {
        const u = (f - win[0]) / (win[1] - win[0]), a = glideG(u) * Math.PI * 2, k = Math.min(1, u * 6, (1 - u) * 6);
        x += -0.42 * Math.sin(a) - 0.22 * (1 - Math.cos(a)); y += 0.16 * (1 - Math.cos(a)) + 0.05 * Math.sin(3 * a); z += 0.22 * Math.sin(2 * a);
        const vx = -0.42 * Math.cos(a) - 0.22 * Math.sin(a), vz = 0.44 * Math.cos(2 * a);
        yaw = 0.6 + (Math.atan2(vx, vz) - 0.6) * smooth(k * 1.5);
        flap = 1.25 + (0.15 + 1.0 * (0.5 + 0.5 * Math.sin(((f - win[0]) / 8) * Math.PI * 2)) - 1.25) * smooth(k);
      }
      F.g.position.set(x, y, z); F.g.rotation.set(0, yaw, 0);
      F.wl.rotation.set(0, 0, flap); F.wr.rotation.set(0, 0, -flap);
    }
    // THE BIRD: the robin rests on THE HEDGE TOP right of the hook spot (out of C1hook + C1stare; in C8follow) and in FOLLOW (1068-1118)
    // hops three times to the right, pecks, hops back to the same perch
    {
      const u = clamp01((f - 1068) / 50), hopsAt = [0.08, 0.17, 0.26, 0.6, 0.69, 0.78], STEP = 0.11, out = u > 0 && u < 0.47;
      let x = 1.24, hop = 0;
      for (let i = 0; i < hopsAt.length; i++) { const q = (u - hopsAt[i]) / 0.06; x += (i < 3 ? 1 : -1) * STEP * smooth(q); if (q > 0 && q < 1) hop = Math.sin(q * Math.PI) * 0.06; }
      const peck = u > 0.36 && u < 0.5 ? Math.sin(((u - 0.36) / 0.14) * Math.PI) : 0;
      this.bird.position.set(x, HEDGE_TOP + hop, HEDGE_Z + 0.08);
      this.bird.rotation.set(0, out ? -Math.PI / 2 + 0.5 : -Math.PI / 2 - 0.5, -0.5 * peck);
      this.bird.visible = SHOTS[id - 1].place === "home";
    }
    // THE SNAIL creeps along the bench top's front face (shot 2: only grows); shell out toward the lens
    {
      const p = smooth((f - 67) / (272 - 67));
      this.snail.position.set(BENCH.x1 - 0.05 - 0.15 * p, BENCH_H - 0.024, BENCH.z1 + 0.008); this.snail.rotation.set(-Math.PI / 2, 0, Math.PI);
      this.snail.visible = false;
    }
    // (ghost) the sunflower stays still (no periodic idle: THE LOOP)
    this.sunflower.rotation.set(0, 0, 0);
    void lf; void TOTAL;
    // THE GOLDEN HAZE paints the current look's sky (the garden is always "gold")
    {
      const L = LOOKS[SHOTS[id - 1].look], u = this.hazeMat.uniforms;
      if (this.hazeKey !== L.sky.c.join()) {
        this.hazeKey = L.sky.c.join();
        L.sky.c.forEach((h, i) => untone(h, u["c" + i].value as THREE.Color));
        const e = L.sky.e.map((deg) => THREE.MathUtils.degToRad(deg));
        (u.e.value as THREE.Vector4).set(e[1], e[2], e[3], e[4]);
      }
    }
  }
}
