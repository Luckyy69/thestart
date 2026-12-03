// OWNER: agent b (interior). BRAIN HQ: THE SUGAR TANK + THE CONVEYOR (shots 2-4; functions of the GLOBAL time; WORLD coords =
// HQ + local).
//   THE TANK (TANK_L, TANK_R, TANK_H): a riveted brass plinth, a tall glass cylinder (NOINK glass, a fresnel rim + two soft
//     highlight streaks), brass bands + two side ribs, a domed brass lid with a filler funnel; inside: ~530 glossy SUGAR CUBES
//     (instanced, front 240 deg) suspended in glowing golden SYRUP (a custom shader: a bright core, darker rims, slow swirl
//     streaks, a bright meniscus). On hqAt.sugar (95-118) the level falls from TANK_FULL to ~15 % (63 % of the tank height): the
//     cubes ride down with it, tumbling, the top ones dissolving (shrinking, never popping); the surface spins into a WHIRLPOOL
//     dimple while it drains; big glug bubbles rise through the syrup (95-120). The BLOOD SUGAR DIAL (TDIAL_L, TDIAL_D) =
//     PORTAL 1's INN FACE = the shared DialUnit "sugar" (fx_port drawDial, needle hqAt.dial) on a brass strap.
//   THE CONVEYOR (CONV_A -> CONV_B; the y = the belt's top): a brass spout + valve wheel out of the tank over the belt start, a
//     ribbed rubber belt on rollers + chrome rails + legs (clear of the brain's table), cubes riding it (hqAt.conveyor from 150):
//     each grows out from under the spout and shrinks away at the far end (the brain grabs it): no pops.
import * as THREE from "three";
import { HQ, V3, FPS, TANK_L, TANK_R, TDIAL_L, TDIAL_D, CONV_A, CONV_B, SUGAR_PAL, hqAt, smooth } from "./story";
import { Batch, pmat, tmat, cylY, cylZ, sph, rod3, glassMesh, GLSL_S2L, srgb } from "./body_mat";
import { rbox, TAU, hash, tint, GLSL_NOISE } from "./body_kit";
import { DialUnit } from "./body_dial";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const W = (x: number, y: number, z: number): V3 => [HQ[0] + x, HQ[1] + y, HQ[2] + z];
/** the glass + syrup layout (local heights) */
export const GLASS_Y0 = 0.36, GLASS_Y1 = 2.76, SYR_Y0 = 0.4, TANK_FULL = 2.64;
const SYR_R = TANK_R - 0.035;
/** the syrup surface height (local) for a sugar value */
export const levelOf = (sugar: number) => SYR_Y0 + (TANK_FULL - SYR_Y0) * sugar;

const syrupUniforms = () => ({ uT: { value: 0 }, uLev: { value: TANK_FULL }, uY0: { value: SYR_Y0 }, uSwirl: { value: 0 }, uDip: { value: 0 }, uDim: { value: 1 },
  cDeep: { value: srgb(SUGAR_PAL.syrupDk) }, cSyr: { value: srgb(SUGAR_PAL.syrup) }, cHi: { value: srgb("#ffe7a0") } });
