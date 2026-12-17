// "Mosquito" (MOSQUITOES HAVE A FAVORITE PERSON, and it might be you. Scientists let mosquitoes choose between sleeves people had worn: one
// person was about a HUNDRED times more attractive than another. The cause is SKIN SMELL: some people make way more "cheesy" skin acids
// (carboxylic acids). THE TWIST: your score never changes: not after years, not after showers. Once a mosquito magnet, always a mosquito
// magnet): Bean Stories short, timed to ~/mosquito-short/voice/words.json (71 words, the last word "facts." ends 27.28 s = frame 818;
// voice.wav 27.46 s; the 0.8 s pause is already in the voice before "Now the weird part" ("acid." ends 474 -> "Now" 506)). TOTAL 854 frames
// (28.467 s) = the voice + a ~1.2 s loop tail (the FOLLOW sign POOFS, the crown POOFS, the bulbs blink off, the sun bobs back up over the
// hill, the camera glides back to the hook framing, the mosquitoes orbit BEAN's head again = frame 0). The mix is exactly MIX_SAMPLES =
// 1366400 samples at 48 kHz.
// THE FACT (SCRIPT.md): in a two-choice olfactometer test with nylon sleeves worn on the forearm, the most attractive person was about 100
// times more attractive to Aedes aegypti than the least attractive; the "magnets" had much higher levels of skin carboxylic acids (made by
// skin + skin microbes); the attraction stayed stable over ~3 years of testing; diet / hygiene changes did not flip it (De Obaldia ME et al.,
// "Differential mosquito attraction to humans is associated with skin-derived carboxylic acid levels", Cell 2022;185(22):4099-4116;
// Rockefeller University press release, Oct 2022). On screen: "favorite person" = a cheerful cloud of CUTE ROUND MOSQUITOES orbiting BEAN's
// head (none on his friend); "choose" = THE CHOICE BOX (a cartoon lab cabinet with two ROUND windows, a worn sleeve hung on a little laundry
// line inside each); "a hundred times" = one sleeve gets a MOUNTAIN of happy mosquitoes (<= 11), the other one stays lonely, "x100" stamp;
// "skin smell" / "cheesy acid" = soft round cream-yellow SMELL PUFFS rising off BEAN + little CHEESE-WEDGE icons; "your score" = a "MAGNET
// SCORE: 100" card that REFUSES to change (years: calendar pages fly; showers: a bucket of soap bubbles); "mosquito magnet" = THE MAGNET
// CORONATION.
//
// ===================== THE CHANNEL STANDARD (as "Planefood" / "Brainwash") ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Mosquito.tsx): "MOSQUITOES / HAVE A / FAVORITE" ("FAVORITE" yellow). White with the
//   thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> its bottom
//   edge ~HOOK_BOTTOM), eases out by HOOK_OUT 75. FAVORITE punches ON "favorite" 23 (HOOK_PULSE). Frame 0 leaves room for it: both faces, the
//   orbiting mosquitoes and THE SUN DISC sit BELOW HOOK_CLEAR_Y in C1hook (never a letter over a face). Captions OFF 0-61 (CAP_OFF: the hook
//   says it).
// 2 SHORT: 28.5 s, 4 shots, 3 cuts (108 hard, 361 under THE SMELL-PUFF WIPE, 664 hard), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Mosquitoes have a favorite person... and it might be you. Scientists let mosquitoes choose between
//   people's worn socks... sorry, sleeves. One person was a hundred times more attractive than another. It's your skin smell. Some people make
//   way more of a cheesy acid."), building to ONE twist ("Now the weird part. Your score doesn't change. Not after years. Not after showers."),
//   the peak ("Once a mosquito magnet, always a mosquito magnet."), follow.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("favorite person" 23-34, "you" 80, "worn socks" 178-187, "sorry,
//   sleeves" 219-229, "a hundred times" 285-300, "skin smell" 372-380, "cheesy acid" 450-461, "Now" 506, "score doesn't change" 549-565,
//   "years" 600, "showers" 635, "mosquito magnet" 674-686 + 719-732, "Follow" 763): glides >= 18 frames, eased, never a whip, never through
//   a wall / prop / character. Cuts: 108 (hard, "Scientists": THE LAB), 361 ("It's your skin smell": THE SMELL-PUFF WIPE: soft round cream-
//   yellow smell puffs billow over the frame 352-358, full cover 358-365, the cut 361 under it, they part 365-371 onto BEAN's shoulder in the
//   yard), 664 (hard, "Once": THE CORONATION). THE LOOP: 854 flows into 0 (the camera glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE YARD "golden" (frame 0: GOLDEN HOUR in a backyard: a LOW warm SUN DISC just above the
//   rolling hills behind the two friends, long shadows across the lawn toward the lens, cool blue shade, warm haze + motes) -> THE LAB "lab"
//   (the same golden light through THE ROUND LAB WINDOW: its sun disc low in it, warm pools on the floor, cool lilac shade) -> THE YARD
//   "golden" -> THE TURN "Now the weird part" (C3turn STILL, the cause in frame): THE SUN DIPS BEHIND THE HILL (lanternAt.dip 486-506) and on
//   "Now" 506 the STRING OF ROUND GARDEN BULBS over the yard + the round warm PAPER LANTERN in the tree CLICK ON one after another (lanternAt
//   .bulbs 506-516): the yard turns DUSK BLUE with warm pools of bulb light (look "golden" -> "dusk" 496-516) -> THE CORONATION "dusk" ->
//   THE LOOP ramp "dusk" -> "golden" 818-848 (the bulbs blink off 818-830 and the sun bobs back up over the hill 820-846: a cheeky cartoon
//   rewind) = frame 0.
// 4 FACES one feeling per line (BEAN deadpan-annoyed under his mosquito cloud while his friend chills bug-free // "who, me?" at the YOU arrow
//   // the lab scientist proud -> sheepish (socks) -> shocked (x100) // BEAN puzzled at the puffs round his shoulder // wonder at the lights
//   // deadpan (the score that never changes) // soaked + unbothered (the bubbles) // THE MEME // proud FOLLOW -> deadpan-annoyed again =
//   frame 0).
//   THE MEME ONLY at the peak (664-746): "THE MAGNET CORONATION" (crownAt / cheerAt): BEAN sits in his lawn chair, accepting fate; the round
//   mosquitoes fly in in a little V formation carrying a TINY GOLDEN CROWN (664-676), hover over his head and LOWER it onto his hair
//   (676-686, landing ON "magnet" 686; the "MAGNET" tag settled 685); BEAN does ONE slow deadpan NOD (690-702) and lifts both OPEN palms to
//   SHOULDER height ("whatever", 694-744: short bent sleeved arms, palms out, never above his head, never across his face) while his friend
//   CLAP-CHEERS beside him (open mittens at CHEST height, 690-744, one clap per beat); "always a mosquito magnet" 703-744: the mosquitoes
//   circle the crown like a happy halo, little hearts, a sparkle on the crown ON "magnet" 732. NEW vs every earlier short (checked
//   src/videos/*: the tomato juice toast, the totally-normal sip, the smug chew, the buffering stare / face, the scroll freeze, the foggy
//   stare, the grandpa ear flap, the night-guard nod, the pillow-crease stare, the proud parent tear, the stare-down, the dead-inside
//   deflate, the who-dis chin tuck, the side-eye of betrayal, the proud nightlight, the green puffer, the secondhand cringe, the eyebrow
//   wiggle, the nope; no crown / coronation anywhere). No record scratch, no wink, no jaw drop.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, his normal RED cartoon nose, CUTE CARTOON EYES; a cosy coral
// LONG-SLEEVED sweatshirt with cream cuffs, navy shorts, cream knee socks: never bare long tan arm curves); PAL his friend (a second round
// bean: curly ginger hair, a mint long-sleeved tee, cute eyes; never a tall capsule); THE MOSQUITOES (cute ROUND fuzzy cartoon bugs: a
// grey-lilac fuzzball body, BIG cute eyes, tiny translucent round wings, little bent legs, a tiny round PINK NOSE DOT: NO needle, NO
// proboscis, NO stinger; they never bite: they hug / land and show tiny hearts; never more than ~12 on screen, always cheerful); THE
// SCIENTIST (DOC: a round WIDE lab blob in a white lab coat + round lab goggles, never a tall capsule); THE HELPER (a round wide blob in a
// sun hat who brings the bubble bucket). The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up, no bumps on fists; blends included; every arm turn through edge-on uses safeTurn / shortest-path blends).
// OPEN palms / fists / MITTENS only. Arms SHORT, BENT, SLEEVED (no long tan arm curves, no long upright arm tubes with knob tips, also not in
// startle / surprise poses); hello = short bent sleeved arms with OPEN palm mittens at SHOULDER height; arms never cross faces; no single
// protruding digit at any frame. Hands NEVER in front of the lower belly, hips or crotch (anyone); every transition at CHEST height or above.
// NOTHING stick-, knob- or tube-shaped at belly / hip height (no tape, tubes, poles or sticks crossing the belly; the chairs' arms are FLAT
// wide armrests on solid side panels). Held items at chest height or above only (the watermelon slices, the bucket at head height, the
// FOLLOW sign). No character directly behind another's hips. No tube / worm fx; no hoses, pipes, cables, cords or straws (the bulbs hang on a
// festoon high ABOVE the heads, its line never at belly height). No tongue. No nose-picking. No tall pink capsule silhouettes. No smoking or
// alcohol (the drinks are lemonade in plain cups, no straws). No brands, no logos. Eyes are always cute cartoon eyes. NO OPEN MOUTH showing its
// inside (surprise = round eyes + raised brows + a tiny CLOSED wavy mouth). MOSQUITOES never bite on screen; no blood; at most one cute small
// pink dot. SLEEVES are two FLAT fabric sleeve shapes on a little laundry line at head height inside THE CHOICE BOX (never tube-shaped, never
// at belly height); THE SOCKS gag pops in first with a cute stink squiggle (soft wavy lines, never worms) and is swapped for the sleeves on
// "sorry, sleeves". SMELL = soft round cream / yellow smell puffs + little cheese-wedge icons, never wavy tubes. THE SHOWER: BEAN stays FULLY
// CLOTHED; the helper dumps a cartoon bucket of SOAP BUBBLES over him (the bucket at head height), bubbles everywhere, his hair stays on; the
// "MAGNET SCORE" stays 100. No bathroom, no nudity, no towels. Faces are never cropped. Signs: the FOLLOW board + pole appear TOGETHER as ONE
// piece (never a bare pole in a fist), the board never crosses any face; on exit board + pole vanish together on the SAME frame under ONE
// round LIGHT poof cloud (no columns, no rings, never dark). Labels >= 6 % of the frame height and READABLE ON their key word ("YOU" 80, "x100"
// 289, "CHEESY ACID" 450, "MAGNET SCORE 100" 549, "YEARS" 600, "SHOWERS" 635, "MAGNET" 686, FOLLOW 763): SETTLED (no scaling, no motion blur)
// on the key-word frame. No partial words on holds. Slates / labels appear only after the camera LANDS, never over a face. Watermark +
// captions + the hook text on (Mosquito.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines (soft
// feathered pools only). No floating box sets (THE YARD is closed by the hills, the fence, the trees + the sky; THE LAB is a closed room with
// a ceiling). Every set has a VISIBLE light source (THE SUN DISC over the hills in the yard, the sun disc in the round lab window; after 506 the
// garden bulbs + the lantern). No full-black frames.
// World units metres. PLACES (separate world offsets):
//   YARD (0,0,0)     THE BACKYARD (shots 1, 3, 4 = THE LOOP): a cosy cartoon backyard at golden hour: a soft lawn, a gingham PICNIC BLANKET,
//                    two low striped LAWN CHAIRS on it side by side facing the lens (BEAN screen-left in his, PAL screen-right in his), a
//                    little round DRUM TABLE between them (lemonade cups; THE CALENDAR in shot 3), a picnic basket, a wooden fence + hedges
//                    behind, a tree screen-left with THE PAPER LANTERN hanging from a branch, THE FESTOON of round garden bulbs strung high
//                    above (tree -> house corner), rolling hills on the horizon with THE SUN DISC low over them.
//   LAB (1000,0,0)   THE LAB (shot 2): a cosy closed cartoon lab: pale mint walls, a checker floor, shelves of round flasks (no text), a ROUND
//                    LAB WINDOW (the golden sun disc in it), THE CHOICE BOX cabinet in the middle (two ROUND windows, the "CHOICE BOX"
//                    lettering, THE START JAR in front, THE BIG ROUND BUTTON on its side), THE TALLY BOARD above it, DOC at the button.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 854;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1366400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const YARD: V3 = [0, 0, 0];
export const LAB: V3 = [1000, 0, 0];

