// "Bubble Pop" (why knuckles crack): Bean Stories short #18, timed to ~/knuckle-short/voice/words.json (100 words,
// voice "Liam", last word ends 35.92 s, voice.wav 36.08 s). TOTAL 1112 frames = voice + ~1 s (the tag + button).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Cracking your knuckles isn't your bones snapping"),
// climbs to ONE twist (a doctor cracked ONLY his LEFT hand for 60 years: no arthritis in EITHER hand -> an Ig Nobel).
// 2 CAMERA very few cuts: travel, LAND, then the key word is said while still; continuous moves + portal transitions.
// 3 LIGHT low sun, long shadows, blue shade, haze; the light CHANGES when the story turns. 4 FACES one feeling per line;
// BEAN's MEME face ONLY at the peak: ONE hard cut (shot 3, "Pop.", f 378-404; face fully on 381, "Pop" 382).
// Facts (SCRIPT.md): the crack = a gas bubble FORMING (cavitation) when the joint surfaces are pulled apart (Kawchuk
// 2015, cine MRI); ~20 min before the same joint cracks again (Unsworth 1971); Donald Unger cracked only his LEFT hand
// for ~60 years, no arthritis in either hand (Arthritis Rheum 1998), Ig Nobel Medicine 2009.
// Watermark + captions on (Knuckle.tsx). World units metres. PLACES (each its own world offset):
//   LIB    (0,0,0)    a sunny school LIBRARY at a low warm MORNING sun. Floor y 0; back wall z -3.2 (tall bookshelves,
//                    a rolling ladder); RIGHT wall x +3.6 with three tall arched windows (z -2.0, 0.0, +2.0): the low sun
//                    rakes long honey stripes across the floor + the reading table toward -x. The READING TABLE: top y
//                    0.74, x -1.6..+1.6, z -0.45..+0.45 (long axis along x). BEAN SITS behind it at LIB+(0,0,-0.85)
//                    (card soles on the floor, a chair under him) facing +z; his interlaced hands are pushed out toward
//                    the lens over the table: KNUCKLE_L = LIB+(0.02,0.9,-0.78) (the magnifier lens + the dive target).
//                    A second table behind (z -1.9) with two READERS (x -0.7 / +0.75); the LIBRARIAN at her desk at
//                    LIB+(-1.3,0,-2.6) under a "QUIET PLEASE" sign. Shot 3 (THE PEAK) is this same library.
//   JOINT  (1000,0,0) INSIDE BEAN's KNUCKLE, giant scale: the "SYNOVIAL SPA". A pool of glossy golden-honey SYNOVIAL
//                    FLUID (surface y 0 = FLUID_Y) under a pink translucent JOINT CAPSULE dome (radius ~6.5, the light
//                    glows through it). The two BONE ENDS lie along the x axis (axis y 0.7, z 0), half sunk in the pool
//                    like two giant glossy blue-white islands: the METACARPAL head (-x, a round dome capped with shiny
//                    cartilage) and the PHALANX base (+x, a shallow cup). At rest a narrow CHANNEL of fluid (half-gap
//                    ~0.12) separates them at x 0; on "pull" the bones slide apart (half-gap -> ~0.85, joint.ts gapAt)
//                    on taut TENDON ropes, the fluid in the channel sinks + swirls, and the BABY BUBBLE is born in the
//                    gap at BUBBLE_AT ~JOINT+(0,0.8,0). Pool deck (pink tissue tiles, a ladder, pool toys, a rubber duck)
//                    round the rim (r > 3.2). The LIFEGUARD (a plump synovial cell in a red tank top, whistle, zinc
//                    nose) sits on a tall white chair at JOINT+(-2.95,0,-2.0) (seat y 1.5); the brass PRESSURE GAUGE on
//                    a post beside him at JOINT+(-2.1,1.45,-2.25) facing +z. In shot 4 a "CLOSED - BACK IN 20 MIN" SIGN
//                    with a round kitchen-timer DIAL swings in on a rope across the channel front (dial ~JOINT+(0,1.98,
//                    1.24)); a banner "IT'S A BUBBLE!" unfurls from the capsule roof.
//   STUDY  (2000,0,0) the DOCTOR's home study, 1938 -> 1998 (THE TURN: venetian-blind stripes, late low sun, dusty
//                    teal shade). Floor y 0; back wall z -2.2 (front face z -2.1): the round wall CLOCK at (-1.15,2.0),
//                    the tear-off CALENDAR at (1.15,1.75), the X-RAY LIGHTBOX (1.3 x 0.6) centred (0,1.85). RIGHT wall x
//                    +2.8: a window with VENETIAN BLINDS (z -0.6) raking striped low sun across the desk + back wall.
//                    LEFT wall x -2.8: a doorway (z 0.5..1.4) where MOM enters. The DESK: top y 0.76, x -0.85..+0.85,
//                    z -1.1..-0.4. The DOCTOR sits behind it at STUDY+(0,0,-1.25) facing +z: his LEFT hand (screen
//                    RIGHT) on the desk at LEFT_HAND ~STUDY+(0.34,0.84,-0.95); his RIGHT hand (screen LEFT) rests inside
//                    a GLASS CASE ("DO NOT CRACK") on the desk at STUDY+(-0.36,0.76,-0.92). MOM walks in to
//                    STUDY+(-0.9,0,0.9) and wags her finger into the lens.
//   STAGE  (3000,0,0) the IG NOBEL ceremony: a theatre stage (deck top y 0.8, x -4..+4, z -3..+1.0, front edge z +1.0),
//                    red curtains, a banner "THE IG NOBEL PRIZES", a podium at (-1.2,0.8,-0.6), a warm SPOTLIGHT on the
//                    DOCTOR (old, tux) at STAGE+(0.25,0.8,-0.7); the PRESENTER at STAGE+(-0.55,0.8,-0.7) hands him the
//                    trophy; paper airplanes drift (the real Ig Nobel tradition). The audience floor y 0 for z > 1.0, rows
//                    of seats; BEAN in the FRONT ROW at STAGE+(0.75,0,2.3) (the tag: he cracks his knuckles too).
import { W } from "./words";
export { W, WF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1112;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const LIB: V3 = [0, 0, 0];
export const JOINT: V3 = [1000, 0, 0];
export const STUDY: V3 = [2000, 0, 0];
export const STAGE: V3 = [3000, 0, 0];

/** named beat FRAMES (audio cues + key gags). All derived from W: never hard-code seconds elsewhere. */
export const BEAT = {
  windup: 2,                         // 2-20 BEAN interlaces his fingers, stretches his arms out, palms to the lens (creak)
  crack1: fr(W.knuckles) + 6,        // 24: the dramatic CRACK (readers' heads snap up, the librarian glares)
  panel: fr(W.your2) - 4,            // 36: the cutaway thought panel pops open beside BEAN (card flap)
  snap: fr(W.snapping) + 2,          // 57: inside the panel a cartoon bone SNAPS in two (snap!)
  xmark: fr(W.snapping) + 12,        // 67: a big red X STAMPS across it (stamp thunk)
  lens: fr(W.its) + 2,               // 81: the round MAGNIFIER lens opens over his knuckles (whoosh + ding)
  born: fr(W.born),                  // 106: the tiny baby bubble inside the lens opens its eyes (squeak)
  dive: 108,                         // 108-134 dive into the lens (whoosh)
  float: fr(W.float),                // 150: the bones bob in the golden pool
  slip: fr(W.slippery),              // 164: the rubber duck skids across the slick cartilage (squeak)
  pull: fr(W.pull),                  // 209: the tendon ropes go taut (creak), the bones slide apart -> "apart" 229
  drop: fr(W.drops),                 // 266: the PRESSURE GAUGE needle plunges (descending whistle) to "fast" 283
  birth: fr(W.pops) - 3,             // 324: the BUBBLE IS BORN in the gap (shimmer + tiny bloop)
  grow: fr(W.existence),             // 343: it swells to full size, blinks
  peak: fr(W.pop) - 4,               // 378: HARD CUT to the MEME face (the big POP)
  peakFace: fr(W.pop) - 1,           // 381: the meme face fully on (THE PEAK FRAME)
  banner: fr(W.crack) - 4,           // 414: "IT'S A BUBBLE!" banner unfurls (party horn), the lifeguard claps
  sign: fr(W.takes) - 4,             // 445: the CLOSED sign swings in across the gap (rope creak)
  timer: fr(W.twenty) - 2,           // 462: the timer dial winds to 20:00 (wind-up ratchet), then ticks
  yawn: fr(W.before),                // 481: the baby bubble yawns, a nightcap, falls asleep (snore bubble)
  portal1: 504,                      // 504-540 push INTO the timer dial -> (dissolve 516-532) -> the study clock (whoosh + tick)
  turn: fr(W.now),                   // 533: THE TURN (the light changes: blinds, dusty teal) "weird part" 549
  mom: fr(W.mom) - 6,                // 570: MOM leans in from the doorway
  wag: fr(W.arthritis),              // 601: the finger WAG on "arthritis" (tsk tsk)
  doctor: fr(W.doctor),              // 636: the DOCTOR at his desk (young, 1938)
  selfCrack: fr(W.himself) + 4,      // 700: he cracks his LEFT hand at us with a sly grin (crack)
  years: fr(W.sixty) + 2,            // 740-800: the CALENDAR flips 1938 -> 1998 (flutter), he ages
  leftPop: fr(W.left),               // 812: the happy LEFT hand cracks: pop pop pop
  right: fr(W.right),                // 864: the RIGHT hand sulks in its glass case (tiny sigh)
  lightbox: fr(W.result) - 8,        // 891: the X-RAY LIGHTBOX flickers on (fluorescent tink-tink-hum)
  check1: fr(W.no) + 2,              // 934: a green CHECK stamps the LEFT x-ray (ding)
  check2: fr(W.either) + 2,          // 970: a green CHECK stamps the RIGHT x-ray (ding)
  portal2: 978,                      // 978-1010 push INTO the glowing lightbox -> (dissolve 986-1002) -> the IG NOBEL banner (whoosh)
  applause: 996,                     // the ceremony: applause + paper airplanes
  handover: fr(W.prize) - 2,         // 1012: the trophy is handed over
  raise: fr(W.nobel) - 4,            // 1059: he raises the IG NOBEL trophy (fanfare sting)
  tagCrack: 1084,                    // BEAN in the front row cracks his knuckles: POP (the button)
  thumbs: 1094,                      // the doctor's LEFT-hand thumbs up back at him
} as const;

export const FLASHES: number[] = [BEAT.peak]; // the PEAK punch (one decaying flash, no strobe)

export type Look = "lib" | "joint" | "pull" | "bubble" | "peak" | "refill" | "study" | "xray" | "stage";
export type Place = "lib" | "joint" | "study" | "stage";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 134, look: "lib", place: "lib", light: "golden" },          // HOOK (sunny library): "Cracking your knuckles" (0-30) BEAN interlaces his fingers, stretches out, CRACK (24): readers look up, the librarian glares; "isn't your bones snapping" (32-72) a cutaway thought panel: a cartoon bone SNAPS (57), a red X stamps over it (67); "It's a bubble being born" (79-106) a round magnifier lens opens over his knuckles: a tiny baby bubble inside opens its eyes (106); DIVE into the lens
  { id: 2, a: 134, b: 378, look: "joint", place: "joint", light: "golden" },    // THE SPA (inside the knuckle): "Your joints float in a slippery fluid" (134-190) land wide: two giant bone ends half sunk in a golden pool under the pink capsule dome, the lifeguard on his chair; "slippery" (164) the duck skids; "Pull the joint apart" (209-240) the tendon ropes go taut, the bones slide apart (LOOK joint -> pull); "and the pressure drops so fast" (246-290) the gauge needle PLUNGES, the lifeguard's whistle drops out of his mouth; "that a gas bubble pops into existence" (300-365) back on the gap: the BABY BUBBLE is born (324), swells, blinks (LOOK pull -> bubble)
  { id: 3, a: 378, b: 404, look: "peak", place: "lib", light: "day" },          // THE PEAK (ONE HARD CUT, the library): "POP." (382): BEAN's MEME face: eyes popped out huge and glassy like two bubbles, a perfect round "O" mouth, hair blown back, his knuckles burst a giant "POP!"; books fly up; the room under a hard bubble-cyan key
  { id: 4, a: 404, b: 524, look: "bubble", place: "joint", light: "golden" },   // THE REFILL (the spa again): "That's the crack." (406-430) the "IT'S A BUBBLE!" birth banner unfurls, the lifeguard claps, the bubble beams; "And it takes about twenty minutes before you can do it again" (441-510) the CLOSED sign with a timer dial swings in across the gap, the timer winds to 20:00 and ticks, the bubble yawns, nightcap, dozes and slowly shrinks (LOOK bubble -> refill: calm); PORTAL: push INTO the timer dial
  { id: 5, a: 524, b: 994, look: "study", place: "study", light: "golden" },    // THE TWIST (THE LIGHT TURNS: the doctor's study, venetian-blind stripes, dusty teal shade): pull out of the wall CLOCK: "Now the weird part" (533-555) land wide; "Your mom said it gives you arthritis" (571-620) MOM leans in, WAGS her finger into the lens; "One doctor tested that... on himself" (629-710) the DOCTOR (young, 1938) at his desk, a sly look, cracks his LEFT hand at us (700); "For sixty years" (732-760) the CALENDAR flips 1938 -> 1998 while he ages (grey, then white); "he cracked the knuckles of only his left hand" (765-830) push in: his happy LEFT hand pops away; "Never his right." (852-870) the RIGHT hand sulks in a glass case "DO NOT CRACK"; "The result?" (894-905) the X-RAY LIGHTBOX flickers on (LOOK study -> xray); "No arthritis. In either hand." (932-980) green checks stamp both x-rays; PORTAL: push into the glowing lightbox
  { id: 6, a: 994, b: 1112, look: "stage", place: "stage", light: "golden" },   // THE PRIZE (the Ig Nobel stage, a warm spotlight, deep blue house): "He won a prize for it." (1003-1035) the presenter hands the old doctor the trophy, paper airplanes drift in; "An Ig Nobel." (1050-1078) he raises it; tag: BEAN in the front row cracks his knuckles (POP, 1084), the doctor's LEFT-hand thumbs up (1094)
];
/** dissolve lengths (frames) INTO shot id. 3 = the hard cut (no entry). */
export const XFADE: Record<number, number> = { 2: 12, 4: 8, 5: 16, 6: 16 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained),
 *  so a shot can turn twice (joint -> pull -> bubble). A ramp whose f0 lies before an incoming shot's start finishes there. */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["joint", "pull", 205, 228, "joint"],      // the pull: the spa goes tense (cooler, the shade deepens)
  ["pull", "bubble", 318, 340, "joint"],     // the bubble is born: a pearly cyan-white glow from the gap
  ["bubble", "refill", 440, 475, "joint"],   // the refill: calm, sleepy, dimmer (bedtime for the bubble)
  ["study", "xray", 886, 900, "study"],      // the lightbox flickers on: the study drops dim, a cold blue-white glow
];
/** shots that share another shot's (frozen) sun so a cut / continuous camera never sees the sun jump */
export const SUN_FROM: Record<number, number> = { 3: 1, 4: 2 };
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
/** shot 1 hook: windup (0..1 fingers interlace + arms stretch out, palms to the lens), crack (the snap pose at the
 *  CRACK, ease back), look (the readers look up at him), glare (the librarian's glare + "SHH"), smug (BEAN's smug
 *  satisfied face after the crack), panel (the cutaway thought panel opens), snap (0..1 the panel's bone snaps in two),
 *  xmark (the red X stamps over it), lens (the magnifier lens opens over his knuckles), born (the baby bubble inside the
 *  lens opens its eyes), curious (BEAN peers into the lens) */
