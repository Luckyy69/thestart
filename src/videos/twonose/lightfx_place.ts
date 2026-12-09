// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic; every
// colour holds >= 4 frames (never a strobe). Built only from soft gaussian glows (lightfx_kit Glows), soft floor pools, a soft wall wash
// and one soft flame billboard: NO HARD EDGES anywhere. The big sky glows sit far out and are DEPTH-TESTED (hills, hedge, columns, the
// ridge and every character card hide them: the stoa sun glow sinks behind THE RIDGE with the disc, and never lies over a face). Every
// small item (motes, fireflies, sparks) is GUARDED on screen: never over a character (soles -> head, in front of it), never in the
// watermark corner, never behind the slate / stopwatch boxes; motes are OFF in the two big hand inserts.
//   GardenFx (1, 2, 5, 8; ported from the ruler FINAL): the low sun's warm haze bloom (behind-left, mostly off-frame), pollen motes in the
//     backlight, a far ground haze ring; dusk (5): the AFTERGLOW band across the view + first FIREFLIES. Idle layers = loopF(f) with
//     periods dividing 1088 (17 / 34 / 136): IDENTICAL at 1088 -> 0.
//   HqFx (3, 7): warm lamp glows (floor lamp, sconce, banker's lamp) + their floor / table pools, the FINGER MAP's cyan wall wash + floor
//     spill (on mapAt.mapOn, breathing on period 68), dust motes in the lamp light (kept off the map + the pins).
//   StoaFx (4): the sun's core + halo (sinking with the disc behind the ridge), THE FLARE along the ridge crest (stoaAt.flare 722-732),
//     the afterglow band, a soft sea haze; THE TORCH: a soft flame billboard + hot core + a warm halo + a floor pool, flaring on
//     stoaAt.torch (722-736) and flickering on stoaAt.flick (4-frame holds, smoothed), sparks rising (period 17).
//   BoothFx (6): nothing (the flash is TwoNose.tsx's; the backdrop carries its own painted hot spot).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { Glows, GlowItem, Pool, WallWash } from "./lightfx_kit";
import { HOME, HQ, STOA, loopF, smooth, PROMPTS, PROMPT, TIMER, BEAN_HEAD_R, HEDGE_Z, FPS, SUN_BEARING, mapAt, stoaAt, TORCH_L, MAP_L, MAP_W, MAP_H, HQ_BACK_Z } from "./story";
import { headAt, beanAt, readerAt, philAt } from "./cast";
import { stoaSunAt, ridgeEl, STOA_EYE } from "./sets_stoa";
import { NOINK } from "../bridge/ink";

const C = (h: string) => new THREE.Color(h);
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const hsh = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------------------------------------------------------------- screen guards
const V = new THREE.Vector3(), V2 = new THREE.Vector3(), V3_ = new THREE.Vector3();
type Who = { soles: THREE.Vector3; head: THREE.Vector3; r: number };
const boxK = (x: number, y: number, asp: number, box: [number, number, number, number], m = 0.08) => {
  const x0 = (box[0] / PROMPT.w) * 2 - 1, x1 = (box[2] / PROMPT.w) * 2 - 1, y1 = 1 - (box[1] / PROMPT.h) * 2, y0 = 1 - (box[3] / PROMPT.h) * 2;
  const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1);
  return smooth(Math.hypot(dx * asp, dy) / m);
};
/** the guard factor 0..1 of a small item at world p (0 = hidden): characters (in front of them), the watermark corner, the slate +
 *  stopwatch boxes, extra screen discs (world point + radius in m) */
