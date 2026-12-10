// "Ghost Colours" (THE NEGATIVE AFTERIMAGE): Bean Stories short, timed to ~/ghost-short/voice/words.json (84 words, last word "facts."
// ends 36.52 s = frame 1096; voice.wav 36.63 s; ONE 7.0 s SILENT STARE PAUSE is already in the voice: after "Keep staring." (~239-449)).
// TOTAL 1129 frames (37.63 s) = voice + a ~1.1 s loop tail (BEAN lowers the FOLLOW sign, looks at his hands and the colour INVERSION
// ripples back over the frame from his hands = frame 0).
// THE FACT (SCRIPT.md): stare ~10 s at a coloured image, then look at white: you see it in the OPPOSITE colours (Helmholtz 1867; Hering
// 1878; Hurvich & Jameson 1957; Zaidi et al. 2012). Why: the colour sensors (cones + the opponent cells behind them) ADAPT ("get tired");
// on white the un-tired opposite channel wins. THE TWIST: the real-colour BEAN the viewer just saw on the white was NEVER on the screen
// (the screen showed only an inverted BEAN, then plain white): their brain painted him.
//
// ===================== THE AFTERIMAGE MECHANIC (lead-owned; the most important thing in this short) =====================
// THE VIEWER DOES IT. 0-~104 the hook animates (BEAN already COLOUR-INVERTED: "why am I blue?"); by 108 he has SETTLED into THE STARE
// PORTRAIT (head + shoulders, dead centre, eyes to the lens, calm). From STARE.f0 (110) to 457 Ghost.tsx draws the 3D layer FROZEN at frame
// STARE.f0 (layersAt -> fr) -> the image is PIXEL-STATIC by construction: no camera move, breathing, blink, hair wobble, idle gag, particle
// or pair-wobble can leak in (every module is a pure function of the frame it is given). The whole 3D layer is INVERTED as a post effect
// (invertAt: a CSS backdrop-filter invert over the 3D layer, UNDER the overlays); the fixation DOT (dark, ~15 px) sits on his nose tip
// (Ghost.tsx: cast's noseAt projected through the frozen camera), the caption BAND at the frame bottom; NOTHING moves 118-457 but the
// caption words (in the band, outside the portrait), and the captions are HIDDEN 250-457 (the silent pause).
// 458 HARD CUT: pure #FFFFFF + the watermark + the SAME dot + captions = the viewer sees the ghost BEAN in his real colours. "In his real
// colours?" (515): the NORMAL-colour portrait (the same frozen layer, NOT inverted) fades in very softly at the exact framing, full by 560.
// THE LOOP: 1100-1124 the inversion RIPPLES back out from BEAN's hands (invertAt: a soft circular wipe) -> 1128 flows into frame 0.
// So: the portrait (frozen frame 110 of shot 1) must be BEAN's BEST, most saturated look: red + cream stripes, peach skin, brown hair, a
// warm gold sky (it inverts to cyan stripes, blue skin, a blue sky).
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact in line one ("Your eyes can see colours that aren't there."), the viewer TRIES IT (the stare 106-457 + the white
//   458-563), climbing to ONE twist: the BEAN you saw was never on your screen: your brain painted him.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("Stare" 106, "white" 475, "tired" 644, "quiet" 765, "yellow" 829,
//   "screen" 959, "painted" 1000): glides >= 18 frames, eased, never a whip + 7 HARD CUTS (458 THE WHITE; 563 "Your eyes have" THE SENSOR
//   ROOM; 857 "Now the weird part" THE TURN; 893 "The BEAN you just saw" THE DEN; 938 "was never" THE MEME (in); 985 "Your brain painted"
//   THE STUDIO (meme out); 1039 "Follow") + THE LOOP (1128 flows into 0). No dissolves.
// 3 LIGHT low sun, long shadows, blue shade, haze: THE GARDEN AT GOLDEN HOUR (hook, stare, follow) -> THE SENSOR ROOM inside the eye (a low
//   sun slanting in UNDER the half-lowered EYELID SHUTTER of the big round pupil window: long shadows, blue shade, haze) -> **THE TURN "Now
//   the weird part" (857, HARD CUT): the EYELID SHUTTER SNAPS FULLY OPEN (858-864) and a GOLDEN SUNBEAM FLOODS the room (look ramp eye ->
//   flood 860-878): cause (the shutter) + effect (the flood) in ONE frame** -> THE DEN at dusk (a warm table lamp + the phone's white glow,
//   blue window) -> THE MEME (the den, a cool ghostly key) -> THE STUDIO in the brain (a warm lamp + a low sun through a round window) ->
//   FOLLOW = exactly the hook's golden light (for the loop).
// 4 FACES one feeling per line; THE MEME ONLY at the peak: HARD CUT in at 938 ("was never on your screen"), out on the HARD CUT 985: BEAN
//   discovers he is a HALLUCINATION: he turns TRANSLUCENT (the den shows through him), lifts his see-through hands, HORRIFIED (jaw drops long,
//   hair stands up), the bubble "I'M NOT REAL?!", and on "screen" (959) his outline breaks into loose painted brush strokes for a beat.
//   New: no earlier short used it (ruler = the soap-opera swoon, eigengrau = the head lid, swallow = sunglasses, nose = cross-eyes, twonose =
//   the deadpan mugshot, finger = the x-ray bones).
// Every character GENERIC: the sensor crew are little generic bean workers (red / green / blue hard hats); the painter is a generic bean in a
// beret + smock. No logos, no brands, no platform UI: the phone is a plain generic slab; the FOLLOW sign is a generic pink pill.
// Watermark + captions on (Ghost.tsx).
// World units metres. PLACES (separate world offsets):
//   GARDEN = HOME (0,0,0)  THE BACK GARDEN (shots 1 hook + stare, 8 follow + the loop): the twonose garden's HOOK SPOT (BEAN_L at x 0, the
//                    hedge behind, a warm gold sky). BEAN faces +z; cameras at +z.
//   EYE (1000,0,0)   THE SENSOR ROOM (shots 3 sensors, 4 turn): a cosy control room INSIDE the eye: the big round PUPIL WINDOW on the back
//                    wall (its EYELID SHUTTER half down), three crew desks with big colour dials, the "YELLOW!" light-box sign.
//   DEN (2000,0,0)   THE DEN (shots 5 screen, 6 meme): a cosy living room at dusk: a sofa, a table lamp, the PHONE on a little stand on the
//                    coffee table showing plain WHITE (+ the dot), a window with blue dusk.
//   STUDIO (3000,0,0) THE STUDIO (shot 7 painted): an attic art studio inside the brain: the PAINTER at his EASEL, the canvas of BEAN in real
//                    colours, a round window with a low sun, a warm lamp.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1129;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1806400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
/** alias: the garden IS the home place */
export const GARDEN: V3 = HOME;
export const EYE: V3 = [1000, 0, 0];
export const DEN: V3 = [2000, 0, 0];
export const STUDIO: V3 = [3000, 0, 0];

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK + THE STARE (the golden garden, BEAN_L; INVERTED 0-457; C1hook STILL 0-86 -> glide 86-104 -> C1stare STILL) ----
  your: 0,        // frame 0 = the SCROLL-STOPPER (already COLOUR-INVERTED: the whole 3D layer): BEAN BIG (~60 % of the frame height), CENTRED,
                  //   fully in frame, both hands raised in front of his chest, palms toward his face, staring at his BLUE hands, SHOCKED
                  //   (eyes huge, mouth a tall "O", brows up, hair on end): "why am I blue?!"
  eyes: 8,        // "Your EYES (8) can SEE (19) COLOURS (25) that AREN'T (40) THERE (47).": he flips his hands over (palms -> backs 24-32:
  colours: 25,    //   still blue), pats his cheek once (34-42: blue too), then looks UP at the lens, baffled (44-52), held
  there: 47,
  try: 74,        // "TRY IT (83).": his RIGHT hand POINTS AT THE VIEWER (70-78, overshoot 76: the INDEX finger CLEARLY extended, the THUMB
  it: 83,         //   up, the other three curled: never a lone upright middle finger), a cheeky "you!" grin, held to 86
  settle: 86,     // 86-108: the glide to C1stare + he SETTLES into THE STARE PORTRAIT (both arms down at his sides, shoulders square, head
                  //   level, eyes wide open to the lens, a calm little closed smile): hookAt.settle 0 -> 1, FULLY settled by 108
  stare: 106,     // "STARE (106) at the DOT (120) on BEAN'S (133) NOSE (144)...": THE STARE (see the header). The dot scales in 112-118 (fully
  dot: 120,       //   on before "dot"). The 3D layer is FROZEN at STARE.f0 (110) from 110 to 457
  nose: 144,
  away: 188,      // "and DON'T (177) look AWAY (188). KEEP (212) STARING (219).": nothing moves; captions only (in the band)
  staring: 219,
  pause: 250,     // THE SILENT STARE (250-457): captions HIDDEN, nothing moves, a calm drone + soft ticks (audio)
  // ---- shot 2 THE WHITE (HARD CUT 458; no 3D until 515) ----
  now: 458,       // "NOW look at the WHITE (475)! SEE (495) HIM (502)?": pure #FFFFFF + the dot (same px) + the watermark + captions: the viewer
  white: 475,     //   sees the ghost BEAN in real colours. A bright "ping" at 458 (audio)
  see: 495,
  in: 515,        // "IN his REAL (525) COLOURS (533)?": the NORMAL-colour portrait (the same frozen frame, not inverted) fades in very softly
  real: 525,      //   515 -> 560 (stareAt.reveal), the dot fades out 548-560; held to the cut
  colours2: 533,
  // ---- shot 3 THE SENSOR ROOM (HARD CUT 563; C3crew STILL 563-608 -> glide 608-634 -> C3blue STILL 634-772 -> glide 772-790 -> C3win STILL) ----
  your2: 563,     // "Your EYES (570) have COLOUR SENSORS (593)...": inside the eye: three little bean workers (RED, GREEN, BLUE hard hats) at
  sensors: 593,   //   their control desks, each with a big glowing colour DIAL; the low sun slants in under the half-lowered EYELID SHUTTER of
                  //   the big round pupil window; each worker's dial lights on "sensors" (591 R, 596 G, 601 B: a ripple) + a proud salute
  tired: 644,     // "and they GET TIRED (644).": the BLUE worker YAWNS (640-662: a huge yawn, both arms stretched up: NEVER a single raised finger)
  stare2: 682,    // "STARE at BLUE (694) long enough...": the window floods BLUE (a big blue glow outside the pupil window): a BLUE BLAST hits
  blue: 694,      //   the blue worker (686-726): he braces at his dial, his dial pinned to max, sweat drops, his hat tilts
  quiet: 765,     // "and your BLUE SENSORS (748) go QUIET (765)...": he slumps onto his desk ASLEEP (758-770), his dial dims to dark, a "Zzz"
                  //   bubble floats up (766+), soft snores
  so: 789,        // "so you SEE (798) the OPPOSITE (807): YELLOW (829).": the window turns plain WHITE (785-792: "look at the white"); the RED + GREEN
  opposite: 807,  //   workers (still awake) crank their dials up together (795-815): a warm red + green glow mixes; the "YELLOW!" light-box sign
  yellow: 829,    //   (on two drop rods from the ceiling) SLAMS on (827-833, overshoot) bright yellow; the two cheer (832-850); the blue one snores on
  // ---- shot 4 THE TURN (HARD CUT 857; the sensor room; C4shutter STILL) ----
  now2: 857,      // "NOW the WEIRD (866) PART (874).": THE EYELID SHUTTER SNAPS FULLY OPEN (858-864, a bounce 864-868) and a GOLDEN SUNBEAM
  weird: 866,     //   FLOODS the room (look ramp eye -> flood 860-878): the crew squint + shield their eyes (864-880); the blue worker jolts
  part: 874,      //   awake (868); held
  // ---- shot 5 THE DEN: THE SCREEN (HARD CUT 893; C5room STILL 893-906 -> glide 906-926 -> C5screen STILL) ----
  the: 893,       // "The BEAN (899) you JUST SAW (917)...": a cosy den at dusk; the PHONE on its stand on the coffee table showing plain WHITE with
  bean: 899,      //   the little dark DOT (the same white the viewer just looked at); the camera pushes in until the white screen fills most of
  saw: 917,       //   the frame (926), STILL: nothing on it. A slow beat
  // ---- shot 6 THE MEME (HARD CUT in 938, out 985; THE DEN; C6meme STILL) ----
  was: 938,       // "was NEVER (945) on your SCREEN (959).": THE MEME (rule 4): see the header. BEAN beside the coffee table, cheerful (938) ->
  never: 945,     //   he turns TRANSLUCENT from the feet up (942-952: a shimmer sweep); lifts his see-through hands (948-956), sees the room
  screen: 959,    //   through them: HORRIFIED (953-958: jaw drops long, eyes huge, hair stands up); the bubble "I'M NOT REAL?!" pops (958-964,
                  //   held); on "screen" (959-967) his outline breaks into loose PAINT strokes and snaps back; he pokes his own forearm and his
                  //   finger goes THROUGH it (970-980); held to the cut
  // ---- shot 7 THE STUDIO (HARD CUT 985; C7studio STILL) ----
  your3: 985,     // "Your BRAIN (991) PAINTED (1000) HIM (1010).": the PAINTER (beret, smock, palette) at his EASEL adds the LAST STROKE (993-1001:
  brain: 991,     //   the red nose dab lands ON "painted" 1000) to a canvas of BEAN in REAL colours; steps back proud (1002-1010) and presents
  painted: 1000,  //   it with an open palm (1010-1020: all fingers together); a smug nod (1022)
  him: 1010,
  // ---- shot 8 FOLLOW + THE LOOP (HARD CUT 1039; the hook's golden light; C8follow STILL -> glide to C1hook 1098-1129) ----
  follow: 1039,   // "FOLLOW for more weird body FACTS (1082).": BEAN pops the FOLLOW sign up in his LEFT hand (1039-1051: dip, up, overshoot,
  facts: 1082,    //   settle; BESIDE him, screen-right, never across his face); a clean THUMBS-UP with his right hand (1049-1055, held to 1084).
  loop: 1086,     //   THE LOOP: the sign goes STRAIGHT DOWN out of the frame bottom (1086-1096, his fist on its pole); he raises both hands in
  end: 1129,      //   front of his chest to look at them (1096-1108 = frame 0's pose); THE INVERSION RIPPLES out from his hands (1100-1124);
                  //   his face drops into the frame-0 SHOCK (1110-1120) = frame 0
} as const;