/** THE HOOK TEXT (lead overlay, Mosquito.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM (3 lines at HOOK_SIZE @1080). Both faces, the bug
 *  cloud + the sun disc sit below HOOK_CLEAR_Y while it shows (C1hook). FAVORITE punches on "favorite" 23 (HOOK_PULSE). */
export const HOOK_LINES = ["MOSQUITOES", "HAVE A", "*FAVORITE*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [23];
/** the pauses (frames, [a, b)): THE BREATH "acid." -> "Now" (the glide to C3turn + THE SUN DIP); PAUSE1 "you." -> "Scientists" (the cut 108),
 *  PAUSE2 "sleeves." -> "One" (the glide to C2score), PAUSE3 "another." -> "It's" (THE SMELL-PUFF WIPE), PAUSE4 "magnet." -> "Follow" (the
 *  glide to C4follow). CAP_OFF = captions hidden 0-61 (the hook text says "Mosquitoes have a favorite person"). */
export const PAUSE: [number, number] = [474, 506];
export const PAUSE1: [number, number] = [90, 109];
export const PAUSE2: [number, number] = [244, 264];
export const PAUSE3: [number, number] = [347, 361];
export const PAUSE4: [number, number] = [744, 763];
export const CAP_OFF: [number, number] = [0, 61];
/** THE LOOP grid: 854 frames = 1366400 samples = 50 beats x 27328 samples EXACTLY. LOOP_N = 25 whole idle cycles per loop (CYC_P = 34.16
 *  frames = 1.139 s: breathing, the bugs' wing flutter + bob, motes, the bulbs' shimmer); BEAT_P = CYC_P / 2 = 17.08 frames = 105.39 BPM, 50
 *  beats per loop (frame 0 = a downbeat; beat b at sample b x 27328). Every periodic idle in a looping shot (1, 4) is written as cyc(f, k) (k
 *  whole, or a whole fraction of LOOP_N like 1 / 25, 1 / 5) or is still at 0 and 854. Never use f % CYC_P. */
export const LOOP_N = 25;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE YARD, GOLDEN HOUR (C1hook STILL 0-52 -> THE PUSH 52-72 -> C1you STILL 72-108; HARD CUT 108) ----
  mosquitoes: 0,  // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: golden-hour backyard picnic, the LOW SUN DISC over the hills between the
                  //   two friends, long shadows; PAL (screen-right) chills in his lawn chair with ZERO mosquitoes, munching watermelon; BEAN
                  //   (screen-left) holds his watermelon slice at chest height, DEADPAN-ANNOYED (beanMoodAt.annoyed), a cheerful cloud of 9
                  //   round mosquitoes ORBITING his head (swarmAt: mode "orbit"). Faces + bugs + sun below HOOK_CLEAR_Y
  have: 16,
  favorite: 23,   // "A FAVORITE PERSON...": FAVORITE punches (HOOK_PULSE 23); the orbit tightens + a burst of tiny hearts (swarmAt.hearts ON
  person: 34,     //   25); two bugs LAND on BEAN's shoulder + sleeve and HUG it (swarmAt.land 28-66: little hearts, never a bite); BEAN's
                  //   deadpan side-eye at them
  and: 61,        // "AND IT MIGHT BE YOU.": THE "YOU" ARROW: a big arrow-sign label "YOU" (ov_labels YOU_SCR: an arrow SHAPE, never a hand)
  it: 67,         //   pops in next to BEAN (SETTLED exactly 1 from 79, ON "you" 80, held to 100, out 100-106); BEAN looks at it (72-78), then
  might: 69,      //   at us: "who, me?" (youAt.look: brows up, round eyes, a tiny CLOSED mouth); PAL grins (palMoodAt.smug)
  be: 76,
  you: 80,
  // ---- shot 2 THE LAB (HARD CUT 108; C2lab STILL 108-152 -> glide 152-172 -> C2score STILL 172-361; "lab") ----
  cut1: 108,
  scientists: 109, // "SCIENTISTS LET MOSQUITOES CHOOSE": DOC (goggles, lab coat) beside THE CHOICE BOX, proud; 11 bugs in THE START JAR in
  let: 126,       //   front of the cabinet, bouncing (labAt); DOC presses THE BIG ROUND BUTTON on the cabinet side (labAt.press 138-148,
  mosquitoes2: 131, //  "boop" 146, chest height, open mitten); the jar lid pops (choiceAt.pod 147-152) and the bugs flutter out toward the two
  choose: 147,    //   ROUND WINDOWS (choiceAt.fly 147-200), weighing left vs right (choiceAt.weigh 157-178)
  between: 157,
  peoples: 166,   // "PEOPLE'S WORN SOCKS...": THE SOCKS GAG: a pair of cartoon socks pops onto each window's laundry line (socksAt.on 172-178,
  worn: 178,      //   settled before "worn" 178), each with a cute wavy STINK SQUIGGLE (socksAt.stink 180-218: soft wavy lines, never worms);
  socks: 187,     //   the bugs swoon at the socks (hearts); DOC looks at us, sheepish (labAt.blush 196-228)
  sorry: 219,     // "SORRY, SLEEVES.": DOC presses the button again (labAt.swap 212-226): the socks POOF off the lines (socksAt 219-223) and
  sleeves: 229,   //   two FLAT fabric SLEEVES slide in on the lines (sleevesAt.on 219-228, SETTLED before "sleeves" 229); the bugs re-sort
  // the glide 244-262 to C2score (the two windows + THE TALLY BOARD)
  one: 264,       // "ONE PERSON WAS A HUNDRED TIMES MORE ATTRACTIVE THAN ANOTHER.": the LEFT sleeve gets a MOUNTAIN of happy mosquitoes
  person2: 270,   //   (scoreboardAt.pile 264-292: 10 bugs piled + hugging it, hearts) while the RIGHT sleeve stays LONELY (one bug drifts past
  was: 280,       //   and leaves; the sleeve droops); THE TALLY BOARD's left column of round heart-lamps fills up (scoreboardAt.left 268-296),
  a2: 285,        //   the right shows one; THE "x100" STAMP slams onto the frame (ov_stamp STAMP_SCR: SETTLED exactly 1 from 288, ON "hundred"
  hundred: 289,   //   289, held to 340, out 340-346); DOC's goggles bounce in shock (labAt.shock 288-330: round eyes, brows up, closed mouth)
  times: 300,
  more: 310,
  attractive: 315,
  than: 328,
  another: 333,
  // THE SMELL-PUFF WIPE 352-371 (cover 358-365, cut 361)
  // ---- shot 3 THE YARD (CUT 361 under the wipe; C3skin STILL 361-478 -> THE TURN glide 478-498 -> C3turn STILL 498-525 -> glide 525-543
  //      -> C3score STILL 543-664; "golden" -> "dusk" 496-516) ----
  cut2: 361,
  its: 361,       // "IT'S YOUR SKIN SMELL.": close on BEAN's shoulder, collar + one sleeved forearm holding the watermelon at chest height: soft
  your: 367,      //   round cream-yellow SMELL PUFFS rise off his collar + his mitten (smellAt.on 366-372 -> 1, held to 486); 4 mosquitoes
  skin: 372,      //   hover in, SNIFF the puffs with HEART EYES (swarmAt mode "sniff"); BEAN glances down at the puffs, puzzled (beanMoodAt
  smell: 380,     //   .sniff 376-472)
  some: 413,      // "SOME PEOPLE MAKE WAY MORE OF A CHEESY ACID.": the puffs get BIGGER + more (smellAt.more 433-445), little CHEESE-WEDGE icons
  people: 419,    //   pop out of them (cheeseAt.icons 440-450, settled before "cheesy" 450), the "CHEESY ACID" label (ov_labels CHEESE_SCR:
  make: 427,      //   SETTLED exactly 1 from 449, held to 486, out 486-492); the bugs swoon
  way: 433,
  more2: 439,
  of: 445,
  a3: 448,
  cheesy: 450,
  acid: 461,
  // THE BREATH 474-506: the glide 478-498 out to C3turn (BEAN + PAL + the hill with the sun + THE FESTOON in one frame); THE SUN DIPS behind
  //   the hill (lanternAt.dip 486-506)
  now: 506,       // "NOW THE WEIRD PART.": the bulbs CLICK ON one after another along the festoon + the paper lantern (lanternAt.bulbs 506-516,
  the: 511,       //   a click ON 506), the yard turns DUSK BLUE with warm bulb pools ("golden" -> "dusk" 496-516); both friends look up at the
  weird: 515,     //   lights, eyes wide (beanMoodAt.wonder 504-532)
  part: 523,
  // the glide 525-543 to C3score (BEAN + the drum table + room above his head for the score card); BEAN sets his melon on the drum table 538-546
  your2: 543,     // "YOUR SCORE DOESN'T CHANGE.": THE "MAGNET SCORE: 100" CARD pops in above BEAN (ov_score SCORE_SCR: SETTLED exactly 1 from
  score: 549,     //   548, ON "score" 549, held to 660, out 660-664); its digits TRY to roll (scoreAt.roll 555-565: a slot-machine wobble) and
  doesnt: 557,    //   CLUNK back to 100 ON "change" 565 (scoreAt.clunk); BEAN deadpan (beanMoodAt.deadpan 538-664)
  change: 565,
  not: 588,       // "NOT AFTER YEARS.": THE FLIP CALENDAR pops onto the drum table (calendarAt.on 584-588) and its pages FLY OFF (calendarAt.flip
  after: 593,     //   590-614: 12 pages, season icons: sun / leaf / snowflake / flower, no text), BEAN's hair grows a little messier (a cartoon
  years: 600,     //   time-lapse), "YEARS" label (ov_labels YEARS_SCR: SETTLED exactly 1 from 599, held to 618, out 618-622); the score card
                  //   does a stuck tick (scoreAt.tick 604): still 100
  not2: 623,      // "NOT AFTER SHOWERS.": THE HELPER blob waddles in screen-left with a cartoon BUCKET (bubblesAt.helper 614-624, lift to head
  after2: 628,    //   height 622-630) and TIPS it over BEAN ON "showers" 635 (bubblesAt.tip 630-636): a pile of SOAP BUBBLES over him (fully
  showers: 635,   //   clothed, hair on; bubblesAt.foam 634-662), the mosquitoes wait politely beside him with TINY UMBRELLAS (swarmAt mode
                  //   "umbrella" 626-658), "SHOWERS" label (ov_labels SHOWERS_SCR: SETTLED exactly 1 from 634, held to 654, out 654-658); the
                  //   score card's stuck tick (scoreAt.tick 644): still 100; the helper leaves 650-662
  // ---- shot 4 THE YARD at DUSK (HARD CUT 664; C4crown STILL 664-744 -> glide 744-762 -> C4follow STILL 762-820 -> THE LOOP glide 820-850
  //      -> C1hook STILL 850-854; "dusk" -> "golden" 818-848) ----
  cut3: 664,
  once: 664,      // "ONCE A MOSQUITO MAGNET,": THE MEME "THE MAGNET CORONATION" (see the header): the V formation flies in with the tiny golden
  a4: 671,        //   crown (crownAt.carry 664-676), lowers it (676-686) onto BEAN's hair ON "magnet" 686 (the "MAGNET" tag ov_labels MAGNET_SCR
  mosquito: 674,  //   SETTLED from 685, held to 744, out 744-750); THE NOD (cheerAt.nod 690-702) + the "whatever" OPEN PALMS at shoulder height
  magnet: 686,    //   (cheerAt.palms 694-752); PAL sets his melon down (686-692) and clap-cheers (cheerAt.clap 688-746)
  always: 703,    // "ALWAYS A MOSQUITO MAGNET.": the bugs circle the crown like a halo (swarmAt mode "halo" 700-744), hearts; the crown sparkles
  a5: 716,        //   ON "magnet" 732 (crownAt.sparkle)
  mosquito2: 719,
  magnet2: 732,
  // the glide 744-762 to C4follow
  follow: 763,    // "FOLLOW FOR MORE WEIRD BODY FACTS.": BEAN's palms come down to chest height (740-752), the FOLLOW sign rises with a sparkle
  for: 774,       //   (756-762: board + pole ONE piece about his RIGHT fist at chest height, the board above / screen-LEFT of his head, never over
  more3: 779,     //   a face, SETTLED 1 from 762), a proud grin + a nod (766-782) under his crown; PAL gives a hello wave (open mitten, shoulder
  weird2: 787,    //   height, 770-792); the bugs orbit again
  body: 796,
  facts: 805,
  loop: 812,      // THE LOOP: ONE round LIGHT POOF swallows the sign: board + pole vanish together ON 813 (followAt.poof 812-822); the crown
                  //   poofs 816-824 (crownAt.poof); the bulbs blink off 818-830 + the sun bobs back up over the hill 820-846 ("dusk" ->
                  //   "golden" 818-848); the camera glides 820-850 back to C1hook; both pick their melons back up (826-846), BEAN's face eases
                  //   back to DEADPAN-ANNOYED (826-846), PAL back to munching = frame 0
  end: 854,
} as const;

