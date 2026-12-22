// OWNER: agent a (sets + looks). The places: sets_hall (the metro hall: shots 1, 2, 4, 6), sets_ride (the three bright halls: 3), sets_test (the test hall: 5).
import * as THREE from "three";
import { SHOTS, METRO, RIDE, TEST } from "./story";
import { HallShell } from "./sets_hall";
import { RideShell } from "./sets_ride";
import { TestShell } from "./sets_test";
import { COLD } from "./sets_fin";
import { getInputProps } from "remotion";
export class Sets {
  root = new THREE.Group(); private hall = new HallShell(); private ride = new RideShell(); private test = new TestShell();
  constructor() { this.root.add(this.hall.root, this.ride.root, this.test.root); }
  update(id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) {
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}', local to the shot's place. Cards follow the STORY camera.
    const dp = (getInputProps() as { dbg?: Record<string, number[]> }).dbg, d = dp ? dp[String(Math.round(f))] : undefined, pl = SHOTS[id - 1].place;
    if (d && d.length >= 7) { const o = pl === "metro" ? METRO : pl === "ride" ? RIDE : TEST; cam.position.set(o[0] + d[0], o[1] + d[1], o[2] + d[2]); cam.lookAt(o[0] + d[3], o[1] + d[4], o[2] + d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
    this.hall.root.visible = pl === "metro"; this.ride.root.visible = pl === "ride"; this.test.root.visible = pl === "test"; if (pl === "metro") this.hall.update(f); else COLD.value = 0; if (pl === "test") this.test.update(f);
  }
}
