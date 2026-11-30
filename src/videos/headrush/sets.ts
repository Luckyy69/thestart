// OWNER: agent a (sets + looks). "Blood Falls Down": every place's SHELL + dressing:
//   ROOM  sets_room.ts   the golden-hour / dusk LIVING ROOM (asleep's finished set + the snack gags)  (shots 1, 3, 6)
//   BODY  sets_body.ts   the tower shell: LEG POOL hall, HEART pump-house, the NECK club (shots 2, 4)
//         sets_hq.ts     BRAIN HQ: the senses switchboard, the EYES plug / battery / EYES screen
//   SKY   sets_sky.ts    the cloud sea (shot 5)
// Each place lights itself with its OWN shader rig (sets_kit imat; sets_trig for the tower). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, BODY, SKY, ROOM, V3, EYES_W, EYES_H } from "./story";
import { LivingRoom } from "./sets_room";
import { BodyShell } from "./sets_body";
import { HqShell, EYES_AT as EA, PLUG_AT as PA, BATT_AT as BA } from "./sets_hq";
import { SkyShell } from "./sets_sky";
import { getInputProps } from "remotion";
export { ROOMD, SOFA, RUG, type Win, WINDOWS, BLINDS, LAMP_AT, TV_STAND_AT, BODYD, NECKD, HQD, SKYD } from "./sets_layout";

// ---------------- CONTRACTS (BRAIN HQ, owned here) ----------------
/** the EYES screen (centre == BODY + story EYES_L, EYES_W x EYES_H, facing +z: portal 2 out face; shows what BEAN sees:
 *  the living room / his game -> grey + sparkly on bodyAt.grey -> snow -> back on with neckAt.relit -> the sky + jet HUD at
 *  portal 2), the jack panel's EYES plug (== BODY + story PLUG_L; out on bodyAt.plug), the BATTERY gauge (== BODY + story
 *  BATT_L; level bodyAt.batt) */
export const EYES_AT: V3 = EA;
export const EYES_SIZE: [number, number] = [EYES_W, EYES_H];
export const PLUG_AT: V3 = PA;
export const BATT_AT: V3 = BA;


// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private room = new LivingRoom();
  private body = new BodyShell();
  private hq = new HqShell();
  private sky = new SkyShell();
  constructor() {
    this.root.add(this.room.root, this.body.root, this.hq.root, this.sky.root);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o: V3 = place === "body" ? BODY : place === "sky" ? SKY : ROOM;
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.room.root.visible = place === "room";
    this.body.root.visible = place === "body";
    this.hq.root.visible = place === "body" && cam.position.y > 8.5;
    this.sky.root.visible = place === "sky";
    if (this.room.root.visible) this.room.update(id, t, f);
    if (this.body.root.visible) this.body.update(id, t, f, cam);
    if (this.hq.root.visible) this.hq.update(id, t, f);
    if (this.sky.root.visible) this.sky.update(id, t);
  }
}
