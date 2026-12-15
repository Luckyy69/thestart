// "Past" (YOU LIVE IN THE PAST: everything you see already happened: light hits your eyes and your brain needs a moment to build the
// picture. THE TWIST: your brain HIDES the delay: it waits for all your senses to arrive, then plays you one perfectly synced movie, about
// a tenth of a second late): Bean Stories short, timed to ~/past-short/voice/words.json (62 words, the last word "facts." ends 21.74 s =
// frame 652; voice.wav 21.93 s; the pause is already in the voice before "Now the weird part" ("picture." ends 261 -> "Now" 301)). TOTAL 688
// frames (22.933 s) = the voice + a ~1.2 s loop tail (the FOLLOW sign POOFS, the camera glides back to the hook framing, BEAN's "?" puff
// returns, his puzzled look at the crossed-out "LIVE" board = frame 0). The mix is exactly MIX_SAMPLES = 1100800 samples at 48 kHz.
// THE FACT (SCRIPT.md): conscious visual perception lags the physical event by roughly 80-100+ ms (retinal + cortical processing), and the
// brain waits / integrates over a short window (~80-100 ms) so signals arriving at different speeds (sound, touch, sight) are perceived as
// simultaneous (Eagleman DM & Sejnowski TJ, "Motion integration and postdiction in visual awareness", Science 2000; Eagleman DM, "Brain
// time", 2009; Fujisaki et al., Nature Neuroscience 2004). Framed "about a tenth of a second".
// ON SCREEN "your brain" is THE BRAIN STUDIO: a cosy cartoon TV CONTROL ROOM / editing studio (desks, monitors, an "ON AIR" lamp, film
// reels), NEVER an anatomical brain; its crew are round wide blob workers with headsets + caps; the signals from the senses are cute
// labelled FILM CANS ("EYES", "EARS", "TOUCH") rolling on a CHEST-height conveyor: NO tubes, pipes, hoses or cables anywhere.
//
// ===================== THE CHANNEL UPDATE (user-approved standard; after "Bones") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Past.tsx exactly like bones): "YOU LIVE / IN THE / PAST" ("PAST" yellow).
//   "YOU LIVE" is 8 characters (the widest line): HookText fits the three lines at HOOK_SIZE. White with the thick dark outline, FULLY
//   VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM),
//   eases out by HOOK_OUT 75 (fade 62-75), the key word punches ON "past" (HOOK_PULSE 17). Frame 0 leaves room for it: BEAN's face, the
//   "LIVE" board + the "?" puff sit BELOW HOOK_CLEAR_Y in C1hook (never a letter over a face or a label). Captions OFF 0-50 (CAP_OFF: the
//   hook text says it), on from "Seriously." 52 at the bottom.
// 2 SHORT: 22.9 s, 4 shots, 3 hard cuts (199 under THE REEL WIPE, 301, 538), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You live in the past. Seriously."), ONE explanation ("Everything you see already happened. Light hits
//   your eyes, and your brain needs a moment to build the picture."), ONE twist ("Now the weird part. Your brain hides the delay. It waits
//   for all your senses to arrive... then plays you one perfectly synced movie."), the peak ("About a tenth of a second late."), follow.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("past" 17, "Seriously" 52, "already happened" 112-123, "Light hits
//   your eyes" 168-189, "build the picture" 235-245, "hides the delay" 359-372, "waits" 407, "senses" 428-442, "synced movie" 509-518, "tenth
//   of a second late" 548-569, "Follow" 600): glides >= 18 frames, eased, never a whip, never through a wall / prop / character. Cuts: 199
//   (THE REEL WIPE: the camera pushes into BEAN's cute cartoon EYE 189-199, a round golden FILM-REEL iris swells from the eye 191-197, full
//   cover 197-201, HARD CUT under it at 199, the reel's holes open 201-207 onto THE BRAIN STUDIO), 301 ("Now the weird part": THE CONTROL
//   CORNER in standby dark, THE "ON AIR" LAMP snaps on), 538 ("About": back in THE PARK). THE LOOP: 687 flows into 0 (C4duo glides back to
//   C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE PARK "golden" (shots 1 + 4 = THE LOOP: a golden-hour park, the LOW sun (PARK_SUN_*),
//   warm rims, long shadows, blue shade, warm haze + motes, THE SUN DISC in frame (C1hook: low in the sky screen-right, never behind a face,
//   the puff, the board, the hook letters or the watermark corner; C4duo: low beside them)) -> THE BRAIN STUDIO "studio" (shot 2: a cosy
//   warm TV studio: warm practical desk lamps, the cool-cream glow of the monitors, soft amber shade; never dark) -> **THE TURN "Now the
//   weird part" (301, HARD CUT, C3desk STILL): THE CONTROL CORNER opens in a cool blue STANDBY "dim" and THE BIG RED "ON AIR" LAMP SNAPS ON
//   (onAirAt, 301-307: a warm-red clunk with a tiny overshoot) + the monitors warm up -> "onair" by 309** (cause + effect in ONE frame) ->
//   "golden" (538-688 = frame 0).
// 4 FACES one feeling per line (BEAN: puzzled "?" at the crossed-out "LIVE" board / deadpan "Seriously." // the butterfly lands, REWINDS,
//   lands again: "ALREADY HAPPENED"; BEAN reacts LATE ("oh!") // the light trail hits his eye (a happy glint) // THE CREW: pop in + hurry
//   to build the picture, proud // THE EDITOR: the ON AIR lamp, a sly grin as she hides the "DELAY" behind a "LIVE" cover / taps her foot
//   with a stopwatch while the cans dawdle in / presses PLAY, ta-da "SYNCED" // BEAN + PAL: THE MEME / proud FOLLOW -> puzzled "?" again =
//   frame 0).
//   THE MEME ONLY at the peak (538-599): "THE BUFFERING FACE" (bufferAt): PAL (BEAN's friend) offers BEAN a HIGH FIVE (an open palm at
//   SHOULDER height, 538-544); BEAN FREEZES mid-smile (every part of him stops, his smile stuck half-way, eyes open + level, cute) with a
//   little LOADING SPINNER (glyph drawSpinner: a ring of dots) turning over his head 544-578 while the "-0.1 s" WATCH BADGE pops beside him
//   ON "tenth" 548; PAL waits, palm up, brows climbing patiently; ON "late." the spinner pings away (578-583) and BEAN high-fives a beat LATE
//   (583: BOTH palms OPEN, fingers together, meeting at SHOULDER height between them, a star pop); both grin. NEW vs earlier shorts: NOT the
//   buffering STARE (name: spinners IN the eyes), NOT the sunglasses + spinner (swallow), NOT the slow clap, statue, secondhand cringe,
//   mirror wink, smug brow wiggle, dead-inside deflate, who-dis chin tuck, totally-normal sip, smug chew, stare-down, nope, side-eye, proud
//   nightlight, proud parent tear; the gag is THE LATE HIGH FIVE; no wink, no jaw drop.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; a LONG-SLEEVED teal hoodie (cuffs at both wrists)
// over a white tee, navy jeans, white sneakers); PAL (BEAN's friend, shot 4 only: a generic cartoon bean, curly dark hair, a LONG-SLEEVED
// mustard sweater (cuffs), green trousers, white sneakers; no name shown); THE CREW (round WIDE blob workers, wider than tall, NEVER tall
// capsules: soft lavender-blue with big cute eyes, chunky HEADSETS (a round ear cup + a tiny round mic on a SHORT stub: never a long wire)
// and little caps); THE EDITOR (the crew boss: a round wide warm-orange blob with a big headset, a little beret-free cap and round glasses
// (clear, cute eyes behind), seen behind her desk chest-up); THE BUTTERFLY (a cute round-winged cartoon butterfly). No logos, brands, real
// people, real portraits or platform UI. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright middle finger; blends included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Points (none
// planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder height. Every hand is OPEN, a GRIP (the FOLLOW
// pole, a puzzle piece, the editor's stopwatch, the "LIVE" cover's edge, a coffee mug: all at CHEST height or above), a PRESENT / TA-DA (open
// palms at chest height), a WAVE (an open palm at shoulder height), THE HIGH FIVE (an OPEN palm, fingers together, at SHOULDER height), a
// PRESS (a flat open palm coming DOWN onto the PLAY dome at desk height in front of the editor's CHEST: the desk top is her chest height) or
// a REST. Arms SHORT and BENT, with SLEEVES (clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm; no long tan arm curves). Hands
// NEVER pass in front of anyone's lower belly, hips or crotch; transitions travel at CHEST HEIGHT or above; NO hands in laps. NOTHING stick-
// or knob-shaped is ever held or gripped at belly / hip height (no canes, levers, handles, telescopes, joysticks, microphones on stands: the
// PLAY control is a big round DOME, the stopwatch is round + held at chest height, the headset mics are tiny round buds). No character
// directly behind another's hips (THE EDITOR stands BEHIND HER DESK, nobody near her; the crew stand BESIDE the picture table, one behind
// the table, never behind a character). No tube / worm / hose / pipe / cable / ribbon fx anywhere (THE LIGHT TRAIL is a stream of separate
// little round sparkles over a faint feathered glow, never a solid tube; the conveyor is a chunky box belt; no wires on headsets, monitors
// or lamps). No tongue anywhere (open mouths are dark plum with NO pink lower fill). No nose-picking. No smoking (no pipe!), no alcohol
// (coffee mugs only). Eyes stay CUTE CARTOON EYES (never bloodshot, veiny, realistic or anatomical; the push INTO BEAN's eye goes into a
// flat cute cartoon eye and THE REEL WIPE takes over: no iris texture, no retina, no optic nerve). Arms never cross faces. Faces are never
// cropped. Signs have poles: the FOLLOW board + pole appear TOGETHER as ONE piece (never a bare pole in a fist); the "LIVE" board stands on
// its own chunky post. Labels >= 6 % of the frame height and READABLE ON their key word ("ALREADY HAPPENED" 123, "DELAY" 345-358, "LIVE"
// cover 367-388, "EARS" / "TOUCH" / "EYES" 428-452, "SYNCED" 509-518, "-0.1 s" 548-569, FOLLOW 606+): SETTLED (no scaling, no motion blur) on
// the key-word frame. No partial words on holds. Slates / labels appear only after the camera LANDS, never over a face. Nobody enters
// half-cropped on a hold. No tall pink capsule silhouettes (the FOLLOW pill is a horizontal board; the crew are round + wide).
// Watermark + captions + the hook text on (Past.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft
// lines. No floating box sets (THE PARK reaches far hills under the low sun; THE BRAIN STUDIO is a CLOSED room with a ceiling). Every set
// has a VISIBLE light source (THE SUN DISC in the park; the desk lamps + monitors in the studio; THE ON AIR LAMP in the control corner). No
// full-black frames (THE REEL WIPE is warm gold; the standby "dim" is a readable blue).
// World units metres. PLACES (separate world offsets):
//   PARK (0,0,0)        THE PARK (shots 1 + 4 = THE LOOP): a golden-hour park lawn: BEAN standing on the grass, the little "LIVE" BOARD on
//                       its chunky post screen-left of him (its red "LIVE" crossed out + a "REPLAY" stamp), a big shade tree behind, a flower
//                       bed in front-left (THE FLOWER the butterfly lands on), far trees + soft hills + a little far town under the low sun;
//                       PAL (shot 4 only) screen-right of BEAN, out of C1hook's frame.
//   STUDIO (1000,0,0)   THE BRAIN STUDIO (shots 2 + 3): a cosy cartoon TV control room (a CLOSED room): shot 2 = THE PICTURE BAY (the big
//                       WALL MONITOR on the back wall, THE PICTURE TABLE (a big tilted light-table screen at crew chest height) where the
//                       crew build the picture like a jigsaw, a piece cart, film-reel shelves); shot 3 = THE CONTROL CORNER on the LEFT side
//                       wall (faces +x): THE "ON AIR" LAMP high on the wall, THE EDIT MONITOR, THE EDITOR's desk with THE DELAY CLOCK + THE
//                       PLAY DOME on it, THE CONVEYOR at chest height bringing THE FILM CANS in from a wall hatch.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 688;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1100800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const PARK: V3 = [0, 0, 0];
export const STUDIO: V3 = [1000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = PARK;
export const STOP: V3 = PARK;
export const PLAZA: V3 = PARK;
export const ROOF: V3 = PARK;
export const PROM: V3 = PARK;

/** THE HOOK TEXT (lead overlay, Past.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT (fade 62-75); its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3
 *  lines at HOOK_SIZE @1080). BEAN's face, the "LIVE" board + the "?" puff sit below HOOK_CLEAR_Y while it shows (C1hook). The key word
 *  punches on "past" (HOOK_PULSE). */
export const HOOK_LINES = ["YOU LIVE", "IN THE", "*PAST*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 132, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [17];
/** THE BREATH (frames, [a, b)): the gap after "...build the picture." (ends 261) before "Now the weird part" (301): the crew admire their
 *  finished picture, sip coffee, the wall monitor shows it; HARD CUT 301. CAP_OFF = captions hidden 0-50 (the hook text is up and says it;
 *  "Seriously." 52 is the first caption, at the bottom). */
export const PAUSE: [number, number] = [261, 301];
export const CAP_OFF: [number, number] = [0, 50];
/** THE LOOP grid: 688 frames = 8 x 86 EXACTLY. LOOP_N = 8 whole idle cycles per loop (CYC_P = 86 frames = 2.8667 s: breathing, the puff's
 *  bob, the board's dot pulse, motes). Every periodic idle in a looping shot (1, 4) is written as cyc(f, k) (k whole) or is still at 0 and
 *  688. The AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 21.5 frames = 83.72 BPM, 32 beats per loop = exactly 34400 samples per beat;
 *  frame 0 = a downbeat). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE PARK (golden; C1hook STILL 0-76 -> glide 76-96 -> C1flower STILL 96-140 -> THE TRAIL RIDE 140-166 -> C1eye STILL 166-189 ->
  //      the PUSH 189-199 (RIDE) into BEAN's eye under THE REEL WIPE 191-207; HARD CUT 199 under it) ----
  you: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN BIG, FULLY in frame (head to sneakers), standing on the golden lawn,
                  //   PUZZLED (hookAt.confused: brows up, a small wavy "hm" mouth), his eyes + a small head turn toward THE "LIVE" BOARD
                  //   beside him screen-LEFT (hookAt.look 1): a little outdoor screen on a chunky post showing a red "LIVE" (a red dot + the
                  //   word) CROSSED OUT with a fat red X and a "REPLAY" STAMP slapped across it (liveAt: static, loop-safe); a "?" PUFF
                  //   beside his head screen-RIGHT (puffAt); THE SUN DISC low in the sky screen-right. Faces, board + puff below
                  //   HOOK_CLEAR_Y. Motion from frame 1 (the puff bob, breathing, the board's dot pulse, motes)
  live: 7,
  past: 17,       // the hook's "PAST" punches ON 17; BEAN's brows climb (hookAt.brow 12-18)
  seriously: 52,  // "SERIOUSLY.": a DEADPAN look straight into the lens (look 1 -> 0 over 44-50, deadpan 46-80: flat mouth, level eyes,
                  //   ONE slow nod 52-64); the "?" puff pops away (puffAt 53-59)
  // the glide 76-96 (to THE FLOWER: BEAN turns his head to watch it (hookAt.watch 78-94); he stays in frame, mid-ground screen-right)
  everything: 86, // "EVERYTHING you SEE": THE BUTTERFLY flutters in (butterflyAt 86-104) and LANDS on THE FLOWER ON "see" 104 (a soft bounce)
  see: 104,
  already: 112,   // "ALREADY HAPPENED": THE REWIND: the whole moment rewinds like a tape (butterflyAt.rewind 112-118: the butterfly flies
  happened: 123,  //   BACKWARD up off the flower, wings still, little reverse speed lines) + THE REPLAY FRAME overlay (ov_replay.tsx: viewfinder
                  //   corners + a rewind icon, 111-144), then it REPLAYS (lands again 118-122) and the "ALREADY HAPPENED" STAMP slams down,
                  //   SETTLED ON "happened" 123 (stampAt: lands from 116); BEAN reacts LATE (hookAt.react 126-136: brows up, a small round
                  //   "oh!" mouth, a happy little bounce): he only just saw it
  // THE TRAIL RIDE 140-166 (RIDE: the camera travels along THE LIGHT TRAIL from the flower toward BEAN's face; a travel, it LANDS on C1eye)
  light: 168,     // "LIGHT HITS your EYES": C1eye: BEAN's face big (3/4), THE LIGHT TRAIL (beamAt: a stream of little warm round sparkles over a
  hits: 176,      //   faint feathered glow, flowing from the flower) reaches his cute cartoon eye ON "hits" 176 (beamAt.hit 176-184: a happy
  eyes: 189,      //   eye-shine flare + a tiny glint fx; the eye stays cute, never anatomical)
  // the PUSH 189-199 (RIDE, accelerating into his eye's dark pupil disc: a travel, no landing) + THE REEL WIPE (ov_reel.tsx, reelAt): from the
  //   eye's spot (EYE_SCR) a round golden FILM REEL (warm gold, round holes, ink rims, a spin) swells over the whole frame 191-197, full cover
  //   197-201, HARD CUT 199 ("and" 199) under it, then the reel's holes OPEN 201-207 onto THE BRAIN STUDIO
  // ---- shot 2 THE BRAIN STUDIO: THE PICTURE BAY (HARD CUT 199 under the wipe; C2bay STILL 199-301; "studio") ----
  and: 199,
  brain: 207,     // "and YOUR BRAIN": THE CREW pop up behind + beside THE PICTURE TABLE (crewAt.pop 201-212: springy squash) with a cheery hello
                  //   wave (crewAt.hello 206-216)
  needs: 215,     // "NEEDS A MOMENT TO BUILD THE PICTURE": the crew HURRY (crewAt.hurry 214-244): they toss JIGSAW PIECES of the picture from
  moment: 224,    //   their mittens at chest height onto THE PICTURE TABLE (pieceAt: 9 pieces fly in over 6 frames each and snap ON PIECES[k],
  build: 235,     //   217..241); the picture (the park, the flower + the butterfly, the sun) is COMPLETE + SETTLED ON "picture" 245 (puzzleAt
  picture: 245,   //   1 from 244), a soft glow (picGlowAt 244-258); the big WALL MONITOR flicks from soft static to the finished picture 244-250
  pause: 261,     // THE BREATH (261-301): the crew admire it, proud (crewAt.proud 246-262), then sip COFFEE MUGS at chest height (crewAt.mug
                  //   266-300), blinks; HARD CUT 301
  // ---- shot 3 THE CONTROL CORNER (HARD CUT 301 "Now"; C3desk STILL 301-410 -> glide 410-428 -> C3belt STILL 428-458 -> glide 458-476 ->
  //      C3play STILL 476-538; "dim" -> "onair" 301-309) ----
  now: 301,       // "NOW the weird part.": THE CONTROL CORNER in a cool blue STANDBY "dim" (readable, never black): THE BIG RED "ON AIR" LAMP
  weird: 311,     //   SNAPS ON ON 301 (onAirAt.on: already 0.4 on the cut frame, overshoot 1.3 at 303, settled 307) + the monitors warm up ->
  part: 319,      //   "onair" by 309 (LOOK_RAMPS); THE EDITOR swivels to the lens behind her desk (editorAt.swivel 303-312), a sly look
  your3: 345,     // "YOUR BRAIN HIDES THE DELAY": THE DELAY CLOCK on her desk shows a red GAP wedge labelled "DELAY" (there from 301, readable
  hides: 359,     //   345-358); ON "hides" she slides a blue "LIVE" COVER over the wedge with an open palm at chest height (delayCoverAt
  delay: 372,     //   359-366, SETTLED from 367: ON "delay" 372 the clock reads "LIVE"), a sly grin + an innocent palms-out ta-da 372-386
  it: 402,        // "IT WAITS FOR ALL YOUR SENSES TO ARRIVE...": THE FILM CANS ("EARS", "TOUCH", "EYES") leave the wall hatch together at 404
  waits: 407,     //   and roll along THE CONVEYOR (chest height) at different speeds (cansAt: EARS arrives 418, TOUCH 426, EYES (the slowpoke,
  senses: 428,    //   wobbling) 452); the editor WAITS: a round STOPWATCH held up at chest height + an impatient foot tap (editorAt.watch / tap
  arrive: 442,    //   404-452) ON "waits" 407; ON EYES' arrival 452 she clicks the stopwatch, relieved (editorAt.relief 452-462)
  then: 468,      // "THEN PLAYS YOU ONE PERFECTLY SYNCED MOVIE.": (glide 458-476 -> C3play) she PRESSES THE BIG PLAY DOME ON 479 (playAt.press:
  plays: 474,     //   a flat palm down onto the round dome, a clunk) -> THE EDIT MONITOR plays the movie (the park: BEAN + the butterfly, all in
  synced: 509,    //   sync; playAt.movie 480-492) and a "SYNCED" STAMP slams onto the screen, SETTLED ON "synced" 509 (stampAt); the editor's
  movie: 518,     //   proud ta-da (editorAt.tada 512-532)
  // ---- shot 4 THE PARK: THE PEAK = THE MEME + FOLLOW + THE LOOP (HARD CUT 538 "About"; C4duo STILL 538-660 -> glide 660-680 -> C1hook STILL
  //      680-688) ----
  about: 538,     // "ABOUT A TENTH OF A SECOND LATE.": THE MEME "THE BUFFERING FACE" (bufferAt; see the header): PAL offers the HIGH FIVE
  tenth: 548,     //   (538-544), BEAN FREEZES mid-smile + THE SPINNER over his head (544-578), the "-0.1 s" WATCH BADGE beside him SETTLED ON
  second: 560,    //   "tenth" 548 (held to 590), PAL waits (brows climb); the spinner pings away 578-583 and the LATE HIGH FIVE lands ON 583
  late: 569,      //   (both open palms at shoulder height, a star pop); both grin 584-600
  meme: 538,
  follow: 600,    // "FOLLOW for more weird body FACTS.": the FOLLOW sign pops up in BEAN's RIGHT fist (600-606: the board + pole as ONE piece,
  facts: 639,     //   scaling about the grip; the pole at CHEST height, the board screen-LEFT of his head (FOLLOW_C)); a proud grin + a little
                  //   nod (615-631); PAL grins + gives a little wave (640-656)
  loop: 652,      // THE LOOP: the sign POOFS (652-660: it shrinks uniformly into puffs); the camera glides back to C1hook (660-680: PAL leaves
                  //   the frame screen-right during the glide, never on a hold); BEAN's "?" puff pops back (672-680), his puzzled look at
                  //   the "LIVE" board returns (664-680) = frame 0 (THE LOOP)
  end: 688,
} as const;

export type Look = "golden" | "studio" | "dim" | "onair";
export type Place = "park" | "studio";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 199, look: "golden", place: "park", light: "golden" },     // THE PARK: "You live in the past. Seriously. Everything you see already happened. Light hits your eyes," (0-198) + the push + THE REEL WIPE
  { id: 2, a: 199, b: 301, look: "studio", place: "studio", light: "golden" }, // THE PICTURE BAY (HARD CUT under the wipe): "and your brain needs a moment to build the picture." (199-261) + THE BREATH
  { id: 3, a: 301, b: 538, look: "dim", place: "studio", light: "golden" },    // THE CONTROL CORNER (HARD CUT): "Now the weird part. ... one perfectly synced movie." (301-529); dim -> onair 301-309
  { id: 4, a: 538, b: 688, look: "golden", place: "park", light: "golden" },   // THE PARK: "About a tenth of a second late. Follow for more weird body facts." (538-652) + THE MEME + THE LOOP
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 199 is hidden under THE REEL WIPE overlay) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["dim", "onair", 301, 309, "studio"],   // THE TURN "Now the weird part": THE ON AIR LAMP snaps on
];
/** shots that share another shot's (frozen) sun: the park's end uses the hook's (THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 4: 1 };
export const CUTS = [199, 301, 538];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (4) share the park + the hook camera; THE LOOP: endAt at 688 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 4;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every park shot (1, 4) */
export const inPark = (id: number) => inPlace(id, "park");
/** THE BRAIN STUDIO (2 THE PICTURE BAY + 3 THE CONTROL CORNER) */
export const inStudio = (id: number) => inPlace(id, "studio");
/** (kit compat) */
export const inProm = inPark;
export const inStop = inPark;
export const inPlaza = inPark;
export const inRoof = inPark;
export const inStreet = inPark;
/** which 3D layer Past.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 86 frames) */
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
 *  ON HEART (a flat palm on the chest, fingers together), THE HIGH FIVE (an OPEN palm at shoulder height) or a REST, blended PER JOINT (all curls together). NO hand at the crotch,
 *  lap, hip-front or belly; every grip at CHEST height or above. Every twist through edge-on goes through cast.ts `safeTurn`; arm moves blend
 *  WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions: no flips). Arms never tangle or cross a face (the
 *  FOLLOW board SCREEN-LEFT of BEAN's head, the pole never slanting across a face). PAL uses the SAME limb + hand design; THE CREW + THE EDITOR use mitten-ish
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
 *  low sun). BEAN STANDS at BEAN_L (his soles; facing +z = the lens, turned BEAN_YAW), his head at ~BEAN_HEAD. THE "LIVE" BOARD (body's) stands
 *  screen-LEFT of him on its own chunky post (post foot LIVE_POST_C, the screen centre LIVE_C, LIVE_W x LIVE_H, facing the lens; its screen
 *  centre at BEAN's chest / shoulder height, never above HOOK_CLEAR_Y in C1hook). The "?" PUFF (fx) floats at PUFF_C beside BEAN's head
 *  screen-RIGHT (PUFF_R). THE FLOWER BED (props') front-left of BEAN at FLOWER_BED_C (FLOWER_BED_W x FLOWER_BED_D); THE FLOWER (body's, the
 *  landing spot) with its round head at FLOWER_C (FLOWER_R). THE BUTTERFLY (fx) flies along FLY_PTS onto the flower. THE LIGHT TRAIL (lightfx)
 *  runs along TRAIL_PTS from the flower to BEAN's screen-left eye (TRAIL_PTS' last point: cast keeps his eye there in shot 1 from 166;
 *  lightfx may read cast eyesAt for the exact end). PAL (shot 4 only) stands at PAL_L facing BEAN 3/4 (PAL_YAW), OUT of C1hook's frame
 *  (screen-right); THE HIGH FIVE meets at HIFIVE_C (shoulder height, between them). THE SPINNER (fx) over BEAN's head at SPIN_C (SPIN_R); THE
 *  "-0.1 s" WATCH BADGE (fx) at WATCH_C (WATCH_R) screen-left of BEAN's head. The FOLLOW board (shot 4) sits screen-LEFT of BEAN's head
 *  (FOLLOW_C: cast's exact signAt), above the "LIVE" board. A big shade TREE behind them at TREE_C (its canopy NEVER in the watermark corner).
 *  The push dives into BEAN's eye: it projects to ~EYE_SCR at the start of THE REEL WIPE (191) (the cam pass aligns it). The low sun at
 *  PARK_SUN_BEARING / EL (THE SUN DISC: C1hook low in the sky SCREEN-RIGHT above the far hills; C4duo low beside them; never behind a face,
 *  the puff, the boards, the badge, the spinner, the hook letters or the watermark corner). */
export const BEAN_L: V3 = [0, GROUND_Y, 0.1], BEAN_YAW = 0.08;
export const BEAN_HEAD: V3 = [0, 1.32, 0.12];
export const LIVE_POST_C: V3 = [-0.64, GROUND_Y, 0.02], LIVE_C: V3 = [-0.64, 1.0, 0.06], LIVE_W = 0.52, LIVE_H = 0.38;
export const PUFF_C: V3 = [0.39, 1.28, 0.22], PUFF_R = 0.13;
export const FLOWER_BED_C: V3 = [-1.15, GROUND_Y, 1.05], FLOWER_BED_W = 0.9, FLOWER_BED_D = 0.5;
export const FLOWER_C: V3 = [-1.0, 0.62, 1.12], FLOWER_R = 0.11;
/** THE BUTTERFLY's flight (world-local to PARK): from off-frame screen-left, a lazy looping path, the last point = perched on THE FLOWER */
export const FLY_PTS: V3[] = [[-2.3, 1.35, 1.6], [-1.75, 1.05, 1.5], [-1.45, 1.2, 1.25], [-1.15, 0.9, 1.2], [FLOWER_C[0], FLOWER_C[1] + 0.06, FLOWER_C[2]]];
/** THE LIGHT TRAIL (world-local to PARK): from THE FLOWER (where the butterfly sits) up to BEAN's screen-left eye (a gentle arc) */
export const TRAIL_PTS: V3[] = [[FLOWER_C[0], FLOWER_C[1] + 0.08, FLOWER_C[2]], [-0.75, 1.0, 0.95], [-0.42, 1.25, 0.62], [-0.07, 1.36, 0.3]];
export const PAL_L: V3 = [0.78, GROUND_Y, 0.42], PAL_YAW = -0.85;
export const PAL_HEAD: V3 = [0.78, 1.3, 0.44];
export const HIFIVE_C: V3 = [0.4, 1.14, 0.34];
export const SPIN_C: V3 = [-0.02, 1.9, 0.15], SPIN_R = 0.15;   // (QA fix B1) big + clear above his hair in C4meme
export const WATCH_C: V3 = [0.5, 2.0, 0.25], WATCH_R = 0.24;    // (QA fix B1) up between the two heads ("-0.1 s" >= 6 % in C4meme)
export const FOLLOW_C: V3 = [-0.4, 1.72, 0.2], FOLLOW_W = 0.56, FOLLOW_H = 0.26;
export const TREE_C: V3 = [-2.8, GROUND_Y, -3.4];
export const EYE_SCR: [number, number] = [0.35, 0.5];
export const PARK_SUN_BEARING = 278.5, PARK_SUN_EL = 6;   // cam pass: 278.5 puts THE SUN DISC low screen-right in C1hook ABOVE the '?' puff (never behind it) and above PAL's head in C4duo

/** THE BRAIN STUDIO (local to STUDIO; shots 2 + 3): a cosy cartoon TV CONTROL ROOM (a CLOSED room: floor GROUND_Y, x ST_X0..ST_X1, back wall
 *  ST_BACK_Z, front wall ST_FRONT_Z behind every camera, ceiling ST_CEIL).
 *  THE PICTURE BAY (shot 2, looking toward -z): THE WALL MONITOR on the back wall at WALL_MON_C (WALL_MON_W x WALL_MON_H); THE PICTURE TABLE
 *  (a chunky desk at TABLE_C, TABLE_W x TABLE_D, top TABLE_H = the crew's chest) carrying THE PICTURE (a big light-table screen centred at
 *  PIC_C, PIC_W x PIC_H, tilted back PIC_TILT rad toward the lens; 3 x 3 jigsaw slots: piecePt(k)); THE PIECE CART at CART_C (top CART_H);
 *  THE CREW (round blob workers, head top ~CREW_H, chest ~CREW_CHEST_Y, scale CREW_SC): "c0" + "c1" BESIDE the table's front corners (CREW_L,
 *  turned CREW_YAW toward the table), "c2" BEHIND the table (its lower body hidden by it), never behind a character.
 *  THE CONTROL CORNER (shot 3, the LEFT side wall, everything faces +x): THE "ON AIR" LAMP high on the wall at ONAIR_C (ONAIR_W x ONAIR_H);
 *  THE EDIT MONITOR on the wall at EDMON_C (EDMON_W x EDMON_H); THE EDITOR's DESK at DESK_C (DESK_W along z x DESK_D, top DESK_H = her chest);
 *  THE EDITOR stands BEHIND it at EDITOR_L (facing +x); on the desk top: THE DELAY CLOCK (standing, faces +x) at CLOCK_C (CLOCK_R) and THE
 *  PLAY DOME at PLAY_C (PLAY_R); THE CONVEYOR at chest height (BELT_Y) from the wall HATCH at BELT_A to its end stop at BELT_B (beside the
 *  desk); THE FILM CANS stand on edge in little cradles, lids to the lens, CAN_R, and stop in their slots canSlotPt(i). "c0" waits by the belt
 *  (CREW3_L). Keys: the studio's work light (STUDIO_KEY_BEARING / EL); the on-air key (ONAIR_KEY_BEARING / EL). */
export const ST_X0 = -3.2, ST_X1 = 3.2, ST_BACK_Z = -3.0, ST_FRONT_Z = 5.0, ST_CEIL = 3.2;
export const WALL_MON_C: V3 = [0, 1.78, ST_BACK_Z + 0.06], WALL_MON_W = 2.2, WALL_MON_H = 1.24;
export const TABLE_C: V3 = [0, GROUND_Y, -1.35], TABLE_W = 1.6, TABLE_D = 0.8, TABLE_H = 0.5;
export const PIC_C: V3 = [0, 0.66, -1.32], PIC_W = 1.3, PIC_H = 0.86, PIC_TILT = 1.25;   // cam pass: flatter (lying back) so c2's face reads over its top edge in C2bay
export const CART_C: V3 = [-2.1, GROUND_Y, -1.0], CART_H = 0.5;
export const CREW_H = 0.85, CREW_CHEST_Y = 0.5, CREW_SC = 0.62;
export type CrewWho = "c0" | "c1" | "c2";
export const CREW_L: Record<CrewWho, V3> = { c0: [-0.9, GROUND_Y, -1.3], c1: [0.9, GROUND_Y, -1.3], c2: [0.0, GROUND_Y + 0.2, -2.25] };   // (QA fix B3) c0 / c1 wider apart, c2 up on a step (hidden behind the table): every face over the table   // cam pass: c0 / c1 beside the table ends, c2 behind its centre (no overlaps; all three faces in C2bay)
export const CREW_YAW: Record<CrewWho, number> = { c0: 0.5, c1: -0.5, c2: 0 };
export const ONAIR_C: V3 = [ST_X0 + 0.08, 2.05, 1.2], ONAIR_W = 0.72, ONAIR_H = 0.3;   // cam pass: lower (just above the edit monitor) + a touch toward -z: clear of the watermark corner in C3desk AND C3play
export const EDMON_C: V3 = [ST_X0 + 0.07, 1.5, 1.35], EDMON_W = 1.15, EDMON_H = 0.68;
export const DESK_C: V3 = [-2.3, GROUND_Y, 1.35], DESK_W = 1.7, DESK_D = 0.62, DESK_H = 0.5;
export const EDITOR_L: V3 = [-2.56, GROUND_Y, 1.5];   // (QA fix B2) a touch off the wall: her card never dips into it in the diagonal C3belt
export const CLOCK_C: V3 = [-2.3, DESK_H + 0.32, 0.68], CLOCK_R = 0.3;
export const PLAY_C: V3 = [-2.12, DESK_H + 0.06, 1.78], PLAY_R = 0.13;
export const BELT_Y = 0.55, BELT_A: V3 = [-2.3, 0.55, 4.6], BELT_B: V3 = [-2.3, 0.55, 2.5], BELT_W = 0.42;
export const CAN_R = 0.14;
export const CREW3_L: V3 = [0.4, GROUND_Y, 4.5];   // (QA fix B2) out of every shot-3 camera (C3belt now looks from the hatch side)   // cam pass: by the hatch end, out of every shot-3 camera (C3belt is a close cans-only side view)
export const STUDIO_KEY_BEARING = 70, STUDIO_KEY_EL = 45;
export const ONAIR_KEY_BEARING = 20, ONAIR_KEY_EL = 35;

// ---------------- soles / anchors (world) ----------------
const Pk = (x: number, y: number, z: number): V3 => at(PARK, x, y, z);
const St = (x: number, y: number, z: number): V3 => at(STUDIO, x, y, z);
/** BEAN's soles (world) in every park shot (1, 4) */
export const beanSoles = (_id: number, _t: number): V3 => Pk(...BEAN_L);
/** PAL's soles (world; shot 4 only) */
/** cam pass: after his bye wave PAL SKIPS off screen-right (656-678) so C1hook (680-688 = frame 0) never shows him (a little hop per step) */
export const palSoles = (_id: number, t: number): V3 => {
  const f = t * FPS, u = smooth((f - 656) / 22), hop = f > 656 && f < 678 ? 0.035 * Math.abs(Math.sin(((f - 656) / 5.5) * Math.PI)) : 0;
  return Pk(PAL_L[0] + 0.75 * u, PAL_L[1] + hop, PAL_L[2]);
};
/** the "?" puff centre (world; shots 1 + 4) */
export const puffPt = (): V3 => Pk(...PUFF_C);
/** THE "LIVE" BOARD's screen centre (world; shots 1 + 4) */
export const livePt = (): V3 => Pk(...LIVE_C);
/** THE FLOWER's head (world; the butterfly perches on it; the light trail starts here) */
export const flowerPt = (): V3 => Pk(...FLOWER_C);
/** THE BUTTERFLY's point at flight progress u 0..1 (world) */
export const flyPt = (u: number): V3 => { const p = along3(FLY_PTS, u); return Pk(...p); };
/** THE LIGHT TRAIL's point at u 0..1 (world; 0 = the flower, 1 = BEAN's eye) */
export const trailPt = (u: number): V3 => { const p = along3(TRAIL_PTS, u); return Pk(...p); };
/** THE HIGH FIVE's meeting point (world; shot 4: both palms meet here ON 583) */
export const hifivePt = (): V3 => Pk(...HIFIVE_C);
/** THE SPINNER (over BEAN's head) + THE "-0.1 s" WATCH BADGE (world; shot 4) */
export const spinPt = (): V3 => Pk(...SPIN_C);
export const watchPt = (): V3 => Pk(...WATCH_C);
/** THE CREW's soles (world): shot 2 at CREW_L; shot 3 "c0" by the belt (CREW3_L) */
export const crewSoles = (id: number, who: CrewWho): V3 => (id === 3 ? St(...CREW3_L) : St(...CREW_L[who]));
/** THE EDITOR's soles (world; shot 3, behind her desk) */
export const editorSoles = (): V3 => St(...EDITOR_L);
/** THE PICTURE's centre + the k-th jigsaw slot (k 0..8, row-major from the TOP-LEFT as seen from the lens; world centre on the tilted screen) */
export const picPt = (): V3 => St(...PIC_C);
export const piecePt = (k: number): V3 => {
  const c = k % 3, r = Math.floor(k / 3), u = (c - 1) * (PIC_W / 3), v = (1 - r) * (PIC_H / 3);
  return St(PIC_C[0] + u, PIC_C[1] + v * Math.cos(PIC_TILT), PIC_C[2] - v * Math.sin(PIC_TILT) + 0.01);
};
/** the piece cart's top (world; the crew's pieces come from here) */
export const cartPt = (): V3 => St(CART_C[0], CART_H, CART_C[2]);
/** THE WALL MONITOR, THE ON AIR LAMP, THE EDIT MONITOR, THE DELAY CLOCK, THE PLAY DOME (world centres) */
export const wallMonPt = (): V3 => St(...WALL_MON_C);
export const onAirPt = (): V3 => St(...ONAIR_C);
export const edMonPt = (): V3 => St(...EDMON_C);
export const clockPt = (): V3 => St(...CLOCK_C);
export const playPt = (): V3 => St(...PLAY_C);
/** THE CONVEYOR: a point at u 0..1 along the belt top (world; 0 = the wall hatch BELT_A, 1 = the end stop BELT_B) */
export const beltPt = (u: number): V3 => St(BELT_A[0] + (BELT_B[0] - BELT_A[0]) * u, BELT_Y, BELT_A[2] + (BELT_B[2] - BELT_A[2]) * u);
/** the arrival slot of the i-th can to ARRIVE (0 = first, at the end stop), as belt u */
export const CAN_SLOT_U = [1, 0.829, 0.657];   // cam pass: 0.36 m apart on the shortened belt (end stop z 2.5: out of C3play) (C3belt frames all three, labels >= 6 %)
/** THE FILM CAN i's centre (world; i = CANS index) at its current belt u (cansAt(t)[i].u), standing on edge in its cradle */
export const canPt = (u: number): V3 => { const p = beltPt(u); return [p[0], p[1] + CAN_R + 0.03, p[2]]; };

// ---------------- story state (pure functions of (id, t)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 2, h = 1, o = 2) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in the freeze 544-581, never at 0 / 688) */
export const BLINKS = [36, 150, 613, 628];   // (QA fix B9) no blink on the grin hold (was 594)
/** BEAN's lids (cast: simple cartoon lids with a few lashes). l / r 0..1 closed; any = max */
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** PAL's blinks (shot 4), THE CREW's (2, 3), THE EDITOR's (3) */
export const PAL_BLINKS = [552, 590, 634];
export const CREW_BLINKS = [228, 270, 290, 420, 480];
export const EDITOR_BLINKS = [334, 396, 440, 500, 530];
const blinkOf = (L: number[], t: number) => { const f = t * FPS; let b = 0; for (const p of L) b = Math.max(b, lidEnv(f, p)); return b; };
export const palBlinkAt = (t: number) => blinkOf(PAL_BLINKS, t);
export const crewBlinkAt = (t: number) => blinkOf(CREW_BLINKS, t);
export const editorBlinkAt = (t: number) => blinkOf(EDITOR_BLINKS, t);
/** BEAN in shot 1 (THE HOOK + THE FLOWER + THE LIGHT; values at 0 == endAt(4) at 688). confused (0..1 the puzzled "hm?" face: brows up, a
 *  small wavy mouth: 1 at 0), look (1 = his eyes + a small head turn toward THE "LIVE" BOARD (screen-left), 0 = the lens: 1 at 0, to the lens
 *  44-50), brow (0..1 the brows climb on "past" 12-18, down by 50), deadpan (0..1 "Seriously.": flat mouth, level eyes 46-80), nod (-1..1 ONE
 *  slow deadpan nod 52-64), watch (0..1 his eyes + head turn toward THE FLOWER (screen-left, a little down) 78-94, held through 199), react
 *  (0..1 THE LATE "oh!": brows up + a small round dark "o" mouth + a tiny happy bounce 126-136, easing to 0.3 by 142: a happy wonder), hit
 *  (0..1 THE LIGHT arrives: a bright happy shine in his screen-left eye 176-184; eyes stay cute). Arms relaxed (REST: hands at his sides,
 *  never in front of the hips) or a tiny palms-up shrug at chest height (cast's choice). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { confused: 0, look: 0, brow: 0, deadpan: 0, nod: 0, watch: 0, react: 0, hit: 0 };
  return { confused: k1(f, [[0, 1], [44, 1], [50, 0]]), look: k1(f, [[0, 1], [44, 1], [50, 0]]), brow: k1(f, [[12, 0], [18, 1], [44, 1], [50, 0]]),
    deadpan: k1(f, [[46, 0], [51, 1], [72, 1], [80, 0]]), nod: f > 52 && f < 64 ? Math.sin(((f - 52) / 12) * Math.PI) : 0,
    watch: k1(f, [[78, 0], [94, 1]]), react: k1(f, [[126, 0], [129, 1], [136, 1], [142, 0.3]]), hit: k1(f, [[175, 0], [177, 1], [184, 0]]) };
};
/** THE "?" PUFF (fx; shots 1 + 4): on (0..1 scale: 1 at 0, pops away 53-59; shot 4: pops back 672-680 -> 1 at 688), bob (loop-safe -1..1,
 *  cycSin). A small white thought puff (ink rim, glyph drawPuff) with a bold ink "?", beside BEAN's head screen-RIGHT (PUFF_C), never over a
 *  face, below the hook text. */
export const puffAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 1) return { on: f < 53 ? 1 : popOut(f, 53, 59), bob: cycSin(f, 1) };
  if (id === 4) return { on: f < 672 ? 0 : k1(f, [[672, 0], [677, 1.1], [680, 1]]), bob: cycSin(f, 1) };
  return { on: 0, bob: 0 };
};
/** THE "LIVE" BOARD (body; shots 1 + 4, the same in every frame = loop-safe): a little outdoor screen on a chunky post showing a red "LIVE"
 *  (a red dot + the word) under a fat red X (glyph drawCross) and a tilted "REPLAY" STAMP (glyph drawStamp) across it. dot (0..1 the red dot's
 *  slow loop-safe pulse, cycSin x2: never a strobe). */
export const liveAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1 && id !== 4) return { on: 0, cross: 0, stamp: 0, dot: 0 };
  return { on: 1, cross: 1, stamp: 1, dot: 0.5 + 0.5 * cycSin(f, 2) };
};
/** THE BUTTERFLY (fx; shot 1): u (0..1 along FLY_PTS: 0 before 86 (fluttering off-frame screen-left), flies in 86-104, perched ON 104;
 *  THE REWIND 112-118: u runs BACK to 0.55 (wings held still, reverse speed lines); THE REPLAY 118-122: forward again, perched from 122),
 *  rewind (0..1 the rewind look 112-118), perched (0..1), flap (0..1 the wing phase: fast while flying, a slow open / close while perched,
 *  frozen while rewinding). Shot 4: none. */
