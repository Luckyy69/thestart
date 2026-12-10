// "Muscle Rumble" (THE MUSCLE SOUND, the mechanomyogram): Bean Stories short, timed to ~/rumble-short/voice/words.json (85 words, last word
// "facts." ends 37.13 s = frame 1114; voice.wav 37.20 s; TWO TRY-IT PAUSES are already in the voice: 3.0 s after "fist." (~189/197-308) and
// 1.0 s after "Squeeze harder..." (~845-876)).
// TOTAL 1147 frames (38.23 s) = voice + a ~1.1 s loop tail (BEAN lowers the FOLLOW sign, flexes his arm and presses his ear to it = frame 0).
// THE FACT (SCRIPT.md): contracting muscle VIBRATES (the mechanomyogram; Grimaldi 1665, Wollaston 1810: "like distant carriages", ~20-30 /s;
// Orizio 1993, Barry 1987): thousands of fibres in motor units twitch OUT OF STEP and shake the muscle at ~5-100 Hz (most energy ~10-25 Hz).
// A thumb in the ear blocks outside noise and CONDUCTS the vibration in (occlusion + bone conduction): you hear a low rumble. THE TWIST: squeeze
// harder = more fibres firing faster = LOUDER; let go = it stops. "You're playing your own muscles."
//
// ===================== THE TRY-IT (lead-owned timing; EVERYONE must respect it) =====================
// THE VIEWER DOES IT. 101-176 BEAN shows the move (thumbs into his ears 119-127, tight fists 166-176). THE PAUSE (PAUSE 197-309) is the
// viewer listening to THEIR OWN muscles: BEAN holds still, eyes closed, listening; a calm, LOW-MOTION frame: no camera move, no idle gags,
// no busy fx (only very subtle, slow concentric rumble rings by his fists + ears: hookAt.hum), NO CAPTIONS (CAP_OFF), a near-silent sound bed
// (audio). 309 "Hear that rumble?": his eyes POP open. The second pause (PAUSE2 845-877, "Squeeze harder..."): tension, the meter climbs.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact in line one ("Your muscles make a sound."), the viewer TRIES IT (101-309), climbing to ONE twist: squeeze harder =
//   LOUDER, let go = GONE: "You're playing your own muscles."
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("sound" 27, "fist" 176, "rumble" 321, "fibres" 440, "twitching" 491,
//   "twenty" 585, "notice" 661, "straight" 738, "louder" 888, "gone" 967, "playing" 1006): glides >= 18 frames, eased, never a whip + 6 HARD
//   CUTS (397 "A muscle" THE MUSCLE HALL; 548 "Together" THE HUM LAB; 690 "Your thumb" THE EAR CANAL; 769 "Now the weird part" THE STAGE; 999
//   "You're playing" THE MEME (in); 1060 "Follow" (meme out)) + THE LOOP (1146 flows into 0). No dissolves.
// 3 LIGHT low sun, long shadows, blue shade, haze: THE GARDEN AT GOLDEN HOUR (hook, try-it, follow) -> THE MUSCLE HALL (a low warm sun through
//   the glowing skin windows) -> THE HUM LAB (a low sun through the window + a desk lamp) -> THE EAR CANAL (the low sun leaking warm round the
//   thumb plug, blue shade deep in, haze) -> **THE TURN "Now the weird part" (769, HARD CUT to the DARK stage): THE SPOTLIGHTS CLUNK ON one by
//   one (771, 774, 777) and the CURTAIN RISES (776-800) on BEAN (look ramp dark -> stage 771-792): cause (the lamps) + effect (the light) in
//   ONE frame** -> "Let go": the stage goes QUIET (stage -> hush 925-950: the side spots dim) -> THE MEME (a full rock-concert blaze, HARD CUT)
//   -> FOLLOW = exactly the hook's golden light (for the loop).
// 4 FACES one feeling per line; THE MEME ONLY at the peak: HARD CUT in at 999 ("You're playing your own muscles"), out on the HARD CUT 1060:
//   BEAN THE ROCK STAR SHREDS HIS OWN FOREARM like a guitar: his flexed left arm is the guitar (its muscle "strings" glow), his right hand
//   strums it at BELLY level, he HEADBANGS (hair whipping), the meme face (wild eyes, tongue out to the side, brows mad), rumble lightning,
//   sparkle pyro, a cheering mini-crowd of tiny bean fans. New: no earlier short used it (shower = a diva SINGING into a shampoo mic, eyes
//   shut, head back; ghost = the see-through hallucination; twonose = the deadpan mugshot; ruler = the swoon; eigengrau = the head lid;
//   swallow = sunglasses; nose = cross-eyes; finger = the x-ray bones). No "rock horns", no single raised finger anywhere.
// Every character GENERIC: BEAN; the fibre crew (tiny generic bean workers in coveralls + hard hats); THE EAR GUARD (a cute cartoon
// ear-shaped night watchman in a cap); the tiny bean fans; a tiny cartoon cricket. No logos, no brands, no platform UI, no real instrument
// brand shapes; the FOLLOW sign is a generic pink pill on a pole.
// Watermark + captions on (Rumble.tsx).
// World units metres. PLACES (separate world offsets):
//   GARDEN = HOME (0,0,0)  THE BACK GARDEN (shots 1 hook + try-it + rumble, 7 follow + the loop): the twonose/ghost garden's HOOK SPOT
//                    (BEAN_L at x 0, the hedge behind, a warm gold sky). BEAN faces +z; cameras at +z.
//   ARM (1000,0,0)   THE MUSCLE HALL inside his forearm (shot 2): fibres = long red-pink STRIPED ROPES running along -z, each hauled by a team
//                    of tiny bean workers (tug-of-war style); glowing skin windows on the left wall (the low sun).
//   LAB (2000,0,0)   THE HUM LAB (shot 3): a cosy listening post: the SEISMOGRAPH drum (the "20 / SEC" plaque), the HEARING RULER on the
//                    back wall (the "you hear" zone + the HUM marker below it), the sleepy EAR GUARD; a window with a low sun.
//   EAR (3000,0,0)   THE EAR CANAL (shot 4): a cutaway tunnel through the head, the THUMB plugging its opening like a cork (bottom-left),
//                    the EARDRUM at its inner end (top-right).
//   STAGE (4000,0,0) THE STAGE (shots 5 turn + squeeze + let go, 6 the meme): a theatre stage: the red CURTAIN, a SPOTLIGHT truss, the
//                    giant VU METER on an amp stack, a footlight edge (the cricket); the pit (the meme's mini-crowd).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1147;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1835200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
/** alias: the garden IS the home place */
export const GARDEN: V3 = HOME;
export const ARM: V3 = [1000, 0, 0];
export const LAB: V3 = [2000, 0, 0];
export const EAR: V3 = [3000, 0, 0];
export const STAGE: V3 = [4000, 0, 0];

/** THE TRY-IT PAUSES (frames, [a, b)): the viewer listens to their own muscles (PAUSE) / squeezes harder (PAUSE2). CAP_OFF = captions hidden. */
export const PAUSE: [number, number] = [197, 309];
export const PAUSE2: [number, number] = [845, 877];
export const CAP_OFF: [number, number] = [204, 309];
/** THE RUMBLE RING period (frames): 1147 = 31 x 37, so a ring cycle of 37 (or 31) frames LOOPS SEAMLESSLY (1146 -> 0). Every periodic idle
 *  motion in the garden must use a period that divides 1147 (31, 37) or be still at both 0 and 1147. */
export const RING_P = 37;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK + THE TRY-IT + THE RUMBLE (the golden garden, BEAN_L; C1hook STILL 0-96 -> glide -> C1demo STILL 126-326 -> glide ->
  //      C1arm STILL 352-397) ----
  your: 0,        // frame 0 = the SCROLL-STOPPER = THE LOOP's landing: BEAN BIG, CENTRED, fully in frame, his LEFT arm FLEXED (upper arm out,
                  //   forearm UP beside his head, a tight fist on top: four fingers curled, the thumb wrapped), his head tilted hard so his left
                  //   EAR presses the forearm, his RIGHT hand cupped behind his right ear (listening), ALARMED (eyes huge, a sideways glance at
                  //   the lens, mouth a wobbly "o"): "my arm is... HUMMING?" Faint rumble rings pulse off the forearm (RING_P)
  muscles: 7,     // "Your MUSCLES (7) make a SOUND (27).": on "sound" a BIGGER rumble ring + he jolts ("!": hair springs, eyes pop wider) 25-31
  sound: 27,
  try: 70,        // "TRY (70) IT (79).": he pulls his head off his arm (40-56), stares at it, baffled (52-66), then turns to the LENS, eyebrows
  it: 79,         //   up, a little "you try" nod (66-84); the flexed arm lowers to his side (82-100)
  put: 101,       // "PUT your THUMBS (111) IN (119) your EARS (127)...": both hands rise beside his head (103-121), the thumbs out, the four fingers
  thumbs: 111,    //   loosely curled; each THUMB pops INTO its ear (119-127, a tiny "plip" squash): THUMBS IN EARS (seen from the front / a 3/4
  in: 119,        //   so the thumb clearly enters the ear hole; never one finger raised)
  ears: 127,
  tight: 168,     // "and make a TIGHT (168) FIST (176).": the four fingers CURL into TIGHT FISTS (166-176, all four together, per joint; the
  fist: 176,      //   index never trails alone, the middle never leads), a squeeze (176: knuckles bulge, a little grimace) -> a calm squint
  pause: 197,     // THE PAUSE (197-309): eyes CLOSED (186-200), a calm listening face, STILL (breathing only, no idle gags); only very subtle
                  //   slow rumble rings by his fists + ears (hookAt.hum, RING_P); captions OFF (CAP_OFF 204-309)
  hear: 309,      // "HEAR (309) that RUMBLE (321)?": his eyes POP open (306-312), delighted shock; the "RUMBLE" lettering shakes out of his
  rumble: 321,    //   left forearm (314-322: pop, beside the forearm + fist, never over his face), held to the cut
  thats: 351,     // "THAT'S your MUSCLES (363).": the camera pushes in (326-352) to his left forearm + fist + whole head (C1arm); the forearm
  muscles2: 363,  //   visibly TREMBLES (two-drawing wobble, a bulge), he glances at it, proud + amazed (356-372)
  // ---- shot 2 THE MUSCLE HALL (HARD CUT 397; C2one STILL 397-410 -> crane up + back -> C2wide STILL 438-452 -> glide -> C2twitch STILL
  //      484-548) ----
  a3: 397,        // "A MUSCLE (401) is THOUSANDS (415) of tiny FIBRES (440)...": close on ONE rope (a striped red-pink fibre) and its little team
  muscle: 401,    //   holding it taut (397-410); on "thousands" the camera cranes up + back (410-438) to reveal a SEA of ropes + workers to the
  thousands: 415, //   far end of the hall = thousands; "fibres" lands on the still wide
  fibres: 440,
  each: 478,      // "EACH ONE TWITCHING (491), OVER (513) and OVER (526).": a low medium on a row of ropes; from 482 every team YANKS its rope
  twitching: 491, //   in short sharp twitches, OUT OF STEP (staggered: twitchK), the ropes kink + snap taut; "over and over" = it keeps going (a
  over: 513,      //   busy, comic rhythm)
  // ---- shot 3 THE HUM LAB (HARD CUT 548; C3drum STILL 548-604 -> glide -> C3ruler STILL 630-690) ----
  together: 548,  // "TOGETHER they SHAKE (568) about TWENTY (585) times a SECOND (605)...": the SEISMOGRAPH: its needle scribbles a dense wiggly
  shake: 568,     //   line on the turning paper drum (the whole desk buzzes); the "20 / SEC" plaque pops up on its stand (578-584, before "twenty")
  twenty: 585,
  second: 605,
  hum: 636,       // "a HUM (636) too LOW (652) to NOTICE (661).": the HEARING RULER: the HUM marker (a little wobbling wave + "HUM" tag) slides
  low: 652,       //   up from the bottom and STOPS well BELOW the "you hear" zone (632-646: it wobbles, it can't climb in); THE EAR GUARD (a sleepy
  notice: 661,    //   ear-shaped watchman on his stool by the zone) snores (Zzz from 640), half-opens one eye (654-660), sees nothing, sleeps on (664)
  // ---- shot 4 THE EAR CANAL (HARD CUT 690; C4canal STILL) ----
  your5: 690,     // "Your THUMB (696) PLUGS (704) your EAR (717) and CARRIES (726) it STRAIGHT (738) IN (748).": the cutaway canal; the giant
  thumb: 696,     //   THUMB pushes in like a cork (700-708: a squash + "plop"); the RUMBLE WAVE (a glowing wobble ring) runs up the thumb into the
  plugs: 704,     //   canal (726-746, past the middle on "straight"), HITS the EARDRUM (746) which wobbles like a drum skin (746+, kept going by
  straight: 738,  //   a train of smaller waves to the cut)
  in2: 748,
  // ---- shot 5 THE STAGE: THE TURN + SQUEEZE + LET GO (HARD CUT 769; C5curtain STILL 769-800 -> glide -> C5squeeze STILL 824-928 -> glide
  //      -> C5hush STILL 952-999) ----
  now: 769,       // "NOW the WEIRD (779) PART (787).": the DARK stage, the curtain down; the SPOTLIGHTS CLUNK ON one by one (771, 774, 777: each
  weird: 779,     //   lamp face blazes, its beam lands on the curtain); the CURTAIN RISES (776-800) on BEAN centre stage, thumbs in ears + fists,
  part: 787,      //   eyes wide (the light change has its VISIBLE cause)
  squeeze: 815,   // "SQUEEZE (815) HARDER (827)... [PAUSE2 845-877] it GETS LOUDER (888).": he squeezes HARDER (815-888: strain face, NOT the meme:
  harder: 827,    //   cheeks puffed, eyes squeezed, a vein, fists trembling); the giant VU METER beside him climbs (815-845), WOBBLES UP through the
  louder: 888,    //   pause (845-877), SLAMS into the RED on "louder" (885-888: the red lamp on, a kick) and BEAN's HAIR BLOWS BACK (888-910)
  letgo: 921,     // "LET (921) GO (928)... it's GONE (967).": he opens his hands (921-932: fingers spread open as the arms drop: never a single
  go: 928,        //   finger) with a relieved sigh; the needle falls to zero (924-940); the stage goes QUIET (the side spots dim 925-950); a
  gone: 967,      //   TINY CRICKET on the stage edge chirps on "gone" (965-975); BEAN's deadpan blink (980)
  // ---- shot 6 THE MEME (HARD CUT in 999, out 1060; THE STAGE ablaze; C6shred STILL) ----
  youre: 999,     // "You're PLAYING (1006) your OWN MUSCLES (1024).": THE MEME (rule 4): BEAN the rock star SHREDS his own flexed forearm like a
  playing: 1006,  //   guitar (strums 1000+), headbangs, the meme face; rumble lightning + sparkle pyro (1000, 1006); the mini-crowd cheers (1001+)
  muscles3: 1024,
  // ---- shot 7 FOLLOW + THE LOOP (HARD CUT 1060; the hook's golden light; C7follow STILL -> glide to C1hook 1100-1122 -> STILL to 1147) ----
  follow: 1060,   // "FOLLOW for more weird body FACTS (1099).": BEAN pops the FOLLOW sign up in his LEFT fist (1060-1072: dip, up, overshoot, settle;
  facts: 1099,    //   BESIDE him, screen-right, on its pole, never across his face); a clean THUMBS-UP with his right hand (1070-1098).
  loop: 1100,     //   THE LOOP: the sign goes STRAIGHT DOWN out of the frame bottom (1100-1110, his fist on its pole, then released); he flexes his
  end: 1147,      //   left arm up + tilts his ear onto it (1108-1126), cups his right ear, the ALARM lands (1126-1136) = frame 0
} as const;

export type Look = "gold" | "arm" | "lab" | "ear" | "dark" | "stage" | "hush" | "rock";
export type Place = "home" | "arm" | "lab" | "ear" | "stage";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 397, look: "gold", place: "home", light: "golden" },       // THE HOOK + THE TRY-IT + THE PAUSE + THE RUMBLE: "Your muscles make a sound. ... That's your muscles." (0-381)
  { id: 2, a: 397, b: 548, look: "arm", place: "arm", light: "golden" },        // THE MUSCLE HALL (HARD CUT): "A muscle is thousands of tiny fibres... each one twitching, over and over." (397-538)
  { id: 3, a: 548, b: 690, look: "lab", place: "lab", light: "golden" },        // THE HUM LAB (HARD CUT): "Together they shake about twenty times a second... a hum too low to notice." (548-678)
  { id: 4, a: 690, b: 769, look: "ear", place: "ear", light: "golden" },        // THE EAR CANAL (HARD CUT): "Your thumb plugs your ear and carries it straight in." (690-757)
  { id: 5, a: 769, b: 999, look: "dark", place: "stage", light: "golden" },     // THE STAGE (HARD CUT; dark -> stage 771-792 -> hush 925-950): "Now the weird part. ... it's gone." (769-980)
  { id: 6, a: 999, b: 1060, look: "rock", place: "stage", light: "golden" },    // THE MEME (HARD CUT in + out): "You're playing your own muscles." (999-1041)
  { id: 7, a: 1060, b: 1147, look: "gold", place: "home", light: "golden" },    // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (1060-1114)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["dark", "stage", 771, 792, "stage"],   // THE TURN "Now the weird part": the spotlights clunk on (771, 774, 777) + the curtain rises (776-800)
  ["stage", "hush", 925, 950, "stage"],   // "Let go... it's gone.": the stage goes quiet (the side spots dim)
];
/** shots that share another shot's (frozen) sun: FOLLOW shares shot 1's (THE LOOP 1146 -> 0 needs 7 == 1); the meme shares the stage's */
export const SUN_FROM: Record<number, number> = { 7: 1, 6: 5 };
export const CUTS = [397, 548, 690, 769, 999, 1060];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + FOLLOW (7) share the hook spot + light; THE LOOP: endAt at 1147 == hookAt at 0. 1147 = 31 x 37: a periodic idle gag may
 *  loop ONLY on a period of 31 or 37 frames (RING_P); anything else must be EQUAL (still) at 0 and 1147. */
