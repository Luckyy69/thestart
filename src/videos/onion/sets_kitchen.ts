// OWNER: sets agent. The KITCHEN (shots 1, 3, 6), local to KITCHEN = (0,0,0) (story.ts header): a small, warm, lived-in
// kitchen. Butter-yellow plaster walls, a cream + terracotta CHECKERBOARD floor, white subway tiles, sage-green shaker
// cabinets with brass knobs, a butcher-block ISLAND (painted panel front, a gingham dish towel on a brass bar, a wicker
// basket), the WINDOW behind-left of BEAN (a real hole: white frame + cross mullion, a deep sill with a potted basil, a
// garlic braid, gingham tie-back curtains + valance, a sink + gooseneck tap under it), open SHELVES behind BEAN (pasta
// jars, spice tins, a cookie jar shaped like a BEAN), a retro cream FRIDGE (magnets + a child's crayon drawing of an
// ANGRY ONION: gag), a calendar, a red radio, copper pans on a rail, a utensil crock, beams + plank ceiling, a hanging
// pothos, the enamel pendant LAMP (bulb exactly at LAMP_AT).
// Outside the window: an emissive VIEW plane (golden-hour garden -> shot 6 NIGHT rain -> the button's SUNSET, blended by
// the rig) + the sun / moon disc on the frozen sun line, rain streaks on the glass at night.
// Light: its OWN shader rig (sets_kit imat): the frozen world sun reaches a surface ONLY through the window aperture
// (analytic: frame + cross mullion + the basil's leaf silhouettes, the valance trims the top), and reads the world
// shadow map inside that patch (BEAN, the onion, the basket throw long shadows TOWARD the camera across the board).
// Rigs per look (kitchen / peak / gas / monster / button) blended through LOOK_RAMPS like world.lookAt.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { KITCHEN, endAt, Look, FPS } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, wallZ, wallX, lump, LSet, lset, imat, setLights, setAperture, curtain, LDef } from "./sets_kit";
import * as TX from "./sets_tex";
import { KITCH, COUNTER, WINDOWS, LAMP_AT, BASKET_AT, worldSun, rigAt } from "./sets_layout";

const R = KITCH, CT = COUNTER, BZ = R.backZ;
const WIN = { x0: -1.5, x1: -0.5, y0: 1.1, y1: 2.0, val: 1.91, depth: 0.14 };   // the hole (== WINDOWS[0]); the valance's lower edge
const BACK = { top: 0.92, front: -0.9 };                                          // the back counters
const FRIDGE = { x0: 0.3, x1: 0.94, z0: BZ, z1: -0.88, h: 1.86 };
const SHELF = { x0: -0.44, x1: 0.27, ys: [1.64, 1.99], d: 0.22 };
const UPPER = { y0: 1.66, y1: 2.34, d: 0.32 };
const VIEW_Z = -3.6;
/** the basil on the sill: leaf blobs in the window plane (a.x, a.y from the clear opening's centre, radius) */
const OPEN_C = { x: (WIN.x0 + WIN.x1) / 2, y: (WIN.y0 + WIN.val) / 2 }, OPEN_H = { w: (WIN.x1 - WIN.x0) / 2, h: (WIN.val - WIN.y0) / 2 };
const LEAVES: C3[] = [[-0.34, -0.31, 0.05], [-0.27, -0.26, 0.045], [-0.31, -0.19, 0.042], [-0.4, -0.34, 0.036]];
/** ... and the GARLIC braid hanging inside the opening's right edge (bulb blobs) */
const GARLIC: C3[] = [[0.42, 0.28, 0.038], [0.4, 0.17, 0.04], [0.43, 0.06, 0.04], [0.41, -0.05, 0.038]];

type Rig = { au: C3; ad: C3; sun: C3; win: C3; lamp: C3; bounce: C3; fill: C3; under: C3; view: C3; viewN: number; viewD: number; disc: C3; moon: number; rain: number; bulb: number };
const R0: Rig = { au: [0, 0, 0], ad: [0, 0, 0], sun: [0, 0, 0], win: [0, 0, 0], lamp: [0, 0, 0], bounce: [0, 0, 0], fill: [0, 0, 0], under: [0, 0, 0], view: [1, 1, 1], viewN: 0, viewD: 0, disc: [0, 0, 0], moon: 0, rain: 0, bulb: 1 };
const RIGS: Partial<Record<Look, Rig>> = {
  // golden hour: a honey backlight through the window, a clear blue room shade, a warm lamp on low
  kitchen: { ...R0, au: [0.27, 0.34, 0.6], ad: [0.21, 0.15, 0.12], sun: [4.4, 3.0, 1.55], win: [0.42, 0.33, 0.22], lamp: [0.16, 0.11, 0.06], bounce: [0.34, 0.21, 0.1], fill: [0.3, 0.28, 0.4], view: [1, 1, 1], disc: [1.7, 1.25, 0.75], bulb: 1 },
  // THE PEAK: a hard pop-art warm-white key, the room drops into magenta-navy
  peak: { ...R0, au: [0.1, 0.09, 0.36], ad: [0.28, 0.06, 0.24], sun: [5.6, 4.9, 3.0], win: [0.6, 0.5, 0.35], lamp: [0.1, 0.05, 0.12], bounce: [0.42, 0.22, 0.3], fill: [0.36, 0.1, 0.44], view: [1.2, 1.05, 0.95], disc: [2.0, 1.8, 1.4], bulb: 1.2 },
  // the gas: hazy, sickly yellow-green
  gas: { ...R0, au: [0.24, 0.32, 0.22], ad: [0.22, 0.24, 0.1], sun: [3.2, 3.5, 1.6], win: [0.4, 0.45, 0.22], lamp: [0.12, 0.13, 0.05], bounce: [0.26, 0.3, 0.1], fill: [0.2, 0.26, 0.12], view: [0.95, 1.05, 0.72], disc: [1.4, 1.5, 0.8], bulb: 1 },
  // the kitchen at NIGHT (the onion's POV): cold moon through the rain, near-black shade, a sickly under-glow from the board
  monster: { ...R0, au: [0.07, 0.08, 0.19], ad: [0.03, 0.03, 0.055], sun: [1.0, 1.25, 2.1], win: [0.07, 0.09, 0.2], lamp: [0, 0, 0], bounce: [0.03, 0.04, 0.09], fill: [0.04, 0.05, 0.11], under: [0.12, 0.2, 0.15], view: [0.95, 0.95, 1.05], viewN: 1, disc: [0.95, 1.0, 1.15], moon: 1, rain: 1, bulb: 0 },
  // the button: the lights back on, the warm deep-orange SUNSET through the window
  button: { ...R0, au: [0.24, 0.27, 0.58], ad: [0.22, 0.13, 0.12], sun: [4.6, 2.1, 1.0], win: [0.5, 0.3, 0.2], lamp: [0.32, 0.21, 0.1], bounce: [0.42, 0.2, 0.1], fill: [0.3, 0.24, 0.4], view: [1, 1, 1], viewD: 1, disc: [1.9, 0.95, 0.5], bulb: 1.4 },
};

