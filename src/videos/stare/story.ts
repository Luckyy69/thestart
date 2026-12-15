// "Someone Staring" (SOMEONE IS STARING AT YOU: that feeling of being watched is your brain GUESSING: when it can't tell where someone is
// looking, it just ASSUMES they're looking at YOU; the blurrier the eyes, the more people say "they're staring at me". THE TWIST: your
// brain would rather be WRONG than MISS A STARE): Bean Stories short, timed to ~/stare-short/voice/words.json (62 words, the last word
// "facts." ends 23.20 s = frame 696; voice.wav 23.37 s; a 0.8 s pause is already in the voice before "Now the weird part" ("me." ends 475 ->
// "Now" 525)). TOTAL 732 frames (24.4 s) = the voice + a ~1.2 s loop tail (the FOLLOW sign POOFs, BEAN settles back into frame 0's frozen
// mid-sip, his eyes slide sideways, the neck tingle creeps back = frame 0). The mix is exactly MIX_SAMPLES = 1171200 samples at 48 kHz.
// THE FACT (SCRIPT.md): Mareschal I, Calder AJ & Clifford CWG, "Humans have an expectation that gaze is directed toward them", Current
// Biology 2013: when gaze direction is uncertain, people are biased to judge it as directed at THEMSELVES; adding noise / blur to the eyes
// INCREASED "looking at me" answers. Why (their suggestion): missing a real stare costs more than a false alarm (Clifford & Palmer, Front
// Psychol 2018).
//
// ===================== THE CHANNEL UPDATE (user-approved standard; ninth use after "Home Smell", "Foot Six", "Face Glow", "Earworm", "Buzz",
// "Name Gone", "Body Alarm", "Contagious Itch") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Stare.tsx exactly like itch): "SOMEONE IS / STARING AT / YOU" ("YOU"
//   yellow), white with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band
//   (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM 0.345 of the frame height), eases out by HOOK_OUT 75, the key word punches on "you." 39
//   (HOOK_PULSE). FRAME 0's composition leaves room for it: BEAN's face, his cup and the neck-tingle core sit BELOW HOOK_CLEAR_Y 0.37 in
//   C1hook from 0 to 75; nothing important (a face, the sun, the statue, a bright sign) under the letters. Captions OFF 0-50 (CAP_OFF).
// 2 SHORT: 24.4 s, 5 shots, 4 hard cuts (96, 306, 525, 570), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You feel someone staring at you. Right now."), ONE explanation (that's your brain GUESSING: GAZE HQ
//   inside his head: the GAZE-O-METER dial can't decide ("?"), the far stranger in sunglasses is unreadable, so the nervous GUARD just
//   slams the button and the needle SNAPS to "AT ME!"; THE LAB: scientists showed faces with blurrier and blurrier eyes, and the testers
//   slammed "at me" more and more), ONE twist ("Now the weird part": THE ALARM BEACON spins on, the guard panics at every vague shape: a
//   coat rack, a pigeon, a poster), the peak ("Your brain would rather be WRONG than MISS A STARE": THE MEME, BEAN spins round to confront
//   the starer: it's a STATUE), the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("staring" 24, "Right now" 66-74, "guessing" 115, "looking" 189,
//   "assumes they're looking at you" 241-271, "blurrier" 364, "eyes" 382, "they're staring at me" 443-465, "Now" 525, "wrong" 601, "miss a
//   stare" 614-623, "Follow" 643): glides >= 18 frames, eased, never a whip, never through a wall / prop / character + 4 HARD CUTS (96
//   "That's" INTO HIS HEAD: GAZE HQ; 306 "Scientists" THE LAB; 525 "Now" back in GAZE HQ: THE TURN; 570 "Your brain" THE PLAZA: THE MEME) +
//   THE LOOP (731 flows into 0: C5meme glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE PLAZA "golden" (shots 1 + 5 = THE LOOP: a sunny cartoon town plaza + café terrace
//   at golden hour: the LOW sun behind the statue (PLAZA_SUN_BEARING / EL): warm rims, long shadows toward the lens, blue shade on the
//   fronts, haze + motes; THE SUN DISC in frame in C5meme, low beside the statue (never behind the hook letters, never in the watermark
//   corner)) -> GAZE HQ "hq" (96-306: a cosy round security office inside his skull: the low sun through his two big round EYE WINDOWS (the
//   plaza outside), the dial's warm backlight, a desk lamp) -> THE LAB "lab" (306-525: a bright clean lab, the low sun through tall windows:
//   long warm floor beams, blue shade) -> **THE TURN "Now the weird part" (525, C4alarm STILL): GAZE HQ again: the RED ALARM BEACON above
//   the dial flips up + SPINS ON (525-531): the room drops into COOL BLUE DARK ("alarm", LOOK_RAMPS hq -> alarm 525-533) swept by a soft
//   red rotating glow (FEATHERED, each sweep >= 4 frames, never a strobe). Cause (the beacon spinning on) and effect (the room going dark +
//   red) in ONE frame** -> "golden" (570-732 = frame 0: THE LOOP).
// 4 FACES one feeling per line (frozen, suspicious, eyes sliding sideways / ZAP: eyes pop / the guard: puzzled -> squinting -> shrug ->
//   GASP / the scientist: proud; the testers: eager -> certain / the guard PANICS / THE MEME / proud FOLLOW -> the suspicion creeps back).
//   THE MEME ONLY at the peak (570-642): "THE STARE-DOWN" (memeAt): BEAN SPINS round in his café chair to confront whoever is staring
//   (572-586), finds a blank-eyed garden STATUE with a pigeon on its head (588), and refuses to back down: he LEANS IN nose-to-nose for a
//   STARING CONTEST with the statue: eyes narrowed to suspicious SLITS, one brow cocked sky-high, cheeks puffed, a bead of sweat, not
//   blinking (592-640). New: no earlier short used it (itch = the deadpan slow clap: half-lidded flat eyes at his brain, so ours are SLITS
//   + a cocked brow + a LEAN-IN at a statue, never half-lidded flat; alarm = bed-head reboot; name = the buffering stare (wide, blank: ours
//   are narrowed slits); buzz = the burger call; earworm = the smug chew; glow = the proud nightlight; six = THE SIDE-EYE OF BETRAYAL (NO
//   side-eye here: his head turns WITH the eyes, square on to the statue); smell = the green puffer; pulse = the nope; spare = the
//   shoplifter whistle; mirror = spliced face; float = forced grin + twitch; twonose = deadpan mugshot; swallow = sunglasses; nose =
//   cross-eyes; jaw drops / hands on cheeks / bulging eyes / spinners / birds / rage / tomato red / heart eyes all taken): NOT a side-eye,
//   NOT half-lidded, NOT a jaw drop, NOT a wink.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; here a cosy CORAL LONG-SLEEVED jumper (ribbed
// cuffs at the wrists), cream chinos, brown boots; SEATED on a café chair at a small round café table, a white mug (a blue band, NO logo)
// in BOTH hands at CHEST height); THE GUARD (shots 2 + 4 + a cameo in 5: a tiny BEAN-alike security guard inside his head (the same face +
// hair) in a navy uniform with long sleeves, a peaked cap with a plain gold badge (no text); nervous); THE FAR STRANGER (shot 2, seen
// through the eye windows: a generic bean far across the plaza on a bench, a lime track jacket, a bucket hat, big ROUND DARK SUNGLASSES:
// his gaze is unreadable); THE SCIENTIST (shot 3: a friendly bean in a white lab coat (long sleeves), round glasses, a purple hair bun, a
// flat clipboard); THE TESTERS (shot 3: three generic beans on lab stools, long sleeves, varied hair / skin tones); THE PIGEONS (round,
// cute, lilac-grey: one on the statue's head (5), one on the window ledge (4)); THE STATUE (shot 5, body's: a verdigris-green garden
// statue of a generic bean on a stone plinth, round BLANK eyes (no pupils: cute, never creepy)). No logos, brands, real people or platform
// UI. The FOLLOW sign is the generic pink pill on a pole.
// CHANNEL SAFETY (highest priority; six + glow + earworm + buzz + name + alarm + itch QA lessons): NO hand pose may read as an obscene
// gesture in ANY frame (never a lone upright middle finger; blends + flips included; every arm turn through edge-on uses cast.ts safeTurn +
// shortest-path wrist blends). Points (none planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder
// height. Every hand is OPEN, a GRIP (BEAN's mug, a sign pole, the clipboard, a card edge), a PRESS (a flat palm on a chest-height button),
// a SALUTE / SHADE (a flat hand at the brow) or a REST. Arms SHORT and BENT, with SLEEVES (no long tan arm curves, no stretched forearms:
// clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm). Hands NEVER pass in front of anyone's lower belly, hips or crotch;
// transitions travel at CHEST HEIGHT or above; NO hands in laps (BEAN's mug stays at his CHEST, his elbows may rest on the table edge;
// the testers' buttons are on chest-height pedestals; the guard's button on a chest-height stand on his desk). NOTHING stick- or
// knob-shaped is ever held or gripped at belly / hip height (no levers, handles, magnifiers, telescopes, binoculars, flashlights, batons:
// none planned; the sign poles are gripped at CHEST height). No character directly behind another's hips (the testers sit on a diagonal,
// each clear of the next; the guard stands beside the desk, never behind a sitter). No tube / worm / larva fx (the neck tingle is short
// blunt ZIGZAG ticks + a few standing hairs; the zap a short jagged spark; the spin a few short speed ticks, never a trail). No tongue
// anywhere. No nose-picking. Eyes stay cute cartoon eyes (the blurry card eyes are soft round blobs; the statue's eyes are blank round
// discs; the far stranger's are hidden by round sunglasses). Arms never cross faces (BEAN's mug stays BELOW his chin). Faces are never
// cropped. Signs have poles (NEVER MISS A STARE, FOLLOW). Labels >= 6 % of the frame height and READABLE ON their key word ("?" 115, "AT
// ME!" 271, the lab bar's "AT ME!" 465, "WRONG" 601, "NEVER MISS / A STARE" 614-623, FOLLOW 643): stamps + signs are SETTLED (no scaling,
// no motion) on the key-word frame. No partial words at the frame edges. Slates / labels appear only after the camera LANDS, never over a
// face. No characters entering half-cropped on holds.
// Watermark + captions + the hook text on (Stare.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines
// (the eye-window beams, the lab window beams and the beacon sweep are FEATHERED). No floating box sets (the plaza reaches the horizon:
// facades, rooftops, far hills; GAZE HQ and THE LAB are closed rooms, their windows show a world outside). Every set has a VISIBLE light
// source (THE SUN DISC in C5meme + the café lanterns; the eye windows' low sun + the desk lamp + THE BEACON; the lab windows' low sun).
// World units metres. PLACES (separate world offsets):
//   PLAZA (0,0,0)       THE PLAZA (shots 1 + 5 = THE LOOP): a sunny cartoon town plaza with a café terrace at golden hour: BEAN's café table
//                       at the origin facing +z (the lens), café facades + a striped awning behind, terracotta paving, a fountain far off,
//                       rooftops + far hills under the low sun; THE STATUE on its plinth behind-LEFT of BEAN (screen-left, out of C1hook).
//   BRAIN (1000,0,0)    GAZE HQ (shots 2 + 4): a cosy round security office inside his skull: two BIG round EYE WINDOWS in the back wall
//                       (outside: the far side of the plaza in the low sun + THE FAR STRANGER on a bench), THE GAZE-O-METER dial between
//                       them, THE ALARM BEACON above it, the guard's desk with the big red button (screen-right).
//   LAB (2000,0,0)      THE LAB (shot 3): a bright research lab: the scientist + the face-card easel (screen-left), three testers on stools
//                       with chest-height buttons on a diagonal (screen-right), the big "AT ME!" bar meter on the back wall, tall windows.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 732;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1171200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const PLAZA: V3 = [0, 0, 0];
export const BRAIN: V3 = [1000, 0, 0];
export const LAB: V3 = [2000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = PLAZA;
export const STOP: V3 = PLAZA;

/** THE HOOK TEXT (lead overlay, Stare.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3 lines at
 *  HOOK_SIZE px @1080). BEAN's face, his mug and the neck-tingle core must sit below HOOK_CLEAR_Y in C1hook while it shows (cast + fx + the
 *  cam pass check it). The key word punches on "you." (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["SOMEONE IS", "STARING AT", "*YOU*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.345, HOOK_CLEAR_Y = 0.37, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [39];
/** THE PAUSE (frames, [a, b)): the silence after "...they're staring at me." (ends 475) before "Now the weird part" (525). THE LAB keeps
 *  moving in it (the maxed bar glows, the testers cheer, the scientist nods + writes), then HARD CUT 525 into THE TURN. CAP_OFF = captions
 *  hidden 0-50 (the hook text is up; "You feel someone staring at you." ends 47). */
export const PAUSE: [number, number] = [475, 525];
export const CAP_OFF: [number, number] = [0, 50];
/** THE LOOP grid: 732 = 8 x 91.5 EXACTLY. LOOP_N = 8 whole idle cycles per loop (CYC_P = 91.5 frames = 3.05 s: breathing, awning sway,
 *  motes, the tingle shimmer). Every periodic idle in a looping shot (1, 5) is written as cyc(f, k) (k whole) or is still at 0 and 732. The
 *  AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 22.875 frames = 78.69 BPM, 32 beats per loop = exactly 36600 samples per beat; frame
 *  0 = a downbeat; a double-time suspense tick = 157.38 BPM). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE PLAZA (golden; C1hook STILL 0-40 -> slow push 40-60 -> C1zap STILL 60-96) ----
  you: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN at his café table, BIG, centred, fully in frame, face below the hook
                  //   text, FROZEN STIFF mid-sip: the white mug in BOTH hands at CHEST height (below his chin), shoulders up, his EYES SLID
                  //   hard to SCREEN-LEFT in suspicion (head still facing the lens), brows knotted, a tight little mouth, a SWEAT DROP at his
                  //   temple, HAIR-ON-NECK TINGLE LINES (short zigzag ticks + 3 standing hairs at the side / back of his neck, screen-left).
                  //   Motion from frame 1: the tingle shimmer, breathing, a tiny tremble of the mug (loop-safe)
  staring: 24,    // "You feel someone STARING at you.": ON 24 a PRICKLE: the tingle spikes, the hairs bristle up (stareAt.zap .55), his eyes
  you2: 39,       //   slide even further; "YOU" 39 the hook punches
  right: 66,      // "RIGHT NOW.": (the camera has pushed in to C1zap by 60: his neck + face) ON 66 a TINGLE ZAP shoots up his neck (a short
  now: 74,        //   jagged spark + the hairs SPRING up, stareAt.zap 1): he JOLTS, his eyes POP wide (to the centre), the mug rattles (two
                  //   drawings 66-76, never spills); ON 74 frozen again, eyes creeping back to screen-left -> HARD CUT 96
  // ---- shot 2 GAZE HQ (HARD CUT 96 "That's"; C2dial STILL 96-130 -> glide -> C2view STILL 150-205 -> glide -> C2snap STILL 228-306) ----
  thats: 96,      // "THAT'S your BRAIN (108) GUESSING. (115)": inside his head: GAZE HQ: THE GAZE-O-METER dial between the two big eye windows,
  brain: 108,     //   its needle WOBBLING between "AWAY" and "AT ME!" (dialAt.needle); THE GUARD at his desk (screen-right) looks up at it
  guessing: 115,  //   (a flat hand on the cap top), puzzled; ON "guessing" 115 a big "?" pops up on the dial face (dialAt.q, >= 6 %, settled ON 115)
  when: 148,      // (glide 130-150 -> C2view: framed THROUGH the LEFT EYE WINDOW) "When it can't tell where someone is LOOKING... (189)": far
  looking: 189,   //   across the plaza THE FAR STRANGER sits on a bench in big round dark SUNGLASSES, his head drifting vaguely toward us
                  //   (farAt.yaw): unreadable; the guard leans in screen-right of the window shading his brow with a flat hand (peer); the
                  //   needle swings wide back and forth (seen on the dial's edge); ON 189 the sunglasses GLINT (farAt.glint)
  it2: 231,       // (glide 205-228 -> C2snap: the dial + the guard + the button) "it just ASSUMES (241) they're looking at YOU. (271)": the
  assumes: 241,   //   guard gives up: a big SHRUG (243-252), then SLAMS the big red button on his desk with a flat palm (guardAt.press ON
  you3: 271,      //   258, at chest height); the needle SWINGS 262-270 and SNAPS onto "AT ME!" ON 271 (the red sector lights, "AT ME!" >= 6 %,
                  //   a KICK); the guard GASPS (271-300), hands up at his shoulders -> HARD CUT 306
  // ---- shot 3 THE LAB (HARD CUT 306 "Scientists"; C3cards STILL 306-386 -> glide 386-404 -> C3row STILL 404-525; "lab") ----
  scientists: 306,// "SCIENTISTS TESTED it. (333)": a bright lab: THE SCIENTIST beside a card easel presents with a proud open hand (306-340);
  tested: 322,    //   the first face CARD (crisp cute eyes) on the easel; the three testers wait on their stools (screen-right, partly in frame)
  blurrier: 364,  // "The BLURRIER (364) the EYES, (382)": she FLIPS the cards (CARD_F): card 2 (blurrier eyes) settled ON 364, card 3 (very blurry:
  eyes: 382,      //   soft round blobs, cute) settled ON 382 (the flip finishes 2 frames before each word; her hand on the card's top edge at
                  //   shoulder height)
  more: 405,      // (glide 386-404 -> C3row: the three testers + their buttons + the bar meter) "the MORE PEOPLE (411) SAID: (420)": each tester
  people: 411,    //   SLAMS his chest-height button in turn (BUTTON_F 411 / 420 / 443 / 450 / 461), the "AT ME!" BAR climbs a notch per slam
  said: 420,      //   (barAt.level, a tick)
  theyre2: 443,   // "they're STARING (450) at ME. (465)": ON 465 all three slam TOGETHER, the bar hits the top, its "AT ME!" label FLASHES (>= 6 %);
  staring2: 450,  //   THE PAUSE 475-525: the testers cheer (hands up at shoulder height), the scientist nods + writes on the clipboard (at chest)
  me: 465,
  // ---- shot 4 THE TURN (HARD CUT 525 "Now"; C4alarm STILL 525-570; "hq" -> "alarm" 525-533) ----
  now2: 525,      // "NOW the weird part. (543)": back in GAZE HQ: THE RED ALARM BEACON above the dial flips up + SPINS ON (525-531), the room
  weird: 535,     //   drops to blue dark swept by red; the guard PANICS: at every vague shape that slides into the eye windows (SHAPE_F: a COAT
  part: 543,      //   RACK 530, a PIGEON 541, a POSTER of a face 552) he slams the button and the needle SNAPS to "AT ME!"
  // ---- shot 5 THE MEME + FOLLOW + THE LOOP (HARD CUT 570 "Your brain"; C5meme STILL 570-694 -> glide 694-718 -> C1hook STILL 718-732) ----
  your2: 570,     // "YOUR BRAIN (577) would rather be...": back at the café: BEAN frozen, eyes slid screen-left; ON 572-586 he SPINS round in
  brain2: 577,    //   his chair, mug still in both hands, to CONFRONT the starer behind him (memeAt.spin, a whoosh): it's THE STATUE (588:
  wrong: 601,     //   blank round eyes, a pigeon on its head) -> THE MEME "THE STARE-DOWN": slits, a cocked brow, leaning in nose-to-nose;
                  //   "WRONG" 601: a red stamp "WRONG" SLAMS onto the plinth (settled by 600: stampAt)
  miss: 614,      // "than MISS (614) a STARE. (623)": THE GUARD pops up out of a little hatch in BEAN's hair holding a sign on a pole "NEVER MISS
  stare: 623,     //   / A STARE" (settled by 612, >= 6 %), proud salute (a flat hand at the cap brim); the pigeon coos (605, 625)
  follow: 643,    // "FOLLOW (643) for more weird body FACTS (682).": the guard sinks back into the hatch (636-648); BEAN turns back to the lens
  facts: 682,     //   (634-646), a proud grin, the FOLLOW sign up in his LEFT fist (the pole at chest height, the board beside his head
                  //   SCREEN-RIGHT, never across his face), the mug in his RIGHT hand at chest height
  loop: 690,      // THE LOOP: the sign POOFs (690-698: the WHOLE sign + pole shrink uniformly); his left hand returns to the mug (698-708, at
  sip: 702,       //   chest height); the camera glides back to C1hook (694-718); the suspicion CREEPS BACK: the tingle fades up (700-724), the
                  //   mug rises to frame 0's frozen mid-sip (702-722), his eyes slide to screen-left, the sweat drop returns = frame 0
  end: 732,
} as const;

export type Look = "golden" | "hq" | "lab" | "alarm";
export type Place = "plaza" | "brain" | "lab";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 96, look: "golden", place: "plaza", light: "golden" },   // THE PLAZA: "You feel someone staring at you. Right now." (0-84)
  { id: 2, a: 96, b: 306, look: "hq", place: "brain", light: "golden" },      // GAZE HQ (HARD CUT): "That's your brain guessing ... looking at you." (96-280)
  { id: 3, a: 306, b: 525, look: "lab", place: "lab", light: "golden" },      // THE LAB (HARD CUT): "Scientists tested it ... staring at me." (306-475) + THE PAUSE
  { id: 4, a: 525, b: 570, look: "hq", place: "brain", light: "golden" },     // THE TURN (HARD CUT): "Now the weird part." (525-554); hq -> alarm 525-533
  { id: 5, a: 570, b: 732, look: "golden", place: "plaza", light: "golden" }, // THE MEME + FOLLOW + THE LOOP (HARD CUT): "Your brain would rather ... Follow ..." (570-696)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["hq", "alarm", 525, 533, "brain"],   // THE TURN "Now the weird part": the red alarm beacon flips up + spins on, the room drops to blue dark + red sweeps
];
/** shots that share another shot's (frozen) sun: the plaza shots use the hook's (one world bearing; THE LOOP 5 == 1); THE TURN uses GAZE HQ's */
export const SUN_FROM: Record<number, number> = { 4: 2, 5: 1 };
export const CUTS = [96, 306, 525, 570];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (5) share the hook camera; THE LOOP: endAt at 732 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 5;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every plaza shot */
export const inPlaza = (id: number) => inPlace(id, "plaza");
/** every brain shot (GAZE HQ: 2 + 4) */
export const inBrain = (id: number) => inPlace(id, "brain");
/** the lab shot */
export const inLab = (id: number) => inPlace(id, "lab");
/** (kit compat) */
export const inStop = inPlaza;
export const inPark = inPlaza;
/** which 3D layer Stare.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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

// ---------------- BEAN's BODY CONTRACT (the buzz / name / itch BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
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
 *  ring + little CURLED, the THUMB visible along the side), the hand in 3/4, at chest / shoulder height. A PRESS = a FLAT palm, all four fingers
 *  TOGETHER, on a chest-height button cap. Every hand is OPEN, a GRIP, a PRESS, a SALUTE / SHADE (flat at the brow) or a REST, blended PER
 *  JOINT (all curls together). NO hand at the crotch, lap or hip-front; every grip at CHEST height or above. Every twist through edge-on goes
 *  through cast.ts `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions: no flips).
 *  Arms never tangle or cross a face (BEAN: BOTH hands hold the mug at his chest in shots 1 + 5 (frame 0); for FOLLOW his LEFT hand takes
 *  the pole (the board SCREEN-RIGHT) while his RIGHT keeps the mug; the mug never rises above his chin). */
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

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE PLAZA (local to PLAZA; shots 1 + 5). A sunny cartoon town plaza with a café terrace at golden hour (paving top GROUND_Y). BEAN's CAFÉ
 *  TABLE (a small round bistro table: a marble top TABLE_R round at TABLE_Y on one dark-green cast-iron stem + foot) at TABLE_C, in FRONT of
 *  him (it hides his lap + legs from the front cameras). BEAN's CHAIR (a bistro chair, rattan seat at SEAT_Y, a curved back rail at
 *  CHAIR_BACK_Y) at CHAIR_C, facing +z (the lens). BEAN sits at BEAN_SEAT (his hip centre), his head at rest ~BEAN_HEAD_SIT, his card plane z
 *  BEAN_CARD_Z; his MUG (CUP_D across, CUP_H tall) sits in both hands at CUP_HOLD (frame 0: chest height, below the chin; cast draws it in
 *  his hands). THE STATUE (body's) on its stone plinth behind-LEFT of him (STATUE_C the plinth foot centre, PLINTH_W square, PLINTH_H tall,
 *  turned STATUE_YAW toward BEAN + the C5meme lens; the statue STATUE_H tall on top: its head at STATUE_HEAD, the pigeon perched on it at
 *  PIGEON_PERCH); the "WRONG" stamp lands on the plinth's front face at STAMP_WRONG_C (facing STATUE_YAW). Other café tables (dressing) at
 *  PLAZA_TABLES; the café facade + awning behind at CAFE_Z; lanterns at PLAZA_LAMPS. The low sun at PLAZA_SUN_BEARING / EL: behind the
 *  statue, a touch left (in C5meme: the sun disc low beside the statue; out of C1hook). */
