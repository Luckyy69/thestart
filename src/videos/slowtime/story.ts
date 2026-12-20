// "Slowtime" (TIME DOESN'T REALLY SLOW DOWN: ever felt time slow down when something scary happens? A ball flies straight at your face and
// everything goes slow motion. THE TWIST: scientists dropped people from a hundred-foot tower with a number flashing on their wrist; if time
// really slowed, they could read it. Nobody could. Your brain doesn't slow time: it just saves EXTRA MEMORIES, so it feels longer LATER
// (Stetson, Fiesta & Eagleman 2007, "Does time really slow down during a frightening event?", PLoS ONE 2(12): e1295: a ~31 m free fall into a
// safety net, a wrist display flashing numbers slightly too fast to read; nobody could read them, yet everyone judged their own fall ~36 %
// longer). Ends with a direct question: "Has this happened to you? Tell me below!"): Bean Stories short, timed to ~/slowtime-short/voice/
// words.json (71 words, the last word "below!" ends 24.19 s = frame 726; voice.wav 24.39 s; the 0.8 s pause is already in the voice before
// "Now the weird part" ("motion!" ends 226 -> "Now" 259)). NEW NARRATOR "Jeremy" (an energetic young male voice): the edit matches his punch
// (snappy beats, BIG reactions, every gag ON its word).
// TOTAL 762 frames (25.4 s) = the voice + a ~1.2 s loop tail (the comment bubble pops away, the cloud drifts off the sun, gold floods back, the
// camera pushes back into the frame-0 slow-mo close-up of BEAN's huge-eyed face with the ball crawling at him = frame 0). The mix is exactly
// MIX_SAMPLES = 1219200 samples at 48 kHz.
//
// THE NEW FORMAT (after "Eyetwitch", "Lemon", "Step", "Tongue", "Tripback", "Happytears", "Callname"; it must NOT look like the cafe, the
// market, the stairway, the bookshop, the country road, the shelter yard or the beach boardwalk): a NEW place (a sunny CITY PARK MEADOW at
// golden hour: a rolling soft green LAWN, a pale GRAVEL PATH curving through it, chunky ROUND BUSHES, round FLOWER BEDS, a round POND with
// lily pads in the background, big ROUND TREES (thick trunks, far behind everyone), a round PICNIC BLANKET with a round basket (no drinks), a
// far CITY SKYLINE of soft rounded buildings, THE LOW SUN DISC over the skyline, long shadows, blue shade, haze), a PUNCHY first 3 s (motion
// from frame 0: tight on BEAN's huge-eyed face, the ball CRAWLING at him in slow motion with round motion puffs, his hair spikes floating, a
// round sweat drop hovering, a big round CLOCK FACE ticking slowly behind him, the camera pushing in), NO FOLLOW SIGN, a COMMENT-BUBBLE ending
// ("HAPPENED / TO YOU?" + a DRAWN round clock + round ball icon, "TELL ME" + a bouncing round chevron). Maximum relatability: everyone has
// flinched at a ball flying at their face.
//
// ===================== THE CHANNEL STANDARD ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Slowtime.tsx): "TIME DIDN'T / REALLY / SLOW" ("SLOW" yellow). FULLY VISIBLE ON
//   FRAME 0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> ~HOOK_BOTTOM), out by HOOK_OUT 75; SLOW punches ON
//   "slow" 25 (HOOK_PULSE, pulseBounce). In C1hook BEAN's face sits BELOW HOOK_CLEAR_Y. Captions OFF 0-76 (CAP_OFF).
// 2 SHORT: 25.4 s, 4 shots, 3 HARD cuts (102 "A ball" (THE TOSS + THE SLOW-MO + THE DUCK), 259 "Now" (THE TURN + THE PEAK: THE DROP TEST),
//   668 "Has" (THE QUESTION)), every gag on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Ever felt time slow down... when something scary happens?"), the scene ("A ball flies straight at your
//   face. Everything goes slow motion!"), ONE twist ("Now the weird part. Scientists dropped people from a hundred-foot tower, with a number
//   flashing on their wrist. If time really slowed, they could read it. Nobody could! Your brain doesn't slow time. It just saves extra
//   memories, so it feels longer later."), the question ("Has this happened to you? Tell me below!").
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("scary" 69, "ball flies straight at your face" 107-150, "slow motion"
//   195-208, "hundred-foot tower" 340-355, "number flashing on their wrist" 381-416, "they could read it" 481-497, "nobody could" 508-518,
//   "saves extra memories" 582-601, "feels longer later" 622-652, "happened to you" 678-690, "tell me below" 701-712). Glides >= 16 frames,
//   eased, never a whip (THE SNAP back to speed at 44 is a quick pull-back glide of 18 frames), never through a prop / character. THE LOOP:
//   762 flows into 0 (the camera pushes back in to C1hookTop, no cut).
// 3 LIGHT golden hour in THE PARK: "golden" (a LOW warm SUN DISC over the far skyline, a little left of centre behind BEAN, long warm shadows
//   across the lawn toward the lens, cool BLUE shade under the trees + bushes, warm haze, golden motes) -> "Now the weird part" 259 (C3turn
//   STILL, THE CAUSE IN FRAME): a big soft round CLOUD drifts over the sun (cloudAt 259-274: we SEE it cover the disc, its edge lit with a
//   bright SILVER RIM) and the park drops into cool BLUE SHADE (look "golden" -> "shade" 262-280; never dark: soft cool light, faces bright)
//   -> shade through THE DROP TEST and the question -> THE LOOP: the cloud drifts off the sun (726-746), gold floods back ("shade" ->
//   "golden" 728-750) = frame 0.
// 4 FACES one feeling per line (frame 0: eyes HUGE (cute, never creepy), hair spikes floating, a round sweat drop hovering: "uh-oh..." //
//   the snap back to speed: a jolt + a blink // the reveal: "SCARY!" wide eyes // the toss: PAL's happy grin, BEAN alarmed "INCOMING!" // THE
//   SLOW-MO: eyes huge, a tiny round "o", the hair floating, the sweat drop hovering // THE DUCK: eyes squeezed shut, the whole body card
//   squashes down // relief: a wobbly phew grin; PAL a sheepish "oops" grin // the meme: BEAN curious, looking up at the bubble, then looking
//   at his OWN wrist on "wrist" 416 // PAL deadpan beside him // the twist lands: BEAN turns to the lens, MIND BLOWN (round sparkle puffs round
//   his head; no hands at the head) // the ask: a sheepish grin into the lens).
//   THE MEME ONLY at the peak (293-663): "THE DROP TEST" (thoughtAt / towerAt / fallAt / watchAt / scientistsAt / brainAt / photosAt /
//   dialAt): a round THOUGHT BUBBLE over BEAN shows a generic cute cartoon VOLUNTEER in a round helmet on a chunky rounded TOWER (a fat stack
//   of round discs with a round top, a tiny platform; the "100 FT" tag ON "hundred-foot" 340) who steps off and falls STRAIGHT DOWN onto a HUGE
//   round soft bouncy CUSHION (NO net, NO ropes), BOING, and bounces back up high; falling pose: short bent arms out at shoulder height with
//   open palms splayed outward, legs together, cheeks puffed, round hair puffs; on the volunteer's wrist a round WATCH DISPLAY (shown big in
//   a round magnifier inset joined to the wrist by round dots) flickers digits too fast to read ("7? 3? 9?" ON "flashing" 392: blurred, then
//   swapped every 2 frames); below, a crowd of tiny SCIENTIST beans with round clipboards lean in ("they could read it" 481-497) and SHRUG
//   ("NOBODY!" ON "Nobody" 508: shoulders up, arms hanging, NO raised hands). Then (534-) the drop scene fades and THE BRAIN (a round cute
//   pink-orange blob with folds, a tiny round cap, NO ARMS) snaps photos with a floating round CAMERA (shutter flashes on PHOTO_CLICKS,
//   accelerating on "saves extra memories" 582-613) and builds a big wobbly STACK of round-cornered PHOTO CARDS ("EXTRA MEMORIES" ON "extra"
//   592); the stack pushes a round DIAL ("FEELS LONGER" ON "longer" 639) that swings up. NEW vs every earlier short (checked src/videos/*:
//   gauges (alarm, blush, happytears), filing cabinets + a deli ticket line (name), a sorter + VIP stamp (callname): never a drop tower, never
//   a bouncy cushion, never a photo stack, never a wrist display).
// Every character GENERIC: BEAN (messy brown hair, his normal RED cartoon nose, CUTE DOT EYES (huge round wide eyes in the slow-mo); casual
//   park clothes: a mint-green light LONG-SLEEVED tee with white cuffs, navy knee shorts, round red sneakers: never bare long arm curves, never
//   long thin leg tubes); PAL (short curly ginger hair, a lilac long-sleeved shirt, grey knee shorts, round blue shoes; NO hat); THE VOLUNTEER
//   (inside the bubble: a cute bean in a round orange helmet + a teal jumpsuit, a round wrist watch); THE SCIENTISTS (tiny beans in white lab
//   coats with round clipboards); THE BRAIN (round, pink-orange, tiny round cap, no arms). Never tall capsules. No FOLLOW sign.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding: CALLNAME_QA (shorts = ONE flat straight-sided block, never two round
// lobes at crotch height; a wave = one bent arm with an OPEN palm, never a straight sideways arm with a fist; puffs never over faces; nobody
// behind another's hips; nothing pole-like at hip height; flat towels / blankets never thin bars), HAPPYTEARS_QA, STEP_QA, TRIPBACK_QA,
// TONGUE_QA, LEMON_QA): NO hand pose may read as an obscene gesture in ANY frame (never a lone upright digit, NO thumbs-up, no bumps or thumb
// nubs on fists, no raised lone mitten, no claws, NO POINTING; blends included; every arm turn uses safeTurn / shortest-path blends). OPEN
// four-lobe palms (the bump-free mitten) / smooth fists only; no straight sideways arm ending in a fist. Arms SHORT, BENT, SLEEVED (no long
// upright arm tubes); arms never cross faces. HANDS NEVER AT THE FACE: BEAN does NOT block the ball with his hands, he DUCKS (a squash-down of
// the whole body card; knees NOT shown bent forward, no kneel). Hands NEVER in front of the lower belly, hips or crotch (anyone). REST = arms
// hanging relaxed at the sides, short + bent; NEVER two round fists / shapes side by side at chest OR crotch height. THE BALL is ONE round
// shape and is never held at belly / hip height (PAL holds it at SHOULDER height in ONE hand before the toss; nobody holds it at the chest with
// two hands). PAL's TOSS = ONE short bent sleeved arm, an OPEN four-lobe palm, underhand from shoulder height; the other arm hangs. BEAN's
// WRIST LOOK (416-448) = ONE short bent arm, the forearm turned in at CHEST-SIDE height (never at the centre of the chest, never a fist raised,
// the hand a smooth closed paddle turned away), his head tilted down to it. EVERYONE STANDS: NO kneeling, NO sitting. LEGS short, chunky,
// ROUND shoes; SHORTS / TROUSERS = one flat straight-sided block. NO TONGUE. NO OPEN MOUTH showing its inside (a shocked mouth = a small round
// "o" with a dark fill only). No tube / worm / streak fx; no bar / line ticks: speed + slow-mo = ROUND puffs, round rings and the round clock
// face only (the clock's hands are fat round-ended wedges inside its round face). No ropes, cables, nets, hoses. No smoking / alcohol /
// drinks. No brands, no logos, no readable text except the labels (the wrist display digits are a label owned by overlays). Flat towels /
// blankets only as big ROUND shapes, never thin strips. NOTHING stick-, knob- or tube-shaped at belly / hip height near anyone (no lamp posts,
// sign posts, fence posts, bats, sticks; tree trunks thick + far behind the characters). No character directly behind another's hips. Faces
// (BEAN, PAL, the volunteer) never cropped (whole head in close-ups, through every glide); labels never over a face; max label width ~0.86 of
// the frame at the PEAK of the pop (stack lines). Labels >= 6 % of the frame height and READABLE ON their key word ("SCARY!" 69, "INCOMING!"
// 116, "SLOW MO" 195, "100 FT" 340, "7? 3? 9?" 392, "NOBODY!" 508, "EXTRA MEMORIES" 592, "FEELS LONGER" 639, "HAPPENED / TO YOU?" 678,
// "TELL ME" 701): SETTLED (no scaling, no motion blur) on the key-word frame. Slates / labels appear only after the camera LANDS. Watermark +
// captions + hook text on (Slowtime.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines (soft
// feathered pools only), a VISIBLE light source: THE SUN DISC over the skyline (covered by the cloud 274-726). No signs on poles. No full-black
// frames (the slow-mo vignette is a SOFT round darkening of the far edges only, never black). Overlays exit with a swell + fade (exitK / ovOp:
// never a lingering speck); overshoots stay 4 % inside the frame edges.
// World units metres. ONE PLACE:
//   PARK (0,0,0)  THE MEADOW (every shot): a soft rolling lawn at y 0 (flat where anyone stands), the lens mostly looking toward -z (the low sun
//                 over the far skyline). BEAN stands at BEAN_SPOT; PAL tosses from PAL_TOSS (screen-right of BEAN, same depth: the toss runs
//                 along -x) in shots 1-2 and stands beside BEAN at PAL_NEAR in shots 3-4. THE BUSH the ball bonks into (BUSHES[0]) sits just
//                 behind BEAN on the screen-left. The gravel path curves behind them; the flower beds, the picnic blanket, the pond, the trees
//                 and the skyline are further back.
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF, WEF } from "./words";

