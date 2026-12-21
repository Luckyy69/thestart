// "Facesee" (FACE PAREIDOLIA: do you see a face in that outlet? Your car is smiling at you, your toast looks shocked. THE TWIST: your brain
// treats these like REAL faces in a split second (face-selective cortex fires for face-like objects at ~165 ms vs ~130 ms for real faces:
// Hadjikhani et al. 2009, NeuroReport 20(4): 403-407) and even reads their MOOD (Wardle et al. 2020, Nature Communications 11: 4518); and
// scientists found something stranger: most people see these faces as GUYS (Wardle, Paranjape, Taubert & Baker 2022, PNAS 119(5):
// e2117413119). Ends with a direct question: "Has this happened to you? Tell me below!"): Bean Stories short, timed to
// ~/facesee-short/voice/words.json (58 words, the last word "below!" ends 21.12 s = frame 634; voice.wav 21.28 s; the pause is already in
// the voice before "Now the weird part" ("shocked!" ends 162 -> "Now" 204)). NARRATOR "Jeremy" (the energetic young male voice): the edit
// matches his punch (snappy beats, BIG reactions, every gag ON its word).
// TOTAL 669 frames (22.3 s) = the voice + a ~1.2 s loop tail (the comment bubble pops away, PAL slides out of the doorway, the lamp fades, the
// sunrise light returns, the camera glides back into the frame-0 close-up of THE OUTLET FACE = frame 0). The mix is exactly MIX_SAMPLES =
// 1070400 samples at 48 kHz.
//
// THE NEW FORMAT (after "Step", "Tongue", "Tripback", "Happytears", "Callname", "Slowtime", "Rainsmell"; it must NOT look like the cafe, the
// market, the stairway, the bookshop, the country road, the shelter yard, the beach boardwalk, the city park or the vegetable garden): a NEW
// place: a cozy HOME KITCHEN at SUNRISE opening onto a little street: warm pastel walls, chunky ROUNDED cabinets + a chunky solid counter, a
// round wall CLOCK, a chunky retro round-edged TOASTER on the counter, a ROUND wall OUTLET (two round holes + a round ground hole; NO plug,
// NO cord), a round-door WASHING MACHINE under the counter, a chunky round dome LAMP on the ceiling over the counter (no cord, no chain), a
// big ROUND WINDOW over the counter with THE LOW SUNRISE DISC outside, beyond it a tiny street: a round cute CAR parked nose-in by the curb +
// a rounded HOUSE across the street; a rounded doorway jamb on the screen-right with a big ROUND light switch. A PUNCHY first 3 s (motion
// from frame 0: tight on THE OUTLET FACE (two round holes + a round "o" hole: it looks shocked) with a soft round FACE-DETECT RING popping
// round it, then a WHIP-PAN to BEAN's face doing a DOUBLE TAKE (big eyes), the camera pushing in), NO FOLLOW SIGN, a COMMENT-BUBBLE ending
// ("HAPPENED / TO YOU?" + a DRAWN round outlet-face icon, "TELL ME" + a bouncing round chevron). Maximum relatability: everyone has seen a
// face in a thing.
//
// ===================== THE CHANNEL STANDARD ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Facesee.tsx): "YOUR BRAIN / SEES / FACES" ("FACES" yellow). FULLY VISIBLE ON FRAME
//   0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> ~HOOK_BOTTOM), out by HOOK_OUT 75; FACES punches ON
//   "face" 18 (HOOK_PULSE, pulseBounce). The outlet face (C1outlet) + BEAN's face (C1bean) sit BELOW HOOK_CLEAR_Y. Captions OFF 0-76 (CAP_OFF).
// 2 SHORT: 22.3 s, 4 shots, 3 HARD cuts (73 "Your car" (THE CAR SMILES + THE TOAST POPS), 204 "Now" (THE TURN: PAL flicks the lamp on + THE
//   PEAK: THE FACE DETECTOR), 569 "Has" (THE QUESTION)), every gag on its word.
//
// THE OBJECT FACES (the stars; NO real eyes are ever added to an object in the 3D world: the face is made ONLY of the object's real parts):
//   THE OUTLET   two round holes = the eyes, the round ground hole below = a round "o" mouth: SHOCKED.
//   THE CAR      the two round headlights = the eyes, the grille = a closed smile curve: SMILING.
//   THE TOAST    two round burn marks = the eyes, a round burn mark below = a round "o" mouth: SHOCKED.
//   THE WASHER   the two round dials = the eyes, the round door = an "o" mouth: surprised / grumpy.
//   THE HOUSE    two round windows = the eyes, the round-topped door = the mouth (design only: no ring).
//   A soft round FACE-DETECT RING (fx: a soft glowing round ring, never a hard bar) pops round each face when BEAN notices it (faceRingAt).
//   Only INSIDE THE MEME BUBBLE do the faces get cute expression reads (round emoji-like stickers, drawn in-house).
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Do you see a face... in that outlet? Your car is smiling at you. Your toast looks shocked!"), ONE twist
//   building in three steps ("Now the weird part. Your brain treats these like real faces... in a split second. It even reads their mood! And
//   scientists found something stranger. Most people see these faces as... guys!"), the question ("Has this happened to you? Tell me below!").
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("outlet" 52 (C1reveal), "car is smiling at you" 79-108 (C2window),
//   "toast looks shocked" 126-142 (C2toast), "real faces" 273-283, "split second" 316-326, "reads their mood" 357-371, "something stranger"
//   442 (C3meme), "guys" 544 (C3memeIn), "happened to you" 579-591, "tell me below" 607-617 (C4ask)). Glides >= 12 frames, eased, never
//   through a prop / character; THE ONE WHIP-PAN is the hook's (10-18: outlet -> BEAN). THE LOOP: 669 flows into 0 (the camera glides back
//   to C1outletTop, no cut).
// 3 LIGHT sunrise in THE KITCHEN: "sunrise" (THE LOW SUNRISE DISC through the round window (sunDiscPt), warm gold light raking low across the
//   kitchen from the window side, LONG SOFT shadows across the floor toward the lens, BLUE shade under the counter + in the corners, a little
//   warm haze in the air; faces bright) -> "Now the weird part" 204 (C3turn STILL, THE CAUSE IN FRAME): PAL presses the big round light switch
//   (palPressAt 204-214), THE ROUND DOME LAMP over the counter GLOWS ON (lampAt 210-216: we SEE the round bulb light up + a warm pool on the
//   counter) as THE SUN SLIPS BEHIND THE HOUSE across the street (sunDipAt 204-228) -> "lamp" (cozy warm-amber lamp light from above, the
//   window a soft blue morning sky; never dark) -> THE LOOP: the lamp fades (636-656) + the sun slides back out from behind the house (640-662):
//   "lamp" -> "sunrise" 640-662 = frame 0.
// 4 FACES one feeling per line (frame 0: THE OUTLET looking shocked, the ring popping // the whip: BEAN's DOUBLE TAKE (a glance, back to the
//   lens, SNAP back: eyes go WIDE + a round "!" pop) // "Your car is smiling at you": BEAN at the window, a double take at the grinning car //
//   "Your toast looks shocked!": the toast POPS (by itself), lands on the plate, its burn marks = a shocked face; BEAN's eyes wide, then a
//   SLOW look into the lens (deadpan amazement) // the turn: PAL deadpan, flicks the lamp on // the meme: BEAN's GROWING AMAZEMENT (eyes
//   wider on "real faces", "split second", "mood"; a small "o" on "stranger"; a big grin on "guys"), PAL deadpan, then GRINNING at the
//   mustaches // the ask: BEAN + PAL side by side looking into the lens, BEAN a BIG GRIN, PAL grinning; the outlet behind them wears a tiny
//   mustache sticker (the payoff)). HANDS NEVER AT THE FACE: noticing = the eyes going wide + the head turn + the round "!" pop; NO POINTING
//   at anything, ever (BEAN LOOKS; his head turns).
//   THE MEME ONLY at the peak (238-566): "FACE DETECTOR" (thoughtAt / brainAt / radarAt / stopwatchAt / moodAt / mustacheAt): a big round
//   THOUGHT BUBBLE: THE BRAIN (a round cute pink-orange blob with soft folds, a tiny round cap, round dot eyes, a closed smile; NO ARMS)
//   sits at a ROUND RADAR SCREEN (a round green-glowing screen on a round console, a soft round sweep glow); the object faces (outlet, car,
//   toast, washer) ZIP onto the screen one by one and each gets a round GREEN face-detect ring with a "BEEP" ("FACE!" ON "faces" 283); a fast
//   round STOPWATCH spins + stops at a split second ("0.17 SEC" ON "second" 326); MOOD READING: each face on the screen gets a cute round
//   expression sticker (happy, shocked, grumpy) ("MOOD: / SHOCKED" ON "reads" 357); "something stranger" 442: the screen tints violet, the
//   brain tilts its head, the faces line up; THE TWIST: the brain HOPS + stamps a little round MUSTACHE sticker on every face one by one,
//   boing-boing-boing (outlet 524, car 531, toast 538, washer 544) ("GUYS!" ON "guys" 544, ta-da). NEW vs every earlier short (checked
//   src/videos/*: a soil zoom bubble + shark dials (rainsmell), a drop tower + photo stack (slowtime), a sorter + VIP stamp (callname), gauges
//   (alarm, blush, happytears), filing cabinets (name): never a radar screen of object faces, never a stopwatch read, never mustache stickers).
// Every character GENERIC: BEAN (messy brown hair, his normal RED cartoon nose, CUTE DOT EYES; morning clothes: a coral LONG-SLEEVED tee with
//   white cuffs, navy knee shorts (ONE flat block), round sky-blue slippers); PAL (sleepy roommate: round messy bed-head hair, a lilac
//   long-sleeved PYJAMA top with round buttons, ONE flat pyjama-trouser block (lilac, round cream dots), round fuzzy slippers; deadpan).
//   THE BRAIN (meme only; armless). Never tall capsules.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding: RAINSMELL_QA (fx in front of bodies at crotch height; near-lens fx
//   over the watermark; blobs on the face reading as snot; a giant prop covering label letters; captions over labels; jump cuts; long rest
//   arms with mittens at hip height), SLOWTIME_QA (PAL's face cut at the frame edge on exits + reveals; held things beside the face; falling
//   arms as fist lumps at head height; labels over the sun), CALLNAME_QA (shorts / trousers = ONE flat straight-sided block, never two round
//   lobes at crotch height; a raised arm = ONE bent arm with an OPEN palm, never a straight sideways arm with a fist; puffs never over faces;
//   nobody behind another's hips; nothing pole-like at hip height; flat towels never thin bars), HAPPYTEARS_QA, STEP_QA, TRIPBACK_QA,
//   TONGUE_QA, LEMON_QA): NO hand pose may read as an obscene gesture in ANY frame (never a lone upright digit, NO thumbs-up, no bumps or
//   thumb nubs on fists, no raised lone mitten, no claws, NO POINTING; blends included; every arm turn uses safeTurn / shortest-path blends).
//   OPEN four-lobe palms (the bump-free mitten) / smooth fists only; no straight sideways arm ending in a fist. Arms SHORT, BENT, SLEEVED (no
//   long upright arm tubes); arms never cross faces. HANDS NEVER AT THE FACE. Hands NEVER in front of the lower belly, hips or crotch. REST =
//   arms hanging relaxed at the sides, short + bent, the mittens at the belly SIDES; NEVER two round fists / shapes side by side at chest OR
//   crotch height. THE ONE GESTURE: PAL's switch press 204-222 (ONE bent arm, an OPEN palm flat on the round switch beside his shoulder,
//   never toward his face, never a fist, never a digit). NOBODY HOLDS ANYTHING (no toast, no cups, no mugs, no utensils: the toast pops +
//   lands BY ITSELF). EVERYONE STANDS: NO kneeling, NO sitting. LEGS short, chunky, ROUND slippers; SHORTS / PYJAMA TROUSERS = one flat
//   straight-sided block. NO TONGUE. NO OPEN MOUTH showing its inside (a shocked mouth = a small round "o" with a dark fill only). No tube /
//   worm / streak fx; no bar / line ticks: speed = ROUND puffs, round rings + the round clock / stopwatch face only. No ropes, cables, cords,
//   nets, hoses (THE OUTLET HAS NO PLUG + NO CORD; THE TOASTER HAS NO CORD; THE LAMP HAS NO CORD / CHAIN). No smoking / alcohol / drinks. No
//   brands, no logos (the car + the toaster are generic: no badges), no readable text except the labels. NOTHING stick-, knob- or tube-shaped
//   at belly / hip height near anyone (no table legs, chair legs, broom handles, cords, sticks; the counter is chunky + solid; NO chairs, NO
//   table). No character directly behind another's hips. Faces (BEAN, PAL) never cropped (whole head in close-ups; PAL is drawn only in shots
//   3 + 4 and slides out of the doorway BEFORE the loop glide). Labels never over a face; max label width ~0.86 of the frame at the PEAK of
//   the pop (stack lines). Labels >= 6 % of the frame height and READABLE ON their key word ("OUTLET?" 52, "SMILING!" 90, "SHOCKED!" 142,
//   "FACE!" 283, "0.17 SEC" 326, "MOOD: / SHOCKED" 357, "GUYS!" 544, "HAPPENED / TO YOU?" 579, "TELL ME" 607): SETTLED (no scaling, no motion
//   blur) on the key-word frame. Slates / labels appear only after the camera LANDS. Watermark + captions + hook text on (Facesee.tsx). The
//   watermark corner (top-left) stays clear on every frame. No hard light-shaft lines (soft feathered pools only), a VISIBLE light source:
//   THE SUNRISE DISC through the window (0-228 + from 640) / THE LAMP (210-656). No signs on poles. No full-black frames. Overlays exit with
//   a swell + fade (exitK / ovOp: never a lingering speck); overshoots stay 4 % inside the frame edges.
// World units metres. ONE PLACE:
//   KITCHEN (0,0,0)  THE HOME KITCHEN (every shot): the floor at y 0; the lens mostly looking toward -z at the BACK WALL (BACK_Z) with the
//                    chunky counter along it, the round window over its left part (the street + the sunrise beyond), the outlet on the
//                    backsplash, the washer under the counter, the lamp over it, the doorway jamb + the round switch on the screen-right.
//                    BEAN stands at BEAN_SPOT in front of the counter (shot 2: BEAN_WIN, by the window + the toaster), PAL beside him on the
//                    screen-right at PAL_SPOT by the switch (a clear gap; the outlet shows in the gap between them).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF, WEF } from "./words";

export const FPS = 30;
export const TOTAL = 669;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1070400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const KITCHEN: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Facesee.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM. The outlet face (C1outlet) + BEAN's face (C1bean)
 *  sit below HOOK_CLEAR_Y while it shows. FACES punches on "face" 18 (HOOK_PULSE, the bounce peaks ON 18). */
export const HOOK_LINES = ["YOUR BRAIN", "SEES", "*FACES*"];
export const HOOK_OUT = 66, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.face - 2];
/** the pauses (frames, [a, b)): THE BREATH "shocked!" -> "Now" (162-204: BEAN's slow look into the lens; the cut 204), PAUSE1 "face..." ->
 *  "in" (the double take lands), PAUSE2 "outlet?" -> "Your" (the reveal holds; the cut 73), PAUSE3 "you." -> "Your" (the glide to the
 *  toaster), PAUSE4 "part." -> "Your" (the glide to C3meme; the bubble pops), PAUSE5 "faces..." -> "in" (FACE! holds), PAUSE6 "second." ->
 *  "It" (the stopwatch stops), PAUSE7 "mood!" -> "And", PAUSE8 "stranger." -> "Most" (the push-in lands), PAUSE9 "as..." -> "guys!" (THE
 *  MUSTACHE STAMPS: boing-boing-boing), PAUSE10 "guys!" -> "Has" (the cut 569), PAUSE11 "you?" -> "Tell". CAP_OFF = captions hidden 0-76. */
