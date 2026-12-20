// "Step" (YOUR BRAIN INVENTED A STEP: the "missing step" jolt: you step on a stair that isn't there; your foot slams down into nothing, your
// whole body lurches, your heart jumps. THE TWIST: your brain had ALREADY BUILT that step: it predicted the floor before your foot got there,
// and it was wrong: you were walking on a GUESS (predictive motor control / cerebellar forward models: Wolpert, Miall & Kawato 1998, "Internal
// models in the cerebellum", Trends in Cognitive Sciences; Wolpert & Flanagan 2001, "Motor prediction", Current Biology). Ends with a direct
// question: "Has this ever happened to you? Tell me below."): Bean Stories short, timed to ~/step-short/voice/words.json (66 words, the last
// word "below." ends 20.39 s = frame 612; voice.wav 20.58 s; the 0.8 s pause is already in the voice before "Now the weird part" ("jumps."
// ends 243 -> "Now" 286)).
// TOTAL 648 frames (21.6 s) = the voice + a ~1.2 s loop tail (the comment bubble pops away, the lanterns switch off, the sun climbs back over
// the ridge, golden light floods back, BEAN scoots back to the top of the stairs and lifts his foot for "the next step", the camera rises
// back to the hook framing = frame 0). The mix is exactly MIX_SAMPLES = 1036800 samples at 48 kHz.
//
// THE NEW FORMAT (the third short after "Eyetwitch" + "Lemon"; it must NOT look like the Eyetwitch cafe or the Lemon market): a NEW place (a
// hillside town's outdoor stone STAIRWAY at golden hour: wide shallow stone steps with flower pots, a house wall with wall-mounted lanterns
// (not yet lit) on one side, a LOW parapet wall on the other, the SEA + a hill RIDGE far below/behind, THE LOW SUN DISC just above the ridge,
// long shadows, blue shade, haze), a PUNCHY first 3 s (motion from frame 0: BEAN's front shoe ALREADY dropping into empty air past where the
// next step should be, his eyes snapping WIDE, the camera dipping with him), NO FOLLOW SIGN, a COMMENT-BUBBLE ending ("HAPPENED / TO YOU?" + a
// DRAWN round shoe-print icon, "TELL ME" + a bouncing round chevron). Maximum relatability: the viewer must FEEL that jolt.
//
// ===================== THE CHANNEL STANDARD ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Step.tsx): "YOUR BRAIN / INVENTED / A STEP" ("A STEP" yellow). FULLY VISIBLE ON
//   FRAME 0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> ~HOOK_BOTTOM), out by HOOK_OUT 75; A STEP punches
//   ON "stair" 27 (HOOK_PULSE, pulseBounce). In C1hook every face, the shoe + THE SUN DISC sit BELOW HOOK_CLEAR_Y. Captions OFF 0-60 (CAP_OFF).
// 2 SHORT: 21.6 s, 5 shots, 4 HARD cuts (112 "Your foot" (THE SHOE close-up), 174 "Your whole body" (THE LURCH), 323 "Your brain" (THE PEAK:
//   THE GHOST STEP), 540 "Has this ever" (THE QUESTION)), every gag on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You just stepped on a stair that isn't there."), the feeling ("That jolt in the dark? Your foot slams down
//   into nothing. Your whole body lurches. Your heart jumps."), ONE twist ("Now the weird part. Your brain had already built that step. It
//   predicted the floor before your foot got there... and it was wrong. You were walking on a guess."), the question ("Has this ever happened
//   to you? Tell me below.").
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("isn't there" 40-47, "jolt" 76, "slams down into nothing" 128-156,
//   "whole body lurches" 180-195, "heart jumps" 222-230, "brain had already built that step" 330-363, "predicted the floor" 388-402, "it was
//   wrong" 468-475, "walking on a guess" 504-518, "has this ever happened" 541-573, "tell me below" 590-599). Glides >= 16 frames, eased,
//   never a whip, never through a prop / character. THE LOOP: 648 flows into 0 (the camera rises back to C1hook, no cut).
// 3 LIGHT golden hour on THE STAIRWAY: "golden" (a LOW warm SUN DISC just above the hill RIDGE over the sea, down the stairs BEHIND BEAN, long
//   warm shadows up the steps toward the lens, cool BLUE shade on the house-wall side, warm haze) -> "Now the weird part" 286 (C3wall STILL,
//   THE CAUSE IN FRAME): THE SUN DIPS BEHIND THE RIDGE (sunDipAt: we SEE it slide down and vanish 286-300) and the WALL LANTERNS POP ON one by
//   one (lanternOn: warm round glows 293-309) while the sky turns a BRIGHT BLUE DUSK (look "golden" -> "dusk" 288-308; never dark: warm
//   lantern pools + a blue sky) -> dusk through THE GHOST STEP and the question -> THE LOOP: the lanterns switch off (616-626), the sun climbs
//   back over the ridge (620-638), gold floods back ("dusk" -> "golden" 620-640) = frame 0.
// 4 FACES one feeling per line (frame 0: eyes snapping WIDE as the shoe drops into nothing // JOLT: zapped, hair up, eyes huge // the slam: an
//   "oof" wince // THE LURCH: the whole bean squash-and-stretches, wobbly eyes, short bent arms flailing (open palms at shoulder height) // the
//   heart jump: startled, then hugging the low wall, catching his breath (puffing, sweat) // looking up as the lanterns pop on // curious at
//   the brain bubble // SMUG stepping onto the blueprint step // PANIC: the wobble + the cartoon freeze mid-air // dazed after the plop // an
//   unimpressed stare at the shrugging brain // the sheepish grin into the lens: has this ever happened to you?).
//   THE MEME ONLY at the peak (323-540): "THE GHOST STEP" (thoughtAt / brainAt / ghostStepAt / wobbleAt / plopAt / palTurnAt / shrugAt): a
//   round THOUGHT BUBBLE over BEAN's head shows THE BRAIN (a round cute pink-orange brain blob in a tiny round HARD HAT, with a fat round
//   rolled "blueprint" scroll, no pencil) proudly ASSEMBLING a glowing blueprint STEP (tinks) -> "PRE-BUILT" ON "built" 350; THE BLUEPRINT STEP
//   then appears in the REAL world under BEAN's raised foot (a flat wide translucent cyan slab with a dashed outline, "predicted the floor"
//   388-402); BEAN confidently steps up onto it with a SMUG face... it BLINKS OUT ("and it was wrong" 464-470, "WRONG!" ON 475); he does a
//   cartoon WOBBLE (short bent arms, open palms at shoulder height), FREEZES mid-air like a cartoon for a beat, then PLOPS down one step with
//   round dust puffs; PAL (sitting on the low wall eating a round snack at chest height) slowly turns his head, deadpan (+ one crunch); "A
//   GUESS" ON "guess" 518 as BEAN stares up at the bubble and THE BRAIN SHRUGS (short round arms). NEW vs every earlier short (checked
//   src/videos/*: no phantom stair, no blueprint, no cartoon freeze-hang over a vanished floor; hard-hat WORKERS exist (bones, glow, babymem,
//   stomach, rumble, ghost) but never THE BRAIN as the builder whose build appears under the real foot and BLINKS OUT; "lemon"'s brain only
//   projects a hologram fruit: keep this brain visually distinct (hard hat + blueprint scroll, no glasses)).
// Every character GENERIC: BEAN (messy brown hair, his normal RED cartoon nose, CUTE DOT EYES; a sunny look: a mustard-yellow long-sleeved
// knit with cream cuffs, navy trousers, round red sneakers: never bare long arm curves, never long thin leg tubes) WALKING up the stairway;
// PAL (curly black hair, a lilac long-sleeved shirt, olive trousers, round shoes) SITTING on the low parapet wall at the top landing eating a
// ROUND snack (a round bun / cookie: a disc, never a stick) held at CHEST height; THE BRAIN (round, pink-orange, tiny round hard hat). Never
// tall capsules. No FOLLOW sign in this short.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up, no bumps or thumb nubs on fists, no raised lone mitten, no claws; blends included; every arm turn through
// edge-on uses safeTurn / shortest-path blends). OPEN four-lobe palms (the bump-free mitten of lemon's cast) / smooth fists / MITTENS only.
// Arms SHORT, BENT, SLEEVED (no long upright arm tubes; THE FLAIL = short bent sleeved arms with OPEN four-lobe palms at SHOULDER height,
// splayed OUTWARD); arms never cross faces. Hands NEVER in front of the lower belly, hips or crotch (anyone); every transition at CHEST height or
// above (THE WALL HUG: forearms on the parapet top at CHEST height: the parapet is chest-high for that reason). NOTHING stick-, knob- or
// tube-shaped at belly / hip height (lanterns are wall-mounted ROUND lanterns high on the house wall: no poles, no posts, no railings; no
// hand-rail). LEGS: short, chunky trouser legs with ROUND shoes; THE SLAM reads mainly through the camera, a squash / stretch of the whole
// body, a BIG SHOE close-up and ROUND dust puffs; never long thin leg tubes, never a leg kicked up near anyone, nothing between the legs. Held
// items at chest height or above only (PAL's round snack). No character directly behind another's hips. No tube / worm fx; no hoses, pipes,
// straws, ropes or cables. NO TONGUE. NO OPEN MOUTH showing its inside. No nose-picking, never a hand at the nose. No tall pink capsule
// silhouettes. No smoking, no alcohol. No brands, no logos, no text in the world (doors, pots, walls: icons only). Eyes are always cute cartoon
// eyes. THE HEART JUMP = a cute round cartoon HEART ICON popping out ABOVE the head with motion ticks (an overlay, never on the chest). Faces
// are never cropped (whole head in close-ups); labels never over a face or a mouth; max label width ~0.86 of the frame (stack lines). Labels
// >= 6 % of the frame height and READABLE ON their key word ("JOLT!" 76, "NOTHING" 156, "LURCH" 195, "BA-DUM!" 222, "PRE-BUILT" 350, "WRONG!"
// 475, "A GUESS" 518, "HAPPENED TO YOU?" 560, "TELL ME" 590): SETTLED (no scaling, no motion blur) on the key-word frame. Slates / labels
// appear only after the camera LANDS. Watermark + captions + hook text on (Step.tsx). The watermark corner (top-left) stays clear on every
// frame. No hard light-shaft lines (soft feathered pools only), a VISIBLE light source: THE SUN DISC over the ridge (0-300, 620-648) + THE
// LANTERNS after 293. No signs on poles. No full-black frames ("in the dark" = a playful BLUE vignette flash, never black). Overlays exit with
// a swell + fade (exitK / ovOp: never a lingering speck); overshoots stay 4 % inside the frame edges.
// World units metres. ONE PLACE:
//   STAIRS (0,0,0)  THE STAIRWAY (every shot): a hillside-town outdoor stone stairway climbing toward +z (toward the lens) up to a TOP LANDING
//                   (y 0, z >= 0); the steps drop away toward -z (down the hill) to the roofs of the town, THE SEA and a hill RIDGE far below,
//                   THE LOW SUN DISC just above the ridge (down the stairs, behind BEAN). On screen-left the HOUSE WALL (doorways, shutters,
//                   flower boxes, WALL-MOUNTED ROUND LANTERNS); on screen-right the LOW stone PARAPET WALL (chest-high, flower pots on its top)
//                   with the view to the sea beyond; PAL sits on the parapet at the top landing.
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF, WEF } from "./words";

