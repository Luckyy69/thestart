// OWNER: agent b (interior). BRAIN HQ: THE STRESS SHELF + THE PIPES (shot 4; functions of the GLOBAL time; WORLD = HQ + local):
//   a big painted wooden "STRESS" header sign (cream panel, red letters ~0.21 m, lightning bolts) on stand-offs over a wall
//     SHELF (SHELF_L, notched at the back for the pipe) of four chunky brown apothecary BOTTLES (corks, cream "STRESS" labels with
//     a bolt). On hqAt.pour (282-) they TIP forward one after another (3 frames apart) and pour glowing orange hormone
//     (STRESS_PAL) in thick streams into a brass TROUGH under the shelf front (FUNNEL_AT = its mouth centre); the trough fills.
//   THE PIPES: a glass tube (NOINK) with copper couplings + wall brackets, from the trough's outlet down, back to the wall
//     (PIPE_K[0]), UP the wall behind the sign (PIPE_K[1]) and along under the ceiling out through the screen-left wall
//     (PIPE_K[2]); inside, the glowing orange hormone runs as a travelling front on hqAt.flow (bubbles streaming, a hot bright
//     head). An exit plate (an arrow + a BEAN-head pictogram) where the pipe leaves (far top-left: outside every frame's corner).
import * as THREE from "three";
import { HQ, V3, FPS, SHELF_L, PIPE_K, HQ_FRONT, STRESS_PAL, hqAt, inHq, smooth } from "./story";
import { Batch, tmat, cylY, sph, rod3, glassMesh, GLSL_S2L, srgb } from "./body_mat";
import { rbox, TAU, GLSL_NOISE } from "./body_kit";
import { stressLabelTex, stressSignTex, SIGN_W, SIGN_H, exitPlateTex } from "./props_art";
import { NOINK } from "../bridge/ink";

const W = (x: number, y: number, z: number): V3 => [HQ[0] + x, HQ[1] + y, HQ[2] + z];
const v3 = (p: V3) => new THREE.Vector3(...p);
const SH_Y = SHELF_L[1], SH_D = 0.3, SH_Z0 = HQ_FRONT + 0.02, SH_Z1 = SH_Z0 + SH_D;
const BOT_R = 0.12, BOT_H = 0.47, BOT_Z = SH_Z0 + 0.15;
const BOT_X = [-0.56, -0.22, 0.22, 0.56].map((x) => SHELF_L[0] + x);
/** each bottle tips diagonally forward + OUTWARD (away from the pipe in the middle): the silhouettes swing sideways on screen */
const BOT_YAW = [-0.5, -0.5, 0.5, 0.5];   // QA A4: less sideways (the outer bottles stay in the pour framing, clear of the lamp)
const YS = Math.sin(0.5), YC = Math.cos(0.5);
const TIP = 1.85;
/** the mouth's reach from the bottle centre along the tip direction when fully tipped */
const REACH = BOT_H * Math.sin(TIP) - BOT_R * Math.cos(TIP) + BOT_R;
const TR_Y = SH_Y - 0.5, TR_Z = BOT_Z + REACH * YC, TR_R = 0.12, TR_X0 = BOT_X[0] - REACH * YS - 0.14, TR_X1 = BOT_X[3] + REACH * YS + 0.14;   // QA A4: lower: a long, visible pour
/** the trough's mouth centre (world): fx's pour splashes */
export const TROUGH_AT: V3 = W(SHELF_L[0], TR_Y + 0.04, TR_Z);
/** a bottle's tip angle at frame f (staggered) */
const tipAt = (id: number, k: number, f: number) => (inHq(id) ? TIP * smooth((f - 282 - 3 * k) / 10) : 0);
/** the stream strength of bottle k at frame f */
const streamAt = (id: number, k: number, f: number) => (inHq(id) ? smooth((f - (289 + 3 * k)) / 3) * (1 - smooth((f - 312) / 8)) : 0);

