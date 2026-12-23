// OWNER: lead (sets). The five places of "Mint": the island terrace (my_isle) under its far view (my_far), the dormitory of the cold sensors (my_room), the brain with the giant ICE word (my_brain), the mint field (my_field),
// the bathroom (my_bath). The FREEZE wave is one shared uniform (my_mat FZ), written here from story freezeAt.
import * as THREE from "three";
import { Far } from "./my_far";
import { Isle } from "./my_isle";
import { Room } from "./my_room";
import { Brain } from "./my_brain";
import { Field } from "./my_field";
import { Bath } from "./my_bath";
import { FZ } from "./my_mat";
import { SHOTS, freezeAt, hookSide } from "./story";
export class Sets {
  root = new THREE.Group(); private far = new Far(); private isle = new Isle(); private room = new Room(); private brain = new Brain(); private field = new Field(); private bath = new Bath();
  constructor() { this.root.add(this.far.root, this.isle.root, this.room.root, this.brain.root, this.field.root, this.bath.root); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const p = hookSide(f) ? "isle" : SHOTS[id - 1].place, z = freezeAt(id, f); FZ.uFz.value.set(z.x, z.z, z.r, z.k); this.far.root.visible = this.isle.root.visible = p === "isle"; this.room.root.visible = p === "room"; this.brain.root.visible = p === "brain"; this.field.root.visible = p === "field"; this.bath.root.visible = p === "bath";
    if (p === "isle") { this.far.update(id, f, cam); this.isle.update(id, f); } else if (p === "room") this.room.update(f); else if (p === "brain") this.brain.update(f); else if (p === "field") this.field.update(f); else this.bath.update(f);
  }
}
