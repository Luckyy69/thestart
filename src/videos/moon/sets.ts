// OWNER: lead (sets). All places: Far (mesas, clouds, stars, sun strip), Moon (moon.ts), Town, Near (sand, rocks, plants, pond), Lab.
import * as THREE from "three";
import { Far } from "./sets_far";
import { Town } from "./sets_town";
import { Near } from "./sets_near";
import { Lab } from "./sets_lab";
import { Moon } from "./moon";
export class Sets {
  root = new THREE.Group(); private far = new Far(); private town = new Town(); private near = new Near(); private moon = new Moon(); private lab: Lab;
  constructor() { this.lab = new Lab(this.moon); this.root.add(this.far.root, this.moon.root, this.town.root, this.near.root, this.lab.root); }
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) { this.far.update(f, cam); this.moon.update(f, cam); this.town.update(f, cam); this.near.update(f); this.lab.update(f); }
}