export type Look = "golden" | "lab" | "dusk";
export type Place = "yard" | "lab";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 108, look: "golden", place: "yard", light: "golden" },  // THE YARD hook: "Mosquitoes have a favorite person... and it might be you."
  { id: 2, a: 108, b: 361, look: "lab", place: "lab", light: "golden" },    // THE LAB (hard cut): "Scientists ... socks... sorry, sleeves. One person was a hundred times ..."
  { id: 3, a: 361, b: 664, look: "golden", place: "yard", light: "golden" }, // THE YARD (cut under the wipe): "It's your skin smell ... cheesy acid. Now the weird part. ... showers."
  { id: 4, a: 664, b: 854, look: "dusk", place: "yard", light: "golden" },  // THE YARD at dusk (hard cut): THE MEME + FOLLOW + THE LOOP
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 361 is hidden under THE SMELL-PUFF WIPE) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "dusk", 504, 518, "yard"],       // THE TURN: the sun dips behind the hill, the bulbs click on: dusk blue + warm pools
  ["dusk", "golden", 818, 848, "yard"],       // THE LOOP: the bulbs blink off, the sun bobs back up: frame 0's golden hour
];
/** shots that share another shot's (frozen) sun: every yard shot uses the hook's view (one world bearing; THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 3: 1, 4: 1 };
export const CUTS = [108, 361, 664];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every yard shot (1, 3, 4) */
export const inYard = (id: number) => inPlace(id, "yard");
/** which 3D layer Mosquito.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 34.16 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 50 per loop: loop-safe) + the
 *  beat index 0..49 */
