// OWNER: agent a (sets + looks). The per-place visible-light layers (see the lightfx.ts header). All NOINK, additive, deterministic, built
// from lightfx_kit.ts. Rules: every glow / haze is FEATHERED (no hard shaft lines); the sun blooms are DEPTH-TESTED billboards (a roof, a
// head or a sign simply hides them: never a veil, never a dark disc: every layer only ADDS light); the haze keeps the faces, "9/10", the
// gauge, "NEW MESSAGE?", "BUZZ!" and the FOLLOW sign CLEAN (tight per-ray guards) and fades out before the queue.
// TIME: the bus stop is in THE LOOP: its drift runs on a LOOP-SAFE clock (stopT: one slow sine per loop, equal at 0 and 697); the control
// room (hard cuts both sides) runs on t.
import * as THREE from "three";
import { LookDef, sunTravel } from "./looks";
import type { FK } from "./lightfx";
import {
  STOP, HEAD, LOOP_N, FPS, cycSin, smooth, BOARD9_C, GAUGE_C, LAMP_HEAD, QUEUE_N, READER_I, KERB_X, SHELTER_X0,
  HD_X0, HD_X1, HD_BACK_Z, HD_FRONT_Z, HD_CEIL, EYE_WIN_C, EYE_WIN_D, HEAD_BULB, MSG_LAMP_C, MSG_LABEL_C, MON_C, MON_W, MON_H, ARM_SPOT,
  BUZZ_BTN_C, BUZZ_PLATE_C, BOARD_C, cloudAt, lampAt, phoneAt, queueAt, ctrlAt, buzzSites,
} from "./story";
import { headAt, handAt, pocketAt, armSpotAt, burgerAt, signAt } from "./cast";
import { HEAD_SUN_P } from "./sets_ctrl";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const C = (h: string) => new THREE.Color(h);
const WS = (x: number, y: number, z: number) => V(STOP[0] + x, STOP[1] + y, STOP[2] + z);
const WD = (x: number, y: number, z: number) => V(HEAD[0] + x, HEAD[1] + y, HEAD[2] + z);
const v3 = (a: readonly number[]) => V(a[0], a[1], a[2]);
/** the bus stop's loop-safe drift clock: one slow sine per loop (equal at 0 and 697) */
export const stopT = (f: number) => 9 * cycSin(f, 1 / LOOP_N);
const g4 = (v: readonly number[] | null | undefined, r: number): [number, number, number, number] => (v ? [v[0], v[1], v[2], r] : [0, 0, 0, 0]);

class Base {
  root = new THREE.Group();
  hide() { this.root.visible = false; }
}

// ============================================================================ THE BUS STOP
/** THE BUS STOP (1, 3, 4).
 *  golden: the low sun's BLOOM round the visible disc (core + a wide soft halo: depth-tested, dimmed by THE CLOUD's cover, kept out of the
 *    hook band in C1hook 0-75 and at THE LOOP's landing), a FEATHERED golden HAZE slab down the street from the far end toward the lens
 *    (fading out before the queue), dust MOTES drifting in the low light round the queue (loop-safe).
 *  THE TURN (387-405): the cloud dims the bloom + the haze (never ahead of it); THE STREETLAMP's core + halo + a warm feathered POOL on the
 *    pavement under it (lampAt.on: its flicker); THE PHONE's cold blue glow on BEAN's chin + cheeks (phoneAt.glow, at his phone hand: chest
 *    to chin, never a veil over his eyes); the queue's phones glow on their chins (queueAt.scroll); in 4 the pocket glow (phoneAt.pocketGlow).
 *  Every phantom site gets a soft warm halo (buzzSites: never a veil). THE LOOP (662-686): the lamp off, the sun back. */
