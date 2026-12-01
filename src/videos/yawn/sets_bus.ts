// OWNER: agent a (sets). THE CITY BUS at golden hour (local to BUS, sets_layout BUSD; shots 1 + 3): a cosy, characterful
// cartoon city bus. Inside: forward-facing seat pairs in a cheerful teal moquette at EVERY story busSeat (rows 0..8) + the
// rear bench on its engine platform; seat backs low (top ~0.92) so every sitter's head + shoulders clear the seat in front;
// yellow grab poles (placed clear of the key faces), chrome ceiling rails at props' STRAP_X, a red bell cord, STOP buttons,
// the overhead ADVERT strip (generic sleepy jokes: right cove only; the left cove stays text-free: the watermark corner), a
// hanging route display "42 SLEEPY HOLLOW", rounded windows in black rubber seals (REAL holes: the sun shader + the shadow
// map cut the light into window-frame bands), a ribbed floor with yellow nosings, wheel-arch humps, the rear window; the
// front (driver cab, windscreen, the door) behind the cameras is dressed too.
// Outside: a SHARP sunny street that SCROLLS with story busAt.drive (seamless 40 m tiles; real distances = real parallax):
// RIGHT (kerb side) pavement + shopfronts + terraced houses lit gold by the low sun, pavement trees, lamp posts; LEFT (sun
// side) the opposite lane, a park railing, round trees, hedges, a hazy skyline + hills; the BUS STOP (pole + flag, a shelter
// with a bench, a timetable, an ad box) rides busAt.out and lands outside BEAN's window at 700 (the tile's stop zone is kept
// clear: at drive 400 the street and the stop line up exactly).
// Light: the interior has its OWN rig (sets_kit imat): the low sun enters ONLY through the left window strip (analytic
// aperture: 10 bays + the pillars) and the windscreen, and reads the world shadow map (seats, poles, the cast); slow passing
// tree SHADOW BANDS (uBand) sweep along while driving (soft, ~1 s each; none once stopped). The outside has an open rig.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { BUS, Look, busSeat, busAt, PAVE_Y, STOP_POLE_L, ROW_DZ } from "./story";
import { BUSD, worldSun, rigAt } from "./sets_layout";
import { V3 as v3, C3, Bat, TRS, MM, flat, LSet, lset, imat, setLights, setAperture, shapeWall, funnel, sweepZ, lump, LDef } from "./sets_kit";
import * as BX from "./sets_bustex";

const D = BUSD, WIN = D.win, X1 = D.x1, CEIL = D.ceilY, WALL_TOP = 2.02;
/** the pillar centres (the window strip) */
export const PILLARS: number[] = (() => { const o: number[] = []; for (let z = WIN.z1; z >= WIN.z0 - 1e-6; z -= WIN.pitch) o.push(+z.toFixed(3)); return o; })();
/** pillar half width */
export const PILLAR_HW = 0.045;
const PH = PILLAR_HW;
const ROAD_Y = -0.4, KERB_X = 1.85, FACADE_X = 4.4, L = 40;
/** the stop zone in street-tile coords (kept clear of trees / lamps / awnings): z */
const STOP_Z: [number, number] = [-4.2, 3.2];

type Rig = { au: C3; ad: C3; sun: C3; lamp: C3; bounce: C3; fill: C3; oau: C3; oad: C3; osun: C3; em: number };
const R0: Rig = { au: [0, 0, 0], ad: [0, 0, 0], sun: [0, 0, 0], lamp: [0, 0, 0], bounce: [0, 0, 0], fill: [0, 0, 0], oau: [0, 0, 0], oad: [0, 0, 0], osun: [0, 0, 0], em: 0 };
const RIGS: Partial<Record<Look, Rig>> = {
  // golden hour: a honey low sun through the left windows, a clear BLUE interior shade, warm bounce off the sunlit right seats
  bus: { ...R0, au: [0.34, 0.42, 0.74], ad: [0.3, 0.29, 0.4], sun: [4.5, 3.05, 1.45], lamp: [0.16, 0.13, 0.09], bounce: [0.3, 0.19, 0.09], fill: [0.18, 0.24, 0.42],
    oau: [0.36, 0.44, 0.74], oad: [0.28, 0.22, 0.2], osun: [3.2, 2.3, 1.25], em: 0.9 },
  // THE PEAK (pop-art MEME light): hot warm-white key, magenta-navy shade
  peak: { ...R0, au: [0.2, 0.1, 0.5], ad: [0.36, 0.1, 0.3], sun: [5.0, 4.2, 2.3], lamp: [0.26, 0.1, 0.24], bounce: [0.5, 0.24, 0.3], fill: [0.34, 0.1, 0.42],
    oau: [0.3, 0.2, 0.6], oad: [0.36, 0.12, 0.3], osun: [4.0, 3.2, 1.9], em: 1.1 },
};

/** a rounded rectangle outline (ccw) in (u, v) */
const rrPts = (u0: number, u1: number, v0: number, v1: number, r: number, seg = 5) => {
  const o: THREE.Vector2[] = [], c: [number, number, number][] = [[u1 - r, v0 + r, -Math.PI / 2], [u1 - r, v1 - r, 0], [u0 + r, v1 - r, Math.PI / 2], [u0 + r, v0 + r, Math.PI]];
  for (const [cu, cv, a0] of c) for (let k = 0; k <= seg; k++) { const a = a0 + (k / seg) * (Math.PI / 2); o.push(new THREE.Vector2(cu + Math.cos(a) * r, cv + Math.sin(a) * r)); }
  return o;
};
/** the same outline grown outward by d (per-corner offset: keeps the straight edges straight) */
const growRR = (u0: number, u1: number, v0: number, v1: number, r: number, d: number) => rrPts(u0 - d, u1 + d, v0 - d, v1 + d, r + d);
const rnd = (seed: number) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const quad = (w: number, h: number) => new THREE.PlaneGeometry(w, h);
/** a plane matrix from a basis (X right, Y up, Z = normal) */
const basisM = (p: THREE.Vector3, X: THREE.Vector3, Y: THREE.Vector3) => new THREE.Matrix4().makeBasis(X, Y, X.clone().cross(Y)).setPosition(p);

