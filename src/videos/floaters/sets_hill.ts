// OWNER: agent a (sets). THE HILLSIDE (local to HILL, sets_layout HILLD / hillY; shots 1, 3 golden hour, 4, 6 blue noon).
// A storybook grassy crest with a picnic spot (props stand on hillY), lit by the WORLD rig (bridge two-tone: the look's
// lit / shade colours + the world sun's shadow map), so the cast, the props and the set always agree and THE TURN (657)
// re-lights the whole world at once:
//   NEAR (the crest, z -7 .. +4): painted grass (grassHD + soft vertex-colour patches), grass TUSSOCKS, DAISIES, BUTTERCUPS,
//     CLOVER and a few DANDELION CLOCKS (they cast the long low-sun shadows; only <= 5 cm dressing within 1.3 m of BEAN /
//     grandpa / the blanket and in the camera space HILLD), a dirt FOOTPATH winding behind the cast and down the slope, a
//     rustic post-and-rail FENCE down the slope (back right), the big round shade TREE just over the crest (back left,
//     HILLD.treeAt: its shadows rake away from the cast).
//   THE VALLEY (behind BEAN: the background of every face shot; sharp + readable): the crest rolls over (hillY) to the floor
//     (HILLD.valleyY): a patchwork of FIELDS (crop stripes, ink-outlined hedgerows, field trees), a winding RIVER, a little
//     VILLAGE (red roofs, a church-like spire: generic, no landmark), copses, rolling far hills, the blue MOUNTAINS, low painted
//     CLOUDS (golden-hour clouds in shots 1 + 3, white day clouds low on the horizon at noon: the sky above stays plain).
// No text anywhere in the set (watermark corner rule).
import * as THREE from "three";
import { HILL, BEAN_L, GPA_L, BLANKET_L, BLANKET_W, BLANKET_D, BASKET_L, SHOTS, smooth } from "./story";
import { HILLD, hillY } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { twoTone } from "../bridge/shade";
import { ctex, rng, grassHD, cloudHD, CLOUD_GOLD, CLOUD_DAY, stoneHD } from "../bridge/paint";
import { Batch, addVeg, house, VegKind } from "../bridge/build";
import { NOINK } from "../bridge/ink";

// ---------------------------------------------------------------- the visual ground (== hillY on the crest + the slope)
const vh = (x: number, z: number) => { const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return s - Math.floor(s); };
/** smooth value noise */
const vn = (x: number, z: number) => {
  const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = vh(xi, zi), b = vh(xi + 1, zi), c = vh(xi, zi + 1), d = vh(xi + 1, zi + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
};
/** extra relief beyond the slope: a gently rolling valley floor, then the far hills rising behind it */
const farLift = (x: number, z: number) => {
  const fl = smooth((-z - 112) / 60) * (0.9 * Math.sin(x / 41 + 0.3) * Math.sin(z / 57) + 0.5 * Math.sin(x / 23 - z / 31));
  const u = smooth((-z - 520) / 520);
  const hills = u * (30 + 20 * Math.sin(x / 190 + 0.7) + 12 * Math.sin(x / 71 - z / 130) + 7 * Math.sin(x / 37 + z / 53)) + u * u * 40;
  return fl + hills;
};
/** the drawn ground height (local): exactly hillY on the crest + the slope (z > -110), relief beyond */
export const groundY = (x: number, z: number) => hillY(x, z) + (z < -110 ? farLift(x, z) : 0);

// ---------------------------------------------------------------- materials (world two-tone, cached)
const MC = new Map<string, THREE.MeshLambertMaterial>();
const hm = (key: string, o: THREE.MeshLambertMaterialParameters = {}) => {
  let m = MC.get(key);
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(o)); MC.set(key, m); }
  return m;
};
// stripes for the crop fields (white / pale rows: the vertex colour carries the crop)
const rowsTex = () => ctex("flRowsTex", 256, 256, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(60,50,20,${0.1 + 0.05 * r()})`; g.fillRect(0, i * 32 + 18, 256, 9); }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,230,${0.12 * r()})`; g.fillRect(r() * 256, r() * 256, 3, 2); }
});
const pathTex = () => ctex("flPathDirtTex", 512, 512, (g, r) => {
  g.fillStyle = "#c9a072"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) { const x = r() * 512, y = r() * 512, s = 20 + 60 * r(); const gr = g.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, `rgba(${r() < 0.5 ? "150,110,70" : "220,190,140"},0.35)`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - s, y - s, 2 * s, 2 * s); }
  for (let i = 0; i < 260; i++) { const x = r() * 512, y = r() * 512, s = 2 + 5 * r(); g.fillStyle = r() < 0.5 ? "#e8d8bc" : "#a88a68"; g.beginPath(); g.ellipse(x, y, s, s * 0.7, r() * 3, 0, Math.PI * 2); g.fill(); }
});
const rep2 = (t: THREE.Texture) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.needsUpdate = true; return c; };

