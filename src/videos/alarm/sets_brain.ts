// OWNER: agent a (sets). THE BRAIN NIGHT SHIFT (local to BRAIN; shots 2 + 4: looks "night" -> "dawn" 373-381, "dry"). A ROUND, COSY
// cartoon NIGHT-SHIFT CONTROL ROOM inside BEAN's skull, lit by the WORLD rig (two-tone + the shadow map: the low sun BRAIN_SUN 272 / 6 sits
// BEHIND the back wall and only shines in through the two EYE WINDOWS) + lightfx (the dial / tank / lamp glows, THE TURN's feathered beams).
//   SHELL: soft QUILTED teal-navy wall panels (pillow puffs per 0.6 m panel, a brass button at every crossing: cute, never anatomical, no
//     brain folds, no veins) up to BR_WALL_TOP, then a ribbed DOME (cream-lilac, brass ribs) peaking at BR_DOME_TOP; warm honey floor boards
//     + a big round rug; baked blue AO; the front wall behind every camera + an outer shell (closed: never a floating box set).
//   THE TWO ROUND EYE WINDOWS (back wall, EYE_WIN_C / EYE_WIN_D): smooth pink plates round them, a deep tunnel through the thick wall (the
//     eyelid blinds roll in it: body), a BRASS RIM with rivets (kept under HORMONE_PIPE's top run); OUTSIDE: the town's rooftops under the
//     sky: "night" deep blue + stars (until 373, the blinds shut over it), "dawn" golden + THE SUN DISC in the RIGHT window (painted:
//     BRAIN_SUN_P, on the line from C2window's lens through the right window), "dry" a washed glary sky.
//   FITTINGS: brass pipe BRACKETS along HORMONE_PIPE's wall runs (body draws the glass pipe), a cosy FLOOR LAMP (LAMP_C: the night practical,
//     lightfx glows it; off in "dry").
// Keep plain: the dial + plaque, the tank, the wall clock, the WAKE gauge, the status pole, the worker's spots + the armchair. The watermark
// corner (inWatermarkOf [2, 4]) = plain wall / dome.
import * as THREE from "three";
import { BRAIN, camAt } from "./story";
import { BRAIND, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts, ellPts, funnel } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { rugTex } from "./sets_ghkit";
import { NOINK } from "../bridge/ink";
import { surf, ellRing, cornerGuard } from "./sets_alkit";
import * as T from "./sets_altex";

const H = BRAIND;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, WT = H.wallT;
/** the walls rise straight to BR_WALL_TOP (above the eye windows + the pipe's top run), then the dome vaults up to BR_DOME_TOP */
export const BR_WALL_TOP = 3.22, BR_DOME_TOP = 3.95;
const WALL_TOP = BR_WALL_TOP, PEAK = BR_DOME_TOP;
const TH = 0.3;                               // the back wall's thickness (the eye-window tunnels)
const PQ = 0.6;                               // the quilt panel pitch (m)
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([2, 4], W(x, y, z), rad, true);
const XC = (X0 + X1) / 2, ZC = (BZ + FZ) / 2, HX = (X1 - X0) / 2, HZ = (FZ - BZ) / 2;
/** the dome's height at (x, z): a squircle vault, vertical where it meets the walls */
export const brainDomeY = (x: number, z: number) => {
  const ax = Math.abs(x - XC) / HX, az = Math.abs(z - ZC) / HZ, q = Math.min(1, Math.pow(ax ** 4 + az ** 4, 0.25));
  return WALL_TOP + (PEAK - WALL_TOP) * Math.pow(Math.max(0, 1 - q ** 4), 0.25);
};
/** THE COSY FLOOR LAMP (local): the shade centre (the night practical) */
export const LAMP_C: [number, number, number] = [0.6, 1.42, -1.72];
const SKY_Z = BZ - 7, TOWN_Z = BZ - 3, SKY_Y = 7.3, TOWN_Y = 3.45;
/** THE VISIBLE SUN (local; dawn + dry): on the line from C2window's lens (at THE TURN) through the RIGHT eye window, in front of the sky card */
const SUN_CAM = (() => { const c = camAt(2, 380).pos; return V3(c[0] - BRAIN[0], c[1] - BRAIN[1], c[2] - BRAIN[2]); })();
const SUN_WIN = V3(H.eyeWin[1][0] + 0.1, H.eyeWin[1][1] + 0.2, BZ);   // (cam pass) aimed higher: the C2window lens is higher + farther back now, the old aim hid the disc behind the town
export const BRAIN_SUN_D = (SUN_CAM.z - (SKY_Z + 0.4)) / Math.max(0.2, (SUN_CAM.z - SUN_WIN.z) / SUN_WIN.distanceTo(SUN_CAM));
export const BRAIN_SUN_P = SUN_WIN.clone().sub(SUN_CAM).normalize().multiplyScalar(BRAIN_SUN_D).add(SUN_CAM);
export const BRAIN_SUN_CAM = SUN_CAM;
const AO = C("#1a2058"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.4, 0.45); add(p.x - X0, 0.6, 0.42); add(X1 - p.x, 0.6, 0.42); add(p.z - BZ, 0.5, 0.3); add(FZ - p.z);
  if (p.y > WALL_TOP - 0.4) k = 1 - (1 - k) * (1 - 0.2 * Math.min(1, (p.y - WALL_TOP + 0.4) / 0.9));
  return WHITE.clone().lerp(AO, Math.min(0.66, k * 0.85));
};
/** a quilted pillow puff (0..1) for panel-local coords */
const puff = (a: number, b: number) => { const fa = a - Math.floor(a), fb = b - Math.floor(b); return Math.sin(Math.PI * fa) * Math.sin(Math.PI * fb); };
const flipIdx = (g: THREE.BufferGeometry) => { const ix = g.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, fl: number[] = []; for (let i = 0; i < a.length; i += 3) fl.push(a[i], a[i + 2], a[i + 1]); g.setIndex(fl); g.computeVertexNormals(); } return g; };

