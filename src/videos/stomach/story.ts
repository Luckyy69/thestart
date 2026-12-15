// "Stomach Eats Itself" (YOUR STOMACH EATS ITSELF: your stomach is full of acid strong enough to digest meat, like the meat you're made of.
// Why doesn't it eat itself? A thick layer of SLIME (the mucus-bicarbonate barrier). THE TWIST: it DOES eat itself, a little every day, so
// your stomach REBUILDS its whole lining every few days): Bean Stories short, timed to ~/stomach-short/voice/words.json (56 words, the last
// word "facts." ends 21.57 s = frame 647; voice.wav 21.88 s; a 0.8 s pause is already in the voice before "Now the weird part" ("slime." ends
// 288 -> "Now" 332)). TOTAL 687 frames (22.9 s) = the voice + a ~1.3 s loop tail (the FOLLOW sign POOFs, BEAN takes a bite of his burger,
// his eyes go wide, the little thought bubble with Tummy pops back in = frame 0). The mix is exactly MIX_SAMPLES = 1099200 samples at 48 kHz.
// THE FACT (SCRIPT.md): gastric juice is pH ~1.5-3.5 (HCl) and with pepsin digests protein, meat included (Guyton & Hall; Schubert 2014); a
// mucus-bicarbonate layer keeps acid + pepsin off the lining (Allen & Flemstrom 2005); the surface cells of the lining wear away and are
// replaced every ~3-5 days (Karam 1999).
//
// ===================== THE CHANNEL UPDATE (user-approved standard; after "Right Ear") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Stomach.tsx exactly like rightear): "YOUR / STOMACH / EATS ITSELF" ("ITSELF"
//   yellow). ("STOMACH EATS" on one line needs 8.2 em = 121 px at maxW 0.92, under the 140 px standard and 12 chars > the 11-char rule, so
//   the brief's fallback is used.) White with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the
//   watermark band (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM 0.345), eases out by HOOK_OUT 60 (cam pass: gone before the burger drop 60-68), the key word punches ON the stomach reveal
//   (HOOK_PULSE 20). Frame 0's composition leaves room for it: BEAN's face, the burger and THE THOUGHT BUBBLE sit BELOW HOOK_CLEAR_Y 0.37 in
//   C1hook; in shot 2 (18-70) Tummy's face, the ACID gauge + its plate sit below it too. Captions OFF 0-18 (CAP_OFF: the hook text says "your
//   stomach"), then at the bottom.
// 2 SHORT: 22.9 s, 5 shots, 4 hard cuts (18 under THE CLOUD WIPE, 187, 491, 595), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Your stomach is full of acid. Strong enough to digest meat. Like... the meat you're made of."), ONE
//   explanation ("So why doesn't it eat itself? A thick layer of slime."), ONE twist ("Now the weird part. It does eat itself. A little, every
//   day."), the peak ("So your stomach rebuilds its whole lining every few days."), the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("acid" 30, "digest meat" 72-84, "the meat you're made of" 142-157,
//   "eat itself?" 208-213, "slime" 273, "Now" 332, "does eat itself" 384-395, "a little every day" 434-454, "rebuilds" 512, "lining" 538,
//   "every few days" 549-564, "Follow" 595): glides >= 18 frames, eased, never a whip, never through a wall / prop / character. Cuts: 18 (THE
//   CLOUD WIPE: the thought bubble swells over the frame 9-16, HARD CUT under full cover at 18, bursts open 20-27 onto THE STOMACH), 187 ("So
//   why...": THE LINING WALL), 491 ("So your stomach rebuilds": THE REBUILD), 595 ("Follow": back at THE PICNIC). THE LOOP: 686 flows into 0
//   (C5follow glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE PICNIC "golden" (shots 1 + 5 = THE LOOP: a grassy hill park at golden hour, the LOW sun
//   (PARK_SUN_BEARING / EL) from the back-right, warm rims, long shadows across the grass, blue shade, warm haze + motes, THE SUN DISC in
//   frame (cam pass: C5follow)) -> THE STOMACH "factory" (shots 2-3: a cosy pink factory room lit by THE BIG CEILING LAMP (warm white) + the
//   lime up-glow of the ACID POOL) -> **THE TURN "Now the weird part" (332, C3wall STILL): THE CEILING LAMP FLICKERS to a WARNING AMBER
//   (332-340, one soft dip, never a strobe) and the "!" WARNING GAUGE on the wall spins: "warning"** (cause + effect in ONE frame) -> shot 4
//   opens "warning" (amber), the lamp returns to warm white when the lining is rebuilt (540-548, "factory"), and flicks back to amber ON THE
//   CHOMP (577-583, "warning": the meme) -> "golden" (595-687 = frame 0: THE LOOP).
// 4 FACES one feeling per line (BEAN: horror mid-chew // Tummy: proud of his acid / delighted by the fizz / slowly suspicious at the meat on
//   the monitor (BEAN: gasp + hides his arm) // puzzled "?" / proud of the slime / approving nod // startled by the lamp / worried / sad as the
//   tiles fall // busy rebuilding / proud of the last tile -> THE MEME // BEAN: relieved + proud FOLLOW -> the bite -> horror again = frame 0).
//   THE MEME ONLY at the peak (576-594): "THE DEAD-INSIDE DEFLATE" (memeAt): Tummy has just pressed in the LAST tile and is grinning, proud;
//   CHOMP: the tile right beside his head gets nibbled again; his grin drops to a FLAT-LINE mouth, he turns his face to the LENS and stares
//   (round cute cartoon eyes, open + level, pupils normal size, looking just through the lens: NOT half-lidded, NOT pin-pupils), his whole
//   body slowly DEFLATES (a soft squash down ~6 %, shoulders sinking), his hard hat slides slowly askew, one tiny eye-twitch (a 2-frame
//   shudder of one eye's outline, never a lid drop), the trowel still held at chest height; a deflated tuba "womp". New: not the buffering
//   stare (name), the stare-down (stare), the staring contest (blink), the slow clap, the statue, the secondhand cringe, the mirror wink,
//   the smug brow wiggle (rightear), the smug chew, the side-eye, the nope, the proud nightlight, the green puffer, the bed-head reboot, the
//   "O" + cork pop; no wink, no jaw drop, no heart / bulging eyes.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; here a LONG-SLEEVED sky-blue hoodie (cuffs at both
// wrists) over a white tee, navy jeans, white sneakers; holding a big cartoon BURGER (one bite mark, always facing the lens)); TUMMY (shots
// 2-4 + mini in the thought bubble: THE STOMACH's mascot: a cute PINK BEAN-SHAPED character, the same bean-head family, a yellow HARD HAT, a
// long-sleeved orange hi-vis jacket with a reflective stripe (sleeves to the wrists), stubby legs + little boots; NO belly detail, never
// anything at his belly); THE CREW (shots 3 + 4: three worker beans "w0" / "w1" / "w2" in blue overalls over long-sleeved shirts (mint,
// lilac, sunny), white / orange hard hats; shot 3: w0 + w1 with SHORT PAINT ROLLERS held at CHEST height; shot 4: all three with short
// TROWELS at chest height); BEAN ON THE MONITOR (shot 2: the same BEAN, waist-up, on the retro monitor's screen). No logos, brands, real
// people or platform UI. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright middle finger; blends + flips included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Points
// (none planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder height. Every hand is OPEN, a GRIP (the
// burger, the FOLLOW pole, a roller, a trowel, a tile: all at CHEST height), a PRESENT (a flat open palm at chest height), the "WHOA" palm
// (beside the shoulder) or a REST. Arms SHORT and BENT, with SLEEVES (clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm; no long
// tan arm curves). Hands NEVER pass in front of anyone's lower belly, hips or crotch; transitions travel at CHEST HEIGHT or above; NO hands
// in laps. NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height (the roller + trowel handles, the FOLLOW pole: chest
// height; no levers, no handles, no magnifiers, no telescopes, no binocular straps: the gauges + the lamp run by themselves). THE BELLY RULE:
// nobody ever touches, rubs, points at or holds anything at their own or anyone's belly; the stomach is NEVER shown by opening, x-raying or
// zooming into a body: THE STOMACH is a separate cute PLACE (a cosy factory room) reached through BEAN's THOUGHT BUBBLE (THE CLOUD WIPE).
// No character directly behind another's hips. No tube / worm / hose / pipe / cable / dripping-goo fx anywhere: the acid is a cartoon
// bubbling lime pool with ROUND bubbles + a few cute sparkles; the slime is a smooth glossy blue-green COAT on the wall tiles (rolled on with
// short rollers at chest height), never strings or drips; the burger arrives through a round CEILING HATCH (never a chute / tube). No gross-
// out imagery: no organs, no blood, no vomit; the meat is a BURGER (no drumsticks, no sausages). No tongue anywhere (open mouths are dark with
// NO pink lower fill). No nose-picking. Eyes stay CUTE CARTOON EYES (never bloodshot, veiny, pin-pupil or realistic; simple cartoon lids
// with a few lashes; no eyeball close-ups). Arms never cross faces. Faces are never cropped. Signs have poles (FOLLOW); wall plates hang on
// the wall. Labels >= 6 % of the frame height and READABLE ON their key word ("ACID" 30, "SLIME SHIELD" 273, "EVERY 3–5 DAYS" 549): SETTLED
// (no scaling, no motion) on the key-word frame. No partial words at the frame edges. Slates / labels appear only after the camera LANDS,
// never over a face. Nobody enters half-cropped on a hold.
// Watermark + captions + the hook text on (Stomach.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft
// lines (the lamp's light is a FEATHERED pool + glow). No floating box sets (THE PICNIC reaches a far valley + skyline under the low sun;
// THE STOMACH is a CLOSED room). Every set has a VISIBLE light source (THE SUN DISC at the picnic (cam pass: C5follow); THE BIG CEILING LAMP +
// the glowing acid in the stomach).
// World units metres. PLACES (separate world offsets):
//   PARK (0,0,0)        THE PICNIC (shots 1 + 5 = THE LOOP): a grassy hilltop park at golden hour: BEAN standing on the grass beside a
//                       picnic blanket (a basket, plates, a lemonade jug), a big shade tree screen-left, the hill falling away behind to a hazy
//                       valley + a little far town + hills under the low sun (screen-right). THE THOUGHT BUBBLE floats beside his head
//                       (screen-right) with a tiny Tummy in a bubbling acid pool inside, winking.
//   STOMACH (1000,0,0)  THE STOMACH (shots 2-4): a cosy pink factory room (a CLOSED room): THE ACID POOL (a raised round-cornered basin, lime
//                       acid bubbling, "STOMACH" lettered on its front rim) in the middle; behind it a WALKWAY and THE LINING WALL (the back
//                       wall: a band of square pink TILES (TILE_*) over a sturdy brick base; THE BIG PLATE above the tiles, THE WARNING
//                       GAUGE above-left, THE TEAR-OFF CALENDAR above-right); THE ACID GAUGE on its pedestal front-left; THE MONITOR on its
//                       cart front-right; THE BIG CEILING LAMP hanging over the pool; the round CEILING HATCH over the pool.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 687;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1099200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const PARK: V3 = [0, 0, 0];
export const STOMACH: V3 = [1000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = PARK;
export const STOP: V3 = PARK;
export const PLAZA: V3 = PARK;
export const ROOF: V3 = PARK;
export const PROM: V3 = PARK;

/** THE HOOK TEXT (lead overlay, Stomach.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3 lines at
 *  HOOK_SIZE px @1080). BEAN's face, the burger + THE THOUGHT BUBBLE (C1hook) and Tummy's face + the ACID gauge + plate (C2pool) sit below
 *  HOOK_CLEAR_Y while it shows. The key word punches as the stomach is revealed (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["YOUR", "STOMACH", "EATS *ITSELF*"];
export const HOOK_OUT = 60, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.345, HOOK_CLEAR_Y = 0.37, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [20];
/** THE PAUSE (frames, [a, b)): the silence after "...a thick layer of slime." (ends 288) before "Now the weird part" (332): the splash
 *  BOINGS off the slime (288-310), the crew walks off proudly (300-325), Tummy nods; HARD light turn ON 332 (no cut). CAP_OFF = captions
 *  hidden 0-18 (THE PICNIC + the cloud wipe: the hook text is up and says "your stomach"; captions start with "is" snapped onto 18). */
export const PAUSE: [number, number] = [288, 332];
export const CAP_OFF: [number, number] = [0, 18];
/** THE LOOP grid: 687 frames = 8 x 85.875 EXACTLY. LOOP_N = 8 whole idle cycles per loop (CYC_P = 85.875 frames = 2.8625 s: breathing, the
 *  chewing, the bubble's bob, motes). Every periodic idle in a looping shot (1, 5) is written as cyc(f, k) (k whole) or is still at 0 and
 *  687. The AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 21.469 frames = 83.84 BPM, 32 beats per loop = exactly 34350 samples per
 *  beat; frame 0 = a downbeat). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE PICNIC (golden; C1hook STILL 0-4 -> the PUSH 4-18 toward the thought bubble; THE CLOUD WIPE 9-27) ----
  your: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: a grassy hilltop at golden hour; BEAN BIG, FULLY in frame (head to
                  //   sneakers), holding a big BURGER (one bite missing, the bite toward the lens) in his LEFT hand at CHEST height
                  //   (screen-right), cheeks full MID-CHEW, EYES WIDE IN HORROR (cute round eyes, tiny highlights, brows up, a sweat drop),
                  //   his RIGHT hand up in a "whoa" palm beside his shoulder; beside his head (screen-right) a little THOUGHT BUBBLE (two
                  //   tiny trailing puffs from his head) showing a tiny TUMMY in a hard hat in a bubbling lime acid pool, WINKING (thoughtAt).
                  //   Face, burger + bubble below the hook text. Motion from frame 1 (the chew, the bubble bobs, the wink opens, motes)
  stomach: 7,     // "Your STOMACH": the camera starts to PUSH toward the thought bubble (4-18, accelerating: a travel, no landing: it ends
                  //   under the cloud); the bubble swells 6-16; THE CLOUD WIPE (ov_cloud.tsx, cloudAt): from the bubble's spot a big soft
                  //   white thought-cloud with an ink rim swells over the whole frame 9-16, HARD CUT under full cover at 18 ("is"), the cloud
                  //   BURSTS open into puffs 20-27 onto THE STOMACH
  // ---- shot 2 THE STOMACH: THE POOL (HARD CUT 18 under the cloud; C2pool STILL 18-96 -> glide 96-114 -> C2tummy STILL 114-187; "factory") ----
  is: 18,         // "is full of ACID.": the cosy pink factory room revealed: THE ACID POOL bubbling lime (acidAt.churn up 22-40), "STOMACH" on
  acid: 30,       //   its front rim; TUMMY (front-right, hard hat) presents the pool proudly (tummyAt.present 22-50, an open palm at chest
                  //   height); THE ACID GAUGE (front-left) needle swings into the red 22-28 and its "ACID" plate lights, SETTLED ON 30
  strong: 53,     // "Strong enough to DIGEST MEAT.": the round CEILING HATCH over the pool opens (56-60), a BURGER drops in (burgerAt 60-68,
  digest: 72,     //   a little spin), SPLASH (68: round droplets, no strings), it FIZZES cutely (72-84: a crown of round bubbles + sparkles,
  meat: 84,       //   shrinking), GONE ON 84 with a little "pop" of bubbles + one sparkle; Tummy cheers (both open palms up at shoulder height
                  //   86-104); the gauge needle jiggles
  like: 116,      // "Like... THE MEAT YOU'RE MADE OF.": (glide 96-114 -> C2tummy: Tummy waist-up + THE MONITOR on its cart beside him) Tummy's
  meat2: 142,     //   cheer stops; he SLOWLY turns his head to THE MONITOR (116-138), where BEAN (live from the picnic, waist-up) is happily
  made: 152,      //   munching his burger (monAt.chew); ON "meat" 142 Tummy narrows into a SUSPICIOUS look at BEAN (one brow down, side-
  of2: 157,       //   glance: never half-lidded) + a slow interested lean; BEAN on the monitor GASPS (142-148), and HIDES HIS ARM BEHIND HIS
                  //   BACK (147-157: his burger arm swings behind him at chest height, never at his belly) + a nervous sweat drop (152-187);
                  //   the "uh-oh" sting; hold -> HARD CUT 187
  // ---- shot 3 THE LINING WALL (HARD CUT 187 "So"; C3wall STILL 187-350 -> glide 350-372 -> C3tiles STILL 372-491; "factory" -> THE TURN
  //      "warning" 332-340) ----
  so: 187,        // "So why doesn't it EAT ITSELF?": THE LINING WALL behind the pool (bare pink tiles), acid bubbles lapping in the pool in
  eat: 208,       //   front; TUMMY on the walkway (screen-right) looks at the wall, then to the lens with a big puzzled SHRUG (tummyAt.shrug
  itself: 213,    //   200-228: open palms up at chest height) + a big "?" pop beside his head (fx, settled ON 208)
  a: 248,         // "A THICK LAYER of SLIME.": the CREW (w0 + w1, hard hats) march in from the left (230-248) with short PAINT ROLLERS at
  thick: 253,     //   chest height and ROLL the glossy blue-green SLIME COAT onto the tiles left -> right (slimeAt.front 250-270: each stroke
  slime: 273,     //   sweeps a whole column up with a glossy shimmer); THE BIG PLATE above the tiles lights "SLIME SHIELD", SETTLED ON 273,
                  //   a gloss sweep across the coat (270-284); the crew pose proudly
  pause: 288,     // THE PAUSE (288-332): a big acid bubble pops, a blob SPLASHES at the wall (splashAt 288-296) and BOINGS off the slime
                  //   (296: a springy wobble ripple on the coat, the droplets bounce back into the pool 296-310); Tummy nods, approving;
                  //   the crew walks off left, proud (300-325)
  now: 332,       // "NOW the weird part.": THE BIG CEILING LAMP FLICKERS to WARNING AMBER (warnAt.lamp 332-340: one soft dip, never a
  weird: 341,     //   strobe) and the "!" WARNING GAUGE above the tiles SPINS (332-346) with a little "!" bounce; Tummy looks up, startled
                  //   (332-345), then worried. (glide 350-372 -> C3tiles: the right half of the wall + Tummy + THE CALENDAR)
  it2: 379,       // "It DOES EAT ITSELF.": CHOMP: tiny cartoon BITES appear in the coat + tiles beside Tummy (tilesAt: tile [7,3] ON 384,
  does: 384,      //   [6,2] ON 391, [8,4] ON 395: a scalloped bite notch + 3 crumbs; the slime there gone), each with a crunch; tiny round
  eat2: 391,      //   lime CHOMPER BUBBLES (fx: a bubble with two dot eyes + a tiny toothy grin, NO tongue) pop up from below the tile band,
  itself2: 395,   //   nibble, and bob away; Tummy flinches at each crunch
  a2: 429,        // "A LITTLE, EVERY DAY.": the nibbled tiles CRACK and FALL one by one (CRUMBLE: [7,3] 434, [6,2] 440, [8,4] 446, [7,1]
  little: 434,    //   452: a 4-frame crack, then the tile tips + drops to the walkway, a clink, it shrinks away); THE TEAR-OFF CALENDAR
  every: 446,     //   above-right flips a page on "every" 446 and "day" 454 (calendarAt: the old page curls off + flutters down); Tummy
  day: 454,       //   droops, sad (434-491) -> HARD CUT 491
  // ---- shot 4 THE REBUILD + THE MEME (HARD CUT 491 "So"; C4crew STILL 491-574 -> the PUSH-IN 574-592 -> C4meme STILL 592-595; "warning" ->
  //      "factory" 540-548 -> "warning" 577-583) ----
  so2: 491,       // "So your stomach REBUILDS its whole LINING": the wall worn + patchy (tilesAt: ~1/4 of the tiles nibbled, a few missing,
  rebuilds: 512,  //   the coat patchy), the lamp amber, a CONSTRUCTION CREW (w0 / w1 / w2 + Tummy, hard hats, short trowels at chest height):
  whole: 530,     //   ON "rebuilds" 512 the TIME-LAPSE: the crew zips between spots (fast eased slides, speed lines) and tile after tile
  lining: 538,    //   HOPS into place in a satisfying diagonal ripple (512-542: each old tile pops out, a shiny new one bounces in, the
                  //   slime coat sweeps on behind it); "lining" 538: a gleam sweeps across the whole new wall (536-546); THE LAMP returns
                  //   to warm white (540-548: the light payoff)
  every2: 549,    // "EVERY FEW DAYS.": THE BIG PLATE flips on its hinge (541-548) to "EVERY 3–5 DAYS", SETTLED ON 549, held; THE CALENDAR
  few: 558,       //   flips a page on 549, 556 and 562; the crew cheers (open palms at shoulder height)
  days: 564,
  meme: 576,      // THE MEME "THE DEAD-INSIDE DEFLATE" (576-594; memeAt): Tummy presses THE LAST TILE in at his chest height (558-566, a
                  //   clink + sparkle 566), a proud grin (566-575); CHOMP ON 576: the tile beside his head (AGAIN_TILE) gets a fresh bite;
                  //   the lamp flicks back to amber (577-583); Tummy's grin drops to a flat line, he turns to the LENS and STARES (578-594)
                  //   as the camera pushes in (574-592), his body slowly deflates, the hard hat slides askew (580-594), one tiny eye-twitch
                  //   (588); the tuba "womp" (578) -> HARD CUT 595
  // ---- shot 5 FOLLOW + THE LOOP (HARD CUT 595 "Follow"; C5follow STILL 595-650 -> glide 650-672 -> C1hook STILL 672-687) ----
  follow: 595,    // "FOLLOW for more weird body FACTS.": back at THE PICNIC: BEAN snaps out of it: the thought bubble POPS (595-600, a
  facts: 634,     //   poof), he gulps (598-606), relieved; the FOLLOW sign pops up in his RIGHT fist (595-601: the pole at chest height,
                  //   the board beside his head SCREEN-LEFT), the burger still in his LEFT hand at chest height; a proud grin + a little
                  //   nod (620-636); he eyes the burger (640-650)
  loop: 650,      // THE LOOP: the sign POOFs (650-658: the WHOLE sign + pole shrink uniformly), he shrugs + takes a big BITE of the burger
                  //   (the burger rises from chest to mouth 658-666, CHOMP 666 (closed mouth after, no tongue), back down to chest 666-674),
                  //   chewing; it dawns on him: eyes go WIDE (676-684), the "whoa" palm rises (678-686), the thought bubble with Tummy pops
                  //   back in beside his head (676-684), Tummy winks (681-686); the camera glides back to C1hook (650-672) = frame 0
  end: 687,
} as const;

export type Look = "golden" | "factory" | "warning";
export type Place = "park" | "stomach";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 18, look: "golden", place: "park", light: "golden" },        // THE PICNIC: "Your stomach..." (0-16) + the push + THE CLOUD WIPE in
  { id: 2, a: 18, b: 187, look: "factory", place: "stomach", light: "golden" },  // THE POOL (HARD CUT under the cloud): "...is full of acid ... the meat you're made of." (18-164)
  { id: 3, a: 187, b: 491, look: "factory", place: "stomach", light: "golden" }, // THE LINING WALL (HARD CUT): "So why ... slime." + THE PAUSE + "Now the weird part ... every day." (187-465); factory -> warning 332-340
  { id: 4, a: 491, b: 595, look: "warning", place: "stomach", light: "golden" }, // THE REBUILD + THE MEME (HARD CUT): "So your stomach rebuilds ... every few days." (491-575); warning -> factory 540-548 -> warning 577-583
  { id: 5, a: 595, b: 687, look: "golden", place: "park", light: "golden" },     // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (595-647)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 18 is hidden under THE CLOUD WIPE overlay) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["factory", "warning", 332, 340, "stomach"],   // THE TURN "Now the weird part": THE BIG CEILING LAMP flickers to warning amber
  ["warning", "factory", 540, 548, "stomach"],   // the lining is rebuilt: the lamp back to warm white
  ["factory", "warning", 577, 583, "stomach"],   // THE CHOMP (the meme): amber again
];
/** shots that share another shot's (frozen) sun: the picnic shots use the hook's (THE LOOP 5 == 1); the stomach shots use shot 2's key */
export const SUN_FROM: Record<number, number> = { 3: 2, 4: 2, 5: 1 };
export const CUTS = [18, 187, 491, 595];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (5) share the picnic + the hook camera; THE LOOP: endAt at 687 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 5;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every picnic shot (1, 5) */
export const inPark = (id: number) => inPlace(id, "park");
/** every stomach shot (2, 3, 4) */
export const inStomach = (id: number) => inPlace(id, "stomach");
/** (kit compat) */
export const inProm = inPark;
export const inStop = inPark;
export const inPlaza = inPark;
export const inRoof = inPark;
export const inStreet = inPark;
/** which 3D layer Stomach.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 85.875 frames) */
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
 *  BURGER at chest height, the FOLLOW pole at CHEST height, the crew's short paint ROLLERS + TROWELS at chest height, Tummy's trowel + the
 *  last tile at his chest height), a PRESENT (a flat open palm at chest height), the "WHOA" palm (an open palm raised beside the shoulder,
 *  fingers together, palm out) or a REST, blended PER JOINT (all curls together). NO hand at the crotch, lap, hip-front or BELLY (THE BELLY
 *  RULE: nobody ever touches, rubs, points at or holds anything at their own or anyone's belly); every grip at CHEST height or above. Every
 *  twist through edge-on goes through cast.ts `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two
 *  far-apart solutions: no flips). Arms never tangle or cross a face (BEAN, frame 0: the burger in his LEFT hand at chest height (screen-
 *  right), his RIGHT hand the "whoa" palm beside his shoulder; the FOLLOW pole in his RIGHT fist at chest height, the board SCREEN-LEFT of
 *  his head; the bite: the burger rises to his mouth from BELOW, the forearm never across his eyes). */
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
/** THE PICNIC (local to PARK; shots 1 + 5). A grassy hilltop at golden hour (grass top GROUND_Y; the hill falls away behind (-z) to a hazy
 *  valley, a little far town + soft far hills under the low sun). BEAN STANDS at BEAN_L (his soles; facing +z = the lens, turned BEAN_YAW a
 *  touch toward screen-right), his head at ~BEAN_HEAD (cast draws it exactly). THE PICNIC BLANKET (red-and-cream check) lies behind him to the
 *  right at BLANKET_C (BLANKET_W x BLANKET_D) with a wicker BASKET (BASKET_C), two plates + a lemonade jug + cups (props); a big round shade
 *  TREE screen-left at TREE_C (its canopy NEVER in the watermark corner, its trunk never behind his head). THE THOUGHT BUBBLE (fx) floats at
 *  THOUGHT_C beside his head (screen-right; main cloud radius THOUGHT_R; two tiny trailing puffs toward his head) and projects to ~THOUGHT_SCR
 *  (x, y fractions of the frame) in C1hook (the cam pass aligns it: THE CLOUD WIPE overlay grows from THOUGHT_SCR). The low sun at
 *  PARK_SUN_BEARING / EL (back-right: warm rims on his screen-right edge, long shadows toward the camera-left; THE SUN DISC in frame in
 *  C5follow (cam pass), never behind a face, the FOLLOW board, the bubble, the hook letters or the watermark corner). */
export const BEAN_L: V3 = [0, GROUND_Y, 0.1], BEAN_YAW = 0.12;
export const BEAN_HEAD: V3 = [0, 1.32, 0.12];
export const BLANKET_C: V3 = [0.95, GROUND_Y, -1.1], BLANKET_W = 1.7, BLANKET_D = 1.3;
export const BASKET_C: V3 = [1.35, GROUND_Y, -1.35];
export const TREE_C: V3 = [-2.6, GROUND_Y, -2.6];
export const THOUGHT_C: V3 = [0.56, 1.36, 0.25], THOUGHT_R = 0.24;
export const THOUGHT_SCR: [number, number] = [0.72, 0.47];
export const PARK_SUN_BEARING = 286, PARK_SUN_EL = 13;   // (cam pass) 286 / 13: off C1hook, whole above the FOLLOW board in C5follow

/** THE STOMACH (local to STOMACH; shots 2-4): a cosy pink factory room (a CLOSED room: floor GROUND_Y, x SM_X0..SM_X1, back wall SM_BACK_Z,
 *  front wall SM_FRONT_Z behind every camera, ceiling SM_CEIL; rounded corners, soft pink plaster, rivets, hazard-stripe trims; NO pipes,
 *  NO hoses, NO tubes anywhere). THE ACID POOL: a raised round-cornered basin centred at POOL_C (POOL_W x POOL_D), a chunky rounded rim RIM_H
 *  tall + RIM_T thick (cream-pink tiles, a hazard stripe), the lime ACID surface at ACID_Y (body's: bubbling, glowing); "STOMACH" lettered on a
 *  plate on the front rim (RIM_PLATE_C, body's). Behind it a WALKWAY (z WALK_Z0..WALK_Z1, the characters' line WALK_Z) and THE LINING WALL =
 *  the back wall: a sturdy brick BASE up to TILE_Y0, then THE TILE BAND (body's: TILE_COLS x TILE_ROWS square pink tiles of TILE_S from
 *  TILE_X0, at TILE_Z, the slime coat + bites + crumbles + the rebuild: tilesAt / slimeAt). Above the band (all on the back wall, body's): THE
 *  BIG PLATE at BIG_PLATE_C (BIG_PLATE_W x BIG_PLATE_H), THE "!" WARNING GAUGE at WARN_C (WARN_R), THE TEAR-OFF CALENDAR at CAL_C (CAL_W x
 *  CAL_H). THE ACID GAUGE (body's) on a sturdy round pedestal in front of the pool rim, front-left: dial GAUGE_C (GAUGE_R, facing the lens at GAUGE_YAW), its "ACID"
 *  plate ACID_PLATE_C (ACID_PLATE_W x ACID_PLATE_H). THE MONITOR (body's) on a chunky wheeled cart in front of the pool, right of Tummy: the screen centre MON_C
 *  (MON_W x MON_H, yawed MON_YAW toward the camera; BEAN on it is cast's). THE BIG CEILING LAMP (body's fixture; its light is lightfx's) hangs
 *  over the pool from a short rigid stem at LAMP_C. THE CEILING HATCH (body's) at HATCH_C (HATCH_D): the burger drops from it. TUMMY stands at
 *  TUMMY_POOL (shot 2, in front of the pool rim, front-right) and TUMMY_WALK (shots 3 + 4, on the walkway right of the tile band); THE CREW
 *  stand on the walkway at WALK_Z (crewSoles). Key light: THE BIG CEILING LAMP (STOMACH_KEY_BEARING / EL). */
export const SM_X0 = -4.2, SM_X1 = 4.2, SM_BACK_Z = -3.4, SM_FRONT_Z = 8.0, SM_CEIL = 4.4;
export const POOL_C: V3 = [0, GROUND_Y, -1.15], POOL_W = 4.6, POOL_D = 2.1, RIM_H = 0.5, RIM_T = 0.22, ACID_Y = 0.4;
export const RIM_PLATE_C: V3 = [0, 0.26, POOL_C[2] + POOL_D / 2 + RIM_T + 0.01], RIM_PLATE_W = 2.0, RIM_PLATE_H = 0.36;
export const WALK_Z0 = SM_BACK_Z, WALK_Z1 = POOL_C[2] - POOL_D / 2 - RIM_T, WALK_Z = SM_BACK_Z + 0.34;
export const TILE_COLS = 9, TILE_ROWS = 6, TILE_S = 0.3, TILE_X0 = -1.35, TILE_Y0 = 0.9, TILE_Z = SM_BACK_Z + 0.03;
export const TILE_W = TILE_COLS * TILE_S, TILE_H = TILE_ROWS * TILE_S;
export const BIG_PLATE_C: V3 = [-0.05, 3.08, SM_BACK_Z + 0.07], BIG_PLATE_W = 1.5, BIG_PLATE_H = 0.4;
export const WARN_C: V3 = [-1.15, 3.1, SM_BACK_Z + 0.06], WARN_R = 0.24;
export const CAL_C: V3 = [1.72, 2.62, SM_BACK_Z + 0.05], CAL_W = 0.5, CAL_H = 0.62;
export const GAUGE_C: V3 = [-1.1, 1.45, 0.6], GAUGE_R = 0.34, GAUGE_YAW = 0.15;
export const ACID_PLATE_C: V3 = [-1.1, 0.95, 0.64], ACID_PLATE_W = 0.84, ACID_PLATE_H = 0.36;
export const MON_CART: V3 = [1.9, GROUND_Y, 0.35], MON_C: V3 = [1.9, 1.62, 0.35], MON_W = 0.8, MON_H = 0.56, MON_YAW = -0.5;
export const LAMP_C: V3 = [0.35, 3.72, -1.3];
export const HATCH_C: V3 = [-0.55, SM_CEIL, -1.35], HATCH_D = 0.62;
export const TUMMY_POOL: V3 = [1.05, GROUND_Y, 0.55], TUMMY_WALK: V3 = [1.75, GROUND_Y, WALK_Z], TUMMY_SC = 1.0, CREW_SC = 0.92;
/** where the dropped burger lands in the acid (local) */
export const BURGER_SPLASH: V3 = [HATCH_C[0], ACID_Y, HATCH_C[2]];
/** THE SPLASH (shot 3 PAUSE): from the pool to the coated wall (local) */
export const SPLASH_FROM: V3 = [-0.35, ACID_Y, -1.75];
export const STOMACH_KEY_BEARING = 95, STOMACH_KEY_EL = 52;
/** the tiles that matter (col, row: col 0 = screen-left, row 0 = the BOTTOM row) + their frames.
 *  NIBBLES: a bite appears (settled ON the frame). CRUMBLES: the tile cracks (f-6..f-1), then falls from f (12 frames to the walkway).
 *  LAST_TILE: shot 4: left empty by the ripple; Tummy carries it in his hand (552-562) and presses it in ON 562 (a clink ON 566).
 *  AGAIN_TILE: shot 4: THE CHOMP ON 576 (the meme): beside Tummy's head. SPLASH_TILE: where the splash blob hits + boings (296). */
export const NIBBLES: [number, number, number][] = [[7, 3, 384], [6, 2, 391], [8, 4, 395]];
export const CRUMBLES: [number, number, number][] = [[7, 3, 434], [6, 2, 440], [8, 4, 446], [7, 1, 452]];
export const LAST_TILE: [number, number] = [8, 0], AGAIN_TILE: [number, number] = [8, 1], SPLASH_TILE: [number, number] = [3, 3];
/** the rebuild ripple (shot 4): tile (c, r) is replaced at rebuildF(c, r) in 512..542 (bottom-left -> top-right); LAST_TILE excluded */
export const REBUILD: [number, number] = [512, 542];

// ---------------- soles / anchors (world) ----------------
const Pk = (x: number, y: number, z: number): V3 => at(PARK, x, y, z);
const Sm = (x: number, y: number, z: number): V3 => at(STOMACH, x, y, z);
/** BEAN's soles (world) in every picnic shot (1, 5) */
export const beanSoles = (_id: number, _t: number): V3 => Pk(...BEAN_L);
/** THE THOUGHT BUBBLE centre (world; shots 1 + 5) */
export const thoughtPt = (): V3 => Pk(...THOUGHT_C);
/** TUMMY's soles (world): shot 2 at the pool's front, shots 3 + 4 on the walkway */
/** (qa A1) shot 4: Tummy stands 0.15 m closer to the LAST_TILE slot so the place / press reach stays SHORT + BENT */
export const TUMMY_REBUILD_X = 1.6;
export const tummySoles = (id: number, _t: number): V3 => (id === 2 ? Sm(...TUMMY_POOL) : id === 4 ? Sm(TUMMY_REBUILD_X, TUMMY_WALK[1], TUMMY_WALK[2]) : Sm(...TUMMY_WALK));
/** a tile's centre (world): c 0..TILE_COLS-1 (screen-left -> right), r 0..TILE_ROWS-1 (bottom -> top) */
export const tilePt = (c: number, r: number): V3 => Sm(TILE_X0 + (c + 0.5) * TILE_S, TILE_Y0 + (r + 0.5) * TILE_S, TILE_Z);
/** THE MONITOR screen centre (world) */
export const monPt = (): V3 => Sm(...MON_C);

// ---------------- story state (pure functions of (id, t)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 2, h = 1, o = 2) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; shot 5; never ON a key word, never at 0 / 687) */
export const BLINKS = [624, 646];
/** BEAN's lids (cast: simple cartoon lids with a few lashes). l / r 0..1 closed; any = max */
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** TUMMY's idle blinks (never in the meme 576-595, never ON a key word) */
export const TUMMY_BLINKS = [64, 176, 236, 318, 470, 528];
export const tummyBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of TUMMY_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };
/** BEAN in shot 1 (THE HOOK; values at 0 == endAt(5) at 687). chew (0..1 cheeks full, mid-chew: 1; the chew bob is cyc(f, 2)), horror (0..1
 *  eyes WIDE, brows up, a sweat drop: 1), burger (0..1 the burger in his LEFT hand at CHEST height (screen-right), one bite mark toward the
 *  lens: 1), raise (0..1 the burger raised to his mouth: 0), palm (0..1 his RIGHT hand up in the "whoa" palm beside his shoulder: 1). Shot 1
 *  is 18 frames under the push: the pose holds; secondary motion only (the chew bob, breathing, the sweat drop's wobble). */
export const hookAt = (id: number, _t: number) => {
  if (id !== 1) return { chew: 0, horror: 0, burger: 0, raise: 0, palm: 0 };
  return { chew: 1, horror: 1, burger: 1, raise: 0, palm: 1 };
};
/** THE THOUGHT BUBBLE (fx; shots 1 + 5): on (0..1 scale of the whole bubble incl. the trailing puffs), grow (extra swell as the camera
 *  pushes in: 1 -> 1.6 over 6-16; THE CLOUD WIPE covers from 9), wink (0..1 the tiny Tummy inside: 1 = one eye shut (the wink) at 0 / 687,
 *  opening 0-5; shot 5: closes 681-686), bob (loop-safe -1..1 drift, cycSin), pop (0..1 the poof as it bursts 595-601). */
export const thoughtAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { on: 0, grow: 1, wink: 0, bob: 0, pop: 0 };
  if (id === 1) return { on: 1, grow: k1(f, [[6, 1], [16, 1.6]]), wink: k1(f, [[0, 1], [5, 0]]), bob: cycSin(f, 1), pop: 0 };
  if (id === 5) {
    const on = f < 601 ? popOut(f, 595, 600) : f >= 676 ? k1(f, [[676, 0], [681, 1.1], [684, 1]]) : 0;
    return { ...Z, on, wink: k1(f, [[681, 0], [686, 1]]), bob: cycSin(f, 1), pop: f >= 595 && f < 602 ? smooth((f - 595) / 6) : 0 };
  }
  return Z;
};
/** THE CLOUD WIPE (ov_cloud.tsx overlay, global frame; the hard cut 18 happens under full cover): grow (0..1 the cloud swells from the
 *  thought bubble's spot (x, y = THOUGHT_SCR) to cover the whole frame 9-16), burst (0..1 it bursts open into puffs flying outward 20-27),
 *  cover (0..1 how much of the frame it hides: 1 over 16-20). Outside 9-27: nothing drawn. */
export const cloudAt = (f: number) => {
  // (qa B2) only TWO full-cover frames (17-18, the cut 18 under them): the scene stays partly visible while it grows (9-16) and the burst
  // already opens on 19
  const grow = smooth((f - 9) / 8), bu = Math.max(0, Math.min(1, (f - 18) / 7)), burst = 1 - (1 - bu) * (1 - bu);
  const on = f >= 9 && f < 25;
  return { on, grow: on ? grow : 0, burst: on ? burst : 0, cover: !on ? 0 : f < 17 ? grow : f < 19 ? 1 : 1 - burst, x: THOUGHT_SCR[0], y: THOUGHT_SCR[1] };
};
/** a deterministic ACID BUBBLE (body draws them; fx / audio may read them): bubble i (0..ACID_BUBBLES-1) at frame f: x, z (LOCAL to
 *  STOMACH, inside the pool ellipse), r (radius m, grows over its life), life (0..1), pop (true on the last 2 frames of each life: a tiny
 *  round splash ring). Periods 18-32 frames, seeded. Loop-free (the stomach shots never loop). */
export const ACID_BUBBLES = 30;
export const acidBubble = (i: number, f: number) => {
  const P = 18 + 14 * hash2(i, 1), ph = hash2(i, 2) * P, n = Math.floor((f + ph) / P), life = ((f + ph) / P) - n;
  const a = 2 * Math.PI * hash2(i, n + 3), rr = Math.sqrt(hash2(i, n + 5)) * 0.88;
  const x = POOL_C[0] + Math.cos(a) * rr * POOL_W / 2, z = POOL_C[2] + Math.sin(a) * rr * POOL_D / 2;
  return { x, z, r: (0.03 + 0.06 * hash2(i, n + 7)) * (0.4 + 0.6 * life), life, pop: life > 1 - 2 / P };
};
/** THE ACID POOL (body; shots 2-4): churn (0..1 bubbling intensity: 0.55 idle, up to 1 on "acid" 24-40 and the fizz 70-92, 0.9 at the
 *  splash 284-296), glow (0..1 the lime emissive glow: 1), fizz (0..1 the extra fizz crown round the dissolving burger 70-92), fizzPt (world:
 *  where), ph (frames: the surface ripple phase) */
export const acidAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id < 2 || id > 4) return { churn: 0, glow: 0, fizz: 0, fizzPt: Sm(...BURGER_SPLASH), ph: f };
  const churn = id === 2 ? Math.max(0.55, k1(f, [[20, 0.55], [26, 1], [40, 1], [50, 0.55]]), k1(f, [[66, 0.55], [72, 1], [90, 1], [100, 0.55]]))
    : id === 3 ? Math.max(0.55, k1(f, [[280, 0.55], [286, 0.9], [296, 0.9], [306, 0.55]])) : 0.55;
  return { churn, glow: 1, fizz: id === 2 ? k1(f, [[68, 0], [72, 1], [86, 1], [94, 0]]) : 0, fizzPt: Sm(...BURGER_SPLASH), ph: f };
};
/** THE ACID GAUGE (body; front-left; visible in shots 2-4): needle (0..1 of the dial sweep: 0.15 at rest, swings into the red 22-28 with a
 *  little overshoot, SETTLED 0.9 from 28 (ON "acid" 30: no motion); jiggles at the burger 68-90), lit (0..1 the "ACID" plate's glow: 22-28
 *  -> 1; 0.6 in shots 3-4). The plate is there from 18 (it never pops); only its glow changes. */
export const gaugeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id < 2 || id > 4) return { needle: 0, lit: 0 };
  if (id === 2) {
    const j = f >= 68 && f < 92 ? 0.04 * Math.sin((f - 68) * 1.3) * (1 - (f - 68) / 24) : 0;
    return { needle: k1(f, [[18, 0.15], [22, 0.15], [26, 0.97], [28, 0.9]]) + j, lit: k1(f, [[22, 0], [28, 1]]) };
  }
  return { needle: 0.9, lit: 0.6 };
};
/** THE CEILING HATCH (body; shot 2): open (0..1 the round hatch door swings down 56-60, closes 74-80) */
export const hatchAt = (id: number, t: number) => { const f = t * FPS; return { open: id !== 2 ? 0 : k1(f, [[56, 0], [60, 1], [74, 1], [80, 0]]) }; };
/** THE DROPPED BURGER (body; shot 2): on, pos (world: drops from the hatch 60-68 to BURGER_SPLASH, a gentle spin), scale (1, then FIZZES
 *  smaller 72-84, 0 ON 84 = GONE), spin (rad), splash (0..1 impact envelope ON 68: a crown of ROUND droplets, never strings), fizz (0..1 the
 *  fizzing 70-90: round bubbles + sparkles rising round it), gone (0..1 the little "pop" of bubbles + one sparkle ON 84). Always a BURGER
 *  (bun, patty, cheese, lettuce), never other meat. */
export const burgerAt = (id: number, t: number) => {
  const f = t * FPS, Z = { on: 0, pos: Sm(...BURGER_SPLASH), scale: 0, spin: 0, splash: 0, fizz: 0, gone: 0 };
  if (id !== 2 || f < 59) return Z;
  const u = clamp01((f - 60) / 8), y = SM_CEIL - 0.1 - (SM_CEIL - 0.1 - ACID_Y) * u * u;
  const sink = f < 68 ? 0 : 0.06 * smooth((f - 68) / 4);
  const scale = f < 59 ? 0 : f < 72 ? k1(f, [[59, 0], [61, 1]]) : 1 - smooth((f - 72) / 12);
  return { on: f < 86 ? 1 : 0, pos: Sm(HATCH_C[0], y - sink, HATCH_C[2]), scale: f >= 84 ? 0 : scale, spin: 0.5 * u + 0.15 * smooth((f - 68) / 10),
    splash: wob(f, 68, 1, 5), fizz: k1(f, [[70, 0], [73, 1], [86, 1], [90, 0]]), gone: wob(f, 84, 1, 4) };
};
/** TUMMY (cast; shots 2-4; tummySoles; hard hat ALWAYS on). look (-1 = down at the pool / the wall tiles .. 0 = the lens .. 1 = the
 *  monitor (screen-right) .. 2 = up at the ceiling lamp), present (0..1 an open palm presenting the pool / the slime at chest height), cheer
 *  (0..1 both open palms up at SHOULDER height, a hop), sus (0..1 the slow suspicious look: one brow down, eyes sliding sideways, never
 *  half-lidded), lean (0..1 leaning toward the monitor), shrug (0..1 the "?" shrug, open palms up at chest height), proud (0..1 chin up,
 *  beaming), nod (-1..1 an approving nod), alarm (0..1 startled: eyes wide, a little jump), worry (0..1 the worried face: brows up in the
 *  middle, a wobbly mouth), flinch (0..1 a small jump at each crunch), sad (0..1 a droop), trowel (0..1 a short trowel in his RIGHT hand at
 *  chest height, shot 4), tile (0..1 THE LAST TILE in his LEFT hand at chest height 550-562: pops in 550-554), place (0..1 reaching the
 *  tile to the LAST_TILE slot at chest height 554-562, pressed ON 562, the hand back 566-570), grin (0..1 the proud grin 566-577). THE
 *  MEME: memeAt. */
export const tummyAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { look: 0, present: 0, cheer: 0, sus: 0, lean: 0, shrug: 0, proud: 0, nod: 0, alarm: 0, worry: 0, flinch: 0, sad: 0, trowel: 0, tile: 0, place: 0, grin: 0 };
  if (id === 2) return { ...Z, look: k1(f, [[18, -0.6], [26, 0], [54, 0], [60, -1], [84, -1], [88, 0], [116, 0], [136, 1], [156, 1], [166, 0]]),
    present: k1(f, [[20, 0], [26, 1], [46, 1], [54, 0]]), cheer: k1(f, [[84, 0], [88, 1], [100, 1], [106, 0]]),
    sus: k1(f, [[138, 0], [146, 1]]), lean: k1(f, [[142, 0], [157, 1], [166, 0.6]]) };
  if (id === 3) return { ...Z, look: k1(f, [[187, -1], [196, -1], [202, 0], [232, 0], [240, -1], [288, -1], [292, 0], [330, 0], [334, 2], [346, 2], [354, -1]]),
    shrug: k1(f, [[198, 0], [204, 1], [222, 1], [230, 0]]), proud: k1(f, [[274, 0], [280, 1], [300, 1], [306, 0]]),
    nod: f > 296 && f < 316 ? Math.sin(((f - 296) / 10) * Math.PI) * 0.6 : 0, alarm: k1(f, [[332, 0], [335, 1], [346, 1], [352, 0]]),
    worry: k1(f, [[346, 0], [352, 1]]), flinch: Math.max(...NIBBLES.map((n) => wob(f, n[2], 1, 4))), sad: k1(f, [[434, 0], [442, 1]]) };
  if (id === 4) return { ...Z, look: k1(f, [[491, -1], [512, -1], [516, 0], [548, 0], [552, -1], [570, -1], [574, 0]]), worry: k1(f, [[491, 1], [510, 1], [516, 0]]),
    cheer: k1(f, [[542, 0], [546, 1], [548, 1], [552, 0]]), trowel: 1, tile: f < 562 ? k1(f, [[550, 0], [553, 1.1], [554, 1]]) : 0,
    place: k1(f, [[554, 0], [560, 1], [566, 1], [570, 0]]), grin: k1(f, [[564, 0], [568, 1], [575, 1], [577, 0]]) };
  return Z;
};
/** THE MONITOR's picture (cast draws BEAN on the screen; body the monitor + its glass glare; shot 2): chew (0..1 BEAN happily munching his
 *  burger, waist-up, 18-138), look (0..1 his eyes slide to screen-left = toward Tummy 138-144), gasp (0..1 the gasp: eyes wide, a small dark
 *  round mouth (no tongue) 142-148, settling to 0.5), hide (0..1 he whips his burger arm BEHIND HIS BACK at chest height 147-157: the arm +
 *  burger disappear behind his body; never toward his belly), sweat (0..1 a nervous sweat drop 152-187). */
export const monAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { chew: 0, look: 0, gasp: 0, hide: 0, sweat: 0 };
  return { chew: k1(f, [[18, 1], [136, 1], [140, 0]]), look: k1(f, [[138, 0], [144, 1]]), gasp: k1(f, [[141, 0], [144, 1], [150, 1], [158, 0.5]]),
    hide: k1(f, [[147, 0], [155, 1]]), sweat: k1(f, [[152, 0], [158, 1]]) };
};
/** a tile's state (body draws the band; fx the chomper bubbles + crumbs; pure function of (id, t, c, r)): on (0..1 the OLD tile's scale: 0 =
 *  missing), bites (0..3 bite notches, each a scalloped cartoon bite out of a tile corner), biteK (0..1 the newest notch's grow-in: settled
 *  ON its frame), crack (0..1 crack lines before a crumble), fall (0..1 the crumble fall: the tile tips + drops to the walkway floor over 12
 *  frames, bounces once with a clink and shrinks away; 0 = not falling), fresh (0..1.12 the NEW shiny tile's scale in the rebuild), held
 *  (LAST_TILE only: 1 while Tummy carries it 550-562: cast draws it, body does not), slime (0..1 the glossy coat on this tile). */
export const tileAt = (id: number, t: number, c: number, r: number) => {
  const f = t * FPS;
  const S = { on: 1, bites: 0, biteK: 0, crack: 0, fall: 0, fresh: 0, held: 0, slime: 0 };
  if (id === 2) return S;
  if (id === 3) {
    const front = slimeAt(id, t).front, k = clamp01(front * TILE_COLS - c);
    S.slime = clamp01(k * 1.8 - (r / TILE_ROWS) * 0.8);
    for (const [nc, nr, nf] of NIBBLES) if (nc === c && nr === r && f >= nf - 2) { S.bites++; S.biteK = k1(f, [[nf - 2, 0], [nf, 1]]); S.slime = 0; }
    for (const [cc, cr, cf] of CRUMBLES) if (cc === c && cr === r) {
      S.crack = k1(f, [[cf - 6, 0], [cf - 1, 1]]); S.slime = f >= cf - 6 ? 0 : S.slime;
      if (f >= cf) { S.fall = clamp01((f - cf) / 12); S.on = f >= cf + 18 ? 0 : 1; }
    }
    return S;
  }
  if (id === 4) {
    const h = hash2(c + 1, r + 7), crumbled = CRUMBLES.some(([cc, cr]) => cc === c && cr === r);
    const worn = { on: crumbled || h < 0.1 ? 0 : 1, bites: crumbled || h < 0.1 ? 0 : h < 0.25 ? 2 : h < 0.4 ? 1 : 0 };
    const isLast = c === LAST_TILE[0] && r === LAST_TILE[1], isAgain = c === AGAIN_TILE[0] && r === AGAIN_TILE[1];
    S.on = worn.on; S.bites = worn.bites; S.slime = worn.on && worn.bites === 0 ? (h < 0.55 ? 0.45 : 1) : 0;
    if (isLast) {
      S.on = 0; S.bites = 0; S.slime = 0;
      S.held = f >= 550 && f < 562 ? 1 : 0;
      if (f >= 562) { S.fresh = k1(f, [[562, 1], [564, 0.94], [566, 1]]); S.slime = k1(f, [[566, 0], [570, 1]]); }
      return S;
    }
    const rf = rebuildF(c, r);
    if (f >= rf - 3) { S.on = f < rf ? S.on * (1 - smooth((f - (rf - 3)) / 3)) : 0; }
    if (f >= rf) { S.bites = 0; S.fresh = k1(f, [[rf, 0], [rf + 3, 1.12], [rf + 5, 1]]); S.slime = k1(f, [[rf + 5, 0], [rf + 9, 1]]); }
    if (isAgain && f >= 574) { S.bites = 1; S.biteK = k1(f, [[574, 0], [576, 1]]); S.slime = 0; }
    return S;
  }
  return S;
};
/** the rebuild frame of tile (c, r) in shot 4: a diagonal ripple bottom-left -> top-right over REBUILD (512..542) */
export const rebuildF = (c: number, r: number) => REBUILD[0] + (REBUILD[1] - REBUILD[0]) * ((c + r * 0.7) / (TILE_COLS - 1 + (TILE_ROWS - 1) * 0.7));
/** THE SLIME COAT (body; shots 3-4): front (0..1 the coat's leading edge across the tile band, left -> right: 0 until 250, the rollers
 *  carry it to 1 by 270; per tile see tileAt.slime), gloss (0..1 the position of a bright GLEAM band sweeping left -> right across the coat:
 *  270-284 (shot 3, "slime" 273) and 536-546 (shot 4, "lining" 538); -1 = no gleam), wobble (0..1 the springy BOING ripple where the splash
 *  hits: ON 296, decaying), hitPt (world: SPLASH_TILE's centre). Smooth + glossy, never strings or drips. */
export const slimeAt = (id: number, t: number) => {
  const f = t * FPS, hit = tilePt(SPLASH_TILE[0], SPLASH_TILE[1]);
  if (id === 3) return { front: smooth((f - 250) / 20), gloss: f >= 270 && f < 284 ? (f - 270) / 14 : -1, wobble: wob(f, 296, 1, 6), hitPt: hit };
  if (id === 4) return { front: 1, gloss: f >= 536 && f < 546 ? (f - 536) / 10 : -1, wobble: 0, hitPt: hit };
  return { front: 0, gloss: -1, wobble: 0, hitPt: hit };
};
/** THE SPLASH (body draws the blob + droplets; shot 3 PAUSE): u (0..1 a round acid blob arcs from SPLASH_FROM to the coated wall at
 *  slimeAt.hitPt 288-296), bounce (0..1 it BOINGS off ON 296 and 3-4 round droplets arc back into the pool 296-310), boing (0..1 the impact
 *  envelope ON 296). Never a string, never a drip. */
export const splashAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3 || f < 288 || f >= 312) return { on: 0, u: 0, bounce: 0, boing: 0 };
  return { on: 1, u: clamp01((f - 288) / 8), bounce: f < 296 ? 0 : clamp01((f - 296) / 14), boing: wob(f, 296, 1, 5) };
};
/** THE CREW (cast; shots 3 + 4; i = 0 "w0", 1 "w1", 2 "w2"): x (soles x LOCAL along the walkway at WALK_Z), roll (-1..1 the roller stroke
 *  (shot 3 250-270): the roller head slides up / down the wall between y 0.95 and 1.25: chest height), roller (world: the roller's contact
 *  point on the wall, shot 3; null otherwise), carry (0..1 roller / trowel held up at chest height while walking), walk (frames: the gait
 *  phase while walking; NaN when standing), proud (0..1 a proud "ta-da" open palm at shoulder height 272-300), zip (0..1 the time-lapse
 *  speed-line envelope, shot 4), cheer (0..1 open palms up at shoulder height 542-552 + 556-568), trowel (0..1 shot 4). Shot 3: w0 + w1 march
 *  in from the left 230-248, roll 250-270 (w1 leads: his roller ON the coat front), pose 272-300, walk off left 300-325 (gone by 326). Shot
 *  4: w0 / w1 / w2 at their spots, ZIPPING in the time-lapse 512-542 (fast eased hops between spots, never a 1-frame jump). */
export const CREW_N = 3;
export const crewAt = (id: number, t: number, i: number) => {
  const f = t * FPS;
  const Z = { on: 0, x: 0, roll: 0, roller: null as V3 | null, carry: 0, walk: NaN, proud: 0, zip: 0, cheer: 0, trowel: 0 };
  if (id === 3 && i < 2) {
    if (f < 228 || f >= 326) return Z;
    const front = slimeAt(id, t).front, fxw = TILE_X0 + front * TILE_W;
    const rx = i === 1 ? fxw : fxw - 0.45, sx = rx - 0.32;
    const enter = [-2.9 + 0.45 * i, -1.67 - 0.45 * (1 - i)];
    let x = sx;
    if (f < 250) x = enter[0] + (enter[1] - enter[0]) * smooth((f - 230) / 20);
    if (f >= 300) x = sx + (-3.2 + 0.4 * i - sx) * smooth((f - 300) / 25);
    const walking = (f >= 230 && f < 250) || (f >= 300 && f < 325);
    const roll = f >= 250 && f < 270 ? Math.sin(((f - 250) / 5) * Math.PI) : 0;
    return { ...Z, on: 1, x, roll, roller: f >= 248 && f < 272 ? Sm(rx, 1.1 + 0.15 * roll, TILE_Z + 0.02) : null, carry: walking ? 1 : 0,
      walk: walking ? f : NaN, proud: k1(f, [[272, 0], [278, 1], [296, 1], [300, 0]]) };
  }
  if (id === 4 && i < CREW_N) {
    const base = [-1.05, -0.2, 0.55][i];   // (qa A1) w2 a touch left: clear of Tummy's last-tile reach
    let x = base;
    if (f >= 512 && f < 542) { const k = Math.floor((f - 512) / 6), u = smooth(((f - 512) % 6) / 4), a = hash2(i, k) - 0.5, b = hash2(i, k + 1) - 0.5; x = base + 0.5 * (a + (b - a) * u); }
    return { ...Z, on: 1, x, zip: k1(f, [[510, 0], [513, 1], [540, 1], [544, 0]]), cheer: Math.max(k1(f, [[542, 0], [546, 1], [550, 1], [554, 0]]), k1(f, [[556, 0], [560, 1], [566, 1], [570, 0]])), trowel: 1 };
  }
  return Z;
};
/** a crew member's soles (world) */
export const crewSoles = (id: number, t: number, i: number): V3 => Sm(crewAt(id, t, i).x, GROUND_Y, WALK_Z + 0.04 * i);
/** THE BIG PLATE (body; on the back wall above the tiles; shots 3-4): on (0..1 scale: pops in SETTLED ON "slime" 273 (settleAt); 1 all
 *  shot 4), flip (0..1 it flips on its horizontal hinge 541-548 (rotation PI * flip about its x axis): before 0.5 the "SLIME SHIELD" face,
 *  after the "EVERY 3–5 DAYS" face, SETTLED from 548 (ON "every" 549: no motion)), glow (0..1 a soft bulb-rim glow: 1 when settled). Hidden
 *  in shot 2. */
export const bigPlateAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 3) return { on: settleAt(f, 273), flip: 0, glow: k1(f, [[268, 0], [273, 1]]) };
  if (id === 4) return { on: 1, flip: k1(f, [[541, 0], [548, 1]]), glow: f < 541 ? 1 : k1(f, [[541, 0.4], [548, 1]]) };
  return { on: 0, flip: 0, glow: 0 };
};
/** THE "!" WARNING GAUGE + THE BIG CEILING LAMP (body draws both; lightfx + looks light them; shots 3-4): lamp (0..1 the lamp's warning
 *  AMBER (0 = warm white): THE TURN 332-340 (one soft dip at 335, never a strobe); shot 4: 1 at 491, back to 0 540-548, amber again 577-583
 *  (one dip at 580)), spin (rad: the gauge needle's angle: it SPINS ~3 turns 332-346 then wobbles to rest pointing at the red "!"; shot 4
 *  a slow tick while amber, a fast spin 577-590), bang (0..1 the "!" on the dial face bounces ON 332 / 577). Matches LOOK_RAMPS exactly. */
export const warnAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 3) return { lamp: k1(f, [[332, 0], [334, 0.8], [335, 0.35], [336, 0.55], [340, 1]]), spin: f < 332 ? 0 : 2 * Math.PI * 3 * smooth((f - 332) / 14) + 0.25 * wob(f, 346, 1, 6), bang: wob(f, 332, 1, 6) };
  if (id === 4) return { lamp: f < 577 ? k1(f, [[540, 1], [548, 0]]) : k1(f, [[577, 0], [579, 0.8], [580, 0.4], [583, 1]]),
    spin: (f < 548 ? 0.12 * (Math.min(f, 548) - 491) : 0.12 * 57) + (f < 577 ? 0 : 2 * Math.PI * 2 * smooth((f - 577) / 13)), bang: wob(f, 577, 1, 6) };
  return { lamp: 0, spin: 0, bang: 0 };
};
/** THE TEAR-OFF CALENDAR (body; above-right of the tiles; shots 2-4): page (the number showing: a big ink numeral under a red header bar,
 *  NO words), next (the page underneath), flip (0..1 the top page curling up + off over the 5 frames before each flip frame; the torn page
 *  flutters down: body), flips: shot 3 ON "every" 446 + "day" 454 (1 -> 3); shot 4 starts at 9, the time-lapse flips every 4 frames 512-540
 *  (-> 17), then ON 549, 556, 562 ("every few days": -> 20). */
export const CAL_FLIPS: Record<number, number[]> = { 3: [446, 454], 4: [512, 516, 520, 524, 528, 532, 536, 540, 549, 556, 562] };
export const calendarAt = (id: number, t: number) => {
  const f = t * FPS, base = id === 4 ? 9 : 1, F = CAL_FLIPS[id] ?? [];
  let n = 0, flip = 0;
  for (const x of F) { if (f >= x) n++; else if (f >= x - 5) { flip = smooth((f - (x - 5)) / 5); break; } }
  return { page: base + n, next: base + n + 1, flip };
};
/** THE CHOMPER BUBBLES (fx; shot 3 384-400 + shot 4 574-584): tiny round lime bubbles with two dot eyes + a tiny toothy grin (NO tongue)
 *  that pop up beside a tile, take the bite ON its frame and bob away. Each: [c, r, frame]; k (0..1 the life envelope -8..+8 round the
 *  frame), dx / dy (m, the bob offset from the tile's corner) */
export const chomperAt = (id: number, t: number) => {
  const f = t * FPS, L = id === 3 ? NIBBLES : id === 4 ? [[AGAIN_TILE[0], AGAIN_TILE[1], 576] as [number, number, number]] : [];
  return L.filter(([, , g]) => f >= g - 8 && f < g + 9).map(([c, r, g]) => ({ c, r, f: g, k: Math.sin(((f - (g - 8)) / 17) * Math.PI), dx: -0.12 + 0.04 * Math.sin((f - g) * 0.7), dy: -0.08 + 0.03 * (f - g) / 8 }));
};
/** THE MEME "THE DEAD-INSIDE DEFLATE" (shot 4, 576-594; Tummy; see the header): chomp (0..1 THE CHOMP on AGAIN_TILE ON 576), on (0..1
 *  576-578), flat (0..1 the grin drops to a FLAT-LINE mouth 577-580), look (0..1 his face turns to the LENS 578-584), deflate (0..1 the slow
 *  squash (~6 %) + shoulders sinking 580-594), hat (0..1 the hard hat slides slowly askew 580-594), twitch (0..1 one eye's outline shudders
 *  for 2 frames ON 588 (never a lid drop)). Eyes round + open + level, pupils normal size. */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { chomp: 0, on: 0, flat: 0, look: 0, deflate: 0, hat: 0, twitch: 0 };
  return { chomp: wob(f, 576, 1, 5), on: k1(f, [[576, 0], [578, 1]]), flat: k1(f, [[577, 0], [580, 1]]), look: k1(f, [[578, 0], [583, 1]]),
    deflate: k1(f, [[579, 0], [589, 1]]), hat: k1(f, [[580, 0], [590, 1]]), twitch: f >= 591 && f < 593 ? 1 : 0 };   // (cam pass) lands by 590: a still read 587-594
};
/** FOLLOW + THE LOOP (shot 5; BEAN). gulp (0..1 he swallows, cheeks deflating 598-606), relief (0..1 a relieved smile 600-620), sign
 *  (0..1.08 the FOLLOW sign pops up in his RIGHT fist 595-601: the pole at CHEST height, the board beside his head SCREEN-LEFT; 0 from 658),
 *  grin (0..1 a proud grin 603-650), nod (-1..1 a little proud nod 620-636), eye (0..1 he eyes the burger warily 640-650), poof (0..1 the
 *  WHOLE sign + pole shrink uniformly into puffs 650-658), raise (0..1 the burger rises from chest to his MOUTH from below 658-666, back to
 *  chest 666-674), chomp (0..1 the bite ON 666: a quick closed-mouth chomp, crumbs; the bite mark stays the one already facing the lens),
 *  chew (0..1 cheeks full + chewing: 1 at 595 fading by 606; 666 -> 1 at 687 = frame 0), horror (0..1 eyes WIDE 676-684 -> 1 at 687),
 *  palm (0..1 the RIGHT "whoa" palm rising beside his shoulder 678-686 -> 1 at 687), burger (0..1 the burger in his LEFT hand at chest
 *  height: 1 all shot). THE LOOP rule: at 687 every value equals hookAt at 0 (chew 1, horror 1, burger 1, raise 0, palm 1; thoughtAt on 1,
 *  wink 1) and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { gulp: 0, relief: 0, sign: 0, grin: 0, nod: 0, eye: 0, poof: 0, raise: 0, chomp: 0, chew: 0, horror: 0, palm: 0, burger: 0 };
  if (id !== 5) return Z;
  const poof = k1(f, [[650, 0], [658, 1]]);
  return { gulp: k1(f, [[598, 0], [602, 1], [606, 0]]), relief: k1(f, [[600, 0], [606, 1], [618, 1], [624, 0]]),
    sign: f >= 658 ? 0 : k1(f, [[595, 0], [599, 1.08], [601, 1]]) * (1 - poof), grin: k1(f, [[601, 0], [606, 1], [646, 1], [652, 0]]),
    nod: f > 620 && f < 636 ? Math.sin(((f - 620) / 16) * Math.PI * 2) * 0.5 : 0, eye: k1(f, [[640, 0], [645, 1], [654, 1], [658, 0]]), poof,
    raise: k1(f, [[658, 0], [665, 1], [667, 1], [674, 0]]), chomp: wob(f, 666, 1, 3), chew: Math.max(k1(f, [[595, 1], [606, 0]]), k1(f, [[666, 0], [670, 1]])),
    horror: k1(f, [[676, 0], [684, 1]]), palm: k1(f, [[678, 0], [686, 1]]), burger: 1 };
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
/** "Stomach Eats Itself"'s things. BEAN: a LONG-SLEEVED sky-blue hoodie (cuffs at both wrists, a darker hood rim + pocket line) over a white
 *  tee, navy jeans, white sneakers; the same head (skin, messy brown hair, red nose). THE BURGER: a fat cartoon burger (golden sesame bun, a
 *  brown patty, a yellow cheese slice with drippy-looking CORNERS (static shapes, no drips), green lettuce frills, a red tomato), one round
 *  bite mark. THE PICNIC: lush golden-hour grass, a red-and-cream check blanket, a wicker basket, cream plates, a lemonade jug + cups, a big
 *  round tree, a peach-to-lilac sky, a hazy blue valley + far town + hills, the low sun. THE THOUGHT BUBBLE: a soft white cloud with an ink rim.
 *  THE STOMACH: soft pink plaster walls with cream trim + rivets, a warm mauve floor, hazard stripes (sunny yellow + plum), the pool basin in
 *  cream-pink tiles, THE ACID lime with pale-lime highlights + a deep green shade (glowing), THE TILES bubblegum pink with white grout, THE
 *  SLIME COAT a glossy translucent blue-green with white gleams, the brick base dusty rose, the brass + steel gauges with cream faces + a red
 *  zone, THE BIG CEILING LAMP (a big round enamel shade, warm white bulb -> amber), the plates cream with plum letters, the calendar white
 *  with a red header bar, the retro monitor a cream plastic case on a teal cart. TUMMY: bubblegum-pink bean, a yellow hard hat, an orange
 *  hi-vis jacket with a silver reflective stripe, brown boots. THE CREW: blue overalls over long-sleeved shirts (mint / lilac / sunny), white
 *  + orange hard hats, steel trowels with wooden grips, rollers with a blue-green fluffy head + a short wooden grip. The FOLLOW sign = the pink
 *  pill. */
export const SM_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", hoodie: "#5ab4ec", hoodieDk: "#3a86c0", tee: "#ffffff", jeans: "#2a3a6a", jeansDk: "#1c2848",
  sneaker: "#f8f6f0", sneakerSole: "#d8d4cc", ink: "#241726", sweat: "#bfe8ff", cheek: "#ff9a9a", lid: "#ffcfa6", lash: "#241726", mouthDk: "#5a1e2a",
  bun: "#f0a640", bunDk: "#c87a28", sesame: "#fff4d8", patty: "#7a3e22", pattyDk: "#552814", cheese: "#ffd23a", lettuce: "#6ad04a", tomato: "#ff5a4a",
  grass: "#7cc04a", grassDk: "#3e8a3a", grassLit: "#c8e070", hill: "#5a8a5a", valley: "#8aa0d8", farHill: "#9a8ac8", town: "#e8a090",
  blanket: "#e8404a", blanketB: "#fff4e4", basket: "#c8904a", basketDk: "#8a5a2a", plate: "#fff8ec", jug: "#f4f8ff", lemonade: "#ffe46a",
  tree: "#3e9a4a", treeDk: "#25603a", trunk: "#7a4e30", skyLow: "#ffb070", skyHigh: "#a890d8", sun: "#ffd890",
  cloud: "#ffffff", cloudShade: "#e6e8f4",
  smWall: "#f6b8c4", smWallDk: "#d88a9c", trim: "#fff0e4", rivet: "#c87a8c", floor: "#b87a8c", floorDk: "#8a5468", hazard: "#ffd23a", hazardDk: "#5a2a4a",
  rim: "#ffd8dc", rimDk: "#e8a8b4", acid: "#a8f03a", acidHi: "#e8ffa0", acidDk: "#3aa82a", acidGlow: "#c8ff6a",
  tile: "#ff9ec0", tileDk: "#e07098", grout: "#fff4f6", brick: "#d88a8a", brickDk: "#a85a64",
  slime: "#5ad8c8", slimeHi: "#e8fff8", slimeDk: "#2a9a9a",
  steel: "#c8ccd8", steelDk: "#8a90a4", brass: "#d8a83a", brassDk: "#8a6a2a", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", gaugeGreen: "#4ac86a", needle: "#241726",
  lamp: "#fff4d8", lampShade: "#4ab0a0", lampShadeDk: "#2a7a70", lampWarn: "#ffaa2a",
  plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", calendar: "#ffffff", calRed: "#e8303a", calInk: "#241726",
  monitor: "#f0e8d8", monitorDk: "#c8bca8", screen: "#1e2a3a", glare: "#ffffff", cart: "#3ab0a0", cartDk: "#1e7a70",
  tummy: "#ff9ab8", tummyDk: "#e06a8e", vest: "#ff8a2a", vestDk: "#d8601a", stripe: "#e8ecf4", hat: "#ffd23a", hatDk: "#d8a81a", boot: "#7a4a2a",
  overall: "#3a6ad8", overallDk: "#2a4aa8", shirtA: "#7ae0b8", shirtB: "#c8a8ff", shirtC: "#ffe27a", crewHat: "#f8f8f8", crewHatB: "#ff8a3a",
  roller: "#5ad8c8", rollerDk: "#2a9a9a", grip: "#b8844a", trowel: "#d8dce4", chomper: "#b8ff5a", chomperDk: "#5ab82a",
  spark: "#fff6c8", sparkGold: "#ffd23a", poof: "#ffffff", stampRed: "#e0242a", follow: "#ff4a6a", followText: "#ffffff",
  // (glyph / kit compat names)
  plateCream: "#fff4dc", card: "#ffffff",
};
/** (kit compat: copied modules that still read RE_PAL / BL_PAL / CH_PAL / ST_PAL get SM_PAL; rename to SM_PAL when you touch them) */
export const RE_PAL = SM_PAL;
export const BL_PAL = SM_PAL;
export const CH_PAL = SM_PAL;
export const ST_PAL = SM_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word (the shot-1 PUSH 4-18 is a travel that ends under THE CLOUD
// WIPE, the shot-4 PUSH-IN 574-592 carries THE MEME: neither lands on a key word). Key-word frames:
// Your 0 STOMACH 7 (push 4-18 + THE CLOUD WIPE 9-27, HARD CUT 18 under it) is 18 full 21 of 26 ACID 30 | STRONG 53 enough 63 to 69 DIGEST 72
// MEAT 84 | (glide 96-114) LIKE 116 the 138 MEAT 142 you're 147 MADE 152 OF 157 | SO 187 (HARD CUT, THE LINING WALL) why 193 doesn't 198 it 205
// EAT 208 ITSELF 213 | a 248 THICK 253 layer 261 of 269 SLIME 273 [THE PAUSE 288-332: the splash + boing] NOW 332 (THE TURN: the lamp) the 337
// weird 341 part 349 | (glide 350-372) it 379 DOES 384 EAT 391 ITSELF 395 | a 429 LITTLE 434 EVERY 446 DAY 454 | SO 491 (HARD CUT, THE REBUILD)
// your 496 stomach 501 REBUILDS 512 its 526 whole 530 LINING 538 EVERY 549 FEW 558 DAYS 564 | [THE MEME 576-594: the push-in 574-592] |
// FOLLOW 595 (HARD CUT, THE PICNIC) for 605 more 611 weird 618 body 626 FACTS 634 | THE LOOP glide 650-672 -> C1hook -> frame 0.
// ---- shots 1 + 5: THE PICNIC (the watermark corner = soft sky / the tree's far side, never its canopy edge) ----
// C1hook (0-4, 672-687): frame 0 + THE LOOP's landing: BEAN BIG, FULLY in frame (head to sneakers), slightly screen-left, the burger at his
// chest (screen-right) + THE THOUGHT BUBBLE beside his head (screen-right, projecting to ~THOUGHT_SCR); his face + the bubble below
// HOOK_CLEAR_Y .37; under the hook text only soft sky / far hills; the sun OFF frame (C5follow has it)
const C1hook = (f: number) => K(f, Pk(0.25, 1.35, 3.7), Pk(0.25, 1.24, 0.1), 40);
// C1in (18): THE PUSH's end (under the cloud): close on the thought bubble (aim the whole push at THOUGHT_C so it stays at THOUGHT_SCR)
const C1in = (f: number) => K(f, Pk(0.5, 1.38, 1.4), Pk(...THOUGHT_C), 40);
// C5follow (595-650): BEAN waist-up, the FOLLOW board SCREEN-LEFT of his head (whole board in frame, >= 6 %), the burger at his chest
// screen-right, THE SUN DISC low at the screen-right edge (never behind his face, the board or the bubble's spot)
const C5follow = (f: number, d = 0) => K(f, Pk(-0.4, 1.36, 2.58 - 0.0004 * d), Pk(-0.1, 1.4, 0.1), 42);   // (cam pass) swung 7 deg: THE SUN DISC whole, right of his head, above the burger
// ---- shots 2-4: THE STOMACH (the watermark corner = plain pink wall / ceiling: no lamp, gauge, plate or calendar there) ----
// C2pool (18-96): the pool wide: the acid bubbling, "STOMACH" on the rim, THE ACID GAUGE + "ACID" plate (front-left, >= 6 % ON 30), TUMMY
// (front-right), the tile wall behind; the burger's drop from the top edge (60-68) + the splash + the fizz (72-84) mid-frame; Tummy's face,
// the gauge + its plate below HOOK_CLEAR_Y while the hook shows (18-70)
const C2pool = (f: number, d = 0) => K(f, Sm(0, 2.55, 6.2 - 0.0003 * d), Sm(0, 1.0, -1.0), 52);   // (cam pass) higher: the pool surface (splash + fizz) reads above the plates
// C2tummy (114-187): Tummy waist-up + THE MONITOR beside him (BEAN on the screen big enough to read the gasp + the arm hide), the pool edge
const C2tummy = (f: number, d = 0) => K(f, Sm(1.35, 1.5, 3.95 - 0.0003 * d), Sm(1.52, 1.32, 0.45), 46);
// C3wall (187-350): THE LINING WALL whole: the tile band + the plate above + THE WARNING GAUGE (above-left) + THE LAMP (top) + the pool's
// back edge in the foreground, Tummy on the walkway (screen-right); the crew's rolling 250-270; the splash 288-310; THE TURN ON 332 (the
// lamp + the gauge + the light change in ONE frame)
const C3wall = (f: number, d = 0) => K(f, Sm(0.45, 2.0, 4.0 - 0.0003 * d), Sm(0.45, 2.52, -3.4), 50);   // (cam pass) tilted up: no cut rim plate; Tummy whole
// C3tiles (372-491): the right half of the wall closer: the nibbled tiles (cols 6-8), Tummy's face, THE CALENDAR (above-right)
const C3tiles = (f: number, d = 0) => K(f, Sm(1.28, 1.2, 0.6 - 0.0003 * d), Sm(1.28, 1.3, -3.4), 44);   // (qa B9) +0.13: Tummy whole (hat brim + right hand inside the frame)   // (cam pass) low: the big plate stays above the frame
// C4crew (491-574): the whole wall again (as C3wall, a touch closer): the worn tiles, the crew + Tummy, THE BIG PLATE ("EVERY 3–5 DAYS"
// >= 6 % ON 549), THE CALENDAR, the lamp
const C4crew = (f: number, d = 0) => K(f, Sm(0.65, 2.0, 4.2 - 0.0003 * d), Sm(0.65, 2.75, -3.4), 52);
// C4meme (587-595: a STILL read of the deflate; the punch-in 574-587): Tummy's face big (waist-up), AGAIN_TILE's fresh bite beside his head (screen-left of it)
const C4meme = (f: number) => K(f, Sm(1.58, 1.33, -0.68), Sm(1.58, 1.28, WALK_Z), 42);   // (qa A1) follows Tummy's shot-4 spot
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(4), C1in(18)],
  2: [C2pool(18), C2pool(96, 78), C2tummy(114), C2tummy(187, 73)],
  3: [C3wall(187), C3wall(350, 163), C3tiles(372), C3tiles(491, 119)],
  4: [C4crew(491), C4crew(574, 83), C4meme(587), C4meme(595)],
  5: [C5follow(595), C5follow(650, 55), C1hook(672), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). Shot 1's push: rested start, moving end */
export const RIDE: Record<number, Path[]> = { 1: [{ k: [C1hook(4), C1in(18)], rest: [true, false] }] };
/** camera shakes: [frame, amplitude] (the burger gone 84, the slime plate 273, THE TURN 332, the first crumble 434, THE CHOMP 576). Never at
 *  the loop. */
const KICKS: [number, number][] = [[84, 0.0006], [273, 0.0006], [332, 0.0007], [434, 0.0005], [576, 0.0008]];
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
// (686 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [4, 0.035], [17, 0.03], [18, 0.03], [186, 0.03], [187, 0.03], [490, 0.03], [491, 0.03],
  [574, 0.03], [587, 0.04], [594, 0.04], [595, 0.04], [650, 0.04], [672, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
