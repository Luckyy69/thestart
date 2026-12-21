// "Rainsmell" (YOU CAN SMELL RAIN: you smell rain before it even hits you; dark clouds roll in, you take one sniff and you just know. THE
// TWIST: that smell isn't the rain. It's made by tiny BACTERIA in the dirt (geosmin; the smell itself was named "petrichor" by Bear & Thomas
// 1964, Nature 201: 993); when raindrops smack the ground they fling it into the air in tiny BUBBLES (Joung & Buie 2015, Nature Communications
// 6: 6083: drops hitting porous dry soil trap air bubbles that burst up as aerosols); and your nose is crazy good at it (geosmin ~5 parts per
// trillion), better than a shark smelling blood (~1 part per million). Ends with a direct question: "Has this happened to you? Tell me
// below!"): Bean Stories short, timed to ~/rainsmell-short/voice/words.json (74 words, the last word "below!" ends 25.63 s = frame 769;
// voice.wav 25.78 s; the 0.8 s pause is already in the voice before "Now the weird part" ("know." ends 222 -> "Now" 270)). NARRATOR "Jeremy"
// (the energetic young male voice): the edit matches his punch (snappy beats, BIG reactions, every gag ON its word).
// TOTAL 804 frames (26.8 s) = the voice + a ~1.2 s loop tail (the comment bubble pops away, the rain stops, the storm bank parts off the sun,
// gold floods back, the camera pushes back into the frame-0 close-up of BEAN mid-sniff = frame 0). The mix is exactly MIX_SAMPLES = 1286400
// samples at 48 kHz.
//
// THE NEW FORMAT (after "Lemon", "Step", "Tongue", "Tripback", "Happytears", "Callname", "Slowtime"; it must NOT look like the cafe, the market,
// the stairway, the bookshop, the country road, the shelter yard, the beach boardwalk or the city park): a NEW place (a hillside VEGETABLE
// GARDEN (an allotment) at GOLDEN HOUR with a storm approaching: dry dusty brown soil in chunky ROUNDED raised beds of wooden planks, round
// CABBAGES, round PUMPKINS, round TOMATO BUSHES (no stakes, no canes), a small round-roofed garden SHED with a round window (no text), a round
// GREENHOUSE dome glinting, rolling hills + a little village of rounded houses far below, THE LOW SUN DISC in the west under a HUGE dramatic
// round-billowed STORM CLOUD BANK rolling in from the other side (deep blue-violet with bright gold-lit edges), long shadows, haze, round dust
// puffs in the breeze), a PUNCHY first 3 s (motion from frame 0: tight on BEAN's face, eyes closed blissfully MID-SNIFF, his nose wiggling,
// round gold-green SCENT SWIRLS flowing INTO his nose, the giant storm bank glowing behind him, the camera pushing in), NO FOLLOW SIGN, a
// COMMENT-BUBBLE ending ("HAPPENED / TO YOU?" + a DRAWN round raindrop + round nose-swirl icon, "TELL ME" + a bouncing round chevron).
// Maximum relatability: everyone has smelled rain coming.
//
// ===================== THE CHANNEL STANDARD ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Rainsmell.tsx): "YOU CAN / SMELL / RAIN" ("RAIN" yellow). FULLY VISIBLE ON FRAME 0
//   (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> ~HOOK_BOTTOM), out by HOOK_OUT 75; RAIN punches ON
//   "rain" 23 (HOOK_PULSE, pulseBounce). In C1hook BEAN's face sits BELOW HOOK_CLEAR_Y. Captions OFF 0-76 (CAP_OFF).
// 2 SHORT: 26.8 s, 4 shots, 3 HARD cuts (100 "Dark" (THE STORM ROLLS IN + THE SNIFF + I KNOW), 270 "Now" (THE TURN: the bank swallows the sun,
//   the first drops + THE PEAK: DOWN IN THE DIRT), 695 "Has" (THE QUESTION)), every gag on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You can smell rain... before it even hits you!"), the scene ("Dark clouds roll in. You take one sniff...
//   and you just know."), ONE twist ("Now the weird part. That smell isn't the rain. It's made by tiny bacteria in the dirt! When raindrops
//   smack the ground, they fling it into the air in tiny bubbles. And your nose is crazy good at it... better than a shark smelling blood!"),
//   the question ("Has this happened to you? Tell me below!").
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("smell rain" 11-23 (the hook's slow push-in), "dark clouds roll in"
//   100-134, "one sniff" 162-168, "you just know" 200-205, "isn't the rain" 346-360, "tiny bacteria in the dirt" 397-432, "raindrops smack the
//   ground" 459-487, "tiny bubbles" 543-554, "crazy good" 595-622, "better than a shark" 634-674, "happened to you" 706-720, "tell me below"
//   737-749). Glides >= 16 frames, eased, never a whip, never through a prop / character. THE LOOP: 804 flows into 0 (the camera pushes back
//   in to C1hookTop, no cut).
// 3 LIGHT golden hour in THE GARDEN: "golden" (a LOW warm SUN DISC in the west, a little left of centre behind BEAN, long warm shadows across
//   the dusty soil toward the lens, cool BLUE shade under the beds + the shed, warm haze over the hills, THE STORM BANK on the right glowing
//   deep blue-violet with bright GOLD-lit billow edges) -> "Now the weird part" 270 (C3turn STILL, THE CAUSE IN FRAME): the storm bank's
//   leading edge SLIDES OVER THE SUN (stormAt / sunCoverAt 270-284: we SEE it swallow the disc, a bright gold rim on the cloud edge) and the
//   FIRST big round raindrops plop into the dust with round dust puffs (dropsAt 276-300) -> the garden turns cool BLUE-VIOLET with soft rain
//   (look "golden" -> "rain" 272-292; still bright + colourful, never dark) -> rain through the meme + the question -> THE LOOP: the rain eases
//   off (762-786), the bank parts off the sun (766-792), gold floods back ("rain" -> "golden" 768-792) = frame 0.
// 4 FACES one feeling per line (frame 0: eyes closed BLISSFULLY mid-sniff, the nose wiggling, nostrils flared (two small round dots), the
//   scent swirls flowing INTO the nose: "ahh..." // the reveal: BEAN opens his eyes, a dreamy smile; PAL beside him, deadpan // "dark clouds
//   roll in": both look at the sky, BEAN delighted, PAL deadpan // "one sniff": THE BIG SNIFF (eyes shut, nose wiggling hard, the swirls
//   rushing in) // "you just know": BEAN's SMUG knowing face (half-lidded, a closed smirk, one brow up, a sparkle) + "I KNOW!"; PAL looks up at
//   the sky, deadpan, then sniffs too (eyebrows up: "...huh, yeah") // the turn: both look up as the drops plop // the meme: BEAN curious,
//   looking up at the bubble; PAL deadpan -> impressed // "crazy good": BEAN sniffs PROUDLY (nose up) // "better than a shark": BEAN beams //
//   the ask: BEAN + PAL in gentle rain into the lens, BEAN a big blissful grin, round drops bouncing off their heads / PAL's hat).
//   THE MEME ONLY at the peak (325-690): "DOWN IN THE DIRT" (thoughtAt / soilAt / bacteriaAt / bigDropAt / bubblesAt / meterAt / sharkAt): a
//   big round ZOOM-IN BUBBLE (a magnifier view joined to the soil between BEAN + PAL by round dots) shows a magnified CROSS-SECTION of the dry
//   soil like a cozy underground city: cute tiny round green BACTERIA blobs (little round eyes, happy, mouths closed) puffing round
//   greenish-gold SMELL PUFFS that collect in the soil's round AIR POCKETS ("BACTERIA!" ON "bacteria" 408); then ONE GIANT cartoon RAINDROP
//   lands like a cannonball ("SPLASH!" ON "smack" 473), the soil wobbles and a FOUNTAIN of tiny round BUBBLES shoots up, each bubble pops into
//   a round scent swirl that drifts up and away ("BUBBLES!" ON "bubbles" 554); then a SPLIT COMPARISON: BEAN's nose with a round SNIFF-O-METER
//   dial (no text on it) maxing out vs a cute cartoon SHARK (round, friendly, a CLOSED smiling mouth, NO teeth ever, round eyes) with its own
//   dial lagging behind; the shark looks impressed ("BETTER THAN / A SHARK" ON "better" 634). NEW vs every earlier short (checked
//   src/videos/*: thought bubbles of a drop tower + brain photo stack (slowtime), a sorter + VIP stamp (callname), gauges (alarm, blush,
//   happytears), filing cabinets (name): never a soil cross-section, never bacteria, never a raindrop cannonball, never a shark).
// Every character GENERIC: BEAN (messy brown hair, his normal RED cartoon nose, CUTE DOT EYES; casual garden clothes: a warm yellow light
//   LONG-SLEEVED tee with white cuffs, navy knee shorts (ONE flat block), round red sneakers); PAL (THE GARDENER: a round straw SUN HAT, green
//   OVERALLS (one flat straight-sided trouser block, round bib), a cream long-sleeved shirt under them, round brown boots); THE BACTERIA (tiny
//   round green blobs, round eyes, closed smiles); THE SHARK (round, soft blue-grey, round eyes, a closed smile, NO teeth). Never tall capsules.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding: SLOWTIME_QA (PAL's face cut at the frame edge on exits + reveals; held
//   things beside the face; falling arms read as fist lumps at head height; slow-mo reading as paused; labels over the sun), CALLNAME_QA (shorts
//   / trousers = ONE flat straight-sided block, never two round lobes at crotch height; a wave = one bent arm with an OPEN palm, never a
//   straight sideways arm with a fist; puffs never over faces; nobody behind another's hips; nothing pole-like at hip height; flat towels never
//   thin bars), HAPPYTEARS_QA, STEP_QA, TRIPBACK_QA, TONGUE_QA, LEMON_QA): NO hand pose may read as an obscene gesture in ANY frame (never a
//   lone upright digit, NO thumbs-up, no bumps or thumb nubs on fists, no raised lone mitten, no claws, NO POINTING; blends included; every arm
//   turn uses safeTurn / shortest-path blends). OPEN four-lobe palms (the bump-free mitten) / smooth fists only; no straight sideways arm ending
//   in a fist. Arms SHORT, BENT, SLEEVED (no long upright arm tubes); arms never cross faces. HANDS NEVER AT THE FACE OR THE NOSE: THE SNIFF is
//   shown with the NOSE ALONE (the nose wiggles, the nostrils flare as two small round dots, round scent swirls flow INTO the nose, the eyes
//   close blissfully), never a hand near the nose. Hands NEVER in front of the lower belly, hips or crotch (anyone). REST = arms hanging relaxed
//   at the sides, short + bent; NEVER two round fists / shapes side by side at chest OR crotch height. NOBODY HOLDS ANYTHING. NO TOOLS (no
//   rakes, hoes, spades, hoses, watering cans, stakes, canes, fence posts, sticks: every stick / tube shape is banned; plants are ROUND bushes).
//   EVERYONE STANDS: NO kneeling, NO sitting. LEGS short, chunky, ROUND shoes / boots; SHORTS / OVERALL TROUSERS = one flat straight-sided
//   block. NO TONGUE. NO OPEN MOUTH showing its inside (a shocked mouth = a small round "o" with a dark fill only; the shark's mouth = a CLOSED
//   smile, NO teeth). No tube / worm / streak fx; no bar / line ticks: motion = ROUND puffs, round rings only. RAIN = ROUND drops (teardrop /
//   round), NEVER streak lines. No ropes, cables, nets, hoses. No smoking / alcohol / drinks. No brands, no logos, no readable text except the
//   labels. NO BLOOD anywhere (the shark comparison is ONLY the two dials; no red liquid). NOTHING stick-, knob- or tube-shaped at belly / hip
//   height near anyone. No character directly behind another's hips. Faces (BEAN, PAL) never cropped (whole head in close-ups, through every
//   glide; PAL pops in AFTER the reveal glide + leaves BEFORE the loop glide); labels never over a face; max label width ~0.86 of the frame at
//   the PEAK of the pop (stack lines). Labels >= 6 % of the frame height and READABLE ON their key word ("STORM!" 111, "SNIFF" 168, "I KNOW!"
//   205, "NOT THE RAIN" 346, "BACTERIA!" 408, "SPLASH!" 473, "BUBBLES!" 554, "BETTER THAN / A SHARK" 634, "HAPPENED / TO YOU?" 706, "TELL ME"
//   737): SETTLED (no scaling, no motion blur) on the key-word frame. Slates / labels appear only after the camera LANDS. Watermark + captions
//   + hook text on (Rainsmell.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines (soft feathered pools
//   only), a VISIBLE light source: THE SUN DISC in the west (golden 0-284; swallowed by the bank 270-284 with a gold rim; back 766-792). No signs
//   on poles. No full-black frames (THE STORM STAYS BRIGHT AND COLOURFUL, never dark). Overlays exit with a swell + fade (exitK / ovOp: never a
//   lingering speck); overshoots stay 4 % inside the frame edges.
// World units metres. ONE PLACE:
//   GARDEN (0,0,0)  THE ALLOTMENT on a hillside (every shot): dusty soil paths at y 0 (flat where anyone stands), the lens mostly looking toward
//                   -z (the low western sun + the valley below); BEAN stands at BEAN_SPOT, PAL beside him on the screen-right at PAL_NEAR (a
//                   clear gap, a touch behind: never behind his hips). The raised beds sit around + behind them (never in front of a hip on
//                   screen), the shed back-left, the greenhouse back-right, the hill edge + the valley with the village beyond, the storm bank
//                   filling the right of the sky.
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF, WEF } from "./words";

export const FPS = 30;
export const TOTAL = 804;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1286400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const GARDEN: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Rainsmell.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM. BEAN's face sits below HOOK_CLEAR_Y while it shows
 *  (C1hook). RAIN punches on "rain" 23 (HOOK_PULSE, the bounce peaks ON 23). */
export const HOOK_LINES = ["YOU CAN", "SMELL", "*RAIN*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.rain - 2];
/** the pauses (frames, [a, b)): THE BREATH "know." -> "Now" (222-270: smug BEAN, PAL sniffs too, the cut 270), PAUSE1 "rain..." -> "before"
 *  (the pull-back glide starts), PAUSE2 "you!" -> "Dark" (the reveal holds; the cut 100), PAUSE3 "in." -> "You" (the glide in to C2sniff
 *  lands), PAUSE4 "part." -> "That" (the glide to C3meme), PAUSE5 "rain." -> "It's" (THE ZOOM BUBBLE pops), PAUSE6 "dirt!" -> "When" (the
 *  giant drop appears), PAUSE7 "it..." -> "better" (the dials hold), PAUSE8 "blood!" -> "Has" (the cut 695), PAUSE9 "you?" -> "Tell".
 *  CAP_OFF = captions hidden 0-76 (the hook text says it). */
export const PAUSE: [number, number] = [WEF.know, WF.now];
export const PAUSE1: [number, number] = [WEF.rain, WF.before];
export const PAUSE2: [number, number] = [WEF.you2, WF.dark];
export const PAUSE3: [number, number] = [WEF.in, WF.you3];
export const PAUSE4: [number, number] = [WEF.part, WF.that];
export const PAUSE5: [number, number] = [WEF.rain2, WF.its];
export const PAUSE6: [number, number] = [WEF.dirt, WF.when];
export const PAUSE7: [number, number] = [WEF.it3, WF.better];
export const PAUSE8: [number, number] = [WEF.blood, WF.has];
export const PAUSE9: [number, number] = [WEF.you5, WF.tell];
export const CAP_OFF: [number, number] = [0, 76];
/** THE LOOP grid: 804 frames = 1286400 samples = 60 beats x 21440 samples EXACTLY. LOOP_N = 30 whole idle cycles per loop (CYC_P = 26.8
 *  frames: breathing, the cabbages' sway, the dust drift, the haze); BEAT_P = CYC_P / 2 = 13.4 frames = 134.33 BPM (the bouncy groove for the
 *  energetic narrator), 60 beats per loop (frame 0 = a downbeat; beat b at sample b x 21440). Every periodic idle in a looping shot (1, 4) is
 *  cyc(f, k) (k whole, or a whole fraction of LOOP_N: 1/2, 1/3, 1/5, 1/6, 1/10, 1/15, 1/30) or is still at 0 and 804. Never use f % CYC_P. */
export const LOOP_N = 30;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (C1hookTop -> C1hook slow push-in 0-44 -> pull-back glide 46-64 -> C1reveal STILL 64-100; "golden"; HARD CUT 100) ----
  you: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: TIGHT on BEAN's face in the golden garden, eyes closed BLISSFULLY mid-sniff
  can: 6,         //   (sniffAt.k 1), his nose WIGGLING, nostrils flared (two small round dots), round gold-green SCENT SWIRLS flowing INTO his nose
  smell: 11,      //   (scentAt), THE STORM BANK glowing behind him on the right (gold-lit billows), THE SUN DISC at the left edge, the camera
  rain: 23,       //   PUSHING IN slowly (0-44); RAIN punches 21-23 (HOOK_PULSE)
  ahh: 40,        // the sniff RELEASES 40-50: a happy "ahh" (eyes open dreamily, a soft smile; the swirls fade)
  before: 46,     // "BEFORE IT EVEN HITS YOU!": the pull-back glide 46-64 -> C1reveal STILL 64-100: BEAN in the golden garden among the raised beds,
  it: 55,         //   PAL beside him on the screen-right (ZIPS in whole on PAL_IN 62: palMove, skids 62-72), the round cabbages + pumpkins,
  even: 57,       //   the shed + the greenhouse, the hills + the village below, THE SUN DISC low in the west, THE STORM BANK filling the right;
  hits: 63,       //   round dust puffs drifting in the breeze (dustAt)
  you2: 71,
  // ---- shot 2 THE STORM + THE SNIFF + I KNOW (HARD CUT 100; C2storm STILL 100-142 -> glide 142-158 -> C2sniff STILL 158-270; "golden") ----
  cut1: 100,
  dark: 100,      // "DARK CLOUDS ROLL IN.": a low wide angle: THE STORM BANK ROLLS over the hills toward the sun (stormAt: the leading edge advances
  clouds: 111,    //   + the billows tower up + boil 100-140), a gust ruffles the cabbages + PAL's hat brim (windAt), round dust puffs roll across
  roll: 125,      //   the soil (dustAt), distant soft thunder; BEAN + PAL look up at it (BEAN delighted, PAL deadpan); "STORM!" label (STORM_SCR:
  in: 134,        //   from 104, SETTLED ON "clouds" 111, held to 140)
  you3: 150,      // "YOU TAKE ONE SNIFF...": the glide 142-158 lands C2sniff (BEAN mid-shot + PAL beside him); THE BIG SNIFF (sniffAt 160-186: eyes
  take: 155,      //   shut, the nose wiggling hard, nostrils flaring, his chest + head lift a touch with the inhale; a stream of round scent swirls
  one: 162,       //   RUSHING into his nose (scentAt); NO hands near the face); "SNIFF" label (SNIFF_SCR: from 160, SETTLED ON "sniff" 168, held to
  sniff: 168,     //   190)
  and: 188,       // "AND YOU JUST KNOW.": BEAN's SMUG KNOWING face (knowAt 198-262: half-lidded, a closed smirk, one brow up, a little sparkle
  you4: 194,      //   twinkle by his eye); "I KNOW!" label (KNOW_SCR: from 197, SETTLED ON "know" 205, held to 236); PAL looks up at the sky
  just: 200,      //   (palAt.look) deadpan, then in the pause SNIFFS TOO (palSniffAt 228-256: nose wiggle, eyes shut, then brows up, a small
  know: 205,      //   impressed "o")
  // ---- shot 3 THE TURN + DOWN IN THE DIRT (HARD CUT 270; C3turn STILL 270-300 -> glide 300-318 -> C3meme STILL 318-558 -> slow push-in
  //      558-590 -> C3memeIn STILL 590-695; "golden" -> "rain" 272-292) ----
  cut2: 270,
  now: 270,       // "NOW THE WEIRD PART.": low angle on BEAN + PAL with THE SUN DISC low in the west + THE STORM BANK's leading edge: the bank SLIDES
  the: 278,       //   OVER THE SUN (stormAt / sunCoverAt 270-284: we SEE it swallow the disc, a bright GOLD RIM on its edge) -> the garden turns
  weird: 282,     //   cool BLUE-VIOLET (272-292); THE FIRST big round raindrops PLOP into the dust round them (dropsAt 276-300: round dust puffs),
  part: 290,      //   then soft rain (rainAt); both look up at the drops
  that: 325,      // "THAT SMELL ISN'T THE RAIN.": C3meme: BEAN + PAL low in frame, soft rain; BEAN tilts his head, sniffs a touch; "NOT THE RAIN"
  smell2: 334,    //   label (NOTRAIN_SCR: from 338, SETTLED ON "isn't" 346, held to 372)
  isnt: 346,
  the2: 355,
  rain2: 360,
  its: 379,       // "IT'S MADE BY TINY BACTERIA IN THE DIRT!": THE ZOOM BUBBLE pops up above them (thoughtAt 374-382, SETTLED 382; its round dots run
  made: 386,      //   DOWN to the soil spot DIRT_SPOT between them): the magnified SOIL CROSS-SECTION fades in (soilAt 378-390: dry crumbly soil,
  by: 392,        //   round pebbles, round AIR POCKETS, a little grass tuft on top) and the tiny round green BACTERIA pop up one by one (bacteriaAt
  tiny: 397,      //   392-404), happily PUFFING round greenish-gold smell puffs (408-452) that collect in the air pockets; "BACTERIA!" label
  bacteria: 408,  //   (BACTERIA_SCR: BELOW: SETTLED ON "bacteria" 408, held to 446); they cheer on "dirt" 432
  in2: 425,
  the3: 428,
  dirt: 432,
  when: 452,      // "WHEN RAINDROPS SMACK THE GROUND,": ONE GIANT cartoon RAINDROP (bigDropAt: appears at the bubble top 452, a little wobble, falls
  raindrops: 459, //   458-473 accelerating) lands like a CANNONBALL ON "smack" 473 (SPLASH_F): a round crown of droplets, the soil WOBBLES (soilAt.wob),
  smack: 473,     //   the bacteria bounce; "SPLASH!" tag (INSIDE THE BUBBLE: from 466, SETTLED ON "smack" 473, held to 500); the cool edge flash
  the4: 483,      //   (glowAt.flash 473-486); camera kick
  ground: 487,
  they: 505,      // "THEY FLING IT INTO THE AIR IN TINY BUBBLES.": a FOUNTAIN of tiny round BUBBLES shoots up out of the soil's air pockets (bubblesAt
  fling: 512,     //   500-560: each carrying a smell puff inside), rising, each POPPING into a round scent swirl that drifts up + away out of the
  it2: 521,       //   bubble top (520-572); "BUBBLES!" tag (INSIDE THE BUBBLE: from 546, SETTLED ON "bubbles" 554, held to 572)
  into: 524,
  the5: 530,
  air: 534,
  in3: 540,
  tiny2: 543,
  bubbles: 554,
  and2: 570,      // "AND YOUR NOSE IS CRAZY GOOD AT IT...": the soil scene slides away + THE SPLIT COMPARISON slides in (thoughtAt.cmp 566-578):
  your: 576,      //   left BEAN's big cartoon NOSE (sniffing) with its round dial, right a cute round SHARK (closed smile, no teeth) with its round
  nose: 582,      //   dial (meterAt / sharkAt pop 572-584); BEAN's dial SWINGS UP 595-622 and MAXES OUT ON "it..." 622 (a wobble at the stop + a gold
  is: 591,        //   glow), the shark's dial creeps up and LAGS (to ~0.45 by 640); in the real world BEAN SNIFFS PROUDLY (sniffAt 595-626, nose up)
  crazy: 595,
  good: 611,
  at: 618,
  it3: 622,
  better: 634,    // "BETTER THAN A SHARK SMELLING BLOOD!": the shark looks IMPRESSED (sharkAt.impressed 646-684: eyes wide, brows up, a small closed
  than: 642,      //   round "o", a little fin flap); "BETTER THAN / A SHARK" label (SHARK_SCR: BELOW, stacked: SETTLED ON "better" 634, held to 684);
  a: 646,         //   the gold edge glow (glowAt.gold 634-652); BEAN beams (beanMoodAt.beam); the bubble out 684-690. NO blood shown, ever.
  shark: 650,
  smelling: 661,
  blood: 674,
  // ---- shot 4 THE QUESTION + THE LOOP (HARD CUT 695; C4ask STILL 695-768 -> THE LOOP glide 768-792 -> C1hookTop STILL 792-804; "rain" ->
  //      "golden" 768-792) ----
  cut3: 695,
  has: 695,       // "HAS THIS HAPPENED TO YOU?": BEAN + PAL side by side in GENTLE RAIN looking into the LENS (lookCamAt), BEAN a BIG BLISSFUL GRIN,
  this: 700,      //   PAL amused; round drops BOUNCE off their heads + PAL's hat as round splashes (headDropsAt); THE COMMENT BUBBLE (BUBBLE_SCR,
  happened: 706,  //   bubbleAt: pops in 698-705, SETTLED ON "happened" 706, held to 766, out 766-771): "HAPPENED / TO YOU?" (stacked) + a DRAWN
  to: 716,        //   round raindrop + round nose-swirl icon (never an emoji font)
  you5: 720,
  tell: 737,      // "TELL ME BELOW!": "TELL ME" + the round CHEVRON (TELL_SCR, arrowAt: SETTLED ON "Tell" 737 (from 731), bouncing DOWN from 739,
  me: 745,        //   held to 766, out 766-771)
  below: 749,
  loop: 762,      // THE LOOP: the rain eases off (762-786), PAL scoots off to the screen-right (PAL_EXIT 760-768: out of frame before the glide), the
                  //   storm bank parts off the sun (766-792), gold floods back ("rain" -> "golden" 768-792); BEAN closes his eyes + starts THE SNIFF
                  //   again (from 786), the scent swirls return; the camera glides 768-792 back to C1hookTop = frame 0
  end: 804,
} as const;

export type Look = "golden" | "rain";
export type Place = "garden";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 100, look: "golden", place: "garden", light: "golden" },    // THE HOOK (the bliss sniff close-up) + the reveal (the garden + the storm bank)
  { id: 2, a: 100, b: 270, look: "golden", place: "garden", light: "golden" },  // THE STORM ROLLS IN (STORM!) + THE SNIFF (SNIFF) + I KNOW! + PAL sniffs too
  { id: 3, a: 270, b: 695, look: "golden", place: "garden", light: "golden" },  // THE TURN (the bank swallows the sun, first drops: rain 272-292) + DOWN IN THE DIRT (the meme)
  { id: 4, a: 695, b: 804, look: "rain", place: "garden", light: "golden" },    // HAPPENED TO YOU? + TELL ME + THE LOOP (golden 768-792)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "rain", 278, 296, "garden"],   // "Now the weird part": the storm bank swallows the sun -> cool blue-violet rain light
  ["rain", "golden", 768, 792, "garden"],   // THE LOOP: the bank parts off the sun, warm gold floods back = frame 0
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1 };
export const CUTS = [100, 270, 695];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Rainsmell.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 26.8 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 50 per loop: loop-safe) + the
 *  beat index 0..49 */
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
/** a label SLAM-IN that is SETTLED before its key word (no scaling / motion ON the key-word frame): it lands FROM 1.35 at f0 - 7 to 0.96 at
 *  f0 - 5, a tiny squash, and holds exactly 1 from f0 - 1 (0 before f0 - 7) */
