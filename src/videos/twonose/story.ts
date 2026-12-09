// "Two Noses" (ARISTOTLE'S ILLUSION): Bean Stories short, timed to ~/twonose-short/voice/words.json (97 words, last word "facts." ends
// 35.18 s = frame 1055; voice.wav 35.25 s; ONE 2.0 s try-it pause is already in the voice: after "them." (~275-361)). TOTAL 1088 frames
// (36.27 s) = voice + a ~1.1 s loop tail (BEAN drops the FOLLOW sign, snaps the clip-on clown nose back on beside his own and springs
// into the hook's JAZZ-HANDS pose = frame 0).
// THE FACT (SCRIPT.md): cross your middle finger over your pointer finger, close your eyes and rub the tip of your nose with the gap between
// the crossed fingertips: you feel TWO noses (Aristotle, Metaphysics IV.6 / On Dreams 460b). Why: the brain reads touch through its learned
// FINGER MAP; on that map the two skin surfaces now touching the nose (the far edges of the uncrossed pair: the pointer's THUMB side and the
// middle finger's RING side) can never touch the same small thing at once, so it decides there must be two. Knowing does not fix it
// (Benedetti 1985/1988): your brain trusts its map more than the truth.
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange, PERSONAL, CHECKABLE fact in line one ("You have two noses."), the viewer TRIES IT (the pause 275-361), climbing to ONE
//   twist: even now that you know, it still feels like two (the brain trusts its map more than the truth).
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("Cross" 82, "rub" 213, "Two noses" 361, "map" 445, "two" 655,
//   "two" 898, "truth" 975): glides >= 18 frames, eased, never a whip + 7 HARD CUTS (70 THE CROSS INSERT; 423 "Your brain" BRAIN HQ; 702
//   "Now the weird part" THE STOA; 828 "And even now" KNOW IT; 873 "it still feels" THE MEME (in); 925 "Your brain trusts" BRAIN HQ (meme
//   out); 999 "Follow") + THE LOOP (1087 flows into 0). No dissolves, no portals.
// 3 LIGHT low sun, long shadows, blue shade, haze: THE BACK GARDEN AT GOLDEN HOUR (the ruler garden: a low warm sun behind-left, long lawn
//   shadows, blue shade, soft haze) -> BRAIN HQ (a cosy map room: warm desk lamps + the map's cool glow, blue shade) -> **THE TURN "Now the
//   weird part" (702, HARD CUT, a STILL camera looking OUT of an ancient golden STOA into the low sun): THE SUN DROPS BETWEEN THE COLUMNS
//   behind the far hills (704-736: a last golden flare as it ducks 722-732), the colonnade goes blue dusk AND a bronze TORCH flares up
//   (722-736) to light the philosopher: cause (the sun + the ridge + the torch in frame) and effect (dusk + torchlight) in ONE frame** ->
//   KNOW IT (the garden at DUSK: the same sunset has happened there: blue-violet, a warm afterglow) -> THE MEME (a photo booth: a flat
//   flash key, a punchy grade) -> BRAIN HQ -> FOLLOW = exactly the hook's golden light (for the loop).
// 4 FACES one feeling per line; THE MEME ONLY at the peak: HARD CUT in at 873 ("it still feels like two"), out on the HARD CUT 925: a
//   DEADPAN two-nosed BEAN "passport photo / mugshot": a flash (873), TWO big red noses side by side, a "1 NOSE?" placard held at his chest,
//   a dead-straight stare, one slow blink (884-892); on "two" (898) a second flash and his TWO NOSES light up ALTERNATELY like a police
//   siren (6-frame holds, never a strobe), one eyebrow creeping up. New: no earlier short used it (ruler = the soap-opera swoon, eigengrau =
//   the head lid, swallow = sunglasses, nose = cross-eyes: BEAN is NEVER cross-eyed in this short).
// Every character GENERIC: the philosopher is a generic toga-and-beard bean (no likeness of any statue, bust or painting); the map-reader is
// a generic little bean in a navy cap + round glasses. No logos, no brands; the clip-on clown nose is a plain red ball on a black elastic;
// the FOLLOW sign is a generic pink pill. Watermark + captions on (TwoNose.tsx).
// World units metres. PLACES (separate world offsets):
//   GARDEN = HOME (0,0,0)  THE BACK GARDEN (shots 1 hook, 2 try, 5 know (dusk), 8 follow + the loop): the ruler garden's HOOK SPOT (BEAN_L
//                    at x 0, the hedge behind, the deckchair). BEAN faces +z; cameras at +z. Its sun: SUN_BEARING (behind-left).
//   HQ (1000,0,0)    BRAIN HQ (shots 3 map, 7 trust): a cosy MAP ROOM inside BEAN's head: the huge glowing FINGER MAP on the back wall,
//                    the MAP-READER bean with a pointer stick, his stamp desk (the report sheet), a pneumatic message tube.
//   STOA (2000,0,0)  THE STOA (shot 4 turn): an ancient golden colonnade at sunset, looking OUT between the columns at the low sun over
//                    far hills; the philosopher on a stone bench, a bronze torch on a column, the scroll stand.
//   BOOTH (3000,0,0) THE PHOTO BOOTH (shot 6 meme): a plain pale backdrop that fills the frame (side walls + a curtain edge: never a void).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1088;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1740800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
/** alias: the garden IS the home place */
export const GARDEN: V3 = HOME;
export const HQ: V3 = [1000, 0, 0];
export const STOA: V3 = [2000, 0, 0];
export const BOOTH: V3 = [3000, 0, 0];

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the golden garden, BEAN_L; C1hook STILL 0-70) ----
  you: 0,         // frame 0 = the SCROLL-STOPPER: BEAN BIG (~55-65 % of the frame height), CENTRED, fully in frame, mid-gag in a proud
                  //   JAZZ-HANDS pose (both hands open + splayed at shoulder height, OUT BESIDE his head, never over it), a huge grin,
                  //   eyebrows up, and TWO RED NOSES side by side: his own red nose + a clip-on red CLOWN NOSE (a glossy ball on a thin
                  //   black elastic round his head) right beside it. Golden low sun, long shadow, a calm hedge + sky behind his head
  two: 13,        // "You have TWO (13) NOSES (20).": a little jazz-hands shimmy on "two", then on "noses" the two noses do a bouncy
  noses: 20,      //   double-BOING (20-32, damped: the clown ball jiggles on its elastic)
  try: 47,        // "TRY IT (56).": his LEFT hand (screen-right) snatches the clown nose off (reach 40-44, pull 45: a rubbery HONK + the
  it: 56,         //   elastic snap; it stays IN his left fist, lowered to his hip 45-52: never pops), and his RIGHT hand POINTS AT THE
                  //   VIEWER (47-53, overshoot 51: the index finger CLEARLY extended at the lens, the hand drawn OVER the head layer,
                  //   below his chin, never behind his head), held to the cut
  // ---- shot 2 THE TRY (HARD CUT 70; the cross insert C2cross STILL 70-142 -> glide 142-160 -> C2med STILL -> glide 188-206 -> the rub
  //      insert C2rub STILL 206-276 -> glide 276-294 -> C2try STILL to 423) ----
  cut1: 70,       // HARD CUT to THE CROSS INSERT: his RIGHT hand rises into frame (70-80) BACK OF THE HAND TO THE LENS, fingers up: the
                  //   INDEX + MIDDLE fingers up and apart in a "V" (ring + little curled, thumb over them), his striped sleeve cuff at the
                  //   frame bottom (it is BEAN's hand). THE HAND FILLS >= 50 % OF THE FRAME WIDTH on a still camera, against calm hedge + sky
  cross: 82,      // "CROSS (82) your MIDDLE (96) finger OVER (114) your POINTER (125) finger (135)...": "middle": the middle finger wiggles
  middle: 96,     //   (96-106, a soft highlight ring on it: fx); "over": the middle finger LIFTS and CROSSES OVER the index (112-128: lift,
  over: 114,      //   swing across in FRONT of it (toward the lens), hook down; overshoot 124) = CROSSED (middle tip screen-left of the index
  pointer: 125,   //   tip, both nails visible); a little "twist" SQUEAK at 126 (fx squeak lines); held STILL to the glide
  twist: 126,
  close: 160,     // "CLOSE your EYES (174)...": C2med (head + chest, the crossed hand up beside his head, screen-left): he shuts his eyes
  eyes: 174,      //   (160-166), chin up, a smug little smile (162-188)
  and: 207,       // "and RUB (213) the TIP (222) of your NOSE (235) with the GAP (249) BETWEEN them (267).": THE RUB INSERT (C2rub): the
  rub: 213,       //   crossed hand rises to his nose (196-212): the GAP between the crossed fingertips cradles his red nose TIP (fingertips
  tip: 222,       //   ON noseAt); from 212 he RUBS (a smooth small up-down rub, period RUB_P: never a jitter), eyes closed, concentrating.
  nose: 235,      //   The hand + fingers fill >= 50 % of the frame width; his closed eyes at the top of the frame. "gap" 249: a tiny dotted
  gap: 249,       //   ring flashes round the gap (fx, 249-262)
  pause: 275,     // THE PAUSE (275-361): the viewer tries it. The glide out to C2try (276-294: BEAN chest-up, still rubbing, eyes closed);
                  //   the slate "CROSS / + RUB" (ov_prompt) is up 278-357 in the upper band; a cartoon STOPWATCH (ov_timer) pops beside
                  //   his head (280-357) and its hand sweeps ONE lap 284-354 (a soft "ding" at 354). CALM: only the rub + the sweep
  two2: 361,      // "TWO NOSES (368).": a GHOST SECOND NOSE pops up beside his real nose (358-365, overshoot 362: a translucent glowing
  noses2: 368,    //   pink nose inside a soft dotted "feel" outline, x-ray style: fx), and he JOLTS (361: eyebrows shoot up, hair springs,
                  //   eyes still shut; a tiny camera kick)
  right: 391,     // "RIGHT?" (391): he cracks ONE eye open (his LEFT eye, screen-right, 389-395), baffled, held to the cut
  // ---- shot 3 BRAIN HQ: THE MAP (HARD CUT 423; C3hq STILL 423-491 -> glide 491-512 -> C3pins STILL -> glide 586-604 -> C3hq STILL) ----
  your5: 423,     // "Your BRAIN (429) has a MAP (445) of your FINGERS (461)...": the map room; the FINGER MAP powers on (437-447: its
  brain: 429,     //   glowing lines draw in, a hum); the MAP-READER (navy cap, round glasses, pointer stick) beside it, proud; "fingers":
  map: 445,       //   he taps the map's INDEX (461) and MIDDLE (470) finger with his stick
  fingers: 461,
  and2: 491,      // "and on that MAP (508), THESE (524) TWO (532) SIDES (538) NEVER (548) TOUCH (557) the SAME THING (575).": the push
  these: 524,     //   to C3pins (491-512); pin A pops on the INDEX's THUMB-SIDE edge near its tip (529-536), pin B on the MIDDLE's
  two3: 532,      //   RING-SIDE edge near its tip (536-543): the two FAR edges of the uncrossed pair; a big red "NEVER" + a dashed double
  sides: 538,     //   arrow spanning both fingers between the pins (546-553); "touch the same thing": a little marble icon rolls from pin
  never: 548,     //   A toward pin B, falls short, rolls back (558-584)
  touch: 557,
  thing: 575,
  so: 596,        // "SO it DECIDES (604)... there MUST be TWO (655).": back to C3hq (586-604); both pins FLASH AT ONCE (596: ding-ding);
  decides: 604,   //   the map-reader scratches his chin (604-630), SHRUGS (628-644), grabs a fat marker and DRAWS A SECOND NOSE on the
  there: 640,     //   report sketch (a face with one nose) on his desk (641-652, only grows), then STAMPS "2 NOSES!" on it (650-656,
  two4: 655,      //   impact 655: THUNK + a camera kick), smug (662-700)
  // ---- shot 4 THE TURN: THE STOA (HARD CUT 702; C4stoa STILL 702-731 -> glide 731-749 -> C4phil STILL to 828) ----
  now: 702,       // "NOW the WEIRD (710) PART (718).": looking OUT between the columns into the low sun over the far hills: THE SUN DROPS
  weird: 710,     //   BEHIND THE RIDGE BETWEEN TWO COLUMNS (704-736 = the look ramp stoa -> torch; a last golden flare 722-732); a bronze
  part: 718,      //   TORCH on a column FLARES UP (722-736: whoomp) and keeps flickering softly (>= 4-frame holds)
  aristotle: 750, // "ARISTOTLE (750) FOUND (767) this OVER (780) TWO THOUSAND (786) YEARS (802) AGO (809).": the philosopher (generic
  found: 767,     //   toga + big curly beard bean) on a stone bench crosses his fingers on his nose (742-750) and rubs (from 750),
  two5: 786,      //   PUZZLED (brows knit 758+, glancing at his fingers, then at the lens); a scroll on its stand UNROLLS "2,300 YEARS AGO"
  years: 802,     //   (786-798, only grows)
  // ---- shot 5 KNOW IT (HARD CUT 828; the garden at DUSK; C5know STILL) ----
  and3: 828,      // "And EVEN (834) NOW (841) that you KNOW (856)...": BEAN pops up an "IT'S ONE NOSE" sign in his LEFT hand (828-838,
  know: 856,      //   beside him, screen-right, never over his face) while his RIGHT hand keeps rubbing his nose with crossed fingers;
                  //   a smug KNOWING nod (852-868)... his smile drops into doubt (864-872): it still feels like two
  // ---- shot 6 THE MEME (HARD CUT in 873, out 925; THE PHOTO BOOTH; C6meme STILL) ----
  it3: 873,       // "it STILL (877) FEELS (884) like TWO (898).": THE MEME (rule 4): see the header. Flash 1 (873), deadpan, the slow
  feels: 884,     //   blink (884-892), flash 2 + THE SIREN NOSES on "two" (898-924), one eyebrow up (902-912). The passport-photo border
  two6: 898,      //   (ov_photo) frames it 873-925
  // ---- shot 7 BRAIN HQ: TRUST THE MAP (HARD CUT 925; C7trust STILL) ----
  your7: 925,     // "Your brain TRUSTS (940) its MAP (955) more than the TRUTH (975).": a note labelled "TRUTH" pops out of the pneumatic
  trusts: 940,    //   tube (928-936); the map-reader catches it (936-942), CRUMPLES it (943-951), drops it on his desk; "map": he PATS the
  map3: 955,      //   glowing map lovingly (955 + 961); "truth": he STAMPS a big "MAP" stamp right over the crumpled TRUTH note (970-976,
  truth: 975,     //   impact 975: THUNK + a camera kick), then smug: dusts his hands, leans on the map (980-998)
  // ---- shot 8 FOLLOW + THE LOOP (HARD CUT 999; the hook's golden light; C8follow STILL -> glide to C1hook 1058-1088) ----
  follow: 999,    // "FOLLOW for more weird body FACTS (1041).": BEAN at BEAN_L pops the FOLLOW sign up in his LEFT hand (999-1011: dip,
  facts: 1041,    //   up, overshoot, settle) BESIDE him (screen-right, never across his face); a clean THUMBS-UP with his right hand
  loop: 1056,     //   (1009-1015, held to 1050). THE LOOP: the sign goes STRAIGHT DOWN out of the frame bottom, his fist on its pole
  end: 1088,      //   (1056-1066); he pulls the clown nose from his pocket and SNAPS it on beside his own (1062-1072: elastic snap + honk
                  //   1072); springs into JAZZ HANDS (dip 1074, up 1074-1080 overshoot, settle 1083) = frame 0
} as const;

