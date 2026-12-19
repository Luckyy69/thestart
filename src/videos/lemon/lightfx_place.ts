// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Glows, Pool) + a small loop-safe MOTE field. Rules: every glow / haze is FEATHERED (no hard shaft lines); the blooms
// are DEPTH-TESTED billboards (a head, a card or a wall simply hides them: never a veil, never a dark disc: every layer only ADDS light);
// nothing in the watermark corner (cornerK); the wide sun haze eases off under the hook band 0-72 + the loop tail (hookW).
// TIME: the market is in THE LOOP: its drift runs on LOOP-SAFE phases (cyc / loopT: equal at 0 and 659).
//   MarketFx  "golden": THE SUN's bloom at the far end of the street (a hot core + a warm halo), a warm haze down the street, long soft warm
//             pools where the low sun lands on the cobbles (toward the lens), golden motes. "dusk": every STRING-LIGHT bulb's warm bloom (bulbOn:
//             popping on along each string 359-365), soft warm pools under the stall lights (the stall top + the cobbles), the sun bloom dimmed +
//             reddened, a cool blue haze down the street, a few pale motes.
// LEAD PLACEHOLDER (the eyetwitch cafe layers re-pointed to the street): agent a BUILDS + tunes every layer.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { MARKET, LOOP_N, BEAN_SEAT, STALL_C, STALL_H, STALL_D, LIGHT_ROWS, BULB_N, STALL_LIGHTS, cycSin, cyc, smooth, lightsAt, bulbOn, bulbPt, dusk, sunDiscPt } from "./story";
import { MARKETD, bulbNearK } from "./sets_layout";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WL = (x: number, y: number, z: number) => V(MARKET[0] + x, MARKET[1] + y, MARKET[2] + z);
/** the market's loop-safe drift clock: one slow sine per loop (equal at 0 and 659) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
export const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-58), out by 72; back up over the loop tail 629-659 (659 == 0) */
export const hookW = (f: number) => (f < 58 ? 1 : f < 72 ? 1 - smooth((f - 58) / 13) : f >= 629 ? smooth((f - 629) / 30) : 0);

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

/** every bulb: [row, u] (the glow list order after the 3 sun / haze glows) */
const BULBS: [number, number][] = LIGHT_ROWS.flatMap((_, i) => Array.from({ length: BULB_N }, (_2, j) => [i, (j + 0.5) / BULB_N] as [number, number]));
const NB = 3;
/** the long shadow streaks: [x, z (the caster), width, length toward the lens] (local) */
const STREAKS: [number, number, number, number][] = [
  [MARKETD.x0 + 0.6, -3.4, 0.75, 6.5], [MARKETD.x0 + 0.6, -9.2, 0.75, 6.5], [MARKETD.x0 + 0.6, -15.1, 0.75, 6.5], [MARKETD.x1 - 0.6, -2.3, 0.75, 6.0],
  [MARKETD.x1 - 0.6, -9.3, 0.75, 6.5], [MARKETD.x0 + 0.5, -24, 1.2, 30],
];

// ============================================================================ THE MARKET STREET
export class MarketFx extends Base {
  private glows: Glows; private sunPool = new Pool(this.root); private stallPool = new Pool(this.root); private streetPool = new Pool(this.root); private motes: MoteField;
  constructor() {
    super();
    const s = V(...sunDiscPt());
    this.glows = new Glows(this.root, [
      { p: s.clone(), s: 2.4, bias: 0 }, { p: s.clone(), s: 9, bias: 0 },                         // 0, 1 THE SUN (core + halo)
      { p: WL(0, 1.6, MARKETD.endZ * 0.45), s: 9, bias: 0 },                                     // 2 the warm haze down the street
      ...BULBS.map(([i, u]) => { const b = bulbPt(i, u); return { p: V(b[0], b[1] - 0.069, b[2]), s: i === STALL_LIGHTS ? 0.3 : 0.4, bias: 0.12 }; }), // NB.. the bulbs
    ], 0.5, true);
    this.motes = new MoteField(this.root, WL(-0.2, 1.4, -0.8), V(2.4, 0.9, 1.8), 60, 7, 0.01);
    this.streaks = STREAKS.map(() => new ShadePool(this.root));
  }
  /** LONG soft blue shadows across the cobbles toward the lens (golden only): the planters' + the left row's low sun shadows, feathered */
  private streaks: ShadePool[];
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const t = f / 30, sp = V(...sunDiscPt()), ck = 1 - cornerK(cam, sp, 0.15), D = dusk(t), dk = 1 - 0.5 * D;
    this.glows.col(0, C("#ffe0a0"), 0.45 * Math.max(K.halo, 0.3) * ck * dk); this.glows.col(1, C("#ffa864"), 0.32 * K.halo * ck * dk * (1 - 0.4 * hookW(f)));
    this.glows.col(2, C("#ffb870").lerp(C("#7a8ae8"), D), (0.1 * K.haze * (1 - D) + 0.06 * D) * (1 - 0.5 * hookW(f)));
    const Lt = lightsAt(t);
    BULBS.forEach(([i, u], j) => {
      const b = bulbPt(i, u), bv = V(...b), on = bulbOn(t, u, i) * (0.94 + 0.06 * Lt.hum) * (1 - cornerK(cam, bv, 0.05)) * bulbNearK(cam.position, bv);
      this.glows.col(NB + j, C("#ffc060"), (i === STALL_LIGHTS ? 1.25 : 0.95) * on);
    });
    this.glows.commit(true);
    // the low sun lands on the cobbles toward the lens (golden); warm pools under THE STALL LIGHTS (dusk): feathered, never a hard patch
    this.sunPool.set(WL(BEAN_SEAT[0] + 0.4, 0.005, 1.4), 3.0, 2.2, C("#ffc080"), 0.13 * K.pools * (0.92 + 0.08 * Math.sin(loopT(f))));
    this.stallPool.set(WL(STALL_C[0], STALL_H + 0.004, STALL_C[2] - STALL_D / 2), 1.2, 0.5, C("#ffd090"), 0.2 * K.bulbs * Lt.k);
    this.streetPool.set(WL(0, 0.006, 0.6), 2.6, 2.0, C("#ffc070"), 0.16 * K.bulbs * Lt.k);
    STREAKS.forEach(([x, z, w, l], i) => this.streaks[i].set(WL(x, 0.007 + i * 0.0005, z + l / 2), w / 2, l / 2, C("#7a86d0"), 0.42 * K.pools));
    // motes (loop-safe phase: 5 slow drifts per loop): warm gold in "golden", pale in "dusk"
    this.motes.look(C(K.bulbs > 0.5 ? "#ffe8c8" : "#ffd890"), 0.5 * K.motes, cyc(f, 1 / 5));
    void STALL_LIGHTS;
  }
}