export const slamIn = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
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
/** BEAN's (and PAL's) proportions in METRES (cast draws them EXACTLY), STANDING on the soil (y = the ground under his feet). ONE ARM DESIGN
 *  everywhere (the mitten arms: one sleeve, one skin tone, one ink weight). Legs: SHORT CHUNKY legs (hip HIP_Y -> ankle ANKLE_Y; knee shorts)
 *  with ROUND shoes (FOOT_M long): never thin tubes. EVERYONE STANDS (no kneel, no sit). */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (the limb kit's span) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
/** the finger-level hand kit's sizes (unused by the mittens; read by the shared kits: NEVER a point) */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** (the head kit) the peek-window size of the shared ruler kit */
export const CHEST_WIN_D = 0.2;

/** piecewise LINEAR keys [frame, value] (constant speed between keys; holds outside): for motion that must not stop at every key */
export const lin = (f: number, K: number[][]): number => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) { const A = K[i], B = K[i + 1]; if (f < B[0]) return A[1] + ((B[1] - A[1]) * (f - A[0])) / (B[0] - A[0]); }
  return K[K.length - 1][1];
};
/** the integral of g over frames [a, b] (midpoint rule, step <= 0.5 frame) */
export const integ = (g: (f: number) => number, a: number, b: number) => {
  if (b <= a) return 0;
  const n = Math.max(1, Math.ceil((b - a) * 2)), h = (b - a) / n;
  let s = 0;
  for (let i = 0; i < n; i++) s += g(a + (i + 0.5) * h);
  return s * h;
};


