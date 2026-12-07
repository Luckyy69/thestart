// "Trapdoor Throat" (YOU CAN'T BREATHE AND SWALLOW AT THE SAME TIME): Bean Stories short, timed to ~/swallow-short/voice/words.json (94
// words, last word "facts." ends 33.65 s = frame 1009; voice.wav 33.72 s; the two "try it" pauses are already in the voice at 126-156 and
// 184-214). TOTAL 1040 frames (34.67 s) = voice + a ~1 s loop tail (BEAN puts the FOLLOW sign down, picks up his juice and GULPS again:
// the mini level-crossing pops out of his collar, its barrier drops in front of his nose = frame 0).
// STYLE RULES (channel, binding): 1 SCRIPT a strange, personal, CHECKABLE fact in line one ("You can't breathe and swallow at the same
// time."): the viewer TRIES IT (swallow + breathe in: it can't be done), climbing to ONE twist: babies ALMOST can, because their voice box
// sits so high that milk flows around it like a river around a rock: "You could too... once."
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 18 frames, eased, never a whip) + HARD CUTS (277 "Your
// throat" INTO THE THROAT (a MATCH CUT: the push onto the GULP lump in BEAN's neck lands on the round orange JUICE BLOB in the cut-away
// mouth, same screen spot + size); 568 "Now" THE TURN (the nursery); 660 "Their voice box" INTO THE BABY THROAT (a MATCH CUT: the push
// onto the milk gulp in baby BEAN's neck lands on the round white MILK DROP at the teat); 884 "You could too" THE PEAK; 954 "Follow") +
// ONE SEAMLESS change (100 hook -> try) + THE LOOP (1039 flows into 0).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE PICNIC on a meadow hilltop in the low golden sun (long shadows across the grass,
// blue shade under the table, warm haze over the far valley) -> THE THROAT (a cut-away neck in a warm hazy sky, low sun from the front-
// right, blue shade down the pipes) -> **THE TURN "Now the weird part" (568, HARD CUT, a STILL camera): the NURSERY at dusk, curtains
// shut, everything in cool BLUE shade (one thin gold slit between the curtains); BEAN grabs both curtain edges (568-571) and FLINGS them
// apart (571-578, overshoot): the LOW SUN POURS in (a hot golden window-shaped shaft across the floor + the crib, long shadows, dust
// motes); look ramp dusk -> nursery 572-586. Cause (curtains + the sun beyond the window) and effect (shaft, warm room) in ONE frame**
// -> the BABY THROAT (warm, milky, soft) -> the sunny nursery (6 THE PEAK) -> the picnic again (7 FOLLOW = exactly the hook's light).
// 4 FACES one feeling per line; THE MEME ONLY at the peak: HARD CUT in at 884 ("You", snapped from 883.98), out on the HARD CUT 954
// ("Follow", snapped from 953.64): BABY BEAN (BEAN's hair tuft, red nose, a striped onesie: clearly baby BEAN) in TINY SUNGLASSES, SMUGLY
// drinking his bottle AND breathing (nose puffs) at the same time, a tiny bicep FLEX on "too...", and on "once." he slides the shades
// down his nose with one finger: a smug look over them.
// Facts (SCRIPT.md): every swallow briefly stops breathing ("swallow apnea", ~0.5-1.5 s): the larynx rises and the epiglottis folds down
// over the airway, so food goes into the oesophagus (back), not the trachea (front); air and food pathways CROSS in the pharynx. Newborns'
// larynx sits HIGH (epiglottis near the soft palate): liquid is channelled AROUND the larynx (lateral channels), so infants can coordinate
// suckling and breathing with only very short interruptions; the larynx descends in the first years. In the cartoon: "the trapdoor" = the
// epiglottis, "the voice box ROCK" = the larynx, "air beans" = airflow, "the level crossing" = the pharynx. Say "air", "food", "milk",
// "windpipe", "trapdoor": no anatomy cutaways, no gore, nothing gross (the cut-away neck is a cosy cartoon set, never real anatomy).
// Every character GENERIC: no real people, no likenesses, no logos, no brands (a generic juice glass + jug, a generic baby bottle, a generic
// crossing sign, a generic STOP sign, a generic rubber duck; the FOLLOW sign is a generic pill). Watermark + captions on (Swallow.tsx).
// World units metres. PLACES:
//   HOME (0,0,0)       THE PICNIC: a sunny meadow hilltop in the low golden sun (shots 1-2 hook / try, 7 FOLLOW + the loop): a checked
//                      picnic blanket, a little picnic TABLE screen-right (the juice JUG, a plate of sandwiches, a SQUIRREL), a basket, a
//                      far valley + hills into the haze. BEAN stands at BEAN_L; in the hook he is in 3/4 profile facing screen-right (+x),
//                      head tipped back GULPING from a huge glass of juice; from ~50 he faces the lens (+z). Cameras at +z.
//   THROAT (1000,0,0)  THE TRAPDOOR THROAT: BEAN's head + neck as a giant CUT-AWAY (profile, facing +x, the cut face on z = 0 toward the
//                      cameras): the NOSE tunnel (front-top), the MOUTH + the TONGUE slide (front-middle), THE CROSSING (the pharynx: a
//                      cartoon LEVEL CROSSING where the AIR lane and the FOOD lane cross, crossbuck + two lamps), the WINDPIPE hole under
//                      the crossing with THE TRAPDOOR (front, "AIR", down to the lungs), the FOOD PIPE (back, "FOOD", down to the tummy).
//   NURSERY (2000,0,0) THE NURSERY: a cosy room, the WINDOW + CURTAINS on the back wall (THE TURN's cause), THE CRIB screen-right with baby
//                      BEAN in it (shot 4 + 6 THE PEAK), a slowly turning mobile, a rug, toys.
//   BABY (3000,0,0)    THE BABY THROAT: baby BEAN's (chubbier) head + neck as a cut-away (profile, facing +x): the VOICE BOX = a big round
//                      ROCK that sits HIGH (it rises on "sits so high"), the MILK RIVER from the bottle teat at the mouth flowing AROUND both
//                      sides of the rock into the food pipe, the AIR beans strolling from the nose straight down a tunnel IN the rock.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1040;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1664000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
export const THROAT: V3 = [1000, 0, 0];
export const NURSERY: V3 = [2000, 0, 0];
export const BABY: V3 = [3000, 0, 0];

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the picnic; still 0-44, glide to the front 44-64) ----
  you: 0,         // frame 0 = the SCROLL-STOPPER: BEAN big (~50 % of the frame height) in 3/4 profile in the low sun, head tipped back, GULPING
                  //   from a HUGE glass of orange juice (cheeks full, a GULP lump bobbing in his neck: glug period 13), while a tiny cartoon
                  //   LEVEL CROSSING has sprung out of his collar (post + crossbuck + two red lamps blinking alternately, period 16) and its
                  //   striped BARRIER ARM is DOWN in front of his NOSE: two little AIR BEANS (fluffy clouds) wait outside it, foot-tapping
  breathe: 15,    // "can't BREATHE": one air bean tries to duck under the barrier: BONK, bounces back (15-21)
  swallow: 28,    // "and SWALLOW": the BIG swallow: the lump drops down his neck (28-34: GULP), the glass comes down (30-40)
  lift: 33,       //   the barrier LIFTS (33-38: ding), the air beans RUSH into his nostrils (37-44), he GASPS "HAAH" (40-52), the crossing
  gasp: 40,       //   folds back into his collar (44-52)
  time: 53,       // "at the same TIME": he turns to the lens (48-62) as the camera glides to the front (44-64)
  try: 72,        // "TRY IT (83).": he POINTS AT THE VIEWER (70-76, held to 92: a REAL 3D arm + hand, foreshortened at the lens), the
  it: 83,         //   glass in his other hand at his side
  // ---- shot 2 TRY IT (seamless at 100; the camera STILL 108-260) ----
  swallow2: 107,  // "SWALLOW...": the push to C2try (88-108); he sips (102-108) and SWALLOWS: the lump goes halfway down his neck and HOLDS
  pause1: 126,    //   there (112-250): eyes squeezed, concentrating. THE PAUSE 1 (126-156): the VIEWER swallows. CALM: the camera holds, one
                  //   slow blink (140-146), ONE gentle gag: the SQUIRREL on the table stuffs an acorn and gulps it too (128-150)
  and: 156,       // "and BREATHE (163) IN (173).": he tries to inhale mid-swallow: nostrils flare, chest heaves (160-176); the mini
  breathe2: 163,  //   crossing POPS out of his collar again (160-164: spring) and its barrier DROPS in front of his nose (166-170: ding-ding):
  inn: 173,       //   the air beans bump into it (172: BONK); his eyes pop open (172)
  pause2: 184,    // THE PAUSE 2 (184-214): FROZEN like a buffering video: a BUFFERING SPINNER fades in over his head (184-190) and turns
                  //   slowly (continuous, never a strobe); BEAN frozen wide-eyed, one sweat drop sliding slowly (190-240); the squirrel frozen
                  //   mid-gulp too (186-214). CALM: nothing else moves
  at: 214,        // "AT the same TIME (231).": the strain grows (214-246: red face + puffed cheeks + bulging eyes: CUMULATIVE, only grows)
  time2: 231,
  you2: 246,      // "You CAN'T (251).": the spinner POPS into a little "X" (250); he gives up: PAH exhale (250-262), the lump finally drops
  cant2: 251,     //   (250-256), the barrier lifts (252-258) + the crossing folds away (258-266), the air beans rush in, he slumps (252-266)
  push: 260,      // the camera PUSHES onto his NECK (260-277) as he gulps once more (a GULP lump at his throat 266-277 = the match)
  // ---- shot 3 THE THROAT (HARD CUT 277: the match cut onto the JUICE BLOB in the cut-away mouth) ----
  your: 277,      // "Your THROAT (282) has one PIPE (301) for AIR (313)": the pull back from the juice blob (277-298) to the whole cut-away
  air: 313,       //   neck (C3wide); the AIR lane lights + its "AIR" sign pops (301-318), AIR BEANS march in from the nose, down the back wall,
                  //   across the crossing and down the WINDPIPE (from 280: continuous)
  food: 333,      // "and one for FOOD (333)...": the FOOD lane lights + its "FOOD" sign pops (324-345), a crumb bean slides down the food pipe
  cross: 360,     // "and they CROSS (360).": both lanes' arrows draw + flash where they cross; the CROSSBUCK pops up at the crossing (360)
  so: 382,        // "So every time you SWALLOW (408),": the glide to C3cross (375-395), held; the JUICE BLOB (waiting on the tongue since
  swallow3: 408,  //   277) slides down the tongue toward the crossing (388-452); the crossing LAMPS start blinking (410-540, 4-frame alternation)
  trapdoor: 438,  // "a little TRAPDOOR (438) SLAMS (453) over your WINDPIPE (473)...": THE TRAPDOOR rises a touch (anticipation 444-450)
  slam: 455,      //   and SLAMS shut over the windpipe hole (450-455; impact 455: SLAM!, dust, a camera kick); the air beans pile up behind
  windpipe: 473,  //   the stop line (456-500: only grows); the juice blob slides OVER the shut trapdoor (462-490) into the food pipe (490-530)
  breathing: 510, // "and your BREATHING STOPS (520).": a crossing-guard air bean raises a big STOP sign (503-510, held to 546); every air
  stops: 520,     //   bean FREEZES mid-step holding its breath (cheeks puffed, turning blue: 510-540)
  reopen: 540,    // the blob is gone: the trapdoor springs back open (540-548), the air beans RUSH down the windpipe (546-566: relief)
  // ---- shot 4 THE TURN + THE NURSERY (HARD CUT 568: a STILL camera, then a glide to the crib) ----
  now: 568,       // "NOW the WEIRD (576) PART (584).": the dim, blue nursery, the curtains shut (a gold slit); BEAN (back 3/4 to the camera)
  fling: 571,     //   grabs both curtain edges (568-571) and FLINGS them apart (571-578, overshoot 576): THE LOW SUN POURS IN (the look ramp
  weird: 576,     //   dusk -> nursery 572-586: a hot window-shaped shaft across the floor + the crib, dust motes); baby BEAN in the crib
                  //   blinks into the light (578-590), then beams; BEAN turns to the lens, eyebrows up (586-598)
  babies: 609,    // "BABIES (609) almost CAN (630).": the glide to the crib (598-618); baby BEAN sits up drinking his bottle (glug) AND
  can: 630,       //   breathing (little nose puffs every 15 frames) at the same time; adult BEAN's head peeks over the crib rail, jealous
                  //   (622-645); the push onto the baby's neck (645-660: a milk gulp lump = the match)
  // ---- shot 5 THE BABY THROAT (HARD CUT 660: the match cut onto the milk drop at the baby's mouth) ----
  their: 660,     // "Their VOICE BOX (668) SITS (684) so HIGH (697)...": the pull back (660-682) to the whole baby cut-away (C5wide); the
  sits: 684,      //   VOICE BOX ROCK rises (684-700, overshoot 696) to sit HIGH (its top chimney reaching the back of the nose); a dotted
  high: 697,      //   ghost outline shows where a grown-up's sits (low) (690-760)
  milk: 719,      // "MILK (719) FLOWS (727) around it,": the glide to C5river (712-732, from above-front); the MILK RIVER pours from the
  flows: 727,     //   bottle teat at the mouth and its front SPLITS around BOTH sides of the rock (719-745: only grows), rejoining behind it
  river: 757,     // "like a RIVER (757) around a ROCK (777).": a little rubber DUCK floats down the front channel round the rock (748-800)
  rock: 777,
  so2: 805,       // "So a baby can DRINK (826) and BREATHE (837) almost at ONCE (861).": the glide to C5both (790-808); AIR BEANS stroll in
  drink: 826,     //   from the nose and straight down the tunnel IN the rock (from 790: continuous) while the milk flows on both sides; both
  breathe3: 837,  //   crossing lamps GREEN (826-884); an air bean waves at the duck (840-856)
  once: 861,
  // ---- shot 6 THE PEAK (HARD CUT 884 in, 954 out) ----
  peak: 884,      // "You could TOO (896)... ONCE (929).": THE MEME (rule 4): baby BEAN close-up in the sunny crib in TINY SUNGLASSES,
  too: 896,       //   smugly drinking + breathing at once; the bicep FLEX (896-904, held, a bump 906-910); on "once." he slides the shades
  once2: 929,     //   down with one finger (926-932): a smug look over them, one eyebrow up; held to the cut
  // ---- shot 7 FOLLOW + THE LOOP (HARD CUT 954) ----
  follow: 954,    // "FOLLOW for more weird body FACTS (994).": BEAN at the picnic holds up the FOLLOW sign (954-966: dip, up, bounce, held);
  facts: 994,     //   a WINK (998-1008: ONE eye); THE LOOP: the sign goes down out of frame (1010-1018), he picks up the glass (1014-1024),
  loop: 1008,     //   turns back to 3/4 profile + tips his head back into the GULP (1018-1034), the crossing pops out (1028-1034), the barrier
  end: 1040,      //   drops (1034-1040), the air beans arrive (1024-1038); the camera glides back to C1gulp (1008-1040) = frame 0
} as const;