export const PAUSE: [number, number] = [WEF.shocked, WF.now];
export const PAUSE1: [number, number] = [WEF.face, WF.in];
export const PAUSE2: [number, number] = [WEF.outlet, WF.your];
export const PAUSE3: [number, number] = [WEF.you2, WF.your2];
export const PAUSE4: [number, number] = [WEF.part, WF.your3];
export const PAUSE5: [number, number] = [WEF.faces, WF.in2];
export const PAUSE6: [number, number] = [WEF.second, WF.it];
export const PAUSE7: [number, number] = [WEF.mood, WF.and];
export const PAUSE8: [number, number] = [WEF.stranger, WF.most];
export const PAUSE9: [number, number] = [WEF.as, WF.guys];
export const PAUSE10: [number, number] = [WEF.guys, WF.has];
export const PAUSE11: [number, number] = [WEF.you3, WF.tell];
export const CAP_OFF: [number, number] = [0, 76];
/** THE LOOP grid: 669 frames = 1070400 samples = 48 beats x 22300 samples EXACTLY (12 bars of 4/4). LOOP_N = 24 whole idle cycles per loop
 *  (CYC_P = 27.875 frames: breathing, the steam-free toaster glint, the haze drift); BEAT_P = CYC_P / 2 = 13.9375 frames = 129.15 BPM (the
 *  bouncy groove for the energetic narrator), 48 beats per loop (frame 0 = a downbeat; beat b at sample b x 22300). Every periodic idle in a
 *  looping shot (1, 4) is cyc(f, k) (k whole, or a whole fraction of LOOP_N: 1/2, 1/3, 1/4, 1/6, 1/8, 1/12, 1/24) or is still at 0 and 669.
 *  Never use f % CYC_P. */
