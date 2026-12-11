// OWNER: agent a (sets). THE PARK at golden hour (local to PARK = HOME; shots 1, 2, 5, 6: look "park"). Lit by the WORLD rig (bridge
// two-tone: the look's lit / shade colours + the world sun's shadow map; foliage, hedge + hills carry a warm BACKLIGHT RIM from the low sun
// behind BEAN), so cast, props and set always agree. Adapted from ruler/sets_garden (the ground grid, the hedge, veg, clouds).
//   THE LAWN: one tensor-grid ground mesh (fine near, coarse far) running to the horizon in every direction: mown stripes over the park,
//     warmer meadow beyond, a patchwork of far fields + rolling hills, a hazy painted far range LOWER than the sun.
//   THE HEDGE: the low clipped hedge (HEDGE_Z, HEDGE_H, HEDGE_D, x HEDGE_X0..HEDGE_X1; lumpy rounded section, leafy skin, backlit rim) with
//     ONE GAP (GAP_X0..GAP_X1) where THE LINEUP's diagonal crosses the hedge line (beans 0-4 stand behind / in the line): a side path runs
//     through the gap along the diagonal. The hedge top is clean + flat over CREW_PEEK (their chests sit on it in the meme).
//   THE PATH: a raked gravel path along the hedge (z PATH_Z0..PATH_Z1, MEME_FROM -> BEAN on its front edge) + a tulip strip at the hedge foot.
//   TREES (round painted canopies), park lamp posts with warm lit globes, benches + bins, a robin on the hedge top, a butterfly, clouds.
//   THE LOW SUN (looks SUN_BEARING.park / SUN_EL.park): nothing stands on its line from the park cameras (blocksSun), so the disc + its glow
//     read as THE visible source. Nothing busy in THE WATERMARK CORNER of any park camera (inWatermark, incl. glides).
// THE LOOP: every idle is a pure function of cyc(f) (LOOP_N whole cycles per loop).
import * as THREE from "three";
import { PARK, SP_PAL, smooth, cyc, cycSin, camAt, SHOTS, BEAN_HEAD_Y, BEAN_HEAD_R } from "./story";
import { PARKD, inWatermark } from "./sets_layout";
import { SUN_BEARING, SUN_EL } from "./looks";
import { Bat, TRS, V3 } from "./sets_kit";
import { twoTone } from "../bridge/shade";
import { ctex, rng, grassHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg, VegKind } from "../bridge/build";
import { NOINK } from "../bridge/ink";
import * as T from "./sets_sptex";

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
/** a two-tone Lambert + a warm BACKLIGHT RIM (fresnel x how far the sun sits behind the surface) + a soft leaf translucency */
export const rimM = (key: string, o: THREE.MeshLambertMaterialParameters, rim = 0.9, trans = 0.25, rimCol = "#ffb060", transCol = "#d8ff70") => {
  let m = MC.get(key) as THREE.MeshLambertMaterial | undefined;
  if (m) return m;
  const mm = twoTone(new THREE.MeshLambertMaterial(o));
  const base = mm.onBeforeCompile, rc = new THREE.Color(rimCol).multiplyScalar(rim), tc = new THREE.Color(transCol).multiplyScalar(trans);
  mm.onBeforeCompile = (sh, r) => {
    base.call(mm, sh, r);
    Object.assign(sh.uniforms, { uRimC: { value: new THREE.Vector3(rc.r, rc.g, rc.b) }, uTrC: { value: new THREE.Vector3(tc.r, tc.g, tc.b) } });
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uRimC; uniform vec3 uTrC;")
      .replace("#include <aomap_fragment>", `#if NUM_DIR_LIGHTS > 0
{
  vec3 sV = directionalLights[ 0 ].direction;
  float back = clamp( dot( -geometryViewDir, sV ), 0.0, 1.0 );
  float fr = pow( 1.0 - clamp( abs( dot( geometryNormal, geometryViewDir ) ), 0.0, 1.0 ), 2.4 );
  float vis = max( sunVis, 0.35 );
  reflectedLight.directDiffuse += uRimC * fr * smoothstep( 0.05, 0.8, back ) * vis;
  reflectedLight.directDiffuse += diffuseColor.rgb * uTrC * smoothstep( 0.0, 0.9, back ) * clamp( dot( -geometryNormal, sV ) * 0.5 + 0.5, 0.0, 1.0 ) * vis;
}
#endif
#include <aomap_fragment>`);
  };
  mm.customProgramCacheKey = () => `spRim_${rim}_${trans}_${rimCol}_${transCol}`;
  MC.set(key, mm);
  return mm;
};
const rep2 = (t: THREE.Texture, x = 1, y = 1) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
const INK = SP_PAL.ink;
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(PARK[0] + x, PARK[1] + y, PARK[2] + z);

