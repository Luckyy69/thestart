// "Human Ruler" (YOUR BODY IS A RULER): Bean Stories short, timed to ~/ruler-short/voice/words.json (71 words, last word "facts." ends
// 29.69 s = frame 891; voice.wav 29.82 s; THREE silent try-it pauses are already in the voice: after "elbow." (~148-193), after "wide."
// (~320-365) and after "fist." (~650-685)). TOTAL 925 frames (30.83 s) = voice + a ~1 s loop tail (BEAN drops the FOLLOW sign and springs
// back into the hook's STAR POSE with the ruler bands along his limbs = frame 0).
// STYLE RULES (channel, binding): 1 SCRIPT a strange, PERSONAL, CHECKABLE fact in line one ("Your body is a ruler."): the viewer TRIES IT
// three times (foot = forearm; arm span = height; make a fist), climbing to ONE twist: your fist is about the size of your HEART, which
// has been squeezing nonstop since before you were born.
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera ("Same length" 201, "height" 438, "heart" 719, "born" 819): glides
// (>= 18 frames, eased, never a whip) + HARD CUTS (67 "Put" THE WORKBENCH; 272 "Now stretch" THE HEIGHT-CHART FENCE; 593 "Now the weird
// part" THE TURN; 794 "since" THE PEAK; 839 "Follow") + ONE PORTAL (724-760: the push into BEAN's chest PEEK WINDOW dissolves 736-748
// into the PORTHOLE of THE HEART ROOM, same screen spot + size) + THE LOOP (924 flows into 0).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE BACK GARDEN AT GOLDEN HOUR (a low warm sun over a far round HILL, long lawn
// shadows, blue shade, a soft haze) -> **THE TURN "Now the weird part" (593, HARD CUT, a STILL camera looking INTO the sun): THE SUN
// SINKS BEHIND THE HILL (595-625: a last golden flare as it ducks under the ridge), the garden goes DUSK blue-violet, and BEAN's CHEST
// starts to GLOW warm red under his tee (ba-dum). Cause (the sun + the hill in frame) and effect (dusk, the glow) in ONE frame** ->
// THE HEART ROOM (inside his chest: warm red, cosy, lit by the heart's own glow) -> THE PEAK (the dusk garden, punchy) -> FOLLOW =
// exactly the hook's golden light (for the loop).
// 4 FACES one feeling per line; THE MEME ONLY at the peak: HARD CUT in at 794 ("since"), out on the HARD CUT 839 ("Follow"): BEAN stares
// at his fist, then at his glowing chest; a thought bubble with a TINY heart + a "3 WEEKS" tag goes ba-dum; on "born" (819) THE
// SOAP-OPERA SWOON: lip wobbling, eyelids fluttering, the back of his fist to his forehead, the other hand on his heart, he swoons
// backwards into the deckchair (lands 832), tiny drawn hearts orbiting his head. New: no earlier short used a swoon meme (eigengrau = the
// head lid, swallow = sunglasses, onion = tear fountains, blind = hands on cheeks).
// Facts (SCRIPT.md): arm span ~ height (ratio ~1.0-1.06; Reeves, Varakamin & Henry 1996; Vitruvius III.1); foot length ~ forearm (ulna)
// length (Vitruvius; Agnihotri 2007; Duyar & Pelin 2003); the adult heart ~ the size of a closed fist; the embryonic heart starts beating
// ~3 weeks after conception (~day 22; Moore & Persaud). Every character GENERIC: no real people, no likenesses (the "artists" beat is a
// generic beret ARTIST bean sketching BEAN in a circle-and-square pose on parchment: NOT Leonardo, NOT a copy of his drawing), no logos,
// no brands (a generic yellow tape measure, a plain crate, a generic deckchair, the FOLLOW sign = a generic pink pill). The heart is a
// CUTE red cartoon heart character (never anatomical). Watermark + captions on (Ruler.tsx).
// World units metres. PLACES:
//   GARDEN = HOME (0,0,0)  THE BACK GARDEN (shots 1 hook, 2 foot, 3 span + artist, 4 turn, 6 peak, 7 follow + the loop): a sunny lawn at
//                    golden hour, three spots: THE HOOK SPOT BEAN_L (x 0: a hedge + a deckchair behind, the far hill + sun off-frame left in
//                    C1hook, IN frame in C4turn), THE WORKBENCH (x +3: a garden shed, a low workbench, an upturned crate BEAN sits on),
//                    THE HEIGHT-CHART FENCE (x -3.5: a sunny plank fence with a painted height chart; the artist's easel in front).
//                    BEAN faces +z; cameras at +z. THE HILL + the sun far away along SUN_BEARING (world 235 deg: behind-left).
//   CHEST (1000,0,0) THE HEART ROOM (shot 5): inside BEAN's chest: a cosy warm-red room (rib ARCHES, a round brass PORTHOLE at the front =
//                    the portal's inn face), the HEART character squeezing on a little stage, red + blue pipes pulsing, THE BEAT COUNTER
//                    (an odometer) on the back wall.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 925;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1480000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
/** alias: the garden IS the home place */
export const GARDEN: V3 = HOME;
export const CHEST: V3 = [1000, 0, 0];

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the golden garden, BEAN_L; C1hook STILL) ----
  your: 0,        // frame 0 = the SCROLL-STOPPER: BEAN BIG (~55-65 % of the frame height), CENTRED, fully in frame, mid-gag in a goofy
                  //   STAR POSE (his RIGHT arm (screen-left) raised up + out on a diagonal, his LEFT fist on his hip holding the yellow tape
                  //   case, his RIGHT leg kicked out sideways, standing on one foot, a huge proud grin): bright yellow RULER BANDS (tape
                  //   strips with ink tick marks + numbers) run along his raised arm (shoulder -> fingertip) and his kicked leg (hip ->
                  //   toe) like a human tape measure. Golden low sun, long shadow, a calm hedge + sky behind his head
  ruler: 23,      // "Your BODY (7) is a RULER (23).": a GLINT runs along both bands (23-33), the numbers tick bright; a proud wobble on one leg
  try: 42,        // "TRY IT (52).": the bands ZIP back into the tape case on his hip (42-50, a reel-in), his leg drops, and he POINTS AT THE
  it: 52,         //   VIEWER (46-50 thrust, overshoot 49, held to the cut: ONE 2D arm, the same arm design as every shot, finger at the lens)
  // ---- shot 2 THE WORKBENCH (HARD CUT 67; C2wide -> glide to C2foot 88-112, STILL to 272) ----
  put: 67,        // "PUT your FOOT (76) against your FOREARM (93)...": BEAN sits on the upturned crate beside the low workbench, one shoe
  foot: 76,       //   already kicked off on the grass (his RIGHT foot in a white SOCK with a HOLE: the big toe pokes out); he swings that
  forearm: 93,    //   leg UP onto the bench (67-84, lands 84 with a thump: the foot in PROFILE on the bench top, heel near him, toes
                  //   pointing screen-left), toes WIGGLE (84-92); he lays his RIGHT FOREARM along the foot (93-110): ELBOW ON THE HEEL,
                  //   WRIST ON THE TOES (story FOOT_HEEL_L / FOOT_TOE_L = ELBOW2_L / WRIST2_L)
  wrist: 117,     // "WRIST (117) to ELBOW (130).": a little glint ping at the wrist/toe end (117-125), then at the elbow/heel end (130-138)
  elbow: 130,
  pause1: 148,    // THE PAUSE (148-193): the viewer tries it. CALM: the camera holds; the slate "FOOT / = FOREARM?" (ov) is up 140-197;
                  //   the yellow TAPE MEASURE snaps out of its case on the bench along the foot + forearm stack (150-160, overshoot 158),
                  //   two END MARKERS flag both ends (165-175: the same reading: heel = elbow, toes = wrist); BEAN's eyes dart foot ->
                  //   arm -> foot (162-190), the big toe wiggles once (178-184)
  same: 201,      // "SAME LENGTH (210).": a big red rubber-stamp tag "MATCH" with a drawn check mark STAMPS on beside the foot + arm (197-201,
  length: 210,    //   impact 201: a dust puff, a tiny camera kick), on a STILL camera
  right: 233,     // "RIGHT?": a smug eyebrow waggle at the lens + a toe wiggle (233-252)
  // ---- shot 3 THE HEIGHT-CHART FENCE (HARD CUT 272; C3span STILL 272-496 -> glide to the C3art two-shot 496-522, STILL -> push 548-568 to C3parch, STILL to 593) ----
  now: 272,       // "NOW STRETCH (279) your ARMS (295) OUT WIDE (308).": BEAN stands against the fence's painted HEIGHT CHART, arms at his
  stretch: 279,   //   sides; he stretches them out wide (279-300, overshoot 296: a T-POSE, fingertips at spanTips L / R), held
  wide: 308,
  pause2: 320,    // THE PAUSE (320-365): the viewer stretches. The slate "ARMS / OUT WIDE!" (ov) 312-372; BEAN STRAINS (cheeks puffed, face
                  //   pinking, fingers splayed as far as they go: a slow strain, NO jitter), held STILL
  fingertip: 375, // "FINGERTIP to FINGERTIP (392)...": the yellow TAPE ZIPS from his screen-left fingertip to his screen-right fingertip (375-410)
  thats: 426,     // "that's your HEIGHT (438).": the tape DROPS to the ground (418-426) = the bottom edge, two copies SWING UP 90 deg from the
  height: 438,    //   bottom corners (426-438) = the sides, the top edge closes (434-440): A PERFECT SQUARE OF TAPE AROUND HIM (438, STILL)
  almost: 460,    // "ALMOST EXACTLY (471).": a magnifier callout "1 cm" pops over the tiny gap between his hair and the square's top (458-464);
  exactly: 471,   //   he rises on TIPTOE (468-476): his hair touches the top edge: a "ding" sparkle (476); smug, held
  artists: 506,   // "ARTISTS have USED (523) this for FIVE HUNDRED YEARS (556).": the glide to C3art (496-522); a GENERIC old ARTIST bean
  used: 523,      //   (a beret, a paint-smeared smock, round spectacles, a small moustache: NOT Leonardo) bustles in from screen-left with a
  years: 556,     //   portable easel (500-524), sets up (524-530) and sketches fast (530-585): on his PARCHMENT a drawing of BEAN in a
                  //   CIRCLE-AND-SQUARE pose appears line by line (props easelAt.sketch: only grows); a ribbon "500 YEARS" unfurls on the
                  //   easel (552-560); BEAN holds the pose, arms trembling with the effort (slow wobble, 530-593); the artist steps back
                  //   and gives a thumbs-up with his pencil (578-590)
  // ---- shot 4 THE TURN (HARD CUT 593; C4turn STILL 593-692 -> glide to C4fist 692-712, STILL to 724 -> THE PORTAL push 724-760) ----
  now2: 593,      // "NOW the WEIRD (601) PART (609).": BEAN at BEAN_L, the low sun just above the far HILL behind his screen-left shoulder:
  weird: 601,     //   THE SUN SINKS BEHIND THE HILL (595-625; a last golden flare as it ducks 615-622; look ramp gold -> dusk 595-625); he
  part: 609,      //   glances back at it (596-606) and back to the lens, eyebrows up (608-616); HIS CHEST STARTS TO GLOW warm red under the
                  //   tee (610-630), pulsing ba-dum (heartAt from 612)
  make: 629,      // "MAKE a FIST (638).": he raises his RIGHT hand beside his chest (629-640: open hand, anticipation) and squeezes it into
  fist: 638,      //   a FIST (636-642, knuckles to the lens, a little squeeze-shake), held beside his chest
  pause3: 650,    // THE PAUSE (650-685): the viewer makes a fist. The slate "MAKE / A FIST!" (ov) 642-692; STILL; the glow ba-dums; his
                  //   eyes go fist -> chest -> fist (656-680)
  thats2: 689,    // "That's about the SIZE (705) of your HEART (719).": THE PEEK WINDOW opens on his chest (689-700: a round brass porthole with
  size: 705,      //   rivets irises open in his tee, warm red light inside): his cartoon HEART (cute, red, a little face) beats inside it;
  heart: 719,     //   he holds his fist right beside the window: dotted comparison rings snap round the fist + the heart with a "=" between
                  //   (706-714) = THE SAME SIZE; "heart" 719 on the STILL camera (C4fist)
  portal: 724,    // THE PORTAL (724-760): the camera pushes into the porthole (window held open + still 712-760), the heart fills it, a
                  //   dissolve (736-748) to THE HEART ROOM's porthole (same screen spot + size), through it
  // ---- shot 5 THE HEART ROOM (the portal; RIDE5 760-774 -> C5heart, STILL) ----
  and: 736,       // "And it's been SQUEEZING (753) NONSTOP (767)...": the HEART character on its little stage SQUEEZES like a pump (ba-dum on
  squeezing: 753, //   heartAt), red + blue pipes pulse; on "nonstop" THE BEAT COUNTER (an odometer, "BEATS") on the back wall SPINS, its
  nonstop: 767,   //   wheels rolling up into the BILLIONS (765-790); the heart, a sweat drop flying, grins and gives a thumbs-up WITHOUT
                  //   MISSING A BEAT (775-787)
  // ---- shot 6 THE PEAK (HARD CUT 794 in, 839 out; the dusk garden; C6meme STILL) ----
  since: 794,     // "SINCE BEFORE (801) you were BORN (819).": THE MEME (rule 4): BEAN close-up at dusk, the peek window glowing on his chest
  before: 801,    //   (the heart ba-dumming): he stares at his raised FIST (794-803), then down at his CHEST (803-812); a THOUGHT BUBBLE puffs up
  born: 819,      //   beside his head (804-812): a TINY heart in a soft pink bubble with a "3 WEEKS" tag, going ba-dum (light, tasteful);
                  //   on "born" THE SOAP-OPERA SWOON (816-838): lip wobble, eyelids flutter (frame pairs), the back of his fist to his
                  //   forehead, the other hand on his heart, he swoons backwards into the DECKCHAIR (822-834, lands 832: a bounce), tiny
                  //   drawn hearts orbit his head; held to the cut
  // ---- shot 7 FOLLOW + THE LOOP (HARD CUT 839; the hook's golden light) ----
  follow: 839,    // "FOLLOW for more weird body FACTS (878).": BEAN at BEAN_L pops the FOLLOW sign up in his LEFT hand (839-851: dip, up,
  facts: 878,     //   overshoot, settle) BESIDE him (screen-right, never across his face), a ONE-EYE wink (880-890); THE LOOP (893-925): the
  loop: 893,      //   sign goes STRAIGHT DOWN out of the frame bottom (893-903, his hand on its pole), he whips the tape case to his hip (903-
  end: 925,       //   907), springs into the STAR POSE (907-915, overshoot 913), the ruler bands unspool along his limbs (911-921) = frame 0
} as const;

