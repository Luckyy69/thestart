// OWNER: agent a (sets). THE PROMENADE (local to PROM; shots 1, 2, 4, look "golden" = THE LOOP). World-lit (bridge two-tone: the look's lit /
// shade colours + the world sun's shadow map), so cast, props and set agree.
//   THE PAVING: warm sandstone flags (pavingTex) x -40..40, from the railing's coping to far behind the lens; a lighter coping kerb along
//     the sea edge.
//   THE RAILING (RAIL_Z, RAIL_H): mint-green painted iron: round posts every 1 m at x = k + 0.5 (no post right behind BEAN), ball finials,
//     a rounded top rail + a mid rail + a kick rail, a little iron RING scroll in every bay (backlit rims from the low sun).
//   THE SEA WALL: sandstone blocks dropping from the coping to the golden SAND (BEACH_Y), which slopes gently into THE SEA (SEA_Y; surf foam
//     at the water's edge, breathing on the loop clock), turquoise near -> deep blue out to the horizon (sparkles are lightfx's).
//   BEACH HUTS: a row of striped huts (coral / mint / butter + white boards) on the sand below the wall, never behind BEAN (|x| > 2).
//   LAMP POSTS (PROM_LAMPS, PROM_LAMP_H): white, a round cream lantern (unlit); BUNTING strung from each lamp top OUTWARD (never across the
//     hook band / behind BEAN's head; pennants in the watermark corner are dropped), fluttering on the loop clock.
//   FAR: a hazy lilac headland with a little striped LIGHTHOUSE off to the right of shot 1's view (bearing > 270: never behind the low sun at
//     238), golden sky clouds low on the horizon (never near the sun or in the watermark corner), gulls circling (loop-safe), a sailboat.
//   THE NIGHT (shot 2 only, "dark" 334-344, dayAt.night): the UPPER sky deepens to a navy dusk + tiny stars twinkle in (the low sun band +
//     the sun disc stay golden: the clock's wedge is the joke, the world just dips with him); it holds through THE PAUSE. Never in 1 / 4.
// THE LOOP: every idle is a pure function of cyc(f) (equal at 0 and 709).
import * as THREE from "three";
import { PROM, BL_PAL, PROM_SUN_EL, cyc, cycSin, smooth, dayAt, FPS } from "./story";
import { PROMD, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, rimMat, rep2, vn } from "./sets_mat";
import { cloudHD, CLOUD_GOLD, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import * as T from "./sets_bltex";

const H = PROMD;
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(PROM[0] + x, PROM[1] + y, PROM[2] + z);
/** the promenade's x extent (runs out of every frame both ways) */
export const PROM_XA = -40, PROM_XB = 40;
/** the coping edge (sea side of the paving) + the wall face */
const COPE_Z = H.railZ - 0.2, WALL_Z = COPE_Z - 0.04;
/** the sand: a gentle slope from the wall foot into the sea (crosses the sea level at about SEA_Z0) */
const SAND_SLOPE = 0.027;
export const sandY = (z: number) => H.beachY + (z < WALL_Z ? SAND_SLOPE * (z - WALL_Z) : 0);
/** the sea level (the sand meets it near SEA_Z0) */
export const SEA_Y = sandY(H.seaZ0) + 0.012;
/** the surf front's rest position (z) + its loop-safe breathing reach */
const SURF_Z = H.seaZ0 + 0.35, SURF_REACH = 0.35;

type Gull = { g: THREE.Group; wl: THREE.Group; wr: THREE.Group; c: THREE.Vector3; R: number; laps: number; ph: number; dir: number };
type Pennant = { m: THREE.Mesh; ph: number };

export class PromShell {
  root = new THREE.Group();
  /** the lighthouse lamp (world) for lightfx's glow */
  static LIGHTHOUSE = new THREE.Vector3();
  private surf: THREE.Mesh;
  private gulls: Gull[] = [];
  private boat = new THREE.Group();
  private pennants: Pennant[] = [];
  private nightM: THREE.ShaderMaterial; private night: THREE.Mesh;
  private starsM: THREE.ShaderMaterial; private stars: THREE.Mesh;
  constructor() {
    const R = this.root, r = rng(6113);
    R.position.set(...PROM);
    const near = new Bat(), nearNC = new Bat();
    // ================================================== THE PAVING + the coping kerb
    {
      const pave = hm("blPaveM", { map: rep2(T.pavingTex(), 0.5, 0.5), color: C("#f2d2a6") });
      near.box(pave, PROM_XA, -0.3, COPE_Z + 0.12, PROM_XB, 0, 14);
      const cope = hm("blCopeM", { map: rep2(T.seaWallTex(), 0.5, 1), color: C("#f6dcb6") });
      near.rbox(cope, PROM_XB - PROM_XA, 0.1, 0.3, 0.035, TRS((PROM_XA + PROM_XB) / 2, 0.02, COPE_Z + 0.11), "#ffffff", 3);
    }
    // ================================================== THE SEA WALL (sandstone blocks down to the sand)
    {
      const wallM = hm("blSeaWallM", { map: rep2(T.seaWallTex(), 0.5, 1), color: C("#e8c49a") });
      near.box(wallM, PROM_XA, H.beachY - 0.4, WALL_Z, PROM_XB, -0.03, COPE_Z + 0.1);
      near.box(hm("blWallFoot", { color: C("#b89070") }), PROM_XA, H.beachY - 0.4, WALL_Z - 0.012, PROM_XB, H.beachY + 0.22, WALL_Z + 0.05);
    }
    // ================================================== THE RAILING (mint painted iron, backlit rims)
    {
      const railM = rimMat("blRailM", { color: C(BL_PAL.rail), rim: 1.25, trans: 0, rimCol: "#ffd090", shininess: 40, specular: "#2a4a40" });
      const z = H.railZ, hT = H.railH;
      for (let x = PROM_XA + 0.5; x < PROM_XB; x += 1) {
        near.cyl(railM, 0.024, 0.03, hT, 10, TRS(x, hT / 2, z));
        near.cyl(railM, 0.05, 0.06, 0.07, 12, TRS(x, 0.035, z));
        near.sph(railM, TRS(x, hT + 0.055, z, 0, 0, 0, 0.042), 12);
        near.cyl(railM, 0.03, 0.03, 0.02, 10, TRS(x, hT + 0.02, z));
        if (x + 1 < PROM_XB) {
          near.torus(railM, 0.12, 0.011, TRS(x + 0.5, 0.33, z), undefined, Math.PI * 2, 8);
          near.sph(railM, TRS(x + 0.5, 0.33, z, 0, 0, 0, 0.025), 8);
          near.torus(railM, 0.09, 0.009, TRS(x + 0.5, 0.775, z), undefined, Math.PI * 2, 8);
        }
      }
      near.rbox(railM, PROM_XB - PROM_XA, 0.05, 0.07, 0.022, TRS(0, hT, z));
      near.rbox(railM, PROM_XB - PROM_XA, 0.026, 0.026, 0.01, TRS(0, 0.55, z));
      near.rbox(railM, PROM_XB - PROM_XA, 0.026, 0.026, 0.01, TRS(0, 0.11, z));
    }
    // ================================================== THE LAMP POSTS (white, a round cream lantern)
    {
      const postM = rimMat("blLampM", { color: C(BL_PAL.lamp), rim: 1.1, trans: 0, rimCol: "#ffc890" });
      const glassM = hm("blLanternM", { color: C("#fff2c8"), emissive: C("#5a3a10") });
      for (const P of H.lamps) {
        const [x, , z] = P, h = H.lampH;
        near.lathe(postM, [[0, 0], [0.13, 0], [0.13, 0.08], [0.1, 0.12], [0.075, 0.3], [0.06, 0.36], [0.05, 0.6], [0.045, h - 0.35], [0.07, h - 0.3], [0, h - 0.28]], TRS(x, 0, z), 16);
        near.sph(glassM, TRS(x, h - 0.1, z, 0, 0, 0, [0.16, 0.19, 0.16]), 16);
        near.lathe(postM, [[0, 0.08], [0.2, 0], [0.17, -0.03], [0, -0.01]], TRS(x, h + 0.09, z), 16);
        near.sph(postM, TRS(x, h + 0.2, z, 0, 0, 0, 0.04), 10);
      }
    }
    // ================================================== THE SAND (one sloping grid) + pebbles
    {
      const xs: number[] = [], zs: number[] = [];
      for (let x = -60; x <= 60 + 1e-6; x += 1) xs.push(x);
      { let xr = 60, xl = -60, s = 1; while (xr < 600) { s = Math.min(60, s * 1.2); xr += s; xl -= s; xs.push(xr); xs.unshift(xl); } }
      for (let z = WALL_Z + 0.02; z >= -40; z -= 0.5) zs.push(z);
      const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2);
      const c = new THREE.Color(), wet = C("#c89a62"), base = C("#ffffff"), shade = C("#e0b888");
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const x = xs[i], z = zs[j], k = j * nx + i, y = sandY(z) + 0.05 * vn(x / 3, z / 3) * smooth((WALL_Z - 0.6 - z) / 2) * (1 - smooth((WALL_Z - 5 - z) / 2));
        pos.set([x, y, z], k * 3); uv.set([x / 2, -z / 2], k * 2);
        const n = vn(x / 2.3, z / 2.3) * 0.6 + vn(x / 7, z / 9) * 0.4;
        c.copy(base).multiplyScalar(0.92 + 0.12 * n);
        c.lerp(shade, 0.35 * (1 - smooth((WALL_Z - z) / 1.2)));
        c.lerp(wet, smooth((SURF_Z + 1.4 - z) / 1.6) * 0.8);
        col.set([c.r, c.g, c.b], k * 3);
      }
      const idx: number[] = [];
      for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, b, d, b, e, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, hm("blSandM", { map: rep2(T.sandTex()), vertexColors: true, color: C(BL_PAL.sand) }));
      m.receiveShadow = true; m.castShadow = false; R.add(m);
      const pebM = hm("blPebble", { vertexColors: true });
      for (let n = 0; n < 60; n++) {
        const x = (r() - 0.5) * 30, z = WALL_Z - 2.2 - r() * 4.5, s = 0.04 + 0.05 * r();
        nearNC.sph(pebM, TRS(x, sandY(z) + s * 0.3, z, r() * 3, 0, 0, [s * 1.3, s * 0.7, s]), 8, ["#c8b8a8", "#a89888", "#e8d8c8", "#b8a0a0"][n % 4]);
      }
    }
    // ================================================== THE SEA (tensor grid to the horizon: turquoise near, deep blue far)
    {
      const xs: number[] = [], zs: number[] = [];
      for (let x = -40; x <= 40 + 1e-6; x += 2) xs.push(x);
      { let xr = 40, xl = -40, s = 2; while (xr < 3000) { s = Math.min(300, s * 1.2); xr += s; xl -= s; xs.push(xr); xs.unshift(xl); } }
      { let z = H.seaZ0 + 1.5, s = 0.5; zs.push(z); while (z > -3200) { s = Math.min(320, s * 1.14); z -= s; zs.push(z); } }
      const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2);
      const cNear = C("#5ad0d8"), cMid = C(BL_PAL.sea), cFar = C("#3a74c4"), c = new THREE.Color();
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const x = xs[i], z = zs[j], k = j * nx + i, d = Math.hypot(x, z);
        pos.set([x, SEA_Y, z], k * 3); uv.set([x / 8, -z / 8], k * 2);
        c.copy(cNear).lerp(cMid, smooth((d - 14) / 20)).lerp(cFar, smooth((d - 50) / 200));
        c.multiplyScalar(1.15 * (0.95 + 0.1 * vn(x / 23, z / 31)));
        col.set([c.r, c.g, c.b], k * 3);
      }
      const idx: number[] = [];
      for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, b, d, b, e, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, hm("blSeaM", { map: rep2(T.seaTex()), vertexColors: true }));
      m.receiveShadow = true; R.add(m);
    }
    // ================================================== THE SURF (the foam band at the water's edge; breathes on the loop clock)
    {
      const tex = T.surfTex().clone(); tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping; tex.needsUpdate = true;
      const LEN = 4.5, NX = 200, ND = 18, pos: number[] = [], uv: number[] = [], idx: number[] = [];
      for (let j = 0; j <= ND; j++) for (let i = 0; i <= NX; i++) {
        const x = -70 + (140 * i) / NX, d = LEN * (j / ND), z = SURF_Z + 0.6 - d;
        pos.push(x, Math.max(SEA_Y, sandY(z)) + 0.02, z); uv.push(x / 6, 1 - d / LEN);
      }
      for (let j = 0; j < ND; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, d = a + NX + 1, e = d + 1; idx.push(a, b, d, b, e, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      this.surf = new THREE.Mesh(g, hm("blSurfM", { map: tex, transparent: true, depthWrite: false }));
      this.surf.receiveShadow = true; this.surf.renderOrder = 1; R.add(this.surf);
    }
    // ================================================== BEACH HUTS (on the sand below the wall; striped fronts facing the promenade)
    {
      const hutM = hm("blHutM", { map: rep2(T.hutTex(), 1, 1), vertexColors: true });
      const roofM = hm("blHutRoof", { vertexColors: true }), trimM = hm("blHutTrim", { color: C("#fbf6ee") }), doorM = hm("blHutDoor", { vertexColors: true });
      const cols = [BL_PAL.hutA, BL_PAL.hutB, BL_PAL.hutC], roofs = ["#e8606a", "#3a9a90", "#e8a030"];
      const z = WALL_Z - 2.4, y0 = sandY(WALL_Z - 2.4) + 0.02;
      const xsL = [-2.6, -4.1, -5.6, -7.1, -9.4, -10.9, -12.4], xsR = [2.6, 4.1, 5.6, 7.9, 9.4, 10.9, 13.2];
      [...xsL, ...xsR].forEach((x, i) => {
        const ci = i % 3, w = 1.15, d = 1.0, hh = 1.55, base = cols[ci];
        for (let b = 0; b < 4; b++) near.box(hutM, x - w / 2 + (b * w) / 4, y0, z - d, x - w / 2 + ((b + 1) * w) / 4, y0 + hh, z, b % 2 ? "#fff8ee" : base);
        // the gable roof: two slabs pitched from the ridge
        for (const s of [-1, 1]) {
          const half = w / 2 + 0.1, pitch = 0.6, cx = x + s * (half / 2) * Math.cos(pitch), cy = y0 + hh + 0.38 - (half / 2) * Math.sin(pitch);
          near.box(roofM, -half / 2, -0.03, -d / 2 - 0.08, half / 2, 0.03, d / 2 + 0.08, roofs[ci], TRS(cx, cy, z - d / 2, 0, 0, -s * pitch));
        }
        near.box(trimM, x - w / 2 - 0.02, y0 + hh - 0.04, z - 0.01, x + w / 2 + 0.02, y0 + hh + 0.02, z + 0.03);
        const tri = new THREE.BufferGeometry().setFromPoints([V3(x - w / 2, y0 + hh, z + 0.005), V3(x + w / 2, y0 + hh, z + 0.005), V3(x, y0 + hh + 0.36, z + 0.005)]); tri.computeVertexNormals();
        near.add(tri, trimM);
        near.box(doorM, x - 0.26, y0 + 0.08, z, x + 0.26, y0 + 1.2, z + 0.02, "#" + C(base).multiplyScalar(0.8).getHexString());
        near.cyl(trimM, 0.07, 0.07, 0.02, 14, TRS(x, y0 + hh + 0.14, z + 0.012, 0, Math.PI / 2));
      });
    }
    // ================================================== FAR: THE HEADLAND (hazy lilac ridges, self-lit) + THE LIGHTHOUSE (right of shot 1's view)
    {
      const ridge = (b0: number, b1: number, dist: number, hMax: number, seed: number, top: string, body: string, rim: string, ro: number) => {
        const N = 160, pos: number[] = [], cl: number[] = [], idx: number[] = [], ct = C(top), cb = C(body), cr = C(rim);
        for (let i = 0; i <= N; i++) {
          const u = i / N, b = THREE.MathUtils.degToRad(b0 + (b1 - b0) * u), d = dist * (1 + 0.04 * Math.sin(u * 7 + seed));
          const env = Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.25)), 0.55) * (u > 0.8 ? 1 - smooth((u - 0.8) / 0.2) * 0.85 : 1);
          const hh = hMax * env * (0.75 + 0.25 * vn(u * 9 + seed, seed)) + 0.6;
          const x = Math.cos(b) * d, z = Math.sin(b) * d;
          pos.push(x, SEA_Y + hh, z, x, SEA_Y + hh * 0.9, z, x, SEA_Y - 2, z);
          cl.push(cr.r, cr.g, cr.b, ct.r, ct.g, ct.b, cb.r, cb.g, cb.b);
        }
        for (let i = 0; i < N; i++) { const a = i * 3; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4, a + 1, a + 4, a + 2, a + 2, a + 4, a + 5); }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx);
        const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.renderOrder = ro; m.frustumCulled = false; R.add(m);
      };
      ridge(284, 330, 620, 30, 3, "#e8b4c4", "#d8a8c4", "#ffd2b0", -0.6);
      ridge(276, 312, 400, 16, 7, "#cc98b8", "#bc8cb0", "#ffc8a0", -0.5);
      const b = THREE.MathUtils.degToRad(279), d = 392, lx = Math.cos(b) * d, lz = Math.sin(b) * d, ly = SEA_Y + 3.4;
      const lh = new Bat(), red = new THREE.MeshBasicMaterial({ color: C("#e8858c"), fog: false }), wht = new THREE.MeshBasicMaterial({ color: C("#fbe8e4"), fog: false });
      for (let k = 0; k < 4; k++) lh.cyl(k % 2 ? wht : red, 1.05 - k * 0.1, 1.15 - k * 0.1, 1.7, 14, TRS(lx, ly + 0.85 + k * 1.7, lz));
      lh.cyl(new THREE.MeshBasicMaterial({ color: C("#5a4a6a"), fog: false }), 0.9, 0.9, 0.25, 14, TRS(lx, ly + 7.0, lz));
      lh.cyl(new THREE.MeshBasicMaterial({ color: C("#fff4c8"), fog: false }), 0.6, 0.6, 1.0, 14, TRS(lx, ly + 7.6, lz));
      lh.add(new THREE.ConeGeometry(0.85, 0.9, 14), red, TRS(lx, ly + 8.55, lz));
      for (const m of lh.build(R, false)) m.renderOrder = -0.4;
      PromShell.LIGHTHOUSE.copy(W(lx, ly + 7.6, lz));
    }
    // ================================================== THE SAILBOAT (far, left of the sun line in shot 2's view: drifting, cyc)
    {
      const hull = hm("blBoatHull", { color: C("#e84a4a") }), sail = hm("blBoatSail", { color: C("#fff8ee"), side: THREE.DoubleSide }), mast = hm("blBoatMast", { color: C("#6a4a3a") });
      const b = new Bat();
      b.add(new THREE.CylinderGeometry(0.9, 0.55, 3.6, 10, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(Math.PI), hull, TRS(0, 0.35, 0, 0, 0, 0, [1, 1, 0.6]));
      b.cyl(mast, 0.05, 0.06, 4.2, 6, TRS(0.1, 2.4, 0));
      const s1 = new THREE.BufferGeometry().setFromPoints([V3(0.15, 0.7, 0), V3(0.15, 4.3, 0), V3(1.7, 0.75, 0)]); s1.computeVertexNormals();
      const s2 = new THREE.BufferGeometry().setFromPoints([V3(0.05, 0.75, 0), V3(0.05, 3.7, 0), V3(-1.4, 0.8, 0)]); s2.computeVertexNormals();
      b.add(s1, sail); b.add(s2, sail);
      b.build(this.boat, false); R.add(this.boat);
    }
    // ================================================== GULLS (3D, inked; loop-safe circles + flap bursts; kept out of C1hook's hook band)
    {
      const white = hm("blGullW", { color: C("#fbfbf6") }), grey = hm("blGullG", { color: C("#b8bccc") }), tip = hm("blGullTip", { color: C("#2c2a34") }), beak = hm("blGullBeak", { color: C("#ffc23a") });
      const mk = (c: THREE.Vector3, Rr: number, laps: number, ph: number, dir: number, s: number) => {
        const g = new THREE.Group(), bb = new Bat();
        bb.sph(white, TRS(0, 0, 0, 0, 0, 0, [0.2, 0.075, 0.075]), 14);
        bb.sph(white, TRS(0.17, 0.035, 0, 0, 0, 0, 0.05), 10);
        bb.add(new THREE.ConeGeometry(0.016, 0.06, 6).rotateZ(-Math.PI / 2), beak, TRS(0.235, 0.03, 0));
        bb.add(new THREE.ConeGeometry(0.05, 0.12, 4).rotateZ(Math.PI / 2), white, TRS(-0.22, 0.0, 0, 0, Math.PI / 4, 0, [1, 1, 0.4]));
        bb.build(g, false);
        const wing = (side: number) => {
          const w = new THREE.Group(), wb = new Bat();
          wb.box(grey, -0.07, -0.008, 0, 0.07, 0.008, 0.26 * side);
          const o = new THREE.Group(); o.position.set(0, 0, 0.26 * side);
          const ob = new Bat(); ob.box(grey, -0.06, -0.007, 0, 0.05, 0.007, 0.18 * side); ob.box(tip, -0.05, -0.0075, 0.18 * side, 0.03, 0.0075, 0.26 * side); ob.build(o, false);
          wb.build(w, false); w.add(o); w.userData.outer = o; g.add(w); return w;
        };
        const wl = wing(1), wr = wing(-1);
        g.scale.setScalar(s); R.add(g);
        this.gulls.push({ g, wl, wr, c, R: Rr, laps, ph, dir });
      };
      mk(V3(-17, 4.6, -20), 4.0, 1, 0.1, 1, 2.0);
      mk(V3(13, 2.0, -32), 4.0, 1, 0.55, -1, 2.0);
      mk(V3(-9, 6.5, -48), 6.0, 2, 0.3, 1, 2.4);
    }
    // ================================================== SKY CLOUDS (painted golden billboards low on the horizon)
    {
      const SP: [number, number, number][] = [[214, 2.4, 520], [222, 4.6, 380], [256, 3.0, 420], [266, 1.8, 380], [290, 2.6, 520], [305, 4.4, 460], [322, 2.0, 600], [292, 12.5, 360], [212, 10.5, 300], [318, 10.5, 420], [250, 13, 320]];
      SP.forEach(([bd, el, w], i) => {
        if (Math.abs(bd - H.sunBearing) < 13 && Math.abs(el - PROM_SUN_EL) < 10) return;
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 2200;
        const p = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(b) * Math.cos(e) * d);
        if (inWatermarkOf([1, 2, 4], W(p.x, p.y, p.z), w * 0.55)) return;
        const mat = new THREE.MeshBasicMaterial({ map: cloudHD(51 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false });
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), mat);
        m.position.copy(p); m.lookAt(0, p.y, 0); m.scale.set(i % 2 ? -w : w, w * 0.8, 1);
        m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = -0.5; R.add(m);
      });
    }
    near.build(R, true); nearNC.build(R, false);
    // ================================================== BUNTING (from each lamp top OUTWARD; flutter on the loop clock)
    {
      const tri = new THREE.BufferGeometry().setFromPoints([V3(-0.11, 0, 0), V3(0.11, 0, 0), V3(0, -0.24, 0)]); tri.computeVertexNormals();
      const cols = [BL_PAL.bunting, "#ffd23a", "#4ac8e8", "#ffffff", "#7ad870"];
      const mats = cols.map((c, i) => hm("blBunt" + i, { color: C(c), side: THREE.DoubleSide }));
      const cordM = hm("blCord", { color: C("#fff4e0") }), cord = new Bat();
      for (const [P, dir] of [[H.lamps[0], -1], [H.lamps[1], 1]] as [readonly number[], number][]) {
        const x0 = P[0], z0 = P[2], y0 = H.lampH - 0.3, L = 5.5, n = 16, x1 = x0 + dir * L, sag = 0.45;
        const at = (u: number) => V3(x0 + (x1 - x0) * u, y0 - sag * 4 * u * (1 - u) - 0.25 * u, z0 + 0.4 * u);
        const pts: THREE.Vector3[] = []; for (let k = 0; k <= 24; k++) pts.push(at(k / 24));
        cord.tube(cordM, pts, 0.006, 48, undefined, 5);
        for (let k = 1; k < n; k++) {
          const p = at(k / n);
          if (inWatermarkOf([1, 2, 4], W(p.x, p.y - 0.12, p.z), 0.2)) continue;
          const m = new THREE.Mesh(tri, mats[k % cols.length]); m.position.copy(p); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
          R.add(m); this.pennants.push({ m, ph: r() });
        }
      }
      cord.build(R, false);
    }
    // ================================================== THE NIGHT (shot 2: the upper sky deepens + stars; NOINK, behind everything but the sky)
    {
      this.nightM = new THREE.ShaderMaterial({
        uniforms: { uK: { value: 0 } },
        vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform float uK; varying vec3 vD;
          void main(){ float el = degrees(asin(clamp(vD.y, -1.0, 1.0)));
            float a = smoothstep(8.0, 30.0, el) * 0.82 + smoothstep(30.0, 70.0, el) * 0.15;
            vec3 c = mix(vec3(0.20, 0.22, 0.52), vec3(0.08, 0.10, 0.32), smoothstep(14.0, 50.0, el));
            gl_FragColor = vec4(c, a * uK); }`,
        transparent: true, depthWrite: false, side: THREE.BackSide, fog: false,
      });
      this.night = new THREE.Mesh(new THREE.SphereGeometry(1000, 48, 24), this.nightM);
      this.night.renderOrder = -0.95; this.night.layers.set(NOINK); this.night.frustumCulled = false; R.add(this.night);
      const N = 60, q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry();
      g.index = q.index; g.setAttribute("position", q.getAttribute("position")); g.setAttribute("uv", q.getAttribute("uv"));
      const P: number[] = [], S: number[] = [], rs = rng(887);
      let tries = 0;
      while (P.length / 3 < N && tries++ < 4000) {
        const bdd = 204 + 58 * rs(), eld = 10.5 + 20 * Math.pow(rs(), 0.9), bd = THREE.MathUtils.degToRad(bdd), el = THREE.MathUtils.degToRad(eld), d = 990;
        const p = new THREE.Vector3(Math.cos(bd) * Math.cos(el) * d, Math.sin(el) * d, Math.sin(bd) * Math.cos(el) * d);
        const s0 = 0.5 + rs() * (rs() < 0.15 ? 1.6 : 0.8), s1 = rs(), s2 = 1 + 2 * rs();
        if (Math.abs(bdd - H.sunBearing) < 9 && eld < 15) continue;
        if (inWatermarkOf([2], W(p.x, p.y, p.z).add(W(2, 1.4, 3.1)), 40)) continue;
        P.push(p.x, p.y, p.z); S.push(s0, s1, s2);
      }
      g.setAttribute("iP", new THREE.InstancedBufferAttribute(new Float32Array(P), 3)); g.setAttribute("iS", new THREE.InstancedBufferAttribute(new Float32Array(S), 3));
      g.instanceCount = P.length / 3;
      this.starsM = new THREE.ShaderMaterial({
        uniforms: { uK: { value: 0 }, uT: { value: 0 }, uMap: { value: T.starTex() } },
        vertexShader: `attribute vec3 iP; attribute vec3 iS; uniform float uT; varying vec2 vUv; varying float vA;
          void main(){ vec3 c = (modelMatrix * vec4(iP, 1.0)).xyz; vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
            float tw = 0.65 + 0.35 * sin(uT * iS.z + iS.y * 6.2832); float s = 10.0 * iS.x * (0.85 + 0.25 * tw);
            vUv = uv; vA = tw; gl_Position = projectionMatrix * viewMatrix * vec4(c + (right * position.x + up * position.y) * s, 1.0); }`,
        fragmentShader: `uniform sampler2D uMap; uniform float uK; varying vec2 vUv; varying float vA; void main(){ vec4 t = texture2D(uMap, vUv); gl_FragColor = vec4(vec3(1.0, 0.97, 0.86) * t.a * vA * uK, 1.0); }`,
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      });
      this.stars = new THREE.Mesh(g, this.starsM);
      this.stars.renderOrder = -0.9; this.stars.layers.set(NOINK); this.stars.frustumCulled = false; R.add(this.stars);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam?: THREE.Camera) {
    // THE SURF breathes up + down the sand (loop-safe)
    this.surf.position.set(0, 0, SURF_REACH * cycSin(f, 1, 0.1));
    // gulls: loop-safe circles (whole laps per loop) + flap bursts
    for (const G of this.gulls) {
      const a = (cyc(f, G.laps / 8) + G.ph) * Math.PI * 2 * G.dir;
      // (QA B12) shots 1 + 4 (the loop pair: same offset, seamless) slide the gulls 8 m screen-left along x so none sits on BEAN's hair tuft
      const x = G.c.x + (id === 2 ? 0 : -8) + Math.cos(a) * G.R, z = G.c.z + Math.sin(a) * G.R * 0.55, y = G.c.y + 0.25 * cycSin(f, 1, G.ph);
      G.g.position.set(x, y, z);
      const vx = -Math.sin(a) * G.dir, vz = Math.cos(a) * 0.55 * G.dir;
      G.g.rotation.set(0, Math.atan2(-vz, vx), -0.25 * G.dir, "YXZ");
      const burst = smooth((cycSin(f, 1, G.ph) - 0.2) / 0.5), flap = burst * Math.sin(Math.PI * 2 * cyc(f, 5)) * 0.65 + 0.12;
      G.wl.rotation.x = -flap; G.wr.rotation.x = flap;
      (G.wl.userData.outer as THREE.Object3D).rotation.x = -flap * 0.6; (G.wr.userData.outer as THREE.Object3D).rotation.x = flap * 0.6;
    }
    // the sailboat: a slow loop-safe drift + bob
    this.boat.position.set(-62 + 3 * cycSin(f, 1 / 8), SEA_Y + 0.05 * cycSin(f, 2, 0.3), -95);
    this.boat.rotation.set(0.04 * cycSin(f, 2, 0.1), 0.4, 0.05 * cycSin(f, 3, 0.6));
    // the bunting flutters (loop-safe, small)
    for (const p of this.pennants) p.m.rotation.set(0.28 * cycSin(f, 2, p.ph) + 0.12, 0.15 * cycSin(f, 3, p.ph * 1.7), 0);
    // THE NIGHT (shot 2 only): centred on the lens
    const nk = id === 2 ? dayAt(id, t).night : 0;
    this.night.visible = this.stars.visible = nk > 0.002;
    this.nightM.uniforms.uK.value = nk;
    this.starsM.uniforms.uK.value = smooth((nk - 0.25) / 0.75);
    this.starsM.uniforms.uT.value = (f / FPS) * 2.2;
    if (cam) { const p = cam.position.clone().sub(W(0, 0, 0)); this.night.position.copy(p); this.stars.position.copy(p); }
  }
}
