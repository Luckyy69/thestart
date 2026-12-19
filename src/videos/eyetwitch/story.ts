// "Eyetwitch" (YOUR EYE MOVES BY ITSELF: that little flutter in your eyelid isn't you: a tiny muscle (the orbicularis oculi) fires on its own,
// again and again (eyelid MYOKYMIA); stress, coffee (caffeine) and bad sleep make it worse. THE TWIST: it feels HUGE... but nobody else can see
// it: in a mirror your face barely moves; only you can feel it (Cleveland Clinic, "Eyelid Twitching (Myokymia)"; American Academy of
// Ophthalmology, "Eyelid Twitch")): Bean Stories short, timed to ~/eyetwitch-short/voice/words.json (68 words, the last word "below." ends
// 24.73 s = frame 742; voice.wav 24.95 s; the 0.8 s pause is already in the voice before "Now the weird part" ("worse." ends 342 -> "Now" 392)).
// TOTAL 779 frames (25.967 s) = the voice + a ~1.2 s loop tail (the comment bubble pops away, the barista turns the wall dial back, golden
// light floods back, the camera glides back to the hook framing, BEAN lifts his cup, freezes mid-sip, his lower lid FLUTTERS = frame 0).
// The mix is exactly MIX_SAMPLES = 1246400 samples at 48 kHz.
//
// THE NEW FORMAT TEST (the channel's last shorts all looked the same): a NEW place (a cosy STREET CAFE at golden hour: one BIG window onto a
// painted street with THE LOW SUN DISC, round globe lamps, a round cafe table), a PUNCHIER first 3 s (motion from frame 0: the twitch is
// visible ON FRAME 0, the push-in on the eye lands by 78), and a NEW ENDING: NO FOLLOW SIGN. The ending is a big TikTok-like COMMENT BUBBLE
// "DID YOURS?" + a drawn cute eye icon (672) and a bouncing round chevron "TELL ME" (720) while BEAN looks into the lens and his eye flutters one
// last time. Maximum relatability: the viewer must think "that happens to ME".
//
// ===================== THE CHANNEL STANDARD ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Eyetwitch.tsx): "YOUR EYE / MOVES / BY ITSELF" ("BY ITSELF" yellow). FULLY VISIBLE
//   ON FRAME 0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> ~HOOK_BOTTOM), out by HOOK_OUT 75; BY ITSELF
//   punches ON "by" 29 (HOOK_PULSE). In C1hook every face, the cup and THE SUN DISC sit BELOW HOOK_CLEAR_Y. Captions OFF 0-60 (CAP_OFF).
// 2 SHORT: 26 s, 5 shots, 4 HARD cuts (177 "A tiny muscle", 380 the pause before "Now" (the barista reaches for the dial), 473 "nobody",
//   615 "Only"), every gag on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Your eye just moved by itself."), the mechanism ("That little flutter in your eyelid? You're not doing it.
//   A tiny muscle is firing on its own, again and again."), the triggers ("Stress, coffee and bad sleep make it worse."), ONE twist ("Now the
//   weird part. It feels huge... but nobody else can see it. Check a mirror. Your face barely moves. Only you can feel it."), the question
//   ("Did yours ever do this? Tell me below.").
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("moved by itself" 21-34, "flutter" 80, "not doing it" 138-151, "tiny
//   muscle" 181-190, "again and again" 237-249, "stress, coffee, bad sleep" 278-312, "Now" 392, "feels huge" 434-443, "nobody else can see it"
//   473-497, "check a mirror" 522-533, "barely moves" 573-583, "only you" 615-634, "did yours" 666-689, "tell me below" 720-730). Glides >= 18
//   frames (the push-ins 16), eased, never a whip, never through a prop / character. THE LOOP: 779 flows into 0 (the camera glides back to
//   C1hook, no cut).
// 3 LIGHT golden hour through the cafe's BIG WINDOW: "golden" (a LOW warm SUN DISC in the window's painted street view behind BEAN, long warm
//   light + shadows across the floor toward the lens, cool blue shade, haze + motes) -> "Now the weird part" 392 (C3cafe STILL, THE CAUSE IN
//   FRAME): the round BARISTA blob turns the big round WALL DIAL (a sun -> moon icon pointer) with an OPEN PALM (dialAt: reach 382-388, turn
//   386-392, CLICK ON 392) -> the round GLOBE LAMPS glow on warm (lampsAt 392-397) and the window light drops to a BLUE DUSK (look "golden" ->
//   "dusk" 394-414; BRIGHT, never dark: warm lamp pools + blue window) -> dusk through the twist, THE MEME and the question -> THE LOOP: the
//   barista turns the dial back (736-746, click 746), the lamps go off (744-749), gold floods back ("dusk" -> "golden" 746-766) = frame 0.
// 4 FACES one feeling per line (BEAN's frozen mid-sip "wait... what?" // the eye close-up: the FLUTTER // the hard SQUINT that doesn't stop it //
//   curious at the LID MUSCLE in the inside bubble // suspicious of his own coffee // the alarm: FEELS HUGE // THE STARE-DOWN: awkward under
//   PAL's magnifier, the mirror, frantic "IT'S RIGHT THERE!" // the quiet sigh: only you // the warm knowing look into the lens: did yours?).
//   THE MEME ONLY at the peak (473-615): "THE STARE-DOWN" (stareAt / magnifierAt / splitAt / mirrorAt / shrugAt): PAL leans across the table,
//   face close to BEAN's (never touching), and stares INTENSELY at his eye through a big round MAGNIFYING GLASS (short fat handle, at face
//   height beside PAL's own face: his eye goes huge + cute behind the lens); THE SPLIT "WHAT YOU FEEL" (BEAN's POV: the eyelid flapping like a
//   flag in a storm, huge motion ticks) / "WHAT THEY SEE" (PAL's POV: a perfectly still, calm BEAN) takes over the frame ON "see" 492; "Check a
//   mirror" 522-533: BEAN lifts a round HAND MIRROR beside his face (a perfectly still eye in it); "barely moves" 573-583; PAL slowly leans back
//   with a deadpan "nothing" shrug (short bent arms, open four-lobe palms at shoulder height) while BEAN does a frantic "IT'S RIGHT THERE!" with
//   open palms at shoulder height (596-615). NEW vs every earlier short (checked src/videos/*: the nothing joke, the nose domino, the stare-down
//   of "stare" is a staring contest, never a magnifier inspection + a split-screen POV + a mirror check).
// Every character GENERIC: BEAN (messy brown hair, his normal RED cartoon nose, CUTE DOT EYES; a cosy mustard LONG-SLEEVED knit sweater with
// cream cuffs, navy trousers: never bare long tan arm curves); PAL (curly ginger hair, a teal long-sleeved shirt, olive trousers: the laugh
// PAL); THE BARISTA (a ROUND WIDE friendly blob (scale BARISTA_SC) in a cream apron over a brick-red top, a little round cap, DOT EYES,
// bump-free MITTENS); THE LID MUSCLE (a cute round ORANGE spring-bun: a coil-bun body, big cute eyes, short stubby arms + feet; round + wide,
// never a long tube or a tall capsule). Never tall capsules. No FOLLOW sign in this short.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up, no bumps on fists; blends included; every arm turn through edge-on uses safeTurn / shortest-path blends).
// OPEN palms / fists / MITTENS only. Arms SHORT, BENT, SLEEVED (no long tan arm curves, no long upright arm tubes with knob tips, also NOT in
// the startle / alarm / frantic poses); hello / shrug / frantic = short bent sleeved arms with OPEN palm mittens at SHOULDER height; arms never
// cross faces; no single protruding digit at any frame. Hands NEVER in front of the lower belly, hips or crotch (anyone); every transition at
// CHEST height or above. NOTHING stick-, knob- or tube-shaped at belly / hip height (the table stands on a FAT round drum pedestal; the chairs
// are fat round drums with a round back pad; no tape, tubes, poles, sticks). Held items at chest height or above only (BEAN's cup in BOTH
// hands, the mirror, the magnifier). No character directly behind another's hips. No tube / worm fx: steam = soft ROUND puffs, never wavy tubes;
// no hoses, pipes, cables, cords, straws (the globe lamps sit flush under fat brass caps: no cord; no coffee machine with a wand). No tongue.
// No nose-picking: never a hand or a finger at a nose or an EYE (the twitch is never touched). No tall pink capsule silhouettes. No smoking, no
// alcohol (coffee only). No brands, no logos, no text on cups / signs / the dial (icons only). Eyes are always cute cartoon eyes (never
// bloodshot, never creepy). NO OPEN MOUTH showing its inside. THE TWITCH = a small curved LOWER-LID band under BEAN's LEFT eye (screen-right,
// TWITCH_SD) that jiggles fast (flutterAt.jig), with tiny round motion TICKS + a little WOBBLE RING in the close-ups; the eye stays a cute dot.
// Faces are never cropped. Labels >= 6 % of the frame height and READABLE ON their key word ("FLUTTER" 80, "NOT YOU" 138, "LID MUSCLE" 190,
// "STRESS" 278, "COFFEE" 292, "BAD SLEEP" 312, "FEELS HUGE" 443, THE SPLIT 492, "DID YOURS?" 672, "TELL ME" 720): SETTLED (no scaling, no motion
// blur) on the key-word frame. No partial words on holds. Slates / labels appear only after the camera LANDS, never over a face (THE SPLIT is a
// full-frame takeover: its own portraits ARE the faces). Watermark + captions + hook text on (Eyetwitch.tsx). The watermark corner (top-left)
// stays clear on every frame. No hard light-shaft lines (soft feathered pools only). No floating box sets (THE CAFE is a closed room: walls,
// ceiling, floor). A VISIBLE light source: THE SUN DISC in the big window (frame 0, C3cafe, THE LOOP) + THE GLOBE LAMPS after 392. No signs on
// poles. No full-black frames.
// World units metres. ONE PLACE:
//   CAFE (0,0,0)  THE CAFE (every shot): a cosy street cafe looking toward -z: the back wall with ONE BIG WINDOW (a painted golden street:
//                 houses + awnings across the road, THE LOW SUN DISC) behind THE TABLE, a small ROUND window above THE COUNTER (back-right),
//                 THE WALL DIAL between them, three round GLOBE LAMPS flush under the ceiling; THE ROUND TABLE in the middle with BEAN (screen-
//                 left) and PAL (screen-right) on round drum chairs facing the lens; THE BARISTA standing at the dial beside THE COUNTER.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 779;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1246400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const CAFE: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Eyetwitch.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM. Every face, the cup + the sun disc sit below
 *  HOOK_CLEAR_Y while it shows (C1hook). BY ITSELF punches on "by" 29 (HOOK_PULSE). */
export const HOOK_LINES = ["YOUR EYE", "MOVES", "*BY ITSELF*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [27]; // (QA B13) the bounce peaks (1.18) ON "by" 29
/** the pauses (frames, [a, b)): THE BREATH "worse." -> "Now" (the cut 380 lands in it: the barista reaches for the dial); PAUSE1 "itself." ->
 *  "That" (the push-in 62-78), PAUSE2 "eyelid?" -> "You're" (the FLUTTER holds), PAUSE3 "it." -> "A" (the cut 177), PAUSE4 "again." -> "Stress"
 *  (the muscle races), PAUSE5 "part." -> "It" (the push-in 414-430), PAUSE6 "huge..." -> "but" (the cut 473), PAUSE7 "it." -> "Check" (the split
 *  leaves, the mirror rises), PAUSE8 "moves." -> "Only" (THE SHRUG vs THE FRANTIC; the cut 615), PAUSE9 "it." -> "Did" (the glide to C5ask),
 *  PAUSE10 "this?" -> "Tell". CAP_OFF = captions hidden 0-60 (the hook text says it). */
export const PAUSE: [number, number] = [342, 392];
export const PAUSE1: [number, number] = [50, 67];
export const PAUSE2: [number, number] = [112, 131];
export const PAUSE3: [number, number] = [158, 177];
export const PAUSE4: [number, number] = [264, 278];
export const PAUSE5: [number, number] = [420, 428];
export const PAUSE6: [number, number] = [459, 467];
export const PAUSE7: [number, number] = [503, 522];
export const PAUSE8: [number, number] = [598, 615];
export const PAUSE9: [number, number] = [647, 666];
export const PAUSE10: [number, number] = [701, 720];
export const CAP_OFF: [number, number] = [0, 60];
/** THE LOOP grid: 779 frames = 1246400 samples = 38 beats x 32800 samples EXACTLY. LOOP_N = 19 whole idle cycles per loop (CYC_P = 41 frames
 *  EXACTLY: breathing, the lamp hum, motes); BEAT_P = CYC_P / 2 = 20.5 frames = 87.80 BPM (the lo-fi cafe groove), 38 beats per loop (frame
 *  0 = a downbeat; beat b at sample b x 32800). Every periodic idle in a looping shot (1, 5) is written as cyc(f, k) (k whole, or a whole
 *  fraction of LOOP_N: 1 / 19) or is still at 0 and 779. Never use f % CYC_P. THE FLUTTER's jiggle = cycSin(f, FLUTTER_MULT) (190 jiggles
 *  per loop = one every 4.1 frames: loop-safe). */
export const LOOP_N = 19;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);
export const FLUTTER_MULT = 10;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK + THE EYE (C1hook STILL 0-62 -> push-in 62-78 -> C1eye STILL 78-177; "golden"; HARD CUT 177) ----
  your: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: a tight, sharp close-up of BEAN at the golden-hour cafe table, THE LOW
  eye: 9,         //   SUN DISC in the big window behind him (long shadows, haze); his cup RAISED just under his chin in both hands (sipAt.lift 1)
  just: 15,       //   - he FROZE mid-sip with a hilarious "wait... what?" look (beanMoodAt.what: one brow way up, eyes darting sideways, a tiny
  moved: 21,      //   flat mouth above the rim) - because his LOWER LID is ALREADY FLUTTERING WILDLY on frame 0 (flutterAt k 1, ticks + ring);
  by: 29,         //   BY ITSELF punches 29; the cup's steam puffs rise (round puffs)
  itself: 34,
  // the push-in 62-78 onto his face: the eye big (C1eye)
  that: 67,       // "THAT LITTLE FLUTTER IN YOUR EYELID?": the lower-lid band jiggles fast under his left eye (screen-right); "FLUTTER" label
  little: 74,     //   (ov_labels FLUTTER_SCR: SETTLED from 79, ON 80, held to 118, out 118-124); the cup lowered to chest 44-60 (sipAt)
  flutter: 80,
  eyelid: 98,
  youre: 131,     // "YOU'RE NOT DOING IT.": BEAN SQUINTS HARD to stop it (squintAt 131-152: both eyes scrunched into happy-arcs, brows down,
  not: 138,       //   cheeks up) - the lid band KEEPS jiggling (flutterAt k 0.85); "NOT YOU" label (NOTYOU_SCR: SETTLED from 137, ON "not" 138,
  doing: 143,     //   held to 170, out 170-176); he pops his eyes open again 152-160, defeated
  it: 151,
  // ---- shot 2 THE INSIDE BUBBLE (HARD CUT 177; C2inside STILL 177-380; "golden") ----
  cut1: 177,
  a: 177,         // "A TINY MUSCLE IS FIRING ON ITS OWN, AGAIN AND AGAIN.": BEAN at the table (medium), a round INSIDE BUBBLE pops open beside his
  tiny: 181,      //   head (muscleAt.open 177-183; an inner cut-away view of the eyelid) with THE LID MUSCLE inside (a cute round orange spring-bun)
  muscle: 190,    //   doing JUMPING JACKS all by itself (muscleAt.rate 1.4 Hz -> faster); "LID MUSCLE" label (LIDMUSCLE_SCR: SETTLED from 189, ON
  firing: 204,    //   "muscle" 190, held to 270, out 270-276); BEAN eyes the bubble, curious (beanMoodAt.curious); each muscle bounce = one flutter
  own: 223,       //   of the real lid band; "again and again" 237-249: the muscle doubles its pace (3 Hz), little sweat drops
  again: 237,
  and: 246,
  again2: 249,
  stress: 278,    // "STRESS, COFFEE AND BAD SLEEP MAKE IT WORSE.": THREE ROUND BADGES SLAM IN (ov_badges BADGE_SCR, badgesAt: settled ON their
  coffee: 292,    //   words): STRESS 278 (a round storm cloud with a tiny clock), COFFEE 292 (a round cup with steam PUFFS), BAD SLEEP 312 (a round
  bad: 305,       //   moon with "zzz"); each slam kicks the muscle faster (4.4 / 5.2 / 6.5 Hz) + a flinch; "coffee": BEAN freezes mid-sip (sip
  sleep: 312,     //   246-262 just before) and SLOWLY LOWERS THE CUP from his lips to chest height, eyeing it suspiciously (sipAt.sus 292-372)
  worse: 329,     //   "worse" 329: the muscle a blur of jumping jacks (6.5 Hz), the lid band at full flutter; THE BREATH 342-392
  // ---- shot 3 THE TURN + FEELS HUGE (HARD CUT 380; C3cafe STILL 380-414 -> push-in 414-430 -> C3huge STILL 430-473; "golden" -> "dusk" 394-414) ----
  cut2: 380,      // the wide cafe: BEAN + PAL at the round table, THE BARISTA at THE WALL DIAL, THE GLOBE LAMPS, the big window with THE SUN DISC
  now: 392,       // "NOW THE WEIRD PART.": THE BARISTA turns THE DIAL with an open palm (dialAt reach 382-388, turn 386-392, CLICK ON "Now" 392)
  the: 398,       //   -> THE GLOBE LAMPS glow on warm (lampsAt 392-397) -> the window drops to a BLUE DUSK ("golden" -> "dusk" 394-414); BEAN + PAL
  weird: 402,     //   glance up at the lamps (beanMoodAt.lookUp 396-414)
  part: 409,
  it3: 428,       // "IT FEELS HUGE...": BEAN's close-up; the twitch EXAGGERATES (hugeAt 428-470: the lid band flaps big, huge motion ticks + the
  feels: 434,     //   wobble ring, a little camera kick 437), BEAN's eyes ALARMED wide (beanMoodAt.huge); "FEELS HUGE" label (FEELS_SCR: SETTLED
  huge: 443,      //   from 442, ON "huge" 443, held to 466, out 466-472)
  // ---- shot 4 THE STARE-DOWN (HARD CUT 473; C4stare STILL 473-546 -> push-in 546-562 -> C4mirror STILL 562-615; "dusk") ----
  cut3: 473,
  but: 467,
  nobody: 473,    // "BUT NOBODY ELSE CAN SEE IT.": THE MEME: PAL leans across the table (stareAt.lean 473-484), a big round MAGNIFIER pops into his
  else: 481,      //   hand (magnifierAt.held 474-480) at face height beside his own face, his eye HUGE + cute behind the glass, staring INTENSELY at
  can: 487,       //   BEAN's eye (the glint 486); BEAN freezes awkwardly (beanMoodAt.awkward), his lid flutters only a TINY bit now (flutterAt k
  see: 492,       //   0.22); THE SPLIT takes over the frame (ov_split, splitAt: in 486-491, SETTLED ON "see" 492, held to 516, out 516-522): top
  it4: 497,       //   "WHAT YOU FEEL" (BEAN's face, the eyelid flapping like a flag in a storm, huge ticks), bottom "WHAT THEY SEE" (BEAN calm, still)
  check: 522,     // "CHECK A MIRROR.": a round HAND MIRROR (short fat handle) pops into BEAN's RIGHT hand (mirrorAt.held 512-518), raised beside his
  a2: 530,        //   face at face height (raise SETTLED by 524, the "ting" glint 524): the reflection = his eye PERFECTLY STILL
  mirror: 533,
  your3: 558,     // "YOUR FACE BARELY MOVES.": the push-in (546-562) onto BEAN + the mirror (+ PAL's magnifier eye at the edge): the mirror's eye
  face: 565,      //   dead still while BEAN's lid band barely trembles; BEAN stares at the mirror, baffled
  barely: 573,
  moves: 583,
  // THE PUNCHLINE 584-615: the mirror + the magnifier shrink away with a small sparkle (584-592); PAL slowly LEANS BACK (584-598) with a deadpan
  //   "nothing" SHRUG (shrugAt pal 594-606: open palms at shoulder height, half-lidded eyes, a flat mouth); BEAN goes FRANTIC "IT'S RIGHT
  //   THERE!" (shrugAt bean 596-604 -> held: open palms at shoulder height bobbing fast, wide eyes, the lid band fluttering); the deadpan
  //   record-stop 600 (audio)
  // ---- shot 5 ONLY YOU + THE QUESTION (HARD CUT 615; C5quiet STILL 615-648 -> glide 648-666 -> C5ask STILL 666-748 -> THE LOOP glide 748-770
  //      -> C1hook STILL 770-779; "dusk" -> "golden" 746-766) ----
  cut4: 615,
  only: 615,      // "ONLY YOU CAN FEEL IT.": a QUIET close-up: BEAN, cup back in both hands at chest, the lid band softly fluttering (k 0.3); he
  you: 623,       //   SIGHS and accepts it (sighAt 636-662: eyes closed, shoulders drop, a small content smile)
  feel: 634,
  it5: 642,
  did: 666,       // "DID YOURS EVER DO THIS?": BEAN turns to the LENS (lookCamAt 652-664), a warm knowing look, one brow up; THE COMMENT BUBBLE
  yours: 672,     //   (ov_bubble BUBBLE_SCR, bubbleAt: pops in 666-671, SETTLED ON "yours" 672, held to 738, out 738-744): a big TikTok-like
  ever: 679,      //   speech bubble "DID YOURS?" + a drawn cute EYE icon (NOT an emoji font)
  do: 685,
  this: 689,
  tell: 720,      // "TELL ME BELOW.": the round CHEVRON "TELL ME" (TELL_SCR, arrowAt: SETTLED ON "Tell" 720, bouncing down from 722, held to 738,
  me: 726,        //   out 738-744); his eye flutters ONE LAST TIME (flutterAt burst 726-742, ticks), he smiles
  below: 730,
  loop: 736,      // THE LOOP: the barista turns the dial back (dialAt 732-752, click 746), the lamps go off 744-749, gold floods back ("dusk" ->
                  //   "golden" 746-766); the camera glides 748-770 back to C1hook; BEAN lifts his cup (sipAt 750-768), freezes mid-sip, "wait...
                  //   what?" SNAPS on 768-774, the flutter goes wild again 764-772 = frame 0
  end: 779,
} as const;