export const FLASHES: number[] = [BEAT.peak]; // THE PEAK punch (one decaying flash, no strobe)

export type Look = "sun" | "throat" | "dusk" | "nursery" | "baby" | "meme";
export type Place = "home" | "throat" | "nursery" | "baby";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 100, look: "sun", place: "home", light: "golden" },        // THE HOOK: "You can't breathe and swallow at the same time. Try it." (0-90)
  { id: 2, a: 100, b: 277, look: "sun", place: "home", light: "golden" },      // TRY IT (seamless): "Swallow... and breathe in. At the same time. You can't." (107-264) + THE PAUSES (126-156, 184-214)
  { id: 3, a: 277, b: 568, look: "throat", place: "throat", light: "golden" }, // THE THROAT (HARD CUT, match): "Your throat has one pipe ... and your breathing stops." (277-537)
  { id: 4, a: 568, b: 660, look: "dusk", place: "nursery", light: "golden" },  // THE TURN (HARD CUT; dusk -> nursery 572-586): "Now the weird part. Babies almost can." (568-644)
  { id: 5, a: 660, b: 884, look: "baby", place: "baby", light: "golden" },     // THE BABY THROAT (HARD CUT, match): "Their voice box sits so high ... almost at once." (660-875)
  { id: 6, a: 884, b: 954, look: "meme", place: "nursery", light: "golden" },  // THE PEAK (HARD CUT in + out): "You could too... once." (884-946)
  { id: 7, a: 954, b: 1040, look: "sun", place: "home", light: "golden" },     // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (954-1009)
];
/** dissolve lengths (frames) INTO shot id. None in this short. */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["dusk", "nursery", 572, 586, "nursery"],   // THE TURN "Now the weird part": the curtains fly open, the low sun pours into the nursery
];
/** shots that share another shot's (frozen) sun: the picnic (2 + 7 share the hook's: THE LOOP needs 1039 -> 0 seamless); THE PEAK (6)
 *  shares the nursery's (4: its ramp lands on the nursery sun) */