export const inHook = (id: number) => id === 1 || id === 7;
/** every garden shot (BEAN at the hook spot) */
export const inGarden = (id: number) => SHOTS[id - 1].place === "home";
/** compat alias (inherited kits): "in the garden" */
export const inRoom = inGarden;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Rumble.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- story state helpers ----------------
const ramp = (t: number, t0: number, d: number) => smooth((t - t0) / d);
const T = (f: number) => f / FPS;
const pulse = (t: number, t0: number, up: number, hold: number, down: number) => ramp(t, t0, up) * (1 - ramp(t, t0 + up + hold, down));
/** 0/1 pulse train of `hz` between t0 and t1 (for two-drawing alternations: never a per-frame strobe) */
export const beat2 = (t: number, t0: number, t1: number, hz: number) => (t >= t0 && t < t1 ? (Math.floor((t - t0) * hz * 2) % 2 === 0 ? 1 : 0) : 0);
/** frame-PAIR alternation -1 / +1 (two-drawing wobbles: never a per-frame strobe) */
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
const wob = (f: number, f0: number, a = 1, decay = 5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / decay));
/** CUMULATIVE ramp (QA lesson: cumulative effects only ever GROW, never flicker back): a monotonic smooth climb f0 -> f1 */
export const grow = (f: number, f0: number, f1: number) => smooth((f - f0) / (f1 - f0));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** the rumble RING phase 0..1 (RING_P = 37 divides 1147: seamless across THE LOOP) */
export const ringPh = (f: number) => (loopF(f) % RING_P) / RING_P;
/** (kit compat) the idle shimmer period of the twonose kits: 37 (divides 1147: loop-safe) */
export const GLINT_P = 37;
export const glintPh = (f: number) => (loopF(f) % GLINT_P) / GLINT_P;
/** (kit compat) a smooth small rub offset */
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

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE HOOK + THE TRY-IT + THE RUMBLE (shot 1, the garden). Values at frame 0 == endAt(7) at 1147 (THE LOOP).
 *  listen (0..1 THE LISTEN POSE: left arm FLEXED (forearm up beside his head, tight fist), head tilted so his left ear presses the forearm,
 *  right hand cupped behind his right ear: 1 at 0, released 40-56), alarm (0..1 the ALARMED face: 1 at 0, -> baffled 44-60), jolt (envelope
 *  25: "sound": hair springs, eyes pop), ring (0..1 the rumble rings off the forearm in the hook: 1 at 0, out 50-64), baffled (0..1 he stares
 *  at his arm 52-72), lens (0..1 he turns to the LENS, brows up, a "you try" nod 66-74, held to 100), lower (0..1 the flexed arm lowers to his
 *  side 82-100), raise (0..1 both hands up beside his head 103-121), thumbs (0..1.08 the thumbs pop INTO the ears 119-127: plip), fist (0..1
 *  the four fingers curl into TIGHT fists 166-176, per joint), squeeze (envelope 176), eyes (0..1 eyes CLOSED 186-200, held through THE
 *  PAUSE, open 306-310), calm (0..1 the calm listening face 190-206, out 306-312), hum (0..1 the subtle rumble rings by fists + ears: 0.35 in
 *  THE PAUSE (205-230 in), 1 from 309), pop (envelope 307: the eyes POP open, delighted shock), label (pop: the "RUMBLE" lettering 314-322,
 *  held to the cut), tremble (0..1 the forearm trembles 312-397), proud (0..1 he glances at his forearm 356-372). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { listen: 0, alarm: 0, jolt: 0, ring: 0, baffled: 0, lens: 0, lower: 0, raise: 0, thumbs: 0, fist: 0, squeeze: 0, eyes: 0, calm: 0, hum: 0, pop: 0, label: 0, tremble: 0, proud: 0 };
  if (id !== 1) return Z;
  return {
    listen: 1 - ramp(T(f), T(40), T(16)), alarm: 1 - ramp(T(f), T(44), T(16)), jolt: wob(f, BEAT.sound - 2, 1, 6), ring: 1 - ramp(T(f), T(50), T(14)),
    baffled: pulse(T(f), T(52), T(6), T(8), T(6)), lens: ramp(T(f), T(66), T(8)) * (1 - ramp(T(f), T(100), T(8))), lower: ramp(T(f), T(82), T(18)),
    raise: glide((f - 103) / 18), thumbs: keys(f, [[119, 0], [124, 1.08], [127, 1]])[0], fist: ramp(T(f), T(166), T(10)), squeeze: wob(f, BEAT.fist, 1, 8),
    eyes: ramp(T(f), T(186), T(14)) * (1 - ramp(T(f), T(306), T(4))), calm: ramp(T(f), T(190), T(16)) * (1 - ramp(T(f), T(306), T(6))),
    hum: 0.35 * ramp(T(f), T(205), T(25)) + 0.65 * ramp(T(f), T(306), T(6)), pop: wob(f, 307, 1, 7), label: popAt(f, 314, 397, 8, 0),
    tremble: ramp(T(f), T(312), T(8)), proud: ramp(T(f), T(356), T(16)),
  };
};
/** THE MUSCLE HALL (shot 2, local to ARM): taut (1: every team holds its rope taut), reveal (0..1 the crane up + back 410-438: info only, the
 *  camera is CAMS), twitch (0..1 the TWITCHING switches on 482-490 and keeps going to the cut). twitchK(col, k, f) = one worker's yank 0..1 (a
 *  sharp pull + ease back every ROPE_P frames with its rope's OWN seeded offset: OUT OF STEP), 0 outside 480-547. */
