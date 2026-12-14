// OWNER: agent b (interior / props + overlays). The PROPS of "Body Alarm", pure functions of (id, t). LEAD PLACEHOLDER. The spec:
//   THE BEDROOM (1, 3, 5; all loop-safe: still, or cyc()-phased): dressing that sells "a real, cosy bedroom": a pair of fuzzy slippers on
//     the rug, a small stack of books + a mug on the dresser, a plant, a bedside lamp (OFF) on the dresser (NOT on the bedside table: the
//     clock stands alone there), a framed blank picture, a laundry basket, a soft toy on the shelf. In shot 3 (sunrise) the same things. NEVER
//     between the front cameras and a face or the clock, nothing in the watermark corner (top-left), nothing long + rounded anywhere near
//     anyone (no bottles, no bananas, no cucumbers), clear of BEAN's bed zone + the FOLLOW sign zone + the roommate (0.4 m).
//   THE BRAIN NIGHT SHIFT (2, 4): cosy control-room dressing: a crate with a steaming mug (round puffs only), a little rack of spare round
//     bulbs, a coat hook with a spare nightcap, a stool, a small shelf of glass jars of orange hormone (no labels / no words), a coil of rope,
//     a toolbox. Nothing between the lens and the worker's face, the dial / plaque, the tank label, the wall clock, the gauge, the status sign
//     or the clipboard.
//   OVERLAYS (ov_*.tsx, optional): none planned; ask the lead first.
// BUILT (agent b): props_al.ts (the pieces). Overlays (ov_*.tsx): none (the header says none planned; nothing added).
import * as THREE from "three";
import { SHOTS, ROOM, BRAIN, Place } from "./story";
import { bedroom, brain } from "./props_al";

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { room: new THREE.Group(), brain: new THREE.Group() };
  constructor() {
    const r = this.groups.room, b = this.groups.brain;
    this.root.add(r, b); r.position.set(...ROOM); b.position.set(...BRAIN);
    bedroom(r, ROOM); brain(b, BRAIN);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
  }
}
