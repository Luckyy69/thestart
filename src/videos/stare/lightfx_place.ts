// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash) + lightfx_stkit.ts (WallSweep: THE BEACON's rotating red sweep). Rules: every
// glow / haze / beam / sweep is FEATHERED (no hard shaft lines); the sun bloom is a DEPTH-TESTED billboard (a head simply hides it: never a
// veil, never a dark disc: every layer only ADDS light); hazes keep faces, "?", "AT ME!", "WRONG", the guard's sign + FOLLOW clean (tight
// per-ray guards, or the volume ends behind them). (started from itch lightfx_place: ParkFx -> PlazaFx, BrainFx, + LabFx)
// TIME: the plaza is in THE LOOP: its drift runs on a LOOP-SAFE clock (plazaT: one slow sine per loop, equal at 0 and 732); GAZE HQ + THE
// LAB (hard cuts both sides) run on t.
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import type { FK } from "./lightfx";
import {
  PLAZA, BRAIN, LAB, LOOP_N, cycSin, smooth, BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, EYE_WIN_C, EYE_WIN_D, DIAL_C, DIAL_R, GUARD_DESK_C, DESK_W, DESK_D,
  DESK_TOP, LAB_X0, LAB_X1, LAB_BACK_Z, LAB_FRONT_Z, LAB_CEIL, LAB_WIN_C, LAB_WIN_W, LAB_WIN_H, BAR_C, BAR_W, BAR_H, BEAN_HEAD_SIT, STATUE_C,
} from "./story";
import { headAt, signAt } from "./cast";
import { guardSignAt } from "./cast_st_chars";
import { dialBodyAt, beaconAt, barBodyAt, statueAt } from "./body";
import { PLAZA_LANTERNS, GAP_X0, GAP_X1, BAL_Z } from "./sets_plaza";
import { BRAIN_SUN_P, BRAIN_SUN_D, BR_DOME_TOP, BR_WALL_TOP, VIEW_LANTERN } from "./sets_brain";
import { LAB_LAMP, LAB_PANELS, LAB_SUN_P, LAB_SUN_D } from "./sets_lab";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";
import { WallSweep } from "./lightfx_stkit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => V(PLAZA[0] + x, PLAZA[1] + y, PLAZA[2] + z);
const WB = (x: number, y: number, z: number) => V(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
const WL = (x: number, y: number, z: number) => V(LAB[0] + x, LAB[1] + y, LAB[2] + z);
const v3 = (a: readonly number[]) => V(a[0], a[1], a[2]);
/** the plaza's loop-safe drift clock: one slow sine per loop (equal at 0 and 732) */
export const plazaT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
type G4 = [number, number, number, number];
const g4 = (v: readonly number[] | null | undefined, r: number): G4 => (v ? [v[0], v[1], v[2], r] : [0, 0, 0, 0]);
const OFF = C("#000000");

/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame (glows fade there) */
const _pc = new THREE.Vector3();
const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** 0..1 how far a world point sits inside the HOOK-TEXT band (top 10-38 % of the frame) */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y + rad - 0.2) / 0.1);
};

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}

// ============================================================================ THE PLAZA
/** THE PLAZA (1, 5; "golden" = THE LOOP).
 *  THE SUN's BLOOM round the visible disc (a core + a wide soft halo, depth-tested; never under the hook text 0-75 nor at THE LOOP's
 *  landing), a FEATHERED golden HAZE in the valley air beyond the balustrade, drifting in through THE OVERLOOK and fading out BEHIND the
 *  statue (nothing in front of a face), dust MOTES drifting in the golden band round BEAN + the statue (loop-safe), the lanterns' small warm
 *  glows (a gentle loop-safe flicker), a faint warm sun spill along the band on the paving. */
