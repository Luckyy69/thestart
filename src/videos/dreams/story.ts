// "Dreams" (YOU DREAM EVERY NIGHT: four, five, six dreams a night, even if you think you don't. THE TWIST: scientists think that while you
// dream, your brain switches off its SAVE BUTTON: the dream plays and nothing gets saved, unless you wake up in the middle of it): Bean
// Stories short, timed to ~/dreams-short/voice/words.json (57 words, the last word "facts." ends 21.42 s = frame 643; voice.wav 21.61 s; the
// pause is already in the voice before "Now the weird part" ("night." ends 209 -> "Now" 252)). TOTAL 679 frames (22.633 s) = the voice + a
// ~1.2 s loop tail (the FOLLOW sign POOFS, BEAN flops back onto his pillow fast asleep, the window TIME-LAPSES from dawn back to moonlight,
// the camera glides back to the hook framing and the PANCAKE DREAM BUBBLE puffs back above him = frame 0). The mix is exactly MIX_SAMPLES =
// 1086400 samples at 48 kHz.
// THE FACT (SCRIPT.md): healthy adults have ~4-6 REM periods a night and people woken from REM report dreams ~80 % of the time, including
// self-described "non-dreamers" (Dement & Kleitman 1957; Nielsen TA, Behav Brain Sci 2000; Hobson JA, Nat Rev Neurosci 2009). During REM
// noradrenaline is near-absent and memory encoding is impaired, so dreams usually are not stored unless you wake during / soon after them
// (Hobson 2009; Nielsen 2000; Vallat et al., Front Hum Neurosci 2017). Framed as "scientists think".
// ON SCREEN "your brain" is THE DREAM CINEMA: a cosy cartoon picture house / recording booth (velvet curtains, a big screen, a chunky film
// PROJECTOR on a low cart, a recording CONSOLE at crew chest height with a big "SAVE" ROCKER SWITCH (a lever-free rocker: ON / OFF halves)
// and a "REC" LAMP, an empty "SAVED DREAMS" BOX), NEVER an anatomical brain; its crew are round WIDE blob workers (headsets; THE OPERATOR
// wears a night-cap, THE PROJECTIONIST a little cap). The projector's light is a SOFT GLOW (no hard shafts).
//
// ===================== THE CHANNEL UPDATE (user-approved standard; after "Past") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Dreams.tsx exactly like past): "YOU DREAM / EVERY / NIGHT" ("NIGHT" yellow).
//   "YOU DREAM" is 9 characters (the widest line): HookText fits the three lines at HOOK_SIZE. White with the thick dark outline, FULLY
//   VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM),
//   eases out by HOOK_OUT 75 (fade 62-75), the key word punches ON "night" (HOOK_PULSE 37). Frame 0 leaves room for it: BEAN's face, the
//   PANCAKE DREAM BUBBLE (it shows a little BEAN face too) and the window's moon sit BELOW HOOK_CLEAR_Y in C1hook (never a letter over a face
//   or the moon). Captions OFF 0-50 (CAP_OFF: the hook text says it), on from "Even" 57 at the bottom.
// 2 SHORT: 22.6 s, 3 shots, 2 hard cuts (245 under THE DREAM WIPE, 526), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You dream every single night. Even if you think you don't. Seriously. Four, five, six dreams a night."),
//   ONE twist ("Now the weird part. Scientists think while you dream, your brain switches off its save button. So the dream plays... and
//   nothing gets saved."), the peak ("Unless you wake up in the middle of it."), follow.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("night" 37, "don't" 81, "Seriously" 112, "Four, five, six" 141 /
//   160 / 178 (THE COUNTER), "Now" 252, "save button" 377-384, "dream plays" 421-430, "nothing gets saved" 474-490, "wake up" 539-546,
//   "Follow" 590): glides >= 18 frames, eased, never a whip, never through a wall / prop / character. Cuts: 245 (THE DREAM WIPE: the camera
//   pushes into the PANCAKE bubble 228-245, a puffy cloud-edged DREAM IRIS swells from the bubble 234-242, full cover 242-248, HARD CUT under
//   it at 245, the iris opens 248-252 onto THE DREAM CINEMA), 526 ("Unless": back in THE BEDROOM at dawn). THE LOOP: 678 flows into 0 (the
//   meme camera glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE BEDROOM "night" (cool MOONLIGHT through the window: THE MOON DISC in the window, blue
//   shade, a warm glow from a little night-light, soft dust motes) -> THE TIME-LAPSE (48-60: the window sky races to DAWN: the moon drops out of
//   the window, THE SUN DISC rises IN the window, the bedside clock's hands spin) -> "dawn" (a LOW warm sun through the window: long golden
//   shadows across the quilt + the floor, blue shade, warm haze + motes) -> the time-lapse back to "night" 124-138 (BEAN flops back asleep) ->
//   THE DREAM CINEMA "house" (245: the house lights up: warm wall sconces, the screen blank cream, the projector dark) -> **THE TURN "Now the
//   weird part" (252, C2now STILL): THE PROJECTOR CLICKS ON (projectorAt: the projectionist's palm presses its big round ON button, its lamp
//   glows, the reels start turning, the screen lights up with the dream) + THE HOUSE LIGHTS DIM -> "show" by 262 (cause + effect in ONE
//   frame); THE "REC" LAMP on the console stays visibly OFF (dark glass)** -> THE BEDROOM "dawn" (526-648: the alarm-clock morning) -> the
//   time-lapse back to "night" 648-664 = frame 0 (THE LOOP).
// 4 FACES one feeling per line (BEAN: blissful sleep smile under the pancake dream // the dream POPS as he wakes, smug "nope, I never dream"
//   (head shake ON "don't" 81) // DEADPAN "Seriously." into the lens // back asleep: the dream bubbles pop up one by one, FOUR / FIVE / SIX
//   // THE CINEMA: the projector clunks on, the sleepy crew operator (night-cap) at the console flips the SAVE rocker to OFF, the REC lamp dies / the
//   dream plays on the big screen / the SAVED DREAMS box is EMPTY (dust, a cobweb) // BEAN: the alarm rings, he jolts awake: THE MEME / proud
//   FOLLOW -> asleep again = frame 0).
//   THE MEME ONLY at the peak (541-589): "THE PILLOW-CREASE STARE" (wakeAt; insertAt): the alarm clock rings mid-dream ("wake up" 539): BEAN
//   JOLTS up to SITTING (540-546; both hands land ON TOP of the quilt at chest height), his hair slept FLAT on one side with ONE tuft
//   sticking up, a red PILLOW CREASE across his cheek, ONE EYE WIDE (round, glossy, a normal pupil) and the other a normal cartoon eye under a
//   puzzled low brow, a tiny crooked mouth: he STARES at the lens, frozen, slowly tilting his head (550-580) while the camera creeps in
//   (546-566); then the slow realisation "wait... I was riding a PANCAKE?" (realise 566-580: the wide eye sparkles, a delighted smile). The
//   proof, as a little PICTURE-IN-BUBBLE (ov_insert.tsx) beside his head: inside THE DREAM CINEMA the "REC" lamp FLASHES ON (572) and ONE
//   POLAROID of the pancake dream drops into the SAVED DREAMS box (576-584). NEW vs earlier shorts: NOT the bed-head reboot (alarm: hair
//   blasted up, spiral eye + pinprick, "WHERE AM I?"), NOT the buffering face / stare, NOT the slow clap, statue, secondhand cringe, mirror
//   wink, smug brow wiggle, dead-inside deflate, who-dis chin tuck, totally-normal sip, smug chew, stare-down, nope, side-eye, proud
//   nightlight, proud parent tear, eyebrow wiggle, green puffer. No spiral eyes, no pinprick pupil, no wink, no jaw drop.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; FULL PYJAMAS: a LONG-SLEEVED pyjama top (cuffs at
// both wrists) + pyjama trousers in soft periwinkle with little cream stars; IN BED THE QUILT COVERS HIM TO THE CHEST and BOTH HANDS ARE
// ALWAYS ON TOP OF IT); THE OPERATOR "c0" (a round WIDE lavender blob worker, big cute eyes, a chunky headset (a round ear cup + a tiny
// round mic bud on a SHORT stub) and a floppy blue NIGHT-CAP with a white pompom); THE PROJECTIONIST "c1" (the same blob kit in mint, a
// headset + a little yellow cap). No logos, brands, real people, real portraits or platform UI. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright middle finger; blends included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Points (none
// planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder height. Every hand is OPEN (prefer open palms),
// a FIST, a GRIP (the FOLLOW pole at CHEST height), a PRESENT / TA-DA (short bent sleeved arms, OPEN palm mittens with NO thumb bump, at
// shoulder height, splayed outward), a PRESS (a flat open palm coming DOWN onto the projector's round ON button / the SAVE rocker at the
// worker's chest height), a LIFT (both open palms under the box lid's front edge at chest height) or a REST (BEAN: ON TOP of the quilt at
// chest height). Arms SHORT and BENT, with SLEEVES (clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm; no long tan arm curves;
// never long upright arm tubes with knob tips). Hands NEVER pass in front of anyone's lower belly, hips or crotch; transitions travel at
// CHEST HEIGHT or above. NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height (no canes, levers, handles, telescopes,
// joysticks: THE SAVE SWITCH is a lever-free ROCKER pressed with a flat palm; the projector's control is a round dome button). BED RULES: in
// bed BEAN wears his full pyjamas, the quilt covers him to the chest, BOTH hands ALWAYS ON TOP of the quilt (on it at chest height, or up by
// the pillow / face); NEVER a hand under or moving under the quilt; scratching only head / neck / shoulder; sitting up the quilt stays at
// his waist with his hands on top at chest height or raised. No character directly behind another's hips. No tube / worm / hose / pipe /
// cable / ribbon fx anywhere (no film strip ribbons: the reels turn ON the projector; the dream bubbles' trails are separate round puffs).
// No tongue anywhere (open mouths are dark plum with NO pink lower fill). No nose-picking. No smoking (no pipe!), no alcohol. Eyes stay CUTE
// CARTOON EYES (never bloodshot, veiny, realistic or anatomical; THE MEME's wide eye is round + glossy). Arms never cross faces. Faces are
// never cropped. Signs have poles: the FOLLOW board + pole appear TOGETHER as ONE piece (never a bare pole in a fist). Labels >= 6 % of the
// frame height and READABLE ON their key word (the counter "4" 141 / "5" 160 / "6" 178, "SAVE" + "ON" / "OFF" 377-396, "REC" (C2panel),
// "SAVED DREAMS" 474-504, FOLLOW 596+): SETTLED (no scaling, no motion blur) on the key-word frame. No partial words on holds. Slates /
// labels appear only after the camera LANDS, never over a face. No tall pink capsule silhouettes (the FOLLOW pill is a horizontal board; the
// crew are round + wide). Dream content is wholesome + funny (a giant flying pancake, a friendly dragon, a cake castle, a cloud trampoline, a
// rubber-duck boat, a balloon ride): nothing scary, no monsters, no falling.
// Watermark + captions + the hook text on (Dreams.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft
// lines (the moonlight + the dawn sun come through the window as SOFT feathered pools; the projector's beam is a soft glow). No floating box
// sets (THE BEDROOM + THE DREAM CINEMA are CLOSED rooms with ceilings; the window shows a sky with far roofs). Every set has a VISIBLE light
// source (THE MOON DISC + THE SUN DISC in the window, the night-light; the sconces + the projector lamp + the screen in the cinema). No
// full-black frames (the night is a readable moonlit blue; THE DREAM WIPE is soft lilac-cream, never black).
// World units metres. PLACES (separate world offsets):
//   BEDROOM (0,0,0)     THE BEDROOM (shots 1 + 3 = THE LOOP): a small cosy closed bedroom; THE BED along x against the back wall (-z), its
//                       HEAD at -x (screen-left); BEAN lies in it on his back (one card, rolled: the pillow + the quilt drawn IN his card);
//                       THE WINDOW in the back wall above the bed's foot half (the moon / the dawn sun IN it); THE NIGHTSTAND left of the
//                       headboard with THE ALARM CLOCK; THE DREAM BUBBLES above him.
//   CINEMA (1000,0,0)   THE DREAM CINEMA (shot 2): a cosy closed picture house: THE SCREEN on the back wall (-z) between velvet curtains;
//                       THE CONSOLE (chest height) on the floor in front of the screen with THE SAVE ROCKER + THE REC LAMP; THE OPERATOR
//                       behind it; THE SAVED DREAMS BOX on its little stand screen-left; THE PROJECTOR on its low cart in the right
//                       foreground (lens toward the screen) with THE PROJECTIONIST beside it; a few cosy seats; wall sconces.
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

