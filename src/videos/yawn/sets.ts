// OWNER: agent a (sets + looks). "Catch This Yawn": every place's SHELL + dressing:
//   BUS   sets_bus.ts    the golden-hour CITY BUS interior + the scrolling street outside + the BUS STOP (shots 1, 3)
//   HEAD  sets_mouth.ts  the MOUTH GARAGE shell (cheeks, palate ceiling, teeth wall frame, the outside view through the
//                        mouth) + the SKULL BAND between it and HQ                                    (shot 2)
//         sets_hq.ts     BRAIN HQ (dizzy's switchboard room, re-dressed: overheated -> cooled)       (shot 2)
//   ROOM  sets_room.ts   the LIVING ROOM (asleep/dizzy's finished set) at DUSK + the porch outside the window (shot 4)
// Each place lights itself with its OWN shader rig (sets_kit imat; sets_trig). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, ROOM, BUS, HEAD, V3 } from "./story";
import { LivingRoom } from "./sets_room";
import { BusShell } from "./sets_bus";
import { MouthShell } from "./sets_mouth";
import { HqShell } from "./sets_hq";
import { getInputProps } from "remotion";
export { ROOMD, SOFA, RUG, type Win, WINDOWS, BLINDS, LAMP_AT, TV_STAND_AT, BUSD, MOUTHD, HQD, worldSun, rigAt } from "./sets_layout";

// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private room = new LivingRoom();
  private bus = new BusShell();
  private mouth = new MouthShell();
  private hq = new HqShell();
  constructor() {
    this.root.add(this.room.root, this.bus.root, this.mouth.root, this.hq.root);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o: V3 = place === "head" ? HEAD : place === "bus" ? BUS : ROOM;
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.room.root.visible = place === "room";
    this.bus.root.visible = place === "bus";
    // the head is ONE continuous place (the rides pass from HQ through the skull band into the mouth): both always on in shot 2
    this.mouth.root.visible = place === "head";
    this.hq.root.visible = place === "head";
    if (this.room.root.visible) this.room.update(id, t, f);
    if (this.bus.root.visible) this.bus.update(id, t, f);
    if (this.mouth.root.visible) this.mouth.update(id, t, f);
    if (this.hq.root.visible) this.hq.update(id, t, f);
  }
}
