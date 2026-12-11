// "Spare Part" (THE PALMARIS LONGUS): Bean Stories short, timed to ~/spare-short/voice/words.json (99 words, the last word "facts." ends
// 31.25 s = frame 938; voice.wav 31.79 s; a 1.0 s pause is already in the voice before "Now the weird part" (541-585)).
// TOTAL 984 frames (32.8 s) = the voice + a ~1.5 s loop tail (the FOLLOW sign + the price tag POOF away, BEAN rises back into his proud
// double-biceps flex = frame 0). The mix is exactly MIX_SAMPLES = 1574400 samples at 48 kHz.
// THE FACT (SCRIPT.md): touch the thumb to the little finger and flex the wrist a little: the palmaris longus tendon stands up as a thin cord
// in the middle of the wrist (Schaeffer's test; Thompson et al., Ulster Med J 2001). It is missing on one or both sides in ~13-14 % of people
// ("about one in seven") with no loss of grip or pinch strength (Reimann 1944; Sebastin et al. 2005); a regressive muscle that was more useful
// to our tree-climbing ancestors. THE TWIST: because it is expendable it is surgeons' first-choice tendon GRAFT donor (Wehbé 1992): "You're
// walking around with a spare part... built into your arm."
//
// ===================== THE TEST HAND (lead-owned convention; EVERYONE must respect it) =====================
// The most important visual of the short. BEAN's RIGHT hand (screen-left in his frontal shots), held up OUT TO HIS SIDE (the elbow out, well clear of his
// head: C1hand frames the hand ALONE, his face fully OUT of frame, never partly) with the PALM TO THE LENS, the forearm roughly vertical and pulled a little toward the lens (TEST_FWD), shown BIG in C1hand (101-288): the THUMB sweeps across the
// palm and touches the PINKY tip (testAt.thumb / pinky; contact on "pinky" 129), the other three fingers stay up TOGETHER (never one finger
// alone), the wrist FLEXES up a little (testAt.flex: the hand tips toward the lens, the palm foreshortens), then on "cord" (222) THE TENDON
// POPS: a thin raised cord in the MIDDLE of the wrist (a soft ridge in the skin + a glowing GOLD line along it, SP_PAL.cord / cordGlow),
// springing up with a boing (testAt.tendon overshoots 1.15 -> 1, a 2nd bounce on "pop" 231) and glowing (testAt.glow). It must read
// INSTANTLY at phone size. The SAME hand renderer (cast_sp_hand) draws THE FRIEND's wrist in shot 2: the same pose, but FLAT (nothing pops),
// then "?" + a shrug: "totally fine".
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact in line one ("You might have a muscle other people don't."), the viewer TRIES IT (76-301), building to ONE twist:
//   "You're walking around with a spare part... built into your arm."
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("muscle" 19, "pinky" 129, "wrist" 169, "cord" 222, "palmaris" 314,
//   "seven" 378, "fine" 449, "ancestors" 496, "nothing" 662, "surgeons" 696, "spare" 828): glides >= 18 frames, eased, never a whip, never
//   through a wall or prop + 5 HARD CUTS (357 "About one in seven" THE LINEUP; 471 "Your tree-climbing ancestors" THE JUNGLE; 556 (in the
//   pause, after "more." ends 541) THE GARAGE (dim); 797 "You're walking around" THE MEME; 889 "Follow") + THE LOOP (983 flows into 0).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE PARK ("park": the low golden sun behind BEAN, a warm rim + long shadows toward the
//   lens, blue shade, haze) -> THE JUNGLE ("jungle": the low sun through the canopy, green-gold dapple, warm haze) -> THE GARAGE before the
//   turn ("garage": dim, cool blue; the only light the warm glowing slit under the closed roller door + its little window panes) -> **THE TURN
//   "Now the weird part" (585, THE GARAGE, C4door STILL): THE CHIEF slaps the big mushroom BUTTON, the ROLLER DOOR rolls up (586-604) and the
//   low golden sun FLOODS in (LOOK_RAMPS garage -> shop 586-606): the cause (the chief + the button + the rising door) and the effect (the
//   flood, long shadows toward the lens, dust motes in the doorway light) in ONE frame** -> THE MEME + FOLLOW = exactly the hook's "park".
// 4 FACES one feeling per line (proud / suspicious / concentrating / amazed / proud exhibit / counting / puzzled-then-shrug / joyful ape /
//   sneaky chief / blissful lazy cord / busy crew / relieved patient / HORRIFIED then FAKE-INNOCENT / proud); THE MEME ONLY at the peak
//   (797-888): "THE SHOPLIFTER WHISTLE": BEAN finds a shop PRICE TAG reading "SPARE" tied to his wrist, jaw drops, then whips the arm behind
//   his back and puts on the guiltiest fake-innocent face (eyes darting sideways, lips pursed in a whistle with drawn music notes, brows high,
//   a sweat bead) while the two surgeon beans rise up behind the hedge with a shopping basket + a tape measure, eyeing his arm. New: no earlier
//   short used it (mirror = the spliced face; float = forced grin + twitch; rumble = tongue-out rocker; ghost = see-through horror; shower =
//   diva; twonose = deadpan mugshot; ruler = swoon; eigengrau = head lid; swallow = sunglasses; nose = cross-eyes; onion = tear fountains;
//   blind = hands-on-cheeks; finger = x-ray bones / straining; headrush = toilet strain; blush = tomato red; voice = heart eyes; tickle =
//   laugh explosion; sneeze = shockwave; chili = bulging eyes; hangry = rage; jerk = the falling ape; yawn = the enormous yawn).
// Every character GENERIC: BEAN (the mirror BEAN: same drawing, striped tee, messy hair, red nose); THE FRIEND (the mirror friend: curly
// ginger hair, round glasses, a green hoodie; he is the 7th bean of the lineup AND the patient in the garage); 5 ROW BEANS (generic folk,
// all different); THE APE (a generic cartoon ancestor-ape bean, warm brown fur, a big friendly face); THE CHIEF + THE NURSE (generic surgeon
// beans: teal scrubs with a chequered pit-crew stripe, surgical caps; the chief has a big grey moustache, the nurse a purple cap). No logos,
// brands, real people or platform UI. The FOLLOW sign is a generic pink pill on a pole.
// CHANNEL SAFETY (highest priority): no obscene hand pose in ANY frame (never a lone upright middle finger; the test hand keeps the index,
// middle and ring fingers up TOGETHER); nothing lewd or phallic (no long, rounded, skin-coloured shapes at hip level; no hands meeting at the
// crotch; the patient wears long track pants + a striped sock, never a bare leg; no bananas, no pickles, no hot dogs); medical content is
// cartoony and NON-GORY (no blood, no cutting skin on screen, no scalpels: the cord simply lives on the SPARE PARTS shelf).
// Watermark + captions on (Spare.tsx).
// World units metres. PLACES (separate world offsets):
//   PARK = HOME (0,0,0)    THE PARK at golden hour (shots 1 hook + test + name, 2 the lineup, 5 THE MEME, 6 follow = THE LOOP): a lawn, a
//                          low hedge behind BEAN, trees, a path, the low sun behind him; the LINEUP spot further along the hedge (ROW_L).
//   JUNGLE (1000,0,0)      THE JUNGLE (shot 3): the ape's vine swing under a canopy, the low sun through the trees.
//   GARAGE (2000,0,0)      THE SPARE-PARTS GARAGE (shot 4): a pit-stop garage: the ROLLER DOOR + the BUTTON (the turn), the SPARE PARTS
//                          shelf + sign + THE HAMMOCK (the cord), the patient's stool + tyre stack.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 984;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1574400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
/** alias: the park IS the home place */
export const PARK: V3 = HOME;
export const JUNGLE: V3 = [1000, 0, 0];
export const GARAGE: V3 = [2000, 0, 0];

/** THE PAUSE (frames, [a, b)): the 1.0 s of silence after "...used it way more." (ends 541) before "Now the weird part" (585). The jungle holds
 *  to the HARD CUT 556 (the ape chewing his mango, swinging back), then THE GARAGE in the dark: the chief tiptoes to the button (556-584).
 *  CAP_OFF = captions hidden (none in this short: [0, 0]). */
export const PAUSE: [number, number] = [542, 585];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP period. 984 = 24 x 41: LOOP_N = 24 whole cycles per loop (one cycle = RING_P = 41 frames). Every periodic idle in a looping shot
 *  (1, 6: the flex pump, breathing, leaves, grass sway) is written as a function of cyc(f) (or a whole multiple), or is still at 0 and 984. */
export const LOOP_N = 24;
export const RING_P = TOTAL / LOOP_N;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK + THE TEST + THE NAME (the park; C1hook STILL 0-86 -> glide -> C1hand STILL 106-288 -> glide -> C1name STILL 306-357) ----
  you: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN BIG, CENTRED, head-to-toe, in a proud DOUBLE-BICEPS FLEX (fists by his
                  //   ears, elbows out, never across the chest), a huge cocky grin, brows up, chest out; the flex PUMPS from frame 1 (hookAt.pump, cyc)
  muscle: 19,     // "muscle": the BIG flex: his biceps bulge (a cartoon bump in the sleeve) + a tooth-gleam sparkle (fx), a little hop of pride
  other: 37,      // "OTHER PEOPLE DON'T (54).": the grin freezes; his eyes slide to his own right forearm, suspicious
  dont: 54,       //   he lowers the right arm OUT THROUGH HIS SIDE (44-60) and inspects the forearm held up in front, palm up, squinting (54-74)
  try: 76,        // "TRY IT (85).": he turns the wrist PALM TO THE LENS, the forearm up out to his side (74-86: the test pose), a nod + wink on "it"
  it: 85,
  touch: 101,     // "TOUCH your THUMB (114) to your PINKY (129)...": THE TEST HAND (C1hand): the thumb sweeps across the palm (104-124), the pinky
  thumb: 114,     //   curls to meet it, CONTACT 128 (a tiny tap spark); the index + middle + ring stay up TOGETHER
  pinky: 129,
  bend: 158,      // "and BEND your WRIST (169) UP a LITTLE.": the wrist flexes up a little (158-180): the hand tips toward the lens
  wrist: 169,
  see: 205,       // "SEE a thin CORD (222) POP (231) up in the MIDDLE (249) of your WRIST?": a tiny anticipation tremble (212-221); "cord" 222 THE
  cord: 222,      //   TENDON POPS (boing: up with an overshoot 222-232), a 2nd bounce on "pop" 231, the gold glow pulses on "middle" 249; BEAN's face:
  pop: 231,       //   amazed (222-244) -> delighted grin (245-288)
  middle: 249,
  thats: 302,     // "That's the PALMARIS (314) LONGUS (327).": THE NAME (C1name): a museum label on a brass stand SPRINGS UP out of the lawn beside him
  palmaris: 314,  //   (307-315, overshoot; screen-right, after the camera lands 306): "PALMARIS LONGUS"; BEAN poses like a proud exhibit, wrist up,
  longus: 327,    //   chin up (310+); the tendon keeps glowing
  // ---- shot 2 THE LINEUP (HARD CUT 357; the park, C2row STILL 357-404 -> glide -> C2friend STILL 424-471) ----
  about: 357,     // "ABOUT ONE (368) in SEVEN (378) people are MISSING (398) it...": seven beans in a diagonal row, every wrist up in the test pose;
  one: 368,       //   their tendons POP one by one (ROW_POPS 364-384: a gold boing wave), the 7th (THE FRIEND, the nearest) at 390: NOTHING (a tiny
  seven: 378,     //   deflated puff); "missing" 398: the six turn their heads to stare at him (398-408)
  missing: 398,
  and2: 425,      // "and THEY'RE TOTALLY (437) FINE (449).": C2friend: his FLAT wrist big in the foreground, a drawn "?" over his head (427, after
  totally: 437,   //   the land), a big carefree SHRUG (430-444: shoulders up, open palms out to the sides); he picks a cookie jar off the picnic
  fine: 449,      //   table (444-447) and twists the lid off effortlessly: POP on "fine" 449 (the lid spins up), munches a cookie, content (452-470)
  // ---- shot 3 THE JUNGLE (HARD CUT 471; C3jungle STILL 471-556) ----
  your5: 471,     // "Your TREE-CLIMBING (478) ANCESTORS (496) USED (512) it WAY MORE (530).": THE APE swings on a vine (swingAt: a damped pendulum
  treeclimbing: 478, //   in the screen plane, through the centre bottom on "ancestors" 496), his gripping wrist's tendon GLOWING gold; at the right
  ancestors: 496, //   extreme (511) he plucks a MANGO with his free hand, bites it on "more" (530), happily chewing as he swings back (the pause)
  used: 512,
  more: 530,
  // ---- shot 4 THE GARAGE (HARD CUT 556 in the pause; C4door STILL 556-608 -> glide -> C4hammock STILL 628-720 -> glide -> C4fix STILL 740-797) ----
  dark: 556,      // THE GARAGE in the dark (dim, cool blue; the warm slit under the closed roller door): THE CHIEF tiptoes to the big mushroom
                  //   button (556-578), his open hand hovers over it, he glances at the lens (578-584)
  now: 585,       // "NOW the WEIRD (594) PART (602).": THE TURN: SLAP (585): the ROLLER DOOR rolls up (586-604), the low sun FLOODS in (586-606),
  weird: 594,     //   the chief shields his eyes then grins; dust motes swirl in the doorway light
  part: 602,
  today: 628,     // "TODAY it does ALMOST NOTHING (662)...": C4hammock: THE CORD (the spare palmaris: a thin glowing gold cord with a tiny sleepy
  almost: 652,    //   face) lounges in a tiny HAMMOCK on the SPARE PARTS shelf, in the new sunbeam: slips on tiny sunglasses (634-640), sips a tiny
  nothing: 662,   //   drink (645-655), a huge lazy YAWN on "nothing" (660-674), dozes (676-690)
  so: 690,        // "so SURGEONS (696) TAKE (710) it OUT (719)...": the CHIEF + THE NURSE zip in from both sides (688-698, speed lines), grab its two
  surgeons: 696,  //   ends (708-714: the cord's eyes pop open), lift it out of the hammock (714-724)
  take: 710,
  out: 719,
  fix: 742,       // "...and use it to FIX (742) other PARTS (756) of your BODY (770).": C4fix: THE FRIEND (the patient) on a stool, his foot up on
  parts: 756,     //   a tyre stack, a wobbly ankle (wobble lines); the crew LACE the cord criss-cross round his ankle over his striped sock like a
  body: 770,      //   shoelace (742-766) and pull a neat BOW tight (766-772); he hops up and does a happy little jig (774-796)
  // ---- shot 5 THE MEME (HARD CUT 797; the park, C5meme STILL) ----
  youre: 797,     // "You're WALKING (804) around with a SPARE (828) PART...": BEAN strolls in along the hedge, whistling, a shop PRICE TAG ("SPARE")
  walking: 804,   //   dangling unnoticed from his right wrist on a string (797-818); he stops at BEAN_L, notices it, lifts the wrist (818-826) and
  spare: 828,     //   READS it on "spare" 828: HORRIFIED (jaw drop, eyes huge 828-852)
  built: 854,     // "BUILT into your ARM (874).": THE MEME (rule 4, the peak): he whips the arm BEHIND HIS BACK (854-860) and puts on the guilty
  arm: 874,       //   fake-innocent WHISTLE (pursed lips, drawn music notes, eyes darting sideways, brows high, a sweat bead; the tag still peeking
                  //   out from behind him, swinging); the CHIEF + THE NURSE rise up behind the hedge (864-874) with a shopping basket + a tape
                  //   measure, eyeing his arm; BEAN's side-eye at them (874-888)
  // ---- shot 6 FOLLOW + THE LOOP (HARD CUT 889; C6follow STILL 889-950 -> glide -> C1hook STILL 972-984) ----
  follow: 889,    // "FOLLOW for more weird body FACTS (925).": BEAN relieved + proud, the FOLLOW sign up on its pole in his LEFT hand (screen-right,
  facts: 925,     //   high beside his head, never across his face), the tag still on his right wrist (the arm relaxed); a wink on "facts"
  loop: 946,      // THE LOOP: the sign AND the tag POOF away (946-952: they shrink into puffs, never a 1-frame pop); he rises into the double-
  end: 984,       //   biceps flex (950-976, the arms up through the SIDES, elbows out) = frame 0 (the pump idle runs on)
} as const;

export type Look = "park" | "jungle" | "garage" | "shop";
export type Place = "park" | "jungle" | "garage";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 357, look: "park", place: "park", light: "golden" },       // THE HOOK + THE TEST + THE NAME: "You might have a muscle ... palmaris longus." (0-345)
  { id: 2, a: 357, b: 471, look: "park", place: "park", light: "golden" },     // THE LINEUP (HARD CUT): "About one in seven ... totally fine." (357-461)
  { id: 3, a: 471, b: 556, look: "jungle", place: "jungle", light: "golden" }, // THE JUNGLE (HARD CUT): "Your tree-climbing ancestors used it way more." (471-541)
  { id: 4, a: 556, b: 797, look: "garage", place: "garage", light: "golden" }, // THE GARAGE (HARD CUT in the pause; garage -> shop 586-606): "Now the weird part ... of your body." (585-783)
  { id: 5, a: 797, b: 889, look: "park", place: "park", light: "golden" },     // THE MEME (HARD CUT): "You're walking around with a spare part... built into your arm." (797-882)
  { id: 6, a: 889, b: 984, look: "park", place: "park", light: "golden" },     // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (889-938)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["garage", "shop", 586, 606, "garage"],   // THE TURN "Now the weird part": the chief slaps the button, the roller door rolls up, the low sun floods in
];
/** shots that share another shot's (frozen) sun: every park shot shares shot 1's (one sun for one park; THE LOOP 6 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 5: 1, 6: 1 };
export const CUTS = [357, 471, 556, 797, 889];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + FOLLOW (6) share the hook spot + light; THE LOOP: endAt at 984 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 6;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every park shot */
export const inPark = (id: number) => inPlace(id, "park");
/** which 3D layer Spare.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period RING_P = 41 frames): seamless across THE LOOP */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a divisor of LOOP_N: 0.5, 0.25, 1/3, 1/6, 1/8, 1/12, 1/24) */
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