export type Look = "golden" | "dusk";
export type Place = "cafe";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 177, look: "golden", place: "cafe", light: "golden" },   // THE HOOK + THE EYE close-up (FLUTTER, NOT YOU)
  { id: 2, a: 177, b: 380, look: "golden", place: "cafe", light: "golden" }, // THE INSIDE BUBBLE: THE LID MUSCLE + THE TRIGGER BADGES
  { id: 3, a: 380, b: 473, look: "golden", place: "cafe", light: "golden" }, // THE TURN (the dial: dusk 394-414) + FEELS HUGE
  { id: 4, a: 473, b: 615, look: "dusk", place: "cafe", light: "golden" },   // THE STARE-DOWN (the meme): magnifier, THE SPLIT, the mirror, shrugs
  { id: 5, a: 615, b: 779, look: "dusk", place: "cafe", light: "golden" },   // ONLY YOU + DID YOURS? + TELL ME + THE LOOP (golden 746-766)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "dusk", 394, 414, "cafe"],      // "Now the weird part": the barista's dial -> the globe lamps on, the window drops to blue dusk
  ["dusk", "golden", 746, 766, "cafe"],      // THE LOOP: the dial turned back, the lamps off: warm gold floods back = frame 0
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 5 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1, 5: 1 };
export const CUTS = [177, 380, 473, 615];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Eyetwitch.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 32 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 46 per loop: loop-safe) + the
 *  beat index 0..45 */
