// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Dreams", pure functions of (id, t) keyed off story alarmAt /
// projectorAt / screenAt / saveSwitchAt / recAt / savedBoxAt. The spec (lead):
//   THE BEDROOM (shots 1 + 3, local to BEDROOM):
//   THE ALARM CLOCK (ALARM_C, ALARM_H, ALARM_FACE_D, turned ALARM_YAW; alarmAt): a chunky red twin-bell cartoon alarm clock (two brass bells on
//     top, a little hammer between them, two stubby feet) on the nightstand, an ANALOGUE cream face with two bold hands (NO digits, NO text):
//     the hands read alarmAt.hours (hour = hours / 12 turns, minute = hours turns; spin: a soft motion smear during THE TIME-LAPSES); RINGING
//     530-552 (the hammer rattles between the bells, the clock HOPS on its feet, never a strobe). Loop-safe: 3:00 at 0 and 679.
//   THE DREAM CINEMA (shot 2, local to CINEMA):
//   THE SCREEN (SCREEN_C, SCREEN_W x SCREEN_H; screenAt): blank warm cream before 252, the PANCAKE DREAM fades up 252-258 (drawDream), full
//     brightness 410-416 (play), THE LOOP-THE-LOOP 428-446 ON "plays" 430; emissive enough to read as the room's light source.
//   THE PROJECTOR (PROJ_C, PROJ_LENS, PROJ_BTN; projectorAt): a chunky teal projector on a low wheeled cart, a lens barrel toward the screen,
//     TWO round REELS on short posts on top that TURN once on (solid discs with round holes, NO film ribbon), THE ON DOME (pressed 247-255);
//     ON 252 the lamp vent + the lens glow, a tiny body jolt (click). Its beam / haze is a's (soft, never a shaft).
//   THE CONSOLE (CONSOLE_C) + "SAVE" plate + THE SAVE ROCKER ("ON" / "OFF", the pressed half lit; rocks 373-377, SETTLED "OFF" from 377) +
//     THE REC LAMP ("REC"; recAt: dark plum glass when off, hot red when lit).
//   THE SAVED DREAMS BOX (BOX_C; savedBoxAt): a wooden keepsake box on a little stand, "SAVED / DREAMS" plate (2 lines), the LID swings open
//     468-476, EMPTY inside (bare wood + a COBWEB), a DUST BUNNY rolls out 482-498. The dust puff is fx's.
// Rules: nothing pops; "SAVE", "ON", "OFF", "REC", "SAVED DREAMS" are the ONLY words drawn here; the clock has no digits; nothing in the
// watermark corner; nothing over faces; nothing stick- or knob-shaped near a belly / hips; NO pipes / hoses / tubes / cables / film ribbons.
// BUILT (agent b): body_dm.ts (the machines), body_dm_art.ts (the canvases), body_dm_kit.ts (helpers, from the alarm short's kit).
// CONTRACT NOTES for the lead (story.ts unchanged; cast / fx read these exports, NOT the raw story points):
//   saveRockerAt.top  = the TOP-BACK of the OFF half as it rocks (the palm lands ABOVE the "OFF" caps on the half's front face, never on
//                       them): ~(SAVE_C.x + 0.21, 0.83 ON .. 0.80 OFF, SAVE_C.z - 0.035) world-local; NOT SAVE_C's y 0.67.
//   the "SAVE" plate  is on the console's FRONT face (CONSOLE_C.z + CONSOLE_D/2), centred x SAVE_C.x + 0.07, y 0.33 (0.56 x 0.2 m, caps ~0.12 m):
//                       NOT at SAVE_LABEL_C (on the raised back it covered the operator's face in C2panel). SAVE_LABEL_C is unused.
//   the rocker        is 0.56 m wide (two 0.27 m halves; caps ~0.115 m), centred SAVE_C.x + 0.07 (so "ON" stays in C2panel's frame), on a brass
//                       tray on the deck (deck top 0.60); its top stays <= 0.83 so
//                       the operator's face behind it stays clear.
//   the REC lamp      a 0.34 x 0.25 m box at (REC_C.x - 0.045, 0.755, REC_C.z) standing on the deck (face tilted back 8 deg; caps ~0.12 m); recBodyAt.C = its glass face.
//   C2panel           the rocker + REC cluster spans x -0.39 .. 0.55 (local): it just fits the first-pass C2panel width; do not narrow it.
//   the box label     0.64 x 0.33 m at (BOX_C.x, 0.41, BOX_C.z + BOX_D/2) (caps ~0.105 m per line), not BOX_LABEL_C's 0.6 x 0.26.
//   projBodyAt.btn    the dome top drops 0.032 m at full press (it squashes a little).
import * as THREE from "three";
import {
  SHOTS, BEDROOM, CINEMA, V3, Place, ALARM_C, ALARM_YAW, SCREEN_C, SCREEN_W, SCREEN_H, PROJ_C, PROJ_BTN,
  CONSOLE_C, CONSOLE_W, CONSOLE_D, SAVE_C, REC_C, BOX_C, BOX_W, BOX_D, BOX_H,
  alarmAt, projectorAt, screenAt, saveSwitchAt, recAt, savedBoxAt,
} from "./story";
import { AlarmClock, Screen, Projector, Console, SavedBox, CNS, SBX, rockerTopL } from "./body_dm";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const BTN_L: V3 = [PROJ_BTN[0] - PROJ_C[0], PROJ_BTN[1] - PROJ_C[1], PROJ_BTN[2] - PROJ_C[2]];
const ROCK_L: V3 = [SAVE_C[0] + CNS.rockDX - CONSOLE_C[0], 0, SAVE_C[2] - CONSOLE_C[2]];
const REC_Y = CNS.bodyH + CNS.deckT + 0.03 + CNS.recBox[1] / 2;
const REC_L: V3 = [REC_C[0] + CNS.recDX - CONSOLE_C[0], REC_Y, REC_C[2] - CONSOLE_C[2]];
const PIVOT_Y = CNS.bodyH + CNS.deckT + 0.025;
// ---------------- CONTRACTS (world metres) ----------------
/** THE ALARM CLOCK: C (world body centre) + alarmAt */
export const alarmBodyAt = (id: number, t: number) => ({ ...alarmAt(id, t), C: at(BEDROOM, ...ALARM_C) });
/** THE PROJECTOR: C (world body centre), btn (world: the ON dome's top, where the projectionist's flat palm lands ON 252) + projectorAt */
export const projBodyAt = (t: number) => { const P = projectorAt(t); return { ...P, C: at(CINEMA, ...PROJ_C), btn: at(CINEMA, PROJ_BTN[0], PROJ_BTN[1] - 0.032 * P.press, PROJ_BTN[2]) as V3 }; };
/** THE SAVE ROCKER: top (world: the OFF half's top-back, where the operator's flat palm presses 367-387: rocks with v) + saveSwitchAt */
export const saveRockerAt = (t: number) => {
  const S = saveSwitchAt(t), r = rockerTopL(S.v);
  return { ...S, top: at(CINEMA, SAVE_C[0] + CNS.rockDX + r[0], PIVOT_Y - 0.004 * S.clack + r[1], SAVE_C[2] + r[2]) as V3 };
};
/** THE REC LAMP: C (world: the glass face centre; lightfx centres its bloom here) + recAt */
export const recBodyAt = (t: number) => ({ ...recAt(t), C: at(CINEMA, REC_C[0] + CNS.recDX, REC_Y, REC_C[2] + 0.08) as V3 });
/** THE SAVED DREAMS BOX: C (world top centre), edge (world: the lid's FRONT edge (underside) now: the operator's palms lift it 466-480),
 *  inside (world: the box's empty inside centre: fx's dust puff rises from here) + savedBoxAt */