const SYR_HEAD = `uniform float uT, uLev, uY0, uSwirl, uDip, uDim; uniform vec3 cDeep, cSyr, cHi; varying vec3 vW; varying vec3 vN; varying vec3 vO;\n${GLSL_NOISE}\n${GLSL_S2L}\n`;
const syrupSide = (U: ReturnType<typeof syrupUniforms>) => new THREE.ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false, toneMapped: false, fog: false,
  vertexShader: `varying vec3 vW; varying vec3 vN; varying vec3 vO; void main() { vO = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: SYR_HEAD + `void main() {
    vec3 V = normalize(cameraPosition - vW); float ndv = abs(dot(normalize(vN), V));
    float h = clamp((vW.y - uY0) / max(0.05, uLev - uY0), 0.0, 1.0);
    vec3 c = mix(cDeep, cSyr, 0.5 + 0.5 * h);
    c = mix(c, cHi, pow(ndv, 3.0) * 0.4);
    float s = iN(vec2(atan(vO.z, vO.x) * 5.0 + vW.y * 2.0 - uT * (0.3 + 3.0 * uSwirl), vW.y * 5.0 + uT * 0.3));
    c *= 0.86 + 0.26 * s;
    c = mix(c, cHi, smoothstep(uLev - 0.06, uLev, vW.y) * 0.55);
    float a = mix(0.8, 0.5, pow(ndv, 1.4));
    gl_FragColor = vec4(s2l(c) * uDim, a);
    #include <colorspace_fragment>
  }`,
});
const syrupTop = (U: ReturnType<typeof syrupUniforms>) => new THREE.ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide,
  vertexShader: `uniform float uDip, uT; varying vec3 vW; varying vec3 vN; varying vec3 vO; void main() { vec3 p = position; float r2 = dot(p.xz, p.xz); p.y -= uDip * exp(-r2 / 0.05); vO = p; vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz; vN = vec3(0.0, 1.0, 0.0); gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: SYR_HEAD + `void main() {
    float r = length(vO.xz), a = atan(vO.z, vO.x);
    float sp = sin(a * 3.0 + r * 22.0 - uT * 7.0);
    vec3 c = mix(cSyr, cHi, 0.35 + 0.25 * sp * uSwirl);
    c = mix(c, cDeep, (1.0 - smoothstep(0.0, 0.25, r)) * 0.6 * uSwirl);
    c *= 0.92 + 0.12 * iN(vO.xz * 9.0 + uT * 0.4);
    gl_FragColor = vec4(s2l(c) * uDim, 0.9);
    #include <colorspace_fragment>
  }`,
});
const beltTex = () => { const t = ctex("hg_belt", 128, 64, (g) => {
  g.fillStyle = "#2e2a34"; g.fillRect(0, 0, 128, 64);
  for (let x = 0; x < 128; x += 32) { g.fillStyle = "#4a4452"; g.fillRect(x + 4, 0, 10, 64); g.fillStyle = "#1c1820"; g.fillRect(x + 14, 0, 3, 64); }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

type Cube = { r: number; a: number; h: number; rx: number; ry: number; rz: number; d: number; sp: number };
export class Tank {
  root = new THREE.Group();
  dial = new DialUnit("sugar", TDIAL_D, 0.06);
  private U = syrupUniforms();
  private side: THREE.Mesh; private top: THREE.Mesh;
  private cubes: THREE.InstancedMesh; private C: Cube[] = [];
  private bub: THREE.InstancedMesh;
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private v = new THREE.Vector3(); private s = new THREE.Vector3();
  constructor() {
    const T = this.root; T.position.set(...W(TANK_L[0], 0, TANK_L[2]));
    const B = new Batch(0.3), brass = "#d8a444", brassDk = "#a8742a";
    // the plinth: a dark foot ring, the brass drum, a top band + rivets
    B.add(cylY(TANK_R + 0.14, 0.06, 0, 0.03, 0, 64), "#2a2630", "gloss");
    B.add(cylY(TANK_R + 0.1, GLASS_Y0 - 0.06, 0, 0.06 + (GLASS_Y0 - 0.06) / 2, 0, 64), brass, "brass");
    B.add(new THREE.TorusGeometry(TANK_R + 0.1, 0.03, 10, 72).rotateX(Math.PI / 2).translate(0, GLASS_Y0 - 0.02, 0), brassDk, "brass");
    for (let k = 0; k < 28; k++) { const a = (k / 28) * TAU; B.add(sph(0.018, Math.sin(a) * (TANK_R + 0.105), 0.2, Math.cos(a) * (TANK_R + 0.105), 1, 1, 0.6, 8).rotateY(0), "#fff2c0", "brass"); }
    // glass bands (bottom, top) + two side ribs + the dial's strap
    for (const y of [GLASS_Y0 + 0.02, GLASS_Y1 - 0.02]) B.add(new THREE.TorusGeometry(TANK_R + 0.012, 0.032, 10, 72).rotateX(Math.PI / 2).translate(0, y, 0), brass, "brass");
    for (const sx of [-1, 1]) B.add(rod3([sx * (TANK_R + 0.02), GLASS_Y0, 0], [sx * (TANK_R + 0.02), GLASS_Y1, 0], 0.022, 10), brassDk, "brass");
    const dy = TDIAL_L[1];
    B.add(new THREE.TorusGeometry(TANK_R + 0.01, 0.018, 8, 72).rotateX(Math.PI / 2).translate(0, dy, 0), brassDk, "brass");
    // the lid: a brass dome + a band + the filler funnel + its cap
    B.add(new THREE.SphereGeometry(TANK_R + 0.03, 64, 16, 0, TAU, 0, Math.PI / 2).scale(1, 0.3, 1).translate(0, GLASS_Y1, 0), brass, "brass");
    B.add(cylY(0.06, 0.12, 0, GLASS_Y1 + 0.27, 0, 20), brassDk, "brass");
    B.add(cylY(0.2, 0.2, 0, GLASS_Y1 + 0.43, 0, 36, 0.07), brass, "brass");
    B.add(new THREE.TorusGeometry(0.2, 0.018, 8, 40).rotateX(Math.PI / 2).translate(0, GLASS_Y1 + 0.53, 0), brassDk, "brass");
    // the spout + valve over the conveyor's start
    const sd = new THREE.Vector2(CONV_A[0] - TANK_L[0], CONV_A[2] - TANK_L[2]).normalize();
    const sp = (r: number, y: number): [number, number, number] => [sd.x * r, y, sd.y * r];
    B.add(rod3(sp(TANK_R - 0.06, CONV_A[1] + 0.2), sp(TANK_R + 0.12, CONV_A[1] + 0.2), 0.06, 20), brass, "brass");
    B.add(rod3(sp(TANK_R + 0.12, CONV_A[1] + 0.2), sp(TANK_R + 0.16, CONV_A[1] + 0.12), 0.06, 20), brass, "brass");
    B.add(new THREE.TorusGeometry(0.065, 0.012, 8, 24).rotateX(Math.PI / 2).translate(...sp(TANK_R + 0.06, CONV_A[1] + 0.31)), "#e8241e", "gloss");
    B.add(rod3(sp(TANK_R + 0.06, CONV_A[1] + 0.26), sp(TANK_R + 0.06, CONV_A[1] + 0.31), 0.012, 8), brassDk, "brass");
    B.build(T);
    // the glass + two soft highlight streaks
    T.add(glassMesh(new THREE.CylinderGeometry(TANK_R, TANK_R, GLASS_Y1 - GLASS_Y0, 72, 1, true).translate(0, (GLASS_Y0 + GLASS_Y1) / 2, 0), SUGAR_PAL.glass, 0.1, 0.5));
    const hl = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide });
    for (const [a0, wd] of [[-0.75, 0.16], [-0.5, 0.05]] as [number, number][]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(TANK_R + 0.004, TANK_R + 0.004, GLASS_Y1 - GLASS_Y0 - 0.2, 8, 1, true, a0, wd).translate(0, (GLASS_Y0 + GLASS_Y1) / 2, 0), hl); m.layers.set(NOINK); m.renderOrder = 5; T.add(m); }
    // the syrup: the side (unit height, scaled) + the top surface (a ring with radial rows: the whirlpool dimple)
    this.side = new THREE.Mesh(new THREE.CylinderGeometry(SYR_R, SYR_R, 1, 72, 1, true).translate(0, 0.5, 0), syrupSide(this.U));
    this.side.renderOrder = 3; this.side.layers.set(NOINK); T.add(this.side);
    this.top = new THREE.Mesh(new THREE.RingGeometry(0.001, SYR_R, 72, 14).rotateX(-Math.PI / 2), syrupTop(this.U));
    this.top.renderOrder = 3; T.add(this.top);
    // the cubes (front 240 deg, two rings, layers every 0.125 m)
    const cg = tint(rbox(0.11, 0.11, 0.11, 0.016, 2), SUGAR_PAL.cube);
    let k = 0;
    for (let y = SYR_Y0 + 0.06; y < TANK_FULL + 0.02; y += 0.125) for (const r of [0.38, 0.58]) {
      const n = Math.round((TAU * r) / 0.135);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + 0.5 * hash(k, 1) / n * TAU + (r > 0.5 ? 0.06 : 0);
        if (Math.cos(a) < -0.5) { k++; continue; }
        this.C.push({ r: r + 0.06 * (hash(k, 2) - 0.5), a, h: y + 0.05 * (hash(k, 3) - 0.5), rx: hash(k, 4) * TAU, ry: hash(k, 5) * TAU, rz: hash(k, 6) * TAU, d: hash(k, 7), sp: 2 + 4 * hash(k, 8) });
        k++;
      }
    }
    this.cubes = new THREE.InstancedMesh(cg, pmat("gloss", THREE.FrontSide, 0.45), this.C.length);
    this.cubes.castShadow = false; this.cubes.receiveShadow = true; T.add(this.cubes);
    // glug bubbles
    this.bub = new THREE.InstancedMesh(new THREE.SphereGeometry(0.04, 16, 10), new THREE.MeshPhongMaterial({ color: "#fff2c0", emissive: new THREE.Color("#a87a20"), shininess: 120, specular: new THREE.Color(1, 1, 1) }), 12);
    T.add(this.bub);
    // the BLOOD SUGAR dial (portal 1's inn face) on its strap bracket
    this.dial.root.position.set(TDIAL_L[0] - TANK_L[0], TDIAL_L[1], TDIAL_L[2] - TANK_L[2]); T.add(this.dial.root);
    const Bb = new Batch(0.3);
    Bb.add(rbox(0.12, 0.2, 0.08, 0.02, 2).translate(TDIAL_L[0] - TANK_L[0], TDIAL_L[1] - TDIAL_D / 2 - 0.05, TDIAL_L[2] - TANK_L[2] - 0.07), brassDk, "brass");
    Bb.build(T);
    this.root.traverse((o) => { o.frustumCulled = false; });
    void cylZ;
  }
  update(id: number, t: number, f: number) {
    const H = hqAt(id, t), lev = levelOf(H.sugar);
    const drain = smooth((f - 93) / 6) * (1 - smooth((f - 116) / 10));
    this.U.uT.value = t; this.U.uLev.value = lev; this.U.uSwirl.value = drain; this.U.uDip.value = 0.12 * drain; this.U.uDim.value = 0.85 + 0.15 * H.sugar;
    this.side.scale.y = lev - SYR_Y0; this.side.position.y = SYR_Y0; this.top.position.y = lev;
    // cubes: ride down with the level (constant density: the top ones dissolve), tumbling while it drains
    const s = H.sugar, tumble = 1 - s;
    this.C.forEach((c, i) => {
      const sc = smooth((s - c.d * 0.98 + 0.06) / 0.06);
      const y = SYR_Y0 + 0.055 + (c.h - SYR_Y0 - 0.055) * s, a = c.a + tumble * 0.4 * (c.sp - 4) * 0.2;
      this.e.set(c.rx + tumble * c.sp, c.ry + tumble * c.sp * 0.7, c.rz); this.q.setFromEuler(this.e);
      this.v.set(Math.sin(a) * c.r, y, Math.cos(a) * c.r); this.s.setScalar(Math.max(0.0001, sc));
      this.m4.compose(this.v, this.q, this.s); this.cubes.setMatrixAt(i, this.m4);
    });
    this.cubes.instanceMatrix.needsUpdate = true;
    // glug bubbles (rising, front half), only while draining
    const g = smooth((f - 95) / 4) * (1 - smooth((f - 116) / 6));
    for (let i = 0; i < 12; i++) {
      const ph = ((f * 0.045 + hash(i, 11)) % 1), a = (hash(i, 12) - 0.5) * 2.0, r = SYR_R - 0.06 - 0.12 * hash(i, 13);
      const y = SYR_Y0 + 0.1 + ph * Math.max(0, lev - SYR_Y0 - 0.15), sc = g * (0.6 + 0.8 * hash(i, 14)) * Math.min(1, ph * 6) * Math.min(1, (1 - ph) * 6);
      this.v.set(Math.sin(a) * r, y, Math.cos(a) * r); this.q.identity(); this.s.setScalar(Math.max(0.0001, sc));
      this.m4.compose(this.v, this.q, this.s); this.bub.setMatrixAt(i, this.m4);
    }
    this.bub.instanceMatrix.needsUpdate = true; this.bub.visible = g > 0.001;
    this.dial.set(H.dial, H.dial < 0.4 ? smooth((0.4 - H.dial) / 0.15) * (Math.floor(f / 4) % 2 ? 1 : 0.35) : 0, 0.97, 1 - smooth((f - 78) / 8));   // QA B18: the E zone flashes as it empties   // QA A3: bare through the portal dissolve, SUGAR back 78-86
    void FPS;
  }
}

