// "Lemon" (YOUR MOUTH IS ABOUT TO WATER: picture a lemon, cut it open, take a big sour bite... and your spit (salivary) glands switch on for a
// fruit that isn't even there. THE TWIST: there is no lemon, just a WORD: your brain made it real and your mouth believed it. It works on the
// VIEWER right now. Ends with a direct question: "Did it work on you? Tell me below." (lemon-imagery salivation experiments, e.g. Barber,
// Chauncey & Winer 1964, Psychosomatic Medicine; Cleveland Clinic, "Salivary Glands")): Bean Stories short, timed to
// ~/lemon-short/voice/words.json (62 words, the last word "below." ends 20.82 s = frame 624; voice.wav 20.95 s; the 0.8 s pause is already in
// the voice before "Now the weird part" ("there." ends 316 -> "Now" 359)).
// TOTAL 659 frames (21.967 s) = the voice + a ~1.2 s loop tail (the comment bubble pops away, the string lights switch off, golden light floods
// back, the lemon POPS back into BEAN's hands, the camera glides back to the hook framing, the lemon starts rising = frame 0).
// The mix is exactly MIX_SAMPLES = 1054400 samples at 48 kHz.
//
// THE NEW FORMAT (the second short after "Eyetwitch"; it must NOT look like the Eyetwitch cafe): a NEW place (a sunny OUTDOOR FRUIT-MARKET
// STREET at golden hour: striped awnings, crates of round colourful fruit, string lights not yet lit overhead, THE LOW SUN DISC at the end of
// the street, long shadows, blue shade, haze), a PUNCHY first 3 s (motion from frame 0: the lemon RISING into frame, BEAN's eyes going wide, a
// drool-drop glint forming), NO FOLLOW SIGN, a COMMENT-BUBBLE ending ("DID IT WORK?" + a DRAWN lemon icon, "TELL ME" + a bouncing round
// chevron). Maximum relatability + interactivity: the video TESTS the viewer ("Feel that?").
//
// ===================== THE CHANNEL STANDARD ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Lemon.tsx): "YOUR MOUTH / IS ABOUT TO / WATER" ("WATER" yellow). FULLY VISIBLE ON
//   FRAME 0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> ~HOOK_BOTTOM), out by HOOK_OUT 72; WATER punches
//   ON "water" 28 (HOOK_PULSE, pulseBounce). In C1hook every face, the lemon + THE SUN DISC sit BELOW HOOK_CLEAR_Y. Captions OFF 0-60 (CAP_OFF).
// 2 SHORT: 22 s, 5 shots, 4 HARD cuts (138 "big," = THE BITE (the cut implies it: after it the lemon has a round bite-notch), 219 "Your spit
//   glands" (THE INSIDE BUBBLE), 395 "There is no lemon" (THE PEAK), 553 the breath before "Did it work"), every gag on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Your mouth is about to water."), the test ("Picture a lemon. Cut it open. Now take a big, sour bite. Feel
//   that?"), the mechanism ("Your spit glands just switched on, for a fruit that isn't even there."), ONE twist ("Now the weird part. There is no
//   lemon. Just a word. Your brain made it real... and your mouth believed it."), the question ("Did it work on you? Tell me below.").
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("water" 28, "lemon" 65, "cut it open" 90-99, "sour bite" 149-160, "feel
//   that" 190-197, "spit glands" 226-259, "isn't even there" 292-306, "no lemon" 406-411, "just a word" 429-439, "brain made it real" 469-488,
//   "mouth believed it" 522-541, "did it work" 566-573, "tell me below" 601-612). Glides >= 16 frames, eased, never a whip, never through a
//   prop / character. THE LOOP: 659 flows into 0 (the camera glides back to C1hook, no cut).
// 3 LIGHT golden hour on THE MARKET STREET: "golden" (a LOW warm SUN DISC at the END OF THE STREET behind BEAN (screen-left of his head in
//   C1hook), long warm shadows across the cobbles toward the lens, cool BLUE shade under the awnings, warm haze + motes) -> "Now the weird part"
//   359 (C3stall STILL, THE CAUSE IN FRAME): the lemon in BEAN's hands goes POOF (poofAt: ONE solid round light poof cloud, 359) and at the
//   SAME moment THE STRING LIGHTS over the stall switch on (lightsAt / bulbOn: warm bulbs popping on along the strings 359-365) while the sky
//   drops to a BLUE DUSK (look "golden" -> "dusk" 361-381; BRIGHT, never dark: warm bulb pools + a blue sky) -> dusk through THE PHANTOM LEMON
//   and the question -> THE LOOP: the string lights switch off (632-638), gold floods back ("dusk" -> "golden" 634-652), the lemon pops back
//   into BEAN's hands (636-642) = frame 0.
// 4 FACES one feeling per line (BEAN's eyes going WIDE at the rising lemon, a drool-drop glint (frame 0) // delighted at THE LEMON // eager
//   (eyes shut) for the bite // THE SOUR FACE (the comedy core: the whole face PUCKERS, eyes squeezed shut as happy arcs, cheeks sucked in, mouth
//   a tiny CLOSED squiggle-knot, a shiver, sour-sparks, the head shrinks then POPS) // "Feel that?": a knowing look into the lens, the drool
//   glint // curious at the two SALIVA PUMPS in the inside bubble // suspicious at the flickering lemon // startled by the POOF, up at the lights //
//   THE PHANTOM LEMON: baffled at his empty palms, patting the air, peeking under the crate, dreamy at the word, mind-blown, embarrassed (the
//   drool) // the grin into the lens: did it work? + the gulp).
//   THE MEME ONLY at the peak (395-548): "THE PHANTOM LEMON" (emptyHandsAt / thoughtAt / brainAt / shakeAt / mindblownAt): BEAN's hands are
//   suddenly EMPTY: he stares at his OPEN four-lobe palms at chest height, pats the air, peeks under THE CRATE; a big "NO LEMON" label; a round
//   THOUGHT BUBBLE shows only the WORD "LEMON" (yellow letters) and BEAN's mouth STILL forms a round drool-drop; PAL (the vendor behind the
//   stall) gives a deadpan SLOW head-shake; "JUST A WORD"; then BEAN's BRAIN (a round cute pink-orange brain blob with tiny round glasses) pops
//   into the bubble and PROUDLY projects a HOLOGRAM lemon (a trail of round sparkles down to a glowing see-through lemon floating over his open
//   palms); BEAN goes MIND-BLOWN (round light puffs round his head, open palms BESIDE his head at shoulder height, never touching it); "and your
//   mouth believed it": one round drool-drop glint, BEAN embarrassed. NEW vs every earlier short (checked src/videos/*: no phantom object, no
//   thought-bubble word, no brain hologram anywhere; "brainwash" / "brainfuel" brains are body-organ characters, never a projector).
// Every character GENERIC: BEAN (messy brown hair, his normal RED cartoon nose, CUTE DOT EYES; a sunny SHORT-SLEEVE-FREE look: a soft coral
// LONG-SLEEVED cotton shirt with cream cuffs, navy trousers: never bare long tan arm curves) sits on a fat round DRUM STOOL at the stall's
// tasting corner; PAL = THE VENDOR (curly ginger hair, a teal long-sleeved shirt + a CREAM APRON (a bib apron: no text, no logo), standing
// BEHIND the fruit stall: the counter hides everything below his chest); THE SALIVA PUMPS (two cute round wide blobs with big eyes in the
// inside bubble); THE BRAIN (a round pink-orange brain blob with tiny round glasses). Never tall capsules. No FOLLOW sign in this short.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up, no bumps on fists, no raised lone mitten; blends included; every arm turn through edge-on uses safeTurn /
// shortest-path blends). OPEN four-lobe palms / smooth fists / MITTENS only. Arms SHORT, BENT, SLEEVED (no long upright arm tubes with knob tips,
// also NOT in the mind-blown pose); arms never cross faces; palms at CHEST height or higher. Hands NEVER in front of the lower belly, hips or
// crotch (anyone); every transition at CHEST height or above. NOTHING stick-, knob- or tube-shaped at belly / hip height (the stool is a FAT
// round drum, THE CRATE sits on a FAT round barrel, THE STALL is a solid counter with a solid back panel: NO awning poles, no sticks). Held
// items at chest height or above only (THE LEMON in BOTH hands). No character directly behind another's hips. No tube / worm fx; no hoses,
// pipes, straws (the string lights hang on a FINE ink garland high overhead, never near a face). NO TONGUE (never, even though the topic is
// the mouth). NO OPEN MOUTH showing its inside (the bite is implied by THE CUT at 138: the notch shows afterwards). No nose-picking, never a
// hand at the nose. No tall pink capsule silhouettes. No smoking, no alcohol. No brands, no logos, no stickers on fruit, no text on the market
// (signs, crates, awnings, the apron: icons only). Eyes are always cute cartoon eyes. SALIVA = ONLY a single round / teardrop DROOL-DROP glint
// at the mouth corner + a round water-drop icon (never streams, never strings). Faces are never cropped (whole head in close-ups); labels
// never over a mouth. Labels >= 6 % of the frame height and READABLE ON their key word ("LEMON" 65, "CUT" 90, "SOUR!" 149, "SPIT GLANDS: ON"
// 233 (+ "ON" lights 259), "NO LEMON" 406, "JUST A WORD" 439, "DID IT WORK?" 573, "TELL ME" 601): SETTLED (no scaling, no motion blur) on the
// key-word frame. Slates / labels appear only after the camera LANDS, never over a face. Watermark + captions + hook text on (Lemon.tsx).
// The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines (soft feathered pools only). A VISIBLE light source:
// THE SUN DISC at the end of the street (frame 0, C3stall, THE LOOP) + THE STRING LIGHTS after 359. No signs on poles. No full-black frames.
// Overlays exit with a swell + fade (exitK / ovOp: never a lingering speck); overshoots stay 4 % inside the frame edges.
// World units metres. ONE PLACE:
//   MARKET (0,0,0)  THE MARKET STREET (every shot): a cobbled old-town market street looking toward -z (down the street to THE LOW SUN at its
//                   far end): house fronts with shop awnings on both sides (MK_X0 / MK_X1), a painted far end (MK_END_Z: the street
//                   opening onto a hazy square + THE SUN DISC), STRING LIGHTS strung across the street overhead (LIGHT_ROWS); THE FRUIT STALL
//                   (screen-right of centre: a solid wooden counter with a tall solid back panel + a wall-mounted scalloped striped awning, crates
//                   of round fruit on its stepped top) with PAL behind it; BEAN on a fat drum stool at its tasting corner (screen-left) facing
//                   the lens; THE CRATE on a fat round barrel beside BEAN (screen-left).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF, WEF } from "./words";

export const FPS = 30;
export const TOTAL = 659;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1054400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const MARKET: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Lemon.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully), easing
 *  out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM. Every face, the lemon + the sun disc sit below HOOK_CLEAR_Y
 *  while it shows (C1hook). WATER punches on "water" 28 (HOOK_PULSE, the bounce peaks ON 28). */
