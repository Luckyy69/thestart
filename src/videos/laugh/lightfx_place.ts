// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Glows, Pool) + a small loop-safe MOTE field. Rules: every glow / haze is FEATHERED (no hard shaft lines); the blooms
// are DEPTH-TESTED billboards (a head, a card, the cloud or a hill simply hides them: never a veil, never a dark disc: every layer only ADDS
// light); nothing in the watermark corner (cornerK); the wide sun haze eases off under the hook band 0-75 + the loop tail (hookW).
// TIME: shots 1 + 4 are in THE LOOP: their drift runs on LOOP-SAFE phases (cyc / loopT: equal at 0 and 805).
//   ParkFx  "golden": THE SUN's bloom (a hot core + a warm halo + a wide gold haze round sets_park's disc), golden motes drifting over the
//           lawn behind the friends, soft warm pools on the blanket + in front of the bench.
//           "shade": the bloom shrinks to a soft gold glow round THE CLOUD's rim (sunAt.glow), the pools fade, a few cool motes; the WARM
//           FLOOD back at 664-682.
// LEAD PLACEHOLDER: agent a BUILDS + tunes (the cloud-rim glow, the shade wash, the warm flood).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { PARK, LOOP_N, BLANKET_C, BENCH_C, PK_SUN_BEARING, PK_DISC_EL, cycSin, cyc, smooth, sunAt } from "./story";
import { SUN_DIST } from "./sets_park";
import { Glows, Pool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => V(PARK[0] + x, PARK[1] + y, PARK[2] + z);
/** the park's loop-safe drift clock: one slow sine per loop (equal at 0 and 805) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
export const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-62), out by 75; back up over the loop tail 775-805 (805 == 0) */
export const hookW = (f: number) => (f < 62 ? 1 : f < 76 ? 1 - smooth((f - 62) / 13) : f >= 775 ? smooth((f - 775) / 30) : 0);
/** unit WORLD direction toward THE SUN DISC (sets_park's bearing + elevation) */
const sunDirW = () => { const b = (PK_SUN_BEARING * Math.PI) / 180, e = (PK_DISC_EL * Math.PI) / 180; return V(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}

// ---------------------------------------------------------------- a small MOTE field (golden specks drifting in a box)
const mrng = (seed: number) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
/** n round additive specks seeded in a world box (c +- hw); each drifts on whole-cycle sines of a phase the caller passes (loop-safe when
 *  the phase is cyc()-based), twinkles softly, fades near the lens + far away; only ever ADDS light (never a dark speck). */
class MoteField {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, c: THREE.Vector3, hw: THREE.Vector3, n: number, seed: number, size = 0.011) {
    const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry();
    g.index = q.index; g.setAttribute("position", q.getAttribute("position"));
    const r = mrng(seed), Pp = new Float32Array(n * 3), D = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      Pp.set([c.x + (r() * 2 - 1) * hw.x, c.y + (r() * 2 - 1) * hw.y, c.z + (r() * 2 - 1) * hw.z], i * 3);
      D.set([r(), size * (0.6 + 0.8 * r() * r()), 1 + Math.floor(r() * 3), r()], i * 4);
    }
    g.setAttribute("iP", new THREE.InstancedBufferAttribute(Pp, 3)); g.setAttribute("iS", new THREE.InstancedBufferAttribute(D, 4));
    g.instanceCount = n;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: 0 }, uPh: { value: 0 } },
      vertexShader: /* glsl */ `attribute vec3 iP; attribute vec4 iS; uniform vec3 uC; uniform float uK; uniform float uPh; varying vec3 vC; varying vec2 vQ;
        void main(){
          float a = 6.2832 * (uPh * iS.z + iS.x), b = 6.2832 * (uPh * (iS.z + 1.0) + iS.w);
          vec3 p = iP + vec3(sin(a) * 0.12 + sin(b) * 0.05, sin(b) * 0.09, cos(a) * 0.1);
          float tw = 0.6 + 0.4 * sin(6.2832 * (uPh * (2.0 + iS.z) + iS.x * 3.0));
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          float dist = length(cameraPosition - p);
          vec3 w = p + (right * position.x + up * position.y) * iS.y * max(1.0, dist * 0.3);
          vQ = position.xy * 2.0; vC = uC * uK * tw * smoothstep(0.8, 1.6, dist) * (1.0 - smoothstep(9.0, 14.0, dist));
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
      fragmentShader: `varying vec3 vC; varying vec2 vQ; void main(){ float a = exp(-dot(vQ, vQ) * 3.5) * (1.0 - smoothstep(0.8, 1.0, dot(vQ, vQ))); gl_FragColor = vec4(vC * a, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; parent.add(this.mesh);
  }
  look(col: THREE.Color, k: number, ph: number) {
    (this.mat.uniforms.uC.value as THREE.Vector3).set(col.r, col.g, col.b); this.mat.uniforms.uK.value = k; this.mat.uniforms.uPh.value = ph;
    this.mesh.visible = k > 0.003;
  }
}

// ============================================================================ THE PARK
/** the sun bloom's three layers: [angular radius deg, colour, strength] */
const SUN_BLOOM: [number, string, number][] = [[3.2, "#fff0c0", 0.55], [8, "#ffc070", 0.32], [20, "#ffb060", 0.16]];
export class ParkFx extends Base {
  private sunGlow: Glows; private motes: MoteField;
  private blanketPool = new Pool(this.root); private benchPool = new Pool(this.root);
  constructor() {
    super();
    this.sunGlow = new Glows(this.root, SUN_BLOOM.map(() => ({ p: V(0, 0, -SUN_DIST), s: 1, bias: 0 })), 0.5, true);
    // golden motes over the lawn between the bench and the blanket + round the friends (behind their cards: depth-tested)
    this.motes = new MoteField(this.root, WP(0.3, 1.35, -1.6), V(2.6, 1.0, 1.2), 70, 7);
  }
  update(_id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    // THE SUN's bloom rides sets_park's disc (depth-tested: the hills hide it); dimmed under THE CLOUD (sunAt.glow)
    const glow = sunAt(t).glow, cp = cam.getWorldPosition(new THREE.Vector3()), sp = cp.clone().addScaledVector(sunDirW(), SUN_DIST);
    const ck = 1 - cornerK(cam, sp, 0.2), hk = 1 - 0.45 * hookW(f);
    SUN_BLOOM.forEach(([deg, col, k], i) => {
      this.sunGlow.pos(i, sp, 2 * SUN_DIST * Math.tan((deg * Math.PI) / 180));
      this.sunGlow.col(i, C(col), k * Math.max(K.halo, 0.25) * glow * ck * (i === 2 ? hk : 1));
    });
    this.sunGlow.commit(true);
    // motes (loop-safe phase: 5 slow drifts per loop): warm gold in "golden", fewer + paler in "shade"
    this.motes.look(C(K.sun > 0.5 ? "#ffd890" : "#e8ecff"), 0.55 * K.motes, cyc(f, 1 / 5));
    // soft warm pools on the blanket + in front of the bench (golden only)
    this.blanketPool.set(WP(BLANKET_C[0], 0.012, BLANKET_C[2]), 1.6, 1.1, C("#ffc070"), 0.1 * K.pools);
    this.benchPool.set(WP(BENCH_C[0], 0.006, BENCH_C[2] + 1.4), 3.0, 2.0, C("#ffb878"), 0.09 * K.sun * (0.92 + 0.08 * Math.sin(loopT(f))));
  }
}
