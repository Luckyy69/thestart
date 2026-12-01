// OWNER: agent b (interior). The PROPS (pure functions of (id, t)). Things held in hands are CAST's (the recorder, the notebook,
// the magnifier, the broken lever handle once snapped, PIP's volcano, the red marker, the sunglasses): props never float near
// a hand. Built in WORLD coords, one group per place (hidden unless the shot is there):
//   HALL  props_place buildHall: the acts' BENCH (BENCH_AT) + the dog's hoop + the cymbal case, BEAN's music stand, a side table.
//   STUDY props_place buildStudy: the naturalist's DESK (DESK_AT, top DESK_TOP) + its clutter (tall things at the sides).
//   HEAD  props_hq HqProps: the operator's DESK (OPDESK_AT) + the big red FIRE button (FIRE_AT: flip-up cover, squashes on
//         hqAt.press), the ALARM beacon (ALARM_AT: spins + glows on hqAt.alarm), the EYES screen (EYES_AT: the staring hall).
//   CORR  props_place buildCorr: a bench, a bin, backpacks, a WET FLOOR A-frame (pictogram), a science-fair table.
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face.
import * as THREE from "three";
import { SHOTS, HALL, STUDY, HEAD, V3, BENCH_L, DESK_L, OPDESK_L, FIRE_L, ALARM_L, EYES_L, Place } from "./story";
import { HqProps } from "./props_hq";
import { buildHall, buildStudy, buildCorr } from "./props_place";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the acts' bench (base centre on the stage deck) */
export const BENCH_AT: V3 = at(HALL, ...BENCH_L);
/** the naturalist's desk (base centre) */
export const DESK_AT: V3 = at(STUDY, ...DESK_L);
/** the operator's desk (base centre), the FIRE button (its top centre), the alarm beacon, the EYES screen centre */
export const OPDESK_AT: V3 = at(HEAD, ...OPDESK_L);
export const FIRE_AT: V3 = at(HEAD, ...FIRE_L);
export const ALARM_AT: V3 = at(HEAD, ...ALARM_L);
export const EYES_AT: V3 = at(HEAD, ...EYES_L);

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { hall: new THREE.Group(), study: new THREE.Group(), head: new THREE.Group(), corr: new THREE.Group() };
  private hq: HqProps;
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    buildHall(G.hall); buildStudy(G.study); buildCorr(G.corr);
    this.hq = new HqProps({ DESK: OPDESK_AT, FIRE: FIRE_AT, ALARM: ALARM_AT, EYES: EYES_AT }); G.head.add(this.hq.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "head") this.hq.update(id, t, f, cam);
  }
}
