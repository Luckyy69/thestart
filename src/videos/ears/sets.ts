// OWNER: agent a (sets + looks). "Ears": every place's SHELL + dressing:
//   BATH   sets_bath.ts   THE BATHROOM (shots 1 the hook / photos / brow / cake + THE PUSH, 4 THE LOOP's tail): the closed cosy bathroom at
//                         golden hour: tiles + cream wall, THE MIRROR's frame + glass + THE MIRRORED HALF-ROOM (where cast's REFLECTION stands),
//                         THE LITTLE WINDOW (golden sky, far rooftops, THE SUN DISC painted low in the pane).
//   CLINIC sets_clinic.ts THE CLINIC (2): the closed cosy doctor's room (teal walls, cream floor + rug, THE EAR POSTER, a small evening window).
//   PORCH  sets_porch.ts  THE PORCH (3): deck + steps, the sky-blue house wall + eave, the garden, far hills, THE APPLE TREE + its branch (THE
//                         YEARS FLY BY: racing clouds + the hills' colour turn; the breeze sways the leaves).
// Each place lights itself (world lights). Layout + contracts: sets_layout.ts. New files: sets_ea*.
import * as THREE from "three";
import { SHOTS, BATH, CLINIC, PORCH, V3, Place } from "./story";
import { BathShell } from "./sets_bath";
import { ClinicShell } from "./sets_clinic";
import { PorchShell } from "./sets_porch";
import { getInputProps } from "remotion";
export { BAD, CLD, POD, worldSun } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { bath: BATH, clinic: CLINIC, porch: PORCH };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["bath", new BathShell()], ["clinic", new ClinicShell()], ["porch", new PorchShell()]];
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
