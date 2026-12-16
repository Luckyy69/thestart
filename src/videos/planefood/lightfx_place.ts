// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash). Rules: every glow / haze is FEATHERED (no hard shaft lines, no beam edges); the
// disc + engine blooms are DEPTH-TESTED billboards (a head, a wall or a sign simply hides them: never a veil, never a dark disc: every layer
// only ADDS light); the window haze keeps BEAN's face + the FOLLOW sign CLEAN (per-ray guards); nothing in the watermark corner (cornerK) or
// the hook band 0-75 (hookK).
// TIME: the cabin is in THE LOOP: its drift runs on a LOOP-SAFE clock (loopT: one slow sine per loop, equal at 0 and 824); the flavour club
// (hard cuts both sides) runs on t.
// Contracts read: story sunAt / shadeAt / engineAt / ringsAt / flavourAt + the place points; sets_cabin discAt / WIN_RECT / skyGoldAt; cast
// headAt / signAt.
// LEAD PLACEHOLDER: CabinFx = the brainwash bedroom golden layers (sun bloom + halo, window spill, feathered haze, motes, a tray patch)
// re-pointed to the oval window (+ the engine glow + the shade cutting the haze to the lower half); TrayFx = the giant window's bloom, a long
// warm pool, motes, the engine glow + the savory power-up glow. agent a TUNES both.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  CABIN, TRAY, LOOP_N, cycSin, smooth, shadeAt, engineAt, ringsAt, flavourAt, CB_X0, CB_X1, CB_WALL_Z, CB_FRONT_Z, CB_CEIL, TRAY_C,
  TT_X0, TT_X1, TT_WALL_Z, TT_BACK_Z, TT_CEIL, GW_C, GW_W, GW_H, SAVORY_C, BLOB_H,
} from "./story";
import { headAt, signAt } from "./cast";
import { discAt, WIN_RECT, WIN_PITCH, skyGoldAt, engineViewAt } from "./sets_cabin";
import { OvalWash } from "./lightfx_pf";
import { giantSunAt, giantEngineAt } from "./sets_tray";
import { Shaft, Motes, Glows, Pool } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WC = (x: number, y: number, z: number) => V(CABIN[0] + x, CABIN[1] + y, CABIN[2] + z);
const WT = (x: number, y: number, z: number) => V(TRAY[0] + x, TRAY[1] + y, TRAY[2] + z);
/** the cabin's loop-safe drift clock: one slow sine per loop (equal at 0 and 824) */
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
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-62), out by 75; back up over the loop tail 794-824 (824 == 0) */
const hookW = (f: number) => (f < 62 ? 1 : f < 76 ? 1 - smooth((f - 62) / 13) : f >= 794 ? smooth((f - 794) / 30) : 0);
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

// ============================================================================ THE CABIN
/** THE CABIN (1, 3, 5). golden (= THE LOOP): THE SUN's warm bloom + a soft halo round the painted disc (depth-tested: only through the pane),
 *  a warm feathered spill round the bezel, a warm FEATHERED haze from the pane toward the lens (guards: BEAN's face, the FOLLOW sign; calmer
 *  under the hook text), golden motes, a soft warm patch on the tray table. shade: the haze cut to the window's lower half (shadeAt.down),
 *  sunset amber; THE ENGINE's warm glow (engineAt.glow). */
