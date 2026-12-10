// OWNER: agent a (sets + looks). "Floating Arm": every place's SHELL + dressing:
//   HOME     sets_hall.ts     THE HALLWAY (shots 1 hook + the doorway push, 3 the hold + the release + the float, 5 the bench + THE TURN, 7
//                            follow = THE LOOP back to frame 0) (LEAD PLACEHOLDER).
//   BRAIN    sets_brain.ts    THE CONTROL ROOM + THE SHOULDER BAY inside his head (2, 4) (LEAD PLACEHOLDER).
//   AUCTION  sets_auction.ts  THE AUCTION ROOM (6, THE MEME) (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, HOME, BRAIN, AUCTION, V3, Place } from "./story";
import { HallShell } from "./sets_hall";
import { BrainShell } from "./sets_brain";
import { AuctionShell } from "./sets_auction";
import { getInputProps } from "remotion";
export { HALLD, BRAIND, AUCD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { home: HOME, brain: BRAIN, auction: AUCTION };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["home", new HallShell()], ["brain", new BrainShell()], ["auction", new AuctionShell()]];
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
