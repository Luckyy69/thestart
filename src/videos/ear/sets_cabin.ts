// OWNER: sets agent. The airliner CABIN at golden hour (shots 1, 3, 6), local to PLANE = (0,0,0) (story.ts header).
// A small, friendly 2+2 cabin: curved cream sidewalls with an OVAL window per row (bevelled surrounds, a few half-pulled
// blinds), overhead bins (latches, a sticker), the service strip under the bins, a lit FASTEN SEAT BELT sign, blue
// cloud-pattern seats with white BEAN AIR headrest covers + armrests, a carpet with a dotted aisle-light strip, the
// galley curtain on the bulkhead (behind the cameras) and the rear lavatory. BEAN's row (front, left): his window seat +
// the empty aisle seat with his backpack, a plush airplane and the SKY HIGH magazine; a paper cup on the aisle armrest
// slides aft as the plane climbs (shot 1).
// Outside: big emissive VIEW planes beyond both walls (a sky + a sea of clouds; tilted: we are climbing nose-up; in shot
// 1 the clouds sink with hookAt.climb; shot 6 swaps in the sunset view) + the low sun disc on the sun side.
// Light: its OWN shader rig (sets_kit imat): the frozen world sun enters ONLY through the left oval windows (an analytic
// oval aperture per row, minus the blinds): oval sun patches on the seats, the armrests, the aisle + the right side; blue
// sky ambient, warm window glows, a warm cove light; rigs per look (cabin / peak / dusk).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { SHOTS, PLANE, hookAt, Look } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, LSet, lset, imat, setLights, setAperture, emissive, ellPts, shapeWall, rectPts, funnel, sweepZ, curtain, LDef } from "./sets_kit";
import * as TX from "./sets_tex";
import { CABIN, ROW_Z, SEAT_X, WIN_Z, WINDOWS, worldSun, rigAt } from "./sets_layout";

const C = CABIN, X = C.wallX;
/** window geometry: the wall hole (outer bevel), the clear opening (inner, == WINDOWS w/h), the bevel depth */
const WO = { a: 0.175, b: 0.24 }, WI = { a: 0.13, b: 0.18 }, WD = 0.06, WY = 1.05, BAND = [0.6, 1.5];
const BLINDS = { l: WINDOWS.filter((w) => w.place === "plane" && w.n[0] > 0).map((w) => w.blind ?? 0), r: WINDOWS.filter((w) => w.place === "plane" && w.n[0] < 0).map((w) => w.blind ?? 0) };
/** the bins: underside y, door aisle-edge x (abs), top y; door segment boundaries (z) */
const BIN = { y0: 1.62, x: 0.84, y1: 2.02 };
const BIN_SEGS = [C.bulkZ, 0.7, -1.0, -2.7, -4.4, C.rearZ + 0.02];
/** the cup on the aisle armrest of BEAN's row (slides aft with the climb) */
const CUP = { x: -0.31, y: 0.665, z: 0.07 };

type Rig = { au: C3; ad: C3; sun: C3; bounce: C3; fill: C3; cove: C3; out: C3; win: number; belt: number };
const R0: Rig = { au: [0, 0, 0], ad: [0, 0, 0], sun: [0, 0, 0], bounce: [0, 0, 0], fill: [0, 0, 0], cove: [0, 0, 0], out: [1, 1, 1], win: 0, belt: 1 };
const RIGS: Partial<Record<Look, Rig>> = {
  // golden hour: honey sun through the left ovals, clear blue cabin shade, a warm cove glow
  cabin: { ...R0, au: [0.3, 0.4, 0.7], ad: [0.2, 0.16, 0.15], sun: [3.9, 2.7, 1.45], bounce: [0.42, 0.27, 0.12], fill: [0.08, 0.1, 0.17], cove: [0.34, 0.27, 0.17], out: [1, 1, 1], win: 1, belt: 1 },
  // THE PEAK: a hard pop-art CYAN key through the windows, the cabin drops into magenta-navy
  peak: { ...R0, au: [0.08, 0.13, 0.36], ad: [0.2, 0.04, 0.2], sun: [1.5, 3.8, 5.0], bounce: [0.06, 0.3, 0.46], fill: [0.26, 0.05, 0.3], cove: [0.12, 0.08, 0.3], out: [0.55, 1.05, 1.3], win: 1.2, belt: 1.2 },
  // the button: the sun almost down: deep orange-pink through the ovals, a cool blue cabin
  dusk: { ...R0, au: [0.2, 0.26, 0.6], ad: [0.18, 0.11, 0.14], sun: [4.2, 1.8, 1.05], bounce: [0.46, 0.2, 0.13], fill: [0.07, 0.08, 0.2], cove: [0.38, 0.25, 0.16], out: [1, 1, 1], win: 1.1, belt: 1 },
};