export const ROPE_P = 13;
export const fibreAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { taut: 0, reveal: 0, twitch: 0 };
  return { taut: 1, reveal: glide((f - 410) / 28), twitch: ramp(T(f), T(482), T(8)) };
};
export const twitchK = (col: number, _k: number, f: number) => {
  if (f < 480 || f >= 548) return 0;
  const on = smooth((f - 482) / 8), off = Math.floor(hash2(col, 7) * ROPE_P), u = (((f - off) % ROPE_P) + ROPE_P) % ROPE_P;
  // a sharp 3-frame yank then a 6-frame ease back (never a 1-frame pop); the whole team of one rope yanks together
  const y = u < 3 ? smooth(u / 3) : u < 9 ? 1 - smooth((u - 3) / 6) : 0;
  return on * y;
};
/** THE HUM LAB (shot 3, local to LAB): scribble (1: the seismograph needle scribbles the whole shot; the drum turns with f), plaque (pop: "20 /
 *  SEC" 578-584, held), humMark (0..1.04 the HUM marker slides up the ruler 632-642, overshoot, STOPS at HUM_Y below the "you hear" zone;
 *  held, wobbling), snore (1: THE EAR GUARD snores the whole shot), zzz (0..1 the Zzz 640+), peek (0..1 he half-opens one eye 654-660, shuts
 *  it 664-670). */
