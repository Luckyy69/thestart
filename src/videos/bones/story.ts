// "Bones" (YOUR SKELETON IS YOUNGER THAN YOU: bones aren't dead rock; tiny cells munch old bone and build new bone, all day, every day.
// THE TWIST: they replace your WHOLE skeleton about every ten years, so if you're thirty, your bones are basically TEN): Bean Stories short,
// timed to ~/bones-short/voice/words.json (53 words, the last word "facts." ends 20.90 s = frame 627; voice.wav 21.09 s; the long breath is
// already in the voice before "Now the weird part" ("day." ends 317 -> "Now" 367)). TOTAL 663 frames (22.1 s) = the voice + a ~1.2 s loop
// tail (the FOLLOW sign + the party things POOF, the camera glides back to the hook framing, BEAN's "?" puff returns, the bone buddy waves =
// frame 0). The mix is exactly MIX_SAMPLES = 1060800 samples at 48 kHz.
// THE FACT (SCRIPT.md): bone is ALIVE and remodels all life long: osteoclasts resorb old bone, osteoblasts lay down new bone (Manolagas SC,
// "Birth and death of bone cells", Endocrine Reviews 2000). In adults ~10 % of the skeleton is remodelled per year, so it is effectively
// replaced about every 10 years (Manolagas 2000; NIH/NIAMS; US Surgeon General's Report on Bone Health 2004). Framed as "about" / "basically".
// ON SCREEN the cells are "MUNCHERS" (osteoclasts) + "BUILDERS" (osteoblasts): cute round blob workers, never microscopy, never anatomy.
//
// ===================== THE CHANNEL UPDATE (user-approved standard; after "Upside Down") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Bones.tsx exactly like upside): "YOUR SKELETON / IS YOUNGER / THAN YOU"
//   ("YOU" yellow). "YOUR SKELETON" is 13 characters (the widest line): HookText fits all three lines to ~123 px (HOOK_SIZE 140 is the cap).
//   White with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band (HOOK_TOP 0.125
//   -> its bottom edge ~HOOK_BOTTOM 0.31), eases out by HOOK_OUT 75 (fade 62-75), the key word punches ON "you" (HOOK_PULSE 39). Frame 0 leaves
//   room for it: BEAN's face, the bone buddy's face + the "?" puff sit BELOW HOOK_CLEAR_Y 0.34 in C1hook (never a letter over a face).
//   Captions OFF 0-60 (CAP_OFF: the hook text says it), on from "Seriously." 63 at the bottom.
// 2 SHORT: 22.1 s, 4 shots, 3 hard cuts (150 under THE DIVE WIPE, 367, 492), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Your skeleton is younger than you. Seriously."), ONE explanation ("Bones aren't dead rock. Tiny cells are
//   munching old bone and building new bone. All day. Every day."), ONE twist ("Now the weird part. They replace your whole skeleton about
//   every ten years."), the peak ("So if you're thirty... your bones are basically ten."), the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("younger" 25, "Seriously" 63, "dead rock" 121-128, "Tiny cells"
//   150-161, "munching old bone" 176-196, "building new bone" 217-232, "All day. Every day." 263-307, "whole skeleton" 429-436, "ten years"
//   467-474, "thirty" 505, "basically ten" 544-558, "Follow" 577): glides >= 18 frames, eased, never a whip, never through a wall / prop /
//   character. Cuts: 150 (THE DIVE WIPE: the camera pushes into the living BONE BRICK on its plinth 136-150, a round HONEYCOMB IRIS swells
//   from it over the frame 141-149, HARD CUT under full cover at 150, the iris opens 151-158 onto THE BONE SITE = a match cut), 367 ("Now the
//   weird part": THE PLAN CORNER of the site in the dark, THE SITE FLOODLIGHT clunks on), 492 ("So": back in THE PARK). THE LOOP: 662 flows
//   into 0 (C4meme glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE PARK "golden" (shots 1 + 4 = THE LOOP: a golden-hour park, the LOW sun (PARK_SUN_*),
//   warm rims, long shadows, blue shade, warm haze + motes, THE SUN DISC in frame (C1hook: low in the sky screen-right of the bone buddy,
//   never behind a face, the puff, the hook letters or the watermark corner; C4meme: low beside them)) -> THE BONE SITE "site" (shot 2: a
//   cosy warm building site INSIDE a bone: honeycomb bone-brick vaults, warm work lamps on hooks, daylight through THE ROUND SUN WINDOW
//   (dayAt: noon "All day", two quick day/night swoops "Every day", sliding to night by 366); never dark) -> **THE TURN "Now the weird part"
//   (367, HARD CUT, C3plan STILL): THE PLAN CORNER opens in a cool blue night "dim" and THE SITE FLOODLIGHT CLUNKS ON (floodAt, 367-371: a
//   warm-white "clunk" with a tiny overshoot) -> "flood" by 375, THE YEARS COUNTER's backlight blinks on with it** (cause + effect in ONE
//   frame) -> "golden" (492-663 = frame 0).
// 4 FACES one feeling per line (BEAN: confused "?" at the waving bone buddy / deadpan "Seriously." // the plinth: the dead rock crossed out,
//   the bone brick ALIVE // THE CREW: the tiny cells pop in + wave / the munchers nibble happily / the builders lay bricks proudly / the
//   crew works on through day + night with coffee mugs // THE CHIEFS: the renovation plan (proud presenters) / "10 YEARS" cheer // BEAN: the
//   "30" party hat + badge / THE MEME / proud FOLLOW -> confused "?" again = frame 0).
//   THE MEME ONLY at the peak (546-576): "THE PROUD PARENT TEAR" (memeAt): BEAN (in his "30" party hat) looks from the bone buddy (holding up
//   its "10" badge) to the lens, lays his RIGHT hand FLAT ON HIS HEART (chest height, fingers together), his chin wobbles, ONE cute sparkly
//   cartoon TEAR wells up and rolls down his cheek, a wobbly proud smile and ONE slow proud nod: "my bones grow up so fast". New: not the slow
//   clap, the statue, the secondhand cringe, the mirror wink, the smug brow wiggle, the dead-inside deflate, the who-dis chin tuck, the
//   totally-normal sip, the smug chew, the buffering stare, the stare-down, the nope, the side-eye, the proud nightlight; no wink, no jaw
//   drop, no bulging eyes, the tear is ONE cute sparkle drop (never streams, never bloodshot or puffy eyes).
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; a LONG-SLEEVED teal hoodie (cuffs at both wrists)
// over a white tee, navy jeans, white sneakers; he "looks ~30": a tiny grey tuft in his hair); THE BONE BUDDY (a cute kid SKELETON drawn like
// a kids' Halloween sticker: a big ROUND white skull-head with BIG CUTE CARTOON EYES (white eyes with dark pupils + shine, NEVER empty
// sockets), a little nose dot, a wide happy smile with a simple tooth line, rosy cheeks; a LONG-SLEEVED orange T-shirt with a white bone-free
// star print + navy shorts; round white mitten-ish cartoon hands; NO visible arm / leg bones (sleeves to the wrists), NO ribs, NO pelvis; it
// stands BEHIND THE PLANTER so it is only ever seen CHEST-UP (waist-up at most)); THE MUNCHERS (osteoclasts: ROUND, WIDE purple-blue blobs,
// wider than tall, NEVER tall capsules, big cute eyes, tiny white CHEF BIBS + little chef hats, each with a small silver FORK held at chest
// height); THE BUILDERS (osteoblasts: ROUND, WIDE orange blobs in yellow HARD HATS + little hi-vis vests, each with a small TROWEL at chest
// height); THE CHIEFS (one muncher chief with a taller chef hat + one builder chief with a clipboard: same designs). No logos, brands, real
// people, real portraits or platform UI. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright middle finger; blends included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Points (none
// planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder height. Every hand is OPEN, a GRIP (the FOLLOW
// pole, the bone buddy's "10" badge, a fork, a trowel, a brick, a coffee mug, the chief's clipboard: all at CHEST height or above), a
// PRESENT / TA-DA (open palms at chest height), a WAVE (an open palm at shoulder height), a HAND ON HEART (a flat palm on the chest) or a
// REST. Arms SHORT and BENT, with SLEEVES (clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm; no long tan arm curves). Hands NEVER
// pass in front of anyone's lower belly, hips or crotch; transitions travel at CHEST HEIGHT or above; NO hands in laps. NOTHING stick- or
// knob-shaped is ever held or gripped at belly / hip height (forks + trowels are SHORT and held at chest height, tines / blades UP or toward
// the brick; the FOLLOW pole at chest height). **BONES ARE THE BIG RISK: a bone is a stick with knobs. NO bone, femur, dog-bone or any long
// knobbed shape is EVER held, carried or shown at belly / hip / crotch height or pointing out from a body, and no bone shape is EVER in front
// of anyone's lower body.** Bones appear ONLY as (a) THE BONE BUDDY (above) and THE PLAN's skeleton outline (the same buddy silhouette in a
// T-shirt + shorts, filled by blocks), (b) the cartoon X-ray poster on THE PLAN CORNER wall (the same buddy shape, glowing blue), (c) the
// INSIDE of a bone = THE BONE SITE built of honeycomb bone BRICKS (rounded cream blocks with round pores). Nothing scary: no empty sockets,
// no blood, no fractures, no medical gore. No character directly behind another's hips. No tube / worm / hose / pipe / cable fx anywhere (no
// scaffold poles: the site uses chunky box trestles + planks; the floodlight sits on a chunky box stand). No tongue anywhere (open mouths are
// dark with NO pink lower fill). No nose-picking. No smoking, no alcohol (coffee mugs only). Eyes stay CUTE CARTOON EYES (never bloodshot,
// veiny, realistic or anatomical; the tear is one cute sparkle drop). Arms never cross faces. Faces are never cropped. Signs have poles
// (FOLLOW); plates sit on plinth fronts / hang on brackets; the plan board stands on its own chunky legs against the wall. Labels >= 6 % of
// the frame height and READABLE ON their key word ("DEAD ROCK" 121, "RENOVATION PLAN" 403-436, "10 YEARS" 467, "30" 505, "10" 544, FOLLOW
// 577): SETTLED (no scaling, no motion) on the key-word frame. No partial words on holds. Slates / labels appear only after the camera LANDS,
// never over a face. Nobody enters half-cropped on a hold. No tall pink capsule silhouettes (the FOLLOW pill is a horizontal board).
// Watermark + captions + the hook text on (Bones.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines.
// No floating box sets (THE PARK reaches far hills under the low sun; THE BONE SITE is a CLOSED vaulted room). Every set has a VISIBLE light
// source (THE SUN DISC in the park; THE SUN WINDOW + the work lamps in the site; THE FLOODLIGHT in the plan corner). No full-black frames (the
// dive wipe is warm cream honeycomb; the plan corner's night is a readable blue).
// World units metres. PLACES (separate world offsets):
//   PARK (0,0,0)        THE PARK (shots 1 + 4 = THE LOOP): a golden-hour park lawn: BEAN standing on the grass, THE BONE BUDDY behind a
//                       stone flower PLANTER screen-right of him, a big shade tree behind them screen-right, far trees + soft hills + a little
//                       far town under the low sun; THE EXHIBIT (two little museum PLINTHS on the lawn, 2.4 m screen-left of BEAN: a grey
//                       ROCK with a "DEAD ROCK" plate, a living BONE BRICK).
//   BONE (1000,0,0)     THE BONE SITE (shots 2 + 3): a cosy cartoon BUILDING SITE INSIDE A BONE (a CLOSED vaulted room of honeycomb bone
//                       bricks): THE OLD WALL (grey old bricks, the munchers' side, screen-left), THE NEW WALL (fresh white bricks, the
//                       builders' side, screen-right), a pallet of fresh bricks, THE ROUND SUN WINDOW high in the back wall, warm work lamps,
//                       box trestles + planks; THE PLAN CORNER on the LEFT side wall (THE RENOVATION PLAN board + THE YEARS COUNTER + the
//                       X-ray poster + THE SITE FLOODLIGHT on a box stand; seen in shot 3 only).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 663;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1060800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const PARK: V3 = [0, 0, 0];
export const BONE: V3 = [1000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = PARK;
export const STOP: V3 = PARK;
export const PLAZA: V3 = PARK;
export const ROOF: V3 = PARK;
export const PROM: V3 = PARK;

/** THE HOOK TEXT (lead overlay, Bones.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT (fade 62-75); its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3
 *  lines fitted to ~123 px @1080 by the widest line "YOUR SKELETON"). BEAN's face, the buddy's face + the "?" puff sit below HOOK_CLEAR_Y
 *  while it shows (C1hook). The key word punches on "you" (HOOK_PULSE). */
export const HOOK_LINES = ["YOUR SKELETON", "IS YOUNGER", "THAN *YOU*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.31, HOOK_CLEAR_Y = 0.34, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [39];
/** THE BREATH (frames, [a, b)): the long gap after "...Every day." (ends 317) before "Now the weird part" (367): the crew works on through the
 *  sliding dusk with their coffee mugs, the window darkens to night; HARD CUT 367. CAP_OFF = captions hidden 0-60 (the hook text is up and
 *  says it; "Seriously." 63 is the first caption, at the bottom). */
export const PAUSE: [number, number] = [317, 367];
export const CAP_OFF: [number, number] = [0, 63];   // qa fix C1: captions on from "Seriously." 63
/** THE LOOP grid: 663 frames = 8 x 82.875 EXACTLY. LOOP_N = 8 whole idle cycles per loop (CYC_P = 82.875 frames = 2.7625 s: breathing, the
 *  puff's bob, the buddy's wave, motes). Every periodic idle in a looping shot (1, 4) is written as cyc(f, k) (k whole) or is still at 0 and
 *  663. The AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 20.719 frames = 86.88 BPM, 32 beats per loop = exactly 33150 samples per beat;
 *  frame 0 = a downbeat). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE PARK + THE EXHIBIT (golden; C1hook STILL 0-78 -> glide 78-100 -> C1plinth STILL 100-136 -> the PUSH 136-150 (RIDE) into
  //      the bone brick under THE DIVE WIPE 141-158; HARD CUT 150 under it) ----
  your: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN BIG, FULLY in frame (head to sneakers), standing on the golden lawn,
                  //   CONFUSED (hookAt.confused: brows up, a small wavy "hm" mouth), his eyes turned to THE BONE BUDDY beside him (hookAt.look
                  //   1); a "?" PUFF beside his head (screen-LEFT, puffAt); THE BONE BUDDY screen-right, its head at BEAN's SHOULDER height,
                  //   chest-up above THE PLANTER, beaming + WAVING at the lens (buddyAt.wave: an open mitten at its shoulder, a loop-safe
                  //   wag); THE SUN DISC low in the sky screen-right above the far hills (never behind a face, the puff or the hook letters).
                  //   Faces + puff below HOOK_CLEAR_Y. Motion from frame 1 (the wave, the puff bob, breathing, motes)
  skeleton: 8,
  younger: 25,    // "is YOUNGER": the buddy's wave gets bouncier (a happy little hop of its shoulders 22-34); BEAN's brows climb
  you: 39,        //   the hook's "YOU" punches ON 39; BEAN blinks at the buddy, then...
  seriously: 63,  // "SERIOUSLY.": a DEADPAN look straight into the lens (hookAt.look 1 -> 0 over 54-60, deadpan 56-84: flat mouth, level
                  //   eyes, ONE slow nod 63-75); the "?" puff pops away (puffAt 64-70); the buddy keeps beaming (wave settles to a rest 60-72)
  // the glide 78-100 (to THE EXHIBIT, 2.4 m screen-left: BEAN + the buddy leave the frame screen-right during the glide, never cropped on a hold)
  bones: 100,     // "BONES AREN'T DEAD ROCK": THE EXHIBIT: two little museum plinths: a grey lumpy ROCK on the left plinth with a "DEAD ROCK"
  arent: 112,     //   plate on its front (there from the start, never pops); ON "aren't" two fat red marker strokes CROSS IT OUT (deadAt.cross
  dead: 121,      //   113-119: an X; SETTLED from 119); ON "dead" 121 the rock gives a heavy little squash-thunk (deadAt.thunk 121-127); on
  rock: 128,      //   "rock" 128 the BONE BRICK on the right plinth wakes up ALIVE (aliveAt 128-140: a warm glow swells, it breathes, a tiny
                  //   happy face blinks open, three little sparkles): "bones aren't dead rock"
  // the PUSH (136-150, RIDE, accelerating into the bone brick: a travel, no landing) + THE DIVE WIPE (ov_dive.tsx, diveAt): from the brick's
  //   spot (DIVE_SCR) a round HONEYCOMB IRIS (warm cream hex cells with ink rims, a warm glow behind) swells over the whole frame 141-149, full
  //   cover 149-151, HARD CUT 150 ("Tiny" 150) under it, then the cells OPEN outward 151-158 onto THE BONE SITE
  // ---- shot 2 THE BONE SITE (HARD CUT 150 under the wipe; C2munch STILL 150-197 -> glide 197-215 -> C2build STILL 215-245 -> glide 245-263 ->
  //      C2site STILL 263-367; "site") ----
  tiny: 150,      // "TINY CELLS": as the iris opens, the MUNCHERS (+ the builders beyond) POP up into view one by one (crewAt.pop 151-160:
  cells: 161,     //   springy squash-and-stretch), and give a cheery hello WAVE at the lens (crewAt.hello 156-170)
  munching: 176,  // "are MUNCHING OLD BONE": the two MUNCHERS (chef bibs, forks) nibble the OLD grey bricks of THE OLD WALL at chest height:
  old: 188,       //   munchAt climbs (bites on MUNCH_BITES: a brick top shrinks with each bite, crumbs = little sparkles, happy cheeks); the
  bone: 196,      //   "old" bricks are GREY + cracked-line-free (just duller with a few speckles)
                  //   (glide 197-215 -> C2build)
  building: 217,  // "and BUILDING NEW BONE": the two BUILDERS (hard hats, trowels) lay FRESH WHITE bricks on THE NEW WALL at chest height
  new: 227,       //   (buildAt: a brick is lifted off the pallet, set down with a squish + a trowel scrape on BUILD_LAYS), proud little nods;
  bone2: 232,     //   the new bricks gleam (a sparkle on each landing)
                  //   (glide 245-263 -> C2site: the whole site, both walls + THE SUN WINDOW + the crew)
  all: 263,       // "ALL DAY.": THE SUN WINDOW shows a bright noon SUN (dayAt.ph 0): the crew munches + builds in rhythm (on the beat)
  day: 271,
  every: 296,     // "EVERY DAY.": in THE SUN WINDOW the sky SWOOPS through two quick day/night cycles 296-314 (dayAt: the sun arcs down,
  day2: 307,      //   the moon + stars arc up, the sun again... each colour held >= 4 frames, never a strobe), the crew keeps going with
                  //   COFFEE MUGS in one hand at chest height (crewAt.mug 290-366), unbothered
  pause: 317,     // THE BREATH (317-367): the window slides to dusk -> night (dayAt.ph 2.0 -> 2.45), the work lamps glow warmer, the crew
                  //   sips + works on (a little yawn-free stretch); HARD CUT 367
  // ---- shot 3 THE PLAN CORNER (HARD CUT 367 "Now"; C3plan STILL 367-440 -> glide 440-460 -> C3years STILL 460-492; "dim" -> "flood"
  //      367-375) ----
  now: 367,       // "NOW the weird part.": THE PLAN CORNER in a cool blue night "dim" (readable, never black): THE SITE FLOODLIGHT CLUNKS ON
  weird: 377,     //   ON 367 (floodAt.on: a warm-white overshoot 369, settled 373), THE YEARS COUNTER's backlight blinks on with it (floodAt
                  //   .counter 367-371) -> "flood" by 375 (LOOK_RAMPS): THE RENOVATION PLAN board ("RENOVATION PLAN" header, a cute grey
                  //   skeleton OUTLINE = the bone buddy's silhouette in T-shirt + shorts, split into 8 blocks), the counter showing "0 YEARS",
                  //   the two CHIEFS beside the board blinking in the light (chiefAt.blink 368-376)
  they: 403,      // "THEY REPLACE YOUR WHOLE SKELETON": the CHIEFS present the plan (open palms at chest height 405-420, chiefAt.present);
  replace: 411,   //   the skeleton outline FILLS block by block with fresh white (planAt 0 -> 1: 8 blocks popping white on PLAN_BLOCKS
  whole: 429,     //   411..433, each with a soft squish + a tick), COMPLETE + SETTLED ON 434 ("whole" 429 -> "skeleton" 436 reads it whole);
  skeleton2: 436, //   a soft glow round the finished outline 434-446
  about: 450,     // "about EVERY TEN YEARS": (glide 440-460 -> C3years) THE YEARS COUNTER ROLLS 0 -> 10 (yearsAt 450-465: flip-digits
  every2: 458,    //   tumbling, accelerating then easing), "10 YEARS" SETTLED from 465 (ON "ten" 467 and "years" 474: no motion); the
  ten: 467,       //   chiefs CHEER (chiefAt.cheer 468-490: open palms up at shoulder height, a happy hop)
  years: 474,
  // ---- shot 4 THE PARK: THE PEAK + FOLLOW + THE LOOP (HARD CUT 492 "So"; C4duo STILL 492-522 -> push-in 522-542 -> C4meme STILL 542-632 ->
  //      glide 632-654 -> C1hook STILL 654-663) ----
  so: 492,        // "SO if you're THIRTY...": back in THE PARK: BEAN + the bone buddy waist-up / chest-up; ON "thirty" a PARTY HAT pops on
  thirty: 505,    //   BEAN's head + a big "30" BADGE on his hoodie chest (endAt.thirty: settled ON 505) + a burst of confetti (fx 505-520);
                  //   BEAN beams at the lens (proud of being 30), the buddy claps open mittens at chest height (buddyAt.clap 506-520)
  your3: 529,     // "your BONES are BASICALLY TEN.": BEAN glances at the buddy (memeAt.look 529-536); the buddy proudly HOLDS UP its round "10"
  bones2: 534,    //   BADGE in both mittens at chest height (buddyAt.badge: settled ON 544), beaming
  basically: 544,
  ten2: 558,      // THE MEME "THE PROUD PARENT TEAR" (546-576; memeAt): BEAN back to the lens, RIGHT hand FLAT ON HIS HEART (548-574), chin
  meme: 546,      //   wobble, ONE sparkly tear wells (552) and rolls down his cheek (556-568), a wobbly proud smile, ONE slow proud nod
                  //   (562-574); the buddy beams at him, the "10" held still
  follow: 577,    // "FOLLOW for more weird body FACTS.": the FOLLOW sign pops up in BEAN's RIGHT fist (577-583: the board + pole as ONE
  facts: 614,     //   piece, scaling about the grip; the pole at CHEST height, the board beside his head SCREEN-LEFT); a proud grin + a little
                  //   nod (592-608); the buddy waves its "10" badge happily (still at chest height)
  loop: 626,      // THE LOOP: the sign + the party hat + the "30" badge + the buddy's "10" badge POOF together (626-634: each shrinks uniformly
                  //   into puffs); the camera glides back to C1hook (632-654); BEAN's "?" puff pops back (648-656), his confused look at the
                  //   buddy returns (640-656), the buddy's wave resumes (640-650) = frame 0 (THE LOOP)
  end: 663,
} as const;

export type Look = "golden" | "site" | "dim" | "flood";
export type Place = "park" | "bone";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 150, look: "golden", place: "park", light: "golden" },     // THE PARK + THE EXHIBIT: "Your skeleton is younger than you. Seriously. Bones aren't dead rock." (0-139) + the push + THE DIVE WIPE
  { id: 2, a: 150, b: 367, look: "site", place: "bone", light: "golden" },     // THE BONE SITE (HARD CUT under the wipe): "Tiny cells are munching old bone and building new bone. All day. Every day." (150-317) + THE BREATH
  { id: 3, a: 367, b: 492, look: "dim", place: "bone", light: "golden" },      // THE PLAN CORNER (HARD CUT): "Now the weird part. They replace your whole skeleton about every ten years." (367-487); dim -> flood 367-375
  { id: 4, a: 492, b: 663, look: "golden", place: "park", light: "golden" },   // THE PARK: "So if you're thirty... your bones are basically ten. Follow for more weird body facts." (492-627) + THE MEME + THE LOOP
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 150 is hidden under THE DIVE WIPE overlay) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["dim", "flood", 367, 375, "bone"],   // THE TURN "Now the weird part": THE SITE FLOODLIGHT clunks on
];
/** shots that share another shot's (frozen) sun: the park's end uses the hook's (THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 4: 1 };
export const CUTS = [150, 367, 492];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (4) share the park + the hook camera; THE LOOP: endAt at 663 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 4;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every park shot (1, 4) */
export const inPark = (id: number) => inPlace(id, "park");
/** THE BONE SITE (2) + THE PLAN CORNER (3) */
export const inBone = (id: number) => inPlace(id, "bone");
/** (kit compat) */
export const inProm = inPark;
export const inStop = inPark;
export const inPlaza = inPark;
export const inRoof = inPark;
export const inStreet = inPark;
/** which 3D layer Bones.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
 *  gesture in ANY frame (blends + twists included): NEVER a lone upright MIDDLE finger, no "rock horns", no palm-in "V", no fist with the
 *  middle knuckle raised. NO POINT is planned in this short; if one is ever added it is cast_tn_hand "point" (the INDEX straight, middle +
 *  ring + little CURLED, the THUMB visible along the side), the hand in 3/4, at chest / shoulder height. Every hand is OPEN, a GRIP (the
 *  FOLLOW pole at CHEST height), a PRESENT (open palms at chest height), a WAVE (an open palm at shoulder height, fingers together), a HAND
 *  ON HEART (THE MEME: a flat palm on the chest, fingers together) or a REST, blended PER JOINT (all curls together). NO hand at the crotch,
 *  lap, hip-front or belly; every grip at CHEST height or above. Every twist through edge-on goes through cast.ts `safeTurn`; arm moves blend
 *  WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions: no flips). Arms never tangle or cross a face (the
 *  FOLLOW board SCREEN-LEFT of BEAN's head above the buddy, the pole never slanting across a face). The CREW + THE BONE BUDDY use mitten-ish
 *  cartoon hands (same rules: open / grip / wave / present, at chest height or above). */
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
/** THE PARK (local to PARK; shots 1 + 4). A golden-hour park lawn (grass top GROUND_Y; far trees, soft hills + a little far town under the
 *  low sun). BEAN STANDS at BEAN_L (his soles; facing +z = the lens, turned BEAN_YAW), his head at ~BEAN_HEAD. THE BONE BUDDY stands BEHIND
 *  THE PLANTER screen-LEFT of him (soles BUDDY_L, scale BUDDY_SC, its head centre at ~BUDDY_HEAD = BEAN's SHOULDER height; the planter
 *  (PLANTER_C, PLANTER_W x PLANTER_D, top PLANTER_H + flowers) hides everything below its shirt hem: it is only ever seen chest-up). The "?"
 *  PUFF (fx) floats at PUFF_C beside BEAN's head screen-RIGHT (PUFF_R). The FOLLOW board (shot 4) sits screen-LEFT of BEAN's head, ABOVE the
 *  buddy's head (FOLLOW_C: cast's exact signAt). A big shade TREE screen-left behind them at TREE_C (its canopy NEVER in the watermark corner).
 *  THE EXHIBIT (screen-RIGHT, 2.4 m from BEAN; shot 1 only): two little museum PLINTHS (PLINTH_W x PLINTH_D, top PLINTH_H): the ROCK plinth at
 *  ROCK_PLINTH_C (a grey lumpy ROCK on top at ROCK_C, radius ROCK_R; the "DEAD ROCK" plate on its front at DEAD_PLATE_C, DEAD_PLATE_W x
 *  DEAD_PLATE_H, two lines), the BRICK plinth at BRICK_PLINTH_C (the living BONE BRICK on top at BRICK_C, BRICK_S cube-ish). The push dives
 *  into the brick: it projects to ~DIVE_SCR at the start of THE DIVE WIPE (141) (the cam pass aligns it). The low sun at PARK_SUN_BEARING /
 *  EL (THE SUN DISC: C1hook low in the sky SCREEN-RIGHT above the far hills; C4meme low beside them; never behind a face, the puff, the
 *  FOLLOW board, the hook letters or the watermark corner). */
export const BEAN_L: V3 = [0, GROUND_Y, 0.1], BEAN_YAW = 0.08;
export const BEAN_HEAD: V3 = [0, 1.32, 0.12];
export const BUDDY_L: V3 = [-0.62, GROUND_Y, -0.05], BUDDY_SC = 0.82;
export const BUDDY_HEAD: V3 = [-0.62, 1.06, -0.03];
export const PLANTER_C: V3 = [-0.62, GROUND_Y, 0.2], PLANTER_W = 0.6, PLANTER_D = 0.3, PLANTER_H = 0.6;
export const PUFF_C: V3 = [0.36, 1.385, 0.2], PUFF_R = 0.13;   // qa fix C2: top below HOOK_CLEAR_Y
export const FOLLOW_C: V3 = [-0.44, 1.64, 0.2], FOLLOW_W = 0.56, FOLLOW_H = 0.26;
export const TREE_C: V3 = [-2.8, GROUND_Y, -3.4];
export const ROCK_PLINTH_C: V3 = [2.05, GROUND_Y, -0.5], BRICK_PLINTH_C: V3 = [2.59, GROUND_Y, -0.5];
export const PLINTH_W = 0.46, PLINTH_D = 0.46, PLINTH_H = 0.85;
export const ROCK_C: V3 = [2.05, PLINTH_H + 0.15, -0.5], ROCK_R = 0.19;
export const BRICK_C: V3 = [2.59, PLINTH_H + 0.14, -0.5], BRICK_S = 0.28;
export const DEAD_PLATE_C: V3 = [2.05, 0.52, -0.5 + PLINTH_D / 2 + 0.01], DEAD_PLATE_W = 0.43, DEAD_PLATE_H = 0.44;
export const DIVE_SCR: [number, number] = [0.72, 0.42];
export const PARK_SUN_BEARING = 279.5, PARK_SUN_EL = 4.4;

/** THE BONE SITE (local to BONE; shots 2 + 3): a cosy cartoon BUILDING SITE INSIDE A BONE (a CLOSED vaulted room: floor GROUND_Y, x
 *  BN_X0..BN_X1, back wall BN_BACK_Z, front wall BN_FRONT_Z behind every camera, vault top BN_CEIL), built of honeycomb bone BRICKS (BRICK_W x
 *  BRICK_H courses). THE OLD WALL (the munchers' side, screen-left in C2munch / C2site) at OLD_WALL_C (OLD_WALL_W x OLD_WALL_D x OLD_WALL_H:
 *  grey OLD bricks; munchAt eats its top course brick by brick); THE NEW WALL (the builders' side, screen-right) at NEW_WALL_C (same size:
 *  fresh WHITE bricks; buildAt adds bricks to its top); THE PALLET of fresh bricks at PALLET_C (stack top PALLET_H = the crew's chest). The
 *  CREW (round blob workers, head top ~CREW_H, chest ~CREW_CHEST_Y, scale CREW_SC): MUNCHERS at MUNCH_L[i] (turned MUNCH_YAW[i]: 3/4 toward
 *  the lens, toward the wall), BUILDERS at BUILD_L[i] (BUILD_YAW[i]). THE ROUND SUN WINDOW high in the back wall at SUNWIN_C (SUNWIN_R; dayAt).
 *  The WORK LAMPS on wall brackets at WORK_LAMPS (warm, visible sources). THE PLAN CORNER on the LEFT side wall (shot 3; faces +x): THE
 *  RENOVATION PLAN board at PLAN_C (PLAN_W x PLAN_H, on its own chunky legs), THE YEARS COUNTER at YEARS_C (YEARS_W x YEARS_H; backlit),
 *  THE X-RAY POSTER at XRAY_C (XRAY_W x XRAY_H), THE SITE FLOODLIGHT on a chunky box stand at FLOOD_C (its head at FLOOD_HEAD_Y, aimed at the
 *  board), the CHIEFS at CHIEF_L.m (the muncher chief) + CHIEF_L.b (the builder chief, with a clipboard). Keys: the site's work light
 *  (SITE_KEY_BEARING / EL); the floodlight (FLOOD_KEY_BEARING / EL). */
export const BN_X0 = -3.2, BN_X1 = 3.2, BN_BACK_Z = -3.0, BN_FRONT_Z = 5.0, BN_CEIL = 3.4;
export const BRICK_W = 0.3, BRICK_H = 0.15;
export const OLD_WALL_C: V3 = [-1.0, GROUND_Y, -1.7], NEW_WALL_C: V3 = [1.2, GROUND_Y, -1.7],   /* qa fix B5: walls 0.4 m inward */ OLD_WALL_W = 1.3, OLD_WALL_D = 0.34, OLD_WALL_H = 0.6;
export const PALLET_C: V3 = [2.9, GROUND_Y, -0.45], PALLET_H = 0.5;
export const CREW_H = 0.85, CREW_CHEST_Y = 0.5, CREW_SC = 0.62;
export const MUNCH_L: V3[] = [[-2.05, GROUND_Y, -1.25], [-0.28, GROUND_Y, -1.25]], MUNCH_YAW = [0.5, -0.5];
export const BUILD_L: V3[] = [[0.32, GROUND_Y, -1.25], [2.0, GROUND_Y, -1.4]], BUILD_YAW = [0.5, -0.5];
export const SUNWIN_C: V3 = [0, 2.25, BN_BACK_Z], SUNWIN_R = 0.6;
export const WORK_LAMPS: V3[] = [[-2.3, 1.9, BN_BACK_Z + 0.12], [2.3, 1.9, BN_BACK_Z + 0.12]];
export const PLAN_C: V3 = [BN_X0 + 0.12, 1.45, 2.0], PLAN_W = 1.5, PLAN_H = 1.5;
export const YEARS_C: V3 = [BN_X0 + 0.1, 1.32, 0.55], YEARS_W = 0.9, YEARS_H = 0.56;
export const XRAY_C: V3 = [BN_X0 + 0.05, 1.6, 3.45], XRAY_W = 0.7, XRAY_H = 0.92;
export const FLOOD_C: V3 = [-2.45, GROUND_Y, 2.36], FLOOD_HEAD_Y = 0.62;   // qa fix B1: whole + in frame screen-left (C3plan)
export const CHIEF_L: { m: V3; b: V3 } = { m: [-2.3, GROUND_Y, 1.76], b: [-2.85, GROUND_Y, 0.6] };
export const SITE_KEY_BEARING = 75, SITE_KEY_EL = 50;
export const FLOOD_KEY_BEARING = 40, FLOOD_KEY_EL = 30;

// ---------------- soles / anchors (world) ----------------
const Pk = (x: number, y: number, z: number): V3 => at(PARK, x, y, z);
const Bn = (x: number, y: number, z: number): V3 => at(BONE, x, y, z);
/** BEAN's soles (world) in every park shot (1, 4) */
export const beanSoles = (_id: number, _t: number): V3 => Pk(...BEAN_L);
/** THE BONE BUDDY's soles (world; behind the planter; shots 1 + 4) */
/** qa fix (B4): in shot 4 the buddy stands BUDDY_IN4 closer to BEAN (still behind the planter) so the tighter C4meme holds both; it shuffles
 *  back to BUDDY_L during the glide home 636-652 (THE LOOP lands on BUDDY_L) */
export const BUDDY_IN4 = 0.08;
export const buddySoles = (id: number, t: number): V3 => id === 4 ? Pk(BUDDY_L[0] + BUDDY_IN4 * (1 - smooth((t * FPS - 636) / 16)), BUDDY_L[1], BUDDY_L[2]) : Pk(...BUDDY_L);
/** the "?" puff centre (world; shots 1 + 4) */
export const puffPt = (): V3 => Pk(...PUFF_C);
/** THE EXHIBIT: the "DEAD ROCK" plate centre, the rock centre, the bone brick centre (world; shot 1) */
export const platePt = (): V3 => Pk(...DEAD_PLATE_C);
export const rockPt = (): V3 => Pk(...ROCK_C);
export const brickPt = (): V3 => Pk(...BRICK_C);
/** THE CREW's soles (world; shot 2): munchers i 0..1, builders i 0..1 */
export const munchSoles = (i: number): V3 => Bn(...MUNCH_L[i]);
export const buildSoles = (i: number): V3 => Bn(...BUILD_L[i]);
/** the old wall's + the new wall's top-centre (world; the bricks being eaten / laid sit here: body draws them, cast's forks / trowels meet
 *  them via oldBrickPt / newBrickPt) */
export const oldWallTop = (): V3 => Bn(OLD_WALL_C[0], OLD_WALL_H, OLD_WALL_C[2]);
export const newWallTop = (): V3 => Bn(NEW_WALL_C[0], OLD_WALL_H, NEW_WALL_C[2]);
/** the k-th top-course brick slot of the old / new wall (world centre; k 0..MUNCH_N-1 / BUILD_N-1, left to right): the bite / lay target */
export const oldBrickPt = (k: number): V3 => Bn(OLD_WALL_C[0] - OLD_WALL_W / 2 + BRICK_W * (0.5 + (k % 4)), OLD_WALL_H - BRICK_H / 2 - BRICK_H * Math.floor(k / 4), OLD_WALL_C[2]);
export const newBrickPt = (k: number): V3 => Bn(NEW_WALL_C[0] - OLD_WALL_W / 2 + BRICK_W * (0.5 + (k % 4)), OLD_WALL_H + BRICK_H / 2 + BRICK_H * Math.floor(k / 4), NEW_WALL_C[2]);
/** the pallet's stack top (world; the builders lift fresh bricks here) */
export const palletPt = (): V3 => Bn(PALLET_C[0], PALLET_H, PALLET_C[2]);
/** THE SUN WINDOW centre (world) */
export const sunWinPt = (): V3 => Bn(...SUNWIN_C);
/** THE PLAN CORNER: the board centre, the counter centre, the floodlight head, the chiefs' soles (world; shot 3) */
export const planPt = (): V3 => Bn(...PLAN_C);
export const yearsPt = (): V3 => Bn(...YEARS_C);
export const floodPt = (): V3 => Bn(FLOOD_C[0], FLOOD_HEAD_Y, FLOOD_C[2]);
export const chiefSoles = (who: "m" | "b"): V3 => Bn(...CHIEF_L[who]);

// ---------------- story state (pure functions of (id, t)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 2, h = 1, o = 2) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in the meme 546-576, never at 0 / 663) */
export const BLINKS = [46, 517, 598, 620];
/** BEAN's lids (cast: simple cartoon lids with a few lashes). l / r 0..1 closed; any = max */
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** THE BONE BUDDY's blinks (shots 1 + 4), THE CREW's (2), THE CHIEFS' (3) */
export const BUDDY_BLINKS = [30, 520, 610];
export const CREW_BLINKS = [186, 240, 282, 330, 350];
export const CHIEF_BLINKS = [395, 445, 482];
const blinkOf = (L: number[], t: number) => { const f = t * FPS; let b = 0; for (const p of L) b = Math.max(b, lidEnv(f, p)); return b; };
export const buddyBlinkAt = (t: number) => blinkOf(BUDDY_BLINKS, t);
export const crewBlinkAt = (t: number) => blinkOf(CREW_BLINKS, t);
export const chiefBlinkAt = (t: number) => blinkOf(CHIEF_BLINKS, t);
/** BEAN in shot 1 (THE HOOK; values at 0 == endAt(4) at 663). confused (0..1 the "hm?" face: brows up, a small wavy mouth: 1 at 0), look
 *  (1 = his eyes + a small head turn toward THE BONE BUDDY (screen-left), 0 = the lens: 1 at 0, to the lens 54-60), brow (0..1 the brows
 *  climb on "younger" 22-30, down by 60), deadpan (0..1 "Seriously.": a flat mouth, level eyes 56-84), nod (-1..1 ONE slow deadpan nod
 *  63-75). Arms relaxed (REST: hands at his sides, never in front of the hips) or a tiny palms-up shrug at chest height (cast's choice). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { confused: 0, look: 0, brow: 0, deadpan: 0, nod: 0 };
  return { confused: k1(f, [[0, 1], [54, 1], [60, 0]]), look: k1(f, [[0, 1], [54, 1], [60, 0]]), brow: k1(f, [[22, 0], [30, 1], [54, 1], [60, 0]]),
    deadpan: k1(f, [[56, 0], [62, 1], [80, 1], [86, 0.6]]), nod: f > 63 && f < 75 ? Math.sin(((f - 63) / 12) * Math.PI) : 0 };
};
/** THE BONE BUDDY (cast; shots 1 + 4; buddySoles, BUDDY_SC, behind THE PLANTER, facing the lens). wave (0..1 how much its RIGHT open mitten
 *  waves at shoulder height: 1 at 0, settles 56-66; back 640-650 -> 1 at 663), wag (loop-safe -1..1: the wave's side-to-side, cycSin x4),
 *  hop (0..1 a happy shoulder hop on "younger" 22-34), look (0 = the lens, -1 = at BEAN), clap (0..1 open-mitten claps at chest height on
 *  "thirty" 506-520; clapPh the two-drawing phase), badge (0..1 its round "10" BADGE held UP in both mittens at chest height: settleAt ON
 *  "basically" 544, held; 0 after the poof), badgeWag (-1..1 a small happy wiggle of the badge 590-612, never on 544-558), poof (0..1 626-634:
 *  the badge poofs). Its smile is always on (a big friendly grin, never a scary skull). */
export const buddyAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { wave: 0, wag: 0, hop: 0, look: 0, clap: 0, clapPh: 0, badge: 0, badgeWag: 0, poof: 0 };
  if (id === 1) return { ...Z, wave: k1(f, [[0, 1], [56, 1], [66, 0]]), wag: cycSin(f, 4), hop: f > 22 && f < 34 ? Math.sin(((f - 22) / 12) * Math.PI) : 0 };
  if (id !== 4) return Z;
  const poof = k1(f, [[626, 0], [634, 1]]);
  return { ...Z, wave: k1(f, [[640, 0], [650, 1]]), wag: cycSin(f, 4), look: k1(f, [[546, 0], [550, -1], [574, -1], [578, 0]]),
    clap: k1(f, [[505, 0], [507, 1], [518, 1], [521, 0]]), clapPh: Math.floor((f - 505) / 3) % 2,
    badge: f >= 634 ? 0 : settleAt(f, 544) * (1 - poof), badgeWag: f > 590 && f < 612 ? 0.5 * Math.sin(((f - 590) / 11) * Math.PI * 2) : 0, poof };
};
/** THE "?" PUFF (fx; shots 1 + 4): on (0..1 scale: 1 at 0, pops away 64-70; shot 4: pops back 648-656 -> 1 at 663), bob (loop-safe -1..1,
 *  cycSin). A small white thought puff (ink rim, glyph drawPuff) with a bold ink "?", beside BEAN's head screen-RIGHT (PUFF_C), never over a
 *  face, below the hook text. */
export const puffAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 1) return { on: f < 64 ? 1 : popOut(f, 64, 70), bob: cycSin(f, 1) };
  if (id === 4) return { on: f < 648 ? 0 : k1(f, [[648, 0], [653, 1.1], [656, 1]]), bob: cycSin(f, 1) };
  return { on: 0, bob: 0 };
};
/** THE DEAD ROCK (body; shot 1): s1 / s2 (0..1 the two fat red marker strokes of the X drawn across the "DEAD ROCK" plate ON "aren't": 113-116
 *  and 116-119; SETTLED from 119, so the crossed-out plate is still ON "dead" 121 + "rock" 128), thunk (-1..1 the rock's heavy little squash-
 *  wobble 121-127: a damped bounce, ON "dead") */
