// OWNER: agent a (sets + looks). The HOME (shots 1-2, 7), THROAT (3), NURSERY (4, 6) and BABY (5) visible-light layers (see lightfx.ts). All
// NOINK, additive, deterministic (pure functions of t; HOME's of the LOOP clock tLoop(f), identical at 1039 -> 0); every colour holds
// >= 4 frames (never a strobe); faces + text guarded (shaft guards + cylinders round every character); backgrounds stay SHARP (glows +
// thin haze, never a veil). World coordinates (the place origins from story.ts). `sun` = the unit vector TOWARD the shot's sun.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { Shaft, Motes, Glows, Pool, Caustics } from "./lightfx_kit";
import { HOME, THROAT, NURSERY, BABY, TOTAL, BEAN_HEAD_Y, TABLE_L, WINDOW_L, WINDOW_W, WINDOW_H, BEANN_L, BABY_L, RIVER_Y, ROCK_HIGH_L, TEAT_L, WIND_TOP_L, BLOB_REST_L, throatAt, turnAt, babyAt } from "./story";

const W3 = (o: readonly number[], x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
/** THE LOOP clock: a smooth back-and-forth "time" that is identical at f = 0 and f = 1040 (HOME layers only) */
const tLoop = (f: number) => (TOTAL / (2 * Math.PI) / 30) * Math.sin((2 * Math.PI * (((f % TOTAL) + TOTAL) % TOTAL)) / TOTAL);

class PlaceFx {
  root = new THREE.Group();
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
  hide() { this.root.visible = false; }
}

// ================================================================ HOME: the low golden sun over the picnic
export class HomeFx extends PlaceFx {
  private sh: Shaft; private mo: Motes; private gl: Glows;
  constructor() {
    super();
    this.sh = new Shaft(this.root, 20); this.mo = new Motes(this.root, this.sh, 170, 41, 0.9);
    this.sh.room([HOME[0] - 6, HOME[1] + 0.02, HOME[2] - 6], [HOME[0] + 6, HOME[1] + 4, HOME[2] + 3], [HOME[0], 0, HOME[2]]);
    this.sh.shape([0.6, 1.0], 0.08, 0.12, 0.6);
    this.sh.cyl([[HOME[0], HOME[2], 0.42, BEAN_HEAD_Y + 0.4]]); this.sh.front(0.3);
    this.sh.guard([[HOME[0], BEAN_HEAD_Y, HOME[2], 0.38], [HOME[0] + TABLE_L[0], TABLE_L[1] + 0.25, HOME[2] + TABLE_L[2], 0.32]]);
    this.gl = new Glows(this.root, [{ p: new THREE.Vector3(), s: 1 }], 2, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const tl = tLoop(f), d = sun.clone().multiplyScalar(-1);
    // a long low shaft raking across the picnic from the sun's side (its haze faint: the motes carry it)
    const c = W3(HOME, 0.2, 0.9, -0.3).addScaledVector(d, -4.5);
    this.sh.cone(c, d, 9, 2.0, 2.4, 0.85); this.sh.look(C(1.0, 0.72, 0.42), 0.2 * K.haze, tl);
    this.mo.follow(this.sh); this.mo.look(C(1.4, 1.05, 0.6), 0.9 * K.motes, tl);
    // the warm bloom round the sun disc (far away along the sun direction; the hills occlude it)
    this.gl.pos(0, cam.position.clone().addScaledVector(sun, 900), 420); this.gl.col(0, C(1.0, 0.72, 0.4), 0.55 * K.sun); this.gl.commit(K.sun > 0.01);
  }
}

// ================================================================ THROAT: warm low shaft from the front-right, motes, sign glows, the slam puff
export class ThroatFx extends PlaceFx {
  private sh: Shaft; private mo: Motes; private gl: Glows;
  private static SIGNS = [W3(THROAT, 0.62, 0.86, 0.0), W3(THROAT, -0.42, 0.86, 0.0)];
  constructor() {
    super();
    this.sh = new Shaft(this.root, 20); this.mo = new Motes(this.root, this.sh, 140, 77, 0.8);
    this.sh.room([THROAT[0] - 1.4, 0.3, -1.2], [THROAT[0] + 2.0, 4.6, 0.0], [THROAT[0], 0, 0]);
    this.sh.shape([0.55, 1.0], 0.1, 0.1, 0.6);
    this.sh.guard([[...W3(THROAT, BLOB_REST_L[0], BLOB_REST_L[1], BLOB_REST_L[2]).toArray(), 0.3] as [number, number, number, number], [THROAT[0] + 0.62, 0.86, 0, 0.6], [THROAT[0] - 0.42, 0.86, 0, 0.6], [THROAT[0] - 0.1, 2.2, -0.35, 0.4]]);
    // glows: 0-1 the sign halos (tucked behind the boards), 2-9 the SLAM dust puff ring round the windpipe hole
    const items = [...ThroatFx.SIGNS.map((p) => ({ p, s: 1.25, bias: -0.12 }))];
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; items.push({ p: W3(THROAT, WIND_TOP_L[0] + 0.42 * Math.cos(a), WIND_TOP_L[1] + 0.06, WIND_TOP_L[2] + 0.3 * Math.sin(a)), s: 0.3, bias: 0 }); }
    this.gl = new Glows(this.root, items, 0.4, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const S = throatAt(id, t), d = sun.clone().multiplyScalar(-1);
    const c = W3(THROAT, 0.6, 2.9, -0.5).addScaledVector(d, -2.2);
    this.sh.cone(c, d, 4.4, 0.75, 1.0, 0.85); this.sh.look(C(1.0, 0.75, 0.5), 0.22 * K.shaft, t);
    this.mo.follow(this.sh); this.mo.look(C(1.3, 1.0, 0.65), 0.8 * K.motes, t);
    this.gl.col(0, C(0.35, 0.6, 1.0), 0.55 * K.glow * S.airSign); this.gl.col(1, C(1.0, 0.55, 0.25), 0.55 * K.glow * S.foodSign);
    const puff = Math.max(0, Math.min(1, S.slamHit)) * (f >= 455 && f < 470 ? 1 : 0);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2, r = 0.42 + 0.25 * Math.max(0, Math.min(1, (f - 455) / 10)); this.gl.pos(2 + k, W3(THROAT, WIND_TOP_L[0] + r * Math.cos(a), WIND_TOP_L[1] + 0.06, WIND_TOP_L[2] + 0.3 * (r / 0.42) * Math.sin(a))); this.gl.col(2 + k, C(1.0, 0.92, 0.8), 0.35 * puff); }
    this.gl.commit(true);
  }
}

// ================================================================ NURSERY: the window-shaped shaft born by the curtain fling, the slit, motes, the pool, the meme backlight
export class NurseryFx extends PlaceFx {
  private sh: Shaft; private slit: Shaft; private mo: Motes; private pool: Pool; private gl: Glows;
  constructor() {
    super();
    const room: [THREE.Vector3Tuple, THREE.Vector3Tuple, THREE.Vector3Tuple] = [[NURSERY[0] - 2.0, 0.01, NURSERY[2] + WINDOW_L[2] - 0.02], [NURSERY[0] + 2.25, 2.85, NURSERY[2] + 1.5], [NURSERY[0], 0, 0]];
    this.sh = new Shaft(this.root, 28); this.sh.room(...room); this.sh.shape([0.7, 1.0], 0.03, 0.34, 0.35);
    this.slit = new Shaft(this.root, 16); this.slit.room(...room); this.slit.shape([0.55, 1.0], 0.03, 0.15, 0.3);
    this.mo = new Motes(this.root, this.sh, 220, 93, 1.0);
    const bean: [number, number, number, number] = [NURSERY[0] + BEANN_L[0], NURSERY[2] + BEANN_L[2], 0.4, 1.75];
    const guards: [number, number, number, number][] = [[NURSERY[0] + BEANN_L[0], 1.34, NURSERY[2] + BEANN_L[2], 0.2], [NURSERY[0] + BABY_L[0], BABY_L[1] + 0.42, NURSERY[2] + BABY_L[2], 0.17]];
    // (QA-B fix 5) + the jealous PEEK spot behind the crib's back rail (cast PEEK: x CRIB_L - 0.35, z -1.08): never washed out by the shaft
    const peek: [number, number, number, number] = [NURSERY[0] + BABY_L[0] - 0.35, NURSERY[2] - 1.08, 0.32, 1.45];
    guards.push([peek[0], 1.15, peek[1], 0.22]);
    for (const s of [this.sh, this.slit]) { s.cyl([bean, [NURSERY[0] + BABY_L[0], NURSERY[2] + BABY_L[2], 0.3, BABY_L[1] + 0.6], peek]); s.guard(guards); s.front(0.6); }
    this.pool = new Pool(this.root);
    this.gl = new Glows(this.root, [{ p: W3(NURSERY, BABY_L[0], BABY_L[1] + 0.45, BABY_L[2] - 0.05), s: 2.1, bias: -0.3 }, { p: W3(NURSERY, WINDOW_L[0], WINDOW_L[1] + 0.1, WINDOW_L[2] + 0.05), s: 2.2, bias: 0.05 }], 0.5, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const T = turnAt(id, t), open = Math.max(0, Math.min(1, T.open)), d = sun.clone().multiplyScalar(-1);
    const win = W3(NURSERY, WINDOW_L[0], WINDOW_L[1], WINDOW_L[2] + 0.12), U = new THREE.Vector3(1, 0, 0), V = new THREE.Vector3(0, 1, 0);
    const len = (WINDOW_L[1] + WINDOW_H / 2) / Math.max(0.2, -d.y) + 0.4;
    // THE SHAFT: two panes (the glazing bar between them), growing with the curtains' opening (never a pop)
    this.sh.windows(win, U, V, WINDOW_W * 0.44 * (0.25 + 0.75 * open), WINDOW_H * 0.92, 2, WINDOW_W * 0.5 * (0.3 + 0.7 * open), d, len, 0.5);
    this.sh.look(C(1.0, 0.76, 0.46), 2.6 * K.shaft * open, t); // (cam pass) stronger: THE TURN's effect must read
    // THE SLIT while shut: a hairline shaft through the gap
    this.slit.windows(win, U, V, 0.07, WINDOW_H * 0.9, 1, 0.07, d, len, 0.6); this.slit.look(C(1.0, 0.72, 0.38), 0.6 * K.slit * (1 - open), t);
    // dust motes swirling in the new light
    const dust = id === 4 ? T.dust : 1;
    this.mo.follow(this.sh); this.mo.look(C(1.5, 1.15, 0.7), 1.1 * K.motes * dust * open, t);
    // the warm pool where the light lands (the floor patch), stretched along the light
    const hit = win.clone().addScaledVector(d, (WINDOW_L[1] - 0.05) / Math.max(0.2, -d.y)); hit.y = 0.008;
    this.pool.set(hit, 0.95, 0.55, C(1.0, 0.7, 0.38), 0.4 * K.shaft * open); this.pool.mesh.rotation.z = Math.atan2(-d.z, d.x);
    // the meme backlight (a hot rim behind baby BEAN, tucked behind the card) + the window's bloom
    this.gl.col(0, C(1.0, 0.78, 0.45), id === 6 ? 0.8 * K.glow : 0.12 * K.glow * open);
    this.gl.col(1, C(1.0, 0.8, 0.5), 0.3 * K.glow * open + 0.08 * K.slit * (1 - open));
    this.gl.commit(K.glow > 0.01 || K.slit > 0.01);
  }
}

// ================================================================ BABY: milky haze, caustic glints on the milk river, motes
export class BabyFx extends PlaceFx {
  private sh: Shaft; private mo: Motes; private ca: Caustics; private gl: Glows;
  constructor() {
    super();
    this.sh = new Shaft(this.root, 20); this.mo = new Motes(this.root, this.sh, 150, 57, 0.85);
    this.sh.room([BABY[0] - 1.2, 0.4, -1.4], [BABY[0] + 1.9, 4.5, 0.0], [BABY[0], 0, 0]);
    this.sh.shape([0.55, 1.0], 0.1, 0.1, 0.6);
    this.sh.guard([[BABY[0] + ROCK_HIGH_L[0], ROCK_HIGH_L[1], ROCK_HIGH_L[2], 0.35], [BABY[0] + TEAT_L[0], TEAT_L[1], TEAT_L[2], 0.3]]);
    this.ca = new Caustics(this.root, 64); this.ca.place(W3(BABY, -0.1, RIVER_Y + 0.025, -0.6), 1.15, 2.4);
    this.gl = new Glows(this.root, [{ p: W3(BABY, TEAT_L[0] - 0.1, TEAT_L[1], TEAT_L[2]), s: 0.9, bias: -0.2 }], 0.4, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const B = babyAt(id, t), d = sun.clone().multiplyScalar(-1);
    const c = W3(BABY, 0.3, 2.6, -0.6).addScaledVector(d, -2.2);
    this.sh.cone(c, d, 4.4, 0.8, 1.0, 0.85); this.sh.look(C(1.0, 0.85, 0.65), 0.07 * K.shaft, t);
    this.mo.follow(this.sh); this.mo.look(C(1.3, 1.15, 0.9), 0.6 * K.motes, t);
    this.ca.look(C(1.0, 0.95, 0.85), 0.32 * K.caustic * (0.25 + 0.75 * B.milk), t);
    this.gl.col(0, C(1.0, 0.92, 0.8), 0.35 * K.glow); this.gl.commit(K.glow > 0.01);
  }
}
