// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts. Rules: every glow / haze is FEATHERED (no hard shaft lines); the sun blooms + the opening glows are DEPTH-TESTED
// billboards behind their openings, so the walls, the door leaf, a head or a sign simply hide them (never a veil, never a dark disc: every
// layer only ADDS light); the haze volumes keep every character standing in the light CLEAN (a soft-edged keep-out column: BEAN, the cat, the friend,
// the reporter, + the MUTE button + the bell) and fade softly round the FOLLOW sign, and fade out long before the lens.
// TIME: the living room is in THE LOOP: its drift runs on a LOOP-SAFE clock (homeT: one slow sine per loop, equal at 0 and 748); the HQ
// (hard cuts both sides) runs on t.
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import type { FK } from "./lightfx";
import {
  HOME, NOSE, LOOP_N, cycSin, clamp01, smooth, ROOM_X0, ROOM_X1, ROOM_BACK_Z, ROOM_FRONT_Z, ROOM_CEIL, WIN_C, WIN_W, WIN_H, DOOR_Z, DOOR_W, DOOR_H,
  LAMP_L, LAMP_H, CAT_L, beanSoles, friendSoles, HQ_X0, HQ_X1, HQ_BACK_Z, HQ_FRONT_Z, HQ_CEIL, NOSTRIL_C, NOSTRIL_W, NOSTRIL_H, DESK_H, HQ_LAMP_L, V3,
} from "./story";
import { doorAt, hqWindowAt, muteAt, bellAt } from "./body";
import { headAt, signAt } from "./cast";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WH = (x: number, y: number, z: number) => V(HOME[0] + x, HOME[1] + y, HOME[2] + z);
const WN = (x: number, y: number, z: number) => V(NOSE[0] + x, NOSE[1] + y, NOSE[2] + z);
const v3 = (a: V3) => V(a[0], a[1], a[2]);
/** the living room's loop-safe drift clock: one slow sine per loop (equal at 0 and 748) */
export const homeT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);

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
/** a lying pool's long axis along the (x, z) direction d */
const yawPool = (p: Pool, dx: number, dz: number) => { p.mesh.rotation.z = Math.atan2(-dx, -dz); };

// ============================================================================ THE LIVING ROOM
/** THE LIVING ROOM (1, 3, 4, 5).
 *  home (1, 5): the window's bloom (behind the opening: only seen through it) + the sun bloom when its line shows through the window, a
 *    FEATHERED golden haze slab travelling in through the window along the home sun (fades out by mid-room: never at the lens), motes in it,
 *    a long soft warm patch on the floor running from under the window toward the lens, the floor lamp's halo + floor pool + wall spill.
 *  hall (3 to 479): the warm SLIT under the closed front door + its spill on the boards, a faint halo on the frosted pane's room side.
 *  THE TURN (479-499) + flood (4): the doorway BLAZES (a glow behind the opening: only seen where the door has gone), the sun bloom in the
 *    opening, a feathered warm haze slab pouring in through the OPEN part of the doorway (width follows doorAt.ang, never ahead of the door),
 *    green-gold motes in it (the house smell made visible), a long warm pool on the boards from the door toward BEAN_L. */