export const hookAt = (id: number, t: number) => (id === 1 ? {
  windup: ramp(t, T(BEAT.windup), T(BEAT.crack1 - BEAT.windup - 2)), crack: ramp(t, T(BEAT.crack1) - 0.03, 0.05) * (1 - ramp(t, T(BEAT.crack1) + 0.35, 0.3)),
  look: ramp(t, T(BEAT.crack1) + 0.05, 0.15) * (1 - ramp(t, W.its - 0.3, 0.4)), glare: ramp(t, T(BEAT.crack1) + 0.15, 0.2) * (1 - ramp(t, W.its, 0.4)),
  smug: ramp(t, T(BEAT.crack1) + 0.2, 0.2) * (1 - ramp(t, W.its - 0.2, 0.25)),
  panel: ramp(t, T(BEAT.panel), 0.2) * (1 - ramp(t, W.its - 0.15, 0.25)), snap: ramp(t, T(BEAT.snap) - 0.04, 0.08), xmark: ramp(t, T(BEAT.xmark) - 0.03, 0.06),
  lens: ramp(t, T(BEAT.lens), 0.3), born: ramp(t, W.born - 0.08, 0.15), curious: ramp(t, W.its - 0.1, 0.25),
} : { windup: 0, crack: 0, look: 0, glare: 0, smug: 0, panel: 0, snap: 0, xmark: 0, lens: 0, born: 0, curious: 0 });
/** shot 2 joint: bob (0..1 a slow sine bob of the bones in the pool; joint.ts uses it), slip (0..1 the duck's skid
 *  across the slick cartilage), pull (0..1 the bones slide apart: joint.ts gapAt), taut (the tendon ropes strain),
 *  gauge (0..1 the pressure needle plunges HIGH -> LOW), gasp (the lifeguard's jaw drops, whistle falls), birth (0..1
 *  the bubble appears: a shimmer, then it pops into being), grow (0..1 it swells to full size), wake (the baby bubble
 *  opens its eyes, blinks) */