export const LOOP_N = 24;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (C1outletTop -> C1outlet push-in 0-10 -> THE WHIP-PAN 10-18 -> C1bean STILL 18-36 -> glide 36-46 -> C1reveal STILL
  //      46-73; "sunrise"; HARD CUT 73) ----
  do: 0,          // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: TIGHT on THE OUTLET FACE (two round holes + a round "o" hole: SHOCKED) on the
  you: 6,         //   warm backsplash, a soft round FACE-DETECT RING POPPING round it (faceRingAt "outlet": mid-pop on 0), the camera PUSHING IN
  see: 9,         //   (0-10); hook text "YOUR BRAIN / SEES / FACES"
  a: 14,          // THE WHIP-PAN 10-18 (fast, round motion puffs only, never streaks) onto BEAN's face: THE DOUBLE TAKE on "face..." 18-34
  face: 18,       //   (doubleTakeAt: a glance toward the outlet 18-21, back to the lens 22-25, SNAP back 27-29 + eyes WIDE + a round "!" pop 28);
                  //   FACES punches 16-18 (HOOK_PULSE)
  in: 42,         // "IN THAT OUTLET?": the glide 36-46 pulls back -> C1reveal STILL 46-73: BEAN in the sunrise kitchen, the outlet on the
  that: 47,       //   backsplash beside him (its ring RE-POPS 46-52, SETTLED ON "outlet" 52), the round window + the sunrise disc, the toaster,
  outlet: 52,     //   the washer, the clock; "OUTLET?" label (OUTLET_SCR, bottom: the hook text is up top; from 46, SETTLED ON "outlet" 52, held to
                  //   70); BEAN staring at the outlet, eyes wide
  // ---- shot 2 THE CAR + THE TOAST (HARD CUT 73; C2window STILL 73-110 -> glide 110-124 -> C2toast STILL 124-204; "sunrise") ----
  cut1: 73,
  your: 73,       // "YOUR CAR IS SMILING AT YOU.": BEAN by the round window (BEAN_WIN); outside, the round cute CAR parked nose-in by the curb:
  car: 79,        //   its headlights + grille = a big closed SMILE (carAt: a headlight glint + a tiny happy suspension bounce ON "smiling" 90);
  is: 86,         //   its FACE-DETECT RING pops 84-90 (SETTLED 90); BEAN's DOUBLE TAKE at it 84-97 (+ "!" 95); "SMILING!" label (SMILING_SCR: from
  smiling: 90,    //   84, SETTLED ON "smiling" 90, held to 110); the sunrise disc above the car roof
  at: 104,
  you2: 108,
  your2: 120,     // "YOUR TOAST LOOKS SHOCKED!": the glide 110-124 lands C2toast (BEAN + the counter: the chunky retro toaster, the round plate);
  toast: 126,     //   THE TOAST POPS by itself ON "toast" 126 (toastAt: ka-CHUNK, it flies up in an arc 126-137 with a little spin), LANDS
  looks: 135,     //   standing on the round plate 137 (a squash + a clink), its burn marks = a SHOCKED face to the lens; its FACE-DETECT RING pops
  shocked: 142,   //   136-142 (SETTLED 142); BEAN's eyes go WIDE 138-150 (noticeAt); "SHOCKED!" label (SHOCKED_SCR: from 136, SETTLED ON
                  //   "shocked" 142, held to 168); then THE BREATH 162-204: BEAN turns a SLOW look into the lens (lookCamAt 152-200: deadpan
                  //   amazement, one slow blink at 182)
  // ---- shot 3 THE TURN + THE FACE DETECTOR (HARD CUT 204; C3turn STILL 204-222 -> glide 222-238 -> C3meme STILL 238-444 -> push-in
  //      444-470 -> C3memeIn STILL 470-569; "sunrise" -> "lamp" 208-226) ----
  cut2: 204,
  now: 204,       // "NOW THE WEIRD PART.": the wide kitchen: PAL (first seen here, deadpan, at the doorway jamb) PRESSES the big round switch
  the: 209,       //   (palPressAt 204-222: ONE bent arm, an OPEN palm) -> THE DOME LAMP GLOWS ON 210-216 (lampAt: the round bulb lights, a warm pool
  weird: 213,     //   on the counter) while THE SUN SLIPS BEHIND THE HOUSE across the street (sunDipAt 204-228) -> "lamp" light 208-226; BEAN
  part: 221,      //   blinks up at the lamp
  your3: 238,     // "YOUR BRAIN TREATS THESE LIKE REAL FACES...": THE FACE DETECTOR BUBBLE pops above them (thoughtAt 238-246, SETTLED 246):
  brain: 244,     //   THE BRAIN (round, pink-orange, a tiny cap, NO ARMS) at a ROUND RADAR SCREEN (radarAt: the screen glows on 244-252, a round
  treats: 253,    //   sweep glow from 246); the object faces ZIP onto the screen one by one (outlet 256, car 262, toast 268, washer 274); in the
  these: 261,     //   world the real washer's ring pops 255-261 ("these"); each screen face gets a round GREEN FACE-DETECT RING with a BEEP (276,
  like: 266,      //   278, 280, 282) -> "FACE!" tag INSIDE THE BUBBLE (from 277, SETTLED ON "faces" 283, held to 306) + the cool-white edge flash
  real: 273,      //   (glowAt.flash 283-296) + camera kick; BEAN's eyes go wider (beanMoodAt.amazed step 1)
  faces: 283,
  in2: 310,       // "IN A SPLIT SECOND.": a fast round STOPWATCH pops beside the screen (stopwatchAt 306-312), its round hand SPINS 312-326 and
  a2: 314,        //   STOPS at 0.17 of the dial ON "second" 326 (a tick-click + a little bounce); "0.17 SEC" tag INSIDE THE BUBBLE (from 320,
  split: 316,     //   SETTLED ON "second" 326, held to 344); BEAN amazed step 2
  second: 326,
  it: 344,        // "IT EVEN READS THEIR MOOD!": each screen face gets a cute round EXPRESSION sticker (moodAt: car HAPPY 350, toast SHOCKED 354,
  even: 349,      //   outlet SHOCKED 358, washer GRUMPY 362: round emoji-like stickers drawn in-house, never an emoji font); "MOOD: / SHOCKED"
  reads: 357,     //   label (MOOD_SCR, bottom, stacked: from 351, SETTLED ON "reads" 357, held to 386); BEAN amazed step 3
  their: 365,
  mood: 371,
  and: 391,       // "AND SCIENTISTS FOUND SOMETHING STRANGER.": the brain squints at the screen; ON "stranger" 442 the screen tints VIOLET (radarAt
  scientists: 399,//   .odd 436-470), the brain TILTS its head (brainAt.tilt), the four faces slide into a neat row (radarAt.row 446-470); BEAN a
  found: 421,     //   small round "o" 440-470, PAL glances up; the camera pushes in 444-470 (C3memeIn lands before "Most" 473)
  something: 429,
  stranger: 442,
  most: 473,      // "MOST PEOPLE SEE THESE FACES AS... GUYS!": the brain winds up (brainAt.hop) and in the pause STAMPS a little round MUSTACHE
  people: 482,    //   sticker on every face, one by one, BOING-BOING-BOING (mustacheAt: outlet 524, car 531, toast 538, washer 544 = the "ta-da");
  see2: 491,      //   "GUYS!" label (GUYS_SCR, bottom, big: from 538, SETTLED ON "guys" 544, held to 562) + the gold edge glow (glowAt.gold 544-560)
  these2: 497,    //   + camera kick; the brain proud-bounces; BEAN a big grin, PAL finally GRINS at the mustaches (palMoodAt.grin 546-569); the
  faces2: 503,    //   bubble out 560-566
  as: 514,
  guys: 544,
  // ---- shot 4 THE QUESTION + THE LOOP (HARD CUT 569; C4ask STILL 569-644 -> THE LOOP glide 644-662 -> C1outletTop STILL 662-669; "lamp" ->
  //      "sunrise" 640-662) ----
  cut3: 569,
  has: 569,       // "HAS THIS HAPPENED TO YOU?": BEAN + PAL side by side looking into the LENS (lookCamAt), BEAN a BIG GRIN, PAL grinning; the
  this: 574,      //   OUTLET on the backsplash in the gap between them wears a tiny round MUSTACHE sticker (mustacheAt "real": boings on 572);
  happened: 579,  //   THE COMMENT BUBBLE (BUBBLE_SCR, bubbleAt: pops in 572-578, SETTLED ON "happened" 579, held to 636, out 636-641): "HAPPENED /
  to: 588,        //   TO YOU?" (stacked) + a DRAWN round outlet-face icon (never an emoji font)
  you3: 591,
  tell: 607,      // "TELL ME BELOW!": "TELL ME" + the round CHEVRON (TELL_SCR, arrowAt: SETTLED ON "Tell" 607 (from 601), bouncing DOWN from 609,
  me: 614,        //   held to 636, out 636-641)
  below: 617,
  loop: 636,      // THE LOOP: the bubble + chevron out 636-641, the outlet's mustache pops off 640-646, PAL SLIDES out through the doorway to the
                  //   screen-right (PAL_EXIT 636-644: out of frame before the glide), the lamp fades 636-656, the sun slides back out from behind
                  //   the house 640-662 ("lamp" -> "sunrise" 640-662); the camera glides 644-662 back to C1outletTop = frame 0 (the outlet's
                  //   ring starts popping again from 666)
  end: 669,
} as const;

export type Look = "sunrise" | "lamp";
export type Place = "kitchen";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 73, look: "sunrise", place: "kitchen", light: "golden" },    // THE HOOK (the outlet face, the whip, the double take) + the reveal (OUTLET?)
  { id: 2, a: 73, b: 204, look: "sunrise", place: "kitchen", light: "golden" },  // THE SMILING CAR (SMILING!) + THE SHOCKED TOAST (SHOCKED!) + the slow look
  { id: 3, a: 204, b: 569, look: "sunrise", place: "kitchen", light: "golden" }, // THE TURN (PAL's lamp: lamp 208-226) + THE FACE DETECTOR (the meme)
  { id: 4, a: 569, b: 669, look: "lamp", place: "kitchen", light: "golden" },    // HAPPENED TO YOU? + TELL ME + THE LOOP (sunrise 640-662)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["sunrise", "lamp", 208, 226, "kitchen"],   // "Now the weird part": PAL flicks the lamp on + the sun slips behind the house -> cozy lamp light
  ["lamp", "sunrise", 640, 662, "kitchen"],   // THE LOOP: the lamp fades, the sun slides back out = frame 0
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1 };
export const CUTS = [73, 204, 569, 646];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Facesee.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 27.875 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 48 per loop: loop-safe) + the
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




// ---------------- contract points (local to KITCHEN) ----------------
export const GROUND_Y = 0;
/** THE HOME KITCHEN (local to KITCHEN; every shot). The lens mostly looks toward -z at the BACK WALL.
 *  THE ROOM: a warm pastel kitchen (FLOOR_Y 0: soft round-cornered tiles in big calm squares (a canvas texture, never busy), the BACK WALL at
 *  BACK_Z (warm cream, a pastel tiled BACKSPLASH between the counter + the upper cabinets), a LEFT wall at LEFT_X, the CEILING at CEIL_Y,
 *  the rounded DOORWAY JAMB on the screen-right (JAMB_X: a chunky rounded wall end from the back wall forward to JAMB_Z1; the hall beyond is
 *  a soft warm blur). NO chairs, NO table, NO stools, NO mop, NO broom: nothing stick-shaped anywhere.
 *  THE COUNTER: ONE chunky SOLID rounded counter along the back wall (COUNTER_X0..X1, COUNTER_Z0..Z1, top COUNTER_Y): rounded base-cabinet
 *  doors with round knobs set flush (no handles sticking out), a thick rounded worktop edge. Upper cabinets (UPPER_CAB) right of the window.
 *  THE WINDOW: a big ROUND window (WINDOW_C, WINDOW_R) over the counter's left part (a thick rounded frame, a round sill; open glass: the
 *  street + THE SUNRISE beyond); a round wall CLOCK (CLOCK_C, CLOCK_R: a round face with round dots, two short rounded hands; no numerals).
 *  OUTSIDE (seen through the window; the street ground sits higher at OUT_Y: a garden-level kitchen): a little front apron + THE CAR parked
 *  NOSE-IN by the curb (CAR_C, its face CAR_FACE toward the window: two round headlights = eyes, a rounded grille = a closed SMILE curve; NO
 *  badge, no plate text, no antenna), the street (CURB_Z), THE HOUSE across it (HOUSE_C: a rounded pastel house, a round roof; two round
 *  windows = eyes, a round-topped door = a mouth: HOUSE_FACE), round trees, THE SUNRISE DISC low above the street (sunDiscPt; it slips
 *  behind the house 204-228 and comes back 640-662).
 *  THE PROPS (props'): THE TOASTER (TOASTER_C: a chunky retro round-edged toaster, two round-ended slots, a round lever knob set flush, NO
 *  cord, no brand), THE TOAST (toastAt), THE PLATE (PLATE_C, PLATE_R: a round plate on the counter), THE OUTLET (OUTLET_C, OUTLET_R: a round
 *  wall plate on the backsplash: two round holes = the eyes (OUTLET_EYE), one round ground hole below = an "o" mouth (OUTLET_MOUTH); NO
 *  plug, NO cord), THE WASHER (WASHER_C under the counter: a round DOOR (WASHER_DOOR, WASHER_DOOR_R) = an "o" mouth, two round DIALS above it
 *  (WASHER_DIAL) = the eyes), THE LAMP fixture (LAMP_C, LAMP_R: a chunky round glass dome mounted flush to the ceiling: NO cord, no chain, no
 *  rod), THE SWITCH (SWITCH_C, SWITCH_R: a big round push-button plate on the jamb's face toward -x, at PAL's shoulder height). */
