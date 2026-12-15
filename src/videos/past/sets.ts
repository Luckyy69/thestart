// OWNER: agent a (sets + looks). "Past": every place's SHELL + dressing:
//   PARK    sets_park.ts    THE PARK (shots 1 the hook + THE FLOWER + THE LIGHT, 4 THE MEME + FOLLOW = THE LOOP): the golden-hour lawn, the shade
//                           tree, far trees + hills + a little town under the low sun (LEAD PLACEHOLDER).
//   STUDIO  sets_studio.ts  THE BRAIN STUDIO (2 THE PICTURE BAY, 3 THE CONTROL CORNER): the closed cosy TV control room: walls, acoustic panels,
//                           ceiling + its light panels, floor + rug, wall shelves of film reels, the wall HATCH's frame, desk-lamp fixtures (the
//                           monitors, the lamp, the clock, the belt, the cans, the dome are body's; the tables / desks / cart are props')
//                           (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, PARK, STUDIO, V3, Place } from "./story";
import { ParkShell } from "./sets_park";
import { StudioShell } from "./sets_studio";
import { getInputProps } from "remotion";
export { PARKD, STUDIOD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { park: PARK, studio: STUDIO };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["park", new ParkShell()], ["studio", new StudioShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll?]}}' (local to the shot's place; roll in rad); absent = the
    // story camera. NOTE: cast windows + fx follow the STORY camera, not dbg.
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]);
      if (dbg.length >= 8) cam.rotateZ(dbg[7]);
      cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