export class PlazaFx extends Base {
  private haze = new Shaft(this.root, 22); private moteBox = new Shaft(this.root, 4); private motes: Motes; private glows: Glows;
  private sunPool = new Pool(this.root);
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 200, 131, 1.0);
    this.glows = new Glows(this.root, [
      { p: V(0, 0, 0), s: 1 }, { p: V(0, 0, 0), s: 1 },                                                     // 0, 1 the sun bloom (placed per frame)
      ...PLAZA_LANTERNS.map((p) => ({ p, s: 0.3, bias: 0.12 })),                                            // 2.. the lantern cores
      ...PLAZA_LANTERNS.map((p) => ({ p, s: 1.0, bias: 0.1 })),                                             // .. the lantern halos
    ], 0.5, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const T = plazaT(f), g = this.glows, nL = PLAZA_LANTERNS.length;
    // the hook guard: softer layers under the hook text in C1hook (0-75 + the glide off it) and at THE LOOP's landing (== frame 0)
    const hk = id === 1 ? smooth((f - 64) / 20) : id === 5 ? 1 - smooth((f - 694) / 22) : 1;
    const Dd = 850, sp = cam.position.clone().addScaledVector(sun, Dd);
    g.pos(0, sp, 2 * Dd * Math.tan(THREE.MathUtils.degToRad(5.5))); g.pos(1, sp, 2 * Dd * Math.tan(THREE.MathUtils.degToRad(15)));
    const ck = 1 - cornerK(cam, sp, 0.25), hb = 1 - hookK(cam, sp, 0.15) * (1 - hk);
    g.col(0, C("#fff0c8"), 0.36 * K.halo * (0.5 + 0.5 * hk) * ck * hb); g.col(1, C("#ff9a60"), 0.24 * K.halo * hk * ck * hb);
    const fl = 0.94 + 0.04 * cycSin(f, 7) + 0.02 * cycSin(f, 19, 0.3);
    PLAZA_LANTERNS.forEach((p, i) => {
      const c = 1 - cornerK(cam, p, 0.06);
      g.col(2 + i, C("#fff0c0"), 0.85 * K.lanterns * fl * c); g.col(2 + nL + i, C("#ffb060"), 0.2 * K.lanterns * fl * c);
    });
    g.commit(true);
    // ---- the guards: BEAN's face, the statue's face, the guard's sign / FOLLOW ----
    const sgn = id === 5 ? (signAt(id, t) ?? guardSignAt(id, t)) : null;
    const guards: G4[] = [g4(headAt(id, t, "bean"), -0.3), id === 5 ? g4(statueAt(id, t).head, -0.26) : [0, 0, 0, 0], g4(sgn, -0.5), [0, 0, 0, 0]];
    // ---- THE HAZE: a feathered golden slab in the valley air, drifting in through the gap, fading out before the statue ----
    const d = V(...sunTravel("plaza")), gx = (GAP_X0 + GAP_X1) / 2, len = 9;
    const c0 = WP(gx, 1.7, BAL_Z).addScaledVector(d, -len * 0.82);
    this.haze.windows(c0, V(1, 0, 0), V(0, 1, 0), (GAP_X1 - GAP_X0) * 1.3, 3.6, 1, (GAP_X1 - GAP_X0) * 1.4, d, len, 0.8);
    this.haze.room([PLAZA[0] - 30, PLAZA[1] + 0.02, PLAZA[2] - 60], [PLAZA[0] + 10, PLAZA[1] + 5, PLAZA[2] + BAL_Z - 0.3], [PLAZA[0], 0, PLAZA[2]]);
    this.haze.shape([0.45, 0.92], 0.15, 0.22, 0.45);
    this.haze.cyl([]); this.haze.front(0); this.haze.guard(guards);
    this.haze.look(C("#ffa878"), 0.75 * K.haze * (0.6 + 0.4 * hk), T);
    // ---- MOTES drifting in the golden band round BEAN + the statue (an invisible box along the sun; loop-safe drift) ----
    const mc = V((BEAN_HEAD_SIT[0] + STATUE_C[0]) / 2, 0, (BEAN_HEAD_SIT[2] + STATUE_C[2]) / 2);
    this.moteBox.windows(WP(mc.x, 1.4, mc.z).addScaledVector(d, -2.2), V(1, 0, 0), V(0, 1, 0), 3.0, 2.4, 1, 3.0, d, 4.8, 0.7);
    this.moteBox.room([PLAZA[0] - 6, PLAZA[1] + 0.1, PLAZA[2] + BAL_Z], [PLAZA[0] + 4, PLAZA[1] + 2.8, PLAZA[2] + 2], [PLAZA[0], 0, PLAZA[2]]);
    this.moteBox.look(OFF, 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#ffe8b8"), 0.85 * K.motes, T);
    // ---- a faint warm sun spill along the golden band on the paving ----
    this.sunPool.set(WP(-1.1, 0.012, -1.4), 1.3, 2.6, C("#ffb070"), 0.07 * K.haze);
    this.sunPool.mesh.rotation.z = Math.atan2(d.x, d.z);
  }
}

