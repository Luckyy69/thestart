// OWNER: agent a (sets + looks). "Name Gone": every place's SHELL + dressing:
//   YARD   sets_yard.ts     THE PARTY (shots 1 hook + "hi, I'm Sam", 3 the meme + say it back, 5 nice to meet you + follow = THE LOOP) (LEAD PLACEHOLDER).
//   HEAD   sets_brain.ts    THE REHEARSAL ROOM (2 + 4: the backstage dressing room inside his skull) (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, YARD, HEAD, V3, Place } from "./story";
import { YardShell } from "./sets_yard";
import { BrainShell } from "./sets_brain";
import { getInputProps } from "remotion";
export { YARDD, HEADD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { yard: YARD, head: HEAD };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["yard", new YardShell()], ["head", new BrainShell()]];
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