export const TABLE_C: V3 = [0, GROUND_Y, 0.42], TABLE_Y = 0.74, TABLE_R = 0.34;
export const CHAIR_C: V3 = [0, GROUND_Y, -0.12], SEAT_Y = 0.46, CHAIR_BACK_Y = 0.95;
export const BEAN_SEAT: V3 = [0, SEAT_Y, -0.08], BEAN_HEAD_SIT: V3 = [0, 1.18, -0.05];
/** BEAN's card plane z (a seated card, facing the lens; cast) */
export const BEAN_CARD_Z = 0.0;
export const CUP_D = 0.095, CUP_H = 0.1, CUP_HOLD: V3 = [0.0, 0.95, 0.13];
export const STATUE_C: V3 = [-1.45, GROUND_Y, -1.85], PLINTH_W = 0.62, PLINTH_H = 0.95, STATUE_H = 1.15, STATUE_YAW = 0.6;
export const STATUE_HEAD: V3 = [-1.45, PLINTH_H + 0.9, -1.85], PIGEON_PERCH: V3 = [-1.45, PLINTH_H + STATUE_H + 0.02, -1.85];
export const STAMP_WRONG_C: V3 = [-1.45 + 0.32 * Math.sin(0.6), 0.52, -1.85 + 0.32 * Math.cos(0.6)];
export const PLAZA_TABLES: V3[] = [[1.75, GROUND_Y, -1.3], [-2.9, GROUND_Y, 0.2], [2.6, GROUND_Y, 1.0]];
export const CAFE_Z = -3.6;
export const PLAZA_LAMPS: V3[] = [[2.2, GROUND_Y, -2.4], [-3.4, GROUND_Y, -3.0]];
export const PLAZA_SUN_BEARING = 240, PLAZA_SUN_EL = 6;