export type Look = "gold" | "eye" | "flood" | "den" | "meme" | "studio";
export type Place = "home" | "eye" | "den" | "studio";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 458, look: "gold", place: "home", light: "golden" },     // THE HOOK + THE STARE (INVERTED; frozen 110-457): "Your eyes ... Keep staring." (0-234) + THE PAUSE
  { id: 2, a: 458, b: 563, look: "gold", place: "home", light: "golden" },   // THE WHITE (HARD CUT; no 3D 458-514; then shot 1's frozen layer fading in): "Now look at the white! ... In his real colours?" (458-549)
  { id: 3, a: 563, b: 857, look: "eye", place: "eye", light: "golden" },     // THE SENSOR ROOM (HARD CUT): "Your eyes have colour sensors ... yellow." (563-845)
  { id: 4, a: 857, b: 893, look: "eye", place: "eye", light: "golden" },     // THE TURN (HARD CUT; eye -> flood 860-878): "Now the weird part." (857-885)
  { id: 5, a: 893, b: 938, look: "den", place: "den", light: "golden" },     // THE SCREEN (HARD CUT): "The BEAN you just saw..." (893-930)
  { id: 6, a: 938, b: 985, look: "meme", place: "den", light: "golden" },    // THE MEME (HARD CUT in + out): "was never on your screen." (938-973)
  { id: 7, a: 985, b: 1039, look: "studio", place: "studio", light: "golden" }, // PAINTED (HARD CUT): "Your brain painted him." (985-1017)
  { id: 8, a: 1039, b: 1129, look: "gold", place: "home", light: "golden" }, // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (1039-1096)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; the reveal 515-560 is Ghost.tsx's opacity on the frozen layer) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["eye", "flood", 860, 878, "eye"],   // THE TURN "Now the weird part": the eyelid shutter snaps open, the golden sunbeam floods in
];
/** shots that share another shot's (frozen) sun: the garden shots share shot 1's (THE LOOP 1128 -> 0 needs 8 == 1); 4 = 3; 6 = 5 */
export const SUN_FROM: Record<number, number> = { 2: 1, 8: 1, 4: 3, 6: 5 };
export const CUTS = [458, 563, 857, 893, 938, 985, 1039];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + FOLLOW (8) share the hook spot + light; THE LOOP: endAt at 1129 == hookAt at 0. **1129 is PRIME: no periodic idle gag
 *  can loop.** Every idle motion in the garden must be EQUAL at 0 and 1129 (amplitude 0 at both ends, e.g. eased out by 1110); the stare is
 *  frozen by Ghost.tsx, but the hook (0-110) must still never pop. */