export const SUN_FROM: Record<number, number> = { 2: 1, 7: 1, 6: 4 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };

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
const lerp3 = (A: V3, B: V3, u: number): V3 => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u];
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];

// ---------------- the screen-space overlay (Swallow.tsx composes it; owner: interior, ov_*.tsx) ----------------
/** THE PROMPT "SWALLOW + / BREATHE IN" (ov_prompt.tsx), in FINAL-OUTPUT pixels (viewBox 0 0 1440 2560): a hand-lettered chalk-slate
 *  sticker (cream chalk on a dark slate in a wooden frame, inked, tilted ~ -4 deg), two lines "SWALLOW +" / "BREATHE IN" (spelled exactly;
 *  cap height >= 150 px = 6 % of the frame height), a small DRAWN gulp icon. It POPS in (102-108: scale 0 -> 1.12 -> 1, eased), STILL
 *  through both pauses, and out (240-246: a quick shrink + tilt) before "You can't." box = [x0, y0, x1, y1]: the UPPER BAND (below the
 *  watermark corner x < 560, y 190-300), never over BEAN's face, his nose barrier or the buffering spinner (the cam pass frames BEAN's
 *  head + the spinner BELOW the box: y > 900 in output pixels). */
export const PROMPT = { f0: 102, f1: 246, box: [178, 318, 1262, 748] as [number, number, number, number], lines: ["SWALLOW +", "BREATHE IN"], tilt: -4, w: 1440, h: 2560 };
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** which 3D layers Swallow.tsx draws at global frame f (no dissolves: one layer) */
export const layersAt = (f: number): { id: number; alpha: number; fr?: number; hidden?: boolean }[] => [{ id: shotAt(f).id, alpha: 1 }];
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** ONE timeline per run of seamless shots (state = a function of the global t; nothing may change across the seam 99/100 except continuous
 *  motion): the picnic 1-2 (inHome). THE LOOP: shot 7's last frame (1039) flows into frame 0: endAt at 1040 == homeAt at 0 (camera, BEAN's
 *  gulp pose, the glass, the mini crossing + barrier + lamps, the waiting air beans, the light, every periodic background gag: periods must
 *  divide 1040 = 2^4 * 5 * 13, e.g. 8, 10, 13, 16, 20, 26, 40, 52, 65, 80, 104, 130, 208, 260, 520). */
export const inHome = (id: number) => id === 1 || id === 2;
export const inPicnic = (id: number) => id === 1 || id === 2 || id === 7;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;

// ---------------- story state (pure functions of (id, t)) ----------------
/** the GULP cycle (frame 0 + THE LOOP): the lump bobs down his neck once every GLUG_P frames (glugAt = its fall 0..1; frame 0 = mid-bob),
 *  the mini crossing's lamps alternate every LAMP_P / 2 frames (lampAt = -1 / +1). Pure functions of (f mod 1040): THE LOOP. */
export const GLUG_P = 13, LAMP_P = 16;
export const glugAt = (f: number) => (((((f % GLUG_P) + GLUG_P) % GLUG_P) + GLUG_P * 0.5) % GLUG_P) / GLUG_P;
export const lampAt = (f: number) => (Math.floor((((f % TOTAL) + TOTAL) % TOTAL) / (LAMP_P / 2)) % 2 ? 1 : -1);
/** THE PICNIC, shots 1-2 (ONE timeline, global t; local to HOME). The hook pose (frame 0): sip 1 (the huge glass tipped at his lips),
 *  tilt 1 (head tipped back), cheeks 1 (full), glug (the lump bobbing: glugAt), crossing 1 (the mini level crossing sprung out of his
 *  collar), barrier 1 (its arm DOWN in front of his nose), wait 1 (two air beans waiting outside the barrier). THE LOOP: endAt at 1040 ==
 *  these values at 0.
 *  airTry (0..1 an air bean ducks under the barrier + BONKs 15-21), swallow (0..1 the big lump drops 28-34), lower (0..1 the glass comes
 *  down 30-40; 1 = at his side), airIn (0..1 the air beans rush into his nostrils 37-44 and again 254-262), gasp (0..1 "HAAH" 40-52),
 *  turn (0..1 3/4 profile -> the lens 48-62), point (0..1 the point at the viewer 70-76, held, back 92-100), sip2 (0..1 the try sip 102-108,
 *  lowered 112-120), hold (0..1 the lump STUCK halfway down his neck 110-250: concentrating), blink (a slow blink 140-146), squirrel (0..1
 *  the squirrel stuffs + gulps an acorn 128-150; frozen mid-gulp to 214; done 214-230), inhale (0..1 he tries to breathe in 160-168, held
 *  to 248), bulge (0..1 his eyes pop 172-176, then grow with the strain), buffer (0..1 the BUFFERING spinner over his head 184-190 in, to
 *  250), spin (rad, its continuous turn), sweat (0..1 a sweat drop slides 190-240), strain (0..1 the red face + puffed cheeks 214-246:
 *  CUMULATIVE, only grows), pop (the spinner -> "X" pop envelope at 250), giveUp (0..1 PAH + slump 250-266), gulp3 (0..1 the nervous gulp
 *  lump for the match cut 266-277), push (0..1 the camera push onto his neck 260-277). */
export const homeAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sip: 0, tilt: 0, cheeks: 0, glug: 0, crossing: 0, barrier: 0, wait: 0, airTry: 0, swallow: 0, lower: 0, airIn: 0, gasp: 0, turn: 0, point: 0, sip2: 0, hold: 0, blink: 0, squirrel: 0, inhale: 0, bulge: 0, buffer: 0, spin: 0, sweat: 0, strain: 0, pop: 0, giveUp: 0, gulp3: 0, push: 0 };
  if (!inHome(id)) return Z;
  const rel = 1 - ramp(t, T(250), T(10));
  return {
    ...Z,
    sip: 1 - ramp(t, T(30), T(10)), tilt: 1 - ramp(t, T(30), T(8)), cheeks: f < 28 ? 1 : 1 - ramp(t, T(28), T(6)), glug: f < 28 ? glugAt(f) : 0,
    crossing: 1 - ramp(t, T(44), T(8)) + ramp(t, T(160), T(4)) * (1 - ramp(t, T(258), T(8))),
    barrier: 1 - ramp(t, T(33), T(5)) + ramp(t, T(166), T(4)) * (1 - ramp(t, T(252), T(6))),
    wait: 1 - ramp(t, T(37), T(4)) + ramp(t, T(164), T(6)) * (1 - ramp(t, T(254), T(4))),
    airTry: pulse(t, T(15), T(3), T(1), T(2)), swallow: ramp(t, T(28), T(6)), lower: ramp(t, T(30), T(10)),
    airIn: ramp(t, T(37), T(7)) * (1 - ramp(t, T(160), T(4))) + ramp(t, T(254), T(8)), gasp: pulse(t, T(40), T(3), T(5), T(4)),
    turn: ramp(t, T(48), T(14)), point: ramp(t, T(70), T(6)) * (1 - ramp(t, T(92), T(8))),
    sip2: pulse(t, T(102), T(6), T(4), T(8)), hold: ramp(t, T(110), T(4)) * (1 - ramp(t, T(250), T(6))), blink: pulse(t, T(140), T(2), T(2), T(2)),
    squirrel: keys(f, [[128, 0], [150, 1], [214, 1], [230, 0]])[0], inhale: pulse(t, T(160), T(8), T(80), T(8)) * rel,
    bulge: Math.max(ramp(t, T(172), T(4)), grow(f, 214, 246)) * rel, buffer: ramp(t, T(184), T(6)) * (f < 250 ? 1 : 0), spin: f >= 184 && f < 250 ? (f - 184) * 0.21 : 0,
    sweat: f >= 190 && f < 250 ? grow(f, 190, 240) : 0, strain: grow(f, 214, 246) * rel, pop: wob(f, 250, 1, 4), giveUp: ramp(t, T(250), T(4)) * (1 - ramp(t, T(266), T(8))),
    gulp3: ramp(t, T(266), T(4)), push: glide((f - 260) / 17),
  };
};
/** the two hook AIR BEANS (world, i = 0 | 1; HOME shots 1-2 + 7): waiting just OUTSIDE the barrier in front of his nose (foot-tapping),
 *  rushing INTO his nostrils on airIn, back at the barrier for the try (164-254); in the loop tail (7) they float in from the right
 *  (1024-1038) to their frame-0 spot. s = scale (0 = gone into the nose). The barrier arm lies between them and the nose. bonk = the
 *  envelope of bean 0 bumping the barrier (18, 172). */
