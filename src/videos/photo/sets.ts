// OWNER: agent a (sets + looks). The places: sets_fair (the ONE shared backdrop: wet boardwalk, sea, tents, stalls, the Ferris wheel, the lamp garlands), sets_walk (the mirror walk's pavilion
// wall), sets_stage (the vote stage + its curtain), sets_pier (the terrace before the wheel), sets_sky (sun, stars, clouds). The booth place = the backdrop + agent b's booth / counter.
import * as THREE from "three";
import { shotAt, ORIGIN } from "./story";
import { Fair } from "./sets_fair";
import { WalkShell } from "./sets_walk";
import { StageShell } from "./sets_stage";
import { PierShell } from "./sets_pier";
import { Sky } from "./sets_sky";
import { getInputProps } from "remotion";
export class Sets {
  root = new THREE.Group(); private fair = new Fair(this.root); private walk = new WalkShell(this.root); private stage = new StageShell(this.root); private pier = new PierShell(this.root); private sky = new Sky(this.root);
  update(_id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) {
    const pl = shotAt(f).place, o = ORIGIN[pl];
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}', local to the shot's place. Cards follow the STORY camera.
    const dp = (getInputProps() as { dbg?: Record<string, number[]> }).dbg, d = dp ? dp[String(Math.round(f))] : undefined;
    if (d && d.length >= 7) { cam.position.set(o[0] + d[0], o[1] + d[1], o[2] + d[2]); cam.lookAt(o[0] + d[3], o[1] + d[4], o[2] + d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
    this.walk.root.visible = pl === "walk"; this.stage.root.visible = pl === "stage"; this.pier.root.visible = pl === "pier";
    this.fair.update(f, pl); this.walk.update(f, pl === "walk"); this.stage.update(f, pl === "stage"); this.pier.update(f, pl === "pier"); this.sky.update(f, cam);
  }
}
