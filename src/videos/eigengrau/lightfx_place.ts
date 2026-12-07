// OWNER: agent a (sets + looks). The HOME (shots 1, 3, 5-8), LIDS (2) and EYE (4) visible-light layers (see lightfx.ts). All NOINK,
// additive, deterministic (pure functions of t; HOME's of the LOOP clock tLoop(f) whenever THE LOOP can see them: periods dividing 1168);
// every colour holds >= 4 frames (never a strobe); faces + text guarded; backgrounds stay SHARP (glows + thin haze, never a veil). Haze +
// shafts never wash a character out or lay a seam across a face: a keep-out cylinder round BEAN (cast headAt) + per-ray guards on his
// head, THE BLACK TEE (shirtAt) and the BLACK chip / GREY swatch (they stay TRUE BLACK / their own grey: never haze, glow or bloom over
// them); the eye's hero + brain bean + scientist guarded likewise. World coordinates; `sun` = the unit vector TOWARD the shot's sun.
//   HomeFx  dusk: the hairline SLIT shaft (K.slit, only while shut), THE LAMP (a soft glow on the shade, a warm wash on the wall behind it,
//           a pool on the nightstand + floor); THE TURN: the window-shaped SHAFT (two panes: the glazing bar prints into it) growing with
//           turnAt.open (never a pop) + dust motes (turnAt.dust) + the warm floor pool where it lands + a bloom on the window; THE PEAK: a
//           hot backlight rim tucked BEHIND BEAN's head (depth-hidden by his card: only a halo shows).
//   LidsFx  a warm-pink glow through the lid rims (top-centre/right + bottom: never in the watermark corner), faint sparkle glints on the
//           fuzz from 66 (lidsAt.spark; each a smooth swell, seeded; behind the chip: it occludes them).
//   EyeFx   retina: the LOW warm glow pouring through the pupil gate behind the camera (a soft cone over the field), motes in it, a faint
//           grey-violet haze over the far rows (big soft glows + a thin mist layer); the POP halo behind the hero's mitt (535), the spark's
//           warm light on the floor + cable during THE RIDE (sparkAt); hq: the pendant lamp's bulb glow + its floor pool, the porthole's
//           glow, the monitor's cool spill on the wall round it, THE SIREN's sweeping red beam (eyeAt.siren / sph: a turning beam, never a
//           strobe) + its dome glow.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { Shaft, Motes, Glows, Pool, Mist, WallWash } from "./lightfx_kit";
import {
  HOME, LIDS, EYE, TOTAL, WINDOW_L, WINDOW_W, WINDOW_H, ROOM_WALL_Z, LAMP_L, CHIP_BLACK_L, CHIP_GREY_L, GATE_L, HERO_L, MONITOR_L, MONITOR_W,
  MONITOR_H, SIREN_L, BRAINB_L, HQ_Y, LIDS_SCREEN_L, SHIRT_UP_L, turnAt, eyeAt, lidsAt, sparkAt, heroMitt, loopF,
} from "./story";
import { headAt, sciAt } from "./cast";
import { shirtAt, teeScale } from "./props";

const W3 = (o: readonly number[], x: number, y: number, z: number) => new THREE.Vector3(o[0] + x, o[1] + y, o[2] + z);
const C = (r: number, g: number, b: number) => new THREE.Color(r, g, b);
/** THE LOOP clock: a smooth back-and-forth "time" identical at f = 0 and f = 1168 (HOME layers seen by the loop) */
const tLoop = (f: number) => (TOTAL / (2 * Math.PI) / 30) * Math.sin((2 * Math.PI * loopF(f)) / TOTAL);
const G4 = (v: readonly number[], r: number): [number, number, number, number] => [v[0], v[1], v[2], r];

class PlaceFx {
  root = new THREE.Group();
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
  hide() { this.root.visible = false; }
}