// ============================================================================ GAZE HQ
/** GAZE HQ (2, 4).
 *  hq (96-306, 525-533): the eye windows' FEATHERED sun beams + haze + motes (along the brain sun, high, fading out before the lens) + soft
 *    halos, the painted sun's halo through the right eye, the GAZE-O-METER's warm backlight (a wall wash round the dial; it warms to red with
 *    dialAt.lit), a warm pool on the guard's desk (the desk lamp), the view's lantern.
 *  THE TURN (525-533, story alarmAt + LOOK_RAMPS): THE ALARM BEACON: a soft RED rotating SWEEP over the back wall, the floor + the side walls
 *    (WallSweep: two wide feathered lobes from beaconAt, aim = alarmAt.spin; each pass ~5 frames, never a strobe) + a red glow round the dome
 *    (brighter as a lobe swings toward the lens); the hq glows dim (the beams -> 0.2, the practicals -> 0.5). */
export class BrainFx extends Base {
  private beams = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  private dialWash: WallWash; private deskPool = new Pool(this.root); private floorPool = new Pool(this.root); private sweep: WallSweep;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.beams, 160, 53, 0.9);
    this.glows = new Glows(this.root, [
      ...EYE_WIN_C.map((c) => ({ p: WB(c[0], c[1], BR_BACK_Z + 0.06), s: EYE_WIN_D * 1.8, bias: 0.02 })),                    // 0, 1 the eye-window halos
      { p: WB(BRAIN_SUN_P.x, BRAIN_SUN_P.y, BRAIN_SUN_P.z), s: 2 * BRAIN_SUN_D * Math.tan(THREE.MathUtils.degToRad(7.5)), bias: -0.3 }, // 2 the sun's halo
      { p: WB(...VIEW_LANTERN), s: 0.3, bias: 0.1 }, { p: WB(...VIEW_LANTERN), s: 1.0, bias: 0.08 },                           // 3, 4 the view's lantern
      { p: WB(0, 0, 0), s: 0.32, bias: 0.1 }, { p: WB(0, 0, 0), s: 1.3, bias: 0.06 },                                        // 5, 6 the beacon core + halo
    ], 0.4, true);
    const dc = WB(DIAL_C[0], DIAL_C[1], BR_BACK_Z + 0.004);
    this.dialWash = new WallWash(this.root, dc, V(1, 0, 0), V(0, 1, 0), DIAL_R * 1.3, DIAL_R * 1.3, 0.42);
    const yT = BR_WALL_TOP, L = BR_FRONT_Z - BR_BACK_Z;
    this.sweep = new WallSweep(this.root, [
      { c: WB((BR_X0 + BR_X1) / 2, yT / 2, BR_BACK_Z + 0.014), U: V(1, 0, 0), V: V(0, 1, 0), w: BR_X1 - BR_X0, h: yT },
      { c: WB((BR_X0 + BR_X1) / 2, 0.008, (BR_BACK_Z + BR_FRONT_Z) / 2), U: V(1, 0, 0), V: V(0, 0, -1), w: BR_X1 - BR_X0, h: L },
      { c: WB(BR_X0 + 0.014, yT / 2, (BR_BACK_Z + BR_FRONT_Z) / 2), U: V(0, 0, 1), V: V(0, 1, 0), w: L, h: yT },
      { c: WB(BR_X1 - 0.014, yT / 2, (BR_BACK_Z + BR_FRONT_Z) / 2), U: V(0, 0, -1), V: V(0, 1, 0), w: L, h: yT },
    ], EYE_WIN_C.map((c) => [BRAIN[0] + c[0], BRAIN[1] + c[1], EYE_WIN_D / 2 + 0.12, BRAIN[2] + BR_BACK_Z + 0.014] as [number, number, number, number]));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, D = dialBodyAt(id, t), BC = beaconAt(id, t);
    // ---- the eye windows + the painted sun + the view's lantern ----
    EYE_WIN_C.forEach((c, i) => g.col(i, C("#ffd8b0"), 0.12 * K.beams * (1 - cornerK(cam, WB(c[0], c[1], BR_BACK_Z), 0.15))));
    g.col(2, C("#ffc080"), 0.34 * K.beams * (1 - cornerK(cam, WB(BRAIN_SUN_P.x, BRAIN_SUN_P.y, BRAIN_SUN_P.z), 0.15)));
    const lk = 1 - cornerK(cam, WB(...VIEW_LANTERN), 0.06);
    g.col(3, C("#fff0c0"), 0.8 * K.practicals * lk); g.col(4, C("#ffb060"), 0.18 * K.practicals * lk);
    // ---- THE BEACON: the dome's red glow (stronger as a lobe swings toward the lens) + THE SWEEP ----
    const bp = v3(BC.C), on = BC.on * K.beacon, aim = V(Math.sin(BC.spin), 0, Math.cos(BC.spin)), toCam = cam.position.clone().sub(bp).setY(0).normalize();
    const face = Math.pow(Math.abs(aim.dot(toCam)), 5);
    g.pos(5, bp); g.pos(6, bp);
    g.col(5, C("#ff6050"), on * (0.7 + 0.5 * face)); g.col(6, C("#ff2a2a"), on * (0.22 + 0.3 * face));
    g.commit(true);
    this.sweep.set(bp, BC.spin, C("#ff2a24"), 1.1 * on);
    this.floorPool.set(WB(0.2, 0.01, 0.4), 2.4, 2.0, C("#ff3028"), 0.1 * on * (0.6 + 0.4 * face));
    // ---- THE GAZE-O-METER's warm backlight (warming to red as "AT ME!" lights) ----
    const lit = Math.max(0, Math.min(1, D.lit));
    this.dialWash.look(C("#ffc070").lerp(C("#ff5a3a"), lit), K.dial * (0.32 + 0.28 * lit) * (1 - 0.4 * on));
    // ---- the desk lamp's warm pool on the guard's desk top ----
    this.deskPool.set(WB(GUARD_DESK_C[0] + 0.05, DESK_TOP + 0.004, GUARD_DESK_C[2]), DESK_W * 0.5, DESK_D * 0.55, C("#ffd890"), 0.22 * K.practicals);
    // ---- the eye-window beams (a pair of soft ovals along the brain sun), high, fading out before the lens ----
    const [A, Bw] = EYE_WIN_C, d = V(...sunTravel("brain"));
    this.beams.windows(WB((A[0] + Bw[0]) / 2, A[1], BR_BACK_Z - 0.3), V(1, 0, 0), V(0, 1, 0), EYE_WIN_D * 0.9, EYE_WIN_D * 0.9, 2, Bw[0] - A[0], d, 5.0, 0.7);
    this.beams.room([BRAIN[0] + BR_X0, BRAIN[1] + 0.02, BRAIN[2] + BR_BACK_Z - 0.35], [BRAIN[0] + BR_X1, BRAIN[1] + BR_DOME_TOP, BRAIN[2] + BR_FRONT_Z], [BRAIN[0], 0, BRAIN[2]]);
    this.beams.shape([0.3, 0.8], 0.06, 0.2, 0.55);
    this.beams.cyl([]); this.beams.front(0);
    // the WATERMARK guard: an eye window inside the top-left corner loses its haze
    const ek = EYE_WIN_C.map((c) => cornerK(cam, WB(c[0], c[1], BR_BACK_Z), 0.15)), wi = ek[0] >= ek[1] ? 0 : 1, wk = ek[wi], wc = EYE_WIN_C[wi];
    const wg: G4 = wk > 0.01 ? [BRAIN[0] + wc[0], BRAIN[1] + wc[1], BRAIN[2] + BR_BACK_Z + 0.4, -EYE_WIN_D * 1.1 * wk] : [0, 0, 0, 0];
    this.beams.guard([g4(headAt(id, t, "guard"), -0.2), g4(D.C, -DIAL_R * 1.15), g4(headAt(id, t, "far"), -0.18), wg]);
    this.beams.look(C("#ffd8b8"), 1.4 * K.haze * K.beams * (1 - 0.35 * wk), t);
    this.motes.follow(this.beams); this.motes.look(C("#fff4d8"), 0.9 * K.motes * K.beams, t);
  }
}

