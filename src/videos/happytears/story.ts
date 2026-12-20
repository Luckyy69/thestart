// "Happytears" (TEARS OF JOY: you're happy... so why are you crying? A puppy runs straight at you, your eyes fill up anyway, your chin
// wobbles. THE TWIST: scientists think it's BALANCE: when a feeling gets too big, your brain adds a little of the OPPOSITE to bring you back
// down: happy tears are your brain HITTING THE BRAKES ("dimorphous expressions of positive emotion": Aragon, Clark, Dyer & Bargh 2015,
// Psychological Science; people who show them recover faster from overwhelming positive emotion). Ends with a direct question: "Has this
// happened to you? Tell me below."): Bean Stories short, timed to ~/happytears-short/voice/words.json (64 words, the last word "below." ends
// 22.43 s = frame 673; voice.wav 22.58 s; the 0.8 s pause is already in the voice before "Now the weird part" ("wobbles." ends 227 -> "Now"
// 270)).
// TOTAL 708 frames (23.6 s) = the voice + a ~1.2 s loop tail (the comment bubble pops away, the bunting bulbs switch off, the sun climbs back
// out from behind the tree canopy, golden light floods back, the camera pushes back in to the frame-0 close-up of BEAN's beaming teary face
// with the puppy at his shoulder = frame 0). The mix is exactly MIX_SAMPLES = 1132800 samples at 48 kHz.
//
// THE NEW FORMAT (after "Eyetwitch", "Lemon", "Step", "Tongue", "Tripback"; it must NOT look like the cafe, the market, the stairway, the
// bookshop or the country road): a NEW place (a cheerful ANIMAL SHELTER YARD at golden hour: soft green grass, a LOW round-topped wooden fence
// of chunky rounded planks, a little ROUND wooden kennel house with a scalloped roof, a round water bowl, colourful round ball toys, a big round
// tree canopy, BUNTING (chunky triangle flags) strung between the kennel roof and the tree with round fairy-globe BULBS along it, the LOW SUN
// DISC beside the canopy, long shadows, blue shade, haze), a PUNCHY first 3 s (motion from frame 0: tight on BEAN's BEAMING face, his big
// glassy cartoon eyes welling with round tears, one round tear rolling, the puppy's brown ear patch popping up into frame, the camera pushing
// in), NO FOLLOW SIGN, a COMMENT-BUBBLE ending ("HAPPENED / TO YOU?" + a DRAWN round tear-drop + heart icon, "TELL ME" + a bouncing round
// chevron). Maximum relatability: everyone has cried at something wonderful.
//
// ===================== THE CHANNEL STANDARD ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Happytears.tsx): "WHY AM I / CRYING? I'M / HAPPY" ("HAPPY" yellow). FULLY VISIBLE ON
//   FRAME 0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> ~HOOK_BOTTOM), out by HOOK_OUT 75; HAPPY punches
//   ON "happy" 9 (HOOK_PULSE, pulseBounce). In C1hook BEAN's face + the puppy sit BELOW HOOK_CLEAR_Y. Captions OFF 0-62 (CAP_OFF).
// 2 SHORT: 23.6 s, 5 shots, 4 HARD cuts (91 "A puppy" (THE ZOOM), 149 "Your eyes" (THE WELL-UP + THE TURN), 320 "Scientists" (THE PEAK: THE
//   FEELINGS BRAKE), 601 "Has this" (THE QUESTION)), every gag on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You're happy... so why are you crying?"), the feeling ("A puppy runs straight at you. Your eyes fill up
//   anyway. Your chin wobbles."), ONE twist ("Now the weird part. Scientists think it's balance. When a feeling gets too big, your brain adds
//   a little of the opposite... to bring you back down. Happy tears are your brain hitting the brakes."), the question ("Has this happened to
//   you? Tell me below.").
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("crying?" 60, "puppy runs straight at you" 95-124, "eyes fill up
//   anyway" 156-173, "chin wobbles" 203-210, "balance" 345, "feeling gets too big" 378-400, "adds a little of the opposite" 433-456, "bring
//   you back down" 489-505, "hitting the brakes" 570-580, "happened to you" 611-623, "tell me below" 650-661). Glides >= 16 frames, eased,
//   never a whip, never through a prop / character. THE LOOP: 708 flows into 0 (the camera pushes back in to C1hookTop, no cut).
// 3 LIGHT golden hour in THE YARD: "golden" (a LOW warm SUN DISC just LEFT of the big round tree canopy, behind BEAN, long warm shadows across
//   the grass toward the lens, cool BLUE shade in the kennel's lee, warm haze) -> "Now the weird part" 270 (C3yard STILL, THE CAUSE IN FRAME):
//   PAL CLAPS TWICE (the "clap-on": 266 + 270, open palms at shoulder height) and the BUNTING BULBS POP ON one by one (bulbOn 270-284, warm
//   round fairy globes) while THE SUN SINKS BEHIND THE TREE CANOPY (sunDipAt 270-292: we SEE it slide down-right and vanish behind the leaves)
//   and the light turns a BRIGHT COZY DUSK (look "golden" -> "dusk" 272-292; never dark: warm bulb glows + a lilac-blue sky) -> dusk through
//   THE FEELINGS BRAKE and the question -> THE LOOP: the bulbs switch off (676-688), the sun slides back out from behind the canopy (680-698),
//   gold floods back ("dusk" -> "golden" 680-700) = frame 0.
// 4 FACES one feeling per line (frame 0: BEAMING with glassy welling eyes, a tear rolling // the zoom: delighted, eyes wide with joy, kneeling
//   with OPEN palms out to catch // the catch: a squeezy happy wince // "eyes fill up anyway": the eyes go GLASSY, round tear pools WELL UP,
//   still beaming // "anyway": the tears roll, still smiling // the chin WOBBLE: a cute squiggle mouth + a trembling chin line // looking up
//   at the bulbs // OVERJOYED at "too big": eyes huge + sparkly, the happy FLAIL // tears streaming yet grinning // giggly as the puppy
//   nuzzles his cheek // THE BRAKES: the flail stops dead, a happy SOB face (closed arc eyes, a wobbly smile) + ONE big round "plip" tear // the
//   sheepish teary grin into the lens).
//   THE MEME ONLY at the peak (320-601): "THE FEELINGS BRAKE" (thoughtAt / brainAt / gaugeAt / dripAt / brakeAt / heartsAt / sobAt /
//   palClapAt): a round THOUGHT BUBBLE over BEAN shows THE BRAIN (a round cute pink-orange brain blob with folds in a tiny round CAP) at a
//   little DASHBOARD: a round FEELINGS GAUGE (blue | green middle | red; a drawn heart at its hub, a fat rounded wedge needle; no words on it)
//   + a big round red BRAKE DOME (a low wide dome button) + a little round WATERING CAN. "BALANCE" ON 345 (the needle rests in the green
//   middle); the needle SWINGS into the red ("TOO BIG!" ON "big" 400) with round sparkle hearts bursting (bubble + real world) while the puppy
//   springs onto BEAN's shoulder and he FLAILS with joy; the brain calmly tips ONE round blue tear drop from the watering can into the gauge
//   ("+ A LITTLE / SAD" ON "little" 442) and the needle settles back to the middle (ON "down" 505); the puppy nuzzles BEAN's cheek and the needle
//   CREEPS back up... the brain SLAMS the big red BRAKE dome with both open palms from above ("BRAKES!" ON 580): in the real world BEAN's
//   flailing STOPS dead and he lets out ONE big round cartoon tear-drop "plip" with a happy sob face; PAL, deadpan, slowly claps (open palms at
//   shoulder height). NEW vs every earlier short (checked src/videos/*: gauges exist (alarm's WAKE gauge, blush's trust-o-meter), never a
//   brake dome, never a watering-can drip that balances a feelings needle; "step"'s brain wears a hard hat: THIS brain wears a tiny round CAP,
//   no tools in its hands but the round can).
// Every character GENERIC: BEAN (messy brown hair, his normal RED cartoon nose, CUTE DOT EYES that turn big + glassy when teary; a cosy look: a
//   coral-red long-sleeved hoodie-knit with cream cuffs, denim-blue trousers, round white-and-teal sneakers: never bare long arm curves, never
//   long thin leg tubes) KNEELING on the grass; PAL the shelter keeper (short dark curls, a cream long-sleeved shirt under a ROUND GREEN APRON
//   with a round pocket, brown trousers, round boots) STANDING; THE PUPPY (a small round fluffy cartoon puppy: cream, ONE brown ear patch, a
//   round body, stubby legs, a ROUND TAIL PUFF (no long thin tail), cute round eyes, a closed smiling mouth: NEVER an open mouth, NEVER a
//   tongue, NEVER a bark); THE BRAIN (round, pink-orange, tiny round cap). Never tall capsules. No FOLLOW sign in this short.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up, no bumps or thumb nubs on fists, no raised lone mitten, no claws; blends included; every arm turn through
// edge-on uses safeTurn / shortest-path blends). OPEN four-lobe palms (the bump-free mitten) / smooth fists only. Arms SHORT, BENT, SLEEVED
// (no long upright arm tubes; THE FLAIL + THE WELCOME = short bent sleeved arms with OPEN four-lobe palms at SHOULDER height, splayed OUTWARD);
// arms never cross faces. Hands NEVER in front of the lower belly, hips or crotch (anyone). REST = arms hanging relaxed at the sides, short +
// bent, smooth fists slightly out from the body; NEVER two round fists / shapes side by side at chest height. THE HOLD = BEAN kneels and holds
// the puppy against his UPPER chest with ONE arm wrapped round it from below (the puppy's round body covers that hand), the other arm hanging
// relaxed or giving a gentle PAT on the puppy's head with an open four-lobe palm; the puppy is ONE round shape held HIGH (chest / shoulder
// height, centred, never below the chest, never on a lap, never near the hips). NO HAND AT THE FACE: tears are round cartoon drops that well
// up, sparkle and roll; nobody wipes them. NOTHING stick-, knob- or tube-shaped at belly / hip height (no posts, no leashes, no ropes, no
// cords, no hoses, no cables; the bunting hangs HIGH between the kennel roof and the tree canopy, no poles; the fence = chunky rounded planks
// side by side, a solid low palisade). LEGS: short, chunky trouser legs with ROUND shoes; KNEELING = a squash pose, knees forward, nothing
// between the legs. Held items at chest height or above only (the puppy). No character directly behind another's hips. No tube / worm fx. NO
// TONGUE (anyone, the puppy included). NO OPEN MOUTH showing its inside. No tall pink capsule silhouettes. No smoking, no alcohol, no drinks. No
// brands, no logos, no text in the world (icons only). Eyes are always cute cartoon eyes. Faces (BEAN, PAL, the puppy) are never cropped (whole
// head in close-ups); labels never over a face; max label width ~0.86 of the frame (stack lines). Labels >= 6 % of the frame height and
// READABLE ON their key word ("ZOOM!" 103, "WELL UP" 163, "HAPPY?!" 175, "WOBBLE" 210, "BALANCE" 345, "TOO BIG!" 400, "+ A LITTLE / SAD" 442,
// "BRAKES!" 580, "HAPPENED / TO YOU?" 611, "TELL ME" 650): SETTLED (no scaling, no motion blur) on the key-word frame. Slates / labels appear
// only after the camera LANDS. Watermark + captions + hook text on (Happytears.tsx). The watermark corner (top-left) stays clear on every
// frame. No hard light-shaft lines (soft feathered pools only), a VISIBLE light source: THE SUN DISC beside the canopy (0-292, 680-708) + THE
// BULBS after 270. No signs on poles. No full-black frames. Overlays exit with a swell + fade (exitK / ovOp: never a lingering speck);
// overshoots stay 4 % inside the frame edges.
// World units metres. ONE PLACE:
//   YARD (0,0,0)  THE SHELTER YARD (every shot): flat soft green grass at y 0; the lens mostly looks toward -z (into the yard, toward THE LOW
//                 SUN beside the TREE canopy). BEAN kneels at the yard's centre (BEAN_SPOT); THE KENNEL (round, scalloped roof) behind him on
//                 the screen-left; THE TREE (big round canopy) far behind on the screen-right; THE BUNTING + BULBS strung high between them;
//                 PAL stands screen-right of BEAN (PAL_SPOT); the low round-topped FENCE rings the yard behind; the water bowl + ball toys on
//                 the grass; the treat jar on a fence top.
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF, WEF } from "./words";

