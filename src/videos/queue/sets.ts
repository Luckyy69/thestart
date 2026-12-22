// OWNER: agent a (sets + looks). The places: sets_hall (the lines' hall), sets_cine (planetarium), sets_sky (ringed planet, sun, nebula, stars, shuttles: everything that moves with spinAt).
import * as THREE from "three";
import { getInputProps } from "remotion";
import { SHOTS } from "./story";
import { HallShell } from "./sets_hall";
import { CineShell } from "./sets_cine";
import { Sky } from "./sets_sky";
export class Sets {
  root = new THREE.Group(); private sky = new Sky(); private hall = new HallShell(this.sky.space); private cine = new CineShell();
  constructor() { this.root.add(this.hall.root, this.cine.root, this.sky.root); }
  update(id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) {
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (world). Cards follow the STORY camera.
    const dp = (getInputProps() as { dbg?: Record<string, number[]> }).dbg, d = dp ? dp[String(Math.round(f))] : undefined, h = SHOTS[id - 1].place === "hall";
    if (d && d.length >= 7) { cam.position.set(d[0], d[1], d[2]); cam.lookAt(d[3], d[4], d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
    this.hall.root.visible = this.sky.root.visible = h; this.cine.root.visible = !h; if (h) { this.hall.update(f); this.sky.update(f); } else this.cine.update(f);
  }
}