export const BEDROOM: V3 = [0, 0, 0];
export const CINEMA: V3 = [1000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = BEDROOM;
export const ROOM: V3 = BEDROOM;
export const PARK: V3 = BEDROOM;
export const STOP: V3 = BEDROOM;
export const PLAZA: V3 = BEDROOM;
export const ROOF: V3 = BEDROOM;
export const PROM: V3 = BEDROOM;

/** THE HOOK TEXT (lead overlay, Dreams.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT (fade 62-75); its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3
 *  lines at HOOK_SIZE @1080). BEAN's face, the pancake bubble + the moon sit below HOOK_CLEAR_Y while it shows (C1hook). The key word
 *  punches on "night" (HOOK_PULSE). */
export const HOOK_LINES = ["YOU DREAM", "EVERY", "*NIGHT*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 132, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [37];
/** THE BREATH (frames, [a, b)): the gap after "...dreams a night." (ends 209) before "Now the weird part" (252): the six bubbles bob, BEAN
 *  sleeps, the push into the pancake bubble 228-245 + THE DREAM WIPE; the cinema's iris opens 248-252. CAP_OFF = captions hidden 0-50 (the
 *  hook text is up and says it; "Even" 57 is the first caption, at the bottom). */
export const PAUSE: [number, number] = [209, 252];
export const CAP_OFF: [number, number] = [0, 50];
/** THE LOOP grid: 679 frames = 7 x 97 EXACTLY. LOOP_N = 7 whole idle cycles per loop (CYC_P = 97 frames = 3.233 s: breathing, the bubbles'
 *  bob, the night-light's glow, motes). Every periodic idle in a looping shot (1, 3) is written as cyc(f, k) (k whole) or is still at 0 and
 *  679. The AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 24.25 frames = 74.23 BPM, 28 beats per loop = exactly 38800 samples per beat;
 *  frame 0 = a downbeat). */
export const LOOP_N = 7;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE BEDROOM ("night" -> time-lapse 48-60 -> "dawn" -> time-lapse 124-138 -> "night"; C1hook STILL 0-62 -> glide 62-80 ->
  //      C1sit STILL 80-118 -> glide 118-138 -> C1count STILL 138-228 -> THE PUSH 228-245 (RIDE) into the pancake bubble under THE DREAM WIPE
  //      234-252; HARD CUT 245 under it) ----
  you: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: the cosy MOONLIT bedroom: BEAN BIG, fast ASLEEP in bed on his back (full
                  //   pyjamas, the quilt to his chest, BOTH hands resting ON TOP of the quilt), a blissful sleep smile; above him a BIG
                  //   colourful DREAM BUBBLE (cloud-edged, joined to his head by 3 little round puffs) showing him RIDING A GIANT FLYING PANCAKE
                  //   (bubbleAt.hero: syrup drip, a butter pat, little clouds whooshing by), THE MOON DISC in the window, the night-light's warm
                  //   glow. Face, bubble + moon below HOOK_CLEAR_Y. Motion from frame 1 (breathing, the bubble's bob, the pancake's flight loop,
                  //   motes)
  dream: 7,
  every: 16,
  single: 27,
  night: 37,      // the hook's "NIGHT" punches ON 37 (HOOK_PULSE); BEAN's sleep smile widens (hookAt.bliss 32-40)
  // THE TIME-LAPSE 48-60 (still C1hook): the window races to DAWN (LOOK_RAMPS night -> dawn: the moon drops out of the window, the SUN DISC
  //   rises in it, the clock's hands spin: alarmAt.hours 3 -> 7), BEAN's eyes pop open 52-55 and the pancake bubble POPS (bubbleAt.hero.pop
  //   52-58: forgotten!), he sits up 54-64 (hookAt.sit; hands ride ON TOP of the quilt at chest height)
  even: 57,       // "EVEN IF YOU THINK YOU DON'T.": sitting up in the golden dawn light, SMUG + certain (hookAt.smug 64-100: chin up, a cocky
  think: 71,      //   little smile, brows high) looking at the lens; ON "don't" 81 a firm "NOPE, I never dream" HEAD SHAKE (hookAt.shake 79-93),
  dont: 81,       //   hands on the quilt (or a tiny palms-down "no" sweep at chest height, open palms)
  seriously: 112, // "SERIOUSLY.": a DEADPAN look straight into the lens (hookAt.deadpan 104-124: flat mouth, level eyes, one slow blink 116)
  // glide 118-138 (back + up to C1count) while he FLOPS back onto his pillow (sit 118-130) and the window time-lapses back to "night"
  //   (124-138: the sun sinks, the moon rises, the clock spins 7 -> 3), fast asleep again by 132 (asleep), the sleep smile
  four: 141,      // "FOUR, FIVE, SIX DREAMS A NIGHT.": DREAM BUBBLES pop up above the sleeping BEAN one after another, each a different
  five: 160,      //   wholesome dream (COUNT_DREAMS: pancake, dragon, castle, cloud, duck, balloon), arranged in an arc (BUBBLES6): FOUR pop in a
  six: 178,       //   quick cascade 130-140 and THE COUNTER (ov_count.tsx: a big chunky number badge) reads "4" SETTLED ON 141; bubble 5 pops
  dreams: 188,    //   153-158, "5" ON 160; bubble 6 pops 171-176, "6" ON 178 (dreamCountAt); all six bob gently through "dreams a night" + THE
  night2: 200,    //   BREATH; the counter glows on "night" 200 and fades 222-230
  // THE PUSH 228-245 (RIDE: the camera flies into bubble 0, the PANCAKE) + THE DREAM WIPE (ov_wipe.tsx, wipeAt): from the bubble's spot
  //   (WIPE_SCR) a soft cloud-edged DREAM IRIS (lilac-cream puffs, sparkles, never black) swells over the whole frame 234-242, full cover
  //   242-248, HARD CUT 245 under it, the iris opens 248-252 onto THE DREAM CINEMA
  // ---- shot 2 THE DREAM CINEMA (HARD CUT 245 under the wipe; C2now STILL 245-298 -> glide 298-318 -> C2panel STILL 318-398 -> glide 398-416
  //      -> C2screen STILL 416-452 -> glide 452-470 -> C2box STILL 470-526; "house" -> "show" 252-262) ----
  cut1: 245,
  now: 252,       // "NOW the weird part.": THE PROJECTIONIST's flat palm presses the PROJECTOR's big round ON button (crewAt.press1 247-252)
  weird: 262,     //   -> THE PROJECTOR CLICKS ON ON 252 (projectorAt.on: 0.4 on 252, overshoot 254, settled 258; the reels start turning, its
  part: 269,      //   lamp glows) + THE HOUSE LIGHTS DIM 252-262 (houseAt; LOOK_RAMPS house -> show) + THE SCREEN lights up with the pancake
                  //   dream (screenAt); THE REC LAMP on the console visibly OFF (recAt 0, dark glass); the projectionist's happy little ta-da
                  //   (crewAt.cheer1 262-280)
  scientists: 294,// "SCIENTISTS THINK WHILE YOU DREAM, YOUR BRAIN SWITCHES OFF ITS SAVE BUTTON.": (glide 298-318 -> C2panel) THE OPERATOR (c0,
  dream2: 328,    //   night-cap) behind THE CONSOLE, sleepy (crewAt.sleepy0 318-366: a drowsy sway, the night-cap droops); THE REC LAMP blinks
  brain: 349,     //   a hopeful "ready" pulse (recAt 310-372) while THE SAVE ROCKER is still ON (green "ON" half lit); ON "save" 377 the
  switches: 357,  //   operator's flat palm PRESSES the rocker (crewAt.press0 367-387) -> it CLACKS to OFF (saveSwitchAt.v 1 -> 0 over 373-377:
  off: 368,       //   the red "OFF" half lit, SETTLED from 377) + THE REC LAMP DIES (recAt 377-382: a last flicker, dark) ON "button" 384 it
  save: 377,      //   reads "OFF"; the operator brushes its palms at chest height, job done (crewAt.dust0 388-400)
  button: 384,
  so: 412,        // "SO THE DREAM PLAYS...": (glide 398-416 -> C2screen) THE SCREEN big: the PANCAKE DREAM plays (screenAt.play: BEAN riding the
  dream3: 421,    //   giant pancake through the clouds, waving), the projector's soft glow on the curtains; ON "plays" 430 the pancake does a
  plays: 430,     //   happy loop-the-loop (screenAt.loop 428-446)
  and: 468,       // "AND NOTHING GETS SAVED.": (glide 452-470 -> C2box) THE SAVED DREAMS BOX: the operator LIFTS its lid with both open palms
  nothing: 474,   //   at chest height (savedBoxAt.lid 468-476) -> EMPTY: a soft DUST PUFF (fx, 476-486), a COBWEB in the corner, a DUST BUNNY
  gets: 483,      //   rolls out over the rim (savedBoxAt.bunny 482-498); ON "saved" 490 the operator's open-palm SHRUG at chest height
  saved: 490,     //   (crewAt.shrug0 488-508); "SAVED DREAMS" readable 470-526
  // ---- shot 3 THE BEDROOM at dawn (HARD CUT 526 "Unless"; C3bed STILL 526-546 -> THE STARE PUSH 546-566 -> C3meme STILL 566-644 -> glide
  //      644-668 -> C1hook STILL 668-679; "dawn" -> time-lapse 648-664 -> "night") ----
  unless: 526,    // "UNLESS YOU WAKE UP IN THE MIDDLE OF IT.": BEAN asleep at dawn, the PANCAKE bubble above him (bubbleAt.hero); THE ALARM
  wake: 539,      //   CLOCK on the nightstand RINGS 530-552 (alarmAt.ring: the bells rattle, the clock hops); ON "wake" 539-540 he JOLTS up to
  up: 546,        //   SITTING (wakeAt.jolt: spring 540; hands land ON TOP of the quilt at chest height) and the bubble POPS (540-546);
  middle: 554,    //   THE MEME "THE PILLOW-CREASE STARE" 541-589 (see the header): the stare + the creep-in push 546-566, the slow head tilt,
  it: 566,        //   THE PICTURE-IN-BUBBLE (insertAt 566-594: the REC lamp FLASHES ON 572, a POLAROID of the pancake dream drops into the
  meme: 541,      //   SAVED DREAMS box 576-584), the realisation smile 566-580
  follow: 590,    // "FOLLOW for more weird body FACTS.": the FOLLOW sign pops up in his RIGHT fist (590-596: the board + pole as ONE piece,
  facts: 629,     //   scaling about the grip; the fist at CHEST height above the quilt, the board screen-LEFT of his head (FOLLOW_C)); a proud
                  //   grin + a little nod (604-620)
  loop: 640,      // THE LOOP: the sign POOFS (640-648: it shrinks uniformly into puffs); he FLOPS back onto the pillow fast asleep (646-658),
                  //   the window time-lapses back to night (648-664), the camera glides back to C1hook (644-668), the PANCAKE bubble puffs back
                  //   above him (660-670) = frame 0 (THE LOOP)
  end: 679,
} as const;

export type Look = "night" | "dawn" | "house" | "show";
export type Place = "bedroom" | "cinema";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 245, look: "night", place: "bedroom", light: "golden" },  // THE BEDROOM: "You dream every single night. Even if you think you don't. Seriously. Four, five, six dreams a night." (0-209) + THE BREATH + the push + THE DREAM WIPE
  { id: 2, a: 245, b: 526, look: "house", place: "cinema", light: "golden" }, // THE DREAM CINEMA (HARD CUT under the wipe): "Now the weird part. ... and nothing gets saved." (252-504); house -> show 252-262
  { id: 3, a: 526, b: 679, look: "dawn", place: "bedroom", light: "golden" }, // THE BEDROOM at dawn (HARD CUT): "Unless you wake up in the middle of it. Follow for more weird body facts." (526-643) + THE MEME + THE LOOP
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 245 is hidden under THE DREAM WIPE overlay) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). THE TIME-LAPSES are
 *  bedroom ramps (the sky in the window races; the key light swings from the moon to the sun and back: it IS a time-lapse). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["night", "dawn", 48, 60, "bedroom"],    // THE TIME-LAPSE to morning (BEAN wakes 52)
  ["dawn", "night", 124, 138, "bedroom"],  // the time-lapse back to the next night (he flops back asleep)
  ["house", "show", 252, 262, "cinema"],   // THE TURN "Now the weird part": THE PROJECTOR clicks on, the house lights dim
  ["dawn", "night", 648, 664, "bedroom"],  // THE LOOP's time-lapse back to frame 0's moonlight
];
/** shots that share another shot's (frozen) sun: the dawn morning uses the hook's view (one world bearing; THE LOOP 3 == 1) */
export const SUN_FROM: Record<number, number> = { 3: 1 };
export const CUTS = [245, 526];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (3) share the bedroom + the hook camera; THE LOOP: endAt at 679 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 3;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every bedroom shot (1, 3) */
export const inBedroom = (id: number) => inPlace(id, "bedroom");
/** THE DREAM CINEMA (2) */
export const inCinema = (id: number) => inPlace(id, "cinema");
/** (kit compat) */
export const inPark = inBedroom;
export const inStudio = inCinema;
export const inProm = inBedroom;
export const inStop = inBedroom;
export const inPlaza = inBedroom;
export const inRoof = inBedroom;
export const inStreet = inBedroom;
/** which 3D layer Dreams.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** THE BEDROOM (local to BEDROOM; shots 1 + 3). A small, closed, cosy bedroom (floor GROUND_Y, x RM_X0..RM_X1, back wall RM_BACK_Z, front
 *  wall RM_FRONT_Z behind every camera, a flat ceiling RM_CEIL). THE BED runs along x against the back wall: the HEADBOARD at BED_X0 (-x =
 *  screen-left), the foot at BED_X1, from the back wall to its FRONT edge BED_Z1, the mattress top MATTRESS_Y. BEAN lies in it on his back:
 *  ONE window card (cast) in the vertical plane z = BEAN_CARD_Z, rolled +90 deg (head toward -x), its bed-space origin BEAN_BED_O (the
 *  mattress top under the head end); THE PILLOW + THE QUILT are drawn IN his card (sets / props / body draw NO 3D pillow or quilt in x
 *  BED_X0..BED_X1 in front of BEAN_CARD_Z: the 3D bed is the frame, the headboard, the mattress sides + the quilt's overhang BELOW the card's
 *  quilt line). His head centre at rest = BEAN_HEAD_BED (lying), BEAN_SIT_HEAD (sitting up: 54-118 + 540-646). The quilt's top edge (his
 *  chest line: his hands rest ON it) at QUILT_EDGE_X (card x, lying), its top surface ~QUILT_Y; sitting up the quilt stays at his waist
 *  (QUILT_SIT_Y). THE NIGHTSTAND (NIGHTSTAND_C its foot centre, NIGHTSTAND_W, top NIGHTSTAND_TOP) left of the headboard; THE ALARM CLOCK on it
 *  (ALARM_C the body centre, ALARM_H tall incl. its twin bells, ALARM_FACE_D, turned ALARM_YAW toward the lens; an ANALOGUE face: alarmAt
 *  hands) + THE NIGHT-LIGHT (NIGHTLIGHT_C: a little mushroom lamp, warm, always on). THE WINDOW (WINDOW_C, WINDOW_W x WINDOW_H) in the back
 *  wall above the bed's foot half: the moon / the sun IN it (BED_SUN_BEARING / EL at dawn; BED_MOON_BEARING / EL at night). THE DREAM
 *  BUBBLES (fx): THE HERO BUBBLE (the pancake: frame 0 + shot 3) centred BUBBLE_C, radius BUBBLE_R, its 3 little trail puffs from his head
 *  (bubbleTrailPt(k)); THE SIX COUNT BUBBLES (141-245) at BUBBLES6[i], radius BUBBLE6_R. The FOLLOW board (shot 3) screen-LEFT of his head
 *  (FOLLOW_C). */