// ---------------- THE TEST HAND state (shared by every module that draws a test wrist: cast BEAN (1), the row + the friend (2)) ----------
/** a test-hand pose: present (0..1 the forearm up beside the face, palm to the lens), thumb (0..1 the thumb's sweep across the palm to the
 *  pinky), pinky (0..1 the pinky curls in to meet it), touch (envelope at the contact: a tiny tap), flex (0..1 the wrist bends up a little:
 *  the hand tips toward the lens), tendon (0..~1.15 the cord's ridge height: a spring with overshoot; 0 = flat), glow (0..1 the gold glow on
 *  the cord), tremble (-1..1 the anticipation shiver before the pop, two-drawing) */
export type TestPose = { present: number; thumb: number; pinky: number; touch: number; flex: number; tendon: number; glow: number; tremble: number; /** (QA-A 11) the BOING buzz: amplitude 0..1 + phase (vibration lines hug the cord, 222-241) */ buzz?: [number, number] };
export const TEST_ZERO: TestPose = { present: 0, thumb: 0, pinky: 0, touch: 0, flex: 0, tendon: 0, glow: 0, tremble: 0 };
/** BEAN's test hand (shot 1). Frames in BEAT (touch 101 .. middle 249); held through THE NAME (to 357). */
export const testAt = (id: number, t: number): TestPose => {
  const f = t * FPS;
  if (id !== 1) return TEST_ZERO;
  const pop = Math.max(0, spring(f, 222, 0.6, 5)) + 0.12 * wob(f, 231, 1, 4) * Math.sin(Math.max(0, f - 231) * 0.8);
  return {
    present: keys(f, [[72, 0], [86, 1]])[0], thumb: keys(f, [[103, 0], [124, 1]])[0], pinky: keys(f, [[110, 0], [127, 1]])[0], touch: wob(f, 128, 1, 4),
    flex: keys(f, [[156, 0], [180, 1]])[0], tendon: pop, glow: keys(f, [[222, 0], [228, 1]])[0] * (1 + 0.35 * wob(f, 249, 1, 8)),
    // (QA-A 23) a smooth little shiver (never a per-frame toggle), in + out with the anticipation
    tremble: f >= 212 && f < 222 ? Math.sin((f - 212) * 1.9) * Math.sin(((f - 212) / 10) * Math.PI) : 0,
    buzz: f >= 222 && f < 241 ? [f < 231 ? 1 - 0.35 * smooth((f - 226) / 5) : 0.65 * (1 - smooth((f - 234) / 7)), Math.sin((f - 222) * 2.3)] : undefined,
  };
};

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE HOOK (shot 1, the park). Values at frame 0 == endAt(6) at 984 (THE LOOP).
 *  flex (0..1 the double-biceps pose: 1 from 0, down 44-60 (the right arm OUT through his side)), flexL (0..1 his LEFT arm's flex: held to
 *  60, then down to rest 60-72), pump (-1..1 the flex pump idle: cycSin, loop-safe), bulge (envelope at "muscle" 19: the biceps bump + a
 *  little hop), gleam (0..1 the tooth sparkle 19-30), grin (0..1 the cocky grin: 1 at 0, falls 37-46), suspicious (0..1 the squint + one
 *  brow up 40-76), inspect (0..1 the right forearm up in front, palm UP, him peering at it 52-74), nod (envelope at "it" 85: a nod + wink).
 *  The test pose = testAt(1).present (74-86). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { flex: 0, flexL: 0, pump: 0, bulge: 0, gleam: 0, grin: 0, suspicious: 0, inspect: 0, nod: 0 };
  if (id !== 1) return Z;
  return {
    flex: keys(f, [[44, 1], [60, 0]])[0], flexL: keys(f, [[60, 1], [72, 0]])[0], pump: cycSin(f) * (1 - ramp(T(f), T(40), T(8))), bulge: wob(f, 19, 1, 7),
    gleam: pulse(T(f), T(19), T(3), T(5), T(4)), grin: 1 - ramp(T(f), T(37), T(9)), suspicious: ramp(T(f), T(40), T(8)) * (1 - ramp(T(f), T(76), T(8))),
    inspect: ramp(T(f), T(52), T(8)) * (1 - ramp(T(f), T(72), T(6))), nod: wob(f, 85, 1, 6),
  };
};
/** THE TEST face + THE NAME (shot 1, from 101). focus (0..1 concentrating on his hand 101-221: tongue tip out, brows knotted), amazed (0..1
 *  222-244: eyes huge, mouth "O"), delight (0..1 the delighted grin 244-357), rise (0..1.1 the museum label stand springing up out of the lawn
 *  307-315 with an overshoot; 0 before 306 = fully under the lawn, NOT visible), exhibit (0..1 the proud exhibit pose: chin up, chest out,
 *  the wrist held up like a trophy 310-357). */
