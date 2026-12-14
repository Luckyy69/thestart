// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash). Rules: every glow / haze / beam is FEATHERED (no hard shaft lines); the sun
// blooms are DEPTH-TESTED billboards (a head or a sign simply hides them: never a veil, never a dark disc: every layer only ADDS light); the
// beams + hazes keep the faces, "WHERE AM I?", the labels + the FOLLOW sign CLEAN (tight per-ray guards).
// TIME: the bedroom predawn (1, 5) is in THE LOOP: its drift runs on a LOOP-SAFE clock (loopT: one slow sine per loop, equal at 0 and 649);
// the rest (hard cuts both sides) runs on t.
// Contracts read: story clockAt (via body clockBodyAt), roommateAt (the clashes), dialAt / hormoneAt / pipeBubblesAt / lidsAt (via body),
// memeAt (the bubble guard); body clockBodyAt / dialBodyAt / tankAt / wallClockAt / gaugeAt / statusSignAt; cast headAt / signAt; cast_al_chars
// potAt / clipAt.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { ROOM, BRAIN, LOOP_N, cycSin, smooth, pipeBubblesAt, hormoneAt, roommateAt, memeAt, lidsAt, BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, RM_X0, RM_X1, RM_BACK_Z, RM_FRONT_Z, RM_CEIL, EYE_WIN_C, EYE_WIN_D, NIGHTSTAND_C, NIGHTSTAND_TOP, BED_X0, BED_X1 } from "./story";
import { headAt, signAt } from "./cast";
import { potAt, clipAt } from "./cast_al_chars";
import { clockBodyAt, dialBodyAt, tankAt, wallClockAt, gaugeAt, statusSignAt } from "./body";
import { ROOM_SUN_P, ROOM_SUN_D, STREETLAMP_P, HALL_LAMP_P, WIN_RECT } from "./sets_bedroom";
import { BRAIN_SUN_P, BRAIN_SUN_D, LAMP_C, BR_DOME_TOP } from "./sets_brain";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WR = (x: number, y: number, z: number) => V(ROOM[0] + x, ROOM[1] + y, ROOM[2] + z);
const WB = (x: number, y: number, z: number) => V(BRAIN[0] + x, BRAIN[1] + y, BRAIN[2] + z);
const v3 = (a: readonly number[]) => V(a[0], a[1], a[2]);
/** the bedroom's loop-safe drift clock: one slow sine per loop (equal at 0 and 649) */
export const loopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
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
/** 0..1 how far a world point sits in the HOOK band (top 12-37 % of the frame) of the current frame */
const hookK = (cam: THREE.Camera, p: THREE.Vector3, rad = 0.1) => {
  _pc.copy(p).project(cam);
  if (_pc.z > 1) return 0;
  return smooth((_pc.y + rad - 0.2) / 0.1);
};

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}

// ============================================================================ THE BEDROOM
/** THE BEDROOM (1, 3, 5).
 *  predawn (1, 5 = THE LOOP): the bedside CLOCK's warm amber glow (a tight core round the face + a soft warm halo + a small pool on the
 *    table top: clockAt.glow, loop-safe), the RING's warm pulse (45-54, held 2-frame steps), the hall night-light's glow through the door,
 *    the far streetlamp's tiny glow in the window, faint cool motes low over the bed (loop-safe); NOTHING in the hook band in C1hook.
 *  sunrise (3): THE SUN DISC's bloom (a core + a wide soft halo, depth-tested: BEAN's head simply hides it), a warm FEATHERED spill round
 *    the window on the back wall, long FEATHERED golden beams from the window down across the bed + floor (guards: BEAN's face, "WHERE AM
 *    I?", the roommate's face), a warm pool where they land, haze + motes in them; the pot-lid CLASHES = a soft white pop at the pot. */
