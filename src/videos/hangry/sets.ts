// OWNER: agent a (sets + looks). "Hangry": every place's SHELL + dressing:
//   CAFE sets_cafe.ts  the low-sun CAFÉ TERRACE (shots 1, 5 pop-art "meme", 6, 9 "dusk"): terrace paving, the café front (door,
//                      window, striped awning, string lights), empty bistro tables + chairs, planters, a cobbled street beyond
//   HQ   sets_hq.ts    BRAIN HQ (shots 2, 3, 4): the room shell (nose / chili sets_hq: the sage neuron-sprig wallpaper, honey
//                      wainscot, dusty boards, the pink brain-fold ceiling), re-dressed as the brain's FUEL ROOM + canteen
//   LAB  sets_lab.ts   the LAB at BLUE DUSK (shots 7, 8: THE TURN): a cosy lab room, the big dusk window, shelves, the one warm lamp
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as nose/yawn/chili). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, CAFE, HQ, LAB, V3, Place } from "./story";
import { CafeShell } from "./sets_cafe";
import { HqShell } from "./sets_hq";
import { LabShell } from "./sets_lab";
import { getInputProps } from "remotion";
export { CAFED, HQD, LABD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { cafe: CAFE, hq: HQ, lab: LAB };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private cafe = new CafeShell(); private hq = new HqShell(); private lab = new LabShell();
  constructor() { this.root.add(this.cafe.root, this.hq.root, this.lab.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    const shells: [Place, { root: THREE.Group; update: (id: number, t: number, f: number) => void }][] = [["cafe", this.cafe], ["hq", this.hq], ["lab", this.lab]];
    for (const [p, s] of shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f); }
  }
}