export const FPS = 30;
export const TOTAL = 648;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1036800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const STAIRS: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Step.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully), easing
 *  out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM. Every face, the shoe + the sun disc sit below HOOK_CLEAR_Y
 *  while it shows (C1hook). A STEP punches on "stair" 27 (HOOK_PULSE, the bounce peaks ON 27). */
export const HOOK_LINES = ["YOUR BRAIN", "INVENTED", "*A STEP*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.stair - 2];
/** the pauses (frames, [a, b)): THE BREATH "jumps." -> "Now" (243-286: BEAN hugs the wall, puffing; everything holds; the sun dips ON 286);
 *  PAUSE1 "there." -> "That" (the glide to C1jolt), PAUSE2 "dark?" -> "Your" (the cut 112), PAUSE3 "nothing." -> "Your" (the dust settles; the
 *  cut 174), PAUSE4 "lurches." -> "Your" (the wobble settles), PAUSE5 "part." -> "Your" (the cut 323), PAUSE6 "step." -> "It" (the brain
 *  admires its build), PAUSE7 "there..." -> "and" (THE SMUG HOLD on the blueprint step), PAUSE8 "wrong." -> "You" (the freeze-hang -> the
 *  plop), PAUSE9 "guess." -> "Has" (the cut 540), PAUSE10 "you?" -> "Tell". CAP_OFF = captions hidden 0-60 (the hook text says it). */
export const PAUSE: [number, number] = [WEF.jumps, WF.now];
export const PAUSE1: [number, number] = [WEF.there, WF.that2];
export const PAUSE2: [number, number] = [WEF.dark, WF.your];
export const PAUSE3: [number, number] = [WEF.nothing, WF.your2];
export const PAUSE4: [number, number] = [WEF.lurches, WF.your3];
export const PAUSE5: [number, number] = [WEF.part, WF.your4];
export const PAUSE6: [number, number] = [WEF.step, WF.it];
export const PAUSE7: [number, number] = [WEF.there2, WF.and];
export const PAUSE8: [number, number] = [WEF.wrong, WF.you2];
export const PAUSE9: [number, number] = [WEF.guess, WF.has];
export const PAUSE10: [number, number] = [WEF.you3, WF.tell];
export const CAP_OFF: [number, number] = [0, 60];
/** THE LOOP grid: 648 frames = 1036800 samples = 40 beats x 25920 samples EXACTLY. LOOP_N = 20 whole idle cycles per loop (CYC_P = 32.4
 *  frames: breathing, the lanterns' flicker, the haze, bobs); BEAT_P = CYC_P / 2 = 16.2 frames = 111.11 BPM (the tiptoe groove), 40 beats per
 *  loop (frame 0 = a downbeat; beat b at sample b x 25920). Every periodic idle in a looping shot (1, 5) is cyc(f, k) (k whole, or a whole
 *  fraction of LOOP_N: 1/2, 1/4, 1/5, 1/10, 1/20) or is still at 0 and 648. Never use f % CYC_P. THE SHIVER = cycSin(f, SHIVER_MULT). */
export const LOOP_N = 20;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);
export const SHIVER_MULT = 6;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK + THE JOLT (C1hook dipping 0-36 -> STILL 36-54 -> glide 54-68 -> C1jolt STILL 68-112; "golden"; HARD CUT 112) ----
  you: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN at the TOP of the golden-hour stairway, mid-stride, his front (RIGHT,
  stepped: 12,    //   screen-left) shoe ALREADY dropping through the empty air where the next step should be (missAt.lift ~ RISE ON frame 0),
  stair: 27,      //   eyes snapping WIDE (beanMoodAt.wide), the camera DIPPING with him (C1hook 0-36); THE SUN DISC just above the ridge behind
  isnt: 40,       //   him (screen-right of his head); A STEP punches 27 (HOOK_PULSE). "isn't there" 40-47: the shoe is still dropping (slow-mo),
  there: 47,      //   the camera has landed (still 36-54)
  // the glide 54-68 out to the medium (C1jolt): BEAN whole at the top of the stairs, the stairs dropping away behind him, the sun + ridge
  that2: 69,      // "THAT JOLT IN THE DARK?": THE JOLT (joltAt: BEAN ZAPS: a round zig-zag JOLT BURST round him ON "jolt" 76, hair up, eyes huge,
  jolt: 76,       //   the whole body jitters 76-92); "JOLT!" label (JOLT_SCR: SETTLED from 75, ON 76, held to 100, out 100-105); "in the dark?"
  dark: 91,       //   = a playful BLUE VIGNETTE FLASH (joltAt.flash 84-104, peak ON "dark" 91: a soft blue edge glow, never black)
  // ---- shot 2 THE SLAM (HARD CUT 112; C2shoe STILL 112-174; "golden") ----
  cut1: 112,
  your: 112,      // "YOUR FOOT SLAMS DOWN INTO NOTHING.": a BIG close-up of the front SHOE hovering over the landing's edge (the stairs dropping
  foot: 120,      //   away below/behind), wobbling (112-128) -> SLAMS DOWN (slamAt.k 128-141: accelerating, a whoosh, speed ticks) -> IMPACT ON
  slams: 128,     //   "down" 141 (squash of the shoe, the camera kick, ROUND dust puffs 141-170); "NOTHING" label (NOTHING_SCR: SETTLED from 155,
  down: 142,      //   ON "nothing" 156, held to 168, out 168-173)
  nothing: 156,
  // ---- shot 3 THE LURCH + THE HEART + THE TURN (HARD CUT 174; C3lurch STILL 174-232 -> glide 232-252 -> C3wall STILL 252-323; "golden" ->
  //      "dusk" 288-308) ----
  cut2: 174,
  your2: 174,     // "YOUR WHOLE BODY LURCHES.": THE LURCH (lurchAt: the whole bean SQUASHES (180-187) then STRETCHES tall (187-195) and wobbles
  whole: 180,     //   back (spring), FULL ON "lurches" 195; arms flail SHORT + BENT with OPEN palms at shoulder height (flail 184-210)); "LURCH"
  lurches: 195,   //   label (LURCH_SCR: SETTLED from 194, ON 195, held to 211, out 211-216)
  your3: 215,     // "YOUR HEART JUMPS.": THE HEART ICON (heartAt: a cute round cartoon heart POPS out ABOVE BEAN's head with motion ticks 216-221,
  heart: 222,     //   SETTLED ON "heart" 222, two beats: BA 222 + DUM 230, held to 250, out 250-256); "BA-DUM!" label (BADUM_SCR: from 221, ON 222,
  jumps: 230,     //   held to 248); BEAN startled
  // the glide 232-252 to C3wall: BEAN staggers to the low parapet wall (wallHugAt.walk 236-258) and HUGS it (forearms on the chest-high top,
  // 256-323), catching his breath (puffing, a sweat drop); PAL beside him on the wall, munching (THE BREATH 243-286)
  now: 286,       // "NOW THE WEIRD PART.": THE SUN DIPS BEHIND THE RIDGE (sunDipAt 286-300: we see it slide down + vanish) + THE LANTERNS POP ON
  weird: 297,     //   one by one (lanternOn 293-309, nearest first) while the sky turns a bright blue dusk (288-308); BEAN + PAL look up at the
  part: 304,      //   lanterns (296-318)
  // ---- shot 4 THE GHOST STEP (HARD CUT 323; C4meme STILL 323-540; "dusk") ----
  cut3: 323,
  your4: 324,     // "YOUR BRAIN HAD ALREADY BUILT THAT STEP.": THE THOUGHT BUBBLE pops above BEAN's head (thoughtAt.k 323-329, SETTLED ON "brain"
  brain: 330,     //   330) with THE BRAIN inside (a round pink-orange brain in a tiny round HARD HAT, a fat round rolled blueprint scroll) who
  already: 341,   //   ASSEMBLES a glowing blueprint STEP (thoughtAt.build 337-360, tinks 341 / 346 / 350 / 355); "PRE-BUILT" label (PREBUILT_SCR:
  built: 350,     //   SETTLED from 349, ON "built" 350, held to 372, out 372-377); BEAN curious up at the bubble
  step: 363,
  it: 382,        // "IT PREDICTED THE FLOOR BEFORE YOUR FOOT GOT THERE...": BEAN lifts his foot (380-388); THE BLUEPRINT STEP appears in the REAL
  predicted: 388, //   world under it (ghostStepAt.k 380-387, FULL ON "predicted" 388: a flat wide translucent cyan slab with a dashed outline, a
  floor: 402,     //   soft shimmer); BEAN confidently STEPS UP onto it (stepAt 408-426) and stands on it SMUG (beanMoodAt.smug 400-464): chin up,
  got: 429,       //   eyes half-closed, a proud closed smile
  there2: 434,
  and: 463,       // "AND IT WAS WRONG.": THE BLUEPRINT STEP BLINKS OUT (ghostStepAt.blink 464-470: two flickers then gone, a "pip" ON 470); BEAN
  was: 471,       //   does a cartoon WOBBLE (wobbleAt 470-484: arms short + bent, OPEN palms at shoulder height, splayed outward), "WRONG!" label
  wrong: 475,     //   (WRONG_SCR: SETTLED from 474, ON "wrong" 475, held to 492, out 492-497); then FREEZES mid-air like a cartoon (wobbleAt.freeze
                  //   484-494: hanging at the vanished step's height, eyes to the lens) and PLOPS down one step (plopAt 494-499, IMPACT ON 499,
                  //   round dust puffs 499-520); PAL slowly turns his head to BEAN, deadpan (palTurnAt 476-500) + one snack CRUNCH ON 506
  you2: 496,      // "YOU WERE WALKING ON A GUESS.": BEAN stares up at the bubble, unimpressed (504-530); THE BRAIN SHRUGS (shrugAt 506-528, peak
  walking: 504,   //   ON "guess" 518: short round arms up, a sheepish smile, the scroll tucked); "A GUESS" label (GUESS_SCR: SETTLED from 517, ON
  guess: 518,     //   "guess" 518, held to 534, out 534-539); the bubble out 528-534
  // ---- shot 5 THE QUESTION + THE LOOP (HARD CUT 540; C5ask STILL 540-622 -> THE LOOP glide 622-642 -> C1hook STILL 642-648; "dusk" ->
  //      "golden" 620-640) ----
  cut4: 540,
  has: 541,       // "HAS THIS EVER HAPPENED TO YOU?": BEAN (hugging the wall again) turns to the LENS (lookCamAt 540-548), a SHEEPISH GRIN; THE
  happened: 560,  //   COMMENT BUBBLE (BUBBLE_SCR, bubbleAt: pops in 546-559, SETTLED ON "happened" 560, held to 612, out 612-617): "HAPPENED / TO
  you3: 573,      //   YOU?" (stacked) + a DRAWN round shoe-print icon (never an emoji font)
  tell: 590,      // "TELL ME BELOW.": "TELL ME" + the round CHEVRON (TELL_SCR, arrowAt: SETTLED ON "Tell" 590 (from 584), bouncing DOWN from 592,
  me: 596,        //   held to 612, out 612-617)
  below: 599,
  loop: 616,      // THE LOOP: the lanterns switch OFF 616-626, the sun climbs back over the ridge 620-638, gold floods back ("dusk" -> "golden"
                  //   620-640); BEAN scoots back to the top of the stairs (stepAt 616-634), lifts his front foot for the "next step" (636-643)
                  //   and it starts dropping (643 ->) = frame 0; the camera glides 622-642 back to C1hook
  end: 648,
} as const;