export const beatPh = (f: number) => cyc(f, 2);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 2) / TOTAL);
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1.
 *   */
export const popScale = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a SLAM that is SETTLED before its key word (no scaling / motion ON the key-word frame): it lands FROM 1.35 at f0 - 7 to 0.96 at f0 - 5,
 *  a tiny squash, and holds exactly 1 from f0 - 1 (0 before f0 - 7) */
export const slamAt = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 (the WHOLE thing scales uniformly about its grip) */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
/** (QA B4) an overlay EXIT: 1 at f0 -> a tiny 1.08 swell -> 0.5 at f1, then 0 (the overlays fade with ovOp: never a lingering speck) */
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : keys(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]])[0]);
/** (QA B4) an overlay's opacity from its scale k: fully opaque from 0.95, gone at 0.5 (the exit fades out while it shrinks only to half) */
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label / card: settled exactly 1 from `key` - 1 (settleAt), held to `hold`, shrinking away over `out` frames; 0 outside */
const labelAt = (f: number, key: number, hold: number, out = 5) => (f < key - 6 || f >= hold + out ? 0 : f < hold ? settleAt(f, key) : exitK(f, hold, hold + out));
/** (QA A1) a label that may only START popping at f0 (after a camera move lands): SETTLED exactly 1 from key - 1, out like labelAt */
const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? keys(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]])[0] : exitK(f, hold, hold + out));


