// OWNER: agent b (interior). THE CAFÉ TERRACE props (shots 1, 5, 6, 9; WORLD coords = CAFE + local; pure functions of (id, t)):
//   BEAN's round BISTRO TABLE (TABLE_L, TABLE_Y, TABLE_R): a cast-iron foot (hidden) under a long red/white GINGHAM cloth that
//     drapes to the floor in soft folds (it hides the seated legs); a little glass vase with ONE daisy (back-right, below every
//     face); a water glass; BEAN's PLATE at PLATE_L (porcelain, blue rim): EMPTY with crumbs + a knife beside it in shots 1-6 (BEAN
//     holds the fork: cast), the SANDWICH on it in shot 9 until PICK_F (a camera-facing card painted with fx_port drawSandwich,
//     exported SANDWICH_AT / SANDWICH_W so cast's in-hand sandwich starts at the same spot), crumbs after; the partner's plate +
//     glass in shot 9 only.
//   TWO BENTWOOD BISTRO CHAIRS: BEAN's under his seat point BEAN_L, the partner's under PAL_L (both turned toward the table).
//   THE HANGRY-METER (METER_L; dial centre METERP_L facing +z, METER_D = PORTAL 1's OUT FACE): the shared DialUnit (fx_port
//     drawDial "hangry" on a crisp 2048 Dyn, a chrome ring, a housing drum, a glass dome) on a cast-iron stand (a yoke + a domed
//     foot). Needle = story meterAt(f), ping = hookAt.ping. It RATTLES on hookAt.growl (a frame-pair tilt + hop, the plate jiggles
//     too). Nothing above the dial: the portal push keeps the watermark corner clear (a topper there would put letters in it).
import * as THREE from "three";
import { CAFE, V3, FPS, TABLE_L, TABLE_Y, TABLE_R, METER_L, METERP_L, METER_D, PLATE_L, PAL_L, BEAN_L, PICK_F, SHOTS, meterAt, hookAt, smooth } from "./story";
import { Batch, tmat, cylY, cylZ, sph, rod3, glassMesh } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { DialUnit } from "./body_dial";
import { ginghamTex, plateTex } from "./props_art";
import { drawSandwich } from "./fx_port";
import { ctex } from "../bridge/paint";

const W = (x: number, y: number, z: number): V3 => [CAFE[0] + x, CAFE[1] + y, CAFE[2] + z];
// ---------------- contracts (world) ----------------
/** the plate centre on the cloth (world) */
export const PLATE_AT: V3 = W(...PLATE_L);
/** THE SANDWICH on BEAN's plate (shot 9 until PICK_F): the centre of the drawn sandwich (fx_port drawSandwich, width
 *  SANDWICH_W metres, rot 0) on an upright camera-facing card; cast draws the in-hand sandwich from this spot at PICK_F */
export const SANDWICH_W = 0.27;
export const SANDWICH_AT: V3 = [PLATE_AT[0], TABLE_Y + 0.018 + SANDWICH_W * 0.31, PLATE_AT[2] + 0.01];

