// "Foot Six" (IPSILATERAL HAND-FOOT COUPLING): Bean Stories short, timed to ~/six-short/voice/words.json (71 words, the last word "facts."
// ends 23.95 s = frame 718; voice.wav 24.1 s; a 0.6 s pause is already in the voice before "Now the weird part" (together. ends 426 ->
// Now 463)). TOTAL 753 frames (25.1 s) = the voice + a ~1.2 s loop tail (the FOLLOW sign POOFs, BEAN swings back into frame 0's pose).
// The mix is exactly MIX_SAMPLES = 1204800 samples at 48 kHz.
// THE FACT (SCRIPT.md): rhythmic movements of the hand and foot on the SAME side are strongly coupled into the same direction; moving them
// in opposite directions is hard and the foot often reverses (Baldissera, Cavallari & Civaschi 1982; Baldissera et al. 1991). The "draw a
// 6" trick: the right foot circles clockwise, the right hand draws a 6 (a counter-clockwise loop) -> the foot switches direction. THE TWIST:
// the coupling between OPPOSITE-side limbs is much weaker, so with the LEFT hand it is easy (Baldissera 1982; Swinnen 2002).
//
// ===================== THE CHANNEL UPDATE (2026-12-11, user-approved standard; second use after "Home Smell") =====================
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Six.tsx): "YOUR FOOT / CAN'T DO / THIS" ("THIS" yellow), white with the thick
//   dark outline (the thumbnail headline look), FULLY VISIBLE ON FRAME 0 (no fade-in), at the TOP below the watermark band (HOOK_TOP 0.125 ->
//   its bottom edge ~HOOK_BOTTOM 0.32 of the frame height: THREE lines), eases out by HOOK_OUT 75, the key word punches on "this" 26. FRAME 0's
//   composition leaves room for it: BEAN's hair top sits BELOW HOOK_CLEAR_Y 0.34 of the frame height in C1hook from 0 to 75; nothing
//   important (face, the foot trail, the sun disc, a bright window edge) under the letters. Captions OFF while the hook says the same words
//   (CAP_OFF 0-40), then at the bottom.
// 2 SHORT: 25.1 s (the voice is 24.1 s; <= 28 s), fast + punchy: 4 shots, 3 hard cuts, every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact in line one ("Your foot can't do this."), the viewer TRIES IT ("Try it. Lift your right foot... draw circles
//   clockwise... Now draw a six in the air with your right hand." 45-266), ONE explanation beat (the brain locks the same side 346-426), ONE
//   twist ("Try it with your left hand... easy." 503-569 -> "Your brain only locks the same side." 578-632), the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("clockwise" 137, "six" 221, "switched" 293, "brain" 352, "locks" 361,
//   "left" 520, "easy" 555): glides >= 18 frames, eased, never a whip, never through a wall / prop / character + 3 HARD CUTS (346 "Your brain"
//   THE BRAIN; 448 (in the pause) back to THE ROOM for THE TURN; 662 "Follow") + THE LOOP (752 flows into 0).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE ROOM ("room": a cosy sitting room at golden hour; the low sun streams in through the
//   window in the wall on BEAN's LEFT (screen-right) UNDER A HALF-DRAWN ROLLER BLIND: a warm low strip across BEAN + long shadows toward the
//   lens, blue shade everywhere else, haze + motes in the strip, a warm table lamp) -> THE BRAIN ("brain": a cosy pink puppet-theatre attic
//   inside his head: the low sun through two round EYE WINDOWS behind the puppeteer = feathered backlight beams + haze, a warm hanging bulb,
//   the little stage's footlights) -> **THE TURN "Now the weird part" (463, C3turn STILL): BEAN's LEFT hand YANKS THE BLIND's pull ring, the
//   blind SNAPS UP and spins on its roller and the low golden sun FLOODS the room (LOOK_RAMPS room -> flood 463-482): the cause (his hand on
//   the ring + the whirring blind) and the effect (the flood, long shadows toward the lens, the haze lit up) in ONE frame** -> the twist in
//   that flood -> FOLLOW = exactly the hook's "room" (THE LOOP; the blind is half down again after the hard cut 662).
// 4 FACES one feeling per line (cheeky dare / "your turn" / focused / proud "clockwise" / confident / concentrating on the six / THE MEME /
//   the puppeteer: busy -> CLICK -> straining -> sheepish / BEAN: relief in the sun -> sly -> EASY joy -> smug / proud FOLLOW); THE MEME ONLY at
//   the peak (293-345): "THE SIDE-EYE OF BETRAYAL" (et tu, foot?): on "switched" his eyes snap DOWN to the traitor foot (a double-take), then
//   the camera pushes in to his face (head ~40 % of the frame height): head dead still, BOTH eyes slid hard to the corner toward his foot under
//   heavy flat lids, one brow cranked sky-high while the other crushes down, the lips pressed into a tiny tight pucker shoved into one
//   cheek, nostrils flared, a quivering chin, ONE fat sweat bead sliding down his temple, a slow dramatic push + a cold blue "betrayal" rim
//   on the foot side. New: no earlier short used it (smell = the green puffer; pulse = THE NOPE recoil; spare = shoplifter whistle; mirror =
//   the spliced face; float = forced grin + twitch; rumble = tongue-out rocker; ghost = see-through horror; shower = diva; twonose = deadpan
//   mugshot; ruler = swoon; eigengrau = head lid; swallow = sunglasses; nose = cross-eyes; onion = tear fountains; blind = hands-on-cheeks;
//   finger = x-ray bones; headrush = toilet strain; blush = tomato red; voice = heart eyes; tickle = laugh explosion; sneeze = shockwave;
//   chili = bulging eyes; hangry = rage; jerk = the falling ape; yawn = the enormous yawn).
// Every character GENERIC: BEAN (the spare / smell BEAN: same drawing, striped tee with SHORT SLEEVES, messy hair, red nose; SEATED on a
// wooden chair, joggers, shoes kicked off: big bright YELLOW SOCKS with red stripes so the foot reads); THE PUPPETEER (a generic small old
// bean in the brain: a wild white hair tuft, a big bushy white mustache, a burgundy waistcoat over a white shirt with rolled sleeves);
// THE MARIONETTE (a wooden mini-BEAN on a tiny chair: same striped tee + red nose, painted wooden face, pegged joints). No logos, brands,
// real people or platform UI. The FOLLOW sign is the generic pink pill on a pole.
// CHANNEL SAFETY (highest priority): no obscene hand pose in ANY frame (never a lone upright middle finger); THE ONLY EXTENDED FINGER in this
// short is the INDEX of the hand drawing THE SIX (hand pose "point": index out, THUMB VISIBLE, the other three fingers CURLED; the index
// always points along the trail, never straight up at the lens with the hand edge-on: safeTurn(keepIndex)); every other hand is OPEN, a
// GRIP (the chair seat edge beside his hip, the blind's pull ring, the puppet bars, the FOLLOW pole) or a FIST. Nothing lewd or phallic: no
// hands at the crotch or lap (the resting hands GRIP THE SEAT EDGE OUT AT HIS HIP SIDES), no stretched limbs (clamp every IK reach), no
// tube- or worm-like fx shapes (the trails are DOTTED / DASHED light-painting with sparkles, never a fat rounded tube; the puppet strings
// are thin straight lines); arms never tangle (each hand stays on its own side; moves go out through the sides).
// Watermark + captions + the hook text on (Six.tsx).
// World units metres. PLACES (separate world offsets):
//   HOME (0,0,0)       THE ROOM (shots 1 hook + test + THE MEME, 3 the turn + the twist, 4 follow = THE LOOP): a cosy sitting room; BEAN on a
//                      wooden chair at BEAN_L facing +z (his RIGHT = -x = screen-left in the front cameras); the WINDOW in the wall on his
//                      LEFT (x ROOM_X1, screen-right) with the half-drawn ROLLER BLIND + its pull ring; a side table + THE FISHBOWL; a lamp.
//   BRAIN (1000,0,0)   THE BRAIN (shot 2): a pink puppet-theatre attic: the PUPPETEER on a gantry works TWO control bars: the RED "R" bar
//                      (BOTH the marionette's right-hand AND right-foot strings: ONE shared crossbar) and the BLUE "L" bar (the left side);
//                      the MARIONETTE sits on its tiny chair on a little stage below; two round EYE WINDOWS behind (the low sun).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 753;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1204800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
export const BRAIN: V3 = [1000, 0, 0];

