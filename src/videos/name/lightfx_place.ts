// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Shaft, Motes, Glows, Pool). Rules: every glow / haze / cone is FEATHERED (no hard shaft lines); the sun bloom is a
// DEPTH-TESTED billboard (a head, the fence or a sign simply hides it: never a veil, never a dark disc: every layer only ADDS light); the hazes
// keep the faces, the name bubbles, "UNREAD", "NOW SERVING / YOU", "SAVED ✓" and the FOLLOW sign CLEAN (tight per-ray guards).
// TIME: the party is in THE LOOP: its drift runs on a LOOP-SAFE clock (yardT: one slow sine per loop, equal at 0 and 695); the rehearsal room
// (hard cuts both sides) runs on t.
// Contracts read: story spotAt (work / spot / aim), savedAt (the stamp), nameBubbleAt (guards); body mirrorAt / stringBulbsAt / grillAt /
// lampsAt / trayFaceAt / cabinetAt / serveSignAt; cast headAt / signAt (guards).
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import type { FK } from "./lightfx";
import { YARD, HEAD, LOOP_N, cycSin, smooth, HD_X0, HD_X1, HD_BACK_Z, HD_FRONT_Z, HD_CEIL, EYE_WIN_C, EYE_WIN_D, WORK_LAMP_C, MIRROR_C, MIRROR_W, MIRROR_H, STRING_POSTS, spotAt, savedAt, nameBubbleAt } from "./story";
import { headAt, signAt } from "./cast";
import { mirrorAt, stringBulbsAt, grillAt, lampsAt, trayFaceAt, cabinetAt, serveSignAt } from "./body";
import { HEAD_SUN_P, HEAD_SUN_D } from "./sets_brain";
import { Shaft, Motes, Glows, Pool } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WY = (x: number, y: number, z: number) => V(YARD[0] + x, YARD[1] + y, YARD[2] + z);
const WD = (x: number, y: number, z: number) => V(HEAD[0] + x, HEAD[1] + y, HEAD[2] + z);
const v3 = (a: readonly number[]) => V(a[0], a[1], a[2]);
/** the party's loop-safe drift clock: one slow sine per loop (equal at 0 and 695) */
export const yardT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
type G4 = [number, number, number, number];
const g4 = (v: readonly number[] | null | undefined, r: number): G4 => (v ? [v[0], v[1], v[2], r] : [0, 0, 0, 0]);
const OFF = C("#000000");
/** the name bubble in a place (the first drawn one), as a TIGHT guard */
const bubbleGuard = (t: number, place: "yard" | "head", r: number): G4 => {
  const b = nameBubbleAt(t).find((q) => q.place === place && q.k > 0.02);
  return b ? [b.P[0], b.P[1], b.P[2], -(r + b.w * 0.55)] : [0, 0, 0, 0];
};
const ROOM_MIN = (): THREE.Vector3Tuple => [HEAD[0] + HD_X0, HEAD[1] + 0.02, HEAD[2] + HD_BACK_Z];
const ROOM_MAX = (): THREE.Vector3Tuple => [HEAD[0] + HD_X1, HEAD[1] + HD_CEIL, HEAD[2] + HD_FRONT_Z];

/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame (glows fade there) */
const _pc = new THREE.Vector3();
const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}

// ============================================================================ THE PARTY
/** THE PARTY (1, 3, 5; "golden", unchanged all short: THE LOOP).
 *  the low sun's BLOOM round the visible disc (a core + a wide soft halo, depth-tested: the wide halo kept out of the hook band in C1hook 0-75
 *  and at THE LOOP's landing), a FEATHERED golden HAZE slab from the back fence toward the lens (gone before the pair), dust MOTES + pollen
 *  drifting in the low light round the pair (loop-safe), the STRING-LIGHT bulbs' small steady warm glows, the grill's faint warm glow, a
 *  faint warm sun spill on the lawn behind the pair. */