export const deadAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { s1: 0, s2: 0, thunk: 0 };
  return { s1: k1(f, [[113, 0], [116, 1]]), s2: k1(f, [[116, 0], [119, 1]]), thunk: f >= 121 && f < 128 ? Math.sin(((f - 121) / 7) * Math.PI * 2) * Math.exp(-(f - 121) / 4) : 0 };
};
/** THE LIVING BONE BRICK (body; shot 1, on its plinth): glow (0..1 a warm inner glow swells ON "rock" 128-134), face (0..1 a tiny happy face
 *  opens 129-133: two dot eyes + a smile), breath (-1..1 a gentle "alive" breathing squash from 128 on), spark (0..1 three little sparkles
 *  130-142: fx) */
export const aliveAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { glow: 0, face: 0, breath: 0, spark: 0 };
  return { glow: k1(f, [[128, 0], [134, 1]]), face: k1(f, [[129, 0], [133, 1]]), breath: f >= 128 ? Math.sin(((f - 128) / 16) * Math.PI * 2) * smooth((f - 128) / 6) : 0,
    spark: k1(f, [[130, 0], [133, 1], [140, 1], [144, 0]]) };
};
/** THE DIVE WIPE (ov_dive.tsx overlay, global frame; the hard cut 150 happens under full cover): grow (0..1 a round HONEYCOMB IRIS: warm
 *  cream hex cells with ink rims over a warm glow, swells from the bone brick's spot (x0, y0 = DIVE_SCR) to cover the whole frame 141-149),
 *  cover (0..1: 1 over 149-151), open (0..1 after the cut the hex cells shrink back OUTWARD from the centre 151-158, revealing THE BONE SITE: a
 *  match cut into the honeycomb). Outside 141-158: nothing. */
