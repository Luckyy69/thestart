// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts (Shaft, Motes, Glows, Pool, WallWash). Rules: every glow / haze is FEATHERED (no hard shaft lines, no beam edges); the
// disc + lamp + bulb blooms are DEPTH-TESTED billboards (a head, a wall or a sign simply hides them: never a veil, never a dark disc: every
// layer only ADDS light); the window haze keeps BEAN's face, Brainy's face and the FOLLOW sign CLEAN (per-ray guards); nothing in the
// watermark corner (cornerK) or the hook band 0-75 (hookK).
// TIME: the living room is in THE LOOP: its drift runs on a LOOP-SAFE clock (loopT: one slow sine per loop, equal at 0 and 787); the control
// room (hard cuts both sides) runs on t.
// Contracts read: story sunAt / lampAt / scrollAt / batteryAt / monitorsAt / thinkDialAt / meterAt + the living / ctrl points; sets_room
// discAt / WIN_RECT / skyGoldAt; sets_ctrl BULBS / bulbK / PORT_Z; cast headAt / handAt / signAt.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import {
  LIVING, CTRL, LOOP_N, FPS, cycSin, smooth, sunAt, lampAt, scrollAt, batteryAt, monitorsAt, thinkDialAt, meterAt, monitorPt,
  LV_X0, LV_X1, LV_BACK_Z, LV_FRONT_Z, LV_CEIL, LAMP_SHADE, SIDE_C, SIDE_R, SIDE_TOP, SOFA_X0, SOFA_X1, SOFA_Z1,
  CT_CENTER, CT_R, CT_CEIL, CTWIN_C, CTWIN_R, MONITORS, ONSIGN_C, ONSIGN_W, ONSIGN_H, DIAL_C, METER_C, METER_R, CONSOLE_C, CONSOLE_W, CONSOLE_D, CONSOLE_TOP,
} from "./story";
import { headAt, handAt, signAt, phoneAt } from "./cast";
import { discAt, WIN_RECT, skyGoldAt } from "./sets_room";
import { BULBS, bulbK, PORT_Z, RING_C } from "./sets_ctrl";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WR = (x: number, y: number, z: number) => V(LIVING[0] + x, LIVING[1] + y, LIVING[2] + z);
const WC = (x: number, y: number, z: number) => V(CTRL[0] + x, CTRL[1] + y, CTRL[2] + z);
/** the room's loop-safe drift clock: one slow sine per loop (equal at 0 and 787) */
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
/** the hook-text weight, LOOP-SAFE: 1 while the hook shows (0-62), out by 75; back up over the loop tail 757-787 (787 == 0) */
const hookW = (f: number) => (f < 62 ? 1 : f < 76 ? 1 - smooth((f - 62) / 13) : f >= 757 ? smooth((f - 757) / 30) : 0);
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

// ============================================================================ THE LIVING ROOM
/** THE LIVING ROOM (1, 3).
 *  golden (= THE LOOP): THE SUN's warm bloom + a wide soft halo round the painted disc (depth-tested: only through the pane), a warm feathered
 *    spill round the window + a wide warm glow over the sage back wall, a warm FEATHERED haze from the pane toward the lens (guards: BEAN's
 *    face, Brainy, the FOLLOW sign; calmer under the hook text), golden motes drifting in it, a soft warm pool on the floor in front of the
 *    sofa (it slides back + fades as the sun sinks).
 *  THE TURN: everything golden follows sunAt.up (the sun sinking 284-312) x fkAt (the look ramp 304-320): a quick soft sweep, no flicker.
 *    ON 314 THE FLOOR LAMP CLICKS ON (lampAt.on, its overshoot): the shade's warm core + a big soft halo, a warm scallop on the back wall + the
 *    left wall round the shade, a warm pool on the side-table top + a wide one on the floor; 318-326 THE PHONE's cool BLUE glow (scrollAt.screen):
 *    a soft round glow at the phone between his mittens + a faint cool wash up toward his chin (never over his eyes).
 *  lamp: the lamp's warmth + the phone glow, a faint cool blue-hour spill round the window, slow warm motes.
 *  THE MEME (shot 3): the battery bolt's soft glow pool behind the icon (batteryAt.bolt: brightest ON "phone charger" 631-640).
 *  THE NEXT MORNING 752-772: the lamp eases OFF 758-764, the golden layers come back with the sun. */