// ---------------- the BODY CONTRACT (the shared limb / hand kits read these; ONE design, fixed lengths) ----------------
/** BEAN's (and PAL's) proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (the seated mitten arms of cast_et_bean:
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

// ---------------- contract points (local to CAFE) ----------------
export const GROUND_Y = 0, WALL_T = 0.12;
/** THE CAFE (local to CAFE; every shot). Looking toward -z (the back wall; the lens at +z). A closed room: the floor (GROUND_Y) x
 *  CF_X0..CF_X1, the back wall at CF_BACK_Z, a front closure at CF_FRONT_Z behind every camera, the ceiling CF_CEIL.
 *  THE BIG WINDOW (WIN_C = centre (x, y) on the back wall, WIN_W x WIN_H, rounded top corners): a painted GOLDEN STREET (houses + striped
 *  awnings across the road, a soft sky) with THE SUN DISC low at CAFE_SUN_UV (u, v 0..1 across the window, v up) = behind BEAN's left shoulder
 *  in C1hook; dusk: the view turns blue (a few lit windows across the street), the disc sinks + dims but stays visible. THE ROUND WINDOW
 *  (WIN2_C, WIN2_R) above THE COUNTER.
 *  THE GLOBE LAMPS (LAMPS, radius LAMP_R): round frosted globes FLUSH under fat brass ceiling caps (no cord, no rod): cream off -> warm glow on
 *  (lampsAt).
 *  THE ROUND TABLE (TABLE_C, top TABLE_Y, radius TABLE_R) on a FAT round drum pedestal (TABLE_PED_R) + a round foot disc; BEAN's chair at
 *  BEAN_SEAT (screen-left), PAL's at PAL_SEAT (screen-right): fat round drum chairs (seat top SEAT_Y, radius STOOL_R) with a round back pad,
 *  both facing the lens. PAL's own cup + saucer on the table (CUP_PAL); BEAN's cup on the table only while he holds the mirror (shot 4,
 *  CUP_BEAN_T).
 *  THE COUNTER (COUNTER_C = its front-left corner on the floor, COUNTER_W x COUNTER_H x COUNTER_D: a rounded wooden counter, a glass cake dome,
 *  a stack of cups, a round jar of cookies; NO coffee machine / wand / pipes) back-right. THE WALL DIAL (DIAL_C = its face centre on the back
 *  wall, DIAL_R): a big round brass dial with a fat round knob-pointer, a SUN icon (left) and a MOON icon (right) on its face (icons, no text):
 *  the pointer turns sun -> moon (dialAt.turn). THE BARISTA stands at BARISTA_PT (beside the counter's left end, at the dial).
 *  THE INSIDE BUBBLE (shot 2; fx): a round 3D bubble card at INSIDE_C (radius INSIDE_R) beside BEAN's head (screen-left, above his shoulder)
 *  with a little tail of 2 round dots toward his eye. */
export const CF_X0 = -3.6, CF_X1 = 3.6, CF_BACK_Z = -2.6, CF_FRONT_Z = 6.0, CF_CEIL = 2.95;
export const WIN_C: [number, number] = [-0.55, 1.62], WIN_W = 2.4, WIN_H = 1.8;
/** THE SUN DISC's spot in THE BIG WINDOW's painted view (u, v 0..1 across the window, v up) */
export const CAFE_SUN_UV: [number, number] = [0.32, 0.55];
export const WIN2_C: [number, number] = [2.55, 1.9], WIN2_R = 0.42;
export const LAMPS: V3[] = [[0.4, 2.72, 0.15], [1.0, 2.72, -1.0], [1.55, 2.72, -0.45]];
export const LAMP_R = 0.17;
export const TABLE_C: V3 = [0, GROUND_Y, 0.32], TABLE_Y = 0.74, TABLE_R = 0.45, TABLE_PED_R = 0.16;
export const SEAT_Y = 0.45, STOOL_R = 0.22;
export const BEAN_SEAT: V3 = [-0.44, SEAT_Y, 0], PAL_SEAT: V3 = [0.44, SEAT_Y, 0];
export const CUP_PAL: V3 = [0.2, TABLE_Y, 0.46], CUP_BEAN_T: V3 = [-0.2, TABLE_Y, 0.46];
/** BEAN's cup (held: cast; on the table: props): a round cream cup + saucer, CUP_R x CUP_H, no text, no straw */
export const CUP_R = 0.055, CUP_H = 0.08;
// (QA A6) the counter starts right of THE BARISTA (his face is never behind it or the cake dome)
export const COUNTER_C: V3 = [2.05, GROUND_Y, -2.15], COUNTER_W = 1.45, COUNTER_H = 0.95, COUNTER_D = 0.55;
export const DIAL_C: V3 = [0.98, 1.3, CF_BACK_Z + WALL_T + 0.02], DIAL_R = 0.28; // (QA B6) 1.4x: readable at phone size
export const BARISTA_PT: V3 = [1.3, GROUND_Y, -1.95]; // (QA A6 / B6) nearer the table + the dial, left of THE COUNTER
/** THE BARISTA's card scale (the round blob drawn at 0.82 m tall x BARISTA_SC: eyes at ~0.585 x BARISTA_SC above the soles) */
export const BARISTA_SC = 1.65;
export const INSIDE_C: V3 = [-0.94, 1.44, 0.1], INSIDE_R = 0.25;
/** a seated character's head centre above its seat point (the seated kit: hip 0.56 + head 0.74) */
export const SIT_HEAD_DY = 0.85;
/** THE TWITCHING EYE: BEAN's LEFT eye (= screen-right, head-local side +1); its LOWER lid carries the flutter band */
export const TWITCH_SD = 1;
/** THE KEY LIGHTS (WORLD bearings, deg; 270 = from -z = through the big window): the golden window sun (CF_SUN_*: low, long warm light across
 *  the floor toward the lens) and THE DUSK key (CF_DUSK_*: high + warm from the globe lamps, a cool blue window fill). */
export const CF_SUN_BEARING = 262, CF_SUN_EL = 12;
export const CF_DUSK_BEARING = 255, CF_DUSK_EL = 58;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "FLUTTER" (below his chin
 *  in C1eye), "NOT YOU" (above his head), "LID MUSCLE" (top, above the inside bubble), THE BADGES (BADGE_SCR: three rows stacked, each a round
 *  icon badge + its word: [x, y, cap]), "FEELS HUGE", THE SPLIT (SPLIT_PANELS: [x0, y0, x1, y1] per panel (top = WHAT YOU FEEL, bottom = WHAT
 *  THEY SEE) + their heading caps SPLIT_CAP), THE COMMENT BUBBLE (BUBBLE_SCR: centre + text cap), "TELL ME" + the chevron (TELL_SCR). All clear
 *  of faces, the hook band 0-75 (.125-.36) and the watermark corner (cam pass). */
export const FLUTTER_SCR: [number, number, number] = [0.5, 0.2, 0.07]; // (QA A1) above his hair (C1eye leaves the top band free): never on the mouth
export const NOTYOU_SCR: [number, number, number] = [0.5, 0.2, 0.075];
export const LIDMUSCLE_SCR: [number, number, number] = [0.5, 0.2, 0.065];
export const BADGE_SCR: [number, number, number][] = [[0.5, 0.155, 0.062], [0.5, 0.25, 0.062], [0.5, 0.345, 0.062]];
export const FEELS_SCR: [number, number, number] = [0.5, 0.2, 0.075];
export const SPLIT_PANELS: [number, number, number, number][] = [[0.025, 0.14, 0.975, 0.555], [0.025, 0.57, 0.975, 0.985]]; // (QA B11) the whole frame
export const SPLIT_CAP = 0.062;
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.23, 0.075];
export const TELL_SCR: [number, number, number] = [0.5, 0.68, 0.065];

