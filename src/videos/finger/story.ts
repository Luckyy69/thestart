// "Puppet Fingers" (THERE'S NOT A SINGLE MUSCLE IN YOUR FINGERS): Bean Stories short #37, timed to ~/finger-short/voice/words.json (81
// words, last word "facts." ends 31.90 s = frame 957; voice.wav 32.00 s). TOTAL 990 frames (33.0 s) = voice + ~1 s (the button: BEAN
// points up at the FOLLOW badge + winks; a clean end).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("There's not a single muscle in your fingers."), a personal
// CHECKABLE claim the viewer can test RIGHT NOW (the VIRAL formula: "Wiggle them... and watch your forearm" + THE RING-FINGER TRICK:
// palm flat, middle finger folded under, try to lift the ring finger: you can't), climbing to ONE twist: the ring finger's STRINGS are
// TIED TO ITS NEIGHBOURS. Button: "So no... your ring finger isn't lazy. It's tangled."
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 18 frames, eased, never a whip) + 5 HARD CUTS (459
// "Now" THE TURN: the stagehand + the lever; 502 "Lay" the TRICK at the kitchen table; 644 "You" THE PEAK (meme); 682 "Its" the KNOT in
// the theatre; 900 "Follow" BEAN + the badge) + 3 SEAMLESS changes (74 the hook glides onto the hand; 365 in the theatre (one camera
// timeline 219-459); 762 in the theatre (one camera timeline 682-900)) + 1 FOREARM IRIS (204-219: an X-RAY circle opens on BEAN's
// rippling forearm onto THE PUPPET THEATRE inside it).
// 3 LIGHT low sun, long shadows, blue shade, haze: the KITCHEN in the low morning sun (a window behind-left, long shadows across the
// table) -> THE PUPPET THEATRE inside the forearm (warm FOOTLIGHTS + a low warm FLOOD from the wings, blue shade, haze) -> **THE TURN "Now
// the weird part" (459, hard cut, a STILL camera): the STAGEHAND throws a BIG LEVER (side-on, in the picture plane): CLUNK: the warm
// footlights die and ONE hard SPOTLIGHT bangs on from its fixture on the proscenium, picking out the RING puppet (look stage -> spot
// 469-481): blue-violet everywhere else, a visible beam in the haze** -> the KITCHEN at dusk (the sun nearly down, deep blue shade, BEAN's
// DESK LAMP on: a warm spotlight pool on the table, the lamp in frame = the cause) -> THE PEAK (hot) -> the theatre (spot) -> the kitchen.
// 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: HARD CUT in at 644 ("You can't."): BEAN close-up STRAINING with all
// his might: red face, a throbbing vein, eyes bulging, teeth gritted, his ring finger refusing to budge on the table in front of him;
// held to the HARD CUT OUT at 682 (it never fades).
// Facts (SCRIPT.md): the fingers have bones, tendons, ligaments, nerves + vessels but NO muscle bellies; they are moved by forearm muscles
// (flexor digitorum superficialis / profundus, extensor digitorum) through long TENDONS + by small muscles in the palm (lumbricals,
// interossei) (Gray's 42nd; Moore). Finger movement visibly moves the forearm. Ring-finger trick: the ring finger's extensor tendon is
// linked to its neighbours (juncturae tendinum) + shares the extensor digitorum muscle (von Schroeder & Botte 1991; Hager-Ross &
// Schieber 2000: the ring finger is the least independent). "TIED to its neighbours" = the juncturae (a CARTOON knot/bow).
// Every character GENERIC: no real people, no likenesses, no logos, no brands (a generic kitchen, a generic puppet theatre; the FOLLOW
// badge is a generic pill, no platform's look). Watermark + captions on (Finger.tsx). World units metres. PLACES:
//   DESK (0,0,0)        BEAN's KITCHEN TABLE (shots 1-2, 6, 7, 10): BEAN SEATED behind the table facing the camera, a window behind-left
//                       (the low sun), his DESK LAMP on the table screen-left. He uses his LEFT hand (screen-RIGHT) for everything, so
//                       from the camera the fingers always read THUMB (screen-left) .. LITTLE (screen-right), matching the puppets.
//   THEATRE (1000,0,0)  THE PUPPET THEATRE inside BEAN's forearm (shots 3-5, 8-9): a little stage with FIVE FINGER PUPPETS (wooden
//                       marionettes, thumb..little screen-left -> right), the puppeteers' BRIDGE above + behind it ("FOREARM": five
//                       worker-bean puppeteers, one per puppet, strings straight down), a little PALM balcony at the proscenium's right
//                       (one helper), the STAGEHAND + the BIG LEVER at stage-left (screen-left, on the house floor), the SPOTLIGHT
//                       fixture high on the proscenium's left.
import { W } from "./words";
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 990;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1584000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const DESK: V3 = [0, 0, 0];
export const THEATRE: V3 = [1000, 0, 0];

/** named beat FRAMES (audio cues + key gags). Derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the kitchen table, low morning sun) ----
  theres: 0,                         // 0: BEAN seated at the table, his LEFT hand held up beside his face, palm to us, five big fingers spread
  single: fr(W.single),              // 17: "not a SINGLE MUSCLE (26) in your FINGERS (43).": THE X-RAY: his fingers go see-through (bones only) +
  muscle: fr(W.muscle),              //     the tag "MUSCLES: 0" pops up above them (17-23 in, held to 60, out 60-68); a little "none" waggle
  fingers: fr(W.fingers),
  // ---- shot 2 THE WIGGLE (seamless at 74: the camera glides onto the hand) ----
  wiggle: fr(W.wiggle),              // 74: "WIGGLE them... (83)": a close-up of the hand WIGGLING all five fingers (74-106)
  watch: fr(W.watch),                // 104: "and WATCH your FOREARM (114).": the camera glides DOWN the arm, lands on the forearm by 114:
  forearm: fr(W.forearm),            //      it RIPPLES like something is crawling inside (112-219)
  somethings: fr(W.somethings),      // 154: "SOMETHING'S MOVING (168) in THERE (179).": the glide back wider: BEAN stares at it, horrified +
  moving: fr(W.moving),              //      curious (150-204); then the push onto the forearm: THE FOREARM IRIS (204-219)
  there: fr(W.there),
  // ---- shot 3 THE PUPPETS (iris in; ONE theatre camera timeline 219-459, seamless at 365) ----
  your3: fr(W.your3),                // 220: "Your fingers ARE PUPPETS (240).": the stage: five FINGER PUPPETS in a row, a "ta-da" bow on 240
  puppets: fr(W.puppets),
  muscles: fr(W.muscles),            // 282: "The MUSCLES sit BACK (300) in your FOREARM (314) and PALM (332)...": the glide up to the BRIDGE: five
  forearm2: fr(W.forearm2),          //      worker-bean PUPPETEERS, the big "FOREARM" sign on its rail (lands 296-312); the glide to the little
  palm: fr(W.palm),                  //      "PALM" balcony + its helper (lands 330)
  // ---- shot 4 THE STRINGS (seamless at 365) ----
  pull: fr(W.pull),                  // 371: "and PULL them with LONG STRINGS (397) called TENDONS (420).": the wide: the bridge, the strings, the
  strings: fr(W.strings),            //      stage in ONE frame; the puppeteers pull + the puppets DANCE (371-448); the "TENDONS" sign flies in on
  tendons: fr(W.tendons),            //      its lines (412-424), its arrow at the strings
  // ---- shot 5 THE TURN (HARD CUT 459; a still camera) ----
  now: 459,                          // 459: "NOW the WEIRD (468) PART (476).": the STAGEHAND throws the BIG LEVER (462-469: CLUNK), the footlights
  weird: fr(W.weird),                //      die + the SPOTLIGHT bangs on (469-473), its beam lands on the RING puppet; the puppets look up into it
  part: fr(W.part),
  // ---- shot 6 THE TRICK (HARD CUT 502: the kitchen at dusk, the desk lamp on) ----
  lay: 502,                          // 502: "LAY your HAND (513) FLAT (520).": his left hand comes down FLAT on the table under the lamp (502-516)
  flat: fr(W.flat),
  fold: fr(W.fold),                  // 548: "FOLD your MIDDLE (562) FINGER under (579)...": the middle finger folds UNDER (548-566), held
  middle: fr(W.middle),
  under: fr(W.under),
  lift: fr(W.lift),                  // 603: "and LIFT your RING (616) FINGER (622).": the RING finger STRAINS to lift (603-644): it trembles, it
  ring: fr(W.ring),                  //      does NOT come up (its drop shadow never separates)
  // ---- shot 7 THE PEAK (HARD CUT 644 + out 682) ----
  peak: 644,                         // 644: "YOU CAN'T (649).": THE MEME: BEAN straining with all his might (rule 4)
  cant: fr(W.cant),
  // ---- shot 8 THE KNOT (HARD CUT 682: the theatre, spot look; ONE camera timeline 682-900, seamless at 762) ----
  its: 682,                          // 682: "Its STRINGS (689) are TIED (705) to its NEIGHBOURS (723).": up on the bridge the RING puppeteer heaves
  tied: fr(W.tied),                  //      on his string with all his might: it is KNOTTED (a big bow) to the MIDDLE + LITTLE strings, and the
  neighbours: fr(W.neighbours),      //      MIDDLE puppeteer is fast ASLEEP on his bar, holding it down (the middle finger is folded)
  // ---- shot 9 THE BUTTON (seamless at 762) ----
  so: fr(W.so),                      // 762: "SO NO... (768)": the glide down to the stage; the "LAZY?" placard flies in over the ring puppet (766-780)
  ring2: fr(W.ring2),                // 803: "your RING FINGER isn't LAZY (826).": the big red X STAMP slams onto "LAZY?" (824-828)
  lazy: fr(W.lazy),
  its3: fr(W.its3),                  // 851: "IT'S TANGLED (858).": the placard flies out, the strings whip round the ring puppet into a HUGE
  tangled: fr(W.tangled),            //      comic tangle (846-858); it shrugs from inside it (860-870)
  // ---- shot 10 FOLLOW (HARD CUT 900: the kitchen) ----
  follow: 900,                       // 900: "FOLLOW for more weird body FACTS (943).": BEAN points UP at the FOLLOW badge (900-910), winks (926-936)
  facts: fr(W.facts),
  end: 990,
} as const;

export const FLASHES: number[] = [BEAT.peak]; // the MEME punch (one decaying flash, no strobe)

export type Look = "sun" | "stage" | "spot" | "lamp" | "meme";
export type Place = "desk" | "theatre";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 74, look: "sun", place: "desk", light: "golden" },        // THE HOOK: "There's not a single muscle in your fingers." (0-60)
  { id: 2, a: 74, b: 219, look: "sun", place: "desk", light: "golden" },      // THE WIGGLE (seamless; FOREARM IRIS out 204-219): "Wiggle them... and watch your forearm. Something's moving in there." (74-190)
  { id: 3, a: 219, b: 365, look: "stage", place: "theatre", light: "golden" }, // THE PUPPETS (iris in): "Your fingers are puppets. The muscles sit back in your forearm and palm..." (220-349)
  { id: 4, a: 365, b: 459, look: "stage", place: "theatre", light: "golden" }, // THE STRINGS (seamless): "and pull them with long strings called tendons." (365-442)
  { id: 5, a: 459, b: 502, look: "stage", place: "theatre", light: "golden" }, // THE TURN (HARD CUT; stage -> spot 469-481): "Now the weird part." (459-489)
  { id: 6, a: 502, b: 644, look: "lamp", place: "desk", light: "golden" },     // THE TRICK (HARD CUT): "Lay your hand flat. Fold your middle finger under... and lift your ring finger." (502-636)
  { id: 7, a: 644, b: 682, look: "meme", place: "desk", light: "golden" },     // THE PEAK (HARD CUT in + out): "You can't." (644-663)
  { id: 8, a: 682, b: 762, look: "spot", place: "theatre", light: "golden" },  // THE KNOT (HARD CUT): "Its strings are tied to its neighbours." (682-740)
  { id: 9, a: 762, b: 900, look: "spot", place: "theatre", light: "golden" },  // THE BUTTON (seamless): "So no... your ring finger isn't lazy. It's tangled." (762-874)
  { id: 10, a: 900, b: 990, look: "lamp", place: "desk", light: "golden" },    // FOLLOW (HARD CUT): "Follow for more weird body facts." (900-957)
];
/** dissolve lengths (frames) INTO shot id. None in this short (the iris into 3 is a clipped second layer: IRIS) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["stage", "spot", 469, 481, "theatre"],      // THE TURN "Now the weird part": the lever: the footlights die, the SPOTLIGHT bangs on
];
/** shots that share another shot's (frozen) sun: the kitchen in the morning (2 shares 1's), the warm theatre (4 shares 3's), the spot
 *  theatre (8, 9 share THE TURN's 5: its ramp lands on the spot sun), the dusk kitchen (7 THE PEAK + 10 share 6's) */
export const SUN_FROM: Record<number, number> = { 2: 1, 4: 3, 7: 6, 8: 5, 9: 5, 10: 6 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };

/** a trapezoid-velocity ease 0..1 (accel / decel over the fraction a at each end, constant speed 1 / (1 - a) between) */
const trap = (x: number, a = 0.15) => {
  const u = clamp01(x), v = 1 / (1 - a);
  return u < a ? (v * u * u) / (2 * a) : u > 1 - a ? 1 - (v * (1 - u) * (1 - u)) / (2 * a) : v * (u - a / 2);
};
const coverR = (c: [number, number], pad: number) => Math.max(...[[0, 0], [1080, 0], [0, 1920], [1080, 1920]].map(([x, y]) => Math.hypot(x - c[0] * 1080, y - c[1] * 1920))) + pad;
/** THE FOREARM IRIS (shot 2 -> 3; global frame f; Finger.tsx): THE PUPPET THEATRE layer (shot `into`) is drawn OVER the kitchen, clipped
 *  to a circle centred on BEAN's rippling FOREARM (C2arm holds still 114-219; c = FOREARM_MID_L's screen position in C2arm) whose radius grows from 0 (f0)
 *  to full cover (f1: past the farthest corner + the rim); trapezoid speed: the radius grows <= ~6.5 % of the frame height per frame (the
 *  rule is <= 12 %). fx_vision ForearmIris draws the X-RAY rim. From f1 on only shot `into` renders. The kitchen camera must hold the
 *  forearm on c from f0 - 6. Words: "there." ends 190 (its caption is cut at 204), "Your" 220: the iris sits on the pause. */
export const IRIS = { into: 3, f0: 204, f1: 219, c: [0.5, 0.5] as [number, number], rim: 70 };
/** (QA fix A5) the iris radius profile 0..1 over the window: a slow, accelerating open (the circle's DIAMETER grows <= ~13 % of the
 *  frame width per frame while its sides are still in frame (r < 540 px, to ~212); only the far corners are left to cover after) */
const irisEase = (u: number) => { const x = clamp01(u); return 0.5 * x + 0.5 * x * x * x; };
/** the iris radius (px at 1080 x 1920) at global frame f; on = the two-layer window */
export const irisAt = (f: number): { r: number; on: boolean; cx: number; cy: number } => {
  const cx = IRIS.c[0] * 1080, cy = IRIS.c[1] * 1920;
  if (f < IRIS.f0 || f >= IRIS.f1) return { r: f >= IRIS.f1 ? 1e4 : 0, on: false, cx, cy };
  return { r: coverR(IRIS.c, IRIS.rim) * irisEase((f - IRIS.f0 + 1) / (IRIS.f1 - IRIS.f0)), on: true, cx, cy };
};
export const layersAt = (f: number): { id: number; alpha: number; clip?: { r: number; cx: number; cy: number } }[] => {
  const ir = irisAt(f);
  if (ir.on) return [{ id: IRIS.into - 1, alpha: 1 }, { id: IRIS.into, alpha: 1, clip: { r: ir.r, cx: ir.cx, cy: ir.cy } }];
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** ONE timeline per run of seamless shots (their state is a function of the global time t; nothing may change across the seams 73/74,
 *  364/365, 761/762 except continuous motion): the hook + wiggle 1-2 (inHook), the warm theatre 3-4 (inShow), the knot + the button 8-9
 *  (inKnot). Shots 5 (THE TURN), 6 (THE TRICK), 7 (THE PEAK), 10 (FOLLOW) are their own moments after a hard cut. */
export const inHook = (id: number) => id === 1 || id === 2;
export const inShow = (id: number) => id === 3 || id === 4;
export const inKnot = (id: number) => id === 8 || id === 9;
export const inDesk = (id: number) => SHOTS[id - 1].place === "desk";
export const inTheatre = (id: number) => SHOTS[id - 1].place === "theatre";

// ---------------- story state (pure functions of id, t; or of the global frame f for the overlays) ----------------
const ramp = (t: number, t0: number, d: number) => smooth((t - t0) / d);
const T = (f: number) => f / FPS;
const pulse = (t: number, t0: number, up: number, hold: number, down: number) => ramp(t, t0, up) * (1 - ramp(t, t0 + up + hold, down));
/** 0/1 pulse train of `hz` between t0 and t1 (for two-drawing alternations: never a per-frame strobe) */
export const beat2 = (t: number, t0: number, t1: number, hz: number) => (t >= t0 && t < t1 ? (Math.floor((t - t0) * hz * 2) % 2 === 0 ? 1 : 0) : 0);
/** frame-PAIR alternation -1 / +1 (two-drawing wobbles: never a per-frame strobe) */
export const pair = (f: number) => (Math.floor(f / 2) % 2 ? 1 : -1);
/** eased piecewise keys [frame, ...values]: holds outside, smooth between neighbours */
export const keys = (f: number, K: number[][]): number[] => {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = smooth((f - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
};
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

/** THE FIVE FINGERS (everywhere: BEAN's hand, the puppets, the puppeteers, the strings): index i 0 THUMB, 1 INDEX, 2 MIDDLE, 3 RING,
 *  4 LITTLE. From the camera they always read screen-left -> right in this order (BEAN uses his LEFT hand, palm to us / back to us). */
export const FINGERS = ["thumb", "index", "middle", "ring", "little"] as const;
export const N_FINGERS = 5;
export const RING = 3, MIDDLE = 2;

/** THE KITCHEN, the hook + the wiggle (shots 1-2, ONE timeline, global t; local to DESK). BEAN seated behind the table facing the
 *  camera, his LEFT hand raised beside his face (palm to us, elbow on the table: ELBOW_L .. HANDUP_L), five BIG countable fingers.
 *  shot 1: raise (1: the hand is up from frame 0), xray (0..1 THE X-RAY on "single muscle": the hand + fingers turn see-through blue,
 *  BONES only, no muscle 15-21 in, out 60-68), tag (0..1 the "MUSCLES: 0" tag above the fingers 17-23 in, held, out 60-68: a big X-ray
 *  label >= 6 %), shrugH (0..1 a little "nope, none" waggle of the hand 44-57).
 *  shot 2 (seamless at 74: the camera glides onto the hand): wiggle (0..1 all five fingers WIGGLE 74-80 in .. 100-106 out), wph
 *  (continuous wiggle phase, cycles: finger i is offset by i/5 of a cycle: a ripple across the hand), lookArm (0..1 his eyes go to his
 *  forearm 104-112), ripple (0..1 the FOREARM RIPPLES: lumps crawl up + down under the skin 112-120 in, until the iris 204-219), rph
 *  (continuous ripple phase), stare (0..1 he stares, horrified + curious: wide eyes, a wobbly mouth, leaning back a touch 150-158 in),
 *  gulp (0..1 a nervous gulp 180-189), push (0..1 the camera's push onto the forearm 186-204). */
export const deskAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { raise: 0, xray: 0, tag: 0, shrugH: 0, wiggle: 0, wph: 0, lookArm: 0, ripple: 0, rph: 0, stare: 0, gulp: 0, push: 0 };
  if (!inHook(id)) return Z;
  return {
    ...Z, raise: 1, xray: ramp(t, T(15), T(6)) * (1 - ramp(t, T(60), T(8))), tag: ramp(t, T(17), T(6)) * (1 - ramp(t, T(60), T(8))), shrugH: pulse(t, T(44), T(5), T(3), T(5)),
    wiggle: ramp(t, T(74), T(6)) * (1 - ramp(t, T(100), T(6))), wph: Math.max(0, f - 74) / 9, lookArm: ramp(t, T(104), T(8)),
    ripple: ramp(t, T(112), T(8)), rph: Math.max(0, f - 112) / 14, stare: ramp(t, T(150), T(8)), gulp: pulse(t, T(180), T(3), T(2), T(4)), push: ramp(t, T(186), T(18)),
  };
};

/** THE PUPPET THEATRE's machinery + light (shots 3-5, 8-9; local to THEATRE). foot (0..1 the warm FOOTLIGHTS: on in 3-4, die 469-475 in
 *  the turn, off in 8-9), lever (0..1 THE BIG LEVER: the stagehand winds up 459-462, THROWS it 462-469 (eased: >= 7 frames, never a
 *  snap), a small overshoot 471, held thrown), clunk (0..1 the CLUNK pulse at 469), spot (0..1 THE SPOTLIGHT: off in 3-4; it bangs on
 *  469-473 (frame-PAIR flicker 469-473, then steady), on in 8-9), aim (0..1 the spot's beam settles from the stage centre onto the RING
 *  puppet 471-479), dance (0..1 the puppets DANCE on their strings 371-448), lookUp (0..1 the puppets look up into the spotlight 476-500). */
export const stageAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { foot: 0, lever: 0, clunk: 0, spot: 0, aim: 0, dance: 0, lookUp: 0 };
  if (inShow(id)) return { ...Z, foot: 1, dance: ramp(t, T(371), T(8)) * (1 - ramp(t, T(440), T(8))) };
  if (id === 5) {
    const flick = f >= 469 && f < 473 ? (Math.floor((f - 469) / 2) % 2 ? 0.55 : 1) : f >= 473 ? 1 : 0;
    return {
      ...Z, foot: 1 - ramp(t, T(469), T(6)), lever: keys(f, [[459, 0], [462, -0.08], [469, 1], [471, 1.04], [474, 1]])[0], clunk: pulse(t, T(469), T(1), T(2), T(6)),
      spot: flick, aim: ramp(t, T(471), T(8)), lookUp: ramp(t, T(476), T(8)) * (1 - ramp(t, T(492), T(8))),
    };
  }
  if (inKnot(id)) return { ...Z, spot: 1, aim: 1 };
  return Z;
};
/** THE KNOT + THE BUTTON (shots 8-9, ONE timeline, global t; local to THEATRE). knot (1 from 682: THE BOW tying the RING string to the
 *  MIDDLE + LITTLE strings at KNOT_L is visible only from the hard cut 682: no early reveal), heave (continuous heave cycle phase of the
 *  ring puppeteer: a big pull every 16 frames 684-750), strain (0..1 he strains with all his might 684-690 in, out 744-752), tug (0..1 the
 *  neighbours' strings + puppets jerk with each heave), sleep (1: the MIDDLE puppeteer is fast asleep, slumped on his bar, holding his
 *  string DOWN (Zzz: fx)), sign (0..1 the "LAZY?" placard flies in on its lines over the ring puppet 766-780, flies out 840-850), stamp
 *  (0..1 the big red X STAMP slams onto it on "lazy" 824-828, held while the sign is in), tangle (0..1 the strings whip round the ring puppet
 *  into a HUGE comic tangle 846-858), shrug (0..1 it shrugs from inside 860-870, held). */
export const tiedAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { knot: 0, heave: 0, strain: 0, tug: 0, sleep: 0, sign: 0, stamp: 0, tangle: 0, shrug: 0 };
  if (!inKnot(id)) return Z;
  const hv = Math.max(0, f - 684) / 16, strain = ramp(t, T(684), T(6)) * (1 - ramp(t, T(744), T(8)));
  return {
    ...Z, knot: 1, heave: hv, strain, tug: strain * Math.max(0, Math.sin(hv * Math.PI * 2)), sleep: 1,
    sign: ramp(t, T(766), T(14)) * (1 - ramp(t, T(840), T(10))), stamp: ramp(t, T(824), T(4)) * (1 - ramp(t, T(840), T(10))),
    tangle: ramp(t, T(846), T(12)), shrug: ramp(t, T(860), T(10)),
  };
};
/** a puppet's pose (shots 3-5, 8-9): lift (m: how far its strings hoist it off the deck: the dance hops), arms (-1 down .. 1 up: the
 *  string-pulled arm flap), tilt (rad: the sway), bow (0..1 the "ta-da" bow on "puppets" 238-253), fold (0..1 the MIDDLE puppet folded
 *  over, ducked under (shots 8-9: the middle finger is folded under in the trick)), strain (0..1 the RING puppet tugged UP but stuck:
 *  on tiptoe, trembling (8)), tremble (frame-PAIR -1/+1 while straining), tangle (0..1 the RING puppet wrapped in the HUGE tangle of
 *  strings 846-858 (body draws the tangle; its face + arms stay clear)), shrug (0..1 the RING puppet shrugs from inside the tangle 860-870,
 *  held), spotFace (0..1 the RING puppet blinking up into the spotlight in 5). */
const HOP = 0.11;
export const pupAt = (i: number, id: number, t: number) => {
  const f = t * FPS;
  const Z = { lift: 0, arms: 0, tilt: 0, bow: 0, fold: 0, strain: 0, tremble: 0, tangle: 0, shrug: 0, spotFace: 0 };
  if (inShow(id)) {
    // (QA fix A10) bigger hops (0.11 m), a "ta-da" HOP into the bow (232-241) + a deeper, longer bow on "puppets" (240), and a gentle idle
    // sway (they are never frozen statues while they wait)
    const d = stageAt(id, t).dance, ph = (f - 371) / 14 + i * 0.37, hop = pulse(t, T(231), T(4), T(1), T(5));
    const idle = (1 - d) * 0.045 * Math.sin(((f - 219) / 22 + i * 0.31) * Math.PI * 2);
    return {
      ...Z, lift: d * HOP * Math.max(0, Math.sin(ph * Math.PI * 2)) + 0.09 * hop, arms: d * Math.sin((ph + 0.25) * Math.PI * 2) + 0.9 * hop, tilt: d * 0.12 * Math.sin(ph * Math.PI) + idle,
      bow: pulse(t, T(239), T(4), T(7), T(7)),
    };
  }
  if (id === 5) return { ...Z, spotFace: i === RING ? ramp(t, T(474), T(6)) : 0 };
  if (inKnot(id)) {
    const k = tiedAt(id, t);
    if (i === MIDDLE) return { ...Z, fold: 1 };
    if (i === RING) return { ...Z, strain: k.strain, tremble: k.strain > 0.05 ? pair(f) : 0, tangle: k.tangle, shrug: k.shrug };
    return { ...Z, tilt: (i === 4 ? -1 : 1) * 0.05 * k.tug };
  }
  return Z;
};
/** a PUPPETEER (the five on the bridge, i = the finger he works; shots 3-5, 8-9): pull (0..1 his control bar's hoist: in the dance he
 *  works his bar up + down in time with his puppet's lift), wave (0..1 they lean over the rail + wave down on "forearm" 310-328), strain
 *  (0..1 the RING puppeteer heaving, feet braced, face red (8)), sleep (0..1 the MIDDLE puppeteer asleep on his bar (8-9)), look (0..1 they
 *  look down at the ring puppet (9: "lazy?", then the tangle)), spotUp (0..1 they shield their eyes from the spot (5)). The PALM helper
 *  (read crewAt(4, ...).pullP): pullP (0..1 his short string to the LITTLE puppet's arm: a tug on "palm" 330-346). The STAGEHAND (5): see
 *  stageAt.lever + leverGrip. */
export const crewAt = (i: number, id: number, t: number) => {
  const Z = { pull: 0, wave: 0, strain: 0, sleep: 0, look: 0, spotUp: 0, pullP: 0 };
  if (inShow(id)) return { ...Z, pull: pupAt(i, id, t).lift / HOP, wave: pulse(t, T(310), T(6), T(6), T(6)), pullP: pulse(t, T(330), T(4), T(6), T(6)) };
  if (id === 5) return { ...Z, spotUp: ramp(t, T(473), T(6)) };
  if (inKnot(id)) {
    const k = tiedAt(id, t);
    return { ...Z, strain: i === RING ? k.strain : 0, sleep: i === MIDDLE ? 1 : 0, look: i === MIDDLE ? 0 : ramp(t, T(790), T(10)) };
  }
  return Z;
};
/** THE TRICK (shot 6, HARD CUT 502; local to DESK; BEAN seated behind the table, the desk lamp on). lay (0..1 his LEFT hand comes down
 *  FLAT on the table at HAND_L, back up, fingers toward the camera, all five spread + countable 502-516), pat (0..1 a little pat on
 *  "flat" 520-525), fold (0..1 the MIDDLE finger curls + tucks UNDER the palm 548-566 (a knuckle bump stays; no snap), held), lift (0..1
 *  the RING finger's EFFORT 603-609 in, held), strain (0..1 BEAN's effort face: lips pressed, brows down 606-616 in), tremble (frame-PAIR
 *  -1/+1 the ring finger's tremble 606-644), ringUp (m: its tip rises <= 4 mm: its drop shadow NEVER separates: it stays stuck), others
 *  (0..1 the INDEX + LITTLE fingers lift FREELY first, to show the hand works: 594-602 up, 602-608 down), lookDown (0..1 BEAN looks from
 *  the lens down at his hand 540-548). */
export const trickAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { lay: 0, pat: 0, fold: 0, lift: 0, strain: 0, tremble: 0, ringUp: 0, others: 0, lookDown: 0 };
  if (id !== 6) return Z;
  const tr = f >= 606 ? pair(f) : 0;
  return {
    ...Z, lay: ramp(t, T(502), T(14)), pat: pulse(t, T(520), T(2), T(0), T(3)), fold: ramp(t, T(548), T(18)), lift: ramp(t, T(603), T(6)), strain: ramp(t, T(606), T(10)),
    tremble: tr, ringUp: f >= 606 ? 0.002 + 0.002 * tr : 0, others: pulse(t, T(594), T(6), T(2), T(6)), lookDown: ramp(t, T(540), T(8)),
  };
};
/** shot 7 THE PEAK (BEAN close-up at the table, his hand flat in front of him in the frame): meme (1 for the whole shot: a STEP at 644 =
 *  the first frame; ends at the hard cut 682: never fades), strain (0.85 on 644 -> 1 by 652: ALL his might), red (0.35 -> 1 his face goes
 *  TOMATO RED from the cheeks up 644-664: a cartoon flush in the drawing, never an orange light), vein (0/1 on 4-frame steps: a throbbing
 *  forehead vein), bulge (1 the eyes), grit (1: teeth GRITTED), quake (frame-PAIR -1 / +1 his head shudders), sweat (0/1 on 4-frame steps:
 *  sweat drops flying), ring (frame-PAIR -1/+1 the ring finger's tremble on the table: it does NOT lift). His head OUTLINE stays intact
 *  (no cheek distortion, no flat wedges). */