export const RM_X0 = -2.6, RM_X1 = 2.6, RM_BACK_Z = -1.5, RM_FRONT_Z = 4.5, RM_CEIL = 2.7;
export const BED_X0 = -1.3, BED_X1 = 1.0, BED_Z0 = RM_BACK_Z + 0.02, BED_Z1 = -0.25, MATTRESS_Y = 0.5, HEADBOARD_H = 1.05;
export const BEAN_CARD_Z = -0.5;
export const BEAN_BED_O: V3 = [-1.15, MATTRESS_Y, BEAN_CARD_Z];
export const BEAN_HEAD_BED: V3 = [-0.85, 0.76, BEAN_CARD_Z], BEAN_SIT_HEAD: V3 = [-0.6, 1.3, BEAN_CARD_Z];
export const QUILT_EDGE_X = -0.62, QUILT_Y = 0.68, QUILT_SIT_Y = 0.78;
export const NIGHTSTAND_C: V3 = [-1.68, GROUND_Y, -1.05], NIGHTSTAND_W = 0.5, NIGHTSTAND_TOP = 0.58;
export const ALARM_C: V3 = [-1.62, 0.74, -1.0], ALARM_H = 0.36, ALARM_FACE_D = 0.24, ALARM_YAW = 0.35;
export const NIGHTLIGHT_C: V3 = [-1.82, 0.66, -1.15];
export const WINDOW_C: V3 = [0.5, 1.45, RM_BACK_Z], WINDOW_W = 1.0, WINDOW_H = 0.95;
export const BUBBLE_C: V3 = [-0.25, 1.22, -0.45], BUBBLE_R = 0.26;
/** THE SIX COUNT BUBBLES (local; i 0..5 = COUNT_DREAMS order; 0 = the pancake (THE PUSH flies into it), an arc above the sleeping BEAN) */
export const BUBBLES6: V3[] = [[-0.38, 1.62, -0.45], [-0.92, 1.42, -0.45], [0.12, 1.5, -0.45], [-0.7, 1.9, -0.45], [-0.18, 2.02, -0.45], [0.21, 1.9, -0.45]]; // (QA fix B6) bubble 6 inside C1count's right margin
export const BUBBLE6_R = 0.17;
export const FOLLOW_C: V3 = [-0.89, 1.87, -0.42], FOLLOW_W = 0.84, FOLLOW_H = 0.36; // (QA fix B1) a BIG board ABOVE-left of his head: caps >= 6 %
export const BED_SUN_BEARING = 262, BED_SUN_EL = 4;
export const BED_MOON_BEARING = 274, BED_MOON_EL = 11;
/** THE DREAM WIPE's start on screen (fraction of the frame: x from the left, y from the top) = where bubble 0 projects at 234 (cam pass) */
export const WIPE_SCR: [number, number] = [0.47, 0.46];
/** THE COUNTER badge (ov_count.tsx; fraction of the frame + its height as a fraction of the frame height): beside the bubbles, clear of the
 *  watermark corner + every face (cam pass) */
