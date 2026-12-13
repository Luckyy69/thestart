// "Face Glow" (ULTRAWEAK PHOTON EMISSION: YOUR FACE IS GLOWING): Bean Stories short, timed to ~/glow-short/voice/words.json (68 words, the
// last word "facts." ends 22.92 s = frame 688; voice.wav 23.09 s; a 0.8 s pause is already in the voice before "Now the weird part"
// (camera. ends 389 -> Now 443)). TOTAL 723 frames (24.1 s) = the voice + a ~1.2 s loop tail (the FOLLOW sign POOFs, BEAN settles back into
// frame 0's pose). The mix is exactly MIX_SAMPLES = 1156800 samples at 48 kHz.
// THE FACT (SCRIPT.md): the human body really emits visible light: ultraweak photon emission, ~1000x weaker than the naked eye can detect,
// from metabolic chemistry (free radicals / reactive oxygen species made as cells burn food). Kobayashi, Kikuchi & Okamura (PLoS ONE 2009)
// imaged it with an ultra-sensitive cooled CCD camera in total darkness. THE TWIST: it follows a daily rhythm, lowest ~10 am, HIGHEST ~4 pm,
// and the FACE (the CHEEKS) glows more than the body (Kobayashi 2009; Van Wijk & Van Wijk 2005).
//
// ===================== THE CHANNEL UPDATE (2026-12-11, user-approved standard; third use after "Home Smell" + "Foot Six") =====================
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Glow.tsx exactly like six): "YOUR FACE / IS GLOWING" ("GLOWING" yellow),
//   white with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), TWO lines at the TOP below the watermark band (HOOK_TOP 0.125 ->
//   its bottom edge ~HOOK_BOTTOM 0.28 of the frame height), eases out by HOOK_OUT 70 (the cheek push starts 68), the key word punches on "glowing" 18. FRAME 0's
//   composition leaves room for it: BEAN's hair top sits BELOW HOOK_CLEAR_Y 0.31 in C1hook from 0 to 70; nothing important (his face, the
//   glow aura, the sun disc, a bright window edge, the lamp) under the letters. Captions OFF while the hook says the same words (CAP_OFF 0-28).
// 2 SHORT: 24.1 s, 5 shots, 4 hard cuts (86, 207, 420, 634), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact in line one ("Your face is glowing right now."), "Not a joke" (deadpan), ONE explanation (metabolism: the cell
//   furnace 86-180), why we can't see it (x1000 too weak 207-281), the proof (filmed in total darkness with a super camera 304-389), ONE twist
//   ("Now the weird part": 4 pm brightest 492-563 -> the CHEEKS glow the most 577-617), the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("glowing" 18, "light" 119, "cells" 165, "thousand" 232, "darkness"
//   347, "camera" 374, "four" 533, "cheeks" 585): glides >= 18 frames, eased, never a whip, never through a wall / prop / character + 4 HARD
//   CUTS (86 "Your body" THE CELL; 207 "Your eyes" back to THE BEDROOM (the mirror); 420 (in the pause) THE TURN; 634 "Follow") + THE LOOP
//   (722 flows into 0).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE BEDROOM "dusk" (a cosy kid's bedroom at the last of the day: the low pink-gold sun
//   slants in through the window on BEAN's LEFT (screen-right): a warm feathered strip across him + long shadows toward the lens, blue shade
//   everywhere else, haze + motes in the strip, the warm bedside lamp + a string of fairy lights) -> THE CELL "cell" (a cosy round furnace room
//   inside one of his cheek cells: the warm FURNACE fire + a hanging bulb + the low sun through round porthole windows; blue shade) -> "dusk"
//   again (the mirror) -> **LIGHTS OUT "darkness" (343-352): THE SCIENTIST yanks the blackout blind down (336-343) and flips the wall switch
//   (CLICK 347): the lamp + the fairy lights die, the room drops to a readable deep blue-black ("dark")** -> **THE TURN "Now the weird part"
//   (443, C4turn STILL): the big wall clock's hands SPIN forward (443-466) and stop on 4:00 with a DING, the blackout blind SNAPS UP by itself
//   (466-474) and the low golden 4 pm sun FLOODS in (LOOK_RAMPS dark -> afternoon 466-490): the cause (the clock + the snapping blind) and the
//   effect (the flood, long shadows toward the lens) in ONE frame** -> the twist in that sun -> FOLLOW = exactly the hook's "dusk" (THE LOOP;
//   after the hard cut 634 the blind is up and the dusk sun is back).
// 4 FACES one feeling per line (surprised wonder / "not a joke" deadpan / the cell crew: busy -> WHOOSH -> proud / BEAN squinting hard through
//   a magnifier, then deflated / curious -> startled in the dark -> "cheese" for the camera / awe in the sun / proud glowing / THE MEME /
//   proud FOLLOW); THE MEME ONLY at the peak (577-633): "THE PROUD NIGHTLIGHT" (memeAt): on "cheeks" (585) his two cheeks light up like little
//   round BULBS (warm yellow-white, bloom); he puffs them out, chin up, eyes CLOSED, a smug pursed little smile (pure pride: "I am a lamp");
//   a fluffy cartoon MOTH flutters in (590-618) and LANDS on his left cheek bulb (618); without moving his head ONE EYE pops open (612-620,
//   the other stays shut) and stares DEAD at the lens (a flat, unimpressed one-eyed deadpan), a second moth circles in (622-633). New: no
//   earlier short used it (six = side-eye of betrayal; smell = the green puffer; pulse = THE NOPE recoil; spare = shoplifter whistle; mirror =
//   the spliced face; float = forced grin + twitch; rumble = tongue-out rocker; ghost = see-through horror; shower = diva; twonose = deadpan
//   mugshot; ruler = swoon; eigengrau = head lid; swallow = sunglasses; nose = cross-eyes; onion = tear fountains; blind = hands-on-cheeks;
//   finger = x-ray bones; headrush = toilet strain; blush = tomato red; voice = heart eyes; tickle = laugh explosion; sneeze = shockwave;
//   chili = bulging eyes; hangry = rage; jerk = the falling ape; yawn = the enormous yawn): NOT cross-eyed, NOT a side-eye, NOT both eyes
//   deadpan (twonose): it is the ONE-EYE-OPEN stare out of a blissful puffed-cheek glow.
// Every character GENERIC: BEAN (the six / smell BEAN: same drawing, striped tee with SHORT SLEEVES, messy hair, red nose; STANDING (he never
// sits) in navy joggers + socks: his bedroom); THE SCIENTIST (shot 3: a generic bean in a white lab coat, round safety GOGGLES pushed up on
// the forehead (down over the eyes on the click), wild grey hair, a bow tie; no name, no badge text); THE CELL CREW (shot 2: two tiny bean
// WORKERS in orange overalls + yellow hard hats + sooty cheeks: WORKER A loads food from a crate onto the conveyor, WORKER B pulls the big
// furnace LEVER); THE MOTH (shot 4: a fluffy round cartoon moth: a round furry cream body, big soft wings with two eye-spots, feathery
// antennae; never a long body). No logos, brands, real people or platform UI. The FOLLOW sign is the generic pink pill on a pole.
// CHANNEL SAFETY (highest priority; six QA lessons): NO hand pose may read as an obscene gesture in ANY frame (never a lone upright middle
// finger; blends + flips included). There is NO pointing in this short; if a beat ever needs one, it is a clear INDEX with the THUMB visible
// and the other three fingers CURLED. Every hand is OPEN (palms: wonder, "ta-da", the shrug), a GRIP (the magnifier's handle, the blind's
// pull ring, the wall switch, the shutter bulb, the furnace lever, a food item in both hands, the FOLLOW pole) or a FIST. Nothing lewd or
// phallic: no long rounded skin-coloured shapes at hip level (no baguette, no shovel handle at the hips: the workers carry ROUND food at
// chest height, the lever is pulled from above), no hands at the crotch or lap (the resting hands hang OUT at his sides), no stretched
// forearms (clamp every IK reach: if a contract point is out of reach TELL THE LEAD), no tube-, worm-, tadpole- or sperm-like fx (the
// PHOTONS are ROUND DOTS, sparkles and little stars; the glow is a soft round aura; the moth's body is a round fluff ball). Arms never
// tangle across the chest (each hand stays on its own side; moves go out through the sides). Faces are never cropped in close-ups. Signs
// have poles. Labels >= 6 % of the frame height. Slates / labels appear only after the camera LANDS, never over a face.
// Watermark + captions + the hook text on (Glow.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines.
// No floating box sets. Every set has a VISIBLE light source.
// World units metres. PLACES (separate world offsets):
//   HOME (0,0,0)       THE BEDROOM (shots 1 hook, 3 the mirror + lights out + the super camera, 4 the turn + 4 pm + THE MEME, 5 follow =
//                      THE LOOP): a cosy kid's bedroom; BEAN STANDS at BEAN_L facing +z (his RIGHT = -x = screen-left in the front cameras);
//                      the WINDOW in the wall on his LEFT (x ROOM_X1, screen-right) with a BLACKOUT roller blind (rolled UP except 343-466);
//                      the bed (back-left), the nightstand + the bedside lamp, the cheval MIRROR (front-left), the big wall CLOCK (back wall,
//                      screen-right), the wall SWITCH (x1 wall, in front of the window).
//   CELL (1000,0,0)    THE CELL (shot 2): a round cosy furnace room inside one of his cheek cells: THE FURNACE (a round potbelly stove +
//                      its chimney up through the domed ceiling), THE CONVEYOR feeding food into its mouth, THE LEVER, two round PORTHOLES
//                      in the back wall looking out on the neighbouring cells (each with its own puffing chimney).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 723;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1156800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
export const CELL: V3 = [1000, 0, 0];

