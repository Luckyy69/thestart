// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts. Rules: every glow / haze is FEATHERED (no hard shaft lines); the sun blooms are DEPTH-TESTED billboards placed far
// out on the sun's line, so anything nearer (a head, the test hand, a sign, a trunk) simply hides them: never a veil over a face / sign,
// never a dark disc (layers only ADD light). Haze volumes carry tight guards round faces, the test hand, the signs + the cord's face.
// TIME: the park (in the loop) drifts on a LOOP-SAFE clock (parkT: one slow sine per loop, equal at 0 and 984); jungle + garage (not in
// the loop, hard cuts both sides) run on t.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { PARK, JUNGLE, GARAGE, LOOP_N, cycSin, clamp01, smooth, HEDGE_Z, GAR_BACK_Z, DOOR_X, DOOR_W, DOOR_H, GAR_X0, GAR_X1, GAR_CEIL, GAR_FRONT_Z, SIGN_L } from "./story";
import { doorAt } from "./body";
import { headAt, wristAt, signAt, tagAt } from "./cast";
import { Shaft, Motes, Glows, Pool } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";
import { ParkShell } from "./sets_park";
import { BULB_L } from "./sets_garage";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => V(PARK[0] + x, PARK[1] + y, PARK[2] + z);
const WJ = (x: number, y: number, z: number) => V(JUNGLE[0] + x, JUNGLE[1] + y, JUNGLE[2] + z);
const WG = (x: number, y: number, z: number) => V(GARAGE[0] + x, GARAGE[1] + y, GARAGE[2] + z);
/** the park's loop-safe drift clock: one slow sine per loop (equal at 0 and 984) */
export const parkT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
const V3T = (v: [number, number, number] | null): THREE.Vector3 | null => (v ? V(v[0], v[1], v[2]) : null);

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
/** a sun bloom: a hot core + a wide warm halo on the sun's line, far out (depth-tested: everything nearer hides it) */
const SUN_D = 320;
const placeSun = (g: Glows, i: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, coreDeg: number, haloDeg: number) => {
  const p = cam.position.clone().addScaledVector(sun, SUN_D);
  g.pos(i, p, 2 * SUN_D * Math.tan(THREE.MathUtils.degToRad(coreDeg))); g.pos(i + 1, p, 2 * SUN_D * Math.tan(THREE.MathUtils.degToRad(haloDeg)));
};

// ============================================================================ THE PARK
/** THE PARK (1, 2, 5, 6): the low sun's bloom (core + halo, behind everything), the lamp globes' halos, pollen MOTES drifting in the
 *  backlight over the hedge + the path behind BEAN (never in front of him: the box ends at the hedge's front face). */
export class ParkFx extends Base {
  private sh = new Shaft(this.root, 12); private motes: Motes; private glows: Glows; private nL: number;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.sh, 260, 17, 1.1);
    const lamps = ParkShell.LAMPS;
    this.nL = lamps.length;
    this.glows = new Glows(this.root, [{ p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }, ...lamps.flatMap((p) => [{ p, s: 0.32, bias: 0.18 }, { p, s: 0.95, bias: 0.1 }])], 0.5, true);
  }
  update(id: number, _t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const T = parkT(f), g = this.glows;
    placeSun(g, 0, cam, sun, 1.6, 7.5);
    // (C6follow) the sign is held high on the sun's side: the halo dims when the sign sits near the sun's line
    const sg = V3T(signAt(id, _t));
    let dim = 1;
    if (sg) { const a = sg.clone().sub(cam.position).normalize().angleTo(sun); dim = 0.45 + 0.55 * smooth((a - 0.08) / 0.2); }
    g.col(0, C("#fff2d0"), 0.9 * K.sunGlow * dim); g.col(1, C("#ffb060"), 0.3 * K.sunGlow * dim);
    for (let i = 0; i < this.nL; i++) { g.col(2 + i * 2, C("#fff0c8"), 0.55); g.col(3 + i * 2, C("#ffc070"), 0.22); }
    g.commit(true);
    // the motes' box: entry face behind the hedge, travelling with the light toward the lens, ending at the hedge's front face
    const d = sun.clone().negate(), c = WP(0.5, 1.5, HEDGE_Z - 2.4);
    this.sh.windows(c, V(1, 0, 0), V(0, 1, 0), 14, 2.4, 1, 14, d, 2.4 / Math.max(0.3, d.z), 0.6);
    this.sh.room([PARK[0] - 40, 0.25, PARK[2] - 30], [PARK[0] + 40, 3.0, PARK[2] + HEDGE_Z + 0.25], [PARK[0], 0, PARK[2]]);
    this.sh.look(C("#ffd8a0"), 0, T);   // the haze itself stays OFF (the fog paints the park's haze): it only carries the motes
    this.motes.follow(this.sh); this.motes.look(C("#fff0c0"), K.motes * 1.4, T);
    void wristAt; void tagAt;
  }
}
// ============================================================================ THE JUNGLE
/** THE JUNGLE (3): the sun's bloom glinting between the trunks (depth-tested), one wide FEATHERED green-gold haze volume falling from the
 *  canopy gap (guarded round the ape's face), soft warm dapple pools on the floor, motes drifting in the haze. */