// ---------------------------------------------------------------- keep-outs on the crest
const BX = BEAN_L[0], BZ = BEAN_L[2], GX = GPA_L[0], GZ = GPA_L[2];
const blanketD = (x: number, z: number) => Math.max(Math.abs(x - BLANKET_L[0]) - BLANKET_W / 2, Math.abs(z - BLANKET_L[2]) - BLANKET_D / 2, 0);
/** metres to the nearest thing that must stay clear of tall dressing (the cast, the blanket, the basket, the chair) */
const clearD = (x: number, z: number) => Math.min(Math.hypot(x - BX, z - BZ), Math.hypot(x - GX, z - GZ), blanketD(x, z), Math.hypot(x - BASKET_L[0], z - BASKET_L[2]));
/** the camera space (HILLD): |x| < 1.6, z > 0.3 (only short dressing there) */
const inCam = (x: number, z: number) => Math.abs(x) < 1.75 && z > 0.15;
const PATH: [number, number][] = [[-7.5, 1.4], [-5.2, 0.1], [-3.2, -1.25], [-1.4, -2.15], [0.4, -2.65], [1.7, -3.35], [2.7, -4.7], [3.3, -6.6], [4.1, -9.6], [5.6, -14], [7.8, -21], [10.5, -30]];
const pathCurve = new THREE.CatmullRomCurve3(PATH.map(([x, z]) => new THREE.Vector3(x, 0, z)));
const PATH_PTS = pathCurve.getSpacedPoints(220);
const pathD = (x: number, z: number) => { let d = 1e9; for (const p of PATH_PTS) d = Math.min(d, Math.hypot(p.x - x, p.z - z)); return d; };
const FENCE: [number, number][] = [[2.25, -1.65], [3.0, -2.9], [3.7, -4.3], [4.35, -5.8], [5.0, -7.4], [5.7, -9.1], [6.5, -11], [7.4, -13.2], [8.5, -15.8], [9.8, -18.8], [11.2, -22]];

// ---------------------------------------------------------------- the river + the field lattice
const RIVER: [number, number][] = [[-210, -1500], [-120, -1100], [-40, -820], [-75, -600], [-20, -420], [55, -330], [30, -250], [-25, -190], [10, -140], [85, -112], [190, -110], [420, -118]];
const riverCurve = new THREE.CatmullRomCurve3(RIVER.map(([x, z]) => new THREE.Vector3(x, 0, z)));
const RIVER_PTS = riverCurve.getSpacedPoints(700);
const riverD = (x: number, z: number) => { let d = 1e9; for (const p of RIVER_PTS) d = Math.min(d, Math.hypot(p.x - x, p.z - z)); return d; };
const VILLAGE = { x: -48, z: -215, r: 62 };
const CROPS = ["#d8a840", "#5ea83c", "#4a9a36", "#c0843c", "#9a7ec8", "#7cbc48", "#9a6a42", "#e8b830", "#6cb048", "#58a040", "#3e8c34", "#86b84a"];