// ---------------- contract points (local to GARDEN) ----------------
export const GROUND_Y = 0;
/** THE ALLOTMENT (local to GARDEN; every shot). The lens mostly looks toward -z (the low western sun + the valley below).
 *  THE SOIL: dry dusty warm-brown soil paths at SOIL_Y (FLAT within SOIL_FLAT_R of BEAN / PAL / every camera), soft round clods + pebbles, a
 *  few round grass tufts at the edges; long warm shadows toward the lens (golden) / darker damp patches spreading with the rain (rain).
 *  THE RAISED BEDS: chunky ROUNDED boxes of soft wooden planks (RAISED_BEDS: [x, z, w (x size), d (z size)], BED_H tall: rounded corners,
 *  rounded plank tops, never thin rails, never posts sticking up) filled with crumbly dark soil + the crops (props: BED_CROPS).
 *  THE SHED: a small round-roofed garden shed (SHED_C, SHED_R: a barrel-vault roof, soft plank walls, a ROUND window, a round-topped door; NO
 *  text, no tools leaning on it).
 *  THE GREENHOUSE: a round glass DOME (GREENHOUSE_C, GREENHOUSE_R) glinting in the low sun (soft panes, a round door; no frame sticks: soft
 *  rounded ribs only).
 *  THE HILLSIDE: the garden sits on a hill; beyond HILL_EDGE_Z the ground rolls DOWN to a valley of rolling round hills with a little VILLAGE
 *  of rounded houses far below (VILLAGE_C: round-roofed cottages, a round church dome, round trees; NO text, no poles, no wires).
 *  THE SUN DISC: low in the west (sunDiscPt), swallowed by THE STORM BANK 270-284 (stormAt / sunCoverAt), back 766-792.
 *  THE STORM BANK: a HUGE round-billowed cloud wall on the right of the sky (stormPt / stormAt: deep blue-violet bellies, bright GOLD-lit
 *  billow edges toward the sun, soft round top towers; never black). */
export const SOIL_Y = 0, SOIL_FLAT_R = 6;
export const BED_H = 0.3;
/** the raised beds [x, z, w, d] (centre + size; local). [0] = THE NEAR BED on the screen-left of BEAN (in C2sniff + C4ask), [1] behind PAL on
 *  the screen-right; never between a character's hips and the lens */