export class RoomFx extends Base {
  private beams = new Shaft(this.root, 22); private moteBox = new Shaft(this.root, 4); private motes: Motes; private sunMotes: Motes;
  private glows: Glows; private clockPool = new Pool(this.root); private sunPool = new Pool(this.root); private hallPool = new Pool(this.root);
  private winWash: WallWash;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 110, 211, 0.8);
    this.sunMotes = new Motes(this.root, this.beams, 200, 97, 1.0);
    const K = clockBodyAt(1, 0);
    this.glows = new Glows(this.root, [
      { p: v3(K.face), s: 0.2, bias: 0.02 }, { p: v3(K.face), s: 0.75, bias: -0.06 },                  // 0, 1 the clock face core + its warm halo
      { p: WR(STREETLAMP_P.x, STREETLAMP_P.y, STREETLAMP_P.z), s: 0.55, bias: 0.02 },                    // 2 the far streetlamp
      { p: WR(HALL_LAMP_P.x, HALL_LAMP_P.y, HALL_LAMP_P.z), s: 0.24, bias: 0.04 }, { p: WR(HALL_LAMP_P.x, HALL_LAMP_P.y, HALL_LAMP_P.z), s: 1.3, bias: 0.04 },   // 3, 4 the hall night-light
      { p: WR(ROOM_SUN_P.x, ROOM_SUN_P.y, ROOM_SUN_P.z), s: 2 * ROOM_SUN_D * Math.tan(THREE.MathUtils.degToRad(5.5)), bias: -0.3 },       // 5 the sun's core bloom
      { p: WR(ROOM_SUN_P.x, ROOM_SUN_P.y, ROOM_SUN_P.z), s: 2 * ROOM_SUN_D * Math.tan(THREE.MathUtils.degToRad(16)), bias: -0.3 },        // 6 the sun's wide halo
      { p: V(0, 0, 0), s: 0.7, bias: 0.05 },                                                              // 7 the clash pop (at the pot)
    ], 0.35, true);
    const [x0, x1, y0, y1, z] = WIN_RECT;
    this.winWash = new WallWash(this.root, WR((x0 + x1) / 2, (y0 + y1) / 2, z), V(1, 0, 0), V(0, 1, 0), x1 - x0 + 0.16, y1 - y0 + 0.16, 0.55, 0.04);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, sunrise = id === 3, T = sunrise ? t : loopT(f);
    // ---- THE CLOCK (its amber face glow: loop-safe pulse = clockAt.glow; the ring 45-54 = a warm pulse in 2-frame steps) ----
    const Kc = clockBodyAt(id, t), face = v3(Kc.face), ring = Kc.ring > 0 ? 0.35 + 0.25 * (Math.floor(f / 2) % 2) : 0;
    g.pos(0, face); g.pos(1, face);
    const cg = K.clock * Kc.glow;
    g.col(0, C("#ffc070"), 0.32 * cg + 0.25 * ring); g.col(1, C("#ff9a40"), 0.2 * cg + 0.22 * ring);
    this.clockPool.set(WR(NIGHTSTAND_C[0], NIGHTSTAND_TOP + 0.004, NIGHTSTAND_C[2] + 0.04), 0.26, 0.2, C("#ffb060"), 0.2 * cg + 0.2 * ring);
    // ---- the streetlamp (predawn only; out of the hook band) + the hall night-light (dim warm, both looks) ----
    const lampP = WR(STREETLAMP_P.x, STREETLAMP_P.y, STREETLAMP_P.z);
    g.col(2, C("#ffd890"), 0.5 * K.skyGlow * (1 - hookK(cam, lampP, 0.05)) * (1 - cornerK(cam, lampP, 0.05)));
    const hallP = WR(HALL_LAMP_P.x, HALL_LAMP_P.y, HALL_LAMP_P.z), hk = 1 - hookK(cam, hallP, 0.1);
    g.col(3, C("#fff0c8"), 0.9 * hk); g.col(4, C("#ffb870"), (sunrise ? 0.12 : 0.22) * hk);
    this.hallPool.set(WR(HALL_LAMP_P.x + 0.45, 0.01, HALL_LAMP_P.z + 0.6), 0.6, 1.0, C("#ffc080"), 0.18 * hk);
    // ---- THE SUN (sunrise): the bloom round the painted disc + the warm spill round the window ----
    const sp = WR(ROOM_SUN_P.x, ROOM_SUN_P.y, ROOM_SUN_P.z), ck = 1 - cornerK(cam, sp, 0.2);
    g.col(5, C("#fff0c8"), 0.42 * K.halo * ck); g.col(6, C("#ff9a60"), 0.22 * K.halo * ck);
    this.winWash.look(C("#ffb070"), 0.32 * K.halo);
    // ---- the clash pops (3: roommateAt.bang ON 497 + 503, decaying; never a strobe) ----
    const bang = roommateAt(id, t).bang;
    if (sunrise) { g.pos(7, v3(potAt(id, t))); g.col(7, C("#fff4e0"), 0.45 * Math.max(0, bang)); } else g.col(7, OFF, 0);
    g.commit(true);
    // ---- the long FEATHERED window beams (sunrise): from the pane down across the bed + floor; guards: BEAN's face, the bubble, the roommate ----
    const [x0, x1, y0, y1, wz] = WIN_RECT, wc = WR((x0 + x1) / 2, (y0 + y1) / 2, wz - 0.15);
    const hz = V(-(ROOM_SUN_P.x - (x0 + x1) / 2), 0, -(ROOM_SUN_P.z - wz)).normalize();
    const d = V(hz.x * 0.3, -0.5, 1).normalize();   // down across the quilt onto the floor in front of the bed
    this.beams.windows(wc, V(1, 0, 0), V(0, 1, 0), (x1 - x0) * 0.42, (y1 - y0) * 0.85, 2, (x1 - x0) * 0.5, d, 2.6, 0.7);
    this.beams.room([ROOM[0] + RM_X0, ROOM[1] + 0.02, ROOM[2] + RM_BACK_Z + 0.02], [ROOM[0] + RM_X1, ROOM[1] + RM_CEIL, ROOM[2] + RM_FRONT_Z], [ROOM[0], 0, ROOM[2]]);
    this.beams.shape([0.5, 1.0], 0.06, 0.3, 0.45);
    this.beams.cyl([]); this.beams.front(0);
    const M = memeAt(id, t), bub = M.bubble > 0.01 ? (() => { const h = headAt(id, t); return [h[0] + 0.5, h[1] + 0.34, h[2] + 0.1]; })() : null;
    this.beams.guard([g4(headAt(id, t, "bean"), -0.3), g4(bub, -0.42), g4(sunrise ? headAt(id, t, "roommate") : null, -0.25), [0, 0, 0, 0]]);
    this.beams.look(C("#ffc890"), 2.4 * K.beams, T);
    this.sunMotes.follow(this.beams); this.sunMotes.look(C("#fff0c8"), 1.1 * K.motes * K.beams, T);
    this.sunPool.set(WR(-0.35, 0.012, 0.55), 1.1, 0.7, C("#ffb878"), 0.16 * K.beams);
    // ---- predawn motes: faint, LOW over the bed front + the clock (never up in the hook band), loop-safe ----
    const pre = 1 - K.beams;
    this.moteBox.windows(WR((BED_X0 + BED_X1) / 2 - 0.3, 0.9, -0.3), V(1, 0, 0), V(0, 1, 0), 1.8, 0.55, 1, 1.8, V(0, 0, 1), 1.4, 0.7);
    this.moteBox.room([ROOM[0] + RM_X0, ROOM[1] + 0.3, ROOM[2] + RM_BACK_Z], [ROOM[0] + RM_X1, ROOM[1] + 1.15, ROOM[2] + RM_FRONT_Z], [ROOM[0], 0, ROOM[2]]);
    this.moteBox.look(OFF, 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#b8c8ff"), 0.5 * K.motes * pre, T);
  }
}

