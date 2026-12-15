// "Contagious Itch" (YOU'RE ABOUT TO FEEL ITCHY: itching is CONTAGIOUS like yawning: just SEEING someone scratch lights up the itch parts of
// your brain. THE TWIST: there is NO bug, NO rash, NOTHING touched you: YOUR BRAIN MADE THE ITCH UP): Bean Stories short, timed to
// ~/itch-short/voice/words.json (54 words, the last word "facts." ends 23.11 s = frame 693; voice.wav 23.28 s; a 0.8 s pause is already in
// the voice before "Now the weird part" ("brain." ends 391 -> "Now" 445)). TOTAL 729 frames (24.3 s) = the voice + a ~1.2 s loop tail (the
// FOLLOW sign POOFs, his little brain hops back into his head, the itch creeps back: his LEFT hand rises to the back of his head and he stares
// at YOU = frame 0). The mix is exactly MIX_SAMPLES = 1166400 samples at 48 kHz.
// THE FACT (SCRIPT.md): Holle H, Warne K, Seth AK, Critchley HD & Ward J, "Neural basis of contagious itch and why some people are more prone
// to it", PNAS 2012: watching videos of people scratching made viewers itchy + scratch more, and lit up the brain's itch network (insula,
// premotor cortex) with NO physical stimulus. (Ward, Burckhardt & Holle 2013; Niemeier, Kupfer & Gieler 2000: an itch lecture made the
// audience scratch.)
//
// ===================== THE CHANNEL UPDATE (user-approved standard; eighth use after "Home Smell", "Foot Six", "Face Glow", "Earworm", "Buzz",
// "Name Gone", "Body Alarm") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Itch.tsx exactly like name): "YOU'RE ABOUT / TO FEEL / ITCHY" ("ITCHY"
//   yellow), white with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band
//   (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM 0.345 of the frame height), eases out by HOOK_OUT 75, the key word punches on "itchy" 26
//   (HOOK_PULSE). FRAME 0's composition leaves room for it: BEAN's face (+ the frozen reaching hand) sits BELOW HOOK_CLEAR_Y 0.37 in C1hook
//   from 0 to 75; nothing important (a face, the sun, a bright sign) under the letters. Captions OFF 0-50 (CAP_OFF: the hook says it).
// 2 SHORT: 24.3 s, 4 shots, 3 hard cuts (208, 290, 587), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You're about to feel itchy. Just watch." + the stranger's 3 satisfying scratches: "Feel it yet?"), ONE
//   explanation (itching is CONTAGIOUS like yawning: THE DOMINO ROW; just SEEING a scratch lights up the itch parts of your brain: ITCH HQ
//   inside his head: the MONITOR shows the stranger scratching, the "ITCH" SWITCHBOARD lights panel by panel, the operator yanks the
//   "SCRATCH!" levers), ONE twist ("Now the weird part": THE INVESTIGATION: the lamp swings on, the detective scans the BODY SCAN: "NO BUG",
//   "NO RASH", "NOTHING"), the peak ("Your brain made the itch up": THE MEME, his little pink BRAIN whistling innocently with a tiny feather),
//   the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("itchy" 26, "watch" 58, the 3 scratches 90 / 111 / 130, "Feel it yet"
//   169-180, "contagious" 227, "yawning" 255, "seeing someone scratch" 297-318, "lights up the itch parts" 331-361, "brain" 378, "Now" 445,
//   "no bug" 496, "No rash" 518, "Nothing touched you" 541-559, "made the itch up" 604-621, "Follow" 638): glides >= 18 frames, eased, never a
//   whip, never through a wall / prop / character + 3 HARD CUTS (208 "Itching" THE DOMINO ROW (the same park, another bench); 290 "Just
//   seeing" INTO HIS HEAD: ITCH HQ; 587 "Your brain" back to THE PARK: THE MEME + his brain) + THE LOOP (728 flows into 0: C4meme glides back to
//   C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE PARK "golden" (shots 1, 2, 4 = THE LOOP: a leafy city park at golden hour: the LOW sun
//   over the far trees (PARK_SUN_BEARING / EL: a warm backlight + rims, long shadows toward the lens, blue shade on the fronts, haze over the
//   lawn + motes; THE SUN DISC in frame in C1bench, between BEAN's and the stranger's heads) -> ITCH HQ "hq" (290-445: a busy, warm control
//   room inside his skull: the MONITOR's cool glow, the switchboard lighting up warm-orange, the low sun through two small round eye windows)
//   -> **THE TURN "Now the weird part" (445, C3turn STILL): the big INVESTIGATION LAMP on its swing arm SWINGS DOWN from the ceiling and CLICKS
//   ON (445-451, CSI style): the room drops into COOL BLUE DARK ("probe", LOOK_RAMPS hq -> probe 445-453), one warm FEATHERED cone + pool from
//   the lamp onto the BODY SCAN chart + the detective. Cause (the lamp swinging on) and effect (the room going dark, the pool of light) in ONE
//   frame** -> "probe" to 587 -> "golden" (587-729 = frame 0: THE LOOP).
// 4 FACES one feeling per line (twitchy suspicious stare at YOU / smug "watch this" / twitch x3, harder each time / STRAINING not to scratch
//   (twitching eye, clenched fists at chest height) / the row: blissful scratchers + one big yawn / ITCH HQ: the operator wide-eyed -> frantic;
//   the detective: grim -> thorough -> shrug / THE MEME / proud FOLLOW -> the itch creeps back). THE MEME ONLY at the peak (587-637):
//   "THE SLOW CLAP" (memeAt): BEAN turns his head 3/4 toward his little pink BRAIN (perched on the bench armrest, whistling innocently, a tiny
//   white feather behind its back), and gives it a DEADPAN SARCASTIC SLOW CLAP: heavy half-lidded flat eyes, a dead-flat mouth line, ZERO
//   expression, his hands meeting in front of his CHEST exactly ON "made" 604, "itch" 614, "up" 621 (three claps answer the stranger's three
//   scratches). New: no earlier short used it (alarm = bed-head reboot; name = the buffering stare; buzz = the burger call; earworm = the
//   smug chew; glow = the proud nightlight; six = THE SIDE-EYE OF BETRAYAL (so NO side-eye here: he looks straight AT the brain, head
//   turned, eyes level); smell = the green puffer; pulse = the nope; spare = the shoplifter whistle (the BRAIN whistles, not BEAN); mirror =
//   spliced face; float = forced grin + twitch; twonose = deadpan mugshot (straight to the lens: ours is turned to the brain, with the claps);
//   swallow = sunglasses; nose = cross-eyes; jaw drops / hands on cheeks / bulging eyes / spinners / birds / rage / tomato red / heart eyes all
//   taken): NOT a jaw drop, NOT a side-eye, NOT a wink, NOT a spinner.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; here a cosy TEAL LONG-SLEEVED sweatshirt (cuffs at
// the wrists), dark-blue jeans, white sneakers; SITTING on a park bench, his RIGHT arm draped along the bench backrest at shoulder height
// when at rest); THE STRANGER (shot 1: a generic friendly bean on the next bench: a mustard cable-knit LONG-SLEEVED jumper, brown corduroys, a
// green beanie, round glasses: big, slow, deeply SATISFYING scratches with blissful closed eyes); THE ROW (shot 2: 5 generic beans on a long
// bench, different jumpers / hoodies (all long-sleeved), hats, skin tones); THE OPERATOR (shot 3: a tiny BEAN-alike stagehand inside his head
// (the same face + hair) in an orange boiler suit (sleeves to the forearm) + a headset); THE DETECTIVE (shot 3: a tiny bean in a tan trench
// coat (long sleeves) + a brown hat, a big round MAGNIFYING GLASS); BRAINY (shot 4: BEAN's own BRAIN as a cute pink cartoon character: a soft
// rounded pink blob with a few simple curvy grooves (cute, never anatomical: no veins, nothing wet), big round eyes, tiny legs + the ONE limb
// design (pink sleeves), a tiny white FEATHER). No logos, brands, real people or platform UI. The FOLLOW sign is the generic pink pill on a pole.
// CHANNEL SAFETY (highest priority; six + glow + earworm + buzz + name + alarm QA lessons): NO hand pose may read as an obscene gesture in ANY
// frame (never a lone upright middle finger; blends + flips included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path
// wrist blends). Points (none planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder height. Every hand is
// OPEN, a GRIP (a lever knob, the magnifier handle, the rubber stamp, the FOLLOW pole, the feather, the backrest rail), a SCRATCH (fingertips
// curled ON the scratch spot) or a REST. Arms SHORT and BENT, with SLEEVES (no long tan arm curves, no stretched forearms: clamp every IK reach:
// forearm >= 0.7 x upper arm). **SCRATCHING ONLY on the HEAD, the ARM, the ELBOW, the NECK, the SHOULDER or the UPPER BACK (reached OVER the
// shoulder). NEVER the belly, hips, legs, bottom or crotch.** Hands NEVER pass in front of anyone's lower belly, hips or crotch; transitions
// travel at CHEST HEIGHT or above; NO hands in laps (seated rests: the backrest rail, arms folded HIGH on the chest, or on the armrest top).
// No character directly behind another's hips (the stranger's bench is diagonal back-right of BEAN's; the row sits side by side; the
// operator + the detective flank the chart; Brainy stands on the armrest BESIDE BEAN at shoulder height). No tube / worm / larva fx (the itch
// ripples are ROUND rings, the itch lines short blunt ZIGZAG ticks, the whistle notes music-note glyphs; no bugs at all (the "NO BUG" is a
// stamp), any imagined bug would be a cute round mosquito / ladybug in a thought bubble: none planned). No tongue anywhere (the yawn is a
// round "O"; Brainy's whistle a small round pucker). Arms never cross faces. Faces are never cropped. Signs have poles (FOLLOW). Labels >= 6 %
// of the frame height and visible ON their key word ("ITCH" 349, "SCRATCH!" 384-440, "BODY SCAN" 482-496, "NO BUG" 496, "NO RASH" 518,
// "NOTHING" 541, FOLLOW 638). No partial words at the frame edges. Slates / labels appear only after the camera LANDS, never over a face.
// No characters entering half-cropped on holds.
// Watermark + captions + the hook text on (Itch.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines
// (the lamp cone + the eye-window beams are FEATHERED). No floating box sets (the park reaches the horizon: lawn, trees, a far skyline;
// ITCH HQ is a closed room). Every set has a VISIBLE light source (THE SUN DISC in C1bench + the lamps along the path; the monitor glow +
// the switchboard + THE INVESTIGATION LAMP).
// World units metres. PLACES (separate world offsets):
//   PARK  (0,0,0)       THE PARK (shots 1, 2, 4 = THE LOOP): a leafy city park at golden hour: a gravel path along x in FRONT of the benches,
//                       lawn, plane trees, old-fashioned lamp posts, a far skyline under the low sun. BENCH A (BEAN's, facing +z = the lens)
//                       at the origin; BENCH B (the stranger's) diagonal back-right of it; THE ROW BENCH (shot 2) further along the path to
//                       the LEFT (x -4..-6.5), set at an angle so its five sitters recede from near-left to far-right.
//   BRAIN (1000,0,0)    ITCH HQ (shot 3): a cosy round control room inside his skull: the MONITOR high on the back wall, the "ITCH"
//                       SWITCHBOARD (right), the LEVER CONSOLE ("SCRATCH!") centre-front, THE BODY SCAN chart on its easel (left), THE
//                       INVESTIGATION LAMP on a swing arm from the ceiling, two small round EYE WINDOWS high in the back wall.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 729;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1166400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const PARK: V3 = [0, 0, 0];
export const BRAIN: V3 = [1000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = PARK;
export const STOP: V3 = PARK;

/** THE HOOK TEXT (lead overlay, Itch.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3 lines at
 *  HOOK_SIZE px @1080). BEAN's face, his raised hand and the itch lines' core must sit below HOOK_CLEAR_Y in C1hook while it shows (cast + fx
 *  + the cam pass check it). The key word punches on "itchy" (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["YOU'RE ABOUT", "TO FEEL", "*ITCHY*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.345, HOOK_CLEAR_Y = 0.37, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [26];
/** THE PAUSE (frames, [a, b)): the silence after "...the itch parts of your brain." (ends 391) before "Now the weird part" (445). ITCH HQ
 *  goes FRANTIC in it (the operator yanks the "SCRATCH!" levers 384-440, the switchboard pulses) while the camera glides 410-436 to C3turn;
 *  THE TURN lands ON 445. CAP_OFF = captions hidden 0-50 (the hook text is up; "You're about to feel itchy." ends 41). */
export const PAUSE: [number, number] = [391, 445];
export const CAP_OFF: [number, number] = [0, 50];
/** THE LOOP grid: 729 = 9 x 81 EXACTLY. LOOP_N = 9 whole idle cycles per loop (CYC_P = 81 frames = 2.7 s: breathing, leaf sway, motes,
 *  the itch-line shimmer). Every periodic idle in a looping shot (1, 4) is written as cyc(f, k) (k whole) or is still at 0 and 729. The AUDIO
 *  bed uses the same grid (BEAT_P = CYC_P / 4 = 20.25 frames = 88.89 BPM, 36 beats per loop = exactly 32400 samples per beat; frame 0 = a
 *  downbeat). */
export const LOOP_N = 9;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE PARK (golden; C1hook STILL 0-62 -> glide -> C1bench STILL 84-140 -> glide -> C1feel STILL 160-208) ----
  youre: 0,       // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN on his park bench, BIG, centred, fully in frame, face below the hook
                  //   text, STARING STRAIGHT AT THE VIEWER with a twitchy SUSPICIOUS face (one eye narrowed, the other wide, brows knotted, a
                  //   tight wobbly mouth), his LEFT hand FROZEN MID-REACH toward the back of his head (elbow out at head height, fingers
                  //   curled, a hair from his hair: NOT touching), his RIGHT arm along the backrest; WIGGLY ITCH LINES (short zigzag ticks)
                  //   buzzing round his head. Motion from frame 1: the itch lines jitter, breathing, a micro eye twitch
  itchy: 26,      // "You're about to feel ITCHY.": ON 26 his eye TWITCHES hard (hookAt.twitch) + the itch lines spike; the hook's "ITCHY" punches
  just: 50,       // "Just WATCH. (58)": he lowers the hand (40-56, at head / chest height: never down past his chest), folds his arms HIGH on
  watch: 58,      //   his chest (52-62: "fine, I'm ready"), and ON "watch" his eyes slide SCREEN-RIGHT to the stranger (look); (glide 62-84 ->
                  //   C1bench: BEAN screen-left, the stranger on BENCH B diagonal back-right, THE SUN DISC low between their heads)
  scratch: 90,    // "SCRATCH (90), SCRATCH (111), SCRATCH (130).": the STRANGER does three BIG, slow, deeply satisfying scratches, eyes closed in
  scratch2: 111,  //   bliss: 90 the BACK OF HIS HEAD (his LEFT hand), 111 his raised LEFT ELBOW (his RIGHT hand, the elbow out at shoulder height),
  scratch3: 130,  //   130 OVER HIS RIGHT SHOULDER down his UPPER BACK (his RIGHT hand behind the shoulder, the elbow up BESIDE his head, never
                  //   across his face). Each scratch launches an ITCH RIPPLE (round wobbly rings + a spark) that HOPS to BEAN's head (6 frames:
                  //   lands 96 / 117 / 136): BEAN TWITCHES, harder each time (hookAt.jolt 0.5 / 0.75 / 1; the itch lines grow: itchAt)
  feel2: 169,     // (glide 140-160 -> C1feel: closer on BEAN, the stranger still whole behind-right) "FEEL it YET? (180)": BEAN STRAINS NOT TO
  yet: 180,       //   SCRATCH: arms unfolded, BOTH FISTS clenched in front of his CHEST, trembling, one eye TWITCHING (two drawings, 4 Hz), cheeks
                  //   puffed, sweat bead; the itch lines at full buzz; ON 200-208 his LEFT hand starts to creep up toward his head -> HARD CUT 208
  // ---- shot 2 THE DOMINO ROW (HARD CUT 208 "Itching"; C2row STILL 208-290; the same park, the long bench) ----
  itching: 208,   // "ITCHING is CONTAGIOUS (227), like YAWNING (255).": five beans on a long bench, receding near-left -> far-right; a chain
  contagious: 227,//   reaction from the FAR end toward the lens: each scratches in turn as an itch ripple hops from the previous head (dominoAt:
  like: 247,      //   210 head, 222 arm, 227 NECK (on "contagious"), 238 head); the NEAREST (biggest) bean does NOT scratch: ON "yawning" 255 he
  yawning: 255,   //   YAWNS, huge (a round "O", eyes squeezed, head back, NO tongue, no hands at the face) and his neighbour catches the yawn
                  //   (270-284): itch and yawns spread the same way
  // ---- shot 3 ITCH HQ (HARD CUT 290 "Just seeing"; C3hq STILL 290-410 -> glide (the pause) -> C3turn STILL 436-455 -> glide -> C3scan STILL
  //      478-587; "hq" -> "probe" 445-453) ----
  just2: 290,     // "Just SEEING (297) SOMEONE SCRATCH (306-318)": inside his head: the MONITOR high on the wall flickers on (290-296) and shows
  seeing: 297,    //   the stranger scratching (a cartoon replay; monitorAt), the OPERATOR at the lever console stares up at it, eyes wide; ON
  scratch4: 318,  //   "scratch" 318 the monitor ZOOMS into the scratching hand
  lights: 331,    // "LIGHTS (331) UP (340) the ITCH (349) PARTS (361) of your BRAIN (378).": the "ITCH" SWITCHBOARD lights PANEL BY PANEL (6
  itch: 349,      //   panels with simple icons, BOARD_F 331 / 340 / 349 / 361 / 370 / 378: boardAt.lit), its header "ITCH" glows ON 349 (>= 6 %)
  parts: 361,
  brain: 378,     //   ON 378 the whole board is lit and starts PULSING (alarm)
  // (THE PAUSE 391-445): the operator yanks the "SCRATCH!" levers frantically (LEVER_F 384-440, the console label "SCRATCH!" >= 6 %), the
  //   camera glides back 410-436 to C3turn (the console + the dark BODY SCAN corner + the parked lamp)
  now: 445,       // "NOW the weird part. (463)": THE TURN: the INVESTIGATION LAMP SWINGS DOWN from the ceiling + CLICKS ON (445-451), the room
  part: 463,      //   drops to blue dark, the warm feathered cone lands on the BODY SCAN chart and the DETECTIVE standing by it (arms folded high,
                  //   grim); the operator FREEZES mid-pull (eyes on the lamp); (glide 455-478 -> C3scan: the chart centred, the detective
                  //   screen-left, the operator trots over to screen-right with a big rubber STAMP 455-478)
  theres: 482,    // "There's NO BUG. (496)": the detective sweeps his MAGNIFIER over BEAN's ARM on the chart ("BODY SCAN" header >= 6 %; 482-494):
  bug: 496,       //   ON 496 the operator SLAMS his stamp: a big red "NO BUG" imprint (>= 6 %, a KICK)
  rash: 518,      // "NO RASH. (518)": the lens sweeps lower (506-516); ON 518 SLAM: "NO RASH" (>= 6 %, a KICK)
  nothing: 541,   // "NOTHING (541) TOUCHED (550) YOU. (559)": ON 541 the biggest SLAM: "NOTHING" diagonally across the whole chart (>= 6 %, a
  you: 559,       //   KICK); the detective lowers the lens and SHRUGS (palms up at chest height, 550-575), the operator shrugs too -> HARD CUT 587
  // ---- shot 4 THE MEME + FOLLOW + THE LOOP (HARD CUT 587 "Your brain"; C4meme STILL 587-694 -> glide 694-718 -> C1hook STILL 718-729) ----
  your2: 587,     // "YOUR BRAIN (594) MADE (604) THE ITCH (614) UP (621).": back on the park bench: perched on the armrest BESIDE BEAN (screen-
  brain2: 594,    //   right, at his shoulder height) stands BRAINY, his own little pink brain, WHISTLING innocently (590-637: a round pucker,
  made: 604,      //   music notes, eyes rolling to the sky), a tiny white FEATHER hidden behind its back (the plume peeking out, wiggling).
  itch2: 614,     //   BEAN turns his head to it (589-597) -> THE MEME "THE SLOW CLAP" (memeAt): deadpan, half-lidded, a flat mouth; his hands
  up2: 621,       //   CLAP in front of his chest ON 604, 614, 621 (CLAP_F); Brainy sweats (621+)
  follow: 638,    // "FOLLOW (638) for more weird body FACTS (679).": the FOLLOW sign up in his RIGHT fist (638-643, the pole at chest height, the
  facts: 679,     //   board beside his head SCREEN-LEFT: never across his face; Brainy on the other side), a proud grin; Brainy gives a small
                  //   sheepish wave (646-664)
  loop: 684,      // THE LOOP: Brainy HOPS onto BEAN's head and sinks into his hair with a soft pop (684-694); the sign POOFs (690-698: the WHOLE
  reach: 704,     //   sign + pole shrink uniformly); his right arm settles back along the backrest (698-708); the camera glides back to C1hook
                  //   (694-718); the itch CREEPS BACK: the itch lines fade up (700-724), his eyes go to the lens, suspicious, his LEFT hand rises
                  //   to the frozen mid-reach (704-722) = frame 0 (held 722-729)
  end: 729,
} as const;

