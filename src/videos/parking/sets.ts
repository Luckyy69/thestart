// OWNER: agent a (sets + looks). The places: sets_street (square, canyon, roofs), sets_cinema (screen house, lot), sets_sky (moon, stars, clouds). Light of all windows: cityLight (story cityAt).
import * as THREE from "three";
import { getInputProps } from "remotion";
import { SHOTS } from "./story";
import { StreetShell, cityLight } from "./sets_street";
import { CinemaShell } from "./sets_cinema";
import { Sky } from "./sets_sky";
export class Sets {
  root = new THREE.Group(); private street = new StreetShell(); private cine = new CinemaShell(); private sky: Sky;
  constructor() { this.root.add(this.street.root, this.cine.root); this.sky = new Sky(this.root); }
  update(id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) {
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (world). Cards follow the STORY camera.
    const dp = (getInputProps() as { dbg?: Record<string, number[]> }).dbg, d = dp ? dp[String(Math.round(f))] : undefined, pl = SHOTS[id - 1].place;
    if (d && d.length >= 7) { cam.position.set(d[0], d[1], d[2]); cam.lookAt(d[3], d[4], d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
    this.street.root.visible = pl === "street"; this.cine.root.visible = pl === "cinema"; this.street.update(f, pl === "street"); this.cine.update(f, pl === "cinema"); cityLight(f); this.sky.update(f, cam);
  }
}
