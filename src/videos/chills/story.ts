// "Song Chills" (WHY SONGS GIVE YOU CHILLS: music chills are your brain giving itself a REWARD: at the best part of a song it releases
// DOPAMINE, the same feel-good chemical as food. THE TWIST: the dopamine starts BEFORE the best part: your brain knows it's coming and gets
// excited EARLY): Bean Stories short, timed to ~/chills-short/voice/words.json (67 words, the last word "facts." ends 25.97 s = frame 779;
// voice.wav 26.11 s; a 0.8 s pause is already in the voice before "Now the weird part" ("listened." ends 466 -> "Now" 509)). TOTAL 814 frames
// (27.133 s) = the voice + a ~1.2 s loop tail (the FOLLOW sign POOFs, BEAN puts his hand back on his headphones, the song builds and the
// anticipation shiver creeps up his arm = frame 0, where THE DROP lands). The mix is exactly MIX_SAMPLES = 1302400 samples at 48 kHz.
// THE FACT (SCRIPT.md): Salimpoor VN, Benovoy M, Larcher K, Dagher A & Zatorre RJ, "Anatomically distinct dopamine release during
// anticipation and experience of peak emotion to music", Nature Neuroscience 2011: at the peak emotional moments of music (with chills)
// dopamine is released in the striatum (nucleus accumbens); in the seconds BEFORE the peak (the anticipation) it is released in the caudate.
// The striatal dopamine system is the same reward system as food (their discussion).
//
// ===================== THE CHANNEL UPDATE (user-approved standard; tenth use after "Home Smell", "Foot Six", "Face Glow", "Earworm", "Buzz",
// "Name Gone", "Body Alarm", "Contagious Itch", "Someone Staring") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Chills.tsx exactly like stare): "WHY SONGS / GIVE YOU / CHILLS" ("CHILLS"
//   yellow), white with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band
//   (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM 0.345 of the frame height), eases out by HOOK_OUT 75, the key word punches on "chills" 14
//   (HOOK_PULSE). FRAME 0's composition leaves room for it: BEAN's face (and his headphones, his raised forearm, the shiver core) sit BELOW
//   HOOK_CLEAR_Y 0.37 in C1hook from 0 to 75; nothing important (a face, the sun, a bright sign) under the letters. Captions OFF 0-50 (CAP_OFF).
// 2 SHORT: 27.1 s, 5 shots, 4 hard cuts (154, 392, 509, 627), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Ever get chills from a song? Goosebumps, shivers, the whole thing."), ONE explanation ("That's your brain
//   giving itself a REWARD": THE REWARD ROOM inside his head: BRAINY pins a gold medal on himself; at the BEST PART of the song (the big song
//   screen's playhead hits the glowing BEST PART marker) THE DOPAMINE MACHINE pays out a JACKPOT of golden sparkle-coins; "the same feel-good
//   chemical as food": Brainy holds up a BURGER and a MUSIC NOTE, both glowing gold; THE LAB: scientists scanned people's brains while they
//   listened), ONE twist ("Now the weird part": THE DISCO BALL drops + switches on in the reward room: the playhead is still BEFORE the BEST
//   PART marker, yet the machine ALREADY pays out: a red arrow sign "BEFORE!"), the peak ("Your brain knows it's coming... and gets excited
//   early": THE MEME: on the rooftop Brainy pops a party popper and does a victory dance WAY too early while BEAN cringes), the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("chills" 14, "Goosebumps" 63, "shivers" 87, "reward" 193, "best part"
//   235-253, "dopamine" 284, "food" 360, "scanned" 408, "Now" 509, "before" 577, "knows it's coming" 639-651, "excited early" 681-692, "Follow"
//   726): glides >= 18 frames, eased, never a whip, never through a wall / prop / character + 4 HARD CUTS (154 "That's" INTO HIS HEAD: THE
//   REWARD ROOM; 392 "Scientists" THE LAB; 509 "Now" back in THE REWARD ROOM: THE TURN; 627 "Your brain" THE ROOFTOP: THE MEME) + THE LOOP (813
//   flows into 0: C5meme glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE ROOFTOP "golden" (shots 1 + 5 = THE LOOP: a cosy city rooftop terrace at golden hour:
//   the LOW sun (ROOF_SUN_BEARING / EL) behind BEAN: warm rims, long shadows toward the lens, blue shade on the fronts, haze over the skyline +
//   motes; THE SUN DISC in frame in C5meme, low over the skyline (never behind the hook letters, never in the watermark corner, never behind a
//   face)) -> THE REWARD ROOM "reward" (154-392: a cheerful round arcade-like room inside his skull: the low sun through his two round EYE
//   WINDOWS high on the back wall (the rooftop sky outside), the machine's warm marquee bulbs, the song screen's glow) -> THE LAB "lab"
//   (392-509: a bright clean lab, the low sun through tall windows: long warm floor beams, cool mint shade) -> **THE TURN "Now the weird part"
//   (509, C4party STILL): THE REWARD ROOM again: THE DISCO BALL drops from the ceiling + SWITCHES ON with four little stage spots (509-517):
//   the room dims to a deep violet-blue party dark ("party", LOOK_RAMPS reward -> party 509-517) speckled with slow drifting disco sparkles +
//   soft coloured spot pools (FEATHERED, each colour >= 4 frames, never a strobe). Cause (the ball + spots switching on) and effect (the light)
//   in ONE frame** -> "golden" (627-814 = frame 0: THE LOOP).
// 4 FACES one feeling per line (amazed shiver / zapped / the forearm stare / the wobble / the poof // Brainy: busy -> proud (medal) -> eager
//   -> JACKPOT joy -> proud "same as food" // BEAN in the scanner: blissful, eyes closed // the scientist: fascinated // Brainy: party early //
//   THE MEME // proud FOLLOW -> the anticipation shiver creeps back). THE MEME ONLY at the peak (627-725): "THE SECONDHAND CRINGE" (memeAt):
//   beside BEAN on the rooftop parapet, BRAINY bounces ("knows it's coming", 639-651), pops a party popper ON "excited" 681 and does a victory
//   dance ON "early" 692 while the song is nowhere near the drop; BEAN WINCES at him: one eye squeezed SHUT (a "^" crease), the other a tight
//   squint, a wide clenched-teeth "yikes" GRIMACE (a row of flat teeth, corners pulled DOWN-and-out), brows pinched UP in the middle, shoulders
//   hunched to his ears, his head tilted + leaning AWAY from Brainy, and ONE flat "hold on" palm raised toward him at shoulder height (his RIGHT
//   hand, screen-left, fingers together; never across his face) (645-718). New: no earlier short used it (stare = the stare-down: slits + a
//   cocked brow + a lean-IN, ours is a lean AWAY with one eye shut + a grimace; itch = the deadpan slow clap: half-lidded flat; float = a forced
//   GRIN + a twitch (ours is a WINCE: one eye shut, teeth clenched, mouth corners DOWN, no smile); alarm = bed-head reboot; name = the buffering
//   stare; buzz = the burger call; earworm = the smug chew; glow = the proud nightlight; six = the side-eye of betrayal; smell = the green
//   puffer; pulse = the nope (ours is not a refusal: he is embarrassed FOR Brainy); spare = the shoplifter whistle; mirror = spliced face;
//   twonose = deadpan mugshot; swallow = sunglasses; nose = cross-eyes; jaw drops / hands on cheeks / bulging eyes / spinners / birds / rage /
//   tomato red / heart eyes all taken): NOT half-lidded, NOT a side-eye, NOT a smile, NOT a jaw drop, NOT a wink.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; here a cosy MUSTARD-YELLOW long-sleeved hoodie with
// the RIGHT sleeve PUSHED UP to the elbow (his bare forearm shows the goosebumps; the LEFT sleeve to the wrist), dark-teal jeans, white
// sneakers, big round WIRELESS HEADPHONES (coral cups, a teal band: NO cords, NO cables, NO logo); STANDING on the rooftop terrace); BRAINY
// (shots 2 + 4 + 5: a small cute PINK BRAIN character: a round pink brain-shaped head with soft rounded folds (cute, never anatomical: no veins,
// no wet look), big friendly cartoon eyes, a little smile, short bean body in a gold waistcoat + a tiny bow tie, short sleeved arms in white
// gloves (long white glove cuffs: no bare arm), little legs; the boss of the reward room); THE CREW (shot 4: two tiny generic worker beans in
// gold waistcoats, partying early); THE SCIENTIST (shot 3: a friendly bean in a white lab coat (long sleeves), round glasses, a teal top, a
// black curly bun, a flat clipboard); BEAN in the scanner (shot 3: lying on the scanner bed under a blanket up to his chest, his head under
// the cute round dome hood, headphones on, eyes closed, blissful). No logos, brands, real people or platform UI (the song screen is a cartoon
// TV with a chunky progress bar: no app look). The FOLLOW sign is the generic pink pill on a pole.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright middle finger; blends + flips included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Points
// (none planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder height. Every hand is OPEN, a GRIP (the
// FOLLOW pole, the burger, the music note, the medal, the popper, the clipboard), a PRESS (a flat palm on a chest-height button), the HOLD-ON
// palm (flat, fingers together, at shoulder height), a CUP (BEAN's left hand cupping his headphone ear cup at head height) or a REST. Arms
// SHORT and BENT, with SLEEVES or glove cuffs (BEAN's one bare forearm is SHORT, bent, held level at CHEST height in front of him: never a
// long tan curve; clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm). Hands NEVER pass in front of anyone's lower belly, hips or
// crotch; transitions travel at CHEST HEIGHT or above; NO hands in laps. NOTHING stick- or knob-shaped is ever held or gripped at belly / hip
// height (the FOLLOW pole is gripped at CHEST height; Brainy's popper (a short fat cone) is held up at his shoulders / above his head; the
// machine has chest-height round PUSH BUTTONS, NO lever / handle anywhere). No character directly behind another's hips (Brainy stands on the
// parapet BESIDE BEAN, screen-left, his feet at BEAN's hip height but 0.75 m to the side; the crew dance at the room's sides). No tube / worm
// fx (the shiver is short blunt ZIGZAG ticks; goosebumps are small ROUND bumps on the forearm / neck; dopamine is round golden sparkle-COINS
// and STARS, never drops, tubes or liquid; confetti is round dots + short flat paper bits). No tongue anywhere. No nose-picking. Eyes stay cute
// cartoon eyes (never realistic). Arms never cross faces. Faces are never cropped. Signs have poles (FOLLOW, the "BEFORE!" arrow sign).
// Labels >= 6 % of the frame height and READABLE ON their key word ("DOPAMINE" 284, "BEST PART" 235-253, "BEFORE!" 577, FOLLOW 726): labels +
// signs are SETTLED (no scaling, no motion) on the key-word frame. No partial words at the frame edges. Slates / labels appear only after the
// camera LANDS, never over a face. No characters entering half-cropped on holds.
// Watermark + captions + the hook text on (Chills.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines
// (the eye-window beams, the lab window beams, the disco spots are FEATHERED). No floating box sets (the rooftop reaches the skyline + hills;
// THE REWARD ROOM and THE LAB are closed rooms whose windows show a world outside). Every set has a VISIBLE light source (THE SUN DISC in
// C5meme + the string lights; the eye windows' low sun + the marquee bulbs + THE DISCO BALL + the spots; the lab windows' low sun).
// World units metres. PLACES (separate world offsets):
//   ROOF (0,0,0)        THE ROOFTOP (shots 1 + 5 = THE LOOP): a cosy city rooftop terrace at golden hour: BEAN standing at the origin facing +z
//                       (the lens), a low brick PARAPET behind him (Brainy stands on it in shot 5, screen-left), string lights on two posts,
//                       planters; beyond the parapet the city skyline + far hills under the low sun.
//   BRAIN (1000,0,0)    THE REWARD ROOM (shots 2 + 4): a cheerful round room inside his skull: two round EYE WINDOWS high on the back wall
//                       (outside: the rooftop sky + the low sun), THE SONG SCREEN between them, THE DOPAMINE MACHINE (a big friendly slot /
//                       vending machine, marquee "DOPAMINE") below-right, BRAINY at his post beside it, THE DISCO BALL folded up in the
//                       ceiling (drops at 509), four stage spots on the ceiling rim.
//   LAB (2000,0,0)      THE LAB (shot 3): a bright research lab: THE SCANNER (a bed + a cute round dome hood; BEAN lying under it with his
//                       headphones on), THE MONITOR (a glowing cartoon brain + a rising graph line) + the scientist (screen-left), tall windows.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 814;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1302400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const ROOF: V3 = [0, 0, 0];
export const BRAIN: V3 = [1000, 0, 0];
export const LAB: V3 = [2000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = ROOF;
export const STOP: V3 = ROOF;
/** (kit compat: copied modules may still say PLAZA) */
export const PLAZA: V3 = ROOF;

/** THE HOOK TEXT (lead overlay, Chills.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3 lines at
 *  HOOK_SIZE px @1080). BEAN's face, his headphones, his raised forearm and the shiver core must sit below HOOK_CLEAR_Y in C1hook while it
 *  shows (cast + fx + the cam pass check it). The key word punches on "chills" (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["WHY SONGS", "GIVE YOU", "*CHILLS*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.345, HOOK_CLEAR_Y = 0.37, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [14];
/** THE PAUSE (frames, [a, b)): the silence after "...while they listened." (ends 466) before "Now the weird part" (509). THE LAB keeps moving
 *  in it (the scan sweep, the graph line, BEAN's blissful head-bob, the scientist's nod + note), then HARD CUT 509 into THE TURN. CAP_OFF =
 *  captions hidden 0-50 (the hook text is up; "Ever get chills from a song?" ends 44). */
export const PAUSE: [number, number] = [466, 509];
export const CAP_OFF: [number, number] = [0, 50];
/** THE LOOP grid: 814 = 8 x 101.75 EXACTLY. LOOP_N = 8 whole idle cycles per loop (CYC_P = 101.75 frames = 3.39 s: breathing, the string-light
 *  sway, motes, the shiver shimmer). Every periodic idle in a looping shot (1, 5) is written as cyc(f, k) (k whole) or is still at 0 and 814.
 *  The AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 25.4375 frames = 70.76 BPM, 32 beats per loop = exactly 40700 samples per beat;
 *  frame 0 = a downbeat = THE DROP). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE ROOFTOP (golden; C1hook STILL 0-44 -> push 44-60 -> C1arm STILL 60-154) ----
  ever: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing (= THE DROP of the song): BEAN on the rooftop at golden hour, BIG, centred,
                  //   fully in frame, face below the hook text, WIRELESS HEADPHONES on (his LEFT hand cupping the left ear cup), eyes WIDE, mouth
                  //   a round "o", A VISIBLE SHIVER running through him (short zigzag shiver lines both sides of his body + his hair standing up
                  //   in SPIKES), his RIGHT forearm (sleeve pushed up to the elbow) raised level at CHEST height in front of him with
                  //   GOOSEBUMP dots on it. Motion from frame 1 (the shiver shimmer, a tiny tremble, breathing: loop-safe)
  chills: 14,     // "Ever get CHILLS from a song?": ON 14 a SHIVER ZAP runs up through him (chillAt.zap 1: the zigzags flare, the spikes spring
                  //   up, a little full-body judder); "CHILLS" punches in the hook
  goosebumps: 63, // (the camera has pushed in to C1arm by 60: his face + the raised forearm) "GOOSEBUMPS," ON 63 the bumps POP up on his
                  //   forearm (chillAt.bumps 1, little round bumps + tiny shiver ticks) and he STARES at his arm, amazed (hookAt.look)
  shivers: 87,    // "SHIVERS," ON 87 a full-body WOBBLE (chillAt.wobble: a damped two-way judder of the whole figure, the zigzags flare)
  whole: 118,     // "the WHOLE THING." (114-134) his hair POOFS up into big spikes (chillAt.spikes overshoot 1.15 on 118, settles), eyes back to
  thing: 124,     //   the lens, delighted -> HARD CUT 154
  // ---- shot 2 THE REWARD ROOM (HARD CUT 154 "That's"; C2room STILL 154-212 -> glide 212-230 -> C2bar STILL 230-300 -> glide 300-318 ->
  //      C2food STILL 318-392; "reward") ----
  thats: 154,     // "THAT'S your BRAIN giving ITSELF a REWARD." inside his head: THE REWARD ROOM: the song screen (playhead moving), THE DOPAMINE
  brain: 165,     //   MACHINE twinkling, BRAINY at his post pressing the machine's chest-height buttons (brainyAt.press 158-180); ON "itself" 180 he
  itself: 180,    //   takes a GOLD MEDAL (a star on a ribbon loop) and pins it on HIS OWN chest: SETTLED ON "reward" 193 (brainyAt.medal), a proud
  reward: 193,    //   puffed chest + a sparkle
  best: 235,      // (glide 212-230 -> C2bar: the song screen above + the machine + Brainy) "At the BEST PART of a SONG," the playhead runs along the
  part: 242,      //   chunky song bar and reaches the glowing BEST PART marker ON "part" 242 (songAt.hit: the marker blazes, "BEST PART" label
  song2: 253,     //   >= 6 %), held through "song" 253; Brainy watches it, eager
  releases: 270,  // "it RELEASES (270) DOPAMINE. (284)": the machine's reels SPIN 262-282 and stop on three gold stars, ON 284 THE JACKPOT: a
  dopamine: 284,  //   burst of golden sparkle-COINS out of the payout chute (jackpotAt.burst, "DOPAMINE" marquee blazing, >= 6 %), a KICK; coins
                  //   pour + pile in the tray 284-330; Brainy cheers (hands up at shoulder height)
  same: 319,      // (glide 300-318 -> C2food: Brainy close) "The SAME FEEL-GOOD chemical as FOOD. (360)": Brainy holds up a BURGER (his RIGHT
  feelgood: 329,  //   hand) and a big MUSIC NOTE (his LEFT), both at chest / shoulder height, comparing them; ON "food" 360 BOTH GLOW GOLD with
  food: 360,      //   sparkles (brainyAt.glow settled ON 360), a happy "see?" face -> HARD CUT 392
  // ---- shot 3 THE LAB (HARD CUT 392 "Scientists"; C3scan STILL 392-509; "lab") ----
  scientists: 392,// "SCIENTISTS SCANNED (408) people's BRAINS (429) while they LISTENED. (451)": BEAN lies on the scanner bed (blanket to his
  scanned: 408,   //   chest, headphones on, eyes closed, blissful); the bed has slid his head under the dome by 400; ON "scanned" 408 the dome's
  brains: 429,    //   ring LIGHTS UP (scanAt.on) + a soft scan band sweeps; THE MONITOR shows a glowing cartoon brain + a graph line rising
  listened: 451,  //   (scanAt.graph); the scientist leans in, fascinated, clipboard at chest; THE PAUSE 466-509: BEAN's toe-tap bob, the scientist
                  //   nods + notes -> HARD CUT 509
  // ---- shot 4 THE TURN (HARD CUT 509 "Now"; C4party STILL 509-627; "reward" -> "party" 509-517) ----
  now: 509,       // "NOW the weird part. (528)": back in THE REWARD ROOM: THE DISCO BALL drops out of the ceiling + SWITCHES ON with four stage
  weird: 519,     //   spots (509-517): the room goes party-dark + sparkles; the song screen replays: the playhead creeps toward the BEST PART
  part2: 528,     //   marker (songAt.pos, still far)
  dopamine2: 554, // "The DOPAMINE STARTS (568) BEFORE (577) the best part. (597)": the reels spin 552-566, the JACKPOT pays out EARLY ON 568
  starts: 568,    //   (coins pour while the playhead is still well short of the marker); ON "before" 577 a red ARROW SIGN "BEFORE!" springs up on
  before: 577,    //   its pole beside the screen pointing at the gap between the playhead and the marker (beforeAt, SETTLED ON 577, >= 6 %);
                  //   Brainy + THE CREW party early under the disco ball (partyAt.dance) -> HARD CUT 627
  // ---- shot 5 THE MEME + FOLLOW + THE LOOP (HARD CUT 627 "Your brain"; C5meme STILL 627-760 -> glide 760-790 -> C1hook STILL 790-814) ----
  your2: 627,     // "YOUR BRAIN (632) KNOWS (639) IT'S COMING... (651)": back on the rooftop: BEAN listening (headphones, calm); BRAINY on the
  brain2: 632,    //   parapet beside him (screen-left) BOUNCES with excitement (brainyAt.jump 636-664), a party popper in his gloves
  knows: 639,
  coming: 651,
  excited: 681,   // "and gets EXCITED (681) EARLY. (692)": ON 681 Brainy POPS the popper above his head (a burst of round confetti, a KICK); ON 692
  early: 692,     //   a VICTORY DANCE; BEAN: THE MEME "THE SECONDHAND CRINGE" (645-718: the wince, the grimace, the hunch, the hold-on palm)
  follow: 726,    // "FOLLOW (726) for more weird body FACTS (764).": the FOLLOW sign up in BEAN's LEFT fist (the pole at chest height, the board
  facts: 764,     //   beside his head SCREEN-RIGHT, never across his face), a proud grin; Brainy, exhausted, flops + hops down behind the parapet
                  //   (brainyAt.gone 762-780)
  loop: 768,      // THE LOOP: the sign POOFs (768-776: the WHOLE sign + pole shrink uniformly); his LEFT hand back to the ear cup (776-788); his
  rise: 782,      //   RIGHT forearm rises back to chest height (782-798); the camera glides back to C1hook (760-790); the song BUILDS and the
                  //   anticipation shiver creeps up (chillAt 792-814: the zigzags fade in, the bumps return, the hair rises, eyes widen, mouth
                  //   opens to the "o") = frame 0, where THE DROP lands
  end: 814,
} as const;

export type Look = "golden" | "reward" | "lab" | "party";
export type Place = "roof" | "brain" | "lab";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 154, look: "golden", place: "roof", light: "golden" },   // THE ROOFTOP: "Ever get chills ... the whole thing." (0-134)
  { id: 2, a: 154, b: 392, look: "reward", place: "brain", light: "golden" }, // THE REWARD ROOM (HARD CUT): "That's your brain ... as food." (154-373)
  { id: 3, a: 392, b: 509, look: "lab", place: "lab", light: "golden" },      // THE LAB (HARD CUT): "Scientists scanned ... listened." (392-466) + THE PAUSE
  { id: 4, a: 509, b: 627, look: "reward", place: "brain", light: "golden" }, // THE TURN (HARD CUT): "Now the weird part ... before the best part." (509-607); reward -> party 509-517
  { id: 5, a: 627, b: 814, look: "golden", place: "roof", light: "golden" },  // THE MEME + FOLLOW + THE LOOP (HARD CUT): "Your brain knows ... Follow ..." (627-779)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["reward", "party", 509, 517, "brain"],   // THE TURN "Now the weird part": the disco ball drops + switches on with the stage spots, the room goes party-dark
];
/** shots that share another shot's (frozen) sun: the rooftop shots use the hook's (one world bearing; THE LOOP 5 == 1); THE TURN uses the reward room's */
export const SUN_FROM: Record<number, number> = { 4: 2, 5: 1 };
export const CUTS = [154, 392, 509, 627];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (5) share the hook camera; THE LOOP: endAt at 814 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 5;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every rooftop shot */
export const inRoof = (id: number) => inPlace(id, "roof");
/** every brain shot (THE REWARD ROOM: 2 + 4) */
export const inBrain = (id: number) => inPlace(id, "brain");
/** the lab shot */
export const inLab = (id: number) => inPlace(id, "lab");
/** (kit compat) */
export const inStop = inRoof;
export const inPark = inRoof;
export const inPlaza = inRoof;
/** which 3D layer Chills.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];
// ---------------- story state helpers ----------------
/** 0/1 pulse train of `hz` between t0 and t1 (for two-drawing alternations: never a per-frame strobe) */
export const beat2 = (t: number, t0: number, t1: number, hz: number) => (t >= t0 && t < t1 ? (Math.floor((t - t0) * hz * 2) % 2 === 0 ? 1 : 0) : 0);
/** frame-PAIR alternation -1 / +1 (two-drawing wobbles: never a per-frame strobe). NOT loop-safe: never in frame 0's pose */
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
const k1 = (f: number, K: number[][]) => keys(f, K)[0];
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
export const wob = (f: number, f0: number, a = 1, decay = 5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / decay));
/** a damped SPRING (boing): 0 before f0, then overshoots + settles to 1 (k = the bounce frequency per frame, d = the decay in frames) */
export const spring = (f: number, f0: number, k = 0.55, d = 5) => (f < f0 ? 0 : 1 - Math.exp(-(f - f0) / d) * Math.cos((f - f0) * k));
/** CUMULATIVE ramp (QA lesson: cumulative effects only ever GROW, never flicker back): a monotonic smooth climb f0 -> f1 */
export const grow = (f: number, f0: number, f1: number) => smooth((f - f0) / (f1 - f0));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 101.75 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's slow pulse): phase 0..1 inside the current beat (0 = ON the beat; 4 beats per cycle, 32 per loop: loop-safe) +
 *  the beat index 0..31 */