export const FLASHES: number[] = [BEAT.born]; // THE PEAK punch on "born" (one decaying flash, no strobe)

export type Look = "gold" | "dusk" | "heart" | "meme";
export type Place = "home" | "chest";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 67, look: "gold", place: "home", light: "golden" },      // THE HOOK: "Your body is a ruler. Try it." (0-59)
  { id: 2, a: 67, b: 272, look: "gold", place: "home", light: "golden" },    // THE WORKBENCH (HARD CUT): "Put your foot ... elbow. [PAUSE] Same length. Right?" (67-246)
  { id: 3, a: 272, b: 593, look: "gold", place: "home", light: "golden" },   // THE FENCE (HARD CUT): "Now stretch ... wide. [PAUSE] Fingertip ... height. Almost exactly. Artists ... years." (272-570)
  { id: 4, a: 593, b: 742, look: "gold", place: "home", light: "golden" },   // THE TURN (HARD CUT; gold -> dusk 595-625): "Now the weird part. Make a fist. [PAUSE] That's about the size of your heart." (593-730) + THE PORTAL out
  { id: 5, a: 742, b: 794, look: "heart", place: "chest", light: "golden" }, // THE HEART ROOM (the portal, dissolve 736-748): "And it's been squeezing nonstop..." (736-787)
  { id: 6, a: 794, b: 839, look: "meme", place: "home", light: "golden" },   // THE PEAK (HARD CUT in + out): "since before you were born." (794-830)
  { id: 7, a: 839, b: 925, look: "gold", place: "home", light: "golden" },   // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (839-891)
];
/** dissolve lengths (frames) INTO shot id: 5 = THE PORTAL (736-748, BEAN's chest peek window -> the heart room's porthole, same screen spot
 *  + size). The rest are hard cuts (2, 3, 4, 6, 7). */
