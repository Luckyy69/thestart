// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts. Rules: every glow / haze is FEATHERED (no hard shaft lines); the sun blooms + the window glow are DEPTH-TESTED
// billboards behind their openings, so the walls, the door, a head or a sign simply hide them (never a veil, never a dark disc: every layer
// only ADDS light); the haze keeps the faces, "REPEAT", "99%", the slice and the FOLLOW sign CLEAN (tight per-ray guards).
// TIME: the kitchen is in THE LOOP: its drift runs on a LOOP-SAFE clock (roomT: one slow sine per loop, equal at 0 and 743); the head + the
// mouth (hard cuts both sides) run on t.
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import type { FK } from "./lightfx";
import {
  HOME, HEAD, MOUTH, LOOP_N, FPS, cycSin, smooth, ROOM_X0, ROOM_X1, ROOM_BACK_Z, ROOM_FRONT_Z, ROOM_CEIL, WIN_C, WIN_W, WIN_H,
  PANTRY_L, PANTRY_W, PANTRY_FRONT_Z, PANTRY_H, PANTRY_BULB, GUM_L, HD_X0, HD_X1, HD_BACK_Z, HD_FRONT_Z, HD_CEIL, EYE_WIN_C, EYE_WIN_D,
  JUKE_L, JUKE_D, JUKE_H, HEAD_BULB, REPEAT_C, PROGRESS_C, MO_X0, MO_X1, MO_BACK_Z, MO_FRONT_Z, MO_CEIL, LIPS_W, TEETH_TOP_Y, TEETH_BOT_Y,
  STAGE_LAMP, SINGER_L, FOOTLIGHT_Z, jukeAt, notesAt, stageLift,
} from "./story";
import { headAt, signAt } from "./cast";
import { pantryAt, jukeboxAt } from "./body";
import { SUN_VIEW_P } from "./sets_kitchen";
import { HEAD_SUN_P } from "./sets_head";
import { MOUTH_SUN_P, MOUTH_SUN_R, MARQUEE } from "./sets_mouth";
import { Shaft, Motes, Glows, Pool } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WH = (x: number, y: number, z: number) => V(HOME[0] + x, HOME[1] + y, HOME[2] + z);
const WD = (x: number, y: number, z: number) => V(HEAD[0] + x, HEAD[1] + y, HEAD[2] + z);
const WM = (x: number, y: number, z: number) => V(MOUTH[0] + x, MOUTH[1] + y, MOUTH[2] + z);
/** the kitchen's loop-safe drift clock: one slow sine per loop (equal at 0 and 743) */
export const roomT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}
/** a lying pool's long axis along the (x, z) direction d */
const yawPool = (p: Pool, dx: number, dz: number) => { p.mesh.rotation.z = Math.atan2(-dx, -dz); };
const g4 = (v: readonly number[] | null | undefined, r: number): [number, number, number, number] => (v ? [v[0], v[1], v[2], r] : [0, 0, 0, 0]);

// ============================================================================ THE KITCHEN
/** THE KITCHEN (1, 3, 5).
 *  sunny: the low sun's bloom round the visible disc (through the window only), a soft warm glow outside the opening, a FEATHERED golden haze
 *    slab travelling in through the window along the room sun (fading out before the lens), motes in it, a long soft warm patch on the tiles
 *    from the window across BEAN's feet toward screen-right + the lens.
 *  THE TURN (3: 352-372): the pantry door is yanked open: its bulb's core + halo light up inside the cupboard (the VISIBLE cause), a warm GOLD
 *    FLOOD pours out of the opening across BEAN + the floor (a feathered slab whose strength follows the door: never ahead of it), sparkly
 *    gold motes in it, a gold pool on the tiles, a glint on the gum pack (358-368). "pantry" (5 to 700): held. THE LOOP (700-716): the flood
 *    dies with the door shutting (endAt.door) back to "sunny". */