export const butterflyAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { on: 0, u: 0, rewind: 0, perched: 0, flap: 0 };
  const u = f < 86 ? 0 : f < 104 ? glide((f - 86) / 18) : f < 112 ? 1 : f < 118 ? 1 - 0.45 * smooth((f - 112) / 6) : f < 122 ? 0.55 + 0.45 * smooth((f - 118) / 4) : 1;
  const rewind = f >= 112 && f < 118 ? 1 : 0, perched = (f >= 104 && f < 112) || f >= 122 ? 1 : 0;
  const flap = rewind ? 0.5 : perched ? 0.5 + 0.5 * Math.sin(f * 0.25) : 0.5 + 0.5 * Math.sin(f * 1.6);
  return { on: f < 199 ? 1 : 0, u, rewind, perched, flap };
};
/** THE REPLAY FRAME overlay (ov_replay.tsx; global frame; shot 1 on the still C1flower): frame (0..1 the viewfinder corners + a little red
 *  rewind icon fade in 111-114, out 138-144), rew (0..1 the rewind icon's double-arrow pulses 112-118), stamp (the "ALREADY HAPPENED" STAMP's
 *  slam scale: stampAt 123 = lands from 116, SETTLED 122-138), k (0..1 the whole overlay's fade, out 138-144). Never over BEAN's face or the
 *  butterfly; the stamp's two lines each >= 6 % of the frame height. */