export const RAISED_BEDS: [number, number, number, number][] = [[-1.75, -0.1, 1.5, 0.95], [2.55, -0.7, 1.5, 0.95], [-0.5, -2.4, 2.2, 1.05], [3.3, -3.2, 1.8, 1.0], [-3.7, -2.6, 1.8, 1.05], [1.4, -4.9, 2.0, 1.0]];
/** the crop in each bed (props: ROUND only: cabbage = a round ball of round leaves; pumpkin = a round ribbed orange ball (a tiny round stem
 *  nub, never a stick); tomato = a round leafy bush dotted with round red tomatoes, NO stakes / canes) */
export type Crop = "cabbage" | "pumpkin" | "tomato";
export const BED_CROPS: Crop[] = ["cabbage", "pumpkin", "tomato", "cabbage", "pumpkin", "tomato"];
export const SHED_C: V3 = [-4.8, 0, -5.6], SHED_R = 1.15;
export const GREENHOUSE_C: V3 = [5.2, 0, -6.8], GREENHOUSE_R = 1.7;
export const HILL_EDGE_Z = -9;
export const VILLAGE_C: V3 = [6, -3, -118];
/** THE SUN (WORLD bearing, deg; 270 = from -z): THE SUN DISC sits LOW in the west a little LEFT of centre (SUN_B / SUN_EL as seen from BEAN's
 *  head) on the far plane SUN_Z (sets paints it; lightfx its halo); the golden key comes from the same low sun (long warm shadows toward the
 *  lens); THE RAIN key = a soft cool sky key from high up (RN_RAIN_*), no hard shadows. */
export const SUN_B = 262, SUN_EL = 8, SUN_Z = -400, SUN_R_DEG = 2.3;
export const RN_SUN_BEARING = SUN_B, RN_SUN_EL = SUN_EL;
export const RN_RAIN_BEARING = 240, RN_RAIN_EL = 55;
/** THE STORM BANK (sets; lightfx its gold edge glow): a huge cloud wall on the far plane STORM_Z (in front of the sun) whose LEADING (screen-
 *  left) EDGE sits stormAt(t).edge deg to the right of the sun (positive = right of it); it fills the sky to the right up to STORM_TOP_EL deg
 *  (x (1 + 0.25 rise)); its billows boil on stormAt.boil (a loop-safe phase) */
export const STORM_Z = -380, STORM_TOP_EL = 30, STORM_W_DEG = 70;
/** BEAN's spot (local; his BASE = the soil point between his feet): every shot */
export const BEAN_SPOT: V3 = [0, GROUND_Y, 1.0];
/** PAL's spot (local; standing beside BEAN on the screen-right, a clear gap, a touch behind: never behind his hips): every shot. PAL_OUT = off
 *  the screen-right edge (THE LOOP's exit, PAL_EXIT) */
export const PAL_NEAR: V3 = [1.05, GROUND_Y, 0.7];
export const PAL_OUT: V3 = [3.4, GROUND_Y, 0.7];
/** head centre height above the base (standing) */
export const STAND_HEAD_DY = BEAN_HEAD_Y;
/** THE DIRT SPOT (local): the bare soil patch between BEAN + PAL the zoom bubble magnifies (its round tail dots run down to it) + where the
 *  first big drop lands in C3turn */
export const DIRT_SPOT: V3 = [0.55, GROUND_Y, 1.35];
/** THE FIRST DROPS (sets: big round drops plopping into the dust with round dust puffs in C3turn): [land frame, x, z] (local; cam pass: none falls through the lens -> face lines of C3turn, a falling drop over a face reads as a tear) */
export const FIRST_DROPS: [number, number, number][] = [[278, 0.6, 1.4], [283, -0.7, 1.6], [287, 1.5, 1.2], [290, -0.3, 2.3], [293, 0.55, 2.0], [296, -1.3, 0.9], [298, 2.0, 1.9], [300, -0.5, 2.8]];
/** THE HEAD DROPS (fx: round drops bouncing off BEAN's head + PAL's hat as round splashes in the ask): [frame, who (0 BEAN, 1 PAL), dx (m on
 *  the head / brim)] */
export const HEAD_DROPS: [number, number, number][] = [[700, 1, -0.1], [709, 0, 0.06], [716, 1, 0.12], [724, 0, -0.08], [731, 1, -0.04], [740, 0, 0.1], [748, 1, 0.08], [755, 0, -0.04]];
/** THE SPLASH (the giant drop lands in the bubble ON "smack") */
export const SPLASH_F = WF.smack;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "STORM!" / "SNIFF" / "I
 *  KNOW!" / "NOT THE RAIN" (top), "BACTERIA!" / "BETTER THAN / A SHARK" (bottom: THE ZOOM BUBBLE is up top), THE ZOOM BUBBLE (THOUGHT_SCR:
 *  centre x, y, radius as a fraction of the frame WIDTH; above the heads, its round dots run DOWN to DIRT_SPOT; "SPLASH!" + "BUBBLES!" are
 *  drawn INSIDE it by ov_thought), THE COMMENT BUBBLE (BUBBLE_SCR: centre + text cap; two stacked lines), "TELL ME" + the chevron (TELL_SCR).
 *  All clear of faces (BEAN, PAL), the hook band 0-75 (.125-.36), the sun disc (never over it: SLOWTIME_QA) and the watermark corner (x < .39,
 *  y .066-.125); max width .86. FIRST PASS: the cam pass re-checks each. */
export const STORM_SCR: [number, number, number] = [0.5, 0.2, 0.085];
export const SNIFF_SCR: [number, number, number] = [0.5, 0.2, 0.085];
export const KNOW_SCR: [number, number, number] = [0.5, 0.2, 0.085];
export const NOTRAIN_SCR: [number, number, number] = [0.5, 0.2, 0.075];
export const BACTERIA_SCR: [number, number, number] = [0.5, 0.82, 0.075];
export const SHARK_SCR: [number, number, number] = [0.5, 0.82, 0.065];
export const THOUGHT_SCR: [number, number, number] = [0.5, 0.28, 0.25];
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.21, 0.065];
export const TELL_SCR: [number, number, number] = [0.5, 0.78, 0.065];

// ---------------- anchors (world) ----------------
const Pw = (x: number, y: number, z: number): V3 => at(GARDEN, x, y, z);
export type Sitter = "bean" | "pal";
export type Who = Sitter;
/** a character's card-plane ANCHOR in shot id (world): BEAN = BEAN_SPOT, PAL = PAL_NEAR (every shot) */
export const seatAt = (who: Sitter, _id: number): V3 => { const p = who === "pal" ? PAL_NEAR : BEAN_SPOT; return Pw(p[0], p[1], p[2]); };
/** a character's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const headRestPt = (who: Who, id: number): V3 => { const s = seatAt(who, id); return [s[0], s[1] + STAND_HEAD_DY, s[2] + 0.04]; };
/** BEAN's head centre at rest (world, BEAN_SPOT) */
export const beanHeadPt = (): V3 => headRestPt("bean", 1);
/** BEAN's nose tip at rest (world: a little in front of + below his head centre): the scent swirls flow INTO it */
export const beanNosePt = (): V3 => { const h = beanHeadPt(); return [h[0], h[1] - 0.02, h[2] + 0.2]; };
/** raised bed i's centre (world, its soil top) */
export const bedPt = (i: number): V3 => { const b = RAISED_BEDS[i]; return Pw(b[0], BED_H, b[1]); };
export const shedPt = (): V3 => Pw(...SHED_C);
export const greenhousePt = (): V3 => Pw(...GREENHOUSE_C);
export const dirtPt = (): V3 => Pw(...DIRT_SPOT);
/** a point at angular offset (bd deg bearing, el deg up) on the far plane z (world; from BEAN's head) */
const skyPt = (bd: number, el: number, z: number): V3 => {
  const h = beanHeadPt(), b = (bd * Math.PI) / 180, dz = GARDEN[2] + z - h[2], s = dz / Math.sin(b);
  return [h[0] + Math.cos(b) * s, h[1] + Math.abs(s) * Math.tan((el * Math.PI) / 180), GARDEN[2] + z];
};
/** THE SUN DISC (world): bearing SUN_B, elevation SUN_EL from BEAN's head, on the far plane SUN_Z (fixed: the sun never moves; THE STORM BANK
 *  swallows it) */
export const sunDiscPt = (_t = 0): V3 => skyPt(SUN_B, SUN_EL, SUN_Z);
/** a point on THE STORM BANK's plane (world) at `dx` deg to the right of the sun (bearing SUN_B + dx: +x = screen-right as the lens looks to
 *  -z) and `el` deg up: stormPt(t) = its LEADING EDGE at the sun's elevation; sets builds the wall from it */
export const stormSkyPt = (dx: number, el: number): V3 => skyPt(SUN_B + dx, el, STORM_Z);
export const stormPt = (t = 0): V3 => stormSkyPt(stormAt(t).edge, SUN_EL);
/** who is IN a shot (drawn; the faces-guard of the overlays): BEAN + PAL everywhere (PAL hidden until PAL_IN 62 and after PAL_GO 764: palMove.on) */
export const inShot = (_id: number): Who[] => ["bean", "pal"];

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never inside a sniff (his eyes are shut then), never near 0 / 804) */
export const BLINKS = [58, 92, 128, 146, 312, 366, 418, 466, 528, 584, 664, 712, 734];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (slow deadpan blinks are part of the gag) */
export const PAL_BLINKS = [80, 120, 176, 212, 306, 350, 402, 458, 520, 600, 640, 704, 742];
export const palBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PAL_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };
/** the HOOK side of THE LOOP: shot 1, or shot 4's tail (f >= 770): true when the hook's loop-wrapped beats apply (w = wrapF(f)) */
export const hookSide = (f: number) => { const id = shotAt(f).id; return id === 1 || (id === 4 && f >= 770); };

/** THE STORM BANK (sets + lightfx): edge (deg: its leading edge's offset to the RIGHT of the sun disc centre: 12 in the hook (filling the sky
 *  behind BEAN), rolls in 100-140 to 7 (visible on "dark clouds roll in"), creeps to 5 by 270, SWALLOWS THE SUN 270-284 (-> -6: the whole
 *  disc covered), stays, PARTS back to 12 on THE LOOP 766-792), rise (0..1 the billows tower up: 0 in the hook, 1 from 140), boil (a
 *  loop-safe slow phase 0..1 for the billows' boiling), gold (0..1 how gold-lit its sun-side edges are: 1 golden, low once the sun is gone) */
