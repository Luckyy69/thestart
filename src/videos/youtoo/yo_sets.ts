// OWNER: lead (sets). The places of "You too"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt } from "./story";
import { Forest } from "./yo_forest";
import { Tree } from "./yo_tree";
import { Kitchen } from "./yo_kitchen";
import { Track } from "./yo_track";
import { Says } from "./yo_say";
export class Sets {
  root = new THREE.Group(); private forest = new Forest(); private tree = new Tree(); private kitchen = new Kitchen(); private track = new Track(); private says = new Says();
  constructor() { this.root.add(this.forest.root, this.tree.root, this.kitchen.root, this.track.root, this.says.root); }
  update(id: number, f: number, cam: THREE.Camera) { const p = shotAt(f).place, k = p === "kit", t = p === "track", o = !k && !t; this.forest.root.visible = o; this.tree.root.visible = o; this.kitchen.root.visible = k; this.track.root.visible = t; if (k) this.kitchen.update(id, f); else if (t) this.track.update(f); else { this.forest.update(f, p); this.tree.update(f, p); } this.says.update(id, f, cam); }
}