export const memeAt = (id: number, t: number) => {
  if (id !== 7) return { meme: 0, strain: 0, red: 0, vein: 0, bulge: 0, grit: 0, quake: 0, sweat: 0, ring: 0 };
  const f = t * FPS;
  return { meme: 1, strain: 0.85 + 0.15 * ramp(t, T(644), T(8)), red: 0.35 + 0.65 * ramp(t, T(644), T(20)), vein: Math.floor(f / 4) % 2, bulge: 1, grit: 1, quake: pair(f), sweat: Math.floor(f / 4) % 2, ring: pair(f) };
};
/** shot 10 FOLLOW (the kitchen; BEAN seated): point (0..1 he points straight UP at the badge with his left index finger: up 900-910 (the
 *  hand travels up the chest, >= 8 frames, never out of frame), held), badge (0..1 the FOLLOW badge scales in above him 902-910, then a
 *  gentle slow pulse), wink (0..1 a wink + grin 926-936, held), wiggle (0..1 his pointing finger gives two little wiggles 944-956: a nod
 *  back to the hook). */
export const endAt = (id: number, t: number) => {
  if (id !== 10) return { point: 0, badge: 0, wink: 0, wiggle: 0 };
  return { point: ramp(t, T(900), T(10)), badge: ramp(t, T(902), T(8)), wink: ramp(t, T(926), T(10)), wiggle: pulse(t, T(944), T(3), T(6), T(3)) };
};

