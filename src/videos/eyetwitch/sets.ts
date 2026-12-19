// OWNER: agent a (sets + looks). "Eyetwitch": THE CAFE's SHELL + dressing (one place, every shot):
//   CAFE  sets_cafe.ts  THE CAFE (1 + 2 golden (frame 0 = THE LOOP), 3 golden -> dusk (394-414), 4 dusk, 5 dusk -> golden (746-766)): the plank
//                       floor, the cream walls + green wainscot + trims, the beamed ceiling, THE BIG WINDOW (the painted golden street + THE SUN
//                       DISC; blue at dusk), THE ROUND WINDOW, THE GLOBE LAMPS (lampsAt), a shelf.
// It lights itself with the world rig (looks.ts). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, CAFE, V3, Place } from "./story";
import { CafeShell } from "./sets_cafe";
import { getInputProps } from "remotion";
export { CAFED, worldSun, rigAt, duskRigAt, inWatermark, inWatermarkOf } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { cafe: CAFE };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["cafe", new CafeShell()]];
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