export const replayAt = (f: number) => {
  const k = f < 111 || f >= 144 ? 0 : k1(f, [[111, 0], [114, 1], [138, 1], [144, 0]]);
  return { on: k > 0, frame: k, rew: f >= 112 && f < 118 ? 1 : 0, stamp: f < 144 ? stampAt(f, 123) : 0, k };
};
/** THE LIGHT TRAIL (lightfx; shot 1): on, u (0..1 the trail HEAD's progress along TRAIL_PTS: 142-176, eased; it reaches BEAN's eye ON "hits"
 *  176), tail (0..1 the tail end 150-188: the trail is a moving stream, never a solid tube), glow (0..1 the feathered glow's strength: up
 *  140-146, down 186-192), hit (0..1 the arrival pulse at his eye 176-184: lightfx a soft bloom, fx a tiny glint, cast the eye shine). */
export const beamAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1 || f < 140 || f >= 199) return { on: 0, u: 0, tail: 0, glow: 0, hit: 0 };
  return { on: 1, u: smooth((f - 142) / 34), tail: smooth((f - 150) / 38), glow: k1(f, [[140, 0], [146, 1], [186, 1], [192, 0]]), hit: k1(f, [[175, 0], [177, 1], [184, 0]]) };
};
/** THE REEL WIPE (ov_reel.tsx overlay, global frame; the hard cut 199 happens under full cover): grow (0..1 a round golden FILM REEL (warm
 *  gold disc, round holes, chunky ink rims, a warm glow) swells from BEAN's eye (x0, y0 = EYE_SCR) to cover the whole frame 191-197, turning),
 *  cover (0..1: 1 over 197-201), open (0..1 after the cut the reel's holes WIDEN outward from the centre 201-207, revealing THE PICTURE BAY),
 *  spin (rad: the reel's slow turn). Outside 191-207: nothing. */
