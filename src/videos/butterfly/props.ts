// OWNER: agent b (interior). The PROPS (pure functions of (id, t)). Things held in hands are CAST's (BEAN's phone, the officer's
// coffee mug if any, the stomach's phone in the nerve city): props never float near a hand.
//   BACKSTAGE (shots 1, 4, 7, 11): a costume rail (generic costumes), a prop table (a paper crown, a toy trumpet, a rubber chicken, a
//     cardboard star on a stick), sandbags + a pin rail with ropes (sets own the wall; props the coiled ropes + bags), a stool, a fire
//     bucket, a light-bulb make-up mirror on a stand (warm bulbs), a small "talent show" running-order clipboard on a hook (squiggle
//     lines, NO words), spike-tape crosses on the boards (one on BEAN_L). All clear of BEAN_OUT (0.4 m) + BACKD's camera space; nothing
//     tangent to BEAN's head in C1tummy / C7meme / C11bean.
//   HQ (shot 3): a coffee mug on the console, cable spools, a hazard-striped floor mat under the RUN! lever.
//   GUT TOWN (shots 2, 5, 6, 8): THE ROAD SIGNS: one A-frame gantry on the fork's gore (GANTRY), "ARMS" board on top (arrow up-left
//     along ROAD_ARMS), "LEGS" below (arrow up-right along ROAD_LEGS): green motorway-style boards, white letters + border, tilted back
//     toward the high camera, arrows DRAWN as shapes; THE TOWN BANNER "STOMACH" standing on the gate lintel (GATE_L); a café table +
//     two chairs, flower tubs, a bench (no bunting: it crossed the CLANG fx + the sun lamp); a TUMBLEWEED is fx's (it moves). Nothing on the square's centre (the stomach + the manhole) or in GUTD's flight space.
//   NERVE (shots 9, 10): THE "SECOND BRAIN" SIGN (SBSIGN_L, SBSIGN_W x SBSIGN_H): a yellow-and-black hazard-striped construction sign
//     on a post (a little hard-hat icon each end), "SECOND BRAIN" in bold black (>= 6 % of the frame height in C9arrive), hinged at its
//     post: swings up from leaning flat to upright on nerveAt.sign (512-522, a little overshoot); traffic cones, glowing cable reels
//     (one is the stomach's seat at TYPER_L), a small barrier with blinking amber lamps (frame pairs, slow), a toolbox.
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face. No z-fighting (sign faces
// >= 1 cm off their boards, tape >= 2 mm off the boards).
// Builders: props_place.ts (BackProps, HqProps, GutProps, NerveProps), props_art.ts (the painted pictures).
// CONTRACT NOTES (sizes chosen so the words READ at phone size): the road signs are ONE A-frame gantry on the gore just past the fork
// (GANTRY: "ARMS" board on top, "LEGS" below, each 2.4 x 0.7 m, letters 0.41 m); the town banner is 2.6 x 0.56 m (letters 0.36 m) standing
// on the gate lintel (TOWN_C y 2.6); the SECOND BRAIN sign is 1.95 x 0.95 m (two lines, letters 0.28 m) hinged at y 1.52 on two posts (high:
// the workers' heads and the typing stomach stay visible under it).
import * as THREE from "three";
import { SHOTS, BACK, HQ, GUT, NERVE, V3, Place, TYPER_L, nerveAt } from "./story";
import { BackProps, HqProps, GutProps, NerveProps, roadBoardL, TOWN_C, SB_FACE } from "./props_place";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the road signs' face centres (world): ARMS = the upper board, LEGS = the lower board of the gantry on the fork's gore */
export const ARMSIGN_AT: V3 = at(GUT, ...roadBoardL(1));
export const LEGSIGN_AT: V3 = at(GUT, ...roadBoardL(0));
/** the "STOMACH" town banner at the gate (world, its face centre) */
export const TOWNSIGN_AT: V3 = at(GUT, ...TOWN_C);
/** the SECOND BRAIN sign's face centre when upright (world) + its swing angle at (id, t) (0 = lying back flat .. PI/2 upright; the
 *  story's overshoot 1.08 leans it 0.13 rad past upright at 519, then it settles) */
export const SBSIGN_AT: V3 = at(NERVE, ...SB_FACE);
export const sbSignAngle = (id: number, t: number) => (Math.PI / 2) * nerveAt(id, t).sign;
/** the stomach's seat (a cable reel) in the nerve city (world, its top) */
export const TYPER_SEAT_AT: V3 = at(NERVE, TYPER_L[0], 0.42, TYPER_L[2]);

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { back: new THREE.Group(), hq: new THREE.Group(), gut: new THREE.Group(), nerve: new THREE.Group() };
  private nerve = new NerveProps();
  private gut = new GutProps();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.back.position.set(...BACK); G.hq.position.set(...HQ); G.gut.position.set(...GUT); G.nerve.position.set(...NERVE);
    G.back.add(new BackProps().root); G.hq.add(new HqProps().root); G.gut.add(this.gut.root); G.nerve.add(this.nerve.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "nerve") this.nerve.update(id, t, sbSignAngle(id, t));
    if (place === "gut") this.gut.update(id, t);
  }
}