export class KitchenFx extends Base {
  private haze = new Shaft(this.root, 22); private motes: Motes; private glows: Glows;
  private flood = new Shaft(this.root, 20); private fmotes: Motes;
  private winPool = new Pool(this.root); private floodPool = new Pool(this.root);
  constructor() {
    super();
    this.motes = new Motes(this.root, this.haze, 220, 41, 1.0);
    this.fmotes = new Motes(this.root, this.flood, 140, 77, 0.9);
    const sp = SUN_VIEW_P, b = PANTRY_BULB;
    this.glows = new Glows(this.root, [
      { p: WH(sp.x, sp.y, sp.z), s: 1 }, { p: WH(sp.x, sp.y, sp.z), s: 1 },                                                // 0, 1 the sun bloom
      { p: WH(ROOM_X0 - 1.6, WIN_C[1] - 0.1, WIN_C[2] + 0.4), s: 2.4 },                                                    // 2 the window bloom (outside)
      { p: WH(b[0], b[1], b[2]), s: 0.28, bias: 0.06 }, { p: WH(b[0], b[1] - 0.1, b[2] + 0.1), s: 1.1, bias: 0.04 },          // 3, 4 the pantry bulb
      { p: WH(PANTRY_L[0], 1.1, PANTRY_L[2] + 0.05), s: 1.5, bias: 0.0 },                                                   // 5 the glowing cupboard
      { p: WH(GUM_L[0], GUM_L[1], GUM_L[2] + 0.02), s: 0.22, bias: 0.04 },                                                  // 6 the gum pack's glint
    ], 0.5, true);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const T = roomT(f), g = this.glows, P = pantryAt(id, t), door = P.door;
    // the flood follows THE DOOR (the visible cause): a fraction of open = a fraction of light out; the look ramp warms the world under it
    const open = smooth(door / 0.75), fl = open * (0.65 + 0.35 * Math.max(K.flood, id === 5 ? 1 : 0)) * (id === 1 ? 0 : 1);
    // ---- glows ----
    const sp = WH(SUN_VIEW_P.x, SUN_VIEW_P.y, SUN_VIEW_P.z), sd = SUN_VIEW_P.distanceTo(V(ROOM_X0, WIN_C[1], WIN_C[2]));
    g.pos(0, sp, 2 * sd * Math.tan(THREE.MathUtils.degToRad(3.6))); g.pos(1, sp, 2 * sd * Math.tan(THREE.MathUtils.degToRad(11)));
    g.col(0, C("#fff2d0"), 0.6 * K.winGlow); g.col(1, C("#ffb070"), 0.36 * K.winGlow); g.col(2, C("#ffd0a0"), 0.24 * K.winGlow);
    const bulb = P.glow;
    g.col(3, C("#fff4d0"), 1.4 * bulb); g.col(4, C("#ffc060"), 0.6 * bulb); g.col(5, C("#ffb848"), 0.26 * bulb);
    // the gum pack twinkles like treasure while it sits on the shelf in the glow (358-368), loop-safe elsewhere (0)
    const tw = id === 3 && P.gumOnShelf ? smooth((f - 356) / 3) * (1 - smooth((f - 366) / 3)) * (0.75 + 0.25 * Math.sin(f * 1.3)) : 0;
    g.col(6, C("#fffbe8"), 0.75 * tw);
    g.commit(true);
    // ---- the guards: BEAN's face, the FOLLOW sign ----
    const hb = headAt(id, t, "bean"), sg = id === 5 ? signAt(id, t) : null;
    const guards: [number, number, number, number][] = [g4(hb, -0.3), g4(sg, -0.36)];
    // ---- THE WINDOW: the haze slab (along the room sun) + motes + the floor patch ----
    const d = V(...sunTravel("sunny"));
    const WY0 = WIN_C[1] - WIN_H / 2;
    this.haze.windows(WH(ROOM_X0 - 0.16, WIN_C[1], WIN_C[2]), V(0, 0, 1), V(0, 1, 0), WIN_W * 0.96, WIN_H * 0.96, 1, WIN_W, d, 4.4, 0.65);
    this.haze.room([HOME[0] + ROOM_X0 - 0.3, HOME[1] + 0.02, HOME[2] + ROOM_BACK_Z], [HOME[0] + ROOM_X1, HOME[1] + ROOM_CEIL, HOME[2] + ROOM_FRONT_Z], [HOME[0], 0, HOME[2]]);
    this.haze.shape([0.34, 0.9], 0.08, 0.2, 0.55);
    this.haze.cyl([]); this.haze.front(0); this.haze.guard(guards);
    this.haze.look(C("#ffc890"), 1.55 * (K.haze / 0.6) * K.winGlow, T);
    this.motes.follow(this.haze); this.motes.look(C("#fff0d0"), 1.0 * (K.motes / 0.8) * K.winGlow, T);
    void WY0;
    this.winPool.set(WH(-0.75, 0.01, 0.35), 0.55, 1.7, C("#ffa868"), 0.2 * K.strip);
    yawPool(this.winPool, d.x, d.z);
    // ---- THE PANTRY FLOOD: a feathered gold slab out of the cupboard's opening toward BEAN + the lens ----
    if (fl > 0.003) {
      const fd = V(-0.36, -0.16, 1).normalize();
      this.flood.windows(WH(PANTRY_L[0], PANTRY_H * 0.5, PANTRY_FRONT_Z - 0.12), V(1, 0, 0), V(0, 1, 0), PANTRY_W * 0.9, PANTRY_H * 0.86, 1, PANTRY_W, fd, 3.2, 0.8);
      this.flood.room([HOME[0] + ROOM_X0, HOME[1] + 0.02, HOME[2] + PANTRY_FRONT_Z - 0.5], [HOME[0] + ROOM_X1, HOME[1] + ROOM_CEIL, HOME[2] + ROOM_FRONT_Z], [HOME[0], 0, HOME[2]]);
      this.flood.shape([0.3, 0.88], 0.06, 0.2, 0.45);
      this.flood.cyl([]); this.flood.front(0); this.flood.guard(guards);
      this.flood.look(C("#ffc860"), 1.7 * fl, T);
      this.fmotes.follow(this.flood); this.fmotes.look(C("#fff2b0"), 1.2 * fl, T);
    } else { this.flood.look(C("#000000"), 0, T); this.fmotes.look(C("#000000"), 0, T); }
    this.floodPool.set(WH(0.55, 0.012, 0.45), 0.75, 1.05, C("#ffb850"), 0.3 * fl);
    yawPool(this.floodPool, -0.36, 1);
  }
}