/** the white flashes (TwoNose.tsx: one decaying flash each, no strobe): the meme's two camera flashes */
export const FLASHES: number[] = [BEAT.it3, BEAT.two6];

export type Look = "gold" | "hq" | "stoa" | "torch" | "dusk" | "meme";
export type Place = "home" | "hq" | "stoa" | "booth";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 70, look: "gold", place: "home", light: "golden" },      // THE HOOK: "You have two noses. Try it." (0-62)
  { id: 2, a: 70, b: 423, look: "gold", place: "home", light: "golden" },    // THE TRY (HARD CUT): "Cross ... them. [PAUSE] Two noses. Right?" (82-403)
  { id: 3, a: 423, b: 702, look: "hq", place: "hq", light: "golden" },       // BRAIN HQ (HARD CUT): "Your brain has a map ... there must be two." (423-666)
  { id: 4, a: 702, b: 828, look: "stoa", place: "stoa", light: "golden" },   // THE TURN (HARD CUT; stoa -> torch 704-736): "Now the weird part. Aristotle ... ago." (702-821)
  { id: 5, a: 828, b: 873, look: "dusk", place: "home", light: "golden" },   // KNOW IT (HARD CUT): "And even now that you know..." (828-868)
  { id: 6, a: 873, b: 925, look: "meme", place: "booth", light: "golden" },  // THE MEME (HARD CUT in + out): "it still feels like two." (873-909)
  { id: 7, a: 925, b: 999, look: "hq", place: "hq", light: "golden" },       // TRUST THE MAP (HARD CUT): "Your brain trusts its map more than the truth." (925-988)
  { id: 8, a: 999, b: 1088, look: "gold", place: "home", light: "golden" },  // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (999-1055)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["stoa", "torch", 704, 736, "stoa"],   // THE TURN "Now the weird part": the sun drops behind the ridge between the columns + the torch flares
];
/** shots that share another shot's (frozen) sun: every GARDEN shot shares shot 1's (THE LOOP 1087 -> 0 needs 8 == 1); BRAIN HQ 7 = 3 */
export const SUN_FROM: Record<number, number> = { 2: 1, 5: 1, 8: 1, 7: 3 };
export const CUTS = [70, 423, 702, 828, 873, 925, 999];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
/** which 3D layers TwoNose.tsx draws at global frame f: always one (no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number; fr?: number; hidden?: boolean }[] => [{ id: shotAt(f).id, alpha: 1 }];
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + FOLLOW (8) share the hook spot + light; THE LOOP: endAt at 1088 == hookAt at 0. Periods must divide 1088 = 2^6 * 17:
 *  8, 16, 17, 32, 34, 64, 68, 136, 272, 544 (use loopF(f)). */
