// OWNER: agent b (interior / props). The GAG MACHINES of "Phantom Buzz", pure functions of (id, t) keyed off story countAt / turnAt /
// lampAt / ctrlAt. The spec (the lead's BUILD header, kept):
//   THE "9/10" ARRIVAL BOARD (STOP, shot 1; BOARD9_C / W / H on the bus-stop pole (the housing + pole are sets'); board9At): a dark
//     LED face (soft amber dots, a gentle glow; NOT a real transit brand) showing a plain amber bus glyph until 126, then "9/10" in BIG bold
//     amber digits (countAt.on pops it in 126-132 with an overshoot, after the camera landed 124; the "9" punches on 128, the "/10" on 142:
//     a scale bump + a glow flare). >= 6 % of the frame height in C1queue, spelled exactly "9/10".
//   THE SCREEN-TIME GAUGE (STOP, shot 3; the shelter's ad panel face AD_C / AD_W / AD_H; gaugeAt): a cream poster panel (back-lit at dusk)
//     with a BIG round dial: a green -> yellow -> red arc, bold ticks, a chunky ink NEEDLE (turnAt.gauge: climbs from 436 -> SLAMS into the
//     red on "phone" 456 with an overshoot, trembling after), a small phone icon at the hub, "SCREEN" / "TIME" above the dial.
//   THE STREETLAMP's HEAD + BULB (STOP, 3 + 4; LAMP_HEAD; streetLampAt): lampAt.on: the flicker on 393-402, off 668-676.
//   THE "NEW MESSAGE?" LAMP + LABEL, THE BODY-MAP BOARD + THE ARM SPOT + THE TINY BELL, THE CONSOLE + THE BUZZ! BUTTON + THE PLATE, THE
//     MONITOR (HEAD, shot 2): see body_bzctrl.ts.
// Rules: nothing pops (scale / ease in); text spelled exactly ("9/10", "SCREEN TIME", "NEW MESSAGE?", "BUZZ!" are the ONLY text marks);
// nothing in the watermark corner; nothing over faces; hands meet things EXACTLY (shared contract points: buttonAt.fists).
// BUILT (agent b): body_bzstop.ts (Board9, Gauge, StreetLamp), body_bzctrl.ts (MsgLamp, MsgPlate, BodyMap, Console, Monitor), canvases in
// body_bzart.ts, helpers in body_bzkit.ts.
// CONTRACT NOTES for the lead (everything is read through the exports below; story.ts unchanged):
//   gaugeAt.C = the REAL dial hub: AD_C + (0, -0.20, +0.045) (story GAUGE_C says AD_C y + 0.08): the dial sits LOW on the poster, radius
//     0.30 (GAUGE_R 0.34), so "SCREEN" / "TIME" get two lines of ~0.16 m caps (one line of 11 letters on a 0.95 m panel = 0.075 m). Shot 4
//     holds the needle in the red, then it eases back to 0.18 over THE LOOP 664-686 (the panel's edge shows in C1hook: 696 == 0).
//   msgLampAt.label = the plate centre (-0.80, 1.41, HD_BACK_Z + 0.08), 1.2 x 0.46 m, TWO lines "NEW" / "MESSAGE?" (~0.13 m caps: about
//     2x the one-line plate); story MSG_LABEL_C / W / H (-0.75, 1.52; 1.25 x 0.3) are superseded. It clears the dome (bottom 1.76) + the
//     monitor (left edge -0.25, bottom 1.65).
//   buttonAt.C = the cap's top centre (BUZZ_BTN_C at rest), sunk 0.05 m ALONG THE CAP AXIS (0, cos TILT, sin TILT) by press; fists = C +-
//     0.45 R in x + 0.045 m along the axis. The console has a recessed button BAY (x -0.3..0.4, z -0.525..-0.125, floor y 0.62) so the tilted
//     cap + collar clear the 0.8 m top; the banks either side stay 0.8.
//   buttonAt.plate = the console-front plate (BUZZ_BTN_C x, y 0.42), 0.92 x 0.36 m (BUZZ_PLATE_W / H 0.6 x 0.24 superseded: "BUZZ!" caps
//     ~0.2 m).
//   board9At.face = BOARD9_C + 0.012 z (in front of the sets' housing); nine / ten are local punch envelopes with a 2-frame attack.
import * as THREE from "three";
import {
  SHOTS, STOP, HEAD, V3, Place, BOARD9_C, AD_C, LAMP_HEAD, MSG_LAMP_C, BOARD_C, BOARD_W, BOARD_H, ARM_SPOT, BELL_C, MON_C,
  CONSOLE_L, CONSOLE_D, BUZZ_BTN_C, BUZZ_BTN_R, countAt, turnAt, lampAt, ctrlAt, FPS, smooth,
} from "./story";
import { Board9, Gauge, StreetLamp, GAUGE_HUB_LOCAL } from "./body_bzstop";
import { MsgLamp, MsgPlate, BodyMap, Console, Monitor, MSG_PLATE, PLATE, BTN_AXIS } from "./body_bzctrl";
import { gaugeAngle, ZONE } from "./body_bzart";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const cl = (x: number) => Math.max(0, Math.min(1, x));
/** a punch envelope with a 2-frame attack (never a 1-frame pop) */
const punch = (f: number, f0: number, decay = 6) => (f < f0 - 1 ? 0 : smooth((f - f0 + 1) / 3) * Math.exp(-Math.max(0, f - f0 - 2) / decay));
// ---------------- CONTRACTS (world metres) ----------------
/** THE "9/10" BOARD (1): face (world: the board face centre), on (0..1.12 = countAt.on), nine / ten (punch envelopes 128 / 142), glyph (0..1
 *  the idle amber bus glyph: DARK under the hook text 0-98 and over THE LOOP 662-682 (frame 0 has no bright sign beside the letters), lit
 *  98-120 as the pull-back reveals the board, 0.9 in shot 3, 0.6 in shot 4) */
