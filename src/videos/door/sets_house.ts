// OWNER: agent a (sets). THE HOUSE (shots 1 + 3), local to HOUSE: a golden-hour dollhouse cutaway of a lived-in HALLWAY (x -4.2..-0.06)
// and a sunny KITCHEN (x 0.06..4.0) split by the PARTITION (x +-0.06) with the DOORWAY (story DOORWAY_L) and a chunky moulded
// LINTEL; the wall CUPBOARD on the kitchen's right wall (a wall-hung box, front face x 3.5, back = the wall x 4.0; two doors
// that swing SHUT on peakAt.shut). Light: its OWN shader rig (sets_kit imat): the frozen world sun reaches a surface only
// through the two WINDOW apertures (hall sash + kitchen window over the sink) and reads the world shadow map there
// (the cards, the table, the stub wall throw long shadows toward us); everything else is blue room shade + warm bounce.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { HOUSE, peakAt, DOORWAY_L, Look, TOTAL } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, wallX, wallZ, lump, LSet, lset, imat, setLights, setAperture, LDef } from "./sets_kit";
import * as TX from "./sets_tex";
import * as DX from "./sets_dtex";
import { HALLD, PARTITION, KITD, CUPBOARD, WINDOWS, worldSun, rigAt } from "./sets_layout";

const H = HALLD, K = KITD, P = PARTITION, C = CUPBOARD, D = DOORWAY_L;
const BZ = H.backZ, ZF = 1.4, CEIL = H.ceilY;
const HW = WINDOWS[1], KW = WINDOWS[2];
const wl = (w: typeof HW) => ({ x0: w.c[0] - HOUSE[0] - w.w / 2, x1: w.c[0] - HOUSE[0] + w.w / 2, y0: w.c[1] - w.h / 2, y1: w.c[1] + w.h / 2, cx: w.c[0] - HOUSE[0], cy: w.c[1] });
const HWIN = wl(HW), KWIN = wl(KW);
const DADO = 0.96;
const TRIM = "#fbf6ea", WOOD = "#8a5a36";

type Rig = { au: C3; ad: C3; sun: C3; win: C3; bounce: C3; fill: C3; spill: C3; cup: C3; view: C3 };
const R0: Rig = { au: [0, 0, 0], ad: [0, 0, 0], sun: [0, 0, 0], win: [0, 0, 0], bounce: [0, 0, 0], fill: [0, 0, 0], spill: [0, 0, 0], cup: [0, 0, 0], view: [1, 1, 1] };
const RIGS: Partial<Record<Look, Rig>> = {
  // the golden hallway: honey key through the sash, a clear BLUE shade, the kitchen's warm light spilling through the doorway
  hall: { ...R0, au: [0.34, 0.42, 0.72], ad: [0.28, 0.21, 0.17], sun: [4.7, 3.2, 1.6], win: [0.7, 0.5, 0.3], bounce: [0.5, 0.3, 0.13], fill: [0.28, 0.27, 0.42], spill: [0.9, 0.55, 0.25], cup: [0.16, 0.1, 0.05] },
  // the same sun, the kitchen a touch richer (tiles bounce)
  kitchen: { ...R0, au: [0.36, 0.44, 0.72], ad: [0.3, 0.22, 0.17], sun: [4.9, 3.3, 1.65], win: [0.75, 0.52, 0.3], bounce: [0.55, 0.33, 0.14], fill: [0.3, 0.28, 0.42], spill: [0.9, 0.55, 0.25], cup: [0.18, 0.11, 0.06] },
  // THE PEAK: a hard pop-art warm-white key, magenta-navy shade
  peak: { ...R0, au: [0.12, 0.08, 0.36], ad: [0.3, 0.06, 0.24], sun: [6.2, 5.3, 3.1], win: [0.6, 0.5, 0.35], bounce: [0.44, 0.22, 0.3], fill: [0.4, 0.1, 0.48], spill: [0.8, 0.3, 0.6], cup: [0.3, 0.12, 0.2], view: [1.2, 1.0, 1.1] },
};

