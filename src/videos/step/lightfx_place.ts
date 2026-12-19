// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Glows, Pool) + a small loop-safe MOTE field. Rules: every glow / haze is FEATHERED (no hard shaft lines); the blooms
// are DEPTH-TESTED billboards (a head, a card or a wall simply hides them: never a veil, never a dark disc: every layer only ADDS light);
// nothing in the watermark corner (cornerK); the wide sun haze eases off under the hook band 0-75 + the loop tail (hookW).
// TIME: the stairway is in THE LOOP: its drift runs on LOOP-SAFE phases (cyc / loopT: equal at 0 and 648).
//   StairsFx  "golden": THE SUN's bloom over the ridge (a hot core + a warm halo that FOLLOW sunDiscPt(t): they sink + fade behind the crest
//             at the turn 286-300 and climb back 620-638), a warm sea haze, long soft warm pools where the low sun lands on the steps + the
//             landing (up toward the lens), golden motes. "dusk": every LANTERN's warm round bloom (lanternOn: popping on one by one 293-309),
//             soft warm pools under them (the house wall + the steps), a cool blue sea haze, a few pale motes.
// LEAD PLACEHOLDER (the lemon street layers re-pointed to the stairway): agent a BUILDS + tunes every layer.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { STAIRS, LOOP_N, BEAN_TOP, LANTERN_N, cycSin, cyc, smooth, lanternOn, lanternPt, lanternsAt, dusk, sunDiscPt, sunDipAt } from "./story";
import { STAIRSD } from "./sets_layout";
import { Glows, Pool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WL = (x: number, y: number, z: number) => V(STAIRS[0] + x, STAIRS[1] + y, STAIRS[2] + z);
/** the stairway's loop-safe drift clock: one slow sine per loop (equal at 0 and 648) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
export const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-61), out by 75; back up over the loop tail 618-648 (648 == 0) */
export const hookW = (f: number) => (f < 61 ? 1 : f < 75 ? 1 - smooth((f - 61) / 14) : f >= 618 ? smooth((f - 618) / 30) : 0);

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

const NG = 3;
// ============================================================================ THE STAIRWAY
export class StairsFx extends Base {
  private glows: Glows; private sunPool = new Pool(this.root); private wallPool = new Pool(this.root); private motes: MoteField;
  constructor() {
    super();
    const s = V(...sunDiscPt(0));
    this.glows = new Glows(this.root, [
      { p: s.clone(), s: 16, bias: 0 }, { p: s.clone(), s: 60, bias: 0 },                        // 0, 1 THE SUN (core + halo: follow sunDiscPt(t))
      { p: WL(0, -2, STAIRSD.endZ * 0.5), s: 30, bias: 0 },                                        // 2 the warm sea haze
      ...Array.from({ length: LANTERN_N }, (_, i) => ({ p: V(...lanternPt(i)), s: 0.7, bias: 0.15 })), // NG.. the lanterns
    ], 0.5, true);
    this.motes = new MoteField(this.root, WL(0.2, 1.3, 0.2), V(2.0, 0.9, 1.8), 50, 11, 0.01);
  }
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const t = f / 30, sp = V(...sunDiscPt(t)), ck = 1 - cornerK(cam, sp, 0.15), D = dusk(t), up = 1 - sunDipAt(t).k;
    this.glows.pos(0, sp); this.glows.pos(1, sp);
    this.glows.col(0, C("#ffe0a0"), 0.5 * up * ck); this.glows.col(1, C("#ffa864"), 0.3 * K.halo * (0.3 + 0.7 * up) * ck * (1 - 0.4 * hookW(f)));
    this.glows.col(2, C("#ffb870").lerp(C("#7a8ae8"), D), (0.08 * K.haze * (1 - D) + 0.05 * D) * (1 - 0.5 * hookW(f)));
    const Lt = lanternsAt(t);
    for (let i = 0; i < LANTERN_N; i++) { const lp = V(...lanternPt(i)); this.glows.col(NG + i, C("#ffc060"), 1.1 * lanternOn(t, i) * (0.94 + 0.06 * Lt.flicker) * (1 - cornerK(cam, lp, 0.05))); }
    this.glows.commit(true);
    // the low sun lands on the landing up toward the lens (golden); a warm wash under the near lanterns (dusk): feathered, never a hard patch
    this.sunPool.set(WL(BEAN_TOP[0] + 0.3, 0.005, 1.2), 2.6, 2.4, C("#ffc080"), 0.13 * K.pools * up * (0.92 + 0.08 * Math.sin(loopT(f))));
    this.wallPool.set(WL(STAIRSD.houseX + 0.9, 0.006, 0.9), 1.4, 2.4, C("#ffd090"), 0.18 * K.lanterns * Lt.k);
    // motes (loop-safe phase: 5 slow drifts per loop): warm gold in "golden", pale in "dusk"
    this.motes.look(C(K.lanterns > 0.5 ? "#ffe8c8" : "#ffd890"), 0.5 * K.motes, cyc(f, 1 / 5));
  }
}
