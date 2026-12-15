// OWNER: agent a (sets). THE REWARD ROOM (local to BRAIN; shots 2 + 4: looks "reward" -> "party" 509-517) + the sky out of his eye windows.
// A ROUND, CHEERFUL cartoon room inside BEAN's skull, a little like a cosy arcade, lit by the WORLD rig (two-tone + the shadow map: the low sun
// BRAIN_SUN 268 / 7 sits BEHIND the back wall and only shines in through the two EYE WINDOWS: a backlight, long shadows toward the lens) +
// lightfx (the eye-window beams, the marquee + screen glows, the sconces; THE TURN: the disco sparkles + the spot pools). (started from stare's
// GAZE HQ: sets_brain)
//   SHELL: soft QUILTED PLUM wall panels (plumQuiltTex: pillow puffs per 0.6 m panel, a brass button at every crossing, gold stitching: cute,
//     never anatomical: no brain folds, no veins) up to WALL_TOP, then a smooth ribbed DOME (soft rose-plum) peaking at BR_CEIL with a round
//     brass-rimmed HATCH at DISCO_UP (the disco ball's home: a short dark shaft above it); a teal + gold diamond-tiled floor + a round plum /
//     gold rug; a gold chair rail + brass skirting; four warm wall SCONCES on the side walls (BR_SCONCES: lightfx glows them); baked
//     blue-violet AO; the front wall behind every camera (closed: never a floating box set).
//   THE TWO ROUND EYE WINDOWS (EYE_WIN_C / EYE_WIN_D): round holes in the quilt, a short tunnel through the thick wall, a THICK BRASS RIM
//     with rivets, a brass EYELID hood above + three little plum lashes.
//   THE VIEW (outside, z < back wall; lit by the same sun = a backlight): the golden rooftop SKY (a sky card), gold clouds, hazy ridges, a row
//     of city rooftops + chimneys low at the bottom of the windows, THE LOW SUN (a painted disc seen through the RIGHT eye window from every
//     reward-room camera: BRAIN_SUN_P, a visible source). In "party" (509-517 ->) the sky, the sun + the roofs dim to a violet dusk (update).
//   Kept PLAIN: the back wall round THE SONG SCREEN + the "BEFORE!" sign's spot, THE DOPAMINE MACHINE + the coin pile, Brainy's post (+ 0.4 m),
//   the crew's spots, the disco ball's drop + the four spot cans (body's), the watermark corner (inWatermarkOf [2, 4]: every reward-room
//   camera, glides included: ribs / sconces there are dropped).
import * as THREE from "three";
import { BRAIN, SHOTS, camAt, smooth } from "./story";
import { BRAIND, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts, ellPts, funnel } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { rugTex } from "./sets_ghkit";
import { cloudHD, CLOUD_GOLD, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, ellRing, cornerGuard } from "./sets_chkit";
import { plumQuiltTex, rewardFloorTex, sunTex, cityWinTex } from "./sets_chtex";