export const beatPh = (f: number) => cyc(f, 4);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 4) / TOTAL);
/** (kit compat) glint / rub phases */
export const GLINT_P = CYC_P;
export const glintPh = (f: number) => cyc(f);
export const RUB_P = 16;
export const rubAt = (f: number, f0: number) => (f < f0 ? 0 : smooth((f - f0) / 4) * Math.sin(((f - f0) / RUB_P) * Math.PI * 2));
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a STAMP slam scale at f (0 before f0): it lands FROM 1.35 (big, falling toward the paper) to 1 in 3 frames with a tiny squash, held */
export const slamAt = (f: number, f0: number) => (f < f0 - 2 ? 0 : keys(f, [[f0 - 2, 1.35], [f0, 0.96], [f0 + 2, 1.02], [f0 + 4, 1]])[0]);
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a SCRATCH stroke: -1..1 fast back-and-forth of the scratching fingertips (period `p` frames), 0 outside [f0, f1) with soft ends */
export const strokeAt = (f: number, f0: number, f1: number, p = 5) =>
  f < f0 || f >= f1 ? 0 : Math.sin(((f - f0) / p) * Math.PI * 2) * smooth((f - f0) / 3) * smooth((f1 - f) / 3);

// ---------------- BEAN's BODY CONTRACT (the buzz / name / itch BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (cast_rl_limb rlArm + cast_tn_hand: one renderer, one
 *  sleeve, one skin tone, one ink weight, one finger-level hand set; the forearm ALWAYS drawn from the sleeve to the hand). Every other
 *  character uses the SAME limb design (their own sleeves). */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (= 1.57; kit compat) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
