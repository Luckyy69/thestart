// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Glows, Pool, WallWash) + a small loop-safe MOTE field. Rules: every glow / haze is FEATHERED (no hard shaft lines: the
// window light is a soft glow + soft pools, NEVER a beam); the blooms are DEPTH-TESTED billboards (a head, a card or a shelf simply hides
// them: never a veil, never a dark disc: every layer only ADDS light); nothing in the watermark corner (cornerK); the sun's halo eases off
// under the hook band 0-75 + the loop tail (hookW).
// TIME: the bookshop is in THE LOOP: its drift runs on LOOP-SAFE phases (cyc / loopT: equal at 0 and 697).
//   ShopFx  "golden": THE SUN's bloom in the window (a hot core + a warm halo that FOLLOW sunDiscPt(t): they sink + fade behind the roof crest
//           at the turn 375-392 and climb back 662-680), a warm window glow, long soft warm POOLS where the low sun lands (the rug, the
//           armchair's arm, the boards toward the lens), golden DUST MOTES drifting in the window light. "dusk": every LAMP's warm round bloom
//           (lampOn: the reading lamp ON 379, the pendants 383 / 387), soft warm pools under them (the low bookcase top + the wall behind the
//           reading lamp, the rug under the pendants), a cool blue window glow, a few pale motes.
// LEAD PLACEHOLDER (the step stairway layers re-pointed to the bookshop): agent a BUILDS + tunes every layer.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { SHOP, LOOP_N, LAMP_N, RUG_C, cycSin, cyc, smooth, lampOn, lampPt, lampsAt, dusk, sunDiscPt, sunDipAt, windowPt } from "./story";
import { SHOPD } from "./sets_layout";
import { Glows, Pool, WallWash, ShadePool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WL = (x: number, y: number, z: number) => V(SHOP[0] + x, SHOP[1] + y, SHOP[2] + z);
/** the bookshop's loop-safe drift clock: one slow sine per loop (equal at 0 and 697) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
export const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-61), out by 75; back up over the loop tail 667-697 (697 == 0) */
export const hookW = (f: number) => (f < 61 ? 1 : f < 75 ? 1 - smooth((f - 61) / 14) : f >= 667 ? smooth((f - 667) / 30) : 0);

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

const NG = 3;
// ============================================================================ THE BOOKSHOP
export class ShopFx extends Base {
  private glows: Glows; private sunPool = new Pool(this.root); private floorPool = new Pool(this.root); private motes: MoteField;
  private lampPools: Pool[] = []; private lampWash: WallWash; private winSpill: WallWash; private shade: ShadePool[] = [];
  constructor() {
    super();
    const s = V(...sunDiscPt(0)), w = V(...windowPt()), H = SHOPD;
    this.glows = new Glows(this.root, [
      { p: s.clone(), s: 9, bias: 0 }, { p: s.clone(), s: 22, bias: 0 },                            // 0, 1 THE SUN (core bloom + halo: follow sunDiscPt(t))
      { p: w.clone().add(V(0, 0.05, 0.05)), s: 2.0, bias: 0 },                                      // 2 the window glow (warm -> cool blue at dusk)
      ...Array.from({ length: LAMP_N }, (_, i) => ({ p: V(...lampPt(i)).add(i === 0 ? V(0, -0.12, 0.12) : V(0, 0, 0)), s: i === 0 ? 0.75 : 0.6, bias: 0.12 })),     // NG.. the lamps (QA B2: the reading lamp's under its rim)
    ], 0.5, true);
    // the motes drift in the window light between the window and the armchair (a box over the rug)
    this.motes = new MoteField(this.root, WL(0.1, 1.6, -0.6), V(1.2, 0.9, 1.4), 60, 17, 0.008);
    for (let i = 0; i < LAMP_N; i++) this.lampPools.push(new Pool(this.root));
    const L0 = lampPt(0);
    this.lampWash = new WallWash(this.root, V(L0[0], L0[1] + 0.2, SHOP[2] + H.backZ + 0.01), V(1, 0, 0), V(0, 1, 0), 0.05, 0.05, 0.6, 0.008);
    // the soft window SPILL on the wall round the arched opening (feathered outward: never on the glass, never a shaft)
    const wh = H.winTop - H.winSill;
    this.winSpill = new WallWash(this.root, WL(H.winX, H.winSill + wh / 2, H.backZ + 0.012), V(1, 0, 0), V(0, 1, 0), H.winW + 0.3, wh + 0.1, 0.55, 0.004);
    // cool BLUE SHADE pooled in the shelf corners (multiply: only cools / darkens, soft-edged)
    for (let i = 0; i < 2; i++) this.shade.push(new ShadePool(this.root));
  }
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const H = SHOPD, t = f / 30, sp = V(...sunDiscPt(t)), ck = 1 - cornerK(cam, sp, 0.15), D = dusk(t), up = 1 - sunDipAt(t).k;
    this.glows.pos(0, sp); this.glows.pos(1, sp);
    this.glows.col(0, C("#ffe8b0"), 0.5 * up * ck); this.glows.col(1, C("#ffa864"), 0.24 * K.halo * (0.25 + 0.75 * up) * ck * (1 - 0.35 * hookW(f)));
    this.glows.col(2, C("#ffc880").lerp(C("#7a8ae8"), D), 0.07 * K.haze * (1 - D) + 0.06 * D);
    const Lt = lampsAt(t);
    for (let i = 0; i < LAMP_N; i++) {
      // (QA B2) the reading lamp's bloom sits UNDER its shade rim, in front of the dome (its centre is inside the shade: depth-tested away)
      const lp = V(...lampPt(i)).add(i === 0 ? V(0, -0.12, 0.12) : V(0, 0, 0)), on = lampOn(t, i), fl = 0.94 + 0.06 * Lt.flicker;
      this.glows.col(NG + i, C(i === 0 ? "#ffd070" : "#ffb850"), 1.0 * on * fl * (1 - cornerK(cam, lp, 0.05)));
      // a soft warm pool below each lamp (the reading lamp: on the low bookcase top; the pendants: on the rug / floor)
      const py = i === 0 ? H.lowH + 0.006 : 0.006;
      this.lampPools[i].set(V(lp.x, SHOP[1] + py, lp.z), i === 0 ? 0.55 : 1.1, i === 0 ? 0.4 : 0.8, C("#ffb870"), 0.22 * Math.min(1.2, on) * fl);
    }
    this.lampWash.look(C("#ffb060"), 0.45 * Math.min(1.3, lampOn(t, 0)));
    this.glows.commit(true);
    // the window spill: warm gold while the sun is up, a faint cool blue at dusk
    this.winSpill.look(C("#ffc078").lerp(C("#8a9af0"), D), 0.16 * K.pools * (0.4 + 0.6 * up) * (1 - D) + 0.07 * D);
    // the low sun lands on the floor in front of the window + the rug, long toward the lens (golden): feathered, never a hard patch
    const br = 0.92 + 0.08 * Math.sin(loopT(f));
    this.floorPool.set(WL(H.winX + 0.05, 0.004, H.backZ + 1.1), 0.95, 1.5, C("#ffc884"), 0.16 * K.pools * up * br);
    this.sunPool.set(WL(RUG_C[0] + 0.1, 0.006, RUG_C[2] - 0.1), 1.3, 2.2, C("#ffc080"), 0.1 * K.pools * up * br);
    // the blue shade in the shelf corners (stronger golden, softer at dusk when the lamps fill the room)
    const sk = 0.22 * (1 - 0.5 * D);
    this.shade[0].set(WL(H.leftX + 0.5, 0.003, H.backZ + 0.9), 0.9, 1.5, C("#8a90c8"), sk);
    this.shade[1].set(WL(H.rightX - 0.2, 0.003, H.backZ + 0.9), 0.8, 1.3, C("#8a90c8"), sk * 0.8);
    // motes (loop-safe phase: one slow drift per loop): warm gold in "golden", pale in "dusk"
    this.motes.look(C(K.lamps > 0.5 ? "#ffe8c8" : "#ffd890"), 0.6 * K.motes, cyc(f, 1 / LOOP_N));
  }
}