export const FLOOR_Y = 0, BACK_Z = -1.0, LEFT_X = -2.6, CEIL_Y = 2.6;
export const JAMB_X = 1.35, JAMB_W = 0.25, JAMB_Z1 = 0.9;
export const COUNTER_X0 = -1.55, COUNTER_X1 = JAMB_X, COUNTER_Z0 = BACK_Z, COUNTER_Z1 = -0.38, COUNTER_Y = 0.92;
/** the upper cabinets [x0, x1, y0, y1, depth] (right of the window, over the outlet) */
export const UPPER_CAB: [number, number, number, number, number] = [0.05, JAMB_X, 1.62, 2.3, 0.34];
export const WINDOW_C: V3 = [-0.85, 1.55, BACK_Z], WINDOW_R = 0.58;
export const CLOCK_C: V3 = [-1.95, 1.8, BACK_Z + 0.015], CLOCK_R = 0.17;
/** THE TOASTER (its base centre ON the counter) + its size [w (x), h, d (z)]; the slot tops at TOAST_SLOT_Y */
export const TOASTER_C: V3 = [-0.05, COUNTER_Y, -0.72];
export const TOASTER_SIZE: V3 = [0.3, 0.21, 0.17];
export const TOAST_SLOT_Y = COUNTER_Y + 0.21;
/** THE TOAST (a soft rounded slice, TOAST_W x TOAST_H, a golden crust; its face = two round burn marks + one round "o" burn mark, facing the
 *  lens once it stands on the plate) */
export const TOAST_W = 0.13, TOAST_H = 0.14;
export const PLATE_C: V3 = [0.27, COUNTER_Y, -0.62], PLATE_R = 0.11;
export const OUTLET_C: V3 = [0.52, 1.12, BACK_Z + 0.01], OUTLET_R = 0.075;
/** the outlet's holes (outlet-local metres: x right, y up): the two round EYE holes (+-x, y, r) + the round "o" MOUTH hole (y, r) */
export const OUTLET_EYE: V3 = [0.024, 0.018, 0.011], OUTLET_MOUTH: [number, number] = [-0.03, 0.014];
/** THE WASHER: body centre on the floor (w 0.6, h 0.86, under the counter; its front flush with the counter front), the round door, the two
 *  round dials ([dx, y, r]) */
export const WASHER_C: V3 = [-1.05, 0, -0.69];
export const WASHER_DOOR: V3 = [-1.05, 0.4, COUNTER_Z1 + 0.01], WASHER_DOOR_R = 0.19;
export const WASHER_DIAL: V3 = [0.1, 0.74, 0.035];
/** (QA B10) the lamp sits centre-right over the counter (clear of the top-left watermark corner in the two-shots) */
export const LAMP_C: V3 = [0.62, 2.32, -0.42], LAMP_R = 0.17;
/** (QA r2) THE SWITCH: a round plate FACING THE LENS (+z) on a small mount block that sticks out of the jamb wall, right beside PAL's
 *  shoulder side at chest height (SWITCH_C = the plate's front face centre; the block spans SWITCH_C x - SWITCH_R .. JAMB_X) */
export const SWITCH_C: V3 = [JAMB_X - 0.1, 1.0, 0.16], SWITCH_R = 0.09;
/** OUTSIDE: the street-side ground height, THE CAR (base centre; nose-in toward +z, its front at CAR_C z + CAR_L / 2), its face point, the
 *  curb line, THE HOUSE across the street (base centre, width, wall height; a round roof up to ~HOUSE_TOP) + its face point */
export const OUT_Y = 0.45;
export const CAR_C: V3 = [-0.95, OUT_Y, -3.7], CAR_L = 2.1, CAR_W = 1.45;
export const CAR_FACE: V3 = [-0.95, OUT_Y + 0.55, CAR_C[2] + CAR_L / 2 + 0.03];
export const CURB_Z = -5.0;
export const HOUSE_C: V3 = [-3.3, OUT_Y, -14.0], HOUSE_W = 5.0, HOUSE_H = 3.0, HOUSE_TOP = OUT_Y + 5.2;
export const HOUSE_FACE: V3 = [-3.3, OUT_Y + 1.6, HOUSE_C[2] + 2.5];
/** THE SUNRISE DISC (sets paints it on the far plane SUN_Z, sunDiscPt): seen from the WINDOW centre it sits SUN_DX0 deg right of straight out
 *  (-z) at SUN_EL0 deg up (open sky above the car roof, right of the house) and slips to (SUN_DX1, SUN_EL1) = BEHIND THE HOUSE as sunDipAt
 *  goes 0 -> 1. The KEY LIGHTS (looks.ts): the low sunrise key from the window side (FC_SUN_*), the warm lamp key from above (FC_LAMP_*). */
export const SUN_Z = -300, SUN_R_DEG = 2.3, SUN_DX0 = 3, SUN_EL0 = 5, SUN_DX1 = -5, SUN_EL1 = 2.5;
export const FC_SUN_BEARING = 268, FC_SUN_EL = 9;
export const FC_LAMP_BEARING = 280, FC_LAMP_EL = 62;
/** BEAN's spot (local; his BASE = the floor point between his feet): shots 1, 3, 4. BEAN_WIN: shot 2 (by the window + the toaster) */
export const BEAN_SPOT: V3 = [-0.25, GROUND_Y, 0.35];
export const BEAN_WIN: V3 = [-0.5, GROUND_Y, 0.18];
/** (QA B2) shot 4 (C4ask, the tighter two-shot): BEAN + PAL a touch closer together round the outlet (a cheat on the cut 569) */
export const BEAN_ASK: V3 = [0.06, GROUND_Y, 0.35];
export const PAL_ASK: V3 = [0.98, GROUND_Y, 0.12];
/** PAL's spot (local; beside BEAN on the screen-right by the doorway jamb + the switch, a clear gap: the outlet shows between them): shots 3,
 *  4. PAL_OUT = out through the doorway beyond the screen-right edge (THE LOOP's exit, PAL_EXIT) */
export const PAL_SPOT: V3 = [0.86, GROUND_Y, 0.12];
export const PAL_OUT: V3 = [2.3, GROUND_Y, 0.12];
/** head centre height above the base (standing) */
export const STAND_HEAD_DY = BEAN_HEAD_Y;
/** the object faces (rings, notices, the meme thumbnails, the mustaches) */
export type Obj = "outlet" | "car" | "toast" | "washer" | "house";
/** a face's soft ring radius (m) round its face point (faceAt) */
export const FACE_R: Record<Obj, number> = { outlet: 0.11, car: 0.6, toast: 0.12, washer: 0.36, house: 1.5 };

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "OUTLET?" (BOTTOM: the hook
 *  text is up top until 75), "SMILING!" / "SHOCKED!" (top), "MOOD: / SHOCKED" + "GUYS!" (bottom: THE FACE DETECTOR is up top), THE THOUGHT
 *  BUBBLE (THOUGHT_SCR: centre x, y, half width as a fraction of the frame WIDTH; above both heads, its round tail dots run DOWN to BEAN's
 *  head; "FACE!" + "0.17 SEC" are drawn INSIDE it by ov_thought), THE COMMENT BUBBLE (BUBBLE_SCR: centre + text cap; two stacked lines),
 *  "TELL ME" + the chevron (TELL_SCR). All clear of faces (BEAN, PAL), the hook band 0-75 (.125-.36), the sun disc and the watermark corner
 *  (x < .39, y .066-.125); max width .86. FIRST PASS: the cam pass re-checks each. */
export const OUTLET_SCR: [number, number, number] = [0.5, 0.8, 0.075];
export const SMILING_SCR: [number, number, number] = [0.5, 0.2, 0.08];
export const SHOCKED_SCR: [number, number, number] = [0.5, 0.2, 0.08];
export const MOOD_SCR: [number, number, number] = [0.5, 0.82, 0.068];
export const GUYS_SCR: [number, number, number] = [0.5, 0.8, 0.1];
export const THOUGHT_SCR: [number, number, number] = [0.5, 0.3, 0.42];
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065];
export const TELL_SCR: [number, number, number] = [0.5, 0.78, 0.065];

// ---------------- anchors (world) ----------------
const Pw = (x: number, y: number, z: number): V3 => at(KITCHEN, x, y, z);
export type Sitter = "bean" | "pal";
export type Who = Sitter;
/** a character's card-plane ANCHOR in shot id (world): BEAN = BEAN_SPOT (shot 2: BEAN_WIN), PAL = PAL_SPOT */
export const seatAt = (who: Sitter, id: number): V3 => { const p = who === "pal" ? (id === 4 ? PAL_ASK : PAL_SPOT) : id === 2 ? BEAN_WIN : id === 4 ? BEAN_ASK : BEAN_SPOT; return Pw(p[0], p[1], p[2]); };
/** a character's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const headRestPt = (who: Who, id: number): V3 => { const s = seatAt(who, id); return [s[0], s[1] + STAND_HEAD_DY, s[2] + 0.04]; };
/** BEAN's head centre at rest (world, BEAN_SPOT) */
export const beanHeadPt = (): V3 => headRestPt("bean", 1);
export const outletPt = (): V3 => Pw(...OUTLET_C);
export const toasterPt = (): V3 => Pw(...TOASTER_C);
export const platePt = (): V3 => Pw(...PLATE_C);
export const washerFacePt = (): V3 => Pw(WASHER_DOOR[0], 0.55, WASHER_DOOR[2]);
export const carFacePt = (): V3 => Pw(...CAR_FACE);
export const houseFacePt = (): V3 => Pw(...HOUSE_FACE);
export const windowPt = (): V3 => Pw(...WINDOW_C);
export const lampPt = (): V3 => Pw(...LAMP_C);
export const switchPt = (): V3 => Pw(...SWITCH_C);
export const clockPt = (): V3 => Pw(...CLOCK_C);
/** a point (world) seen from the WINDOW centre at dx deg right of straight out (-z) + el deg up, on the far plane z */
const skyPt = (dx: number, el: number, z: number): V3 => {
  const w = windowPt(), b = (dx * Math.PI) / 180, h = (w[2] - (KITCHEN[2] + z)) / Math.cos(b);
  return [w[0] + Math.sin(b) * h, w[1] + h * Math.tan((el * Math.PI) / 180), KITCHEN[2] + z];
};
/** THE SUNRISE DISC (world): (SUN_DX0, SUN_EL0) -> behind the house (SUN_DX1, SUN_EL1) with sunDipAt(t).k */
export const sunDiscPt = (t = 0): V3 => { const k = sunDipAt(t).k; return skyPt(SUN_DX0 + (SUN_DX1 - SUN_DX0) * k, SUN_EL0 + (SUN_EL1 - SUN_EL0) * k, SUN_Z); };
/** an object's FACE point (world) at t (the toast's follows its flight) */
export const faceAt = (which: Obj, t = 0): V3 =>
  which === "outlet" ? outletPt() : which === "car" ? carFacePt() : which === "toast" ? toastAt(t).p : which === "washer" ? washerFacePt() : houseFacePt();
