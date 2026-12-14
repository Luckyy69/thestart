// OWNER: agent b (interior / props + overlays). The PROPS of "Phantom Buzz", pure functions of (id, t). The spec (the lead's header, kept):
//   THE BUS STOP (1, 3, 4; all loop-safe: still): street dressing that sells "a real street at golden hour": round planters with flowers, a
//     bike rack with 2 parked bikes (round wheels), a post box (plain, no logo), fallen plane leaves on the pavement, a shallow puddle catching
//     the sky (flat tint, no hard reflection), café tables further down (no words), a parked scooter across the road, THE BENCH in the
//     shelter + a timetable panel with blank lines; NEVER between the front cameras and BEAN's face, nothing in the watermark corner, nothing
//     long + rounded near anyone's hips, clear of the queue spots (QUEUE_L + 0.45 m) and of BEAN's reach (0.75 m).
//   THE CONTROL ROOM (2): a mug of cocoa + a plate of round biscuits on the console, cable runs + a reel on the floor, blank sticky notes on
//     the monitor's frame, a spare headset on a hook, a wall clock without numbers, a stack of blank index cards. Nothing on the console top
//     between the lens and THE BUZZ! BUTTON or the worker's face.
//   OVERLAYS (ov_*.tsx): none (every label lives in the world; Buzz.tsx has no overlay slot; the lead's header says "ask the lead first").
//   HELD PROPS ART for cast (props_bzheld.ts): the generic PHONE ("0" + an empty bubble / the feed / dark), the round BURGER, the FOLLOW sign
//     on its pole: Canvas2D drawers cast calls at its contract points (pocketAt / handAt / burgerAt / signAt).
// Rules: nothing pops; no words; nothing in the watermark corner.
// CONTRACT NOTE: props_bzstop BENCH is THE bench (along the shelter's back glass, x SHELTER_X0 + 0.3, z -5.7..-2.8, seat 0.45): the sets'
// placeholder bench (sets_stop) should be dropped in the merge.
import * as THREE from "three";
import { SHOTS, STOP, HEAD, Place } from "./story";
import { StopProps } from "./props_bzstop";
import { CtrlProps } from "./props_bzctrl";

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { stop: new THREE.Group(), head: new THREE.Group() };
  constructor() {
    const s = this.groups.stop, h = this.groups.head;
    this.root.add(s, h); s.position.set(...STOP); h.position.set(...HEAD);
    s.add(new StopProps().root);
    h.add(new CtrlProps().root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
  }
}