export const noseAir = (id: number, t: number, i: number): { P: V3; s: number; bonk: number } => {
  // (QA-A fix 9d / B22) the waiting beans perch just ABOVE the barrier arm (clear of the glass in the hook); facing the lens they wait
  // further out, clear of his (balloon) cheek
  const f = t * FPS, N = beanNose(id, t), prof = inHome(id) ? 1 - homeAt(id, t).turn : id === 7 ? endAt(id, t).turnBack : 0;
  const wait = at(N, 0.22 + 0.13 * i + 0.15 * (1 - prof), 0.055 + 0.035 * i - barDropAt(id, t), 0.06 + 0.03 * i);
  if (id === 7) { const u = smooth((f - 1024) / 14); return { P: lerp3(at(wait, 0.9, 0.35, 0), wait, u), s: u > 0 ? 1 : 0, bonk: 0 }; }
  if (!inHome(id)) return { P: wait, s: 0, bonk: 0 };
  const H = homeAt(id, t), k = clamp01(H.airIn), e = smooth(k), P = lerp3(wait, N, e);
  return {
    P: i === 0 ? at(P, -0.05 * H.airTry, 0, 0) : P, s: (1 - e) * Math.max(clamp01(H.wait), k > 0 && k < 1 ? 1 : 0),
    bonk: i === 0 ? (f < 30 ? wob(f, 18, 1, 3) : 0) + (f < 184 ? wob(f, 172, 1, 3) : 0) : 0,
  };
};
/** THE THROAT, shot 3 (local to THROAT). flow (0..1 the AIR CROWD marches nose -> back wall -> crossing -> windpipe, from 280; aph = its
 *  continuous phase), airSign (0..1 the AIR lane lights + the "AIR" sign pops 301-307, held), foodSign (0..1 the FOOD lane + "FOOD" 324-330,
 *  held), crumb (0..1 a crumb bean slides down the food pipe 328-350), cross (0..1 the two route arrows draw 352-362; the CROSSBUCK pops 360;
 *  crossHit = the pop envelope), lamps (-1 / +1 the crossing lamps alternate every 4 frames 410-540, 0 otherwise), trap (THE TRAPDOOR's
 *  angle: 0 = OPEN (standing up), 1 = SHUT over the windpipe hole; a -0.1 anticipation lift 444-450, SLAM 450-455, shut to 540, reopens
 *  540-548), slamHit (the impact envelope at 455), pile (0..1 the air beans pile up behind the STOP LINE 456-500: CUMULATIVE, only grows;
 *  released from 546), stop (0..1 the guard's STOP sign up 503-510, held, down 546-552), hold (0..1 every air bean FREEZES holding its
 *  breath 510-518, held to 540), blue (0..1 their faces go blue 515-540: only grows), rush (0..1 the air beans rush down the windpipe 546-
 *  566). The juice blob: blobAt. */
export const throatAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { flow: 0, aph: 0, airSign: 0, foodSign: 0, crumb: 0, cross: 0, crossHit: 0, lamps: 0, trap: 0, slamHit: 0, pile: 0, stop: 0, hold: 0, blue: 0, rush: 0 };
  if (id !== 3) return Z;
  return {
    ...Z, flow: ramp(t, T(280), T(10)), aph: f / 30, airSign: ramp(t, T(301), T(6)), foodSign: ramp(t, T(324), T(6)), crumb: ramp(t, T(328), T(22)),
    cross: ramp(t, T(352), T(10)), crossHit: wob(f, 360, 1, 4), lamps: f >= 410 && f < 540 ? (Math.floor(f / 4) % 2 ? 1 : -1) : 0,
    trap: keys(f, [[444, 0], [450, -0.1], [455, 1], [540, 1], [548, 0]])[0], slamHit: wob(f, 455, 1, 4),
    pile: grow(f, 456, 500) * (1 - ramp(t, T(546), T(14))), stop: ramp(t, T(503), T(7)) * (1 - ramp(t, T(546), T(6))),
    hold: ramp(t, T(510), T(8)) * (1 - ramp(t, T(540), T(6))), blue: grow(f, 515, 540) * (1 - ramp(t, T(546), T(10))), rush: ramp(t, T(546), T(20)),
  };
};

// ---------------- contract points (local to their place) ----------------
/** THE PICNIC (local to HOME; shots 1-2, 7). The meadow at GROUND_Y (a gentle hilltop), the checked BLANKET under BEAN; BEAN's soles
 *  BEAN_L (his nose = beanNose, his throat = beanThroat); THE PICNIC TABLE screen-right (TABLE_L its top centre, top at TABLE_Y): the juice
 *  JUG (JUG_L), a plate of sandwiches, the glass's rest spot GLASS_REST_L (shot 7 until the pick); THE SQUIRREL on the table end
 *  (SQUIRREL_L); the BASKET screen-left behind BEAN (BASKET_L); the far valley + hills beyond (-z) into the low sun + haze. Cameras at +z.
 *  The WATERMARK corner (top-left of every framing) = clean sky (no tree, no kite, no bunting). */
export const GROUND_Y = 0;
export const BEAN_L: V3 = [0, GROUND_Y, 0];
export const TABLE_Y = 0.72;
export const TABLE_L: V3 = [0.85, TABLE_Y, -0.25];
export const JUG_L: V3 = [1.05, TABLE_Y, -0.4];
export const GLASS_REST_L: V3 = [0.47, TABLE_Y, -0.03]; // (cam pass) within his reach (~0.38 m), on the table's front-left corner
export const SQUIRREL_L: V3 = [0.7, TABLE_Y, -0.38]; // (cam pass) clear of the resting glass in C7follow
export const BASKET_L: V3 = [-0.75, GROUND_Y, -0.45];
/** BEAN's head centre height on the picnic */
export const BEAN_HEAD_Y = 1.34;
/** THE THROAT (local to THROAT; shot 3): BEAN's head + neck as a giant CUT-AWAY in PROFILE facing +x (screen-right), the cut face on the
 *  plane z = 0 toward the cameras (+z), rooms ~1.2 m deep (back walls at z -1.2). The shirt-collar plinth at y 0..0.2.
 *  NOSE_IN_L the nostril entrance (front-top: the air comes in here); the NOSE TUNNEL runs back (x 1.7 -> -0.3, y ~3.5) to the BACK WALL
 *  of the pharynx (x ~ -0.5); MOUTH_IN_L the lips (front-middle: the food comes in here), the TONGUE slide from the lips down-back to the
 *  crossing (BLOB_REST_L = the juice blob's waiting spot on the tongue, 277-388); THE CROSSING (CROSS_L, the pharynx: a little level
 *  crossing, the CROSSBUCK + two lamps on a post at CROSSBUCK_L, in front at the cut face); the WINDPIPE HOLE right under the crossing
 *  (WIND_TOP_L its centre, half width WIND_R; the "AIR" pipe runs down-FRONT to WIND_BOT_L = to the lungs); THE TRAPDOOR hinged at the
 *  hole's front lip TRAP_HINGE_L (length TRAP_LEN; hinge axis = z so the SLAM reads in PROFILE: open = standing up, shut = lying back flat
 *  over the hole); the FOOD PIPE behind it (FOOD_TOP_L, the "FOOD" pipe runs down-BACK to FOOD_BOT_L = to the tummy). STOP_LINE_L: where
 *  the air queue stops while the trapdoor is shut (the pile grows back UP the air lane from it); GUARD_L the crossing-guard air bean's soles
 *  (the STOP sign, cast). CAMERA SPACE z > 0.4 EMPTY. */
