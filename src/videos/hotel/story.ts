// "Hotel" (HALF YOUR BRAIN STAYS AWAKE: your first night in a new place, half your brain doesn't fully sleep; that's why hotel sleep feels so
// bad. THE TWIST: in studies it's the LEFT half; it stays on NIGHT WATCH, and if it hears a weird sound it wakes you up FASTER: your brain
// hired a security guard): Bean Stories short, timed to ~/hotel-short/voice/words.json (60 words, the last word "facts." ends 21.32 s = frame
// 639; voice.wav 21.51 s; the 0.8 s pause is already in the voice before "Now the weird part" ("bad." ends 209 -> "Now" 252)). TOTAL 676
// frames (22.533 s) = the voice + a ~1.2 s loop tail (the FOLLOW sign POOFS, BEAN flops back onto his pillow with ONE EYE OPEN again, the window
// TIME-LAPSES from the night back to the DUSK sunset, the camera glides back to the hook framing = frame 0). The mix is exactly MIX_SAMPLES =
// 1081600 samples at 48 kHz.
// THE FACT (SCRIPT.md): the FIRST-NIGHT EFFECT: people sleep worse on their first night in a new place (Agnew HW et al., "The first night
// effect", Psychophysiology 1966). On the first night the LEFT hemisphere (default-mode network) shows less deep slow-wave sleep than the
// right, responds more to deviant (unusual) sounds, and those sounds wake people FASTER: a "night watch" like in birds + dolphins (Tamaki M,
// Bang JW, Watanabe T, Sasaki Y, "Night watch in one brain hemisphere during sleep associated with the first-night effect in humans", Current
// Biology 2016). Framed "doesn't fully sleep".
// ON SCREEN "your brain" is THE BRAIN HOUSE: a cosy cartoon two-room cut-away DOLLHOUSE (front wall removed; a twin-gabled roof thatched like
// BEAN's messy brown hair), NEVER an anatomical brain. The LEFT room (screen-LEFT, gable plate "LEFT") is the night-watch office: LEFTY, a
// round wide blob in a tiny SECURITY CAP + a HEADLAMP (no flashlight, no baton, no stick of any kind), on night watch in a chair at a
// CHEST-HEIGHT DESK with a big round "WAKE UP" ALARM BUTTON (a red dome, pressed with a flat open palm), a little round SOUND-METER (a needle
// gauge), a DESK LAMP and a mug of cocoa; his own little bed stands empty, neatly made (he's on duty). The RIGHT room (screen-RIGHT, gable
// plate "RIGHT") is a bedroom: RIGHTY, a round blob in a night-cap, fast asleep in its little bed, snoring soft "Zzz", its bedside lamp OFF.
// The weird sound is SPOOKY-BUT-CUTE only: a dripping-tap "plink" + a creaky-door "creak" (cute sound icons drift in through the left room's
// round window): no monsters, no intruders, nothing scary.
//
// ===================== THE CHANNEL UPDATE (user-approved standard; after "Dreams") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Hotel.tsx exactly like dreams): "HALF YOUR / BRAIN STAYS / AWAKE" ("AWAKE"
//   yellow). "BRAIN STAYS" is 11 characters (the widest line): HookText fits the three lines at HOOK_SIZE. White with the thick dark outline,
//   FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM),
//   eases out by HOOK_OUT 75 (fade 62-75), the key word punches ON "half" (HOOK_PULSE 56). Frame 0 leaves room for it: BEAN's face, the
//   window's setting sun + the "DO NOT DISTURB" hanger sit BELOW HOOK_CLEAR_Y in C1hook (never a letter over a face or the sun). Captions
//   OFF 0-50 (CAP_OFF: the hook text says it), on from "half" 56 at the bottom.
// 2 SHORT: 22.5 s, 3 shots, 2 hard cuts (244 under THE HEAD WIPE, 472), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Your first night in a new place, half your brain doesn't fully sleep. Seriously. That's why hotel sleep
//   feels so bad."), building to ONE twist ("Now the weird part. In studies, it's the left half. It stays on night watch... and if it hears a
//   weird sound, it wakes you up faster."), the peak ("Your brain hired a security guard."), follow.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("half your brain" 56-69, "Seriously" 126, "hotel sleep feels so bad"
//   169-197, "Now" 252 (THE LAMP CLICK), "left half" 330-337, "night watch" 387-395, "weird sound" 447-455, "wakes you up faster" 477-491,
//   "security guard" 551-564, "Follow" 586): glides >= 18 frames, eased, never a whip, never through a wall / prop / character. Cuts: 244 (THE
//   HEAD WIPE: the camera pushes into BEAN's head 222-244 (the open eye side), a cosy round night-blue IRIS with stars (never black) swells from
//   his head 234-240, full cover 240-247, HARD CUT under it at 244, the iris opens 247-251 onto THE BRAIN HOUSE), 472 ("it wakes": back in THE
//   HOTEL ROOM at night, the jolt). THE LOOP: 675 flows into 0 (the meme camera glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE HOTEL ROOM "dusk" (frame 0 = check-in evening: a LOW warm SUNSET through the window: THE
//   SUN DISC sinking over the city skyline IN the window, the city's windows already lit, long warm shadows across the quilt, blue shade,
//   warm haze + motes, the bedside lamp's warm glow) -> THE TIME-LAPSE (98-122: the window races to NIGHT: the sun drops behind the skyline,
//   the city lights brighten, THE MOON DISC rises in the window, the wall clock's hands spin 8:00 -> 3:00) -> "night" (cool moonlight + the
//   warm city glow through the window, blue shade, the bedside lamp low; readable, never black) -> THE BRAIN HOUSE "dark" (244: a starry
//   night outside the cut-away house, both rooms dim blue, only Righty's tiny night-light) -> **THE TURN "Now the weird part" (252, C2house
//   STILL): LEFTY's flat palm presses his DESK LAMP's round base button: THE DESK LAMP + HIS HEADLAMP CLICK ON (leftLampAt), the LEFT room glows
//   warm while the RIGHT room stays DARK (cause + effect in ONE frame) -> "watch" by 262** -> THE HOTEL ROOM "night" (472-646: the jolt, the
//   meme, FOLLOW) -> the time-lapse back to "dusk" 646-662 = frame 0 (THE LOOP).
// 4 FACES one feeling per line (BEAN: half-asleep, ONE EYE WIDE OPEN + the other asleep (a funny split face) // tossing (head turns only) //
//   "Seriously." DEADPAN into the lens with the one open eye // 3:00 -> 3:01 on the wall clock, the BIG DROOPY FACE "hotel sleep feels so bad"
//   // THE BRAIN HOUSE: Lefty's lamp clicks on, Righty snores; Lefty on night watch, sipping cocoa, the headlamp's soft glow sweeping // the
//   weird sound: the meter needle JUMPS, Lefty SLAMS the WAKE UP button // BEAN JOLTS awake, "FASTER" // THE MEME // proud FOLLOW -> flops
//   back, one eye open = frame 0).
//   THE MEME ONLY at the peak (525-585): "THE NIGHT-GUARD NOD" (saluteAt): BEAN sits BOLT UPRIGHT in bed after the jolt (both hands ON TOP of
//   the quilt at chest height), both eyes wide + round; in THE GUARD INSERT (ov_insert.tsx: a round picture-in-picture of THE BRAIN HOUSE's
//   left room beside his head) LEFTY gives a tiny, very serious SALUTE from his cap brim (an OPEN flat mitten at the brim, ON "security
//   guard" 551-564); BEAN SLOWLY turns his head to the lens (552-566) with a deadpan, wide-eyed "...thanks, I guess" and ONE slow small NOD
//   (568-580). NEW vs every earlier short (checked src/videos/*): NOT the pillow-crease stare (dreams), NOT the bed-head reboot (alarm),
//   NOT the buffering face / stare, slow clap, statue, secondhand cringe, mirror wink, smug brow wiggle, dead-inside deflate, who-dis chin
//   tuck, totally-normal sip, smug chew, stare-down, nope, side-eye, proud nightlight, proud parent tear. No spiral eyes, no pinprick pupil,
//   no wink, no jaw drop.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; FULL PYJAMAS: a LONG-SLEEVED pyjama top (cuffs at both
// wrists) + pyjama trousers; IN BED THE QUILT COVERS HIM TO THE CHEST and BOTH HANDS ARE ALWAYS ON TOP OF IT); LEFTY "lefty" (a round WIDE
// periwinkle blob, big cute eyes, a tiny navy SECURITY CAP with a little gold star badge (no text) + a HEADLAMP on an elastic band round the
// cap (a round lamp on the band: never a flashlight or a stick)); RIGHTY "righty" (the same blob kit in peach, a floppy striped night-cap +
// pompom). No logos, brands, real hotels, real people or platform UI. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright middle finger; blends included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Points (none
// planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder height. Every hand is OPEN (prefer open palms),
// a FIST, a GRIP (the FOLLOW pole at CHEST height), a TA-DA (short bent sleeved arms, OPEN palm mittens with NO thumb bump, at shoulder
// height, splayed outward), a PRESS / SLAM (a flat open palm coming DOWN onto the desk lamp's round base button / the WAKE UP dome at Lefty's
// chest height), a HOLD (Lefty's mug: both mittens round it at chest height, lifted to the mouth), a SALUTE (Lefty: ONE flat open mitten at
// the cap brim, the arm short + bent out to the side, never across the face) or a REST (BEAN: ON TOP of the quilt at chest height). Arms
// SHORT and BENT, with SLEEVES (clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm; no long tan arm curves; never long upright arm
// tubes with knob tips). Hands NEVER pass in front of anyone's lower belly, hips or crotch; transitions travel at CHEST HEIGHT or above.
// NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height (no canes, levers, handles, telescopes, flashlights, batons:
// THE WAKE UP control is a round DOME pressed with a flat palm, the desk lamp's switch a round base button). BED RULES: in bed BEAN wears his
// full pyjamas, the quilt covers him to the chest, BOTH hands ALWAYS ON TOP of the quilt (on it at chest height, or up by the pillow /
// face); NEVER a hand under or moving under the quilt; scratching only head / neck / shoulder; sitting up the quilt stays at his waist with
// his hands on top at chest height or raised. RIGHTY's mittens rest ON TOP of its little quilt too. No character directly behind another's
// hips. No tube / worm / hose / pipe / cable / wire fx anywhere (the headlamp's glow is a SOFT round glow cone, never a hard beam). No
// tongue anywhere (open mouths are dark plum with NO pink lower fill). No nose-picking. No smoking (no pipe!), no alcohol (cocoa only).
// Eyes stay CUTE CARTOON EYES (never bloodshot, veiny, realistic or anatomical; the open eye at night is round + glossy with a normal
// pupil; the tired face droops through the BROWS + the MOUTH, never through half-lids or eye bags). Arms never cross faces. Faces are never
// cropped. Signs have poles: the FOLLOW board + pole appear TOGETHER as ONE piece (never a bare pole in a fist). Labels >= 6 % of the frame
// height and READABLE ON their key word ("LEFT" 330-348, "WAKE UP" 455-472, "FASTER" 491, FOLLOW 590+; also readable: "1st NIGHT" 8-34,
// "RIGHT", "DO NOT DISTURB"): SETTLED (no scaling, no motion blur) on the key-word frame. No partial words on holds. Slates / labels appear
// only after the camera LANDS, never over a face. No tall pink capsule silhouettes (the FOLLOW pill is a horizontal board; the blobs are
// round + wide).
// Watermark + captions + the hook text on (Hotel.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft
// lines (the sunset + the moonlight come through the window as SOFT feathered pools; the headlamp + desk lamp are soft glows). No floating
// box sets (THE HOTEL ROOM is a CLOSED room with a ceiling, the window shows a sky + a city skyline; THE BRAIN HOUSE stands on a grassy
// knoll under a starry sky with far hills: a building, not a box in a void). Every set has a VISIBLE light source (THE SUN DISC at dusk +
// THE MOON DISC at night in the window, the bedside lamp; the desk lamp + the headlamp + Righty's night-light in the brain house). No
// full-black frames (the night is a readable blue; THE HEAD WIPE is a soft night-blue with cream stars, never black).
// World units metres. PLACES (separate world offsets):
//   ROOM (0,0,0)        THE HOTEL ROOM (shots 1 + 3 = THE LOOP): a small, cosy, generic hotel room (no logos); THE BED along x against the
//                       back wall (-z), its HEAD at -x (screen-left); BEAN lies in it on his back (one card, rolled: the pillow + the quilt
//                       drawn IN his card); THE WINDOW in the back wall above the bed's foot half (the city skyline + the sun / the moon
//                       IN it); THE DOOR right of the window with the "DO NOT DISTURB" hanger on its handle; THE NIGHTSTAND left of the
//                       headboard with the bedside lamp + THE ROOM KEY (its big "1st NIGHT" fob); THE WALL CLOCK above the headboard.
//   BRAIN (1000,0,0)    THE BRAIN HOUSE (shot 2): the cut-away two-room dollhouse on its knoll: the LEFT room (screen-left: Lefty's desk,
//                       chair, lamp, meter, WAKE UP button, round window, his empty bed) + the RIGHT room (screen-right: Righty asleep in
//                       its bed, its lamp OFF, a tiny night-light).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 676;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1081600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const ROOM: V3 = [0, 0, 0];
export const BRAIN: V3 = [1000, 0, 0];