export const COUNT_SCR: [number, number, number] = [0.78, 0.17, 0.12];
/** THE PICTURE-IN-BUBBLE (ov_insert.tsx; fraction of the frame: centre x, y, radius as a fraction of the frame WIDTH): beside BEAN's head
 *  screen-RIGHT in C3meme, never over his face, clear of the FOLLOW board (screen-left) (cam pass) */
export const INSERT_SCR: [number, number, number] = [0.33, 0.3, 0.24];

/** THE DREAM CINEMA (local to CINEMA; shot 2): a cosy CLOSED picture house (floor GROUND_Y, x CN_X0..CN_X1, back wall CN_BACK_Z (THE SCREEN
 *  wall), front wall CN_FRONT_Z behind every camera, ceiling CN_CEIL). THE SCREEN (SCREEN_C, SCREEN_W x SCREEN_H) on the back wall between
 *  velvet curtains. THE CONSOLE (CONSOLE_C its floor centre, CONSOLE_W along x x CONSOLE_D, top CONSOLE_H = the crew's chest) faces the lens
 *  (+z) in front of the screen: THE SAVE ROCKER on its top at SAVE_C (SAVE_W x SAVE_H: a big chunky lever-free rocker, "ON" green half /
 *  "OFF" red half) with its "SAVE" label plate at SAVE_LABEL_C (SAVE_LABEL_W x SAVE_LABEL_H, on the console's raised back, facing +z); THE
 *  REC LAMP (REC_C, REC_W x REC_H: a chunky lamp box with "REC" on red glass) on the console's top right. THE OPERATOR "c0" stands BEHIND the
 *  console (CREW_L.c0: the console hides it below the chest), later beside THE SAVED DREAMS BOX (CREW_BOX_L: from 440, off camera). THE
 *  SAVED DREAMS BOX (BOX_C its floor centre, BOX_W x BOX_D, top BOX_H = the crew's chest; the lid hinged at the back; the label "SAVED /
 *  DREAMS" on its front at BOX_LABEL_C, BOX_LABEL_W x BOX_LABEL_H) on its little stand screen-left. THE PROJECTOR (PROJ_C the body centre on
 *  its low cart, PROJ_W x PROJ_H x PROJ_D, the lens PROJ_LENS toward the screen, the two reels on top, THE ON BUTTON (a big round dome) at
 *  PROJ_BTN on its side at the projectionist's chest height) in the right foreground; THE PROJECTIONIST "c1" beside it (CREW_L.c1). A few
 *  cosy seats (props) screen-left in front of the box, never between the lens and a face / a label. Keys: the sconces' warm house light
 *  (CN_KEY_BEARING / EL) -> the screen's soft glow (SHOW_KEY_BEARING / EL). */
