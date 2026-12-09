// OWNER: agent a (sets + looks). "Two Noses": every place's SHELL + dressing:
//   HOME   sets_garden.ts  THE BACK GARDEN (shots 1 hook "gold", 2 try "gold", 5 know-it "dusk", 8 follow "gold" = THE LOOP back to frame
//                          0): INHERITED from the ruler FINAL (the lawn, the hedge, the deckchair, the far round hill, trees, flower beds,
//                          the sky). Adapt: the hook spot only (the workbench + fence spots are out of every camera), the INSERT backgrounds
//                          (C2cross / C2rub: calm hedge top + sky, sharp), the dusk look for shot 5 (a warm afterglow band, fireflies).
//   HQ     sets_hq.ts      BRAIN HQ (3 + 7 "hq"): the cosy MAP ROOM inside BEAN's head.
//   STOA   sets_stoa.ts    THE STOA (4 "stoa" -> "torch" 704-736: THE SUN DROPS BETWEEN THE COLUMNS behind the far ridge = the turn's visible
//                          cause; the torch bracket; the sea, cypresses, the far ridge).
//   BOOTH  sets_booth.ts   THE PHOTO BOOTH (6 "meme"): the plain backdrop that fills the frame.
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, HOME, HQ, STOA, BOOTH, V3, Place } from "./story";
import { GardenShell } from "./sets_garden";
import { HqShell } from "./sets_hq";
import { StoaShell } from "./sets_stoa";
import { BoothShell } from "./sets_booth";
import { getInputProps } from "remotion";
export { GARDEND, HQD, STOAD, BOOTHD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { home: HOME, hq: HQ, stoa: STOA, booth: BOOTH };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["home", new GardenShell()], ["hq", new HqShell()], ["stoa", new StoaShell()], ["booth", new BoothShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
