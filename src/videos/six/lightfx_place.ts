// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts. Rules: every glow / haze is FEATHERED (no hard shaft lines); the sun bloom + the window glow are DEPTH-TESTED
// billboards behind their openings, so the walls, the blind, a head or a sign simply hide them (never a veil, never a dark disc: every layer
// only ADDS light); the haze volumes keep every character standing in the light CLEAN (a soft-edged keep-out column round BEAN / the
// puppeteer / the marionette) and fade softly round the faces, THE TRAILS (foot circle + both sixes), the "R" / "L" tags and the FOLLOW sign.
// TIME: the room is in THE LOOP: its drift runs on a LOOP-SAFE clock (roomT: one slow sine per loop, equal at 0 and 753); the brain (hard
// cuts both sides) runs on t.
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import type { FK } from "./lightfx";
import {
  HOME, BRAIN, LOOP_N, cycSin, smooth, ROOM_X0, ROOM_X1, ROOM_BACK_Z, ROOM_FRONT_Z, ROOM_CEIL, WIN_C, WIN_W, WIN_H, BLIND_TOP, LAMP_L, LAMP_H,
  FOOT_C, SIX_C, beanSoles, BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, BR_CEIL, EYE_C, EYE_D, BULB_L, STAGE_L, STAGE_W, STAGE_H,
  barAt, puppeteerSoles, turnAt,
} from "./story";
import { headAt, signAt } from "./cast";
import { SUN_VIEW_P } from "./sets_room";
import { BRAIN_SUN_P } from "./sets_brain";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WH = (x: number, y: number, z: number) => V(HOME[0] + x, HOME[1] + y, HOME[2] + z);
const WB = (x: number, y: number, z: number) => V(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
/** the room's loop-safe drift clock: one slow sine per loop (equal at 0 and 753) */
export const roomT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
/** a lying pool's long axis along the (x, z) direction d */
const yawPool = (p: Pool, dx: number, dz: number) => { p.mesh.rotation.z = Math.atan2(-dx, -dz); };
const WY0 = WIN_C[1] - WIN_H / 2, WY1 = WIN_C[1] + WIN_H / 2;

// ============================================================================ THE ROOM
/** THE ROOM (1, 3, 4).
 *  room: the low sun's bloom round the visible disc (through the window only), a soft warm glow outside the opening, a FEATHERED golden
 *    haze slab travelling in UNDER THE BLIND along the room sun (its top edge follows the blind's bar, fading out by mid-room: never at the
 *    lens), motes in it, a long soft warm patch on the boards from under the window toward the lens, a faint glow on the backlit blind, the
 *    table lamp's warm halo + its pool + a soft wall spill.
 *  THE TURN (463-482) -> flood: the slab's top follows the blind as it snaps up (never ahead of it) into a full-window feathered FLOOD,
 *    brighter + more motes, the floor patch grows. */
export class RoomFx extends Base {
  private haze = new Shaft(this.root, 22); private motes: Motes; private glows: Glows;
  private winPool = new Pool(this.root); private lampPool = new Pool(this.root); private lampWash: WallWash;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.haze, 220, 41, 1.0);
    const lamp = WH(LAMP_L[0], LAMP_H, LAMP_L[2]);
    this.glows = new Glows(this.root, [
      { p: WH(SUN_VIEW_P.x, SUN_VIEW_P.y, SUN_VIEW_P.z), s: 1 }, { p: WH(SUN_VIEW_P.x, SUN_VIEW_P.y, SUN_VIEW_P.z), s: 1 },   // 0, 1 the sun bloom
      { p: WH(ROOM_X1 + 1.6, WIN_C[1] - 0.15, WIN_C[2] - 0.6), s: 2.4 },                                                   // 2 the window bloom (outside)
      { p: lamp, s: 0.5, bias: 0.25 }, { p: lamp.clone().add(V(0, -0.05, 0)), s: 1.4, bias: 0.12 },                        // 3, 4 the table lamp
      { p: WH(ROOM_X1 - 0.09, 1.75, WIN_C[2]), s: 1.0, bias: 0.04 },                                                       // 5 the backlit blind
    ], 0.5, true);
    this.lampWash = new WallWash(this.root, WH(LAMP_L[0], LAMP_H + 0.1, ROOM_BACK_Z), V(1, 0, 0), V(0, 1, 0), 0.02, 0.02, 0.7, 0.01);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const T = roomT(f), g = this.glows;
    // the blind: its bar (the slab's top) = blindAt (body): BLIND_TOP - 0.06 - down * WIN_H (story turnAt.blind); flood 3 from 463
    const down = blindDown(id, f), bar = Math.min(WY1, BLIND_TOP - 0.06 - down * WIN_H), open = Math.max(0.05, bar - WY0);
    const up = smooth((0.5 - down) / 0.5);   // 0 half down .. 1 up (THE TURN)
    // ---- glows: the sun bloom (only through the window: depth-tested far out), the glow outside the opening, the lamp, the blind ----
    const sp = WH(SUN_VIEW_P.x, SUN_VIEW_P.y, SUN_VIEW_P.z), sd = 300;
    g.pos(0, sp, 2 * sd * Math.tan(THREE.MathUtils.degToRad(3.2))); g.pos(1, sp, 2 * sd * Math.tan(THREE.MathUtils.degToRad(10)));
    g.col(0, C("#fff2d0"), 0.55 * K.winGlow); g.col(1, C("#ffb060"), (0.32 + 0.12 * up) * K.winGlow);
    g.col(2, C("#ffd8a0"), (0.18 + 0.12 * up) * K.winGlow);
    g.col(3, C("#fff0c8"), 0.7 * K.lamp); g.col(4, C("#ffb868"), 0.28 * K.lamp);
    g.pos(5, WH(ROOM_X1 - 0.09, (BLIND_TOP - 0.06 + bar) / 2, WIN_C[2]), Math.max(0.2, (BLIND_TOP - 0.06 - bar) * 1.4));
    g.col(5, C("#ffc870"), 0.14 * K.winGlow * smooth((BLIND_TOP - 0.06 - bar) / 0.25));
    g.commit(true);
    // ---- the lamp's pool + wall spill ----
    this.lampPool.set(WH(LAMP_L[0] + 0.1, 0.009, LAMP_L[2] + 0.45), 0.8, 0.6, C("#ffc880"), 0.16 * K.lamp);
    this.lampWash.look(C("#ffc078"), 0.2 * K.lamp);
    // ---- THE WINDOW: the haze slab under the blind (along the room sun) + motes + the long floor patch ----
    const d = V(...sunTravel("room"));
    this.haze.windows(WH(ROOM_X1 + 0.16, WY0 + open / 2, WIN_C[2]), V(0, 0, 1), V(0, 1, 0), WIN_W * 0.96, open, 1, WIN_W, d, 4.2, 0.7);
    this.haze.room([HOME[0] + ROOM_X0, HOME[1] + 0.02, HOME[2] + ROOM_BACK_Z], [HOME[0] + ROOM_X1 + 0.3, HOME[1] + ROOM_CEIL, HOME[2] + ROOM_FRONT_Z], [HOME[0], 0, HOME[2]]);
    this.haze.shape([0.3, 0.85], 0.08, 0.2, 0.6);
    const b = headAt(id, t, "bean"), bs = beanSoles(id, t), sg = signAt(id, t);
    // THE STRIP crosses BEAN (the brief: a feathered golden band across his lower body): no keep-out column (it hid the whole slab from
    // the trick cameras); his FACE, THE TRAILS + the FOLLOW sign get TIGHT per-ray guards, the band stays gentle (no veil, no washed arm)
    this.haze.cyl([]); this.haze.front(0); void bs;
    const six = id === 3 ? SIX_C.L : SIX_C.R;
    // (TIGHT guards: only the face / the trail discs / the sign stay clean, the light shows right round them)
    this.haze.guard([[b[0], b[1], b[2], -0.32], [HOME[0] + FOOT_C[0], HOME[1] + FOOT_C[1], HOME[2] + FOOT_C[2], -0.27], [HOME[0] + six[0], HOME[1] + six[1], HOME[2] + six[2], -0.3],
      sg ? [sg[0], sg[1], sg[2], -0.36] : [0, 0, 0, 0]]);
    this.haze.look(C("#ffd49a"), (0.55 + 0.35 * up) * K.haze * K.winGlow, T);
    this.motes.follow(this.haze); this.motes.look(C("#fff2c8"), (0.9 + 0.5 * up) * K.motes * K.winGlow, T);
    this.winPool.set(WH(ROOM_X1 - 0.5, 0.01, WIN_C[2] + 0.35), 0.5 + 0.25 * up, 1.5 + 0.6 * up, C("#ffc070"), (0.13 + 0.12 * up) * K.winGlow);
    yawPool(this.winPool, d.x, d.z);
  }
}
/** the blind's DOWN fraction (story turnAt.blind, same numbers: body blindAt): 0.5 half down in 1 / 4 + 3 to 463; the yank 0.56; snaps up 466-476 */
const blindDown = (id: number, f: number) => turnAt(id, f / 30).blind;

