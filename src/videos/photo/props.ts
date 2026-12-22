// OWNER: agent b (props). Mirrors, portraits, the booth place, the photo print. Everything is posed by the ONE story table (picAt / printAt / m2Spin / litAt / flashK).
import * as THREE from "three";
import { HookMirror, SpinMirror, Portraits } from "./props_mirror";
import { BoothSet } from "./props_booth";
import { Print3D } from "./props_print";
export class Props {
  root = new THREE.Group(); private all = [new HookMirror(this.root), new SpinMirror(this.root), new Portraits(this.root), new BoothSet(this.root), new Print3D(this.root)];
  update(_id: number, _t: number, f: number, _cam: THREE.PerspectiveCamera) { for (const p of this.all) p.update(f); }
}