export const inHook = (id: number) => id === 1 || id === 8;
/** every garden shot (BEAN at the hook spot) */
export const inGarden = (id: number) => SHOTS[id - 1].place === "home";
/** compat alias (inherited kits): "in the garden" */
export const inRoom = inGarden;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;

// ---------------- THE AFTERIMAGE CONTRACT (lead: Ghost.tsx implements it; every module may read it) ----------------
/** THE STARE: f0 = the FROZEN frame (BEAN fully settled by 108; Ghost.tsx draws shot 1 at fr = f0 for every frame in [f0, white)), dotIn =
 *  the fixation dot's scale-in (dark, DOT_PX across, on his nose tip), band = the caption band's fade-in (during the glide), capOff = the
 *  captions are hidden (the silent pause), white = the HARD CUT to #FFFFFF, reveal = the normal-colour portrait's soft fade-in, dotOut = the
 *  dot's fade-out, end = the cut to shot 3. */
export const STARE = { f0: 110, dotIn: [112, 118] as [number, number], band: [88, 104] as [number, number], capOff: [250, 458] as [number, number], white: 458, reveal: [515, 560] as [number, number], dotOut: [548, 560] as [number, number], end: 563 };
/** the dot's diameter in FINAL-OUTPUT px (1440 x 2560) + the caption band (final px: y from BAND_Y0 to the frame bottom) */
export const DOT_PX = 15, BAND_Y0 = 2196;
/** the contract dot position (final px) = where C1stare puts NOSE_L (dead centre). Ghost.tsx projects cast's noseAt(1, f0) through camAt(1, f0)
 *  and uses that; cast + the cam pass keep it within ~20 px of this. */
export const STARE_DOT: [number, number] = [720, 1280];
/** the stare state at global frame f: frozen (draw shot 1 at fr = STARE.f0), dot (0..1 scale/opacity), band (0..1), caps (captions shown),
 *  white (the white phase: 458-562), reveal (0..1 the normal portrait's opacity over the white), layer3d (draw a 3D layer at all) */
export const stareAt = (f: number) => {
  const white = f >= STARE.white && f < STARE.end;
  const frozen = f >= STARE.f0 && f < STARE.end && !(white && f < STARE.reveal[0]);
  const dot = f < STARE.dotIn[0] || f >= STARE.end ? 0 : f < STARE.dotIn[1] ? smooth((f - STARE.dotIn[0]) / (STARE.dotIn[1] - STARE.dotIn[0])) : f < STARE.dotOut[0] ? 1 : 1 - smooth((f - STARE.dotOut[0]) / (STARE.dotOut[1] - STARE.dotOut[0]));
  const band = f >= STARE.white ? 0 : smooth((f - STARE.band[0]) / (STARE.band[1] - STARE.band[0]));
  const reveal = white ? smooth((f - STARE.reveal[0]) / (STARE.reveal[1] - STARE.reveal[0])) : 0;
  return { frozen, fr: frozen ? STARE.f0 : undefined, dot, band, caps: !(f >= STARE.capOff[0] && f < STARE.capOff[1]), white, reveal, layer3d: !white || f >= STARE.reveal[0] };
};
/** THE INVERSION at global frame f (Ghost.tsx: a backdrop-filter invert over the 3D layer only): k (0 = normal, 1 = inverted somewhere),
 *  full (the whole frame), c / r (final px: the circular RIPPLE's centre + radius while it grows; soft edge WIPE.feather px + a thin bright
 *  ring). 0-457: full. 458-1099: none (the reveal 515-560 is NORMAL colours). THE LOOP: 1100-1124 the ripple grows from BEAN's hands (WIPE.c
 *  = HANDS_L on screen in the C8follow -> C1hook glide; the cam pass checks it) to cover the frame; 1124+ full (= frame 0). */
export const WIPE = { f0: 1100, f1: 1124, c: [720, 1500] as [number, number], feather: 70 };
export const invertAt = (f: number) => {
  if (f < STARE.white) return { k: 1, full: true, c: WIPE.c, r: 4000 };
  if (f < WIPE.f0) return { k: 0, full: false, c: WIPE.c, r: 0 };
  if (f >= WIPE.f1) return { k: 1, full: true, c: WIPE.c, r: 4000 };
  const u = (f - WIPE.f0) / (WIPE.f1 - WIPE.f0), e = u * u * (3 - 2 * u);
  return { k: 1, full: false, c: WIPE.c, r: 3100 * e };
};
/** which 3D layers Ghost.tsx draws at global frame f: shots live, except THE STARE (110-457: shot 1 frozen at STARE.f0), THE WHITE
 *  (458-514: shot 1 frozen at alpha 0 = pure white; the canvas stays MOUNTED so the reveal never starts on a cold WebGL context) and THE
 *  REVEAL (515-562: shot 1 frozen, alpha = reveal, NOT inverted). */