// ============================================================================ THE BRAIN
/** THE BRAIN (2): the eye windows' soft halos on the wall + a feathered sunset haze pair pouring in through them along the brain sun (fading
 *  out before the lens), motes in it, the hanging bulb's warm glow + halo, the footlights' warm glows + a soft wash on the stage top, a faint
 *  warm pool on the floor. Guards: the puppeteer's face + body, the marionette, the "R" / "L" tags. */
export class BrainFx extends Base {
  private haze = new Shaft(this.root, 20); private motes: Motes; private glows: Glows; private stagePool = new Pool(this.root); private floorPool = new Pool(this.root);
  private nFoot = 6;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.haze, 160, 53, 0.9);
    const items = [
      ...EYE_C.map((c) => ({ p: WB(c[0], c[1], BR_BACK_Z + 0.06), s: EYE_D * 1.9, bias: 0.02 })),                    // 0, 1 the eye halos
      { p: WB(...BULB_L), s: 0.35, bias: 0.1 }, { p: WB(...BULB_L), s: 1.5, bias: 0.1 },                               // 2, 3 the bulb
      { p: WB(BRAIN_SUN_P.x, BRAIN_SUN_P.y, BRAIN_SUN_P.z), s: 2 * 300 * Math.tan(THREE.MathUtils.degToRad(9)) },          // 4 the sun's halo (through the right eye)
    ];
    for (let i = 0; i < this.nFoot; i++) {
      const x = STAGE_L[0] - STAGE_W / 2 + 0.12 + ((STAGE_W - 0.24) * i) / (this.nFoot - 1);
      items.push({ p: WB(x, STAGE_H + 0.04, STAGE_L[2] + 0.02), s: 0.22, bias: 0.06 });                                // 5.. the footlights
    }
    this.glows = new Glows(this.root, items, 0.5, true);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows;
    for (let i = 0; i < 2; i++) g.col(i, C("#ffd8b0"), 0.09 * K.eyes);
    g.col(2, C("#fff2d0"), 0.75 * K.bulb); g.col(3, C("#ffc070"), 0.3 * K.bulb);
    g.col(4, C("#ffc080"), 0.35 * K.eyes);
    for (let i = 0; i < this.nFoot; i++) g.col(5 + i, C("#ffe0a0"), 0.5 * K.footlights);
    g.commit(true);
    const [A, B] = EYE_C, d = V(...sunTravel("brain"));
    this.haze.windows(WB((A[0] + B[0]) / 2, A[1], BR_BACK_Z - 0.2), V(1, 0, 0), V(0, 1, 0), EYE_D * 0.92, EYE_D * 0.92, 2, B[0] - A[0], d, 4.6, 0.7);
    this.haze.room([BRAIN[0] + BR_X0, BRAIN[1] + 0.02, BRAIN[2] + BR_BACK_Z - 0.3], [BRAIN[0] + BR_X1, BRAIN[1] + BR_CEIL, BRAIN[2] + BR_FRONT_Z], [BRAIN[0], 0, BRAIN[2]]);
    this.haze.shape([0.3, 0.8], 0.06, 0.2, 0.6);
    const ph = headAt(id, t, "puppeteer"), ps = puppeteerSoles(id, t), mh = headAt(id, t, "marionette"), R = barAt(id, t, "R").tag, L = barAt(id, t, "L").tag;
    this.haze.cyl([[ps[0], ps[2], 0.5, ph[1] + 0.3], [BRAIN[0] + STAGE_L[0], BRAIN[2] + STAGE_L[2] - 0.35, 0.4, mh[1] + 0.25]]); this.haze.front(1.4);
    this.haze.guard([[ph[0], ph[1], ph[2], -0.3], [R[0], R[1], R[2], -0.2], [L[0], L[1], L[2], -0.2], [mh[0], mh[1], mh[2], -0.14]]);
    this.haze.look(C("#ffd8b8"), 0.45 * K.haze * K.eyes, t);
    this.motes.follow(this.haze); this.motes.look(C("#fff4d8"), 1.0 * K.motes * K.eyes, t);
    this.stagePool.set(WB(STAGE_L[0], STAGE_H + 0.004, STAGE_L[2] - 0.22), STAGE_W * 0.42, 0.26, C("#ffd090"), 0.16 * K.footlights);
    this.floorPool.set(WB(0, 0.012, 0.6), 1.2, 0.9, C("#ffd8b0"), 0.07 * K.eyes);
  }
}