export type Look = "golden" | "dusk";
export type Place = "stairs";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 112, look: "golden", place: "stairs", light: "golden" },   // THE HOOK (the missing step) + THE JOLT (JOLT!, the blue flash)
  { id: 2, a: 112, b: 174, look: "golden", place: "stairs", light: "golden" }, // THE SLAM: the shoe close-up (NOTHING)
  { id: 3, a: 174, b: 323, look: "golden", place: "stairs", light: "golden" }, // THE LURCH (LURCH) + THE HEART (BA-DUM!) + the wall hug + THE TURN (dusk 288-308)
  { id: 4, a: 323, b: 540, look: "dusk", place: "stairs", light: "golden" },   // THE GHOST STEP (the meme): PRE-BUILT, the blueprint step, WRONG!, A GUESS
  { id: 5, a: 540, b: 648, look: "dusk", place: "stairs", light: "golden" },   // HAPPENED TO YOU? + TELL ME + THE LOOP (golden 620-640)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "dusk", 288, 308, "stairs"],    // "Now the weird part": the sun dips behind the ridge + the lanterns pop on -> bright blue dusk
  ["dusk", "golden", 620, 640, "stairs"],    // THE LOOP: the lanterns off, the sun back over the ridge, warm gold floods back = frame 0
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 5 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1, 5: 1 };
export const CUTS = [112, 174, 323, 540];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Step.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** BEAN's (and PAL's) proportions in METRES (cast draws them EXACTLY), STANDING on the floor (y = the floor under his feet). ONE ARM DESIGN
 *  everywhere (the mitten arms of lemon's cast: one sleeve, one skin tone, one ink weight). Legs: SHORT CHUNKY trouser legs (hip HIP_Y ->
 *  ankle ANKLE_Y) with ROUND shoes (FOOT_M long): never thin tubes. */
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

// ---------------- contract points (local to STAIRS) ----------------
export const GROUND_Y = 0;
/** THE STAIRWAY (local to STAIRS; every shot). The lens looks toward -z (DOWN the stairs, toward the sea + THE LOW SUN). THE TOP LANDING:
 *  flat stone paving at y = GROUND_Y (0) from its top edge z = 0 back to SP_FRONT_Z (behind every camera). THE STEPS drop away toward -z:
 *  step i (1..STAIR_N) has its TOP at y = -i x RISE and spans z [-i x TREAD, -(i - 1) x TREAD] (wide, shallow, worn stone treads with rounded
 *  nosings), x from SP_X0 to SP_X1; below the last step the stairway turns out of sight between the roofs of the town (terraced roofs,
 *  chimneys as fat round pots only, round trees), THE SEA far below (SEA_Y, to the horizon), and a hill RIDGE / headland (RIDGE_Z: its crest
 *  at RIDGE_EL degrees above the horizontal as seen from BEAN's head near the sun's bearing) that THE SUN slides behind at 286.
 *  THE HOUSE WALL (screen-left, x = HOUSE_X, the inner face; stepping down with the stairs): pastel plaster, doorways (doors with round
 *  knobs high up), shutters, flower boxes, climbing bougainvillea (round leaf clusters), THE LANTERNS (LANTERNS: wall-mounted ROUND lanterns
 *  on short wall brackets high up; off = pale glass, on = warm glowing (lanternOn); no poles, no chains, no cables).
 *  THE PARAPET (screen-right): a LOW stone wall from x = WALL_X0 (inner face) to WALL_X1, its top WALL_H above the floor (chest-high on BEAN:
 *  his WALL HUG rests his forearms on it at chest height), stepping down with the stairs; flower pots on its top (props); the view beyond it
 *  drops away to the sea. PAL sits ON its top at PAL_SEAT (the top landing).
 *  THE GHOST STEP (fx; shot 4): the phantom blueprint stair above the top landing, toward the lens: GHOST_C = its TOP-face centre, GHOST_W
 *  wide (x) x TREAD deep (z) x RISE high (sitting on the landing): BEAN steps up onto it (stepAt) and it blinks out under him. */
export const RISE = 0.16, TREAD = 0.55, STAIR_N = 22;
export const SP_X0 = -1.45, SP_X1 = 1.45, SP_FRONT_Z = 8.0, SP_END_Z = -60;
export const HOUSE_X = -1.55, WALL_X0 = 1.45, WALL_X1 = 1.8, WALL_H = 0.9;
export const SEA_Y = -14, RIDGE_Z = -260, RIDGE_EL = 2.2;
/** the floor height (local y) at local z: the landing (z >= 0) or the step whose tread covers z */
export const floorY = (z: number) => (z >= 0 ? GROUND_Y : GROUND_Y - Math.min(STAIR_N, Math.ceil(-z / TREAD)) * RISE);
/** (QA A6) THE FRONT FLIGHT: the landing ends at FRONT_Z (toward the lens) on its house-wall side (x < FLIGHT_X1) and a second flight drops
 *  toward the lens there; its FIRST drop is a DOUBLE riser (FRONT_DROP1 = 2 x RISE): BEAN steps off the edge expecting a normal step (THE
 *  PHANTOM top at PHANTOM_Y = -RISE, fx draws it dashed in the shoe close-up) and his foot falls further, onto the real tread at -FRONT_DROP1.
 *  The parapet side (x >= FLIGHT_X1) stays a level terrace to SP_FRONT_Z (the wall hug, PAL's seat). */