export const FPS = 30;
export const TOTAL = 762;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1219200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const PARK: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Slowtime.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM. BEAN's face sits below HOOK_CLEAR_Y while it shows
 *  (C1hook). SLOW punches on "slow" 25 (HOOK_PULSE, the bounce peaks ON 25). */
export const HOOK_LINES = ["TIME DIDN'T", "REALLY", "*SLOW*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.slow - 2];
/** the pauses (frames, [a, b)): THE BREATH "motion!" -> "Now" (226-259: the duck's relief, PAL's oops grin, the cut 259), PAUSE1 "down..." ->
 *  "when" (THE SNAP back to speed 44-48 + the pull-back), PAUSE2 "happens?" -> "A" (the reveal holds; the cut 102), PAUSE3 "face." ->
 *  "Everything" (the glide in to C2slow lands; the world starts to slow 168), PAUSE4 "part." -> "Scientists" (the glide to C3meme), PAUSE5
 *  "wrist." -> "If", PAUSE6 "it." -> "Nobody", PAUSE7 "could!" -> "Your" (the drop scene fades, THE BRAIN pops), PAUSE8 "later." -> "Has"
 *  (mind blown; the cut 668), PAUSE9 "you?" -> "Tell". CAP_OFF = captions hidden 0-76 (the hook text says it). */
export const PAUSE: [number, number] = [WEF.motion, WF.now];
export const PAUSE1: [number, number] = [WEF.down, WF.when];
export const PAUSE2: [number, number] = [WEF.happens, WF.a];
export const PAUSE3: [number, number] = [WEF.face, WF.everything];
export const PAUSE4: [number, number] = [WEF.part, WF.scientists];
export const PAUSE5: [number, number] = [WEF.wrist, WF.if];
export const PAUSE6: [number, number] = [WEF.it, WF.nobody];
export const PAUSE7: [number, number] = [WEF.could2, WF.your2];
export const PAUSE8: [number, number] = [WEF.later, WF.has];
export const PAUSE9: [number, number] = [WEF.you, WF.tell];
export const CAP_OFF: [number, number] = [0, 76];
/** THE LOOP grid: 762 frames = 1219200 samples = 50 beats x 24384 samples EXACTLY. LOOP_N = 25 whole idle cycles per loop (CYC_P = 30.48
 *  frames: breathing, the leaves' sway, the pond ripples, the haze); BEAT_P = CYC_P / 2 = 15.24 frames = 118.11 BPM (the bouncy, punchy
 *  groove for the energetic narrator), 50 beats per loop (frame 0 = a downbeat; beat b at sample b x 24384). Every periodic idle in a looping
 *  shot (1, 4) is cyc(f, k) (k whole, or a whole fraction of LOOP_N: 1/5, 1/25) or is still at 0 and 762. Never use f % CYC_P. NOTE: the
 *  SLOW-MO idles (the floating hair, the hanging petals, the crawling clock hands) run on slowPh(t) (warped time inside the slow-mo windows,
 *  equal at 762 and 0). */
export const LOOP_N = 25;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);
export const SHIVER_MULT = 8;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (C1hookTop -> C1hook slow push-in 0-44 -> THE SNAP back to speed 44-48 -> pull-back glide 46-64 -> C1reveal STILL
  //      64-102; "golden"; HARD CUT 102) ----
  ever: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: TIGHT on BEAN's face in the golden park, eyes HUGE (looking screen-right at the
  felt: 9,        //   ball), THE BALL CRAWLING at him from screen-right in SLOW MOTION with round motion puffs (ballAt / slowmoAt.k 1), his hair
  time: 16,       //   spikes FLOATING (beanMoodAt.float), a round SWEAT DROP hovering beside his head (sweatAt), petals + leaves hanging in the air
  slow: 25,       //   (petalsAt), THE CLOCK FACE behind him, its hands crawling (clockAt), a soft round vignette + slight desaturation (slowmoAt.vig
  down: 33,       //   / desat), the camera PUSHING IN slowly (0-44); SLOW punches 23-25 (HOOK_PULSE)
  snap: 44,       // THE SNAP back to real speed (44-48): the vignette + desat pop off, the ball ZIPS past his screen-right ear out of frame (round
                  //   whoosh puffs), his hair flops down, the sweat drop falls, a blink; the camera pulls back 46-64
  when: 54,       // "WHEN SOMETHING SCARY HAPPENS?": C1reveal STILL 64-102: BEAN in the golden park (wide-eyed, shaken), PAL further off on the
  something: 59,  //   screen-right holding the ball at SHOULDER height in ONE hand (tossAt.hold), grinning; "SCARY!" label (SCARY_SCR: from 64,
  scary: 69,      //   SETTLED ON "scary" 69, held to 96)
  happens: 81,
  // ---- shot 2 THE TOSS + THE SLOW-MO + THE DUCK (HARD CUT 102; C2toss STILL 102-150 -> glide 150-170 -> C2slow STILL 170-259; "golden") ----
  cut1: 102,
  a: 102,         // "A BALL FLIES STRAIGHT AT YOUR FACE.": the two-shot: PAL (screen-right) TOSSES the ball underhand from shoulder height with ONE
  ball: 107,      //   short bent arm, open palm (tossAt: a little wind 104-110, RELEASE ON 112); the ball flies at BEAN's face (ballAt.u 0 -> 0.55
  flies: 116,     //   by 150, round motion puffs); BEAN's eyes pop wide, a small "o" (beanMoodAt.wide + .o); "INCOMING!" label (INCOMING_SCR: SETTLED
  straight: 127,  //   ON "flies" 116, held to 150); the glide 150-170 in to C2slow (BEAN mid-shot, the bush behind him on the screen-left, the ball
  at: 142,        //   closing from screen-right)
  your: 145,
  face: 150,
  everything: 173, // "EVERYTHING GOES SLOW MOTION!": THE SLOW-MO (slowmoAt 168-178 ramp -> 1, held to 229): the ball CRAWLS (round puffs hang
  goes: 188,      //   behind it), leaves + petals HANG in mid-air (petalsAt), BEAN's hair spikes FLOAT, a round sweat drop HOVERS, his eyes go
  slow2: 195,     //   HUGE, THE CLOCK FACE swells up behind him (clockAt) with its hands crawling + slow ticks (CLOCK_TICKS), the soft round
  motion: 208,    //   vignette + slight desaturation; "SLOW MO" label (SLOWMO_SCR: from 172, SETTLED ON "slow" 195, held to 226)
  duck: 229,      // THE DUCK (duckAt 229-233: the whole body card SQUASHES down, eyes squeezed shut; NO kneel, NO hands up) + THE SNAP back to speed
                  //   (slowmo off 229-231): the ball SAILS over his head and BONKS softly into THE BUSH ON 241 (BONK_F: round leaf puffs, the bush
  bonk: 241,      //   wobbles, a warm edge flash glowAt.flash 241-252, the camera kick); BEAN pops back up 243-251 (spring), a wobbly phew grin;
                  //   PAL a sheepish "oops" grin (palMoodAt.oops)
  // ---- shot 3 THE TURN + THE DROP TEST (HARD CUT 259; C3turn STILL 259-288 -> glide 288-300 -> C3meme STILL 300-560 -> slow push-in 560-620
  //      -> C3memeIn STILL 620-668; "golden" -> "shade" 262-280) ----
  cut2: 259,
  now: 259,       // "NOW THE WEIRD PART.": low angle on BEAN + PAL (beside him now) with THE SUN DISC over the skyline: a big soft round CLOUD drifts
  the: 265,       //   in and COVERS the sun (cloudAt 259-274, a bright silver rim) -> the park drops into cool BLUE SHADE (262-280)
  weird: 268,
  part: 275,
  scientists: 293, // "SCIENTISTS DROPPED PEOPLE FROM A HUNDRED-FOOT TOWER,": THE THOUGHT BUBBLE pops above BEAN (thoughtAt 299-305, SETTLED 305):
  dropped: 313,   //   THE TOWER + THE CUSHION (towerAt 301-311), THE SCIENTISTS below (scientistsAt 301-309), THE VOLUNTEER on the platform (fallAt.
  people: 323,    //   stand 305-316) steps off ON 316 and falls straight down (316-350: arms out at shoulder height, open palms splayed, legs together,
  from: 332,      //   cheeks puffed) onto THE CUSHION: BOING ON 350 (LAND_F, the camera kick), a big bounce back up (350-420, peak 385); "100 FT"
  a2: 337,        //   tag on the tower (labelsAt.ft: from 330, SETTLED ON "hundred" 340, held to 372; drawn INSIDE the bubble by ov_thought)
  hundredfoot: 340,
  tower: 355,
  with: 371,      // "WITH A NUMBER FLASHING ON THEIR WRIST.": mid-bounce, THE WATCH INSET (watchAt 378-384 pops a round magnifier joined to the
  a3: 376,        //   volunteer's wrist by round dots): the round display FLICKERS digits too fast to read (watchAt.flick swaps every 2 frames,
  number: 381,    //   watchAt.blur); "7? 3? 9?" (labelsAt.digits: from 384, SETTLED ON "flashing" 392, held to 432; drawn ON the inset by ov_thought);
  flashing: 392,  //   in the real world BEAN LOOKS AT HIS OWN WRIST (wristLookAt 416-448: one bent arm, the forearm at chest-SIDE height, head down)
  on: 407,
  their: 410,
  wrist: 416,
  if: 436,        // "IF TIME REALLY SLOWED, THEY COULD READ IT.": the volunteer squints at the inset (second landing 420, settles 440); the digits
  time2: 442,     //   keep flickering (to 500); the scientists LEAN IN with their round clipboards (scientistsAt.lean 470-502)
  really: 451,
  slowed: 461,
  they: 481,
  could: 486,
  read: 491,
  it: 497,
  nobody: 508,    // "NOBODY COULD!": the scientists SHRUG (scientistsAt.shrug 504-530: shoulders up, arms hanging, NO raised hands); "NOBODY!"
  could2: 518,    //   label (NOBODY_SCR: SETTLED ON "Nobody" 508, held to 532)
  your2: 534,     // "YOUR BRAIN DOESN'T SLOW TIME.": the drop scene shrinks away (thoughtAt.drop 1 -> 0 530-538) and THE BRAIN pops in (brainAt.k
  brain: 539,     //   534-542) with a floating round CAMERA (brainAt.cam 538-546), it shakes its body "no" on "doesn't slow time" (brainAt.no 548-570)
  doesnt: 548,
  slow3: 556,
  time3: 565,
  it2: 573,       // "IT JUST SAVES EXTRA MEMORIES,": THE BRAIN snaps photos (shutter flashes ON PHOTO_CLICKS, accelerating), each photo card flies
  just: 576,      //   onto a big WOBBLY STACK of round-cornered photo cards (photosAt); "EXTRA MEMORIES" label (MEMORIES_SCR: SETTLED ON "extra"
  saves: 582,     //   592, held to 616)
  extra: 592,
  memories: 601,
  so: 614,        // "SO IT FEELS LONGER LATER.": the stack pushes a round DIAL that swings up (dialAt 616-640, overshoot, glow); "FEELS LONGER"
  it3: 619,       //   label (LONGER_SCR: SETTLED ON "longer" 639, held to 657); a soft gold edge glow (glowAt.gold 639-655); the bubble out 657-663;
  feels: 622,     //   in the real world BEAN turns to the lens, MIND BLOWN (mindBlownAt 640-672: round sparkle puffs round his head, eyes huge, a
  longer: 639,    //   round "o"; no hands at the head), PAL deadpan
  later: 652,
  // ---- shot 4 THE QUESTION + THE LOOP (HARD CUT 668; C4ask STILL 668-730 -> THE LOOP glide 730-752 -> C1hookTop STILL 752-762; "shade" ->
  //      "golden" 728-750) ----
  cut3: 668,
  has: 668,       // "HAS THIS HAPPENED TO YOU?": BEAN + PAL side by side looking into the LENS (lookCamAt 668-674), BEAN a SHEEPISH grin, PAL amused,
  this: 673,      //   THE BALL resting on the grass at PAL's feet (ballAt.where 3); THE COMMENT BUBBLE (BUBBLE_SCR, bubbleAt: pops in 670-677,
  happened: 678,  //   SETTLED ON "happened" 678, held to 728, out 728-733): "HAPPENED / TO YOU?" (stacked) + a DRAWN round clock + round ball icon
  to: 687,        //   (never an emoji font)
  you: 690,
  tell: 701,      // "TELL ME BELOW!": "TELL ME" + the round CHEVRON (TELL_SCR, arrowAt: SETTLED ON "Tell" 701 (from 695), bouncing DOWN from 703,
  me: 708,        //   held to 728, out 728-733)
  below: 712,
  loop: 726,      // THE LOOP: the cloud drifts off the sun 726-746, gold floods back ("shade" -> "golden" 728-750); the world SLOWS again (slowmoAt
                  //   from 738), the hook ball enters from screen-right (746 ->), BEAN's eyes go huge, the clock face swells in; the camera glides
                  //   730-752 back to C1hookTop = frame 0
  end: 762,
} as const;