/** THE HOOK TEXT (lead overlay, Glow.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (2 lines at
 *  HOOK_SIZE px @1080). BEAN's hair top must sit below HOOK_CLEAR_Y in C1hook while it shows (cast + the cam pass check it). The key word
 *  punches on "glowing" (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["YOUR FACE", "IS *GLOWING*"];
export const HOOK_OUT = 70, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.28, HOOK_CLEAR_Y = 0.31, HOOK_SIZE = 150, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [18];
/** THE PAUSE (frames, [a, b)): the 0.8 s of silence after "...super camera." (ends 389) before "Now the weird part" (443). Shot 3 holds the
 *  dark room + the false-colour screen to the HARD CUT 420, then THE TURN's dark wide (C4turn) waits for "Now" (the clock starts at 443).
 *  CAP_OFF = captions hidden: 0-28 (the hook text already says "Your face is glowing"). */
export const PAUSE: [number, number] = [389, 443];
export const CAP_OFF: [number, number] = [0, 28];
/** THE LOOP period. 723 = 9 x 80.33: LOOP_N = 9 whole cycles per loop (one cycle = GLOW_P = 80.33 frames = ONE slow breath / glow
 *  shimmer). Every periodic idle in a looping shot (1 hook, 5 follow: the breathing, the glow shimmer, the fairy-light twinkle, curtain sway)
 *  is written as a function of cyc(f) (or a whole multiple), or is still at 0 and 723. RING_P = GLOW_P (kit compat name). */
export const LOOP_N = 9;
export const GLOW_P = TOTAL / LOOP_N;
export const RING_P = GLOW_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the bedroom at dusk; C1hook STILL 0-70 -> push -> C1cheek 86) ----
  your: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN BIG + whole, centred BELOW THE HOOK TEXT, in his dim cosy bedroom at
                  //   dusk, his FACE SOFTLY GLOWING (a warm round aura + rosy lit cheeks: glowAt), SURPRISED (brows up, eyes wide, a small "o"
                  //   mouth), both open palms raised beside his face at shoulder height, OUT at his sides ("wait... me?"), looking at the lens;
                  //   the aura shimmers from frame 1 (glowAt.pulse: cyc, loop-safe)
  glowing: 18,    // "GLOWING": the hook word punches; the aura swells (glowAt.swell), a few round sparkles twinkle off his cheeks
  right: 29,      // "right NOW (35).": he looks down at his own glowing palms, amazed (wonder 29-50)
  now: 35,
  not: 52,        // "NOT a JOKE (61).": THE DEADPAN: hands drop to his sides, a flat face straight at the lens, one slow blink (52-74)
  joke: 61,       //   -> the camera pushes toward his glowing cheek (70-86; his face stays WHOLE) -> HARD CUT 86 (match cut: cheek glow -> furnace)
  // ---- shot 2 THE CELL (HARD CUT 86; C2furnace STILL 86-128 -> glide -> C2wide STILL 150-207) ----
  your2: 86,      // "Your BODY gives off REAL LIGHT (119), from BURNING (141) FOOD (151) in your CELLS (165).": inside a cheek cell: the cosy furnace
  body: 92,       //   room: the conveyor carries an apple, a round bread roll, a cheese wedge into the furnace's glowing mouth; WORKER A loads
  real: 111,      //   food from a crate onto the belt; WORKER B grips the big lever and PULLS it on "real" (112-118) ->
  light: 119,     //   "LIGHT" 119: the furnace ROARS (a bright puff of fire in its mouth, the whole room flushes warm) and a burst of tiny ROUND
  burning: 141,   //   PHOTON sparkles puffs out of the chimney top and drifts up (round dots + little stars, never streaks); the crew cheers;
  food: 151,      //   "burning food" 141-157: an apple drops into the fire (a flare + sparkles); the camera glides back + up (128-150) ->
  cells: 165,     //   "CELLS" 165 (C2wide STILL): the porthole windows show the neighbouring cells, every one with its own chimney puffing photons
  // ---- shot 3 THE MIRROR + THE SUPER CAMERA (HARD CUT 207; C3mirror STILL 207-300 -> glide -> C3dark STILL 334-420) ----
  your4: 207,     // "Your EYES (214) are just a THOUSAND (232) times too WEAK (259) to SEE it (269).": BEAN leans to the cheval mirror, squinting
  eyes: 214,      //   HARD through a big magnifying glass in his RIGHT hand (his eye HUGE behind the lens: funny); THE GLOW-O-METER (a tall gauge
  thousand: 232,  //   on its stand, screen-right) pops up (222-230): its needle is stuck near the BOTTOM (his glow) far below the top "EYE" line;
  weak: 259,      //   on "thousand" 232 a big "×1000" arrow label stretches up between them; "too weak" 253-275: BEAN deflates (the magnifier
  see: 269,       //   droops, a disappointed pout); the gauge shrinks away (290-300)
  scientists: 304,// "SCIENTISTS (304) FILMED it in TOTAL (337) DARKNESS (347) with a SUPER CAMERA (374).": the camera glides back (300-334) and
  filmed: 320,    //   REVEALS THE SCIENTIST standing by the window behind a giant boxy camera on a tripod aimed at BEAN; BEAN does a startled
  total: 337,     //   double-take (306-312); the scientist YANKS the blackout blind down (336-343) and on "darkness" 347 flips the wall switch
  darkness: 347,  //   (CLICK): the lamp + fairy lights die, the room drops to deep blue-black ("dark"); BEAN's eyes wide in the dark, his faint
  super: 365,     //   glow barely there; "super camera" 365: the scientist pulls his goggles down + raises the shutter bulb; "CAMERA" 374: CLICK
  camera: 374,    //   (squeeze), a flash ring on the lens, and the camera's big back SCREEN shows BEAN's face as a glowing FALSE-COLOUR image
                  //   (purple -> blue -> green -> yellow, white-hot cheeks); BEAN peeks at the screen, then says "cheese" (a stiff grin) 384+
  // ---- shot 4 THE TURN + 4 PM + THE MEME (HARD CUT 420 in the pause; C4turn STILL 420-492 -> glide -> C4clock STILL 516-556 -> push ->
  //      C4meme STILL 578-634) ----
  now2: 443,      // "NOW the WEIRD (453) PART (460).": THE TURN: in the dark room the big wall clock's hands SPIN forward (443-466, a ratchet),
  weird: 453,     //   stopping on 4:00 with a DING (466); the blackout blind SNAPS UP by itself (466-474, the roller spins) and the low golden 4 pm
  part: 460,      //   sun FLOODS in (466-490); BEAN squints into it (468-480), then awe (482-500)
  your5: 492,     // "Your FACE GLOWS BRIGHTEST (517) at FOUR (533) in the AFTERNOON (544)...": the camera glides to the clock (492-516); "FOUR" 533
  brightest: 517, //   (C4clock STILL): the clock pulses on 4:00 (the "4 PM" window glows), and BEAN's face glow BRIGHTENS (533-560: glowAt.bright)
  four: 533,      //   -> proud wonder at his own glowing hands
  afternoon: 544,
  and: 577,       // "and your CHEEKS (585) GLOW the MOST (604).": the camera pushes in to his face (556-578, head ~40 %); THE MEME (577-633):
  cheeks: 585,    //   "THE PROUD NIGHTLIGHT": the cheeks light up like bulbs on "cheeks" 585 (a spring), puffed, eyes closed, smug; the MOTH
  glow: 595,      //   flutters in (590-618) and lands on his left cheek (618); ONE EYE pops open (612-620) and stares dead at the lens; a second
  most: 604,      //   moth circles in (622-633)
  // ---- shot 5 FOLLOW + THE LOOP (HARD CUT 634; C5follow STILL 634-690 -> glide -> C1hook STILL 714-723) ----
  follow: 634,    // "FOLLOW for more weird body FACTS (673).": back at dusk (the hook's light), the FOLLOW sign pops up on its pole in his LEFT
  facts: 673,     //   hand (screen-right, high beside his head, never across his face: 636-646); a proud glowing grin, a wink on "facts" (673)
  loop: 690,      // THE LOOP: the sign POOFs away (690-696: it shrinks into puffs, never a 1-frame pop); he settles back into the HOOK pose
  end: 723,       //   (694-716: palms up beside his face, surprised) as the camera glides back to C1hook (690-714) = frame 0
} as const;