export class BusShell {
  root = new THREE.Group();
  private S: LSet = lset(); private So: LSet = lset();
  private street = new THREE.Group(); private stop = new THREE.Group();
  private lightM!: THREE.ShaderMaterial; private routeM!: THREE.ShaderMaterial;
  constructor() {
    const G = this.root;
    G.position.set(...BUS);
    this.buildInterior();
    this.buildStreet();
    this.buildStop();
    G.add(this.street, this.stop);
    G.traverse((o) => { o.frustumCulled = false; });
  }

  // =========================================================================================== the interior
  private buildInterior() {
    const G = this.root, S = this.S, sh = new Bat(), fu = new Bat();
    const panel = imat(S, { map: BX.panelTex(), rep: [1.4, 1.4], rim: 0.05 }), floor = imat(S, { map: BX.floorTex(), rep: [1.6, 1.6], spec: 30, specK: 0.2 });
    const moq = imat(S, { map: BX.moquetteTex(), rep: [2.2, 2.2], rim: 0.16 }), shell = imat(S, { spec: 40, specK: 0.25, rim: 0.08 }), paint = imat(S, { spec: 25, specK: 0.15, rim: 0.05 });
    const chrome = imat(S, { spec: 90, specK: 1.1, rim: 0.35 }), rubber = imat(S, { spec: 20, specK: 0.1, rim: 0.05 }), yellow = imat(S, { spec: 60, specK: 0.6, rim: 0.2 });
    const ceilM = imat(S, { spec: 20, specK: 0.1, rim: 0.03 });
    const BODY = "#f2e8d2", TEAL = "#2a8a92", CREAM = "#f6eedc", YEL = "#ffc928", DARK = "#2a2630";
    const zR = D.rearZ, zF = D.frontZ;

    // ---- floor (ribbed rubber) + the seat plinths with yellow nosings along the aisle ----
    fu.add(flat(-X1, zR, X1, zF, 0), floor);
    for (const s of [-1, 1]) {
      sh.box(floor, s * 0.335, 0, zR + 1.22, s * X1, 0.05, 1.0, "#6a7486");
      fu.box(yellow, s * 0.3, 0, zR + 1.22, s * 0.336, 0.056, 1.0, YEL);
    }
    // the rear ENGINE platform (the bench on top) + its yellow step nosing
    sh.box(floor, -X1, 0, zR, X1, 0.12, -7.98, "#6a7486"); fu.box(yellow, -X1, 0.0, -7.995, X1, 0.126, -7.955, YEL);

    // ---- side walls with REAL rounded window holes (left + right), black rubber seals, a teal sill ledge, a heater duct ----
    const panes = PILLARS.slice(0, -1).map((z, i) => [PILLARS[i + 1] + PH, z - PH] as [number, number]);
    for (const s of [-1, 1]) {
      const x = s * X1, toW = (u: number, v: number) => v3(x, v, u), toWd = (u: number, v: number, d: number) => v3(x + s * d, v, u);
      const holes = panes.map(([z0, z1]) => rrPts(z0, z1, WIN.y0, WIN.y1, 0.1));
      sh.add(shapeWall([new THREE.Vector2(zR, 0), new THREE.Vector2(WIN.z1 + 0.06, 0), new THREE.Vector2(WIN.z1 + 0.06, WALL_TOP), new THREE.Vector2(zR, WALL_TOP)], holes, toW), panel, undefined, BODY);
      panes.forEach(([z0, z1], i) => {
        const h = holes[i];
        fu.add(funnel(h, h, 0, 0.09, toWd), rubber, undefined, DARK);                                                                       // the reveal
        fu.add(shapeWall(growRR(z0, z1, WIN.y0, WIN.y1, 0.1, 0.03), [h], (u, v) => v3(x - s * 0.006, v, u)), rubber, undefined, "#1c1a22");   // the seal lip
      });
      fu.box(paint, x - s * 0.07, WIN.y0 - 0.05, zR + 0.3, x, WIN.y0 - 0.008, WIN.z1 + 0.06, TEAL);                    // the sill ledge
      fu.box(paint, x - s * 0.012, WIN.y0 - 0.2, zR + 0.3, x, WIN.y0 - 0.05, WIN.z1 + 0.06, "#3aa0a8");               // a teal stripe
      sh.box(shell, x - s * 0.1, 0.05, zR + 1.22, x, 0.26, WIN.z1, "#8a8e98");                                         // the heater duct
      for (let z = WIN.z1 - 0.3; z > zR + 1.3; z -= 0.6) fu.box(rubber, x - s * 0.104, 0.1, z - 0.18, x - s * 0.1, 0.2, z, "#4a4c56");
      // a wheel-arch hump under rows 6 + 7 (rear axle)
      sh.rbox(shell, 0.46, 0.6, 1.5, 0.2, TRS(s * (X1 - 0.21), 0.0, -6.15), "#7a7e8a", 3);
    }

    // ---- the cove (curving from the wall top into the ceiling) + the ceiling + light strips + vents ----
    for (const s of [-1, 1]) {
      const prof: [number, number][] = [[s * X1, WALL_TOP - 0.01], [s * 1.2, 2.1], [s * 1.09, 2.19], [s * 0.95, 2.26], [s * 0.86, CEIL]];
      sh.add(sweepZ(prof, zR, zF, 1), ceilM, undefined, CREAM);
    }
    sh.add(flat(-0.87, zR, 0.87, zF, CEIL), ceilM, undefined, "#fbf4e6");
    this.lightM = imat(S, { em: [1, 1, 1] });
    for (const x of [-0.64, 0.64]) {
      fu.box(paint, x - 0.09, CEIL - 0.025, zR + 0.6, x + 0.09, CEIL - 0.001, 1.6, "#d8d2c4");
      fu.box(this.lightM, x - 0.065, CEIL - 0.032, zR + 0.65, x + 0.065, CEIL - 0.025, 1.55, "#fff2d8");
    }
    for (let z = -0.6; z > zR + 1; z -= 1.9) fu.box(paint, -0.16, CEIL - 0.012, z - 0.12, 0.16, CEIL - 0.001, z + 0.12, "#c8c0b2");   // air vents
    // the ceiling RAILS (props hangs the straps at STRAP_X = +-0.42, y CEIL - 0.05) + brackets
    for (const x of [-0.42, 0.42]) {
      sh.rod(chrome, v3(x, CEIL - 0.05, 1.05), v3(x, CEIL - 0.05, -8.0), 0.016, 10, "#dfe4ea");
      for (let z = 0.95; z > -8.1; z -= 1.9) fu.rod(chrome, v3(x, CEIL - 0.05, z), v3(x, CEIL, z), 0.01, 6, "#c8ccd4");
    }
    // the red BELL CORD along both sides (eyelets at every pillar)
    for (const s of [-1, 1]) {
      const x = s * (X1 - 0.1), y = 2.06;
      fu.rod(rubber, v3(x, y, 1.0), v3(x, y, -8.4), 0.006, 6, "#d8302a");
      for (const z of PILLARS) fu.torus(chrome, 0.012, 0.003, TRS(x, y + 0.012, z, Math.PI / 2), "#dfe4ea");
    }

    // ---- the ADVERT strip on the cove: text ads on the RIGHT, plain coloured frames on the LEFT (the watermark corner) ----
    {
      const dR = v3(-0.84, 0.54, 0), dL = v3(0.84, 0.54, 0);
      const adMats = BX.ADS.map((k) => imat(S, { map: BX.adTex(k), self: [0.2, 0.19, 0.17], rim: 0.02 }));
      const picMats = [0, 1, 2, 3].map((k) => imat(S, { map: BX.picAdTex(k), self: [0.2, 0.19, 0.17], rim: 0.02 }));
      panes.forEach(([z0, z1], i) => {
        const zc = (z0 + z1) / 2;
        fu.add(quad(0.68, 0.22), adMats[(i * 5 + 2) % adMats.length], basisM(v3(1.075 - 0.54 * 0.012, 2.18 - 0.84 * 0.012, zc), v3(0, 0, 1), dR));
        fu.add(quad(0.72, 0.25), rubber, basisM(v3(1.075 - 0.54 * 0.008, 2.18 - 0.84 * 0.008, zc), v3(0, 0, 1), dR), "#3a3a44");
        fu.add(quad(0.68, 0.22), picMats[i % picMats.length], basisM(v3(-1.075 + 0.54 * 0.012, 2.18 - 0.84 * 0.012, zc), v3(0, 0, -1), dL));
        fu.add(quad(0.72, 0.25), rubber, basisM(v3(-1.075 + 0.54 * 0.008, 2.18 - 0.84 * 0.008, zc), v3(0, 0, -1), dL), "#3a3a44");
      });
    }
    // the hanging ROUTE display (mid bus, double-sided): "42 SLEEPY HOLLOW"
    {
      const z = -4.45, y = 2.1;
      sh.box(shell, -0.62, y - 0.1, z - 0.06, 0.62, y + 0.1, z + 0.06, "#2a2a32");
      this.routeM = imat(S, { map: BX.routeTex("mid", "42", "SLEEPY HOLLOW"), emap: true, em: [1.3, 1.3, 1.3] });
      fu.add(quad(1.12, 0.17), this.routeM, TRS(0, y, z + 0.062));
      fu.add(quad(1.12, 0.17), this.routeM, TRS(0, y, z - 0.062, Math.PI));
      for (const x of [-0.5, 0.5]) fu.rod(chrome, v3(x, y + 0.1, z), v3(x, CEIL, z), 0.008, 6, "#c8ccd4");
    }

    // ---- the SEATS: forward-facing pairs at every busSeat (rows 0..8) ----
    for (let row = 0; row < 9; row++) for (const col of [-2, -1, 1, 2] as const) {
      const [sx, , sz] = busSeat(col, row), aisle = Math.abs(col) === 1, s = Math.sign(col);
      const tint = (row * 3 + (col + 2)) % 5 === 0 ? "#f0e4d8" : "#ffffff";
      sh.rbox(moq, 0.41, 0.11, 0.43, 0.04, TRS(sx, 0.405, sz - 0.03), tint, 2);                                        // cushion (top 0.46)
      sh.rbox(moq, 0.41, 0.5, 0.085, 0.035, MM(TRS(sx, 0.47, sz - 0.25), TRS(0, 0.23, 0, 0, -0.1)), tint, 2);          // back (top ~0.92)
      sh.rbox(shell, 0.42, 0.52, 0.03, 0.012, MM(TRS(sx, 0.47, sz - 0.31), TRS(0, 0.24, 0, 0, -0.1)), "#9aa0aa", 2);    // the grey shell behind
      fu.box(shell, sx - 0.2, 0.33, sz - 0.24, sx + 0.2, 0.352, sz + 0.17, "#8a909a");                                 // the seat pan
      if (aisle) {
        fu.rod(chrome, v3(sx - s * 0.16, 0.05, sz - 0.08), v3(sx - s * 0.16, 0.335, sz - 0.08), 0.022, 10, "#d8dde4");  // the pedestal leg
        fu.cyl(chrome, 0.05, 0.05, 0.01, 12, TRS(sx - s * 0.16, 0.055, sz - 0.08), "#b8bcc4");
        fu.tube(chrome, [v3(sx - s * 0.19, 0.89, sz - 0.31), v3(sx - s * 0.2, 0.98, sz - 0.32), v3(sx - s * 0.12, 1.0, sz - 0.32), v3(sx - s * 0.05, 0.93, sz - 0.31)], 0.013, 12, "#e2e6ec", 6); // grab handle
      } else fu.box(chrome, s * X1 - s * 0.12, 0.2, sz - 0.12, s * X1 - s * 0.1, 0.34, sz + 0.02, "#c8ccd4");            // the wall bracket
    }
    // the REAR BENCH on the engine platform: seat top 0.58 (story EXTRAS_L), a tall back
    sh.rbox(moq, 2.3, 0.12, 0.52, 0.04, TRS(0, 0.52, -8.26), "#ffffff", 2);
    sh.rbox(moq, 2.3, 0.62, 0.1, 0.04, MM(TRS(0, 0.58, -8.58), TRS(0, 0.3, 0, 0, -0.08)), "#ffffff", 2);
    sh.box(shell, -1.2, 0.12, -8.5, 1.2, 0.46, -8.02, "#8a909a");
    // the rear wall (a rounded rear window) + a "NO SNORING" roundel
    {
      const rw = rrPts(-0.85, 0.85, 1.28, 2.06, 0.14);
      sh.add(shapeWall([new THREE.Vector2(-X1, 0), new THREE.Vector2(X1, 0), new THREE.Vector2(X1, CEIL), new THREE.Vector2(-X1, CEIL)], [rw], (u, v) => v3(u, v, zR)), panel, undefined, BODY);
      fu.add(funnel(rw, rw, 0, 0.1, (u, v, d) => v3(u, v, zR - d)), rubber, undefined, DARK);
      fu.add(shapeWall(growRR(-0.85, 0.85, 1.28, 2.06, 0.14, 0.035), [rw], (u, v) => v3(u, v, zR + 0.006)), rubber, undefined, "#1c1a22");
      fu.add(quad(0.26, 0.26), imat(S, { map: noSnoreTex(), cut: true, self: [0.2, 0.2, 0.2] }), TRS(1.06, 1.62, zR + 0.012));
    }
    // ---- yellow GRAB POLES (aisle corners; rows chosen clear of the key faces) + STOP buttons on them ----
    const btn = imat(S, { map: stopBtnTex(), self: [0.3, 0.3, 0.3] });
    for (const [s, row] of [[-1, 4], [-1, 6], [1, 5], [1, 7]] as [number, number][]) {
      const x = s * 0.33, z = -ROW_DZ * row - 0.3;
      sh.rod(yellow, v3(x, 0.05, z), v3(x, CEIL, z), 0.019, 12, YEL);
      fu.rbox(paint, 0.05, 0.08, 0.05, 0.012, TRS(x - s * 0.02, 1.3, z + 0.03), "#e8302a", 2);
      fu.add(quad(0.044, 0.022), btn, TRS(x - s * 0.02, 1.36, z + 0.056));
    }
    // ---- the FRONT (behind the cameras): windscreen, dash, driver seat + wheel, the cab partition, the door ----
    {
      const ws = rrPts(-1.15, 1.15, 0.98, 2.12, 0.12);
      sh.add(shapeWall([new THREE.Vector2(-X1, 0), new THREE.Vector2(X1, 0), new THREE.Vector2(X1, CEIL), new THREE.Vector2(-X1, CEIL)], [ws], (u, v) => v3(u, v, zF)), panel, undefined, BODY);
      fu.add(funnel(ws, ws, 0, 0.1, (u, v, d) => v3(u, v, zF + d)), rubber, undefined, DARK);
      sh.box(shell, -X1, 0, zF - 0.45, X1, 0.98, zF, "#3a3a44");                                                      // the dash
      fu.box(paint, -1.1, 0.98, zF - 0.42, -0.3, 1.0, zF - 0.05, "#2a2a32");
      fu.torus(rubber, 0.2, 0.025, MM(TRS(-0.72, 1.12, zF - 0.6), TRS(0, 0, 0, 0, -1.1)), "#1c1a22");                // the steering wheel
      fu.rod(shell, v3(-0.72, 1.0, zF - 0.45), v3(-0.72, 1.08, zF - 0.58), 0.04, 8, "#2a2a32");
      sh.rbox(moq, 0.5, 0.12, 0.48, 0.04, TRS(-0.72, 0.52, zF - 1.15), "#ffffff", 2);                                  // the driver's seat
      sh.rbox(moq, 0.5, 0.62, 0.1, 0.04, TRS(-0.72, 0.9, zF - 1.42), "#ffffff", 2);
      sh.box(shell, -X1, 0, 1.12, -0.38, 1.18, 1.18, "#c8ccd4");                                                       // the cab partition
      fu.rod(chrome, v3(-0.38, 0.05, 1.15), v3(-0.38, CEIL, 1.15), 0.019, 12, "#d8dde4");
      fu.rbox(shell, 0.3, 0.24, 0.16, 0.03, TRS(-0.6, 1.3, 1.2), "#3a3a44", 2);                                       // the ticket machine
      fu.add(quad(0.2, 0.06), imat(S, { map: BX.routeTex("tick", "", "TAP"), emap: true, em: [0.9, 0.9, 0.9] }), TRS(-0.6, 1.35, 1.285));
      // the right wall around the DOOR (posts + header) + two folding glass leaves (frames only)
      sh.box(panel, X1, 0, WIN.z1 + 0.06, X1 + 0.02, WALL_TOP, 1.18, BODY); sh.box(panel, X1, 0, 2.5, X1 + 0.02, WALL_TOP, zF, BODY);
      sh.box(panel, X1, 1.98, 1.18, X1 + 0.02, WALL_TOP, 2.5, BODY);
      for (const [z0, z1] of [[1.2, 1.84], [1.86, 2.48]]) {
        for (const [a, b, c, d] of [[z0, z1, 0.04, 0.1], [z0, z1, 1.88, 1.96], [z0, z0 + 0.06, 0.04, 1.96], [z1 - 0.06, z1, 0.04, 1.96], [z0, z1, 0.98, 1.03]]) fu.box(rubber, X1 - 0.04, c, a, X1 + 0.0, d, b, "#2a2a32");
      }
      fu.box(yellow, X1 - 0.5, 0.0, 1.18, X1, 0.012, 2.5, YEL);
      // the driver-side window (left, front)
      const dw = rrPts(1.25, 2.6, 1.0, 1.95, 0.1);
      sh.add(shapeWall([new THREE.Vector2(WIN.z1 + 0.06, 0), new THREE.Vector2(zF, 0), new THREE.Vector2(zF, WALL_TOP), new THREE.Vector2(WIN.z1 + 0.06, WALL_TOP)], [dw], (u, v) => v3(-X1, v, u)), panel, undefined, BODY);
      fu.add(funnel(dw, dw, 0, 0.09, (u, v, d) => v3(-X1 - d, v, u)), rubber, undefined, DARK);
    }
    sh.build(G, true); fu.build(G, false);
  }