const guardAt = (p: THREE.Vector3, cam: THREE.PerspectiveCamera, who: Who[], f: number, discs: [THREE.Vector3, number][] = []) => {
  V.copy(p).applyMatrix4(cam.matrixWorldInverse);
  const depth = -V.z;
  if (depth < 0.05) return 0;
  V.copy(p).project(cam);
  const x = V.x, y = V.y, asp = cam.aspect, tv = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
  let k = 1;
  // the WATERMARK corner (x < 560, y 190-300 of 1440 x 2560, a generous margin)
  k *= 1 - (1 - smooth((x + 0.12) / 0.1)) * smooth((y - 0.6) / 0.06);
  for (const P of PROMPTS) if (f >= P.f0 - 4 && f < P.f1 + 4) k *= boxK(x, y, asp, PROMPT.box);
  if (f >= TIMER.f0 - 4 && f < TIMER.f1 + 4) k *= boxK(x, y, asp, TIMER.box);
  for (const w of who) {
    V2.copy(w.head).applyMatrix4(cam.matrixWorldInverse);
    const hd = -V2.z;
    if (hd < 0.05 || depth > hd + 0.45) continue;
    V2.copy(w.head).project(cam); V3_.copy(w.soles).project(cam);
    const ax = V3_.x * asp, ay = V3_.y, bx = V2.x * asp, by = V2.y, px = x * asp, py = y;
    const ux = bx - ax, uy = by - ay, L2 = ux * ux + uy * uy || 1, s = Math.max(0, Math.min(1, ((px - ax) * ux + (py - ay) * uy) / L2));
    const d = Math.hypot(px - ax - ux * s, py - ay - uy * s), rr = w.r / (hd * tv);
    k *= smooth((d - rr) / (rr * 0.8));
  }
  for (const [c, r] of discs) {
    V2.copy(c).applyMatrix4(cam.matrixWorldInverse); const cd = -V2.z; if (cd < 0.05) continue;
    V2.copy(c).project(cam); const rr = r / (cd * tv);
    k *= smooth((Math.hypot((x - V2.x) * asp, y - V2.y) - rr) / (rr * 0.6));
  }
  return k;
};
const v3 = (a: readonly number[]) => new THREE.Vector3(a[0], a[1], a[2]);

class PlaceFx {
  root = new THREE.Group();
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
  hide() { this.root.visible = false; }
}
type Mote = { b: THREE.Vector3; a: THREE.Vector3; ph: number; s: number };
const SKY_D = 880;
const deg = (d: number, D = SKY_D) => 2 * D * Math.tan(d * D2R);