export const diveAt = (f: number) => {
  const on = f >= 141 && f < 158, grow = smooth((f - 141) / 8), open = smooth((f - 151) / 7);
  return { on, grow: on ? grow : 0, open: on ? open : 0, cover: !on ? 0 : f < 149 ? grow : f < 151 ? 1 : 1 - open, x0: DIVE_SCR[0], y0: DIVE_SCR[1] };
};
/** THE CREW (cast; shot 2). pop[i] (0..1.12 the i-th worker (0, 1 munchers, 2, 3 builders) pops up into view with a springy squash 151-164:
 *  "Tiny cells"), hello (0..1 a cheery open-palm hello wave at shoulder height 156-170), mug (0..1 a COFFEE MUG in their free hand at chest
 *  height 288-366: "Every day", unbothered), stretch (0..1 a happy little stretch in THE BREATH 330-346, arms up at shoulder height, never a
 *  yawn with a tongue). Bites + lays: munchAt / buildAt. */
export const crewAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { pop: [0, 0, 0, 0], hello: 0, mug: 0, stretch: 0 };
  return { pop: [0, 1, 2, 3].map((i) => k1(f, [[151 + 3 * i, 0], [155 + 3 * i, 1.12], [158 + 3 * i, 1]])), hello: k1(f, [[156, 0], [160, 1], [166, 1], [170, 0]]),
    mug: k1(f, [[288, 0], [294, 1]]), stretch: k1(f, [[330, 0], [336, 1], [342, 1], [346, 0]]) };
};
/** THE BITES (the munchers' fork-nibbles on the OLD WALL's top bricks): ON "munching" 176 .. "bone" 196 (C2munch) + on the beat through
 *  C2site (263-366). The LAYS (the builders setting a fresh brick on the NEW WALL): ON "building" 217 .. "bone" 232 (C2build) + on the
 *  off-beats through C2site. Each event takes 4 frames (reach 0-2, bite / set ON the frame, recover). */