export const ARM_Y = SHOULDER_Y + 0.01;
/** THE FINGER-LEVEL HAND (cast_tn_hand.ts, inherited: ONE design for every hand, every shot): palm PALM_M + four separate 3-joint fingers
 *  (index FING_M, middle MID_M, FING_W wide, nails) + a thumb. HAND LAW (CHANNEL SAFETY, the highest priority): NO pose may read as an obscene
 *  gesture in ANY frame (blends, twists and flips included): NEVER a lone upright MIDDLE finger, no "rock horns", no palm-in "V", no fist with
 *  the middle knuckle raised. NO POINT is planned in this short; if one is ever added it is cast_tn_hand "point" (the INDEX straight, middle +
 *  ring + little CURLED, the THUMB visible along the side), the hand in 3/4, at chest / shoulder height. A PRESS = a FLAT palm, all four fingers
 *  TOGETHER, on a chest-height button cap. Every hand is OPEN, a GRIP, a PRESS, a SALUTE / SHADE (flat at the brow) or a REST, blended PER
 *  JOINT (all curls together). NO hand at the crotch, lap or hip-front; every grip at CHEST height or above. Every twist through edge-on goes
 *  through cast.ts `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions: no flips).
 *  Arms never tangle or cross a face (BEAN, frame 0: his RIGHT forearm raised level at CHEST height (the goosebumps), his LEFT hand cupping
 *  the left ear cup at head height (beside the head, never over the face); THE MEME: his RIGHT hand a flat hold-on palm at SHOULDER height
 *  toward Brainy; FOLLOW: his LEFT fist on the pole at chest height, the board SCREEN-RIGHT). */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;

