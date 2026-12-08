// OWNER: agent a (sets + looks). The GARDEN (shots 1-4, 6, 7) and HEART ROOM (5) visible-light layers (see lightfx.ts). All NOINK,
// additive, deterministic (pure functions of t; the garden's idle layers of loopF(f) for THE LOOP: periods dividing 925 = 5, 25, 37, 185);
// every colour holds >= 4 frames (never a strobe). Built only from soft gaussian glows (lightfx_kit Glows) + soft floor pools: NO HARD
// EDGES anywhere. The big sky glows sit ~880 m out and are DEPTH-TESTED (the hill, hedge, trees and every character card hide them: the
// sun glow sinks behind THE HILL with the disc, and never lies over a face). Every small item (motes, fireflies, room specks) is GUARDED
// on screen: never over a character (soles -> head column, in front of it), never in the watermark corner, never behind a PROMPT.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { Glows, GlowItem, Pool } from "./lightfx_kit";
import { SHOTS, HOME, CHEST, loopF, smooth, heartAt, turnAt, PROMPTS, PROMPT, BEAN_HEAD_R, HEART_L, HEART_H, HEDGE_Z, FENCE_Z, FPS } from "./story";
import { headAt, beanAt, artistAt, HEART_AT } from "./cast";
import { BULBS, ROOM_HW } from "./sets_chest";

const C = (h: string) => new THREE.Color(h);
const TAU = Math.PI * 2;
const hsh = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------------------------------------------------------------- screen guards
const V = new THREE.Vector3(), V2 = new THREE.Vector3(), V3_ = new THREE.Vector3();
type Who = { soles: THREE.Vector3; head: THREE.Vector3; r: number };
/** the guard factor 0..1 of a small item at world p (0 = hidden): characters (in front of them), the watermark corner, the prompt box */
const guardAt = (p: THREE.Vector3, cam: THREE.PerspectiveCamera, who: Who[], f: number) => {
  V.copy(p).applyMatrix4(cam.matrixWorldInverse);
  const depth = -V.z;
  if (depth < 0.05) return 0;
  V.copy(p).project(cam);
  const x = V.x, y = V.y, asp = cam.aspect, tv = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
  let k = 1;
  // the WATERMARK corner (x < 560, y 190-300 of 1440 x 2560, generous margin)
  k *= 1 - (1 - smooth((x + 0.12) / 0.1)) * smooth((y - 0.6) / 0.06);
  // the PROMPT slates (never brighten behind them)
  for (const P of PROMPTS) if (f >= P.f0 - 4 && f < P.f1 + 4) {
    const x0 = (PROMPT.box[0] / PROMPT.w) * 2 - 1, x1 = (PROMPT.box[2] / PROMPT.w) * 2 - 1, y1 = 1 - (PROMPT.box[1] / PROMPT.h) * 2, y0 = 1 - (PROMPT.box[3] / PROMPT.h) * 2;
    const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1);
    k *= smooth(Math.hypot(dx * asp, dy) / 0.08);
  }
  // the characters: a soft capsule (soles -> head) on screen, only for items IN FRONT of them
  for (const w of who) {
    V2.copy(w.head).applyMatrix4(cam.matrixWorldInverse);
    const hd = -V2.z;
    if (hd < 0.05 || depth > hd + 0.45) continue;
    V2.copy(w.head).project(cam); V3_.copy(w.soles).project(cam);
    const ax = V3_.x * asp, ay = V3_.y, bx = V2.x * asp, by = V2.y, px = x * asp, py = y;
    const ux = bx - ax, uy = by - ay, L2 = ux * ux + uy * uy || 1, s = Math.max(0, Math.min(1, ((px - ax) * ux + (py - ay) * uy) / L2));
    const d = Math.hypot(px - ax - ux * s, py - ay - uy * s), rr = (w.r / (hd * tv));
    k *= smooth((d - rr) / (rr * 0.8));
  }
  return k;
};
const v3 = (a: readonly number[]) => new THREE.Vector3(a[0], a[1], a[2]);

class PlaceFx {
  root = new THREE.Group();
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
  hide() { this.root.visible = false; }
}