export const NOSE_IN_L: V3 = [1.75, 3.5, -0.35];
export const MOUTH_IN_L: V3 = [1.85, 2.55, -0.35];
export const BLOB_REST_L: V3 = [1.3, 2.466, -0.35]; // (cam pass) ON FOOD_PATH (u = BLOB_REST_U): the blob sits on the tongue, no jump at 388
export const CROSS_L: V3 = [-0.05, 2.05, -0.35];
export const CROSSBUCK_L: V3 = [0.75, 2.0, -0.05];
export const WIND_TOP_L: V3 = [0.0, 1.88, -0.35];
export const WIND_R = 0.3;
export const WIND_BOT_L: V3 = [0.35, 0.3, -0.35];
export const TRAP_HINGE_L: V3 = [0.32, 1.92, -0.35];
export const TRAP_LEN = 0.66;
export const FOOD_TOP_L: V3 = [-0.7, 1.78, -0.35];
export const FOOD_BOT_L: V3 = [-0.85, 0.3, -0.35];
export const STOP_LINE_L: V3 = [-0.32, 2.3, -0.35];
export const GUARD_L: V3 = [0.86, 1.96, -0.08]; // (cam pass) right of the blob's wait spot: the guard never hides the blob or the slam
/** THE NURSERY (local to NURSERY; shots 4, 6): the floor at y 0, the back wall at NURSERY_WALL_Z with THE WINDOW (WINDOW_L its centre,
 *  WINDOW_W x WINDOW_H) and THE CURTAINS (curtainAt: shut -> flung apart; the sets build + animate them on turnAt.open), the low sun beyond
 *  the window (its shaft lands across the floor + the crib); BEAN's soles BEANN_L (in front of the window, back 3/4 to the camera, then
 *  turning to the lens); THE CRIB screen-right (CRIB_L its floor centre, the mattress top at MATTRESS_Y, rail top CRIB_RAIL_Y); baby BEAN's
 *  soles BABY_L (sitting on the mattress); the MOBILE over the crib (MOBILE_L). CAMERA SPACE z > 1.0 EMPTY (except C4push / C6meme, which
 *  sit in front of the crib: keep x 0.5..1.4, z -0.3..0.6 clear too). */
export const NURSERY_WALL_Z = -1.6;
export const WINDOW_L: V3 = [-0.55, 1.55, NURSERY_WALL_Z + 0.02];
export const WINDOW_W = 1.3, WINDOW_H = 1.5;
export const BEANN_L: V3 = [-0.55, 0, -0.95];
export const CRIB_L: V3 = [0.95, 0, -0.55];
export const MATTRESS_Y = 0.42, CRIB_RAIL_Y = 0.92;
export const BABY_L: V3 = [0.95, MATTRESS_Y, -0.5];
export const MOBILE_L: V3 = [0.95, 1.75, -0.55];
/** THE BABY THROAT (local to BABY; shot 5): baby BEAN's (chubbier, rounder) head + neck as a cut-away in PROFILE facing +x, the cut face
 *  on z = 0, rooms ~1.4 m deep (back walls at z -1.4) so the MILK RIVER can pass BOTH sides of the rock: the throat floor is a little
 *  river valley at RIVER_Y. TEAT_L = the giant bottle TEAT poking into the mouth (front-middle: the milk pours from it), NOSE_IN_B the
 *  nostril entrance (front-top), THE VOICE BOX ROCK centred at ROCK_LOW_L (a grown-up's height: the ghost) -> ROCK_HIGH_L (baby: rockAt),
 *  radius ROCK_R, its top CHIMNEY reaching up to the back of the nose tunnel when HIGH; the river's two channels pass in FRONT (z
 *  CHANNEL_Z[0]) and BEHIND (CHANNEL_Z[1]) the rock and rejoin at the FOOD PIPE (BFOOD_L, back, down); the WINDPIPE goes down out of the
 *  rock's bottom (BWIND_L, front, down). MILK_PATH_F / MILK_PATH_B: the two channels; BAIR_PATH: nose -> chimney -> through the rock ->
 *  the windpipe. CAMERA SPACE z > 0.4 EMPTY (C5river looks down from above-front: keep y > 3.6 above the cut face clear too). */
export const RIVER_Y = 1.55;
export const TEAT_L: V3 = [1.55, 2.2, -0.6];
export const NOSE_IN_B: V3 = [1.45, 3.15, -0.6];
export const ROCK_LOW_L: V3 = [-0.05, 1.2, -0.6];
export const ROCK_HIGH_L: V3 = [-0.05, 2.05, -0.6];
export const ROCK_R = 0.42;
export const CHANNEL_Z: [number, number] = [-0.08, -1.12];
export const BFOOD_L: V3 = [-0.85, 1.4, -0.6];
export const BWIND_L: V3 = [0.15, 0.5, -0.6];
const Ht = (x: number, y: number, z: number): V3 => at(THROAT, x, y, z);
const Hb = (x: number, y: number, z: number): V3 => at(BABY, x, y, z);
/** THE THROAT routes (world). AIR_PATH: the nostril -> along the nose tunnel -> down the back wall -> forward across the crossing -> into
 *  the windpipe hole -> down the windpipe. FOOD_PATH: the lips -> the tongue slide -> across the top of the hole (over the shut trapdoor)
 *  -> into the food pipe -> down. They CROSS near CROSS_L. AIR_STOP_U = the fraction of AIR_PATH at the STOP LINE (the queue + pile stack
 *  back up the lane from here); FOOD_HOLE_U = the fraction of FOOD_PATH over the hole's centre. */
export const AIR_PATH: V3[] = [Ht(1.75, 3.5, -0.35), Ht(0.6, 3.5, -0.35), Ht(-0.45, 3.3, -0.35), Ht(-0.45, 2.55, -0.35), Ht(-0.32, 2.3, -0.35), Ht(0.0, 1.95, -0.35), Ht(0.15, 1.2, -0.35), Ht(0.35, 0.3, -0.35)];
export const AIR_STOP_U = 0.56;
export const FOOD_PATH: V3[] = [Ht(1.85, 2.55, -0.35), Ht(1.0, 2.42, -0.35), Ht(0.5, 2.08, -0.35), Ht(0.0, 2.0, -0.35), Ht(-0.55, 1.95, -0.35), Ht(-0.72, 1.6, -0.35), Ht(-0.85, 0.3, -0.35)];
export const FOOD_HOLE_U = 0.42;
/** the fraction of FOOD_PATH at BLOB_REST_L (the blob's waiting spot on the tongue) */
export const BLOB_REST_U = 0.132;
/** THE BABY THROAT routes (world): the two milk channels (front + back of the rock) from the teat to the food pipe, and the air route
 *  from the nose down the rock's chimney + through the rock into the windpipe (the rock HIGH). */