/** THE HOOK TEXT (lead overlay, Hotel.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT (fade 62-75); its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3
 *  lines at HOOK_SIZE @1080). BEAN's face, the sun disc + the hanger sit below HOOK_CLEAR_Y while it shows (C1hook). The key word punches on
 *  "half" (HOOK_PULSE). */
export const HOOK_LINES = ["HALF YOUR", "BRAIN STAYS", "*AWAKE*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [56];
/** THE BREATH (frames, [a, b)): the gap after "...hotel sleep feels so bad." (ends 209) before "Now the weird part" (252): BEAN lies awake,
 *  one eye open (the clock ticks), the push into his head 222-244 + THE HEAD WIPE; the brain house's iris opens 247-251. CAP_OFF = captions
 *  hidden 0-50 (the hook text is up and says it; "half" 56 is the first caption, at the bottom). */
export const PAUSE: [number, number] = [209, 252];
export const CAP_OFF: [number, number] = [0, 50];
/** THE LOOP grid: 676 frames = 13 x 52 EXACTLY. LOOP_N = 13 whole idle cycles per loop (CYC_P = 52 frames = 1.733 s: breathing, the
 *  snores, the curtains, motes). Every periodic idle in a looping shot (1, 3) is written as cyc(f, k) (k whole, or a whole fraction of
 *  LOOP_N like 1 / 13) or is still at 0 and 676. The AUDIO bed uses the same grid (BEAT_P = CYC_P / 2 = 26 frames = 69.23 BPM, 26 beats per
 *  loop = exactly 41600 samples per beat; frame 0 = a downbeat). */
export const LOOP_N = 13;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOTEL ROOM ("dusk" -> time-lapse 98-122 -> "night"; C1hook STILL 0-136 -> glide 136-156 -> C1clock STILL 156-222 -> THE
  //      PUSH 222-244 (RIDE) into his head under THE HEAD WIPE 234-251; HARD CUT 244 under it) ----
  your: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: a cosy hotel room at check-in DUSK: the setting SUN DISC over a city
                  //   skyline in the window (the city's windows lit), the "DO NOT DISTURB" hanger on the door, BEAN BIG in the hotel bed
                  //   (full pyjamas, the quilt to his chest, BOTH hands resting ON TOP of the quilt): ONE EYE WIDE OPEN (his RIGHT =
                  //   screen-left: round, glossy, darting), the OTHER ASLEEP (a closed happy U-lid), the mouth a split wobble (half a sleepy
                  //   smile, half a worried line): oneEyeAt. THE ROOM KEY on the nightstand with its big "1st NIGHT" fob. Face, sun + hanger
                  //   below HOOK_CLEAR_Y. Motion from frame 1 (breathing, the open eye's dart, motes, the city lights' twinkle)
  first: 8,       // "1st NIGHT" fob readable (still C1hook)
  night: 17,
  place: 34,      // the open eye darts round the strange room (oneEyeAt.dart 26-50)
  half: 56,       // "HALF YOUR BRAIN": the hook's "AWAKE" punches ON 56 (HOOK_PULSE); THE OPEN EYE POPS a little wider (oneEyeAt.pop 54-60)
  brain: 69,
  doesnt: 77,     // "DOESN'T FULLY SLEEP": BEAN TOSSES (head turns only, on the pillow: oneEyeAt.toss 80-118: right, left, right; the hands
  fully: 86,      //   stay ON TOP of the quilt at chest height), the open eye stays open through it
  sleep: 94,      // THE TIME-LAPSE 98-122 (still C1hook): the window races to NIGHT (LOOK_RAMPS dusk -> night: the sun drops behind the
                  //   skyline, the city lights brighten, the moon rises in the window; THE WALL CLOCK spins 8:00 -> 3:00: clockAt.hours 20 ->
                  //   27); BEAN still awake on one side
  seriously: 126, // "SERIOUSLY.": a DEADPAN look straight into the lens with the ONE open eye (oneEyeAt.deadpan 120-150: the head rolls to
                  //   the lens, a flat mouth, the open eye level; the other still asleep)
  // glide 136-156 (closer, up to the wall clock: C1clock) ----
  thats: 157,     // "THAT'S WHY HOTEL SLEEP FEELS SO BAD.": BOTH eyes open now, messy hair, he looks up at THE WALL CLOCK above the headboard
  why: 164,       //   (oneEyeAt.clock 160-176): 3:00 ... the minute hand TICKS to 3:01 ON 182 (clockAt.tick); THE BIG DROOPY FACE
  hotel: 169,     //   169-209 (oneEyeAt.droop: brows sagging steeply, a long wobbly frown, the hair wilting flat; the eyes stay round cartoon
  sleep2: 179,    //   eyes: never half-lids or bags) back to the lens ON "so bad" 193-197; a long sigh (the quilt heaves at chest height)
  feels: 186,
  so: 193,
  bad: 197,
  // THE BREATH 209-252: he settles, the one eye open again (oneEyeAt.open back to 1 by 216); THE PUSH 222-244 (RIDE: the camera flies into
  //   his head, the open-eye side) + THE HEAD WIPE (ov_wipe.tsx, wipeAt): from his head (WIPE_SCR) a soft round night-blue IRIS with cream
  //   stars swells over the whole frame 234-240, full cover 240-247, HARD CUT 244 under it, the iris opens 247-251 onto THE BRAIN HOUSE
  // ---- shot 2 THE BRAIN HOUSE (HARD CUT 244 under the wipe; C2house STILL 244-346 -> glide 346-366 -> C2desk STILL 366-472; "dark" ->
  //      "watch" 252-262) ----
  cut1: 244,
  now: 252,       // "NOW the weird part.": LEFTY's flat palm presses his DESK LAMP's round base button (leftLampAt.press 246-252) -> THE DESK
  weird: 262,     //   LAMP + HIS HEADLAMP CLICK ON ON 252 (leftLampAt.desk / head: 0.4 on 252, overshoot 254, settled 258) -> the LEFT room
  part: 269,      //   glows warm (LOOK_RAMPS dark -> watch 252-262) while the RIGHT room STAYS DARK (Righty snoring, only its tiny night-light:
                  //   leftLampAt.right); Lefty straightens his cap, all business (watchAt.duty 256-270)
  in: 299,        // "IN STUDIES, IT'S THE LEFT HALF.": the wide C2house holds: both gable plates "LEFT" + "RIGHT" readable; ON "left" 330 the
  studies: 305,   //   "LEFT" plate GLOWS + a little bounce (plateAt.left: settled 329, glow 330-348) and Lefty gives a tiny proud wave of
  its: 320,       //   the open mitten at shoulder height (watchAt.wave 334-346); Righty snores on (snoreAt)
  left: 330,
  half2: 337,
  // glide 346-366 (into the LEFT room: C2desk) ----
  it: 367,        // "IT STAYS ON NIGHT WATCH...": Lefty at the desk, ON DUTY: the headlamp's SOFT glow sweeps the room slowly (watchAt.sweep
  stays: 373,     //   370-440: a soft round glow cone, never a hard beam), the sound-meter's needle idling low (soundAt.level); he SIPS his
  on: 382,        //   cocoa (both mittens round the mug at chest height, up to his mouth 398-414: watchAt.sip) ON "watch" 395-408, eyes over
  night2: 387,    //   the rim, very serious
  watch: 395,
  and: 424,       // "AND IF IT HEARS A WEIRD SOUND,": a cute "plink" droplet icon + a wobbly "creak" squiggle icon drift in through the round
  if: 429,        //   window (soundAt.icons 440-460; fx); ON "weird sound" 447-455 the meter's NEEDLE JUMPS into the red (soundAt.level,
  it2: 433,       //   a boing wobble, SETTLED high by 455), Lefty's eyes snap wide (watchAt.alert 446-452), the mug set down (444-450); ON
  hears: 436,     //   "sound," 455-467 Lefty SLAMS the big WAKE UP dome with his flat palm (buttonAt.press 458-463, held to 470: the dome
  a: 444,         //   squashes, lights red, ring lines), "WAKE UP" readable 455-472
  weird2: 447,
  sound: 455,
  // ---- shot 3 THE HOTEL ROOM at night (HARD CUT 472 "it wakes"; C3jolt STILL 472-500 -> push 500-520 -> C3meme STILL 520-646 -> glide 646-666
  //      -> C1hook STILL 666-676; "night" -> time-lapse 646-662 -> "dusk") ----
  it3: 472,       // "IT WAKES YOU UP FASTER.": BEAN asleep (both eyes shut for once!) -> ON 474 he JOLTS BOLT UPRIGHT to sitting (jumpAt.jolt
  wakes: 477,     //   spring 474; sit 474-480; the hands land ON TOP of the quilt at chest height), both eyes WIDE + round, hair up; SPEED
  you: 483,       //   LINES burst round him + THE "FASTER" STAMP (ov_faster.tsx: jumpAt.faster: slams in 484, SETTLED from 490, ON "faster"
  up: 487,        //   491, held to 506, out 506-512)
  faster: 491,
  // the push 500-520 (closer: C3meme)
  your2: 525,     // "YOUR BRAIN HIRED A SECURITY GUARD.": THE MEME "THE NIGHT-GUARD NOD" 525-585 (saluteAt; see the header): BEAN bolt
  brain2: 531,    //   upright, frozen, wide-eyed; THE GUARD INSERT puffs in beside his head 526-532 (Lefty at his desk in the little round
  hired: 540,     //   picture); ON "security guard" 551-564 LEFTY SALUTES (an open flat mitten to the cap brim, very serious: saluteAt.salute
  meme: 525,      //   545-551 up, held to 570); BEAN slowly turns to the lens (saluteAt.turn 552-566), deadpan + wide-eyed "...thanks, I
  security: 551,  //   guess", ONE slow small NOD (saluteAt.nod 568-580); the insert pops away 580-586
  guard: 564,
  follow: 586,    // "FOLLOW for more weird body FACTS.": the FOLLOW sign pops up in his RIGHT fist (584-590: the board + pole as ONE piece,
  facts: 626,     //   scaling about the grip; the fist at CHEST height above the quilt, the board screen-LEFT of his head (FOLLOW_C)); a proud
                  //   little grin + a nod (600-616)
  loop: 638,      // THE LOOP: the sign POOFS (638-646: it shrinks uniformly into puffs); he FLOPS back onto the pillow (642-654), ONE EYE stays
                  //   OPEN (the other drifts shut 648-654), the window time-lapses back to dusk (646-662: the moon sets, the sun disc rises
                  //   back into the sunset spot, the clock spins 3:00 -> 8:00), the camera glides back to C1hook (646-666) = frame 0
  end: 676,
} as const;

export type Look = "dusk" | "night" | "dark" | "watch";
export type Place = "room" | "brain";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 244, look: "dusk", place: "room", light: "golden" },   // THE HOTEL ROOM: "Your first night ... half your brain doesn't fully sleep. Seriously. That's why hotel sleep feels so bad." (0-209) + THE BREATH + the push + THE HEAD WIPE
  { id: 2, a: 244, b: 472, look: "dark", place: "brain", light: "golden" }, // THE BRAIN HOUSE (HARD CUT under the wipe): "Now the weird part. ... if it hears a weird sound," (252-467); dark -> watch 252-262
  { id: 3, a: 472, b: 676, look: "night", place: "room", light: "golden" }, // THE HOTEL ROOM at night (HARD CUT): "it wakes you up faster. Your brain hired a security guard. Follow for more weird body facts." (472-639) + THE MEME + THE LOOP
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 244 is hidden under THE HEAD WIPE overlay) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). THE TIME-LAPSES are
 *  room ramps (the sky in the window races; the key light swings from the sun to the moon and back: it IS a time-lapse). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["dusk", "night", 98, 122, "room"],     // THE TIME-LAPSE into the night (the clock spins 8:00 -> 3:00)
  ["dark", "watch", 252, 262, "brain"],   // THE TURN "Now the weird part": Lefty's desk lamp + headlamp click ON (the right room stays dark)
  ["night", "dusk", 646, 662, "room"],    // THE LOOP's time-lapse back to frame 0's sunset
];
/** shots that share another shot's (frozen) sun: the night room uses the hook's view (one world bearing; THE LOOP 3 == 1) */
export const SUN_FROM: Record<number, number> = { 3: 1 };
export const CUTS = [244, 472];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (3) share the room + the hook camera; THE LOOP: the shot-3 state at 676 == the shot-1 state at 0 */
export const inHook = (id: number) => id === 1 || id === 3;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every hotel-room shot (1, 3) */
export const inRoom = (id: number) => inPlace(id, "room");
/** THE BRAIN HOUSE (2) */
export const inBrain = (id: number) => inPlace(id, "brain");
/** which 3D layer Hotel.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 52 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 26 per loop: loop-safe) + the
 *  beat index 0..25 */
