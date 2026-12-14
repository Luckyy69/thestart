// OWNER: agent b (interior / props + overlays). The PROPS of "Name Gone", pure functions of (id, t). The spec (the lead's header, kept):
//   THE PARTY (1, 3, 5; all loop-safe: still, or cyc()-phased): dressing that sells "a real backyard party at golden hour": round BALLOONS
//     tied to two string-light poles (bobbing on cyc, short strings), a cooler box, 2 folding lawn chairs, a flower bed along the hedge,
//     terracotta pots on the patio (the cups, cake, chips + plates sit on body's picnic table). NEVER
//     between the front cameras and a face, nothing in the watermark corner, nothing long + rounded near anyone's hips, clear of BEAN + Sam
//     (0.75 m) + the guests (0.4 m) + the grill / table.
//   THE REHEARSAL ROOM (2, 4): a costume rail with 3 tiny costumes (left wall), a round stool (by the mirror), a stack of blank cue cards +
//     a water glass + a powder compact on the dressing shelf, a round-leaf pot plant (back-left corner), a brass coat rail with a bowler hat
//     + a round handbag (back wall, between the deli sign + the mirror), a gold star cut-out (back wall, high, between the eye windows), a
//     flat cable coil, a little desk fan on the filing cabinet (blades turning). Nothing between the lens and the worker's face, the cue
//     card, the "NOW SERVING" sign, the tray or the cabinet front.
//   OVERLAYS (ov_*.tsx): none (every label is in-world; the lead's hook text, captions + watermark are the only overlays).
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, YARD, HEAD, Place, STRING_POSTS, MIRROR_C, MIRROR_W, MIRROR_H, HD_BACK_Z, HD_X0, CABINET_L, CABINET_H, FENCE_Z, cycSin } from "./story";
import { MIRROR_FW } from "./body_nm";
import { cooler, lawnChair, flowerBed, potShrub, Balloons, costumeRail, stool, plant, coatRail, wallStar, cableCoil, shelfThings, DeskFan } from "./props_nm";

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { yard: new THREE.Group(), head: new THREE.Group() };
  private balloons: Balloons[] = []; private fan: DeskFan;
  constructor() {
    const y = this.groups.yard, h = this.groups.head;
    this.root.add(y, h); y.position.set(...YARD); h.position.set(...HEAD);
    // ---- THE PARTY ----
    y.add(cooler(-3.4, -2.1, 0.35), lawnChair(2.9, -2.5, -1.1), lawnChair(-3.6, -4.5, 1.2), flowerBed(-4.2, 5.2, FENCE_Z + 1.05));
    y.add(potShrub(-4.05, -1.0, 1.0), potShrub(-4.1, -2.9, 0.85), potShrub(-3.95, -4.8, 1.1));
    const pA = STRING_POSTS[0], pB = STRING_POSTS[1];
    this.balloons.push(new Balloons(pA[0] + 0.07, 1.6, pA[2] + 0.05, ["#ff5a6a", "#ffd23a", "#3ab0a0"], 0.4), new Balloons(pB[0] - 0.07, 1.6, pB[2] + 0.05, ["#5ab8ff", "#ff8a3a", "#ff5a6a"], 2.1));
    for (const b of this.balloons) y.add(b.root);
    // ---- THE REHEARSAL ROOM ----
    const shelfY = MIRROR_C[1] - MIRROR_H / 2 - MIRROR_FW - 0.03 + 0.02, shelfZ = MIRROR_C[2] + 0.12;
    h.add(costumeRail(HD_X0 + 0.32, 0.35, 1.55), stool(1.92, -1.5), plant(HD_X0 + 0.32, HD_BACK_Z + 0.32), coatRail(0.12, 1.72, HD_BACK_Z), wallStar(0.0, 2.42, HD_BACK_Z, 0.38), cableCoil(0.25, HD_BACK_Z + 0.3));
    h.add(shelfThings(shelfY, shelfZ, [MIRROR_C[0] - MIRROR_W / 2 - 0.08, MIRROR_C[0] + MIRROR_W / 2 + 0.1, MIRROR_C[0] + MIRROR_W / 2 - 0.12]));
    this.fan = new DeskFan(CABINET_L[0] + 0.1, CABINET_H, CABINET_L[2] + 0.12, -Math.PI / 2 - 0.4); h.add(this.fan.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "yard") for (const b of this.balloons) b.update((ph) => cycSin(f, 1, ph), (ph) => cycSin(f, 2, ph));
    else this.fan.spin = -f * 0.9;
  }
}