export type Look = "dusk" | "dark" | "afternoon" | "cell";
export type Place = "home" | "cell";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 86, look: "dusk", place: "home", light: "golden" },       // THE HOOK: "Your face is glowing right now. Not a joke." (0-74)
  { id: 2, a: 86, b: 207, look: "cell", place: "cell", light: "golden" },     // THE CELL (HARD CUT): "Your body gives off real light, from burning food in your cells." (86-180)
  { id: 3, a: 207, b: 420, look: "dusk", place: "home", light: "golden" },    // THE MIRROR + LIGHTS OUT (dusk -> dark 343-352) + THE SUPER CAMERA (207-389)
  { id: 4, a: 420, b: 634, look: "dark", place: "home", light: "golden" },    // THE TURN (HARD CUT in the pause; dark -> afternoon 466-490) + 4 PM + THE MEME (443-617)
  { id: 5, a: 634, b: 723, look: "dusk", place: "home", light: "golden" },    // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (634-688)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["dusk", "dark", 343, 352, "home"],        // LIGHTS OUT: the blackout blind down (336-343) + THE CLICK 347 (the lamp + fairy lights die)
  ["dark", "afternoon", 466, 490, "home"],   // THE TURN "Now the weird part": the clock hits 4:00, the blind snaps up, the 4 pm sun floods in
];
/** shots that share another shot's (frozen) sun: every bedroom shot uses the hook's view (one world bearing everywhere; THE LOOP 5 == 1) */
export const SUN_FROM: Record<number, number> = { 3: 1, 4: 1, 5: 1 };
export const CUTS = [86, 207, 420, 634];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + FOLLOW (5) share the hook spot + light; THE LOOP: endAt at 723 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 5;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every bedroom shot */
export const inHome = (id: number) => inPlace(id, "home");
/** which 3D layer Glow.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- story state helpers ----------------
const ramp = (t: number, t0: number, d: number) => smooth((t - t0) / d);
const T = (f: number) => f / FPS;
const pulse = (t: number, t0: number, up: number, hold: number, down: number) => ramp(t, t0, up) * (1 - ramp(t, t0 + up + hold, down));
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period GLOW_P = 80.33 frames): seamless across THE LOOP */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or 1/17: one cycle per loop) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** the ring / glint phases (kit compat names): = cyc */
export const ringPh = (f: number) => cyc(f);
export const GLINT_P = RING_P;
export const glintPh = (f: number) => cyc(f);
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
/** THE HOOK (shot 1, 0-86). Values at frame 0 == endAt(5) at 723 (THE LOOP).
 *  surprise (0..1 THE SURPRISED face: brows up, eyes wide, a small "o" mouth, both OPEN palms raised beside his face at shoulder height OUT
 *  at his sides ("wait... me?"): 1 at 0, out 26-34), wonder (0..1 he looks down at his glowing palms, held at chest height OUT at his sides,
 *  amazed: 29-50), deadpan (0..1 "Not a joke": hands down to his sides, a flat face at the lens, 50-86), blink (envelope 63: one slow
 *  blink), pump (-1..1 the breathing idle: cycSin, loop-safe; fades 26-34), swell (envelope at "glowing" 18: the aura swells). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { surprise: 0, wonder: 0, deadpan: 0, blink: 0, pump: 0, swell: 0 };
  if (id !== 1) return Z;
  return {
    surprise: 1 - ramp(T(f), T(26), T(8)), wonder: ramp(T(f), T(29), T(6)) * (1 - ramp(T(f), T(48), T(6))), deadpan: ramp(T(f), T(50), T(5)),
    blink: wob(f, 63, 1, 5), pump: cycSin(f) * (1 - ramp(T(f), T(26), T(8))), swell: wob(f, 18, 1, 9),
  };
};

/** THE GLOW (BEAN's face light: the shared contract of cast (the cheek tint + bulbs on the head card), fx (the soft round AURA card behind
 *  his head: additive warm light, never a dark disc), lightfx (a faint warm spill on the wall behind him) and body (the false-colour screen
 *  image's brightness)). face (0..1 the aura strength as the VIEWER sees it), cheeks (0..1.4 the cheek glow: rosy tint ~0.3 -> lit BULBS 1+
 *  on "cheeks" 585, a spring), pulse (-1..1 the shimmer: cycSin(f, 2), loop-safe), bright (0..1 the 4 pm brighten 533-560), swell (envelope
 *  "glowing" 18). Shot by shot: 1 the soft hook glow (face .55, cheeks .3; frame 0 == 723); 2 none (no BEAN); 3 dimmer while he squints
 *  (.3 -> .12 on "too weak" 253-270), faint in the dark (.2 from 347: it is "too weak to see"); 4 faint in the dark, .5 in the sun (466-490),
 *  BRIGHT on "four" (533-560: 1), the CHEEKS 585 (1.4 spring, held); 5 back to the hook glow by 696 (THE LOOP). */