export const boxLidAt = (t: number) => {
  const B = savedBoxAt(t), a = B.lid * SBX.lidA, L = BOX_D + 0.015, C = at(CINEMA, BOX_C[0], BOX_H, BOX_C[2]);
  return { ...B, C, edge: [C[0], C[1] + Math.sin(a) * L, C[2] - BOX_D / 2 + Math.cos(a) * L] as V3, inside: [C[0], C[1] - 0.08, C[2]] as V3 };
};
/** THE SCREEN: C (world centre) + screenAt */
export const screenBodyAt = (t: number) => ({ ...screenAt(t), C: at(CINEMA, ...SCREEN_C) });

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { bedroom: new THREE.Group(), cinema: new THREE.Group() };
  private clock = new AlarmClock(); private screen = new Screen(SCREEN_W, SCREEN_H); private proj = new Projector(BTN_L);
  private cons = new Console(CONSOLE_W, CONSOLE_D, ROCK_L, REC_L); private box = new SavedBox(BOX_W, BOX_D, BOX_H);
  constructor() {
    const b = this.groups.bedroom, c = this.groups.cinema;
    this.root.add(b, c); b.position.set(...BEDROOM); c.position.set(...CINEMA);
    this.clock.root.position.set(...ALARM_C); this.clock.root.rotation.y = ALARM_YAW; b.add(this.clock.root);
    this.screen.root.position.set(...SCREEN_C); c.add(this.screen.root);
    this.proj.root.position.set(...PROJ_C); c.add(this.proj.root);
    this.cons.root.position.set(...CONSOLE_C); c.add(this.cons.root);
    this.box.root.position.set(...BOX_C); c.add(this.box.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "bedroom") { this.clock.update(alarmAt(id, t)); return; }
    this.screen.update(screenAt(t));
    this.proj.update(projectorAt(t), BTN_L);
    this.cons.update(saveSwitchAt(t), recAt(t));
    this.box.update(savedBoxAt(t));
  }
}
