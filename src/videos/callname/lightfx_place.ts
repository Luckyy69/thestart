// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Glows, Pool) + a small loop-safe MOTE field. Rules: every glow / haze is FEATHERED (no hard shaft lines); the blooms
// are DEPTH-TESTED billboards (a head, a card or the kiosk simply hides them: never a veil, never a dark disc: every layer only ADDS light);
// nothing in the watermark corner (cornerK); the wide sun haze eases off under the hook band 0-75 + the loop tail (hookW).
// TIME: the boardwalk is in THE LOOP: its drift runs on LOOP-SAFE phases (cyc / loopT: equal at 0 and 797).
//   BeachFx  "golden": THE SUN's bloom over the sea (a hot core + a warm halo that FOLLOW sunDiscPt(t): they sink + squash onto the horizon at
//           the turn 394-412 and rise back 768-788), THE SUN'S round REFLECTION on the water (sunReflectPt: swells at the touch), a warm
//           horizon haze, a long soft warm pool where the low sun lands on the planks round BEAN, golden motes / spray sparkles. "dusk":
//           every LANTERN's warm round bloom (lanternOn: a quick chain 394-407), soft warm pools on the planks under the awning, a soft
//           peach-lilac horizon haze, a few pale motes. THE SNAP FLASH (glowAt.flash 330-342) + THE GOLD GLOW (glowAt.gold 640-662: the name
//           gets through): a camera-locked additive edge glow (warm white / gold; ov_fx draws the screen-side edge glows).
// LEAD PLACEHOLDER (the happytears yard layers re-pointed to the boardwalk): agent a BUILDS + tunes every layer.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { BEACH, LOOP_N, BEAN_SPOT, LANTERN_N, SEA_Z, cycSin, cyc, smooth, lanternOn, lanternPt, lanternsAt, dusk, sunDiscPt, sunReflectPt, sunDipAt, glowAt } from "./story";
import { BEACHD } from "./sets_layout";
import { Glows, Pool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WL = (x: number, y: number, z: number) => V(BEACH[0] + x, BEACH[1] + y, BEACH[2] + z);
const VV = (p: number[]) => V(p[0], p[1], p[2]);
/** the boardwalk's loop-safe drift clock: one slow sine per loop (equal at 0 and 797) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
export const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-61), out by 75; back up over the loop tail 767-797 (797 == 0) */
export const hookW = (f: number) => (f < 61 ? 1 : f < 75 ? 1 - smooth((f - 61) / 14) : f >= 767 ? smooth((f - 767) / 30) : 0);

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
/** THE EDGE FLASH, world side (glowAt: the too-big flash 396-414 + THE BONK 577-588): a camera-locked ADDITIVE warm glow rising from the frame edges (the
 *  centre untouched). It only ever ADDS light: the frame never darkens, never goes black (ov_fx draws the blue vignette on top). */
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

const NG = 3;
// ============================================================================ THE BOARDWALK
export class BeachFx extends Base {
  private glows: Glows; private sunPool = new Pool(this.root); private refl = new Pool(this.root); private motes: MoteField;
  private lanternPools: Pool[] = [];
  private haze: HorizonHaze; private flash: EdgeFlash;
  constructor() {
    super();
    const s = VV(sunDiscPt(0));
    this.glows = new Glows(this.root, [
      { p: s.clone(), s: 22, bias: 0 }, { p: s.clone(), s: 75, bias: 0 },                          // 0, 1 THE SUN (core bloom + halo: follow sunDiscPt(t))
      { p: WL(0, 1, SEA_Z - 40), s: 46, bias: 0 },                                                   // 2 the warm haze over the horizon
      ...Array.from({ length: LANTERN_N }, (_, i) => ({ p: VV(lanternPt(i)), s: 0.45, bias: 0.1 })), // NG.. the lanterns
    ], 0.5, true);
    this.motes = new MoteField(this.root, WL(0.3, 1.2, 0.0), V(2.4, 0.9, 1.8), 50, 11, 0.01);
    for (let i = 0; i < LANTERN_N; i++) this.lanternPools.push(new Pool(this.root));
    this.haze = new HorizonHaze(this.root, BEACH[2] - 120, BEACH[1] - 1, 26, 1400);
    this.flash = new EdgeFlash(this.root);
  }
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const t = f / 30, sp = VV(sunDiscPt(t)), ck = 1 - cornerK(cam, sp, 0.15), D = dusk(t), dip = sunDipAt(t).k, up = 1 - 0.6 * dip;
    this.glows.pos(0, sp); this.glows.pos(1, sp);
    this.glows.col(0, C("#ffe8b0"), 0.55 * up * ck); this.glows.col(1, C("#ffa864"), 0.32 * K.halo * (0.4 + 0.6 * up) * ck * (1 - 0.35 * hookW(f)));
    this.glows.col(2, C("#ffb870").lerp(C("#b08ae8"), D), (0.07 * K.haze * (1 - D) + 0.04 * D) * (1 - 0.5 * hookW(f)));
    const Lt = lanternsAt(t);
    for (let i = 0; i < LANTERN_N; i++) {
      const lp = VV(lanternPt(i)), on = lanternOn(t, i), tw = 0.94 + 0.06 * Lt.twinkle;
      this.glows.col(NG + i, C("#ffc060"), 1.4 * on * tw * (1 - cornerK(cam, lp, 0.05)));
      // a soft warm pool on the planks below each lantern (popping with it)
      this.lanternPools[i].set(V(lp.x, BEACH[1] + BEACHD.boardY + 0.006, lp.z + 0.2), 0.6, 0.4, C("#ffb870"), 0.24 * Math.min(1.2, on) * tw);
    }
    this.glows.commit(true);
    // the low sun lands on the planks round BEAN (golden): feathered, never a hard patch
    this.sunPool.set(WL(BEAN_SPOT[0] + 0.3, 0.005, BEAN_SPOT[2] - 0.3), 2.6, 0.85, C("#ffc080"), 0.13 * K.pools * (1 - dip) * (0.92 + 0.08 * Math.sin(loopT(f))));
    // THE SUN'S round reflection on the sea (swells as the disc touches the water)
    this.refl.set(VV(sunReflectPt(t)), 6 + 16 * dip, 2.5 + 5 * dip, C("#ffc070"), (0.12 + 0.18 * dip) * K.sun + 0.35 * dip);
    // the horizon haze: warm gold by day (toward the sun), a soft peach-lilac at dusk
    this.haze.look(C("#ffc890").lerp(C("#d0a0f0"), D), 0.28 * (1 - D) + 0.15 * D, sp.x);
    // THE SNAP FLASH (warm white) + THE GOLD GLOW (gold): from the frame edges (adds light only)
    const G = glowAt(t);
    this.flash.set(cam, G.gold > G.flash ? C("#ffcf5a") : C("#fff0d8"), 0.06 * Math.max(G.flash, G.gold));
    // motes (loop-safe phase: 5 slow drifts per loop): warm gold in "golden", pale in "dusk"
    this.motes.look(C(K.lanterns > 0.5 ? "#ffe8c8" : "#ffd890"), 0.5 * K.motes, cyc(f, 1 / 5));
  }
}