export const board9At = (id: number, t: number) => {
  const C = countAt(id, t), f = t * FPS;
  const glyph = id === 1 ? smooth((f - 98) / 22) : id === 3 ? 0.9 : id === 4 ? 0.6 * (1 - smooth((f - 662) / 20)) : 0;
  return { face: at(STOP, BOARD9_C[0], BOARD9_C[1], BOARD9_C[2] + 0.012), on: C.on, nine: id === 1 ? punch(f, 128) : 0, ten: id === 1 ? punch(f, 142) : 0, glyph };
};
/** THE SCREEN-TIME GAUGE (3): C (world: the dial hub), needle (0..1.04), angle (rad on the dial: -2.3 at 0 (left, green) .. +2.3 at 1 (right,
 *  red), 0 = straight up), red (0..1 the needle in the red zone), backlight (0..1 the poster's dusk back-light) */
export const gaugeAt = (id: number, t: number) => {
  const f = t * FPS;
  const n = id === 3 ? turnAt(id, t).gauge : id === 4 ? 1 - 0.82 * smooth((f - 664) / 22) : 0.18;
  const backlight = id === 3 ? turnAt(id, t).dusk : id === 4 ? 1 - smooth((f - 662) / 24) : 0;
  return { C: add(at(STOP, ...AD_C), GAUGE_HUB_LOCAL), needle: n, angle: gaugeAngle(n), red: cl((n - ZONE.red) / 0.18), backlight };
};
/** THE STREETLAMP (3, 4): bulb (world), on (0..1 = lampAt.on) */
export const streetLampAt = (id: number, t: number) => ({ bulb: at(STOP, LAMP_HEAD[0], LAMP_HEAD[1] - 0.12, LAMP_HEAD[2]), on: lampAt(id, t).on });
/** THE "NEW MESSAGE?" LAMP (2): C (world: the dome centre), label (world: the plate centre), lit (0..1 = ctrlAt.lamp) */
export const msgLampAt = (id: number, t: number) => ({ C: at(HEAD, ...MSG_LAMP_C), label: at(HEAD, ...MSG_PLATE.c), lit: ctrlAt(id, t).lamp });
/** THE BODY-MAP BOARD (2): C (world), spot (world: THE ARM SPOT on the map's upper arm), spark (0..1 = ctrlAt.twitch), bell (world: the bell's
 *  pivot), swing (rad: the bell's swing = 0.5 x ctrlAt.bell), flashAll (envelope 330: every bulb flashes on the slam) */