// ================================================================ THE GARDEN
const MOTE_VOL: [number, number, number, number, number, number, number][] = [
  // [x0, x1, y0, y1, z0, z1, n]: behind / beside THE HOOK SPOT, in the backlight
  [-2.2, 2.2, 0.45, 1.95, HEDGE_Z + 0.45, -0.7, 26],
];
const FLY_SPOTS: [number, number, number, number, number][] = [
  // [x0, x1, z0, z1, n]: low over the hook's flower bed + the hedge foot (dusk)
  [-1.15, 2.25, HEDGE_Z + 0.45, HEDGE_Z + 1.2, 12], [-2.6, -1.3, HEDGE_Z + 0.4, -1.0, 5], [1.4, 3.2, -1.6, -0.6, 5],
];
/** the inserts (C2cross 70-142, C2rub 206-276 + their glides): no motes at all (nothing may cross the hand, the fingers or the nose) */
const insertK = (id: number, f: number) => id !== 2 ? 1 : Math.min(1, smooth((f - 150) / 8) + smooth((70 - f) / 4)) * Math.min(1, smooth((f - 286) / 8) + smooth((196 - f) / 6));
export class GardenFx extends PlaceFx {
  private sky: Glows; private motes: Glows; private flies: Glows; private haze: Glows;
  private M: Mote[] = []; private F: Mote[] = []; private HZ: THREE.Vector3[] = [];
  private nSky = 2 + 11; // core, halo, afterglow band x11
  constructor() {
    super();
    const R = this.root;
    const sky: GlowItem[] = []; for (let i = 0; i < this.nSky; i++) sky.push({ p: new THREE.Vector3(), s: 1 });
    this.sky = new Glows(R, sky, 0.5, true);
    this.sky.mesh.renderOrder = 2;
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
    for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU + 0.1; this.HZ.push(new THREE.Vector3(HOME[0] + 55 * Math.cos(a), 3.5, HOME[2] + 55 * Math.sin(a))); }
    this.haze = new Glows(R, this.HZ.map((p) => ({ p, s: 46 })), 2, true);
    this.haze.mesh.renderOrder = 2;
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const lf = loopF(f);
    const who: Who[] = [{ soles: v3(beanAt(id, t)), head: v3(headAt(id, t)), r: BEAN_HEAD_R * 1.9 }];
    // ---- THE SUN (behind-left, mostly off-frame): a warm core bloom + a wide halo round its direction (depth-tested)
    const S = this.sky, sp = V.copy(cam.position).addScaledVector(sun, SKY_D), gold = K.sunGlow;
    S.pos(0, sp, deg(6)); S.col(0, C("#ffaa48"), 0.42 * gold);
    S.pos(1, sp, deg(14)); S.col(1, C("#ff8a50"), 0.14 * gold);
    // ---- the AFTERGLOW band (dusk): wide soft blooms low along the horizon ACROSS the view (bearings 215-305, warmest toward the sun)
    const sb = SUN_BEARING * D2R;
    for (let i = 0; i < 11; i++) {
      const b = (215 + i * 9) * D2R, el = (2.4 + 0.5 * Math.sin(i * 1.7)) * D2R, w = Math.exp(-((b - sb) ** 2) / 0.35);
      const q = V3_.set(Math.cos(b) * Math.cos(el), Math.sin(el), Math.sin(b) * Math.cos(el)).multiplyScalar(SKY_D).add(cam.position);
      S.pos(2 + i, q, deg(9)); S.col(2 + i, i % 2 ? C("#ff8a8a") : C("#ffa070"), 0.11 * K.afterglow * (0.55 + 0.45 * w));
    }
    S.commit(gold + K.afterglow > 0.003);
    // ---- the far haze (warm in gold, cool blue at dusk)
    const hc = C("#ffd2a8").lerp(C("#8c96e0"), Math.min(1, K.afterglow + (1 - gold) * 0.5));
    for (let i = 0; i < this.HZ.length; i++) this.haze.col(i, hc, 0.05 * K.haze);
    this.haze.commit(K.haze > 0.003);
    // ---- the MOTES (gold): slow drift (period 136), a gentle twinkle (period 34, smooth: never a strobe); OFF in the inserts
    {
      const mc = C("#fff0b8"), ik = insertK(id, f);
      this.M.forEach((m, i) => {
        const a = (lf / 136) * TAU + m.ph * TAU, b = (lf / 34) * TAU + m.ph * TAU * 3;
        const p = V3_.set(m.b.x + m.a.x * Math.sin(a), m.b.y + m.a.y * Math.sin(2 * a + 1) - 0.02 * Math.sin(b), m.b.z + m.a.z * Math.cos(a));
        this.motes.pos(i, p);
        this.motes.col(i, mc, K.motes * ik * (0.55 + 0.45 * Math.sin(b)) * guardAt(p, cam, who, f));
      });
      this.motes.commit(K.motes * ik > 0.003);
    }
    // ---- the FIREFLIES (dusk): lazy loops (period 136), each blinks on for ~45 % of its period-34 cycle (eased, >= 6 frames each way)
    {
      const fc = C("#d8ff7a");
      this.F.forEach((m, i) => {
        const a = (lf / 136) * TAU * (i % 2 ? 1 : -1) + m.ph * TAU;
        const p = V3_.set(m.b.x + m.a.x * Math.sin(a), m.b.y + m.a.y * Math.sin(3 * a), m.b.z + m.a.z * Math.cos(a));
        const u = ((lf / 34) + m.ph) % 1, on = smooth(u / 0.18) * (1 - smooth((u - 0.45) / 0.18));
        this.flies.pos(i, p);
        this.flies.col(i, fc, 0.9 * K.fireflies * on * guardAt(p, cam, who, f));
      });
      this.flies.commit(K.fireflies > 0.003);
    }
  }
}