// ---------------------------------------------------------------- layout (local; PARK is the origin)
const H = PARKD;
/** THE GAP in the hedge where the lineup's diagonal crosses the hedge line (row(i) for i 0..6 runs x 7.2 -> 9.72, z -3.6 -> -0.6) */
export const GAP_X0 = 6.7, GAP_X1 = 10.25;
const HEDGES: [number, number][] = [[H.hedgeX0, GAP_X0], [GAP_X1, H.hedgeX1]];
/** the gravel path along the hedge (front edge just behind BEAN; MEME_FROM sits on it) */
export const PATH_Z0 = H.hedgeZ + H.hedgeD / 2 + 0.3, PATH_Z1 = H.pathZ + 0.06;
const SUNB = THREE.MathUtils.degToRad(SUN_BEARING.park), SUNE = THREE.MathUtils.degToRad(SUN_EL.park);
const SUN_V = new THREE.Vector3(Math.cos(SUNB) * Math.cos(SUNE), Math.sin(SUNE), Math.sin(SUNB) * Math.cos(SUNE));
/** the open ground: flat in the park, gently rolling beyond */
const groundH = (x: number, z: number) => {
  const r = Math.hypot(x - 3, (z + 2) * 0.8), k = smooth((r - 24) / 40);
  return k * (0.9 * Math.sin(x / 17 + 1) + 0.7 * Math.sin(z / 23 - 0.5) + 0.6 * vn(x / 30, z / 30));
};
/** contract spots kept clear of lawn dressing [x, z, r] */
const SPOTS: [number, number, number][] = [
  [H.bean[0], H.bean[2], 0.75], [H.label[0], H.label[2], 0.5], [H.table[0], H.table[2], 1.1], [H.memeFrom[0], H.memeFrom[2], 0.5],
  ...Array.from({ length: H.rowN }, (_, i) => { const p = H.row(i); return [p[0], p[2], 0.45] as [number, number, number]; }),
];
const spotD = (x: number, z: number) => Math.min(...SPOTS.map(([sx, sz, sr]) => Math.hypot(x - sx, z - sz) - sr));

// ---------------------------------------------------------------- camera tests (the park shots' story cameras)
const PARK_CAMS: THREE.Vector3[] = (() => {
  const out: THREE.Vector3[] = [];
  for (const id of [1, 2, 5, 6]) { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 6) out.push(new THREE.Vector3(...camAt(id, f).pos)); }
  return out;
})();
/** true when a sphere (local centre c, radius rad) stands on the line from any park camera to THE SUN (keeps the disc + its glow clear) */
const blocksSun = (c: THREE.Vector3, rad: number, margDeg = 4.5) => {
  const w = W(c.x, c.y, c.z), d = new THREE.Vector3();
  for (const p of PARK_CAMS) {
    d.copy(w).sub(p); const L = d.length(); if (L < 1) continue;
    const ang = Math.acos(THREE.MathUtils.clamp(d.dot(SUN_V) / L, -1, 1));
    if (ang < Math.atan(rad / L) + THREE.MathUtils.degToRad(margDeg)) return true;
  }
  return false;
};
/** (ruler QA) no tree crown sitting on BEAN's head ("broccoli hat") from the cameras that frame him (1, 5, 6) */
const HEAD = new THREE.Vector3(0, BEAN_HEAD_Y + 0.1, 0);
const HEAD_CAMS = PARK_CAMS.filter((p) => Math.abs(p.x) < 1.5 && p.distanceTo(HEAD) > 2.2);
const onHead = (x: number, y: number, z: number, rad: number) => HEAD_CAMS.some((p) => {
  const a = new THREE.Vector3(x, y, z).sub(p), b = HEAD.clone().sub(p), la = a.length(), lb = b.length();
  return la > lb && a.angleTo(b) < Math.atan(rad / la) + Math.atan((BEAN_HEAD_R + 0.08) / lb);
});