export class JungleFx extends Base {
  private haze = new Shaft(this.root, 20); private motes: Motes; private glows: Glows; private pools: Pool[] = [];
  constructor() {
    super();
    this.motes = new Motes(this.root, this.haze, 160, 23, 1.0);
    this.glows = new Glows(this.root, [{ p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }], 0.5, true);
    for (let i = 0; i < 5; i++) this.pools.push(new Pool(this.root));
  }
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows;
    placeSun(g, 0, cam, sun, 1.5, 6.5);
    g.col(0, C("#fff6d0"), 1.0 * K.sunGlow); g.col(1, C("#ffcf70"), 0.32 * K.sunGlow); g.commit(true);
    const ape = headAt(id, t, "ape"), d = sun.clone().negate();
    this.haze.cone(WJ(2.6, 7.5, -9.5), d, 11, 1.4, 3.2, 0.92);
    this.haze.room([JUNGLE[0] - 20, 0, JUNGLE[2] - 30], [JUNGLE[0] + 20, 12, JUNGLE[2] + 2.5], [JUNGLE[0], 0, JUNGLE[2]]);
    this.haze.shape([0.35, 0.95], 0.12, 0.12, 0.7);
    this.haze.guard([[ape[0], ape[1], ape[2], -0.42]]);
    this.haze.look(C("#f0f0a0"), K.haze * 0.5, t);
    this.motes.follow(this.haze); this.motes.look(C("#fff4c0"), K.motes * 1.2, t);
    const spots: [number, number, number, number][] = [[-0.9, -3.4, 0.8, 0.45], [1.6, -4.0, 0.7, 0.4], [0.2, -6.2, 1.1, 0.6], [-2.2, -1.8, 0.6, 0.35], [2.4, -1.2, 0.6, 0.3]];
    spots.forEach(([x, z, rx, rz], i) => this.pools[i].set(WJ(x, 0.03 + 0.002 * i, z), rx, rz, C("#ffe08a"), 0.16 * K.dapple));
  }
}
// ============================================================================ THE GARAGE
/** THE GARAGE (4): before THE TURN the warm SLIT under the closed roller door (a thin glowing line + a soft warm spill on the floor) and the
 *  hanging bulb's halo + its floor pool; THE TURN (door rising 586-604, look ramp 586-606): the sun's bloom in the opening (depth-tested:
 *  only seen where the door has gone), a FEATHERED warm haze slab pouring in through the open part of the doorway (its height follows the
 *  door, never ahead of it; guarded: faces, the SPARE PARTS sign, the cord's face), a long warm pool on the floor toward the lens, motes. */
