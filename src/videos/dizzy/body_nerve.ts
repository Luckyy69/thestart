// OWNER: agent b (interior). THE NERVE CABLE: a fat braided, slightly glowing yellow "phone line" drawn straight from nerveAt (so
// the contract and the geometry cannot disagree), with bundle clips, a rubber grommet where it leaves the bulb, and a glowing
// signal bead + a travelling glow that race up it on the story's two nerve events. The loose end inside HQ (wall -> the EAR plug)
// is drawn by props_hq (a rope, so the plug can be pulled out in shot 5); this class draws everything up to HQ's right wall.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { V3 } from "./story";
import { nerveAt, NERVE_LEN, NERVE_WALL_S, signalAt } from "./body_geo";
import { Batch } from "./body_mat";
import { TAU } from "./body_kit";

export const NERVE_R = 0.13;
/** shared by the static cable and props_hq's loose end so the glow runs on through the wall */
export const NERVE_U = { uPulseS: { value: 0 }, uPulseK: { value: 0 }, uLen: { value: NERVE_LEN } };
const V = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);

export const nerveMat = (u: { uPulseS: { value: number }; uPulseK: { value: number } | { value: number }; uLen: { value: number } }) => {
  const m = new THREE.MeshPhongMaterial({ color: "#ffd24a", specular: new THREE.Color(0.8, 0.75, 0.5), shininess: 55, emissive: new THREE.Color("#7a4a08") });
  twoTone(m);
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 aSA; varying vec2 vSA;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vSA = aSA;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vSA; uniform float uPulseS; uniform float uPulseK; uniform float uLen;")
      .replace("#include <color_fragment>", `#include <color_fragment>
      {
        float L = uLen; float p1 = sin(vSA.x * L * 26.0 + vSA.y * 3.0), p2 = sin(vSA.x * L * 26.0 - vSA.y * 3.0);
        float wv = smoothstep(-0.25, 0.25, p1 * p2);
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(1.0, 0.82, 0.55), diffuseColor.rgb * vec3(1.06, 1.05, 0.9), wv);
        float strand = 0.5 + 0.5 * sin(vSA.x * L * 26.0 + vSA.y * 3.0);
        diffuseColor.rgb *= 0.88 + 0.16 * strand;
        float d = (vSA.x - uPulseS) * L;
        float glow = exp(-d * d / 0.5) + 0.45 * exp(-max(0.0, -d) / 1.4) * step(d, 0.0) * 0.8;
        totalEmissiveRadiance += vec3(1.0, 0.85, 0.35) * glow * uPulseK * 1.5;
      }`);
  };
  m.customProgramCacheKey = () => "dzNerve1";
  return m;
};
/** the swept tube along nerveAt s in [s0, s1] with the (s, angle) attributes the nerve shader reads */
export const nerveTube = (s0: number, s1: number, r: number, N: number, M = 14) => {
  const pos: number[] = [], sa: number[] = [], idx: number[] = [];
  const P: THREE.Vector3[] = []; for (let i = 0; i <= N; i++) P.push(V(nerveAt(s0 + (s1 - s0) * (i / N))));
  const up = new THREE.Vector3(0, 1, 0), alt = new THREE.Vector3(1, 0, 0), T = new THREE.Vector3(), R = new THREE.Vector3(), B = new THREE.Vector3();
  for (let i = 0; i <= N; i++) {
    T.copy(P[Math.min(N, i + 1)]).sub(P[Math.max(0, i - 1)]).normalize();
    R.crossVectors(T, Math.abs(T.y) > 0.95 ? alt : up).normalize(); B.crossVectors(R, T).normalize();
    for (let j = 0; j <= M; j++) { const th = (j / M) * TAU, c = Math.cos(th) * r, s = Math.sin(th) * r; pos.push(P[i].x + R.x * c + B.x * s, P[i].y + R.y * c + B.y * s, P[i].z + R.z * c + B.z * s); sa.push(s0 + (s1 - s0) * (i / N), th); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + 1, c = a + M + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aSA", new THREE.Float32BufferAttribute(sa, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};

export class Nerve {
  root = new THREE.Group();
  /** shared with the HQ loose end */
  u = NERVE_U;
  private bead: THREE.Mesh; private halo: THREE.Mesh;
  constructor() {
    const R = this.root, B = new Batch();
    const cable = new THREE.Mesh(nerveTube(0, NERVE_WALL_S, NERVE_R, 330), nerveMat(this.u)); cable.castShadow = true; cable.receiveShadow = true; cable.frustumCulled = false; R.add(cable);
    // bundle clips every ~1.4 m (a chrome band + two ears + a bolt), a grommet where it leaves the bulb
    const place = (s: number, rad: number, tube: number, hex: string, kind: "chrome" | "gloss" | "rubber" = "chrome") => {
      const p = V(nerveAt(s)), T = V(nerveAt(Math.min(1, s + 0.002))).sub(p).normalize(), alt = Math.abs(T.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const Rv = new THREE.Vector3().crossVectors(T, alt).normalize(), Bv = new THREE.Vector3().crossVectors(Rv, T).normalize();
      const tor = new THREE.TorusGeometry(rad, tube, 8, 20); tor.applyMatrix4(new THREE.Matrix4().makeBasis(Rv, Bv, T).setPosition(p)); B.add(tor, hex, kind);
      const ear = new THREE.BoxGeometry(0.05, 0.1, 0.07); ear.applyMatrix4(new THREE.Matrix4().makeBasis(Rv, Bv, T).setPosition(p.clone().addScaledVector(Rv, rad + 0.02))); B.add(ear, hex, kind);
    };
    const n = Math.floor((NERVE_LEN * NERVE_WALL_S) / 1.4);
    for (let k = 1; k <= n; k++) place((k * 1.4) / NERVE_LEN, NERVE_R + 0.03, 0.032, "#cfd6e0");
    place(0.045, NERVE_R + 0.07, 0.07, "#3a2a44", "rubber");
    B.build(R);
    // the signal bead (an emissive ball with a soft halo; NOINK)
    this.bead = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshBasicMaterial({ color: "#fff6c2", fog: false })); this.bead.layers.set(NOINK); R.add(this.bead);
    this.halo = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), new THREE.MeshBasicMaterial({ color: "#ffd24a", transparent: true, opacity: 0.35, depthWrite: false, fog: false })); this.halo.layers.set(NOINK); this.halo.renderOrder = 8; R.add(this.halo);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const S = signalAt(id, t);
    this.u.uPulseS.value = S.s; this.u.uPulseK.value = S.k;
    const on = S.k > 0.01 && S.s < NERVE_WALL_S + 0.02;
    this.bead.visible = this.halo.visible = on;
    if (on) { const p = nerveAt(S.s), k = 0.8 + 0.2 * Math.sin(t * 40); this.bead.position.set(...p); this.halo.position.set(...p); this.bead.scale.setScalar(S.k * k); this.halo.scale.setScalar(S.k * (0.9 + 0.2 * Math.sin(t * 23))); }
  }
}
