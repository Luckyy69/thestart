// OWNER: agent a (sets + looks). "Dreams": every place's SHELL + dressing:
//   BEDROOM  sets_bedroom.ts  THE BEDROOM (shots 1 the hook + the dawn nope + the count, 3 THE MEME + FOLLOW = THE LOOP): the closed cosy
//                             bedroom: walls, floor + rug, ceiling, THE WINDOW (frame, curtains, far roofs; the sky + discs beyond are world's),
//                             a shelf + a framed picture (LEAD PLACEHOLDER).
//   CINEMA   sets_cinema.ts   THE DREAM CINEMA (2): the closed picture house: walls, ceiling, carpet, THE PROSCENIUM + VELVET CURTAINS round the
//                             screen, the WALL SCONCES (the screen, projector, console, rocker, REC lamp + box are body's; the seats are props')
//                             (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, BEDROOM, CINEMA, V3, Place } from "./story";
import { BedroomShell } from "./sets_bedroom";
import { CinemaShell } from "./sets_cinema";
import { getInputProps } from "remotion";
export { BEDD, CIND, worldSun, rigAt, inWatermark, inWatermarkCinema } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { bedroom: BEDROOM, cinema: CINEMA };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["bedroom", new BedroomShell()], ["cinema", new CinemaShell()]];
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