export class YardFx extends Base {
  private haze = new Shaft(this.root, 22); private moteBox = new Shaft(this.root, 4); private motes: Motes; private glows: Glows;
  private sunPool = new Pool(this.root);
  private nb: number;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 240, 131, 1.05);
    const bulbs = stringBulbsAt();
    this.nb = bulbs.length;
    const g = grillAt(1, 0);
    this.glows = new Glows(this.root, [
      { p: V(0, 0, 0), s: 1 }, { p: V(0, 0, 0), s: 1 },                                                   // 0, 1 the sun bloom (placed per frame)
      { p: v3(g.C).add(V(0, 0.02, 0)), s: 0.55, bias: 0.05 },                                             // 2 the grill's warm glow
      ...bulbs.map((b) => ({ p: v3(b), s: 0.17, bias: 0.04 })),                                           // 3.. the string-light bulbs
    ], 0.5, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const T = yardT(f), g = this.glows;
    // the hook band guard: no wide bloom under the hook text in C1hook (0-75 + the glide off it) nor at THE LOOP's landing (== frame 0)
    const hk = id === 1 ? smooth((f - 64) / 24) : id === 5 ? 1 - smooth((f - 662) / 22) : 1;
    const Dd = 850, sp = cam.position.clone().addScaledVector(sun, Dd);
    g.pos(0, sp, 2 * Dd * Math.tan(THREE.MathUtils.degToRad(5.0))); g.pos(1, sp, 2 * Dd * Math.tan(THREE.MathUtils.degToRad(14)));
    const ck = 1 - cornerK(cam, sp, 0.25);
    g.col(0, C("#fff0c8"), 0.3 * K.halo * (0.5 + 0.5 * hk) * ck); g.col(1, C("#ff9a60"), 0.2 * K.halo * hk * ck);
    g.col(2, C("#ff9a4a"), 0.22 * K.strings);
    for (let i = 0; i < this.nb; i++) g.col(3 + i, C("#ffd890"), 0.42 * K.strings);
    g.commit(true);
    // ---- THE HAZE: a feathered golden slab from the back fence toward the lens, gone before the pair ----
    const guards: G4[] = [g4(headAt(id, t, "bean"), -0.3), g4(headAt(id, t, "sam"), -0.32), bubbleGuard(t, "yard", 0.08), g4(id === 5 ? signAt(id, t) : null, -0.4)];
    const d = V(...sunTravel("yard"));
    const xa = -4.2, xb = 6.2;
    this.haze.windows(WY((xa + xb) / 2, 1.5, -8.6), V(1, 0, 0), V(0, 1, 0), (xb - xa) * 0.95, 3.2, 1, xb - xa, d, 9.5, 0.75);
    this.haze.room([YARD[0] - 4.5, YARD[1] + 0.02, YARD[2] - 9], [YARD[0] + 6.4, YARD[1] + 4, YARD[2] + 3], [YARD[0], 0, YARD[2]]);
    this.haze.shape([0.35, 0.8], 0.1, 0.2, 0.45);
    this.haze.cyl([]); this.haze.front(0); this.haze.guard(guards);
    this.haze.look(C("#ffa878"), 0.6 * K.haze, T);
    // ---- MOTES + pollen round the pair in the low light (an invisible box; loop-safe drift) ----
    this.moteBox.windows(WY(-0.4, 1.55, -3.2), V(1, 0, 0), V(0, 1, 0), 4.6, 2.6, 1, 4.6, d, 6.0, 0.7);
    this.moteBox.room([YARD[0] - 3, YARD[1] + 0.05, YARD[2] - 6], [YARD[0] + 3, YARD[1] + 3.2, YARD[2] + 2.4], [YARD[0], 0, YARD[2]]);
    this.moteBox.look(OFF, 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#ffe8b8"), 0.9 * K.motes, T);
    // ---- a faint warm sun spill on the lawn between the fence and the string poles ----
    const zp = (STRING_POSTS[0][2] + STRING_POSTS[2][2]) / 2;
    this.sunPool.set(WY(0.2, 0.01, zp), 4.2, 2.0, C("#ffb070"), 0.1 * K.haze);
  }
}

// ============================================================================ THE REHEARSAL ROOM
/** THE REHEARSAL ROOM (2, 4).
 *  rehearse: the eye windows' FEATHERED sun beams + haze + motes (along the head sun, high, fading out before the lens) + their halos, the
 *    sun's halo through the left eye, the mirror's round bulbs (small hot cores + a soft halo round the mirror + a warm pool on the floor at the
 *    worker's mirror spot), the WORK LAMP's bulb glow + a feathered cone + a warm floor pool.
 *  THE TURN (391-399, story spotAt): the work-lamp glow, cone + pool go OUT with the lamp (391-393: 0.4 then 0, each held >= 2 frames); THE
 *    SPOTLIGHT's lens goes hot (core + halo), its warm FEATHERED cone from the lens to spotAt.aim (the UNREAD tray) + a soft pool on the wall
 *    behind the tray + on the floor under it (0 -> 1.15 -> 1: a punch, never a strobe), dust motes sparkling INSIDE the cone only; the rest of
 *    the room drops to the cool blue dark (the look). Guards: the worker's face, "UNREAD", the bubble.
 *  saved (4): the work lamp back, the spot (0.6) on the filing cabinet, a warm halo flash round the "SAVED ✓" stamp ON 556 (behind it: the
 *    stamp's text stays crisp). */