// ---------------- anchors (world) ----------------
const Cf = (x: number, y: number, z: number): V3 => at(CAFE, x, y, z);
export type Sitter = "bean" | "pal";
export type Who = Sitter | "barista";
/** a sitter's seat point (world: the hip line's x on the chair top, its card plane z): every shot the same (one table) */
export const seatAt = (who: Sitter, _id: number): V3 => { const p = who === "bean" ? BEAN_SEAT : PAL_SEAT; return Cf(p[0], p[1], p[2]); };
/** a sitter's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const headRestPt = (who: Sitter, id: number): V3 => { const s = seatAt(who, id); return [s[0], s[1] + SIT_HEAD_DY, s[2] + 0.04]; };
/** BEAN's head centre at rest (world) */
export const beanHeadPt = (): V3 => headRestPt("bean", 1);
/** THE BARISTA's soles (world): always at the dial */
/** (cam pass) in THE STARE-DOWN (shot 4) THE BARISTA is busy further down THE COUNTER (out of the wide two-shot, never behind PAL's shoulder) */
export const BARISTA_AWAY: V3 = [2.75, GROUND_Y, -1.95];
export const baristaPt = (id: number, _t: number): V3 => Cf(...(id === 4 ? BARISTA_AWAY : BARISTA_PT));
/** THE BARISTA's head (eye-line) centre at rest (world; cast baristaHeadAt is the drawn one) */
export const baristaHeadRest = (id: number, t: number): V3 => { const p = baristaPt(id, t); return [p[0], p[1] + 0.585 * BARISTA_SC, p[2]]; };
export const dialPt = (): V3 => Cf(...DIAL_C);
export const lampPt = (i: number): V3 => Cf(...LAMPS[i]);
export const tablePt = (): V3 => Cf(TABLE_C[0], TABLE_Y, TABLE_C[2]);
export const insidePt = (): V3 => Cf(...INSIDE_C);
/** the window's sun disc (world, on the back wall) */
export const sunDiscPt = (): V3 => Cf(WIN_C[0] - WIN_W / 2 + CAFE_SUN_UV[0] * WIN_W, WIN_C[1] - WIN_H / 2 + CAFE_SUN_UV[1] * WIN_H, CF_BACK_Z + WALL_T / 2);
/** who is IN a shot (drawn; the faces-guard of the overlays): everyone, every shot (one room) */
export const inShot = (_id: number): Who[] => ["bean", "pal", "barista"];

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in the squint / the alarm / the sigh (cast skips them there), never near 0 / 779) */
export const BLINKS = [104, 122, 214, 268, 352, 372, 510, 548, 608, 700, 714];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (offset from BEAN's; NONE during THE STARE 476-584: the intense unblinking stare is the gag) */
export const PAL_BLINKS = [120, 230, 300, 362, 384, 455, 610, 696, 735];
export const palBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of PAL_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };
/** THE BARISTA's blinks */
export const BARISTA_BLINKS = [60, 250, 366, 420, 520, 680, 760];
export const baristaBlinkAt = (t: number) => { const f = t * FPS; let b = 0; for (const p of BARISTA_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };

/** THE TWITCH amount (0..1: how strongly BEAN's LOWER-LID band under his left eye (TWITCH_SD) visibly flutters): wild 1 on frame 0 (the hook)
 *  -> 0.9 in the eye close-up (FLUTTER 80) -> 0.85 through THE SQUINT (it keeps going) -> 0.45 in the inside-bubble shot, rising with the
 *  badges to 1 on "worse" 329 -> 0.5 at the turn -> 1 under FEELS HUGE (hugeAt amplifies the flap) -> 0.22 in THE STARE-DOWN ("nobody else
 *  can see it": barely visible) -> 0.3 quiet in shot 5 -> ONE LAST BURST 726-742 -> wild again 764-772 = frame 0. */
export const twitchAt = (t: number): number => {
  const f = t * FPS;
  if (f < 177) return k1(f, [[0, 1], [78, 1], [96, 0.9], [131, 0.9], [136, 0.85], [158, 0.85], [170, 0.7]]);
  if (f < 380) return k1(f, [[177, 0.45], [236, 0.45], [249, 0.6], [278, 0.7], [292, 0.8], [312, 0.9], [329, 1]]);
  if (f < 473) return k1(f, [[380, 0.5], [426, 0.5], [432, 1], [466, 1], [472, 0.6]]);
  if (f < 615) return k1(f, [[473, 0.22], [594, 0.22], [600, 0.6]]);
  return k1(f, [[615, 0.3], [722, 0.3], [728, 0.95], [740, 0.95], [748, 0.3], [762, 0.3], [770, 1]]);
};
/** THE FLUTTER (cast draws it on BEAN's face): k (= twitchAt), jig (-1..1: the lid band's fast jiggle = cycSin(f, FLUTTER_MULT) x k: one every
 *  4.1 frames, loop-safe; NEVER a per-frame strobe), ticks (0..1 the tiny round motion ticks around the eye: the close-ups + the wild beats),
 *  ring (0..1 the little wobble ring round the eye: C1eye + C3huge + frame 0), flap (0..1 the FEELS HUGE exaggeration = hugeAt) */
export const flutterAt = (t: number) => {
  const f = t * FPS, k = twitchAt(t), id = shotAt(f).id;
  // (QA C7) the ring also ramps in at THE LOOP's landing (766-776) so frame 778 -> 0 has no pop
  const close = id === 1 || (id === 3 && f >= 428) ? 1 : id === 5 ? k1(f, [[766, 0], [776, 1]]) : 0;
  return { k, jig: cycSin(f, FLUTTER_MULT) * k, ticks: clamp01((k - 0.5) / 0.3) * (close ? 1 : 0.6), ring: close * clamp01((k - 0.6) / 0.3), flap: hugeAt(t) };
};
/** THE CUP (cast: BEAN's round cream cup in BOTH hands; props: on the table in shot 4): lift (0 = at mid-chest .. 1 = RAISED just under his
 *  chin "mid-sip" (never covering the mouth)), held (1 = in his hands; 0 in shot 4: on the table at CUP_BEAN_T), sus (0..1 he eyes it
 *  suspiciously: "coffee" 292-372), steam (0..1 soft round steam puffs rising (fx)): frame 0 = lift 1 (FROZEN mid-sip) -> lowered to chest
 *  44-60; a sip 240-252 -> frozen on "coffee" 292 -> SLOWLY lowered 296-340; THE LOOP lifts it 750-768 = frame 0. */
export const sipAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  const held = id === 4 ? 0 : 1;
  let lift = 0;
  if (id === 1) lift = k1(f, [[0, 1], [44, 1], [60, 0]]);
  else if (id === 2) lift = k1(f, [[240, 0], [252, 1], [296, 1], [340, 0]]);
  else if (id === 5) lift = k1(f, [[750, 0], [768, 1]]);
  return { lift, held, sus: id === 2 ? k1(f, [[292, 0], [298, 1], [366, 1], [376, 0]]) : 0, steam: held ? 1 : 0.6 };
};
/** THE SQUINT (cast: both eyes SCRUNCHED shut into tight arcs, brows down, cheeks up, mouth a tight line; the lid band keeps jiggling under the
 *  scrunched left eye): 131-136 -> 1, held to 150, eyes pop open 150-158 (defeated) */
export const squintAt = (t: number) => { const f = t * FPS; return f < 177 ? k1(f, [[131, 0], [136, 1], [150, 1], [158, 0]]) : 0; };
/** THE LID MUSCLE (fx: inside THE INSIDE BUBBLE, shot 2): open (0..1 the bubble pops open 177-183 (a springy overshoot), stays to the cut 380),
 *  rate (bounces / s: 1.4 -> 1.8 by 236 -> 3 on "again" 249 -> 3.6 STRESS 278 -> 4.4 COFFEE 292 -> 5.2 BAD SLEEP 312 -> 6.5 "worse" 329), ph
 *  (0..1 the jumping-jack phase, integrated from rate: 0 = landed / squashed, 0.5 = the top of the jump, arms + feet out), jump (0..1 the
 *  height: |sin|), squash (0..1 the landing squash), sweat (0..1 cute sweat drops: from 249), flinch (envelope ON each badge slam) */
const MUSCLE_RATE: number[][] = [[177, 1.4], [236, 1.8], [249, 3.0], [278, 3.6], [292, 4.4], [312, 5.2], [329, 6.5]];
export const muscleAt = (t: number) => {
  const f = t * FPS;
  if (f < 177 || f >= 380) return { open: 0, rate: 0, ph: 0, jump: 0, squash: 0, sweat: 0, flinch: 0 };
  let ph = 0;
  for (let g = 177; g < f; g += 1) ph += k1(Math.min(g + 0.5, f), MUSCLE_RATE) * Math.min(1, f - g) / FPS;
  ph -= Math.floor(ph);
  const jump = Math.abs(Math.sin(Math.PI * ph)), squash = clamp01(1 - jump * 4);
  return { open: k1(f, [[177, 0], [181, 1.1], [183, 1]]), rate: k1(f, MUSCLE_RATE), ph, jump, squash, sweat: k1(f, [[249, 0], [256, 1]]),
    flinch: Math.max(wob(f, 278, 1, 5), wob(f, 292, 1, 5), wob(f, 312, 1, 5)) };
};
/** THE TRIGGER BADGES (ov_badges, shot 2): each 0..1.35 (a SLAM: from 1.35 to SETTLED 1 one frame BEFORE its word: slamAt), held to 372,
 *  shrinking away 372-379: stress (ON "Stress" 278: a round storm cloud with a tiny clock), coffee (ON "coffee" 292: a round cup with round
 *  steam puffs), sleep (ON "sleep" 312: a round moon with "zzz"); shake (envelope ON each slam: a small screen-space jolt of the badge row) */
