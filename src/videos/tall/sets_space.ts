// OWNER: agent a (sets). THE SPACE STATION module + Earth (local to SPACE, sets_layout SPACED; shot 5: THE TURN).
// A GENERIC cartoon station module (no logos, flags, patches or text): an octagonal cross-section (deck, walls, ceiling +
// chamfered corners) of off-white QUILTED padded panels between grey aluminium RIBS, a perforated grey deck grille, chunky
// YELLOW HANDRAILS on standoffs, dark velcro patches, colourful CABLE bundles clipped along the upper corners, cool LED strips
// in the upper chamfers, white STOWAGE BAGS (straps + zips, no labels), a teal SLEEPING BAG strapped to the back wall right of
// the porthole, a little switch panel with coloured indicator lights, and the round PORTHOLE (PORT5_L / PORT5_D: portal 2's
// inn face): a clean round hole through the hull, a THICK padded cream rim ring + a bolted aluminium bezel (its ring echoes
// the moon's halo), clear glass (a faint streak only).
// OUTSIDE (rides with the camera = infinitely far, so it holds still in the porthole as the camera pulls back): EARTH (a
// huge friendly blue sphere: generic land blobs + swirly clouds, a thin bright cyan atmosphere line) whose limb crosses the
// porthole's lower third, the low HARD WHITE SUN just above the limb (on the world's frozen sun line: looks SUN_BEARING /
// SUN_EL "space"), stars. The lens star + the earthshine wash are lightfx.
// LIGHT: its own imat rig: a cold ambient, cool LED ceiling lights, a strong blue EARTHSHINE from the porthole, inky shade.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { SPACE, PORT5_L, PORT5_D, ASTRO_L } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, LSet, lset, imat, setLights, setAperture, shapeWall, funnel, ellPts, sweepZ, Glows as KGlows, GlowItem } from "./sets_kit";
import { rng } from "../bridge/paint";
import * as RT from "./sets_rtex";
import { SPACED, worldSun } from "./sets_layout";

const D = SPACED, BZ = D.backZ, HW = D.halfW, CE = D.ceilY, FZ = D.frontZ, CH = 0.38, HULL = 0.32;
const PX = PORT5_L[0], PY = PORT5_L[1], PR = PORT5_D / 2;
/** the module's cross-section (x, y), counter-clockwise from the deck's left end: deck, right chamfer, right wall, ... */
const PROF: [number, number][] = [[-HW + CH, 0], [HW - CH, 0], [HW, CH], [HW, CE - CH], [HW - CH, CE], [-HW + CH, CE], [-HW, CE - CH], [-HW, CH]];
/** the far sky (rides with the camera): Earth's angular radius, how far the limb sits under the sun, the sun's angular radius */
const EARTH_ANG = 40, LIMB_BELOW = 2.4, LIMB_LEFT = 5.0, EARTH_L = 600;

const earthMat = () => new THREE.ShaderMaterial({
  uniforms: { map: { value: RT.earthTex() }, uL: { value: new THREE.Vector3(0, 1, 0) }, uSun: { value: new THREE.Vector3(0, 0, -1) }, uK: { value: 1 } },
  vertexShader: `varying vec3 vN; varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `uniform sampler2D map; uniform vec3 uL; uniform vec3 uSun; uniform float uK; varying vec3 vN; varying vec3 vW; varying vec2 vUv;
    void main(){
      vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
      vec3 c = texture2D(map, vUv).rgb;
      float d = max(dot(n, uL), 0.0);
      vec3 col = c * (0.28 + 0.95 * d);
      float fr = pow(1.0 - max(dot(n, v), 0.0), 5.0);
      col = mix(col, vec3(0.5, 0.8, 1.25), fr * 0.6);                         // the bright atmosphere toward the limb
      col += vec3(1.0, 0.95, 0.85) * pow(max(dot(reflect(-uSun, n), v), 0.0), 30.0) * 0.25;   // a soft sun glint on the sea
      gl_FragColor = vec4(col * uK, 1.0); }`,
  fog: false,
});
const atmoMat = () => new THREE.ShaderMaterial({
  uniforms: { uSun: { value: new THREE.Vector3(0, 0, -1) }, uK: { value: 1 } },
  vertexShader: `varying vec3 vN; varying vec3 vW; void main(){ vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `uniform vec3 uSun; uniform float uK; varying vec3 vN; varying vec3 vW;
    void main(){
      vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
      float m = 1.0 - abs(dot(n, v));
      float a = pow(m, 7.0) * 2.2 + pow(m, 24.0) * 3.0;
      float s = pow(max(dot(normalize(vW - cameraPosition), uSun), 0.0), 60.0);
      vec3 c = mix(vec3(0.35, 0.7, 1.4), vec3(1.6, 1.5, 1.35), s);
      gl_FragColor = vec4(c * a * uK, 1.0); }`,
  transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
});
const sunTex = () => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.16, "rgba(255,255,255,1)"); gr.addColorStop(0.24, "rgba(255,250,235,0.55)"); gr.addColorStop(0.5, "rgba(220,235,255,0.12)"); gr.addColorStop(1, "rgba(200,220,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
};

