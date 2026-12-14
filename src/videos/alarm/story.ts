// "Body Alarm" (YOU WOKE UP BEFORE YOUR ALARM: your body has its own SECRET ALARM CLOCK: when you EXPECT to wake at six, your brain starts
// pumping a WAKE-UP HORMONE (ACTH) about an hour before. THE TWIST: it only works if you KNOW the time: a SURPRISE wake-up = NO hormone):
// Bean Stories short, timed to ~/alarm-short/voice/words.json (60 words, the last word "facts." ends 20.49 s = frame 615; voice.wav 20.63 s;
// a 0.8 s pause is already in the voice before "Now the weird part" ("before." ends 335 -> "Now" 373)). TOTAL 649 frames (21.63 s) = the voice
// + a ~1.1 s loop tail (the FOLLOW sign POOFs, BEAN snuggles down, shuts his eyes, the bedside clock flips 5:58 -> 5:59 and his eyes SNAP
// open = frame 0: his body alarm fired again). The mix is exactly MIX_SAMPLES = 1038400 samples at 48 kHz.
// THE FACT (SCRIPT.md): Born J, Hansen K, Marshall L, Mölle M & Fehm HL, "Timing the end of nocturnal sleep", Nature 1999: sleepers told they
// would be woken at 6 am showed a rise of ACTH (an HPA-axis stress / wake-up hormone) starting about an hour before 6; the group told they could
// sleep until 9 but woken by surprise at 6 showed NO such anticipatory rise. (Self-awakening: Ikeda & Hayashi 2010.)
//
// ===================== THE CHANNEL UPDATE (user-approved standard; seventh use after "Home Smell", "Foot Six", "Face Glow", "Earworm", "Buzz",
// "Name Gone") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Alarm.tsx exactly like name): "YOU WOKE UP / BEFORE YOUR / ALARM" ("ALARM"
//   yellow), white with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band
//   (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM 0.345 of the frame height), eases out by HOOK_OUT 75, the key word punches on "alarm" 45
//   (HOOK_PULSE). FRAME 0's composition leaves room for it: BEAN's face, the clock and every label sit BELOW HOOK_CLEAR_Y 0.37 in C1hook from
//   0 to 75; nothing important (a face, the clock face, a bright window) under the letters. Captions OFF 0-60 (CAP_OFF: the hook says it).
// 2 SHORT: 21.6 s, 5 shots, 4 hard cuts (114, 490, 534, 561), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Ever woke up one minute before your alarm? That's not luck."), ONE explanation (your body has its own
//   SECRET ALARM CLOCK = THE BRAIN NIGHT SHIFT inside his head: the worker sets the giant brass "SECRET ALARM" dial to six (227) and opens the
//   WAKE-UP HORMONE tap at 5:00, "1 HOUR BEFORE" (269-319)), ONE twist ("Now the weird part. It only works if you know the time." 373-470: the
//   worker's SCHEDULE clipboard "6:00 ✓"), the peak ("Surprise wake-up? No hormone." 490-560: the roommate's pot-lid CRASH, THE MEME; the dry
//   tap + the worker asleep), the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("alarm" 45, "luck" 93, "secret alarm clock" 145-165, "six" 227,
//   "pumping" 269, "hormone" 292, "hour before" 311-319, "Now" 373, "know the time" 445-454, "Surprise" 490-503, "No hormone" 535-540,
//   "Follow" 561): glides >= 18 frames, eased, never a whip, never through a wall / prop / character + 4 HARD CUTS (114 "Your body" INTO HIS
//   HEAD: THE BRAIN NIGHT SHIFT; 490 "Surprise" back to THE BEDROOM, another morning: the roommate + THE MEME; 534 "No hormone" INTO HIS HEAD:
//   the dry tap; 561 "Follow" THE BEDROOM before dawn) + THE LOOP (648 flows into 0: C5follow glides back to C1hook, no cut).
// 3 LIGHT pre-dawn blue shade -> low golden sunrise, long shadows, haze: THE BEDROOM "predawn" (shots 1 + 5 = THE LOOP: deep blue night-blue
//   room, the window a dark blue sky with a faint peach horizon band + one far streetlamp, the bedside CLOCK's warm amber face the only warm
//   source) -> THE BRAIN "night" (114-373: the night shift: cool blue-dark control room, the dial's soft glow, the hormone TANK's orange
//   glow, the bubbles in the pipes) -> **THE TURN "Now the weird part" (373, C2window STILL): the hormone reaches the EYELIDS: the two pink
//   EYELID BLINDS over the round eye windows SNAP UP (373-377: lashes flutter) and the LOW GOLDEN SUNRISE floods the room (the SUN DISC in
//   the right eye window over the rooftops; LOOK_RAMPS night -> dawn 373-381: long warm beams + haze). Cause (the blinds flying up) and effect
//   (the sun pouring in) in ONE frame** -> THE BEDROOM "sunrise" (490-534: another morning, the SUN DISC rising in the bedroom window behind
//   the bed, long golden shadows across the quilt, haze) -> THE BRAIN "dry" (534-561: the blinds blasted open by the crash, flat glary
//   daylight, the tank dark + empty) -> "predawn" (561-649 = frame 0: THE LOOP).
// 4 FACES one feeling per line (wide-eyed expectant stare / smug "beat you" tap / smug look to camera / the worker: sleepy -> busy -> proud
//   -> dazzled -> knowing / BEAN deep asleep, drooling / THE MEME / proud FOLLOW -> asleep -> eyes SNAP open = frame 0). THE MEME ONLY at the
//   peak (503-534): "THE BED-HEAD REBOOT" (memeAt): BEAN rockets up to SITTING, the quilt clutched at his chin in both fists, his hair BLASTED
//   STRAIGHT UP in a tall spiky crest (static-shock style), his eyes MISMATCHED: one HUGE round eye with a turning SPIRAL pupil, the other a
//   tiny squinting pinprick, a red PILLOW-CREASE line across one cheek, a crooked "wha?" mouth (teeth ok, NO tongue), a thought bubble "WHERE
//   AM I?" (>= 6 %) beside his head 519-534. New: no earlier short used it (name = the buffering stare (spinners IN the eyes); buzz = the
//   burger call; earworm = smug chew; glow = one-eye nightlight; six = side-eye of betrayal; smell = green puffer; pulse = THE NOPE; spare =
//   shoplifter whistle; mirror = spliced face; float = forced grin + twitch; rumble = tongue-out rocker; ghost = see-through horror; shower =
//   diva; twonose = deadpan mugshot; ruler = swoon; eigengrau = head lid; swallow = sunglasses + a spinner over the head; nose = cross-eyes;
//   onion = tear fountains; blind = hands-on-cheeks; finger = x-ray bones; headrush = toilet strain; dizzy = the room spinning + birds; blush =
//   tomato red; voice = heart eyes; tickle = laugh explosion; sneeze = shockwave; chili = bulging eyes; hangry = rage; jerk = the falling ape;
//   yawn = the enormous yawn): NOT a spinner, NOT cross-eyed, NOT orbiting birds / stars, NOT a wink.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy hair, red nose; here in PYJAMAS: a sky-blue long-sleeved pyjama top with
// white piping + cream buttons (the sleeves cover his arms to the wrist), in BED under a flat patchwork quilt; shots 1, 3, 5); THE WORKER
// (shots 2 + 4: a tiny BEAN-alike night-shift stagehand inside his head (the same face + hair), a navy boiler suit with rolled sleeves (sleeves
// to the forearm), a long red-and-white striped NIGHTCAP with a pompom, fluffy slippers, a SCHEDULE clipboard); THE ROOMMATE (shot 3: a
// generic cheerful-mischievous bean: a green hoodie, a messy top-knot, grey joggers, slippers, a soup POT in one hand + its round LID in the
// other: he CLASHES them like cymbals at CHEST / FACE height in the doorway). No logos, brands, real people or platform UI. The FOLLOW sign is
// the generic pink pill.
// CHANNEL SAFETY (highest priority; six + glow + earworm + buzz + name QA lessons): NO hand pose may read as an obscene gesture in ANY frame
// (never a lone upright middle finger; blends + flips included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist
// blends). NO POINTING is planned; any finger extension is a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder
// height. Every hand is OPEN, a GRIP (the quilt edge, the clock button tap (a flat fingertips-together press from above), the dial crank,
// the valve wheel, the clipboard, the pot + lid, the FOLLOW pole) or a REST. Arms SHORT and BENT, with SLEEVES (no long tan arm curves, no
// stretched forearms: clamp every IK reach: forearm >= 0.7 x upper arm). Hands NEVER pass in front of anyone's lower belly, hips or crotch;
// transitions travel at CHEST HEIGHT or above. **BED SCENES (shots 1, 3, 5): BEAN's hands stay ABOVE the quilt at chest or face level (or
// gripping the quilt's top edge at his chin); NOTHING under the quilt moves except a gentle breathing rise of the WHOLE quilt; the quilt is a
// SIMPLE FLAT quilt shape (a flat patchwork panel with a soft top edge and a straight hem), no bumps, no lumps, no tenting, never shaped to
// what is under it below the chest.** No character directly behind another's hips (the roommate stays in the doorway, 0.75 m past the foot of
// the bed; the worker is alone in his room). No tube / worm fx (the hormone bubbles are ROUND, in straight clear pipes; the shockwaves are
// round rings; Zzz are letters). No tongue anywhere. Arms never cross faces. Faces are never cropped. Signs have poles (the status sign "1 HOUR
// BEFORE" / "NO HORMONE", FOLLOW). Labels >= 6 % of the frame height and visible ON their key word ("5:59" 0, "6:00" 45, "SECRET ALARM" 145-165,
// "6:00" (dial window) 227, "5:00" 269-319, "WAKE-UP HORMONE" 292, "1 HOUR BEFORE" 311-319, "WAKE" 360-373, "6:00 ✓" 445-454, "WHERE AM I?"
// 510-534, "NO HORMONE" 535-540, FOLLOW 561). No partial words at the frame edges. Slates / labels appear only after the camera LANDS, never
// over a face. No characters entering half-cropped on holds.
// Watermark + captions + the hook text on (Alarm.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines (the
// eye-window beams + the bedroom window beams are FEATHERED). No floating box sets (the bedroom is closed: 4 walls + ceiling; the brain room
// is closed). Every set has a VISIBLE light source (the bedside clock's glow + the streetlamp; the tank + dial glow; THE SUN DISC in frame:
// the right eye window after 373 + the bedroom window in shot 3).
// World units metres. PLACES (separate world offsets):
//   ROOM (0,0,0)       THE BEDROOM (shots 1, 3, 5 = THE LOOP): a small cosy bedroom; the BED along x against the back wall (-z), its HEAD at -x
//                      (screen-left in the front cameras), BEAN lying in it on his back, head on the pillow, face turned 3/4 to the lens; the
//                      WINDOW in the back wall above the bed (the sky: pre-dawn / the sunrise + THE SUN DISC in shot 3); a round BEDSIDE TABLE
//                      beside the bed's FRONT edge at his shoulders with THE ALARM CLOCK (a red twin-bell clock, a big digital-style face); the
//                      DOOR in the back wall right of the bed (the roommate, shot 3).
//   BRAIN (1000,0,0)   THE BRAIN NIGHT SHIFT (shots 2 + 4): a cosy round control room inside his skull: the two round EYE WINDOWS high in the
//                      back wall with pink EYELID BLINDS, THE "SECRET ALARM" DIAL (right), THE WAKE-UP HORMONE TANK + VALVE WHEEL + TAP (left),
//                      clear PIPES up to the eyelid rollers, the WALL CLOCK, the "WAKE" gauge, the STATUS SIGN on its pole, the worker's armchair.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 649;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1038400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const ROOM: V3 = [0, 0, 0];
export const BRAIN: V3 = [1000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = ROOM;
export const STOP: V3 = ROOM;

/** THE HOOK TEXT (lead overlay, Alarm.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3 lines at
 *  HOOK_SIZE px @1080). BEAN's face, the clock and every label must sit below HOOK_CLEAR_Y in C1hook while it shows (cast + body + the cam
 *  pass check it). The key word punches on "alarm" (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["YOU WOKE UP", "BEFORE YOUR", "*ALARM*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.345, HOOK_CLEAR_Y = 0.37, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [45];
/** THE PAUSE (frames, [a, b)): the 0.8 s of silence after "...about an hour before." (ends 336) before "Now the weird part" (373). Shot 2
 *  glides from the tank to the eye windows in it (336-356) and lands for THE TURN on 373 (the wall clock races 5:00 -> 6:00 340-370, the WAKE
 *  gauge tops out 368). CAP_OFF = captions hidden 0-60 (the hook text is up; "Ever woke up one minute before your alarm?" ends 59). */
export const PAUSE: [number, number] = [336, 373];
export const CAP_OFF: [number, number] = [0, 60];
/** THE LOOP grid: 649 = 8 x 81.125. LOOP_N = 8 whole idle cycles per loop (CYC_P = 81.1 frames ~ 2.7 s: breathing (the quilt's whole-panel
 *  rise), the clock's glow pulse, motes, the streetlamp's faint shimmer). Every periodic idle in a looping shot (1, 5) is written as
 *  cyc(f, k) (k whole) or is still at 0 and 649. The AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 20.28 frames = 88.75 BPM; frame 0 = a
 *  downbeat; the clock TICKS on the beat). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE BEDROOM, PRE-DAWN (C1hook STILL 0-60 -> glide -> C1smug STILL 80-113) ----
  ever: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN in bed, BIG, face below the hook text, EYES SNAPPED WIDE OPEN (round,
                  //   tiny pupils locked on the clock, brows up, the quilt edge gripped at his chin in both hands), the deep-blue pre-dawn room;
                  //   in the foreground THE ALARM CLOCK reading "5:59" (>= 6 %), its bell hammer FROZEN a hair from the bell (one second before it
                  //   rings). Motion from frame 1: breathing, the clock's glow pulse, a tiny eye twitch on "woke" 8
  woke: 8,        // "Ever WOKE up one minute before your ALARM? (45)": he waits, eyes on the clock (a slow 2-drawing eye-narrow of suspense 20-40);
  alarm: 45,      //   ON 44 the digits flip to "6:00" and ON 45 IT RINGS (the hammer rattles between the bells, the clock hops, ring lines): he
                  //   SMUGLY reaches out (his near hand from the quilt edge, at chest / shoulder height, a SHORT BENT arm, 46-52) and TAPS the top
                  //   button (54): the ring is CUT SHORT before the second ring; the hand returns to the quilt edge 58-66; a smug little smile
  thats: 78,      // (glide 60-80 -> C1smug: his face + the clock, closer) "That's NOT LUCK. (93)": he slides his eyes to the LENS and gives a smug
  luck: 93,       //   eyebrow waggle (88-100), half-lidded grin; (100-113 a slow push-in toward his forehead: we are going INSIDE) -> HARD CUT 114
  // ---- shot 2 THE BRAIN NIGHT SHIFT (HARD CUT 114 "Your body"; C2dial STILL 114-232 -> glide -> C2tap STILL 250-336 -> glide (the pause)
  //      -> C2window STILL 356-410 -> glide -> C2clip STILL 428-490; "night" -> "dawn" 373-381) ----
  your2: 114,     // "Your body has its own SECRET (145) ALARM (156) CLOCK (165).": inside his head, the cosy night-shift control room (blue dark, a
  secret: 145,    //   warm glow from the dial + the tank): THE WORKER (nightcap) dozing on his feet, leaning on the big brass DIAL's crank (114-120),
  alarm2: 156,    //   snorts awake (120); ON "secret" 145 the dial's plaque "SECRET ALARM" lights up (>= 6 %: dialAt.glow), ON "clock" 165 the dial
  clock: 165,     //   face lights + its big hand TICKS once; the worker gives it a proud pat (open palm, 158-166)
  when: 190,      // "When you EXPECT (201) to wake up at SIX (227),": he yawns, takes the crank (190) and winds the big hand round (196-224): CLUNK
  six: 227,       //   ON "six" 227 the hand lands on 6 and the dial's little window shows "6:00" (dialAt.set; a bell "ding", a camera KICK)
  your3: 247,     // (glide 232-250 -> C2tap; the worker trots dial -> valve 234-250) "your brain starts PUMPING (269) a WAKE-UP HORMONE (281-292)
  pumping: 269,   //   about an HOUR (311) BEFORE (319).": the WALL CLOCK flips 4:59 -> "5:00" ON 269 (clockAt), the worker spins the red VALVE WHEEL
  wakeup: 281,    //   (252-272: both hands on the rim, chest height) and glowing orange ROUND bubbles start flowing up the clear PIPES (269 on:
  hormone: 292,   //   hormoneAt.flow, pipeBubblesAt), the tank's "WAKE-UP HORMONE" label lights ON 288-292 (>= 6 %), THE STATUS SIGN rises up its pole
  hour: 311,      //   beside the clock: "1 HOUR BEFORE" (308-313, >= 6 % ON 311-319); the WAKE gauge needle starts to climb (hormoneAt.level)
  before2: 319,
  now: 373,       // (THE PAUSE 336-373: glide 336-356 -> C2window: the two eye windows with their eyelid blinds SHUT, the pipes running up to the
  weird: 383,     //   blind rollers, the WAKE gauge between them; the wall clock RACES 5:00 -> 5:59 -> 6:00 (340-370: clockAt.roll), the gauge tops
  part: 392,      //   out on "WAKE" 368) "NOW (373) the weird part.": THE TURN: the bubbles reach the rollers: BOTH EYELID BLINDS SNAP UP (373-377,
                  //   lashes flutter) and the LOW GOLDEN SUNRISE floods in (the SUN DISC in the right eye window; LOOK night -> dawn 373-381); the
                  //   worker squints happily, nightcap ruffled
  it: 418,        // (glide 410-428 -> C2clip: the worker close, the golden light on him) "It only works if you KNOW (445) THE (450) TIME (454).": he
  know: 445,      //   holds up his SCHEDULE clipboard (chest height, 412-420: "SCHEDULE" / "6:00"), and ON "know" 445 SLAPS it with his open palm,
  time: 454,      //   ON "time" 454 a big green "✓" pops beside "6:00" (>= 6 %), a knowing wink-free nod (458-470)
  // ---- shot 3 THE SURPRISE (HARD CUT 490 "Surprise"; C3surprise STILL 490-534; another morning, look "sunrise") ----
  surprise: 490,  // "SURPRISE (490) WAKE-UP? (503)": the bedroom at sunrise (the SUN DISC rising in the window behind the bed), BEAN DEEP ASLEEP
  bang: 497,      //   (mouth open, a tiny shiny drool bead at the corner (cute, not gross), Zzz), the clock reads "6:00" but is SILENT; in the doorway
  wakeup2: 503,   //   THE ROOMMATE raises a pot + its lid (490-495) and CLASHES them ON 497 and again ON 503 (chest / face height: two round
                  //   shockwave rings, a camera KICK each): BEAN ROCKETS UP TO SITTING ON 503 -> THE MEME "THE BED-HEAD REBOOT" 504-534 (see the
                  //   header): hair blasted up, one huge spiral eye + one pinprick, a pillow crease, the quilt clutched at his chin; the "WHERE AM
                  //   I?" thought bubble pops 510 (>= 6 %) -> HARD CUT 534
  // ---- shot 4 NO HORMONE (HARD CUT 534 "No"; C4dry STILL 534-561; look "dry") ----
  no: 535,        // "NO (535) HORMONE (540).": inside his head, the same morning: the eyelid blinds BLASTED wide open (glary flat daylight), the
  hormone2: 540,  //   WORKER ASLEEP in his armchair (nightcap over his eyes, snoring Zzz), the tank EMPTY + dark, the TAP DRY (ON 538 the spout
                  //   coughs one tiny dust puff, no drop), THE STATUS SIGN flips up its pole ON 535-540: "NO HORMONE" (>= 6 %)
  // ---- shot 5 FOLLOW + THE LOOP (HARD CUT 561; C5follow STILL 561-612 -> glide 612-638 -> C1hook STILL 638-649; look "predawn") ----
  follow: 561,    // "FOLLOW (561) for more weird body FACTS (600).": the bedroom before dawn again (the clock reads "5:58"), BEAN in bed, propped on
  facts: 600,     //   the pillow, the FOLLOW sign up in his near hand (561-567: the pole held at chest height, the board beside his head screen-right,
                  //   never across his face), a proud grin, a WINK on "facts" 600; the sign POOFs 606-614 (the WHOLE sign + pole shrink uniformly)
  loop: 614,      // THE LOOP: the camera glides back to C1hook (612-638); his hand settles back on the quilt edge at his chin (614-624), he snuggles,
  snap: 640,      //   eyes close (620-628); ON 640 the clock flips to "5:59" and his EYES SNAP WIDE OPEN (640-643) = frame 0 (held 643-649)
  end: 649,
} as const;

export type Look = "predawn" | "night" | "dawn" | "sunrise" | "dry";
export type Place = "room" | "brain";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 114, look: "predawn", place: "room", light: "golden" },    // THE BEDROOM before dawn: "Ever woke up one minute before your alarm? That's not luck." (0-105)
  { id: 2, a: 114, b: 490, look: "night", place: "brain", light: "golden" },   // THE BRAIN NIGHT SHIFT (HARD CUT): "Your body has ... It only works if you know the time." (114-468); night -> dawn 373-381
  { id: 3, a: 490, b: 534, look: "sunrise", place: "room", light: "golden" },  // THE SURPRISE (HARD CUT): "Surprise wake-up?" (490-519)
  { id: 4, a: 534, b: 561, look: "dry", place: "brain", light: "golden" },     // NO HORMONE (HARD CUT): "No hormone." (535-555)
  { id: 5, a: 561, b: 649, look: "predawn", place: "room", light: "golden" },  // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (561-615)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["night", "dawn", 373, 381, "brain"],   // THE TURN "Now the weird part": the eyelid blinds snap up, the golden sunrise floods the control room
];
/** shots that share another shot's (frozen) sun: every bedroom shot uses the hook's view (one world bearing; THE LOOP 5 == 1); the second
 *  brain shot uses the first's */
export const SUN_FROM: Record<number, number> = { 3: 1, 5: 1, 4: 2 };
export const CUTS = [114, 490, 534, 561];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (5) share the hook camera; THE LOOP: endAt at 649 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 5;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every bedroom shot */
export const inRoom = (id: number) => inPlace(id, "room");
/** every brain shot */
export const inBrain = (id: number) => inPlace(id, "brain");
/** (kit compat) */
export const inStop = inRoom;
/** which 3D layer Alarm.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- story state helpers ----------------
const ramp = (t: number, t0: number, d: number) => smooth((t - t0) / d);
const T = (f: number) => f / FPS;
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 86.9 frames) */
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
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------------- BEAN's BODY CONTRACT (the buzz / name BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (cast_rl_limb rlArm + cast_tn_hand: one renderer, one
 *  sleeve, one skin tone, one ink weight, one finger-level hand set; the forearm ALWAYS drawn from the sleeve to the hand). The worker + the
 *  roommate use the SAME limb design (their own sleeves). */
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
 *  ring + little CURLED, the THUMB visible along the side), the hand in 3/4, at chest / shoulder height. Every hand is OPEN, a GRIP (the
 *  quilt edge, the clock-button press, the crank, the valve wheel, the clipboard, the pot + lid, the FOLLOW pole) or a REST, blended PER
 *  JOINT (all curls together). NO hand at the crotch, lap or hip-front; every grip at CHEST height or above. Every twist through edge-on goes through cast.ts
 *  `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions: no flips). Arms never
 *  tangle or cross a face (BEAN: the RIGHT hand owns the clock tap; the LEFT hand owns the FOLLOW pole; both rest on the quilt edge). */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE BEDROOM (local to ROOM; shots 1, 3, 5). A small, closed, cosy bedroom (floor GROUND_Y, x RM_X0..RM_X1, back wall RM_BACK_Z, front
 *  wall RM_FRONT_Z behind every camera, a flat ceiling RM_CEIL). THE BED runs along x against the back wall: the HEADBOARD at BED_X0 (-x =
 *  screen-left), the foot at BED_X1, from the back wall to its FRONT edge BED_Z1, the mattress top MATTRESS_Y. BEAN lies in it on his back:
 *  ONE window card (cast) in the vertical plane z = BEAN_CARD_Z, rolled +90 deg (head toward -x), its bed-space origin BEAN_BED_O (the
 *  mattress top under the head end); THE PILLOW + THE QUILT are drawn IN his card (sets / body draw NO 3D pillow or quilt in x BED_X0..BED_X1
 *  in front of BEAN_CARD_Z). His head centre at rest = BEAN_HEAD_BED (lying), BEAN_SIT_HEAD (sitting up, shot 3's jolt). The quilt's top edge
 *  (his chin line / hands' rest) at QUILT_EDGE_X (card x), its top surface ~QUILT_Y. THE BEDSIDE TABLE (a small round table, NIGHTSTAND_C its
 *  foot centre, NIGHTSTAND_R, top NIGHTSTAND_TOP) stands just in front of the bed's front edge at his shoulders; THE ALARM CLOCK on it
 *  (CLOCK_C the body centre, CLOCK_H tall incl. the bells, the face diameter CLOCK_FACE_D, turned CLOCK_YAW toward BEAN from facing +z;
 *  CLOCK_BTN = the top button his RIGHT fingertips press on 54). THE WINDOW (WINDOW_C, WINDOW_W x WINDOW_H) in the back wall above the bed;
 *  THE DOOR (DOOR_C, DOOR_W x DOOR_H) in the back wall right of the bed; THE ROOMMATE stands at ROOMMATE_L (shot 3, in the doorway, 0.75 m past
 *  the foot of the bed: never behind BEAN). The sunrise (shot 3) at ROOM_SUN_BEARING / EL: through the window, the disc IN the window. */
export const RM_X0 = -2.6, RM_X1 = 2.6, RM_BACK_Z = -1.5, RM_FRONT_Z = 4.5, RM_CEIL = 2.7;
export const BED_X0 = -1.3, BED_X1 = 1.0, BED_Z0 = RM_BACK_Z + 0.02, BED_Z1 = -0.25, MATTRESS_Y = 0.5, HEADBOARD_H = 1.05;
export const BEAN_CARD_Z = -0.5;
export const BEAN_BED_O: V3 = [-1.15, MATTRESS_Y, BEAN_CARD_Z];
export const BEAN_HEAD_BED: V3 = [-0.85, 0.76, BEAN_CARD_Z], BEAN_SIT_HEAD: V3 = [-0.6, 1.3, BEAN_CARD_Z];
export const QUILT_EDGE_X = -0.62, QUILT_Y = 0.68;
export const NIGHTSTAND_C: V3 = [-0.42, GROUND_Y, -0.02], NIGHTSTAND_R = 0.19, NIGHTSTAND_TOP = 0.56;
// (cam pass: reconciled with the BUILT clock: a chunky drum r 0.15, bells to ~0.95, the face 0.25 x 0.14 m; the button TOP at y 0.915: read
// clockBodyAt.btn, never CLOCK_BTN directly)
export const CLOCK_C: V3 = [-0.42, 0.7, -0.02], CLOCK_H = 0.4, CLOCK_FACE_D = 0.25, CLOCK_YAW = -0.35;
export const CLOCK_BTN: V3 = [-0.42, 0.915, -0.05];
export const WINDOW_C: V3 = [-0.15, 1.72, RM_BACK_Z], WINDOW_W = 1.25, WINDOW_H = 1.05;
export const DOOR_C: V3 = [1.75, 1.0, RM_BACK_Z], DOOR_W = 0.85, DOOR_H = 2.0;
export const ROOMMATE_L: V3 = [1.78, GROUND_Y, -0.12], ROOMMATE_SC = 1.0;
export const ROOM_SUN_BEARING = 270, ROOM_SUN_EL = 4;

/** THE BRAIN NIGHT SHIFT (local to BRAIN; shots 2 + 4): a cosy round control room inside his skull (floor GROUND_Y, x BR_X0..BR_X1, back
 *  wall BR_BACK_Z, front wall BR_FRONT_Z behind every camera, a domed ceiling peaking at BR_CEIL). THE TWO ROUND EYE WINDOWS high in the back
 *  wall (EYE_WIN_C, EYE_WIN_D across) with pink EYELID BLINDS (body: rollers on top, a lash fringe on the bottom edge; lidsAt). Between them
 *  THE "WAKE" GAUGE (WAKE_C, WAKE_D: a round dial gauge, the word "WAKE" at the top of its scale, a needle: hormoneAt.level). LEFT: THE
 *  HORMONE TANK (TANK_C its foot centre, TANK_R, TANK_H: a big glass tank of glowing orange liquid, its label plate "WAKE-UP / HORMONE" at
 *  TANK_LABEL_C facing +z, TANK_LABEL_W x TANK_LABEL_H), THE VALVE WHEEL (VALVE_C, VALVE_D, facing +z) on its outlet pipe + THE TAP SPOUT
 *  under it (SPOUT_C), THE WALL CLOCK above the tank (WALL_CLOCK_C, WALL_CLOCK_D: a round wall clock with a big digital-style face, clockAt),
 *  THE CLEAR PIPES (HORMONE_PIPE: valve -> the back wall -> up -> across above both eye windows to the blind rollers; body draws them,
 *  fx draws the bubbles in them: pipeBubblesAt), THE STATUS SIGN (a flip board on a pole: STATUS_POLE_L, the board centre STATUS_C when up,
 *  STATUS_W x STATUS_H; statusAt). RIGHT: THE "SECRET ALARM" DIAL (DIAL_C, DIAL_D: a giant brass clock dial on the back wall, 12 hour marks,
 *  ONE big hand (dialAt.angle), a little window ABOVE the centre showing "6:00" once set; its plaque "SECRET ALARM" at DIAL_PLAQUE_C,
 *  DIAL_PLAQUE_W x DIAL_PLAQUE_H), its CRANK knob at CRANK_C. THE WORKER's spots: WK_DIAL_L (114-234), WK_VALVE_L (250-490), his ARMCHAIR at
 *  CHAIR_L (shot 4: asleep in it). WORKER_SC his card scale. The sunrise (dawn / dry) at BRAIN_SUN_BEARING / EL: through the eye windows. */
export const BR_X0 = -2.4, BR_X1 = 2.4, BR_BACK_Z = -2.0, BR_FRONT_Z = 4.6, BR_CEIL = 3.95; // (cam pass) the built walls rise to 3.22, the dome peaks at 3.95 (sets_brain BR_WALL_TOP / BR_DOME_TOP)
export const EYE_WIN_C: [V3, V3] = [[-0.75, 2.6, BR_BACK_Z], [0.75, 2.6, BR_BACK_Z]], EYE_WIN_D = 0.9;
export const WAKE_C: V3 = [0, 2.6, BR_BACK_Z + 0.08], WAKE_D = 0.42;
export const TANK_C: V3 = [-1.65, GROUND_Y, -1.35], TANK_R = 0.48, TANK_H = 1.7;
export const TANK_LABEL_C: V3 = [-1.65, 0.78, TANK_C[2] + TANK_R + 0.02], TANK_LABEL_W = 0.98, TANK_LABEL_H = 0.54;
export const VALVE_C: V3 = [-0.95, 0.86, -1.2], VALVE_D = 0.44, SPOUT_C: V3 = [-0.95, 0.5, -1.12];
export const WALL_CLOCK_C: V3 = [-1.9, 2.3, BR_BACK_Z + 0.06], WALL_CLOCK_D = 0.6; // (cam pass) moved left of the left eye window (was -1.55, 2.25: it crowded the window in C2window)
export const STATUS_POLE_L: V3 = [-0.05, GROUND_Y, -1.6], STATUS_C: V3 = [-0.05, 1.75, -1.6], STATUS_W = 1.06, STATUS_H = 0.54;
export const DIAL_C: V3 = [1.3, 1.35, BR_BACK_Z + 0.06], DIAL_D = 1.0;
// (cam pass) the dial ensemble moved 0.25 m left (the worker no longer clips the right wall); the plaque as built: DIAL_C.x - 0.05, 1.1 x 0.48;
// the "6:00" window sits ABOVE the centre (DIAL_C + (0, 0.215)); the crank LOWERED to chest height of the worker (no overhead reach)
export const DIAL_PLAQUE_C: V3 = [1.25, 0.585, BR_BACK_Z + 0.08], DIAL_PLAQUE_W = 1.1, DIAL_PLAQUE_H = 0.48;
export const CRANK_C: V3 = [1.73, 0.66, -1.8];
export const WK_DIAL_L: V3 = [2.0, GROUND_Y, -1.5], WK_VALVE_L: V3 = [-0.62, GROUND_Y, -1.0], CHAIR_L: V3 = [0.15, GROUND_Y, -0.7];
export const WORKER_SC = 0.72;
/** THE HORMONE PIPE (local to BRAIN): a polyline of straight clear-glass runs (round elbows), valve outlet -> back wall -> up -> across above
 *  both eye windows (the blind rollers). Body builds the glass tube along it (radius PIPE_R); fx draws the ROUND glowing bubbles inside it. */
export const PIPE_R = 0.13;
export const HORMONE_PIPE: V3[] = [[-0.74, 0.86, -1.2], [-0.24, 0.86, -1.2], [-0.24, 0.86, -1.86], [-0.24, 3.12, -1.86], [0.75, 3.12, -1.86], [1.1, 3.12, -1.86]];
export const BRAIN_SUN_BEARING = 272, BRAIN_SUN_EL = 6;

// ---------------- soles / anchors (world) ----------------
const Rm = (x: number, y: number, z: number): V3 => at(ROOM, x, y, z);
const Br = (x: number, y: number, z: number): V3 => at(BRAIN, x, y, z);
/** BEAN's bed-space origin (world): BEAN_BED_O in every bedroom shot (he never leaves the bed; shot 3's sit-up is drawn in the same card) */
export const beanBedAt = (_id: number, _t: number): V3 => Rm(...BEAN_BED_O);
/** THE ROOMMATE's soles (world; shot 3) */
export const roommateSoles = (_id: number, _t: number): V3 => Rm(...ROOMMATE_L);
/** THE WORKER's soles (world): shot 2 at the dial until 234, trots to the valve 234-250 (during the glide), stays there to 490; shot 4 in his
 *  armchair (CHAIR_L: cast draws him SEATED, asleep). */
export const workerSoles = (id: number, t: number): V3 => {
  if (id === 4) return Br(...CHAIR_L);
  const u = keys(t * FPS, [[234, 0], [250, 1]])[0];
  return Br(WK_DIAL_L[0] + (WK_VALVE_L[0] - WK_DIAL_L[0]) * u, GROUND_Y, WK_DIAL_L[2] + (WK_VALVE_L[2] - WK_DIAL_L[2]) * u);
};

// ---------------- story state (pure functions of (id, t)) ----------------
const hm = (h: number, m: number) => `${h}:${m < 10 ? "0" : ""}${m}`;
/** THE CLOCKS (clockAt: the ONE clock contract). which: "bed" (shots 1, 3, 5: the red twin-bell BEDSIDE alarm clock, body draws it at
 *  CLOCK_C) or "wall" (shots 2, 4: the WALL CLOCK in the brain room at WALL_CLOCK_C). text: the face ("5:59" / "6:00" / ...; big chunky
 *  digital-style digits, >= 6 % on its key words). flip (envelope: a digit flip, a little bounce), roll (0..1: the wall clock's TIME-LAPSE
 *  race 340-370, the minutes rolling with a soft blur), ring (0..1 the bedside clock RINGING: 45-54 only, the first ring cut short by the tap),
 *  hammer (-1..1 the bell hammer: 0 = FROZEN a hair from the right bell (frame 0); +-1 = hitting either bell while ringing), shake (0..1 the
 *  clock hopping while it rings), tap (0..1 the top button pressed down by BEAN's fingertips 51-60), glow (0..1 the face's warm glow: a loop-safe
 *  pulse in the pre-dawn). Shot 1: "5:59" -> ON 44 "6:00"; shot 3: "6:00" SILENT (the surprise morning); shot 5: "5:58" -> ON 640 "5:59"
 *  (= frame 0). Shot 2: "4:59" -> ON "pumping" 269 "5:00" (an hour before six) -> 340-370 the race -> "6:00"; shot 4: "6:00". */
export const clockAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { which: "bed" as "bed" | "wall", text: "5:59", flip: 0, roll: 0, ring: 0, hammer: 0, shake: 0, tap: 0, glow: 0.85 + 0.15 * cycSin(f, 1) };
  if (id === 1) {
    const ring = f >= 45 && f < 54 ? 1 : 0;
    return { ...Z, text: f < 44 ? "5:59" : "6:00", flip: wob(f, 44, 1, 4), ring, hammer: ring ? pair(f) : 0, shake: ring * (0.6 + 0.4 * pair(f)), tap: keys(f, [[51, 0], [54, 1], [57, 1], [60, 0]])[0] };
  }
  if (id === 3) return { ...Z, text: "6:00", glow: 0.5 };
  if (id === 5) return { ...Z, text: f < 640 ? "5:58" : "5:59", flip: f >= 640 && f < 646 ? Math.sin(((f - 640) / 6) * Math.PI) : 0 };
  // the brain's wall clock
  if (id === 2) {
    const race = f >= 340 && f < 370, m = race ? Math.min(59, Math.floor(60 * smooth((f - 340) / 30))) : 0;
    return { ...Z, which: "wall" as const, text: f < 269 ? "4:59" : f < 340 ? "5:00" : race ? hm(5, m) : "6:00", flip: Math.max(wob(f, 269, 1, 4), wob(f, 370, 1, 4)), roll: race ? 1 : 0, glow: 1 };
  }
  return { ...Z, which: "wall" as const, text: "6:00", glow: 1 };
};
/** THE "SECRET ALARM" DIAL (shot 2; body draws it, cast's worker cranks it). angle (rad, clockwise from 12: the big hand; starts at 9 (-90 deg)
 *  and is WOUND clockwise to 6 (+180 deg) 196-227), crank (rad: the crank knob's turn = 4 x the hand's travel), set (envelope 227: the CLUNK +
 *  the window shows "6:00" from 227 (setK 0..1.12 pop)), glow (0..1 the plaque "SECRET ALARM" lights ON "secret" 145), face (0..1 the dial face
 *  lights ON "clock" 165), tick (envelope 165: the hand ticks once). Shot 4: unset (angle at 12, dark: the surprise morning was never set). */
export const dialAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { angle: 0, crank: 0, set: 0, setK: 0, glow: 0, face: 0, tick: 0 };
  const a0 = -Math.PI / 2, a1 = Math.PI, u = keys(f, [[196, 0], [227, 1]])[0], angle = a0 + (a1 - a0) * u + 0.05 * wob(f, 165, 1, 4) * Math.sin(f * 2);
  return {
    angle, crank: 4 * (angle - a0), set: wob(f, 227, 1, 6), setK: f < 225 ? 0 : keys(f, [[225, 0], [228, 1.12], [231, 1]])[0],
    glow: keys(f, [[143, 0], [148, 1]])[0], face: keys(f, [[163, 0], [167, 1]])[0], tick: wob(f, 165, 1, 4),
  };
};
/** THE WAKE-UP HORMONE (hormoneAt: the ONE hormone contract; body draws the tank / gauge / tap, fx the bubbles, lightfx the glows). spin (rad:
 *  the valve wheel, opened 1.5 turns 252-272), flow (0..1 the bubbles flowing in the pipes: from "pumping" 269, front = how far along the pipe
 *  the first bubble has got (0..1, reaches the blind rollers ~360)), level (0..1 the WAKE gauge needle: SLEEP -> WAKE 269-368), tank (0..1 the
 *  tank's fill: full, sinking a little as it pumps; shot 4 EMPTY), label (0..1 the "WAKE-UP HORMONE" label lit ON 288-292), dry (0..1 shot 4:
 *  the tap is dry), cough (envelope 538: the dry spout coughs one tiny dust puff). */
export const hormoneAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 2) return {
    spin: 3 * Math.PI * keys(f, [[252, 0], [272, 1]])[0], flow: keys(f, [[258, 0], [264, 1]])[0], front: clamp01((f - 258) / 44), level: grow(f, 269, 368),
    tank: 1 - 0.2 * grow(f, 269, 292) - 0.15 * grow(f, 292, 490), label: keys(f, [[286, 0], [292, 1]])[0], dry: 0, cough: 0,
  };
  if (id === 4) return { spin: 0, flow: 0, front: 0, level: 0, tank: 0, label: 0, dry: 1, cough: wob(f, 538, 1, 6) };
  return { spin: 0, flow: 0, front: 0, level: 0, tank: 1, label: 0, dry: 0, cough: 0 };
};
/** the ROUND glowing hormone bubbles in the pipe (world centres + radius + alpha k), evenly spaced, flowing at ~1.1 m/s behind the front
 *  (fx draws them; lightfx may glow them). Never a tube: separate round bubbles, r <= PIPE_R * 0.8. */
export const pipeBubblesAt = (id: number, t: number): { P: V3; r: number; k: number }[] => {
  const H = hormoneAt(id, t), f = t * FPS;
  if (H.flow < 0.01) return [];
  const N = 12, L = polyLen3(HORMONE_PIPE), out: { P: V3; r: number; k: number }[] = [];
  for (let i = 0; i < N; i++) {
    const u = (i / N + ((f - 258) * 0.055) / L) % 1;
    if (u > H.front) continue;
    const P = along3(HORMONE_PIPE, u);
    out.push({ P: Br(...P), r: PIPE_R * (f >= 420 ? 0.62 : 0.9 + 0.06 * hash2(i, 3)), k: H.flow * smooth((H.front - u) * 12) });
  }
  return out;
};
/** THE EYELID BLINDS over the eye windows (brain; body draws them): open (0..1.08: shut in shot 2 until "Now" 373, then they SNAP UP with a
 *  spring 373-377 and stay up; shot 4 blasted open: 1 with a little rattle), flutter (envelope: the lash fringe flutters). */
export const lidsAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 2) return { open: f < 373 ? 0 : Math.min(1.08, spring(f, 373, 0.5, 4)), flutter: wob(f, 373, 1, 6) };
  if (id === 4) return { open: 1, flutter: wob(f, 534, 0.6, 6) };
  return { open: 0, flutter: 0 };
};
/** THE STATUS SIGN (brain; body draws the board on its pole): text, up (0..1.12: the board rises up its pole into place with an overshoot;
 *  0 = parked low behind the console), flip (envelope: the board flips its face). Shot 2: "1 HOUR BEFORE" up 308-313 (>= 6 % ON 311-319),
 *  lowered 404-414 (out of C2clip); shot 4: "NO HORMONE" up 535-540. */
export const statusAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 2) return { text: "1 HOUR BEFORE", up: f < 308 ? 0 : keys(f, [[308, 0], [311, 1.12], [314, 1], [404, 1], [414, 0]])[0], flip: wob(f, 311, 1, 5) };
  if (id === 4) return { text: "NO HORMONE", up: f < 535 ? 0 : keys(f, [[535, 0], [538, 1.12], [541, 1]])[0], flip: wob(f, 538, 1, 5) };
  return { text: "", up: 0, flip: 0 };
};
/** THE WORKER (brain; cast draws him at workerSoles, WORKER_SC; he IS a tiny BEAN in a navy boiler suit + a long striped NIGHTCAP).
 *  doze (0..1 asleep on his feet leaning on the crank 114-120, snorts awake 120-124), pat (envelope 160: a proud open-palm pat on the dial's
 *  rim), yawn (0..1 a big yawn 186-198: mouth a round "O", NO tongue), crank (0..1 both hands on the crank knob at CRANK_C, winding 192-228;
 *  the knob turns with dialAt.crank), trot (0..1 the trot dial -> valve 234-250), wheel (0..1 both hands on the valve wheel's rim at chest
 *  height 250-276: it turns with hormoneAt.spin), proud (0..1 a proud bounce 292-336), dazzle (0..1 the sunrise hits him 373-392: a happy squint,
 *  the nightcap's pompom flips back), clip (0..1 the SCHEDULE clipboard up in his LEFT hand at chest height 412-490), slap (envelope 445 "know":
 *  his RIGHT open palm slaps the board), check (0..1.12 the green "✓" pops beside "6:00" ON "time" 454), nod (0..1 458-472). Shot 4: asleep (1:
 *  slumped in the armchair, the nightcap down over his eyes), snore (-1..1 a slow loop of the chest + a Zzz phase). */
export const workerAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { doze: 0, pat: 0, yawn: 0, crank: 0, trot: 0, wheel: 0, proud: 0, dazzle: 0, clip: 0, slap: 0, check: 0, nod: 0, asleep: 0, snore: 0 };
  if (id === 2) return {
    ...Z, doze: 1 - keys(f, [[120, 0], [124, 1]])[0], pat: wob(f, 160, 1, 5), yawn: keys(f, [[184, 0], [189, 1], [194, 1], [199, 0]])[0],
    crank: keys(f, [[190, 0], [196, 1], [228, 1], [233, 0]])[0], trot: keys(f, [[234, 0], [250, 1]])[0], wheel: keys(f, [[248, 0], [252, 1], [272, 1], [278, 0]])[0],
    proud: keys(f, [[290, 0], [296, 1], [330, 1], [336, 0]])[0], dazzle: keys(f, [[373, 0], [377, 1], [388, 1], [396, 0]])[0], clip: keys(f, [[426, 0], [434, 1]])[0],
    slap: wob(f, 445, 1, 6), check: f < 452 ? 0 : keys(f, [[452, 0], [455, 1.12], [458, 1]])[0], nod: keys(f, [[458, 0], [462, 1], [470, 1], [474, 0]])[0],
  };
  if (id === 4) return { ...Z, asleep: 1, snore: Math.sin(((f - 534) / 36) * Math.PI * 2) };
  return Z;
};
/** BEAN in shot 1 (the hook; values at 0 == endAt(5) at 649). stare (0..1 THE WIDE-EYED STARE at the clock: round eyes, tiny pupils on the
 *  clock, brows up, the quilt edge at his chin in both fists: 1 at 0-44), twitch (envelope 8 "woke": a tiny eye twitch), squint (0..1 a
 *  suspicious slow narrowing 20-40: "come on..."), flinch (envelope 45: the ring), reach (0..1 his RIGHT hand leaves the quilt edge, reaches
 *  to the clock's top button (CLOCK_BTN) at chest / shoulder height 46-52, taps 54, returns 57-66), smug (0..1 a smug closed-mouth smile 54-113),
 *  lookCam (0..1 his eyes slide to the LENS 84-90), waggle (-1..1 the brow waggle on "luck" 93-100). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { stare: 0, twitch: 0, squint: 0, flinch: 0, reach: 0, smug: 0, lookCam: 0, waggle: 0 };
  if (id !== 1) return Z;
  return {
    stare: 1 - keys(f, [[46, 0], [52, 1]])[0], twitch: wob(f, 8, 1, 3), squint: keys(f, [[20, 0], [32, 1], [40, 1], [44, 0]])[0], flinch: wob(f, 45, 1, 5),
    reach: keys(f, [[46, 0], [52, 1], [57, 1], [66, 0]])[0], smug: keys(f, [[54, 0], [60, 1]])[0], lookCam: keys(f, [[84, 0], [90, 1]])[0],
    waggle: f >= 92 && f < 101 ? Math.sin(((f - 92) / 9) * Math.PI * 2) : 0,
  };
};
/** THE ROOMMATE (shot 3, in the doorway; cast). raise (0..1 the pot (LEFT hand) + its round lid (RIGHT hand) come up to CHEST / FACE height
 *  490-495, OUT to the sides like cymbals), bang (envelope ON each clash BANG_F: the lid smacks the pot at chest height, two round shockwave
 *  rings (fx)), grin (0..1 a cheeky grin). Never behind BEAN; hands never at hip height. */
export const BANG_F = [497, 503];
export const roommateAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { raise: 0, bang: 0, grin: 0 };
  return { raise: keys(f, [[490, 0], [495, 1]])[0], bang: Math.max(...BANG_F.map((b) => wob(f, b, 1, 4))), grin: keys(f, [[490, 0.6], [497, 1]])[0] };
};
/** BEAN in shot 3 (THE SURPRISE). asleep (1 until 503: DEEP asleep on his back, mouth open, a slow snore: snore (-1..1), a tiny shiny drool
 *  bead at the corner of his mouth (drool 0..1: cute, not gross), Zzz (fx)), jolt (0..~1.1 spring ON 503: he ROCKETS from lying to SITTING UP
 *  in bed (his head from BEAN_HEAD_BED to BEAN_SIT_HEAD, the quilt clutched at his chin in BOTH fists, the quilt stays a flat panel over his
 *  legs)), startle (envelope 497: the first clash: he twitches, still asleep). */
export const surpriseAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { asleep: 0, snore: 0, drool: 0, jolt: 0, startle: 0 };
  const asleep = f < 503 ? 1 : 0;
  return { asleep, snore: asleep * Math.sin(((f - 490) / 30) * Math.PI * 2), drool: asleep, jolt: Math.min(1.1, spring(f, 503, 0.6, 4)), startle: wob(f, 497, 1, 4) };
};
/** THE MEME "THE BED-HEAD REBOOT" (shot 3, 504-534; see the header). meme (0..1 on 503-506, held to the cut 534), hair (0..~1.25 spring: the
 *  hair BLASTS straight up into a tall spiky crest ON 504, quivering), spiral (rad: the big eye's spiral pupil turning, ~1 turn per 20 frames),
 *  wobble (-1..1 a slow dazed head wobble), bubble (0..1.12 the "WHERE AM I?" thought bubble pops 519-522 (after the push-in lands), >= 6 %, beside his head on the
 *  side AWAY from the roommate, never over a face). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { meme: 0, hair: 0, spiral: 0, wobble: 0, bubble: 0 };
  const meme = keys(f, [[503, 0], [506, 1]])[0];
  return { meme, hair: meme * Math.min(1.25, spring(f, 504, 0.7, 6)), spiral: ((f - 503) / 20) * Math.PI * 2, wobble: meme * Math.sin(((f - 503) / 24) * Math.PI * 2),
    bubble: f < 510 ? 0 : keys(f, [[510, 0], [513, 1.12], [516, 1]])[0] };
};
/** FOLLOW + THE LOOP (shot 5; the bedroom, predawn). sign (0..1.06 the FOLLOW sign up in his LEFT fist: the pole held at chest height above the
 *  quilt, the board beside his head screen-right (never across his face): rises 561-567, held; 0 from 614), grin (0..1 561-606), wink
 *  (envelope 600 "facts"), poof (0..1 the WHOLE sign + pole shrink uniformly into puffs 606-614), settle (0..1 the hand back on the quilt edge
 *  at his chin 614-624: travelling at chest height), shut (0..1 eyes closed, snuggled 620-628 -> open again on the snap), snap (0..1 ON 640-643
 *  his eyes SNAP WIDE OPEN = the stare), stare (= hookAt.stare at 0 by 643). THE LOOP rule: at 649 every value equals hookAt at 0 and the
 *  camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, wink: 0, poof: 0, settle: 0, shut: 0, snap: 0, stare: 0 };
  if (id !== 5) return Z;
  const snap = keys(f, [[640, 0], [643, 1]])[0];
  return {
    sign: f < 561 || f >= 614 ? 0 : keys(f, [[561, 0], [565, 1.06], [567, 1]])[0], grin: keys(f, [[561, 0.6], [565, 1], [604, 1], [612, 0]])[0], wink: wob(f, 600, 1, 7),
    poof: keys(f, [[606, 0], [614, 1]])[0], settle: keys(f, [[614, 0], [624, 1]])[0], shut: keys(f, [[620, 0], [628, 1]])[0] * (1 - snap), snap, stare: snap,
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
/** "Body Alarm"'s things. BEAN: a SKY-BLUE long-sleeved pyjama top (white piping, cream buttons), the same head (skin, messy brown hair, red
 *  nose); THE PILLOW white-cream; THE QUILT a simple flat patchwork panel (mustard / teal / coral / cream squares, a cream hem stitch).
 *  THE ALARM CLOCK: a RED twin-bell clock (two brass bells + a brass hammer, little feet), a cream face with big ink digital-style digits
 *  (a warm amber glow in the dark: clockGlow). THE BEDROOM: dusty-blue walls, a white window frame, mustard curtains, a honey wood bed +
 *  headboard, a sage bedside table, a terracotta rug, a cream door; pre-dawn: a deep blue sky with a peach horizon band + a far streetlamp;
 *  sunrise: a golden sky + the sun disc. THE ROOMMATE: a green hoodie, grey joggers, a dark top-knot, a steel pot + its round lid. THE BRAIN
 *  NIGHT SHIFT: deep teal-navy quilted walls with brass trim (cute, never anatomical: no brain folds, no veins), a warm wood floor + a round
 *  rug, two round eye windows with PINK eyelid blinds + an ink lash fringe, a big brass dial with a cream face + an ink hand + a cream
 *  plaque, a glass tank of glowing ORANGE hormone, a red valve wheel, clear glass pipes, round glowing orange bubbles, a cream wall clock
 *  with ink digits, a dark status board with amber letters on a grey pole, a cream "WAKE" gauge with a red needle, a squashy plum armchair.
 *  THE WORKER: his skin + hair, a navy boiler suit, a red-and-white striped nightcap with a white pompom, fluffy grey slippers, a tan
 *  clipboard with a cream sheet + ink text + a green check. The FOLLOW sign = the pink pill. */
export const AL_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", pj: "#7ab8f0", pjDk: "#4a88c8", piping: "#ffffff", button: "#fff4dc", ink: "#241726",
  pillow: "#fff6ea", pillowDk: "#e0d4c4", quiltA: "#f0b83a", quiltB: "#2ab0a8", quiltC: "#ff7a5a", quiltD: "#fff0d8", quiltHem: "#fff4dc",
  drool: "#cfeeff", crease: "#e06a6a", zzz: "#e8f0ff",
  clock: "#e0303a", clockDk: "#a8182a", bell: "#e8b84a", bellDk: "#a87a1a", clockFace: "#fff4dc", digit: "#241726", clockGlow: "#ffc878", ring: "#fff2a8",
  wall: "#6a88c0", wallDk: "#4a5a90", frame: "#fff8ee", curtain: "#f0b83a", curtainDk: "#c08a1a", bed: "#c8945a", bedDk: "#8a5a32",
  sheet: "#f4f0f8", table: "#9ac0a0", tableDk: "#6a9070", rug: "#d8704a", door: "#fff0dc", doorDk: "#c8b090",
  skyNight: "#1a2a5a", skyNightHi: "#3a4a8a", horizon: "#ffb890", streetlamp: "#ffd890", skyDawn: "#ffc890", sun: "#ffd890",
  roomHoodie: "#4ab86a", roomHoodieDk: "#2a8a4a", roomJogger: "#8a8a98", roomHair: "#3a2418", pot: "#c8ccd4", potDk: "#8a90a0", shock: "#ffffff",
  brWall: "#2a4a6a", brWallDk: "#1a2e48", brTrim: "#d8a83a", brFloor: "#b8844a", brRug: "#e05a6a", lid: "#ff9ac0", lidDk: "#e06a98", lash: "#241726",
  dial: "#d8a83a", dialDk: "#8a6a2a", dialFace: "#fff4dc", plaque: "#fff4dc", plaqueInk: "#241726", plaqueGlow: "#ffe8a8",
  tank: "#e8f6ff", hormone: "#ff9a2a", hormoneHi: "#ffd27a", hormoneDk: "#d8661a", valve: "#e0303a", pipe: "#e8f6ff", pipeRim: "#a8c8e0",
  wallClock: "#fff4dc", wallClockRim: "#d8a83a", status: "#1a1424", statusText: "#ffb83a", pole: "#8a94a8", gauge: "#fff4dc", needle: "#e0303a",
  chair: "#8a4a8a", chairDk: "#5a2e5e",
  suit: "#2a3a7a", suitDk: "#1a2450", cap: "#e0303a", capB: "#ffffff", pompom: "#ffffff", slipper: "#b8b8c8",
  clipBoard: "#c8945a", clipSheet: "#fff8ec", clipInk: "#241726", check: "#2aa84a",
  bubble: "#ffffff", bubbleInk: "#241726",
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
// ever 0 woke 8 up 15 one 20 minute 25 before 31 your 39 ALARM 45 | (glide 60-80) that's 78 not 87 LUCK 93 | (push-in 100-113) your 114 (HARD
// CUT, THE BRAIN NIGHT SHIFT) body 120 has 127 its 132 own 138 SECRET 145 ALARM 156 CLOCK 165 when 190 you 196 expect 201 to 210 wake 214 up
// 219 at 223 SIX 227 | (glide 232-250) your 247 brain 252 starts 260 PUMPING 269 a 279 WAKE-UP 281 HORMONE 292 about 302 an 308 HOUR 311
// BEFORE 319 | [THE PAUSE 336-373; glide 336-356] NOW 373 the 379 weird 383 part 392 | (glide 410-428) it 418 only 422 works 430 if 438 you
// 442 KNOW 445 THE 450 TIME 454 | SURPRISE 490 (HARD CUT, THE SURPRISE) WAKE-UP 503 | NO 535 (HARD CUT 534, NO HORMONE) HORMONE 540 | FOLLOW
// 561 (HARD CUT) for 572 more 576 weird 584 body 592 FACTS 600 | THE LOOP glide 612-638 -> C1hook -> the snap 640 -> frame 0.
// ---- shots 1 + 3 + 5: THE BEDROOM (BEAN's head on the pillow at BEAN_HEAD_BED (screen-left), the clock on the bedside table in front of his
// shoulders; the watermark corner = plain wall / ceiling) ----
// C1hook: frame 0 + THE LOOP's landing: BEAN's face BIG (below HOOK_CLEAR_Y .37), the CLOCK "5:59" big in the foreground (below .37, never
// over his face), the quilt edge + his hands at his chin; the dark window above (under the hook text: nothing important there)
const C1hook = (f: number) => K(f, Rm(-0.5, 1.36, 1.5), Rm(-0.64, 0.86, -0.4), 44);
// C1smug (80-113): closer: his face + the clock (his smug look to the lens on "luck" 93); a slow push toward his forehead 100-113
const C1smug = (f: number, d = 0) => K(f, Rm(-0.75, 1.12, 1.1 - 0.0004 * d), Rm(-0.95, 0.82, -0.45), 44);
// C3surprise (490-503, CAM PASS): the WIDE two-shot: BEAN asleep screen-left, the ROOMMATE WHOLE in the doorway screen-right (the clashes 497 +
// 503), the SUN DISC in the window between them; ON the jolt 503 an eased 16-frame PUSH-IN to C3meme (lands 519)
const C3surprise = (f: number, d = 0) => K(f, Rm(-2.1, 1.45, 4.25 - 0.0004 * d), Rm(0.48, 1.05, -0.6), 61);
// C3meme (519-534): the push-in lands on THE MEME: his head ~1/3 of the frame screen-left, "WHERE AM I?" beside it screen-right (pops 519)
const C3meme = (f: number, d = 0) => K(f, Rm(-1.0, 1.38, 2.0 - 0.0004 * d), Rm(-0.4, 1.3, -0.5), 52);
// C5follow (561-612): BEAN in bed + the FOLLOW sign beside his head screen-right (room on the right), the clock "5:58" in the foreground
const C5follow = (f: number, d = 0) => K(f, Rm(-0.4, 1.3, 1.85 - 0.0004 * d), Rm(-0.62, 0.98, -0.45), 52);
// ---- shots 2 + 4: THE BRAIN NIGHT SHIFT (the watermark corner = plain wall / ceiling) ----
// C2dial (114-232): the worker at the big brass DIAL (plaque "SECRET ALARM" >= 6 % on 145, the dial's "6:00" window on 227), a slow drift in
const C2dial = (f: number, d = 0) => K(f, Br(1.88, 0.95, 1.8 - 0.0004 * d), Br(1.65, 0.72, -1.6), 46);
// C2tap (250-336): the valve wheel + the worker + the TANK label "WAKE-UP HORMONE" (292) + the WALL CLOCK "5:00" (269) + THE STATUS SIGN "1 HOUR
// BEFORE" (311-319), the first bubbles in the pipes
const C2tap = (f: number, d = 0) => K(f, Br(-1.5, 1.3, 3.4 - 0.0004 * d), Br(-0.95, 1.25, -1.4), 56);
// C2window (356-410, CAM PASS: high + far back so the worker, both windows, the status sign and the WHOLE dial + plaque read; the tank label
// stays out): THE TURN: both eye windows (blinds shut -> SNAP UP 373, the sun disc in the right one), the pipes up to the rollers, the
// WAKE gauge between them (tops out 368)
const C2window = (f: number, d = 0) => K(f, Br(0.2, 1.9, 4.0 - 0.0004 * d), Br(0.4, 1.4, -1.9), 56);
// C2clip (428-490): the worker close (golden light), the SCHEDULE clipboard "6:00 ✓" (>= 6 % on 445-454)
const C2clip = (f: number, d = 0) => K(f, Br(-0.45, 1.0, 0.95 - 0.0004 * d), Br(-0.58, 0.85, -0.7), 44);
// C4dry (534-561): the dry tap + the empty tank + the worker asleep in his armchair + "NO HORMONE" (>= 6 % on 535-540), the blinds blasted open
const C4dry = (f: number, d = 0) => K(f, Br(-0.1, 1.38, 3.4 - 0.0004 * d), Br(-0.82, 1.1, -1.4), 60);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(60), C1smug(80), C1smug(100, 20), K(113, Rm(-0.82, 1.0, 0.82), Rm(-0.96, 0.84, -0.45), 44)],
  2: [C2dial(114), C2dial(232, 118), C2tap(250), C2tap(350, 100), C2window(368), C2window(410, 42), C2clip(428), C2clip(490, 62)],
  3: [C3surprise(490), C3surprise(503, 13), C3meme(504), C3meme(534, 30)],
  4: [C4dry(534), C4dry(561, 27)],
  5: [C5follow(561), C5follow(612, 51), C1hook(638), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (THE DIAL CLUNK 227, THE POT-LID CLASHES 497 + 503). Never at the loop. */
const KICKS: [number, number][] = [[227, 0.0008], [497, 0.0016], [503, 0.0012]];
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
// (648 == 0); steps only on the cuts. The close-ups a touch more.
const DOFK: [number, number][] = [[0, 0.03], [60, 0.03], [80, 0.04], [113, 0.045], [114, 0.03], [489, 0.03], [490, 0.035], [533, 0.035],
  [534, 0.03], [560, 0.03], [561, 0.03], [612, 0.03], [638, 0.03], [TOTAL, 0.03]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