export const CN_X0 = -3.4, CN_X1 = 3.4, CN_BACK_Z = -3.4, CN_FRONT_Z = 5.0, CN_CEIL = 3.6;
export const SCREEN_C: V3 = [0, 2.25, CN_BACK_Z + 0.08], SCREEN_W = 2.8, SCREEN_H = 1.6;
export const CONSOLE_C: V3 = [0.1, GROUND_Y, -1.3], CONSOLE_W = 1.25, CONSOLE_D = 0.55, CONSOLE_H = 0.62;
export const SAVE_C: V3 = [-0.18, 0.67, -1.1], SAVE_W = 0.3, SAVE_H = 0.2;
export const SAVE_LABEL_C: V3 = [-0.18, 0.86, -1.42], SAVE_LABEL_W = 0.42, SAVE_LABEL_H = 0.17;
export const REC_C: V3 = [0.42, 0.78, -1.25], REC_W = 0.34, REC_H = 0.2;
export const BOX_C: V3 = [-1.55, GROUND_Y, -0.9], BOX_W = 0.72, BOX_D = 0.46, BOX_H = 0.62;
export const BOX_LABEL_C: V3 = [-1.55, 0.44, -0.66], BOX_LABEL_W = 0.6, BOX_LABEL_H = 0.26;
export const PROJ_C: V3 = [1.35, 0.6, 1.7], PROJ_W = 0.42, PROJ_H = 0.42, PROJ_D = 0.6;
export const PROJ_LENS: V3 = [1.35, 0.6, 1.36], PROJ_BTN: V3 = [1.58, 0.62, 1.85];
export const CREW_H = 1.0, CREW_CHEST_Y = 0.6, CREW_SC = 0.72;
export type CrewWho = "c0" | "c1";
export const CREW_L: Record<CrewWho, V3> = { c0: [-0.25, GROUND_Y, -1.78], c1: [1.9, GROUND_Y, 1.35] }; // (QA fix A3) c1 stands BEHIND the ON dome's plane: the dome sits in front of its body
export const CREW_YAW: Record<CrewWho, number> = { c0: 0, c1: -0.9 };
export const CREW_BOX_L: V3 = [-0.98, GROUND_Y, -0.9];
export const CN_KEY_BEARING = 60, CN_KEY_EL = 40;
export const SHOW_KEY_BEARING = 270, SHOW_KEY_EL = 18;

// ---------------- soles / anchors (world) ----------------
const Bd = (x: number, y: number, z: number): V3 => at(BEDROOM, x, y, z);
const Cn = (x: number, y: number, z: number): V3 => at(CINEMA, x, y, z);
/** BEAN's bed-space origin (world): BEAN_BED_O in every bedroom shot (he never leaves the bed; the sit-ups are drawn in the same card) */
export const beanBedAt = (_id: number, _t: number): V3 => Bd(...BEAN_BED_O);
/** (kit compat) BEAN's "soles" = his bed-space origin */
export const beanSoles = beanBedAt;
/** BEAN's head centre (world) for a sit amount s (0 lying .. 1 sitting): the contract line cast follows (fx / lightfx guards) */
export const beanHeadAt = (s: number): V3 => { const u = clamp01(s); return Bd(BEAN_HEAD_BED[0] + (BEAN_SIT_HEAD[0] - BEAN_HEAD_BED[0]) * u, BEAN_HEAD_BED[1] + (BEAN_SIT_HEAD[1] - BEAN_HEAD_BED[1]) * u, BEAN_CARD_Z + 0.04); };
/** THE HERO BUBBLE's centre (world) + its k-th little trail puff (k 0..2, from his head up to the bubble) for a sit amount s */
export const bubblePt = (): V3 => Bd(...BUBBLE_C);
export const bubbleTrailPt = (k: number, s = 0): V3 => { const h = beanHeadAt(s), b = bubblePt(), u = 0.28 + 0.2 * k; return [h[0] + (b[0] - h[0]) * u, h[1] + 0.18 + (b[1] - h[1] - 0.18) * u, h[2] + (b[2] - h[2]) * u]; };
/** THE SIX COUNT BUBBLES (world) */
export const bubble6Pt = (i: number): V3 => Bd(...BUBBLES6[i]);
/** THE ALARM CLOCK, THE NIGHT-LIGHT, THE WINDOW (world centres) */
export const alarmPt = (): V3 => Bd(...ALARM_C);
export const nightLightPt = (): V3 => Bd(...NIGHTLIGHT_C);
export const windowPt = (): V3 => Bd(...WINDOW_C);
/** THE CREW's soles (world): c0 behind the console until 440, beside the box from 440 (off camera: C2screen); c1 beside the projector */
export const crewSoles = (t: number, who: CrewWho): V3 => {
  // (QA fix A2/A3) c1 presses the ON dome from behind it, then HOPS a step to its left (screen-right, 258-266) so its ta-da is clear of the
  // projector (both open mittens in frame)
  if (who !== "c0") { const c = CREW_L[who], s = smooth((t * FPS - 258) / 8); return Cn(c[0] + 0.35 * s, c[1], c[2]); }
  // (cam pass) the operator SCOOTS from the console to the box 446-466 (in view: C2screen + the glide), round the console's left end
  const u = smooth((t * FPS - 446) / 20), A = CREW_L.c0, B = CREW_BOX_L;
  return Cn(A[0] + (B[0] - A[0]) * u, A[1], A[2] + (B[2] - A[2]) * u);
};
/** THE CINEMA's contract points (world) */
export const screenPt = (): V3 => Cn(...SCREEN_C);
export const consolePt = (): V3 => Cn(CONSOLE_C[0], CONSOLE_H, CONSOLE_C[2]);
export const savePt = (): V3 => Cn(...SAVE_C);
export const recPt = (): V3 => Cn(...REC_C);
export const boxPt = (): V3 => Cn(BOX_C[0], BOX_H, BOX_C[2]);
export const projPt = (): V3 => Cn(...PROJ_C);
export const projLensPt = (): V3 => Cn(...PROJ_LENS);
export const projBtnPt = (): V3 => Cn(...PROJ_BTN);

// ---------------- story state (pure functions of t = global seconds (f / FPS), or (id, t)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 2, h = 1, o = 2) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS while AWAKE (peak frames; never ON a key word, never in THE STARE 544-588, never while asleep) */
export const BLINKS = [72, 98, 116, 598, 626];
/** BEAN's lids (cast: simple cartoon lids with a few lashes). l / r 0..1 closed; any = max. ASLEEP he has CLOSED happy lids (sleepAt), not
 *  a blink. */
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** THE CREW's blinks */
export const CREW_BLINKS = [276, 330, 352, 405, 444, 500, 518];
const blinkOf = (L: number[], t: number) => { const f = t * FPS; let b = 0; for (const p of L) b = Math.max(b, lidEnv(f, p)); return b; };
export const crewBlinkAt = (t: number) => blinkOf(CREW_BLINKS, t);
/** BEAN asleep or awake (all bedroom shots): asleep (0..1: 1 = closed happy sleep lids + a soft sleep smile + slow breathing; 0 = awake),
 *  breath (loop-safe -1..1, cyc: the quilt rises a hair, asleep only). Awake 52-128 (shot 1) and 540-652 (shot 3). */
export const sleepAt = (id: number, t: number) => {
  const f = t * FPS;
  const asleep = id === 1 ? 1 - k1(f, [[51, 0], [54, 1], [126, 1], [130, 0]]) : id === 3 ? 1 - k1(f, [[539, 0], [541, 1], [650, 1], [656, 0]]) : 0;
  return { asleep, breath: asleep * cycSin(f, 2) };
};
/** BEAN in shot 1 (values at 0 == endAt(3) at 679): sit (0 lying .. 1 sitting up: up 54-64, down 118-130), bliss (0..1 the sleep smile
 *  widening on "night" 32-40, back by 50), wake (envelope: his eyes POP open 52-55, a startled little hop), look (0..1 his eyes to the lens:
 *  64-70, away 118-124), smug (0..1 "nope, I never dream": a cocky little smile, chin up, brows high 64-100), shake (-1..1 THE NOPE head
 *  shake 79-93: two shakes, ON "don't" 81), deadpan (0..1 "Seriously." 104-124: flat mouth, level eyes; one slow blink 116 (BLINKS)), snug
 *  (0..1 he snuggles into the pillow 128-138). HANDS: ON TOP of the quilt at chest height the whole time (riding up with the quilt as he
 *  sits); "don't": an optional short palms-down "no" sweep at chest height (open palms). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { sit: 0, bliss: 0, wake: 0, look: 0, smug: 0, shake: 0, deadpan: 0, snug: 0 };
  return { sit: k1(f, [[54, 0], [64, 1], [118, 1], [130, 0]]), bliss: k1(f, [[32, 0], [38, 1], [44, 1], [50, 0]]), wake: wob(f, 52, 1, 4),
    look: k1(f, [[64, 0], [70, 1], [118, 1], [124, 0]]), smug: k1(f, [[64, 0], [70, 1], [98, 1], [104, 0]]),
    shake: f > 79 && f < 93 ? Math.sin(((f - 79) / 14) * Math.PI * 4) * Math.sin(((f - 79) / 14) * Math.PI) : 0,
    deadpan: k1(f, [[104, 0], [109, 1], [122, 1], [128, 0]]), snug: k1(f, [[128, 0], [138, 1]]) };
};
/** the six dreams (fx_dm_dream drawDream draws each: ONE design used by the bubbles (fx), the cinema screen (body) and the insert (ov)):
 *  pancake (BEAN riding a giant flying pancake: butter pat, a syrup drip, clouds whooshing by), dragon (BEAN riding a friendly round green
 *  dragon: smiling, little wings, no teeth, no fire), castle (a cake castle with frosting towers + a cherry flag), cloud (BEAN bouncing on a
 *  cloud trampoline), duck (BEAN sailing a giant rubber duck boat), balloon (BEAN in a hot-air balloon shaped like a strawberry). */
