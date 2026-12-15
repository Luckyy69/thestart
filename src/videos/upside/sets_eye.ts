// OWNER: agent a (sets). THE EYE CINEMA (local to EYE; shot 2, look "cinema"). LEAD PLACEHOLDER (boxes).
// BUILD (contract: sets_layout EYED; story EY_*, LENSWIN_C / LENSWIN_R / LENSWIN_SCR, LENS_PLATE_* (body's: keep clear), SCREEN_* (body's
// screen + picture: leave its area EMPTY), SEAT_* (props' seats), DESK_* + BRAINY_L (body's desk + cast's Brainy), EYE_KEY_*).
// References (READ-ONLY): the cosy "inside your head" rooms of earlier shorts (src/videos/blink sets_edit (the editing suite), src/videos/
// chills / stare sets_brain (cosy brain HQ rooms), src/videos/stomach sets_stomach (a finished closed cosy room: rounded corners, trims,
// rivets)), sets_kit / sets_paint / sets_tex.
//   - A COSY CARTOON CAMERA-OBSCURA CINEMA (a closed room, cute, NEVER an eyeball cross-section: no veins, no retina, no anatomy): plum-red
//     velvet walls with gold trim, pleated velvet curtains framing the screen area, a warm wood floor with a red runner down the middle, a
//     soft ceiling with a gold rosette, little shell SCONCES on the side walls (warm visible light sources).
//   - THE ROUND LENS WINDOW in the FRONT wall (LENSWIN_C, LENSWIN_R): a CHUNKY BRASS RING (rivets, a soft bevel: THE LENS WIPE's ring lands
//     on it 82-88, keep it the same warm gold) + warm glass; through it the golden PARK, UPRIGHT, softly blurred (a painted backdrop behind
//     the glass: the tree, the lawn, the low sun glow). It is THE visible light source (lightfx puts the soft feathered glow + motes in the
//     room: never a hard shaft).
//   - The BACK wall: a gold proscenium frame round the screen area (SCREEN_C, SCREEN_W x SCREEN_H, bowed with SCREEN_CURVE_R: body's).
//   - Keep clear: the "LENS" plate, the seat rows, the desk + Brainy, the camera path of THE TURN (story RIDE[2]), the watermark corner
//     (top-left of C2lens, C2screen, C2desk + the turn: sets_layout inWatermarkEye).
import * as THREE from "three";
import { EYE, UD_PAL } from "./story";
import { EYED } from "./sets_layout";
import { phBox } from "./sets_ph";

export class EyeShell {
  root = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...EYE); this.root.add(g);
    const H = EYED, w = H.x1 - H.x0, xc = (H.x0 + H.x1) / 2, zc = (H.backZ + H.frontZ) / 2, L = H.frontZ - H.backZ, t = H.wallT;
    phBox(g, UD_PAL.cinemaFloor, xc, -0.05, zc, w, 0.1, L);                                                  // the floor
    phBox(g, UD_PAL.runner, xc, 0.005, zc, 0.9, 0.01, L);                                                    // the runner
    phBox(g, UD_PAL.velvet, xc, H.ceil / 2, H.backZ - t / 2, w, H.ceil, t);                                  // the screen wall
    phBox(g, UD_PAL.velvet, H.x0 - t / 2, H.ceil / 2, zc, t, H.ceil, L);                                     // the side walls
    phBox(g, UD_PAL.velvet, H.x1 + t / 2, H.ceil / 2, zc, t, H.ceil, L);
    phBox(g, UD_PAL.velvetDk, xc, H.ceil + 0.05, zc, w, 0.1, L);                                             // the ceiling
    // the front wall with the round lens window (placeholder: four blocks round a square hole + a glass plane + a ring)
    const W = H.lensWin, R = H.lensWinR;
    phBox(g, UD_PAL.velvet, xc, (W[1] - R) / 2, H.frontZ + t / 2, w, W[1] - R, t);
    phBox(g, UD_PAL.velvet, xc, (W[1] + R + H.ceil) / 2, H.frontZ + t / 2, w, H.ceil - W[1] - R, t);
    phBox(g, UD_PAL.velvet, (H.x0 + W[0] - R) / 2, W[1], H.frontZ + t / 2, W[0] - R - H.x0, 2 * R, t);
    phBox(g, UD_PAL.velvet, (H.x1 + W[0] + R) / 2, W[1], H.frontZ + t / 2, H.x1 - W[0] - R, 2 * R, t);
    phBox(g, UD_PAL.lensGlass, W[0], W[1], H.frontZ + 0.02, 2 * R, 2 * R, 0.02);                           // the glass (the park view: agent a)
    phBox(g, UD_PAL.brass, W[0], W[1] + R, H.frontZ - 0.03, 2 * R + 0.2, 0.12, 0.08);                       // the ring (placeholder bars)
    phBox(g, UD_PAL.brass, W[0], W[1] - R, H.frontZ - 0.03, 2 * R + 0.2, 0.12, 0.08);
    phBox(g, UD_PAL.gold, H.screen[0], H.screen[1] + H.screenH / 2 + 0.12, H.backZ + 0.05, H.screenW + 0.5, 0.18, 0.08);   // the proscenium top
    this.root.traverse((o) => { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; });
  }
  update(_id: number, _t: number, _f: number) { /* agent a: nothing moves in the shell */ }
}