  // =========================================================================================== the street (scrolls)
  private buildStreet() {
    const So = this.So, r = rnd(4242);
    const asph = imat(So, { map: BX.asphaltTex(), rep: [0.5, 0.5] }), pave = imat(So, { map: BX.paveTex(), rep: [1 / 1.2, 1 / 1.2] }), stone = imat(So, { spec: 20, specK: 0.1 });
    const paint = imat(So, { spec: 25, specK: 0.15, rim: 0.06 }), leaf = imat(So, { rim: 0.32 }), bark = imat(So, { rim: 0.08 }), metal = imat(So, { spec: 70, specK: 0.6, rim: 0.12 });
    const grass = imat(So, { rim: 0.05 }), lampEm = imat(So, { em: [1.4, 1.1, 0.7] });
    const brickA = imat(So, { map: BX.brickTex("a", "#c8643a"), rep: [1, 1], rim: 0.04 }), brickB = imat(So, { map: BX.brickTex("b", "#b8584a"), rep: [1, 1], rim: 0.04 });
    const rend = imat(So, { map: BX.renderTex("w", "#ffffff"), rep: [1, 1], rim: 0.04 });
    const hwin = [0, 1, 2, 3].map((k) => imat(So, { map: BX.houseWinTex(k), self: [0.08, 0.08, 0.08] }));
    const tile = new Bat();
    // ---- ground: road (the full width, under the bus), kerbs, pavements, the centre line, grass ----
    tile.add(flat(-5.0, -L / 2, KERB_X, L / 2, ROAD_Y), asph);
    tile.box(stone, KERB_X, ROAD_Y, -L / 2, KERB_X + 0.12, PAVE_Y, L / 2, "#c8c0b4");
    tile.add(flat(KERB_X + 0.12, -L / 2, FACADE_X, L / 2, PAVE_Y), pave);
    tile.box(stone, -5.12, ROAD_Y, -L / 2, -5.0, PAVE_Y, L / 2, "#c8c0b4");
    tile.add(flat(-6.9, -L / 2, -5.12, L / 2, PAVE_Y), pave);
    tile.add(flat(-60, -L / 2, -6.9, L / 2, PAVE_Y + 0.02), grass, undefined, "#7ab05a");
    for (let z = -L / 2 + 1; z < L / 2; z += 6) tile.box(paint, -1.72, ROAD_Y, z, -1.6, ROAD_Y + 0.006, z + 3, "#f6f0e0");               // the centre line dashes
    tile.box(paint, KERB_X - 0.22, ROAD_Y, -L / 2, KERB_X - 0.14, ROAD_Y + 0.006, L / 2, "#f2c84a");                                 // a yellow edge line
    // ---- RIGHT: the buildings (shopfronts + terraced houses), lit gold by the low sun ----
    {
      const SHOPS: [string, string, string, number][] = [["BAKERY", "#f6e6c8", "#a8442a", 0], ["BOOKS", "#2a4a6a", "#ffd86a", 1], ["FLOWERS", "#e8f4d8", "#2a7a3a", 2], ["CAFE DOZE", "#3a2418", "#ffcf6a", 0], ["LAUNDRETTE", "#c9e7ff", "#1e3a8a", 1], ["BEDS & CO.", "#ffe08a", "#6a3ab0", 2]];
      const COLS = ["#f2d6a8", "#f4b8a0", "#bfe0c8", "#fbe7a2", "#cfd6f0", "#f6c8d8"];
      let z = -L / 2, k = 0;
      while (z < L / 2 - 0.5) {
        const w = Math.min(L / 2 - z, 4.6 + r() * 2.6), h = 6.2 + r() * 2.8, x0 = FACADE_X, kind = k % 3 === 1 ? "house" : "shop";
        const brick = r() < 0.4, mat = brick ? (r() < 0.5 ? brickA : brickB) : rend, col = brick ? "#ffffff" : COLS[k % COLS.length];
        tile.box(mat, x0, PAVE_Y, z, x0 + 5, h, z + w, col);
        tile.box(paint, x0 - 0.12, h - 0.35, z, x0 + 0.1, h - 0.18, z + w, "#f8f2e4");                                   // cornice
        tile.box(paint, x0 - 0.06, h - 0.18, z + 0.05, x0 + 0.1, h + 0.35, z + w - 0.05, brick ? "#e8d8c0" : col);         // parapet
        if (r() < 0.7) { const cz = z + 0.6 + r() * (w - 1.2); tile.box(brickA, x0 + 0.8, h, cz - 0.3, x0 + 1.4, h + 1.1, cz + 0.3, "#ffffff"); for (const dz of [-0.14, 0.14]) tile.cyl(paint, 0.08, 0.08, 0.3, 10, TRS(x0 + 1.1, h + 1.25, cz + dz), "#c8643a"); }
        tile.box(paint, x0 - 0.1, PAVE_Y, z + 0.005, x0 + 0.02, h - 0.35, z + 0.14, "#f8f2e4");                           // a pilaster at the party wall
        // upper floors: sash windows with sills + lintels (+ window boxes)
        const nW = Math.max(2, Math.floor(w / 1.55)), sp = w / nW;
        for (let fl = 0; fl < 2; fl++) for (let i = 0; i < nW; i++) {
          const zc = z + sp * (i + 0.5), yc = 2.95 + fl * 2.0;
          if (yc + 0.7 > h - 0.4) continue;
          tile.add(quad(0.78, 1.2), hwin[(k + i + fl) % 4], TRS(x0 - 0.04, yc, zc, -Math.PI / 2));
          tile.box(paint, x0 - 0.12, yc - 0.7, zc - 0.5, x0, yc - 0.62, zc + 0.5, "#f8f2e4");
          tile.box(paint, x0 - 0.06, yc + 0.6, zc - 0.48, x0, yc + 0.72, zc + 0.48, "#f8f2e4");
          if ((i + fl + k) % 3 === 0) { tile.box(paint, x0 - 0.3, yc - 0.62, zc - 0.42, x0 - 0.12, yc - 0.44, zc + 0.42, "#8a5a36"); for (let p = 0; p < 4; p++) tile.add(lump(0.09, 0.1, 0.09, 50 + p + i * 7, 0.2, 10, true), leaf, TRS(x0 - 0.21, yc - 0.44, zc - 0.3 + p * 0.2), ["#e8556a", "#f2c24a", "#e8556a", "#ffffff"][p]); }
        }
        // the ground floor: a shopfront (window display, door, fascia sign, striped awning) or a house front (door, railings)
        const inStop = z + w > STOP_Z[0] && z < STOP_Z[1];
        if (kind === "shop") {
          const [name, bg, fg, wk] = SHOPS[k % SHOPS.length];
          tile.box(paint, x0 - 0.08, PAVE_Y, z + 0.14, x0, 2.62, z + w, "#2a3a4a");
          tile.add(quad(w - 1.45, 1.7), imat(So, { map: BX.shopWinTex(wk), self: [0.22, 0.2, 0.18] }), TRS(x0 - 0.1, 0.95, z + 0.22 + (w - 1.45) / 2, -Math.PI / 2));
          tile.box(paint, x0 - 0.16, -0.14, z + 0.2, x0 - 0.08, -0.06, z + w - 1.15, "#f8f2e4");
          tile.add(quad(0.9, 1.95), paint, TRS(x0 - 0.1, 0.72, z + w - 0.65, -Math.PI / 2), "#6a3a2a");                       // the door
          tile.add(quad(w - 0.5, 0.48), imat(So, { map: BX.shopSignTex(name, bg, fg), self: [0.12, 0.12, 0.12] }), TRS(x0 - 0.13, 2.36, z + w / 2 + 0.07, -Math.PI / 2));
          if (!inStop) {
            const aw = imat(So, { map: BX.awningTex(name, ["#e8443a", "#2a8a92", "#f2c24a"][k % 3], "#fbf6ea"), rim: 0.12 });
            const ag = new THREE.PlaneGeometry(w - 0.5, 1.15); ag.rotateY(-Math.PI / 2); ag.rotateZ(-1.1);
            tile.add(ag, aw, TRS(x0 - 0.54, 1.86, z + w / 2 + 0.07));
          }
        } else {
          tile.add(quad(1.0, 2.1), paint, TRS(x0 - 0.03, 0.8, z + 0.9, -Math.PI / 2), ["#2a6a8a", "#a8302a", "#2a7a4a"][k % 3]); // the front door
          tile.box(paint, x0 - 0.1, 1.85, z + 0.35, x0, 1.95, z + 1.45, "#f8f2e4");
          tile.box(stone, x0 - 0.5, PAVE_Y, z + 0.3, x0, PAVE_Y + 0.14, z + 1.5, "#d8d0c4");
          for (let i = 0; i < 2; i++) tile.add(quad(0.9, 1.3), hwin[(k + i) % 4], TRS(x0 - 0.04, 1.0, z + 2.1 + i * 1.2, -Math.PI / 2));
          tile.box(metal, x0 - 0.7, 0.52, z + 1.6, x0 - 0.68, 0.56, z + w - 0.1, "#2a2a32");                              // a front railing
          for (let zz = z + 1.6; zz < z + w - 0.1; zz += 0.14) tile.rod(metal, v3(x0 - 0.69, PAVE_Y, zz), v3(x0 - 0.69, 0.58, zz), 0.008, 4, "#2a2a32");
        }
        z += w; k++;
      }
      // pavement trees (pits) + lamp posts + a post box + a bench (all clear of the stop zone)
      for (const tz of [-15.5, 9.5]) {
        tile.box(stone, 2.55, PAVE_Y - 0.01, tz - 0.5, 3.45, PAVE_Y + 0.006, tz + 0.5, "#6a5a4a");
        tile.rod(bark, v3(3.0, PAVE_Y, tz), v3(3.0, 2.9, tz), 0.11, 8, "#6a4a32", 0.07);
        for (let i = 0; i < 6; i++) tile.add(lump(0.95, 0.9, 0.95, 300 + i + tz * 3, 0.16, 16, false), leaf, TRS(3.0 + Math.cos(i * 1.7) * 0.6, 3.6 + (i % 3) * 0.4, tz + Math.sin(i * 1.7) * 0.6), ["#5aa04a", "#6ab456", "#4a9442"][i % 3]);
      }
      for (const lz of [-9, 14.5]) {
        tile.rod(metal, v3(2.15, PAVE_Y, lz), v3(2.15, 3.6, lz), 0.05, 10, "#2a3440", 0.035);
        tile.rod(metal, v3(2.15, 3.55, lz), v3(1.75, 3.75, lz), 0.025, 6, "#2a3440");
        tile.lathe(paint, [[0.001, 0], [0.14, 0.02], [0.2, 0.12], [0.06, 0.2], [0.001, 0.22]], TRS(1.72, 3.6, lz), 14, "#2a3440");
        tile.sph(lampEm, TRS(1.72, 3.58, lz, 0, 0, 0, [0.1, 0.05, 0.1]), 10);
      }
      tile.cyl(paint, 0.24, 0.24, 1.05, 18, TRS(3.6, PAVE_Y + 0.52, 6.2), "#d8302a"); tile.sph(paint, TRS(3.6, PAVE_Y + 1.05, 6.2, 0, 0, 0, [0.25, 0.14, 0.25]), 14, "#d8302a");
      tile.box(paint, 3.345, PAVE_Y + 0.7, 6.0, 3.37, PAVE_Y + 0.76, 6.4, "#1a1a20");
      tile.box(paint, 3.8, PAVE_Y + 0.42, -12.2, 4.2, PAVE_Y + 0.48, -10.6, "#8a5a36"); tile.box(paint, 4.15, PAVE_Y + 0.48, -12.2, 4.22, PAVE_Y + 0.9, -10.6, "#8a5a36");
      for (const bz of [-12.1, -10.7]) tile.box(metal, 3.85, PAVE_Y, bz - 0.03, 4.2, PAVE_Y + 0.42, bz + 0.03, "#2a2a32");
    }
    // ---- LEFT: the park (railing, hedges, round trees, lamps, benches, flower beds) ----
    {
      for (let z = -L / 2; z < L / 2; z += 2.5) { tile.box(metal, -6.95, PAVE_Y, z, -6.9, PAVE_Y + 0.9, z + 0.05, "#2a2a32"); for (let i = 1; i < 10; i++) tile.rod(metal, v3(-6.925, PAVE_Y, z + i * 0.25), v3(-6.925, PAVE_Y + 0.85, z + i * 0.25), 0.01, 4, "#2a2a32"); }
      tile.box(metal, -6.95, PAVE_Y + 0.85, -L / 2, -6.9, PAVE_Y + 0.9, L / 2, "#2a2a32");
      for (let z = -L / 2; z < L / 2 - 0.5; z += 3.3) tile.add(lump(1.6, 0.85, 0.75, 700 + z, 0.18, 14, true), leaf, TRS(-7.7, PAVE_Y, z + 1.65, Math.PI / 2), Math.round(z) % 2 ? "#4a8a3a" : "#56963e");
      const T: [number, number, number][] = [[-10.5, -17, 1.25], [-12.5, -9, 1.5], [-9.6, -2, 1.1], [-13, 5, 1.6], [-10.2, 11.5, 1.3], [-12.2, 17.5, 1.2]];
      for (const [tx, tz, s] of T) {
        tile.rod(bark, v3(tx, PAVE_Y, tz), v3(tx, PAVE_Y + 2.4 * s, tz), 0.14 * s, 8, "#5a3e2c", 0.09 * s);
        for (let i = 0; i < 7; i++) tile.add(lump(1.2 * s, 1.1 * s, 1.2 * s, 400 + i + tz * 5, 0.15, 16, false), leaf, TRS(tx + Math.cos(i * 1.9) * 0.8 * s, PAVE_Y + 3.0 * s + (i % 3) * 0.45 * s, tz + Math.sin(i * 1.9) * 0.8 * s), ["#4e9a46", "#62ae4e", "#3f8a3c", "#7abc5a"][i % 4]);
      }
      for (const lz of [-12, 8]) {
        tile.rod(metal, v3(-5.4, PAVE_Y, lz), v3(-5.4, 3.6, lz), 0.05, 10, "#2a3440", 0.035);
        tile.rod(metal, v3(-5.4, 3.55, lz), v3(-5.0, 3.75, lz), 0.025, 6, "#2a3440");
        tile.lathe(paint, [[0.001, 0], [0.14, 0.02], [0.2, 0.12], [0.06, 0.2], [0.001, 0.22]], TRS(-4.97, 3.6, lz), 14, "#2a3440");
        tile.sph(lampEm, TRS(-4.97, 3.58, lz, 0, 0, 0, [0.1, 0.05, 0.1]), 10);
      }
      for (const bz of [-4, 15]) { tile.box(paint, -6.7, PAVE_Y + 0.42, bz - 0.8, -6.3, PAVE_Y + 0.48, bz + 0.8, "#8a5a36"); tile.box(paint, -6.75, PAVE_Y + 0.48, bz - 0.8, -6.68, PAVE_Y + 0.9, bz + 0.8, "#8a5a36"); }
      for (let i = 0; i < 9; i++) tile.add(lump(0.5, 0.3, 0.5, 900 + i, 0.3, 12, true), leaf, TRS(-8.6 - (i % 3) * 0.7, PAVE_Y + 0.02, -16 + i * 4.1), ["#e8556a", "#f2c24a", "#c86ae0"][i % 3]);
    }
    // ---- 4 copies (seamless along z) ----
    const proto = new THREE.Group(); tile.build(proto, false);
    for (const k of [-2, -1, 0, 1]) { const c = proto.clone(); c.position.z = k * L; this.street.add(c); }
    // the far backdrop (a hazy skyline + hills) beyond the park (NOINK)
    {
      const tex = BX.parkFarTex().clone(); tex.wrapS = THREE.RepeatWrapping; tex.repeat.set(4, 1); tex.needsUpdate = true;
      const far = new THREE.Mesh(new THREE.PlaneGeometry(4 * L, 9), new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false, depthWrite: false, color: new THREE.Color(1.0, 0.95, 1.0) }));
      far.rotation.y = Math.PI / 2; far.position.set(-48, 4.2, -L / 2); far.layers.set(NOINK); far.renderOrder = -0.5; this.street.add(far);
    }
  }

  // =========================================================================================== the BUS STOP (rides busAt.out)
  private buildStop() {
    const So = this.So, b = new Bat();
    const paint = imat(So, { spec: 25, specK: 0.15, rim: 0.06 }), metal = imat(So, { spec: 70, specK: 0.6, rim: 0.15 }), wood = imat(So, { spec: 30, specK: 0.2, rim: 0.08 });
    const [px, py, pz] = STOP_POLE_L;
    // the pole + flag (facing the road, both sides) + a round base
    b.rod(metal, v3(px, py, pz), v3(px, py + 2.75, pz), 0.04, 10, "#3a3a44");
    b.cyl(metal, 0.12, 0.14, 0.06, 14, TRS(px, py + 0.03, pz), "#3a3a44");
    const flag = imat(So, { map: BX.stopFlagTex(), self: [0.25, 0.25, 0.25], cut: true });
    b.add(quad(0.56, 0.7), flag, TRS(px - 0.045, py + 2.4, pz, -Math.PI / 2));
    b.add(quad(0.56, 0.7), flag, TRS(px + 0.045, py + 2.4, pz, Math.PI / 2));
    b.box(paint, px - 0.035, py + 2.05, pz - 0.27, px + 0.035, py + 2.75, pz + 0.27, "#ffffff");
    // the SHELTER (behind the stranger, x >= 2.6): back glass + timetable, roof + "BUS STOP 42" fascia, a side ad box, a bench
    const x0 = 2.65, x1 = 3.75, z0 = -1.75, z1 = 0.55, top = py + 2.3;
    for (const x of [x0, x1]) for (const z of [z0, z1]) b.rod(metal, v3(x, py, z), v3(x, top, z), 0.035, 8, "#2a3a4a");
    b.box(paint, x0 - 0.12, top, z0 - 0.15, x1 + 0.1, top + 0.08, z1 + 0.15, "#2a3a4a");                                   // roof
    b.box(paint, x0 - 0.14, top - 0.24, z0 - 0.15, x0 - 0.1, top + 0.08, z1 + 0.15, "#1e3a8a");                             // fascia
    b.add(quad(1.6, 0.27), imat(So, { map: BX.shopSignTex("BUS STOP 42", "#1e3a8a", "#ffd23a"), self: [0.25, 0.25, 0.25] }), TRS(x0 - 0.145, top - 0.08, (z0 + z1) / 2, -Math.PI / 2));
    b.box(metal, x1, py + 0.15, z0, x1 + 0.03, top - 0.1, z1, "#9ab8c8");                                                     // back panel (tinted glass)
    b.box(metal, x1 - 0.02, py + 1.1, z0, x1, py + 1.14, z1, "#2a3a4a");
    b.add(quad(0.46, 0.69), imat(So, { map: BX.timetableTex(), self: [0.18, 0.18, 0.18] }), TRS(x1 - 0.025, py + 1.55, z0 + 0.55, -Math.PI / 2));
    b.box(paint, x0 + 0.05, py + 0.3, z0 - 0.06, x1, top - 0.15, z0 - 0.02, "#2a3a4a");                                       // the side ad box
    b.add(quad(0.9, 1.5), imat(So, { map: BX.shelterAdTex(), self: [0.5, 0.5, 0.5] }), TRS((x0 + x1) / 2 + 0.02, py + 1.2, z0 + 0.005));
    b.box(wood, x1 - 0.45, py + 0.45, z0 + 0.2, x1 - 0.05, py + 0.5, z1 - 0.2, "#c8843a");                                    // the bench
    for (const z of [z0 + 0.35, z1 - 0.35]) b.box(metal, x1 - 0.4, py, z - 0.02, x1 - 0.1, py + 0.45, z + 0.02, "#2a3a4a");
    b.cyl(paint, 0.16, 0.14, 0.62, 16, TRS(px + 0.75, py + 0.31, pz + 0.45), "#2a6a4a");                                     // a litter bin
    b.build(this.stop, false);
  }

  update(id: number, t: number, f: number) {
    const bz = busAt(id, t);
    this.street.position.z = -(((bz.drive % L) + L) % L);
    this.stop.visible = bz.out < 90; this.stop.position.z = bz.out;
    const rg = rigAt(RIGS, id, f) ?? (RIGS.bus as Rig), sun = worldSun(id);
    const S = this.S, So = this.So;
    // interior: the sun (front-left) through the LEFT window strip (10 bays split by the pillars) + the windscreen; shadow map on
    S.u.uMapK.value = 1; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.15; S.u.uSpSh.value = 0; S.u.uDK.value = 0; S.u.uAO.value = 0.5;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    const zc = (PILLARS[0] + PILLARS[PILLARS.length - 1]) / 2, hw = (PILLARS[0] - PILLARS[PILLARS.length - 1]) / 2;
    setAperture(S, 0, { c: v3(BUS[0] - X1, BUS[1] + (WIN.y0 + WIN.y1) / 2, BUS[2] + zc), n: v3(1, 0, 0), u: v3(0, 0, 1), v: v3(0, 1, 0), hw, hh: (WIN.y1 - WIN.y0) / 2 - 0.02, bays: PILLARS.length - 1, pier: PH, arch: false, cols: 0, rows: 0, bar: 0 });
    setAperture(S, 1, { c: v3(BUS[0], BUS[1] + 1.55, BUS[2] + D.frontZ), n: v3(0, 0, -1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: 1.12, hh: 0.55, bays: 1, pier: 0, arch: false, cols: 0, rows: 0, bar: 0 });
    (S.u.uLf.value as THREE.Vector3[]).forEach((q) => q.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...BUS);
    (S.u.uBA0.value as THREE.Vector3).set(-X1, 0, D.rearZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, D.frontZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    // the passing park trees' shadows while driving (soft bands, scaled by speed; none once stopped)
    (S.u.uBand.value as THREE.Vector4).set(BUS[2] - bz.drive, 5.5, 0, 0.42 * bz.speed);
    const W = (x: number, y: number, z: number) => v3(BUS[0] + x, BUS[1] + y, BUS[2] + z);
    const L2: LDef[] = [
      { p: W(0.7, 0.9, -1.0), c: rg.bounce, r: 2.6 },                                    // bounce off the sunlit right seats
      { p: W(0.7, 0.9, -4.5), c: rg.bounce, r: 2.6 },
      { p: W(0.0, 1.6, 3.2), c: rg.fill, r: 4.5 },                                       // the windscreen's cool fill
      { p: W(-0.64, 2.1, -1.5), c: rg.lamp, r: 2.4 }, { p: W(0.64, 2.1, -1.5), c: rg.lamp, r: 2.4 },
      { p: W(-0.64, 2.1, -5.5), c: rg.lamp, r: 2.4 }, { p: W(0.64, 2.1, -5.5), c: rg.lamp, r: 2.4 },
      { p: W(0.0, 1.5, -8.6), c: rg.fill.map((v) => v * 0.8) as C3, r: 2.4 },            // the rear window's sky
    ];
    setLights(S, L2, rg.au, rg.ad);
    (this.lightM.uniforms.uEm.value as THREE.Vector3).set(1.6 * rg.em, 1.5 * rg.em, 1.3 * rg.em);
    // outside: an open rig (the sun everywhere + the world shadow map: the bus's own long shadow on the right pavement)
    So.u.uMapK.value = 1; So.u.uOpen.value = 1; So.u.uTT.value = t; So.u.uFogCap.value = 0.5; So.u.uAO.value = 0;
    (So.u.uSD.value as THREE.Vector3).copy(sun); (So.u.uSC.value as THREE.Vector3).set(...rg.osun);
    setAperture(So, 0, null); setAperture(So, 1, null);
    (So.u.uO.value as THREE.Vector3).set(...BUS);
    setLights(So, [], rg.oau, rg.oad);
  }
}

// ---- small local textures ----
const noSnoreTex = () => ctex("ywNoSnore", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#e8302a"; g.lineWidth = 22; g.beginPath(); g.arc(128, 128, 108, 0, Math.PI * 2); g.stroke();
  g.fillStyle = "#22182a"; g.font = "900 96px 'DejaVu Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("Zz", 128, 132);
  g.strokeStyle = "#e8302a"; g.lineWidth = 22; g.beginPath(); g.moveTo(52, 52); g.lineTo(204, 204); g.stroke();
});
const stopBtnTex = () => ctex("ywStopBtn", 128, 64, (g) => { g.fillStyle = "#ffd23a"; g.fillRect(0, 0, 128, 64); g.fillStyle = "#22182a"; g.font = "900 40px 'DejaVu Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("STOP", 64, 34); });