export const MUNCH_BITES = [177, 183, 189, 195, 201, 270, 290, 310, 330, 350];
export const BUILD_LAYS = [219, 226, 233, 240, 280, 300, 320, 340, 360];
/** the old bricks MUNCHED (body + cast; shot 2; CUMULATIVE: only ever grows): p (0..1 the eaten progress = bricks gone / MUNCH_BITES.length:
 *  the top course disappears brick by brick, each shrinking over the 3 frames after its bite), n (whole bricks gone), bite (0..1 the current
 *  fork-nibble envelope: 1 ON the bite frame), who (0 / 1: which muncher bites: alternating), crumb (0..1 a burst of crumb SPARKLES (fx) after
 *  each bite, 6 frames) */
export const munchAt = (t: number) => {
  const f = t * FPS;
  let p = 0, bite = 0, crumb = 0, who = 0, n = 0;
  MUNCH_BITES.forEach((b, i) => {
    p += smooth((f - b) / 3); if (f >= b + 3) n++;
    const e = lidEnv(f, b, 2, 0, 2); if (e > bite) { bite = e; who = i % 2; }
    if (f >= b && f < b + 6) crumb = Math.max(crumb, 1 - (f - b) / 6);
  });
  return { p: p / MUNCH_BITES.length, n, bite, who, crumb };
};
/** the new bricks BUILT (body + cast; shot 2; CUMULATIVE): p (0..1 = bricks laid / BUILD_LAYS.length: a fresh WHITE brick lands on the new
 *  wall's top with a little squish on each lay frame), n (whole bricks laid), lay (0..1 the current lift-and-set envelope: the brick travels
 *  from the pallet in the builder's hands at CHEST height and lands ON the lay frame), who (0 / 1: alternating builder), gleam (0..1 a sparkle
 *  on the landed brick, 6 frames: fx) */