export const jointAt = (id: number, t: number) => (id === 2 ? {
  bob: (Math.sin(t * 2.2) + 1) / 2, slip: ramp(t, W.slippery - 0.2, 0.6), pull: ramp(t, W.pull - 0.05, W.apart + 0.25 - W.pull),
  taut: ramp(t, W.pull - 0.2, 0.2), gauge: ramp(t, T(BEAT.drop) - 0.05, W.fast + 0.15 - T(BEAT.drop)), gasp: ramp(t, W.so - 0.1, 0.15),
  birth: ramp(t, T(BEAT.birth) - 0.1, 0.15), grow: ramp(t, T(BEAT.birth), W.existence + 0.4 - T(BEAT.birth)), wake: ramp(t, W.existence + 0.1, 0.2),
} : id === 4 ? { bob: (Math.sin(t * 2.2) + 1) / 2, slip: 1, pull: 1, taut: 0, gauge: 1, gasp: 0, birth: 1, grow: 1, wake: 1 }
  : { bob: 0, slip: 0, pull: 0, taut: 0, gauge: 0, gasp: 0, birth: 0, grow: 0, wake: 0 });
/** shot 3 PEAK: pop (0..1 the meme face on: instant), buzz (a 0..1 sawtooth at 15 Hz for the two-drawing jitter,
 *  quantised per frame), settle (the last frames: the face eases before the dissolve) */
