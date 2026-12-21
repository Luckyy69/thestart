// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Glows, Pool) + a small loop-safe MOTE field. Rules: every glow / haze is FEATHERED (no hard shaft lines); the blooms
// are DEPTH-TESTED billboards (a head or a card simply hides them: never a veil, never a dark disc: every layer only ADDS light);
// nothing in the watermark corner (cornerK); the wide sun haze eases off under the hook band 0-75 + the loop tail (hookW).
// TIME: the garden is in THE LOOP: its drift runs on LOOP-SAFE phases (cyc / loopT: equal at 0 and 804).
//   GardenFx "golden": THE SUN's bloom (a hot core + a warm halo on sunDiscPt), a warm haze over the valley, a long soft warm pool where the
//          low sun lands on the soil round BEAN, golden motes / pollen, a warm glow along THE STORM BANK's sun-side billows (stormAt.gold).
//          "rain": THE BANK (stormAt 270-284) swallows the disc (sunCoverAt.k): the core dims, a bright GOLD RIM glow sits where the hidden
//          sun lights the bank's edge (sunCoverAt.rim), a pale cool lavender haze, a few cool motes. THE SPLASH FLASH (glowAt.flash) + THE
//          GOLD GLOW (glowAt.gold): a camera-locked additive edge glow (ov_fx draws the screen-side glow).
// LEAD PLACEHOLDER (the slowtime park layers re-pointed to the garden): agent a BUILDS + tunes every layer.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { GARDEN, LOOP_N, BEAN_SPOT, VILLAGE_C, GREENHOUSE_C, SUN_EL, cycSin, cyc, smooth, dusk, sunDiscPt, stormSkyPt, stormAt, sunCoverAt, glowAt } from "./story";
import { Glows, Pool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WL = (x: number, y: number, z: number) => V(GARDEN[0] + x, GARDEN[1] + y, GARDEN[2] + z);
const VV = (p: number[]) => V(p[0], p[1], p[2]);
/** the garden's loop-safe drift clock: one slow sine per loop (equal at 0 and 804) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
export const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-61), out by 75; back up over the loop tail 774-804 (804 == 0) */
export const hookW = (f: number) => (f < 61 ? 1 : f < 75 ? 1 - smooth((f - 61) / 14) : f >= 774 ? smooth((f - 774) / 30) : 0);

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

/** a soft additive HORIZON HAZE band (a vertical plane in front of the hills): strongest just above the horizon + toward the sun,
 *  feathered top + bottom + sides (never a hard edge); veils the hill feet */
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
/** THE EDGE FLASH, world side (glowAt: THE SPLASH 473-486 + THE GOLD GLOW 634-652): a camera-locked ADDITIVE warm glow rising from the frame
 *  edges (the centre untouched). It only ever ADDS light: the frame never darkens, never goes black. */
class EdgeFlash {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Color() }, uK: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vUv;
        void main(){ vec2 q = (vUv - 0.5) * vec2(1.0, 1.25); float r = length(q) * 2.0; float a = smoothstep(0.45, 1.25, r);
          gl_FragColor = vec4(uC * a * uK, 1.0); }`,
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 60; parent.add(this.mesh);
  }
  set(cam: THREE.PerspectiveCamera, col: THREE.Color, k: number) {
    this.mesh.visible = k > 0.003;
    if (!this.mesh.visible) return;
    const d = Math.max(cam.near * 4, 0.2), hh = 2 * d * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), ww = hh * cam.aspect;
    const p = this.mesh.parent!, fw = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
    this.mesh.position.copy(cam.position).addScaledVector(fw, d).sub(p.getWorldPosition(new THREE.Vector3()));
    this.mesh.quaternion.copy(cam.quaternion); this.mesh.scale.set(ww * 1.02, hh * 1.02, 1);
    (this.mat.uniforms.uC.value as THREE.Color).copy(col); this.mat.uniforms.uK.value = k;
  }
}

// ============================================================================ THE GARDEN
export class GardenFx extends Base {
  private glows: Glows; private sunPool = new Pool(this.root); private motes: MoteField;
  private haze: HorizonHaze; private flash: EdgeFlash;
  constructor() {
    super();
    const s = VV(sunDiscPt(0));
    this.glows = new Glows(this.root, [
      { p: s.clone(), s: 22, bias: 0 }, { p: s.clone(), s: 75, bias: 0 },   // 0, 1 THE SUN (core bloom + halo)
      { p: WL(VILLAGE_C[0], 2, VILLAGE_C[2] - 10), s: 46, bias: 0 },        // 2 the warm haze over the valley
      { p: VV(stormSkyPt(stormAt(0).edge, SUN_EL)), s: 40, bias: -2 },     // 3 THE BANK's GOLD RIM (follows the leading edge at the sun)
      { p: WL(GREENHOUSE_C[0] - 0.75, 1.25, GREENHOUSE_C[2] + 0.9), s: 1.1, bias: 0.3 }, // 4 THE DOME's glint (golden)
    ], 0.5, true);
    this.motes = new MoteField(this.root, WL(0.3, 1.2, 0.5), V(2.4, 0.9, 1.8), 50, 11, 0.01);
    this.haze = new HorizonHaze(this.root, VILLAGE_C[2] - 4, VILLAGE_C[1] - 1, 26, 1400);
    this.flash = new EdgeFlash(this.root);
  }
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const t = f / 30, sp = VV(sunDiscPt(t)), ck = 1 - cornerK(cam, sp, 0.15), D = dusk(t), Sc = sunCoverAt(t), cov = Sc.k;
    this.glows.col(0, C("#fff0c0"), 0.55 * (1 - 0.8 * cov) * ck); this.glows.col(1, C("#ffb070"), 0.32 * K.halo * (1 - 0.6 * cov) * (1 - 0.35 * hookW(f)) * ck);
    this.glows.col(2, C("#ffc080").lerp(C("#c0c0f0"), D), (0.07 * K.haze * (1 - D) + 0.04 * D) * (1 - 0.5 * hookW(f)));
    const rp = VV(stormSkyPt(stormAt(t).edge, SUN_EL)); this.glows.pos(3, rp);
    this.glows.col(3, C("#ffe0a0"), 0.32 * Sc.rim * (1 - cornerK(cam, rp, 0.2)));
    this.glows.col(4, C("#fff2c8"), 0.5 * K.sun * (1 - cov) * (0.85 + 0.15 * Math.sin(loopT(f) * 2)));
    this.glows.commit(true);
    this.sunPool.set(WL(BEAN_SPOT[0] + 0.3, 0.005, BEAN_SPOT[2] - 0.3), 2.6, 0.85, C("#ffc080"), 0.13 * K.pools * (0.92 + 0.08 * Math.sin(loopT(f))));
    this.haze.look(C("#ffc890").lerp(C("#c8c4f0"), D), 0.24 * (1 - D) + 0.12 * D, sp.x);
    const G = glowAt(t);
    this.flash.set(cam, G.gold > G.flash ? C("#ffcf5a") : C("#fff0d8"), 0.06 * Math.max(G.flash, G.gold));
    this.motes.look(C(D > 0.5 ? "#e8eaff" : "#ffd890"), 0.5 * K.motes, cyc(f, 1 / 5));
  }
}