export const beatPh = (f: number) => cyc(f, 2);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 2) / TOTAL);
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
// ---------------- BEAN's BODY CONTRACT (the buzz / name / itch / chills / blink / past BEAN, unchanged: ONE design, fixed lengths) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (cast_rl_limb rlArm + cast_tn_hand: one renderer, one
 *  sleeve, one skin tone, one ink weight, one finger-level hand set; the forearm ALWAYS drawn from the pyjama cuff to the hand). In bed he
 *  lies in ONE rolled card (see THE BEDROOM contract): the same proportions. */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (= 1.57; kit compat) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
export const ARM_Y = SHOULDER_Y + 0.01;
/** THE FINGER-LEVEL HAND (cast_tn_hand.ts, inherited: ONE design for BEAN's hands): palm PALM_M + four separate 3-joint fingers (index FING_M,
 *  middle MID_M, FING_W wide, nails) + a thumb. HAND LAW (CHANNEL SAFETY, the highest priority): NO pose may read as an obscene gesture in ANY
 *  frame (blends + twists included): NEVER a lone upright MIDDLE finger, no "rock horns", no palm-in "V", no fist with the middle knuckle
 *  raised. NO POINT is planned; if one is ever added it is cast_tn_hand "point" (the INDEX straight, middle + ring + little CURLED, the THUMB
 *  visible), the hand in 3/4, at chest / shoulder height. BEAN's hands are OPEN (resting ON TOP of the quilt at chest height), a FIST, the
 *  FOLLOW GRIP (chest height) or a short "no" sweep (open palms down at chest height), blended PER JOINT (all curls together). Every twist
 *  through edge-on goes through cast.ts `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two
 *  far-apart solutions: no flips). Arms never tangle or cross a face. THE CREW use round mitten hands (open / press / lift / ta-da / shrug:
 *  same rules; ta-da = OPEN palm mittens with NO thumb bump at shoulder height, splayed outward, arms short + bent). */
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
/** THE HOTEL ROOM (local to ROOM; shots 1 + 3). A small, closed, cosy GENERIC hotel room (floor GROUND_Y, x RM_X0..RM_X1, back wall
 *  RM_BACK_Z, front wall RM_FRONT_Z behind every camera, a flat ceiling RM_CEIL). THE BED runs along x against the back wall: the
 *  HEADBOARD at BED_X0 (-x = screen-left; a tall padded hotel headboard), the foot at BED_X1, from the back wall to its FRONT edge BED_Z1,
 *  the mattress top MATTRESS_Y. BEAN lies in it on his back: ONE window card (cast) in the vertical plane z = BEAN_CARD_Z, rolled (head toward
 *  -x), its bed-space origin BEAN_BED_O (the mattress top under the head end); THE PILLOW + THE QUILT are drawn IN his card (sets / props /
 *  body draw NO 3D pillow or quilt in x BED_X0..BED_X1 in front of BEAN_CARD_Z: the 3D bed is the frame, the headboard, the mattress sides +
 *  the quilt's overhang BELOW the card's quilt line). His head centre at rest = BEAN_HEAD_BED (lying), BEAN_SIT_HEAD (sitting up: 474-642).
 *  The quilt's top edge (his chest line: his hands rest ON it) at QUILT_EDGE_X (card x, lying), its top surface ~QUILT_Y; sitting up the
 *  quilt stays at his waist (QUILT_SIT_Y). THE NIGHTSTAND (NIGHTSTAND_C its foot centre, NIGHTSTAND_W, top NIGHTSTAND_TOP) left of the
 *  headboard with THE BEDSIDE LAMP (LAMP_C its base, LAMP_H tall: a warm shaded hotel lamp, ON low: a visible light source) + THE ROOM KEY
 *  (KEY_C where it lies; its big oversized cartoon FOB stands propped against the lamp facing the lens, centre KEY_TAG_C, KEY_TAG_W x
 *  KEY_TAG_H, "1st" / "NIGHT" on two lines). THE WALL CLOCK (WALLCLOCK_C, radius WALLCLOCK_R) on the back wall above the headboard: a round
 *  ANALOGUE clock (no digits, no text: clockAt). THE WINDOW (WINDOW_C, WINDOW_W x WINDOW_H) in the back wall above the bed's foot half: the
 *  city skyline (lit windows) + the sunset sun / the moon IN it (ROOM_SUN_* at dusk, ROOM_MOON_* at night). THE DOOR (DOOR_C its floor
 *  centre, DOOR_W x DOOR_H) in the back wall right of the window, THE "DO NOT DISTURB" HANGER on its handle (HANGER_C, HANGER_W x HANGER_H:
 *  "DO NOT" / "DISTURB" on two lines, a little moon icon). The FOLLOW board (shot 3) screen-LEFT of his head (FOLLOW_C). */
