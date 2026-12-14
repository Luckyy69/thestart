// "Phantom Buzz" (YOUR PHONE DIDN'T BUZZ: ~9 IN 10 PEOPLE FEEL FAKE PHONE BUZZES; THE MORE YOU USE IT, THE MORE IT HAPPENS): Bean Stories
// short, timed to ~/buzz-short/voice/words.json (61 words, the last word "facts." ends 22.07 s = frame 662; voice.wav 22.21 s; a 0.8 s pause
// is already in the voice before "Now the weird part" (buzz. ends 344 -> Now 387)). TOTAL 697 frames (23.23 s) = the voice + a ~1.2 s loop
// tail (the FOLLOW sign POOFs, the cloud slides off the low sun, BEAN gets ANOTHER phantom buzz and slaps his pocket = frame 0). The mix is
// exactly MIX_SAMPLES = 1115200 samples at 48 kHz.
// THE FACT (SCRIPT.md): phantom vibrations are near-universal: 89 % of undergraduates felt their phone vibrate when it had not (Drouin,
// Kaiser & Miller, Computers in Human Behavior 2012); 68 % of hospital staff (Rothberg et al., BMJ 2010). The brain, primed to expect a
// message, misreads ordinary sensations (a tiny muscle twitch, clothing rubbing) as the phone buzzing: a TACTILE HALLUCINATION. THE TWIST:
// it is linked to HEAVIER phone use (and stronger reactions to messages): the more you use your phone, the more your brain hallucinates
// texts.
//
// ===================== THE CHANNEL UPDATE (user-approved standard; fifth use after "Home Smell", "Foot Six", "Face Glow", "Earworm") =========
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Buzz.tsx exactly like earworm): "YOUR PHONE / DIDN'T / BUZZ" ("BUZZ"
//   yellow), white with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band
//   (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM 0.345 of the frame height), eases out by HOOK_OUT 75, the key word punches on "buzz." 34
//   (HOOK_PULSE). FRAME 0's composition leaves room for it: BEAN's hair top AND the top of every buzz line sit BELOW HOOK_CLEAR_Y 0.37 in
//   C1hook from 0 to 75; nothing important (his face, the phone, the sun, a bright sign) under the letters. Captions OFF while the hook says
//   the same words (CAP_OFF 0-50: "Your phone didn't just buzz.").
// 2 SHORT: 23.2 s, 4 shots, 3 hard cuts (218, 372, 522), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Your phone didn't just buzz. But you felt it, right?"), the number ("Almost nine out of ten people feel
//   fake phone buzzes."), ONE explanation (the brain wants that message so badly it turns any tiny twitch into a buzz: THE MESSAGE CONTROL
//   ROOM 218-344), ONE twist ("Now the weird part. The more you use your phone, the more it happens." 387-506) -> the peak ("Your brain is
//   literally hallucinating texts." 522-587), the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("buzz" 34, "felt" 74, "right" 86, "nine out of ten" 128-142,
//   "buzzes" 184, "message" 247, "twitch" 312, "buzz" 330, "Now" 387, "use your phone" 446-456, "happens" 490, "hallucinating" 551, "texts"
//   572): glides >= 18 frames, eased, never a whip, never through a wall / prop / character + 3 HARD CUTS (218 "Your brain" INTO HIS HEAD:
//   the message control room; 372 (in the pause) back to THE BUS STOP; 522 "Your brain is literally" THE PEAK close-up) + THE LOOP (696 flows
//   into 0: the camera glides from C4follow back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE BUS STOP "golden" (a city street at golden hour: the LOW sun at the far end of the
//   street behind the queue (STOP_SUN_BEARING / EL: a warm backlight + rim, long shadows toward the lens), blue shade, haze + motes) -> THE
//   HEAD "ctrl" (the message control room: cool monitor glow + a warm desk lamp + the low sun through his two round EYE WINDOWS in the back
//   wall: a backlight) -> "golden" again -> **THE TURN "Now the weird part" (387, C3turn STILL): A BIG CARTOON CLOUD slides over the low sun
//   disc (cloudAt 380-396: the disc IN FRAME, swallowed), the street drops into blue dusk ("dusk", LOOK_RAMPS golden -> dusk 387-405), the
//   STREETLAMP flickers on (393-402: its warm pool) and BEAN's PHONE SCREEN takes his face (a cold blue glow from below). Cause (the cloud
//   over the sun + the lamp head) and effect in ONE frame** -> "dusk" (the twist + the peak + FOLLOW) -> THE LOOP: the cloud slides OFF the
//   sun (662-684) and the lamp clicks off = "dusk" -> "golden" 662-686, so 697 == 0.
// 4 FACES one feeling per line (startled / blank screen / deadpan "right?" / the queue: everybody flinching, one calm reader / the worker:
//   desperate -> eyes pop -> SLAM -> triumph / glued + blue-lit / swarmed by buzzes / THE MEME / proud FOLLOW). THE MEME ONLY at the peak
//   (539-605): "THE BURGER CALL" (memeAt): BEAN's eyes go huge saucers with tiny PINNED pupils darting side to side (paranoid), a sweat bead,
//   phantom chat bubbles bloom all round him (the pigeons on the shelter roof get bubbles too); his BURGER buzzes in his RIGHT hand ON
//   "hallucinating" 551 and he lifts it to his RIGHT ear and answers it like a phone: a small round "hello?" mouth ON "texts" 572, dead serious.
//   New: no earlier short used it (earworm = smug chew; glow = one-eye nightlight; six = side-eye of betrayal; smell = green puffer; pulse =
//   THE NOPE; spare = shoplifter whistle; mirror = spliced face; float = forced grin + twitch; rumble = tongue-out rocker; ghost = see-through
//   horror; shower = diva; twonose = deadpan mugshot; ruler = swoon; eigengrau = head lid; swallow = sunglasses; nose = cross-eyes; onion =
//   tear fountains; blind = hands-on-cheeks; finger = x-ray bones; headrush = toilet strain; blush = tomato red; voice = heart eyes; tickle =
//   laugh explosion; sneeze = shockwave; chili = bulging eyes; hangry = rage; jerk = the falling ape; yawn = the enormous yawn): NOT a wink,
//   NOT a side-eye, NOT cross-eyed, NOT bulging-red chili eyes: round SAUCER eyes + PINNED darting pupils + answering a burger.
// Every character GENERIC: BEAN (the earworm / glow BEAN: same drawing, messy hair, red nose; here a SHORT-SLEEVED button shirt with ONE
// CHEST POCKET on his LEFT chest (screen-right) holding THE PHONE, navy trousers with NO visible pockets, sneakers; STANDING at the bus stop,
// he never walks); THE QUEUE (shot 1: 9 more generic beans in a line behind him, varied shirts, each with a chest pocket + a phone; THE
// READER = the 10th, an old-school bean in a cardigan with a PAPER BOOK, never a phone); THE WORKER (shot 2: a tiny generic bean operator in
// a mint jumpsuit with a HUGE over-ear headset (round cups, a little mic boom: thin, short, at his cheek), a sweaty brow; no name, no
// badge text); THE PIGEONS (shot 4: 3 round cartoon pigeons on the shelter roof edge). No logos, brands, real people or platform UI.
// THE PHONE is GENERIC (a rounded slab, a plain dark bezel, NO logo, NO brand, NO real app UI): its screen shows only cartoon bubbles ("…" /
// a heart / a smiley) or the big "0" + an EMPTY bubble outline (no notification ever appears: the phone NEVER really buzzes). The FOLLOW
// sign is the generic pink pill on a pole.
// CHANNEL SAFETY (highest priority; six + glow + earworm QA lessons): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright middle finger; blends + flips included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends: no arm
// flip that leaves a raised finger). There is NO point in this short. Every hand is OPEN (the startled fling, the pocket SLAP = a flat palm
// on the chest pocket, the queue's slaps, the worker's begging palms + the cheer), a GRIP (the phone, the burger, the book, the FOLLOW pole)
// or a FIST (the worker's slam). **THE PHONE LIVES IN BEAN's SHIRT CHEST POCKET (or in his hand at chest / face height): NEVER a trouser
// pocket, never at the hip; THE TWITCH is shown on his UPPER ARM or chest (and on the body-map board's upper arm in the control room).**
// Nothing lewd or phallic: no long rounded skin-coloured shapes, NOTHING gripped or tugged at belly / hip height, no hands at the crotch,
// lap or hip-front (the resting hands hang OUT at the sides), no stretched forearms (clamp every IK reach: forearm >= 0.7 x upper arm; out of
// reach -> TELL THE LEAD), no tube- / worm- / tadpole-like fx (THE BUZZ LINES are short ZIGZAG strokes (glyph.ts drawBuzz), never wavy tails;
// the chat bubbles are ROUND / rounded-rect bubbles with a tiny triangle tail (drawBubble); no bananas, hot dogs or cucumbers anywhere: the
// snack is a ROUND BURGER), no tongue anywhere. Arms never cross faces (the burger goes to his RIGHT ear with his RIGHT hand, the phone stays
// at chest-to-chin height, never over his face). Faces are never cropped. Signs have poles ("9/10" + FOLLOW). Labels >= 6 % of the frame
// height and visible ON their key word ("9/10" 128, "NEW MESSAGE?" 247, "BUZZ!" 330). Slates / labels appear only after the camera LANDS,
// never over a face.
// Watermark + captions + the hook text on (Buzz.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines.
// No floating box sets (the street is a full street: buildings, trees, the far end; the control room is closed). Every set has a VISIBLE
// light source (THE SUN DISC IN FRAME in C1queue + C3turn at least). The effect must READ at phone size with STRONG contrast: the buzz lines
// are bold ink-edged yellow zigzags, the bubbles bold white with a thick ink edge.
// World units metres. PLACES (separate world offsets):
//   STOP (0,0,0)      THE BUS STOP (shots 1 hook + the queue, 3 the turn + the twist, 4 the peak + follow = THE LOOP): a city pavement at
//                     golden hour; BEAN STANDS at BEAN_L facing +z (his RIGHT = -x = screen-left in the front cameras), FIRST in a QUEUE
//                     that recedes behind him down the pavement (-z); the BUS SHELTER (glass + a roof + a bench + an AD PANEL at its front end:
//                     THE SCREEN-TIME GAUGE) on the pavement screen-left of the queue; the road screen-right (kerb x KERB_X); the BUS-STOP POLE
//                     (round flag + THE "9/10" ARRIVAL BOARD) at the kerb behind-right of BEAN; THE STREETLAMP at the kerb further back; the
//                     street runs into the distance (-z) where the LOW SUN sits.
//   HEAD (1000,0,0)   THE MESSAGE CONTROL ROOM (shot 2): a cosy round control room inside his skull: THE "NEW MESSAGE?" LAMP (a big dome
//                     lamp on the back wall), THE BODY-MAP BOARD (BEAN's outline with little bulbs; THE ARM SPOT on its upper arm + THE TINY
//                     BELL above it), THE CONSOLE with THE BIG "BUZZ!" BUTTON, THE WORKER behind the console, two round EYE WINDOWS high in the
//                     back wall looking out on the bus stop + the low sun.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 697;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1115200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const STOP: V3 = [0, 0, 0];
export const HEAD: V3 = [1000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = STOP;

/** THE HOOK TEXT (lead overlay, Buzz.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3 lines at
 *  HOOK_SIZE px @1080). BEAN's hair top + every buzz line must sit below HOOK_CLEAR_Y in C1hook while it shows (cast + fx + the cam pass
 *  check it). The key word punches on "buzz." (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["YOUR PHONE", "DIDN'T", "*BUZZ*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.345, HOOK_CLEAR_Y = 0.37, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [34];
/** THE PAUSE (frames, [a, b)): the 0.8 s of silence after "...into a buzz." (ends 344) before "Now the weird part" (387). Shot 2 holds the
 *  worker's triumph (the lamp flashing) on a still camera to the HARD CUT 372, then THE TURN's street (C3turn) waits for "Now" (BEAN
 *  scrolling, the cloud drifting toward the sun). CAP_OFF = captions hidden: 0-50 (the hook text already says it). */
export const PAUSE: [number, number] = [344, 387];
export const CAP_OFF: [number, number] = [0, 50];
/** THE LOOP grid: 697 = 8 x 87.125. LOOP_N = 8 whole idle cycles per loop (CYC_P = 87.1 frames ~ 2.9 s: breathing, the pigeons' bob,
 *  the queue's sway, motes, the monitors' scroll). Every periodic idle in a looping shot (1, 4) is written as cyc(f, k) (k whole) or is
 *  still at 0 and 697. The AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 21.78 frames = 82.6 BPM: a slow lo-fi pulse; frame 0 = a
 *  downbeat). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK + THE QUEUE (the bus stop at golden hour; C1hook STILL 0-50 -> glide -> C1felt STILL 70-98 -> pull back -> C1queue
  //      STILL 124-218) ----
  your: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN BIG + whole, centred BELOW THE HOOK TEXT at his bus stop, FROZEN
                  //   MID-FLINCH: his LEFT palm SLAPPING his shirt CHEST POCKET (flat, fingers together, elbow OUT), his RIGHT arm flung OUT
                  //   at his side (open palm, startled), eyes WIDE, brows up, a small round "o" mouth, hair standing; bold yellow BUZZ LINES
                  //   (zigzags) round the pocket (buzzAt.rattle: the phantom rattle crossing the loop seam); motion from frame 1
  phone: 8,       // "Your phone DIDN'T (17) just BUZZ. (34)": he plucks THE PHONE out of the chest pocket with his LEFT hand (8-20), holds it at
  didnt: 17,      //   chest-to-chin height on his LEFT side, frowns at it (20-30), then TURNS THE SCREEN TO THE LENS (30-36): a big "0" + an
  buzz: 34,       //   EMPTY bubble outline ON "buzz" 34 (nothing came); the hook word punches 34; he stows it back in the pocket 50-62
  felt: 74,       // "But you FELT (74) it, RIGHT? (86)": (glide 50-70 -> C1felt) ANOTHER phantom: a buzz-line burst at the pocket ON "felt" 74,
  right: 86,      //   he flinches + slaps the pocket again (74-84), then on "right?" 86 he turns a DEADPAN half-lidded stare to the lens, palm
                  //   still on the pocket (86-110)
  almost: 116,    // (the pull-back glide 98-124 reveals THE QUEUE: he is first in a line of 10 at the stop; land 124)
  nine: 128,      // "Almost NINE (128) OUT OF TEN (142) people": THE "9/10" ARRIVAL BOARD on the bus-stop pole pops on 128 (>= 6 %, after the
  ten: 142,       //   camera landed), the "9" + "/10" punching on 128 + 142 (countAt)
  feel: 161,      // "FEEL (161) FAKE PHONE BUZZES (184).": THE WAVE: one after another the 9 phone-beans FLINCH + SLAP their chest pockets (a
  buzzes: 184,    //   domino 158-186, queueAt.hit), buzz lines popping down the line; THE READER (the 10th) calmly turns a page ON "buzzes" 184
                  //   (190: a tiny smug glance); 192-216 everybody fishes out their phones and stares: nothing -> HARD CUT 218
  // ---- shot 2 THE MESSAGE CONTROL ROOM (HARD CUT 218 "Your brain"; C2lamp STILL 218-268 -> glide -> C2board STILL 290-372) ----
  your2: 218,     // "Your BRAIN (225) WANTS (233) that MESSAGE (247) so BADLY (264),": THE WORKER (huge headset) stares up at the dark "NEW
  brain: 225,     //   MESSAGE?" LAMP, desperate, drumming his fingers on the console (ctrlAt.stare); "message" 247: the label readable (>= 6 %),
  message: 247,   //   he presses his palms together at his CHIN, begging (ctrlAt.beg 247-280, eyes huge + wet), leaning in
  badly: 264,
  turns: 287,     // (glide 268-290 -> C2board: the board + the bell + the worker + the button in one frame) "it turns any TINY (303) TWITCH
  tiny: 303,      //   (312)": the ARM SPOT on the body-map board's UPPER ARM sparks (a tiny yellow spark) and the TINY BELL above it goes "tink"
  twitch: 312,    //   (ctrlAt.twitch / bell); the worker's head WHIPS toward it (313-318), eyes pop; "into a BUZZ!" 330: he winds both fists up
  buzz2: 330,     //   (318-327) and SLAMS the giant red "BUZZ!" button (ctrlAt.slam 330: the cap sinks, the room jolts, the "NEW MESSAGE?" lamp
                  //   FLASHES on (2-drawing, 3 Hz), big buzz lines burst off the board); 346-372 he cheers, both open palms up OUT at his sides
  // ---- shot 3 THE TURN + THE TWIST (HARD CUT 372 in the pause; C3turn STILL 372-422 -> glide -> C3use STILL 440-522) ----
  now: 387,       // "NOW the WEIRD (397) PART (404).": BEAN back at the stop, scrolling his phone (LEFT hand, chin height), his half-eaten BURGER
  weird: 397,     //   in his RIGHT hand at chest height out at his side; THE TURN: the big cartoon CLOUD slides over the low SUN DISC (in frame,
  part: 404,      //   380-396), the street drops into blue dusk (387-405), the STREETLAMP flickers on (393-402), the PHONE GLOW takes his face
  more: 436,      // (glide 422-440 -> C3use: BEAN + the shelter's ad panel = THE SCREEN-TIME GAUGE) "The MORE (436) you USE (446) your PHONE
  use: 446,       //   (456),": the gauge needle climbs from green 436 and SLAMS into the red on "phone" 456 (turnAt.gauge), the phone creeps
  phone3: 456,    //   closer to his chin (turnAt.glue: never over his face)
  happens: 490,   // "the MORE (481) it HAPPENS (490).": phantom buzz bursts MULTIPLY round him: the pocket 476, his UPPER ARM 481 (a twitch
                  //   spark), his chest 487, then EVERYWHERE on "happens" 490 (8 sites: buzzAt.sites); he jitters with each one
  // ---- shot 4 THE PEAK + FOLLOW + THE LOOP (HARD CUT 522; C4meme STILL 522-588 -> glide -> C4follow STILL 606-664 -> glide -> C1hook
  //      STILL 688-697) ----
  your4: 522,     // "Your brain is LITERALLY (539) HALLUCINATING (551) TEXTS (572).": close on BEAN (the phone back in his pocket, glowing
  literally: 539, //   through it); phantom chat bubbles bloom round him (528+), the pigeons on the shelter roof get bubbles; THE MEME 539-605
  hallucinating: 551, // "THE BURGER CALL": saucer eyes, pinned darting pupils; the burger BUZZES in his right hand ON 551, he lifts it to his
  texts: 572,     //   RIGHT ear (556-566) and answers it ON "texts" 572 ("hello?"), dead serious, the bubbles swirling
  follow: 606,    // "FOLLOW (606) for more weird body FACTS (647).": (glide 588-606) the FOLLOW sign rises in his LEFT hand (606-614, high
  facts: 647,     //   beside his head screen-right, never across his face), the burger still at his ear; a proud grin, a wink on "facts" 647
  loop: 656,      // THE LOOP: the sign POOFs (656-662) and a pigeon swoops + steals the burger (652-668) (or it poofs with the sign); the cloud
  end: 697,       //   slides OFF the sun (662-684) -> "golden" again, the lamp clicks off (670); the camera glides to C1hook (664-688); a tiny
                  //   TWITCH spark on his upper arm 688 -> the phantom rattle 693 -> he flinches + SLAPS his pocket (690-697) = frame 0
} as const;

export type Look = "golden" | "dusk" | "ctrl";
export type Place = "stop" | "head";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 218, look: "golden", place: "stop", light: "golden" },   // THE HOOK + THE QUEUE: "Your phone didn't just buzz ... fake phone buzzes." (0-199)
  { id: 2, a: 218, b: 372, look: "ctrl", place: "head", light: "golden" },   // THE MESSAGE CONTROL ROOM (HARD CUT): "Your brain wants that message ... into a buzz." (218-344)
  { id: 3, a: 372, b: 522, look: "golden", place: "stop", light: "golden" }, // THE TURN (HARD CUT in the pause; golden -> dusk 387-405) + "The more you use your phone ... happens." (387-506)
  { id: 4, a: 522, b: 697, look: "dusk", place: "stop", light: "golden" },   // THE PEAK (HARD CUT) + FOLLOW + THE LOOP (dusk -> golden 662-686) (522-662)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "dusk", 387, 405, "stop"],   // THE TURN "Now the weird part": the cloud swallows the low sun, the lamp + the phone glow take over
  ["dusk", "golden", 662, 686, "stop"],   // THE LOOP: the cloud slides off the sun, the lamp clicks off: back to the hook's light
];
/** shots that share another shot's (frozen) sun: every bus-stop shot uses the hook's view (one world bearing everywhere; THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 3: 1, 4: 1 };
export const CUTS = [218, 372, 522];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + FOLLOW (4) share the hook spot; THE LOOP: endAt at 697 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 4;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every bus-stop shot */
export const inStop = (id: number) => inPlace(id, "stop");
/** which 3D layer Buzz.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 87.1 frames) */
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

// ---------------- THE PHANTOM BUZZ (THE INTENSITY CONTRACT: fx buzz lines, cast flinches, body (the board, the button, the lamp), lightfx,
// AUDIO (the rattle motif)) ----------------
/** where a phantom buzz is felt / drawn: BEAN's chest POCKET (the phone), his UPPER ARM (a twitch), his CHEST, "all" (everywhere at once:
 *  8 sites round his torso + upper arms + the burger: fx spreads them), the BURGER in his hand (the peak), the body-map BOARD's arm spot (the
 *  control room: the twitch), the BUZZ! BUTTON (the slam). NEVER the trouser / hip area. */
export type BuzzSrc = "pocket" | "arm" | "chest" | "all" | "burger" | "board" | "button";
/** THE PHANTOM RATTLE (the motif: "bzz-bzz", two short pulses): its envelope d frames after a hit: 0-7 pulse 1, 7-10 a dip (0.4), 10-17
 *  pulse 2, gone by RATTLE_LEN 20. fx draws the zigzag BUZZ LINES at the hit's site with this strength (+ a 2-drawing jitter); AUDIO plays the
 *  rattle motif ON the hit frame (sample-exact: round(f * 1600)). */
export const RATTLE_LEN = 20;
export const rattleEnv = (d: number) => (d < 0 || d >= RATTLE_LEN ? 0 : d < 7 ? Math.min(1, (d + 1) / 2) : d < 10 ? 0.4 : d < 17 ? 1 : 1 - (d - 17) / 3);
/** every phantom hit on BEAN / in his head (frame, site, the shots it shows in). THE LOOP hit 693 rattles across the seam: frame 0 is 4
 *  frames into it (mid pulse 1: the buzz lines ON at frame 0). The queue's wave is QUEUE_HIT (queueAt). */
export const BUZZ_HITS: { f: number; src: BuzzSrc; ids: number[] }[] = [
  { f: 74, src: "pocket", ids: [1] },        // "felt": the second phantom
  { f: 312, src: "board", ids: [2] },        // "twitch": the board's arm spot sparks (+ the tiny bell); a small rattle
  { f: 330, src: "button", ids: [2] },       // "buzz!": THE SLAM: the big rattle
  { f: 476, src: "pocket", ids: [3] },       // "the more it happens": they multiply...
  { f: 481, src: "arm", ids: [3] },
  { f: 487, src: "chest", ids: [3] },
  { f: 490, src: "all", ids: [3] },          // "happens": everywhere
  { f: 551, src: "burger", ids: [4] },       // "hallucinating": the burger buzzes
  { f: 693, src: "pocket", ids: [4, 1] },    // THE LOOP: rattles across the seam into frame 0
];
/** THE TWITCH sparks (the CAUSE of a phantom: a tiny muscle twitch): 312 on the body-map board's upper arm (2); 481 + 688 a tiny spark on
 *  BEAN's LEFT UPPER ARM (3, 4) */
export const TWITCH_F: { f: number; ids: number[] }[] = [{ f: 312, ids: [2] }, { f: 481, ids: [3] }, { f: 688, ids: [4] }];
const sinceHit = (f: number, h: { f: number; ids: number[] }, id: number) => {
  if (!h.ids.includes(id)) return -1;
  if (f >= h.f) return f - h.f;
  return id === 1 && h.ids.includes(4) && h.f > TOTAL - RATTLE_LEN ? f + TOTAL - h.f : -1;   // the loop hit seen from shot 1
};
/** the ACTIVE phantom sites at (id, t): each { src, rattle (rattleEnv), d (frames since its hit) }. "all" stays on for 16 frames after
 *  490 (the swarm), then fades with the rattle. */
export const buzzSites = (id: number, t: number) => {
  const f = t * FPS, out: { src: BuzzSrc; rattle: number; d: number }[] = [];
  for (const h of BUZZ_HITS) {
    const d = sinceHit(f, h, id), len = h.src === "all" ? RATTLE_LEN + 16 : RATTLE_LEN;
    if (d < 0 || d >= len) continue;
    out.push({ src: h.src, rattle: h.src === "all" ? (d < 26 ? 0.75 + 0.25 * rattleEnv(d % 17) : 1 - (d - 26) / 10) : rattleEnv(d), d });
  }
  return out;
};
/** THE PHANTOM BUZZ at (id, t), the shared intensity contract:
 *  rattle (0..1 the strongest active site's envelope: buzz lines + the audio motif), src (that site, or null), sites (how many sites rattle at
 *  once: 0..8; "all" counts 8), flinch (0..1 BEAN's flinch envelope: he jolts + slaps / grabs at the site, ~2 frames after the hit), twitch
 *  (0..1 THE TWITCH spark envelope: TWITCH_F), phantom (0..1 THE HALLUCINATION: chat bubbles + pigeon bubbles + chimes: shot 4 526-640),
 *  level (0..1 the general "buzzy" tension: the lightfx + the AUDIO bed's tension layer), real (ALWAYS false: the phone never really buzzes:
 *  NEVER draw a notification on its screen). */
export const buzzAt = (id: number, t: number) => {
  const f = t * FPS, S = buzzSites(id, t);
  let rattle = 0, src: BuzzSrc | null = null, sites = 0, flinch = 0, twitch = 0;
  for (const s of S) { if (s.rattle > rattle) { rattle = s.rattle; src = s.src; } sites += s.src === "all" ? 8 : 1; if (s.src !== "board" && s.src !== "button") flinch = Math.max(flinch, s.d < 2 ? s.d / 2 : Math.exp(-(s.d - 2) / 6)); }
  for (const w of TWITCH_F) if (w.ids.includes(id)) twitch = Math.max(twitch, wob(f, w.f, 1, 5));
  const phantom = id === 4 ? keys(f, [[526, 0], [546, 1], [605, 1], [640, 0]])[0] : 0;
  const level = id === 3 ? 0.4 + 0.6 * grow(f, 436, 490) : id === 4 ? Math.max(phantom, 0.4) : 0.4;
  return { rattle, src, sites, flinch, twitch, phantom, level, real: false as const };
};

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE HOOK (shot 1, 0-218: BEAN; the queue is queueAt). Values at frame 0 == endAt(4) at 697 (THE LOOP).
 *  startle (0..1 THE FRAME-0 POSE: eyes wide, brows up, "o" mouth, hair up, his RIGHT arm flung OUT at his side (open palm, fingers
 *  together), body jolted: 1 at 0, eased out 4-12), slap (0..1 his LEFT palm FLAT on his LEFT chest POCKET, elbow out: frame 0, again on
 *  "felt" 74-110 and on his queue hit QUEUE_HIT[0] 158-176), draw (0..1 the PHONE out of the pocket in his LEFT hand to chest-to-chin height:
 *  8-20, held, back into the pocket 50-62; again 192-218 checking with the queue), look (0..1 he frowns down at the screen 16-34), show (0..1
 *  he turns the screen to the LENS 30-36 ON "buzz" 34: the "0" + an empty bubble; back 48-52), deadpan (0..1 "right?" 86: a flat
 *  half-lidded stare at the lens, brows flat, mouth a flat line 84-120), pump (-1..1 the breathing idle: cycSin, loop-safe). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { startle: 0, slap: 0, draw: 0, look: 0, show: 0, deadpan: 0, pump: 0 };
  if (id !== 1) return Z;
  const startle = 1 - ramp(T(f), T(4), T(8)), q = QUEUE_HIT[0];
  const slap = Math.max(startle, keys(f, [[72, 0], [75, 1], [110, 1], [120, 0]])[0], keys(f, [[q - 1, 0], [q + 2, 1], [q + 14, 1], [q + 20, 0]])[0]);
  return {
    startle, slap, draw: Math.max(keys(f, [[8, 0], [20, 1], [50, 1], [62, 0]])[0], keys(f, [[190, 0], [200, 1]])[0]),
    look: keys(f, [[16, 0], [22, 1], [30, 1], [34, 0]])[0], show: keys(f, [[30, 0], [36, 1], [48, 1], [52, 0]])[0],
    deadpan: keys(f, [[84, 0], [88, 1], [112, 1], [120, 0]])[0], pump: cycSin(f),
  };
};
/** THE QUEUE (STOP; shots 1, 3, 4): QUEUE_N beans in a line, queue[0] = BEAN (cast draws him from hookAt / turnAt / memeAt / endAt), 1..8 =
 *  the phone-beans, READER_I = THE READER (the 10th: a paper book, never a phone). QUEUE_HIT[i] = bean i's phantom (THE WAVE 158-184, one
 *  after another down the line: "feel fake phone buzzes"). */
export const QUEUE_N = 10, READER_I = 9;
export const QUEUE_HIT = [158, 161, 164, 167, 170, 173, 177, 180, 184, -1];
/** bean i (1..9) at (id, t): flinch (envelope at its hit: a jolt), slap (0..1 its palm FLAT on its own chest pocket), rattle (rattleEnv at
 *  its hit: fx buzz lines at its pocket; AUDIO a softer, slightly detuned copy of the rattle per bean), scroll (0..1 its phone OUT in hand at
 *  chest-to-chin height, staring at it: 1 the check 192-218 (nothing there), shot 3 all scrolling, shot 4 scrolling until the loop puts them
 *  away 662-686), page (envelope: THE READER turns a page ON "buzzes" 184), smug (0..1 the reader's tiny glance over the book 188-210), sway
 *  (-1..1 a loop-safe idle). Loop rule: at 697 == at 0 (phones pocketed, sway). */
export const queueAt = (id: number, t: number, i: number) => {
  const f = t * FPS, h = QUEUE_HIT[i] ?? -1, sway = cycSin(f, 1, i * 0.13);
  const Z = { flinch: 0, slap: 0, rattle: 0, scroll: 0, page: 0, smug: 0, sway };
  if (id === 2) return Z;
  if (id === 1) {
    if (i === READER_I) return { ...Z, page: wob(f, 184, 1, 6), smug: keys(f, [[188, 0], [192, 1], [204, 1], [210, 0]])[0] };
    return { ...Z, flinch: h < 0 ? 0 : wob(f, h + 1, 1, 6), slap: h < 0 ? 0 : keys(f, [[h, 0], [h + 2, 1], [h + 12, 1], [h + 18, 0]])[0], rattle: h < 0 ? 0 : rattleEnv(f - h), scroll: keys(f, [[190 + 1.5 * i, 0], [199 + 1.5 * i, 1]])[0] };
  }
  if (i === READER_I) return Z;
  return { ...Z, scroll: id === 3 ? 1 : 1 - ramp(T(f), T(662 + 2 * i), T(14)) };
};
/** THE "9/10" ARRIVAL BOARD on the bus-stop pole (shot 1; body draws it): on (0..1.12 the board's digits pop in 126-132: after the camera
 *  lands 124, ON "nine" 128; held to the cut), nine (envelope 128: the "9" punches), ten (envelope 142: the "/10" punches). Dark (a plain
 *  amber dot-matrix bus glyph) otherwise. */
export const countAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { on: 0, nine: 0, ten: 0 };
  return { on: f < 126 ? 0 : keys(f, [[126, 0], [130, 1.12], [133, 1]])[0], nine: wob(f, 128, 1, 6), ten: wob(f, 142, 1, 6) };
};
/** THE MESSAGE CONTROL ROOM (shot 2, local to HEAD; body draws the lamp / board / bell / button from it; cast the worker).
 *  stare (0..1 the worker stares up at the dark "NEW MESSAGE?" lamp, desperate, drumming his fingers on the console 218-247), beg (0..1
 *  "message" 247: his palms pressed together at his CHIN, begging, leaning toward the lamp, eyes huge 247-288), sweat (0..1 sweat drops),
 *  twitch (envelope 312: the ARM SPOT on the body-map board sparks), bell (-1..1 THE TINY BELL's swing 312-336: a damped ring), whip (0..1 his
 *  head + eyes whip to the board 313-318, eyes POP), wind (0..1 BOTH FISTS raised high, OUT at his sides above his head 318-328), slam
 *  (envelope 330: the fists come DOWN ON the button: never at his belly: the button top is at his CHEST behind the console), press (0..1 the
 *  button cap sinks 328-331, springs back 340-352), lamp (0..1 the "NEW MESSAGE?" lamp: dark until the slam, then ON with a 3 Hz two-drawing
 *  flash 330-372: 0.55 / 1), shake (envelope 330: the room jolt + camera kick), cheer (0..1 both open palms UP and OUT at his sides, a
 *  triumphant grin 346-372). */