export const FRONT_Z = 1.78, FLIGHT_X1 = 0.62, FRONT_DROP1 = 2 * RISE, FRONT_N = 16, PHANTOM_Y = -RISE;
/** the floor height (local y) at local (x, z): floorY, or the front flight's tread (x < FLIGHT_X1, z > FRONT_Z) */
export const floorAt = (x: number, z: number) => (z > FRONT_Z && x < FLIGHT_X1 ? GROUND_Y - FRONT_DROP1 - (Math.min(FRONT_N, Math.ceil((z - FRONT_Z) / TREAD)) - 1) * RISE : floorY(z));
/** THE SUN (WORLD bearings, deg; 270 = from -z = down the stairs): the golden key (low + warm, long shadows up the steps toward the lens),
 *  SUN_DIP = how far (deg) THE SUN DISC sinks at the turn (from SP_SUN_EL to fully behind the ridge) + THE DUSK key (the warm lanterns on the
 *  house wall + a cool blue sky fill) */
export const SP_SUN_BEARING = 268, SP_SUN_EL = 6.5, SUN_DIP = 6.5;
export const SP_DUSK_BEARING = 205, SP_DUSK_EL = 40;
/** THE LANTERNS (local; on the house wall, nearest the lens first = the pop-on order): their glass-globe CENTRES */
export const LANTERNS: V3[] = [
  [HOUSE_X + 0.16, 2.05, 2.2],
  [HOUSE_X + 0.16, 2.05, -0.35],
  [HOUSE_X + 0.16, 2.05 + floorY(-2.9), -2.9],
  [HOUSE_X + 0.16, 2.05 + floorY(-5.5), -5.5],
  [HOUSE_X + 0.16, 2.05 + floorY(-8.1), -8.1],
];
export const LANTERN_N = LANTERNS.length, LANTERN_R = 0.13;
/** BEAN's spots (local; his BASE = the floor point between his feet): TOP = the top landing just past the top step (the hook, the jolt, the
 *  slam, the lurch, the heart), WALL_HUG = beside the parapet (the hug: forearms on its top), MEME_FROM = the landing in front of THE GHOST
 *  STEP (shot 4), ON_GHOST = standing on the ghost step's top (y = RISE), PLOPPED = back on the landing after the plop */
// (QA A6) TOP = right at the landing's FRONT edge (FRONT_Z: his LAP layer sits just past the nosing, so the front shoe can drop over it)
export const BEAN_TOP: V3 = [-0.05, GROUND_Y, FRONT_Z - 0.04];
// (QA A2) WALL = right against the parapet (one short bent arm reaches the coping); z = BEAN_TOP z: shots 3 + 5 draw BEAN on the SAME card
// plane -> 647 == 0
export const BEAN_WALL: V3 = [1.21, GROUND_Y, FRONT_Z - 0.04];
export const BEAN_MEME: V3 = [-0.1, GROUND_Y, 0.55];
export const GHOST_C: V3 = [-0.1, RISE, 1.15], GHOST_W = 1.0;
export const BEAN_ON_GHOST: V3 = [-0.1, RISE, 1.1];
export const BEAN_PLOPPED: V3 = [-0.1, GROUND_Y, 1.1];
/** PAL's seat (local): the sitting point on the parapet top (the hip line rests on it), screen-right of BEAN's wall spot, a little toward the lens */
// (QA A2) shots 3 + 5: PAL sits well TOWARD THE LENS along the coping from BEAN's wall spot, so on screen he is beside BEAN with a clear gap
// (never behind / in front of anyone's hips); shot 4 (C4meme) keeps the old seat beside the ghost step's landing
export const PAL_SEAT: V3 = [1.63, WALL_H, 3.5];
export const PAL_MEME: V3 = [1.63, WALL_H, 0.5];
/** a seated character's head centre above its seat point (the seated kit: hip 0.06 + 0.74 + ...); a standing one's head above its base */
export const SIT_HEAD_DY = 0.85, STAND_HEAD_DY = BEAN_HEAD_Y;
/** PAL's ROUND SNACK (cast draws it in his mittens at CHEST height: a round bun / cookie disc, SNACK_R radius) */
export const SNACK_R = 0.06;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "JOLT!" (top, after the
 *  hook is gone), "NOTHING" (top, above the shoe), "LURCH" (top), "BA-DUM!" (top, beside THE HEART ICON which pops above BEAN's head: ov reads
 *  cast headScr), "PRE-BUILT" (bottom: THE THOUGHT BUBBLE is up top), "WRONG!" (bottom), "A GUESS" (bottom), THE THOUGHT BUBBLE (THOUGHT_SCR:
 *  centre x, y, radius as a fraction of the frame WIDTH; above BEAN's head, its tail dots toward his head), THE COMMENT BUBBLE (BUBBLE_SCR:
 *  centre + text cap; two stacked lines), "TELL ME" + the chevron (TELL_SCR). All clear of faces, the hook band 0-75 (.125-.36) and the
 *  watermark corner (x < .39, y .066-.125); max width .86. FIRST PASS: the cam pass re-checks each against the framings. */
export const JOLT_SCR: [number, number, number] = [0.5, 0.2, 0.085];
export const NOTHING_SCR: [number, number, number] = [0.5, 0.2, 0.075];
export const LURCH_SCR: [number, number, number] = [0.5, 0.18, 0.085];
export const BADUM_SCR: [number, number, number] = [0.5, 0.16, 0.07];
export const PREBUILT_SCR: [number, number, number] = [0.5, 0.82, 0.065];
export const WRONG_SCR: [number, number, number] = [0.5, 0.82, 0.085];
export const GUESS_SCR: [number, number, number] = [0.5, 0.82, 0.075];
export const THOUGHT_SCR: [number, number, number] = [0.4, 0.27, 0.2];
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.21, 0.065];
export const TELL_SCR: [number, number, number] = [0.5, 0.8, 0.065];

// ---------------- anchors (world) ----------------
const St = (x: number, y: number, z: number): V3 => at(STAIRS, x, y, z);
export type Sitter = "bean" | "pal";
export type Who = Sitter;
/** a character's card ANCHOR in shot id (world): BEAN = his BASE (the floor point between his feet) at the shot's REST spot (shots 1-3 TOP,
 *  4 MEME_FROM, 5 WALL_HUG; his live base is stepAt(t).p, the card PLANE z stays the anchor's per shot); PAL = his SEAT point on the
 *  parapet top (every shot) */
export const seatAt = (who: Sitter, id: number): V3 => {
  const p = who === "pal" ? (id === 4 ? PAL_MEME : PAL_SEAT) : id === 4 ? BEAN_MEME : id === 5 ? BEAN_WALL : BEAN_TOP;
  return St(p[0], p[1], p[2]);
};
/** a character's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const headRestPt = (who: Sitter, id: number): V3 => { const s = seatAt(who, id); return [s[0], s[1] + (who === "pal" ? SIT_HEAD_DY : STAND_HEAD_DY), s[2] + 0.04]; };
/** BEAN's head centre at rest at the top of the stairs (world) */
export const beanHeadPt = (): V3 => headRestPt("bean", 1);
/** THE GHOST STEP's top-face centre (world) */
export const ghostPt = (): V3 => St(...GHOST_C);
/** lantern i's glass-globe centre (world) */
export const lanternPt = (i: number): V3 => St(...LANTERNS[i]);
/** THE SUN DISC (world) at t: on SP_SUN_BEARING, at SP_SUN_EL - SUN_DIP x sunDipAt(t).k as seen from BEAN's head, on the ridge plane RIDGE_Z
 *  (sets paints it + its halo; it slides down BEHIND the ridge crest at the turn) */
export const sunDiscPt = (t = 0): V3 => {
  const h = beanHeadPt(), b = (SP_SUN_BEARING * Math.PI) / 180, dz = STAIRS[2] + RIDGE_Z - h[2], s = dz / Math.sin(b);
  const el = SP_SUN_EL - SUN_DIP * sunDipAt(t).k;
  return [h[0] + Math.cos(b) * s, h[1] + Math.abs(s) * Math.tan((el * Math.PI) / 180), STAIRS[2] + RIDGE_Z];
};
/** who is IN a shot (drawn; the faces-guard of the overlays): BEAN everywhere (shot 2 = his shoe + legs), PAL from shot 3 */
export const inShot = (id: number): Who[] => (id <= 2 ? ["bean"] : ["bean", "pal"]);

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in the wide / the jolt / the freeze (cast skips them there), never near 0 / 648) */
export const BLINKS = [62, 108, 168, 264, 280, 318, 376, 446, 534, 580, 607];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (offset from BEAN's; none during the deadpan head-turn 476-540: the unblinking deadpan is the gag) */
export const PAL_BLINKS = [196, 248, 274, 312, 352, 398, 440, 556, 586, 604, 628];
export const palBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PAL_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };

/** BEAN's WALK (cast poses him; fx / lightfx / cameras read it): p = his BASE (world: the floor point between his feet; y = the floor he
 *  stands on, or THE GHOST STEP's top RISE while on it, or the freeze-hang height), walk (0..1 how much he is walking: the stride swing),
 *  ph (0..1 the stride phase while walking: loop-safe cyc), face (0..1: 0 = facing the lens .. 1 = turned three-quarter toward his walk).
 *  Route: TOP (0-236) -> staggers to WALL_HUG (236-258) -> holds (258-323) || MEME_FROM (323-408) -> steps UP onto THE GHOST STEP (408-426:
 *  up RISE + forward) -> stands on it (426-470) -> the WOBBLE (470-484) + the FREEZE-HANG (484-494: still at RISE although the step is gone)
 *  -> THE PLOP down one step (494-499) -> PLOPPED (499-540) || WALL_HUG (540-616) -> scoots back to TOP (616-634) -> TOP (634-648 = frame 0). */
export const stepAt = (t: number) => {
  const f = t * FPS, w = wrapF(f);
  const mixV = (a: V3, b: V3, u: number): V3 => { const s = smooth(u); return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s]; };
  let p: V3, walk = 0;
  if (w < 0 && w >= -32) { const u = (w + 32) / 18; p = mixV(BEAN_WALL, BEAN_TOP, u); walk = u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0; }
  else if (f < 236) p = BEAN_TOP;
  else if (f < 323) { const u = (f - 236) / 22; p = mixV(BEAN_TOP, BEAN_WALL, u); walk = u < 1 ? Math.sin(Math.PI * clamp01(u)) : 0; }
  else if (f < 540) {
    if (f < 408) p = BEAN_MEME;
    else if (f < 494) { const u = (f - 408) / 18; p = mixV(BEAN_MEME, BEAN_ON_GHOST, u); walk = u < 1 ? 0.6 * Math.sin(Math.PI * clamp01(u)) : 0; }
    else { const u = clamp01((f - 494) / 5); p = [BEAN_ON_GHOST[0], BEAN_ON_GHOST[1] * (1 - u * u), BEAN_ON_GHOST[2]]; }
  } else p = BEAN_WALL;
  const q = St(p[0], p[1], p[2]);
  return { p: q, walk, ph: cyc(f, 2), face: 0 };
};
/** THE MISSING STEP (cast: BEAN's front RIGHT (screen-left) shoe; cameras dip with it): lift (the front shoe's sole height above the landing,
 *  m: raised to 0.21 (above the expected step top RISE) 636-643 (loop-wrapped), then DROPPING: ~RISE ON frame 0 (passing the level where the
 *  step should be), a slow-mo fall to 0.06 by 47, hanging ~0.06 through THE JOLT (to 128), SLAMMING to 0 128-141 (accelerating) = IMPACT ON
 *  "down" 141), drop (0..1 how far past the expected step it has fallen: the body's DIP + the wide eyes read it), lean (0..1 the body's
 *  forward lean while the foot is up). Shots 1-2 + the loop tail only (0 elsewhere). */
export const missAt = (t: number) => {
  // (QA A6) the front shoe goes OVER the landing's front edge and DROPS: raised over the edge 636-642 (loop-wrapped), ON frame 0 already
  // sinking toward the landing level (motion from frame 0), "that isn't there" 30-56: it passes the landing level and falls past it (fastest
  // 34-42: never static), then HANGS at the PHANTOM step's height (PHANTOM_Y: where a normal step would be) through the jolt + the shoe
  // close-up hover 112-128, then SLAMS 128-141 (accelerating) onto the REAL tread FRONT_DROP1 below the landing = IMPACT ON "down" 141, and
  // stays there to the cut 174. lift = the front shoe's sole height relative to the landing (negative = below it).
  const f = t * FPS, w = wrapF(f);
  let lift = 0;
  if (w >= -12 && w < -6) lift = k1(w, [[-12, 0], [-6, 0.16]]);
  else if (w >= -6 && w < 128) lift = k1(w, [[-6, 0.16], [30, 0.03], [44, -0.13], [58, PHANTOM_Y], [128, PHANTOM_Y - 0.008]]);
  else if (w >= 128 && w < 141) { const u = (w - 128) / 13, a = PHANTOM_Y - 0.008; lift = a + (-FRONT_DROP1 - a) * u * u; }
  else if (w >= 141 && w < 174) lift = -FRONT_DROP1;
  const drop = w >= -6 && w < 174 ? clamp01((0.16 - lift) / (0.16 + FRONT_DROP1)) : 0;
  return { lift, drop, lean: w >= -12 && w < 174 ? k1(w, [[-12, 0], [-6, 1], [141, 1], [150, 0.5]]) : 0 };
};
/** THE JOLT (shot 1): k (0..1 BEAN's ZAP 74-100: hair up, eyes huge, the whole body jitters (cycSin(f, SHIVER_MULT)) 76-92), zap (envelope ON
 *  "jolt" 76: fx = a ROUND zig-zag JOLT BURST round him (rounded star points, never spikes at the hips) 76-96), burst (0..1 the burst ring's
 *  growth 76-96), flash (0..1 THE PLAYFUL BLUE VIGNETTE FLASH (ov_flash): a soft blue glow from the frame edges 84-104, peak ON "dark" 91:
 *  NEVER black, the centre stays bright) */
export const joltAt = (t: number) => {
  const f = t * FPS;
  if (f < 70 || f >= 112) return { k: 0, zap: 0, burst: 0, flash: 0, jit: 0 };
  return { k: k1(f, [[74, 0], [76, 1], [92, 1], [100, 0]]), zap: wob(f, 76, 1, 6), burst: k1(f, [[73, 0], [76, 1], [92, 1], [96, 0]]), flash: k1(f, [[84, 0], [91, 1], [96, 1], [104, 0]]), jit: cycSin(f, SHIVER_MULT) };
};
/** THE SLAM (shot 2, the shoe close-up): k (0..1 the shoe's fall 128-141: = 1 - missAt.lift / 0.054), impact (envelope ON "down" 141: the
 *  shoe SQUASH, the camera kick, a round shock ring), dust (0..1 ROUND dust puffs rolling out from under the shoe 141-170), speed (0..1 the
 *  speed ticks / whoosh lines above the falling shoe 130-141), wobble (0..1 the hovering shoe's nervous wobble 112-128) */
export const slamAt = (t: number) => {
  const f = t * FPS;
  if (f < 112 || f >= 174) return { k: 0, impact: 0, dust: 0, speed: 0, wobble: 0 };
  return { k: k1(f, [[128, 0], [141, 1]]), impact: wob(f, 141, 1, 5), dust: k1(f, [[141, 0], [146, 1], [160, 1], [172, 0]]), speed: k1(f, [[129, 0], [132, 1], [140, 1], [143, 0]]), wobble: k1(f, [[112, 0], [116, 1], [124, 1], [128, 0]]) };
};
/** THE LURCH (shot 3): k (0..1 174-213, FULL ON "lurches" 195), sq (the whole bean's squash (< 0) / stretch (> 0): squash -0.18 ON 182,
 *  stretch +0.14 ON 195, a damped wobble back to 0 by 212: cast scales the WHOLE card about the feet), flail (0..1 the short bent arms flail
 *  with OPEN palms at SHOULDER height, splayed outward: 184-210), tilt (rad: the lurching sway) */
export const lurchAt = (t: number) => {
  const f = t * FPS;
  if (f < 174 || f >= 232) return { k: 0, sq: 0, flail: 0, tilt: 0 };
  const sq = keys(f, [[176, 0], [182, -0.18], [189, 0.02], [195, 0.14], [201, -0.06], [206, 0.03], [212, 0]])[0];
  return { k: k1(f, [[174, 0], [180, 1], [205, 1], [213, 0]]), sq, flail: k1(f, [[184, 0], [189, 1], [204, 1], [210, 0]]), tilt: 0.12 * Math.sin(((f - 182) / 15) * Math.PI) * k1(f, [[182, 1], [212, 0]]) };
};
/** THE HEART JUMP (ov: a cute round cartoon HEART ICON ABOVE BEAN's head (cast headScr) with motion ticks; never on the chest): k (0..1 pops
 *  out 216-221 (up from the head top with an overshoot), SETTLED ON "heart" 222, held to 250, out 250-256), beat (0..1 the pulse: BA ON 222,
 *  DUM ON 230, softer 240 + 250), ticks (0..1 the motion ticks round it on each beat) */
export const heartAt = (t: number) => {
  const f = t * FPS;
  if (f < 214 || f >= 258) return { k: 0, beat: 0, ticks: 0, rise: 0 };
  const beat = Math.max(wob(f, 222, 1, 3), wob(f, 230, 1, 3), wob(f, 240, 0.5, 3), wob(f, 250, 0.4, 3));
  return { k: f < 250 ? keys(f, [[216, 0], [219, 1.12], [221, 1]])[0] : exitK(f, 250, 256), beat, ticks: beat, rise: k1(f, [[216, 0], [221, 1]]) };
};
/** THE WALL HUG (cast; shots 3 + 5): walk (0..1 the stagger to the parapet 236-258 = stepAt), k (0..1 hugging the parapet: forearms on its
 *  chest-high top, head resting toward it, 254-323 and 540-616), breath (the catching-breath heave 258-323: a loop-safe cycSin(f, 1), damped
 *  out by 300), puff (0..1 puffing cheeks + one sweat drop 258-296) */
