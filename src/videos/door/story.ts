// "The Door Did It" (the doorway effect: why you forget what you came into a room for): Bean Stories short #22, timed to
// ~/door-short/voice/words.json (106 words, voice "Liam", last word "forgets." ends 34.82 s, voice.wav 35.02 s = 1050
// frames). TOTAL 1086 frames = voice + ~1.2 s (the button: the pixel door on the TV WINKS, BEAN side-eyes it).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Walking through a door makes you forget things.
// It's not you. It's the door."), climbs to ONE twist: it even works in VIDEO GAMES (a door on a SCREEN still wipes your
// brain). 2 CAMERA very few cuts: travel, LAND, then the key word is said while still; continuous glides + portal
// transitions. 3 LIGHT low sun, long shadows, blue shade, haze; the light CHANGES when the story turns (the cool evening
// blue living room on "Now the weird part"). 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: ONE hard
// cut (545, "That's why you're standing in the kitchen"), meme fully on 637 ("What was I doing?!" 638-672).
// Facts (SCRIPT.md): walking through a doorway increases forgetting vs walking the SAME distance inside one room
// (Radvansky & Copeland 2006; Radvansky, Krawietz & Tamplin 2011). Event Horizon Model: a doorway is an "event boundary";
// the old event is filed away out of working memory, so its details (your goal) get harder to retrieve. It also happened
// in virtual environments: doors on a computer screen (Radvansky & Copeland 2006; Radvansky et al. 2011, Exp 1).
// Watermark + captions on (Door.tsx). World units metres. PLACES (each its own world offset):
//   HOUSE (500,0,0)   the HALLWAY + the KITCHEN, one dollhouse cutaway set at GOLDEN HOUR (shots 1, 3). Floor y 0, back
//                    wall front face z -1.0, ceiling 2.5, open front (cameras z 0.6..4.5). HALLWAY x -4.2..-0.06 (a
//                    runner rug, a hall window on the back wall at x -2.6 letting the low sun in). The PARTITION wall at x
//                    0 (x -0.06..0.06, z -1.0..+0.4) with the kitchen DOORWAY (DOORWAY_L: an opening z -0.9..-0.05, 2.05
//                    high, a lintel above it; the front stub z -0.05..+0.4 stays). The DOOR (props) is hinged at the back
//                    jamb on the HALL side (DOOR_HINGE_L) and stands OPEN flat against the hall back wall (x -0.93..-0.08,
//                    face +z): its SMUG FACE at DOOR_FACE_L. KITCHEN x 0.06..4.0 (tiles, counters + sink under a window
//                    on the back wall, fridge); its right wall x 4.0 holds a deep wall CUPBOARD (opening CUP_L facing -x,
//                    interior x 3.5..4.0): the shot 3 camera sits INSIDE it looking out (-x) at BEAN (BEAN_K_L, card yaw
//                    +PI/2) with the kitchen + the doorway + the hall behind him; for shot 3 only the kitchen gets a FRONT
//                    wall at z +0.55 (sets hides it in shot 1). BEAN walks along z BEAN_WALK_Z.
//   EDIT  (2000,0,0)  INSIDE BEAN'S BRAIN: the film EDITING ROOM (shot 2, one continuous place 140-545). A cosy retro cutting
//                    room in a brain: floor y 0, back wall face z -2.2, ceiling 3.4 (a pink brain-fold vault), open front
//                    (cameras z 0.5..5). Stations left -> right: the flatbed DESK + the giant upright REEL (REEL_L, portal 0
//                    in face), the FILM STRIP running along a roller table and off through an ARCH in the back wall into
//                    forever (ARCH_L), the giant SCISSORS (CUT_L), the DOOR CLAPPERBOARD (CLAP_L), the big SAVE button
//                    (SAVE_L), the MONITOR with the browser tab "GET SPOON" (TAB_L). The EDITOR scoots between them on a
//                    rolling chair (ED_STOPS).
//   LAB   (3000,0,0)  THE LAB (shot 4): two TEST LANES side by side running AWAY from the camera (z +0.9 START -> z -2.1 the
//                    SPOON pedestal): lane A (x -0.5, NO door) and lane B (x +0.5) where a DOOR frame drops in at z -0.6
//                    (LAB_DOOR_L). A low glass divider at x 0. Back wall z -2.6 with the banner/whiteboard BOARD_L (portal
//                    1 in face) and high windows (low sun). Two scientists at the back corners (SCI_L). Cameras z 1..4.
//   ROOM  (0,0,0)     the asleep LIVING ROOM (sets_room.ts) at DUSK (shot 5, THE TURN): BEAN sits on the rug gaming
//                    (BEAN_SIT_L), a cereal bowl with NO spoon beside him (BOWL_L), the TV (TV_L / TV_N) shows his side-
//                    scrolling game; the pixel DOOR on the screen at GDOOR_L (portal 2 in face).
import { W } from "./words";
export { W, WF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1086;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const ROOM: V3 = [0, 0, 0];
export const HOUSE: V3 = [500, 0, 0];
export const EDIT: V3 = [2000, 0, 0];
export const LAB: V3 = [3000, 0, 0];

/** named beat FRAMES (audio cues + key gags). All derived from W: never hard-code seconds elsewhere. */
export const BEAT = {
  march: 0,                          // 0-36 BEAN MARCHES down the hallway (left -> right), thought bubble "GET SPOON" bobbing over him
  door: fr(W.door),                  // 20: "door": he reaches the open doorway (the camera has landed)
  bonk: fr(W.forget) - 2,            // 35: the bubble BONKS the door lintel ...
  pop: fr(W.forget),                 // 37: ... and POPS ("forget"): poof, a little spoon drops out and vanishes
  stop: fr(W.things) + 10,           // 56: BEAN skids to a stop in the kitchen, blank (one feeling: blank)
  huh: fr(W.its),                    // 71: "It's not you": BEAN, blank, a tiny "?" (he pats his pockets)
  smirk: fr(W.its2),                 // 102: "It's the door": the DOOR's smug face opens its eyes, smirks
  wink: fr(W.door2),                 // 112: the door WINKS at the camera (ting!)
  empty: 116,                        // 116: an EMPTY thought bubble ("...") over BEAN; portal 0 dives into it (122-152)
  reel: 146,                         // 146 landed on the giant REEL in the brain's editing room ("brain" 148)
  movie: fr(W.movie),                // 200: "one long movie": the film strip runs off through the arch FOREVER
  snip: fr(W.cuts),                  // 228: SNIP: the giant scissors cut the strip
  scenes: fr(W.scenes),              // 245: the cut pieces flutter up onto the SCENES rail (labelled scenes)
  slate: fr(W.door3),                // 288: "a door": the DOOR CLAPPERBOARD swings round to camera
  clap: fr(W.change),                // 310: "scene change": CLAP!
  newroom: fr(W.new),                // 331: "New room": the slate's chalk flips to SCENE 2: KITCHEN
  clap2: fr(W.scene2),               // 356: "new scene": CLAP again
  hits: fr(W.hits),                  // 405: the editor slams the giant SAVE button
  saved: fr(W.save2),                // 411: "save": the floppy squishes, "SAVED ✓"
  closes: fr(W.closes),              // 444: the cursor clicks the X on the "GET SPOON" tab
  tab: fr(W.tab),                    // 467: the tab shrinks and goes POOF
  ghost: fr(W.including),            // 489-535: the little spoon's GHOST floats up out of the poof and waves bye-bye
  cut: fr(W.thats),                  // 545: THE ONE HARD CUT: the kitchen, seen from INSIDE the open cupboard: BEAN staring in
  hands: fr(W.holding),              // 592: "holding nothing": he looks down at his empty hands, palms up
  peakFace: fr(W.what) - 1,          // 637: THE PEAK: the MEME face fully on ("What was I doing?!" 638-672)
  shut: 670,                         // 670-678 the cupboard doors swing SHUT on the camera; portal 1 (676-706) -> the lab
  tested: fr(W.tested),              // 693: "Scientists tested it": the scientists click their stopwatches
  tape: fr(W.distance),              // 726: "Same distance": two tape measures zip out along both lanes ("3 m" = "3 m")
  walkA: fr(W.no) - 8,               // 735-774 lane A (no door): the lab bean walks to the spoon
  gotA: fr(W.remember),              // 780: "remember": it grabs the spoon, holds it up: big green ✓
  drop: fr(W.door5) + 3,             // 823: "Add a door": a door frame DROPS into lane B (THUNK, dust)
  popB: fr(W.forget2),               // 840: lane B bean walks through the door: its bubble POPS: big red ✗
  portal2: 852,                      // 852-886 push INTO lane B's doorway -> (dissolve 863-877) -> the pixel door on the TV
  turn: fr(W.now),                   // 877: THE TURN "Now the weird part": evening BLUE living room, the TV game glowing
  games: fr(W.games),                // 945: wide: BEAN on the rug gaming, his bubble "GET SPOON" (a cereal bowl, no spoon)
  gdoor: fr(W.door6),                // 984: on the TV his little pixel hero walks through a pixel DOOR
  bubPop: fr(W.forgets),             // 1028: "forgets": BEAN's OWN bubble POPS
  stare: fr(W.forgets) + 10,         // 1038: he stares down at the controller in his hands, suspicious
  gwink: 1056,                       // 1056: BUTTON: the pixel door on the TV grows a smug face and WINKS (ting!)
  side: 1066,                        // 1066: BEAN slowly side-eyes the TV; hold to the end
} as const;

export const FLASHES: number[] = [BEAT.peakFace]; // the MEME punch (one decaying flash, no strobe)

export type Look = "hall" | "edit" | "poof" | "kitchen" | "peak" | "lab" | "dusk";
export type Place = "house" | "edit" | "lab" | "room";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 140, look: "hall", place: "house", light: "golden" },     // HOOK (golden hallway): BEAN marches with a "GET SPOON" bubble, "Walking through a door makes you forget things" (0-60): the bubble BONKS the lintel and POPS (37); "It's not you" (71-90) BEAN blank; "It's the door" (102-125) the open DOOR's smug face, WINK (112); PORTAL 0: push into the empty bubble over BEAN
  { id: 2, a: 140, b: 545, look: "edit", place: "edit", light: "golden" },     // THE BRAIN'S EDITING ROOM (one continuous place): out of the giant REEL "Your brain doesn't save your day" (142-180); "as one long movie" (182-215) the strip runs off FOREVER; "It cuts it into scenes" (223-260) SNIP + the scenes rail; "And a door is a scene change" (280-320) the door CLAPPERBOARD, CLAP; "New room, new scene" (331-360) CLAP 2; "So your brain hits save..." (388-430) the giant SAVE; "and closes the old tab" (438-480) the "GET SPOON" tab, X, POOF (LOOK edit -> poof); "Including the thing you came in for" (489-535) the spoon ghost waves bye
  { id: 3, a: 545, b: 686, look: "kitchen", place: "house", light: "day" },    // THE PEAK (ONE HARD CUT, from INSIDE the cupboard): "That's why you're standing in the kitchen" (545-590) BEAN staring in; "holding nothing" (592-625) empty hands; "What was I doing?!" (638-672) MEME (LOOK kitchen -> peak -> kitchen); the cupboard doors SHUT on us; PORTAL 1
  { id: 4, a: 686, b: 870, look: "lab", place: "lab", light: "golden" },       // THE LAB: off the whiteboard "Scientists tested it" (677-715); "Same distance, no door" (719-760) lane A; "people remember" (771-805) ✓; "Add a door" (812-830) the door drops into lane B; "they forget" (833-865) POP ✗; PORTAL 2: push into lane B's doorway
  { id: 5, a: 870, b: 1086, look: "dusk", place: "room", light: "golden" },    // THE TURN (the evening-blue living room): out of the pixel door on the TV: "Now the weird part" (877-910); "It even works in video games" (915-960) BEAN gaming, "GET SPOON" bubble; "Walk through a door on a screen" (968-1000) the pixel hero goes through the door; "and your brain still forgets" (1004-1050) BEAN's bubble POPS; he stares at the controller; the pixel door WINKS (1056); side-eye; hold
];
/** dissolve lengths (frames) INTO shot id. 3 = the hard cut (no entry). */
export const XFADE: Record<number, number> = { 2: 12, 4: 14, 5: 14 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["edit", "poof", 440, 462, "edit"],          // "closes the old tab": the warm projector light drains to a cool, dim, forgetful grey-blue
  ["kitchen", "peak", 633, 638, "house"],      // "What was I doing?!": the pop-art MEME light
  ["peak", "kitchen", 672, 682, "house"],      // ... back to the golden kitchen as the doors shut
];
/** shots that share another shot's (frozen) sun so a cut / continuous camera never sees the sun jump */
export const SUN_FROM: Record<number, number> = { 3: 1 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;

// ---------------- story state (pure functions of id, t) ----------------
const ramp = (t: number, t0: number, d: number) => smooth((t - t0) / d);
const T = (f: number) => f / FPS;
const pulse = (t: number, t0: number, up: number, hold: number, down: number) => ramp(t, t0, up) * (1 - ramp(t, t0 + up + hold, down));
/** 0/1 pulse train of `hz` between t0 and t1 (for two-drawing alternations: never a per-frame strobe) */
export const beat2 = (t: number, t0: number, t1: number, hz: number) => (t >= t0 && t < t1 ? (Math.floor((t - t0) * hz * 2) % 2 === 0 ? 1 : 0) : 0);

/** shot 1 the hook. x = BEAN's soles x (local to HOUSE, z BEAN_WALK_Z): he marches at 1.6 m/s, reaches the doorway (x 0)
 *  at 1.2 s and skids to a stop at x 0.56 (~f57). step (0..1 the march cycle phase, 2.2 cycles/s; frozen when stopped),
 *  moving (0..1), bonk (0..1 pulse: the bubble squashes against the lintel), pop (0..1 the bubble POPS: poof), blank (0..1
 *  BEAN's blank stare after the stop), huh ("It's not you": a tiny "?", he pats his pockets), smirk (0..1 the DOOR's face
 *  wakes up: eyes open, smug smile), wink (0..1 pulse: the door's wink on "door"), empty (0..1 the EMPTY thought bubble
 *  "..." over BEAN = the portal 0 out face) */
const WALK_V = 1.6, WALK_T1 = 1.2, WALK_D = 0.7;
export const hookAt = (id: number, t: number) => {
  if (id !== 1) return { x: 0, step: 0, moving: 0, bonk: 0, pop: 0, blank: 0, huh: 0, smirk: 0, wink: 0, empty: 0 };
  const tau = clamp01((t - WALK_T1) / WALK_D) * WALK_D;
  const x = t < WALK_T1 ? -WALK_V * WALK_T1 + WALK_V * t : WALK_V * tau - (WALK_V / (2 * WALK_D)) * tau * tau;
  const moving = t < WALK_T1 ? 1 : 1 - tau / WALK_D;
  const tStep = t < WALK_T1 ? t : WALK_T1 + tau - (tau * tau) / (2 * WALK_D);
  return {
    x, step: (tStep * 2.2) % 1, moving,
    bonk: pulse(t, W.forget - 0.1, 0.05, 0.02, 0.03), pop: ramp(t, W.forget - 0.02, 0.1),
    blank: ramp(t, W.things - 0.1, 0.25), huh: pulse(t, W.its - 0.1, 0.2, W.its2 - W.its - 0.3, 0.2),
    smirk: ramp(t, W.its2 - 0.1, 0.3), wink: pulse(t, W.door2 - 0.04, 0.06, 0.12, 0.08), empty: ramp(t, T(BEAT.empty), 0.2),
  };
};
/** the EDITOR's rolling-chair stops in the editing room (soles, local to EDIT; [frame he ARRIVES, x, z]): he zooms between
 *  them (10-frame scoots, while the camera glides) */
export const ED_STOPS: [number, number, number][] = [[140, -2.35, -0.35], [214, -1.85, -0.5], [272, 0.8, -0.6], [380, 2.35, -0.4], [432, 3.55, -0.75]];
/** shot 2 the editing room: spin (reel turn speed multiplier: fast during "one long movie"), unroll (0..1 the strip runs
 *  off FAST, "forever"), snip (0..1 the scissors blades close: 1 = cut, on "cuts"), scenes (0..1 the cut pieces flutter up
 *  onto the SCENES rail), slate (0..1 the door clapperboard swings round to camera), sticks (0..1 the clapper sticks OPEN;
 *  0 = clapped shut: claps on "change" and "scene"), newroom (0..1 the slate's chalk flips SCENE 1: HALLWAY -> SCENE 2:
 *  KITCHEN), press (0..1 the giant SAVE button pushed down), saved (0..1 "SAVED ✓"), cursor (0..1 the mouse cursor travels
 *  to the tab's X), close (0..1 the "GET SPOON" tab shrinks into a POOF), ghost (0..1 the spoon's ghost floats up, waves
 *  bye, fades) */
export const editAt = (id: number, t: number) => (id === 2 ? {
  spin: 1 + 2.5 * pulse(t, W.one - 0.3, 0.3, W.movie + 0.5 - W.one, 0.4), unroll: pulse(t, W.one - 0.3, 0.3, W.movie + 0.5 - W.one, 0.4),
  snip: ramp(t, W.cuts - 0.1, 0.1), scenes: ramp(t, W.scenes - 0.2, 0.55),
  slate: ramp(t, W.door3 - 0.2, 0.3),
  sticks: Math.max(ramp(t, W.and - 0.2, 0.25) * (1 - ramp(t, W.change - 0.06, 0.06)), ramp(t, W.new + 0.2, 0.25) * (1 - ramp(t, W.scene2 - 0.06, 0.06))),
  newroom: ramp(t, W.new - 0.1, 0.25), press: pulse(t, W.hits - 0.05, 0.1, 0.35, 0.2), saved: ramp(t, W.save2, 0.2) * (1 - ramp(t, W.and2 - 0.1, 0.3)),
  cursor: ramp(t, W.and2 - 0.15, W.closes - W.and2 + 0.1), close: ramp(t, W.old - 0.1, W.tab + 0.15 - W.old), ghost: ramp(t, W.including - 0.1, W.for + 0.4 - W.including),
} : { spin: 0, unroll: 0, snip: 0, scenes: 0, slate: 0, sticks: 0, newroom: 0, press: 0, saved: 0, cursor: 0, close: 0, ghost: 0 });
/** shot 3 THE PEAK (the kitchen from inside the cupboard): hands (0..1 he looks down at his empty hands, palms up:
 *  "holding nothing"), meme (0..1 the MEME face: fully on at BEAT.peakFace), buzz (a 0..1 sawtooth for two-drawing
 *  jitter), shut (0..1 the cupboard doors swing SHUT on the camera: the portal 1 out face) */
export const peakAt = (id: number, t: number) => (id === 3 ? {
  hands: ramp(t, W.holding - 0.1, 0.25), meme: ramp(t, T(BEAT.peakFace) - 0.05, 0.05), buzz: ((t * FPS) % 4) / 4,
  shut: ramp(t, T(BEAT.shut), T(8)),
} : { hands: 0, meme: 0, buzz: 0, shut: 0 });
/** shot 4 the LAB: stop (0..1: the scientists click their stopwatches on "tested"), tape (0..1 the tape measures zip out
 *  along both lanes), walkA (0..1 lane A bean: START -> the spoon, laneAz), gotA (0..1 it grabs the spoon + ✓), drop (0..1
 *  the DOOR frame drops into lane B: 1 = landed, THUNK), walkB (0..1 lane B bean: START -> stops blank just past the door,
 *  laneBz; it crosses the door (z -0.6) right on "forget"), popB (0..1 its bubble pops), noB (0..1 the big red ✗) */
export const labAt = (id: number, t: number) => (id === 4 ? {
  stop: ramp(t, W.tested - 0.05, 0.1), tape: ramp(t, W.same - 0.1, W.distance + 0.4 - W.same),
  walkA: clamp01((t - T(BEAT.walkA)) / (W.people + 0.1 - T(BEAT.walkA))), gotA: ramp(t, W.remember - 0.1, 0.2),
  drop: clamp01((t - (W.add - 0.05)) / (T(BEAT.drop) - W.add + 0.05)) ** 2, walkB: clamp01((t - (W.add + 0.25)) / (W.forget2 + 0.15 - W.add - 0.25)),
  popB: ramp(t, W.forget2 - 0.03, 0.1), noB: ramp(t, W.forget2 + 0.25, 0.2),
} : { stop: 0, tape: 0, walkA: 0, gotA: 0, drop: 0, walkB: 0, popB: 0, noB: 0 });
/** the lab beans' z (local to LAB) from labAt.walkA / walkB, so cast, fx and props agree on where they are */
export const laneAz = (walkA: number) => LANE_Z0 + (LANE_Z1 + 0.25 - LANE_Z0) * walkA;
export const laneBz = (walkB: number) => LANE_Z0 + (-0.95 - LANE_Z0) * walkB;
/** shot 5 THE TURN: hero (0..1 the pixel hero's walk across the game screen: 1 = at the pixel door on "door" 984), thru
 *  (0..1 the hero steps INTO the pixel door: gone), bub (0..1 BEAN's "GET SPOON" bubble on), pop (0..1 it POPS on
 *  "forgets"), stare (0..1 BEAN stares down at the controller, suspicious), gface (0..1 the pixel door grows a smug face),
 *  gwink (0..1 its wink pulse), side (0..1 BEAN's slow side-eye at the TV) */
export const turnAt = (id: number, t: number) => (id === 5 ? {
  hero: clamp01((t - T(888)) / (T(BEAT.gdoor) - T(888))), thru: ramp(t, T(BEAT.gdoor), 0.3),
  bub: ramp(t, T(896), 0.3), pop: ramp(t, W.forgets - 0.03, 0.1), stare: ramp(t, T(BEAT.stare), 0.25),
  gface: ramp(t, T(BEAT.gwink) - 0.4, 0.3), gwink: pulse(t, T(BEAT.gwink), 0.1, 0.2, 0.1), side: ramp(t, T(BEAT.side), 0.35),
} : { hero: 0, thru: 0, bub: 0, pop: 0, stare: 0, gface: 0, gwink: 0, side: 0 });

// ---------------- contract points (local to their place) ----------------
/** HOUSE: BEAN's walk line (soles z), the kitchen DOORWAY in the partition at x 0 (opening z0..z1, height h), the DOOR's
 *  hinge (on the hall side of the back jamb; the door stands open flat against the hall back wall, face +z), its width +
 *  height, its SMUG FACE centre, the EMPTY bubble over the stopped BEAN (portal 0 out face, EMPTY_D across, facing +z) */
export const BEAN_WALK_Z = -0.45;
export const DOORWAY_L = { x: 0, z0: -0.9, z1: -0.05, h: 2.05 };
export const DOOR_HINGE_L: V3 = [-0.08, 0, -0.93];
export const DOOR_W = 0.85, DOOR_H = 2.0;
export const DOOR_FACE_L: V3 = [-0.5, 1.35, -0.9];
export const EMPTY_L: V3 = [0.56, 1.84, -0.45];
export const EMPTY_D = 0.22;
/** HOUSE (shot 3): BEAN's soles in the kitchen (card yaw +PI/2: facing +x, into the cupboard = the camera); the CUPBOARD
 *  opening (centre, width along z, height; it faces -x into the kitchen; interior x 3.5..4.0) */
export const BEAN_K_L: V3 = [2.5, 0, -0.35];
export const CUP_L: V3 = [3.5, 1.42, -0.35];
export const CUP_W = 0.62, CUP_H = 0.52;
/** EDIT: the giant REEL (face centre, facing +z, REEL_D across: portal 0 in face), the scissors' cutting point on the
 *  strip, the ARCH where the strip runs off into forever, the door CLAPPERBOARD centre, the SAVE button top centre, the
 *  browser TAB window centre on the monitor (facing +z) */
export const REEL_L: V3 = [-3.3, 1.75, -1.35];
export const REEL_D = 0.9;
export const CUT_L: V3 = [-1.2, 0.95, -1.0];
export const ARCH_L: V3 = [0.0, 0.95, -2.2];
export const CLAP_L: V3 = [1.5, 1.35, -1.2];
export const SAVE_L: V3 = [3.0, 1.05, -0.8];
export const TAB_L: V3 = [4.3, 1.95, -2.15];
/** LAB: lane centres x, START z, SPOON z, lane width; lane B's DOOR (floor centre of the frame, opening w x h, facing +z:
 *  the portal 2 out face is the opening centre); the BOARD on the back wall (centre, width: portal 1 in face); the
 *  scientists' soles */
export const LANE_X = [-0.5, 0.5];
export const LANE_Z0 = 0.9, LANE_Z1 = -2.1, LANE_W = 0.8;
export const LAB_DOOR_L: V3 = [0.5, 0, -0.6];
export const LAB_DOOR_W = 0.55, LAB_DOOR_H = 1.1;
export const BOARD_L: V3 = [0, 2.15, -2.58];
export const BOARD_W = 1.4;
export const SCI_L: V3[] = [[-1.35, 0, -2.15], [1.35, 0, -2.15]];
/** ROOM: BEAN sitting on the rug (seat, card yaw FIXED 0), the cereal bowl with NO spoon on the rug, the TV (screen
 *  centre, unit normal), the pixel DOOR on the game screen (centre, width; drawn by props EXACTLY here: portal 2 in face) */
export const BEAN_SIT_L: V3 = [-0.25, 0, -0.75];
export const BOWL_L: V3 = [0.14, 0, -0.5];
export const TV_L: V3 = [0.6, 0.62, -0.32];
export const TV_N: V3 = [-0.38, 0, 0.925];
/** the TV screen's basis: r = screen right, u = up, n = TV_N */
export const TV_R: V3 = [TV_N[2], 0, -TV_N[0]];
/** pixel-door offset on the screen (metres from the screen centre, along TV_R / up) */
export const GDOOR_UV: [number, number] = [0.17, -0.035];
export const GDOOR_L: V3 = [TV_L[0] + TV_R[0] * GDOOR_UV[0] + TV_N[0] * 0.004, TV_L[1] + GDOOR_UV[1], TV_L[2] + TV_R[2] * GDOOR_UV[0] + TV_N[2] * 0.004];
export const GDOOR_W = 0.06;

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Ro = at(ROOM), Ho = at(HOUSE), Ed = at(EDIT), La = at(LAB);
// RULE 2: every move is a glide (CAMS) or a RIDE that LANDS before its key word. Key-word frames: door 20 forget 37 |
// not you 78 | door 112 | brain 148 save 165 | movie 200 | cuts 228 scenes 245 | door 288 change 310 | new room 331 new
// scene 350 | save 411 | closes 444 tab 467 | came in for 516 | kitchen 580 nothing 602 | WHAT WAS I DOING 638 (PEAK) |
// tested 693 | distance 726 no door 748 | remember 780 | door 820 forget 840 | weird 887 | video games 937 | door 984 |
// still 1021 forgets 1028.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- PORTALS: a push INTO a flat face that continues, across the dissolve, as a push toward a matching face in the
// next place. Both cameras ride the SAME normalised dolly line (offset u0 from the face centre in units of the face's
// width, expressed in each face's own basis: r = screen right, u = screen up, n = the face normal toward the camera),
// so the two faces sit at the SAME screen position at the SAME screen size on every frame of the dissolve. One glide
// k: 1 -> kEnd over [f0, f1] (rest at both ends; the dissolve sits in the middle); the outgoing shot uses it up to its
// last rendered frame, the incoming shot from its first.
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };            // a face looking +z (the camera in front)
const CUPB: Basis = { r: [0, 0, -1], u: [0, 1, 0], n: [1, 0, 0] };            // the cupboard opening seen from INSIDE (camera at +x looking -x)
const TVB: Basis = { r: TV_R, u: [0, 1, 0], n: TV_N };                        // the TV screen
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; f1: number; kEnd: number; fov: number; u0: V3; dir: V3; out: Face; inn: Face; top?: V3 };
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const inB = (v: V3, b: Basis): V3 => [dot(v, b.r), dot(v, b.u), dot(v, b.n)];
const ofB = (v: V3, b: Basis): V3 => [v[0] * b.r[0] + v[1] * b.u[0] + v[2] * b.n[0], v[0] * b.r[1] + v[1] * b.u[1] + v[2] * b.n[1], v[0] * b.r[2] + v[1] * b.u[2] + v[2] * b.n[2]];
const mkPortal = (f0: number, f1: number, kEnd: number, rest: CK, out: Face, inn: Face): Portal => ({
  f0, f1, kEnd, fov: rest.fov, out, inn,
  u0: inB([(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w], out.b),
  dir: inB([rest.look[0] - rest.pos[0], rest.look[1] - rest.pos[1], rest.look[2] - rest.pos[2]], out.b),
});
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side];
  let u0 = Q.u0, dir = Q.dir;
  if (Q.top) { // the dolly line swings up to `top` (face basis) as it closes in, ending aimed at the face centre
    const s = smooth(Math.sqrt(clamp01((1 - k) / (1 - Q.kEnd)))), L = Math.hypot(...Q.u0), a = nrm(Q.u0), b = nrm(Q.top);
    const m = nrm([a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s]);
    u0 = [m[0] * L, m[1] * L, m[2] * L];
    const dv = nrm(Q.dir), dl = Math.hypot(...Q.dir);
    const e = nrm([dv[0] - (dv[0] + m[0]) * s, dv[1] - (dv[1] + m[1]) * s, dv[2] - (dv[2] + m[2]) * s]);
    dir = [e[0] * dl, e[1] * dl, e[2] * dl];
  }
  const d = ofB(u0, o.b), v = ofB(dir, o.b);
  const pos: V3 = [o.c[0] + o.w * k * d[0], o.c[1] + o.w * k * d[1], o.c[2] + o.w * k * d[2]];
  return K(f, pos, [pos[0] + v[0], pos[1] + v[1], pos[2] + v[2]], Q.fov);
};
const portalK = (Q: Portal, f: number) => 1 + (Q.kEnd - 1) * glide((f - Q.f0) / (Q.f1 - Q.f0));
// ---- shot 1: the hook (the hallway + doorway, cameras in front z 1..3, looking -z) ----
const C1hall = (f: number) => K(f, Ho(-1.35, 1.25, 2.6), Ho(-1.3, 1.05, -0.5), 50);                                   // tracking BEAN marching in from the left (bubble over him)
const C1door = (f: number, d = 0) => K(f, Ho(-1.9, 1.3 - 0.03 * d, 2.75 - 0.12 * d), Ho(0.3, 1.15, -0.6), 54);      // (cam) a touch from the hall side: the casing + the open door left, the kitchen through the doorway right: "forget" (37)
const C1you = (f: number, d = 0) => K(f, Ho(0.5, 1.3, 1.75 - 0.1 * d), Ho(0.52, 1.2, -0.45), 50);                     // BEAN, blank: "It's not you" (78)
const C1two = (f: number, d = 0) => K(f, Ho(-0.3, 1.35, 2.5 - 0.06 * d), Ho(0.0, 1.3, -0.65), 56);                     // (cam) two-shot, a touch from the hall side: the SMUG DOOR (left) + blank BEAN (right): "It's the door" (112)
const C1bub = (f: number) => K(f, Ho(0.35, 1.62, 1.35), Ho(...EMPTY_L), 50);                                          // onto the empty bubble over BEAN (portal 0 rest pose)
const PORTAL0 = mkPortal(127, 152, 0.3, C1bub(122), { id: 1, c: Ho(...EMPTY_L), w: EMPTY_D, b: FRONT }, { id: 2, c: Ed(...REEL_L), w: REEL_D, b: FRONT });
// ---- shot 2: the brain's editing room (stations left -> right; cameras in front, z 0.8..2.8) ----
const C2desk = (f: number, d = 0) => K(f, Ed(-2.85, 1.55, 2.5 - 0.1 * d), Ed(-2.85, 1.25, -1.0), 52);               // the desk, the giant reel turning, the editor: "doesn't save your day" (165)
const C2long = (f: number, d = 0) => K(f, Ed(-0.45 + 0.05 * d, 1.35, 2.6 - 0.15 * d), Ed(0.0, 0.95, -8.0), 46);      // along the strip through the ARCH into forever: "one long movie" (200)
const C2cut = (f: number, d = 0) => K(f, Ed(-1.55, 1.5, 1.8 - 0.06 * d), Ed(-1.38, 1.2, -1.0), 54);                    // the scissors over the strip: "cuts" (228) "scenes" (245)
const C2clap = (f: number, d = 0) => K(f, Ed(1.2, 1.45, 1.9 - 0.1 * d), Ed(1.25, 1.25, -1.2), 52);                      // the door clapperboard: "door" (288) "change" (310) "new scene" (356)
const C2save = (f: number, d = 0) => K(f, Ed(2.7, 1.4, 1.75 - 0.08 * d), Ed(2.75, 1.0, -0.8), 52);                    // the giant SAVE button: "hits save" (405-430)
const C2tab = (f: number, d = 0) => K(f, Ed(4.0, 1.6, 1.9 - 0.12 * d), Ed(4.05, 1.55, -2.0), 52);                      // the monitor, the "GET SPOON" tab: "closes" (444) "tab" (467) "came in for" (516)
// ---- shot 3: THE PEAK (the kitchen from INSIDE the cupboard, looking -x at BEAN) ----
const C3cup = (f: number, d = 0) => K(f, Ho(3.92, 1.45, -0.35), Ho(2.5, 1.25 + 0.02 * d, -0.35), 53 - 2 * d);        // BEAN staring in, the kitchen + the doorway behind him: "kitchen" (580) "nothing" (602)
const C3meme = (f: number) => K(f, Ho(3.9, 1.45, -0.35), Ho(2.5, 1.55, -0.35), 52);                                   // the snap-in on the MEME: "What was I doing?!" (638)
const PORTAL1 = mkPortal(676, 706, 0.75, C3meme(676), { id: 3, c: Ho(...CUP_L), w: CUP_W, b: CUPB }, { id: 4, c: La(...BOARD_L), w: BOARD_W * 1.85, b: FRONT }); // (cam) the in face is scaled up: the shut doors fill the lens, so the board lands whole-ish instead of a 0.4 m slice
// ---- shot 4: the lab (lanes running away from the camera) ----
const C4wide = (f: number, d = 0) => K(f, La(0.12, 2.05, 3.7 - 0.12 * d), La(0.04, 0.5, -0.75), 50); // (cam) x 0.12: at x 0 the lens sat IN the glass divider's plane (it smeared over half the frame 736-758)                   // both lanes, the scientists at the back: "no door (748) remember (780) door (820) forget (840)"
const C4door = (f: number) => K(f, La(0.5, 1.05, 1.7), La(0.5, 0.6, -0.6), 50);                                       // onto lane B's doorway (portal 2 rest pose)
const PORTAL2 = mkPortal(BEAT.portal2, 886, 0.35, C4door(BEAT.portal2), { id: 4, c: La(LAB_DOOR_L[0], LAB_DOOR_L[1] + LAB_DOOR_H / 2, LAB_DOOR_L[2]), w: LAB_DOOR_W, b: FRONT }, { id: 5, c: Ro(...GDOOR_L), w: GDOOR_W, b: TVB });
// ---- shot 5: THE TURN (the living room at dusk) ----
const C5wide = (f: number, d = 0, sx = 0) => K(f, Ro(0.1 + sx, 1.02, 2.35 - 0.1 * d), Ro(0.06 + sx, 0.72, -0.6), 52);                  // BEAN on the rug gaming + the TV: "video games" (937), the wink (1056)
const C5tv = (f: number) => K(f, Ro(TV_L[0] + TV_N[0] * 0.8 + TV_R[0] * 0.07, TV_L[1] + 0.03, TV_L[2] + TV_N[2] * 0.8 + TV_R[2] * 0.07), Ro(TV_L[0] + TV_R[0] * 0.07, TV_L[1], TV_L[2] + TV_R[2] * 0.07), 44); // (qa) 0.07 m toward the pixel door so it is not clipped by the right edge // the game screen: "door on a screen" (984)
const C5bean = (f: number, d = 0) => K(f, Ro(-0.1, 1.02, 0.85 - 0.05 * d), Ro(-0.22, 0.98, -0.75), 52);              // BEAN + his bubble: "forgets" (1028)
export const CAMS: Record<number, CK[]> = {
  1: [C1hall(0), C1door(26), C1door(62, 1), C1you(78), C1you(98, 1), C1two(110), C1two(115, 0.5), C1bub(127)],
  2: [portalPose(PORTAL0, "inn", PORTAL0.kEnd, 152), portalPose(PORTAL0, "inn", PORTAL0.kEnd, 156), C2desk(176), C2desk(182, 0.3), C2long(194), C2long(214, 1),
    C2cut(226), C2cut(258, 1), C2clap(280), C2clap(366, 1), C2save(390), C2save(426, 1), C2tab(440), C2tab(545, 1)],
  3: [C3cup(545), C3cup(628, 1), C3meme(637), C3meme(676)],
  4: [portalPose(PORTAL1, "inn", PORTAL1.kEnd, 706), portalPose(PORTAL1, "inn", PORTAL1.kEnd, 708), C4wide(722), C4wide(838, 1), C4door(BEAT.portal2)],
  5: [portalPose(PORTAL2, "inn", PORTAL2.kEnd, 886), portalPose(PORTAL2, "inn", PORTAL2.kEnd, 898), C5wide(920), C5wide(956, 0.3), C5tv(970), C5tv(996), C5bean(1008), C5bean(1034, 0.5), C5wide(1048, 0, 0.14), C5wide(1086, 0.5, 0.14)],
};
/** per shot: the RIDEs (continuous flights through several keys; used inside [first key, last key], CAMS holds their
 *  end keys). None in the first pass (the cam pass may add flights between the editing-room stations). */
