// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Glows, Pool) + a small loop-safe MOTE field. Rules: every glow / haze is FEATHERED (no hard shaft lines); the blooms
// are DEPTH-TESTED billboards (a head, a card or a wall simply hides them: never a veil, never a dark disc: every layer only ADDS light);
// nothing in the watermark corner (cornerK); the wide sun haze eases off under the hook band 0-75 + the loop tail (hookW).
// TIME: the road is in THE LOOP: its drift runs on LOOP-SAFE phases (cyc / loopT: equal at 0 and 739).
//   RoadFx    "golden": THE SUN's bloom over the far hills (a hot core + a warm halo on sunDiscPt(); dimmed by THE CLOUD (cloudAt.k)), a warm
//             horizon haze over the fields, golden motes riding with the car. "cloud": THE HEADLIGHTS' two warm round glows (headlightPt,
//             headlightsAt: click ON 241, OFF at home 516) + soft long warm pools on the road ahead, a cool lilac haze, a few pale motes.
// Built by agent a: the sun bloom sits on the painted disc (sets_tbsky) and dims under THE CLOUD (its gold lining is the sets card).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { LOOP_N, cycSin, cyc, smooth, dusk, sunDiscPt, cloudAt, headlightsAt, headlightPt, carAt, fwdOf, carW } from "./story";
import { Glows, Pool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
/** the road's loop-safe drift clock: one slow sine per loop (equal at 0 and 739) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
export const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-61), out by 75; back up over the loop tail 709-739 (739 == 0) */
export const hookW = (f: number) => (f < 61 ? 1 : f < 75 ? 1 - smooth((f - 61) / 14) : f >= 709 ? smooth((f - 709) / 30) : 0);

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}

// ---------------------------------------------------------------- a small MOTE field (golden specks drifting in a box)
const mrng = (seed: number) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
/** n round additive specks seeded in a world box (c +- hw); each drifts on whole-cycle sines of a phase the caller passes (loop-safe when
 *  the phase is cyc()-based), twinkles softly, fades near the lens + far away; only ever ADDS light (never a dark speck). */
export class MoteField {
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

/** a soft additive HORIZON HAZE band (a vertical plane in front of the ridge): strongest just above the sea line + toward the sun,
 *  feathered top + bottom + sides (never a hard edge); veils the ridge foot + the far sea */
class HorizonHaze {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, z: number, y0: number, h: number, w: number) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Color() }, uK: { value: 0 }, uSx: { value: 0 } },
      vertexShader: `varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; uniform float uSx; varying vec3 vW; varying vec2 vUv;
        void main(){
          float v = vUv.y, a = exp(-pow((v - 0.22) / 0.2, 2.0)) * smoothstep(0.0, 0.08, v);
          float side = 0.45 + 0.55 * exp(-pow((vW.x - uSx) / 160.0, 2.0));
          a *= side * smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x);
          gl_FragColor = vec4(uC * a * uK, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), this.mat);
    this.mesh.position.set(0, y0 + h / 2, z); this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; parent.add(this.mesh);
  }
  look(col: THREE.Color, k: number, sx: number) { (this.mat.uniforms.uC.value as THREE.Color).copy(col); this.mat.uniforms.uK.value = k; this.mat.uniforms.uSx.value = sx; this.mesh.visible = k > 0.003; }
}
// ============================================================================ THE ROAD
export class RoadFx extends Base {
  private glows: Glows; private lampPools = [new Pool(this.root), new Pool(this.root)]; private motes: MoteField; private haze: HorizonHaze;
  private mg = new THREE.Group();
  constructor() {
    super();
    const s = V(...sunDiscPt());
    this.glows = new Glows(this.root, [
      { p: s.clone(), s: 40, bias: 0 }, { p: s.clone(), s: 130, bias: 0 },   // 0, 1 THE SUN (core bloom + halo)
      { p: V(0, 0, 0), s: 0.55, bias: 0.12 }, { p: V(0, 0, 0), s: 0.55, bias: 0.12 }, // 2, 3 THE HEADLIGHTS (follow headlightPt)
    ], 0.5, true);
    // motes ride with the car (the group follows carAt each frame)
    this.root.add(this.mg);
    this.motes = new MoteField(this.mg, V(0, 1.4, 1.5), V(3.0, 1.0, 3.0), 50, 11, 0.01);
    // the horizon haze: a feathered band far out toward the west, facing the farm
    this.haze = new HorizonHaze(this.root, 0, -4, 40, 1400);
    const b = Math.atan2(s.z, s.x);
    this.haze.mesh.position.set(Math.cos(b) * 380, 16, Math.sin(b) * 380); this.haze.mesh.lookAt(0, 16, 0);
  }
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const t = f / 30, sp = V(...sunDiscPt()), ck = 1 - cornerK(cam, sp, 0.15), D = dusk(t), up = 1 - 0.85 * cloudAt(t).k;
    this.glows.col(0, C("#ffe8b0"), 0.55 * up * ck); this.glows.col(1, C("#ffa864"), 0.3 * K.halo * (0.25 + 0.75 * up) * ck * (1 - 0.35 * hookW(f)));
    const hl = headlightsAt(t), c = carAt(t), fw = fwdOf(c.yaw);
    for (let i = 0; i < 2; i++) {
      const lp = V(...headlightPt(t, i));
      this.glows.pos(2 + i, lp); this.glows.col(2 + i, C("#fff0b0"), 1.0 * hl * (1 - cornerK(cam, lp, 0.05)));
      // a soft long warm pool on the road ahead of each lamp
      const q = carW(t, [i ? 0.5 : -0.5, 0, 4.2]);
      this.lampPools[i].set(V(q[0], 0.03, q[2]), 0.9, 3.2, C("#ffd890"), 0.22 * Math.min(1.2, hl));
      this.lampPools[i].mesh.rotation.z = Math.atan2(fw[0], fw[2]);
    }
    this.glows.commit(true);
    this.haze.look(C("#ffc890").lerp(C("#a8a0f0"), D), 0.42 * (1 - D) + 0.22 * D, 0);
    // motes (loop-safe phase): warm gold in "golden", pale under the cloud; they ride with the car
    this.mg.position.set(c.p[0], c.p[1], c.p[2]); this.mg.rotation.y = c.yaw;
    this.motes.look(C(K.lamps > 0.5 ? "#ffe8c8" : "#ffd890"), 0.5 * K.motes * (0.92 + 0.08 * Math.sin(loopT(f))), cyc(f, 1 / 5));
  }
}