export const nameAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { focus: 0, amazed: 0, delight: 0, rise: 0, exhibit: 0 };
  return {
    focus: ramp(T(f), T(100), T(8)) * (1 - ramp(T(f), T(219), T(3))), amazed: ramp(T(f), T(221), T(3)) * (1 - ramp(T(f), T(242), T(6))),
    delight: ramp(T(f), T(243), T(6)), rise: f < 306 ? 0 : Math.max(0, spring(f, 306, 0.5, 4)), exhibit: ramp(T(f), T(292), T(12)), // (cam pass) done by the 306 landing so the raised hand never crops at the left edge
  };
};
/** THE LINEUP: seven beans (ROW_N), index 0 = the far left .. 6 = THE FRIEND (the nearest, screen-right). Their tendons pop one by one. */
export const ROW_N = 7, FRIEND_I = 6;
/** the pop frame of row bean i (the friend's 390 is the DUD: nothing pops) */
export const ROW_POPS = [364, 368, 372, 376, 380, 384, 390];
/** THE LINEUP (shot 2). test(i) = row bean i's test pose (all present + touching + flexed from the cut; tendon pops at ROW_POPS[i]; the
 *  friend's stays 0), stare (0..1 the six turn their heads to stare at the friend 398-408), dud (envelope 390: the friend's deflated puff),
 *  question (0..1 the drawn "?" over his head 427-450, popAt), shrug (0..1 the big shrug 430-444, released 446-452), jar (0..1 he picks the
 *  cookie jar off the picnic table 444-448), lid (0..1 the lid twisted off: POP on "fine" 449, the lid spins up + lands on the table
 *  449-462), munch (0..1 the cookie at his mouth, content 452-471), wristUp (0..1 his test wrist held up toward the lens 357-428, lowered for
 *  the shrug). */
