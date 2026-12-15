// OWNER: agent a (sets + looks). "Upside Down": every place's SHELL + dressing:
//   PARK   sets_park.ts   THE PARK (shots 1 the hook (FLIPPED), 4 FOLLOW (upright -> flipped again) = THE LOOP): the golden-hour lawn, the
//                         shade tree, far trees + hills + a little town under the low sun (LEAD PLACEHOLDER).
//   EYE    sets_eye.ts    THE EYE CINEMA (2: the cosy camera-obscura cinema: floor, velvet walls + curtains, ceiling, THE LENS WINDOW's ring +
//                         glass (the park view through it), the screen WALL + proscenium (the screen + picture are body's)) (LEAD PLACEHOLDER).
//   STUDY  sets_study.ts  THE STUDY (3: the 1890s study: floor, wallpaper + panels, ceiling, the bookshelves, the window + its dusk view)
//                         (LEAD PLACEHOLDER).
// THE ROLL: sets NEVER counter-rotate: the place is what appears upside down (flipAt rolls the camera). Build every place so it reads well
// BOTH ways up in its shots (the park + the study ceiling are seen as "the floor" while flipped).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, PARK, EYE, STUDY, V3, Place } from "./story";
import { ParkShell } from "./sets_park";
import { EyeShell } from "./sets_eye";
import { StudyShell } from "./sets_study";
import { getInputProps } from "remotion";
export { PARKD, EYED, STUDYD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { park: PARK, eye: EYE, study: STUDY };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["park", new ParkShell()], ["eye", new EyeShell()], ["study", new StudyShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll?]}}' (local to the shot's place; roll in rad, e.g. 3.1416
    // to see a flipped frame); absent = the story camera. NOTE: flipPt / flipAxis follow the STORY camera, not dbg.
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