export const ctrlAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { stare: 0, beg: 0, sweat: 0, twitch: 0, bell: 0, whip: 0, wind: 0, slam: 0, press: 0, lamp: 0, shake: 0, cheer: 0 };
  if (id !== 2) return Z;
  return {
    stare: 1 - ramp(T(f), T(313), T(4)), beg: keys(f, [[245, 0], [251, 1], [280, 1], [290, 0]])[0], sweat: ramp(T(f), T(235), T(20)),
    twitch: wob(f, 312, 1, 6), bell: f < 312 ? 0 : Math.exp(-(f - 312) / 9) * Math.sin((f - 312) * 1.4), whip: keys(f, [[313, 0], [317, 1]])[0],
    wind: keys(f, [[318, 0], [325, 1], [328, 1], [330, 0]])[0], slam: wob(f, 330, 1, 7), press: keys(f, [[328, 0], [331, 1], [340, 1], [352, 0]])[0],
    lamp: f < 330 ? 0 : 0.55 + 0.45 * beat2(T(f), T(330), T(372), 3), shake: wob(f, 330, 1, 5), cheer: ramp(T(f), T(346), T(8)),
  };
};
/** THE CLOUD over the low sun (STOP, all shots; sets draws it in the sky between the camera and the sun disc; world dims the disc by it):
 *  cover (0..1 how much of the sun disc it hides), slide (the cloud centre's offset from the sun disc in disc diameters along the sky,
 *  - = left of the sun, + = right). Shot 1 + frame 0: OFF-FRAME, well left of the sun (slide -3). Shot 3: it drifts in 372-396 and
 *  swallows the sun ON "Now" 387 (cover 1 by 396). Shot 4: over the sun until THE LOOP, then slides OFF to the right 662-684 (cover 0). The
 *  cloud never sits in C1hook's frame (the 697 -> 0 jump in slide is off-screen). */
