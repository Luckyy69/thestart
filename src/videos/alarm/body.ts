// OWNER: agent b (interior / props). The GAG MACHINES of "Body Alarm", pure functions of (id, t) keyed off story clockAt / dialAt / hormoneAt /
// pipeBubblesAt / lidsAt / statusAt. LEAD PLACEHOLDER (boxes + labels). The spec:
//   THE BEDROOM (ROOM; shots 1, 3, 5; all loop-safe: still or cyc()-phased):
//     THE BEDSIDE TABLE (NIGHTSTAND_C / R / TOP): a small round sage-green table on 3 short legs (a little drawer knob), in front of the bed's
//       front edge at BEAN's shoulders. NOTHING else on its top but the clock (the clock + his reaching hand must read clean).
//     THE ALARM CLOCK (CLOCK_C, CLOCK_H, CLOCK_FACE_D, CLOCK_YAW, CLOCK_BTN; clockAt; clockBodyAt): a chunky RED TWIN-BELL alarm clock: a round red
//       body on two little brass feet, TWO brass BELLS on top with a brass HAMMER between them (clockAt.hammer: 0 = FROZEN a hair from the
//       right bell (frame 0), +-1 = hitting either bell while ringing: a 2-drawing rattle, never a per-frame strobe), a round top BUTTON
//       (CLOCK_BTN: pressed down 0.012 m by clockAt.tap: BEAN's fingertips land ON it, exactly), and a BIG cream face drawn with glyph.ts
//       drawClockFace (clockAt.text "5:59" / "6:00" / "5:58", flip, glow: the warm amber glow in the pre-dawn). The digits >= 6 % of the frame
//       height in C1hook ON frame 0 (cam pass checks). The clock HOPS while it rings (clockAt.shake: small hops + a wobble, 45-54) and stops
//       dead on the tap (54). It sits turned CLOCK_YAW toward BEAN (3/4 to the lens): readable, never edge-on.
//   THE BRAIN NIGHT SHIFT (BRAIN; shots 2 + 4):
//     THE EYELID BLINDS (lidsAt; blindsAt): over each round eye window a PINK roller blind (a soft fabric panel on a brass roller at the
//       window's top, a thick INK LASH FRINGE along its bottom edge = an eyelid): DOWN (shut) until "Now" 373, then they SNAP UP onto the
//       rollers (lidsAt.open: a spring overshoot, the lashes flutter: flutter) revealing the golden sunrise. Shot 4: up (blasted open, rattling).
//     THE "SECRET ALARM" DIAL (DIAL_C / D, DIAL_PLAQUE_C / W / H, CRANK_C; dialAt; dialBodyAt): a giant round BRASS clock dial on the back wall
//       (a cream face, 12 bold hour ticks with the numbers 12 / 3 / 6 / 9 only, ONE big ink hour hand at dialAt.angle, a brass centre cap), a
//       small window under the centre that shows "6:00" (drawClockFace) once set (dialAt.setK pop ON 227); THE PLAQUE under it: cream with
//       bold ink "SECRET ALARM" (>= 6 % in C2dial ON 145: it LIGHTS (dialAt.glow: a warm backlit glow)), the face lights ON 165 (face); THE CRANK
//       on the dial's lower-right rim: a short brass arm + a round red knob (the worker's hands grip it: dialBodyAt.knob turns with
//       dialAt.crank, a small circle r 0.07 m round CRANK_C); the dial shakes a touch on the CLUNK (dialAt.set).
//     THE HORMONE TANK (TANK_C / R / H, TANK_LABEL_*; hormoneAt; tankAt): a big round glass tank with brass bands + a brass lid, full of
//       glowing ORANGE liquid (its level = hormoneAt.tank; EMPTY + dark in shot 4), a few round bubbles rising inside; the cream LABEL plate
//       "WAKE-UP" / "HORMONE" (two lines, bold ink, >= 6 % in C2tap ON 292: it lights with hormoneAt.label).
//     THE VALVE WHEEL + TAP (VALVE_C / D, SPOUT_C; valveAt): a RED spoked valve wheel on the tank's outlet pipe (it turns with hormoneAt.spin; the
//       worker's two hands grip its rim at valveAt.grips, exactly), a brass TAP spout under it (shot 4: DRY, a little cobweb, one tiny dust
//       cough ON 538 (fx draws the puff at valveAt.spout)).
//     THE PIPES (HORMONE_PIPE, PIPE_R): CLEAR glass pipes (pale, a soft highlight stripe, brass joints + round elbows) along the polyline, from
//       the valve up the back wall and across above both eye windows to the blind rollers. fx draws the ROUND glowing bubbles in them
//       (pipeBubblesAt). Straight runs only: never a hose, never a wiggly tube.
//     THE WALL CLOCK (WALL_CLOCK_C / D; clockAt (which "wall"); wallClockAt): a round brass-rimmed wall clock with a cream face drawn by
//       drawClockFace ("4:59" -> "5:00" ON 269 -> the race 340-370 -> "6:00"; >= 6 % in C2tap ON 269-319).
//     THE "WAKE" GAUGE (WAKE_C / D; hormoneAt.level; gaugeAt): a round cream gauge between the eye windows, an arc scale from a moon icon
//       (left) to the bold word "WAKE" (right, >= 6 % in C2window ON 360-373), a red needle sweeping with level; it tops out with a little
//       shudder at 368.
//     THE STATUS SIGN (STATUS_POLE_L, STATUS_C / W / H; statusAt; statusSignAt): a grey POLE on a round foot, a dark board with bold AMBER
//       letters that RISES up the pole into place (statusAt.up: parked low behind the console when 0, never popping) and flips its face:
//       "1 HOUR BEFORE" (shot 2, >= 6 % ON 311-319), "NO HORMONE" (shot 4, >= 6 % ON 535-540).
//     THE ARMCHAIR (CHAIR_L; chairAt): a squashy plum armchair facing the room (shot 4: the worker asleep in it: cast seats him on chairAt.seat).
// Rules: nothing pops (scale / ease in); text spelled exactly ("5:59", "6:00", "5:58", "4:59", "5:00", "SECRET ALARM", "WAKE-UP", "HORMONE",
// "WAKE", "1 HOUR BEFORE", "NO HORMONE" and the dial numbers 12 / 3 / 6 / 9 are the ONLY marks you draw that read as text); nothing in the
// watermark corner; nothing over faces; hands meet things EXACTLY (shared contract points: CLOCK_BTN, the crank knob, the valve grips).
// BUILT (agent b): body_al.ts (the machines), body_alart.ts (the canvases), body_alkit.ts (helpers); props.ts / props_al.ts (the dressing).
// CONTRACT NOTES for the lead (story.ts unchanged; every value below is read through these exports):
//   clockBodyAt  the clock is CHUNKIER than CLOCK_H (the >= 6 % digits need a 0.25 m face): a round drum r 0.15 (centre CLOCK_C + 0.04 y)
//                on brass feet standing ON NIGHTSTAND_TOP, the bells to ~0.95, the face 0.25 x 0.14 m (digits ~0.073 m tall). btn = the
//                button TOP at y 0.915 (+ yaw offset), NOT CLOCK_BTN's 0.865: cast must read clockBodyAt.btn.
//   dialBodyAt   window = the "6:00" window ABOVE the centre (DIAL_C + (0, 0.215, 0.034); 0.42 x 0.24 m): the hand points DOWN at six and
//                would cover a window under the centre. plaque = (1.5, 0.585, -1.92): 1.1 x 0.48 m, 2 lines "SECRET" / "ALARM" (caps ~0.15 m;
//                one line would be 0.07 m), nudged 0.05 left so the worker at WK_DIAL_L never covers the "M". The hand carries a dangling
//                upright "WAKE" tag at its tip. knob = CRANK_C + 0.07 (cos crank, sin crank) (unchanged).
//   tankAt       label = TANK_LABEL_C: a 0.98 x 0.54 m plate (2 lines "WAKE-UP" / "HORMONE", caps ~0.13 m) hung on 2 brass straps in front.
//   statusSignAt C = the board centre NOW (STATUS_C - 1.0 (1 - up), WITH the overshoot); the board is 1.06 x 0.54 m (2 lines: "1 HOUR" /
//                "BEFORE", "NO" / "HORMONE", caps ~0.16 m); parked low it shows its BLANK back and flips to its face as it rises.
//   wallClockAt  a 0.6 m clock (r 0.3; WALL_CLOCK_D 0.52 was too small): the face 0.5 x 0.28 m (digits ~0.15 m).
//   chairAt      the armchair is drawn in SHOT 4 ONLY: at CHAIR_L it stands IN FRONT of the worker's valve spot (shot 2: it would hide him
//                below the head) and IN FRONT of the dry tap in C4dry. PROPOSED: CHAIR_L -> (0.25, 0, -0.75) (clear of the spout's sightline).
//   HORMONE_PIPE its vertical run at x -0.4 passes in front of the LEFT eye window's right third (clear glass: it reads, but a run at x 0
//                behind the WAKE gauge, or x -1.28, would keep the eye clean).
import * as THREE from "three";
import {
  SHOTS, ROOM, BRAIN, V3, Place, FPS, NIGHTSTAND_C, NIGHTSTAND_R, NIGHTSTAND_TOP, CLOCK_C, CLOCK_YAW,
  EYE_WIN_C, EYE_WIN_D, WAKE_C, WAKE_D, TANK_C, TANK_R, TANK_H, TANK_LABEL_C, VALVE_C, VALVE_D, SPOUT_C,
  WALL_CLOCK_C, STATUS_POLE_L, STATUS_C, DIAL_C, DIAL_D, CRANK_C,
  CHAIR_L, HORMONE_PIPE, PIPE_R, BR_BACK_Z, clockAt, dialAt, hormoneAt, lidsAt, statusAt, wob,
} from "./story";
import { BedsideTable, AlarmClock, CLK, Dial, DIALK, Tank, Valve, PipeRun, WallClock, Gauge, Blind, BLINDK, StatusSign, Armchair } from "./body_al";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** a clock-local point (yawed by CLOCK_YAW) -> world */
const clockPt = (x: number, y: number, z: number, hop = 0): V3 => {
  const c = Math.cos(CLOCK_YAW), s = Math.sin(CLOCK_YAW);
  return at(ROOM, CLOCK_C[0] + x * c + z * s, CLOCK_C[1] + y + hop, CLOCK_C[2] - x * s + z * c);
};
// ---------------- fixed layout (local to the place) ----------------
const PLAQUE_L: V3 = [DIAL_C[0] - 0.05, 0.585, -1.92];
const DIAL_WIN_L: V3 = [DIAL_C[0] + DIALK.win[0], DIAL_C[1] + DIALK.win[1], DIAL_C[2] + 0.034];
const ROLLER_Y = EYE_WIN_C[0][1] + BLINDK.rollerDY, ROLLER_Z = BR_BACK_Z + BLINDK.rollerZ;
const PIPE_FEEDS = [-0.28, EYE_WIN_C[1][0]];
const statusY = (up: number) => STATUS_C[1] - 1.0 * (1 - up);