// ---------------- contract points (local to their place) ----------------
/** BEAN's KITCHEN (local to DESK; shots 1-2, 6, 7, 10): the camera looks -z at the back wall (z DK_BACK). THE WINDOW behind-left
 *  (WINDOW_L centre, WINDOW_W x WINDOW_H: the low sun comes through it, long shadows across the table toward the camera + screen-right).
 *  THE TABLE (TABLE_L = its floor centre, TABLE_W x TABLE_D, top TABLE_Y) between BEAN and the camera. BEAN SEATED on a chair behind it
 *  (CHAIR_L the chair's floor centre, his seat/hip SEAT_Y, soles BEAN_SOLES under the table). His LEFT (screen-right) hand: raised in 1-2
 *  (elbow ELBOW_L on the table, palm centre HANDUP_L, palm to the camera; FOREARM_MID_L = the rippling forearm = THE IRIS centre); flat
 *  on the table in 6-7 (HAND_L = the palm centre, back up, fingers toward the camera). THE DESK LAMP (LAMP_L its base on the table,
 *  LAMPHEAD_L its shade, aimed down at HAND_L: OFF in 1-2, ON in 6, 7, 10). */
export const DK_HW = 3.0, DK_H = 2.7, DK_BACK = -2.6;
export const WINDOW_L: V3 = [-1.25, 1.5, DK_BACK];
export const WINDOW_W = 1.3, WINDOW_H = 1.2;
export const TABLE_L: V3 = [0.1, 0, -1.05];
export const TABLE_W = 1.5, TABLE_D = 0.85, TABLE_Y = 0.68;
export const CHAIR_L: V3 = [0.1, 0, -1.78];
export const SEAT_Y = 0.56;
export const BEAN_SOLES: V3 = [0.1, 0, -1.5];
export const ELBOW_L: V3 = [0.42, TABLE_Y + 0.03, -1.32];
export const HANDUP_L: V3 = [0.44, 1.22, -1.3];
export const FOREARM_MID_L: V3 = [0.43, 0.92, -1.31];
export const HAND_L: V3 = [0.26, TABLE_Y, -0.98];
export const LAMP_L: V3 = [-0.6, TABLE_Y, -1.3];
export const LAMPHEAD_L: V3 = [-0.32, 1.12, -1.02];
/** THE PUPPET THEATRE (local to THEATRE; shots 3-5, 8-9): a hall inside the forearm (x +-TH_HW, ceiling TH_H, the back wall at TH_BACK).
 *  THE STAGE (STAGE_C = its floor centre; STAGE_W x STAGE_D, deck top STAGE_Y; its front edge STAGE_FRONT, the FOOTLIGHTS along it): the
 *  FIVE FINGER PUPPETS stand on it in a row (soles PUP_X[i], STAGE_Y, PUP_Z; head-top string ring PUP_H[i] above the soles; thumb short,
 *  middle tallest). THE BRIDGE (the "FOREARM" booth) above + behind the stage: deck at BRIDGE_Y, z BRIDGE_Z, x +-BRIDGE_HW; the five
 *  PUPPETEERS stand on it (soles PTR_X[i] = PUP_X[i], BRIDGE_Y, BRIDGE_Z), leaning on its front rail (RAIL_Y), each holding his CONTROL
 *  BAR out over the rail above his puppet (ctrlAt); the big "FOREARM" sign on the rail front (FOREARMSIGN_L). THE PALM BALCONY: a little
 *  box on the proscenium's right (PALM_L = its floor centre, the "PALM" sign on its front PALMSIGN_L), its HELPER bean holds a short string
 *  to the LITTLE puppet's arm (palmString). THE LEVER (LEVER_PIVOT on a box on the house floor at stage-left, LEVER_LEN, leverAngle) + THE
 *  STAGEHAND (STAGEHAND_L soles, facing +x: side-on). THE SPOTLIGHT fixture (SPOT_L, high on the proscenium's left column, aimed at the
 *  RING puppet). THE KNOT (KNOT_L: the bow on the ring string, between the bridge + the stage; shots 8-9 only). THE "TENDONS" sign
 *  (TENDONSIGN_L, flies in 412-424) + the "LAZY?" placard (LAZYSIGN_L, 9). */