export class ParkShell {
  root = new THREE.Group();
  private robin = new THREE.Group(); private fly!: { g: THREE.Group; wl: THREE.Mesh; wr: THREE.Mesh };
  /** the lamp globes (world): lightfx adds their halos */
  static LAMPS: THREE.Vector3[] = [];
  constructor() {
    const R = this.root, r = rng(9157);
    R.position.set(...PARK);
    const near = new Bat(), nearNC = new Bat(), vegNear = new Batch(), vegFar = new Batch();
    // ================================================== THE GROUND (tensor grid: fine near, coarse far; mown stripes, meadow, far fields)
    {
      const xs: number[] = [];
      for (let x = -14; x <= 22 + 1e-6; x += 0.25) xs.push(x);
      { let xr = 22, xl = -14, s = 0.25; while (xr < 2600) { s = Math.min(220, s * 1.1); xr += s; xl -= s; xs.push(xr); xs.unshift(xl); } }
      const zs: number[] = [];
      { const a: number[] = []; let z = 12, s = 0.25; while (z < 300) { s = Math.min(40, s * 1.15); z += s; a.push(z); } zs.push(...a.reverse()); }
      for (let z = 12; z > -20; z -= 0.25) zs.push(z);
      { let z = -20, s = 0.25; while (z > -3400) { s = Math.min(240, s * 1.09); z -= s; zs.push(z); } }
      const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2);
      const c = new THREE.Color(), meadow = new THREE.Color(1.12, 1.04, 0.66);
      const FIELDS = [[1.42, 1.16, 0.5], [0.86, 1.0, 0.74], [1.16, 1.14, 0.62], [0.72, 0.86, 0.66], [1.3, 1.06, 0.58]];
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const x = xs[i], z = zs[j], k = j * nx + i;
        pos.set([x, groundH(x, z), z], k * 3); uv.set([x / 4, -z / 4], k * 2);
        const n = vn(x / 3.1, z / 3.1) * 0.6 + vn(x / 9, z / 11) * 0.4;
        c.setRGB(0.93 + 0.14 * n, 0.97 + 0.1 * n, 0.86 + 0.1 * n);
        // the park lawn: mown stripes (0.9 m bands along z), fading out toward the park's rim
        const rr0 = Math.hypot((x - 4) / 19, (z + 3) / 15), inLawn = 1 - smooth((rr0 - 0.85) / 0.3);
        const st = Math.sin((x / 0.9) * Math.PI) > 0 ? 1.075 : 0.925;
        c.multiplyScalar(1 + (st - 1) * inLawn);
        // the meadow beyond the park (warmer), then a patchwork of far fields with darker hedgerow seams
        c.lerp(c.clone().multiply(meadow), (1 - inLawn) * (1 - smooth((Math.hypot(x - 4, z) - 40) / 12)));
        const fk = smooth((Math.hypot(x - 4, z) - 40) / 14);
        if (fk > 0) {
          const ci = Math.floor(x / 26), cj = Math.floor(z / 19), F = FIELDS[Math.floor(vh(ci, cj) * FIELDS.length) % FIELDS.length];
          const ex = Math.min(x / 26 - ci, 1 - (x / 26 - ci)) * 26, ez = Math.min(z / 19 - cj, 1 - (z / 19 - cj)) * 19, seam = 1 - smooth(Math.min(ex, ez) / 1.2);
          const fc = new THREE.Color(F[0], F[1], F[2]).lerp(new THREE.Color(0.62, 0.74, 0.55), seam * 0.85);
          c.lerp(fc.multiplyScalar(0.92 + 0.12 * n), fk);
        }
        col.set([c.r, c.g, c.b], k * 3);
      }
      const idx: number[] = [];
      for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, b, d, b, e, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, hm("spGround", { map: rep2(grassHD()), vertexColors: true }));
      m.receiveShadow = true; m.castShadow = false; R.add(m);
    }
    // ================================================== ROLLING HILLS (broad domes OFF the sun line) + THE FAR RANGE (lower than the sun)
    {
      const dome = (cx: number, cz: number, rx: number, rz: number, h: number, seed: number) => {
        const NR = 40, NA = 120, pos: number[] = [], cl: number[] = [], uvs: number[] = [], idx: number[] = [];
        for (let i = 0; i <= NR; i++) for (let j = 0; j <= NA; j++) {
          const rho = 1.2 * Math.pow(i / NR, 0.8), a = (j / NA) * Math.PI * 2, x = cx + Math.cos(a) * rho * rx, z = cz + Math.sin(a) * rho * rz;
          const q = rho * rho, y = (q < 1 ? h * Math.pow(1 - q, 1.4) : 0) + groundH(x, z) - 0.8 * smooth((rho - 1) / 0.2);
          pos.push(x, y, z); uvs.push(x / 6, -z / 6);
          const n = vn(x / 7 + seed, z / 7), top = smooth(y / h);
          cl.push(0.84 + 0.12 * n - 0.04 * top, 0.98 + 0.06 * n, 0.72 + 0.1 * n + 0.1 * top);
        }
        for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j, b = a + 1, d = a + NA + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
        g.setIndex(idx); g.computeVertexNormals();
        const m = new THREE.Mesh(g, rimM("spHill", { map: rep2(grassHD()), vertexColors: true }, 1.1, 0.12, "#ffb878")); m.frustumCulled = false; R.add(m);
      };
      // [bearing, distance, rx, rz, h]: well off the sun line (the sun's bearing +- 25 deg stays open to the far range)
      for (const [bd, d, rx, rz, h, s] of [[247, 120, 70, 40, 11, 1], [318, 140, 80, 46, 13, 2], [222, 160, 60, 50, 9, 3], [335, 210, 90, 50, 15, 4]]) {
        const b = THREE.MathUtils.degToRad(bd); dome(3 + Math.cos(b) * d, Math.sin(b) * d, rx, rz, h, s);
      }
      const N = 360, Rr = 430, pos: number[] = [], cl: number[] = [], idx: number[] = [];
      for (let i = 0; i <= N; i++) {
        const b = THREE.MathUtils.degToRad(150 + (i / N) * 240), x = Math.cos(b) * Rr, z = Math.sin(b) * Rr;
        let db = b - SUNB; while (db > Math.PI) db -= 2 * Math.PI; while (db < -Math.PI) db += 2 * Math.PI;
        const nr = smooth((Math.abs(db) - 0.08) / 0.25);
        const el = 1.0 + (0.9 + 1.3 * nr) * (0.5 + 0.5 * Math.sin(b * 7.3 + 1.2)) * (0.6 + 0.4 * Math.sin(b * 17.1)) + 0.3 * Math.sin(b * 31);
        const top = Math.tan(THREE.MathUtils.degToRad(Math.min(el, 1.4 + 2.8 * nr))) * Rr + 1;
        pos.push(x, top, z, x, -30, z); cl.push(1, 1, 1, 1.25, 1.12, 1.05);
      }
      for (let i = 0; i < N; i++) { const a = i * 2, b = a + 1, c2 = a + 2, d = a + 3; idx.push(a, c2, b, b, c2, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, color: C("#c8a8cc"), fog: false, side: THREE.DoubleSide })); m.frustumCulled = false; R.add(m);
    }
    // ================================================== THE HEDGE (lumpy rounded section, round caps, leafy skin, backlit rim; ONE gap)
    {
      const hedgeM = rimM("spHedge", { map: rep2(T.hedgeTex()), vertexColors: true }, 0.85, 0.35);
      const base = C(SP_PAL.hedge), dk = C(SP_PAL.hedgeDk), top = C("#5aa85a");
      for (const [x0, x1] of HEDGES) {
        const L = x1 - x0, NX = Math.max(8, Math.round(L / 0.06)), NS = 22, pos: number[] = [], cl: number[] = [], uvs: number[] = [], idx: number[] = [];
        for (let i = 0; i <= NX; i++) {
          const x = x0 + (L * i) / NX, cap = 0.36, e = Math.sqrt(Math.max(0, 1 - Math.max(0, (Math.abs(x - (x0 + x1) / 2) - (L / 2 - cap)) / cap) ** 2));
          // the crew peek stretch stays FLAT + clean on top (their chests rest on it)
          const calm = 1 - smooth((Math.min(Math.abs(x - H.crewPeek[0][0]), Math.abs(x - H.crewPeek[1][0])) - 0.3) / 0.4) * 0.8;
          let arc = 0;
          for (let j = 0; j <= NS; j++) {
            const th = (j / NS) * Math.PI, cs = Math.cos(th), sn = Math.sin(th);
            const wob = 1 + 0.07 * (vn(x * 3.1, j * 0.7) - 0.5) + 0.045 * Math.sin(x * 9 + j);
            const zz = (H.hedgeD / 2) * Math.sign(cs) * Math.pow(Math.abs(cs), 0.42) * e * wob;
            const yy = H.hedgeH * Math.pow(sn, 0.3) * (0.25 + 0.75 * e) * (1 + calm * 0.035 * (vn(x * 2.3, 7) - 0.5));
            pos.push(x, Math.max(0, yy) - 0.02, H.hedgeZ + zz);
            if (j) { const p = pos.length - 3; arc += Math.hypot(pos[p + 1] - pos[p - 2], pos[p + 2] - pos[p - 1]); }
            uvs.push(x, arc);
            const k = smooth(yy / H.hedgeH), cc = dk.clone().lerp(base, Math.min(1, k * 1.6)).lerp(top, Math.max(0, k - 0.6) * 1.6);
            cl.push(cc.r * 1.9, cc.g * 1.5, cc.b * 1.8);
          }
        }
        for (let i = 0; i < NX; i++) for (let j = 0; j < NS; j++) { const a = i * (NS + 1) + j, b = a + 1, d = a + NS + 1, e = d + 1; idx.push(a, b, d, b, e, d); }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
        g.setIndex(idx); g.computeVertexNormals();
        const m = new THREE.Mesh(g, hedgeM); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; R.add(m);
      }
      // a clipped topiary ball on each gap end (a park gateway)
      for (const x of [GAP_X0 - 0.3, GAP_X1 + 0.3]) {
        const g = new THREE.SphereGeometry(0.34, 24, 16); g.translate(x, H.hedgeH + 0.27, H.hedgeZ);
        const m = new THREE.Mesh(g, rimM("spTopiary", { map: rep2(T.hedgeTex(), 2, 1), color: C("#6cb85a") }, 0.85, 0.35)); m.castShadow = m.receiveShadow = true; R.add(m);
      }
    }
    // ================================================== THE GRAVEL PATH (+ the side path through the gap along the lineup's diagonal)
    {
      const gm = hm("spGravel", { map: rep2(T.gravelTex(), 1, 1), vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      const edgeM = hm("spEdge", { vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
      const ribbon = (pts: THREE.Vector2[], w: number, seed: number, col: string, mat: THREE.Material, y: number) => {
        const pos: number[] = [], uvs: number[] = [], idx: number[] = [];
        let s = 0;
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i], q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)], t = q.clone().sub(o).normalize(), n = new THREE.Vector2(-t.y, t.x);
          if (i) s += p.distanceTo(pts[i - 1]);
          for (const side of [-1, 1]) {
            const ww = (w / 2) * (1 + 0.05 * Math.sin(s * 3.1 + seed + side) + 0.03 * Math.sin(s * 7.7 - side * seed));
            const x = p.x + n.x * ww * side, z = p.y + n.y * ww * side;
            pos.push(x, groundH(x, z) + y, z); uvs.push(s / 2, (ww * side) / 2);
          }
        }
        for (let i = 0; i < pts.length - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals();
        near.add(g, mat, undefined, col);
      };
      const zc = (PATH_Z0 + PATH_Z1) / 2, pw = PATH_Z1 - PATH_Z0;
      const main: THREE.Vector2[] = []; for (let x = -40; x <= 48; x += 0.2) main.push(new THREE.Vector2(x, zc + 0.03 * Math.sin(x * 0.4)));
      ribbon(main, pw + 0.1, 1, "#9a8a64", edgeM, 0.006);
      ribbon(main, pw, 1, "#ffffff", gm, 0.01);
      const a = H.row(0), b = H.row(H.rowN - 1), dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz);
      const side: THREE.Vector2[] = []; for (let s = -14; s <= L - 0.6; s += 0.2) side.push(new THREE.Vector2(a[0] + (dx / L) * s, a[2] + (dz / L) * s));
      ribbon(side, 0.95, 4, "#9a8a64", edgeM, 0.005); ribbon(side, 0.85, 4, "#fff6ea", gm, 0.009);
    }
    // ================================================== THE TULIP STRIP at the hedge foot (off the gap)
    {
      const leafM = hm("spLeafV", { vertexColors: true });
      const soilM = hm("spSoil", { vertexColors: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
      const cupGeo = new THREE.LatheGeometry([[0.001, 0], [0.026, 0.008], [0.042, 0.035], [0.045, 0.07], [0.036, 0.1], [0.02, 0.092], [0.001, 0.08]].map(([a, b]) => new THREE.Vector2(a, b)), 9);
      const cupM = (c: string) => hm("spTulip" + c, { color: c, emissive: new THREE.Color(c).multiplyScalar(0.2) });
      const z0 = H.hedgeZ + H.hedgeD / 2 - 0.02, z1 = PATH_Z0 - 0.02;
      for (const [x0, x1] of [[H.hedgeX0 + 0.4, GAP_X0 - 0.7], [GAP_X1 + 0.7, H.hedgeX1 - 0.4]]) {
        const pts: THREE.Vector2[] = [];
        for (let i = 0; i <= 80; i++) { const u = i / 80, x = x0 + (x1 - x0) * u; pts.push(new THREE.Vector2(x, -(z0 - 0.01 * Math.sin(u * 53)))); }
        for (let i = 80; i >= 0; i--) { const u = i / 80, x = x0 + (x1 - x0) * u; pts.push(new THREE.Vector2(x, -(z1 + 0.02 * Math.sin(u * 71)))); }
        const sg = new THREE.ShapeGeometry(new THREE.Shape(pts)); sg.rotateX(-Math.PI / 2);
        near.add(sg, soilM, TRS(0, 0.007, 0), "#7a5238");
        const n = Math.round((x1 - x0) * 14), cols = ["#e8303a", "#ffd23a", "#ff7ab0", "#ff8a3a", "#fff4e8"];
        for (let i = 0; i < n; i++) {
          const x = x0 + 0.05 + (x1 - x0 - 0.1) * r(), z = z0 + 0.04 + (z1 - z0 - 0.08) * r(), h = 0.2 + 0.12 * r();
          if (r() < 0.25) continue;
          nearNC.add(new THREE.CylinderGeometry(0.008, 0.01, h, 4), leafM, TRS(x, h / 2, z, 0, (r() - 0.5) * 0.15), "#5a9a3a");
          for (let k = 0; k < 2; k++) near.add(new THREE.ConeGeometry(0.028, 0.16, 4), leafM, TRS(x, 0.08, z, r() * 6, 0.3 * (k ? 1 : -1)), "#4e9638");
          near.add(cupGeo, cupM(cols[Math.floor(r() * cols.length)]), TRS(x, h - 0.01, z, r() * 6, (r() - 0.5) * 0.2), "#ffffff");
        }
      }
    }
    // ================================================== PARK LAMPS (cast-iron posts, warm lit globes = a visible source) + benches + bins
    {
      const iron = hm("spIron", { color: C("#3a4458") }), globeM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.45, 0.85), fog: false });
      const woodM = hm("spBenchWood", { map: rep2(T.woodTex()), vertexColors: true });
      const fm = hm("spFlag", { map: T.flagTex(), polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
      const lamp = (x: number, z: number, h = 2.7) => {
        const top = new THREE.Vector3(x, h, z);
        if (inWatermark(W(x, h * 0.6, z), h * 0.55) || blocksSun(top, 0.4) || onHead(x, h * 0.6, z, 0.3)) return;
        near.lathe(iron, [[0.001, 0], [0.13, 0], [0.13, 0.06], [0.08, 0.12], [0.07, 0.5], [0.05, 0.56], [0.045, h - 0.3], [0.07, h - 0.26], [0.07, h - 0.22], [0.001, h - 0.22]], TRS(x, groundH(x, z) - 0.02, z), 14);
        near.lathe(iron, [[0.001, 0], [0.12, 0.0], [0.15, 0.03], [0.001, 0.06]], TRS(x, h + 0.2, z), 14);
        near.add(new THREE.ConeGeometry(0.03, 0.12, 8), iron, TRS(x, h + 0.31, z));
        const gl = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 14), globeM); gl.position.set(x, h + 0.04, z); gl.layers.set(NOINK); R.add(gl);
        for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + 0.4; near.rod(iron, V3(x, h - 0.2, z), V3(x + Math.cos(a) * 0.13, h + 0.2, z + Math.sin(a) * 0.13), 0.008, 5); }
        near.add(new THREE.CircleGeometry(0.34, 24), fm, TRS(x, groundH(x, z) + 0.012, z, 0, -Math.PI / 2), "#f0e8d8");
        ParkShell.LAMPS.push(W(x, h + 0.04, z));
      };
      for (const [x, z] of [[-3.3, -1.12], [3.6, -1.12], [GAP_X0 - 0.75, -1.12], [GAP_X1 + 1.6, -1.12], [-1.6, -6.5], [4.2, -6.8], [13.5, -5.5], [-6.5, -9.5], [1.6, -12]]) lamp(x, z);
      const bench = (x: number, z: number, yaw: number) => {
        if (inWatermark(W(x, 0.6, z), 1.1)) return;
        const M0 = TRS(x, groundH(x, z), z, yaw);
        for (let i = 0; i < 3; i++) near.add(new THREE.BoxGeometry(1.5, 0.035, 0.1), woodM, M0.clone().multiply(TRS(0, 0.45, -0.12 + i * 0.12)), "#d08a4a");
        for (let i = 0; i < 2; i++) near.add(new THREE.BoxGeometry(1.5, 0.1, 0.03), woodM, M0.clone().multiply(TRS(0, 0.62 + i * 0.14, -0.2, 0, -0.18)), "#d08a4a");
        for (const s of [-1, 1]) {
          near.add(new THREE.BoxGeometry(0.05, 0.45, 0.4), iron, M0.clone().multiply(TRS(s * 0.62, 0.225, -0.02)));
          near.add(new THREE.BoxGeometry(0.05, 0.4, 0.05), iron, M0.clone().multiply(TRS(s * 0.62, 0.66, -0.22, 0, -0.18)));
        }
      };
      bench(-1.8, -6.0, 0.1); bench(13.2, -2.6, -0.5); bench(5.2, -9.2, 0.2);
      const binM = hm("spBin", { color: C("#2e7a58") });
      for (const [x, z] of [[-2.7, -6.1], [12.5, -2.2]]) { if (inWatermark(W(x, 0.4, z), 0.5)) continue; near.cyl(binM, 0.22, 0.19, 0.7, 16, TRS(x, 0.35, z)); near.torus(iron, 0.22, 0.02, TRS(x, 0.7, z, 0, Math.PI / 2)); }
    }
    // ================================================== TREES + BUSHES (tested: watermark corner, the sun line, BEAN's head)
    {
      const veg = (b: Batch, k: VegKind, x: number, z: number, h: number, seed: number, q = 0) => {
        const rad = k === "bush" ? 0.85 * h : k === "tall" ? 0.24 * h : k === "fat" ? 0.46 * h : 0.4 * h, cy = k === "bush" ? 0.45 * h : 0.62 * h;
        const cen = new THREE.Vector3(x, groundH(x, z) - 0.15 + cy, z);
        // (far trees are small + hazy: no "hat" risk behind his head; only their crowns' tops must stay clear of the disc)
        const far = Math.hypot(x, z) > 15;
        if (spotD(x, z) < rad * 0.5 || inWatermark(W(x, cen.y, z), rad + 0.25) || blocksSun(cen, rad, far ? 2.2 : 4.5) || (!far && onHead(x, cen.y, z, rad))) return;
        if (Math.abs(z - H.hedgeZ) < rad * 0.6 + 0.5 && x > H.hedgeX0 - 1 && x < H.hedgeX1 + 1) return;
        addVeg(b, k, x, groundH(x, z) - 0.15, z, h, seed, q);
      };
      const NEAR: [VegKind, number, number, number][] = [
        ["round", -3.4, -6.2, 5.8], ["fat", 3.1, -8.4, 7.0], ["round", 0.6, -14, 6.5], ["tall", -5.6, -4.4, 6.4], ["round", 6.4, -6.0, 5.4],
        ["fat", 11.8, -7.4, 6.8], ["round", 15.5, -3.6, 6.0], ["tall", 14.2, -9.8, 7.4], ["round", -8.5, -8.2, 6.2], ["fat", 8.6, -12.5, 7.2],
        ["bush", -5.4, -2.6, 1.3], ["bush", 13.4, -1.0, 1.2], ["bush", 5.8, -3.2, 1.1], ["bush", -2.6, -3.4, 1.0], ["bush", 2.4, -4.1, 1.15],
        ["round", 18, -1, 6.4], ["fat", -11, -2.5, 6.8], ["round", 19.5, 4.5, 6.2], ["round", -10, 4, 6.0],
      ];
      NEAR.forEach(([k, x, z, h], i) => veg(vegNear, k, x, z, h, 601 + i));
      // the park's far edge: a dense LOW tree line (z -19..-27, 3.2-5 m) that reads above the hedge behind BEAN in the narrow park frames
      for (let i = 0; i < 70; i++) {
        const x = -14 + 34 * (i / 69) + (r() - 0.5) * 0.8, z = -19 - 8 * r();
        veg(vegFar, r() < 0.25 ? "fat" : "round", x, z, 3.2 + 1.8 * r(), 9100 + i, 1);
      }
      for (let i = 0; i < 80; i++) {
        const x = -60 + 130 * (i / 79) + (r() - 0.5) * 4, z = -22 - 10 * r() - 4 * Math.sin(i * 0.7);
        veg(vegFar, r() < 0.3 ? "tall" : r() < 0.5 ? "fat" : "round", x, z, 4.5 + 3.5 * r(), 9300 + i, 1);
      }
      for (let i = 0; i < 70; i++) {
        const b = THREE.MathUtils.degToRad(190 + 160 * (i / 69)) + (r() - 0.5) * 0.05, d = 55 + 35 * r(), x = 3 + Math.cos(b) * d, z = Math.sin(b) * d;
        veg(vegFar, r() < 0.35 ? "tall" : "round", x, z, 6 + 4 * r(), 9500 + i, 2);
      }
      vegNear.build(R, true); vegFar.build(R, false);
    }
    near.build(R, true); nearNC.build(R, false);
    // ================================================== BACKGROUND LIFE: a ROBIN hopping on the hedge top (screen-right of BEAN), a BUTTERFLY
    {
      const bm = (c: string) => hm("spBird" + c, { color: c });
      const b = new Bat();
      b.add(new THREE.SphereGeometry(0.055, 14, 10), bm("#8a6a5a"), TRS(0, 0.055, 0, 0, 0, 0, [1.15, 1, 0.95]));
      b.add(new THREE.SphereGeometry(0.04, 12, 8), bm("#ff6a3a"), TRS(0.03, 0.05, 0, 0, 0, 0, [0.8, 1, 0.9]));
      b.add(new THREE.SphereGeometry(0.036, 12, 8), bm("#8a6a5a"), TRS(0.05, 0.11, 0));
      b.add(new THREE.ConeGeometry(0.011, 0.03, 6), bm("#ffb02a"), TRS(0.09, 0.11, 0, 0, 0, -Math.PI / 2));
      b.add(new THREE.BoxGeometry(0.06, 0.012, 0.04), bm("#6a4a3a"), TRS(-0.075, 0.075, 0, 0, 0, 0.5));
      for (const s of [-1, 1]) b.add(new THREE.SphereGeometry(0.008, 8, 6), bm("#1a1218"), TRS(0.068, 0.122, s * 0.024));
      b.build(this.robin, true); R.add(this.robin);
      const wingTex = ctex("spButterfly", 128, 128, (g) => {
        g.clearRect(0, 0, 128, 128); g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 7;
        g.fillStyle = "#ff8a2a"; g.beginPath(); g.moveTo(4, 64); g.bezierCurveTo(30, 0, 110, -4, 120, 40); g.bezierCurveTo(124, 62, 90, 66, 70, 66); g.bezierCurveTo(100, 76, 112, 118, 80, 122); g.bezierCurveTo(50, 124, 20, 96, 4, 64); g.fill(); g.stroke();
        g.fillStyle = "#ffe07a"; for (const [x, y, s] of [[88, 30, 12], [70, 98, 9], [104, 46, 7]]) { g.beginPath(); g.arc(x, y, s, 0, Math.PI * 2); g.fill(); }
      });
      const wm = new THREE.MeshBasicMaterial({ map: wingTex, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, fog: false });
      const g = new THREE.Group(), wg = new THREE.PlaneGeometry(0.07, 0.07).rotateX(-Math.PI / 2).translate(0.035, 0, 0);
      const wl = new THREE.Mesh(wg, wm), wr = new THREE.Mesh(wg, wm); wr.scale.x = -1;
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.005, 0.03, 3, 6).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: INK }));
      for (const m of [wl, wr, body]) { m.layers.set(NOINK); g.add(m); }
      R.add(g); this.fly = { g, wl, wr };
    }
    // ================================================== CLOUDS (painted gold billboards, NOINK): low on the horizon, clear of the sun + the corner
    {
      const SP: [number, number, number][] = [[238, 3.6, 520], [256, 4.2, 440], [300, 3.4, 600], [314, 5.6, 520], [330, 3.0, 640], [250, 10.5, 380], [305, 12.5, 460], [228, 7.0, 500], [262, 16, 420], [296, 19, 380]];
      SP.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 2200;
        if (Math.abs(bd - SUN_BEARING.park) < 9 && Math.abs(el - SUN_EL.park) < 8) return;
        const p = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, Math.sin(e) * d + 0.12 * w, Math.sin(b) * Math.cos(e) * d);
        if (inWatermark(p, w * 0.5)) return;
        const mat = new THREE.MeshBasicMaterial({ map: cloudHD(61 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false });
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), mat);
        m.position.copy(p); m.lookAt(0, p.y, 0); m.scale.set(i % 2 ? -w : w, w, 1);
        m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m);
      });
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, f: number) {
    // THE ROBIN on the hedge top, screen-right of BEAN: hop-hop right, a peck, hop back (one cycle = 2 loop periods: cyc(f, 1/2))
    {
      const u = cyc(f, 0.5), hops = [0.08, 0.16, 0.24, 0.58, 0.66, 0.74], step = 0.13;
      let x = 1.75, hop = 0;
      for (let i = 0; i < hops.length; i++) { const q = (u - hops[i]) / 0.04; x += (i < 3 ? 1 : -1) * step * smooth(q); if (q > 0 && q < 1) hop = Math.sin(q * Math.PI) * 0.06; }
      const peck = u > 0.36 && u < 0.46 ? Math.sin(((u - 0.36) / 0.1) * Math.PI * 2) * 0.5 + 0.5 : 0;
      this.robin.position.set(x, H.hedgeH - 0.03 + hop, H.hedgeZ + 0.05);
      this.robin.rotation.set(0, u < 0.5 ? -0.5 : Math.PI + 0.5, -0.5 * peck);
    }
    // THE BUTTERFLY loops over the tulip strip screen-left of BEAN (path = 2 loop periods, wings fast; identical at 0 and 984)
    {
      const a = cyc(f, 0.5) * Math.PI * 2, F = this.fly;
      const x = -1.25 + 0.45 * Math.sin(a), y = 0.55 + 0.14 * Math.sin(2 * a + 1) + 0.04 * cycSin(f, 4), z = H.hedgeZ + 0.55 + 0.2 * Math.cos(a);
      F.g.position.set(x, y, z); F.g.rotation.set(0, Math.atan2(0.45 * Math.cos(a), -0.2 * Math.sin(a)), 0);
      const flap = 0.15 + 1.0 * (0.5 + 0.5 * cycSin(f, 8));
      F.wl.rotation.set(0, 0, flap); F.wr.rotation.set(0, 0, -flap);
    }
  }
}