/** who is IN a shot (drawn; the faces-guard of the overlays): BEAN everywhere, PAL in shots 3 + 4 (palMove.on: gone after PAL_EXIT) */
export const inShot = (id: number): Who[] => (id <= 2 ? ["bean"] : ["bean", "pal"]);

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never inside a double take, never near 0 / 669); 182 = the slow deadpan blink */
export const BLINKS = [62, 116, 182, 232, 300, 338, 380, 412, 456, 500, 596, 626];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, p === 182 ? lidEnv(f, p, 3, 3, 4) : lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (slow deadpan blinks are part of the gag) */
export const PAL_BLINKS = [230, 292, 336, 398, 452, 506, 598, 630];
export const palBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PAL_BLINKS) b = Math.max(b, lidEnv(f, p, 2, 2, 3)); return b; };
/** the HOOK side of THE LOOP: shot 1, or shot 4's tail (f >= 650): true when the hook's loop-wrapped beats apply (w = wrapF(f)) */
export const hookSide = (f: number) => { const id = shotAt(f).id; return id === 1 || (id === 4 && f >= 650); };

/** THE FACE-DETECT RINGS (fx: a soft glowing round ring round an object face, camera-facing, a little in front of it; soft green-gold glow,
 *  feathered, never a hard bar): [which, f0 (pops), key (SETTLED: scale exactly 1), f1 (fades out over 6 frames)]. The hook ring is
 *  LOOP-WRAPPED (mid-pop on frame 0: it starts at w -3 = 666). */
export const RINGS: [Obj, number, number, number][] = [
  ["outlet", -3, 4, 14], ["outlet", 46, WF.outlet, 70], ["car", 84, WF.smiling, 110], ["toast", 136, WF.shocked, 170], ["washer", 255, WF.these, 282],
];
/** a ring's state: k (0..1 drawn), s (its scale: pops 0.6 -> 1.15 -> exactly 1 from key - 1), pulse (a bright BEEP pulse ON the key, decaying) */
export const faceRingAt = (t: number, which: Obj) => {
  const f = t * FPS, id = shotAt(f).id;
  let o = { k: 0, s: 0, pulse: 0 };
  for (const [w, f0, key, f1] of RINGS) {
    if (w !== which) continue;
    const g = f0 < 0 ? (hookSide(f) ? wrapF(f) : -999) : shotAt(Math.max(0, f0)).id === id ? f : -999;
    if (g < f0 || g >= f1 + 6) continue;
    const k = g < f1 ? clamp01((g - f0 + 1) / 3) : 1 - smooth((g - f1) / 6);
    const s = g >= key - 1 ? 1 : keys(g, [[f0, 0.6], [f0 + (key - 1 - f0) * 0.6, 1.15], [key - 1, 1]])[0];
    o = { k, s, pulse: wob(g, key, 1, 5) };
  }
  return o;
};
/** THE NOTICES (cast: BEAN's DOUBLE TAKES; fx: the round "!" pop above his head): [which, glance, back, snap, hold, dir] = a glance toward
 *  the object (glance .. +3), back to the lens (back .. +3), the SNAP back (snap - 1 .. snap + 2: eyes WIDE, a round "!"), held to hold, eased
 *  back over 8 frames. dir = the object's screen side (+1 = screen-right; the cam pass keeps it true). NEVER a hand: the head + eyes only. */
export const NOTICES: [Obj, number, number, number, number, number][] = [
  ["outlet", 18, 22, 27, 70, 1], ["car", 84, 88, 93, 110, -1], ["toast", 127, 131, 137, 150, 1],
];
/** THE DOUBLE TAKE (cast): turn (-1..1 BEAN's head + eyes toward the object's screen side: + = screen-right), which (the object, or null) */
export const doubleTakeAt = (t: number) => {
  const f = t * FPS;
  for (const [w, g, b, sn, h, dir] of NOTICES) {
    if (f < g || f >= h + 8 || shotAt(f).id !== shotAt(g).id) continue;
    return { turn: dir * keys(f, [[g, 0], [g + 3, 0.55], [b, 0.55], [b + 3, 0], [sn - 1, 0], [sn + 2, 1], [h, 1], [h + 8, 0]])[0], which: w as Obj | null };
  }
  return { turn: 0, which: null as Obj | null };
};
/** NOTICING (cast: the eyes go WIDE on the snap; fx: the round "!" pop above BEAN's head, settled from snap + 2, out after snap + 14):
 *  k (0..1 the wide eyes), bang (the "!" pop scale: labelAt envelope), which */
export const noticeAt = (t: number) => {
  const f = t * FPS;
  for (const [w, , , sn, h] of NOTICES) {
    if (f < sn - 1 || f >= h + 8 || shotAt(f).id !== shotAt(sn).id) continue;
    return { k: keys(f, [[sn - 1, 0], [sn + 1, 1], [h, 1], [h + 8, 0]])[0], bang: labelAt(f, sn + 3, sn + 14, 4), which: w as Obj | null };
  }
  return { k: 0, bang: 0, which: null as Obj | null };
};
/** THE OUTLET (props): wob (a tiny springy boing of the wall plate as its ring pops), stache (= mustacheAt(t, "real"): shot 4's tiny sticker) */
export const outletAt = (t: number) => { const R = faceRingAt(t, "outlet"); return { wob: R.pulse * 0.6, stache: mustacheAt(t, "real") }; };
/** THE CAR (sets): glint (a round twinkle in both headlights ON "smiling" 90), bounce (a tiny happy suspension hop 88-100: -1..1) */
export const carAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 2) return { glint: 0, bounce: 0 };
  return { glint: k1(f, [[88, 0], [90, 1], [96, 1], [104, 0]]), bounce: f >= 88 ? wob(f, 88, 1, 5) * Math.sin((f - 88) * 0.9) : 0 };
};
/** THE TOAST (props; it moves BY ITSELF, nobody holds it): in the slot until TOAST_POP_F (its golden top showing), POPS ON "toast" 126
 *  (pop: the toaster's ka-CHUNK jolt), flies up in a playful arc (u 0..1, 126-137, one gentle spin that ends UPRIGHT), LANDS standing on the
 *  plate on TOAST_LAND_F (sq: a squash + spring), then stands there facing the lens (its shocked burn-mark face) for the rest of shot 2, 3, 4.
 *  p = the toast's CENTRE (world), spin (rad, about the lens axis), landed (0/1). THE LOOP: shot 1 (+ frame 0) = back in the slot. */
export const TOAST_POP_F = WF.toast, TOAST_LAND_F = 137;
export const toastAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  const p0: V3 = Pw(TOASTER_C[0], TOAST_SLOT_Y - 0.035, TOASTER_C[2]), p1: V3 = Pw(PLATE_C[0], COUNTER_Y + 0.012 + TOAST_H / 2, PLATE_C[2] + 0.01);
  if (id === 1 || (id === 2 && f < TOAST_POP_F)) return { p: p0, u: 0, spin: 0, pop: 0, sq: 0, landed: 0, inSlot: 1 };
  if (id === 2 && f < TOAST_LAND_F) {
    const u = clamp01((f - TOAST_POP_F) / (TOAST_LAND_F - TOAST_POP_F)), arc = 4 * u * (1 - u) * 0.5;
    return { p: [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u + arc, p0[2] + (p1[2] - p0[2]) * u] as V3, u, spin: 2 * Math.PI * smooth(u), pop: wob(f, TOAST_POP_F, 1, 4), sq: 0.15 * Math.sin(Math.PI * u), landed: 0, inSlot: 0 };
  }
  return { p: p1, u: 1, spin: 0, pop: 0, sq: id === 2 ? -0.3 * wob(f, TOAST_LAND_F, 1, 3) * Math.cos((f - TOAST_LAND_F) * 1.1) : 0, landed: 1, inSlot: 0 };
};
/** THE LAMP (sets: the dome glows + its warm pool; lightfx: the bloom): on (0..1: off in shots 1-2; ON 210-216 after PAL's press, held,
 *  fades 636-656 on THE LOOP), pool (= on: the warm light pool on the counter + floor) */
export const lampAt = (t: number) => {
  const f = t * FPS;
  const on = f < 210 ? 0 : f < 636 ? k1(f, [[210, 0], [216, 1]]) : 1 - k1(f, [[636, 0], [656, 1]]);
  return { on, pool: on };
};
/** PAL's SWITCH PRESS (cast: ONE bent arm (his screen-right arm) rising to the round switch beside his shoulder, an OPEN palm (the bump-free
 *  four-lobe mitten) flat on the button, never a fist, never a digit, never toward his face; sets: the button pushes in on tap): k (0..1 the
 *  arm: up 204-209, held to 214, back down to rest 214-222), tap (envelope: the press 209-212) */
export const palPressAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 3 || f >= 224) return { k: 0, tap: 0 };
  return { k: k1(f, [[204, 0], [209, 1], [214, 1], [222, 0]]), tap: k1(f, [[208, 0], [209.5, 1], [211, 1], [213, 0]]) };
};
/** THE SUN DIP (sets + lightfx): k (0..1: the sunrise disc slides from open sky (0) to BEHIND THE HOUSE across the street (1) 204-228; back
 *  out 640-662 for THE LOOP) */
export const sunDipAt = (t: number) => { const f = t * FPS; return { k: f < 204 ? 0 : f < 640 ? k1(f, [[204, 0], [228, 1]]) : 1 - k1(f, [[640, 0], [662, 1]]) }; };
/** DUSK (= THE LAMP LIGHT amount: 0 sunrise .. 1 cozy lamp light; = the LOOK_RAMPS 208-226 / 640-662): sets, lightfx + looks follow */
export const dusk = (t: number) => { const f = t * FPS; return f < 208 ? 0 : f < 640 ? k1(f, [[208, 0], [226, 1]]) : 1 - k1(f, [[640, 0], [662, 1]]); };
/** PAL (cast): p (world: his base), walk (0..1 the exit's step bounce), ph (step phase), face (0 = the lens .. -1 toward BEAN), look (0..1
 *  his eyes + head UP: the lamp 211-224, the bubble 250-540). Drawn in shots 3 + 4 only; THE LOOP: he slides out through the doorway to
 *  the screen-right (PAL_EXIT 636-644), out of frame before the loop glide. */
