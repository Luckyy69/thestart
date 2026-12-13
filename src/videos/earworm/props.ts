// OWNER: agent b (interior / props + overlays). The PROPS of "Earworm", pure functions of (id, t). The spec (the lead's header, kept):
//   THE KITCHEN (1, 3, 5; all loop-safe: still): the counter dressing (a retro radio: the "music source" nod, a toaster, a round teapot), a
//     round braided rug under BEAN; NEVER between the front cameras and BEAN's face, nothing in the watermark corner, nothing long + rounded
//     near anyone's hips. (The fruit bowl, kettle, mugs + jars on the wall shelf are the SETS' counter dressing: no duplicates here.)
//   THE JUKEBOX ROOM (2): a crate of record sleeves (no words) + a fallen sleeve + a spare record, the worker's lunchbox; THE FLYING NOTES.
//   BACKSTAGE (4): a prop trunk + sandbags (they ride the stage bounce); THE FLYING NOTES through the horns.
//   Built in props_ewdress.ts (dressing) + props_ewnotes.ts (the notes).
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, HOME, HEAD, MOUTH, Place, stageLift } from "./story";
import { FlyingNotes } from "./props_ewnotes";
import { kitchenDress, headDress, stageDress } from "./props_ewdress";

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), head: new THREE.Group(), mouth: new THREE.Group() };
  private notes = new FlyingNotes();
  private stage = stageDress();
  constructor() {
    const h = this.groups.home, j = this.groups.head, m = this.groups.mouth;
    this.root.add(h, j, m, this.notes.root); h.position.set(...HOME); j.position.set(...HEAD); m.position.set(...MOUTH);
    h.add(kitchenDress()); j.add(headDress()); m.add(this.stage);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "mouth") this.stage.position.y = stageLift(id, t);
    this.notes.update(id, t, f);
  }
}