export type Look = "golden" | "hq" | "probe";
export type Place = "park" | "brain";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 208, look: "golden", place: "park", light: "golden" },    // THE PARK: "You're about to feel itchy. Just watch. Scratch x3. Feel it yet?" (0-189)
  { id: 2, a: 208, b: 290, look: "golden", place: "park", light: "golden" },  // THE DOMINO ROW (HARD CUT): "Itching is contagious, like yawning." (208-271)
  { id: 3, a: 290, b: 587, look: "hq", place: "brain", light: "golden" },     // ITCH HQ (HARD CUT): "Just seeing ... Nothing touched you." (290-568); hq -> probe 445-453
  { id: 4, a: 587, b: 729, look: "golden", place: "park", light: "golden" },  // THE MEME + FOLLOW + THE LOOP (HARD CUT): "Your brain made the itch up. Follow ..." (587-693)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["hq", "probe", 445, 453, "brain"],   // THE TURN "Now the weird part": the investigation lamp swings down + clicks on, the room drops to blue dark
];
/** shots that share another shot's (frozen) sun: every park shot uses the hook's (one world bearing; THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 4: 1 };
export const CUTS = [208, 290, 587];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (4) share the hook camera; THE LOOP: endAt at 729 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 4;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every park shot */
export const inPark = (id: number) => inPlace(id, "park");
/** every brain shot */
export const inBrain = (id: number) => inPlace(id, "brain");
/** (kit compat) */
export const inStop = inPark;
/** which 3D layer Itch.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
const k1 = (f: number, K: number[][]) => keys(f, K)[0];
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 81 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's slow pulse): phase 0..1 inside the current beat (0 = ON the beat; 4 beats per cycle, 36 per loop: loop-safe) +
 *  the beat index 0..35 */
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

