// OWNER: agent a (sets + looks). "Blink Blackout": every place's SHELL + dressing:
//   PROM   sets_prom.ts   THE PROMENADE (shots 1 the hook + the blinks, 2 THE DAY CLOCK, 4 FOLLOW = THE LOOP) (LEAD PLACEHOLDER).
//   EDIT   sets_edit.ts   THE EDITING ROOM (3: the cinema-style cutting room inside his skull + the sky out of his eye windows) (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, PROM, EDIT, V3, Place } from "./story";
import { PromShell } from "./sets_prom";
import { EditShell } from "./sets_edit";
import { getInputProps } from "remotion";
export { PROMD, EDITD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { prom: PROM, edit: EDIT };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["prom", new PromShell()], ["edit", new EditShell()]];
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
