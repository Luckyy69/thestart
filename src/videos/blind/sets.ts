// OWNER: agent a (sets + looks). "Blind Spot": every place's SHELL + dressing:
//   STREET   sets_street.ts  THE SUNNY STORYBOOK STREET (shots 1-4 "street" / "meme", 10 "street" = THE LOOP back to frame 0): cobbles,
//                            pavements, kerbs, the house fronts both sides, the corner SHOP with THE STRIPED AWNING (right), lamp posts,
//                            bollards, window boxes, bunting, a tree, the street receding into the low sun + haze (SHARP), a painted sky.
//   EYE      sets_eye.ts     INSIDE BEAN'S EYE (5 "eye"): the RETINA STADIUM wall (tier ledges for the sensor crowd, the wet pink wall,
//                            branching vessels, the bare PATCH round the plug), THE PUPIL window high behind the cameras (the light cause),
//                            the dark jelly depths, the service LEDGE under the patch.
//   CINEMA   sets_cinema.ts  THE BRAIN CINEMA (6 "house" -> "proj", 7-9 "proj"): the hall (pink brain-fold ceiling, velvet walls, warm
//                            SCONCES), the VERTICAL screen's gilded frame + swagged curtains (the picture is body's), red seat rows, THE BOOTH
//                            in the back wall (window, the projector's port), aisle lights.
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as tall / deja / nostril / weight). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, STREET, EYE, CINEMA, V3, Place } from "./story";
import { StreetShell } from "./sets_street";
import { EyeShell } from "./sets_eye";
import { CinemaShell } from "./sets_cinema";
import { getInputProps } from "remotion";
export { STREETD, EYED, CND, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { street: STREET, eye: EYE, cinema: CINEMA };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private street = new StreetShell(); private eye = new EyeShell(); private cinema = new CinemaShell();
  constructor() { this.root.add(this.street.root, this.eye.root, this.cinema.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    const shells: [Place, { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void }][] = [["street", this.street], ["eye", this.eye], ["cinema", this.cinema]];
    for (const [p, s] of shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
