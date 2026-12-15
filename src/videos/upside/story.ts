// "Upside Down" (YOUR EYES SEE EVERYTHING UPSIDE DOWN: the lens in your eye flips the picture, your brain quietly flips it back. THE TWIST:
// a scientist once wore glasses that turned the whole world upside down, for days, and after a while his brain made the upside-down world
// feel NORMAL): Bean Stories short, timed to ~/upside-short/voice/words.json (58 words, the last word "facts." ends 21.43 s = frame 643;
// voice.wav 21.61 s; a 0.8 s pause is already in the voice before "Now the weird part" ("back." ends 206 -> "Now" 249)). TOTAL 679 frames
// (22.633 s) = the voice + a ~1.2 s loop tail (the FOLLOW sign POOFs, the world ROLLS back upside down round BEAN, his "?" puff returns =
// frame 0). The mix is exactly MIX_SAMPLES = 1086400 samples at 48 kHz.
// THE FACT (SCRIPT.md): the eye's lens projects an INVERTED image onto the retina and the brain interprets it upright (standard optics /
// physiology; Kandel, Principles of Neural Science). A psychologist in 1896-97 wore an inverting lens system for days (8 days in the second
// experiment); by the later days the inverted world increasingly felt normal and he could act in it naturally (Stratton 1897, Psychological
// Review). ON SCREEN he is ONLY "a scientist": a GENERIC cartoon 1890s bean (vest, bowtie, moustache). NEVER a name, a portrait, a likeness,
// a caption or a date that identifies a real person.
//
// ===================== THE CHANNEL UPDATE (user-approved standard; after "Stomach Eats Itself") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Upside.tsx exactly like stomach): "YOUR EYES SEE / UPSIDE / DOWN" ("DOWN"
//   yellow). "YOUR EYES SEE" is 13 characters (~8.1 em with the 0.2 em word gap): HookText fits it to 0.92 x 1080 = ~123 px (all three lines
//   share that size; HOOK_SIZE 140 is the cap). White with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the
//   TOP below the watermark band (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM 0.31), eases out by HOOK_OUT 74 (fade 61-74), the key word
//   punches ON "down" (HOOK_PULSE 40). Frame 0 leaves room for it: BEAN's face + his "?" puff sit BELOW HOOK_CLEAR_Y 0.34 in C1hook (never a
//   letter over a face). Captions OFF 0-52 (CAP_OFF: the hook text says it), on from "Seriously." 55 at the bottom.
// 2 SHORT: 22.6 s, 4 shots, 3 hard cuts (80 under THE LENS WIPE, 249, 586), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Your eyes see everything upside down. Seriously."), ONE explanation ("The lens in your eye flips the
//   picture. Your brain just quietly flips it back."), ONE twist ("Now the weird part. A scientist once wore glasses that turned the whole
//   world upside down. For days."), the peak ("And after a while... his brain made the upside-down world feel normal."), the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("upside down" 30-40, "Seriously" 55, "lens" 88, "flips the picture"
//   110-123, "quietly flips it back" 167-194, "scientist" 294, "glasses" 324, "whole world upside down" 353-380 (THE ROLL is the gag: the
//   camera position holds, only its roll turns, settled 372), "For days" 410-417, "feel normal" 547-554, "Follow" 586): glides >= 18 frames,
//   eased, never a whip, never through a wall / prop / character. Cuts: 80 (THE LENS WIPE: the camera pushes into BEAN's cartoon eye 64-80,
//   his eye's round LENS swells over the frame 70-79, HARD CUT under full cover at 80, the lens disc shrinks onto THE LENS WINDOW of THE EYE
//   CINEMA 82-88 = a match cut), 249 ("Now the weird part": THE STUDY, 1890s), 586 ("Follow": back in THE PARK). THE LOOP: 678 flows into 0
//   (C4follow glides back to C1hook while the world rolls upside down again, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE PARK "golden" (shots 1 + 4 = THE LOOP: a golden-hour park, the LOW sun (PARK_SUN_*),
//   warm rims, long shadows, blue shade, warm haze + motes, THE SUN DISC in frame (frame 0: BELOW BEAN in the flipped sky; C4follow: low
//   beside him)) -> THE EYE CINEMA "cinema" (shot 2: a cosy cartoon camera-obscura cinema: the warm golden park light pours in through THE
//   ROUND LENS WINDOW (a soft feathered glow, never a hard shaft) onto THE BIG CURVED SCREEN; warm velvet + brass, little wall sconces; never
//   dark) -> **THE TURN "Now the weird part" (249, HARD CUT, C3study STILL): THE STUDY opens in a cool blue DUSK and the old GAS CHANDELIER
//   FLARES ON (249-254, a warm "whoomph") -> warm sepia "lamplit" by 257** (cause + effect in ONE frame) -> "golden" (586-679 = frame 0).
// 4 FACES one feeling per line (BEAN: unbothered-confused "?" in an upside-down world / deadpan nod "Seriously." // BRAINY the projectionist:
//   proud of his screen / hello wave / SNEAKY "quietly" / the FLIP / smug ta-da // THE SCIENTIST: proud / goggles on / the world ROLLS: woozy
//   / wobble + bonk / the tea miss / "after a while": calm, confident, waves, reads -> THE MEME // BEAN: proud FOLLOW -> the world flips ->
//   "?" again = frame 0).
//   THE MEME ONLY at the peak (547-586): "THE TOTALLY-NORMAL SIP" (memeAt): in the upside-down study (the room hangs from the top of the frame,
//   the chandelier sticks UP from the bottom, the clock's pendulum swings, a book slides out of a shelf and "falls" toward the top of the
//   frame, far from him), the scientist (upright, goggles on) looks straight into the lens, lifts his teacup FROM BELOW to his moustache, a
//   slow, deliberate, utterly calm SIP (eyes round + open + level), lowers it to the saucer, and gives ONE slow knowing nod with a tiny
//   content closed-mouth smile + one brow lifted a hair: "nothing to see here". New: not the slow clap, the statue, the secondhand cringe,
//   the mirror wink, the smug brow WIGGLE (no wiggle: one slow lift), the dead-inside deflate, the who-dis chin tuck, the smug chew, the
//   buffering stare, the stare-down, the staring contest, the nope, the side-eye; no wink, no jaw drop, no heart / bulging eyes.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; here a LONG-SLEEVED teal hoodie (cuffs at both
// wrists) over a white tee, navy jeans, white sneakers); BRAINY (shot 2: THE EYE CINEMA's projectionist = "your brain": a SHORT, ROUND, CHUBBY
// pink bean (wider than tall, NEVER a tall pink capsule silhouette) with soft brain-fold squiggles on the top of his head peeking under a
// little red usher's cap with a gold band, a red usher's waistcoat over long cream sleeves, white gloves-free cartoon hands, little shoes);
// THE SCIENTIST (shot 3: a generic cartoon 1890s bean: rosy skin, a bushy dark moustache (no beard), neat side hair, a brown tweed WAISTCOAT
// over a white long-sleeved shirt with sleeve garters, a red BOWTIE, grey trousers, brown shoes; CHUNKY ROUND BRASS GOGGLES (two round glass
// lenses in thick brass rims + a leather strap round his head: worn ON the face, NO tubes or long barrels sticking out)). No logos, brands,
// real people, real portraits or platform UI. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright middle finger; blends + flips included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Points
// (none planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder height. Every hand is OPEN, a GRIP (the
// FOLLOW pole, the goggles, the teacup + saucer, the teapot, the newspaper: all at CHEST height or above), a PRESENT / TA-DA (open palms at
// chest height), a WAVE (an open palm at shoulder height), the FLIP SLAP (a flat open palm coming DOWN onto the big button at chest height)
// or a REST. Arms SHORT and BENT, with SLEEVES (clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm; no long tan arm curves).
// Hands NEVER pass in front of anyone's lower belly, hips or crotch; transitions travel at CHEST HEIGHT or above; NO hands in laps. NOTHING
// stick- or knob-shaped is ever held or gripped at belly / hip height (no canes, no levers, no handles, no telescopes, no umbrellas; the
// goggles rest on a CHEST-height pedestal, the tea things on a CHEST-height side table, the FLIP button is a big round dome ON the desk top at
// Brainy's chest height). No character directly behind another's hips. No tube / worm / hose / pipe / cable fx anywhere: the light through
// the lens is a soft feathered glow, the tea is ROUND DROPLETS (never a stream). No tongue anywhere (open mouths are dark with NO pink lower
// fill). No nose-picking. No smoking (NO PIPE), no alcohol (tea only). Eyes stay CUTE CARTOON EYES (never bloodshot, veiny, realistic or
// anatomical; simple cartoon lids with a few lashes; THE EYE CINEMA is a cosy cinema ROOM, never an eyeball cross-section). Arms never cross
// faces (the goggles go on with the hands at the SIDES of the head; the sip comes up FROM BELOW). Faces are never cropped. Signs have poles
// (FOLLOW); plates hang on brackets. Labels >= 6 % of the frame height and READABLE ON their key word ("LENS" 88, "FLIP" 182, "DAY 8" 417):
// SETTLED (no scaling, no motion) on the key-word frame. No partial words on holds. Slates / labels appear only after the camera LANDS, never
// over a face. Nobody enters half-cropped on a hold.
// UPSIDE-DOWN RULES (this short's special risk): the world is turned upside down by ROLLING THE CAMERA 180 deg (flipAt) while every UPRIGHT
// thing (BEAN + his turf tuft + his FOLLOW sign; the scientist + everything he holds or wears; his CHEST-height things: the goggle pedestal,
// the tea table, the hat stand, the calendar easel; every fx card near them) is counter-rotated about the camera axis (flipPt / flipRoll /
// flipAxis): on screen they stay exactly as an un-rolled camera would show them, while THE PLACE (sky, ground, trees, walls, furniture,
// chandelier, window) appears upside down round them. So: people stay UPRIGHT, fully clothed and dignified; hats + hair stay on; nothing
// ever falls ON anyone; no clothing flips up. While flipAt > 0 in THE STUDY every camera key holds pos.y == look.y == FLIP_Y (level, at
// half the room height) so the scientist's soles land exactly on the CEILING (2 x FLIP_Y = STUDY_CEIL).
// Watermark + captions + the hook text on (Upside.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft
// lines. No floating box sets (THE PARK reaches far hills under the low sun; THE EYE CINEMA and THE STUDY are CLOSED rooms). Every set has
// a VISIBLE light source (THE SUN DISC in the park; THE LENS WINDOW + sconces in the cinema; THE GAS CHANDELIER in the study). No full-black
// frames (the cinema is warm and lit; the lens wipe is warm glass; the study's dusk is a readable blue).
// World units metres. PLACES (separate world offsets):
//   PARK (0,0,0)        THE PARK (shots 1 + 4 = THE LOOP): a golden-hour park lawn: BEAN standing on the grass (in the flipped shots he stands
//                       on his own little round TURF TUFT, upright, while the park hangs upside down round him), a big shade tree screen-
//                       left, far trees + soft hills + a little far town under the low sun.
//   EYE (1000,0,0)      THE EYE CINEMA (shot 2): a cosy cartoon CAMERA-OBSCURA CINEMA (a CLOSED room): THE ROUND LENS WINDOW in the FRONT
//                       wall (a big round brass-rimmed glass window: the golden park glows through it; "LENS" plate under it), THE BIG CURVED
//                       SCREEN on the BACK wall (the park picture lands on it: screenAt), two short rows of plush cinema seats between,
//                       BRAINY's little CONTROL DESK front-right of the screen (dials, a little twin-reel machine, THE BIG FLIP BUTTON, a
//                       "FLIP" plate on the desk front), velvet curtains + gold trim, little shell sconces.
//   STUDY (2000,0,0)    THE STUDY (shot 3): an 1890s gentleman-scientist's study (a CLOSED room): green-striped wallpaper, dark wood panels,
//                       a bay of bookshelves, a tall window (dusk outside: a violet sky + far rooftops), THE GAS CHANDELIER, a big desk with
//                       brass instruments (a globe, an orrery, books), a wall clock with a pendulum (no numbers), a rug; near the scientist
//                       his UPRIGHT things: the goggle pedestal, the tea table, the hat stand (a bowler on a hook), the tear-off calendar
//                       easel ("DAY 1" .. "DAY 8").
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 679;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1086400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const PARK: V3 = [0, 0, 0];
export const EYE: V3 = [1000, 0, 0];
export const STUDY: V3 = [2000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = PARK;
export const STOP: V3 = PARK;
export const PLAZA: V3 = PARK;
export const ROOF: V3 = PARK;
export const PROM: V3 = PARK;

/** THE HOOK TEXT (lead overlay, Upside.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT (fade 61-74); its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3
 *  lines fitted to ~123 px @1080 by the widest line "YOUR EYES SEE"). BEAN's face + the "?" puff sit below HOOK_CLEAR_Y while it shows (C1hook;
 *  the push 64-80 starts while it fades: the cam pass keeps his face below it until 74). The key word punches on "down" (HOOK_PULSE). */
export const HOOK_LINES = ["YOUR EYES SEE", "UPSIDE", "*DOWN*"];
export const HOOK_OUT = 74, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.31, HOOK_CLEAR_Y = 0.34, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [40];
/** THE PAUSE (frames, [a, b)): the silence after "...quietly flips it back." (ends 206) before "Now the weird part" (249): Brainy's smug
 *  ta-da + a satisfied lean-back, the upright picture glowing, the twin reels spinning; HARD CUT 249. CAP_OFF = captions hidden 0-52 (the
 *  hook text is up and says it; "Seriously." 55 is the first caption, at the bottom). */
export const PAUSE: [number, number] = [206, 249];
export const CAP_OFF: [number, number] = [0, 56];   // (fix C2) no stray "down." caption under the hook's DOWN
/** THE LOOP grid: 679 frames = 8 x 84.875 EXACTLY. LOOP_N = 8 whole idle cycles per loop (CYC_P = 84.875 frames = 2.829 s: breathing, the
 *  puff's bob, motes). Every periodic idle in a looping shot (1, 4) is written as cyc(f, k) (k whole) or is still at 0 and 679. The AUDIO
 *  bed uses the same grid (BEAT_P = CYC_P / 4 = 21.219 frames = 84.83 BPM, 32 beats per loop = exactly 33950 samples per beat; frame 0 = a
 *  downbeat). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE UPSIDE-DOWN PARK (golden, the world ROLLED 180 deg: flipAt = PI; C1hook STILL 0-64 -> the PUSH 64-80 into BEAN's eye under
  //      THE LENS WIPE 70-88; HARD CUT 80 under it) ----
  your: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN BIG, FULLY in frame (head to sneakers), standing normally on his
                  //   little round TURF TUFT (upright), facing the lens, totally unbothered + a little confused (hookAt.confused: brows a
                  //   touch up, a small flat "hm" mouth), a "?" PUFF beside his head (puffAt: a little white thought puff with a bold "?",
                  //   screen-right of his head, below the hook text); the WHOLE PARK behind him UPSIDE DOWN: the lawn + the trees hang from
                  //   the TOP of the frame, the golden sky fills the BOTTOM, THE SUN DISC glows low in it BELOW him (never behind his face
                  //   or the puff). Face + puff below HOOK_CLEAR_Y. Motion from frame 1 (the puff bobs, breathing, motes, a leaf drifts UP)
  eyes: 8,
  upside: 30,     // "everything UPSIDE DOWN": he glances up at the hanging lawn + trees (hookAt.glance 22-44), then back to the lens;
  down: 40,       //   the hook's "DOWN" punches ON 40
  seriously: 55,  // "SERIOUSLY.": a DEADPAN beat: flat mouth, level eyes, ONE slow nod at the lens (hookAt.deadpan 48-76, nod 55-67); the
                  //   "?" puff pops away (puffAt 56-62)
  // the PUSH (64-80, RIDE, accelerating into the eye: a travel, no landing) + THE LENS WIPE (ov_lens.tsx, lensAt): from his cartoon eye's spot
  //   (EYE_SCR) a round LENS (a chunky warm brass-gold ring with an ink rim filled with warm glassy light + a big white highlight crescent)
  //   swells over the whole frame 70-79, full cover 79-82, HARD CUT 80 ("The" 83) under it
  // ---- shot 2 THE EYE CINEMA (HARD CUT 80 under the wipe; C2lens STILL 80-90 -> the TURN 90-110 (RIDE, through the room's side) -> C2screen
  //      STILL 110-142 -> glide 142-160 -> C2desk STILL 160-249; "cinema") ----
  the: 83,        // "The LENS in your eye": the wipe's lens disc SHRINKS onto THE ROUND LENS WINDOW (LENSWIN_SCR) 82-88 = a match cut: the
  lens: 88,       //   cosy cinema round it; the golden park glows through the window (upright); "LENS" plate under it SETTLED ON 88
                  //   (settleAt); the soft feathered glow + motes stream from the window into the room
  eye: 103,       // (the TURN 90-110: the camera swings round through the room's side to face THE SCREEN; the picture fades up on it 92-104)
  flips: 110,     // "FLIPS THE PICTURE": on THE BIG CURVED SCREEN the park picture SPINS upside down (screenAt.rot 0 -> PI over 110-120,
  picture: 123,   //   settled ON 123): the tree hanging, the sun at the bottom (it echoes frame 0); Brainy at his desk watches it proudly
  your3: 147,     // "Your BRAIN": BRAINY (the projectionist) pops up behind his desk with a cheery hello WAVE (open palm at shoulder height
  brain: 153,     //   148-160) (glide 142-160 -> C2desk: Brainy + the desk + THE FLIP BUTTON + the screen behind him)
  quietly: 167,   // "just QUIETLY FLIPS IT BACK": Brainy goes SNEAKY (brainyAt.sneak 164-180: a shifty side glance, a hunched tiptoe lean
  flips2: 182,    //   over the desk: no finger to the lips), then SLAPS THE BIG FLIP BUTTON with a flat open palm ON 182 (buttonAt.press;
  back: 194,      //   chunky click, the dome lights), the picture SPINS upright 182-192 (screenAt.rot PI -> 0), SETTLED ON 194; his smug
                  //   two-hand open-palm "TA-DA" at chest height 195-214 (no thumbs-up)
  pause: 206,     // THE PAUSE (206-249): Brainy leans back satisfied (hands relaxed at chest height), the picture glows, the reels spin;
                  //   HARD CUT 249
  // ---- shot 3 THE STUDY (HARD CUT 249 "Now"; C3study STILL 249-380 (THE ROLL 341-372 on it) -> glide 380-398 -> C3wobble STILL 398-450 ->
  //      glide 450-470 -> C3adapt STILL 470-528 -> the PUSH-IN 528-546 -> C3meme STILL 546-586; "dusk" -> "lamplit" 249-257) ----
  now: 249,       // "NOW the weird part.": THE STUDY in a cool blue DUSK (readable, never black): THE GAS CHANDELIER FLARES ON ON 249 (lampAt
  weird: 258,     //   .flare: a warm "whoomph" 249-254, a little overshoot) -> warm sepia "lamplit" by 257 (LOOK_RAMPS); the scientist is
                  //   there, upright, beside his things, looking at the lens
  a: 290,         // "A SCIENTIST once wore": he puffs up PROUDLY (sciAt.proud 290-310: chin up, both hands at his waistcoat lapels at CHEST
  scientist: 294, //   height); 310-318 his LEFT hand lifts THE GOGGLES off the velvet cushion on the chest-height pedestal (screen-right),
  wore: 317,      //   both hands bring them up to his face (hands at the SIDES of his head, never across the face) 318-324, ON at 324
  glasses: 324,   //   ("glasses": a brass clank, SETTLED), hands back down 326-332
  turned: 341,    // "TURNED THE WHOLE WORLD UPSIDE DOWN": THE ROLL: the camera rolls 180 deg (flipAt 0 -> PI over 341-372, eased, settled
  whole: 353,     //   ON 372): the study turns upside down round him (the floor + rug to the top, the chandelier ends up sticking UP from
  upside2: 370,   //   the bottom of the frame, the window + shelves upside down); HE + his things stay upright (flipPt) and land on the
  down2: 380,     //   CEILING; he goes woozy (sciAt.dizzy: a wobbly sway, round cartoon eyes, little wobble lines)
                  //   (glide 380-398 -> C3wobble: him + the hat stand + the tea table + THE CALENDAR EASEL)
  for: 410,       // "FOR DAYS.": he wobbles (sciAt.wobble 384-404) and BONKS into the hat stand ON 392 (shoulder, chest height: the stand
  days: 417,      //   rocks, the bowler on its hook stays ON; a few bonk stars); THE TEAR-OFF CALENDAR flips DAY 1 -> DAY 8 (daysAt: pages on
                  //   404, 406, ... 416), "DAY 8" SETTLED ON 417; 420-448 THE TEA MISS: cup + saucer in his LEFT hand, teapot in his
                  //   RIGHT (both at chest height), he pours: ROUND droplets miss the cup and plop into the saucer (sciAt.pour / miss)
  and: 450,       // "AND AFTER A WHILE...": (glide 450-470 -> C3adapt) he ADAPTS (adaptAt 450-500): straightens his waistcoat, a calm
  after: 456,     //   confident little STROLL (walk 466-494), the cup + saucer still in his left hand
  while: 467,
  his: 497,       // "HIS BRAIN MADE THE UPSIDE-DOWN WORLD": a cheery WAVE at the lens (497-506, open palm at shoulder height), then he picks
  brain2: 503,    //   the folded NEWSPAPER off the tea table (506-510) and READS it, totally at ease (511-538, held at chest height below his
  made: 511,      //   chin, no real words on it), sets it back (540-544)
  feel: 547,      // "FEEL NORMAL.": THE MEME "THE TOTALLY-NORMAL SIP" (547-586; memeAt): (the push-in 528-546 lands on C3meme) he looks
  normal: 554,    //   straight into the lens, the slow deliberate sip (the cup up from BELOW 550-558, sip 558-566, down 566-572), ONE slow
                  //   knowing nod (572-584), a tiny content smile + one brow up a hair; the upside-down room goes on behind him (the
                  //   pendulum, the flames, a book slides out of a shelf and "falls" UP toward the top of the frame 556-572, far from him)
                  //   -> HARD CUT 586
  // ---- shot 4 FOLLOW + THE LOOP (HARD CUT 586 "Follow"; C4follow STILL 586-640 -> glide 640-662 -> C1hook STILL 662-679; the world ROLLS
  //      back upside down 648-676) ----
  follow: 586,    // "FOLLOW for more weird body FACTS.": back in THE PARK, the RIGHT way up (flipAt 0): BEAN, the FOLLOW sign pops up in his
  facts: 628,     //   RIGHT fist (586-592: the pole at CHEST height, the board beside his head SCREEN-LEFT), a proud grin + a little nod
                  //   (602-618), THE SUN DISC low in the sky beside him (C4follow)
  loop: 636,      // THE LOOP: the sign POOFs (636-644: the WHOLE sign + pole shrink uniformly into puffs); the camera glides back to C1hook
                  //   (640-662) while the world ROLLS upside down again round him (flipAt 0 -> PI over 648-676); he looks round, puzzled
                  //   (endAt.look), the "?" puff pops back beside his head (664-672) = frame 0 (THE LOOP)
  end: 679,
} as const;

export type Look = "golden" | "cinema" | "dusk" | "lamplit";
export type Place = "park" | "eye" | "study";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 80, look: "golden", place: "park", light: "golden" },      // THE UPSIDE-DOWN PARK: "Your eyes see everything upside down. Seriously." (0-74) + the push + THE LENS WIPE
  { id: 2, a: 80, b: 249, look: "cinema", place: "eye", light: "golden" },     // THE EYE CINEMA (HARD CUT under the wipe): "The lens ... flips the picture. Your brain ... flips it back." (83-206) + THE PAUSE
  { id: 3, a: 249, b: 586, look: "dusk", place: "study", light: "golden" },    // THE STUDY (HARD CUT): "Now the weird part ... feel normal." (249-567); dusk -> lamplit 249-257; THE ROLL 341-372; THE MEME 547-586
  { id: 4, a: 586, b: 679, look: "golden", place: "park", light: "golden" },   // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (586-643); the world rolls back 648-676
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 80 is hidden under THE LENS WIPE overlay) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["dusk", "lamplit", 249, 257, "study"],   // THE TURN "Now the weird part": THE GAS CHANDELIER flares on
];
/** shots that share another shot's (frozen) sun: the park's end uses the hook's (THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 4: 1 };
export const CUTS = [80, 249, 586];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (4) share the park + the hook camera; THE LOOP: endAt at 679 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 4;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every park shot (1, 4) */
export const inPark = (id: number) => inPlace(id, "park");
/** THE EYE CINEMA (2) */
export const inEye = (id: number) => inPlace(id, "eye");
/** THE STUDY (3) */
export const inStudy = (id: number) => inPlace(id, "study");
/** (kit compat) */
export const inProm = inPark;
export const inStop = inPark;
export const inPlaza = inPark;
export const inRoof = inPark;
export const inStreet = inPark;
/** which 3D layer Upside.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 84.875 frames) */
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
 *  gesture in ANY frame (blends, twists, flips and THE ROLL included): NEVER a lone upright MIDDLE finger, no "rock horns", no palm-in "V", no
 *  fist with the middle knuckle raised. NO POINT is planned in this short; if one is ever added it is cast_tn_hand "point" (the INDEX
 *  straight, middle + ring + little CURLED, the THUMB visible along the side), the hand in 3/4, at chest / shoulder height. Every hand is
 *  OPEN, a GRIP (the FOLLOW pole at CHEST height; the goggles (both hands at their brass rims); the teacup handle + the saucer, the teapot
 *  handle, the folded newspaper: all at CHEST height), a PRESENT / TA-DA (open palms at chest height), a WAVE (an open palm at shoulder
 *  height, fingers together), the FLIP SLAP (a flat open palm coming DOWN on the big dome at Brainy's chest height) or a REST, blended PER
 *  JOINT (all curls together). NO hand at the crotch, lap, hip-front or belly; every grip at CHEST height or above. Every twist through
 *  edge-on goes through cast.ts `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart
 *  solutions: no flips). Arms never tangle or cross a face (the goggles go on with the hands at the SIDES of the head; the sip rises FROM
 *  BELOW; the FOLLOW board SCREEN-LEFT of BEAN's head, the pole never slanting across it). */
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
// ---------------- contract points (local to their place; UNFLIPPED "upright-frame" coordinates: see flipPt) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE PARK (local to PARK; shots 1 + 4). A golden-hour park lawn (grass top GROUND_Y; far trees, soft hills + a little far town under the
 *  low sun). BEAN STANDS at BEAN_L (his soles; facing +z = the lens, turned BEAN_YAW), his head at ~BEAN_HEAD, his eye (the push target +
 *  the lens wipe's start) at ~BEAN_EYE (cast reports the exact eyesAt). In the FLIPPED shots (flipAt > 0) he stands on his own round TURF
 *  TUFT (TUFT_R; props': upright with him). The "?" PUFF (fx) floats at PUFF_C beside his head (screen-right; PUFF_R) and BEAN's eye
 *  projects to ~EYE_SCR (x, y fractions of the frame) at the start of THE LENS WIPE (70) (the cam pass aligns it). A big shade TREE screen-
 *  left at TREE_C (its canopy NEVER in the watermark corner). The low sun at PARK_SUN_BEARING / EL (THE SUN DISC: in frame 0 it sits in the
 *  flipped sky BELOW BEAN; in C4follow low beside him; never behind a face, the puff, the FOLLOW board, the hook letters or the watermark
 *  corner). */
export const BEAN_L: V3 = [0, GROUND_Y, 0.1], BEAN_YAW = 0.08;
export const BEAN_HEAD: V3 = [0, 1.32, 0.12];
export const BEAN_EYE: V3 = [0.06, 1.36, 0.3];
export const TUFT_R = 0.42;
export const TREE_C: V3 = [-2.6, GROUND_Y, -2.6];
export const PUFF_C: V3 = [0.42, 1.52, 0.2], PUFF_R = 0.13;
export const EYE_SCR: [number, number] = [0.47, 0.46];
export const PARK_SUN_BEARING = 278, PARK_SUN_EL = 6;

/** THE EYE CINEMA (local to EYE; shot 2): a cosy cartoon camera-obscura cinema (a CLOSED room: floor GROUND_Y, x EY_X0..EY_X1, back wall
 *  EY_BACK_Z (THE SCREEN wall), front wall EY_FRONT_Z (THE LENS WINDOW wall), ceiling EY_CEIL). THE ROUND LENS WINDOW: centre LENSWIN_C,
 *  radius LENSWIN_R (a chunky brass ring + glass: the golden park glows through it upright), projecting to ~LENSWIN_SCR in C2lens (THE LENS
 *  WIPE shrinks onto it); the "LENS" plate under it at LENS_PLATE_C (LENS_PLATE_W x LENS_PLATE_H, on two brackets). THE BIG CURVED SCREEN:
 *  centre SCREEN_C, SCREEN_W x SCREEN_H, bowed toward the room with radius SCREEN_CURVE_R (body's: the picture + its spin). Two short rows of
 *  plush seats at z SEAT_ROWS, x SEAT_X0..SEAT_X1, backs SEAT_H high (props'). BRAINY's CONTROL DESK at DESK_C (DESK_W x DESK_D, top DESK_H
 *  = Brainy's CHEST height), its front facing the lens; THE BIG FLIP BUTTON (a round red dome, FLIP_BTN_R) on its top at FLIP_BTN_C (on
 *  Brainy's LEFT = screen-right), the "FLIP" plate on the desk front at FLIP_PLATE_C, a little twin-reel machine at REELS_C. BRAINY stands
 *  behind the desk at BRAINY_L (facing the lens, BRAINY_SC; the screen behind him). Key: the lens window's light (EYE_KEY_BEARING / EL). */
export const EY_X0 = -2.4, EY_X1 = 2.4, EY_BACK_Z = -3.6, EY_FRONT_Z = 3.0, EY_CEIL = 3.4;
export const LENSWIN_C: V3 = [0, 1.85, EY_FRONT_Z], LENSWIN_R = 0.72;
export const LENSWIN_SCR: [number, number] = [0.5, 0.4];
export const LENS_PLATE_C: V3 = [0, 0.86, EY_FRONT_Z - 0.06], LENS_PLATE_W = 0.9, LENS_PLATE_H = 0.34;
export const SCREEN_C: V3 = [0, 1.75, EY_BACK_Z + 0.3], SCREEN_W = 2.2, SCREEN_H = 1.5, SCREEN_CURVE_R = 4.0;
export const SEAT_ROWS = [0.3, 1.25], SEAT_X0 = -1.5, SEAT_X1 = 1.5, SEAT_H = 0.85;
export const DESK_C: V3 = [1.0, GROUND_Y, -1.65], DESK_W = 1.2, DESK_D = 0.5, DESK_H = 0.8;
export const FLIP_BTN_C: V3 = [1.3, DESK_H + 0.05, -1.72], FLIP_BTN_R = 0.11;
export const FLIP_PLATE_C: V3 = [1.0, 0.5, DESK_C[2] + DESK_D / 2 + 0.01], FLIP_PLATE_W = 0.62, FLIP_PLATE_H = 0.24;
export const REELS_C: V3 = [0.68, DESK_H, -1.75];
export const BRAINY_L: V3 = [1.0, GROUND_Y, -2.15], BRAINY_SC = 0.8;
export const EYE_KEY_BEARING = 90, EYE_KEY_EL = 18;

/** THE STUDY (local to STUDY; shot 3): an 1890s study (a CLOSED room: floor GROUND_Y, x ST_X0..ST_X1, back wall ST_BACK_Z, front wall
 *  ST_FRONT_Z behind every camera, ceiling ST_CEIL = 2 x FLIP_Y: THE ROLL lands the upright things' soles exactly on it). THE GAS CHANDELIER
 *  (body's fixture; its glow is lightfx's) hangs from a short rigid stem at CHANDELIER_C. THE SCIENTIST stands at sciSoles (x from sciAt, z
 *  SCI_Z; start SCI_L), facing the lens. His UPRIGHT things (they follow flipPt with him): THE GOGGLE PEDESTAL (screen-right, his LEFT) at
 *  GOGGLE_STAND_C, its velvet cushion at CHEST height GOGGLE_STAND_H (the goggles lie on it until 316: cast's); THE TEA TABLE (screen-left,
 *  his RIGHT) at TEA_TABLE_C, top at CHEST height TEA_TABLE_H (cup + saucer, teapot, folded newspaper: cast's); THE HAT STAND (screen-left,
 *  front) at HATSTAND_C, HATSTAND_H tall (a bowler on a hook: it rocks at the bonk, the hat STAYS on); THE CALENDAR EASEL (back-right) at
 *  CAL_EASEL_C, the tear-off pad centre CAL_C (CAL_W x CAL_H: "DAY n"). The room's own things (they flip with the room): THE DESK
 *  (SCI_DESK_C), THE WINDOW (WINDOW_C, WINDOW_W x WINDOW_H; dusk outside), THE BOOKSHELVES (SHELF_C, SHELF_W x SHELF_H; the meme's sliding book
 *  at BOOK_GAG_C), THE WALL CLOCK (CLOCK_C; a pendulum, no numbers), a rug. Key: THE CHANDELIER (STUDY_KEY_BEARING / EL). */
export const ST_X0 = -3.2, ST_X1 = 3.2, ST_BACK_Z = -3.0, ST_FRONT_Z = 6.0, FLIP_Y = 1.5, ST_CEIL = 2 * FLIP_Y;
export const CHANDELIER_C: V3 = [-0.85, 2.45, -1.7];
export const SCI_L: V3 = [0.2, GROUND_Y, -0.8], SCI_Z = SCI_L[2], SCI_SC = 1.0;
export const GOGGLE_STAND_C: V3 = [0.72, GROUND_Y, -1.05], GOGGLE_STAND_H = 1.0;
export const TEA_TABLE_C: V3 = [-0.5, GROUND_Y, -1.2], TEA_TABLE_H = 1.0;
export const HATSTAND_C: V3 = [-0.45, GROUND_Y, -0.6], HATSTAND_H = 1.75;
export const CAL_EASEL_C: V3 = [1.2, GROUND_Y, -1.28], CAL_C: V3 = [1.2, 1.42, -1.25], CAL_W = 0.5, CAL_H = 0.62;   // (fix B4) in front of the chandelier's sweep
export const SCI_DESK_C: V3 = [-1.7, GROUND_Y, -2.3];
export const WINDOW_C: V3 = [1.5, 1.75, ST_BACK_Z], WINDOW_W = 1.0, WINDOW_H = 1.5;
export const SHELF_C: V3 = [-1.9, GROUND_Y, ST_BACK_Z + 0.2], SHELF_W = 1.8, SHELF_H = 2.6;
export const BOOK_GAG_C: V3 = [-1.15, 1.9, ST_BACK_Z + 0.35];   // (cam pass) in C3meme's frame
export const CLOCK_C: V3 = [0.62, 2.25, ST_BACK_Z + 0.05];   // (cam pass) off the scientist's head in C3study
export const STUDY_KEY_BEARING = 95, STUDY_KEY_EL = 60;

// ---------------- soles / anchors (world, UNFLIPPED: apply flipPt for anything upright) ----------------
const Pk = (x: number, y: number, z: number): V3 => at(PARK, x, y, z);
const Ey = (x: number, y: number, z: number): V3 => at(EYE, x, y, z);
const St = (x: number, y: number, z: number): V3 => at(STUDY, x, y, z);
/** BEAN's soles (world, unflipped) in every park shot (1, 4) */
export const beanSoles = (_id: number, _t: number): V3 => Pk(...BEAN_L);
/** the "?" puff centre (world, unflipped; shots 1 + 4) */
export const puffPt = (): V3 => Pk(...PUFF_C);
/** BRAINY's soles (world; shot 2) */
export const brainySoles = (_id: number, _t: number): V3 => Ey(...BRAINY_L);
/** THE FLIP BUTTON's top (world; Brainy's palm lands here ON 182) */
export const flipBtnPt = (): V3 => Ey(FLIP_BTN_C[0], FLIP_BTN_C[1] + FLIP_BTN_R * 0.6, FLIP_BTN_C[2]);
/** THE SCREEN centre + THE LENS WINDOW centre (world) */
export const screenPt = (): V3 => Ey(...SCREEN_C);
export const lensWinPt = (): V3 => Ey(...LENSWIN_C);
/** THE SCIENTIST's soles (world, unflipped; shot 3) */
export const sciSoles = (id: number, t: number): V3 => St(sciAt(id, t).x, GROUND_Y, SCI_Z);
/** where the goggles rest on the cushion (world, unflipped) */
export const gogglePt = (): V3 => St(GOGGLE_STAND_C[0], GOGGLE_STAND_H + 0.04, GOGGLE_STAND_C[2]);
/** the tea table top centre (world, unflipped) */
export const teaPt = (): V3 => St(TEA_TABLE_C[0], TEA_TABLE_H, TEA_TABLE_C[2]);
/** the hat stand's foot + the calendar pad centre (world, unflipped) */
export const hatStandPt = (): V3 => St(...HATSTAND_C);
export const calPt = (): V3 => St(...CAL_C);

// ---------------- THE FLIP (the world roll + the upright counter-rotation) ----------------
/** THE WORLD ROLL (rad, 0..PI) at (id, t): the camera rolls this much about its forward axis (camAt adds it to the roll). Shot 1: PI (the
 *  upside-down park, frame 0); shot 2: 0; shot 3: 0 -> PI over 341-372 (THE ROLL, eased, settled ON 372: "upside down" 370-380 still), PI to
 *  586; shot 4: 0 (FOLLOW the right way up) -> PI over 648-676 (THE LOOP: == frame 0 from 676). */
export const flipAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 1) return Math.PI;
  if (id === 3) return f < 341 ? 0 : Math.PI * glide((f - 341) / 31);
  if (id === 4) return f < 648 ? 0 : Math.PI * glide((f - 648) / 28);
  return 0;
};
const rotAbout = (p: V3, o: V3, u: V3, a: number): V3 => {
  // Rodrigues: rotate p about the line (o, unit u) by angle a
  const v: V3 = [p[0] - o[0], p[1] - o[1], p[2] - o[2]], c = Math.cos(a), s = Math.sin(a), d = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const x: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  return [o[0] + v[0] * c + x[0] * s + u[0] * d * (1 - c), o[1] + v[1] * c + x[1] * s + u[1] * d * (1 - c), o[2] + v[2] * c + x[2] * s + u[2] * d * (1 - c)];
};
/** THE FLIP AXIS at (id, t): o = the camera position, u = the camera's LOCAL +z axis (= minus its forward direction) in world, a = flipAt.
 *  The camera itself is turned by the rotation (u, a) about o, so every UPRIGHT thing turned by the same rotation keeps its screen spot
 *  exactly (body / props: group.matrix = T(o) R(u, a) T(-o) x its own matrix; sets never use it). Uses the camera WITHOUT the kicks. */
export const flipAxis = (id: number, t: number): { o: V3; u: V3; a: number } => {
  const c = camBase(id, t * FPS), d = sub(c.look, c.pos), l = len(d) || 1;
  return { o: c.pos, u: [-d[0] / l, -d[1] / l, -d[2] / l], a: flipAt(id, t) };
};
/** an UPRIGHT point (world, unflipped) -> where it must be drawn (world) at (id, t): turned about the camera axis by the roll. Identity when
 *  flipAt is 0. Cast + fx place every character card, held prop and fx card through it; body / props use flipAxis for their upright groups. */
export const flipPt = (id: number, t: number, p: V3): V3 => { const A = flipAxis(id, t); return A.a === 0 ? p : rotAbout(p, A.o, A.u, A.a); };
/** the extra ROLL (rad) an upright camera-facing CARD needs at (id, t) (cards: Place.roll += flipRoll; fx cards copy the camera's quaternion
 *  and need none) */
export const flipRoll = (id: number, t: number) => flipAt(id, t);

// ---------------- story state (pure functions of (id, t)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 2, h = 1, o = 2) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never at 0 / 679) */
export const BLINKS = [612, 630];
/** BEAN's lids (cast: simple cartoon lids with a few lashes). l / r 0..1 closed; any = max */
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** BRAINY's idle blinks (shot 2) + THE SCIENTIST's (shot 3: never in the meme 547-586, never ON a key word) */
export const BRAINY_BLINKS = [100, 138, 228];
export const SCI_BLINKS = [270, 306, 460, 488, 530];
const blinkOf = (L: number[], t: number) => { const f = t * FPS; let b = 0; for (const p of L) b = Math.max(b, lidEnv(f, p)); return b; };
export const brainyBlinkAt = (t: number) => blinkOf(BRAINY_BLINKS, t);
export const sciBlinkAt = (t: number) => blinkOf(SCI_BLINKS, t);
/** BEAN in shot 1 (THE HOOK; values at 0 == endAt(4) at 679). confused (0..1 the unbothered-confused "hm" face: brows a touch up, a small
 *  flat mouth, eyes at the lens: 1), glance (0..1 he glances UP at the hanging lawn + trees 22-44: eyes + a small head tilt up, back by 44),
 *  deadpan (0..1 "Seriously.": a flat mouth, level eyes 48-76), nod (-1..1 ONE slow deadpan nod 55-67). Arms relaxed (REST: hands at his
 *  sides, never in front of the hips) or a tiny palms-out shrug at chest height (cast's choice); never a point. */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { confused: 0, glance: 0, deadpan: 0, nod: 0 };
  return { confused: k1(f, [[0, 1], [48, 1], [54, 0]]), glance: k1(f, [[22, 0], [28, 1], [38, 1], [44, 0]]), deadpan: k1(f, [[48, 0], [54, 1], [72, 1], [78, 0.6]]),
    nod: f > 55 && f < 67 ? Math.sin(((f - 55) / 12) * Math.PI) : 0 };
};
/** THE "?" PUFF (fx; shots 1 + 4): on (0..1 scale: 1 at 0, pops away 56-62; shot 4: pops back 664-672 -> 1 at 679), bob (loop-safe -1..1,
 *  cycSin). A small white thought puff (ink rim, glyph cloudPath) with a bold ink "?" (glyph drawQuestion style), beside his head screen-
 *  right (PUFF_C), never over his face, below the hook text. */
export const puffAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 1) return { on: f < 56 ? 1 : popOut(f, 56, 62), bob: cycSin(f, 1) };
  if (id === 4) return { on: f < 664 ? 0 : k1(f, [[664, 0], [669, 1.1], [672, 1]]), bob: cycSin(f, 1) };
  return { on: 0, bob: 0 };
};
/** THE LENS WIPE (ov_lens.tsx overlay, global frame; the hard cut 80 happens under full cover): grow (0..1 a round cartoon LENS (a chunky
 *  brass-gold ring + ink rim, warm glassy light inside, a big white highlight crescent) swells from BEAN's eye (x0, y0 = EYE_SCR) to cover
 *  the whole frame 70-79), cover (0..1: 1 over 79-82), shrink (0..1 after the cut the disc SHRINKS onto THE LENS WINDOW (x1, y1 =
 *  LENSWIN_SCR) 82-88, its glass fading so the room shows round it: a match cut onto the window's own brass ring). Outside 70-88: nothing. */
export const lensAt = (f: number) => {
  const on = f >= 70 && f < 88, grow = smooth((f - 70) / 9), shrink = smooth((f - 82) / 6);
  return { on, grow: on ? grow : 0, shrink: on ? shrink : 0, cover: !on ? 0 : f < 79 ? grow : f < 82 ? 1 : 1 - shrink, x0: EYE_SCR[0], y0: EYE_SCR[1], x1: LENSWIN_SCR[0], y1: LENSWIN_SCR[1] };
};
/** THE SCREEN PICTURE (body; shot 2): on (0..1 the park picture fades up on THE CURVED SCREEN as the window light arrives 92-104), rot (rad:
 *  the picture's spin about the screen centre: 0 = upright; THE LENS FLIPS IT 110-120 -> PI (settled ON "picture" 123); THE BRAIN FLIPS IT
 *  BACK 182-192 -> 0 with a tiny overshoot, SETTLED ON "back" 194), glow (0..1 a happy brighten when upright again 192-200). */
export const screenAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { on: 0, rot: 0, glow: 0 };
  const rot = f < 182 ? Math.PI * glide((f - 110) / 10) : Math.PI * (1 - glide((f - 182) / 10));   // (cam pass) no overshoot: upright + STILL from 192, settled ON 194
  return { on: k1(f, [[92, 0], [104, 1]]), rot, glow: k1(f, [[192, 0], [196, 1], [206, 0.4]]) };
};
/** the screen picture's rotation (rad): the brief's contract name for screenAt(id, t).rot */
export const screenFlipAt = (id: number, t: number) => screenAt(id, t).rot;
/** THE BIG FLIP BUTTON (body; shot 2): press (0..1 the dome pushed down by Brainy's flat palm: 179-182 down, ON 182, up 186-190), glow
 *  (0..1 it lights up 182-196, fading to 0.3) */
export const buttonAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { press: 0, glow: 0 };
  return { press: k1(f, [[179, 0], [182, 1], [186, 1], [190, 0]]), glow: k1(f, [[181, 0], [183, 1], [196, 1], [210, 0.3]]) };
};
/** BRAINY (cast; shot 2; brainySoles, BRAINY_SC, behind his desk facing the lens). look (0 = the lens, -1 = over his shoulder at THE SCREEN
 *  behind him, 1 = down at THE FLIP BUTTON), watch (0..1 turned to watch the screen proudly 106-140), wave (0..1 a cheery hello wave with
 *  his RIGHT open palm at shoulder height 148-162: "your brain"), sneak (0..1 "quietly": a shifty side glance left-right + a hunched tiptoe
 *  lean toward the button 164-180), press (0..1 his LEFT flat open palm comes DOWN on the button at chest height 178-182, ON 182, lifts
 *  186-190), taDa (0..1 the smug two-hand open-palm "ta-da" at chest height 195-214, no thumbs-up), proud (0..1 beaming 192-249), relax
 *  (0..1 the satisfied lean-back in THE PAUSE 214-249: hands loosely clasped at chest height, eyes half-smiling but OPEN). */
export const brainyAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { look: 0, watch: 0, wave: 0, sneak: 0, press: 0, taDa: 0, proud: 0, relax: 0 };
  if (id !== 2) return Z;
  return { look: k1(f, [[104, 0], [110, -1], [136, -1], [142, 0], [176, 0], [179, 1], [186, 1], [189, -1], [194, -1], [197, 0]]),
    watch: k1(f, [[104, 0], [110, 1], [136, 1], [142, 0]]), wave: k1(f, [[147, 0], [151, 1], [158, 1], [162, 0]]), sneak: k1(f, [[163, 0], [167, 1], [177, 1], [180, 0]]),
    press: k1(f, [[177, 0], [182, 1], [186, 1], [190, 0]]), taDa: k1(f, [[194, 0], [198, 1.06], [200, 1], [212, 1], [216, 0]]), proud: k1(f, [[190, 0], [195, 1]]),
    relax: k1(f, [[214, 0], [222, 1]]) };
};
/** THE GAS CHANDELIER (body draws the fixture + its glass shades + flames; lightfx its glow; shot 3): flare (0..1 the flames: a low blue
 *  pilot 0.15 before 249, FLARE ON 249 (a quick warm overshoot to 1.25 at 251, settling to 1 by 256: "whoomph"), flutter (loop-free
 *  -1..1 a gentle flame flutter, never a strobe). Matches LOOK_RAMPS dusk -> lamplit 249-257. */
export const lampAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { flare: 0, flutter: 0 };
  return { flare: k1(f, [[248, 0.15], [249, 1.15], [251, 1.25], [256, 1]]), flutter: Math.sin(f * 0.37) * 0.6 + Math.sin(f * 0.91 + 1.3) * 0.4 };
};
/** THE SCIENTIST's adaptation (0..1 confidence): 1 before the goggles' effect, drops to 0 over THE ROLL (341-372), 0 through the wobble +
 *  the tea miss, climbs back 450-500 ("after a while"), 1 to the end (the meme). Shots other than 3: 0. */
export const adaptAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return 0;
  return f < 450 ? 1 - smooth((f - 341) / 31) : smooth((f - 450) / 50);
};
/** THE SCIENTIST (cast; shot 3; sciSoles; UPRIGHT via flipPt). x (soles x LOCAL, z SCI_Z: SCI_L, a confident stroll 466-494 to -0.05),
 *  walk (frames: the gait phase while strolling 466-494; NaN otherwise), look (0 = the lens, 1 = screen-right (the goggle pedestal), -1 =
 *  screen-left (the tea table / hat stand), 2 = up), proud (0..1 "a scientist": chin up, both hands at his waistcoat lapels at CHEST height
 *  290-310), reach (0..1 his LEFT hand reaches the goggles on the chest-height cushion 310-316), goggles (0 on the cushion .. 1 in both hands
 *  at chest height (316-318) .. 2 ON his face (318-324: lifted with the hands at the SIDES of his head, settled ON 324 "glasses"); hands down
 *  326-332), dizzy (0..1 woozy after THE ROLL 344-450: a slow sway, little wobble lines (fx), eyes round + open), wobble (-1..1 the tipsy-free
 *  wobble 384-404), bump (0..1 the BONK into the hat stand ON 392 with his RIGHT shoulder: an impact envelope), cup (0..1 cup + saucer in his
 *  LEFT hand at chest height from 418 to the end), teapot (0..1 the teapot in his RIGHT hand 420-446, picked off + put back on the tea table),
 *  pour (0..1 the teapot tilt 428-440), miss (0..1 ROUND tea droplets plop into the SAUCER beside the cup 432-446: fx), wave (0..1 a cheery
 *  open-palm wave with his RIGHT at shoulder height 497-506), paper (0..1 the folded NEWSPAPER in his RIGHT hand 506-544 (off + back onto
 *  the tea table)), read (0..1 reading it, calm, at chest height below his chin 511-538), smile (0..1 a calm contented smile 470-586). */
export const sciAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { x: SCI_L[0], walk: NaN, look: 0, proud: 0, reach: 0, goggles: 0, dizzy: 0, wobble: 0, bump: 0, cup: 0, teapot: 0, pour: 0, miss: 0, wave: 0, paper: 0, read: 0, smile: 0 };
  if (id !== 3) return Z;
  const walking = f >= 466 && f < 494;
  return { ...Z, x: k1(f, [[466, SCI_L[0]], [494, -0.05]]), walk: walking ? f : NaN,
    look: k1(f, [[306, 0], [310, 1], [316, 1], [320, 0], [400, 0], [414, -1], [420, -1], [448, -1], [454, 0], [504, 0], [508, -1], [511, -0.3], [538, -0.3], [542, -1], [545, 0]]),
    proud: k1(f, [[288, 0], [294, 1], [306, 1], [310, 0]]), reach: k1(f, [[309, 0], [314, 1], [318, 0]]),
    goggles: k1(f, [[314, 0], [317, 1], [319, 1], [323, 2]]), dizzy: k1(f, [[344, 0], [372, 1], [440, 1], [456, 0]]),
    wobble: f >= 384 && f < 404 ? Math.sin(((f - 384) / 10) * Math.PI * 2) * (1 - (f - 384) / 24) : 0, bump: wob(f, 392, 1, 5),
    cup: k1(f, [[417, 0], [422, 1]]), teapot: k1(f, [[419, 0], [424, 1], [442, 1], [447, 0]]), pour: k1(f, [[427, 0], [431, 1], [438, 1], [442, 0]]),
    miss: k1(f, [[432, 0], [436, 1], [446, 1], [450, 0]]), wave: k1(f, [[496, 0], [499, 1], [503, 1], [506, 0]]),
    paper: k1(f, [[506, 0], [510, 1], [540, 1], [544, 0]]), read: k1(f, [[510, 0], [514, 1], [536, 1], [540, 0]]), smile: k1(f, [[466, 0], [476, 1]]) };
};
/** THE HAT STAND (body; shot 3; upright): wobble (-1..1 it rocks on its foot after the bonk ON 392, decaying by ~420; the bowler STAYS on its
 *  hook; it never falls, never touches his face) */
export const hatStandAt = (id: number, t: number) => {
  const f = t * FPS;
  return { wobble: id === 3 && f >= 392 ? Math.sin((f - 392) * 0.7) * Math.exp(-(f - 392) / 8) : 0 };
};
/** THE TEAR-OFF CALENDAR (body; shot 3; on its easel, upright): day (the page showing: "DAY n" in bold ink under a red header bar), next (the
 *  page underneath), flip (0..1 the top page curling up + off over the 2 frames before each flip frame; the torn page flutters away: body).
 *  DAY 1 from 249; "For days": pages ON DAY_FLIPS (404 .. 416) -> "DAY 8" SETTLED from 416 (ON "days" 417: no motion), held to 586. */
export const DAY_FLIPS = [404, 406, 408, 410, 412, 414, 416];
export const daysAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { day: 1, next: 2, flip: 0 };
  let n = 0, flip = 0;
  for (const x of DAY_FLIPS) { if (f >= x) n++; else if (f >= x - 2) { flip = smooth((f - (x - 2)) / 2); break; } }
  return { day: 1 + n, next: 2 + n, flip };
};
/** THE ROOM GOES ON (body / props; shot 3, the room's own things, flipped with it): pendulum (rad: the wall clock's swing, gentle, all shot
 *  3), book (0..1 THE MEME's background gag: a book at BOOK_GAG_C slides out of its shelf 556-562 and "falls" toward the room's floor = the
 *  TOP of the frame 562-572, landing softly on the rug; far from him: nothing falls ON anyone) */
export const roomAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { pendulum: 0, book: 0 };
  return { pendulum: 0.22 * Math.sin((f / 30) * Math.PI * 2 * 0.5), book: k1(f, [[556, 0], [572, 1]]) };
};
/** THE MEME "THE TOTALLY-NORMAL SIP" (shot 3, 547-586; the scientist; see the header): on (0..1 546-548), look (0..1 his face square to the
 *  LENS 544-548), sip (0..1 the cup rises FROM BELOW to his moustache 550-558, held 558-566 (the sip), lowered to the saucer 566-572), nod
 *  (-1..1 ONE slow knowing nod 572-584), smile (0..1 a tiny content closed-mouth smile 568-586), brow (0..1 one brow lifts a hair 574-586:
 *  no wiggle). Eyes round + open + level, behind the goggle glass (the glass stays clear: eyes READABLE). The cup + saucer: his LEFT hand
 *  holds the saucer at chest height, his RIGHT lifts the cup. */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { on: 0, look: 0, sip: 0, nod: 0, smile: 0, brow: 0 };
  return { on: k1(f, [[546, 0], [548, 1]]), look: k1(f, [[544, 0], [548, 1]]), sip: k1(f, [[550, 0], [558, 1], [566, 1], [572, 0]]),
    nod: f > 572 && f < 584 ? Math.sin(((f - 572) / 12) * Math.PI) : 0, smile: k1(f, [[568, 0], [574, 1]]), brow: k1(f, [[574, 0], [580, 1]]) };
};
/** FOLLOW + THE LOOP (shot 4; BEAN). sign (0..1.08 the FOLLOW sign pops up in his RIGHT fist 586-592: the pole at CHEST height, the board
 *  beside his head SCREEN-LEFT; 0 from 644), grin (0..1 a proud grin 592-640), nod (-1..1 a little proud nod 602-618), poof (0..1 the WHOLE
 *  sign + pole shrink uniformly into puffs 636-644), look (-1..1 he glances round, puzzled, as the world rolls 650-670, back to the lens by
 *  672), confused (0..1 back to frame 0's "hm" face 656-672 -> 1). THE LOOP rule: at 679 every value equals hookAt at 0 (confused 1, glance
 *  0, deadpan 0, nod 0; puffAt on 1) and the camera is C1hook with flipAt PI. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, nod: 0, poof: 0, look: 0, confused: 0 };
  if (id !== 4) return Z;
  const poof = k1(f, [[636, 0], [644, 1]]);
  return { sign: f >= 644 ? 0 : k1(f, [[586, 0], [590, 1.08], [592, 1]]) * (1 - poof), grin: k1(f, [[590, 0], [596, 1], [636, 1], [644, 0]]),
    nod: f > 602 && f < 618 ? Math.sin(((f - 602) / 16) * Math.PI * 2) * 0.5 : 0, poof,
    look: f > 650 && f < 672 ? Math.sin(((f - 650) / 22) * Math.PI * 2) * 0.8 : 0, confused: k1(f, [[656, 0], [672, 1]]) };
};
/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL, RL_PAL, TN_PAL: the copied kits import them) */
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
/** "Upside Down"'s things. BEAN: a LONG-SLEEVED teal hoodie (cuffs at both wrists, a darker hood rim + pocket line) over a white tee, navy
 *  jeans, white sneakers; the same head (skin, messy brown hair, red nose). THE PARK: lush golden-hour grass, a big round tree, a peach-to-
 *  lilac sky, hazy far hills + a little far town, the low sun; his round TURF TUFT (a fat little disc of the same lawn with a few daisies +
 *  a soft root-brown underside). THE "?" PUFF: a soft white cloud puff with an ink rim. THE EYE CINEMA: plum-red velvet walls + curtains,
 *  gold trim + brass, a warm wood floor with a red runner, cream seats in red plush, THE LENS WINDOW's thick brass ring + warm glass, THE
 *  SCREEN a warm cream with a gold frame, BRAINY's desk teal with brass dials + a big red FLIP dome, little shell sconces (warm). BRAINY:
 *  a bubblegum-pink round bean, darker pink brain-fold squiggles on his head top, a red usher's cap with a gold band, a red waistcoat with
 *  gold buttons over long cream sleeves. THE STUDY: deep green striped wallpaper, dark mahogany panels + shelves, brass instruments, a
 *  burgundy rug, a violet dusk window, THE GAS CHANDELIER (brass arms, frosted tulip glass shades, warm flames). THE SCIENTIST: rosy skin, a
 *  bushy dark-brown moustache, neat side hair, a brown tweed waistcoat, a white long-sleeved shirt, a red bowtie, grey trousers, brown shoes;
 *  THE GOGGLES: chunky round brass rims, pale blue-clear glass with white glints, a brown leather strap. The tea things: white china with a
 *  blue rim; the tea a warm amber-brown (ROUND droplets only). The calendar: cream paper with a red header bar, "DAY n" in bold ink. The
 *  FOLLOW sign = the pink pill. */
export const UD_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", hoodie: "#2ab4a8", hoodieDk: "#1a8a80", tee: "#ffffff", jeans: "#2a3a6a", jeansDk: "#1c2848",
  sneaker: "#f8f6f0", sneakerSole: "#d8d4cc", ink: "#241726", sweat: "#bfe8ff", cheek: "#ff9a9a", lid: "#ffcfa6", lash: "#241726", mouthDk: "#5a1e2a",
  grass: "#7cc04a", grassDk: "#3e8a3a", grassLit: "#c8e070", hill: "#5a8a5a", valley: "#8aa0d8", farHill: "#9a8ac8", town: "#e8a090",
  tree: "#3e9a4a", treeDk: "#25603a", trunk: "#7a4e30", skyLow: "#ffb070", skyHigh: "#a890d8", sun: "#ffd890", daisy: "#ffffff", daisyEye: "#ffd23a",
  tuft: "#7cc04a", tuftDk: "#3e8a3a", tuftRoot: "#8a5a3a",
  cloud: "#ffffff", cloudShade: "#e6e8f4",
  velvet: "#9a2a4a", velvetDk: "#5e1a34", curtain: "#b8304a", curtainDk: "#7a1a30", gold: "#e8b84a", goldDk: "#a8782a", brass: "#d8a83a", brassDk: "#8a6a2a",
  cinemaFloor: "#8a5a3a", runner: "#c8304a", seat: "#c8304a", seatDk: "#8a1a30", seatTrim: "#fff0d8", lensGlass: "#fff2c8", lensGlassDk: "#e8c070",
  screen: "#fff4e0", screenFrame: "#e8b84a", desk: "#2a9a90", deskDk: "#1a6a64", button: "#e8303a", buttonHi: "#ff8a8a", buttonDk: "#a8182a",
  dial: "#fff8e8", reel: "#3a3a4a", sconce: "#ffe0a0",
  brainy: "#ff9ab8", brainyDk: "#e06a8e", brainFold: "#e06a8e", cap: "#e0303a", capBand: "#ffd23a", waistcoat: "#c8303a", waistcoatDk: "#8a1a2a", sleeve: "#fff0dc", button2: "#ffd23a",
  wallpaper: "#2e6a4a", wallpaperB: "#3e7a5a", wood: "#6a3a24", woodDk: "#44220f", rug: "#8a2a3a", rugB: "#d8a860", duskSky: "#6a5aa8", duskSkyLow: "#d890a8",
  chandelier: "#d8a83a", shade: "#fff4e0", flame: "#ffd27a", flameBlue: "#7ab0ff", book: "#a8302a", bookB: "#2a5a8a", bookC: "#d8a83a", globe: "#5aa0c8",
  sciSkin: "#ffc8a0", sciSkinDk: "#e09a78", moustache: "#4a2a18", sciHair: "#5a3a22", tweed: "#8a5a3a", tweedDk: "#5e3a22", shirt: "#fffaf0", bowtie: "#d8243a",
  trousers: "#7a7a88", shoe: "#5a3a22", goggleRim: "#d8a83a", goggleRimDk: "#8a6a2a", goggleGlass: "#d8f0ff", strap: "#7a4a2a",
  china: "#ffffff", chinaRim: "#3a6ad8", tea: "#b8742a", teaHi: "#e8a860", paper: "#f4ecd8", paperInk: "#8a8070",
  hatStand: "#5e3a22", bowler: "#2a2430", velvetCushion: "#5a2a6a", pedestal: "#6a3a24",
  plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", calendar: "#fff8ec", calRed: "#e8303a", calInk: "#241726",
  gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a",
  spark: "#fff6c8", sparkGold: "#ffd23a", star: "#ffe25a", poof: "#ffffff", stampRed: "#e0242a", follow: "#ff4a6a", followText: "#ffffff",
  // (glyph / kit compat names)
  plate: "#fff4dc", plateCream: "#fff4dc", card: "#ffffff",
};
/** (kit compat: copied modules that still read SM_PAL / RE_PAL / BL_PAL / CH_PAL / ST_PAL get UD_PAL; rename to UD_PAL when you touch them) */
export const SM_PAL = UD_PAL;
export const RE_PAL = UD_PAL;
export const BL_PAL = UD_PAL;
export const CH_PAL = UD_PAL;
export const ST_PAL = UD_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word (the shot-1 PUSH 64-80 is a travel that ends under THE LENS WIPE;
// the shot-2 TURN 90-110 is a RIDE through the room's side; THE ROLL 341-372 is the gag itself on a camera that holds its position).
// Key-word frames: Your 0 eyes 8 see 14 everything 20 UPSIDE 30 DOWN 40 SERIOUSLY 55 | (push 64-80 + THE LENS WIPE 70-88, HARD CUT 80) The
// 83 LENS 88 in 95 your 98 eye 103 (turn 90-110) FLIPS 110 the 119 PICTURE 123 | (glide 142-160) Your 147 BRAIN 153 just 161 QUIETLY 167
// FLIPS 182 it 191 BACK 194 [THE PAUSE 206-249] | NOW 249 (HARD CUT, THE STUDY: the chandelier flares) the 255 weird 258 part 266 | A 290
// SCIENTIST 294 once 310 wore 317 GLASSES 324 that 336 TURNED 341 [THE ROLL 341-372] the 349 WHOLE 353 WORLD 361 UPSIDE 370 DOWN 380 | (glide
// 380-398) FOR 410 DAYS 417 | (glide 450-470) AND 450 after 456 a 465 while 467 | HIS 497 BRAIN 503 MADE 511 the 517 upside-down 521 world 539
// (push-in 528-546) FEEL 547 NORMAL 554 [THE MEME 547-586] | FOLLOW 586 (HARD CUT, THE PARK) for 598 more 604 weird 611 body 620 FACTS 628 |
// THE LOOP glide 640-662 + THE ROLL 648-676 -> C1hook -> frame 0.
// ---- shots 1 + 4: THE PARK (the watermark corner: in the flipped frame it shows the hanging lawn far away: keep it plain, no tree canopy) ----
// C1hook (0-64, 662-679): frame 0 + THE LOOP's landing (flipAt PI: THE WHOLE PARK upside down round him; he is framed as an un-rolled camera
// would frame him): BEAN BIG, FULLY in frame (head to sneakers + his tuft), his face + the "?" puff below HOOK_CLEAR_Y .34; THE SUN DISC low
// in the flipped sky BELOW him (cam pass: never behind his body / face / the puff, never in the watermark corner)
const C1hook = (f: number) => K(f, Pk(0.2, 1.3, 4.15), Pk(0.2, 1.18, 0.1), 40);
// C1in (80): THE PUSH's end (under the wipe): close on BEAN's eye (aim the whole push at BEAN_EYE so it stays near EYE_SCR -> centre)
const C1in = (f: number) => K(f, Pk(0.08, 1.37, 0.95), Pk(...BEAN_EYE), 40);
// C4follow (586-640): BEAN waist-up, the FOLLOW board SCREEN-LEFT of his head (whole board in frame, >= 6 %), THE SUN DISC low beside him
// (never behind his face or the board), the park the RIGHT way up
const C4follow = (f: number, d = 0) => K(f, Pk(-0.1, 1.27, 2.6 - 0.0004 * d), Pk(-0.1, 1.23, 0.1), 42);   // (cam pass) low camera: THE SUN DISC sits clear right of the board + head
// ---- shot 2: THE EYE CINEMA (the watermark corner = plain velvet wall / ceiling: no sconce, lens ring, plate or screen frame there) ----
// C2lens (80-90): THE LENS WINDOW big (its round brass ring at LENSWIN_SCR: the wipe shrinks onto it), the golden park glowing through it,
// "LENS" >= 6 % under it (SETTLED ON 88), the top of the seat rows in the foreground
const C2lens = (f: number) => K(f, Ey(0, 1.55, -0.9), Ey(0, 1.5, EY_FRONT_Z), 46);
// C2turn (100): the mid-key of THE TURN (RIDE 90-110): swinging round along the room's right side (above the seats, clear of the desk)
const C2turn = (f: number) => K(f, Ey(0.9, 1.62, 0.8), Ey(-2.2, 1.55, 0.5), 46);
// C2screen (110-142): THE CURVED SCREEN whole (the picture's spin 110-120 + "upside down" ON 123), Brainy at his desk front-right, the seat
// backs in the foreground
const C2screen = (f: number, d = 0) => K(f, Ey(0.35, 1.7, 2.5 - 0.0003 * d), Ey(0.35, 1.58, EY_BACK_Z), 50);
// C2desk (160-249): Brainy waist-up behind his desk, THE FLIP BUTTON + the "FLIP" plate (>= 6 %, ON 182), THE SCREEN behind him (the spin
// back 182-192, upright ON 194)
const C2desk = (f: number, d = 0) => K(f, Ey(0.95, 1.45, 2.3 - 0.0003 * d), Ey(1.0, 1.2, -2.6), 44);   // (fix B6) look raised: the screen's top edge sits BELOW the watermark badge (only the plain pelmet velvet there)   // (cam pass) tilted down: the pelmet scallops out of the watermark corner
// ---- shot 3: THE STUDY (every key LEVEL at FLIP_Y: pos.y == look.y == FLIP_Y; the watermark corner = plain wallpaper / ceiling, also after
//      THE ROLL (then it shows the rug side of the room): no chandelier, window, shelf top or clock there) ----
// C3study (249-380): the scientist full figure (centre), THE CHANDELIER (its flare ON 249 = the turn's cause), the goggle pedestal (screen-
// right), the tea table + the hat stand (screen-left); THE ROLL 341-372 happens on this camera (its position holds)
const C3study = (f: number, d = 0) => K(f, St(0.2, FLIP_Y, 4.6 - 0.0003 * d), St(0.2, FLIP_Y, -1.0), 44);
// C3wobble (398-450): closer: him (wobble + bonk), the hat stand, the tea table, THE CALENDAR EASEL ("DAY 8" >= 6 % ON 417)
const C3wobble = (f: number, d = 0) => K(f, St(0.4, FLIP_Y, 3.5 - 0.0003 * d), St(0.4, FLIP_Y, -1.2), 50);
// C3adapt (470-528): him full figure strolling + waving + reading, the upside-down room round him
const C3adapt = (f: number, d = 0) => K(f, St(0.3, FLIP_Y, 3.6 - 0.0003 * d), St(0.3, FLIP_Y, -1.0), 48);   // (cam pass) the calendar whole (no partial "DAY 8")
// C3meme (546-586; the push-in 528-546): him waist-up big, face square to the lens, the cup + saucer at his chest, the upside-down room behind
// (the chandelier, the shelves with THE BOOK, the clock)
const C3meme = (f: number, d = 0) => K(f, St(0.1, FLIP_Y, 1.75 - 0.0002 * d), St(0.1, FLIP_Y, -0.9), 48);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(64), C1in(80)],
  2: [C2lens(80), C2lens(90), C2screen(110), C2screen(124, 14), C2desk(142), C2desk(249, 107)],   // (fix B7) glide 124-142: "brain" (153) on a still camera
  3: [C3study(249), C3study(374, 125), C3wobble(390), C3wobble(450, 60),   // (fix B8) glide 374-390: the bonk (392) on a still camera
     C3adapt(470), C3adapt(528, 58), C3meme(546), C3meme(586, 40)],
  4: [C4follow(586), C4follow(640, 54), C1hook(662), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). Shot 1's push: rested start, moving end.
 *  Shot 2's TURN: rested at both ends, through C2turn (the look point sweeps window -> side wall -> screen: never a degenerate half-turn). */
export const RIDE: Record<number, Path[]> = {
  1: [{ k: [C1hook(64), C1in(80)], rest: [true, false] }],
  2: [{ k: [C2lens(90), C2turn(100), C2screen(110)], rest: [true, true] }],
};
/** camera shakes: [frame, amplitude] (THE FLIP slap 182, the goggles' clank 324, the bonk 392). Never at the loop, never during THE ROLL. */
const KICKS: [number, number][] = [[182, 0.0006], [324, 0.0005], [392, 0.0006]];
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
/** the story camera WITHOUT the kicks and WITHOUT THE ROLL (flipAxis / flipPt use it) */
export const camBase = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  return Q ? camPathAt(Q, f) : camKey(CAMS[id], f);
};
/** the story camera at (id, f): camBase + THE ROLL (flipAt: added to roll; world.ts applies cam.rotateZ(roll)) + the kicks */
export const camAt = (id: number, f: number): Cam => {
  const b = camBase(id, f);
  const c: Cam = { pos: b.pos, look: b.look, fov: b.fov, roll: b.roll + flipAt(id, f / FPS) };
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
// (678 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [64, 0.035], [79, 0.04], [80, 0.03], [248, 0.03], [249, 0.03], [528, 0.03], [546, 0.04],
  [585, 0.04], [586, 0.04], [640, 0.04], [662, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
