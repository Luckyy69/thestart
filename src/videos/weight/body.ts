// OWNER: agent b (interior). THE GAG MACHINES (pure functions of (id, t); place = SHOTS[id - 1].place). Technique: nostril's FINAL body_hq /
// body_tilt / body_art (crisp Dyn canvases redrawn ONLY on change, body_mat Batch / glassMat / tmat, the punch clocks' signs), butterfly's
// body_gut. MAKE THE GAG PROPS BIG (nostril QA: small gags read too small at phone size).
//   THE BEDROOM (shots 1-7, 10):
//   THE SCALE (SCALE_L, on the rug screen-left; shots 1-3 + dressing elsewhere): a GENERIC cartoon bathroom scale, chunky + friendly
//     (a cream platform ~0.5 x 0.45 m, SCALE_TOP 0.07 high, rubber feet, a grippy mat top: BEAN's soles stand ON it at SCALE_STAND), with a
//     slim chrome COLUMN rising at its screen-right side to a big round-cornered DISPLAY HEAD facing the camera (DISPLAY_L, DISPLAY_W x
//     DISPLAY_H: a dark LCD window with BIG chunky amber 7-SEGMENT digits ~0.17 m tall: story scaleAt(id, t).text ("70.0" tonight, "69.5"
//     tomorrow), a small "kg" beside them; >= 6 % of the frame height in C2scale (aim 10 %)). The display is DARK + unreadable until
//     scaleAt.lit (78 / 121), then glows (no pop: the backlight fades up); the odometer roll + the count-down ticks are digit changes
//     (each value holds >= 2 frames, never a strobe); a soft landing flash (scaleAt.land 95 / 152). Shot 3: the "-0.5" runner springs UP
//     OUT of the display's top edge (cast draws the runner; the display shows "69.5" throughout: the runner is the lost half-kilo). NO
//     brand, no logo, no real product's look.
//   THE JAR (JAR_L, shots 4-6 ONLY: no early reveal; hidden in 1-3, 7, 10): a BIG glass jar (JAR_R 0.17, JAR_H 0.5) on the rug in front
//     of the bed, a cork lid hanging open on a string, a little wooden STEP-LADDER against its screen-left side (the droplets climb it),
//     a stuck-on paper label with a drawn LINE + "0.5 kg" at the full mark (>= 6 % in C6night, fully in frame), and the WATER inside
//     rising on sleepAt(id, t).jar (0 -> the line on 437 "up": a wobbling surface, a few droplet faces bobbing in it); the ding sparkle is
//     fx. Glass: glassMat (body_mat), crisp ink rim, no z-fighting with the label (>= 5 mm off).
//   THE FAT LAB (shots 8, 9):
//   THE CAMPFIRE TRAY (FIRE_L, on the lab table in front of the blob): a little enamel tray with three cartoon logs + stones; the FLAMES
//     (big, friendly, frame-PAIR flicker on labAt.flame, size on labAt.fire 582-614: they grow in, never pop, die down to an ember + a
//     smoke curl by 622); unlit (logs only) before 582. Big enough to read at phone size (>= 0.3 m wide).
//   THE WINDPIPE FIXTURES (on sets' windpipe): the arched DOOR frame at its base (PIPEDOOR_L, brass trim, the doors open inward), THE
//     "CO2" BOARD (CO2SIGN_L, CO2SIGN_W x CO2SIGN_H: a lit sign "CO2" with a small subscript 2, a little drawn cloud icon: UNLIT + UNREADABLE
//     (dark glass, no rim) until labAt.co2 (652-660), then it glows up; >= 6 % of the frame height in C9pipe), THE EXIT SIGN (EXIT_L:
//     a generic green "EXIT" box with a big UP arrow + a little drawn MOUTH icon; blinks on with labAt.exit 660-668 (frame PAIRS), then
//     steady; >= 6 % in C9pipe; fully inside the frame).
//   THE GYM (shot 11):
//   THE TREADMILL (TREAD_L, facing the camera): a GENERIC cartoon treadmill (no brand): a low deck, the BELT (TREAD_Y top) scrolling
//     toward the camera on gymAt(id, t).belt (a striped belt texture whose offset advances; it eases to a stop 852-860), TWO SIDE RAILS
//     at hip height that FLANK BEAN (they run front-to-back beside him: never across his body), a small console + the big red STOP
//     button on a post at screen-right (STOPBTN_L: it depresses on gymAt.stop 846-852). Nothing between the camera and BEAN's body.
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face. No z-fighting (faces >= 1 cm
// off their boxes).
// BUILT (agent b): body_bed.ts (ScaleRig, Jar), body_lab.ts (Campfire, PipeDoor, PipeBoards), body_gym.ts (Treadmill); every picture in
// body_art.ts. The flashlight, the hair dryer, the marshmallow stick + the NOPE stamps are CAST / FX (held props + effects).
import * as THREE from "three";
import {
  SHOTS, BED, LAB, GYM, V3, Place, SCALE_L, DISPLAY_L, DISPLAY_H, JAR_L, JAR_H, FIRE_L, PIPEDOOR_L, CO2SIGN_L, EXIT_L, TREAD_L, TREAD_Y,
  STOPBTN_L, scaleAt, sleepAt, labAt, gymAt, inSleep,
} from "./story";
import { applyDbg } from "./body_kit";
import { ScaleRig, Jar, JAR_FULL_Y } from "./body_bed";
import { Campfire, PipeDoor, PipeBoards } from "./body_lab";
import { Treadmill } from "./body_gym";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** THE SCALE: the platform centre (world, on the floor) + the display face centre (world) + the runner's launch point (the display's top
 *  edge centre, world) */