export const stormAt = (t: number) => {
  const f = t * FPS;
  const edge = f < 100 ? 12 : f < 270 ? keys(f, [[100, 12], [140, 7], [268, 5]])[0] : f < 766 ? keys(f, [[270, 3.8], [273, 2.6], [284, -2.6], [292, -6]])[0] : keys(f, [[766, -6], [792, 12]])[0];
  const rise = f < 100 ? 0 : f < 766 ? k1(f, [[100, 0], [140, 1]]) : 1 - k1(f, [[766, 0], [792, 1]]);
  return { edge, rise, boil: cyc(f, 1 / 6), gold: 1 - dusk(t) * 0.75 };
};
/** THE SUN COVER (sets + lightfx): k (0..1 how much of the sun disc the storm bank covers), rim (0..1 the bright GOLD RIM where the hidden sun
 *  lights the bank's edge: peaks as the edge crosses the disc 270-290, a soft glow while covered) */
export const sunCoverAt = (t: number) => {
  const e = stormAt(t).edge, k = clamp01((SUN_R_DEG - e) / (2 * SUN_R_DEG));
  return { k, rim: clamp01(Math.exp(-((e / 5) ** 2)) + 0.35 * k) };
};
/** DUSK (= THE RAIN amount: 0 golden .. 1 cool blue-violet rain light; = the LOOK_RAMPS 278-296 / 768-792 (cam pass: the light turns once the bank is half over the disc, so the gold rim reads while it swallows the sun)): sets, lightfx + looks follow */
export const dusk = (t: number) => { const f = t * FPS; return f < 278 ? 0 : f < 768 ? k1(f, [[278, 0], [296, 1]]) : 1 - k1(f, [[768, 0], [792, 1]]); };
/** THE RAIN (sets: ROUND drops falling (teardrop / round, never streaks), round splash rings on the soil + beds, darker damp soil): 0..1 the
 *  drop density: 0 before 276, the FIRST DROPS (dropsAt) 276-300 (0.12), soft rain 300-330 (-> 0.4), gentle rain in the ask (0.5), eases off
 *  762-786 (0 at 804 == frame 0). damp (0..1 the soil darkening) */
export const rainAt = (t: number) => {
  const f = t * FPS;
  const k = f < 276 ? 0 : f < 695 ? keys(f, [[276, 0], [282, 0.12], [300, 0.12], [330, 0.4]])[0] : keys(f, [[695, 0.5], [762, 0.5], [786, 0]])[0];
  const damp = f < 278 ? 0 : f < 762 ? k1(f, [[278, 0], [340, 0.8]]) : 0.8 * (1 - k1(f, [[762, 0], [792, 1]]));
  return { k, damp };
};
/** THE FIRST DROPS (sets: in C3turn big round drops fall + PLOP into the dust: a round splash crown + a round DUST PUFF each): the active
 *  drops ({p: the landing point (world), age: frames since landing (negative = still falling, from -8)}) */
export const dropsAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 3) return [] as { p: V3; age: number }[];
  return FIRST_DROPS.filter(([lf]) => f >= lf - 8 && f < lf + 22).map(([lf, x, z]) => ({ p: Pw(x, 0, z), age: f - lf }));
};
/** THE HEAD DROPS (fx: round drops bouncing off BEAN's head / PAL's hat as round splashes, shot 4): the active ones ({who, dx, age}) */
export const headDropsAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 4) return [] as { who: Who; dx: number; age: number }[];
  return HEAD_DROPS.filter(([hf]) => f >= hf - 6 && f < hf + 12).map(([hf, w, dx]) => ({ who: (w ? "pal" : "bean") as Who, dx, age: f - hf }));
};
/** THE WIND (sets: cabbage leaves ruffle, the tomato bushes sway, the grass tufts lean; cast: PAL's hat brim flutters, BEAN's hair tufts):
 *  k (0..1 gust strength: a breeze in golden, a GUST as the bank rolls in 100-150, gusty at the turn 270-300, soft in the rain), ph (a
 *  loop-safe sway phase) */
export const windAt = (t: number) => {
  const f = t * FPS;
  const k = 0.3 + 0.5 * (f >= 100 && f < 270 ? k1(f, [[100, 0], [112, 1], [150, 1], [180, 0.3]]) : 0) + 0.4 * (f >= 270 && f < 695 ? k1(f, [[270, 0], [280, 1], [300, 1], [330, 0.2]]) : 0);
  return { k: clamp01(k), ph: cyc(f, 1 / 2) };
};
/** THE DUST PUFFS in the breeze (sets: soft round dust puffs drifting low across the dry soil, golden only): k (0..1 density: on in golden,
 *  a burst rolling across as the bank rolls in 108-150, gone once the soil is damp), ph (loop-safe drift phase) */
export const dustAt = (t: number) => {
  const f = t * FPS;
  const base = 0.5 * (1 - dusk(t)) * (1 - rainAt(t).damp);
  return { k: clamp01(base + (f >= 100 && f < 270 ? 0.5 * k1(f, [[104, 0], [112, 1], [150, 1], [176, 0]]) : 0)), ph: cyc(f, 1 / 3) };
};
/** THE SNIFF (cast: BEAN's face; fx: the scent swirls): k (0..1 the sniff: eyes closed BLISSFULLY, the nose wiggling, nostrils flared as two
 *  small round dots, the head lifting a touch with the inhale; NO hand near the face), wig (-1..1 the nose wiggle: fast little twitches while
 *  inhaling), flare (0..1 the nostrils), up (0..1 the head + nose tilted UP: the proud sniff), big (0..1 THE BIG SNIFF's extra: the chest
 *  swells, the swirls rush). Windows: THE HOOK (loop-wrapped: in from w -18 (786), full to 40, released 40-50), THE BIG SNIFF 160-186 ("one
 *  sniff"), the turn's little sniff 326-340 ("that smell"), THE PROUD SNIFF 595-626 ("crazy good"). */
export const sniffAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, w = wrapF(f);
  let k = 0, big = 0, up = 0;
  if (hookSide(f)) k = k1(w, [[-18, 0], [-10, 1], [40, 1], [50, 0]]);
  else if (id === 2) { k = k1(f, [[158, 0], [163, 1], [184, 1], [190, 0]]); big = k1(f, [[160, 0], [166, 1], [182, 1], [188, 0]]); }
  else if (id === 3) { k = Math.max(k1(f, [[324, 0], [328, 0.8], [338, 0.8], [344, 0]]), k1(f, [[593, 0], [598, 1], [624, 1], [630, 0]])); up = k1(f, [[593, 0], [600, 1], [624, 1], [632, 0]]); }
  const wig = k * Math.sin(2 * Math.PI * cyc(f, 6)) * (0.6 + 0.4 * big);
  return { k, wig, flare: k * (0.6 + 0.4 * Math.abs(Math.sin(2 * Math.PI * cyc(f, 3)))), up, big };
};
/** THE SCENT SWIRLS (fx: round gold-green swirl puffs (soft round curls, never lines / streaks) drifting from the soil + the air and flowing
 *  INTO BEAN's nose while he sniffs): k (0..1 drawn), ph (their loop-safe flow phase 0..1: a swirl travels source -> nose in one cycle), rush
 *  (0..1 THE BIG SNIFF: more swirls, faster, a stream). Never over his eyes; they shrink into the nostrils. */
export const scentAt = (t: number) => { const S = sniffAt(t); return { k: S.k, ph: cyc(t * FPS, 1), rush: S.big }; };
/** I KNOW (cast: BEAN's SMUG knowing face: half-lidded eyes, a closed side smirk, one brow up, the head tilted back a touch; fx: a small round
 *  sparkle twinkle by his eye ON "know" 205): k (0..1 198-262), spark (envelope ON 205) */
export const knowAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 2 ? { k: k1(f, [[196, 0], [203, 1], [258, 1], [266, 0]]), spark: f >= 201 && f < 222 ? k1(f, [[201, 0], [205, 1], [212, 1], [222, 0]]) : 0 } : { k: 0, spark: 0 }; };
/** PAL (cast): p (world: his base), walk (0..1 the exit scoot's step bounce), ph (step phase), face (0 = the lens .. -1 toward BEAN), look
 *  (0..1 his eyes + head up at the sky: the storm 104-150, after "I KNOW!" 206-228, the first drops 276-300). He stands at PAL_NEAR in every
 *  shot; THE LOOP: he scoots off to the screen-right (PAL_EXIT 760-768), out of frame before the loop glide. */
export const PAL_EXIT: [number, number] = [760, 768];
/** (agent c's contract, owned here so cast + story + overlays agree) PAL's ZIP-IN + ZIP-OFF: 2D cards cannot fade and the glides sweep the
 *  frame edge across his spot, so both moves are cartoon ZIPS (no frame shows him part-way through the frame edge): off the screen-right
 *  until 61, lands WHOLE on PAL_IN 62 and skids into his spot 62-72; THE LOOP: a little wind-up 760-763, gone on PAL_GO 764. dx = metres to
 *  the right of his spot, on = drawn at all, sq = landing / wind-up squash, look = eyes to the screen-right */