/** GAZE HQ (local to BRAIN; shots 2 + 4): a cosy ROUND security office inside his skull (floor GROUND_Y, x BR_X0..BR_X1, back wall
 *  BR_BACK_Z = the inside of his FACE, front wall BR_FRONT_Z behind every camera, a domed ceiling peaking at BR_CEIL). TWO BIG round EYE
 *  WINDOWS in the back wall (EYE_WIN_C, EYE_WIN_D: brass rims, open glass): OUTSIDE (z < BR_BACK_Z) THE VIEW: the far side of the plaza in the
 *  low sun, its ground raised to VIEW_GROUND_Y (so it reads through the windows), from VIEW_Z0 back; THE FAR STRANGER on a far bench
 *  (FAR_BENCH_C) at FAR_SEAT (FAR_SC); the shot-4 vague shapes slide into the windows at SHAPE_C (a coat rack in the right window, a pigeon on
 *  the ledge of the left one, a poster of a cartoon face in the right one). THE GAZE-O-METER (DIAL_C its face centre, DIAL_R its radius) on
 *  the wall BETWEEN the windows: a brass-rimmed cream face, three sectors "AWAY" (green, left) / "?" (yellow, top) / "AT ME!" (red, right), a
 *  black needle pivoting at the centre (dialAt.needle: -1 AWAY .. 0 straight up .. +1 AT ME!; angle = needle x DIAL_SWING rad from vertical).
 *  THE ALARM BEACON (BEACON_C, a red dome on a small bracket above the dial: dark + folded down until 525). THE GUARD's DESK (screen-right:
 *  GUARD_DESK_C its foot centre, DESK_W x DESK_D, top DESK_TOP) with THE BIG RED BUTTON on a short stand (BUTTON_C its cap centre at the
 *  guard's CHEST height, BUTTON_R) + a desk lamp; THE GUARD stands behind it at GUARD_L (GUARD_SC; the desk hides him below the waist), 3/4
 *  to the lens, turning his head to the windows. The low sun (hq) at BRAIN_SUN_BEARING / EL: in through the eye windows. */