export const FPS = 30;
export const TOTAL = 708;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1132800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const YARD: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Happytears.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM. BEAN's face + the puppy sit below HOOK_CLEAR_Y while
 *  it shows (C1hook). HAPPY punches on "happy" 9 (HOOK_PULSE, the bounce peaks ON 9). */
export const HOOK_LINES = ["WHY AM I", "CRYING? I'M", "*HAPPY*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.happy - 2];
/** the pauses (frames, [a, b)): THE BREATH "wobbles." -> "Now" (227-270: BEAN hugs the puppy, teary; the glide to C3yard; PAL lifts his
 *  hands for the clap-on), PAUSE1 "happy..." -> "so" (the push-in lands), PAUSE2 "crying?" -> "A" (the pull-back reveal; the cut 91), PAUSE3
 *  "you." -> "Your" (the catch settles; the cut 149), PAUSE4 "anyway." -> "Your" (the tears roll), PAUSE5 "part." -> "Scientists" (the look-up
 *  at the bulbs; the cut 320), PAUSE6 "balance." -> "When", PAUSE7 "big," -> "your" (THE HEART BURST rings out), PAUSE8 "opposite..." -> "to"
 *  (the drop lands; the needle starts back), PAUSE9 "down." -> "Happy" (the nuzzle: the needle creeps up again), PAUSE10 "brakes." -> "Has"
 *  (the plip), PAUSE11 "you?" -> "Tell". CAP_OFF = captions hidden 0-62 (the hook text says it). */
export const PAUSE: [number, number] = [WEF.wobbles, WF.now];
export const PAUSE1: [number, number] = [WEF.happy, WF.so];
export const PAUSE2: [number, number] = [WEF.crying, WF.a];
export const PAUSE3: [number, number] = [WEF.you2, WF.your];
export const PAUSE4: [number, number] = [WEF.anyway, WF.your2];
export const PAUSE5: [number, number] = [WEF.part, WF.scientists];
export const PAUSE6: [number, number] = [WEF.balance, WF.when];
export const PAUSE7: [number, number] = [WEF.big, WF.your3];
export const PAUSE8: [number, number] = [WEF.opposite, WF.to];
export const PAUSE9: [number, number] = [WEF.down, WF.happy2];
export const PAUSE10: [number, number] = [WEF.brakes, WF.has];
export const PAUSE11: [number, number] = [WEF.you4, WF.tell];
export const CAP_OFF: [number, number] = [0, 62];
/** THE LOOP grid: 708 frames = 1132800 samples = 40 beats x 28320 samples EXACTLY. LOOP_N = 20 whole idle cycles per loop (CYC_P = 35.4
 *  frames: breathing, the puppy's tail wag, the bulbs' twinkle, the haze, bobs); BEAT_P = CYC_P / 2 = 17.7 frames = 101.69 BPM (the warm
 *  heart-swell groove), 40 beats per loop (frame 0 = a downbeat; beat b at sample b x 28320). Every periodic idle in a looping shot (1, 5) is
 *  cyc(f, k) (k whole, or a whole fraction of LOOP_N: 1/2, 1/4, 1/5, 1/10, 1/20) or is still at 0 and 708. Never use f % CYC_P. THE TREMBLE
 *  (the chin wobble) = cycSin(f, SHIVER_MULT). */
export const LOOP_N = 20;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);
export const SHIVER_MULT = 8;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (C1hookTop -> C1hook push-in 0-36 -> STILL 36-64 -> glide 64-84 (the pull-back reveal) -> C1reveal STILL 84-91;
  //      "golden"; HARD CUT 91) ----
  youre: 0,       // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: TIGHT on BEAN's BEAMING face (kneeling in the golden yard), his big glassy
  happy: 9,       //   cartoon eyes WELLING with round tears (teaAt.k ~0.85), one round tear ROLLING down his screen-left cheek (tearDrops), the
  so: 43,         //   puppy (snuggled at his screen-right shoulder) pops its brown EAR PATCH up into frame (puppyAt.earPop -6..8, loop-
  why: 48,        //   wrapped), the camera PUSHING IN (0-36); HAPPY punches 7-9 (HOOK_PULSE). "so why are you crying?" 43-60 on the still
  crying: 60,     //   camera (36-64): he beams harder, a second tear rolls (40); the glide 64-84 pulls back to C1reveal: BEAN + the puppy in the
                  //   golden yard (the kennel, the bunting, the tree + THE SUN DISC behind)
  // ---- shot 2 THE ZOOM (HARD CUT 91; C2run STILL 91-149; "golden") ----
  cut1: 91,
  a: 91,          // "A PUPPY RUNS STRAIGHT AT YOU.": BEAN STANDING in the yard (kneelAt.k 0), the puppy ZOOMING across the grass from the far
  puppy: 95,      //   screen-right (puppyAt run 91-118: stubby legs a blur, ears flapping, ROUND dust puffs behind it, ZOOM!), BEAN's eyes go wide
  runs: 103,      //   with joy, he KNEELS (kneelAt 104-116) with both arms OPEN (catchAt.open 104-124: short bent arms, open palms at shoulder
  straight: 110,  //   height splayed outward); the puppy LEAPS (118-124, a cute synth "boop") INTO his arms at CHEST height = THE CATCH ON "you."
  you2: 124,      //   124 (catchAt.impact: a squash, a happy squeeze-wince, the "fwump"; holdAt from 124); "ZOOM!" label (ZOOM_SCR: from 97,
                  //   SETTLED ON "runs" 103, held to 118, out 118-123)
  // ---- shot 3 THE WELL-UP + THE TURN (HARD CUT 149; C3tears STILL 149-228 -> glide 228-250 -> C3yard STILL 250-320; "golden" -> "dusk"
  //      272-292) ----
  cut2: 149,
  your: 149,      // "YOUR EYES FILL UP ANYWAY.": close on BEAN's face + the puppy held at his upper chest (holdAt: one arm wrapped under it);
  eyes: 156,      //   his eyes turn GLASSY, round tear pools WELL UP (teaAt.k 152-172, the "well-up shimmer"), still beaming; "WELL UP" label
  fill: 163,      //   (WELLUP_SCR: SETTLED ON "fill" 163, held to 188); "anyway." 173: the first round tears ROLL (tearDrops 173-200) while he
  up: 169,        //   keeps smiling; "HAPPY?!" label (HAPPY_SCR: ON 175, held to 194); a gentle PAT on the puppy's head (holdAt.pat 178-200)
  anyway: 173,
  your2: 196,     // "YOUR CHIN WOBBLES.": THE CHIN WOBBLE (wobbleAt 200-228: a cute squiggle mouth + a trembling chin line, the head
  chin: 203,      //   trembling a touch); "WOBBLE" label (WOBBLE_SCR: SETTLED ON "wobbles" 210, held to 226)
  wobbles: 210,
  // the glide 228-250 out to C3yard: BEAN kneeling with the puppy + PAL standing (screen-right) + the kennel + the bunting + THE TREE + THE SUN
  // DISC just left of the canopy; THE BREATH 227-270; PAL lifts his open palms 258-264
  now: 270,       // "NOW THE WEIRD PART.": PAL's CLAP-ON (palClapAt claps 266 + 270) -> THE BULBS POP ON one by one along the bunting (bulbOn
  the: 276,       //   270-284) while THE SUN SINKS BEHIND THE TREE CANOPY (sunDipAt 270-292: we see it go) and the light turns a bright cozy dusk
  weird: 279,     //   (272-292); BEAN, PAL + the puppy look UP at the bulbs (278-306)
  part: 288,
  // ---- shot 4 THE FEELINGS BRAKE (HARD CUT 320; C4meme STILL 320-601; "dusk") ----
  cut3: 320,
  scientists: 320, // "SCIENTISTS THINK IT'S BALANCE.": THE THOUGHT BUBBLE pops above BEAN (thoughtAt.k 320-326, SETTLED from 326) with THE BRAIN
  think: 335,     //   (tiny round cap) at its DASHBOARD (the round FEELINGS GAUGE + the big round red BRAKE DOME + the little round watering
  its: 340,       //   can); the needle rests in the green MIDDLE, a gentle wiggle; "BALANCE" label (BALANCE_SCR: SETTLED ON "balance" 345, held
  balance: 345,   //   to 366)
  when: 370,      // "WHEN A FEELING GETS TOO BIG,": the puppy SPRINGS from BEAN's arms onto his SHOULDER (puppyAt hop 378-386), BEAN's happy
  feeling: 378,   //   FLAIL starts (flailAt 384-577: open palms at shoulder height, bouncing), the needle RATCHETS into the red (gaugeAt.v 370-398,
  gets: 388,      //   OVERSHOOT ON "big" 400), round sparkle HEARTS burst (heartsAt 398-424, in the bubble + round BEAN), a warm pink EDGE GLOW
  too: 394,       //   pulse (glowAt.flash 396-414); "TOO BIG!" label (TOOBIG_SCR: SETTLED ON "big" 400, held to 418)
  big: 400,
  your3: 420,     // "YOUR BRAIN ADDS A LITTLE OF THE OPPOSITE...": THE BRAIN calmly picks up the round watering can (dripAt.can 420-432), tips
  brain: 425,     //   it (433-442) and ONE round blue tear drop falls (442-448) into the gauge's round cup: "plink" ON 448; "+ A LITTLE / SAD"
  adds: 433,      //   label (SAD_SCR: SETTLED ON "little" 442, held to 470); real tears roll down BEAN's cheeks (446-480) while he grins
  little: 442,
  opposite: 456,
  to: 484,        // "...TO BRING YOU BACK DOWN.": the needle eases back to the green middle (450-505, SETTLED ON "down" 505); the brain puts the
  bring: 489,     //   can down, calm + smug
  back: 498,
  down: 505,
  happy2: 535,    // "HAPPY TEARS ARE YOUR BRAIN HITTING THE BRAKES.": the puppy NUZZLES BEAN's cheek (puppyAt nuzzle 518-566, no tongue), BEAN
  tears: 546,     //   giggles + flails harder, the needle CREEPS back up into the red (515-566) -> THE BRAIN winds up (566-574) and SLAMS THE BIG
  brain2: 562,    //   RED BRAKE DOME with BOTH open palms from above (brakeAt.bonk ON 577: "BONK" + a soft hiss), the needle SNAPS to the middle
  hitting: 570,   //   (577-583); in the real world BEAN's flail STOPS DEAD (flailAt.stop 577), a happy SOB face (sobAt 577-600) + ONE big round
  brakes: 580,    //   tear "PLIP" (sobAt.plip 580-592, the splash ON 592) + a happy "hic" (588); a soft cool EDGE pulse (glowAt.bonk 577-588);
                  //   "BRAKES!" label (BRAKES_SCR: SETTLED ON "brakes" 580, held to 596); PAL, deadpan, SLOW-CLAPS (palClapAt 584 + 593); the
                  //   bubble out 590-596
  // ---- shot 5 THE QUESTION + THE LOOP (HARD CUT 601; C5ask STILL 601-678 -> THE LOOP glide 678-700 -> C1hookTop STILL 700-708; "dusk" ->
  //      "golden" 680-700) ----
  cut4: 601,
  has: 601,       // "HAS THIS HAPPENED TO YOU?": BEAN (kneeling, the puppy snuggled at his shoulder) turns to the LENS (lookCamAt 601-609), a
  happened: 611,  //   TEARY SHEEPISH GRIN; THE COMMENT BUBBLE (BUBBLE_SCR, bubbleAt: pops in 603-610, SETTLED ON "happened" 611, held to 672, out
  you4: 623,      //   672-677): "HAPPENED / TO YOU?" (stacked) + a DRAWN round tear-drop + heart icon (never an emoji font)
  tell: 650,      // "TELL ME BELOW.": "TELL ME" + the round CHEVRON (TELL_SCR, arrowAt: SETTLED ON "Tell" 650 (from 644), bouncing DOWN from 652,
  me: 657,        //   held to 672, out 672-677)
  below: 661,
  loop: 676,      // THE LOOP: the bulbs switch OFF 676-688 (the far ones first), the sun slides back out from behind the canopy 680-698, gold
                  //   floods back ("dusk" -> "golden" 680-700); the tears well up again (teaAt back to 0.85 by 700), a new tear starts rolling
                  //   (688 ->), the puppy's ear dips (-> the pop at frame 0); the camera glides 678-700 back to C1hookTop = frame 0
  end: 708,
} as const;