export const reelAt = (f: number) => {
  const on = f >= 191 && f < 207, grow = smooth((f - 191) / 6), open = smooth((f - 201) / 6);
  return { on, grow: on ? grow : 0, open: on ? open : 0, cover: !on ? 0 : f < 197 ? grow : f < 201 ? 1 : 1 - open, spin: (f - 191) * 0.09, x0: EYE_SCR[0], y0: EYE_SCR[1] };
};
/** THE CREW (cast; shots 2 + 3). Shot 2: pop[i] (0..1.12 the i-th worker c0 / c1 / c2 pops up into view with a springy squash 201-212: "your
 *  brain"), hello (0..1 a cheery open-palm hello wave at shoulder height 206-216), hurry (0..1 the busy bustle 214-244: quick little bounces,
 *  the piece tosses: pieceAt), proud (0..1 a proud open-palm ta-da at chest height 246-262), mug (0..1 a COFFEE MUG in one mitten at chest
 *  height 266-300, sips from below). Shot 3 ("c0" by the belt): look (0..1 its head follows the cans 404-452), cheer (0..1 a happy open-palm
 *  cheer at shoulder height when EYES finally arrives 452-462). */
export const crewAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { pop: [0, 0, 0], hello: 0, hurry: 0, proud: 0, mug: 0, look: 0, cheer: 0 };
  if (id === 2) return { ...Z, pop: [0, 1, 2].map((i) => k1(f, [[201 + 3 * i, 0], [205 + 3 * i, 1.12], [208 + 3 * i, 1]])), hello: k1(f, [[206, 0], [209, 1], [213, 1], [216, 0]]),
    hurry: k1(f, [[213, 0], [216, 1], [242, 1], [246, 0]]), proud: k1(f, [[246, 0], [250, 1], [258, 1], [262, 0]]), mug: k1(f, [[266, 0], [272, 1]]) };
  if (id === 3) return { ...Z, look: k1(f, [[404, 0], [408, 1], [452, 1], [456, 0]]), cheer: k1(f, [[452, 0], [455, 1], [459, 1], [462, 0]]) };
  return Z;
};
/** THE PICTURE (body draws the slots + the snapped pieces; cast the tossing mittens; shot 2): 9 JIGSAW PIECES (the park picture: the sky + sun,
 *  the tree, the flower + the butterfly, BEAN) snap into their slots (piecePt(k)) ON PIECES[k]; piece k FLIES in over the 6 frames before its
 *  snap from the tossing crew member's mittens (pieceWho(k): c0 the left column, c1 the right, c2 the middle), arcing at chest height and
 *  snapping flat with a tiny squash. pieceAt(t, k) = { fly 0..1 (the arc), snap 0..1 (settled) }; puzzleAt(t) = 0..1 (pieces settled / 9,
 *  fractional while snapping): COMPLETE + SETTLED from 244, ON "picture" 245 it is whole + still. picGlowAt(t) = the finished glow (244-258,
 *  then a soft 0.4 hold). wallMonAt(t): the WALL MONITOR shows soft static (static 1) until 244, then the finished picture fades up (pic
 *  244-250). */
