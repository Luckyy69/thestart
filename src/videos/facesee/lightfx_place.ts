// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Glows, Pool) + a small loop-safe MOTE field. Rules: every glow / haze is FEATHERED (no hard shaft lines); the blooms
// are DEPTH-TESTED billboards (a head or a card simply hides them: never a veil, never a dark disc: every layer only ADDS light);
// nothing in the watermark corner (cornerK); the sun halo eases off under the hook band 0-75 + the loop tail (hookW).
// TIME: the kitchen is in THE LOOP: its drift runs on LOOP-SAFE phases (cyc / loopT: equal at 0 and 669).
//   KitchenFx "sunrise": THE SUN's bloom (a hot core + a warm halo on sunDiscPt, seen through the round window), a soft warm glow filling the
//          window, a long soft warm pool where the sun lands on the floor near BEAN, golden dust motes in the window light.
//          "lamp": the sun slips behind the house (sunDipAt 204-228): the core dims away; THE LAMP (lampAt.on 210-216): a warm bloom under the
//          dome + a warm round pool on the counter + floor. THE FACE FLASH (glowAt.flash) + THE GOLD GLOW (glowAt.gold): a camera-locked
//          additive edge glow (ov_fx draws the screen-side glow).
// LEAD PLACEHOLDER (the rainsmell layers re-pointed to the kitchen): agent a BUILDS + tunes every layer.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { KITCHEN, LOOP_N, WINDOW_C, WINDOW_R, LAMP_C, COUNTER_Y, COUNTER_Z1, cycSin, cyc, smooth, dusk, sunDipAt, lampAt, glowAt } from "./story";
import { sunNow, SunNow } from "./sets_layout";
import { Glows, Pool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WL = (x: number, y: number, z: number) => V(KITCHEN[0] + x, KITCHEN[1] + y, KITCHEN[2] + z);
const VV = (p: number[]) => V(p[0], p[1], p[2]);
/** the kitchen's loop-safe drift clock: one slow sine per loop (equal at 0 and 669) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
export const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-61), out by 75; back up over the loop tail 649-669 (669 == 0) */
export const hookW = (f: number) => (f < 61 ? 1 : f < 75 ? 1 - smooth((f - 61) / 14) : f >= 649 ? smooth((f - 649) / 20) : 0);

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

/** THE EDGE FLASH, world side (glowAt: THE FACE FLASH 283-296 + THE GOLD GLOW 544-560): a camera-locked ADDITIVE warm glow rising from the frame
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

// ============================================================================ THE KITCHEN
export class KitchenFx extends Base {
  private glows: Glows; private sunPool = new Pool(this.root); private lampPool = new Pool(this.root); private lampTop = new Pool(this.root);
  private motes: MoteField; private flash: EdgeFlash;
  private sn: SunNow = { p: new THREE.Vector3(), r: 0, a: 1, dir: new THREE.Vector3(), rad: 0 };
  constructor() {
    super();
    const o = V(0, 0, 0);
    this.glows = new Glows(this.root, [
      { p: o.clone(), s: 1, bias: 0 }, { p: o.clone(), s: 1, bias: 0 },               // 0, 1 THE SUN (a hot core bloom + a warm halo; behind the wall: only through the window)
      { p: WL(WINDOW_C[0], WINDOW_C[1], WINDOW_C[2] - 0.9), s: 2.2, bias: 0 },       // 2 the warm sky glow filling the round window
      { p: WL(LAMP_C[0], LAMP_C[1] - 0.02, LAMP_C[2]), s: 3.2, bias: 0.14 },         // 3 THE LAMP's bloom under the dome
      { p: WL(WINDOW_C[0], WINDOW_C[1] - 0.05, WINDOW_C[2] + 0.03), s: WINDOW_R * 5.2, bias: 0 }, // 4 the sunlit wall round the window (a soft warm wash)
      { p: WL(LAMP_C[0], LAMP_C[1] - 0.35, LAMP_C[2] + 0.2), s: 4.2, bias: 0 },       // 5 THE LAMP's soft room glow (cozy air under the dome)
    ], 0.5, true);
    this.motes = new MoteField(this.root, WL(-0.5, 1.4, -0.1), V(1.1, 0.6, 0.6), 44, 17, 0.008);
    this.flash = new EdgeFlash(this.root);
  }
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const t = f / 30, s = sunNow(t, cam.position, this.sn), sp = s.p, ck = 1 - cornerK(cam, sp, 0.15), D = dusk(t), dip = sunDipAt(t).k, Lm = lampAt(t).on;
    const sk = s.a * (1 - 0.6 * dip) * ck, br = 0.96 + 0.04 * Math.sin(loopT(f) * 2);
    this.glows.pos(0, sp, s.r * 8); this.glows.pos(1, sp, s.r * 26);
    this.glows.col(0, C("#fff0c8"), 0.6 * sk); this.glows.col(1, C("#ffb070"), 0.4 * K.halo * sk * (1 - 0.3 * hookW(f)));
    this.glows.col(2, C("#ffc890"), 0.14 * K.haze * (1 - D));
    this.glows.col(3, C("#ffd890"), 3.0 * Lm * br);
    this.glows.col(4, C("#ffbe80"), 0.1 * K.haze * (1 - D) * (1 - 0.5 * hookW(f)));
    this.glows.col(5, C("#ffc888"), 0.75 * Math.max(K.lamp, 0.85) * Lm * br);
    this.glows.commit(true);
    // the warm sun patch on the floor (where the window light lands) + THE LAMP's round pools on the counter + floor
    this.sunPool.set(WL(-0.1, 0.006, 1.9), 1.5, 1.1, C("#ffc080"), 0.1 * K.pools * (1 - dip) * (0.92 + 0.08 * Math.sin(loopT(f))));
    this.lampPool.set(WL(LAMP_C[0] + 0.15, 0.006, 0.6), 2.0, 1.5, C("#ffd890"), 0.65 * Math.max(K.lamp, 0.85) * Lm);
    this.lampTop.set(WL(LAMP_C[0], COUNTER_Y + 0.004, (LAMP_C[2] + COUNTER_Z1) / 2 - 0.1), 0.9, 0.38, C("#ffe0a0"), 0.7 * Math.max(K.lamp, 0.85) * Lm);
    const G = glowAt(t);
    this.flash.set(cam, G.gold > G.flash ? C("#ffcf5a") : C("#e8fff0"), 0.06 * Math.max(G.flash, G.gold));
    this.motes.look(C(D > 0.5 ? "#ffe8c0" : "#ffd890"), 0.5 * K.motes, cyc(f, 1 / 5));
  }
}