export const layersAt = (f: number): { id: number; alpha: number; fr?: number; hidden?: boolean }[] => {
  const S = stareAt(f);
  if (S.white) return [{ id: 1, alpha: S.reveal, fr: STARE.f0, hidden: !S.layer3d }];
  if (S.frozen) return [{ id: 1, alpha: 1, fr: STARE.f0 }];
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- story state helpers ----------------
const ramp = (t: number, t0: number, d: number) => smooth((t - t0) / d);
const T = (f: number) => f / FPS;
const pulse = (t: number, t0: number, up: number, hold: number, down: number) => ramp(t, t0, up) * (1 - ramp(t, t0 + up + hold, down));
/** 0/1 pulse train of `hz` between t0 and t1 (for two-drawing alternations: never a per-frame strobe) */
export const beat2 = (t: number, t0: number, t1: number, hz: number) => (t >= t0 && t < t1 ? (Math.floor((t - t0) * hz * 2) % 2 === 0 ? 1 : 0) : 0);
/** frame-PAIR alternation -1 / +1 (two-drawing wobbles: never a per-frame strobe) */
export const pair = (f: number) => (Math.floor(f / 2) % 2 ? 1 : -1);
/** eased piecewise keys [frame, ...values]: holds outside, smooth between neighbours */
export function keys(f: number, K: number[][]): number[] {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = smooth((f - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
}
/** a point a fraction u (0..1) along a 3D polyline (constant speed) */
export const along3 = (P: V3[], u: number): V3 => {
  const L: number[] = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]));
  const d = clamp01(u) * L[L.length - 1];
  let i = 1;
  while (i < P.length - 1 && d > L[i]) i++;
  const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), A = P[i - 1], B = P[i];
  return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k];
};
export const polyLen3 = (P: V3[]) => { let s = 0; for (let i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]); return s; };
/** a damped impact envelope: a at frame f0, decaying with `decay` frames; 0 before it */
const wob = (f: number, f0: number, a = 1, decay = 5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / decay));
/** CUMULATIVE ramp (QA lesson: cumulative effects only ever GROW, never flicker back): a monotonic smooth climb f0 -> f1 */
const grow = (f: number, f0: number, f1: number) => smooth((f - f0) / (f1 - f0));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL (1129 is PRIME: never key a periodic gag that must loop on it; use it only to read "where in the loop") */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** (kit compat) the idle shimmer period of the twonose kits; in this short only OUTSIDE the garden (no loop constraint there) */
export const GLINT_P = 34;
export const glintPh = (f: number) => (loopF(f) % GLINT_P) / GLINT_P;
/** (kit compat) a smooth small rub offset */
export const RUB_P = 16;
export const rubAt = (f: number, f0: number) => (f < f0 ? 0 : smooth((f - f0) / 4) * Math.sin(((f - f0) / RUB_P) * Math.PI * 2));
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE HOOK + THE STARE (shot 1; shot 2 reads the frozen pose). look (0..1 BEAN looks DOWN at his raised blue hands: 1 at frame 0; 0 by 52
 *  as he looks up), hands (0..1 both hands raised in front of his chest, palms to his face: 1 at frame 0; down 62-70), flip (0..1 the hands
 *  flip palms -> backs 24-32), cheek (0..1 his right hand pats his cheek 34-42), up (0..1 he looks UP at the lens 44-52, baffled), shock (0..1
 *  the frame-0 SHOCK face: 1 at 0, eases to "baffled" 44-56), point (0..1.08 THE POINT at the viewer 70-78, overshoot 76, held to 86, down
 *  86-100: index + thumb out, the other three curled), grin (0..1 the cheeky "you!" grin 72-90), settle (0..1 into THE STARE PORTRAIT 86-108:
 *  arms down, shoulders square, head level, eyes wide to the lens, a calm closed smile; 1 from 108 = the FROZEN pose), blinkOK (1 = blinks
 *  allowed: 0 from 98 so the frozen frame can never catch a lid). THE LOOP: endAt at 1129 == hookAt at 0. */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { look: 0, hands: 0, flip: 0, cheek: 0, up: 0, shock: 0, point: 0, grin: 0, settle: 0, blinkOK: 0 };
  if (id !== 1 && id !== 2) return Z;
  const g = id === 2 ? STARE.f0 : f;   // shot 2 = the reveal: the frozen stare pose
  const settle = glide((g - 86) / 22);
  return {
    look: 1 - ramp(T(g), T(44), T(8)), hands: (1 - ramp(T(g), T(62), T(8))) * (1 - settle), flip: ramp(T(g), T(24), T(8)),
    cheek: pulse(T(g), T(34), T(3), T(3), T(3)), up: ramp(T(g), T(44), T(8)) * (1 - settle), shock: 1 - ramp(T(g), T(44), T(12)),
    point: keys(g, [[70, 0], [76, 1.08], [78, 1], [86, 1], [96, 0]])[0], grin: pulse(T(g), T(72), T(4), T(8), T(6)), settle, blinkOK: g < 98 ? 1 : 0,
  };
};
/** THE SENSOR ROOM (shot 3, local to EYE): litR / litG / litB (0..1 each worker's dial lights on "sensors" 591 / 596 / 601), yawn (0..1 the
 *  BLUE worker's huge yawn 640-662), blueWin (0..1 the pupil window floods BLUE 682-690; off 782-790), blast (0..1 the blue blast on the
 *  blue worker 686-726), brace (0..1 he braces 688-726), droop (0..1 he slumps ASLEEP on his desk 758-770, held), dim (0..1 his dial dims
 *  760-776, held), zzz (0..1 the "Zzz" bubble 766+, held; zzzPh its slow float phase), whiteWin (0..1 the window turns plain WHITE 785-792,
 *  held), crank (0..1 RED + GREEN crank their dials up 795-815, held), yellow (0..1.1 the "YELLOW!" light-box sign slams on 827-833, held 1),
 *  cheer (0..1 the two cheer 832-850). Shot 4 reads the end state (+ turnAt). */
export const sensorAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { litR: 0, litG: 0, litB: 0, yawn: 0, blueWin: 0, blast: 0, brace: 0, droop: 0, dim: 0, zzz: 0, zzzPh: 0, whiteWin: 0, crank: 0, yellow: 0, cheer: 0 };
  if (id === 4) return { ...Z, litR: 1, litG: 1, litB: 1, droop: 1 - ramp(T(f), T(868), T(6)), dim: 1, zzz: 1 - ramp(T(f), T(866), T(4)), zzzPh: (f % 60) / 60, whiteWin: 1, crank: 1, yellow: 1 };
  if (id !== 3) return Z;
  return {
    litR: ramp(T(f), T(591), T(4)), litG: ramp(T(f), T(596), T(4)), litB: ramp(T(f), T(601), T(4)), yawn: pulse(T(f), T(640), T(6), T(10), T(6)),
    blueWin: ramp(T(f), T(682), T(8)) * (1 - ramp(T(f), T(782), T(8))), blast: pulse(T(f), T(686), T(6), T(28), T(6)), brace: pulse(T(f), T(688), T(5), T(28), T(5)),
    droop: grow(f, 758, 770), dim: grow(f, 760, 776), zzz: ramp(T(f), T(766), T(6)), zzzPh: (f % 60) / 60, whiteWin: grow(f, 785, 792), crank: grow(f, 795, 815),
    yellow: keys(f, [[827, 0], [831, 1.1], [833, 1]])[0], cheer: ramp(T(f), T(832), T(6)),
  };
};
/** THE TURN (shot 4, local to EYE): shutter (0 = half down .. 1 = FULLY OPEN: snaps 858-863 overshoot, a bounce to 868), flood (0..1 the
 *  golden sunbeam floods the room 860-878 = the look ramp), squint (0..1 the crew squint + shield their eyes 864-874, held), jolt (envelope
 *  868: the blue worker jolts awake; sensorAt(4).droop lifts 868-874). */
export const turnAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { shutter: 0, flood: 0, squint: 0, jolt: 0 };
  return { shutter: keys(f, [[858, 0], [863, 1.06], [866, 0.97], [868, 1]])[0], flood: ramp(T(f), T(860), T(18)), squint: ramp(T(f), T(864), T(10)), jolt: wob(f, 868, 1, 5) };
};
/** THE SCREEN (shot 5 + the meme's background, local to DEN): glow (1: the phone screen is lit plain WHITE + the dark dot: a STEP with the
 *  cut), push (0..1 the camera's push-in 906-926: information only, the camera is CAMS). */
export const screenAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5 && id !== 6) return { glow: 0, push: 0 };
  return { glow: 1, push: id === 5 ? glide((f - 906) / 20) : 1 };
};
/** THE MEME (shot 6, THE DEN; BEAN beside the coffee table): meme (1 for the whole shot: a STEP at 938, ends on the hard cut 985), ghost
 *  (0..1 he turns TRANSLUCENT from the feet up 942-952; held: his card's opacity -> ~0.35 + a cool rim glow; the sweep front = ghost),
 *  hands (0..1 he lifts both see-through hands to chest/face level, palms to him, 948-956, held; NEVER over his face), horror (0..1 the
 *  HORRIFIED face 953-958: jaw drops long, eyes huge, hair stands up, held), bubble (0..1.1 "I'M NOT REAL?!" pops 958-964, held), paint (0..1
 *  his outline breaks into loose painted strokes and snaps back 959-967), poke (0..1 he pokes his own forearm with his other INDEX finger and
 *  it passes THROUGH 970-980). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 6) return { meme: 0, ghost: 0, hands: 0, horror: 0, bubble: 0, paint: 0, poke: 0 };
  return {
    meme: 1, ghost: grow(f, 942, 952), hands: ramp(T(f), T(948), T(8)), horror: ramp(T(f), T(953), T(5)), bubble: keys(f, [[958, 0], [962, 1.1], [964, 1]])[0],
    paint: pulse(T(f), T(959), T(2), T(4), T(2)), poke: pulse(T(f), T(970), T(4), T(4), T(2)),
  };
};
/** PAINTED (shot 7, local to STUDIO): canvas (0..1 how finished the canvas of BEAN is: 0.92 at the cut, 1 when the LAST STROKE lands on
 *  "painted" 1000: CUMULATIVE), stroke (0..1 the brush arm's last stroke 993-1001: the brush tip ON paintTip()), proud (0..1 he steps back
 *  proud 1002-1010, held), present (0..1 he presents the canvas with an open palm 1010-1020, held), nod (envelope 1022: a smug nod). */