/** THE HOOK TEXT (lead overlay, Six.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3 lines at
 *  HOOK_SIZE px @1080). BEAN's hair top must sit below HOOK_CLEAR_Y in C1hook while it shows (cast + the cam pass check it). The key word
 *  punches on "this" (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em: smell QA A#18, the gaps vanished at phone size). */
export const HOOK_LINES = ["YOUR FOOT", "CAN'T DO", "*THIS*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.32, HOOK_CLEAR_Y = 0.34, HOOK_SIZE = 128, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [26];
/** THE PAUSE (frames, [a, b)): the 0.6 s of silence after "...together." (ends 426) before "Now the weird part" (463). The BRAIN holds the
 *  sheepish puppeteer to the HARD CUT 448, then THE ROOM: BEAN's LEFT hand reaches for the blind's pull ring (448-460).
 *  CAP_OFF = captions hidden: 0-40 (the hook text already says "Your foot can't do this."). */
export const PAUSE: [number, number] = [427, 463];
export const CAP_OFF: [number, number] = [0, 44];
/** THE LOOP period. 753 = 17 x 44.29: LOOP_N = 17 whole cycles per loop (one cycle = RING_P = 44.29 frames = ONE FOOT CIRCLE). Every
 *  periodic idle in a looping shot (1 hook, 4: the foot circles, the breathing, the fish, curtain / plant sway) is written as a function of
 *  cyc(f) (or a whole multiple), or is still at 0 and 753. */
export const LOOP_N = 17;
export const RING_P = TOTAL / LOOP_N;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK + THE TEST + THE MEME (the room; C1hook STILL 0-58 -> glide -> C1foot STILL 96-196 -> glide -> C1six STILL 216-299
  //      -> push -> C1meme STILL 317-346) ----
  your: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN BIG on his chair BELOW THE HOOK TEXT, leaning in with a cheeky DARE
                  //   (one brow up, a sly grin, eyes on the lens), his RIGHT FOOT UP drawing big clockwise circles in the air with the bold glowing
                  //   CW trail + its arrow, his RIGHT open palm presenting the foot ("watch this"), his LEFT hand gripping the seat edge at his
                  //   hip side; the foot circling from frame 1 (footAt: cyc, loop-safe)
  this: 26,       // "THIS.": the hook word punches; the foot does one extra-showy circle (the trail flares), BEAN's brows bounce
  try: 45,        // "TRY it (54).": the foot comes down (47-62), his right palm turns to the lens ("your turn", 46-62), a nod on "it" (54)
  it: 54,
  lift: 71,       // "LIFT your RIGHT FOOT (88)...": anticipation (a little lean back) then the foot LIFTS (71-84, a small overshoot), his eyes on it
  right: 82,
  foot2: 88,
  and: 111,       // "and DRAW (116) CIRCLES (125) CLOCKWISE (137).": the foot starts circling (108-124), THE CW TRAIL draws itself + the big
  draw: 116,      //   CW ARROW; on "clockwise" (137, C1foot STILL) the arrow pulses + a proud little nod
  circles: 125,
  clockwise: 137,
  keep: 169,      // "KEEP it GOING (179).": confident, eyes to the lens, a tiny head-bob in time with the foot
  going: 179,
  now: 205,       // "NOW DRAW a SIX (221) in the air with your RIGHT HAND (248-255).": his RIGHT hand rises from the seat to the top of the six
  draw2: 211,     //   (205-218), the index finger points; on "six" (221, C1six STILL) it draws THE SIX: the stem (221-235), then the bowl,
  six: 221,       //   looping on round the bowl (CCW on screen) from 235; the six trail glows. He concentrates (tongue IN, brows knitted, eyes
  right2: 248,    //   flicking hand <-> foot). From 236 the foot starts to struggle: it slows, its circle goes wobbly (the trail scribbles)
  hand: 255,
  your4: 275,     // "Your FOOT just SWITCHED (293) direction, RIGHT (317)?": the foot stalls (276-288) and SWITCHES: it now circles CCW, in step
  foot3: 281,     //   with the hand; THE ARROW FLIPS (288-297: it squashes through edge-on, never a 1-frame flip, CW cyan -> CCW red-pink, a
  switched: 293,  //   "boing"); BEAN's eyes snap DOWN to the traitor foot (a double-take 293-300) -> THE MEME (300-345): the camera pushes in to
  direction: 302, //   his face (299-317) for "right?" (317): THE SIDE-EYE OF BETRAYAL (story header)
  right3: 317,
  // ---- shot 2 THE BRAIN (HARD CUT 346; C2brain STILL 346-448) ----
  your5: 346,     // "Your BRAIN (352) LOCKS (361) the HAND (373) and FOOT (383) on the SAME SIDE (395-402) TOGETHER (410).": inside his head: THE
  brain: 352,     //   PUPPETEER on the gantry works the two control bars; the marionette on its tiny chair below circles its right hand AND right
  locks: 361,     //   foot together (the R bar circling: brainAt.turnR); on "locks" (361) a big brass PADLOCK snaps shut on the R bar (a spring +
  hand2: 373,     //   a glint + a spark: both strings on ONE bar); the hand string glows (373), then the foot string (383); "same side together"
  foot4: 383,     //   (395-426): the puppeteer tries to steer hand + foot apart, the R bar bends + wobbles, he strains, sweats, gives up; THE PAUSE
  same: 395,      //   (427-448): a sheepish shrug at the lens while the BLUE "L" bar gives a free little wiggle (the left side moves on its own)
  side: 402,
  together: 410,
  // ---- shot 3 THE TURN + THE TWIST (HARD CUT 448 in the pause; C3turn STILL 448-495 -> glide -> C3twist STILL 514-662) ----
  room: 448,      // back in the room (the blind half down, blue shade): BEAN's LEFT hand reaches up for the blind's pull ring (448-460), grips
  now2: 463,      // "NOW the WEIRD (474) PART (482).": THE TURN: he YANKS the ring (463-466), the blind SNAPS UP + spins on its roller (466-476, a
  weird: 474,     //   bounce) and the low golden sun FLOODS in (463-482); he squints into it (468-480), then a sly grin at the lens (482-500);
  part: 482,      //   his left hand back to the seat edge through his side (468-482)
  try2: 503,      // "TRY it with your LEFT (520) HAND (527)... EASY (555).": the right foot lifts + circles clockwise again (495-512, the CW trail);
  left: 520,      //   his LEFT hand rises (514-526) and draws THE SIX (stem 527-541, then the bowl loops); the foot KEEPS GOING CLOCKWISE;
  hand3: 527,     //   on "easy" (555, C3twist STILL): THE EASY BEAT: a big delighted grin, eyes closed happy, a little seat bounce, sparkles
  easy: 555,      //   pop off both trails (both arrows steady)
  your7: 578,     // "Your BRAIN (583) ONLY (591) LOCKS (599) the SAME SIDE (611-618).": he keeps both going, smug + relaxed; on "locks" (599) a
  brain2: 583,    //   glowing chain of LINK BEADS flashes between his RIGHT hand (resting on the seat edge) and his RIGHT foot with a little
  only: 591,      //   padlock icon (the brain's lock, callback); "same side" (611-618) it pulses twice; the left hand + its trail stay free
  locks2: 599,    //   (a sparkle)
  side2: 618,
  // ---- shot 4 FOLLOW + THE LOOP (HARD CUT 662; C4follow STILL 662-718 -> glide -> C1hook STILL 741-753) ----
  follow: 662,    // "FOLLOW for more weird body FACTS (703).": the FOLLOW sign pops up on its pole in his LEFT hand (screen-right, high beside his
  facts: 703,     //   head, never across his face: 664-672); his right foot keeps circling CW (calm); a proud grin + a wink on "facts" (703)
  loop: 718,      // THE LOOP: the sign POOFs away (718-724: it shrinks into puffs, never a 1-frame pop); he swings back into the HOOK pose (722-746:
  end: 753,       //   left hand down to the seat edge, right palm out presenting the foot) as the camera glides back to C1hook (718-741) = frame 0
} as const;

export type Look = "room" | "flood" | "brain";
export type Place = "home" | "brain";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 346, look: "room", place: "home", light: "golden" },     // THE HOOK + THE TEST + THE MEME: "Your foot can't do this ... right?" (0-327)
  { id: 2, a: 346, b: 448, look: "brain", place: "brain", light: "golden" }, // THE BRAIN (HARD CUT): "Your brain locks the hand and foot on the same side together." (346-426)
  { id: 3, a: 448, b: 662, look: "room", place: "home", light: "golden" },   // THE TURN (HARD CUT in the pause; room -> flood 463-482) + THE TWIST: "Now the weird part ... same side." (463-632)
  { id: 4, a: 662, b: 753, look: "room", place: "home", light: "golden" },   // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (662-718)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["room", "flood", 463, 482, "home"],   // THE TURN "Now the weird part": BEAN yanks the blind's ring, the blind snaps up, the low sun floods in
];
/** shots that share another shot's (frozen) sun: FOLLOW (4) shares the hook's (THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 4: 1 };
export const CUTS = [346, 448, 662];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + FOLLOW (4) share the hook spot + light; THE LOOP: endAt at 753 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 4;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every room shot */
export const inHome = (id: number) => inPlace(id, "home");
/** which 3D layer Six.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period RING_P = 44 frames): seamless across THE LOOP */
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
/** THE HOOK (shot 1, 0-205: BEAN's face + arms; the FOOT is footAt). Values at frame 0 == endAt(4) at 753 (THE LOOP).
 *  dare (0..1 the cheeky DARE face: one brow up, a sly grin, eyes on the lens, leaning in: 1 at 0, out 44-56), present (0..1 his RIGHT open
 *  palm presenting the circling foot: 1 at 0, -> 0 over 44-56), yourTurn (0..1 "your turn": the right open palm turned to the lens at chest
 *  height 46-62, then down to the seat edge 62-74), pump (-1..1 the breathing idle: cycSin, loop-safe; fades 44-56), flare (envelope at
 *  "this" 26: brows bounce + the trail flares), nod (envelope at "it" 54), focus (0..1 eyes on his foot, attentive: "Lift your right foot"
 *  68-130), proud (envelope at "clockwise" 137: a proud nod), cool (0..1 confident, eyes to the lens, a tiny head-bob on the foot's cycle
 *  165-205). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { dare: 0, present: 0, yourTurn: 0, pump: 0, flare: 0, nod: 0, focus: 0, proud: 0, cool: 0 };
  if (id !== 1) return Z;
  return {
    dare: 1 - ramp(T(f), T(44), T(12)), present: 1 - ramp(T(f), T(44), T(12)), yourTurn: ramp(T(f), T(46), T(8)) * (1 - ramp(T(f), T(62), T(12))),
    pump: cycSin(f) * (1 - ramp(T(f), T(44), T(12))), flare: wob(f, 26, 1, 8), nod: wob(f, 54, 1, 6),
    focus: ramp(T(f), T(66), T(6)) * (1 - ramp(T(f), T(130), T(10))), proud: wob(f, 137, 1, 7), cool: ramp(T(f), T(162), T(8)) * (1 - ramp(T(f), T(200), T(6))),
  };
};

/** THE FOOT (BEAN's RIGHT foot: every room shot; the shared contract of the cast (his TOE TIP is ON `tip`) and the TRAILS (props_sxtrail
 *  draws the trail through the past tips + the arrow at the head)). The circle is drawn in the TRAIL PLANE (TRAIL_U = screen-right-ish,
 *  +y up) round FOOT_C, radius FOOT_R, CLOCKWISE AS SEEN FROM THE FRONT CAMERAS (= the viewer copies the screen). turns = the circle's
 *  revolutions (+ = clockwise), continuous inside a shot; loop-safe (= cyc(f)) everywhere except shot 1 from 236 (the struggle + THE
 *  SWITCH: integrated from FOOT_SPEED). lift (0..1 the foot raised: 0 = toe on the floor at FOOT_REST), amp (0..1 the circle's radius),
 *  trail (0..1 the trail's visibility), arrow (+1 = the CW arrow .. -1 = the CCW arrow: THE FLIP 288-297 passes through 0 = edge-on, never
 *  a 1-frame flip), stall (0..1 the struggle 236-292: the circle goes wobbly, the trail scribbles), tip (world: the toe tip). */