export type Look = "golden" | "shade";
export type Place = "park";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 102, look: "golden", place: "park", light: "golden" },    // THE HOOK (the slow-mo close-up, the snap back to speed) + the reveal (SCARY!)
  { id: 2, a: 102, b: 259, look: "golden", place: "park", light: "golden" },  // THE TOSS (INCOMING!) + THE SLOW-MO (SLOW MO) + THE DUCK + THE BONK
  { id: 3, a: 259, b: 668, look: "golden", place: "park", light: "golden" },  // THE TURN (the cloud covers the sun: shade 262-280) + THE DROP TEST (the meme)
  { id: 4, a: 668, b: 762, look: "shade", place: "park", light: "golden" },   // HAPPENED TO YOU? + TELL ME + THE LOOP (golden 728-750)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "shade", 262, 280, "park"],   // "Now the weird part": the cloud covers the sun -> cool blue shade
  ["shade", "golden", 728, 750, "park"],   // THE LOOP: the cloud drifts off the sun, warm gold floods back = frame 0
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1 };
export const CUTS = [102, 259, 668];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Slowtime.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 31.88 frames) */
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
/** BEAN's (and PAL's) proportions in METRES (cast draws them EXACTLY), STANDING on the lawn (y = the grass under his feet). ONE ARM DESIGN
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

/** piecewise LINEAR keys [frame, value] (constant speed between keys; holds outside): for motion that must not stop at every key (the ball) */
export const lin = (f: number, K: number[][]): number => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) { const A = K[i], B = K[i + 1]; if (f < B[0]) return A[1] + ((B[1] - A[1]) * (f - A[0])) / (B[0] - A[0]); }
  return K[K.length - 1][1];
};
/** the integral of g over frames [a, b] (midpoint rule, step <= 0.5 frame): warped clocks (the ball's crawl, the slow-mo phases) */
export const integ = (g: (f: number) => number, a: number, b: number) => {
  if (b <= a) return 0;
  const n = Math.max(1, Math.ceil((b - a) * 2)), h = (b - a) / n;
  let s = 0;
  for (let i = 0; i < n; i++) s += g(a + (i + 0.5) * h);
  return s * h;
};

// ---------------- contract points (local to PARK) ----------------
export const GROUND_Y = 0;
/** THE MEADOW (local to PARK; every shot). The lens mostly looks toward -z (the low sun over the far skyline).
 *  THE LAWN: a soft green rolling lawn at LAWN_Y (FLAT within LAWN_FLAT_R of BEAN / PAL / every camera; gentle round swells further out),
 *  mowing-stripe tint bands, soft grass-tuft speckle; long warm shadows toward the lens (golden) / soft cool shade (shade).
 *  THE GRAVEL PATH: a pale warm gravel ribbon PATH_W wide along the curve PATH_PTS (x, z) behind the characters, soft edges, never a hard line.
 *  THE BUSHES: chunky ROUND bushes (BUSHES: [x, z, r]; a cluster of 3-5 round leafy balls each); BUSHES[0] = THE BUSH the ball bonks into
 *  (BUSH_HIT; it wobbles on the bonk: bushWobble(t)).
 *  THE FLOWER BEDS: round raised beds (FLOWER_BEDS: [x, z, r]) of round blossoms (no stems drawn as sticks: round dots on round leafy mounds).
 *  THE POND: a round pond (POND_C, POND_R) with a soft round stone rim + round lily pads (+ a few round pink lily flowers), sky reflection.
 *  THE TREES: big ROUND trees (TREES: [x, z, crown r, trunk r]): fat cloud-ball crowns, THICK short trunks, all far behind the characters.
 *  THE PICNIC BLANKET: a ROUND gingham blanket on the lawn (PICNIC_C, PICNIC_R) + a round wicker BASKET (BASKET_C; a round lid, no handle
 *  sticking up, no drinks, no bottles) (props).
 *  THE SKYLINE: soft rounded city buildings far away (SKYLINE_Z: pastel round-topped towers + domes, round windows, hazy; NO text, no logos).
 *  THE SUN DISC: low over the skyline (sunDiscPt), covered by THE CLOUD 274-726 (cloudAt). */
export const LAWN_Y = 0, LAWN_FLAT_R = 7;
export const PATH_W = 1.3;
export const PATH_PTS: [number, number][] = [[-30, -6.5], [-14, -4.2], [-6, -2.9], [0, -2.6], [6, -3.2], [12, -4.6], [30, -8]];
/** the round bushes [x, z, r]: [0] = THE BUSH the ball bonks into (just behind BEAN on the screen-left, inside C2slow) */
// (QA B3) THE BUSH moved in nearer BEAN (screen-left, a touch behind him) so it sits WHOLE in C2slow and the bonk lands on screen
export const BUSHES: [number, number, number][] = [[-0.9, 0.2, 0.4], [4.6, -1.6, 0.6], [-3.6, -2.0, 0.55], [1.7, -5.0, 0.7], [-6.6, -3.4, 0.62], [7.2, -0.6, 0.5], [-9.5, -1.2, 0.7]];
export const BUSH_HIT: V3 = [BUSHES[0][0], BUSHES[0][2] * 0.95, BUSHES[0][1]];
export const FLOWER_BEDS: [number, number, number][] = [[2.6, -2.9, 0.75], [-2.3, -4.6, 0.9], [5.6, -5.0, 0.8], [-5.4, -0.6, 0.6]];
export const POND_C: V3 = [-5.5, 0, -10], POND_R = 2.8;
export const TREES: [number, number, number, number][] = [[-9, -7, 2.2, 0.36], [7.5, -9, 2.6, 0.4], [12, -4.5, 2.0, 0.34], [-14, -13, 2.8, 0.42], [9, -20, 2.4, 0.38], [-9, -21, 2.2, 0.36]];
export const PICNIC_C: V3 = [-3.3, 0, -0.9], PICNIC_R = 0.85, BASKET_C: V3 = [-3.05, 0, -0.75];
export const SKYLINE_Z = -70;
/** THE SUN (WORLD bearing, deg; 270 = from -z): THE SUN DISC sits LOW over the skyline a little LEFT of centre (SUN_B / SUN_EL as seen from
 *  BEAN's head) on the far plane SUN_Z (sets paints it; lightfx its halo); the golden key comes from the same low sun (long warm shadows toward
 *  the lens); THE SHADE key = a soft cool sky key from high up (SHADE_*), no hard shadows. */
export const SUN_B = 266, SUN_EL = 9, SUN_Z = -400, SUN_R_DEG = 2.3;
export const SL_SUN_BEARING = SUN_B, SL_SUN_EL = SUN_EL;
export const SL_SHADE_BEARING = 240, SL_SHADE_EL = 55;
/** BEAN's spot (local; his BASE = the lawn point between his feet): every shot */
export const BEAN_SPOT: V3 = [0, GROUND_Y, 1.0];
/** PAL's spots (local; standing): THE TOSS (shots 1-2: screen-right of BEAN at the same depth, facing him: the toss runs along -x), beside BEAN
 *  (shots 3-4: screen-right, a clear gap, a touch behind: never behind his hips) */
