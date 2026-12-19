// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Glows, Pool) + a small loop-safe MOTE field. Rules: every glow / haze is FEATHERED (no hard shaft lines); the blooms
// are DEPTH-TESTED billboards (a head, a card or a wall simply hides them: never a veil, never a dark disc: every layer only ADDS light);
// nothing in the watermark corner (cornerK); the wide sun haze eases off under the hook band 0-75 + the loop tail (hookW).
// TIME: the cafe is in THE LOOP: its drift runs on LOOP-SAFE phases (cyc / loopT: equal at 0 and 779).
//   CafeFx  "golden": the big window's SUN bloom (a hot core + a warm halo), a soft warm floor pool where the window light lands (toward the
//           lens), golden motes in the window light. "dusk": THE GLOBE LAMPS' warm blooms + soft warm pools on the table + the floor under
//           them, the sun bloom dimmed + reddened, a soft cool blue window glow, a few pale motes.
// LEAD PLACEHOLDER: agent a BUILDS + tunes every layer.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { CAFE, LOOP_N, BEAN_SEAT, TABLE_C, TABLE_Y, cycSin, cyc, smooth, lampsAt, dusk } from "./story";
import { cafeSunLocal, cafeLampLocal } from "./sets_cafe";
import { CAFED } from "./sets_layout";
import { Glows, Pool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WL = (x: number, y: number, z: number) => V(CAFE[0] + x, CAFE[1] + y, CAFE[2] + z);
/** the cafe's loop-safe drift clock: one slow sine per loop (equal at 0 and 779) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
export const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-62), out by 75; back up over the loop tail 749-779 (779 == 0) */
export const hookW = (f: number) => (f < 62 ? 1 : f < 76 ? 1 - smooth((f - 62) / 13) : f >= 749 ? smooth((f - 749) / 30) : 0);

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

// ============================================================================ THE CAFE
export class CafeFx extends Base {
  private glows: Glows; private sunPool = new Pool(this.root); private lampPools: Pool[] = []; private tablePool = new Pool(this.root); private motes: MoteField;
  constructor() {
    super();
    const s = cafeSunLocal();
    this.glows = new Glows(this.root, [
      { p: WL(s.x, s.y, s.z), s: 0.4, bias: 0 }, { p: WL(s.x, s.y, s.z), s: 1.8, bias: 0 },     // 0, 1 the window's sun (core + halo)
      // 2-4 THE GLOBE LAMPS: a soft bloom round each globe
      ...[0, 1, 2].map((i) => { const l = cafeLampLocal(i); return { p: WL(l.x, l.y, l.z), s: 0.55, bias: 0.2 }; }),
      // 5 the window's soft HAZE (warm gold at golden hour, cool blue at dusk): a wide feathered bloom on the glass, behind everyone
      { p: WL(CAFED.win[0], CAFED.win[1] - 0.1, CAFED.backZ - 0.05), s: 2.6, bias: 0 },
      // 6-8 THE GLOBE LAMPS' wide soft room glow (dusk only)
      ...[0, 1, 2].map((i) => { const l = cafeLampLocal(i); return { p: WL(l.x, l.y - 0.05, l.z), s: 1.5, bias: 0.3 }; }),
    ], 0.5, true);
    for (let i = 0; i < 3; i++) this.lampPools.push(new Pool(this.root));
    // golden motes in the window light between the window and the lens (round the table)
    this.motes = new MoteField(this.root, WL(-0.2, 1.5, -0.6), V(2.2, 0.9, 1.5), 60, 7, 0.01);
  }
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const t = f / 30, s = cafeSunLocal(), sp = WL(s.x, s.y, s.z), ck = 1 - cornerK(cam, sp, 0.15), dk = 1 - 0.5 * dusk(t);
    this.glows.col(0, C("#ffe0a0"), 0.45 * Math.max(K.halo, 0.3) * ck * dk); this.glows.col(1, C("#ffa864"), 0.42 * K.halo * ck * dk * (1 - 0.4 * hookW(f)));
    const wk = 1 - cornerK(cam, WL(CAFED.win[0], CAFED.win[1], CAFED.backZ), 0.3), D = dusk(t);
    this.glows.col(5, C("#ffb870").lerp(C("#7a8ae8"), D), (0.16 * K.haze * (1 - D) + 0.1 * D) * wk * (1 - 0.5 * hookW(f)));
    const Lm = lampsAt(t);
    for (let i = 0; i < 3; i++) {
      const l = cafeLampLocal(i), lk = (1 - cornerK(cam, WL(l.x, l.y, l.z), 0.2)) * Lm.k * (0.94 + 0.06 * Lm.hum);
      this.glows.col(2 + i, C("#ffe0a8"), 0.8 * lk);
      this.glows.col(6 + i, C("#ffb060"), 0.16 * lk * K.lamps);
      this.lampPools[i].set(WL(l.x, 0.006, l.z + 0.4), 1.7, 1.5, C("#ffc070"), 0.22 * K.lamps * Lm.k);
    }
    this.glows.commit(true);
    // the window light lands on the floor toward the lens (golden); a warm lamp pool on the table top (dusk): feathered, never a hard patch
    this.sunPool.set(WL(BEAN_SEAT[0] + 0.4, 0.005, 1.2), 2.6, 1.8, C("#ffc080"), 0.13 * K.pools * (0.92 + 0.08 * Math.sin(loopT(f))));
    this.tablePool.set(WL(TABLE_C[0], TABLE_Y + 0.004, TABLE_C[2]), 1.0, 1.0, C("#ffd090"), 0.2 * K.lamps * Lm.k);
    // motes (loop-safe phase: 5 slow drifts per loop): warm gold in "golden", pale in "dusk"
    this.motes.look(C(K.lamps > 0.5 ? "#ffe8c8" : "#ffd890"), 0.5 * K.motes, cyc(f, 1 / 5));
    void CAFED;
  }
}