export const buildAt = (t: number) => {
  const f = t * FPS;
  let p = 0, lay = 0, gleam = 0, who = 0, n = 0;
  BUILD_LAYS.forEach((b, i) => {
    p += smooth((f - b) / 2); if (f >= b) n++;
    const e = f >= b - 6 && f < b + 3 ? (f < b ? smooth((f - (b - 6)) / 6) : 1 - (f - b) / 3) : 0; if (e > lay) { lay = e; who = i % 2; }
    if (f >= b && f < b + 6) gleam = Math.max(gleam, 1 - (f - b) / 6);
  });
  return { p: p / BUILD_LAYS.length, n, lay, who, gleam };
};
/** THE SUN WINDOW's sky (body + lightfx; shot 2): ph (whole days elapsed: frac 0 = noon, 0.5 = midnight): 0 (a bright noon sun) to 296;
 *  "Every day" 296-314: two quick full day / night swoops (ph 0 -> 2, eased: each half-cycle held >= 4 frames: never a strobe); THE BREATH
 *  314-366: sliding into the night (ph 2 -> 2.45). night (0..1 = 0.5 - 0.5 cos 2 pi ph), sunA / moonA (rad: the sun's + moon's arc angle across
 *  the round window: 0 = top centre; they arc in from the left and out to the right). Shot 3: night (ph 2.5: the window is not in view). */