export type Look = "golden" | "dusk";
export type Place = "yard";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 91, look: "golden", place: "yard", light: "golden" },    // THE HOOK (beaming + crying, the puppy's ear pop) + the reveal
  { id: 2, a: 91, b: 149, look: "golden", place: "yard", light: "golden" },  // THE ZOOM: the puppy runs + leaps into BEAN's arms (ZOOM!)
  { id: 3, a: 149, b: 320, look: "golden", place: "yard", light: "golden" }, // THE WELL-UP (WELL UP, HAPPY?!) + THE WOBBLE (WOBBLE) + THE TURN (dusk 272-292)
  { id: 4, a: 320, b: 601, look: "dusk", place: "yard", light: "golden" },   // THE FEELINGS BRAKE (the meme): BALANCE, TOO BIG!, + A LITTLE SAD, BRAKES!
  { id: 5, a: 601, b: 708, look: "dusk", place: "yard", light: "golden" },   // HAPPENED TO YOU? + TELL ME + THE LOOP (golden 680-700)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "dusk", 270, 285, "yard"],   // "Now the weird part": PAL's clap-on -> the bulbs pop on + the sun sinks behind the canopy -> bright cozy dusk
  ["dusk", "golden", 680, 700, "yard"],   // THE LOOP: the bulbs off, the sun back out from behind the canopy, warm gold floods back = frame 0
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 5 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1, 5: 1 };
export const CUTS = [91, 149, 320, 601];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Happytears.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 32.4 frames) */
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
/** BEAN's (and PAL's) proportions in METRES (cast draws them EXACTLY), STANDING on the floor (y = the grass under his feet). ONE ARM DESIGN
 *  everywhere (the mitten arms: one sleeve, one skin tone, one ink weight). Legs: SHORT CHUNKY trouser legs (hip HIP_Y -> ankle ANKLE_Y) with
 *  ROUND shoes (FOOT_M long): never thin tubes. KNEELING (kneelAt.k = 1) lowers the hip + everything above it by KNEEL_DY (the knees forward
 *  on the grass, the shins tucked under: a squash pose, nothing between the legs). */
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
/** KNEELING: how far BEAN's hip / chest / head sink when he kneels (m) */
export const KNEEL_DY = 0.26;

// ---------------- contract points (local to YARD) ----------------
export const GROUND_Y = 0;
/** THE SHELTER YARD (local to YARD; every shot). The lens mostly looks toward -z (into the yard, toward THE LOW SUN beside THE TREE).
 *  THE GRASS: soft rolling green lawn at y = GROUND_Y (flat where anyone stands / runs: |x| < 3, z -4 .. 6), out to GRASS_HW.
 *  THE FENCE: a LOW round-topped wooden fence of CHUNKY ROUNDED PLANKS side by side (a solid palisade, no gaps, no thin posts, no rails that
 *  read as sticks), FENCE_H high, along z = FENCE_Z behind the yard (x -FENCE_X .. FENCE_X) and down both sides (x = +-FENCE_X, z FENCE_Z ..
 *  6); beyond it soft round hedges + rolling hills (no buildings with text).
 *  THE KENNEL (screen-left, behind BEAN): a little ROUND wooden dog house (a round drum body KENNEL_R, a SCALLOPED round roof up to KENNEL_H,
 *  a round-topped door opening facing +z with a warm dim inside: never a black hole; no name sign, no text).
 *  THE TREE (far screen-right behind): a big ROUND leafy canopy (centre TREE_C x/z, TREE_CANOPY_Y up, radius TREE_R: clustered round leaf
 *  balls) on a FAT short trunk (TRUNK_R: never a thin pole); THE SUN DISC sits just LEFT of the canopy and sinks BEHIND it at the turn.
 *  THE BUNTING: chunky TRIANGLE flags on a high sagging line from the kennel roof top (BUNT_A) to the canopy's edge (BUNT_B), sag BUNT_SAG,
 *  with BULB_N round fairy-globe BULBS (BULB_R) hanging between the flags (off = pale glass, on = warm glowing: bulbOn): all HIGH above
 *  every head, no poles.
 *  THE WATER BOWL (BOWL_C, BOWL_R: a round blue bowl with water), THE BALL TOYS (BALLS: round, colourful; never on the puppy's run path or
 *  under anyone). */