export const PAL_IN = 62, PAL_GO = PAL_EXIT[0] + 4;
export const palMove = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (id === 1) {
    if (f < PAL_IN) return { on: false, dx: 2.4, walk: 0, ph: 0, sq: 0, look: 0 };
    const u = Math.min(1, (f - PAL_IN) / 10), e = (1 - u) * (1 - u);
    // the skid: decelerating steps (the step phase slows with him), a landing squash that springs back, eyes on BEAN once he stops
    return { on: true, dx: 0.42 * e, walk: f < PAL_IN + 9 ? 1 - u * 0.6 : 0, ph: 2.2 * (1 - e) , sq: -0.07 * Math.exp(-(f - PAL_IN) / 2.2) * Math.cos((f - PAL_IN) * 0.9), look: 0 };
  }
  if (id === 4 && f >= PAL_EXIT[0]) {
    // (QA fix B6) he SLIDES out to the screen-right 764-768 (accelerating steps: his face crosses the frame edge in 2 frames), never vanishes
    if (f > PAL_EXIT[1]) return { on: false, dx: 2.4, walk: 0, ph: 0, sq: 0, look: 1 };
    if (f >= PAL_GO) { const g = f - PAL_GO; return { on: true, dx: 0.06 + 0.16 * g + 0.055 * g * g, walk: 1, ph: 0.6 * g, sq: 0.03, look: 1 }; }
    const u = (f - PAL_EXIT[0]) / (PAL_GO - PAL_EXIT[0]);
    // the wind-up: a small squash + a lean of the weight toward the exit, eyes already gone to the screen-right
    return { on: true, dx: 0.06 * u * u, walk: 0, ph: 0, sq: -0.06 * Math.sin(Math.PI * Math.min(1, u * 1.2)), look: Math.min(1, u * 2) };
  }
  return { on: true, dx: 0, walk: 0, ph: 0, sq: 0, look: 0 };
};
/** PAL's live spot + walk / face / look (palMove's dx on his seat) */
export const palAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, m = palMove(t), s = seatAt("pal", id);
  const look = id === 2 ? Math.max(k1(f, [[104, 0], [110, 1], [146, 1], [154, 0]]), k1(f, [[206, 0], [212, 1], [226, 1], [230, 0]])) : id === 3 ? k1(f, [[274, 0], [280, 1], [298, 1], [306, 0]]) : 0;
  return { p: [s[0] + m.dx, s[1], s[2]] as V3, walk: m.walk, ph: m.walk ? m.ph : cyc(f, 2), face: id === 3 && f >= 318 ? -0.3 : 0, look };
};
/** PAL drawn (1) or not (0): = palMove.on (the zips; no scale pop) */
export const palPopAt = (t: number) => (palMove(t).on ? 1 : 0);
export const palHeadPt = (t: number): V3 => { const p = palAt(t).p; return [p[0], p[1] + STAND_HEAD_DY, p[2] + 0.04]; };
/** PAL SNIFFS TOO (cast: the nose alone, like BEAN's: eyes shut, a nose wiggle, then brows up + a small round "o": "...huh. yeah."): k (0..1
 *  228-256), after (0..1 the impressed brows-up beat 250-266) */
export const palSniffAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 2 ? { k: k1(f, [[228, 0], [233, 1], [248, 1], [252, 0]]), after: k1(f, [[250, 0], [254, 1], [264, 1], [269, 0]]) } : { k: 0, after: 0 }; };
/** THE ZOOM BUBBLE (ov_thought, THOUGHT_SCR; shot 3): k (0..1: pops in 374-382, SETTLED from 382, held to 684, out 684-690), soil (0..1 THE
 *  SOIL SCENE: in 378-390, slides away 566-576), cmp (0..1 THE SPLIT COMPARISON: slides in 568-578) */
export const thoughtAt = (t: number) => {
  const f = t * FPS;
  if (f < 374 || f >= 691) return { k: 0, soil: 0, cmp: 0 };
  return { k: f < 684 ? keys(f, [[374, 0], [380, 1.1], [382, 1]])[0] : exitK(f, 684, 690), soil: f < 566 ? k1(f, [[378, 0], [390, 1]]) : 1 - k1(f, [[566, 0], [576, 1]]), cmp: k1(f, [[568, 0], [576, 1.06], [578, 1]]) };
};
/** THE SOIL CROSS-SECTION (ov_thought; a cozy underground city: crumbly warm-brown layers, round pebbles, round AIR POCKETS (soft dark round
 *  holes), a grass tuft + the dry surface on top): k (= thoughtAt.soil), wob (-1..1 the soil WOBBLE after THE SPLASH: a jelly shake 473-495),
 *  damp (0..1 the top darkens after the splash) */
export const soilAt = (t: number) => {
  const f = t * FPS, k = thoughtAt(t).soil;
  return { k, wob: f >= SPLASH_F ? wob(f, SPLASH_F, 1, 6) * Math.sin((f - SPLASH_F) * 0.9) : 0, damp: k1(f, [[SPLASH_F, 0], [SPLASH_F + 8, 1]]) };
};
/** THE BACTERIA (ov_thought; BAC_N tiny round green blobs living in the soil: little round eyes, closed happy smiles, NO open mouths, a soft
 *  glow): k (0..1 the group's pop-in envelope 392-404; blob i pops at 392 + 1.6 i), puff (0..1 each blob puffs round greenish-gold SMELL
 *  PUFFS 408-452 that drift into the air pockets + collect there: the pockets fill (fill 0..1)), ph (their puff rhythm: loop-free), cheer
 *  (0..1 a happy hop ON "dirt" 432), bounce (envelope: they bounce on THE SPLASH), fill (0..1 how full the air pockets are of smell) */
export const BAC_N = 7;
export const bacteriaAt = (t: number) => {
  const f = t * FPS;
  if (f < 390 || f >= 580) return { k: 0, puff: 0, ph: 0, cheer: 0, bounce: 0, fill: 0 };
  return { k: k1(f, [[392, 0], [404, 1]]), puff: k1(f, [[406, 0], [410, 1], [500, 1], [510, 0.4]]), ph: f / 9, cheer: k1(f, [[428, 0], [432, 1], [440, 1], [446, 0]]), bounce: wob(f, SPLASH_F, 1, 6), fill: k1(f, [[410, 0], [452, 1], [500, 1], [540, 0.2]]) };
};
/** THE GIANT RAINDROP (ov_thought; ONE big round cartoon raindrop (teardrop, a shine, a determined little face is NOT drawn: no face), falling
 *  like a cannonball): k (0..1 visible: pops at the bubble top 452-456, gone at the impact 474), y (0..1 its fall: 1 = at the top, 0 = touching
 *  the soil ON SPLASH_F; holds a tiny wobble 452-458, falls 458-473 accelerating), sq (-1..1 its squash: stretched while falling, squashed on
 *  impact), splash (envelope ON SPLASH_F: a round crown of round droplets flying out) */
export const bigDropAt = (t: number) => {
  const f = t * FPS;
  if (f < 452 || f >= 500) return { k: 0, y: 1, sq: 0, splash: 0 };
  const u = clamp01((f - 458) / (SPLASH_F - 458));
  return { k: f < SPLASH_F + 1 ? k1(f, [[452, 0], [455, 1.1], [456, 1]]) : 0, y: 1 - u * u, sq: f < SPLASH_F ? 0.25 * u : -0.4 * wob(f, SPLASH_F, 1, 2), splash: f >= SPLASH_F ? Math.exp(-(f - SPLASH_F) / 9) : 0 };
};
/** THE BUBBLE FOUNTAIN (ov_thought; tiny round shiny BUBBLES shooting up out of the soil's air pockets, each with a little smell puff inside):
 *  k (0..1 500-566), n (0..BUB_N how many have launched: one every ~3 frames from 500), age(i) (frames since bubble i launched: rises ~45 f),
 *  pop (0..1 the popping phase: each bubble pops into a round SCENT SWIRL near the bubble top that drifts up + away, 520-572) */
export const BUB_N = 18;
export const bubblesAt = (t: number) => {
  const f = t * FPS;
  if (f < 498 || f >= 580) return { k: 0, n: 0, age: (_i: number) => -1, pop: 0 };
  const n = Math.min(BUB_N, Math.max(0, Math.floor((f - 500) / 3) + 1));
  return { k: f < 566 ? k1(f, [[498, 0], [502, 1]]) : 1 - k1(f, [[566, 0], [576, 1]]), n, age: (i: number) => (i < n ? f - (500 + 3 * i) : -1), pop: k1(f, [[518, 0], [530, 1]]) };
};
/** THE SNIFF-O-METERS (ov_thought; the split comparison: two round dials (a round face, a soft green -> gold -> pink arc, ONE fat round-ended
 *  wedge pointer, a round hub; NO text on them)): k (0..1 pop 572-584), bean (0..1 BEAN's pointer: swings UP 595-622, MAXED ON "it..." 622 with
 *  a wobble at the stop), shark (0..1 the shark's pointer: creeps 600-640 to 0.45 and LAGS there), max (0..1 BEAN's dial glows gold at max
 *  622-660) */
export const meterAt = (t: number) => {
  const f = t * FPS;
  if (f < 568 || f >= 691) return { k: 0, bean: 0, shark: 0, max: 0 };
  return { k: k1(f, [[572, 0], [578, 1.1], [582, 1]]), bean: f < 595 ? 0.05 : keys(f, [[595, 0.05], [618, 1.06], [622, 1]])[0] + 0.015 * wob(f, 622, 1, 5) * Math.sin((f - 622) * 1.3), shark: keys(f, [[600, 0.05], [640, 0.45]])[0], max: k1(f, [[620, 0], [624, 1], [656, 1], [664, 0.5]]) };
};
/** THE SHARK (ov_thought; right half of the split: a cute ROUND friendly shark (soft blue-grey, white belly, round eyes, a round fin, a CLOSED
 *  smiling mouth, NO TEETH EVER, no blood, no water red), bobbing in a round water blob): k (0..1 pops 574-584), impressed (0..1 646-684:
 *  eyes wide + sparkly, brows up, a small closed round "o", a little fin flap), bob (loop-free bob phase) */
export const sharkAt = (t: number) => {
  const f = t * FPS;
  if (f < 568 || f >= 691) return { k: 0, impressed: 0, bob: 0 };
  return { k: k1(f, [[574, 0], [580, 1.1], [584, 1]]), impressed: k1(f, [[644, 0], [650, 1], [684, 1]]), bob: Math.sin(f * 0.21) };
};
/** THE EDGE GLOW (ov_fx + lightfx; never darkens): flash (0..1 a soft cool-white glow flooding in from the frame edges ON THE SPLASH 473-486),
 *  gold (0..1 a soft gold edge glow as the twist lands: "better than a shark" 634-652) */
export const glowAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return { flash: id === 3 ? k1(f, [[SPLASH_F, 0], [SPLASH_F + 2, 1], [SPLASH_F + 4, 1], [SPLASH_F + 13, 0]]) : 0, gold: id === 3 ? k1(f, [[634, 0], [637, 1], [644, 1], [652, 0]]) : 0 };
};
/** LOOK INTO THE LENS (cast): THE QUESTION 695-701 -> held to 766, then (THE LOOP) back to the hook's eyes-shut sniff by 786 */
export const lookCamAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 4 ? k1(f, [[695, 1], [766, 1], [780, 0]]) : 0; };
/** THE COMMENT BUBBLE (ov_bubble BUBBLE_SCR; shot 4): 0..1: pops in 698-705, SETTLED ON "happened" 706, held to 766, out 766-771. "HAPPENED /
 *  TO YOU?" (stacked) + a DRAWN round raindrop + round nose-swirl icon (never an emoji font) */
