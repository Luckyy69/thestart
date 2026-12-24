// OWNER: lead (sets). The three places of "Bass"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt, Place } from "./story";
import { LookDef } from "./ba_looks";
import { Lagoon } from "./ba_lagoon";
import { Deep } from "./ba_deep";
import { Room } from "./ba_room";
export class Sets {
  root = new THREE.Group(); private l = new Lagoon(); private d = new Deep(); private r = new Room();
  constructor() { this.root.add(this.l.root, this.d.root, this.r.root); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera, focus: THREE.Vector3, LK: LookDef) { const p: Place = shotAt(f).place; this.l.root.visible = p === "lagoon"; this.d.root.visible = p === "deep"; this.r.root.visible = p === "room"; if (p === "lagoon") this.l.update(id, f, cam, focus, LK); else if (p === "deep") this.d.update(id, f); else this.r.update(id, f); }
}