export const GRASS_HW = 60, FENCE_Z = -7.5, FENCE_X = 6.5, FENCE_H = 0.75;
export const KENNEL_C: V3 = [-1.75, 0, -1.7], KENNEL_R = 0.55, KENNEL_H = 1.15;
export const TREE_C: V3 = [2.0, 0, -10], TREE_CANOPY_Y = 3.6, TREE_R = 2.4, TRUNK_R = 0.36;
export const BUNT_A: V3 = [-1.75, 1.2, -1.7], BUNT_B: V3 = [1.0, 2.75, -8.4], BUNT_SAG = 0.35;
export const BULB_N = 8, BULB_R = 0.1;
export const BOWL_C: V3 = [0.95, 0, -0.55], BOWL_R = 0.16;
/** the ball toys: [x, z, radius, colour index 0..2] */
export const BALLS: [number, number, number, number][] = [[-0.95, -0.45, 0.085, 0], [-2.8, -3.6, 0.1, 1], [2.7, -5.2, 0.09, 2], [-0.4, -2.9, 0.075, 2]];
/** a point u (0..1) along THE BUNTING line (local): a straight run from BUNT_A to BUNT_B sagging BUNT_SAG at its middle */
export const buntPt = (u: number): V3 => [BUNT_A[0] + (BUNT_B[0] - BUNT_A[0]) * u, BUNT_A[1] + (BUNT_B[1] - BUNT_A[1]) * u - BUNT_SAG * 4 * u * (1 - u), BUNT_A[2] + (BUNT_B[2] - BUNT_A[2]) * u];
/** bulb i's glass-globe centre (local; i 0 = nearest the kennel = the first to pop on): hanging just under the line between two flags */
export const BULBS: V3[] = Array.from({ length: BULB_N }, (_, i) => { const p = buntPt((i + 0.75) / (BULB_N + 0.5)); return [p[0], p[1] - 0.09, p[2]]; });
/** THE SUN (WORLD bearings, deg; 270 = from -z = into the yard): THE SUN DISC starts LOW just LEFT of the canopy (SUN_B0 / SUN_EL0 as seen from
 *  BEAN's kneeling head) and SINKS down-right BEHIND THE CANOPY at the turn (to SUN_B1 / SUN_EL1 by sunDipAt.k = 1: fully covered by the
 *  leaves); it lives on the far plane SUN_Z. The golden key comes from the same low sun (long warm shadows across the grass toward the lens);
 *  THE DUSK key (the warm bulbs + a lilac-blue sky fill). */
export const SUN_B0 = 264, SUN_EL0 = 11, SUN_B1 = 279.5, SUN_EL1 = 2.5, SUN_Z = -320;
export const HY_SUN_BEARING = SUN_B0, HY_SUN_EL = SUN_EL0;
export const HY_DUSK_BEARING = 215, HY_DUSK_EL = 35;
/** BEAN's spot (local; his BASE = the grass point between his knees / feet): the yard's centre, every shot (standing 91-104, else kneeling) */
export const BEAN_SPOT: V3 = [0, GROUND_Y, 0.6];
/** PAL's spot (local; standing): screen-right of BEAN, a little behind him (a clear gap: never behind BEAN's hips on screen) */
// (QA fix A9 / B9) PAL stands a little further BACK, screen-right of BEAN, so he is WHOLE in every framing of shots 3-5 (the close-ups
// included: no glide ever sweeps his face across a frame edge); shots 1 + 5 (THE LOOP pair) share PAL_SPOT15
export const PAL_SPOT: V3 = [0.85, GROUND_Y, -1.6];
export const PAL_SPOT15: V3 = [0.9, GROUND_Y, -2.8];
/** BEAN's head centre height when kneeling / standing (above his base) */
export const KNEEL_HEAD_DY = BEAN_HEAD_Y - KNEEL_DY, STAND_HEAD_DY = BEAN_HEAD_Y;
/** THE PUPPY (cast draws it exactly): its round BODY radius PUP_R (the centre = puppyAt(t).p), its round HEAD radius PUP_HEAD_R (the head sits
 *  PUP_HEAD_D from the body centre toward its facing side + up), stubby legs PUP_LEG; standing / running its body centre is PUP_RUN_Y above
 *  the grass. The offsets from BEAN's base: PUP_HELD_D (held against his UPPER chest, in front of it: kneeling chest ~0.62-0.76), PUP_SHOULDER_D
 *  (snuggled at his screen-right shoulder, its head beside his cheek), PUP_NUZZLE_D (nuzzling his cheek). The run: PUP_START (far
 *  screen-right) -> PUP_MID -> PUP_LEAP0 (in front of BEAN, screen-right) -> the leap into his arms. */
export const PUP_R = 0.15, PUP_HEAD_R = 0.11, PUP_HEAD_D: [number, number] = [0.1, 0.1], PUP_LEG = 0.06, PUP_RUN_Y = 0.2;
// (QA fix: BEAN STANDS the whole video) HELD = against his UPPER CHEST at the front, a touch to his screen-right so its round body never covers
// his face (ONE round shape: his wrapped arm's mitten hides under it); SHOULDER = a touch higher on the same side; NUZZLE = its head tipped in
export const PUP_HELD_D: V3 = [0.3, 0.92, 0.14], PUP_SHOULDER_D: V3 = [0.31, 0.935, 0.14], PUP_NUZZLE_D: V3 = [0.29, 0.97, 0.14];
export const PUP_START: V3 = [3.2, PUP_RUN_Y, -4.0], PUP_MID: V3 = [1.8, PUP_RUN_Y, -1.0], PUP_LEAP0: V3 = [0.8, PUP_RUN_Y, 1.2];

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "ZOOM!" (top), "WELL UP"
 *  (top, over the close-up), "HAPPY?!" (bottom, under the chin + the puppy), "WOBBLE" (top), "BALANCE" / "TOO BIG!" / "+ A LITTLE / SAD" /
 *  "BRAKES!" (bottom: THE THOUGHT BUBBLE is up top), THE THOUGHT BUBBLE (THOUGHT_SCR: centre x, y, radius as a fraction of the frame WIDTH;
 *  above BEAN's head, its tail dots toward his head), THE COMMENT BUBBLE (BUBBLE_SCR: centre + text cap; two stacked lines), "TELL ME" + the
 *  chevron (TELL_SCR). All clear of faces (BEAN, PAL, the puppy), the hook band 0-75 (.125-.36) and the watermark corner (x < .39, y
 *  .066-.125); max width .86. FIRST PASS: the cam pass re-checks each against the framings. */
export const ZOOM_SCR: [number, number, number] = [0.5, 0.2, 0.085];
export const WELLUP_SCR: [number, number, number] = [0.5, 0.18, 0.075];
export const HAPPY_SCR: [number, number, number] = [0.5, 0.3, 0.075];
export const WOBBLE_SCR: [number, number, number] = [0.5, 0.18, 0.08];
export const BALANCE_SCR: [number, number, number] = [0.5, 0.82, 0.065];
export const TOOBIG_SCR: [number, number, number] = [0.5, 0.82, 0.08];
export const SAD_SCR: [number, number, number] = [0.5, 0.8, 0.065];
export const BRAKES_SCR: [number, number, number] = [0.5, 0.82, 0.085];
export const THOUGHT_SCR: [number, number, number] = [0.5, 0.27, 0.22];
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.21, 0.065];
export const TELL_SCR: [number, number, number] = [0.5, 0.76, 0.065];

// ---------------- anchors (world) ----------------
const Yd = (x: number, y: number, z: number): V3 => at(YARD, x, y, z);
export type Sitter = "bean" | "pal";
export type Who = Sitter | "pup";
/** a character's card ANCHOR in shot id (world): BEAN = his BASE at BEAN_SPOT (every shot; the card PLANE z stays there), PAL = his BASE at
 *  PAL_SPOT (every shot). (THE PUPPY has its own live anchor: puppyAt(t).p) */
export const seatAt = (who: Sitter, id: number): V3 => { const p = who === "pal" ? (id === 1 || id === 5 ? PAL_SPOT15 : PAL_SPOT) : BEAN_SPOT; return Yd(p[0], p[1], p[2]); };
/** a character's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one). BEAN kneels in every
 *  shot but 2 (standing at its start); the puppy's rest = snuggled at the shoulder (1, 4, 5) / held (3) / at its leap point (2) */
export const headRestPt = (who: Who, id: number): V3 => {
  if (who === "pup") { const d = id === 3 ? PUP_HELD_D : id === 2 ? null : PUP_SHOULDER_D, b = seatAt("bean", id); const c: V3 = d ? [b[0] + d[0], b[1] + d[1], b[2] + d[2]] : Yd(...PUP_LEAP0); return [c[0] - PUP_HEAD_D[0] * 0.5, c[1] + PUP_HEAD_D[1], c[2] + 0.03]; }
  const s = seatAt(who, id);
  return [s[0], s[1] + STAND_HEAD_DY, s[2] + 0.04];
};
/** BEAN's head centre at rest (kneeling, world) */
export const beanHeadPt = (): V3 => headRestPt("bean", 1);
/** bulb i's glass-globe centre (world) */
export const bulbPt = (i: number): V3 => Yd(...BULBS[i]);
/** the kennel's base centre / the tree canopy's centre / the water bowl's base centre (world) */
export const kennelPt = (): V3 => Yd(...KENNEL_C);
export const canopyPt = (): V3 => Yd(TREE_C[0], TREE_CANOPY_Y, TREE_C[2]);
export const bowlPt = (): V3 => Yd(...BOWL_C);
/** THE SUN DISC (world) at t: from BEAN's kneeling head, bearing SUN_B0 -> SUN_B1 + elevation SUN_EL0 -> SUN_EL1 by sunDipAt(t).k (it slides
 *  down-right BEHIND the canopy), on the far plane SUN_Z (sets paints it + lightfx its halo; the canopy occludes it by depth) */
export const sunDiscPt = (t = 0): V3 => {
  const h = beanHeadPt(), k = sunDipAt(t).k, bd = SUN_B0 + (SUN_B1 - SUN_B0) * k, el = SUN_EL0 + (SUN_EL1 - SUN_EL0) * k;
  const b = (bd * Math.PI) / 180, dz = YARD[2] + SUN_Z - h[2], s = dz / Math.sin(b);
  return [h[0] + Math.cos(b) * s, h[1] + Math.abs(s) * Math.tan((el * Math.PI) / 180), YARD[2] + SUN_Z];
};
/** who is IN a shot (drawn; the faces-guard of the overlays): BEAN + the puppy everywhere, PAL from shot 3 */
export const inShot = (id: number): Who[] => (id === 2 ? ["bean", "pup"] : ["bean", "pup", "pal"]);

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in the joy / the catch / the sob (cast skips them there), never near 0 / 708) */
export const BLINKS = [72, 140, 192, 240, 262, 312, 336, 364, 470, 530, 642, 668];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (offset from BEAN's; none during his deadpan stare 380-578: the unblinking deadpan is the gag) */
export const PAL_BLINKS = [244, 258, 300, 332, 358, 588, 628, 660];
export const palBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PAL_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };
/** THE PUPPY's blinks (a slow happy squint-blink) */
export const PUP_BLINKS = [60, 140, 214, 300, 352, 470, 540, 630, 664];
export const pupBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PUP_BLINKS) b = Math.max(b, lidEnv(f, p, 2, 1, 2)); return b; };