export const TH_HW = 4.2, TH_H = 5.4, TH_BACK = -3.6;
export const STAGE_C: V3 = [0, 0, -1.55];
export const STAGE_W = 3.2, STAGE_D = 1.3, STAGE_Y = 0.8;
export const STAGE_FRONT = STAGE_C[2] + STAGE_D / 2;
// (QA fix A10, GLOBAL) the puppets are 1.3x bigger + 0.5 m apart (was 0.45): BIG + countable at phone size (~11 % of the width each in
// the stage frames); the puppeteers (PTR_X = PUP_X) get the same wider spacing (their heads no longer stack: B15)
export const PUP_X = [-1.0, -0.5, 0, 0.5, 1.0];
export const PUP_Z = -1.5;
export const PUP_H = [0.65, 0.86, 0.96, 0.88, 0.7];
export const BRIDGE_Y = 2.55, BRIDGE_Z = -2.35, BRIDGE_HW = 1.5, RAIL_Y = BRIDGE_Y + 0.95;
export const PTR_X = PUP_X;
export const FOREARMSIGN_L: V3 = [0, BRIDGE_Y + 0.5, BRIDGE_Z + 0.42];
export const FOREARMSIGN_W = 1.6, FOREARMSIGN_H = 0.42;
export const PALM_L: V3 = [1.85, 1.55, -1.2];
export const PALMSIGN_L: V3 = [1.85, 1.75, -0.93];
export const PALMSIGN_W = 0.8, PALMSIGN_H = 0.3;
// (QA fix A7/A9) THE TURN restaged: the lever + the stagehand stand nearer the house-left camera (in front of the stage's left corner) so
// the C5turn frame holds them BIG with the fixture, its beam and the ring puppet; the stagehand stays PLANTED (no sideways step)
export const LEVER_PIVOT: V3 = [-1.95, 0.45, 0.25];
export const LEVER_LEN = 0.78; // (cam pass) the grip stays BELOW the scaled stagehand's face through the whole throw (max y 1.23)
export const STAGEHAND_L: V3 = [-2.6, 0, 0.25];
export const SPOT_L: V3 = [-2.4, 3.2, -0.8]; // (QA fix A8) nearer the left column + lower: from C5turn it hangs clear of the bridge crew
export const KNOT_L: V3 = [0.55, 2.35, -1.62];
export const TENDONSIGN_L: V3 = [-1.75, 2.35, -1.1];
export const TENDONSIGN_W = 1.3, TENDONSIGN_H = 0.42;
export const LAZYSIGN_L: V3 = [0.5, 2.05, -1.25];
export const LAZYSIGN_W = 0.9, LAZYSIGN_H = 0.42;
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** the lever's angle (rad from vertical, + = toward screen-right): up +0.6 .. thrown -0.95 (pulled toward the stagehand) */
export const LEVER_UP = 0.3, LEVER_THROWN = -0.8;
export const leverAngle = (id: number, t: number) => LEVER_UP + (LEVER_THROWN - LEVER_UP) * (id === 5 ? stageAt(id, t).lever : inKnot(id) ? 1 : 0);
/** the lever handle's grip (world): the STAGEHAND's two hands are drawn here (cast), body draws the lever through it */
export const leverGrip = (id: number, t: number): V3 => {
  const a = leverAngle(id, t);
  return at(THEATRE, LEVER_PIVOT[0] + LEVER_LEN * Math.sin(a), LEVER_PIVOT[1] + LEVER_LEN * Math.cos(a), LEVER_PIVOT[2]);
};
/** puppet i's SOLES (world) at (id, t): on the stage deck, hoisted by pupAt.lift */
export const pupSoles = (i: number, id: number, t: number): V3 => at(THEATRE, PUP_X[i], STAGE_Y + pupAt(i, id, t).lift, PUP_Z);
/** puppet i's head-top STRING RING (world): where its string ends (cast draws the ring here; body ends the string here). The MIDDLE
 *  puppet folded over (8-9) drops its head to 0.55 of its height. */