export const humAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { scribble: 0, plaque: 0, humMark: 0, snore: 0, zzz: 0, peek: 0 };
  return {
    scribble: 1, plaque: popAt(f, 578, 690, 6, 0), humMark: keys(f, [[632, 0], [642, 1.04], [646, 1]])[0], snore: 1, zzz: ramp(T(f), T(640), T(6)) * (1 - ramp(T(f), T(652), T(4)) * (1 - ramp(T(f), T(664), T(6)))),   // (QA-B C19) the Zzz pause while he peeks
    peek: ramp(T(f), T(654), T(6)) * (1 - ramp(T(f), T(664), T(6))),
  };
};
/** THE EAR CANAL (shot 4, local to EAR): plug (0..1.06 the THUMB pushes in like a cork 700-706, overshoot, settle 711), wave (0..1 the rumble
 *  wave travels from the thumb root up the canal to the eardrum 726-746: mid-canal on "straight" 738), hit (envelope 746: it hits the
 *  eardrum), drum (0..1 the eardrum wobbles from 744 to the cut), train (0..1 the follow-up wave train 748-769: smaller waves every RING_P / 2). */
export const canalAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { plug: 0, wave: 0, hit: 0, drum: 0, train: 0 };
  return { plug: keys(f, [[700, 0], [706, 1.06], [711, 1]])[0], wave: clamp01((f - 726) / 20), hit: wob(f, 746, 1, 8), drum: ramp(T(f), T(744), T(4)), train: ramp(T(f), T(748), T(6)) };
};
/** THE STAGE (shot 5, local to STAGE): spot (three 0..1.1 lamp values: CLUNK on 771 / 774 / 777, a 2-frame snap + overshoot, never a strobe;
 *  the two SIDE spots dim to 0.25 in the hush 925-950, the centre one stays), curtain (0..1 RISES 776-800), squeeze (0..1 the strain 815-888,
 *  held, released 921-929), meter (-0.03..1.04 the VU needle: 0 to 815, climbs to 0.62 by 845, WOBBLES UP through PAUSE2 to ~0.8 by 876, SLAMS
 *  into the red 884-888, held, falls to 0 924-940), red (0..1 the red peak lamp 885-888, off 926-932), blow (envelope 887: his hair blows
 *  back), letgo (0..1 he opens his hands + drops his arms 921-932), sigh (0..1 the relieved face 924-948), cricket (envelopes 965 + 983: the
 *  chirps), blink (0..1 a deadpan blink 979-985). */