export const PIECES = [217, 220, 223, 226, 229, 232, 235, 238, 241];
export const pieceWho = (k: number): CrewWho => (k % 3 === 0 ? "c0" : k % 3 === 2 ? "c1" : "c2");
export const pieceAt = (t: number, k: number) => { const f = t * FPS; return { fly: f < PIECES[k] - 6 ? 0 : smooth((f - (PIECES[k] - 6)) / 6), snap: smooth((f - PIECES[k]) / 3) }; };
export const puzzleAt = (t: number) => { let s = 0; for (let k = 0; k < PIECES.length; k++) s += pieceAt(t, k).snap; return s / PIECES.length; };
export const picGlowAt = (t: number) => k1(t * FPS, [[244, 0], [248, 1], [258, 0.4]]);
export const wallMonAt = (t: number) => { const f = t * FPS; return { static: k1(f, [[244, 1], [250, 0]]), pic: k1(f, [[244, 0], [250, 1]]) }; };
/** THE "ON AIR" LAMP (body draws the lamp box + its emissive red face with "ON AIR"; lightfx its red bloom + the warm wash; shot 3): on (0..1.3
 *  the lamp: dark-standby before 301, SNAPS ON ON 301 (already 0.4 on the cut frame: cause + effect in one frame), overshoot 1.3 at 303,
 *  settled 1 by 307), mon (0..1 the monitors warm up 301-309), buzz (-1..1 a faint lamp hum flutter, never a strobe). Matches LOOK_RAMPS
 *  dim -> onair 301-309. */