export const BADGE_KEYS = { stress: 278, coffee: 292, sleep: 312 } as const;
export const badgesAt = (t: number) => {
  const f = t * FPS;
  const one = (key: number) => (f < 177 || f >= 380 ? 0 : f < 372 ? slamAt(f, key) : slamAt(f, key) * exitK(f, 372, 377));
  return { stress: one(BADGE_KEYS.stress), coffee: one(BADGE_KEYS.coffee), sleep: one(BADGE_KEYS.sleep),
    shake: f >= 177 && f < 380 ? Math.max(wob(f, 271, 1, 4), wob(f, 285, 1, 4), wob(f, 305, 1, 4)) : 0 };
};
/** THE WALL DIAL (props the dial + its pointer; cast THE BARISTA's OPEN mitten on the knob): reach (0..1: 382-388 -> held -> 396-402 off;
 *  THE LOOP 732-738 -> held -> 748-754 off), turn (0 = SUN .. 1 = MOON: 386-392, CLICK ON "Now" 392; back 740-746), click (envelope ON 392 /
 *  746) */
export const dialAt = (t: number) => {
  const f = t * FPS;
  const reach = Math.max(k1(f, [[382, 0], [388, 1], [396, 1], [402, 0]]), k1(f, [[732, 0], [738, 1], [748, 1], [754, 0]]));
  const turn = f < 392 ? k1(f, [[386, 0], [392, 1]]) : f < 740 ? 1 : 1 - k1(f, [[740, 0], [746, 1]]);
  return { reach, turn, click: Math.max(wob(f, 392, 1, 4), wob(f, 746, 1, 4)) };
};
/** THE GLOBE LAMPS (sets the globes; lightfx their glow + warm pools): 0 off .. 1 on: on 392-397 (ON "Now"), off 744-749; hum = a loop-safe
 *  slow breathing of the glow */
export const lampsAt = (t: number) => { const f = t * FPS; const k = f < 392 ? 0 : f < 744 ? k1(f, [[392, 0], [397, 1]]) : 1 - k1(f, [[744, 0], [749, 1]]); return { k, hum: cycSin(f, 1 / 19) }; };
/** DUSK (0 golden .. 1 dusk; = the LOOK_RAMPS 394-414 / 746-766): the window's painted street turns blue (sets), lightfx + looks follow */
export const dusk = (t: number) => { const f = t * FPS; return f < 394 ? 0 : f < 746 ? k1(f, [[394, 0], [414, 1]]) : 1 - k1(f, [[746, 0], [766, 1]]); };
/** FEELS HUGE (cast: the lid band FLAPS big (3x its size, a flag in a storm), huge motion ticks + the wobble ring, BEAN's eyes ALARMED; a
 *  small camera kick 437): 0..1: 428-436 in, held to 462, out 462-470 */
export const hugeAt = (t: number) => { const f = t * FPS; return f >= 380 && f < 473 ? k1(f, [[428, 0], [436, 1], [462, 1], [470, 0]]) : 0; };
/** THE STARE (shot 4; cast): lean (0..1 PAL leans across the table toward BEAN: 473-484, held, back 584-598; his face close to BEAN's, NEVER
 *  touching), intense (0..1 PAL's intense unblinking squint-stare 478-586), awkward (0..1 BEAN freezes awkwardly, side-eyeing PAL: 476-520) */
export const stareAt = (t: number) => {
  const f = t * FPS;
  if (f < 473 || f >= 615) return { lean: 0, intense: 0, awkward: 0 };
  return { lean: k1(f, [[473, 0.15], [484, 1], [584, 1], [598, 0]]), intense: k1(f, [[476, 0], [482, 1], [582, 1], [588, 0]]), awkward: k1(f, [[476, 0], [482, 1], [512, 1], [520, 0]]) };
};
/** THE MAGNIFIER (cast: PAL's big round magnifying glass with a SHORT FAT handle, held in his RIGHT (screen-left, toward BEAN) mitten at FACE
 *  height BESIDE his own face; his eye seen HUGE + cute through the glass (zoom)): held (0..1: pops in 474-480 (scaling about the mitten), out
 *  584-590), glint (envelope ON 486: a bright sparkle on the glass), zoom (0..1 the lens magnification of PAL's eye) */
export const magnifierAt = (t: number) => {
  const f = t * FPS;
  if (f < 473 || f >= 615) return { held: 0, arm: 0, glint: 0, zoom: 0 };
  // (QA A2 / A3) arm = the fist up beside his face (the lens grows out of the fist as it rises 473-478; down 584-589 WHILE the lens shrinks 585-590: never an empty raised fist)
  return { held: f < 584 ? k1(f, [[474, 0], [478, 1.1], [480, 1]]) : 1 - k1(f, [[585, 0], [590, 1]]), arm: f < 584 ? k1(f, [[473, 0], [478, 1]]) : 1 - k1(f, [[584, 0], [589, 1]]),
    glint: wob(f, 486, 1, 5), zoom: k1(f, [[478, 0], [484, 1], [582, 1], [588, 0]]) };
};
/** THE SPLIT (ov_split; shot 4): k (0..1: a FULL-FRAME takeover (SPLIT_PANELS): pops in 486-491, SETTLED ON "see" 492, held to 516, out
 *  516-522): the TOP panel "WHAT YOU FEEL" = BEAN's face with the eyelid FLAPPING like a flag in a storm (flap = the loop-safe flutter jig,
 *  huge motion ticks), the BOTTOM panel "WHAT THEY SEE" = BEAN perfectly still + calm (a blink 504) */
export const splitAt = (t: number) => { const f = t * FPS; return { k: f >= 473 && f < 615 ? labelAt(f, 492, 516) : 0, flap: cycSin(f, FLUTTER_MULT), calmBlink: lidEnv(f, 504) }; };
/** THE MIRROR (cast: a round hand mirror with a SHORT FAT handle in BEAN's RIGHT (screen-left) mitten, raised to FACE height BESIDE his face
 *  (never covering it); the glass shows his eye PERFECTLY STILL): held (0..1: pops in 512-518, out 584-590 with a small sparkle), raise (0..1
 *  up to face height: SETTLED by 524), ting (envelope ON 524: a glint), still (1: the reflection never flutters) */
export const mirrorAt = (t: number) => {
  const f = t * FPS;
  if (f < 473 || f >= 615) return { held: 0, raise: 0, ting: 0, still: 1 };
  // (QA A3) out: the glass shrinks away FIRST (584-588) while still raised beside the face, the fist lowering with it (584-590): never an empty raised fist
  return { held: f < 584 ? k1(f, [[512, 0], [516, 1.1], [518, 1]]) : 1 - k1(f, [[584, 0], [588, 1]]), raise: k1(f, [[514, 0], [524, 1], [584, 1], [590, 0]]), ting: wob(f, 524, 1, 5), still: 1 };
};
/** THE SHRUGS (cast; shot 4's punchline): pal = the deadpan "NOTHING" shrug (594-606 -> held to the cut: short bent arms, OPEN four-lobe
 *  palms at SHOULDER height just outside the shoulders, half-lidded eyes, a flat mouth, a little head tilt); bean = the frantic "IT'S RIGHT
 *  THERE!" (596-604 -> held: open palms at shoulder height BOBBING fast (cycSin(f, 4) x 0.03 m), wide eyes, brows up, the lid band fluttering) */
export const shrugAt = (t: number, who: Sitter) => {
  const f = t * FPS;
  if (f < 473 || f >= 615) return 0;
  return who === "pal" ? k1(f, [[594, 0], [606, 1]]) : k1(f, [[596, 0], [604, 1]]);
};
/** THE SIGH (cast; shot 5): 0..1 BEAN sighs + accepts it: eyes softly closed, shoulders drop 0.03 m, a small content smile (636-646 in, held to
 *  652, out 652-662) */
export const sighAt = (t: number) => { const f = t * FPS; return f >= 615 ? k1(f, [[636, 0], [646, 1], [652, 1], [662, 0]]) : 0; };
/** LOOK INTO THE LENS (cast; shot 5): 0..1 BEAN turns his head + eyes to the camera (652-664), held to 748, back to his cup 748-762 */
export const lookCamAt = (t: number) => { const f = t * FPS; return f >= 615 ? k1(f, [[652, 0], [664, 1], [748, 1], [762, 0]]) : 0; };
/** THE COMMENT BUBBLE (ov_bubble BUBBLE_SCR; shot 5): 0..1: pops in 666-671 (a springy TikTok pop), SETTLED ON "yours" 672, held to 738, out
 *  738-744. "DID YOURS?" + a DRAWN cute eye icon (never an emoji font) */