const H = BRAIND;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, WT = H.wallT;
/** the walls rise straight to WALL_TOP (above the eye windows' hoods), then the dome vaults up to BR_CEIL */
export const BR_WALL_TOP = 2.95, BR_DOME_TOP = H.ceil;
const WALL_TOP = BR_WALL_TOP, CEIL = BR_DOME_TOP;
const TH = 0.3;                               // the back wall's thickness (the eye-window tunnels)
const PQ = 0.6;                               // the quilt panel pitch (m)
/** the disco HATCH: a round hole in the dome round DISCO_UP (radius) */
export const BR_HATCH_R = 0.34;
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([2, 4], W(x, y, z), rad);
const XC = (X0 + X1) / 2, ZC = (BZ + FZ) / 2, HX = (X1 - X0) / 2, HZ = (FZ - BZ) / 2;
/** the dome's height at (x, z): a superellipse vault, vertical where it meets the walls */
export const brainDomeY = (x: number, z: number) => {
  const ax = Math.abs(x - XC) / HX, az = Math.abs(z - ZC) / HZ, q = Math.pow(ax ** 4 + az ** 4, 0.25);
  return WALL_TOP + (CEIL - WALL_TOP) * Math.sqrt(Math.max(0, 1 - q * q));
};
/** the reward-room cameras' mean eye (local): THE VISIBLE SUN is placed on the line from it through the RIGHT eye window's upper middle */
const EYE0 = (() => {
  const v = new THREE.Vector3(); let n = 0;
  for (const id of [2, 4]) { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 4) { const c = camAt(id, f); if (c.pos[2] - BRAIN[2] > 1.0) { v.add(new THREE.Vector3(c.pos[0] - BRAIN[0], c.pos[1] - BRAIN[1], c.pos[2] - BRAIN[2])); n++; } } }
  return n ? v.multiplyScalar(1 / n) : new THREE.Vector3(0.1, 1.5, 2.8);
})();
const SUN_WIN = new THREE.Vector3(H.eyeWin[1][0] + 0.05, H.eyeWin[1][1] + 0.08, BZ - TH);
/** THE PAINTED SUN (local): far out on the line from the room's eye through the right eye window */
export const BRAIN_SUN_D = 34;
export const BRAIN_SUN_P = SUN_WIN.clone().sub(EYE0).normalize().multiplyScalar(BRAIN_SUN_D).add(EYE0);
/** the four warm wall SCONCES' globe centres (local; lightfx glows them) */
export const BR_SCONCES: [number, number, number][] = [];
const AO = C("#2a1a4a"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.4, 0.45); add(p.x - X0, 0.6, 0.42); add(X1 - p.x, 0.6, 0.42); add(p.z - BZ, 0.5, 0.3); add(FZ - p.z);
  if (p.y > WALL_TOP - 0.4) k = 1 - (1 - k) * (1 - 0.2 * Math.min(1, (p.y - WALL_TOP + 0.4) / 0.9));
  return WHITE.clone().lerp(AO, Math.min(0.6, k * 0.8));
};
/** a quilted pillow puff (0..1) for panel-local coords */
const puff = (a: number, b: number) => { const fa = a - Math.floor(a), fb = b - Math.floor(b); return Math.sin(Math.PI * fa) * Math.sin(Math.PI * fb); };
const flipIdx = (g: THREE.BufferGeometry) => { const ix = g.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, fl: number[] = []; for (let i = 0; i < a.length; i += 3) fl.push(a[i], a[i + 2], a[i + 1]); g.setIndex(fl); g.computeVertexNormals(); } return g; };
/** the view outside: reward (golden) -> party (violet dusk) multipliers for the self-lit layers (the view dims with the look) */
const OUT_RW = { sky: new THREE.Color(1, 1, 1), sun: new THREE.Color(1.25, 1.12, 1.02), far: new THREE.Color(1, 1, 1), cloud: 0.8 };
const OUT_PT = { sky: new THREE.Color(0.36, 0.3, 0.7), sun: new THREE.Color(0.6, 0.42, 0.55), far: new THREE.Color(0.42, 0.36, 0.72), cloud: 0.3 };
const RW_SKY = { c: ["#ffc890", "#ffb482", "#f09482", "#c890c8", "#8a88d8"], e: [0, 3.5, 10, 24, 55] };
const skyAt = (el: number) => {
  const { c, e } = RW_SKY;
  if (el <= e[0]) return C(c[0]);
  for (let i = 0; i < e.length - 1; i++) if (el <= e[i + 1]) return C(c[i]).lerp(C(c[i + 1]), (el - e[i]) / (e[i + 1] - e[i]));
  return C(c[c.length - 1]);
};

