// OWNER: agent a (sets + looks). "Trapdoor Throat": every place's SHELL + dressing:
//   HOME     sets_home.ts     THE PICNIC (shots 1-2 "sun", 7 "sun" = THE LOOP back to frame 0): a meadow hilltop in the low golden sun, the
//                             checked blanket, the picnic TABLE (+ jug, sandwiches), the basket, the far valley + hills into the haze (SHARP).
//   THROAT   sets_throat.ts   THE TRAPDOOR THROAT (3 "throat"): BEAN's head + neck as a cut-away in profile: the nose tunnel, the mouth +
//                             tongue slide, the crossing hall, the AIR pipe (front) + the FOOD pipe (back) with their painted signs.
//   NURSERY  sets_nursery.ts  THE NURSERY (4 "dusk" -> "nursery" 572-586 (THE TURN), 6 "meme"): the window + THE CURTAINS (animated: the
//                             turn's light cause), the crib, the mobile, wallpaper, rug, toys.
//   BABY     sets_baby.ts     THE BABY THROAT (5 "baby"): baby BEAN's chubby cut-away head + neck, the river-valley throat floor, the nose
//                             tunnel, the food pipe + windpipe (the rock, the milk river + the teat are body's).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, HOME, THROAT, NURSERY, BABY, V3, Place } from "./story";
import { HomeShell } from "./sets_home";
import { ThroatShell } from "./sets_throat";
import { NurseryShell } from "./sets_nursery";
import { BabyShell } from "./sets_baby";
import { getInputProps } from "remotion";
export { HOMED, THROATD, NURSERYD, BABYD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { home: HOME, throat: THROAT, nursery: NURSERY, baby: BABY };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["home", new HomeShell()], ["throat", new ThroatShell()], ["nursery", new NurseryShell()], ["baby", new BabyShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