/** KNEELING (cast poses BEAN): k (0 = standing .. 1 = kneeling on the grass: the hip / chest / head drop KNEEL_DY, the knees forward, the
 *  shins tucked under, a little squash on landing). Standing only at the start of shot 2 (91-104); he kneels 104-116 to catch the puppy; kneeling
 *  everywhere else (frame 0 too). */
// (QA fix A1) BEAN never kneels any more: he STANDS the whole video (k stays 0; kept for the contract)
export const kneelAt = (_t: number) => ({ k: 0 });
/** THE CATCH (shot 2; cast + fx): open (0..1 the WELCOME: both short bent arms OPEN, open four-lobe palms at SHOULDER height splayed outward
 *  104-124), impact (envelope ON "you." 124: the puppy lands against his upper chest: a squash of both + the camera kick + the "fwump"),
 *  squeeze (0..1 the happy squeeze-wince 124-142) */
export const catchAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 2) return { open: 0, impact: 0, squeeze: 0 };
  // (QA fix A4) no welcome pose any more: open stays 0 (BEAN keeps the relaxed rest pose until the hold arm meets THE LEAP)
  return { open: 0, impact: wob(f, 124, 1, 5), squeeze: k1(f, [[124, 0], [127, 1], [136, 1], [142, 0]]) };
};
/** THE PUPPY (cast draws it; fx its dust, overlays its face guard): p (world: its round BODY centre), held / shoulder / nuzzle (0..1 pose
 *  weights: held = against BEAN's upper chest in his wrapped arm, shoulder = snuggled at his screen-right shoulder, nuzzle = its head pressed
 *  to his cheek), run (0..1 running: stubby legs a blur, ears flapping, bouncing), ph (0..1 the stride phase: loop-safe cyc), leap (0..1 the
 *  leap's progress 118-124: stretched out, front paws forward), face (-1 = facing screen-left (toward BEAN / the run direction) .. 0 = the lens
 *  .. 1 = screen-right), lookUp (0..1 up at the bulbs 278-306), earPop (the brown ear patch's flop: 1 = perked up; THE EAR POP at frame 0:
 *  dips 690-700, pops up 700-708 -> settles by 6, loop-wrapped), wag (-1..1 the round tail puff's wag, loop-safe), squash (the catch / hop
 *  landing squash). Route: shot 1 shoulder || shot 2 PUP_START -> PUP_MID -> PUP_LEAP0 (run 91-118) -> the LEAP (118-124) -> held || shot 3 held
 *  || shot 4 held -> THE HOP onto the shoulder (378-386) -> shoulder -> nuzzle (518-526 .. 560-568) -> shoulder || shot 5 shoulder (= frame 0). */
export const puppyAt = (t: number) => {
  const f = t * FPS, w = wrapF(f), id = shotAt(f).id, b = seatAt("bean", id);
  const off = (d: V3): V3 => [b[0] + d[0], b[1] + d[1], b[2] + d[2]];
  const H = off(PUP_HELD_D), S = off(PUP_SHOULDER_D), N = off(PUP_NUZZLE_D);
  const mixV = (a: V3, c: V3, u: number, hop = 0): V3 => { const s = smooth(u); return [a[0] + (c[0] - a[0]) * s, a[1] + (c[1] - a[1]) * s + hop * Math.sin(Math.PI * clamp01(u)), a[2] + (c[2] - a[2]) * s]; };
  let p: V3 = S, held = 0, shoulder = 1, nuzzle = 0, run = 0, leap = 0, face = 0, squash = 0;
  if (id === 2) {
    shoulder = 0;
    if (f < 118) { p = along3([Yd(...PUP_START), Yd(...PUP_MID), Yd(...PUP_LEAP0)], (f - 91) / 27); p = [p[0], p[1] + 0.03 * Math.abs(Math.sin(Math.PI * cyc(f, 4))), p[2]]; run = 1; face = -1; }
    else if (f < 124) { leap = (f - 118) / 6; p = mixV(Yd(...PUP_LEAP0), H, leap, 0.22); face = -1; }
    else { p = H; held = 1; squash = wob(f, 124, 0.25, 4); }
  } else if (id === 3) { p = H; held = 1; shoulder = 0; }
  else if (id === 4) {
    if (f < 378) { p = H; held = 1; shoulder = 0; }
    else if (f < 386) { const u = (f - 378) / 8; p = mixV(H, S, u, 0.16); held = 1 - smooth(u); shoulder = smooth(u); }
    else if (f >= 518 && f < 568) { const u = f < 526 ? (f - 518) / 8 : f >= 560 ? 1 - (f - 560) / 8 : 1; p = mixV(S, N, u); nuzzle = smooth(u); shoulder = 1 - nuzzle; face = -nuzzle; }
    squash = Math.max(squash, wob(f, 386, 0.2, 4));
    p = [p[0], p[1] + beanHopAt(t).dy, p[2]];
  }
  const lookUp = id === 3 ? k1(f, [[278, 0], [284, 1], [300, 1], [306, 0]]) : 0;
  const earPop = id === 1 || id === 5 ? k1(w, [[-18, 1], [-8, 0], [-2, 1.15], [6, 1]]) : run > 0 ? 0.6 + 0.4 * Math.sin(Math.PI * 2 * cyc(f, 4)) : 1;
  return { p, held, shoulder, nuzzle, run, ph: cyc(f, 4), leap, face, lookUp, earPop, wag: cycSin(f, 4), squash };
};
/** THE HOLD (cast: BEAN's arms): k (0..1 his screen-right (LEFT) arm wrapped round the puppy from BELOW, the mitten hidden under its round
 *  body, holding it against his UPPER chest: 124-378), pat (0..1 his other arm gives a gentle PAT on the puppy's head with an OPEN four-lobe
 *  palm 178-200; else that arm hangs relaxed at his side), tap (the pat's little bounce, loop-safe) */
export const holdAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  const k = id === 2 ? k1(f, [[123, 0], [127, 1]]) : id === 3 ? 1 : id === 4 ? (f < 378 ? 1 : 1 - k1(f, [[378, 0], [384, 1]])) : 0;
  // (QA fix A2) no pat any more: BEAN just hugs the puppy (the other arm hangs relaxed)
  return { k, pat: 0, tap: 0 };
};
/** THE TEARS (cast: BEAN's eyes): k (0..1 how GLASSY + full the eyes are: big shiny cartoon eyes with a round blue tear POOL brimming on each
 *  lower lid; 0.85 at frame 0), well (0..1 the WELL-UP shimmer while they fill 152-176), stream (0..1 tears streaming: shot 4 400-480 + after
 *  the brakes) */
export const teaAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  const k = id === 1 ? 0.85 : id === 2 ? k1(f, [[91, 0.2], [149, 0.3]]) : id === 3 ? k1(f, [[152, 0.3], [172, 1], [226, 1], [250, 0.85]]) : id === 4 ? k1(f, [[320, 0.8], [380, 0.85], [398, 1], [577, 1], [600, 0.9]]) : k1(f, [[601, 0.8], [640, 0.75], [700, 0.85]]);
  return { k, well: id === 3 ? k1(f, [[152, 0], [158, 1], [172, 1], [178, 0]]) : 0, stream: id === 4 ? Math.max(k1(f, [[398, 0], [404, 1], [470, 1], [482, 0]]), k1(f, [[577, 0], [580, 1], [598, 1]])) : 0 };
};
/** THE ROUND TEAR DROPS rolling down BEAN's cheeks (cast draws them on his face: round cartoon drops with a shine, never streaks): [birth frame,
 *  side (-1 = his screen-left cheek), duration]. tearDrops(t) = the live drops: { side, u (0 = just leaving the lower lid .. 1 = dropping off
 *  the jaw line), a (alpha: grows in over the first 15 %, fades over the last 15 %) }. Loop-safe (the drop born at 694 rolls through frame 0). */
export const TEARS: [number, number, number][] = [[694, -1, 26], [36, 1, 26], [173, -1, 28], [176, 1, 28], [190, -1, 26], [212, 1, 24], [404, -1, 22], [407, 1, 22], [446, -1, 24], [450, 1, 24], [468, -1, 22], [540, 1, 24], [620, -1, 28]];
export const tearDrops = (t: number) => {
  const f = t * FPS, out: { side: number; u: number; a: number }[] = [];
  for (const [b, side, d] of TEARS) { const age = loopF(f - b); if (age < d) { const u = age / d; out.push({ side, u, a: Math.min(1, u / 0.15, (1 - u) / 0.15) }); } }
  return out;
};
/** THE CHIN WOBBLE (cast; shot 3): k (0..1 200-228, FULL ON "wobbles" 210: a cute SQUIGGLE mouth + a trembling CHIN LINE under it, the brows
 *  up in the middle, the head trembling a touch; never an open mouth), tremble (-1..1 the fast loop-safe tremble) */
export const wobbleAt = (t: number) => { const f = t * FPS; return { k: shotAt(f).id === 3 ? k1(f, [[198, 0], [203, 1], [224, 1], [230, 0]]) : 0, tremble: cycSin(f, SHIVER_MULT) }; };
/** THE HAPPY FLAIL (cast; shot 4): k (0..1 384-588: both short bent arms flapping with OPEN palms at SHOULDER height, splayed OUTWARD, a
 *  bouncy happy wiggle; STOPS DEAD ON 577 (THE BRAKES: frozen mid-flap 577-579, then the arms drop to the relaxed rest 579-588)), amp (0..1 the
 *  flap size: big at "too big", calmer after the drip, big again in the nuzzle), bounce (-1..1 the loop-safe flap, frozen from 577), stop
 *  (envelope ON 577) */