/** a STAMP that is SETTLED before its key word (QA lesson: no scaling / motion ON the key-word frame): it lands FROM 1.35 at f0 - 7 to 0.96
 *  at f0 - 5, a tiny squash, and holds exactly 1 from f0 - 1 (0 before f0 - 7) */
export const stampAt = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE ROOFTOP (local to ROOF; shots 1 + 5). A cosy city rooftop terrace at golden hour (deck top GROUND_Y: warm wooden decking over
 *  terracotta tiles). BEAN STANDS at BEAN_L (his soles; facing +z = the lens; BEAN_YAW 0), his head at ~BEAN_HEAD (cast draws it exactly).
 *  A low brick PARAPET wall runs behind him at PARAPET_Z (PARAPET_H tall, PARAPET_T thick, from PARAPET_X0 to PARAPET_X1, a stone coping on
 *  top); BRAINY stands ON the coping at BRAINY_ROOF in shot 5 (screen-left of BEAN, beside him, never behind his hips). String lights hang
 *  between two posts at ROOF_POSTS (ROOF_POST_H tall); planters at ROOF_PLANTERS. Beyond the parapet the city falls away: rooftops,
 *  chimneys, water towers + a skyline from CITY_Z0 back, hazy far hills; the low sun at ROOF_SUN_BEARING / EL (behind BEAN, a touch
 *  screen-right: a warm backlight + rims, long shadows toward the lens; in C5meme the SUN DISC sits low over the skyline, clear of every face,
 *  of the FOLLOW board and of the watermark corner; out of the hook band in C1hook). */
export const BEAN_L: V3 = [0, GROUND_Y, 0], BEAN_YAW = 0;
export const BEAN_HEAD: V3 = [0, 1.32, 0.02];
export const PARAPET_Z = -0.85, PARAPET_H = 0.95, PARAPET_T = 0.32, PARAPET_X0 = -4.5, PARAPET_X1 = 4.5;
export const BRAINY_ROOF: V3 = [-0.78, PARAPET_H, PARAPET_Z];
export const ROOF_POSTS: V3[] = [[-2.3, GROUND_Y, -0.55], [2.3, GROUND_Y, -0.55]], ROOF_POST_H = 2.3;
export const ROOF_PLANTERS: V3[] = [[-1.7, GROUND_Y, 0.35], [1.75, GROUND_Y, 0.5]];
export const CITY_Z0 = -9;
export const ROOF_SUN_BEARING = 246, ROOF_SUN_EL = 6;

/** THE REWARD ROOM (local to BRAIN; shots 2 + 4): a cheerful ROUND room inside his skull (floor GROUND_Y, x BR_X0..BR_X1, back wall BR_BACK_Z,
 *  front wall BR_FRONT_Z behind every camera, a domed ceiling peaking at BR_CEIL; warm plum + gold quilted walls, cute, never anatomical). TWO
 *  round EYE WINDOWS high on the back wall (EYE_WIN_C, EYE_WIN_D: brass rims, open glass: outside the golden rooftop sky + the low sun at
 *  BRAIN_SUN_BEARING / EL). THE SONG SCREEN between them (SCREEN_C its face centre, SCREEN_W x SCREEN_H: a chunky cartoon TV in a gold frame:
 *  a fat rounded progress BAR across it (left -> right, BAR_INSET from the frame edges), a bouncy waveform drawn along it, THE PLAYHEAD (a
 *  round knob at songAt.pos), and THE BEST PART MARKER at BEST_POS along the bar (a glowing gold star pin + the label "BEST PART" above it)).
 *  THE DOPAMINE MACHINE below-right (MACHINE_C its foot centre, MACHINE_W x MACHINE_D x MACHINE_H: a big friendly rounded slot / vending
 *  machine, gold + cherry red, chasing marquee bulbs; its MARQUEE "DOPAMINE" at MARQUEE_C (MARQUEE_W x MARQUEE_H); three REELS in a window at
 *  REELS_C; three big round chest-height PUSH BUTTONS at MACHINE_BTN_C (Brainy's palm presses there: NO lever, NO handle); a PAYOUT CHUTE at
 *  PAYOUT_C pouring into a wide TRAY at TRAY_C; the spill-over pile on the floor round COIN_PILE_C). BRAINY at his post at BRAINY_L
 *  (BRAINY_SC), screen-left of the machine. THE DISCO BALL folded up into a ceiling hatch at DISCO_UP (shot 4: drops to DISCO_C, DISCO_R,
 *  509-515) + four STAGE SPOTS on the ceiling rim at STAGE_SPOTS. THE CREW (shot 4) at CREW_L (CREW_SC). The "BEFORE!" ARROW SIGN (shot 4) on
 *  a pole rising from behind the screen's left frame at BEFORE_C (BEFORE_W x BEFORE_H board; it points RIGHT at the gap between the playhead
 *  and the marker). */
export const BR_X0 = -2.6, BR_X1 = 2.6, BR_BACK_Z = -2.0, BR_FRONT_Z = 4.0, BR_CEIL = 3.3;
export const EYE_WIN_C: [V3, V3] = [[-1.62, 2.45, BR_BACK_Z], [1.62, 2.45, BR_BACK_Z]], EYE_WIN_D = 0.7;
export const SCREEN_C: V3 = [0, 2.35, BR_BACK_Z + 0.08], SCREEN_W = 1.5, SCREEN_H = 0.8, BAR_INSET = 0.14;
/** where THE BEST PART marker sits along the song bar (0 = the bar's left end, 1 = the right end) */
export const BEST_POS = 0.72;
export const MACHINE_C: V3 = [0.55, GROUND_Y, -1.5], MACHINE_W = 0.9, MACHINE_D = 0.62, MACHINE_H = 1.85;
export const MARQUEE_C: V3 = [0.55, 1.68, -1.18], MARQUEE_W = 0.86, MARQUEE_H = 0.28;
export const REELS_C: V3 = [0.55, 1.3, -1.18];
export const MACHINE_BTN_C: V3 = [0.32, 0.8, -1.12], MACHINE_BTN_R = 0.06;
export const PAYOUT_C: V3 = [0.6, 0.72, -1.17], TRAY_C: V3 = [0.6, 0.55, -1.0];
export const COIN_PILE_C: V3 = [0.75, GROUND_Y, -0.72];
export const BRAINY_L: V3 = [-0.3, GROUND_Y, -0.95], BRAINY_SC = 0.75;
export const DISCO_UP: V3 = [0, 3.35, 0.4], DISCO_C: V3 = [0, 2.75, 0.4], DISCO_R = 0.22;
export const STAGE_SPOTS: V3[] = [[-2.1, 3.0, 1.6], [2.1, 3.0, 1.6], [-2.2, 3.0, -1.2], [2.2, 3.0, -1.2]];
export const CREW_L: V3[] = [[-0.82, GROUND_Y, -0.3], [0.92, GROUND_Y, -0.3]], CREW_SC = 0.62;
export const BEFORE_C: V3 = [-0.62, 1.78, BR_BACK_Z + 0.25], BEFORE_W = 0.62, BEFORE_H = 0.26;
export const BRAIN_SUN_BEARING = 268, BRAIN_SUN_EL = 7;