// ================================================================ HOME: the slit + the lamp at dusk; THE TURN's shaft; the peak's rim
export class HomeFx extends PlaceFx {
  private sh: Shaft; private slit: Shaft; private mo: Motes; private pool: Pool; private gl: Glows; private wash: Pool; private lampPool: Pool;
  constructor() {
    super();
    const room: [THREE.Vector3Tuple, THREE.Vector3Tuple, THREE.Vector3Tuple] = [[HOME[0] - 2.28, 0.01, HOME[2] + ROOM_WALL_Z + 0.02], [HOME[0] + 2.18, 3.28, HOME[2] + 4.5], [HOME[0], 0, 0]];
    this.sh = new Shaft(this.root, 28); this.sh.room(...room); this.sh.shape([0.62, 1.0], 0.03, 0.32, 0.35);
    this.slit = new Shaft(this.root, 16); this.slit.room(...room); this.slit.shape([0.5, 1.0], 0.03, 0.14, 0.3);
    this.mo = new Motes(this.root, this.sh, 240, 93, 1.0);
    this.pool = new Pool(this.root); this.lampPool = new Pool(this.root);
    // the lamp's warm wash on the back wall: a Pool stood upright against the wall
    this.wash = new Pool(this.root); this.wash.mesh.rotation.set(0, 0, 0);
    // glows: 0 the lamp shade, 1 the window bloom, 2 THE PEAK's backlight rim (behind BEAN's head)
    this.gl = new Glows(this.root, [
      { p: W3(HOME, LAMP_L[0], LAMP_L[1] + 0.02, LAMP_L[2]), s: 0.55, bias: 0.05 },
      { p: W3(HOME, WINDOW_L[0], WINDOW_L[1] + 0.1, WINDOW_L[2] + 0.05), s: 2.4, bias: 0.05 },
      { p: W3(HOME, 0, 1.5, 0), s: 1.9, bias: -0.35 },
      { p: W3(HOME, SHIRT_UP_L[0], SHIRT_UP_L[1] - 0.38, SHIRT_UP_L[2]), s: 1.9, bias: -0.25 },
    ], 0.5, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const T = turnAt(id, t), open = Math.max(0, Math.min(1, T.open)), d = sun.clone().multiplyScalar(-1);
    const loopy = id === 1 || id === 3 || id === 8, tc = loopy ? tLoop(f) : t;
    // guards: BEAN (a keep-out cylinder + his head), the BLACK chip + GREY swatch, THE BLACK TEE (wherever it is)
    const hd = headAt(id, t, "bean"), Sh = shirtAt(id, t), sp = Sh.P, ts = teeScale(id, f);
    const cyl: [number, number, number, number] = [hd[0], hd[2], 0.42, hd[1] + 0.45];
    // (QA-B 2) a TIGHT guard on the tee: its own silhouette stays true black while the golden beam shows right round it
    const guards: [number, number, number, number][] = [G4(hd, 0.2), G4(W3(HOME, CHIP_BLACK_L[0], (CHIP_BLACK_L[1] + CHIP_GREY_L[1]) / 2, CHIP_BLACK_L[2]).toArray(), 0.24), G4([sp[0], sp[1] - 0.36 * ts, sp[2]], -0.33 * ts)];
    // (front 1.6: no haze anywhere between the lens and BEAN: the beam never veils his legs / face)
    for (const s of [this.sh, this.slit]) { s.cyl([cyl]); s.guard(guards); s.front(1.6); }
    const win = W3(HOME, WINDOW_L[0], WINDOW_L[1], WINDOW_L[2] + 0.12), U = new THREE.Vector3(1, 0, 0), V = new THREE.Vector3(0, 1, 0);
    const len = (WINDOW_L[1] + WINDOW_H / 2) / Math.max(0.15, -d.y) + 0.4;
    // THE SHAFT: two panes (the glazing bar between them), growing with the curtains' opening (never a pop)
    this.sh.windows(win, U, V, WINDOW_W * 0.44 * (0.25 + 0.75 * open), WINDOW_H * 0.92, 2, WINDOW_W * 0.5 * (0.3 + 0.7 * open), d, len, 0.45);
    this.sh.look(C(1.0, 0.74, 0.42), 3.2 * K.shaft * open, t);
    // THE SLIT while shut: a hairline shaft through the gap
    this.slit.windows(win, U, V, 0.06, WINDOW_H * 0.9, 1, 0.06, d, len, 0.6); this.slit.look(C(1.0, 0.7, 0.36), 0.7 * K.slit * Math.max(0, 1 - open / 0.35), tc);
    // dust motes swirling in the new light
    const dust = id === 5 ? T.dust : 1;
    this.mo.follow(this.sh); this.mo.look(C(1.5, 1.12, 0.66), 1.15 * K.motes * dust * open, t);
    // the warm pool where the light lands (stretched along the light)
    const hit = win.clone().addScaledVector(d, (WINDOW_L[1] - 0.1) / Math.max(0.15, -d.y)); hit.y = 0.008;
    this.pool.set(hit, 1.05, 0.6, C(1.0, 0.66, 0.34), 0.42 * K.shaft * open); this.pool.mesh.rotation.z = Math.atan2(-d.z, d.x);
    // THE LAMP: the wall wash (upright pool on the wall), the nightstand + floor pool, the shade glow (weaker once the sun is in)
    const lampK = K.lamp;
    this.wash.set(W3(HOME, LAMP_L[0], LAMP_L[1] + 0.12, ROOM_WALL_Z + 0.012), 0.75, 0.6, C(1.0, 0.62, 0.3), 0.55 * lampK);
    this.lampPool.set(W3(HOME, LAMP_L[0], 0.008, LAMP_L[2] + 0.35), 0.6, 0.42, C(1.0, 0.6, 0.3), 0.3 * lampK);
    this.gl.col(0, C(1.0, 0.7, 0.38), 0.7 * lampK);
    this.gl.col(1, C(1.0, 0.78, 0.48), 0.32 * K.glow * open + 0.05 * K.slit * (1 - open));
    // THE PEAK's backlight rim: tucked behind his head (his card hides the core: only the halo round him shows)
    this.gl.pos(2, new THREE.Vector3(hd[0], hd[1] + 0.12, hd[2] - 0.05));
    this.gl.col(2, C(1.0, 0.7, 0.36), id === 7 ? 0.5 * K.glow : 0);
    // (QA-B 2) THE TEE IN THE SUN: a hot golden halo tucked BEHIND the held-up tee (depth-hidden by it: only a sunlit rim shows round it)
    this.gl.pos(3, new THREE.Vector3(sp[0], sp[1] - 0.36 * ts, sp[2]));
    this.gl.col(3, C(1.0, 0.72, 0.36), (id === 5 || id === 6) ? 1.5 * K.shaft * open * Math.max(0, Math.min(1, Sh.held)) : 0);
    this.gl.commit(true);
  }
}

// ================================================================ LIDS: the warm glow through the lid rims + faint sparkle glints
const LIDS_SPARK: [number, number, number][] = [[-0.62, 2.05, 0.0], [0.58, 2.1, 0.31], [-0.35, 1.0, 0.57], [0.65, 0.95, 0.13], [-0.75, 1.55, 0.82], [0.05, 2.25, 0.45], [-0.15, 0.82, 0.71], [0.78, 1.75, 0.92]];
export class LidsFx extends PlaceFx {
  private gl: Glows;
  constructor() {
    super();
    const z = LIDS_SCREEN_L[2] + 0.35;
    this.gl = new Glows(this.root, [
      { p: W3(LIDS, 0.15, 2.35, -0.6), s: 1.5 }, { p: W3(LIDS, 0.6, 2.3, -0.6), s: 1.1 }, { p: W3(LIDS, 0.0, 0.62, -0.6), s: 1.6 },
      ...LIDS_SPARK.map(([x, y]) => ({ p: W3(LIDS, x, y, z), s: 0.16 })),
    ], 0.3, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const L = lidsAt(id, t), br = 0.85 + 0.15 * L.breathe;
    this.gl.col(0, C(1.0, 0.55, 0.5), 0.22 * K.glow * br); this.gl.col(1, C(1.0, 0.55, 0.5), 0.16 * K.glow * br); this.gl.col(2, C(1.0, 0.55, 0.5), 0.18 * K.glow * br);
    LIDS_SPARK.forEach(([, , ph], i) => {
      const s = Math.sin(Math.PI * 2 * (f / 22 + ph)), k = s > 0 ? s * s : 0;   // a smooth swell (~11 frames up + down), seeded phase
      this.gl.col(3 + i, C(0.95, 0.95, 1.05), 0.55 * L.spark * k);
    });
    this.gl.commit(true);
  }
}

// ================================================================ EYE: the pupil glow, haze, motes, POP + spark light; HQ lamp + siren
export class EyeFx extends PlaceFx {
  private cone: Shaft; private mo: Motes; private mist: Mist; private gl: Glows; private sparkPool: Pool;
  private siren: Shaft; private hqPool: Pool; private wash: WallWash;
  constructor() {
    super();
    this.cone = new Shaft(this.root, 22);
    this.cone.room([EYE[0] - 7, 0.01, EYE[2] - 8], [EYE[0] + 7, 4.5, EYE[2] + GATE_L[2] - 0.05], [EYE[0], 0, EYE[2]]);
    this.cone.shape([0.55, 1.0], 0.12, 0.16, 0.55);
    this.mo = new Motes(this.root, this.cone, 260, 41, 1.1);
    this.mist = new Mist(this.root, W3(EYE, 0, 0, -3.6), 13, 7.5, 0.25, 1.2, 3);
    this.sparkPool = new Pool(this.root);
    this.siren = new Shaft(this.root, 16);
    this.siren.room([EYE[0] - 3.2, HQ_Y + 0.01, EYE[2] - 24.0], [EYE[0] + 3.2, HQ_Y + 3.8, EYE[2] - 20.5], [EYE[0], 0, EYE[2]]);
    this.siren.shape([0.6, 1.0], 0.05, 0.2, 0.25);
    this.hqPool = new Pool(this.root);
    this.wash = new WallWash(this.root, W3(EYE, MONITOR_L[0], MONITOR_L[1], -24.0 + 0.005), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), MONITOR_W + 0.26, MONITOR_H + 0.26, 0.45);
    // glows: 0-3 the far-row haze, 4 the POP halo (behind the mitt), 5 the spark's light, 6 the pendant bulb, 7 the porthole, 8 the siren dome
    this.gl = new Glows(this.root, [
      { p: W3(EYE, -2.6, 0.9, -4.5), s: 5.5 }, { p: W3(EYE, 2.4, 0.9, -5.0), s: 5.5 }, { p: W3(EYE, 0.0, 1.4, -6.8), s: 7.0 }, { p: W3(EYE, 0.9, 2.6, -8.4), s: 4.5 },
      { p: new THREE.Vector3(...heroMitt(4, 535 / 30)), s: 0.55, bias: -0.12 },
      { p: new THREE.Vector3(), s: 0.7, bias: -0.08 },
      { p: W3(EYE, 0.2, HQ_Y + 3.06, -22.3), s: 0.6, bias: 0.05 }, { p: W3(EYE, 1.9, HQ_Y + 2.55, -23.95), s: 1.1, bias: 0.05 },
      { p: W3(EYE, SIREN_L[0], SIREN_L[1], SIREN_L[2]), s: 0.5, bias: 0.04 },
    ], 0.5, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const E = eyeAt(id, t), d = sun.clone().multiplyScalar(-1);
    const hero = W3(EYE, HERO_L[0], HERO_L[1], HERO_L[2]), hh: [number, number, number, number] = [hero.x, hero.y + 0.22, hero.z, 0.16];
    const bb = W3(EYE, BRAINB_L[0], BRAINB_L[1], BRAINB_L[2]), sc = sciAt(id, t);
    // THE PUPIL GLOW: a soft warm cone from the gate down the field (the camera may sit inside it: the near fade + cap keep it a glow)
    const gate = W3(EYE, GATE_L[0], GATE_L[1], GATE_L[2] - 0.1);
    this.cone.cyl([[hero.x, hero.z, 0.16, hero.y + 0.34]]); this.cone.guard([hh]); this.cone.front(0.3);
    this.cone.cone(gate, d, 15, 0.45, 5.0, 0.9); this.cone.look(C(1.0, 0.72, 0.45), 0.12 * K.glow, t);
    this.mo.follow(this.cone); this.mo.look(C(1.3, 1.0, 0.7), 0.75 * K.motes, t);
    // the far-row haze (grey-violet: the "never black" air) + a thin mist layer over the back rows
    for (let i = 0; i < 4; i++) this.gl.col(i, C(0.42, 0.4, 0.62), 0.09 * K.haze);
    this.mist.holes([[hero.x, hero.z, 0.6]]); this.mist.look(C(0.5, 0.48, 0.72), 0.06 * K.haze, t);
    // POP: a warm halo behind the hero's mitt (535), never over his face (it sits behind his card)
    this.gl.pos(4, new THREE.Vector3(...heroMitt(id, t))); this.gl.col(4, C(1.2, 0.95, 0.55), 0.45 * Math.max(0, E.pop) + 0.3 * E.spark);
    // THE RIDE: the spark's warm light travelling with it (+ a pool on the floor while it runs along the gutter)
    const S = sparkAt(id, t);
    if (S.on) { this.gl.pos(5, new THREE.Vector3(...S.P)); this.gl.col(5, C(1.0, 0.85, 0.5), 0.45 * S.s); const low = Math.max(0, 1 - (S.P[1] - EYE[1]) / 0.8); this.sparkPool.set(new THREE.Vector3(S.P[0], EYE[1] + 0.01, S.P[2]), 0.6, 0.6, C(1.0, 0.8, 0.45), 0.35 * S.s * low); }
    else { this.gl.col(5, C(0, 0, 0), 0); this.sparkPool.set(new THREE.Vector3(), 0.1, 0.1, C(0, 0, 0), 0); }
    // HQ: the pendant bulb + its pool, the porthole, the monitor's cool spill, THE SIREN (dome glow + the sweeping beam)
    this.gl.col(6, C(1.0, 0.82, 0.55), 0.6 * K.lamp); this.gl.col(7, C(1.0, 0.75, 0.45), 0.3 * K.lamp);
    this.hqPool.set(W3(EYE, 0.2, HQ_Y + 0.01, -22.3), 1.5, 1.2, C(1.0, 0.7, 0.42), 0.22 * K.lamp);
    this.wash.look(C(0.55, 0.62, 0.8), 0.18 * K.lamp);
    const sk = K.siren * E.siren, a = E.sph;
    this.gl.col(8, C(1.4, 0.25, 0.15), sk * (0.55 + 0.25 * Math.cos(a)));
    const sp = W3(EYE, SIREN_L[0], SIREN_L[1] + 0.02, SIREN_L[2]), sd = new THREE.Vector3(Math.sin(a), 0.06, Math.cos(a)).normalize();
    this.siren.cyl([[bb.x, bb.z, 0.32, bb.y + 1.2], [sc[0], sc[2], 0.32, sc[1] + 1.5]]); this.siren.guard([[bb.x, bb.y + 0.75, bb.z, 0.32], [sc[0], sc[1] + 1.2, sc[2], 0.3]]); this.siren.front(0.4);
    this.siren.cone(sp.clone().addScaledVector(sd, 0.08), sd, 3.2, 0.07, 0.6, 0.7); this.siren.look(C(1.0, 0.18, 0.12), 0.35 * sk, t);
    this.gl.commit(true);
  }
}