export const bubbleAt = (t: number) => { const f = t * FPS; return f >= 695 ? labelFrom(f, 698, WF.happened, 766) : 0; };
/** THE CHEVRON (ov_bubble TELL_SCR; shot 4): k (0..1: SETTLED ON "Tell" 737 (from 731), held to 766, out 766-771), bob (0..1 a bouncing DOWN
 *  hop from 739: |sin| at ~2.2 Hz; 0 ON 737 so the key word reads settled) */
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= 695 ? labelFrom(f, 731, WF.tell, 766) : 0, bob: f > 739 && f < 771 ? Math.abs(Math.sin(((f - 739) / 13.6) * Math.PI)) : 0 }; };
/** BEAN's face moods per line (cast; one feeling per line): bliss (0..1 = sniffAt.k: eyes closed blissfully, a soft dreamy smile), dreamy
 *  (0..1 the "ahh" after the hook sniff: eyes half-open, a soft smile 44-100), look (-1..1 eyes sideways: + = screen-right), up (0..1 eyes +
 *  head up at the sky: the storm 104-150, the drops 276-300), delight (0..1 a delighted open-eyed grin at the storm 108-150), smug (= knowAt.k),
 *  curious (0..1 shot 3: looking up at THE ZOOM BUBBLE 382-590), proud (= sniffAt.up), beam (0..1 a big proud beam on "better than a shark"
 *  634-684), o (0..1 a small round "o", dark fill only: "huh?" on "isn't the rain" 346-372), grin (0..1 the BIG BLISSFUL GRIN into the lens in
 *  the ask 699-766), lookCam (= lookCamAt) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, hk = hookSide(f), S = sniffAt(t);
  return {
    bliss: S.k,
    dreamy: hk ? k1(wrapF(f), [[44, 0], [52, 1], [100, 1]]) * (wrapF(f) >= 0 ? 1 : 0) : 0,
    look: id === 3 && f >= 318 ? -0.1 : 0,
    up: id === 2 ? k1(f, [[104, 0], [110, 1], [146, 1], [154, 0]]) : id === 3 ? k1(f, [[274, 0], [280, 1], [298, 1], [306, 0]]) : 0,
    delight: id === 2 ? k1(f, [[108, 0], [114, 1], [146, 1], [154, 0]]) : 0,
    smug: knowAt(t).k,
    curious: id === 3 ? Math.min(k1(f, [[380, 0], [388, 1], [588, 1], [593, 0]]), 1 - S.k) : 0,
    proud: S.up,
    beam: id === 3 ? k1(f, [[630, 0], [636, 1], [684, 1], [692, 0.6]]) : 0,
    o: id === 3 ? k1(f, [[344, 0], [348, 1], [366, 1], [372, 0]]) : 0,
    grin: id === 4 ? k1(f, [[697, 0], [703, 1], [766, 1], [780, 0]]) : 0,
    lookCam: lookCamAt(t),
  };
};
/** PAL's face moods (cast): deadpan (0..1 half-lidded, a flat mouth: his default), up (= palAt.look), sniff (= palSniffAt.k), huh (=
 *  palSniffAt.after: brows up + a small "o"), impressed (0..1 the meme: brows up, eyes on the bubble 600-690), amused (0..1 a small amused
 *  smile in the ask 699-766), lookAt (-1..1 eyes toward BEAN = -1, the lens = 0) */
export const palMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, Ps = palSniffAt(t);
  return { deadpan: id <= 3 ? 1 : 0, up: palAt(t).look, sniff: Ps.k, huh: Ps.after, watch: id === 3 ? k1(f, [[380, 0], [388, 1], [598, 1], [604, 0]]) : 0, impressed: id === 3 ? k1(f, [[600, 0], [608, 1], [684, 1], [692, 0]]) : 0, amused: id === 4 ? k1(f, [[699, 0], [706, 1], [760, 1]]) : 0, lookAt: id === 2 && f >= 186 && f < 206 ? -1 : 0 };
};
/** THE OVERLAY LABELS (global frame): storm ("STORM!" STORM_SCR: from 104 (C2storm still), ON "clouds" 111, held to 140), sniff ("SNIFF"
 *  SNIFF_SCR: from 160 (C2sniff lands 158), ON "sniff" 168, held to 190), know ("I KNOW!" KNOW_SCR: from 197, ON "know" 205, held to 236),
 *  notrain ("NOT THE RAIN" NOTRAIN_SCR: from 338 (C3meme still), ON "isn't" 346, held to 372), bacteria ("BACTERIA!" BACTERIA_SCR: ON
 *  "bacteria" 408, held to 446), splash ("SPLASH!": INSIDE THE BUBBLE (ov_thought): from 466, ON "smack" 473, held to 500), bubbles
 *  ("BUBBLES!": INSIDE THE BUBBLE (ov_thought): from 546, ON "bubbles" 554, held to 572), shark ("BETTER THAN / A SHARK" SHARK_SCR: ON
 *  "better" 634, held to 684). (THE EDGE GLOW = glowAt, THE ZOOM BUBBLE = thoughtAt / soilAt / bacteriaAt / bigDropAt / bubblesAt / meterAt /
 *  sharkAt, THE COMMENT BUBBLE = bubbleAt, THE CHEVRON = arrowAt.) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return {
    storm: f >= 100 && f < 270 ? labelFrom(f, 104, WF.clouds, 140) : 0,
    sniff: f >= 100 && f < 270 ? labelFrom(f, 160, WF.sniff, 190) : 0,
    know: f >= 100 && f < 270 ? labelFrom(f, 197, WF.know, 236) : 0,
    notrain: f >= 270 && f < 695 ? labelFrom(f, 338, WF.isnt, 372) : 0,
    bacteria: f >= 270 && f < 695 ? labelAt(f, WF.bacteria, 446) : 0,
    splash: f >= 270 && f < 695 ? labelFrom(f, 469, WF.smack, 500) : 0,
    bubbles: f >= 270 && f < 695 ? labelFrom(f, 546, WF.bubbles, 572) : 0,
    shark: f >= 270 && f < 695 ? labelAt(f, WF.better, 684) : 0,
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
/** "Rainsmell"'s things. BEAN: a warm yellow light LONG-SLEEVED tee (shirt / shirtDk, white cuffs cuff, collar), navy knee shorts (shorts /
 *  shortsDk), round red sneakers (shoe / shoeDk / sole); PAL THE GARDENER: a cream long-sleeved shirt (palShirt / palShirtDk), green OVERALLS
 *  (overall / overallDk: one flat trouser block + a round bib), a round straw SUN HAT (hat / hatDk / hatBand), round brown boots (palShoe),
 *  his hair (palHair); the "o" mouth (oMouth). FX: scent swirls (scent / scentDk / scentHi), rain drops on heads (drop / dropHi / dropRing),
 *  sparkles (sparkle). THE MEME: the zoom bubble (thought / thoughtRim / lens), the soil (soilA / soilB / soilC / soilTop / soilDamp /
 *  pebble / pocket), the bacteria (bac / bacDk / bacHi / bacEye), the smell puffs (smell / smellDk), the giant drop (bigDrop / bigDropDk /
 *  bigDropHi), the bubbles (bubble / bubbleHi), the dials (dialFace / dialA / dialB / dialC / pointer), BEAN's big nose (noseBig / noseBigDk),
 *  THE SHARK (shark / sharkDk / sharkBelly / water / waterHi: NO red anywhere near it), the edge glows (glowGold / glowCool). THE GARDEN:
 *  soil (soil / soilDk / soilHi / soilWet), grass verge (grass / grassDk / grassHi), bed planks (plank / plankDk / plankHi), crops (cabbage /
 *  cabbageDk / cabbageHi, pumpkin / pumpkinDk / pumpkinHi, tomatoLeaf / tomatoLeafDk / tomato / tomatoHi), the shed (shed / shedDk / shedRoof /
 *  shedRoofDk / shedWin), the greenhouse (glass / glassHi / glassRib), the hills (hillA / hillB / hillC / hillHaze), the village (houseA..houseD /
 *  roofA / roofB), the storm bank (stormBelly / stormMid / stormTop / stormGold / stormRim), the rain (rain / rainHi / splashRing), dust puffs
 *  (dust / dustDk), the sun ends of the sky (endSky / endSkyRain / haze). OVERLAYS: labels (labelBg / labelInk / labelRim), per-label tags
 *  (stormTag / sniffTag / knowTag / notTag / bacTag / splashTag / bubblesTag / sharkTag + their inks), THE COMMENT BUBBLE (bubbleBg /
 *  bubbleInk / bubbleRim, the icons dropIcon + swirlIcon), THE CHEVRON (chevron / chevronInk). */
