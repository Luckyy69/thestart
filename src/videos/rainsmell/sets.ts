// OWNER: agent a (sets + looks). "Rainsmell": THE HILLSIDE VEGETABLE GARDEN (one place, every shot):
//   GARDEN  sets_garden.ts  THE ALLOTMENT (1 + 2 golden (frame 0 = THE LOOP), 3 golden -> rain (272-292), 4 rain -> golden (768-792)): the
//                           dusty soil, the rounded raised beds of wooden planks (the crops in them are props'), the round-roofed shed, the
//                           round greenhouse dome, the hillside + the rolling hills + the village far below, THE SUN DISC low in the west,
//                           THE STORM BANK (rolls in 100-140, swallows the sun 270-284, parts 766-792), THE RAIN (round drops, splash rings,
//                           the first drops + their dust puffs 276-300, the damp soil), the breeze dust puffs.
// It lights itself with the world rig (looks.ts). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, GARDEN, V3, Place } from "./story";
import { GardenShell } from "./sets_garden";
import { getInputProps } from "remotion";
export { GARDEND, worldSun, rigAt, duskRigAt, inWatermark, inWatermarkOf } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { garden: GARDEN };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["garden", new GardenShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll?]}}' (local to the shot's place; roll in rad); absent = the
    // story camera. NOTE: cast windows + fx follow the STORY camera, not dbg.
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]);
      if (dbg.length >= 8) cam.rotateZ(dbg[7]);
      cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