export const cloudAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 3) { const s = keys(f, [[372, -1.4], [396, 0]])[0]; return { cover: clamp01(1 - Math.abs(s) / 1.1), slide: s }; }
  if (id === 4) { const s = keys(f, [[662, 0], [686, 1.8]])[0]; return { cover: clamp01(1 - Math.abs(s) / 1.1), slide: s }; }
  return { cover: 0, slide: -3 };
};
/** THE STREETLAMP (STOP; body draws its bulb, lightfx its glow + pool): on (0..1): off in 1; flickers on 393-402 (two-drawing 0.3 / 1, then
 *  1) in 3; on in 4 until THE LOOP: flickers off 668-676 -> 0 (697 == 0). */
export const lampAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 3) return { on: f < 393 ? 0 : f < 402 ? 0.3 + 0.7 * beat2(T(f), T(393), T(402), 3) : 1 };
  if (id === 4) return { on: f < 668 ? 1 : f < 676 ? 0.7 * beat2(T(f), T(668), T(676), 3) : 0 };
  return { on: 0 };
};
/** THE PHONE (cast draws it on BEAN's card; lightfx its glow on his face). hand (0..1 0 = in the CHEST POCKET (its top edge peeking out),
 *  1 = in his LEFT hand at chest-to-chin height on his left side), screen ("dark" | "zero" = a big "0" + an EMPTY bubble outline (nothing
 *  came) | "feed" = generic scrolling cartoon bubbles "…" / hearts / smileys, NO real app UI), glow (0..1 the screen's light on his face:
 *  weak in daylight, STRONG blue in dusk), toLens (0..1 the screen turned to the lens: hookAt.show), pocketGlow (0..1 shot 4: the screen still
 *  on INSIDE the pocket: a soft blue glow out of the pocket top, sleeping 662-686). Never in a trouser pocket, never at the hip. */
