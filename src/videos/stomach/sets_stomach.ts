// OWNER: agent a (sets). THE STOMACH (local to STOMACH; shots 2-4: looks "factory" -> "warning"). LEAD PLACEHOLDER (boxes).
// BUILD (contract: sets_layout STOMACHD; story SM_*, POOL_* / RIM_* / ACID_Y, WALK_*, TILE_* (leave the band EMPTY: body's tiles), BIG_PLATE_*,
// WARN_*, CAL_*, GAUGE_*, ACID_PLATE_*, MON_*, LAMP_C, HATCH_* (body's things: keep clear), TUMMY_POOL / TUMMY_WALK, STOMACH_KEY_*).
// References (READ-ONLY): the cosy "inside the body" rooms of earlier shorts (src/videos/chills sets_brain, src/videos/blink sets_edit,
// src/videos/stare sets_brain, src/videos/growl / hangry / rumble (stomach rooms: check them for ideas, but NO pipes / tubes here)),
// sets_kit / sets_paint / sets_tex.
//   - A COSY PINK FACTORY ROOM (a closed room, cute, never anatomical: no folds, no veins, no organs): soft pink plaster walls, cream trim,
//     rivet rows, hazard-stripe skirting, a warm mauve floor, chunky rounded cream ceiling beams, wordless round wall dials, a round porthole
//     or two on the side walls with a soft pink glow. NO pipes, hoses, tubes or cables anywhere.
//   - THE POOL BASIN (POOL_C, POOL_W x POOL_D; rim RIM_H tall, RIM_T thick: rounded cream-pink tiles + a hazard stripe; dark green inside down
//     below ACID_Y: the acid surface is body's). THE WALKWAY behind it (WALK_Z0..WALK_Z1: steel plates + rivets + a low yellow kerb).
//   - THE LINING WALL (the back wall): a sturdy dusty-rose BRICK BASE up to TILE_Y0, a chunky cream FRAME round the tile band (the band itself
//     EMPTY + flat at TILE_Z: body's tiles), plain plaster above (body's plate / gauge / calendar hang there).
//   - THE CEILING HATCH opening (HATCH_C, HATCH_D: a round hole in the ceiling over the pool: the door + its frame are body's).
//   - Keep clear: the gauge pedestal + the monitor cart + the lamp (body's), Tummy's spots + the crew's walkway line, the watermark corner.
import * as THREE from "three";
import { STOMACH, SM_PAL } from "./story";
import { STOMACHD } from "./sets_layout";
import { phBox } from "./sets_ph";

export class StomachShell {
  root = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...STOMACH); this.root.add(g);
    const H = STOMACHD, w = H.x1 - H.x0, xc = (H.x0 + H.x1) / 2, zc = (H.backZ + H.frontZ) / 2, L = H.frontZ - H.backZ, t = H.wallT;
    phBox(g, SM_PAL.floor, xc, -0.05, zc, w, 0.1, L);                                                         // the floor
    phBox(g, SM_PAL.smWall, xc, H.ceil / 2, H.backZ - t / 2, w, H.ceil, t);                                    // the back wall
    phBox(g, SM_PAL.smWall, H.x0 - t / 2, H.ceil / 2, zc, t, H.ceil, L);                                       // the side walls
    phBox(g, SM_PAL.smWall, H.x1 + t / 2, H.ceil / 2, zc, t, H.ceil, L);
    phBox(g, SM_PAL.smWallDk, xc, H.ceil / 2, H.frontZ + t / 2, w, H.ceil, t);                                 // the front wall
    phBox(g, SM_PAL.smWallDk, xc, H.ceil + 0.05, zc, w, 0.1, L);                                               // the ceiling
    phBox(g, SM_PAL.brick, H.tileX0 + H.tileW / 2, H.tileY0 / 2, H.backZ + 0.03, H.tileW + 0.4, H.tileY0, 0.06); // the brick base
    phBox(g, SM_PAL.trim, H.tileX0 + H.tileW / 2, H.tileY0 + H.tileH + 0.06, H.backZ + 0.03, H.tileW + 0.3, 0.12, 0.08); // the band frame (top)
    phBox(g, SM_PAL.steel, xc, 0.01, (H.walkZ0 + H.walkZ1) / 2, w, 0.02, H.walkZ1 - H.walkZ0);                 // the walkway
    // THE POOL BASIN: four rim walls round the pool + a dark inside
    const P = H.pool, hw = H.poolW / 2, hd = H.poolD / 2, rt = H.rimT;
    phBox(g, SM_PAL.acidDk, P[0], H.acidY - 0.15, P[2], H.poolW, 0.1, H.poolD);
    phBox(g, SM_PAL.rim, P[0], H.rimH / 2, P[2] + hd + rt / 2, H.poolW + 2 * rt, H.rimH, rt);
    phBox(g, SM_PAL.rim, P[0], H.rimH / 2, P[2] - hd - rt / 2, H.poolW + 2 * rt, H.rimH, rt);
    phBox(g, SM_PAL.rim, P[0] - hw - rt / 2, H.rimH / 2, P[2], rt, H.rimH, H.poolD);
    phBox(g, SM_PAL.rim, P[0] + hw + rt / 2, H.rimH / 2, P[2], rt, H.rimH, H.poolD);
    this.root.traverse((o) => { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; });
  }
  update(_id: number, _t: number, _f: number) { /* agent a: nothing moves in the shell */ }
}