export const rowAt = (id: number, t: number) => {
  const f = t * FPS;
  const test = (i: number): TestPose => {
    if (id !== 2) return TEST_ZERO;
    const p = i === FRIEND_I ? 0 : Math.max(0, spring(f, ROW_POPS[i], 0.6, 5));
    return { present: 1, thumb: 1, pinky: 1, touch: 0, flex: 1, tendon: p, glow: p > 0 ? keys(f, [[ROW_POPS[i], 0], [ROW_POPS[i] + 5, 1]])[0] : 0, tremble: 0 };
  };
  if (id !== 2) return { test, stare: 0, dud: 0, question: 0, shrug: 0, jar: 0, lid: 0, munch: 0, wristUp: 0 };
  return {
    test, stare: ramp(T(f), T(398), T(10)), dud: wob(f, 390, 1, 8), question: popAt(f, 427, 452, 6, 6),
    shrug: ramp(T(f), T(430), T(8)) * (1 - ramp(T(f), T(444), T(8))), jar: ramp(T(f), T(443), T(5)), lid: grow(f, 449, 462), munch: ramp(T(f), T(452), T(6)),
    wristUp: 1 - ramp(T(f), T(428), T(6)),
  };
};
/** THE APE's VINE SWING (shot 3, local to JUNGLE): a damped pendulum in the screen plane (x-y) hanging from VINE_PIVOT, VINE_LEN long:
 *  ang (rad from straight down, + = screen-right): through 0 (the bottom, fastest) on "ancestors" 496, extremes at 481 (left), 511 (right),
 *  541 (left); grip (world: the vine's end = THE APE's hands; body draws the vine to it, cast puts BOTH hands ON it until 508, then only his
 *  LEFT (screen-left) hand), vel (rad / frame). */
export const SWING_P = 60, SWING_A = 0.3;
export const swingAt = (id: number, t: number) => {
  const f = t * FPS, amp = (ff: number) => SWING_A * Math.exp(-(ff - 481) / 160);
  const angOf = (ff: number) => amp(ff) * Math.sin((2 * Math.PI * (ff - 496)) / SWING_P);
  const ang = id === 3 ? angOf(f) : 0, vel = id === 3 ? angOf(f + 0.5) - angOf(f - 0.5) : 0;
  return { ang, vel, grip: at(JUNGLE, VINE_PIVOT[0] + VINE_LEN * Math.sin(ang), VINE_PIVOT[1] - VINE_LEN * Math.cos(ang), VINE_PIVOT[2]) };
};
/** THE APE (shot 3). glow (0..1 the gold tendon glow on his gripping wrist: 1 from the cut, brighter on "ancestors" 496), joy (0..1 the
 *  whoop face: 471+), oneArm (0..1 he lets go with his RIGHT hand (screen-right) at the right extreme 506-511), mango (0..1 the free hand
 *  plucks the mango off its branch at MANGO_L 509-514, held), bite (envelope 528 "more": a big bite, then chewing 530-556 (chew: -1..1)). */
export const apeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { glow: 0, joy: 0, oneArm: 0, mango: 0, bite: 0, chew: 0 };
  return {
    glow: 1 + 0.4 * wob(f, 496, 1, 10), joy: 1, oneArm: ramp(T(f), T(505), T(6)), mango: ramp(T(f), T(509), T(5)), bite: wob(f, 528, 1, 6),
    chew: f >= 530 ? Math.sin(((f - 530) / 8) * Math.PI * 2) : 0,
  };
};
/** THE TURN (shot 4, local to GARAGE). tiptoe (0..1 the chief's sneak to the button 556-578), hover (0..1 his open hand hovering over the
 *  button + the glance at the lens 578-584), slap (envelope 585: the palm SLAPS the button: a jolt), door (0..1 the roller door rolled up
 *  586-604: eased, a tiny bounce at the top), flood (0..1 the sun flood = the LOOK ramp 586-606), shield (0..1 the chief shields his eyes
 *  590-602, then grins 602-608). */
