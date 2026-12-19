// OWNER: agent a (sets + looks). "Lemon": THE MARKET STREET (one place, every shot):
//   MARKET  sets_market.ts  THE MARKET STREET (1 + 2 golden (frame 0 = THE LOOP), 3 golden -> dusk (361-381), 4 dusk, 5 dusk -> golden
//                           (634-652)): the cobbles, the house fronts + shop awnings + round trees on both sides, the painted far end (a hazy
//                           square + THE SUN DISC; blue at dusk), THE STRING LIGHTS (bulbOn / lightsAt).
// It lights itself with the world rig (looks.ts). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, MARKET, V3, Place } from "./story";
import { MarketShell } from "./sets_market";
import { getInputProps } from "remotion";
export { MARKETD, worldSun, rigAt, duskRigAt, inWatermark, inWatermarkOf } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { market: MARKET };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["market", new MarketShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll?]}}' (local to the shot's place; roll in rad); absent = the
    // story camera. NOTE: cast windows + fx follow the STORY camera, not dbg.
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]);
      if (dbg.length >= 8) cam.rotateZ(dbg[7]);
      cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