export const inHook = (id: number) => id === 1 || id === 8;
/** every garden shot (BEAN at the hook spot) */
export const inGarden = (id: number) => SHOTS[id - 1].place === "home";
/** compat alias (inherited kits): "in the garden" */
export const inRoom = inGarden;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;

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
/** a damped wiggle (-1..1) starting at f0: n cycles over d frames, decaying */
const wig = (f: number, f0: number, d: number, n: number) => (f >= f0 && f < f0 + d ? Math.sin(((f - f0) / d) * Math.PI * 2 * n) * (1 - (f - f0) / d) : 0);
/** CUMULATIVE ramp (QA lesson: cumulative effects only ever GROW, never flicker back): a monotonic smooth climb f0 -> f1 */
const grow = (f: number, f0: number, f1: number) => smooth((f - f0) / (f1 - f0));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL (every periodic gag of the hook spot keys on this: 1087 flows into 0) */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** the idle sway / shimmer cycle of the hook (frame 0 + THE LOOP), period GLINT_P (divides 1088) */
export const GLINT_P = 34;
export const glintPh = (f: number) => (loopF(f) % GLINT_P) / GLINT_P;
/** THE RUB: one rub cycle = RUB_P frames (a smooth sine, small amplitude: never a jitter). rubAt(f, f0) = the rub offset -1..1 (0 before f0;
 *  eased in over 4 frames). BEAN rubs from 212 to 423 (shot 2) + 828-873 (shot 5); the philosopher from 750 (shot 4). */
export const RUB_P = 16;
export const rubAt = (f: number, f0: number) => (f < f0 ? 0 : smooth((f - f0) / 4) * Math.sin(((f - f0) / RUB_P) * Math.PI * 2));

// ---------------- the screen-space overlays (TwoNose.tsx composes them; owner: interior, ov_*.tsx) ----------------
/** THE PROMPT (ov_prompt.tsx), in FINAL-OUTPUT pixels (viewBox 0 0 1440 2560): the ruler's chalk-slate sticker, ONE for the try-it PAUSE:
 *  "CROSS" / "+ RUB" (spelled exactly; cap height >= 150 px = 6 % of the frame height) + a small DRAWN icon (two crossed fingers on a
 *  nose tip). It POPS in (f0..f0+6), STILL through the pause, a quick shrink out (f1-6..f1) before "Two noses" (361). PROMPT.box = [x0,
 *  y0, x1, y1]: the UPPER BAND (below the watermark corner x < 560, y 190-300), never over BEAN's face or hands (the cam pass frames his
 *  head BELOW the box: y > 830 in output pixels). */
