// OWNER: agent b (interior / props). The GAG MACHINES of "Foot Six", pure functions of (id, t) keyed off story turnAt / brainAt / barAt /
// marionetteAt (the builders live in body_sx.ts):
//   THE ROLLER BLIND (shots 1, 3, 4, HOME): a mustard fabric blind (lit from behind: it glows warm) hanging inside the window reveal from an
//     EXPOSED wooden roller between two white brackets (a spoked end cap on the lens side shows the spin); the weighted wooden bottom BAR at
//     blindAt.bar; a cord + a big brass PULL RING (0.09 m across) RING_DROP below the bar at blindAt.ring (it swings gently on holds: cyc;
//     it holds still while BEAN reaches + grips it; it flails after the release). HALF DOWN in 1 + 4 + shot 3 to 463; THE TURN: the yank
//     pulls it down a touch (463-466), then it SNAPS UP onto the roller (466-476, the roller spins: turnAt.spin, the roll gets fatter).
//   THE CHAIR (every room shot): a chunky armless wooden kitchen chair (turned legs, stretchers, a red cushion inset so the seat's wooden
//     side edges stay free for his grips, a spindle back behind him); chairAt.gripR / gripL = the seat's side edges beside his hips.
//   THE PUPPET RIG (shot 2, BRAIN): THE STAGE (purple, a gold trim, red velvet side curtains on posts, a row of warm FOOTLIGHT bulbs along
//     its front edge, the marionette's TINY CHAIR at MARI_L); THE TWO CONTROL BARS (chunky wooden bars, RED "R" / BLUE "L", brass string
//     eyes at barAt.hand / barAt.foot, a round TAG DISC on a short stub beyond each bar's outer end reading "R" / "L" (white letters with a
//     thick ink edge, 0.2 m tall: >= 6 % in C2brain), kept upright); THE STRINGS (thin straight cream lines, NOINK; the R hand / foot
//     strings glow gold on brainAt.glowH / glowF); THE PADLOCK (lockAt: a big brass cartoon padlock that pops in on the R bar 354-358 with
//     its shackle OPEN, SNAPS SHUT on "locks" 359-361 (spring), glints on 363 and stays shut, riding the bar through the strain).
// Rules: nothing pops (scale / ease in); "R" and "L" are the only letters; nothing in the watermark corner; nothing over faces; hands meet
// things EXACTLY (shared contract points: blindAt.ring, chairAt.grip*, barAt.grip).
import * as THREE from "three";
import {
  SHOTS, HOME, BRAIN, V3, Place, BEAN_L, CHAIR_SEAT_H, CHAIR_W, CHAIR_D, WIN_C, WIN_H, BLIND_TOP, BLIND_X, RING_Z, RING_DROP, turnAt,
  brainAt, barAt, marionetteAt, cycSin, FPS, spring, clamp01, BAR_W,
} from "./story";
import { buildChair, Blind, Rig, TAG_OUT } from "./body_sx";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the pull ring's pendulum angle (rad, swinging along z about the cord top): a gentle idle (cyc, loop-safe), still while BEAN reaches +
 *  grips it (448-466), a flail after the release (466+) */
const ringSwing = (id: number, f: number) => {
  const idle = 0.07 * cycSin(f, 2);
  if (id !== 3) return idle;
  const Tn = turnAt(id, f / FPS), hold = 1 - clamp01(Tn.reach * 1.6);
  const flail = f >= 466 ? 0.75 * Math.exp(-(f - 466) / 11) * Math.sin((f - 466) * 0.5) : 0;
  return idle * Math.max(hold, clamp01((f - 470) / 30)) + flail;
};
/** THE ROLLER BLIND (1, 3, 4): down (0..1 the window fraction covered = turnAt.blind: 0.5 half down), bar (world y of its bottom bar), ring
 *  (world: the pull ring's centre = BEAN's LEFT-hand grip target; it includes the swing), spin (rad, the roller), C (world: the window
 *  centre), cord (world: the cord's top on the bar) */
export const blindAt = (id: number, t: number) => {
  const Tn = turnAt(id, t), down = Tn.blind, bar = BLIND_TOP - 0.06 - down * WIN_H, a = ringSwing(id, t * FPS);
  const cord: V3 = at(HOME, BLIND_X, bar - 0.02, RING_Z);
  const L = RING_DROP - 0.02;
  return { down, bar, ring: [cord[0], cord[1] - L * Math.cos(a), cord[2] + L * Math.sin(a)] as V3, spin: Tn.spin, C: at(HOME, ...WIN_C), cord, swing: a };
};
/** THE CHAIR (every room shot): seat (world: the seat's top centre), gripR / gripL (world: the seat's side edges beside his RIGHT / LEFT hip,
 *  a touch forward: his resting hands GRIP them, OUT at his sides, never on his lap) */
export const chairAt = (_id: number, _t: number) => ({
  seat: at(HOME, BEAN_L[0], CHAIR_SEAT_H, BEAN_L[2]),
  gripR: at(HOME, BEAN_L[0] - CHAIR_W / 2 - 0.01, CHAIR_SEAT_H + 0.01, BEAN_L[2] + 0.06),
  gripL: at(HOME, BEAN_L[0] + CHAIR_W / 2 + 0.01, CHAIR_SEAT_H + 0.01, BEAN_L[2] + 0.06),
});
/** THE PADLOCK (2): C (world: its body centre, riding the R bar under the grip, a touch in front), shut (0..1.2 the shackle closing:
 *  brainAt.lock, a spring), glint (envelope 363), pop (0..~1.1 its pop-in scale 354-358) */
export const lockAt = (id: number, t: number) => {
  const B = brainAt(id, t), R = barAt(id, t, "R"), f = t * FPS;
  return { C: [R.C[0], R.C[1] - 0.12, R.C[2] + 0.03] as V3, shut: B.lock, glint: B.glint, pop: id === 2 ? Math.max(0, spring(f, 353, 0.55, 3)) : 0, ang: R.ang };
};
/** THE TAG DISCS (2; world): the "R" / "L" disc centres on their stubs beyond each bar's OUTER end (clear of the hand strings, the
 *  puppeteer's head and hands). Contract note for the lead: story barAt.tag (end * 1.25) sits on the hand string; the disc is drawn here. */
export const tagAt = (id: number, t: number, side: "R" | "L"): V3 => {
  const B = barAt(id, t, side), sd = side === "R" ? -1 : 1, k = BAR_W / 2 + TAG_OUT;
  return [B.C[0] + sd * Math.cos(B.ang) * k, B.C[1] + sd * Math.sin(B.ang) * k, B.C[2] + 0.02];
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), brain: new THREE.Group() };
  private blind = new Blind(); private rig = new Rig();
  constructor() {
    for (const g of Object.values(this.groups)) this.root.add(g);
    const chair = buildChair(1); chair.position.set(...at(HOME, ...BEAN_L)); this.groups.home.add(chair);
    this.groups.home.add(this.blind.root);
    this.groups.brain.add(this.rig.root);
    this.root.traverse((m) => { m.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "home") this.blind.update(blindAt(id, t));
    if (place === "brain") {
      const B = brainAt(id, t);
      this.rig.update({ R: barAt(id, t, "R"), L: barAt(id, t, "L") }, { R: tagAt(id, t, "R"), L: tagAt(id, t, "L") }, marionetteAt(id, t), lockAt(id, t), B.glowH, B.glowF, f);
    }
    void BRAIN; void CHAIR_D;
  }
}
