// OWNER: lead (sets). The places of "Shout"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt } from "./story";
import { Garden } from "./so_garden";
import { Brain } from "./so_brain";
import { City } from "./so_city";
import { Sea } from "./so_sea";
import { Waves } from "./so_waves";
export class Sets {
  root = new THREE.Group(); private garden = new Garden(); private brain = new Brain(); private city = new City(); private sea = new Sea(); private waves = new Waves(this.root);
  constructor() { this.root.add(this.garden.root, this.brain.root, this.city.root, this.sea.root); }
  update(id: number, f: number, cam: THREE.Camera) { const p = shotAt(f).place, b = p === "brain" || p === "ears"; this.garden.root.visible = p === "garden"; this.brain.root.visible = b; this.city.root.visible = p === "city"; this.sea.root.visible = p === "sea"; if (p === "garden") this.garden.update(id, f); else if (b) this.brain.update(id, f); else if (p === "city") this.city.update(id, f); else this.sea.update(id, f); this.waves.update(id, f, cam); }
}