export const dayAt = (t: number) => {
  const f = t * FPS;
  const ph = f >= 367 ? 2.5 : f < 296 ? 0 : f < 314 ? 2 * smooth((f - 296) / 18) : 2 + 0.45 * smooth((f - 314) / 52);
  const fr = ph - Math.floor(ph);
  return { ph, night: 0.5 - 0.5 * Math.cos(2 * Math.PI * ph), sunA: (fr < 0.5 ? fr : fr - 1) * 2 * Math.PI, moonA: (fr - 0.5) * 2 * Math.PI };
};
/** THE SITE FLOODLIGHT (body draws the lamp on its box stand + its emissive lens; lightfx its bloom + the pool on the board; shot 3): on (0..1.3
 *  the lamp: dark before 367, CLUNKS ON ON 367 (already 0.4 on the cut frame: cause + effect in one frame), a warm-white overshoot 1.3 at 369,
 *  settled 1 by 373), counter (0..1 THE YEARS COUNTER's backlight blinks on 367-371), buzz (-1..1 a faint lamp hum flutter, never a strobe).
 *  Matches LOOK_RAMPS dim -> flood 367-375. */
export const floodAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { on: 0, counter: 0, buzz: 0 };
  return { on: k1(f, [[366, 0.1], [369, 1.3], [373, 1]]), counter: k1(f, [[367, 0], [369, 1.15], [371, 1]]), buzz: Math.sin(f * 0.41) * 0.5 + Math.sin(f * 1.07 + 0.7) * 0.5 };
};
/** THE RENOVATION PLAN (body; shot 3): the skeleton OUTLINE (the bone buddy's silhouette in T-shirt + shorts: head, shirt, two sleeves, shorts,
 *  two legs, two shoes = PLAN_BLOCKS.length blocks; NO pelvis, NO ribs, NO knobbed bones) fills block by block from grey to fresh white: block
 *  i fills over the 3 frames after PLAN_BLOCKS[i]; COMPLETE + SETTLED ON 433 (before "whole" 429 reads, the last block lands ON 430-433; ON
 *  "skeleton" 436 it is whole + still). planAt = 0..1 (blocks filled / 8, fractional while filling); planBlockAt(t, i) = 0..1 one block. */
export const PLAN_BLOCKS = [409, 412, 415, 418, 421, 424, 427, 430];
export const planBlockAt = (t: number, i: number) => smooth((t * FPS - PLAN_BLOCKS[i]) / 3);
export const planAt = (t: number) => { let s = 0; for (let i = 0; i < PLAN_BLOCKS.length; i++) s += planBlockAt(t, i); return s / PLAN_BLOCKS.length; };
/** the plan's finished GLOW (0..1 434-446, then a soft hold 0.4) */
export const planGlowAt = (t: number) => k1(t * FPS, [[433, 0], [437, 1], [446, 0.4]]);
/** THE YEARS COUNTER (body; shot 3): the number shown (float 0..10): 0 to 450, ROLLS 0 -> 10 over 450-465 (flip digits tumbling, eased), "10
 *  YEARS" SETTLED from 465 (ON "ten" 467 + "years" 474: no motion). body shows floor(v) with the next digit flipping by the fraction. */
