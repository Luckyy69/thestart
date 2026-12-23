// OWNER: lead (sets). The four places of "Crunch": the opera house (cp_opera), the studio and the control room (cp_lab), the brain (cp_brain).
import * as THREE from "three";
import { Opera } from "./cp_opera";
import { Lab, Ctrl } from "./cp_lab";
import { Brain } from "./cp_brain";
import { SHOTS, viewsAt } from "./story";
export class Sets {
  root = new THREE.Group(); private opera = new Opera(); private lab = new Lab(); private ctrl = new Ctrl(); private brain = new Brain();
  constructor() { this.root.add(this.opera.root, this.lab.root, this.ctrl.root, this.brain.root); }
  update(id: number, f: number, crowd: string) { const p = SHOTS[viewsAt(f)[0].id - 1].place; this.opera.root.visible = p === "opera"; this.lab.root.visible = p === "lab"; this.ctrl.root.visible = p === "ctrl"; this.brain.root.visible = p === "brain"; if (p === "opera") this.opera.update(id, f, crowd); else if (p === "lab") this.lab.update(f); else if (p === "ctrl") this.ctrl.update(f); else this.brain.update(f); }
}
