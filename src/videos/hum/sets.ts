// OWNER: agent a (sets + looks). "Nose Hum": every place's SHELL + dressing:
//   HOME   sets_home.ts   THE SUNNY ROOFTOP BALCONY (shots 1-3 "sun", 8 "meme", 9 "sun" = THE LOOP back to frame 0): the wooden deck, the
//                         rail + flower boxes, the LAUNDRY LINE (posts, line, a towel + socks + pegs: the peg itself is props'), the town's
//                         roofs + chimneys falling away into the low sun + haze (SHARP), a painted sky, the neighbour's balcony.
//   HEAD   sets_head.ts   THE HEAD HOUSE (4 "head", 5 "head" -> "onair" 542-554 (THE TURN), 6-7 "onair"): BEAN's head as a cut-away doll's
//                         house in profile: the rooms, stairs, corridors, the nose tower + the NOSE STUDIO, the eye window, the bridge
//                         SHUTTERS (animated: the turn's light cause), the cap roof, a warm hazy sky around it.
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as tall / deja / nostril / weight). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, HOME, HEAD, V3, Place } from "./story";
import { HomeShell } from "./sets_home";
import { HeadShell } from "./sets_head";
import { getInputProps } from "remotion";
export { HOMED, HEADD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { home: HOME, head: HEAD };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private home = new HomeShell(); private head = new HeadShell();
  constructor() { this.root.add(this.home.root, this.head.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    const shells: [Place, { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void }][] = [["home", this.home], ["head", this.head]];
    for (const [p, s] of shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