export const stringBot = (i: number, id: number, t: number): V3 => { const P = pupAt(i, id, t); return at(pupSoles(i, id, t), 0, PUP_H[i] * (1 - 0.45 * P.fold), 0); };
/** puppeteer i's CONTROL BAR string point (world): out over the rail above his puppet; it rises with his pull (the dance), the RING bar
 *  heaves only a few cm (8: the knot holds it), the MIDDLE bar rests DOWN on the rail while he sleeps (8-9) */
export const ctrlAt = (i: number, id: number, t: number): V3 => {
  const C = crewAt(i, id, t), k = tiedAt(id, t);
  const dy = 0.07 * C.pull + (i === RING ? 0.035 * k.tug : 0) - (i === MIDDLE ? 0.18 * C.sleep : 0);
  return at(THEATRE, PUP_X[i], RAIL_Y + 0.12 + dy, BRIDGE_Z + 0.62);
};
/** the knot's centre (world; 8-9): it jerks up a little on each heave */
export const knotAt = (id: number, t: number): V3 => at(THEATRE, KNOT_L[0], KNOT_L[1] + 0.03 * tiedAt(id, t).tug, KNOT_L[2]);
/** string i's polyline (world) at (id, t): straight from the bar to the puppet's ring; in 8-9 the MIDDLE, RING + LITTLE strings all pass
 *  THROUGH THE KNOT (the middle + little strings kink sideways into it): body draws exactly this, cast's bars + rings sit on its ends */