export const glowAt = (id: number, t: number) => {
  const f = t * FPS, pulse = cycSin(f, 2);
  let face = 0, cheeks = 0, bright = 0, swell = 0;
  if (id === 1) { face = 0.85; cheeks = 0.4; swell = wob(f, 18, 1, 9); }
  else if (id === 3) { face = keys(f, [[207, 0.6], [253, 0.6], [270, 0.22], [300, 0.22], [334, 0.3], [345, 0.25], [352, 0.34]])[0]; cheeks = face * 0.7; }
  else if (id === 4) {
    bright = ramp(T(f), T(533), T(27));
    face = keys(f, [[420, 0.34], [466, 0.34], [490, 0.5]])[0] + 0.5 * bright;
    cheeks = keys(f, [[420, 0.24], [466, 0.24], [490, 0.3]])[0] + 0.25 * bright + 1.0 * Math.max(0, spring(f, 583, 0.5, 5));
  } else if (id === 5) {
    const back = ramp(T(f), T(690), T(6));
    face = 0.85 + 0.15 * (1 - back) * ramp(T(f), T(640), T(10)); cheeks = 0.4 + 0.15 * (1 - back) * ramp(T(f), T(640), T(10));
  }
  return { face, cheeks, pulse, bright, swell };
};

/** THE CELL (shot 2, local to CELL). belt (metres the conveyor has run: smooth, + toward the furnace mouth; the food items sit every
 *  ITEM_GAP along it: body foodAt), loadPh (0..1 WORKER A's load cycle (one per ITEM_GAP of belt): 0 bend to the crate, .35 lift the item in
 *  BOTH hands to chest height, .6 place it on the belt, 1 back), lever (0..1 WORKER B pulls the big lever DOWN from above: 106-118, back up
 *  140-150), roar (envelope 119: the furnace's fire puff + the room flush), fire (0..1+ the furnace mouth's brightness: .6 idle, a roar
 *  spike, a flare when the apple drops in at 141), puff (0..1 the PHOTON stream out of the chimney: a burst on 119, then steady puffs to the
 *  cut; props_glphoton), cheer (0..1 the crew's cheer 121-140), neighbours (0..1 the neighbouring cells' chimneys puffing 150-207). */
export const ITEM_GAP = 0.42;
export const cellAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { belt: 0, loadPh: 0, lever: 0, roar: 0, fire: 0, puff: 0, cheer: 0, neighbours: 0 };
  const belt = 0.012 * (f - 86) + 0.15 * smooth((f - 112) / 12), lever = keys(f, [[104, 0], [112, 0.15], [118, 1], [140, 1], [150, 0]])[0];
  return {
    belt, loadPh: (belt / ITEM_GAP) % 1, lever, roar: wob(f, 119, 1, 10), fire: 0.6 + 0.8 * wob(f, 119, 1, 12) + 0.5 * wob(f, 141, 1, 8),
    puff: Math.max(0.35 * ramp(T(f), T(88), T(6)), wob(f, 119, 1, 20) + 0.45 * ramp(T(f), T(119), T(8))), cheer: ramp(T(f), T(121), T(4)) * (1 - ramp(T(f), T(138), T(8))),
    neighbours: ramp(T(f), T(146), T(10)),
  };
};

/** THE MIRROR (shot 3, 207-334). lean (0..1 BEAN leans toward the cheval mirror (screen-left) 207-215), glass (0..1 the magnifying glass up
 *  at his eye in his RIGHT hand 207-216: the eye HUGE behind the lens; the handle in his fist, held OUT at his side, never across his chest),
 *  squint (0..1 the hard squint of the other eye 214-253), gauge (0..1.1 THE GLOW-O-METER on its stand pops in 222-230 (overshoot), shrinks
 *  away 290-300), times (0..1 the "×1000" arrow label growing UP from the needle to the EYE line 230-238), deflate (0..1 "too weak to see":
 *  the magnifier droops to his side, a disappointed pout, shoulders sag 255-275), startle (envelope 308: the double-take at the scientist,
 *  revealed by the glide). */
export const mirrorAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { lean: 0, glass: 0, squint: 0, gauge: 0, times: 0, deflate: 0, startle: 0 };
  return {
    lean: ramp(T(f), T(207), T(8)) * (1 - ramp(T(f), T(296), T(10))), glass: ramp(T(f), T(201), T(10)) * (1 - ramp(T(f), T(262), T(12))),   // QA fix B14: already lifting on the cut (never at hip height)
   
    squint: ramp(T(f), T(212), T(4)) * (1 - ramp(T(f), T(253), T(6))),
    gauge: f < 222 || f >= 300 ? 0 : keys(f, [[222, 0], [227, 1.1], [230, 1], [290, 1], [300, 0]])[0], times: ramp(T(f), T(222), T(8)) * (f < 300 ? 1 : 0),
    deflate: ramp(T(f), T(255), T(12)) * (1 - ramp(T(f), T(300), T(10))), startle: wob(f, 308, 1, 8),
  };
};

/** LIGHTS OUT (shot 3 from 330; shot 4 to the turn): the shared contract of body (the blackout blind, the switch, the lamp + fairy lights
 *  emissive), lightfx (the strip + lamp pool die), cast (the scientist's LEFT hand on the blind's pull ring 334-343, then on the wall switch
 *  344-347) and looks (the LOOK ramp dusk -> dark 343-352). blind (0..1 the blackout blind's DOWN fraction: 0 = rolled up; pulled down
 *  336-343; shot 4: 1 until THE SNAP 466-474 (a bounce, then 0)), spin (rad: the roller's spin on the snap), sw (0/1 the wall switch: 1 =
 *  on; flips at 347 over 2 frames), lamp (1..0 the bedside lamp + the fairy lights: die over 347-350; 0 in shot 4 (the sun replaces them)),
 *  dark (0..1 = the dusk -> dark ramp 343-352 / the dark -> afternoon ramp 466-490 inverted), click (envelope 347). */
export const lightsOutAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 3) {
    return {
      blind: smooth((f - 336) / 7), spin: 0, sw: f < 346 ? 1 : f >= 348 ? 0 : 1 - (f - 346) / 2, lamp: 1 - ramp(T(f), T(347), T(3)),
      dark: ramp(T(f), T(343), T(9)), click: wob(f, 347, 1, 5),
    };
  }
  if (id === 4) {
    const snap = f < 466 ? 0 : keys(f, [[466, 0], [472, 1.04], [475, 0.98], [478, 1]])[0];
    return { blind: 1 - snap, spin: f < 466 ? 0 : 16 * glide((f - 466) / 14), sw: 0, lamp: 0, dark: 1 - ramp(T(f), T(466), T(24)), click: 0 };
  }
  return { blind: 0, spin: 0, sw: 1, lamp: 1, dark: 0, click: 0 };
};

/** THE SUPER CAMERA + THE SCIENTIST (shot 3; the scientist + the rig are only drawn in shot 3). reveal (0..1 the glide reveals him 300-334:
 *  a little wave of his free RIGHT hand 316-326 (an OPEN palm)), pull (0..1 his LEFT hand GRIPS the blind's pull ring (body blindAt.ring)
 *  332-336 and pulls it down 336-343), flip (0..1 his LEFT hand moves to the wall switch (SWITCH_L) 343-346 and flips it on 347), goggles
 *  (0..1 the goggles come down over his eyes 362-368), bulb (0..1 his RIGHT hand raises the shutter BULB (a rubber squeeze bulb on a cable
 *  to the camera) 365-372), click (envelope 374: he SQUEEZES the bulb (a fist), the lens flash ring, the shutter), screen (0..1 the camera's
 *  back screen shows the FALSE-COLOUR FACE: it develops 375-384, held), cheese (0..1 BEAN's stiff "cheese" grin at the camera 384-420),
 *  peek (0..1 BEAN's eyes slide to the screen 378-386). */