export const XFADE: Record<number, number> = { 5: 12 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["gold", "dusk", 595, 625, "home"],   // THE TURN "Now the weird part": the sun sinks behind the hill (in frame), the garden goes dusk
];
/** shots that share another shot's (frozen) sun: EVERY garden shot shares shot 1's (one world bearing for the hook, the workbench, the
 *  fence, the turn, the peak and the loop: THE LOOP 924 -> 0 needs 7 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1, 6: 1, 7: 1 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
/** which 3D layers Ruler.tsx draws at global frame f: one layer, or two during a dissolve (THE PORTAL 736-748) */
export const layersAt = (f: number): { id: number; alpha: number; fr?: number; hidden?: boolean }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + FOLLOW (7) share the hook spot + light; THE LOOP: endAt at 925 == hookAt at 0. Periods must divide 925 = 5^2 * 37:
 *  5, 25, 37, 185 (use loopF(f)). */
export const inHook = (id: number) => id === 1 || id === 7;
export const inRoom = (id: number) => SHOTS[id - 1].place === "home";
/** alias: every garden shot */
export const inGarden = inRoom;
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
/** CUMULATIVE ramp (QA lesson: cumulative effects only ever GROW, never flicker back): a monotonic smooth climb f0 -> f1 */
const grow = (f: number, f0: number, f1: number) => smooth((f - f0) / (f1 - f0));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL (every periodic gag of the hook spot keys on this: 924 flows into 0) */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** the idle shimmer / balance-sway cycle of the hook (frame 0 + THE LOOP), period GLINT_P (divides 925) */
export const GLINT_P = 37;
export const glintPh = (f: number) => (loopF(f) % GLINT_P) / GLINT_P;
/** THE HEARTBEAT (shots 4-6): period HEART_P frames (75 bpm), "ba-dum" = a LUB at phase 0 and a DUB HEART_DUB frames later. beat = the
 *  squeeze envelope 0..1 (cast squeezes the heart + pulses the chest glow on it; body pulses the pipes; audio's thumps sit on the lub / dub
 *  frames: every f >= HEART_0 with (f - HEART_0) % HEART_P == 0 (lub) or == HEART_DUB (dub)). */
export const HEART_P = 24, HEART_0 = 612, HEART_DUB = 7;
/** the off-grid span: [708, 756) carries the single ba-dum on "heart" (719) */
export const HEART_BRK: [number, number] = [708, 756];
export const heartAt = (f: number): { beat: number; lub: number; dub: number } => {
  if (f < HEART_0) return { beat: 0, lub: 0, dub: 0 };
  // (cam pass, matching the mix) the grid beats 708 + 732 are DROPPED: ONE ba-dum lands on "heart" (lub 719, dub 726) instead; the
  // grid resumes at 756. Nothing pulses at 708 or 732.
  if (f >= HEART_BRK[0] && f < HEART_BRK[1]) {
    if (f < BEAT.heart) return { beat: 0, lub: 0, dub: 0 };
    const k = f - BEAT.heart, lub = Math.exp(-k / 2.2), dub = k >= HEART_DUB ? 0.7 * Math.exp(-(k - HEART_DUB) / 2.2) : 0;
    return { beat: Math.min(1, lub + dub), lub, dub };
  }
  const k = (f - HEART_0) % HEART_P, lub = Math.exp(-k / 2.2), dub = k >= HEART_DUB ? 0.7 * Math.exp(-(k - HEART_DUB) / 2.2) : 0;
  return { beat: Math.min(1, lub + dub), lub, dub };
};
/** the TINY heart in the "3 WEEKS" bubble (shot 6): a faster flutter, period 16 from 806 */
export const tinyBeat = (f: number) => (f < 806 ? 0 : Math.exp(-((f - 806) % 16) / 2));

// ---------------- the screen-space overlay (Ruler.tsx composes it; owner: interior, ov_*.tsx) ----------------
/** THE PROMPTS (ov_prompt.tsx), in FINAL-OUTPUT pixels (viewBox 0 0 1440 2560): eigengrau's hand-lettered chalk-slate sticker (cream chalk
 *  on a dark slate in a wooden frame, inked, tilted), one per try-it PAUSE, two lines each (spelled exactly; cap height >= 150 px = 6 % of
 *  the frame height), a small DRAWN icon (a foot + an arm / two arrows out / a fist). Each POPS in (f0..f0+6), STILL through its pause, a
 *  quick shrink out (f1-6..f1) before the next spoken key word. PROMPT.box = [x0, y0, x1, y1]: the UPPER BAND (below the watermark corner
 *  x < 560, y 190-300), never over BEAN's face or hands (the cam pass frames his head BELOW the box: y > 830 in output pixels). */
