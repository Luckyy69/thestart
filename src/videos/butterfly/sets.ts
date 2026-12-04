// OWNER: agent a (sets + looks). "Gut Texts": every place's SHELL + dressing:
//   BACK   sets_back.ts   BACKSTAGE at a school talent show, golden hour (shots 1, 4, 7 THE PEAK "meme", 11): the wings, the red MAIN
//                         CURTAIN + its gap (parts on backAt.part), the stage + the spotlight beyond, the half-open DOCK DOOR (the low sun)
//   HQ     sets_hq.ts     BRAIN HQ (shot 3): deja's FINAL HQ room, the console corner (body owns the console, the monitor, the RUN! lever)
//   GUT    sets_gut.ts    GUT TOWN (shots 2, 5, 6, 8 THE TURN): the square, the houses, the bell TOWER, the gate, the highway + the fork,
//                         the valley, the sky; the hidden NERVE NETWORK in the streets (glows on gutAt.net)
//   NERVE  sets_nerve.ts  THE SECOND BRAIN (shots 9, 10): the glowing nerve-network city at night
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as deja / shower / hangry). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, BACK, HQ, GUT, NERVE, V3, Place } from "./story";
import { BackShell } from "./sets_back";
import { HqShell } from "./sets_hq";
import { GutShell } from "./sets_gut";
import { NerveShell } from "./sets_nerve";
import { getInputProps } from "remotion";
export { BACKD, HQD, GUTD, NERVED, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { back: BACK, hq: HQ, gut: GUT, nerve: NERVE };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private back = new BackShell(); private hq = new HqShell(); private gut = new GutShell(); private nerve = new NerveShell();
  constructor() { this.root.add(this.back.root, this.hq.root, this.gut.root, this.nerve.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    const shells: [Place, { root: THREE.Group; update: (id: number, t: number, f: number) => void }][] = [["back", this.back], ["hq", this.hq], ["gut", this.gut], ["nerve", this.nerve]];
    for (const [p, s] of shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f); }
  }
}