export class HomeFx extends Base {
  private win = new Shaft(this.root, 18); private flood = new Shaft(this.root, 22);
  private wMotes: Motes; private fMotes: Motes; private glows: Glows;
  private winPool = new Pool(this.root); private lampPool = new Pool(this.root); private floodPool = new Pool(this.root); private spill = new Pool(this.root);
  private lampWash: WallWash; private slit: THREE.Mesh; private slitMat: THREE.ShaderMaterial;
  constructor() {
    super();
    this.wMotes = new Motes(this.root, this.win, 160, 41, 1.0);
    this.fMotes = new Motes(this.root, this.flood, 240, 43, 1.1);
    const lamp = WH(LAMP_L[0], LAMP_H, LAMP_L[2]);
    this.glows = new Glows(this.root, [
      { p: V(0, -99, 0), s: 1 }, { p: V(0, -99, 0), s: 1 },                                           // 0, 1 the sun bloom
      { p: WH(WIN_C[0], WIN_C[1] - 0.1, ROOM_BACK_Z - 0.6), s: 2.2 },                                 // 2 the window bloom (behind the opening)
      { p: lamp, s: 0.5, bias: 0.28 }, { p: lamp.clone().add(V(0, -0.05, 0)), s: 1.5, bias: 0.12 },  // 3, 4 the floor lamp
      { p: WH(ROOM_X0 - 3.2, DOOR_H * 0.55, DOOR_Z + 0.3), s: 6.0 },                                         // 5 the doorway blaze (behind the opening)
      { p: V(0, -99, 0), s: 0.9, bias: 0.12 },                                                          // 6 the frosted pane's room-side halo
    ], 0.5, true);
    this.lampWash = new WallWash(this.root, WH(LAMP_L[0], LAMP_H - 0.1, ROOM_BACK_Z), V(1, 0, 0), V(0, 1, 0), 0.02, 0.02, 0.75, 0.01);
    // THE SLIT: a thin soft-edged glowing line in the door plane at the floor (feathered ends + top edge), seen from the room
    this.slitMat = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new THREE.Vector3(1, 0.72, 0.38) }, uK: { value: 0 } },
      vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vU; void main(){ float ex = smoothstep(0.0, 0.08, vU.x) * smoothstep(1.0, 0.92, vU.x); float ey = exp(-pow(vU.y * 4.5, 2.0)) + 0.22 * exp(-pow(vU.y * 1.6, 2.0)); gl_FragColor = vec4(uC * uK * ex * ey, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.slit = new THREE.Mesh(new THREE.PlaneGeometry(DOOR_W - 0.06, 0.15).translate(0, 0.075, 0), this.slitMat);
    this.slit.position.copy(WH(ROOM_X0 + 0.04, 0, DOOR_Z)); this.slit.rotation.y = Math.PI / 2;
    this.slit.layers.set(NOINK); this.slit.renderOrder = 6; this.slit.frustumCulled = false; this.root.add(this.slit);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const T = homeT(f), g = this.glows;
    // the door: open (0..1) + how much of the opening the leaf has cleared for the beam (the sun comes in from the latch side)
    const D = doorAt(id, t), open = id === 4 ? 1 : clamp01(D.open), clear = id === 4 ? 1 : smooth(D.ang / 1.15);
    // ---- glows ----
    placeSun(g, 0, cam, sun, 1.4, 6.5);
    const sunK = Math.max(K.winGlow, K.flood * clear);
    g.col(0, C("#fff4d8"), 0.45 * sunK); g.col(1, C("#ffb860"), 0.34 * sunK);
    g.col(2, C("#ffd8a0"), 0.2 * K.winGlow);   // (cam pass) lower: the sun disc must read through the window
    g.col(3, C("#fff0c8"), 0.75 * K.lamp); g.col(4, C("#ffb868"), 0.3 * K.lamp);
    g.col(5, C("#ffd49a"), 1.1 * K.flood * clear);
    // the frosted pane halo (room side): the pane sits high on the leaf, mid-width (follows the swing; gone as it opens)
    {
      const h = v3(D.hinge), c = Math.cos(D.ang), s = Math.sin(D.ang), hz = -DOOR_W / 2, hx = 0.03;
      g.pos(6, V(h.x + hx * c - hz * s, HOME[1] + 1.72, h.z + hx * s + hz * c));
      g.col(6, C("#ffc888"), 0.22 * K.slit * (1 - smooth(open / 0.15)));
    }
    g.commit(true);
    // ---- the floor lamp's pool + wall spill ----
    this.lampPool.set(WH(LAMP_L[0] + 0.15, 0.009, LAMP_L[2] + 0.35), 0.95, 0.8, C("#ffc880"), 0.2 * K.lamp);
    this.lampWash.look(C("#ffc078"), 0.22 * K.lamp);
    // ---- THE WINDOW: the haze slab along the home sun + motes + the long floor patch ----
    {
      const d = v3(sunTravel("home"));
      this.win.windows(WH(WIN_C[0], WIN_C[1], ROOM_BACK_Z - 0.12), V(1, 0, 0), V(0, 1, 0), WIN_W, WIN_H, 1, WIN_W, d, 4.2, 0.55);
      this.win.room([HOME[0] + ROOM_X0, HOME[1] + 0.02, HOME[2] + ROOM_BACK_Z - 0.2], [HOME[0] + ROOM_X1, HOME[1] + ROOM_CEIL, HOME[2] + ROOM_FRONT_Z], [HOME[0], 0, HOME[2]]);
      this.win.shape([0.3, 0.85], 0.06, 0.2, 0.6);
      const b = headAt(id, t, "bean"), sg = signAt(id, t), cat = WH(CAT_L[0], CAT_L[1] + 0.12, CAT_L[2]);
      // characters standing in the light: their whole column (in front of + behind them) stays clean, with a soft edge (never a disc)
      const bs = beanSoles(id, t);
      this.win.cyl([[bs[0], bs[2], 0.46, b[1] + 0.32], [cat.x, cat.z, 0.36, cat.y + 0.3]]); this.win.front(1.2);
      this.win.guard(sg ? [[sg[0], sg[1], sg[2], 0.55]] : []);
      this.win.look(C("#ffd49a"), 0.55 * K.haze * K.winGlow, T);
      this.wMotes.follow(this.win); this.wMotes.look(C("#fff2c8"), 1.1 * K.motes * K.winGlow, T);
      this.winPool.set(WH(WIN_C[0] - 0.12, 0.01, -0.35), 0.62, 1.75, C("#ffc070"), 0.2 * K.winGlow);
      yawPool(this.winPool, d.x, d.z);
    }
    // ---- THE FRONT DOOR: the slit (closed) -> THE FLOOD (open) ----
    (this.slitMat.uniforms.uK as { value: number }).value = 3.0 * K.slit * (1 - smooth(open / 0.08));
    this.slit.visible = K.slit > 0.01 && open < 0.1;
    this.spill.set(WH(ROOM_X0 + 0.42, 0.008, DOOR_Z), 0.42, DOOR_W * 0.6, C("#ffb060"), 0.38 * K.slit * (1 - smooth(open / 0.1)));
    {
      const d = v3(sunTravel("door")), w = Math.max(0.02, DOOR_W * clear), zc = DOOR_Z - DOOR_W / 2 + w / 2;
      this.flood.windows(WH(ROOM_X0 - 0.1, DOOR_H / 2, zc), V(0, 0, 1), V(0, 1, 0), w - 0.06, DOOR_H, 1, w, d, 6.5, 0.5);
      this.flood.room([HOME[0] + ROOM_X0 - 0.3, HOME[1] + 0.02, HOME[2] + ROOM_BACK_Z], [HOME[0] + ROOM_X1, HOME[1] + ROOM_CEIL, HOME[2] + ROOM_FRONT_Z], [HOME[0], 0, HOME[2]]);
      this.flood.shape([0.45, 0.95], 0.04, 0.28, 0.55);
      const b = headAt(id, t, "bean"), fr = headAt(id, t, "friend"), cat = WH(CAT_L[0], CAT_L[1] + 0.12, CAT_L[2]);
      const bs = beanSoles(id, t), fs = friendSoles(id, t);
      this.flood.cyl([[bs[0], bs[2], 0.46, b[1] + 0.32], [fs[0], fs[2], 0.46, fr[1] + 0.34], [cat.x, cat.z, 0.36, cat.y + 0.3]]); this.flood.front(1.4);
      // (QA-B A5) the faces at the door stay CRISP: per-ray guards on both heads + the friend's daisy pot
      this.flood.guard(id === 3 ? [[fr[0], fr[1], fr[2], 0.3], [b[0], b[1], b[2], 0.26], [fs[0], fs[1] + 0.85, fs[2], 0.3]] : []);
      // (cam pass) no haze veil over the faces at the door: thinner while the friend is on the porch / BEAN by the jamb (479-526), full once inside
      const veil = id === 3 ? 0.18 + 0.42 * smooth((f - 530) / 24) : 1;
      this.flood.look(C("#ffd890"), 1.2 * K.flood * open * veil, T);
      this.fMotes.follow(this.flood); this.fMotes.look(C("#f2f0a0"), 1.3 * K.motes * open * K.flood, T);
      this.floodPool.set(WH(ROOM_X0 + 2.0, 0.011, DOOR_Z - 0.75), 0.55, 2.3, C("#ffc070"), 0.26 * K.flood * clear);
      yawPool(this.floodPool, d.x, d.z);
    }
  }
}
// ============================================================================ THE NOSE HQ
/** THE NOSE HQ (2): the nostril windows' soft halos on the cave wall + a feathered daylight haze pair pouring in through them (both follow
 *  body hqWindowAt.day smoothly: warm-white by day, dimmer + bluer at night; never a flicker), motes in it, the desk lamp's warm pool on the
 *  desk top. Guards: the reporter's face, the MUTE plate, the bell. */