export const stageAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { spot: [0, 0, 0] as [number, number, number], curtain: 0, squeeze: 0, meter: 0, red: 0, blow: 0, letgo: 0, sigh: 0, cricket: 0, blink: 0 };
  if (id !== 5) return Z;
  const clunk = (f0: number) => keys(f, [[f0, 0], [f0 + 2, 1.1], [f0 + 5, 1]])[0];
  const hush = ramp(T(f), T(925), T(25));
  const meter = f < 924
    ? keys(f, [[815, 0], [845, 0.62], [851, 0.58], [858, 0.7], [864, 0.66], [871, 0.8], [876, 0.77], [884, 0.86], [887, 1.04], [890, 1]])[0]
    : keys(f, [[924, 1], [936, -0.03], [940, 0]])[0];
  return {
    spot: [clunk(771) * (1 - 0.75 * hush), clunk(774), clunk(777) * (1 - 0.75 * hush)] as [number, number, number], curtain: glide((f - 776) / 24),
    squeeze: ramp(T(f), T(815), T(73)) * (1 - ramp(T(f), T(921), T(8))), meter, red: ramp(T(f), T(885), T(3)) * (1 - ramp(T(f), T(926), T(6))),
    blow: wob(f, 887, 1, 9), letgo: ramp(T(f), T(921), T(11)), sigh: pulse(T(f), T(924), T(6), T(10), T(8)), cricket: wob(f, 965, 1, 4) + wob(f, 983, 0.6, 3),
    blink: pulse(T(f), T(979), T(2), T(2), T(2)),
  };
};
/** THE MEME (shot 6, THE STAGE ablaze): meme (1: a STEP at 999, ends on the hard cut 1060), strum (0..1 the strum stroke: a down-stroke every
 *  STRUM_P frames from 1000, a 2-frame snap + an ease back, never a strobe), bang (0..1 the headbang: head DOWN on every second strum), pyro
 *  (envelopes 1000 + 1006: rumble lightning + sparkle fountains), cheer (0..1 the mini-crowd cheers 1001+, bouncing on the strums), face (0..1
 *  the meme face 999-1003, held). */
export const STRUM_P = 7;
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 6) return { meme: 0, strum: 0, bang: 0, pyro: 0, cheer: 0, face: 0 };
  const u = ((f - 1000) % STRUM_P + STRUM_P) % STRUM_P, strum = f < 1000 ? 0 : u < 2 ? smooth(u / 2) : 1 - smooth((u - 2) / (STRUM_P - 2));
  const v = ((f - 1000) % (2 * STRUM_P) + 2 * STRUM_P) % (2 * STRUM_P), bang = f < 1000 ? 0 : v < 3 ? smooth(v / 3) : 1 - smooth((v - 3) / (2 * STRUM_P - 3));
  return { meme: 1, strum, bang, pyro: Math.max(wob(f, 1000, 1, 6), wob(f, 1006, 1, 8)), cheer: 0.55 + 0.45 * ramp(T(f), T(999), T(4)), face: 1 };   // (QA-B fix 10) the hard cut lands ON the meme face
};
/** FOLLOW + THE LOOP, shot 7 (local to HOME, the hook's spot + light): sign (0..1.06 THE FOLLOW sign in his LEFT fist: a dip 1060-1062, up
 *  1062-1068 (overshoot), settle 1072, held), thumbs (0..1 a clean THUMBS-UP with his RIGHT hand 1070-1076, held, down 1096-1102), down (0..1
 *  the sign goes STRAIGHT DOWN out of the frame bottom 1100-1110, his fist on its pole; released 1110), listen (0..1 back into THE LISTEN POSE
 *  1108-1126), alarm (0..1 the alarm face 1126-1136), ring (0..1 the rumble rings 1118-1136), grin (1 -> 0 as the alarm lands). THE LOOP rule:
 *  at frame 1147 every value equals hookAt at 0 (listen = alarm = ring = 1), the camera C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, thumbs: 0, down: 0, listen: 0, alarm: 0, ring: 0, grin: 0 };
  if (id !== 7) return Z;
  const alarm = ramp(T(f), T(1126), T(10));
  return {
    sign: keys(f, [[1060, 0], [1062, -0.08], [1068, 1.06], [1072, 1]])[0], thumbs: ramp(T(f), T(1070), T(6)) * (1 - ramp(T(f), T(1096), T(6))),
    down: ramp(T(f), T(1100), T(10)), listen: glide((f - 1108) / 18), alarm, ring: ramp(T(f), T(1118), T(18)), grin: 1 - alarm,
  };
};

// ---------------- BEAN's BODY CONTRACT (the twonose / ghost BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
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
 *  (index FING_M, middle MID_M, FING_W wide, nails) + a thumb. HAND LAW (twonose + ghost QA, CHANNEL SAFETY, the highest priority): NO pose
 *  may read as an obscene gesture in ANY frame (blends, twists and flips included): NEVER a lone upright MIDDLE finger, no single raised
 *  finger at all in this short, no "rock horns", no palm-in "V", no fist with the middle knuckle raised. THUMB-IN-EAR = the "thumbs" hand (a
 *  fist, all FOUR fingers curled, the thumb straight out) with the thumb tip IN the ear hole, seen front / 3/4 so the four curled fingers read.
 *  Every twist through edge-on goes through cast.ts `safeTurn` (the fingers cup + the hand turns horizontal). */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to their place) ----------------
/** THE BACK GARDEN (local to HOME) = the ghost FINAL garden (sets_garden.ts, inherited). THE HOOK SPOT: BEAN's soles BEAN_L (shots 1, 7), a
 *  low HEDGE behind at HEDGE_Z, a warm gold SKY + soft clouds. EARS_L = his ear holes (head centre +- the head radius; the thumbs go IN there:
 *  cast's earAt is the drawn ear). RUMBLE_L = the "RUMBLE" lettering's anchor (beside his raised LEFT fist + forearm, screen-right, never over
 *  his face). CAMERA SPACE z > 0.3 in front of BEAN_L stays EMPTY. The WATERMARK corner = calm sky. */
export const GROUND_Y = 0;
export const BEAN_L: V3 = [0, GROUND_Y, 0];
export const HEDGE_Z = -2.6;
export const NOSE_L: V3 = [0, 1.2422, 0];
export const EARS_L: [V3, V3] = [[-0.215, 1.27, 0], [0.215, 1.27, 0]];
export const HANDS_L: V3 = [0, 1.0, 0.22];
export const RUMBLE_L: V3 = [0.52, 1.5, 0.05];
/** INHERITED garden dressing positions (the ruler / twonose garden: sets_garden.ts imports them; not used by any rumble shot) */
export const DECK_L: V3 = [0.15, GROUND_Y, -0.7];
export const DECK_SEAT_L: V3 = [0.12, 0.36, -0.55];
export const CRATE_L: V3 = [3.05, GROUND_Y, -0.05];
export const CRATE_H = 0.42;
export const BEAN2_L: V3 = [3.05, GROUND_Y, 0.2];
export const BENCH_H = 0.5;
export const BENCH_L: V3 = [2.45, BENCH_H, 0.0];
export const SHOE_L: V3 = [3.02, GROUND_Y, 0.42];
export const SHED_L: V3 = [3.4, GROUND_Y, -2.4];
export const BEAN3_L: V3 = [-3.5, GROUND_Y, 0];
export const FENCE_Z = -0.32;
export const CHART_L: V3 = [-3.5, GROUND_Y, FENCE_Z + 0.03];
export const SQ_L: V3 = [BEAN3_L[0], GROUND_Y, 0.08];
export const ARTIST_IN_L: V3 = [-6.85, GROUND_Y, 1.15];
export const EASEL_L: V3 = [-5.15, GROUND_Y, 1.25];
/** the garden sun's world bearing (deg, atan2(z, x) of the horizontal vector TOWARD the sun; behind-left of the hook spot) + elevation */
export const SUN_BEARING = 235, SUN_EL_GOLD = 9, SUN_EL_DUSK = 0.8;
export const HILL_DIST = 90, HILL_H = 6.5;
export const HILL_L: V3 = [Math.cos((SUN_BEARING * Math.PI) / 180) * HILL_DIST, HILL_H, Math.sin((SUN_BEARING * Math.PI) / 180) * HILL_DIST];