export const superCamAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { reveal: 0, pull: 0, flip: 0, goggles: 0, bulb: 0, click: 0, screen: 0, cheese: 0, peek: 0 };
  return {
    reveal: ramp(T(f), T(300), T(34)), pull: ramp(T(f), T(332), T(4)) * (1 - ramp(T(f), T(343), T(3))), flip: ramp(T(f), T(343), T(3)) * (1 - ramp(T(f), T(352), T(8))),
    goggles: ramp(T(f), T(362), T(6)), bulb: ramp(T(f), T(365), T(7)), click: wob(f, 374, 1, 6), screen: ramp(T(f), T(375), T(9)),
    cheese: ramp(T(f), T(384), T(6)), peek: ramp(T(f), T(378), T(6)) * (1 - ramp(T(f), T(384), T(4))),
  };
};

/** THE TURN (shot 4, 420-500). hour (the wall clock's displayed time in hours on a 12-h dial, continuous: 7.25 (dusk, in the dark) -> it
 *  SPINS forward 443-466 (eased, ~2 whole turns of the hour hand's worth = +20.75 h) -> 4.0 exactly at 466 (4 pm next day), held; body
 *  clockAt draws the hands from it), ding (envelope 466: the clock pulses + DINGs on 4:00), squint (0..1 BEAN squints into the flood
 *  468-480), awe (0..1 482-516: open-mouthed awe, palms up OUT at his sides), flood (0..1 = the LOOK ramp 466-490). */
export const turnAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { hour: id === 3 ? 7.25 : 7.0, ding: 0, squint: 0, awe: 0, flood: 0 };
  return {
    hour: 7.25 + 20.75 * glide((f - 443) / 23), ding: wob(f, 466, 1, 8), squint: ramp(T(f), T(468), T(3)) * (1 - ramp(T(f), T(480), T(6))),
    awe: ramp(T(f), T(482), T(6)) * (1 - ramp(T(f), T(516), T(8))), flood: ramp(T(f), T(466), T(24)),
  };
};
/** 4 PM (shot 4, 516-578). clockPulse (envelope 533: the clock face + its "4 PM" window pulse on "four"), proud (0..1 proud wonder at his
 *  brightening glow 536-578: he holds both OPEN palms up at chest height OUT at his sides and admires them), bright = glowAt.bright. */
export const fourAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { clockPulse: 0, proud: 0 };
  return { clockPulse: wob(f, 533, 1, 10), proud: ramp(T(f), T(536), T(8)) * (1 - ramp(T(f), T(574), T(6))) };
};
/** THE MEME (shot 4, 577-634: "THE PROUD NIGHTLIGHT"; see the header). puff (0..1 the cheeks puffed out 581-588), bliss (0..1 eyes CLOSED,
 *  chin up, a smug pursed little smile 580-634), cheeks = glowAt.cheeks (the BULBS spring on 585), eyeOpen (0..1 ONE eye (his LEFT, the
 *  moth side = screen-right) pops open 612-620 and stares dead at the lens: flat lid, tiny pupil; the other stays shut), meme (0..1 THE MEME
 *  face on from 578). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { puff: 0, bliss: 0, eyeOpen: 0, meme: 0 };
  return { puff: ramp(T(f), T(581), T(7)), bliss: ramp(T(f), T(580), T(6)), eyeOpen: ramp(T(f), T(612), T(8)), meme: ramp(T(f), T(577), T(4)) };
};
/** THE MOTHS (shot 4; world): i = 0 the lander, 1 the second moth. C (world: the body centre), flap (wing phase -1..1, smooth, ~5 frames per
 *  flap; slows to a gentle fan once landed), on (0..1 visible: fly in from screen-right 590 (i 0) / 622 (i 1); never pops: it enters from
 *  outside the frame), landed (0..1 i 0 lands ON the left cheek bulb at 618 (MOTH_LAND, relative to his head: cast reads headAt)), yaw (the
 *  facing, rad). The flight path is a loopy flutter (two eased sine wiggles) toward the cheek; i 1 circles his head (an orbit, never in
 *  front of his eyes). */
export const mothAt = (id: number, t: number, i: 0 | 1) => {
  const f = t * FPS, H: V3 = at(BEAN_L, 0, BEAN_HEAD_Y, 0.02), land: V3 = at(H, MOTH_LAND[0], MOTH_LAND[1], MOTH_LAND[2]);
  const Z = { C: H, flap: 0, on: 0, landed: 0, yaw: 0 };
  if (id !== 4) return Z;
  if (i === 0) {
    if (f < 590) return Z;
    const u = smooth((f - 590) / 28), start: V3 = at(H, 1.1, 0.35, 0.3);
    const p = mixV(start, land, u), w = (1 - u) * 0.08;
    return { C: [p[0], p[1] + w * Math.sin((f - 590) * 0.45), p[2] + w * Math.cos((f - 590) * 0.31)] as V3, flap: Math.sin(f * (u < 1 ? 1.3 : 0.35)), on: 1, landed: f >= 618 ? 1 : 0, yaw: 0 };
  }
  if (f < 622) return Z;
  const a = 0.25 + (f - 622) * 0.12, r = 0.34 - 0.05 * smooth((f - 622) / 11);
  return { C: [H[0] + r * Math.cos(a) + 0.6 * (1 - smooth((f - 622) / 8)), H[1] + 0.22 + 0.03 * Math.sin(f * 0.4), H[2] + 0.12 + 0.1 * Math.sin(a)] as V3, flap: Math.sin(f * 1.3), on: 1, landed: 0, yaw: a };
};
/** FOLLOW + THE LOOP (shot 5, the bedroom, the hook's dusk light). sign (0..1.06 the FOLLOW sign in his LEFT hand's grip, high beside his head
 *  screen-right: it rises 636-646 (overshoot), held; 0 from 696), grin (0..1 a proud glowing grin 640-690), wink (envelope 673 "facts"),
 *  poof (0..1 the sign shrinks into puffs 690-696), host (0..1 he settles back into the HOOK pose 694-716: both OPEN palms up beside his
 *  face OUT at his sides), pump (the hookAt pump idle, loop-safe, fading in 704-716), surprise (0..1 the frame-0 surprised face 698-716).
 *  THE LOOP rule: at 723 every value equals hookAt / glowAt at 0 and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, wink: 0, poof: 0, host: 0, pump: 0, surprise: 0 };
  if (id !== 5) return Z;
  return {
    sign: f < 636 || f >= 696 ? 0 : keys(f, [[636, 0], [642, 1.06], [646, 1]])[0], grin: ramp(T(f), T(640), T(6)) * (1 - ramp(T(f), T(694), T(10))), wink: wob(f, 673, 1, 7),
    poof: ramp(T(f), T(690), T(6)), host: keys(f, [[694, 0], [716, 1]])[0], pump: cycSin(f) * ramp(T(f), T(704), T(12)), surprise: ramp(T(f), T(698), T(18)),
  };
};
// ---------------- BEAN's BODY CONTRACT (the six / smell BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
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
 *  the middle knuckle raised. There is NO pointing in "Face Glow" (if a beat ever needs one: "point" = a clear INDEX, the THUMB
 *  VISIBLE, the other three fingers CURLED, never straight up at the lens, never edge-on: safeTurn(.., keepIndex)).
 *  Every other hand is OPEN (four fingers together), a GRIP (the chair seat edge OUT at his hip side, the blind's pull ring, the puppet bars,
 *  the sign pole) or a FIST. NO hand at the crotch or lap; no hand near a nose. Every twist through edge-on goes through cast.ts `safeTurn`.
 *  Arms never tangle or cross the chest. */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE BEDROOM (local to HOME; shots 1, 3, 4, 5). A cosy kid's bedroom (floor GROUND_Y, x ROOM_X0..ROOM_X1, the back wall ROOM_BACK_Z, the
 *  front wall ROOM_FRONT_Z behind every camera, ceiling ROOM_CEIL). BEAN STANDS at BEAN_L facing +z (toward the cameras; his RIGHT = -x =
 *  screen-left). THE WINDOW is in the RIGHT-HAND WALL (x ROOM_X1 = on BEAN's LEFT, screen-right): centre WIN_C, WIN_W along z x WIN_H; THE
 *  BLACKOUT BLIND hangs inside it from its roller box at BLIND_TOP (body blindAt: rolled UP except 336-474), its PULL RING hangs RING_DROP
 *  below the blind's bottom bar at x BLIND_X, z RING_Z (the scientist's LEFT-hand grip target). THE WALL SWITCH (SWITCH_L, on the x1 wall in
 *  front of the window: a big cartoon toggle plate). Outside the window: a garden + rooftops + the LOW SUN (ROOM_SUN_BEARING / EL: the dusk
 *  sun; AFTERNOON_SUN_EL the 4 pm sun, same bearing) = the visible source. THE BED along the back-left (BED_L its footprint centre, BED_W
 *  along x, BED_D along z, mattress top BED_H). THE NIGHTSTAND + THE BEDSIDE LAMP (LAMP_L its base, the shade at LAMP_H: a warm visible
 *  source, switched off at 347). THE FAIRY LIGHTS (a string of round warm bulbs along the back wall above the bed: FAIRY_Y). THE CHEVAL
 *  MIRROR (front-left of BEAN: MIRROR_L its footprint centre, the glass centre MIRROR_C, MIRROR_W x MIRROR_H, yawed MIRROR_YAW toward BEAN +
 *  the C3mirror camera; cast draws BEAN's REFLECTION as a MIRRORED card behind the glass at mirrorReflect()). THE GLOW-O-METER (GAUGE_L its
 *  stand's foot, screen-right of BEAN; the dial board GAUGE_W x GAUGE_H centred GAUGE_C: shot 3 only). THE SCIENTIST (SCI_L his soles, by the
 *  window) + THE SUPER CAMERA on its tripod (RIG_L the tripod's foot centre, its lens at RIG_LENS aimed at BEAN's face, its BACK SCREEN centred
 *  SCREEN_C, SCREEN_W x SCREEN_H, facing SCREEN_YAW (toward C3dark)): shot 3 only. THE WALL CLOCK (back wall, screen-right of BEAN's head:
 *  CLOCK_C its face centre, radius CLOCK_R; a "4 PM" window under the hands). */