// ================================================================ THE GARDEN
type Mote = { b: THREE.Vector3; a: THREE.Vector3; ph: number; s: number };
const SKY_D = 880;
/** THE HILL's crest elevation seen from C4turn (6.5 m at ~92 m, lens 1.05 m up), + a hair */
const RIDGE_EL = 3.7;
const MOTE_VOL: [number, number, number, number, number, number, number][] = [
  // [x0, x1, y0, y1, z0, z1, n]: behind / beside each spot, in the backlight
  [-2.0, 2.0, 0.45, 1.9, HEDGE_Z + 0.5, -0.6, 22],       // the hook (+ THE TURN's view across it)
  [1.5, 3.6, 0.75, 1.95, -1.5, -0.45, 12],               // the workbench
  [-2.6, -1.1, 0.5, 1.8, FENCE_Z + 0.3, 1.4, 10],        // the fence end (screen-right of the chart)
];
const FLY_SPOTS: [number, number, number, number, number][] = [
  // [x0, x1, z0, z1, n]: low over the flower beds + the hedge foot (dusk)
  [-1.15, 2.25, HEDGE_Z + 0.45, HEDGE_Z + 1.2, 10], [-2.6, -1.4, HEDGE_Z + 0.4, -0.9, 4], [-4.0, 1.8, -0.9, -0.45, 6], [2.4, 4.2, -1.2, -0.5, 4],
];
export class GardenFx extends PlaceFx {
  private sky: Glows; private motes: Glows; private flies: Glows; private haze: Glows; private bounce: Pool;
  private M: Mote[] = []; private F: Mote[] = []; private HZ: THREE.Vector3[] = [];
  private nSky = 1 + 1 + 4 + 9; // core, halo, flare streak x4, afterglow band x9
  constructor() {
    super();
    const R = this.root;
    const sky: GlowItem[] = []; for (let i = 0; i < this.nSky; i++) sky.push({ p: new THREE.Vector3(), s: 1 });
    this.sky = new Glows(R, sky, 0.5, true);
    this.sky.mesh.renderOrder = 2;                                                           // over the sky, under the dressing
    for (const [x0, x1, y0, y1, z0, z1, n] of MOTE_VOL) for (let i = 0; i < n; i++) {
      const j = this.M.length;
      this.M.push({ b: new THREE.Vector3(x0 + (x1 - x0) * hsh(j, 1), y0 + (y1 - y0) * hsh(j, 2), z0 + (z1 - z0) * hsh(j, 3)),
        a: new THREE.Vector3(0.12 + 0.1 * hsh(j, 4), 0.08 + 0.08 * hsh(j, 5), 0.1 * hsh(j, 6)), ph: hsh(j, 7), s: 0.012 + 0.014 * hsh(j, 8) });
    }
    this.motes = new Glows(R, this.M.map((m) => ({ p: m.b.clone(), s: m.s })), 0.4, true);
    for (const [x0, x1, z0, z1, n] of FLY_SPOTS) for (let i = 0; i < n; i++) {
      const j = this.F.length + 100;
      this.F.push({ b: new THREE.Vector3(x0 + (x1 - x0) * hsh(j, 1), 0.18 + 0.75 * hsh(j, 2), z0 + (z1 - z0) * hsh(j, 3)),
        a: new THREE.Vector3(0.15 + 0.12 * hsh(j, 4), 0.07 + 0.06 * hsh(j, 5), 0.1 + 0.08 * hsh(j, 6)), ph: hsh(j, 7), s: 0.07 + 0.03 * hsh(j, 8) });
    }
    this.flies = new Glows(R, this.F.map((m) => ({ p: m.b.clone(), s: m.s })), 0.4, true);
    // far ground haze: soft blooms on a ring ~55 m out (fixed in the world), low over the meadow
    for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU + 0.1; this.HZ.push(new THREE.Vector3(HOME[0] + 55 * Math.cos(a), 3.5, HOME[2] + 55 * Math.sin(a))); }
    this.haze = new Glows(R, this.HZ.map((p) => ({ p, s: 46 })), 2, true);
    this.haze.mesh.renderOrder = 2;
    this.bounce = new Pool(R);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const lf = loopF(f), T = turnAt(id, t);
    const who: Who[] = [{ soles: v3(beanAt(id, t)), head: v3(headAt(id, t)), r: BEAN_HEAD_R * 1.7 }];
    if (id === 3) who.push({ soles: v3(artistAt(id, t)), head: v3(headAt(id, t, "artist")), r: BEAN_HEAD_R * 1.7 });
    // ---- THE SUN: a warm core bloom + a wide halo round the disc (sinks behind the hill WITH the disc: depth-tested), the last FLARE
    const deg = (d: number) => 2 * SKY_D * Math.tan(THREE.MathUtils.degToRad(d));
    const S = this.sky, sp = V.copy(cam.position).addScaledVector(sun, SKY_D);
    const gold = K.sunGlow, fl = T.flare;
    // (QA-B B8) a warmer, more saturated core + a stronger last flare (615-623)
    S.pos(0, sp, deg(6)); S.col(0, C("#ffaa48"), 0.42 * gold + 0.25 * fl);
    S.pos(1, sp, deg(14)); S.col(1, C("#ff8a50"), 0.14 * gold + 0.22 * fl + 0.05 * K.afterglow);
    // the flare streak: soft blooms strung along the horizon line (camera right), screen-LEFT of the disc mostly (BEAN's head is right of it)
    // (the flare rides the RIDGE: at the sun's bearing, just above THE HILL's crest, so the hill never swallows it)
    const az0 = Math.atan2(sun.z, sun.x), elF = Math.max(Math.asin(sun.y), THREE.MathUtils.degToRad(RIDGE_EL));
    const fp = new THREE.Vector3(Math.cos(az0) * Math.cos(elF), Math.sin(elF), Math.sin(az0) * Math.cos(elF)).multiplyScalar(SKY_D).add(cam.position);
    const right = V2.set(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
    [-3.0, -1.5, 0.0, 0.9].forEach((o, i) => {
      const q = V3_.copy(fp).addScaledVector(right, SKY_D * Math.tan(THREE.MathUtils.degToRad(o)));
      S.pos(2 + i, q, deg(o === 0 ? 4.5 : 2.4 - Math.abs(o) * 0.3)); S.col(2 + i, C("#ffe39a"), (o === 0 ? 1.6 : 1.1) * fl * (1 - Math.abs(o) * 0.18));
    });
    // the AFTERGLOW band: a row of wide soft blooms along the horizon round the sun's bearing (the cause stays visible after it has set)
    const az = Math.atan2(sun.z, sun.x);
    for (let i = 0; i < 9; i++) {
      const o = (i - 4) * 0.09, el = THREE.MathUtils.degToRad(3.6 - Math.abs(i - 4) * 0.35);
      const q = V3_.set(Math.cos(az + o) * Math.cos(el), Math.sin(el), Math.sin(az + o) * Math.cos(el)).multiplyScalar(SKY_D).add(cam.position);
      const w = 1 - Math.abs(i - 4) / 5;
      S.pos(6 + i, q, deg(10)); S.col(6 + i, i % 2 ? C("#ff8a8a") : C("#ffa070"), 0.13 * K.afterglow * (0.4 + 0.6 * w));
    }
    S.commit(gold + K.afterglow + fl > 0.003);
    // ---- the far haze (warm in gold, cool blue at dusk)
    const hc = C("#ffd2a8").lerp(C("#8c96e0"), Math.min(1, K.afterglow + (1 - gold) * 0.5));
    for (let i = 0; i < this.HZ.length; i++) this.haze.col(i, hc, 0.05 * K.haze);
    this.haze.commit(K.haze > 0.003);
    // ---- the MOTES (gold): slow drift (period 185), a gentle twinkle (period 37, smooth: never a strobe)
    {
      const mc = C("#fff0b8");
      this.M.forEach((m, i) => {
        const a = (lf / 185) * TAU + m.ph * TAU, b = (lf / 37) * TAU + m.ph * TAU * 3;
        const p = V3_.set(m.b.x + m.a.x * Math.sin(a), m.b.y + m.a.y * Math.sin(2 * a + 1) - 0.02 * Math.sin(b), m.b.z + m.a.z * Math.cos(a));
        this.motes.pos(i, p);
        this.motes.col(i, mc, K.motes * (0.55 + 0.45 * Math.sin(b)) * guardAt(p, cam, who, f));
      });
      this.motes.commit(K.motes > 0.003);
    }
    // ---- the FIREFLIES (dusk): lazy loops (period 185), each blinks on for ~45 % of its period-37 cycle (eased, >= 6 frames each way)
    {
      const fc = C("#d8ff7a");
      this.F.forEach((m, i) => {
        const a = (lf / 185) * TAU * (i % 2 ? 1 : -1) + m.ph * TAU;
        const p = V3_.set(m.b.x + m.a.x * Math.sin(a), m.b.y + m.a.y * Math.sin(3 * a), m.b.z + m.a.z * Math.cos(a));
        const u = ((lf / 37) + m.ph) % 1, on = smooth(u / 0.18) * (1 - smooth((u - 0.45) / 0.18));
        this.flies.pos(i, p);
        this.flies.col(i, fc, 0.85 * K.fireflies * on * guardAt(p, cam, who, f));
      });
      this.flies.commit(K.fireflies > 0.003);
    }
    // ---- the warm bounce on the lawn at BEAN's feet as his chest glows (THE TURN on, the peak): pulses with the heartbeat
    {
      const glow = id === 4 ? T.glow : id === 6 ? 1 : 0, hb = heartAt(f).beat;
      const p = V.copy(v3(beanAt(id, t))).add(V2.set(0, 0.004, 0.18));
      this.bounce.set(p, 0.55, 0.4, C("#ff6a50"), glow * (0.1 + 0.14 * hb) * Math.max(K.heartGlow, 0.3));
    }
    void SHOTS; void FPS;
  }
}