export const HOOK_LINES = ["YOUR MOUTH", "IS ABOUT TO", "*WATER*"];
export const HOOK_OUT = 72, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [26];
/** the pauses (frames, [a, b)): THE BREATH "there." -> "Now" (316-359: the lemon flickers once more, everything holds, the poof ON 359);
 *  PAUSE1 "water." -> "Picture" (the glide to C1lemon), PAUSE2 "lemon." -> "Cut" (LEMON holds), PAUSE3 "open." -> "Now" (the halves part, the
 *  splash), PAUSE4 "bite." -> "Feel" (THE SOUR FACE shivers out), PAUSE5 "that?" -> "Your" (the drool glint; the cut 219), PAUSE6 "part." ->
 *  "There" (the cut 395), PAUSE7 "word." -> "Your" (the bubble's word -> the brain), PAUSE8 "real..." -> "and" (MIND-BLOWN), PAUSE9 "it." ->
 *  "Did" (the cut 553, the turn to the lens), PAUSE10 "you?" -> "Tell". CAP_OFF = captions hidden 0-60 (the hook text says it). */
export const PAUSE: [number, number] = [WEF.there, WF.now2];
export const PAUSE1: [number, number] = [41, 51];
export const PAUSE2: [number, number] = [78, 90];
export const PAUSE3: [number, number] = [110, 122];
export const PAUSE4: [number, number] = [171, 190];
export const PAUSE5: [number, number] = [207, 219];
export const PAUSE6: [number, number] = [387, 395];
export const PAUSE7: [number, number] = [451, 463];
export const PAUSE8: [number, number] = [501, 511];
export const PAUSE9: [number, number] = [547, 566];
export const PAUSE10: [number, number] = [592, 601];
export const CAP_OFF: [number, number] = [0, 60];
/** THE LOOP grid: 659 frames = 1054400 samples = 40 beats x 26360 samples EXACTLY (659 is prime: no whole-frame cycle divides it, so every
 *  periodic idle is written with cyc(f, k) on the SAMPLE-exact grid). LOOP_N = 20 whole idle cycles per loop (CYC_P = 32.95 frames: breathing,
 *  the bulbs' hum, motes, bobs); BEAT_P = CYC_P / 2 = 16.475 frames = 109.26 BPM (the sunny market groove), 40 beats per loop (frame 0 = a
 *  downbeat; beat b at sample b x 26360). Every periodic idle in a looping shot (1, 5) is cyc(f, k) (k whole, or a whole fraction of LOOP_N:
 *  1/2, 1/4, 1/5, 1/10, 1/20) or is still at 0 and 659. Never use f % CYC_P. THE SHIVER = cycSin(f, SHIVER_MULT) (120 per loop = one every 5.5
 *  frames: loop-safe). */
