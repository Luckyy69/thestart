// OWNER: lead (sets). The four places of "Waffle"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt } from "./story";
import { Isle } from "./wf_isle";
import { Hall, Ctrl } from "./wf_brain";
import { Fall } from "./wf_sky";
import { LookDef } from "./wf_looks";
export class Sets {
  root = new THREE.Group(); private i = new Isle(); private h = new Hall(); private c = new Ctrl(); private s = new Fall();
  constructor() { this.root.add(this.i.root, this.h.root, this.c.root, this.s.root); }
  update(_id: number, f: number, LK: LookDef) { const p = shotAt(f).place; this.i.root.visible = p === "isle"; this.h.root.visible = p === "hall"; this.c.root.visible = p === "ctrl"; this.s.root.visible = p === "sky"; if (p === "isle") this.i.update(f, LK); else if (p === "hall") this.h.update(f); else if (p === "ctrl") this.c.update(f); else this.s.update(f, LK); }
}
