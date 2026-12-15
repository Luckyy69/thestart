// OWNER: agent a (sets). THE PARK (local to PARK; shots 1 + 4, look "golden" = THE LOOP). LEAD PLACEHOLDER (boxes).
// BUILD (contract: sets_layout PARKD; story BEAN_L, BEAN_HEAD, TUFT_R, TREE_C, PUFF_C / PUFF_R (keep its sky clear), PARK_SUN_*).
// References (READ-ONLY, copy under your own prefix sets_ud*): the golden-hour park of "Stomach Eats Itself" (src/videos/stomach sets_park +
// sets_smtex: the closest model, a finished golden-hour hilltop park with far town + hills), src/videos/rightear (golden hour), the blink /
// chills sets (haze, the watermark guard), sets_kit / sets_paint / sets_tex (the painted kit).
//   - A GOLDEN-HOUR PARK LAWN (painted, ink-lined, saturated) that reaches a horizon: lush grass (soft AO, clover + daisy dots, long sun
//     shadows), THE SHADE TREE screen-left (TREE_C), far trees + bushes, soft far hills + a little far town (warm roofs, NO text), a peach-to-
//     lilac sky with a few soft clouds; THE LOW SUN (PARK_SUN_BEARING / EL: world draws THE SUN DISC).
//   - THE FLIP: in shot 1 (0-80) and the loop (648-679) the camera is ROLLED 180 deg (story flipAt): the lawn + the trees hang from the TOP of
//     the frame and the sky + THE SUN fill the BOTTOM, while BEAN stands upright on his turf tuft (props') in the middle. The park must read
//     as beautiful + clearly "upside down" in that frame: a recognisable lawn with the tree hanging from it, the sun disc low in the bottom sky,
//     soft clouds below. No dark mass behind his face; no busy edge behind the hook letters (the top 12-31 % in the flipped C1hook).
//   - Shot 4 (586-648) the right way up: BEAN waist-up with the FOLLOW board screen-left + THE SUN DISC low beside him (C4follow).
//   - Keep clear: BEAN (0.6 m round his soles + head; the FOLLOW board SCREEN-LEFT of his head), THE "?" PUFF (PUFF_C + PUFF_R + 0.15 m), the
//     watermark corner (top-left of C1hook (flipped!), C4follow + the loop glide; sets_layout inWatermark follows the roll).
import * as THREE from "three";
import { PARK, UD_PAL } from "./story";
import { PARKD } from "./sets_layout";
import { phBox } from "./sets_ph";

export class ParkShell {
  root = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...PARK); this.root.add(g);
    const H = PARKD;
    phBox(g, UD_PAL.grass, 0, -0.05, -2, 24, 0.1, 16);                                                       // the lawn
    phBox(g, UD_PAL.hill, 0, -2.5, -16, 60, 4, 10);                                                          // the lawn falling away
    phBox(g, UD_PAL.valley, 0, -6, -60, 200, 4, 60);                                                         // the far valley
    for (let i = 0; i < 5; i++) phBox(g, UD_PAL.farHill, -40 + i * 22, -2 + (i % 2) * 3, -120, 30, 12, 6);    // far hills
    phBox(g, UD_PAL.trunk, H.tree[0], 1.1, H.tree[2], 0.35, 2.2, 0.35);                                      // the tree trunk
    phBox(g, UD_PAL.tree, H.tree[0], 2.8, H.tree[2], 2.4, 1.8, 2.0);                                         // the canopy
    g.traverse((o) => { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; });
  }
  update(_id: number, _t: number, _f: number, _cam?: THREE.Camera) { /* agent a: loop-safe idles only (cyc()) */ }
}