/** THE LAB (local to LAB; shot 3): a bright clean research lab (floor GROUND_Y, x LAB_X0..LAB_X1, back wall LAB_BACK_Z, front wall LAB_FRONT_Z
 *  behind every camera, ceiling LAB_CEIL): mint walls, pale tiles, TALL WINDOWS in the back wall (LAB_WIN_C centres, LAB_WIN_W x LAB_WIN_H: the
 *  low sun outside = a visible source; long warm beams across the floor). THE SCANNER: a padded BED (BED_C its foot-print centre, BED_L long
 *  along x, BED_W wide, mattress top BED_Y) whose +x end slides under a cute round DOME HOOD (DOME_C its centre, DOME_R; a soft glowing ring
 *  round its rim) on a rounded console. BEAN lies on his back on the bed (head toward +x, under the dome, his face turned to the lens:
 *  BEAN_LIE_HEAD), a blanket up to his chest (it hides his hips + legs), both hands resting on the blanket at his chest, headphones on.
 *  THE MONITOR on a stand at MONITOR_C (MONITOR_W x MONITOR_H, turned MONITOR_YAW toward the lens): a glowing cartoon brain + a rising graph
 *  line (no words, no numbers). THE SCIENTIST at SCI_L (SCI_SC) beside the monitor. The sun (lab) at LAB_SUN_BEARING / EL. */
export const LAB_X0 = -3.0, LAB_X1 = 3.0, LAB_BACK_Z = -2.4, LAB_FRONT_Z = 4.5, LAB_CEIL = 3.4;
export const LAB_WIN_C: V3[] = [[-1.75, 1.95, LAB_BACK_Z], [1.3, 1.95, LAB_BACK_Z]], LAB_WIN_W = 0.9, LAB_WIN_H = 2.0;
export const BED_C: V3 = [-0.05, GROUND_Y, -1.15], BED_L = 1.9, BED_W = 0.72, BED_Y = 0.66;
export const DOME_C: V3 = [0.78, 0.98, -1.15], DOME_R = 0.46;
export const BEAN_LIE_HEAD: V3 = [0.72, 0.86, -1.02];
export const MONITOR_C: V3 = [0.05, 2.0, -2.15], MONITOR_W = 0.95, MONITOR_H = 0.62, MONITOR_YAW = 0.0;
export const SCI_L: V3 = [-0.9, GROUND_Y, -1.8], SCI_SC = 0.95;
export const LAB_SUN_BEARING = 255, LAB_SUN_EL = 7;
/** the supporting cast's card scale (kit compat) */
export const WORKER_SC = CREW_SC;

// ---------------- soles / anchors (world) ----------------
const Rf = (x: number, y: number, z: number): V3 => at(ROOF, x, y, z);
const Br = (x: number, y: number, z: number): V3 => at(BRAIN, x, y, z);
const Lb = (x: number, y: number, z: number): V3 => at(LAB, x, y, z);
/** BEAN's soles (world) in every rooftop shot (1, 5) */
export const beanSoles = (_id: number, _t: number): V3 => Rf(...BEAN_L);
/** BEAN's head centre lying in the scanner (world; shot 3) */
export const beanLieHead = (_id: number, _t: number): V3 => Lb(...BEAN_LIE_HEAD);
/** BRAINY's soles (world): shots 2 + 4 at his post in the reward room; shot 5 on the parapet coping (brainyAt.gone sinks him behind it) */
export const brainySoles = (id: number, t: number): V3 => {
  if (id === 5) { const B = brainyAt(id, t); return Rf(BRAINY_ROOF[0], BRAINY_ROOF[1] + 0.06 * B.hop - 0.7 * B.gone, BRAINY_ROOF[2] - 0.1 * B.gone); }
  if (id === 4) { const P = partyAt(id, t); return Br(BRAINY_L[0] + 0.06 * Math.sin(P.dance * Math.PI * 2), BRAINY_L[1], BRAINY_L[2]); }
  return Br(...BRAINY_L);
};
/** THE CREW's soles (world; shot 4) */
// QA B8: the crew party IN C4party, then shimmy out to the sides 546-560 (wholly out of C4before, never half-cropped on its hold)
export const crewSoles = (i: number, t: number): V3 => { const c = CREW_L[i], o = k1(t * FPS, [[546, 0], [560, 1]]); return Br(c[0] * (1 + 0.9 * o), c[1], c[2]); };
/** THE SCIENTIST's soles (world; shot 3) */
export const sciSoles = (_id: number, _t: number): V3 => Lb(...SCI_L);

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE SHIVER (chillAt: THE ONE shiver-intensity contract for BEAN, global frame time t (s); cast (the hair spikes, the wide eyes, the judder),
 *  fx (the SHIVER zigzags, the goosebump dots, the poof lines), lightfx (none) and audio (the shiver zings + the shimmer) all read it). Values
 *  are loop-safe: chillAt(0) == chillAt(814).
 *  level 0..1: how strongly the chills run through him: 0.9 at frame 0 (THE DROP just landed) -> 1 on "chills" 14 -> 0.85 -> 1 on
 *    "Goosebumps" 63 + "shivers" 87 -> 0.9 to the cut (held through the brain + the lab for audio) -> 0.15 calm in shot 5 (627) -> 0.1 at
 *    FOLLOW -> the ANTICIPATION shiver creeps back 792-814 to 0.9 (THE LOOP).
 *  shiver 0..1: the zigzag strength (level-driven + a loop-safe shimmer: cyc); 0 when < 0.04.
 *  zap 0..1: the shiver ZAP envelope ("chills" 14: 1, "Goosebumps" 63: .6, "shivers" 87: 1): fx flares the zigzags, cast's judder + spikes.
 *  bumps 0..1: the GOOSEBUMP dots on his bare right forearm (+ a few on his neck): 0.75 at frame 0, POP to 1 ON 63.
 *  spikes 0..1.15: his HAIR standing up in spikes (0.8 at frame 0; the POOF overshoot 1.15 ON "whole" 118, settles to 1).
 *  wobble -1..1: the full-body WOBBLE on "shivers" 87 (a damped two-way judder, 85-112; 0 elsewhere). */
export const chillAt = (t: number) => {
  const f = t * FPS;
  const level = k1(f, [[0, 0.9], [10, 0.9], [14, 1], [40, 0.85], [60, 0.85], [63, 1], [110, 1], [134, 0.9], [627, 0.9], [629, 0.15], [720, 0.15],
    [726, 0.1], [790, 0.1], [812, 0.9], [814, 0.9]]);
  const zap = f < 154 ? Math.max(wob(f, 14, 1, 6), wob(f, 63, 0.6, 5), wob(f, 87, 1, 7)) : 0;
  const shiver = level < 0.04 ? 0 : clamp01(level * 1.1) * (0.85 + 0.15 * cycSin(f, 8));
  const bumps = k1(f, [[0, 0.75], [60, 0.75], [64, 1], [627, 1], [629, 0.25], [790, 0.25], [810, 0.75], [814, 0.75]]);
  const spikes = k1(f, [[0, 0.8], [112, 0.8], [118, 1.15], [126, 1], [627, 1], [629, 0.3], [792, 0.3], [810, 0.8], [814, 0.8]]);
  const wobble = f >= 85 && f < 112 ? Math.sin((f - 85) * 1.25) * Math.exp(-(f - 85) / 8) * clamp01((f - 85) / 2) : 0;
  return { level, shiver, zap, bumps, spikes, wobble };
};
/** BEAN in shot 1 (THE HOOK; values at 0 == endAt(5) at 814). arm (0..1 his RIGHT forearm raised level at CHEST height in front of him, the
 *  sleeve pushed up, the bumps facing the lens: 1 the whole shot), ear (0..1 his LEFT hand cupping the left ear cup of his headphones: 1),
 *  look (0 = the lens .. 1 = staring DOWN at his forearm, amazed: on "Goosebumps" 63-84), wide (0..1 eyes wide + round), oh (0..1 the round
 *  "o" mouth; 0 = a delighted open grin), poof (0..1 the hair-poof envelope on "the whole thing" 114-130: the spikes overshoot, a little
 *  hop). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { arm: 0, ear: 0, look: 0, wide: 0, oh: 0, poof: 0 };
  if (id !== 1) return Z;
  return { arm: 1, ear: 1, look: k1(f, [[0, 0], [59, 0], [63, 1], [82, 1], [88, 0]]), wide: k1(f, [[0, 1], [44, 1], [52, 0.75], [60, 0.75], [63, 1], [130, 1], [140, 0.8]]),
    oh: k1(f, [[0, 1], [44, 1], [52, 0.4], [60, 0.4], [63, 1], [100, 1], [110, 0.3], [126, 0], [154, 0]]), poof: wob(f, 117, 1, 7) * clamp01((f - 113) / 3) };
};
/** THE SONG (songAt: the ONE song-progress contract, global frame time t (s); body draws the song screen in 2 + 4 (the playhead knob at pos
 *  along the bar, the BEST PART marker at best = BEST_POS); audio builds the score off it: THE DROP (the song's real best part) lands when
 *  pos reaches best: in shot 2 ON "part" 242 (the reward), and at THE LOOP (814 = frame 0: the real drop, LATE, after Brainy's early party).
 *  pos 0..1 the playhead (2: 0.38 at 154 -> BEST_POS ON 242 -> 0.84 at 392; 4: the REPLAY: 0.32 at 509 creeping to 0.56 at 627, ALWAYS
 *  short of the marker (the jackpot pays out early anyway); 5: 0.3 at 627 -> BEST_POS at 814 (audio only: nothing draws it); 1: BEST_POS at 0
 *  -> 0.8 at 154 (audio)), best (BEST_POS), hit (0..1 the marker BLAZES: the playhead on it, 240-272 in shot 2), drop (envelope: THE DROP:
 *  shot 2 ON 242, shot 1 ON 0 (the loop landing)), gap (shot 4: 0..1 how far the playhead still is from the marker, for the "BEFORE!" arrow). */