// ---------------- CONTRACTS (world metres) ----------------
/** THE ALARM CLOCK (bedroom): C (world: the drum centre), face (world: the face centre), normal (unit: the face's facing: +z turned CLOCK_YAW),
 *  btn (world: the top of the button, pressed down by tap: BEAN's fingertips land here), bells (world: the two bell tops: fx's ring ticks),
 *  + clockAt */
export const clockBodyAt = (id: number, t: number) => {
  const K = clockAt(id, t), hop = 0.012 * K.shake;
  return {
    ...K, C: clockPt(0, CLK.DRUM_Y, 0, hop), face: clockPt(0, CLK.DRUM_Y, CLK.D / 2 + 0.004, hop),
    normal: [Math.sin(CLOCK_YAW), 0, Math.cos(CLOCK_YAW)] as V3, btn: clockPt(CLK.BTN[0], CLK.BTN[1] - 0.012 * K.tap, CLK.BTN[2], hop),
    bells: [clockPt(-CLK.BELL_X - 0.03, CLK.DRUM_Y + CLK.BELL_Y + 0.05, 0, hop), clockPt(CLK.BELL_X + 0.03, CLK.DRUM_Y + CLK.BELL_Y + 0.05, 0, hop)] as [V3, V3],
  };
};
/** THE WALL CLOCK (brain): C (world: the face centre), + clockAt (which "wall") */
export const wallClockAt = (id: number, t: number) => ({ ...clockAt(id, t), C: at(BRAIN, ...WALL_CLOCK_C) });
/** THE DIAL (brain): C (world: the dial centre), plaque (world: the plaque centre), window (world: the "6:00" window, ABOVE the centre),
 *  knob (world: the crank knob: the worker's hands grip it), + dialAt */