export const LOOP_N = 20;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);
export const SHIVER_MULT = 6;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK + THE LEMON (C1hook STILL 0-44 -> glide 44-60 -> C1lemon STILL 60-138; "golden"; HARD CUT 138) ----
  your: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: a SHARP close-up of BEAN at the golden-hour market (THE SUN DISC low at the
  mouth: 7,       //   end of the street behind him, screen-left), a big shiny LEMON RISING into frame at chest height in BOTH his mittens
  about: 18,      //   (lemonAt.rise), his eyes going WIDE at it (beanMoodAt.wide), a DROOL-DROP glint already forming at his mouth corner
  water: 28,      //   (droolAt); WATER punches 28 (HOOK_PULSE)
  // the glide 44-60 back to the medium (C1lemon): BEAN + THE LEMON big at his chest + the stall + PAL behind
  picture: 51,    // "PICTURE A LEMON.": the lemon pops a little bigger with a SHINE SWEEP (lemonAt.shine ON 65), BEAN delighted (wow); "LEMON" label
  lemon: 65,      //   (LEMON_SCR: SETTLED from 64, ON "lemon" 65, held to 84, out 84-89)
  cut: 90,        // "CUT IT OPEN.": a ROUND slicing SWOOSH arc across the lemon (cutAt.swoosh 89-95: a curved light swoosh, NO knife), the lemon
  it: 96,         //   opens into TWO HALVES (open 95-101), one in each mitten at chest height, cut faces to the lens (round pale slices with segment
  open: 99,       //   wedges: flat discs, never tubes), round juice droplets SPLASH (cutAt.splash ON 96); "CUT" label (CUT_SCR: SETTLED from 89, ON
                  //   "Cut" 90, held to 110, out 110-115)
  now: 122,       // "NOW TAKE A...": BEAN closes his eyes (eager), lifts the RIGHT half (screen-left) to just under his chin (lemonAt.lift 124-136;
  take: 128,      //   NEVER over the mouth); HARD CUT 138 ON "big," = THE BITE (implied by the cut)
  a2: 135,
  // ---- shot 2 THE SOUR FACE (HARD CUT 138; C2sour STILL 138-219; "golden") ----
  cut1: 138,
  big: 139,       // "BIG, SOUR BITE.": the close-up: the lifted half now has a round BITE-NOTCH (lemonAt.notch), BEAN's cheeks chew (closed mouth,
  sour: 149,      //   chew 138-146) -> THE SOUR FACE (sourAt: the whole face PUCKERS 144-149, FULL ON "sour" 149, held to 172: eyes squeezed shut
  bite: 160,      //   as happy arcs, cheeks sucked in, mouth a tiny CLOSED squiggle-knot, a SHIVER 149-180, round SOUR-SPARKS; the head SHRINKS
                  //   146-152 then POPS 168-172); "SOUR!" label (SOUR_SCR: SETTLED from 148, ON "sour" 149, held to 176, out 176-181)
  feel: 190,      // "FEEL THAT?": the halves down to chest (172-184); BEAN turns his eyes to the LENS (lookCamAt 184-192), a knowing look, the
  that: 197,      //   DROOL-DROP glint forms at his mouth corner (droolAt 190-200: one round drop + a glint ping 197); it works on the viewer
  // ---- shot 3 THE INSIDE BUBBLE + THE TURN (HARD CUT 219; C3inside STILL 219-270 -> glide 270-288 -> C3stall STILL 288-395; "golden" ->
  //      "dusk" 361-381) ----
  cut2: 219,
  your2: 219,     // "YOUR SPIT GLANDS JUST SWITCHED ON,": a round INSIDE BUBBLE pops open beside BEAN's cheek (pumpAt.open 219-225, screen-left): a cute
  spit: 226,      //   cartoon cross-section of the cheek with TWO round "SALIVA PUMP" blobs (wide, round, big eyes) that WAKE 226-230 and start
  glands: 233,    //   PUMPING (rate 0 -> 2 Hz on "glands" 233 -> 4 Hz on "on" 259), splashing ROUND droplets like little fountains (droplets, never
  switched: 248,  //   jets); "SPIT GLANDS: ON" (GLANDS_SCR: SETTLED from 232, ON "glands" 233; the "ON" pill LIGHTS ON "on," 259 (labelsAt.glandsOn),
  on: 259,        //   held to 266, out 266-271); BEAN side-eyes the bubble (curious); the bubble closes 268-274
  for: 273,       // "FOR A FRUIT THAT ISN'T EVEN THERE.": the glide 270-288 out to C3stall (BEAN + the halves + THE STALL + PAL + THE STRING LIGHTS
  fruit: 280,     //   over the awning + THE SUN DISC down the street): the lemon halves FLICKER to a DOTTED OUTLINE (lemonAt.flicker 292-298 /
  isnt: 292,      //   303-309: "isn't even there") and back; BEAN eyes them, suspicious
  even: 300,
  there: 306,
  // THE BREATH 316-359: everything holds; a last tiny flicker 336-340
  now2: 359,      // "NOW THE WEIRD PART.": THE LEMON GOES POOF in BEAN's hands (poofAt.k: ONE solid round light poof cloud 359-362, drifting apart
  the: 365,       //   362-378; the halves gone ON 359) AND THE STRING LIGHTS switch on (bulbOn: popping on along each string 359-365) while the sky
  weird: 369,     //   drops to a BLUE DUSK ("golden" -> "dusk" 361-381); BEAN startled (359-368), BEAN + PAL glance up at the bulbs (368-386)
  part: 376,
  // ---- shot 4 THE PHANTOM LEMON (HARD CUT 395; C4meme STILL 395-553; "dusk") ----
  cut3: 395,
  there2: 395,    // "THERE IS NO LEMON.": BEAN stares at his EMPTY OPEN palms at chest height (emptyHandsAt.stare 395-401), "NO LEMON" (NOLEMON_SCR:
  no: 406,        //   SETTLED from 405, ON "no" 406, held to 424, out 424-429); he PATS the air (pat 411-421: open palms bobbing at chest height),
  lemon2: 411,    //   PEEKS UNDER THE CRATE (under 417-433: head dips + tilts toward THE CRATE, eyes down, hands stay at chest)
  just2: 429,     // "JUST A WORD.": THE THOUGHT BUBBLE pops above BEAN's head (thoughtAt: in 431-436, SETTLED from 437) showing ONLY the word
  a4: 436,        //   "LEMON" in yellow letters; BEAN dreamy, a round DROOL-DROP forms anyway (droolAt 436-458); PAL deadpan SLOW HEAD-SHAKE
  word: 439,      //   (shakeAt 432-456); "JUST A WORD" (JUSTWORD_SCR: SETTLED from 438, ON "word" 439, held to 457, out 457-462)
  your3: 463,     // "YOUR BRAIN MADE IT REAL...": the word in the bubble swaps for THE BRAIN (thoughtAt.brain 461-468, SETTLED ON "brain" 469: a
  brain: 469,     //   round pink-orange brain blob with TINY ROUND GLASSES, a glint 470); the brain proudly PROJECTS (brainAt.beam 476-488: a trail of
  made: 479,      //   round sparkles from the bubble down to BEAN's palms) a HOLOGRAM LEMON (lemonAt.holo 479-488, FULL ON "real" 488: a glowing
  real: 488,      //   see-through lemon floating over his open palms); MIND-BLOWN 491-512 (mindblownAt: open palms BESIDE his head at shoulder
                  //   height (never touching it), round light puffs round his head)
  and: 511,       // "AND YOUR MOUTH BELIEVED IT.": one round DROOL-DROP glint ON "mouth" 522 (droolAt 516-546), BEAN embarrassed (blush, a sheepish
  mouth2: 522,    //   side-glance, a wobbly closed smile; 522-548); PAL smirks; the hologram + the bubble out 541-548
  believed: 530,
  it3: 541,
  // ---- shot 5 THE QUESTION + THE LOOP (HARD CUT 553; C5ask STILL 553-634 -> THE LOOP glide 634-652 -> C1hook STILL 652-659; "dusk" ->
  //      "golden" 634-652) ----
  cut4: 553,
  did: 566,       // "DID IT WORK ON YOU?": BEAN turns to the LENS (lookCamAt 553-562), a cheeky grin; THE COMMENT BUBBLE (BUBBLE_SCR, bubbleAt: pops
  work: 573,      //   in 567-572, SETTLED ON "work" 573, held to 628, out 628-633): "DID IT WORK?" + a DRAWN lemon icon (never an emoji font)
  you: 584,
  tell: 601,      // "TELL ME BELOW.": "TELL ME" + the round CHEVRON (TELL_SCR, arrowAt: SETTLED ON "Tell" 601 (from 598), bouncing DOWN from 603, held
  me: 608,        //   to 628, out 628-633); BEAN SWALLOWS with a grin (gulpAt 613-624: a happy squash of the head, eyes closed happy, a round "gulp"
  below: 612,     //   ring pop beside his collar: no bump, no knob)
  loop: 632,      // THE LOOP: the string lights switch OFF 632-638, gold floods back ("dusk" -> "golden" 634-652); the lemon POPS back into BEAN's
                  //   hands 636-642 (poofAt.back: a round sparkle pop, a whole lemon at chest); the camera glides 634-652 back to C1hook; BEAN's eyes
                  //   go to the lemon + WIDE 646-656, the lemon starts RISING 645 (lemonAt.rise, loop-wrapped), the drool glint forms 640+ = frame 0
  end: 659,
} as const;

export type Look = "golden" | "dusk";
export type Place = "market";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 138, look: "golden", place: "market", light: "golden" },   // THE HOOK + THE LEMON (LEMON, CUT)
  { id: 2, a: 138, b: 219, look: "golden", place: "market", light: "golden" }, // THE SOUR FACE (SOUR!) + "Feel that?"
  { id: 3, a: 219, b: 395, look: "golden", place: "market", light: "golden" }, // THE INSIDE BUBBLE (SPIT GLANDS: ON) + the flicker + THE TURN (dusk 361-381)
  { id: 4, a: 395, b: 553, look: "dusk", place: "market", light: "golden" },   // THE PHANTOM LEMON (the meme): NO LEMON, JUST A WORD, the brain hologram
  { id: 5, a: 553, b: 659, look: "dusk", place: "market", light: "golden" },   // DID IT WORK? + TELL ME + THE LOOP (golden 634-652)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "dusk", 361, 372, "market"],    // "Now the weird part": THE POOF + the string lights on -> blue dusk
  ["dusk", "golden", 634, 652, "market"],    // THE LOOP: the string lights off, warm gold floods back = frame 0
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 5 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1, 5: 1 };
export const CUTS = [138, 219, 395, 553];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Lemon.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- story state helpers ----------------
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
export const k1 = (f: number, K: number[][]) => keys(f, K)[0];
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
/** a damped impact envelope: a at frame f0, decaying with `decay` frames; 0 before it */
export const wob = (f: number, f0: number, a = 1, decay = 5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / decay));
/** a damped SPRING (boing): 0 before f0, then overshoots + settles to 1 (k = the bounce frequency per frame, d = the decay in frames) */
export const spring = (f: number, f0: number, k = 0.55, d = 5) => (f < f0 ? 0 : 1 - Math.exp(-(f - f0) / d) * Math.cos((f - f0) * k));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** loop frame mapped to (-TOTAL/2, TOTAL/2]: frames near the END of the loop read as small NEGATIVE frames (THE LOOP's run-up into frame 0) */
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 32.95 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 40 per loop: loop-safe) + the
 *  beat index 0..39 */
export const beatPh = (f: number) => cyc(f, 2);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 2) / TOTAL);
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popScale = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a SLAM that is SETTLED before its key word (no scaling / motion ON the key-word frame): it lands FROM 1.35 at f0 - 7 to 0.96 at f0 - 5,
 *  a tiny squash, and holds exactly 1 from f0 - 1 (0 before f0 - 7) */
export const slamAt = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 (the WHOLE thing scales uniformly about its grip) */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
/** an overlay EXIT: 1 at f0 -> a tiny 1.08 swell -> 0.5 at f1, then 0 (the overlays fade with ovOp: never a lingering speck) */
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : keys(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]])[0]);
/** an overlay's opacity from its scale k: fully opaque from 0.95, gone at 0.5 (the exit fades out while it shrinks only to half) */
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label / card: settled exactly 1 from `key` - 1 (settleAt), held to `hold`, shrinking away over `out` frames; 0 outside */
export const labelAt = (f: number, key: number, hold: number, out = 5) => (f < key - 6 || f >= hold + out ? 0 : f < hold ? settleAt(f, key) : exitK(f, hold, hold + out));
/** a label that may only START popping at f0 (after a camera move lands): SETTLED exactly 1 from key - 1, out like labelAt */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? keys(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]])[0] : exitK(f, hold, hold + out));

