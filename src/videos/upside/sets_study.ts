// OWNER: agent a (sets). THE STUDY (local to STUDY; shot 3, looks "dusk" -> "lamplit" 249-257). LEAD PLACEHOLDER (boxes).
// BUILD (contract: sets_layout STUDYD; story ST_*, FLIP_Y, CHANDELIER_C (body's fixture: keep clear), SCI_L + the UPRIGHT things
// (GOGGLE_STAND_C, TEA_TABLE_C, HATSTAND_C, CAL_EASEL_C: keep clear on the floor AND at their mirrored spots on the ceiling), SCI_DESK_C,
// WINDOW_*, SHELF_*, BOOK_GAG_C, CLOCK_C (props'), STUDY_KEY_*).
// References (READ-ONLY): the period / cosy interiors of earlier shorts (src/videos/twonose (the HQ: dark wood, brass, lamps), src/videos/
// ruler (the artist's studio), src/videos/stomach sets_stomach (a finished closed room)), sets_kit / sets_paint / sets_tex / sets_wtex.
//   - An 1890s GENTLEMAN-SCIENTIST'S STUDY (a closed room, warm + characterful, cartoon not gloomy): deep green striped wallpaper over dark
//     mahogany wainscot panels, a moulded cream ceiling with a rosette round the chandelier stem, built-in BOOKSHELVES full of chunky books
//     (SHELF_C), a tall WINDOW (WINDOW_C) with heavy curtains and a violet DUSK view (far rooftops + chimneys + a first star; no text), a
//     framed LANDSCAPE painting (never a portrait of anyone).
//   - THE TURN 249 (lightfx + looks + body's chandelier): the room opens in a cool blue DUSK (readable, never black) and the GAS CHANDELIER
//     flares on -> warm sepia "lamplit".
//   - THE ROLL (341-372, story flipAt): the camera rolls 180 deg; the room appears UPSIDE DOWN for the rest of the shot (to 586): the CEILING is
//     "the floor" under the scientist's feet (his soles land on it at ST_CEIL: give it a lovely moulded pattern + soft AO so he reads as
//     standing on it), the floor + rug + desk hang from the top of the frame, the chandelier sticks UP from the bottom. It must read clearly
//     BOTH ways up. Nothing in the set ever falls or moves toward him.
//   - Keep clear: the chandelier, the scientist + his upright things (both ways up), the camera keys (all LEVEL at FLIP_Y), the watermark
//     corner (both ways up: sets_layout inWatermarkStudy follows the roll).
import * as THREE from "three";
import { STUDY, UD_PAL } from "./story";
import { STUDYD } from "./sets_layout";
import { phBox } from "./sets_ph";

export class StudyShell {
  root = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...STUDY); this.root.add(g);
    const H = STUDYD, w = H.x1 - H.x0, xc = (H.x0 + H.x1) / 2, zc = (H.backZ + H.frontZ) / 2, L = H.frontZ - H.backZ, t = H.wallT;
    phBox(g, UD_PAL.wood, xc, -0.05, zc, w, 0.1, L);                                                         // the floor
    phBox(g, UD_PAL.rug, 0, 0.005, -1.0, 3.2, 0.01, 2.4);                                                    // the rug
    phBox(g, UD_PAL.wallpaper, xc, H.ceil / 2, H.backZ - t / 2, w, H.ceil, t);                               // the back wall
    phBox(g, UD_PAL.wallpaper, H.x0 - t / 2, H.ceil / 2, zc, t, H.ceil, L);                                  // the side walls
    phBox(g, UD_PAL.wallpaper, H.x1 + t / 2, H.ceil / 2, zc, t, H.ceil, L);
    phBox(g, UD_PAL.wallpaperB, xc, H.ceil / 2, H.frontZ + t / 2, w, H.ceil, t);                             // the front wall
    phBox(g, UD_PAL.shade, xc, H.ceil + 0.05, zc, w, 0.1, L);                                                // the ceiling (= "the floor" after THE ROLL)
    phBox(g, UD_PAL.wood, xc, 0.45, H.backZ + 0.03, w, 0.9, 0.06);                                           // the wainscot
    phBox(g, UD_PAL.woodDk, H.shelf[0], H.shelfH / 2, H.shelf[2], H.shelfW, H.shelfH, 0.4);                 // the bookshelves
    phBox(g, UD_PAL.duskSky, H.window[0], H.window[1], H.backZ + 0.02, H.windowW, H.windowH, 0.02);         // the window (dusk)
    this.root.traverse((o) => { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; });
  }
  update(_id: number, _t: number, _f: number) { /* agent a: nothing moves in the shell */ }
}