export const PROMPTS: { f0: number; f1: number; lines: [string, string]; icon: "cross"; tilt: number }[] = [
  { f0: 278, f1: 357, lines: ["CROSS", "+ RUB"], icon: "cross", tilt: -3 },
];
export const PROMPT = { box: [250, 385, 1310, 815] as [number, number, number, number], w: 1440, h: 2560 };
/** THE STOPWATCH (ov_timer.tsx): a cartoon stopwatch BESIDE his head (screen-right, final-output px box; never over his face, the slate or
 *  the watermark), popping in at f0, its hand sweeping ONE full lap sweep[0] -> sweep[1] (crossAt.timer), a soft "ding" bump at the end,
 *  shrinking out by f1. */
export const TIMER = { f0: 280, f1: 357, sweep: [284, 354] as [number, number], box: [1010, 880, 1350, 1220] as [number, number, number, number] };
/** THE PASSPORT-PHOTO FRAME (ov_photo.tsx, shot 6): a white photo-print border (+ a tiny drawn corner crop mark), on from the cut 873 to the
 *  cut 925 (a STEP with the cut, never a fade). Final-output px: the inner window = box. */
export const PHOTO = { f0: 873, f1: 925, box: [90, 300, 1350, 2150] as [number, number, number, number] };
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE HOOK (shot 1) = the loop's landing (frame 0). jazz (0..1 THE JAZZ-HANDS pose: both hands open + splayed at shoulder height OUT
 *  BESIDE his head: 1 at frame 0; eases out 42-50), clown (1 = the clip-on clown nose ON his face beside his own; 0 from 45: it is then IN
 *  his LEFT fist, never popping), reach (0..1 his left hand goes to the clown nose 40-44), pull (0..1 it pulls the nose off + lowers it to
 *  his hip 45-52), honk (envelope 45), point (0..1.08 THE POINT at the viewer 47-51 overshoot, 1 at 53, held to the cut), boing (-1..1 the
 *  two noses' double-boing 20-32 + a smaller one on "two" 13-19), shimmy (the jazz-hands shimmy on "two" 13-19), sway (a slow loop sway,
 *  a pure function of loopF: period GLINT_P), grin (1). THE LOOP: endAt at 1088 == hookAt at 0. */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { jazz: 0, clown: 0, reach: 0, pull: 0, honk: 0, point: 0, boing: 0, shimmy: 0, sway: 0, grin: 0 };
  if (id !== 1) return Z;
  const jazz = 1 - ramp(t, T(42), T(8));
  return {
    jazz, clown: f < 45 ? 1 : 0, reach: ramp(t, T(40), T(4)), pull: ramp(t, T(45), T(7)), honk: wob(f, 45, 1, 4),
    point: keys(f, [[47, 0], [51, 1.08], [53, 1]])[0], boing: wig(f, 20, 12, 2) + 0.4 * wig(f, 13, 6, 1), shimmy: wig(f, 13, 8, 2),
    sway: jazz * Math.sin((loopF(f) / GLINT_P) * Math.PI * 2), grin: 1,
  };
};
/** THE TRY (shot 2, local to HOME, BEAN at BEAN_L): rise (0..1 his RIGHT hand rises into the cross insert 70-80, back to the lens, index +
 *  middle up in a "V"), midWig (-1..1 the middle finger wiggles on "middle" 96-106), midGlow (0..1 the fx highlight on the middle finger
 *  96-112), cross (0..1.06 the middle finger crosses OVER the index 112-128: 0-0.3 lift, 0.3-0.8 swing across in front, 0.8-1 hook down;
 *  overshoot 124), squeak (envelope 126), shut (0..1 his eyes close 160-166; 1 = shut, held to 423 except the peek), smug (0..1 162-188),
 *  raise (0..1 the crossed hand travels up to his nose 196-212: the fingertip GAP ON noseAt at 1), rub (-1..1 the rub offset from 212:
 *  rubAt), gapRing (0..1 the dotted ring round the gap 249-262), timer (0..1 the stopwatch hand: one lap 284-354), ghost (0..1.12 the
 *  GHOST second nose pops 358-365, overshoot 362, held to the cut), jolt (envelope 361), peek (0..1 one eye (his LEFT, screen-right) cracks
 *  open 389-395, held), baffled (0..1 391-397, held). */
export const crossAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { rise: 0, midWig: 0, midGlow: 0, cross: 0, squeak: 0, shut: 0, smug: 0, raise: 0, rub: 0, gapRing: 0, timer: 0, ghost: 0, jolt: 0, peek: 0, baffled: 0 };
  if (id !== 2) return Z;
  return {
    ...Z, rise: glide((f - 70) / 10), midWig: wig(f, 96, 10, 2), midGlow: pulse(t, T(96), T(4), T(8), T(4)), cross: keys(f, [[112, 0], [124, 1.06], [128, 1]])[0],
    squeak: wob(f, 126, 1, 4), shut: ramp(t, T(160), T(6)), smug: pulse(t, T(162), T(6), T(16), T(6)), raise: glide((f - 196) / 16), rub: rubAt(f, 212),
    gapRing: pulse(t, T(249), T(4), T(6), T(4)), timer: clamp01((f - TIMER.sweep[0]) / (TIMER.sweep[1] - TIMER.sweep[0])),
    ghost: keys(f, [[358, 0], [362, 1.12], [365, 1]])[0], jolt: wob(f, 361, 1, 5), peek: ramp(t, T(389), T(8)), baffled: ramp(t, T(391), T(6)),
  };
};
/** BRAIN HQ: THE MAP (shot 3, local to HQ): mapOn (0..1 the FINGER MAP powers on 437-447; 1 from then on), tapI / tapM (envelopes 461 /
 *  470: the pointer stick taps the map's index / middle finger), pinA / pinB (0..1.12 the two pins pop 529-536 / 536-543, held), never
 *  (0..1.1 the "NEVER" label + the dashed double arrow 546-553, held), marble (0..1 the marble icon's way from pin A toward pin B: out
 *  558-572 to 0.62, back 572-584; on 556-590), signal (envelope 596: BOTH pins flash at once), ponder (0..1 the chin scratch 604-630),
 *  shrug (0..1 628-644), draw (0..1 he draws the SECOND NOSE on the report sketch 641-652: CUMULATIVE), stamp (0..1.1 the "2 NOSES!" stamp
 *  650-656: 1 = stamped, held), stampHit (envelope 655), smug (0..1 662-670, held). */