export const BR_X0 = -2.6, BR_X1 = 2.6, BR_BACK_Z = -2.0, BR_FRONT_Z = 4.0, BR_CEIL = 3.3;
export const EYE_WIN_C: [V3, V3] = [[-1.2, 2.0, BR_BACK_Z], [1.2, 2.0, BR_BACK_Z]], EYE_WIN_D = 1.05;
export const DIAL_C: V3 = [0, 1.72, BR_BACK_Z + 0.07], DIAL_R = 0.4, DIAL_SWING = 1.15;
export const BEACON_C: V3 = [0, 2.42, BR_BACK_Z + 0.12];
export const GUARD_DESK_C: V3 = [1.3, GROUND_Y, -0.72], DESK_W = 0.9, DESK_D = 0.45, DESK_TOP = 0.62;
export const BUTTON_C: V3 = [1.05, 0.74, -0.66], BUTTON_R = 0.09;
export const GUARD_L: V3 = [1.38, GROUND_Y, -1.1], GUARD_SC = 0.78;
export const VIEW_GROUND_Y = 0.95, VIEW_Z0 = -4.5;
export const FAR_BENCH_C: V3 = [-1.5, VIEW_GROUND_Y, -7.0], FAR_SEAT: V3 = [-1.5, VIEW_GROUND_Y + 0.45, -7.15], FAR_SC = 1.0;
export const SHAPE_C = { coat: [1.35, VIEW_GROUND_Y, -5.6] as V3, pigeon: [-1.1, VIEW_GROUND_Y + 0.5, -4.7] as V3, poster: [1.9, VIEW_GROUND_Y + 0.8, -7.4] as V3 };
export const BRAIN_SUN_BEARING = 268, BRAIN_SUN_EL = 7;

/** THE LAB (local to LAB; shot 3): a bright clean research lab (floor GROUND_Y, x LAB_X0..LAB_X1, back wall LAB_BACK_Z, front wall
 *  LAB_FRONT_Z behind every camera, ceiling LAB_CEIL): mint walls, pale tiles, TALL WINDOWS in the back wall (LAB_WIN_C centres, LAB_WIN_W x
 *  LAB_WIN_H: the low sun outside = a visible source; long warm beams across the floor). THE SCIENTIST at SCI_L (SCI_SC) beside THE CARD
 *  EASEL (CARDS_C the card face centre, CARD_W x CARD_H, turned CARDS_YAW toward the lens; CARD_N cards flip over the top edge). THE
 *  TESTERS on stools at TESTER_SEATS[0 (near-left) .. 2 (far-right)] (hip centres, TESTER_SC), on a DIAGONAL so no head stacks; each faces a
 *  BUTTON PEDESTAL in front of him (+z) with a big red button cap at TESTER_BTN[i] (CHEST height; the pedestal hides his lap). THE BAR METER
 *  on the back wall (BAR_C, BAR_W x BAR_H: a tall rounded tube that fills red from the bottom) under its plate "AT ME!" (BAR_LABEL_C,
 *  BAR_LABEL_W x H). The sun (lab) at LAB_SUN_BEARING / EL. */
