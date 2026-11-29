// OWNER: sets agent. "Secret Tunnel": the airliner CABIN at golden hour (shots 1, 3, 6; sets_cabin.ts) and the
// candle-lit 1704 BOLOGNA anatomy room at dusk (shot 5; sets_bol.ts). Layout: story.ts header. PLANE = (0,0,0),
// BOLOGNA = (2000,0,0). The contract positions live in sets_layout.ts (no import cycle) and are re-exported here:
// cast.ts, props.ts, fx.ts, lightfx.ts and the cameras import them from "./sets".
// Each place lights itself with its OWN shader rig (sets_kit.ts imat, technique knuckle/sets.ts): the frozen world sun of
// the shot (looks.ts sunAz / sunEl, the same formula as world.shotSun) reaches a surface only through a window aperture
// (analytic, per pixel: the cabin's OVAL windows minus their blinds; the round oculus), and the set reads the world
// shadow map inside those patches (cards + seats cast long shadows); the rest sits in a blue sky ambient + warm points.
// Rigs per look (cabin / peak / dusk; bologna / reveal), blended through LOOK_RAMPS exactly like world.lookAt.
// Textures: sets_tex.ts. Cut-out planes (book spines, the skeleton, the sticker) live on NOINK (painted outlines).
import * as THREE from "three";
import { SHOTS, PLANE, BOLOGNA, V3 } from "./story";
import { Cabin } from "./sets_cabin";
import { Bologna } from "./sets_bol";
export { CABIN, ROW_Z, SEAT_X, SEAT, type Win, WINDOWS, ROOM_B, BACK_Z, OCULUS_AT, OCULUS_R, STOOL_AT, STAND_AT, CANDLES } from "./sets_layout";

// ============================================================================ Sets (world calls update(id, t, f, cam))
const DEBUG_CAM = false as boolean; // sets-only framing check (OFF for the real render)
/** per shot: [px, py, pz, lx, ly, lz, fov] (local to the shot's place) */
const DEBUG_VIEW: Record<number, number[]> = { 1: [-0.55, 1.2, -0.45, -1.5, 1.05, -1.48, 50], 5: [0.2, 1.7, 2.6, 0.0, 1.6, -2.9, 62], 6: [-0.2, 1.4, 2.2, -0.9, 1.0, -1.0, 62] };
export class Sets {
  root = new THREE.Group();
  private cabin = new Cabin();
  private bologna = new Bologna();
  constructor() { this.root.add(this.cabin.root, this.bologna.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    if (DEBUG_CAM && DEBUG_VIEW[id]) {
      const o: V3 = place === "bologna" ? BOLOGNA : PLANE, d = DEBUG_VIEW[id];
      cam.position.set(o[0] + d[0], o[1] + d[1], o[2] + d[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + d[3], o[1] + d[4], o[2] + d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.cabin.root.visible = place === "plane";
    this.bologna.root.visible = place === "bologna";
    if (this.cabin.root.visible) this.cabin.update(id, t, f);
    if (this.bologna.root.visible) this.bologna.update(id, t, f);
  }
}
