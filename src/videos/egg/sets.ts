// OWNER: agent a (sets + looks). The places: sets_farm (the whole outdoors: shots 1, 2, 4, 5), sets_hill (shot 4's stage), sets_school (3), sets_sky (sun, moon, stars, clouds).
import * as THREE from "three";
import { SHOTS, FARM, HILL, SCHOOL, BEAT, k1 } from "./story";
import { FarmShell } from "./sets_farm";
import { HillShell } from "./sets_hill";
import { SchoolShell } from "./sets_school";
import { Sky } from "./sets_sky";
import { getInputProps } from "remotion";
export class Sets {
  root = new THREE.Group(); private farm = new FarmShell(); private hill = new HillShell(); private school = new SchoolShell(); private sky: Sky; private cc = new THREE.Color();
  constructor() { this.root.add(this.farm.root, this.hill.root, this.school.root); this.sky = new Sky(this.root); }
  update(id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) {
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}', local to the shot's place. Cards follow the STORY camera.
    const dp = (getInputProps() as { dbg?: Record<string, number[]> }).dbg, d = dp ? dp[String(Math.round(f))] : undefined, pl = SHOTS[id - 1].place;
    if (d && d.length >= 7) { const o = pl === "farm" ? FARM : pl === "hill" ? HILL : SCHOOL; cam.position.set(o[0] + d[0], o[1] + d[1], o[2] + d[2]); cam.lookAt(o[0] + d[3], o[1] + d[4], o[2] + d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
    this.farm.root.visible = this.hill.root.visible = pl !== "school"; this.school.root.visible = pl === "school";
    this.farm.update(f); this.farm.barn.visible = !(f >= 341 && f < 374);   // (THE TURN: the low sun stands where the barn would be: a cheat across the hard cut)
    const h = pl === "farm" ? k1(f, [[BEAT.drain, 0], [308, 1], [346, 1], [363, 0]]) * (f < 374 ? 1 : 0) : 0, du = f >= 346 && f < 374 ? k1(f, [[346, 0], [363, 1]]) : 0;
    this.cc.setRGB(1 - 0.08 * h - 0.15 * du, 1 - 0.06 * h - 0.5 * du, 1 + 0.12 * h - 0.3 * du); this.sky.update(f, cam, this.cc);
  }
}