// ---------------- the BODY CONTRACT (the shared limb / hand kits read these; ONE design, fixed lengths) ----------------
/** BEAN's (and PAL's) proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (the seated mitten arms of cast_lm_bean:
 *  one sleeve, one skin tone, one ink weight). */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (the limb kit's span) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
/** the finger-level hand kit's sizes (unused by the seated mittens; read by the shared kits: NEVER a point) */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** (the head kit) the peek-window size of the shared ruler kit */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to MARKET) ----------------
export const GROUND_Y = 0;
/** THE MARKET STREET (local to MARKET; every shot). Looking toward -z (down the street; the lens at +z). An OUTDOOR street closed by its
 *  house rows: cobbles (GROUND_Y) between the house fronts at MK_X0 / MK_X1 (both sides, from MK_FRONT_Z behind every camera down to the far
 *  end), the street's FAR END at MK_END_Z: it opens onto a hazy little square with THE LOW SUN DISC (sunDiscPt: on the bearing MK_SUN_BEARING /
 *  MK_SUN_EL as seen from BEAN; never hidden by a house, always below the string lights).
 *  THE STRING LIGHTS (LIGHT_ROWS: [a, b, sag] per string, a + b = its two wall anchors on the house fronts, the bulbs (BULB_N per string,
 *  radius BULB_R) hang along the sagging catenary on a FINE ink garland; the FRONT string runs along THE STALL's awning edge (STALL_LIGHTS) = the
 *  cause in frame at 359): cream glass off -> warm glowing bulbs on (bulbOn(t, u): u 0..1 along the string = the switch-on pop order).
 *  THE FRUIT STALL (STALL_C = the counter FRONT's centre on the cobbles, STALL_W wide x STALL_H high x STALL_D deep): a solid wooden market
 *  counter (crates of ROUND fruit on a stepped top: oranges, red apples, plums, limes, grape-clusters as round balls; a basket of LEMONS),
 *  a tall SOLID back panel (STALL_BACK_H) behind PAL with a wall-mounted scalloped striped AWNING (AWNING_Y high, AWNING_D deep toward the lens):
 *  NO poles, no sticks, no signs, no text. PAL stands behind it at PAL_SEAT (his "seat" point = the hidden hip line behind the counter: the
 *  seated kit drawn standing; everything below his chest is behind the counter).
 *  BEAN sits on a FAT round DRUM STOOL (seat top SEAT_Y, radius STOOL_R) at BEAN_SEAT (the stall's tasting corner, screen-left), facing the
 *  lens. THE CRATE (CRATE_C = its bottom centre, CRATE_W x CRATE_H x CRATE_D: a wooden crate of oranges) sits on a FAT round BARREL (radius
 *  BARREL_R, top = CRATE_C[1]) beside BEAN (screen-left): he peeks under it at 417-433.
 *  THE INSIDE BUBBLE (shot 3; fx): a round 3D bubble card at INSIDE_C (radius INSIDE_R) beside BEAN's cheek (screen-left, above his shoulder)
 *  with a little tail of 2 round dots toward his cheek. */
export const MK_X0 = -3.3, MK_X1 = 3.3, MK_END_Z = -32, MK_FRONT_Z = 8.0;
/** THE SUN (WORLD bearings, deg; 270 = from -z = down the street): the golden key (low + warm, long shadows toward the lens) + THE DUSK key
 *  (the warm bulbs overhead + a cool blue sky fill) */
export const MK_SUN_BEARING = 267, MK_SUN_EL = 6;
export const MK_DUSK_BEARING = 262, MK_DUSK_EL = 55;
export const STALL_C: V3 = [0.75, GROUND_Y, -0.7], STALL_W = 1.8, STALL_H = 0.95, STALL_D = 0.62, STALL_BACK_H = 2.3;
export const AWNING_Y = 2.05, AWNING_D = 0.75;
export const SEAT_Y = 0.5, STOOL_R = 0.22;
export const BEAN_SEAT: V3 = [-0.35, SEAT_Y, 0.05];
/** PAL's hidden hip line behind the counter (standing: his head centre at PAL_SEAT[1] + SIT_HEAD_DY ~ 1.58) */
export const PAL_SEAT: V3 = [0.85, 0.73, -1.15];
export const CRATE_C: V3 = [-0.84, 0.5, -0.36], CRATE_W = 0.5, CRATE_H = 0.28, CRATE_D = 0.36, BARREL_R = 0.24;
export const INSIDE_C: V3 = [-0.88, 1.5, 0.2], INSIDE_R = 0.26;
/** the string lights: [a, b, sag] (local to MARKET; sag = the catenary's dip at mid-span, m). The FIRST row is STALL_LIGHTS (along the awning
 *  edge, in frame in C3stall / C4meme); the rest cross the street overhead, receding toward the sun. */
export const LIGHT_ROWS: [V3, V3, number][] = [
  [[-0.18, 1.96, -0.54], [1.68, 1.96, -0.54], 0.06],
  [[MK_X0, 3.1, 1.6], [MK_X1, 3.2, 1.2], 0.42],
  [[MK_X0, 3.15, -2.4], [MK_X1, 3.05, -2.9], 0.4],
  [[MK_X0, 3.2, -6.5], [MK_X1, 3.1, -7.0], 0.38],
  [[MK_X0, 3.2, -11], [MK_X1, 3.2, -11.5], 0.36],
  [[MK_X0, 3.3, -16], [MK_X1, 3.2, -16.5], 0.34],
];
export const STALL_LIGHTS = 0;
export const BULB_N = 14, BULB_R = 0.055;
/** a seated character's head centre above its seat point (the seated kit: hip 0.56 + head 0.74) */
export const SIT_HEAD_DY = 0.85;
/** THE LEMON (cast draws it in BEAN's mittens; fx reads lemonAt3): a big round-oval cartoon lemon, LEMON_R (the half-width, m) x LEMON_RY (the
 *  half-height), bright yellow, an ink outline, a little leaf; cut open = two halves, each showing a round pale SLICE disc with segment wedges. */
export const LEMON_R = 0.1, LEMON_RY = 0.085;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "LEMON" (below the lemon in
 *  C1lemon: the hook band is still up at the top), "CUT" (top), "SOUR!" (above his head in C2sour), "SPIT GLANDS: ON" (top, above the inside
 *  bubble), "NO LEMON" (top), "JUST A WORD" (bottom: THE THOUGHT BUBBLE is up top), THE THOUGHT BUBBLE (THOUGHT_SCR: centre x, y, radius as a
 *  fraction of the frame WIDTH; above BEAN's head, its tail dots toward his head), THE COMMENT BUBBLE (BUBBLE_SCR: centre + text cap), "TELL
 *  ME" + the chevron (TELL_SCR). All clear of faces, the hook band 0-72 (.125-.36) and the watermark corner (x < .39, y .066-.125). */
export const LEMON_SCR: [number, number, number] = [0.5, 0.8, 0.08];
export const CUT_SCR: [number, number, number] = [0.5, 0.2, 0.08];
export const SOUR_SCR: [number, number, number] = [0.5, 0.18, 0.09];
export const GLANDS_SCR: [number, number, number] = [0.5, 0.19, 0.062];
export const NOLEMON_SCR: [number, number, number] = [0.5, 0.19, 0.08];
export const JUSTWORD_SCR: [number, number, number] = [0.5, 0.8, 0.07];
export const THOUGHT_SCR: [number, number, number] = [0.42, 0.24, 0.17];
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.22, 0.075];
export const TELL_SCR: [number, number, number] = [0.5, 0.8, 0.065];

// ---------------- anchors (world) ----------------
const Mk = (x: number, y: number, z: number): V3 => at(MARKET, x, y, z);
export type Sitter = "bean" | "pal";
export type Who = Sitter;
/** a character's seat point (world: the hip line's x on the stool top (BEAN) / the hidden hip line behind the counter (PAL), its card plane z) */
export const seatAt = (who: Sitter, _id: number): V3 => { const p = who === "bean" ? BEAN_SEAT : PAL_SEAT; return Mk(p[0], p[1], p[2]); };
/** a character's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const headRestPt = (who: Sitter, id: number): V3 => { const s = seatAt(who, id); return [s[0], s[1] + SIT_HEAD_DY, s[2] + 0.04]; };
/** BEAN's head centre at rest (world) */
export const beanHeadPt = (): V3 => headRestPt("bean", 1);
/** BEAN's lemon rest point (world: in front of his chest, the HANDS layer's depth; cast lemonAt3 is the drawn one) */
export const lemonRestPt = (): V3 => Mk(BEAN_SEAT[0], BEAN_SEAT[1] + 0.47, BEAN_SEAT[2] + 0.42);
export const stallPt = (): V3 => Mk(STALL_C[0], STALL_H, STALL_C[2] - STALL_D / 2);
export const cratePt = (): V3 => Mk(...CRATE_C);
export const insidePt = (): V3 => Mk(...INSIDE_C);
/** a point on string light row i at u (0..1 along it; the catenary dips `sag` at mid-span) */
export const bulbPt = (i: number, u: number): V3 => {
  const [a, b, sag] = LIGHT_ROWS[i];
  return Mk(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u);
};
/** THE SUN DISC (world): on MK_SUN_BEARING / MK_SUN_EL as seen from BEAN's head, on the far end plane MK_END_Z */
export const sunDiscPt = (): V3 => {
  const h = beanHeadPt(), b = (MK_SUN_BEARING * Math.PI) / 180, dz = MARKET[2] + MK_END_Z - h[2], s = dz / Math.sin(b);
  return [h[0] + Math.cos(b) * s, h[1] + Math.abs(s) * Math.tan((MK_SUN_EL * Math.PI) / 180), MARKET[2] + MK_END_Z];
};
/** who is IN a shot (drawn; the faces-guard of the overlays): both, every shot (one street) */
export const inShot = (_id: number): Who[] => ["bean", "pal"];

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in THE SOUR FACE / the wide / the stare / mind-blown (cast skips them there),
 *  never near 0 / 659) */