/** a box along a profile segment p0 -> p1 (in the x-y plane) at depth z0..z1, thickness th (toward the module's inside) */
const segBox = (b: Bat, mat: THREE.Material, p0: [number, number], p1: [number, number], z0: number, z1: number, th: number, col: string, inset = 0) => {
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
  const nx = -dy / L, ny = dx / L;   // the left normal (the module's inside for a ccw profile)
  const cx = (p0[0] + p1[0]) / 2 + nx * (th / 2 + inset), cy = (p0[1] + p1[1]) / 2 + ny * (th / 2 + inset);
  b.add(new THREE.BoxGeometry(L, th, z1 - z0), mat, TRS(cx, cy, (z0 + z1) / 2, 0, 0, a), col);
};

export class SpaceShell {
  root = new THREE.Group();
  S: LSet = lset();
  private sky = new THREE.Group(); private earth: THREE.Mesh; private atmo: THREE.Mesh; private sun: THREE.Mesh; private stars: KGlows;
  private eMat: THREE.ShaderMaterial; private aMat: THREE.ShaderMaterial; private leds: THREE.MeshBasicMaterial;
  constructor() {
    const G = this.root, S = this.S, b = new Bat(), c = new Bat();
    G.position.set(...SPACE);
    const quilt = imat(S, { map: RT.quiltTex(), rep: [1 / 0.6, 1 / 0.6], rim: 0.1, spec: 20, specK: 0.12 }), grille = imat(S, { map: RT.grilleTex(), rep: [2, 2], spec: 60, specK: 0.35 });
    const alu = imat(S, { spec: 70, specK: 0.7, rim: 0.2 }), rail = imat(S, { spec: 60, specK: 0.6, rim: 0.25 }), cloth = imat(S, { rim: 0.2 }), plastic = imat(S, { spec: 50, specK: 0.4, rim: 0.15 });
    const pad = imat(S, { spec: 30, specK: 0.25, rim: 0.3 });
    // ---------------- the shell: walls + chamfers + ceiling (quilt), the deck (grille), the back wall with the PORTHOLE hole ----------------
    const shellProf: [number, number][] = [PROF[1], PROF[2], PROF[3], PROF[4], PROF[5], PROF[6], PROF[7], PROF[0]];
    b.add(sweepZ(shellProf, BZ, FZ + 0.6, 8), quilt);
    b.add(flat(-HW + CH, BZ, HW - CH, FZ + 0.6, 0), grille);
    const outline = PROF.map(([x, y]) => new THREE.Vector2(x, y)), hole = ellPts(PX, PY, PR, PR, 64);
    b.add(shapeWall(outline, [hole], (u, v) => v3(u, v, BZ)), quilt);
    // the hull tunnel through the wall (the porthole's throat) + the outer hull face round it
    b.add(funnel(hole, hole, 0, HULL, (u, v, d) => v3(u, v, BZ - d)), alu, undefined, "#9aa2b4");
    b.add(shapeWall(outline.map((p) => p.clone().multiplyScalar(1.05)), [hole], (u, v) => v3(u, v, BZ - HULL)), alu, undefined, "#5a6274");
    // ---------------- the PORTHOLE: a THICK padded cream rim ring, a bolted aluminium bezel, faint glass ----------------
    c.torus(pad, PR + 0.075, 0.085, TRS(PX, PY, BZ + 0.035), "#f2ece0", Math.PI * 2, 18);
    c.torus(alu, PR + 0.005, 0.03, TRS(PX, PY, BZ + 0.012), "#c8ced8", Math.PI * 2, 12);
    for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; c.cyl(alu, 0.016, 0.016, 0.03, 10, TRS(PX + Math.cos(a) * (PR + 0.19), PY + Math.sin(a) * (PR + 0.19), BZ + 0.02, 0, Math.PI / 2), "#8a92a4"); }
    c.torus(alu, PR + 0.19, 0.012, TRS(PX, PY, BZ + 0.004), "#a8b0c0", Math.PI * 2, 8);
    {
      const gl = new THREE.Mesh(new THREE.CircleGeometry(PR, 64), new THREE.MeshBasicMaterial({ map: glassTex(), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, color: new THREE.Color(0.5, 0.55, 0.6) }));
      gl.position.set(PX, PY, BZ - HULL * 0.6); gl.layers.set(NOINK); gl.renderOrder = 4; G.add(gl);
    }
    // ---------------- the RIBS (aluminium frames following the cross-section) ----------------
    for (const z of [BZ + 0.03, BZ + 1.0, BZ + 2.0, BZ + 3.0, BZ + 4.0, FZ]) for (let i = 0; i < PROF.length; i++) segBox(c, alu, PROF[i], PROF[(i + 1) % PROF.length], z - 0.04, z + 0.04, 0.05, "#b8c0cc");
    // ---------------- the LED strips (upper chamfers) ----------------
    this.leds = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.4, 1.6), fog: false });
    for (const s of [-1, 1]) {
      const p0 = s < 0 ? PROF[5] : PROF[3], p1 = s < 0 ? PROF[6] : PROF[4];
      const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2, a = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
      for (let k = 0; k < 3; k++) {   // (qa) the 4th strip ended at the lens: a white sliver on the frame's left edge
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.8), this.leds);
        m.applyMatrix4(TRS(mx - s * 0.012, my - 0.012, BZ + 0.5 + k * 1.0, 0, 0, a)); m.layers.set(NOINK); G.add(m);
      }
    }
    // ---------------- chunky yellow HANDRAILS on standoffs ----------------
    const handrail = (a: THREE.Vector3, bb: THREE.Vector3, n: THREE.Vector3) => {
      c.rod(rail, a, bb, 0.022, 12, "#f2c230");
      for (const p of [a, bb]) { c.rod(rail, p, p.clone().addScaledVector(n, -0.07), 0.015, 8, "#c8a028"); c.sph(alu, TRS(p.x - n.x * 0.075, p.y - n.y * 0.075, p.z - n.z * 0.075, 0, 0, 0, 0.03), 10, "#9aa2b4"); }
    };
    handrail(v3(PX - 0.55, 2.2, BZ + 0.08), v3(PX + 0.55, 2.2, BZ + 0.08), v3(0, 0, 1));
    handrail(v3(-1.35, 0.55, BZ + 0.08), v3(-0.85, 0.55, BZ + 0.08), v3(0, 0, 1));
    for (const s of [-1, 1]) { handrail(v3(s * (HW - 0.08), 1.05, BZ + 0.3), v3(s * (HW - 0.08), 1.05, BZ + 2.4), v3(-s, 0, 0)); handrail(v3(s * 0.9, CE - 0.08, BZ + 0.6), v3(s * 0.9, CE - 0.08, BZ + 2.2), v3(0, -1, 0)); }
    // ---------------- the CABLE bundles (upper corners), clipped ----------------
    for (const s of [-1, 1]) {
      const cols = ["#d8443a", "#3a7ad0", "#f4f0e8", "#2a2a34"];
      cols.forEach((col, i) => {
        const pts = Array.from({ length: 9 }, (_, k) => { const z = BZ + 0.1 + k * 0.6; return v3(s * (HW - 0.2 - 0.03 * i), CE - 0.24 - 0.025 * i + 0.03 * Math.sin(k * 1.7 + i), z); });
        c.tube(plastic, pts, 0.014, 60, col, 6);
      });
      for (let k = 0; k < 5; k++) c.box(alu, s * (HW - 0.32) - 0.03, CE - 0.36, BZ + 0.4 + k * 1.1, s * (HW - 0.12) + 0.03, CE - 0.2, BZ + 0.44 + k * 1.1, "#5a6274");
    }
    // ---------------- STOWAGE BAGS (back wall left, low + high: calm behind the astronaut's head), velcro patches ----------------
    const bag = (x: number, y: number, z: number, w: number, h: number, d: number, v: number, ry = 0) => {
      c.rbox(cloth, w, h, d, 0.05, TRS(x, y, z, ry), "#ffffff", 3);
      c.plane(imat(S, { map: RT.bagTex(v), rim: 0.15 }), w * 0.92, h * 0.9, MM(TRS(x, y, z, ry), TRS(0, 0, d / 2 + 0.002)));
    };
    bag(-1.28, 0.42, BZ + 0.16, 0.6, 0.44, 0.3, 0);
    bag(-1.3, 2.0, BZ + 0.13, 0.56, 0.38, 0.24, 1);
    bag(HW - 0.15, 0.55, BZ + 1.4, 0.5, 0.4, 0.26, 2, -Math.PI / 2);
    const r = rng(512);
    for (let i = 0; i < 9; i++) {   // velcro patches: small soft-grey rounded squares near the edges (never a busy field)
      const x = i % 2 ? -1.62 + r() * 0.3 : 1.62 - r() * 0.2, y = 0.35 + r() * 1.8;
      c.rbox(cloth, 0.07, 0.07, 0.008, 0.012, TRS(x, y, BZ + 0.006), "#8a90a0", 2);
    }
    // ---------------- the SLEEPING BAG strapped to the back wall, right of the porthole ----------------
    {
      const sx = 1.3, z = BZ + 0.16;
      c.rbox(pad, 0.62, 1.7, 0.24, 0.12, TRS(sx, 1.25, z), "#3aa8a0", 4);
      c.rbox(pad, 0.5, 0.3, 0.12, 0.08, TRS(sx, 2.0, z + 0.12), "#f4f0e8", 3);
      for (const y of [0.7, 1.25, 1.75]) c.box(cloth, sx - 0.34, y - 0.025, z + 0.1, sx + 0.34, y + 0.025, z + 0.135, "#f2c230");
      c.rod(plastic, v3(sx + 0.24, 0.5, z + 0.125), v3(sx + 0.24, 1.9, z + 0.125), 0.008, 6, "#e8e8f0");
    }
    // ---------------- a little switch panel (no text) with coloured indicator lights, left of the porthole ----------------
    {
      const px = -0.62, py = 0.72;
      c.rbox(alu, 0.42, 0.3, 0.05, 0.02, TRS(px, py, BZ + 0.03), "#5a6274", 2);
      for (let i = 0; i < 4; i++) c.cyl(plastic, 0.018, 0.018, 0.03, 10, TRS(px - 0.13 + i * 0.087, py - 0.06, BZ + 0.06, 0, Math.PI / 2), "#e8e8f0");
      for (let i = 0; i < 4; i++) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(...([[0.3, 2.0, 0.6], [2.2, 0.4, 0.3], [0.4, 1.2, 2.2], [2.0, 1.6, 0.3]] as C3[])[i]), fog: false }));
        m.position.set(px - 0.13 + i * 0.087, py + 0.07, BZ + 0.06); m.layers.set(NOINK); G.add(m);
      }
    }
    b.build(G); c.build(G, true);
    // ================================================================ THE FAR SKY (rides with the camera)
    this.sky.position.set(0, 0, 0); this.root.add(this.sky);
    this.eMat = earthMat(); this.aMat = atmoMat();
    const Rr = EARTH_L * Math.sin(THREE.MathUtils.degToRad(EARTH_ANG));
    this.earth = new THREE.Mesh(new THREE.SphereGeometry(Rr, 128, 64), this.eMat); this.earth.layers.set(NOINK); this.earth.renderOrder = -0.9; this.sky.add(this.earth);
    this.atmo = new THREE.Mesh(new THREE.SphereGeometry(Rr * 1.018, 128, 64), this.aMat); this.atmo.layers.set(NOINK); this.atmo.renderOrder = -0.8; this.sky.add(this.atmo);
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: sunTex(), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, color: new THREE.Color(2.2, 2.2, 2.2) }));
    this.sun.layers.set(NOINK); this.sun.renderOrder = -0.7; this.sky.add(this.sun);
    const rs = rng(91), items: GlowItem[] = [];
    for (let i = 0; i < 260; i++) {
      const u = rs() * 2 - 1, a = rs() * Math.PI * 2, s = Math.sqrt(1 - u * u), big = rs() < 0.08;
      items.push({ p: v3(Math.cos(a) * s * 820, u * 820, Math.sin(a) * s * 820), c: big ? [1.0, 0.96, 0.9] : [0.85, 0.9, 1.0], s: big ? 5.5 : 2.6 + rs() * 2.0, g: 0, tw: rs() < 0.3 ? 1 : 0 });
    }
    this.stars = new KGlows(this.sky, items, 1); this.stars.mesh.renderOrder = -0.95;
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, _f: number, cam: THREE.PerspectiveCamera) {
    const S = this.S, sun = worldSun(5);
    // the sky rides with the camera (infinitely far): the sun on the world's frozen sun line, Earth's limb just under it + left
    this.sky.position.set(cam.position.x - SPACE[0], cam.position.y - SPACE[1], cam.position.z - SPACE[2]);
    const up = v3(0, 1, 0), right = new THREE.Vector3().crossVectors(sun, up).normalize();   // screen-right seen looking along the sun
    const tilt = THREE.MathUtils.degToRad(EARTH_ANG + LIMB_BELOW), side = THREE.MathUtils.degToRad(LIMB_LEFT);
    const ed = sun.clone().applyAxisAngle(right, -tilt).applyAxisAngle(up, side).normalize();
    this.earth.position.copy(ed).multiplyScalar(EARTH_L); this.atmo.position.copy(this.earth.position);
    this.earth.rotation.set(0.35, 1.9, 0.2);
    (this.eMat.uniforms.uL.value as THREE.Vector3).copy(sun).negate().add(v3(0, 1.4, 0)).add(right.clone().multiplyScalar(-0.6)).normalize();
    (this.eMat.uniforms.uSun.value as THREE.Vector3).copy(sun); (this.aMat.uniforms.uSun.value as THREE.Vector3).copy(sun);
    this.sun.position.copy(sun).multiplyScalar(780); this.sun.quaternion.setFromUnitVectors(v3(0, 0, 1), sun.clone().negate()); this.sun.scale.setScalar(780 * Math.tan(THREE.MathUtils.degToRad(2.2)) * 2);
    this.stars.mat.uniforms.uT.value = t;
    // the cabin rig: cold ambient, cool LEDs, blue EARTHSHINE through the porthole, inky shade
    S.u.uMapK.value = 0; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0; S.u.uAO.value = 0.55; S.u.uSpSh.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uO.value as THREE.Vector3).set(...SPACE);
    (S.u.uBA0.value as THREE.Vector3).set(-HW, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(HW, CE, FZ);
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const P = (x: number, y: number, z: number) => v3(SPACE[0] + x, SPACE[1] + y, SPACE[2] + z);
    setLights(S, [
      { p: P(PX, PY - 0.3, BZ + 0.55), c: [0.75, 1.45, 3.4], r: 0.72 },
      { p: P(PX - 0.1, 0.35, BZ + 1.2), c: [0.08, 0.17, 0.42], r: 0.9 },                           // ... and its pool on the deck                          // EARTHSHINE pouring out of the porthole
      { p: P(PX + 0.3, PY + 0.15, BZ + 0.3), c: [1.3, 1.35, 1.5], r: 0.55 },                   // the hard sun's spill on the rim (its right side)
      { p: P(-0.9, CE - 0.25, BZ + 1.0), c: [0.2, 0.22, 0.3], r: 0.8 },                        // LED pools (cool, small)
      { p: P(0.9, CE - 0.25, BZ + 1.0), c: [0.2, 0.22, 0.3], r: 0.8 },
      { p: P(0.0, CE - 0.25, BZ + 3.0), c: [0.12, 0.14, 0.2], r: 1.0 },
      { p: P(ASTRO_L[0], 0.2, ASTRO_L[2] + 0.6), c: [0.05, 0.09, 0.2], r: 1.2 },               // blue bounce off the deck
    ], [0.032, 0.045, 0.1], [0.012, 0.015, 0.035]);
  }
}
/** the porthole glass: a faint diagonal streak (additive) */
const glassTex = () => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d")!;
  g.fillStyle = "#000"; g.fillRect(0, 0, 256, 256);
  g.save(); g.translate(128, 128); g.rotate(-0.7);
  const gr = g.createLinearGradient(-60, 0, 60, 0); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, "rgba(255,255,255,0.22)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(-90, -200, 50, 400); g.fillRect(-20, -200, 18, 400); g.restore();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
};