export const MILK_PATH_F: V3[] = [Hb(1.45, 2.1, -0.6), Hb(0.8, 1.75, -0.45), Hb(0.4, RIVER_Y, CHANNEL_Z[0]), Hb(-0.05, RIVER_Y, CHANNEL_Z[0]), Hb(-0.5, RIVER_Y, CHANNEL_Z[0]), Hb(-0.85, 1.4, -0.6), Hb(-0.9, 0.3, -0.6)];
// (QA-B fix 3) the back channel swings WIDER round the rock (its fork + its return run past the rock's flanks, x +-0.6): it reads beside it
export const MILK_PATH_B: V3[] = [Hb(1.45, 2.1, -0.6), Hb(0.95, 1.8, -0.8), Hb(0.7, RIVER_Y + 0.02, CHANNEL_Z[1]), Hb(-0.05, RIVER_Y, CHANNEL_Z[1]), Hb(-0.74, RIVER_Y, CHANNEL_Z[1]), Hb(-0.85, 1.4, -0.6), Hb(-0.9, 0.3, -0.6)];
export const BAIR_PATH: V3[] = [Hb(1.45, 3.15, -0.6), Hb(0.5, 3.1, -0.6), Hb(-0.05, 2.9, -0.6), Hb(-0.05, 2.05, -0.6), Hb(0.1, 1.2, -0.6), Hb(0.15, 0.4, -0.6)];

/** THE JUICE BLOB (world, shot 3): an orange wobbly juice blob with a cute face, waiting on the tongue at BLOB_REST_L (277-388: the match
 *  cut lands on it; it looks around, taps its foot), sliding down the tongue to the crossing (388-452 along FOOD_PATH to the hole's front
 *  edge), waiting a beat while the trapdoor slams (452-462), sliding OVER the shut trapdoor (462-490) and down the food pipe (490-532, gone
 *  by 534: it slides down into the dark below the frame, never a pop). u = its progress along FOOD_PATH (0..1), squash = its wobble. */
export const blobAt = (id: number, t: number): { P: V3; u: number; squash: number; on: boolean } => {
  const f = t * FPS;
  if (id !== 3 || f >= 534) return { P: at(THROAT, ...BLOB_REST_L), u: 0, squash: 0, on: false };
  const u = keys(f, [[388, BLOB_REST_U], [452, FOOD_HOLE_U - 0.06], [462, FOOD_HOLE_U - 0.06], [490, FOOD_HOLE_U + 0.08], [532, 1]])[0];
  return { P: f < 388 ? at(THROAT, ...BLOB_REST_L) : along3(FOOD_PATH, u), u, squash: wob(f, 455, 1, 4) + 0.15 * Math.sin(f * 0.5), on: true };
};
/** THE NURSERY, shots 4 + 6 (local to NURSERY): grab (0..1 BEAN grabs both curtain edges 568-571), open (THE CURTAINS: 0 = shut, 1 = flung
 *  open, a 6 % overshoot at 576; 1 in shot 6), sun (0..1 = the look ramp 572-586), dust (0..1 the dust motes in the new shaft 574-584),
 *  wake (0..1 baby BEAN blinks into the light 578-590, beams from 590), beanTurn (0..1 BEAN turns to the lens 586-598), drink (1 while baby
 *  BEAN sucks his bottle 604-660 + shot 6), breath (0..1 his little nose puffs: a 15-frame cycle 612-660), peek (0..1 adult BEAN peeks over
 *  the crib rail, jealous 622-645), milk (the bottle's milk level 0.85 -> 0.55 604-660: only drops), gulp (0..1 the milk gulp lump in the
 *  baby's neck for the match cut 648-653), push (0..1 the camera push onto the baby's neck 645-660). */
export const turnAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { grab: 0, open: 0, sun: 0, dust: 0, wake: 0, beanTurn: 0, drink: 0, breath: 0, peek: 0, milk: 0.85, gulp: 0, push: 0 };
  if (id === 6) return { ...Z, open: 1, sun: 1, wake: 1, drink: 1, breath: 0.5 - 0.5 * Math.cos(((f - 884) / 15) * Math.PI * 2), milk: 0.55 };
  if (id !== 4) return Z;
  return {
    ...Z, grab: ramp(t, T(565), T(3)), // (QA-B fix 4) already gripping on the cut
    open: keys(f, [[571, 0], [576, 1.06], [580, 1]])[0], sun: ramp(t, T(572), T(14)), dust: ramp(t, T(574), T(10)),
    wake: ramp(t, T(578), T(12)), beanTurn: ramp(t, T(586), T(12)), drink: f >= 604 ? 1 : 0, breath: f >= 612 ? 0.5 - 0.5 * Math.cos(((f - 612) / 15) * Math.PI * 2) : 0,
    peek: pulse(t, T(622), T(8), T(10), T(8)), milk: 0.85 - 0.3 * grow(f, 604, 660), gulp: ramp(t, T(648), T(5)), push: glide((f - 645) / 15),
  };
};
/** THE BABY THROAT, shot 5 (local to BABY): rise (THE VOICE BOX ROCK: 0 = LOW (ROCK_LOW_L) .. 1 = HIGH (ROCK_HIGH_L); 684-700 with a 5 %
 *  overshoot at 696), ghost (0..1 the dotted "grown-up" outline at ROCK_LOW_L 690-700 in, 750-760 out), milk (0..1 the MILK RIVER's front
 *  from the teat around BOTH sides of the rock to the food pipe 719-745: CUMULATIVE, only grows; mph = its continuous flow phase), drip
 *  (0..1 the milk drop at the teat for the match cut: on 660-700, it drips into the stream 700-712), duck (0..1 the rubber duck's trip down
 *  the front channel 748-800), air (0..1 the air beans stroll nose -> the rock's tunnel -> the windpipe from 790; aph = phase), wave (0..1
 *  an air bean waves at the duck 840-856), green (0..1 both crossing lamps GREEN 826-884). The rock sits LOW (where a grown-up's sits)
 *  during the pull-back (660-684) so the RISE on "sits" reads; once up it never goes back down (cumulative). */
export const babyAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { rise: 0, ghost: 0, milk: 0, mph: 0, drip: 0, duck: 0, air: 0, aph: 0, wave: 0, green: 0 };
  if (id !== 5) return Z;
  return {
    ...Z, rise: keys(f, [[684, 0], [696, 1.05], [700, 1]])[0], ghost: ramp(t, T(690), T(10)) * (1 - ramp(t, T(740), T(10))), milk: grow(f, 719, 745), mph: f / 30,
    drip: 1 - ramp(t, T(700), T(12)), duck: clamp01((f - 748) / 52), air: ramp(t, T(790), T(10)), aph: f / 30, wave: pulse(t, T(840), T(4), T(8), T(4)), green: ramp(t, T(826), T(4)),
  };
};
/** THE VOICE BOX ROCK (world): centre (rises with babyAt.rise), radius, its chimney top (the air beans enter here) */
export const rockAt = (id: number, t: number): { c: V3; r: number; top: V3 } => {
  const c = lerp3(Hb(...ROCK_LOW_L), Hb(...ROCK_HIGH_L), babyAt(id, t).rise);
  return { c, r: ROCK_R, top: at(c, 0, ROCK_R + 0.55, 0) };
};
/** THE CURTAINS (world, nursery): their two inner edges at mid-height (BEAN's hands are ON them 568-576: cast + sets read this), open as
 *  turnAt.open (0 shut: the edges meet at the window centre leaving a thin gold slit; 1 flung apart to the window's sides). */