export const mapAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { mapOn: 0, tapI: 0, tapM: 0, pinA: 0, pinB: 0, never: 0, marble: 0, marbleOn: 0, signal: 0, ponder: 0, shrug: 0, draw: 0, stamp: 0, stampHit: 0, smug: 0 };
  if (id === 7) return { ...Z, mapOn: 1, pinA: 1, pinB: 1, never: 1, draw: 1, stamp: 1 };
  if (id !== 3) return Z;
  return {
    ...Z, mapOn: grow(f, 437, 447), tapI: wob(f, 461, 1, 4), tapM: wob(f, 470, 1, 4), pinA: keys(f, [[529, 0], [533, 1.12], [536, 1]])[0],
    pinB: keys(f, [[536, 0], [540, 1.12], [543, 1]])[0], never: keys(f, [[546, 0], [550, 1.1], [553, 1]])[0],
    marble: f < 572 ? 0.62 * glide((f - 558) / 14) : 0.62 * (1 - glide((f - 572) / 12)), marbleOn: pulse(t, T(556), T(3), T(28), T(3)),
    signal: wob(f, 596, 1, 6), ponder: pulse(t, T(604), T(5), T(17), T(4)), shrug: pulse(t, T(628), T(5), T(6), T(5)), draw: grow(f, 641, 647),
    stamp: keys(f, [[652, 0], [655, 1], [656, 1.1], [658, 1]])[0], stampHit: wob(f, 655, 1, 4), smug: ramp(t, T(662), T(8)),
  };
};
/** THE TURN: THE STOA (shot 4, local to STOA): sunset (0..1 the sun drops behind the ridge between the columns = the look ramp 704-736),
 *  flare (the last golden flare envelope as it ducks, 722-732), torch (0..1.25 the TORCH flares up 722-728 (overshoot), settles to 1 by 736;
 *  then a soft flicker: flick), flick (-1..1 the torch flicker: smooth, >= 4-frame holds), cross (0..1 the philosopher raises his crossed
 *  fingers to his nose 742-750), rub (-1..1 from 750: rubAt), puzzle (0..1 his brows knit 758-766, held), glance (-1 at his fingers .. 1
 *  at the lens: 766-800), scroll (0..1 the scroll unrolls "2,300 YEARS AGO" 786-798: CUMULATIVE), shrug (0..1 a small shrug on "ago"
 *  810-822). */
export const stoaAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sunset: 0, flare: 0, torch: 0, flick: 0, cross: 0, rub: 0, puzzle: 0, glance: 0, scroll: 0, shrug: 0 };
  if (id !== 4) return Z;
  const k = Math.floor(f / 4), flick = 0.6 * Math.sin(k * 1.7) + 0.4 * Math.sin(k * 2.9 + 1);
  return {
    ...Z, sunset: ramp(t, T(704), T(32)), flare: pulse(t, T(722), T(3), T(2), T(5)), torch: keys(f, [[722, 0], [728, 1.25], [736, 1]])[0], flick,
    cross: ramp(t, T(742), T(8)), rub: rubAt(f, 750), puzzle: ramp(t, T(758), T(8)), glance: -1 + 2 * smooth((f - 766) / 12),
    scroll: grow(f, 786, 798), shrug: pulse(t, T(810), T(4), T(4), T(4)),
  };
};
/** KNOW IT (shot 5, local to HOME, the garden at dusk): sign (0..1.06 the "IT'S ONE NOSE" sign pops up in his LEFT hand beside him 828-838:
 *  a dip 830, overshoot 835, settle 838, held), rub (-1..1 his RIGHT hand's crossed fingers rubbing his nose: rubAt from 828, already at
 *  full amplitude), nod (0..1 the smug KNOWING nod 852-868), doubt (0..1 his smile drops, one eyebrow up, eyes to the lens 864-872). */
export const knowAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, rub: 0, nod: 0, doubt: 0 };
  if (id !== 5) return Z;
  return { sign: keys(f, [[828, 0], [830, -0.06], [835, 1.06], [838, 1]])[0], rub: rubAt(f, 824), nod: pulse(t, T(852), T(4), T(8), T(4)), doubt: ramp(t, T(864), T(6)) };
};
/** THE MEME, shot 6 (THE PHOTO BOOTH; BEAN front-on, deadpan): meme (1 for the whole shot: a STEP at 873; ends on the hard cut 925, never
 *  fades), flash (envelope at 873 + 898: the camera flashes; TwoNose.tsx draws the white flash from FLASHES), blink (0..1 one slow full
 *  blink 884-892: shut 887-889), siren (0 before 898; then -1 / +1 = which nose glows, switching every 6 frames: never a strobe), sirenK
 *  (0..1 the siren glow's strength from 898), brow (0..1 one eyebrow creeps up 902-912). THE TWO NOSES are on his face the whole shot (the
 *  felt nose made real: identical red balls side by side); the "1 NOSE?" placard in both hands at his chest. */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 6) return { meme: 0, flash: 0, blink: 0, siren: 0, sirenK: 0, brow: 0 };
  return {
    meme: 1, flash: Math.max(wob(f, 873, 1, 3), wob(f, 898, 1, 3)), blink: keys(f, [[884, 0], [887, 1], [889, 1], [892, 0]])[0],
    siren: f < 898 ? 0 : Math.floor((f - 898) / 6) % 2 ? 1 : -1, sirenK: ramp(t, T(898), T(2)), brow: ramp(t, T(902), T(10)),
  };
};
/** TRUST THE MAP (shot 7, local to HQ; mapAt(7) = the map's end state): note (0..1.1 the "TRUTH" note pops out of the tube 928-936),
 *  grab (0..1 the map-reader catches it 936-942), crumple (0..1 he crumples it 943-951 and drops it on the desk 951-955: CUMULATIVE), pat
 *  (envelopes 955 + 961: he pats the map), stamp (0..1.1 the "MAP" stamp slams onto the crumpled TRUTH note 970-976, held), stampHit
 *  (envelope 975), smug (0..1 980-988, held: dusts his hands, leans on the map). */
export const trustAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { note: 0, grab: 0, crumple: 0, drop: 0, pat: 0, stamp: 0, stampHit: 0, smug: 0 };
  if (id !== 7) return Z;
  return {
    note: keys(f, [[928, 0], [933, 1.1], [936, 1]])[0], grab: ramp(t, T(936), T(6)), crumple: grow(f, 943, 951), drop: grow(f, 951, 955),
    pat: wob(f, 955, 1, 4) + wob(f, 961, 1, 4), stamp: keys(f, [[972, 0], [975, 1], [976, 1.1], [978, 1]])[0], stampHit: wob(f, 975, 1, 4), smug: ramp(t, T(980), T(8)),
  };
};
/** FOLLOW + THE LOOP, shot 8 (local to HOME, the hook's spot + light): sign (0..1.06 THE FOLLOW sign in his LEFT hand: a dip 999-1001, up
 *  1001-1007 (overshoot), settle 1011, held), thumbs (0..1 a clean thumbs-up with his RIGHT hand 1009-1015, held to 1050, down 1050-1056),
 *  down (0..1 the sign goes STRAIGHT DOWN out of the frame bottom, his fist on its pole 1056-1066: no toss, no swing), clown (0..1 his
 *  RIGHT hand takes the clown nose from his pocket (1060-1066) and SNAPS it on beside his nose (1066-1072): 1 = ON his face), snap
 *  (envelope 1072: the elastic snap + honk), jazz (0..1 he springs into JAZZ HANDS: a dip 1070-1074 = anticipation (-0.1), up 1074-1080
 *  (overshoot 1.06), 1 at 1083), grin 1. THE LOOP rule: at frame 1088 every value equals hookAt at 0 (jazz = clown = grin = 1, point 0,
 *  the camera C1hook). */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, thumbs: 0, down: 0, clown: 0, snap: 0, jazz: 0, grin: 1 };
  if (id !== 8) return Z;
  return {
    ...Z, sign: keys(f, [[999, 0], [1001, -0.08], [1007, 1.06], [1011, 1]])[0], thumbs: ramp(t, T(1009), T(6)) * (1 - ramp(t, T(1050), T(6))),
    down: ramp(t, T(1056), T(10)), clown: grow(f, 1060, 1072), snap: wob(f, 1072, 1, 4), jazz: keys(f, [[1070, 0], [1074, -0.1], [1080, 1.06], [1083, 1]])[0],
  };
};