const viewMat = (day: THREE.Texture, night: THREE.Texture, dusk: THREE.Texture) => new THREE.ShaderMaterial({
  uniforms: { tA: { value: day }, tB: { value: night }, tC: { value: dusk }, wN: { value: 0 }, wD: { value: 0 }, k: { value: new THREE.Vector3(1, 1, 1) } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tA, tB, tC; uniform float wN, wD; uniform vec3 k; varying vec2 vUv;
    void main(){ vec3 c = texture2D(tA, vUv).rgb; c = mix(c, texture2D(tB, vUv).rgb, wN); c = mix(c, texture2D(tC, vUv).rgb, wD); gl_FragColor = vec4(c * k, 1.0); }`,
  fog: false,
});

export class Kitchen {
  root = new THREE.Group(); S: LSet = lset();
  casters: THREE.Mesh[] = [];
  lampG = new THREE.Group(); lampCasters: THREE.Mesh[] = [];
  private view: THREE.Mesh; private vmat: THREE.ShaderMaterial; private sunM: THREE.Mesh; private moonM: THREE.Mesh; private rain: THREE.Mesh;
  private bulb: THREE.Mesh; private emMat: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S;
    G.position.set(...KITCHEN);
    const b = new Bat(), fu = new Bat(), cs = new Bat(), sh = new Bat(); // sh: the only casters (the back wall with its window HOLE, the island, the basket, the lamp): no shelf clutter / mullion bars on the cards
    const plaster = imat(S, { map: TX.plasterTex(), rim: 0.05 }), checker = imat(S, { map: TX.checkerTex(), rep: [1 / 1.2, 1 / 1.2], spec: 40, specK: 0.25 });
    const subway = imat(S, { map: TX.subwayTex(), rep: [1 / 0.6, 1 / 0.6], spec: 60, specK: 0.4 }), butcher = imat(S, { map: TX.butcherTex(), spec: 30, specK: 0.2 });
    const plank = imat(S, { map: TX.plankTex() }), door = imat(S, { map: TX.doorTex(), spec: 30, specK: 0.15 }), drawer = imat(S, { map: TX.doorTex(true), spec: 30, specK: 0.15 });
    const paint = imat(S, { spec: 25, specK: 0.12 }), wood = imat(S, { map: TX.plankTex(), rep: [2, 2] }), brass = imat(S, { spec: 70, specK: 0.9, rim: 0.3 });
    const copper = imat(S, { spec: 50, specK: 1.0, rim: 0.4 }), steel = imat(S, { spec: 90, specK: 0.9, rim: 0.2 }), ceramic = imat(S, { spec: 60, specK: 0.5, rim: 0.15 });
    const glass = imat(S, { spec: 90, specK: 0.8, rim: 0.5 }), leaf = imat(S, { rim: 0.25 }), cloth = imat(S, { rim: 0.2 });
    const wicker = imat(S, { map: TX.wickerTex(), rep: [6, 3] });
    this.emMat = imat(S, { col: "#000000", em: [1, 1, 1] });
    const CREAM = "#f6efdc", SAGE = "#8fae8a", TRIM = "#fbf7ec";

    // ---------------- floor, walls, ceiling ----------------
    b.add(flat(R.x0, BZ, R.x1, R.frontZ, 0), checker);
    // the back wall is a REAL hole + it CASTS into the world shadow map: the world sun (cards, props) only gets in through the window
    sh.add(wallZ(R.x0, R.x1, 0, R.ceilY, BZ, [[WIN.x0, WIN.x1, WIN.y0, WIN.y1]]), plaster);
    b.add(wallX(R.x0, BZ, R.frontZ, 0, R.ceilY), plaster); b.add(wallX(R.x1, BZ, R.frontZ, 0, R.ceilY), plaster);
    // the window reveal (wall depth), the outer face round the hole
    const wd = WIN.depth;
    sh.box(plaster, WIN.x0 - 0.02, WIN.y0, BZ - wd, WIN.x0, WIN.y1, BZ, "#f0d080"); sh.box(plaster, WIN.x1, WIN.y0, BZ - wd, WIN.x1 + 0.02, WIN.y1, BZ, "#f0d080");
    sh.box(plaster, WIN.x0, WIN.y1, BZ - wd, WIN.x1, WIN.y1 + 0.02, BZ, "#f0d080");
    sh.add(wallZ(WIN.x0 - 0.6, WIN.x1 + 0.6, WIN.y0 - 0.6, WIN.y1 + 0.4, BZ - wd, [[WIN.x0, WIN.x1, WIN.y0, WIN.y1]]), plaster, undefined, "#d8b070");
    // skirting + a picture rail
    fu.box(paint, R.x0, 0, BZ, R.x1, 0.1, BZ + 0.015, TRIM);
    fu.box(paint, R.x0, 2.28, BZ, R.x1, 2.31, BZ + 0.02, TRIM);
    // the ceiling: planks + beams across x (one at z -0.1 carries the lamp)
    b.add(flat(R.x0, BZ, R.x1, R.frontZ, R.ceilY), plank);
    for (const z of [-1.0, -0.1, 0.8, 1.7, 2.6, 3.45]) cs.box(wood, R.x0, R.ceilY - 0.15, z - 0.07, R.x1, R.ceilY, z + 0.07, "#b07a4a");
    fu.box(wood, R.x0, R.ceilY - 0.12, BZ, R.x1, R.ceilY, BZ + 0.1, "#a8744a"); // the wall plate
    // white subway tiles between the counters and the shelves (cut round the window)
    b.add(wallZ(R.x0, R.x1, BACK.top, 1.44, BZ + 0.004, [[WIN.x0 - 0.04, WIN.x1 + 0.04, WIN.y0 - 0.04, 3], [FRIDGE.x0 - 0.01, FRIDGE.x1 + 0.01, 0, 3]]), subway);

    // ---------------- the WINDOW: frame, cross mullion (at the light opening's centre), sill, curtains ----------------
    const mz = BZ - 0.07;
    for (const [x0, y0, x1, y1] of [[WIN.x0 - 0.07, WIN.y0 - 0.02, WIN.x0, WIN.y1 + 0.07], [WIN.x1, WIN.y0 - 0.02, WIN.x1 + 0.07, WIN.y1 + 0.07], [WIN.x0 - 0.07, WIN.y1, WIN.x1 + 0.07, WIN.y1 + 0.07]]) cs.box(paint, x0, y0, BZ, x1, y1, BZ + 0.03, TRIM);
    cs.box(paint, OPEN_C.x - 0.016, WIN.y0, mz - 0.02, OPEN_C.x + 0.016, WIN.y1, mz + 0.02, TRIM);
    cs.box(paint, WIN.x0, OPEN_C.y - 0.016, mz - 0.02, WIN.x1, OPEN_C.y + 0.016, mz + 0.02, TRIM);
    cs.box(paint, WIN.x0 - 0.02, WIN.y0, mz - 0.03, WIN.x1 + 0.02, WIN.y0 + 0.03, mz + 0.03, TRIM); // the sash bottom rail
    cs.box(paint, WIN.x0 - 0.1, WIN.y0 - 0.035, BZ - wd, WIN.x1 + 0.1, WIN.y0, BZ + 0.13, TRIM);     // the deep SILL
    // the potted BASIL on the sill (left) - its leaves match the sun shader's leaf blobs
    {
      const px = WIN.x0 + 0.17, pz = BZ + 0.04;
      cs.lathe(ceramic, [[0.001, 0], [0.05, 0], [0.065, 0.1], [0.072, 0.105], [0.072, 0.125], [0.001, 0.125]], TRS(px, WIN.y0, pz), 20, "#c8643a");
      b.add(new THREE.CircleGeometry(0.064, 18), leaf, MM(TRS(px, WIN.y0 + 0.12, pz), TRS(0, 0, 0, -Math.PI / 2)), "#4a2e1c");
      for (const [ax, ay, rr] of LEAVES) {
        const x = OPEN_C.x + ax, y = OPEN_C.y + ay;
        cs.add(lump(rr * 1.05, rr * 0.7, rr * 0.5, Math.round((x + y) * 100), 0.1, 12, false), leaf, TRS(x, y, pz + 0.01, 0.3, 0.4, ax * 3), "#4f9a3a");
        fu.rod(leaf, v3(px, WIN.y0 + 0.12, pz), v3(x, y - rr * 0.5, pz + 0.01), 0.004, 4, "#3a7a2a");
      }
    }
    // the GARLIC braid hanging inside the opening (right edge): its bulbs are blobs in the sun shader too
    {
      const z = BZ - 0.035, top = WIN.val;
      fu.rod(cloth, v3(OPEN_C.x + 0.415, top, z), v3(OPEN_C.x + 0.415, OPEN_C.y - 0.1, z), 0.007, 5, "#c8a86a");
      GARLIC.forEach(([ax, ay, rr], i) => {
        const x = OPEN_C.x + ax, y = OPEN_C.y + ay;
        cs.add(lump(rr, rr * 0.9, rr * 0.9, 70 + i, 0.15, 12, false), ceramic, TRS(x, y, z), "#f4ecdc");
        fu.add(new THREE.ConeGeometry(0.009, 0.035, 6), ceramic, TRS(x, y + rr + 0.012, z), "#d8c8a8");
        cs.add(lump(rr * 0.8, rr * 0.75, rr * 0.75, 80 + i, 0.15, 10, false), ceramic, TRS(x + (i % 2 ? 0.03 : -0.03), y - 0.03, z + 0.012), "#efe2cc");
      });
    }
    // gingham curtains: tied-back side panels (outside the opening) + a short valance (its lower edge = WIN.val)
    const gingham = imat(S, { map: TX.ginghamTex("red"), rep: [3.3, 3.3], rim: 0.25 });
    fu.rod(brass, v3(WIN.x0 - 0.2, WIN.y1 + 0.1, BZ + 0.06), v3(WIN.x1 + 0.2, WIN.y1 + 0.1, BZ + 0.06), 0.012, 8, "#c89a40");
    b.add(curtain(WIN.x0 - 0.02, WIN.x1 + 0.02, WIN.val, WIN.y1 + 0.1, BZ + 0.07, 0.015, 40, 0.7), gingham);
    for (const s of [-1, 1]) {
      const xe = s < 0 ? WIN.x0 : WIN.x1, x0 = s < 0 ? xe - 0.24 : xe + 0.02, x1 = s < 0 ? xe - 0.02 : xe + 0.24;
      const g = curtain(x0, x1, 1.0, WIN.y1 + 0.1, 0, 0.02, 34, 1.7 + s), p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) { // pinch toward the tie-back at y 1.35
        const y = p.getY(i), x = p.getX(i), pinch = Math.exp(-((y - 1.35) ** 2) / 0.02) * 0.55;
        p.setX(i, x + (xe + s * 0.13 - x) * pinch); p.setZ(i, p.getZ(i) + BZ + 0.09);
      }
      g.computeVertexNormals(); b.add(g, gingham);
      cs.torus(cloth, 0.04, 0.012, TRS(xe + s * 0.13, 1.35, BZ + 0.1), "#d83a30");
    }

    // ---------------- back counters (sage cabinets, a sink under the window) ----------------
    const baseRun = (x0: number, x1: number) => {
      cs.box(paint, x0, 0.08, BZ, x1, BACK.top - 0.04, BACK.front, SAGE);
      fu.box(paint, x0, 0, BZ, x1, 0.08, BACK.front + 0.05, "#5a6a54");                                         // toe kick
      const n = Math.max(1, Math.round((x1 - x0) / 0.5)), w = (x1 - x0) / n;
      for (let i = 0; i < n; i++) {
        const xc = x0 + w * (i + 0.5);
        b.plane(door, w - 0.02, 0.52, TRS(xc, 0.36, BACK.front + 0.002));
        b.plane(drawer, w - 0.02, 0.2, TRS(xc, 0.75, BACK.front + 0.002));
        cs.sph(brass, TRS(xc, 0.75, BACK.front + 0.016, 0, 0, 0, 0.016), 10, "#d8a840");
        cs.sph(brass, TRS(xc + (i % 2 ? -1 : 1) * (w / 2 - 0.06), 0.52, BACK.front + 0.016, 0, 0, 0, 0.016), 10, "#d8a840");
      }
    };
    baseRun(R.x0, FRIDGE.x0 - 0.01); baseRun(FRIDGE.x1 + 0.01, R.x1);
    // the counter tops (a hole for the sink under the window)
    const SK = { x0: -1.28, x1: -0.72, z0: -1.42, z1: -1.0 };
    const top = (x0: number, z0: number, x1: number, z1: number) => cs.box(butcher, x0, BACK.top - 0.04, z0, x1, BACK.top, z1, "#e8d0b0");
    top(R.x0, BZ, SK.x0, BACK.front - 0.03); top(SK.x1, BZ, FRIDGE.x0 - 0.01, BACK.front - 0.03); top(SK.x0, BZ, SK.x1, SK.z0); top(SK.x0, SK.z1, SK.x1, BACK.front - 0.03);
    top(FRIDGE.x1 + 0.01, BZ, R.x1, BACK.front - 0.03);
    // the sink basin (steel, open top) + a gooseneck tap
    b.box(steel, SK.x0, BACK.top - 0.2, SK.z0, SK.x1, BACK.top - 0.19, SK.z1, "#9aa0a8");
    for (const [x0, z0, x1, z1] of [[SK.x0, SK.z0, SK.x0 + 0.005, SK.z1], [SK.x1 - 0.005, SK.z0, SK.x1, SK.z1], [SK.x0, SK.z0, SK.x1, SK.z0 + 0.005], [SK.x0, SK.z1 - 0.005, SK.x1, SK.z1]]) b.box(steel, x0, BACK.top - 0.2, z0, x1, BACK.top - 0.04, z1, "#b8bec6");
    fu.tube(steel, [v3(-1.0, BACK.top, -1.45), v3(-1.0, 1.06, -1.45), v3(-1.0, 1.12, -1.38), v3(-1.0, 1.06, -1.27), v3(-1.0, 1.02, -1.25)], 0.014, 24, "#c8ccd4");
    for (const s of [-1, 1]) cs.cyl(steel, 0.02, 0.022, 0.05, 10, TRS(-1.0 + s * 0.11, BACK.top + 0.025, -1.44), "#c8ccd4");
    // upper cabinets (left of the window; right of the fridge) + a small one over the fridge
    const upper = (x0: number, x1: number, y0 = UPPER.y0) => {
      cs.box(paint, x0, y0, BZ, x1, UPPER.y1, BZ + UPPER.d, SAGE);
      const n = Math.max(1, Math.round((x1 - x0) / 0.45)), w = (x1 - x0) / n;
      for (let i = 0; i < n; i++) { const xc = x0 + w * (i + 0.5); b.plane(door, w - 0.02, UPPER.y1 - y0 - 0.03, TRS(xc, (y0 + UPPER.y1) / 2, BZ + UPPER.d + 0.002)); cs.sph(brass, TRS(xc + (i % 2 ? 1 : -1) * (w / 2 - 0.05), y0 + 0.07, BZ + UPPER.d + 0.016, 0, 0, 0, 0.016), 10, "#d8a840"); }
      fu.box(paint, x0 - 0.01, UPPER.y1, BZ, x1 + 0.01, UPPER.y1 + 0.04, BZ + UPPER.d + 0.03, TRIM); // crown
    };
    upper(R.x0, -1.66); upper(FRIDGE.x1 + 0.01, R.x1); upper(FRIDGE.x0, FRIDGE.x1, 1.98);
    // the top of the cabinets (the POV looks up): a basket, a big jar, an old teapot
    cs.cyl(wicker, 0.12, 0.1, 0.12, 16, TRS(1.4, UPPER.y1 + 0.1, BZ + 0.16), "#ffffff");
    cs.lathe(ceramic, [[0.001, 0], [0.08, 0], [0.1, 0.08], [0.08, 0.16], [0.03, 0.18], [0.001, 0.2]], TRS(1.85, UPPER.y1 + 0.04, BZ + 0.16), 18, "#4a8ac8");
    cs.lathe(ceramic, [[0.001, 0], [0.07, 0], [0.07, 0.22], [0.05, 0.24], [0.001, 0.24]], TRS(-1.9, UPPER.y1 + 0.04, BZ + 0.15), 16, "#e8c87a");
    // copper pans on a rail (right of the fridge, under the upper cabinets)
    fu.rod(brass, v3(1.5, 1.52, BZ + 0.05), v3(2.15, 1.52, BZ + 0.05), 0.01, 8, "#c89a40");
    [[1.62, 0.09], [1.84, 0.11], [2.05, 0.08]].forEach(([x, rr], i) => {
      const yc = 1.47 - rr - 0.02;
      cs.cyl(copper, rr, rr * 0.92, 0.05, 20, TRS(x, yc, BZ + 0.07, 0, Math.PI / 2), "#d0703a");
      fu.rod(copper, v3(x, yc + rr, BZ + 0.075), v3(x, 1.52, BZ + 0.06), 0.008, 6, "#b85a2a");
      fu.torus(brass, 0.012, 0.004, TRS(x, 1.515, BZ + 0.055), "#c89a40");
      void i;
    });
    // the calendar (left of the window)
    b.plane(imat(S, { map: TX.calendarTex() }), 0.26, 0.39, TRS(-1.92, 1.36, BZ + 0.006));
    // ---------------- the FRIDGE ----------------
    {
      const F = FRIDGE, w = F.x1 - F.x0, d = F.z1 - F.z0;
      cs.rbox(ceramic, w, F.h - 0.06, d, 0.07, TRS((F.x0 + F.x1) / 2, 0.06 + (F.h - 0.06) / 2, (F.z0 + F.z1) / 2), CREAM, 4);
      fu.box(paint, F.x0 + 0.03, 0, F.z0, F.x1 - 0.03, 0.06, F.z1 - 0.04, "#4a4a4a");
      b.plane(imat(S, { map: TX.fridgeTex(), spec: 50, specK: 0.35 }), w - 0.07, 0.96, TRS((F.x0 + F.x1) / 2, 1.34, F.z1 + 0.002));
      fu.box(paint, F.x0 + 0.03, 0.84, F.z1, F.x1 - 0.03, 0.855, F.z1 + 0.004, "#b8ae98"); // the door gap
      fu.tube(steel, [v3(F.x0 + 0.06, 1.0, F.z1 + 0.004), v3(F.x0 + 0.06, 1.0, F.z1 + 0.04), v3(F.x0 + 0.06, 1.3, F.z1 + 0.045), v3(F.x0 + 0.06, 1.3, F.z1 + 0.004)], 0.012, 20, "#d8dce4");
      fu.tube(steel, [v3(F.x0 + 0.06, 0.62, F.z1 + 0.004), v3(F.x0 + 0.06, 0.62, F.z1 + 0.035), v3(F.x0 + 0.06, 0.78, F.z1 + 0.04), v3(F.x0 + 0.06, 0.78, F.z1 + 0.004)], 0.011, 16, "#d8dce4");
    }
    // ---------------- open SHELVES behind BEAN: jars, tins, the BEAN cookie jar ----------------
    {
      const sh = SHELF;
      for (const y of sh.ys) {
        cs.box(wood, sh.x0, y - 0.03, BZ, sh.x1, y, BZ + sh.d, "#c08a52");
        for (const x of [sh.x0 + 0.06, sh.x1 - 0.06]) fu.add(new THREE.BoxGeometry(0.02, 0.12, 0.14), paint, TRS(x, y - 0.09, BZ + 0.07), "#3a3a3a");
      }
      const y0 = sh.ys[0], y1 = sh.ys[1], z = BZ + 0.1;
      // lower shelf: three glass jars (penne, spaghetti, lentils) + spice tins
      const jar = (x: number, h: number, rr: number, fill: string, lid: string, key: string, y = y0) => {
        cs.lathe(glass, [[0.001, 0], [rr, 0], [rr, h - 0.02], [rr * 0.85, h], [0.001, h]], TRS(x, y, z), 18, "#d8ecf0");
        fu.cyl(cloth, rr * 0.92, rr * 0.92, h * 0.7, 14, TRS(x, y + h * 0.37, z), fill);
        cs.cyl(brass, rr * 0.88, rr * 0.88, 0.025, 16, TRS(x, y + h + 0.012, z), lid);
        b.plane(imat(S, { map: TX.labelTex(key, "#fff4d8", "#7a3a1a") }), rr * 1.5, rr * 0.95, TRS(x, y + h * 0.45, z + rr + 0.002));
      };
      jar(-0.36, 0.2, 0.05, "#f4c050", "#d84a2a", "PASTA"); jar(-0.235, 0.27, 0.042, "#f0d890", "#3a8a4a", "SPAGH");
      jar(0.17, 0.16, 0.05, "#c8643a", "#4a6ad0", "BEANS");
      [["SALT", "#e84a3a"], ["PEPPER", "#3a6ad8"], ["CURRY", "#e8b030"]].forEach(([k, c], i) => {
        const x = -0.06 + i * 0.07;
        cs.cyl(steel, 0.027, 0.027, 0.09, 14, TRS(x, y0 + 0.045, z + 0.02), c);
        b.plane(imat(S, { map: TX.labelTex(k, "#ffffff", c) }), 0.05, 0.035, TRS(x, y0 + 0.045, z + 0.0475));
      });
      // upper shelf: the BEAN cookie jar (a big bean with a face, a lid like a hat), a teapot, a little cactus
      const bx = -0.25, by = y1;
      cs.add(lump(0.085, 0.12, 0.075, 3, 0.04, 20, false), ceramic, TRS(bx, by + 0.12, z), "#e8b04a");
      cs.add(lump(0.07, 0.035, 0.062, 4, 0.05, 16, true), ceramic, TRS(bx, by + 0.205, z), "#d84a3a");
      cs.sph(ceramic, TRS(bx, by + 0.245, z, 0, 0, 0, 0.018), 10, "#d84a3a");
      for (const s of [-1, 1]) cs.sph(glass, TRS(bx + s * 0.026, by + 0.14, z + 0.07, 0, 0, 0, 0.011), 8, "#1a1a1a");
      fu.tube(paint, [v3(bx - 0.025, by + 0.105, z + 0.07), v3(bx, by + 0.093, z + 0.076), v3(bx + 0.025, by + 0.105, z + 0.07)], 0.004, 10, "#5a2a1a");
      cs.lathe(ceramic, [[0.001, 0], [0.06, 0], [0.075, 0.06], [0.06, 0.11], [0.02, 0.12], [0.001, 0.13]], TRS(0.02, by, z), 18, "#f4f0e8");
      fu.tube(ceramic, [v3(0.09, by + 0.06, z), v3(0.13, by + 0.09, z), v3(0.15, by + 0.12, z)], 0.01, 10, "#f4f0e8");
      cs.lathe(ceramic, [[0.001, 0], [0.035, 0], [0.04, 0.05], [0.001, 0.05]], TRS(0.19, by, z), 14, "#c8643a");
      cs.add(lump(0.025, 0.06, 0.025, 9, 0.12, 12, false), leaf, TRS(0.19, by + 0.09, z), "#5a9a4a");
    }
    // ---------------- on the back counter: a red RADIO, a utensil crock with wooden spoons ----------------
    {
      cs.rbox(paint, 0.24, 0.15, 0.1, 0.03, TRS(-0.2, BACK.top + 0.075, -1.4), "#d8483a", 3);
      b.plane(imat(S, { map: TX.radioTex() }), 0.22, 0.135, TRS(-0.2, BACK.top + 0.075, -1.349));
      fu.rod(steel, v3(-0.13, BACK.top + 0.15, -1.42), v3(-0.02, BACK.top + 0.42, -1.44), 0.003, 4, "#c8ccd4");
      cs.lathe(ceramic, [[0.001, 0], [0.06, 0], [0.065, 0.16], [0.001, 0.16]], TRS(0.12, BACK.top, -1.32), 16, "#3a6ab0");
      for (const [dx, dz, h] of [[-0.02, 0, 0.32], [0.02, 0.01, 0.29], [0, -0.02, 0.35]]) {
        fu.rod(wood, v3(0.12 + dx, BACK.top + 0.05, -1.32 + dz), v3(0.12 + dx * 3, BACK.top + h, -1.32 + dz * 3), 0.007, 5, "#c89a60");
        cs.sph(wood, TRS(0.12 + dx * 3, BACK.top + h + 0.03, -1.32 + dz * 3, 0, 0, 0, [0.025, 0.04, 0.012]), 10, "#c89a60");
      }
    }
    // ---------------- the hanging POTHOS (macrame from the beam at z -1.0) ----------------
    {
      const hx = -0.42, hz = -1.0, py = 2.0;
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; fu.rod(cloth, v3(hx, R.ceilY - 0.15, hz), v3(hx + Math.cos(a) * 0.08, py + 0.06, hz + Math.sin(a) * 0.08), 0.004, 4, "#f0e4c8"); }
      cs.lathe(ceramic, [[0.001, 0], [0.06, 0], [0.09, 0.1], [0.1, 0.12], [0.001, 0.12]], TRS(hx, py - 0.06, hz), 18, "#e8e0d0");
      for (let v = 0; v < 6; v++) {
        const a = v * 1.05 + 0.3, L = 0.25 + (v % 3) * 0.12, pts: THREE.Vector3[] = [];
        for (let k = 0; k <= 6; k++) { const u = k / 6; pts.push(v3(hx + Math.cos(a) * (0.09 + u * 0.06), py + 0.05 - u * L, hz + Math.sin(a) * (0.09 + u * 0.06))); }
        fu.tube(leaf, pts, 0.004, 12, "#3a7a2a", 4);
        for (let k = 1; k <= 6; k += 1) { const p = pts[k]; cs.add(lump(0.028, 0.02, 0.014, v * 10 + k, 0.1, 10, false), leaf, TRS(p.x, p.y, p.z, a + k, 0.4, 0.3), k % 2 ? "#5aa040" : "#7ab850"); }
      }
    }
    // ---------------- the ISLAND counter ----------------
    {
      const C = CT;
      sh.box(paint, C.x0, 0.08, C.z0, C.x1, C.top - 0.04, C.z1, SAGE);
      fu.box(paint, C.x0 + 0.05, 0, C.z0 + 0.05, C.x1 - 0.05, 0.08, C.z1 - 0.05, "#5a6a54");
      sh.box(butcher, C.x0 - 0.04, C.top - 0.04, C.z0 - 0.05, C.x1 + 0.04, C.top, C.z1 + 0.05, "#ffffff");
      // painted front panels (doors + drawers), brass knobs, end panels
      const n = 4, w = (C.x1 - C.x0) / n;
      for (let i = 0; i < n; i++) {
        const xc = C.x0 + w * (i + 0.5);
        b.plane(door, w - 0.03, 0.52, TRS(xc, 0.37, C.z1 + 0.002));
        b.plane(drawer, w - 0.03, 0.2, TRS(xc, 0.75, C.z1 + 0.002));
        sh.sph(brass, TRS(xc, 0.75, C.z1 + 0.016, 0, 0, 0, 0.017), 10, "#d8a840");
        sh.sph(brass, TRS(xc + (i % 2 ? -1 : 1) * (w / 2 - 0.07), 0.55, C.z1 + 0.016, 0, 0, 0, 0.017), 10, "#d8a840");
      }
      for (const x of [C.x0 - 0.002, C.x1 + 0.002]) b.plane(door, C.z1 - C.z0 - 0.04, 0.72, TRS(x, 0.46, 0, x < 0 ? -Math.PI / 2 : Math.PI / 2));
      // the brass towel bar + a blue gingham DISH TOWEL folded over it
      const ty = 0.67, tz = C.z1 + 0.05;
      fu.rod(brass, v3(-0.7, ty, tz), v3(-0.2, ty, tz), 0.008, 8, "#d8a840");
      for (const x of [-0.7, -0.2]) fu.rod(brass, v3(x, ty, C.z1), v3(x, ty, tz), 0.006, 6, "#d8a840");
      const towel = imat(S, { map: TX.ginghamTex("blue"), rep: [3.3, 3.3], rim: 0.3 });
      b.add(curtain(-0.6, -0.33, 0.36, ty, tz + 0.012, 0.008, 60, 2.2), towel);
      b.add(curtain(-0.6, -0.33, 0.52, ty, tz - 0.012, 0.006, 60, 0.4), towel);
      sh.box(paint, -0.6, ty - 0.004, tz - 0.012, -0.33, ty + 0.01, tz + 0.012, "#5a7ad0");
    }
    // ---------------- the wicker BASKET (base at BASKET_AT, rim ~0.11 above; a gingham liner) ----------------
    {
      const [bx, by, bz] = BASKET_AT, M = (x: number, y: number, z: number) => MM(TRS(bx, by, bz), TRS(x, y, z, 0, 0, 0, [1, 1, 0.8]));
      sh.lathe(wicker, [[0.001, 0.0], [0.12, 0.0], [0.15, 0.1], [0.152, 0.105], [0.14, 0.105], [0.11, 0.008], [0.001, 0.008]], M(0, 0, 0), 28, "#ffffff");
      sh.torus(wicker, 0.15, 0.012, MM(M(0, 0.105, 0), TRS(0, 0, 0, 0, Math.PI / 2)), "#d8a860");
      b.add(curtain(-0.12, 0.12, 0.08, 0.135, 0, 0.01, 50, 3.1), imat(S, { map: TX.ginghamTex("red"), rep: [3.3, 3.3] }), MM(TRS(bx, by, bz - 0.1), TRS(0, 0, 0, 0, -0.35)));
      fu.tube(wicker, [v3(bx - 0.14, by + 0.1, bz), v3(bx - 0.1, by + 0.28, bz), v3(bx, by + 0.31, bz), v3(bx + 0.1, by + 0.28, bz), v3(bx + 0.14, by + 0.1, bz)], 0.012, 30, "#c8904a");
    }
    // ---------------- the pendant LAMP (enamel shade; the bulb centre == LAMP_AT) ----------------
    {
      const [lx, ly, lz] = LAMP_AT, lf = new Bat(), ls = new Bat(); // (cam) its own group: hidden in shot 3 (the peak close-up would have it over the BOOM!)
      lf.rod(cloth, v3(lx, ly + 0.2, lz), v3(lx, R.ceilY - 0.15, lz), 0.006, 6, "#2a2a2a");
      ls.lathe(ceramic, [[0.21, -0.07], [0.2, -0.055], [0.15, 0.03], [0.07, 0.1], [0.035, 0.15], [0.03, 0.2]], TRS(lx, ly, lz), 32, "#3f8f62");
      lf.lathe(ceramic, [[0.205, -0.065], [0.195, -0.052], [0.146, 0.028], [0.068, 0.096]], TRS(lx, ly - 0.004, lz), 32, "#fff8ea");
      ls.cyl(brass, 0.03, 0.03, 0.04, 12, TRS(lx, ly + 0.17, lz), "#d8a840");
      this.bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.4, 1.0), fog: false }));
      this.bulb.position.set(lx, ly, lz); this.bulb.layers.set(NOINK); this.lampG.add(this.bulb);
      G.add(this.lampG);
      lf.cyl(brass, 0.022, 0.022, 0.05, 10, TRS(lx, ly + 0.055, lz), "#b8903a");
      lf.build(this.lampG, false); this.lampCasters = ls.build(this.lampG, true);
    }
    // ---------------- OUTSIDE: the view (day / night / dusk), the sun + moon discs, rain on the glass ----------------
    {
      const cl = TX.clampT;
      this.vmat = viewMat(cl(TX.viewTex("day")), cl(TX.viewTex("night")), cl(TX.viewTex("dusk")));
      this.view = new THREE.Mesh(new THREE.PlaneGeometry(5, 4), this.vmat);
      this.view.position.set(-1.0, 1.75, VIEW_Z); this.view.layers.set(NOINK); this.view.frustumCulled = false; G.add(this.view);
      const disc = (moon: boolean) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: TX.discTex(moon), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
        m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 2; G.add(m); return m;
      };
      this.sunM = disc(false); this.moonM = disc(true);
      const rt = TX.rainTex().clone(); rt.wrapS = rt.wrapT = THREE.RepeatWrapping; rt.needsUpdate = true;
      this.rain = new THREE.Mesh(new THREE.PlaneGeometry(WIN.x1 - WIN.x0, WIN.y1 - WIN.y0), new THREE.MeshBasicMaterial({ map: rt, transparent: true, depthWrite: false, opacity: 0, fog: false }));
      this.rain.position.set(OPEN_C.x, (WIN.y0 + WIN.y1) / 2, mz - 0.03); this.rain.layers.set(NOINK); this.rain.frustumCulled = false; this.rain.renderOrder = 3; G.add(this.rain);
    }
    b.build(G); fu.build(G, false); cs.build(G, false);
    this.casters = sh.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    this.lampG.visible = id !== 3;
    const S = this.S, rg = rigAt(RIGS, id, f) ?? (RIGS.kitchen as Rig), sun = worldSun(id);
    // shot 6: the lamp is OFF in the horror, and CLICKS on at BEAT.lights (2 frames), ahead of the smooth look ramp
    const click = id === 6 ? Math.max(0, Math.min(1, (f - 1004) / 2)) : 1, lampK = id === 6 ? click : 1;
    S.u.uMapK.value = 1; S.u.uOpen.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, { c: v3(OPEN_C.x, OPEN_C.y, BZ - 0.07), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: OPEN_H.w, hh: OPEN_H.h, bays: 1, pier: 0, arch: false, cols: 2, rows: 2, bar: 0.016 });
    setAperture(S, 1, null);
    const lf = [...LEAVES, ...GARLIC];
    (S.u.uLf.value as THREE.Vector3[]).forEach((L, i) => L.set(...(lf[i] ?? [0, 0, 0])));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    S.u.uDK.value = 0;
    (S.u.uO.value as THREE.Vector3).set(...KITCHEN);
    (S.u.uBA0.value as THREE.Vector3).set(R.x0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(R.x1, R.ceilY, R.frontZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.6; S.u.uTT.value = t; S.u.uFogCap.value = 0.25; S.u.uSpSh.value = 0;
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const e = endAt(id, t), under = 1 + 1.2 * e.monster;
    const lamp = rg.lamp.map((v) => v * lampK) as C3;
    const L: LDef[] = [
      { p: v3(OPEN_C.x, OPEN_C.y - 0.1, BZ + 0.35), c: rg.win, r: 1.5 },                                     // the window's sky glow
      { p: v3(LAMP_AT[0], LAMP_AT[1] - 0.08, LAMP_AT[2]), c: lamp, r: 1.3 },                                  // the pendant lamp
      { p: v3(-0.1, 1.05, 0.2), c: rg.bounce, r: 1.4 },                                                       // bounce off the sunlit board + counter
      { p: v3(0.3, 1.5, 3.0), c: rg.fill, r: 4.5 },                                                           // a cool fill from the front
      { p: v3(0.0, 0.96, 0.12), c: rg.under.map((v) => v * under) as C3, r: 1.5 },                         // shot 6: the horror under-glow from the board
      { p: v3(-0.6, 1.0, -1.1), c: rg.bounce.map((v) => v * 0.5) as C3, r: 1.1 },                           // bounce off the sink counter under the window
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.emMat.uniforms.uEm.value as THREE.Vector3).set(1, 1, 1);
    // the bulb (on / off), the view (day -> night -> sunset; two soft thunder pulses on "monster"), the discs, the rain
    const bk = rg.bulb * lampK;
    (this.bulb.material as THREE.MeshBasicMaterial).color.setRGB(0.28 + 1.4 * bk, 0.28 + 1.2 * bk, 0.3 + 0.8 * bk);
    const fm = f - 986, thunder = id === 6 && fm >= 0 && fm < 14 ? Math.exp(-(((fm - 1.5) / 1.6) ** 2)) * 0.9 + Math.exp(-(((fm - 7) / 2.2) ** 2)) * 0.6 : 0;
    const u = this.vmat.uniforms;
    u.wN.value = rg.viewN; u.wD.value = rg.viewD;
    (u.k.value as THREE.Vector3).set(rg.view[0] * (1 + 1.3 * thunder), rg.view[1] * (1 + 1.4 * thunder), rg.view[2] * (1 + 1.6 * thunder));
    const wc = v3(OPEN_C.x, OPEN_C.y + 0.1, BZ), k = (VIEW_Z + 0.15 - wc.z) / Math.min(-0.05, sun.z);
    for (const [m, w] of [[this.sunM, 1 - rg.moon], [this.moonM, rg.moon]] as [THREE.Mesh, number][]) {
      m.visible = w > 0.01 && sun.z < -0.2;
      m.position.copy(wc).addScaledVector(sun, k); m.position.z = VIEW_Z + 0.15;
      m.scale.setScalar(m === this.moonM ? 0.9 : 1.3);
      (m.material as THREE.MeshBasicMaterial).color.setRGB(rg.disc[0] * w, rg.disc[1] * w, rg.disc[2] * w);
    }
    const rm = this.rain.material as THREE.MeshBasicMaterial;
    rm.opacity = 0.75 * rg.rain; this.rain.visible = rg.rain > 0.01;
    rm.map!.offset.set(0, (t * 1.3) % 1);
    void FPS;
  }
}