export const BLINKS = [82, 116, 212, 244, 282, 330, 352, 427, 458, 560, 594];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (offset from BEAN's; none during the deadpan head-shake 432-456: the unblinking deadpan is the gag) */
export const PAL_BLINKS = [74, 104, 200, 300, 344, 390, 418, 470, 506, 590, 620];
export const palBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PAL_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };

export type LemonMode = "held" | "cut" | "bitten" | "gone" | "hologram";
/** THE LEMON (cast draws it in BEAN's mittens at CHEST height; fx reads lemonAt3; props never draws it). mode: "held" (one WHOLE lemon in BOTH
 *  mittens: shot 1 to 95, back from THE LOOP's pop 636), "cut" (TWO HALVES, one per mitten, cut faces (round pale slices with segment wedges)
 *  to the lens: 95-138), "bitten" (the same halves, the RIGHT (screen-left) one with a round BITE-NOTCH: 138-359), "gone" (nothing: 359-479 +
 *  549-636; the poof hides the switch at 359), "hologram" (a glowing see-through WHOLE lemon floating over his open palms: 479-549).
 *  show (0..1 a pop scale: 1 while held; the loop pop-back 636-642 springs it in), rise (0 = mid-chest .. 1 = upper chest just under the chin:
 *  THE HOOK's rising lemon, loop-wrapped: 0 at -14 (= 645), 0.3 ON frame 0, 1 by 22), shine (0..1 a shine SWEEP across the peel 58-70, ON
 *  "lemon" 65), open (0 whole .. 1 the halves parted 95-101), lift (0..1 the RIGHT half raised to just under the chin for the bite 124-136,
 *  held through the chew, down 172-184: NEVER over the mouth), notch (1 = the bite-notch shows: from the cut 138), flicker (0..1 the PHANTOM
 *  look: the halves become a DOTTED OUTLINE: 292-298 -> 298-302 back, 303-309 -> 312-318 back, a tiny one 336-340), holo (0..1 the hologram
 *  479-488 in, FULL ON "real" 488, held to 541, out 541-549). */
export const lemonAt = (t: number) => {
  const f = t * FPS, w = wrapF(f);
  const mode: LemonMode = f < 95 ? "held" : f < 138 ? "cut" : f < 359 ? "bitten" : f < 479 ? "gone" : f < 549 ? "hologram" : f < 636 ? "gone" : "held";
  const show = f < 359 ? 1 : f >= 636 ? Math.min(1.12, spring(f, 636, 0.5, 4)) : 0;
  const rise = f < 120 || f >= 636 ? k1(w, [[-14, 0], [0, 0.3], [22, 1]]) : 1;
  const open = f < 138 ? k1(f, [[95, 0], [101, 1]]) : f < 359 ? 1 : 0;
  const lift = f < 219 ? k1(f, [[124, 0], [136, 1], [172, 1], [184, 0]]) : 0;
  const flicker = f >= 219 && f < 359 ? Math.max(k1(f, [[292, 0], [295, 1], [298, 1], [302, 0]]), k1(f, [[303, 0], [306, 1], [312, 1], [318, 0]]), 0.6 * k1(f, [[336, 0], [338, 1], [340, 0]])) : 0;
  const holo = f >= 395 && f < 553 ? k1(f, [[479, 0], [487, 1], [541, 1], [549, 0]]) : 0;
  return { mode, show, rise, shine: f < 138 ? k1(f, [[58, 0], [70, 1]]) * (f < 70 ? 1 : 0) : 0, open, lift, notch: f >= 138 && f < 359 ? 1 : 0, flicker, holo };
};
/** THE CUT (fx: a ROUND slicing SWOOSH arc of light across the lemon (NO knife, no blade) + round juice DROPLETS splashing out; cast opens the
 *  halves = lemonAt.open): swoosh (0..1 the arc's sweep progress 89-95, then gone by 98), splash (envelope ON 96: 5-7 round droplets) */
export const cutAt = (t: number) => { const f = t * FPS; return { swoosh: f >= 89 && f < 99 ? k1(f, [[89, 0], [95, 1]]) * (f < 95 ? 1 : 1 - k1(f, [[95, 0], [98, 1]])) : 0, splash: f >= 96 && f < 125 ? wob(f, 96, 1, 7) : 0 }; };
/** THE SOUR FACE (cast; the comedy core; shot 2): chew (0..1 the cheeks bulge + chew with a CLOSED mouth 138-146), k (0..1 THE PUCKER: in
 *  144-149, FULL ON "sour" 149, held to 172, out 172-184, a residual 0.15 to 200: eyes squeezed shut as happy arcs, cheeks sucked in, mouth a tiny
 *  CLOSED squiggle-knot, brows scrunched), shiver (0..1 the shiver amplitude 149-180; the jiggle = cycSin(f, SHIVER_MULT): loop-safe), sparks (0..1
 *  round sour-SPARKS popping round his head 149-176: fx), headSc (the head scale: shrinks to 0.88 146-152, held, POPS to 1.07 168-171, settles 1
 *  by 176) */
export const sourAt = (t: number) => {
  const f = t * FPS;
  if (f < 138 || f >= 219) return { chew: 0, k: 0, shiver: 0, jit: 0, sparks: 0, headSc: 1 };
  return { chew: k1(f, [[138, 0.7], [139, 1], [144, 1], [147, 0]]), k: k1(f, [[144, 0], [149, 1], [172, 1], [184, 0.15], [200, 0]]), shiver: k1(f, [[148, 0], [150, 1], [172, 1], [180, 0]]),
    jit: cycSin(f, SHIVER_MULT), sparks: k1(f, [[148, 0], [151, 1], [170, 1], [176, 0]]), headSc: k1(f, [[146, 1], [152, 0.88], [167, 0.88], [170, 1.07], [176, 1]]) };
};
/** THE DROOL (cast: ONE round / teardrop DROOL-DROP glint at BEAN's mouth corner (screen-right): never a stream, never a string): k (0..1 the drop
 *  forming / shown: frame 0 (loop-wrapped: forming from 640, 0.6 ON frame 0, gone by 44), "Feel that?" 190-215, the word bubble 436-458, "mouth
 *  believed it" 516-546), glint (envelope: a tiny sparkle ping ON 197 / 439 / 522 + one at THE LOOP 652) */
export const droolAt = (t: number) => {
  const f = t * FPS, w = wrapF(f);
  const k = Math.max(k1(w, [[-19, 0], [-4, 0.6], [24, 0.6], [44, 0]]), f >= 138 && f < 219 ? k1(f, [[190, 0], [196, 1], [210, 1], [216, 0]]) : 0,
    f >= 395 && f < 553 ? Math.max(k1(f, [[434, 0], [439, 1], [452, 1], [458, 0]]), k1(f, [[516, 0], [521, 1], [541, 1], [546, 0]])) : 0);
  return { k, glint: Math.max(wob(f, 197, 1, 4), wob(f, 439, 1, 4), wob(f, 522, 1, 4), wob(f, 652, 1, 4)) };
};
/** THE SALIVA PUMPS (fx: inside THE INSIDE BUBBLE, shot 3): open (0..1 the bubble pops open 219-225 (a springy overshoot), closes 268-274),
 *  wake (0..1 the two pumps open their big eyes 226-230), rate (pumps / s: 0 -> 2 ON "glands" 233 -> 4 ON "on" 259), ph (0..1 the pump phase,
 *  integrated from rate: 0 = squashed (a droplet launches), 0.5 = stretched tall-but-round), splash (0..1 the droplet fountains: round droplets,
 *  never jets), on (envelope ON 259: the switch-on burst) */
