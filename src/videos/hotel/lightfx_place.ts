// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash). Rules: every glow / haze is FEATHERED (no hard shaft lines, no beam edges: the
// HEADLAMP is a soft round glow + a faint feathered cone, never a beam); the disc + lamp blooms are DEPTH-TESTED billboards (a head, a wall or
// a sign simply hides them: never a veil, never a dark disc: every layer only ADDS light); the hazes keep the faces, the labels ("1st
// NIGHT", "DO NOT DISTURB", "LEFT" / "RIGHT", "WAKE UP") + the FOLLOW sign CLEAN (per-ray guards); nothing in the watermark corner (cornerK)
// or the hook band 0-75 (hookK).
// TIME: the hotel room is in THE LOOP: its drift runs on a LOOP-SAFE clock (loopT: one slow sine per loop, equal at 0 and 676); the brain
// house (hard cuts both sides) runs on t.
// Contracts read: story leftLampAt / snoreAt / watchAt / LAMP_C / DLAMP_HEAD / RNIGHT_C / NIGHTSTAND_C; sets_room discAt / WIN_RECT; cast
// headAt / signAt.
// LEAD PLACEHOLDER: RoomFx = the dreams BedroomFx (bubble halos removed; the "night-light" = the bedside lamp); BrainFx = three rough glows
// (the desk lamp, the headlamp, Righty's night-light). Build both to the lightfx.ts header.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  ROOM, BRAIN, LOOP_N, cycSin, smooth, leftLampAt, watchAt, plateAt, buttonAt, soundAt, RM_X0, RM_X1, RM_BACK_Z, RM_FRONT_Z, RM_CEIL, LAMP_C, LAMP_H,
  NIGHTSTAND_C, NIGHTSTAND_TOP, MATTRESS_Y, DLAMP_C, DLAMP_HEAD, RNIGHT_C, WAKE_C, METER_C, PLATE_L_C, PLATE_W, PLATE_H, DESK_TOP,
  BH_X0, BH_MID_X, BH_BACK_Z, BH_FRONT_Z, BH_FLOOR_Y, BH_CEIL_Y,
} from "./story";
import { headAt, signAt } from "./cast";
import { discAt, WIN_RECT } from "./sets_room";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WR = (x: number, y: number, z: number) => V(ROOM[0] + x, ROOM[1] + y, ROOM[2] + z);
const WB = (x: number, y: number, z: number) => V(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
const BEDROOM = ROOM;
/** the bedside lamp's bulb (the inherited "night-light" glow) */
const NIGHTLIGHT_C = [LAMP_C[0], LAMP_C[1] + LAMP_H * 0.72, LAMP_C[2]] as const;
/** the room's loop-safe drift clock: one slow sine per loop (equal at 0 and 676) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
type G4 = [number, number, number, number];
const g4 = (v: readonly number[] | null | undefined, r: number): G4 => (v ? [v[0], v[1], v[2], r] : [0, 0, 0, 0]);
const OFF = C("#000000");

/** 0..1 how far a world point (+ a screen radius in NDC) sits inside the top-left WATERMARK corner of the current frame */
const _pc = new THREE.Vector3();
const cornerK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return (1 - smooth((_pc.x - rad + 0.2) / 0.12)) * smooth((_pc.y + rad - 0.62) / 0.1);
};
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-62), out by 75; back up over the loop tail 646-676 (676 == 0) */
const hookW = (f: number) => (f < 62 ? 1 : f < 76 ? 1 - smooth((f - 62) / 13) : f >= 646 ? smooth((f - 646) / 30) : 0);
/** 0..1 how far a world point sits in the HOOK band (top ~12-37 % of the frame) of the current frame x hookW */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, f: number, rad = 0.1) => {
  const w = hookW(f);
  if (w <= 0) return 0;
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y + rad - 0.2) / 0.1) * w;
};

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}

// ============================================================================ THE BEDROOM
/** THE HOTEL ROOM (1, 3).
 *  night (= THE LOOP): THE MOON's soft cool bloom + wide halo round the painted disc (depth-tested: only through the window), a cool feathered
 *    spill round the window on the back wall, a faint cool FEATHERED moonbeam haze from the window over the bed (guards: BEAN's face, the
 *    bubble, the FOLLOW sign), a soft cool pool on the quilt's foot, slow cool motes; THE NIGHT-LIGHT's warm round glow (a loop-safe breath)
 *    + its warm pool on the nightstand top; a soft lilac halo BEHIND every dream bubble.
 *  dawn: THE SUN's warm bloom + a wide halo (depth-tested), a warm feathered spill round the window, a warm FEATHERED haze from the window
 *    down across the bed (guards), a warm pool on the quilt's foot, golden motes; the night-light dim.
 *  THE TIME-LAPSES: everything follows fkAt (K.moon / K.sun) + discAt (the discs' own path): a quick soft sweep, no flicker. */