const FOOT_SPEED = (f: number) => {
  if (f < 236) return 1;
  if (f < 286) { const u = smooth((f - 236) / 50); return 1 - 0.68 * u + 0.22 * u * Math.sin((f - 236) / 3.2); }
  if (f < 297) return 0.32 + (-1 - 0.32) * smooth((f - 286) / 11);
  return -1;
};
const FOOT_TURNS1: number[] = (() => { const a = [0]; for (let f = 0; f < 360; f++) a.push(a[f] + FOOT_SPEED(f) / RING_P); return a; })();
const footTurns = (id: number, f: number) => {
  if (id === 1 && f >= 236) { const i = Math.min(Math.floor(f), 359), k = f - i; return FOOT_TURNS1[i] + (FOOT_TURNS1[i + 1] - FOOT_TURNS1[i]) * k; }
  return loopF(f) / RING_P;
};
export const footAt = (id: number, t: number) => {
  const f = t * FPS;
  let lift = 0, amp = 0, trail = 0, arrow = 1, stall = 0;
  if (id === 1) {
    lift = keys(f, [[0, 1], [47, 1], [62, 0], [71, 0], [80, 1.08], [86, 1]])[0];
    amp = keys(f, [[0, 1], [46, 1], [58, 0], [108, 0], [124, 1]])[0];
    trail = keys(f, [[0, 1], [44, 1], [56, 0], [112, 0], [124, 1]])[0];
    arrow = keys(f, [[288, 1], [297, -1]])[0];
    stall = ramp(T(f), T(236), T(20)) * (1 - ramp(T(f), T(288), T(8)));
  } else if (id === 3) {
    lift = keys(f, [[495, 0], [504, 1.06], [510, 1]])[0];
    amp = keys(f, [[498, 0], [512, 1]])[0];
    trail = keys(f, [[500, 0], [512, 1]])[0];
  } else if (id === 4) { lift = 1; amp = 1; trail = 1; }
  const turns = footTurns(id, f), th = Math.PI / 2 - 2 * Math.PI * turns, l = clamp01(lift) + Math.max(0, lift - 1), a = amp * clamp01(lift);
  const c = mixV(FOOT_REST, FOOT_C, l), r = FOOT_R * a;
  const tip: V3 = at(HOME, c[0] + r * Math.cos(th) * TRAIL_U[0], c[1] + r * Math.sin(th), c[2] + r * Math.cos(th) * TRAIL_U[2]);
  return { lift, amp, trail, arrow, stall, turns, th, tip };
};

