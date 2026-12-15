// OWNER: agent a (sets). THE BONE SITE (local to BONE; shot 2 look "site", shot 3 looks "dim" -> "flood" 367-375). LEAD PLACEHOLDER (boxes).
// BUILD (contract: sets_layout BONED; story BN_*, BRICK_W / BRICK_H (the brick module: match it), OLD_WALL_* / NEW_WALL_C (body's walls of
// bricks: keep clear), PALLET_C (props'), MUNCH_L / BUILD_L (the crew), SUNWIN_C / SUNWIN_R (your opening + frame; body's sky disc), WORK_LAMPS
// (your fixtures), PLAN_C / YEARS_C / XRAY_C / FLOOD_C / CHIEF_L (shot 3: body's + cast's), SITE_KEY_* / FLOOD_KEY_*).
// References (READ-ONLY): the cosy closed "inside the body" rooms of earlier shorts (src/videos/stomach sets_stomach: a finished closed cosy
// room with rounded corners, trims, rivets; src/videos/upside sets_eye (the eye cinema) + sets_study; blink sets_edit; chills / stare
// sets_brain), sets_kit / sets_paint / sets_tex (the painted kit: honeycomb = a painted tile texture of round pores on cream blocks).
//   - A COSY CARTOON BUILDING SITE INSIDE A BONE (a CLOSED vaulted room, warm + cute, NEVER anatomical: no marrow, no red, no vessels, no wet
//     look, no microscopy): walls + a rounded vault of HONEYCOMB BONE BRICKS (warm cream rounded blocks with round honey-coloured pores, chunky
//     ink lines), a few chunky rounded honeycomb ARCHES springing from the walls (short + wide, never thin sticks or tubes), a warm sandy
//     plank floor with chalk marks (no text), THE ROUND SUN WINDOW high in the back wall (a chunky round bone-brick frame + the opening; the sky
//     disc behind it is body's: dayAt), WORK LAMP fixtures on short wall brackets (warm cages; no hanging cables).
//   - THE PLAN CORNER (shot 3) on the LEFT side wall: a calm plain patch of wall for the board / counter / poster (body's).
//   - Keep clear: the walls of bricks, the pallet, the crew, the chiefs, the floodlight, every camera path, the watermark corner
//     (sets_layout inWatermarkBone: top-left of C2munch, C2build, C2site, C3plan, C3years + the glides).
import * as THREE from "three";
import { BONE, BN_PAL } from "./story";
import { BONED } from "./sets_layout";
import { phBox } from "./sets_ph";

export class BoneShell {
  root = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...BONE); this.root.add(g);
    const H = BONED, w = H.x1 - H.x0, xc = (H.x0 + H.x1) / 2, zc = (H.backZ + H.frontZ) / 2, L = H.frontZ - H.backZ, t = H.wallT;
    phBox(g, BN_PAL.siteFloor, xc, -0.05, zc, w, 0.1, L);                                                    // the plank floor
    phBox(g, BN_PAL.vault, xc, H.ceil / 2, H.backZ - t / 2, w, H.ceil, t);                                   // the back wall
    phBox(g, BN_PAL.vault, H.x0 - t / 2, H.ceil / 2, zc, t, H.ceil, L);                                      // the side walls (the left one = THE PLAN CORNER)
    phBox(g, BN_PAL.vault, H.x1 + t / 2, H.ceil / 2, zc, t, H.ceil, L);
    phBox(g, BN_PAL.vaultDk, xc, H.ceil / 2, H.frontZ + t / 2, w, H.ceil, t);                                // the front wall
    phBox(g, BN_PAL.vaultDk, xc, H.ceil + 0.05, zc, w, 0.1, L);                                              // the vault (placeholder: flat)
    phBox(g, BN_PAL.pore, H.sunWin[0], H.sunWin[1], H.backZ + 0.03, H.sunWinR * 2 + 0.2, H.sunWinR * 2 + 0.2, 0.04);   // the window frame (placeholder: square)
    for (const p of H.workLamps) phBox(g, BN_PAL.lampWarm, p[0], p[1], p[2], 0.2, 0.26, 0.16);                // the work lamp cages
    this.root.traverse((o) => { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; });
  }
  update(_id: number, _t: number, _f: number) { /* agent a: nothing moves in the shell */ }
}