export const curtainAt = (id: number, t: number): { edgeL: V3; edgeR: V3; open: number } => {
  const o = turnAt(id, t).open, W0 = at(NURSERY, ...WINDOW_L), dx = 0.03 + (WINDOW_W / 2 + 0.05) * o;
  return { edgeL: at(W0, -dx, -0.1, 0.12), edgeR: at(W0, dx, -0.1, 0.12), open: o };
};
/** THE PEAK, shot 6 (baby BEAN close-up in the sunny crib): meme (1 for the whole shot: a STEP at 884; ends on the hard cut 954, never
 *  fades), suck (0..1 his cheeks pulse as he sucks the bottle: a 10-frame cycle), puff (0..1 the nose breath puffs: a 20-frame cycle, out
 *  on the up-swing: drinking AND breathing), flex (0..1 the free arm flexes a tiny bicep 896-904, held; bump = the flex bump envelope at
 *  906), slide (0..1 one finger slides the tiny SUNGLASSES down his nose 926-932, held: his eyes peek over them, smug, one brow up),
 *  glint (0..1 a sparkle sweeps across the shades 888-896). Deadpan-smug: NO big motion besides these. */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 6) return { meme: 0, suck: 0, puff: 0, flex: 0, bump: 0, slide: 0, glint: 0 };
  return {
    meme: 1, suck: 0.5 - 0.5 * Math.cos(((f - 884) / 10) * Math.PI * 2), puff: clamp01(Math.sin(((f - 884) / 20) * Math.PI * 2)),
    flex: ramp(t, T(896), T(8)), bump: wob(f, 906, 1, 4), slide: ramp(t, T(926), T(6)), glint: f >= 888 && f < 897 ? clamp01((f - 888) / 8) : 0,
  };
};
/** FOLLOW + THE LOOP, shot 7 (local to HOME): sign (0..1 BEAN holds up the FOLLOW sign: a dip 954-956 (anticipation), up 956-962
 *  (overshoot), settle 966, held), wink (0..1 a wink with ONE eye + grin 998-1004, held to 1008, open 1008-1012), down (0..1 (QA-B fix 6) the
 *  wind-up 1008-1013: the sign tips back, his hand dips), toss (0..1 he lets go at 1013: the sign sails up-right + away out of the frame
 *  1013-1022, never through a character), pick (0..1 he picks the glass up off the table 1014-1024), turnBack
 *  (0..1 he turns back to the hook's 3/4 profile 1016-1030), tip (0..1 head back + glass to his lips 1022-1034 = the hook's sip / tilt),
 *  crossing (0..1 the mini crossing pops out of his collar 1028-1034), barrier (0..1 its arm drops 1034-1040), cheeks (0..1 full 1030-
 *  1036), glug (the gulp cycle from 1030: glugAt). THE LOOP rule: at frame 1040 every value equals homeAt at 0 (sip = tilt = cheeks =
 *  crossing = barrier = wait = 1, turn = 0). */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, wink: 0, down: 0, toss: 0, pick: 0, turnBack: 0, tip: 0, crossing: 0, barrier: 0, cheeks: 0, glug: 0 };
  if (id !== 7) return Z;
  return {
    ...Z, sign: keys(f, [[954, 0], [956, -0.08], [962, 1.06], [966, 1]])[0], wink: ramp(t, T(998), T(6)) * (1 - ramp(t, T(1008), T(4))), down: ramp(t, T(1008), T(5)), toss: clamp01((f - 1013) / 9),
    pick: ramp(t, T(1014), T(10)), turnBack: ramp(t, T(1016), T(14)), tip: ramp(t, T(1022), T(12)), crossing: ramp(t, T(1028), T(6)), barrier: ramp(t, T(1034), T(6)),
    cheeks: ramp(t, T(1030), T(6)), glug: f >= 1030 ? glugAt(f) : 0,
  };
};

/** (QA-A fix 4) BEAN's NECK CRANE (0..1): while a gulp lump travels down his throat his head lifts on a short visible neck (NECK_M), so
 *  the lump reads IN his NECK (never on the shirt): the hook gulp (0-36, down 34-42), the stuck try swallow (up 103-111, held through the
 *  nervous gulp + the match cut 277), THE LOOP (up 1026-1034 = frame 0). cast draws the neck + lifts the head; beanNose rides it. */
export const NECK_M = 0.13;
export const neckAt = (id: number, t: number): number => {
  if (inHome(id)) return clamp01(1 - ramp(t, T(34), T(8)) + ramp(t, T(103), T(8)));
  if (id === 7) return ramp(t, T(1026), T(8));
  return 0;
};
/** BEAN's NOSE TIP (world) at (id, t) on the picnic (shots 1-2, 7): the mini crossing's barrier lies just in front of it (props), the air
 *  beans wait outside it + rush into it (noseAir), the pointing / gulping hands keep clear of it. cast MUST draw his nose so its tip lands
 *  exactly on this point (projected along the camera ray onto his head card). In 3/4 profile (the hook 0-48, THE LOOP 1030-1040) it sits
 *  forward-right of his head centre (he faces screen-right) and RAISED when his head is tipped back (tilt); facing the lens (from 62) it is
 *  centred on his face. */
export const beanNose = (id: number, t: number): V3 => {
  const H = homeAt(id, t), E = endAt(id, t);
  const prof = inHome(id) ? 1 - H.turn : id === 7 ? E.turnBack : 0, tilt = inHome(id) ? H.tilt : id === 7 ? E.tip : 0;
  return at(HOME, BEAN_L[0] + 0.13 * prof - 0.02 * tilt, BEAN_L[1] + BEAN_HEAD_Y - 0.045 + 0.06 * tilt + NECK_M * neckAt(id, t), BEAN_L[2] + 0.1 + 0.02 * (1 - prof));
};
/** (final fix) facing the lens the mini crossing's barrier drops LOWER, off his face: across his neck at the tee collar (the swallow), the
 *  lamp head + the waiting air beans drop with it. m below the nose line; 0 in 3/4 profile (the hook + THE LOOP keep it at the nose). */
export const BAR_DROP = 0.19;
export const barDropAt = (id: number, t: number): number => {
  const prof = inHome(id) ? 1 - homeAt(id, t).turn : id === 7 ? endAt(id, t).turnBack : 1;
  return BAR_DROP * (1 - prof);
};
/** BEAN's THROAT (world): the front of his neck where the GULP lump shows; lump (0..1: 0 = under his chin, 1 = down at his collar) =
 *  the glug cycle / the big swallow / the stuck try (held at 0.5) / the match-cut gulp; size (0..1.3 the lump's size). The camera push
 *  260-277 lands on it (the match cut: its screen spot + size = the juice blob's at 277). */
/** the lump's run in the craned neck (m above the soles): under the jaw -> the collar */
export const THROAT_TOP_Y = 1.215, THROAT_RUN = 0.05;
export const beanThroat = (id: number, t: number): { P: V3; lump: number; size: number } => {
  const H = homeAt(id, t), E = endAt(id, t), f = t * FPS;
  const prof = inHome(id) ? 1 - H.turn : id === 7 ? E.turnBack : 0;
  let lump = 0, size = 0;
  if (inHome(id)) {
    if (f < 28) { lump = H.glug; size = 1; } else if (f < 36) { lump = H.swallow; size = 1.3; }
    else if (H.hold > 0.01) { lump = 0.5 * H.hold + (f >= 250 ? ramp(t, T(250), T(6)) * 0.5 : 0); size = H.hold; }
    else if (H.gulp3 > 0) { lump = 0.35 * H.gulp3; size = 1.3 * H.gulp3; }
  } else if (id === 7 && E.glug > 0) { lump = E.glug; size = E.cheeks; }
  // (QA-A fix 4) IN the craned neck: from just under his jaw (lump 0) down to the tee collar (lump 1)
  return { P: at(HOME, BEAN_L[0] + 0.06 * prof, BEAN_L[1] + THROAT_TOP_Y - THROAT_RUN * lump - NECK_M * (1 - neckAt(id, t)), BEAN_L[2] + 0.09), lump, size };
};

/** the shared palettes: BEAN's eye (= the house EYE_PAL) + the copied kits' (BF_PAL, WT_PAL, NC_PAL compat) + SW_PAL (the swallow things) */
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

