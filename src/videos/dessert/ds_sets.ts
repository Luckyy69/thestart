// OWNER: lead (sets). The six places of "Dessert"; only the place of the shot is drawn.
import * as THREE from "three";
import { hookSide, SHOTS } from "./story";
import { Car } from "./ds_car";
import { Aisle } from "./ds_aisle";
import { Inner } from "./ds_inner";
import { Lab } from "./ds_lab";
import { Ctrl } from "./ds_ctrl";
import { Train } from "./ds_train";
export class Sets {
  root = new THREE.Group(); private car = new Car(); private aisle = new Aisle(); private inner = new Inner(); private lab = new Lab(); private ctrl = new Ctrl(); private train = new Train();
  constructor() { this.root.add(this.car.root, this.aisle.root, this.inner.root, this.lab.root, this.ctrl.root, this.train.root); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera, pano: string[]) {
    const pl = hookSide(f) ? "car" : SHOTS[id - 1].place; this.car.root.visible = pl === "car"; this.aisle.root.visible = pl === "aisle"; this.inner.root.visible = pl === "inner"; this.lab.root.visible = pl === "lab"; this.ctrl.root.visible = pl === "ctrl"; this.train.root.visible = pl === "out";
    if (pl === "car") this.car.update(id, f, cam, pano); else if (pl === "aisle") this.aisle.update(f); else if (pl === "inner") this.inner.update(id, f); else if (pl === "lab") this.lab.update(id, f); else if (pl === "ctrl") this.ctrl.update(id, f); else this.train.update(f, cam, pano);
  }
}