export const LAB_X0 = -3.0, LAB_X1 = 3.0, LAB_BACK_Z = -2.4, LAB_FRONT_Z = 4.5, LAB_CEIL = 3.4;
export const LAB_WIN_C: V3[] = [[-2.2, 1.95, LAB_BACK_Z], [2.3, 1.95, LAB_BACK_Z]], LAB_WIN_W = 0.9, LAB_WIN_H = 2.0;
export const SCI_L: V3 = [-1.45, GROUND_Y, -1.1], SCI_SC = 0.95;
export const CARDS_C: V3 = [-0.62, 1.3, -1.35], CARD_W = 0.6, CARD_H = 0.78, CARDS_YAW = 0.2, CARD_N = 3;
export const TESTER_SEATS: V3[] = [[0.25, 0.55, -0.8], [0.95, 0.55, -1.3], [1.65, 0.55, -1.8]], TESTER_SC = 0.9;
export const TESTER_BTN: V3[] = [[0.25, 0.92, -0.42], [0.95, 0.92, -0.92], [1.65, 0.92, -1.42]], TESTER_BTN_R = 0.08;
export const BAR_C: V3 = [0.55, 1.95, LAB_BACK_Z + 0.05], BAR_W = 0.36, BAR_H = 1.3;
export const BAR_LABEL_C: V3 = [0.55, 2.84, LAB_BACK_Z + 0.06], BAR_LABEL_W = 1.1, BAR_LABEL_H = 0.4;
export const LAB_SUN_BEARING = 255, LAB_SUN_EL = 7;
/** the supporting cast's card scale (the guard's is GUARD_SC; kit compat) */
export const WORKER_SC = GUARD_SC;

// ---------------- soles / anchors (world) ----------------
const Pz = (x: number, y: number, z: number): V3 => at(PLAZA, x, y, z);
const Br = (x: number, y: number, z: number): V3 => at(BRAIN, x, y, z);
const Lb = (x: number, y: number, z: number): V3 => at(LAB, x, y, z);
/** BEAN's seat anchor (world: his hip centre on the café chair) in every plaza shot (1, 5) */
export const beanSeatAt = (_id: number, _t: number): V3 => Pz(...BEAN_SEAT);
/** THE GUARD's soles (world; shots 2 + 4): behind his desk */
export const guardSoles = (_id: number, _t: number): V3 => Br(...GUARD_L);
/** THE FAR STRANGER's hip centre (world; shot 2: outside the eye windows) */
export const farSeatAt = (_id: number, _t: number): V3 => Br(...FAR_SEAT);
/** THE SCIENTIST's soles (world; shot 3) */
export const sciSoles = (_id: number, _t: number): V3 => Lb(...SCI_L);
/** a TESTER's hip centre (world; shot 3) */
export const testerSeatAt = (i: number): V3 => Lb(...TESTER_SEATS[i]);
/** THE PIGEONS' feet (world): shot 5 on the statue's head; shot 4 the window-ledge pigeon (SHAPE_C.pigeon, sliding in: shapeAt) */
export const pigeonAt = (id: number, t: number): V3 => {
  if (id === 4) { const S = shapeAt(id, t, "pigeon"); return Br(SHAPE_C.pigeon[0] - 0.9 * (1 - S.k) + 0.9 * S.out, SHAPE_C.pigeon[1], SHAPE_C.pigeon[2]); }
  return Pz(...PIGEON_PERCH);
};
/** THE GUARD's cameo soles (world; shot 5): rising out of the hatch on BEAN's head top (ROUGH: cast returns the drawn head top; guardPopAt.rise) */
export const guardHatchAt = (id: number, t: number): V3 => { const G = guardPopAt(id, t); return Pz(BEAN_HEAD_SIT[0], BEAN_HEAD_SIT[1] + 0.2 - 0.25 * (1 - G.rise), BEAN_HEAD_SIT[2]); };

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE SUSPICION (stareAt: THE ONE suspicion-intensity contract for BEAN, global frame time t (s); cast (the frozen stiffness, eye slide,
 *  sweat), fx (the NECK TINGLE lines, the zap spark, the sweat drop), lightfx (none) and audio (the suspense pulse + the tingle zings) all
 *  read it). Values are loop-safe: stareAt(0) == stareAt(732).
 *  level 0..1: how watched he feels: 0.55 at frame 0 -> 0.8 on "staring" 24 -> 1 on the ZAP 66 (held through the brain + the lab: the
 *  guard's dial reads it) -> 0.85 at 570 (frozen again) -> 1 at the spin + the stare-down 586-640 -> 0.15 proud at FOLLOW (646-700) -> creeps
 *  back 700-724 to 0.55 (THE LOOP).
 *  tingle 0..1: the neck-tingle strength (level-driven + a loop-safe shimmer: cyc); 0 when < 0.04.
 *  zap 0..1: the prickle / ZAP envelope (24 .55, 66 1, the spin 586 .7); fx's spark + the hairs springing up; cast's jolt.
 *  slide -1..1: where his EYES point (head still facing the lens in shot 1): -1 = hard SCREEN-LEFT (toward the statue behind him), 0 = the
 *  lens. Frame 0: -0.8.
 *  sweat 0..1: the sweat drop at his temple (screen-right side, away from the tingle). */
export const stareAt = (t: number) => {
  const f = t * FPS;
  const level = k1(f, [[0, 0.55], [20, 0.55], [26, 0.8], [62, 0.8], [66, 1], [570, 1], [572, 0.85], [584, 0.85], [588, 1], [640, 1], [648, 0.15],
    [700, 0.15], [724, 0.55], [732, 0.55]]);
  const zap = f < 96 ? Math.max(wob(f, 24, 0.55, 5), wob(f, 66, 1, 7)) : f >= 570 ? wob(f, 586, 0.7, 6) : 0;
  const tingle = level < 0.04 ? 0 : clamp01(level * 1.2) * (0.85 + 0.15 * cycSin(f, 8));
  const slide = k1(f, [[0, -0.8], [20, -0.8], [26, -1], [64, -1], [67, 0], [76, 0], [90, -0.7], [570, -0.7], [572, -0.85], [584, -0.85], [588, 0],
    [700, 0], [710, -0.4], [722, -0.8], [732, -0.8]]);
  const sweat = k1(f, [[0, 0.6], [62, 0.6], [68, 1], [570, 1], [640, 1], [648, 0], [704, 0], [720, 0.6], [732, 0.6]]);
  return { level, tingle, zap, slide, sweat };
};
/** BEAN in shot 1 (THE HOOK; values at 0 == endAt(5) at 732). freeze (0..1 the stiff frozen pose: shoulders up, elbows on the table edge,
 *  the mug in both hands at chest height), sip (0..1 the mug's height: 0 = resting low at the chest, 1 = raised just BELOW the chin (never over
 *  the mouth): frame 0 = 0.7 "frozen mid-sip"), jolt (the ZAP envelope: a shoulder hitch + the head jerks up a touch), wide (0..1 his eyes POP
 *  wide + round 66-80), rattle (-1 / +1 two-drawing mug rattle 66-76 (4 frames per drawing), else 0). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { freeze: 0, sip: 0, jolt: 0, wide: 0, rattle: 0 };
  if (id !== 1) return Z;
  return { freeze: 1, sip: k1(f, [[0, 0.7], [64, 0.7], [68, 0.85], [80, 0.7]]), jolt: stareAt(t).zap, wide: k1(f, [[64, 0], [67, 1], [78, 1], [86, 0]]),
    rattle: f >= 66 && f < 78 ? (Math.floor((f - 66) / 4) % 2 ? 1 : -1) : 0 };
};
/** THE GAZE-O-METER (shots 2 + 4; body draws the dial, the needle, the "?" and the lit sector; audio: the whir + the SNAP). needle (-1 AWAY ..
 *  0 straight up .. +1 AT ME!), q (0..1 the big "?" on the dial face: settled ON "guessing" 115 (settleAt), gone 140-146), lit (0..1 the "AT
 *  ME!" sector glows red: on from the SNAP 271; in shot 4 on each snap), snap (envelope ON 271 / each SHAPE_F: a red flash ring + the KICK),
 *  whir (0..1 how fast the needle swings: audio). */
export const dialAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 2) {
    const wobA = k1(f, [[96, 0.3], [140, 0.3], [150, 0.8], [228, 0.8], [240, 0.25], [256, 0.15], [262, 0]]);
    const wobble = wobA * Math.sin(((f - 96) / (f < 148 ? 14 : 24)) * Math.PI * 2);
    const swing = k1(f, [[228, 0], [240, 0.25], [262, 0.25], [270, 1]]);
    const needle = f < 262 ? swing * 0.4 + wobble : f < 271 ? keys(f, [[262, 0.25], [270, 1.08], [271, 1]])[0] : 1 + 0.02 * Math.sin(f * 1.3) * Math.exp(-(f - 271) / 10);
    const q = f >= 140 ? 1 - k1(f, [[140, 0], [146, 1]]) : settleAt(f, 115);
    return { needle, q, lit: k1(f, [[270, 0], [271, 1]]), snap: wob(f, 271, 1, 6), whir: clamp01(Math.abs(wobA) + (f >= 262 && f < 271 ? 1 : 0)) };
  }
  if (id === 4) {
    let needle = -0.2, snap = 0, lit = 0;
    for (const s of Object.values(SHAPE_F)) { const k = k1(f, [[s - 3, 0], [s, 1], [s + 6, 1], [s + 10, 0.2]]); needle = Math.max(needle, -0.2 + 1.2 * k); snap = Math.max(snap, wob(f, s, 1, 5)); lit = Math.max(lit, k); }
    return { needle, q: 0, lit, snap, whir: 0.6 };
  }
  return { needle: 0, q: 0, lit: 0, snap: 0, whir: 0 };
};
/** THE GUARD (shots 2 + 4; cast_st_chars; guardSoles). puzzle (0..1 96-140: a flat hand on his cap top, mouth askew, looking at the dial),
 *  look (0 = the dial / lens .. 1 = the LEFT eye window: 145-208), peer (0..1 150-205: leaning toward the window, a flat hand SHADING his brow,
 *  squinting), shrug (0..1 243-252: palms up at chest height), press (0..1 his RIGHT palm flat ON the button cap (BUTTON_C): down ON 258, up by
 *  264; shot 4: ON each SHAPE_F - 1), gasp (0..1 271-300: eyes huge, a round "o" mouth, both hands up at SHOULDER height), panic (0..1 shot 4:
 *  wide eyes, sweat flicks, frantic). His hands NEVER below the desk top. */