export const stringPath = (i: number, id: number, t: number): V3[] => {
  const A = ctrlAt(i, id, t), B = stringBot(i, id, t);
  if (inKnot(id) && i >= MIDDLE) { const Kn = knotAt(id, t), d = i === RING ? 0 : i === MIDDLE ? -0.06 : 0.06; return [A, [Kn[0] + d, Kn[1], Kn[2]], B]; }
  return [A, B];
};
/** the PALM helper's short string: his hand (world) -> the LITTLE puppet's arm (world) */
export const palmString = (id: number, t: number): [V3, V3] => {
  const p = crewAt(4, id, t).pullP, S = pupSoles(4, id, t);
  return [at(THEATRE, PALM_L[0] - 0.25, PALM_L[1] + 0.5 + 0.05 * p, PALM_L[2] + 0.05), at(S, 0.12, PUP_H[4] * 0.6 + 0.04 * p, 0.02)];
};

/** the shared palettes: BEAN's eye (= butterfly / deja / nostril / weight EYE_PAL), the butterfly wings (fx_port: BF_PAL), the weight kit
 *  (WT_PAL: cast_wt / fx_wt drawings: the NOPE stamp, the FOLLOW badge), the crew (NC_PAL), and THE PUPPET FINGERS things (FG_PAL: the
 *  puppets' wood, the strings (tendon ivory), the knot, the X-ray, the theatre velvet + gold, the signs, the stamp, the badge) */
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
/** BACK-COMPAT for the copied kits (cast_crew / fx_nc style code reads NC_PAL): the same crew colours */
export const NC_PAL = {
  wall: "#f2a8b0", wallDk: "#c86a80", tunnel: "#e88a98", pillow: "#ffb8c8", leftCrew: "#2aa8a0", leftCrewDk: "#1a7a74", rightCrew: "#ff8a3a",
  rightCrewDk: "#c85a1a", brass: "#d8a83a", clock: "#fff4dc", card: "#f4ecd0", onShift: "#4ad86a", offShift: "#e0404a", lab: "#5ab8ff",
  labDeep: "#1a2a6a", neon: "#7af0ff", lemon: "#ffe23a", pine: "#2a8a4a", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726",
};
export const FG_PAL = {
  wood: "#e0a868", woodDk: "#a86a3a", woodHi: "#f8d0a0", nail: "#ffd8d0", ring: "#ffcc3a", ringDk: "#c8901a",
  string: "#fff4dc", stringDk: "#c8b898", knot: "#e0242a", xray: "#5ae0ff", xrayDk: "#0a2a4a", bone: "#f4f8ff",
  velvet: "#c8243a", velvetDk: "#7a1024", gold: "#e8b84a", muscle: "#e86a7a", muscleDk: "#b8405a", sinew: "#ffe8d8",
  sign: "#fff4dc", signInk: "#241726", stamp: "#e0242a", spot: "#fff6dc", foot: "#ffc870", lever: "#e0242a",
  /** the five puppeteers' shirt colours (thumb .. little) */
  crew: ["#2aa8a0", "#5a7ae0", "#9a5ad8", "#ff8a3a", "#e8c83a"], badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726",
};

