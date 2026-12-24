// OWNER: lead (sets). The three places of "Watched"; only the place of the shot is drawn.
import * as THREE from "three";
import { hookSide, SHOTS } from "./story";
import { Circus } from "./wa_circus";
import { Study } from "./wa_study";
import { Cockpit } from "./wa_cockpit";
export class Sets {
  root = new THREE.Group(); private circus = new Circus(); private study = new Study(); private cock = new Cockpit();
  constructor() { this.root.add(this.circus.root, this.study.root, this.cock.root); }
  update(id: number, f: number) { const pl = hookSide(f) ? "circus" : SHOTS[id - 1].place; this.circus.root.visible = pl === "circus"; this.study.root.visible = pl === "study"; this.cock.root.visible = pl === "cock"; if (pl === "circus") this.circus.update(id, f); else if (pl === "study") this.study.update(id, f); else this.cock.update(id, f); }
}