export const peakAt = (id: number, t: number) => (id === 3 ? {
  pop: ramp(t, T(BEAT.peak) - 0.01, 0.03), buzz: ((t * FPS) % 2) / 2, settle: ramp(t, T(398), 0.2),
} : { pop: 0, buzz: 0, settle: 0 });
/** shot 4 refill: banner (0..1 the "IT'S A BUBBLE!" banner unfurls), clap (the lifeguard claps / waves a tiny flag),
 *  proud (the baby bubble beams), sign (0..1 the CLOSED sign swings in on its rope: overshoot is props'), timer (0..1
 *  the dial winds to 20:00; after that the hand ticks back with tick), tick (0..1 slow countdown sweep), yawn (the
 *  bubble yawns), sleep (asleep, nightcap), shrink (0..1 the bubble slowly dissolves back into the fluid: joint.ts
 *  bubbleR), close (0..1 the bones drift back together) */
export const refillAt = (id: number, t: number) => (id === 4 ? {
  banner: ramp(t, T(BEAT.banner), 0.35), clap: ramp(t, W.crack - 0.05, 0.15) * (1 - ramp(t, W.takes, 0.3)), proud: ramp(t, W.thats - 0.1, 0.2) * (1 - ramp(t, T(BEAT.yawn) - 0.1, 0.2)),
  sign: ramp(t, T(BEAT.sign), 0.5), timer: ramp(t, T(BEAT.timer), 0.4), tick: ramp(t, W.minutes, W.again + 0.6 - W.minutes),
  yawn: ramp(t, T(BEAT.yawn) - 0.05, 0.2) * (1 - ramp(t, W.it2, 0.25)), sleep: ramp(t, W.it2 - 0.05, 0.3),
  shrink: ramp(t, T(BEAT.yawn), T(530 - BEAT.yawn)), close: ramp(t, W.minutes, W.again + 0.3 - W.minutes),
} : { banner: 0, clap: 0, proud: 0, sign: 0, timer: 0, tick: 0, yawn: 0, sleep: 0, shrink: 0, close: 0 });
/** shot 5 study: mom (0..1 MOM leans in from the doorway), wag (0..1 envelope of the finger wag: cast oscillates it
 *  ~4 Hz), momOut (she huffs out), doc (the doctor looks up at us), sly (his sly grin "on himself"), selfCrack (the
 *  crack pose of his LEFT hand at us), years (0..1 the calendar 1938 -> 1998; the doctor's AGE: young -> grey -> white
 *  moustache; yearAt), leftPop (0..1 envelope of the happy left hand popping: pops on pop1..pop3), right (the RIGHT hand
 *  sulks in its case), lightbox (0..1 the lightbox flickers on: props/sets gate the flicker), check1 / check2 (the green
 *  checks stamp the left / right x-ray), bump (the hands' fist-bump through the glass, left <-> case) */
