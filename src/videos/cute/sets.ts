// OWNER: agent a (sets + looks). The places: sets_ice (ICE + RIDGE: shots 1, 2, 3, 5, 6, 7), sets_room (shot 4), sets_sky (sun, the big cloud, clouds, far ridges, aurora, stars).
import * as THREE from "three";
import { SHOTS, ICE, RIDGE, ROOM, BEAT, smooth } from "./story";
import { IceShell } from "./sets_ice";
import { RoomShell } from "./sets_room";
import { Sky } from "./sets_sky";
import { getInputProps } from "remotion";
export class Sets {
  root = new THREE.Group(); private ice = new IceShell(); private room = new RoomShell(); private sky: Sky; private cc = new THREE.Color();
  constructor() { this.root.add(this.ice.root, this.room.root); this.sky = new Sky(this.root); }
  update(id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) {
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}', local to the shot's place. Cards follow the STORY camera.
    const dp = (getInputProps() as { dbg?: Record<string, number[]> }).dbg, d = dp ? dp[String(Math.round(f))] : undefined, pl = SHOTS[id - 1].place;
    if (d && d.length >= 7) { const o = pl === "ice" ? ICE : pl === "ridge" ? RIDGE : ROOM; cam.position.set(o[0] + d[0], o[1] + d[1], o[2] + d[2]); cam.lookAt(o[0] + d[3], o[1] + d[4], o[2] + d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
    this.ice.root.visible = pl !== "room"; this.room.root.visible = pl === "room";
    // (230-262: the cloud's cooler light on sky cards + water)
    const c = pl === "ice" && f >= 230 && f < BEAT.cloud1 ? 1 - smooth((f - BEAT.cloud0 - 4) / (BEAT.cloud1 - BEAT.cloud0 - 4)) : 0; this.cc.setRGB(1 - 0.22 * c, 1 - 0.16 * c, 1 - 0.02 * c);
    this.ice.update(f, pl === "ridge", this.cc); this.room.update(f); this.sky.update(f, cam, this.cc);
  }
}