export const beatPh = (f: number) => cyc(f, 2);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 2) / TOTAL);
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a SLAM that is SETTLED before its key word (QA lesson: no scaling / motion ON the key-word frame): it lands FROM 1.35 at f0 - 7 to 0.96
 *  at f0 - 5, a tiny squash, and holds exactly 1 from f0 - 1 (0 before f0 - 7). (The "x100" stamp's envelope: stampAt below.) */
export const slamAt = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 (the WHOLE thing scales uniformly about its grip) */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
/** a label / card: settled exactly 1 from `key` - 1 (settleAt), held to `hold`, shrinking away over `out` frames; 0 outside */
const labelAt = (f: number, key: number, hold: number, out = 6) => (f < key - 6 || f >= hold + out ? 0 : f < hold ? settleAt(f, key) : popOut(f, hold, hold + out));

// ---------------- the BODY CONTRACT (the shared limb / hand kits read these; ONE design, fixed lengths) ----------------
/** BEAN's (and PAL's) proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (the seated mitten arms of cast_mq_bean:
 *  one sleeve, one skin tone, one ink weight). */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (the limb kit's span) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
/** the finger-level hand kit's sizes (unused by the seated mittens; kept for the shared kits: NEVER a point) */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** (the head kit) the peek-window size of the ruler kit: unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE YARD (local to YARD; shots 1, 3, 4). Looking toward -z (the hills + the low sun behind the friends; the lens at +z). A soft LAWN
 *  (GROUND_Y) out to the FENCE (YD_FENCE_Z, a low wooden picket fence + hedges, x YD_X0..YD_X1), trees beyond, rolling HILLS on the horizon
 *  (YD_HILL_Z: their crest at the sun's bearing sits ~YD_CREST_EL deg above the lens horizon so the sun can dip behind it); a cosy house
 *  corner screen-right beyond the fence (the festoon's far anchor, FEST_B). THE PICNIC BLANKET (BLANKET_C, BLANKET_W x BLANKET_D, flat on the
 *  lawn). Two LOW LAWN CHAIRS on it facing the lens (CHAIR_W wide; seat top SEAT_Y; back top CHAIRBACK_Y; FLAT wide armrests on SOLID side
 *  panels at ARMREST_Y: nothing stick-shaped at hip height): BEAN's (centre x CHAIR_B_X, his card plane BEAN_CARD_Z) + PAL's (CHAIR_P_X,
 *  PAL_CARD_Z). The characters are ONE seated card each (cast_mq_bean: x = 300 + wx * UM, y = 975 - wy * UM on the card plane): BEAN's seat
 *  point BEAN_SEAT_O, his head centre BEAN_HEAD_SIT, chest line BEAN_CHEST_Y (his hands never below it); PAL's PAL_SEAT_O / PAL_HEAD_SIT. THE
 *  DRUM TABLE (DRUM_C, radius DRUM_R, top DRUM_Y: a solid round drum between the chairs, no legs) with two lemonade cups (no straws), the
 *  melon slices set down on it (538+ / 686+) + THE CALENDAR (CAL_C, CAL_W x CAL_H, shot 3). THE TREE screen-left (TREE_C) with THE PAPER
 *  LANTERN (LANTERN_C, LANTERN_R) on a branch; THE FESTOON of FEST_N round bulbs strung from FEST_A (the tree) to FEST_B (the house corner),
 *  sagging to FEST_SAG_Y (always far above the heads). THE HELPER's spot (HELPER_C: soles, screen-left beside BEAN's chair, never behind his
 *  hips; it stands on a little solid round STOOL HELPER_STOOL high so the bucket goes up ABOVE its own head) + the tipped bucket's LIP
 *  (BUCKET_TIP: the bubbles gush from there in an arc over BEAN's head). THE CROWN's seat on BEAN's hair (CROWN_SEAT). The FOLLOW board above /
 *  screen-LEFT of BEAN's head (FOLLOW_C). */
export const YD_X0 = -7, YD_X1 = 7, YD_FENCE_Z = -2.6, YD_FRONT_Z = 8, YD_HILL_Z = -60, YD_CREST_EL = 2.2;
export const BLANKET_C: V3 = [0.05, GROUND_Y, 0.2], BLANKET_W = 2.6, BLANKET_D = 1.8;
export const CHAIR_W = 0.62, SEAT_Y = 0.45, CHAIRBACK_Y = 1.12, ARMREST_Y = 0.66;
export const CHAIR_B_X = -0.52, CHAIR_P_X = 0.64;
export const BEAN_CARD_Z = 0, PAL_CARD_Z = -0.12;
export const BEAN_SEAT_O: V3 = [CHAIR_B_X, SEAT_Y, BEAN_CARD_Z];
export const BEAN_HEAD_SIT: V3 = [CHAIR_B_X, 1.3, BEAN_CARD_Z];
export const PAL_SEAT_O: V3 = [CHAIR_P_X, SEAT_Y, PAL_CARD_Z];
export const PAL_HEAD_SIT: V3 = [CHAIR_P_X, 1.3, PAL_CARD_Z];
export const BEAN_CHEST_Y = 0.95, BEAN_MOUTH_Y = 1.2, BEAN_EAR_DX = 0.21;
// (THE TRAY TABLE: a LOW, WIDE, FLAT round wooden tray resting across the two inner armrests (wider than tall, nothing below it))
export const DRUM_C: V3 = [0.06, GROUND_Y, -0.08], DRUM_R = 0.36, DRUM_Y = 0.74;
export const CAL_C: V3 = [0.06, DRUM_Y, -0.08], CAL_W = 0.28, CAL_H = 0.3;
export const TREE_C: V3 = [-2.5, GROUND_Y, -1.6];
export const LANTERN_C: V3 = [-1.65, 2.2, -0.9], LANTERN_R = 0.17;
export const FEST_A: V3 = [-2.3, 2.6, -1.3], FEST_B: V3 = [2.45, 2.55, -1.5], FEST_SAG_Y = 2.3, FEST_N = 9;
export const HELPER_C: V3 = [-1.38, GROUND_Y, 0.0], HELPER_STOOL = 0.35;
export const BUCKET_TIP: V3 = [-1.08, 1.92, -0.2];
export const CROWN_SEAT: V3 = [CHAIR_B_X, 1.55, BEAN_CARD_Z + 0.02], CROWN_W = 0.2;
export const FOLLOW_C: V3 = [-1.06, 2.0, 0.18], FOLLOW_W = 1.05, FOLLOW_H = 0.4;
/** the yard's keys (WORLD bearings, deg; 270 = from -z = behind the friends): the low golden SUN (its disc at YD_DISC_EL over the crest; it
 *  LIGHTS the yard from YD_SUN_EL so the long shadows reach the lens without flattening the faces); dusk = the sky's cool fill + the bulbs */
export const YD_SUN_BEARING = 268, YD_SUN_EL = 16, YD_DISC_EL = 4.2;
export const YD_DUSK_BEARING = 262, YD_DUSK_EL = 9;

/** THE LAB (local to LAB; shot 2): a cosy CLOSED cartoon lab: floor GROUND_Y (soft checker), the back wall LB_BACK_Z, side walls LB_X0..LB_X1,
 *  a front closure LB_FRONT_Z behind every camera, a ceiling LB_CEIL with a round paper lamp (no cord). THE ROUND LAB WINDOW (LAB_WIN_C, radius
 *  LAB_WIN_R) in the back wall screen-right: the golden hills + THE SUN DISC low in it (LAB_SUN_UV). THE CHOICE BOX (BOX_C its base centre,
 *  BOX_W x BOX_H x BOX_D, its FRONT face at BOX_FRONT_Z): a friendly rounded mint-and-cream cartoon cabinet with TWO ROUND WINDOWS at head
 *  height (PORT_L / PORT_R, radius PORT_RAD: open round portholes the bugs fly into), a soft lit inside; inside each window a little LAUNDRY
 *  LINE at LINE_Y (a thin flat line across the window's inside, high up, never at belly height) with two pegs, where the socks (shot 2
 *  172-223) then the SLEEVES hang (SLEEVE_L / SLEEVE_R: flat fabric shapes, SLEEVE_W x SLEEVE_H); the "CHOICE BOX" lettering on its top band
 *  (BOXSIGN_Y). THE START JAR (POD_C, POD_R: a round glass jar with a round lid on a SOLID pedestal block at chest height in front of the
 *  cabinet centre). THE BIG ROUND BUTTON (BUTTON_C on the cabinet's left side plate, chest height). THE TALLY BOARD (BOARD_C on the wall above
 *  the cabinet, BOARD_W x BOARD_H: two columns of round heart-lamps, left + right). DOC's spot (DOC_C: soles). */
export const LB_X0 = -3.4, LB_X1 = 3.4, LB_BACK_Z = -2.6, LB_FRONT_Z = 5.6, LB_CEIL = 3.4;
export const LAB_WIN_C: V3 = [2.1, 1.95, LB_BACK_Z], LAB_WIN_R = 0.6;
export const LAB_SUN_UV: [number, number] = [0.42, 0.4];
export const BOX_C: V3 = [0, GROUND_Y, -1.25], BOX_W = 2.3, BOX_H = 2.05, BOX_D = 0.9;
export const BOX_FRONT_Z = BOX_C[2] + BOX_D / 2;
export const PORT_L: V3 = [-0.58, 1.38, BOX_FRONT_Z], PORT_R: V3 = [0.58, 1.38, BOX_FRONT_Z], PORT_RAD = 0.4;
export const LINE_Y = 1.62;
export const SLEEVE_L: V3 = [-0.58, 1.38, BOX_C[2] - 0.05], SLEEVE_R: V3 = [0.58, 1.38, BOX_C[2] - 0.05], SLEEVE_W = 0.34, SLEEVE_H = 0.26;
export const BOXSIGN_Y = 1.9;
export const POD_C: V3 = [0, 1.02, BOX_FRONT_Z + 0.32], POD_R = 0.15;
// (on the cabinet's FRONT face, lower-left, at DOC's chest height: in view when DOC presses it)
export const BUTTON_C: V3 = [-BOX_W / 2 + 0.16, 0.66, BOX_FRONT_Z + 0.02];
export const BOARD_C: V3 = [0, 2.65, LB_BACK_Z + 0.02], BOARD_W = 1.7, BOARD_H = 0.5;
export const DOC_C: V3 = [-1.62, GROUND_Y, -1.0];
/** the lab's key: the golden window light from behind screen-right */
export const LB_KEY_BEARING = 300, LB_KEY_EL = 22;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "YOU" (ov_labels: the
 *  arrow label next to BEAN's head, pointing at it), "x100" (ov_stamp), "CHEESY ACID" (ov_labels), THE "MAGNET SCORE 100" CARD (ov_score: two
 *  lines, the 100 big), "YEARS" + "SHOWERS" (ov_labels), "MAGNET" (ov_labels: a gold tag over the crown). All clear of faces, the hook band
 *  0-75 (.125-.36) and the watermark corner (cam pass). WIPE_SCR = THE SMELL-PUFF WIPE's start (the left sleeve on screen at 352). */
export const YOU_SCR: [number, number, number] = [0.22, 0.45, 0.065];
export const STAMP_SCR: [number, number, number] = [0.5, 0.2, 0.075];
export const CHEESE_SCR: [number, number, number] = [0.68, 0.24, 0.065];
export const SCORE_SCR: [number, number, number] = [0.5, 0.23, 0.06];
export const YEARS_SCR: [number, number, number] = [0.79, 0.42, 0.065];
export const SHOWERS_SCR: [number, number, number] = [0.79, 0.42, 0.065];
export const MAGNET_SCR: [number, number, number] = [0.32, 0.25, 0.065];
export const WIPE_SCR: [number, number] = [0.4, 0.5];

// ---------------- anchors (world) ----------------
const Yd = (x: number, y: number, z: number): V3 => at(YARD, x, y, z);
const Lb = (x: number, y: number, z: number): V3 => at(LAB, x, y, z);
/** BEAN's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const beanHeadPt = (): V3 => Yd(BEAN_HEAD_SIT[0], BEAN_HEAD_SIT[1], BEAN_CARD_Z + 0.04);
/** PAL's head centre at rest (world) */
export const palHeadPt = (): V3 => Yd(PAL_HEAD_SIT[0], PAL_HEAD_SIT[1], PAL_CARD_Z + 0.04);
/** BEAN's ear (world, at rest): side R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const beanEarPt = (side: "R" | "L"): V3 => Yd(BEAN_HEAD_SIT[0] + (side === "R" ? -1 : 1) * BEAN_EAR_DX, BEAN_HEAD_SIT[1] - 0.02, BEAN_CARD_Z + 0.04);
/** BEAN's / PAL's seat point (world): every yard shot (they never leave their chairs) */
export const beanSeatAt = (_id: number, _t: number): V3 => Yd(...BEAN_SEAT_O);
export const palSeatAt = (_id: number, _t: number): V3 => Yd(...PAL_SEAT_O);
/** BEAN's collar / neck (world): where the smell puffs rise from (shot 3) */
export const beanNeckPt = (): V3 => Yd(BEAN_HEAD_SIT[0], 1.04, BEAN_CARD_Z + 0.05);
export const drumPt = (): V3 => Yd(DRUM_C[0], DRUM_Y, DRUM_C[2]);
export const calendarPt = (): V3 => Yd(CAL_C[0], CAL_C[1] + CAL_H / 2, CAL_C[2]);
export const lanternPt = (): V3 => Yd(...LANTERN_C);
/** bulb i (0..FEST_N-1) of THE FESTOON (world): a soft sag from FEST_A to FEST_B, lowest FEST_SAG_Y */
export const bulbPt = (i: number): V3 => {
  const u = (i + 0.5) / FEST_N, x = FEST_A[0] + (FEST_B[0] - FEST_A[0]) * u, z = FEST_A[2] + (FEST_B[2] - FEST_A[2]) * u;
  const yl = FEST_A[1] + (FEST_B[1] - FEST_A[1]) * u, sag = (Math.min(FEST_A[1], FEST_B[1]) - FEST_SAG_Y) * 4 * u * (1 - u);
  return Yd(x, yl - sag - 0.06, z);
};
export const helperPt = (): V3 => Yd(...HELPER_C);
export const bucketTipPt = (): V3 => Yd(...BUCKET_TIP);
export const crownSeatPt = (): V3 => Yd(...CROWN_SEAT);
export const labWindowPt = (): V3 => Lb(...LAB_WIN_C);
export const portPt = (side: "L" | "R"): V3 => Lb(...(side === "L" ? PORT_L : PORT_R));
export const sleevePt = (side: "L" | "R"): V3 => Lb(...(side === "L" ? SLEEVE_L : SLEEVE_R));
export const podPt = (): V3 => Lb(...POD_C);
export const buttonPt = (): V3 => Lb(...BUTTON_C);
export const boardPt = (): V3 => Lb(...BOARD_C);
export const docPt = (): V3 => Lb(...DOC_C);

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, none in THE MEME's nod (686-704), never near frame 0 / 854) */
export const BLINKS = [56, 398, 470, 536, 582, 618, 712, 790];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (offset from BEAN's: never in sync) */
export const PAL_BLINKS = [44, 96, 420, 528, 600, 726, 800];
export const palBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PAL_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };
/** DOC's + THE HELPER's + the bugs' blinks (each bug i offset by 2 i frames; none on key words, none near 0 / 854) */
export const BLOB_BLINKS = [122, 168, 240, 316, 402, 452, 568, 640, 708, 780];
export type Who = "doc" | "helper" | "bug";
export const blobBlinkAt = (t: number, who: Who = "doc", i = 0) => { const f = t * FPS - (who === "helper" ? 3 : who === "bug" ? 2 * i + 5 : 0); let b = 0; for (const p of BLOB_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };

/** THE MOSQUITOES (cast_mq_bugs draws them; fx their hearts + buzz ticks; audio the buzz). mode = what the cloud does:
 *   "orbit"    round BEAN's head (shots 1, 3 (476-626 + 658-664), 4 (744+)): n bugs on a tilted loose ring (radius ~0.38-0.5 m round
 *              BEAN_HEAD_SIT, bobbing), the phase LOOP-SAFE (ph = cyc(f, 1 / 5): one lap per 5 cycles); orbit (0..1 how tight); frame 0 == 854
 *   "lab"      shot 2: in THE START JAR (choiceAt.pod 0), flying out to the windows (choiceAt.fly), at the socks / sleeves (choiceAt.pick)
 *   "pile"     shot 2 from 264: the MOUNTAIN on the LEFT sleeve (scoreboardAt.pile) + the lonely drifter at the right window
 *   "sniff"    shot 3 361-476: 4 bugs hovering at the smell puffs over BEAN's collar + mitten, HEART EYES, nose dots twitching
 *   "umbrella" shot 3 626-658: 6 bugs hovering beside BEAN (screen-right, clear of the bucket + the bubbles) each holding a TINY round umbrella
 *   "crown"    shot 4 664-700: 6 bugs in a little V carrying THE CROWN (crownAt.carry / lower), then "halo" 700-744: circling the crown
 *  n (bugs visible, <= 11), orbit (0..1), ph (phase 0..1), hearts (0..1 the tiny-heart rate; a BURST ON "favorite" 25 + ON "magnet" 686),
 *  land (0..1: in shot 1 two bugs land on BEAN's shoulder + sleeve and hug, 28-66), buzz (0..1 the audio buzz + the little buzz ticks). */
export type SwarmMode = "orbit" | "lab" | "pile" | "sniff" | "umbrella" | "crown" | "halo";
export const swarmAt = (t: number) => {
  const f = t * FPS, ph = cyc(f, 1 / 5);
  const Z = { mode: "orbit" as SwarmMode, n: 9, orbit: 1, ph, hearts: 0.15, land: 0, buzz: 0.6 };
  if (f < 108) return { ...Z, orbit: 1 + 0.15 * k1(f, [[20, 0], [26, 1], [40, 1], [50, 0]]), hearts: 0.15 + Math.max(wob(f, 25, 0.85, 10), 0.4 * k1(f, [[30, 0], [36, 1], [56, 1], [62, 0]])),
    land: k1(f, [[28, 0], [36, 1], [58, 1], [66, 0]]), buzz: 0.6 + 0.3 * wob(f, 23, 1, 12) };
  if (f < 264) return { ...Z, mode: "lab" as SwarmMode, n: 11, hearts: 0.5 * k1(f, [[182, 0], [188, 1], [214, 1], [220, 0]]), buzz: 0.25 + 0.5 * k1(f, [[146, 0], [152, 1]]) };
  if (f < 361) return { ...Z, mode: "pile" as SwarmMode, n: 11, hearts: 0.3 + 0.5 * k1(f, [[268, 0], [290, 1]]), buzz: 0.5 };
  if (f < 476) return { ...Z, mode: "sniff" as SwarmMode, n: 4, hearts: 0.35 + 0.4 * k1(f, [[440, 0], [452, 1]]), buzz: 0.4 };
  if (f >= 626 && f < 658) return { ...Z, mode: "umbrella" as SwarmMode, n: 6, hearts: 0.1, buzz: 0.3 };
  if (f >= 664 && f < 700) return { ...Z, mode: "crown" as SwarmMode, n: 6, hearts: 0.2 + wob(f, 686, 1, 10), buzz: 0.7 };
  if (f >= 700 && f < 744) return { ...Z, mode: "halo" as SwarmMode, n: 6, hearts: 0.4 + wob(f, 732, 0.8, 8), buzz: 0.5 };
  // orbit (476-626, 658-664, 744-854): a lazier orbit at dusk, back to frame 0's orbit through THE LOOP (n 9 + orbit 1 at 850-854 == frame 0)
  return { ...Z, n: f < 664 ? 6 : f < 790 ? 7 : f < 820 ? 8 : 9, orbit: f < 820 ? 0.85 : 0.85 + 0.15 * k1(f, [[820, 0], [850, 1]]), buzz: 0.45 };
};
/** THE "YOU" ARROW (shot 1; ov_labels draws it, cast BEAN's reaction): sign (the label's scale: SETTLED exactly 1 from 79 (ON "you" 80), held
 *  to 100, out 100-106), look (0..1 BEAN's "who, me?": eyes to the arrow (screen-left) 72-78, then to the lens 84-90, brows up, a tiny CLOSED
 *  mouth; out 98-104), toLens (0..1). */
export const youAt = (t: number) => {
  const f = t * FPS;
  if (f >= 108) return { sign: 0, look: 0, toLens: 0 };
  return { sign: labelAt(f, 80, 100), look: k1(f, [[72, 0], [78, 1], [98, 1], [104, 0]]), toLens: k1(f, [[84, 0], [90, 1]]) };
};
/** THE LAB (shot 2; cast DOC, b the button + the jar): doc (0..1 shown: always in shot 2), press (0..1 DOC's OPEN mitten pressing THE BIG
 *  ROUND BUTTON at chest height 138-154), boop (envelope ON 146 + ON 219: the button's "boop"), blush (0..1 DOC sheepish at the socks 196-228:
 *  a guilty little grin to the lens, rosy cheeks), swap (0..1 DOC presses the button AGAIN 212-226), shock (0..1 DOC's x100 shock 288-330: round
 *  eyes, brows way up, goggles bounce, a tiny closed wavy mouth: never an open mouth), proud (0..1 DOC proud of his box 108-140). */
export const labAt = (t: number) => {
  const f = t * FPS, Z = { doc: 0, press: 0, boop: 0, blush: 0, swap: 0, shock: 0, proud: 0 };
  if (f < 108 || f >= 361) return Z;
  return { doc: 1, press: k1(f, [[138, 0], [144, 1], [148, 1], [154, 0]]), boop: Math.max(wob(f, 146, 1, 5), wob(f, 219, 1, 5)), blush: k1(f, [[196, 0], [202, 1], [222, 1], [228, 0]]),
    swap: k1(f, [[212, 0], [217, 1], [221, 1], [226, 0]]), shock: k1(f, [[288, 0], [292, 1], [322, 1], [330, 0]]), proud: k1(f, [[108, 1], [134, 1], [140, 0]]) };
};
/** THE CHOICE (shot 2; cast the bugs' flight, b the jar lid): pod (0..1 the START JAR's lid pops open 147-152 + stays open), fly (0..1 the
 *  bugs flutter out of the jar toward the two round windows 147-200), weigh (0..1 the bugs bobbing between left + right 157-178, undecided),
 *  pick (0..1 the bugs have chosen: in the windows at the socks 176-188, out at the swap 219-224, re-sorting to the sleeves 224-250), left
 *  (0..1 the share that goes LEFT: 0.5 at the socks (both windows love socks), -> 0.9 at the sleeves) */
export const choiceAt = (t: number) => {
  const f = t * FPS;
  if (f < 108 || f >= 361) return { pod: 0, fly: 0, weigh: 0, pick: 0, left: 0.5 };
  return { pod: k1(f, [[147, 0], [152, 1]]), fly: k1(f, [[147, 0], [200, 1]]), weigh: k1(f, [[157, 0], [162, 1], [172, 1], [178, 0]]),
    pick: Math.max(k1(f, [[176, 0], [188, 1], [219, 1], [224, 0]]), k1(f, [[224, 0], [250, 1]])), left: 0.5 + 0.4 * k1(f, [[224, 0], [250, 1]]) };
};
/** THE SOCKS GAG (shot 2; b hangs them on the lines, fx the stink squiggles + the swap poof): on (0..1 a pair of cartoon socks POPS onto each
 *  window's laundry line 172-178 (settled before "worn" 178), held, POOF off 219-223 on "sorry"), stink (0..1 cute soft wavy STINK SQUIGGLES
 *  rising off them 180-218: wavy soft lines, never worms / tubes), wiggle (envelope ON 187 "socks": a little jiggle), poof (envelope ON 219) */
export const socksAt = (t: number) => {
  const f = t * FPS;
  if (f < 108 || f >= 264) return { on: 0, stink: 0, wiggle: 0, poof: 0 };
  return { on: k1(f, [[172, 0], [176, 1.08], [178, 1], [219, 1], [223, 0]]), stink: k1(f, [[180, 0], [186, 1], [212, 1], [218, 0]]), wiggle: wob(f, 187, 1, 6), poof: wob(f, 219, 1, 5) };
};
/** THE SLEEVES (shot 2; b): on (0..1 two FLAT fabric sleeves SLIDE in on the laundry lines 219-228 (settled before "sleeves" 229), held to
 *  the end of the shot), sway (a soft sway phase, t-based), droopR (0..1 the lonely right sleeve droops a little 290-330), hugL (0..1 the left
 *  sleeve under the pile, squished cutely 270-300) */
export const sleevesAt = (t: number) => {
  const f = t * FPS;
  if (f < 108 || f >= 361) return { on: 0, sway: 0, droopR: 0, hugL: 0 };
  return { on: k1(f, [[219, 0], [226, 1.05], [228, 1]]), sway: t, droopR: k1(f, [[290, 0], [330, 1]]), hugL: k1(f, [[270, 0], [300, 1]]) };
};
/** THE SCOREBOARD (shot 2 from 262; b THE TALLY BOARD, cast the pile): show (0..1 the board's lamps on 262-268), left (0..1 the LEFT column
 *  of 10 round heart-lamps lighting up one by one 268-296), right (0..1 the right column: ONE lamp (0.1) lit at 280), pile (0..1 the bug
 *  MOUNTAIN on the left sleeve 264-292), lonely (0..1 the lonely drifter visits the right window 272-300, then leaves) */
export const scoreboardAt = (t: number) => {
  const f = t * FPS;
  if (f < 244 || f >= 361) return { show: 0, left: 0, right: 0, pile: 0, lonely: 0 };
  return { show: k1(f, [[262, 0], [268, 1]]), left: k1(f, [[268, 0], [296, 1]]), right: 0.1 * k1(f, [[278, 0], [282, 1]]), pile: k1(f, [[264, 0], [292, 1]]),
    lonely: k1(f, [[272, 0], [280, 1], [296, 1], [304, 0]]) };
};
/** THE "x100" STAMP (shot 2; ov_stamp STAMP_SCR): its scale: slams 282-288, SETTLED exactly 1 from 288 (ON "hundred" 289), held to 340,
 *  shrinking away 340-346; 0 otherwise. (fx: a soft round dust puff + a few hearts popping on the slam) */
export const stampAt = (t: number) => {
  const f = t * FPS;
  if (f < 244 || f >= 346) return 0;
  return slamAt(f, 289) * (f < 340 ? 1 : popOut(f, 340, 346));
};
/** SKIN SMELL (shot 3; fx the puffs, cast BEAN's puzzled glance): on (0..1 soft round cream-yellow SMELL PUFFS rising off BEAN's collar +
 *  his mitten 366-372 -> 1, held to 486, out 486-496), more (0..1 bigger + more puffs on "way more" 433-445), ph (the rise phase: t-based),
 *  sniff (envelope: the bugs' sniffs at the puffs (fx little sniff ticks) ON 375, 384, 420, 455) */
export const smellAt = (t: number) => {
  const f = t * FPS;
  if (f < 361 || f >= 664) return { on: 0, more: 0, ph: 0, sniff: 0 };
  return { on: k1(f, [[366, 0], [372, 1], [486, 1], [496, 0]]), more: k1(f, [[433, 0], [445, 1]]), ph: t, sniff: Math.max(...[375, 384, 420, 455].map((b) => wob(f, b, 1, 4))) };
};
/** THE CHEESY ACID (shot 3; fx the cheese-wedge icons, ov_labels the label): icons (0..1 little yellow CHEESE-WEDGE icons (holes, an ink
 *  outline, a happy shine) popping out of the puffs 440-450, held to 486, out 486-494), label ("CHEESY ACID": SETTLED exactly 1 from 449 (ON
 *  "cheesy" 450), held to 486, out 486-492) */
export const cheeseAt = (t: number) => {
  const f = t * FPS;
  if (f < 361 || f >= 664) return { icons: 0, label: 0 };
  return { icons: k1(f, [[440, 0], [446, 1.1], [450, 1], [474, 1], [481, 0]]), label: labelAt(f, 450, 474) };
};
/** THE TURN (shot 3) + THE LOOP (shot 4) (a: the festoon bulbs, the lantern + the sun's dip in the yard sky; lightfx their pools; looks follow
 *  LOOK_RAMPS): dip (0..1 THE SUN DISC sinks behind the hill crest 486-506 (0 = frame 0's height, 1 = hidden); back up 820-846 in THE LOOP),
 *  bulbs (0..FEST_N the festoon bulbs lit, one after another 506-516 left -> right; all off again 818-830 right -> left), lantern (0..1 THE
 *  PAPER LANTERN's warm glow: on 507-512, off 818-826), click (envelope ON 506 (+ a softer one ON 818): the "click"), hum (0..1 the warm hum) */
export const lanternAt = (t: number) => {
  const f = t * FPS;
  if (f < 361) return { dip: 0, bulbs: 0, lantern: 0, click: 0, hum: 0 };
  if (f < 664) {
    const lant = k1(f, [[507, 0], [512, 1]]);
    return { dip: k1(f, [[490, 0], [506, 1]]), bulbs: FEST_N * clamp01((f - 506) / 10), lantern: lant, click: wob(f, 506, 1, 4), hum: lant };
  }
  const off = k1(f, [[818, 0], [826, 1]]);
  return { dip: 1 - k1(f, [[820, 0], [846, 1]]), bulbs: FEST_N * (1 - clamp01((f - 818) / 12)), lantern: 1 - off, click: wob(f, 818, 0.6, 4), hum: 1 - off };
};
/** THE SUN DISC (a: the yard sky; world's sun sprite through looks): up (0..1: 1 = frame 0's low sun over the hills, 0 = behind the crest) */
export const sunAt = (t: number) => ({ up: 1 - lanternAt(t).dip });
/** THE "MAGNET SCORE: 100" CARD (shot 3; ov_score SCORE_SCR): card (the card's scale: SETTLED exactly 1 from 548 (ON "score" 549), held to
 *  660, out 660-664), value (ALWAYS 100: it never changes), roll (0..1 the digits TRY to roll like a slot machine 555-565 (numbers wobbling,
 *  never landing)), clunk (envelope ON "change" 565: the digits CLUNK back to 100 + a shake), tick (envelope: a stuck tick ON 604 (the years)
 *  + 644 (the showers): a tiny jolt, still 100) */
export const scoreAt = (t: number) => {
  const f = t * FPS;
  if (f < 361 || f >= 664) return { card: 0, value: 100, roll: 0, clunk: 0, tick: 0 };
  return { card: labelAt(f, 549, 660, 4), value: 100, roll: k1(f, [[555, 0], [558, 1], [563, 1], [565, 0]]), clunk: wob(f, 565, 1, 5), tick: Math.max(wob(f, 604, 1, 5), wob(f, 644, 1, 5)) };
};
/** THE CALENDAR (shot 3; b: a chunky cute flip calendar standing on THE DRUM TABLE at CAL_C, its pages flying off): on (0..1 pops onto the
 *  table 584-588, out (poof) 616-622), flip (0..12 pages flipped + flown off 590-614: each page a SEASON ICON (sun / leaf / snowflake / flower;
 *  no text, no numbers) that flutters away screen-right + up, never toward a face), label ("YEARS": SETTLED exactly 1 from 599 (ON "years"
 *  600), held to 618, out 618-622), grow (0..1 BEAN's hair a little messier + longer: the cartoon time-lapse 592-614, back 616-624) */
export const calendarAt = (t: number) => {
  const f = t * FPS;
  if (f < 361 || f >= 664) return { on: 0, flip: 0, label: 0, grow: 0 };
  return { on: k1(f, [[584, 0], [587, 1.08], [588, 1], [616, 1], [622, 0]]), flip: 12 * k1(f, [[590, 0], [614, 1]]), label: labelAt(f, 600, 618, 4),
    grow: k1(f, [[592, 0], [614, 1], [616, 1], [624, 0]]) };
};
/** THE SOAP-BUBBLE "SHOWER" (shot 3; cast THE HELPER + the bucket, fx the bubbles, ov_labels "SHOWERS"): helper (0..1 the helper blob
 *  waddles in from screen-left to HELPER_C 614-624, out again 650-662), lift (0..1 it hops onto its little round stool + raises the BUCKET above
 *  its own head 622-630: both mittens on the bucket's sides, its body beside BEAN's chair, never behind his hips), tip (0..1 the bucket TIPS
 *  toward BEAN 630-636: a gush of round SOAP BUBBLES arcs from its lip (BUCKET_TIP) over his head ON "showers" 635), foam (0..1 bubbles all over BEAN (fully clothed, hair on, his face clear) 634-652, popping away 652-662), label
 *  ("SHOWERS": SETTLED exactly 1 from 634 (ON 635), held to 654, out 654-658), drip (0..1 a few soapy drips + a soaked deadpan 640-662) */
export const bubblesAt = (t: number) => {
  const f = t * FPS;
  if (f < 361 || f >= 664) return { helper: 0, lift: 0, tip: 0, foam: 0, label: 0, drip: 0 };
  return { helper: k1(f, [[614, 0], [624, 1], [650, 1], [662, 0]]), lift: k1(f, [[622, 0], [630, 1], [642, 1], [650, 0]]), tip: k1(f, [[630, 0], [636, 1], [642, 1], [648, 0]]),
    foam: k1(f, [[634, 0], [640, 1], [652, 1], [662, 0]]), label: labelAt(f, 635, 654, 4), drip: k1(f, [[640, 0], [646, 1], [656, 1], [662, 0]]) };
};
/** THE CROWN (shot 4; cast draws it (in the formation, then on BEAN's hair), fx its sparkles + THE CROWN POOF, ov_labels "MAGNET"): on (1
 *  664-820), carry (0..1 the V formation flies in from above screen-right to over his head 664-676), lower (0..1 lowered onto his hair 676-686:
 *  SEATED exactly at CROWN_SEAT from 686), seat (1 from 686: resting on his hair, riding his head (the nod)), sparkle (envelope ON 686 + ON
 *  "magnet" 732), poof (0..1 816-824: the crown poofs away in a small LIGHT cloud; gone (on 0) from 820 under it), label ("MAGNET" tag: SETTLED
 *  exactly 1 from 685 (ON 686), held to 744, out 744-750) */
export const crownAt = (t: number) => {
  const f = t * FPS;
  if (f < 664) return { on: 0, carry: 0, lower: 0, seat: 0, sparkle: 0, poof: 0, label: 0 };
  return { on: f < 816 ? 1 : 0, carry: k1(f, [[664, 0], [676, 1]]), lower: k1(f, [[676, 0], [686, 1]]), seat: f >= 686 ? 1 : 0,
    sparkle: Math.max(wob(f, 686, 1, 6), wob(f, 732, 1, 6)), poof: k1(f, [[816, 0], [824, 1]]), label: labelAt(f, 686, 744) };
};
/** THE CHEER + THE ACCEPTANCE (shot 4, THE MEME; cast both friends): nod (-1..1 BEAN's ONE slow deadpan NOD 690-702), palms (0..1 BEAN's
 *  "whatever": both OPEN palms up at SHOULDER height, short bent sleeved arms, palms facing out, never above his head, never across his face:
 *  up 694-702, held to 740, down to chest height 740-752), clap (0..1 PAL's clap-cheer: open mittens at CHEST height 688-746), beat (0..1 the
 *  clap envelope: one clap ON every beat (beatPh) while clap > 0), wave (0..1 PAL's hello wave in FOLLOW: an OPEN mitten at shoulder height
 *  770-792) */
export const cheerAt = (t: number) => {
  const f = t * FPS;
  if (f < 664) return { nod: 0, palms: 0, clap: 0, beat: 0, wave: 0 };
  const clap = k1(f, [[688, 0], [692, 1], [740, 1], [746, 0]]);
  return { nod: f > 690 && f < 702 ? Math.sin(((f - 690) / 12) * Math.PI) : 0, palms: k1(f, [[694, 0], [702, 1], [740, 1], [752, 0]]), clap,
    beat: clap * Math.max(0, 1 - beatPh(f) * 4), wave: k1(f, [[770, 0], [774, 1], [786, 1], [792, 0]]) };
};
/** THE WATERMELON SLICES (cast: held in both mittens at CHEST height; a flat red half-moon slice with a green rind + black seeds, no stick;
 *  set down = lying flat on THE DRUM TABLE): bean (0..1 BEAN holds his: frame 0 = 1; set down on the drum table 538-546 (his mittens free for
 *  the score / bubbles / crown beats), back up in his hands 828-846 = frame 0), pal (0..1 PAL holds his: frame 0 = 1; set down 686-692 for the
 *  claps, back up 826-842), palBite (0..1 PAL's happy closed-mouth munch: loop-safe chew cycSin(f, 1) in shot 1 + after THE LOOP's return) */
export const melonAt = (t: number) => {
  const f = t * FPS;
  const bean = f < 538 ? 1 : f < 664 ? 1 - k1(f, [[538, 0], [546, 1]]) : k1(f, [[828, 0], [846, 1]]);
  const pal = f < 686 ? 1 : 1 - k1(f, [[686, 0], [692, 1]]) + k1(f, [[826, 0], [842, 1]]);
  const munch = f < 108 || f >= 846 ? 0.5 + 0.5 * cycSin(f, 1) : 0;
  return { bean, pal: Math.min(1, pal), palBite: munch };
};
/** FOLLOW + THE LOOP (shot 4; cast BEAN's sign, fx the sparkle + THE POOF): sign (0..1.08 the FOLLOW sign rises 756-762 (board + pole ONE piece
 *  scaling about his RIGHT fist at CHEST height; the board above / screen-LEFT of his head at FOLLOW_C, never over a face); SETTLED 1 from 762
 *  (before "Follow" 763); held to 812; GONE (board + pole together) from 813 under THE POOF), sparkle (envelope ON 760), grin (0..1 a proud grin
 *  under his crown 756-818), nod (-1..1 a little nod 766-782), poof (0..1 ONE round LIGHT poof cloud over the whole sign 812-822: fully opaque
 *  over the sign at 812-813, then bursting into soft filled puffs), reset (0..1 the faces + melons ease back to frame 0's 826-846) */
export const followAt = (t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, sparkle: 0, grin: 0, nod: 0, poof: 0, reset: 0 };
  if (f < 664) return Z;
  return { sign: f < 756 || f >= 813 ? 0 : k1(f, [[756, 0], [760, 1.08], [762, 1]]), sparkle: wob(f, 760, 1, 5),
    grin: k1(f, [[756, 0], [762, 1], [810, 1], [818, 0]]), nod: f > 766 && f < 782 ? Math.sin(((f - 766) / 16) * Math.PI * 2) * 0.5 : 0,
    poof: f < 813 ? 0 : k1(f, [[813, 0], [822, 1]]), reset: k1(f, [[826, 0], [846, 1]]) };
};
/** BEAN's face moods per line (cast; yard shots; one feeling per line): annoyed (THE DEADPAN-ANNOYED face: heavy half lids, one brow down, a
 *  flat mouth pulled down at one corner, a side-eye at the bugs: ON at frame 0 (the hook), held to 70, out 70-76; THE LOOP: back on 826-846 =
 *  1 at 854 == 0), who (= youAt.look), sniff (0..1 puzzled, glancing down at the puffs on his collar 376-472), wonder (0..1 looking up at the
 *  bulbs, eyes wide 504-532), deadpan (0..1 the flat knowing look 538-664 (the score that never changes)), soaked (0..1 = bubblesAt.drip: eyes
 *  squeezed calm, deadpan under the bubbles), resigned (0..1 THE MEME: accepting fate 664-756: calm half lids, a tiny wry smile), grin (=
 *  followAt.grin) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS;
  const ann = f < 108 ? k1(f, [[0, 1], [70, 1], [76, 0]]) : f >= 820 ? k1(f, [[826, 0], [846, 1]]) : 0;
  return { annoyed: ann, who: youAt(t).look, sniff: f >= 361 && f < 664 ? k1(f, [[376, 0], [382, 1], [466, 1], [472, 0]]) : 0,
    wonder: f >= 361 && f < 664 ? k1(f, [[504, 0], [508, 1], [526, 1], [532, 0]]) : 0, deadpan: f >= 361 && f < 664 ? k1(f, [[538, 0], [544, 1]]) * (1 - bubblesAt(t).drip) : 0,
    soaked: bubblesAt(t).drip, resigned: f >= 664 ? k1(f, [[664, 1], [748, 1], [756, 0]]) : 0, grin: followAt(t).grin };
};
/** PAL's face moods (cast): smug (0..1 the chill bug-free grin: frame 0 = 1, held to 108; THE LOOP back on 826-846), wonder (= the bulbs
 *  504-532), cheer (= cheerAt.clap: a big happy closed grin), wave (= cheerAt.wave) */
export const palMoodAt = (t: number) => {
  const f = t * FPS;
  return { smug: f < 108 ? 1 : f >= 820 ? k1(f, [[826, 0], [846, 1]]) : 0, wonder: beanMoodAt(t).wonder, cheer: cheerAt(t).clap, wave: cheerAt(t).wave };
};
/** THE SMELL-PUFF WIPE (ov_wipe.tsx overlay, global frame; the cut 361 happens under full cover): grow (0..1 soft round cream-yellow SMELL
 *  PUFFS (a warm golden rim light, a soft peach shade underneath; never dark, never tubes) billow in from the left sleeve's spot (x0, y0 =
 *  WIPE_SCR) to cover the whole frame 352-358), cover (0..1: 1 over 358-365), open (0..1 the puffs PART from the centre 365-371, revealing BEAN's
 *  shoulder in the yard), drift (the puffs' slow billow). Outside 352-371: nothing. */
export const wipeAt = (f: number) => {
  const on = f >= 352 && f < 371, grow = smooth((f - 352) / 6), open = smooth((f - 365) / 6);
  return { on, grow: on ? grow : 0, open: on ? open : 0, cover: !on ? 0 : f < 358 ? grow : f < 365 ? 1 : 1 - open, drift: (f - 352) * 0.05, x0: WIPE_SCR[0], y0: WIPE_SCR[1] };
};
/** THE OVERLAY LABELS (ov_labels.tsx / ov_stamp.tsx / ov_score.tsx; global frame): you ("YOU" YOU_SCR), stamp ("x100" STAMP_SCR), cheese
 *  ("CHEESY ACID" CHEESE_SCR), score (THE "MAGNET SCORE 100" card SCORE_SCR), years ("YEARS" YEARS_SCR), showers ("SHOWERS" SHOWERS_SCR),
 *  magnet ("MAGNET" MAGNET_SCR) */
export const labelsAt = (t: number) => ({ you: youAt(t).sign, stamp: stampAt(t), cheese: cheeseAt(t).label, score: scoreAt(t).card, years: calendarAt(t).label,
  showers: bubblesAt(t).label, magnet: crownAt(t).label });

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
/** "Mosquito"'s things. BEAN: a cosy coral SWEATSHIRT (shirt / shirtDk, cream cuffs cuff), navy shorts (shorts / shortsDk), cream knee socks
 *  (sock); PAL: a mint long-sleeved tee (palShirt / palShirtDk), curly ginger hair (palHair / palHairDk), olive shorts (palShorts); THE
 *  WATERMELON (melon / melonDk / rind / rindDk / seed). THE YARD: the lawn (grass / grassDk / grassHi), THE BLANKET (gingham blanket /
 *  blanketB / blanketDk), THE LAWN CHAIRS (chairA / chairB stripes, chairFrame: FLAT armrests + SOLID side panels), THE DRUM TABLE (drum /
 *  drumDk), the lemonade cups (cup / lemonade), the basket (basket / basketDk), the fence + hedges (fence / fenceDk / hedge / hedgeDk), the
 *  tree (bark / leaf / leafDk), the hills (hillNear / hillFar / hillHaze), THE FESTOON (bulbOff / bulbOn / bulbGlow, festLine: high above the
 *  heads), THE PAPER LANTERN (lantern / lanternDk / lanternGlow). THE LAB: walls (labWall / labWallDk), the checker floor (labFloorA /
 *  labFloorB), shelves + flasks (shelf / flaskA / flaskB / flaskC), THE ROUND WINDOW (labFrame + the painted view), THE CHOICE BOX (box /
 *  boxDk / boxTrim / boxInside / boxText), the laundry line (line / peg), THE SOCKS (sockA / sockB / sockStripe2), THE SLEEVES (sleeveL /
 *  sleeveR / sleeveDk), THE START JAR (jar / jarLid), THE BIG BUTTON (button / buttonDk), THE TALLY BOARD (board / boardDk / lampOff /
 *  lampOn). THE CAST: THE MOSQUITOES (bug / bugDk / bugFuzz / bugWing / bugNose pink dot / bugLeg), DOC (doc blob / docDk / coat / coatDk /
 *  goggle / goggleRim), THE HELPER (helper / helperDk / hat / hatBand), THE BUCKET (bucket / bucketDk / bucketRim), THE CROWN (crown /
 *  crownDk / gem), the tiny UMBRELLAS (umbA / umbB / umbC). FX: smell puffs (smell / smellDk / smellHi), cheese icons (cheese / cheeseDk /
 *  cheeseHole), stink squiggles (stink), soap bubbles (bubble / bubbleHi / bubbleRim), hearts (heartFx), sparkles. OVERLAYS: labels (labelBg
 *  / labelInk / labelRim), "YOU" (youBg / youInk), "x100" (stampRed / stampInk), "CHEESY ACID" (cheeseTag / cheeseInk), THE SCORE CARD
 *  (scoreBg / scoreInk / scoreRim / scoreNum), "YEARS" / "SHOWERS" (tagBg / tagInk), "MAGNET" (magnetTag / magnetInk), THE SMELL-PUFF WIPE
 *  (wipeA cream / wipeB yellow / wipeShade peach / wipeRim gold). The FOLLOW sign = the pink pill. */
export const MQ_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#bfe8ff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", poof: "#ffffff", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a",
  // BEAN + PAL
  shirt: "#ff8a6a", shirtDk: "#d05a4a", cuff: "#fff4e4", shorts: "#3a4a7a", shortsDk: "#24305a", sock: "#fff4e4",
  palShirt: "#8ee0c0", palShirtDk: "#4aa888", palHair: "#e8803a", palHairDk: "#b0502a", palShorts: "#6a7a3a",
  melon: "#ff5a6a", melonDk: "#d83a4a", rind: "#5ab84a", rindDk: "#3a8a3a", seed: "#241726",
  // THE YARD
  grass: "#8ac85a", grassDk: "#5a9a4a", grassHi: "#c8e88a", blanket: "#ff7a7a", blanketB: "#fff4ec", blanketDk: "#c84a5a",
  chairA: "#5ab8e8", chairB: "#fff4ec", chairFrame: "#e8c88a", drum: "#f4d0a0", drumDk: "#c89a6a", cup: "#ffffff", lemonade: "#fff08a",
  basket: "#d8a060", basketDk: "#a86a3a", fence: "#fff0dc", fenceDk: "#c8b49a", hedge: "#4a9a5a", hedgeDk: "#2e6e44",
  bark: "#8a5a3a", leaf: "#5aa84a", leafDk: "#3a7a3a", hillNear: "#7ab05a", hillFar: "#a8a8c8", hillHaze: "#f0c8a8",
  bulbOff: "#e8e0d0", bulbOn: "#fff0b0", bulbGlow: "#ffc870", festLine: "#5a4a5a", lantern: "#ffb05a", lanternDk: "#d8783a", lanternGlow: "#ffd890",
  // THE LAB
  labWall: "#c8ecdc", labWallDk: "#94c4b0", labFloorA: "#f4ecdc", labFloorB: "#d8e8e0", shelf: "#e8c88a", flaskA: "#8ad0ff", flaskB: "#ffb0d0", flaskC: "#c8f08a",
  labFrame: "#fff4e4", box: "#9ee0c8", boxDk: "#5aa890", boxTrim: "#fff4e4", boxInside: "#fff8e8", boxText: "#2a1c3a", line: "#8a7a6a", peg: "#ffd23a",
  sockA: "#fff4ec", sockB: "#ffd0a0", sockStripe2: "#5ab8e8", sleeveL: "#ffb8c8", sleeveR: "#b8d8ff", sleeveDk: "#a8a0c0",
  jar: "#e8f8ff", jarLid: "#ff8a6a", button: "#ff5a5a", buttonDk: "#b82a3a", board: "#3a4a6a", boardDk: "#24304a", lampOff: "#5a6a8a", lampOn: "#ff6a8a",
  // THE CAST
  bug: "#b8a8d0", bugDk: "#7a6a98", bugFuzz: "#e0d4f0", bugWing: "#e8f4ff", bugNose: "#ff8aa8", bugLeg: "#5a4a6a",
  doc: "#ffd8a8", docDk: "#d8a070", coat: "#ffffff", coatDk: "#c8d0e0", goggle: "#bfe8ff", goggleRim: "#5a6a8a",
  helper: "#ffc0d8", helperDk: "#d888a8", hat: "#ffe08a", hatBand: "#5ab8e8", bucket: "#6ab8f0", bucketDk: "#3a80c0", bucketRim: "#d8ecff",
  crown: "#ffd23a", crownDk: "#c8902a", gem: "#ff5a8a", umbA: "#ff6a8a", umbB: "#ffd23a", umbC: "#6ad0ff",
  // FX + OVERLAYS
  smell: "#fff2c0", smellDk: "#f0c870", smellHi: "#ffffff", cheese: "#ffd23a", cheeseDk: "#e0a020", cheeseHole: "#f0b830", stink: "#b8d870",
  bubble: "#e8f6ff", bubbleHi: "#ffffff", bubbleRim: "#9ac8f0", heartFx: "#ff5a8a",
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", youBg: "#ffd23a", youInk: "#241726", cheeseTag: "#ffd23a", cheeseInk: "#2a1c3a",
  scoreBg: "#fff4dc", scoreInk: "#2a1c3a", scoreRim: "#ff5a8a", scoreNum: "#e0242a", tagBg: "#fff4dc", tagInk: "#2a1c3a", magnetTag: "#ffd23a", magnetInk: "#2a1c3a",
  wipeA: "#fff8e0", wipeB: "#ffe8a0", wipeShade: "#f8d0b0", wipeRim: "#ffc870", puff: "#e8e4ec",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = MQ_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key words: favorite person 23-34 (C1hook STILL 0-52), (THE PUSH 52-72) you 80 (C1you STILL 72-108) |
// (C2lab STILL 108-152, glide 152-172) worn socks 178-187, sorry sleeves 219-229, a hundred times 285-300 (C2score STILL 172-361; THE WIPE
// 352-371) | skin smell 372-380, cheesy acid 450-461 (C3skin STILL 361-478) | (THE TURN glide 478-498) Now 506 (C3turn STILL 498-525) |
// (glide 525-543) score doesn't change 549-565, years 600, showers 635 (C3score STILL 543-664) | mosquito magnet 674-686 + 719-732 (C4crown
// STILL 664-744) | (glide 744-762) Follow 763 (C4follow STILL 762-820) | THE LOOP glide 820-850 -> C1hook -> frame 0.
// ---- shots 1, 3, 4: THE YARD (looking toward -z; the watermark corner = plain sky / tree canopy, never the sun, a bulb or a label) ----
const Yd2 = (x: number, y: number, z: number): V3 => at(YARD, x, y, z);
const Lb2 = (x: number, y: number, z: number): V3 => at(LAB, x, y, z);
// C1hook (0-108, 850-854): frame 0 + THE LOOP's landing: both friends in their lawn chairs (faces whole), BEAN's bug cloud, the low SUN DISC
// over the hills between them; every face + the sun below HOOK_CLEAR_Y.
const C1hook = (f: number, d = 0) => K(f, Yd2(0.06, 1.5, 4.5 - 0.0003 * d), Yd2(0.06, 1.36, -0.3), 50);
// C1you (72-108): THE PUSH onto BEAN (screen-right, face whole, PAL out of frame) leaving the left half free for the "YOU" arrow (YOU_SCR)
const C1you = (f: number, d = 0) => K(f, Yd2(-0.8, 1.32, 3.5 - 0.0003 * d), Yd2(-1.0, 1.32, -0.2), 48);
// ---- shot 2: THE LAB (looking toward -z at THE CHOICE BOX; the watermark corner = plain lab wall) ----
// C2lab (108-152, an establishing WIDE; glide 152-172 -> C2score for "worn socks" 178 .. "hundred" 289): DOC (screen-left) + THE CHOICE BOX whole (both round windows, THE START JAR, the button), the round lab window's sun
const C2lab = (f: number, d = 0) => K(f, Lb2(-0.36, 1.6, 4.9 - 0.0003 * d), Lb2(-0.36, 1.35, -0.8), 70);
// C2score (172-361): closer on the two round windows (the pile vs the lonely sleeve) + THE TALLY BOARD above, the x100 stamp up top
const C2score = (f: number, d = 0) => K(f, Lb2(0, 1.98, 3.0 - 0.0003 * d), Lb2(0, 1.92, -0.8), 50);
// C3skin (361-478): close on BEAN's shoulder + collar + his mitten holding the melon at chest height, his face in frame (puzzled), the puffs
// rising, the bugs sniffing; "CHEESY ACID" up top screen-right
const C3skin = (f: number, d = 0) => K(f, Yd2(-0.26, 1.44, 2.25 - 0.0003 * d), Yd2(-0.36, 1.4, 0), 46);
// C3turn (498-525): WIDE: both friends, the festoon over them, the tree + lantern screen-left, the hill with the dipping sun between them
const C3turn = (f: number, d = 0) => K(f, Yd2(-0.25, 1.5, 5.4 - 0.0003 * d), Yd2(-0.35, 1.62, -1.0), 56);
// C3score (543-664): BEAN chest-up + the drum table (THE CALENDAR) screen-right of him, room above his head for the score card, the helper's
// entry screen-left
const C3score = (f: number, d = 0) => K(f, Yd2(-0.76, 1.6, 3.4 - 0.0003 * d), Yd2(-0.76, 1.6, -0.2), 58);
// C4crown (664-744): BEAN + PAL medium-wide, room above BEAN's head for the V formation + the crown, the bulbs glowing above
const C4crown = (f: number, d = 0) => K(f, Yd2(0.06, 1.5, 4.4 - 0.0003 * d), Yd2(0.06, 1.42, -0.2), 52);
// C4follow (762-820): a touch wider + left: the FOLLOW board whole above / screen-left of BEAN's head (clear of the left edge + the watermark)
const C4follow = (f: number, d = 0) => K(f, Yd2(-0.34, 1.5, 5.0 - 0.0003 * d), Yd2(-0.36, 1.42, -0.2), 56);
export const CAMS: Record<number, CK[]> = {
  // (a PUNCH-IN cut 61 -> 62: PAL never slides out through the frame edge)
  1: [C1hook(0), C1hook(61, 61), C1you(62), C1you(108, 46)],
  2: [C2lab(108), C2lab(152, 44), C2score(172), C2score(361, 189)],
  // (THE TURN: a clean cut 485 -> 486 to the still wide C3turn (PAL never slides in through the frame edge); the sun dips 490-506 on it)
  3: [C3skin(361), C3skin(485, 124), C3turn(486), C3turn(525, 39), C3score(543), C3score(664, 121)],
  4: [C4crown(664), C4crown(744, 80), C4follow(762), C4follow(820, 58), C1hook(850), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the x100 slam 288, the bucket dump 635, the crown landing 686). Never at the loop. */
const KICKS: [number, number][] = [[288, 0.0003], [635, 0.0003], [686, 0.00025]];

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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends
// (854 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [107, 0.035], [108, 0.03], [360, 0.03], [361, 0.045], [485, 0.045], [486, 0.035], [525, 0.035], [543, 0.04],
  [663, 0.04], [664, 0.035], [744, 0.035], [762, 0.035], [820, 0.035], [850, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
