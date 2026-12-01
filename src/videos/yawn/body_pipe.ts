// OWNER: agent b (interior). THE PALATE RADIATOR + THE BLOOD "COOLANT" PIPE (LOCAL to HEAD; body.ts places it):
//   PALATE RADIATOR: a chunky serpentine blood coil (5 runs across the roof of the mouth) through copper fins, fed from a stub
//     in the palate; dull hot maroon -> bright fresh red as the frost spreads (coolAt.frost: ice crystals + little icicles
//     creep from the teeth side toward the throat).
//   THE BLOOD PIPE (PIPE_CURVE; body.ts pipeAt reads it, so the drawn pipe == the contract): a thick clear glass pipe with brass
//     collars every ~0.8 m, from the radiator's end across the palate front, up the riser (story PIPE_X / PIPE_Z) through the
//     skull band into HQ's right-wall hole, then to the HQ radiator inlet. Inside: the blood (a liquid tube, one shader): dull
//     + slow ahead of the FRESH-BLOOD FRONT (coolAt.blood), bright red + bubbles + a glow behind it; a glowing bead at the front.
import * as THREE from "three";
import { PALATE_Y, PIPE_X, PIPE_Z, PIPE_Y1, RAD_L, RAD_W, RAD_H, HQ_BACK, coolAt } from "./story";
import { Batch, glassMat, cylY, boxG } from "./body_mat";
import { TAU, hash, sm, cl01 } from "./body_kit";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** a polyline with rounded (quadratic) corners, as one arc-length-parametrised CurvePath */
const fillet = (pts: THREE.Vector3[], rad: number | number[]) => {
  const path = new THREE.CurvePath<THREE.Vector3>();
  let cur = pts[0].clone();
  for (let i = 1; i < pts.length - 1; i++) {
    const A = pts[i - 1], P = pts[i], Bp = pts[i + 1], din = P.clone().sub(A), dout = Bp.clone().sub(P);
    const r = Math.min(Array.isArray(rad) ? rad[i - 1] : rad, din.length() * 0.48, dout.length() * 0.48);
    const s = P.clone().addScaledVector(din.normalize(), -r), e = P.clone().addScaledVector(dout.normalize(), r);
    if (cur.distanceTo(s) > 1e-5) path.add(new THREE.LineCurve3(cur.clone(), s));
    path.add(new THREE.QuadraticBezierCurve3(s, P.clone(), e)); cur = e;
  }
  path.add(new THREE.LineCurve3(cur, pts[pts.length - 1].clone()));
  return path;
};
const PY = PALATE_Y - 0.2;                                                     // the coil + pipe height under the palate
/** the HQ radiator's bottom header (y) + its right end (the pipe's inlet valve sits on it) */
export const RADH = { yb: RAD_L[1] - RAD_H / 2 + 0.1, yt: RAD_L[1] + RAD_H / 2 - 0.08, x0: RAD_L[0] - RAD_W / 2 + 0.04, x1: RAD_L[0] + RAD_W / 2 - 0.04, z: HQ_BACK + 0.12 };
const INLET = V(RADH.x1 + 0.1, RADH.yb + 0.08, RADH.z);
/** the blood pipe centreline (LOCAL to HEAD) */
export const PIPE_CURVE = fillet([
  V(-2.2, PY, PIPE_Z), V(PIPE_X, PY, PIPE_Z), V(PIPE_X, PIPE_Y1, PIPE_Z), V(INLET.x, PIPE_Y1, PIPE_Z), V(INLET.x, PIPE_Y1, INLET.z), INLET,
], [0.35, 0.22, 0.12, 0.08]);
/** the palate radiator coil (LOCAL): a stub down out of the palate, 5 runs across, a U-turn into the pipe start */
const ROWS = [-3.15, -2.85, -2.55, -2.25, -1.95];
const COIL_X = 2.2, COIL_R = 0.078;
const coilPts = () => {
  const P = [V(COIL_X + 0.15, PALATE_Y + 0.3, ROWS[0]), V(COIL_X + 0.15, PY, ROWS[0])];
  ROWS.forEach((z, i) => { const x0 = i % 2 ? -COIL_X : COIL_X; P.push(V(x0, PY, z), V(-x0, PY, z)); });
  P.push(V(-COIL_X - 0.25, PY, ROWS[4]), V(-COIL_X - 0.25, PY, PIPE_Z), V(-2.2, PY, PIPE_Z));
  // drop consecutive duplicates (the stub end == row 0 start x) and merge the row-to-row U-bends into round corners
  const out: THREE.Vector3[] = [];
  for (const p of P) if (!out.length || out[out.length - 1].distanceTo(p) > 1e-4) out.push(p);
  return out;
};
const COIL_CURVE = fillet(coilPts(), 0.17);
export const PIPE_R = 0.13;   // (qa) thicker: the glass pipe + the blood front read from the RIDE cameras (was 0.09: a thin dull rod)