export const flailAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 4 || f < 380) return { k: 0, amp: 0, bounce: 0, stop: 0 };
  return { k: k1(f, [[382, 0], [388, 1], [577, 1], [577.01, 0]]), amp: k1(f, [[388, 1], [445, 1], [505, 0.55], [525, 0.7], [566, 1]]), bounce: f < 577 ? cycSin(f, 4) : 0, stop: wob(f, 577, 1, 4) };
};
/** (QA fix: no arm flail) THE HAPPY HOP: BEAN (hugging the puppy) bounces on his toes with joy 384-577, a hop per flap beat (|flailAt.bounce|),
 *  and STOPS DEAD ON 577. dy = the lift of BEAN's whole body + the held puppy (m) */
export const beanHopAt = (t: number) => { const Fl = flailAt(t); return { dy: 0.045 * Fl.k * Fl.amp * Math.abs(Fl.bounce) }; };
/** THE SUN DIP (sets moves THE SUN DISC (sunDiscPt(t)), lightfx its halo + the rim light): k (0 = the disc LEFT of the canopy .. 1 = fully
 *  BEHIND the canopy: we SEE it slide down-right 270-292, ON "Now" 270; back out 680-698 for THE LOOP) */
export const sunDipAt = (t: number) => { const f = t * FPS; return { k: f < 270 ? 0 : f < 680 ? k1(f, [[270, 0], [286, 1]]) : 1 - k1(f, [[680, 0], [698, 1]]) }; };
/** THE BULBS (sets the glass; lightfx the glows + warm pools): bulbOn(t, i) = bulb i (0 = nearest the kennel) POPS ON at 270 + 2i (PAL's
 *  clap-on: a bright 1.6 flash -> 1 in 3 frames), OFF at 676 + 1.5 (N - 1 - i) (the far ones first); bulbsAt = { k (0..1 overall), twinkle
 *  (a gentle loop-safe warm twinkle) } */
export const bulbOn = (t: number, i: number) => {
  // (QA fix B2) ALL the bulbs pop on TOGETHER ON "Now" 270 (a bright flash, fx draws a flash ring round each), off one by one for THE LOOP
  const f = t * FPS, a = 269, b = 676 + 1.5 * (BULB_N - 1 - i);
  return f < a ? 0 : f < b ? k1(f, [[a, 0], [a + 1, 1.8], [a + 5, 1]]) : 1 - k1(f, [[b, 0], [b + 2, 1]]);
};
export const bulbsAt = (t: number) => { const f = t * FPS; const k = f < 269 ? 0 : f < 676 ? k1(f, [[269, 0], [271, 1]]) : 1 - k1(f, [[676, 0], [688, 1]]); return { k, twinkle: 0.5 * cycSin(f, 3) + 0.5 * cycSin(f, 7, 0.3) }; };
/** DUSK (0 golden .. 1 dusk; = the LOOK_RAMPS 272-292 / 680-700): the sky turns a bright lilac-blue, the hills cool (sets), lightfx + looks follow */
export const dusk = (t: number) => { const f = t * FPS; return f < 270 ? 0 : f < 680 ? k1(f, [[270, 0], [285, 1]]) : 1 - k1(f, [[680, 0], [700, 1]]); };
/** THE BULB FLASH (fx: a round flash ring round every bulb as they pop on together ON 270): k (envelope), u (the ring's growth 0..1) */
export const bulbFlashAt = (t: number) => { const f = t * FPS; return f < 269 || f >= 281 ? { k: 0, u: 0 } : { k: k1(f, [[269, 0], [270.5, 1], [274, 0.8], [281, 0]]), u: clamp01((f - 269) / 12) }; };
/** THE THOUGHT BUBBLE (ov_thought, THOUGHT_SCR; shot 4): k (0..1: pops in 320-326, SETTLED from 326, held to 590, out 590-596), brain (0..1 THE
 *  BRAIN pops in 322-328), dash (0..1 the DASHBOARD pops in 324-330: the round FEELINGS GAUGE + the big round red BRAKE DOME + the little round
 *  watering can) */
export const thoughtAt = (t: number) => {
  const f = t * FPS;
  if (f < 320 || f >= 601) return { k: 0, brain: 0, dash: 0 };
  return { k: f < 590 ? keys(f, [[320, 0], [324, 1.1], [326, 1]])[0] : exitK(f, 590, 596), brain: k1(f, [[322, 0], [326, 1.1], [328, 1]]), dash: k1(f, [[324, 0], [328, 1.1], [330, 1]]) };
};
/** THE FEELINGS GAUGE (ov_thought; shot 4): v (the needle: -1 = blue "sad" .. 0 = the green MIDDLE (balance) .. 1 = the red "too big"; a
 *  gentle wiggle at the middle 326-370; RATCHETS into the red 370-398 + OVERSHOOT ON "big" 400; held; back to the middle 450-505 (SETTLED ON
 *  "down" 505); CREEPS up again 515-566; SNAPS back to the middle after THE BONK 577-583), ratchet (envelope per ratchet tick: RATCHETS), red
 *  (0..1 the red zone glowing), hearts (0..1 round sparkle hearts bursting out of the gauge 398-424) */
export const RATCHETS = [374, 378, 382, 386, 390, 394, 398, 526, 534, 542, 550, 558, 566];
export const gaugeAt = (t: number) => {
  const f = t * FPS;
  if (f < 320 || f >= 601) return { v: 0, ratchet: 0, red: 0, hearts: 0 };
  let v = keys(f, [[320, 0], [370, 0], [398, 1.0], [401, 1.15], [408, 1.0], [448, 1.0], [452, 0.85], [480, 0.25], [505, 0], [518, 0], [566, 0.95], [577, 1.0], [580, 0.12], [583, 0]])[0];
  if (f >= 370 && f < 398) v = Math.round(v * 7) / 7;
  if (f >= 518 && f < 566) v = Math.round(v * 6) / 6;
  if (f < 370) v += 0.05 * cycSin(f, 2);
  let ratchet = 0;
  for (const r of RATCHETS) ratchet = Math.max(ratchet, wob(f, r, 1, 3));
  return { v, ratchet, red: clamp01((v - 0.6) / 0.4), hearts: k1(f, [[398, 0], [401, 1], [416, 1], [424, 0]]) };
};
/** THE DRIP (ov_thought; shot 4): can (0..1 THE BRAIN holds the little round watering can 420-470: picks it up 420-428, sets it down 460-470),
 *  tilt (0..1 tips it over the gauge's round cup 433-441, back 452-458), drop (0..1 the ONE round blue tear drop's fall 442-448, -1 when not
 *  falling), on (the drop visible), plink (envelope ON 448: the drop lands in the cup, a tiny blue splash ring) */
export const dripAt = (t: number) => {
  const f = t * FPS;
  if (f < 418 || f >= 480) return { can: 0, tilt: 0, drop: -1, on: 0, plink: 0 };
  return { can: k1(f, [[420, 0], [428, 1], [460, 1], [470, 0]]), tilt: k1(f, [[433, 0], [441, 1], [452, 1], [458, 0]]), drop: f >= 442 && f < 448 ? (f - 442) / 6 : -1, on: f >= 441.5 && f < 448.5 ? 1 : 0, plink: wob(f, 448, 1, 4) };
};
/** THE BRAKE (ov_thought; shot 4): wind (0..1 THE BRAIN raises BOTH short arms, open palms up, 564-572, held to 574), press (0..1 both OPEN
 *  palms come down ON the big round red BRAKE DOME from above 574-577 (seen as ONE round dome, the palms flat on its top), held 577-586, off
 *  586-592), bonk (envelope ON 577: the dome squashes + flashes, "BONK"), glow (0..1 the dome's flash after the bonk) */
export const brakeAt = (t: number) => {
  const f = t * FPS;
  if (f < 560 || f >= 601) return { wind: 0, press: 0, bonk: 0, glow: 0 };
  return { wind: k1(f, [[564, 0], [572, 1], [574, 1], [577, 0]]), press: k1(f, [[574, 0], [577, 1], [586, 1], [592, 0]]), bonk: wob(f, 577, 1, 4), glow: k1(f, [[577, 0], [578, 1], [584, 0]]) };
};
/** THE BRAIN (ov_thought; inside the bubble; a round pink-orange brain blob with folds in a tiny round CAP (no glasses, no pacifier shapes),
 *  short round arms with four-lobe palms): k (= thoughtAt.brain), excited (0..1 eyes wide + sparkly as the needle hits the red 396-420),
 *  calm (0..1 the calm, smug half-lidded "I got this" 420-512), worry (0..1 its eyes narrow as the needle creeps up again 530-566), the can /
 *  brake poses = dripAt / brakeAt */
export const brainAt = (t: number) => {
  const f = t * FPS, T = thoughtAt(t);
  if (f < 320 || f >= 601) return { k: 0, excited: 0, calm: 0, worry: 0 };
  return { k: T.brain, excited: k1(f, [[394, 0], [399, 1], [414, 1], [420, 0]]), calm: k1(f, [[418, 0], [424, 1], [508, 1], [514, 0]]), worry: k1(f, [[528, 0], [536, 1], [564, 1], [566, 0]]) };
};
/** THE HEART BURST in the REAL world (fx; shot 4): k (0..1 398-424: round sparkle HEARTS + twinkles bursting out round BEAN + the puppy, never
 *  over a face), u (0..1 the burst's growth) */
export const heartsAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 4 ? { k: k1(f, [[398, 0], [401, 1], [416, 1], [424, 0]]), u: clamp01((f - 398) / 26) } : { k: 0, u: 0 }; };
/** THE EDGE GLOW (ov_fx; shot 4): flash (0..1 a soft warm PINK glow flooding in from the frame edges at "too big" 396-414, the centre stays
 *  clear, never a full-frame fill), bonk (0..1 a soft cool-blue edge pulse ON THE BRAKES 577-588) */
export const glowAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 4 ? { flash: k1(f, [[396, 0], [400, 1], [404, 1], [414, 0]]), bonk: k1(f, [[577, 0], [579, 1], [581, 1], [588, 0]]) } : { flash: 0, bonk: 0 }; };
/** THE HAPPY SOB (cast + fx; shot 4): k (0..1 577-601: closed happy arc eyes, a wobbly closed smile, brows up, a little shoulder hitch), plip
 *  (0..1 ONE BIG round cartoon tear drop: swells on his screen-left lower lid 577-580, drops off the jaw + falls 580-592 (fx draws the fall),
 *  -1 when not), splash (envelope ON 592: the drop lands on the grass: a round splash crown + two twinkles, "plip"), hic (envelope ON 588: one
 *  happy hiccup: a tiny head bob + a small round "hic" twinkle) */