export const turnAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { tiptoe: 0, hover: 0, slap: 0, door: 0, flood: 0, shield: 0, grin: 0 };
  return {
    tiptoe: glide((f - 556) / 22), hover: ramp(T(f), T(577), T(4)) * (1 - ramp(T(f), T(584), T(2))), slap: wob(f, 585, 1, 5),
    door: f < 586 ? 0 : keys(f, [[586, 0], [601, 1.04], [604, 1]])[0], flood: ramp(T(f), T(586), T(20)),
    shield: ramp(T(f), T(590), T(4)) * (1 - ramp(T(f), T(601), T(5))), grin: ramp(T(f), T(602), T(6)),
  };
};
/** THE CORD (shot 4: the spare palmaris on the SPARE PARTS shelf; body draws it from these, cast's crew hands go to body cordAt's ends).
 *  shades (0..1 the tiny sunglasses slide down onto its eyes 634-640), sip (0..1 the tiny drink at its mouth 645-655), yawn (0..1 the big lazy
 *  yawn 660-674), doze (0..1 dozing 676-690), zip (0..1 the crew zip in 688-698), grab (0..1 their hands close on its two ends 708-714: its
 *  eyes pop open, startled), lift (0..1 lifted out of the hammock 714-724), carry (0..1 carried to the patient during the glide 722-740),
 *  lace (0..1 laced criss-cross round the ankle over the sock 742-766: CUMULATIVE, only grows), bow (0..1 the bow pulled tight 766-772,
 *  CUMULATIVE), happy (0..1 the cord's tiny face beams from the ankle 772+). */
export const cordStateAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { shades: 0, sip: 0, yawn: 0, doze: 0, zip: 0, grab: 0, lift: 0, carry: 0, lace: 0, bow: 0, happy: 0 };
  return {
    shades: ramp(T(f), T(634), T(6)), sip: pulse(T(f), T(645), T(3), T(5), T(3)), yawn: pulse(T(f), T(660), T(4), T(6), T(4)), doze: ramp(T(f), T(676), T(8)) * (1 - ramp(T(f), T(708), T(3))),
    zip: glide((f - 688) / 10), grab: ramp(T(f), T(708), T(6)), lift: grow(f, 714, 724), carry: glide((f - 722) / 18), lace: grow(f, 742, 766), bow: grow(f, 766, 772),
    happy: ramp(T(f), T(772), T(6)),
  };
};
/** THE PATIENT = THE FRIEND (shot 4, C4fix). wobble (0..1 his wobbly ankle: wobble lines + a worried face 740-766), worry (0..1), hop (0..1
 *  he hops up off the stool 774-782), jig (-1..1 a happy little jig 782-797, two-drawing-free: a smooth sine). */
export const fixAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { wobble: 0, worry: 0, hop: 0, jig: 0 };
  return {
    wobble: 1 - ramp(T(f), T(762), T(8)), worry: 1 - ramp(T(f), T(768), T(6)), hop: ramp(T(f), T(774), T(8)),
    jig: f >= 782 ? Math.sin(((f - 782) / 10) * Math.PI * 2) * ramp(T(f), T(782), T(4)) : 0,
  };
};
/** THE MEME (shot 5, the park; HARD CUT in 797, out 889). walk (0..1 his stroll from MEME_FROM to BEAN_L 797-818: a walk cycle (stride
 *  = walkPh), whistling happily), walkPh (0..1 the stride phase), tag (the price tag's swing angle, rad: it swings with his arm + a damped
 *  wobble), notice (0..1 he lifts the right wrist + reads the tag 818-828), horror (0..1 jaw drop + huge eyes 828-852), hide (0..1 the right
 *  arm whips BEHIND HIS BACK 854-860: through his side, never across his chest), meme (0..1 THE MEME face: the fake-innocent whistle + darting
 *  side-eyes 858-889), dart (-1..1 the eyes darting sideways, slow), peek (0..1 the CHIEF + THE NURSE rise up behind the hedge 864-874),
 *  sideEye (0..1 BEAN's eyes slide to them 874-888), sweat (0..1). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5) return { walk: 0, walkPh: 0, tag: 0, notice: 0, horror: 0, hide: 0, meme: 0, dart: 0, peek: 0, sideEye: 0, sweat: 0 };
  const walk = glide((f - 797) / 21), stepping = f < 818 ? 1 : 0;
  return {
    walk, walkPh: stepping ? ((f - 797) / 16) % 1 : 0, tag: 0.35 * Math.sin(((f - 797) / 16) * Math.PI * 2) * stepping + 0.3 * wob(f, 818, 1, 8) * Math.sin((f - 818) * 0.7),
    notice: ramp(T(f), T(818), T(9)) * (1 - ramp(T(f), T(853), T(4))), horror: ramp(T(f), T(824), T(4)) * (1 - ramp(T(f), T(856), T(4))),
    hide: ramp(T(f), T(854), T(6)), meme: ramp(T(f), T(858), T(4)), dart: f >= 860 ? Math.sin(((f - 860) / 18) * Math.PI * 2) : 0,
    peek: ramp(T(f), T(864), T(10)), sideEye: ramp(T(f), T(874), T(5)), sweat: ramp(T(f), T(830), T(8)),
  };
};
/** FOLLOW + THE LOOP (shot 6, the park, the hook's light): sign (0..1.06 the FOLLOW sign in his LEFT hand's grip, high beside his head
 *  screen-right: already in his hand on the cut frame, a dip + up 889-899 (overshoot), held; 0 from 952), grin (0..1 889-946), wink (envelope
 *  925 "facts"), poof (0..1 the sign + the TAG shrink into puffs 946-952: gone from 952), flex (0..1 he rises into the double-biceps flex
 *  950-976: the arms up through the SIDES, elbows out), pump (the hookAt pump idle, loop-safe, fading in 966-978). THE LOOP rule: at 984 every
 *  value equals hookAt at 0 and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, wink: 0, poof: 0, flex: 0, pump: 0, cocky: 0 };
  if (id !== 6) return Z;
  return {
    sign: f >= 952 ? 0 : keys(f, [[889, 0.92], [893, 0.9], [897, 1.06], [900, 1]])[0], grin: ramp(T(f), T(889), T(6)), wink: wob(f, 925, 1, 7),
    poof: ramp(T(f), T(946), T(6)), flex: keys(f, [[950, 0], [976, 1]])[0], pump: cycSin(f) * ramp(T(f), T(966), T(12)), cocky: ramp(T(f), T(960), T(14)),
  };
};

// ---------------- BEAN's BODY CONTRACT (the mirror / float BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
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
 *  the middle knuckle raised. NO single extended finger anywhere in this short (no pointing needed; if a later pass adds one it must be a
 *  clearly inked INDEX with the thumb visible, never upright alone). THE TEST HAND keeps the index + middle + ring up TOGETHER while the thumb
 *  meets the pinky. Every other hand is OPEN (four fingers together), a FIST (the flex) or a GRIP (all four round the thing + the thumb).
 *  Every twist through edge-on goes through cast.ts `safeTurn`. Arms never tangle or cross the chest. */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;
/** THE TEST HAND placement (BEAN's card units are cast's; these are the contract): the RIGHT forearm up OUT TO HIS SIDE (screen-left, clear of
 *  his head by >= 0.2 m so C1hand never crops the face), the wrist at TEST_WRIST (metres from his soles: x screen-left -, y up, z toward the lens), palm to the lens. TEST_FWD = how far the hand is
 *  pulled toward the lens (perspective makes it big in C1hand). */