// ============================================================================ THE LAB
/** THE LAB (3; "lab").
 *  the two tall windows' FEATHERED warm beams + haze + motes (high, along the lab sun, fading out before the lens), long warm POOLS on the
 *  floor in front of each window toward the lens, the painted sun's halo (right window), the ceiling panels' + the wall lamp's soft glows,
 *  THE BAR METER's red glow (a wall wash round the tube rising with barAt.level, a slow warm pulse with barAt.flash from 465: never a strobe).
 *  Guards: the scientist + the cards (C3cards), the three testers + the "AT ME!" plate (C3row). */
export class LabFx extends Base {
  private beams = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  private pools = [new Pool(this.root), new Pool(this.root)]; private barWash: WallWash;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.beams, 150, 71, 0.85);
    this.glows = new Glows(this.root, [
      { p: WL(LAB_SUN_P.x, LAB_SUN_P.y, LAB_SUN_P.z), s: 2 * LAB_SUN_D * Math.tan(THREE.MathUtils.degToRad(7)), bias: -0.3 },  // 0 the sun's halo
      { p: WL(...LAB_LAMP), s: 0.26, bias: 0.06 }, { p: WL(...LAB_LAMP), s: 0.9, bias: 0.04 },                              // 1, 2 the wall lamp
      { p: WL(BAR_C[0], BAR_C[1], BAR_C[2] + 0.05), s: 0.5, bias: 0.04 },                                                   // 3 the bar's fill glow
      ...LAB_PANELS.map((p) => ({ p: WL(p[0], p[1] - 0.05, p[2]), s: 1.2, bias: 0.02 })),                                    // 4.. the ceiling panels
    ], 0.4, true);
    this.barWash = new WallWash(this.root, WL(BAR_C[0], BAR_C[1], LAB_BACK_Z + 0.004), V(1, 0, 0), V(0, 1, 0), BAR_W, BAR_H, 0.32);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, BB = barBodyAt(id, t);
    g.col(0, C("#ffc080"), 0.3 * K.beams * (1 - cornerK(cam, WL(LAB_SUN_P.x, LAB_SUN_P.y, LAB_SUN_P.z), 0.15)));
    const lk = 1 - cornerK(cam, WL(...LAB_LAMP), 0.06);
    g.col(1, C("#fff4d8"), 0.75 * K.practicals * lk); g.col(2, C("#ffd8a0"), 0.18 * K.practicals * lk);
    // the bar's glow follows the red fill top + the slow flash
    g.pos(3, v3(BB.fillTop).add(V(0, -0.1, 0.03)));
    g.col(3, C("#ff4a3a"), (0.12 * BB.level + 0.2 * BB.flash) * K.practicals);
    LAB_PANELS.forEach((p, i) => g.col(4 + i, C("#f4f8ff"), 0.07 * K.practicals * (1 - cornerK(cam, WL(p[0], p[1], p[2]), 0.2))));
    g.commit(true);
    this.barWash.look(C("#ff4a3a"), (0.1 * BB.level + 0.22 * BB.flash) * K.practicals);
    // ---- the long warm floor pools in front of each window, toward the lens ----
    const d = V(...sunTravel("lab")), dh = V(d.x, 0, d.z).normalize();
    LAB_WIN_C.forEach((c, i) => {
      const pc = WL(c[0], 0.012, LAB_BACK_Z).addScaledVector(dh, 1.9);
      this.pools[i].set(pc, LAB_WIN_W * 0.55, 1.9, C("#ffc888"), 0.16 * K.beams);
      this.pools[i].mesh.rotation.z = Math.atan2(dh.x, dh.z);
    });
    // ---- the window beams (two soft tall ovals along the lab sun), fading out before the lens; guards per camera ----
    const [A, Bw] = LAB_WIN_C;
    this.beams.windows(WL((A[0] + Bw[0]) / 2, A[1], LAB_BACK_Z - 0.2), V(1, 0, 0), V(0, 1, 0), LAB_WIN_W * 0.85, LAB_WIN_H * 0.85, 2, Bw[0] - A[0], d, 5.5, 0.7);
    this.beams.room([LAB[0] + LAB_X0, LAB[1] + 0.02, LAB[2] + LAB_BACK_Z - 0.25], [LAB[0] + LAB_X1, LAB[1] + LAB_CEIL, LAB[2] + LAB_FRONT_Z], [LAB[0], 0, LAB[2]]);
    this.beams.shape([0.25, 0.75], 0.06, 0.18, 0.5);
    this.beams.cyl([]); this.beams.front(0);
    const cards = f < 395;
    this.beams.guard(cards
      ? [g4(headAt(id, t, "scientist"), -0.22), g4(headAt(id, t, "tester0"), -0.2), [LAB[0] - 0.62, LAB[1] + 1.3, LAB[2] - 1.35, -0.5], [0, 0, 0, 0]]
      : [g4(headAt(id, t, "tester0"), -0.2), g4(headAt(id, t, "tester1"), -0.2), g4(headAt(id, t, "tester2"), -0.2), g4(BB.label, -0.6)]);
    this.beams.look(C("#ffd8b0"), 1.1 * K.haze * K.beams, t);
    this.motes.follow(this.beams); this.motes.look(C("#fff4d8"), 0.8 * K.motes * K.beams, t);
  }
}