export class StopFx extends Base {
  private haze = new Shaft(this.root, 22); private moteBox = new Shaft(this.root, 4); private motes: Motes; private glows: Glows;
  private lampPool = new Pool(this.root); private sunPool = new Pool(this.root);
  private nQ = QUEUE_N - 1;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.moteBox, 260, 97, 1.1);
    const lb = WS(LAMP_HEAD[0], LAMP_HEAD[1] - 0.12, LAMP_HEAD[2]);
    const items = [
      { p: V(0, 0, 0), s: 1 }, { p: V(0, 0, 0), s: 1 },                                     // 0, 1 the sun bloom (placed per frame)
      { p: lb, s: 0.42, bias: 0.12 }, { p: lb, s: 2.2, bias: 0.12 },                        // 2, 3 THE STREETLAMP core + halo
      { p: V(0, 0, 0), s: 0.5, bias: 0.12 }, { p: V(0, 0, 0), s: 0.3, bias: 0.08 },        // 4 the phone glow, 5 the pocket glow
      { p: V(0, 0, 0), s: 0.45, bias: 0.06 }, { p: V(0, 0, 0), s: 0.45, bias: 0.06 }, { p: V(0, 0, 0), s: 0.45, bias: 0.06 }, { p: V(0, 0, 0), s: 0.45, bias: 0.06 }, // 6-9 buzz halos
    ];
    for (let i = 0; i < this.nQ; i++) items.push({ p: V(0, 0, 0), s: 0.38, bias: 0.08 }); // 10.. the queue's phone glows
    this.glows = new Glows(this.root, items, 0.35, true);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const T = stopT(f), g = this.glows, cover = cloudAt(id, t).cover, open = 1 - cover;
    // the hook band guard: no sun bloom under the hook text in C1hook (0-75 + the camera's glide off it) nor at THE LOOP's landing (== 0)
    const hk = id === 1 ? smooth((f - 62) / 26) : id === 4 ? 1 - smooth((f - 664) / 22) : 1;
    // ---- THE SUN BLOOM (at the world disc's direction from the lens; depth-tested: the roofs hide it) ----
    const Dd = 850, sp = cam.position.clone().addScaledVector(sun, Dd);
    g.pos(0, sp, 2 * Dd * Math.tan(THREE.MathUtils.degToRad(5.2))); g.pos(1, sp, 2 * Dd * Math.tan(THREE.MathUtils.degToRad(15)));
    g.col(0, C("#fff0c8"), 0.55 * K.halo * open * (0.4 + 0.6 * hk)); g.col(1, C("#ff9a60"), 0.3 * K.halo * open * hk);
    // ---- THE STREETLAMP (the visible cause of the dusk light) ----
    const lamp = lampAt(id, t).on;
    g.col(2, C("#fff4d0"), 1.5 * lamp); g.col(3, C("#ffb860"), 0.34 * lamp);
    // ---- THE PHONE glow (shot 3: his LEFT hand at chest-to-chin, nudged toward his chin), the pocket glow (4) ----
    const P = phoneAt(id, t), hb = v3(headAt(id, t, "bean"));
    if (id === 3 && P.glow > 0) {
      const ph = v3(handAt(id, t, "L")), pc = ph.clone().lerp(hb, 0.18);
      g.pos(4, pc, 0.42 + 0.08 * P.glow); g.col(4, C("#6ab8ff"), 0.5 * P.glow * Math.max(0.35, K.phone));
    } else g.col(4, C("#000000"), 0);
    if (id === 4 && P.pocketGlow > 0) { g.pos(5, v3(pocketAt(id, t)).add(V(0, 0.05, 0))); g.col(5, C("#6ab8ff"), 0.45 * P.pocketGlow * Math.max(0.35, K.phone)); }
    else g.col(5, C("#000000"), 0);
    // ---- the phantom sites' soft warm halos ----
    const S = buzzSites(id, t);
    for (let k = 0; k < 4; k++) {
      const s = S[k];
      let p: THREE.Vector3 | null = null, sz = 0.42, kk = 0.24;
      if (s) {
        if (s.src === "pocket") p = v3(pocketAt(id, t));
        else if (s.src === "arm") p = v3(armSpotAt(id, t));
        else if (s.src === "chest") p = v3(pocketAt(id, t)).lerp(hb, 0.12).add(V(-0.06, 0, 0));
        else if (s.src === "burger") p = v3(burgerAt(id, t));
        else if (s.src === "all") { p = hb.clone().add(V(0, -0.52, 0)); sz = 0.95; kk = 0.12; }
      }
      if (p && s) { g.pos(6 + k, p, sz); g.col(6 + k, C("#ffd860"), kk * s.rattle); } else g.col(6 + k, C("#000000"), 0);
    }
    // ---- the queue's phone glows on their chins (3, 4 while they scroll; 1 the check 192-218) ----
    for (let i = 1; i <= this.nQ; i++) {
      const q = i === READER_I || id === 4 ? 0 : queueAt(id, t, i).scroll, j = 9 + i;
      if (q > 0.01) { g.pos(j, v3(headAt(id, t, `queue${i}`)).add(V(0, -0.24, 0.05))); g.col(j, C("#6ab8ff"), 0.32 * q * Math.max(0.3, K.phone)); }
      else g.col(j, C("#000000"), 0);
    }
    g.commit(true);
    // ---- the guards: BEAN's face, "9/10", the gauge, the FOLLOW sign ----
    const sg = id === 4 ? signAt(id, t) : null;
    const guards: [number, number, number, number][] = [g4(headAt(id, t, "bean"), -0.3), g4(WS(...BOARD9_C).toArray(), -0.45), g4(WS(...GAUGE_C).toArray(), -0.5), g4(sg, -0.4)];
    // ---- THE HAZE: a feathered golden slab down the street from the far end toward the lens (gone before the queue) ----
    const d = V(...sunTravel("stop")), x0 = SHELTER_X0 - 1.4, x1 = KERB_X + 9.5;
    this.haze.windows(WS((x0 + x1) / 2, 3.0, -86), V(1, 0, 0), V(0, 1, 0), (x1 - x0) * 0.95, 6.0, 1, x1 - x0, d, 74, 0.7);
    this.haze.room([STOP[0] - 3.3, STOP[1] + 0.02, STOP[2] - 95], [STOP[0] + 11, STOP[1] + 14, STOP[2] - 6], [STOP[0], 0, STOP[2]]);
    this.haze.shape([0.45, 0.9], 0.12, 0.22, 0.45);
    this.haze.cyl([]); this.haze.front(0); this.haze.guard(guards);
    this.haze.look(C("#ffbe84"), 0.62 * K.haze * (0.35 + 0.65 * open) * (0.6 + 0.4 * hk), T);
    // ---- MOTES round the queue in the low light (an invisible box; loop-safe drift) ----
    this.moteBox.windows(WS(0.3, 1.7, -9.5), V(1, 0, 0), V(0, 1, 0), 5.0, 3.0, 1, 5.0, d, 13, 0.7);
    this.moteBox.room([STOP[0] - 3, STOP[1] + 0.05, STOP[2] - 12], [STOP[0] + 3, STOP[1] + 4, STOP[2] + 4], [STOP[0], 0, STOP[2]]);
    this.moteBox.look(C("#000000"), 0, T);
    this.motes.follow(this.moteBox); this.motes.look(C("#ffe8b8"), 0.85 * K.motes * (0.4 + 0.6 * open), T);
    // ---- the pools: THE LAMP's warm pool on the pavement; a faint warm sun spill down the road (golden) ----
    this.lampPool.set(WS(LAMP_HEAD[0] - 0.75, 0.012, LAMP_HEAD[2] + 0.6), 1.7, 2.2, C("#ffb860"), 0.42 * lamp);
    this.sunPool.set(WS(4.5, -0.13, -30), 4.0, 22, C("#ffb070"), 0.12 * K.haze * open);
  }
}