export const TEST_WRIST: V3 = [-0.5, 1.2, 0.25], TEST_FWD = 0.25;

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE PARK (local to PARK = HOME; shots 1, 2, 5, 6). An open lawn at golden hour: BEAN's spot BEAN_L (frame 0 / test / name / meme / follow:
 *  he faces +z, toward every park camera), a LOW HEDGE row behind him (HEDGE_Z, HEDGE_H tall, x HEDGE_X0..HEDGE_X1: the crew peek over it in
 *  the meme), trees + far hills + the low sun beyond (PARK_SUN_BEARING / PARK_SUN_EL: behind BEAN, slightly screen-right: a warm rim + long
 *  shadows toward the lens; the sun disc never in the watermark corner), a gravel PATH along the hedge (z PATH_Z, the meme walk MEME_FROM ->
 *  BEAN_L). THE LABEL STAND (LABEL_L: its foot; the plaque centre LABEL_Y high, LABEL_W x LABEL_H, two lines "PALMARIS" / "LONGUS", tilted
 *  back LABEL_TILT toward the lens; under the lawn until nameAt.rise). THE LINEUP (shot 2): seven beans on a diagonal ROW_L(i) further along
 *  the hedge (i 0 far-left .. 6 THE FRIEND, the nearest), the PICNIC TABLE (TABLE_L, top TABLE_H) beside the friend with the COOKIE JAR
 *  (JAR_L). THE CREW PEEK (shot 5): CREW_PEEK_L (the chief, the nurse) behind the hedge, screen-right of BEAN. */
export const BEAN_L: V3 = [0, GROUND_Y, 0];
/** (kit compat) the hook spot = BEAN_L */
export const BEAN_HOOK_L: V3 = BEAN_L;
export const HEDGE_Z = -1.7, HEDGE_H = 1.05, HEDGE_D = 0.6, HEDGE_X0 = -4.5, HEDGE_X1 = 12.5, PATH_Z = -0.4;
/** (cam pass) THE LABEL is a museum LECTERN label IN FRONT of BEAN (the exhibit stands behind his label): a short brass stand at LABEL_L
 *  (0.55 m toward the lens from his soles), the plaque centre at LABEL_Y, leaned back LABEL_TILT toward C1name (the letters >= 8 %). It covers
 *  only his shins; his fist is on his hip, the trophy wrist up beside his head. */
export const LABEL_L: V3 = [0.04, GROUND_Y, 0.55], LABEL_Y = 0.5, LABEL_W = 0.6, LABEL_H = 0.34, LABEL_TILT = 0.32;
export const MEME_FROM: V3 = [-0.3, GROUND_Y, -0.3];
export const ROW0: V3 = [7.0, GROUND_Y, -1.0], ROW_STEP: V3 = [0.5, 0, 0.3];
/** (cam pass) THE FRIEND (i 6) stands a little apart (+0.45 x, +0.3 z): the odd one out, and C2friend frames him without cropping bean 5 */
export const ROW_L = (i: number): V3 => [ROW0[0] + ROW_STEP[0] * i + (i === 6 ? 0.45 : 0), ROW0[1], ROW0[2] + ROW_STEP[2] * i + (i === 6 ? 0.3 : 0)];
export const TABLE_L: V3 = [11.03, GROUND_Y, 1.25], TABLE_H = 0.72, JAR_L: V3 = [10.91, TABLE_H, 1.27];
export const CREW_PEEK_L: [V3, V3] = [[0.56, GROUND_Y, HEDGE_Z - 0.42], [1.12, GROUND_Y, HEDGE_Z - 0.38]];
export const PARK_SUN_BEARING = 274, PARK_SUN_EL = 9;
/** (kit compat) BEAN's head / hands at his spot (rough; cast's headAt / handAt are the drawn truth) */
export const NOSE_L: V3 = [BEAN_L[0], 1.2422, BEAN_L[2]];
export const HANDS_L: V3 = [BEAN_L[0], 1.0, BEAN_L[2] + 0.22];

/** THE JUNGLE (local to JUNGLE; shot 3): a lush cartoon jungle clearing: big leaves, tree trunks, hanging vines, ferns on the ground, a mossy
 *  BRANCH across the top at VINE_PIVOT (the swing vine hangs from it: VINE_LEN; body draws the vine from the pivot to swingAt.grip), the
 *  MANGO branch (MANGO_L: the mango hangs there until apeAt.mango), the low sun through the canopy behind (JUNGLE_SUN_BEARING / _EL). */
export const VINE_PIVOT: V3 = [0, 4.2, -1.6], VINE_LEN = 2.0;   // (QA2-B9) shorter: the ape's feet swing clear of the floor (an arc, never standing)
/** the ape's soles hang APE_REACH below his gripping hands (APE_SC his card scale vs BEAN) */
export const APE_REACH = 1.42, APE_SC = 1.0;
export const MANGO_L: V3 = [0.84, 2.42, -1.5];   // (QA2-B9) follows the shorter vine (same offset from the grip at the right extreme)
export const JUNGLE_SUN_BEARING = 280, JUNGLE_SUN_EL = 12;

/** THE GARAGE (local to GARAGE; shot 4): a CLOSED cosy pit-stop garage (floor GROUND_Y, x GAR_X0..GAR_X1, back wall GAR_BACK_Z, front wall
 *  GAR_FRONT_Z behind every camera, ceiling GAR_CEIL): THE ROLLER DOOR opening in the back wall (DOOR_X centre, DOOR_W x DOOR_H; body's door
 *  rolls up into a drum above it: turnAt.door), the low sun OUTSIDE it (GAR_SUN_BEARING / _EL: straight in through the door toward the lens:
 *  long shadows), THE BUTTON (BUTTON_L: a big red mushroom button on a yellow box on the wall, screen-right of the door), THE SPARE PARTS
 *  SHELF (SHELF_L foot centre, SHELF_W wide, SHELF_D deep, shelves at SHELF_YS: jars of cartoon spare bits, NO words except the sign) + THE
 *  SIGN above it (SIGN_L centre, SIGN_W x SIGN_H: "SPARE PARTS") + THE HAMMOCK strung between the uprights on the middle shelf (HAMMOCK_L its
 *  sag centre, HAMMOCK_SPAN), the PATIENT's STOOL (STOOL_L, seat STOOL_H) + the TYRE STACK (TYRE_L, top TYRE_H) with the ankle on it (ANKLE_L).
 *  The crew: CHIEF_PATH / NURSE_PATH. */
export const GAR_X0 = -3.0, GAR_X1 = 3.0, GAR_BACK_Z = -3.0, GAR_FRONT_Z = 4.5, GAR_CEIL = 3.2;
export const DOOR_X = -0.7, DOOR_W = 2.4, DOOR_H = 2.45;
export const BUTTON_L: V3 = [0.82, 1.15, GAR_BACK_Z + 0.08];
export const SHELF_L: V3 = [1.95, GROUND_Y, GAR_BACK_Z + 0.3], SHELF_W = 1.3, SHELF_D = 0.45, SHELF_YS = [0.4, 0.85, 1.3, 1.55];
export const SIGN_L: V3 = [1.95, 1.8, GAR_BACK_Z + 0.06], SIGN_W = 1.25, SIGN_H = 0.34;
export const HAMMOCK_L: V3 = [1.95, 1.02, GAR_BACK_Z + 0.42], HAMMOCK_SPAN = 0.5;
export const STOOL_L: V3 = [-1.9, GROUND_Y, 0.4], STOOL_H = 0.48;
export const TYRE_L: V3 = [-1.25, GROUND_Y, 0.75], TYRE_H = 0.42;
export const ANKLE_L: V3 = [-1.25, TYRE_H + 0.08, 0.75];
export const GAR_SUN_BEARING = 263, GAR_SUN_EL = 5;
/** the crew's soles paths [frame, x, z] (local to GARAGE; keys() eased): the chief sneaks to the button, slaps it (585), strolls to the shelf
 *  (606-626: off to the LEFT, clear of the door -> hammock glide; zips in to the shelf's left 688-698), carries the cord to the patient (722-740); the nurse zips in from the
 *  right (688-698), to the patient's far side (722-740). */
