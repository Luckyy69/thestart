// OWNER: agent a (sets + looks). "Breathe It Out": every place's SHELL + dressing:
//   BED  sets_bed.ts  BEAN's BEDROOM (shots 1-7, 10 THE PEAK): floor + rug, walls, THE WINDOW over the bed (the sky outside: the moon at
//                     night (it ARCS across in the time-lapse: sleepAt.moonU), a dawn sky, the low morning sun), ceiling. Props own the
//                     bed, the curtains, the bedside table + lamp + alarm clock; body owns the scale + the jar.
//   LAB  sets_lab.ts  THE FAT LAB inside BEAN (shots 8, 9): nostril's NOSE HQ shell re-dressed (warm pink plaster, honey wainscot, brass
//                     trim, soft vaults) + THE WINDPIPE: a big clear ribbed pink tube rising through the ceiling at the back right,
//                     the morning sun pouring DOWN it (props own the lab table + dressing, body the machines + boards).
//   GYM  sets_gym.ts  A GENERIC GYM (shot 11): sprung wooden floor, painted block walls, TALL WINDOWS in the left wall (the low sun),
//                     rubber mats, a mirror-free back wall for the sign (props own the sign + banner + dressing, body the treadmill).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as tall / deja / nostril). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, BED, LAB, GYM, V3, Place } from "./story";
import { BedShell } from "./sets_bed";
import { LabShell } from "./sets_lab";
import { GymShell } from "./sets_gym";
import { getInputProps } from "remotion";
export { BEDD, LABD, GYMD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { bed: BED, lab: LAB, gym: GYM };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private bed = new BedShell(); private lab = new LabShell(); private gym = new GymShell();
  constructor() { this.root.add(this.bed.root, this.lab.root, this.gym.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    const shells: [Place, { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void }][] = [["bed", this.bed], ["lab", this.lab], ["gym", this.gym]];
    for (const [p, s] of shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