export const guardAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { puzzle: 0, look: 0, peer: 0, shrug: 0, press: 0, gasp: 0, panic: 0 };
  if (id === 2) return { ...Z, puzzle: k1(f, [[96, 0], [100, 1], [136, 1], [142, 0]]), look: k1(f, [[142, 0], [150, 1], [204, 1], [212, 0]]), peer: k1(f, [[150, 0], [158, 1], [200, 1], [208, 0]]),
    shrug: k1(f, [[241, 0], [245, 1], [250, 1], [254, 0]]), press: k1(f, [[254, 0], [258, 1], [260, 1], [264, 0]]), gasp: k1(f, [[270, 0], [272, 1], [298, 1], [304, 0.6]]) };
  if (id === 4) {
    let press = 0;
    for (const s of Object.values(SHAPE_F)) press = Math.max(press, k1(f, [[s - 4, 0], [s - 1, 1], [s + 2, 1], [s + 5, 0]]));
    return { ...Z, panic: k1(f, [[525, 0], [529, 1]]), look: 1 - press, press };
  }
  return Z;
};
/** THE FAR STRANGER (shot 2, outside the eye windows; cast_st_chars; farSeatAt). yaw (rad: his head drifting vaguely left / right toward us:
 *  never clearly at us, never clearly away), glint (envelope: the sunglasses' sun glint ON "looking" 189 (fx: a small 4-point sparkle)). */
export const farAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { yaw: 0, glint: 0 };
  return { yaw: 0.22 * Math.sin((f - 96) / 38) + 0.08 * Math.sin((f - 96) / 13), glint: wob(f, 188, 1, 7) };
};
/** THE CARDS (shot 3; body draws the easel + the cards: cartoon faces (round head, smile, NO text) whose EYES are crisp (card 0), blurry (1),
 *  very blurry soft round blobs (2): cute, never creepy). CARD_F: the frame each new card is SETTLED (flip finishes) ON: card 1 on "blurrier"
 *  364, card 2 on "eyes" 382 (the flip takes 6 frames before). shown (0..2 the card on top), flip (0..1 the page flipping over the top edge),
 *  blur (0..1 the eye blur of the card on top: 0 / 0.55 / 1). */
export const CARD_F = [364, 382];
export const cardsAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { shown: 0, flip: 0, blur: 0 };
  const shown = f >= CARD_F[1] - 2 ? 2 : f >= CARD_F[0] - 2 ? 1 : 0;
  const flip = Math.max(...CARD_F.map((c) => (f >= c - 8 && f < c - 2 ? (f - (c - 8)) / 6 : 0)));
  return { shown, flip, blur: [0, 0.55, 1][shown] };
};
/** THE SCIENTIST (shot 3; cast_st_chars; sciSoles). present (0..1 306-345: a proud open palm toward the easel at chest height), flipHand (0..1
 *  her hand on the top card's edge at shoulder height during each flip: CARD_F - 10 .. CARD_F), nod (envelope ON 465), write (0..1 478-525:
 *  writing on the flat clipboard held at CHEST height). */
export const sciAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { present: 0, flipHand: 0, nod: 0, write: 0 };
  return { present: k1(f, [[306, 0], [312, 1], [340, 1], [346, 0]]), flipHand: Math.max(...CARD_F.map((c) => k1(f, [[c - 12, 0], [c - 9, 1], [c, 1], [c + 4, 0]]))),
    nod: wob(f, 466, 1, 8), write: k1(f, [[476, 0], [482, 1]]) };
};
/** THE BUTTON SLAMS (shot 3): [frame, tester] each slam lands ON (a flat palm on the chest-height button cap TESTER_BTN[i]); 465 = all three
 *  TOGETHER ("me."). testerAt(i, t): press (0..1 the palm on the cap: wind-up 4 frames before, held 2, lifted over 5), eager (0..1 leaning
 *  toward the button, eyes on the cards), cheer (0..1 475-525: both hands up at SHOULDER height, a big grin). */
export const BUTTON_F: [number, number][] = [[411, 0], [420, 1], [443, 2], [450, 0], [461, 1], [465, 0], [465, 1], [465, 2]];
export const testerAt = (i: number, t: number) => {
  const f = t * FPS;
  let press = 0;
  for (const [s, j] of BUTTON_F) if (j === i) press = Math.max(press, k1(f, [[s - 4, 0], [s, 1], [s + 2, 1], [s + 7, 0]]));
  return { press, eager: k1(f, [[360, 0], [380, 1], [470, 1], [476, 0]]), cheer: k1(f, [[474, 0], [480, 1], [520, 1]]) };
};
/** THE "AT ME!" BAR METER (shot 3; body). level (0..1: 0.1 at rest, one notch per slam, 1 ON 465), tick (envelope ON each slam: audio's
 *  counter tick + a small bump), flash (0..1 the label "AT ME!" glowing from 465, a slow warm pulse in the pause, never a strobe). */
export const barAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { level: 0, tick: 0, flash: 0 };
  const level = k1(f, [[0, 0.1], [409, 0.1], [412, 0.24], [418, 0.24], [421, 0.38], [441, 0.38], [444, 0.52], [448, 0.52], [451, 0.64], [459, 0.64],
    [462, 0.76], [463, 0.76], [466, 1]]);
  return { level, tick: Math.max(...BUTTON_F.map(([s]) => wob(f, s, 1, 4))), flash: k1(f, [[464, 0], [466, 1]]) * (0.75 + 0.25 * Math.sin(((f - 466) / 24) * Math.PI * 2)) };
};
/** THE TURN (shot 4; body draws the beacon, lightfx its red sweep). on (0..1 the beacon flips up + lights 525-531), spin (rad: the rotating
 *  reflector angle, 1.1 rev/s from 527: the red sweep lightfx reads), sweep (0..1 the soft red sweep strength on the room (lightfx): a slow
 *  rotation, each pass >= 4 frames, never a strobe). */
export const alarmAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { on: 0, spin: 0, sweep: 0 };
  // (QA fix A2/B1) the beacon is already flipping up + glowing ON the cut 525 (cause visible in the cut frame), fully on by 529
  const on = k1(f, [[521, 0], [529, 1]]);
  return { on, spin: f < 526 ? 0 : ((f - 526) / FPS) * 1.1 * Math.PI * 2, sweep: on };
};
/** THE VAGUE SHAPES (shot 4; props draws the coat rack + the poster outside the windows, cast the pigeon). SHAPE_F: when each is IN VIEW and
 *  the guard slams the button ON it. shapeAt(id, t, key): k (0..1 sliding / springing into the window over the 6 frames before), out (0..1
 *  sliding away 8 frames after). */