// ============================================================================ THE MESSAGE CONTROL ROOM
/** THE MESSAGE CONTROL ROOM (2): the two eye windows' feathered sun beams + haze + motes (along the head sun, fading out before the lens),
 *  their halos on the wall, the sun's halo through the right eye, the hanging bulb's warm glow + pool, the monitors' cool cyan spill on the
 *  wall round their housing, THE TWITCH (312): a hot spark glow on the board's arm spot, THE SLAM (330): a warm burst off the button + the
 *  "NEW MESSAGE?" lamp's red-orange flash (ctrlAt.lamp: its 3 Hz two-drawing, never a strobe) washing the room (a glow round the dome, a red
 *  pool on the floor). Guards: the worker's face, "NEW MESSAGE?", "BUZZ!", the board. */
export class CtrlFx extends Base {
  private haze = new Shaft(this.root, 20); private motes: Motes; private glows: Glows;
  private bulbPool = new Pool(this.root); private flashPool = new Pool(this.root); private monPool = new Pool(this.root); private monWash: WallWash;
  constructor() {
    super();
    this.motes = new Motes(this.root, this.haze, 170, 53, 0.9);
    this.glows = new Glows(this.root, [
      ...EYE_WIN_C.map((c) => ({ p: WD(c[0], c[1], HD_BACK_Z + 0.06), s: EYE_WIN_D * 1.9, bias: 0.02 })),                    // 0, 1 the eye-window halos
      { p: WD(...HEAD_BULB), s: 0.32, bias: 0.1 }, { p: WD(...HEAD_BULB), s: 1.5, bias: 0.1 },                                // 2, 3 the bulb
      { p: WD(HEAD_SUN_P.x, HEAD_SUN_P.y, HEAD_SUN_P.z), s: 2 * 300 * Math.tan(THREE.MathUtils.degToRad(7.5)) },              // 4 the sun's halo
      { p: WD(MON_C[0], MON_C[1], MON_C[2] - 0.02), s: 1.5, bias: -0.04 },                                                     // 5 the monitors' backlight
      { p: WD(MSG_LAMP_C[0], MSG_LAMP_C[1], MSG_LAMP_C[2]), s: 1.7, bias: -0.05 },                                             // 6 the lamp flash round its dome
      { p: WD(ARM_SPOT[0], ARM_SPOT[1], ARM_SPOT[2]), s: 0.3, bias: 0.05 },                                                    // 7 the arm spot's spark
      { p: WD(BUZZ_BTN_C[0], BUZZ_BTN_C[1] + 0.05, BUZZ_BTN_C[2]), s: 0.9, bias: 0.02 },                                       // 8 the slam burst
    ], 0.5, true);
    this.monWash = new WallWash(this.root, WD(MON_C[0], MON_C[1], HD_BACK_Z), V(1, 0, 0), V(0, 1, 0), MON_W + 0.16, MON_H + 0.16, 0.45, 0.05);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const g = this.glows, Q = ctrlAt(id, t), f = t * FPS;
    const flicker = 0.94 + 0.06 * Math.sin(f * 0.7) * Math.sin(f * 0.23);   // the monitors breathe (slow, never a strobe)
    for (let i = 0; i < 2; i++) g.col(i, C("#ffd8b0"), 0.12 * K.eyeBeams);
    g.col(2, C("#fff2d0"), 0.8 * K.bulb); g.col(3, C("#ffc070"), 0.26 * K.bulb);
    g.col(4, C("#ffc080"), 0.36 * K.eyeBeams);
    g.col(5, C("#5af0ff"), 0.22 * K.monitors * flicker);
    g.col(6, C("#ff5a2a"), 0.5 * Q.lamp * K.msgLamp);
    g.col(7, C("#fffbe0"), 1.1 * Q.twitch);
    g.col(8, C("#ffd070"), 0.7 * Q.slam);
    g.commit(true);
    this.bulbPool.set(WD(HEAD_BULB[0], 0.01, HEAD_BULB[2]), 0.9, 0.9, C("#ffd8a0"), 0.08 * K.bulb);
    this.flashPool.set(WD(-0.3, 0.014, 0.5), 1.5, 1.2, C("#ff4a2a"), 0.24 * Q.lamp * K.msgLamp);
    this.monPool.set(WD(MON_C[0], 0.012, -1.2), 0.8, 0.45, C("#5ae0ff"), 0.08 * K.monitors);
    this.monWash.look(C("#5ae8ff"), 0.3 * K.monitors * flicker);
    // the eye-window beams (a pair of soft ovals along the head sun), fading out before the lens
    const [A, B] = EYE_WIN_C, d = V(...sunTravel("ctrl"));
    this.haze.windows(WD((A[0] + B[0]) / 2, A[1], HD_BACK_Z - 0.3), V(1, 0, 0), V(0, 1, 0), EYE_WIN_D * 0.9, EYE_WIN_D * 0.9, 2, B[0] - A[0], d, 5.0, 0.65);
    this.haze.room([HEAD[0] + HD_X0, HEAD[1] + 0.02, HEAD[2] + HD_BACK_Z - 0.35], [HEAD[0] + HD_X1, HEAD[1] + HD_CEIL, HEAD[2] + HD_FRONT_Z], [HEAD[0], 0, HEAD[2]]);
    this.haze.shape([0.3, 0.8], 0.06, 0.22, 0.55);
    this.haze.cyl([]); this.haze.front(0);
    this.haze.guard([g4(headAt(id, t, "worker"), -0.22), g4(WD(...MSG_LABEL_C).toArray(), -0.66), g4(WD(...BUZZ_PLATE_C).toArray(), -0.34), g4(WD(...BOARD_C).toArray(), -0.62)]);
    this.haze.look(C("#ffd8b8"), 1.7 * K.haze * K.eyeBeams, t);
    this.motes.follow(this.haze); this.motes.look(C("#fff4d8"), 1.0 * K.motes * K.eyeBeams, t);
  }
}