/** THE SIX (the hand drawing the 6: shot 1 his RIGHT hand, shot 3 his LEFT; the shared contract of the cast (the INDEX fingertip is ON
 *  `tip`) and the TRAILS). The 6 is drawn in the TRAIL PLANE round SIX_C[side] and READS AS A "6" ON SCREEN for every front camera (the
 *  left-hand 6 is the SAME shape, not mirrored): the STEM from SIX_TOP curving down to the bowl's leftmost point, then the BOWL (centre
 *  SIX_BOWL, radius SIX_R) COUNTER-CLOCKWISE on screen, looping on round the bowl (one loop per RING_P frames: the same tempo as the foot).
 *  side ("R" | "L"), up (0..1 the arm raised from the seat edge to the stem top: 1 = the fingertip AT SIX_TOP, pointing), stem (0..1 the
 *  stem drawn), loops (bowl revolutions done, >= 0), on (0/1 drawing), tip (world: the index fingertip), trail (0..1 the trail's
 *  visibility). Shot 1: up 203-218, stem 221-235, loops from 235 to the cut 346. Shot 3: up 514-526, stem 527-541, loops from 541 to 662. */
export const SIX_STEM_F = 14;
export const sixAt = (id: number, t: number) => {
  const f = t * FPS, side: "R" | "L" = id === 3 ? "L" : "R";
  const s0 = id === 1 ? 221 : id === 3 ? 527 : 1e9, upA = id === 1 ? 203 : 514, upB = id === 1 ? 218 : 526;
  // (QA fix A1) shot 1: from "switched" the hand goes back down to the seat grip (298-312) and the 6 fades (300-312), BEFORE the meme push-in
  const back = id === 1 ? smooth((f - 298) / 14) : 0;
  const up = id === 1 || id === 3 ? smooth((f - upA) / (upB - upA)) * (1 - back) : 0;
  const stem = clamp01((f - s0) / SIX_STEM_F), loops = Math.max(0, (f - s0 - SIX_STEM_F) / RING_P);
  const C = SIX_C[side];
  let p: [number, number];
  if (stem < 1) {
    const u = stem, a = SIX_TOP, b = SIX_STEM_CTRL, e: [number, number] = [SIX_BOWL[0] - SIX_R, SIX_BOWL[1]];
    p = [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * b[0] + u * u * e[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * b[1] + u * u * e[1]];
  } else { const th = Math.PI + 2 * Math.PI * loops; p = [SIX_BOWL[0] + SIX_R * Math.cos(th), SIX_BOWL[1] + SIX_R * Math.sin(th)]; }
  const tip: V3 = at(HOME, C[0] + p[0] * TRAIL_U[0], C[1] + p[1], C[2] + p[0] * TRAIL_U[2]);
  return { side, up, stem, loops, on: f >= s0 ? 1 : 0, tip, trail: f >= s0 ? (id === 1 ? 1 - smooth((f - 300) / 12) : 1) : 0 };
};

/** THE MEME (shot 1, 293-346: "THE SIDE-EYE OF BETRAYAL"). take (0..1 the double-take: his eyes snap DOWN to the foot 293-299, brows up),
 *  side (0..1 THE SIDE-EYE 300-346: head dead still, both eyes slid hard to the corner toward the foot under heavy flat lids, one brow
 *  sky-high, the other crushed, a tiny tight pucker shoved into one cheek, nostrils flared), quiver (-1..1 the chin / lip quiver 318+,
 *  smooth), sweat (0..1 ONE fat sweat bead sliding down his temple 322-346), focus (0..1 concentrating on the six 216-292: brows knitted,
 *  lips pressed, eyes flicking hand <-> foot), meme (0..1 THE MEME face on from 300). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { take: 0, side: 0, quiver: 0, sweat: 0, focus: 0, meme: 0 };
  return {
    take: ramp(T(f), T(293), T(4)) * (1 - ramp(T(f), T(300), T(4))), side: ramp(T(f), T(300), T(6)), quiver: f >= 318 ? Math.sin((f - 318) * 1.9) * 0.5 : 0,
    sweat: grow(f, 322, 346), focus: ramp(T(f), T(214), T(6)) * (1 - ramp(T(f), T(292), T(3))), meme: ramp(T(f), T(299), T(3)),
  };
};

/** THE BRAIN (shot 2, local to BRAIN). turnR (the R bar's circle revolutions: the puppeteer circles it, so the marionette's RIGHT hand AND
 *  RIGHT foot circle TOGETHER, clockwise on screen; smooth), ampR (0..1 the R circle's size), lock (the PADLOCK: a spring from 359, ~1 =
 *  shut ON the R bar on "locks" 361), glint (envelope 363: the lock's glint + spark), glowH (0..1 the hand string glows 371-384), glowF
 *  (0..1 the foot string glows 381-394), strain (0..1 he tries to steer hand + foot apart 395-424: the R bar bends + shudders; strainPh -1..1
 *  smooth), sweat (0..1 410-440), sheepish (0..1 the sheepish shrug at the lens 426-448), wiggleL (-1..1 the BLUE L bar's free wiggle
 *  430-446: the marionette's LEFT hand waves on its own). */
export const brainAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { turnR: 0, ampR: 0, lock: 0, glint: 0, glowH: 0, glowF: 0, strain: 0, strainPh: 0, sweat: 0, sheepish: 0, wiggleL: 0 };
  const strain = ramp(T(f), T(395), T(6)) * (1 - ramp(T(f), T(422), T(6)));
  return {
    turnR: (f - 346) / RING_P, ampR: 1 - 0.75 * strain, lock: Math.max(0, spring(f, 359, 0.7, 4)), glint: wob(f, 363, 1, 8),
    glowH: ramp(T(f), T(371), T(3)) * (1 - ramp(T(f), T(384), T(5))), glowF: ramp(T(f), T(381), T(3)) * (1 - ramp(T(f), T(394), T(5))),
    strain, strainPh: strain > 0 ? Math.sin((f - 395) * 0.9) : 0, sweat: ramp(T(f), T(410), T(10)), sheepish: ramp(T(f), T(426), T(8)),
    wiggleL: f >= 430 && f < 446 ? Math.sin(((f - 430) / 16) * Math.PI * 3) * Math.sin(((f - 430) / 16) * Math.PI) : 0,
  };
};
/** THE PUPPET RIG (shot 2; world; shared by body (the bars, tags, padlock, strings) and cast (the puppeteer's hands ON the grips, the
 *  marionette's hands + feet ON the string ends)). side "R" | "L". C (the bar centre), grip (the puppeteer's grip = the bar centre top),
 *  ang (the bar's roll, rad), hand / foot (the bar's two string anchors: the outer end -> the marionette's hand, the inner end -> its foot),
 *  tag (the "R" / "L" tag disc centre, TAG_D across). */