export const PAL_EXIT: [number, number] = [636, 644];
/** (agent c's contract, owned here so cast + story + overlays agree) PAL's EXIT: 2D cards cannot fade, so the exit is a cartoon SLIDE (a little
 *  wind-up 636-640, then out past the screen-right edge in 4 accelerating frames: his face crosses the edge in 2 frames). dx = metres to the
 *  right of his spot, on = drawn at all, sq = wind-up squash, look = eyes to the screen-right. Hidden in shots 1 + 2 (he is first seen on
 *  the cut 204, already at the switch). */
export const PAL_GO = PAL_EXIT[0] + 4;
/** (QA A3 / A4 / B9 / B10) THE LOOP is a HARD CUT from C4ask to a slightly wide outlet close-up that pushes in to C1outletTop (662): no
 *  face ever slides through a frame edge, nobody exits, nothing floats at the jamb */
export const LOOP_CUT = 646;
export const palMove = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (id <= 2) return { on: false, dx: 2.4, walk: 0, ph: 0, sq: 0, look: 0 };
  // (QA A3 / A4) no exit slide: PAL stays whole in C4ask until THE LOOP CUT (LOOP_CUT) takes the camera to the outlet close-up
  if (id === 4 && f >= LOOP_CUT) return { on: false, dx: 0, walk: 0, ph: 0, sq: 0, look: 0 };
  return { on: true, dx: 0, walk: 0, ph: 0, sq: 0, look: 0 };
};
/** PAL's live spot + walk / face / look (palMove's dx on his seat) */
export const palAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, m = palMove(t), s = seatAt("pal", id);
  const look = id === 3 ? Math.max(k1(f, [[211, 0], [214, 1], [220, 1], [226, 0]]), k1(f, [[250, 0], [258, 1], [536, 1], [542, 0]])) : 0;
  return { p: [s[0] + m.dx, s[1], s[2]] as V3, walk: m.walk, ph: m.walk ? m.ph : cyc(f, 2), face: 0, look };
};
/** PAL drawn (1) or not (0): = palMove.on (no scale pop) */
export const palPopAt = (t: number) => (palMove(t).on ? 1 : 0);
export const palHeadPt = (t: number): V3 => { const p = palAt(t).p; return [p[0], p[1] + STAND_HEAD_DY, p[2] + 0.04]; };
/** THE FACE DETECTOR BUBBLE (ov_thought, THOUGHT_SCR; shot 3): k (0..1: pops in 238-246, SETTLED from 246, held to 560, out 560-566), screen
 *  (0..1 the round radar screen glowing on 244-252) */
export const thoughtAt = (t: number) => {
  const f = t * FPS;
  if (f < 238 || f >= 567) return { k: 0, screen: 0 };
  return { k: f < 560 ? keys(f, [[238, 0], [244, 1.1], [246, 1]])[0] : exitK(f, 560, 566), screen: k1(f, [[244, 0], [252, 1]]) };
};
/** THE BRAIN (ov_thought; a round cute pink-orange blob with soft folds, a tiny round cap, round dot eyes, a closed smile, NO ARMS, sitting at
 *  the radar console): k (0..1 pops 240-250), bob (a loop-free idle bob -1..1), lean (0..1 leans toward the screen: the beeps 274-286, the
 *  stopwatch 312-328), squint (0..1 peering at the screen 392-440), tilt (-1..1 THE CURIOUS HEAD TILT on "stranger" 440-470), hop (0..1 THE
 *  STAMP HOPS: one squash-hop peaking ON each MUSTACHE_F), proud (0..1 the proud bounce on "guys" 544-560) */
export const brainAt = (t: number) => {
  const f = t * FPS;
  if (f < 238 || f >= 567) return { k: 0, bob: 0, lean: 0, squint: 0, tilt: 0, hop: 0, proud: 0 };
  let hop = 0;
  for (const m of Object.values(MUSTACHE_F)) hop = Math.max(hop, f >= m - 5 && f < m + 3 ? Math.sin((Math.PI * (f - (m - 5))) / 8) : 0);
  return {
    k: keys(f, [[240, 0], [246, 1.12], [250, 1]])[0], bob: Math.sin(f * 0.23),
    lean: Math.max(k1(f, [[272, 0], [276, 1], [284, 1], [290, 0]]), k1(f, [[310, 0], [314, 1], [326, 1], [332, 0]])),
    squint: k1(f, [[392, 0], [398, 1], [434, 1], [440, 0]]), tilt: k1(f, [[438, 0], [444, 1], [466, 1], [474, 0]]), hop, proud: k1(f, [[544, 0], [547, 1], [556, 1], [560, 0]]),
  };
};
/** THE RADAR SCREEN (ov_thought; a ROUND green-glowing screen on a round console, a soft round SWEEP glow turning, soft round grid rings; NO
 *  text): k (= thoughtAt.screen), sweep (turns, from 246), inAt(i) (0..1 face i ZIPS onto the screen at FACE_IN[i] (a round whoosh puff)),
 *  ring(i) (0..1 face i's round GREEN face-detect ring: pops ON BEEP_F[i] + held), beep(i) (a bright pulse ON BEEP_F[i]), odd (0..1 the
 *  screen tints VIOLET on "something stranger" 436-560), row (0..1 the four faces slide into a neat row for the stamps 446-470). The screen
 *  faces in order FACE_ORDER (each a round thumbnail of the REAL object's face). */
export const FACE_ORDER: Obj[] = ["outlet", "car", "toast", "washer"];
export const FACE_IN = [256, 262, 268, 274], BEEP_F = [276, 278, 280, 282];
export const radarAt = (t: number) => {
  const f = t * FPS;
  return {
    k: thoughtAt(t).screen, sweep: f < 246 ? 0 : (f - 246) / 20,
    inAt: (i: number) => (f < FACE_IN[i] ? 0 : keys(f, [[FACE_IN[i], 0], [FACE_IN[i] + 3, 1.15], [FACE_IN[i] + 5, 1]])[0]),
    ring: (i: number) => (f < BEEP_F[i] ? 0 : keys(f, [[BEEP_F[i], 0.5], [BEEP_F[i] + 2, 1.2], [BEEP_F[i] + 4, 1]])[0]),
    beep: (i: number) => wob(f, BEEP_F[i], 1, 4),
    odd: k1(f, [[436, 0], [444, 1]]), row: k1(f, [[446, 0], [470, 1]]),
  };
};
/** THE STOPWATCH (ov_thought; a fast round stopwatch beside the screen: a round face, round dots for the marks (no numerals, no bar ticks),
 *  ONE fat round-ended hand, a round top button): k (0..1 pops 306-312, held to 340, out 340-346), hand (turns: spins 312-326 (2 fast turns)
 *  and STOPS ON "second" 326 at 2.17 = 0.17 of the dial, a tiny bounce), stop (envelope ON 326: the click) */
export const stopwatchAt = (t: number) => {
  const f = t * FPS;
  if (f < 306 || f >= 347) return { k: 0, hand: 0, stop: 0 };
  const u = clamp01((f - 312) / (WF.second - 312));
  return { k: f < 340 ? keys(f, [[306, 0], [310, 1.12], [312, 1]])[0] : exitK(f, 340, 346), hand: f < WF.second ? 2.17 * (1 - (1 - u) * (1 - u)) : 2.17 + 0.012 * wob(f, WF.second, 1, 3) * Math.sin((f - WF.second) * 1.6), stop: wob(f, WF.second, 1, 4) };
};
/** THE MOOD READ (ov_thought; on the screen each face gets a cute round EXPRESSION sticker (drawn in-house, never an emoji font): car HAPPY,
 *  toast SHOCKED, outlet SHOCKED, washer GRUMPY): pop(i) (0..1 face i's sticker pops ON MOOD_F[i], shrinks away 436-444 to clear the faces
 *  for the mustaches), mood(i) */
export type Mood = "happy" | "shocked" | "grumpy";
export const MOODS: Mood[] = ["shocked", "happy", "shocked", "grumpy"];
export const MOOD_F = [358, 350, 354, 362];
export const moodAt = (t: number) => {
  const f = t * FPS;
  return { pop: (i: number) => (f < MOOD_F[i] - 4 || f >= 444 ? 0 : f < 436 ? settleAt(f, MOOD_F[i]) : exitK(f, 436, 444)), mood: (i: number) => MOODS[i] };
};
/** THE MUSTACHES (ov_thought: a little round dark-brown MUSTACHE sticker (two round puffy lobes, a soft shine) STAMPED onto each screen face
 *  by the hopping brain, boing: outlet 524, car 531, toast 538, washer 544 (= the "ta-da" ON "guys"), held to the bubble's exit; props: "real"
 *  = THE REAL OUTLET's tiny sticker in shot 4 (boings on 572, pops off 640-646 before the loop glide reaches it)). 0..1 + a springy 1.25
 *  overshoot, SETTLED 1 from the stamp frame + 3. */
export const MUSTACHE_F: Record<"outlet" | "car" | "toast" | "washer", number> = { outlet: 524, car: 531, toast: 538, washer: WF.guys };
export const mustacheAt = (t: number, which: "outlet" | "car" | "toast" | "washer" | "real") => {
  const f = t * FPS;
  if (which === "real") return shotAt(f).id !== 4 || f >= 658 ? 0 : f < 652 ? (f < 570 ? 0 : keys(f, [[570, 0], [572, 1.25], [574, 0.92], [576, 1]])[0]) : popOut(f, 652, 658);
  const m = MUSTACHE_F[which];
  return f < m - 3 || f >= 567 ? 0 : keys(f, [[m - 3, 0], [m - 1, 1.25], [m + 1, 0.92], [m + 3, 1]])[0];
};
/** THE EDGE GLOW (ov_fx + lightfx; never darkens): flash (0..1 a soft cool-white glow flooding in from the frame edges ON "FACE!" 283-296),
 *  gold (0..1 a soft gold edge glow ON "GUYS!" 544-560) */
export const glowAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return { flash: id === 3 ? k1(f, [[283, 0], [285, 1], [287, 1], [296, 0]]) : 0, gold: id === 3 ? k1(f, [[544, 0], [547, 1], [552, 1], [560, 0]]) : 0 };
};
/** LOOK INTO THE LENS (cast): THE SLOW LOOK in the breath 150-200 (shot 2: deadpan amazement); THE QUESTION 569-636 -> back by 650 (THE
 *  LOOP: he turns to the outlet as the camera glides) */
export const lookCamAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return id === 2 ? k1(f, [[150, 0], [166, 1], [204, 1]]) : id === 4 ? k1(f, [[569, 1], [636, 1], [650, 0]]) : 0;
};
/** THE COMMENT BUBBLE (ov_bubble BUBBLE_SCR; shot 4): 0..1: pops in 572-578, SETTLED ON "happened" 579, held to 636, out 636-641. "HAPPENED /
 *  TO YOU?" (stacked) + a DRAWN round outlet-face icon (never an emoji font) */