const PUMP_RATE: number[][] = [[226, 0], [233, 2], [250, 2.6], [259, 4], [274, 4]];
export const pumpAt = (t: number) => {
  const f = t * FPS;
  if (f < 219 || f >= 280) return { open: 0, wake: 0, rate: 0, ph: 0, splash: 0, on: 0 };
  let ph = 0;
  for (let g = 226; g < f; g += 1) ph += k1(Math.min(g + 0.5, f), PUMP_RATE) * Math.min(1, f - g) / FPS;
  ph -= Math.floor(ph);
  return { open: f < 268 ? k1(f, [[219, 0], [223, 1.1], [225, 1]]) : 1 - k1(f, [[268, 0], [274, 1]]), wake: k1(f, [[226, 0], [230, 1]]), rate: k1(f, PUMP_RATE), ph,
    splash: k1(f, [[232, 0], [236, 0.6], [257, 0.6], [260, 1]]), on: wob(f, 259, 1, 6) };
};
/** THE POOF (fx): k (0..1 THE POOF at 359: ONE solid round light poof cloud blooms over BEAN's hands 359-362 (hiding the lemon's switch to
 *  "gone"), drifts apart into round puffs 362-378), back (0..1 THE LOOP's pop-back 636-646: a round sparkle pop as the whole lemon springs back) */
export const poofAt = (t: number) => { const f = t * FPS; return { k: f >= 357 && f < 395 ? k1(f, [[358, 0], [361, 1], [366, 1], [378, 0]]) : 0, back: f >= 553 ? k1(f, [[635, 0], [638, 1], [646, 0]]) : 0 }; };
/** THE STRING LIGHTS (sets the bulbs; lightfx their glow + warm pools): k (0..1 overall: on 359-365, off 632-638), hum (a loop-safe slow
 *  breathing of the glow). bulbOn(t, u) = one bulb at u (0..1 along its string): pops ON at 359 + 6u (a quick 2-frame pop), OFF at 632 + 6(1 - u) */
export const bulbOn = (t: number, u: number, row = 0) => {
  // (QA B7) THE TURN reads bulb by bulb: THE STALL row (0) ripples on first, 359-367, each bulb POPPING (a bright 1.6 flash -> 1); the street
  // rows follow 362-372, nearest first
  const f = t * FPS, a = row === 0 ? 359 + 8 * clamp01(u) : 362 + 1.6 * row + 6 * clamp01(u), b = 632 + 6 * (1 - clamp01(u));
  return f < a ? 0 : f < b ? k1(f, [[a, 0], [a + 1, 1.6], [a + 4, 1]]) : 1 - k1(f, [[b, 0], [b + 2, 1]]);
};
export const lightsAt = (t: number) => { const f = t * FPS; const k = f < 359 ? 0 : f < 632 ? k1(f, [[359, 0], [365, 1]]) : 1 - k1(f, [[632, 0], [638, 1]]); return { k, hum: cycSin(f, 1 / 20) }; };
/** DUSK (0 golden .. 1 dusk; = the LOOK_RAMPS 361-381 / 634-652): the sky + the far street turn blue (sets), lightfx + looks follow */
export const dusk = (t: number) => { const f = t * FPS; return f < 361 ? 0 : f < 634 ? k1(f, [[361, 0], [372, 1]]) : 1 - k1(f, [[634, 0], [652, 1]]); };
/** THE EMPTY HANDS (cast; shot 4): stare (0..1 BEAN stares down at his EMPTY OPEN four-lobe palms at chest height: 395-401 in, held to 409, out
 *  409-413 into the pat), pat (0..1 he PATS THE AIR in front of his chest 411-421: open palms bobbing (cycSin(f, 4)) at chest height, never below),
 *  under (0..1 he PEEKS UNDER THE CRATE: 417-423 in, held to 427, back up 427-433: head dips + tilts toward THE CRATE (screen-left), eyes down;
 *  the hands stay at chest height) */
export const emptyHandsAt = (t: number) => {
  const f = t * FPS;
  if (f < 395 || f >= 553) return { stare: 0, pat: 0, under: 0 };
  return { stare: k1(f, [[395, 0], [401, 1], [409, 1], [413, 0]]), pat: k1(f, [[409, 0], [413, 1], [419, 1], [423, 0]]), under: k1(f, [[417, 0], [423, 1], [427, 1], [433, 0]]) };
};
/** THE THOUGHT BUBBLE (ov_thought, THOUGHT_SCR; shot 4): k (0..1: pops in 431-436, SETTLED from 437 (ON "word" 439), held to 541, out 541-547),
 *  word (0..1 the WORD "LEMON" in yellow letters: 1 until 459, swapped out 459-463), brain (0..1 THE BRAIN swaps in 461-468, SETTLED ON "brain"
 *  469) */
export const thoughtAt = (t: number) => {
  const f = t * FPS;
  if (f < 395 || f >= 553) return { k: 0, word: 0, brain: 0 };
  return { k: f < 541 ? keys(f, [[431, 0], [435, 1.1], [437, 1]])[0] : exitK(f, 541, 547), word: 1 - k1(f, [[459, 0], [463, 1]]), brain: k1(f, [[461, 0], [466, 1.1], [468, 1]]) };
};
/** THE BRAIN (ov_thought: inside the thought bubble; a round pink-orange brain blob with TINY ROUND GLASSES, proud): k (= thoughtAt.brain),
 *  glint (envelope ON 470: a glasses glint), proud (0..1 476-541: chin up, eyes closed happy), beam (0..1 the PROJECTION: a trail of ROUND
 *  sparkles from the bubble down to the hologram lemon over BEAN's palms: 476-488 in, held to 541, out 541-546: never a hard light shaft),
 *  holo (= lemonAt.holo) */
export const brainAt = (t: number) => {
  const f = t * FPS, T = thoughtAt(t);
  return { k: T.brain, glint: f >= 395 && f < 553 ? wob(f, 470, 1, 5) : 0, proud: f >= 395 && f < 553 ? k1(f, [[474, 0], [480, 1], [538, 1], [544, 0]]) : 0,
    beam: f >= 395 && f < 553 ? k1(f, [[476, 0], [488, 1], [541, 1], [546, 0]]) : 0, holo: lemonAt(t).holo };
};
/** PAL's DEADPAN HEAD-SHAKE (cast; shot 4): k (0..1 432-436 in, held to 452, out 452-456), ang (the head's yaw-tilt in rad: two SLOW shakes,
 *  +-0.12) */
export const shakeAt = (t: number) => {
  const f = t * FPS;
  if (f < 432 || f >= 456) return { k: 0, ang: 0 };
  const k = k1(f, [[432, 0], [436, 1], [452, 1], [456, 0]]);
  return { k, ang: 0.12 * k * Math.sin(((f - 432) / 24) * 2 * Math.PI * 2) };
};
/** MIND-BLOWN (cast the pose, fx the puffs; shot 4): k (0..1 BEAN's OPEN palms go BESIDE his head at SHOULDER height (outside the cheeks, never
 *  touching the head, short bent sleeves): 489-495 in, held to 508, out 508-514), puffs (0..1 round light puffs popping out round his head
 *  491-512) */
export const mindblownAt = (t: number) => {
  const f = t * FPS;
  if (f < 489 || f >= 520) return { k: 0, puffs: 0 };
  return { k: k1(f, [[489, 0], [495, 1], [508, 1], [514, 0]]), puffs: k1(f, [[491, 0], [495, 1], [506, 1], [512, 0]]) };
};
/** THE GULP (cast; shot 5): 0..1 BEAN SWALLOWS with a grin (613-618 in, held to 620, out 620-626: a happy squash of the head, eyes closed happy,
 *  a closed grin); ring (envelope ON 616: a round "gulp" ring pop beside his collar (fx): no bump, no knob) */
export const gulpAt = (t: number) => { const f = t * FPS; return f >= 553 ? { k: k1(f, [[613, 0], [618, 1], [620, 1], [626, 0]]), ring: wob(f, 616, 1, 5) } : { k: 0, ring: 0 }; };
/** LOOK INTO THE LENS (cast): 0..1 "Feel that?" 184-192 -> held to 214, back 214-219; THE QUESTION 553-562 -> held to 636, back to the lemon
 *  636-646 */
export const lookCamAt = (t: number) => { const f = t * FPS; return f >= 138 && f < 219 ? k1(f, [[184, 0], [192, 1], [214, 1], [219, 0]]) : f >= 553 ? k1(f, [[553, 0], [562, 1], [636, 1], [646, 0]]) : 0; };
/** THE COMMENT BUBBLE (ov_bubble BUBBLE_SCR; shot 5): 0..1: pops in 567-572 (a springy TikTok pop), SETTLED ON "work" 573, held to 628, out
 *  628-633. "DID IT WORK?" + a DRAWN lemon icon (never an emoji font) */