export const PAL_TOSS: V3 = [2.6, GROUND_Y, 0.95];
export const PAL_NEAR: V3 = [1.0, GROUND_Y, 0.6];
/** (QA B1) PAL's spot in shot 2 (THE TOSS two-shot): screen-right of BEAN and NEARER the lens, so the low C2toss reads both big (depth
 *  instead of width) */
export const PAL_THROW: V3 = [1.7, GROUND_Y, 2.7];
/** head centre height above the base (standing) */
export const STAND_HEAD_DY = BEAN_HEAD_Y;
/** THE BALL (fx draws it: ONE big round soft red-and-white ball (two round red patches + a white band), BALL_R radius). The toss path: from
 *  PAL's hand at shoulder height (BALL_HAND) to just in front of BEAN's face (ballFacePt) in a soft arc (BALL_ARC), then (after THE DUCK) on
 *  over where his head was and down into THE BUSH (BUSH_HIT). The hook path: HOOK_BALL (approach from the screen-right front -> beside his
 *  screen-right cheek -> zipping past behind his ear). Its rest spot in shot 4: on the grass at PAL's feet (BALL_REST). */
export const BALL_R = 0.12;
export const BALL_HAND: V3 = [PAL_THROW[0] - 0.5, 1.0, PAL_THROW[2] + 0.04];
export const BALL_ARC = 0.12;
export const HOOK_BALL: V3[] = [[0.74, 1.37, 1.42], [0.37, 1.36, 1.18], [0.31, 1.35, 1.12], [0.1, 1.41, 0.74], [-0.8, 1.45, 0.42]];
export const BALL_REST: V3 = [1.25, 0.11, 1.05];
/** THE CLOCK FACE (fx; the slow-mo's signature: a big round cartoon clock face floating BEHIND BEAN's head (CLOCK_DZ behind his head, CLOCK_R
 *  radius, offset CLOCK_DX / CLOCK_DY from it), a cream face, a thick ink rim, 12 round dots (no numerals, no line ticks), two FAT
 *  round-ended wedge hands crawling) */
export const CLOCK_R = 0.42, CLOCK_DX = 0.12, CLOCK_DY = 0.18, CLOCK_DZ = -0.45;
/** THE CLOUD (sets: a big soft ROUND cumulus on the far plane in front of the sun; lightfx its silver rim glow): CLOUD_R = its radius as an
 *  angle (deg, seen from BEAN's head); cloudAt(t).dx = its centre's angular offset from the sun (deg; -CLOUD_IN = parked left of the sun) */
export const CLOUD_R = 7, CLOUD_IN = 15;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "SCARY!" (top, below the
 *  hook band), "INCOMING!" (top), "SLOW MO" (top), "NOBODY!" / "EXTRA MEMORIES" / "FEELS LONGER" (bottom: THE THOUGHT BUBBLE is up top),
 *  THE THOUGHT BUBBLE (THOUGHT_SCR: centre x, y, radius as a fraction of the frame WIDTH; above BEAN's head, its tail dots toward his head;
 *  "100 FT" + "7? 3? 9?" are drawn INSIDE it by ov_thought), THE COMMENT BUBBLE (BUBBLE_SCR: centre + text cap; two stacked lines), "TELL ME"
 *  + the chevron (TELL_SCR). All clear of faces (BEAN, PAL), the hook band 0-75 (.125-.36) and the watermark corner (x < .39, y .066-.125);
 *  max width .86. FIRST PASS: the cam pass re-checks each. */
export const SCARY_SCR: [number, number, number] = [0.5, 0.42, 0.085];
export const INCOMING_SCR: [number, number, number] = [0.5, 0.2, 0.08];
export const SLOWMO_SCR: [number, number, number] = [0.5, 0.2, 0.09];
export const NOBODY_SCR: [number, number, number] = [0.5, 0.82, 0.075];
export const MEMORIES_SCR: [number, number, number] = [0.5, 0.82, 0.065];
export const LONGER_SCR: [number, number, number] = [0.5, 0.82, 0.07];
export const THOUGHT_SCR: [number, number, number] = [0.5, 0.27, 0.24];
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.21, 0.065];
export const TELL_SCR: [number, number, number] = [0.5, 0.78, 0.065];

// ---------------- anchors (world) ----------------
const Pw = (x: number, y: number, z: number): V3 => at(PARK, x, y, z);
export type Sitter = "bean" | "pal";
export type Who = Sitter;
/** a character's card-plane ANCHOR in shot id (world): BEAN = BEAN_SPOT (every shot), PAL = PAL_TOSS (shots 1-2) / PAL_NEAR (shots 3-4) */
export const seatAt = (who: Sitter, id: number): V3 => { const p = who === "pal" ? (id >= 3 ? PAL_NEAR : id === 2 ? PAL_THROW : PAL_TOSS) : BEAN_SPOT; return Pw(p[0], p[1], p[2]); };
/** a character's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const headRestPt = (who: Who, id: number): V3 => { const s = seatAt(who, id); return [s[0], s[1] + STAND_HEAD_DY, s[2] + 0.04]; };
/** BEAN's head centre at rest (world, BEAN_SPOT) */
export const beanHeadPt = (): V3 => headRestPt("bean", 1);
/** the ball's target just in front of BEAN's face (world) */
export const ballFacePt = (): V3 => { const h = beanHeadPt(); return [h[0] + 0.36, h[1] + 0.0, h[2] + 0.3]; };
/** the clock face's centre behind BEAN's head (world) */
export const clockPt = (): V3 => { const h = beanHeadPt(); return [h[0] + CLOCK_DX, h[1] + CLOCK_DY, h[2] + CLOCK_DZ]; };
/** bush i's centre (world, the middle of its round cluster) / flower bed i / tree i's crown centre */
export const bushPt = (i: number): V3 => { const b = BUSHES[i]; return Pw(b[0], b[2] * 0.95, b[1]); };
export const bedPt = (i: number): V3 => { const b = FLOWER_BEDS[i]; return Pw(b[0], 0.12, b[1]); };
export const treePt = (i: number): V3 => { const t = TREES[i]; return Pw(t[0], 1.9 + t[2] * 0.9, t[1]); };
export const pondPt = (): V3 => Pw(...POND_C);
export const picnicPt = (): V3 => Pw(...PICNIC_C);
/** a point at angular offset (dB deg along the bearing, dEl deg up) from the sun direction, on the far plane z (world; from BEAN's head) */
const skyPt = (bd: number, el: number, z: number): V3 => {
  const h = beanHeadPt(), b = (bd * Math.PI) / 180, dz = PARK[2] + z - h[2], s = dz / Math.sin(b);
  return [h[0] + Math.cos(b) * s, h[1] + Math.abs(s) * Math.tan((el * Math.PI) / 180), PARK[2] + z];
};
/** THE SUN DISC (world): bearing SUN_B, elevation SUN_EL from BEAN's head, on the far plane SUN_Z (fixed: the sun never moves; THE CLOUD
 *  covers it) */
export const sunDiscPt = (_t = 0): V3 => skyPt(SUN_B, SUN_EL, SUN_Z);
/** THE CLOUD's centre (world, on the plane SUN_Z + 20, in front of the disc) at t (cloudAt(t).dx / dy) */
export const cloudPt = (t = 0): V3 => { const C = cloudAt(t); return skyPt(SUN_B - C.dx, SUN_EL + C.dy, SUN_Z + 20); };
/** who is IN a shot (drawn; the faces-guard of the overlays): BEAN + PAL everywhere (PAL is out of frame in C1hook) */
export const inShot = (_id: number): Who[] => ["bean", "pal"];

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in a slow-mo window (his eyes stay HUGE), never near 0 / 762). THE SNAP's blink
 *  (46) is the jolt back to speed. */
export const BLINKS = [46, 92, 132, 254, 292, 352, 402, 462, 526, 574, 616, 684, 716];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (slow deadpan blinks in the meme are part of the gag) */
export const PAL_BLINKS = [84, 126, 200, 286, 346, 424, 494, 560, 600, 690, 714];
export const palBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PAL_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };
/** the HOOK side of THE LOOP: shot 1, or shot 4's tail (f >= 730): true when the hook's loop-wrapped beats apply (w = wrapF(f)) */
export const hookSide = (f: number) => { const id = shotAt(f).id; return id === 1 || (id === 4 && f >= 730); };

/** THE SLOW-MO (everyone reads it): k (0..1 the world's slow factor: 1 = full slow motion), vig (0..1 the soft ROUND vignette: ov_fx),
 *  desat (0..1 the slight desaturation: world.ts eases TONE saturation down by 0.3 x desat), rate (the world's time rate: 1 - 0.88 k: idles,
 *  puffs and petals advance at this rate). Windows: THE HOOK (loop-wrapped: ramps in w -24..-14 = 738-748, full to THE SNAP 44, off 44-47) and
 *  shot 2 (ramps in 168-178 on "Everything", full to THE DUCK 229, off 229-231). */
export const slowmoAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  let k = 0;
  if (hookSide(f)) k = k1(wrapF(f), [[-24, 0], [-14, 1], [44, 1], [47, 0]]);
  else if (id === 2) k = k1(f, [[168, 0], [178, 1], [229, 1], [231, 0]]);
  return { k, vig: k, desat: k, rate: 1 - 0.88 * k };
};
/** the WARPED slow-mo phase (frames of "slow time" since the window opened: advances at slowmoAt.rate; 0 outside the windows): the floating
 *  hair, the hanging petals + leaves, the hovering sweat drop, the clock hands. Loop-safe (the hook window is loop-wrapped from w -30). */
export const slowPh = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  const rate = (g: number) => slowmoAt(g / FPS).rate;
  if (hookSide(f)) { const w = wrapF(f); return integ((g) => rate(g < 0 ? g + TOTAL : g), -30, w); }
  if (id === 2 && f >= 150) return integ(rate, 150, f);
  return 0;
};
/** THE TOSS (cast: PAL's ONE short bent arm, an OPEN four-lobe palm, the ball resting ON the palm at SHOULDER height; the other arm hangs):
 *  hold (0..1 the ball held up at shoulder height: the reveal 64-102 + shot 2 102-112), wind (0..1 a little dip back 104-110), release
 *  (envelope ON 112: the underhand flick forward + up), follow (0..1 the arm's follow-through 112-124, then back to rest by 134) */
export const tossAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (id === 1) return { hold: f >= 48 ? 1 : 0, wind: 0, release: 0, follow: 0 };
  if (id !== 2) return { hold: 0, wind: 0, release: 0, follow: 0 };
  return { hold: f < 112 ? 1 : 0, wind: k1(f, [[104, 0], [109, 1], [111, 1], [112, 0]]), release: wob(f, 112, 1, 4), follow: k1(f, [[112, 0], [116, 1], [124, 1], [134, 0]]) };
};
/** THE DUCK (cast: the WHOLE body card squashes DOWN about the feet (sq -0.35: wider + shorter), eyes squeezed shut, arms stay at the sides;
 *  NO kneel, NO knees bent forward, NO hands up): k (0..1 ducked: down 229-233, held to 243), up (0..1 the spring back up 243-251 with an
 *  overshoot: 1 = standing), sq (the squash amount for the card: -0.35 x k + the overshoot stretch) */