export const wallHugAt = (t: number) => {
  const f = t * FPS;
  const k = f >= 174 && f < 323 ? k1(f, [[252, 0], [258, 1]]) : f >= 540 ? k1(f, [[540, 1], [612, 1], [618, 0]]) : 0;
  return { walk: f >= 236 && f < 258 ? Math.sin((Math.PI * (f - 236)) / 22) : 0, k, breath: f >= 258 && f < 323 ? cycSin(f, 1) * k1(f, [[258, 1], [300, 0.4]]) : 0, puff: f >= 258 && f < 323 ? k1(f, [[258, 0], [262, 1], [290, 1], [296, 0]]) : 0 };
};
/** THE SUN DIP (sets moves THE SUN DISC (sunDiscPt(t)), lightfx its halo + the rim light): k (0 = the disc above the ridge .. 1 = fully BEHIND
 *  the ridge crest: we SEE it slide down 286-300, ON "Now" 286; back up 620-638 for THE LOOP) */
export const sunDipAt = (t: number) => { const f = t * FPS; return { k: f < 286 ? 0 : f < 620 ? k1(f, [[286, 0], [300, 1]]) : 1 - k1(f, [[620, 0], [638, 1]]) }; };
/** THE LANTERNS (sets the glass; lightfx the glows + warm pools): lanternOn(t, i) = lantern i (0 = nearest the lens) POPS ON at 293 + 4i (a
 *  bright 1.6 flash -> 1 in 3 frames), OFF at 616 + 2(N - 1 - i) (the far ones first); lanternsAt = { k (0..1 overall), flicker (a gentle
 *  loop-safe warm flicker of the glow) } */
export const lanternOn = (t: number, i: number) => {
  const f = t * FPS, a = 293 + 4 * i, b = 616 + 2 * (LANTERN_N - 1 - i);
  return f < a ? 0 : f < b ? k1(f, [[a, 0], [a + 1, 1.6], [a + 3, 1]]) : 1 - k1(f, [[b, 0], [b + 2, 1]]);
};
export const lanternsAt = (t: number) => { const f = t * FPS; const k = f < 293 ? 0 : f < 616 ? k1(f, [[293, 0], [309, 1]]) : 1 - k1(f, [[616, 0], [626, 1]]); return { k, flicker: 0.5 * cycSin(f, 3) + 0.5 * cycSin(f, 7, 0.3) }; };
/** DUSK (0 golden .. 1 dusk; = the LOOK_RAMPS 288-308 / 620-640): the sky + the sea turn a bright blue, the town windows light warm (sets),
 *  lightfx + looks follow */
export const dusk = (t: number) => { const f = t * FPS; return f < 288 ? 0 : f < 620 ? k1(f, [[288, 0], [308, 1]]) : 1 - k1(f, [[620, 0], [640, 1]]); };
/** THE THOUGHT BUBBLE (ov_thought, THOUGHT_SCR; shot 4): k (0..1: pops in 323-329, SETTLED from 329 (ON "brain" 330), held to 528, out
 *  528-534), brain (0..1 THE BRAIN pops into the bubble 325-331), build (0..1 the brain ASSEMBLING the glowing blueprint STEP inside the
 *  bubble 337-360: dashed outline first, then the cyan fill, piece by piece), tink (envelope: one "tink" spark per piece ON 341, 346, 350,
 *  355), done (envelope ON "built" 350: the finished-build sparkle) */
export const TINKS = [341, 346, 350, 355];
export const thoughtAt = (t: number) => {
  const f = t * FPS;
  if (f < 323 || f >= 540) return { k: 0, brain: 0, build: 0, tink: 0, done: 0 };
  let tink = 0;
  for (const p of TINKS) tink = Math.max(tink, wob(f, p, 1, 4));
  return { k: f < 528 ? keys(f, [[323, 0], [327, 1.1], [329, 1]])[0] : exitK(f, 528, 534), brain: k1(f, [[325, 0], [329, 1.1], [331, 1]]), build: k1(f, [[337, 0], [360, 1]]), tink, done: wob(f, 350, 1, 6) };
};
/** THE BRAIN (ov_thought: inside the thought bubble; a round pink-orange brain blob in a tiny round HARD HAT with a fat round rolled
 *  blueprint scroll (no pencil, no stick), short round arms): k (= thoughtAt.brain), build (= thoughtAt.build: it taps the pieces into place
 *  with its round mittens), proud (0..1 363-462: chin up, eyes closed happy, presenting the step), worry (0..1 its eyes go WIDE as the step
 *  blinks out 464-494), shrug (= shrugAt.k) */
export const brainAt = (t: number) => {
  const f = t * FPS, T = thoughtAt(t);
  if (f < 323 || f >= 540) return { k: 0, build: 0, proud: 0, worry: 0, shrug: 0 };
  return { k: T.brain, build: T.build, proud: k1(f, [[358, 0], [364, 1], [458, 1], [464, 0]]), worry: k1(f, [[464, 0], [468, 1], [492, 1], [500, 0]]), shrug: shrugAt(t).k };
};
/** THE BLUEPRINT STEP in the REAL world (fx: a flat wide translucent CYAN slab GHOST_W x TREAD x RISE on the landing at GHOST_C, a fat DASHED
 *  white-cyan outline, faint grid lines, a soft glow; never a stick, never a tube): k (0..1 it materializes under BEAN's raised foot 380-387
 *  (the dashed outline draws first, then the fill), FULL ON "predicted" 388, held through 464), blink (0..1 THE BLINK-OUT 464-470: two quick
 *  flickers then GONE ON 470: the "pip"), shimmer (a loop-safe soft shimmer), on (the slab's visible amount = k x (1 - blink), with the flicker
 *  baked in) */
export const ghostStepAt = (t: number) => {
  const f = t * FPS;
  if (f < 378 || f >= 476) return { k: 0, blink: 0, shimmer: 0, on: 0 };
  const k = k1(f, [[380, 0], [387, 1]]), blink = k1(f, [[464, 0], [470, 1]]);
  const flick = f >= 464 && f < 470 ? (Math.floor((f - 464) / 1.5) % 2 ? 0.25 : 1) : 1;
  return { k, blink, shimmer: cycSin(f, 2), on: f >= 470 ? 0 : k * (1 - 0.6 * blink) * flick };
};
/** THE WOBBLE + THE FREEZE (cast; shot 4): k (0..1 the cartoon WOBBLE 470-484 as the step vanishes: arms SHORT + BENT, OPEN palms at SHOULDER
 *  height splayed outward, the body rocking), ang (rad: the rocking tilt), freeze (0..1 THE CARTOON FREEZE-HANG 484-494: BEAN hangs in the air
 *  at the vanished step's height, stiff, eyes sliding to the lens, a little sweat drop: the beat before gravity notices) */
export const wobbleAt = (t: number) => {
  const f = t * FPS;
  if (f < 466 || f >= 500) return { k: 0, ang: 0, freeze: 0 };
  const k = k1(f, [[468, 0], [471, 1], [483, 1], [486, 0.6], [494, 0.6], [497, 0]]);
  return { k, ang: f < 484 ? 0.16 * Math.sin(((f - 470) / 7) * Math.PI) * k1(f, [[470, 1], [484, 0.4]]) : 0, freeze: k1(f, [[483, 0], [485, 1], [493, 1], [494, 0]]) };
};
/** THE PLOP (cast the drop + squash, fx the dust; shot 4): k (0..1 the drop down one step 494-499), impact (envelope ON 499: a squash of the
 *  whole bean + the camera kick), dust (0..1 ROUND dust puffs from under his shoes 499-520) */
export const plopAt = (t: number) => {
  const f = t * FPS;
  if (f < 494 || f >= 540) return { k: 0, impact: 0, dust: 0 };
  return { k: k1(f, [[494, 0], [499, 1]]), impact: wob(f, 499, 1, 5), dust: k1(f, [[499, 0], [503, 1], [512, 1], [520, 0]]) };
};
/** PAL's SLOW DEADPAN HEAD-TURN (cast; shot 4): k (0..1 476-500 the slow turn toward BEAN, held DEADPAN to 536, back 536-540), ang (the head's
 *  turn-tilt in rad toward BEAN: 0 -> -0.14), crunch (envelope ON 506: ONE deadpan bite of the round snack (cheek puff, crumbs as round dots)) */
export const palTurnAt = (t: number) => {
  const f = t * FPS;
  if (f < 470 || f >= 540) return { k: 0, ang: 0, crunch: 0 };
  const k = k1(f, [[476, 0], [500, 1], [534, 1], [540, 0.8]]);
  return { k, ang: -0.14 * k, crunch: wob(f, 506, 1, 5) };
};
/** THE BRAIN's SHRUG (ov_thought; shot 4): k (0..1 506-528, peak ON "guess" 518: its short round arms go up (open round mittens, never a lone
 *  digit), shoulders up, a sheepish closed smile, the scroll tucked under one arm) */
export const shrugAt = (t: number) => { const f = t * FPS; return { k: f >= 500 && f < 540 ? k1(f, [[506, 0], [512, 1], [524, 1], [528, 0]]) : 0 }; };
/** LOOK INTO THE LENS (cast): 0..1 THE FREEZE 484-494 (the eyes slide to the lens), THE QUESTION 540-548 -> held to 616, back to the stairs
 *  616-626 */
