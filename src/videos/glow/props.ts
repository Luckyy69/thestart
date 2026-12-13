// OWNER: agent b (interior / props + overlays). The PROPS of "Face Glow", pure functions of (id, t). BUILT (props_glroom.ts builders; THE PHOTONS: props_glphoton.ts). The spec:
//   THE BEDROOM (1, 3, 4, 5; all loop-safe: still, or cyc()-phased):
//     THE BED (BED_L, BED_W x BED_D, mattress top BED_H): a cosy wooden kid's bed along the back-left (screen-left behind BEAN) with a
//       patchwork quilt, two pillows, a plush bear; never in the watermark corner.
//     THE NIGHTSTAND + THE BEDSIDE LAMP (LAMP_L, NIGHTSTAND_H, shade at LAMP_H): a little wooden nightstand with a warm lit lamp (emissive
//       shade + bulb, bloom) = a visible light source; it goes OFF on the CLICK 347 (story lightsOutAt.lamp: dims over 3 frames, never a
//       1-frame pop) and stays off in shot 4 (the sun replaces it); ON again in 5 (= the hook). A book + a glass of water on the stand.
//     THE FAIRY LIGHTS (FAIRY_Y): a string of ~16 small ROUND warm bulbs swagged along the back wall above the bed (emissive, a gentle
//       loop-safe twinkle on cyc(f, k): equal at 0 and 723); off with the lamp (lightsOutAt.lamp).
//     Dressing: the mint rug, (no rocket: a long rounded shape) toy blocks + a beach ball on the floor (clear of BEAN's feet + the scientist's spot + the tripod), slippers, a
//       dresser with a plant; NEVER between the front cameras and BEAN's face, nothing in the watermark corner, nothing long + rounded near
//       anyone's hips.
//   THE CELL (2): THE FOOD CRATE (CRATE_L: a wooden crate heaped with apples, rolls, cheese wedges, pears: ROUND chunky food, no baguettes;
//     WORKER A takes items from it), a sack, a tool rack, a little stool, pipes along the floor.
//   THE PHOTONS (props_glphoton.ts: the KEY VISUAL of shot 2; read its header).
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, HOME, CELL, Place, lightsOutAt, cycSin } from "./story";
import { Photons } from "./props_glphoton";
import { bed, nightstand, Lamp, FairyLights, rug, toys, crate, sack, stool } from "./props_glroom";

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), cell: new THREE.Group() };
  private photons = new Photons(); private lamp = new Lamp(); private fairy = new FairyLights();
  constructor() {
    const h = this.groups.home, c = this.groups.cell;
    this.root.add(h, c, this.photons.root); h.position.set(...HOME); c.position.set(...CELL);
    h.add(bed(), nightstand(), this.lamp.root, this.fairy.root, rug(), toys());
    c.add(crate(), sack(), stool());
    this.root.traverse((m) => { m.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "home") {
      const on = lightsOutAt(id, t).lamp;
      this.lamp.update(on);
      this.fairy.update(on, (i) => cycSin(f, 2, i * 0.137));
    }
    this.photons.update(id, t, f);
  }
}
