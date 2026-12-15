// OWNER: agent a (sets + looks). "Hotel": every place's SHELL + dressing:
//   ROOM   sets_room.ts   THE HOTEL ROOM (shots 1 the hook + the clock, 3 the jolt + THE MEME + FOLLOW = THE LOOP): the closed cosy generic
//                        hotel room: walls + the teal accent wall, carpet, ceiling, THE WINDOW (frame, curtains, the city skyline; the dusk /
//                        night sky + the discs beyond), THE DOOR (the hanger on it is body's) (LEAD PLACEHOLDER: the dreams bedroom shell).
//   BRAIN  sets_brain.ts  THE BRAIN HOUSE (2): the cut-away two-room dollhouse (walls, base, ceilings, the twin-gabled THATCH roof, the
//                        middle doorway, the round window), the knoll, far hills, the starry sky (the desk, beds, lamps, button, meter +
//                        plates are body's / props') (LEAD PLACEHOLDER: rough boxes).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, ROOM, BRAIN, V3, Place } from "./story";
import { RoomShell } from "./sets_room";
import { BrainShell } from "./sets_brain";
import { getInputProps } from "remotion";
export { ROOMD, BRAIND, worldSun, rigAt, inWatermark, inWatermarkBrain } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { room: ROOM, brain: BRAIN };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["room", new RoomShell()], ["brain", new BrainShell()]];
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