export class RoomFx extends Base {
  private beam = new Shaft(this.root, 22); private moteBox = new Shaft(this.root, 4); private motes: Motes; private beamMotes: Motes;
  private glows: Glows; private sunPool = new Pool(this.root); private tablePool = new Pool(this.root); private floorPool = new Pool(this.root);
  private winWash: WallWash; private roomWash: WallWash; private lampWash: WallWash; private lampWashL: WallWash; private lampWide: WallWash; private ceilWash: WallWash;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 80, 211, 0.8);
    this.beamMotes = new Motes(this.root, this.beam, 140, 97, 0.9);
    const ls = WR(...LAMP_SHADE);
    this.glows = new Glows(this.root, [
      { p: V(0, 0, 0), s: 1, bias: -0.2 }, { p: V(0, 0, 0), s: 1, bias: -0.2 },    // 0, 1 the sun bloom + halo
      { p: ls, s: 0.34, bias: 0.06 }, { p: ls, s: 1.5, bias: -0.08 },              // 2, 3 the lamp shade core + halo
      { p: V(0, 0, 0), s: 0.24, bias: 0.04 }, { p: V(0, 0, 0), s: 0.5, bias: 0.02 }, // 4, 5 the phone screen glow + its soft cool spill
      { p: V(0, 0, 0), s: 0.42, bias: -0.06 },                                     // 6 the battery bolt's glow (behind the icon)
    ], 0.35, true);
    const [x0, x1, y0, y1, z] = WIN_RECT;
    this.winWash = new WallWash(this.root, WR((x0 + x1) / 2, (y0 + y1) / 2, z), V(1, 0, 0), V(0, 1, 0), x1 - x0 + 0.15, y1 - y0 + 0.15, 0.42, 0.03);
    this.roomWash = new WallWash(this.root, WR((x0 + x1) / 2, (y0 + y1) / 2, z), V(1, 0, 0), V(0, 1, 0), x1 - x0 + 0.15, y1 - y0 + 0.15, 1.7, 0.032);
    this.lampWash = new WallWash(this.root, WR(LAMP_SHADE[0], LAMP_SHADE[1] + 0.02, LV_BACK_Z), V(1, 0, 0), V(0, 1, 0), 0.3, 0.06, 0.55, 0.034);
    this.ceilWash = new WallWash(this.root, WR(0.45, LV_CEIL, LV_BACK_Z + 0.25), V(1, 0, 0), V(0, 0, 1), 0.02, 0.02, 1.2, 0.012);
    this.lampWide = new WallWash(this.root, WR(LAMP_SHADE[0], LAMP_SHADE[1], LV_BACK_Z), V(1, 0, 0), V(0, 1, 0), 0.3, 0.1, 2.2, 0.036);
    this.lampWashL = new WallWash(this.root, WR(LV_X0, LAMP_SHADE[1], LAMP_SHADE[2] + 0.1), V(0, 0, -1), V(0, 1, 0), 0.2, 0.06, 0.7, 0.01);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, T = loopT(f), D = discAt(id, f), up = sunAt(t).up, gold = skyGoldAt(id, f);
    const sunK = K.sun * smooth(up / 0.85);              // every golden layer sinks WITH the sun (284-312) and the look ramp (304-320)
    const Lp = lampAt(t), lampOn = Math.max(0, Lp.on), S = scrollAt(t);
    // ---- THE SUN's bloom + halo (depth-tested: the wall hides them outside the pane; faded in the watermark corner) ----
    const sp = WR(D.sun.x, D.sun.y, D.sun.z), sk = (1 - cornerK(cam, sp, 0.15)) * D.sunA;
    g.pos(0, sp, D.sunS * 2.6); g.pos(1, sp, D.sunS * 8.5);
    g.col(0, C("#fff2c8"), 0.5 * sk * K.halo); g.col(1, C("#ffa864"), 0.26 * sk * K.halo);
    // ---- THE FLOOR LAMP (warm; a loop-safe breath once on) ----
    const lsP = WR(...LAMP_SHADE), br = 0.96 + 0.04 * cycSin(f, 2), lk = lampOn * br * (1 - cornerK(cam, lsP, 0.12)) * (1 - hookK(cam, lsP, f, 0.05));
    g.col(2, C("#fff0c4"), 0.7 * lk); g.col(3, C("#ffb060"), 0.34 * lk);
    this.lampWash.look(C("#ffc070"), 0.42 * lk); this.lampWide.look(C("#ffa858"), 0.3 * lampOn * br); this.lampWashL.look(C("#ffb868"), 0.3 * lk);
    this.tablePool.set(WR(SIDE_C[0] + 0.02, SIDE_TOP + 0.004, SIDE_C[2]), SIDE_R * 0.85, SIDE_R * 0.85, C("#ffcc80"), 0.3 * lk);
    this.floorPool.set(WR(SIDE_C[0] + 0.2, 0.004, SIDE_C[2] + 0.35), 1.1, 0.9, C("#ffb870"), 0.16 * lk);
    // ---- THE PHONE's cool BLUE glow (at the phone between his mittens; a faint cool spill up toward his chin, never over his eyes) ----
    const scr = id === 2 ? 0 : S.screen;
    if (scr > 0.01) {
      // ON the phone itself (it travels in one mitten at the pick-up + the FOLLOW carry: never a blob between two apart hands)
      const hl = handAt(id, t, "L"), hr = handAt(id, t, "R"), hd = headAt(id, t, "bean"), pc = phoneAt(id, t);
      const ph = pc ? V(pc[0], pc[1], pc[2] + 0.05) : V((hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2 + 0.03, (hl[2] + hr[2]) / 2 + 0.05);
      const chin = V(ph.x * 0.5 + hd[0] * 0.5, Math.min(hd[1] - 0.16, ph.y + 0.14), ph.z);
      g.pos(4, ph); g.pos(5, chin);
      g.col(4, C("#a8e4ff"), 0.42 * scr); g.col(5, C("#7ac8ff"), 0.12 * scr);
    } else { g.col(4, OFF, 0); g.col(5, OFF, 0); }
    // ---- THE BATTERY BOLT's glow (shot 3 meme; behind the icon) ----
    const Bt = id === 3 ? batteryAt(t) : null;
    if (Bt && Bt.on > 0.01) {
      const bh = headAt(id, t, "brainy"), bp = V(bh[0] + 0.18, bh[1] + 0.2, bh[2]);
      g.pos(6, bp); g.col(6, C("#fff6b0"), (0.16 + 0.34 * Bt.bolt) * Bt.on * (1 - cornerK(cam, bp, 0.1)));
    } else g.col(6, OFF, 0);
    g.commit(true);
    // ---- the spill round the window (warm at golden hour, a faint cool blue-hour sheen after) + the wide warm wall glow ----
    const hk = 1 - hookK(cam, WR(0.45, 1.95, LV_BACK_Z), f, 0);
    this.winWash.look(C("#9ab0ff").lerp(C("#ffbc78"), gold), (0.12 * (1 - gold) * K.pools + 0.5 * sunK) * (1 - 0.35 * (1 - hk)));
    this.roomWash.look(C("#ffb850"), 0.5 * sunK); this.ceilWash.look(C("#ffc078"), 0.22 * sunK);
    // ---- the FEATHERED window haze (from the pane down toward the lens; guards: BEAN's face, Brainy, the FOLLOW sign) ----
    const [x0, x1, y0, y1, wz] = WIN_RECT;
    const wcen = WR((x0 + x1) / 2, (y0 + y1) / 2 - 0.05, wz - 0.12), d = V(0.1, -0.5, 1).normalize();
    this.beam.windows(wcen, V(1, 0, 0), V(0, 1, 0), (x1 - x0) * 0.9, (y1 - y0) * 0.95, 1, x1 - x0, d, 2.9, 0.95);
    this.beam.room([LIVING[0] + LV_X0, LIVING[1] + 0.02, LIVING[2] + LV_BACK_Z + 0.02], [LIVING[0] + LV_X1, LIVING[1] + LV_CEIL, LIVING[2] + LV_FRONT_Z], [LIVING[0], 0, LIVING[2]]);
    this.beam.shape([0.3, 1.0], 0.08, 0.16, 0.5);
    this.beam.cyl([]); this.beam.front(0);
    this.beam.guard([g4(headAt(id, t, "bean"), -0.3), g4(headAt(id, t, "brainy"), -0.2), g4(signAt(id, t), -0.36), [0, 0, 0, 0]]);
    const bk = 1 - 0.6 * hookW(f);    // calmer under the hook text (loop-safe)
    this.beam.look(C("#ffc890"), 2.4 * sunK * bk, T);
    this.beamMotes.follow(this.beam); this.beamMotes.look(C("#fff0c8"), 1.0 * sunK * K.motes * bk, T);
    // the warm window patch on the floor in front of the sofa: it slides back toward the wall + fades as the sun sinks
    const pz = SOFA_Z1 + 0.75 + 0.5 * smooth(up);
    this.sunPool.set(WR((SOFA_X0 + SOFA_X1) / 2 + 0.6, 0.004, pz), 0.6, 0.75, C("#ffb878"), 0.22 * sunK);
    // ---- soft room motes, LOW over the sofa front (never up in the hook band), loop-safe ----
    this.moteBox.windows(WR(-0.4, 1.0, -0.2), V(1, 0, 0), V(0, 1, 0), 2.2, 0.7, 1, 2.2, V(0, 0, 1), 1.4, 0.7);
    this.moteBox.room([LIVING[0] + LV_X0, LIVING[1] + 0.3, LIVING[2] + LV_BACK_Z], [LIVING[0] + LV_X1, LIVING[1] + 1.25, LIVING[2] + LV_FRONT_Z], [LIVING[0], 0, LIVING[2]]);
    this.moteBox.look(OFF, 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#ffe8c0").lerp(C("#ffd8a0"), 1 - gold), 0.4 * K.motes * bk * (0.6 + 0.4 * Math.max(sunK, lampOn)), T);
  }
}

