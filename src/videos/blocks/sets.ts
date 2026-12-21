// OWNER: agent a (sets + looks). The places: sets_town (shots 1, 2, 6), sets_lab (3, 4), sets_dream (1, 4, 5), sets_sky (the sun disc).
import * as THREE from "three";
import { SHOTS, SLEEP, LAB, TOWN } from "./story";
import { TownShell } from "./sets_town";
import { LabShell } from "./sets_lab";
import { DreamShell } from "./sets_dream";
import { SunDisc } from "./sets_sky";
import { getInputProps } from "remotion";
export class Sets {
  root = new THREE.Group();
  private town = new TownShell(); private lab = new LabShell(); private dream = new DreamShell(); private sun: SunDisc;
  constructor() { this.root.add(this.town.root, this.lab.root, this.dream.root); this.sun = new SunDisc(this.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}', local to the shot's place. Cards follow the STORY camera.
    const dp = (getInputProps() as { dbg?: Record<string, number[]> }).dbg, d = dp ? dp[String(Math.round(f))] : undefined;
    if (d && d.length >= 7) { const o = SHOTS[id - 1].place === "town" ? TOWN : SHOTS[id - 1].place === "lab" ? LAB : SLEEP; cam.position.set(o[0] + d[0], o[1] + d[1], o[2] + d[2]); cam.lookAt(o[0] + d[3], o[1] + d[4], o[2] + d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
    this.town.root.visible = id === 1 || id === 2 || id === 6;
    if (this.town.root.visible) this.town.update(id, t);
    this.lab.update(id, t); this.dream.update(id, t); this.sun.update(id, t, cam);
  }
}