/** the blood liquid: a phong + twoTone material whose colour is driven along the tube (uv.x = arc length 0..1) */
const liquidMat = (len: number) => {
  const U = { uFront: { value: 0 }, uT: { value: 0 }, uLen: { value: len }, uBright: { value: 0 } };
  const m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", specular: new THREE.Color(0.9, 0.8, 0.8), shininess: 90 }));
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r); Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vUv2;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvUv2 = uv;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vUv2; uniform float uFront, uT, uLen, uBright;")
      .replace("#include <color_fragment>", `#include <color_fragment>
        float sM = vUv2.x * uLen, fM = uFront * uLen;
        float behind = 1.0 - smoothstep(-0.03, 0.03, sM - fM);
        behind = max(behind, uBright);
        vec3 dull = vec3(0.5, 0.09, 0.13) * (0.9 + 0.1 * sin(sM * 6.0 - uT * 1.5));
        vec3 fresh = vec3(1.0, 0.12, 0.16);
        float bub = smoothstep(0.62, 0.8, sin(sM * 22.0 - uT * 30.0 + 6.0 * sin(vUv2.y * 6.2832)) * sin(vUv2.y * 25.0 + sM * 3.0));
        fresh = mix(fresh, vec3(1.0, 0.7, 0.66), bub * 0.7);
        float head = exp(-pow((sM - fM) / 0.22, 2.0)) * (1.0 - uBright);
        diffuseColor.rgb = mix(dull, fresh, behind) + vec3(1.0, 0.75, 0.5) * head;`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * mix(0.25, 0.95, behind) + vec3(1.0, 0.55, 0.35) * head * 1.6;`);
  };
  m.customProgramCacheKey = () => "ywLiquid1";
  return { m, U };
};
/** a colour-animatable painted material (twoTone phong, self-glow follows the colour) */
export const cmat = (hex: string, spec = 0.7, shin = 80, glow = 0.3) => {
  const m = twoTone(new THREE.MeshPhongMaterial({ color: hex, specular: new THREE.Color(spec, spec * 0.95, spec * 0.9), shininess: shin, emissive: new THREE.Color(hex).multiplyScalar(glow) }));
  m.userData.glow = glow; return m;
};
export const setCol = (m: THREE.MeshPhongMaterial, c: THREE.Color) => { m.color.copy(c); m.emissive.copy(c).multiplyScalar(m.userData.glow ?? 0.3); };

const NCRY = 260, NICE = 70;
export class Pipes {
  root = new THREE.Group();
  private liquid: ReturnType<typeof liquidMat>; private bead: THREE.Mesh; private beadM: THREE.MeshBasicMaterial; private halo!: THREE.Sprite;
  private coilM = cmat("#6e1f2a", 0.8, 90, 0.35); private crystals: THREE.InstancedMesh; private icicles: THREE.InstancedMesh;
  private cry: { p: THREE.Vector3; d: number; s: number; r: number }[] = []; private ice: { p: THREE.Vector3; d: number; s: number }[] = [];
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private sv = new THREE.Vector3();
  private dull = new THREE.Color("#6e1f2a"); private fresh = new THREE.Color("#ff2a3c"); private tmp = new THREE.Color();
  constructor() {
    const R = this.root, len = PIPE_CURVE.getLength();
    // ---- the glass pipe + the blood inside ----
    const glass = new THREE.Mesh(new THREE.TubeGeometry(PIPE_CURVE, 600, PIPE_R, 24), glassMat("#d8f4ff", 0.16, 0.75, "ywpipe")); glass.layers.set(NOINK); glass.renderOrder = 4; R.add(glass);
    this.liquid = liquidMat(len);
    const liq = new THREE.Mesh(new THREE.TubeGeometry(PIPE_CURVE, 600, PIPE_R * 0.7, 16), this.liquid.m); liq.castShadow = true; R.add(liq);
    this.beadM = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.9, 0.6), transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false });
    this.bead = new THREE.Mesh(new THREE.SphereGeometry(PIPE_R * 0.95, 20, 12), this.beadM); this.bead.layers.set(NOINK); this.bead.renderOrder = 5; R.add(this.bead);
    // (qa) the FRESH-BLOOD FRONT's halo: a soft additive glow sprite riding the bead (the thing the RIDE chases)
    { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d")!; const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
      gr.addColorStop(0, "rgba(255,236,210,1)"); gr.addColorStop(0.18, "rgba(255,120,110,0.85)"); gr.addColorStop(0.5, "rgba(255,50,60,0.3)"); gr.addColorStop(1, "rgba(255,40,50,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
      this.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, color: new THREE.Color(1.6, 1.1, 1.0), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: true, toneMapped: false }));
      this.halo.scale.set(1.1, 1.1, 1); this.halo.layers.set(NOINK); this.halo.renderOrder = 6; R.add(this.halo); }
    // brass collars every ~0.8 m (+ one at each end), chrome wall brackets on the riser
    const B = new Batch(0.3), nC = Math.round(len / 0.8);
    for (let i = 0; i <= nC; i++) {
      const s = i === 0 ? 0.004 : i === nC ? 0.996 : i / nC, p = PIPE_CURVE.getPointAt(s), T = PIPE_CURVE.getTangentAt(s), qq = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), T);
      const g1 = new THREE.CylinderGeometry(PIPE_R * 1.28, PIPE_R * 1.28, 0.09, 24); g1.applyQuaternion(qq); g1.translate(p.x, p.y, p.z); B.add(g1, "#e2b04a", "brass");
      for (const k of [-1, 1]) { const g2 = new THREE.CylinderGeometry(PIPE_R * 1.36, PIPE_R * 1.36, 0.022, 24); g2.applyQuaternion(qq); g2.translate(p.x + T.x * k * 0.05, p.y + T.y * k * 0.05, p.z + T.z * k * 0.05); B.add(g2, "#f6d27a", "brass"); }
    }
    // the inlet valve on the HQ radiator's bottom header
    B.add(cylY(PIPE_R * 1.3, 0.12, INLET.x, INLET.y - 0.02, INLET.z, 20), "#e2b04a", "brass");
    B.add(new THREE.TorusGeometry(0.075, 0.016, 8, 20).rotateX(Math.PI / 2).translate(INLET.x, INLET.y + 0.09, INLET.z), "#e8302a", "gloss");
    B.add(cylY(0.012, 0.09, INLET.x, INLET.y + 0.05, INLET.z, 8), "#9aa0ac", "chrome");
    // ---- the palate radiator: the coil (its own colour-animated material) + copper fins + hangers ----
    const coil = new THREE.Mesh(new THREE.TubeGeometry(COIL_CURVE, 700, COIL_R, 16), this.coilM); coil.castShadow = coil.receiveShadow = true; R.add(coil);
    for (let x = -1.8; x <= 1.81; x += 0.6) B.add(boxG(0.05, 0.1, ROWS[4] - ROWS[0] + 0.24, x, PY + COIL_R + 0.03, (ROWS[0] + ROWS[4]) / 2), "#c9922e", "brass");   // brass clamp bars across the runs
    for (const x of [-1.8, 0, 1.8]) for (const z of [ROWS[0], ROWS[4]]) B.add(cylY(0.02, PALATE_Y + 0.27 - PY, x, (PALATE_Y + 0.27 + PY) / 2, z, 8), "#9aa0ac", "chrome");
    B.build(R);
    const coilLen = COIL_CURVE.getLength();
    // frost: ice crystals on top of the coil runs + icicles under them (spread from the teeth side: d = delay 0..1)
    for (let i = 0; i < NCRY; i++) {
      const s = 0.06 + 0.9 * hash(i, 1.7), p = COIL_CURVE.getPointAt(s), a = (hash(i, 4.1) - 0.5) * 2.4;
      p.x += 0; p.y += Math.cos(a) * COIL_R * 0.95; p.z += Math.sin(a) * COIL_R * 0.95;
      this.cry.push({ p, d: cl01((p.z - ROWS[0]) / (PIPE_Z - ROWS[0])) * 0.65 + hash(i, 9.3) * 0.3, s: 0.018 + 0.03 * hash(i, 2.2), r: hash(i, 5.5) * TAU });
    }
    for (let i = 0; i < NICE; i++) {
      const s = 0.08 + 0.88 * hash(i, 7.7), p = COIL_CURVE.getPointAt(s); p.y -= COIL_R * 0.9;
      this.ice.push({ p, d: cl01((p.z - ROWS[0]) / (PIPE_Z - ROWS[0])) * 0.6 + hash(i, 3.3) * 0.3 + 0.1, s: 0.05 + 0.11 * hash(i, 8.8) });
    }
    const iceM = new THREE.MeshBasicMaterial({ color: new THREE.Color("#e6f8ff").multiplyScalar(1.15), transparent: true, opacity: 0.95, toneMapped: false });
    this.crystals = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), iceM, NCRY); this.crystals.layers.set(NOINK); this.crystals.frustumCulled = false; R.add(this.crystals);
    const ig = new THREE.ConeGeometry(0.3, 1, 7); ig.translate(0, -0.5, 0);
    this.icicles = new THREE.InstancedMesh(ig, iceM, NICE); this.icicles.layers.set(NOINK); this.icicles.frustumCulled = false; R.add(this.icicles);
    R.traverse((o) => { o.frustumCulled = false; });
    void coilLen; void sm;
  }
  update(id: number, t: number) {
    const C = coolAt(id, t), U = this.liquid.U;
    U.uT.value = t; U.uFront.value = C.blood; U.uBright.value = C.blood >= 1 ? 1 : 0;
    const p = PIPE_CURVE.getPointAt(Math.min(1, Math.max(0, C.blood)));
    this.bead.position.copy(p); this.bead.visible = C.blood > 0.002 && C.blood < 0.995;
    const pk = 1 + 0.12 * Math.sin(t * 40); this.bead.scale.set(pk, pk, pk);
    this.halo.position.copy(p); this.halo.visible = this.bead.visible; const hk = 1.1 * (0.92 + 0.08 * Math.sin(t * 24)); this.halo.scale.set(hk, hk, 1);
    // the palate coil: maroon -> bright fresh red with the frost
    setCol(this.coilM, this.tmp.copy(this.dull).lerp(this.fresh, sm(C.frost * 1.2)));
    const fr = C.frost;
    this.cry.forEach((c, i) => {
      const k = sm((fr - c.d * 0.7) / 0.3), s = c.s * k;
      this.e.set(c.r, c.r * 1.7, c.r * 0.6); this.q.setFromEuler(this.e); this.sv.set(s, s * 1.5, s);
      this.m4.compose(c.p, this.q, k > 0.001 ? this.sv : this.sv.set(0, 0, 0)); this.crystals.setMatrixAt(i, this.m4);
    });
    this.ice.forEach((c, i) => {
      const k = sm((fr - c.d * 0.7) / 0.3), L = c.s * k;
      this.q.identity(); this.sv.set(L * 0.9, Math.max(1e-4, L), L * 0.9);
      this.m4.compose(c.p, this.q, k > 0.001 ? this.sv : this.sv.set(0, 0, 0)); this.icicles.setMatrixAt(i, this.m4);
    });
    this.crystals.instanceMatrix.needsUpdate = true; this.icicles.instanceMatrix.needsUpdate = true;
  }
}