export const PROMPTS: { f0: number; f1: number; lines: [string, string]; icon: "foot" | "span" | "fist"; tilt: number }[] = [
  { f0: 140, f1: 197, lines: ["FOOT", "= FOREARM?"], icon: "foot", tilt: -4 },
  { f0: 312, f1: 372, lines: ["ARMS", "OUT WIDE!"], icon: "span", tilt: 3 },
  { f0: 642, f1: 692, lines: ["MAKE", "A FIST!"], icon: "fist", tilt: -3 },
];
export const PROMPT = { box: [250, 385, 1310, 815] as [number, number, number, number], w: 1440, h: 2560 };
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE HOOK (shot 1) = the loop's landing (frame 0). star (0..1 THE STAR POSE: right arm raised up + out, left fist on the hip with the
 *  tape case, right leg kicked out, on one foot: 1 at frame 0; eases out 44-50), bands (0..1 the RULER BANDS along the raised arm + the
 *  kicked leg: 1 at frame 0; they ZIP back into the case 42-50 = their visible length shrinks toward the case), shine (0..1 a glint
 *  travelling along both bands 23-33; -1 = none), grin (1), point (0..1.08 THE POINT at the viewer 46-49 overshoot, 1 at 51, held to the
 *  cut), wobble (a slow one-leg balance sway, a pure function of loopF: period GLINT_P). THE LOOP: endAt at 925 == hookAt at 0. */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { star: 0, bands: 0, shine: -1, grin: 0, point: 0, wobble: 0 };
  if (id !== 1) return Z;
  const star = 1 - ramp(t, T(44), T(6));
  return {
    star, bands: 1 - ramp(t, T(42), T(8)), shine: f >= 23 && f < 33 ? (f - 23) / 10 : -1, grin: 1,
    point: keys(f, [[46, 0], [49, 1.08], [51, 1]])[0], wobble: star * 0.03 * Math.sin((loopF(f) / GLINT_P) * Math.PI * 2),
  };
};
/** THE WORKBENCH (shot 2, local to HOME): lift (0..1 his socked right foot swings up onto the bench 67-84; lands 84), land (envelope 84),
 *  wiggle (-1..1 toe wiggle: 84-92, 178-184, 233-252; smooth sine), arm (0..1 his right forearm lays along the foot 93-110: elbow ON the
 *  heel, wrist ON the toes), wristPing (envelope 117), elbowPing (envelope 130), tape (0..1.04 the TAPE snaps out of its case along the stack
 *  150-160, overshoot 158), read (0..1 the two END MARKERS flag both ends 165-175, held), dart (-1 looks at the foot .. 1 at the arm: the
 *  eye dart 162-190), stamp (0..1.1 the MATCH tag stamps on 197-202, overshoot 200: 1 = stuck on, held to the cut), stampHit (envelope
 *  201), smug (0..1 eyebrow waggle 233-253). */
export const footAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { lift: 0, land: 0, wiggle: 0, arm: 0, wristPing: 0, elbowPing: 0, tape: 0, read: 0, dart: 0, stamp: 0, stampHit: 0, smug: 0 };
  if (id !== 2) return Z;
  const wig = (a: number, b: number, n: number) => (f >= a && f < b ? Math.sin(((f - a) / (b - a)) * Math.PI * 2 * n) * Math.sin(((f - a) / (b - a)) * Math.PI) : 0);
  return {
    ...Z, lift: glide((f - 67) / 17), land: wob(f, 84, 1, 4), wiggle: wig(84, 92, 2) + wig(178, 184, 1) + wig(233, 252, 3), arm: glide((f - 93) / 17),
    wristPing: wob(f, 117, 1, 5), elbowPing: wob(f, 130, 1, 5), tape: keys(f, [[150, 0], [158, 1.04], [160, 1]])[0], read: ramp(t, T(165), T(10)),
    dart: f >= 162 && f < 190 ? Math.sin(((f - 162) / 28) * Math.PI * 2) : 0, stamp: keys(f, [[197, 0], [200, 1.1], [202, 1]])[0], stampHit: wob(f, 201, 1, 4),
    smug: pulse(t, T(233), T(5), T(10), T(5)),
  };
};
/** THE HEIGHT-CHART FENCE (shot 3, local to HOME, BEAN at BEAN3_L): arms (0..1.06 the stretch into a T-POSE 279-300, overshoot 296),
 *  strain (0..1 the pause strain 322-334, held, eases off 366-372), zip (0..1 the TAPE zips fingertip -> fingertip 375-410), drop (0..1 it
 *  drops to the ground 418-426), sides (0..1 the two sides swing up 90 deg from the bottom corners 426-438), top (0..1 the top edge closes
 *  434-440), square (1 once complete: from 440 to the end of the shot), gap (0..1 the "1 cm" magnifier callout 458-464, out 478-484),
 *  tiptoe (0..1 he rises on tiptoe 468-476, held to 500, down 500-506), ding (envelope 476), artist (0..1 the artist walks in from
 *  screen-left 500-524), setup (0..1 he plants the easel 524-530), sketch (0..1 the parchment drawing appears 530-585: CUMULATIVE), ribbon
 *  (0..1 the "500 YEARS" ribbon 552-560), wobble (0..1 BEAN's tired-arms tremble amplitude 530-545: a slow sway, never a per-frame
 *  jitter), thumbs (0..1 the artist's pencil thumbs-up 578-583, held). */
export const spanAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { arms: 0, strain: 0, zip: 0, drop: 0, sides: 0, top: 0, square: 0, gap: 0, tiptoe: 0, ding: 0, artist: 0, setup: 0, sketch: 0, ribbon: 0, wobble: 0, thumbs: 0 };
  if (id !== 3) return Z;
  return {
    ...Z, arms: keys(f, [[279, 0], [296, 1.06], [300, 1]])[0], strain: ramp(t, T(322), T(12)) * (1 - ramp(t, T(366), T(6))), zip: glide((f - 375) / 35),
    drop: glide((f - 418) / 8), sides: glide((f - 426) / 12), top: glide((f - 434) / 6), square: f >= 440 ? 1 : 0,
    gap: ramp(t, T(458), T(6)) * (1 - ramp(t, T(478), T(6))), tiptoe: ramp(t, T(468), T(8)) * (1 - ramp(t, T(500), T(6))), ding: wob(f, 476, 1, 5),
    artist: glide((f - 500) / 24), setup: ramp(t, T(524), T(6)), sketch: grow(f, 530, 585), ribbon: ramp(t, T(552), T(8)), wobble: ramp(t, T(530), T(15)),
    thumbs: ramp(t, T(578), T(5)),
  };
};
/** THE TURN (shot 4, local to HOME, BEAN at BEAN_L; id 6 = THE PEAK keeps the end state): sunset (0..1 the sun sinks behind the hill = the
 *  look ramp 595-625), flare (the last golden flare envelope as it ducks, 615-623), lookBack (0..1 he glances back at the sun 596-606, back
 *  to the lens 608-616), glow (0..1 his chest glows warm red under the tee 610-630; it pulses on heartAt), fistUp (0..1 his right hand
 *  rises beside his chest 629-640), fist (0..1 it curls into a FIST 636-642), dart (-1 fist .. 1 chest: the eye dart 656-680), window (0..1
 *  the PEEK WINDOW irises open on his chest 689-700: 1 = open + held STILL for the portal from 712), compare (0..1 the dotted comparison
 *  rings + "=" 706-714, held to 724, out 724-730). */
