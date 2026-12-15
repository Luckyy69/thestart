// OWNER: agent a (sets). "Ears": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never move a
// contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, Look, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BA_X0, BA_X1, BA_BACK_Z, BA_FRONT_Z, BA_CEIL, VANITY_X0, VANITY_X1, VANITY_Z1, VANITY_TOP, BASIN_C, BASIN_R, MIRROR_C, MIRROR_W, MIRROR_H, MIRROR_D,
  REFL_O, WINDOW_C, WINDOW_W, WINDOW_H, SILL_Y, PHOTO_C, PHOTO_W, PHOTO_H, BEAN_STAND, BEAN_HEAD, CAKE_C,
  CL_X0, CL_X1, CL_BACK_Z, CL_FRONT_Z, CL_CEIL, CABINET_C, CABINET_W, CABINET_D, CABINET_TOP, EXAM_LAMP_C, SWITCH_C, DOC_O, QUEUE, QUEUE_EXIT,
  TALLY_C, TALLY_W, TALLY_H, EAR_POSTER_C, CL_WINDOW_C, CL_WINDOW_W, CL_WINDOW_H,
  PO_DECK_Y, PO_X0, PO_X1, PO_WALL_Z, PO_EDGE_Z, PO_HOUSE_X1, PO_EAVE_Y, PO_EAVE_Z, ROCKER_C, GP_HEAD, TREE_C, BRANCH_TIP, APPLE_HANG, APPLE_CATCH,
  EAR_RULER_C, FOLLOW_C, FOLLOW_W, FOLLOW_H,
} from "./story";
import { LOOKS } from "./looks";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BATHROOM (local to BATH; shots 1 + 4). Yours: the SHELL of a cosy CLOSED GENERIC bathroom (x0..x1, backZ, a front wall frontZ
 *  behind every camera, a flat ceiling at ceil): mint + cream TILES to ~1.2 m (EA_PAL tile / tileB / grout) and a warm cream wall above
 *  (baWall), a warm tiled floor (baFloor), skirting, a ceiling cove; THE MIRROR's FRAME (a chunky honey-wood rounded frame round MIRROR_C,
 *  MIRROR_W x MIRROR_H) + its GLASS (a faint cool sheen, mostly see-through) + THE MIRRORED HALF-ROOM behind the glass (mirrorD deep: the
 *  same tiles + wall mirrored, a soft painted window glow, so THE REFLECTION card (cast, at refl) stands in a believable mirror world); THE
 *  LITTLE WINDOW (window, windowW x windowH, the sill at sill: a cream frame + sill, a real OPENING onto a golden-hour sky + far warm rooftops
 *  (no logos, no text) and THE SUN DISC painted LOW in the pane, its warm halo); a coral towel on a short wall hook beside the vanity (a flat
 *  hook disc, NO rail tube at hip height) (props owns the vanity / basin / towel: keep clear). Keep clear: THE VANITY + basin (vanity*,
 *  basin: props'), THE PHOTO ROW (photos: body's), THE CAKE spot (cake: body's), BEAN (stand / head), every camera, the watermark corner
 *  (plain wall / ceiling). Loop-safe idles only (cyc()). */
export const BAD = {
  groundY: GROUND_Y, wallT: WALL_T, x0: BA_X0, x1: BA_X1, backZ: BA_BACK_Z, frontZ: BA_FRONT_Z, ceil: BA_CEIL,
  vanityX0: VANITY_X0, vanityX1: VANITY_X1, vanityZ1: VANITY_Z1, vanityTop: VANITY_TOP, basin: BASIN_C, basinR: BASIN_R,
  mirror: MIRROR_C, mirrorW: MIRROR_W, mirrorH: MIRROR_H, mirrorD: MIRROR_D, refl: REFL_O, window: WINDOW_C, windowW: WINDOW_W, windowH: WINDOW_H, sill: SILL_Y,
  photos: PHOTO_C, photoW: PHOTO_W, photoH: PHOTO_H, stand: BEAN_STAND, head: BEAN_HEAD, cake: CAKE_C,
};
/** THE CLINIC (local to CLINIC; shot 2). Yours: the SHELL of a cosy CLOSED GENERIC doctor's room: soft teal walls (clWall) with a cream
 *  dado band, a cream floor (clFloor) with a big round rug under the queue, a ceiling with a round flush light (off: the lamp is the cause),
 *  THE EAR POSTER (earPoster: a cream card with a big cute round C-ear icon in a circle, no text, no anatomy), a small EVENING WINDOW
 *  (clWindow, deep dusk blue, a few soft clouds), a couple of cosy touches (a round wall clock-free plant, a framed star picture). Keep clear:
 *  THE CABINET + lamp + puck (cabinet / lamp / switch: props' + body's), THE DOCTOR (doc) + the QUEUE spots (queue) + its exit path (exit),
 *  THE TALLY COUNTER (tally: body's), every camera, the watermark corner. */
export const CLD = {
  groundY: GROUND_Y, x0: CL_X0, x1: CL_X1, backZ: CL_BACK_Z, frontZ: CL_FRONT_Z, ceil: CL_CEIL, cabinet: CABINET_C, cabinetW: CABINET_W, cabinetD: CABINET_D,
  cabinetTop: CABINET_TOP, lamp: EXAM_LAMP_C, switch: SWITCH_C, doc: DOC_O, queue: QUEUE, exit: QUEUE_EXIT, tally: TALLY_C, tallyW: TALLY_W, tallyH: TALLY_H,
  earPoster: EAR_POSTER_C, clWindow: CL_WINDOW_C, clWindowW: CL_WINDOW_W, clWindowH: CL_WINDOW_H,
};
/** THE PORCH (local to PORCH; shot 3). Yours: the wooden DECK (deck, x0..x1, wallZ..edgeZ, a chunky front edge board + two low steps
 *  down to the garden, NO railing posts in front of grandpa), THE HOUSE (a sky-blue clapboard wall along wallZ for x < houseX1: a cream-
 *  trimmed window + a door, a flower box), THE EAVE above (eaveY, reaching to eaveZ: chunky cream trim, two round porch posts ONLY at the far
 *  wall corners well clear of grandpa), THE GARDEN (grass, a few round bushes + flowers), FAR HILLS (soft layered silhouettes: green by day,
 *  violet at sunset), THE APPLE TREE beyond the porch screen-right (tree: a chunky trunk + a big round leafy crown) with ONE leafy branch
 *  reaching over the deck edge to branchTip above-right of grandpa's head (THE APPLE hangs from it at appleHang: cast draws the apple; the
 *  branch must hold it visibly), leaves that sway with flapAt.breeze (the meme's breeze). Keep clear: THE ROCKING CHAIR (rocker: props'),
 *  grandpa (head), THE EAR RULER (earRuler: body's), the FOLLOW board (follow), the apple's fall line (appleHang -> appleCatch), every camera,
 *  the watermark corner (house wall / eave, never the sun). */
export const POD = {
  deckY: PO_DECK_Y, x0: PO_X0, x1: PO_X1, wallZ: PO_WALL_Z, edgeZ: PO_EDGE_Z, houseX1: PO_HOUSE_X1, eaveY: PO_EAVE_Y, eaveZ: PO_EAVE_Z, rocker: ROCKER_C,
  head: GP_HEAD, tree: TREE_C, branchTip: BRANCH_TIP, appleHang: APPLE_HANG, appleCatch: APPLE_CATCH, earRuler: EAR_RULER_C, follow: FOLLOW_C,
  followW: FOLLOW_W, followH: FOLLOW_H,
};
export type { V3 };

// ---------------- the rig sun = the world's frozen sun (same formula as world.shotSun, looks.ts sunAz / sunEl) ----------------
const meanView = (id: number) => {
  const s = SHOTS[id - 1];
  let fx = 0, fz = 0;
  for (let f = s.a; f < s.b; f += 3) { const c = camAt(id, f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1; fx += x / n; fz += z / n; }
  const n = Math.hypot(fx, fz) || 1;
  return [fx / n, fz / n];
};
const wsCache = new Map<string, THREE.Vector3>();
/** the world's sun of a shot (unit, toward the sun) */
export const worldSun = (id: number) => {
  const look: Look = SHOTS[id - 1].look, key = id + look;
  let v = wsCache.get(key);
  if (v) return v;
  const L = LOOKS[look], [fx, fz] = meanView(SUN_FROM[id] ?? id);
  const az = THREE.MathUtils.degToRad(L.sunAz), el = THREE.MathUtils.degToRad(L.sunEl);
  const hx = fx * Math.cos(az) - fz * Math.sin(az), hz = fz * Math.cos(az) + fx * Math.sin(az);
  v = new THREE.Vector3(hx * Math.cos(el), Math.sin(el), hz * Math.cos(el)).normalize();
  wsCache.set(key, v);
  return v;
};