export class RoomFx extends Base {
  private beam = new Shaft(this.root, 22); private moteBox = new Shaft(this.root, 4); private motes: Motes; private beamMotes: Motes;
  private glows: Glows; private nlPool = new Pool(this.root); private quiltPool = new Pool(this.root); private winWash: WallWash; private roomWash: WallWash;
  private nb = 0;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 90, 211, 0.8);
    this.beamMotes = new Motes(this.root, this.beam, 150, 97, 0.9);
    const nl = WR(...NIGHTLIGHT_C);
    this.glows = new Glows(this.root, [
      { p: V(0, 0, 0), s: 1, bias: -0.2 }, { p: V(0, 0, 0), s: 1, bias: -0.2 },    // 0, 1 the moon bloom + halo
      { p: V(0, 0, 0), s: 1, bias: -0.2 }, { p: V(0, 0, 0), s: 1, bias: -0.2 },    // 2, 3 the sun bloom + halo
      { p: nl, s: 0.16, bias: 0.04 }, { p: nl, s: 0.85, bias: -0.04 },             // 4, 5 the night-light core + halo
      ...Array.from({ length: this.nb }, () => ({ p: V(0, 0, 0), s: 0.6, bias: -0.06 })),   // 6.. the bubble halos (behind)
    ], 0.35, true);
    const [x0, x1, y0, y1, z] = WIN_RECT;
    this.winWash = new WallWash(this.root, WR((x0 + x1) / 2, (y0 + y1) / 2, z), V(1, 0, 0), V(0, 1, 0), x1 - x0 + 0.17, y1 - y0 + 0.17, 0.5, 0.045);
    // the wide room glow: the light pouring in through the pane washes the whole back wall (dawn: golden; night: a faint cool sheen)
    this.roomWash = new WallWash(this.root, WR((x0 + x1) / 2, (y0 + y1) / 2, z), V(1, 0, 0), V(0, 1, 0), x1 - x0 + 0.17, y1 - y0 + 0.17, 1.9, 0.05);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, T = loopT(f), D = discAt(id, f);
    const night = Math.max(0, 1 - D.d), day = D.d;
    // ---- THE DISCS' blooms (depth-tested: the wall hides them outside the pane; faded in the watermark corner) ----
    const mp = WR(D.moon.x, D.moon.y, D.moon.z), sp = WR(D.sun.x, D.sun.y, D.sun.z);
    const mk = (1 - cornerK(cam, mp, 0.15)) * D.moonA, sk = (1 - cornerK(cam, sp, 0.15)) * D.sunA;
    g.pos(0, mp, D.moonS * 2.2); g.pos(1, mp, D.moonS * 6.5); g.pos(2, sp, D.sunS * 2.8); g.pos(3, sp, D.sunS * 9);
    g.col(0, C("#e8f0ff"), 0.32 * mk * K.halo); g.col(1, C("#a8b8ff"), 0.16 * mk * K.halo);
    g.col(2, C("#fff0c8"), 0.45 * sk * K.halo); g.col(3, C("#ff9a60"), 0.24 * sk * K.halo);
    // ---- THE NIGHT-LIGHT (warm, always on; a loop-safe breath; dimmer in the day) ----
    const nlP = WR(...NIGHTLIGHT_C), br = 0.94 + 0.06 * cycSin(f, 2), nk = (0.45 + 0.55 * night) * br * (1 - hookK(cam, nlP, f, 0.05));
    g.col(4, C("#fff0c0"), 0.55 * nk * K.practicals); g.col(5, C("#ffb060"), 0.3 * nk * K.practicals);
    this.nlPool.set(WR(NIGHTSTAND_C[0] - 0.05, NIGHTSTAND_TOP + 0.004, NIGHTSTAND_C[2] + 0.02), 0.3, 0.24, C("#ffb060"), 0.22 * nk);
    g.commit(true);
    // ---- the spill round the window (cool at night, warm at dawn) ----
    const wc = C("#9ab0ff").lerp(C("#ffb070"), 0.35 + 0.65 * day);   // night: the moon's cool + the city's warm glow
    const hk = 1 - hookK(cam, WR(0.5, 1.9, RM_BACK_Z), f, 0);
    this.winWash.look(wc, (0.14 * night * K.moon + 0.34 * day * K.sun) * hk);
    this.roomWash.look(C("#7a8ce0").lerp(C("#ffb850"), day), (0.06 * night * K.moon + 0.36 * day * K.sun) * (1 - 0.7 * (1 - hk)));
    // ---- the FEATHERED window haze (from the pane down across the bed toward the lens; guards: BEAN's face, the bubble, the FOLLOW sign) ----
    const [x0, x1, y0, y1, wz] = WIN_RECT;
    const wcen = WR((x0 + x1) / 2, (y0 + y1) / 2 - 0.05, wz - 0.12), d = V(-0.12, -0.42, 1).normalize();
    this.beam.windows(wcen, V(1, 0, 0), V(0, 1, 0), (x1 - x0) * 0.9, (y1 - y0) * 0.95, 1, (x1 - x0), d, 2.7, 0.95);
    this.beam.room([BEDROOM[0] + RM_X0, BEDROOM[1] + 0.02, BEDROOM[2] + RM_BACK_Z + 0.02], [BEDROOM[0] + RM_X1, BEDROOM[1] + RM_CEIL, BEDROOM[2] + RM_FRONT_Z], [BEDROOM[0], 0, BEDROOM[2]]);
    this.beam.shape([0.35, 1.0], 0.08, 0.16, 0.5);
    this.beam.cyl([]); this.beam.front(0);
    this.beam.guard([g4(headAt(id, t, "bean"), -0.3), g4(signAt(id, t), -0.36), [0, 0, 0, 0], [0, 0, 0, 0]]);
    const bk = 1 - 0.6 * hookW(f);    // calmer under the hook text (loop-safe)
    this.beam.look(C("#a8b8ff").lerp(C("#ffc890"), day), (0.9 * night * K.moon + 2.0 * day * K.sun) * bk, T);
    this.beamMotes.follow(this.beam); this.beamMotes.look(C("#d8e0ff").lerp(C("#fff0c8"), day), (0.5 * night + 1.0 * day) * K.motes * bk, T);
    this.quiltPool.set(WR(0.45, MATTRESS_Y + 0.24, -0.75), 0.55, 0.45, C("#9ab0ff").lerp(C("#ffb878"), day), 0.1 * night * K.moon + 0.2 * day * K.sun);
    // ---- soft room motes, LOW over the bed front (never up in the hook band), loop-safe ----
    this.moteBox.windows(WR(-0.3, 1.0, -0.3), V(1, 0, 0), V(0, 1, 0), 2.0, 0.6, 1, 2.0, V(0, 0, 1), 1.4, 0.7);
    this.moteBox.room([BEDROOM[0] + RM_X0, BEDROOM[1] + 0.3, BEDROOM[2] + RM_BACK_Z], [BEDROOM[0] + RM_X1, BEDROOM[1] + 1.2, BEDROOM[2] + RM_FRONT_Z], [BEDROOM[0], 0, BEDROOM[2]]);
    this.moteBox.look(OFF, 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#c8d4ff").lerp(C("#ffe8c0"), day), 0.45 * K.motes * bk, T);
  }
}