/** THE MUSCLE HALL (local to ARM; shot 2): a CLOSED long hall INSIDE the forearm (cute, never anatomy): floor GROUND_Y, side walls +-ARM_HW,
 *  a pink sheath VAULT at ARM_CEIL, the far TENDON WALL at ARM_FAR_Z (white-silver cords, closed). THE FIBRES: ROPE_COLS ropes (cols
 *  -ROPE_HALF..ROPE_HALF, x = col * ROPE_DX), each a long red-pink STRIPED rope (ROPE_R thick) at hand height ROPE_Y running from its FRONT END
 *  (z ROPE_Z0, held by the front worker) back to the tendon wall. THE TEAMS: TEAM_N tiny bean workers per rope, soles at teamSoles(col, k) (k
 *  0 = the front one, facing the camera, then every TEAM_DZ back), card scale WORKER_SC; each grips its rope at ropeGrip. Light: a row of tall
 *  arched SKIN WINDOWS on the LEFT wall (x -ARM_HW) glowing warm (the low sun outside: long rope + worker shadows slanting right across the
 *  floor), hanging work lanterns (visible bulbs), blue shade, warm haze. CAMERA SPACE z > ROPE_Z0 + 0.5 is EMPTY (the cameras live there). */
export const ARM_HW = 5.2, ARM_CEIL = 3.4, ARM_FAR_Z = -26;
export const ROPE_Y = 0.24, ROPE_R = 0.035, ROPE_DX = 0.42, ROPE_HALF = 10, ROPE_COLS = 2 * ROPE_HALF + 1, ROPE_Z0 = 0.0;
export const TEAM_N = 16, TEAM_DZ = 1.25, WORKER_SC = 0.3;
/** a worker's soles (local to ARM): rope col (-ROPE_HALF..ROPE_HALF), k (0 = front) */
export const teamSoles = (col: number, k: number): V3 => [col * ROPE_DX + 0.07, GROUND_Y, ROPE_Z0 + 0.1 - k * TEAM_DZ];
/** where a worker's hands grip the rope (local to ARM), with its yank (twitchK: the rope is pulled toward +z by up to 0.06) */
export const ropeGrip = (col: number, k: number, f: number): V3 => [col * ROPE_DX, ROPE_Y, ROPE_Z0 + 0.16 - k * TEAM_DZ + 0.06 * twitchK(col, k, f)];

/** THE HUM LAB (local to LAB; shot 3): a CLOSED cosy listening-post room (floor, back wall LAB_BACK_Z, side walls +-LAB_HW, ceiling LAB_CEIL):
 *  warm wood + teal panels, a WINDOW on the back wall screen-left (LAB_WIN_L, a low warm sun = the visible source) + a desk lamp (a visible
 *  bulb). THE SEISMOGRAPH on its desk (top LAB_DESK_H): a paper DRUM (axis along x, radius DRUM_R, width DRUM_W) centred on DRUM_L, the needle
 *  arm's pen at penAt(f) on the drum's front; THE PLAQUE "20 / SEC" on a little stand behind the drum at PLAQUE_L (PLAQUE_W x PLAQUE_H). THE
 *  HEARING RULER on the back wall at RULER_L (a tall painted scale RULER_Y0 -> RULER_Y1, RULER_W wide: the "you hear" ZONE from HEAR_Y0 up
 *  (green, a drawn EAR icon), below it the grey "too low" zone with the HUM marker resting at HUM_Y). THE EAR GUARD on a stool beside the ruler
 *  at GUARD_L (card scale GUARD_SC). Watermark corner = calm wall. */
export const LAB_BACK_Z = -2.4, LAB_HW = 2.4, LAB_CEIL = 2.9;
export const LAB_WIN_L: V3 = [-1.45, 1.75, LAB_BACK_Z + 0.02];
export const LAB_DESK_H = 0.78;
export const DRUM_L: V3 = [-0.45, LAB_DESK_H + 0.2, -0.6], DRUM_R = 0.16, DRUM_W = 0.5;
export const PLAQUE_L: V3 = [-0.45, LAB_DESK_H + 0.62, -0.78], PLAQUE_W = 0.56, PLAQUE_H = 0.22;
/** the seismograph pen tip (local to LAB): on the drum's front face, scribbling vertically (~20 wiggles a second, cartoon-slowed) */
// (QA fix B6) ~3.3x the swing: a frantic scrawl that reads at phone size (stays inside the drum's front: |dy| <= 0.065 < DRUM_R)
export const penAt = (f: number): V3 => [DRUM_L[0] + 0.05, DRUM_L[1] + 0.034 * Math.sin(f * 2.1) + 0.02 * Math.sin(f * 5.3) + 0.009 * Math.sin(f * 9.7), DRUM_L[2] + DRUM_R + 0.004];
export const RULER_X = 0.95, RULER_Y0 = 0.3, RULER_Y1 = 2.5, RULER_W = 0.38, HEAR_Y0 = 1.25, HUM_Y = 0.68;
export const RULER_L: V3 = [RULER_X, (RULER_Y0 + RULER_Y1) / 2, LAB_BACK_Z + 0.04];
export const GUARD_L: V3 = [1.55, GROUND_Y, -1.85], GUARD_SC = 0.75;

/** THE EAR CANAL (local to EAR; shot 4): a CUTAWAY tunnel through a big cosy cross-section of the head (warm flesh-pink + cream layers, cute,
 *  never gore; fills EVERY camera: no box in a void). The canal axis runs from CANAL_OPEN (bottom-left: the ear opening, outside = the low
 *  sun) to EARDRUM_L (top-right), radius CANAL_R. THE THUMB (giant, cartoon: a skin-tone thumb with a nail) enters from beyond the opening along
 *  the axis like a CORK; its tip at thumbTip(plug). THE EARDRUM: a round taut drum-skin (EARDRUM_R) in a little ring frame, facing down the
 *  canal. The rumble wave path = the canal axis (canalPt(u): 0 the thumb root outside, 1 the eardrum). */