export const paintAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 7) return { canvas: 0, stroke: 0, proud: 0, present: 0, nod: 0 };
  return { canvas: 0.92 + 0.08 * grow(f, 993, 1000), stroke: ramp(T(f), T(993), T(8)) * (1 - ramp(T(f), T(1002), T(6))), proud: ramp(T(f), T(1002), T(8)), present: ramp(T(f), T(1010), T(10)), nod: wob(f, 1022, 1, 6) };
};
/** FOLLOW + THE LOOP, shot 8 (local to HOME, the hook's spot + light): sign (0..1.06 THE FOLLOW sign in his LEFT hand: a dip 1039-1041, up
 *  1041-1047 (overshoot), settle 1051, held), thumbs (0..1 a clean THUMBS-UP with his RIGHT hand 1049-1055, held to 1084, down 1084-1090),
 *  down (0..1 the sign goes STRAIGHT DOWN out of the frame bottom, his fist on its pole 1086-1096), hands (0..1 both hands rise in front of
 *  his chest, palms to his face 1096-1108 = frame 0's pose), look (0..1 he looks down at them 1098-1106), shock (0..1 the frame-0 SHOCK
 *  1110-1120), grin (1 -> 0 as the shock lands). THE LOOP rule: at frame 1129 every value equals hookAt at 0 (hands = look = shock = 1), the
 *  camera C1hook, the inversion full (invertAt). */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, thumbs: 0, down: 0, hands: 0, look: 0, shock: 0, grin: 0 };
  if (id !== 8) return Z;
  const shock = ramp(T(f), T(1110), T(10));
  return {
    sign: keys(f, [[1039, 0], [1041, -0.08], [1047, 1.06], [1051, 1]])[0], thumbs: ramp(T(f), T(1049), T(6)) * (1 - ramp(T(f), T(1084), T(6))),
    down: ramp(T(f), T(1086), T(10)), hands: glide((f - 1096) / 12), look: ramp(T(f), T(1098), T(8)), shock, grin: 1 - shock,
  };
};

// ---------------- BEAN's BODY CONTRACT (the twonose BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (twonose cast_rl_limb rlArm + cast_tn_hand: one
 *  renderer, one sleeve, one skin tone, one ink weight, one finger-level hand set; the forearm ALWAYS drawn from the sleeve to the hand). */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (= 1.57; kit compat) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
export const ARM_Y = SHOULDER_Y + 0.01;
/** THE FINGER-LEVEL HAND (twonose cast_tn_hand.ts, inherited: ONE design for every hand, every shot): palm PALM_M + four separate 3-joint
 *  fingers (index FING_M, middle MID_M, FING_W wide, nails) + a thumb. HAND LAW (twonose QA): NO pose may read as an obscene gesture in ANY
 *  frame: never a lone upright MIDDLE finger (the point = index + thumb out; curls blend per joint so the middle never leads), no palm-in
 *  "V", no fist with the middle knuckle raised. */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to their place) ----------------
/** THE BACK GARDEN (local to HOME) = the twonose garden (sets_garden.ts, inherited). THE HOOK SPOT: BEAN's soles BEAN_L (shots 1, 8), a low
 *  HEDGE behind at HEDGE_Z, a warm gold SKY. THE STARE PORTRAIT (C1stare): NOSE_L = his nose tip = the DOT (cast's noseAt is the drawn nose;
 *  the camera looks straight at it, so it lands on STARE_DOT); everything behind his head + shoulders in C1stare = calm warm sky + the hedge
 *  top (no sun disc, no tree crown, no roof, no bird, no high-contrast detail). HANDS_L = the centre of his raised hands in frame 0 (the
 *  ripple's origin WIPE.c on screen). CAMERA SPACE z > 0.3 in front of BEAN_L stays EMPTY. The WATERMARK corner = calm sky. */
export const GROUND_Y = 0;
export const BEAN_L: V3 = [0, GROUND_Y, 0];
export const HEDGE_Z = -2.6;
export const NOSE_L: V3 = [0, 1.2422, 0];   // = cast noseAt(1, STARE.f0) (the DRAWN nose ball centre, on his card): C1stare aims at it -> STARE_DOT exactly
export const HANDS_L: V3 = [0, 1.0, 0.22];
/** INHERITED garden dressing positions (the ruler / twonose garden: sets_garden.ts imports them; not used by any ghost shot) */
export const DECK_L: V3 = [0.15, GROUND_Y, -0.7];
export const DECK_SEAT_L: V3 = [0.12, 0.36, -0.55];
export const CRATE_L: V3 = [3.05, GROUND_Y, -0.05];
export const CRATE_H = 0.42;
export const BEAN2_L: V3 = [3.05, GROUND_Y, 0.2];
export const BENCH_H = 0.5;
export const BENCH_L: V3 = [2.45, BENCH_H, 0.0];
export const SHOE_L: V3 = [3.02, GROUND_Y, 0.42];
export const SHED_L: V3 = [3.4, GROUND_Y, -2.4];
export const BEAN3_L: V3 = [-3.5, GROUND_Y, 0];
export const FENCE_Z = -0.32;
export const CHART_L: V3 = [-3.5, GROUND_Y, FENCE_Z + 0.03];
export const SQ_L: V3 = [BEAN3_L[0], GROUND_Y, 0.08];
export const ARTIST_IN_L: V3 = [-6.85, GROUND_Y, 1.15];
export const EASEL_L: V3 = [-5.15, GROUND_Y, 1.25];
/** the garden sun's world bearing (deg, atan2(z, x) of the horizontal vector TOWARD the sun; behind-left of the hook spot) + elevation */
export const SUN_BEARING = 235, SUN_EL_GOLD = 9, SUN_EL_DUSK = 0.8;
export const HILL_DIST = 90, HILL_H = 6.5;
export const HILL_L: V3 = [Math.cos((SUN_BEARING * Math.PI) / 180) * HILL_DIST, HILL_H, Math.sin((SUN_BEARING * Math.PI) / 180) * HILL_DIST];

/** THE SENSOR ROOM (local to EYE; shots 3 + 4): a CLOSED cosy control room INSIDE the eye (floor GROUND_Y, back wall EYE_BACK_Z, side walls
 *  +-EYE_HW, ceiling EYE_CEIL: fills every camera, never a box in a void). THE PUPIL WINDOW: a big ROUND window (radius WIN_R) centred on
 *  WIN_L in the back wall (an iris-coloured ring frame: warm green-brown radial stripes, cute, never anatomical), looking OUT at a low warm
 *  sun (bearing EYE_SUN_BEARING = straight out, -z, el EYE_SUN_EL) over soft far hills; its EYELID SHUTTER = a roller blind with lashes along
 *  its bottom edge, HALF DOWN (its bottom edge at LID_Y0) until THE TURN snaps it fully up (LID_Y1). The window's view turns BLUE
 *  (sensorAt.blueWin) then WHITE (whiteWin). THE CREW (soles; facing the camera behind their desks, slightly angled in): RED_L, GREEN_L,
 *  BLUE_L (card scale CREW_SC); each desk top at DESK_H with a big round colour DIAL (DIAL_D across) on its front at dialOf(P), tilted to the
 *  camera. THE "YELLOW!" LIGHT-BOX SIGN: centred on YELLOW_L above the crew (YELLOW_W x YELLOW_H), hanging on two rods from the ceiling.
 *  CAMERA SPACE z > 1.0 EMPTY. Watermark corner = calm wall / ceiling. */
export const EYE_BACK_Z = -2.6, EYE_HW = 2.8, EYE_CEIL = 3.6;
export const WIN_L: V3 = [0, 2.0, EYE_BACK_Z + 0.02];
export const WIN_R = 1.15;
export const LID_Y0 = 2.35, LID_Y1 = 3.25;
export const EYE_SUN_BEARING = 270, EYE_SUN_EL = 6;
export const RED_L: V3 = [-0.85, GROUND_Y, -0.55], GREEN_L: V3 = [0.0, GROUND_Y, -0.85], BLUE_L: V3 = [0.85, GROUND_Y, -0.55];
/** the crew stand ON their soles: their body card sits CREW_DZ in front of the soles point (just behind the desk's back face, desk front
 *  at DESK_Z1); crewAt() returns that card foot point */
export const CREW_DZ = 0.12, DESK_Z0 = 0.15, DESK_Z1 = 0.3;
export const CREW_SC = 0.72;
export const DESK_H = 0.62, DIAL_D = 0.3;
/** a crew member's desk-front DIAL centre (local to EYE): in front of his soles at desk height */
export const dialOf = (P: V3): V3 => [P[0], DESK_H + 0.05, P[2] + 0.42];
/** (QA-B 7/17) hung LOW, over the window's lower half (centre 2.08, 0.6 m tall: >= 6 % of the frame in C3win + C4shutter): at 2.95 it sat in
 *  front of the eyelid shutter from every camera, so the turn's snap (858-864) happened behind it. Now the whole blind travel (LID_Y0 ->
 *  LID_Y1) + the housing read ABOVE the lit box in C4shutter, and it stays out of C3blue (above the frame) and the watermark corner. */