export const barAt = (id: number, t: number, side: "R" | "L") => {
  const B = brainAt(id, t), sd = side === "R" ? -1 : 1, c0 = side === "R" ? BAR_R_C : BAR_L_C;
  const th = Math.PI / 2 - 2 * Math.PI * B.turnR, r = side === "R" ? MARI_CIRCLE_R * B.ampR : 0;
  const dx = side === "R" ? r * Math.cos(th) : 0.03 * B.wiggleL, dy = side === "R" ? r * Math.sin(th) : 0.02 * Math.abs(B.wiggleL);
  const ang = side === "R" ? 0.12 * B.strain * B.strainPh : 0.25 * B.wiggleL;
  const C: V3 = at(BRAIN, c0[0] + dx, c0[1] + dy, c0[2]);
  const end = (k: number): V3 => [C[0] + k * Math.cos(ang) * BAR_W / 2, C[1] + k * Math.sin(ang) * BAR_W / 2, C[2]];
  return { C, grip: [C[0], C[1] + 0.03, C[2]] as V3, ang, hand: end(sd), foot: end(-sd * 0.55), tag: end(sd * 1.25) };
};
/** THE MARIONETTE's string ends (shot 2; world): its hands + feet follow their bar's motion (the R hand and R foot move TOGETHER: same
 *  offset), the soles of the marionette at MARI_L (seated on its tiny chair) */
export const marionetteAt = (id: number, t: number) => {
  const R = barAt(id, t, "R"), L = barAt(id, t, "L"), r0 = at(BRAIN, ...BAR_R_C), l0 = at(BRAIN, ...BAR_L_C);
  const dR: V3 = [R.C[0] - r0[0], R.C[1] - r0[1], 0], dL: V3 = [L.C[0] - l0[0], L.C[1] - l0[1], 0];
  const m = (p: V3, d: V3): V3 => at(BRAIN, p[0] + d[0], p[1] + d[1], p[2]);
  return { handR: m(MARI_HAND_R, dR), footR: m(MARI_FOOT_R, dR), handL: m(MARI_HAND_L, dL), footL: m(MARI_FOOT_L, [0, 0, 0]), soles: at(BRAIN, ...MARI_L) };
};

/** THE TURN (shot 3, the room). reach (0..1 his LEFT hand up from the seat edge to the blind's pull ring 448-460: blindAt.ring), grip (0..1
 *  the hand closed ON the ring 456-466), yank (0..1 the pull-down 463-466), release (0..1 the hand lets go + returns to the seat edge OUT
 *  THROUGH HIS SIDE 466-482), blind (0..1 the blind's DOWN fraction: 0.5 half down; the yank pulls it to 0.56; it SNAPS UP 466-476 with a
 *  bounce: body blindAt), spin (the roller's spin, rad), flood (0..1 = the LOOK ramp 463-482), squint (0..1 468-480), sly (0..1 the sly grin
 *  at the lens 482-500). */
export const turnAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { reach: 0, grip: 0, yank: 0, release: 0, blind: id === 2 ? 0 : 0.5, spin: 0, flood: 0, squint: 0, sly: 0 };
  const snap = f < 466 ? 0 : keys(f, [[466, 0], [473, 1.04], [476, 0.98], [479, 1]])[0];
  return {
    reach: ramp(T(f), T(448), T(12)), grip: ramp(T(f), T(456), T(4)) * (1 - ramp(T(f), T(466), T(2))), yank: ramp(T(f), T(463), T(3)),
    release: ramp(T(f), T(466), T(16)), blind: f < 466 ? 0.5 + 0.06 * ramp(T(f), T(463), T(3)) : 0.56 * (1 - snap),
    spin: f < 466 ? 0 : 14 * glide((f - 466) / 14), flood: ramp(T(f), T(463), T(19)), squint: ramp(T(f), T(468), T(3)) * (1 - ramp(T(f), T(480), T(6))),
    sly: ramp(T(f), T(482), T(6)) * (1 - ramp(T(f), T(500), T(8))),
  };
};
/** THE TWIST (shot 3, 495-662). sly (see turnAt), effort (0..1 a tiny "here goes" brace 514-527), easy (the EASY spring on 555: a big
 *  delighted grin, eyes closed happy, a seat bounce, sparkles off both trails; ~1 held to 578), bounce (envelope 555: the seat bounce),
 *  smug (0..1 relaxed + smug 578-662: leaning back a touch, eyebrows up, both still going), link (0..1 THE LINK BEADS between his RIGHT hand
 *  (on the seat edge) and his RIGHT foot + the little padlock icon: flash on "locks" 599, two pulses on "same side" 611 + 618, fading by
 *  640), free (0..1 a sparkle on the free LEFT hand 603-630). */
