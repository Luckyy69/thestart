// OWNER: agent a (sets + looks). The places: sets_valley (the ledge), sets_sky (the far valley: mountains, lake, sun, fog), sets_cave (the crystal cave).
import * as THREE from "three";
import { getInputProps } from "remotion";
import { SHOTS, VALLEY, CAVE, fogAt } from "./story";
import { ValleyShell } from "./sets_valley";
import { CaveShell } from "./sets_cave";
import { Sky } from "./sets_sky";
export class Sets {
  root = new THREE.Group(); private valley = new ValleyShell(); private cave = new CaveShell(); private sky: Sky; private a = new THREE.Color(); private b = new THREE.Color();
  constructor() { this.root.add(this.valley.root, this.cave.root); this.sky = new Sky(this.root); }
  update(id: number, _t: number, f: number, cam: THREE.PerspectiveCamera) {
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}', local to the shot's place. Cards follow the STORY camera.
    const dp = (getInputProps() as { dbg?: Record<string, number[]> }).dbg, d = dp ? dp[String(Math.round(f))] : undefined, cave = SHOTS[id - 1].place === "cave";
    if (d && d.length >= 7) { const o = cave ? CAVE : VALLEY; cam.position.set(o[0] + d[0], o[1] + d[1], o[2] + d[2]); cam.lookAt(o[0] + d[3], o[1] + d[4], o[2] + d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
    this.valley.root.visible = !cave; this.cave.root.visible = cave; if (cave) this.cave.update(f); else this.valley.update(f);
    const k = fogAt(f), dusk = f < 246; this.a.setRGB(1, 1, 1).lerp(this.b.set(dusk ? "#b0a4f0" : "#d8d0f8"), k); this.sky.update(f, cam, this.a, this.b.set(dusk ? "#8a78dc" : "#d8c8f8"));
  }
}