export const boardAt = (id: number, t: number) => {
  const K = ctrlAt(id, t);
  return { C: at(HEAD, ...BOARD_C), spot: at(HEAD, ...ARM_SPOT), spark: K.twitch, bell: at(HEAD, ...BELL_C), swing: 0.5 * K.bell, flashAll: cl(K.slam) };
};
/** THE BUZZ! BUTTON (2): C (world: the cap's top centre, sunk along its axis by press), press (0..1), fists ([R, L] world: THE WORKER's two
 *  fist targets ON the cap top, side by side: cast reads them for the slam 330), plate (world: the console-front plate centre) */
export const buttonAt = (id: number, t: number) => {
  const K = ctrlAt(id, t), C = add(at(HEAD, ...BUZZ_BTN_C), BTN_AXIS, -0.05 * K.press);
  return {
    C, press: K.press,
    fists: [add(at(C, -BUZZ_BTN_R * 0.45, 0, 0), BTN_AXIS, 0.045), add(at(C, BUZZ_BTN_R * 0.45, 0, 0), BTN_AXIS, 0.045)] as [V3, V3],
    plate: at(HEAD, BUZZ_BTN_C[0], PLATE.y, CONSOLE_L[2] + CONSOLE_D / 2 + 0.012),
  };
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { stop: new THREE.Group(), head: new THREE.Group() };
  private board9: Board9; private gauge: Gauge; private lamp: StreetLamp;
  private msg: MsgLamp; private map: BodyMap; private con: Console; private mon: Monitor;
  constructor() {
    for (const g of Object.values(this.groups)) this.root.add(g);
    // ---- THE BUS STOP (local to STOP) ----
    const s = this.groups.stop; s.position.set(...STOP);
    this.board9 = new Board9([BOARD9_C[0], BOARD9_C[1], BOARD9_C[2] + 0.012]); s.add(this.board9.root);
    this.gauge = new Gauge(AD_C); s.add(this.gauge.root);
    this.lamp = new StreetLamp(LAMP_HEAD, [LAMP_HEAD[0], LAMP_HEAD[1] - 0.12, LAMP_HEAD[2]]); s.add(this.lamp.root);
    // ---- THE CONTROL ROOM (local to HEAD) ----
    const h = this.groups.head; h.position.set(...HEAD);
    this.msg = new MsgLamp(MSG_LAMP_C); h.add(this.msg.root);
    h.add(new MsgPlate().root);
    this.map = new BodyMap(BOARD_C, BOARD_W, BOARD_H, ARM_SPOT, BELL_C); h.add(this.map.root);
    this.con = new Console(CONSOLE_L, BUZZ_BTN_C); h.add(this.con.root);
    this.mon = new Monitor(MON_C); h.add(this.mon.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "stop") {
      const B = board9At(id, t); this.board9.update(B.on, B.nine, B.ten, B.glyph);
      const G = gaugeAt(id, t); this.gauge.update(G.angle, G.red, G.backlight, f, id === 3);
      this.lamp.update(streetLampAt(id, t).on);
    } else {
      const K = ctrlAt(id, t), Bd = boardAt(id, t);
      this.msg.update(K.lamp);
      this.map.update(Bd.spark, Bd.flashAll, Bd.swing);
      this.con.update(K.press, cl(K.slam), K.lamp);
      this.mon.update(f * 0.0035);
    }
  }
}