/** a polyline with rounded corners (radius r) as an arc-length curve */
const roundPath = (pts: V3[], r: number) => {
  const P = pts.map(v3), path = new THREE.CurvePath<THREE.Vector3>();
  let cur = P[0].clone();
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1], b = P[i], c = P[i + 1], da = a.clone().sub(b), dc = c.clone().sub(b);
    const ra = Math.min(r, da.length() * 0.45), rc = Math.min(r, dc.length() * 0.45);
    const p0 = b.clone().add(da.normalize().multiplyScalar(ra)), p1 = b.clone().add(dc.normalize().multiplyScalar(rc));
    path.add(new THREE.LineCurve3(cur, p0)); path.add(new THREE.QuadraticBezierCurve3(p0, b.clone(), p1)); cur = p1;
  }
  path.add(new THREE.LineCurve3(cur, P[P.length - 1]));
  return path;
};
const flowMat = (U: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({
  uniforms: U, toneMapped: false, fog: false,
  vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform float uFront, uT, uLen; uniform vec3 cA, cB; varying vec2 vUv;\n${GLSL_NOISE}\n${GLSL_S2L}\nvoid main() {
    if (vUv.x > uFront) discard;
    float m = vUv.x * uLen;
    float b = smoothstep(0.62, 0.9, iN(vec2(m * 7.0 - uT * 14.0, vUv.y * 5.0)));
    vec3 c = mix(cA, cB, 0.25 + 0.55 * b);
    c = mix(c, vec3(1.0, 0.95, 0.75), smoothstep(uFront - 0.4 / uLen, uFront, vUv.x) * 0.7);
    c *= 0.85 + 0.25 * (1.0 - abs(vUv.y - 0.5) * 2.0);
    gl_FragColor = vec4(s2l(c), 1.0);
    #include <colorspace_fragment>
  }`,
});

export class StressRig {
  root = new THREE.Group();
  private bottles: THREE.Group[] = []; private mouths: THREE.Object3D[] = []; private tmp = new THREE.Vector3(); private streams: THREE.Mesh[] = []; private hulls: THREE.Mesh[] = []; private fillM: THREE.Mesh;
  private FU = { uFront: { value: 0 }, uT: { value: 0 }, uLen: { value: 1 }, cA: { value: srgb(STRESS_PAL.flow) }, cB: { value: srgb(STRESS_PAL.flowHi) } };
  private SU = { uFront: { value: 1 }, uT: { value: 0 }, uLen: { value: 1 }, cA: { value: srgb(STRESS_PAL.flow) }, cB: { value: srgb(STRESS_PAL.flowHi) } };
  /** QA A4: the pour streams: a hot YELLOW core (reads against the red alarm wall) */
  private SY = { uFront: { value: 1 }, uT: { value: 0 }, uLen: { value: 1 }, cA: { value: srgb("#ffb81a") }, cB: { value: srgb("#fff09a") } };
  constructor() {
    const R = this.root; R.position.set(...HQ);
    const B = new Batch(0.3), wood = "#7a4a2a", woodDk = "#4a2a18", brass = "#d8a444";
    // ---- the shelf: two boards round a notch for the pipe + a front lip + two corbels ----
    const cx = SHELF_L[0], gap = 0.09;
    for (const sd of [-1, 1]) { const x0 = cx + sd * gap, x1 = cx + sd * 0.74; B.add(rbox(Math.abs(x1 - x0), 0.05, SH_D, 0.012, 2).translate((x0 + x1) / 2, SH_Y - 0.025, (SH_Z0 + SH_Z1) / 2), wood, "gloss"); }
    B.add(rbox(1.5, 0.05, 0.03, 0.01, 2).translate(cx, SH_Y + 0.01, SH_Z1 - 0.01), woodDk, "gloss");
    for (const sd of [-1, 1]) B.add(rbox(0.05, 0.22, SH_D - 0.04, 0.01, 2).translate(cx + sd * 0.5, SH_Y - 0.16, (SH_Z0 + SH_Z1) / 2 - 0.02), woodDk, "gloss");
    // ---- the trough (a brass half-pipe along x, end caps, wall brackets) ----
    const tl = TR_X1 - TR_X0;
    B.add(new THREE.CylinderGeometry(TR_R, TR_R, tl, 32, 1, true, Math.PI, Math.PI).rotateZ(Math.PI / 2).translate(cx, TR_Y, TR_Z), brass, "brass", THREE.DoubleSide);
    for (const x of [TR_X0, TR_X1]) B.add(new THREE.CircleGeometry(TR_R, 24, Math.PI, Math.PI).rotateY(Math.PI / 2).translate(x, TR_Y, TR_Z), brass, "brass", THREE.DoubleSide);
    for (const sd of [-1, 1]) B.add(rod3([cx + sd * 0.55, TR_Y - TR_R * 0.7, TR_Z], [cx + sd * 0.55, TR_Y - 0.2, HQ_FRONT + 0.01], 0.016, 8), "#5a5260", "chrome");
    B.add(new THREE.TorusGeometry(TR_R, 0.014, 8, 32, Math.PI).rotateZ(Math.PI).rotateY(Math.PI / 2).translate(TR_X0 + 0.02, TR_Y, TR_Z), "#a8742a", "brass");
    B.add(new THREE.TorusGeometry(TR_R, 0.014, 8, 32, Math.PI).rotateZ(Math.PI).rotateY(Math.PI / 2).translate(TR_X1 - 0.02, TR_Y, TR_Z), "#a8742a", "brass");
    // ---- the big STRESS sign over the shelf (wood backing + stand-offs) ----
    const sw = 1.6, shh = sw * (SIGN_H / SIGN_W), sx = SHELF_L[0], sy = SH_Y + 0.76, sz = HQ_FRONT + 0.34;
    B.add(rbox(sw + 0.06, shh + 0.06, 0.04, 0.015, 2).translate(sx, sy, sz - 0.02), woodDk, "gloss");
    for (const d of [-1, 1]) B.add(rod3([sx + d * (sw / 2 - 0.1), sy, HQ_FRONT], [sx + d * (sw / 2 - 0.1), sy, sz - 0.04], 0.02, 8), "#5a5260", "chrome");
    B.build(R);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(sw, shh), tmat(stressSignTex(), "matte", 0.5)); sign.position.set(sx, sy, sz + 0.001); sign.receiveShadow = true; R.add(sign);
    // ---- the bottles: a lathe (brown glass), a cork, a curved label; pivot = the front-bottom edge ----
    const prof = [[0, 0], [BOT_R - 0.01, 0], [BOT_R, 0.015], [BOT_R, 0.27], [BOT_R - 0.015, 0.33], [0.055, 0.385], [0.042, 0.4], [0.042, 0.44], [0.052, 0.45], [0.052, 0.47], [0, 0.47]].map(([r, y]) => new THREE.Vector2(r, y));
    const lt = stressLabelTex();
    BOT_X.forEach((x, k) => {
      // yaw group at the pivot (the bottom edge on the tip side) -> the tip group (rotation.x) -> the bottle (turned back so its
      // label faces the room at rest)
      const yaw = BOT_YAW[k], d = [Math.sin(yaw), Math.cos(yaw)];
      const yg = new THREE.Group(); yg.position.set(x + d[0] * BOT_R, SH_Y, BOT_Z + d[1] * BOT_R); yg.rotation.y = yaw; R.add(yg);
      const tipG = new THREE.Group(); yg.add(tipG);
      const piv = new THREE.Group(); piv.position.z = 0; tipG.add(piv);
      const body = new THREE.Group(); body.position.z = -BOT_R; body.rotation.y = -yaw; piv.add(body);
      const mouth = new THREE.Object3D(); mouth.position.set(0, BOT_H, 0); body.add(mouth); this.mouths.push(mouth);
      const Bb = new Batch(0.36);
      Bb.add(new THREE.LatheGeometry(prof, 36), k % 2 ? "#7a3e22" : "#8a4a2a", "gloss");
      Bb.add(cylY(0.038, 0.06, 0, BOT_H + 0.02, 0, 16, 0.044), "#d8b070", "matte");
      Bb.add(sph(0.03, -0.055, 0.3, 0.085, 0.5, 1.4, 0.4, 10), "#f0c8a0", "gloss");
      Bb.build(body);
      const lab = new THREE.Mesh(new THREE.CylinderGeometry(BOT_R + 0.003, BOT_R + 0.003, 0.18, 24, 1, true, -0.9, 1.8).translate(0, 0.15, 0), tmat(lt, "matte", 0.45));
      lab.castShadow = true; body.add(lab);
      this.bottles.push(tipG);
      // its stream: a unit column hanging from the mouth (scaled per frame), the hormone shader
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1, 1, 16, 1, true).translate(0, -0.5, 0), flowMat(this.SY));
      st.visible = false; R.add(st); this.streams.push(st);
      // QA A4: a dark ink hull round the stream (back faces of a fatter column): the pour reads as a drawn shape
      const hu = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1, 1, 16, 1, true).translate(0, -0.5, 0), new THREE.MeshBasicMaterial({ color: "#3a1206", side: THREE.BackSide, toneMapped: false, fog: false }));
      hu.visible = false; R.add(hu); this.hulls.push(hu);
    });
    // the trough's fill (a glowing surface rising in the half-pipe)
    this.fillM = new THREE.Mesh(new THREE.PlaneGeometry(tl - 0.03, 1).rotateX(-Math.PI / 2), flowMat(this.SU)); this.fillM.position.set(cx, TR_Y - TR_R * 0.6, TR_Z); R.add(this.fillM);
    // ---- the pipe: glass tube + copper couplings + brackets; the hormone inside (a front on hqAt.flow) ----
    const path = roundPath([[cx, TR_Y - TR_R + 0.01, TR_Z], [cx, PIPE_K[0][1] - 0.04, TR_Z], [cx, PIPE_K[0][1] - 0.04, PIPE_K[0][2]], PIPE_K[1], PIPE_K[2]], 0.16);
    const L = path.getLength(); this.FU.uLen.value = L;
    R.add(glassMesh(new THREE.TubeGeometry(path, 420, 0.062, 16, false), "#e8f4ff", 0.16, 0.6));
    const liq = new THREE.Mesh(new THREE.TubeGeometry(path, 420, 0.045, 12, false), flowMat(this.FU)); R.add(liq);
    const Bp = new Batch(0.32);
    const nC = Math.floor(L / 0.5);
    for (let i = 1; i < nC; i++) {
      const u = i / nC, p = path.getPointAt(u), tg = path.getTangentAt(u);
      Bp.add(new THREE.CylinderGeometry(0.075, 0.075, 0.06, 20).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg)).translate(p.x, p.y, p.z), "#c87a4a", "brass");
      if (p.z < HQ_FRONT + 0.4 && i % 2 === 0) Bp.add(rod3([p.x, p.y, p.z - 0.07], [p.x, p.y, HQ_FRONT + 0.005], 0.016, 8), "#5a5260", "chrome");
    }
    Bp.build(R);
    // the exit plate under the pipe's end (far screen-left, high)
    const ep = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.3), tmat(exitPlateTex(), "matte", 0.45)); ep.position.set(PIPE_K[2][0] + 0.55, PIPE_K[2][1] - 0.32, HQ_FRONT + 0.012); R.add(ep);
    this.root.traverse((o) => { o.frustumCulled = false; });
    for (const s of [...this.streams, ...this.hulls]) { s.castShadow = false; s.layers.set(NOINK); }
  }
  update(id: number, t: number, f: number) {
    const H = hqAt(id, t);
    this.FU.uFront.value = inHq(id) ? H.flow * 1.0001 : 0; this.FU.uT.value = t; this.SU.uT.value = t; this.SY.uT.value = t;
    BOT_X.forEach((_x, k) => { this.bottles[k].rotation.x = tipAt(id, k, f); });
    this.root.updateMatrixWorld(true);
    BOT_X.forEach((_x, k) => {
      const s = streamAt(id, k, f), st = this.streams[k];
      const hu = this.hulls[k];
      st.visible = hu.visible = s > 0.01;
      if (st.visible) {
        const m = this.root.worldToLocal(this.mouths[k].getWorldPosition(this.tmp));
        const len = Math.max(0.02, m.y - (TR_Y - 0.02)); st.position.set(m.x, m.y + 0.01, m.z); st.scale.set(0.07 * s, len, 0.07 * s);
        hu.position.set(m.x, m.y + 0.012, m.z); hu.scale.set(0.088 * s, len + 0.004, 0.088 * s);
      }
    });
    const fill = inHq(id) ? smooth((f - 291) / 14) : 0;
    this.fillM.visible = fill > 0.01; this.fillM.scale.z = TR_R * 1.5 * (0.4 + 0.6 * fill); this.fillM.position.y = TR_Y - TR_R * 0.75 + TR_R * 0.6 * fill;
    void FPS; void TAU;
  }
}