export const yearsAt = (t: number) => { const f = t * FPS; return f < 450 ? 0 : f < 465 ? 10 * glide((f - 450) / 15) : 10; };
/** THE CHIEFS (cast; shot 3; chiefSoles: the muncher chief "m" screen-left of the board, the builder chief "b" between the board + the
 *  counter, both facing the lens 3/4): squint (0..1 a cute blink-squint as the floodlight clunks on 368-376), present (0..1 a proud open-palm
 *  "presenting the plan" toward the board at chest height 403-425), look (0 = the lens, 1 = at the board while it fills 425-442; the builder
 *  chief at the counter 452-466), cheer (0..1 both open palms up at shoulder height + a little hop 466-491 on "ten years"), hop (0..1). */
export const chiefAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { squint: 0, present: 0, look: 0, cheer: 0, hop: 0 };
  return { squint: k1(f, [[367, 0], [369, 1], [372, 1], [376, 0]]), present: k1(f, [[403, 0], [408, 1], [420, 1], [425, 0]]),
    look: k1(f, [[425, 0], [429, 1], [438, 1], [442, 0], [452, 0], [456, 1], [464, 1], [467, 0]]), cheer: k1(f, [[466, 0], [470, 1], [486, 1], [491, 0.7]]),
    hop: f > 468 && f < 480 ? Math.sin(((f - 468) / 12) * Math.PI) : 0 };
};
/** THE MEME "THE PROUD PARENT TEAR" (shot 4, 546-576; BEAN; see the header): on (0..1 545-547 .. 574-577), look (1 = BEAN's eyes + a small head
 *  turn to THE BONE BUDDY 529-546 (it shows its "10"), 0 = the lens from 548), heart (0..1 his RIGHT hand FLAT ON HIS HEART (chest), fingers
 *  together, 547-574), wobble (-1..1 a little chin wobble 550-572, two-drawing-free: a smooth sine), tear (0..1 ONE cute sparkly cartoon tear
 *  wells at his eye 552-556), roll (0..1 it rolls down his cheek 556-568 and fades 568-574), nod (-1..1 ONE slow proud nod 562-574), smile (0..1
 *  a wobbly proud closed-mouth smile 548-576). Eyes stay round, open, glossy + cute (a shine highlight; never puffy, never bloodshot). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { on: 0, look: 0, heart: 0, wobble: 0, tear: 0, roll: 0, nod: 0, smile: 0 };
  return { on: k1(f, [[545, 0], [547, 1], [574, 1], [577, 0]]), look: k1(f, [[529, 0], [535, 1], [544, 1], [548, 0]]), heart: k1(f, [[547, 0], [551, 1], [571, 1], [575, 0]]),
    wobble: f > 550 && f < 572 ? Math.sin(((f - 550) / 5.5) * Math.PI * 2) * smooth((f - 550) / 4) * smooth((572 - f) / 4) : 0,
    tear: k1(f, [[552, 0], [556, 1], [568, 1], [574, 0]]), roll: k1(f, [[556, 0], [568, 1]]), nod: f > 562 && f < 574 ? Math.sin(((f - 562) / 12) * Math.PI) : 0,
    smile: k1(f, [[548, 0], [553, 1], [576, 1]]) };
};
/** THE PEAK + FOLLOW + THE LOOP (shot 4; BEAN). thirty (0..1 the PARTY HAT on his head + the big "30" BADGE on his hoodie chest pop on, SETTLED
 *  ON "thirty" 505 (settleAt), held; 0 after the poof), confetti (0..1 a confetti burst 505-522: fx), grin (0..1 a proud "I'm thirty!" grin
 *  at the lens 506-528), sign (0..1.08 the FOLLOW sign pops up in his RIGHT fist 577-583: the board + pole as ONE piece scaling about the grip;
 *  the pole at CHEST height, the board screen-LEFT of his head ABOVE the buddy (FOLLOW_C); 0 from 634), grin2 (0..1 a proud grin 583-634), nod
 *  (-1..1 a little proud nod 592-608), poof (0..1 the sign + the party hat + the "30" badge shrink uniformly into puffs 626-634), look (0..1 back
 *  to his confused look at THE BONE BUDDY 640-652), confused (0..1 back to frame 0's "hm?" face 640-656 -> 1). THE LOOP rule: at 663 every
 *  value equals hookAt at 0 (confused 1, look 1, brow 0, deadpan 0, nod 0; puffAt on 1; buddyAt wave 1) and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { thirty: 0, confetti: 0, grin: 0, sign: 0, grin2: 0, nod: 0, poof: 0, look: 0, confused: 0 };
  if (id !== 4) return Z;
  const poof = k1(f, [[626, 0], [634, 1]]);
  return { thirty: f >= 634 ? 0 : settleAt(f, 505) * (1 - poof), confetti: f >= 505 && f < 522 ? (f - 505) / 17 : 0, grin: k1(f, [[505, 0], [509, 1], [526, 1], [530, 0]]),
    sign: f >= 634 ? 0 : k1(f, [[577, 0], [581, 1.08], [583, 1]]) * (1 - poof), grin2: k1(f, [[581, 0], [586, 1], [626, 1], [634, 0]]),
    nod: f > 592 && f < 608 ? Math.sin(((f - 592) / 16) * Math.PI * 2) * 0.5 : 0, poof, look: k1(f, [[640, 0], [652, 1]]), confused: k1(f, [[640, 0], [656, 1]]) };
};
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
/** the "Upside Down" palette, kept whole as the KIT base (the copied kits read these names) */
const KIT_PAL = {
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
/** "Bones"'s things. BEAN: a LONG-SLEEVED teal hoodie (cuffs at both wrists) over a white tee, navy jeans, white sneakers; the same head
 *  (skin, messy brown hair + a tiny grey tuft (greyTuft), red nose); the PARTY HAT (partyHat / partyHatB stripes, a pompom) + the "30" BADGE
 *  (badge30 rosette, badgeText). THE BONE BUDDY: bone-white head (boneWhite / boneShade), big cute eyes, rosy cheeks, a long-sleeved orange
 *  T-shirt (buddyShirt / buddyShirtDk) with a white star, navy shorts (buddyShorts: only on THE PLAN outline + the poster), white mitten hands;
 *  its "10" BADGE (badge10 rosette). THE PLANTER: warm sandstone (planter / planterDk) with red + yellow flowers. THE PARK: lush golden-hour
 *  grass, a big round tree, a peach-to-lilac sky, hazy far hills + a little far town, the low sun. THE EXHIBIT: cream marble plinths (plinth /
 *  plinthDk), the grey lumpy rock (rock / rockDk), the "DEAD ROCK" plate (plateBg / plateInk, the red marker X: crossRed), the living bone brick
 *  (brickNew / brickNewDk + a warm glow brickGlow). THE BONE SITE: warm cream honeycomb bone bricks (brickNew), OLD bricks dull grey (brickOld /
 *  brickOldDk, a few speckles), the vault (vault / vaultDk: warm cream with honey-coloured pores), the floor (siteFloor: warm sandy boards),
 *  box trestles + planks (plank / plankDk), the pallet (pallet), the work lamps (lampWarm), THE SUN WINDOW (winDay / winDayLow, winNight /
 *  winNightLow, moon, star). THE CREW: munchers purple-blue (muncher / muncherDk) with white chef bibs + hats (bib), silver forks (fork / forkDk);
 *  builders orange (builder / builderDk) with yellow hard hats (hardHat / hardHatDk) + hi-vis vests (vest), trowels (trowel + a wooden handle
 *  trowelGrip); coffee mugs (mug / mugDk, coffee). THE PLAN CORNER: the plan board (planBoard / planGrid blueprint blue, planInk white lines,
 *  planOld grey blocks -> planNew fresh white), THE YEARS COUNTER (counter / counterDk body, digitBg / digit), the X-ray poster (xray /
 *  xrayGlow), THE FLOODLIGHT (flood / floodDk body, floodLens). The FOLLOW sign = the pink pill. */
export const BN_PAL = {
  ...KIT_PAL,
  greyTuft: "#c8c8d0", partyHat: "#ff4a8a", partyHatB: "#ffd23a", pompom: "#ffffff", badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a",
  boneWhite: "#fbf6ea", boneShade: "#d9cfba", buddyShirt: "#ff8a3a", buddyShirtDk: "#d8601a", buddyShorts: "#2a3a6a", buddyEye: "#241726",
  planter: "#e8c89a", planterDk: "#b8905a", flowerRed: "#ff5a5a", flowerYellow: "#ffd23a", leaf: "#3e8a3a",
  plinth: "#f4ede0", plinthDk: "#cfc4b0", rock: "#8a8a96", rockDk: "#5a5a68", crossRed: "#e8242a",
  brickNew: "#fff4dc", brickNewDk: "#e8d4a8", brickGlow: "#ffe6a0", brickOld: "#a8a4a0", brickOldDk: "#7a7672", pore: "#e0b870",
  vault: "#f6e6c4", vaultDk: "#d8bc8a", siteFloor: "#d8a868", siteFloorDk: "#a8783e", plank: "#c88a4a", plankDk: "#8a5a2a", pallet: "#b87a3a", lampWarm: "#ffd88a",
  winDay: "#7ac8ff", winDayLow: "#ffe0a0", winNight: "#1e2a6a", winNightLow: "#4a4a9a", moon: "#fff4c8", winStar: "#fff8e0",
  muncher: "#7a7ae8", muncherDk: "#4a4ab8", bib: "#ffffff", fork: "#d8dce4", forkDk: "#8a90a0",
  builder: "#ff9a3a", builderDk: "#d8641a", hardHat: "#ffd23a", hardHatDk: "#d8a81a", vest: "#c8ff3a", trowel: "#c8ccd4", trowelGrip: "#a8683a",
  mug: "#ffffff", mugDk: "#c8c8d0", coffee: "#7a4a2a",
  planBoard: "#2a5aa8", planGrid: "#3a6ac0", planInk: "#ffffff", planOld: "#8a94a8", planNew: "#ffffff",
  counter: "#3a3a4a", counterDk: "#24242e", digitBg: "#fff8ec", digit: "#241726",
  xray: "#10204a", xrayGlow: "#8ad8ff", flood: "#3a3a4a", floodDk: "#24242e", floodLens: "#fff6d8",
};
/** (kit compat: copied modules that still read UD_PAL / SM_PAL / RE_PAL / BL_PAL / CH_PAL / ST_PAL get BN_PAL; rename to BN_PAL when you
 *  touch them) */
export const UD_PAL = BN_PAL;
export const SM_PAL = BN_PAL;
export const RE_PAL = BN_PAL;
export const BL_PAL = BN_PAL;
export const CH_PAL = BN_PAL;
export const ST_PAL = BN_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word (the shot-1 PUSH 136-150 is a travel that ends under THE DIVE
// WIPE; the shot-4 push-in 522-542 lands before "basically" 544).
// Key-word frames: Your 0 skeleton 8 is 21 YOUNGER 25 than 34 YOU 39 SERIOUSLY 63 | (glide 78-100) BONES 100 AREN'T 112 DEAD 121 ROCK 128 |
// (push 136-150 + THE DIVE WIPE 141-158, HARD CUT 150) TINY 150 CELLS 161 are 171 MUNCHING 176 OLD 188 BONE 196 | (glide 197-215) and 210
// BUILDING 217 NEW 227 BONE 232 | (glide 245-263) ALL 263 DAY 271 EVERY 296 DAY 307 [THE BREATH 317-367] | NOW 367 (HARD CUT, THE PLAN
// CORNER: the floodlight clunks on) the 373 weird 377 part 384 | THEY 403 REPLACE 411 your 423 WHOLE 429 SKELETON 436 | (glide 440-460)
// about 450 every 458 TEN 467 YEARS 474 | SO 492 (HARD CUT, THE PARK) if 497 you're 499 THIRTY 505 | (push-in 522-542) your 529 BONES 534
// are 541 BASICALLY 544 TEN 558 [THE MEME 546-576] | FOLLOW 577 for 588 more 593 weird 599 body 607 FACTS 614 | THE LOOP glide 632-654 ->
// C1hook -> frame 0.
// ---- shots 1 + 4: THE PARK (the watermark corner: plain sky / far hills, no tree canopy, no sun) ----
// C1hook (0-78, 654-663): frame 0 + THE LOOP's landing: BEAN BIG, FULLY in frame (head to sneakers), THE BONE BUDDY chest-up above THE PLANTER
// screen-left (its head at BEAN's shoulder), the "?" puff screen-right; faces + puff below HOOK_CLEAR_Y .34; THE SUN DISC low screen-right
// (cam pass: never behind a face / the puff / the hook letters, never in the watermark corner)
const C1hook = (f: number) => K(f, Pk(-0.235, 0.91, 3.86), Pk(-0.235, 1.11, 0.1), 40);   // qa fix B7: panned left (the wave mitten in frame)
// C1plinth (100-136): THE EXHIBIT whole: both plinths, the rock + "DEAD ROCK" (>= 6 %, crossed out ON 121) + the living bone brick; BEAN + the
// buddy are OUT of frame (screen-left: never half-cropped on this hold)
const C1plinth = (f: number, d = 0) => K(f, Pk(2.32, 0.98, 2.5 - 0.0003 * d), Pk(2.32, 0.8, -0.5), 40);
// C1in (150): THE PUSH's end (under the wipe): close on the bone brick (aim the whole push at BRICK_C so it stays near DIVE_SCR -> centre)
const C1in = (f: number) => K(f, Pk(BRICK_C[0], 1.0, 0.05), Pk(...BRICK_C), 40);
// C4duo (492-522): BEAN + THE BONE BUDDY waist-up / chest-up (BEAN centre-right, the buddy screen-left), the party hat + "30" badge ON 505
// (>= 6 %), THE SUN DISC low beside them
const C4duo = (f: number, d = 0) => K(f, Pk(-0.22, 1.2, 3.1 - 0.0003 * d), Pk(-0.22, 1.05, 0.0), 44);
// C4meme (542-632; the push-in 522-542): tighter: BEAN's face big enough for THE MEME, the buddy's "10" badge (>= 6 %, ON 544), then the FOLLOW
// board screen-left of BEAN's head ABOVE the buddy (whole board in frame, >= 6 %, ON 577+); never a face cropped
const C4meme = (f: number, d = 0) => K(f, Pk(-0.25, 1.3, 2.4 - 0.0002 * d), Pk(-0.25, 1.24, 0.0), 44);   // qa fix B4: tighter
// ---- shot 2: THE BONE SITE (the watermark corner = plain vault: no lamp, window rim or brick edge highlight there) ----
// C2munch (150-197): the two MUNCHERS + THE OLD WALL (the bites at chest height), the builders small beyond (screen-right edge)
const C2munch = (f: number, d = 0) => K(f, Bn(-1.11, 0.85, 3.8 - 0.0003 * d), Bn(-1.11, 1.05, -1.25), 48);   // qa fix B5: closer + lower
// C2build (215-245): the two BUILDERS + THE NEW WALL + the pallet (the lays at chest height)
const C2build = (f: number, d = 0) => K(f, Bn(1.74, 0.85, 3.8 - 0.0003 * d), Bn(0.98, 1.0, -1.3), 48);   // qa fix B5: closer + lower, the sun window whole
// C2site (263-367): the WHOLE site: both walls + all four workers + THE SUN WINDOW (noon ON 263, the day / night swoops 296-314, night by 366)
const C2site = (f: number, d = 0) => K(f, Bn(0.045, 1.2, 4.85 - 0.0003 * d), Bn(0.045, 1.3, -1.25), 73);   // qa fix B5: all four workers + both walls whole
// ---- shot 3: THE PLAN CORNER (looking toward -x at the left side wall; the watermark corner = plain vault / wall) ----
// C3plan (367-440): THE FLOODLIGHT (in frame ON 367: the cause) + THE RENOVATION PLAN board ("RENOVATION PLAN" + the outline filling) + the
// chiefs + THE YEARS COUNTER at the screen-right edge
const C3plan = (f: number, d = 0) => K(f, Bn(0.9, 1.2, 2.0 - 0.0003 * d), Bn(-3.1, 1.2, 2.0), 44);
// C3years (460-492): THE YEARS COUNTER big ("10 YEARS" >= 6 %, ON 467) + the builder chief cheering beside it, the plan's edge
const C3years = (f: number, d = 0) => K(f, Bn(-0.4, 1.25, 0.6 - 0.0002 * d), Bn(-3.1, 0.98, 0.6), 42);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(78), C1plinth(100), C1plinth(136, 36), C1in(150)],
  2: [C2munch(150), C2munch(197, 47), C2build(215), C2build(245, 30), C2site(263), C2site(367, 104)],
  3: [C3plan(367), C3plan(440, 73), C3years(460), C3years(492, 32)],
  4: [C4duo(492), C4duo(522, 30), C4meme(542), C4meme(632, 90), C1hook(654), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). Shot 1's push: rested start, moving end. */
export const RIDE: Record<number, Path[]> = {
  1: [{ k: [C1plinth(136, 36), C1in(150)], rest: [true, false] }],
};
/** camera shakes: [frame, amplitude] (the rock's thunk 121, THE FLOODLIGHT clunk 367, the party pop 505). Never at the loop. */
const KICKS: [number, number][] = [[121, 0.0004], [367, 0.0005], [505, 0.0004]];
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
/** the story camera at (id, f): camBase + the kicks (world.ts applies cam.rotateZ(roll); no roll is planned in this short) */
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
/** (kit compat) no portals in this short */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = [];
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends
// (662 == 0); steps only on the cuts. The site is a small room: a touch more blur on the close crew shots keeps the vault soft.
const DOFK: [number, number][] = [[0, 0.035], [78, 0.035], [100, 0.04], [136, 0.04], [149, 0.045], [150, 0.04], [366, 0.04], [367, 0.035],
  [491, 0.035], [492, 0.04], [522, 0.04], [542, 0.045], [632, 0.045], [654, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
