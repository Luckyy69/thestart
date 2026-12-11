// OWNER: agent a (sets + looks). "Mirror Eyes": every place's SHELL + dressing:
//   BATH = HOME  sets_bath.ts   THE BATHROOM (shots 1 hook + the mirror test, 2 the friend, 4 life, 5 THE MEME, 6 follow = THE LOOP) + THE
//                               MIRROR SIDE round the mirror-cams (LEAD PLACEHOLDER).
//   BOOTH        sets_booth.ts  THE BOOTH inside his head (3) (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, BATH, BOOTH, V3, Place } from "./story";
import { BathShell } from "./sets_bath";
import { BoothShell } from "./sets_booth";
import { getInputProps } from "remotion";
export { BATHD, BOOTHD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { bath: BATH, booth: BOOTH };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["bath", new BathShell()], ["booth", new BoothShell()]];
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