export const turnAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sunset: 0, flare: 0, lookBack: 0, glow: 0, fistUp: 0, fist: 0, dart: 0, window: 0, compare: 0 };
  if (id === 6) return { ...Z, sunset: 1, glow: 1, fistUp: 1, fist: 1, window: 1 };
  if (id !== 4) return Z;
  return {
    ...Z, sunset: ramp(t, T(595), T(30)), flare: pulse(t, T(615), T(3), T(1), T(4)), lookBack: pulse(t, T(596), T(10), T(2), T(8)), glow: ramp(t, T(610), T(20)),
    fistUp: ramp(t, T(629), T(11)), fist: ramp(t, T(636), T(6)), dart: f >= 656 && f < 680 ? Math.sin(((f - 656) / 24) * Math.PI * 2) : 0,
    window: ramp(t, T(689), T(11)), compare: ramp(t, T(706), T(8)) * (1 - ramp(t, T(724), T(6))),
  };
};
/** THE HEART ROOM (shot 5, local to CHEST; also read in 4 for the heart drawn inside the peek window): beat (= heartAt(f).beat: the heart's
 *  squeeze), spin (0..1 THE BEAT COUNTER's spin speed 765-790: the wheels roll fast, then settle into a steady tick), count (the counter's
 *  value: an integer in the BILLIONS ticking up: only grows), sweat (0..1 a sweat drop flies 775-783), thumbs (0..1 the heart's thumbs-up
 *  775-781, held). */
export const roomAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5 && id !== 4) return { beat: 0, spin: 0, count: 0, sweat: 0, thumbs: 0 };
  return {
    beat: heartAt(f).beat, spin: pulse(t, T(765), T(6), T(14), T(5)), count: Math.floor(1043268000 + Math.max(0, f - 742) * 37 + 900000 * grow(f, 765, 790)),
    sweat: ramp(t, T(775), T(8)), thumbs: ramp(t, T(775), T(6)),
  };
};
/** THE PEAK, shot 6 (BEAN close-up at dusk): meme (1 for the whole shot: a STEP at 794; ends on the hard cut 839, never fades), stare (0
 *  at his fist .. 1 at his chest: 803-812), bubble (0..1.1 the "3 WEEKS" thought bubble 804-812, overshoot 810, held), tiny (= tinyBeat:
 *  the tiny heart's flutter), wobble (0..1 lip wobble 814-822, held), flutter (-1/+1 frame-PAIR eyelid flutter 816-838, 0 otherwise), swoon
 *  (0..1 the swoon backwards into the deckchair 822-834), land (envelope 832), hearts (0..1 tiny drawn hearts orbit his head 824-830, held;
 *  hph their orbit phase). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 6) return { meme: 0, stare: 0, bubble: 0, tiny: 0, wobble: 0, flutter: 0, swoon: 0, land: 0, hearts: 0, hph: 0 };
  return {
    meme: 1, stare: ramp(t, T(803), T(9)), bubble: keys(f, [[804, 0], [810, 1.1], [812, 1]])[0], tiny: tinyBeat(f), wobble: ramp(t, T(814), T(8)),
    // (QA-B fix A3) the swoon FALLS (ease-in, like gravity) 823 -> 832 and LANDS on 832 (the audio's FWUMP), then the bounce (land)
    flutter: f >= 816 && f < 839 ? pair(f) : 0, swoon: f < 823 ? 0 : f < 832 ? Math.pow((f - 823) / 9, 1.8) : 1, land: wob(f, 832, 1, 4), hearts: ramp(t, T(824), T(6)), hph: (f - 824) / 30,
  };
};
/** FOLLOW + THE LOOP, shot 7 (local to HOME, the hook's spot + light): sign (0..1 THE FOLLOW sign in his LEFT hand: a dip 839-841, up
 *  841-847 (overshoot 1.06), settle 851, held), wink (0..1 ONE eye + grin 880-886, held to 890, open 890-894), down (0..1 the sign goes
 *  STRAIGHT DOWN out of the frame bottom, his hand on its pole 893-903: no toss, no swing), caseUp (0..1 the tape case to his hip 903-907),
 *  star (0..1 he springs into THE STAR POSE: a dip 903-907 = anticipation (-0.1), up 907-913 (overshoot 1.06), 1 at 915), bands (0..1 the
 *  ruler bands unspool along his limbs 911-921), grin 1. THE LOOP rule: at frame 925 every value equals hookAt at 0 (star = bands = grin =
 *  1, point 0, the camera C1hook). */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, wink: 0, down: 0, caseUp: 0, star: 0, bands: 0, grin: 1 };
  if (id !== 7) return Z;
  return {
    ...Z, sign: keys(f, [[839, 0], [841, -0.08], [847, 1.06], [851, 1]])[0], wink: ramp(t, T(880), T(6)) * (1 - ramp(t, T(890), T(4))), down: ramp(t, T(893), T(10)),
    caseUp: ramp(t, T(903), T(4)), star: keys(f, [[903, 0], [907, -0.1], [913, 1.06], [915, 1]])[0], bands: glide((f - 911) / 10),
  };
};