export const studyAt = (id: number, t: number) => (id === 5 ? {
  mom: ramp(t, T(BEAT.mom) - 0.15, 0.3) * (1 - ramp(t, W.one - 0.5, 0.5)), wag: ramp(t, W.gives - 0.1, 0.15) * (1 - ramp(t, W.arthritis + 0.6, 0.2)),
  momOut: ramp(t, W.one - 0.5, 0.5), doc: ramp(t, W.doctor - 0.15, 0.2), sly: ramp(t, W.on - 0.1, 0.2) * (1 - ramp(t, W.for - 0.2, 0.2)),
  selfCrack: ramp(t, T(BEAT.selfCrack) - 0.03, 0.06) * (1 - ramp(t, T(BEAT.selfCrack) + 0.4, 0.3)),
  years: ramp(t, T(BEAT.years), T(800 - BEAT.years)), leftPop: ramp(t, W.left - 0.1, 0.15) * (1 - ramp(t, W.never - 0.3, 0.3)),
  right: ramp(t, W.never - 0.1, 0.2), lightbox: ramp(t, T(BEAT.lightbox), 0.25), check1: ramp(t, T(BEAT.check1) - 0.03, 0.06),
  check2: ramp(t, T(BEAT.check2) - 0.03, 0.06), bump: ramp(t, W.hand2 - 0.32, 0.28), // (qa2) the fists MEET on "hand" (976), not start there
} : { mom: 0, wag: 0, momOut: 0, doc: 0, sly: 0, selfCrack: 0, years: 0, leftPop: 0, right: 0, lightbox: 0, check1: 0, check2: 0, bump: 0 });
/** the calendar / the doctor's year in shot 5 (integer, 1938 .. 1998) */
export const yearAt = (id: number, t: number) => Math.round(1938 + 60 * studyAt(id, t).years);
/** the left-hand happy pops (frames) during "only his left hand" (fx puffs + the hand's squash) */
export const LEFT_POPS = [fr(W.only), fr(W.his) + 1, fr(W.left) + 2, fr(W.hand) + 3];
/** shot 6 stage: applause (audience hands up, paper airplanes start), hand (0..1 the trophy moves from the presenter's
 *  hands to the doctor's: props trophyAt), raise (0..1 he raises it high), planes (0..1 paper airplane density),
 *  tagCrack (BEAN's front-row knuckle crack + POP), thumbs (the doctor's LEFT-hand thumbs up) */