// ============================================================================ THE BRAIN
/** THE BRAIN NIGHT SHIFT (2, 4).
 *  night (2 to 373): the DIAL's soft face glow (dialAt.face) + a warm halo BEHIND the plaque (dialAt.glow: the text stays crisp), the TANK's
 *    orange inner glow (hormoneAt.tank) + a halo behind its label (hormoneAt.label), every BUBBLE's small round glow, the floor LAMP (core +
 *    halo + a warm floor pool), the wall clock's face glow, the WAKE gauge's glow (hormoneAt.level).
 *  THE TURN (373-381, lidsAt.open): two warm FEATHERED beams pour from the eye windows down across the room (guards: the worker's face, the
 *    status sign, the clipboard), golden haze + motes in them, the eye-window halos + the SUN's bloom in the right window.
 *  dry (4): flat glare: wide soft white halos at both open windows + a pale floor wash, the practicals OFF (tank dark, lamp off), dust motes. */
export class BrainFx extends Base {
  private beams = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  private lampPool = new Pool(this.root); private sunPool = new Pool(this.root); private nb = 22;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.beams, 190, 53, 0.95);
    const D = dialBodyAt(2, 200), Tk = tankAt(2, 200), Wc = wallClockAt(2, 200), Gg = gaugeAt(2, 200);
    const lamp = WB(...LAMP_C);
    this.glows = new Glows(this.root, [
      { p: v3(D.C), s: 1.5, bias: -0.08 }, { p: v3(D.plaque), s: 1.25, bias: -0.06 },                                         // 0, 1 the dial halo, the plaque halo (behind)
      { p: v3(Tk.C), s: 1.6, bias: -0.05 }, { p: v3(Tk.label), s: 1.25, bias: -0.08 },                                        // 2, 3 the tank glow, the label halo (behind)
      { p: lamp.clone().add(V(0, -0.04, 0)), s: 0.28, bias: 0.05 }, { p: lamp, s: 1.4, bias: 0.02 },                          // 4, 5 the lamp core + halo
      { p: v3(Wc.C), s: 0.95, bias: -0.06 }, { p: v3(Gg.C), s: 0.8, bias: -0.06 },                                             // 6, 7 the wall clock halo, the gauge halo
      ...EYE_WIN_C.map((c) => ({ p: WB(c[0], c[1], BR_BACK_Z + 0.06), s: EYE_WIN_D * 2.1, bias: 0.02 })),                    // 8, 9 the eye-window halos
      { p: WB(BRAIN_SUN_P.x, BRAIN_SUN_P.y, BRAIN_SUN_P.z), s: 2 * BRAIN_SUN_D * Math.tan(THREE.MathUtils.degToRad(6.5)), bias: -0.3 },   // 10 the sun core bloom
      { p: WB(BRAIN_SUN_P.x, BRAIN_SUN_P.y, BRAIN_SUN_P.z), s: 2 * BRAIN_SUN_D * Math.tan(THREE.MathUtils.degToRad(15)), bias: -0.3 },    // 11 the sun wide halo
      ...Array.from({ length: this.nb }, () => ({ p: V(0, 0, 0), s: 0.2, bias: 0.03 })),                                       // 12.. the bubbles
    ], 0.35, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, P = K.practicals, D = dialBodyAt(id, t), Tk = tankAt(id, t), Gg = gaugeAt(id, t);
    const breathe = 0.96 + 0.04 * Math.sin(f * 0.19);
    g.col(0, C("#ffd890"), (0.12 + 0.2 * D.face) * P); g.col(1, C("#ffc060"), 0.3 * D.glow * P);
    g.col(2, C("#ff9a3a"), 0.34 * Tk.tank * P * breathe); g.col(3, C("#ffb050"), 0.3 * hormoneAt(id, t).label * P);
    const lampK = id === 4 ? 0 : f < 373 ? 1 : 1 - 0.55 * Math.min(1, (f - 373) / 8);
    g.col(4, C("#fff0c8"), 0.9 * lampK); g.col(5, C("#ffb060"), 0.26 * lampK);
    g.col(6, C("#fff0d0"), 0.16 * P); g.col(7, C("#ffd070"), 0.22 * Gg.level * P);
    this.lampPool.set(WB(LAMP_C[0], 0.012, LAMP_C[2] + 0.35), 0.9, 0.75, C("#ffc888"), 0.2 * lampK);
    // the eye windows (dawn: warm halos as the blinds lift; dry: wide white glare) + the sun's bloom (the right window)
    const open = Math.min(1, Math.max(0, lidsAt(id, t).open)), wk = EYE_WIN_C.map((c) => 1 - cornerK(cam, WB(c[0], c[1], BR_BACK_Z), 0.2));
    EYE_WIN_C.forEach((_, i) => g.col(8 + i, id === 4 ? C("#fff8e8") : C("#ffd0a0"), (0.16 * K.beams + 0.26 * K.glare) * open * wk[i]));
    const sp = WB(BRAIN_SUN_P.x, BRAIN_SUN_P.y, BRAIN_SUN_P.z), sk = (1 - cornerK(cam, sp, 0.15)) * open;
    g.col(10, C("#fff0c8"), (0.45 * K.halo + 0.3 * K.glare) * sk); g.col(11, C("#ff9a60"), (0.22 * K.halo + 0.1 * K.glare) * sk);
    // the bubbles (story pipeBubblesAt: small warm round glows, each fades in with its k)
    const bubs = pipeBubblesAt(id, t);
    for (let i = 0; i < this.nb; i++) {
      const b = bubs[i];
      if (b) { g.pos(12 + i, v3(b.P), b.r * 4.2); g.col(12 + i, C("#ffa040"), 0.34 * b.k * Math.max(P, 0.5)); } else g.col(12 + i, OFF, 0);
    }
    g.commit(true);
    // ---- THE TURN's beams: two soft ovals from the eye windows, down across the room, fading before the lens ----
    const [A, B] = EYE_WIN_C, d = V(0.0, -0.6, 1).normalize();   // steep enough to read as streaks down to the floor from the front cameras
    this.beams.windows(WB((A[0] + B[0]) / 2, A[1], BR_BACK_Z - 0.25), V(1, 0, 0), V(0, 1, 0), EYE_WIN_D * 0.88, EYE_WIN_D * 0.88, 2, B[0] - A[0], d, 3.1, 0.7);   // (short: the lens never sits inside the box)
    this.beams.room([BRAIN[0] + BR_X0, BRAIN[1] + 0.02, BRAIN[2] + BR_BACK_Z + 0.02], [BRAIN[0] + BR_X1, BRAIN[1] + BR_DOME_TOP, BRAIN[2] + BR_FRONT_Z], [BRAIN[0], 0, BRAIN[2]]);
    this.beams.shape([0.45, 1.0], 0.04, 0.3, 0.45);
    this.beams.cyl([]); this.beams.front(0);
    const ss = statusSignAt(id, t), clip = id === 2 && f > 405 ? clipAt(id, t) : null;
    const ek = EYE_WIN_C.map((c) => cornerK(cam, WB(c[0], c[1], BR_BACK_Z), 0.15)), wi = ek[0] >= ek[1] ? 0 : 1, wkk = ek[wi], wc = EYE_WIN_C[wi];
    const wg: G4 = wkk > 0.01 ? [BRAIN[0] + wc[0], BRAIN[1] + wc[1], BRAIN[2] + BR_BACK_Z + 0.4, -EYE_WIN_D * 1.1 * wkk] : [0, 0, 0, 0];
    this.beams.guard([g4(headAt(id, t, "worker"), -0.2), g4(ss.up > 0.02 ? ss.C : null, -0.42), g4(clip, -0.3), wg]);
    this.beams.look(C("#ffd0a0"), (2.2 * K.beams + 0.8 * K.glare) * open * (1 - 0.35 * wkk), t);
    this.motes.follow(this.beams); this.motes.look(id === 4 ? C("#f0f0ff") : C("#fff0c8"), 1.0 * K.motes * Math.max(K.beams, K.glare) * open, t);
    this.sunPool.set(WB(0, 0.012, 1.0), 1.8, 1.4, id === 4 ? C("#f4f0ff") : C("#ffc890"), (0.12 * K.beams + 0.14 * K.glare) * open);
    void BR_FRONT_Z;
  }
}
// (sign guard reserved for FOLLOW: the bedroom predawn beams are off, the clock glow sits low)
void signAt;