export type Dream = "pancake" | "dragon" | "castle" | "cloud" | "duck" | "balloon";
export const COUNT_DREAMS: Dream[] = ["pancake", "dragon", "castle", "cloud", "duck", "balloon"];
/** when each count bubble POPS IN (its scale settles 5 frames later): four in a cascade before "Four" 141, then "five" 160, "six" 178 */
export const BUBBLE_IN = [130, 132, 134, 136, 153, 171];
/** THE DREAM BUBBLES (fx; shots 1 + 3). hero: THE HERO BUBBLE (the pancake; BUBBLE_C): on (0..1.1 scale: 1 at 0; POPS when he wakes 52-58
 *  (pop 0..1: it bursts into round puffs); shot 3: on 526, POPS ON "wake" 540-546; back in the loop tail 660-670 -> 1 at 679), bob (loop-safe
 *  -1..1), ph (the dream's own loop phase 0..1: the pancake's little flight bob; loop-safe cyc), trail (0..1 the 3 little round trail puffs
 *  from his head: with the bubble). count[i] (shot 1, i 0..5): on (0..1.1 pop-in at BUBBLE_IN[i], held to the cut), bob (loop-safe, phase
 *  per bubble), dream (COUNT_DREAMS[i]). Every pop is round FILLED puffs (glyph drawPoof). */
export const bubbleAt = (id: number, t: number) => {
  const f = t * FPS;
  const pin = (a: number) => k1(f, [[a, 0], [a + 3, 1.1], [a + 5, 1]]);
  let on = 0, pop = 0;
  if (id === 1) { on = f < 52 ? 1 : 0; pop = f >= 52 && f < 58 ? (f - 52) / 6 : 0; }
  if (id === 3) { on = f < 540 ? 1 : f >= 660 ? pin(662) * (f < 662 ? 0 : 1) : 0; pop = f >= 540 && f < 546 ? (f - 540) / 6 : 0; }
  const count = COUNT_DREAMS.map((d, i) => ({ dream: d, on: id === 1 && f >= BUBBLE_IN[i] ? pin(BUBBLE_IN[i]) : 0, bob: cycSin(f, 2, i * 0.17) }));
  return { hero: { dream: "pancake" as Dream, on, pop, bob: cycSin(f, 2), ph: cyc(f, 1), trail: on }, count };
};
/** THE COUNTER (ov_count.tsx; shot 1): n (the number shown: 4 from 135, 5 from 154, 6 from 172; 0 = none), k (the badge's scale: it pops
 *  in with "4" (settleAt 141), and PUNCHES on each change (a quick 1 -> 1.12 -> 1 around the swap, SETTLED ON 160 / 178)), glow (0..1 a warm
 *  glow ON "night" 200-212), fade (0..1 the badge fading out 222-230). Big chunky digits, >= 6 % of the frame height. */
export const dreamCountAt = (t: number) => {
  const f = t * FPS;
  const n = f < 135 ? 0 : f < 154 ? 4 : f < 172 ? 5 : 6;
  const punch = (a: number) => (f >= a - 6 && f < a ? k1(f, [[a - 6, 1], [a - 4, 1.12], [a - 1, 1]]) : 1);
  const k = f >= 245 ? 0 : (f < 141 ? settleAt(f, 141) : punch(160) * punch(178)) * (1 - smooth((f - 222) / 8));
  return { n, k: n ? k : 0, glow: k1(f, [[196, 0], [200, 1], [208, 1], [214, 0]]), fade: smooth((f - 222) / 8) };
};
/** THE DREAM WIPE (ov_wipe.tsx overlay, global frame; the hard cut 245 happens under full cover): grow (0..1 a puffy cloud-edged DREAM IRIS
 *  (lilac-cream puffs, a soft inner glow, a few sparkles) swells from the pancake bubble (x0, y0 = WIPE_SCR) to cover the whole frame
 *  234-242), cover (0..1: 1 over 242-248), open (0..1 the iris OPENS from the centre 248-252, revealing THE DREAM CINEMA), spin (rad: the
 *  puffs' slow swirl). Outside 234-252: nothing. Never black. */
export const wipeAt = (f: number) => {
  const on = f >= 234 && f < 252, grow = smooth((f - 234) / 8), open = smooth((f - 248) / 4);
  return { on, grow: on ? grow : 0, open: on ? open : 0, cover: !on ? 0 : f < 242 ? grow : f < 248 ? 1 : 1 - open, spin: (f - 234) * 0.06, x0: WIPE_SCR[0], y0: WIPE_SCR[1] };
};
/** THE PROJECTOR (body; shot 2): press (0..1 its ON dome pressed down by the projectionist's palm 247-252, held to 255, up by 259), on (the
 *  lamp: 0 before 252, CLICKS ON ON 252: 0.4 on the frame, overshoot 1.25 at 254, settled 1 by 258), spin (rad: the two reels' turn, easing up
 *  to speed 252-264), click (envelope ON 252: a little jolt of the body). The lamp's soft glow + the lens glow are a's (lightfx). */
export const projectorAt = (t: number) => {
  const f = t * FPS;
  if (f < 245 || f >= 526) return { press: 0, on: 0, spin: 0, click: 0 };
  const sp = (x: number) => (x <= 0 ? 0 : x < 12 ? (x * x) / 24 : x - 6);
  return { press: k1(f, [[246, 0.4], [252, 1], [255, 1], [259, 0]]), on: f < 252 ? 0 : k1(f, [[252, 0.4], [254, 1.25], [258, 1]]), spin: sp(f - 252) * 0.22, click: wob(f, 252, 1, 3) };
};
/** THE HOUSE LIGHTS (sets' wall sconces + lightfx; shot 2): 1 = up (245-252), dimming to 0.25 over 252-262 (matches LOOK_RAMPS house -> show) */
export const houseAt = (t: number) => { const f = t * FPS; return f < 245 || f >= 526 ? 0 : 1 - 0.75 * smooth((f - 252) / 10); };
/** THE SCREEN (body draws it, fx_dm_dream drawDream paints the picture; shot 2): on (0..1 the picture fades up with the projector 252-258;
 *  blank cream before), dream ("pancake"), ph (frames since 252: the dream's own motion), play (0..1 "SO THE DREAM PLAYS": the picture at full
 *  brightness, BEAN waving, from 410-416), loop (0..1 the pancake's happy LOOP-THE-LOOP 428-446, ON "plays" 430). */
export const screenAt = (t: number) => {
  const f = t * FPS;
  if (f < 245 || f >= 526) return { on: 0, dream: "pancake" as Dream, ph: 0, play: 0, loop: 0 };
  return { on: k1(f, [[251, 0], [255, 1]]), dream: "pancake" as Dream, ph: Math.max(0, f - 252), play: k1(f, [[410, 0], [416, 1]]), loop: f < 421 ? 0 : f >= 439 ? 1 : glide((f - 421) / 18) }; // (QA fix B9) the loop's peak ON "plays" 430
};
/** THE SAVE ROCKER (body; shot 2; on the console top at SAVE_C): v (1 = ON (the green "ON" half pressed down + lit) .. 0 = OFF (the red "OFF"
 *  half down + lit): flips 373-377, SETTLED "OFF" ON "save" 377 + "button" 384), press (0..1 the operator's flat palm comes DOWN onto the
 *  rocker's OFF half: 367-373 down, held to 380, up by 387 = crewAt.press0), clack (envelope ON 377: a chunky clack + a tiny camera kick). */
export const saveSwitchAt = (t: number) => {
  const f = t * FPS;
  if (f < 245 || f >= 526) return { v: 1, press: 0, clack: 0 };
  return { v: k1(f, [[373, 1], [377, 0]]), press: k1(f, [[367, 0], [373, 1], [380, 1], [387, 0]]), clack: wob(f, 377, 1, 4) };
};
/** THE REC LAMP (body draws the lamp box + its glass + "REC"; lightfx its small red bloom; shot 2): lit (0..1): visibly OFF (dark glass,
 *  "REC" readable) 245-310 (the projector's turn 252: REC stays dark); a hopeful "ready" PULSE 310-372 (a slow smooth throb, period 24
 *  frames, never a strobe) while the SAVE rocker is ON; steady 372-377; DIES as the rocker clacks OFF (377-382: one last flicker, dark); dark
 *  after. (The insert's REC flash in shot 3 is insertAt.rec.) */