export const lookCamAt = (t: number) => { const f = t * FPS; return f >= 323 && f < 540 ? k1(f, [[484, 0], [487, 1], [493, 1], [496, 0]]) : f >= 540 ? k1(f, [[540, 0], [548, 1], [616, 1], [626, 0]]) : 0; };
/** THE COMMENT BUBBLE (ov_bubble BUBBLE_SCR; shot 5): 0..1: pops in 546-559 (a springy pop), SETTLED ON "happened" 560, held to 612, out
 *  612-617. "HAPPENED / TO YOU?" (stacked) + a DRAWN round shoe-print icon (never an emoji font) */
export const bubbleAt = (t: number) => { const f = t * FPS; return f >= 540 ? labelFrom(f, 546, WF.happened, 612) : 0; };
/** THE CHEVRON (ov_bubble TELL_SCR; shot 5): k (0..1: SETTLED ON "Tell" 590 (from 584), held to 612, out 612-617), bob (0..1 a bouncing DOWN
 *  hop from 592: |sin| at ~2.2 Hz; 0 ON 590 so the key word reads settled) */
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= 540 ? labelFrom(f, 584, WF.tell, 612) : 0, bob: f > 592 && f < 617 ? Math.abs(Math.sin(((f - 592) / 13.6) * Math.PI)) : 0 }; };
/** BEAN's face moods per line (cast; one feeling per line): wide (0..1 frame 0's eyes snapping WIDE as the shoe drops: 1 ON frame 0 (loop-
 *  wrapped: in 638-646), held to 54, gone by 66), jolt (= joltAt.k: zapped, hair up, eyes huge), oof (0..1 the slam wince 138-160: eyes
 *  squeezed, a wavy closed mouth; mostly off-frame in C2shoe), lurch (= lurchAt.k: wobbly swirl-free eyes, a wavy mouth), startled (0..1 the
 *  heart jump 216-236), puff (= wallHugAt.puff: catching his breath), lookUp (0..1 up at the lanterns 296-318), curious (0..1 up at the brain
 *  bubble 326-380), smug (0..1 stepping onto the blueprint step 398-464: chin up, half-closed eyes, a proud closed smile), panic (0..1 the
 *  wobble 466-484: wide eyes, a wavy mouth), freeze (= wobbleAt.freeze: stiff, eyes to the lens), dazed (0..1 after the plop 499-506),
 *  stare (0..1 an unimpressed flat stare up at the shrugging brain 506-532), lookCam (= lookCamAt), sheepish (0..1 the sheepish grin into the
 *  lens 546-616: a closed lopsided smile, a blush, one sweat drop) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, w = wrapF(f);
  return {
    // (QA B2) shocked, never smiling, from the drop through the jolt + the dark + the shoe close-up (the oof takes over 138-164)
    wide: id === 1 || id === 5 ? k1(w, [[-10, 0], [-2, 1]]) : id === 2 ? (f < 150 ? k1(f, [[136, 1], [142, 0]]) : k1(f, [[160, 0], [166, 1]])) : 0,
    jolt: joltAt(t).k,
    oof: id === 2 ? k1(f, [[138, 0], [142, 1], [156, 1], [164, 0]]) : 0,
    lurch: lurchAt(t).k,
    startled: id === 3 ? k1(f, [[174, 1], [252, 1], [258, 0]]) : 0,
    puff: wallHugAt(t).puff,
    lookUp: id === 3 ? k1(f, [[294, 0], [299, 1], [314, 1], [320, 0]]) : 0,
    curious: id === 4 ? k1(f, [[326, 0], [332, 1], [374, 1], [382, 0]]) : 0,
    smug: id === 4 ? k1(f, [[396, 0], [404, 1], [460, 1], [466, 0]]) : 0,
    panic: id === 4 ? k1(f, [[465, 0], [468, 1], [482, 1], [485, 0]]) : 0,
    freeze: wobbleAt(t).freeze,
    dazed: id === 4 ? k1(f, [[498, 0], [500, 1], [503, 1], [507, 0]]) : 0,
    stare: id === 4 ? k1(f, [[504, 0], [509, 1], [528, 1], [534, 0]]) : 0,
    lookCam: lookCamAt(t),
    sheepish: id === 5 ? k1(f, [[544, 0], [550, 1], [612, 1], [620, 0]]) : 0,
  };
};
/** PAL's face moods (cast; sitting on the parapet with his ROUND snack at chest height): munch (0..1 the idle munching (a closed-mouth chew,
 *  cheeks puffing: loop-safe cycSin(f, 2)) whenever not turned / looking up), lookUp (at the lanterns 298-318, 2 frames after BEAN), deadpan
 *  (= palTurnAt.k: half-lidded eyes, a flat mouth, the slow head-turn to BEAN), amused (0..1 a small amused closed smile at BEAN in the ask
 *  548-616). His mittens hold the snack at chest height (never below it). */
export const palMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id, D = palTurnAt(t).k, U = id === 3 ? k1(f, [[298, 0], [303, 1], [316, 1], [322, 0]]) : 0;
  return { munch: Math.max(0, 1 - D - U), lookUp: U, deadpan: D, amused: id === 5 ? k1(f, [[548, 0], [554, 1], [610, 1], [616, 0]]) : 0, chew: cycSin(f, 2) };
};
/** THE OVERLAY LABELS (ov_labels.tsx; global frame): jolt ("JOLT!" JOLT_SCR: from 70 (C1jolt landed 68), ON "jolt" 76, held to 100), nothing
 *  ("NOTHING" NOTHING_SCR: ON "nothing" 156, held to 168), lurch ("LURCH" LURCH_SCR: from 186, ON "lurches" 195, held to 211), badum ("BA-DUM!"
 *  BADUM_SCR: ON "heart" 222, held to 248), prebuilt ("PRE-BUILT" PREBUILT_SCR: ON "built" 350, held to 372), wrong ("WRONG!" WRONG_SCR: ON
 *  "wrong" 475, held to 492), guess ("A GUESS" GUESS_SCR: ON "guess" 518, held to 534). (THE HEART ICON = heartAt, THE BLUE FLASH = joltAt.flash,
 *  THE THOUGHT BUBBLE = thoughtAt / brainAt / shrugAt, THE COMMENT BUBBLE = bubbleAt, THE CHEVRON = arrowAt.) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return {
    jolt: f < 112 ? labelFrom(f, 72, WF.jolt, 100) : 0,
    nothing: f >= 112 && f < 174 ? labelAt(f, WF.nothing, 168) : 0,
    lurch: f >= 174 && f < 232 ? labelFrom(f, 186, WF.lurches, 211) : 0,
    badum: f >= 174 && f < 323 ? labelAt(f, WF.heart, 240) : 0,
    prebuilt: f >= 323 && f < 540 ? labelAt(f, WF.built, 372) : 0,
    wrong: f >= 323 && f < 540 ? labelAt(f, WF.wrong, 492) : 0,
    guess: f >= 323 && f < 540 ? labelAt(f, WF.guess, 534) : 0,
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
/** "Step"'s things. BEAN: a MUSTARD long-sleeved knit (shirt / shirtDk, cream cuffs cuff, collar), navy trousers (shorts / shortsDk), round
 *  red sneakers (shoe / shoeDk / sole); PAL: a lilac long-sleeved shirt (palShirt / palShirtDk), curly black hair (palHair / palHairDk), olive
 *  trousers (palShorts), round shoes (palShoe); PAL's ROUND SNACK (snack / snackDk / crumb). FX: THE JOLT BURST (jolt / joltHi), THE BLUE FLASH
 *  (flash), dust puffs (dust / dustShade), speed ticks (tick), THE BLUEPRINT STEP (ghost / ghostHi / ghostLine / ghostGrid), the heart icon
 *  (heart / heartHi / heartDk). THE BRAIN (brain / brainDk / brainHi, hardHat / hardHatDk, scroll / scrollDk), the thought bubble (thought /
 *  thoughtRim). THE STAIRWAY: stone steps (stoneA / stoneB / stoneDk / stoneHi), house walls (houseA..D, shutters shutter, doors door / doorDk),
 *  bougainvillea (flower / flowerB, leaf / leafDk), the parapet (wall / wallDk / wallTop), THE LANTERNS (lantern metal / lanternOff glass /
 *  lanternOn), the town (roofA / roofB, litWin), THE SEA (sea / seaHi / seaDusk), THE RIDGE (ridge / ridgeDusk), the sky ends (endSky /
 *  endSkyDusk / haze). PROPS: flower pots (pot / potDk / potRim, blooms bloomA..C, foliage), planters. OVERLAYS: labels (labelBg / labelInk /
 *  labelRim), "JOLT!" (joltTag / joltInk), "NOTHING" (nothingTag / nothingInk), "LURCH" (lurchTag / lurchInk), "BA-DUM!" (badumTag /
 *  badumInk), "PRE-BUILT" (preTag / preInk), "WRONG!" (wrongTag / wrongInk), "A GUESS" (guessTag / guessInk), THE COMMENT BUBBLE (bubbleBg /
 *  bubbleInk / bubbleRim, the shoe-print icon printIcon), THE CHEVRON (chevron / chevronInk). */