// ---------------- camera (FIRST PASS: rough; the cam pass frames every shot after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const Dk = (x: number, y: number, z: number): V3 => at(DESK, x, y, z), Th = (x: number, y: number, z: number): V3 => at(THEATRE, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// theres 0 single 17 muscle 26 fingers 43 | wiggle 74 (SEAMLESS) watch 104 forearm 114 | somethings 154 moving 168 there 179 | (FOREARM
// IRIS 204-219) your 220 puppets 240 | muscles 282 back 300 forearm 314 palm 332 | pull 371 (SEAMLESS 365) strings 397 tendons 420 | now
// 459 (HARD CUT, THE TURN) weird 468 part 476 | lay 502 (HARD CUT) hand 513 flat 520 | fold 548 middle 562 under 579 | lift 603 ring 616 |
// you 644 (HARD CUT, THE PEAK) cant 649 | its 682 (HARD CUT) tied 705 neighbours 723 | so 762 (SEAMLESS) ring 803 lazy 826 | its 851
// tangled 858 | follow 900 (HARD CUT) facts 943.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shots 1-2: THE HOOK + THE WIGGLE (ONE camera timeline, seamless at 74): the medium (BEAN seated, the raised hand, the window), the
// glide onto the hand (the wiggle), DOWN the arm onto the forearm ("forearm" 114), back wider (BEAN's face + the forearm), the push for
// the iris (the forearm centred) ----
// (QA fix A1/A2) the hook frames BEAN + the BIG raised hand (>= 18 % of the width), the wiggle puts the hand >= 30 % wide in the upper
// right (his face still in), C2arm LANDS on the forearm (it fills ~55 % of the height, the hand at the top) by "forearm" 114, C2stare
// glides back wider for "Something's moving in there" (BEAN's horrified stare + the big ripple in ONE frame), C2push pushes in onto the
// forearm with FOREARM_C dead centre (= the IRIS centre, held from 200).
/** the rippling forearm's centre (cast leftArm's elbow -> wrist midpoint in 1-2; the iris + the push aim here) */
export const FOREARM_C: V3 = [0.4266, 0.9478, -1.311];
const C1hook = (f: number, d = 0) => K(f, Dk(0.35, 1.45, 0.75 - 0.08 * d), Dk(0.2, 1.25, -1.4), 40);
const C2hand = (f: number, d = 0) => K(f, Dk(0.4, 1.3, -0.2 - 0.05 * d), Dk(0.29, 1.25, -1.4), 44);
const C2arm = (f: number, d = 0) => K(f, Dk(0.75, 1.12, -0.15 - 0.05 * d), Dk(0.45, 1.04, -1.31), 40);
const C2stare = (f: number, d = 0) => K(f, Dk(0.5, 1.2, 0.15 - 0.04 * d), Dk(0.25, 1.13, -1.4), 42);
const C2push = (f: number, d = 0) => K(f, Dk(FOREARM_C[0] + 0.13, FOREARM_C[1] + 0.06, FOREARM_C[2] + 0.78 - 0.06 * d), Dk(...FOREARM_C), 40);
// ---- shots 3-4: THE PUPPET THEATRE (ONE camera timeline, seamless at 365): the stage + the five puppets ("puppets" 240); the glide up to
// the bridge ("forearm" 314); across + down to the PALM balcony ("palm" 332); back to THE WIDE (bridge + strings + stage, "tendons" 420) ----
// (QA fix A5/A6/A10/B17) C3iris = the puppets + footlights at the IRIS centre (204-219), the pull back to C3stage (all five BIG, ~11 %
// of the width each) lands for "puppets" 240; C3bridge HOLDS still through "forearm" (314: the whole sign + all five puppeteers), the
// glide to C3palm starts only at 322 (the PALM sign whole in frame); C4wide crops the valance + apron (bridge + strings + stage)
const C3iris = (f: number, d = 0) => K(f, Th(0, 1.75, 1.3 - 0.06 * d), Th(0, 1.3, -1.5), 50);
const C3stage = (f: number, d = 0) => K(f, Th(0, 2.0, 3.3 - 0.1 * d), Th(0, 2.4, -1.5), 54);
const C3bridge = (f: number, d = 0) => K(f, Th(0, 3.75, 4.1 - 0.1 * d), Th(0, 3.45, -1.9), 50);
const C3palm = (f: number, d = 0) => K(f, Th(1.75, 2.0, 1.9 - 0.06 * d), Th(1.7, 1.75, -1.1), 46);
const C4wide = (f: number, d = 0) => K(f, Th(0, 2.1, 3.4 - 0.12 * d), Th(0, 2.2, -1.5), 54);
// ---- shot 5: THE TURN (a STILL, high, wide frame: the stagehand + the lever (left, side-on), the spotlight fixture (top-left), its beam,
// the stage + the ring puppet's pool (right) in ONE frame) ----
// (QA fix A7) a house-left camera (the lever throw reads side-on in the picture plane, ~20 deg off the stage axis): the stagehand + lever
// at the bottom left, the fixture high on the left, its beam crossing the frame to the ring puppet at the right; the floor cropped
const C5turn = (f: number, d = 0) => K(f, Th(-2.7, 3.2, 3.6 - 0.04 * d), Th(-1.4, 2.3, -0.8), 74);
// ---- shot 6: THE TRICK (the dusk kitchen, the lamp on): the high front on BEAN + the lamp + the hand flat on the table, then the glide
// in to the 3/4 close (front-right, above the table: the hand big in the lamp pool, all five fingers countable, his face above) ----
const C6flat = (f: number, d = 0) => K(f, Dk(0.45, 1.0, 0.05 - 0.04 * d), Dk(0.15, 0.935, -1.2), 46);
const C6side = (f: number, d = 0) => K(f, Dk(0.17, 0.87, -0.47 - 0.015 * d), Dk(0.235, 0.725, -0.98), 36);
// ---- shot 7: THE PEAK (his straining head big (>= 30 % of the frame) + the stuck hand on the table in front of him) ----
const C7meme = (f: number, d = 0) => K(f, Dk(0.2, 1.14, 0.3 - 0.03 * d), Dk(0.09, 1.03, -1.32), 46);
// ---- shots 8-9: THE KNOT + THE BUTTON (ONE camera timeline, seamless at 762): the bridge (the ring puppeteer heaving, the middle one
// asleep, the FOREARM sign whole, THE KNOT below), the glide DOWN to the stage (the ring puppet + "LAZY?"), a slow push for the tangle ----
const C8knot = (f: number, d = 0) => K(f, Th(0.05, 2.95, 3.9 - 0.08 * d), Th(0.05, 2.58, -2.0), 48);
const C9lazy = (f: number, d = 0) => K(f, Th(0.42, 1.78, 1.75 - 0.05 * d), Th(0.42, 1.58, -1.5), 38); // (QA-B fix B19) the deck low, the bow clear of the top
const C9tangle = (f: number, d = 0) => K(f, Th(0.44, 1.75, 1.25 - 0.04 * d), Th(0.45, 1.58, -1.5), 43);
// ---- shot 10: FOLLOW (BEAN seated, the lamp left, the room above him for the badge + his pointing hand) ----
const C10end = (f: number, d = 0) => K(f, Dk(0.1, 1.55, 1.35 - 0.06 * d), Dk(-0.05, 1.42, -1.35), 46); // (QA-B fix C24) 0.1 m left: the lamp whole
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(50, 1), C2hand(76), C2hand(96, 1), C2arm(114), C2arm(146, 1), C2stare(166), C2stare(182, 1), C2push(200), C2push(219, 1)],
  2: [C1hook(0), C1hook(50, 1), C2hand(76), C2hand(96, 1), C2arm(114), C2arm(146, 1), C2stare(166), C2stare(182, 1), C2push(200), C2push(219, 1)],
  3: [C3iris(204), C3iris(219, 1), C3stage(238), C3stage(262, 1), C3bridge(298), C3bridge(322, 1), C3palm(341), C3palm(348, 1), C4wide(368), C4wide(459, 1)],
  4: [C3iris(204), C3iris(219, 1), C3stage(238), C3stage(262, 1), C3bridge(298), C3bridge(322, 1), C3palm(341), C3palm(348, 1), C4wide(368), C4wide(459, 1)],
  5: [C5turn(459), C5turn(502, 1)],
  6: [C6flat(502), C6flat(522, 1), C6side(546), C6side(644, 1)],
  7: [C7meme(644), C7meme(682, 1)],
  8: [C8knot(682), C8knot(762, 1)],
  9: [C9lazy(762), C9lazy(840, 1), C9tangle(858), C9tangle(900, 1)],
  10: [C10end(900), C10end(990, 1)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the peak punch, the lever CLUNK, the X stamp) */
const KICKS: [number, number][] = [[BEAT.peak, 0.012], [469, 0.005], [826, 0.004]];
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
/** no portals in this short (kept for the modules' shared API) */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = [];
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.3], [TOTAL, 0.3]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