export const duckAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 2 || f < 229) return { k: 0, up: 1, sq: 0 };
  const k = k1(f, [[229, 0], [233, 1], [243, 1], [247, 0]]), up = f < 243 ? 0 : spring(f, 243, 0.55, 4);
  return { k, up, sq: -0.35 * k + (f >= 243 ? 0.06 * Math.sin((f - 243) * 0.55) * Math.exp(-(f - 243) / 4) : 0) };
};
/** BONK_F: the ball bonks softly into THE BUSH (fx: round leaf puffs; sets: bushWobble; ov_fx: the warm edge flash) */
export const BONK_F = 241;
/** piecewise-LINEAR keys (no stop at a key: a constant speed per segment) */
const plin = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (f <= K[i][0]) return K[i - 1][1] + ((K[i][1] - K[i - 1][1]) * (f - K[i - 1][0])) / (K[i][0] - K[i - 1][0]); return K[K.length - 1][1]; };
/** THE BALL (fx; ONE big round soft red-and-white ball): on (0..1 drawn), p (world centre), r (radius m), spin (rad: its roll, slowed in the
 *  slow-mo), u (0..1.6 the toss path parameter: 0 = in PAL's hand, 1 = in front of BEAN's face, 1.6 = in THE BUSH), slow (= slowmoAt.k),
 *  trail (0..1 the round MOTION PUFFS behind it: hanging + stretched apart in the slow-mo, never streaks), where (0 = held in PAL's palm, 1 =
 *  flying, 2 = in the bush, 3 = resting on the grass (shot 4)), bonk (envelope ON BONK_F). Speed: u' = 0.0125 x slowmoAt.rate per frame from
 *  the release 112 (u 0.70 by 168), the CRAWL 178-229 (~u 0.80 -> 0.89), THE DUCK 229: the slow-mo snaps off and the ball whips on over his
 *  ducked head (u' 0.07) into the bush ON 241. THE HOOK (loop-wrapped): along HOOK_BALL: enters from the screen-right edge w -16 (746), crawls
 *  past his cheek, ZIPS past behind his ear at THE SNAP 44-48 (gone 48). */
export const ballAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, sl = slowmoAt(t).k;
  const off = { on: 0, p: BALL_REST as V3, r: BALL_R, spin: 0, u: 0, slow: sl, trail: 0, where: 0, bonk: 0 };
  const H = BALL_HAND, Fc = ballFacePt(), Bh = Pw(...BUSH_HIT);
  const path = (u: number): V3 => {
    if (u <= 1) { const a = BALL_ARC * Math.sin(Math.PI * u); return [H[0] + (Fc[0] - H[0]) * u, H[1] + (Fc[1] - H[1]) * u + a, H[2] + (Fc[2] - H[2]) * u]; }
    const v = (u - 1) / 0.6, a = 0.3 * Math.sin(Math.PI * Math.min(1, v * 1.4));
    return [Fc[0] + (Bh[0] - Fc[0]) * v, Fc[1] + (Bh[1] - Fc[1]) * v + a, Fc[2] + (Bh[2] - Fc[2]) * v];
  };
  if (hookSide(f)) {
    const w = wrapF(f);
    if (w < -16 || w >= 48) return off;
    const rate = (g: number) => slowmoAt((g < 0 ? g + TOTAL : g) / FPS).rate;
    const u = w < 44 ? 0.12 + integ((g) => 0.03 * rate(g), -16, w) : 0;
    const uu = w < 44 ? Math.min(0.5, u) : 0.5 + 0.5 * ((w - 44) / 4);
    return { ...off, on: Math.min(1, (w + 16) / 2, (48 - w) / 1), p: along3(HOOK_BALL.map((q) => Pw(q[0], q[1], q[2])), uu), spin: 0.4 * integ((g) => rate(g), -16, Math.min(w, 44)) * 0.05, u: uu, trail: 1, where: 1 };
  }
  if (id === 2) {
    if (f < 112) return { ...off, on: 1, p: H, where: 0 };
    // (QA B1 / B2) a quick POP off the palm on 112, the rush at his face (u 0.80 by 150), braking into the slow-mo, then a visible CRAWL
    // (u 0.86 -> 0.98 = ~1 ball width over 168-229) to beside his cheek
    let u = plin(Math.min(f, 229), [[112, 0], [115, 0.1], [150, 0.8], [168, 0.86], [229, 0.98]]);
    if (f > 229) u += integ((g) => 0.07 * smooth((g - 229) / 2), 229, f);
    const bonk = wob(f, BONK_F, 1, 5);
    if (u >= 1.6 || f >= BONK_F) return { ...off, on: 1, p: Bh, u: 1.6, where: 2, bonk, spin: 0 };
    return { ...off, on: 1, p: path(u), u, spin: u * 9, trail: 1, where: 1, bonk };
  }
  // (cam pass) the resting ball rolls off WITH PAL on his exit (734-746), so it leaves the frame with him instead of vanishing
  if (id === 4 && f < 746) { const r = Pw(...BALL_REST), pa = palAt(t).p, n = Pw(...PAL_NEAR), dx = pa[0] - n[0]; return { ...off, on: 1, p: [r[0] + dx, r[1], r[2] + pa[2] - n[2]] as V3, spin: -dx / BALL_R, where: 3 }; }
  return off;
};
/** THE CLOCK FACE (fx; behind BEAN's head, clockPt): k (0..1: swells in with the slow-mo, a soft pop; out at THE SNAP / THE DUCK), turn (the
 *  big hand's angle in TURNS: crawling on slowPh; the small hand at turn / 12), tick (envelope: a slow "tick" nudge of the big hand on
 *  CLOCK_TICKS) */
export const CLOCK_TICKS = [-8, 6, 20, 34, 186, 200, 214, 226];
export const clockAt = (t: number) => {
  const f = t * FPS, s = slowmoAt(t).k, hk = hookSide(f), w = hk ? wrapF(f) : f;
  let tick = 0;
  for (const c of CLOCK_TICKS) if ((hk && c < 100) || (!hk && c > 100)) tick = Math.max(tick, wob(w, c, 1, 4));
  return { k: s, turn: 0.1 + slowPh(t) * 0.009, tick };
};
/** THE HANGING PETALS + LEAVES (fx: small round petals (pink / white) + round leaves drifting across the frame, almost FROZEN in the slow-mo,
 *  turning slowly): k (0..1 drawn: with the slow-mo, faded in a touch earlier), ph (= slowPh: their drift clock; drift speed x 1 frame of
 *  slow time) */
export const petalsAt = (t: number) => { const f = t * FPS, hk = hookSide(f); const k = hk ? k1(wrapF(f), [[-28, 0], [-16, 1], [44, 1], [50, 0]]) : shotAt(f).id === 2 ? k1(f, [[160, 0], [172, 1], [229, 1], [236, 0]]) : 0; return { k, ph: slowPh(t) }; };
/** THE SWEAT DROP (cast draws it on the head; ONE round light-blue drop HOVERING just off BEAN's screen-left temple in the slow-mo): k (0..1),
 *  u (0..1 its slow hover drift up + out: slowPh), fall (0..1 THE SNAP: it drops away fast 44-50 / 229-236) */
export const sweatAt = (t: number) => {
  const f = t * FPS, hk = hookSide(f), w = hk ? wrapF(f) : f;
  if (hk) return { k: k1(w, [[-20, 0], [-10, 1], [44, 1], [50, 0]]), u: clamp01(slowPh(t) / 70), fall: k1(w, [[44, 0], [50, 1]]) };
  if (shotAt(f).id === 2) return { k: k1(f, [[176, 0], [186, 1], [229, 1], [236, 0]]), u: clamp01(slowPh(t) / 70), fall: k1(f, [[229, 0], [236, 1]]) };
  return { k: 0, u: 0, fall: 0 };
};
/** PAL (cast): p (world: his base), face (-1 = toward BEAN (screen-left) .. 0 = the lens); he stands still in every shot (no walks) */
/** PAL_EXIT: (cam pass) after TELL ME exits PAL scoots off to the screen-right 734-746 (PAL_NEAR -> PAL_TOSS, his frame-0 spot: the loop
 *  seam 761 -> 0 matches exactly; his face crosses the frame edge in ~3 frames), quick chunky steps (walk) */
export const PAL_EXIT: [number, number] = [722, 729];
export const palAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (id === 4 && f >= PAL_EXIT[0]) {
    // (QA A1) an EASE-IN scoot while C4ask still holds (the loop glide only eases out of 730): he is fast by the time his face meets the edge
    // (crossing it in ~1-2 frames, ~726-727) and fully out before the loop glide starts (730)
    const x = clamp01((f - PAL_EXIT[0]) / (PAL_EXIT[1] - PAL_EXIT[0])), u = x * x * x, a = Pw(...PAL_NEAR), b = Pw(...PAL_TOSS);
    return { p: [a[0] + (b[0] - a[0]) * u, a[1], a[2] + (b[2] - a[2]) * u] as V3, walk: f < PAL_EXIT[1] ? 1 : 0, ph: cyc(f, 4), face: 0 };
  }
  return { p: seatAt("pal", id), walk: 0, ph: cyc(f, 2), face: id <= 2 ? -1 : 0 };
};
/** PAL's head centre (world, live) */
/** (QA) PAL's POP-IN in the reveal: he stays hidden (scale 0) while the pull-back glide would cut his face at the right edge, then pops up
 *  from his feet with a springy overshoot 61-67 (ball on palm, face already whole in frame); 1 everywhere else */
export const palPopAt = (t: number) => { const f = t * FPS; return shotAt(f).id === 1 ? k1(f, [[61, 0], [64, 1.12], [67, 1]]) : 1; };
export const palHeadPt = (t: number): V3 => { const p = palAt(t).p; return [p[0], p[1] + STAND_HEAD_DY, p[2] + 0.04]; };
/** THE CLOUD (sets: a big soft ROUND cumulus; lightfx: its SILVER RIM glow + the sun's halo dimming): k (0..1 how much of the sun disc it
 *  covers), dx (deg: its centre's offset from the sun, -CLOUD_IN = parked to the left .. 0 = right over the disc), dy (deg up), rim (0..1 the
 *  bright silver rim where the hidden sun lights its edge), op (sprite opacity: 0 outside 259-746). Drifts IN 259-268 (on "Now": already in frame at the cut, covering the disc by 266), stays, drifts OFF to the right 726-746 (THE LOOP) */
export const cloudAt = (t: number) => {
  const f = t * FPS;
  const dx = f < 259 ? -CLOUD_IN : f < 726 ? -12 * (1 - smooth((f - 259) / 9)) : CLOUD_IN * 1.2 * smooth((f - 726) / 20);
  const off = f >= 746 || f < 259 ? 1 : 0;
  const k = clamp01(1 - Math.abs(dx) / (CLOUD_R * 1.1));
  // op: the cloud sprite's opacity (sets): 0 outside 259-746 so the loop seam (761 -> 0) never shows it jump back to the left
  const op = off ? 0 : f < 726 ? 1 : 1 - smooth((f - 726) / 20);
  return { k: off ? 0 : k, dx: f >= 746 ? CLOUD_IN * 1.2 : dx, dy: 2.1, rim: off ? 0 : k, op };
};
/** DUSK (= THE SHADE amount: 0 golden .. 1 cool blue shade; = the LOOK_RAMPS 262-280 / 728-750): sets, lightfx + looks follow */
export const dusk = (t: number) => { const f = t * FPS; return f < 262 ? 0 : f < 728 ? k1(f, [[262, 0], [280, 1]]) : 1 - k1(f, [[728, 0], [750, 1]]); };
/** THE BUSH WOBBLE (sets: THE BUSH squashes + jiggles as the ball bonks in): 0..1 envelope x a loop-safe jiggle sign */
export const bushWobble = (t: number) => { const f = t * FPS; return shotAt(f).id === 2 ? wob(f, BONK_F, 1, 7) * Math.cos((f - BONK_F) * 0.9) : 0; };
/** THE THOUGHT BUBBLE (ov_thought, THOUGHT_SCR; shot 3): k (0..1: pops in 299-305, SETTLED from 305, held to 657, out 657-663), drop (0..1
 *  the DROP TEST scene: in 301-307, shrinks away 530-538), mem (0..1 THE BRAIN's memory scene: in 534-542) */