// ---------------- BEAN's BODY CONTRACT (the ruler BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (cast: one renderer, one sleeve, one skin tone, one
 *  ink weight, one hand set: never two arm systems, no mid-shot swaps, the forearm ALWAYS drawn from the sleeve to the hand). */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (= 1.57; kit compat) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
export const ARM_Y = SHOULDER_Y + 0.01;
/** THE FINGER-LEVEL HAND (NEW in this short; cast_tn_hand.ts: ONE design for every BEAN hand, every shot): the hand is HAND_M long (wrist
 *  -> middle fingertip) = PALM_M (wrist -> knuckles) + MID_M (the middle finger); the index is FING_M; every finger FING_W wide, inked,
 *  with a NAIL on the back of the hand. Four separate fingers + a thumb (thumb, INDEX, MIDDLE, ring, little), so the INDEX + MIDDLE can
 *  CROSS (the middle finger passes IN FRONT of the index on the back-of-hand side: its tip ends screen-LEFT of the index tip when the back
 *  of his RIGHT hand faces the lens). The same hand draws: open / splay (jazz hands), point (index straight out, the others curled), V
 *  (index + middle up), CROSSED (middle over index), grip (sign pole), thumbs-up, fist. */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball (drawn on his face) and the clip-on CLOWN NOSE (a slightly bigger, glossier ball on a thin black elastic) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to their place) ----------------
/** THE BACK GARDEN (local to HOME) = the ruler garden (sets_garden.ts, inherited). THE HOOK SPOT: BEAN's soles BEAN_L (shots 1, 2, 5, 8), a
 *  low HEDGE behind at HEDGE_Z, the deckchair (DECK_L, props: optional dressing). THE CROSS INSERT: CROSS_L = his RIGHT palm centre while
 *  the fingers cross (70-196): raised BESIDE his head on the screen-left (clear of his face), the back of the hand to the lens, fingers up.
 *  THE RUB: NOSE_L = his red nose tip (nominal; cast exports noseAt = the drawn nose, which the fingertip gap lands ON). CAMERA SPACE z >
 *  0.3 in front of BEAN_L stays EMPTY (the inserts sit 0.35-0.5 m from his hand + nose). The WATERMARK corner (top-left of every framing) =
 *  calm sky / hedge. The ruler's workbench (x +3) + height-chart fence (x -3.5) are out of every twonose camera: sets may drop them. */
export const GROUND_Y = 0;
export const BEAN_L: V3 = [0, GROUND_Y, 0];
export const HEDGE_Z = -2.6;
export const DECK_L: V3 = [0.15, GROUND_Y, -0.7];
export const DECK_SEAT_L: V3 = [0.12, 0.36, -0.55];
export const CROSS_L: V3 = [-0.32, 1.15, 0.2];
export const NOSE_L: V3 = [0, 1.25, 0.02];
/** INHERITED garden dressing positions (the ruler garden: sets_garden.ts imports them; not used by any twonose shot) */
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
/** the garden sun's world bearing (deg, atan2(z, x) of the horizontal vector TOWARD the sun; behind-left of the hook spot) + elevations:
 *  gold (shots 1, 2, 8) and the after-sunset dusk (shot 5) */
export const SUN_BEARING = 235, SUN_EL_GOLD = 9, SUN_EL_DUSK = 0.8;
export const HILL_DIST = 90, HILL_H = 6.5;
export const HILL_L: V3 = [Math.cos((SUN_BEARING * Math.PI) / 180) * HILL_DIST, HILL_H, Math.sin((SUN_BEARING * Math.PI) / 180) * HILL_DIST];

/** BRAIN HQ (local to HQ; shots 3 + 7): a CLOSED cosy map room (floor at GROUND_Y, back wall HQ_BACK_Z, side walls +-HQ_HW, ceiling HQ_CEIL:
 *  walls + floor + ceiling fill every camera: never a box in a void). THE FINGER MAP (body): a huge glowing wall map MAP_W x MAP_H centred
 *  on MAP_L (on the back wall, facing +z): the BACK of a RIGHT hand, fingers UP, thumb on the screen-LEFT (the SAME view as BEAN's insert
 *  hand: thumb, index, middle, ring, little from left to right), the INDEX + MIDDLE fingers glowing brighter. The two PINS (mapPt of
 *  PIN_A_UV / PIN_B_UV): A on the INDEX's THUMB-SIDE edge near its tip, B on the MIDDLE's RING-SIDE edge near its tip (the two FAR edges
 *  of the uncrossed pair: the surfaces that touch the nose when the fingers cross). The MAP-READER's soles MAPPER_L (screen-right of the
 *  map, facing the lens; his pointer stick reaches the pins). His STAMP DESK (a slanted lectern, top DESK_H) at DESK_L, the REPORT sheet /
 *  the TRUTH note on it at REPORT_L (tilted to the camera). The pneumatic TUBE mouth TUBE_L. CAMERA SPACE z > 0.6 EMPTY. Watermark corner =
 *  a calm wall / ceiling (no map lines, no pins, no lamp). */
export const HQ_BACK_Z = -2.0, HQ_HW = 2.6, HQ_CEIL = 3.6;
export const MAP_L: V3 = [-0.15, 1.95, HQ_BACK_Z + 0.06];
export const MAP_W = 1.9, MAP_H = 2.3;
export const PIN_A_UV: [number, number] = [-0.2, 0.36], PIN_B_UV: [number, number] = [0.12, 0.37];
/** a point on the finger map from map UV (-0.5..0.5 across, -0.5..0.5 up), lifted dz off the wall (local to HQ) */
export const mapPt = (uv: [number, number], dz = 0.02): V3 => [MAP_L[0] + uv[0] * MAP_W, MAP_L[1] + uv[1] * MAP_H, MAP_L[2] + dz];
export const MAPPER_L: V3 = [0.78, GROUND_Y, -0.95];
export const DESK_L: V3 = [1.05, GROUND_Y, -0.35];
export const DESK_H = 0.98;
export const REPORT_L: V3 = [1.05, DESK_H + 0.02, -0.33];
export const REPORT_W = 0.5, REPORT_H = 0.36;
export const TUBE_L: V3 = [1.75, 2.0, -1.2];