// ---------------- BEAN's BODY CONTRACT (the buzz / name BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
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
 *  ring + little CURLED, the THUMB visible along the side), the hand in 3/4, at chest / shoulder height. A SCRATCH = all four fingertips
 *  CURLED TOGETHER (a soft claw, never one finger out) raking the scratch spot. Every hand is OPEN, a GRIP, a SCRATCH or a REST, blended PER
 *  JOINT (all curls together). NO hand at the crotch, lap or hip-front; every grip at CHEST height or above. Every twist through edge-on goes
 *  through cast.ts `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions: no flips).
 *  Arms never tangle or cross a face (BEAN: the LEFT hand owns the itch reach (frame 0); the RIGHT arm rests along the backrest + owns the
 *  FOLLOW pole; both meet only in the claps, in front of his chest). */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE PARK (local to PARK; shots 1, 2, 4). A leafy city park at golden hour (the lawn / path top GROUND_Y). The gravel PATH runs along x in
 *  front of the benches (z PATH_Z0..PATH_Z1). BENCH A (BEAN's): a classic wooden slat bench with cast-iron ends, facing +z (the lens), its
 *  SEAT front-centre at BENCH_A_C, BENCH_LEN long (x), the seat top SEAT_Y, SEAT_D deep (z BENCH_A_C[2] - SEAT_D .. BENCH_A_C[2]), the
 *  backrest's top rail at BACK_RAIL (y BACK_RAIL_Y, z BACK_RAIL_Z: BEAN's resting RIGHT forearm lies along it), the cast-iron ARMRESTS at both
 *  ends (top ARMREST_Y). BEAN sits at BEAN_SEAT (his hip centre on the seat), his head at rest ~BEAN_HEAD_SIT. BRAINY (shot 4) stands ON the
 *  right-hand armrest top (BEAN's LEFT side = +x = screen-right): BRAIN_PERCH (his soles). BENCH B (the stranger's, shot 1): the same bench,
 *  diagonal back-right, turned BENCH_B_YAW toward BEAN; THE STRANGER sits at STRANGER_SEAT. THE ROW BENCH (shot 2): a long bench (ROW_LEN)
 *  centred at ROW_C, turned ROW_YAW (rad about y from facing +z: its sitters recede near-left -> far-right in C2row); the five sitters at
 *  ROW_SEATS[0 (far) .. 4 (near)]. LAMP POSTS (visible warm practicals, unlit until the cam pass decides) at PARK_LAMPS. The low sun at
 *  PARK_SUN_BEARING / EL (behind the benches, a touch screen-right: in C1bench between the two heads). */
export const PATH_Z0 = 0.35, PATH_Z1 = 2.2;
export const BENCH_A_C: V3 = [0, GROUND_Y, 0.15], BENCH_LEN = 1.5, SEAT_Y = 0.45, SEAT_D = 0.45, ARMREST_Y = 0.66;
export const BACK_RAIL_Y = 0.92, BACK_RAIL_Z = -0.32;
export const BEAN_SEAT: V3 = [0.12, SEAT_Y, -0.05], BEAN_HEAD_SIT: V3 = [0.12, 1.18, -0.03];
/** BEAN's card plane z (a seated card, facing the lens; cast) */
export const BEAN_CARD_Z = 0.02;
export const BRAIN_PERCH: V3 = [0.72, ARMREST_Y, -0.05], BRAINY_SC = 0.4;
export const BENCH_B_C: V3 = [1.75, GROUND_Y, -1.35], BENCH_B_YAW = -0.4;
export const STRANGER_SEAT: V3 = [1.72, SEAT_Y, -1.55], STRANGER_SC = 1.02;
export const ROW_C: V3 = [-5.1, GROUND_Y, -1.1], ROW_LEN = 4.7, ROW_YAW = 0.64, ROW_N = 5, ROW_SC = 1.0;
/** the five row sitters' hip centres (far -> near) */
//  (cam pass) 1.0 m apart along the bench (was 0.75: the sitters overlapped in C2row)
export const ROW_SEATS: V3[] = [0, 1, 2, 3, 4].map((i) => [ROW_C[0] + (2 - i) * 0.8, SEAT_Y, ROW_C[2] - (2 - i) * 0.6] as V3);
export const PARK_LAMPS: V3[] = [[-1.6, GROUND_Y, -0.9], [3.4, GROUND_Y, -2.6], [-7.6, GROUND_Y, -1.8]];
export const PARK_SUN_BEARING = 288, PARK_SUN_EL = 5;

/** ITCH HQ (local to BRAIN; shot 3): a cosy ROUND control room inside his skull (floor GROUND_Y, x BR_X0..BR_X1, back wall BR_BACK_Z, front
 *  wall BR_FRONT_Z behind every camera, a domed ceiling peaking at BR_CEIL). THE MONITOR (MONITOR_C, MONITOR_W x MONITOR_H: a chunky retro
 *  screen in a brass bezel high on the back wall: the replay of the stranger scratching; monitorAt). THE "ITCH" SWITCHBOARD (BOARD_C, BOARD_W x
 *  BOARD_H on the back wall, right: a header plate "ITCH" at BOARD_LABEL_C + 6 round-cornered panels (2 x 3) with simple body-part icons:
 *  head, ear, neck, elbow, shoulder, back; boardAt). THE LEVER CONSOLE (CONSOLE_C its foot centre, CONSOLE_W x CONSOLE_D, top CONSOLE_TOP: a
 *  chunky console centre-front with three big red-knobbed levers pivoting at LEVER_P (LEVER_L long, pulled toward the operator) + its front
 *  label plate "SCRATCH!" at CONSOLE_LABEL_C (CONSOLE_LABEL_W x H, facing +z); the OPERATOR stands BEHIND it (OP_L, facing the lens: the
 *  console hides him from the waist down). THE INVESTIGATION LAMP: a big dome lamp on a swing arm from a ceiling pivot LAMP_PIVOT (arm
 *  LAMP_ARM, head LAMP_HEAD_D across): parked folded up under the ceiling, swings DOWN at 445 to aim at the chart (lampAt). THE BODY SCAN chart
 *  (SCAN_C the board centre, SCAN_W x SCAN_H, on a wooden easel, facing +z: a header "BODY SCAN" + a big line drawing of BEAN's ARM (sleeve
 *  rolled to the elbow, the forearm + hand); the stamps land at STAMP_C.bug / .rash (on the arm) and .nothing (diagonally across the whole
 *  chart)); THE DETECTIVE at DET_L (screen-left of the chart), the operator's second spot OP_SCAN_L (screen-right of it). Two small round EYE
 *  WINDOWS high in the back wall (EYE_WIN_C, EYE_WIN_D: the low golden sun + a sky view outside). WORKER_SC the operator's + detective's card
 *  scale. The sun (hq) at BRAIN_SUN_BEARING / EL: through the eye windows. */
export const BR_X0 = -2.8, BR_X1 = 2.6, BR_BACK_Z = -2.0, BR_FRONT_Z = 4.6, BR_CEIL = 4.3;   // (cam pass) the sets' dome peak; the walls run straight to 3.45
// (cam pass) the monitor sits ABOVE the console + the board's left edge and the board drops 0.15, so C3hq holds the monitor + "ITCH" +
// "SCRATCH!" + the operator in one frame at >= 6 %; the console + its levers + the operator move 0.2 right (the board's plate = body's header)
export const MONITOR_C: V3 = [0.55, 2.75, BR_BACK_Z + 0.08], MONITOR_W = 1.25, MONITOR_H = 0.82;
export const BOARD_C: V3 = [1.5, 1.45, BR_BACK_Z + 0.06], BOARD_W = 1.0, BOARD_H = 1.3, BOARD_N = 6;
export const BOARD_LABEL_C: V3 = [1.5, BOARD_C[1] + BOARD_H / 2 + 0.01, BR_BACK_Z + 0.09], BOARD_LABEL_W = 0.96, BOARD_LABEL_H = 0.38;
export const CONSOLE_C: V3 = [0.65, GROUND_Y, -1.0], CONSOLE_W = 1.1, CONSOLE_D = 0.5, CONSOLE_TOP = 0.95;
export const LEVER_P: V3[] = [[0.4, CONSOLE_TOP, -1.0], [0.65, CONSOLE_TOP, -1.0], [0.9, CONSOLE_TOP, -1.0]], LEVER_L = 0.24;
export const CONSOLE_LABEL_C: V3 = [0.65, 0.56, -0.74], CONSOLE_LABEL_W = 0.98, CONSOLE_LABEL_H = 0.36;
export const OP_L: V3 = [0.65, GROUND_Y, -1.45], OP_SCAN_L: V3 = [-0.72, GROUND_Y, -1.2];
export const LAMP_PIVOT: V3 = [-1.0, 3.32, -0.75], LAMP_ARM = 0.95, LAMP_HEAD_D = 0.42;
export const SCAN_C: V3 = [-1.45, 1.38, -1.6], SCAN_W = 0.95, SCAN_H = 1.25;
export const STAMP_C = { bug: [-1.45, 1.52, -1.57] as V3, rash: [-1.45, 1.16, -1.57] as V3, nothing: [-1.45, 1.33, -1.56] as V3 };
export const DET_L: V3 = [-2.12, GROUND_Y, -1.15];
export const EYE_WIN_C: [V3, V3] = [[-1.55, 2.95, BR_BACK_Z], [1.5, 2.95, BR_BACK_Z]], EYE_WIN_D = 0.55;
export const WORKER_SC = 0.72;
export const BRAIN_SUN_BEARING = 272, BRAIN_SUN_EL = 6;

// ---------------- soles / anchors (world) ----------------
const Pk = (x: number, y: number, z: number): V3 => at(PARK, x, y, z);
const Br = (x: number, y: number, z: number): V3 => at(BRAIN, x, y, z);
/** BEAN's seat anchor (world: his hip centre on bench A) in every park shot he is in (1, 4) */
export const beanSeatAt = (_id: number, _t: number): V3 => Pk(...BEAN_SEAT);
/** THE STRANGER's hip centre (world; shot 1) */
export const strangerSeatAt = (_id: number, _t: number): V3 => Pk(...STRANGER_SEAT);
/** a ROW sitter's hip centre (world; shot 2) */
export const rowSeatAt = (i: number): V3 => Pk(...ROW_SEATS[i]);
/** THE OPERATOR's soles (world; shot 3): behind the console until 455, trots to OP_SCAN_L (the chart's right) 455-478 */
export const operatorSoles = (_id: number, t: number): V3 => {
  const u = k1(t * FPS, [[455, 0], [478, 1]]);
  return Br(OP_L[0] + (OP_SCAN_L[0] - OP_L[0]) * u, GROUND_Y, OP_L[2] + (OP_SCAN_L[2] - OP_L[2]) * u);
};
/** THE DETECTIVE's soles (world; shot 3): beside the chart the whole shot (in the dark until the lamp, 445) */
export const detectiveSoles = (_id: number, _t: number): V3 => Br(...DET_L);
/** BRAINY's soles (world; shot 4): on the armrest (BRAIN_PERCH) until 684; 684-694 a hop arc up onto BEAN's head top (BEAN_HEAD_SIT + 0.2 up)
 *  where it sinks into his hair (brainyAt.sink -> 1 = gone) */
export const brainySoles = (_id: number, t: number): V3 => {
  const f = t * FPS, u = clamp01((f - 684) / 8), Hd = BEAN_HEAD_SIT;
  const x = BRAIN_PERCH[0] + (Hd[0] - BRAIN_PERCH[0]) * smooth(u), z = BRAIN_PERCH[2] + (Hd[2] + 0.04 - BRAIN_PERCH[2]) * smooth(u);
  const y = BRAIN_PERCH[1] + (Hd[1] + 0.2 - BRAIN_PERCH[1]) * u + 0.22 * Math.sin(Math.PI * u);
  return Pk(x, y, z);
};

// ---------------- story state (pure functions of (id, t)) ----------------
/** the stranger's scratches (frames) + the ripple hop (frames from the scratch to BEAN's twitch) */
export const SCRATCH_F = [90, 111, 130];
export const RIPPLE_HOP = 6;
/** THE ITCH (itchAt: THE ONE itch-intensity contract for BEAN, global frame time t (s); cast (twitch strength, the strain), fx (the wiggly
 *  ITCH LINES round his head), lightfx (none) and audio (the itch shimmer bed) all read it).
 *  level 0..1: BEAN's itch. 0.35 at frame 0 (= 729: THE LOOP) -> steps up as each ripple LANDS (96 .5, 117 .7, 136 .85) -> 1 at "Feel it yet"
 *  169-208 -> (not BEAN 208-290) -> held 1 through "lights up the itch parts" (ITCH HQ reads it for the board's alarm) -> fades as the
 *  investigation clears him (482 .6, 541 .2, 587 .05) -> ~0 through THE MEME -> creeps back 700-724 to .35 (THE LOOP).
 *  lines 0..1: the itch-line strength round his head (level-driven, loop-safe shimmer: cyc), 0 when < 0.04.
 *  twitch 0..1: a twitch envelope (the ripple landings, the "itchy" twitch 26, two drawings of a loop-safe micro twitch at rest).
 *  hit: the index (0..2) of the ripple that last landed (-1 before 96), hitK its envelope. */
export const itchAt = (t: number) => {
  const f = t * FPS;
  const level = k1(f, [[0, 0.35], [90, 0.35], [96, 0.5], [111, 0.5], [117, 0.7], [130, 0.7], [136, 0.85], [165, 0.85], [172, 1], [445, 1], [482, 0.6],
    [541, 0.2], [587, 0.05], [700, 0.05], [724, 0.35], [729, 0.35]]);
  const hits = SCRATCH_F.map((s, i) => wob(f, s + RIPPLE_HOP, 0.5 + 0.25 * i, 6));
  const hitK = Math.max(...hits), hit = SCRATCH_F.reduce((a, s, i) => (f >= s + RIPPLE_HOP ? i : a), -1);
  const micro = 0.25 * Math.max(0, cycSin(f, 3)) ** 8;   // a loop-safe micro twitch (3 per cycle)
  const lines = level < 0.04 ? 0 : clamp01(level * 1.35) * (0.85 + 0.15 * cycSin(f, 6));
  return { level, lines, twitch: clamp01(Math.max(hitK, wob(f, 26, 0.9, 5), micro * level)), hit, hitK };
};
/** THE ITCH RIPPLES (shot 1): each scratch launches one ripple from the stranger's scratch spot to BEAN's head, travelling RIPPLE_HOP frames
 *  (u 0..1 along a soft arc, k its strength 0.6 / 0.8 / 1). from / to are WORLD points (approximate: the stranger's head / elbow / upper back,
 *  BEAN's head at rest); fx re-anchors them to cast's drawn points. Round rings only (never a worm / tube). */
export const rippleAt = (id: number, t: number): { from: V3; to: V3; u: number; k: number }[] => {
  if (id !== 1) return [];
  const f = t * FPS, S = STRANGER_SEAT, out: { from: V3; to: V3; u: number; k: number }[] = [];
  const spots: V3[] = [Pk(S[0] + 0.05, 1.32, S[2]), Pk(S[0] + 0.3, 1.0, S[2] + 0.05), Pk(S[0] - 0.12, 1.08, S[2] - 0.05)];
  SCRATCH_F.forEach((s, i) => {
    const u = (f - s - 1) / RIPPLE_HOP;
    if (u >= 0 && u <= 1) out.push({ from: spots[i], to: Pk(...BEAN_HEAD_SIT), u, k: 0.6 + 0.2 * i });
  });
  return out;
};
/** THE STRANGER (shot 1; cast_it_chars). part: which scratch ("head" 86-108: his LEFT fingertips at the back of his head; "elbow" 107-128: his
 *  LEFT arm raised + bent (the elbow out at shoulder height), his RIGHT fingertips on the elbow; "back" 126-165: his RIGHT hand OVER his RIGHT
 *  shoulder raking his upper back, the elbow up BESIDE his head (never across his face); "none"), k (0..1 into the pose: reach 4 frames
 *  before the word, release after), stroke (-1..1 the fast scratch stroke ON the spot), bliss (0..1 eyes closed, blissful smile, head tilted
 *  into it), sigh (0..1 the relieved sigh 165-200: arms back along his backrest, a contented melt). Never the belly / hips / legs. */
export const scratchAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { part: "none" as "none" | "head" | "elbow" | "back", k: 0, stroke: 0, bliss: 0, sigh: 0 };
  if (id !== 1) return Z;
  const kh = k1(f, [[86, 0], [90, 1], [104, 1], [108, 0]]), ke = k1(f, [[107, 0], [111, 1], [124, 1], [128, 0]]), kb = k1(f, [[125, 0], [129, 1], [135, 1], [140, 0]]);
  const part = f < 106 ? (kh > 0 ? "head" : "none") : f < 126 ? (ke > 0 ? "elbow" : "none") : kb > 0 ? "back" : "none";
  const k = part === "head" ? kh : part === "elbow" ? ke : part === "back" ? kb : 0;
  const stroke = strokeAt(f, 90, 106) + strokeAt(f, 111, 126) + strokeAt(f, 129, 138, 6);
  return { part: part as "none" | "head" | "elbow" | "back", k, stroke, bliss: k1(f, [[88, 0], [93, 1], [200, 1]]), sigh: k1(f, [[163, 0], [172, 1]]) };
};
/** BEAN in shot 1 (THE HOOK; values at 0 == endAt(4) at 729). stare (0..1 the twitchy SUSPICIOUS stare straight at the lens: one eye
 *  narrowed, the other wide, brows knotted, a tight wobbly mouth: 1 at 0-46), reach (0..1 his LEFT hand FROZEN mid-reach toward the back of his
 *  head: elbow out at head height, fingers curled a hair from his hair (never touching, never across his face): 1 at 0-40, lowered 40-56 at
 *  head / chest height), fold (0..1 arms folded HIGH on his chest 52-62, held to 160; his RIGHT arm leaves the backrest for it), look (0 = the
 *  lens .. 1 = the stranger, screen-right: ON "watch" 54-60), smug (0..1 a smug "watch this" smirk 56-88), jolt (0..1 the twitch on each ripple
 *  landing: itchAt.hitK), resist (0..1 STRAINING 160-208: arms unfolded, BOTH FISTS clenched in front of his CHEST, trembling, cheeks puffed,
 *  a sweat bead), eyeTwitch (-1 / +1 two-drawing alternation of one eye at 4 Hz 169-208, else 0), creep (0..1 his LEFT hand creeps up toward
 *  his head 200-208, at chest -> head height). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { stare: 0, reach: 0, fold: 0, look: 0, smug: 0, jolt: 0, resist: 0, eyeTwitch: 0, creep: 0 };
  if (id !== 1) return Z;
  return {
    stare: 1 - k1(f, [[46, 0], [56, 1]]), reach: 1 - k1(f, [[40, 0], [56, 1]]), fold: k1(f, [[52, 0], [62, 1], [158, 1], [166, 0]]), look: k1(f, [[54, 0], [60, 1]]),
    smug: k1(f, [[56, 0], [62, 1], [84, 1], [90, 0]]), jolt: itchAt(t).hitK, resist: k1(f, [[160, 0], [168, 1]]),
    eyeTwitch: f >= 169 && f < 208 ? (Math.floor((f - 169) / 4) % 2 ? 1 : -1) : 0, creep: k1(f, [[200, 0], [208, 1]]),
  };
};
/** THE DOMINO ROW (shot 2; cast_it_chars; i = 0 far .. 4 near). DOMINO_F: when each sitter catches the itch (210 head, 222 arm, 227 NECK on
 *  "contagious", 238 head); the nearest (4) YAWNS instead ON "yawning" 255, and 3 catches the yawn 270-284. scratch (0..1 into the scratch
 *  pose), part ("head" | "arm" | "neck"; the arm = the OTHER upper arm, at chest / shoulder height), stroke (-1..1), bliss (0..1), yawn (0..1
 *  the round "O" yawn: eyes squeezed, head back, NO tongue, NO hands at the face), startle (envelope: the ripple landing on him). */
export const DOMINO_F = [210, 222, 227, 238, 255];
export const DOMINO_PART: ("head" | "arm" | "neck" | "yawn")[] = ["head", "arm", "neck", "head", "yawn"];
export const dominoAt = (i: number, t: number) => {
  const f = t * FPS, s = DOMINO_F[i], part = DOMINO_PART[i];
  const Z = { part, scratch: 0, stroke: 0, bliss: 0, yawn: 0, startle: wob(f, s, 1, 4) };
  if (part === "yawn") return { ...Z, yawn: k1(f, [[249, 0], [255, 1], [268, 1], [276, 0]]) };
  const scratch = k1(f, [[s - 3, 0], [s, 1], [s + 24, 1], [s + 30, 0.55], [290, 0.55]]);
  const yawn = i === 3 ? 0.7 * k1(f, [[268, 0], [273, 1], [280, 1], [286, 0]]) : 0;
  return { ...Z, scratch: scratch * (1 - yawn), stroke: strokeAt(f, s, 290, 5 + i * 0.4), bliss: k1(f, [[s, 0], [s + 4, 1]]), yawn };
};
/** the ROW ripples (shot 2): from sitter i's head to sitter i+1's head, arriving ON DOMINO_F[i + 1] (5 frames of travel; round rings) */
export const rowRippleAt = (id: number, t: number): { from: V3; to: V3; u: number; k: number }[] => {
  if (id !== 2) return [];
  const f = t * FPS, out: { from: V3; to: V3; u: number; k: number }[] = [];
  for (let i = 0; i < ROW_N - 1; i++) {
    const u = (f - (DOMINO_F[i + 1] - 5)) / 5;
    if (u >= 0 && u <= 1) out.push({ from: at(rowSeatAt(i), 0, 0.73, 0), to: at(rowSeatAt(i + 1), 0, 0.73, 0), u, k: 0.8 });
  }
  return out;
};
/** THE MONITOR (shot 3; body draws its screen: a cartoon replay of the stranger scratching his head on a park-green ground). on (0..1 the
 *  power-on 290-296: a bright line opening to the picture, scan lines), ph (the replay's scratch stroke -1..1, continuous), zoom (0..1 the
 *  replay zooms into the scratching hand ON "scratch" 314-320), glow (0..1 the screen glow: 1 in hq, 0.45 after the turn: the replay PAUSED on a
 *  frozen frame with a pause icon (two bars, no text)), paused (0/1 from 445). */
export const monitorAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { on: 0, ph: 0, zoom: 0, glow: 0, paused: 0 };
  const paused = f >= 445 ? 1 : 0, ff = paused ? 445 : f;
  return { on: k1(f, [[290, 0], [296, 1]]), ph: Math.sin((ff / 5) * Math.PI * 2), zoom: k1(f, [[314, 0], [320, 1]]), glow: 1 - 0.55 * k1(f, [[445, 0], [451, 1]]), paused };
};
/** THE "ITCH" SWITCHBOARD (shot 3; body). BOARD_F: the 6 panels light in order (331, 340, 349, 361, 370, 378: "lights up the itch parts of your
 *  brain"). lit (0..6, fractional: panel j is lit by clamp01(lit - j); each eases on over 3 frames with a flash), label (0..1 the "ITCH" header
 *  plate glows ON 349, >= 6 %), flash (envelope on each panel), alarm (0..1 from 378: the whole board PULSES warm red-orange through the pause
 *  (a slow 1.5 Hz swell, never a strobe)), dim (0..1 after the turn: the board dims to embers 445-453). */
export const BOARD_F = [331, 340, 349, 361, 370, 378];
export const boardAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { lit: 0, label: 0, flash: 0, alarm: 0, dim: 0 };
  const lit = BOARD_F.reduce((a, b) => a + clamp01((f - b) / 3), 0), dim = k1(f, [[445, 0], [453, 1]]);
  return { lit, label: k1(f, [[347, 0], [350, 1]]), flash: Math.max(...BOARD_F.map((b) => wob(f, b, 1, 5))),
    alarm: (1 - dim) * k1(f, [[378, 0], [384, 1]]) * (0.6 + 0.4 * Math.sin(((f - 378) / 20) * Math.PI * 2)), dim };
};
/** THE "SCRATCH!" LEVERS (shot 3; body draws them on the console, cast's operator grips their knobs: leverKnobAt in body). LEVER_F: [frame,
 *  lever index] each yank (the lever snaps DOWN toward him in 3 frames, springs back up over 6): pull[3] (0..1 each lever's pull), frantic (0..1
 *  384-440), frozen (0/1 from 445: a lever stuck half down, his hands frozen on it). */
export const LEVER_F: [number, number][] = [[384, 0], [393, 2], [401, 0], [409, 2], [416, 0], [423, 2], [430, 0], [437, 2]];   // (QA A1) two pull cords, hands alternate
export const leverAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { pull: [0, 0, 0], frantic: 0, frozen: 0, last: -1 };
  const pull = [0, 0, 0];
  let last = -1;
  for (const [s, j] of LEVER_F) {
    if (f >= s - 3) last = j;
    const p = f < s - 3 ? 0 : f < s ? (f - s + 3) / 3 : Math.max(0, 1 - (f - s) / 6);
    pull[j] = Math.max(pull[j], smooth(p));
  }
  const frozen = f >= 444 ? 1 : 0;
  if (frozen) pull[2] = 0.5;
  return { pull, frantic: k1(f, [[382, 0], [386, 1], [440, 1], [444, 0]]), frozen, last: frozen ? 2 : last };
};
/** THE INVESTIGATION LAMP (shot 3; body draws it, lightfx its cone + pool). swing (0..~1.08: 0 = PARKED folded up under the ceiling; swings
 *  DOWN on its arm 445-451 with a spring overshoot to aim at the chart), on (0..1 the bulb: clicks on 447-449 (one soft 2-frame flicker, never
 *  a strobe)), sway (rad: a small decaying pendulum after the swing). */
export const lampAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { swing: 0, on: 0, sway: 0 };
  return { swing: f < 445 ? 0 : Math.min(1.08, spring(f, 445, 0.6, 4)), on: f < 447 ? 0 : f < 449 ? 0.55 : 1, sway: f < 451 ? 0 : 0.06 * Math.exp(-(f - 451) / 25) * Math.sin((f - 451) * 0.18) };
};
/** THE BODY SCAN (shot 3; body draws the chart + the stamp imprints). lit (= lampAt.on: the chart is dark until the lamp), header (0..1 "BODY
 *  SCAN" readable once lit), lens (0..1 where the detective's magnifier is along the drawn arm: shoulder 0 -> hand 1; 482-494 sweeping down,
 *  506-516 lower), stamps: bug / rash / nothing = slamAt (0 = not yet; lands ON 496 / 518 / 541, red ink, >= 6 %: "NOTHING" the biggest,
 *  diagonal across the chart). */
export const STAMP_F = { bug: 496, rash: 518, nothing: 541 };
export const scanAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { lit: 0, header: 0, lens: 0, bug: 0, rash: 0, nothing: 0 };
  return { lit: lampAt(id, t).on, header: k1(f, [[447, 0], [451, 1]]), lens: k1(f, [[482, 0.95], [494, 0.6], [506, 0.6], [516, 0.95]]),
    bug: slamAt(f, STAMP_F.bug), rash: slamAt(f, STAMP_F.rash), nothing: slamAt(f, STAMP_F.nothing) };
};
/** THE OPERATOR (shot 3; cast_it_chars; operatorSoles). watch (0..1 290-330 staring up at the monitor, eyes wide, mouth a little "o"), gasp
 *  (envelope ON each BOARD_F panel), pull (0..1 both hands on the knob of leverAt.last: yanking it 384-440, frantic bounce, sweat), frozen
 *  (0..1 445-455: frozen mid-pull, eyes snapped to the lamp), trot (0..1 the trot to the chart 455-478, hands at chest height, the STAMP
 *  picked up from the console top on the way (460)), stamp (0..1 the stamp held up at shoulder height 478+ ; slam = the envelope of each SLAM
 *  ON 496 / 518 / 541: his RIGHT hand brings the stamp down onto the chart at STAMP_C, at chest height), shrug (0..1 550-575). */
export const operatorAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { watch: 0, gasp: 0, pull: 0, frozen: 0, trot: 0, stamp: 0, slam: 0, slamAt: "" as "" | "bug" | "rash" | "nothing", shrug: 0 };
  if (id !== 3) return Z;
  const slams = (["bug", "rash", "nothing"] as const).map((k) => ({ k, v: k1(f, [[STAMP_F[k] - 6, 0], [STAMP_F[k] - 2, 1], [STAMP_F[k], 0]]) }));   // (QA A4) contact 2 frames early, lifted clear ON the word
  const S = slams.reduce((a, b) => (b.v > a.v ? b : a));
  return {
    ...Z, watch: k1(f, [[290, 0], [295, 1], [326, 1], [332, 0]]), gasp: Math.max(...BOARD_F.map((b) => wob(f, b, 1, 6))), pull: k1(f, [[378, 0], [383, 1], [444, 1], [452, 0]]),
    frozen: k1(f, [[444, 0], [446, 1], [452, 1], [456, 0]]), trot: k1(f, [[455, 0], [478, 1]]), stamp: k1(f, [[460, 0], [466, 1]]), slam: S.v, slamAt: S.v > 0 ? S.k : "",
    shrug: k1(f, [[550, 0], [556, 1], [575, 1], [582, 0]]),
  };
};
/** THE DETECTIVE (shot 3; cast_it_chars; detectiveSoles). dark (1 -> 0: in near-black shadow until the lamp clicks on 447-451: a dark
 *  silhouette, never invisible), folded (0..1 arms folded HIGH on his chest until 458), lens (0..1 the big round MAGNIFIER up in his LEFT hand
 *  (screen-right, the chart side) at chest / shoulder height 458-468; its glass centre tracks scanAt.lens on the chart's arm 482-540; lowered
 *  550-556), nod (envelope ON each stamp: a grim nod), shrug (0..1 both palms up at chest height 550-575), squint (0..1 the inspecting squint
 *  482-540). */
export const detectiveAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { dark: 0, folded: 0, lens: 0, nod: 0, shrug: 0, squint: 0 };
  return { dark: 1 - k1(f, [[447, 0], [451, 1]]), folded: 1 - k1(f, [[456, 0], [462, 1]]), lens: k1(f, [[458, 0], [468, 1], [548, 1], [556, 0]]),
    nod: Math.max(...Object.values(STAMP_F).map((s) => wob(f, s + 1, 1, 6))), shrug: k1(f, [[550, 0], [556, 1], [575, 1], [582, 0]]), squint: k1(f, [[480, 0], [484, 1], [540, 1], [546, 0]]) };
};
/** THE MEME "THE SLOW CLAP" (shot 4, 587-637; see the header). meme (0..1 on 589-597, held to 637, off by 642), turn (0..1 his head turns
 *  3/4 toward Brainy, screen-right, 589-597; back to the lens 637-645), lids (0..1 heavy half-lidded flat eyes), clap (0..1: 0 = hands apart
 *  (~0.25 m) in front of his chest, 1 = palms together: meets ON each CLAP_F with a slow, deliberate wind-up), clapK (envelope ON each clap:
 *  fx's little clap ticks), flat (0..1 the dead-flat mouth line). His hands stay in front of his CHEST the whole time (no lap, no belly). */
export const CLAP_F = [604, 614, 621];
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { meme: 0, turn: 0, lids: 0, clap: 0, clapK: 0, flat: 0 };
  const meme = k1(f, [[589, 0], [597, 1], [637, 1], [642, 0]]);
  let clap = 0;
  for (const c of CLAP_F) clap = Math.max(clap, k1(f, [[c - 6, 0], [c, 1], [c + 3, 0]]));
  return { meme, turn: k1(f, [[589, 0], [597, 1], [637, 1], [645, 0]]), lids: meme, clap: clap * k1(f, [[596, 0], [599, 1]]), clapK: Math.max(...CLAP_F.map((c) => wob(f, c, 1, 4))), flat: meme };
};
/** BRAINY (shot 4; cast_it_chars; brainySoles). whistle (0..1 590-637: a small round pucker, eyes rolled up to the sky, swaying; fx's music
 *  notes float up from the pucker on notePh), notePh (0..1 continuous), feather (0..1 the tiny white FEATHER held behind its back in both
 *  hands, the plume peeking out over one shoulder, wiggling: 1 to 684), sweat (0..1 a sweat drop 621-640), wave (0..1 a small sheepish open-
 *  palm wave 646-664 at its shoulder height), hop (0..1 684-694: the hop up onto BEAN's head), sink (0..1 690-694: it sinks into his hair:
 *  the card shrinks to 0 uniformly (never a pop); 1 = gone). */
export const brainyAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { whistle: 0, notePh: 0, feather: 0, sweat: 0, wave: 0, hop: 0, sink: 1 };
  return { whistle: k1(f, [[589, 0], [593, 1], [634, 1], [640, 0]]), notePh: ((f - 589) / 22) % 1, feather: 1 - k1(f, [[684, 0], [688, 1]]), sweat: k1(f, [[621, 0], [624, 1], [636, 1], [642, 0]]),
    wave: k1(f, [[646, 0], [650, 1], [660, 1], [664, 0]]), hop: k1(f, [[684, 0], [692, 1]]), sink: k1(f, [[690, 0], [694, 1]]) };
};
/** FOLLOW + THE LOOP (shot 4). sign (0..1.06 the FOLLOW sign up in his RIGHT fist: the pole at chest height, the board beside his head
 *  SCREEN-LEFT (never across his face; Brainy is screen-right): rises 638-643; 0 from 698), grin (0..1 a proud grin 638-690), poof (0..1 the
 *  WHOLE sign + pole shrink uniformly into puffs 690-698), settle (0..1 his right arm back along the backrest 698-708, travelling at chest
 *  height), reach (0..1 his LEFT hand rises to frame 0's FROZEN MID-REACH 704-722), stare (0..1 the suspicious stare at the lens 706-718).
 *  THE LOOP rule: at 729 every value equals hookAt at 0 (stare 1, reach 1, fold 0, look 0) + itchAt(729) == itchAt(0) and the camera is
 *  C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, poof: 0, settle: 0, reach: 0, stare: 0 };
  if (id !== 4) return Z;
  return {
    sign: f < 638 || f >= 698 ? 0 : k1(f, [[638, 0], [641, 1.06], [643, 1]]), grin: k1(f, [[638, 0], [643, 1], [686, 1], [694, 0]]), poof: k1(f, [[690, 0], [698, 1]]),
    settle: k1(f, [[698, 0], [708, 1]]), reach: k1(f, [[704, 0], [722, 1]]), stare: k1(f, [[706, 0], [718, 1]]),
  };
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
/** "Contagious Itch"'s things. BEAN: a TEAL long-sleeved sweatshirt (ribbed cuffs at the wrists), dark-blue jeans, white sneakers; the same
 *  head (skin, messy brown hair, red nose). THE STRANGER: a mustard cable-knit jumper, brown cords, a green beanie, round glasses. THE ROW:
 *  five generic sitters (rowA..rowE jumper / hoodie colours). THE PARK: a warm green lawn, a pale gravel path, honey-wood slat benches with
 *  dark-green cast-iron ends, plane trees, black lamp posts with warm lanterns, a hazy skyline; golden hour. THE ITCH RIPPLES: round wobbly
 *  rings in a hot itch-pink + a yellow spark; THE ITCH LINES: short zigzag ticks in itch-pink with an ink edge. ITCH HQ: warm plum quilted
 *  walls with brass trim (cute, never anatomical: no brain folds, no veins), a wood floor + a round rug, a brass-bezelled monitor (a park-green
 *  replay), the switchboard (a dark-teal board, cream panels that light warm orange, the "ITCH" header cream with red letters), a cream
 *  console with RED lever knobs + the "SCRATCH!" plate (cream, red letters), the investigation lamp (a dark-green dome, a brass arm, a warm
 *  white bulb), the BODY SCAN chart (cream paper on a wooden easel, ink arm drawing, the header in ink), the stamps RED ink. THE OPERATOR:
 *  an orange boiler suit + a black headset. THE DETECTIVE: a tan trench coat, a brown hat, a brass-rimmed magnifier. BRAINY: bubblegum pink,
 *  darker pink grooves, white feather. The FOLLOW sign = the pink pill. */
export const IT_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", sweat: "#2ab0a8", sweatDk: "#1a8078", cuff: "#1e9088", jeans: "#3a5a9a", shoe: "#f8f8f4", ink: "#241726",
  sweatDrop: "#bfe8ff",
  strJumper: "#e8b03a", strJumperDk: "#b8801a", strCords: "#8a5a3a", strBeanie: "#3a9a5a", strGlasses: "#241726",
  rowA: "#e05a6a", rowB: "#5a7ad8", rowC: "#8ac04a", rowD: "#b878d8", rowE: "#f08a3a", rowHat: "#3a3a5a",
  lawn: "#7cc04a", lawnDk: "#3e8a3a", path: "#e8d8b8", pathDk: "#c8b090", bench: "#c8945a", benchDk: "#8a5a32", iron: "#2a4a3a", tree: "#4a8a4a",
  treeDk: "#2a5a3a", trunk: "#8a6a5a", lampPost: "#2a2a34", lantern: "#ffd890", skyline: "#c8a8c8", sun: "#ffd890",
  itch: "#ff5a9a", itchHi: "#ffb0d0", spark: "#fff27a",
  hqWall: "#8a4a7a", hqWallDk: "#5a2e52", hqTrim: "#d8a83a", hqFloor: "#b8844a", hqRug: "#3ab0a0",
  bezel: "#d8a83a", screen: "#1a2a24", replay: "#7cc04a", board: "#1e4a4a", panel: "#fff4dc", panelLit: "#ffb83a", panelHot: "#ff6a3a",
  plate: "#fff4dc", plateInk: "#e0242a", console: "#f4ecd8", consoleDk: "#c8b89a", knob: "#e0242a", leverRod: "#8a94a8",
  lamp: "#2a5a3a", lampArm: "#d8a83a", bulb: "#fff4d8", chart: "#fff8ec", chartInk: "#241726", easel: "#b8844a", stamp: "#e0242a",
  opSuit: "#ff8a2a", opSuitDk: "#c85a1a", headset: "#241726", detCoat: "#c8a070", detCoatDk: "#9a7a4a", detHat: "#6a4a3a", lensRim: "#d8a83a", lensGlass: "#e8f6ff",
  brainy: "#ff9ac8", brainyDk: "#e06a9a", feather: "#ffffff", note: "#241726",
  bubble: "#ffffff", bubbleInk: "#241726", check: "#2aa84a",
  follow: "#ff4a6a", followText: "#ffffff",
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
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// you're 0 about 8 to 15 feel 18 ITCHY 26 just 50 WATCH 58 | (glide 62-84) SCRATCH 90 SCRATCH 111 SCRATCH 130 | (glide 140-160) FEEL 169 it
// 177 YET 180 | ITCHING 208 (HARD CUT, THE DOMINO ROW) is 222 CONTAGIOUS 227 like 247 YAWNING 255 | JUST 290 (HARD CUT, ITCH HQ) SEEING 297
// someone 306 SCRATCH 318 LIGHTS 331 UP 340 the 344 ITCH 349 PARTS 361 of 370 your 373 BRAIN 378 | [THE PAUSE 391-445: the levers; glide
// 410-436] NOW 445 the 452 weird 455 part 463 | (glide 455-478) there's 482 no 491 BUG 496 NO 512 RASH 518 NOTHING 541 TOUCHED 550 YOU 559 |
// YOUR 587 (HARD CUT, THE PARK: THE MEME) BRAIN 594 MADE 604 the 610 ITCH 614 UP 621 | FOLLOW 638 for 648 more 653 weird 660 body 670 FACTS 679
// | THE LOOP glide 694-718 -> C1hook -> frame 0.
// ---- shots 1 + 2 + 4: THE PARK (the watermark corner = plain sky / far foliage) ----
// C1hook: frame 0 + THE LOOP's landing: BEAN BIG + CENTRED on bench A, face below HOOK_CLEAR_Y .37 (the look point HIGH so his head sits in
// the lower-middle), the frozen reaching hand + the itch lines in frame; the stranger OUT of frame (never cropped); the sun disc OFF frame
// (screen-right of it: PARK_SUN_BEARING), under the hook text only sky / soft foliage
const C1hook = (f: number) => K(f, Pk(0.12, 1.3, 2.0), Pk(0.12, 1.34, -0.1), 40);
// C1bench (84-140): BEAN screen-left (whole, seated), the stranger whole on bench B diagonal back-right, THE SUN DISC low between their heads;
// the ripples travel right -> left
const C1bench = (f: number, d = 0) => K(f, Pk(-0.75, 1.25, 3.0 - 0.0004 * d), Pk(0.95, 0.98, -0.75), 44);
// C1feel (160-208): closer on BEAN straining (fists at chest), the stranger smaller + whole behind-right
const C1feel = (f: number, d = 0) => K(f, Pk(0.0, 1.22, 2.05 - 0.0004 * d), Pk(0.15, 1.02, -0.3), 42);
// C2row (208-290): THE DOMINO ROW: five sitters receding near-left -> far-right, every head clear of the next (never stacked)
const C2row = (f: number, d = 0) => K(f, Pk(-7.2, 1.35, 4.7 - 0.0004 * d), Pk(-5.5, 0.85, -0.9), 52);
// C4meme (587-694): BEAN + BRAINY on the armrest screen-right (both whole, faces big), the clap at his chest; FOLLOW 638 beside his head
// screen-left (room on the left)
const C4meme = (f: number, d = 0) => K(f, Pk(0.08, 1.24, 3.5 - 0.0004 * d), Pk(0.16, 1.0, -0.1), 42);
// ---- shot 3: ITCH HQ (the watermark corner = plain wall / ceiling) ----
// C3hq (290-410): the MONITOR (top) + the "ITCH" SWITCHBOARD (right) + the console "SCRATCH!" + the operator (bottom) in one frame
const C3hq = (f: number, d = 0) => K(f, Br(1.0, 1.85, 2.9 - 0.0004 * d), Br(1.0, 1.72, -1.6), 50);
// C3turn (436-455): THE TURN: the lamp (top-left, parked -> swinging down), the dark chart + the detective (left), the console + the frozen
// operator (right): cause + effect in one frame ON 445
const C3turn = (f: number, d = 0) => K(f, Br(-1.85, 1.8, 2.58 - 0.0004 * d), Br(-1.8, 1.72, -1.6), 46);
// C3scan (478-587): the BODY SCAN chart centred ("BODY SCAN", "NO BUG", "NO RASH", "NOTHING" >= 6 %), the detective screen-left, the
// operator screen-right, the lamp head at the top
const C3scan = (f: number, d = 0) => K(f, Br(-1.42, 1.4, 1.75 - 0.0004 * d), Br(-1.42, 1.3, -1.45), 48);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(62), C1bench(84), C1bench(140, 56), C1feel(160), C1feel(208, 48)],
  2: [C2row(208), C2row(290, 82)],
  3: [C3hq(290), C3hq(410, 120), C3turn(436), C3turn(455, 19), C3scan(478), C3scan(587, 109)],
  4: [C4meme(587), C4meme(694, 107), C1hook(718), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
// (cam pass) THE PAUSE glide 410-436 C3hq -> C3turn CRANES UP over the room mid-way (the eye window + the lamp bracket pass BELOW the
// watermark band: the top-left corner shows only the plain dome), landing on C3turn by 436
export const RIDE: Record<number, Path[]> = {
  3: [{ k: [C3hq(410, 120), K(424, Br(-1.45, 2.75, 2.7), Br(-1.45, 2.55, -1.6), 48), C3turn(436)], rest: [true, true] }],
};
/** camera shakes: [frame, amplitude] (THE LAMP CLUNK 445, THE STAMP SLAMS 496 / 518 / 541). Never at the loop. */
const KICKS: [number, number][] = [[445, 0.0008], [496, 0.0012], [518, 0.0012], [541, 0.0016]];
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
const pathAt = (Q: Path, f: number): Cam => {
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
  const c: Cam = Q ? pathAt(Q, f) : camKey(CAMS[id], f);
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
// (728 == 0); steps only on the cuts. The close-ups a touch more.
const DOFK: [number, number][] = [[0, 0.035], [62, 0.035], [84, 0.03], [140, 0.03], [160, 0.035], [207, 0.035], [208, 0.03], [289, 0.03],
  [290, 0.03], [586, 0.03], [587, 0.035], [694, 0.035], [718, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