export const dialBodyAt = (id: number, t: number) => {
  const D = dialAt(id, t);
  return { ...D, C: at(BRAIN, ...DIAL_C), plaque: at(BRAIN, ...PLAQUE_L), window: at(BRAIN, ...DIAL_WIN_L),
    knob: at(BRAIN, CRANK_C[0] + 0.07 * Math.cos(D.crank), CRANK_C[1] + 0.07 * Math.sin(D.crank), CRANK_C[2]) };
};
/** THE TANK (brain): C (world: the tank centre), label (world: the label plate centre), + hormoneAt */
export const tankAt = (id: number, t: number) => ({ ...hormoneAt(id, t), C: at(BRAIN, TANK_C[0], TANK_H / 2, TANK_C[2]), label: at(BRAIN, ...TANK_LABEL_C) });
/** THE VALVE (brain): C (world: the wheel centre), grips (world: the two rim points the worker's hands hold: the wheel's right half, chest
 *  height, turning with spin), spout (world: the tap spout mouth: fx's dust cough), spin (= hormoneAt.spin) */
export const valveAt = (id: number, t: number) => {
  const H = hormoneAt(id, t), r = VALVE_D / 2 - 0.02, a0 = H.spin;
  const g = (a: number): V3 => at(BRAIN, VALVE_C[0] + r * Math.cos(a), VALVE_C[1] + r * Math.sin(a), VALVE_C[2] + 0.04);
  return { C: at(BRAIN, ...VALVE_C), grips: [g(0.6 - a0), g(-0.6 - a0)] as [V3, V3], spout: at(BRAIN, ...SPOUT_C), spin: H.spin };
};
/** THE WAKE GAUGE (brain): C (world), level (= hormoneAt.level) */
export const gaugeAt = (id: number, t: number) => ({ C: at(BRAIN, ...WAKE_C), level: hormoneAt(id, t).level });
/** THE EYELID BLINDS (brain): windows (world: the two eye-window centres), + lidsAt */
export const blindsAt = (id: number, t: number) => ({ ...lidsAt(id, t), windows: EYE_WIN_C.map((c) => at(BRAIN, ...c)) as V3[] });
/** THE STATUS SIGN (brain): C (world: the board centre NOW: parked 1.0 m lower when up = 0, the overshoot included), pole (world: the pole
 *  foot), + statusAt */