export const bubbleAt = (t: number) => { const f = t * FPS; return f >= 553 ? labelFrom(f, 566, 573, 628) : 0; };
/** THE CHEVRON (ov_bubble TELL_SCR; shot 5): k (0..1: SETTLED ON "Tell" 601 (from 600), held to 628, out 628-633), bob (0..1 a bouncing DOWN
 *  hop from 603: |sin| at ~2.2 Hz; 0 ON 601 so the key word reads settled) */
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= 553 ? labelFrom(f, 596, 601, 628) : 0, bob: f > 603 && f < 633 ? Math.abs(Math.sin(((f - 603) / 13.6) * Math.PI)) : 0 }; };
/** BEAN's face moods per line (cast; one feeling per line): wide (0..1 frame 0's eyes going WIDE at the rising lemon: 1 at frame 0 (loop-wrapped:
 *  in 646-656), held to 40, gone by 52), wow (0..1 delighted at THE LEMON 52-88 + the halves 99-118), eager (0..1 eyes shut, a hopeful smile:
 *  124-136), chew (= sourAt.chew), sour (= sourAt.k), feel (0..1 the knowing "Feel that?" look into the lens with a sly closed smile 186-216),
 *  curious (0..1 side-eyeing the inside bubble 225-268), sus (0..1 narrowed eyes at the flickering halves 290-320), startled (0..1 the POOF 359-
 *  368), lookUp (0..1 up at the bulbs 368-386), stare (= emptyHandsAt.stare: baffled down at his palms), pat (= emptyHandsAt.pat), under (=
 *  emptyHandsAt.under), dreamy (0..1 thinking LEMON, the drool 436-460), amazed (0..1 at the hologram 476-490), mindblown (= mindblownAt.k),
 *  embarrassed (0..1 blush, a sheepish side-glance, a wobbly closed smile 520-548), lookCam (= lookCamAt), grin (0..1 the cheeky grin into the
 *  lens 556-636), gulp (= gulpAt.k) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, w = wrapF(f);
  const E = emptyHandsAt(t), S = sourAt(t);
  return {
    wide: id === 1 || id === 5 ? k1(w, [[-13, 0], [-3, 1], [40, 1], [52, 0]]) : 0,
    wow: id === 1 ? Math.max(k1(f, [[50, 0], [56, 1], [84, 1], [90, 0]]), k1(f, [[99, 0], [104, 1], [116, 1], [122, 0]])) : 0,
    eager: id === 1 ? k1(f, [[122, 0], [127, 1], [138, 1]]) : 0,
    chew: S.chew, sour: S.k,
    feel: id === 2 ? k1(f, [[184, 0], [192, 1], [212, 1], [218, 0]]) : 0,
    curious: id === 3 ? k1(f, [[225, 0], [230, 1], [264, 1], [270, 0]]) : 0,
    sus: id === 3 ? k1(f, [[288, 0], [293, 1], [318, 1], [326, 0]]) : 0,
    startled: id === 3 ? k1(f, [[359, 0], [361, 1], [366, 1], [370, 0]]) : 0,
    lookUp: id === 3 ? k1(f, [[368, 0], [373, 1], [386, 1], [394, 0]]) : 0,
    stare: E.stare, pat: E.pat, under: E.under,
    dreamy: id === 4 ? k1(f, [[434, 0], [439, 1], [456, 1], [462, 0]]) : 0,
    amazed: id === 4 ? k1(f, [[474, 0], [479, 1], [486, 1], [490, 0]]) : 0,
    mindblown: mindblownAt(t).k,
    embarrassed: id === 4 ? k1(f, [[518, 0], [523, 1], [543, 1], [549, 0]]) : 0,
    lookCam: lookCamAt(t),
    grin: id === 5 ? k1(f, [[556, 0], [562, 1], [630, 1], [638, 0]]) : 0,
    gulp: gulpAt(t).k,
  };
};
/** PAL's face moods (cast; the vendor behind THE STALL): watch (0..1 a friendly look at BEAN: default), lookUp (at the bulbs 370-386, 2 frames
 *  after BEAN), deadpan (= shakeAt.k: half-lidded eyes, a flat mouth, the slow head-shake), smirk (0..1 a small amused closed smile at BEAN's
 *  drool 522-548). His mittens rest on the counter top / a crate rim at chest height (never below the counter top). */
export const palMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, D = shakeAt(t).k;
  return { watch: 1 - D, lookUp: id === 3 ? k1(f, [[370, 0], [375, 1], [386, 1], [394, 0]]) : 0, deadpan: D, smirk: id === 4 ? k1(f, [[520, 0], [526, 1], [544, 1], [550, 0]]) : 0 };
};
/** THE OVERLAY LABELS (ov_labels.tsx; global frame): lemon ("LEMON" LEMON_SCR: SETTLED from 64, ON 65, held to 84), cut ("CUT" CUT_SCR: from 89,
 *  ON "Cut" 90, held to 110), sour ("SOUR!" SOUR_SCR: from 148, ON "sour" 149, held to 176), glands ("SPIT GLANDS: ON" GLANDS_SCR: from 232, ON
 *  "glands" 233, held to 266) + glandsOn (0..1 the "ON" pill LIGHTS (dim -> bright green + a flash) ON "on," 259), noLemon ("NO LEMON" NOLEMON_SCR:
 *  from 405, ON "no" 406, held to 424), justWord ("JUST A WORD" JUSTWORD_SCR: from 438, ON "word" 439, held to 457). (THE THOUGHT BUBBLE =
 *  thoughtAt / brainAt, THE COMMENT BUBBLE = bubbleAt, THE CHEVRON = arrowAt.) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return {
    lemon: f < 138 ? labelFrom(f, 60, 65, 84) : 0, cut: f < 138 ? labelAt(f, 90, 110) : 0, sour: f >= 138 && f < 219 ? labelFrom(f, 141, 149, 176) : 0,
    glands: f >= 219 && f < 395 ? labelAt(f, 233, 266) : 0, glandsOn: f >= 219 && f < 395 ? k1(f, [[257, 0], [259, 1]]) : 0,
    noLemon: f >= 395 && f < 553 ? labelFrom(f, 399, 406, 424) : 0, justWord: f >= 395 && f < 553 ? labelAt(f, 439, 457) : 0,
  };
};

// ---------------- palettes ----------------
/** cute-eye kit colours (cast_dm_eye / fx_port) */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
/** the limb + head kits' colours (cast_rl_* read these names) */
export const RL_PAL = {
  tape: "#ffd23a", tapeHi: "#fff0a0", tapeCase: "#e0403a", tapeCaseDk: "#a8202a", tick: "#241726", sock: "#f8f4ec", sockStripe: "#e0403a",
  heart: "#e8303a", heartHi: "#ff7a7a", heartDk: "#a8182a", chestGlow: "#ff5a4a", brass: "#d8a83a", brassDk: "#8a6a2a", room: "#f08a8a", roomDk: "#b84a5a",
  rib: "#fff0e0", follow: "#ff4a6a", followText: "#ffffff",
};
/** the head / prop kits' colours (cast_tn_* read these names) */
export const TN_PAL = {
  nose: "#e8303a", noseDk: "#a8182a", clown: "#ff2a3a", clownHi: "#ffd0d0", elastic: "#1a1424", brass: "#d8a83a", stampRed: "#e0242a",
  placard: "#fff4dc", placardInk: "#241726", sign: "#fff4dc", signInk: "#241726",
};
/** "Lemon"'s things. BEAN: a soft CORAL long-sleeved cotton shirt (shirt / shirtDk, cream cuffs cuff, collar), navy trousers (shorts / shortsDk);
 *  PAL (THE VENDOR): a teal long-sleeved shirt (palShirt / palShirtDk), curly ginger hair (palHair / palHairDk), a cream bib APRON (apron /
 *  apronDk), olive trousers (palShorts). THE LEMON (lemon / lemonDk / lemonHi peel, pith / slice / sliceDk / seg the cut face, leaf / leafDk),
 *  THE HOLOGRAM (holo / holoHi), THE DROOL (drool / droolHi), THE SOUR SPARKS (sourSpark), THE SWOOSH (swoosh), THE POOF (poof / poofShade), THE
 *  INSIDE BUBBLE (insideBg / insideRim / cheekPink / cheekDk) + THE SALIVA PUMPS (pump / pumpDk / pumpHi, drop / dropHi), THE BRAIN (brain /
 *  brainDk / brainHi, glasses), the thought bubble (thought / thoughtRim, wordInk = the yellow word's fill). THE MARKET: cobbles (cobbleA /
 *  cobbleB / cobbleDk), the house fronts (houseA..D, roofs roofA / roofB, shutters), shop AWNINGS (awningA / awningB / awningC), the far end
 *  (endSky / endSkyDusk / haze), THE STRING LIGHTS (bulbOff / bulbOn / garland), round trees (tree / treeDk). PROPS: THE STALL (stall / stallDk /
 *  stallTop / stallBack, the stall awning stallAwnA / stallAwnB), crates (crate / crateDk), fruit (orange / apple / plum / lime / grape + fruitHi),
 *  THE CRATE's barrel (barrel / barrelDk / barrelHoop), BEAN's drum stool (stool / stoolDk / stoolPad). OVERLAYS: labels (labelBg / labelInk /
 *  labelRim), "LEMON" (lmTag / lmInk), "CUT" (cutTag / cutInk), "SOUR!" (sourTag / sourInk), "SPIT GLANDS: ON" (glTag / glInk / onOff / onOn),
 *  "NO LEMON" (noTag / noInk), "JUST A WORD" (jwTag / jwInk), THE COMMENT BUBBLE (bubbleBg / bubbleInk / bubbleRim), THE CHEVRON (chevron /
 *  chevronInk). */