export const onAirAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { on: 0, mon: 0, buzz: 0 };
  return { on: k1(f, [[300, 0.1], [303, 1.3], [307, 1]]), mon: k1(f, [[301, 0.2], [309, 1]]), buzz: Math.sin(f * 0.41) * 0.5 + Math.sin(f * 1.07 + 0.7) * 0.5 };
};
/** THE DELAY CLOCK (body; shot 3, standing on the editor's desk, facing +x): a chunky round desk clock whose face shows a red GAP WEDGE
 *  between the hands labelled "DELAY" (bold, >= 6 % in C3desk; there from 301, readable 345-358); cover (0..1 the blue "LIVE" COVER (a
 *  rounded panel on a little top rail, bold white "LIVE") slides across the wedge ON "hides" 359-366, SETTLED from 367: ON "delay" 372 the
 *  clock reads "LIVE"; held to the end of the shot), wedge (0..1 the red wedge's soft glow pulse 330-358). The editor's open palm pushes the
 *  cover's edge at chest height (cast: editorAt.cover). */
export const delayCoverAt = (t: number) => { const f = t * FPS; return { cover: f < 359 ? 0 : f < 367 ? smooth((f - 359) / 7) : 1, wedge: f >= 330 && f < 359 ? 0.5 + 0.5 * Math.sin((f - 330) * 0.35) : 0 }; };
/** THE FILM CANS (body draws the belt, the hatch + the cans; shot 3): three chunky film cans standing on edge in little cradles on THE
 *  CONVEYOR, lids facing the lens, each a colour with a bold label sticker across its lid (>= 6 % in C3belt): they all leave the wall hatch
 *  together at 404 and arrive at different speeds: EARS first (418), TOUCH (426), EYES last (452: the slowpoke, it wobbles). cansAt(t)[i]: u
 *  (0..1 along the belt to its own arrival slot CAN_SLOT_U[slot]), arrived (0..1 the arrival bump: a tiny squash + a "ding" 3 frames), wob
 *  (-1..1 EYES' sluggish wobble while it rolls). The cans stay put once arrived (until the cut 538). */
export const CANS: { key: "ears" | "touch" | "eyes"; label: string; f0: number; f1: number; slot: number }[] = [
  { key: "ears", label: "EARS", f0: 404, f1: 418, slot: 0 },
  { key: "touch", label: "TOUCH", f0: 404, f1: 426, slot: 1 },
  { key: "eyes", label: "EYES", f0: 404, f1: 452, slot: 2 },
];
export const cansAt = (t: number) => {
  const f = t * FPS;
  return CANS.map((c) => {
    const g = clamp01((f - c.f0) / (c.f1 - c.f0)), e = c.key === "eyes" ? g : 1 - (1 - g) * (1 - g);
    return { key: c.key, label: c.label, u: (f < c.f0 ? 0 : e) * CAN_SLOT_U[c.slot], arrived: f >= c.f1 ? k1(f, [[c.f1, 0], [c.f1 + 1, 1], [c.f1 + 4, 0]]) : 0,
      wob: c.key === "eyes" && f >= c.f0 && f < c.f1 ? Math.sin((f - c.f0) * 0.5) : 0 };
  });
};
/** THE PLAY DOME + THE EDIT MONITOR (body; shot 3): press (0..1 the dome pressed down: 476-479 down, held to 481, up by 484: a chunky clunk
 *  ON 479), lit (0..1 the dome's green glow from 479), movie (0..1 the edit monitor's MOVIE fades up 480-492: the park, BEAN + the butterfly,
 *  in sync (a small looping park picture; a frame index ph)), synced (the "SYNCED" STAMP slam scale on the monitor: stampAt 509 = lands from
 *  502, SETTLED ON "synced" 509 + "movie" 518), ph (frames since play). The editor's flat palm comes DOWN onto the dome from above (cast:
 *  editorAt.press; the dome's top = her chest height). */
export const playAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { press: 0, lit: 0, movie: 0, synced: 0, ph: 0 };
  return { press: k1(f, [[476, 0], [479, 1], [481, 1], [484, 0]]), lit: k1(f, [[478, 0], [480, 1]]), movie: k1(f, [[480, 0], [492, 1]]), synced: stampAt(f, 509), ph: Math.max(0, f - 480) };
};
/** THE EDITOR (cast; shot 3; behind her desk, facing +x 3/4 to the lens): swivel (0..1 she swivels from her monitor to the lens 303-312 as the
 *  lamp snaps on), sly (0..1 a sly little grin 325-392), cover (0..1 her open palm pushes the "LIVE" cover across the clock 357-368, at
 *  chest height: delayCoverAt), present (0..1 an innocent open-palms ta-da at chest height 372-386), watch (0..1 a round STOPWATCH held up at
 *  CHEST height, glancing at it 404-456), tap (0 / 1 the impatient foot-tap two-drawing phase 408-450: on the beat, never a strobe), relief
 *  (0..1 a relieved puff 452-462 as EYES arrives; she clicks the watch ON 452), press (0..1 her flat palm comes DOWN onto THE PLAY DOME:
 *  playAt.press), tada (0..1 a proud open-palm ta-da toward the edit monitor 512-532), look (0 = the lens, 1 = her monitor / the clock / the
 *  cans as the beat needs: cast's). */