/** THE STOA (local to STOA; shot 4): an ancient golden colonnade (stone floor at GROUND_Y, a back wall + roof behind the camera side, the
 *  FRONT ROW of columns at STOA_COL_Z (x = STOA_COLS, COL_H tall, an architrave on top) looking OUT at a far ridge of hills + the sea of
 *  sky; the low sun on STOA_SUN_BEARING (straight out, -z) sits BETWEEN the two middle columns in C4stoa and drops behind the ridge
 *  (STOA_EL0 -> STOA_EL1 over the ramp). The philosopher sits on a stone BENCH (seat PHIL_SEAT_L; his soles PHIL_L); the bronze TORCH
 *  bracket on the column screen-left of him (flame at TORCH_L); the SCROLL STAND (props) with its scroll centre SCROLL_L, SCROLL_W wide
 *  unrolled. CAMERA SPACE z > 0.8 EMPTY. Watermark corner = calm architrave / sky (no torch, no sun). */
export const STOA_COL_Z = -1.4, STOA_COLS = [-2.4, -1.2, 0.0, 1.2, 2.4], COL_H = 3.3;
export const STOA_SUN_BEARING = 270, STOA_EL0 = 5, STOA_EL1 = -1.5;
export const PHIL_L: V3 = [0.5, GROUND_Y, -0.05];
export const PHIL_SEAT_L: V3 = [0.5, 0.45, -0.12];
// (QA-B fix 9) the torch rides higher on its column: the scroll stand never overlaps the bracket or the flame
export const TORCH_L: V3 = [-1.2, 2.22, STOA_COL_Z + 0.28];
// (QA-B fix 8/9/22) the scroll stand stands nearer the philosopher + a little forward (clear of the torch bracket; C4scroll frames both big)
export const SCROLL_L: V3 = [-0.2, 1.02, 0.6];
export const SCROLL_W = 0.62, SCROLL_H = 0.42;

/** THE PHOTO BOOTH (local to BOOTH; shot 6): BEAN's soles BOOTH_BEAN_L; a plain pale BACKDROP at BOOTH_BACK_Z that fills the C6meme frame
 *  edge to edge (+ booth side walls at +-BOOTH_HW and a curtain edge: never a void); the "1 NOSE?" PLACARD (cast: held in BOTH his hands)
 *  centred on PLACARD_L, PLACARD_W wide, at his chest (its top edge below his chin, never over his face). */
export const BOOTH_BEAN_L: V3 = [0, GROUND_Y, 0];
export const BOOTH_BACK_Z = -0.7, BOOTH_HW = 1.0;
export const PLACARD_L: V3 = [0, 0.8, 0.12];
export const PLACARD_W = 0.5, PLACARD_H = 0.24;
const Hm = (x: number, y: number, z: number): V3 => at(HOME, x, y, z);

/** BEAN's SOLES (world) per shot: BEAN_L in the garden (1, 2, 5, 8), BOOTH_BEAN_L in the booth (6) */
export const beanSoles = (id: number, _t: number): V3 => (id === 6 ? at(BOOTH, ...BOOTH_BEAN_L) : Hm(...BEAN_L));
/** the pins on the finger map (world, shots 3 + 7) */
export const pinsAt = (): { A: V3; B: V3 } => ({ A: at(HQ, ...mapPt(PIN_A_UV)), B: at(HQ, ...mapPt(PIN_B_UV)) });

/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL: the copied kits import them) + RL_PAL (the ruler kits) + TN_PAL (this short) */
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
/** "Human Ruler"'s things */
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

/** "Two Noses"'s things */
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