export const RM_X0 = -2.6, RM_X1 = 2.6, RM_BACK_Z = -1.5, RM_FRONT_Z = 4.5, RM_CEIL = 2.7;
export const BED_X0 = -1.3, BED_X1 = 1.0, BED_Z0 = RM_BACK_Z + 0.02, BED_Z1 = -0.25, MATTRESS_Y = 0.5, HEADBOARD_H = 1.05;
export const BEAN_CARD_Z = -0.5;
export const BEAN_BED_O: V3 = [-1.15, MATTRESS_Y, BEAN_CARD_Z];
export const BEAN_HEAD_BED: V3 = [-0.85, 0.76, BEAN_CARD_Z], BEAN_SIT_HEAD: V3 = [-0.6, 1.3, BEAN_CARD_Z];
export const QUILT_EDGE_X = -0.62, QUILT_Y = 0.68, QUILT_SIT_Y = 0.78;
export const NIGHTSTAND_C: V3 = [-1.68, GROUND_Y, -1.05], NIGHTSTAND_W = 0.5, NIGHTSTAND_TOP = 0.58;
export const LAMP_C: V3 = [-1.82, NIGHTSTAND_TOP, -1.18], LAMP_H = 0.44;
export const KEY_C: V3 = [-1.55, NIGHTSTAND_TOP, -0.95];
export const KEY_TAG_C: V3 = [-1.78, NIGHTSTAND_TOP + 0.16, -0.85], KEY_TAG_W = 0.34, KEY_TAG_H = 0.26;
export const WALLCLOCK_C: V3 = [-0.95, 1.88, RM_BACK_Z + 0.05], WALLCLOCK_R = 0.2;
export const WINDOW_C: V3 = [0.25, 1.42, RM_BACK_Z], WINDOW_W = 1.0, WINDOW_H = 0.9;
export const DOOR_C: V3 = [1.35, GROUND_Y, RM_BACK_Z], DOOR_W = 0.82, DOOR_H = 2.05;
export const HANGER_C: V3 = [1.03, 1.0, RM_BACK_Z + 0.07], HANGER_W = 0.2, HANGER_H = 0.4;
// (cam pass) the FOLLOW board rides ABOVE his head (the pole straight up beside his head, screen-left of it, attached at the board's
// left third): beside the big meme face there is no room for 6 % letters in 9:16
export const FOLLOW_C: V3 = [-0.8, 1.97, -0.42], FOLLOW_W = 0.85, FOLLOW_H = 0.3;
export const ROOM_SUN_BEARING = 262, ROOM_SUN_EL = 4;
export const ROOM_MOON_BEARING = 274, ROOM_MOON_EL = 14;
/** THE HEAD WIPE's start on screen (fraction of the frame: x from the left, y from the top) = where BEAN's head projects at 234 (cam pass) */
export const WIPE_SCR: [number, number] = [0.6, 0.55];
/** THE "FASTER" STAMP (ov_faster.tsx; fraction of the frame: centre x, y, its CAP height as a fraction of the frame height (>= 0.06)): above
 *  BEAN's head in C3jolt, clear of his face + the watermark corner (cam pass) */
export const FASTER_SCR: [number, number, number] = [0.52, 0.2, 0.085];
/** THE GUARD INSERT (ov_insert.tsx; fraction of the frame: centre x, y, radius as a fraction of the frame WIDTH): beside BEAN's head
 *  screen-RIGHT in C3meme, never over his face, clear of the FOLLOW board (screen-left) + the watermark corner (cam pass) */
export const INSERT_SCR: [number, number, number] = [0.735, 0.225, 0.235]; // (fix B7) bigger porthole: the salute reads at phone size

/** THE BRAIN HOUSE (local to BRAIN; shot 2): a cosy cartoon CUT-AWAY two-room DOLLHOUSE (no front wall) standing on a little grassy KNOLL
 *  under a starry night sky with far hills (sets; never a box in a void). Its floor (a chunky raised wooden base) at BH_FLOOR_Y, rooms
 *  x BH_X0..BH_MID_X (THE LEFT ROOM, screen-LEFT) and BH_MID_X..BH_X1 (THE RIGHT ROOM, screen-RIGHT), back wall BH_BACK_Z, the cut-away
 *  front edge BH_FRONT_Z (a chunky trim frames the cut), the ceilings at BH_CEIL_Y, a TWIN-GABLED roof (one gable per room, ridge BH_RIDGE_Y,
 *  thatched like BEAN's messy brown hair). A little arched doorway in the middle wall. THE GABLE PLATES (body): "LEFT" (PLATE_L_C) + "RIGHT"
 *  (PLATE_R_C), PLATE_W x PLATE_H, on the gables' fronts facing +z. THE LEFT ROOM (the night-watch office, cosy: a rug, a little framed
 *  star picture, a coat hook with NOTHING stick-like): LEFTY sits in his CHAIR (CHAIR_C) behind THE DESK (DESK_C floor centre, DESK_W along x x
 *  DESK_D, top at BH_FLOOR_Y + DESK_H = Lefty's chest), on it: THE WAKE UP BUTTON (WAKE_C the dome's base centre, radius WAKE_R: a big red
 *  dome on a chunky base) with its "WAKE UP" plate on the desk's FRONT face (WAKE_LABEL_C, WAKE_LABEL_W x WAKE_LABEL_H), THE SOUND-METER (a
 *  round needle gauge on a short stand: METER_C its face centre, METER_R), THE DESK LAMP (DLAMP_C its base, a round push button on the base
 *  at DLAMP_BTN, its shade DLAMP_HEAD), the cocoa mug's rest spot (MUG_C); THE ROUND WINDOW (SOUNDWIN_C, SOUNDWIN_R) in the left room's back
 *  wall (the stars outside; the sound icons drift in through it); his own little bed, empty + neatly made (LBED_C). THE RIGHT ROOM (a
 *  bedroom): RIGHTY's bed (RBED_C, RBED_W x RBED_D, mattress top RMATTRESS_Y) with RIGHTY lying in it (RIGHTY_L its card origin), its
 *  bedside lamp OFF (RLAMP_C), a tiny night-light (RNIGHT_C). The blobs are ~BLOB_H tall (figure metres, drawn at the dreams crew scale), their
 *  chest at BLOB_CHEST_Y above their soles. */
export const BH_X0 = -2.0, BH_X1 = 2.0, BH_MID_X = 0, BH_BACK_Z = -1.2, BH_FRONT_Z = 0.6, BH_FLOOR_Y = 0.3, BH_CEIL_Y = 2.3, BH_RIDGE_Y = 3.3;
export const PLATE_L_C: V3 = [-1.0, 2.62, BH_FRONT_Z + 0.04], PLATE_R_C: V3 = [1.0, 2.62, BH_FRONT_Z + 0.04], PLATE_W = 1.5, PLATE_H = 0.5;
export const BLOB_H = 1.0, BLOB_CHEST_Y = 0.6;
export const LEFTY_L: V3 = [-0.95, BH_FLOOR_Y, -0.55], CHAIR_C: V3 = [-0.95, BH_FLOOR_Y, -0.66];
export const DESK_C: V3 = [-0.95, BH_FLOOR_Y, -0.08], DESK_W = 1.3, DESK_D = 0.46, DESK_H = 0.6;
export const DESK_TOP = BH_FLOOR_Y + DESK_H;
export const WAKE_C: V3 = [-0.55, DESK_TOP, 0.0], WAKE_R = 0.12;
export const WAKE_LABEL_C: V3 = [-0.95, BH_FLOOR_Y + 0.33, DESK_C[2] + DESK_D / 2 + 0.005], WAKE_LABEL_W = 0.86, WAKE_LABEL_H = 0.26;
export const METER_C: V3 = [-1.36, DESK_TOP + 0.26, -0.14], METER_R = 0.15;
export const DLAMP_C: V3 = [-1.56, DESK_TOP, -0.2], DLAMP_BTN: V3 = [-1.46, DESK_TOP + 0.03, -0.07], DLAMP_HEAD: V3 = [-1.42, DESK_TOP + 0.52, -0.18];
export const MUG_C: V3 = [-1.12, DESK_TOP, 0.03];
export const SOUNDWIN_C: V3 = [-1.5, 1.75, BH_BACK_Z], SOUNDWIN_R = 0.24;
export const LBED_C: V3 = [-0.35, BH_FLOOR_Y, -0.9];
export const RBED_C: V3 = [1.0, BH_FLOOR_Y, -0.45], RBED_W = 1.3, RBED_D = 0.8, RMATTRESS_Y = BH_FLOOR_Y + 0.32;
export const RIGHTY_L: V3 = [1.0, RMATTRESS_Y, -0.4];
export const RLAMP_C: V3 = [1.75, BH_FLOOR_Y, -0.95], RNIGHT_C: V3 = [0.3, BH_FLOOR_Y + 0.12, BH_BACK_Z + 0.03];
/** the brain house's keys: "dark" (both rooms dim: cool starlight from the open front + Righty's night-light) -> "watch" (Lefty's desk lamp
 *  the warm key in the LEFT room, from its upper-left) */
// (fix B2) both brain-house keys come from the FRONT (one bearing): the lamp click only ADDS warm light, never flips the facade to shade
export const BH_DARK_BEARING = 130, BH_DARK_EL = 35;
export const BH_WATCH_BEARING = 130, BH_WATCH_EL = 30;