// ================================================================ BRAIN HQ
const HQv = (x: number, y: number, z: number) => new THREE.Vector3(HQ[0] + x, HQ[1] + y, HQ[2] + z);
const LAMPS: [THREE.Vector3, number, number][] = [
  // [shade centre, glow size, strength]: the floor lamp, the sconce, the banker's lamp
  [HQv(-2.05, 1.68, -0.55), 1.1, 0.55], [HQv(-1.95, 2.07, HQ_BACK_Z + 0.15), 0.75, 0.45], [HQv(1.9, 0.88, -0.75), 0.6, 0.5],
];
export class HqFx extends PlaceFx {
  private lamps: Glows; private specks: Glows; private pools: Pool[] = []; private wash: WallWash; private spill: Pool;
  private M: Mote[] = [];
  constructor() {
    super();
    const R = this.root;
    this.lamps = new Glows(R, LAMPS.map(([p, s]) => ({ p, s, bias: 0.06 })), 0.5, true);
    for (let j = 0; j < 30; j++) {
      const left = j < 16, x0 = left ? -2.45 : 1.3, x1 = left ? -1.35 : 2.45;
      this.M.push({ b: HQv(x0 + (x1 - x0) * hsh(j, 1), 0.7 + 1.9 * hsh(j, 2), -1.3 + 1.9 * hsh(j, 3)),
        a: new THREE.Vector3(0.1 + 0.08 * hsh(j, 4), 0.1 + 0.08 * hsh(j, 5), 0.08 * hsh(j, 6)), ph: hsh(j, 7), s: 0.012 + 0.012 * hsh(j, 8) });
    }
    this.specks = new Glows(R, this.M.map((m) => ({ p: m.b.clone(), s: m.s })), 0.5, true);
    for (let i = 0; i < 2; i++) this.pools.push(new Pool(R));
    const fw = MAP_W + 0.36, fh = MAP_H + 0.36;
    this.wash = new WallWash(R, HQv(MAP_L[0], MAP_L[1], HQ_BACK_Z), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), fw, fh, 0.7, 0.008);
    this.spill = new Pool(R);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const on = mapAt(id, t).mapOn, breathe = 1 + 0.08 * Math.sin((f / 68) * TAU);
    const who: Who[] = [{ soles: v3(readerAt(id, t)), head: v3(headAt(id, t, "reader")), r: BEAN_HEAD_R * 1.8 }];
    const lc = C("#ffc878");
    LAMPS.forEach(([, , k], i) => this.lamps.col(i, lc, k * K.lamps));
    this.lamps.commit(K.lamps > 0.003);
    this.pools[0].set(HQv(-2.05, 0.006, -0.55), 1.0, 0.85, C("#ffb060"), 0.22 * K.lamps);
    this.pools[1].set(HQv(1.88, 0.625, -0.75), 0.26, 0.26, C("#ffc070"), 0.3 * K.lamps);
    // the finger map's glow on the wall round it + a cyan spill on the floor in front (powers on with the map)
    this.wash.look(C("#3ad8ff"), 0.32 * K.mapGlow * on * breathe);
    this.spill.set(HQv(MAP_L[0], 0.006, HQ_BACK_Z + 0.75), 1.2, 0.6, C("#3ac8ff"), 0.16 * K.mapGlow * on * breathe);
    const sc = C("#ffe0b0");
    this.M.forEach((m, i) => {
      const a = (f / 136) * TAU + m.ph * TAU, b = (f / 34) * TAU + m.ph * 9;
      const p = V3_.set(m.b.x + m.a.x * Math.sin(a), m.b.y + m.a.y * Math.sin(a * 2 + 1), m.b.z + m.a.z * Math.cos(a));
      this.specks.pos(i, p); this.specks.col(i, sc, K.motes * (0.5 + 0.4 * Math.sin(b)) * guardAt(p, cam, who, f));
    });
    this.specks.commit(K.motes > 0.003);
  }
}

// ================================================================ THE STOA
const STv = (x: number, y: number, z: number) => new THREE.Vector3(STOA[0] + x, STOA[1] + y, STOA[2] + z);
const STOA_SKY = 1400;
const FLAME_VS = /* glsl */ `varying vec2 vQ; uniform vec3 uP; uniform vec2 uS;
  void main(){
    vec3 right = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]));
    vec3 w = uP + right * position.x * uS.x + vec3(0.0, 1.0, 0.0) * (position.y + 0.5) * uS.y;
    vQ = vec2(position.x * 2.0, position.y + 0.5);
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`;
const FLAME_FS = /* glsl */ `varying vec2 vQ; uniform float uT; uniform float uK; uniform vec3 uCore; uniform vec3 uOut;
  float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  void main(){
    float y = vQ.y, sway = (n2(vec2(y * 3.0 - uT * 2.4, uT * 0.7)) - 0.5) * 0.35 * y;
    float x = vQ.x - sway;
    float w = 0.92 * pow(clamp(1.0 - y, 0.0, 1.0), 0.9) * smoothstep(0.0, 0.22, y + 0.06);
    float tongue = 0.85 + 0.3 * (n2(vec2(x * 4.0, y * 5.0 - uT * 3.5)) - 0.5);
    float e = abs(x) / max(w * tongue, 1e-3);
    float a = (1.0 - smoothstep(0.55, 1.0, e)) * (1.0 - smoothstep(0.75, 1.0, y));
    float core = (1.0 - smoothstep(0.0, 0.55, e)) * (1.0 - smoothstep(0.25, 0.7, y));
    vec3 c = mix(uOut, uCore, core);
    gl_FragColor = vec4(c * a * uK, 1.0); }`;