export const RIDE: Record<number, Path[]> = {};
/** per shot: the portal pushes (used from their f0 / through the dissolve; see PORTALS above) */
const PORTALS: Portal[] = [PORTAL0, PORTAL1, PORTAL2];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.bonk, 0.006], [BEAT.peakFace, 0.018], [BEAT.drop, 0.01], [BEAT.bubPop, 0.006]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[i + 1];
  if (f >= Bk.f) return { pos: Bk.pos, look: Bk.look, fov: Bk.fov, roll: Bk.roll ?? 0 };
  const Tn = Bk.f - A.f, u = (f - A.f) / Tn, g = glide(u);
  const look = mix3(A.look, Bk.look, g);
  const dA = sub(A.pos, A.look), dB = sub(Bk.pos, Bk.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir);
  const p0 = Math.log(lA), p1 = Math.log(lB), m0 = (A.vd ?? 0) * Tn, m1 = (Bk.vd ?? 0) * Tn, u2 = u * u, u3 = u2 * u;
  const d = Math.exp(p0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + p1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2));
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Bk.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Bk.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** time warp 0..1: eased (zero speed) at a rested end, constant speed at a moving end */
const warp = (u: number, r: [boolean, boolean]) => (r[0] && r[1] ? glide(u) : r[0] ? u * u * (2 - u) : r[1] ? u + u * u - u * u * u : u);
const pathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[i + 1], Tn = Bk.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(Bk) + h11 * Tn * tan(i + 1, g);
  return { pos: [ip((k) => k.pos[0]), ip((k) => k.pos[1]), ip((k) => k.pos[2])], look: [ip((k) => k.look[0]), ip((k) => k.look[1]), ip((k) => k.look[2])], fov: ip((k) => k.fov), roll: 0 };
};
export const camAt = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  const R = PORTALS.find((r) => (r.out.id === id && f > r.f0) || (r.inn.id === id && f < r.f1));
  const c: Cam = R ? (({ pos, look, fov }) => ({ pos, look, fov, roll: 0 }))(portalPose(R, R.out.id === id ? "out" : "inn", portalK(R, f), f)) : Q ? pathAt(Q, f) : camKey(CAMS[id], f);
  for (const [kf, a] of KICKS) {
    const d = f - kf;
    if (d >= 0 && d < 10) {
      const s = a * Math.sin(Math.PI * d * 0.9) * Math.exp(-d / 3);
      const dist = Math.hypot(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]);
      c.look = [c.look[0] + s * dist * 0.25, c.look[1] + s * dist * 0.5, c.look[2]];
      c.roll += s * 0.4;
    }
  }
  return c;
};
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.35], [TOTAL, 0.35]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