export const phoneAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 1) { const H = hookAt(id, t); return { hand: H.draw, screen: "zero" as "dark" | "zero" | "feed", glow: 0.25 * H.draw, toLens: H.show, pocketGlow: 0 }; }
  if (id === 3) { const d = ramp(T(f), T(387), T(18)); return { hand: 1, screen: "feed" as const, glow: 0.35 + 0.65 * d, toLens: 0, pocketGlow: 0 }; }
  if (id === 4) return { hand: 0, screen: "feed" as const, glow: 0, toLens: 0, pocketGlow: 0.7 * (1 - ramp(T(f), T(662), T(24))) };
  return { hand: 0, screen: "dark" as const, glow: 0, toLens: 0, pocketGlow: 0 };
};
/** THE TURN + THE TWIST (shot 3, the bus stop). dusk (0..1 = the LOOK ramp 387-405), scroll (0..1 the thumb-scroll idle: the screen feed
 *  slides on cyc), burger (0..1 his half-eaten ROUND BURGER in his RIGHT hand at chest height, out at his side: 1 all shot), gauge (0..1.04
 *  THE SCREEN-TIME GAUGE's needle on the shelter's ad panel: 0.18 (green) -> climbs from "more" 436 -> SLAMS into the RED on "phone" 456 with
 *  an overshoot, held, trembling), glue (0..1 the phone creeps closer to his chin 446-458: never over his face; his eyes locked on it), jitter
 *  (0..1 = buzzAt.flinch: he jolts at each phantom 476-506, glancing at the site). */