export const songAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { pos: 0, best: BEST_POS, hit: 0, drop: 0, gap: 0 };
  if (id === 1) return { ...Z, pos: BEST_POS + (0.8 - BEST_POS) * clamp01(f / 154), drop: wob(f, 0, 1, 10) };
  if (id === 2) { const pos = f < 242 ? 0.38 + (BEST_POS - 0.38) * clamp01((f - 154) / 88) : BEST_POS + (0.84 - BEST_POS) * clamp01((f - 242) / 150);
    return { ...Z, pos, hit: k1(f, [[238, 0], [242, 1], [262, 1], [274, 0.35]]), drop: wob(f, 242, 1, 10) }; }
  if (id === 4) { const pos = 0.32 + 0.24 * clamp01((f - 509) / 118); return { ...Z, pos, gap: BEST_POS - pos }; }
  if (id === 5) return { ...Z, pos: 0.3 + (BEST_POS - 0.3) * clamp01((f - 627) / 187) };
  return Z;
};
/** THE DOPAMINE MACHINE (2 + 4; body draws it, fx the flying coins, audio the reels + the jackpot). lights (0..1 the marquee chase strength:
 *  idle 0.5, BLAZING 1 from the jackpot), spin (0..1 the reels spinning: shot 2 262-282, shot 4 552-566), stars (0..1 the reels have stopped
 *  on three gold stars), burst (envelope ON the JACKPOT: shot 2 "dopamine" 284, shot 4 EARLY on "starts" 568: a fountain of sparkle-coins out
 *  of the chute), pay (0..1 the coin stream pouring into the tray, easing off over ~45 frames), pile (0..1 CUMULATIVE: the tray filling +
 *  the spill-over pile on the floor; only ever grows within a shot). */
export const jackpotAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { lights: 0, spin: 0, stars: 0, burst: 0, pay: 0, pile: 0 };
  const J = id === 2 ? 284 : id === 4 ? 568 : -1;
  if (J < 0) return Z;
  const s0 = J - 22;
  return { lights: f < J - 2 ? 0.5 : 1, spin: k1(f, [[s0, 0], [s0 + 3, 1], [J - 4, 1], [J - 1, 0]]), stars: k1(f, [[J - 3, 0], [J - 1, 1]]), burst: wob(f, J - 2, 1, 8),
    pay: k1(f, [[J - 3, 0], [J - 1, 1], [J + 25, 1], [J + 50, 0.2]]), pile: grow(f, J - 2, J + 40) };
};
/** BRAINY (2 + 4 + 5; cast_ch_chars; brainySoles). Shot 2: press (0..1 his RIGHT palm flat ON the machine's chest-height buttons
 *  (MACHINE_BTN_C) 158-178), medal (0..1 he takes a gold star MEDAL and pins it on his OWN chest: settled ON "reward" 193 (settleAt), worn to
 *  the cut), proud (0..1 193-225 a puffed chest, chin up), watch (0..1 230-262 looking UP at the song screen, eager, hands together at
 *  chest), cheer (0..1 284-312 both hands up at SHOULDER height, a huge grin), hold (0..1 318-392: the BURGER in his RIGHT glove + the MUSIC
 *  NOTE in his LEFT, both at chest / shoulder height, never in front of his belly), glow (0..1 the burger + the note GLOW GOLD: settled ON
 *  "food" 360). Shot 4: see partyAt (dance) + early (0..1 the jackpot joy from 568). Shot 5: jump (0..1 636-664 bouncing on the coping,
 *  popper held up at his shoulders), hop (0..1 the bounce height: a loop of little hops), raise (0..1 the popper goes up above his head
 *  668-678), pop (envelope ON "excited" 681: he pulls the popper's base, a confetti burst (fx)), dance (0..1 692-740 the victory dance:
 *  arms up at his shoulders, a wiggle, a little spin), tired (0..1 740-762 out of breath, both gloves resting on top of his head, flopping),
 *  gone (0..1
 *  762-780 he hops DOWN behind the parapet; 1 = out of sight before C1hook). */
export const brainyAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { press: 0, medal: 0, proud: 0, watch: 0, cheer: 0, hold: 0, glow: 0, early: 0, jump: 0, hop: 0, raise: 0, pop: 0, dance: 0, tired: 0, gone: id === 5 ? 0 : 1 };
  if (id === 2) return { ...Z, gone: 0, press: k1(f, [[156, 0], [160, 1], [176, 1], [180, 0]]), medal: settleAt(f, 193), proud: k1(f, [[191, 0], [195, 1], [222, 1], [228, 0]]),
    watch: k1(f, [[226, 0], [232, 1], [278, 1], [284, 0]]), cheer: k1(f, [[283, 0], [286, 1], [308, 1], [314, 0]]), hold: k1(f, [[312, 0], [320, 1]]), glow: settleAt(f, 360) };
  if (id === 4) return { ...Z, gone: 0, medal: 1, early: k1(f, [[566, 0], [570, 1]]) };
  if (id === 5) {
    const jump = k1(f, [[634, 0], [638, 1], [662, 1], [666, 0]]), dance = k1(f, [[690, 0], [693, 1], [736, 1], [742, 0]]);
    const hopPh = (f - 634) / 8;
    return { ...Z, jump, hop: (jump + 0.6 * dance) * Math.abs(Math.sin(hopPh * Math.PI)), raise: k1(f, [[666, 0], [676, 1], [688, 1], [694, 0]]), pop: wob(f, 681, 1, 6),
      dance, tired: k1(f, [[740, 0], [746, 1], [760, 1]]), gone: k1(f, [[762, 0], [780, 1]]), medal: 1 };
  }
  return Z;
};
/** THE SCAN (shot 3; body draws the scanner + the monitor, lightfx the dome glow). slide (0..1 the bed slides his head under the dome
 *  392-402), on (0..1 the dome ring LIGHTS: settled ON "scanned" 408), sweep (0..1 a soft glowing scan band gliding back + forth across the dome:
 *  a slow sine, never a strobe), graph (0..1 the monitor's graph line drawing left -> right 410-470, CUMULATIVE), brain (0..1 the monitor's
 *  cartoon brain glowing warm gold, pulsing gently), bob (BEAN's blissful head-bob phase to the music, -1..1). */
export const scanAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { slide: 0, on: 0, sweep: 0, graph: 0, brain: 0, bob: 0 };
  const on = clamp01(settleAt(f, 408));
  return { slide: k1(f, [[392, 0.7], [402, 1]]), on, sweep: on * (0.5 + 0.5 * Math.sin(((f - 402) / 30) * Math.PI * 2)), graph: grow(f, 410, 470),
    brain: on * (0.75 + 0.25 * Math.sin(((f - 402) / 24) * Math.PI * 2)), bob: Math.sin(((f - 392) / BEAT_P) * Math.PI) };
};
/** THE SCIENTIST (shot 3; cast_ch_chars; sciSoles). look (0 = the monitor .. 1 = the scanner / BEAN), lean (0..1 leaning in, fascinated, on
 *  "brains" 429-460), nod (envelope ON 468 + 490), note (0..1 470-509 writing on the flat clipboard at CHEST height). The clipboard stays at
 *  her chest the whole shot. */