export const YELLOW_L: V3 = [0, 2.08, -1.3];
export const YELLOW_W = 1.8, YELLOW_H = 0.6;

/** THE DEN (local to DEN; shots 5 + 6): a CLOSED cosy living room at dusk (floor, back wall DEN_BACK_Z, side walls +-DEN_HW, ceiling DEN_CEIL):
 *  a sofa along the back wall, a WINDOW (blue dusk) screen-left, a TABLE LAMP (visible bulb + warm shade) at LAMP_L on a side table, a rug,
 *  a COFFEE TABLE (top TABLE_H) at TABLE_L with THE PHONE on a little stand: its SCREEN centred on PHONE_L facing +z (PHONE_W x PHONE_H, a
 *  plain dark generic slab, no logo, no UI: the screen plain WHITE + the small dark DOT in its centre). THE MEME: BEAN's soles DEN_BEAN_L
 *  (beside the coffee table, screen-right of it), facing the camera. Watermark corner = calm wall. */
export const DEN_BACK_Z = -2.4, DEN_HW = 2.6, DEN_CEIL = 2.7;
export const TABLE_L: V3 = [0, GROUND_Y, 0], TABLE_H = 0.42;
export const PHONE_L: V3 = [0, TABLE_H + 0.1, 0.02];
export const PHONE_W = 0.085, PHONE_H = 0.17;
export const LAMP_L: V3 = [1.42, GROUND_Y, -1.95];
export const DEN_BEAN_L: V3 = [0.55, GROUND_Y, 0.35];

/** THE STUDIO (local to STUDIO; shot 7): a CLOSED attic art studio INSIDE the brain (floor, back wall ST_BACK_Z, side walls +-ST_HW, a pink
 *  "brain-fold" plaster ceiling at ST_CEIL: cute, never anatomical): a ROUND WINDOW (a low sun) on the back wall screen-left, a warm hanging
 *  LAMP (visible bulb), paint pots, brushes in jars. THE EASEL: its CANVAS centred on CANVAS_L facing the camera, CANVAS_W x CANVAS_H: a
 *  painting of BEAN head + shoulders in REAL colours (the SAME portrait as the stare) (props draws it; paintAt.canvas). THE PAINTER's soles
 *  PAINTER_L (screen-right of the easel, three-quarter to the canvas, card scale PAINTER_SC); his brush tip lands ON paintTip() = BEAN's nose
 *  on the canvas (NOSE_UV) at 1000. */
export const ST_BACK_Z = -2.2, ST_HW = 2.4, ST_CEIL = 3.0;
export const CANVAS_L: V3 = [-0.35, 1.3, -0.4];
export const CANVAS_W = 0.72, CANVAS_H = 0.9;
export const NOSE_UV: [number, number] = [0, 0.02];
export const PAINTER_L: V3 = [0.5, GROUND_Y, -0.15];
export const PAINTER_SC = 0.9;
/** a point on the canvas from UV (-0.5..0.5 across, -0.5..0.5 up), dz in front of it (local to STUDIO) */
export const canvasPt = (uv: [number, number], dz = 0.01): V3 => [CANVAS_L[0] + uv[0] * CANVAS_W, CANVAS_L[1] + uv[1] * CANVAS_H, CANVAS_L[2] + dz];
const Hm = (x: number, y: number, z: number): V3 => at(HOME, x, y, z);

/** BEAN's SOLES (world) per shot: BEAN_L in the garden (1, 2, 8), DEN_BEAN_L in the meme (6) */
export const beanSoles = (id: number, _t: number): V3 => (id === 6 ? at(DEN, ...DEN_BEAN_L) : Hm(...BEAN_L));
/** the crew's soles (world) */
export const crewAt = (who: "R" | "G" | "B"): V3 => { const P = who === "R" ? RED_L : who === "G" ? GREEN_L : BLUE_L; return at(EYE, P[0], P[1], P[2] + CREW_DZ); };
/** the brush tip target on the canvas (world) */
export const paintTip = (): V3 => at(STUDIO, ...canvasPt(NOSE_UV, 0.02));

/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL, RL_PAL, TN_PAL: the copied kits import them) + GH_PAL */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
export const BF_PAL = {
  wingA: "#ffb23a", wingB: "#ff6aa8", wingC: "#7ad0ff", wingD: "#b88aff", wingEdge: "#241726", body: "#3a2a3a",
  blood: "#e0303a", bloodDk: "#a8182a", car: "#ff5a4a", stomach: "#ff9ab0", stomachDk: "#e0607e", meme: "#b8e0a0", memeDk: "#7ab07a",
  nerve: "#3ae0ff", nerveHi: "#c8f8ff", nerveDeep: "#0a1a4a", synapse: "#fff2a8", chatGut: "#ffe27a", chatBrain: "#d8dce4", chatInk: "#241726",
  sign: "#2a7a4a", signText: "#ffffff", alarm: "#e0242a", lever: "#e0242a", hazard: "#ffcc1e", lamp: "#ffd27a", spot: "#fff0c8",
};
export const WT_PAL = {
  scale: "#f4f0e8", scaleDk: "#b8b0a8", lcd: "#1e2a24", digit: "#ffb83a", digitGlow: "#ffd27a", water: "#7ad0ff", waterDk: "#3a8ad8",
  sweat: "#bfe8ff", jar: "#d8f0ff", fat: "#ffd84a", fatDk: "#e0a82a", carbon: "#3a3a4a", oxy: "#ff5a5a", oxyHi: "#ffffff", nope: "#e0242a",
  wall: "#f2a8b0", wallDk: "#c86a80", pipe: "#ff9ab0", leftCrew: "#2aa8a0", rightCrew: "#ff8a3a", coat: "#f8f8ff", gym: "#3a5ad8",
  banner: "#fff4dc", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726", pj: "#86a8e6",
};
export const NC_PAL = {
  wall: "#f2a8b0", wallDk: "#c86a80", tunnel: "#e88a98", pillow: "#ffb8c8", leftCrew: "#2aa8a0", leftCrewDk: "#1a7a74", rightCrew: "#ff8a3a",
  rightCrewDk: "#c85a1a", brass: "#d8a83a", clock: "#fff4dc", card: "#f4ecd0", onShift: "#4ad86a", offShift: "#e0404a", lab: "#5ab8ff",
  labDeep: "#1a2a6a", neon: "#7af0ff", lemon: "#ffe23a", pine: "#2a8a4a", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726",
};
export const SW_PAL = {
  juice: "#ffa21e", juiceHi: "#ffd27a", juiceDk: "#d8661a", glass: "#e8f6ff", jug: "#f4f0e8", grass: "#7cc04a", grassDk: "#3e8a3a",
  blanket: "#e8404a", blanketB: "#fff4e4", table: "#c8945a", squirrel: "#c8783a", crossPost: "#f4f0e8", crossRed: "#e0242a", crossWhite: "#ffffff",
  lampRed: "#ff2a2a", lampGreen: "#3af06a", air: "#f8f8ff", airDk: "#c8d8f0", airBlue: "#8ab8f0", airPipe: "#7ab8f0", airPipeDk: "#3a7ac8",
  foodPipe: "#ff9a6a", foodPipeDk: "#d8603a", throat: "#f4a8a0", head: "#ffcfa6", headDk: "#e09a78", room: "#fff0d8", tongue: "#ff7a8a",
  trap: "#e88a98", trapDk: "#b85a6a", stopRed: "#e0242a", stopText: "#ffffff", milk: "#fffdf6", milkDk: "#e8e0d0", rock: "#b8a8c8", rockDk: "#7a6a8a",
  duck: "#ffd83a", duckBeak: "#ff8a2a", curtain: "#5a7ad8", curtainDk: "#3a4aa8", wallpaper: "#fff0d8", crib: "#f4ece0", onesie: "#ff8a8a",
  onesieB: "#fff4ea", bottle: "#f0f8ff", teat: "#f0c8a0", shades: "#1a1424", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726",
};
export const EG_PAL = {
  eigen: "#4a4a56", eigenHi: "#6a6a78", eigenDk: "#33333d", fizz: "#e8e8f4", black: "#050507", shirt: "#060608", shirtSheen: "#3a3428",
  chipCard: "#f4efe4", stand: "#c8a070", curtain: "#2a3466", curtainDk: "#1a2048", slit: "#ffc870", lamp: "#ffc070", lampShade: "#ffe0a8",
  wallpaper: "#a8b8e0", bedsheet: "#f4d0d8", lid: "#f0a0a0", lidDk: "#c06a78", lash: "#241726", iris: "#b8742a",
  rod: "#9aa8ff", rodDk: "#5a64c8", mitt: "#e08a3a", mittDk: "#a85a20", field: "#2a2a48", fieldDk: "#16162c", spark: "#fffbe0", sparkGlow: "#ffe08a",
  heat: "#ff7a3a", thermoRed: "#e0242a", cable: "#5ac8ff", cableDk: "#2a6aa8", hqWall: "#f0c8a0", monitor: "#0a0a10", paint: "#5a5a66",
  roller: "#ffd23a", siren: "#ff3a2a", coat: "#f8f8ff", brain: "#ff9ab8", brainDk: "#d86a8a", canBody: "#c8ccd4", label: "#fff4dc",
  hole: "#020203", ringGold: "#ffc23a", ringHot: "#fff2b0", confetti: "#ffd84a", follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};