// ============================================================================ THE BRAIN HOUSE
/** THE BRAIN HOUSE (2).
 *  dark (244-252): Righty's night-light a tiny warm glow + its floor pool (leftLampAt.right); everything else the cool starlit blue.
 *  watch (ON 252, the cause in frame): THE DESK LAMP's warm bloom (core + halo, with its overshoot: leftLampAt.desk) + a warm FEATHERED pool
 *    on the desk top + a wider soft pool on the LEFT room's floor + a warm spill on the left back wall round the shade + warm motes drifting
 *    in its light; THE HEADLAMP's soft round glow on Lefty's cap (leftLampAt.head, at cast headAt "lefty") + a soft round glow POOL on the
 *    desk top that sweeps with watchAt.sweep (NEVER a cone or a beam). The RIGHT room stays the cool dark blue (only the night-light).
 *  "left half" 326-352: a warm spill round the "LEFT" gable plate (plateAt.glow; a WallWash: nothing ON the plate, never a veil).
 *  "weird sound" 449+: the meter's red-zone bloom (soundAt.red), tucked behind the gauge; THE SLAM 463: the WAKE UP dome's red bloom
 *    (buttonAt.lit), tucked behind the dome (a rim halo: a mitten in front hides it). */
export class BrainFx extends Base {
  private glows: Glows; private deskPool = new Pool(this.root); private floorPool = new Pool(this.root); private headPool = new Pool(this.root);
  private nlPool = new Pool(this.root); private lampWash: WallWash; private plateWash: WallWash; private moteBox = new Shaft(this.root, 4); private motes: Motes;
  constructor() {
    super();
    const lb = WB(DLAMP_HEAD[0], DLAMP_HEAD[1] - 0.06, DLAMP_HEAD[2]);
    this.glows = new Glows(this.root, [
      { p: lb, s: 0.22, bias: 0.04 }, { p: lb, s: 1.4, bias: -0.06 },                                  // 0, 1 the desk lamp core + halo
      { p: V(0, 0, 0), s: 0.14, bias: 0.06 }, { p: V(0, 0, 0), s: 0.55, bias: 0.0 },                     // 2, 3 the headlamp core + soft glow
      { p: WB(...RNIGHT_C), s: 0.13, bias: 0.03 }, { p: WB(...RNIGHT_C), s: 0.5, bias: -0.02 },          // 4, 5 Righty's night-light
      { p: WB(WAKE_C[0], WAKE_C[1] + 0.07, WAKE_C[2]), s: 0.55, bias: -0.08 },                         // 6 the WAKE UP dome's red rim bloom
      { p: WB(METER_C[0], METER_C[1], METER_C[2]), s: 0.28, bias: -0.04 },                               // 7 the meter's red bloom
    ], 0.35, true);
    this.lampWash = new WallWash(this.root, WB(DLAMP_HEAD[0], DLAMP_HEAD[1] + 0.05, BH_BACK_Z), V(1, 0, 0), V(0, 1, 0), 0.04, 0.04, 0.75, 0.008);
    this.plateWash = new WallWash(this.root, WB(PLATE_L_C[0], PLATE_L_C[1], BH_FRONT_Z + 0.01), V(1, 0, 0), V(0, 1, 0), PLATE_W, PLATE_H, 0.32, 0.004);
    this.moteBox.cone(WB(DLAMP_HEAD[0], DLAMP_HEAD[1], DLAMP_HEAD[2]), V(0.35, -1, 0.25).normalize(), 0.9, 0.12, 0.6, 0.8);
    this.moteBox.room([BRAIN[0] + BH_X0, BRAIN[1] + BH_FLOOR_Y, BRAIN[2] + BH_BACK_Z], [BRAIN[0] + BH_MID_X, BRAIN[1] + BH_CEIL_Y, BRAIN[2] + BH_FRONT_Z], [BRAIN[0], 0, BRAIN[2]]);
    this.motes = new Motes(this.root, this.moteBox, 40, 313, 0.7);
  }
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, L = leftLampAt(t), W2 = watchAt(t), h = headAt(id, t, "lefty"), P = plateAt(t), Bt = buttonAt(t), S = soundAt(t);
    const warm = C("#ffd890"), desk = Math.max(0, L.desk);
    // ---- THE DESK LAMP ----
    g.col(0, C("#fff4d8"), 0.75 * desk); g.col(1, C("#ffb060"), 0.32 * desk);
    this.deskPool.set(WB(DLAMP_C[0] + 0.32, DESK_TOP + 0.004, DLAMP_C[2] + 0.12), 0.55, 0.3, warm, 0.34 * desk);
    this.floorPool.set(WB(-1.0, BH_FLOOR_Y + 0.012, -0.25), 1.05, 0.75, C("#ffb870"), 0.16 * desk);
    this.lampWash.look(C("#ffc070"), 0.3 * desk);
    this.moteBox.look(OFF, 0, t); this.motes.follow(this.moteBox); this.motes.look(C("#fff0c8"), 0.5 * desk * K.motes, t);
    // ---- THE HEADLAMP (a soft round glow on the cap + a soft round pool sweeping on the desk top; never a cone) ----
    const hp = h ? V(h[0], h[1] + 0.3, h[2] + 0.1) : V(0, -100, 0), hk = Math.max(0, L.head) * (h ? 1 - cornerK(cam, hp, 0.05) : 0);
    g.pos(2, hp); g.pos(3, hp); g.col(2, C("#fff8e0"), 0.6 * hk); g.col(3, C("#ffe0a0"), 0.22 * hk);
    const sx = h ? h[0] + 0.32 * W2.sweep : 0;
    this.headPool.set(WB(0, 0, 0).set(sx, BRAIN[1] + DESK_TOP + 0.006, BRAIN[2] - 0.02), 0.24, 0.16, C("#fff0c0"), 0.28 * hk);
    // ---- RIGHTY's NIGHT-LIGHT (tiny, warm, always) ----
    g.col(4, C("#ffe8b0"), 0.6 * L.right * 2); g.col(5, C("#ffb060"), 0.22 * L.right * 2);
    this.nlPool.set(WB(RNIGHT_C[0], BH_FLOOR_Y + 0.01, RNIGHT_C[2] + 0.25), 0.4, 0.3, C("#ffc080"), 0.5 * L.right);
    // ---- the blooms: the LEFT plate's warm spill, the dome's red rim, the meter's red ----
    this.plateWash.look(C("#ffe08a"), 0.55 * P.glow);
    g.col(6, C("#ff3a2a"), 0.8 * Bt.lit); g.col(7, C("#ff4a3a"), 0.22 * S.red);
    g.commit(true);
  }
}