export const statusSignAt = (id: number, t: number) => { const S = statusAt(id, t); return { ...S, C: at(BRAIN, STATUS_C[0], statusY(S.up), STATUS_C[2] + 0.092), pole: at(BRAIN, ...STATUS_POLE_L) }; };
/** THE ARMCHAIR (brain, shot 4): seat (world: the seat-cushion top centre: the worker sits here in shot 4) */
export const chairAt = (_id: number, _t: number) => ({ seat: at(BRAIN, CHAIR_L[0], 0.42, CHAIR_L[2] + 0.05) });

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { room: new THREE.Group(), brain: new THREE.Group() };
  private clock = new AlarmClock(); private dial: Dial; private tank: Tank; private valve: Valve; private wall = new WallClock(); private gauge: Gauge;
  private blinds: Blind[] = []; private sign = new StatusSign(); private chair = new Armchair();
  constructor() {
    const r = this.groups.room, b = this.groups.brain;
    this.root.add(r, b); r.position.set(...ROOM); b.position.set(...BRAIN);
    // ---- the bedroom: the bedside table + THE ALARM CLOCK ----
    const table = new BedsideTable(NIGHTSTAND_R, NIGHTSTAND_TOP); table.root.position.set(...NIGHTSTAND_C); r.add(table.root);
    this.clock.root.position.set(...CLOCK_C); this.clock.root.rotation.y = CLOCK_YAW; r.add(this.clock.root);
    // ---- the brain ----
    this.dial = new Dial(DIAL_D / 2, [PLAQUE_L[0] - DIAL_C[0], PLAQUE_L[1] - DIAL_C[1], PLAQUE_L[2] - DIAL_C[2]], [CRANK_C[0] - DIAL_C[0], CRANK_C[1] - DIAL_C[1], CRANK_C[2] - DIAL_C[2]]);
    this.dial.root.position.set(...DIAL_C); b.add(this.dial.root);
    this.tank = new Tank(TANK_R, TANK_H, [TANK_LABEL_C[0] - TANK_C[0], TANK_LABEL_C[1], TANK_LABEL_C[2] - TANK_C[2]]); this.tank.root.position.set(...TANK_C); b.add(this.tank.root);
    this.valve = new Valve(VALVE_C, VALVE_D, SPOUT_C, TANK_C, TANK_R, HORMONE_PIPE[0]); b.add(this.valve.root);
    b.add(new PipeRun(HORMONE_PIPE, PIPE_R, 0.1, PIPE_FEEDS, ROLLER_Y, ROLLER_Z).root);
    this.wall.root.position.set(...WALL_CLOCK_C); b.add(this.wall.root);
    this.gauge = new Gauge(WAKE_D); this.gauge.root.position.set(...WAKE_C); b.add(this.gauge.root);
    for (const c of EYE_WIN_C) { const bl = new Blind(EYE_WIN_D); bl.root.position.set(c[0], c[1], BR_BACK_Z); b.add(bl.root); this.blinds.push(bl); }
    this.sign.root.position.set(...STATUS_POLE_L); b.add(this.sign.root);
    this.chair.root.position.set(...CHAIR_L); b.add(this.chair.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "room") { this.clock.update(clockAt(id, t), f); return; }
    const D = dialAt(id, t), H = hormoneAt(id, t), L = lidsAt(id, t), S = statusAt(id, t), K = clockAt(id, t);
    const lit = id === 2 && f < 377 ? 1 : 0.7;
    const moving = D.angle - dialAt(id, t - 1 / FPS).angle;
    this.dial.update(D, f, moving, lit);
    this.tank.update(H, f, TANK_R);
    this.valve.update(H.spin, H.dry);
    this.wall.update(K, lit);
    this.gauge.update(H.level, id === 2 ? wob(f, 368, 1, 6) : 0, f);
    for (const bl of this.blinds) bl.update(L.open, L.flutter, f);
    this.sign.update(S, statusY(S.up), f);
    this.chair.root.visible = id === 4;
  }
}
