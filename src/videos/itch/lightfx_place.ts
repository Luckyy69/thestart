// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash). Rules: every glow / haze / beam / cone is FEATHERED (no hard shaft lines); the
// sun bloom is a DEPTH-TESTED billboard (a head, a tree or a bench simply hides it: never a veil, never a dark disc: every layer only ADDS
// light); the hazes keep the faces, the itch lines, "ITCH", "SCRATCH!", "BODY SCAN", the stamps and the FOLLOW sign CLEAN (tight per-ray
// guards). (started from name lightfx_place: YardFx -> ParkFx, HeadFx -> BrainFx)
// TIME: the park is in THE LOOP: its drift runs on a LOOP-SAFE clock (parkT: one slow sine per loop, equal at 0 and 729); ITCH HQ (hard cuts
// both sides) runs on t.
// Contracts read: story monitorAt / boardAt / lampAt (via body), LOOP_N / cycSin; body monitorBodyAt / boardBodyAt / lampHeadAt / scanBodyAt;
// cast headAt / signAt (guards); sets PARK_LANTERNS, BRAIN_SCONCES, BRAIN_SUN_P.
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import type { FK } from "./lightfx";
import { PARK, BRAIN, LOOP_N, cycSin, smooth, BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, EYE_WIN_C, EYE_WIN_D, MONITOR_C, MONITOR_W, MONITOR_H, BOARD_C, BOARD_W, BOARD_H, SCAN_C, SCAN_W, SCAN_H, DET_L, BENCH_A_C, STRANGER_SEAT, ROW_SEATS } from "./story";
import { headAt, signAt, Who } from "./cast";
import { monitorBodyAt, boardBodyAt, lampHeadAt, scanBodyAt } from "./body";
import { PARK_LANTERNS } from "./sets_park";
import { BRAIN_SCONCES, BRAIN_SUN_P, BRAIN_SUN_D, BR_DOME_TOP } from "./sets_brain";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WP = (x: number, y: number, z: number) => V(PARK[0] + x, PARK[1] + y, PARK[2] + z);
const WB = (x: number, y: number, z: number) => V(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
const v3 = (a: readonly number[]) => V(a[0], a[1], a[2]);
/** the park's loop-safe drift clock: one slow sine per loop (equal at 0 and 729) */
export const parkT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
type G4 = [number, number, number, number];
const g4 = (v: readonly number[] | null | undefined, r: number): G4 => (v ? [v[0], v[1], v[2], r] : [0, 0, 0, 0]);
const OFF = C("#000000");
const ROOM_MIN = (): THREE.Vector3Tuple => [BRAIN[0] + BR_X0, BRAIN[1] + 0.02, BRAIN[2] + BR_BACK_Z];
const ROOM_MAX = (): THREE.Vector3Tuple => [BRAIN[0] + BR_X1, BRAIN[1] + BR_DOME_TOP, BRAIN[2] + BR_FRONT_Z];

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

// ============================================================================ THE PARK
/** THE PARK (1, 2, 4; "golden", unchanged all short: THE LOOP).
 *  the low sun's BLOOM round the visible disc (a core + a wide soft halo, depth-tested; never under the hook text 0-75 nor at THE LOOP's
 *  landing), a FEATHERED golden HAZE slab from beyond the hedge toward the lens (gone before the benches), dust MOTES + pollen drifting in the
 *  low light round the benches (loop-safe), the LAMP-POST lanterns' small warm glows (a gentle loop-safe flicker), a faint warm sun spill on
 *  the lawn behind the benches. */
export class ParkFx extends Base {
  private haze = new Shaft(this.root, 22); private moteBox = new Shaft(this.root, 4); private motes: Motes; private glows: Glows;
  private sunPool = new Pool(this.root);
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 260, 131, 1.05);
    this.glows = new Glows(this.root, [
      { p: V(0, 0, 0), s: 1 }, { p: V(0, 0, 0), s: 1 },                                                     // 0, 1 the sun bloom (placed per frame)
      ...PARK_LANTERNS.map((p) => ({ p, s: 0.32, bias: 0.12 })),                                             // 2.. the lantern cores
      ...PARK_LANTERNS.map((p) => ({ p, s: 1.1, bias: 0.1 })),                                               // .. the lantern halos
    ], 0.5, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const T = parkT(f), g = this.glows, nL = PARK_LANTERNS.length;
    // the hook band guard: no wide bloom under the hook text in C1hook (0-75 + the glide off it) nor at THE LOOP's landing (== frame 0)
    const hk = id === 1 ? smooth((f - 64) / 20) : id === 4 ? 1 - smooth((f - 694) / 22) : 1;
    const Dd = 850, sp = cam.position.clone().addScaledVector(sun, Dd);
    g.pos(0, sp, 2 * Dd * Math.tan(THREE.MathUtils.degToRad(5.5))); g.pos(1, sp, 2 * Dd * Math.tan(THREE.MathUtils.degToRad(16)));
    const ck = 1 - cornerK(cam, sp, 0.25), hb = 1 - hookK(cam, sp, 0.15) * (1 - hk);
    g.col(0, C("#fff0c8"), 0.34 * K.halo * (0.5 + 0.5 * hk) * ck * hb); g.col(1, C("#ff9a60"), 0.22 * K.halo * hk * ck * hb);
    const fl = 0.94 + 0.04 * cycSin(f, 7) + 0.02 * cycSin(f, 19, 0.3);
    PARK_LANTERNS.forEach((p, i) => {
      const c = 1 - cornerK(cam, p, 0.06);
      g.col(2 + i, C("#fff0c0"), 0.85 * K.lanterns * fl * c); g.col(2 + nL + i, C("#ffb060"), 0.2 * K.lanterns * fl * c);
    });
    g.commit(true);
    // ---- the guards: the faces on screen + the FOLLOW sign ----
    const who: Who[] = id === 2 ? ["row4", "row3", "row2", "row1"] : id === 4 ? ["bean", "brainy", "stranger"] : ["bean", "stranger"];
    const guards: G4[] = who.map((w) => g4(headAt(id, t, w), w === "brainy" ? -0.16 : -0.3));
    if (id === 4) guards[2] = g4(signAt(id, t), -0.45);
    while (guards.length < 4) guards.push([0, 0, 0, 0]);
    // ---- THE HAZE: a feathered golden slab from beyond the hedge toward the lens, gone before the benches ----
    const d = V(...sunTravel("park"));
    const xa = -12, xb = 9;
    this.haze.windows(WP((xa + xb) / 2, 1.6, -11), V(1, 0, 0), V(0, 1, 0), (xb - xa) * 0.95, 3.4, 1, xb - xa, d, 11, 0.75);
    this.haze.room([PARK[0] + xa, PARK[1] + 0.02, PARK[2] - 14], [PARK[0] + xb, PARK[1] + 4.5, PARK[2] + 3], [PARK[0], 0, PARK[2]]);
    this.haze.shape([0.4, 0.85], 0.1, 0.2, 0.45);
    this.haze.cyl([]); this.haze.front(0); this.haze.guard(guards);
    this.haze.look(C("#ffa878"), 0.55 * K.haze, T);
    // ---- MOTES + pollen round the benches in the low light (an invisible box; loop-safe drift) ----
    const mc = id === 2 ? v3(ROW_SEATS[2]) : V((BENCH_A_C[0] + STRANGER_SEAT[0]) / 2, 0, (BENCH_A_C[2] + STRANGER_SEAT[2]) / 2);
    this.moteBox.windows(WP(mc.x, 1.5, mc.z - 2.6), V(1, 0, 0), V(0, 1, 0), 5.2, 2.6, 1, 5.2, d, 6.0, 0.7);
    this.moteBox.room([PARK[0] + mc.x - 3.4, PARK[1] + 0.05, PARK[2] + mc.z - 5], [PARK[0] + mc.x + 3.4, PARK[1] + 3.2, PARK[2] + mc.z + 2.6], [PARK[0], 0, PARK[2]]);
    this.moteBox.look(OFF, 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#ffe8b8"), 0.9 * K.motes, T);
    // ---- a faint warm sun spill on the lawn between the hedge and the benches ----
    this.sunPool.set(WP(mc.x, 0.015, -2.3), 4.5, 1.4, C("#ffb070"), 0.09 * K.haze);
  }
}

// ============================================================================ ITCH HQ
/** ITCH HQ (3).
 *  hq (290-445): the eye windows' FEATHERED sun beams + haze + motes (along the brain sun, high, fading out before the lens) + their halos, the
 *    painted sun's halo through the right eye, THE MONITOR's cool wash on the wall round the screen + a cool pool at the console (monitorAt:
 *    flickers on 290-296 with the screen), THE SWITCHBOARD's warm panel glows (each one fades on with boardAt.lit) + the alarm's slow warm
 *    swell over the board (378-445, never a strobe), the two brass sconces (cosy warm practicals).
 *  THE TURN (445-453, story lampAt + LOOK_RAMPS): THE INVESTIGATION LAMP's bulb goes hot (447-449), its warm FEATHERED cone from the lamp mouth
 *    to the BODY SCAN chart + a soft pool on the floor round the chart + the detective, a warm halo behind the chart, dust motes inside the
 *    cone only; everything else drops to the cool blue dark (the look + these strengths: monitor -> 0.45 (paused), board -> embers, beams ->
 *    0.2, sconces -> 0.25). Guards: the operator's + the detective's faces, "BODY SCAN" + the stamps. */
export class BrainFx extends Base {
  private beams = new Shaft(this.root, 20); private cone = new Shaft(this.root, 26);
  private motes: Motes; private coneMotes: Motes; private glows: Glows;
  private monWash: WallWash; private boardWash: WallWash; private conePool = new Pool(this.root); private monPool = new Pool(this.root);
  private chartWash: WallWash;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.beams, 170, 53, 0.9);
    this.coneMotes = new Motes(this.root, this.cone, 150, 77, 0.8);
    const BB = boardBodyAt(3, 300);
    this.glows = new Glows(this.root, [
      ...EYE_WIN_C.map((c) => ({ p: WB(c[0], c[1], BR_BACK_Z + 0.06), s: EYE_WIN_D * 1.9, bias: 0.02 })),                    // 0, 1 the eye-window halos
      { p: WB(BRAIN_SUN_P.x, BRAIN_SUN_P.y, BRAIN_SUN_P.z), s: 2 * BRAIN_SUN_D * Math.tan(THREE.MathUtils.degToRad(7.5)), bias: -0.3 }, // 2 the sun's halo
      ...BRAIN_SCONCES.map((s) => ({ p: WB(s[0], s[1], s[2]), s: 0.26, bias: 0.06 })),                                     // 3, 4 the sconce cores
      ...BRAIN_SCONCES.map((s) => ({ p: WB(s[0], s[1], s[2]), s: 1.0, bias: 0.04 })),                                      // 5, 6 the sconce halos
      { p: WB(0, 0, 0), s: 0.5, bias: 0.12 }, { p: WB(0, 0, 0), s: 1.6, bias: 0.08 },                                      // 7, 8 the lamp bulb core + halo
      { p: WB(SCAN_C[0], SCAN_C[1], SCAN_C[2] - 0.05), s: Math.max(SCAN_W, SCAN_H) * 1.9, bias: -0.12 },                    // 9 the warm halo behind the chart
      ...BB.panels.map((p) => ({ p: v3(p).add(V(0, 0, 0.02)), s: 0.42, bias: 0.05 })),                                      // 10..15 the board panels
    ], 0.4, true);
    const mw = MONITOR_W, mh = MONITOR_H;
    this.monWash = new WallWash(this.root, WB(MONITOR_C[0], MONITOR_C[1], BR_BACK_Z + 0.02), V(1, 0, 0), V(0, 1, 0), mw + 0.08, mh + 0.08, 0.5);
    this.boardWash = new WallWash(this.root, WB(BOARD_C[0], BOARD_C[1], BR_BACK_Z + 0.02), V(1, 0, 0), V(0, 1, 0), BOARD_W + 0.06, BOARD_H + 0.06, 0.45);
    this.chartWash = new WallWash(this.root, WB(SCAN_C[0], SCAN_C[1], BR_BACK_Z + 0.02), V(1, 0, 0), V(0, 1, 0), SCAN_W + 0.1, SCAN_H + 0.1, 0.55);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, M = monitorBodyAt(id, t), BD = boardBodyAt(id, t), LH = lampHeadAt(id, t), S = scanBodyAt(id, t);
    const breathe = 0.97 + 0.03 * Math.sin(f * 0.21);
    // ---- the eye windows + the painted sun ----
    EYE_WIN_C.forEach((c, i) => g.col(i, C("#ffd8b0"), 0.13 * K.beams * (1 - cornerK(cam, WB(c[0], c[1], BR_BACK_Z), 0.15))));
    g.col(2, C("#ffc080"), 0.34 * K.beams * (1 - cornerK(cam, WB(BRAIN_SUN_P.x, BRAIN_SUN_P.y, BRAIN_SUN_P.z), 0.15)));
    // ---- the sconces (cosy warm practicals; dim to 0.25 in probe) ----
    BRAIN_SCONCES.forEach((s, i) => {
      const c = 1 - cornerK(cam, WB(s[0], s[1], s[2]), 0.06);
      g.col(3 + i, C("#fff0c8"), 0.9 * K.practicals * breathe * c); g.col(5 + i, C("#ffb060"), 0.22 * K.practicals * c);
    });
    // ---- THE LAMP's bulb (core + halo, hot from 447) + the warm halo behind the chart ----
    const on = LH.on * K.cone, head = v3(LH.head), aim = v3(LH.aim);
    g.pos(7, head.clone().addScaledVector(aim, 0.06)); g.pos(8, head.clone().addScaledVector(aim, 0.04));
    g.col(7, C("#fffbe8"), 1.2 * Math.min(1, on)); g.col(8, C("#ffd890"), 0.3 * on);
    g.col(9, C("#ffc880"), 0.26 * on);
    // ---- THE SWITCHBOARD: each panel's warm glow fades on with it; the alarm swell; embers after the turn ----
    const emb = 1 - 0.85 * BD.dim;
    for (let j = 0; j < 6; j++) {
      const lit = Math.max(0, Math.min(1, BD.lit - j));
      g.col(10 + j, C("#ffb050"), (0.3 * lit + 0.12 * lit * BD.flash + 0.12 * BD.alarm * lit) * emb);
    }
    g.commit(true);
    this.boardWash.look(C("#ff9a4a"), (0.12 * Math.min(1, BD.lit / 6) + 0.18 * BD.alarm) * emb);
    // ---- THE MONITOR's cool wash round the screen + a cool pool on the console top / the operator's spot ----
    const mon = M.on * M.glow;
    this.monWash.look(C("#8ad0ff"), 0.22 * mon);
    this.monPool.set(WB(MONITOR_C[0] + 0.3, 0.013, BR_BACK_Z + 0.75), 1.1, 0.6, C("#7ac0ff"), 0.08 * mon);
    // ---- THE TURN: the warm FEATHERED cone from the lamp mouth to the chart + a floor pool + a wall wash round the chart ----
    const tgt = v3(S.C), dv = tgt.clone().sub(head), len = dv.length();
    dv.normalize();
    this.cone.cone(head.clone().addScaledVector(dv, 0.02), dv, len + 0.6, 0.14, 0.7, 1.0);
    this.cone.room(ROOM_MIN(), ROOM_MAX(), [BRAIN[0], 0, BRAIN[2]]);
    this.cone.shape([0.72, 1.0], 0.06, 0.22, 0.4);
    this.cone.cyl([]); this.cone.front(0);
    this.cone.guard([g4(headAt(id, t, "detective"), -0.17), g4(headAt(id, t, "operator"), -0.17), g4(S.header, -0.3), g4(S.stampPt.nothing, -0.42)]);
    this.cone.look(C("#ffd8a0"), 1.3 * on, t);
    this.coneMotes.follow(this.cone); this.coneMotes.look(C("#fff4d8"), 1.2 * on, t);
    this.conePool.set(WB((SCAN_C[0] + DET_L[0]) / 2 + 0.2, 0.012, SCAN_C[2] + 0.55), 1.05, 0.75, C("#ffd090"), 0.3 * on);
    this.chartWash.look(C("#ffc880"), 0.5 * on);
    // ---- the eye-window beams (a pair of soft ovals along the brain sun), high, fading out before the lens ----
    const [A, Bw] = EYE_WIN_C, d = V(...sunTravel("brain"));
    this.beams.windows(WB((A[0] + Bw[0]) / 2, A[1], BR_BACK_Z - 0.3), V(1, 0, 0), V(0, 1, 0), EYE_WIN_D * 0.9, EYE_WIN_D * 0.9, 2, Bw[0] - A[0], d, 5.0, 0.65);
    this.beams.room([BRAIN[0] + BR_X0, BRAIN[1] + 0.02, BRAIN[2] + BR_BACK_Z - 0.35], ROOM_MAX(), [BRAIN[0], 0, BRAIN[2]]);
    this.beams.shape([0.3, 0.8], 0.06, 0.22, 0.55);
    this.beams.cyl([]); this.beams.front(0);
    // the WATERMARK guard: an eye window inside the top-left corner loses its haze
    const ek = EYE_WIN_C.map((c) => cornerK(cam, WB(c[0], c[1], BR_BACK_Z), 0.15)), wi = ek[0] >= ek[1] ? 0 : 1, wk = ek[wi], wc = EYE_WIN_C[wi];
    const wg: G4 = wk > 0.01 ? [BRAIN[0] + wc[0], BRAIN[1] + wc[1], BRAIN[2] + BR_BACK_Z + 0.4, -EYE_WIN_D * 1.1 * wk] : [0, 0, 0, 0];
    this.beams.guard([g4(headAt(id, t, "operator"), -0.2), g4(headAt(id, t, "detective"), -0.2), g4(BD.label, -0.32), wg]);
    this.beams.look(C("#ffd8b8"), 1.5 * K.haze * K.beams * (1 - 0.35 * wk), t);
    this.motes.follow(this.beams); this.motes.look(C("#fff4d8"), 1.0 * K.motes * K.beams, t);
  }
}
