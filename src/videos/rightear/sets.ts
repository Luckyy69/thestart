// OWNER: agent a (sets + looks). "Right Ear": every place's SHELL + dressing:
//   STREET  sets_street.ts  THE STREET outside the club (shots 1 the hook + the whisper, 4 THE PEAK + FOLLOW = THE LOOP) (LEAD PLACEHOLDER).
//   CLUB    sets_club.ts    THE CLUB (2: the neon dance club: floor, walls, ceiling, neon trim) (LEAD PLACEHOLDER).
//   HEAD    sets_head.ts    THE FRIEND'S HEAD (3: the two brain-half rooms, the partition + THE CROSSING bridge, the right ear window, the eye
//                           windows + the sky outside) (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, STREET, CLUB, HEAD, V3, Place } from "./story";
import { StreetShell } from "./sets_street";
import { ClubShell } from "./sets_club";
import { HeadShell } from "./sets_head";
import { getInputProps } from "remotion";
export { STREETD, CLUBD, HEADD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { street: STREET, club: CLUB, head: HEAD };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["street", new StreetShell()], ["club", new ClubShell()], ["head", new HeadShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera.
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
