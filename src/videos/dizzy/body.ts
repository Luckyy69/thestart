// OWNER: agent b (interior). THE EAR WORLD's big props (shot 2; local to EAR, shell = sets EARD): the THREE semicircular
// CANALS (glossy translucent loop-the-loop water-slide tubes, story LOOPS / CANAL_R) with the FLUID inside (streaks,
// bubbles, floaty bits riding loopAt at earAt.phase; body_canal.ts), the AMPULLA (a fat glass bulb at the bottom of loop A with
// a round cut-away front window = portal 0 landing AMPWIN_AT), the CRISTA ridge + the wobbly jelly CUPULA inside (leans with
// earAt.bend: cupulaTip), the hair-tuft CELL fields (body_amp.ts), the NERVE CABLE (a fat braided phone line from the crista
// up to BRAIN HQ: nerveAt; a glow pulse races along it; body_nerve.ts), the EAR GUY's little red phone (EARPHONE_AT).
// Contract maths lives in body_geo.ts (re-exported here); the meshes are drawn from the same functions.
import * as THREE from "three";
import { SHOTS } from "./story";
import { applyDbg } from "./body_kit";
import { Canals } from "./body_canal";
import { Amp } from "./body_amp";
import { Nerve } from "./body_nerve";

export * from "./body_geo";
export { NERVE_R } from "./body_nerve";

export class Body {
  root = new THREE.Group();
  private canals = new Canals(); private amp = new Amp(); private nerve = new Nerve();
  constructor() {
    this.root.add(this.canals.root, this.amp.root, this.nerve.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    this.root.visible = SHOTS[id - 1].place === "ear";
    if (!this.root.visible) return;
    this.canals.update(id, t); this.amp.update(id, t); this.nerve.update(id, t);
  }
}