export const ROOM_X0 = -2.4, ROOM_X1 = 1.35, ROOM_BACK_Z = -1.6, ROOM_FRONT_Z = 4.4, ROOM_CEIL = 2.6;
export const BEAN_L: V3 = [0, GROUND_Y, 0];
/** (kit compat) the hook spot = BEAN_L */
export const BEAN_HOOK_L: V3 = BEAN_L;
export const WIN_C: V3 = [ROOM_X1, 1.4, -0.55], WIN_W = 1.0, WIN_H = 1.2;
export const BLIND_TOP = WIN_C[1] + WIN_H / 2 + 0.06, BLIND_X = ROOM_X1 - 0.07, RING_Z = WIN_C[2] + 0.48, RING_DROP = 0.3;
export const SWITCH_L: V3 = [ROOM_X1 - 0.02, 1.02, 0.9];
export const BED_L: V3 = [-1.45, GROUND_Y, -0.55], BED_W = 1.05, BED_D = 2.0, BED_H = 0.5;
export const LAMP_L: V3 = [-0.72, GROUND_Y, -1.3], NIGHTSTAND_H = 0.55, LAMP_H = 0.95;
export const FAIRY_Y = 1.85;
export const MIRROR_L: V3 = [-0.66, GROUND_Y, 0.5], MIRROR_C: V3 = [-0.66, 1.12, 0.5], MIRROR_W = 0.55, MIRROR_H = 1.3, MIRROR_YAW = 0.75;
export const GAUGE_L: V3 = [0.33, GROUND_Y, 0.5], GAUGE_C: V3 = [0.33, 1.22, 0.5], GAUGE_W = 0.3, GAUGE_H = 0.85;
// QA fix A1: he stands forward + left (right behind his camera), so the ring + the switch sit screen-right of his head, never behind it
export const SCI_L: V3 = [0.6, GROUND_Y, 1.0], SCI_SC = 1.0;
/** where he waits off-frame (screen-right of C3mirror) before he scoots in during the reveal glide 302-330 */
export const SCI_IN: V3 = [1.05, GROUND_Y, 0.5];
// cam pass: the rig stands front-right of BEAN, well in front of the scientist (outside C3mirror's frame: it covered the gauge), the lens
// low + level, aimed at BEAN; the monitor clear in front of the body, facing C3dark, BELOW the scientist's head + hands (it hid his head)
export const RIG_L: V3 = [0.718, GROUND_Y, 1.197], RIG_LENS: V3 = [0.6, 0.9, 1.0], SCREEN_C: V3 = [0.604, 0.92, 1.442], SCREEN_W = 0.4, SCREEN_H = 0.296, SCREEN_YAW = -0.436;
export const CLOCK_C: V3 = [0.72, 1.78, ROOM_BACK_Z + 0.03], CLOCK_R = 0.3;
/** THE MOTH's landing spot on BEAN's LEFT cheek (screen-right), relative to his head centre (metres, his card plane, before the head tilt) */
export const MOTH_LAND: V3 = [0.12, -0.06, 0.12];
export const ROOM_SUN_BEARING = 345, ROOM_SUN_EL = 5, AFTERNOON_SUN_EL = 12;
/** the reflected position of a world point in the mirror plane (cast: BEAN's mirrored reflection card's soles) */
export const mirrorReflect = (p: V3): V3 => {
  const n: V3 = [Math.sin(MIRROR_YAW), 0, Math.cos(MIRROR_YAW)], d = (p[0] - MIRROR_C[0]) * n[0] + (p[2] - MIRROR_C[2]) * n[2];
  return [p[0] - 2 * d * n[0], p[1], p[2] - 2 * d * n[2]];
};

/** THE CELL (local to CELL; shot 2): a round cosy furnace room inside a cheek cell (floor GROUND_Y, x CL_X0..CL_X1, back wall CL_BACK_Z, front
 *  wall CL_FRONT_Z behind every camera, a DOMED ceiling peaking at CL_CEIL). THE FURNACE (a round potbelly stove: FURNACE_L its footprint
 *  centre, FURNACE_R its belly radius, FURNACE_H its top; the glowing MOUTH (a round hatch) facing +z at FURNACE_MOUTH; THE CHIMNEY from its
 *  top straight up through the dome: CHIMNEY_TOP = where the photons puff out, above the roof line inside a round roof hatch). THE CONVEYOR
 *  (screen-left of the furnace: from BELT_A (the crate end) to BELT_B (the mouth end), top BELT_H). THE LEVER (screen-right of the furnace:
 *  its pivot LEVER_L, its grip at the top of a red handle LEVER_LEN long; cellAt.lever pulls it DOWN toward +z). THE CRATE of food (CRATE_L).
 *  WORKER A (WORKER_A_L, by the crate, facing the belt) + WORKER B (WORKER_B_L, beside the lever), both WORKER_SC. Two round PORTHOLES in the
 *  back wall (PORT_C, PORT_D across) look out on the neighbouring cells (NEIGHBOURS: their dome tops + chimney tops, local to CELL). The low
 *  sun (CELL_SUN_BEARING / EL) shines in through the portholes = a visible source (with the fire and a hanging bulb CELL_BULB). */