export const thoughtAt = (t: number) => {
  const f = t * FPS;
  if (f < 299 || f >= 664) return { k: 0, drop: 0, mem: 0 };
  return { k: f < 657 ? keys(f, [[299, 0], [303, 1.1], [305, 1]])[0] : exitK(f, 657, 663), drop: f < 530 ? k1(f, [[301, 0], [305, 1.1], [307, 1]]) : 1 - k1(f, [[530, 0], [538, 1]]), mem: k1(f, [[534, 0], [540, 1.1], [542, 1]]) };
};
/** THE TOWER + THE CUSHION (ov_thought; inside the bubble: a chunky rounded TOWER = a fat stack of round discs, a round top, a tiny round
 *  platform; a HUGE round soft bouncy CUSHION at its foot (NO net, NO ropes)): k (0..1 the tower pops 301-309), cushion (0..1 pops 303-311),
 *  boing (envelope ON each landing: LAND_F, LAND2_F: the cushion squashes + springs), sq (-1..1 the cushion's squash: negative = squashed) */
export const LAND_F = 350, LAND2_F = 420;
export const towerAt = (t: number) => {
  const f = t * FPS;
  if (f < 299 || f >= 664) return { k: 0, cushion: 0, boing: 0, sq: 0 };
  const b = Math.max(wob(f, LAND_F, 1, 6), 0.5 * wob(f, LAND2_F, 1, 5));
  return { k: k1(f, [[301, 0], [306, 1.1], [309, 1]]), cushion: k1(f, [[303, 0], [308, 1.1], [311, 1]]), boing: b, sq: -0.35 * wob(f, LAND_F, 1, 3) * Math.cos((f - LAND_F) * 0.7) - 0.2 * wob(f, LAND2_F, 1, 3) * Math.cos((f - LAND2_F) * 0.7) };
};
/** THE VOLUNTEER's FALL (ov_thought): h (0..1 height: 1 = standing on the platform top, 0 = sitting IN the cushion's dip... never seated: the
 *  cushion's surface), stand (0..1 standing on the platform 305-316: a nervous little bob), step (envelope ON 316: steps off), air (0..1
 *  airborne: the falling pose = short bent arms OUT at shoulder height, open palms splayed outward, legs together, cheeks puffed, round hair
 *  puffs streaming UP), land (envelope ON LAND_F / LAND2_F), look (0..1 the volunteer squints at the wrist inset 436-500). Path: falls straight
 *  down 316-350 (accelerating), BOING ON 350, bounces back up to h 0.55 (peak 385), lands again ON 420, a small hop, settles 440 (standing on
 *  the cushion) */
export const fallAt = (t: number) => {
  const f = t * FPS;
  if (f < 299 || f >= 664) return { h: 1, stand: 0, step: 0, air: 0, land: 0, look: 0 };
  let h = 1;
  if (f >= 316 && f < LAND_F) { const u = (f - 316) / (LAND_F - 316); h = 1 - u * u; }
  else if (f >= LAND_F && f < LAND2_F) { const u = (f - LAND_F) / (LAND2_F - LAND_F); h = 0.55 * 4 * u * (1 - u); }
  else if (f >= LAND2_F && f < 440) { const u = (f - LAND2_F) / 20; h = 0.1 * 4 * u * (1 - u); }
  else if (f >= 440) h = 0;
  const air = f >= 316 && f < 440 ? 1 : 0;
  return { h, stand: f < 316 ? 1 : 0, step: wob(f, 316, 1, 4), air, land: Math.max(wob(f, LAND_F, 1, 5), wob(f, LAND2_F, 1, 4)), look: k1(f, [[436, 0], [442, 1], [500, 1], [506, 0]]) };
};
/** THE WATCH (ov_thought; the volunteer's round wrist watch, shown BIG in a round MAGNIFIER INSET joined to the wrist by three round dots):
 *  k (0..1: pops 378-384, held to 500, out 500-506), flick (an integer that changes every 2 frames: the digit pair shown; ov_thought maps it to
 *  digits, never readable as a word), blur (0..1 the digits' round motion blur: 1 = a smear, flashes sharp only between swaps). The label "7?
 *  3? 9?" (labelsAt.digits) sits on / beside the inset. */
export const watchAt = (t: number) => {
  const f = t * FPS;
  if (f < 378 || f >= 506) return { k: 0, flick: 0, blur: 0 };
  return { k: f < 500 ? keys(f, [[378, 0], [382, 1.1], [384, 1]])[0] : exitK(f, 500, 506), flick: Math.floor(f / 2), blur: 0.6 + 0.4 * Math.abs(Math.sin(f * 1.7)) };
};
/** THE SCIENTISTS (ov_thought; 5 tiny beans in white lab coats with ROUND clipboards (a round board, no text), standing below the tower):
 *  k (0..1 pop 301-309), lean (0..1 they lean in toward the inset 470-502: "they could read it"), shrug (0..1 THE SHRUG 504-530: shoulders up,
 *  heads tilted, arms hanging at the sides, eyebrows up, flat mouths; NO raised hands) */
export const scientistsAt = (t: number) => {
  const f = t * FPS;
  if (f < 299 || f >= 540) return { k: 0, lean: 0, shrug: 0 };
  return { k: k1(f, [[301, 0], [306, 1.1], [309, 1]]), lean: k1(f, [[470, 0], [478, 1], [498, 1], [504, 0]]), shrug: k1(f, [[504, 0], [508, 1], [526, 1], [532, 0]]) };
};
/** THE BRAIN (ov_thought; the memory scene: a round cute pink-orange brain blob with folds in a tiny round cap, NO ARMS: it acts with its body):
 *  k (0..1 pops 534-542), no (-1..1 a body shake "nope" on "doesn't slow time" 548-570), cam (0..1 the floating round CAMERA pops beside it
 *  538-546: a round body, a big round lens, a round flash bulb; it bobs + aims at the brain's eye line), flash (envelope ON each
 *  PHOTO_CLICKS: a round white flash burst + the brain's squint), proud (0..1 beaming at its stack 604-640), wow (0..1 big sparkly eyes as the
 *  dial swings 624-656) */
export const PHOTO_CLICKS = [552, 562, 571, 579, 586, 592, 597, 602, 606, 610];
export const brainAt = (t: number) => {
  const f = t * FPS;
  if (f < 534 || f >= 664) return { k: 0, no: 0, cam: 0, flash: 0, proud: 0, wow: 0 };
  let flash = 0;
  for (const c of PHOTO_CLICKS) flash = Math.max(flash, wob(f, c, 1, 3));
  return { k: thoughtAt(t).mem, no: f >= 548 && f < 570 ? Math.sin(((f - 548) / 22) * Math.PI * 4) * Math.sin(((f - 548) / 22) * Math.PI) : 0, cam: k1(f, [[538, 0], [544, 1.1], [546, 1]]), flash, proud: k1(f, [[604, 0], [610, 1], [636, 1], [642, 0]]), wow: k1(f, [[624, 0], [630, 1], [652, 1], [658, 0]]) };
};
/** THE PHOTO STACK (ov_thought): n (photo cards settled on the stack: the count of PHOTO_CLICKS whose card has landed), fly (0..1 the newest
 *  card's flight from the camera onto the stack top: 6 frames after its click; -1 = none flying), wob (-1..1 the tall stack's wobble: grows
 *  with n, loop-free), k (= thoughtAt.mem). Round-cornered white photo cards, each a tiny drawn scene (a round ball, a round face, a round
 *  sun: no text). */
export const photosAt = (t: number) => {
  const f = t * FPS;
  if (f < 534 || f >= 664) return { n: 0, fly: -1, wob: 0, k: 0 };
  let n = 0, fly = -1;
  for (const c of PHOTO_CLICKS) { if (f >= c + 6) n++; else if (f >= c) fly = (f - c) / 6; }
  return { n, fly, wob: Math.min(1, n / 10) * Math.sin(f * 0.35) * (0.6 + 0.4 * Math.sin(f * 0.11)), k: thoughtAt(t).mem };
};
/** THE DIAL (ov_thought; a round dial beside the stack: a round face with a soft green -> gold -> pink arc, ONE fat round-ended wedge pointer
 *  (never a thin stick), a round hub): k (0..1 pops 612-618), a (0..1 the pointer's swing: 0 "short" -> 1 "LONG": pushed up by the stack
 *  622-640 with an overshoot, settled ON "longer" 639), glow (0..1 the dial glows gold 636-656) */
export const dialAt = (t: number) => {
  const f = t * FPS;
  if (f < 610 || f >= 664) return { k: 0, a: 0, glow: 0 };
  return { k: k1(f, [[612, 0], [616, 1.1], [618, 1]]), a: f < 622 ? 0 : keys(f, [[622, 0], [634, 1.08], [638, 1]])[0], glow: k1(f, [[636, 0], [640, 1], [650, 1], [656, 0]]) };
};
/** THE EDGE GLOW (ov_fx; never darkens): flash (0..1 a soft warm-white glow flooding in from the frame edges ON THE BONK 241-252), gold (0..1
 *  a soft gold edge glow as the twist lands 639-655). (The slow-mo VIGNETTE = slowmoAt.vig, also ov_fx.) */
export const glowAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return { flash: id === 2 ? k1(f, [[241, 0], [243, 1], [245, 1], [252, 0]]) : 0, gold: id === 3 ? k1(f, [[639, 0], [642, 1], [648, 1], [655, 0]]) : 0 };
};
/** BEAN LOOKS AT HIS OWN WRIST (cast; shot 3 416-448: ONE short bent arm (his screen-LEFT arm), the forearm turned in at CHEST-SIDE height, the
 *  hand a smooth closed paddle turned away; his head tilts down + his eyes look at it; NEVER at the centre of the chest, never a raised fist):
 *  k (0..1) */
export const wristLookAt = (t: number) => { const f = t * FPS; return { k: shotAt(f).id === 3 ? k1(f, [[414, 0], [420, 1], [442, 1], [450, 0]]) : 0 }; };
/** MIND BLOWN (cast + fx; shot 3 640-672): k (0..1 BEAN turned to the lens, eyes HUGE, a small round "o", brows way up), sparkle (0..1 round
 *  SPARKLE PUFFS popping round his head (fx: round puffs + round twinkles, never over his face, never lines), u (0..1 their burst phase) */