export const stageAt = (id: number, t: number) => (id === 6 ? {
  applause: ramp(t, T(BEAT.applause), 0.4), hand: ramp(t, T(BEAT.handover) - 0.15, 0.35), raise: ramp(t, T(BEAT.raise) - 0.1, 0.25),
  planes: ramp(t, T(BEAT.applause), 1.2), tagCrack: ramp(t, T(BEAT.tagCrack) - 0.03, 0.06) * (1 - ramp(t, T(BEAT.tagCrack) + 0.5, 0.3)),
  thumbs: ramp(t, T(BEAT.thumbs), 0.15),
} : { applause: 0, hand: 0, raise: 0, planes: 0, tagCrack: 0, thumbs: 0 });

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Li = at(LIB), Jo = at(JOINT), St = at(STUDY), Sg = at(STAGE);
// RULE 2: every move is a glide (CAMS) or a RIDE (Catmull-Rom through several keys, warped to start / end at rest) that
// LANDS before its key word. Key-word frames: knuckles 18 | snapping 55 | bubble 88 born 106 | joints 141 float 150
// slippery 164 fluid 178 | pull 209 apart 229 | pressure 255 drops 266 fast 283 | gas 309 pops 327 existence 343 |
// POP 382 (PEAK) | crack 418 | twenty 464 minutes 473 again 502 | now 533 weird 542 part 549 | mom 576 arthritis 601 |
// doctor 636 himself 696 | sixty 738 years 748 | only 798 left 812 hand 819 | never 852 right 864 | result 899 |
// no 932 arthritis2 938 | either 968 hand2 976 | won 1007 prize 1014 | ig 1057 nobel 1063.
/** BEAN's interlaced KNUCKLES in the library (the magnifier lens centre + the dive target), local to LIB. cast.ts MUST
 *  draw his knuckles here in shots 1 + 3 (the card is a billboard at z -0.85: the lens sits ~5 cm in front). */
export const KNUCKLE_L: V3 = [0.02, 0.9, -0.78];
/** the shot 4 TIMER dial centre (local to JOINT, facing +z: the portal into the study) and the study CLOCK centre
 *  (local to STUDY, facing +z: the portal's far side). props/sets MUST put the dial / clock faces exactly here. */