export const twistAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { effort: 0, easy: 0, bounce: 0, smug: 0, link: 0, free: 0 };
  return {
    effort: ramp(T(f), T(514), T(5)) * (1 - ramp(T(f), T(540), T(8))), easy: Math.max(0, spring(f, 553, 0.5, 6)) * (1 - ramp(T(f), T(578), T(10))),
    bounce: wob(f, 555, 1, 6), smug: ramp(T(f), T(578), T(10)),
    link: Math.max(ramp(T(f), T(597), T(4)) * (1 - ramp(T(f), T(632), T(10))), wob(f, 611, 1, 5), wob(f, 618, 1, 5)), free: ramp(T(f), T(603), T(5)) * (1 - ramp(T(f), T(630), T(8))),
  };
};
/** FOLLOW + THE LOOP (shot 4, the room, the hook's light; the right foot keeps circling CW: footAt). sign (0..1.06 the FOLLOW sign in his LEFT
 *  hand's grip, high beside his head screen-right: it rises 664-672 (overshoot), held; 0 from 724), grin (0..1 666-718), wink (envelope 703
 *  "facts"), poof (0..1 the sign shrinks into puffs 718-724), host (0..1 he swings back into the HOOK pose 722-746: the left hand down
 *  through his SIDE to the seat edge, the right palm out presenting the foot), pump (the hookAt pump idle, loop-safe, fading in 734-746),
 *  dare (0..1 the frame-0 dare face 726-744). THE LOOP rule: at 753 every value equals hookAt / footAt at 0 and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, wink: 0, poof: 0, host: 0, pump: 0, dare: 0 };
  if (id !== 4) return Z;
  return {
    sign: f < 664 || f >= 724 ? 0 : keys(f, [[664, 0], [669, 1.06], [672, 1]])[0], grin: ramp(T(f), T(666), T(6)), wink: wob(f, 703, 1, 7),
    poof: ramp(T(f), T(718), T(6)), host: keys(f, [[722, 0], [746, 1]])[0], pump: cycSin(f) * ramp(T(f), T(734), T(12)), dare: ramp(T(f), T(726), T(18)),
  };
};
// ---------------- BEAN's BODY CONTRACT (the spare / smell BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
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
 *  the middle knuckle raised. THE ONLY EXTENDED FINGER is the INDEX of the hand drawing THE SIX ("point": index out along the trail,
 *  the THUMB VISIBLE, the other three fingers CURLED; it never points straight up at the lens, never edge-on: safeTurn(.., keepIndex)).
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
/** THE ROOM (local to HOME; shots 1, 3, 4). A cosy sitting room at golden hour (floor GROUND_Y, x ROOM_X0..ROOM_X1, the back wall ROOM_BACK_Z,
 *  the front wall ROOM_FRONT_Z behind every camera, ceiling ROOM_CEIL). BEAN SITS on THE CHAIR at BEAN_L (the chair's footprint centre;
 *  seat CHAIR_SEAT_H, CHAIR_W wide, its back toward -z; armless so the arms swing free), facing +z (toward the cameras). THE WINDOW is in the
 *  RIGHT-HAND WALL of the room (x ROOM_X1 = on BEAN's LEFT, screen-right in the front cameras): centre WIN_C, WIN_W along z x WIN_H; THE
 *  ROLLER BLIND hangs inside it from its roller at BLIND_TOP (body blindAt: half down in 1 + 4, snapping up at THE TURN), its PULL RING
 *  hangs RING_DROP below the blind's bottom bar at x BLIND_X, z RING_Z (BEAN's LEFT-hand grip target). Outside: a garden + the low sun
 *  (ROOM_SUN_BEARING / EL: it streams in through the window = the visible source). THE SIDE TABLE behind BEAN on his left (SIDE_L, top
 *  SIDE_H) with THE FISHBOWL (FISH_L its base centre, FISH_R): the goldfish swims circles in step with his foot (the background gag: it
 *  switches too at 293, and keeps clockwise in the twist). A table LAMP (LAMP_L its base, the shade at LAMP_H; a warm visible source). */
export const ROOM_X0 = -3.4, ROOM_X1 = 0.62, ROOM_BACK_Z = -1.6, ROOM_FRONT_Z = 4.6, ROOM_CEIL = 2.6;
export const BEAN_L: V3 = [0, GROUND_Y, 0];
/** (kit compat) the hook spot = BEAN_L */
export const BEAN_HOOK_L: V3 = BEAN_L;
export const CHAIR_SEAT_H = 0.46, CHAIR_W = 0.46, CHAIR_D = 0.44, CHAIR_BACK_H = 0.95;
/** BEAN's seated HIP height (his pelvis on the cushion) */
export const SEAT_HIP_Y = CHAIR_SEAT_H + 0.05;
export const WIN_C: V3 = [ROOM_X1, 1.42, -0.35], WIN_W = 1.1, WIN_H = 1.3;
export const BLIND_TOP = WIN_C[1] + WIN_H / 2 + 0.06, BLIND_X = ROOM_X1 - 0.07, RING_Z = WIN_C[2] + 0.36, RING_DROP = 0.38; // (QA fix B13) the ring hangs lower: his reach bends at the elbow
// (QA fix B11) the side table out from behind his left shoulder (toward the window + forward), the bowl + fish bigger
export const SIDE_L: V3 = [0.38, GROUND_Y, -0.55], SIDE_H = 0.62;
export const FISH_L: V3 = [SIDE_L[0], SIDE_H, SIDE_L[2]], FISH_R = 0.17;
export const LAMP_L: V3 = [-1.25, GROUND_Y, -1.3], LAMP_H = 1.05;
export const ROOM_SUN_BEARING = 345, ROOM_SUN_EL = 7;
/** THE TRAIL PLANE (both trails, every room shot): a vertical plane facing the front cameras (yawed TRAIL_YAW toward BEAN's right-front,
 *  where the trick cameras sit); TRAIL_U = its screen-right axis (world), +y = up. Clockwise / the "6" are defined AS SEEN FROM THE FRONT. */
export const TRAIL_YAW = -0.4;
export const TRAIL_U: V3 = [Math.cos(TRAIL_YAW), 0, -Math.sin(TRAIL_YAW)];
/** THE FOOT CIRCLE (BEAN's RIGHT toe tip; footAt): centre FOOT_C (the foot raised + stuck out forward), radius FOOT_R; FOOT_REST = the toe
 *  on the floor (foot down). Cast solves the right leg so the TOE TIP lands ON footAt.tip (the knee bends up + out, never across the other
 *  leg; no stretched shin: if it cannot reach, TELL THE LEAD and the lead moves FOOT_C). */