export class HillShell {
  root = new THREE.Group();
  private gold: THREE.Mesh[] = []; private day: THREE.Mesh[] = [];
  private river!: THREE.MeshLambertMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...HILL);
    const r = rng(2601);
    // ================================================== THE GROUND (a tensor grid: fine on the crest, coarser away)
    {
      const xs: number[] = [];
      for (let x = -9; x <= 9 + 1e-6; x += 0.18) xs.push(x);
      { let x = 9, s = 0.18; while (x < 3200) { s = Math.min(260, s * 1.1); x += s; xs.push(x); xs.unshift(-x); } }
      const zs: number[] = [];
      for (let z = 30; z > 9; z -= 1.5) zs.push(z);
      for (let z = 9; z > -9; z -= 0.18) zs.push(z);
      for (let z = -9; z > -130; z -= 1.2) zs.push(z);
      { let z = -130, s = 1.2; while (z > -4200) { s = Math.min(300, s * 1.07); z -= s; zs.push(z); } }
      const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2);
      const c = new THREE.Color(), blue = new THREE.Color(0.78, 0.92, 0.86);
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const x = xs[i], z = zs[j], y = groundY(x, z), k = j * nx + i;
        pos.set([x, y, z], k * 3); uv.set([x / 4, -z / 4], k * 2);
        // painted variation: big soft patches, warmer + lighter on the crest, richer down the slope, bluer far away
        const n = vn(x / 3.1, z / 3.1) * 0.6 + vn(x / 11, z / 9) * 0.4, fr = smooth((-z - 60) / 900);
        c.setRGB(0.9 + 0.2 * n, 0.92 + 0.16 * n, 0.82 + 0.14 * n);
        if (z < -2) c.multiplyScalar(0.94);
        c.lerp(blue, fr * 0.5);
        col.set([c.r, c.g, c.b], k * 3);
      }
      const idx: number[] = [];
      for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, b, d, b, e, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, hm("flGround", { map: rep2(grassHD()), vertexColors: true }));
      m.receiveShadow = true; m.castShadow = false; R.add(m);
    }
    const near = new Bat(), nearNC = new Bat(), far = new Bat(), farB = new Batch();
    const plain = hm("flPlainV", { vertexColors: true });
    // ================================================== THE FOOTPATH (dirt, following the ground)
    {
      const pts = pathCurve.getSpacedPoints(260).map((p) => new THREE.Vector2(p.x, p.z));
      const pos: number[] = [], uv: number[] = [], cl: number[] = [], idx: number[] = [];
      const across = [-0.52, -0.38, 0.38, 0.52];
      let L = 0;
      pts.forEach((p, i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], tx = b.x - a.x, tz = b.y - a.y, tl = Math.hypot(tx, tz) || 1;
        if (i) L += p.distanceTo(pts[i - 1]);
        const w = 1 + 0.12 * Math.sin(L * 0.7) + 0.4 * smooth((L - 10) / 20);
        for (const u0 of across) {
          const u = u0 * w, x = p.x - (tz / tl) * u, z = p.y + (tx / tl) * u;
          pos.push(x, groundY(x, z) + (Math.abs(u0) > 0.4 ? 0.004 : 0.012), z); uv.push(u * 0.5, L * 0.5);
          const k = Math.abs(u0) > 0.4 ? 0.82 : 1; cl.push(k, k * 0.98, k * 0.95);
        }
      });
      for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < 3; j++) { const a = i * 4 + j, b = a + 1, d = a + 4, e = d + 1; idx.push(a, d, b, b, d, e); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, hm("flPath", { map: pathTex(), vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      m.receiveShadow = true; R.add(m);
      // a few flat stepping stones where it rolls over the crest
      for (let i = 0; i < 7; i++) {
        const p = pathCurve.getPointAt(0.32 + i * 0.045), y = groundY(p.x, p.z);
        near.add(new THREE.CylinderGeometry(0.16 + 0.05 * r(), 0.19 + 0.05 * r(), 0.05, 9), plain, TRS(p.x + (r() - 0.5) * 0.2, y + 0.012, p.z + (r() - 0.5) * 0.15, r() * 3, 0, 0, [1, 1, 0.75 + 0.3 * r()]), r() < 0.5 ? "#d8cdbb" : "#c4b8a6");
      }
    }
    // ================================================== THE FENCE (posts + two rails down the slope, back right)
    {
      const wood = hm("flWood", { vertexColors: true });
      const post = (x: number, z: number, h: number) => { const y = groundY(x, z); near.add(new THREE.CylinderGeometry(0.045, 0.055, h, 7), wood, TRS(x, y + h / 2 - 0.05, z, r() * 3, (r() - 0.5) * 0.06, (r() - 0.5) * 0.08), r() < 0.5 ? "#9c6c44" : "#8a5e3a"); return y; };
      const rail = (a: THREE.Vector3, b: THREE.Vector3) => { const d = b.clone().sub(a), L = d.length(); const mx = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)); near.add(new THREE.CylinderGeometry(0.028, 0.03, L + 0.08, 6), wood, mx, "#a8764a"); };
      for (let i = 0; i < FENCE.length; i++) {
        const [x, z] = FENCE[i], y = post(x, z, 1.0);
        if (i) { const [x0, z0] = FENCE[i - 1], y0 = groundY(x0, z0); for (const hh of [0.42, 0.78]) rail(V3(x0, y0 + hh, z0), V3(x, y + hh - 0.02 * (i % 2), z)); }
      }
      // it carries on down the hill (far)
      for (let i = 0; i < 26; i++) { const u = i / 25, x = 11.2 + 30 * u + 6 * Math.sin(u * 4), z = -22 - 90 * u, y = groundY(x, z); far.add(new THREE.CylinderGeometry(0.08, 0.1, 1.2, 6), wood, TRS(x, y + 0.5, z), "#8a5e3a"); }
    }
    // ================================================== NEAR DRESSING: tussocks, daisies, buttercups, clover, dandelion clocks
    {
      const leaf = hm("flLeafV", { vertexColors: true }), petal = hm("flPetalV", { vertexColors: true }), fluff = hm("flFluff", { vertexColors: true });
      const ok = (x: number, z: number, clear: number) => clearD(x, z) > clear && !inCam(x, z) && pathD(x, z) > 0.62 && Math.hypot(x - FENCE[0][0], z - FENCE[0][1]) > 0.3;
      const spot = (clear: number, x0 = -7.5, x1 = 7.5, z0 = -7.5, z1 = 3.5) => { for (let k = 0; k < 40; k++) { const x = x0 + (x1 - x0) * r(), z = z0 + (z1 - z0) * r(); if (ok(x, z, clear)) return [x, z] as [number, number]; } return null; };
      const GREENS = ["#5fa83e", "#6cb444", "#4e9a38", "#79bd4c"];
      // tussocks (bundles of blades: they throw the long shadows)
      for (let i = 0; i < 95; i++) {
        const s = spot(1.35); if (!s) continue;
        const [x, z] = s, h = 0.07 + 0.1 * r() * r(), w = 0.12 + 0.12 * r(), y = groundY(x, z);
        const n = 7 + Math.floor(r() * 5), base = GREENS[Math.floor(r() * 4)];
        for (let k = 0; k < n; k++) {
          const a = (k / n) * Math.PI * 2 + r(), lean = 0.25 + 0.35 * r(), hh = h * (0.7 + 0.6 * r());
          const M = new THREE.Matrix4().makeTranslation(x + Math.cos(a) * w * 0.25, y - 0.01, z + Math.sin(a) * w * 0.25)
            .multiply(new THREE.Matrix4().makeRotationAxis(V3(-Math.sin(a), 0, Math.cos(a)), lean)).multiply(new THREE.Matrix4().makeTranslation(0, hh / 2, 0));
          near.add(new THREE.ConeGeometry(w * 0.16, hh, 4), leaf, M, base);
        }
      }
      // daisies: a white petal disc + a yellow eye on a thin stem, heads tipped
      const daisy = (x: number, z: number, h: number, sc: number) => {
        const y = groundY(x, z), yaw = r() * 6.28, tip = 0.35 + 0.3 * r();
        nearNC.add(new THREE.CylinderGeometry(0.0035, 0.0045, h, 4), leaf, TRS(x, y + h / 2, z), "#5a9a38");
        const M = TRS(x, y + h, z, yaw, tip, 0, sc);
        near.add(new THREE.CylinderGeometry(0.034, 0.03, 0.006, 12), petal, M, r() < 0.15 ? "#ffd6e6" : "#fffdf6");
        near.add(new THREE.SphereGeometry(0.011, 8, 5), petal, M.clone().multiply(TRS(0, 0.006, 0, 0, 0, 0, [1, 0.6, 1])), "#ffcc2a");
      };
      const butter = (x: number, z: number, h: number) => {
        const y = groundY(x, z);
        nearNC.add(new THREE.CylinderGeometry(0.003, 0.004, h, 4), leaf, TRS(x, y + h / 2, z), "#5a9a38");
        near.add(new THREE.SphereGeometry(0.019, 10, 6, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65), petal, TRS(x, y + h + 0.012, z, 0, 0, 0, [1, 1.1, 1]), "#ffd21e");
      };
      const clover = (x: number, z: number) => {
        const y = groundY(x, z);
        for (let k = 0; k < 9; k++) {
          const a = r() * 6.28, d = 0.08 * Math.sqrt(r()), px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, py = y + 0.02 + 0.03 * r();
          for (let l = 0; l < 3; l++) { const b = (l / 3) * 6.28 + a; near.add(new THREE.CircleGeometry(0.013, 8), leaf, TRS(px + Math.cos(b) * 0.012, py, pz + Math.sin(b) * 0.012, 0, -Math.PI / 2 + 0.2), "#4f9a3c"); }
        }
        if (r() < 0.6) { near.add(new THREE.SphereGeometry(0.016, 8, 6), petal, TRS(x, y + 0.07, z, 0, 0, 0, [1, 1.2, 1]), r() < 0.5 ? "#f6c8dc" : "#fff4f8"); nearNC.add(new THREE.CylinderGeometry(0.003, 0.003, 0.07, 4), leaf, TRS(x, y + 0.035, z), "#5a9a38"); }
      };
      const clock = (x: number, z: number, h: number) => {
        const y = groundY(x, z);
        nearNC.add(new THREE.CylinderGeometry(0.004, 0.005, h, 5), leaf, TRS(x, y + h / 2, z, 0, (r() - 0.5) * 0.12), "#6a9a40");
        near.add(new THREE.IcosahedronGeometry(0.042, 2), fluff, TRS(x, y + h + 0.03, z), "#fbfbf6");
        near.add(new THREE.SphereGeometry(0.008, 6, 4), fluff, TRS(x, y + h + 0.03, z), "#c8b07a");
      };
      for (let i = 0; i < 230; i++) { const s = spot(1.3); if (!s) continue; const cl = r(); daisy(s[0] + 0.05 * cl, s[1], 0.06 + 0.08 * r(), 0.9 + 0.4 * r()); if (cl < 0.5) daisy(s[0] + 0.07, s[1] + 0.05, 0.05 + 0.05 * r(), 0.8 + 0.3 * r()); }
      for (let i = 0; i < 200; i++) { const s = spot(1.3); if (!s) continue; butter(s[0], s[1], 0.08 + 0.1 * r()); if (r() < 0.5) butter(s[0] + 0.06, s[1] - 0.05, 0.06 + 0.08 * r()); }
      for (let i = 0; i < 55; i++) { const s = spot(1.3); if (s) clover(s[0], s[1]); }
      for (let i = 0; i < 16; i++) { const s = spot(1.9, -6, 6, -6, 1.5); if (s) clock(s[0], s[1], 0.22 + 0.1 * r()); }
      // the short stuff right round the blanket + in the camera space: tiny daisies + clover (<= 5 cm)
      for (let i = 0; i < 120; i++) {
        const x = -2.2 + 4.6 * r(), z = -1.0 + 4.2 * r();
        if (blanketD(x, z) < 0.12 || Math.hypot(x - BX, z - BZ) < 0.75 || Math.hypot(x - GX, z - GZ) < 0.55 || Math.hypot(x - BASKET_L[0], z - BASKET_L[2]) < 0.35) continue;
        const y = groundY(x, z);
        if (r() < 0.6) { near.add(new THREE.CylinderGeometry(0.022, 0.02, 0.005, 10), petal, TRS(x, y + 0.03, z, r() * 6, -0.2), "#fffdf6"); near.add(new THREE.SphereGeometry(0.008, 6, 4), petal, TRS(x, y + 0.034, z), "#ffcc2a"); }
        else for (let l = 0; l < 3; l++) { const b = (l / 3) * 6.28; near.add(new THREE.CircleGeometry(0.012, 8), leaf, TRS(x + Math.cos(b) * 0.011, y + 0.018, z + Math.sin(b) * 0.011, 0, -Math.PI / 2 + 0.15), "#4f9a3c"); }
      }
    }
    // ================================================== THE BIG SHADE TREE (just over the crest, back left) + bushes on the slope
    {
      const T = new Batch();
      const [tx, , tz] = HILLD.treeAt;
      addVeg(T, "round", tx, groundY(tx, tz) - 0.3, tz, 10.5, 9101, 0);
      addVeg(T, "bush", -3.4, groundY(-3.4, -16) - 0.1, -16, 2.6, 9102, 0);
      addVeg(T, "bush", 5.8, groundY(5.8, -12) - 0.1, -12, 2.2, 9103, 0);
      addVeg(T, "round", 13, groundY(13, -26) - 0.2, -26, 10, 9105, 0);
      addVeg(T, "tall", -12, groundY(-12, -30) - 0.2, -30, 12, 9106, 0);
      // a little bush on the crest far left + right (frame the hook's wides): their shadows rake away from the cast
      const N = new Batch();
      addVeg(N, "bush", -5.2, groundY(-5.2, -2.2) - 0.05, -2.2, 0.9, 9104, 0);
      addVeg(N, "bush", 5.6, groundY(5.6, -1.6) - 0.05, -1.6, 0.8, 9107, 0);
      N.build(R, true);
      // the slope trees cast no shadow-map shadow (the map is a ~10 m box round the action: a long shadow would end
      // on a hard line); they stand down the slope, so their real shadows would fall out of every view anyway
      T.build(R, false);
    }
    // ================================================== THE VALLEY: fields + hedgerows + field trees, the river, copses
    {
      const fields = hm("flFields", { map: rowsTex(), vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
      const hedge = hm("flHedgeV", { vertexColors: true });
      const NXc = 22, NZc = 17, X0 = -330, X1 = 330, Z0 = -128, Z1 = -640;
      const lat: [number, number][][] = [];
      for (let j = 0; j <= NZc; j++) { lat.push([]); for (let i = 0; i <= NXc; i++) { const jit = i === 0 || i === NXc || j === 0 || j === NZc ? 0 : 0.32; lat[j].push([X0 + ((X1 - X0) * (i + (r() - 0.5) * jit)) / NXc, Z0 + ((Z1 - Z0) * (j + (r() - 0.5) * jit)) / NZc]); } }
      const pos: number[] = [], uv: number[] = [], cl: number[] = [];
      const cc = new THREE.Color();
      const used: boolean[][] = [];
      for (let j = 0; j < NZc; j++) {
        used.push([]);
        for (let i = 0; i < NXc; i++) {
          const P = [lat[j][i], lat[j][i + 1], lat[j + 1][i + 1], lat[j + 1][i]];
          const cx = (P[0][0] + P[1][0] + P[2][0] + P[3][0]) / 4, cz = (P[0][1] + P[1][1] + P[2][1] + P[3][1]) / 4;
          const skip = riverD(cx, cz) < 22 || Math.hypot(cx - VILLAGE.x, cz - VILLAGE.z) < VILLAGE.r || r() < 0.08;
          used[j].push(!skip);
          if (skip) continue;
          cc.set(CROPS[Math.floor(r() * CROPS.length)]);
          const a = r() * Math.PI, ca = Math.cos(a), sa = Math.sin(a), sc = 1 / (5 + 6 * r());
          const S = 4, at = (u: number, v: number): [number, number] => {
            const ax = P[0][0] + (P[1][0] - P[0][0]) * u, az = P[0][1] + (P[1][1] - P[0][1]) * u, bx = P[3][0] + (P[2][0] - P[3][0]) * u, bz = P[3][1] + (P[2][1] - P[3][1]) * u;
            return [ax + (bx - ax) * v, az + (bz - az) * v];
          };
          for (let q = 0; q < S; q++) for (let p = 0; p < S; p++) {
            const quad = [at(p / S, q / S), at((p + 1) / S, q / S), at((p + 1) / S, (q + 1) / S), at(p / S, (q + 1) / S)];
            for (const k of [0, 3, 1, 1, 3, 2]) {
              const [x, z] = quad[k]; pos.push(x, groundY(x, z) + 0.35, z); uv.push((x * ca + z * sa) * sc, (z * ca - x * sa) * sc * 0.25);
              const n = 0.92 + 0.12 * vn(x / 9, z / 9); cl.push(cc.r * n, cc.g * n, cc.b * n);
            }
          }
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.computeVertexNormals();
      const fm = new THREE.Mesh(g, fields); fm.receiveShadow = true; R.add(fm);
      // hedgerows along the lattice edges (ink-outlined) + trees on some corners
      const hedgeSeg = (a: [number, number], b: [number, number]) => {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 9));
        for (let k = 0; k < n; k++) {
          if (r() < 0.12) continue;
          const u0 = k / n, u1 = (k + 1) / n, x0 = a[0] + (b[0] - a[0]) * u0, z0 = a[1] + (b[1] - a[1]) * u0, x1 = a[0] + (b[0] - a[0]) * u1, z1 = a[1] + (b[1] - a[1]) * u1;
          const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, y = groundY(mx, mz), len = Math.hypot(x1 - x0, z1 - z0) + 0.8, h = 2.0 + 0.9 * r();
          far.add(new THREE.CylinderGeometry(1, 1, 1, 7, 1), hedge, new THREE.Matrix4().compose(V3(mx, y + 0.2, mz), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.atan2(-(z1 - z0), x1 - x0), Math.PI / 2, "YXZ")), V3(h, len, 1.1)), r() < 0.5 ? "#3f8a36" : "#4b9640");
        }
      };
      for (let j = 0; j <= NZc; j++) for (let i = 0; i <= NXc; i++) {
        const P = lat[j][i];
        const cellUsed = (jj: number, ii: number) => jj >= 0 && ii >= 0 && jj < NZc && ii < NXc && used[jj][ii];
        if (i < NXc && (cellUsed(j - 1, i) || cellUsed(j, i)) && r() < 0.8) hedgeSeg(P, lat[j][i + 1]);
        if (j < NZc && (cellUsed(j, i - 1) || cellUsed(j, i)) && r() < 0.7) hedgeSeg(P, lat[j + 1][i]);
        if ((cellUsed(j, i) || cellUsed(j - 1, i - 1)) && r() < 0.45) { const kinds: VegKind[] = ["round", "round", "tall", "fat"]; addVeg(farB, kinds[Math.floor(r() * 4)], P[0], groundY(P[0], P[1]) - 0.3, P[1], 7 + 5 * r(), 7000 + i * 31 + j, -P[1] > 300 ? 2 : 1); }
      }
      // copses on the far hills
      for (let i = 0; i < 150; i++) {
        const cx = -900 + 1800 * r(), cz = -650 - 1100 * r();
        if (Math.abs(cx) < 70 && r() < 0.6) continue;
        const n = 2 + Math.floor(r() * 5);
        for (let k = 0; k < n; k++) { const x = cx + (r() - 0.5) * 40, z = cz + (r() - 0.5) * 30; addVeg(farB, r() < 0.3 ? "cone" : "round", x, groundY(x, z) - 0.5, z, 10 + 8 * r(), 8000 + i * 7 + k, 2); }
      }
      // trees along the river banks
      for (let i = 0; i < 60; i++) {
        const p = RIVER_PTS[Math.floor(80 + r() * 560)], side = r() < 0.5 ? -1 : 1, x = p.x + side * (14 + 10 * r()), z = p.z + (r() - 0.5) * 10;
        if (Math.hypot(x - VILLAGE.x, z - VILLAGE.z) < VILLAGE.r * 0.8 || z > -122) continue;
        addVeg(farB, r() < 0.5 ? "tall" : "round", x, groundY(x, z) - 0.3, z, 8 + 6 * r(), 9000 + i, 1);
      }
      // the RIVER: a flat ribbon on the floor, bright with the sky (emissive per look)
      {
        const pts = RIVER_PTS.map((p) => new THREE.Vector2(p.x, p.z));
        const pos2: number[] = [], idx: number[] = [], uv2: number[] = [];
        let L = 0;
        pts.forEach((p, i) => {
          const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], tx = b.x - a.x, tz = b.y - a.y, tl = Math.hypot(tx, tz) || 1;
          if (i) L += p.distanceTo(pts[i - 1]);
          const w = 8 + 5 * smooth((-p.y - 200) / 900) + 1.5 * Math.sin(L / 60);
          for (const u of [-w, w]) { const x = p.x - (tz / tl) * u, z = p.y + (tx / tl) * u; pos2.push(x, groundY(x, z) + 0.45, z); uv2.push(u / 8, L / 8); }
        });
        for (let i = 0; i < pts.length - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
        const rg = new THREE.BufferGeometry();
        rg.setAttribute("position", new THREE.Float32BufferAttribute(pos2, 3)); rg.setAttribute("uv", new THREE.Float32BufferAttribute(uv2, 2)); rg.setIndex(idx); rg.computeVertexNormals();
        this.river = hm("flRiver", { color: "#6aa8d8", emissive: "#000000", side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 });
        const rm = new THREE.Mesh(rg, this.river); rm.receiveShadow = true; R.add(rm);
        for (let i = 0; i < RIVER_PTS.length; i += 3) {
          const p = RIVER_PTS[i];
          if (p.z > -122 || p.z < -900) continue;
          far.add(new THREE.SphereGeometry(1, 7, 5), plain, TRS(p.x + (r() - 0.5) * 30, groundY(p.x, p.z) - 0.2, p.z + (r() - 0.5) * 6, r() * 3, 0, 0, [2 + 2 * r(), 0.6, 1.2 + r()]), "#d8ccb0");
        }
        // a little stone bridge where the lane crosses (by the village)
        const bp = riverCurve.getPointAt(0.78), y = groundY(bp.x, bp.z);
        far.add(new THREE.TorusGeometry(9, 1.6, 8, 20, Math.PI), hm("flStoneV", { vertexColors: true }), TRS(bp.x, y - 3.2, bp.z, Math.PI / 2 + 0.25, 0, 0, [1, 0.55, 1]), "#d9ccb4");
      }
    }
    // ================================================== THE VILLAGE (red roofs, a church-like spire; generic, no landmark)
    {
      const Vb = new Batch();
      const spots: [number, number, number, number, number, number][] = [];   // x, z, yaw, w, h, style
      for (let i = 0; i < 30; i++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r()) * VILLAGE.r * 0.85, x = VILLAGE.x + Math.cos(a) * d * 1.3, z = VILLAGE.z + Math.sin(a) * d * 0.8;
        if (spots.some((s) => Math.hypot(s[0] - x, s[1] - z) < 16) || riverD(x, z) < 16) continue;
        spots.push([x, z, (r() - 0.5) * 0.9, 10 + 4 * r(), 8 + 4 * r(), [0, 1, 3, 4, 6, 0, 1][Math.floor(r() * 7)]]);
      }
      for (const [x, z, yaw, w, h, st] of spots) house(Vb, x, z, yaw, w, 10, h, st, groundY(x, z) - 0.4);
      const cx = VILLAGE.x + 22, cz = VILLAGE.z - 14, cy = groundY(cx, cz) - 0.4;
      house(Vb, cx - 9, cz - 2, 0.1, 22, 11, 11, 3, cy);
      const st = stoneHD("flChurchHD").clone(); st.repeat.set(1.5, 4); st.needsUpdate = true;
      Vb.add(new THREE.BoxGeometry(8, 28, 8).translate(0, 14, 0), hm("flChurchStone", { map: st }), TRS(cx + 8, cy, cz, 0.1));
      Vb.add(new THREE.BoxGeometry(9, 1.2, 9).translate(0, 28.6, 0), hm("flTrim", { color: "#efe3c8" }), TRS(cx + 8, cy, cz, 0.1));
      Vb.add(new THREE.ConeGeometry(6, 20, 4, 1).translate(0, 39.2, 0), hm("flSpire", { color: "#c4503e" }), TRS(cx + 8, cy, cz, 0.1 + Math.PI / 4));
      Vb.add(new THREE.SphereGeometry(0.9, 10, 8).translate(0, 49.8, 0), hm("flGoldBall", { color: "#f2c24a", emissive: "#3a2800" }), TRS(cx + 8, cy, cz));
      for (let i = 0; i < 18; i++) { const a = r() * 6.28, d = VILLAGE.r * (0.5 + 0.6 * r()), x = VILLAGE.x + Math.cos(a) * d * 1.3, z = VILLAGE.z + Math.sin(a) * d * 0.8; if (spots.some((s) => Math.hypot(s[0] - x, s[1] - z) < 10)) continue; addVeg(Vb, r() < 0.3 ? "tall" : "round", x, groundY(x, z) - 0.3, z, 8 + 5 * r(), 9500 + i, 1); }
      Vb.build(R, false);
    }
    // ================================================== FAR: the blue MOUNTAINS (a ring of peaks behind the far hills)
    {
      const NA = 220, NR = 7, pos: number[] = [], cl: number[] = [], idx: number[] = [];
      const peak = (a: number) => 260 + 230 * Math.abs(Math.sin(a * 3.1 + 0.4)) + 150 * Math.abs(Math.sin(a * 7.3 + 1.1)) + 70 * Math.sin(a * 17 + 2) + 30 * Math.sin(a * 41);
      for (let i = 0; i <= NA; i++) {
        const a = -Math.PI * 0.62 + (Math.PI * 1.24 * i) / NA, hp = peak(a);
        for (let k = 0; k <= NR; k++) {
          const u = k / NR, rad = 2600 + 1500 * u + 260 * Math.sin(a * 5 + 1), prof = Math.sin(Math.PI * Math.min(1, u * 1.25)) ** 0.9;
          const x = Math.sin(a) * rad, z = -Math.cos(a) * rad, y = -40 + hp * prof * (0.85 + 0.15 * Math.sin(a * 23 + u * 9));
          pos.push(x, y, z);
          const snow = smooth((y - 330) / 70), c = new THREE.Color("#7c8fbc").lerp(new THREE.Color("#93a6d0"), 0.5 + 0.5 * Math.sin(a * 13)).lerp(new THREE.Color("#f4f6ff"), snow);
          cl.push(c.r, c.g, c.b);
        }
      }
      for (let i = 0; i < NA; i++) for (let k = 0; k < NR; k++) { const a = i * (NR + 1) + k, b = a + 1, c = a + NR + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, hm("flMount", { vertexColors: true, side: THREE.DoubleSide })); m.castShadow = false; m.receiveShadow = false; R.add(m);
    }
    near.build(R, true); nearNC.build(R, false); far.build(R, false); farB.build(R, false);
    // ================================================== CLOUDS (painted billboards, NOINK): golden (shots 1, 3) + day (4, 6)
    {
      const mk = (pal: typeof CLOUD_GOLD, list: THREE.Mesh[], seed: number, n: number, elMax: number) => {
        const rr = rng(seed);
        for (let i = 0; i < n; i++) {
          const az = -0.85 + (1.7 * (i + rr() * 0.8)) / n, d = 2300 + 500 * rr(), el = (1.6 + (elMax - 1.6) * rr() * rr()) * (Math.PI / 180), w = 380 + 380 * rr();
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(seed % 97 + i, pal), transparent: true, depthWrite: false, fog: false }));
          m.position.set(Math.sin(az) * d * Math.cos(el), d * Math.sin(el) + 0.12 * w, -Math.cos(az) * d * Math.cos(el)); m.rotation.y = -az; m.scale.set(rr() < 0.5 ? -w : w, w, 1);
          m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m); list.push(m);
        }
      };
      mk(CLOUD_GOLD, this.gold, 41, 11, 9);
      mk(CLOUD_DAY, this.day, 53, 9, 5);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, _f: number) {
    const golden = SHOTS[id - 1].look === "golden";
    for (const m of this.gold) m.visible = golden;
    for (const m of this.day) m.visible = !golden;
    // the river glows with the sky it reflects: warm honey at golden hour, bright cool blue at noon / the peak
    this.river.emissive.set(golden ? "#7a5a3a" : "#2a5a8a");
    this.river.color.set(golden ? "#8ab0d8" : "#5aa8ec");
  }
}