export class CabinFx extends Base {
  private beam = new Shaft(this.root, 22); private moteBox = new Shaft(this.root, 4); private motes: Motes; private beamMotes: Motes;
  private glows: Glows; private trayPool = new Pool(this.root); private wash: OvalWash; private nbWash: OvalWash[];
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 70, 211, 0.8);
    this.beamMotes = new Motes(this.root, this.beam, 120, 97, 0.9);
    this.glows = new Glows(this.root, [
      { p: V(0, 0, 0), s: 1, bias: -0.2 }, { p: V(0, 0, 0), s: 1, bias: -0.2 },    // 0, 1 the sun bloom + halo (behind the wall: only through the pane)
      { p: V(0, 0, 0), s: 1, bias: -0.1 },                                          // 2 the engine's warm glow (in the pane)
      { p: V(0, 0, 0), s: 1, bias: 0 },                                             // 3 a soft warm bloom ON the opening (in front of the bezel)
    ], 0.35, true);
    const [x0, x1, y0, y1, z] = WIN_RECT, a = (x1 - x0) / 2, b = (y1 - y0) / 2, cy = (y0 + y1) / 2;
    this.wash = new OvalWash(this.root, WC((x0 + x1) / 2, cy, z), a, b, 0.42);
    this.nbWash = [-1, 1].map((s) => new OvalWash(this.root, WC((x0 + x1) / 2 + s * WIN_PITCH, cy, z), a, b, 0.16));
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, T = loopT(f), D = discAt(id, f), S = shadeAt(t), E = engineAt(t), gold = skyGoldAt(id, f), EV = engineViewAt(id, f);
    const open = 1 - S.down, sunK = K.sun * (1 - 0.6 * S.down);
    const [x0, x1, y0, y1, wz] = WIN_RECT, b = (y1 - y0) / 2;
    const warm = C("#ffb878").lerp(C("#ff9050"), 1 - gold);
    // the sun: a bright bloom + a wide warm halo round the painted disc (depth-tested: the wall clips them to the pane)
    const sp = WC(D.sun.x, D.sun.y, D.sun.z), sk = (1 - cornerK(cam, sp, 0.15)) * D.sunA;
    g.pos(0, sp, D.sunS * 2.4); g.pos(1, sp, D.sunS * 7.5);
    g.col(0, C("#fff2c8"), 0.55 * sk * K.halo); g.col(1, C("#ffa864").lerp(C("#ff8a50"), 1 - gold), 0.32 * sk * K.halo);
    // the engine's warm glow in the pane
    const ep = WC(EV.p.x, EV.p.y, EV.p.z), pulse = 0.85 + 0.15 * Math.sin(E.ph * Math.PI * 2);
    g.pos(2, ep, EV.len * 1.6); g.col(2, C("#ffbe6a"), 0.55 * E.glow * K.engine * pulse * (1 - cornerK(cam, ep, 0.1)));
    // a soft bloom on the opening itself (light spilling over the bezel; the lower half after the shade)
    const op = WC((x0 + x1) / 2, (y0 + y1) / 2 - 0.5 * S.down * (y1 - y0) * 0.5, wz + 0.05);
    g.pos(3, op, (x1 - x0) * 2.2); g.col(3, warm, 0.12 * (sunK + 0.4 * E.glow * K.engine) * K.halo * (1 - cornerK(cam, op, 0.2)) * (1 - 0.5 * hookK(cam, op, f, 0)));
    g.commit(true);
    // the spill on the wall round the window (the shade cuts the top half)
    const hk = 1 - hookK(cam, WC(0, 1.95, CB_WALL_Z), f, 0);
    const lipY = b - S.down * 2 * b;
    this.wash.look(warm, (0.85 * sunK + 0.3 * E.glow * K.engine) * (1 - 0.3 * (1 - hk)), lipY, 0.75 * Math.min(1, S.down * 2), S.down);
    for (const w of this.nbWash) w.look(warm, 0.28 * K.sun * K.rim);
    // the haze: through the uncovered (lower) part of the opening only
    const h = (y1 - y0) * Math.max(0.05, open), cy = y0 + h / 2;
    this.beam.windows(WC((x0 + x1) / 2, cy, wz - 0.1), V(1, 0, 0), V(0, 1, 0), (x1 - x0) * 0.85, h * 0.9, 1, x1 - x0, V(0.15, -0.3, 1).normalize(), 2.6, 0.95);
    this.beam.room([CABIN[0] + CB_X0, CABIN[1] + 0.02, CABIN[2] + CB_WALL_Z + 0.02], [CABIN[0] + CB_X1, CABIN[1] + CB_CEIL, CABIN[2] + CB_FRONT_Z], [CABIN[0], 0, CABIN[2]]);
    this.beam.shape([0.3, 1.0], 0.08, 0.16, 0.5);
    this.beam.cyl([]); this.beam.front(0);
    this.beam.guard([g4(headAt(id, t), -0.3), g4(signAt(id, t), -0.36), [0, 0, 0, 0], [0, 0, 0, 0]]);
    const bk = 1 - 0.6 * hookW(f);
    this.beam.look(C("#ffc890").lerp(C("#ffa060"), 1 - gold), 1.8 * sunK * K.haze * bk, T);
    this.beamMotes.follow(this.beam); this.beamMotes.look(C("#fff0c8"), 0.9 * sunK * K.motes * bk, T);
    this.trayPool.set(WC(TRAY_C[0] + 0.12, TRAY_C[1] + 0.004, TRAY_C[2] + 0.05), 0.34, 0.2, warm, 0.22 * K.pools * (0.45 + 0.55 * open));
    this.moteBox.windows(WC(-0.3, 1.2, 0.4), V(1, 0, 0), V(0, 1, 0), 2.2, 0.8, 1, 2.2, V(0, 0, 1), 1.4, 0.7);
    this.moteBox.room([CABIN[0] + CB_X0, CABIN[1] + 0.3, CABIN[2] + CB_WALL_Z], [CABIN[0] + CB_X1, CABIN[1] + 1.9, CABIN[2] + CB_FRONT_Z], [CABIN[0], 0, CABIN[2]]);
    this.moteBox.look(OFF, 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#ffe8c0"), 0.4 * K.motes * bk, T);
  }
}