export const CL_X0 = -3.0, CL_X1 = 3.0, CL_BACK_Z = -2.2, CL_FRONT_Z = 5.4, CL_CEIL = 3.6;
export const FURNACE_L: V3 = [0, GROUND_Y, -0.7], FURNACE_R = 0.5, FURNACE_H = 1.25;
export const FURNACE_MOUTH: V3 = [0, 0.62, -0.7 + 0.48];
export const CHIMNEY_TOP: V3 = [0, CL_CEIL + 0.25, -0.7];
export const BELT_A: V3 = [-1.7, 0.62, -0.05], BELT_B: V3 = [-0.42, 0.62, -0.2], BELT_H = 0.62;
// QA fix B5: a lower, shorter lever: WORKER B's fists stay at chest height (never at his brow)
export const LEVER_L: V3 = [0.75, 0.25, -0.45], LEVER_LEN = 0.36;
export const CRATE_L: V3 = [-2.05, GROUND_Y, 0.25];
export const WORKER_A_L: V3 = [-1.55, GROUND_Y, 0.42], WORKER_B_L: V3 = [1.05, GROUND_Y, -0.1], WORKER_SC = 0.72;
export const PORT_C: [V3, V3] = [[-1.6, 1.95, CL_BACK_Z], [1.6, 1.95, CL_BACK_Z]], PORT_D = 1.0;
// QA fix A4: ONE dome per porthole, set far enough back on C2wide's sight line through each porthole that its dome top, its chimney (top in
// the glass's upper half) and the puffs above it all sit inside the glass
export const NEIGHBOURS: V3[] = [[-4.58, 0, -18], [5.36, 0, -18]];
export const CELL_BULB: V3 = [-0.9, 2.7, 0.6];
export const CELL_SUN_BEARING = 265, CELL_SUN_EL = 8;
/** the belt position of food item k (0, 1, 2, ...: they cycle roll, apple, cheese, pear; item 0 (the roll) drops in ~118, item 1 (the apple) ~141 = "burning") at (id, t): u along BELT_A -> BELT_B (0..1; > 1 =
 *  dropped into the mouth: hidden), and its world point on the belt top. Body draws the items; WORKER A's hands hold item k while
 *  cellAt.loadPh < 0.6 (cast: the hands ON the item, both hands, chest height). */
export const FOOD_KINDS = ["roll", "apple", "cheese", "pear"] as const;
export const foodAt = (id: number, t: number, k: number) => {
  const C = cellAt(id, t), L = Math.hypot(BELT_B[0] - BELT_A[0], BELT_B[2] - BELT_A[2]), u = (C.belt + 0.9 - k * ITEM_GAP) / L;
  const p = mixV(BELT_A, BELT_B, clamp01(u));
  // THE CARRY (u in [-gap, 0)): the item is in WORKER A's hands (cast draws it there: crate -> chest -> belt start); body draws it ONLY from
  // u >= 0, the frame he sets it down, so it never doubles at the belt start. carry 0..1 = his load cycle for this item.
  const gq = ITEM_GAP / L, carry = u < 0 && u >= -gq ? (u + gq) / gq : 0;
  return { kind: FOOD_KINDS[k % FOOD_KINDS.length], u, P: at(CELL, p[0], BELT_H + 0.06, p[2]) as V3, carry, onBelt: u >= 0 && u <= 1 };
};

// ---------------- soles (world) ----------------
const Hm = (x: number, y: number, z: number): V3 => at(HOME, x, y, z);
const Ce = (x: number, y: number, z: number): V3 => at(CELL, x, y, z);
const mixV = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** BEAN's SOLES (world): BEAN_L standing in every bedroom shot (he never walks). Shot 2 has no BEAN (returns BEAN_L). */
export const beanSoles = (_id: number, _t: number): V3 => Hm(...BEAN_L);
/** THE SCIENTIST's soles (world, shot 3: by the window) */
export const scientistSoles = (_id: number, t: number): V3 => {
  const f = t * FPS, u = smooth((f - 302) / 28), hop = 0.025 * Math.abs(Math.sin(Math.PI * 4 * u)) * (u > 0 && u < 1 ? 1 : 0);
  return Hm(SCI_IN[0] + (SCI_L[0] - SCI_IN[0]) * u, SCI_L[1] + hop, SCI_IN[2] + (SCI_L[2] - SCI_IN[2]) * u);
};
/** THE CELL WORKERS' soles (world, shot 2) */
export const workerSoles = (_id: number, _t: number, w: "A" | "B"): V3 => Ce(...(w === "A" ? WORKER_A_L : WORKER_B_L));

/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL, RL_PAL, TN_PAL: the copied kits import them) + SX_PAL */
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
/** "Face Glow"'s things. THE GLOW: a warm peach-gold aura (glow / glowHi core), the cheek BULBS warm yellow-white (bulb / bulbHi). THE
 *  PHOTONS: round dots + tiny 4-point stars, pale gold + white (photon / photonHi), never streaks. THE FALSE-COLOUR image (the super camera's
 *  screen): fc0 deep purple (background) -> fc1 blue -> fc2 teal-green -> fc3 yellow -> fc4 white-hot (the cheeks). BEAN: the striped tee,
 *  navy joggers, cosy grey socks. THE BEDROOM: soft lilac walls, a honey floor, a mint rug, a patchwork quilt on the bed, a navy BLACKOUT
 *  blind, warm lamp + fairy-light bulbs, a cream wall clock with a red rim. THE CELL: a rosy-peach rounded chamber (soft membrane-cushion wall
 *  panels: cute, never anatomical, nothing wet), a cast-iron black-red potbelly FURNACE with brass trim, a teal conveyor, a red lever, food
 *  (a red apple, a golden round bread roll, a yellow cheese wedge, a green pear), the crew in orange overalls + yellow hard hats. THE
 *  SCIENTIST: a white lab coat, round teal goggles, grey hair, a red bow tie; THE SUPER CAMERA: a chunky slate-grey box, a big black lens with
 *  a teal ring, a silver tripod. THE GLOW-O-METER: a cream dial board, a red needle, a teal EYE line at the top. THE MOTH: cream fluff, soft
 *  tan wings with brown eye-spots. The FOLLOW sign = the pink pill. */
export const GL_PAL = {
  stripeRed: "#e0303a", stripeCream: "#fff0d8", skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", jogger: "#2c3a6a", sock: "#c8ccd8",
  glow: "#ffc890", glowHi: "#fff2d0", bulb: "#fff0a0", bulbHi: "#ffffff", cheek: "#ff8a8a", photon: "#ffe27a", photonHi: "#fffbe8",
  fc0: "#1a0838", fc1: "#2a3ad8", fc2: "#20c8a0", fc3: "#ffe03a", fc4: "#fffef0",
  wall: "#d8c8ec", wallDk: "#a898c8", skirting: "#fff4e4", floor: "#c8945a", floorDk: "#8a5a32", rug: "#8ad8b8", quilt: "#ff9a8a", quiltB: "#ffe08a",
  bedWood: "#b8743a", blackout: "#24305a", blackoutDk: "#141a38", ring: "#d8a83a", window: "#cfe6ff", lampShade: "#ffd090", lamp: "#ffd27a",
  fairy: "#ffd890", mirrorFrame: "#c8945a", glass: "#cfe0f0", clock: "#fff4dc", clockRim: "#e0403a", clockHand: "#241726",
  switchPlate: "#fff8ee", garden: "#7cc04a", gardenDk: "#3e8a3a", sky: "#ffb880", sun: "#ffd890",
  cellWall: "#ffb8a0", cellWallDk: "#e08a7a", cellFloor: "#c87a6a", cellFloorDk: "#9a5a50", furnace: "#3a2a2e", furnaceHi: "#6a4a4a", brass: "#d8a83a",
  fire: "#ff8a2a", fireHi: "#fff0a0", belt: "#2aa8a0", beltDk: "#1a7a74", lever: "#e0303a", crate: "#c8945a",
  apple: "#e8303a", roll: "#e8a84a", cheese: "#ffd84a", pear: "#9ad84a",
  overall: "#ff8a2a", overallDk: "#c85a1a", hardhat: "#ffd23a", soot: "#5a4a4a",
  coat: "#f8f8ff", coatDk: "#c8d0e0", goggles: "#3ac8c0", sciHair: "#c8c8d0", bowtie: "#e0303a", camBody: "#4a5060", camDk: "#2a2e38", lens: "#141418", lensRing: "#3ac8c0",
  tripod: "#c8ccd4", gaugeBoard: "#fff4dc", needle: "#e0303a", eyeLine: "#2aa8a0", label: "#ffffff", labelInk: "#241726",
  moth: "#f4ecd8", mothWing: "#d8b88a", mothSpot: "#7a5a3a",
  follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};