// ---------------- soles / anchors (world) ----------------
const Rm = (x: number, y: number, z: number): V3 => at(ROOM, x, y, z);
const Bh = (x: number, y: number, z: number): V3 => at(BRAIN, x, y, z);
/** BEAN's bed-space origin (world): BEAN_BED_O in every room shot (he never leaves the bed; the sit-ups are drawn in the same card) */
export const beanBedAt = (_id: number, _t: number): V3 => Rm(...BEAN_BED_O);
/** (kit compat) BEAN's "soles" = his bed-space origin */
export const beanSoles = beanBedAt;
/** BEAN's head centre (world) for a sit amount s (0 lying .. 1 sitting): the contract line cast follows (fx / lightfx guards) */
export const beanHeadAt = (s: number): V3 => { const u = clamp01(s); return Rm(BEAN_HEAD_BED[0] + (BEAN_SIT_HEAD[0] - BEAN_HEAD_BED[0]) * u, BEAN_HEAD_BED[1] + (BEAN_SIT_HEAD[1] - BEAN_HEAD_BED[1]) * u, BEAN_CARD_Z + 0.04); };
/** THE HOTEL ROOM's contract points (world) */
export const clockPt = (): V3 => Rm(...WALLCLOCK_C);
export const keyTagPt = (): V3 => Rm(...KEY_TAG_C);
export const lampPt = (): V3 => Rm(LAMP_C[0], LAMP_C[1] + LAMP_H * 0.75, LAMP_C[2]);
export const windowPt = (): V3 => Rm(...WINDOW_C);
export const hangerPt = (): V3 => Rm(...HANGER_C);
/** THE BRAIN HOUSE's characters (world soles / card origins) */
export type Who2 = "lefty" | "righty";
export const leftySoles = (_t: number): V3 => Bh(...LEFTY_L);
export const rightyAt = (_t: number): V3 => Bh(...RIGHTY_L);
/** THE BRAIN HOUSE's contract points (world) */
export const deskPt = (): V3 => Bh(DESK_C[0], DESK_TOP, DESK_C[2]);
export const wakePt = (): V3 => Bh(...WAKE_C);
export const wakeLabelPt = (): V3 => Bh(...WAKE_LABEL_C);
export const meterPt = (): V3 => Bh(...METER_C);
export const deskLampPt = (): V3 => Bh(...DLAMP_HEAD);
export const deskLampBtnPt = (): V3 => Bh(...DLAMP_BTN);
export const mugRestPt = (): V3 => Bh(...MUG_C);
export const soundWinPt = (): V3 => Bh(...SOUNDWIN_C);
export const platePt = (side: "L" | "R"): V3 => Bh(...(side === "L" ? PLATE_L_C : PLATE_R_C));
export const rightyLampPt = (): V3 => Bh(...RLAMP_C);

// ---------------- story state (pure functions of t = global seconds (f / FPS), or (id, t)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 2, h = 1, o = 2) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in THE MEME 525-585; while one eye sleeps the blink only touches the open
 *  eye) */
export const BLINKS = [44, 112, 174, 216, 598, 622];
/** BEAN's lids: l / r 0..1 closed by a blink; any = max. (The sleeping eye is oneEyeAt's, not a blink.) */
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  b = b > 0.6 ? 1 : 0; // (fix B9) snapped blinks: open -> shut -> open, no ghost in-betweens
  return { l: b, r: b, any: b };
};
/** LEFTY + RIGHTY's blinks (Lefty only blinks while awake; Righty sleeps) */
export const BLOB_BLINKS = [282, 312, 358, 376, 418, 436];
const blinkOf = (L: number[], t: number) => { const f = t * FPS; let b = 0; for (const p of L) b = Math.max(b, lidEnv(f, p)); return b > 0.6 ? 1 : 0; };
export const blobBlinkAt = (t: number) => blinkOf(BLOB_BLINKS, t);
/** BEAN's HALF-AWAKE FACE (shots 1 + 3; cast): open (0..1 his RIGHT eye (screen-left) open: round, glossy, normal pupil), other (0..1 his
 *  LEFT eye (screen-right) open: 0 = a closed happy sleeping U-lid; both open 156-212 (shot 1) + 474-646 (shot 3)), dart (-1..1 the open
 *  eye's look left / right: loop-safe idle + the darts round the room 26-50), pop (envelope: the open eye pops a bit wider ON "half" 56),
 *  toss (-1..1 the head turning on the pillow 80-118: HEAD TURNS ONLY, the hands stay on top of the quilt), deadpan (0..1 "Seriously." 120-150:
 *  the head rolls to the lens, flat mouth), clock (0..1 both eyes up at the wall clock 160-176), droop (0..1 THE BIG DROOPY FACE 169-209:
 *  brows sagging, a long wobbly frown, the hair wilting; NEVER half-lids), split (0..1 the split mouth: half a sleepy smile on the sleeping
 *  side, half a worried line on the awake side: 1 whenever exactly one eye is open). THE LOOP: oneEyeAt(3, 676) == oneEyeAt(1, 0). WHY THE
 *  RIGHT EYE: the awake LEFT hemisphere drives the RIGHT side (as in birds' one-eyed sleep). */
export const oneEyeAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { open: 1, other: 0, dart: 0, pop: 0, toss: 0, deadpan: 0, clock: 0, droop: 0, split: 1 };
  if (id === 2) return { ...Z, open: 0, split: 0 };
  const idle = 0.35 * cycSin(f, 1 / 13 * 3);
  if (id === 1) {
    const other = f >= 156 && f < 213 ? 1 : 0; // (fix B8/B9) snapped: never a half-lid
    const darts = f >= 26 && f < 50 ? keys(f, [[26, 0], [30, -0.8], [38, -0.8], [42, 0.7], [48, 0.7], [50, 0]])[0] : 0;
    const toss = f > 80 && f < 118 ? Math.sin(((f - 80) / 38) * Math.PI * 3) * Math.sin(((f - 80) / 38) * Math.PI) * 0.9 : 0;
    return { open: 1, other, dart: idle * (1 - other) + darts, pop: wob(f, 55, 1, 5), toss, deadpan: k1(f, [[120, 0], [126, 1], [146, 1], [152, 0]]),
      clock: k1(f, [[160, 0], [165, 1], [172, 1], [177, 0]]), droop: k1(f, [[167, 0], [175, 1], [205, 1], [214, 0]]), split: 1 - other };
  }
  // shot 3: both shut 472-474 (asleep, for once), WIDE awake from the jolt 474 to the flop, then the LEFT eye drifts shut again 648-654
  // (fix B8) the LEFT eye shuts in 2 frames, straight to the U-lid (never a half-lid squint)
  const open = f < 474 ? 0 : 1, other = f < 474 || f >= 653 ? 0 : 1;
  return { ...Z, open, other, dart: idle * k1(f, [[650, 0], [660, 1]]), split: open && other < 0.5 ? 1 - 2 * other : 0 };
};
/** THE WALL CLOCK (body; shots 1 + 3; a round ANALOGUE hotel clock, no digits): hours (the time as hours: 20 at 0 (8:00 pm, check-in) ->
 *  THE TIME-LAPSE 98-122 spins it to 27 (3:00 am) -> ON 182 the minute hand TICKS to 3:01 (27 + 1/60) -> shot 3: 27.1 (3:06) -> THE LOOP's
 *  time-lapse 646-662 spins it to 44 (= 8:00: hands use hours mod 12: loop-safe)), spin (0..1 the time-lapse's soft motion smear on the
 *  hands), tick (envelope ON 182: the minute hand's little overshoot + a tiny clock wobble). */
export const clockAt = (id: number, t: number) => {
  const f = t * FPS;
  const tl = (a: number, b: number) => smooth((f - a) / (b - a));
  if (id === 1) return { hours: 20 + 7 * tl(98, 122) + (f >= 182 ? 1 / 60 : 0) * (f < 184 ? k1(f, [[182, 0], [183, 1.3], [184, 1]]) : 1), spin: f > 98 && f < 122 ? 1 : 0, tick: wob(f, 182, 1, 4) };
  if (id === 3) return { hours: 27.1 + 16.9 * tl(646, 662), spin: f > 646 && f < 662 ? 1 : 0, tick: 0 };
  return { hours: 27, spin: 0, tick: 0 };
};
/** THE HEAD WIPE (ov_wipe.tsx overlay, global frame; the hard cut 244 happens under full cover): grow (0..1 a soft round night-blue IRIS
 *  with cream stars + a soft glowing rim swells from BEAN's head (x0, y0 = WIPE_SCR) to cover the whole frame 234-240), cover (0..1: 1 over
 *  240-247), open (0..1 the iris OPENS from the centre 247-251, revealing THE BRAIN HOUSE), spin (rad: the stars' slow swirl). Outside 234-251:
 *  nothing. Never black. */
export const wipeAt = (f: number) => {
  const on = f >= 234 && f < 251, grow = smooth((f - 234) / 6), open = smooth((f - 247) / 4);
  return { on, grow: on ? grow : 0, open: on ? open : 0, cover: !on ? 0 : f < 240 ? grow : f < 247 ? 1 : 1 - open, spin: (f - 234) * 0.06, x0: WIPE_SCR[0], y0: WIPE_SCR[1] };
};
/** THE LEFT ROOM's LIGHTS (body draws the lamps, lightfx their glow, cast the headlamp on Lefty; shot 2): press (0..1 Lefty's flat palm
 *  DOWN on the desk lamp's round base button 246-252, held to 255, up by 259), desk (the DESK LAMP: 0 before 252, CLICKS ON ON 252: 0.4 on
 *  the frame, overshoot 1.25 at 254, settled 1 by 258), head (his HEADLAMP: on with the desk lamp, 2 frames later: 254-258), click
 *  (envelope ON 252), right (RIGHTY's room: its bedside lamp stays OFF (0) the whole shot; only its tiny night-light glows (0.25, steady)). */
export const leftLampAt = (t: number) => {
  const f = t * FPS;
  if (f < 244 || f >= 472) return { press: 0, desk: 0, head: 0, click: 0, right: 0 };
  return { press: k1(f, [[246, 0.3], [252, 1], [255, 1], [259, 0]]), desk: f < 252 ? 0 : k1(f, [[252, 0.4], [254, 1.25], [258, 1]]),
    head: f < 254 ? 0 : k1(f, [[254, 0.3], [256, 1.15], [258, 1]]), click: wob(f, 252, 1, 3), right: 0.25 };
};
/** LEFTY ON NIGHT WATCH (cast; shot 2): duty (0..1 dozy 244-252 -> sitting up straight, all business, cap straightened 256-270), wave (0..1
 *  a tiny proud wave of ONE open mitten at shoulder height ON "left" 334-346), sweep (-1..1 his head + the HEADLAMP's soft glow sweeping the
 *  room slowly 370-440: loop-free, shot 2 only), sip (0..1 both mittens round the MUG at chest height, lifted to his mouth 398-414, down by
 *  422; the mug rests at MUG_C otherwise), alert (0..1 eyes snap WIDE + the cap hops 446-452, held to 472), mugDown (0..1 the mug back on
 *  the desk 440-446, both hands free). */