export const mindBlownAt = (t: number) => {
  const f = t * FPS;
  if (shotAt(f).id !== 3 || f < 638) return { k: 0, sparkle: 0, u: 0 };
  return { k: k1(f, [[638, 0], [644, 1]]), sparkle: k1(f, [[642, 0], [646, 1], [662, 1], [668, 0.6]]), u: clamp01((f - 642) / 26) };
};
/** LOOK INTO THE LENS (cast): MIND BLOWN 640-668 + THE QUESTION 668-674 -> held to 728, then back to the hook's screen-right look (at the
 *  ball) by 746 */
export const lookCamAt = (t: number) => { const f = t * FPS, id = shotAt(f).id; return id === 3 ? k1(f, [[638, 0], [644, 1]]) : id === 4 ? k1(f, [[668, 1], [728, 1], [746, 0]]) : 0; };
/** THE COMMENT BUBBLE (ov_bubble BUBBLE_SCR; shot 4): 0..1: pops in 670-677, SETTLED ON "happened" 678, held to 728, out 728-733. "HAPPENED /
 *  TO YOU?" (stacked) + a DRAWN round clock + round ball icon (never an emoji font) */
export const bubbleAt = (t: number) => { const f = t * FPS; return f >= 668 ? labelFrom(f, 670, WF.happened, 728) : 0; };
/** THE CHEVRON (ov_bubble TELL_SCR; shot 4): k (0..1: SETTLED ON "Tell" 701 (from 695), held to 728, out 728-733), bob (0..1 a bouncing DOWN
 *  hop from 703: |sin| at ~2.2 Hz; 0 ON 701 so the key word reads settled) */
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= 668 ? labelFrom(f, 695, WF.tell, 728) : 0, bob: f > 703 && f < 733 ? Math.abs(Math.sin(((f - 703) / 13.6) * Math.PI)) : 0 }; };
/** BEAN's face moods per line (cast; one feeling per line): wide (0..1 eyes HUGE: the hook (loop-wrapped), the incoming ball, the slow-mo),
 *  look (-1..1 where his eyes point: +1 = screen-right (the ball / PAL)), float (0..1 his hair spikes FLOAT up in the slow-mo: drifting on
 *  slowPh; flop down at THE SNAP), o (0..1 a small round "o" mouth, dark fill only), jolt (envelope: THE SNAP back to speed 44 / THE DUCK's
 *  pop-up: a head jolt), shut (0..1 THE DUCK: eyes squeezed shut, a wobbly flat mouth), relief (0..1 the phew grin 247-259), scared (0..1 the
 *  reveal's shaken look 50-102), curious (0..1 shot 3: looking up toward the bubble), wrist (= wristLookAt.k: looking down at his own wrist),
 *  blown (= mindBlownAt.k), sheepish (0..1 the sheepish grin into the lens 672-740), lookCam (= lookCamAt) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, w = wrapF(f), hk = hookSide(f), S = slowmoAt(t).k, D = duckAt(t);
  return {
    wide: hk ? Math.max(S, k1(w, [[44, 1], [60, 0.7]]) * (w >= 44 && w < 102 ? 1 : 0)) : id === 2 ? Math.max(S, k1(f, [[114, 0], [118, 1], [229, 1], [230, 0]])) : 0,
    look: hk ? k1(w, [[-20, 0.4], [-10, 0.9], [44, 0.9], [50, 0.2]]) : id === 2 ? k1(f, [[102, 0.6], [229, 0.8], [235, 0]]) : 0,
    float: S,
    o: hk ? k1(w, [[-14, 0], [-8, 1], [44, 1], [50, 0]]) : id === 2 ? k1(f, [[116, 0], [120, 0.6], [176, 1], [229, 1], [230, 0]]) : 0,
    jolt: hk ? wob(w, 44, 1, 4) : id === 2 ? wob(f, 243, 1, 4) : 0,
    shut: D.k,
    relief: id === 2 ? k1(f, [[245, 0], [251, 1]]) : 0,
    scared: id === 1 ? k1(f, [[50, 0], [60, 1]]) : 0,
    curious: id === 3 ? Math.min(k1(f, [[299, 0], [306, 1], [632, 1], [640, 0]]), 1 - wristLookAt(t).k) : 0,
    wrist: wristLookAt(t).k,
    blown: mindBlownAt(t).k,
    sheepish: id === 4 ? k1(f, [[670, 0], [677, 1], [728, 1], [740, 0]]) : 0,
    lookCam: lookCamAt(t),
    // (QA B5) the meme's reactions: a wince on THE BOING (350), a big "huh?" face on NOBODY (508)
    wince: id === 3 ? k1(f, [[347, 0], [350, 1], [358, 1], [365, 0]]) : 0,
    huh: id === 3 ? k1(f, [[503, 0], [508, 1], [528, 1], [536, 0]]) : 0,
  };
};
/** PAL's face moods (cast): grin (the happy "catch!" grin: the reveal + the toss), oops (0..1 a sheepish "oops" grin after the bonk 241-259),
 *  deadpan (0..1 shot 3 300-668: half-lidded, a flat mouth, beside BEAN), amused (0..1 a small amused smile in the ask 672-728), lookAt (-1..1
 *  eyes toward BEAN = -1, the lens = 0) */
export const palMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, D = id === 3 ? k1(f, [[296, 0], [304, 1]]) : 0;
  const up = id === 3 ? k1(f, [[300, 0], [308, 1], [496, 1], [503, 0]]) : 0, wince = id === 3 ? k1(f, [[347, 0], [350, 1], [358, 1], [365, 0]]) : 0, huh = id === 3 ? k1(f, [[503, 0], [508, 1], [528, 1], [536, 0]]) : 0;
  // (QA B5) PAL watches the bubble (up 300-503), winces on THE BOING, a big "huh?" on NOBODY, deadpan only after it
  return { up, wince, huh, grin: id <= 2 ? 1 - k1(f, [[241, 0], [245, 1]]) * (id === 2 ? 1 : 0) : 0, oops: id === 2 ? k1(f, [[243, 0], [248, 1]]) : 0, deadpan: D * (1 - up) * (1 - huh), amused: id === 4 ? k1(f, [[672, 0], [680, 1], [728, 1], [740, 0]]) : 0, lookAt: id <= 2 ? -1 : id === 3 ? -0.8 : 0 };
};
/** THE OVERLAY LABELS (global frame): scary ("SCARY!" SCARY_SCR: from 64 (C1reveal lands), ON "scary" 69, held to 96), incoming ("INCOMING!"
 *  INCOMING_SCR: ON "flies" 116, held to 148), slowmo ("SLOW MO" SLOWMO_SCR: from 172 (C2slow lands 170), ON "slow" 195, held to 226), ft
 *  ("100 FT": INSIDE THE BUBBLE on the tower (ov_thought): from 330, ON "hundred-foot" 340, held to 372), digits ("7? 3? 9?": INSIDE THE BUBBLE
 *  on the watch inset (ov_thought): from 384, ON "flashing" 392, held to 432), nobody ("NOBODY!" NOBODY_SCR: ON "Nobody" 508, held to 532),
 *  memories ("EXTRA MEMORIES" MEMORIES_SCR: ON "extra" 592, held to 616), longer ("FEELS LONGER" LONGER_SCR: ON "longer" 639, held to 656).
 *  (THE EDGE GLOW + THE VIGNETTE = glowAt / slowmoAt, THE THOUGHT BUBBLE = thoughtAt / towerAt / fallAt / watchAt / scientistsAt / brainAt /
 *  photosAt / dialAt, THE COMMENT BUBBLE = bubbleAt, THE CHEVRON = arrowAt.) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return {
    scary: f >= 48 && f < 102 ? labelFrom(f, 64, WF.scary, 96) : 0,
    incoming: f >= 102 && f < 259 ? labelFrom(f, 108, WF.flies, 148) : 0,
    slowmo: f >= 102 && f < 259 ? labelFrom(f, 172, WF.slow2, 226) : 0,
    ft: f >= 259 && f < 668 ? labelFrom(f, 330, WF.hundredfoot, 372) : 0,
    digits: f >= 259 && f < 668 ? labelFrom(f, 384, WF.flashing, 432) : 0,
    nobody: f >= 259 && f < 668 ? labelAt(f, WF.nobody, 532) : 0,
    memories: f >= 259 && f < 668 ? labelAt(f, WF.extra, 616) : 0,
    longer: f >= 259 && f < 668 ? labelAt(f, WF.longer, 656) : 0,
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
/** "Slowtime"'s things. BEAN: a mint-green light LONG-SLEEVED tee (shirt / shirtDk, white cuffs cuff, collar), navy knee shorts (shorts /
 *  shortsDk), round red sneakers (shoe / shoeDk / sole); PAL: a lilac long-sleeved shirt (palShirt / palShirtDk), short curly ginger hair
 *  (palHair / palHairDk), grey knee shorts (palShorts), round blue shoes (palShoe), the "o" mouth (oMouth); THE BALL (ballRed / ballRedDk /
 *  ballWhite / ballHi); FX: motion puffs (puff / puffDk / puffHi), the clock face (clockFace / clockRim / clockHand / clockDot), petals
 *  (petalA / petalB / leaf / leafDk), sweat, leaf puffs (leafPuff), sparkles (sparkle), whoosh puffs (whoosh). THE MEME: the volunteer
 *  (helmet / helmetDk / suit / suitDk), the tower discs (towerA / towerB / towerDk), the platform, the cushion (cushion / cushionDk /
 *  cushionHi), the watch (watch / watchFace / watchDigit / inset), the scientists (coat / coatDk / clip / clipDk), THE BRAIN (brain / brainDk /
 *  brainHi, cap / capDk), the camera (camBody / camDk / camLens / camFlash), photo cards (photo / photoRim / photoSky), the dial (dialFace /
 *  dialA / dialB / dialC / pointer), the thought bubble (thought / thoughtRim), the edge glows (glowGold / glowWarm), the vignette (vig). THE
 *  PARK: lawn (lawn / lawnDk / lawnHi), gravel (gravel / gravelDk), bushes (bush / bushDk / bushHi), flowers (flA..flD), pond (pond / pondDk /
 *  pondHi / lily / lilyFlower / stone), trees (trunk / trunkDk / crown / crownDk / crownHi), blanket (blanketA / blanketB), basket (basket /
 *  basketDk), skyline (bldA..bldD / bldWin), the cloud (cloudSky / cloudShade / cloudRim), the sky ends (endSky / endSkyShade / haze).
 *  OVERLAYS: labels (labelBg / labelInk / labelRim), per-label tags (scaryTag / incomingTag / slowTag / ftTag / digitsTag / nobodyTag / memTag
 *  / longerTag + their inks), THE COMMENT BUBBLE (bubbleBg / bubbleInk / bubbleRim, the icon clockIcon + ballIcon), THE CHEVRON (chevron /
 *  chevronInk). */