export const sobAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 4 || f < 574) return { k: 0, plip: -1, splash: 0, hic: 0 };
  return { k: k1(f, [[577, 0], [580, 1], [601, 1]]), plip: f >= 577 && f < 592 ? (f - 577) / 15 : -1, splash: wob(f, 592, 1, 5), hic: wob(f, 588, 1, 4) };
};
/** PAL's CLAPS (cast; fx the round clap rings): k (0..1 his hands up in the clap pose: OPEN palms at SHOULDER height splayed outward, the
 *  elbows out: shot 3 258-282 (THE CLAP-ON), shot 4 578-601 (THE SLOW DEADPAN CLAP)), clap (envelope per clap: the two open palms swing in
 *  toward each other (never fully overlapping, never fists) and out again: CLAPS 266 + 270, SLOW_CLAPS 584 + 593), slow (0..1 the slow-clap
 *  mode: bigger, slower swings) */
export const CLAPS = [266, 270], SLOW_CLAPS = [584, 593];
// (QA fix A5) PAL never claps any more (kept for the contract: always 0). He holds a round treat jar + NODS (palNodAt) on those beats.
export const palClapAt = (_t: number) => ({ k: 0, clap: 0, slow: 0 });
/** PAL's SLOW DEADPAN NOD (cast: his head dips + comes back up, the lids heavy): one slow nod ON "Now" (262-278, down by 270) + two on the
 *  slow beats (584, 593); 0..1 */
export const palNodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (id === 3) return lidEnv(f, 270, 8, 1, 7);
  if (id === 4) return Math.max(lidEnv(f, 584, 4, 1, 4), lidEnv(f, 593, 4, 1, 5));
  return 0;
};
/** LOOK INTO THE LENS (cast): 1 in the hook (shot 1: he beams AT the viewer through the tears) + THE QUESTION 601-609 -> held to 708 = frame 0 */
export const lookCamAt = (t: number) => { const f = t * FPS, id = shotAt(f).id; return id === 1 ? 1 : id === 5 ? k1(f, [[601, 0], [609, 1]]) : 0; };
/** THE COMMENT BUBBLE (ov_bubble BUBBLE_SCR; shot 5): 0..1: pops in 603-610 (a springy pop), SETTLED ON "happened" 611, held to 672, out
 *  672-677. "HAPPENED / TO YOU?" (stacked) + a DRAWN round tear-drop + heart icon (never an emoji font) */
export const bubbleAt = (t: number) => { const f = t * FPS; return f >= 601 ? labelFrom(f, 603, WF.happened, 672) : 0; };
/** THE CHEVRON (ov_bubble TELL_SCR; shot 5): k (0..1: SETTLED ON "Tell" 650 (from 644), held to 672, out 672-677), bob (0..1 a bouncing DOWN
 *  hop from 652: |sin| at ~2.2 Hz; 0 ON 650 so the key word reads settled) */
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= 601 ? labelFrom(f, 644, WF.tell, 672) : 0, bob: f > 652 && f < 677 ? Math.abs(Math.sin(((f - 652) / 13.6) * Math.PI)) : 0 }; };
/** BEAN's face moods per line (cast; one feeling per line): beam (0..1 the big closed BEAMING grin: frame 0, the hold, the meme), teary (=
 *  teaAt.k: glassy brimming eyes), joy (0..1 delighted, eyes wide with joy as the puppy zooms at him 93-124), squeeze (= catchAt.squeeze: a
 *  happy squeezy wince, eyes shut arcs), wobble (= wobbleAt.k: the squiggle mouth + trembling chin), lookUp (0..1 up at the bulbs 280-306),
 *  overjoy (0..1 the flail's face: eyes huge + sparkly, the widest closed grin 388-577), giggle (0..1 the nuzzle 520-566: squeezed happy eyes,
 *  the head tipped toward the puppy), sob (= sobAt.k: closed arc eyes, a wobbly closed smile, brows up), sheepish (0..1 the teary sheepish
 *  grin into the lens 603-690, back to the beam by 690 for the loop), lookCam (= lookCamAt) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, Sb = sobAt(t);
  return {
    beam: id === 2 ? k1(f, [[124, 0.6], [140, 1]]) : 1 - Sb.k,
    teary: teaAt(t).k,
    joy: id === 2 ? k1(f, [[93, 0], [98, 1], [121, 1], [125, 0]]) : 0,
    squeeze: catchAt(t).squeeze,
    wobble: wobbleAt(t).k,
    lookUp: id === 3 ? k1(f, [[280, 0], [286, 1], [300, 1], [306, 0]]) : 0,
    overjoy: id === 4 ? k1(f, [[384, 0], [390, 1], [574, 1], [577, 0]]) : 0,
    giggle: id === 4 ? k1(f, [[518, 0], [524, 1], [562, 1], [568, 0]]) : 0,
    sob: Sb.k,
    sheepish: id === 5 ? k1(f, [[603, 0], [610, 1], [672, 1], [690, 0]]) : 0,
    lookCam: lookCamAt(t),
  };
};
/** PAL's face moods (cast; standing, the shelter keeper): smile (the default warm smile), lookUp (at the bulbs 282-306, 2 frames after BEAN),
 *  deadpan (0..1 shot 4 328-601: half-lidded eyes, a flat mouth: watching BEAN flail), amused (0..1 a small amused closed smile in the ask
 *  606-676), clap (= palClapAt.k). His hands: relaxed at his sides, or the clap pose (never a held item). */
export const palMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, U = id === 3 ? k1(f, [[282, 0], [288, 1], [300, 1], [306, 0]]) : 0, D = id === 4 ? k1(f, [[328, 0], [336, 1], [601, 1]]) : 0;
  return { smile: Math.max(0, 1 - D - U), lookUp: U, deadpan: D, amused: id === 5 ? k1(f, [[606, 0], [612, 1], [670, 1], [676, 0]]) : 0, clap: 0 };
};
/** THE OVERLAY LABELS (ov_labels.tsx; global frame): zoom ("ZOOM!" ZOOM_SCR: from 97, ON "runs" 103, held to 118), wellup ("WELL UP"
 *  WELLUP_SCR: ON "fill" 163, held to 188), happy ("HAPPY?!" HAPPY_SCR: ON 175 (in "anyway."), held to 194), wobble ("WOBBLE" WOBBLE_SCR: ON
 *  "wobbles" 210, held to 226), balance ("BALANCE" BALANCE_SCR: ON "balance" 345, held to 366), toobig ("TOO BIG!" TOOBIG_SCR: ON "big" 400,
 *  held to 418), sad ("+ A LITTLE / SAD" SAD_SCR: ON "little" 442, held to 470), brakes ("BRAKES!" BRAKES_SCR: ON "brakes" 580, held to 596).
 *  (THE EDGE GLOW = glowAt, THE THOUGHT BUBBLE = thoughtAt / brainAt / gaugeAt / dripAt / brakeAt, THE COMMENT BUBBLE = bubbleAt, THE CHEVRON =
 *  arrowAt.) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return {
    zoom: f >= 91 && f < 149 ? labelFrom(f, 97, WF.runs, 118) : 0,
    wellup: f >= 149 && f < 228 ? labelAt(f, WF.fill, 188) : 0,
    happy: f >= 149 && f < 228 ? labelAt(f, 175, 194) : 0,
    wobble: f >= 149 && f < 228 ? labelAt(f, WF.wobbles, 226) : 0,
    balance: f >= 320 && f < 601 ? labelAt(f, WF.balance, 366) : 0,
    toobig: f >= 320 && f < 601 ? labelAt(f, WF.big, 418) : 0,
    sad: f >= 320 && f < 601 ? labelAt(f, WF.little, 470) : 0,
    brakes: f >= 320 && f < 601 ? labelAt(f, WF.brakes, 596) : 0,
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
/** "Happytears"'s things. BEAN: a CORAL long-sleeved hoodie-knit (shirt / shirtDk, cream cuffs cuff, collar), denim trousers (shorts /
 *  shortsDk), round white-and-teal sneakers (shoe / shoeDk / sole); PAL: a cream long-sleeved shirt (palShirt / palShirtDk) under a ROUND
 *  GREEN APRON (apron / apronDk / apronPocket), short dark curls (palHair / palHairDk), brown trousers (palShorts), round boots (palShoe); THE
 *  PUPPY (pup / pupDk / pupShade, the ear patch pupEar / pupEarDk, nose pupNose, blush pupBlush). FX: tears (tear / tearHi / tearDk), dust puffs
 *  (dust / dustShade), sparkle hearts (heart / heartHi / heartDk, sparkle), clap rings (ring), the edge glows (glowPink / glowBlue). THE BRAIN
 *  (brain / brainDk / brainHi, its round cap cap / capDk), the dashboard (gaugeFace / gaugeBlue / gaugeGreen / gaugeRed / needle, the brake dome
 *  brake / brakeDk / brakeHi / brakeBase, the watering can can / canDk), the thought bubble (thought / thoughtRim). THE YARD: grass (grass /
 *  grassDk / grassHi), the fence (fence / fenceDk / fenceTop), THE KENNEL (kennel / kennelDk / kennelRoof / kennelRoofDk / kennelIn), THE TREE
 *  (trunk / trunkDk, leaf / leafDk / leafHi), the bunting flags (flagA..D), THE BULBS (bulbOff glass / bulbOn), the bowl (bowl / bowlDk / water),
 *  the balls (ballA..C), the hedges + hills (hedge / hill / hillDusk), the sky ends (endSky / endSkyDusk / haze). OVERLAYS: labels (labelBg /
 *  labelInk / labelRim), "ZOOM!" (zoomTag / zoomInk), "WELL UP" (wellTag / wellInk), "HAPPY?!" (happyTag / happyInk), "WOBBLE" (wobbleTag /
 *  wobbleInk), "BALANCE" (balanceTag / balanceInk), "TOO BIG!" (bigTag / bigInk), "+ A LITTLE / SAD" (sadTag / sadInk), "BRAKES!" (brakesTag /
 *  brakesInk), THE COMMENT BUBBLE (bubbleBg / bubbleInk / bubbleRim, the icon tearIcon + heartIcon), THE CHEVRON (chevron / chevronInk). */
