// "Baby Memory" (YOU FORGOT BEING A BABY: try to remember being a baby: you can't, nobody can; most people's first memory is from around age
// three. But babies DO make memories, lots of them. THE TWIST: scientists think your baby brain grew new brain cells so fast that they
// rewired the memory center and wiped the old files): Bean Stories short, timed to ~/babymem-short/voice/words.json (58 words, the last word
// "facts." ends 22.77 s = frame 683; voice.wav 22.91 s; a 0.8 s pause is already in the voice before "Now the weird part" ("them." ends 316
// -> "Now" 371)). TOTAL 718 frames (23.93 s) = the voice + a ~1.2 s loop tail (the FOLLOW sign POOFs, BEAN looks back at the baby photo,
// squints, the "?" puff pops back = frame 0). The mix is exactly MIX_SAMPLES = 1148800 samples at 48 kHz.
// THE FACT (SCRIPT.md): adults' earliest memories date from about age 3-3.5 ("childhood amnesia": Rubin 2000; Bauer 2014); infants DO form
// memories that last days to weeks (Rovee-Collier 1999); the leading explanation: fast neurogenesis in the infant hippocampus remodels the
// memory circuits and promotes forgetting (Akers et al. 2014, Science; shown in infant mice): framed as "scientists think".
//
// ===================== THE CHANNEL UPDATE (user-approved standard; after "Stomach Eats Itself") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in BabyMem.tsx exactly like stomach): "YOU FORGOT / BEING A / BABY" ("BABY"
//   yellow; "YOU FORGOT" = 6.5 em = 913 px at 140 px, inside maxW 0.92). White with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no
//   fade-in), THREE lines at the TOP below the watermark band (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM 0.345), eases out by HOOK_OUT
//   75, the key word punches ON "baby" (HOOK_PULSE 34). Frame 0's composition leaves room for it: BEAN's face, the polaroid and the "?" PUFF
//   sit BELOW HOOK_CLEAR_Y 0.37 in C1hook (0-75). Captions OFF 0-40 (CAP_OFF: the hook text says it), then at the bottom.
// 2 SHORT: 23.9 s, 5 shots, 4 hard cuts (151, 242, 360 under THE CLOUD WIPE, 598), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Try to remember being a baby. You can't. Nobody can."), ONE explanation ("Most people's first memory is
//   from around age three. But babies do make memories. Lots of them."), ONE twist ("Now the weird part. Scientists think your baby brain grew
//   new brain cells so fast, they rewired the memory center... and wiped the old files."), the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("baby" 34, "can't" 77, "Nobody" 109, "first memory" 168-177, "age
//   three" 204-210, "make memories" 265-272, "Lots of them" 297-308, "new brain cells" 469-483, "so fast" 491-497, "rewired" 528, "memory
//   center" 545-554, "wiped the old files" 581-598, "Follow" 632): glides >= 18 frames, eased, never a whip, never through a wall / prop /
//   character. Cuts: 151 ("Most": MEMORY LANE), 242 ("But": THE NURSERY), 360 (THE CLOUD WIPE: the baby's dream bubble swells over the frame
//   348-356, HARD CUT under full cover at 360, bursts open 362-369 onto THE MEMORY LIBRARY), 598 ("files": back in THE GARDEN for THE MEME).
//   THE LOOP: 717 flows into 0 (C5photo glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE GARDEN "golden" (shots 1 + 5 = THE LOOP: a back garden at golden hour, the LOW sun
//   from the back-right, warm rims, long shadows across the lawn, blue shade, warm haze + motes, THE SUN DISC in frame (cam pass: C5photo))
//   -> MEMORY LANE "lane" (shot 2: a winding garden path at golden hour, the sun low AHEAD down the path; a soft FOG BANK swallows the AGE 0 /
//   1 / 2 signposts, the AGE 3 sign stands in clear sun beyond it) -> THE NURSERY "nursery" (shot 3: warm late-afternoon sun through the
//   window: feathered sun patches on the floor + the playmat (never hard shafts), cool blue shade, the window shows the garden + the low sun)
//   -> THE MEMORY LIBRARY "dim" (362-371: a sleepy blue night-light library: the little MOON NIGHT-LIGHT is the visible source) -> **THE
//   TURN "Now the weird part" (371, C4lib STILL): CLUNK: the CONSTRUCTION WORK-LAMPS on their tripods SNAP ON (371-375, one tiny flicker at
//   372) and the "UNDER CONSTRUCTION" lamp sign lights up its bulbs: "construction"** (cause + effect in ONE frame) -> "golden" (598-718 =
//   frame 0: THE LOOP).
// 4 FACES one feeling per line (BEAN: total confusion at the baby photo // a blank, foggy thought // the shrug row: "nope" // [lane: no face]
//   // baby BEAN: delighted, giggling at each moment, then sleepy + dreamy // the neuron workers: busy, proud, frantic on "so fast" // the
//   squeegee bot: cheerful, oblivious // BEAN: THE MEME -> proud FOLLOW -> confused again = frame 0).
//   THE MEME ONLY at the peak (598-631, right after the wipe 574-598): "THE WHO-DIS CHIN TUCK" (memeAt): back in the garden BEAN holds the
//   baby polaroid at chest height; INSIDE the photo baby BEAN WAVES at him (a happy little wave); BEAN looks at the photo, at the LENS, back
//   at the photo (a deadpan double take), then slowly PULLS HIS HEAD BACK (a chin tuck: the head sinks ~4 % into his hoodie collar, the
//   chin doubles) while ONE eyebrow (his LEFT = screen-right) rises and HOLDS dead still, the mouth a tiny flat sideways line: a dead-serious
//   "who dis?" while the photo baby keeps waving. Round cute cartoon eyes, open + level, normal pupils; no wiggle, no smirk. New: NOT the
//   smug brow wiggle (rightear: a moving brow + a smirk), NOT the dead-inside deflate (stomach), NOT the slow clap, the statue, the secondhand
//   cringe, the mirror wink, the buffering stare, the stare-down, the staring contest, the side-eye, the nope, the jaw drop; no wink.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; here a LONG-SLEEVED mustard-yellow cardigan (cuffs
// at both wrists) over a white tee, teal trousers, white sneakers; the BABY POLAROID in his hand); BABY BEAN (shot 3 + inside every baby
// photo: a wholesome tiny bean in a FULL one-piece ROMPER (long sleeves, covered legs + feet; pastel mint with a duck patch), a soft single
// HAIR CURL on top, a tiny red nose, big cute eyes, a RATTLE in his hand (never a bottle); ONLY ever SITTING on the PLAYMAT; never without
// clothes, no diapers, no bath, no feeding); THE SHRUG ROW (shot 1: three generic adult beans "f0" / "f1" / "f2" (different hair + long-
// sleeved tops), each holding their own baby polaroid); THE PUPPY (shot 3: a round cartoon puppy, sitting, wagging; NO tongue); THE NEURON
// WORKERS (shot 4: four tiny round lilac worker beans "n0".."n3" in yellow hard hats + little tool belts drawn as a BAND at the CHEST
// (never at the hips), each with a soft glowing star on the hat front); THE SQUEEGEE BOT (shot 4: a cute round hover-bot (a dome body,
// two dot-eyes on a screen face, a soft rubber squeegee blade held flat at ITS FACE height on two short stubby arms), cheerful). No logos,
// brands, real people or platform UI. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright middle finger; blends + flips included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Points
// (none planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder height. Every hand is OPEN, a GRIP (the
// polaroid, the FOLLOW pole, the baby's rattle: all at CHEST height or above), a "HUH?" palm (an open palm up at chest height), a SHRUG
// (open palms up at SHOULDER height), a WAVE (the photo baby, at shoulder height) or a REST at the sides. Arms SHORT and BENT, with SLEEVES
// (clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm; no long tan arm curves). Hands NEVER pass in front of anyone's lower belly,
// hips or crotch; transitions travel at CHEST HEIGHT or above; NO hands in laps (the baby's hands stay at his chest: the rattle, the clap).
// NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height (the FOLLOW pole: chest height; the rattle: chest height, a
// round head on a short chunky grip; no levers, no handles, no magnifiers, no telescopes, no binocular straps, no wands: the lamps, the
// cabinet, the shelves and the bot run by themselves). THE BABY RULES: baby BEAN is ALWAYS in his full romper, ALWAYS sitting on the
// playmat (or inside a photo), never undressed, no diapers, no bath, no feeding, no crying; no adult touches him in this short. No
// character directly behind another's hips. No tube / worm / tendril / cable / ribbon fx anywhere: BRAIN CELLS are cute glowing STAR /
// SPROUT shapes POPPING UP (round pops, never strands, never connecting lines); MEMORY FILES are colourful FOLDERS + POLAROIDS; "WIPING"
// = the cute squeegee bot sweeping polaroids BLANK (white), never shredding, never fire, never tearing. No brain anatomy: THE MEMORY LIBRARY
// is a cosy PLACE (a round library room) reached through the baby's DREAM BUBBLE (THE CLOUD WIPE), never by zooming into a head. No tongue
// anywhere (open mouths are dark plum with NO pink lower fill; the puppy too). No nose-picking. Eyes stay CUTE CARTOON EYES (never
// bloodshot, veiny, pin-pupil or realistic; simple cartoon lids with a few lashes; no eyeball close-ups; BEAN's confused "squint" = knitted
// brows + the lower lids pushed up a little: still round, never sleepy half-lids). Arms never cross faces. Faces are never cropped. Signs
// have poles (AGE 0-3 signposts, FOLLOW, the MEMORIES board on its two posts, the UNDER CONSTRUCTION sign on its two legs); wall plates hang
// on brackets. Labels >= 6 % of the frame height and READABLE ON their key word ("AGE 3" 204-210, "MEMORIES" 272, "MEMORY CENTER" 545):
// SETTLED (no scaling, no motion) on the key-word frame. No partial words at the frame edges. Slates / labels appear only after the camera
// LANDS, never over a face. Nobody enters half-cropped on a hold.
// Watermark + captions + the hook text on (BabyMem.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft
// lines (window light = FEATHERED patches; work-lamp light = feathered pools + a soft bloom). No floating box sets (THE GARDEN + MEMORY
// LANE reach hedges, trees, far hills + sky; THE NURSERY + THE LIBRARY are CLOSED rooms). Every set has a VISIBLE light source (THE SUN DISC
// in the garden (cam pass: C5photo) + low ahead in the lane; the sun in the nursery window; the moon night-light, then THE WORK-LAMPS in the
// library).
// World units metres. PLACES (separate world offsets):
//   GARDEN (0,0,0)      THE GARDEN (shots 1 + 5 = THE LOOP): a back garden at golden hour: BEAN standing on the lawn, a curved flower border,
//                       a low clipped hedge + a little garden shed + a big round apple tree behind, the far tree line + hills under the
//                       low sun (back-right). THE SHRUG ROW stands on the lawn to BEAN's RIGHT (screen-LEFT, out of C1hook's frame).
//   LANE (500,0,0)      MEMORY LANE (shot 2): a winding gravel garden path between low lavender edges, receding into the distance; four
//                       wooden SIGNPOSTS on the path's left: "AGE 0", "AGE 1", "AGE 2" swallowed by a soft white FOG BANK, then "AGE 3"
//                       in clear warm sun beyond it, a little BIRTHDAY memory bubble over it; the sun low ahead.
//   NURSERY (1000,0,0)  THE NURSERY (shot 3): a cosy sunny nursery (a CLOSED room): a round star PLAYMAT in the middle, baby BEAN sitting on
//                       it, a block tower, a rubber duck, a puppy; the MEMORIES filing cabinet (back-right) with its "MEMORIES" board on
//                       posts; a window (back wall) with the garden + the low sun; a crib + shelves + a mobile as dressing.
//   LIBRARY (1500,0,0)  THE MEMORY LIBRARY (shot 4): a cosy round library room inside the baby brain (a CLOSED room, NO anatomy: a lilac dome
//                       ceiling with painted stars): three tall SHELF units along the back wall full of colourful FOLDERS + POLAROIDS,
//                       the "MEMORY CENTER" plate over the middle unit, two CONSTRUCTION WORK-LAMPS on tripods, the "UNDER CONSTRUCTION"
//                       lamp sign on its legs, a moon NIGHT-LIGHT on a side table, a soft rug; the neuron workers + the squeegee bot.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 718;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1148800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const GARDEN: V3 = [0, 0, 0];
export const LANE: V3 = [500, 0, 0];
export const NURSERY: V3 = [1000, 0, 0];
export const LIBRARY: V3 = [1500, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = GARDEN;
export const PARK: V3 = GARDEN;
export const STOP: V3 = GARDEN;
export const PLAZA: V3 = GARDEN;
export const ROOF: V3 = GARDEN;
export const PROM: V3 = GARDEN;

/** THE HOOK TEXT (lead overlay, BabyMem.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3 lines at
 *  HOOK_SIZE px @1080). BEAN's face, the polaroid + THE "?" PUFF (C1hook) sit below HOOK_CLEAR_Y while it shows. The key word punches ON
 *  "baby" (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["YOU FORGOT", "BEING A", "*BABY*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.345, HOOK_CLEAR_Y = 0.37, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [34];
/** THE PAUSE (frames, [a, b)): the silence after "Lots of them." (ends 316) before "Now the weird part" (371): the overflow settles, the
 *  baby yawns + dreams, the camera pushes into his DREAM BUBBLE, THE CLOUD WIPE (348-369, the hard cut 360 under it), the sleepy dim
 *  library; THE LAMPS SNAP ON ON 371. CAP_OFF = captions hidden 0-40 (THE HOOK: the hook text is up and says it; captions start with
 *  "You" 72). */
export const PAUSE: [number, number] = [316, 371];
export const CAP_OFF: [number, number] = [0, 70];   // (QA C3) the caption never repeats the hook's "baby."
/** THE LOOP grid: 718 frames = 8 x 89.75 EXACTLY. LOOP_N = 8 whole idle cycles per loop (CYC_P = 89.75 frames = 2.9917 s: breathing, the
 *  "?" puff's bob, motes). Every periodic idle in a looping shot (1, 5) is written as cyc(f, k) (k whole) or is still at 0 and 718. The
 *  AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 22.4375 frames = 80.22 BPM, 32 beats per loop = exactly 35900 samples per beat;
 *  frame 0 = a downbeat). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE GARDEN (golden; C1hook STILL 0-84 -> glide 84-104 -> C1row STILL 104-151) ----
  try: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: a back garden at golden hour; BEAN BIG, FULLY in frame (head to
                  //   sneakers), holding a BABY POLAROID (a white-framed instant photo of baby BEAN in his romper, the photo FACING THE
                  //   LENS, turned 3/4) in his LEFT hand at CHEST height (screen-right), his head tilted toward it, SQUINTING at it in
                  //   TOTAL CONFUSION (knitted brows, lower lids pushed up a touch, a wobbly squiggle mouth: cute, never sleepy), his
                  //   RIGHT hand an open "HUH?" palm up at chest height (screen-left); a big round "?" PUFF (a soft white cloud puff with
                  //   a bold ink "?") above his head SCREEN-LEFT (hookAt.q / thoughtAt.q). Face, polaroid + puff below the hook text.
                  //   Motion from frame 1 (the puff bobs, the squint tightens a touch, breathing, motes)
  baby: 34,       // "...being a BABY.": the hook key word punches; BEAN turns the polaroid a little more toward the lens (24-34: SETTLED on
                  //   34: the photo baby readable), a tiny head-tilt the other way
  you: 72,        // "You CAN'T.": the "?" puff SWELLS into a THOUGHT BUBBLE (72-77, settled ON 77) full of grey TV STATIC + FOG (thoughtAt:
  cant: 77,       //   soft animated snow, a few blank white polaroid frames drifting in the fog, NO picture): BEAN's face goes blank (a
                  //   flat dot-eyed stare, mouth a small "o"); the bubble pops away (98-104) as the camera glides out (84-104)
  nobody: 109,    // "NOBODY can.": (C1row: BEAN + THE SHRUG ROW, three generic adult beans standing side by side on the lawn to his right
  can: 121,       //   (screen-left), spaced, never behind each other) EVERYONE SHRUGS AT ONCE, SETTLED ON 109 (rowAt.shrug 102-109: each
                  //   holds their own baby polaroid up at SHOULDER height in one hand, photo to the lens, the other an open palm up at
                  //   shoulder height, shoulders up, an "eh" mouth); BEAN shrugs with them (hookAt.shrug); a tiny synced bounce ON 121
  // ---- shot 2 MEMORY LANE (HARD CUT 151 "Most"; C2fog STILL 151-180 -> glide 180-200 -> C2age3 STILL 200-242; "lane") ----
  most: 151,      // "Most people's FIRST MEMORY is from...": a winding garden path receding at golden hour; three wooden signposts on its
  first: 168,     //   left: "AGE 0" (nearest), "AGE 1", "AGE 2" sinking into a soft white FOG BANK, each with a BLANK fogged polaroid pinned
  memory: 177,    //   to its post (laneAt.fog); ON "first memory" 168-177 the fog far down the path PARTS a little and a warm golden GLOW
                  //   shines through (laneAt.part / glow: the first memory, ahead); the camera then glides down the path BESIDE the signs
                  //   (180-200, on the path's right, never through a sign or the fog's solid-looking core)
  age: 204,       // "around AGE THREE.": out of the fog: the "AGE 3" signpost in clear warm sun (SETTLED, still camera from 200), THE SUN
  three: 210,     //   DISC low ahead beside it; a BIRTHDAY MEMORY BUBBLE pops above the sign SETTLED ON 210 (cakeAt: a round memory bubble
                  //   with a birthday CAKE with three candles + a tiny party hat; settleAt), its polaroid on the post is the only one with
                  //   a picture (the cake); confetti dots 210-226
  // ---- shot 3 THE NURSERY (HARD CUT 242 "But"; C3mat STILL 242-322 -> the PUSH (RIDE) 322-360 into the dream bubble, THE CLOUD WIPE
  //      348-369 with the HARD CUT 360 under it; "nursery") ----
  but: 242,       // "But BABIES do MAKE MEMORIES.": a cosy sunny nursery; BABY BEAN (romper, hair curl, rattle at his chest) SITTING on the
  babies: 248,    //   round star playmat, delighted; three MOMENTS, each POPS A GLOWING POLAROID that flies (an eased arc, a little spin) into
  do: 259,        //   the open top drawer of the "MEMORIES" FILING CABINET (back-right; memFlight): (1) the BLOCK TOWER boings up taller
  make: 265,      //   (toyAt.tower 246-254), baby claps at his chest (babyAt.clap) -> polaroid 1 (flash 252, lands 262); (2) the RUBBER
  memories: 272,  //   DUCK squeaks + hops (toyAt.duck ON 258) -> polaroid 2 (flash 258, lands 268); (3) the PUPPY wags + does a happy hop
                  //   (puppyAt 262-270), baby giggles -> polaroid 3 (flash 264, lands ON 272): THE DRAWER SLAMS shut ON 272 (memAt.slam),
                  //   the "MEMORIES" board on its posts bounces once + settles BEFORE 272 (memAt.board)
  lots: 297,      // "LOTS OF THEM.": polaroid after polaroid (memFlight 4..11, quick, from all over the mat) zips into the cabinet 284-296;
  of: 305,        //   it can't hold them: ON 297 the drawers POP OPEN and an OVERFLOW CASCADE of colourful polaroids fountains out (memAt
  them: 308,      //   .overflow 297-316: overflowAt(i): ~24 polaroids arc out + flutter down onto the floor round the cabinet, settled by
                  //   318), baby laughs + claps; the cabinet wobbles (memAt.wobble)
  pause: 316,     // THE PAUSE (316-371): the pile settles; baby YAWNS (a small round dark-plum mouth, no tongue: 318-330), his eyes go
                  //   dreamy (soft happy closed arcs: a cartoon doze, NEVER half-lids), and a DREAM BUBBLE floats up beside his head
                  //   screen-right (dreamAt 322-332: the same cloud as the thought bubbles) showing a tiny cosy LIBRARY of polaroid shelves;
                  //   the camera PUSHES into it (322-360, RIDE), THE CLOUD WIPE (ov_cloud.tsx, cloudAt): the bubble swells over the frame
                  //   348-356, FULL COVER 356-362 with the HARD CUT 360 under it, BURSTS open 362-369 onto THE MEMORY LIBRARY in its sleepy
                  //   "dim" look (the moon night-light glowing, the shelves full + calm)
  // ---- shot 4 THE MEMORY LIBRARY (HARD CUT 360 under the cloud; C4lib STILL 360-500 -> glide 500-518 -> C4center STILL 518-598;
  //      "dim" -> "construction" 371-375) ----
  now: 371,       // "NOW the weird part.": CLUNK: the two CONSTRUCTION WORK-LAMPS on their tripods SNAP ON (libAt.lamps 371-375: one tiny
  weird: 380,     //   flicker at 372, never a strobe) and the "UNDER CONSTRUCTION" lamp sign lights its bulbs (a slow chase from 375: libAt
                  //   .uc); bright warm work light floods the library ("construction")
  scientists: 417,// "Scientists think your BABY BRAIN grew...": the four NEURON WORKERS (tiny lilac beans, yellow hard hats with a glowing
  baby2: 446,     //   star) march in from both sides (workerAt 417-445, spaced, never behind each other), set down, look around
  new: 469,       // "NEW BRAIN CELLS SO FAST,": the workers start POPPING NEW BRAIN CELLS: cute glowing STAR / SPROUT cells pop up out of
  brain2: 475,    //   the floor + the shelves with a "pop" (cellPop(i, f): each scales in from 0 with an overshoot + a glow ring, then
  cells: 483,     //   twinkles), first one by one (469-483), then FASTER AND FASTER (cellsAt.density / rate: "so fast" 491-497: a frantic
  so: 491,        //   pop-pop-pop burst everywhere, the workers zipping between spots with speed lines (workerAt.zip)), the polaroids on
  fast: 497,      //   the shelves start to jiggle (shelfAt.jiggle); ~60 cells by 505
  they: 521,      // "they REWIRED the MEMORY CENTER...": (glide 500-518 -> C4center: the middle shelf unit + the "MEMORY CENTER" plate) THE
  rewired: 528,   //   SHELVES REARRANGE: the shelf rows SLIDE sideways like a sliding puzzle, alternate rows opposite ways (shelfAt.dx
  memory2: 545,   //   520-536, a satisfying clack ON 528 as the rows lock into new places), polaroids + folders all shuffled; ON "memory
  center: 554,    //   center" 545 the "MEMORY CENTER" plate (there all along, unlit) LIGHTS UP its bulbs (centerAt.glow, settled ON 545)
  and: 574,       // "and WIPED THE OLD FILES.": THE SQUEEGEE BOT hovers in (574-581) and WIPES the old polaroids on the middle unit BLANK
  wiped: 581,     //   (wipeAt: it sweeps row by row, top -> bottom, a big squeaky swish per row 581-597; every polaroid it passes turns
  old: 592,       //   plain white (blankAt), the folders fade to plain cream); the bot beams, proud; the last row goes blank by 597 ->
  files: 598,     //   HARD CUT 598
  // ---- shot 5 THE MEME + FOLLOW + THE LOOP (HARD CUT 598 "files"; C5photo STILL 598-680 -> glide 680-704 -> C1hook STILL 704-718) ----
  meme: 598,      // THE MEME "THE WHO-DIS CHIN TUCK" (598-631; memeAt): back in THE GARDEN (waist-up), BEAN holds the baby polaroid in his
                  //   LEFT hand at chest height, the photo to the lens; INSIDE IT photo-baby WAVES at him (memeAt.wave from 600); BEAN
                  //   looks at the photo (598-604), at the LENS (606-610), back at the photo (610-614): the deadpan double take; then the
                  //   slow CHIN TUCK (614-622) + ONE brow up (his LEFT, screen-right) HELD, a tiny flat sideways mouth; dead still to 631
                  //   while the baby keeps waving; the music stops for a record scratch
  follow: 632,    // "FOLLOW for more weird body FACTS.": his face relaxes into a grin; the FOLLOW sign pops up in his RIGHT fist (632-638:
  facts: 669,     //   the pole at CHEST height, the board beside his head SCREEN-LEFT), the polaroid still in his LEFT hand at chest height;
                  //   a proud nod (646-660); blink 652
  loop: 680,      // THE LOOP: the sign POOFs (682-690: the WHOLE sign + pole shrink uniformly into puffs), the camera glides back to C1hook
                  //   (680-704); he looks back at the photo, his RIGHT hand opens into the "HUH?" palm (688-700), the confused squint
                  //   returns (692-704), the "?" puff pops back above his head (704-712) = frame 0
  end: 718,
} as const;

export type Look = "golden" | "lane" | "nursery" | "dim" | "construction";
export type Place = "garden" | "lane" | "nursery" | "library";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 151, look: "golden", place: "garden", light: "golden" },      // THE GARDEN: "Try to remember being a baby. You can't. Nobody can." (0-132)
  { id: 2, a: 151, b: 242, look: "lane", place: "lane", light: "golden" },        // MEMORY LANE (HARD CUT): "Most people's first memory is from around age three." (151-223)
  { id: 3, a: 242, b: 360, look: "nursery", place: "nursery", light: "golden" },  // THE NURSERY (HARD CUT): "But babies do make memories. Lots of them." (242-316) + THE PAUSE + the push + THE CLOUD WIPE
  { id: 4, a: 360, b: 598, look: "dim", place: "library", light: "golden" },      // THE MEMORY LIBRARY (HARD CUT under the cloud): "Now the weird part ... wiped the old" (371-597); dim -> construction 371-375
  { id: 5, a: 598, b: 718, look: "golden", place: "garden", light: "golden" },    // THE MEME + FOLLOW + THE LOOP (HARD CUT): "files. Follow for more weird body facts." (598-683)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 360 is hidden under THE CLOUD WIPE overlay) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["dim", "construction", 371, 375, "library"],   // THE TURN "Now the weird part": the CONSTRUCTION WORK-LAMPS snap on
];
/** shots that share another shot's (frozen) sun: THE LOOP (5 == 1) */
export const SUN_FROM: Record<number, number> = { 5: 1 };
export const CUTS = [151, 242, 360, 598];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (5) share the garden + the hook camera; THE LOOP: endAt at 718 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 5;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every garden shot (1, 5) */
export const inGarden = (id: number) => inPlace(id, "garden");
export const inLane = (id: number) => inPlace(id, "lane");
export const inNursery = (id: number) => inPlace(id, "nursery");
export const inLibrary = (id: number) => inPlace(id, "library");
/** (kit compat) */
export const inPark = inGarden;
export const inProm = inGarden;
export const inStop = inGarden;
export const inPlaza = inGarden;
export const inRoof = inGarden;
export const inStreet = inGarden;
/** which 3D layer BabyMem.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 89.75 frames) */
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
// ---------------- BEAN's BODY CONTRACT (the buzz / name / itch / chills / blink BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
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
 *  ring + little CURLED, the THUMB visible along the side), the hand in 3/4, at chest / shoulder height. Every hand is OPEN, a GRIP (BEAN's
 *  POLAROID at chest height, the FOLLOW pole at CHEST height, the shrug row's polaroids at SHOULDER height, baby BEAN's rattle at his chest),
 *  a "HUH?" palm (an open palm up at chest height), a SHRUG (open palms up at shoulder height), a WAVE (the photo baby, inside the photo) or
 *  a REST at the sides, blended PER JOINT (all curls together). NO hand at the crotch, lap, hip-front or belly; every grip at CHEST height
 *  or above. Every
 *  twist through edge-on goes through cast.ts `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two
 *  far-apart solutions: no flips). Arms never tangle or cross a face (BEAN, frame 0: the polaroid in his LEFT hand at chest height
 *  (screen-right), his RIGHT hand the "HUH?" palm at chest height; the FOLLOW pole in his RIGHT fist at chest height, the board SCREEN-LEFT
 *  of his head; the shrug: both hands at shoulder height beside the head, never in front of the face). */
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
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 (the WHOLE thing scales uniformly about its grip) */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE GARDEN (local to GARDEN; shots 1 + 5). A back garden at golden hour (lawn top GROUND_Y): a curved FLOWER BORDER behind BEAN
 *  (BORDER_Z), a low clipped HEDGE further back (HEDGE_Z), a little garden SHED (SHED_C) + a big round apple TREE (TREE_C) screen-left, the
 *  far tree line + soft hills under the low sun. BEAN STANDS at BEAN_L (his soles; facing +z = the lens, turned BEAN_YAW a touch toward
 *  screen-right = toward his polaroid), his head at ~BEAN_HEAD (cast draws it exactly). THE BABY POLAROID (cast) is PHOTO_W x PHOTO_H (the
 *  white frame; the picture a square inside it, the thick bottom margin blank: NO writing). THE "?" PUFF (fx) floats above his head SCREEN-
 *  LEFT at QPUFF_C (QPUFF_R); on "can't" it swells into THE STATIC THOUGHT BUBBLE (fx) at THOUGHT_C (THOUGHT_R). THE SHRUG ROW stands on the
 *  lawn at ROW_X (x, local; soles z ROW_Z), spaced 0.75 m, out of C1hook's frame (screen-left of it). The low sun at GARDEN_SUN_BEARING / EL
 *  (back-right: warm rims on the screen-right edges, long shadows toward camera-left; THE SUN DISC in frame in C5photo (cam pass), never
 *  behind a face, the polaroid, the FOLLOW board, the "?" puff, the hook letters or the watermark corner). */
export const BEAN_L: V3 = [0, GROUND_Y, 0.1], BEAN_YAW = 0.1;
export const BEAN_HEAD: V3 = [0, 1.32, 0.12];
export const PHOTO_W = 0.2, PHOTO_H = 0.24;
export const QPUFF_C: V3 = [-0.34, 1.74, 0.18], QPUFF_R = 0.13;
export const THOUGHT_C: V3 = [-0.36, 1.8, 0.18], THOUGHT_R = 0.24;
export const ROW_X = [-1.1, -1.85, -2.6], ROW_Z = 0.1, ROW_N = 3;
export const BORDER_Z = -1.6, HEDGE_Z = -2.6;
export const SHED_C: V3 = [-3.3, GROUND_Y, -3.6], TREE_C: V3 = [-4.6, GROUND_Y, -4.4];
export const GARDEN_SUN_BEARING = 280, GARDEN_SUN_EL = 6;
/** (kit compat) */
export const PARK_SUN_BEARING = GARDEN_SUN_BEARING, PARK_SUN_EL = GARDEN_SUN_EL;

/** MEMORY LANE (local to LANE; shot 2). A winding gravel garden path (LANE_PATH: its centre line, soles height GROUND_Y, LANE_W wide)
 *  between low lavender edges, receding toward -z. FOUR wooden SIGNPOSTS stand on the path's LEFT edge at AGE_SIGNS[i] (the post foot; the
 *  board centre AGE_BOARD_Y up, AGE_BOARD_W x AGE_BOARD_H, the board text AGE_TEXT[i]), each with a POLAROID pinned to its post at
 *  AGE_PHOTO_Y (blank + fogged for 0-2; the birthday cake for AGE 3). THE FOG BANK (lightfx) fills z FOG_Z0..FOG_Z1 (round, soft, low:
 *  the AGE 0 board readable through a thin veil, AGE 1 + 2 sinking deeper; never a hard edge), AGE 3 stands in CLEAR SUN beyond it; the
 *  first-memory GLOW (lightfx) shines through the parting fog at FIRST_GLOW_C (168-177). THE BIRTHDAY MEMORY BUBBLE (fx) pops at CAKE_C
 *  (CAKE_R). The sun low AHEAD (LANE_SUN_BEARING / EL: THE SUN DISC framable in C2age3, never behind the AGE 3 board or the cake bubble). */
export const LANE_PATH: V3[] = [[0.1, GROUND_Y, 4.5], [0.25, GROUND_Y, 1.5], [-0.05, GROUND_Y, -1.0], [0.3, GROUND_Y, -3.6], [0.05, GROUND_Y, -6.4], [0.3, GROUND_Y, -10]];
export const LANE_W = 1.1;
export const AGE_SIGNS: V3[] = [[-0.82, GROUND_Y, 0.5], [-0.72, GROUND_Y, -1.7], [-0.78, GROUND_Y, -3.9], [-0.88, GROUND_Y, -6.4]];
export const AGE_TEXT = ["AGE 0", "AGE 1", "AGE 2", "AGE 3"];
export const AGE_BOARD_Y = 1.3, AGE_BOARD_W = 0.66, AGE_BOARD_H = 0.3, AGE_PHOTO_Y = 0.92;
export const FOG_Z0 = 1.6, FOG_Z1 = -5.0;
export const FIRST_GLOW_C: V3 = [-0.5, 1.3, -6.7];
export const CAKE_C: V3 = [-0.88, 1.96, -6.4], CAKE_R = 0.26;
export const LANE_SUN_BEARING = 245, LANE_SUN_EL = 7;

/** THE NURSERY (local to NURSERY; shot 3): a cosy sunny nursery (a CLOSED room: floor GROUND_Y, x NU_X0..NU_X1, back wall NU_BACK_Z, front
 *  wall NU_FRONT_Z behind every camera, ceiling NU_CEIL; soft cream walls with a pastel star frieze, a warm wood floor). THE WINDOW on the
 *  back wall (WINDOW_C, WINDOW_W x WINDOW_H: the garden + the low sun disc outside). THE PLAYMAT (MAT_C, radius MAT_R: a round soft mat
 *  with stars). BABY BEAN SITS on it at BABY_L (cast scale BABY_SC; head ~BABY_HEAD). THE BLOCK TOWER (BLOCKS_C), THE RUBBER DUCK (DUCK_C),
 *  THE PUPPY (PUPPY_L, PUPPY_SC, sitting). THE MEMORIES FILING CABINET (CABINET_C = its base centre, CAB_W x CAB_H x CAB_D, CAB_DRAWERS
 *  drawers; the polaroids land in its top drawer at CAB_SLOT) with THE "MEMORIES" BOARD on two short posts on its top (MEM_BOARD_C,
 *  MEM_BOARD_W x MEM_BOARD_H). THE DREAM BUBBLE (fx) floats at DREAM_C (DREAM_R) and projects to ~DREAM_SCR in C3in (THE CLOUD WIPE grows
 *  from there). A crib (CRIB_C) + low shelves + a hanging star mobile as dressing. Key: the window sun (NURSERY_SUN_BEARING / EL). */
export const NU_X0 = -2.8, NU_X1 = 2.8, NU_BACK_Z = -2.6, NU_FRONT_Z = 6.0, NU_CEIL = 2.8;
export const WINDOW_C: V3 = [0.35, 1.45, NU_BACK_Z], WINDOW_W = 1.3, WINDOW_H = 1.1;
export const MAT_C: V3 = [-0.15, GROUND_Y, -0.55], MAT_R = 0.8;
export const BABY_L: V3 = [-0.15, GROUND_Y, -0.5], BABY_SC = 0.55, BABY_HEAD: V3 = [-0.15, 0.5, -0.45];
export const BLOCKS_C: V3 = [-0.72, GROUND_Y, -0.32], DUCK_C: V3 = [0.36, GROUND_Y, -0.22];
export const PUPPY_L: V3 = [0.82, GROUND_Y, -0.78], PUPPY_SC = 0.5;
export const CABINET_C: V3 = [1.75, GROUND_Y, -1.85], CAB_W = 0.62, CAB_H = 1.15, CAB_D = 0.5, CAB_DRAWERS = 3;
export const CAB_SLOT: V3 = [CABINET_C[0], 0.98, CABINET_C[2] + CAB_D / 2 + 0.02];
export const MEM_BOARD_C: V3 = [CABINET_C[0], 1.52, CABINET_C[2] + 0.05], MEM_BOARD_W = 0.82, MEM_BOARD_H = 0.26;
export const DREAM_C: V3 = [0.2, 0.98, -0.4], DREAM_R = 0.2;
export const DREAM_SCR: [number, number] = [0.5, 0.45];
export const CRIB_C: V3 = [-2.0, GROUND_Y, -1.9];
export const NURSERY_SUN_BEARING = 282, NURSERY_SUN_EL = 24;

/** THE MEMORY LIBRARY (local to LIBRARY; shot 4): a cosy ROUND library room (a CLOSED room: floor GROUND_Y, x LB_X0..LB_X1, back wall
 *  LB_BACK_Z, front wall LB_FRONT_Z behind every camera, ceiling LB_CEIL under a lilac DOME with painted stars; NO anatomy: no folds, no
 *  pink brain texture). THREE SHELF UNITS along the back wall (centres SHELF_X, SHELF_W wide x SHELF_H tall, front face at SHELF_Z):
 *  SHELF_ROWS rows (row r's shelf board at SHELF_Y0 + r * SHELF_ROW_H) x SHELF_SLOTS slots each, every slot a colourful FOLDER or a
 *  POLAROID (slotItem; slotPt gives its centre; body's). THE "MEMORY CENTER" PLATE on brackets over the middle unit (CENTER_PLATE_C,
 *  CENTER_PLATE_W x CENTER_PLATE_H, with rim bulbs). TWO CONSTRUCTION WORK-LAMPS on tripods (WORKLAMPS = the feet; the lamp head at
 *  WORKLAMP_Y, aimed at the shelves). THE "UNDER CONSTRUCTION" LAMP SIGN on its two legs (UC_C = the feet centre; the board centre UC_Y up,
 *  UC_W x UC_H, a row of bulbs round it). THE MOON NIGHT-LIGHT on a little side table (NIGHTLIGHT_C). THE NEURON WORKERS walk on the rug at
 *  WORKER_Z; THE NEW BRAIN CELLS pop inside CELL_BOX ([x0, x1, y0, y1, z0, z1]); THE SQUEEGEE BOT hovers in front of the middle unit
 *  (wipeAt.bot). Key: the work-lamps (LIB_KEY_BEARING / EL). */
export const LB_X0 = -3.4, LB_X1 = 3.4, LB_BACK_Z = -3.0, LB_FRONT_Z = 7.0, LB_CEIL = 4.4;
export const SHELF_X = [-1.75, 0, 1.75], SHELF_W = 1.5, SHELF_H = 2.7, SHELF_D = 0.4, SHELF_Z = LB_BACK_Z + 0.42;
export const SHELF_ROWS = 4, SHELF_SLOTS = 4, SHELF_Y0 = 0.35, SHELF_ROW_H = 0.58, SLOT_W = SHELF_W / SHELF_SLOTS;
export const CENTER_PLATE_C: V3 = [0, 3.3, LB_BACK_Z + 0.5], CENTER_PLATE_W = 2.0, CENTER_PLATE_H = 1.0;
// (QA A3) BOTH work-lamps stand on the library's LEFT (both in C4lib ON 371, apart on screen; out of C4center), heads aimed 3/4 OUT
// into the room toward the lens (WORKLAMP_AIM): the lit lens discs + blooms are the visible cause of THE TURN
export const WORKLAMPS: V3[] = [[-1.75, GROUND_Y, -0.2], [-3.0, GROUND_Y, -2.1]], WORKLAMP_Y = 2.3, WORKLAMP_AIM: V3 = [0.5, 1.2, 3.5];
export const UC_C: V3 = [-2.15, GROUND_Y, 0.7], UC_W = 1.3, UC_H = 0.42, UC_Y = 1.15;
export const NIGHTLIGHT_C: V3 = [2.75, 0.95, -1.3];
export const WORKER_Z = -1.55, WORKER_SPOTS = [-1.6, -0.55, 0.55, 1.6], NEURON_N = 4, WORKER_SC = 0.55;
export const CELL_BOX = [-2.7, 2.7, 0.3, 3.1, -2.45, -1.0];
export const LIB_KEY_BEARING = 100, LIB_KEY_EL = 40;

// ---------------- soles / anchors (world) ----------------
const Gd = (x: number, y: number, z: number): V3 => at(GARDEN, x, y, z);
const Ln = (x: number, y: number, z: number): V3 => at(LANE, x, y, z);
const Nu = (x: number, y: number, z: number): V3 => at(NURSERY, x, y, z);
const Lb = (x: number, y: number, z: number): V3 => at(LIBRARY, x, y, z);
/** BEAN's soles (world) in every garden shot (1, 5) */
export const beanSoles = (_id: number, _t: number): V3 => Gd(...BEAN_L);
/** a shrug-row bean's soles (world; shot 1; i 0..ROW_N-1 = "f0".."f2") */
export const rowSoles = (i: number): V3 => Gd(ROW_X[i], GROUND_Y, ROW_Z);
/** THE "?" PUFF centre + THE STATIC THOUGHT BUBBLE centre (world; shots 1 + 5) */
export const qpuffPt = (): V3 => Gd(...QPUFF_C);
export const thoughtPt = (): V3 => Gd(...THOUGHT_C);
/** an AGE signpost's BOARD centre (world; shot 2) */
export const ageSignPt = (i: number): V3 => Ln(AGE_SIGNS[i][0], AGE_BOARD_Y, AGE_SIGNS[i][2]);
/** the birthday memory bubble centre (world; shot 2) */
export const cakePt = (): V3 => Ln(...CAKE_C);
/** baby BEAN's soles (world; sitting; shot 3), the puppy's */
/** (QA B9) the card stands ON the playmat's top (0.05 above the floor): his covered legs + feet are never sunk into the mat */
export const babySoles = (): V3 => Nu(BABY_L[0], BABY_L[1] + 0.05, BABY_L[2]);
export const puppySoles = (): V3 => Nu(...PUPPY_L);
/** where the flying polaroids land (world): the cabinet's top-drawer slot */
export const cabSlotPt = (): V3 => Nu(...CAB_SLOT);
/** the "MEMORIES" board centre (world) */
export const memBoardPt = (): V3 => Nu(...MEM_BOARD_C);
/** THE DREAM BUBBLE centre (world; shot 3) */
export const dreamPt = (): V3 => Nu(...DREAM_C);
/** a shelf slot's centre (world; shot 4): u = unit 0..2 (screen-left -> right), r = row 0..SHELF_ROWS-1 (bottom -> top), s = slot 0..3 (left
 *  -> right), at rest (shelfAt.dx moves whole rows) */
export const slotPt = (u: number, r: number, s: number): V3 =>
  Lb(SHELF_X[u] - SHELF_W / 2 + (s + 0.5) * SLOT_W, SHELF_Y0 + r * SHELF_ROW_H + 0.2, SHELF_Z + 0.04);
/** THE "MEMORY CENTER" plate centre (world) */
export const centerPlatePt = (): V3 => Lb(...CENTER_PLATE_C);

// ---------------- story state (pure functions of (id, t)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 2, h = 1, o = 2) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in the meme 598-631, never at 0 / 718) */
export const BLINKS = [52, 140, 652];
/** BEAN's lids (cast: simple cartoon lids with a few lashes). l / r 0..1 closed; any = max */
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** baby BEAN's idle blinks (before the doze) + the shrug row's (one each, staggered) */
export const BABY_BLINKS = [284, 312];
export const babyBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of BABY_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };
export const ROW_BLINKS = [128, 134, 144];
/** BEAN in shot 1 (THE HOOK; values at 0 == endAt(5) at 718). squint (0..1 the confused squint: knitted brows, lower lids up a touch, a
 *  wobbly squiggle mouth: 1), photo (0..1 THE BABY POLAROID in his LEFT hand at CHEST height (screen-right), the photo to the lens: 1),
 *  turn (0..1 how far the photo is turned toward the lens: 0.6 at 0 / 718, 1 from 34 (SETTLED on "baby")), look (0..1 his eyes on the
 *  photo: 1; 0 = the lens), palm (0..1 his RIGHT hand the open "HUH?" palm up at chest height: 1), blank (0..1 the blank foggy stare on
 *  "can't" 72-102: flat dot eyes, a small "o" mouth), shrug (0..1 THE SHRUG with the row, settled ON 109: the polaroid hand rises to
 *  SHOULDER height, the RIGHT palm up at shoulder height, shoulders up, an "eh" mouth), bounce (the synced shrug bounce ON 121), tilt (rad,
 *  his head tilt toward the photo: 0.12 at 0) */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { squint: 0, photo: 0, turn: 0, look: 0, palm: 0, blank: 0, shrug: 0, bounce: 0, tilt: 0 };
  const shrug = k1(f, [[100, 0], [106, 1.08], [108, 1]]);
  return { squint: k1(f, [[0, 1], [70, 1], [74, 0]]), photo: 1, turn: k1(f, [[0, 0.6], [24, 0.6], [34, 1]]), look: k1(f, [[0, 1], [70, 1], [74, 0]]),
    palm: k1(f, [[0, 1], [96, 1], [102, 0]]), blank: k1(f, [[72, 0], [76, 1], [96, 1], [102, 0]]), shrug, bounce: wob(f, 121, 1, 5),
    tilt: k1(f, [[0, 0.12], [24, 0.12], [34, -0.06], [70, -0.06], [76, 0]]) };
};
/** THE "?" PUFF + THE STATIC THOUGHT BUBBLE (fx; shots 1 + 5): q (0..1 scale of the "?" puff above his head SCREEN-LEFT: 1 at 0 / 718; it
 *  morphs into the bubble 72-76), on (0..1 scale of the STATIC THOUGHT BUBBLE: swells 72-77, SETTLED ON "can't" 77, pops away 98-104),
 *  static (frames: the TV-snow phase; snow changes on 2s, never a per-frame strobe), bob (loop-safe -1..1 drift, cycSin), pop (0..1 the
 *  filled poof as the bubble bursts 98-104). Shot 5: q pops back 704-712 (= frame 0). */
export const thoughtAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { q: 0, on: 0, static: 0, bob: 0, pop: 0 };
  if (id === 1) return { q: f < 72 ? 1 : popOut(f, 72, 76), on: f < 98 ? k1(f, [[72, 0], [75, 1.1], [77, 1]]) : popOut(f, 98, 103),
    static: Math.floor(f / 2) * 2, bob: cycSin(f, 1), pop: f >= 98 && f < 105 ? smooth((f - 98) / 6) : 0 };
  if (id === 5) return { ...Z, q: f >= 704 ? k1(f, [[704, 0], [709, 1.1], [712, 1]]) : 0, bob: cycSin(f, 1) };
  return Z;
};
/** THE SHRUG ROW (cast; shot 1; i 0..2 = "f0" / "f1" / "f2", rowSoles(i)): on (1), photo (1: their own baby polaroid in one hand at CHEST
 *  height, photo to the lens; rises to SHOULDER height with the shrug), shrug (0..1 EVERYONE AT ONCE, settled ON "Nobody" 109: open palm up
 *  at shoulder height, shoulders up, an "eh" mouth), bounce (the synced bounce ON 121), look (-1..1 a glance along the row to BEAN 112-120,
 *  back to the lens) */
export const rowAt = (id: number, t: number, i: number) => {
  const f = t * FPS;
  if (id !== 1) return { on: 0, photo: 0, shrug: 0, bounce: 0, look: 0 };
  return { on: 1, photo: 1, shrug: k1(f, [[100 + i, 0], [106, 1.08], [108, 1]]), bounce: wob(f, 121, 1, 5), look: k1(f, [[111, 0], [115, 1], [124, 1], [130, 0]]) };
};
/** MEMORY LANE (lightfx draws the fog + the glow; body / props the signs; shot 2): fog (0..1 the fog bank's density: 1), part (0..1 the fog
 *  PARTS a little along the path on "first memory" 164-172, closing a touch from 186), glow (0..1 the warm first-memory GLOW at FIRST_GLOW_C
 *  shining through: 164-170 -> 1), drift (frames: the slow fog drift phase) */
export const laneAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { fog: 0, part: 0, glow: 0, drift: f };
  return { fog: 1, part: k1(f, [[164, 0], [172, 1], [186, 1], [196, 0.6]]), glow: k1(f, [[164, 0], [170, 1]]), drift: f };
};
/** an AGE SIGNPOST (body; shot 2; i 0..3): fogK (0..1 how deep in the fog it stands: 0.45 / 0.7 / 0.9 / 0: lightfx reads it too), sway
 *  (rad, a tiny loose-board sway), photo ("blank" = a fogged empty polaroid on the post, "cake" = AGE 3's birthday photo), sun (0..1 a warm
 *  sunlit rim: AGE 3 only). The boards never pop: they are there from 151. */
export const ageSignAt = (id: number, t: number, i: number) => {
  const f = t * FPS;
  return { fogK: id !== 2 ? 0 : [0.45, 0.7, 0.9, 0][i], sway: id !== 2 ? 0 : 0.02 * Math.sin((f + 17 * i) * 0.11), photo: i === 3 ? "cake" : "blank", sun: i === 3 ? 1 : 0 };
};
/** THE BIRTHDAY MEMORY BUBBLE (fx; shot 2; CAKE_C): on (0..1 pop-in SETTLED ON "three" 210: settleAt), confetti (0..1 round confetti dots
 *  drifting 210-226), flicker (frames: the three candle flames' wobble phase) */
export const cakeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { on: 0, confetti: 0, flicker: 0 };
  return { on: settleAt(f, 210), confetti: k1(f, [[210, 0], [226, 1]]), flicker: f };
};
/** BABY BEAN (cast; shot 3; SITTING on the playmat at babySoles, BABY_SC; ALWAYS in his romper, the rattle in his RIGHT hand at chest
 *  height): look (-1 = the blocks (screen-left) .. 0 = the lens .. 1 = the duck / the puppy (screen-right) .. 2 = up at the polaroids
 *  flying to the cabinet), clap (0..1 a clap at his chest: the tower 250-256, the overflow 300-312), giggle (0..1 a giggle face: eyes happy
 *  arcs, a round open mouth (dark plum, no tongue)), shake (-1..1 a little rattle shake at chest height), bounce (0..1 a happy seated
 *  bounce), wow (0..1 delighted "ooh" at the overflow 297-310), yawn (0..1 318-330: a small round mouth, no tongue), doze (0..1 the dreamy
 *  doze from 328: eyes soft happy closed arcs, head tilting a touch: NEVER half-lids) */
export const babyAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { look: 0, clap: 0, giggle: 0, shake: 0, bounce: 0, wow: 0, yawn: 0, doze: 0 };
  if (id !== 3) return Z;
  return { look: k1(f, [[242, 0], [246, -1], [254, -1], [256, 1], [270, 1], [274, 2], [294, 2], [298, 0]]),
    clap: Math.max(k1(f, [[250, 0], [252, 1], [256, 1], [258, 0]]), k1(f, [[300, 0], [302, 1], [310, 1], [312, 0]])),
    giggle: Math.max(k1(f, [[264, 0], [267, 1], [276, 1], [282, 0]]), k1(f, [[298, 0], [302, 1], [314, 1], [318, 0]])),
    shake: f >= 258 && f < 266 ? Math.sin((f - 258) * 1.6) * smooth((266 - f) / 3) : 0, bounce: Math.max(wob(f, 252, 1, 5), wob(f, 266, 1, 5), wob(f, 300, 1, 6)),
    wow: k1(f, [[296, 0], [299, 1], [308, 1], [312, 0]]), yawn: k1(f, [[318, 0], [322, 1], [326, 1], [330, 0]]), doze: k1(f, [[326, 0], [334, 1]]) };
};
/** THE TOYS (body; shot 3): tower (0..1 the block tower BOINGS up from 3 to 5 blocks 246-254: a spring), duck (0..1 the duck's SQUEAK
 *  squash ON 258 + a hop), duckHop (m) */
export const toyAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { tower: 0, duck: 0, duckHop: 0 };
  return { tower: f < 246 ? 0 : clamp01(spring(f, 246, 0.6, 4)), duck: wob(f, 258, 1, 4), duckHop: f >= 258 && f < 266 ? 0.08 * Math.sin(((f - 258) / 8) * Math.PI) : 0 };
};
/** THE PUPPY (cast; shot 3; sitting at puppySoles, PUPPY_SC; a round cartoon puppy, floppy ears, NO tongue): wag (-1..1 the tail wag:
 *  fast + happy 262-276, gentle otherwise), hop (0..1 a happy little hop 262-270), look (0 = the baby .. 1 = the lens), doze (0..1 curls up
 *  + naps from 330) */
export const puppyAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { wag: 0, hop: 0, look: 0, doze: 0 };
  const fast = k1(f, [[260, 0], [263, 1], [276, 1], [282, 0]]);
  return { wag: Math.sin(f * (0.35 + 0.65 * fast)) * (0.4 + 0.6 * fast), hop: f >= 262 && f < 271 ? Math.sin(((f - 262) / 9) * Math.PI) : 0,
    look: k1(f, [[242, 0], [262, 0], [265, 1], [276, 1], [280, 0]]), doze: k1(f, [[330, 0], [340, 1]]) };
};
/** THE MEMORY POLAROIDS (body; shot 3): each flight [flash frame, land frame, from (LOCAL to NURSERY)]: the moment FLASHES (a soft white
 *  round flash + sparkle ring at `from`), a glowing polaroid pops out (scale from 0) and flies an eased arc (a little spin, a gentle
 *  glow) into the cabinet's open top drawer (cabSlotPt), landing on its frame. 0-2 = THE THREE MOMENTS (the tower, the duck, the puppy:
 *  the third lands ON "memories" 272); 3-10 = "Lots of them" (quick, from all over the mat, the last lands 296). */
export const MEM_FLIGHTS: [number, number, V3][] = [
  [252, 262, [BLOCKS_C[0], 0.55, BLOCKS_C[2]]], [258, 268, [DUCK_C[0], 0.3, DUCK_C[2]]], [264, 272, [PUPPY_L[0] + 0.12, 0.8, PUPPY_L[2]]],   // (QA B7) the flash pops ABOVE the puppy's head (never over it)
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((k): [number, number, V3] => [274 + 2 * k, 282 + 2 * k, [-0.7 + 1.5 * hash2(k, 31), 0.35 + 0.4 * hash2(k, 32), -0.9 + 0.6 * hash2(k, 33)]]),
];
export const memFlight = (k: number, id: number, t: number) => {
  const f = t * FPS, [f0, f1, from] = MEM_FLIGHTS[k], dst = CAB_SLOT;
  const Z = { on: 0, pos: Nu(...from), scale: 0, spin: 0, flash: 0, glow: 0, hue: k % 5 };
  if (id !== 3 || f < f0 || f >= f1 + 2) return { ...Z, flash: id === 3 ? wob(f, f0, 1, 3) : 0 };
  const u = glide((f - f0 - 1) / (f1 - f0 - 1)), lift = 0.55 * Math.sin(Math.PI * u);
  const p: V3 = [from[0] + (dst[0] - from[0]) * u, from[1] + (dst[1] - from[1]) * u + lift, from[2] + (dst[2] - from[2]) * u];
  return { on: 1, pos: Nu(...p), scale: k1(f, [[f0, 0], [f0 + 2, 1.15], [f0 + 3, 1], [f1 - 1, 1], [f1 + 1, 0.4]]), spin: 1.4 * (1 - u) * (k % 2 ? 1 : -1),
    flash: wob(f, f0, 1, 3), glow: 1 - 0.5 * u, hue: k % 5 };
};
/** THE MEMORIES CABINET (body; shot 3): count (polaroids landed so far), fill (0..1 = count / MEM_FLIGHTS.length), drawer (0..1 the top
 *  drawer OPEN: slides out 248-252, SLAMS shut 270-272, out again 276-280 for the "lots", bursts 297), slam (impact envelope ON 272), board
 *  (the "MEMORIES" board's little bounce: only on the landings 262 / 268 (settled by 271) and AFTER the slam (273+): STILL on 272), overflow
 *  (0..1 297-316: ALL drawers pop open + the cascade), wobble (the cabinet's springy wobble from 297) */
export const memAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { count: 0, fill: 0, drawer: 0, slam: 0, board: 0, overflow: 0, wobble: 0 };
  const count = MEM_FLIGHTS.filter(([, l]) => f >= l).length;
  return { count, fill: count / MEM_FLIGHTS.length, drawer: f < 291 ? k1(f, [[248, 0], [252, 1], [270, 1], [272, 0], [276, 0], [280, 1]]) : 1,
    slam: wob(f, 272, 1, 4), board: wob(f, 262, 0.6, 3) + wob(f, 268, 0.6, 3) + wob(f, 273, 1, 4), overflow: k1(f, [[292, 0], [309, 1]]),
    wobble: f < 293 ? 0 : Math.sin((f - 293) * 0.9) * Math.exp(-(f - 293) / 8) };
};
/** THE OVERFLOW CASCADE (body; shot 3; i 0..OVER_N-1): polaroid i launches from a random open drawer at 297 + 0.6 i, arcs out (a
 *  fountain, spinning) and flutters down to its resting spot on the floor round the cabinet (seeded), landed by ~318; pos (world), rot (rad
 *  about the view axis while flying; flat on the floor once landed: flat 0..1), on (0/1), hue (0..4) */
// (QA B1) the burst starts 292 so the cascade is IN FULL FLIGHT ON "Lots" 297; bigger (32 larger polaroids); low arcs that fan out
// sideways + DOWN toward the lens (never up across the "MEMORIES" board)
export const OVER_N = 32, OVER_F0 = 292, OVER_DT = 0.4;
export const overflowAt = (i: number, id: number, t: number) => {
  const f = t * FPS, f0 = OVER_F0 + OVER_DT * i, d = 10 + 5 * hash2(i, 41), u = clamp01((f - f0) / d);
  const s: V3 = [CABINET_C[0] + (hash2(i, 42) - 0.5) * 0.4, 0.45 + 0.3 * Math.floor(hash2(i, 43) * CAB_DRAWERS), CABINET_C[2] + CAB_D / 2 + 0.48];   // out of the OPEN drawers' fronts
  const a = Math.PI * (0.28 + 0.32 * hash2(i, 44)), r = 0.5 + 0.8 * hash2(i, 45);   // forward-right: away from the puppy's face
  const e: V3 = [CABINET_C[0] + Math.cos(a) * r, 0.01, CABINET_C[2] + CAB_D / 2 + 0.15 + Math.abs(Math.sin(a)) * r * 0.8];
  const y = s[1] + (e[1] - s[1]) * u + (0.15 + 0.15 * hash2(i, 46)) * Math.sin(Math.PI * Math.min(1, u * 1.1));
  return { on: id === 3 && f >= f0 ? 1 : 0, pos: Nu(s[0] + (e[0] - s[0]) * u, Math.max(0.01, y), s[2] + (e[2] - s[2]) * u),
    rot: (1 - u) * 6 * (hash2(i, 47) - 0.5), flat: smooth((u - 0.85) / 0.15), hue: i % 5 };
};
/** THE DREAM BUBBLE (fx; shot 3): on (0..1 it floats up beside baby BEAN's head SCREEN-RIGHT 322-332, a little overshoot), grow (1 -> 1.3
 *  as the camera pushes in 332-348; THE CLOUD WIPE takes over from 348), lib (0..1 the tiny cosy library of polaroid shelves inside fades in
 *  324-334), bob (-1..1 a slow drift) */
export const dreamAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { on: 0, grow: 1, lib: 0, bob: 0 };
  return { on: k1(f, [[322, 0], [328, 1.1], [332, 1]]), grow: k1(f, [[332, 1], [348, 1.3]]), lib: k1(f, [[324, 0], [334, 1]]), bob: Math.sin(f * 0.09) };
};
/** THE CLOUD WIPE (ov_cloud.tsx overlay, global frame; the hard cut 360 happens under full cover): grow (0..1 the cloud swells from the dream
 *  bubble's spot (x, y = DREAM_SCR) to cover the whole frame 348-356), burst (0..1 it bursts open into puffs flying outward 362-369), cover
 *  (0..1 how much of the frame it hides: 1 over 356-362). Outside 348-369: nothing drawn. */
export const cloudAt = (f: number) => {
  const grow = smooth((f - 348) / 8), burst = smooth((f - 362) / 7);
  const on = f >= 348 && f < 369;
  return { on, grow: on ? grow : 0, burst: on ? burst : 0, cover: !on ? 0 : f < 356 ? grow : f < 362 ? 1 : 1 - burst, x: DREAM_SCR[0], y: DREAM_SCR[1] };
};
/** THE LIBRARY's LIGHTS (body draws the fixtures; lightfx + looks light them; shot 4; matches LOOK_RAMPS): lamps (0..1 the two WORK-LAMPS:
 *  OFF until 371, CLUNK ON 371 with ONE tiny dip at 372, full from 373), uc (0..1 the "UNDER CONSTRUCTION" sign's bulbs light 373-377),
 *  chase (frames: the bulbs' slow chase phase; steps every 4 frames), night (0..1 the moon night-light: 1 -> 0.35 371-375), clunk (impact
 *  envelope ON 371: the lamp heads jolt) */
export const libAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { lamps: 0, uc: 0, chase: 0, night: 0, clunk: 0 };
  return { lamps: k1(f, [[370, 0], [371, 1], [372, 0.45], [373, 1]]), uc: k1(f, [[373, 0], [377, 1]]), chase: Math.floor(f / 4), night: k1(f, [[371, 1], [375, 0.35]]), clunk: wob(f, 371, 1, 4) };
};
/** THE NEURON WORKERS (cast; shot 4; i 0..3 = "n0".."n3", WORKER_SC; tiny lilac beans, yellow hard hats with a glowing star, a tool BAND at
 *  the chest): on, x (soles x LOCAL), z (soles z LOCAL), walk (frames: the gait phase while walking; NaN standing), pop (0..1 the "POP!"
 *  gesture: both open hands flung UP at shoulder height as a cell pops beside them), zip (0..1 the "so fast" speed-line envelope), cheer
 *  (0..1 open palms up at shoulder height: the plate lighting 545-560 + the wipe 598), look (-1 = the shelves .. 0 = the lens .. 1 = the bot).
 *  They march in 417-445 (n0 + n1 from screen-left, n2 + n3 from screen-right) to WORKER_SPOTS, POP cells 469-505 (zipping between spots
 *  491-505: fast eased hops, never a 1-frame jump), watch the shelves rearrange, cheer at the plate, watch the bot. Spaced on one line:
 *  never behind each other. */
export const workerAt = (id: number, t: number, i: number) => {
  const f = t * FPS;
  const Z = { on: 0, x: 0, z: WORKER_Z, walk: NaN, pop: 0, zip: 0, cheer: 0, look: 0 };
  if (id !== 4 || f < 415) return Z;
  const spot = WORKER_SPOTS[i], from = i < 2 ? LB_X0 + 0.3 - 0.5 * i : LB_X1 - 0.3 + 0.5 * (i - 2);
  let x = from + (spot - from) * smooth((f - 417 - 3 * i) / 26);
  if (f >= 486 && f < 506) { const k = Math.floor((f - 486) / 5), u = smooth(((f - 486) % 5) / 3.5), a = hash2(i, k + 50) - 0.5, b = hash2(i, k + 51) - 0.5; x = spot + 0.45 * (a + (b - a) * u); }
  // (QA B14) for C4center they waddle IN to a tighter line (0.75 x the spots) 506-516: every face stays in frame
  if (f >= 506) { const x0 = spot + 0.45 * (hash2(i, 54) - 0.5); x = f < 516 ? x0 + (0.66 * spot - x0) * smooth((f - 506) / 10) : 0.66 * spot; }
  const walking = (f >= 417 + 3 * i && f < 443 + 3 * i) || (f >= 506 && f < 516);
  const pops = CELL_BIRTHS.filter((b) => Math.abs(b - f) < 4 && hash2(Math.round(b * 10), 7) * NEURON_N >= i && hash2(Math.round(b * 10), 7) * NEURON_N < i + 1);
  return { on: 1, x, z: WORKER_Z + 0.08 * (i % 2), walk: walking ? f : NaN, pop: pops.length ? 1 - Math.min(...pops.map((b) => Math.abs(b - f))) / 4 : 0,
    zip: k1(f, [[488, 0], [491, 1], [503, 1], [507, 0]]), cheer: Math.max(k1(f, [[545, 0], [549, 1], [556, 1], [560, 0]]), 0), look: k1(f, [[443, 0], [450, -1], [536, -1], [544, 0], [574, 0], [580, 1]]) };
};
/** a worker's soles (world) */
export const workerSoles = (id: number, t: number, i: number): V3 => { const W = workerAt(id, t, i); return Lb(W.x, GROUND_Y, W.z); };
/** THE NEW BRAIN CELLS (body; shot 4): CELL_N cute glowing STAR / SPROUT cells. CELL_BIRTHS[i] = the frame cell i pops: the first six one by
 *  one on "new brain cells" (469-483), then FASTER AND FASTER through "so fast" (484-505). cellsAt: density (0..1 the pop-rate envelope),
 *  rate (pops in the last 4 frames), n (cells popped so far). cellPop(i): on, pos (world, seeded inside CELL_BOX: in front of the shelves,
 *  never in front of a worker's face), s (scale: pops from 0 with a 15 % overshoot over 4 frames), ring (0..1 a soft round pop ring),
 *  twinkle (-1..1 a slow loop of the glow), kind (0 = a 5-point star, 1 = a sprout star with two little leaves), hue (0..3). Never
 *  strands, never connecting lines: each cell is a separate little glowing shape. */
export const CELL_N = 64;
export const CELL_BIRTHS: number[] = Array.from({ length: CELL_N }, (_, i) => (i < 6 ? 469 + i * 2.8 : 484 + 21 * Math.pow((i - 6) / (CELL_N - 7), 0.62)));
export const cellsAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { density: 0, rate: 0, n: 0 };
  return { density: k1(f, [[466, 0], [470, 0.3], [484, 0.4], [497, 1], [505, 1], [510, 0]]), rate: CELL_BIRTHS.filter((b) => b <= f && b > f - 4).length, n: CELL_BIRTHS.filter((b) => b <= f).length };
};
export const cellPop = (i: number, id: number, t: number) => {
  const f = t * FPS, b = CELL_BIRTHS[i];
  // (QA B11) the first six ("new brain cells") pop at the FRONT of the box, spread across in clear air (never behind a worker or a shelf post)
  const pos = i < 6 ? Lb(-2.1 + 0.84 * [0, 3, 1, 5, 2, 4][i] + 0.2 * (hash2(i, 61) - 0.5), CELL_BOX[2] + (CELL_BOX[3] - CELL_BOX[2]) * (0.35 + 0.4 * hash2(i, 62)), CELL_BOX[5])
    : Lb(CELL_BOX[0] + (CELL_BOX[1] - CELL_BOX[0]) * hash2(i, 61), CELL_BOX[2] + (CELL_BOX[3] - CELL_BOX[2]) * hash2(i, 62), CELL_BOX[4] + (CELL_BOX[5] - CELL_BOX[4]) * hash2(i, 63));
  if (id !== 4 || f < b) return { on: 0, pos, s: 0, ring: 0, twinkle: 0, kind: i % 2, hue: i % 4 };
  return { on: 1, pos, s: keys(f, [[b, 0], [b + 2.5, 1.15], [b + 4, 1]])[0], ring: wob(f, b, 1, 4), twinkle: Math.sin((f - b) * 0.15 + i), kind: i % 2, hue: i % 4 };
};
/** a slot's item (body; deterministic): kind ("polaroid" | "folder"), hue (0..4) */
export const slotItem = (u: number, r: number, s: number) => ({ kind: hash2(u * 7 + r, s + 3) < 0.55 ? "polaroid" : "folder", hue: Math.floor(hash2(u + 11, r * 5 + s) * 5) });
/** THE SHELVES (body; shot 4; per unit u + row r): dx (m: THE REWIRE: alternate rows SLIDE sideways one slot (SLOT_W) like a sliding puzzle
 *  518-527 (even rows right, odd rows left: the items wrap round within the unit) and LOCK with a clack ON "rewired" 528, a tiny settle
 *  after), lock (impact envelope ON 528), jiggle (0..1 the items jiggle while the cells pop 486-506) */
export const shelfAt = (id: number, t: number, u: number, r: number) => {
  const f = t * FPS;
  if (id !== 4) return { dx: 0, lock: 0, jiggle: 0 };
  const dir = (r + u) % 2 ? -1 : 1;
  return { dx: dir * SLOT_W * (f < 518 ? 0 : f < 528 ? glide((f - 518) / 10) : 1 + 0.03 * wob(f, 528, 1, 3) * Math.sin((f - 528) * 1.5)), lock: wob(f, 528, 1, 4),
    jiggle: k1(f, [[484, 0], [490, 1], [503, 1], [508, 0]]) };
};
/** THE "MEMORY CENTER" PLATE (body; shot 4): there from 360 (unlit, readable), glow (0..1 its rim bulbs + letters light 539-544, SETTLED
 *  ON "memory center" 545), sparkle (impact envelope ON 545) */
export const centerAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { glow: 0, sparkle: 0 };
  return { glow: k1(f, [[539, 0], [544, 1]]), sparkle: wob(f, 545, 1, 6) };
};
/** THE WIPE (body draws the blanking + cast the bot; shot 4): on (0/1 the bot is in the room 572-598), bot (world: the BOT's centre: it
 *  hovers in from screen-right 572-581 to the top row's right end, then sweeps the MIDDLE unit's rows top -> bottom: row 3 right -> left
 *  581-585, row 2 left -> right 585-589, row 1 589-593, row 0 593-597), u (0..1 the overall progress 581-597), row (the row being wiped; -1
 *  before / after), swish (impact envelope at the start of each row sweep: 581, 585, 589, 593), blade (rad, the squeegee tilt into the
 *  stroke). blankAt: how WHITE a slot is (0..1): the middle unit's slots go blank the moment the blade passes them; the side units' items
 *  FADE to blank 584-597 (a soft wave from the middle out). */
export const WIPE_ROWS: [number, number][] = [[581, 585], [585, 589], [589, 593], [593, 597]];
export const wipeAt = (id: number, t: number) => {
  const f = t * FPS, rowY = (r: number) => SHELF_Y0 + r * SHELF_ROW_H + 0.24, bz = SHELF_Z + 0.32, half = SHELF_W / 2 - 0.1;
  if (id !== 4 || f < 572) return { on: 0, bot: Lb(LB_X1, rowY(3), bz), u: 0, row: -1, swish: 0, blade: 0 };
  if (f < 581) { const u = smooth((f - 572) / 9); return { on: 1, bot: Lb(2.6 + (half - 2.6) * u, rowY(3) + 0.3 * (1 - u), bz), u: 0, row: -1, swish: 0, blade: 0 }; }
  const k = Math.min(3, Math.floor((f - 581) / 4)), r = 3 - k, v = clamp01((f - WIPE_ROWS[k][0]) / 4), dir = k % 2 ? 1 : -1;
  const x = dir < 0 ? half - 2 * half * v : -half + 2 * half * v, done = f >= 597;
  return { on: 1, bot: done ? Lb(-half + 0.12 * smooth((f - 597) / 4), rowY(0), bz) : Lb(x, rowY(r), bz), u: clamp01((f - 581) / 16), row: done ? -1 : r,
    swish: Math.max(...WIPE_ROWS.map(([a]) => wob(f, a, 1, 3))), blade: done ? 0 : dir * 0.25 };
};
export const blankAt = (id: number, t: number, u: number, r: number, s: number) => {
  const f = t * FPS;
  if (id !== 4 || f < 581) return 0;
  if (u !== 1) return smooth((f - 584 - 3 * Math.abs(s - (u === 0 ? 3 : 0)) * 0.3 - (3 - r)) / 8);
  const k = 3 - r, [a] = WIPE_ROWS[k], half = SHELF_W / 2 - 0.1, sx = -SHELF_W / 2 + (s + 0.5) * SLOT_W, dir = k % 2 ? 1 : -1;
  const pass = a + 4 * clamp01(dir < 0 ? (half - sx) / (2 * half) : (sx + half) / (2 * half));
  return f < pass ? 0 : clamp01((f - pass) / 1.5);
};
/** THE MEME "THE WHO-DIS CHIN TUCK" (shot 5, 598-631; BEAN; see the header): on (0..1 598-600), look (0 = the photo .. 1 = the LENS: the
 *  double take 604-613), tuck (0..1 the slow chin tuck / head pull-back ~4 % 614-622, held to 631), brow (0..1 his LEFT brow (screen-right)
 *  up 614-619, HELD dead still), flat (0..1 the tiny flat sideways mouth 612-614 -> 631), wave (0..1 photo-baby's WAVE inside the polaroid
 *  600-628; cast draws the waving mini baby in the photo; the wave hand at shoulder height, wavePh = its phase in frames). Eyes round, open,
 *  level, normal pupils throughout. */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5) return { on: 0, look: 0, tuck: 0, brow: 0, flat: 0, wave: 0, wavePh: 0 };
  return { on: k1(f, [[598, 1], [631, 1], [636, 0]]), look: k1(f, [[598, 0], [604, 0], [607, 1], [610, 1], [613, 0]]), tuck: k1(f, [[614, 0], [622, 1], [631, 1], [636, 0]]),
    brow: k1(f, [[614, 0], [619, 1], [631, 1], [635, 0]]), flat: k1(f, [[612, 0], [614, 1], [631, 1], [634, 0]]), wave: k1(f, [[600, 0], [603, 1], [628, 1], [632, 0]]), wavePh: f };
};
/** FOLLOW + THE LOOP (shot 5; BEAN). photo (0..1 the polaroid in his LEFT hand at chest height: 1 all shot), turn (0..1 the photo turned to
 *  the lens: 1 -> 0.6 680-700), sign (0..1.08 the FOLLOW sign pops up in his RIGHT fist 632-638: the pole at CHEST height, the board beside
 *  his head SCREEN-LEFT; 0 from 690), grin (0..1 a proud grin 632-680), nod (-1..1 a little proud nod 646-660), poof (0..1 the WHOLE sign +
 *  pole shrink uniformly into puffs 682-690), look (0..1 his eyes back on the photo 680-690), palm (0..1 the RIGHT "HUH?" palm opening at
 *  chest height 688-700 -> 1 at 718), squint (0..1 the confused squint 692-704 -> 1 at 718). THE LOOP rule: at 718 every value equals hookAt
 *  at 0 (squint 1, photo 1, turn 0.6, look 1, palm 1, blank 0, shrug 0, tilt 0.12; thoughtAt q 1) and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { photo: 0, turn: 0, sign: 0, grin: 0, nod: 0, poof: 0, look: 0, palm: 0, squint: 0, tilt: 0 };
  if (id !== 5) return Z;
  const poof = k1(f, [[682, 0], [690, 1]]);
  return { photo: 1, turn: k1(f, [[598, 1], [680, 1], [700, 0.6]]), sign: f >= 690 ? 0 : k1(f, [[632, 0], [636, 1.08], [638, 1]]) * (1 - poof),
    grin: k1(f, [[632, 0], [637, 1], [678, 1], [684, 0]]), nod: f > 646 && f < 660 ? Math.sin(((f - 646) / 14) * Math.PI * 2) * 0.5 : 0, poof,
    look: k1(f, [[598, 1], [604, 1], [632, 0], [680, 0], [690, 1]]), palm: k1(f, [[688, 0], [700, 1]]), squint: k1(f, [[692, 0], [704, 1]]), tilt: k1(f, [[690, 0], [704, 0.12]]) };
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
/** "Baby Memory"'s things. BEAN: a LONG-SLEEVED mustard CARDIGAN (cuffs at both wrists, two buttons, a darker rib at the hem) over a white
 *  tee, teal trousers, white sneakers; the same head (skin, messy brown hair, red nose). THE BABY POLAROID: a white instant-photo frame (a
 *  thick blank bottom margin, NO writing), the picture: baby BEAN in his mint romper on a sky-blue background. BABY BEAN: the same bean
 *  family, a bigger head, one soft brown hair CURL, a tiny red nose, a FULL mint ROMPER (long sleeves, covered legs + feet, a yellow duck
 *  patch), a pink rattle with a sky-blue round head. THE GARDEN: a lush golden-hour lawn, a flower border (peach, coral, lilac, butter
 *  yellow), a clipped hedge, a sage-green shed, a round apple tree, peach-to-lilac sky. MEMORY LANE: warm gravel, lavender edges, honey-wood
 *  signposts with cream boards + ink letters, the fog soft white-lilac. THE NURSERY: warm cream walls, a pastel star frieze, honey floor, a
 *  sky-blue star playmat, primary-colour blocks, a yellow duck, a caramel puppy, a sky-blue filing cabinet with a cream "MEMORIES" board.
 *  THE LIBRARY: lilac walls + a deep-lilac dome with gold stars, warm wood shelves, folders + polaroids in candy colours, a cream "MEMORY
 *  CENTER" plate with gold bulbs, yellow-and-ink "UNDER CONSTRUCTION" sign, slate tripods with warm lamp heads, a butter-yellow moon
 *  night-light; the cells glow butter / pink / aqua / lime; the workers lilac with yellow hard hats; the bot pearl-white with an aqua face.
 *  The FOLLOW sign = the pink pill. (The SM_PAL keys are kept for the copied glyphs / kits.) */
export const BM_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", ink: "#241726", sweat: "#bfe8ff", cheek: "#ff9a9a", lid: "#ffcfa6", lash: "#241726", mouthDk: "#5a1e2a",
  cardigan: "#f2b632", cardiganDk: "#c8901e", tee: "#ffffff", trousers: "#2a8a8a", trousersDk: "#1c6464", sneaker: "#f8f6f0", sneakerSole: "#d8d4cc",
  polaroid: "#fffdf6", polaroidDk: "#e4dccb", photoBg: "#bfe0ff", photoBgDk: "#8ab8e8", blank: "#ffffff", fogged: "#e8e6f0",
  romper: "#a8e8c8", romperDk: "#6ec0a0", duckPatch: "#ffd83a", curl: "#7a4a2a", rattle: "#ff7aa8", rattleHead: "#7ad0ff",
  folkA: "#e86a6a", folkB: "#6a8ae8", folkC: "#8ac86a", folkHairA: "#2a1a14", folkHairB: "#c8783a", folkHairC: "#e8c86a",
  lawn: "#7cc04a", lawnDk: "#3e8a3a", lawnLit: "#c8e070", hedge: "#3e8a4a", hedgeDk: "#25603a", flowerA: "#ffb08a", flowerB: "#ff7a7a", flowerC: "#c8a0f0",
  flowerD: "#ffe27a", shed: "#8ab89a", shedRoof: "#5a6ab8", tree: "#3e9a4a", treeDk: "#25603a", trunk: "#7a4e30", apple: "#ff5a4a",
  hill: "#5a8a5a", farHill: "#9a8ac8", skyLow: "#ffb070", skyHigh: "#a890d8", sun: "#ffd890",
  gravel: "#e8d4aa", gravelDk: "#c8ac80", lavender: "#a888e0", lavenderDk: "#7a5ab8", signWood: "#c8945a", signWoodDk: "#8a5a2a", signBoard: "#fff4dc",
  fog: "#f4f2fa", fogShade: "#d8d4ec", firstGlow: "#ffd890",
  cake: "#ffb8d0", frosting: "#fff4f8", candle: "#7ad0ff", flame: "#ffd23a", partyHat: "#a888e0",
  nuWall: "#fde6c8", nuWallDk: "#e8c49a", frieze: "#ffd23a", nuFloor: "#d8a870", nuFloorDk: "#a87a48", windowFrame: "#ffffff",
  mat: "#7ad0e8", matDk: "#4aa8c8", matStar: "#ffd23a", blockA: "#ff5a4a", blockB: "#3a8ae8", blockC: "#ffd23a", blockD: "#4ac86a",
  duck: "#ffd83a", duckBeak: "#ff8a2a", puppy: "#e8b878", puppyDk: "#b8844a", puppyEar: "#8a5a3a",
  cabinet: "#7ab8e8", cabinetDk: "#4a88c0", handle: "#d8dce4", memBoard: "#fff4dc", memInk: "#241726", crib: "#f4ece0",
  libWall: "#c8b0f0", libWallDk: "#9a80d0", dome: "#7a68c8", domeStar: "#ffe27a", libFloor: "#b8845a", rug: "#ff9ab8",
  shelf: "#c8844a", shelfDk: "#8a5a2a", folderA: "#ff7a7a", folderB: "#ffd23a", folderC: "#7ad0e8", folderD: "#8ae07a", folderE: "#c8a0ff",
  centerPlate: "#fff4dc", centerInk: "#4a1a3a", bulb: "#fff4c0", bulbOff: "#d8ccb0",
  tripod: "#4a4a5a", workLamp: "#ffd23a", workLampHi: "#fff4d8", ucBoard: "#ffd23a", ucInk: "#241726", ucStripe: "#241726", nightLight: "#fff2b0", moon: "#ffe9a0",
  cellA: "#fff27a", cellB: "#ffb8e0", cellC: "#9af0ff", cellD: "#c8ff8a", worker: "#f6a050", workerDk: "#c8722e", wVest: "#c8f03a", wVestStripe: "#f4f8ff", hardHat: "#ffd23a", hardHatDk: "#d8a81a", toolBand: "#8a5a2a",
  bot: "#f4f8ff", botDk: "#a8b8d0", botFace: "#2a3a5a", botEye: "#7af0ff", squeegee: "#3ab0e0", squeegeeDk: "#1a7ab0",
  static: "#c8c8d0", staticDk: "#8a8a98", staticHi: "#ffffff",
  spark: "#fff6c8", sparkGold: "#ffd23a", poof: "#ffffff", cloud: "#ffffff", cloudShade: "#e6e8f4", stampRed: "#e0242a", follow: "#ff4a6a", followText: "#ffffff",
  // ---- (glyph / kit compat: the SM_PAL names the copied glyphs + kits read) ----
  hoodie: "#f2b632", hoodieDk: "#c8901e", jeans: "#2a8a8a", jeansDk: "#1c6464",
  bun: "#f0a640", bunDk: "#c87a28", sesame: "#fff4d8", patty: "#7a3e22", pattyDk: "#552814", cheese: "#ffd23a", lettuce: "#6ad04a", tomato: "#ff5a4a",
  grass: "#7cc04a", grassDk: "#3e8a3a", grassLit: "#c8e070", valley: "#8aa0d8", town: "#e8a090",
  blanket: "#e8404a", blanketB: "#fff4e4", basket: "#c8904a", basketDk: "#8a5a2a", plate: "#fff8ec", jug: "#f4f8ff", lemonade: "#ffe46a",
  smWall: "#f6b8c4", smWallDk: "#d88a9c", trim: "#fff0e4", rivet: "#c87a8c", floor: "#b87a8c", floorDk: "#8a5468", hazard: "#ffd23a", hazardDk: "#5a2a4a",
  rim: "#ffd8dc", rimDk: "#e8a8b4", acid: "#a8f03a", acidHi: "#e8ffa0", acidDk: "#3aa82a", acidGlow: "#c8ff6a",
  tile: "#ff9ec0", tileDk: "#e07098", grout: "#fff4f6", brick: "#d88a8a", brickDk: "#a85a64", slime: "#5ad8c8", slimeHi: "#e8fff8", slimeDk: "#2a9a9a",
  steel: "#c8ccd8", steelDk: "#8a90a4", brass: "#d8a83a", brassDk: "#8a6a2a", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", gaugeGreen: "#4ac86a", needle: "#241726",
  lamp: "#fff4d8", lampShade: "#4ab0a0", lampShadeDk: "#2a7a70", lampWarn: "#ffaa2a",
  plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", calendar: "#ffffff", calRed: "#e8303a", calInk: "#241726",
  monitor: "#f0e8d8", monitorDk: "#c8bca8", screen: "#1e2a3a", glare: "#ffffff", cart: "#3ab0a0", cartDk: "#1e7a70",
  tummy: "#ff9ab8", tummyDk: "#e06a8e", vest: "#ff8a2a", vestDk: "#d8601a", stripe: "#e8ecf4", hat: "#ffd23a", hatDk: "#d8a81a", boot: "#7a4a2a",
  overall: "#3a6ad8", overallDk: "#2a4aa8", shirtA: "#7ae0b8", shirtB: "#c8a8ff", shirtC: "#ffe27a", crewHat: "#f8f8f8", crewHatB: "#ff8a3a",
  roller: "#5ad8c8", rollerDk: "#2a9a9a", grip: "#b8844a", trowel: "#d8dce4", chomper: "#b8ff5a", chomperDk: "#5ab82a",
  plateCream: "#fff4dc", card: "#ffffff",
};
/** (kit compat: copied modules that still read SM_PAL / RE_PAL / BL_PAL / CH_PAL / ST_PAL get BM_PAL; rename to BM_PAL when you touch them) */
export const SM_PAL = BM_PAL;
export const RE_PAL = BM_PAL;
export const BL_PAL = BM_PAL;
export const CH_PAL = BM_PAL;
export const ST_PAL = BM_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word (the shot-3 PUSH 322-360 is a travel that ends under THE CLOUD
// WIPE). Key-word frames:
// Try 0 to 8 remember 11 being 24 a 31 BABY 34 | You 72 CAN'T 77 | (glide 84-104) NOBODY 109 can 121 | MOST 151 (HARD CUT, MEMORY LANE)
// people's 157 FIRST 168 MEMORY 177 | (glide 180-200) is 187 from 190 around 195 AGE 204 THREE 210 | BUT 242 (HARD CUT, THE NURSERY) BABIES 248
// do 259 MAKE 265 MEMORIES 272 | LOTS 297 OF 305 THEM 308 [THE PAUSE 316-371: the yawn, the dream bubble, the push 322-360 + THE CLOUD WIPE
// 348-369, HARD CUT 360 under it] NOW 371 (THE TURN: the work-lamps) the 376 weird 380 part 387 | Scientists 417 think 435 your 441 BABY 446
// BRAIN 453 grew 461 NEW 469 BRAIN 475 CELLS 483 SO 491 FAST 497 | (glide 500-518) they 521 REWIRED 528 the 542 MEMORY 545 CENTER 554 | and 574
// WIPED 581 the 588 OLD 592 | FILES 598 (HARD CUT, THE GARDEN: THE MEME 598-631) | FOLLOW 632 for 642 more 647 weird 653 body 661 FACTS 669 |
// THE LOOP glide 680-704 -> C1hook -> frame 0.
const Gc = (x: number, y: number, z: number): V3 => at(GARDEN, x, y, z);
const Lc = (x: number, y: number, z: number): V3 => at(LANE, x, y, z);
const Nc = (x: number, y: number, z: number): V3 => at(NURSERY, x, y, z);
const Bc = (x: number, y: number, z: number): V3 => at(LIBRARY, x, y, z);
// ---- shots 1 + 5: THE GARDEN (the watermark corner = soft sky / the hedge's far side, never the tree's canopy edge or the shed roof) ----
// C1hook (0-84, 704-718): frame 0 + THE LOOP's landing: BEAN BIG, FULLY in frame (head to sneakers), the polaroid at his chest screen-right
// (the photo readable), THE "?" PUFF above his head screen-left; his face + the puff + the polaroid below HOOK_CLEAR_Y .37; under the hook
// text only soft sky / the hedge top; THE SHRUG ROW out of frame (screen-left); the sun OFF frame (C5photo has it)
const C1hook = (f: number) => K(f, Gc(0.05, 1.25, 3.7), Gc(0.05, 1.2, 0.1), 40);
// C1row (104-151): BEAN + THE SHRUG ROW, all four full figure, side by side, faces + photos readable
// (QA B2) aimed higher: the row sits LOWER + fills the frame's lower half (no empty lawn band)
const C1row = (f: number, d = 0) => K(f, Gc(-1.25, 1.5, 8.7 - 0.0004 * d), Gc(-1.25, 1.7, 0.1), 42);
// C5photo (598-680): BEAN waist-up: his face + THE POLAROID at his chest (photo-baby's wave readable: the photo >= 9 % of the frame height),
// the FOLLOW board SCREEN-LEFT of his head (whole board in frame, >= 6 %), THE SUN DISC low at the screen-right edge (never behind his face,
// the photo or the board)
const C5photo = (f: number, d = 0) => K(f, Gc(0.06, 1.35, 2.75 - 0.0003 * d), Gc(0.06, 1.32, 0.1), 42);
// C5tuck (622-680): a gentle 18-frame push-in (604-622) onto THE WHO-DIS CHIN TUCK, then a dead-still hold through the meme + FOLLOW (the
// board still clear of the watermark corner: its top below y 0.14)
const C5tuck = (f: number, d = 0) => K(f, Gc(0.06, 1.36, 2.62 - 0.0003 * d), Gc(0.06, 1.33, 0.1), 42);
// ---- shot 2: MEMORY LANE ----
// C2fog (151-178): a raised view down the path: the four signposts step up the frame like a staircase (AGE 0 near + big, AGE 1 / 2 in the
// fog, AGE 3 tiny + far: no board hides another's words), the far glow (168-177); then the glide 178-200 drops down the path to eye level
const C2fog = (f: number, d = 0) => K(f, Lc(0.6, 2.7, 5.0 - 0.0004 * d), Lc(-0.8, 0.9, -3.0), 44);
// C2age3 (200-242): THE AGE 3 SIGN in clear sun (board >= 6 %: settled from 200), the cake bubble above it (210), THE SUN DISC low ahead
const C2age3 = (f: number, d = 0) => K(f, Lc(0.4, 1.3, -2.9 - 0.0004 * d), Lc(-0.8, 1.4, -6.4), 46);
// ---- shot 3: THE NURSERY (the watermark corner = plain wall / ceiling: no window, mobile or board there) ----
// C3mat (242-322): baby BEAN on the mat (face big enough to read the giggle), the tower, the duck, the puppy AND the cabinet + "MEMORIES"
// board (>= 6 % ON 272) + the flights + the overflow (297-318) in one frame
const C3mat = (f: number, d = 0) => K(f, Nc(-1.6, 1.5, 3.0 + 0.0003 * d), Nc(0.88, 0.8, -1.8), 52);
// C3in (352-360: the PUSH lands 352, under the cloud): THE DREAM BUBBLE at DREAM_SCR (0.5, 0.45), the dozing baby's face WHOLE at the lower
// left (never cropped by the push); the cloud wipe starts from the bubble (ov_cloud CLOUD_R0 ~ its on-screen radius)
const C3in = (f: number) => K(f, Nc(0.5, 1.16, 2.97), Nc(DREAM_C[0], DREAM_C[1] - 0.05, DREAM_C[2]), 40);
// ---- shot 4: THE MEMORY LIBRARY ----
// C4lib (360-386): the library's LEFT side: the left WORK-LAMP head + THE "UNDER CONSTRUCTION" sign (whole) + the plate (whole) in frame ON
// 371 (cause + effect: THE TURN); then the glide 386-412 to C4wide
// (QA B6 / A3) a touch further back + right: the UC sign clear of the left edge, BOTH lit work-lamps in frame
const C4lib = (f: number, d = 0) => K(f, Bc(-1.4, 1.72, 6.8 - 0.0003 * d), Bc(-1.55, 1.9, -1.0), 56);
// C4wide (412-500): the library wide from the right (the UNDER CONSTRUCTION sign wholly OUT of frame: no partial words): the units + the
// plate, the four workers full figure, the cell pops 469-505
const C4wide = (f: number, d = 0) => K(f, Bc(1.3, 1.8, 6.2 - 0.0003 * d), Bc(0.0, 1.75, -2.6), 52);
// C4center (518-598): the middle unit + THE "MEMORY CENTER" plate (>= 6 % ON 545) + the sliding rows (528) + the bot's whole sweep (581-597)
// (QA B14) a touch wider (fov 50): the four workers' whole faces stay in frame
const C4center = (f: number, d = 0) => K(f, Bc(0, 2.2, 4.8 - 0.0003 * d), Bc(0, 2.3, -2.7), 50);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(84), C1row(104), C1row(151, 47)],
  2: [C2fog(151), C2fog(178, 27), C2age3(200), C2age3(242, 42)],
  3: [C3mat(242), C3mat(322, 80), C3in(352), C3in(360)],
  4: [C4lib(360), C4lib(386, 26), C4wide(412), C4wide(500, 88), C4center(518), C4center(598, 80)],
  // (QA C5) the meme is framed STILL from the cut (no push during the double take): C5tuck's framing from 598 with only the slow drift
  5: [C5tuck(598), C5tuck(680, 82), C1hook(704), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). Shot 3's push: rested start, moving end */
// (QA B3) the 84-104 glide PULLS BACK first (BEAN + the near row bean whole, mid-air key 93), then pans left: the row's faces enter the frame
// edge only while the move is fast + small
const C1mid = (f: number) => K(f, Gc(-0.5, 1.42, 7.4), Gc(-0.6, 1.12, 0.1), 41);
export const RIDE: Record<number, Path[]> = { 1: [{ k: [C1hook(84), C1mid(93), C1row(104)], rest: [true, true] }], 3: [{ k: [C3mat(322, 80), C3in(352)], rest: [true, true] }] };
/** camera shakes: [frame, amplitude] ("can't" 77, the drawer slam 272, the overflow 297, THE TURN 371, the rewire lock 528). Never at the
 *  loop, never in the meme. */
const KICKS: [number, number][] = [[77, 0.0005], [272, 0.0006], [294, 0.0005], [371, 0.0007], [528, 0.0005]];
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
export const camAt = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  const c: Cam = Q ? camPathAt(Q, f) : camKey(CAMS[id], f);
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
// (717 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [84, 0.035], [104, 0.03], [150, 0.03], [151, 0.03], [241, 0.03], [242, 0.03], [322, 0.03],
  [359, 0.04], [360, 0.03], [597, 0.03], [598, 0.04], [680, 0.04], [704, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