export const recAt = (t: number) => {
  const f = t * FPS;
  if (f < 310 || f >= 526) return { lit: 0 };
  if (f < 372) return { lit: 0.2 + 0.8 * (0.5 - 0.5 * Math.cos(((f - 310) / 24) * Math.PI * 2)) };
  return { lit: k1(f, [[372, 1], [377, 1], [378, 0.45], [379, 0.75], [382, 0]]) };
};
/** THE SAVED DREAMS BOX (body; shot 2; its "SAVED / DREAMS" label always readable): lid (0..1.05 the lid swings open on its back hinge as the
 *  operator lifts it 468-476 (overshoot 476, settled 478), held open), dust (0..1 the soft dust puff rising out 476-486: fx draws it), bunny
 *  (0..1 a round grey DUST BUNNY rolls out over the front rim and down onto the stand 482-498), cobweb (1: a little cobweb in the inside back
 *  corner, swaying a hair: sway), empty (1: NOTHING inside). Shot 3's polaroid is insertAt's. */
export const savedBoxAt = (t: number) => {
  const f = t * FPS;
  if (f < 245 || f >= 526) return { lid: 0, dust: 0, bunny: 0, cobweb: 0, sway: 0, empty: 1 };
  return { lid: k1(f, [[469, 0], [470, 0.06], [473, 1.14], [475, 0.93], [477, 1.04], [479, 1]]), dust: f >= 476 && f < 486 ? (f - 476) / 10 : 0, bunny: k1(f, [[482, 0], [498, 1]]), cobweb: 1,
    sway: Math.sin((f - 470) * 0.21) * (f >= 476 ? 1 : 0.3), empty: 1 };
};
/** THE CREW (cast; shot 2). c1 THE PROJECTIONIST (beside the projector): press1 (0..1 its flat palm DOWN onto the projector's round ON dome at
 *  chest height (PROJ_BTN / projectorAt.press) 246-259), cheer1 (0..1 a happy ta-da at shoulder height, open palm mittens splayed, toward the
 *  screen 262-280). c0 THE OPERATOR (night-cap; behind the console, then beside the box): sleepy0 (0..1 a drowsy sway, the night-cap droops,
 *  eyes soft (never half-lidded: a content smile) 318-366), press0 (= saveSwitchAt.press: the flat palm DOWN onto the rocker), dust0 (0..1
 *  "job done": brushing its palms together at chest height 388-400), watch (0..1 both glance up at the screen 412-452), lid0 (0..1 BOTH open
 *  palms under the box lid's front edge at chest height, lifting it 466-476, letting go 480), peek0 (0..1 it leans to peek in 478-490), shrug0
 *  (0..1 an open-palm shrug at chest height ON "saved" 488-508). */
export const crewAt = (t: number) => {
  const f = t * FPS;
  const Z = { press1: 0, cheer1: 0, sleepy0: 0, press0: 0, dust0: 0, watch: 0, lid0: 0, peek0: 0, shrug0: 0 };
  if (f < 245 || f >= 526) return Z;
  return { press1: projectorAt(t).press, cheer1: k1(f, [[262, 0], [266, 1], [276, 1], [280, 0]]), sleepy0: k1(f, [[318, 0], [326, 1], [360, 1], [366, 0]]),
    press0: saveSwitchAt(t).press, dust0: k1(f, [[388, 0], [391, 1], [397, 1], [400, 0]]), watch: k1(f, [[408, 0], [414, 1], [450, 1], [456, 0]]),
    lid0: k1(f, [[466, 0], [476, 1], [478, 1], [484, 0]]), peek0: k1(f, [[478, 0], [482, 1], [488, 1], [492, 0]]), shrug0: k1(f, [[488, 0], [492, 1], [504, 1], [508, 0]]) };
};
/** THE ALARM CLOCK (body; shots 1 + 3; an ANALOGUE twin-bell clock, no digits): hours (the time as hours: 3 at 0 (= 3:00 at night) -> the
 *  time-lapses spin it 3 -> 7 (48-60), 7 -> 27 (124-138: the next night, 3:00), shot 3: 6.98 -> 7 ON 530, 7 -> 27 (648-664) = 3:00 at 679
 *  (the hands use hours mod 12: loop-safe)), spin (0..1 the time-lapse's soft motion blur on the hands), ring (0..1 RINGING 530-552: shot 3
 *  only), hammer (-1..1 the bell hammer two-drawing while ringing), shake (0..1 the clock hopping on the nightstand while it rings). */
export const alarmAt = (id: number, t: number) => {
  const f = t * FPS;
  const tl = (a: number, b: number) => smooth((f - a) / (b - a));
  let hours = 3, spin = 0, ring = 0;
  if (id === 1) { hours = 3 + 4 * tl(48, 60) + 20 * tl(124, 138); spin = Math.max(f > 48 && f < 60 ? 1 : 0, f > 124 && f < 138 ? 1 : 0); }
  if (id === 3) { hours = (f < 530 ? 6.98 : 7) + 20 * tl(648, 664); spin = f > 648 && f < 664 ? 1 : 0; ring = f >= 530 && f < 552 ? 1 : 0; }
  return { hours, spin, ring, hammer: ring ? pair(f) : 0, shake: ring * (0.6 + 0.4 * pair(f)) };
};
/** THE MEME "THE PILLOW-CREASE STARE" (shot 3; BEAN + fx; see the header): asleep (1 until 539), jolt (0..~1.08 spring ON 540: he JOLTS
 *  from lying to SITTING (sit), the hands land ON TOP of the quilt at chest height), sit (0..1 lying -> sitting 540-546, held to 646, flops
 *  back 646-658), stare (0..1 THE STARE 543-588: frozen, staring into the lens), eyeWide (0..1 ONE eye (his LEFT = screen-right) pops WIDE
 *  543-547: round + glossy, a normal pupil), brow (0..1 the other brow low + puzzled), tilt (-1..1 a slow head tilt 550-580), crease (0..1 the
 *  red PILLOW CREASE across his cheek: 1 from 540, fading as he flops back 646-658), hair (0..~1.1 his hair slept FLAT on one side with ONE
 *  tuft sticking up: spring 541, flattening 646-658), realise (0..1 "wait... a PANCAKE?": the wide eye sparkles, a delighted smile 566-580,
 *  held to 596), scratch (0 here: no scratching planned; if ever: head / neck only). */
export const wakeAt = (t: number) => {
  const f = t * FPS;
  if (f < 526) return { asleep: 0, jolt: 0, sit: 0, stare: 0, eyeWide: 0, brow: 0, tilt: 0, crease: 0, hair: 0, realise: 0 };
  const back = k1(f, [[646, 0], [658, 1]]);
  return { asleep: f < 540 ? 1 : 0, jolt: Math.min(1.08, spring(f, 540, 0.7, 3)), sit: k1(f, [[540, 0], [546, 1]]) * (1 - back), stare: k1(f, [[543, 0], [546, 1], [586, 1], [590, 0]]),
    eyeWide: k1(f, [[543, 0], [545, 1.15], [547, 1], [586, 1], [592, 0]]), brow: k1(f, [[544, 0], [548, 1], [586, 1], [592, 0]]),
    tilt: f >= 550 && f < 584 ? Math.sin(((f - 550) / 34) * Math.PI) : 0, crease: f < 540 ? 0 : 1 - back, hair: f < 541 ? 0 : Math.min(1.1, spring(f, 541, 0.6, 5)) * (1 - back),
    realise: k1(f, [[566, 0], [580, 1], [596, 1], [604, 0]]) };
};
/** THE PICTURE-IN-BUBBLE (ov_insert.tsx overlay, global frame; shot 3 on the still C3meme): k (0..1 the cloud-edged thought bubble beside
 *  BEAN's head (INSERT_SCR) puffs in 566-571 (after the push lands), held, popping away 588-594 (popOut)), rec (0..1.2 inside it THE DREAM
 *  CINEMA's console: the "REC" lamp FLASHES ON 572 (overshoot 573, steady from 574)), drop (0..1 ONE POLAROID of the pancake dream falls into
 *  the open SAVED DREAMS box 576-584), land (envelope ON 584: a tiny bounce + a sparkle), sparkle (0..1 584-592). */