/** (kit compat) "Foot Six"'s palette name: the copied six kits may still reference SX_PAL */
export const SX_PAL = {
  ...GL_PAL, sockStripe: "#e0403a", sockDk: "#a8acb8", chair: "#b8743a", chairDk: "#7a4a22", cushion: "#e0403a",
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
// your 0 face 7 is 15 GLOWING 18 right 29 now 35 | not 52 a 58 joke 61 | (push 70-86) | your 86 (HARD CUT, THE CELL) body 92 gives 99 off 106
// real 111 LIGHT 119 | from 134 burning 141 food 151 (glide 128-150) in 158 your 161 CELLS 165 | your 207 (HARD CUT, THE MIRROR) eyes 214 ...
// THOUSAND 232 times 244 too 253 weak 259 to 265 see 269 it 275 | (glide 300-334) scientists 304 filmed 320 it 329 in 333 total 337 DARKNESS
// 347 with 358 a 363 super 365 CAMERA 374 | [THE PAUSE 389-443; HARD CUT 420 THE TURN] NOW 443 the 450 weird 453 part 460 | (glide 492-516)
// your 492 face 499 glows 506 brightest 517 at 529 FOUR 533 in 538 the 541 afternoon 544 | (push 556-578) and 577 your 581 CHEEKS 585 glow 595
// the 601 most 604 | follow 634 (HARD CUT) for 644 more 648 weird 655 body 665 facts 673 | THE LOOP glide 690-714 -> C1hook STILL -> frame 0.
// ---- shot 1: THE HOOK (the bedroom at dusk; BEAN standing at BEAN_L; the window + the dusk sun screen-right behind him; the watermark
// corner = plain wall / ceiling) ----
// C1hook: frame 0 + THE LOOP's landing: BEAN BIG + WHOLE (hair top below HOOK_CLEAR_Y 0.31, soles above the bottom edge), centred, his
// raised palms inside the frame
const C1hook = (f: number) => K(f, Hm(0, 1.0, 3.1), Hm(0, 1.1, 0), 44);
// C1cheek (push 68-86): the push toward his glowing LEFT cheek (screen-right) for the match cut into the cell: the face stays WHOLE (head ~45 %)
const C1cheek = (f: number) => K(f, Hm(0.07, 1.3, 2.15), Hm(0.04, 1.26, 0), 40);
// ---- shot 2: THE CELL ----
// C2furnace: the furnace (mouth + belly + the chimney rising) + the conveyor with its food (screen-left) + WORKER A + WORKER B on the lever
// (screen-right), the hanging bulb; the chimney top + the photon puffs below the watermark band
// QA fix B5 / B6: wider + higher: the chimney top, the roof hatch + sky above it in frame (the ring clear of the watermark corner)
const C2furnace = (f: number, d = 0) => K(f, Ce(0.3, 1.6, 4.6 - 0.0005 * d), Ce(0.25, 2.0, -0.7), 58);
// C2wide: "cells": back + up: the whole room, the two portholes showing the neighbouring cells' puffing chimneys, the photons rising
const C2wide = (f: number, d = 0) => K(f, Ce(-0.35, 1.8, 5.3 - 0.0005 * d), Ce(-0.35, 1.8, -0.8), 63);
// ---- shot 3: THE MIRROR + LIGHTS OUT + THE SUPER CAMERA (the bedroom) ----
// C3mirror: BEAN (head + body) leaning to the cheval mirror (screen-left, his mirrored reflection in it) with the magnifier at his eye + THE
// GLOW-O-METER (screen-right, whole, the "×1000" label >= 6 %); the scientist (by the window) OUT of frame
const C3mirror = (f: number, d = 0) => K(f, Hm(-0.4, 1.2, 3.4 - 0.0004 * d), Hm(-0.09, 1.08, 0.3), 46);
// C3dark: the glide back REVEALS the scientist by the window + the tripod camera (screen-right, its back screen facing the lens: the
// false-colour face readable >= 10 % of the frame height) + BEAN whole (screen-left/centre) + the blind + the wall switch
const C3dark = (f: number, d = 0) => K(f, Hm(-0.2, 1.3, 4.2 - 0.0004 * d), Hm(0.6, 1.05, 0.2), 56);
// ---- shot 4: THE TURN + 4 PM + THE MEME ----
// C4turn: THE TURN in ONE frame: BEAN whole (screen-left/centre) + the big wall clock (behind him screen-right, whole) + the window with the
// blackout blind (screen-right) snapping up + the flood across him
const C4turn = (f: number, d = 0) => K(f, Hm(-0.2, 1.25, 3.4 - 0.0004 * d), Hm(0.5, 1.2, -0.4), 52);
// C4clock: "four": the clock face BIG (4:00 + the "4 PM" window) + BEAN's brightening face below-left of it
const C4clock = (f: number, d = 0) => K(f, Hm(0.0, 1.45, 2.6 - 0.0004 * d), Hm(0.3, 1.55, -0.6), 46);
// C4meme: THE PROUD NIGHTLIGHT: the head ~40 % of the frame height, never cropped; room for the moth's approach from screen-right
const C4meme = (f: number, d = 0) => K(f, Hm(0.02, 1.3, 2.0 - 0.0004 * d), Hm(0.02, 1.27, 0), 40);
// ---- shot 5: FOLLOW (BEAN + the FOLLOW sign beside his head screen-right) + THE LOOP (glide back to C1hook) ----
const C5follow = (f: number, d = 0) => K(f, Hm(0.06, 1.2, 2.6 - 0.0005 * d), Hm(0.08, 1.15, 0), 46);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(68), C1cheek(86)],
  2: [C2furnace(86), C2furnace(128, 42), C2wide(150), C2wide(207, 57)],
  3: [C3mirror(207), C3mirror(300, 93), C3dark(334), C3dark(420, 86)],
  4: [C4turn(420), C4turn(492, 72), C4clock(516), C4clock(556, 40), C4meme(578), C4meme(634, 56)],
  5: [C5follow(634), C5follow(690, 56), C1hook(714), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the blackout blind's snap 466). Never on a key word's close-up, never at the loop. */
const KICKS: [number, number][] = [[467, 0.001]];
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
// (722 == 0); steps only on the cuts. The cheek push + the meme close-up a touch more.
const DOFK: [number, number][] = [[0, 0.025], [68, 0.025], [85, 0.035], [86, 0.03], [206, 0.03], [207, 0.03], [419, 0.03], [420, 0.03], [556, 0.03],
  [578, 0.04], [633, 0.04], [634, 0.03], [690, 0.03], [714, 0.025], [TOTAL, 0.025]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
