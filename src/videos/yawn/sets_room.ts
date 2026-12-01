// OWNER: agent a (sets). REUSED FROM asleep/sets_room.ts (via door) as-is: rigs "room" (golden, shots 1 + 3), "peak"
// (the meme, shot 3) and "dusk" (the button, shot 6); no lights-off LED logic; the TV glow is the game's. Re-dress for
// "Blood Falls Down" (see the brief: a snack plate, crumbs, the controller on the sofa ...). Original header:
// The LIVING ROOM (shots 1, 3, 5), local to ROOM = (0,0,0) (story.ts header): a small, warm,
// lived-in family living room a kid games in. Dusty-sage plaster walls (a faint stencilled sprig), honey-oak floorboards,
// a navy-bordered KILIM rug, a chunky rust CORDUROY sofa (rolled arms, mismatched pillows: mustard dots, "PLAYER 1",
// navy stripes; a crocheted granny-square throw over the left arm), the WINDOW behind-left of BEAN (a REAL hole in a
// 14 cm wall with a centre mullion, a deep sill and venetian BLINDS: 16 real slat meshes, room edge raised, a headrail,
// ladder cords, a pull cord + tassel), a floating SHELF over the sofa (a goldfish bowl whose fish wears a tiny gaming
// HEADSET, a stack of board games, a succulent, books), framed photos (BABY'S FIRST FOOT, the family, a crooked
// WORLD'S OKAYEST GAMER certificate) + a SOCK QUEST poster, a side table with a stack of CAPTAIN SOCK comics + a milk
// glass, a monstera, a plum beanbag (unused: BEAN sits on his leg on the floor right next to it), the retro tripod
// floor LAMP (drum shade, bulb exactly at LAMP_AT), the low walnut TV STAND (yawed to the TV; game cartridges, a
// controller dock with a little LED, cables to a power strip).
// Outside the window: an emissive VIEW plane (golden-hour rooftops + street tree -> dusk with stars + lit windows ->
// the warm last ember of "home"), blended by the rig, + the sun disc on the frozen sun line.
// Light: its OWN shader rig (sets_kit imat): the frozen world sun reaches a surface ONLY through the window aperture
// (analytic: the frame + mullion) and reads the world shadow map there (uMapK 1): the real slats cut it into STRIPES,
// BEAN + the sofa throw long shadows toward the camera. Rigs per look (room / peak / dusk / off / home) blended through
// LOOK_RAMPS like world.lookAt; the lamp, the TV glow and the bulb follow the look + story endAt / tvMode.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { ROOM, Look, FPS, TV_L, TV_N } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, wallZ, wallX, lump, LSet, lset, imat, setLights, setAperture, sweepZ, LDef } from "./sets_kit";
import * as TX from "./sets_tex";
import * as DZ from "./sets_dztex";
import { ROOMD, SOFA, RUG, WINDOWS, BLINDS, LAMP_AT, TV_STAND_AT, worldSun, rigAt } from "./sets_layout";
import { tvMode } from "./props";

const R = ROOMD, BZ = R.backZ, WD = 0.14, F_SEAT = SOFA.seat;
const W0 = WINDOWS[0], WIN = { x0: W0.c[0] - W0.w / 2, x1: W0.c[0] + W0.w / 2, y0: W0.c[1] - W0.h / 2, y1: W0.c[1] + W0.h / 2 };
const SLAT_Z = BZ - 0.06, SLAT_W = 0.07, MULL_Z = BZ - 0.12;
const VIEW_Z = -3.6;
const TV_YAW = Math.atan2(TV_N[0], TV_N[2]);
const SHELF = { x0: 0.3, x1: 1.22, y: 1.7, d: 0.2 };

type Rig = { au: C3; ad: C3; sun: C3; win: C3; lamp: number; bounce: C3; fill: C3; tv: number; viewD: number; viewH: number; view: C3; disc: C3; led: number };
const R0: Rig = { au: [0, 0, 0], ad: [0, 0, 0], sun: [0, 0, 0], win: [0, 0, 0], lamp: 0, bounce: [0, 0, 0], fill: [0, 0, 0], tv: 1, viewD: 0, viewH: 0, view: [1, 1, 1], disc: [0, 0, 0], led: 1 };
const RIGS: Partial<Record<Look, Rig>> = {
  // golden hour: a honey backlight through the blinds, a clear blue room shade, the lamp off
  room: { ...R0, au: [0.25, 0.32, 0.58], ad: [0.2, 0.15, 0.12], sun: [4.6, 3.1, 1.6], win: [0.75, 0.52, 0.3], bounce: [0.42, 0.26, 0.12], fill: [0.28, 0.27, 0.4], disc: [1.8, 1.3, 0.75] },
  // THE PEAK: a hard pop-art warm-white key, the room drops into magenta-navy
  peak: { ...R0, au: [0.12, 0.08, 0.36], ad: [0.3, 0.06, 0.24], sun: [6.0, 5.2, 3.1], win: [0.6, 0.5, 0.35], bounce: [0.44, 0.22, 0.3], fill: [0.38, 0.1, 0.46], view: [1.15, 1.05, 0.95], disc: [2.1, 1.9, 1.4] },
  // THE TURN: the sun gone, cool evening blue; the lamp on low; the window a deep-blue glow with stars
  dusk: { ...R0, au: [0.13, 0.16, 0.38], ad: [0.07, 0.065, 0.11], sun: [0.55, 0.7, 1.45], win: [0.2, 0.26, 0.58], lamp: 0.78, bounce: [0.06, 0.07, 0.12], fill: [0.12, 0.14, 0.3], viewD: 1, view: [1.05, 1.05, 1.1] },
  // (qa) the button (988-1080): the lamp up, a warm fill on the sofa corner, the room lifted (the punchline was murky)
  button: { ...R0, au: [0.2, 0.21, 0.4], ad: [0.12, 0.1, 0.12], sun: [0.55, 0.7, 1.45], win: [0.2, 0.26, 0.58], lamp: 1.0, bounce: [0.16, 0.12, 0.1], fill: [0.3, 0.25, 0.3], viewD: 1, view: [1.05, 1.05, 1.1] },
};