export const SCALE_AT: V3 = at(BED, ...SCALE_L);
export const DISPLAY_AT: V3 = at(BED, ...DISPLAY_L);
export const DISPLAY_TOP: V3 = at(BED, DISPLAY_L[0], DISPLAY_L[1] + DISPLAY_H / 2 + 0.045, DISPLAY_L[2] + 0.03);
/** THE JAR: its base centre + its mouth centre (world: the droplets plop in here) + the water surface height (world y) at (id, t) */
export const JAR_AT: V3 = at(BED, ...JAR_L);
export const JAR_MOUTH: V3 = at(BED, JAR_L[0], JAR_H, JAR_L[2]);
export const jarLevelY = (id: number, t: number) => BED[1] + 0.012 + (JAR_FULL_Y - 0.012) * (inSleep(id) ? sleepAt(id, t).jar : 0);
/** THE CAMPFIRE tray centre (world, on the lab table): the blob's marshmallow stick reaches over it (cast) */
export const FIRE_AT: V3 = at(LAB, ...FIRE_L);
/** the windpipe's door (world, floor centre of the arch: the trios walk in) + the CO2 board + the EXIT sign (world face centres) */
export const PIPEDOOR_AT: V3 = at(LAB, ...PIPEDOOR_L);
export const CO2SIGN_AT: V3 = at(LAB, ...CO2SIGN_L);
export const EXIT_AT: V3 = at(LAB, ...EXIT_L);
/** THE TREADMILL: its floor centre + the belt top under BEAN's soles (world) + the STOP button face (world: BEAN's hand slaps it) */
export const TREAD_AT: V3 = at(GYM, ...TREAD_L);
export const BELT_AT: V3 = at(GYM, TREAD_L[0], TREAD_Y, TREAD_L[2] + 0.05);
export const STOPBTN_AT: V3 = at(GYM, ...STOPBTN_L);

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { bed: new THREE.Group(), lab: new THREE.Group(), gym: new THREE.Group() };
  private scale = new ScaleRig(); private jar = new Jar(); private fire = new Campfire(); private boards = new PipeBoards(); private tread = new Treadmill();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.bed.position.set(...BED); G.lab.position.set(...LAB); G.gym.position.set(...GYM);
    G.bed.add(this.scale.root, this.jar.root);
    G.lab.add(this.fire.root, new PipeDoor().root, this.boards.root);
    G.gym.add(this.tread.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "bed") {
      const S = scaleAt(id, t);
      this.scale.set(S.text, S.lit, S.land);
      this.jar.root.visible = inSleep(id);
      this.scale.root.visible = id !== 7;   // (QA fix C22) no white sliver of the display at the turn's left edge
      if (inSleep(id)) this.jar.update(sleepAt(id, t).jar, jarLevelY(id, t) - BED[1], t);
    } else if (place === "lab") {
      const L = labAt(id, t);
      this.fire.update(L.fire, L.flame, f);
      this.boards.update(L.co2, L.exit);
    } else {
      this.tread.update(f, gymAt(id, t).stop);
    }
  }
}