/** "Human Ruler"'s things (the garden + the ruler kits) */
export const RL_PAL = {
  tape: "#ffd23a", tapeHi: "#fff0a0", tapeDk: "#d89a1a", tapeCase: "#e0403a", tapeCaseDk: "#a8202a", tick: "#241726",
  lawn: "#7cc04a", lawnDk: "#3e8a3a", hedge: "#3e8a4a", hedgeDk: "#25603a", hill: "#5a8a5a", hillDusk: "#4a4a7a", sun: "#ffc870",
  fence: "#e8c89a", fenceDk: "#b8905a", chart: "#fff4dc", chartRed: "#e0403a", chartBlue: "#3a6ad8", shed: "#c8784a", shedRoof: "#5a6ab8",
  bench: "#b8844a", crate: "#d8a860", deck: "#3ab0a0", deckCloth: "#ff8a5a", sock: "#f8f4ec", sockStripe: "#e0403a", shoe: "#3a6ad8",
  match: "#e0242a", matchCard: "#fff4dc", check: "#2aa84a", parchment: "#f2e2b8", sepia: "#7a4a2a", beret: "#3a2a4a", smock: "#e8e0d0",
  heart: "#e8303a", heartHi: "#ff7a7a", heartDk: "#a8182a", chestGlow: "#ff5a4a", brass: "#d8a83a", brassDk: "#8a6a2a", glass: "#e8f6ff",
  room: "#f08a8a", roomDk: "#b84a5a", rib: "#fff0e0", pipeRed: "#e0403a", pipeBlue: "#4a7ad8", odo: "#fff4dc", odoBody: "#3a2a4a",
  bubble: "#fff0f6", bubblePink: "#ffc8dc", tag: "#fff4dc", follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};
/** "Two Noses"'s things (kit compat: cast_tn_head / cast_tn_props) */
export const TN_PAL = {
  nose: "#e8303a", noseHi: "#ff8a8a", noseDk: "#a8182a", clown: "#ff2a3a", clownHi: "#ffd0d0", elastic: "#1a1424",
  ghost: "#ff9ad0", ghostHi: "#fff0fa", feel: "#c8a0ff",
  lawn: "#7cc04a", hedge: "#3e8a4a", sun: "#ffc870",
  hqWall: "#2e3a6a", hqWallHi: "#4a5a9a", hqFloor: "#6a4a3a", hqWood: "#b8844a", lamp: "#ffd27a", brass: "#d8a83a",
  map: "#0e2a4a", mapLine: "#7af0ff", mapGlow: "#3ad8ff", mapHot: "#ffe27a", pin: "#ff4a4a", pinHead: "#ffd23a", never: "#e0242a",
  paper: "#fff4dc", paperDk: "#d8c8a0", stampRed: "#e0242a", marker: "#241726", tube: "#c8ccd4",
  reader: "#2a3a7a", readerCap: "#1a2450", glasses: "#241726",
  stone: "#f0d8a8", stoneDk: "#c8a070", marble: "#f4ead8", sea: "#5a8ad8", hills: "#7a6a9a", torch: "#ffb03a", flame: "#ffe27a", bronze: "#b8782a",
  toga: "#f6f0e2", togaDk: "#d8ccb0", beard: "#e8e4dc", scroll: "#f2e2b8", sepia: "#7a4a2a",
  booth: "#cfe2f4", boothDk: "#9ab8d8", curtain: "#5a6ab8", placard: "#fff4dc", placardInk: "#241726",
  sign: "#fff4dc", signInk: "#241726", follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};
/** "Ghost Colours"'s things. BEAN's portrait colours stay SATURATED (they invert): stripes red + cream, peach skin, brown hair, the gold sky.
 *  The crew hats: red / green / blue. */
export const GH_PAL = {
  stripeRed: "#e0303a", stripeCream: "#fff0d8", skin: "#ffcfa6", hair: "#7a4a2a", sky: "#ffc070",
  dot: "#111014", band: "#121019",
  hatR: "#e8303a", hatG: "#2ab84a", hatB: "#2a6ae8", dialR: "#ff4a4a", dialG: "#4af06a", dialB: "#4a8aff", yellow: "#ffe23a", yellowDk: "#d8a81a",
  eyeWall: "#f4d8c8", eyeWallDk: "#c8a090", iris: "#6a8a4a", irisDk: "#4a5a2a", lid: "#f0b8a0", lash: "#241726", blueLight: "#3a6aff", desk: "#b8844a",
  denWall: "#3a4a7a", denWarm: "#ffd27a", sofa: "#c85a4a", rug: "#d8a860", table: "#8a5a3a", phone: "#1a1a22", screen: "#ffffff", dusk: "#5a6ab8",
  studioWall: "#f0d8c0", brain: "#ff9ab8", brainDk: "#d86a8a", easel: "#b8844a", canvas: "#fff8ec", beret: "#3a2a4a", smock: "#e8e0d0", palette: "#d8a860",
  ghostRim: "#bfe8ff", bubble: "#fff8ec", follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};