export const CHIEF_PATH: number[][] = [[556, 1.9, -1.2], [578, 0.95, -2.35], [606, 0.95, -2.35], [626, -0.6, -1.6], [688, -0.6, -1.6], [695, 1.5, -2.1], [722, 1.5, -2.0], [740, -1.3, 0.42]];
export const NURSE_PATH: number[][] = [[556, 3.6, -1.6], [688, 3.6, -1.6], [695, 2.42, -2.05], [722, 2.42, -2.0], [740, -0.86, 0.6]];

// ---------------- soles (world) ----------------
const Pk = (x: number, y: number, z: number): V3 => at(PARK, x, y, z);
const Gr = (x: number, y: number, z: number): V3 => at(GARAGE, x, y, z);
const mixV = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** BEAN's SOLES (world) per shot: BEAN_L in 1 + 6; the meme walk MEME_FROM -> BEAN_L (5). Shots 2-4 have no BEAN. */
export const beanSoles = (id: number, t: number): V3 => {
  if (id === 5) return Pk(...mixV(MEME_FROM, BEAN_L, memeAt(5, t).walk));
  return Pk(...BEAN_L);
};
/** row bean i's soles (world, shot 2) */
export const rowSoles = (i: number): V3 => Pk(...ROW_L(i));
/** THE FRIEND's soles (world): the row's end (2), the patient's stool (4: SITTING until fixAt.hop; his pelvis on STOOL_H, cast's) */
export const friendSoles = (id: number, _t: number): V3 => (id === 4 ? Gr(STOOL_L[0] + 0.15, 0, STOOL_L[2] + 0.1) : rowSoles(FRIEND_I));
/** THE APE's soles (world, shot 3): hanging APE_REACH below the vine grip */
export const apeSoles = (t: number): V3 => { const g = swingAt(3, t).grip; return [g[0], g[1] - APE_REACH, g[2]]; };
/** the crew's soles (world): the garage paths (4), peeking behind the hedge (5: CREW_PEEK_L, rising with memeAt.peek: cast lowers them below
 *  the hedge top before) */
export const chiefSoles = (id: number, t: number): V3 => {
  if (id === 5) return Pk(...CREW_PEEK_L[0]);
  const [x, z] = keys(t * FPS, CHIEF_PATH);
  return Gr(x, 0, z);
};
export const nurseSoles = (id: number, t: number): V3 => {
  if (id === 5) return Pk(...CREW_PEEK_L[1]);
  const [x, z] = keys(t * FPS, NURSE_PATH);
  return Gr(x, 0, z);
};

/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL, RL_PAL, TN_PAL: the copied kits import them) + SP_PAL */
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
/** "Spare Part"'s things. THE CORD (the palmaris tendon everywhere: the test pop, the row, the ape, the spare on the shelf) = a thin warm GOLD
 *  line with a soft gold glow (cord / cordGlow / cordHi): never skin-coloured, never red, never gory. The price tag = cream card + a red
 *  string; the museum plaque = brass + a deep-green plate with cream letters; the SPARE PARTS sign = a red enamel board with cream letters.
 *  The surgeons' scrubs are TEAL with a black/white chequered pit-crew stripe. */