export const watchAt = (t: number) => {
  const f = t * FPS;
  const Z = { duty: 0, wave: 0, sweep: 0, sip: 0, alert: 0, mugDown: 1 };
  if (f < 244 || f >= 472) return Z;
  return { duty: k1(f, [[256, 0], [270, 1]]), wave: k1(f, [[334, 0], [338, 1], [342, 1], [346, 0]]),
    sweep: f > 370 && f < 440 ? Math.sin(((f - 370) / 70) * Math.PI * 2) * Math.sin(((f - 370) / 70) * Math.PI) : 0,
    sip: k1(f, [[398, 0], [406, 1], [414, 1], [422, 0]]), alert: k1(f, [[446, 0], [449, 1.15], [452, 1]]), mugDown: 1 };
};
/** THE SOUND-METER + THE WEIRD SOUND (body draws the meter, fx the sound icons; shot 2): level (0..1 the needle: a calm idle ~0.15 with a
 *  tiny wobble -> JUMPS into the red ON "weird sound" 447-455 (a boing overshoot, SETTLED 0.92 by 455), back to ~0.6 after the slam 466-472),
 *  red (0..1 the meter's red zone lit 449-472), icons (0..1 a cute water-DROPLET "plink" icon + a wobbly "creak" squiggle drift in through the
 *  round window 440-460, fading 462-468), drip (envelope ON 447), creak (envelope ON 452). Spooky-but-cute only. */
export const soundAt = (t: number) => {
  const f = t * FPS;
  if (f < 244 || f >= 472) return { level: 0.15, red: 0, icons: 0, drip: 0, creak: 0 };
  const idle = 0.15 + 0.03 * Math.sin(f * 0.37);
  const jump = f < 447 ? 0 : keys(f, [[447, 0], [450, 1.15], [452, 0.85], [455, 0.92]])[0], back = k1(f, [[466, 0], [472, 0.4]]);
  return { level: idle + (0.92 - idle) * jump * (1 - back * 0.6), red: k1(f, [[449, 0], [452, 1]]), icons: k1(f, [[440, 0], [446, 1], [460, 1], [468, 0]]),
    drip: wob(f, 447, 1, 5), creak: wob(f, 452, 1, 5) };
};
/** THE WAKE UP BUTTON (body; shot 2; the dome on the desk at WAKE_C, its "WAKE UP" plate on the desk front): press (0..1 Lefty's flat palm
 *  SLAMS DOWN onto the dome 458-463, held to 470: the dome squashes ~40 %), lit (0..1 the dome lights hot red ON the slam 463, held), ring
 *  (0..1 alarm ring lines round it 463-472: fx), slam (envelope ON 463: a little desk jump + the camera kick). */
export const buttonAt = (t: number) => {
  const f = t * FPS;
  if (f < 244 || f >= 472) return { press: 0, lit: 0, ring: 0, slam: 0 };
  return { press: k1(f, [[456, 0], [460, 0.3], [463, 1], [470, 1]]), lit: k1(f, [[463, 0], [464, 1]]), ring: f >= 463 ? 1 : 0, slam: wob(f, 463, 1, 4) };
};
/** THE GABLE PLATES (body; shot 2): both readable the whole shot (C2house); l (the "LEFT" plate's scale: a little settled bounce 324-329,
 *  exactly 1 from 329), glow (0..1 the "LEFT" plate glows warm ON "left half" 330-348). "RIGHT" never moves. */
export const plateAt = (t: number) => {
  const f = t * FPS;
  return { l: f < 324 ? 1 : keys(f, [[324, 1], [326, 1.12], [328, 0.98], [329, 1]])[0], glow: k1(f, [[326, 0], [330, 1], [344, 1], [352, 0]]) };
};
/** RIGHTY ASLEEP (cast + fx "Zzz"; shot 2): ph (0..1 the slow snore cycle: in (the body swells) .. out (a soft whistle "Zzz" puff from fx)),
 *  zzz (0..1 the Zzz on), stir (envelope: a little sleepy stir as the button slams 463, then straight back asleep: it never wakes). */
export const snoreAt = (t: number) => {
  const f = t * FPS;
  return { ph: ((f - 244) / 39) - Math.floor((f - 244) / 39), zzz: f >= 244 && f < 472 ? 1 : 0, stir: wob(f, 464, 1, 6) };
};
/** THE JOLT (shot 3; BEAN + ov_faster): asleep (1 until 474: both eyes shut), jolt (0..~1.08 spring ON 474: he JOLTS from lying to SITTING
 *  BOLT UPRIGHT; the hands land ON TOP of the quilt at chest height), sit (0..1 lying -> sitting 474-480, held to 642, flops back 642-654),
 *  hair (0..1.1 his hair blasted up on the jolt, settling by 500), lines (0..1 speed lines burst round him 474-492: ov_faster), faster (the
 *  "FASTER" stamp's scale: slams in from 484 (stampAt: SETTLED exactly 1 from 490, ON "faster" 491), held to 506, shrinking away 506-512),
 *  shake (envelope ON 474: the small camera kick). */
export const jumpAt = (t: number) => {
  const f = t * FPS;
  if (f < 472) return { asleep: 0, jolt: 0, sit: 0, hair: 0, lines: 0, faster: 0, shake: 0 };
  const back = k1(f, [[642, 0], [654, 1]]);
  return { asleep: f < 474 ? 1 : 0, jolt: Math.min(1.08, spring(f, 474, 0.7, 3)), sit: k1(f, [[474, 0], [480, 1]]) * (1 - back),
    hair: f < 474 ? 0 : Math.min(1.1, spring(f, 474, 0.6, 5)) * (1 - k1(f, [[492, 0], [500, 0.4]])) * (1 - back), lines: f >= 474 && f < 492 ? 1 - smooth((f - 484) / 8) : 0,
    faster: f >= 512 ? 0 : stampAt(f, 491) * (f < 506 ? 1 : popOut(f, 506, 512)), shake: wob(f, 474, 1, 4) };
};
/** THE MEME "THE NIGHT-GUARD NOD" (shot 3; BEAN + ov_insert's Lefty): k (0..1 THE GUARD INSERT puffs in beside his head 526-532 (after the
 *  push lands), held, popping away 580-586), salute (0..1 LEFTY in the insert raises ONE open flat mitten to his cap brim 545-551, held to
 *  570, down by 576: very serious), stare (0..1 BEAN frozen bolt upright, both eyes WIDE + round, a flat tiny mouth 520-586), turn (0..1 BEAN
 *  slowly turns his head from the insert side (screen-right) to the LENS 552-566), nod (0..1 ONE slow small nod: down 568-574, up 574-580),
 *  ding (envelope ON 551: the salute's tiny sparkle "ding"). */