// (CAM PASS) shot 4 is 45 frames: TWO gags, both in the RIGHT eye window (C4alarm frames the beacon + the dial + the right window + the
// guard). The pigeon gag is CUT (the pigeon stays off-view, k 0); it pays off on the statue in shot 5.
export const SHAPE_F = { coat: 530, poster: 552 };
export type ShapeKey = keyof typeof SHAPE_F | "pigeon";
export const shapeAt = (id: number, t: number, key: ShapeKey) => {
  const f = t * FPS;
  if (id !== 4 || key === "pigeon") return { k: 0, out: 0 };
  const s = SHAPE_F[key];
  return { k: clamp01(spring(f, s - 6, 0.6, 3)), out: key === "poster" ? 0 : k1(f, [[s + 8, 0], [s + 14, 1]]) };
};
/** THE MEME "THE STARE-DOWN" (shot 5, 570-642; see the header). spin (0..1 572-586: he SWIVELS round in his chair toward the statue behind-left
 *  (screen-left), the mug still in both hands at his chest: 0 = facing the lens, 1 = square on to the statue (3/4 to the lens)), reveal
 *  (envelope ON 588: eyes pop at the statue), meme (0..1 590-598, held to 640), lids (0..1 eyes narrowed to suspicious SLITS), brow (0..1 one
 *  brow cocked sky-high), lean (0..1 a slow lean-in toward the statue 594-630: nose-to-nose, the head never crossing the statue's face),
 *  back (0..1 634-646: he turns back to the lens for FOLLOW). Hands at his CHEST the whole time. */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5) return { spin: 0, reveal: 0, meme: 0, lids: 0, brow: 0, lean: 0, back: 0 };
  const meme = k1(f, [[590, 0], [598, 1], [638, 1], [644, 0]]), back = k1(f, [[634, 0], [646, 1]]);
  return { spin: k1(f, [[572, 0], [586, 1]]) * (1 - back), reveal: wob(f, 588, 1, 5), meme, lids: meme, brow: meme, lean: k1(f, [[594, 0], [630, 1]]) * (1 - back), back };
};
/** "WRONG" (shot 5; body: the red stamp imprint on the plinth's front face at STAMP_WRONG_C, >= 6 %): stampAt (settled from 600) */
export const STAMP_F = { wrong: 601 };
export const wrongAt = (id: number, t: number) => (id === 5 ? stampAt(t * FPS, STAMP_F.wrong) : 0);
/** THE GUARD's CAMEO (shot 5; cast_st_chars; guardHatchAt): hatch (0..1 a little round hatch flips open in BEAN's hair 604-607), rise (0..1 he
 *  rises out of it to the waist 605-610), sign (0..1 the "NEVER MISS / A STARE" sign on its pole, gripped at his CHEST: settled by 612 (settleAt
 *  614 - 2), >= 6 %), salute (0..1 his other hand flat at the cap brim 612-632), sink (0..1 636-648 he sinks back + the hatch closes; 1 = gone). */
export const guardPopAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5) return { hatch: 0, rise: 0, sign: 0, salute: 0, sink: 1 };
  // (QA fix A3) the guard sinks EARLIER (628-638) so his board is gone before FOLLOW grows (634-641)
  const sink = k1(f, [[628, 0], [638, 1]]);
  return { hatch: k1(f, [[604, 0], [607, 1], [636, 1], [642, 0]]), rise: k1(f, [[605, 0], [610, 1]]) * (1 - sink), sign: f >= 638 ? 0 : settleAt(f, 613) * (1 - sink),
    salute: k1(f, [[612, 0], [616, 1], [624, 1], [628, 0]]), sink: f < 604 ? 1 : sink };
};
/** THE PIGEON (shot 5 on the statue's head; cast_st_chars). coo (envelope ON 605 + 625: a head bob + a puffed chest), turn (rad: its head
 *  turning (it never looks at BEAN: it ignores him)). */
export const pigeonStateAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5 && id !== 4) return { coo: 0, turn: 0 };
  return { coo: Math.max(wob(f, 605, 1, 6), wob(f, 625, 1, 6)), turn: 0.5 * Math.sin(f / 17) };
};
/** FOLLOW + THE LOOP (shot 5). sign (0..1.06 the FOLLOW sign up in his LEFT fist: the pole at chest height, the board beside his head
 *  SCREEN-RIGHT (never across his face): rises 643-646; 0 from 698), grin (0..1 a proud grin 643-692), poof (0..1 the WHOLE sign + pole shrink
 *  uniformly into puffs 690-698), settle (0..1 his left hand back on the mug 698-708, at chest height), sip (0..1 the mug rises back to frame
 *  0's frozen mid-sip 702-722 = hookAt.sip 0.7 at 732), stare (0..1 the frozen suspicious pose returns 706-718). THE LOOP rule: at 732 every
 *  value equals hookAt at 0 + stareAt(732) == stareAt(0) and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, poof: 0, settle: 0, sip: 0, stare: 0 };
  if (id !== 5) return Z;
  return {
    // (QA fix A3) FOLLOW grows 634-639 (overshoot) and is SETTLED from 641: up + readable ON 643
    sign: f < 634 || f >= 698 ? 0 : k1(f, [[634, 0], [639, 1.06], [641, 1]]), grin: k1(f, [[638, 0], [643, 1], [688, 1], [696, 0]]), poof: k1(f, [[690, 0], [698, 1]]),
    settle: k1(f, [[698, 0], [708, 1]]), sip: k1(f, [[702, 0], [722, 0.7]]), stare: k1(f, [[706, 0], [718, 1]]),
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
/** "Someone Staring"'s things. BEAN: a CORAL long-sleeved jumper (ribbed cuffs at the wrists), cream chinos, brown boots; the same head
 *  (skin, messy brown hair, red nose); a white MUG with a blue band (no logo), coffee inside. THE PLAZA: warm terracotta paving, cream + apricot
 *  café facades, a red-and-cream striped awning, dark-green bistro tables with pale marble tops + rattan chairs, potted bay trees, warm
 *  lanterns, rooftops + hazy far hills; golden hour. THE STATUE: verdigris green-teal with pale highlights on a sandstone plinth, blank round
 *  eyes. THE PIGEONS: lilac-grey, a green-purple neck sheen, coral feet. THE NECK TINGLE: short zigzag ticks in electric cyan with an ink edge;
 *  THE ZAP: a cyan-white jagged spark. GAZE HQ: deep navy-teal quilted walls with brass trim (cute, never anatomical), a wood floor + a round
 *  mustard rug, brass-rimmed eye windows, the GAZE-O-METER (a cream face, green "AWAY" / yellow "?" / red "AT ME!" sectors, a black needle,
 *  brass rim), a red beacon dome, a dark-wood desk, a big glossy red button on a brass stand, a green-glass desk lamp. THE GUARD: a navy
 *  uniform, a peaked cap with a plain gold badge. THE FAR STRANGER: a lime track jacket, a cream bucket hat, round black sunglasses. THE LAB:
 *  mint walls, pale tiles, white benches, a cream card easel, red buttons on white pedestals, the bar meter (a glass tube filling red, a
 *  cream plate with red "AT ME!"). THE SCIENTIST: a white lab coat, a teal top, a purple bun, round glasses. THE TESTERS: three jumper
 *  colours. The stamps RED ink; the guard's sign cream with ink letters; the FOLLOW sign = the pink pill. */