export class HeadFx extends Base {
  private beams = new Shaft(this.root, 20); private cone = new Shaft(this.root, 26); private lampCone = new Shaft(this.root, 16);
  private motes: Motes; private spotMotes: Motes; private glows: Glows;
  private workPool = new Pool(this.root); private mirrorPool = new Pool(this.root); private spotFloor = new Pool(this.root); private spotWall = new Pool(this.root);
  private nb: number;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.beams, 170, 53, 0.9);
    this.spotMotes = new Motes(this.root, this.cone, 150, 77, 0.8);
    const M = mirrorAt(2, 0), bulbs = M.bulbs, L = lampsAt(2, 0);
    this.nb = bulbs.length;
    this.glows = new Glows(this.root, [
      ...EYE_WIN_C.map((c) => ({ p: WD(c[0], c[1], HD_BACK_Z + 0.06), s: EYE_WIN_D * 1.9, bias: 0.02 })),                  // 0, 1 the eye-window halos
      { p: WD(HEAD_SUN_P.x, HEAD_SUN_P.y, HEAD_SUN_P.z), s: 2 * HEAD_SUN_D * Math.tan(THREE.MathUtils.degToRad(7.5)), bias: -0.3 },           // 2 the sun's halo
      { p: v3(L.work).add(V(0, -0.04, 0)), s: 0.3, bias: 0.06 }, { p: v3(L.work), s: 1.5, bias: 0.06 },                    // 3, 4 the work lamp
      { p: v3(L.spot), s: 0.32, bias: 0.12 }, { p: v3(L.spot), s: 1.2, bias: 0.08 },                                        // 5, 6 the spot lens
      { p: WD(0, 0, 0), s: 1.1, bias: -0.25 },                                                                              // 7 the stamp's halo flash
      { p: WD(MIRROR_C[0], MIRROR_C[1], MIRROR_C[2] - 0.02), s: Math.max(MIRROR_W, MIRROR_H) * 1.9, bias: -0.05 },          // 8 the mirror's soft halo
      { p: WD(0, 0, 0), s: 1.5, bias: -0.3 },                                                                               // 9 the spot's warm halo round its target
      ...bulbs.map((b) => ({ p: v3(b), s: 0.15, bias: 0.04 })),                                                             // 10.. the mirror bulbs
    ], 0.4, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, S = spotAt(id, t), L = lampsAt(id, t), work = S.work, spot = S.spot;
    const mir = K.mirror, breathe = 0.97 + 0.03 * Math.sin(f * 0.21);
    EYE_WIN_C.forEach((c, i) => g.col(i, C("#ffd8b0"), 0.12 * K.eyeBeams * (1 - cornerK(cam, WD(c[0], c[1], HD_BACK_Z), 0.15))));
    g.col(2, C("#ffc080"), 0.34 * K.eyeBeams * (1 - cornerK(cam, WD(HEAD_SUN_P.x, HEAD_SUN_P.y, HEAD_SUN_P.z), 0.15)));
    g.col(3, C("#fff2d0"), 0.9 * work); g.col(4, C("#ffc070"), 0.26 * work);
    g.col(5, C("#fffbe8"), 1.3 * Math.min(1, spot)); g.col(6, C("#ffd890"), 0.32 * spot);
    // the stamp flash ON 556 (a warm halo BEHIND the cabinet front: the text stays crisp)
    const sv = savedAt(id, t), flash = sv.stamp > 0 ? Math.exp(-Math.max(0, f - 556) / 6) * Math.min(1, sv.stamp) : 0;
    g.pos(7, v3(cabinetAt(id, t).stamp)); g.col(7, C("#ffe08a"), 0.55 * flash);
    g.col(8, C("#ffc880"), 0.16 * mir * breathe);
    for (let i = 0; i < this.nb; i++) g.col(10 + i, C("#fff0c0"), 0.75 * mir);
    g.pos(9, v3(L.aim).add(V(0, 0.08, 0))); g.col(9, C("#ffc880"), 0.3 * spot);
    g.commit(true);
    // ---- the floor pools: the work lamp, the mirror bulbs (on the worker's mirror spot) ----
    this.workPool.set(WD(WORK_LAMP_C[0], 0.012, WORK_LAMP_C[2]), 1.25, 1.25, C("#ffd8a0"), 0.16 * work);
    this.mirrorPool.set(WD(MIRROR_C[0], 0.013, MIRROR_C[2] + 0.9), 1.0, 0.8, C("#ffc880"), 0.12 * mir);
    // ---- the work lamp's FEATHERED cone (down from the shade onto the floor) ----
    const lw = v3(L.work);
    this.lampCone.cone(lw.clone().add(V(0, -0.05, 0)), V(0, -1, 0), lw.y - HEAD[1] - 0.05, 0.12, 0.95, 0.9);
    this.lampCone.room(ROOM_MIN(), ROOM_MAX(), [HEAD[0], 0, HEAD[2]]);
    this.lampCone.shape([0.55, 1.0], 0.12, 0.12, 0.35);
    this.lampCone.cyl([]); this.lampCone.front(0);
    this.lampCone.guard([g4(headAt(id, t, "worker"), -0.2), bubbleGuard(t, "head", 0.05), [0, 0, 0, 0], [0, 0, 0, 0]]);
    this.lampCone.look(C("#ffe0b0"), 0.55 * work, t);
    // ---- THE SPOTLIGHT: the feathered cone from the lens to the aim (the UNREAD tray in 2, the cabinet in 4) + its pools ----
    const lens = v3(L.spot), aim = v3(L.aim), dv = aim.clone().sub(lens), len = dv.length();
    dv.normalize();
    this.cone.cone(lens, dv, len + 0.35, 0.09, 0.6, 0.85);
    this.cone.room(ROOM_MIN(), ROOM_MAX(), [HEAD[0], 0, HEAD[2]]);
    this.cone.shape([0.72, 1.0], 0.06, 0.22, 0.4);
    this.cone.cyl([]); this.cone.front(0);
    const label = id === 4 ? v3(cabinetAt(id, t).stamp) : v3(trayFaceAt(id, t).label);
    this.cone.guard([g4(headAt(id, t, "worker"), -0.2), g4(label.toArray(), id === 4 ? -0.24 : -0.16), [0, 0, 0, 0], [0, 0, 0, 0]]);
    this.cone.look(C("#ffd8a0"), 1.5 * spot, t);
    this.spotMotes.follow(this.cone); this.spotMotes.look(C("#fff4d8"), 1.3 * spot, t);
    if (id === 4) {
      this.spotFloor.set(WD(aim.x - HEAD[0] - 0.55, 0.012, aim.z - HEAD[2]), 0.7, 0.6, C("#ffd090"), 0.3 * spot);
      this.spotWall.set(V(0, 0, 0), 0.1, 0.1, OFF, 0);
    } else {
      this.spotFloor.set(WD(aim.x - HEAD[0] - 0.25, 0.012, aim.z - HEAD[2]), 0.75, 0.6, C("#ffd090"), 0.32 * spot);
      this.spotWall.set(WD(HD_X1 - 0.012, aim.y - HEAD[1] + 0.12, aim.z - HEAD[2]), 0.7, 0.55, C("#ffd090"), 1.1 * spot);
      this.spotWall.mesh.rotation.set(0, -Math.PI / 2, 0);
    }
    // ---- the eye-window beams (a pair of soft ovals along the head sun), high, fading out before the lens ----
    const [A, B] = EYE_WIN_C, d = V(...sunTravel("head"));
    this.beams.windows(WD((A[0] + B[0]) / 2, A[1], HD_BACK_Z - 0.3), V(1, 0, 0), V(0, 1, 0), EYE_WIN_D * 0.9, EYE_WIN_D * 0.9, 2, B[0] - A[0], d, 5.0, 0.65);
    this.beams.room([HEAD[0] + HD_X0, HEAD[1] + 0.02, HEAD[2] + HD_BACK_Z - 0.35], ROOM_MAX(), [HEAD[0], 0, HEAD[2]]);
    this.beams.shape([0.3, 0.8], 0.06, 0.22, 0.55);
    this.beams.cyl([]); this.beams.front(0);
    const sg = serveSignAt(id, t);
    // the WATERMARK guard: an eye window inside the top-left corner loses its haze (a tight guard round it, growing with how deep it sits)
    const ek = EYE_WIN_C.map((c) => cornerK(cam, WD(c[0], c[1], HD_BACK_Z), 0.15)), wi = ek[0] >= ek[1] ? 0 : 1, wk = ek[wi], wc = EYE_WIN_C[wi];
    const wg: G4 = wk > 0.01 ? [HEAD[0] + wc[0], HEAD[1] + wc[1], HEAD[2] + HD_BACK_Z + 0.4, -EYE_WIN_D * 1.1 * wk] : [0, 0, 0, 0];
    this.beams.guard([g4(headAt(id, t, "worker"), -0.22), g4(sg.C, -0.62), bubbleGuard(t, "head", 0.05), wg]);
    this.beams.look(C("#ffd8b8"), 1.6 * K.haze * K.eyeBeams * (1 - 0.35 * wk), t);
    this.motes.follow(this.beams); this.motes.look(C("#fff4d8"), 1.0 * K.motes * K.eyeBeams, t);
  }
}