export const sciAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { look: 0, lean: 0, nod: 0, note: 0 };
  return { look: k1(f, [[392, 1], [404, 1], [412, 0], [440, 0], [448, 1], [466, 1], [474, 0]]), lean: k1(f, [[426, 0], [434, 1], [458, 1], [466, 0]]),
    nod: Math.max(wob(f, 468, 1, 8), wob(f, 490, 1, 8)), note: k1(f, [[470, 0], [476, 1]]) };
};
/** THE TURN (shot 4; body draws the disco ball + the spots' cans, lightfx their light, cast the dancing). drop (0..1 the disco ball lowers out
 *  of its ceiling hatch DISCO_UP -> DISCO_C, 509-515), on (0..1 the ball + the four spots switch ON 511-517 (eased, never a strobe)), spin
 *  (rad: the ball's rotation, 0.35 rev/s: the sparkle field drifts slowly), dance (the party dance phase: whole beats from 520, BEAT_P per
 *  step: Brainy + the crew bounce on it), crew (0..1 the crew joining in 520-532). */
export const partyAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { drop: 0, on: 0, spin: 0, dance: 0, crew: 0 };
  return { drop: k1(f, [[509, 0], [515, 1]]), on: k1(f, [[511, 0], [517, 1]]), spin: ((f - 509) / FPS) * 0.35 * Math.PI * 2,
    dance: f < 520 ? 0 : ((f - 520) / BEAT_P) % 1, crew: k1(f, [[520, 0], [532, 1]]) };
};
/** "BEFORE!" (shot 4; body: a red ARROW SIGN on a short pole springing up from behind the screen's left frame at BEFORE_C, pointing RIGHT at
 *  the gap between the playhead and the BEST PART marker; the word "BEFORE!" on it >= 6 % in C4party). sign (0..1 SETTLED ON "before" 577
 *  (settleAt: up from 571), held to the cut), wig (a tiny loop-free wiggle after it lands, 0 ON 577). */
export const beforeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { sign: 0, wig: 0 };
  return { sign: settleAt(f, 577), wig: f > 584 ? 0.04 * Math.sin((f - 584) / 5) * Math.exp(-(f - 584) / 20) : 0 };
};
/** THE MEME "THE SECONDHAND CRINGE" (shot 5, 627-725; see the header). look (0 = the lens .. 1 = turned toward Brainy, screen-left: 630-640),
 *  cringe (0..1 645-651 in, held to 716, out 716-726), lids (0..1 his RIGHT eye (screen-left, nearer Brainy) squeezed
 *  SHUT, the other a tight squint), grimace (0..1 the clenched-teeth wince, corners DOWN), hunch (0..1 shoulders up to his ears), palm (0..1
 *  his RIGHT hand raised in a flat "hold on" palm toward Brainy at SHOULDER height, fingers together: 652-714, the arm never crossing his
 *  face), lean (0..1 a slow lean + head tilt AWAY from Brainy: 650-700), back (0..1 718-728 square to the lens for FOLLOW). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5) return { look: 0, cringe: 0, lids: 0, grimace: 0, hunch: 0, palm: 0, lean: 0, back: 0 };
  const cringe = k1(f, [[645, 0], [651, 1], [716, 1], [726, 0]]), back = k1(f, [[718, 0], [728, 1]]);
  return { look: k1(f, [[630, 0], [640, 1]]) * (1 - back), cringe, lids: cringe, grimace: cringe, hunch: cringe, palm: k1(f, [[652, 0], [660, 1], [708, 1], [716, 0]]),
    lean: k1(f, [[650, 0], [700, 1]]) * (1 - back), back };
};
/** FOLLOW + THE LOOP (shot 5). sign (0..1.06 the FOLLOW sign up in his LEFT fist: the pole at chest height, the board beside his head
 *  SCREEN-RIGHT (never across his face): rises 726-729; 0 from 776), grin (0..1 a proud grin 726-770), poof (0..1 the WHOLE sign + pole shrink
 *  uniformly into puffs 768-776), ear (0..1 his LEFT hand back on the ear cup 776-788), arm (0..1 his RIGHT forearm rises back to chest
 *  height, the bumps to the lens, 782-798), chill (0..1 the anticipation: wide eyes + the "o" mouth return 796-812 = hookAt at 0). THE LOOP
 *  rule: at 814 every value equals hookAt at 0 + chillAt(814) == chillAt(0) and the camera is C1hook. In 627-726 his left hand stays on the
 *  ear cup and his right forearm low at his chest / the hold-on palm (memeAt). */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, poof: 0, ear: 0, arm: 0, chill: 0 };
  if (id !== 5) return Z;
  return {
    sign: f < 720 || f >= 776 ? 0 : k1(f, [[720, 0], [722, 1.06], [724, 1]]), grin: k1(f, [[720, 0], [724, 1], [766, 1], [774, 0]]), poof: k1(f, [[768, 0], [776, 1]]),
    ear: f < 718 ? 1 : k1(f, [[718, 1], [720, 0], [776, 0], [788, 1]]), arm: k1(f, [[782, 0], [798, 1]]), chill: k1(f, [[796, 0], [812, 1]]),
  };
};
/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL, RL_PAL, TN_PAL: the copied kits import them) */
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
/** "Song Chills"'s things. BEAN: a MUSTARD-YELLOW long-sleeved hoodie (the RIGHT sleeve pushed up to the elbow: a bunched cuff ring; the LEFT
 *  sleeve to the wrist, a ribbed cuff), dark-teal jeans, white sneakers; the same head (skin, messy brown hair, red nose); big round WIRELESS
 *  HEADPHONES (coral cups, a teal padded band: no cords, no cables, no logo). THE SHIVER: short zigzag ticks in icy cyan with an ink edge;
 *  THE GOOSEBUMPS: small round skin-tone bumps with a highlight + a soft shadow; DOPAMINE: round golden sparkle-COINS (a star embossed) + 4-point
 *  STARS. THE ROOFTOP: warm wood decking, a red-brick parapet with a cream stone coping, string lights (warm bulbs), terracotta planters with
 *  lavender + grasses, the skyline in dusty peach / lilac, far hills; golden hour. THE REWARD ROOM: warm plum + gold quilted walls (cute,
 *  never anatomical), a teal + gold patterned floor, brass-rimmed eye windows, the song screen (a gold frame, a deep navy screen, a mint bar,
 *  a coral waveform, a white playhead knob, the BEST PART star pin in gold), THE DOPAMINE MACHINE (cherry red + gold, cream marquee with red
 *  letters, chasing warm bulbs, three big round buttons gold / mint / pink), the disco ball (silver mirror tiles), the spots (warm magenta,
 *  cyan, amber, violet). BRAINY: bubble-gum pink folds with a darker pink line, a gold waistcoat, a red bow tie, white gloves. THE CREW: gold
 *  waistcoats, varied hair / skin. THE LAB: mint walls, pale tiles, a white scanner with a teal glow ring, a lilac blanket, the monitor's
 *  navy screen with a gold glowing brain + a mint graph line. THE SCIENTIST: a white lab coat, a teal top, round glasses, a black curly bun.
 *  The "BEFORE!" arrow sign: signal red with white letters; the FOLLOW sign = the pink pill. */