export const DIAL_L: V3 = [0.0, 1.98, 1.24];
export const CLOCK_L: V3 = [-1.15, 2.0, -2.08];
/** the X-ray lightbox centre (local to STUDY, facing +z; 1.3 x 0.6 m): the portal into the stage spotlight */
export const LIGHTBOX_L: V3 = [0.0, 1.85, -2.08];
export type Path = { k: CK[]; rest: [boolean, boolean] };
const P = (rest: [boolean, boolean], ...k: CK[]): Path => ({ k, rest });
/** the IG NOBEL banner centre (local to STAGE, facing +z, 2.6 x 0.65 m; == sets BANNER_AT): the far side of portal 2 */
export const BANNER_L: V3 = [0.0, 3.3, -2.9];
// ---- PORTALS (cam pass): a push INTO a flat face that continues, across the dissolve, as a push toward a matching
// face in the next place. Both cameras ride the SAME normalised dolly line (offset u0 from the face centre in units of
// the face's width, fixed view direction), so the two faces sit at the SAME screen position at the SAME screen size on
// every frame of the dissolve. One glide k: 1 -> kEnd over [f0, f1] (rest at both ends; the dissolve sits in the
// middle at full speed); the outgoing shot uses it up to its last rendered frame, the incoming shot from its first.
type Portal = { f0: number; f1: number; kEnd: number; fov: number; u0: V3; dir: V3; out: { id: number; c: V3; w: number }; inn: { id: number; c: V3; w: number } };
const mkPortal = (f0: number, f1: number, kEnd: number, rest: CK, out: { id: number; c: V3; w: number }, inn: { id: number; c: V3; w: number }): Portal => ({
  f0, f1, kEnd, fov: rest.fov, out, inn,
  u0: [(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w],
  dir: [rest.look[0] - rest.pos[0], rest.look[1] - rest.pos[1], rest.look[2] - rest.pos[2]],
});
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side], pos: V3 = [o.c[0] + o.w * k * Q.u0[0], o.c[1] + o.w * k * Q.u0[1], o.c[2] + o.w * k * Q.u0[2]];
  return K(f, pos, [pos[0] + Q.dir[0], pos[1] + Q.dir[1], pos[2] + Q.dir[2]], Q.fov);
};
const portalK = (Q: Portal, f: number) => 1 + (Q.kEnd - 1) * glide((f - Q.f0) / (Q.f1 - Q.f0));
// ---- shot 1: the hook ----
// (cam) closer, higher, looking down over the table: the table's front edge (+ its modesty panel) is below frame; BEAN
// ~y 900, knuckles ~1095, the readers + the SHUSHING librarian behind him; the SCIENCE crown sign is above frame (was
// under the watermark).
const C1wide = (f: number, d = 0) => K(f, Li(0.25, 1.65 - 0.3 * d, 1.45 - d), Li(-0.1, 1.0, -1.0), 52);     // the CRACK (24), the thought panel (36-72)
const C1knk = (f: number, d = 0) => K(f, Li(0.22, 1.08, 0.72 - d), Li(...KNUCKLE_L), 40);         // push in to the lens on his knuckles: "bubble being born" (88-106)
const DIVE = P([true, false], C1knk(108, 0.05), K(134, Li(KNUCKLE_L[0], KNUCKLE_L[1] + 0.005, KNUCKLE_L[2] + 0.45), Li(...KNUCKLE_L), 10)); // crash-zoom into the lens
// ---- shot 2: the joint spa (every camera inside the egg capsule: (x/7.4)^2 + (y/6.6)^2 + (z/9.2 front | 6.4 back)^2 < ~0.85) ----
const C2wide = (f: number, d = 0) => K(f, Jo(0.4 + 0.5 * d, 2.5, 6.2 - d), Jo(0, 0.75, 0), 50);    // the spa wide: "joints float .. slippery fluid" (141-178)
const FALL = P([false, true], K(128, Jo(0.2, 5.0, 3.4), Jo(0, 0.4, 0), 56), K(138, Jo(0.3, 3.4, 5.4), Jo(0, 0.7, 0), 52), C2wide(146)); // drop from under the capsule roof
const C2pull = (f: number, d = 0) => K(f, Jo(0.0, 1.75, 7.9 - d), Jo(0, 1.4, 0), 64); // (qa1) look y 1.95 -> 1.4: the channel sat in the caption band ("Pull" / "apart" covered the gap), the top third was empty roof               // (cam) the widest view, from the front of the egg: both bones slide apart AND both taut tendons (their cuffs ride out to x +-2.5) up to the brass roof pulleys (x +-2.7, y 3.75, at the frame edges): "apart" (229)
const C2gauge = (f: number, d = 0) => K(f, Jo(-0.3 - 0.3 * d, 2.05, 1.8 - d), Jo(-2.5, 1.62, -2.1), 48); // (cam) the gauge (right) + the LIFEGUARD on his chair (left): needle plunge + his GASP: "drops so fast" (266-283)
const C2gap = (f: number, d = 0) => K(f, Jo(0.05, 1.35, 3.95 - d), Jo(0, 0.62, 0), 44); // (qa1) look y 0.86 -> 0.62: the grown bubble's chin sat on the caption band ("existence.")            // the gap: "a gas bubble POPS into existence" (327-343) (cam: backed off so the full-grown bubble + its bonnet fit)
// ---- shot 3: the PEAK ----
// (cam) wider + lower in frame: the POP! lettering owns the top band (y ~230-620), BEAN's face sits clear below it
// (head ~y 890, the blasted hair reaching up to ~640), knuckles ~1250.
const C3 = (f: number, d = 0) => K(f, Li(0.0, 1.02, 0.85 - d), Li(0.0, 1.01, -0.85), 46); // (qa1) 8 cm lower: the "Pop." caption sat on the popping knuckles          // BEAN's meme face: "POP" (382)
// ---- shot 4: the refill ----
const C4wide = (f: number, d = 0) => K(f, Jo(1.6 - 0.1 * d, 2.6, 5.4 - d), Jo(-0.3, 1.45, -0.8), 68); // (qa1) backed off + wider: the WHOLE banner (y 3.15-3.65) up top, the clapping lifeguard left, the bubble's face above the captions (was: banner above frame on "crack", captions on the bubble)  // (cam) diagonal over the channel: the CLAPPING lifeguard (upper left), the proud bubble (lower right), the banner: "crack" (418)
// the CLOSED sign + timer, the dozing bubble below: "twenty minutes" (464-473) .. "again" (502). It is also the REST
// pose of portal 1 (k = 1 at 504): the dial (y ~457) stays put on screen and grows as the camera dollies into it.
const C4SIGN: CK = K(504, Jo(0.0, 1.9, 3.9), Jo(0.0, 1.25, 0.5), 46);
const PORTAL1 = mkPortal(504, 540, 0.68, C4SIGN, { id: 4, c: Jo(...DIAL_L), w: 0.4 }, { id: 5, c: St(...CLOCK_L), w: 0.44 });
const C4sign = (f: number, k = 1) => portalPose(PORTAL1, "out", k, f);
// ---- shot 5: the study ----
const C5clock = (f: number, k = PORTAL1.kEnd) => portalPose(PORTAL1, "inn", k, f);                // landed on the CLOCK, the blinds' stripes across the wall: "Now the WEIRD part" (542-549)
const C5mom = (f: number, d = 0) => K(f, St(-0.45 - d, 1.45, 2.7), St(-0.95, 1.38, 0.9), 40);       // MOM wags into the lens: "mom" (576) "arthritis" (601)
const C5doc = (f: number, d = 0) => K(f, St(0.15, 1.3, 1.5 - d), St(0, 1.02, -1.15), 44);          // the doctor: "doctor" (636) .. "on himself" (696)
const C5years = (f: number, d = 0) => K(f, St(0.45, 1.5, 2.9 - d), St(0.42, 1.22, -1.6), 52);         // (qa2) the doctor (left) + the WHOLE CALENDAR (right, was cut by the frame edge), his left hand above the captions: "sixty years" (738-748), the montage 740-800
const C5left = (f: number, d = 0) => K(f, St(0.22, 1.7, 0.6 - d), St(0.16, 0.9, -1.05), 42);       // (qa2) the doctor's grin (clear of the watermark) + his happy LEFT hand (above the captions) + the tally book: "only his left hand" (798-819)
const C5right = (f: number, d = 0) => K(f, St(-0.32, 1.1, 0.1 - d), St(-0.36, 0.82, -0.92), 40);   // (qa2) the RIGHT hand in its case, the DO NOT CRACK plate above the captions: "never his right" (852-864)
// (cam) ONE held framing from the lightbox flicker to the fist-bump: both films up top (y ~466, the checks 934 / 970),
// the doctor's face (~853), BOTH hands on the desk (~1140, above the caption band: the fist-bump at 976). It is also
// the REST pose of portal 2 (k = 1 at 978).
const C5RES: CK = K(978, St(0.0, 1.4, 1.75), St(0.0, 0.98, -1.5), 52);
const PORTAL2 = mkPortal(978, 1010, 0.82, C5RES, { id: 5, c: St(...LIGHTBOX_L), w: 1.3 }, { id: 6, c: Sg(...BANNER_L), w: 2.6 });
const C5res = (f: number, k = 1) => portalPose(PORTAL2, "out", k, f);
// ---- shot 6: the stage ----
const C6land = (f: number, k = PORTAL2.kEnd) => portalPose(PORTAL2, "inn", k, f);                // the banner where the lightbox was, the ceremony below: "won a PRIZE" (1007-1014)
const C6trophy = (f: number, d = 0) => K(f, Sg(0.15, 1.9, 3.1 - d), Sg(0.0, 1.75, -0.7), 42);       // the trophy raised: "Ig Nobel" (1057-1063)
const C6end = (f: number, d = 0) => K(f, Sg(0.6, 1.05, 4.45 + d), Sg(0.22, 1.7, -0.5), 52);         // (cam) low in the house: BEAN's head (front row, ~y 1145, clear of the captions) under the stage: his POP (1084), the doctor's thumbs up (1094)
export const CAMS: Record<number, CK[]> = {
  1: [C1wide(0), C1wide(70, 0.08), C1knk(86), C1knk(108, 0.05), DIVE.k[1]],
  2: [C2wide(146), C2wide(194, 0.1), C2pull(206), C2pull(240, 0.08), C2gauge(258), C2gauge(296, 0.06), C2gap(318), C2gap(378, 0.14)],
  3: [C3(378), C3(404, 0.05)],
  4: [C2gap(400, 0.14), C4wide(414), C4wide(436, 0.06), C4sign(458, 1.04), C4sign(504, 1)],
  5: [C5clock(540), C5clock(548, PORTAL1.kEnd * 0.99), C5mom(570), C5mom(612, 0.04), C5doc(630), C5doc(704, 0.08), C5years(728), C5years(778, 0.05),
    C5left(796), C5left(832, 0.04), C5right(848), C5right(872, 0.03), C5res(888, 1.03), C5res(978, 1)],
  6: [C6land(1010), C6land(1030, PORTAL2.kEnd * 0.985), C6trophy(1048), C6trophy(1066, 0.03), C6end(1080), C6end(1112, 0.08)],
};
/** per shot: the RIDEs (continuous flights through several keys; used inside [first key, last key], CAMS holds their
 *  end keys) */