const PLATE_R = 0.12;
/** the long cloth: a gingham top disc + a draped skirt with soft folds (UVs in metres / check size) */
const clothGeo = () => {
  const R = TABLE_R + 0.012, Hy = TABLE_Y + 0.004, CH = 0.1, na = 128, nv = 26, P: number[] = [], N: number[] = [], U: number[] = [], I: number[] = [];
  // profile: the lip (a quarter round) then the drape to the floor, flaring + folding as it falls
  for (let j = 0; j <= nv; j++) {
    const v = j / nv;
    for (let i = 0; i <= na; i++) {
      const a = (i / na) * TAU;
      let r: number, y: number;
      if (v < 0.12) { const q = (v / 0.12) * (Math.PI / 2); r = R - 0.012 + 0.012 * Math.sin(q) + 0.004; y = Hy - 0.012 + 0.012 * Math.cos(q); }
      else { const d = (v - 0.12) / 0.88, fall = Math.pow(d, 1.4); r = R + 0.004 + 0.07 * fall + (0.006 + 0.028 * fall) * Math.sin(a * 11 + 0.6 * Math.sin(a * 3)) ; y = Hy - 0.012 - (Hy - 0.012 - 0.006) * d; }
      P.push(Math.cos(a) * r, y, Math.sin(a) * r);
      U.push((a * (TABLE_R + 0.04)) / CH, (v < 0.12 ? v * 0.2 : 0.024 + (v - 0.12) * TABLE_Y) / CH * 1.0);
      N.push(0, 0, 0);
    }
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < na; i++) { const a = j * (na + 1) + i, b = a + 1, c = a + na + 1, d = c + 1; I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  const top = new THREE.CircleGeometry(R - 0.008, 96); top.rotateX(-Math.PI / 2); top.translate(0, Hy, 0);
  const tp = top.getAttribute("position"), tu = top.getAttribute("uv");
  for (let i = 0; i < tp.count; i++) tu.setXY(i, tp.getX(i) / CH, -tp.getZ(i) / CH);
  return [g, top];
};
/** a bentwood bistro chair: seat top at y SEAT (local origin = the seat centre on the floor), facing +z */
const chair = (B: Batch, seatY: number) => {
  const wood = "#3a2418", cane = "#d8b878";
  B.add(cylY(0.2, 0.035, 0, seatY - 0.018, 0, 32), wood, "gloss");
  B.add(cylY(0.185, 0.012, 0, seatY + 0.004, 0, 32), cane, "paint");
  for (const [x, z] of [[-0.14, 0.14], [0.14, 0.14], [-0.13, -0.13], [0.13, -0.13]]) B.add(rod3([x * 0.9, seatY - 0.03, z * 0.9], [x * 1.2, 0, z * 1.2], 0.014, 8), wood, "gloss");
  B.add(new THREE.TorusGeometry(0.15, 0.01, 8, 40).rotateX(Math.PI / 2).translate(0, 0.2, 0), wood, "gloss");
  // the back: two rear posts rising + a bent hoop + an inner hoop
  const bz = -0.16, top = seatY + 0.48;
  for (const sx of [-1, 1]) B.add(rod3([sx * 0.15, seatY, bz + 0.03], [sx * 0.17, top - 0.12, bz - 0.04], 0.014, 8), wood, "gloss");
  B.add(new THREE.TorusGeometry(0.17, 0.016, 8, 40, Math.PI).translate(0, top - 0.12, bz - 0.04), wood, "gloss");
  B.add(new THREE.TorusGeometry(0.1, 0.011, 8, 32, Math.PI).translate(0, top - 0.18, bz - 0.03), wood, "gloss");
  B.add(rod3([-0.1, top - 0.18, bz - 0.03], [-0.08, seatY + 0.05, bz + 0.02], 0.01, 6), wood, "gloss");
  B.add(rod3([0.1, top - 0.18, bz - 0.03], [0.08, seatY + 0.05, bz + 0.02], 0.01, 6), wood, "gloss");
};
const sandwichTex = () => { const t = ctex("hg_sandwichcard", 1024, 1024, (g) => { g.clearRect(0, 0, 1024, 1024); drawSandwich(g, 512, 600, 900, 0, { bite: 0 }); }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
// the sandwich card: 900 canvas px = SANDWICH_W; the drawing's centre (512, 600) sits at SANDWICH_AT
const SW_PX = 900 / SANDWICH_W;

export class CafeProps {
  root = new THREE.Group();
  meter = new DialUnit("hangry", METER_D, 0.08);
  private meterG = new THREE.Group(); private plate = new THREE.Group(); private sandwich: THREE.Mesh; private crumbs: THREE.Mesh; private bare: THREE.Mesh;
  private palSet = new THREE.Group();
  constructor() {
    const R = this.root;
    // ---- the table + cloth ----
    const T = new THREE.Group(); T.position.set(...W(TABLE_L[0], 0, TABLE_L[2])); R.add(T);
    const gt = ginghamTex();
    for (const g of clothGeo()) { const m = new THREE.Mesh(g, tmat(gt, "matte", 0.16, { side: THREE.DoubleSide })); m.castShadow = true; m.receiveShadow = true; T.add(m); }
    // ---- the chairs ----
    const Bc = new Batch(0.22);
    const ch1 = new THREE.Group(); ch1.position.set(...W(BEAN_L[0], 0, BEAN_L[2])); ch1.rotation.y = Math.atan2(TABLE_L[0] - BEAN_L[0], TABLE_L[2] - BEAN_L[2]) * 0.5; R.add(ch1);
    chair(Bc, BEAN_L[1]); Bc.build(ch1);
    const Bc2 = new Batch(0.22);
    const ch2 = new THREE.Group(); ch2.position.set(...W(PAL_L[0], 0, PAL_L[2])); ch2.rotation.y = Math.atan2(TABLE_L[0] - PAL_L[0], TABLE_L[2] - PAL_L[2]) * 0.7; R.add(ch2);
    chair(Bc2, PAL_L[1]); Bc2.build(ch2);
    // ---- BEAN's plate (+ crumbs / bare top) + the knife ----
    this.plate.position.set(PLATE_AT[0], TABLE_Y, PLATE_AT[2]); R.add(this.plate);
    const Bp = new Batch(0.3);
    Bp.add(cylY(PLATE_R, 0.016, 0, 0.009, 0, 48, PLATE_R * 0.78), "#f6f4f8", "gloss");
    Bp.build(this.plate);
    const ptop = (crumbs: boolean) => { const m = new THREE.Mesh(new THREE.CircleGeometry(PLATE_R - 0.002, 48).rotateX(-Math.PI / 2), tmat(plateTex(crumbs), "gloss", 0.3)); m.position.y = 0.0175; m.receiveShadow = true; this.plate.add(m); return m; };
    this.crumbs = ptop(true); this.bare = ptop(false);
    const Bk = new Batch(0.3);
    Bk.add(rbox(0.018, 0.006, 0.16, 0.003, 2).translate(PLATE_AT[0] + PLATE_R + 0.035, TABLE_Y + 0.005, PLATE_AT[2] + 0.01), "#e4e8f0", "chrome");
    Bk.add(rbox(0.022, 0.012, 0.085, 0.005, 2).translate(PLATE_AT[0] + PLATE_R + 0.035, TABLE_Y + 0.008, PLATE_AT[2] + 0.1), "#3a2418", "gloss");
    // the vase (back-right) with one daisy + a water glass (back-left)
    const vx = TABLE_L[0] + 0.24, vz = TABLE_L[2] - 0.2;
    Bk.add(cylY(0.016, 0.24, vx, TABLE_Y + 0.12, vz, 8), "#4a9a3a", "paint");
    Bk.add(sph(0.022, vx, TABLE_Y + 0.25, vz + 0.004, 1, 1, 0.7, 14), "#ffc83a", "gloss");
    for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU; Bk.add(sph(0.022, 0, 0, 0, 1.5, 0.55, 0.4, 8).rotateZ(a).translate(vx + Math.cos(a) * 0.036, TABLE_Y + 0.25 + Math.sin(a) * 0.036, vz), "#ffffff", "paint"); }
    Bk.add(sph(0.022, vx + 0.02, TABLE_Y + 0.15, vz + 0.01, 1.4, 0.5, 0.4, 8), "#4a9a3a", "paint");
    Bk.build(R);
    const vase = glassMesh(cylY(0.045, 0.13, vx, TABLE_Y + 0.065, vz, 24, 0.035), "#bfe8ff", 0.35, 0.6); R.add(vase);
    const gx = TABLE_L[0] - 0.12, gz = TABLE_L[2] - 0.24;
    const glass = glassMesh(cylY(0.035, 0.12, gx, TABLE_Y + 0.06, gz, 24, 0.03), "#d8f0ff", 0.3, 0.6); R.add(glass);
    const water = new THREE.Mesh(cylY(0.03, 0.08, gx, TABLE_Y + 0.042, gz, 20, 0.027), new THREE.MeshBasicMaterial({ color: "#9ad0f0", transparent: true, opacity: 0.45, depthWrite: false })); water.renderOrder = 3; R.add(water);
    // ---- the sandwich card (shot 9 until PICK_F) ----
    const st = sandwichTex();
    this.sandwich = new THREE.Mesh(new THREE.PlaneGeometry(1024 / SW_PX, 1024 / SW_PX).translate(0, (512 - 600) / SW_PX, 0), tmat(st, "matte", 0.3, { alphaTest: 0.5, side: THREE.DoubleSide }));
    this.sandwich.position.set(...SANDWICH_AT); R.add(this.sandwich);
    // ---- the partner's place (shot 9 only): a plate + a glass ----
    const Bq = new Batch(0.3);
    const qx = TABLE_L[0] + 0.3, qz = TABLE_L[2] - 0.02;
    Bq.add(cylY(PLATE_R, 0.016, qx, TABLE_Y + 0.009, qz, 48, PLATE_R * 0.78), "#f6f4f8", "gloss");
    Bq.build(this.palSet);
    const qt = new THREE.Mesh(new THREE.CircleGeometry(PLATE_R - 0.002, 48).rotateX(-Math.PI / 2), tmat(plateTex(false), "gloss", 0.3)); qt.position.set(qx, TABLE_Y + 0.0175, qz); this.palSet.add(qt);
    R.add(this.palSet);
    // ---- THE HANGRY-METER: the dial unit on a cast-iron yoke + a domed foot ----
    const M = this.meterG; M.position.set(...W(METER_L[0], METER_L[1], METER_L[2])); R.add(M);
    const dz = METERP_L[2] - METER_L[2], dy = METERP_L[1] - METER_L[1], Rr = METER_D / 2 + METER_D * 0.045 * 3.4;
    const Bm = new Batch(0.3);
    Bm.add(cylY(0.1, 0.02, 0, 0.01, dz - 0.04, 40, 0.11), "#2a2630", "gloss");
    Bm.add(sph(0.08, 0, 0.02, dz - 0.04, 1, 0.45, 1, 28), "#3a3440", "gloss");
    Bm.add(cylY(0.022, dy - Rr + 0.02, 0, (dy - Rr) / 2 + 0.03, dz - 0.04, 16), "#3a3440", "gloss");
    // the yoke: a U arm cradling the drum's sides
    const yk = new THREE.TorusGeometry(Rr + 0.012, 0.014, 10, 48, Math.PI); yk.rotateZ(Math.PI); yk.translate(0, dy, dz - 0.04); Bm.add(yk, "#3a3440", "gloss");
    for (const sx of [-1, 1]) Bm.add(cylX(0.026, 0.03, sx * (Rr + 0.012), dy, dz - 0.04), "#cfd4de", "chrome");
    Bm.build(M);
    this.meter.root.position.set(0, dy, dz); M.add(this.meter.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
    this.sandwich.castShadow = false;
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, look: string) {
    const H = hookAt(id, t);
    this.meter.set(meterAt(f), H.ping, look === "dusk" ? 0.86 : look === "meme" ? 1.0 : 0.97, id === 1 ? smooth((f - 57) / 8) : 0);   // QA A3: the words fade off before the portal dissolve
    // the rattle on the growl (frame pairs: two drawings, a small hop + tilt)
    const s = H.growl > 0.01 ? (Math.floor(f / 2) % 2 ? 1 : -1) * H.growl : 0;
    this.meterG.rotation.z = 0.035 * s; this.meterG.position.y = CAFE[1] + METER_L[1] + 0.004 * H.growl * (s > 0 ? 1 : 0);
    // cam pass: the hook needs a BIG meter (METER_D 0.46: "HANGRY" reads + the portal face); in the button two-shot (shot 9, after the
    // napkin cut) it shrinks back to the first-pass size + spot (x 0.5, dial centre ~1.03) so it never hides the partner's face
    const m9 = id === 9; this.meterG.scale.setScalar(m9 ? 0.78 : 1); this.meterG.position.x = CAFE[0] + (m9 ? 0.5 : METER_L[0]);
    this.plate.position.x = PLATE_AT[0] - 0.004 * s; this.plate.rotation.y = 0.05 * s;
    // the plate: crumbs in shots 1-6 + after the pick-up; the sandwich in shot 9 until PICK_F
    const sw = id === 9 && f < PICK_F;
    // (integration: cast draws the plate sandwich on BEAN's front card until PICK_F, the same drawing his hand picks up: the props
    // card stays hidden so there is never a double sandwich)
    this.sandwich.visible = false; this.bare.visible = sw; this.crumbs.visible = !sw;
    if (sw) this.sandwich.rotation.y = Math.atan2(cam.position.x - SANDWICH_AT[0], cam.position.z - SANDWICH_AT[2]);
    this.palSet.visible = id === 9;
    void FPS; void SHOTS;
  }
}
const cylX = (r: number, h: number, x = 0, y = 0, z = 0, seg = 16) => { const g = new THREE.CylinderGeometry(r, r, h, seg); g.rotateZ(Math.PI / 2); g.translate(x, y, z); return g; };
void cylZ;