export const turnAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { dusk: id === 4 ? 1 : 0, scroll: 0, burger: id === 4 ? 1 : 0, gauge: 0, glue: 0, jitter: 0 };
  if (id !== 3) return Z;
  return {
    dusk: ramp(T(f), T(387), T(18)), scroll: cyc(f, 2), burger: 1, gauge: keys(f, [[436, 0.18], [450, 0.72], [456, 1.04], [461, 0.96], [466, 1]])[0],
    glue: keys(f, [[446, 0], [458, 1]])[0], jitter: buzzAt(id, t).flinch,
  };
};
/** THE MEME "THE BURGER CALL" (shot 4, 539-605; see the header). meme (0..1 on 539, off 605-613), eyes (0..1 round SAUCER eyes, whites
 *  huge), pupils (0..1 PINNED: tiny dots), dart (-1 / +1 the pupils dart left / right: a 4-frame two-drawing, never a strobe), sweat (0..1 a
 *  sweat bead at his temple), ear (0..1 his RIGHT hand lifts the buzzing burger from chest height OUT and UP to his RIGHT ear 556-566, held to
 *  650: the arm stays on his right side, never across his face), hello (0..1 the small round "hello?" mouth ON "texts" 572-590, dead
 *  serious), phantom (= buzzAt.phantom: the chat bubbles). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { meme: 0, eyes: 0, pupils: 0, dart: 0, sweat: 0, ear: 0, hello: 0, phantom: 0 };
  const meme = ramp(T(f), T(539), T(3)) * (1 - ramp(T(f), T(605), T(8)));
  return {
    meme, eyes: meme, pupils: meme, dart: meme * (Math.floor((f - 539) / 4) % 2 ? 1 : -1), sweat: ramp(T(f), T(545), T(10)) * (1 - ramp(T(f), T(612), T(10))),
    ear: keys(f, [[556, 0], [566, 1], [650, 1], [656, 0.75]])[0], hello: keys(f, [[570, 0], [573, 1], [590, 1], [598, 0]])[0], phantom: buzzAt(id, t).phantom,
  };
};
/** FOLLOW + THE LOOP (shot 4, the bus stop; "dusk" -> "golden" 662-686). sign (0..1.06 the FOLLOW sign in his LEFT fist, high beside his
 *  head screen-right: it rises 606-614 (after the glide lands 606), held; 0 from 662), grin (0..1 a proud grin 608-652, the burger still at
 *  his ear), wink (envelope 647 "facts"), poof (0..1 the sign shrinks into puffs 656-662: the WHOLE sign + pole scale uniformly), steal (0..1
 *  A PIGEON swoops off the pole, takes the burger out of his hand at ear height 652-656 and flies off screen-right with it by 670; cast may
 *  simplify to the burger poofing with the sign), host (0..1 he settles to neutral, arms hanging OUT at his sides 668-686), twitch (envelope
 *  688: a tiny spark on his LEFT upper arm = buzzAt.twitch), flinch (0..1 690-697 -> the frame-0 pose: = hookAt.startle / slap at 0).
 *  THE LOOP rule: at 697 every value equals hookAt / buzzAt at 0 and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, wink: 0, poof: 0, steal: 0, host: 0, twitch: 0, flinch: 0 };
  if (id !== 4) return Z;
  return {
    sign: f < 606 || f >= 662 ? 0 : keys(f, [[606, 0], [611, 1.06], [614, 1]])[0], grin: ramp(T(f), T(608), T(6)) * (1 - ramp(T(f), T(652), T(10))), wink: wob(f, 647, 1, 7),
    poof: ramp(T(f), T(656), T(6)), steal: keys(f, [[652, 0], [670, 1]])[0], host: keys(f, [[668, 0], [686, 1]])[0], twitch: wob(f, 688, 1, 5),
    flinch: keys(f, [[690, 0], [697, 1]])[0],
  };
};
// ---------------- BEAN's BODY CONTRACT (the glow / earworm BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (cast_rl_limb rlArm + cast_tn_hand: one renderer, one
 *  sleeve, one skin tone, one ink weight, one finger-level hand set; the forearm ALWAYS drawn from the sleeve to the hand). */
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
 *  the middle knuckle raised. There is NO POINT in this short. Every hand is OPEN (four fingers together: the startled fling, the pocket
 *  SLAP, the begging palms, the cheer), a GRIP (the phone, the burger, the book, the FOLLOW pole) or a FIST (the worker's slam). NO hand at
 *  the crotch, lap or hip-front; the phone + the burger + every grip at CHEST height or above. Every twist through edge-on goes through cast.ts
 *  `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions: no flips). Arms never
 *  tangle, cross the chest or cross a face (each hand on its own side: the LEFT hand owns the LEFT chest pocket + the phone + the FOLLOW
 *  pole; the RIGHT hand owns the burger + the startled fling). */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;
/** BEAN's SHIRT CHEST POCKET (head-free card-local offset in metres from his soles, on his LEFT chest = screen-right in the front cameras):
 *  the phone's home + the frame-0 slap target + fx's "pocket" buzz site. The pocket mouth is at y POCKET_OFF[1] + 0.04. */
export const POCKET_OFF: V3 = [0.085, 0.9, 0.07];
/** his LEFT UPPER ARM's twitch spot (card-local offset from his soles at rest: the outside of the upper arm, mid-way): fx "arm" site */
export const ARM_TWITCH_OFF: V3 = [0.2, 0.9, 0.02];

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE BUS STOP (local to STOP; shots 1, 3, 4). A city pavement at golden hour (the pavement top GROUND_Y; the road ROAD_Y lower beyond
 *  the kerb at KERB_X (screen-right); the street runs straight down -z into the distance: buildings both sides, trees, the far end + THE LOW
 *  SUN (STOP_SUN_BEARING / EL: at the far end of the street, a little right of the vanishing point: backlight, long shadows toward the lens)).
 *  BEAN STANDS at BEAN_L facing +z, FIRST in THE QUEUE (QUEUE_L[i], receding down the pavement; QUEUE_L[0] = BEAN_L). THE SHELTER (screen-
 *  left of the queue): its back wall along z at SHELTER_X0, its open front edge at SHELTER_X1, from SHELTER_Z0 (far) to SHELTER_Z1 (near),
 *  roof SHELTER_H, a bench along the back wall; its NEAR END PANEL faces the lens: THE AD PANEL (AD_C, AD_W x AD_H) = THE SCREEN-TIME GAUGE
 *  (GAUGE_C, GAUGE_R: body). THE BUS-STOP POLE (BUS_POLE_L, kerb side behind-right of BEAN): the round flag (BUS_FLAG_C, BUS_FLAG_R) on top,
 *  THE "9/10" ARRIVAL BOARD (BOARD9_C, BOARD9_W x BOARD9_H, facing +z: body). THE STREETLAMP (STREETLAMP_L: the post on the kerb, its head
 *  LAMP_HEAD over the pavement: the visible cause of the dusk light). THE PIGEONS (PIGEON_L: on the flag + the board top: cast). */
export const KERB_X = 1.3, ROAD_Y = -0.14;
export const BEAN_L: V3 = [0, GROUND_Y, 0];
/** (kit compat) the hook spot = BEAN_L */
export const BEAN_HOOK_L: V3 = BEAN_L;
// (QA fix A1/A2/A4/A5) THE QUEUE restaged: a 3 m gap behind BEAN (nobody stands at his arm line), zig-zagging down the pavement 0.8 m
// apart (cast_bz_chars draws the queue only from 98 in shot 1 + never in shot 4: no stray body / hand peeks round BEAN in the hook, the
// meme close-up or the loop, and 696 == 0 exactly); C1queue looks DOWN the
// line from high front-right so every head stands clear above the one in front. THE READER stands FIRST behind BEAN (big + clear in C1queue:
// calmly reading while the whole line behind him buzzes). Shot 3 (hard cuts both sides) uses QUEUE_L3: 5 m back on
// C3use's sight line (hidden behind BEAN there), small + well clear of BEAN's burger hand in C3turn.
export const QUEUE_L: V3[] = [[0, GROUND_Y, 0], [-0.39, GROUND_Y, -3.8], [-0.74, GROUND_Y, -4.6], [-0.61, GROUND_Y, -5.4], [-0.92, GROUND_Y, -6.2],
  [-0.83, GROUND_Y, -7.0], [-1.12, GROUND_Y, -7.8], [-1.0, GROUND_Y, -8.6], [-1.3, GROUND_Y, -9.4], /* THE READER: first behind BEAN */ [-0.45, GROUND_Y, -3.0]];
export const QUEUE_L3: V3[] = [[0, GROUND_Y, 0], [-0.47, GROUND_Y, -5.0], [-0.46, GROUND_Y, -5.8], [-0.68, GROUND_Y, -6.6], [-0.55, GROUND_Y, -7.4],
  [-0.82, GROUND_Y, -8.2], [-0.69, GROUND_Y, -9.0], [-0.96, GROUND_Y, -9.8], [-0.83, GROUND_Y, -10.6], [-1.1, GROUND_Y, -11.4]];
export const SHELTER_X0 = -2.1, SHELTER_X1 = -1.0, SHELTER_Z0 = -6.6, SHELTER_Z1 = -1.5, SHELTER_H = 2.45;
export const AD_C: V3 = [-1.55, 1.35, SHELTER_Z1 + 0.04], AD_W = 0.95, AD_H = 1.4;
/** (cam pass) = body's REAL dial hub (AD_C + (0, -0.20, +0.045), radius 0.30) */
export const GAUGE_C: V3 = [AD_C[0], AD_C[1] - 0.2, AD_C[2] + 0.045], GAUGE_R = 0.3;
// (cam pass) the pole moved to the kerb edge (x 1.15) and the streetlamp post onto the pavement (x 1.15 < KERB_X) with its head out over the
// road (x 1.65): both clear C1hook's hook band; the lamp head + bulb stay in C3turn's frame (the cause of the light change)
export const BUS_POLE_L: V3 = [1.15, GROUND_Y, -0.85], BUS_FLAG_C: V3 = [1.15, 2.6, -0.85], BUS_FLAG_R = 0.24;
export const BOARD9_C: V3 = [1.15, 2.02, -0.8], BOARD9_W = 0.7, BOARD9_H = 0.42;
export const STREETLAMP_L: V3 = [1.15, GROUND_Y, -3.8], LAMP_HEAD: V3 = [1.65, 4.0, -3.8];
export const PIGEON_L: V3[] = [[0.95, BUS_FLAG_C[1] + BUS_FLAG_R, -0.85], [0.78, BOARD9_C[1] + BOARD9_H / 2, -0.8], [1.12, BOARD9_C[1] + BOARD9_H / 2, -0.8]];
export const STOP_SUN_BEARING = 284, STOP_SUN_EL = 8;

/** THE MESSAGE CONTROL ROOM (local to HEAD; shot 2): a cosy round control room inside his skull (floor GROUND_Y, x HD_X0..HD_X1, back
 *  wall HD_BACK_Z, front wall HD_FRONT_Z behind every camera, a domed ceiling peaking at HD_CEIL). THE TWO EYE WINDOWS (round, brass-rimmed)
 *  high in the back wall (EYE_WIN_C, EYE_WIN_D across): outside, the bus stop street (blurred, warm) + the LOW SUN (HEAD_SUN_BEARING / EL: a
 *  backlight) = a visible source (+ the monitors' cool glow + a hanging bulb HEAD_BULB). THE "NEW MESSAGE?" LAMP (MSG_LAMP_C, radius
 *  MSG_LAMP_R: a big glass dome lamp on a wall bracket, back-left) + its LABEL plate (MSG_LABEL_C, MSG_LABEL_W x MSG_LABEL_H: "NEW MESSAGE?").
 *  THE BODY-MAP BOARD (BOARD_C, BOARD_W x BOARD_H, back-right): BEAN's front outline in little bulbs; THE ARM SPOT (ARM_SPOT on the map's
 *  upper arm) sparks on "twitch"; THE TINY BELL (BELL_C) above the board, wired to the spot. THE MONITORS (MON_C, MON_W x MON_H) on the back wall
 *  between. THE CONSOLE (CONSOLE_L its front-centre foot, CONSOLE_W x CONSOLE_D x CONSOLE_H) with THE BIG BUZZ! BUTTON (BUZZ_BTN_C its cap
 *  top, BUZZ_BTN_R, tilted BUZZ_BTN_TILT toward the lens) + the "BUZZ!" plate on the console front (BUZZ_PLATE_C, BUZZ_PLATE_W x H). THE
 *  WORKER (WORKER_L, WORKER_SC) stands BEHIND the console facing the lens (the console hides him below the chest). */
export const HD_X0 = -2.4, HD_X1 = 2.4, HD_BACK_Z = -2.0, HD_FRONT_Z = 4.6, HD_CEIL = 3.6;
export const EYE_WIN_C: [V3, V3] = [[-1.6, 2.45, HD_BACK_Z], [1.6, 2.45, HD_BACK_Z]], EYE_WIN_D = 0.8;
export const MSG_LAMP_C: V3 = [-0.75, 2.05, -1.72], MSG_LAMP_R = 0.3;
/** (cam pass) = body's two-line plate (body_bzctrl MSG_PLATE) */
export const MSG_LABEL_C: V3 = [-0.8, 1.41, HD_BACK_Z + 0.08], MSG_LABEL_W = 1.2, MSG_LABEL_H = 0.46;
export const BOARD_C: V3 = [0.95, 1.5, HD_BACK_Z + 0.06], BOARD_W = 0.85, BOARD_H = 1.15;
export const ARM_SPOT: V3 = [BOARD_C[0] - 0.2, BOARD_C[1] + 0.2, BOARD_C[2] + 0.03];
export const BELL_C: V3 = [0.75, 2.24, HD_BACK_Z + 0.15], BELL_R = 0.07;
export const MON_C: V3 = [0.1, 1.9, HD_BACK_Z + 0.06], MON_W = 0.7, MON_H = 0.5;
export const CONSOLE_L: V3 = [0, GROUND_Y, -0.3], CONSOLE_W = 1.7, CONSOLE_D = 0.55, CONSOLE_H = 0.8;
export const BUZZ_BTN_C: V3 = [0.05, 0.9, -0.45], BUZZ_BTN_R = 0.17, BUZZ_BTN_TILT = 0.9;
/** (cam pass) = body's plate (body_bzctrl PLATE); the console has a recessed button bay (x -0.3..0.4, z -0.525..-0.125, floor y 0.62) */
export const BUZZ_PLATE_C: V3 = [0.05, 0.42, CONSOLE_L[2] + CONSOLE_D / 2 + 0.012], BUZZ_PLATE_W = 0.92, BUZZ_PLATE_H = 0.36;
export const WORKER_L: V3 = [0.05, GROUND_Y, -0.82], WORKER_SC = 0.72;
export const HEAD_BULB: V3 = [-1.6, 2.85, 0.5];
export const HEAD_SUN_BEARING = 270, HEAD_SUN_EL = 8;

// ---------------- soles (world) ----------------
const St = (x: number, y: number, z: number): V3 => at(STOP, x, y, z);
const Hd = (x: number, y: number, z: number): V3 => at(HEAD, x, y, z);
/** BEAN's SOLES (world): BEAN_L standing in every bus-stop shot (he never walks). Shot 2 has no BEAN (returns BEAN_L). */
export const beanSoles = (_id: number, _t: number): V3 => St(...BEAN_L);
/** queue bean i's soles (world; i 0 = BEAN) */
export const queueSoles = (id: number, _t: number, i: number): V3 => St(...(id === 3 ? QUEUE_L3 : QUEUE_L)[i]);
/** THE WORKER's soles (world, shot 2): behind the console */
export const workerSoles = (_id: number, _t: number): V3 => Hd(...WORKER_L);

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
/** "Phantom Buzz"'s things. BEAN: a SKY-BLUE short-sleeved button shirt with ONE darker CHEST POCKET on his LEFT chest (cream buttons), navy
 *  trousers (NO visible pockets), red sneakers. THE PHONE: a charcoal rounded slab, NO logo; its screen pale blue (phoneScreen) with a cold
 *  blue glow (phoneGlow). THE BUZZ LINES: hot yellow zigzags with a thick ink edge (buzz / buzzHi). THE CHAT BUBBLES: white with a thick ink
 *  edge, "…" dots in ink, a pink heart, a yellow smiley (bubble / bubbleInk / heart / smiley). THE BURGER: round, a golden sesame bun, a
 *  brown patty, a green lettuce frill, a yellow cheese corner. THE BUS STOP: warm grey pavement slabs, a pale kerb, a dark blue-grey road,
 *  the shelter's teal frame + pale glass + a cream AD PANEL (the gauge: green -> yellow -> red arc, an ink needle), the pole grey + a red
 *  round flag, the "9/10" board dark with AMBER digits, the streetlamp dark green + a warm bulb, brick + cream buildings, plane trees, the
 *  CLOUD lilac-white with a gold rim while it hides the sun. THE CONTROL ROOM: teal-navy quilted walls (cosy, never anatomical), a honey
 *  wood console, a cherry-red BUZZ! cap with white lettering, the "NEW MESSAGE?" lamp a big glass dome (dark grey -> hot red-orange when
 *  lit), the body-map board cream with ink outline + amber bulbs, a brass bell, the monitors cool cyan, THE WORKER in a mint jumpsuit + a
 *  red headset. The pigeons blue-grey with a green-purple neck sheen. The FOLLOW sign = the pink pill. */
export const BZ_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", shirt: "#6ab4ec", shirtDk: "#3a84c0", pocket: "#4a94d0", button: "#fff4dc",
  trouser: "#2c3a6a", shoe: "#e0403a", ink: "#241726",
  phone: "#2a2a34", phoneEdge: "#4a4a58", phoneScreen: "#d8f0ff", phoneGlow: "#7ac8ff", zero: "#8a94a8",
  buzz: "#ffd23a", buzzHi: "#fff6b0", spark: "#fffbe0", bubble: "#ffffff", bubbleInk: "#241726", heart: "#ff4a6a", smiley: "#ffd23a",
  bun: "#e8a050", bunHi: "#f8cc80", sesame: "#fff4dc", patty: "#6a3a2a", lettuce: "#7cc04a", cheese: "#ffc83a",
  pave: "#cdbcac", paveDk: "#9a8a80", kerb: "#e8e0d4", road: "#4a4a5c", roadLine: "#f4ecd8", shelter: "#2aa8a0", shelterDk: "#1a7a74",
  glass: "#cfe6ff", ad: "#fff4dc", gaugeGreen: "#4ad86a", gaugeYellow: "#ffd23a", gaugeRed: "#e0242a", needle: "#241726",
  pole: "#8a94a8", flag: "#e0303a", flagText: "#ffffff", board9: "#1a1424", digit: "#ffb83a", digitGlow: "#ffd27a",
  lampPost: "#2a5a4a", lampBulb: "#fff0b0", lampPool: "#ffc870", brick: "#c86a4a", cream: "#f4e4c8", tree: "#3e8a3a", treeHi: "#7cc04a",
  sky: "#ffc890", sun: "#ffd890", cloud: "#f4e8f4", cloudDk: "#b8a8d0", cloudRim: "#ffd27a", dusk: "#4a5a9a",
  ctrlWall: "#2e5a6a", ctrlWallDk: "#1e3a4a", ctrlFloor: "#5a4a6a", console: "#c8945a", consoleDk: "#8a5a32", btn: "#e8242a", btnText: "#ffffff",
  msgLamp: "#5a5060", msgLampOn: "#ff6a3a", label: "#fff4dc", labelInk: "#241726", boardBg: "#fff4dc", bulbOff: "#8a7a5a", bulbOn: "#ffd23a",
  bell: "#d8a83a", bellDk: "#8a6a2a", monitor: "#0e2a3a", monitorHi: "#7af0ff", brass: "#d8a83a",
  jumpsuit: "#5ad8a8", jumpsuitDk: "#2a9a78", headset: "#e0303a", headsetDk: "#9a1a2a",
  pigeon: "#9aa0b8", pigeonDk: "#6a7088", pigeonNeck: "#6ac0a0", beak: "#e8a050", book: "#c8402a", page: "#fffaf0", cardigan: "#c89a5a",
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
// your 0 phone 8 didn't 17 just 26 BUZZ 34 | (glide 50-70) but 64 you 69 FELT 74 it 82 RIGHT 86 | (pull back 98-124) almost 116 NINE 128
// out 135 of 139 TEN 142 people 149 FEEL 161 fake 168 phone 176 BUZZES 184 | your 218 (HARD CUT, THE CONTROL ROOM) brain 225 wants 233 that
// 241 MESSAGE 247 so 258 badly 264 | (glide 268-290) it 283 turns 287 any 296 tiny 303 TWITCH 312 into 321 a 328 BUZZ 330 | [THE PAUSE
// 344-387; HARD CUT 372 THE TURN] NOW 387 the 394 weird 397 part 404 | (glide 422-440) the 430 MORE 436 you 442 USE 446 your 451 PHONE 456
// the 476 more 481 it 487 HAPPENS 490 | your 522 (HARD CUT, THE PEAK) brain 528 is 536 LITERALLY 539 HALLUCINATING 551 TEXTS 572 | (glide
// 588-606) FOLLOW 606 for 617 more 622 weird 629 body 639 FACTS 647 | THE LOOP glide 664-688 -> C1hook.
// ---- shot 1: THE HOOK + THE QUEUE (the bus stop at golden hour; BEAN at BEAN_L; the queue behind him down the pavement; the shelter
// screen-left, the pole + the road screen-right; the watermark corner = plain sky / building) ----
// C1hook: frame 0 + THE LOOP's landing: BEAN BIG + WHOLE (hair top + every buzz line below HOOK_CLEAR_Y .37, soles above the bottom edge),
// centred, his flung RIGHT hand + the slapping LEFT elbow inside the frame; the sun disc OFF-frame (right), the cloud off-frame
const C1hook = (f: number) => K(f, St(0.5, 1.25, 3.7), St(0, 1.28, 0), 44);
// C1felt (70-98): knees up, his face ~22 % of the frame: the pocket burst on "felt" 74 + the DEADPAN on "right?" 86
const C1felt = (f: number, d = 0) => K(f, St(0.3, 1.36, 2.3 - 0.0004 * d), St(0.04, 1.25, 0), 40);
// C1queue (124-218): the pull-back reveal: from the front-left looking DOWN THE QUEUE (all 10 whole, BEAN biggest at the front), the
// "9/10" board on the pole readable (>= 6 %), THE READER visible at the back, THE LOW SUN DISC in frame at the end of the street
const C1queue = (f: number, d = 0) => K(f, St(1.1, 4.2, 3.4 + 0.0004 * d), St(-0.6, -0.3, -5.0), 56);
// ---- shot 2: THE MESSAGE CONTROL ROOM ----
// C2lamp (218-268): the worker behind his console staring UP at the dark "NEW MESSAGE?" lamp (label >= 6 % on "message" 247), his face whole
const C2lamp = (f: number, d = 0) => K(f, Hd(-0.35, 2.0, 2.2 - 0.0004 * d), Hd(-0.4, 1.45, -1.5), 50);
// C2board (290-372): the worker + THE BUTTON ("BUZZ!" >= 6 % on 330) + THE BODY-MAP BOARD + the arm spot + THE TINY BELL in one frame
const C2board = (f: number, d = 0) => K(f, Hd(0, 2.0, 2.9 - 0.0004 * d), Hd(0, 1.05, -1.4), 56);
// ---- shot 3: THE TURN + THE TWIST (the bus stop) ----
// C3turn (372-422): a low angle: BEAN (phone at his chin, burger in his right hand) + THE LOW SUN DISC + THE CLOUD sliding over it + THE
// STREETLAMP head, the cause + the effect in ONE frame; the sun never behind his head
const C3turn = (f: number, d = 0) => K(f, St(-1.0, 2.0, 3.4 - 0.0004 * d), St(1.0, 1.2, -3.6), 56);
// C3use (440-522): BEAN blue-lit + THE SCREEN-TIME GAUGE on the shelter's ad panel behind him screen-left (readable on 446-456); room round
// him for the phantom bursts (476-506)
const C3use = (f: number, d = 0) => K(f, St(0.3, 1.35, 3.4 - 0.0004 * d), St(-0.85, 1.15, -1.5), 50);
// ---- shot 4: THE PEAK + FOLLOW + THE LOOP (the bus stop at dusk) ----
// C4meme (522-588): THE BURGER CALL: his head ~40 % of the frame, never cropped; room for the burger at his RIGHT ear (screen-left) + the
// bubbles; >= 2 pigeons with bubbles in frame (the pole screen-right)
const C4meme = (f: number, d = 0) => K(f, St(0.15, 1.38, 2.5 - 0.0004 * d), St(-0.12, 1.2, 0), 40);
// C4follow (606-664): BEAN + the FOLLOW sign beside his head screen-right (the burger still at his ear screen-left)
const C4follow = (f: number, d = 0) => K(f, St(0.2, 1.3, 3.1 - 0.0004 * d), St(0.2, 1.25, 0), 46);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(52), C1felt(72), C1felt(98, 26), C1queue(124), C1queue(218, 94)],
  2: [C2lamp(218), C2lamp(268, 50), C2board(290), C2board(372, 82)],
  3: [C3turn(372), C3turn(422, 50), C3use(440), C3use(522, 82)],
  4: [C4meme(522), C4meme(588, 66), C4follow(606), C4follow(664, 58), C1hook(688), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (THE SLAM 330, the swarm 490). Never at the loop. */
const KICKS: [number, number][] = [[330, 0.0016], [490, 0.0008]];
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
// (696 == 0); steps only on the cuts. The close-ups a touch more.
const DOFK: [number, number][] = [[0, 0.025], [52, 0.025], [72, 0.03], [98, 0.03], [124, 0.022], [217, 0.022], [218, 0.03], [371, 0.03],
  [372, 0.025], [422, 0.025], [440, 0.03], [521, 0.03], [522, 0.04], [588, 0.04], [606, 0.03], [664, 0.03], [688, 0.025], [TOTAL, 0.025]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