export const bubbleAt = (t: number) => { const f = t * FPS; return f >= 569 ? labelFrom(f, 572, WF.happened, 636) : 0; };
/** THE CHEVRON (ov_bubble TELL_SCR; shot 4): k (0..1: SETTLED ON "Tell" 607 (from 601), held to 636, out 636-641), bob (0..1 a bouncing DOWN
 *  hop from 609: |sin| at ~2.2 Hz; 0 ON 607 so the key word reads settled) */
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= 569 ? labelFrom(f, 601, WF.tell, 636) : 0, bob: f > 609 && f < 641 ? Math.abs(Math.sin(((f - 609) / 13.9375) * Math.PI)) : 0 }; };
/** BEAN's face moods per line (cast; one feeling per line): wide (= noticeAt.k: big round WIDE eyes on each snap), turn (= doubleTakeAt.turn:
 *  the head + eyes toward the object), stare (0..1 THE SLOW LOOK into the lens 150-204: half-lidded deadpan amazement, a flat mouth), up (0..1
 *  a blink UP at the lamp 211-226), curious (0..1 shot 3: looking up at THE FACE DETECTOR 246-560), amazed (0..1 GROWING amazement: 0.35 from
 *  "faces" 283, 0.65 from "second" 326, 1 from "mood" 371 (eyes rounder, brows higher, a soft open-eyed smile)), o (0..1 a small round "o",
 *  dark fill only: "something stranger" 440-470), grin (0..1 the BIG closed GRIN: "guys" 544-569, the ask 572-640), lookCam (= lookCamAt),
 *  look (-1..1 eyes sideways when nothing else drives them) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return {
    wide: noticeAt(t).k, turn: doubleTakeAt(t).turn,
    stare: id === 2 ? k1(f, [[150, 0], [166, 1], [204, 1]]) : 0,
    up: id === 3 ? k1(f, [[211, 0], [214, 1], [222, 1], [228, 0]]) : 0,
    curious: id === 3 ? k1(f, [[246, 0], [254, 1], [556, 1], [564, 0]]) : 0,
    amazed: id === 3 ? keys(f, [[281, 0], [285, 0.35], [324, 0.35], [328, 0.65], [369, 0.65], [373, 1], [560, 1], [566, 0.6]])[0] : 0,
    o: id === 3 ? k1(f, [[438, 0], [442, 1], [466, 1], [472, 0]]) : 0,
    grin: id === 3 ? k1(f, [[542, 0], [546, 1], [569, 1]]) : id === 4 ? k1(f, [[569, 1], [640, 1], [652, 0]]) : 0,
    lookCam: lookCamAt(t),
    look: 0,
  };
};
/** PAL's face moods (cast): deadpan (0..1 half-lidded, a flat mouth: his default in shot 3 until the mustaches), press (= palPressAt.k: his
 *  eyes on the switch), up (= palAt.look: eyes up at the lamp, then at the bubble), glance (0..1 a quick deadpan glance at BEAN on
 *  "stranger" 444-462), grin (0..1 a slow GRIN at the mustaches 546-569, the ask 572-640), lookAt (-1..1 eyes toward BEAN = -1, the lens = 0) */
export const palMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return {
    deadpan: id === 3 ? 1 - k1(f, [[544, 0], [552, 1]]) : 0, press: palPressAt(t).k, up: palAt(t).look,
    glance: id === 3 ? k1(f, [[444, 0], [448, 1], [458, 1], [462, 0]]) : 0,
    grin: id === 3 ? k1(f, [[546, 0], [554, 1]]) : id === 4 ? k1(f, [[569, 1], [636, 1]]) : 0,
    lookAt: id === 3 && f >= 444 && f < 462 ? -1 : 0,
  };
};
/** THE OVERLAY LABELS (global frame): outlet ("OUTLET?" OUTLET_SCR: from 46 (C1reveal lands), ON "outlet" 52, held to 70), smiling
 *  ("SMILING!" SMILING_SCR: from 84, ON "smiling" 90, held to 110), shocked ("SHOCKED!" SHOCKED_SCR: from 136, ON "shocked" 142, held to 168),
 *  face ("FACE!": INSIDE THE BUBBLE (ov_thought): from 277, ON "faces" 283, held to 306), sec ("0.17 SEC": INSIDE THE BUBBLE (ov_thought):
 *  from 320, ON "second" 326, held to 344), mood ("MOOD: / SHOCKED" MOOD_SCR, stacked: from 351, ON "reads" 357, held to 386), guys ("GUYS!"
 *  GUYS_SCR: from 538, ON "guys" 544, held to 562). (THE EDGE GLOW = glowAt, THE FACE DETECTOR = thoughtAt / brainAt / radarAt / stopwatchAt
 *  / moodAt / mustacheAt, THE COMMENT BUBBLE = bubbleAt, THE CHEVRON = arrowAt.) */