export const CH_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", hoodie: "#f2b632", hoodieDk: "#c8881e", cuff: "#e0a020", jeans: "#2f6a74", jeansDk: "#1f4a54",
  sneaker: "#f8f6f0", ink: "#241726", phones: "#ff7a5e", phonesDk: "#d0503e", band: "#2aa8a0",
  shiver: "#5ae0ff", shiverHi: "#e0fbff", bump: "#ffd8b8", bumpHi: "#fff2e4", bumpDk: "#e8a888", coin: "#ffc83a", coinHi: "#fff2a8", coinDk: "#d8901a", star: "#fff4c0",
  deck: "#c8945a", deckDk: "#9a6a3a", brick: "#c8604a", brickDk: "#96402e", coping: "#f2e2c4", bulb: "#ffe0a0", planter: "#d0784a", lavender: "#a68ad8", grass: "#7cb04a",
  skyline: "#e8b4a8", skylineB: "#c8a8d0", hills: "#b8a0c8", sun: "#ffd890",
  roomWall: "#7a3a6a", roomWallDk: "#4e2448", roomTrim: "#e8b23a", roomFloor: "#2a8a8a", roomFloorB: "#e8b23a", winRim: "#d8a83a",
  screenFrame: "#e8b23a", screen: "#1e2a5a", bar: "#6ae0b8", barDk: "#2a8a7a", wave: "#ff8a8a", playhead: "#ffffff", bestPin: "#ffd23a", bestGlow: "#fff2a8",
  machine: "#e0303a", machineDk: "#a01e2a", machineGold: "#ffc83a", marquee: "#fff4dc", marqueeInk: "#e0242a", bulbOn: "#fff0b0", btnA: "#ffc83a", btnB: "#6ae0b8", btnC: "#ff8ac0",
  disco: "#dfe6f2", spotA: "#ff5ac8", spotB: "#5ad8ff", spotC: "#ffb03a", spotD: "#a07aff",
  brainy: "#ff9ac0", brainyDk: "#e0608e", vest: "#e8b23a", bow: "#e0303a", glove: "#ffffff", medal: "#ffc83a", medalRibbon: "#3a7ad8",
  burger: "#d8883a", burgerBun: "#f0b860", lettuce: "#7cc04a", note: "#2a2a5a",
  crewA: "#5a7ad8", crewB: "#8ac04a",
  labWall: "#cfeee4", labWallDk: "#9ac8bc", labTile: "#eef4f2", scanner: "#f8f8f6", scanRing: "#3ae0d0", blanket: "#b8a0e0", pillow: "#ffffff",
  monitor: "#1e2a5a", brainGlow: "#ffc83a", graph: "#6ae0b8",
  coat: "#ffffff", sciTop: "#2ab0a8", sciHair: "#241a24", glasses: "#241726", clip: "#c8945a", paper: "#fff8ec",
  confettiA: "#ff5a8a", confettiB: "#ffd23a", confettiC: "#5ad8ff", confettiD: "#8ae05a", popper: "#ff8ac0", popperB: "#ffd23a",
  arrow: "#e0242a", arrowText: "#ffffff", sign: "#fff4dc", signInk: "#241726",
  follow: "#ff4a6a", followText: "#ffffff",
};
/** (kit compat: copied modules that still read ST_PAL get CH_PAL) */
export const ST_PAL = CH_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// Ever 0 get 8 CHILLS 14 from 23 a 28 song 31 | (push 44-60) GOOSEBUMPS 63 SHIVERS 87 the 114 WHOLE 118 THING 124 | THAT'S 154 (HARD CUT, THE
// REWARD ROOM) your 161 brain 165 giving 173 ITSELF 180 a 190 REWARD 193 | (glide 212-230) at 227 the 232 BEST 235 PART 242 of 248 a 250 SONG
// 253 it 265 RELEASES 270 DOPAMINE 284 | (glide 300-318) the 313 SAME 319 FEEL-GOOD 329 chemical 342 as 356 FOOD 360 | SCIENTISTS 392 (HARD CUT,
// THE LAB) SCANNED 408 people's 418 BRAINS 429 while 440 they 445 LISTENED 451 | [THE PAUSE 466-509] NOW 509 (HARD CUT, THE TURN) the 515 weird
// 519 part 528 the 549 DOPAMINE 554 STARTS 568 BEFORE 577 the 586 best 590 part 597 | YOUR 627 (HARD CUT, THE ROOFTOP: THE MEME) BRAIN 632
// KNOWS 639 it's 647 COMING 651 and 669 gets 675 EXCITED 681 EARLY 692 | FOLLOW 726 for 737 more 742 weird 750 body 757 FACTS 764 | THE LOOP
// glide 760-790 -> C1hook -> frame 0.
// ---- shots 1 + 5: THE ROOFTOP (the watermark corner = plain sky) ----
// C1hook (0-44, 790-814): frame 0 + THE LOOP's landing: BEAN BIG + CENTRED, FULLY in frame (head to sneakers), face below HOOK_CLEAR_Y .37
// (the look point HIGH so he sits in the lower 2/3), the raised forearm + the shiver lines in frame; Brainy OUT of frame (or hidden behind the
// parapet); the sun OFF frame; under the hook text only soft sky
const C1hook = (f: number) => K(f, Rf(0.25, 1.22, 3.85), Rf(0.12, 1.2, 0), 40);
// C1arm (60-154): pushed in, a touch screen-right: his face + the raised forearm (the goosebumps readable) + the headphones big; room for the
// wobble + the hair poof
// C1in (128-154): the push INTO his head (forehead big) -> the hard cut at 154 continues the push inside (C2in -> C2room)
const C1in = (f: number) => K(f, Rf(0.08, 1.32, 1.15), Rf(-0.02, 1.3, 0), 40, { vd: -0.02 });
const C1arm = (f: number, d = 0) => K(f, Rf(0.32, 1.14, 2.2 - 0.0004 * d), Rf(-0.02, 1.24, 0), 40);
// C5meme (627-760): BEAN (screen-right, waist-up + head big) + BRAINY on the parapet (screen-left, whole, his face clear of BEAN's) + the SUN
// DISC low over the skyline; room screen-right of BEAN's head for FOLLOW 726; the confetti burst above Brainy in frame
const C5meme = (f: number, d = 0) => K(f, Rf(0.45, 1.3, 2.75 - 0.0004 * d), Rf(-0.3, 1.25, -0.35), 44);
// ---- shots 2 + 4: THE REWARD ROOM (the watermark corner = plain wall / dome) ----
// C2room (154-212): the room wide: the song screen (top), THE DOPAMINE MACHINE, BRAINY whole at the buttons, the eye windows' light
// C2in (154): the push continues from the cut (a little further back on the same axis), landing on C2room by 180 (before "reward" 193)
const C2in = (f: number) => K(f, Br(0.1, 1.42, 3.75), Br(0.15, 1.5, -1.5), 54, { vd: -0.012 });
const C2room = (f: number, d = 0) => K(f, Br(0.1, 1.45, 3.1 - 0.0004 * d), Br(0.15, 1.5, -1.5), 54);
// C2bar (230-300): the song screen ("BEST PART" >= 6 %) above THE DOPAMINE MACHINE (marquee "DOPAMINE" >= 6 %, the chute + the tray) + Brainy's
// upper body: one vertical stack
const C2bar = (f: number, d = 0) => K(f, Br(0.3, 2.3, 1.25 - 0.0004 * d), Br(0.3, 2.25, -1.6), 50);
// C2dop (276-300): tilted down: the "DOPAMINE" marquee big (>= 6 %), the reels, the chute + Brainy's face at the buttons
const C2dop = (f: number, d = 0) => K(f, Br(0.2, 1.5, 1.4 - 0.0004 * d), Br(0.25, 1.45, -1.5), 54);
// C2food (318-392): Brainy close, waist-up, the burger + the note at his shoulders (the glow readable), the machine's glow behind
const C2food = (f: number, d = 0) => K(f, Br(0.1, 1.0, 1.2 - 0.0004 * d), Br(-0.03, 0.84, -0.95), 42);
// C4party (509-627): THE TURN: the disco ball (top) + the song screen (the playhead short of the marker, "BEFORE!" >= 6 %) + the machine paying
// out + Brainy + the crew dancing: cause + effect in ONE frame
const C4party = (f: number, d = 0) => K(f, Br(0.05, 1.6, 3.2 - 0.0004 * d), Br(0.05, 1.75, -1.5), 56);
// C4before (560-627): glided in: the "BEFORE!" board (>= 6 %, whole), the gap on the bar, the machine paying out, Brainy dancing; the disco glow
const C4before = (f: number, d = 0) => K(f, Br(-0.12, 1.35, 2.75 - 0.0006 * d), Br(-0.1, 1.62, -1.6), 54); // QA A2: chute + tray + gap + board in frame
// ---- shot 3: THE LAB (the watermark corner = plain wall / ceiling) ----
// C3scan (392-509): BEAN on the scanner bed (his face under the dome readable, the headphones), the dome ring, THE MONITOR (the glowing brain
// + the graph) + the scientist (whole head) in one frame
const C3scan = (f: number, d = 0) => K(f, Lb(0.0, 1.85, 3.0 - 0.0008 * d), Lb(0.05, 1.2, -1.4), 48);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(44), C1arm(62), C1arm(128, 66), C1in(154)],
  2: [C2in(154), C2room(180), C2room(212, 32), C2bar(232), C2bar(256, 24), C2dop(276), C2dop(300, 24), C2food(320), C2food(392, 72)],
  3: [C3scan(392), C3scan(509, 117)],
  4: [C4party(509), C4party(532, 23), C4before(560), C4before(627, 67)],
  5: [C5meme(627), C5meme(760, 133), C1hook(790), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (THE CHILLS ZAP 14, THE WOBBLE 87, THE JACKPOT 284, THE TURN 509, THE POPPER 681). Never at the loop. */
const KICKS: [number, number][] = [[14, 0.0008], [87, 0.001], [284, 0.0014], [509, 0.0008], [681, 0.001]];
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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends
// (813 == 0); steps only on the cuts. The close-ups a touch more.
const DOFK: [number, number][] = [[0, 0.035], [44, 0.035], [60, 0.04], [153, 0.04], [154, 0.03], [391, 0.03], [392, 0.03], [508, 0.03],
  [509, 0.03], [626, 0.03], [627, 0.03], [760, 0.03], [790, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