// ---------------- BEAN's BODY CONTRACT (the short is ALL about limbs: ONE design, fixed lengths, in EVERY shot) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY; props' tapes + the square are built on them). THE GAGS ARE TRUE ON HIS BODY:
 *  FOREARM_M (elbow -> wrist) == FOOT_M (heel -> toe tip); SPAN_M (fingertip -> fingertip, T-pose) == BEAN_H + 0.01 (soles flat -> hair
 *  top: the "almost exactly" 1 cm gap; TIPTOE_DY closes it); FIST_D (his fist, knuckles to the lens) == HEART_D (the heart's width). ONE
 *  ARM DESIGN everywhere (cast: one renderer, one sleeve, one skin tone, one ink weight, one hand set: never two arm systems, no mid-shot
 *  swaps, the forearm ALWAYS drawn from the sleeve to the hand). */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22; // (cam pass) head centre as drawn by cast (1.28)
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in the T-pose (= 1.57) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
/** the height of the arms in the T-pose (shoulder height) */
export const ARM_Y = SHOULDER_Y + 0.01;

// ---------------- contract points (local to their place) ----------------
/** THE BACK GARDEN (local to HOME). The lawn at GROUND_Y. THE HOOK SPOT: BEAN's soles BEAN_L (shots 1, 4, 6, 7), a low HEDGE behind at
 *  HEDGE_Z, the DECKCHAIR behind him (DECK_L its floor centre; DECK_SEAT_L the seat he swoons into). THE WORKBENCH (shot 2): the upturned
 *  CRATE (CRATE_L its floor centre, CRATE_H its top), BEAN seated on it (BEAN2_L his soles), the low WORKBENCH screen-left of him (BENCH_L
 *  its top centre, BENCH_H), the foot + forearm stack ON the bench: FOOT_HEEL_L / FOOT_TOE_L (the foot in profile, toes screen-left) under
 *  ELBOW2_L / WRIST2_L (his forearm laid on top: SAME x at both ends), the TAPE CASE on the bench (TAPE_CASE2_L), his kicked-off SHOE on the
 *  grass (SHOE_L), the MATCH tag's spot (MATCH_L: beside the stack, screen-left of his head, never over it), the SHED behind (SHED_L).
 *  THE FENCE (shot 3): BEAN at BEAN3_L, the plank fence + painted HEIGHT CHART behind him (FENCE_Z; CHART_L its foot centre), his T-pose
 *  fingertips (spanTips), the tape SQUARE (squareAt: SQ_L its bottom-centre, side SPAN_M, in the plane SQ_Z just in front of his card), the
 *  ARTIST's walk ARTIST_IN_L -> ARTIST_L, the EASEL (EASEL_L; PARCH_L the parchment centre, PARCH_W x PARCH_H, facing the C3art camera).
 *  THE TURN (shot 4): the far HILL along SUN_BEARING (HILL_L its summit, HILL_H), BEAN's PEEK WINDOW centre CHEST_WIN_L (CHEST_WIN_D
 *  across, on his tee; its ring is THE PORTAL's out face), his raised FIST beside it (FIST_L). CAMERA SPACE z > 0.6 in front of every BEAN
 *  spot EMPTY. The WATERMARK corner (top-left of every framing) = calm sky / hedge: no fence top, no chart numbers, no shed roof, no sign. */
export const GROUND_Y = 0;
export const BEAN_L: V3 = [0, GROUND_Y, 0];
export const HEDGE_Z = -2.6;
export const DECK_L: V3 = [0.15, GROUND_Y, -0.7];
export const DECK_SEAT_L: V3 = [0.12, 0.36, -0.55];
export const CRATE_L: V3 = [3.05, GROUND_Y, -0.05];
export const CRATE_H = 0.42;
export const BEAN2_L: V3 = [3.05, GROUND_Y, 0.2];
export const BENCH_H = 0.5;
export const BENCH_L: V3 = [2.45, BENCH_H, 0.0];
export const FOOT_HEEL_L: V3 = [2.66, BENCH_H + 0.04, 0.08];
export const FOOT_TOE_L: V3 = [FOOT_HEEL_L[0] - FOOT_M, BENCH_H + 0.04, 0.08];
// (QA fix A3) the forearm RESTS ON TOP of the sock (its underside on the sock's top line), parallel to the sole: both read, elbow over
// the heel, wrist over the toes, the tape along the sole below
// (QA fix C-gag) the forearm lies PARALLEL to the sock with a clear gap above it (never on top of it): both read whole, side by side
export const ELBOW2_L: V3 = [FOOT_HEEL_L[0], BENCH_H + 0.245, 0.09];
export const WRIST2_L: V3 = [FOOT_HEEL_L[0] - FOREARM_M, BENCH_H + 0.245, 0.09];
export const TAPE_CASE2_L: V3 = [2.78, BENCH_H + 0.04, 0.2];
// (QA fix C14) moved left + forward: fully in frame in C2wide (it was cropped by the right edge)
export const SHOE_L: V3 = [3.02, GROUND_Y, 0.42];
/** (cam pass) lowered + left: the tag's centre sits just above the toe end of the stack, screen-left of his head (its stake on the bench
 *  top, left of his fingertips): next to the stack, fully inside C2foot */
// (QA fix A4) up beside his head, screen-left, where the slate was (gone at 197): big at phone size, off the stack + his face
// (QA fix C-gag) a smaller tag just ABOVE the pair (toe / wrist half), fully inside the C2ins insert + C2foot, clear of the watermark
export const MATCH_L: V3 = [2.555, 0.9, 0.12];
export const SHED_L: V3 = [3.4, GROUND_Y, -2.4];
export const BEAN3_L: V3 = [-3.5, GROUND_Y, 0];
export const FENCE_Z = -0.32;
export const CHART_L: V3 = [-3.5, GROUND_Y, FENCE_Z + 0.03];
export const SQ_Z = 0.08;
export const SQ_L: V3 = [BEAN3_L[0], GROUND_Y, SQ_Z];
/** (cam pass) the artist's corner moved 0.55 m screen-left (ART_DX): C3parch frames the artist + parchment + ribbon with BEAN's outstretched
 *  hand fully OUT of frame (no cut limb), and the C3art two-shot keeps a clear gap between the easel and BEAN's left fingertip */
const ART_DX = -0.55;
export const ARTIST_IN_L: V3 = [-6.3 + ART_DX, GROUND_Y, 1.15];
export const ARTIST_L: V3 = [-5.15 + ART_DX, GROUND_Y, 1.1];
// (QA-B C19) +0.12 m: the easel's front leg clears the artist's shoe (and the sheet sits further from his head in the two-shot)
export const EASEL_L: V3 = [-4.6 + ART_DX, GROUND_Y, 1.25];
export const PARCH_L: V3 = [-4.6 + ART_DX, 1.22, 1.27];
export const PARCH_W = 0.62, PARCH_H = 0.78;
/** the world bearing (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + the gold / dusk elevations (looks.ts pins every garden
 *  sun to it: the sun disc sinks below the hill's ridge as the look ramps gold -> dusk) */
export const SUN_BEARING = 235, SUN_EL_GOLD = 9, SUN_EL_DUSK = -2;
export const HILL_DIST = 90, HILL_H = 6.5;
export const HILL_L: V3 = [Math.cos((SUN_BEARING * Math.PI) / 180) * HILL_DIST, HILL_H, Math.sin((SUN_BEARING * Math.PI) / 180) * HILL_DIST];
export const CHEST_WIN_L: V3 = [0.0, 0.84, 0.07];
export const CHEST_WIN_D = 0.2;
export const FIST_L: V3 = [-0.21, 0.88, 0.12];
/** THE HEART ROOM (local to CHEST; shot 5). THE PORTHOLE (PORT_L its centre, facing +z, PORT_D across: a thick brass ring with rivets +
 *  thick glass glint = the portal's inn face; it must match BEAN's drawn peek-window ring at the dissolve), the room behind it: the floor
 *  at GROUND_Y, rib ARCHES, the back wall at ROOM_Z; the HEART character on its little stage (HEART_L its soles, HEART_H tall), the BEAT
 *  COUNTER on the back wall screen-right (ODO_L its centre, ODO_W wide; NEVER in the top-left watermark corner), the red + blue PIPES
 *  (PIPE_L / PIPE_R their mouths at the heart's shoulders). CAMERA SPACE z > 3.2 (the portal corridor) EMPTY. */
export const PORT_L: V3 = [0, 1.25, 4.2];
export const PORT_D = 1.5;
export const ROOM_Z = -1.6;
export const HEART_L: V3 = [0, GROUND_Y + 0.25, 0];
export const HEART_H = 1.1;
/** (cam pass) THE BEAT COUNTER is centred ABOVE the heart (between the two pipes, which now rise up-left (blue) and up-right (red)):
 *  the whole counter + the heart fit C5heart, nothing touches it */
export const ODO_L: V3 = [0, 1.98, ROOM_Z + 0.05];
export const ODO_W = 1.74; // (QA-B B15) = body ODO_WIDTH * ODO_K
export const PIPE_L: V3 = [-0.55, 1.05, -0.1];
export const PIPE_R: V3 = [0.55, 1.05, -0.1];
const Hm = (x: number, y: number, z: number): V3 => at(HOME, x, y, z);

/** BEAN's SOLES (world) per shot: BEAN_L (1, 4, 6, 7), BEAN2_L seated at the workbench (2), BEAN3_L at the fence (3: + TIPTOE_DY on tiptoe) */
export const beanSoles = (id: number, t: number): V3 => {
  if (id === 2) return Hm(...BEAN2_L);
  if (id === 3) return at(Hm(...BEAN3_L), 0, TIPTOE_DY * spanAt(id, t).tiptoe, 0);
  return Hm(...BEAN_L);
};
/** BEAN's T-POSE FINGERTIPS (world, shot 3): L = screen-left (his RIGHT hand), R = screen-right. Exactly SPAN_M apart at ARM_Y (+ the
 *  tiptoe lift) once arms >= 1; cast draws his fingertips HERE, props' tape runs between them. */
export const spanTips = (id: number, t: number): { L: V3; R: V3 } => {
  const O = beanSoles(id, t), y = ARM_Y;
  return { L: at(O, -SPAN_M / 2, y, 0.02), R: at(O, SPAN_M / 2, y, 0.02) };
};
/** the tape SQUARE (world, shot 3): bottom-left + top-right corners (side SPAN_M), in the plane SQ_Z */
export const squareAt = (_id: number, _t: number): { BL: V3; TR: V3; side: number } => {
  const O = Hm(...SQ_L);
  return { BL: at(O, -SPAN_M / 2, 0, 0), TR: at(O, SPAN_M / 2, SPAN_M, 0), side: SPAN_M };
};
/** BEAN's PEEK WINDOW centre (world): cast draws the window ring's centre EXACTLY here (CHEST_WIN_D across) whenever turnAt.window > 0 */
export const chestWin = (_id: number, _t: number): V3 => Hm(...CHEST_WIN_L);

/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL: the copied kits import them) + RL_PAL (this short) */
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

