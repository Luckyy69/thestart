// OWNER: agent a (sets + looks). "Earworm": every place's SHELL + dressing:
//   HOME   sets_kitchen.ts  THE KITCHEN (shots 1 hook, 3 the turn + the gum, 5 the meme + follow = THE LOOP) (LEAD PLACEHOLDER).
//   HEAD   sets_head.ts     THE JUKEBOX ROOM (2: the round attic under his skull dome) (LEAD PLACEHOLDER).
//   MOUTH  sets_mouth.ts    BACKSTAGE (4: the little theatre inside his mouth: the fixed shell only) (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, HOME, HEAD, MOUTH, V3, Place } from "./story";
import { KitchenShell } from "./sets_kitchen";
import { HeadShell } from "./sets_head";
import { MouthShell } from "./sets_mouth";
import { getInputProps } from "remotion";
export { ROOMD, HEADD, MOUTHD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { home: HOME, head: HEAD, mouth: MOUTH };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["home", new KitchenShell()], ["head", new HeadShell()], ["mouth", new MouthShell()]];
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