export const SL_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#ff4a4a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a", poof: "#fffaf2",
  // BEAN + PAL
  shirt: "#7ee0b0", shirtDk: "#3fae80", cuff: "#ffffff", collar: "#b8f4d8", collarDk: "#3fae80", shorts: "#34407a", shortsDk: "#222a58", sock: "#fff4e4",
  shoe: "#ff4a4a", shoeDk: "#b82a2a", sole: "#ffffff",
  palShirt: "#b89aff", palShirtDk: "#7a5ad0", palHair: "#e07a2a", palHairDk: "#a8501a", palShorts: "#8a92a4", palShoe: "#3a7ad8", oMouth: "#4a1a2a",
  eyeWhite: "#ffffff", eyeInk: "#241726", pupil: "#2a1a20", shine: "#ffffff",
  // THE BALL + FX
  ballRed: "#ff3a3a", ballRedDk: "#c01a2a", ballWhite: "#fffaf2", ballHi: "#ffffff",
  puff: "#ffffff", puffDk: "#d8dcec", puffHi: "#ffffff", whoosh: "#f4f0ff", sparkle: "#fff6c8", leafPuff: "#7ad85a",
  clockFace: "#fff8e8", clockRim: "#241726", clockHand: "#2a1c3a", clockDot: "#ff7a5a",
  petalA: "#ffb0c8", petalB: "#ffffff", leaf: "#8ad85a", leafDk: "#4a9a3a",
  // THE MEME
  helmet: "#ff8a2a", helmetDk: "#c85a1a", suit: "#3ac8b8", suitDk: "#1a8a88", towerA: "#ff7a6a", towerB: "#ffd23a", towerDk: "#c84a4a", platform: "#8a9ab0",
  cushion: "#5ab8ff", cushionDk: "#2a7ad0", cushionHi: "#c8ecff", watch: "#3a4a6a", watchFace: "#c8ffd8", watchDigit: "#1a3a2a", inset: "#ffffff",
  coat: "#ffffff", coatDk: "#c8d0e0", clip: "#d8a066", clipDk: "#a8703e",
  brain: "#ffa890", brainDk: "#e0707a", brainHi: "#ffd8c8", cap: "#ff7a3a", capDk: "#c8501a",
  camBody: "#4a5a7a", camDk: "#2a3450", camLens: "#9ad8ff", camFlash: "#fff8c8", photo: "#ffffff", photoRim: "#241726", photoSky: "#bfe4ff",
  dialFace: "#fff8e8", dialA: "#7ad85a", dialB: "#ffd23a", dialC: "#ff6a8a", pointer: "#2a1c3a",
  thought: "#ffffff", thoughtRim: "#241726", glowGold: "#ffcf5a", glowWarm: "#fff4e0", vig: "#1a2a4a",
  // THE PARK
  lawn: "#7cc85a", lawnDk: "#4f9a40", lawnHi: "#b0e070", gravel: "#e8d8b8", gravelDk: "#c8b08a", bush: "#5ab850", bushDk: "#2f7a3a", bushHi: "#9ee070",
  flA: "#ff6a8a", flB: "#ffd23a", flC: "#ffffff", flD: "#b89aff", pond: "#5ac8e8", pondDk: "#2a88b8", pondHi: "#c8f0ff", lily: "#5ab850", lilyFlower: "#ffb0c8", stone: "#c8c0b8",
  trunk: "#8a5a3a", trunkDk: "#5a3a24", crown: "#4fae4a", crownDk: "#2a7a3a", crownHi: "#90d86a", blanketA: "#ff5a6a", blanketB: "#ffffff", basket: "#d8a066", basketDk: "#a8703e",
  bldA: "#ffd8c8", bldB: "#c8d8ff", bldC: "#ffe8b0", bldD: "#e0c8f0", bldWin: "#fff8e0",
  cloudSky: "#fff4ec", cloudRim: "#ffffff", endSky: "#ffc890", endSkyShade: "#a8c0f0", haze: "#ffd8a8",
  // OVERLAYS
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", scaryTag: "#ff4a5a", scaryInk: "#ffffff", incomingTag: "#ff8a2a", incomingInk: "#ffffff",
  slowTag: "#5ab8ff", slowInk: "#ffffff", ftTag: "#ffd23a", ftInk: "#2a1c3a", digitsTag: "#3a4a6a", digitsInk: "#c8ffd8", nobodyTag: "#b89aff", nobodyInk: "#ffffff",
  memTag: "#3ac8b8", memInk: "#ffffff", longerTag: "#ff6a8a", longerInk: "#ffffff",
  bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", clockIcon: "#fff8e8", ballIcon: "#ff3a3a", chevron: "#ffd23a", chevronInk: "#241726",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = SL_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move lands before its key word. "Ever felt time slow down" 0-45 (C1hookTop -> C1hook SLOWLY pushing in 0-44 = THE MOTION FROM
// FRAME 0, in slow motion) | THE SNAP 44 + the pull-back glide 46-64 | "something scary happens" 59-95 (C1reveal STILL 64-102) || "a ball flies
// straight at your face" 102-165 (C2toss STILL 102-150) | (glide 150-170) "everything goes slow motion" 173-226 + THE DUCK 229 + THE BONK 241
// (C2slow STILL 170-259) || "Now the weird part" 259-287 (C3turn STILL 259-288: THE SUN + THE CLOUD covering it + BEAN + PAL in frame) |
// (glide 288-300) "scientists ... hundred-foot tower ... number flashing on their wrist ... they could read it ... nobody could ... saves extra
// memories" 293-613 (C3meme STILL 300-560) | (slow push-in 560-620) "feels longer later" 622-652 + MIND BLOWN (C3memeIn STILL 620-668) ||
// "happened to you" 678-698, "tell me below" 701-726 (C4ask STILL 668-730) | THE LOOP glide 730-752 -> C1hookTop STILL 752-762 -> frame 0 (the
// push-in starts). (the watermark corner = plain sky / lawn / skyline haze, never the sun, a label or a face)
const Pc = (x: number, y: number, z: number): V3 => at(PARK, x, y, z);
const BZ = BEAN_SPOT[2];
// C1hook (0-44, 752-762): frame 0 + THE LOOP's landing: TIGHT on BEAN's face (eyes huge, hair floating, the sweat drop), room on the
// screen-right for THE BALL crawling in + the clock face behind; the face below HOOK_CLEAR_Y; the camera PUSHES IN slowly 0-44
// (cam pass) the view is turned 6 deg to the screen-right about BEAN's head (pos orbited round the look point) so THE SUN DISC sits at the
// left edge (x ~.11, y ~.31: clear of every hook line, never in the watermark corner) and the hook text reads on calm sky
const HK_A = (6 * Math.PI) / 180;
const C1hookTop = (f: number) => K(f, Pc(0.14 - 2.35 * Math.sin(HK_A), 1.4, BZ + 2.35 * Math.cos(HK_A)), Pc(0.14, 1.4, BZ), 44);
const C1hook = (f: number) => K(f, Pc(0.14 - 2.05 * Math.sin(HK_A), 1.4, BZ + 2.05 * Math.cos(HK_A)), Pc(0.14, 1.4, BZ), 44);
// C1reveal (64-102): the pull-back: BEAN (shaken, wide-eyed) in the golden park + PAL on the screen-right holding the ball at shoulder height,
// the bushes, the path, the trees + the low sun behind; "SCARY!" below the hook band
// (cam pass) turned 4 deg screen-right (pos shifted left) so THE SUN DISC stays at the left edge (x ~.19) under the hook (to 75) and the glide
// 46-64 keeps it there too (both ends sun-left): never behind "SLOW" / "REALLY"
const C1reveal = (f: number) => K(f, Pc(0.77, 1.45, 8.4), Pc(1.3, 1.2, 0.8), 44);
// (cam pass) the pull-back's middle (54): BEAN's head whole on the screen-left, the sun still left of the hook lines
const C1mid = (f: number) => K(f, Pc(0.3, 1.43, 5.4), Pc(0.61, 1.35, 0.9), 44);
// C2toss (102-150): THE TOSS two-shot: PAL (screen-right) + BEAN (screen-left) whole, the ball's arc between them; "INCOMING!" top
// (QA B1) a LOW, closer setup (clearly not C1reveal): PAL near the lens screen-right, BEAN deeper screen-left, both whole, the sun left
const C2toss = (f: number) => K(f, Pc(0.2, 0.95, 8.0), Pc(0.95, 1.1, 1.5), 47);
// C2slow (170-259): THE SLOW-MO: BEAN mid-shot (head to knees: room for THE DUCK's squash), the ball closing from screen-right, THE BUSH behind
// him on the screen-left (the bonk 241), the clock face behind his head; "SLOW MO" top
// (QA B2-B4) turned a touch screen-right + level: BEAN centre-right, the ball crawling in on the right, THE BUSH whole on the left, the sun
// disc upper-left under "SLOW MO", the clock ring up-left round his head
const C2slow = (f: number) => K(f, Pc(-0.5, 1.2, 4.7), Pc(-0.17, 1.17, 0.91), 50);
// C3turn (259-288): THE TURN's frame (low angle): BEAN + PAL (beside him) + THE SUN DISC over the skyline + THE CLOUD drifting over it (the
// cause in frame at 259)
// (cam pass) head-height camera looking along the sun's bearing: the sun + THE CLOUD sit in the open sky gap above both heads (y ~.16-.43),
// clear of every tree crown (TREES[4] / [5] moved out of the sun's line) and of PAL's head; full bodies below
const C3turn = (f: number) => K(f, Pc(0.8, 1.7, 6.0), Pc(0.1, 1.42, -4.0), 50);
// C3meme (300-620): THE DROP TEST: BEAN + PAL (head to knees) low in frame + the room ABOVE them for THE THOUGHT BUBBLE; labels at the bottom
// (cam pass) a LEVEL camera at 1.62 m: heads at ~.56 of the frame height, feet ~.8 -> the whole sky band above (~.13-.42) is free for a BIG
// thought bubble (>= .75 W); C3memeIn pushes in on BEAN (heads LOWER + bigger: the mind-blown sparkles read) without raising any face
const C3meme = (f: number) => K(f, Pc(0.5, 1.62, 6.6), Pc(0.5, 1.62, 0.6), 50);
const C3memeIn = (f: number) => K(f, Pc(0.4, 1.75, 5.0), Pc(0.4, 1.75, 0.0), 50);
// C4ask (668-730): BEAN + PAL (both faces whole, mid-frame) looking into the lens, THE COMMENT BUBBLE above the faces, "TELL ME" below them,
// the ball on the grass at PAL's feet
const C4ask = (f: number) => K(f, Pc(0.5, 1.32, 5.2), Pc(0.5, 1.3, 0.6), 44);
export const CAMS: Record<number, CK[]> = {
  1: [C1hookTop(0), C1hook(44), C1hook(46), C1mid(54), C1reveal(64), C1reveal(102)],
  2: [C2toss(102), C2toss(150), C2slow(170), C2slow(259)],
  3: [C3turn(259), C3turn(288), C3meme(300), C3meme(560), C3memeIn(620), C3memeIn(668)],
  4: [C4ask(668), C4ask(730), C1hookTop(752), C1hookTop(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (THE BONK 241, the cushion BOING 350, NOBODY 508). Never at the loop. */
const KICKS: [number, number][] = [[241, 0.004], [350, 0.0003], [508, 0.0003]];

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
// mild lens blur only (backgrounds stay readable; the far trees + skyline soften): [frame, cInf], linearly blended between keys (no pops);
// equal at THE LOOP's ends (762 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.04], [101, 0.04], [102, 0.025], [150, 0.025], [170, 0.035], [258, 0.035], [259, 0.025], [288, 0.025], [300, 0.03], [667, 0.03], [668, 0.035], [730, 0.035], [752, 0.04], [TOTAL, 0.04]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