export const editorAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { swivel: 0, sly: 0, cover: 0, present: 0, watch: 0, tap: 0, relief: 0, press: 0, tada: 0 };
  if (id !== 3) return Z;
  return { swivel: k1(f, [[303, 0], [312, 1]]), sly: k1(f, [[325, 0], [330, 1], [388, 1], [392, 0]]), cover: k1(f, [[355, 0], [359, 1], [366, 1], [370, 0]]),
    present: k1(f, [[371, 0], [375, 1], [383, 1], [387, 0]]), watch: k1(f, [[402, 0], [407, 1], [452, 1], [458, 0]]),
    tap: f >= 408 && f < 450 ? Math.floor((f - 408) / (BEAT_P / 2)) % 2 : 0, relief: k1(f, [[452, 0], [455, 1], [459, 1], [464, 0]]),
    press: playAt(id, t).press, tada: k1(f, [[510, 0], [514, 1], [530, 1], [535, 0]]) };
};
/** THE MEME "THE BUFFERING FACE" (shot 4, 538-599; BEAN + PAL + fx; see the header): offer (0..1 PAL's RIGHT open palm up at SHOULDER height
 *  toward BEAN, offering the high five 538-544, held until the clap), freeze (0..1 BEAN FROZEN mid-smile: every idle stops, his smile stuck
 *  half-way, eyes open + level: 544-578, thawing 578-581), spin (0..1 THE SPINNER's scale over his head: settleAt 547, popping away 578-583),
 *  ph (THE SPINNER's turn phase: one turn per 12 frames), watch (0..1 THE "-0.1 s" WATCH BADGE beside his head: settleAt "tenth" 548, held,
 *  popOut 590-596), wait (0..1 PAL's patient wait: brows climbing, a polite smile 552-582), clap (0..1 THE LATE HIGH FIVE: BEAN's LEFT open
 *  palm swings up to HIFIVE_C (578-583) and meets PAL's ON 583, held to 587, both down by 592: palms OPEN, fingers together, shoulder
 *  height), star (0..1 the high-five STAR POP fx 583-591), grin (0..1 both grin 584-600). */
export const bufferAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { on: 0, offer: 0, freeze: 0, spin: 0, ph: 0, watch: 0, wait: 0, clap: 0, star: 0, grin: 0 };
  if (id !== 4) return Z;
  return { on: f < 600 ? 1 : 0, offer: k1(f, [[538, 0.3], [544, 1], [583, 1], [590, 0]]), freeze: k1(f, [[543, 0], [545, 1], [578, 1], [581, 0]]),
    spin: f < 578 ? settleAt(f, 547) : popOut(f, 578, 583), ph: Math.max(0, f - 544) / 12, watch: f < 590 ? settleAt(f, 548) : popOut(f, 590, 596),
    wait: k1(f, [[552, 0], [560, 1], [578, 1], [582, 0]]), clap: k1(f, [[578, 0], [583, 1], [587, 1], [592, 0]]), star: f >= 583 && f < 591 ? (f - 583) / 8 : 0,
    grin: k1(f, [[583, 0], [586, 1], [598, 1], [604, 0.6]]) };
};
/** FOLLOW + THE LOOP (shot 4; BEAN + PAL). sign (0..1.08 the FOLLOW sign pops up in BEAN's RIGHT fist 600-606: the board + pole as ONE piece
 *  scaling about the grip; the pole at CHEST height, the board screen-LEFT of his head (FOLLOW_C); SETTLED from 606; 0 from 660), grin2 (0..1
 *  a proud grin 604-655), nod (-1..1 a little proud nod 615-631), poof (0..1 the sign shrinks uniformly into puffs 652-660), bye (0..1 PAL's
 *  little open-palm wave at shoulder height 640-656), look (0..1 back to BEAN's puzzled look at THE "LIVE" BOARD 664-676), confused (0..1 back
 *  to frame 0's "hm?" face 664-680 -> 1). THE LOOP rule: at 688 every value equals hookAt at 0 (confused 1, look 1, brow 0, deadpan 0, nod 0,
 *  watch 0, react 0, hit 0; puffAt on 1) and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin2: 0, nod: 0, poof: 0, bye: 0, look: 0, confused: 0 };
  if (id !== 4) return Z;
  const poof = k1(f, [[652, 0], [660, 1]]);
  return { sign: f >= 660 ? 0 : k1(f, [[600, 0], [604, 1.08], [606, 1]]) * (1 - poof), grin2: k1(f, [[602, 0], [606, 1], [652, 1], [660, 0]]),
    nod: f > 615 && f < 631 ? Math.sin(((f - 615) / 16) * Math.PI * 2) * 0.5 : 0, poof, bye: k1(f, [[640, 0], [644, 1], [652, 1], [656, 0]]),
    look: k1(f, [[664, 0], [676, 1]]), confused: k1(f, [[664, 0], [680, 1]]) };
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
/** "Past"'s things. BEAN: a LONG-SLEEVED teal hoodie (cuffs at both wrists) over a white tee, navy jeans, white sneakers; the same head (skin,
 *  messy brown hair, red nose). PAL: curly dark hair (palHair), a LONG-SLEEVED mustard sweater (palSweater / palSweaterDk, cuffs), green
 *  trousers (palPants), white sneakers. THE "LIVE" BOARD: a dark screen (liveScreen) in a chunky frame (liveFrame) on a post, the red "LIVE"
 *  (liveRed + a red dot), the red X (crossRed), the "REPLAY" stamp (stampRed). THE PARK: lush golden-hour grass, a big round tree, a peach-to-
 *  lilac sky, hazy far hills + a little far town, the low sun; THE FLOWER BED (soil, flowerRed / flowerYellow / flowerPink, leaf) + THE FLOWER
 *  (flowerHero, a sunny yellow centre); THE BUTTERFLY (bflyA / bflyB wings, bflyBody). THE LIGHT TRAIL (trail / trailHi warm sparkles). THE
 *  REEL WIPE (reelGold / reelGoldDk / reelHole). THE BRAIN STUDIO: warm plum-and-cream walls (studioWall / studioWallDk, soft acoustic panels
 *  panel / panelDk), a warm wood floor + a rug (studioFloor / rug), desks (desk / deskDk / deskTop), monitor bezels (bezel / bezelDk), screens
 *  (screenOff / screenGlow), soft static (staticA / staticB), film reels on shelves (reel / reelHub), the piece cart (cart); THE PICTURE TABLE
 *  (lightTable glow) + the jigsaw pieces (piece edge pieceEdge); THE CREW: lavender-blue round blobs (crew / crewDk), headsets (headset /
 *  headsetPad), caps (cap); THE EDITOR: warm orange (editor / editorDk), round glasses (glassesRim); THE ON AIR LAMP (onAirOff dark red ->
 *  onAir hot red, onAirText cream); THE DELAY CLOCK (clockBody / clockFace / clockHand, the red wedge delayRed, the blue LIVE cover liveBlue);
 *  THE CONVEYOR (belt / beltDk / beltFrame, the wall hatch hatch); THE FILM CANS (canEars / canTouch / canEyes metal tints, canLabel cream,
 *  canInk); THE PLAY DOME (play / playDk / playLit, the white triangle); "SYNCED" (syncGreen); THE STOPWATCH (watch); the coffee mugs (mug /
 *  coffee). The FOLLOW sign = the pink pill. */
export const PS_PAL = {
  ...KIT_PAL,
  // (glyph / kit compat: the "Bones" names the shared glyphs read)
  greyTuft: "#c8c8d0", partyHat: "#ff4a8a", partyHatB: "#ffd23a", pompom: "#ffffff", badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a",
  crossRed: "#e8242a", vest: "#c8ff3a", mug: "#ffffff", mugDk: "#c8c8d0", coffee: "#7a4a2a",
  // PAL
  palSkin: "#f0b48a", palSkinDk: "#d08a62", palHair: "#2a1c22", palSweater: "#e8a82a", palSweaterDk: "#b87a14", palPants: "#3a7a4a", palPantsDk: "#245a34",
  // THE PARK
  liveScreen: "#1e2238", liveFrame: "#3a3a4a", liveFrameDk: "#24242e", livePost: "#5a5a6a", liveRed: "#ff3a3a",
  flowerPink: "#ff8ac8", flowerRed: "#ff5a5a", flowerYellow: "#ffd23a", flowerHero: "#ff6aa8", flowerEye: "#ffd23a", leaf: "#3e8a3a", soil: "#6a4a32",
  bflyA: "#ffb23a", bflyB: "#7ad0ff", bflyBody: "#3a2a3a", trail: "#ffe6a0", trailHi: "#fffbe8",
  reelGold: "#f0b840", reelGoldDk: "#b8801a", reelHole: "#5a3a1a", reelGlow: "#ffe0a0",
  // THE BRAIN STUDIO
  studioWall: "#c8708a", studioWallDk: "#8a4060", panel: "#6a4a8a", panelDk: "#4a3068", studioFloor: "#b8784a", studioFloorDk: "#8a5230", rug: "#3a6a9a", ceilingTile: "#e8d8c8",
  desk: "#e8c8a0", deskDk: "#b8946a", deskTop: "#5a6a8a", bezel: "#2e2e3e", bezelDk: "#1a1a26", screenOff: "#2a3048", screenGlow: "#dff2ff",
  staticA: "#c8d0e0", staticB: "#7a86a8", reel: "#c8ccd4", reelHub: "#3a3a4a", cart: "#3aa8a0", cartDk: "#24786e",
  lightTable: "#f4faff", pieceEdge: "#241726",
  crew: "#8a9af0", crewDk: "#5a68c0", headset: "#2e2e3e", headsetPad: "#ff8a5a", cap: "#ffd23a", capDk: "#d8a81a",
  editor: "#ff9a4a", editorDk: "#d8641a", glassesRim: "#241726",
  onAirOff: "#5a1a22", onAir: "#ff2a2a", onAirText: "#fff4e0", onAirBox: "#3a3a4a",
  clockBody: "#3aa8a0", clockBodyDk: "#24786e", clockFace: "#fff8ec", clockHand: "#241726", delayRed: "#ff3a3a", liveBlue: "#3a6ad8",
  belt: "#3a3a4a", beltDk: "#24242e", beltFrame: "#e8b84a", hatch: "#6a4a8a",
  canEars: "#7ad0ff", canTouch: "#ffb23a", canEyes: "#b8e07a", canLabel: "#fff4dc", canInk: "#241726",
  play: "#3ac86a", playDk: "#1e8a44", playLit: "#8affb0", syncGreen: "#2aa84a", watch: "#d8dce4",
};
/** (kit compat: copied modules that still read BN_PAL / UD_PAL / SM_PAL / RE_PAL / BL_PAL / CH_PAL / ST_PAL get PS_PAL; rename to PS_PAL when
 *  you touch them) */
