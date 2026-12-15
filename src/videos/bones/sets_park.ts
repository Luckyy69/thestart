// OWNER: agent a (sets). THE PARK (local to PARK; shots 1 + 4, look "golden" = THE LOOP). LEAD PLACEHOLDER (boxes).
// BUILD (contract: sets_layout PARKD; story BEAN_L, BEAN_HEAD, BUDDY_L / BUDDY_HEAD + PLANTER_* (props' planter: keep clear), PUFF_C / PUFF_R
// + FOLLOW_C / FOLLOW_W / FOLLOW_H (keep their sky clear), TREE_C, ROCK_PLINTH_C / BRICK_PLINTH_C / PLINTH_* (body's exhibit), PARK_SUN_*).
// References (READ-ONLY, copy under your own prefix sets_bn*): the golden-hour park of "Upside Down" (src/videos/upside sets_park + sets_udtex:
// the closest model, a finished golden-hour park with a tree, far town + hills) and "Stomach Eats Itself" (src/videos/stomach sets_park +
// sets_smtex), the blink / chills sets (haze, the watermark guard), sets_kit / sets_paint / sets_tex (the painted kit).
//   - A GOLDEN-HOUR PARK LAWN (painted, ink-lined, saturated) that reaches a horizon: lush grass (soft AO, clover + daisy dots, long sun
//     shadows), THE SHADE TREE screen-left behind BEAN + the buddy (TREE_C), far trees + bushes, soft far hills + a little far town (warm roofs,
//     NO text), a peach-to-lilac sky with a few soft clouds; THE LOW SUN (PARK_SUN_BEARING / EL: world draws THE SUN DISC, low SCREEN-RIGHT in
//     C1hook, beside them in C4meme).
//   - C1hook (frame 0 + THE LOOP): BEAN full figure, THE BONE BUDDY chest-up above its planter screen-left, the "?" puff screen-right: a calm
//     sky band behind the hook letters (top 12-31 %), no dark mass behind any face, the watermark corner plain sky.
//   - C1plinth (100-136): THE EXHIBIT (two plinths, body's) on a calm patch of lawn with plain far hills behind (the "DEAD ROCK" plate + the
//     brick read cleanly): a few daisies, nothing busy.
//   - C4duo / C4meme (492-632): BEAN + the buddy waist-up, the FOLLOW board screen-left above the buddy, THE SUN DISC low beside them.
//   - Keep clear: BEAN, the buddy + planter, the puff, the FOLLOW board, the exhibit, the watermark corner (sets_layout inWatermark).
import * as THREE from "three";
import { PARK, BN_PAL } from "./story";
import { PARKD } from "./sets_layout";
import { phBox } from "./sets_ph";

export class ParkShell {
  root = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...PARK); this.root.add(g);
    const H = PARKD;
    phBox(g, BN_PAL.grass, 0, -0.05, -2, 24, 0.1, 16);                                                       // the lawn
    phBox(g, BN_PAL.hill, 0, -2.5, -16, 60, 4, 10);                                                          // the lawn falling away
    phBox(g, BN_PAL.valley, 0, -6, -60, 200, 4, 60);                                                         // the far valley
    for (let i = 0; i < 5; i++) phBox(g, BN_PAL.farHill, -40 + i * 22, -2 + (i % 2) * 3, -120, 30, 12, 6);    // far hills
    phBox(g, BN_PAL.trunk, H.tree[0], 1.1, H.tree[2], 0.35, 2.2, 0.35);                                      // the tree trunk
    phBox(g, BN_PAL.tree, H.tree[0], 2.8, H.tree[2], 2.4, 1.8, 2.0);                                         // the canopy
    g.traverse((o) => { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; });
  }
  update(_id: number, _t: number, _f: number, _cam?: THREE.Camera) { /* agent a: loop-safe idles only (cyc()) */ }
}