export const HY_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#ff4a4a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a", poof: "#fffaf2",
  // BEAN + PAL + THE PUPPY
  shirt: "#ff7a5e", shirtDk: "#c84a3e", cuff: "#fff4e4", collar: "#ffa088", collarDk: "#c84a3e", shorts: "#4a7ab8", shortsDk: "#2e5288", sock: "#fff4e4",
  shoe: "#f4f8fa", shoeDk: "#9ab0c0", sole: "#3ac0b0",
  palShirt: "#fff0dc", palShirtDk: "#d8c4a8", apron: "#4aa84a", apronDk: "#2a7a3a", apronPocket: "#6ac86a", palHair: "#2a1e18", palHairDk: "#140e0c",
  palShorts: "#7a5038", palShoe: "#5a3a28",
  pup: "#fff2dc", pupDk: "#e8d0aa", pupShade: "#d8b890", pupEar: "#a8683a", pupEarDk: "#7a4422", pupNose: "#3a2a30", pupBlush: "#ffaab0",
  eyeWhite: "#ffffff", eyeInk: "#241726", pupil: "#2a1a20", shine: "#ffffff", oMouth: "#4a1a2a",
  // FX
  tear: "#8fd8ff", tearHi: "#ffffff", tearDk: "#3a9ad8", dust: "#f4ecd8", dustShade: "#d8ccb0", tick: "#241726",
  heart: "#ff4a7a", heartHi: "#ffb0c8", heartDk: "#c01a4a", sparkle: "#fff6c8", ring: "#ffffff", glowPink: "#ff8ab0", glowBlue: "#7aa8ff",
  brain: "#ffa890", brainDk: "#e0707a", brainHi: "#ffd8c8", cap: "#4aa8ff", capDk: "#2a78c8",
  gaugeBlue: "#4aa8ff", gaugeGreen: "#5ac85a", brake: "#ff3a3a", brakeDk: "#b81a2a", brakeHi: "#ffb0a8", brakeBase: "#5a5a6a", can: "#7ad0c8", canDk: "#3a9a90",
  thought: "#ffffff", thoughtRim: "#241726",
  // THE YARD
  grass: "#7ac84a", grassDk: "#4a9a3a", grassHi: "#b8e870", fence: "#d89a5a", fenceDk: "#a86a3a", fenceTop: "#f0c088",
  kennel: "#e8a05a", kennelDk: "#b8703a", kennelRoof: "#d8504a", kennelRoofDk: "#a83a3a", kennelIn: "#7a4a3a",
  trunk: "#8a5a3a", trunkDk: "#5a3a28", leaf: "#5ab84a", leafDk: "#2f7a3a", leafHi: "#a8e070",
  flagA: "#ff5a6a", flagB: "#ffd23a", flagC: "#4ab8ff", flagD: "#7ad85a", bulbOff: "#fff4dc", bulbOn: "#ffd27a",
  bowl: "#4a8ad8", bowlDk: "#2a5aa8", water: "#9ae0ff", ballA: "#ff4a4a", ballB: "#ffd23a", ballC: "#4ab8ff",
  hedge: "#4aa848", hill: "#9ac86a", hillDusk: "#6a7ab0", endSky: "#ffc890", endSkyDusk: "#8a8ad8", haze: "#ffd8a8",
  // OVERLAYS
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", zoomTag: "#ffd23a", zoomInk: "#2a1c3a", wellTag: "#8fd8ff", wellInk: "#2a1c3a",
  happyTag: "#ff7a9a", happyInk: "#ffffff", wobbleTag: "#b89aff", wobbleInk: "#ffffff", balanceTag: "#5ac85a", balanceInk: "#ffffff",
  bigTag: "#ff4a4a", bigInk: "#ffffff", sadTag: "#4aa8ff", sadInk: "#ffffff", brakesTag: "#ff3a3a", brakesInk: "#ffffff",
  bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", tearIcon: "#4ab8ff", heartIcon: "#ff4a7a", chevron: "#ffd23a", chevronInk: "#241726",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = HY_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move lands before its key word. happy 9 (C1hookTop -> C1hook pushing in 0-36 = THE MOTION FROM FRAME 0), so why are you
// crying 43-60 (C1hook STILL 36-64) | (the reveal glide 64-84) C1reveal STILL 84-91 || a puppy runs straight at you 95-124 (C2run STILL
// 91-149) || eyes fill up anyway 156-173, chin wobbles 203-210 (C3tears STILL 149-228) | (glide 228-250) Now 270 (C3yard STILL 250-320: BEAN +
// the puppy + PAL + THE SUN beside the canopy + the bunting BULBS in frame) || balance 345, too big 400, a little of the opposite 442-456, back
// down 505, hitting the brakes 570-580 (C4meme STILL 320-601) || happened to you 611-623, tell me below 650-661 (C5ask STILL 601-678) | THE LOOP
// glide 678-700 -> C1hookTop STILL 700-708 -> frame 0 (the push-in starts). (the watermark corner = plain sky / leaves / grass, never the sun,
// a bulb, a label or a face)
const Yc = (x: number, y: number, z: number): V3 => at(YARD, x, y, z);
const BZ = BEAN_SPOT[2];
// C1hook (0-64, 700-708): frame 0 + THE LOOP's landing: TIGHT on BEAN's beaming teary face (kneeling), the puppy's ear patch peeking in at
// the screen-right edge; the face below HOOK_CLEAR_Y; the camera PUSHES IN 0-36 (C1hookTop -> C1hook)
// (QA fix: BEAN STANDS now) every BEAN framing sits ~0.26 m higher than the kneeling first pass
const C1hookTop = (f: number) => K(f, Yc(0.14, 1.36, BZ + 2.35), Yc(0.14, 1.36, BZ), 44);
const C1hook = (f: number) => K(f, Yc(0.14, 1.36, BZ + 2.05), Yc(0.14, 1.36, BZ), 44);
// C1reveal (84-91): the pull-back: BEAN kneeling with the puppy at his shoulder in the golden yard (the kennel, the bunting, the tree + THE
// SUN DISC behind)
const C1reveal = (f: number) => K(f, Yc(0.3, 1.2, 4.1), Yc(0.25, 1.25, -0.6), 50);
// C2run (91-149): low + wide from the screen-left front: BEAN (standing -> kneeling) + the whole run of the puppy from the far screen-right
// across the grass to his arms; "ZOOM!" at the top
const C2run = (f: number) => K(f, Yc(-0.35, 1.25, 4.1), Yc(0.7, 1.0, -0.4), 50);
// C3tears (149-228): close on BEAN's face + the puppy held at his upper chest (the whole head + the puppy's head in frame); "WELL UP" /
// "WOBBLE" at the top, "HAPPY?!" at the bottom
const C3tears = (f: number) => K(f, Yc(-0.12, 1.4, BZ + 2.3), Yc(0.12, 1.3, BZ), 44);
// C3yard (250-320): THE TURN's frame: BEAN kneeling with the puppy + PAL standing (screen-right) + the kennel (left) + the bunting + its BULBS
// + THE TREE canopy + THE SUN DISC just left of it (the cause in frame at 270)
// (QA fix B3) pushed in + tilted up: the cast fills the lower half (no empty grass band), the bunting BULBS + THE SUN DISC + the canopy above
const C3yard = (f: number) => K(f, Yc(0.85, 1.02, 3.85), Yc(0.08, 1.72, -3.0), 50);
// C4meme (320-601): THE FEELINGS BRAKE: BEAN full-figure kneeling (the puppy, the flail room at shoulder height) + PAL standing screen-right
// (his deadpan + claps readable) + room ABOVE BEAN for THE THOUGHT BUBBLE; labels at the bottom; the bulbs glowing behind
// (QA fix B3 + the 320 jump cut) CONTINUITY across the cut: C4meme opens on exactly C3yard's framing (the cast low, the sky above for THE
// THOUGHT BUBBLE), then a slow push-in 450-575 keeps the long meme stretch alive (C4memeIn)
const C4meme = (f: number) => C3yard(f);
const C4memeIn = (f: number) => K(f, Yc(0.72, 1.05, 3.5), Yc(0.08, 1.7, -3.0), 50);
// C5ask (601-678): BEAN (head + shoulders + the puppy at his shoulder) looking into the lens, THE COMMENT BUBBLE above, THE CHEVRON below; the
// bulbs behind
// (QA fix B9) PAL in the closing shot (behind, screen-right), the headroom above for THE COMMENT BUBBLE kept
const C5ask = (f: number) => K(f, Yc(0.25, 1.36, 3.4), Yc(0.25, 1.36, 0.3), 44);
export const CAMS: Record<number, CK[]> = {
  1: [C1hookTop(0), C1hook(36), C1hook(64), C1reveal(84), C1reveal(91)],
  2: [C2run(91), C2run(149)],
  3: [C3tears(149), C3tears(228), C3yard(250), C3yard(320)],
  4: [C4meme(320), C4meme(450), C4memeIn(575), C4memeIn(601)],
  5: [C5ask(601), C5ask(678), C1hookTop(700), C1hookTop(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (THE CATCH 124, TOO BIG 400, THE BRAKES 577 (the big one)). Never at the loop. */
const KICKS: [number, number][] = [[124, 0.0003], [400, 0.0002], [577, 0.0005]];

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
// mild lens blur only (backgrounds stay readable; the far yard softens): [frame, cInf], linearly blended between keys (no pops); equal at
// THE LOOP's ends (708 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.04], [90, 0.04], [91, 0.03], [148, 0.03], [149, 0.04], [228, 0.04], [250, 0.03], [319, 0.03], [320, 0.03], [600, 0.03], [601, 0.035], [678, 0.035], [700, 0.04], [TOTAL, 0.04]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