export class Conveyor {
  root = new THREE.Group();
  private belt: THREE.Mesh; private tex: THREE.Texture; private cubes: THREE.InstancedMesh; private L: number;
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private v = new THREE.Vector3(); private s = new THREE.Vector3();
  constructor() {
    const A = W(...CONV_A), Bp = W(...CONV_B), dx = Bp[0] - A[0], dz = Bp[2] - A[2], L = Math.hypot(dx, dz);
    this.L = L;
    const R = this.root; R.position.set(...A); R.rotation.y = -Math.atan2(dz, dx);
    const B = new Batch(0.3), bw = 0.26;
    B.add(rbox(L + 0.04, 0.06, bw, 0.02, 2).translate(L / 2, -0.04, 0), "#3a3440", "gloss");
    for (const x of [0.0, L]) B.add(cylZ(0.04, bw + 0.04, x, -0.02, 0, 20), "#cfd4de", "chrome");
    for (const sz of [-1, 1]) B.add(rbox(L + 0.06, 0.035, 0.02, 0.008, 2).translate(L / 2, 0.01, sz * (bw / 2 + 0.012)), "#cfd4de", "chrome");
    for (const x of [0.22, 0.62]) for (const sz of [-1, 1]) B.add(rod3([x, -0.06, sz * 0.09], [x + 0.02, -CONV_A[1], sz * 0.11], 0.018, 8), "#5a5260", "chrome");
    B.build(R);
    this.tex = beltTex().clone(); this.tex.needsUpdate = true; this.tex.wrapS = this.tex.wrapT = THREE.RepeatWrapping; this.tex.repeat.set(L / 0.12, 1);
    this.belt = new THREE.Mesh(new THREE.PlaneGeometry(L, bw - 0.02).rotateX(-Math.PI / 2).translate(L / 2, 0.0, 0), tmat(this.tex, "rubber", 0.25));
    this.belt.receiveShadow = true; R.add(this.belt);
    this.cubes = new THREE.InstancedMesh(tint(rbox(0.11, 0.11, 0.11, 0.016, 2), SUGAR_PAL.cube), pmat("gloss", THREE.FrontSide, 0.45), 9);
    this.cubes.castShadow = true; R.add(this.cubes);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const off = hqAt(id, t).conveyor, P = 0.14, N = 9, span = P * N;
    this.tex.offset.x = -off / 0.12;
    for (let i = 0; i < N; i++) {
      const u = (((i * P + off) % span) + span) % span;
      const sc = smooth(u / 0.1) * (1 - smooth((u - (this.L - 0.1)) / 0.1)) * (u < this.L ? 1 : 0);
      this.v.set(u, 0.056, 0.01 * Math.sin(i * 2.3)); this.q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), i * 0.7); this.s.setScalar(Math.max(0.0001, sc));
      this.m4.compose(this.v, this.q, this.s); this.cubes.setMatrixAt(i, this.m4);
    }
    this.cubes.instanceMatrix.needsUpdate = true;
  }
}