// ============================================================================ THE CONTROL ROOM
/** THE CONTROL ROOM (2): ALWAYS ON (monitorsAt.on = 1 the whole shot: nothing ever switches off).
 *  The monitor wall: each monitor's soft cool spill on the curved panels round its bezel (nothing ON the screen) + a cool wash on the console
 *  top; THE WALL BULBS' warm round glows (the same twinkle as sets_ctrl bulbK); the dome light ring's warm glow + a warm floor pool; the
 *  round window's warm peach spill on the wall round the porthole; THE "ON" SIGN's pink neon spill on the wall round the board + a soft pink
 *  halo behind it (monitorsAt.sign: SETTLED bright ON "staying" 494, a gentle hum-pulse after 516); the dial's MAX glint (thinkDialAt.max,
 *  tucked behind the dial); the meter's soft green glow tucked behind its face (meterAt.bip adds a blip ON 397); slow cool motes. */
export class BrainFx extends Base {
  private glows: Glows; private monWash: WallWash[] = []; private onWash: WallWash; private winWash: WallWash;
  private consolePool = new Pool(this.root); private floorPool = new Pool(this.root);
  private moteBox = new Shaft(this.root, 4); private motes: Motes;
  private nB: number;
  constructor() {
    super();
    this.nB = BULBS.length;
    const on = WC(ONSIGN_C[0], ONSIGN_C[1], ONSIGN_C[2]);
    this.glows = new Glows(this.root, [
      ...BULBS.map((p) => ({ p: WC(p.x, p.y, p.z), s: 0.2, bias: 0.03 })),                               // 0.. the bulbs
      { p: on, s: 1.3, bias: -0.12 },                                                                     // nB     the ON sign's halo (behind)
      { p: WC(...RING_C), s: 1.1, bias: -0.02 },                                                          // nB + 1 the dome ring
      { p: WC(DIAL_C[0], DIAL_C[1] + 0.02, DIAL_C[2]), s: 0.4, bias: -0.08 },                             // nB + 2 the dial's MAX glint (behind)
      { p: WC(METER_C[0], METER_C[1], METER_C[2]), s: METER_R * 3, bias: -0.08 },                          // nB + 3 the meter's glow (behind)
    ], 0.35, true);
    // each monitor's spill on the curved wall (the tangent plane at its centre, pushed in front of the curve)
    for (const [x, y, w, h] of MONITORS) {
      const mp = monitorPt(MONITORS.findIndex((m) => m[0] === x && m[1] === y)), p = V(mp[0], mp[1], mp[2]);
      const n = V(CTRL[0] + CT_CENTER[0] - p.x, 0, CTRL[2] + CT_CENTER[2] - p.z).normalize(), U = V(n.z, 0, -n.x);
      this.monWash.push(new WallWash(this.root, p, U, V(0, 1, 0), w + 0.04, h + 0.04, 0.3, 0.02));
    }
    this.onWash = new WallWash(this.root, WC(ONSIGN_C[0], ONSIGN_C[1], CT_CENTER[2] - CT_R), V(1, 0, 0), V(0, 1, 0), ONSIGN_W, ONSIGN_H, 0.45, 0.06);
    this.winWash = new WallWash(this.root, WC(CTWIN_C[0], CTWIN_C[1], CTWIN_C[2] - 0.02 + PORT_Z - 0.1), V(1, 0, 0), V(0, 1, 0), 2 * CTWIN_R + 0.2, 2 * CTWIN_R + 0.2, 0.35, 0);
    this.moteBox.windows(WC(0, 1.5, CT_CENTER[2] - 1.2), V(1, 0, 0), V(0, 1, 0), 3.2, 2.2, 1, 3.2, V(0, 0, 1), 2.6, 0.7);
    this.moteBox.room([CTRL[0] - CT_R, CTRL[1] + 0.3, CTRL[2] + CT_CENTER[2] - CT_R], [CTRL[0] + CT_R, CTRL[1] + CT_CEIL - 0.2, CTRL[2] + CT_CENTER[2] + CT_R], [CTRL[0], 0, CTRL[2]]);
    this.motes = new Motes(this.root, this.moteBox, 70, 313, 0.7);
  }
  update(_id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, M = monitorsAt(t), Dl = thinkDialAt(t), Mt = meterAt(t), nB = this.nB;
    // ---- the bulbs ----
    BULBS.forEach((p, i) => { const k = bulbK(i, t) * (1 - cornerK(cam, WC(p.x, p.y, p.z), 0.04)); g.col(i, C("#ffd890"), 0.3 * k * K.practicals); });
    // ---- the ON sign (pink neon): its spill + halo follow monitorsAt.sign ----
    const sg = M.sign * (1 - cornerK(cam, WC(...ONSIGN_C), 0.1));
    g.col(nB, C("#ff7aa8"), 0.32 * sg * sg); this.onWash.look(C("#ff6a9a"), 0.5 * sg * sg);
    // ---- the dome ring, the dial glint, the meter ----
    const rk = 1 - cornerK(cam, WC(...RING_C), 0.12);
    g.col(nB + 1, C("#fff0c8"), 0.22 * rk * K.practicals);
    g.col(nB + 2, C("#ffd070"), 0.7 * Math.max(0, Dl.max) * smooth(Dl.turn));
    g.col(nB + 3, C("#7aff9a"), 0.14 + 0.3 * Math.max(0, Mt.bip));
    g.commit(true);
    // ---- the monitor spills (always on; a slow shimmer from the screens' content) + the console's cool wash ----
    const cols = [C("#5ad8ff"), C("#7aff9a"), C("#5ad8ff"), C("#ffd27a"), C("#5ad8ff"), C("#7aff9a"), C("#7ab8ff"), C("#7ab8ff")];
    this.monWash.forEach((w, i) => w.look(cols[i % cols.length], (0.22 + 0.04 * Math.sin(t * 2.2 + i * 1.3)) * M.on * K.monitors));
    this.consolePool.set(WC(CONSOLE_C[0], CONSOLE_TOP + 0.006, CONSOLE_C[2]), CONSOLE_W * 0.45, CONSOLE_D * 0.42, C("#7ad0ff"), 0.14 * K.monitors);
    this.floorPool.set(WC(CT_CENTER[0], 0.006, CT_CENTER[2] - 0.3), 1.6, 1.3, C("#ffd8a0"), 0.1 * K.practicals);
    // ---- the round window's warm spill ----
    this.winWash.look(C("#ffa878"), 0.28);
    // ---- slow cool motes ----
    this.moteBox.look(OFF, 0, t); this.motes.follow(this.moteBox); this.motes.look(C("#d8e8ff"), 0.4 * K.motes, t);
    void f; void FPS;
  }
}