export const saluteAt = (f: number) => {
  const k = f < 526 || f >= 584 ? 0 : f < 578 ? k1(f, [[526, 0], [529, 1.1], [532, 1]]) : popOut(f, 578, 584);
  return { on: k > 0, k, salute: k1(f, [[545, 0], [551, 1], [570, 1], [576, 0]]), stare: k1(f, [[518, 0], [524, 1], [584, 1], [590, 0]]),
    turn: k1(f, [[540, 0], [544, 0.3], [552, 0.3], [566, 1]]), nod: k1(f, [[568, 0], [574, 1], [580, 0]]), ding: wob(f, 551, 1, 5) };
};
/** FOLLOW + THE LOOP (shot 3; BEAN). sign (0..1.08 the FOLLOW sign pops up in BEAN's RIGHT fist 584-590: the board + pole as ONE piece scaling
 *  about the grip; the fist at CHEST height above the quilt, the board screen-LEFT of his head (FOLLOW_C); SETTLED from 590; 0 from 646),
 *  grin2 (0..1 a proud grin 588-636), nod (-1..1 a little proud nod 600-616), poof (0..1 the sign shrinks uniformly into puffs 638-646),
 *  flop (0..1 he flops back onto the pillow 642-654 = jumpAt.sit's return), sleep (0..1 his LEFT eye drifts shut 648-654 = oneEyeAt.other),
 *  snug (0..1 the snuggle 652-660). THE LOOP rule: at 676 every value equals oneEyeAt / clockAt at 0 and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin2: 0, nod: 0, poof: 0, flop: 0, sleep: 0, snug: 0 };
  if (id !== 3) return Z;
  const poof = k1(f, [[638, 0], [646, 1]]);
  return { sign: f < 584 || f >= 646 ? 0 : k1(f, [[584, 0], [588, 1.08], [590, 1]]) * (1 - poof), grin2: k1(f, [[588, 0], [592, 1], [636, 1], [644, 0]]),
    nod: f > 600 && f < 616 ? Math.sin(((f - 600) / 16) * Math.PI * 2) * 0.5 : 0, poof, flop: k1(f, [[642, 0], [654, 1]]), sleep: k1(f, [[648, 0], [654, 1]]),
    snug: k1(f, [[652, 0], [660, 1]]) };
};

// ---------------- KIT COMPAT (the copied dreams modules: cast_dm_bean (BEAN's placeholder card), sets_bedroom (the room placeholder),
// props_dm / body_dm / fx_dm_dream (kits)). DO NOT use these in new hotel code: they map the dreams names onto the hotel timeline so the
// inherited BEAN card + bedroom keep rendering until agents a / c rebuild them. ----------------
/** (compat) the hotel room = the dreams bedroom */
export const BEDROOM: V3 = ROOM;
/** (compat) the dreams' dream pictures (fx_dm_dream / body_dm_art kits only) */
export type Dream = "pancake" | "dragon" | "castle" | "cloud" | "duck" | "balloon";
/** (compat: cast_dm_bean) no dream bubbles in this short */
export const BUBBLE_IN: number[] = [];
/** (compat: props_dm's cinema kit, never called) */
export const CONSOLE_C: V3 = [0.1, GROUND_Y, -1.3], CONSOLE_W = 1.25;
/** (compat: sets_bedroom + lightfx kits) the alarm clock = THE WALL CLOCK's time */
export const alarmAt = (id: number, t: number) => { const C = clockAt(id, t); return { hours: C.hours, spin: C.spin, ring: 0, hammer: 0, shake: 0 }; };
export const NIGHTLIGHT_C: V3 = [LAMP_C[0], LAMP_C[1] + 0.08, LAMP_C[2]];
/** (compat: cast_dm_bean) asleep = BOTH eyes shut. The placeholder card cannot draw ONE open eye: agent c replaces it with oneEyeAt. */
export const sleepAt = (id: number, t: number) => {
  const O = oneEyeAt(id, t), asleep = id === 2 ? 0 : 1 - Math.max(O.other, id === 3 && t * FPS >= 474 && t * FPS < 648 ? 1 : 0);
  return { asleep, breath: asleep * cycSin(t * FPS, 1) };
};
/** (compat: cast_dm_bean shot 1) BEAN never sits up in shot 1 */
export const hookAt = (id: number, t: number) => {
  const O = oneEyeAt(id, t);
  return { sit: 0, bliss: 0, wake: 0, look: O.deadpan, smug: 0, shake: id === 1 ? O.toss : 0, deadpan: O.deadpan, snug: 0 };
};
/** (compat: cast_dm_bean shot 3) the jolt + the meme stare mapped onto the dreams wake names */
export const wakeAt = (t: number) => {
  const J = jumpAt(t), S = saluteAt(t * FPS), f = t * FPS;
  if (f < 472) return { asleep: 0, jolt: 0, sit: 0, stare: 0, eyeWide: 0, brow: 0, tilt: 0, crease: 0, hair: 0, realise: 0 };
  return { asleep: J.asleep, jolt: J.jolt, sit: J.sit, stare: S.stare, eyeWide: S.stare, brow: 0, tilt: 0.3 * S.nod, crease: 0, hair: J.hair, realise: 0 };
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
/** "Dreams"' things. BEAN: FULL PYJAMAS (pj / pjDk periwinkle, pjStar cream stars, cuffs pjCuff at both wrists + ankles); the same head (skin,
 *  messy brown hair, red nose); in bed the PILLOW (pillow / pillowDk) + THE QUILT (quilt / quiltDk patchwork with quiltB / quiltC squares,
 *  quiltEdge piping) drawn in his card; the PILLOW CREASE (crease). THE BEDROOM: night-blue + dawn-cream walls (bedWall / bedWallDk, a star
 *  wallpaper dot wallStar), a honey wood bed + headboard (bedWood / bedWoodDk), the mattress side (mattress), a sage nightstand (stand /
 *  standDk), THE ALARM CLOCK (alarm red body, alarmDk, alarmFace cream, alarmHand ink, the brass bells bell / bellDk), THE NIGHT-LIGHT
 *  (nightLight / nightLightGlow), the window frame (winFrame), curtains (curtainBd / curtainBdDk), a round rug (rugBd), THE MOON (moon /
 *  moonGlow), the night sky (nightSky / nightSkyLow), far roofs (roof). THE DREAM BUBBLES (bubble cream-white, bubbleRim lilac, bubbleShine)
 *  + the dreams (pancake / pancakeDk / butter / syrup, dragon / dragonDk / dragonBelly, cake / cakeB / frosting / cherry, cloudPink, duck /
 *  duckBeak, balloon / balloonDk / basket). THE COUNTER (countBg / countInk / countRim). THE DREAM WIPE (wipeA / wipeB / wipeGlow). THE DREAM
 *  CINEMA: plum walls (cnWall / cnWallDk), velvet curtains (velvet / velvetDk), gold trim (gold / goldDk), a warm carpet (carpet / carpetDk),
 *  sconces (sconce / sconceGlow), seats (seat / seatDk), THE SCREEN (screenBlank / screenFrame), THE PROJECTOR (proj / projDk, projBrass,
 *  reel / reelHub, projLamp warm), THE CONSOLE (console / consoleDk / consoleTop), THE SAVE ROCKER (rockOn green / rockOnLit, rockOff red /
 *  rockOffLit, rockText cream, saveLabel cream plate + saveInk), THE REC LAMP (recOff dark plum-red glass, recOn hot red, recText cream,
 *  recBox), THE SAVED DREAMS BOX (box / boxDk wood, boxLabel brass plate, boxInk, cobweb, dust / dustDk), THE POLAROID (polaroid frame).
 *  THE CREW: operator lavender (crew / crewDk) + night-cap (nightcap / nightcapDk, pompom), projectionist mint (crew1 / crew1Dk) + cap (cap /
 *  capDk), headsets (headset / headsetPad). The FOLLOW sign = the pink pill. */
export const DM_PAL = {
  ...KIT_PAL,
  // (glyph / kit compat: the "Bones" / "Past" names the shared glyphs read)
  greyTuft: "#c8c8d0", partyHat: "#ff4a8a", partyHatB: "#ffd23a", pompom: "#ffffff", badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a",
  crossRed: "#e8242a", vest: "#c8ff3a", mug: "#ffffff", mugDk: "#c8c8d0", coffee: "#7a4a2a",
  // BEAN in bed
  pj: "#8aa4ec", pjDk: "#5a74c4", pjStar: "#fff4c8", pjCuff: "#fff4e4", pillow: "#fffaf2", pillowDk: "#d8d0e4", crease: "#e06a6a",
  quilt: "#ffcf5a", quiltDk: "#d89a2a", quiltB: "#ff8a8a", quiltC: "#5ac8b8", quiltEdge: "#fff4e4",
  // THE BEDROOM
  bedWall: "#a8b4e8", bedWallDk: "#7a84c0", wallStar: "#fff4c8", bedFloor: "#c8945a", bedFloorDk: "#94643a", bedWood: "#d8a060", bedWoodDk: "#a06a30", mattress: "#f4ecf8",
  stand: "#8ac0a0", standDk: "#5a9070", alarm: "#e8403a", alarmDk: "#a8202a", alarmFace: "#fff8ec", alarmHand: "#241726", bell: "#e8b84a", bellDk: "#a8782a",
  nightLight: "#ffd88a", nightLightGlow: "#ffe8b0", winFrame: "#fff4e4", curtainBd: "#f2a0b8", curtainBdDk: "#c07090", rugBd: "#7ac0d8",
  moon: "#fff6d8", moonGlow: "#e8f0ff", nightSky: "#2a3a7a", nightSkyLow: "#4a5aa8", roof: "#4a3a6a",
  // THE DREAM BUBBLES + the dreams
  bubble: "#fffaff", bubbleRim: "#b8a0e8", bubbleShine: "#ffffff", pancake: "#f0b860", pancakeDk: "#c8843a", butter: "#fff08a", syrup: "#b8642a",
  dragon: "#6ad08a", dragonDk: "#3a9a5a", dragonBelly: "#fff0b8", cake: "#ffd8e8", cakeB: "#ffb0c8", frosting: "#ffffff", cherry: "#e8303a",
  cloudPink: "#ffe0f0", duck: "#ffd83a", duckBeak: "#ff8a2a", balloon: "#ff5a6a", balloonDk: "#c8303a", basket: "#c8945a",
  // THE COUNTER + THE DREAM WIPE
  countBg: "#fff4dc", countInk: "#2a1c3a", countRim: "#ffd23a", wipeA: "#e8dcff", wipeB: "#fff4fa", wipeGlow: "#fffbe8",
  // THE DREAM CINEMA
  cnWall: "#8a4a7a", cnWallDk: "#5a2a52", carpet: "#b8304a", carpetDk: "#801c34", sconceGlow: "#ffe0a0",
  screenBlank: "#fff4e0", proj: "#3aa8a0", projDk: "#24786e", projBrass: "#e8b84a", projLamp: "#fff0c0",
  console: "#3a4a8a", consoleDk: "#24305e", consoleTop: "#5a6aaa",
  rockOn: "#2aa85a", rockOnLit: "#7affa8", rockOff: "#c8303a", rockOffLit: "#ff6a6a", rockText: "#fff8ec", saveLabel: "#fff4dc", saveInk: "#241726",
  recOff: "#4a1a26", recOn: "#ff2a2a", recText: "#fff4e0", recBox: "#2e2e3e",
  box: "#c8945a", boxDk: "#8a5a2a", boxLabel: "#e8c060", boxInk: "#241726", cobweb: "#f4f4ff", dust: "#c8c0d0", dustDk: "#8a8298", polaroid: "#fffdf6",
  // THE CREW
  crew: "#9a9af0", crewDk: "#6a68c0", crew1: "#7ad8c0", crew1Dk: "#3aa890", nightcap: "#4a6ad8", nightcapDk: "#2a44a8", headset: "#2e2e3e", headsetPad: "#ff8a5a",
  cap: "#ffd23a", capDk: "#d8a81a",
};
/** "Hotel"'s things (on top of the dreams kit palette DM_PAL, which the inherited BEAN card + bedroom kits read). BEAN: the same FULL
 *  PYJAMAS (pj / pjDk / pjStar / pjCuff) under a crisp HOTEL DUVET (duvet white / duvetDk, a teal bed RUNNER across the foot: runner /
 *  runnerDk) on a big hotel pillow (pillow). THE HOTEL ROOM: warm greige walls (htWall / htWallDk) with a teal accent wall behind the bed
 *  (htAccent / htAccentDk), a tall padded HEADBOARD (headboard / headboardDk), a patterned carpet (htCarpet / htCarpetDk), dark walnut
 *  furniture (walnut / walnutDk), the brass bedside lamp + cream shade (lampBrass / lampShade / lampGlow), THE ROOM KEY (keyBrass) + its fob
 *  (fob / fobInk), the wall clock (clockFace / clockRim / clockHand), the door (door / doorDk), the "DO NOT DISTURB" hanger (hanger /
 *  hangerInk / hangerMoon), the window (winFrame), the city outside (city / cityDk / cityLit / cityLitWarm), the dusk sky (duskSky /
 *  duskSkyLow / sunset) + the night sky (nightSky / nightSkyLow / moon). THE BRAIN HOUSE: the thatch roof = BEAN's hair (thatch / thatchDk),
 *  cream plaster walls (bhWall / bhWallDk), warm wooden floor + base (bhWood / bhWoodDk), the cut-away trim (bhTrim), the knoll (knoll /
 *  knollDk), far hills (hill), stars (star); THE GABLE PLATES (plateBg / plateInk / plateRim from the kit, the "LEFT" glow plateGlow); THE DESK (desk /
 *  deskDk), THE WAKE UP BUTTON (wake / wakeLit / wakeDk / wakeBase, its plate wakePlate / wakeInk), THE SOUND-METER (meterFace / meterGreen /
 *  meterYellow / meterRed / needle / meterRim), THE DESK LAMP (dlamp / dlampShade / dlampGlow), the mug + cocoa (mug / cocoa), Lefty's +
 *  Righty's little beds (bedBlue / bedPink), Righty's night-light (nightLight). THE BLOBS: LEFTY periwinkle (lefty / leftyDk) + navy SECURITY
 *  CAP (guardCap / guardCapDk, a gold star badge capStar) + HEADLAMP (headlamp / headlampLens / headlampGlow, band headlampBand); RIGHTY
 *  peach (righty / rightyDk) + a striped night-cap (rcap / rcapB, pompom). THE HEAD WIPE (wipeA night-blue / wipeB / wipeStar / wipeRim: HT_PAL overrides the dreams lilac),
 *  THE FASTER STAMP (fast / fastDk / fastInk, speed lines speed), THE GUARD INSERT (insertRim / insertBg). */
export const HT_PAL = {
  ...DM_PAL,
  duvet: "#fbf8f2", duvetDk: "#d8d2e0", runner: "#2a8a8a", runnerDk: "#1a6064",
  htWall: "#e8dcc8", htWallDk: "#b8a890", htAccent: "#3a8a8e", htAccentDk: "#24646a", headboard: "#d8c4a8", headboardDk: "#a8906e",
  htCarpet: "#7a5a7a", htCarpetDk: "#4e3a52", walnut: "#7a4a2e", walnutDk: "#4e2c18",
  lampBrass: "#d8a83a", lampShade: "#fff0d0", lampGlow: "#ffd890", keyBrass: "#e8b84a", fob: "#c8303a", fobInk: "#fff4dc",
  clockFace: "#fff8ec", clockRim: "#3a3a4a", clockHand: "#241726", door: "#a8744a", doorDk: "#6e4a2a",
  hanger: "#fff4dc", hangerInk: "#2a1c3a", hangerMoon: "#ffd23a",
  city: "#3a3a6a", cityDk: "#24244a", cityLit: "#ffe08a", cityLitWarm: "#ffb85a",
  duskSky: "#ff9a6a", duskSkyLow: "#ffc890", sunset: "#ffb050",
  thatch: "#7a4a2a", thatchDk: "#4e2c18", bhWall: "#fff0dc", bhWallDk: "#d8c0a0", bhWood: "#c8945a", bhWoodDk: "#8a5a2a", bhTrim: "#fff8ec",
  knoll: "#4a8a5a", knollDk: "#2a5a3a", hill: "#3a4a7a", star: "#fff4c8",
  plateGlow: "#ffe08a",
  desk: "#8a5a3a", deskDk: "#5a3a22", wake: "#d8242a", wakeLit: "#ff5a4a", wakeDk: "#8a1018", wakeBase: "#3a3a4a", wakePlate: "#fff4dc", wakeInk: "#2a1c3a",
  meterFace: "#fff8ec", meterGreen: "#4ac86a", meterYellow: "#ffd23a", meterRed: "#e8303a", needle: "#241726", meterRim: "#3a3a4a",
  dlamp: "#3a8a8e", dlampShade: "#ffe8a8", dlampGlow: "#ffd890", cocoa: "#7a4a2a",
  bedBlue: "#8ab0e8", bedPink: "#ffb8c8",
  lefty: "#9aa8f0", leftyDk: "#6a74c4", guardCap: "#2a3466", guardCapDk: "#1a2048", capStar: "#ffd23a",
  headlamp: "#3a3a4a", headlampLens: "#fff8d0", headlampGlow: "#fff0b0", headlampBand: "#2a2a3a",
  righty: "#ffc0a0", rightyDk: "#e08a6a", rcap: "#ff8aa8", rcapB: "#fff4ec",
  wipeA: "#2a3a7a", wipeB: "#3a4a9a", wipeStar: "#fff4c8", wipeRim: "#ffe8a8",
  fast: "#ffd23a", fastDk: "#e0a01a", fastInk: "#2a1c3a", speed: "#ffffff", insertRim: "#ffe8a8", insertBg: "#2a3466",
};
/** (kit compat: copied modules that still read PS_PAL / BN_PAL / UD_PAL / SM_PAL / RE_PAL / BL_PAL / CH_PAL / ST_PAL get HT_PAL) */
export const PS_PAL = HT_PAL;
export const BN_PAL = HT_PAL;
export const UD_PAL = HT_PAL;
export const SM_PAL = HT_PAL;
export const RE_PAL = HT_PAL;
export const BL_PAL = HT_PAL;
export const CH_PAL = HT_PAL;
export const ST_PAL = HT_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word (THE PUSH 222-244 into his head is a travel that ends under THE
// HEAD WIPE; the push 500-520 lands before "Your" 525).
// Key-word frames: Your 0 first 8 night 17 in 23 a 26 new 29 place 34 | HALF 56 your 64 BRAIN 69 doesn't 77 fully 86 sleep 94 [TIME-LAPSE
// 98-122] SERIOUSLY 126 | (glide 136-156) That's 157 why 164 HOTEL 169 SLEEP 179 FEELS 186 SO 193 BAD 197 [THE BREATH 209-252; THE PUSH 222-244
// + THE HEAD WIPE 234-251, HARD CUT 244] | NOW 252 (THE LAMP CLICK) the 258 weird 262 part 269 | In 299 studies 305 it's 320 the 326 LEFT 330
// HALF 337 | (glide 346-366) It 367 stays 373 on 382 NIGHT 387 WATCH 395 | and 424 if 429 it 433 hears 436 a 444 WEIRD 447 SOUND 455 [THE SLAM
// 463] | it 472 (HARD CUT, THE HOTEL ROOM at night) WAKES 477 you 483 UP 487 FASTER 491 | (push 500-520) Your 525 brain 531 hired 540 a 549
// SECURITY 551 GUARD 564 [THE MEME 525-585] | FOLLOW 586 for 596 more 601 weird 608 body 617 FACTS 626 | THE LOOP glide 646-666 -> C1hook ->
// frame 0.
// ---- shots 1 + 3: THE HOTEL ROOM (the watermark corner: plain wall / ceiling; no window, no sun, no moon, no clock, no label there) ----
// C1hook (0-136, 666-676): frame 0 + THE LOOP's landing: BEAN in bed (his face whole, ONE eye open, both hands on the quilt), the window's
// setting SUN over the city, the "DO NOT DISTURB" hanger on the door (screen-right), the "1st NIGHT" fob on the nightstand (screen-left);
// face + sun + hanger below HOOK_CLEAR_Y; THE TIME-LAPSE 98-122 plays on it (the window in frame: the cause). (cam pass: the portrait frame
// is narrow: check BEAN's head (left) AND the hanger (right) both whole)
const C1hook = (f: number) => K(f, Rm(-1.2, 1.45, 3.2), Rm(-0.1, 1.1, -1.0), 56);
// C1clock (156-222): BEAN in bed, chest-up, closer, THE WALL CLOCK above the headboard in frame (3:00 -> 3:01 ON 182), the droopy face
const C1clock = (f: number, d = 0) => K(f, Rm(-1.0, 1.4, 2.35 - 0.0003 * d), Rm(-1.15, 1.25, -0.6), 58);
// C1in (244): THE PUSH's end (under the wipe): close on his head (the open eye side)
const C1in = (f: number) => K(f, Rm(BEAN_HEAD_BED[0] + 0.05, BEAN_HEAD_BED[1] + 0.08, 0.15), Rm(BEAN_HEAD_BED[0], BEAN_HEAD_BED[1], BEAN_CARD_Z), 46);
// C3jolt (472-500): BEAN in bed at night (the moon in the window), the JOLT to sitting bolt upright + the speed lines + THE "FASTER" STAMP
// (FASTER_SCR) above him; room for the jolt's hair
const C3jolt = (f: number, d = 0) => K(f, Rm(-0.95, 1.4, 2.75 - 0.0003 * d), Rm(-1.08, 1.2, -0.5), 56);
// C3meme (520-646): BEAN sitting, chest-up, close: THE MEME (his face big, the turn + nod readable), THE GUARD INSERT screen-right
// (INSERT_SCR), then the FOLLOW board screen-left of his head (whole, >= 6 %)
const C3meme = (f: number, d = 0) => K(f, Rm(-0.78, 1.52, 1.75 - 0.0003 * d), Rm(-0.74, 1.48, -0.5), 50);
// ---- shot 2: THE BRAIN HOUSE (looking toward -z at the cut-away front; the watermark corner = night sky / roof edge: no star, no plate) ----
// C2house (244-346): the WHOLE house: both rooms, both gable plates ("LEFT" >= 6 %), Lefty at his desk (the lamp clicking ON 252: cause +
// effect + the dark right room in ONE frame), Righty asleep. (cam pass: the 4 m house in a portrait frame: consider a slight 3/4 angle so
// "LEFT" reads big)
const C2house = (f: number, d = 0) => K(f, Bh(0.0, 2.0, 8.75 - 0.0003 * d), Bh(0.0, 2.25, -0.3), 50);
// C2left (322-346, cam pass): "it's the LEFT half": the LEFT half of the house only (the LEFT plate big, >= 6 %; the RIGHT plate fully OUT
// of frame), Lefty at his desk below it
const C2left = (f: number, d = 0) => K(f, Bh(-1.03, 2.3, 4.72 - 0.0003 * d), Bh(-1.03, 2.4, -0.3), 50);
// C2desk (366-472): THE LEFT ROOM close: Lefty (face whole) at THE DESK: THE SOUND-METER, THE WAKE UP BUTTON + its "WAKE UP" plate (>= 6 %),
// the desk lamp, the round window (the sound icons drift in), the mug
const C2desk = (f: number, d = 0) => K(f, Bh(-0.75, 1.4, 2.5 - 0.0003 * d), Bh(-1.0, 1.05, -0.3), 48);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(136), C1clock(156), C1clock(222, 66), C1in(244)],
  2: [C2house(244), C2house(300, 56), C2left(322), C2left(346, 24), C2desk(366), C2desk(472, 106)],
  3: [C3jolt(472), C3jolt(500, 28), C3meme(520), C3meme(646, 126), C1hook(666), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). Shot 1: THE PUSH into his head (rested
 *  start, moving end, under THE HEAD WIPE). */
export const RIDE: Record<number, Path[]> = {
  1: [{ k: [C1clock(222, 66), C1in(244)], rest: [true, false] }],
};
/** camera shakes: [frame, amplitude] (THE LAMP click 252, THE SLAM 463, THE JOLT 474). Never at the loop. */
const KICKS: [number, number][] = [[252, 0.0004], [463, 0.0005], [474, 0.0006]];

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
// (675 == 0); steps only on the cuts. Rooms are small: a touch more blur on the close shots keeps the walls soft.
const DOFK: [number, number][] = [[0, 0.035], [136, 0.035], [156, 0.04], [222, 0.04], [243, 0.045], [244, 0.03], [346, 0.03], [366, 0.04], [471, 0.04],
  [472, 0.04], [500, 0.04], [520, 0.045], [646, 0.045], [666, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