export class BrainShell {
  root = new THREE.Group();
  private outMats: { sky: THREE.MeshBasicMaterial; sun: THREE.MeshBasicMaterial; far: THREE.MeshBasicMaterial[]; clouds: THREE.MeshBasicMaterial[]; city: THREE.MeshLambertMaterial };
  constructor() {
    const R = this.root;
    R.position.set(...BRAIN);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const qtex = plumQuiltTex();
    const quilt = (key: string, p: number, u0: number) => {
      const map = rep2(qtex, 1 / p, 1 / PQ); map.offset.set(-u0 / p, 0);
      return hm("chbQuilt" + key, { map, vertexColors: true });
    };
    const mFloor = hm("chbFloor", { map: rep2(rewardFloorTex(), 1, 1), vertexColors: true });
    const mDome = hm("chbDome", { vertexColors: true }), mShell = hm("chbShell", { vertexColors: true });
    const mTun = cornerGuard(hm("chbTunnel", { vertexColors: true, side: THREE.DoubleSide }), 0.7), mBrass = hp("chbBrass", { vertexColors: true, shininess: 70 });
    const mLash = hm("chbLash", { vertexColors: true });
    // ================================================== SHELL: floor + quilted walls
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    const qwall = (key: string, o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      const n = Math.max(1, Math.round((u1 - u0) / PQ)), p = (u1 - u0) / n, A = 0.009;
      const disp = (u: number, v: number) => A * puff((u - u0) / p, v / PQ) * (v < WALL_TOP ? 1 : 0);
      B.add(surf(o, U, Y, u0, u1, 0, WALL_TOP, holes, 0.075, ao, disp), quilt(key, p, u0));
    };
    const [PA, PB] = H.eyeWin, pr = H.eyeWinD / 2;
    // the back wall: quilted, with a smooth-quilt BAND (same texture mapping, cut on panel lines) carrying the two ROUND window holes
    const nB = Math.max(1, Math.round((X1 - X0) / PQ)), pB = (X1 - X0) / nB, band: [number, number, number, number] = [X0 + pB, X1 - pB, 3 * PQ, WALL_TOP];
    qwall("B", V(0, 0, BZ), X, X0, X1, [band]);
    qwall("L", V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    qwall("R", V(X1, 0, 0), Z, BZ, FZ);
    qwall("F", V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // a brass skirting + a gold CHAIR RAIL round the room
    for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ], [X0, X1, FZ - 0.05, FZ]]) {
      B.box(mBrass, a0, 0, b0, a1, 0.09, b1, "#c8962e");
      B.box(mBrass, a0, 0.98, b0, a1, 1.04, b1, "#e8b23a");
    }
    const holes = [PA, PB].map((c) => ellPts(c[0], c[1], pr, pr, 72));
    B.add(shapeWall(rectPts(band[0], band[1], band[2], band[3]), holes, (u, v) => V(u, v, BZ)), quilt("B", pB, X0), undefined, "#" + ao(V(0, 2.2, BZ + 0.3)).getHexString());
    B.add(flipIdx(shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.3), holes, (u, v) => V(u, v, BZ - TH))), mShell, undefined, "#2a1a3a");
    [PA, PB].forEach((c, wi) => {
      const a = ellPts(c[0], c[1], pr, pr, 72);
      B.add(funnel(a, a, 0, -TH, (u, v, d) => V(u, v, BZ + d)), mTun, undefined, "#f0dcc8");
      B.add(ellRing(pr + 0.05, pr + 0.05, 0.08, 96, 16), mBrass, TRS(c[0], c[1], BZ + 0.025), "#e8b440");
      B.add(ellRing(pr + 0.02, pr + 0.02, 0.03, 96, 10), mBrass, TRS(c[0], c[1], BZ - TH + 0.02), "#c8902a");
      for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; B.sph(mBrass, TRS(c[0] + Math.cos(an) * (pr + 0.05), c[1] + Math.sin(an) * (pr + 0.05), BZ + 0.1, 0, 0, 0, [0.022, 0.022, 0.018]), 10, "#f0c860"); }
      // the brass EYELID hood: a thick arc over the top of the rim, pushed out from the wall like a visor
      const lr = pr + 0.17;
      B.add(new THREE.TorusGeometry(lr, 0.05, 12, 56, Math.PI * 0.82), mBrass, MMs(TRS(c[0], c[1], BZ + 0.06, 0, 0, Math.PI * 0.09), [1, 1, 2.4]), "#d8a83a");
      const out = wi === 0 ? -1 : 1;
      for (let k = 0; k < 3; k++) {
        const an = out > 0 ? 0.42 + k * 0.28 : Math.PI - 0.42 - k * 0.28;
        const p0 = V(c[0] + Math.cos(an) * (lr + 0.03), c[1] + Math.sin(an) * (lr + 0.03), BZ + 0.05), dirv = V(Math.cos(an), Math.sin(an), 0);
        const p2 = p0.clone().addScaledVector(dirv, 0.1).add(V(out * 0.035, -0.008, 0));
        if (p2.y > WALL_TOP - 0.04 || corner(p2.x, p2.y, p2.z, 0.1)) continue;
        B.tube(mLash, [p0, p0.clone().lerp(p2, 0.55).add(V(0, 0.012, 0)), p2], 0.016, 12, "#3a1838", 8);
        B.sph(mLash, TRS(p2.x, p2.y, p2.z, 0, 0, 0, 0.018), 8, "#3a1838");
      }
    });
    // the outer shell (left, right, front, floor slab, roof slab: closed for the sun's shadow map; the back one is the holed face above)
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.6, FZ + WT, "#2a1a3a");
    B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, CEIL + 0.6, FZ + WT, "#2a1a3a");
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, CEIL + 0.6, FZ + WT, "#2a1a3a"); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.003, FZ + WT, "#1a1a2a");
    B.box(mShell, X0 - WT, CEIL + 0.4, BZ - TH, X1 + WT, CEIL + 0.6, FZ + WT, "#2a1a3a");
    // ================================================== THE DOME (a fine grid following brainDomeY, a round HATCH at DISCO_UP) + brass ribs
    {
      const hx = H.discoUp[0], hz = H.discoUp[2];
      const st = 0.08, nx = Math.round((X1 - X0) / st), nz = Math.round((FZ - BZ) / st), pos: number[] = [], cl: number[] = [], idx: number[] = [];
      const p = new THREE.Vector3();
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        let x = X0 + ((X1 - X0) * i) / nx, z = BZ + ((FZ - BZ) * j) / nz;
        // snap the vertices just inside the hatch onto its rim (a clean round hole)
        const dx = x - hx, dz = z - hz, dr = Math.hypot(dx, dz);
        if (dr < BR_HATCH_R && dr > BR_HATCH_R - st * 1.5) { x = hx + (dx / dr) * BR_HATCH_R; z = hz + (dz / dr) * BR_HATCH_R; }
        p.set(x, brainDomeY(x, z), z); pos.push(p.x, p.y, p.z);
        const c = ao(p).multiply(C("#c06a9a")); cl.push(c.r, c.g, c.b);
      }
      const inHole = (i: number, j: number) => { const x = X0 + ((X1 - X0) * (i + 0.5)) / nx, z = BZ + ((FZ - BZ) * (j + 0.5)) / nz; return Math.hypot(x - hx, z - hz) < BR_HATCH_R - st * 0.6; };
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { if (inHole(i, j)) continue; const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 2, e = a + nx + 1; idx.push(a, c, e, a, b, c); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.setIndex(idx); g.computeVertexNormals();
      B.add(g, mDome);
      // THE HATCH: a brass rim ring, a short dark shaft above it (the ball's home), a cap
      const hy = brainDomeY(hx, hz);
      B.torus(mBrass, BR_HATCH_R + 0.02, 0.035, TRS(hx, hy - 0.01, hz, 0, Math.PI / 2), "#e8b440");
      B.cyl(mShell, BR_HATCH_R + 0.01, BR_HATCH_R + 0.01, 0.45, 32, TRS(hx, hy + 0.2, hz), "#1a1028", true);
      B.add(new THREE.CircleGeometry(BR_HATCH_R + 0.02, 32).rotateX(Math.PI / 2), mShell, TRS(hx, hy + 0.42, hz), "#120a1c");
      for (let k = 0; k < 10; k++) { const an = (k / 10) * Math.PI * 2; B.sph(mBrass, TRS(hx + Math.cos(an) * (BR_HATCH_R + 0.07), hy - 0.02, hz + Math.sin(an) * (BR_HATCH_R + 0.07), 0, 0, 0, 0.022), 8, "#f0c860"); }
      // ribs: split into runs that stay out of the watermark corner + the hatch (itch QA C10)
      const rib = (pts: THREE.Vector3[]) => {
        let run: THREE.Vector3[] = [];
        const flush = () => { if (run.length > 3) B.tube(mBrass, run, 0.03, run.length * 2, "#c8962e", 8); run = []; };
        for (const q of pts) { if (corner(q.x, q.y, q.z, 0.12) || Math.hypot(q.x - hx, q.z - hz) < BR_HATCH_R + 0.12) flush(); else run.push(q); }
        flush();
      };
      for (const z of [-0.6, 1.4, 3.0]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const x = X0 + 0.03 + ((X1 - X0 - 0.06) * i) / 40; pts.push(V(x, brainDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const x of [-1.4, 1.4]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 50; i++) { const z = BZ + 0.3 + ((FZ - BZ - 0.36) * i) / 50; pts.push(V(x, brainDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X1, FZ - 0.05, FZ], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ]]) B.box(mBrass, a0, WALL_TOP - 0.05, b0, a1, WALL_TOP, b1, "#c8962e");
    }
    // ================================================== THE WALL SCONCES (side walls: brass cup + a warm opal globe; none in the corner)
    {
      const glob = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.6, 1.1), fog: false });
      for (const s of [-1, 1]) for (const z of [-0.2, 2.2]) {
        const x = s < 0 ? X0 : X1, y = 1.85, gx = x - s * 0.17;
        if (corner(gx, y, z, 0.25)) continue;
        BR_SCONCES.push([gx, y, z]);
        B.cyl(mBrass, 0.06, 0.06, 0.03, 16, TRS(x - s * 0.015, y - 0.05, z, 0, 0, Math.PI / 2), "#d8a83a");
        B.rod(mBrass, V(x - s * 0.02, y - 0.05, z), V(gx, y - 0.1, z), 0.012, 6, "#d8a83a");
        B.lathe(mBrass, [[0, 0], [0.06, 0], [0.09, 0.05], [0.0, 0.05]], TRS(gx, y - 0.14, z), 16, "#e8b440");
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.075, 18, 12), glob); m.position.set(gx, y - 0.04, z); m.layers.set(NOINK); R.add(m);
      }
    }
    // ================================================== THE ROUND RUG (centre front, plum + gold)
    {
      const rug = new THREE.Mesh(new THREE.CircleGeometry(1.2, 64), hm("chbRug", { map: rugTex("chbRug", [[512, "#4a1a48"], [490, "#e8b03a"], [440, "#8a3a7a"], [330, "#e8b03a"], [300, "#a04a8a"], [120, "#ffd868"]], [400, "#ffd868", 28]), transparent: true, alphaTest: 0.5 }));
      rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.006, 1.3); rug.scale.set(1.3, 1, 1); rug.receiveShadow = true; rug.frustumCulled = false; R.add(rug);
    }
    B.build(R, true);
    // ================================================== THE VIEW (outside the eye windows; the same low sun backlights it)
    const clouds: THREE.MeshBasicMaterial[] = [], far: THREE.MeshBasicMaterial[] = [];
    let skyM: THREE.MeshBasicMaterial, sunM: THREE.MeshBasicMaterial;
    const cityM = hm("chbCity", { map: rep2(cityWinTex(false), 0.25, 0.25), emissiveMap: rep2(cityWinTex(true), 0.25, 0.25), emissive: new THREE.Color(0.9, 0.62, 0.36), vertexColors: true }) as THREE.MeshLambertMaterial;
    {
      // a row of city roofs low in the windows (their tops just over the sills as seen from the room's eye), chimneys on some
      const VB = new Bat(), r = rng(7301), sill = H.eyeWin[0][1] - H.eyeWinD / 2;
      const walls = ["#f6d8c0", "#f2c0b0", "#e8c0d8", "#f8e4c8", "#f0b898", "#dcc4e4"];
      for (let x = -14; x < 14;) {
        const w = 2.2 + 2.5 * r(), z = -9 - 4 * r(), d = Math.hypot(EYE0.z - z, 0);
        const top = EYE0.y + (sill + 0.12 + 0.28 * r() - EYE0.y) * (d / (EYE0.z - BZ + TH));
        VB.box(cityM, x, -30, z - 3, x + w, top, z, walls[Math.floor(r() * walls.length)]);
        VB.box(hm("chbCityCap", { vertexColors: true }), x - 0.06, top, z - 3.06, x + w + 0.06, top + 0.16, z + 0.06, "#c8a0a8");
        if (r() < 0.55) { const cx = x + w * (0.25 + 0.5 * r()); VB.box(hm("chbCityCap", { vertexColors: true }), cx - 0.25, top, z - 1.6, cx + 0.25, top + 0.9 + 0.5 * r(), z - 1.2, "#c8604a"); }
        x += w + 0.3 + 0.8 * r();
      }
      VB.box(hm("chbCityCap", { vertexColors: true }), -20, -0.3, BZ - TH - 0.06, 20, sill - 0.6, BZ - TH - 0.03, "#2a1a3a");
      VB.build(R, true);
      const ridge = (dist: number, colr: string, base: number, amp: number, seed: number) => {
        const pos: number[] = [], idx: number[] = [];
        let n = 0;
        for (let x = -60; x <= 80; x += 2) {
          const top = base + amp * (0.5 + 0.5 * Math.sin(x * 0.09 + seed)) * (0.7 + 0.3 * Math.sin(x * 0.23 + seed * 2));
          pos.push(x, -10, -dist, x, top, -dist);
          if (n > 0) { const a = (n - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
          n++;
        }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
        const m = new THREE.MeshBasicMaterial({ color: C(colr), fog: false, side: THREE.DoubleSide }); far.push(m);
        const mesh = new THREE.Mesh(g, cornerGuard(m, 0.6)); mesh.layers.set(NOINK); mesh.frustumCulled = false; mesh.renderOrder = -0.6; R.add(mesh);
      };
      ridge(24, "#c8a0c0", 2.6, 1.2, 3);
      ridge(18, "#b894b0", 2.2, 0.9, 7);
      {
        const sz = -32, g = new THREE.PlaneGeometry(120, 60, 1, 60); g.translate(0, 25, sz);
        const p = g.getAttribute("position") as THREE.BufferAttribute, cl: number[] = [];
        for (let i = 0; i < p.count; i++) { const el = Math.atan2(p.getY(i) - EYE0.y, EYE0.z - sz) * 57.3, c = skyAt(el - 3); cl.push(c.r, c.g, c.b); }
        g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
        skyM = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
        const sky = new THREE.Mesh(g, cornerGuard(skyM, 0.6)); sky.layers.set(NOINK); sky.renderOrder = -1; sky.frustumCulled = false; R.add(sky);
      }
      ([[-16, 11, 14], [14, 14, 16]] as [number, number, number][]).forEach(([cx, cy, w], i) => {
        const mat = cornerGuard(new THREE.MeshBasicMaterial({ map: cloudHD(1961 + i, CLOUD_GOLD), transparent: true, opacity: OUT_RW.cloud, depthWrite: false, fog: false }), 0, true);
        clouds.push(mat);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.45), mat); m.position.set(cx, cy, -31); m.layers.set(NOINK); m.renderOrder = -0.8; m.frustumCulled = false; R.add(m);
      });
      sunM = new THREE.MeshBasicMaterial({ map: sunTex(), color: OUT_RW.sun.clone(), transparent: true, depthWrite: false, fog: false });
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(sunM, 0, true));
      disc.position.copy(BRAIN_SUN_P); disc.lookAt(EYE0); disc.scale.setScalar(2 * BRAIN_SUN_D * Math.tan(THREE.MathUtils.degToRad(3.4)));
      disc.layers.set(NOINK); disc.renderOrder = -0.7; disc.frustumCulled = false; R.add(disc);
    }
    this.outMats = { sky: skyM!, sun: sunM!, far, clouds, city: cityM };
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** THE TURN: the self-lit view outside dims from golden to a violet dusk with the room (509-517: the disco ball switches on) */
  update(id: number, _t: number, f: number) {
    const k = id === 4 ? smooth((f - 509) / 8) : 0, O = this.outMats;
    O.sky.color.copy(OUT_RW.sky).lerp(OUT_PT.sky, k);
    O.sun.color.copy(OUT_RW.sun).lerp(OUT_PT.sun, k);
    for (const m of O.far) m.color.copy(m.userData.base ?? (m.userData.base = m.color.clone())).multiply(OUT_RW.far.clone().lerp(OUT_PT.far, k));
    for (const m of O.clouds) m.opacity = OUT_RW.cloud + (OUT_PT.cloud - OUT_RW.cloud) * k;
    O.city.emissive.setRGB(0.9 - 0.3 * k, 0.62 - 0.25 * k, 0.36 + 0.1 * k);
  }
}
/** parent * child with a scale (helper for the eyelid visor) */
function MMs(m: THREE.Matrix4, s: [number, number, number]) { return m.clone().multiply(new THREE.Matrix4().makeScale(...s)); }
