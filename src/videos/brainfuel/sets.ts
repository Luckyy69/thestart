// OWNER: agent a (sets + looks). "Brainfuel": every place's SHELL + dressing:
//   LIVING sets_room.ts   THE LIVING ROOM (shots 1 the hook / pie / tag / THE TURN, 3 the scroll + THE MEME + FOLLOW = THE LOOP): the closed
//                         cosy generic living room: walls (cream + a sage accent wall behind the sofa), a honey wood floor + a round rug,
//                         ceiling, THE BIG WINDOW (frame, sill, curtains, the golden sky + far rooftops; THE SUN DISC painted IN it, sinking
//                         below the sill at THE TURN 284-312 (story sunAt) and rising back 752-772), skirting, a framed print (no text), a
//                         plant (BUILT: sets_room + sets_entex).
//   CTRL   sets_ctrl.ts   THE CONTROL ROOM (2): Brainy's cosy ROUND cockpit: the curved wall, floor, ceiling, brass trim, THE BIG ROUND
//                         WINDOW (its view: a warm painted sunset of soft clouds, per the brief), the ring of round WALL BULBS (no strings)
//                         (the console, dial, meter, monitors + ON sign are body's / props') (BUILT: sets_ctrl + sets_entex).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, LIVING, CTRL, V3, Place } from "./story";
import { RoomShell } from "./sets_room";
import { CtrlShell } from "./sets_ctrl";
import { getInputProps } from "remotion";
export { LIVD, CTRLD, worldSun, rigAt, inWatermark, inWatermarkCtrl } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { living: LIVING, ctrl: CTRL };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["living", new RoomShell()], ["ctrl", new CtrlShell()]];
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
