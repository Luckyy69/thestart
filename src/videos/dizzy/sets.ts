// OWNER: agent a (sets + looks). "The Room Keeps Spinning": every place's SHELL + dressing:
//   ROOM  sets_room.ts   the golden-hour / peak / dusk LIVING ROOM (asleep's finished set, via headrush)  (shots 1, 3, 6)
//   EAR   sets_ear.ts    the INNER-EAR CAVERN shell (the bony labyrinth round interior's canals)       (shot 2)
//         sets_hq.ts     BRAIN HQ (headrush's switchboard room, the floor above the cavern)           (shots 2, 5)
//   STAGE sets_stage.ts  the BALLET STAGE (theatre shell)                                            (shot 4)
// Each place lights itself with its OWN shader rig (sets_kit imat; sets_trig). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, ROOM, EAR, STAGE, V3 } from "./story";
import { LivingRoom } from "./sets_room";
import { EarShell } from "./sets_ear";
import { HqShell } from "./sets_hq";
import { StageShell } from "./sets_stage";
import { getInputProps } from "remotion";
export { ROOMD, SOFA, RUG, type Win, WINDOWS, BLINDS, LAMP_AT, TV_STAND_AT, EARD, HQD, STAGED } from "./sets_layout";

// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private room = new LivingRoom();
  private ear = new EarShell();
  private hq = new HqShell();
  private stage = new StageShell();
  constructor() {
    this.root.add(this.room.root, this.ear.root, this.hq.root, this.stage.root);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o: V3 = place === "ear" ? EAR : place === "stage" ? STAGE : ROOM;
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.room.root.visible = place === "room";
    this.ear.root.visible = place === "ear";    // (one place, one tower: both floors stay up so the nerve RIDEs never see a pop)
    this.hq.root.visible = place === "ear";
    this.stage.root.visible = place === "stage";
    if (this.room.root.visible) this.room.update(id, t, f);
    if (this.ear.root.visible) this.ear.update(id, t, f);
    if (this.hq.root.visible) this.hq.update(id, t, f);
    if (this.stage.root.visible) this.stage.update(id, t, f);
  }
}