export const bubbleAt = (t: number) => { const f = t * FPS; return f >= 615 ? labelAt(f, 672, 738) : 0; };
/** THE CHEVRON (ov_bubble TELL_SCR; shot 5): k (0..1: SETTLED ON "Tell" 720 (from 719), held to 738, out 738-744), bob (0..1 a bouncing DOWN
 *  hop from 722: |sin| at ~2.2 Hz; 0 ON 720 so the key word reads settled) */
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= 615 ? labelFrom(f, 717, 720, 738) : 0, bob: f > 722 && f < 744 ? Math.abs(Math.sin(((f - 722) / 13.6) * Math.PI)) : 0 }; };
/** BEAN's face moods per line (cast; one feeling per line): what (0..1 THE "WAIT... WHAT?" freeze: frame 0 = 1 (one brow WAY up, eyes darting
 *  screen-left, a tiny flat mouth) held to 50, gone by 62; THE LOOP snaps it on 768-774), squint (= squintAt), curious (0..1 he side-eyes the
 *  inside bubble 186-276), sus (= sipAt.sus: narrowed eyes at his cup), lookUp (0..1 at the lamps 396-414), huge (0..1 ALARMED wide eyes +
 *  brows up = hugeAt), awkward (= stareAt.awkward), baffled (0..1 staring at the mirror 524-584), frantic (= shrugAt bean), sigh (= sighAt),
 *  lookCam (= lookCamAt), smile (0..1 a warm knowing closed smile 664-748) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return { what: id === 1 ? k1(f, [[0, 1], [50, 1], [62, 0]]) : id === 5 ? k1(f, [[766, 0], [772, 1]]) : 0, squint: squintAt(t),
    curious: id === 2 ? k1(f, [[183, 0], [188, 1], [270, 1], [278, 0]]) : 0, sus: sipAt(t).sus, lookUp: id === 3 ? k1(f, [[396, 0], [401, 1], [410, 1], [416, 0]]) : 0,
    huge: hugeAt(t), awkward: stareAt(t).awkward, baffled: id === 4 ? k1(f, [[520, 0], [526, 1], [580, 1], [586, 0]]) : 0, frantic: shrugAt(t, "bean"),
    sigh: sighAt(t), lookCam: lookCamAt(t), smile: id === 5 ? k1(f, [[660, 0], [668, 1], [744, 1], [752, 0]]) : 0 };
};
/** PAL's face moods (cast): watch (0..1 eyes on BEAN, a friendly look: every shot but the stare), stare (= stareAt.intense), nothing (= shrugAt
 *  pal: the deadpan half-lidded "nothing" face), lookUp (at the lamps, 2 frames after BEAN). PAL's own cup stays on the table (props); his mittens
 *  rest clasped at chest when free. */
export const palMoodAt = (t: number) => {
  const f = t * FPS, St = stareAt(t);
  return { watch: 1 - St.intense, stare: St.intense, nothing: shrugAt(t, "pal"), lookUp: shotAt(f).id === 3 ? k1(f, [[398, 0], [403, 1], [410, 1], [416, 0]]) : 0 };
};
/** THE BARISTA (cast_et_barista): reach (= dialAt.reach: the OPEN mitten on the dial knob), sway (a loop-safe gentle idle sway), smile (1) */
export const baristaAt = (t: number) => { const f = t * FPS; return { reach: dialAt(t).reach, sway: cycSin(f, 1, 0.21), smile: 1 }; };
/** THE OVERLAY LABELS (ov_labels.tsx; global frame): flutter ("FLUTTER" FLUTTER_SCR: SETTLED from 79, ON 80, held to 118, out 118-124), notYou
 *  ("NOT YOU" NOTYOU_SCR: from 137, ON "not" 138, held to 170), lidMuscle ("LID MUSCLE" LIDMUSCLE_SCR: from 189, ON "muscle" 190, held to
 *  270), feelsHuge ("FEELS HUGE" FEELS_SCR: from 442, ON "huge" 443, held to 466). (THE BADGES = badgesAt, THE SPLIT = splitAt, THE BUBBLE =
 *  bubbleAt, THE CHEVRON = arrowAt.) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return { flutter: f < 177 ? labelFrom(f, 75, 80, 118) : 0, notYou: f < 177 ? labelAt(f, 138, 170) : 0, lidMuscle: f >= 177 && f < 380 ? labelAt(f, 190, 270) : 0,
    feelsHuge: f >= 380 && f < 473 ? labelAt(f, 443, 466) : 0 };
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
/** "Eyetwitch"'s things. BEAN: a cosy mustard KNIT SWEATER (shirt / shirtDk, cream cuffs cuff), navy trousers (shorts / shortsDk); PAL: a teal
 *  long-sleeved shirt (palShirt / palShirtDk), curly ginger hair (palHair / palHairDk), olive trousers (palShorts). THE TWITCH (lidBand /
 *  lidBandDk: the lower-lid band, tick: the motion ticks, ring: the wobble ring). THE CUP (cup / cupDk / coffee / saucer). THE MIRROR (mirrorRim
 *  / mirrorGlass / mirrorHi), THE MAGNIFIER (magRim / magGlass / magHandle). THE BARISTA (barista / baristaDk, apron / apronDk, cap). THE LID
 *  MUSCLE (muscle / muscleDk / muscleHi, coil), THE INSIDE BUBBLE (insideBg / insideRim / lidPink). THE CAFE: the floor (floorA / floorB), the
 *  wall (wall / wallDk / wainscot), trims (trim), THE BIG WINDOW (winFrame / winFrameDk, the street: streetSky / streetSkyDusk / house* / awning*
 *  / litWin), THE GLOBE LAMPS (lampOff / lampOn / lampCap), shelves + plants (shelf / plant / plantDk). PROPS: THE TABLE (table / tableDk /
 *  tableTop), THE CHAIRS (chair / chairDk / chairPad), THE COUNTER (counter / counterDk / counterTop), the cake dome (dome / cake / cakeDk),
 *  THE WALL DIAL (dial / dialDk / dialFace / dialSun / dialMoon / dialKnob). OVERLAYS: labels (labelBg / labelInk / labelRim), "FLUTTER"
 *  (flTag / flInk), "NOT YOU" (nyTag / nyInk), "LID MUSCLE" (lmTag / lmInk), THE BADGES (stressBg / coffeeBg / sleepBg / badgeInk / badgeEdge),
 *  "FEELS HUGE" (fhTag / fhInk), THE SPLIT (splitFeel / splitSee / splitInk / splitRim), THE BUBBLE (bubbleBg / bubbleInk / bubbleRim), THE
 *  CHEVRON (chevron / chevronInk). */
export const ET_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", poof: "#ffffff", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a",
  // BEAN + PAL
  shirt: "#f2b13a", shirtDk: "#c07a22", cuff: "#fff4e4", collar: "#f6c25a", collarDk: "#c88a2a", shorts: "#3a4a7a", shortsDk: "#24305a", sock: "#fff4e4",
  palShirt: "#3ab8b0", palShirtDk: "#22807a", palHair: "#e8803a", palHairDk: "#b0502a", palShorts: "#6a7a3a",
  eyeWhite: "#ffffff", eyeInk: "#241726", pupil: "#2a1a20", shine: "#ffffff", oMouth: "#4a1a2a",
  // THE TWITCH
  lidBand: "#f0a890", lidBandDk: "#c87866", tick: "#241726", ring: "#ffffff",
  // held things
  cup: "#fff6e8", cupDk: "#d8c8b0", coffee: "#7a4a2a", saucer: "#ffffff", steam: "#ffffff",
  mirrorRim: "#ff8aa8", mirrorRimDk: "#c85a78", mirrorGlass: "#cfeaff", mirrorHi: "#ffffff",
  magRim: "#d8a83a", magRimDk: "#8a6a2a", magGlass: "#dff4ff", magHandle: "#a8603a",
  // THE BARISTA + THE LID MUSCLE + THE INSIDE BUBBLE
  barista: "#ffd2a0", baristaDk: "#d8986a", apron: "#fff4e4", apronDk: "#d8c8b0", baristaTop: "#c8503a", cap: "#c8503a",
  muscle: "#ff9a3a", muscleDk: "#d0661e", muscleHi: "#ffd08a", coil: "#e07a2a", insideBg: "#ffe4e0", insideRim: "#241726", lidPink: "#f4a8a8",
  // THE CAFE
  floorA: "#d8a878", floorB: "#c08a5a", wall: "#f4e0c0", wallDk: "#d8b890", wainscot: "#5a8a6a", trim: "#fff4e4",
  winFrame: "#3a6a5a", winFrameDk: "#24443a", streetSky: "#ffc890", streetSkyDusk: "#5a6ab8", houseA: "#e8a080", houseB: "#f0d090", houseC: "#a8c8a0",
  awningA: "#e8503a", awningB: "#ffffff", litWin: "#ffd88a",
  lampOff: "#fff2dc", lampOn: "#ffd88a", lampCap: "#d8a83a", shelf: "#a8703a", plant: "#5aa85a", plantDk: "#3a7a3a",
  // PROPS
  table: "#c8945a", tableDk: "#8a5a3a", tableTop: "#e8b880", chair: "#3a6a5a", chairDk: "#24443a", chairPad: "#e8805a",
  counter: "#a8703a", counterDk: "#6a4424", counterTop: "#f4e4cc", dome: "#e8f6ff", cake: "#ff9ab0", cakeDk: "#d06a80",
  dial: "#d8a83a", dialDk: "#8a6a2a", dialFace: "#fff4dc", dialSun: "#ffb02a", dialMoon: "#6a7ad8", dialKnob: "#c8503a",
  // OVERLAYS
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", flTag: "#ffd23a", flInk: "#2a1c3a", nyTag: "#fff4dc", nyInk: "#e0242a",
  lmTag: "#ff9a3a", lmInk: "#ffffff", stressBg: "#8a9ab8", coffeeBg: "#a8703a", sleepBg: "#4a5aa8", badgeInk: "#2a1c3a", badgeEdge: "#ffffff",
  fhTag: "#ff4a6a", fhInk: "#ffffff", splitFeel: "#ff6a5a", splitSee: "#7ac8a8", splitInk: "#ffffff", splitRim: "#241726",
  bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", chevron: "#ffd23a", chevronInk: "#241726",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = ET_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move lands before its key word. moved by itself 21-34 (C1hook STILL 0-62) | (push-in 62-78) flutter 80, not doing it 138-151