export class BrainShell {
  root = new THREE.Group();
  private outNight = new THREE.Group(); private outDawn = new THREE.Group(); private dawnSky: THREE.Mesh; private glareSky: THREE.Mesh;
  private lampBulb: THREE.Mesh; private lampMat: THREE.MeshBasicMaterial; private shadeMat: THREE.MeshLambertMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...BRAIN);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const qtex = T.navyQuiltTex();
    const quilt = (key: string, p: number, u0: number) => {
      const map = rep2(qtex, 1 / p, 1 / PQ); map.offset.set(-u0 / p, 0);
      return hm("albQuilt" + key, { map, vertexColors: true });
    };
    const mFloor = hm("albFloor", { map: rep2(T.honeyBoardTex(), 1, 1), vertexColors: true });
    const mDome = hm("albDome", { vertexColors: true }), mShell = hm("albShell", { vertexColors: true });
    const mPlateE = cornerGuard(hm("albPlateE", { vertexColors: true, side: THREE.DoubleSide }), 0.45);
    const mTun = cornerGuard(hm("albTunnel", { vertexColors: true, side: THREE.DoubleSide }), 0.7), mBrass = hp("albBrass", { vertexColors: true, shininess: 70 });
    const mWood = hm("albWood", { vertexColors: true }), mPaint = hm("albPaint", { vertexColors: true }), mCloth = hm("albShade", { vertexColors: true, side: THREE.DoubleSide, emissive: C("#000000") }) as THREE.MeshLambertMaterial;
    this.shadeMat = mCloth;
    // ================================================== SHELL: floor + quilted walls
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    const qwall = (key: string, o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      const n = Math.max(1, Math.round((u1 - u0) / PQ)), p = (u1 - u0) / n, A = 0.045;
      const disp = (u: number, v: number) => A * puff((u - u0) / p, v / PQ) * (v < WALL_TOP ? 1 : 0);
      B.add(surf(o, U, Y, u0, u1, 0, WALL_TOP, holes, 0.075, ao, disp), quilt(key, p, u0));
    };
    const [PA, PB] = H.eyeWin, pr = H.eyeWinD / 2, pw = pr + 0.12;
    const plates: [number, number, number, number][] = [PA, PB].map((c) => [c[0] - pw, c[0] + pw, c[1] - pr - 0.14, WALL_TOP]);
    qwall("B", V(0, 0, BZ), X, X0, X1, plates);
    qwall("L", V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    qwall("R", V(X1, 0, 0), Z, BZ, FZ);
    qwall("F", V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // a brass skirting round the room (a warm line that reads the room's shape)
    for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ], [X0, X1, FZ - 0.05, FZ]]) B.box(mBrass, a0, 0, b0, a1, 0.08, b1, "#c8962e");
    // the eye plates (round holes) + gold edges, the tunnels, the brass rims + rivets (kept below the pipe's top run)
    const holes = [PA, PB].map((c) => ellPts(c[0], c[1], pr, pr, 64));
    plates.forEach((Pp, i) => {
      const cHex = "#" + ao(V((Pp[0] + Pp[1]) / 2, (Pp[2] + Pp[3]) / 2, BZ)).multiply(C("#f0c0d0")).getHexString();
      B.add(shapeWall(rectPts(Pp[0], Pp[1], Pp[2], Pp[3]), [holes[i]], (u, v) => V(u, v, BZ)), mPlateE, undefined, cHex);
      const f = 0.05, d = 0.03, fc = "#c8962e";
      B.box(mBrass, Pp[0], Pp[2] - f / 2, BZ, Pp[1], Pp[2] + f / 2, BZ + d, fc);
      for (const u of [Pp[0], Pp[1]]) B.box(mBrass, u - f / 2, Pp[2], BZ, u + f / 2, Pp[3], BZ + d, fc);
    });
    B.add(flipIdx(shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, PEAK + 0.3), holes, (u, v) => V(u, v, BZ - TH))), mShell, undefined, "#1a2440");
    [PA, PB].forEach((c) => {
      const a = ellPts(c[0], c[1], pr, pr, 64);
      B.add(funnel(a, a, 0, -TH, (u, v, d) => V(u, v, BZ + d)), mTun, undefined, "#e8b0c8");
      B.add(ellRing(pr + 0.045, pr + 0.045, 0.06, 96, 16), mBrass, TRS(c[0], c[1], BZ + 0.012), "#e8b440");
      B.add(ellRing(pr + 0.02, pr + 0.02, 0.03, 96, 10), mBrass, TRS(c[0], c[1], BZ - TH + 0.02), "#c8902a");
      for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; B.sph(mBrass, TRS(c[0] + Math.cos(an) * (pr + 0.045), c[1] + Math.sin(an) * (pr + 0.045), BZ + 0.065, 0, 0, 0, [0.02, 0.02, 0.016]), 10, "#f0c860"); }
    });
    // the outer shell (left, right, front, floor slab, roof slab: closed for the sun's shadow map; the back one is the holed face above)
    const sh = "#1a2440";
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, PEAK + 0.3, FZ + WT, sh); B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, PEAK + 0.3, FZ + WT, sh);
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, PEAK + 0.3, FZ + WT, sh); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.003, FZ + WT, sh);
    B.box(mShell, X0 - WT, PEAK + 0.06, BZ - TH, X1 + WT, PEAK + 0.3, FZ + WT, sh);
    // ================================================== THE DOME (a fine grid following brainDomeY) + its brass ribs
    {
      const st = 0.08, nx = Math.round((X1 - X0) / st), nz = Math.round((FZ - BZ) / st), pos: number[] = [], cl: number[] = [], idx: number[] = [];
      const p = new THREE.Vector3();
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = X0 + ((X1 - X0) * i) / nx, z = BZ + ((FZ - BZ) * j) / nz;
        p.set(x, brainDomeY(x, z), z); pos.push(p.x, p.y, p.z);
        const c = ao(p).multiply(C("#b8b0e0")); cl.push(c.r, c.g, c.b);
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 2, e = a + nx + 1; idx.push(a, c, e, a, b, c); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.setIndex(idx); g.computeVertexNormals();
      B.add(g, mDome);
      const rib = (pts: THREE.Vector3[]) => { if (pts.length > 2) B.tube(mBrass, pts, 0.03, pts.length * 2, "#c8962e", 8); };
      for (const z of [-0.6, 1.3, 3.2]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const x = X0 + 0.03 + ((X1 - X0 - 0.06) * i) / 40; pts.push(V(x, brainDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const x of [-1.2, 0, 1.2]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 50; i++) { const z = BZ + 0.03 + ((FZ - BZ - 0.06) * i) / 50; pts.push(V(x, brainDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X1, FZ - 0.05, FZ], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ]]) B.box(mBrass, a0, WALL_TOP - 0.05, b0, a1, WALL_TOP, b1, "#c8962e");
    }
    // ================================================== THE ROUND RUG (centre of the room)
    {
      const rug = new THREE.Mesh(new THREE.CircleGeometry(1.25, 64), hm("albRug", { map: rugTex("albRug", [[512, "#ffd23a"], [470, "#d84a5a"], [400, "#f08aa0"], [300, "#d84a5a"], [240, "#fff0d8"], [120, "#2a8a9a"]], [430, "#fff0d8", 28]), transparent: true, alphaTest: 0.5 }));
      rug.rotation.x = -Math.PI / 2; rug.position.set(0.15, 0.006, 0.6); rug.scale.set(1.3, 1, 1); rug.receiveShadow = true; rug.frustumCulled = false; R.add(rug);
    }
    // ================================================== FITTINGS: pipe brackets (HORMONE_PIPE's wall runs), the floor lamp
    {
      const P = H.pipe, r = H.pipeR;
      for (let i = 0; i + 1 < P.length; i++) {
        const a = V(...P[i]), b = V(...P[i + 1]), L = a.distanceTo(b), d = b.clone().sub(a).normalize();
        if (Math.abs(a.z - b.z) > 1e-3 || a.z - BZ > 0.4) continue;                                  // wall runs only (constant z near the back wall)
        const n = Math.max(1, Math.floor(L / 0.6));
        for (let k = 0; k < n; k++) {
          const p = a.clone().addScaledVector(d, (L * (k + 0.5)) / n);
          if (corner(p.x, p.y, p.z, 0.12)) continue;
          B.rod(mBrass, V(p.x, p.y, BZ + 0.004), V(p.x, p.y, p.z - r - 0.004), 0.014, 8, "#c8902a");
          B.cyl(mBrass, 0.04, 0.04, 0.016, 16, TRS(p.x, p.y, BZ + 0.008, 0, Math.PI / 2), "#d8a83a");
          const ring = new THREE.TorusGeometry(r + 0.012, 0.012, 8, 24);
          B.add(ring, mBrass, new THREE.Matrix4().compose(p, new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), d), V(1, 1, 1)), "#e8b440");
        }
      }
      // THE COSY FLOOR LAMP: a round weighted base, a brass stem, a warm fabric drum shade (bulb glow = lightfx)
      const [lx, ly, lz] = LAMP_C;
      B.cyl(mPaint, 0.16, 0.18, 0.04, 24, TRS(lx, 0.02, lz), "#3a2a4a");
      B.rod(mBrass, V(lx, 0.04, lz), V(lx, ly - 0.06, lz), 0.016, 10, "#d8a83a");
      B.add(new THREE.CylinderGeometry(0.13, 0.2, 0.24, 32, 1, true), mCloth, TRS(lx, ly + 0.05, lz), "#f4c890");
      B.torus(mBrass, 0.2, 0.008, TRS(lx, ly - 0.07, lz, 0, Math.PI / 2), "#d8a83a"); B.torus(mBrass, 0.13, 0.008, TRS(lx, ly + 0.17, lz, 0, Math.PI / 2), "#d8a83a");
      this.lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.6, 1.0), fog: false });
      this.lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), this.lampMat);
      this.lampBulb.position.set(lx, ly - 0.02, lz); this.lampBulb.layers.set(NOINK); R.add(this.lampBulb);
      void mWood;
    }
    B.build(R, true);
    // ================================================== OUTSIDE: the sky cards + the town + THE SUN (NOINK, unlit, watermark-guarded)
    const card = (g: THREE.Group, tex: THREE.Texture, w: number, h: number, y: number, z: number, transparent: boolean, order: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), cornerGuard(new THREE.MeshBasicMaterial({ map: tex, transparent, depthWrite: !transparent, fog: false }), 0.8, transparent));
      m.position.set(0, y, z); m.layers.set(NOINK); m.renderOrder = order; m.frustumCulled = false; g.add(m); return m;
    };
    card(this.outNight, T.skyCardTex("predawn"), 20, 9, SKY_Y, SKY_Z, false, -1);
    card(this.outNight, T.townTex("predawn"), 10, 4, TOWN_Y, TOWN_Z, true, 1);
    this.dawnSky = card(this.outDawn, T.skyCardTex("sunrise"), 20, 9, SKY_Y, SKY_Z, false, -1);
    this.glareSky = card(this.outDawn, T.skyCardTex("glare"), 20, 9, SKY_Y, SKY_Z - 0.01, false, -1);
    card(this.outDawn, T.townTex("sunrise"), 10, 4, TOWN_Y, TOWN_Z, true, 1);
    const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.3, 1.15, 1.02), transparent: true, depthWrite: false, fog: false }), 0, true));
    disc.position.copy(BRAIN_SUN_P); disc.lookAt(SUN_CAM); disc.scale.setScalar(2 * BRAIN_SUN_D * Math.tan(THREE.MathUtils.degToRad(4.6)));
    disc.layers.set(NOINK); disc.renderOrder = 0; disc.frustumCulled = false; this.outDawn.add(disc);
    R.add(this.outNight, this.outDawn);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, f: number) {
    // the view swaps at THE TURN while the blinds are still shut (373: lidsAt.open == 0); "dry" = the washed glare sky
    const dawn = id === 4 || f >= 373;
    this.outNight.visible = !dawn; this.outDawn.visible = dawn;
    this.glareSky.visible = id === 4; this.dawnSky.visible = id !== 4;
    // the floor lamp: on at night, dimmer after the turn, OFF in "dry"
    const k = id === 4 ? 0 : f < 373 ? 1 : 1 - 0.55 * Math.min(1, (f - 373) / 8);
    this.lampMat.color.setRGB(0.35 + 1.65 * k, 0.3 + 1.3 * k, 0.25 + 0.75 * k);
    this.shadeMat.emissive.setRGB(0.62 * k, 0.4 * k, 0.18 * k);   // the warm drum shade glows when the lamp is on
  }
}