export const SP_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a", poof: "#fffaf2",
  // BEAN + PAL
  shirt: "#f4b83a", shirtDk: "#c8862a", cuff: "#fff4e4", collar: "#ffd06a", collarDk: "#c8862a", shorts: "#3a4a7a", shortsDk: "#24305a", sock: "#fff4e4",
  shoe: "#e8403a", shoeDk: "#a8242a", sole: "#fff4e4",
  palShirt: "#b89ae8", palShirtDk: "#7a5ab0", palHair: "#2a2030", palHairDk: "#140e18", palShorts: "#6a7a3a", palShoe: "#3a6aa8",
  snack: "#e8a85a", snackDk: "#b8743a", crumb: "#f8d8a0",
  eyeWhite: "#ffffff", eyeInk: "#241726", pupil: "#2a1a20", shine: "#ffffff", oMouth: "#4a1a2a",
  // FX
  jolt: "#ffe84a", joltHi: "#ffffff", flash: "#3a6aff", dust: "#f4e8d8", dustShade: "#d8c4b0", tick: "#241726",
  ghost: "#6ae8ff", ghostHi: "#e8fcff", ghostLine: "#ffffff", ghostGrid: "#bff4ff", heart: "#ff3a5a", heartHi: "#ff9aaa", heartDk: "#c01a3a",
  brain: "#ffa890", brainDk: "#e0707a", brainHi: "#ffd8c8", hardHat: "#ffc83a", hardHatDk: "#d8941a", scroll: "#6ab8ff", scrollDk: "#2a78c8",
  thought: "#ffffff", thoughtRim: "#241726",
  // THE STAIRWAY
  stoneA: "#e8d4b8", stoneB: "#d8c0a0", stoneDk: "#a88a70", stoneHi: "#fff0dc", houseA: "#f4c8a0", houseB: "#f8e4a8", houseC: "#c8dcc0", houseD: "#f0b0a8",
  shutter: "#3a8aa8", door: "#4a7ab8", doorDk: "#2a4a7a", flower: "#ff5aa8", flowerB: "#ff8ac8", leaf: "#5ab84a", leafDk: "#2a7a3a",
  wall: "#e0c8a8", wallDk: "#b0967a", wallTop: "#f0dcc0", lantern: "#3a3040", lanternOff: "#fff4dc", lanternOn: "#ffc860",
  roofA: "#d0684a", roofB: "#b8584a", litWin: "#ffd88a", sea: "#4aa8d8", seaHi: "#bfe8ff", seaDusk: "#3a5ab0", ridge: "#8a7aa8", ridgeDusk: "#4a4a88",
  endSky: "#ffc890", endSkyDusk: "#6a7ad0", haze: "#ffd8a8",
  // PROPS
  pot: "#d8784a", potDk: "#a8502a", potRim: "#e8946a", bloomA: "#ff4a6a", bloomB: "#ffd23a", bloomC: "#ffffff", foliage: "#4aa84a",
  // OVERLAYS
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", joltTag: "#ffe84a", joltInk: "#2a1c3a", nothingTag: "#ffffff", nothingInk: "#2a1c3a",
  lurchTag: "#ff8a3a", lurchInk: "#ffffff", badumTag: "#ff3a5a", badumInk: "#ffffff", preTag: "#3aa8ff", preInk: "#ffffff",
  wrongTag: "#ff4a4a", wrongInk: "#ffffff", guessTag: "#fff4dc", guessInk: "#2a1c3a",
  bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", printIcon: "#e8403a", chevron: "#ffd23a", chevronInk: "#241726",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = SP_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move lands before its key word. stair 27 (C1hook dipping 0-36 = THE MOTION FROM FRAME 0), isn't there 40-47 (C1hook STILL
// 36-54) | (glide 54-68) jolt 76, in the dark 85-91 (C1jolt STILL 68-112) || slams down into nothing 128-156 (C2shoe STILL 112-174) || whole
// body lurches 180-195, heart jumps 222-230 (C3lurch STILL 174-232) | (glide 232-252) Now 286 (C3wall STILL 252-323: BEAN at the parapet + PAL
// + THE SUN over the ridge + the house-wall LANTERNS in frame) || brain had already built that step 330-363, predicted the floor 388-402, it
// was wrong 468-475, walking on a guess 504-518 (C4meme STILL 323-540) || has this ever happened 541-573, tell me below 590-599 (C5ask STILL
// 540-622) | THE LOOP glide 622-642 -> C1hookTop STILL 642-648 -> frame 0 (the dip starts). (the watermark corner = plain sky / the house
// wall, never the sun, a lantern, a label or a face)
const Sp = (x: number, y: number, z: number): V3 => at(STAIRS, x, y, z);
const BX = BEAN_TOP[0];
// C1hook (0-54, 642-648): frame 0 + THE LOOP's landing: a low front three-quarter on BEAN at the top of the stairs (face + the dropping
// front shoe + the stairs falling away behind him + THE SUN DISC over the ridge), every face, the shoe + the disc below HOOK_CLEAR_Y; the
// camera DIPS with him 0-36 (C1hookTop -> C1hook)
// (QA A6) BEAN now stands at the landing's FRONT edge (BEAN_TOP z = FRONT_Z - 0.08): the cameras sit lower + further so the edge, the double
// riser and the front flight dropping toward the lens read under his feet
const FZ = BEAN_TOP[2] - 0.15;
const C1hookTop = (f: number) => K(f, Sp(0.6, 1.3, 3.9 + FZ), Sp(-0.95, 0.68, -5.6 + FZ), 54);
const C1hook = (f: number) => K(f, Sp(0.6, 1.2, 3.8 + FZ), Sp(-0.95, 0.53, -5.7 + FZ), 54);
// C1jolt (68-112): the medium: BEAN whole at the top of the stairs (room round him for THE JOLT BURST), the steps dropping away behind, the
// sea + ridge + sun; "JOLT!" at the top
const C1jolt = (f: number) => K(f, Sp(0.5, 1.2, 3.9 + FZ), Sp(-0.9, 0.85, -5 + FZ), 50);
// C2shoe (112-174): THE SHOE close-up: low, at the landing's edge: the front shoe big, hovering then slamming onto the paving, the steps
// dropping away below/behind it, the sun low in the background (a soft bokeh); "NOTHING" at the top
// (QA A6) low + in front of the edge: the landing's nosing across the frame, the dashed PHANTOM step (where a normal step would be) under the
// hovering shoe, the real tread FRONT_DROP1 below it
const C2shoe = (f: number) => K(f, Sp(BX + 0.5, 0.2, FRONT_Z + 1.55), Sp(BX - 0.14, -0.14, FRONT_Z - 0.05), 40);
// C3lurch (174-232): the medium-full: BEAN whole (THE LURCH's squash / stretch + the flail need room), THE HEART ICON room above his head,
// "LURCH" / "BA-DUM!" at the top
const C3lurch = (f: number) => K(f, Sp(0.45, 1.45, 4.6 + FZ), Sp(-0.8, 0.9, -5 + FZ), 50);
// C3wall (252-323): THE TURN's frame: BEAN hugging the parapet + PAL on it (screen-right), the house-wall LANTERNS (screen-left, high), THE
// SUN DISC over the ridge beyond the parapet
// (QA A2) from the house-wall side so BEAN (at the parapet) and PAL (on the coping, toward the lens) sit side by side with a clear gap
const C3wall = (f: number) => K(f, Sp(-0.6, 1.95, 9.2), Sp(1.64, 1.0, -4), 60);
// C4meme (323-540): THE GHOST STEP: BEAN full-figure on the landing + THE GHOST STEP in front of him (toward the lens) + PAL on the parapet
// (screen-right, his head-turn readable) + room ABOVE BEAN for THE THOUGHT BUBBLE; labels at the bottom; the lanterns glowing
const C4meme = (f: number) => K(f, Sp(-1.4, 1.3, 6.25), Sp(0.75, 1.25, -1.5), 56);
// C5ask (540-622): BEAN at the parapet looking into the lens (upper body + forearms on the wall top), THE COMMENT BUBBLE above his head, THE
// CHEVRON below; PAL beside; the lanterns behind
const C5ask = (f: number) => K(f, Sp(-0.9, 1.75, 10.0), Sp(3.45, 1.45, -3), 30);
// (QA A5) THE LOOP starts with a QUICK pan left off PAL (he leaves the frame in ~2 frames, never lingering half-cut), then glides to C1hookTop
const C5pan = (f: number) => K(f, Sp(-0.9, 1.75, 10.0), Sp(0.66, 1.4, -3), 32);
export const CAMS: Record<number, CK[]> = {
  1: [C1hookTop(0), C1hook(36), C1hook(54), C1jolt(68), C1jolt(112)],
  2: [C2shoe(112), C2shoe(174)],
  3: [C3lurch(174), C3lurch(239), C3wall(250), C3wall(323)],
  4: [C4meme(323), C4meme(540)],
  5: [C5ask(540), C5ask(620), C5pan(627), C1hookTop(642), C1hookTop(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (THE JOLT 76, THE SLAM 141 (the big one), THE LURCH 182, THE PLOP 499). Never at the loop. */
const KICKS: [number, number][] = [[76, 0.0003], [141, 0.0006], [182, 0.0003], [499, 0.0004]];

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
// THE LOOP's ends (648 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [111, 0.035], [112, 0.045], [173, 0.045], [174, 0.032], [322, 0.03], [323, 0.03], [539, 0.03], [540, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