export class Cabin {
  root = new THREE.Group(); S: LSet = lset();
  casters: THREE.Mesh[] = [];
  viewL: THREE.Mesh; viewR: THREE.Mesh; sunM: THREE.Mesh; texDay: THREE.Texture; texDusk: THREE.Texture; texDayR: THREE.Texture; texDuskR: THREE.Texture;
  emMat: THREE.ShaderMaterial; beltMat: THREE.MeshBasicMaterial; cup = new THREE.Group();
  constructor() {
    const R = this.root, S = this.S;
    R.position.set(...PLANE);
    const b = new Bat(), fu = new Bat(), cs = new Bat(), nk = new Bat(), hull = new Bat(); // hull: casts into the world shadow map
    const plastic = TX.plasticTex(), wallM = imat(S, { map: plastic, spec: 40, specK: 0.15 }), binM = imat(S, { map: plastic, spec: 60, specK: 0.3 });
    const carpet = imat(S, { map: TX.carpetTex(), rep: [1.2, 1.2] }), fabric = imat(S, { map: TX.fabricTex(), rep: [2, 2], rim: 0.25 });
    const white = imat(S, { spec: 20, specK: 0.1, rim: 0.2 }), grey = imat(S, { spec: 60, specK: 0.4 }), metal = imat(S, { spec: 90, specK: 0.9 });
    const gloss = imat(S, { spec: 80, specK: 0.5, rim: 0.2 }), cloth = imat(S, { rim: 0.3 }), plush = imat(S, { rim: 0.45 });
    this.emMat = imat(S, { col: "#000000", em: [1, 1, 1] });
    const CREAM = "#f4ecdc", CREAM2 = "#ece2d0", DARK = "#3a3c48";
    // ---------------- floor: carpet (left / aisle runner / right), the dotted aisle-light strip ----------------
    b.add(flat(-X + 0.08, C.rearZ, C.aisle0, C.bulkZ, 0), carpet, undefined, "#7a8ac8");
    b.add(flat(C.aisle0, C.rearZ, C.aisle1, C.bulkZ, 0), carpet, undefined, "#5a6ab8");
    b.add(flat(C.aisle1, C.rearZ, X - 0.08, C.bulkZ, 0), carpet, undefined, "#7a8ac8");
    for (let z = C.rearZ + 0.3; z < C.bulkZ - 0.2; z += 0.425) for (const s of [-1, 1]) fu.rbox(this.emMat, 0.022, 0.012, 0.06, 0.005, TRS(s * 0.262, 0.006, z), "#fff2c8", 1);
    // ---------------- side walls: curved lower wall, the window band (oval holes + bevels), the upper curve ----------------
    for (const s of [-1, 1]) {
      const lower: [number, number][] = [[1.42, 0], [1.46, 0.16], [1.49, 0.38], [1.5, BAND[0]]].map(([x, y]) => [s * x, y]);
      hull.add(sweepZ(lower, C.rearZ, C.bulkZ), wallM, undefined, CREAM2);
      fu.box(grey, s * 1.415, 0, C.rearZ, s * 1.43, 0.09, C.bulkZ, "#8a8a94"); // kick strip (air-return grille line)
      const holes = WIN_Z.map((z) => ellPts(z, WY, WO.a, WO.b, 40));
      hull.add(shapeWall(rectPts(C.rearZ, C.bulkZ, BAND[0], BAND[1]), holes, (u, v) => v3(s * X, v, u)), wallM, undefined, CREAM);
      const upper: [number, number][] = [[1.5, BAND[1]], [1.495, 1.55], [1.48, 1.59], [1.46, BIN.y0]].map(([x, y]) => [s * x, y]);
      hull.add(sweepZ(upper, C.rearZ, C.bulkZ), wallM, undefined, CREAM);
      WIN_Z.forEach((z, i) => {
        // the bevelled plastic surround: a funnel from the wall hole to the clear opening (6 cm out)
        hull.add(funnel(ellPts(z, WY, WO.a, WO.b, 40), ellPts(z, WY, WI.a, WI.b, 40), 0, WD, (u, v, d) => v3(s * (X + d), v, u)), wallM, undefined, "#e4dccc");
        // a thin grey liner ring round the clear opening (the window's inner pane frame)
        b.add(funnel(ellPts(z, WY, WI.a, WI.b, 40), ellPts(z, WY, WI.a * 0.97, WI.b * 0.97, 40), WD, WD + 0.03, (u, v, d) => v3(s * (X + d), v, u)), grey, undefined, "#9a9aa6");
        // the BLIND (a cream plastic slab across the top of the opening, a grip lip at its bottom edge)
        const bl = (s < 0 ? BLINDS.l : BLINDS.r)[i];
        if (bl > 0.01) {
          const yb = WY + WI.b - 2 * WI.b * bl, pts: THREE.Vector2[] = [];
          const t0 = Math.asin(Math.max(-1, Math.min(1, (yb - WY) / WI.b)));
          for (let k = 0; k <= 24; k++) { const t = t0 + ((Math.PI - 2 * t0) * k) / 24; pts.push(new THREE.Vector2(z + Math.cos(t) * WI.a * 1.01, WY + Math.sin(t) * WI.b * 1.01)); }
          hull.add(shapeWall(pts, [], (u, v) => v3(s * (X + WD - 0.008), v, u)), wallM, undefined, "#f8f2e6");
          const hx = Math.cos(t0) * WI.a * 0.9;
          fu.rod(grey, v3(s * (X + WD - 0.014), yb + 0.006, z - hx), v3(s * (X + WD - 0.014), yb + 0.006, z + hx), 0.007, 6, "#c8c0b0");
        }
      });
      // panel seams between the windows
      for (let k = 0; k < WIN_Z.length; k++) { const z = WIN_Z[k] - 0.425; fu.box(grey, s * (X - 0.004), BAND[0] + 0.05, z - 0.004, s * (X + 0.001), BAND[1] - 0.04, z + 0.004, "#cfc6b4"); }
      // ---------------- the overhead BINS: underside (service strip), the rounded door, seams, latches ----------------
      const door: [number, number][] = [[BIN.x, BIN.y0], [BIN.x - 0.04, 1.69], [BIN.x - 0.058, 1.8], [BIN.x - 0.045, 1.91], [BIN.x + 0.01, BIN.y1]].map(([x, y]) => [s * x, y]);
      hull.add(sweepZ(door, C.rearZ, C.bulkZ, 1), binM, undefined, "#f6f0e2");
      fu.box(grey, s * BIN.x - 0.01, BIN.y0 - 0.012, C.rearZ, s * BIN.x + 0.01, BIN.y0 + 0.004, C.bulkZ, "#b8b4ac"); // the grey bottom trim
      for (let k = 1; k < BIN_SEGS.length - 1; k++) {
        const z = BIN_SEGS[k];
        fu.add(sweepZ(door.map(([x, y]) => [x - s * 0.004, y]), z - 0.006, z + 0.006), grey, undefined, "#a8a296");
      }
      for (let k = 0; k < BIN_SEGS.length - 1; k++) {
        const zm = (BIN_SEGS[k] + BIN_SEGS[k + 1]) / 2;
        cs.rbox(gloss, 0.03, 0.03, 0.16, 0.01, TRS(s * (BIN.x - 0.05), BIN.y0 + 0.045, zm), DARK, 2);
        fu.box(grey, s * (BIN.x - 0.058), BIN.y0 + 0.03, zm - 0.06, s * (BIN.x - 0.04), BIN.y0 + 0.06, zm + 0.06, "#2a2c34");
      }
      // the service strip under the bins (one panel per row)
      const psu = imat(S, { map: TX.psuTex(), spec: 30, specK: 0.15 });
      for (const z of ROW_Z) {
        const g = new THREE.PlaneGeometry(0.85, 1.46 - BIN.x); g.rotateX(Math.PI / 2); if (s > 0) g.rotateY(Math.PI);
        b.add(g, psu, TRS(s * (BIN.x + 1.46) / 2, BIN.y0 - 0.001, z - 0.05, s < 0 ? Math.PI / 2 : Math.PI / 2));
      }
      b.add(flat(Math.min(s * BIN.x, s * 1.46), C.rearZ, Math.max(s * BIN.x, s * 1.46), C.bulkZ, BIN.y0 + 0.002), binM, undefined, "#d8d0c0"); // above the strips (hidden backing)
      // the warm cove light strip along the bin tops
      fu.box(this.emMat, s * (BIN.x + 0.0), BIN.y1 - 0.004, C.rearZ, s * (BIN.x + 0.03), BIN.y1 + 0.01, C.bulkZ, "#ffe2b0");
    }
    // the sticker on a left bin door (shot 1 sees it over the rows)
    nk.add(new THREE.CircleGeometry(0.045, 24), imat(S, { map: TX.stickerTex(), cut: true, self: [0.08, 0.08, 0.08] }), MM(TRS(-(BIN.x - 0.061), 1.79, -1.55, Math.PI / 2), TRS(0, 0, 0, 0, 0, 0.25)));
    // ---------------- ceiling: a shallow cream arch between the bins ----------------
    {
      const arch: [number, number][] = [];
      for (let k = 0; k <= 12; k++) { const x = -BIN.x - 0.02 + (k / 12) * (2 * BIN.x + 0.04); arch.push([x, BIN.y1 + 0.02 + (C.ceilY - BIN.y1 - 0.02) * (1 - (x / (BIN.x + 0.02)) ** 2)]); }
      b.add(sweepZ(arch, C.rearZ, C.bulkZ), wallM, undefined, "#fbf6ec");
      // the hanging FASTEN SEAT BELT sign (two of them down the cabin), lit
      this.beltMat = new THREE.MeshBasicMaterial({ map: TX.beltSignTex(), color: new THREE.Color(1, 1, 1), fog: false });
      for (const z of [-1.45, -3.9]) {
        cs.rbox(gloss, 0.42, 0.12, 0.07, 0.015, TRS(-0.18, 1.97, z), "#d8d4cc", 2);
        fu.box(grey, -0.2, 2.03, z - 0.01, -0.16, C.ceilY, z + 0.01, "#a8a49c");
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.095), this.beltMat); m.position.set(-0.18, 1.97, z + 0.0365); m.layers.set(NOINK); m.frustumCulled = false; R.add(m);
      }
    }
    // ---------------- the bulkhead (behind the cameras: the galley curtain) + the rear wall (lavatory) ----------------
    b.add(shapeWall(rectPts(-X, X, 0, C.ceilY + 0.05), [rectPts(-0.42, 0.42, 0, 1.95)], (u, v) => v3(u, v, C.bulkZ)), wallM, undefined, CREAM2);
    b.add(curtain(-0.44, 0.44, 0.0, 1.95, C.bulkZ - 0.04, 0.025, 22, 1.3), imat(S, { map: TX.curtainTex(), rim: 0.3 }));
    fu.rod(metal, v3(-0.45, 1.95, C.bulkZ - 0.04), v3(0.45, 1.95, C.bulkZ - 0.04), 0.01, 6, "#b8b8c0");
    hull.add(shapeWall(rectPts(-X, X, 0, C.ceilY + 0.05), [], (u, v) => v3(u, v, C.rearZ)), wallM, undefined, CREAM2);
    b.add(new THREE.PlaneGeometry(0.62, 1.95), imat(S, { map: TX.lavTex(), spec: 30, specK: 0.2 }), TRS(-0.52, 0.975, C.rearZ + 0.006));
    b.add(curtain(0.0, 0.9, 0.0, 1.95, C.rearZ + 0.08, 0.025, 22, 2.1), imat(S, { map: TX.curtainTex(), rim: 0.3 }));
    // ---------------- SEATS: 7 rows x 2+2 (fabric, white headrest covers, armrests, legs) ----------------
    const coverM = imat(S, { map: TX.headrestTex(), spec: 20, specK: 0.1 });
    ROW_Z.forEach((z) => {
      for (const x of SEAT_X) {
        cs.rbox(fabric, 0.44, 0.12, 0.47, 0.045, TRS(x, 0.39, z + 0.03), "#ffffff", 3);                                // cushion
        cs.rbox(fabric, 0.44, 0.75, 0.11, 0.05, TRS(x, 0.79, z - 0.375, 0, -0.12), "#ffffff", 3);                       // seat back (reclined a touch)
        cs.rbox(grey, 0.42, 0.7, 0.03, 0.015, TRS(x, 0.79, z - 0.44, 0, -0.12), "#5a5c68", 2);                         // the plastic back shell
        cs.rbox(white, 0.38, 0.21, 0.016, 0.006, TRS(x, 1.02, z - 0.338, 0, -0.12), "#fbf8f0", 2);                     // headrest cover
        fu.plane(coverM, 0.34, 0.2, TRS(x, 1.02, z - 0.328, 0, -0.12));                                                 // ... its logo face
      }
      for (const side of [-1, 1]) {
        for (const ax of [0.31, 0.8, 1.29]) {
          const x = side * ax;
          cs.rbox(gloss, 0.055, 0.05, 0.42, 0.02, TRS(x, 0.64, z - 0.06), "#4a4c58", 2);                                // armrest
          cs.box(grey, x - 0.014, 0.34, z - 0.3, x + 0.014, 0.62, z + 0.08, ax === 1.29 ? "#5a5c68" : "#6a6c78");        // side panel
        }
        for (const lx of [0.42, 1.18]) {                                                                                 // legs + foot rails
          const x = side * lx;
          cs.box(metal, x - 0.02, 0, z - 0.02, x + 0.02, 0.34, z + 0.02, "#8a8c96");
          cs.box(metal, x - 0.018, 0, z - 0.28, x + 0.018, 0.03, z + 0.22, "#7a7c86");
        }
        cs.box(metal, side * 0.3, 0.3, z - 0.02, side * 1.3, 0.34, z + 0.02, "#7a7c86");                               // cross beam
      }
    });
    // ---------------- BEAN's row: the empty aisle seat: backpack, plush airplane, the SKY HIGH magazine; the cup ----------------
    {
      const ax = -0.55, cy = 0.45;
      cs.rbox(cloth, 0.3, 0.36, 0.17, 0.06, TRS(ax + 0.02, cy + 0.18, -0.2, 0.12, -0.18), "#f08a2a", 3);               // backpack body
      cs.rbox(cloth, 0.22, 0.17, 0.06, 0.03, TRS(ax + 0.03, cy + 0.11, -0.105, 0.12, -0.18), "#e86a1a", 3);            // front pocket
      cs.rbox(cloth, 0.28, 0.1, 0.19, 0.04, TRS(ax + 0.02, cy + 0.34, -0.215, 0.12, -0.25), "#d85a1a", 3);             // flap
      fu.rod(metal, v3(ax - 0.06, cy + 0.15, -0.075), v3(ax + 0.1, cy + 0.16, -0.06), 0.004, 4, "#f4d040");             // zip
      // the plush AIRPLANE riding on top of the backpack (white, a blue stripe, button eyes)
      const p = v3(ax + 0.04, cy + 0.44, -0.16);
      cs.sph(plush, MM(TRS(p.x, p.y, p.z, 0.5), TRS(0, 0, 0, 0, 0, 0, [0.065, 0.06, 0.13])), 14, "#f8f6f0");
      cs.sph(plush, MM(TRS(p.x, p.y, p.z, 0.5), TRS(0, 0.0, 0.0, 0, 0, 0, [0.067, 0.025, 0.12])), 12, "#4a7ae0");
      cs.rbox(plush, 0.3, 0.025, 0.08, 0.012, MM(TRS(p.x, p.y - 0.01, p.z, 0.5), TRS(0, 0, -0.01)), "#f8f6f0", 2);
      cs.rbox(plush, 0.025, 0.08, 0.06, 0.012, MM(TRS(p.x, p.y, p.z, 0.5), TRS(0, 0.06, -0.1)), "#e8343c", 2);
      for (const sx of [-1, 1]) cs.sph(gloss, MM(TRS(p.x, p.y, p.z, 0.5), TRS(sx * 0.03, 0.025, 0.115, 0, 0, 0, 0.012)), 8, "#151515");
      cs.sph(plush, MM(TRS(p.x, p.y, p.z, 0.5), TRS(0, -0.005, 0.13, 0, 0, 0, [0.02, 0.012, 0.012])), 8, "#f08aa0");
      // the magazine on the cushion's front corner
      b.add(new THREE.PlaneGeometry(0.17, 0.235), imat(S, { map: TX.magazineTex(), spec: 60, specK: 0.4 }), MM(TRS(ax + 0.08, cy + 0.008, 0.12, 0.35), TRS(0, 0, 0, 0, -Math.PI / 2)));
      fu.box(white, -0.09, -0.008, -0.12, 0.09, -0.002, 0.12, "#f4f0e8", MM(TRS(ax + 0.08, cy + 0.008, 0.12, 0.35), TRS(0.005, 0, 0.003)));
      // the paper cup (own group: it slides on the climb)
      const cb = new Bat();
      cb.lathe(white, [[0.001, 0], [0.026, 0], [0.034, 0.085], [0.036, 0.09], [0.001, 0.09]], TRS(0, 0, 0), 20, "#fbf8f2");
      cb.lathe(gloss, [[0.0302, 0.02], [0.0332, 0.06]], TRS(0, 0, 0), 20, "#3a6ad8");
      cb.add(new THREE.CircleGeometry(0.032, 20), gloss, TRS(0, 0.078, 0, 0, -Math.PI / 2), "#6a3a1a");
      this.cup.position.set(CUP.x, CUP.y, CUP.z); R.add(this.cup); cb.build(this.cup, true);
    }
    // ---------------- OUTSIDE: the view planes (left: sun side; right: the cooler side) + the sun disc ----------------
    {
      const mk = (tex: THREE.Texture) => { const t = tex.clone(); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
      this.texDay = mk(TX.viewTex(false)); this.texDusk = mk(TX.viewTex(true)); this.texDayR = mk(TX.viewTex(false)); this.texDuskR = mk(TX.viewTex(true));
      const viewGeo = (u0: number) => { // 42 m along z, 18 m tall; the texture is 14 m wide, 6 m tall (v 0.5 = horizon at y 0)
        const g = new THREE.PlaneGeometry(42, 18), uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) uv.setXY(i, u0 + p.getX(i) / 14, 0.5 + p.getY(i) / 6);
        return g;
      };
      this.viewL = emissive(R, this.texDay, 0, 0, MM(TRS(-4.2, 1.0, -9, Math.PI / 2), TRS(0, 0, 0)), 1, viewGeo(0.13));
      this.viewR = emissive(R, this.texDayR, 0, 0, MM(TRS(4.2, 1.0, -9, -Math.PI / 2), TRS(0, 0, 0)), 1, viewGeo(0.61));
      const sm = new THREE.MeshBasicMaterial({ map: TX.sunTex(), color: new THREE.Color(1.2, 1.0, 0.8), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
      this.sunM = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), sm); this.sunM.layers.set(NOINK); this.sunM.frustumCulled = false; this.sunM.renderOrder = 2; R.add(this.sunM);
    }
    b.build(R); fu.build(R, false); nk.build(R, false, NOINK);
    this.casters = [...cs.build(R, true), ...hull.build(R, true)];
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = rigAt(RIGS, id, f) ?? (RIGS.cabin as Rig), sun = worldSun(id);
    S.u.uMapK.value = 1;
    for (const m of this.casters) m.castShadow = true;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    // the left windows = one strip of 7 oval bays (pier = half the gap between windows), blinds per bay (aft -> fore)
    const zc = (WIN_Z[0] + WIN_Z[WIN_Z.length - 1]) / 2, pitch = WIN_Z[0] - WIN_Z[1], hw = (pitch * WIN_Z.length) / 2;
    setAperture(S, 0, { c: v3(-X - WD, WY, zc), n: v3(1, 0, 0), u: v3(0, 0, 1), v: v3(0, 1, 0), hw, hh: WI.b, bays: WIN_Z.length, pier: pitch / 2 - WI.a, arch: "oval", cols: 0, rows: 0, bar: 0 });
    setAperture(S, 1, null);
    const bl = S.u.uBl.value as number[];
    for (let i = 0; i < 8; i++) bl[i] = i < WIN_Z.length ? BLINDS.l[WIN_Z.length - 1 - i] : 0;
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    S.u.uDK.value = 0;
    (S.u.uO.value as THREE.Vector3).set(...PLANE);
    (S.u.uBA0.value as THREE.Vector3).set(-X, 0, C.rearZ); (S.u.uBA1.value as THREE.Vector3).set(X, C.ceilY, C.bulkZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.55; S.u.uTT.value = t; S.u.uFogCap.value = 0.3; S.u.uSpSh.value = 0;
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const sc = rg.sun, bo = rg.bounce, cv = rg.cove;
    const L: LDef[] = WIN_Z.map((z, i) => { const k = 0.15 * rg.win * (1 - 0.7 * BLINDS.l[i]); return { p: v3(-X + 0.16, WY - 0.04, z + 0.08), c: [sc[0] * k, sc[1] * k * 0.92, sc[2] * k * 0.8] as C3, r: 0.6 }; });
    L.push({ p: v3(0.0, 1.95, 0.6), c: cv, r: 2.2 }, { p: v3(0.0, 1.95, -3.2), c: cv, r: 2.4 });                      // the cove light
    L.push({ p: v3(0.7, 0.7, -1.2), c: bo, r: 2.4 });                                                                 // bounce off the sunlit right seats
    L.push({ p: v3(-0.3, 1.5, 2.1), c: rg.fill, r: 3.0 });                                                            // a cool fill from the front
    setLights(S, L, rg.au, rg.ad);
    (this.emMat.uniforms.uEm.value as THREE.Vector3).set(1.6 * cv[0] / 0.34, 1.5 * cv[1] / 0.27, 1.2 * cv[2] / 0.17);
    this.beltMat.color.setScalar(1.25 * rg.belt);
    // the outside: climbing (shot 1: the clouds sink), nose-up tilt; dusk swaps the view
    const climb = id === 1 ? hookAt(id, t).climb : 1, dusk = SHOTS[id - 1].look === "dusk";
    for (const [m, sgn] of [[this.viewL, -1], [this.viewR, 1]] as [THREE.Mesh, number][]) {
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.map = dusk ? (sgn < 0 ? this.texDusk : this.texDuskR) : sgn < 0 ? this.texDay : this.texDayR;
      mat.map.offset.set(0, 0.03 + 0.045 * climb);
      mat.color.setRGB(0.62 * rg.out[0] * (sgn > 0 ? 0.92 : 1.05), 0.62 * rg.out[1] * (sgn > 0 ? 0.97 : 1.0), 0.62 * rg.out[2] * (sgn > 0 ? 1.08 : 0.96));
      m.rotation.set(0, sgn * -Math.PI / 2, 0); m.rotateZ(0.1 * sgn);
    }
    // the low sun disc beyond the left windows, along the frozen sun direction
    const o = v3(-0.8, WY, -2.0), k = (-4.1 - o.x) / Math.min(-0.05, sun.x);
    this.sunM.visible = sun.x < -0.2;
    this.sunM.position.copy(o).addScaledVector(sun, k); this.sunM.lookAt(o); this.sunM.scale.setScalar(k * 0.32);
    (this.sunM.material as THREE.MeshBasicMaterial).color.setRGB(1.1 * rg.out[0], (dusk ? 0.6 : 0.85) * rg.out[1], (dusk ? 0.4 : 0.6) * rg.out[2]);
    // the cup slides aft a little as the nose comes up (settled from shot 3 on)
    this.cup.position.set(CUP.x, CUP.y, CUP.z - 0.07 * climb * climb);
    this.cup.rotation.set(-0.06 * climb, 0, 0);
  }
}