export const insertAt = (f: number) => {
  const k = f < 566 || f >= 594 ? 0 : f < 588 ? k1(f, [[566, 0], [569, 1.1], [571, 1]]) : popOut(f, 588, 594);
  return { on: k > 0, k, rec: f < 571 ? 0 : k1(f, [[571, 0], [572, 1.2], [574, 1]]), drop: f < 576 ? 0 : glide((f - 576) / 8), land: wob(f, 584, 1, 4), sparkle: f >= 584 && f < 592 ? (f - 584) / 8 : 0 };
};
/** FOLLOW + THE LOOP (shot 3; BEAN). sign (0..1.08 the FOLLOW sign pops up in BEAN's RIGHT fist 590-596: the board + pole as ONE piece
 *  scaling about the grip; the fist at CHEST height above the quilt, the board screen-LEFT of his head (FOLLOW_C); SETTLED from 596; 0 from
 *  648), grin2 (0..1 a proud grin 594-640), nod (-1..1 a little proud nod 604-620), poof (0..1 the sign shrinks uniformly into puffs 640-648),
 *  flop (0..1 he flops back onto the pillow 646-658 = 1 - wakeAt.sit's return), sleep (0..1 eyes shut, the sleep smile back 650-658 =
 *  sleepAt), snug (0..1 the snuggle 656-664). THE LOOP rule: at 679 every value equals hookAt / sleepAt / bubbleAt at 0 and the camera is
 *  C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin2: 0, nod: 0, poof: 0, flop: 0, sleep: 0, snug: 0 };
  if (id !== 3) return Z;
  const poof = k1(f, [[640, 0], [648, 1]]);
  return { sign: f < 590 || f >= 648 ? 0 : k1(f, [[590, 0], [594, 1.08], [596, 1]]) * (1 - poof), grin2: k1(f, [[592, 0], [596, 1], [638, 1], [646, 0]]),
    nod: f > 604 && f < 620 ? Math.sin(((f - 604) / 16) * Math.PI * 2) * 0.5 : 0, poof, flop: k1(f, [[646, 0], [658, 1]]), sleep: k1(f, [[650, 0], [656, 1]]),
    snug: k1(f, [[656, 0], [664, 1]]) };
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
/** (kit compat: copied modules that still read PS_PAL / BN_PAL / UD_PAL / SM_PAL / RE_PAL / BL_PAL / CH_PAL / ST_PAL get DM_PAL; rename to
 *  DM_PAL when you touch them) */
export const PS_PAL = DM_PAL;
export const BN_PAL = DM_PAL;
export const UD_PAL = DM_PAL;
export const SM_PAL = DM_PAL;
export const RE_PAL = DM_PAL;
export const BL_PAL = DM_PAL;
export const CH_PAL = DM_PAL;
export const ST_PAL = DM_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word (THE PUSH 228-245 into the pancake bubble is a travel that ends
// under THE DREAM WIPE; THE STARE PUSH 546-566 lands before "it" 566).
// Key-word frames: You 0 dream 7 every 16 single 27 NIGHT 37 | [TIME-LAPSE 48-60] EVEN 57 if 64 you 67 think 71 you 77 DON'T 81 (glide 62-80)
// SERIOUSLY 112 | (glide 118-138, time-lapse back 124-138) FOUR 141 FIVE 160 SIX 178 dreams 188 a 197 NIGHT 200 [THE BREATH 209-252; THE PUSH
// 228-245 + THE DREAM WIPE 234-252, HARD CUT 245] | NOW 252 (THE PROJECTOR clicks on) the 258 weird 262 part 269 | (glide 298-318) SCIENTISTS
// 294 think 310 while 316 you 324 dream 328 your 343 brain 349 switches 357 OFF 368 its 373 SAVE 377 BUTTON 384 | (glide 398-416) So 412 the
// 418 DREAM 421 PLAYS 430 | (glide 452-470) and 468 NOTHING 474 GETS 483 SAVED 490 | UNLESS 526 (HARD CUT, THE BEDROOM at dawn) you 536 WAKE
// 539 UP 546 [THE MEME 541-589; THE STARE PUSH 546-566] in 549 the 551 middle 554 of 562 IT 566 | FOLLOW 590 for 601 more 606 weird 613 body
// 621 FACTS 629 | THE LOOP glide 644-668 -> C1hook -> frame 0.
// ---- shots 1 + 3: THE BEDROOM (the watermark corner: plain wall / ceiling; no window, no moon, no sun, no bubble there) ----
// C1hook (0-62, 668-679): frame 0 + THE LOOP's landing: BEAN asleep BIG (his face + both hands on the quilt), THE PANCAKE BUBBLE above him,
// THE MOON in the window; face + bubble + moon below HOOK_CLEAR_Y; the time-lapse 48-60 plays on it (the window in frame: the cause)
const C1hook = (f: number) => K(f, Bd(-0.45, 1.36, 2.35), Bd(-0.5, 1.3, -0.5), 50);
// C1sit (80-118): BEAN sitting up in the dawn light, chest-up, the window's sun beside him (screen-right), room for the head shake
const C1sit = (f: number, d = 0) => K(f, Bd(-0.75, 1.36, 1.8 - 0.0003 * d), Bd(-0.55, 1.15, -0.5), 50);
// C1count (138-228): the sleeping BEAN + the arc of SIX bubbles above him + THE COUNTER badge (COUNT_SCR) beside them
const C1count = (f: number, d = 0) => K(f, Bd(-0.3, 1.42, 2.6 - 0.0003 * d), Bd(-0.32, 1.48, -0.5), 56);
// C1in (245): THE PUSH's end (under the wipe): close on bubble 0 (the pancake)
const C1in = (f: number) => K(f, Bd(BUBBLES6[0][0], BUBBLES6[0][1], 0.35), Bd(...BUBBLES6[0]), 46);
// C3bed (526-546): BEAN asleep at dawn under the pancake bubble + THE ALARM CLOCK on the nightstand (screen-left), the sun in the window
const C3bed = (f: number, d = 0) => K(f, Bd(-0.62, 1.42, 2.6 - 0.0003 * d), Bd(-0.78, 1.12, -0.5), 56);
// C3meme (566-644): BEAN sitting, chest-up, close: THE STARE (his face big, the crease + the wide eye readable), THE PICTURE-IN-BUBBLE
// screen-right (INSERT_SCR), then the FOLLOW board screen-left of his head (whole, >= 6 %)
const C3meme = (f: number, d = 0) => K(f, Bd(-0.98, 1.48, 1.85 - 0.0003 * d), Bd(-0.78, 1.42, -0.5), 50);
// ---- shot 2: THE DREAM CINEMA (looking toward -z at the screen wall; the watermark corner = plain wall / curtain top / ceiling) ----
// C2now (245-298): THE SCREEN (top), THE CONSOLE + THE REC LAMP (dark) + the operator (middle), THE SAVED DREAMS BOX (left), THE PROJECTOR +
// the projectionist (right foreground): the projector clicking on + the house lights dimming in ONE frame ON 252
const C2now = (f: number, d = 0) => K(f, Cn(2.6, 1.9, 4.85 - 0.0003 * d), Cn(1.15, 1.0, -1.0), 60); // (QA fix A3/B7) c1 whole, the ON dome clear
// C2panel (318-398): THE OPERATOR behind THE CONSOLE: THE SAVE ROCKER + its "SAVE" plate + THE REC LAMP (all >= 6 %), its face whole
const C2panel = (f: number, d = 0) => K(f, Cn(0.0, 1.72, 0.85 - 0.0003 * d), Cn(0.02, 0.62, -1.5), 47);
// C2screen (416-452): THE SCREEN big: the pancake dream plays (the curtains + the projector's soft glow on them)
const C2screen = (f: number, d = 0) => K(f, Cn(0.35, 1.75, 2.2 - 0.0003 * d), Cn(0.0, 1.85, CN_BACK_Z), 54);
// C2box (470-526): THE SAVED DREAMS BOX + its label (>= 6 % per line) + the operator beside it (face whole)
const C2box = (f: number, d = 0) => K(f, Cn(-1.18, 1.75, 2.05 - 0.0003 * d), Cn(-1.18, 0.58, -0.9), 50.5); // (QA fix B4/B5) higher: into the box; both shrug mittens in
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(62), C1sit(80), C1sit(118, 38), C1count(138), C1count(228, 90), C1in(245)],
  2: [C2now(245), C2now(298, 53), C2panel(318), C2panel(398, 80), C2screen(416), C2screen(452, 36), C2box(470), C2box(526, 56)],
  3: [C3bed(526), C3bed(546, 20), C3meme(566), C3meme(644, 78), C1hook(668), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). Shot 1: THE PUSH into the pancake bubble
 *  (rested start, moving end, under THE DREAM WIPE). */
export const RIDE: Record<number, Path[]> = {
  1: [{ k: [C1count(228, 90), C1in(245)], rest: [true, false] }],
};
/** camera shakes: [frame, amplitude] (THE PROJECTOR clunk 252, THE SAVE clack 377, THE JOLT 540). Never at the loop. */
const KICKS: [number, number][] = [[252, 0.0005], [377, 0.0004], [540, 0.0005]];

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
// (678 == 0); steps only on the cuts. Rooms are small: a touch more blur on the close shots keeps the walls soft.
const DOFK: [number, number][] = [[0, 0.035], [62, 0.035], [80, 0.04], [118, 0.04], [138, 0.035], [228, 0.035], [244, 0.045], [245, 0.04], [525, 0.04],
  [526, 0.04], [546, 0.04], [566, 0.045], [644, 0.045], [668, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