// ============================================================================ THE JUKEBOX ROOM
/** THE JUKEBOX ROOM (2): THE JUKEBOX's amber neon (a halo tucked BEHIND its body: a backlit rim, never a veil on the record / the marquee /
 *  "99%"; a warm pool on the floor + the rug; both pulse gently ON the beat), the slice's hot glow on the record (jukeAt.slice: the hottest
 *  thing in C2record), the red flash spill on "finish" 283+ (jukeAt.flash: a two-drawing 2 Hz alternation, each colour held >= 7 frames), the
 *  two eye windows' feathered sun beams + haze + motes (along the head sun, fading out before the lens), their halos on the wall, the sun's
 *  halo through the right eye, the hanging bulb's warm glow. Guards: the worker's face, "REPEAT", "99%". */
export class HeadFx extends Base {
  private haze = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  private neonPool = new Pool(this.root); private flashPool = new Pool(this.root); private bulbPool = new Pool(this.root);
  constructor() {
    super();
    this.motes = new Motes(this.root, this.haze, 170, 53, 0.9);
    const jz = JUKE_L[2] - JUKE_D / 2 - 0.12;
    this.glows = new Glows(this.root, [
      ...EYE_WIN_C.map((c) => ({ p: WD(c[0], c[1], HD_BACK_Z + 0.06), s: EYE_WIN_D * 1.9, bias: 0.02 })),                    // 0, 1 the eye-window halos
      { p: WD(...HEAD_BULB), s: 0.32, bias: 0.1 }, { p: WD(...HEAD_BULB), s: 1.5, bias: 0.1 },                                // 2, 3 the bulb
      { p: WD(HEAD_SUN_P.x, HEAD_SUN_P.y, HEAD_SUN_P.z), s: 2 * 300 * Math.tan(THREE.MathUtils.degToRad(7.5)) },              // 4 the sun's halo
      { p: WD(0, JUKE_H * 0.62, jz), s: 2.6, bias: 0 }, { p: WD(0, JUKE_H * 0.9, jz), s: 1.6, bias: 0 },                     // 5, 6 the neon backlight halo
      { p: WD(0, 1, -0.8), s: 0.3, bias: 0.06 },                                                                              // 7 the slice glow (moved per frame)
    ], 0.5, true);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, J = jukeAt(id, t), JB = jukeboxAt(id, t);
    const pulse = 0.88 + 0.12 * Math.max(0, 1 - J.beat * 3) ** 2;
    for (let i = 0; i < 2; i++) g.col(i, C("#ffd8c0"), 0.1 * K.eyeBeams);
    g.col(2, C("#fff2d0"), 0.75 * K.bulb); g.col(3, C("#ffc070"), 0.26 * K.bulb);
    g.col(4, C("#ffc080"), 0.34 * K.eyeBeams);
    g.col(5, C("#ffa040"), 0.34 * K.neon * pulse); g.col(6, C("#ff70a0"), 0.22 * K.neon * pulse);
    // the slice glow rides the spinning slice (its mid radius, its mid angle; clockwise from 12 o'clock: body jukeboxAt's convention)
    const a = J.spin + 0, rr = 0.27 * 0.62, R0 = JB.record;
    g.pos(7, V(R0[0] + rr * Math.sin(a), R0[1] + rr * Math.cos(a), R0[2] + 0.03), 0.34);
    g.col(7, C("#fff08a"), 0.55 * J.slice);
    g.commit(true);
    // the neon's floor pool (+ the rug), beat-pulsed; the red flash spill (283+); the bulb's faint pool
    this.neonPool.set(WD(0, 0.012, JUKE_L[2] + 0.9), 1.25, 1.0, C("#ffa050"), 0.26 * K.neon * pulse);
    this.flashPool.set(WD(0, 0.014, JUKE_L[2] + 0.8), 1.1, 0.9, C("#ff3a3a"), 0.22 * J.flash);
    this.bulbPool.set(WD(HEAD_BULB[0], 0.01, HEAD_BULB[2]), 0.9, 0.9, C("#ffd8a0"), 0.06 * K.bulb);
    // the eye-window beams (a pair of soft ovals along the head sun)
    const [A, B] = EYE_WIN_C, d = V(...sunTravel("head"));
    this.haze.windows(WD((A[0] + B[0]) / 2, A[1], HD_BACK_Z - 0.3), V(1, 0, 0), V(0, 1, 0), EYE_WIN_D * 0.9, EYE_WIN_D * 0.9, 2, B[0] - A[0], d, 5.0, 0.62);
    this.haze.room([HEAD[0] + HD_X0, HEAD[1] + 0.02, HEAD[2] + HD_BACK_Z - 0.35], [HEAD[0] + HD_X1, HEAD[1] + HD_CEIL, HEAD[2] + HD_FRONT_Z], [HEAD[0], 0, HEAD[2]]);
    this.haze.shape([0.3, 0.82], 0.06, 0.22, 0.55);
    const hw = headAt(id, t, "worker"), rc = REPEAT_C, pc = PROGRESS_C;
    this.haze.cyl([]); this.haze.front(0);
    this.haze.guard([g4(hw, -0.24), g4([HEAD[0] + rc[0], HEAD[1] + rc[1], HEAD[2] + rc[2]], -0.26), g4([HEAD[0] + pc[0], HEAD[1] + pc[1], HEAD[2] + pc[2]], -0.45)]);
    this.haze.look(C("#ffd8c0"), 2.0 * K.haze * K.eyeBeams, t);
    this.motes.follow(this.haze); this.motes.look(C("#fff4d8"), 1.0 * K.motes * K.eyeBeams, t);
  }
}