/** a view plane behind a window (emissive, NOINK): the golden-hour rooftops + the street tree */
const viewMat = (tex: THREE.Texture) => new THREE.ShaderMaterial({
  uniforms: { tA: { value: tex }, k: { value: new THREE.Vector3(1, 1, 1) } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: "uniform sampler2D tA; uniform vec3 k; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(tA, vUv).rgb * k, 1.0); }",
  fog: false,
});

export class House {
  root = new THREE.Group(); S: LSet = lset();
  front = new THREE.Group(); private floorSlab: THREE.Object3D[] = []; private doors: THREE.Group[] = []; private vmat: THREE.ShaderMaterial;
  private cupLight = v3(3.74, 1.4, -0.35);
  constructor() {
    const G = this.root, S = this.S;
    G.position.set(...HOUSE);
    const b = new Bat(), sh = new Bat(), fb = new Bat(); // b: receive only; sh: CASTERS (walls with the window holes, the partition, furniture); fb: the shot-3 front wall (casts, hidden in shot 1)
    const paper = imat(S, { map: DX.hWallTex(), rim: 0.04 }), dado = imat(S, { map: DX.hDadoTex(), rep: [2, 2], spec: 30, specK: 0.15 });
    const boards = imat(S, { map: DX.hBoardsTex(), spec: 40, specK: 0.3 }), runner = imat(S, { map: DX.hRunnerTex(), rim: 0.1 });
    const checker = imat(S, { map: DX.kCheckerTex(), rep: [1 / 1.2, 1 / 1.2], spec: 55, specK: 0.35 });
    const mint = imat(S, { map: DX.kMintTex(), rep: [1 / 0.6, 1 / 0.6], spec: 70, specK: 0.5 }), plaster = imat(S, { map: DX.kPlasterTex(), rim: 0.05 });
    const door = imat(S, { map: DX.kDoorTex(), spec: 30, specK: 0.2 }), drawerM = imat(S, { map: DX.kDoorTex(true), spec: 30, specK: 0.2 });
    const wood = imat(S, { map: DX.kWoodTex(), rep: [1.2, 1.2], spec: 40, specK: 0.3 });
    const paint = imat(S, { spec: 28, specK: 0.18 }), brass = imat(S, { spec: 70, specK: 0.9, rim: 0.3 }), steel = imat(S, { spec: 90, specK: 0.9, rim: 0.2 });
    const ceramic = imat(S, { spec: 60, specK: 0.5, rim: 0.15 }), glass = imat(S, { spec: 90, specK: 1, rim: 0.6 }), leaf = imat(S, { rim: 0.25 });
    const cloth = imat(S, { rim: 0.2 }), plastic = imat(S, { spec: 50, specK: 0.4, rim: 0.1 }), enamel = imat(S, { spec: 80, specK: 0.7, rim: 0.2 });
    const poche = imat(S, { col: "#2a1a22", spec: 0 });
    const walnut = imat(S, { map: TX.walnutTex(), rep: [2, 2], spec: 30, specK: 0.25 });
    const plane = (bat: Bat, mat: THREE.Material, w: number, h: number, x: number, y: number, z: number, ry = 0, rz = 0) => bat.plane(mat, w, h, TRS(x, y, z, ry, 0, rz));
    const picM = (tex: THREE.Texture, cut = false) => imat(S, { map: tex, spec: 60, specK: 0.25, cut });

    // ======================================================================= FLOORS + CEILING (dollhouse slabs with ink-dark poché edges)
    b.add(flat(H.x0, BZ, H.x1, ZF, 0), boards);
    b.add(flat(K.x0, BZ, K.x1, ZF, 0), checker);
    // the floor slab (its front face = the cut section) is its OWN mesh (own poche material => own draw call): it runs past x 4 (the cupboard POV camera is at
    // x 3.92), so on a single frame (574) its giant top face, clipped by the near plane, came out in front of BEAN as a black slanted quad. Shot 3 hides it
    // (the slab is never seen from inside the cupboard: the floor plane covers its top, the front wall its cut face).
    { const fl = new Bat(); fl.box(imat(S, { col: "#2a1a22", spec: 0 }), H.x0 - 0.12, -0.2, BZ - 0.12, K.x1 + 0.12, -0.004, ZF); this.floorSlab = fl.build(G, true); }
    sh.box(poche, H.x0 - 0.12, CEIL + 0.004, BZ - 0.12, K.x1 + 0.12, CEIL + 0.16, ZF);                       // the ceiling slab
    b.add(flat(H.x0, BZ, K.x1, ZF, CEIL - 0.0), paint, undefined, "#f4ece0");                                 // its underside (a plane, no z-fight with the slab)
    // ======================================================================= THE HALL
    // back wall: wallpaper above the beadboard dado, the sash window hole, skirting, rails
    const hwH = [[HWIN.x0, HWIN.x1, HWIN.y0, HWIN.y1]];
    sh.add(wallZ(H.x0, H.x1, DADO, CEIL, BZ, hwH), paper);
    sh.add(wallZ(H.x0, H.x1, 0, DADO, BZ, hwH), dado);
    sh.add(wallZ(H.x0 - 0.12, H.x1, -0.2, CEIL + 0.16, BZ - 0.12, hwH), paper);                                // the outer face (so the hole reads as a REAL cut through a thick wall)
    sh.box(paint, H.x0, DADO, BZ, H.x1, DADO + 0.035, BZ + 0.035, "#f2e8cf");                                // the dado rail
    sh.box(paint, H.x0, 0, BZ, H.x1, 0.13, BZ + 0.02, TRIM);                                                 // skirting
    sh.box(paint, H.x0, 2.16, BZ, H.x1, 2.2, BZ + 0.025, "#f2e8cf");                                         // the picture rail
    sh.box(paint, H.x0, CEIL - 0.1, BZ, H.x1, CEIL, BZ + 0.06, TRIM);                                         // crown
    // the end wall (left)
    sh.add(wallX(H.x0, BZ, ZF, 0, CEIL), paper);
    sh.box(poche, H.x0 - 0.12, -0.2, BZ - 0.12, H.x0 - 0.004, CEIL + 0.16, ZF);                                 // the end wall's thickness (a dark cut section)
    // THE HALL WINDOW: a tall sash, deep reveal, sill, architrave, cross mullion, a rod + NET CURTAIN, a pot on the sill
    {
      const w = HWIN, d = 0.12;
      sh.box(paint, w.x0 - 0.02, w.y0, BZ - d, w.x0, w.y1, BZ, "#efe6cc"); sh.box(paint, w.x1, w.y0, BZ - d, w.x1 + 0.02, w.y1, BZ, "#efe6cc"); sh.box(paint, w.x0, w.y1, BZ - d, w.x1, w.y1 + 0.02, BZ, "#efe6cc");
      sh.box(paint, w.x0 - 0.08, w.y0 - 0.04, BZ - d, w.x1 + 0.08, w.y0, BZ + 0.1, TRIM);                    // the sill
      sh.box(paint, w.x0 - 0.06, w.y0 - 0.14, BZ, w.x1 + 0.06, w.y0 - 0.04, BZ + 0.03, TRIM);                 // the apron
      for (const [x0, y0, x1, y1] of [[w.x0 - 0.09, w.y0, w.x0, w.y1 + 0.1], [w.x1, w.y0, w.x1 + 0.09, w.y1 + 0.1], [w.x0 - 0.09, w.y1, w.x1 + 0.09, w.y1 + 0.1]]) sh.box(paint, x0, y0, BZ, x1, y1, BZ + 0.03, TRIM);
      sh.box(paint, w.x0 - 0.12, w.y1 + 0.1, BZ, w.x1 + 0.12, w.y1 + 0.14, BZ + 0.05, TRIM);                  // the little cornice
      sh.box(paint, w.cx - 0.014, w.y0, BZ - 0.08, w.cx + 0.014, w.y1, BZ - 0.05, TRIM);                      // glazing bars (match the aperture's cols / rows)
      sh.box(paint, w.x0, w.cy - 0.014, BZ - 0.08, w.x1, w.cy + 0.014, BZ - 0.05, TRIM);
      G.add(netMesh(w));
      // a little pot of geraniums on the sill
      b.lathe(ceramic, [[0.001, 0], [0.05, 0], [0.065, 0.1], [0.001, 0.1]], TRS(w.cx + 0.14, w.y0, BZ + 0.04), 14, "#c8643a");
      for (let k = 0; k < 6; k++) b.add(new THREE.SphereGeometry(0.035, 8, 6), leaf, TRS(w.cx + 0.14 + Math.cos(k * 1.2) * 0.04, w.y0 + 0.14 + (k % 2) * 0.03, BZ + 0.04 + Math.sin(k * 1.2) * 0.04), "#4a9a4a");
      for (let k = 0; k < 3; k++) b.sph(leaf, TRS(w.cx + 0.12 + k * 0.03, w.y0 + 0.2 + (k % 2) * 0.02, BZ + 0.05, 0, 0, 0, 0.022), 8, "#e8443a");
    }
    // the doorway side of the hall: a console TABLE (keys in a bowl, a sticky note DON'T FORGET!, framed photos) left of the open door
    {
      const x0 = -1.85, x1 = -1.2, z0 = BZ + 0.02, z1 = BZ + 0.36, ty = 0.78;
      sh.rbox(walnut, x1 - x0, 0.045, z1 - z0, 0.012, TRS((x0 + x1) / 2, ty - 0.0225, (z0 + z1) / 2), "#8a5a36", 2);
      for (const [lx, lz] of [[x0 + 0.04, z0 + 0.04], [x1 - 0.04, z0 + 0.04], [x0 + 0.04, z1 - 0.04], [x1 - 0.04, z1 - 0.04]]) sh.add(new THREE.CylinderGeometry(0.016, 0.01, ty - 0.045, 8), walnut, TRS(lx, (ty - 0.045) / 2, lz), "#6a3e22");
      sh.box(walnut, x0 + 0.03, ty - 0.12, z0 + 0.01, x1 - 0.03, ty - 0.045, z1 - 0.03, "#7a4a2a");                // a drawer box under the top
      plane(b, drawerM, x1 - x0 - 0.1, 0.07, (x0 + x1) / 2, ty - 0.085, z1 - 0.026);
      b.sph(brass, TRS((x0 + x1) / 2, ty - 0.085, z1 - 0.018, 0, 0, 0, 0.012), 8, "#d8a840");
      // the key bowl (a mustard dish) + keys on a ring, one hanging out
      b.lathe(ceramic, [[0.001, 0], [0.05, 0], [0.085, 0.045], [0.08, 0.05], [0.001, 0.032]], TRS((x0 + x1) / 2 - 0.1, ty, (z0 + z1) / 2), 18, "#e8b23a");
      for (let k = 0; k < 6; k++) sh.rbox(brass, 0.045, 0.004, 0.02, 0.002, TRS((x0 + x1) / 2 - 0.1 + Math.cos(k * 1.1) * 0.03, ty + 0.04 + (k % 2) * 0.004, (z0 + z1) / 2 + Math.sin(k * 1.1) * 0.03, k, 0.3, k * 0.5), k % 2 ? "#d8a840" : "#c0c4cc");
      b.torus(steel, 0.016, 0.0025, TRS((x0 + x1) / 2 - 0.1 + 0.055, ty + 0.02, (z0 + z1) / 2 + 0.04, 0, 0.6), "#c0c4cc");
      // a mug of pens + a pile of letters
      sh.cyl(ceramic, 0.026, 0.022, 0.07, 12, TRS(x1 - 0.1, ty + 0.035, z0 + 0.1), "#3a6ad0");
      for (let k = 0; k < 4; k++) sh.rod(plastic, v3(x1 - 0.1, ty + 0.06, z0 + 0.1), v3(x1 - 0.1 + (k - 1.5) * 0.012, ty + 0.14, z0 + 0.1 + (k % 2) * 0.01), 0.004, 5, ["#d8302a", "#3a6ad0", "#2f8a4a", "#e8b23a"][k]);
      sh.box(paint, x1 - 0.2, ty, z0 + 0.14, x1 - 0.06, ty + 0.012, z0 + 0.25, "#f4f0e6", MM(TRS(0, 0, 0), TRS(0, 0, 0, 0.2)));
      // the sticky note over the table + two frames
      plane(b, picM(DX.noteTex()), 0.15, 0.15, -1.5, 1.2, BZ + 0.004, 0, 0.07);
      plane(b, paint, 0.05, 0.016, -1.5, 1.285, BZ + 0.006, 0, 0.07);
      const frame = (tex: THREE.Texture, x: number, y: number, w: number, h: number, col: string, rot = 0) => {
        const M = TRS(x, y, BZ + 0.014, 0, 0, rot);
        sh.box(paint, -w / 2 - 0.03, -h / 2 - 0.03, -0.014, w / 2 + 0.03, h / 2 + 0.03, 0.014, col, M);
        b.plane(picM(tex), w, h, MM(M, TRS(0, 0, 0.0155)));
      };
      frame(DX.picSchoolTex(), -1.76, 1.55, 0.2, 0.25, "#6a3e22"); frame(DX.picCertTex(), -1.3, 1.62, 0.18, 0.24, "#c8a040", 0.06);
      sh.box(paint, -1.76 - 0.005, 1.78, BZ + 0.002, -1.76 + 0.005, 2.16, BZ + 0.004, "#3a2a20");               // picture-rail hooks
    }
    // the COAT RACK on the far left of the back wall: too many coats, a hat, a scarf; a SKATEBOARD leaning beside it; a pile of SHOES under the window
    {
      const rx = -3.85, ry = 1.62;
      sh.box(walnut, rx - 0.5, ry - 0.05, BZ, rx + 0.5, ry + 0.05, BZ + 0.035, "#7a4a2a");
      for (let i = 0; i < 6; i++) { const x = rx - 0.42 + i * 0.168; sh.rod(brass, v3(x, ry, BZ + 0.03), v3(x, ry + 0.03, BZ + 0.12), 0.011, 6, "#d8a840"); sh.sph(brass, TRS(x, ry + 0.03, BZ + 0.125, 0, 0, 0, 0.018), 8, "#d8a840"); }
      const coats: [string, number, number, number][] = [["#d8402a", 0, 0.9, 0.2], ["#e8b23a", 1, 0.8, -0.1], ["#2f5aa8", 2, 1.0, 0.1], ["#5a8a3a", 3, 0.85, 0.0], ["#c8508a", 4, 0.75, -0.14], ["#6a4a8a", 5, 0.95, 0.12]];
      coats.forEach(([c, i, h, tilt], k) => {
        const x = rx - 0.42 + i * 0.168, z = BZ + 0.1 + (k % 2) * 0.045;
        sh.add(lump(0.12, h / 2, 0.055, 90 + k, 0.07, 14, false), cloth, TRS(x, ry - 0.04 - h / 2 + 0.2, z, 0, 0, tilt, [1, 1, 1]), c);
        sh.rod(cloth, v3(x - 0.07, ry + 0.02, z), v3(x - 0.12, ry - 0.3, z + 0.02), 0.034, 8, c);
      });
      sh.add(new THREE.SphereGeometry(0.1, 14, 10, 0, 7, 0, Math.PI / 2), cloth, TRS(rx + 0.25, ry + 0.1, BZ + 0.2), "#2a2a3a");   // a bobble hat on the end peg
      sh.rod(cloth, v3(rx - 0.42, ry + 0.02, BZ + 0.15), v3(rx - 0.4, ry - 0.55, BZ + 0.17), 0.03, 8, "#e8443a");                    // a long scarf
      // the skateboard leaning on the wall
      const sk = MM(TRS(-3.35, 0.38, BZ + 0.1, 0, -0.07), TRS(0, 0, 0, 0, 0, 0.06));
      sh.rbox(paint, 0.2, 0.8, 0.018, 0.008, sk, "#7a3ab0", 2);
      sh.rbox(paint, 0.17, 0.5, 0.004, 0.002, MM(sk, TRS(0, 0.0, 0.012)), "#ffd84a", 2);
      for (const [wx, wy] of [[-0.06, -0.28], [0.06, -0.28], [-0.06, 0.28], [0.06, 0.28]]) sh.cyl(plastic, 0.024, 0.024, 0.026, 12, MM(sk, TRS(wx, wy, -0.035, 0, 0, Math.PI / 2, 1)), "#f4f0e6");
      // shoes: a messy pile under the window
      const shoe = (x: number, z: number, ry2: number, c: string, tip = false) => {
        sh.rbox(plastic, 0.3, 0.035, 0.11, 0.015, TRS(x, 0.0175, z, ry2), "#f4f0e6", 2);
        sh.add(lump(0.15, 0.06, 0.055, Math.round(x * 100), 0.08, 12, true), cloth, TRS(x - 0.02, 0.035, z, ry2, 0, tip ? 0.5 : 0), c);
        sh.rbox(plastic, 0.06, 0.07, 0.1, 0.02, TRS(x + 0.12 * Math.cos(ry2), 0.07, z - 0.12 * Math.sin(ry2), ry2), c, 2);
      };
      shoe(-3.0, BZ + 0.16, 0.2, "#d8302a"); shoe(-2.82, BZ + 0.2, -0.5, "#3a6ad0", true); shoe(-2.62, BZ + 0.14, 0.9, "#2f8a4a"); shoe(-2.4, BZ + 0.22, 0.1, "#e8b23a"); shoe(-2.92, BZ + 0.34, 2.4, "#8a3ab0", true);
    }
    // the FRONT DOOR on the left end wall (+ a mat): the far end of the hall seen through the doorway in shot 3
    {
      const x = H.x0, d = 0.04;
      sh.box(paint, x, 0, -0.6, x + d, 2.1, 0.25, "#3a6aa8"); sh.box(paint, x + d, 0, -0.68, x + d + 0.03, 2.18, -0.6, TRIM); sh.box(paint, x + d, 0, 0.25, x + d + 0.03, 2.18, 0.33, TRIM); sh.box(paint, x + d, 2.1, -0.68, x + d + 0.03, 2.18, 0.33, TRIM);
      for (const [z0, z1, y0, y1] of [[-0.5, -0.05, 1.1, 1.95], [0.0, 0.2, 1.1, 1.95], [-0.5, 0.2, 0.2, 0.95]]) sh.box(paint, x + d, y0, z0, x + d + 0.012, y1, z1, "#2f5a92");
      b.plane(glass, 0.5, 0.8, TRS(x + d + 0.014, 1.52, -0.28, Math.PI / 2), "#ffe9b8");
      sh.box(brass, x + d, 1.0, -0.5, x + d + 0.035, 1.06, -0.22, "#d8a840"); sh.sph(brass, TRS(x + d + 0.04, 1.0, 0.1, 0, 0, 0, 0.03), 10, "#d8a840");
      sh.rbox(plastic, 0.012, 0.06, 0.4, 0.004, TRS(x + 0.055, 1.55, -0.28), "#f4f0e6");
      sh.rbox(cloth, 0.6, 0.02, 0.9, 0.01, TRS(x + 0.4, 0.012, -0.2, 1.57), "#8a6a3a", 2);                         // a doormat
    }
    // ======================================================================= THE PARTITION + DOORWAY
    {
      const hole = [D.z0, D.z1, 0, D.h];
      // (cam) the partition now ENDS at the doorway's front casing (z D.z1 + 0.09) instead of a 45 cm full-height stub: the stub
      // stood between every shot-1 camera and the doorway (a dark pillar over BEAN as he crossed). Its cut end is a casing post.
      const PZ1 = D.z1 + 0.02; // (qa) slimmer post: it hid BEAN's face + the BONK for ~8 frames
      sh.add(wallX(P.x0, BZ, PZ1, DADO, CEIL, [hole]), paper);                                                   // hall face (x -0.06)
      sh.add(wallX(P.x0, BZ, PZ1, 0, DADO, [hole]), dado);
      sh.add(wallX(P.x1, BZ, PZ1, 1.45, CEIL, [hole]), plaster); sh.add(wallX(P.x1, BZ, PZ1, 0, 1.45, [hole]), mint);   // kitchen face (x +0.06)
      // reveals: the jambs (back z -0.9 / front z -0.05), the lintel's underside, the threshold
      sh.box(paint, P.x0, 0, D.z0 - 0.002, P.x1, D.h, D.z0, "#efe6cc"); sh.box(paint, P.x0, 0, D.z1, P.x1, D.h, D.z1 + 0.002, "#efe6cc");
      sh.box(paint, P.x0, D.h, D.z0, P.x1, D.h + 0.002, D.z1, "#efe6cc");
      sh.box(walnut, P.x0 - 0.012, 0, D.z0, P.x1 + 0.012, 0.016, D.z1, "#4a2e1c");                                  // the threshold strip
      // the front stub's cut end: dark section poché (the dollhouse cut)
      sh.box(paint, P.x0 + 0.0015, 0, D.z1, P.x1 - 0.0015, CEIL, PZ1, TRIM);
      // the moulded CASING + LINTEL on the HALL face: jamb boards, a thick header (the bubble BONKS it), a cap moulding, rosette blocks
      const cx = P.x0, cz0 = D.z0, cz1 = D.z1;
      sh.box(paint, cx - 0.045, 0, BZ + 0.0, cx, D.h + 0.18, cz0, TRIM);                                           // back casing (jamb to the wall)
      sh.box(paint, cx - 0.045, 0, cz1, cx, D.h + 0.18, cz1 + 0.02, TRIM);                                         // front casing
      sh.box(paint, cx - 0.075, D.h, BZ, cx, D.h + 0.14, cz1 + 0.02, "#f4ecd6");                                   // the HEADER (chunky)
      sh.box(paint, cx - 0.105, D.h + 0.14, BZ, cx, D.h + 0.19, cz1 + 0.02, "#e9dcb8");                            // the cap moulding
      sh.box(paint, cx - 0.1, D.h - 0.07, BZ, cx - 0.045, D.h, cz0 + 0.0, "#e3d4ac"); sh.box(paint, cx - 0.1, D.h - 0.07, cz1, cx - 0.045, D.h, cz1 + 0.02, "#e3d4ac"); // rosette blocks
      sh.box(paint, cx - 0.045, 0, BZ, cx - 0.035, 0.18, cz0, "#e3d4ac"); sh.box(paint, cx - 0.045, 0, cz1, cx - 0.035, 0.18, cz1 + 0.02, "#e3d4ac");       // plinth blocks
      // ... and on the KITCHEN face
      const kx = P.x1;
      sh.box(paint, kx, 0, BZ, kx + 0.04, D.h + 0.12, cz0, TRIM); sh.box(paint, kx, 0, cz1, kx + 0.04, D.h + 0.12, cz1 + 0.02, TRIM);
      sh.box(paint, kx, D.h, BZ, kx + 0.065, D.h + 0.12, cz1 + 0.02, "#f4ecd6");
      // a door STOP on the floor by the hall back wall (the smug door stands open there)
      sh.cyl(plastic, 0.022, 0.026, 0.03, 10, TRS(-1.02, 0.015, BZ + 0.06), "#2a2a30");
      sh.rod(steel, v3(-1.02, 0.03, BZ + 0.06), v3(-1.02, 0.03, BZ + 0.0), 0.007, 6, "#c0c4cc");
    }
    // ======================================================================= THE KITCHEN
    {
      const kh = [[KWIN.x0, KWIN.x1, KWIN.y0, KWIN.y1]];
      sh.add(wallZ(K.x0, K.x1, 1.5, CEIL, BZ, kh), plaster); sh.add(wallZ(K.x0, K.x1, 0, 1.5, BZ, kh), mint);
      sh.add(wallZ(K.x0, K.x1 + 0.12, -0.2, CEIL + 0.16, BZ - 0.12, kh), plaster);
      sh.add(wallX(K.x1, BZ, ZF, 1.5, CEIL), plaster); sh.add(wallX(K.x1, BZ, ZF, 0, 1.5), mint);                     // the right wall (continuous: the cupboard is a box hung on it)
      sh.box(poche, K.x1 + 0.004, -0.2, BZ - 0.12, K.x1 + 0.12, CEIL + 0.16, ZF);
      sh.box(paint, K.x0, 1.5, BZ, K.x1, 1.53, BZ + 0.02, "#fff6d6");                                                  // tile cap rail
      sh.box(paint, K.x0, 0, BZ, K.x1, 0.1, BZ + 0.012, TRIM);                                                       // skirting
      sh.box(paint, K.x0, CEIL - 0.09, BZ, K.x1, CEIL, BZ + 0.06, TRIM);                                              // crown
      // the kitchen WINDOW over the sink
      { const w = KWIN, d = 0.12;
        sh.box(paint, w.x0 - 0.02, w.y0, BZ - d, w.x0, w.y1, BZ, "#fff6d6"); sh.box(paint, w.x1, w.y0, BZ - d, w.x1 + 0.02, w.y1, BZ, "#fff6d6"); sh.box(paint, w.x0, w.y1, BZ - d, w.x1, w.y1 + 0.02, BZ, "#fff6d6");
        sh.box(paint, w.x0 - 0.09, w.y0 - 0.04, BZ - d, w.x1 + 0.09, w.y0, BZ + 0.12, TRIM);                          // the deep sill
        for (const [x0, y0, x1, y1] of [[w.x0 - 0.08, w.y0, w.x0, w.y1 + 0.08], [w.x1, w.y0, w.x1 + 0.08, w.y1 + 0.08], [w.x0 - 0.08, w.y1, w.x1 + 0.08, w.y1 + 0.08]]) sh.box(paint, x0, y0, BZ, x1, y1, BZ + 0.025, TRIM);
        sh.box(paint, w.cx - 0.014, w.y0, BZ - 0.08, w.cx + 0.014, w.y1, BZ - 0.05, TRIM); sh.box(paint, w.x0, w.cy - 0.014, BZ - 0.08, w.x1, w.cy + 0.014, BZ - 0.05, TRIM);
        // gingham curtains tied back + a valance, a potted herb on the sill
        const cur = imat(S, { map: ginghamTex(), rep: [6, 6], rim: 0.15 });
        for (const s of [-1, 1]) { b.plane(cur, 0.2, w.y1 - w.y0 + 0.12, TRS(w.cx + s * (w.x1 - w.cx + 0.06), (w.y0 + w.y1) / 2 + 0.02, BZ + 0.05, s * 0.15)); b.rod(brass, v3(w.cx + s * (w.x1 - w.cx + 0.06) - 0.0, (w.y0 + w.y1) / 2 - 0.02, BZ + 0.07), v3(w.cx + s * (w.x1 - w.cx - 0.02), (w.y0 + w.y1) / 2 - 0.02, BZ + 0.06), 0.006, 6, "#d8a840"); }
        b.plane(cur, w.x1 - w.x0 + 0.34, 0.14, TRS(w.cx, w.y1 + 0.04, BZ + 0.05));
        b.lathe(ceramic, [[0.001, 0], [0.05, 0], [0.062, 0.1], [0.001, 0.1]], TRS(w.cx - 0.28, w.y0, BZ + 0.06), 14, "#c8643a");
        for (let k = 0; k < 8; k++) b.add(new THREE.SphereGeometry(0.04, 8, 6), leaf, TRS(w.cx - 0.28 + Math.cos(k * 0.8) * 0.045, w.y0 + 0.14 + (k % 3) * 0.04, BZ + 0.06 + Math.sin(k * 0.8) * 0.035), "#4aa84a");
        for (let k = 0; k < 3; k++) b.rod(leaf, v3(w.cx - 0.28, w.y0 + 0.08, BZ + 0.06), v3(w.cx - 0.28 + (k - 1) * 0.07, w.y0 + 0.26, BZ + 0.05), 0.004, 4, "#3a8a3a");
      }
      // the base cupboards + worktop + sink (x 1.65..3.45)
      { const x0 = 1.65, x1 = 3.45, z1 = BZ + 0.6, nd = 3;
        sh.box(paint, x0, 0.1, BZ, x1, 0.9, z1 - 0.02, "#8fb59a"); sh.box(paint, x0, 0, BZ, x1, 0.1, z1 - 0.06, "#4a3a3a");
        const w = (x1 - x0) / nd;
        for (let i = 0; i < nd; i++) { const cx = x0 + (i + 0.5) * w;
          if (i === 1) { plane(b, drawerM, w - 0.03, 0.17, cx, 0.8, z1 + 0.0 - 0.02 + 0.3 - 0.3); }                    // (the cutlery drawer is drawn pulled out below; this is the cabinet's blank spot behind it)
          else plane(b, drawerM, w - 0.03, 0.17, cx, 0.8, z1 - 0.0);
          plane(b, door, w - 0.03, 0.55, cx, 0.4, z1 - 0.0);
          b.sph(brass, TRS(cx + 0.14, i === 1 ? 0.8 : 0.8, z1 + 0.02, 0, 0, 0, 0.016), 8, "#d8a840"); b.sph(brass, TRS(cx + 0.14, 0.55, z1 + 0.02, 0, 0, 0, 0.016), 8, "#d8a840"); }
        sh.rbox(wood, x1 - x0 + 0.06, 0.04, 0.66, 0.012, TRS((x0 + x1) / 2, 0.92, BZ + 0.33 - 0.0), "#ffffff", 2);                         // the butcher-block top
        // the SINK (a steel basin recessed in the top) + a gooseneck tap under the window
        const sx = KWIN.cx - 0.05, sz = BZ + 0.3;
        b.box(steel, sx - 0.3, 0.944, sz - 0.2, sx + 0.3, 0.945, sz + 0.2, "#8a96a4");
        sh.box(steel, sx - 0.3, 0.936, sz - 0.2, sx - 0.285, 0.99, sz + 0.2, "#c8d0d8"); sh.box(steel, sx + 0.285, 0.936, sz - 0.2, sx + 0.3, 0.99, sz + 0.2, "#c8d0d8");
        sh.box(steel, sx - 0.3, 0.936, sz - 0.2, sx + 0.3, 0.99, sz - 0.185, "#c8d0d8"); sh.box(steel, sx - 0.3, 0.936, sz + 0.185, sx + 0.3, 0.99, sz + 0.2, "#c8d0d8");
        sh.tube(steel, [v3(sx, 0.94, BZ + 0.1), v3(sx, 1.2, BZ + 0.1), v3(sx, 1.3, BZ + 0.2), v3(sx, 1.2, BZ + 0.32)], 0.016, 20, "#d8dce4", 8);
        sh.rod(steel, v3(sx - 0.07, 0.96, BZ + 0.1), v3(sx - 0.07, 1.02, BZ + 0.1), 0.012, 8, "#d8dce4"); sh.rod(steel, v3(sx + 0.07, 0.96, BZ + 0.1), v3(sx + 0.07, 1.02, BZ + 0.1), 0.012, 8, "#d8dce4");
        // on the counter: a TOASTER, a KETTLE, a FRUIT BOWL, a dish rack of... no spoons
        const ty = 0.94;
        sh.rbox(enamel, 0.26, 0.17, 0.15, 0.05, TRS(3.12, ty + 0.085, BZ + 0.2), "#e8443a", 3);
        for (const dx of [-0.05, 0.05]) b.box(steel, 3.12 + dx - 0.04, ty + 0.17, BZ + 0.2 - 0.05, 3.12 + dx + 0.04, ty + 0.175, BZ + 0.2 + 0.05, "#2a2a30");
        sh.rbox(steel, 0.02, 0.05, 0.07, 0.008, TRS(3.27, ty + 0.12, BZ + 0.2), "#2a2a30");
        sh.lathe(steel, [[0.001, 0], [0.085, 0], [0.1, 0.1], [0.07, 0.19], [0.05, 0.2], [0.001, 0.2]], TRS(3.3, ty, BZ + 0.38), 18, "#d8604a");
        sh.rod(steel, v3(3.38, ty + 0.1, BZ + 0.38), v3(3.4, ty + 0.17, BZ + 0.38), 0.012, 6, "#2a2a30");
        sh.lathe(ceramic, [[0.001, 0], [0.07, 0], [0.12, 0.05], [0.115, 0.075], [0.001, 0.06]], TRS(2.52, ty, BZ + 0.43), 20, "#f4f0e8");
        for (const [dx, dz, c] of [[-0.04, 0.0, "#d8302a"], [0.04, 0.03, "#7ac84a"], [0.0, -0.05, "#f2b630"], [0.0, 0.04, "#d8302a"]] as [number, number, string][]) b.sph(leaf, TRS(2.52 + dx, ty + 0.085, BZ + 0.43 + dz, 0, 0, 0, 0.042), 10, c);
        b.add(new THREE.TorusGeometry(0.1, 0.016, 6, 14, 2.2), leaf, TRS(2.58, ty + 0.12, BZ + 0.43, 0, 0.4, 0.4), "#f2d22a");   // a banana
        // the CUTLERY DRAWER: pulled OUT and EMPTY (a joke: the spoons are... somewhere)
        const dxc = x0 + 1.5 * w, dz1 = BZ + 0.68, dz0 = z1 + 0.0;
        sh.box(paint, dxc - 0.2, 0.7, dz0, dxc + 0.2, 0.74, dz1, "#c9a878");                                          // the tray bottom
        sh.box(paint, dxc - 0.2, 0.74, dz0, dxc - 0.19, 0.84, dz1, "#c9a878"); sh.box(paint, dxc + 0.19, 0.74, dz0, dxc + 0.2, 0.84, dz1, "#c9a878");
        sh.box(paint, dxc - 0.2, 0.74, dz1 - 0.012, dxc + 0.2, 0.84, dz1, "#c9a878");
        sh.box(drawerM, dxc - 0.21, 0.68, dz0 + 0.0, dxc + 0.21, 0.88, dz0 + 0.02, "#8fb59a");
        b.sph(brass, TRS(dxc, 0.78, dz0 + 0.04, 0, 0, 0, 0.018), 8, "#d8a840");
        for (const x of [-0.13, -0.065, 0, 0.065, 0.13]) b.box(plastic, dxc + x - 0.003, 0.745, dz0 + 0.02, dxc + x + 0.003, 0.8, dz1 - 0.014, "#a88a5a");    // empty compartments
        b.box(plastic, dxc - 0.19, 0.745, dz0 + 0.18, dxc + 0.19, 0.8, dz0 + 0.186, "#a88a5a");
      }
      // the FRIDGE (retro, rounded, magnets: OUT OF SPOONS; a child's crayon spoon drawing)
      { const x0 = 0.95, x1 = 1.6, fz = BZ + 0.6, fh = 1.85;
        sh.rbox(enamel, x1 - x0, fh, fz - BZ - 0.0, 0.06, TRS((x0 + x1) / 2, fh / 2, (BZ + fz) / 2), "#e6f3ee", 3);
        b.plane(picM(DX.fridgeTex()), x1 - x0 - 0.02, fh - 0.06, TRS((x0 + x1) / 2, fh / 2, fz + 0.002));
        for (const y of [fh - 0.22, 1.2]) sh.rbox(steel, 0.025, 0.36, 0.035, 0.012, TRS(x1 - 0.07, y - (y > 1.5 ? 0 : 0.0) + 0.0, fz + 0.03), "#d8dce4", 2);
        b.plane(picM(DX.picSpoonTex()), 0.26, 0.2, TRS(1.22, 1.36, fz + 0.005, 0, 0, 0.06));
        for (const [dx, dy, c] of [[-0.1, 0.09, "#d8302a"], [0.1, 0.1, "#3a6ad0"], [-0.1, -0.09, "#e8b23a"], [0.1, -0.09, "#2f8a4a"]] as [number, number, string][]) b.sph(plastic, TRS(1.22 + dx * 1.0, 1.36 + dy, fz + 0.01, 0, 0, 0, [0.014, 0.014, 0.006]), 8, c);
        for (const [x, y] of [[x0 + 0.06, 0.03], [x1 - 0.06, 0.03]]) sh.cyl(plastic, 0.02, 0.022, 0.06, 8, TRS(x, y, BZ + 0.3), "#2a2a30");
      }
      // a wall clock + a calendar + a tea towel on a hook + a shelf of jars (left of the fridge)
      plane(b, picM(DX.clockTex()), 0.34, 0.34, 0.5, 2.05, BZ + 0.025); sh.cyl(brass, 0.185, 0.185, 0.03, 24, TRS(0.5, 2.05, BZ + 0.012, 0, Math.PI / 2), "#d8a840");
      plane(b, picM(DX.calendarTex()), 0.3, 0.4, 3.35, 1.78, BZ + 0.004, 0, -0.03); sh.box(paint, 3.2, 1.97, BZ + 0.002, 3.5, 1.99, BZ + 0.012, "#c8402a");
      sh.box(walnut, 0.2, 1.5, BZ, 0.75, 1.54, BZ + 0.16, "#8a5a36");
      for (const [x, c, h] of [[0.3, "#d8302a", 0.14], [0.42, "#e8b23a", 0.18], [0.54, "#5a8a3a", 0.12], [0.66, "#f4f0e6", 0.16]] as [number, string, number][]) { sh.cyl(glass, 0.045, 0.045, h, 12, TRS(x, 1.54 + h / 2, BZ + 0.08), c); sh.cyl(brass, 0.047, 0.047, 0.015, 12, TRS(x, 1.54 + h + 0.008, BZ + 0.08), "#c0c4cc"); }
      // the CUPBOARD: a wall-hung box, front face x C.x0, back = the right wall; opening C.c (w along z, h); a frame lip; the interior seen from inside (shelf lip, BEANS, a mug, a cereal box, jam)
      { const cz0 = C.c[2] - C.w / 2, cz1 = C.c[2] + C.w / 2, cy0 = C.c[1] - C.h / 2, cy1 = C.c[1] + C.h / 2, xf = C.x0, th = 0.04, bk = K.x1;
        const cab = "#d6a868", inn = "#efd8a8";
        sh.box(paint, xf, cy0 - th, cz0 - th, bk, cy0, cz1 + th, cab); sh.box(paint, xf, cy1, cz0 - th, bk, cy1 + th, cz1 + th, cab);                // bottom, top
        sh.box(paint, xf, cy0, cz0 - th, bk, cy1, cz0, cab); sh.box(paint, xf, cy0, cz1, bk, cy1, cz1 + th, cab);                                     // sides
        sh.box(paint, xf - 0.02, cy0 - th - 0.02, cz0 - th - 0.02, xf, cy1 + th + 0.02, cz0 + 0.0, "#e0b878"); sh.box(paint, xf - 0.02, cy0 - th - 0.02, cz1, xf, cy1 + th + 0.02, cz1 + th + 0.02, "#e0b878");   // the frame lip
        sh.box(paint, xf - 0.02, cy0 - th - 0.02, cz0, xf, cy0, cz1, "#e0b878"); sh.box(paint, xf - 0.02, cy1, cz0, xf, cy1 + th + 0.02, cz1, "#e0b878");
        // liners (the inside, a warm paper) a hair inside so nothing z-fights
        b.box(paint, xf, cy0, cz0 + 0.001, bk - 0.002, cy0 + 0.0, cz1 - 0.001, inn);
        b.plane(imat(S, { col: inn }), cz1 - cz0, cy1 - cy0, TRS(bk - 0.003, C.c[1], C.c[2], -Math.PI / 2));
        // the SHELF LIP at the bottom of the frame + the foreground cans
        sh.rbox(paint, 0.5, 0.024, cz1 - cz0, 0.008, TRS((xf + bk) / 2, cy0 + 0.012, C.c[2]), "#c99a5a", 2);
        sh.add(new THREE.CylinderGeometry(0.042, 0.042, 0.11, 18), imat(S, { map: DX.canBeansTex(), spec: 60, specK: 0.4, rim: 0.2 }), TRS(3.64, cy0 + 0.024 + 0.055, C.c[2] + 0.12, 1.15), "#ffffff");
        sh.cyl(steel, 0.043, 0.043, 0.004, 18, TRS(3.64, cy0 + 0.024 + 0.112, C.c[2] + 0.12), "#d8dce4");
        sh.cyl(ceramic, 0.04, 0.034, 0.095, 16, TRS(3.62, cy0 + 0.024 + 0.0475, C.c[2] - 0.13), "#3a6ad0");                                        // a mug
        sh.torus(ceramic, 0.026, 0.008, TRS(3.62, cy0 + 0.024 + 0.05, C.c[2] - 0.13 - 0.04, Math.PI / 2), "#3a6ad0", Math.PI * 1.2);
        sh.add(new THREE.BoxGeometry(0.1, 0.3, 0.17), imat(S, { map: DX.boxCerealTex() }), TRS(3.76, cy0 + 0.024 + 0.15, C.c[2] - 0.2, 0.2), "#ffffff");   // cereal box (NEEDS A SPOON), back left
        sh.add(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 16), imat(S, { map: DX.jamTex(), spec: 60, specK: 0.4 }), TRS(3.84, cy0 + 0.024 + 0.06, C.c[2] + 0.14, 0.6), "#ffffff");
        sh.cyl(brass, 0.052, 0.052, 0.014, 16, TRS(3.84, cy0 + 0.024 + 0.127, C.c[2] + 0.14), "#c0c4cc");
        // the two DOORS (hinged at the opening's z edges, outer face = a sage shaker, inner face = clean white (the lab BOARD match))
        for (const s of [-1, 1]) {
          const piv = new THREE.Group(); piv.position.set(xf, C.c[1], s < 0 ? cz0 : cz1);
          const lw = (cz1 - cz0) / 2, lh = C.h + 0.0;
          const mk = (m: THREE.Material, dx: number, side: number) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(lw, lh), m); p.position.set(dx, 0, -s * lw / 2); p.rotation.y = side * Math.PI / 2; p.castShadow = false; p.receiveShadow = true; p.frustumCulled = false; return p; };
          const inner = imat(S, { col: "#f7fbfb", spec: 40, specK: 0.2 }), outer = imat(S, { map: DX.kDoorTex(), spec: 30, specK: 0.2 });
          piv.add(mk(outer, -0.012, -1), mk(inner, 0.012, 1));
          const core = new THREE.Mesh(new THREE.BoxGeometry(0.022, lh, lw), imat(S, { col: "#d6a868" })); core.position.set(0, 0, -s * lw / 2); core.castShadow = true; core.frustumCulled = false; piv.add(core);
          const knob = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), brass); knob.position.set(-0.03, 0, -s * (lw - 0.05)); piv.add(knob);
          G.add(piv); this.doors.push(piv);
        }
      }
      // ---- the kitchen FRONT wall (shot 3 only): a window with the golden view, a towel hook, a roll of paper towels; casts in shot 3
      { const fz = K.frontZ, x0 = K.x0, x1 = K.x1;
        fb.add(wallZ(x0, x1, 1.5, CEIL, fz, [[2.6, 3.4, 1.55, 2.2]]), plaster);
        fb.add(wallZ(x0, x1, 0, 1.5, fz, []), mint);
        fb.add(wallZ(x0, x1 + 0.12, -0.2, CEIL + 0.16, fz + 0.12, [[2.6, 3.4, 1.55, 2.2]]), plaster);
        fb.box(paint, x0, 0, fz - 0.0, x1, 0.1, fz - 0.012, TRIM); fb.box(paint, x0, 1.5, fz, x1, 1.53, fz - 0.02, "#fff6d6"); fb.box(paint, x0, CEIL - 0.09, fz - 0.06, x1, CEIL, fz, TRIM);
        for (const [a, c, d, e] of [[2.58, 1.55, 2.6, 2.2], [3.4, 1.55, 3.42, 2.2], [2.58, 2.2, 3.42, 2.22], [2.58, 1.53, 3.42, 1.55]]) fb.box(paint, a, c, fz - 0.03, d, e, fz, TRIM);
        fb.box(paint, 3.0 - 0.014, 1.55, fz - 0.04, 3.0 + 0.014, 2.2, fz - 0.01, TRIM); fb.box(paint, 2.6, 1.875 - 0.014, fz - 0.04, 3.4, 1.875 + 0.014, fz - 0.01, TRIM);
        fb.rod(brass, v3(2.0, 1.2, fz - 0.03), v3(2.0, 1.2, fz - 0.07), 0.01, 6, "#d8a840"); fb.sph(brass, TRS(2.0, 1.2, fz - 0.075, 0, 0, 0, 0.02), 8, "#d8a840");
        fb.box(cloth, 1.9, 0.78, fz - 0.085, 2.1, 1.19, fz - 0.07, "#f4f0e6"); for (let i = 0; i < 4; i++) fb.box(cloth, 1.9, 0.8 + i * 0.1, fz - 0.087, 2.1, 0.86 + i * 0.1, fz - 0.071, "#d8302a");   // a striped tea towel
        // a stool + a bin by the front wall (low, out of the cupboard's line of sight)
        fb.cyl(paint, 0.2, 0.2, 0.46, 18, TRS(1.2, 0.23, fz - 0.28), "#e8b23a"); fb.cyl(paint, 0.22, 0.22, 0.04, 18, TRS(1.2, 0.48, fz - 0.28), "#c8402a");
        fb.build(this.front, true);
        this.front.position.set(0, 0, 0);
        G.add(this.front);
      }
    }
    // ======================================================================= OUTSIDE: the golden-hour view behind each window
    this.vmat = viewMat(DX.clampT(TX.viewTex("day")));
    for (const [w, vw] of [[HWIN, 4.2], [KWIN, 4.6]] as [typeof HWIN, number][]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(vw, vw * 0.8), this.vmat);
      m.position.set(w.cx, 1.55, -4.6); m.layers.set(NOINK); m.frustumCulled = false; G.add(m);
    }
    // the shot-3 window view (front wall)
    { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.4), this.vmat); m.position.set(3.0, 1.9, 3.0); m.rotation.y = Math.PI; m.layers.set(NOINK); m.frustumCulled = false; this.front.add(m); }
    b.build(G); sh.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S;
    this.front.visible = id === 3;
    this.floorSlab.forEach((m) => { m.visible = id !== 3; });
    const k = peakAt(id, t).shut, a = (1 - k) * 1.75;
    this.doors.forEach((d, i) => { d.rotation.y = (i ? 1 : -1) * a; });
    const rg = rigAt(RIGS, id, f) ?? (RIGS.hall as Rig), sun = worldSun(id);
    S.u.uMapK.value = 1; S.u.uOpen.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    // the two window apertures (WORLD coords): the hall sash (cross bars), the kitchen window (cross bars)
    setAperture(S, 0, { c: v3(HW.c[0], HW.c[1], HW.c[2]), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: HW.w / 2, hh: HW.h / 2 - 0.02, bays: 1, pier: 0, arch: false, cols: 2, rows: 2, bar: 0.016 });
    setAperture(S, 1, { c: v3(KW.c[0], KW.c[1], KW.c[2]), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: KW.w / 2, hh: KW.h / 2 - 0.02, bays: 1, pier: 0, arch: false, cols: 2, rows: 2, bar: 0.016 });
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...HOUSE);
    (S.u.uBA0.value as THREE.Vector3).set(H.x0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(H.x1, CEIL, ZF);
    (S.u.uBB0.value as THREE.Vector3).set(K.x0, 0, BZ); (S.u.uBB1.value as THREE.Vector3).set(K.x1, CEIL, id === 3 ? K.frontZ : ZF);
    S.u.uAO.value = 0.6; S.u.uTT.value = t; S.u.uFogCap.value = 0.2; S.u.uSpSh.value = 0; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const O = HOUSE, L: LDef[] = [
      { p: v3(HW.c[0] - O[0], HW.c[1], BZ + 0.45), c: rg.win, r: 1.5 },                                        // the sash's sky glow
      { p: v3(KW.c[0] - O[0], KW.c[1] - 0.1, BZ + 0.45), c: rg.win, r: 1.6 },                                 // the kitchen window's glow
      { p: v3(0.32, 1.05, -0.5), c: rg.spill, r: 2.4 },                                                      // the kitchen light spilling through the doorway into the hall
      { p: v3(-1.7, 0.25, -0.1), c: rg.bounce, r: 1.5 },                                                      // bounce off the lit hall floor
      { p: v3(2.7, 0.35, -0.2), c: rg.bounce, r: 1.6 },                                                       // bounce in the kitchen
      { p: v3(-1.2, 1.4, 3.0), c: rg.fill, r: 5.5 },                                                          // a cool fill from the front (hall)
      { p: v3(2.4, 1.4, 3.0), c: rg.fill, r: 5.5 },                                                           // ... and the kitchen
      { p: this.cupLight.clone(), c: rg.cup, r: 0.9 },                                                        // the cupboard interior's dim warm bounce
    ];
    setLights(S, L, rg.au, rg.ad);
    this.vmat.uniforms.k.value.set(...rg.view);
    void TOTAL; void lump;
  }
}

/** the net curtain: a cut-out lace plane on the window's room side (receives light, never casts) */
function netMesh(w: { x0: number; x1: number; y0: number; y1: number; cx: number }) {
  const m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, map: DX.netTex(), opacity: 0.55, side: THREE.DoubleSide, color: new THREE.Color(1.9, 1.5, 1.0) });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w.x1 - w.x0 + 0.1, w.y1 - w.y0 + 0.1), m);
  mesh.position.set(w.cx, (w.y0 + w.y1) / 2, BZ + 0.045); mesh.layers.set(NOINK); mesh.frustumCulled = false; mesh.renderOrder = 3;
  return mesh;
}
const ginghamTex = () => DX.ginghamT();