export const LM_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a",
  // BEAN + PAL
  shirt: "#ff8a6a", shirtDk: "#d0583e", cuff: "#fff4e4", collar: "#ffa88a", collarDk: "#d0684e", shorts: "#3a4a7a", shortsDk: "#24305a", sock: "#fff4e4",
  palShirt: "#3ab8b0", palShirtDk: "#22807a", palHair: "#e8803a", palHairDk: "#b0502a", palShorts: "#6a7a3a", apron: "#fff4e4", apronDk: "#d8c8b0",
  eyeWhite: "#ffffff", eyeInk: "#241726", pupil: "#2a1a20", shine: "#ffffff", oMouth: "#4a1a2a",
  // THE LEMON + its fx
  lemon: "#ffd828", lemonDk: "#e0a010", lemonHi: "#fff6a0", pith: "#fff8d8", slice: "#fff0a0", sliceDk: "#f0d050", seg: "#ffe46a", leaf: "#5ab84a", leafDk: "#2a7a3a",
  holo: "#9af4ff", holoHi: "#ffffff", drool: "#bfe8ff", droolHi: "#ffffff", sourSpark: "#d8ff5a", swoosh: "#ffffff", poof: "#fff6e0", poofShade: "#e8d8f0",
  insideBg: "#fff3e8", insideRim: "#241726", cheekPink: "#f4a8a8", cheekDk: "#d07a84", pump: "#7ad0ff", pumpDk: "#3a90d0", pumpHi: "#d8f4ff", drop: "#9fdcff", dropHi: "#ffffff",
  brain: "#ffa890", brainDk: "#e0707a", brainHi: "#ffd8c8", glasses: "#241726", thought: "#ffffff", thoughtRim: "#241726", wordInk: "#ffd23a",
  // THE MARKET
  cobbleA: "#c8a888", cobbleB: "#b89878", cobbleDk: "#8a6a5a", houseA: "#f0b890", houseB: "#f4d890", houseC: "#b8d0a8", houseD: "#e8a8a0", roofA: "#c8644a", roofB: "#a8584a",
  shutter: "#3a8a7a", awningA: "#e8503a", awningB: "#ffffff", awningC: "#3a9ad0", endSky: "#ffc890", endSkyDusk: "#5a6ab8", haze: "#ffd8a8",
  bulbOff: "#fff2dc", bulbOn: "#ffd070", garland: "#3a2a30", tree: "#5aa85a", treeDk: "#3a7a3a", litWin: "#ffd88a",
  // PROPS
  stall: "#c8945a", stallDk: "#8a5a3a", stallTop: "#e8b880", stallBack: "#5a8a6a", stallAwnA: "#ffd23a", stallAwnB: "#ffffff",
  crate: "#d8a868", crateDk: "#9a6a3a", orange: "#ff9a2a", apple: "#e8403a", plum: "#8a4aa8", lime: "#8ad03a", grape: "#6a3a9a", fruitHi: "#ffffff",
  barrel: "#a8703a", barrelDk: "#6a4424", barrelHoop: "#4a3a3a", stool: "#3a6a5a", stoolDk: "#24443a", stoolPad: "#e8805a",
  // OVERLAYS
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", lmTag: "#ffd23a", lmInk: "#2a1c3a", cutTag: "#ffffff", cutInk: "#e0242a",
  sourTag: "#c8f03a", sourInk: "#2a1c3a", glTag: "#3aa8ff", glInk: "#ffffff", onOff: "#5a6a7a", onOn: "#3ad06a",
  noTag: "#ff4a6a", noInk: "#ffffff", jwTag: "#fff4dc", jwInk: "#2a1c3a",
  bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", chevron: "#ffd23a", chevronInk: "#241726",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = LM_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move lands before its key word. water 28 (C1hook STILL 0-44) | (glide 44-60) lemon 65, cut it open 90-99 (C1lemon STILL 60-138)
// || big sour bite 139-160, feel that 190-197 (C2sour STILL 138-219) || spit glands 226-259 (C3inside STILL 219-270) | (glide 270-288) isn't even
// there 292-306, Now 359 (C3stall STILL 288-395: THE STALL + THE STRING LIGHTS + BEAN's hands + the sun in frame) || no lemon 406-411, just a word
// 429-439, brain made it real 469-488, mouth believed it 522-541 (C4meme STILL 395-553) || did it work 566-573, tell me below 601-612 (C5ask STILL
// 553-634) | THE LOOP glide 634-652 -> C1hook -> frame 0. (the watermark corner = plain sky / a house front, never the sun, a bulb, a label or a
// face)
const Mk2 = (x: number, y: number, z: number): V3 => at(MARKET, x, y, z);
const BX = BEAN_SEAT[0];
// C1hook (0-44, 652-659): frame 0 + THE LOOP's landing: a tight sharp close-up of BEAN (face + the lemon rising at chest height), THE SUN DISC
// low down the street behind him (screen-left); every face, the lemon + the disc below HOOK_CLEAR_Y; PAL out of frame (screen-right)
const C1hook = (f: number, d = 0) => K(f, Mk2(BX - 0.32, 1.3, 1.75 - 0.0003 * d), Mk2(BX + 0.02, 1.62, -1.0), 52);
// C1lemon (60-138): the medium: BEAN + THE LEMON big at his chest (LEMON below it), the stall corner + PAL behind (screen-right), room above
// his head for "CUT"
const C1lemon = (f: number) => K(f, Mk2(BX + 0.12, 1.42, 2.3), Mk2(BX + 0.12, 1.3, -1.0), 44);
// C2sour (138-219): THE SOUR FACE close-up: the WHOLE head (hair, ears, chin) + the bitten half under his chin, "SOUR!" above the hair
const C2sour = (f: number) => K(f, Mk2(BX + 0.01, 1.38, 1.5), Mk2(BX + 0.01, 1.38, -1.0), 50);
// C3inside (219-270): BEAN (head + chest) + THE INSIDE BUBBLE screen-left beside his cheek, "SPIT GLANDS: ON" above
const C3inside = (f: number) => K(f, Mk2(-0.64, 1.62, 2.85), Mk2(-0.64, 1.62, -1.0), 44);
// C3stall (288-395): the medium-wide: BEAN + the halves at his chest, THE STALL + PAL, THE STALL LIGHTS along the awning edge + a string
// overhead, THE SUN DISC down the street (THE TURN's cause in frame)
const C3stall = (f: number) => K(f, Mk2(-0.26, 1.64, 3.6), Mk2(0.18, 1.5, -1.0), 50);
// C4meme (395-553): THE PHANTOM LEMON: BEAN (his palms at chest, THE CRATE beside him) + PAL behind the stall (the head-shake) + room above
// BEAN's head for THE THOUGHT BUBBLE, "NO LEMON" at the top, "JUST A WORD" at the bottom; the string lights glowing
const C4meme = (f: number) => K(f, Mk2(-0.5, 1.55, 2.4), Mk2(-0.05, 1.35, -1.0), 62);
// C5ask (553-634): BEAN looking into the lens (upper body), THE COMMENT BUBBLE above his head, THE CHEVRON below his chest; the glowing
// string lights behind
const C5ask = (f: number) => K(f, Mk2(BX - 0.05, 1.72, 2.6), Mk2(BX - 0.05, 1.4, -1.0), 50);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(44, 44), C1lemon(60), C1lemon(138)],
  2: [C2sour(138), C2sour(219)],
  3: [C3inside(219), C3inside(270), C3stall(288), C3stall(395)],
  4: [C4meme(395), C4meme(553)],
  5: [C5ask(553), C5ask(634), C1hook(652), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (THE SOUR FACE 149, THE POOF 359, MIND-BLOWN 493). Never at the loop. */
const KICKS: [number, number][] = [[149, 0.0003], [359, 0.00025], [493, 0.0003]];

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
const camPathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], Bk2 = ks[i + 1], Tn = Bk2.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(Bk2) + h11 * Tn * tan(i + 1, g);
  return { pos: [ip((k) => k.pos[0]), ip((k) => k.pos[1]), ip((k) => k.pos[2])], look: [ip((k) => k.look[0]), ip((k) => k.look[1]), ip((k) => k.look[2])], fov: ip((k) => k.fov), roll: 0 };
};
/** the story camera WITHOUT the kicks */
export const camBase = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  return Q ? camPathAt(Q, f) : camKey(CAMS[id], f);
};
/** the story camera at (id, f): camBase + the kicks (world.ts applies cam.rotateZ(roll)) */
export const camAt = (id: number, f: number): Cam => {
  const b = camBase(id, f);
  const c: Cam = { pos: b.pos, look: b.look, fov: b.fov, roll: b.roll };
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
// mild lens blur only (backgrounds stay readable; the far street softens): [frame, cInf], linearly blended between keys (no pops); equal at
// THE LOOP's ends (659 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [137, 0.035], [138, 0.028], [218, 0.028], [219, 0.035], [394, 0.03], [395, 0.032], [552, 0.032], [553, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
