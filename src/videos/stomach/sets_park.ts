// OWNER: agent a (sets). THE PICNIC (local to PARK; shots 1 + 5, look "golden" = THE LOOP). LEAD PLACEHOLDER (boxes).
// BUILD (contract: sets_layout PARKD; story BEAN_L, BEAN_HEAD, BLANKET_*, BASKET_C, TREE_C, THOUGHT_C / THOUGHT_R (keep its sky clear),
// PARK_SUN_*).
// References (READ-ONLY, copy under your own prefix sets_sm*): the golden-hour hill / garden / park sets of earlier shorts (src/videos/ruler
// sets_garden*, src/videos/swallow (the picnic), src/videos/chills sets_roof + sets_chtown (golden-hour skyline + far hills + baked AO),
// src/videos/blink sets_prom + sets_bltex (haze, the watermark guard)), sets_kit / sets_paint / sets_tex (the painted kit).
//   - A GRASSY HILLTOP PARK at golden hour (painted, ink-lined, saturated) that reaches a horizon: lush grass (soft AO, clover + daisy dots,
//     long sun shadows), the hill brow falling away behind BEAN to a hazy blue VALLEY with a little far town (warm roofs, NO text), soft far
//     HILLS, a peach-to-lilac sky with a few soft clouds; THE SHADE TREE screen-left (TREE_C: big round painted canopy, warm rim light on its
//     sun side, blue shade underneath); far trees + bushes. THE LOW SUN back-right (PARK_SUN_BEARING / EL: world draws THE SUN DISC there;
//     cam pass frames it in C5follow). Long shadows, blue shade, warm haze.
//   - Keep clear: BEAN (0.6 m round his soles + head; the burger + the "whoa" palm + the FOLLOW board SCREEN-LEFT of his head), THE THOUGHT
//     BUBBLE (THOUGHT_C, THOUGHT_R + 0.15 m: only soft sky / far hills behind it), the blanket + basket spots (props'), the hook band in
//     C1hook (top 12-37 %: only soft sky / far hills behind the letters, never the sun or the tree's edge), the watermark corner (top-left of
//     C1hook, C5follow + the glide; inWatermark).
import * as THREE from "three";
import { PARK, SM_PAL } from "./story";
import { PARKD } from "./sets_layout";
import { phBox } from "./sets_ph";

export class ParkShell {
  root = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...PARK); this.root.add(g);
    const H = PARKD;
    phBox(g, SM_PAL.grass, 0, -0.05, -2, 24, 0.1, 16);                                                       // the hilltop grass
    phBox(g, SM_PAL.hill, 0, -2.5, -16, 60, 4, 10);                                                          // the hill falling away
    phBox(g, SM_PAL.valley, 0, -6, -60, 200, 4, 60);                                                         // the valley
    for (let i = 0; i < 5; i++) phBox(g, SM_PAL.farHill, -40 + i * 22, -2 + (i % 2) * 3, -120, 30, 12, 6);    // far hills
    phBox(g, SM_PAL.trunk, H.tree[0], 1.1, H.tree[2], 0.35, 2.2, 0.35);                                      // the tree trunk
    phBox(g, SM_PAL.tree, H.tree[0], 2.8, H.tree[2], 2.4, 1.8, 2.0);                                         // the canopy
    g.traverse((o) => { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; });
  }
  update(_id: number, _t: number, _f: number, _cam?: THREE.Camera) { /* agent a: loop-safe idles only (cyc()) */ }
}