const viewMat = (day: THREE.Texture, dusk: THREE.Texture, home: THREE.Texture) => new THREE.ShaderMaterial({
  uniforms: { tA: { value: day }, tB: { value: dusk }, tC: { value: home }, wD: { value: 0 }, wH: { value: 0 }, k: { value: new THREE.Vector3(1, 1, 1) } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tA, tB, tC; uniform float wD, wH; uniform vec3 k; varying vec2 vUv;
    void main(){ vec3 c = texture2D(tA, vUv).rgb; c = mix(c, texture2D(tB, vUv).rgb, wD); c = mix(c, texture2D(tC, vUv).rgb, wH); gl_FragColor = vec4(c * k, 1.0); }`,
  fog: false,
});

export class LivingRoom {
  root = new THREE.Group(); S: LSet = lset(); So: LSet = lset(); private porchBulb!: THREE.Mesh;
  private view: THREE.Mesh; private vmat: THREE.ShaderMaterial; private sunM: THREE.Mesh;
  private duskG!: THREE.Group; private bulb: THREE.Mesh; private shadeMat: THREE.ShaderMaterial; private leds: THREE.Mesh[] = [];
  constructor() {
    const G = this.root, S = this.S;
    G.position.set(...ROOM);
    const b = new Bat(), fu = new Bat(), sh = new Bat(); // b/fu: receive only; sh: CASTERS (walls with the window hole, ceiling, slats, sofa, furniture)
    const plaster = imat(S, { map: TX.wallTex(), rim: 0.04 }), floor = imat(S, { map: TX.floorTex(), rep: [1 / 1.2, 1 / 1.2], spec: 40, specK: 0.3 });
    const rug = imat(S, { map: TX.rugTex() }), cord = imat(S, { map: TX.corduroyTex(), rep: [4, 4], rim: 0.12 });
    const paint = imat(S, { spec: 25, specK: 0.15 }), walnut = imat(S, { map: TX.walnutTex(), rep: [2, 2], spec: 30, specK: 0.25 });
    const brass = imat(S, { spec: 70, specK: 0.9, rim: 0.3 }), ceramic = imat(S, { spec: 60, specK: 0.5, rim: 0.15 }), glass = imat(S, { spec: 90, specK: 1.0, rim: 0.6 });
    const leaf = imat(S, { rim: 0.25 }), cloth = imat(S, { rim: 0.18 }), plastic = imat(S, { spec: 50, specK: 0.4, rim: 0.1 }), metal = imat(S, { spec: 80, specK: 0.7, rim: 0.15 });
    const TRIM = "#fbf6ea", SOFA_C = "#c8643a";

    // ---------------- floor, walls (the back wall has a REAL hole), ceiling ----------------
    b.add(flat(R.x0, BZ, R.x1, R.frontZ, 0), floor);
    sh.add(wallZ(R.x0, R.x1, 0, R.ceilY, BZ, [[WIN.x0, WIN.x1, WIN.y0, WIN.y1]]), plaster);
    sh.add(wallZ(R.x0 - 0.3, R.x1 + 0.3, -0.2, R.ceilY + 0.3, BZ - WD, [[WIN.x0, WIN.x1, WIN.y0, WIN.y1]]), plaster, undefined, "#8a9a80"); // the outer face
    sh.add(wallX(R.x0, BZ, R.frontZ, 0, R.ceilY), plaster); sh.add(wallX(R.x1, BZ, R.frontZ, 0, R.ceilY), plaster);
    sh.add(flat(R.x0 - 0.2, BZ - WD, R.x1 + 0.2, R.frontZ, R.ceilY), paint, undefined, "#f4efe4");
    // the window reveal (wall depth): sides, top, the deep sill
    sh.box(plaster, WIN.x0 - 0.02, WIN.y0, BZ - WD, WIN.x0, WIN.y1, BZ, "#e8eedc"); sh.box(plaster, WIN.x1, WIN.y0, BZ - WD, WIN.x1 + 0.02, WIN.y1, BZ, "#e8eedc");
    sh.box(plaster, WIN.x0, WIN.y1, BZ - WD, WIN.x1, WIN.y1 + 0.02, BZ, "#e8eedc");
    sh.box(paint, WIN.x0 - 0.09, WIN.y0 - 0.04, BZ - WD, WIN.x1 + 0.09, WIN.y0, BZ + 0.09, TRIM);                 // the sill
    fu.box(paint, WIN.x0 - 0.06, WIN.y0 - 0.12, BZ, WIN.x1 + 0.06, WIN.y0 - 0.04, BZ + 0.025, TRIM);              // the apron under it
    // the architrave round the opening + the centre mullion (outer plane: the sun shader's cols)
    for (const [x0, y0, x1, y1] of [[WIN.x0 - 0.08, WIN.y0, WIN.x0, WIN.y1 + 0.08], [WIN.x1, WIN.y0, WIN.x1 + 0.08, WIN.y1 + 0.08], [WIN.x0 - 0.08, WIN.y1, WIN.x1 + 0.08, WIN.y1 + 0.08]]) sh.box(paint, x0, y0, BZ, x1, y1, BZ + 0.025, TRIM);
    // (yawn) no centre mullion / transom: the courier's face must read through bare glass; one slim sash rail LOW (y 0.98)
    sh.box(paint, WIN.x0, WIN.y0 + 0.21, MULL_Z - 0.02, WIN.x1, WIN.y0 + 0.24, MULL_Z + 0.02, TRIM);
    // skirting, picture rail, crown
    fu.box(paint, R.x0, 0, BZ, R.x1, 0.11, BZ + 0.016, TRIM);
    fu.box(paint, R.x0, 2.18, BZ, WIN.x0 - 0.08, 2.21, BZ + 0.018, TRIM); fu.box(paint, WIN.x1 + 0.08, 2.18, BZ, R.x1, 2.21, BZ + 0.018, TRIM); fu.box(paint, WIN.x0 - 0.08, 2.18, BZ + 0.025, WIN.x1 + 0.08, 2.21, BZ + 0.04, TRIM);
    sh.box(paint, R.x0, R.ceilY - 0.09, BZ, R.x1, R.ceilY, BZ + 0.07, TRIM);
    fu.box(paint, R.x0, 0, BZ, R.x0 + 0.016, 0.11, R.frontZ, TRIM); fu.box(paint, R.x1 - 0.016, 0, BZ, R.x1, 0.11, R.frontZ, TRIM);
    // a wall socket + a light switch (right of the sofa, the switch beside the window)
    fu.box(paint, 1.42, 0.28, BZ, 1.56, 0.36, BZ + 0.012, TRIM);
    fu.box(paint, WIN.x1 + 0.16, 1.08, BZ, WIN.x1 + 0.24, 1.2, BZ + 0.012, TRIM); fu.box(plastic, WIN.x1 + 0.19, 1.12, BZ + 0.012, WIN.x1 + 0.21, 1.16, BZ + 0.022, "#e8e2d4");

    // ---------------- the venetian BLINDS: real slats (cast the stripes), headrail, ladder cords, pull cord + tassel ----------------
    {
      const w0 = WIN.x0 + 0.015, w1 = WIN.x1 - 0.015;
      sh.box(paint, w0, WIN.y1 - 0.045, SLAT_Z - 0.03, w1, WIN.y1, SLAT_Z + 0.03, "#f2ede0");
      // (yawn) RAISED: the slats stacked up under the headrail (the window below is bare glass)
      const BOT = WIN.y1 - 0.06 - BLINDS.n * 0.0075;
      for (let i = 0; i < BLINDS.n; i++) {
        const last = i === 0, y = last ? BOT : BOT + 0.012 + i * 0.0072;
        sh.add(new THREE.BoxGeometry(w1 - w0, last ? 0.02 : 0.004, SLAT_W), paint, TRS((w0 + w1) / 2, y, SLAT_Z, 0, last ? 0 : -0.06 * (i % 2)), last ? "#e8e0cc" : "#f6f1e4");
      }
      for (const x of [w0 + 0.22, (w0 + w1) / 2 + 0.03, w1 - 0.22]) for (const dz of [-1, 1]) fu.rod(cloth, v3(x, BOT - 0.01, SLAT_Z + dz * SLAT_W * 0.45), v3(x, WIN.y1 - 0.04, SLAT_Z + dz * SLAT_W * 0.45), 0.0025, 4, "#e8e0cc");
      const cx = w1 - 0.06, cz = SLAT_Z + 0.05;
      fu.rod(cloth, v3(cx, WIN.y1 - 0.03, SLAT_Z + 0.02), v3(cx, 1.02, cz), 0.003, 4, "#e8e0cc");
      fu.add(new THREE.CylinderGeometry(0.008, 0.016, 0.06, 10), plastic, TRS(cx, 0.99, cz), "#e8e0cc");
      fu.rod(plastic, v3(w0 + 0.06, WIN.y1 - 0.03, SLAT_Z + 0.035), v3(w0 + 0.06, 1.25, SLAT_Z + 0.04), 0.005, 6, "#f2ede0");       // the tilt wand
    }

    // ---------------- the RUG (a kilim; fringe at the short ends) ----------------
    {
      const U = RUG, top = new THREE.PlaneGeometry(U.x1 - U.x0, U.z1 - U.z0); top.rotateX(-Math.PI / 2); top.translate((U.x0 + U.x1) / 2, 0.012, (U.z0 + U.z1) / 2);
      b.add(top, rug);
      fu.box(cloth, U.x0, 0, U.z0, U.x1, 0.0115, U.z1, "#26305a");
      for (const x of [U.x0, U.x1]) for (let z = U.z0 + 0.03; z < U.z1 - 0.02; z += 0.045) fu.rod(cloth, v3(x, 0.006, z), v3(x + (x < 0 ? -0.06 : 0.06), 0.003, z + 0.006), 0.004, 4, "#f1e2c4");
    }

    // ---------------- the SOFA: rust corduroy, rolled arms, two seat + two back cushions, walnut legs ----------------
    {
      const F = SOFA, cx = (F.x0 + F.x1) / 2, aw = 0.16, iw = (F.x1 - F.x0 - 2 * aw) / 2;
      sh.rbox(cord, F.x1 - F.x0 - 0.02, 0.22, F.z1 - F.z0 - 0.04, 0.05, TRS(cx, 0.19, (F.z0 + F.z1) / 2 - 0.01), SOFA_C, 3);                   // the base
      sh.rbox(cord, F.x1 - F.x0 - 0.02, 0.36, 0.22, 0.06, TRS(cx, 0.46, F.z0 + 0.11), SOFA_C, 3);                                            // the back frame
      for (const s of [-1, 1]) {
        const x = cx + s * (iw / 2 + 0.001);
        sh.rbox(cord, iw - 0.01, 0.15, 0.64, 0.06, TRS(x, F.seat - 0.075, F.z1 - 0.33 + 0.02, 0, 0.0, s * 0.01), "#d07044", 4);              // seat cushions (front edge at z1)
        sh.rbox(cord, iw - 0.02, 0.42, 0.2, 0.08, MM(TRS(x, 0.69, F.z0 + 0.25), TRS(0, 0, 0, 0, -0.16, s * 0.015)), "#d27648", 4);          // back cushions (top ~ F.back)
        const ax = s < 0 ? F.x0 + aw / 2 : F.x1 - aw / 2;
        sh.rbox(cord, aw, 0.5, F.z1 - F.z0 - 0.02, 0.05, TRS(ax, 0.33, (F.z0 + F.z1) / 2), SOFA_C, 3);                                       // arms
        sh.cyl(cord, 0.1, 0.1, F.z1 - F.z0 - 0.02, 20, TRS(ax + s * 0.012, 0.56, (F.z0 + F.z1) / 2, 0, Math.PI / 2), "#c4603a");              // the roll
        for (const z of [F.z0 + 0.08, F.z1 - 0.08]) fu.add(new THREE.CylinderGeometry(0.022, 0.014, 0.09, 10), walnut, TRS(ax, 0.045, z), "#6a3e22");
        fu.cyl(cord, 0.1, 0.1, 0.004, 20, TRS(ax + s * (0.012 + (F.z1 - F.z0) * 0), 0.56, F.z1 - 0.01 + 0.002, 0, Math.PI / 2), "#a84a2a");    // the roll's end cap
      }
      // pillows: mustard dots (left, tipped), PLAYER 1 (centre-right), navy stripes (right)
      const pil = (kind: "dots" | "p1" | "stripe", x: number, rz: number, ry: number, s = 1) => sh.rbox(imat(S, { map: TX.pillowTex(kind), rim: 0.12 }), 0.36 * s, 0.34 * s, 0.11, 0.05, MM(TRS(x, 0.62, F.z0 + 0.42), TRS(0, 0, 0, ry, -0.3, rz)), "#ffffff", 4);
      pil("dots", -0.58, 0.18, 0.12); pil("p1", 0.2, -0.06, -0.05, 1.05); pil("stripe", 0.64, -0.2, -0.15, 0.92);
      // the crocheted throw draped over the LEFT arm onto the seat
      const prof: [number, number][] = [[-1.035, 0.16], [-1.04, 0.42], [-1.025, 0.6], [-0.99, 0.675], [-0.93, 0.69], [-0.86, 0.655], [-0.835, 0.58], [-0.82, 0.44], [-0.72, 0.432], [-0.56, 0.43]];
      const thr = sweepZ(prof, F.z0 + 0.32, F.z1 - 0.05, 6), tp = thr.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = tp.getZ(i); tp.setY(i, tp.getY(i) + 0.006 * Math.sin(z * 30 + x * 9)); }
      thr.computeVertexNormals();
      b.add(thr, imat(S, { map: TX.crochetTex(), rep: [2.5, 2.5], rim: 0.2 }));
      for (let z = F.z0 + 0.34; z < F.z1 - 0.06; z += 0.05) fu.rod(cloth, v3(-1.04, 0.16, z), v3(-1.045, 0.1, z + 0.01), 0.005, 4, "#e8b23a");  // tassels
    }

    // ---------------- the floating SHELF over the sofa: the goldfish bowl (fish in a headset), board games, books, a succulent ----------------
    {
      const H = SHELF, z = BZ + H.d / 2;
      sh.box(walnut, H.x0, H.y - 0.035, BZ, H.x1, H.y, BZ + H.d, "#8a5a36");
      for (const x of [H.x0 + 0.1, H.x1 - 0.1]) fu.box(metal, x - 0.01, H.y - 0.12, BZ, x + 0.01, H.y - 0.035, BZ + 0.12, "#2a2a2a");
      // the goldfish bowl (glass shell, water, gravel, a weed, the fish + its tiny headset)
      const bx = H.x0 + 0.17, by = H.y + 0.105, bz = z + 0.005, br = 0.1;
      fu.add(new THREE.SphereGeometry(br * 0.93, 24, 14, 0, Math.PI * 2, Math.PI * 0.32, Math.PI * 0.68), glass, TRS(bx, by, bz), "#7ac4e0");        // the water
      fu.add(new THREE.CylinderGeometry(br * 0.72, br * 0.72, 0.004, 24), glass, TRS(bx, by + br * 0.48, bz), "#a8e0f4");                             // its surface
      fu.add(new THREE.CylinderGeometry(br * 0.55, br * 0.55, 0.02, 20), ceramic, TRS(bx, by - br * 0.82, bz), "#e8c890");                            // gravel
      fu.add(new THREE.TorusGeometry(br * 0.62, 0.008, 6, 28), glass, TRS(bx, by + br * 0.78, bz, 0, Math.PI / 2), "#d8f0f8");                       // the rim
      for (let k = 0; k < 3; k++) fu.tube(leaf, [v3(bx - 0.05 + k * 0.012, by - br * 0.8, bz - 0.03), v3(bx - 0.06 + k * 0.02, by - 0.02, bz - 0.035), v3(bx - 0.045 + k * 0.01, by + 0.03, bz - 0.03)], 0.004, 8, "#3a9a4a", 4);
      {
        const fx = bx + 0.012, fy = by - 0.005, fz = bz + 0.035;                                                                              // the fish (faces right, toward the TV)
        fu.add(lump(0.034, 0.024, 0.016, 41, 0.05, 14, false), ceramic, TRS(fx, fy, fz), "#ff8a2a");
        fu.add(new THREE.ConeGeometry(0.02, 0.03, 8), ceramic, TRS(fx - 0.045, fy, fz, 0, 0, Math.PI / 2, [1, 1, 0.4]), "#ffb04a");
        fu.add(new THREE.PlaneGeometry(0.02, 0.02), imat(S, { map: sleepyEyeTex(), cut: true, self: [0.5, 0.5, 0.5] }), TRS(fx + 0.019, fy + 0.007, fz + 0.0185));          // a SLEEPY fish: a heavy-lidded eye
        fu.add(new THREE.TorusGeometry(0.022, 0.003, 6, 20, Math.PI), plastic, TRS(fx + 0.004, fy + 0.006, fz), "#1a1a24");                      // the HEADSET band
        for (const s of [-1, 1]) fu.cyl(plastic, 0.009, 0.009, 0.006, 12, TRS(fx + 0.004 + s * 0.022, fy + 0.004, fz + 0.004, 0, 0, Math.PI / 2), s < 0 ? "#e8443a" : "#1a1a24");
        fu.rod(plastic, v3(fx + 0.026, fy + 0.0, fz + 0.006), v3(fx + 0.03, fy - 0.014, fz + 0.016), 0.0018, 4, "#1a1a24");                   // its mic boom
        fu.sph(plastic, TRS(fx + 0.03, fy - 0.015, fz + 0.017, 0, 0, 0, 0.003), 6, "#e8443a");
      }
      fu.add(new THREE.SphereGeometry(br, 28, 18, 0, Math.PI * 2, Math.PI * 0.2, Math.PI * 0.8), imat(S, { col: "#e8f6ff", spec: 120, specK: 1.4, rim: 0.9 }), TRS(bx, by, bz), "#ffffff");
      // board games (stacked, slightly askew) + their lids
      const gx = H.x0 + 0.48;
      ([["toe", 0.035, 0.04], ["bean", 0.03, -0.05], ["sock", 0.03, 0.02]] as ["toe" | "bean" | "sock", number, number][]).reduce((y, [k, h, rot]) => {
        sh.box(paint, -0.15, 0, -0.08, 0.15, h, 0.08, k === "toe" ? "#e84a3a" : k === "bean" ? "#2f8a8a" : "#6a3ab0", MM(TRS(gx, y, z), TRS(0, 0, 0, rot)));
        fu.plane(imat(S, { map: TX.gameBoxTex(k) }), 0.3, 0.16, MM(TRS(gx, y + h + 0.0015, z), TRS(0, 0, 0, rot, -Math.PI / 2)));
        return y + h;
      }, H.y);
      // books (upright) + a little succulent in a pot
      fu.plane(imat(S, { map: TX.spinesTex(), cut: true }), 0.26, 0.068, TRS(H.x1 - 0.2, H.y + 0.034, BZ + 0.17));
      for (let i = 0; i < 7; i++) sh.box(paint, H.x1 - 0.33 + i * 0.037, H.y, BZ + 0.03, H.x1 - 0.298 + i * 0.037, H.y + 0.13 + (i % 3) * 0.02, BZ + 0.165, ["#d8443a", "#3a6ad0", "#e8b23a", "#2f8a8a", "#8a5ab0", "#f08aa0", "#6aa84a"][i]);
      sh.lathe(ceramic, [[0.001, 0], [0.035, 0], [0.042, 0.06], [0.001, 0.06]], TRS(H.x1 - 0.05, H.y, z), 14, "#f4f0e8");
      for (let k = 0; k < 6; k++) fu.add(new THREE.ConeGeometry(0.012, 0.06, 6), leaf, TRS(H.x1 - 0.05 + Math.cos(k) * 0.012, H.y + 0.08, z + Math.sin(k) * 0.012, 0, Math.cos(k * 2) * 0.5, Math.sin(k * 2) * 0.5), "#6aa86a");
    }

    // ---------------- the gallery wall: BABY'S FIRST FOOT, the family, the crooked certificate; SOCK QUEST over the shelf ----------------
    {
      const frame = (kind: "foot" | "family" | "sock" | "cert", x: number, y: number, w: number, h: number, col: string, rot = 0) => {
        const M = TRS(x, y, BZ + 0.012, 0, 0, rot), f = 0.03;
        sh.box(paint, -w / 2 - f, -h / 2 - f, -0.012, w / 2 + f, h / 2 + f, 0.012, col, M);
        fu.plane(imat(S, { map: TX.photoTex(kind), spec: 60, specK: 0.25 }), w, h, MM(M, TRS(0, 0, 0.0135)));
      };
      frame("foot", 0.47, 1.33, 0.2, 0.25, "#f4efe4");
      { const M = TRS(0.8, 1.31, BZ + 0.012), f = 0.03; sh.box(paint, -0.12 - f, -0.15 - f, -0.012, 0.12 + f, 0.15 + f, 0.012, "#6a3e22", M); fu.plane(imat(S, { map: beanDogTex(), spec: 60, specK: 0.25 }), 0.24, 0.3, MM(M, TRS(0, 0, 0.0135))); }
      frame("cert", 1.12, 1.38, 0.18, 0.225, "#c8a040", 0.09);
      frame("sock", 0.78, 2.12, 0.26, 0.36, "#1a1a24");
    }

    // ---------------- the side table (right of the sofa): CAPTAIN SOCK comics + a glass of milk with a bendy straw ----------------
    {
      const tx = 1.27, tz = -1.42, ty = 0.5;
      sh.cyl(walnut, 0.2, 0.2, 0.03, 28, TRS(tx, ty - 0.015, tz), "#8a5a36");
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.4; sh.rod(walnut, v3(tx + Math.cos(a) * 0.08, ty - 0.03, tz + Math.sin(a) * 0.08), v3(tx + Math.cos(a) * 0.15, 0, tz + Math.sin(a) * 0.15), 0.014, 8, "#6a3e22"); }
      const comic = imat(S, { map: TX.comicTex() });
      [0.04, -0.1, 0.12, -0.03].forEach((rot, i) => { const y = ty + 0.006 + i * 0.008; sh.box(paint, -0.095, 0, -0.13, 0.095, 0.007, 0.13, "#fbf6ea", MM(TRS(tx - 0.03, y, tz + 0.02), TRS(0, 0, 0, rot))); if (i === 3) fu.plane(comic, 0.19, 0.26, MM(TRS(tx - 0.03, y + 0.0075, tz + 0.02), TRS(0, 0, 0, rot, -Math.PI / 2))); });
      fu.lathe(glass, [[0.001, 0], [0.03, 0], [0.034, 0.12], [0.001, 0.12]], TRS(tx + 0.11, ty, tz - 0.06), 16, "#f8fbff");
      fu.tube(plastic, [v3(tx + 0.11, ty + 0.05, tz - 0.06), v3(tx + 0.115, ty + 0.17, tz - 0.06), v3(tx + 0.13, ty + 0.19, tz - 0.055), v3(tx + 0.16, ty + 0.19, tz - 0.05)], 0.004, 12, "#e8443a", 6);
    }
    // ---------------- the MONSTERA (terracotta pot, cut-out leaves on stems), right of the side table ----------------
    {
      const px = 1.72, pz = -1.62, mon = imat(S, { map: TX.monsteraTex(), cut: true, rim: 0.2 });
      sh.lathe(ceramic, [[0.001, 0], [0.15, 0], [0.19, 0.36], [0.2, 0.38], [0.2, 0.42], [0.001, 0.42]], TRS(px, 0, pz), 24, "#c8643a");
      b.add(new THREE.CircleGeometry(0.185, 20), cloth, MM(TRS(px, 0.405, pz), TRS(0, 0, 0, 0, -Math.PI / 2)), "#4a2e1c");
      const L: [number, number, number, number][] = [[-0.55, 1.15, 0.36, 2.6], [-0.35, 1.32, 0.32, 2.2], [-0.18, 0.95, 0.3, 2.9], [0.1, 1.38, 0.34, 1.6], [0.25, 1.0, 0.3, 1.2], [-0.48, 0.78, 0.26, 3.2], [0.0, 1.16, 0.3, 2.0]];
      for (const [dx, y, s, ry] of L) {
        const tip = v3(px + dx, y, pz + 0.12 + Math.abs(dx) * 0.3);
        fu.tube(leaf, [v3(px, 0.4, pz), v3(px + dx * 0.4, y * 0.75, pz + 0.05), tip], 0.007, 12, "#3a7a2a", 5);
        const geo = new THREE.PlaneGeometry(s, s, 4, 4), p = geo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) { const u = p.getX(i) / s; p.setZ(i, -0.18 * s * u * u * 4 * 0.25); } // a soft fold along the midrib
        geo.computeVertexNormals();
        sh.add(geo, mon, MM(TRS(tip.x, tip.y + s * 0.35, tip.z), TRS(0, 0, 0, ry * 0.2 - 0.3 * Math.sign(dx), -0.35 + (y - 1) * 0.3, dx * 0.9)), "#ffffff");
      }
    }
    // ---------------- the plum BEANBAG (front-left of the sofa, unused) ----------------
    sh.add(lump(0.36, 0.42, 0.34, 17, 0.08, 24, true), cord, TRS(-0.92, 0, -0.98, 0.4, 0, 0, [1, 1, 1]), "#8a4aa0");
    fu.add(lump(0.2, 0.06, 0.18, 19, 0.2, 14, true), cord, TRS(-0.95, 0.36, -0.98, 0.2), "#7a3a90");

    // ---------------- the floor LAMP (tripod walnut legs, brass pole, mustard drum shade; bulb == LAMP_AT) ----------------
    {
      const [lx, ly, lz] = LAMP_AT;
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.5; sh.rod(walnut, v3(lx + Math.cos(a) * 0.28, 0, lz + Math.sin(a) * 0.2), v3(lx, 0.82, lz), 0.016, 8, "#6a3e22"); }
      sh.rod(brass, v3(lx, 0.78, lz), v3(lx, ly - 0.02, lz), 0.012, 8, "#d8a840");
      fu.cyl(brass, 0.022, 0.022, 0.06, 10, TRS(lx, ly - 0.04, lz), "#b8903a");
      this.shadeMat = imat(S, { map: TX.shadeTex(), rim: 0.15 });
      sh.cyl(this.shadeMat, 0.2, 0.2, 0.27, 40, TRS(lx, ly + 0.015, lz), "#ffffff", true);
      for (const y of [ly - 0.12, ly + 0.15]) fu.torus(brass, 0.2, 0.005, TRS(lx, y, lz, 0, Math.PI / 2), "#d8a840");
      fu.rod(metal, v3(lx + 0.04, ly - 0.02, lz + 0.03), v3(lx + 0.04, ly - 0.22, lz + 0.03), 0.0018, 4, "#c8a040");
      fu.sph(brass, TRS(lx + 0.04, ly - 0.23, lz + 0.03, 0, 0, 0, 0.008), 8, "#d8a840");
      this.bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 1, 1), fog: false }));
      this.bulb.position.set(lx, ly, lz); this.bulb.layers.set(NOINK); G.add(this.bulb);
    }

    // ---------------- the TV STAND (yawed to the TV): walnut, an open shelf: cartridges, a controller dock, cables ----------------
    {
      const SM = TRS(TV_STAND_AT[0], 0, TV_STAND_AT[2], TV_YAW), w = 0.92, d = 0.4, top = TV_STAND_AT[1];
      const M = (x: number, y: number, z: number, ry = 0, rx = 0, rz = 0, sc: number | C3 = 1) => MM(SM, TRS(x, y, z, ry, rx, rz, sc));
      sh.box(walnut, -w / 2, top - 0.035, -d / 2, w / 2, top, d / 2, "#8a5a36", SM);
      sh.box(walnut, -w / 2, 0.08, -d / 2, w / 2, 0.11, d / 2, "#7a4a2a", SM);
      for (const x of [-w / 2, w / 2 - 0.03, 0.12]) sh.box(walnut, x, 0.11, -d / 2, x + 0.03, top - 0.035, d / 2, "#7a4a2a", SM);
      sh.box(walnut, -w / 2, 0.11, -d / 2, w / 2, top - 0.035, -d / 2 + 0.015, "#5a3218", SM);
      for (const [x, z] of [[-w / 2 + 0.06, -d / 2 + 0.06], [w / 2 - 0.06, -d / 2 + 0.06], [-w / 2 + 0.06, d / 2 - 0.06], [w / 2 - 0.06, d / 2 - 0.06]]) fu.add(new THREE.CylinderGeometry(0.018, 0.01, 0.085, 8), walnut, M(x, 0.04, z, 0, z > 0 ? 0.2 : -0.2, x > 0 ? -0.2 : 0.2), "#5a3218");
      fu.plane(imat(S, { map: TX.cartsTex() }), 0.56, 0.1, M(-0.16, 0.17, -d / 2 + 0.03));
      for (let i = 0; i < 10; i++) sh.box(plastic, -0.43 + i * 0.03, 0.11, -0.1, -0.405 + i * 0.03, 0.2 + (i % 2) * 0.012, 0.06, ["#d8443a", "#3a6ad0", "#e8b23a", "#2f8a8a", "#8a5ab0"][i % 5], SM);
      // the controller dock (right bay): a dark base, a spare controller, its little charging LED
      sh.rbox(plastic, 0.24, 0.035, 0.12, 0.012, M(0.29, 0.128, 0.02), "#2a2a34", 2);
      sh.rbox(plastic, 0.16, 0.035, 0.08, 0.02, M(0.28, 0.165, 0.02, 0.1), "#e8e8f0", 3);
      for (const s of [-1, 1]) fu.sph(plastic, M(0.28 + s * 0.05, 0.185, 0.03, 0, 0, 0, [0.012, 0.006, 0.012]), 8, s < 0 ? "#3a3a4a" : "#e8443a");
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.006, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 2.2, 0.8), fog: false }));
      led.applyMatrix4(M(0.39, 0.13, 0.081)); led.layers.set(NOINK); G.add(led); this.leds.push(led);
      // cables out of the back to a power strip on the floor (its red switch glows)
      const P = (x: number, y: number, z: number) => v3(x, y, z).applyMatrix4(SM);
      fu.tube(plastic, [P(0.2, 0.2, -d / 2 - 0.01), P(0.26, 0.05, -d / 2 - 0.06), P(0.4, 0.008, -d / 2 - 0.12), P(0.6, 0.008, -d / 2 - 0.1), P(0.75, 0.008, -d / 2 - 0.2)], 0.006, 30, "#1a1a20", 6);
      fu.tube(plastic, [P(-0.1, 0.22, -d / 2 - 0.01), P(-0.05, 0.03, -d / 2 - 0.08), P(0.2, 0.008, -d / 2 - 0.18), P(0.55, 0.008, -d / 2 - 0.16), P(0.75, 0.008, -d / 2 - 0.22)], 0.005, 30, "#e8e8f0", 6);
      sh.rbox(plastic, 0.3, 0.04, 0.07, 0.012, M(0.86, 0.02, -d / 2 - 0.22, 0.3), "#f0ede4", 2);
      const sw = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.012, 0.03), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.3, 0.2), fog: false }));
      sw.applyMatrix4(M(0.98, 0.042, -d / 2 - 0.24, 0.3)); sw.layers.set(NOINK); G.add(sw); this.leds.push(sw);
    }

    // ---------------- "Blood Falls Down" DRESSING: the SNACK plan (empty plate + crumbs, BRB note on the TV, the taut cable, the dent) ----------------
    {
      const grid = (g: THREE.BufferGeometry) => g;
      // 2) a "SPIN CHALLENGE" sticky note stuck on the TV bezel (top-right corner), curling
      {
        const yaw = TV_YAW, c = Math.cos(yaw), sn = Math.sin(yaw), lx = 0.265, ly = 0.17, lz = 0.032;
        const wx = TV_L[0] + c * lx + sn * lz, wy = TV_L[1] + ly, wz = TV_L[2] - sn * lx + c * lz;
        const note = imat(S, { map: napNoteTex(), rim: 0.05, self: [0.25, 0.25, 0.22] });
        fu.plane(note, 0.12, 0.12, TRS(wx, wy, wz, yaw, 0, 0.12));
      }
      // 3) the spare controller on the right cushion, its cable pulled TAUT from the console over the seat edge
      {
        const cx = -0.55, cz = -1.32, cy = F_SEAT + 0.008;                                                           // (yawn) the LEFT cushion (BEAN sits right)
        fu.rbox(plastic, 0.16, 0.035, 0.09, 0.02, TRS(cx, cy + 0.018, cz, 0.35), "#e8e8f0", 3);
        for (const s of [-1, 1]) fu.sph(plastic, TRS(cx + s * 0.045, cy + 0.039, cz, 0.35, 0, 0, [0.014, 0.006, 0.014]), 8, s < 0 ? "#3a3a4a" : "#e8443a");
        void cx;
      }
      // 4) the dent where he sat (the left cushion, a darker hollow) + a few crumbs on the seat
      {
        fu.add(new THREE.CircleGeometry(1, 28), cloth, MM(TRS(-0.2, F_SEAT + 0.0015, -1.42), TRS(0, 0, 0, 0, -Math.PI / 2, 0, [0.27, 0.19, 1])), "#a8502e");
        for (let i = 0; i < 5; i++) fu.add(new THREE.BoxGeometry(0.01, 0.005, 0.008), plastic, TRS(-0.4 + i * 0.1, F_SEAT + 0.005, -1.3 + (i % 2) * 0.07, i), "#e8c890");
      }
      // 5) DUSK ONLY: a gold SPIN CHAMP trophy on the right cushion (his smug "nailed it") + the fallen cushion is always there (below)
      {
        const g = new THREE.Group(), d = new Bat(), ax = 0.52, az = -1.38, ay = F_SEAT;
        d.cyl(ceramic, 0.05, 0.055, 0.02, 16, TRS(ax, ay + 0.012, az), "#6a3a1a");
        d.lathe(ceramic, [[0.001, 0], [0.02, 0.0], [0.012, 0.02], [0.012, 0.05], [0.05, 0.1], [0.06, 0.15], [0.05, 0.16], [0.001, 0.13]], TRS(ax, ay + 0.02, az), 18, "#f2c24a");
        d.torus(metal, 0.04, 0.006, TRS(ax - 0.062, ay + 0.1, az, 0, 0), "#f2c24a", Math.PI * 2, 6); d.torus(metal, 0.04, 0.006, TRS(ax + 0.062, ay + 0.1, az, 0, 0), "#f2c24a", Math.PI * 2, 6);
        d.build(g, false); this.duskG = g; G.add(g); g.visible = false; g.clear();
        void grid;
      }
      // 6) the FALLEN CUSHION on the rug (front-left, clear of BEAN's chair + FALL_L): the spinning knocked it off the sofa
      fu.rbox(cloth, 0.34, 0.09, 0.34, 0.04, TRS(-1.12, 0.05, 0.38, 0.5, 0.0, 0.12), "#ffffff", 3);
      fu.add(new THREE.PlaneGeometry(0.3, 0.3), imat(S, { map: napZoneTex(), rim: 0.1 }), MM(TRS(-1.12, 0.05, 0.38, 0.5, 0.0, 0.12), TRS(0, 0.0475, 0, 0, -Math.PI / 2)));
      // the DOG's things by its bed (props owns the bed at story DOG_L): a water bowl + a chewed rubber bone
      fu.lathe(ceramic, [[0.001, 0], [0.1, 0], [0.12, 0.06], [0.11, 0.065], [0.085, 0.02], [0.001, 0.02]], TRS(-0.8, 0.012, -0.66), 24, "#d8443a");
      fu.add(new THREE.CircleGeometry(0.088, 24), glass, MM(TRS(-0.8, 0.055, -0.66), TRS(0, 0, 0, 0, -Math.PI / 2)), "#7ac4e0");
      { const bx = -0.6, bz = 0.02, ry = 0.7; fu.rod(plastic, v3(bx - Math.cos(ry) * 0.07, 0.03, bz + Math.sin(ry) * 0.07), v3(bx + Math.cos(ry) * 0.07, 0.03, bz - Math.sin(ry) * 0.07), 0.018, 10, "#ffd23a");
        for (const e of [-1, 1]) for (const o of [-1, 1]) fu.sph(plastic, TRS(bx + e * Math.cos(ry) * 0.08 + o * Math.sin(ry) * 0.022, 0.03, bz - e * Math.sin(ry) * 0.08 + o * Math.cos(ry) * 0.022, 0, 0, 0, 0.027), 10, "#ffd23a"); }
    }

    // ---------------- OUTSIDE: the view (day / dusk / home) + the sun disc ----------------
    {
      const cl = TX.clampT;
      this.vmat = viewMat(cl(TX.viewTex("day")), cl(TX.viewTex("dusk")), cl(TX.viewTex("home")));
      this.view = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 4.16), this.vmat);
      this.view.position.set(W0.c[0], 1.6, VIEW_Z); this.view.layers.set(NOINK); this.view.frustumCulled = false; G.add(this.view);
      this.sunM = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: TX.discTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
      this.sunM.layers.set(NOINK); this.sunM.frustumCulled = false; this.sunM.renderOrder = 2; G.add(this.sunM);
    }
    this.buildPorch();
    b.build(G); fu.build(G, false);
    sh.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  /** OUTSIDE the window (shot 4): the porch / front-garden strip the courier stands on (ground y 0 from the wall's outer
   *  face back to the view plane), the wall's outside face, a warm PORCH LIGHT left of the window (on his face), a low
   *  hedge + flower pots, a doormat. Its own open rig (the dim blue-hour sky + the porch lamp). */
  private buildPorch() {
    const So = this.So, o = new Bat();
    const stone = imat(So, { map: TX.floorTex(), rep: [0.6, 0.6], rim: 0.04 }), paint = imat(So, { spec: 25, specK: 0.15, rim: 0.08 }), leaf = imat(So, { rim: 0.3 });
    o.add(flat(R.x0 - 0.6, VIEW_Z + 0.05, R.x1 + 0.6, BZ - WD, 0), stone, undefined, "#b8a898");
    o.box(paint, R.x0 - 0.6, 0, VIEW_Z + 0.05, R.x1 + 0.6, 0.55, VIEW_Z + 0.35, "#9a8a7a");                                   // a low garden wall
    for (let i = 0; i < 9; i++) o.add(lump(0.42, 0.35, 0.3, 120 + i, 0.2, 14, true), leaf, TRS(R.x0 - 0.3 + i * 0.6, 0.5, VIEW_Z + 0.22), i % 2 ? "#3a6a3a" : "#4a7a42");
    for (const [x, c] of [[-1.55, "#c8643a"], [0.55, "#c8643a"]] as [number, string][]) { o.lathe(paint, [[0.001, 0], [0.12, 0], [0.15, 0.3], [0.001, 0.3]], TRS(x, 0, BZ - WD - 0.3), 16, c); o.add(lump(0.17, 0.22, 0.17, 140 + x * 10, 0.25, 12, true), leaf, TRS(x, 0.29, BZ - WD - 0.3), "#3a8a3a"); }
    o.box(paint, -0.95, 0.001, BZ - WD - 0.75, -0.25, 0.012, BZ - WD - 0.3, "#8a3a3a");                                        // a doormat-ish rug by the door
    // the porch light (a brass lantern on the outer wall, left of the window)
    const [lx, ly] = [WIN.x0 - 0.25, 1.88], lz = BZ - WD - 0.07;
    o.box(paint, lx - 0.06, ly - 0.1, BZ - WD - 0.02, lx + 0.06, ly + 0.1, BZ - WD, "#2a2a32");
    o.rod(paint, v3(lx, ly, BZ - WD - 0.02), v3(lx, ly, lz), 0.012, 6, "#2a2a32");
    o.lathe(paint, [[0.001, 0.12], [0.07, 0.1], [0.075, -0.06], [0.04, -0.1], [0.001, -0.1]], TRS(lx, ly - 0.02, lz), 12, "#2a2a32");
    this.porchBulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.7, 0.9), fog: false }));
    this.porchBulb.position.set(lx, ly - 0.02, lz); this.porchBulb.layers.set(NOINK); this.root.add(this.porchBulb);
    o.build(this.root, false);
  }
  update(id: number, t: number, f: number) {
    this.duskG.visible = false;
    const S = this.S, rg = rigAt(RIGS, id, f) ?? (RIGS.room as Rig), sun = worldSun(id);
    S.u.uMapK.value = 1; S.u.uOpen.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, { c: v3(W0.c[0], W0.c[1], BZ), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: W0.w / 2, hh: W0.h / 2 - 0.02, bays: 1, pier: 0, arch: false, cols: 0, rows: 0, bar: 0.016 });
    setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    S.u.uDK.value = 0;
    (S.u.uO.value as THREE.Vector3).set(...ROOM);
    (S.u.uBA0.value as THREE.Vector3).set(R.x0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(R.x1, R.ceilY, R.frontZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.55; S.u.uTT.value = t; S.u.uFogCap.value = 0.2; S.u.uSpSh.value = 0;
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    // the TV's light on the room (game: colour holds of 4 frames; dark: none)
    const mode = tvMode(id, t), hold = Math.floor(f / 4);
    const gameC: C3[] = [[0.2, 0.42, 0.75], [0.55, 0.25, 0.6], [0.25, 0.6, 0.4], [0.6, 0.48, 0.2]];
    const tvc: C3 = mode === "dark" ? [0, 0, 0] : gameC[(hold * 7 + (hold >> 2)) % 4];
    const tvk = rg.tv;
    const nx = TV_N[0], nz = TV_N[2];
    const lampK = rg.lamp;
    const L: LDef[] = [
      { p: v3(W0.c[0], W0.c[1] - 0.1, BZ + 0.4), c: rg.win, r: 1.6 },                                               // the window's sky glow
      { p: v3(LAMP_AT[0] + 0.05, LAMP_AT[1] - 0.15, LAMP_AT[2] + 0.1), c: [1.3 * lampK, 0.82 * lampK, 0.4 * lampK], r: 1.5 },  // the lamp (down)
      { p: v3(LAMP_AT[0], R.ceilY - 0.3, LAMP_AT[2] + 0.2), c: [0.4 * lampK, 0.26 * lampK, 0.13 * lampK], r: 1.4 },  // ... its up-light pool on the ceiling
      { p: v3(-0.2, 0.7, -1.0), c: rg.bounce, r: 1.4 },                                                              // bounce off the sunlit sofa + BEAN
      { p: v3(0.3, 1.5, 3.0), c: rg.fill, r: 4.5 },                                                                  // a cool fill from the front
      { p: v3(TV_L[0] + nx * 0.35, TV_L[1], TV_L[2] + nz * 0.35), c: tvc.map((v) => v * tvk) as C3, r: 1.2 },      // the TV's glow on the rug + sofa
      { p: v3(-0.4, 0.15, -0.6), c: rg.bounce.map((v) => v * 0.4) as C3, r: 1.0 },                                 // warm bounce off the rug
    ];
    setLights(S, L, rg.au, rg.ad);
    // the porch rig: an open blue-hour sky + the warm porch lamp on the courier's face
    const So = this.So, pk = rg.lamp > 0.1 ? 1 : 0.3;
    So.u.uMapK.value = 1; So.u.uOpen.value = 1; So.u.uTT.value = t; So.u.uFogCap.value = 0.2; So.u.uAO.value = 0;
    (So.u.uSD.value as THREE.Vector3).copy(sun); (So.u.uSC.value as THREE.Vector3).set(rg.sun[0] * 0.5, rg.sun[1] * 0.5, rg.sun[2] * 0.5);
    setAperture(So, 0, null); setAperture(So, 1, null); (So.u.uO.value as THREE.Vector3).set(...ROOM);
    setLights(So, [{ p: v3(WIN.x0 - 0.25, 1.8, BZ - WD - 0.25), c: [1.7 * pk, 1.15 * pk, 0.6 * pk], r: 1.6 }, { p: v3(-0.4, 1.4, BZ + 0.3), c: [0.25, 0.2, 0.16], r: 1.5 }], [0.2, 0.24, 0.48], [0.1, 0.1, 0.16]);
    // the lamp shade glows from inside when on; the bulb; the little LEDs (off in "off")
    (this.shadeMat.uniforms.uSelf.value as THREE.Vector3).set(1.6 * lampK, 1.0 * lampK, 0.45 * lampK);
    (this.bulb.material as THREE.MeshBasicMaterial).color.setRGB(0.35 + 2.2 * lampK, 0.33 + 1.7 * lampK, 0.3 + 1.0 * lampK);
    for (const m of this.leds) m.visible = rg.led > 0.5;
    // the view (day -> dusk -> home) + the sun disc on the frozen sun line (behind the slats)
    const u = this.vmat.uniforms;
    u.wD.value = rg.viewD; u.wH.value = rg.viewH; (u.k.value as THREE.Vector3).set(...rg.view);
    const wc = v3(W0.c[0], W0.c[1], BZ), k = (VIEW_Z + 0.15 - wc.z) / Math.min(-0.05, sun.z);
    const dk = Math.max(rg.disc[0], rg.disc[1], rg.disc[2]);
    this.sunM.visible = dk > 0.02 && sun.z < -0.2;
    this.sunM.position.copy(wc).addScaledVector(sun, k); this.sunM.position.z = VIEW_Z + 0.15;
    this.sunM.scale.setScalar(1.2);
    (this.sunM.material as THREE.MeshBasicMaterial).color.setRGB(...rg.disc);
    void FPS;
  }
}

// ---------------- (yawn) dressing textures ----------------
import { ctex } from "../bridge/paint";
const sleepyEyeTex = () => ctex("ywSleepyEye", 128, 128, (g) => {
  g.clearRect(0, 0, 128, 128); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(64, 64, 54, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ff8a2a"; g.beginPath(); g.arc(64, 64, 56, Math.PI, Math.PI * 2); g.fill();
  g.strokeStyle = "#1a1420"; g.lineWidth = 10; g.beginPath(); g.moveTo(10, 64); g.quadraticCurveTo(64, 90, 118, 64); g.stroke();
  g.fillStyle = "#1a1420"; g.beginPath(); g.arc(64, 74, 14, 0, Math.PI); g.fill();
});
const napNoteTex = () => ctex("ywNapNote", 256, 256, (g) => {
  g.fillStyle = "#ffe46a"; g.fillRect(0, 0, 256, 256); g.fillStyle = "rgba(0,0,0,0.08)"; g.fillRect(0, 0, 256, 30);
  g.fillStyle = "#2a1626"; g.font = "900 52px 'Comic Neue', 'Comic Sans MS', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("NAP", 128, 100); g.font = "800 40px 'Comic Neue', 'Comic Sans MS', sans-serif"; g.fillText("@ 9PM", 128, 160);
  g.strokeStyle = "#e8443a"; g.lineWidth = 6; g.beginPath(); g.ellipse(128, 128, 100, 78, -0.1, 0, Math.PI * 2); g.stroke();
});
const napZoneTex = () => ctex("ywNapZone", 512, 512, (g) => {
  g.fillStyle = "#5a6ad8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(255,240,180,0.8)"; g.beginPath(); g.arc((i * 97) % 512, (i * 211) % 512, 5, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "#fff4c0"; g.beginPath(); g.arc(256, 190, 80, 0, Math.PI * 2); g.fill(); g.fillStyle = "#5a6ad8"; g.beginPath(); g.arc(296, 160, 76, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ffffff"; g.strokeStyle = "#1c1430"; g.lineWidth = 10; g.font = "900 92px 'DejaVu Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.strokeText("NAP", 256, 330); g.fillText("NAP", 256, 330); g.strokeText("ZONE", 256, 430); g.fillText("ZONE", 256, 430);
});
/** the framed photo: BEAN + his dog (a generic tan mutt with a white blaze), sunny park */
const beanDogTex = () => ctex("ywBeanDog", 512, 640, (g) => {
  const INK = "#22182a";
  const gr = g.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, "#9ad0ff"); gr.addColorStop(0.62, "#cfeaff"); gr.addColorStop(0.62, "#8ac06a"); gr.addColorStop(1, "#6aa050"); g.fillStyle = gr; g.fillRect(0, 0, 512, 640);
  g.lineWidth = 8; g.strokeStyle = INK;
  // BEAN (striped tee, brown hair)
  g.fillStyle = "#e8443a"; g.beginPath(); g.ellipse(190, 470, 110, 130, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; for (let y = 380; y < 600; y += 44) g.fillRect(90, y, 200, 18);
  g.fillStyle = "#f6cfa8"; g.beginPath(); g.ellipse(190, 250, 105, 115, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = "#6a3a1a"; g.beginPath(); g.ellipse(190, 168, 100, 50, 0, Math.PI, Math.PI * 2); g.fill();
  g.fillStyle = INK; for (const x of [155, 225]) { g.beginPath(); g.arc(x, 245, 11, 0, Math.PI * 2); g.fill(); }
  g.beginPath(); g.arc(190, 285, 40, 0.15, Math.PI - 0.15); g.stroke();
  // the DOG (tan, white muzzle + blaze, red collar)
  g.fillStyle = "#d8a060"; g.beginPath(); g.ellipse(370, 470, 95, 110, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(370, 470, 40, 70, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#d8a060"; g.beginPath(); g.ellipse(370, 320, 80, 72, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = "#a86a3a"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(370 + s * 78, 330, 26, 58, s * 0.3, 0, Math.PI * 2); g.fill(); g.stroke(); }
  g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(370, 352, 40, 30, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(370, 338, 14, 10, 0, 0, Math.PI * 2); g.fill(); for (const x of [342, 398]) { g.beginPath(); g.arc(x, 305, 9, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "#e8443a"; g.fillRect(320, 392, 100, 18); g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(370, 418, 10, 0, Math.PI * 2); g.fill();
});
