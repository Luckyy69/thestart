// OWNER: agent a (sets + looks). "Puppet Fingers": every place's SHELL + dressing:
//   DESK     sets_desk.ts     BEAN's KITCHEN (shots 1-2 "sun", 6 + 10 "lamp", 7 "meme"): floor, walls, THE WINDOW behind-left (the low
//                            sun: a garden / rooftops outside, SHARP), cupboards, a fridge with NO logos, shelves. Props own the table, the
//                            chair, the desk lamp + the table dressing.
//   THEATRE  sets_theatre.ts  THE PUPPET THEATRE inside the forearm (shots 3-5 "stage", 8-9 "spot"): a cosy hall whose walls are warm
//                            pink MUSCLE-FIBRE drapery + two long ivory BONE beams overhead (radius + ulna), the STAGE (deck, proscenium
//                            columns, red velvet curtains swagged HIGH: the bridge stays visible), THE BRIDGE (the puppeteers' catwalk
//                            above + behind the stage, rail at RAIL_Y), THE PALM BALCONY (proscenium right), the house floor + a few
//                            seats. Props own the signs + fly lines, body the lever, the spotlight fixture, the footlights + the strings.
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as tall / deja / nostril / weight). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, DESK, THEATRE, V3, Place } from "./story";
import { DeskShell } from "./sets_desk";
import { TheatreShell } from "./sets_theatre";
import { getInputProps } from "remotion";
export { DESKD, THD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { desk: DESK, theatre: THEATRE };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private desk = new DeskShell(); private theatre = new TheatreShell();
  constructor() { this.root.add(this.desk.root, this.theatre.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    const shells: [Place, { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void }][] = [["desk", this.desk], ["theatre", this.theatre]];
    for (const [p, s] of shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