// ---------------- camera (FIRST PASS: rough; the cam pass frames every shot after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const Ho = (x: number, y: number, z: number): V3 => at(HOME, x, y, z), Hc = (x: number, y: number, z: number): V3 => at(CHEST, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// your 0 body 7 ruler 23 | try 42 it 52 | put 67 (HARD CUT, the workbench) foot 76 forearm 93 wrist 117 elbow 130 | (PAUSE 148-193: STILL)
// SAME 201 length 210 right 233 | now 272 (HARD CUT, the fence) stretch 279 arms 295 wide 308 | (PAUSE 320-365: STILL) fingertip 375
// that's 426 HEIGHT 438 almost 460 exactly 471 | artists 506 used 523 years 556 | now 593 (HARD CUT, THE TURN) weird 601 part 609 make 629
// fist 638 | (PAUSE 650-685: STILL) that's 689 size 705 HEART 719 | and 736 (THE PORTAL 724-760, dissolve 736-748) squeezing 753
// nonstop 767 | since 794 (HARD CUT, THE PEAK) before 801 BORN 819 | follow 839 (HARD CUT) facts 878 | THE LOOP 893-925 -> frame 0.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- PORTALS (eigengrau's technique): a push INTO a round face that continues, across the dissolve, at a matching round face in the
// next place (the same normalised dolly line in each face's own basis: the two faces sit at the SAME screen position + size on every frame
// of the dissolve). One exponential dolly kMid^glide through both sides; the inn side then flies on through the porthole (RIDE5). ----
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; fm: number; f1: number; kMid: number; fov: number; u0: V3; dir: V3; out: Face; inn: Face };
const facing = (c: V3, from: V3): Basis => { const n = nrm(sub(from, c)), r = nrm(cross([0, 1, 0], n)); return { r, u: cross(n, r), n }; };
const inB = (v: V3, b: Basis): V3 => [dot(v, b.r), dot(v, b.u), dot(v, b.n)];
const ofB = (v: V3, b: Basis): V3 => [v[0] * b.r[0] + v[1] * b.u[0] + v[2] * b.n[0], v[0] * b.r[1] + v[1] * b.u[1] + v[2] * b.n[1], v[0] * b.r[2] + v[1] * b.u[2] + v[2] * b.n[2]];
const mkPortal = (f0: number, fm: number, f1: number, kMid: number, rest: CK, out: Face, inn: Face): Portal => ({
  f0, fm, f1, kMid, fov: rest.fov, out, inn,
  u0: inB([(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w], out.b),
  dir: inB(sub(rest.look, rest.pos), out.b),
});
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side], d = ofB(Q.u0, o.b), v = ofB(Q.dir, o.b);
  const pos: V3 = [o.c[0] + o.w * k * d[0], o.c[1] + o.w * k * d[1], o.c[2] + o.w * k * d[2]];
  return K(f, pos, [pos[0] + v[0], pos[1] + v[1], pos[2] + v[2]], Q.fov);
};
/** an EXPONENTIAL dolly (constant zoom rate, eased in/out) */
// (QA-B fix B5/B6) front-loaded: the porthole ring overfills the frame by ~738 (no tee / wall stripes left to double-expose, his face
// out of the watermark corner); still eased in from rest at 724 and out at 760
const portalK = (Q: Portal, f: number) => Math.pow(Q.kMid, glide(Math.pow(clamp01((f - Q.f0) / (Q.f1 - Q.f0)), 0.55)));
const WIN_W = Ho(...CHEST_WIN_L), PORT_W = at(CHEST, ...PORT_L);
// ---- shot 1: THE HOOK: C1hook (frame 0 + THE LOOP's landing: BEAN ~60 % of the frame height in the star pose, centred, fully in frame;
// the hedge + sky behind his head, the hill + sun OFF frame left) ----
const C1hook = (f: number) => K(f, Ho(0.0, 0.84, 3.75), Ho(0.0, 0.8, 0), 40);
// ---- shot 2: THE WORKBENCH: C2wide (BEAN on the crate + the bench + the shoe) -> C2foot (the foot + forearm stack BIG, his face upper
// right, the MATCH spot screen-left; STILL from 112 through the pause + "Same length" + "Right?") ----
// (QA fix B9) from a little further right + tilted down: the shed roof eave hides behind his head, out of the watermark band
const C2wide = (f: number, d = 0) => K(f, Ho(3.3 + 0.02 * d, 1.0, 3.0 - 0.04 * d), Ho(2.7, 0.56, 0), 42);
// (cam pass) C2foot: wide enough for the MATCH tag (screen-left, beside the stack) + his whole head; his hair top >= 34 % (below the
// slate band 140-197); the stack at ~67 %, captions (88 %) over the crate + bench legs
// (QA fix A3) a REAL push-in: close + a little above the bench, looking down ~18 deg: the foot + forearm + tape stack big
// (QA fix C-gag) +0.07 m screen-right: his card plane is now fixed (yaw 0), his ear stays inside the right edge
const C2foot = (f: number, d = 0) => K(f, Ho(2.83, 1.95, 2.56 - 0.02 * d), Ho(2.76, 1.17, 0.1), 42);
// (QA fix C-gag) C2ins: THE INSERT. A push-in (120-142, lands before the slate settles) onto the foot + forearm pair (the pair spans ~58 %
// of the frame width), the tape + the "24 cm" bars + the MATCH tag above them; STILL 142-212 (the pause, the stamp at 201), then a pull
// back (212-232) to C2foot for "Right?" (233: his smug face + the toe wiggle)
const C2ins = (f: number, d = 0) => K(f, Ho(2.49, 1.04, 1.06 - 0.01 * d), Ho(2.49, 0.69, 0.08), 42);
// ---- shot 3: THE FENCE: C3span (BEAN whole + the T-pose + the square + the chart; STILL 272-496) -> C3art (wider: + the artist + easel in
// the foreground screen-left; STILL 522-593) ----
// (cam pass) a touch lower in frame: his hair clears the "ARMS / OUT WIDE!" slate (312-372)
const C3span = (f: number, d = 0) => K(f, Ho(-3.5, 1.06, 5.0 - 0.02 * d), Ho(-3.5, 1.0, 0), 40);
// (cam pass) C3art = the TWO-SHOT (522-548): the artist arriving + setting up + sketching screen-left, BEAN in his square screen-right,
// everything fully in frame. -> glide 548-568 -> C3parch: the artist + the parchment sketch + THE "500 YEARS" RIBBON big (caps >= 6 %),
// BEAN's outstretched hand fully out of frame (screen-right), STILL 568-593 (the thumbs-up 578-590)
// (QA-B C20) tilted up a touch + nudged screen-left: less empty lawn, the artist's elbow off the edge
const C3art = (f: number, d = 0) => K(f, Ho(-4.5, 1.3, 9.1 - 0.03 * d), Ho(-4.5, 1.12, 0.4), 42);
const C3parch = (f: number, d = 0) => K(f, Ho(-5.41, 1.42, 4.95 - 0.02 * d), Ho(-5.37, 1.2, 1.0), 40);
// ---- shot 4: THE TURN: C4turn (looking INTO the low sun: the hill + the sun behind BEAN's screen-left shoulder; STILL 593-676) -> C4fist
// (medium-close: his fist + the peek window big; STILL 700-724) -> THE PORTAL ----
// (cam pass) C4turn looks along bearing ~240: the sun disc sets at ~20 % x (28 % -> 48 % y), CLEAR of his head (34-67 % x), into the
// hill; his hair top >= 34 % (the fist slate 642-692 sits above it); STILL 593-692. -> glide 692-712 -> C4fist (STILL 712-724)
// (QA-B fix B11) pulled back 10 % along the same line (the sun + hill stay put): his sneakers fully in frame
const C4turn = (f: number, d = 0) => K(f, Ho(1.65, 1.2, 3.11 - 0.02 * d), Ho(0, 1.2, 0), 40);
// C4fist: his whole head + the fist (screen-left) + the peek window (~22 % of the width) + the rings / "=" between them
// (QA-B fix B7) from further screen-right (bearing ~18 deg, C4turn's ~28): the glide is mostly a PUSH (half the old yaw), 24 frames
const C4fist = (f: number, d = 0) => K(f, Ho(0.66, 1.15, 2.05 - 0.01 * d), Ho(-0.02, 1.12, 0), 40);
// the out face = BEAN's drawn peek window: on his card plane (his soles' z), along the C4fist ray through CHEST_WIN (eigengrau QA B7)
const WIN_CARD: V3 = (() => { const C = C4fist(724).pos, k = (C[2] - HOME[2]) / (C[2] - WIN_W[2]); return [C[0] + (WIN_W[0] - C[0]) * k, C[1] + (WIN_W[1] - C[1]) * k, C[2] + (WIN_W[2] - C[2]) * k]; })();
const PORTAL1 = mkPortal(724, SHOTS[4].a, 760, 0.04, C4fist(724), { id: 4, c: WIN_CARD, w: CHEST_WIN_D, b: facing(WIN_CARD, C4fist(724).pos) }, { id: 5, c: PORT_W, w: PORT_D, b: FRONT });
// ---- shot 5: THE HEART ROOM ----
// (cam pass) C5heart: centred: the heart on its stage + THE BEAT COUNTER above it between the pipes, all inside
// (QA-B B15) tighter (fov 46) + looking a touch higher: the heart >= 30 % AND the bigger BEATS counter readable
const C5heart = (f: number, d = 0) => K(f, Hc(0.0, 1.38, 3.75 - 0.03 * d), Hc(0.0, 1.36, 0), 46);
const RIDE5: Path = { k: [portalPose(PORTAL1, "inn", PORTAL1.kMid, 760), C5heart(774)], rest: [false, true] };
// ---- shot 6: THE PEAK (BEAN's head BIG (>= 40 % of the frame height) + the bubble beside it + room below for the swoon) ----
// (cam pass) C6meme: the head a little lower (hair top ~28 %): the "3 WEEKS" bubble fits ABOVE-RIGHT of his hair, fully inside; the swoon
// + the deckchair landing in frame
// (QA-B fix A3) pulled back + lower: his head + the bubble up top AND the deckchair seat (the swoon's landing) in ONE still frame
const C6meme = (f: number, d = 0) => K(f, Ho(0.2, 1.18, 2.8 - 0.02 * d), Ho(0.2, 1.08, 0), 40);
// ---- shot 7: FOLLOW (BEAN whole + the FOLLOW sign beside him) + THE LOOP (the glide back to C1hook 893-925) ----
// (QA-B A2) BEAN on the left third: the BIG FOLLOW board (0.78 m) fits beside his head, screen-right, inside the frame
const C7follow = (f: number, d = 0) => K(f, Ho(0.39, 0.86, 3.85 - 0.04 * d), Ho(0.39, 0.82, 0), 40);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(67)],
  2: [C2wide(67), C2wide(88, 1), C2foot(112), C2foot(120, 0.05), C2ins(142), C2ins(212, 1), C2foot(232), C2foot(272, 1)],
  3: [C3span(272), C3span(496, 1), C3art(522), C3art(548, 1), C3parch(568), C3parch(593, 1)],
  4: [C4turn(593), C4turn(688, 1), C4fist(712), C4fist(724)],
  5: [C5heart(774), C5heart(794, 1)],
  6: [C6meme(794), C6meme(839, 1)],
  7: [C7follow(839), C7follow(893, 1), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = { 5: [RIDE5] };
const PORTALS: Portal[] = [PORTAL1];
/** camera shakes: [frame, amplitude] (the MATCH stamp, the square closing, the swoon landing). NEVER in a pause. */
const KICKS: [number, number][] = [[BEAT.same, 0.004], [440, 0.003], [832, 0.011]]; // (QA-B A3) a bigger kick on the deckchair landing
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
  const R = PORTALS.find((r) => (r.out.id === id && f > r.f0) || (r.inn.id === id && f < r.f1));
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  const c: Cam = R ? (({ pos, look, fov }) => ({ pos, look, fov, roll: 0 }))(portalPose(R, R.out.id === id ? "out" : "inn", portalK(R, f), f)) : Q ? pathAt(Q, f) : camKey(CAMS[id], f);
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
/** THE PORTAL spans (cast keeps BEAN's peek window open + still on CHEST_WIN_L over [f0 - 12, f1]; fx keeps every card off it) */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = PORTALS.map((p) => ({ f0: p.f0, fm: p.fm, f1: p.f1, out: p.out.id, inn: p.inn.id }));
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends (924 == 0)
const DOFK: [number, number][] = [[0, 0.12], [66, 0.12], [67, 0.12], [271, 0.12], [272, 0.1], [592, 0.1], [593, 0.12], [741, 0.12], [742, 0.08], [793, 0.08], [794, 0.16], [838, 0.16], [839, 0.12], [TOTAL, 0.12]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