export const FOOT_C: V3 = [-0.35, 0.31, 0.53], FOOT_R = 0.13, FOOT_REST: V3 = [-0.22, 0.03, 0.44];
/** THE SIX (sixAt; the INDEX fingertip): the centres per hand (R = his right, screen-left; L = his left, screen-right: OUT at his sides,
 *  in front of the shoulders, the top below his chin line: never near his face), the 6's shape in the trail plane (metres, x = TRAIL_U,
 *  y = up, from the centre): the stem from SIX_TOP via SIX_STEM_CTRL (a quadratic curve) down to the bowl's leftmost point; the bowl round
 *  SIX_BOWL, radius SIX_R, counter-clockwise on screen. */
export const SIX_C: Record<"R" | "L", V3> = { R: [-0.43, 0.8, 0.22], L: [0.45, 0.8, 0.22] };
/** (QA fix A5) the 6 drawn 1.3x bigger (it must read as a "6" at phone size) */
const SIX_K = 1.3;
export const SIX_TOP: [number, number] = [0.085 * SIX_K, 0.18 * SIX_K], SIX_STEM_CTRL: [number, number] = [-0.11 * SIX_K, 0.17 * SIX_K], SIX_BOWL: [number, number] = [0, -0.07 * SIX_K], SIX_R = 0.11 * SIX_K;

/** THE BRAIN (local to BRAIN; shot 2): a cosy pink puppet-theatre attic (floor GROUND_Y, x BR_X0..BR_X1, back wall BR_BACK_Z, front wall
 *  BR_FRONT_Z behind every camera, ceiling BR_CEIL) with TWO round EYE WINDOWS high in the back wall (EYE_C centres, EYE_D across: the low sun
 *  BRAIN_SUN_BEARING / EL behind them = the visible source), a hanging bulb (BULB_L). THE STAGE: a little puppet stage (STAGE_L its front
 *  centre on the floor, STAGE_W x STAGE_D, top STAGE_H, footlights along its front edge); THE MARIONETTE sits on its tiny chair on the stage
 *  (MARI_L its soles, MARI_SC its scale vs BEAN; its rest hand / foot points MARI_HAND_* / MARI_FOOT_* = the string ends at rest). THE
 *  GANTRY behind the stage (GANTRY_L its centre, top GANTRY_H, a rail): THE PUPPETEER stands on it (PUPPET_L his soles, PUPPET_SC). THE BARS
 *  (barAt): the RED "R" bar centred BAR_R_C (screen-left: over the marionette's RIGHT side) and the BLUE "L" bar BAR_L_C (screen-right),
 *  BAR_W long, held in the puppeteer's RIGHT / LEFT hand (no crossing); the R bar circles MARI_CIRCLE_R; each tag disc TAG_D across with
 *  its letter TAG_H tall (>= 6 % of the frame height in C2brain). THE PADLOCK (LOCK_L, on the R bar, under the grip; body). */
export const BR_X0 = -2.4, BR_X1 = 2.4, BR_BACK_Z = -2.0, BR_FRONT_Z = 3.4, BR_CEIL = 3.4;
export const EYE_C: [V3, V3] = [[-0.85, 2.25, BR_BACK_Z], [0.85, 2.25, BR_BACK_Z]], EYE_D = 0.95;
export const BULB_L: V3 = [0.9, 2.95, -0.3];
export const STAGE_L: V3 = [0, GROUND_Y, -0.15], STAGE_W = 1.3, STAGE_D = 0.8, STAGE_H = 0.55;
export const MARI_SC = 0.56; // (QA fix B15) the marionette bigger: its hand + foot circling together must read
export const MARI_L: V3 = [0, STAGE_H, -0.45];
export const MARI_HAND_R: V3 = [-0.2, STAGE_H + 0.42, -0.3], MARI_HAND_L: V3 = [0.2, STAGE_H + 0.42, -0.3];
export const MARI_FOOT_R: V3 = [-0.08, STAGE_H + 0.12, -0.2], MARI_FOOT_L: V3 = [0.08, STAGE_H + 0.05, -0.25];
export const GANTRY_L: V3 = [0, GROUND_Y, -1.1], GANTRY_H = 0.95;
export const PUPPET_L: V3 = [0, GANTRY_H, -1.05], PUPPET_SC = 0.85;
export const BAR_R_C: V3 = [-0.24, 1.64, -0.55], BAR_L_C: V3 = [0.24, 1.64, -0.55], BAR_W = 0.42, MARI_CIRCLE_R = 0.07;
export const TAG_D = 0.26, TAG_H = 0.2;
export const LOCK_L: V3 = [BAR_R_C[0], BAR_R_C[1] - 0.12, BAR_R_C[2] + 0.03];
export const BRAIN_SUN_BEARING = 262, BRAIN_SUN_EL = 9;

// ---------------- soles (world) ----------------
const Hm = (x: number, y: number, z: number): V3 => at(HOME, x, y, z);
const Br = (x: number, y: number, z: number): V3 => at(BRAIN, x, y, z);
const mixV = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** BEAN's SOLES (world): BEAN_L on his chair in every room shot (he never gets up). Shot 2 has no BEAN (returns BEAN_L). */
export const beanSoles = (_id: number, _t: number): V3 => Hm(...BEAN_L);
/** THE PUPPETEER's soles (world, shot 2: on the gantry) */
export const puppeteerSoles = (_id: number, _t: number): V3 => Br(...PUPPET_L);
/** THE MARIONETTE's soles (world, shot 2: on the stage, seated on its tiny chair) */
export const marionetteSoles = (_id: number, _t: number): V3 => Br(...MARI_L);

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
/** "Foot Six"'s things. THE TRAILS = light-painting: a white-hot core + a coloured glow, DOTTED / DASHED with sparkles (never a fat tube):
 *  the FOOT trail electric cyan (footTrail) with the CW arrow; after THE SWITCH the arrow turns hot red-pink (arrowFlip); the RIGHT-hand six
 *  gold (sixTrail), the LEFT-hand six of the twist lime (sixTrailL); THE LINK BEADS orange (link). BEAN's socks: big bright yellow with red
 *  stripes (the foot must read). The room: warm cream walls, honey floor, a teal rug, the mustard roller blind (it glows when the sun is
 *  behind it), a wooden chair with a red cushion. THE BRAIN: a pink cartoon attic with soft brain-fold wall patterns (cute, never
 *  anatomical), a wooden gantry, the RED "R" bar + the BLUE "L" bar (white letters with an ink edge on their tag discs), a brass padlock,
 *  cream strings. The FOLLOW sign = the pink pill. */