// ================================================================ THE HEART ROOM
export class HeartFx extends PlaceFx {
  private halo: Glows; private bulbs: Glows; private specks: Glows; private pinks: Glows; private pool: Pool; private floor: Pool;
  private M: Mote[] = [];
  constructor() {
    super();
    const R = this.root, O = (x: number, y: number, z: number) => new THREE.Vector3(CHEST[0] + x, CHEST[1] + y, CHEST[2] + z);
    const hc = O(HEART_L[0], HEART_L[1] + HEART_H * 0.5, HEART_L[2]);
    // the heart's halo (tucked behind its card: the card hides the middle, a warm ring breathes round it) + a wash on the back wall
    this.halo = new Glows(R, [{ p: hc, s: HEART_H * 2.4, bias: -0.35 }, { p: O(-0.2, 1.35, -1.5), s: 2.0 }], 0.5, true);
    this.bulbs = new Glows(R, BULBS.map((b) => ({ p: O(b.x, b.y, b.z), s: 0.26, bias: 0.04 })), 0.6, true);
    for (let j = 0; j < 34; j++) this.M.push({ b: O((hsh(j, 1) - 0.5) * 2 * (ROOM_HW - 0.6), 0.45 + 2.1 * hsh(j, 2), -1.3 + 3.2 * hsh(j, 3)),
      a: new THREE.Vector3(0.1 + 0.08 * hsh(j, 4), 0.12 + 0.1 * hsh(j, 5), 0.08 * hsh(j, 6)), ph: hsh(j, 7), s: 0.014 + 0.016 * hsh(j, 8) });
    this.specks = new Glows(R, this.M.map((m) => ({ p: m.b.clone(), s: m.s })), 0.5, true);
    this.pinks = new Glows(R, [O(-1.2, 2.45, -0.9), O(1.1, 2.5, -0.2), O(0, 2.65, 1.2)].map((p) => ({ p, s: 2.6 })), 1.2, true);
    this.pool = new Pool(R); this.floor = new Pool(R);
    void HEART_AT;
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const hb = heartAt(f).beat, hg = K.heartGlow;
    const who: Who[] = [{ soles: v3(HEART_AT), head: v3(headAt(id, t, "heart")), r: HEART_H * 0.5 }];
    this.halo.col(0, C("#ff6a72"), hg * (0.3 + 0.38 * hb)); this.halo.col(1, C("#ff8a8a"), hg * (0.1 + 0.12 * hb)); this.halo.commit(hg > 0.003);
    const bc = C("#ffd08a");
    for (let i = 0; i < BULBS.length; i++) this.bulbs.col(i, bc, 0.55 * (0.85 + 0.15 * smooth(hb)));
    this.bulbs.commit(true);
    const sc = C("#ffe0c0");
    this.M.forEach((m, i) => {
      const a = (f / 185) * TAU + m.ph * TAU, b = (f / 37) * TAU + m.ph * 9;
      const p = V3_.set(m.b.x + m.a.x * Math.sin(a), m.b.y + m.a.y * Math.sin(a * 2 + 1), m.b.z + m.a.z * Math.cos(a));
      this.specks.pos(i, p); this.specks.col(i, sc, K.motes * (0.5 + 0.4 * Math.sin(b)) * guardAt(p, cam, who, f));
    });
    this.specks.commit(K.motes > 0.003);
    for (let i = 0; i < 3; i++) this.pinks.col(i, C("#ff9ab4"), 0.07 * K.haze);
    this.pinks.commit(K.haze > 0.003);
    const top = V.set(CHEST[0] + HEART_L[0], CHEST[1] + HEART_L[1] + 0.004, CHEST[2] + HEART_L[2]);
    this.pool.set(top, 0.58, 0.58, C("#ff7a80"), hg * (0.18 + 0.3 * hb));
    this.floor.set(V2.set(top.x, CHEST[1] + 0.004, top.z + 0.95), 1.1, 0.6, C("#ff6a6a"), hg * (0.06 + 0.12 * hb));
  }
}