export class NoseFx extends Base {
  private haze = new Shaft(this.root, 20); private motes: Motes; private glows: Glows; private deskPool = new Pool(this.root); private floorPool = new Pool(this.root);
  constructor() {
    super();
    this.motes = new Motes(this.root, this.haze, 150, 53, 0.9);
    this.glows = new Glows(this.root, NOSTRIL_C.map((c) => ({ p: WN(c[0], c[1], HQ_BACK_Z + 0.1), s: 1.55, bias: 0.05 })), 0.5, true);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const day = clamp01(hqWindowAt(id, t).day), nightK = 1 - 0.72 * smooth(day);
    const col = C("#ffe6bc").lerp(C("#8aa4f0"), smooth(day));
    for (let i = 0; i < 2; i++) this.glows.col(i, col, 0.2 * K.nostril * nightK);
    this.glows.commit(true);
    const [A, B] = NOSTRIL_C, d = v3(sunTravel("hq"));
    this.haze.windows(WN((A[0] + B[0]) / 2, A[1], HQ_BACK_Z - 0.05), V(1, 0, 0), V(0, 1, 0), NOSTRIL_W * 0.95, NOSTRIL_H * 0.95, 2, B[0] - A[0], d, 4.4, 0.62);
    this.haze.room([NOSE[0] + HQ_X0, NOSE[1] + 0.02, NOSE[2] + HQ_BACK_Z - 0.3], [NOSE[0] + HQ_X1, NOSE[1] + HQ_CEIL, NOSE[2] + HQ_FRONT_Z], [NOSE[0], 0, NOSE[2]]);
    this.haze.shape([0.3, 0.8], 0.05, 0.2, 0.6);
    const r = headAt(id, t, "reporter"), m = muteAt(id, t).plate, b = bellAt(id, t).C;
    this.haze.cyl([[r[0], r[2], 0.5, r[1] + 0.34], [m[0], m[2] - 0.2, 0.36, m[1] + 0.3], [b[0], b[2], 0.3, b[1] + 0.25]]); this.haze.front(1.4);
    // (QA-B #9) the slamming arm + the reporter's face never under a haze veil (no translucent forearm)
    const mc = muteAt(id, t).C;
    this.haze.guard([[mc[0], mc[1] + 0.12, mc[2], 0.22], [r[0], r[1], r[2], 0.2]]);
    this.haze.look(col, 0.5 * K.haze * K.nostril * nightK, t);
    this.motes.follow(this.haze); this.motes.look(C("#fff4d0").lerp(C("#b0c4ff"), smooth(day)), 1.0 * K.motes * nightK, t);
    this.deskPool.set(WN(HQ_LAMP_L[0] - 0.08, DESK_H + 0.004, HQ_LAMP_L[2] + 0.14), 0.36, 0.24, C("#ffc878"), 0.22 * K.lamp);
    this.floorPool.set(WN(0, 0.012, -0.2), 1.1, 0.8, C("#ffd8b0"), 0.08 * K.nostril * nightK);
  }
}