// ---------------- camera (FIRST PASS: rough; the cam pass frames every shot after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const Ho = (x: number, y: number, z: number): V3 => at(HOME, x, y, z), Hq = (x: number, y: number, z: number): V3 => at(HQ, x, y, z);
const St = (x: number, y: number, z: number): V3 => at(STOA, x, y, z), Bo = (x: number, y: number, z: number): V3 => at(BOOTH, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// you 0 two 13 noses 20 | try 47 it 56 | (HARD CUT 70, the cross insert) CROSS 82 middle 96 over 114 pointer 125 finger 135 | close 160
// eyes 174 | and 207 RUB 213 tip 222 nose 235 gap 249 them 267 | (PAUSE 275-361: STILL) TWO NOSES 361 right 391 | your 423 (HARD CUT, BRAIN
// HQ) brain 429 MAP 445 fingers 461 | and 491 these 524 two 532 sides 538 NEVER 548 thing 575 | so 596 decides 604 there 640 TWO 655 | now
// 702 (HARD CUT, THE STOA) weird 710 part 718 | ARISTOTLE 750 two thousand 786 years 802 | and 828 (HARD CUT, KNOW IT) know 856 | it 873
// (HARD CUT, THE MEME) feels 884 TWO 898 | your 925 (HARD CUT, BRAIN HQ) trusts 940 map 955 TRUTH 975 | follow 999 (HARD CUT) facts 1041 |
// THE LOOP 1058-1088 -> frame 0.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shot 1: THE HOOK: C1hook (frame 0 + THE LOOP's landing: BEAN ~57 % of the frame height in jazz hands, centred, fully in frame (both
// splayed hands >= 80 px from the edges); the hedge + sky behind his head) -> glide 26-45 -> C1pt (waist-up: the snatch + THE POINT read big)
// (QA fix A4) a touch closer: BEAN ~63 % of the frame height (the two noses read on frame 0); the loop lands on the same key
const C1hook = (f: number) => K(f, Ho(0.0, 0.84, 3.42), Ho(0.0, 0.8, 0), 40);
const C1pt = (f: number, d = 0) => K(f, Ho(0.02, 1.08, 2.05 - 0.03 * d), Ho(0.02, 1.02, 0), 40);
// ---- shot 2: THE TRY ----
// C2cross: THE CROSS INSERT (70-142): ~0.4 m from his raised right hand (CROSS_L): the hand (back to the lens, fingers up) fills >= 50 % of
// the frame width, the crossed fingertips well below the frame top, his sleeve at the frame bottom, calm hedge + sky behind
// (QA fix A2 + B7) pulled back a touch: the hand ~50 % of the width with calm sky ABOVE the fingertips (the caption band), the bent forearm +
// his striped sleeve cap at the frame bottom (it is BEAN's arm)
const C2cross = (f: number, d = 0) => K(f, Ho(CROSS_L[0] + 0.01, CROSS_L[1] + 0.055, CROSS_L[2] + 0.49 - 0.012 * d), Ho(CROSS_L[0] + 0.01, CROSS_L[1] + 0.055, CROSS_L[2]), 40);
// C2med: head + chest + the crossed hand up beside his head, clear of the frame edge (160-188: "close your eyes")
const C2med = (f: number, d = 0) => K(f, Ho(-0.14, 1.16, 1.95 - 0.02 * d), Ho(-0.14, 1.14, 0), 40);
// C2rub: THE RUB INSERT (206-276): his shut eyes at the top, the nose + the crossed fingertips ON it (>= 50 % of the frame width)
// (QA fix B7) framed a little lower: the shut eyes in the upper third, his collar + tee in the bottom band (the caption band: off his face)
const C2rub = (f: number, d = 0) => K(f, Ho(NOSE_L[0] - 0.02, NOSE_L[1] - 0.06, NOSE_L[2] + 0.5 - 0.01 * d), Ho(NOSE_L[0] - 0.02, NOSE_L[1] - 0.07, 0), 40);
// C2try: chest-up for THE PAUSE + "Two noses" + "Right?" (294-423): his hair top below the slate box (y > 830 px), the stopwatch beside his
// head (TIMER.box, screen-right), the ghost nose beside his nose
const C2try = (f: number, d = 0) => K(f, Ho(0.06, 1.12, 2.3 - 0.02 * d), Ho(0.06, 1.3, 0), 40);
// ---- shot 3: BRAIN HQ: C3hq (the map + the map-reader + his desk; tilted up so NEVER stays below the watermark band) -> C3pins (the two
// fingertips of the map BIG: the pins + NEVER) -> C3hq -> glide 630-648 -> C3stamp (the report + his stamping fist: "2 NOSES!" >= 6 %) ----
const C3hq = (f: number, d = 0) => K(f, Hq(0.32, 1.72, 4.85 - 0.03 * d), Hq(0.32, 1.62, -1.0), 40);
const PIN_MID = mapPt([(PIN_A_UV[0] + PIN_B_UV[0]) / 2, (PIN_A_UV[1] + PIN_B_UV[1]) / 2], 0);
// (QA fix B10) tilted a touch down: the ceiling edge stays above the frame (never a hard band through the watermark corner)
const C3pins = (f: number, d = 0) => K(f, Hq(PIN_MID[0], PIN_MID[1] - 0.12, 0.75 - 0.02 * d), Hq(PIN_MID[0], PIN_MID[1] - 0.21, PIN_MID[2]), 40);
// (QA-B fix 1) centred between his head (leaning over the desk) and the report: the whole head in frame + "2 NOSES!" >= 6 %
const C3stamp = (f: number, d = 0) => K(f, Hq(0.89, 1.68, 2.1 - 0.02 * d), Hq(0.89, 1.24, -0.25), 40);
// ---- shot 4: THE STOA: C4stoa (standing in the column GAP x 0.6: the low sun between the middle columns over the ridge, the torch column
// screen-left, the philosopher below) -> C4philW (the torch + the scroll stand + the philosopher, "Aristotle" 750) -> glide 762-784 ->
// C4scroll (the scroll "2,300 YEARS AGO" big + the philosopher whole) ----
// (QA-B fix 21) tilted ~3 deg down: less flat architrave at the top, more terrace floor
const C4stoa = (f: number, d = 0) => K(f, St(0.6, 1.3, 5.2 - 0.02 * d), St(-0.15, 1.42, -1.4), 48);
// (QA-B fix 8) C4phil: the philosopher BIG + centred (the crossed-finger rub on his nose ~18 % of the width; the "?" + the shrug inboard)
const C4philW = (f: number, d = 0) => K(f, St(0.48, 1.08, 2.95 - 0.02 * d), St(0.48, 0.92, 0.11), 40);
// (QA-B fix 8/22) C4scroll: the whole scroll (+ margin) + the philosopher whole, both inboard
const C4scroll = (f: number, d = 0) => K(f, St(0.2, 1.08, 4.75 - 0.03 * d), St(0.2, 0.95, 0.3), 40);
// ---- shot 5: KNOW IT (dusk): BEAN whole + the "IT'S ONE NOSE" sign beside him (screen-right), both clear of the frame edges ----
// (QA-B fix 17) panned left + a touch wider: BEAN's rub elbow and the sign both >= 80 px inside
const C5know = (f: number, d = 0) => K(f, Ho(0.28, 1.02, 3.5 - 0.02 * d), Ho(0.28, 1.02, 0), 40);
// ---- shot 6: THE MEME (the booth: dead straight-on passport framing; his head >= 40 % of the frame height + the placard at his chest) ----
const C6meme = (f: number, d = 0) => K(f, Bo(0, 1.02, 1.65 - 0.01 * d), Bo(0, 1.02, 0), 40);
// ---- shot 7: TRUST THE MAP: C7trust (from the left of the desk: the map-reader + the tube + the TRUTH note in his fist + the desk; the pins +
// NEVER out of frame) -> C7stamp ----
// (QA-B fix 16) a touch left: his far elbow stays inside the frame's left edge at the cut
const C7trust = (f: number, d = 0) => K(f, Hq(0.55, 1.42, 3.0 - 0.02 * d), Hq(0.95, 1.3, -0.5), 40);
// C7stamp (glide 950-968, "truth" 975 on the still): the crumpled TRUTH note on the report + his stamping fist: "MAP" big
const C7stamp = (f: number, d = 0) => K(f, Hq(0.89, 1.68, 2.1 - 0.02 * d), Hq(0.89, 1.24, -0.25), 40);
// ---- shot 8: FOLLOW (BEAN whole + the FOLLOW sign beside him) + THE LOOP (the glide back to C1hook 1058-1088) ----
// (QA-B fix 18) recentred + a touch wider: the thumbs-up arm and the FOLLOW pill (+ its badge) both inside
const C8follow = (f: number, d = 0) => K(f, Ho(0.42, 0.88, 4.15 - 0.04 * d), Ho(0.42, 0.84, 0), 40);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(26), C1pt(45), C1pt(70, 1)],
  // (QA fix A3) the glide out of the rub insert runs 260-278 so it has LANDED when the slate (278) + the stopwatch (280) pop
  2: [C2cross(70), C2cross(142, 1), C2med(160), C2med(188, 1), C2rub(206), C2rub(260, 1), C2try(278), C2try(423, 1)],
  3: [C3hq(423), C3hq(491, 1), C3pins(512), C3pins(586, 1), C3hq(604), C3hq(630, 1), C3stamp(648), C3stamp(702, 1)],
  4: [C4stoa(702), C4stoa(731, 1), C4philW(749), C4philW(768, 1), C4scroll(786), C4scroll(828, 1)],
  5: [C5know(828), C5know(873, 1)],
  6: [C6meme(873), C6meme(925, 1)],
  7: [C7trust(925), C7trust(950, 1), C7stamp(968), C7stamp(999, 1)],
  8: [C8follow(999), C8follow(1058, 1), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the jolt, the two stamps). NEVER in the pause. */
const KICKS: [number, number][] = [[BEAT.two2, 0.003], [BEAT.two4, 0.006], [BEAT.truth, 0.006]];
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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends (1087 == 0)
const DOFK: [number, number][] = [[0, 0.12], [69, 0.12], [70, 0.14], [422, 0.14], [423, 0.08], [701, 0.08], [702, 0.1], [827, 0.1], [828, 0.12], [872, 0.12], [873, 0.06], [924, 0.06], [925, 0.08], [998, 0.08], [999, 0.12], [TOTAL, 0.12]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