export const SP_PAL = {
  stripeRed: "#e0303a", stripeCream: "#fff0d8", skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a",
  cord: "#ffc43a", cordHi: "#fff2b0", cordGlow: "#ffd860", cordDk: "#c88a1a",
  lawn: "#7cc04a", lawnDk: "#3e8a3a", hedge: "#3e8a4a", hedgeDk: "#25603a", path: "#e8d0a0", pathDk: "#b89a6a", trunk: "#7a5236", leafA: "#4aa85a",
  leafB: "#2e7a48", sky: "#ffc070", sun: "#ffd890", hill: "#6a7ab0",
  plaque: "#1f5a44", plaqueText: "#fff4dc", brass: "#d8a83a", brassDk: "#8a6a2a", rope: "#b0203a",
  hoodie: "#3aa86a", hoodieDk: "#1f7a48", friendHair: "#e0782a", glasses: "#241726", pants: "#2e3a6a", sock: "#f8f4ec", sockStripe: "#e0403a",
  jar: "#d8f0ff", jarLid: "#e0403a", cookie: "#c8884a", cookieDk: "#7a4a22", table: "#c8945a", tableDk: "#8a5a32",
  fur: "#9a6234", furDk: "#6a3e1e", furLt: "#c89060", mango: "#ffa21e", mangoHi: "#ffd27a", mangoLeaf: "#3e8a3a", vine: "#5a8a3a", vineDk: "#355a22",
  garageWall: "#e8dcc4", garageWallDk: "#a89a80", floor: "#8a96a8", floorDk: "#5a6478", door: "#c8ccd4", doorDk: "#8a90a0", button: "#e0242a",
  buttonBox: "#ffcc1e", shelf: "#3a6ad8", shelfDk: "#24478f", sign: "#d8302a", signText: "#fff4dc", hammock: "#ff8a5a", hammockB: "#fff4e4",
  tyre: "#2a2a32", tyreHi: "#4a4a56", stool: "#e0403a", shades: "#1a1424", drink: "#7ad0ff",
  scrubs: "#2ab0a8", scrubsDk: "#1a7a74", cap: "#2ab0a8", nurseCap: "#8a5ad8", moustache: "#d8d4cc", check: "#241726", checkB: "#ffffff",
  basket: "#ff8a3a", tape: "#ffd23a", tag: "#fff4dc", tagString: "#e0303a", tagText: "#241726", note: "#241726",
  follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const Pa = (x: number, y: number, z: number): V3 => at(PARK, x, y, z), Ju = (x: number, y: number, z: number): V3 => at(JUNGLE, x, y, z), Ga = (x: number, y: number, z: number): V3 => at(GARAGE, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// you 0 MUSCLE 19 | other 37 don't 54 | try 76 it 85 | (glide 86-106) touch 101 thumb 114 PINKY 129 | bend 158 WRIST 169 | see 205 CORD 222
// pop 231 middle 249 wrist 263 | (glide 288-306) that's 302 PALMARIS 314 longus 327 | about 357 (HARD CUT, THE LINEUP) one 368 SEVEN 378
// missing 398 | (glide 404-424) and 425 totally 437 FINE 449 | your 471 (HARD CUT, THE JUNGLE) tree-climbing 478 ANCESTORS 496 used 512 more
// 530 | [THE PAUSE 542-585; HARD CUT 556 THE GARAGE dark] NOW 585 (THE TURN) weird 594 part 602 | (glide 608-628) today 628 NOTHING 662 so
// 690 SURGEONS 696 take 710 out 719 | (glide 720-740) fix 742 parts 756 body 770 | you're 797 (HARD CUT, THE MEME) walking 804 SPARE 828
// built 854 arm 874 | follow 889 (HARD CUT) facts 925 | THE LOOP glide 950-972 -> C1hook STILL -> frame 0.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shot 1: THE HOOK + THE TEST + THE NAME (the park) ----
// C1hook: frame 0 + THE LOOP's landing: BEAN head-to-toe at BEAN_L in the double-biceps flex, BIG + CENTRED (~62-68 % of the frame height),
// fully in frame (>= 80 px from every edge incl. the raised fists + elbows), the hedge + the low sun behind (the sun never in the watermark corner)
const C1hook = (f: number) => K(f, Pa(0, 0.92, 4.1), Pa(0, 0.84, 0), 34);
// C1hand: THE TEST HAND big + centred (the hand + wrist ~48 % of the frame height, palm to the lens), the hand ALONE: his face fully OUT of
// frame (screen-right of it); his reactions read in C1name
const C1hand = (f: number, d = 0) => K(f, Pa(-0.49, 1.25, 0.86 - 0.0002 * d), Pa(-0.49, 1.235, -0.26), 34);
// C1name: BEAN whole (the trophy wrist up beside his head, the fist on his hip) behind THE LECTERN LABEL (letters >= 8 %), the caption on the
// lawn below the label
const C1name = (f: number, d = 0) => K(f, Pa(0.03, 1.0, 2.82 - 0.0008 * d), Pa(0.03, 0.77, 0), 40);
// ---- shot 2: THE LINEUP (the park, in front of the hedge) ----
// C2row: all seven beans (every face whole, every raised wrist readable), the friend a little apart (screen-right)
// (QA-A 1/16) the lineup is width-limited in a portrait frame (seven beans = a thin band): a slow TRACK along the row instead, ~4 beans wide
// (the pops ride the frame left -> right), landing on beans 3-6 (BEAN + THE FRIEND, the nearest) for the dud + the stares
const C2rowA = (f: number) => K(f, Pa(7.72, 1.32, 4.35), Pa(7.72, 1.02, -0.5), 45);
const C2rowB = (f: number, d = 0) => K(f, Pa(9.9, 1.32, 5.2 - 0.002 * d), Pa(9.9, 1.02, 0.5), 45);
// C2friend: THE FRIEND (head to toe, the "?" above him) + the picnic table + jar; bean 5 OUT of frame (never cropped)
const C2friend = (f: number, d = 0) => K(f, Pa(10.71, 1.4, 4.6 - 0.0015 * d), Pa(10.71, 1.17, 1.1), 42);
// ---- shot 3: THE JUNGLE ----
// C3jungle: the whole swing (both extremes + the mango inside the frame, the ape's face whole), the vine from above the frame
const C3jungle = (f: number, d = 0) => K(f, Ju(0.0, 0.8, 3.75 - 0.001 * d), Ju(0.0, 1.66, -1.6), 54);   // (QA2-B9) the shorter vine: both extremes whole, the floor visible under his feet   // (QA-B 15) a LOW camera looking up: his feet hang against the foliage, never on the floor
// ---- shot 4: THE GARAGE ----
// C4door: THE TURN in ONE frame: the roller door + the button + the chief + the strip-curtain side door (screen-right); the watermark corner =
// plain wall
const C4door = (f: number, d = 0) => K(f, Ga(-0.55, 1.5, 4.15 - 0.001 * d), Ga(0.75, 1.3, -2.3), 60);
// C4hammock: the hammock + THE CORD close (its tiny face big), the sign fully ABOVE the frame (no stray letters)
// (QA2-A5) the sign WHOLE in the top third (clear of the watermark: below y 0.13), the hammock mid-frame (the cord's face is drawn bigger here)
const C4hammock = (f: number, d = 0) => K(f, Ga(1.95, 1.3, 1.0 - 0.0015 * d), Ga(1.95, 1.17, -2.7), 36);
// C4shelf: "surgeons": the whole SPARE PARTS shelf + sign (>= 6 %) + both crew whole + the side door (the nurse's entrance) screen-right
// (QA2-B7) centred on the shelf, both crew land inside the frame (their faces whole 695+)
const C4shelf = (f: number, d = 0) => K(f, Ga(1.96, 1.5, 1.25 - 0.001 * d), Ga(1.96, 1.2, -2.4), 47);
// C4fix: the patient (whole) + his ankle on the tyres + the chief behind the ankle + the nurse screen-right, all heads whole
const C4fix = (f: number, d = 0) => K(f, Ga(-0.95, 1.25, 3.6 - 0.001 * d), Ga(-1.2, 0.8, 0.5), 58);
// (QA2-A3) C4ankle: the lacing + THE BOW big (the ankle in the striped sock, the crew's hands at the shoe; every head OUT of frame)
const C4ankle = (f: number, d = 0) => K(f, Ga(-1.2, 0.86, 1.78 - 0.0008 * d), Ga(-1.33, 0.6, 0.72), 36);
// ---- shot 5: THE MEME (the park) ----
// C5read: BEAN whole + the SPARE tag beside his face (screen-left, letters >= 6 %); C5peek (after the hide): eased right to reveal the crew
// rising behind the hedge (screen-right)
// (QA2-C22) a touch higher (looking down a little more): the low sun sits clear ABOVE his hair (no halo crown)
const C5read = (f: number, d = 0) => K(f, Pa(-0.24, 1.42, 2.78 - 0.0005 * d), Pa(-0.24, 0.99, 0), 44);
const C5peek = (f: number, d = 0) => K(f, Pa(0.34, 1.62, 3.3 - 0.0005 * d), Pa(0.34, 0.96, 0), 44);   // (QA2-B17) tilted down: the far lamp head stays out of the top-right corner
// ---- shot 6: FOLLOW (BEAN + the FOLLOW sign beside his head) + THE LOOP (glide back to C1hook) ----
// (QA2-C25) ~15 % tighter than C5peek: the 889 cut reads as a cut, not a jump
const C6follow = (f: number, d = 0) => K(f, Pa(0.05, 1.02, 3.45 - 0.001 * d), Pa(0.05, 0.98, 0), 36);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(86), C1hand(106), C1hand(288, 182), C1name(306), C1name(357, 51)],
  2: [C2rowA(357), C2rowB(388), C2rowB(404, 16), C2friend(424), C2friend(471, 47)],
  3: [C3jungle(471), C3jungle(556, 85)],
  4: [C4door(556), C4door(606, 50), C4hammock(628), C4hammock(672, 44), C4shelf(692), C4shelf(720, 28), C4fix(740), C4fix(746, 6), C4ankle(764), C4ankle(777, 13), C4fix(795, 55), C4fix(797, 57)],
  5: [C5read(797), C5read(854, 57), C5peek(876, 79), C5peek(889, 92)],
  6: [C6follow(889), C6follow(950, 61), C1hook(972), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {
  // (QA-B 8) the glides into + out of C1hand ARC to screen-left first: his head leaves (and later re-enters) the frame while the camera is
  // still far (small, a clean pan), never a half-face crossing the edge of the close-up
  1: [
    { k: [C1hook(86), K(96, Pa(-0.95, 1.16, 2.3), Pa(-0.64, 1.16, 0), 34), C1hand(106)], rest: [true, true] },
    { k: [C1hand(288, 182), K(295, Pa(-0.5, 1.12, 2.4), Pa(-0.2, 1.05, 0), 40), C1name(306)], rest: [true, true] },
  ],
};
/** camera shakes: [frame, amplitude] (the slap). Never on a key word's close-up, never at the loop. */
const KICKS: [number, number][] = [[BEAT.now, 0.002]];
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
// (983 == 0); steps only on the cuts. C1hand is a close-up: a touch more (the background hedge softly behind the hand).
const DOFK: [number, number][] = [[0, 0.025], [86, 0.025], [106, 0.04], [288, 0.04], [306, 0.028], [356, 0.028], [357, 0.03], [470, 0.03], [471, 0.03],
  [555, 0.03], [556, 0.035], [796, 0.035], [797, 0.03], [888, 0.03], [889, 0.025], [TOTAL, 0.025]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