export const CANAL_OPEN: V3 = [-0.48, 0.55, 0], EARDRUM_L: V3 = [0.46, 2.5, 0], CANAL_R = 0.36, EARDRUM_R = 0.32;
export const canalPt = (u: number): V3 => { const a: V3 = [CANAL_OPEN[0] - 0.25, CANAL_OPEN[1] - 0.52, 0]; return [a[0] + (EARDRUM_L[0] - a[0]) * u, a[1] + (EARDRUM_L[1] - a[1]) * u, 0]; };
/** the thumb tip (local to EAR): from just outside the opening (plug 0) to 0.38 of the way up the axis (plug 1) */
export const thumbTip = (plug: number): V3 => canalPt(0.18 + 0.2 * plug);

/** THE STAGE (local to STAGE; shots 5 + 6): a CLOSED theatre (stage floor GROUND_Y, the front edge at STAGE_EDGE_Z with a FOOTLIGHT row, the
 *  pit floor PIT_Y below it, back wall STAGE_BACK_Z, wings +-STAGE_HW, the proscenium arch PROSC_H high, a dark house behind the camera).
 *  THE CURTAIN: red velvet at CURTAIN_Z (in FRONT of BEAN), down until stageAt.curtain RISES it (776-800) into the fly loft. THE SPOTLIGHT
 *  TRUSS at TRUSS_Y / TRUSS_Z (hung on chains from the flies) with three big theatre spotlights at SPOTS_L (lamp faces toward BEAN: the
 *  VISIBLE cause of the turn). BEAN centre stage at STAGE_BEAN_L. THE VU METER: a giant analogue meter face (METER_W x METER_H, centred on
 *  METER_C) in a cabinet on an AMP STACK (standing on the floor, screen-right of BEAN). THE CRICKET on the stage edge by a footlight at
 *  CRICKET_L. THE MEME's MINI-CROWD stands in the pit (fanSoles; rows at CROWD_Z, PIT_Y, card scale FAN_SC: heads + raised hands just below
 *  the stage edge in C6shred). */
export const STAGE_HW = 4.6, STAGE_BACK_Z = -3.0, PROSC_H = 4.4, STAGE_EDGE_Z = 1.6, PIT_Y = -1.0, CURTAIN_Z = 0.95;
export const TRUSS_Y = 4.1, TRUSS_Z = 1.9;
export const SPOTS_L: V3[] = [[-1.7, TRUSS_Y - 0.25, TRUSS_Z], [0, TRUSS_Y - 0.25, TRUSS_Z + 0.1], [1.7, TRUSS_Y - 0.25, TRUSS_Z]];
export const STAGE_BEAN_L: V3 = [0, GROUND_Y, 0];
export const METER_C: V3 = [1.3, 1.55, -0.35], METER_W = 0.95, METER_H = 0.62;
export const CRICKET_L: V3 = [-0.62, GROUND_Y, 1.38];
export const CROWD_Z = [2.35, 2.95], FAN_SC = 0.55;
/** a mini-crowd fan's soles (local to STAGE): row r (0 front, 1 back), i (-3..3) */
export const fanSoles = (r: number, i: number): V3 => [i * 0.46 + (r % 2) * 0.23, PIT_Y, CROWD_Z[r] ?? CROWD_Z[0]];

const Hm = (x: number, y: number, z: number): V3 => at(HOME, x, y, z);
/** BEAN's SOLES (world) per shot: BEAN_L in the garden (1, 7), STAGE_BEAN_L on the stage (5, 6) */
export const beanSoles = (id: number, _t: number): V3 => (id === 5 || id === 6 ? at(STAGE, ...STAGE_BEAN_L) : Hm(...BEAN_L));
/** a worker's soles (world) */
export const workerSoles = (col: number, k: number): V3 => at(ARM, ...teamSoles(col, k));