export const SX_PAL = {
  stripeRed: "#e0303a", stripeCream: "#fff0d8", skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a",
  sock: "#ffd23a", sockStripe: "#e0403a", sockDk: "#d8a01a",
  footTrail: "#3af0ff", footTrailHi: "#e8ffff", arrowFlip: "#ff3a6a", sixTrail: "#ffcf3a", sixTrailHi: "#fffbe0", sixTrailL: "#8aff5a", link: "#ff9a3a",
  wall: "#f4dcc0", wallDk: "#c8a888", skirting: "#fff4e4", floor: "#c8945a", floorDk: "#8a5a32", rug: "#2aa8a0", rugB: "#f0c060",
  chair: "#b8743a", chairDk: "#7a4a22", cushion: "#e0403a", blind: "#f0b040", blindDk: "#b8801a", ring: "#d8a83a", window: "#cfe6ff",
  sideTable: "#8a5a32", bowl: "#e8f6ff", water: "#8ad0f0", fish: "#ff8a2a", lampShade: "#f4b860", lamp: "#ffd27a",
  garden: "#7cc04a", gardenDk: "#3e8a3a", sky: "#ffc070", sun: "#ffd890",
  brainWall: "#f6b0c4", brainFold: "#e07a9a", brainFloor: "#c86a8a", brainFloorDk: "#9a4a6a", gantry: "#a8743a", gantryDk: "#6a4422",
  stage: "#6a4a9a", stageDk: "#3a2a5a", curtain: "#d83a4a", curtainDk: "#9a2030", footlight: "#ffe0a0", bulb: "#fff0c0",
  barR: "#e0303a", barRDk: "#9a1a22", barL: "#3a6ad8", barLDk: "#24478f", tagText: "#ffffff", string: "#fff4dc", lock: "#d8a83a", lockDk: "#8a6a2a",
  waistcoat: "#8a2a3a", waistcoatDk: "#5a1a24", shirt: "#fff8ee", mustache: "#f4f0e8", puppetHair: "#e8e4dc", wood: "#d8a870", woodDk: "#a8743a",
  follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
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
// your 0 foot 7 can't 14 do 21 THIS 26 | try 45 it 54 | (glide 58-96) lift 71 right 82 foot 88 | and 111 draw 116 circles 125 CLOCKWISE 137 |
// keep 169 going 179 | (glide 196-216) now 205 draw 211 SIX 221 ... right 248 hand 255 | your 275 foot 281 just 287 SWITCHED 293 direction 302
// | (push 299-317) RIGHT? 317 | your 346 (HARD CUT, THE BRAIN) BRAIN 352 LOCKS 361 the hand 373 and foot 383 on the same 395 side 402
// together 410 | [THE PAUSE 427-463; HARD CUT 448 THE ROOM] NOW 463 (THE TURN) weird 474 part 482 | (glide 495-514) try 503 ... LEFT 520
// hand 527 EASY 555 | your 578 brain 583 only 591 LOCKS 599 the same 611 side 618 | follow 662 (HARD CUT) facts 703 | THE LOOP glide 718-741
// -> C1hook STILL -> frame 0.
// ---- shot 1: THE HOOK + THE TEST + THE MEME (the room; BEAN on his chair; CAM PASS: the trick cameras are near-FRONTAL (x ~0) so the raised right leg never crosses the left, his right foot AND
// right hand read big; the window wall + the sun screen-right behind him; the watermark corner = plain back wall / ceiling) ----
// C1hook: frame 0 + THE LOOP's landing: BEAN BIG, his hair top BELOW the hook text (HOOK_CLEAR_Y 0.34 of the frame height), the circling
// foot + its CW trail whole (the circle's bottom above ~0.86: the captions sit below it from 45), the presenting palm inside the frame
const C1hook = (f: number) => K(f, Hm(0.05, 1.25, 3.0), Hm(-0.05, 1.15, 0.2), 47);
// C1foot: "Lift your right foot... draw circles clockwise. Keep it going.": his face + the raised foot + the CW circle BIG (head to the
// circle's bottom), the seat-gripping right hand
const C1foot = (f: number, d = 0) => K(f, Hm(-0.1, 0.88, 2.3 - 0.0004 * d), Hm(-0.1, 0.7, 0.25), 50);
// C1six: "Now draw a six ... switched direction": his face + the RIGHT hand drawing the six (screen-left, upper) + the foot circle (lower):
// both trails + both arrows whole; the fishbowl (screen-right behind him) readable
const C1six = (f: number, d = 0) => K(f, Hm(-0.04, 0.88, 2.4 - 0.0004 * d), Hm(-0.08, 0.69, 0.2), 50);
// C1meme: THE SIDE-EYE OF BETRAYAL: the head ~40 % of the frame height, the eyes' target (the foot) implied screen-left-down
const C1meme = (f: number, d = 0) => K(f, Hm(-0.3, 1.25, 1.55 - 0.0005 * d), Hm(-0.03, 1.15, 0.05), 40);
// ---- shot 2: THE BRAIN ----
// C2brain: the puppeteer (head to waist) on his gantry + BOTH bars with their "R" / "L" tags (>= 6 %) + the padlock + the marionette whole
// on its stage below + the strings between; the two eye windows (the sun) behind, below the watermark band; a slow push
const C2brain = (f: number, d = 0) => K(f, Br(0, 1.5, 2.7 - 0.0006 * d), Br(0, 1.38, -0.6), 50);
// ---- shot 3: THE TURN + THE TWIST (the room) ----
// C3turn: THE TURN in ONE frame: BEAN (whole, screen-left/centre) + his LEFT arm up to the ring + the whole window + the blind (screen-right)
// snapping up + the flood across him; the camera stays clear of everything
const C3turn = (f: number, d = 0) => K(f, Hm(-0.3, 1.15, 3.0 - 0.0004 * d), Hm(0.15, 0.97, -0.05), 46);
// C3twist: frontal: his RIGHT foot circling (screen-left, low) + his LEFT hand drawing the six (screen-right, upper) + his face, both trails
// + both arrows whole; the link beads (599+) between his right hand (seat edge, screen-left) and the right foot
const C3twist = (f: number, d = 0) => K(f, Hm(0.06, 0.9, 2.55 - 0.0004 * d), Hm(0.03, 0.71, 0.2), 50);
// ---- shot 4: FOLLOW (BEAN + the FOLLOW sign beside his head screen-right + the circling foot) + THE LOOP (glide back to C1hook) ----
const C4follow = (f: number, d = 0) => K(f, Hm(0.05, 1.2, 2.95 - 0.0005 * d), Hm(-0.02, 1.0, 0.2), 48);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(68), C1foot(96), C1foot(196, 100), C1six(216), C1six(299, 83), C1meme(317), C1meme(346, 29)],
  2: [C2brain(346), C2brain(448, 102)],
  3: [C3turn(448), C3turn(495, 47), C3twist(514), C3twist(662, 148)],
  4: [C4follow(662), C4follow(718, 56), C1hook(741), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the blind snap). Never on a key word's close-up, never at the loop. */
const KICKS: [number, number][] = [[466, 0.0012]];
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
// (752 == 0); steps only on the cuts. The meme close-up a touch more.
const DOFK: [number, number][] = [[0, 0.025], [58, 0.025], [96, 0.03], [299, 0.03], [317, 0.04], [345, 0.04], [346, 0.03], [447, 0.03], [448, 0.03],
  [661, 0.03], [662, 0.03], [718, 0.03], [741, 0.025], [TOTAL, 0.025]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