export const BN_PAL = PS_PAL;
export const UD_PAL = PS_PAL;
export const SM_PAL = PS_PAL;
export const RE_PAL = PS_PAL;
export const BL_PAL = PS_PAL;
export const CH_PAL = PS_PAL;
export const ST_PAL = PS_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word (THE TRAIL RIDE 140-166 lands on C1eye before "Light" 168; the
// shot-1 PUSH 189-199 is a travel that ends under THE REEL WIPE).
// Key-word frames: You 0 live 7 in 11 the 14 PAST 17 SERIOUSLY 52 | (glide 76-96) EVERYTHING 86 you 99 SEE 104 ALREADY 112 HAPPENED 123 |
// (THE TRAIL RIDE 140-166) LIGHT 168 HITS 176 your 183 EYES 189 | (push 189-199 + THE REEL WIPE 191-207, HARD CUT 199) and 199 your 202 BRAIN
// 207 NEEDS 215 a 221 moment 224 to 232 BUILD 235 the 242 PICTURE 245 [THE BREATH 261-301] | NOW 301 (HARD CUT, THE CONTROL CORNER: the ON AIR
// lamp snaps on) the 307 weird 311 part 319 your 345 brain 351 HIDES 359 the 369 DELAY 372 | It 402 WAITS 407 (C3desk) | (glide 410-428) for 414 all 419
// your 424 SENSES 428 to 438 ARRIVE 442 | (glide 458-476) then 468 plays 474 you 482 one 487 perfectly 494 SYNCED 509 MOVIE 518 | ABOUT 538
// (HARD CUT, THE PARK) a 546 TENTH 548 of 554 a 557 SECOND 560 LATE 569 [THE MEME 538-599] | FOLLOW 600 for 611 more 616 weird 623 body 632
// FACTS 639 | THE LOOP glide 660-680 -> C1hook -> frame 0.
// ---- shots 1 + 4: THE PARK (the watermark corner: plain sky / far hills, no tree canopy, no sun) ----
// C1hook (0-76, 680-688): frame 0 + THE LOOP's landing: BEAN BIG, FULLY in frame (head to sneakers), THE "LIVE" BOARD screen-left beside him,
// the "?" puff screen-right; faces + board + puff below HOOK_CLEAR_Y; THE SUN DISC low screen-right (cam pass: never behind a face / the puff /
// the hook letters / the board, never in the watermark corner); PAL (shot 4's) OUT of frame screen-right
const C1hook = (f: number) => K(f, Pk(-0.23, 1.22, 3.9), Pk(-0.23, 1.09, 0.0), 40);   // (QA fix B7 / C1) panned left: "REPLAY" whole; a touch of headroom under "PAST"
// C1flower (96-140): THE FLOWER big screen-left (the butterfly flutters in from the left edge, lands ON 104, rewinds 112-118, lands again
// 122), BEAN watching mid-ground screen-right (whole face, low enough for "ALREADY HAPPENED" (ov_replay REPLAY_STAMP) above it)
const C1flower = (f: number, d = 0) => K(f, Pk(-1.2, 1.05, 3.8 - 0.0003 * d), Pk(-0.62, 1.0, 0.6), 44);
// the TRAIL RIDE's middle key (153): travelling alongside THE LIGHT TRAIL toward BEAN's face
const C1trail = (f: number) => K(f, Pk(-1.2, 1.2, 2.85), Pk(-0.6, 1.1, 0.78), 40);   // cam pass: aimed at THE TRAIL's head (~u .35) so the stream stays in frame while the camera travels with it
// C1eye (166-189): BEAN's face BIG + WHOLE (3/4 from screen-left: the side the light comes from), the trail flowing in from the left edge to his eye (EYE_SCR)
const C1eye = (f: number, d = 0) => K(f, Pk(-0.6, 1.45, 2.5 - 0.0002 * d), Pk(0.08, 1.36, 0.27), 38);   // cam pass: yawed so his eye sits at EYE_SCR (.35) and THE "LIVE" BOARD (beside him) is fully off the left edge (no partial word on the hold)
// C1in (199): THE PUSH's end (under the wipe): straight along C1eye's line into the eye
const C1in = (f: number) => K(f, Pk(-0.175, 1.384, 0.737), Pk(...TRAIL_PTS[TRAIL_PTS.length - 1]), 38);
// C4duo (538-660): BEAN + PAL (PAL screen-right) head to knee: the high five at HIFIVE_C, THE SPINNER over BEAN's head, THE "-0.1 s" badge +
// then the FOLLOW board screen-left of BEAN's head (whole, >= 6 %), THE SUN DISC low above PAL's shoulder; never a face cropped
// (cam pass) wide enough that THE "LIVE" BOARD's words stay whole at the left edge (only its rim may crop: never a partial word)
const C4duo = (f: number, d = 0) => K(f, Pk(0.1, 1.55, 4.7 - 0.0002 * d), Pk(0.1, 1.22, 0.2), 46);
// (QA fix B1) C4meme (538-588): THE MEME two-shot, TIGHT (faces >= 20 % of the frame): THE "LIVE" BOARD fully OUT screen-left (rim at most),
// THE SPINNER big over BEAN's head + THE "-0.1 s" BADGE up between them; then glides out (588-606) to C4duo for FOLLOW
const C4meme = (f: number, d = 0) => K(f, Pk(0.42, 1.47, 3.85 - 0.0002 * d), Pk(0.42, 1.4, 0.25), 40);
// ---- shot 2: THE PICTURE BAY (the watermark corner = plain wall / ceiling: no monitor edge, lamp or reel there) ----
// C2bay (199-301): high + wide: THE WALL MONITOR on top, the three crew faces (c0 / c1 beside the table ends, c2 behind it) over THE PICTURE
// (lying back, PIC_TILT) in the middle; a slow drift in (no key-word motion: <= 0.0003 m / frame)
const C2bay = (f: number, d = 0) => K(f, St(0, 2.1, 3.2 - 0.0003 * d), St(0, 0.95, -1.5), 52);   // (QA fix B3) lower + tighter: the table + crew fill the frame
// ---- shot 3: THE CONTROL CORNER (looking toward -x at the left side wall; screen-right = -z; the watermark corner = plain wall) ----
// C3desk (301-410): THE ON AIR LAMP (top, clear of the watermark: the cause ON 301) + THE EDIT MONITOR + THE EDITOR behind her desk (+ her
// stopwatch ON "waits" 407) + THE DELAY CLOCK whole ("DELAY" / "LIVE" >= 6 %) above the captions
const C3desk = (f: number, d = 0) => K(f, St(0.85, 1.4, 1.1 - 0.0002 * d), St(-3.1, 1.3, 1.12), 50);
// C3belt (428-458): a close side view of the belt's arrival end: the three cans' slots whole, labels >= 6 % (the cans roll in from the left
// edge; EARS + TOUCH are home ON "senses" 428, EYES wobbles in ON 452)
// (QA fix B2) C3belt (404-458) is STILL while the cans arrive and looks diagonally from the hatch side: the cans big in the foreground, THE
// EDITOR + her stopwatch behind them (the whole wait in ONE frame)
const C3belt = (f: number, d = 0) => K(f, St(-0.15 + 0.0002 * d, 1.7, 4.6 - 0.0002 * d), St(-2.6, 0.6, 2.17), 46);   // high: the cans sit below her chin
// C3play (476-538): THE EDITOR + THE PLAY DOME (her palm ON it 479-481) + THE EDIT MONITOR whole (the movie + "SYNCED" >= 6 %), yawed from the
// belt side so the clock (screen-right) AND the EARS can (screen-left) are both fully OUT of frame (no partial "LIVE" / "EARS")
const C3play = (f: number, d = 0) => K(f, St(0.25, 1.6, 2.45 - 0.0002 * d), St(-3.1, 1.2, 1.46), 44);   // (QA fix A2) higher, looking down: the dome sits below her chin
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(76), C1flower(96), C1flower(140, 44), C1eye(166), C1eye(189, 23), C1in(199)],
  2: [C2bay(199), C2bay(301, 102)],
  3: [C3desk(301), C3desk(386, 85), C3belt(404), C3belt(458, 54), C3play(476), C3play(538, 62)],
  4: [C4meme(538), C4meme(588, 50), C4duo(606), C4duo(660, 54), C1hook(680), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). Shot 1: THE TRAIL RIDE (rested at both
 *  ends: it LANDS on C1eye) + THE PUSH into the eye (rested start, moving end, under THE REEL WIPE). */
export const RIDE: Record<number, Path[]> = {
  1: [{ k: [C1flower(140, 44), C1trail(155), C1eye(166)], rest: [true, true] }, { k: [C1eye(189, 23), C1in(199)], rest: [true, false] }],
};
/** camera shakes: [frame, amplitude] (THE ON AIR clunk 301, THE PLAY press 479, THE LATE HIGH FIVE 583). Never at the loop. */
const KICKS: [number, number][] = [[301, 0.0005], [479, 0.0004], [583, 0.0004]];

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
// (687 == 0); steps only on the cuts. The studio is a small room: a touch more blur on the close shots keeps the walls soft.
const DOFK: [number, number][] = [[0, 0.035], [76, 0.035], [96, 0.04], [140, 0.04], [166, 0.045], [198, 0.05], [199, 0.04], [300, 0.04], [301, 0.04],
  [537, 0.04], [538, 0.04], [660, 0.04], [680, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