export class GarageFx extends Base {
  private flood = new Shaft(this.root, 22); private motes: Motes; private glows: Glows; private spill = new Pool(this.root); private bulbPool = new Pool(this.root); private floorPool = new Pool(this.root);
  private slit: THREE.Mesh; private slitMat: THREE.ShaderMaterial;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.flood, 220, 31, 1.0);
    const b = WG(BULB_L.x, BULB_L.y, BULB_L.z);
    this.glows = new Glows(this.root, [{ p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 }, { p: b, s: 0.3, bias: 0.12 }, { p: b.clone().add(V(0, -0.08, 0)), s: 1.3, bias: 0.05 }], 0.5, true);
    // THE SLIT: a thin soft-edged glowing line on the door plane at the floor (feathered ends + top edge)
    this.slitMat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(1, 0.7, 0.35) }, uK: { value: 0 } },
      vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vU; void main(){ float ex = smoothstep(0.0, 0.06, vU.x) * smoothstep(1.0, 0.94, vU.x); float ey = exp(-pow(vU.y * 4.0, 2.0)) + 0.25 * exp(-pow(vU.y * 1.6, 2.0)); gl_FragColor = vec4(uC * uK * ex * ey, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.slit = new THREE.Mesh(new THREE.PlaneGeometry(DOOR_W - 0.08, 0.16).translate(0, 0.08, 0), this.slitMat);
    this.slit.position.copy(WG(DOOR_X, 0, GAR_BACK_Z + 0.06)); this.slit.layers.set(NOINK); this.slit.renderOrder = 6; this.slit.frustumCulled = false; this.root.add(this.slit);
  }
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const D = doorAt(id, t), open = clamp01(D.open), hOpen = Math.max(0.001, Math.min(DOOR_H, D.bottom));
    const g = this.glows;
    placeSun(g, 0, cam, sun, 1.5, 7);
    g.col(0, C("#fff4d8"), 1.1 * Math.max(K.flood, 0.25 * K.slit)); g.col(1, C("#ffb860"), 0.4 * Math.max(K.flood, 0.25 * K.slit));
    g.col(2, C("#fff0c8"), 1.0); g.col(3, C("#ffc878"), 0.38 * (1 - 0.5 * K.flood));
    g.commit(true);
    // the slit (fades as the door lifts: by then the flood takes over)
    (this.slitMat.uniforms.uK as { value: number }).value = 3.2 * K.slit * (1 - smooth(open / 0.08));
    this.slit.visible = K.slit > 0.01 && open < 0.1;
    this.spill.set(WG(DOOR_X, 0.008, GAR_BACK_Z + 0.45), DOOR_W * 0.55, 0.45, C("#ffb060"), 0.42 * K.slit * (1 - smooth(open / 0.1)));
    this.bulbPool.set(WG(BULB_L.x, 0.009, BULB_L.z + 0.1), 1.0, 0.9, C("#ffd8a0"), 0.1 * (1 - 0.6 * K.flood));
    // THE FLOOD: a feathered haze slab entering through the OPEN part of the doorway, travelling with the light
    const d = sun.clone().negate();
    this.flood.windows(WG(DOOR_X, hOpen / 2, GAR_BACK_Z - 0.05), V(1, 0, 0), V(0, 1, 0), DOOR_W - 0.1, hOpen, 1, DOOR_W, d, 7.5, 0.5);
    this.flood.room([GARAGE[0] + GAR_X0, 0, GARAGE[2] + GAR_BACK_Z - 0.2], [GARAGE[0] + GAR_X1, GAR_CEIL, GARAGE[2] + GAR_FRONT_Z], [GARAGE[0], 0, GARAGE[2]]);
    this.flood.shape([0.45, 1.0], 0.04, 0.22, 0.6);
    const ch = headAt(id, t, "chief"), nu = headAt(id, t, "nurse"), fr = headAt(id, t, "friend"), sgn = WG(SIGN_L[0], SIGN_L[1], SIGN_L[2]);
    this.flood.guard([[ch[0], ch[1], ch[2], -0.3], [nu[0], nu[1], nu[2], -0.3], [fr[0], fr[1], fr[2], -0.3], [sgn.x, sgn.y, sgn.z, -0.75]]);
    this.flood.look(C("#ffd090"), K.flood * open * 0.9, t);
    this.motes.follow(this.flood); this.motes.look(C("#fff0c8"), K.motes * open * 1.2, t);
    this.floorPool.set(WG(DOOR_X + 0.35, 0.01, GAR_BACK_Z + 2.6), 1.35, 2.6, C("#ffc070"), 0.26 * K.flood * open);
  }
}
