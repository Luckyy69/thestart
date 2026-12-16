// OWNER: agent a (sets + looks). "Planefood": every place's SHELL + dressing:
//   CABIN sets_cabin.ts  THE CABIN (shots 1 golden = THE LOOP, 3 golden -> shade, 5 shade -> golden): the closed cosy generic airplane cabin:
//                        fuselage panels, carpet, ceiling + bins, THE OVAL WINDOW (bezel, the sky + cloud sea + wing + THE ENGINE + THE SUN
//                        DISC painted IN it: story sunAt / engineAt; THE SHADE sliding down: shadeAt; the bank tilts the view).
//   TRAY  sets_tray.ts   THE FLAVOUR CLUB (2, 4): the giant tray top, its rim, the giant seat back + THE GIANT OVAL WINDOW (shot 4: the engine
//                        glowing), the ceiling, the "FLAVOUR CLUB" banner.
// Each place lights itself with the world rig (looks.ts). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, CABIN, TRAY, V3, Place } from "./story";
import { CabinShell } from "./sets_cabin";
import { TrayShell } from "./sets_tray";
import { getInputProps } from "remotion";
export { CABD, TRAYD, worldSun, rigAt, inWatermark, inWatermarkTray } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { cabin: CABIN, tray: TRAY };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["cabin", new CabinShell()], ["tray", new TrayShell()]];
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