export const labelsAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return {
    outlet: id === 1 ? labelFrom(f, 46, WF.outlet, 70) : 0,
    smiling: id === 2 ? labelFrom(f, 84, WF.smiling, 110) : 0,
    shocked: id === 2 ? labelFrom(f, 136, WF.shocked, 168) : 0,
    face: id === 3 ? labelFrom(f, 277, WF.faces, 306) : 0,
    sec: id === 3 ? labelFrom(f, 320, WF.second, 344) : 0,
    mood: id === 3 ? labelFrom(f, 351, WF.reads, 386) : 0,
    guys: id === 3 ? labelFrom(f, 538, WF.guys, 562) : 0,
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

/** "Facesee"'s things. BEAN: a coral LONG-SLEEVED tee (shirt / shirtDk, white cuffs cuff, collar / collarDk), navy knee shorts (shorts /
 *  shortsDk), round sky-blue slippers (shoe / shoeDk / sole); PAL THE SLEEPY ROOMMATE: a lilac long-sleeved PYJAMA top with round buttons
 *  (palTop / palTopDk / pjButton), ONE flat pyjama-trouser block (pj / pjDk + round cream dots pjDot), round fuzzy slippers (palShoe /
 *  palShoeDk), round messy bed-head hair (palHair / palHairDk); the "o" mouth (oMouth). FX: the face-detect rings (ring / ringHi / ringGlow),
 *  the "!" pop (bang / bangInk), the whip + double-take puffs (puff / puffDk). THE MEME: the thought bubble (thought / thoughtRim), THE BRAIN
 *  (brain / brainDk / brainHi / brainFold / cap / capDk), the radar console + screen (console / consoleDk / screen / screenDk / screenGlow /
 *  screenOdd / sweep), the green detect rings (detect / detectHi), the stopwatch (watch / watchDk / watchFace / watchHand), the mood stickers
 *  (moodHappy / moodShock / moodGrump / moodInk), the mustaches (stache / stacheHi), the edge glows (glowGold / glowCool). THE KITCHEN: the
 *  walls (wall / wallDk / backsplash / backsplashDk), the floor (floorA / floorB), the counter (cab / cabDk / cabKnob / top / topDk), the
 *  window frame (frame / frameDk / sill), the clock (clock / clockFace / clockHand), the lamp (lampGlass / lampGlow / lampCap), the switch
 *  (switchPlate / switchBtn), the jamb (jamb / jambDk), the hall beyond (hall). THE PROPS: the toaster (toaster / toasterDk / toasterHi /
 *  slot), the toast (toast / toastCrust / burn), the plate (plate / plateRim), the outlet (outlet / outletDk / hole), the washer (washer /
 *  washerDk / door / doorGlass / dial). OUTSIDE: the sunrise sky ends (endSky / endSkyLamp / haze), the sun (sunCore / sunRim), the street
 *  (road / curb / apron / grass / grassDk), THE CAR (car / carDk / carHi / headlight / grille / tyre), THE HOUSE (house / houseDk / roof /
 *  roofDk / houseWin / houseDoor), round trees (tree / treeDk). OVERLAYS: labels (labelBg / labelInk / labelRim), per-label tags (outletTag /
 *  smileTag / shockTag / faceTag / secTag / moodTag / guysTag + their inks), THE COMMENT BUBBLE (bubbleBg / bubbleInk / bubbleRim, the icon
 *  iconPlate / iconHole), THE CHEVRON (chevron / chevronInk). */
export const FC_PAL = {
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a9a", eyeWhite: "#ffffff", eyeInk: "#241726", pupil: "#2a1a20", shine: "#ffffff",
  // BEAN + PAL
  shirt: "#ff7a62", shirtDk: "#d0503e", cuff: "#ffffff", collar: "#ffd0c4", collarDk: "#d0503e", shorts: "#34407a", shortsDk: "#222a58", sock: "#fff4e4",
  shoe: "#8ad0ff", shoeDk: "#4a90c8", sole: "#ffffff",
  palTop: "#b8a4f0", palTopDk: "#8a72c8", pjButton: "#fff4dc", pj: "#a894e8", pjDk: "#7a62b8", pjDot: "#fff4dc",
  palHair: "#5a3a2a", palHairDk: "#3a2418", palShoe: "#ffc8d8", palShoeDk: "#d890a8", oMouth: "#4a1a2a",
  // FX
  ring: "#8af0a0", ringHi: "#ffffff", ringGlow: "#c8ffd0", bang: "#ffd23a", bangInk: "#241726", puff: "#fff4e4", puffDk: "#e0d0c0",
  // THE MEME
  thought: "#ffffff", thoughtRim: "#241726",
  brain: "#ffa48a", brainDk: "#e0705a", brainHi: "#ffd8c8", brainFold: "#d8604e", cap: "#5a8af0", capDk: "#3a5ab8",
  console: "#7a8ab8", consoleDk: "#4a5a88", screen: "#1e3a34", screenDk: "#12261f", screenGlow: "#5aff9a", screenOdd: "#9a6af0", sweep: "#8affb8",
  detect: "#5aff8a", detectHi: "#d8ffe0", watch: "#ffd23a", watchDk: "#c89a1a", watchFace: "#fffaf0", watchHand: "#241726",
  moodHappy: "#ffd23a", moodShock: "#8ad0ff", moodGrump: "#ff8a6a", moodInk: "#241726", stache: "#4a2a1a", stacheHi: "#8a5a3a",
  glowGold: "#ffcf5a", glowCool: "#e8f4ff",
  // THE KITCHEN
  wall: "#fff0dc", wallDk: "#e8cfae", backsplash: "#bfe8dc", backsplashDk: "#8cc8b8", floorA: "#f4d8b0", floorB: "#e8c49a",
  cab: "#ffcfa0", cabDk: "#e0a870", cabKnob: "#fff4dc", top: "#fff8f0", topDk: "#e0d4c8", frame: "#ffffff", frameDk: "#d8d0e0", sill: "#ffe8c8",
  clock: "#ff8a7a", clockFace: "#fffaf0", clockHand: "#241726", lampGlass: "#fff4dc", lampGlow: "#ffd890", lampCap: "#e8c070",
  switchPlate: "#fff8f0", switchBtn: "#ffd23a", jamb: "#fff0dc", jambDk: "#e8cfae", hall: "#f8dcc0",
  // THE PROPS
  toaster: "#9ad8e8", toasterDk: "#5aa8c0", toasterHi: "#e8faff", slot: "#2a3a48", toast: "#f0c070", toastCrust: "#b8742a", burn: "#6a3a18",
  plate: "#ffffff", plateRim: "#a8c8e8", outlet: "#fff8f0", outletDk: "#d8cfc4", hole: "#3a2a2a",
  washer: "#f8f8ff", washerDk: "#c8c8e0", door: "#c8d0e8", doorGlass: "#8ab8e0", dial: "#ff9a8a",
  // OUTSIDE
  endSky: "#ffc890", endSkyLamp: "#a8c4f0", haze: "#ffd8a8", sunCore: "#fffbe8", sunRim: "#ffb050",
  road: "#9a98b0", curb: "#d8d4e0", apron: "#c8c0b8", grass: "#8ac85a", grassDk: "#5a9a40",
  car: "#ffd23a", carDk: "#d8a020", carHi: "#fff4b0", headlight: "#fffbe0", grille: "#241726", tyre: "#3a3440",
  house: "#ffd0e0", houseDk: "#e0a0b8", roof: "#7a8ae0", roofDk: "#5a62b0", houseWin: "#fff4c8", houseDoor: "#a8704a",
  tree: "#7ac860", treeDk: "#4a9a4a",
  // OVERLAYS
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a",
  outletTag: "#8ad0e8", outletInk: "#2a1c3a", smileTag: "#ffd23a", smileInk: "#2a1c3a", shockTag: "#ff6a5a", shockInk: "#ffffff",
  faceTag: "#3fd06a", faceInk: "#ffffff", secTag: "#ffd23a", secInk: "#2a1c3a", moodTag: "#ff8ac8", moodInk2: "#ffffff", guysTag: "#7a5af0", guysInk: "#ffffff",
  bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", iconPlate: "#fff8f0", iconHole: "#3a2a2a", chevron: "#ffd23a", chevronInk: "#241726",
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
// RULE 2: every move lands before its key word. "Do you see a face" 0-14 (C1outletTop -> C1outlet: the slow push-in on THE OUTLET FACE from
// frame 0) | THE WHIP-PAN 10-18 onto BEAN | "face..." 18-35 (C1bean STILL 18-36: THE DOUBLE TAKE) | (glide 36-46) "in that outlet?" 42-67
// (C1reveal STILL 46-73) || "Your car is smiling at you" 73-117 (C2window STILL 73-110) | (glide 110-124) "Your toast looks shocked!" 120-162
// + the slow look 150-204 (C2toast STILL 124-204) || "Now the weird part" 204-233 (C3turn STILL 204-222: PAL + the switch + THE LAMP + the
// window's sun) | (glide 222-238) "Your brain treats these like real faces... in a split second. It even reads their mood! And scientists
// found something stranger." 238-466 (C3meme STILL 238-444) | (push-in 444-470) "Most people see these faces as... guys!" 473-566
// (C3memeIn STILL 470-569) || "Has this happened to you? Tell me below!" 569-634 (C4ask STILL 569-644) | THE LOOP glide 644-662 ->
// C1outletTop STILL 662-669 -> frame 0 (the push-in starts). (The watermark corner = plain wall / sky, never the sun, a label or a face.)
const Pc = (x: number, y: number, z: number): V3 => at(KITCHEN, x, y, z);
const OC = OUTLET_C, BZ = BEAN_SPOT[2];
// C1outletTop (662-669, 0) -> C1outlet (10): frame 0 + THE LOOP's landing: TIGHT on THE OUTLET FACE (from the front-right, a touch above), the
// backsplash tiles round it, the toaster's edge soft at the screen-left; the outlet below HOOK_CLEAR_Y; the camera PUSHES IN 0-10
const C1outletTop = (f: number) => K(f, Pc(OC[0] + 0.3, OC[1] + 0.12, OC[2] + 1.5), Pc(OC[0] + 0.02, OC[1] + 0.12, OC[2]), 30);
const C1outlet = (f: number) => K(f, Pc(OC[0] + 0.25, OC[1] + 0.11, OC[2] + 1.28), Pc(OC[0] + 0.02, OC[1] + 0.11, OC[2]), 30);
// C1bean (18-36): THE WHIP lands on BEAN's face (head + shoulders, the outlet off the screen-right behind him); THE DOUBLE TAKE
const C1bean = (f: number) => K(f, Pc(-0.5, 1.5, BZ + 3.5), Pc(-0.18, 1.38, BZ + 0.04), 34);
// C1reveal (46-73): BEAN whole in the sunrise kitchen + THE OUTLET beside him (its ring), the window + the sun, the toaster, the washer
const C1reveal = (f: number) => K(f, Pc(-1.0, 1.4, 4.5), Pc(0.1, 1.3, -0.4), 36);
// C2window (73-110): BEAN at the window (BEAN_WIN) + THE CAR's smiling face through the round window, the sun above its roof; "SMILING!" top
const C2window = (f: number) => K(f, Pc(-1.3, 1.9, 3.1), Pc(-0.74, 1.25, -1.0), 50);
// C2toast (124-204): BEAN (BEAN_WIN) + the counter: THE TOASTER + THE PLATE in clear view on his screen-right; "SHOCKED!" top
const C2toast = (f: number) => K(f, Pc(-0.6, 1.15, 4.6), Pc(-0.31, 1.03, -0.1), 31);
// C3turn (204-222): the wide kitchen: the window + its sun (left), THE LAMP (top), BEAN centre, PAL at the jamb + the switch (right)
const C3turn = (f: number) => K(f, Pc(-0.2, 1.0, 5.2), Pc(0.18, 1.36, -0.6), 56);
// C3meme (238-444): BEAN + PAL (head to knees) low in frame + THE FACE DETECTOR's room ABOVE them; labels bottom
const C3meme = (f: number) => K(f, Pc(0.35, 1.45, 5.5), Pc(0.35, 1.71, 0.3), 50);
const C3memeIn = (f: number) => K(f, Pc(0.35, 1.44, 5.05), Pc(0.35, 1.70, 0.25), 50);
// C4ask (569-644): BEAN + PAL (both faces whole, mid-frame) into the lens, THE OUTLET (+ its tiny mustache) in the gap between them, THE
// COMMENT BUBBLE above the faces, "TELL ME" below them
const C4ask = (f: number) => K(f, Pc(0.52, 1.33, 13.3), Pc(0.52, 1.3, 0.0), 13.6);
// THE LOOP CUT (646): a slightly wide outlet close-up (nobody in frame) that pushes in to C1outletTop by 662
const C1outletWide = (f: number) => K(f, Pc(OC[0] + 0.42, OC[1] + 0.1, OC[2] + 2.05), Pc(OC[0] + 0.02, OC[1] + 0.06, OC[2]), 26);
export const CAMS: Record<number, CK[]> = {
  1: [C1outletTop(0), C1outlet(10), C1bean(18), C1bean(36), C1reveal(46), C1reveal(73)],
  2: [C2window(73), C2window(110), C2toast(124), C2toast(204)],
  3: [C3turn(204), C3turn(222), C3meme(238), C3meme(444), C3memeIn(470), C3memeIn(569)],
  4: [C4ask(569), C4ask(LOOP_CUT), C1outletWide(LOOP_CUT), C1outletTop(662), C1outletTop(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
const mid3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
/** THE WHIP-PAN 10-18 rides through a pulled-back mid key (QA A3-rule): BEAN's face enters small + whole, never sliced at the frame edge. */
const C1whip = (f: number): CK => { const a = C1outlet(10), b = C1bean(18), m = mid3(a.pos, b.pos, 0.45); return K(f, [m[0], m[1], m[2] + 2.6], mid3(a.look, b.look, 0.6), 44); };
export const RIDE: Record<number, Path[]> = { 1: [{ k: [C1outlet(10), C1whip(13), C1bean(18)], rest: [true, true] }] };
/** camera shakes: [frame, amplitude] ("FACE!" 283, "GUYS!" 544). Never at the loop. */
const KICKS: [number, number][] = [[WF.faces, 0.0004], [WF.guys, 0.0005]];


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
/** THE WHIP TILTS across the cuts 73 / 204 / 569: the outgoing shot whips DOWN over its last WHIP_OUT frames (accelerating), the incoming
 *  shot arrives still whipping down from above and settles in WHIP_IN frames (faces only ever pushed LOWER in frame, clear of the top labels);
 *  [cut, strength (fraction of the look distance), sideways share]. (The 10-18 whip-PAN outlet -> BEAN inside shot 1 is the CAMS keys.) */
const WHIPS: [number, number, number][] = [[73, -0.2, 0], [204, -0.2, 0], [569, 0, 0]];
const WHIP_OUT = 5, WHIP_IN = 8;
const whipOff = (f: number): [number, number] => {
  for (const [c, a, sx] of WHIPS) {
    // (QA r2) no outgoing tilt at 73 (it slid BEAN's head off the bottom edge): that cut leaves on a short push-in instead (camAt)
    if (c !== 73 && f >= c - WHIP_OUT && f < c) { const u = (f - (c - WHIP_OUT) + 1) / WHIP_OUT; return [-a * u * u * sx, -a * u * u]; }
    if (f >= c && f < c + WHIP_IN) { const u = 1 - (f - c) / WHIP_IN; return [-a * u * u * u * sx, -a * u * u * u]; }
  }
  return [0, 0];
};
/** the story camera at (id, f): camBase + the cut whips + the kicks (world.ts applies cam.rotateZ(roll)) */
export const camAt = (id: number, f: number): Cam => {
  const b = camBase(id, f);
  const c: Cam = { pos: b.pos, look: b.look, fov: b.fov, roll: b.roll };
  if (f >= 67 && f < 73) c.fov = b.fov * (1 - 0.1 * Math.pow((f - 66) / 6, 2));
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
// mild lens blur only (the street + the house soften): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends
// (669 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.045], [10, 0.045], [18, 0.04], [46, 0.035], [72, 0.035], [73, 0.03], [203, 0.03], [204, 0.025], [568, 0.025], [569, 0.035], [645, 0.035], [646, 0.045], [TOTAL, 0.045]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
