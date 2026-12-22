// OWNER: agent b (props). THE CUTE METER, the pompom sea, the grumpy button + its tiny puff, the snow letters. Everything is posed by story's ONE table (meterAt, pomLevel, grumpAt, puffAt, snowAt).
import * as THREE from "three";
import { shotAt } from "./story";
import { Meter } from "./props_meter";
import { PomSea } from "./props_pom";
import { Grump } from "./props_grump";
import { SnowLetters } from "./props_letters";
import { WindowGlass } from "./props_window";
export class Props {
  root = new THREE.Group(); private room = new THREE.Group(); private meter = new Meter(this.room); private sea = new PomSea(this.room); private grump = new Grump(this.room); private letters = new SnowLetters(this.root);
  constructor() { new WindowGlass(this.room); this.root.add(this.room); }
  update(id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) {
    const pl = shotAt(f).place, r = pl === "room"; this.room.visible = r; this.letters.update(pl === "ridge", f); if (!r) return; this.meter.update(f); this.sea.update(r, f, id, cam); this.grump.update(r, f, cam);
  }
}