// ============================================================================ BACKSTAGE
/** BACKSTAGE (4): THE SPOTLIGHT (its lens core + halo at the visible lamp, a soft feathered CONE down to the singer, a soft pool on the stage
 *  round him: NO hard edge), the footlights' warm row glow (rides the stage bounce: story stageLift), the marquee bulbs' halos along the upper
 *  lip, THE LOW SUN's bloom between the teeth + the feathered backlight beams pouring in through the gap + motes. The spot DIMS a touch when the
 *  song dies (490-505: notesAt.fizzle). Guards: the singer's face. */
export class StageFx extends Base {
  private haze = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  private spot = new Shaft(this.root, 18); private spotPool = new Pool(this.root); private footPool = new Pool(this.root);
  private nFoot = 7; private aim: THREE.Vector3; private lampP: THREE.Vector3;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.haze, 150, 61, 0.9);
    this.lampP = V(...STAGE_LAMP); this.aim = V(SINGER_L[0], 0.55, SINGER_L[2]).sub(this.lampP).normalize();
    const lens = this.lampP.clone().addScaledVector(this.aim, 0.15), sp = MOUTH_SUN_P;
    const items = [
      { p: WM(lens.x, lens.y, lens.z), s: 0.3, bias: 0.05 }, { p: WM(lens.x, lens.y, lens.z), s: 1.1, bias: 0.04 },          // 0, 1 the spot lens
      { p: WM(sp.x, sp.y, sp.z), s: MOUTH_SUN_R * 2.4 }, { p: WM(sp.x, sp.y, sp.z), s: MOUTH_SUN_R * 5.5 },                     // 2, 3 the sun bloom
      ...MARQUEE.map((m) => ({ p: WM(m.x, m.y, m.z), s: 0.16, bias: 0.03 })),                                                // 4.. the marquee bulbs
    ];
    for (let i = 0; i < this.nFoot; i++) items.push({ p: WM(-1.5 + i * 0.5, 0.08, FOOTLIGHT_Z), s: 0.42, bias: 0.04 });   // the footlights
    this.glows = new Glows(this.root, items, 0.5, true);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, N = notesAt(id, t), lift = stageLift(id, t), dim = 1 - 0.3 * N.fizzle, f = t * FPS;
    g.col(0, C("#fff4d8"), 0.85 * K.spot * dim); g.col(1, C("#ffd090"), 0.34 * K.spot * dim);
    g.col(2, C("#fff0c8"), 0.45 * K.teeth); g.col(3, C("#ffb070"), 0.16 * K.teeth);
    const nm = MARQUEE.length;
    for (let i = 0; i < nm; i++) g.col(4 + i, C("#ffd890"), (0.32 + 0.08 * Math.sin(f * 0.21 + i * 1.7)) * K.foot);   // a slow, soft chase (never a strobe)
    for (let i = 0; i < this.nFoot; i++) { g.pos(4 + nm + i, WM(-1.5 + i * 0.5, 0.08 + lift, FOOTLIGHT_Z)); g.col(4 + nm + i, C("#ffc070"), 0.3 * K.foot); }
    g.commit(true);
    // THE SPOT: a soft cone from the lamp to the singer + its pool on the stage (rides the bounce)
    const L = WM(this.lampP.x, this.lampP.y, this.lampP.z), len = V(SINGER_L[0], 0.55, SINGER_L[2]).distanceTo(this.lampP) + 0.5;
    this.spot.cone(L.clone().addScaledVector(this.aim, 0.16), this.aim, len, 0.07, 0.55, 0.92);
    this.spot.room([MOUTH[0] + MO_X0, MOUTH[1] + lift + 0.01, MOUTH[2] + MO_BACK_Z], [MOUTH[0] + MO_X1, MOUTH[1] + MO_CEIL, MOUTH[2] + MO_FRONT_Z], [MOUTH[0], 0, MOUTH[2]]);
    this.spot.shape([0.6, 1.0], 0.1, 0.16, 0.35);
    const hs = headAt(id, t, "singer");
    this.spot.cyl([]); this.spot.front(0); this.spot.guard([g4(hs, -0.2)]);
    this.spot.look(C("#ffe0a8"), 1.1 * K.spot * dim, t);
    this.spotPool.set(WM(SINGER_L[0], 0.012 + lift, SINGER_L[2] + 0.15), 0.62, 0.55, C("#ffd8a0"), 0.34 * K.spot * dim);
    this.footPool.set(WM(0, 0.013 + lift, FOOTLIGHT_Z - 0.35), 1.8, 0.45, C("#ffb870"), 0.16 * K.foot);
    // THE SUN between the teeth: feathered backlight beams through the gap (upper teeth TEETH_TOP_Y .. lower teeth TEETH_BOT_Y + the bounce)
    const d = V(...sunTravel("stage")), gy0 = TEETH_BOT_Y + lift, gy1 = TEETH_TOP_Y;
    this.haze.windows(WM(0, (gy0 + gy1) / 2, MO_BACK_Z - 0.25), V(1, 0, 0), V(0, 1, 0), LIPS_W * 0.86, Math.max(0.1, gy1 - gy0) * 1.1, 1, LIPS_W, d, 4.6, 0.7);
    this.haze.room([MOUTH[0] + MO_X0, MOUTH[1] + lift + 0.01, MOUTH[2] + MO_BACK_Z - 0.3], [MOUTH[0] + MO_X1, MOUTH[1] + MO_CEIL, MOUTH[2] + MO_FRONT_Z], [MOUTH[0], 0, MOUTH[2]]);
    this.haze.shape([0.3, 0.85], 0.06, 0.2, 0.55);
    this.haze.cyl([]); this.haze.front(0); this.haze.guard([g4(hs, -0.2)]);
    this.haze.look(C("#ffd8a8"), 0.95 * K.haze * K.teeth, t);
    this.motes.follow(this.haze); this.motes.look(C("#fff0d8"), 0.8 * K.motes * K.teeth, t);
  }
}
