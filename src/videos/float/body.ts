// OWNER: agent b (interior / props). The GAG MACHINES of "Floating Arm", pure functions of (id, t) keyed off story timerAt / brainAt /
// pulsesAt. Built in:
//   body_fa_timer.ts  THE PUSH TIMER (1, 3, THE HALLWAY): a tomato-red kitchen-timer dial on a floor stand, "PUSH" (cap 0.143 m) on its
//                     cream face, the ORANGE RING filling clockwise from 12 o'clock with timerAt.k (a live shader: smooth, no stepping) +
//                     a pointer dot; pops up 138-146 (the foot, the pole telescoping, the dial springing open); the DING at 588 (bell
//                     wiggle + one eased white-gold flash); still in THE HOLD apart from the ring; ducks away 604-620 (after the hop out).
//   body_fa_lever.ts  THE PUSH LEVER (2, 4): a brass base with the cream "PUSH" plate (cap 0.14 m), a steel arm, the big red knob at
//                     leverKnob(k); the green base lamp lights when ON; the heat glow; THE GOO: one glossy AMBER metaball surface creeping
//                     397-466 (grows only), SETS on 466 (squelch wobble + flash), jiggles on the vain tug, static in shot 4.
//   body_fa_nerve.ts  THE NERVE CABLE (yellow, cyan core stripe) along cablePt, the PULSES (glowing beads + comet tails + a bulge),
//                     THE SHOULDER (socket on a pedestal, the ivory ball, the striped sleeve beam, the 3-lobe striped deltoid pillow with
//                     stitches; puff + glow on 358, lifts by BEAM_LIFT, flexes + glows with every arriving pulse).
// Rules: nothing pops (scale / ease in); text spelled exactly ("PUSH" only); nothing in the watermark corner; no fx over faces.
import * as THREE from "three";
import { SHOTS, HOME, BRAIN, FPS, V3, Place, TIMER_L, TIMER_R, BEAM_LIFT, SHOULDER_L, DELTOID_R, LEVER_A_OFF, LEVER_A_ON, timerAt, brainAt, pulsesAt, leverKnob } from "./story";
import { Timer, timerShow, TIMER_ROUT } from "./body_fa_timer";
import { Lever } from "./body_fa_lever";
import { Nerve, nerveAt, pulseHitAt } from "./body_fa_nerve";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** THE PUSH TIMER (1, 3): C the dial centre, r (= TIMER_R, the cream face radius), rOut (the whole dial incl. the ring + rim), k (the ring
 *  fill 0..1), on (the show factor: the pop 0..1.12; 0 once it ducks away 604-620 in shot 3), ding (envelope 588) */
export const timerDialAt = (id: number, t: number) => {
  const T = timerAt(id, t);
  return { C: at(HOME, ...TIMER_L), r: TIMER_R, rOut: TIMER_ROUT, k: T.k, on: timerShow(id, t), ding: T.ding };
};
/** THE PUSH LEVER (2, 4): knob (world: the operator's grip), a (rad from vertical, + = screen-right), goo, glow, stuck (envelope 466) */
export const leverAt = (id: number, t: number) => {
  const B = brainAt(id, t);
  return { knob: at(BRAIN, ...leverKnob(B.lever)), a: LEVER_A_OFF + (LEVER_A_ON - LEVER_A_OFF) * B.lever, goo: B.goo, glow: B.glow, stuck: B.stuck };
};
/** THE PULSES (2, 4): world positions of every pulse on the DRAWN cable now (cablePt rounded at the corners, <= ~3 cm off) */
export const pulsePts = (id: number, t: number): V3[] => pulsesAt(id, t).map((u) => at(BRAIN, ...nerveAt(u)));
/** THE SHOULDER (2, 4): C the ball joint centre (world), r the deltoid radius, puff (0..1), lift (rad: the arm beam's rise), hit (0..1 the
 *  per-pulse flex envelope) */
export const deltoidAt = (id: number, t: number) => {
  const B = brainAt(id, t);
  return { C: at(BRAIN, ...SHOULDER_L), r: DELTOID_R, puff: B.puff, lift: B.beamUp * BEAM_LIFT, hit: pulseHitAt(id, t * FPS) };
};

export class Body {
  root = new THREE.Group();
  private timer = new Timer(); private lever = new Lever(); private nerve = new Nerve();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), brain: new THREE.Group(), auction: new THREE.Group() };
  constructor() {
    for (const g of Object.values(this.groups)) this.root.add(g);
    this.groups.home.add(this.timer.root);
    this.groups.brain.add(this.lever.root, this.nerve.root);
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "home") this.timer.update(id, t);
    if (place === "brain") { this.lever.update(id, t); this.nerve.update(id, t); }
  }
}