export const RIDE: Record<number, Path[]> = { 1: [DIVE], 2: [FALL] };
/** per shot: the portal pushes (used from their f0 / through the dissolve; see PORTALS above) */
const PORTALS: Portal[] = [PORTAL1, PORTAL2];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.crack1, 0.008], [BEAT.peak, 0.02], [BEAT.selfCrack, 0.004], [BEAT.tagCrack, 0.004]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], B = ks[i + 1];
  if (f >= B.f) return { pos: B.pos, look: B.look, fov: B.fov, roll: B.roll ?? 0 };
  const Tn = B.f - A.f, u = (f - A.f) / Tn, g = glide(u);
  const look = mix3(A.look, B.look, g);
  const dA = sub(A.pos, A.look), dB = sub(B.pos, B.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir);
  const p0 = Math.log(lA), p1 = Math.log(lB), m0 = (A.vd ?? 0) * Tn, m1 = (B.vd ?? 0) * Tn, u2 = u * u, u3 = u2 * u;
  const d = Math.exp(p0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + p1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2));
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (B.fov - A.fov) * g, roll: (A.roll ?? 0) + ((B.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** time warp 0..1: eased (zero speed) at a rested end, constant speed at a moving end */
const warp = (u: number, r: [boolean, boolean]) => (r[0] && r[1] ? glide(u) : r[0] ? u * u * (2 - u) : r[1] ? u + u * u - u * u * u : u);
const pathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], B = ks[i + 1], Tn = B.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(B) + h11 * Tn * tan(i + 1, g);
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
  const A = DOFK[i], B = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = B[0] > A[0] ? clamp01((f - A[0]) / (B[0] - A[0])) : 0;
  return { cInf: A[1] + (B[1] - A[1]) * u };
};