export class StoaFx extends PlaceFx {
  private sky: Glows; private torch: Glows; private sparks: Glows; private pool: Pool; private haze: Glows;
  private flame: THREE.Mesh; private flameU: Record<string, { value: unknown }>;
  private nSky = 2 + 5 + 9;
  constructor() {
    super();
    const R = this.root;
    const sky: GlowItem[] = []; for (let i = 0; i < this.nSky; i++) sky.push({ p: new THREE.Vector3(), s: 1 });
    this.sky = new Glows(R, sky, 0.5, true); this.sky.mesh.renderOrder = 2;
    const tp = STv(...TORCH_L);
    // the torch: a hot core, an orange halo (in front of the cup), a big soft warm bloom tucked toward the column
    this.torch = new Glows(R, [{ p: tp.clone().add(new THREE.Vector3(0, 0.1, 0)), s: 0.34, bias: 0.06 }, { p: tp.clone().add(new THREE.Vector3(0, 0.14, 0)), s: 1.0, bias: 0.04 }, { p: tp.clone().add(new THREE.Vector3(0, 0.05, 0)), s: 2.8, bias: -0.1 }], 0.4, true);
    this.sparks = new Glows(R, Array.from({ length: 10 }, () => ({ p: tp.clone(), s: 0.025 })), 0.4, true);
    this.pool = new Pool(R);
    // a soft warm haze low over the bay (in front of the ridge, behind everything near)
    this.haze = new Glows(R, Array.from({ length: 7 }, (_, i) => ({ p: STv(-180 + i * 60, -4, -320 - 30 * Math.abs(i - 3)), s: 190 })), 2, true);
    this.haze.mesh.renderOrder = 2;
    this.flameU = { uP: { value: tp.clone() }, uS: { value: new THREE.Vector2(0.16, 0.34) }, uT: { value: 0 }, uK: { value: 0 }, uCore: { value: new THREE.Color(2.2, 1.9, 1.1) }, uOut: { value: new THREE.Color(1.8, 0.55, 0.1) } };
    const fm = new THREE.ShaderMaterial({ uniforms: this.flameU, vertexShader: FLAME_VS, fragmentShader: FLAME_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    this.flame = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), fm); this.flame.frustumCulled = false; this.flame.layers.set(NOINK); this.flame.renderOrder = 8; R.add(this.flame);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const Sun = stoaSunAt(id, f), St = stoaAt(id, t), eye = STv(0, STOA_EYE, 0);
    const who: Who[] = [{ soles: v3(philAt(id, t)), head: v3(headAt(id, t, "phil")), r: BEAN_HEAD_R * 1.9 }];
    // ---- THE SUN: a warm core + a wide halo (depth-tested: the ridge + the columns hide them as it sinks)
    const S = this.sky, sp = V.copy(eye).addScaledVector(Sun.dir, STOA_SKY), gold = K.sunGlow;
    S.pos(0, sp, deg(5, STOA_SKY)); S.col(0, C("#ffaa48"), 0.5 * gold + 0.2 * St.flare);
    S.pos(1, sp, deg(13, STOA_SKY)); S.col(1, C("#ff8a50"), 0.16 * gold + 0.18 * St.flare);
    // ---- THE FLARE (722-732): soft blooms strung along the ridge crest at the sun's bearing (they ride just above the saddle)
    const sb = Math.atan2(Sun.dir.z, Sun.dir.x), elF = Math.max(Sun.el, ridgeEl(sb) + 0.45) * D2R;
    const right = V2.set(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
    const fp = new THREE.Vector3(Math.cos(sb) * Math.cos(elF), Math.sin(elF), Math.sin(sb) * Math.cos(elF)).multiplyScalar(STOA_SKY).add(eye);
    [-4.0, -2.0, 0.0, 2.0, 4.0].forEach((o, i) => {
      const q = V3_.copy(fp).addScaledVector(right, STOA_SKY * Math.tan(o * D2R));
      S.pos(2 + i, q, deg(o === 0 ? 4.0 : 2.6 - Math.abs(o) * 0.25, STOA_SKY)); S.col(2 + i, C("#ffe39a"), (o === 0 ? 1.5 : 0.9) * St.flare * (1 - Math.abs(o) * 0.12));
    });
    // ---- the AFTERGLOW band above the ridge round the sun's bearing (the cause stays visible after it has set)
    for (let i = 0; i < 9; i++) {
      const b = sb + (i - 4) * 0.07, el = (ridgeEl(b) + 1.4 - Math.abs(i - 4) * 0.12) * D2R;
      const q = V3_.set(Math.cos(b) * Math.cos(el), Math.sin(el), Math.sin(b) * Math.cos(el)).multiplyScalar(STOA_SKY).add(eye);
      S.pos(7 + i, q, deg(8, STOA_SKY)); S.col(7 + i, i % 2 ? C("#ff8a7a") : C("#ffa060"), 0.12 * K.afterglow * (1 - Math.abs(i - 4) / 6));
    }
    S.commit(gold + K.afterglow + St.flare > 0.003);
    // ---- the bay haze (warm before, cool violet after)
    const hc = C("#ffc8a0").lerp(C("#9a8ad8"), Sun.k);
    for (let i = 0; i < 7; i++) this.haze.col(i, hc, 0.06 * K.haze);
    this.haze.commit(K.haze > 0.003);
    // ---- THE TORCH: flares up 722-728 (overshoot) and flickers softly after (flick: 4-frame holds, eased between them)
    const k0 = Math.floor(f / 4), u = smooth(f / 4 - k0), fl = (kk: number) => 0.6 * Math.sin(kk * 1.7) + 0.4 * Math.sin(kk * 2.9 + 1);
    const flick = St.torch > 0 ? fl(k0) + (fl(k0 + 1) - fl(k0)) * u : 0, tk = Math.max(0, St.torch) * (1 + 0.08 * flick);
    const fu = this.flameU;
    (fu.uS.value as THREE.Vector2).set(0.32 * Math.min(1.15, 0.55 + 0.45 * tk), 0.5 * tk);
    fu.uK.value = Math.min(1, tk * 1.4); fu.uT.value = t;
    this.flame.visible = tk > 0.01;
    const tc = C("#ffb04a");
    this.torch.col(0, C("#fff0b0"), 1.0 * tk); this.torch.col(1, tc, 0.7 * tk); this.torch.col(2, C("#ff9a40"), 0.24 * tk);
    this.torch.commit(tk > 0.003);
    this.pool.set(STv(TORCH_L[0] + 0.3, 0.006, TORCH_L[2] + 0.7), 1.8, 1.3, C("#ff9a40"), 0.55 * Math.min(1, tk));
    // ---- sparks: little embers rising + drifting from the flame (each on a period-17 cycle, staggered), only once lit
    const top = STv(TORCH_L[0], TORCH_L[1] + 0.12, TORCH_L[2]), sc = C("#ffd070");
    for (let i = 0; i < 10; i++) {
      const ph = ((f - 722) / 17 + hsh(i, 3)) % 1, live = f >= 722 ? 1 : 0;
      const p = V3_.set(top.x + 0.12 * (hsh(i, 1) - 0.5) + 0.05 * Math.sin(ph * 6 + i), top.y + 0.55 * ph, top.z + 0.06 * (hsh(i, 2) - 0.5));
      this.sparks.pos(i, p); this.sparks.col(i, sc, live * Math.min(1, tk) * 0.9 * smooth(ph / 0.15) * (1 - smooth((ph - 0.55) / 0.45)) * guardAt(p, cam, who, f));
    }
    this.sparks.commit(tk > 0.01);
    void FPS;
  }
}

// ================================================================ THE PHOTO BOOTH
export class BoothFx extends PlaceFx {}