// ============================================================================ THE FLAVOUR CLUB
/** THE FLAVOUR CLUB (2, 4): the giant window's golden bloom + halo, a long soft warm pool across the tray top toward the lens, golden motes;
 *  "rings": the engine's warm glow in the giant window pulsing with ringsAt.ph, a soft warm power-up glow round SAVORY (flavourAt.flex). */
export class TrayFx extends Base {
  private glows: Glows; private pool = new Pool(this.root); private winPool = new Pool(this.root); private moteBox = new Shaft(this.root, 4); private motes: Motes;
  private wash: OvalWash;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 90, 331, 1.4);
    this.glows = new Glows(this.root, [
      { p: V(0, 0, 0), s: 1, bias: -0.2 }, { p: V(0, 0, 0), s: 1, bias: -0.2 },    // 0, 1 the sun bloom + halo (clipped to the pane)
      { p: V(0, 0, 0), s: 1, bias: -0.2 },                                          // 2 the engine glow (rings)
      { p: WT(SAVORY_C[0], 0.5 * BLOB_H, SAVORY_C[2] - 0.1), s: 1.6, bias: -0.3 },  // 3 the savory power-up glow
    ], 0.5, true);
    this.wash = new OvalWash(this.root, WT(GW_C[0], GW_C[1], TT_WALL_Z), GW_W / 2, GW_H / 2, 0.9, 0.01);
  }
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, R = ringsAt(t), E = engineAt(t), flex = flavourAt(t, "savory").flex, S = giantSunAt(id), EN = giantEngineAt(id);
    const late = id === 4 ? 1 : 0, warm = C("#ffc080").lerp(C("#ff9a58"), late);
    const pulse = 0.85 + 0.15 * Math.sin(R.ph * Math.PI * 2 * 1.4);
    const sp = WT(S.p.x, S.p.y, S.p.z), ep = WT(EN.p.x, EN.p.y, EN.p.z);
    g.pos(0, sp, S.d * 2.4); g.pos(1, sp, S.d * 7);
    g.col(0, C("#fff2c8"), 0.6 * K.halo * (1 - cornerK(cam, sp, 0.15))); g.col(1, C("#ffa864").lerp(C("#ff8a50"), late), 0.32 * K.halo * (1 - cornerK(cam, sp, 0.3)));
    g.pos(2, ep, EN.len * 1.7);
    g.col(2, C("#ffc870"), 0.6 * K.engine * late * Math.max(0.6, E.glow) * pulse);
    g.col(3, C("#ffb070"), 0.35 * K.power * flex * (1 - cornerK(cam, WT(SAVORY_C[0], 0.5, SAVORY_C[2]), 0.2)));
    g.commit(true);
    this.wash.look(warm, 0.55 * K.sun * (0.85 + 0.15 * late * pulse));
    this.pool.set(WT(0.3, 0.004, -0.6), 2.4, 1.7, warm, 0.2 * K.pools);
    this.winPool.set(WT(GW_C[0] - 0.2, 0.004, TT_BACK_Z + 1.2), 1.6, 0.9, warm, 0.16 * K.pools * (1 + 0.3 * late * pulse));
    this.moteBox.windows(WT(0, 1.2, 0.2), V(1, 0, 0), V(0, 1, 0), 5, 2, 1, 5, V(0, 0, 1), 2.5, 0.7);
    this.moteBox.room([TRAY[0] + TT_X0, TRAY[1] + 0.2, TRAY[2] + TT_WALL_Z], [TRAY[0] + TT_X1, TRAY[1] + TT_CEIL, TRAY[2] + 4], [TRAY[0], 0, TRAY[2]]);
    this.moteBox.look(OFF, 0, t);
    this.motes.follow(this.moteBox); this.motes.look(C("#ffe8c0"), 0.45 * K.motes, t);
  }
}