/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL, RL_PAL, TN_PAL: the copied kits import them) + MR_PAL */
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
/** "Muscle Rumble"'s things. THE RUMBLE colour = a warm orange glow (the RUMBLE lettering, the rings, the wave, the meme's glowing strings). */
export const MR_PAL = {
  stripeRed: "#e0303a", stripeCream: "#fff0d8", skin: "#ffcfa6", hair: "#7a4a2a", sky: "#ffc070",
  rumble: "#ff7a2a", rumbleHi: "#ffd27a", rumbleDk: "#b8381a", ring: "#ffe0a0",
  fibre: "#e8505a", fibreHi: "#ff9aa0", fibreDk: "#a82a3a", sheath: "#f4a8b0", sheathDk: "#c86a80", tendon: "#f4f0e8", coverall: "#ff8a5a", hardHat: "#ffd23a",
  labWall: "#3a8a8a", labWood: "#b8844a", paper: "#fff8ec", ink: "#241726", needle: "#241726", plaque: "#fff4dc", hearZone: "#4ad86a", lowZone: "#b8b8c8",
  earPink: "#ffb0a8", earPinkDk: "#e07a78", guardCap: "#3a4a8a", flesh: "#f4a098", fleshDk: "#c86a6a", fat: "#ffe8b0", eardrum: "#ffd8c8", thumb: "#ffcfa6",
  curtain: "#c8202a", curtainDk: "#7a1020", stageWood: "#8a5a3a", truss: "#4a4a58", spot: "#fff2c8", meterFace: "#fff4dc", meterGreen: "#3ad86a",
  meterYellow: "#ffd23a", meterRed: "#ff2a2a", amp: "#1e1a22", cricket: "#5aa83a", rockPink: "#ff3aa8", rockCyan: "#3ae0ff",
  follow: "#ff4a6a", followText: "#ffffff",
};

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const Ho = (x: number, y: number, z: number): V3 => at(HOME, x, y, z), Ar = (x: number, y: number, z: number): V3 => at(ARM, x, y, z);
const Lb = (x: number, y: number, z: number): V3 => at(LAB, x, y, z), Er = (x: number, y: number, z: number): V3 => at(EAR, x, y, z);
const St = (x: number, y: number, z: number): V3 => at(STAGE, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// your 0 muscles 7 SOUND 27 | try 70 it 79 | (glide 96-126) put 101 thumbs 111 in 119 ears 127 | tight 168 FIST 176 | [THE PAUSE 197-309: STILL] |
// hear 309 RUMBLE 321 | (glide 326-352) that's 351 MUSCLES 363 | a 397 (HARD CUT, THE MUSCLE HALL) muscle 401 | (crane 410-438) thousands 415
// FIBRES 440 | (glide 452-484) each 478 TWITCHING 491 over 513 over 526 | together 548 (HARD CUT, THE HUM LAB) shake 568 TWENTY 585 second 605 |
// (glide 604-630) hum 636 low 652 NOTICE 661 | your 690 (HARD CUT, THE EAR CANAL) thumb 696 plugs 704 STRAIGHT 738 in 748 | now 769 (HARD CUT,
// THE STAGE) weird 779 part 787 | (glide 800-824) squeeze 815 harder 827 [PAUSE2 845-877] LOUDER 888 | let 921 go 928 (glide 928-952) GONE 967 |
// you're 999 (HARD CUT, THE MEME) PLAYING 1006 | follow 1060 (HARD CUT) facts 1099 | THE LOOP glide 1100-1122 -> C1hook STILL -> frame 0.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shot 1: THE HOOK + THE TRY-IT + THE RUMBLE ----
// C1hook: frame 0 + THE LOOP's landing: BEAN from about mid-thigh up, BIG + CENTRED, his flexed arm + fist + his whole head fully in frame
// (>= 80 px from every edge), calm gold sky + hedge behind his head
const C1hook = (f: number) => K(f, Ho(0.0, 0.95, 3.05), Ho(0.0, 0.92, 0), 40);
// C1demo: THE TRY-IT (126-326, DEAD STILL through THE PAUSE: no drift key): chest up, his head + BOTH raised fists + the thumbs in the ears
// read big; a slight 3/4 from screen-right so the near thumb visibly enters the ear
const C1demo = (f: number) => K(f, Ho(0.42, 1.24, 2.05), Ho(0.02, 1.16, 0), 40);
// C1arm: "That's your muscles": a 3/4 close-up of his LEFT forearm + fist + his WHOLE head (never a cropped face), the RUMBLE lettering beside
// (QA fix B2) framed on the FLEXED left forearm + fist + his whole head (pushed in from C1demo)
const C1arm = (f: number, d = 0) => K(f, Ho(-0.22, 1.22, 2.2 - 0.01 * d), Ho(0.08, 1.36, 0), 40);
// ---- shot 2: THE MUSCLE HALL ----
// C2one: low, at a tiny worker's eye level: ONE rope + its front workers big (the striped fibre reads); C2wide: craned up + back: the sea of
// ropes + teams to the far end ("thousands"); C2twitch: a low medium on ~5 ropes, their front teams yanking out of step
const C2one = (f: number, d = 0) => K(f, Ar(0.85, 0.62, 1.05 - 0.01 * d), Ar(-0.05, 0.3, -1.3), 42);
// (QA fix B1) tilted down: the front row stands mid-frame ABOVE the caption band (floor below them), the sea runs off into the haze
const C2wide = (f: number, d = 0) => K(f, Ar(0.35, 2.4, 3.9 - 0.02 * d), Ar(-0.5, -0.7, -6.0), 50);
// (QA fix B5 / C6) a 3/4 from screen-right ABOVE the teams: five+ ropes run diagonally, the front haulers big, the floor not empty
const C2twitch = (f: number, d = 0) => K(f, Ar(0.95, 0.85, 1.95 - 0.01 * d), Ar(-0.25, 0.17, -1.6), 44);
// ---- shot 3: THE HUM LAB ----
// C3drum: the seismograph drum + its scribbling needle + the "20 / SEC" plaque big; C3ruler: the hearing ruler (the zone + the HUM marker
// below it) + the sleepy ear guard on his stool
const C3drum = (f: number, d = 0) => K(f, Lb(0.32, 1.02, 1.25 - 0.01 * d), Lb(-0.42, 1.12, -0.62), 40);
const C3ruler = (f: number, d = 0) => K(f, Lb(0.68, 1.35, 2.3 - 0.02 * d), Lb(0.95, 1.25, -2.0), 44);
// ---- shot 4: THE EAR CANAL: the whole diagonal canal (the thumb plug bottom-left, the eardrum top-right) in ONE still frame ----
const C4canal = (f: number, d = 0) => K(f, Er(0.05, 1.45, 4.6 - 0.02 * d), Er(0.05, 1.45, 0), 44);
// ---- shot 5: THE STAGE ----
// C5curtain: THE TURN: the curtain + the spotlight truss (the lamps clunking on) + the stage floor in ONE frame; C5squeeze: BEAN (head to
// knees) + the VU METER beside him (needle + red lamp big); C5hush: wider + lower: the quiet stage, BEAN in the one remaining spot, THE CRICKET
// by the footlights in frame
const C5curtain = (f: number, d = 0) => K(f, St(0.0, 1.7, 9.0 - 0.02 * d), St(0.0, 2.05, 0), 50);
const C5squeeze = (f: number, d = 0) => K(f, St(0.64, 1.3, 5.95 - 0.02 * d), St(0.64, 1.3, 0), 40);
// (QA-B C20) panned left: the meter leaves the frame whole (never cut in half); BEAN right of centre, the cricket left: a balanced two-shot
const C5hush = (f: number, d = 0) => K(f, St(-0.55, 1.15, 5.0 - 0.02 * d), St(-0.55, 0.95, 0), 44);
// ---- shot 6: THE MEME: a low hero angle, BEAN + his guitar-arm + head big, the mini-crowd's heads + raised hands along the frame bottom ----
// (QA-B fix 2 / 11) pulled back + lower: BEAN whole + big (the guitar fist clear of the amp), the cheering crowd's heads + hands along the bottom
const C6shred = (f: number, d = 0) => K(f, St(-0.02, 0.62, 4.5 - 0.03 * d), St(-0.02, 0.95, 0), 38);
// ---- shot 7: FOLLOW (BEAN + the FOLLOW sign beside him) + THE LOOP (the glide back to C1hook 1100-1122, then STILL) ----
const C7follow = (f: number, d = 0) => K(f, Ho(0.42, 0.9, 4.3 - 0.04 * d), Ho(0.42, 0.86, 0), 40);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(96), C1demo(126), C1demo(326), C1arm(352), C1arm(397, 1)],
  2: [C2one(397), C2one(410, 1), C2wide(438), C2wide(452, 1), C2twitch(484), C2twitch(548, 1)],
  3: [C3drum(548), C3drum(604, 1), C3ruler(630), C3ruler(690, 1)],
  4: [C4canal(690), C4canal(769, 1)],
  // (QA-B fix 3) the lamps clunk on in the wide (769-777), then the camera PUSHES IN on BEAN as the curtain rises (777-797): the payoff face
  // lands big (~38 % of the frame), the beams still pouring down on him from the top of the frame
  5: [C5curtain(769), C5curtain(777, 1), C5squeeze(797), C5squeeze(928, 1), C5hush(952), C5hush(999, 1)],
  6: [C6shred(999), C6shred(1060, 1)],
  7: [C7follow(1060), C7follow(1100, 1), C1hook(1122), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {
  // (QA fix B1) the "thousands" crane RISES first (an arc up + over the front teams: no heads sliced at the frame bottom, no fly-by), then backs off
  2: [{ k: [C2one(410, 1), K(424, Ar(0.7, 1.5, 2.3), Ar(-0.25, -0.1, -2.4), 48), C2wide(438)], rest: [true, true] }],
};
/** camera shakes: [frame, amplitude] (the spotlight clunk, "louder", the meme's first strum). NEVER in THE PAUSE (197-309). */
const KICKS: [number, number][] = [[771, 0.0015], [BEAT.louder, 0.004], [1000, 0.003]];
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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends (1146 == 0)
// (QA fix B7) the GARDEN (1 + 7) near-pinhole: the hedge + clouds stay crisp (7 == 1 at THE LOOP); hard cuts only between the values
const DOFK: [number, number][] = [[0, 0.025], [396, 0.025], [397, 0.08], [998, 0.08], [999, 0.1], [1059, 0.1], [1060, 0.025], [TOTAL, 0.025]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