export const ST_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", jumper: "#ff6f5e", jumperDk: "#d0483e", cuff: "#e85a4c", chinos: "#efe2c4", boot: "#7a4a2e", ink: "#241726",
  mug: "#fbf8f2", mugBand: "#3a7ad8", coffee: "#6a3a22", sweatDrop: "#bfe8ff",
  paving: "#e09a6a", pavingDk: "#b8704a", facade: "#f6e2c0", facadeB: "#f2b888", awningA: "#e0403a", awningB: "#fff4e4", bistro: "#2a5a44", marble: "#f4f0ea",
  rattan: "#d8a868", bay: "#4a8a4a", bayDk: "#2a5a3a", pot: "#c8704a", lantern: "#ffd890", roof: "#c86a4a", hills: "#b8a0c8", sun: "#ffd890",
  statue: "#5aa898", statueHi: "#a8e0d0", statueDk: "#2e6a64", plinth: "#e8d0a0", plinthDk: "#b89a6a", pigeon: "#a8a0c0", pigeonDk: "#6a6488", pigeonNeck: "#5ab89a", pigeonFoot: "#ff8a6a",
  tingle: "#3ae0ff", tingleHi: "#d8faff", zap: "#ffffff", speed: "#241726",
  hqWall: "#2a4a6a", hqWallDk: "#1a2e48", hqTrim: "#d8a83a", hqFloor: "#b8844a", hqRug: "#e8b03a", winRim: "#d8a83a",
  dialFace: "#fff4dc", dialAway: "#5ac06a", dialQ: "#ffd23a", dialAtMe: "#e8303a", needle: "#241726", beacon: "#ff2a2a", beaconDk: "#8a1a1a",
  desk: "#7a4a32", deskDk: "#4a2a1e", button: "#e8242a", buttonHi: "#ff8a8a", buttonStand: "#d8a83a", deskLamp: "#3a8a5a",
  guardSuit: "#2a3a7a", guardSuitDk: "#1a2450", guardCap: "#1e2a5a", badge: "#ffd23a",
  farJacket: "#a8e04a", farJacketDk: "#6aa82a", farHat: "#f4ecd8", shades: "#141018",
  labWall: "#cfeee4", labWallDk: "#9ac8bc", labTile: "#eef4f2", bench: "#fafaf6", easel: "#c8945a", card: "#fffaf0", cardFace: "#ffcfa6",
  pedestal: "#f4f4f0", barTube: "#e8f6ff", barFill: "#e8303a", plate: "#fff4dc", plateInk: "#e0242a",
  coat: "#ffffff", sciTop: "#2ab0a8", sciHair: "#8a4ac8", testerA: "#5a7ad8", testerB: "#8ac04a", testerC: "#f0a03a",
  stamp: "#e0242a", sign: "#fff4dc", signInk: "#241726",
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
// You 0 feel 7 someone 14 STARING 24 at 35 YOU 39 | (push 40-60) RIGHT 66 NOW 74 | THAT'S 96 (HARD CUT, GAZE HQ) your 104 brain 108 GUESSING 115
// | (glide 130-150) WHEN 148 it 154 can't 157 tell 164 where 170 someone 176 is 185 LOOKING 189 | (glide 205-228) it 231 just 235 ASSUMES 241
// they're 253 looking 259 at 267 YOU 271 | SCIENTISTS 306 (HARD CUT, THE LAB) TESTED 322 it 333 the 359 BLURRIER 364 the 378 EYES 382 |
// (glide 386-404) the 401 MORE 405 PEOPLE 411 SAID 420 they're 443 STARING 450 at 461 ME 465 | [THE PAUSE 475-525] NOW 525 (HARD CUT, THE
// TURN) the 531 weird 535 part 543 | YOUR 570 (HARD CUT, THE PLAZA: THE MEME) BRAIN 577 would 584 rather 589 be 597 WRONG 601 than 609 MISS
// 614 a 620 STARE 623 | FOLLOW 643 for 652 more 657 weird 665 body 673 FACTS 682 | THE LOOP glide 694-718 -> C1hook -> frame 0.
// ---- shots 1 + 5: THE PLAZA (the watermark corner = plain sky / awning / facade) ----
// C1hook (0-40, 718-732): frame 0 + THE LOOP's landing: BEAN BIG + CENTRED at his café table, face below HOOK_CLEAR_Y .37 (the look point HIGH
// so his head sits in the lower-middle), the mug at his chest + the neck tingle in frame; the statue OUT of frame (screen-left, behind); the
// sun OFF frame; under the hook text only soft sky / facade
const C1hook = (f: number) => K(f, Pz(0, 1.3, 1.95), Pz(0, 1.36, -0.1), 40);
// C1zap (60-96): pushed in + a touch screen-right of him: his face + the side of his neck (the tingle + the ZAP) big, the mug at chest
const C1zap = (f: number, d = 0) => K(f, Pz(0.3, 1.26, 1.55 - 0.0004 * d), Pz(-0.02, 1.18, -0.05), 38);
// C5meme (570-694): wide 3/4 from front-RIGHT: BEAN screen-right (whole upper body, face big), THE STATUE screen-left on its plinth (whole,
// its blank face + the pigeon), THE SUN DISC low beside the statue; the spin reads as a swivel toward the statue; the "WRONG" plinth stamp
// >= 6 %; the guard's cameo above BEAN's head; FOLLOW 643 beside his head SCREEN-RIGHT (room on the right)
// (CAM PASS) from front-right-of-centre: BEAN screen-right, the plinth (+ "WRONG") clear of him screen-left, the sun disc just left of
// the statue's head (bearing 240 is ~30 deg left of this lens' -z; the statue ~25, BEAN ~12)
const C5meme = (f: number, d = 0) => K(f, Pz(0.55, 1.35, 2.5 - 0.0004 * d), Pz(-0.62, 1.45, -0.85), 52);
// C5fol (642-694): FOLLOW: BEAN centred-left, the board screen-right of his head, the statue's edge screen-left
const C5fol = (f: number, d = 0) => K(f, Pz(0.3, 1.3, 2.25 - 0.0004 * d), Pz(0.15, 1.38, -0.1), 44);
// ---- shots 2 + 4: GAZE HQ (the watermark corner = plain wall / dome) ----
// C2dial (96-130): the GAZE-O-METER + both eye windows (the plaza outside) + the guard at his desk (screen-right) in one frame
const C2dial = (f: number, d = 0) => K(f, Br(0.35, 1.55, 2.2 - 0.0004 * d), Br(0.33, 1.62, -1.6), 46);
// C2view (150-205): THROUGH the LEFT EYE WINDOW: the far stranger on his bench across the plaza (big enough to read the sunglasses), the brass
// rim framing him, the guard peering in at the right edge (whole head)
const C2view = (f: number, d = 0) => K(f, Br(-0.85, 1.95, 0.6 - 0.0004 * d), Br(-1.45, 1.72, -7.1), 32);
// C2snap (228-306): closer on the dial (needle + "AT ME!" >= 6 %) + the guard + his button
const C2snap = (f: number, d = 0) => K(f, Br(0.85, 1.5, 1.9 - 0.0004 * d), Br(0.3, 1.45, -1.6), 54);
// C4alarm (525-570): THE TURN: the beacon (top) + the dial + both eye windows (the vague shapes) + the panicking guard: cause + effect in ONE frame
// (QA fix A2) the pigeon gag is cut: frame the beacon + the dial + the WHOLE right window + the guard; the left window stays fully OFF frame
// (no cropped half-window showing nothing)
const C4alarm = (f: number, d = 0) => K(f, Br(0.72, 1.6, 2.6 - 0.0004 * d), Br(0.72, 1.62, -1.6), 54);
// ---- shot 3: THE LAB (the watermark corner = plain wall / ceiling) ----
// C3cards (306-386): the scientist + the card easel (the faces + their eyes readable), the testers' edge screen-right
const C3cards = (f: number, d = 0) => K(f, Lb(-0.8, 1.35, 1.45 - 0.0004 * d), Lb(-0.7, 1.22, -1.3), 44);
// C3row (404-525): the three testers on their diagonal + their buttons + THE BAR METER ("AT ME!" >= 6 %) above them
const C3row = (f: number, d = 0) => K(f, Lb(0.55, 1.5, 2.7 - 0.0004 * d), Lb(0.85, 1.58, -1.6), 50);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(75), C1zap(94), C1zap(96, 2)],
  2: [C2dial(96), C2dial(130, 34), C2view(150), C2view(205, 55), C2snap(228), C2snap(306, 78)],
  3: [C3cards(306), C3cards(386, 80), C3row(404), C3row(525, 121)],
  4: [C4alarm(525), C4alarm(570, 45)],
  5: [C5meme(570), C5meme(624, 54), C5fol(642), C5fol(694, 52), C1hook(718), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (THE ZAP 66, THE SNAP 271, THE BEACON 525, THE WRONG STAMP landing 596). Never at the loop. */
const KICKS: [number, number][] = [[66, 0.0008], [271, 0.0014], [525, 0.0008], [596, 0.0010]];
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
// (731 == 0); steps only on the cuts. The close-ups a touch more.
const DOFK: [number, number][] = [[0, 0.035], [75, 0.035], [94, 0.04], [95, 0.04], [96, 0.03], [305, 0.03], [306, 0.03], [524, 0.03],
  [525, 0.03], [569, 0.03], [570, 0.03], [694, 0.03], [718, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
