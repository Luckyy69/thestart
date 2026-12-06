// OWNER: agent b (interior). THE GAG MACHINES of "Blind Spot" (pure functions of (id, t); place = SHOTS[id - 1].place). Technique: finger's
// / weight's body_mat Batch (vertex-coloured merged painted parts, a self-glow so they read in dark looks) + body_art crisp Dyn canvases
// (redraw only when their content key changes). Everything in WORLD coordinates (the groups stay at the origin). frustumCulled = false.
//   THE HOLE (street; shots 1-2, 10; body_hole.ts): a RAGGED black blot at HOLE_L facing BEAN's eye (+z), radius HOLE_R: pure matte black
//     inside (BS_PAL hole, a faint deep-violet inner sheen so it reads as a HOLE, not a sticker), a torn, inked, slightly frayed rim (8-10
//     soft points), floating with a tiny idle bob; it WOBBLES like jelly on hookAt.wob (a radial wave round the rim on hookAt.wph: never a
//     scale pop) and DIMPLES where the fingertip pushes in (hookAt.dip: the rim stretches inward round pokeTip, the fingertip VANISHES inside:
//     the hole's black is drawn IN FRONT of the finger's tip: a depth trick or a stencil; the cast's finger card ends at the rim), a "plop"
//     snap back on the pull-out (20). NO glow, no haze in front of it (lightfx guards it). In 10 it is behind the floating PATCH (props)
//     until the patch falls (940-952), then fully open + still by 952 (THE LOOP: identical to frame 0's hole at 960).
//   THE SENSOR CROWD (eye; shot 5; body_crowd.ts): THOUSANDS of tiny sensor beans on the stadium TIERS (sets ledges: TIER_Y0 + k TIER_DY,
//     on the curved wall), INSTANCED sprite cards (a few drawings: RODS = slim tall violet beans holding up a little round light-catching
//     DISH on a stick; CONES = round little beans in red / green / blue overalls holding a bigger DISH; their wires run down into the wall),
//     facing the pupil light, each with its own slow idle (a dish tilt, a bob: eyeAt.dph + its seed; never a strobe), packed DENSE (the
//     FOVEA area left of the patch densest), NONE within PATCH_R of OPTIC_L (a crisp, obvious empty circle). The HERO slots (HERO_SENSORS)
//     stay EMPTY here: cast draws those beans big + animated (the peek).
//   THE PLUG (eye; body_plug.ts): a big round SOCKET plate (cream, riveted, inked) at PLUG_L on the patch, THE PLUG HEAD (a fat cream plug
//     body with grip ribs, PLUG_OUT long toward +z) in it, the THICK CABLE (the optic nerve: a braided pink-cream cable, ~0.25 m thick)
//     leaving through the wall behind the socket (a sleeve + a fat bend visible at the socket's edge so "CABLE" reads), hundreds of the
//     crowd's thin WIRES running across the wall into the socket. eyeAt: loose (the plug sits 12 cm OUT of its socket, jiggling on jig
//     frame pairs, little SPARKS at its prongs: fx draws the sparks at plugAt().prong), home (slammed in 433-435), cableWob (the cable
//     wobbles after the CHUNK).
//   THE PROJECTOR + THE BIG SWITCH (cinema; body_proj.ts): an old brass-and-teal cinema PROJECTOR on a stand in the BOOTH (two big film
//     REELS that turn when proj > 0.5: a pure function of t; a lens barrel at PROJ_L aimed at SCREEN_C, the lens glowing on cinemaAt.proj;
//     the EYE CABLE plugged into its back: the same pink-cream braided cable, arriving through the booth wall = continuity with the eye), THE
//     BIG SWITCH on the booth wall at SWITCH_L (a chunky knife switch / lever with a red handle, a brass plate with a drawn "off" moon +
//     "on" sun icon, NO words), thrown on cinemaAt.sw (the projectionist's hand at switchGrip).
//   THE SCREEN PICTURE (cinema; body_screen.ts): the VERTICAL 9:16 picture on SCREEN_C (SCREEN_W x SCREEN_H), self-lit (it IS the light:
//     bright in proj, blank grey-white before 540), a crisp Dyn canvas (<= 2048 high) in SCREEN UV, a cool projector sheen. Content by
//     cinemaAt.slide: 1 "baby" (BEAN's POV from a crib: a mobile of stars over the cot bars, two smiling generic parent bean faces), 2 "kid"
//     (his POV on a bike: handlebars, a park path, a dog), 3 "today" (his POV at a desk: a cup, a window), 4 "street" (THE HOOK's street POV
//     painted: the cobbles, the shops, THE STRIPED AWNING right of the hole, the sky above it, the low sun) - each a painted picture in the
//     house style. THE HOLE in the picture at HOLE_UV (radius HOLE_UVR): holeK = how open (black); the PATCH (PATCH_UVH square): the
//     painted continuation of the picture over the hole (stripes + sky continued PERFECTLY, a faint 1 px seam only in C8paint); in 8 THE
//     PAINT covers exactly what strokeUV has passed (cinemaAt.paint), wet sheen + DRIPS (cinemaAt.drip: 2 drips run down 4-8 cm); in 9 THE
//     PEEL: the patch's top-right corner (PEEL_UV) curls up like a sticker (a bent quad 2 cm in front: its WHITE back + a soft shadow,
//     showing the black hole under it) on cinemaAt.peel, flattened back by 858. A shutter blink (slideK) dims the picture for its 2 frames.
//     In C9full the picture fills the frame: it must be SHARP (<= 2048 canvas, mipmaps, no blur), and read as frame 0's view.
// Generic, no logos or brands, no real places. NOTHING pops: every change eases (the plug, the switch, the paint, the peel); the slides
// change only under the shutter blink.
// BUILT (agent b): body_hole.ts (HoleMesh), body_crowd.ts (Crowd), body_plug.ts (Plug), body_proj.ts (Projector + the switch),
// body_screen.ts + body_slides.ts (ScreenPicture). Contracts below unchanged.
import * as THREE from "three";
import {
  SHOTS, STREET, EYE, CINEMA, V3, Place, HOLE_L, HOLE_R, PLUG_L, PLUG_OUT, OPTIC_L, PATCH_R, RET_Z, TIER_Y0, TIER_DY, PROJ_L, SWITCH_L,
  SCREEN_C, SCREEN_HOLE, hookAt, eyeAt, cinemaAt, endAt, inHook, inEye, inCinema, pokeTip,
} from "./story";
import { applyDbg } from "./body_kit";
import { HoleMesh } from "./body_hole";
import { Crowd } from "./body_crowd";
import { Plug } from "./body_plug";
import { Projector } from "./body_proj";
import { ScreenPicture } from "./body_screen";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** THE HOLE (world): centre, radius, wobble (0..1) + on (drawn) at (id, t). Its face points +z (toward BEAN's eye / the POV). */
export const HOLE_AT: V3 = at(STREET, ...HOLE_L);
export const holeAt = (id: number, t: number): { c: V3; r: number; wob: number; on: boolean } => {
  const H = hookAt(id, t);
  return { c: HOLE_AT, r: HOLE_R, wob: H.wob, on: inHook(id) || id === 10 };
};
/** THE HERO SENSOR slots (world soles on the tiers at the patch's left + right rims): the crowd leaves them empty, cast draws these 3
 *  sensor beans big + animated (they peek into the empty patch on eyeAt.peek) */
// (QA-B fix 5) the old slots (x 0.23 / 2.95 on tier 4, x 2.23 on tier 7) sat outside the C5wall frame or FLOATED over the bare patch: the
// heroes stand ON real ledges inside the C5wall frame: one on tier 1 (the crowd's front row: retWallZ + 0.12) peeking up from under
// the catwalk (x 0.8)
const LEDGE_Y_B = 1.45; // story LEDGE_Y (the catwalk top)
const heroSole = (x: number, k: number): V3 => { const y = TIER_Y0 + k * TIER_DY; return at(EYE, x, y, RET_Z + 0.07 * (x - OPTIC_L[0]) ** 2 + 0.13); };
// two curious ones have climbed onto the catwalk's right end (beside the plug's cable, clear of the fixer's board) to stare at the patch
export const HERO_SENSORS: V3[] = [heroSole(0.8, 1), at(EYE, 1.98, LEDGE_Y_B, -5.45), at(EYE, 2.18, LEDGE_Y_B, -5.47)];
void PATCH_R;
/** THE PLUG (world) at (id, t): face = the centre of the plug head's outer face (its grip end), prong = where the sparks fly (the gap
 *  between the plug + the socket while loose), out = how far it sticks out of the socket (m) */
export const PLUG_AT: V3 = at(EYE, ...PLUG_L);
const PLUG_LOOSE = 0.24;
export const plugAt = (id: number, t: number): { face: V3; prong: V3; out: number } => {
  // (QA fix A3) the loose plug hangs 24 cm out of its socket (the prongs bare in the gap): the slam HOME reads side-on
  const E = eyeAt(id, t), out = PLUG_OUT + PLUG_LOOSE * E.loose * (1 - E.home) + 0.008 * E.jig * E.loose;
  return { face: at(PLUG_AT, 0, 0, out), prong: at(PLUG_AT, 0.14, 0.12, 0.06 + PLUG_LOOSE * E.loose), out };
};
/** THE PROJECTOR's lens (world) + its glow (0..1) at (id, t): lightfx starts the beam here */
export const PROJ_AT: V3 = at(CINEMA, ...PROJ_L);
export const projLens = (id: number, t: number): { c: V3; on: number } => ({ c: PROJ_AT, on: cinemaAt(id, t).proj });
/** THE BIG SWITCH: its pivot (world) + the grip of its handle at (id, t) (the projectionist's hand is drawn here) */
export const SWITCH_AT: V3 = at(CINEMA, ...SWITCH_L);
export const SWITCH_LEN = 0.6; // (QA-B fix 7) a BIG switch (was 0.42: ~3 % of the frame)
export const switchGrip = (id: number, t: number): V3 => {
  const a = -0.35 + 2.95 * cinemaAt(id, t).sw; // rad from straight UP, + = toward screen-right in C6turn: up (off) -> pulled DOWN (on), in the booth wall's plane
  return at(SWITCH_AT, -SWITCH_LEN * Math.sin(a), SWITCH_LEN * Math.cos(a), -0.06);
};
/** THE SCREEN (world centre of the picture) + its picture's hole state: open (0..1 black visible), paint (0..1 covered), peel (0..1) */
export const SCREEN_AT: V3 = at(CINEMA, ...SCREEN_C);
export const screenHoleAt = (id: number, t: number): { c: V3; open: number; peel: number } => {
  const C = cinemaAt(id, t);
  return { c: SCREEN_HOLE, open: C.holeK * (1 - C.paint), peel: C.peel };
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { street: new THREE.Group(), eye: new THREE.Group(), cinema: new THREE.Group() };
  private hole = new HoleMesh(); private crowd = new Crowd(HERO_SENSORS); private plug = new Plug(PLUG_AT);
  private proj = new Projector(PROJ_AT, SWITCH_AT, SWITCH_LEN); private pict = new ScreenPicture(SCREEN_AT);
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.street.add(this.hole.mesh);
    G.eye.add(this.crowd.mesh, this.plug.root);
    G.cinema.add(this.proj.root, this.pict.mesh);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "street") {
      const Ho = holeAt(id, t);
      this.hole.mesh.visible = Ho.on;
      if (Ho.on) this.hole.update(id, t, Ho.c, Ho.r, cam, inHook(id) ? pokeTip(id, t) : null);
    }
    if (inEye(id)) { this.crowd.update(id, t); this.plug.update(id, t, plugAt(id, t).out); }
    if (inCinema(id)) { this.proj.update(id, t, switchGrip(id, t)); this.pict.update(id, t); }
  }
}