// (C1eye STILL 78-177) || tiny muscle 181-190, again and again 237-249, stress 278, coffee 292, bad sleep 312 (C2inside STILL 177-380) || Now 392
// (C3cafe STILL 380-414: THE BARISTA + THE DIAL + THE LAMPS + the window in frame) | (push-in 414-430) feels huge 434-443 (C3huge STILL 430-473)
// || nobody else can see it 473-497, check a mirror 522-533 (C4stare STILL 473-546) | (push-in 546-562) barely moves 573-583 (C4mirror STILL
// 562-615) || only you 615-634 (C5quiet STILL 615-648) | (glide 648-666) did yours 666-689, tell me below 720-730 (C5ask STILL 666-748) | THE
// LOOP glide 748-770 -> C1hook -> frame 0. (the watermark corner = plain wall / ceiling, never the sun disc, a lamp, a label or a face)
const Cf2 = (x: number, y: number, z: number): V3 => at(CAFE, x, y, z);
// C1hook (0-62, 770-779): frame 0 + THE LOOP's landing: a tight sharp close-up of BEAN (face + the raised cup), THE SUN DISC in the window
// behind his left shoulder (screen-left); every face, the cup + the disc below HOOK_CLEAR_Y; PAL out of frame (screen-right)
const C1hook = (f: number, d = 0) => K(f, Cf2(-0.8, 1.25, 1.65 - 0.0003 * d), Cf2(-0.45, 1.6, -1.0), 52);
// (QA A5) THE LOOP's re-entry: C1hook pulled back ~10 % (PAL + THE BARISTA stay fully out of frame)
const C1hookW = (f: number) => K(f, Cf2(-0.82, 1.25, 1.83), Cf2(-0.45, 1.6, -1.0), 52);
// C1eye (78-177): the punch-in: his face big (the twitching left eye screen-right of centre), "FLUTTER" below his chin, "NOT YOU" above
// (QA A1 / B1) pulled back: the whole head (hair, ears, chin) in frame, low enough that FLUTTER + NOT YOU sit ABOVE the hair
const C1eye = (f: number, d = 0) => K(f, Cf2(-0.45, 1.445, 1.38 - 0.0002 * d), Cf2(-0.45, 1.445, -1.0), 40);
// C2inside (177-380): BEAN at the table (head + cup + the table edge), THE INSIDE BUBBLE screen-left above his shoulder, room above for "LID
// MUSCLE" and below for THE BADGES (stacked over his chest / the table)
const C2inside = (f: number, d = 0) => K(f, Cf2(-0.69, 1.615, 2.26 - 0.0003 * d), Cf2(-0.69, 1.615, -1.0), 44);
// C3cafe (380-414): the wide cafe: BEAN + PAL at the round table, THE BARISTA at THE DIAL, THE GLOBE LAMPS, the big window + THE SUN DISC
// (QA B6) pushed in: the lamps to the table, BEAN + PAL + THE BARISTA at THE DIAL readable at phone size
const C3cafe = (f: number, d = 0) => K(f, Cf2(0.4, 2.05, 4.4 - 0.0003 * d), Cf2(0.4, 1.66, -1.0), 52);
// C3huge (430-473): BEAN's face close (the flapping lid band + ticks + ring), "FEELS HUGE" above his head
// (QA B7 follow-up) pulled back a little: the whole head in frame (ears + hair), FEELS HUGE above the hair
const C3huge = (f: number, d = 0) => K(f, Cf2(-0.44, 1.41, 1.26 - 0.0002 * d), Cf2(-0.44, 1.41, -1.0), 44);
// C4stare (473-546): THE STARE-DOWN two-shot: BEAN + PAL leaning in with the magnifier (faces close, never touching), the mirror rising beside
// BEAN's face 512-524 (THE SPLIT covers the frame 486-522)
// (QA B8) TIGHT: the two heads big, PAL leaning in with the magnifier between them
const C4stare = (f: number, d = 0) => K(f, Cf2(-0.06, 1.8, 2.75 - 0.0003 * d), Cf2(-0.06, 1.1, -1.0), 50);
// C4mirror (562-615): pushed in on BEAN + the mirror (the still eye readable) + PAL's magnified eye at the edge; room for the shrug + frantic
// C4mirror (514-583): BEAN + his mirror (screen-left) + PAL's lens, still for "check a mirror" + "barely moves"
const C4mirror = (f: number, d = 0) => K(f, Cf2(-0.2, 1.8, 3.4 - 0.0002 * d), Cf2(-0.2, 1.1, -1.0), 50);
// C4wide (601-615): eased back out as PAL leans back: room for both shrugs (open palms at shoulder height)
const C4wide = (f: number, d = 0) => K(f, Cf2(0.0, 1.75, 3.6 - 0.0002 * d), Cf2(0.0, 1.12, -1.0), 50);
// C5quiet (615-648): the quiet close-up: BEAN + the cup at chest, the soft flutter, the sigh
// (QA B12) pulled back ~12 %: his cheeks / ears never touch the edges as he sways
const C5quiet = (f: number, d = 0) => K(f, Cf2(-0.43, 1.3, 1.3 - 0.0002 * d), Cf2(-0.43, 1.33, -1.0), 46);
// C5ask (666-748): BEAN looking into the lens (upper body + cup), THE COMMENT BUBBLE above his head, THE CHEVRON below his chest; the lamps /
// the window in the background (THE LOOP's dial-back reads in the glide 748-770: the cam pass checks the cause stays readable)
const C5ask = (f: number, d = 0) => K(f, Cf2(-0.55, 1.7, 2.6 - 0.0003 * d), Cf2(-0.55, 1.35, -1.0), 50);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(58, 58), C1eye(75), C1eye(177, 102)],
  2: [C2inside(177), C2inside(380, 203)],
  // (QA B7) a HARD cut to the close-up on "It" 428 (never a 16-frame whip from the wide)
  3: [C3cafe(380), C3cafe(427, 47), C3huge(428), C3huge(473, 45)],
  // (QA B8) the tight stare two-shot; the reframe to the mirror two-shot glides UNDER THE SPLIT (fully covered 489-517)
  4: [C4stare(473), C4stare(500, 27), C4mirror(514), C4mirror(583, 69), C4wide(601), C4wide(615, 14)],
  // (QA A5) C5ask STILL until the bubble is gone (743), a hard cut to the wide cafe for THE LOOP's cause (the dial back 746, the lamps off
  // 744-749), a hard cut back to BEAN at 758 (a touch wider than C1hook: PAL + THE BARISTA fully out, never straddling an edge) and the slow
  // push-in to C1hook = frame 0 (lands 776)
  5: [C5quiet(615), C5quiet(648, 33), C5ask(666), C5ask(743, 77), C3cafe(744), C3cafe(757, 13), C1hookW(758), C1hook(776), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the dial click 392, FEELS HUGE 437). Never at the loop. */
const KICKS: [number, number][] = [[392, 0.00025], [437, 0.0004]];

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
// (779 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [176, 0.04], [177, 0.035], [379, 0.035], [380, 0.03], [472, 0.04], [473, 0.035], [614, 0.035], [615, 0.04], [748, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