export const RN_PAL = {
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a9a", eyeWhite: "#ffffff", eyeInk: "#241726", pupil: "#2a1a20", shine: "#ffffff",
  // BEAN + PAL
  shirt: "#ffd25a", shirtDk: "#d8a02a", cuff: "#ffffff", collar: "#fff0b0", collarDk: "#d8a02a", shorts: "#34407a", shortsDk: "#222a58", sock: "#fff4e4",
  shoe: "#ff4a4a", shoeDk: "#b82a2a", sole: "#ffffff",
  palShirt: "#fff2dc", palShirtDk: "#d8c4a4", overall: "#5aa85a", overallDk: "#2f7a3a", hat: "#f4d488", hatDk: "#c8a050", hatBand: "#e8604a",
  palHair: "#7a4a2a", palHairDk: "#4a2a18", palShoe: "#8a5a3a", oMouth: "#4a1a2a",
  // FX
  scent: "#ffe7a6", scentDk: "#d8a548", scentHi: "#fffbee", drop: "#9fd8ff", dropHi: "#ffffff", dropRing: "#c8ecff", sparkle: "#fff6c8",
  // THE MEME
  thought: "#ffffff", thoughtRim: "#241726", lens: "#e8f6ff",
  soilA: "#a8703e", soilB: "#8a5a32", soilC: "#6e4428", soilTop: "#c89a62", soilDamp: "#5a3a24", pebble: "#c8b8a8", pocket: "#4a2e1e",
  bac: "#7ad85a", bacDk: "#3f9a3a", bacHi: "#c8f8a8", bacEye: "#241726", smell: "#e8e070", smellDk: "#a8b040",
  bigDrop: "#7ac8ff", bigDropDk: "#3a8ad8", bigDropHi: "#ffffff", bubble: "#e8f8ff", bubbleHi: "#ffffff",
  dialFace: "#fff8e8", dialA: "#7ad85a", dialB: "#ffd23a", dialC: "#ff8ac8", pointer: "#2a1c3a", noseBig: "#e8303a", noseBigDk: "#a8182a",
  shark: "#8aa8c8", sharkDk: "#5a7898", sharkBelly: "#f4f8ff", water: "#7ad0f0", waterHi: "#c8f0ff",
  glowGold: "#ffcf5a", glowCool: "#e8f4ff",
  // THE GARDEN
  soil: "#c8925a", soilDk: "#9a6a3e", soilHi: "#e0b07a", soilWet: "#7a5236", grass: "#8ac85a", grassDk: "#5a9a40", grassHi: "#c0e880",
  plank: "#c8925a", plankDk: "#8a5a32", plankHi: "#e8b880",
  cabbage: "#8ad870", cabbageDk: "#4a9a4a", cabbageHi: "#d0f8b0", pumpkin: "#ff9a3a", pumpkinDk: "#d0601a", pumpkinHi: "#ffd08a",
  tomatoLeaf: "#5ab850", tomatoLeafDk: "#2f7a3a", tomato: "#ff4a3a", tomatoHi: "#ffb0a0",
  shed: "#7ab8c8", shedDk: "#4a8898", shedRoof: "#e86a5a", shedRoofDk: "#b04a3a", shedWin: "#fff4c8",
  glass: "#d8f0ff", glassHi: "#ffffff", glassRib: "#e8f0f0",
  hillA: "#9ad06a", hillB: "#7ab85a", hillC: "#b8d890", hillHaze: "#ffd8b0",
  houseA: "#fff0d8", houseB: "#ffe0c8", houseC: "#f0e8ff", houseD: "#e8f4d8", roofA: "#e8705a", roofB: "#c86a8a",
  stormBelly: "#4a4a8a", stormMid: "#6a62a8", stormTop: "#9a90d0", stormGold: "#ffc86a", stormRim: "#fff0c0",
  rain: "#b8dcff", rainHi: "#ffffff", splashRing: "#d8ecff", dust: "#e8c898", dustDk: "#c8a070",
  endSky: "#ffc890", endSkyRain: "#a8b0e8", haze: "#ffd8a8",
  // OVERLAYS
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", stormTag: "#6a62a8", stormInk: "#ffffff", sniffTag: "#8ac04a", sniffInk: "#ffffff",
  knowTag: "#ffd23a", knowInk: "#2a1c3a", notTag: "#ff6a5a", notInk: "#ffffff", bacTag: "#3fae5a", bacInk: "#ffffff", splashTag: "#3a9ae8", splashInk: "#ffffff",
  bubblesTag: "#7ad0f0", bubblesInk: "#2a1c3a", sharkTag: "#ff8a3a", sharkInk: "#ffffff",
  bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", dropIcon: "#7ac8ff", swirlIcon: "#ffe08a", chevron: "#ffd23a", chevronInk: "#241726",
};

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move lands before its key word. "You can smell rain" 0-38 (C1hookTop -> C1hook SLOWLY pushing in 0-44 = THE MOTION FROM FRAME
// 0, mid-sniff) | the pull-back glide 46-64 (via C1mid 54) | "before it even hits you" 46-82 (C1reveal STILL 64-100) || "dark clouds roll in"
// 100-145 (C2storm STILL 100-142: THE STORM BANK rolling over the hills + BEAN + PAL) | (glide 142-158) "you take one sniff... and you just
// know" 150-222 + PAL's sniff in the pause (C2sniff STILL 158-270) || "Now the weird part" 270-304 (C3turn STILL 270-300: THE SUN + THE BANK
// swallowing it + BEAN + PAL + the first drops) | (glide 300-318) "that smell isn't the rain ... tiny bacteria in the dirt ... raindrops smack
// the ground ... tiny bubbles" 325-569 (C3meme STILL 318-558) | (slow push-in 558-590, in the gap after "bubbles") "your nose is crazy good at
// it... better than a shark smelling blood" 576-691 (C3memeIn STILL 590-695) || "happened to you" 706-731, "tell me below" 737-769 (C4ask STILL
// 695-768) | THE LOOP glide 768-792 -> C1hookTop STILL 792-804 -> frame 0 (the push-in starts). (the watermark corner = plain sky / far haze,
// never the sun, a label or a face)
const Pc = (x: number, y: number, z: number): V3 => at(GARDEN, x, y, z);
const BZ = BEAN_SPOT[2];
// C1hook (0-44, 792-804): frame 0 + THE LOOP's landing: TIGHT on BEAN's face mid-sniff (the scent swirls flowing into his nose from the screen-
// right), the storm bank glowing behind him, THE SUN DISC at the left edge (turned HK_A about his head); the face below HOOK_CLEAR_Y; the
// camera PUSHES IN slowly 0-44
const HK_A = (6 * Math.PI) / 180;
const C1hookTop = (f: number) => K(f, Pc(0.14 - 2.35 * Math.sin(HK_A), 1.4, BZ + 2.35 * Math.cos(HK_A)), Pc(0.14, 1.4, BZ), 44);
const C1hook = (f: number) => K(f, Pc(0.14 - 2.05 * Math.sin(HK_A), 1.4, BZ + 2.05 * Math.cos(HK_A)), Pc(0.14, 1.4, BZ), 44);
// C1mid (54): the pull-back's middle: BEAN's head whole on the screen-left (PAL still hidden: palPopAt)
const C1mid = (f: number) => K(f, Pc(0.3, 1.43, 5.2), Pc(0.5, 1.3, 0.8), 45);
// C1reveal (64-100): BEAN + PAL whole among the raised beds, the shed + greenhouse, the hills + village below, THE SUN DISC low left, THE STORM
// BANK filling the right of the sky
const C1reveal = (f: number) => K(f, Pc(0.6, 1.5, 7.6), Pc(0.55, 1.2, 0.6), 46);
// C2storm (100-142): a LOW wide angle looking a touch right + up: THE STORM BANK towering over the hills (rolling in), the sun low left, BEAN +
// PAL small-ish in the lower frame looking up at it; "STORM!" top (never over the sun)
const C2storm = (f: number) => K(f, Pc(-0.6, 0.85, 7.4), Pc(0.6, 1.75, -3), 52);
// C2sniff (158-270): the close two-shot: BEAN mid-shot (head to knees) centre-left, PAL whole on the screen-right, the near bed screen-left;
// room on the screen-right of BEAN's face for the scent swirls; "SNIFF" / "I KNOW!" top
const C2sniff = (f: number) => K(f, Pc(0.52, 1.38, 5.15), Pc(0.52, 1.22, 0.8), 46);
// C3turn (270-300): head-height looking along the sun's bearing: THE SUN + the bank's leading edge in the open sky above both heads, full
// bodies below + the dusty soil where the first drops plop
const C3turn = (f: number) => K(f, Pc(0.8, 1.6, 6.2), Pc(0.15, 1.5, -4.0), 46);
// C3meme (318-558): BEAN + PAL (head to knees) low in frame + THE ZOOM BUBBLE's room ABOVE them; labels top ("NOT THE RAIN") then bottom
const C3meme = (f: number) => K(f, Pc(0.5, 1.555, 6.6), Pc(0.5, 1.555, 0.6), 50);
const C3memeIn = (f: number) => K(f, Pc(0.42, 1.47, 5.3), Pc(0.42, 1.47, 0.3), 50);
// C4ask (695-768): BEAN + PAL (both faces whole, mid-frame) in gentle rain looking into the lens, THE COMMENT BUBBLE above the faces, "TELL ME"
// below them
const C4ask = (f: number) => K(f, Pc(0.5, 1.32, 5.2), Pc(0.5, 1.3, 0.6), 44);
export const CAMS: Record<number, CK[]> = {
  1: [C1hookTop(0), C1hook(44), C1hook(46), C1mid(54), C1reveal(64), C1reveal(100)],
  2: [C2storm(100), C2storm(142), C2sniff(158), C2sniff(270)],
  3: [C3turn(270), C3turn(300), C3meme(318), C3meme(558), C3memeIn(590), C3memeIn(695)],
  4: [C4ask(695), C4ask(768), C1hookTop(792), C1hookTop(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (THE SPLASH 473 (tiny: it's in the bubble), BEAN's dial maxing out 622). Never at the loop. */
const KICKS: [number, number][] = [[SPLASH_F, 0.0004], [622, 0.0003]];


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
/** (QA fix B4) THE WHIP TILTS across the cuts 100 / 270 / 695: the outgoing shot whips DOWN over its last WHIP_OUT frames (accelerating), the
 *  incoming shot arrives still whipping down from above (the sky) and settles in WHIP_IN frames (one continuous motivated move: down from the storm sky, from
 *  the sun, from the rain onto the cast; faces only ever pushed LOWER in frame, clear of the top labels); [cut, strength (fraction of the look distance), sideways share] */
const WHIPS: [number, number, number][] = [[100, -0.2, 0.2], [270, -0.2, -0.2], [695, -0.16, 0.12]];
const WHIP_OUT = 5, WHIP_IN = 8;
const whipOff = (f: number): [number, number] => {
  for (const [c, a, sx] of WHIPS) {
    if (f >= c - WHIP_OUT && f < c) { const u = (f - (c - WHIP_OUT) + 1) / WHIP_OUT; return [a * u * u * sx, a * u * u]; }
    if (f >= c && f < c + WHIP_IN) { const u = 1 - (f - c) / WHIP_IN; return [-a * u * u * u * sx, -a * u * u * u]; }
  }
  return [0, 0];
};
/** the story camera at (id, f): camBase + the cut whips + the kicks (world.ts applies cam.rotateZ(roll)) */
export const camAt = (id: number, f: number): Cam => {
  const b = camBase(id, f);
  const c: Cam = { pos: b.pos, look: b.look, fov: b.fov, roll: b.roll };
  const [wx, wy] = whipOff(f);
  if (wx || wy) {
    const v = sub(c.look, c.pos), dist = len(v), r: V3 = [-v[2] / Math.hypot(v[0], v[2]), 0, v[0] / Math.hypot(v[0], v[2])];
    c.look = [c.look[0] + r[0] * wx * dist, c.look[1] + wy * dist, c.look[2] + r[2] * wx * dist];
  }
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
// mild lens blur only (backgrounds stay readable; the far hills + village soften): [frame, cInf], linearly blended between keys (no pops);
// equal at THE LOOP's ends (804 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.04], [99, 0.04], [100, 0.025], [142, 0.025], [158, 0.035], [269, 0.035], [270, 0.025], [300, 0.025], [318, 0.03], [694, 0.03], [695, 0.035], [768, 0.035], [792, 0.04], [TOTAL, 0.04]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
