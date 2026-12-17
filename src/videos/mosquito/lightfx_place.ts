// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Glows, Pool) + a small loop-safe MOTE field. Rules: every glow / haze is FEATHERED (no hard shaft lines); the blooms
// are DEPTH-TESTED billboards (a head, a card or a hill simply hides them: never a veil, never a dark disc: every layer only ADDS light);
// nothing in the watermark corner (cornerK); the wide sun haze eases off under the hook band 0-75 + the loop tail (hookW).
// TIME: the yard is in THE LOOP: its drift runs on LOOP-SAFE phases (cyc / loopT: equal at 0 and 854); the lab (hard cuts) runs on t.
//   YardFx  "golden": THE SUN's bloom (a hot core + a warm halo + a wide gold haze, riding sets_yard's disc down behind the hill 486-506 and
//           back up 820-846), golden motes drifting over the lawn behind the friends, a soft golden lawn pool toward the lens.
//           "dusk": each FESTOON BULB's soft warm glow as it clicks on (lanternAt.bulbs) + THE PAPER LANTERN's bigger glow + the porch lamp's,
//           warm POOLS of bulb light on the lawn under the festoon + on the blanket.
//   LabFx   the round window's sun bloom, the two sconces' soft globes, a soft warm floor pool where the window light lands, golden motes.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { YARD, LAB, LOOP_N, FEST_N, BLANKET_C, LANTERN_C, LANTERN_R, cycSin, cyc, smooth, lanternAt, sunAt } from "./story";
import { bulbsW, sunDirW, SUN_DIST } from "./sets_yard";
import { labSunLocal, labSconcesLocal } from "./sets_lab";
import { Glows, Pool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WY = (x: number, y: number, z: number) => V(YARD[0] + x, YARD[1] + y, YARD[2] + z);
const WL = (x: number, y: number, z: number) => V(LAB[0] + x, LAB[1] + y, LAB[2] + z);
/** the yard's loop-safe drift clock: one slow sine per loop (equal at 0 and 854) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
export const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-62), out by 75; back up over the loop tail 824-854 (854 == 0) */
export const hookW = (f: number) => (f < 62 ? 1 : f < 76 ? 1 - smooth((f - 62) / 13) : f >= 824 ? smooth((f - 824) / 30) : 0);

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

// ============================================================================ THE YARD
/** the sun bloom's three layers: [angular radius deg, colour, strength] */
const SUN_BLOOM: [number, string, number][] = [[3.2, "#fff0c0", 0.55], [8, "#ffc070", 0.32], [20, "#ffb060", 0.16]];
export class YardFx extends Base {
  private glows: Glows; private sunGlow: Glows; private motes: MoteField;
  private blanketPool = new Pool(this.root); private lawnPool = new Pool(this.root); private festPool = new Pool(this.root); private lanternPool = new Pool(this.root);
  private bw = bulbsW().map((p) => V(...p));
  constructor() {
    super();
    this.glows = new Glows(this.root, [
      ...this.bw.map((p) => ({ p, s: 0.55, bias: 0.06 })),                            // 0..FEST_N-1 the festoon bulbs
      { p: WY(...LANTERN_C), s: LANTERN_R * 7.5, bias: 0.12 },                        // FEST_N the paper lantern
      { p: WY(2.27, 2.05, -1.95), s: 0.75, bias: 0.12 },                              // FEST_N + 1 the porch lamp (sets_yard)
    ], 0.35, true);
    this.sunGlow = new Glows(this.root, SUN_BLOOM.map(() => ({ p: V(0, 0, -SUN_DIST), s: 1, bias: 0 })), 0.5, true);
    // golden motes over the lawn between the fence and the chairs + round the friends' sides (behind their cards: depth-tested)
    this.motes = new MoteField(this.root, WY(0, 1.35, -1.45), V(2.6, 1.0, 0.85), 70, 7);
  }
  update(_id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const L = lanternAt(t), g = this.glows, warm = C("#ffc070"), out = f >= 664;
    for (let i = 0; i < FEST_N; i++) {
      const k = Math.max(0, Math.min(1, L.bulbs - (out ? FEST_N - 1 - i : i)));
      g.col(i, warm, 0.6 * k * Math.max(K.bulbs, 0.45) * (1 - cornerK(cam, this.bw[i], 0.08)));
    }
    g.col(FEST_N, C("#ffb060"), 0.7 * L.lantern * (1 - cornerK(cam, WY(...LANTERN_C), 0.12)));
    g.col(FEST_N + 1, C("#ffd890"), 0.45 * L.hum);
    g.commit(true);
    // THE SUN's bloom rides the disc (sets_yard sunDirW): hidden by the hills as it dips (depth-tested), gone with the disc
    const up = sunAt(t).up, d = sunDirW(t), cp = cam.getWorldPosition(new THREE.Vector3()), sp = cp.clone().addScaledVector(d, SUN_DIST);
    const ck = 1 - cornerK(cam, sp, 0.2), hk = 1 - 0.45 * hookW(f);
    SUN_BLOOM.forEach(([deg, col, k], i) => {
      this.sunGlow.pos(i, sp, 2 * SUN_DIST * Math.tan((deg * Math.PI) / 180));
      this.sunGlow.col(i, C(col), k * K.halo * smooth(up * 4) * ck * (i === 2 ? hk : 1));
    });
    this.sunGlow.commit(up > 0.002);
    // golden motes (loop-safe phase: 5 slow drifts per loop) -> fewer + cooler at dusk
    this.motes.look(C(K.sun > 0.5 ? "#ffd890" : "#ffe0b0"), 0.55 * K.motes, cyc(f, 1 / 5));
    // warm bulb pools under the festoon + on the blanket + round the lantern (dusk), a soft golden pool across the lawn toward the lens (golden)
    this.festPool.set(WY(0.1, 0.008, -1.15), 2.8, 0.95, warm, 0.16 * K.pools * L.hum);
    this.lanternPool.set(WY(LANTERN_C[0], 0.009, LANTERN_C[2] + 0.2), 0.9, 0.7, C("#ffb060"), 0.2 * K.pools * L.lantern);
    this.blanketPool.set(WY(BLANKET_C[0], 0.012, BLANKET_C[2]), 1.6, 1.1, warm, 0.14 * K.pools * L.hum);
    this.lawnPool.set(WY(0, 0.005, 1.6), 3.4, 2.4, C("#ffb878"), 0.09 * K.sun * (0.92 + 0.08 * Math.sin(loopT(f))));
  }
}

// ============================================================================ THE LAB
export class LabFx extends Base {
  private glows: Glows; private pool = new Pool(this.root); private motes: MoteField;
  constructor() {
    super();
    const s = labSunLocal(), sc = labSconcesLocal();
    this.glows = new Glows(this.root, [
      { p: WL(s.x, s.y, s.z), s: 0.35, bias: 0 }, { p: WL(s.x, s.y, s.z), s: 1.2, bias: 0 },     // 0, 1 the window's sun (core + halo)
      ...sc.map((p) => ({ p: WL(p.x, p.y, p.z), s: 0.7, bias: 0.05 })),                         // 2, 3 the sconces
    ], 0.5, true);
    // golden motes in the window light between the cabinet and the lens (screen-right half)
    this.motes = new MoteField(this.root, WL(0.9, 1.6, -0.2), V(1.4, 0.9, 1.0), 40, 11, 0.009);
  }
  update(_id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const s = labSunLocal(), sp = WL(s.x, s.y, s.z), ck = 1 - cornerK(cam, sp, 0.15);
    this.glows.col(0, C("#fff2c8"), 0.6 * K.halo * ck); this.glows.col(1, C("#ffa864"), 0.3 * K.halo * ck);
    labSconcesLocal().forEach((p, i) => this.glows.col(2 + i, C("#ffd8a0"), 0.32 * (1 - cornerK(cam, WL(p.x, p.y, p.z), 0.1))));
    this.glows.commit(true);
    // the window light lands on the floor in front of the cabinet, toward the lens (soft, feathered: never a hard patch)
    this.pool.set(WL(-0.1, 0.005, 1.3), 1.5, 1.1, C("#ffc080"), 0.14 * K.pools);
    this.motes.look(C("#ffe0a8"), 0.45 * K.motes, t * 0.08);
  }
}