// ---------------- camera (CAM PASS: framed against the merged sets / cast; every key word lands on a still camera) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const Ho = (x: number, y: number, z: number): V3 => at(HOME, x, y, z), Ey = (x: number, y: number, z: number): V3 => at(EYE, x, y, z);
const Dn = (x: number, y: number, z: number): V3 => at(DEN, x, y, z), Su = (x: number, y: number, z: number): V3 => at(STUDIO, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// your 0 eyes 8 colours 25 there 47 | TRY 74 it 83 | (glide 86-104) STARE 106 dot 120 nose 144 away 188 staring 219 | (FROZEN 110-457) |
// now 458 (HARD CUT, THE WHITE) WHITE 475 see 495 him 502 | in 515 real 525 colours 533 | your 563 (HARD CUT, THE SENSOR ROOM) sensors 593 |
// (glide 608-634) TIRED 644 | stare 682 blue 694 | sensors 748 QUIET 765 | (glide 772-790) so 789 opposite 807 YELLOW 829 | now 857 (HARD CUT,
// THE TURN) weird 866 part 874 | the 893 (HARD CUT, THE DEN) bean 899 (glide 906-926) saw 917 | was 938 (HARD CUT, THE MEME) never 945 SCREEN
// 959 | your 985 (HARD CUT, THE STUDIO) brain 991 PAINTED 1000 him 1010 | follow 1039 (HARD CUT) facts 1082 | THE LOOP 1098-1129 -> frame 0.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shot 1: THE HOOK + THE STARE ----
// C1hook: frame 0 + THE LOOP's landing: BEAN from mid-thigh up (~60 % of the frame height), centred, both raised hands + his head fully in
// frame (>= 80 px from every edge), calm gold sky + hedge behind his head
const C1hook = (f: number) => K(f, Ho(0.0, 1.24, 2.1), Ho(0.0, 1.2, 0), 40);
// C1stare: THE STARE PORTRAIT (from 104; FROZEN from 110): the camera looks STRAIGHT at his nose tip (NOSE_L -> the frame centre = STARE_DOT),
// head + shoulders, the head ~45 % of the frame height, the shoulders above the caption band (BAND_Y0). NO drift key: dead still.
const C1stare = (f: number) => K(f, Ho(NOSE_L[0], NOSE_L[1], NOSE_L[2] + 1.57), Ho(...NOSE_L), 40);
// ---- shot 3: THE SENSOR ROOM: C3crew (the round window + the eyelid shutter + all three crew at their desks + the low sun slanting in) ->
// C3blue (the blue worker + his desk + dial big; the window's blue glow edge in frame) -> C3win (the crew + the YELLOW! sign + the window) ----
// (QA-A 6) a STILL 3/4 MEDIUM SHOT from the front-right: the three workers staggered in depth (blue nearest, red farthest) so each head,
// hard hat, saluting arm and dial reads at phone size; the round window + the shutter fill the top. (QA-A 7/8) the glide to C3blue
// (608-634, 26 frames) is a short eased push toward the nearest worker: no whip, the camera stays low (the YELLOW! box and the blind never
// cross the watermark corner)
const C3crew = (f: number, d = 0) => K(f, Ey(2.6 - 0.04 * d, 1.1, 2.2 - 0.04 * d), Ey(-0.2, 0.85, -0.55), 48);
/** the crew -> blue glide's mid key (a RIDE: one smooth Hermite flight, eased at both ends): low + pitched down so the blind's lash fringe
 *  passes ABOVE the watermark corner and the blue worker stays in frame on every frame */
const C3mid = (f: number) => K(f, Ey(1.6, 0.98, 1.8), Ey(0.45, 0.68, -0.55), 44);
const C3blue = (f: number, d = 0) => K(f, Ey(BLUE_L[0] - 0.2, 1.0, BLUE_L[2] + 1.95 - 0.02 * d), Ey(BLUE_L[0] - 0.06, 0.84, BLUE_L[2]), 40);
// (QA-B 14) moved in (z 4.85 -> 4.15) + the look lowered: the crew's heads ~20 % bigger (the outer desk corners may crop), YELLOW! >= 6 %
const C3win = (f: number, d = 0) => K(f, Ey(0, 1.05, 4.15 - 0.03 * d), Ey(0, 1.55, -1.0), 51);
// ---- shot 4: THE TURN: C4shutter (the whole round window + its shutter + the crew below + the floor where the flood lands) ----
const C4shutter = (f: number, d = 0) => K(f, Ey(0, 2.45, 4.9 - 0.02 * d), Ey(0, 1.55, -1.6), 50);
// ---- shot 5: THE DEN: C5room (the den: sofa, lamp, window, the coffee table + the glowing phone) -> glide 906-926 -> C5screen (the phone's
// white screen fills ~70 % of the frame width, the stand + table edge below) ----
const C5room = (f: number, d = 0) => K(f, Dn(0.05, 1.3, 4.25 - 0.02 * d), Dn(0.0, 0.95, -1.0), 53);
const C5screen = (f: number, d = 0) => K(f, Dn(PHONE_L[0], PHONE_L[1] + 0.01, PHONE_L[2] + 0.36 - 0.005 * d), Dn(PHONE_L[0], PHONE_L[1] - 0.005, PHONE_L[2]), 40);
// ---- shot 6: THE MEME (the den: BEAN, his raised see-through hands + head + the bubble in frame; the room visible through him) ----
const C6meme = (f: number, d = 0) => K(f, Dn(DEN_BEAN_L[0], 1.12, DEN_BEAN_L[2] + 3.25 - 0.01 * d), Dn(DEN_BEAN_L[0], 1.1, DEN_BEAN_L[2]), 40);
// after "screen" (959, still) an 18-frame eased PUSH-IN (962-980) onto his head + chest so the finger-through-forearm poke (970-980) reads
// (QA-B 10) a tighter push (head + the forearm held out at his left = screen-right)
const C6poke = (f: number, d = 0) => K(f, Dn(DEN_BEAN_L[0] + 0.1, 1.12, DEN_BEAN_L[2] + 2.25 - 0.01 * d), Dn(DEN_BEAN_L[0] + 0.1, 1.07, DEN_BEAN_L[2]), 40);
// ---- shot 7: THE STUDIO (the painter + the whole canvas + the round window + the lamp) ----
// (QA-B 18) aimed right (x -0.05 -> +0.1): the painter's palette arm stays inside the frame after his proud step back
const C7studio = (f: number, d = 0) => K(f, Su(0.1, 1.35, 4.1 - 0.03 * d), Su(0.1, 1.22, -0.4), 46);
// ---- shot 8: FOLLOW (BEAN whole + the FOLLOW sign beside him) + THE LOOP (the glide back to C1hook 1098-1129) ----
const C8follow = (f: number, d = 0) => K(f, Ho(0.42, 0.9, 4.3 - 0.04 * d), Ho(0.42, 0.86, 0), 40);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(86), C1stare(104), C1stare(458)],
  2: [C1stare(458), C1stare(563)],   // (never drawn live: Ghost.tsx draws shot 1 frozen in the reveal; kept for the sun + kit samplers)
  3: [C3crew(563), C3crew(608, 1), C3blue(634), C3blue(772, 1), C3win(790), C3win(857, 1)],
  4: [C4shutter(857), C4shutter(893, 1)],
  5: [C5room(893), C5room(906, 1), C5screen(926), C5screen(938, 1)],
  6: [C6meme(938), C6meme(962, 0.5), C6poke(980), C6poke(985, 0.2)],
  7: [C7studio(985), C7studio(1039, 1)],
  // (QA-B 3/20) the loop glide 1080-1100 (20 frames, eased), then C1hook STILL to 1129: the push lifts the frame bottom past the lowered
  // FOLLOW sign, and THE RIPPLE (1100-1124) grows from his hands on a still camera (WIPE.c = HANDS_L in C1hook)
  8: [C8follow(1039), C8follow(1080, 1), C1hook(1100), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = { 3: [{ k: [C3crew(608, 1), C3mid(621), C3blue(634)], rest: [true, true] }] };
/** camera shakes: [frame, amplitude] (the YELLOW! slam, the shutter slam). NEVER in shots 1 + 2 (THE STARE + THE WHITE). */
const KICKS: [number, number][] = [[BEAT.yellow, 0.003], [860, 0.005]];
const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Bk2 = ks[Math.min(i + 1, ks.length - 1)];
  if (f >= Bk2.f) return { pos: Bk2.pos, look: Bk2.look, fov: Bk2.fov, roll: Bk2.roll ?? 0 };
  const Tn = Bk2.f - A.f, u = (f - A.f) / Tn, g = glide(u);
  const look = mix3(A.look, Bk2.look, g);
  const dA = sub(A.pos, A.look), dB = sub(Bk2.pos, Bk2.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir);
  const p0 = Math.log(lA), p1 = Math.log(lB), m0 = (A.vd ?? 0) * Tn, m1 = (Bk2.vd ?? 0) * Tn, u2 = u * u, u3 = u2 * u;
  const d = Math.exp(p0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + p1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2));
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Bk2.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Bk2.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** time warp 0..1: eased (zero speed) at a rested end, constant speed at a moving end */
const warp = (u: number, r: [boolean, boolean]) => (r[0] && r[1] ? glide(u) : r[0] ? u * u * (2 - u) : r[1] ? u + u * u - u * u * u : u);
const pathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], Bk2 = ks[i + 1], Tn = Bk2.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(Bk2) + h11 * Tn * tan(i + 1, g);
  return { pos: [ip((k) => k.pos[0]), ip((k) => k.pos[1]), ip((k) => k.pos[2])], look: [ip((k) => k.look[0]), ip((k) => k.look[1]), ip((k) => k.look[2])], fov: ip((k) => k.fov), roll: 0 };
};
export const camAt = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  const c: Cam = Q ? pathAt(Q, f) : camKey(CAMS[id], f);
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
/** (kit compat) no portals in this short */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = [];
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); CONSTANT through shots 1-2 and
// equal at THE LOOP's ends (1128 == 0)
const DOFK: [number, number][] = [[0, 0.1], [562, 0.1], [563, 0.08], [892, 0.08], [893, 0.1], [984, 0.1], [985, 0.08], [1038, 0.08], [1039, 0.1], [TOTAL, 0.1]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