// ---------------- camera (FIRST PASS: rough; the cam pass frames every shot after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const Ho = (x: number, y: number, z: number): V3 => at(HOME, x, y, z), Hn = (x: number, y: number, z: number): V3 => at(NURSERY, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// you 0 cant 6 breathe 15 swallow 28 time 53 | try 72 it 83 | (SEAMLESS 100) swallow 107 | (PAUSE 126-156: STILL) and 156 breathe 163
// in 173 | (PAUSE 184-214: STILL) at 214 time 231 | you 246 cant 251 | your 277 (HARD CUT: the match cut) throat 282 pipe 301 air 313
// food 333 cross 360 | so 382 swallow 408 trapdoor 438 slams 453 windpipe 473 | breathing 510 stops 520 | now 568 (HARD CUT, THE TURN)
// weird 576 part 584 | babies 609 can 630 | their 660 (HARD CUT: the match cut) sits 684 high 697 | milk 719 flows 727 river 757 rock 777 |
// so 805 drink 826 breathe 837 once 861 | you 884 (HARD CUT THE PEAK) too 896 once 929 | follow 954 (HARD CUT) facts 994 | THE LOOP
// 1008-1040 -> frame 0.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shots 1-2: THE PICNIC (ONE camera timeline): C1gulp (frame 0 + THE LOOP's landing: BEAN big in 3/4 profile gulping, the mini
// crossing + barrier + air beans at his nose screen-right, the table screen-right), the glide to C1front (44-64: BEAN facing the lens,
// pointing), the push to C2try (88-108: closer, head + chest; STILL 108-260 through both pauses), the push onto his neck (260-277) ----
const C1gulp = (f: number) => K(f, Ho(0.92, 1.08, 3.92), Ho(0.18, 0.96, 0), 46); // (final fix) pulled back + BEAN nudged right: ~50 % tall, >= 80 px clear of every edge // BEAN ~50 % of the frame height; open sky above-right for the barrier + air beans; frame 0 = THE LOOP's landing
const C1front = (f: number, d = 0) => K(f, Ho(0.22, 1.15, 3.0 - 0.04 * d), Ho(0.1, 1.0, 0), 46);
const C2try = (f: number, d = 0, o: { vd?: number } = {}) => K(f, Ho(0.12, 1.47, 2.62 - 0.02 * d), Ho(0.12, 1.39, 0), 46, o); // (QA-A B11) BEAN lower + a touch wider: his hair clear of the slate // head + chest BELOW the PROMPT (upper band, y < 830 px of 2560); the squirrel on the table screen-right
const C2throat = (f: number) => K(f, Ho(0.016, 1.218, 0.52), Ho(-0.004, 1.2015, 0), 40, { vd: -0.06 }); // (QA-A fix 4) the lump IN his craned neck // the lump CENTRED at 276, ~46 % of the frame width = the blob at 277 // still diving at the cut (vd): the match cut carries the motion
// ---- shot 3: THE THROAT: C3in (277: close on the juice blob on the tongue, continuing the push), the pull back to C3wide (277-298: the
// whole cut-away neck, both pipes + signs), the glide to C3cross (375-395: the crossing, the trapdoor, the queue, the guard) ----
const C3in = (f: number) => K(f, at(THROAT, 1.32, 2.626, 0.87), at(THROAT, 1.3, 2.586, -0.33), 40, { vd: 0.06 }); // the blob CENTRE (cast blobCentre) dead centre, ~46 % of the width
const C3wide = (f: number, d = 0) => K(f, at(THROAT, 0.6, 2.67, 7.4 - 0.05 * d), at(THROAT, 0.6, 2.6, 0), 46); // (QA-A B24) pushed in ~20 %: beans, signs + the crossing read // the WHOLE head (x -1.5..2.44, hair to ~5) + clean sky in the watermark band
const C3cross = (f: number, d = 0) => K(f, at(THROAT, 0.2, 2.72, 3.87 - 0.03 * d), at(THROAT, 0.2, 2.76, 0), 46); // (QA-A fix 10) wider + left: the whole pile inside // x -0.55..1.1, y 1.18..4.1: the watermark band falls in the calm attic above the tunnel
// ---- shot 4: THE TURN (a STILL frame: the window + curtains + BEAN + the crib), the glide to the crib (598-618), the push onto the baby's
// neck (645-660) ----
const C4turn = (f: number, d = 0) => K(f, Hn(-0.1, 1.75, 3.95 - 0.03 * d), Hn(-0.1, 1.36, -1.0), 55); // (QA-B C19) tilted up: the curtain rail + wallpaper fill the top // x -1.55..1.35: BOTH flung curtains + his hands + the window + the shaft + the crib
const C4crib = (f: number, d = 0) => K(f, Hn(0.85, 1.05, 1.55 - 0.03 * d), Hn(0.9, 0.82, -0.55), 46);
const C4push = (f: number) => K(f, Hn(0.95, 0.74, 0.1), Hn(0.95, 0.661, -0.47), 40, { vd: -0.05 }); // the milk lump (cast babyThroat) CENTRED, ~25 % of the width = the milk drop at 660
// ---- shot 5: THE BABY THROAT: C5in (660: close on the milk drop at the teat), the pull back to C5wide (660-682), the glide to C5river
// (712-732: from above-front, both channels round the rock), the glide to C5both (790-808: the air through the rock + the milk round it) ----
const C5in = (f: number) => K(f, at(BABY, 1.4, 2.18, 0.6), at(BABY, 1.4, 2.15, -0.6), 40, { vd: 0.06 });
const C5wide = (f: number, d = 0) => K(f, at(BABY, 0.4, 2.35, 7.8 - 0.05 * d), at(BABY, 0.4, 2.3, 0), 46); // the WHOLE baby head (x -1.3..2.08, top 4.6) + clean sky in the watermark band
const C5river = (f: number, d = 0) => K(f, at(BABY, -0.05, 4.6 - 0.02 * d, 3.0 - 0.03 * d), at(BABY, -0.05, 1.5, -0.7), 50); // (QA-B fix 3) higher (40 deg), centred on the rock + wider: the fork (right) + the back stream's return (left) show past BOTH flanks, the duck + the food-pipe drain in frame
const C5both = (f: number, d = 0) => K(f, at(BABY, 0.3, 2.5, 3.85 - 0.04 * d), at(BABY, 0.22, 2.12, -0.3), 46); // (QA-B fix 16) closer: the air beans read
// ---- shot 6: THE PEAK (baby BEAN's head BIG (>= 40 % of the frame height), the bottle + the flexing arm in frame, the sunny window behind) ----
const C6meme = (f: number, d = 0) => K(f, Hn(0.955, 0.82, 0.72 - 0.01 * d), Hn(0.955, 0.735, -0.5), 40); // (QA-B fix 11) centred on the head (~36 % of the height), the flex + push inside, the bottle on the right // head + shades + the bottle + the flexing arm all inside
// ---- shot 7: FOLLOW (BEAN whole facing the lens with the FOLLOW sign) + THE LOOP (the glide back to C1gulp 1008-1040) ----
const C7follow = (f: number, d = 0) => K(f, Ho(0.3, 1.2, 3.5 - 0.04 * d), Ho(0.2, 1.12, 0), 46);
export const CAMS: Record<number, CK[]> = {
  1: [C1gulp(0), C1gulp(44), C1front(64), C1front(88, 1), C2try(108), C2try(259), C2try(260, 0, { vd: -0.03 }), C2throat(277)],
  2: [C1gulp(0), C1gulp(44), C1front(64), C1front(88, 1), C2try(108), C2try(259), C2try(260, 0, { vd: -0.03 }), C2throat(277)],
  3: [C3in(277), C3wide(298), C3wide(372, 1), C3cross(400), C3cross(568, 1)],
  4: [C4turn(568), C4turn(598), C4crib(618), C4crib(645, 1), C4push(660)],
  5: [C5in(660), C5wide(682), C5wide(704, 1), C5river(722), C5river(790, 1), C5both(808), C5both(884, 1)],
  6: [C6meme(884), C6meme(954, 1)],
  7: [C7follow(954), C7follow(1008, 1), C1gulp(1040)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the TRAPDOOR SLAM, THE PEAK punch). NEVER in the pauses (126-156, 184-214). */
const KICKS: [number, number][] = [[BEAT.slam, 0.02], [BEAT.peak, 0.006]]; // the SLAM reads HUGE: a big decaying jolt (no strobe)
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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends (1039 == 0)
const DOFK: [number, number][] = [[0, 0.15], [276, 0.15], [277, 0.08], [883, 0.08], [884, 0.2], [953, 0.2], [954, 0.15], [TOTAL, 0.15]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
