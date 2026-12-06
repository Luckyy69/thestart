// "Breathe It Out" (OVERNIGHT WEIGHT LOSS + WHERE FAT GOES): Bean Stories short #36, timed to ~/weight-short/voice/words.json (89 words,
// last word "facts." ends 30.51 s = frame 915; voice.wav 30.56 s). TOTAL 950 frames (31.67 s) = voice + ~1.2 s (the button: BEAN winks
// under the FOLLOW badge; a clean end).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("You're lighter in the morning than when you went to bed."), a
// personal CHECKABLE claim the viewer can test (the VIRAL formula: "Weigh yourself tonight... then again tomorrow." = THE WEIGH-IN: a big
// readable scale DISPLAY, 70.0 tonight -> 69.5 tomorrow, a clear drop), climbing to ONE twist: fat doesn't melt or burn away; MOST of it
// leaves as CARBON DIOXIDE: you literally BREATHE OUT your fat. Button: "So yes... the gym is just fancy breathing."
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 18 frames, eased, never a whip) + 5 HARD CUTS (119
// "then" the DAWN match cut on the scale; 235 "Out" the night: BEAN asleep; 464 "Now" THE TURN; 689 "You" THE PEAK; 751 "So" the gym)
// + 4 SEAMLESS changes (76 the hook glides onto the scale; 271 + 392 in the sleeping bedroom (one camera timeline 235-464); 628 in the
// fat lab (one camera timeline 509-689)) + 1 TUMMY IRIS (495-509: a circle opens from BEAN's tummy onto THE FAT LAB inside him).
// 3 LIGHT low sun, long shadows, blue shade, haze: the bedroom at NIGHT (cool moonlight through the window + a warm bedside lamp) -> DAWN
// (curtains CLOSED: a blue gloom, one warm sliver through the curtain gap, BEAN's flashlight) -> NIGHT again (the sleep: the moon ARCS
// across the window in a time-lapse) -> **THE TURN "Now the weird part" (464, hard cut in, a STILL camera): BEAN springs up on his bed
// and FLINGS THE CURTAINS OPEN, side to side in the picture plane (466-474): the low MORNING SUN FLOODS IN (look dawn -> morning
// 468-486): long golden window shafts across the bed + floor toward the camera, blue shade, warm haze** -> THE FAT LAB inside him (warm
// pink, the morning sun pouring DOWN THE WINDPIPE: golden shafts across the lab floor) -> THE PEAK (the sunny bedroom, hot) -> THE GYM
// (the low sun through tall side windows, long shadows, haze).
// 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: the HARD CUT at 689 ("You literally breathe out your fat."): BEAN
// close-up, cheeks HUGELY puffed, eyes bulging, then BLOWING a huge puff to screen-right: a PARADE of little cartoon FAT BLOBS that turn
// into CO2 BUBBLE TRIOS mid-air and WAVE GOODBYE as they float away; held to the hard cut at 751 (it never fades; the parade stops
// spawning at 736 so it is EMPTYING, not cut).
// Facts (SCRIPT.md): overnight body mass drops a few hundred grams (up to ~1 kg), mostly insensible water loss (water vapour in the
// breath + evaporation / sweat from the skin, ~600-900 mL/day in adults, ~40 % via the lungs; Guyton & Hall; Cox 1987) plus carbon lost
// as exhaled CO2. When fat is metabolised ~84 % of its mass leaves as CO2 through the lungs and ~16 % as water (Meerman & Brown, BMJ
// 2014). Keep the numbers generic: the scale shows 70.0 -> 69.5 (0.5 kg: inside the sourced range); "MOST of it" (never "all").
// Every character GENERIC: no real people, no likenesses, no logos, no brands (a generic bathroom scale, a generic gym + treadmill; the
// FOLLOW badge is a generic pill, no platform's look). Watermark + captions on (Weight.tsx). World units metres. PLACES:
//   BED (0,0,0)      BEAN's BEDROOM (shots 1-7 + 10 THE PEAK): the bed side-on against the back wall (head end screen-RIGHT), the big
//                    WINDOW + CURTAINS over the bed, the bedside table + lamp + alarm clock screen-right, THE SCALE on the rug screen-
//                    left (its big DISPLAY on a column), THE JAR on the rug in front of the bed (shots 4-6 only).
//   LAB (1000,0,0)   THE FAT LAB inside BEAN (shots 8, 9): a cosy pink lab (nostril's NOSE HQ shell re-dressed), the FAT BLOB on a lab
//                    table, the two lab workers, the big ribbed WINDPIPE rising at the back right to the mouth (EXIT), the CO2 board.
//   GYM (2000,0,0)   A GENERIC GYM (shot 11): BEAN on a treadmill facing the camera, the big wall sign "GYM" behind him.
import { W } from "./words";
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 950;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1520000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const BED: V3 = [0, 0, 0];
export const LAB: V3 = [1000, 0, 0];
export const GYM: V3 = [2000, 0, 0];

/** named beat FRAMES (audio cues + key gags). Derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the bedroom at night) ----
  youre: 0,                          // 0: BEAN in pyjamas ON THE SCALE at bedtime, already POINTING at the lens ("YOU'RE" 0-8), down 10-18
  lighter: fr(W.lighter),            // 9: "LIGHTER in the MORNING (23)": THE MORNING BUBBLE pops up beside his head (9-15): a tiny sunny window + tiny BEAN
  morning: fr(W.morning),            //     floating up off a tiny scale like a balloon + a big up-arrow
  bed: fr(W.bed),                    // 52: "than when you went to BED.": he thumbs at his bed (36-52), a yawn (52-66); the bubble fades 58-66
  // ---- shot 2 TONIGHT (seamless at 76: the camera glides onto THE SCALE: BEAN full figure + the big display) ----
  weigh: fr(W.weigh),                // 76: "WEIGH yourself TONIGHT... (95)": the display wakes (78-84), rolls up, LANDS on 70.0 at 95; a satisfied nod
  tonight: fr(W.tonight),
  // ---- shot 3 TOMORROW (HARD CUT 119: THE DAWN MATCH CUT: the same framing, curtains closed, BEAN with bed hair) ----
  then: 119,                         // 119: "then AGAIN (126) TOMORROW (134).": the display reads 70.0 (126), then COUNTS DOWN to 69.5 (136-152)
  again: fr(W.again),
  tomorrow: fr(W.tomorrow),
  gone: fr(W.gone),                  // 162: "GONE.": the little "-0.5" runner (popped out of the display 154-160) salutes + DASHES off screen-right (164-186)
  where: fr(W.where),                // 190: "WHERE did it GO? (204)": BEAN with a FLASHLIGHT peers under the bed (190-212), then a big baffled shrug + "?" (212-234)
  go: fr(W.go),
  // ---- shot 4 OUT OF YOUR MOUTH (HARD CUT 235: night, BEAN asleep in bed; ONE sleep camera timeline 235-464) ----
  out: 235,                          // 235: "OUT of your MOUTH (247).": close on his sleeping face: on the exhale a soft breath puff leaves his mouth (244-262)
  mouth: fr(W.mouth),
  // ---- shot 5 THE CONGA (seamless at 271) ----
  every: fr(W.every),                // 271: "EVERY BREATH (282) CARRIES (291) out a little WATER (313)...": each exhale puffs out little WATER-DROPLET
  breath: fr(W.breath),              //      characters that CONGA along the duvet, slide down its drape + march into THE JAR
  water: fr(W.water),
  sweat: fr(W.sweat),                // 353: "a little SWEAT JOINS IN (362-371)...": sweat drops hop off his forehead (348-360) + join the line (362-381)
  joins: fr(W.joins),
  // ---- shot 6 IT ADDS UP (seamless at 392) ----
  all: fr(W.all),                    // 398: "and ALL NIGHT LONG (403-410), it ADDS UP (428-437).": THE TIME-LAPSE (395-440): the moon arcs across the window,
  night: fr(W.night),                //      the alarm clock spins, the conga streams fast; THE JAR fills to its "0.5 kg" line on "UP" (437) + a ding
  adds: fr(W.adds),
  up: fr(W.up),
  // ---- shot 7 THE TURN (HARD CUT 464; a still camera; TUMMY IRIS out 495-509) ----
  turn: 464,                         // 464: "NOW the WEIRD (474) PART (482).": BEAN springs up on his bed + FLINGS THE CURTAINS OPEN (466-474): the
  weird: fr(W.weird),                //      morning SUN FLOODS IN (LOOK dawn -> morning 468-486); a sly lean to the lens (476-490); he pats his tummy
  part: fr(W.part),                  //      (486-496): THE TUMMY IRIS opens from it (495-509)
  // ---- shot 8 THE FAT LAB (iris in; ONE lab camera timeline 509-689) ----
  when: 509,                         // 509: "WHEN you LOSE FAT... (529)": the FAT BLOB on the lab table; its "FAT" tag flips up (526-534)
  fat: fr(W.fat),
  melt: fr(W.melt),                  // 567: "it doesn't MELT,": the TEAL worker blasts it with a giant HAIR DRYER (552-578): it just sunbathes: NOPE (567)
  burn: fr(W.burn),                  // 596: "and it doesn't BURN AWAY (601).": the ORANGE worker's CAMPFIRE (582-614): it roasts a marshmallow: NOPE (597)
  away: fr(W.away),
  // ---- shot 9 CARBON DIOXIDE (seamless at 628) ----
  most: fr(W.most),                  // 628: "MOST of it LEAVES (640) as CARBON DIOXIDE (653-662).": a big breath, POOF (640): the blob becomes CO2 TRIOS
  leaves: fr(W.leaves),              //      that march into + up THE WINDPIPE to the EXIT; the "CO2" board lights up (652-660)
  carbon: fr(W.carbon),
  dioxide: fr(W.dioxide),
  // ---- shot 10 THE PEAK (HARD CUT 689 + out 751: the sunny bedroom, BEAN close-up) ----
  peak: 689,                         // 689: "You LITERALLY (696) BREATHE (709) OUT your FAT (728).": cheeks puffed (689-698), THE BLOW (698-745)
  breathe: fr(W.breathe),
  fat2: fr(W.fat2),
  // ---- shot 11 THE BUTTON (HARD CUT 751: the gym) ----
  so: 751,                           // 751: "SO YES... (758)": BEAN jogging on a treadmill, panting little CO2 puffs
  gym: fr(W.gym),                    // 790: "the GYM is just FANCY BREATHING (806-817).": a nod at the "GYM" sign (788-798); the CO2 trios fly up + unroll
  fancy: fr(W.fancy),                //      the banner "FANCY / BREATHING / CLUB" over it (806-822); a wheezy thumbs-up (822-846)
  breathing: fr(W.breathing),
  follow: fr(W.follow),              // 858: "FOLLOW for more weird body FACTS. (900)": STOP (846-852), the FOLLOW badge (852-860), he points UP (856-868), winks (880-890)
  facts: fr(W.facts),
  end: 950,
} as const;

export const FLASHES: number[] = [BEAT.peak]; // the MEME punch (one decaying flash, no strobe)

export type Look = "night" | "dawn" | "morning" | "lab" | "meme" | "gym";
export type Place = "bed" | "lab" | "gym";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 76, look: "night", place: "bed", light: "golden" },      // THE HOOK: "You're lighter in the morning than when you went to bed." (0-64)
  { id: 2, a: 76, b: 119, look: "night", place: "bed", light: "golden" },    // TONIGHT (seamless): "Weigh yourself tonight..." (76-109)
  { id: 3, a: 119, b: 235, look: "dawn", place: "bed", light: "golden" },    // TOMORROW (HARD CUT, match cut): "then again tomorrow. Gone. Where did it go?" (119-216)
  { id: 4, a: 235, b: 271, look: "night", place: "bed", light: "golden" },   // OUT OF YOUR MOUTH (HARD CUT): "Out of your mouth." (235-259)
  { id: 5, a: 271, b: 392, look: "night", place: "bed", light: "golden" },   // THE CONGA (seamless): "Every breath carries out a little water... a little sweat joins in..." (271-381)
  { id: 6, a: 392, b: 464, look: "night", place: "bed", light: "golden" },   // IT ADDS UP (seamless): "and all night long, it adds up." (392-445)
  { id: 7, a: 464, b: 509, look: "dawn", place: "bed", light: "golden" },    // THE TURN (HARD CUT; dawn -> morning 468-486; TUMMY IRIS out 495-509): "Now the weird part." (464-493)
  { id: 8, a: 509, b: 628, look: "lab", place: "lab", light: "golden" },     // THE FAT LAB (iris in): "When you lose fat... it doesn't melt, and it doesn't burn away." (509-614)
  { id: 9, a: 628, b: 689, look: "lab", place: "lab", light: "golden" },     // CARBON DIOXIDE (seamless): "Most of it leaves as carbon dioxide." (628-683)
  { id: 10, a: 689, b: 751, look: "meme", place: "bed", light: "golden" },   // THE PEAK (HARD CUT in + out): "You literally breathe out your fat." (689-739)
  { id: 11, a: 751, b: 950, look: "gym", place: "gym", light: "golden" },    // THE BUTTON (HARD CUT): "So yes... the gym is just fancy breathing. Follow for more weird body facts." (751-915)
];
/** dissolve lengths (frames) INTO shot id. None in this short (the iris into 8 is a clipped second layer: IRIS) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["dawn", "morning", 468, 486, "bed"],        // THE TURN "Now the weird part": the curtains fly open, the low morning sun floods in
];
/** shots that share another shot's (frozen) sun: the night bedroom (2, 4, 5, 6 share 1's moon), the lab (9 shares 8's), the sunny
 *  bedroom (10 THE PEAK shares 7's morning sun) */
export const SUN_FROM: Record<number, number> = { 2: 1, 4: 1, 5: 1, 6: 1, 9: 8, 10: 7 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };

/** a trapezoid-velocity ease 0..1 (accel / decel over the fraction a at each end, constant speed 1 / (1 - a) between) */
const trap = (x: number, a = 0.15) => {
  const u = clamp01(x), v = 1 / (1 - a);
  return u < a ? (v * u * u) / (2 * a) : u > 1 - a ? 1 - (v * (1 - u) * (1 - u)) / (2 * a) : v * (u - a / 2);
};
const coverR = (c: [number, number], pad: number) => Math.max(...[[0, 0], [1080, 0], [0, 1920], [1080, 1920]].map(([x, y]) => Math.hypot(x - c[0] * 1080, y - c[1] * 1920))) + pad;
/** THE TUMMY IRIS (shot 7 -> 8; global frame f; Weight.tsx): THE FAT LAB layer (shot `into`) is drawn OVER the sunny bedroom, clipped to
 *  a circle centred on BEAN's TUMMY (C7tummy looks at TUMMY_L, so c = the frame centre) whose radius grows from 0 (f0) to full cover (f1:
 *  past the farthest corner + the rim); trapezoid speed, the radius grows <= ~12 % of the frame height per frame (rule). fx_vision
 *  TummyIris draws the rim. From f1 on only shot `into` renders. The bedroom camera must hold his tummy on c from f0 - 6. Words:
 *  "part." ends 493, "When" 509: the iris sits on the pause. */
export const IRIS = { into: 8, f0: 495, f1: 509, c: [0.5, 0.5] as [number, number], rim: 70 };
/** the iris radius (px at 1080 x 1920) at global frame f; on = the two-layer window */
export const irisAt = (f: number): { r: number; on: boolean; cx: number; cy: number } => {
  const cx = IRIS.c[0] * 1080, cy = IRIS.c[1] * 1920;
  if (f < IRIS.f0 || f >= IRIS.f1) return { r: f >= IRIS.f1 ? 1e4 : 0, on: false, cx, cy };
  return { r: coverR(IRIS.c, IRIS.rim) * trap((f - IRIS.f0) / (IRIS.f1 - IRIS.f0)), on: true, cx, cy };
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
/** ONE timeline per run of seamless shots (their state is a function of the global time t; nothing may change across the seams 75/76,
 *  270/271, 391/392, 627/628 except continuous motion): the bedtime weigh-in 1-2 (inBedtime), the sleep 4-6 (inSleep), the lab 8-9
 *  (inLab). Shots 3, 7, 10 (the bedroom) + 11 (the gym) are their own moments after a hard cut. */
export const inBedtime = (id: number) => id === 1 || id === 2;
export const inSleep = (id: number) => id === 4 || id === 5 || id === 6;
export const inLab = (id: number) => id === 8 || id === 9;
export const inBed = (id: number) => id <= 7 || id === 10;

// ---------------- story state (pure functions of id, t; or of the global frame f for the overlays) ----------------
const ramp = (t: number, t0: number, d: number) => smooth((t - t0) / d);
const T = (f: number) => f / FPS;
const pulse = (t: number, t0: number, up: number, hold: number, down: number) => ramp(t, t0, up) * (1 - ramp(t, t0 + up + hold, down));
/** 0/1 pulse train of `hz` between t0 and t1 (for two-drawing alternations: never a per-frame strobe) */
export const beat2 = (t: number, t0: number, t1: number, hz: number) => (t >= t0 && t < t1 ? (Math.floor((t - t0) * hz * 2) % 2 === 0 ? 1 : 0) : 0);
/** eased piecewise keys [frame, ...values]: holds outside, smooth between neighbours */
export const keys = (f: number, K: number[][]): number[] => {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = smooth((f - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
};
/** a point a fraction u (0..1) along a polyline of [x, z] points (constant speed), + its heading (rad, atan2(dx, dz): 0 = +z) */
export const alongXZ = (P: number[][], u: number): { x: number; z: number; yaw: number } => {
  const L: number[] = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const d = clamp01(u) * L[L.length - 1];
  let i = 1;
  while (i < P.length - 1 && d > L[i]) i++;
  const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), A = P[i - 1], B = P[i];
  return { x: A[0] + (B[0] - A[0]) * k, z: A[1] + (B[1] - A[1]) * k, yaw: Math.atan2(B[0] - A[0], B[1] - A[1]) };
};
export const polyLen = (P: number[][]) => { let s = 0; for (let i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; };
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

/** THE BEDROOM, BEDTIME + THE NEXT MORNING (shots 1-3; local to BED). BEAN in pyjamas (soft blue, little moons) stands ON THE SCALE
 *  (soles SCALE_STAND) facing the camera.
 *  shot 1: you (0..1 his finger aimed AT THE LENS: 1 on frame 0 (the first frame already reads: the foreshortened "YOU" point), down
 *  10-18), bubble (0..1 THE MORNING BUBBLE beside his head 9-15 in, held, out 58-66: a thought-cloud with a tiny SUNNY WINDOW + a tiny
 *  BEAN floating up off a tiny scale like a balloon + a big up-arrow: the morning glimpse lives INSIDE the bubble, the room stays
 *  night), thumb (0..1 he thumbs over his shoulder at his bed 36-50, back by 58), yawn (0..1 a big bedtime yawn 52-66).
 *  shot 2 (seamless at 76: the camera glides onto the scale, BEAN full figure + the display): lookDown (0..1 he looks down at the display
 *  74-82, back to us 98-106), nod (0..1 a satisfied nod 96-104).
 *  shot 3 (HARD CUT 119, THE DAWN MATCH CUT: the same framing as shot 2's end): BEAN with BED HAIR, half-asleep (sleepy 1 -> 0 as the
 *  count-down runs: his eyes pop open on the landing 152), lookDown (0..1 at the display 124-134, held), pop (0..1 his eyes POP + jaw
 *  drop when the "-0.5" springs out 154-160), follow (0..1 his head turns to follow the runner off screen-right 164-184), walk (0..1 he
 *  steps off the scale to the bed's foot SEARCH_L 174-190, the flashlight from his pocket), peek (0..1 he bends + lifts the duvet hem with
 *  one hand, the FLASHLIGHT in the other, peering under the bed 190-212: side-on readable), sweep (the beam's sweep phase -1..1 under the
 *  bed), shrug (0..1 he turns to the lens: a big baffled shrug, palms up 212-232), q (0..1 the "?" over his head 204-234). */
export const bedAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { you: 0, bubble: 0, thumb: 0, yawn: 0, lookDown: 0, nod: 0, sleepy: 0, pop: 0, follow: 0, walk: 0, peek: 0, sweep: 0, shrug: 0, q: 0 };
  if (inBedtime(id)) {
    return {
      ...Z, you: 1 - ramp(t, T(10), T(8)), bubble: ramp(t, T(9), T(6)) * (1 - ramp(t, T(58), T(8))), thumb: pulse(t, T(36), T(10), T(4), T(8)), yawn: pulse(t, T(52), T(6), T(2), T(6)),
      lookDown: ramp(t, T(74), T(8)) * (1 - ramp(t, T(98), T(8))), nod: pulse(t, T(96), T(4), T(0), T(4)),
    };
  }
  if (id === 3) {
    return {
      ...Z, sleepy: 1 - ramp(t, T(148), T(5)), lookDown: ramp(t, T(124), T(10)) * (1 - ramp(t, T(160), T(6))), pop: ramp(t, T(154), T(6)), follow: ramp(t, T(164), T(20)),
      walk: ramp(t, T(174), T(16)), peek: ramp(t, T(190), T(8)) * (1 - ramp(t, T(208), T(6))), sweep: f >= 190 && f < 214 ? Math.sin(((f - 190) / 24) * Math.PI * 2) : 0,
      shrug: ramp(t, T(212), T(8)) * (1 - ramp(t, T(228), T(6))), q: ramp(t, T(204), T(6)) * (1 - ramp(t, T(228), T(6))),
    };
  }
  return Z;
};
/** THE SCALE's DISPLAY (shots 1-3; body draws it): lit (0..1 the display glow: dark until 78 tonight, until 121 tomorrow), value (the kg
 *  number SHOWN, one decimal: tonight it rolls up 0.0 -> 70.0 (84-95, an odometer roll, never a strobe: each tenth holds >= 2 frames
 *  near the end) and LANDS on 70.0 at 95 ("tonight"); tomorrow it shows 70.0 at 126 ("again") and COUNTS DOWN 70.0 -> 69.9 -> ... ->
 *  69.5 (136-152: five clear ticks, 3 frames each, a little bounce on the landing), holds 69.5), text (the exact digits to draw, "70.0" /
 *  "69.5": >= 6 % of the frame height in C2scale), land (0..1 a landing flash on the display 95-101 / 152-158), dim (the display backlight
 *  colour key 0 = tonight's warm amber, 1 = the same). */
export const scaleAt = (id: number, t: number) => {
  const f = t * FPS;
  if (inBedtime(id)) {
    const lit = ramp(t, T(78), T(6)), u = clamp01((f - 84) / 11), v = f < 84 ? 0 : Math.round(700 * (1 - (1 - u) * (1 - u))) / 10;
    return { lit, value: v, text: v.toFixed(1), land: pulse(t, T(95), T(1), T(1), T(5)) };
  }
  if (id === 3) {
    // (QA fix A2/B6) lit from the match cut (a re-wake flicker 0.7 -> 1 over 119-123, never blank); five 3-frame ticks 140/143/146/149/152:
    // 69.5 LANDS exactly on 152 (the landing flash + the audio hit)
    const lit = 0.7 + 0.3 * ramp(t, T(119), T(4)), k = f < 140 ? 0 : Math.min(5, Math.floor((f - 140) / 3) + 1), v = (700 - k) / 10;
    return { lit, value: v, text: v.toFixed(1), land: pulse(t, T(152), T(1), T(1), T(5)) };
  }
  return { lit: 0, value: 0, text: "", land: 0 };
};
/** THE "-0.5" RUNNER (shot 3; fx/cast draw it: a chunky little "-0.5" in the display's digit style, BIG (>= 8 % of the frame height),
 *  tiny legs + sneakers, a tiny backpack): pop (0..1 it springs UP out of the display's top edge 154-160: never a pop-in, it rises out
 *  of the glass), salute (0..1 a cheeky salute on "Gone." 160-166), run (0..1 along RUN_PATH: it hops down to the floor and DASHES off
 *  screen-right 166-186: side-on, dust puffs), leg (frame-PAIR 0/1 the running legs), on (0..1). Gone from the frame by 186 (fully out
 *  of the frame edge, never fading mid-frame). */
export const runnerAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { pop: 0, salute: 0, run: 0, leg: 0, on: 0 };
  return { pop: ramp(t, T(154), T(6)), salute: pulse(t, T(160), T(3), T(2), T(3)), run: clamp01((f - 166) / 20), leg: Math.floor(f / 2) % 2, on: f >= 154 && f < 190 ? 1 : 0 };
};
/** THE SLEEP (shots 4-6, ONE timeline, global t; local to BED): BEAN asleep on his LEFT side in bed (head on the pillow screen-right,
 *  face to the camera, body along -x under the duvet), mouth slightly open, a content little smile.
 *  breath (continuous phase 0..1 of his sleeping breath: ONE breath per 32 frames, phase 0 at 236: in 0-0.5, OUT 0.5-1), exhale (0..1 the
 *  out-breath: his chest sinks + a soft breath PUFF leaves his mouth), sweat (0..1 sweat beads appear on his forehead 342-352: fx /
 *  cast), lapse (0..1 THE TIME-LAPSE 395-440: the moon ARCS across the window (sets), the alarm clock's hands spin (props), BEAN tosses
 *  once (cast: an eased roll-and-back 408-424, never a snap), the droplets stream fast), jar (0..1 THE JAR's fill: drops arriving; it
 *  reaches its "0.5 kg" line on "UP" 437 (a ding + a sparkle 437-445)), moonU (0..1 the moon's arc position across the window: 0 = rising
 *  low left (before 395), 1 = setting low right (after 440)), clock (alarm clock hours: 23.0 before the lapse -> 6.5 after (props)). */
export const sleepAt = (id: number, t: number) => {
  const f = t * FPS;
  if (!inSleep(id)) return { breath: 0, exhale: 0, sweat: 0, lapse: 0, jar: 0, moonU: 0, clock: 23, ding: 0 };
  const breath = (((f - 236) % 32) + 32) % 32 / 32, lapse = ramp(t, T(395), T(45));
  return {
    breath, exhale: breath >= 0.5 ? Math.sin((breath - 0.5) * 2 * Math.PI) : 0, sweat: ramp(t, T(342), T(10)), lapse,
    jar: jarFill(f), moonU: 0.12 + 0.76 * lapse, clock: 23 + 7.5 * lapse, ding: pulse(t, T(437), T(2), T(3), T(4)),
  };
};
/** the conga's warped clock: real time until the lapse, 3.2x through it (395-437), then real time again (continuous) */
const congaClock = (f: number) => (f < 395 ? f : f < 437 ? 395 + 3.2 * (f - 395) : 395 + 3.2 * 42 + (f - 437));
/** THE CONGA LINE (shots 4-6): N_DROPS little characters: i < N_WATER are WATER DROPLETS (clear blue teardrop beans, big friendly eyes,
 *  tiny legs: ~0.09 m tall = >= 5 % of the frame height in C5conga) born from his mouth's breath puffs (a group of 3 per exhale: 284, 316, 348, 380), the
 *  rest are SWEAT drops (a little saltier, sparkly, one in a tiny sweatband) that hop off his FOREHEAD (348-360) and join the END of the
 *  line (362-381). u = 0..1 along CONGA_PATH (mouth -> along the duvet top -> slide down the duvet drape -> across the rug -> up the
 *  little ladder -> plop into THE JAR at u = 1); step = frame-PAIR 0/1 (the conga kick: all in step); on 0..1 (scale-in out of the puff,
 *  gone INTO the jar at u = 1: a plop, never a pop). Each walks the path in WALK (66) conga-clock frames: the last arrives ~411. */
export const N_WATER = 12, N_SWEAT = 4, N_DROPS = N_WATER + N_SWEAT;
/** birth frames: the water droplets leave in little groups of 3 on each exhale (284, 316, 348, 380: "every BREATH carries out a little
 *  water"), the sweat drops step onto the path's start at 360-372 (after hopping off his forehead 348-360: fx / cast draw the hop) */
const dropBorn = (i: number) => (i < N_WATER ? 284 + 32 * Math.floor(i / 3) + 4 * (i % 3) : 360 + 4 * (i - N_WATER));
/** the conga walk length in conga-clock frames */
const WALK = 66;
export const dropAt = (i: number, f: number): { u: number; on: number; kind: "water" | "sweat"; step: number } => {
  const kind = i < N_WATER ? "water" : "sweat", b = dropBorn(i), c = congaClock(f) - congaClock(b), u = clamp01(c / WALK);
  const on = f >= b && f < 464 && u < 1 ? Math.min(1, (f - b) / 5) : 0;
  return { u, on, kind, step: Math.floor(f / 3) % 2 };
};
/** the jar's fill 0..1: each arrival adds its share (eased over 6 frames) + the time-lapse stream (395-437); exactly FULL (its "0.5 kg"
 *  line) on 437 "up" */
const jarFill = (f: number) => {
  let s = 0;
  for (let i = 0; i < N_DROPS; i++) { const arr = congaClock(f) - congaClock(dropBorn(i)) - WALK; s += clamp01(arr / 6); }
  return clamp01(0.55 * (s / N_DROPS) + 0.45 * smooth((f - 395) / 42));
};
/** THE TURN (shot 7, HARD CUT 464, a STILL camera C7turn; local to BED). BEAN (bed hair, pyjamas) stands ON his bed (soles TURN_STAND,
 *  on the mattress) facing the camera, the CLOSED curtains right behind him. grab (0..1 his hands find the two curtain edges at his
 *  sides 464-467), fling (0..1 he FLINGS his arms wide, each hand dragging its curtain to the rail's end 466-474: side to side IN THE
 *  PICTURE PLANE, the "TA-DA!": the curtains move WITH his hands; props curtainOpen), sun (0..1 the low morning SUN FLOODS IN 468-486 =
 *  the LOOK ramp: golden window shafts sweep down across the bed, the floor + him), squint (0..1 he squints in the glare, a happy wince
 *  470-480), lean (0..1 a sly lean toward the lens, brows up: "the WEIRD part" 476-490), tummy (0..1 he looks down + pats his tummy
 *  486-496: THE TUMMY IRIS opens from it 495-509), pat (frame-PAIR 0/1 the pat). */
export const turnAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 7) return { grab: 0, fling: 0, sun: 0, squint: 0, lean: 0, tummy: 0, pat: 0 };
  return {
    grab: ramp(t, T(464), T(3)), fling: keys(f, [[466, 0], [472, 1.06], [475, 1]])[0], sun: ramp(t, T(468), T(18)), squint: pulse(t, T(470), T(3), T(4), T(5)),
    lean: ramp(t, T(476), T(8)) * (1 - ramp(t, T(486), T(6))), tummy: ramp(t, T(486), T(6)), pat: f >= 488 && f < 496 ? Math.floor(f / 3) % 2 : 0,
  };
};
/** the curtains (props draw them; BEAN's hands grip curtainEdge): 0 = closed (the two halves meet over the window centre) .. 1 = flung
 *  open (bunched at the rail ends). Night shots (1, 2, 4-6): OPEN (the moon); dawn (3) + the start of 7: CLOSED (one warm sliver of sun
 *  through the gap); 7: flung open 466-474; 10 (THE PEAK): open. */
export const curtainOpen = (id: number, t: number) => (id === 3 ? 0 : id === 7 ? clamp01(turnAt(id, t).fling) : 1);
/** THE FAT LAB (shots 8-9, ONE timeline, global t; local to LAB). THE FAT BLOB: a big (~0.75 m tall), cute, butter-yellow jelly blob with
 *  a happy face + stubby arms, lounging on the lab table (BLOB_L). The TEAL worker (dryer) + the ORANGE worker (campfire): nostril's crew
 *  beans in white lab coats + goggles.
 *  shot 8: hello (0..1 the blob waves at the lens 512-526), tag (0..1 its "FAT" name tag flips up on its string 524-532: "FAT" >= 6 %),
 *  dryer (0..1 the TEAL worker swings up a GIANT hair dryer and blasts it 552-578, side-on from screen-left: hot wind lines (fx), the
 *  blob's jelly ripples, it puts on SUNGLASSES + sunbathes happily 556-578: NOT melting), blast (continuous phase of the dryer's hot-wind
 *  lines), nope1 (0..1 the first big red NOPE stamp slams down beside the blob on "MELT" 567 (scale-in 565-569, held, gone by 586)),
 *  fire (0..1 the ORANGE worker sets a little CAMPFIRE on a tray in front of the blob 582-590, it crackles to 614: frame-PAIR flames),
 *  marsh (0..1 the blob produces a marshmallow on a stick + roasts it, delighted 588-614: NOT burning), nope2 (0..1 NOPE #2 on "BURN"
 *  596 (594-598 in, gone by 616)).
 *  shot 9 (seamless 628): inhale (0..1 the blob takes a HUGE breath, swelling 628-640), poof (0..1 POOF at 640-646: it bursts into a soft
 *  cloud (no gore, no mess) and a crowd of little CO2 TRIOS + two WATER droplets tumble out: trioAt), co2 (0..1 the "CO2" board on the
 *  windpipe lights up on "CARBON" 652-660: >= 6 %), exit (0..1 the EXIT sign at the windpipe's top blinks on 660-668 (then steady)),
 *  workers (0..1 the two workers wave the trios off 662-688). */
export const labAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { hello: 0, tag: 0, dryer: 0, blast: 0, nope1: 0, fire: 0, marsh: 0, nope2: 0, inhale: 0, poof: 0, co2: 0, exit: 0, workers: 0, flame: 0 };
  if (!inLab(id)) return Z;
  return {
    ...Z, hello: pulse(t, T(512), T(4), T(6), T(4)), tag: ramp(t, T(524), T(8)), dryer: ramp(t, T(552), T(6)) * (1 - ramp(t, T(576), T(6))), blast: (f % 12) / 12,
    nope1: ramp(t, T(565), T(4)) * (1 - ramp(t, T(580), T(6))), fire: ramp(t, T(582), T(8)) * (1 - ramp(t, T(616), T(8))), marsh: ramp(t, T(588), T(8)) * (1 - ramp(t, T(618), T(6))),
    nope2: ramp(t, T(594), T(4)) * (1 - ramp(t, T(610), T(6))), inhale: ramp(t, T(628), T(12)), poof: ramp(t, T(640), T(6)),
    co2: ramp(t, T(652), T(8)), exit: f >= 660 && f < 668 ? Math.floor((f - 660) / 2) % 2 : f >= 668 ? 1 : 0, workers: ramp(t, T(662), T(8)), flame: Math.floor(f / 2) % 2,
  };
};
/** THE CO2 TRIOS (shot 9, + the peak + the gym reuse the drawing): N_TRIOS little molecule characters: a charcoal "C" bean in the middle
 *  holding hands with two round red-and-white "O" buddies (big eyes, tiny legs; ~0.14 m wide = >= 5 % of the frame width in C9pipe);
 *  born in the POOF (640-648) on the table, they hop down, march across the floor in a happy line and into THE WINDPIPE's door, then FLOAT
 *  UP inside it (seen through its clear ribbed wall) toward the EXIT. u 0..1 along TRIO_PATH (u = 1: out of the top of the frame inside
 *  the pipe), step frame-PAIR 0/1, wave (0..1 the last few wave bye at the door), on (0..1). Two of the poof's pieces are WATER droplets
 *  (the ~16 %: they waddle off the other way, small): water = true. */
export const N_TRIOS = 12;
export const trioAt = (i: number, f: number): { u: number; on: number; step: number; wave: number; water: boolean } => {
  const water = i >= N_TRIOS - 2, b = 641 + 2.5 * i, u = clamp01((f - b - 4) / 48);
  return { u, on: f >= b && f < 689 ? Math.min(1, (f - b) / 4) : 0, step: Math.floor(f / 3) % 2, wave: f >= 670 ? 1 : 0, water };
};
/** shot 10 THE PEAK (the sunny bedroom, BEAN close-up at BEANM_L): meme (1 for the whole shot: a STEP at 689 = the first frame; ends at
 *  the hard cut 751: never fades), puff (0..1 his cheeks HUGELY puffed, eyes bulging 689-698 (already 0.8 on 689), then they deflate as
 *  he blows), blow (0..1 THE BLOW 698-745: lips pursed, a huge puff streaming out to screen-right), quake (frame-PAIR skew -1 / +1: his
 *  head shudders a little), sweat (frame-PAIR 0/1), bulge (0..1 the eyes). The parade: paradeAt. */
export const memeAt = (id: number, t: number) => {
  if (id !== 10) return { meme: 0, puff: 0, blow: 0, quake: 0, sweat: 0, bulge: 0 };
  const f = t * FPS;
  return { meme: 1, puff: 0.85 + 0.15 * ramp(t, T(689), T(6)) - ramp(t, T(700), T(40)) * 0.15, blow: ramp(t, T(698), T(4)), quake: Math.floor(f / 2) % 2 ? 1 : -1, sweat: Math.floor(f / 4) % 2, bulge: 1 };
};
/** THE PARADE (shot 10): item i (0..N_PARADE-1) rides the blown puff out of his mouth to the frame's right / top edge: u 0..1 its life
 *  (born at his lips, gone off the frame edge at u = 1: never pops), morph (0..1 a little FAT BLOB (butter-yellow) turns into a CO2 TRIO
 *  mid-air with a tiny sparkle, u 0.35-0.6), wave (frame-PAIR 0/1 they wave GOODBYE), on 0..1. Each lives 30 frames; born 698-736
 *  (staggered evenly; nothing is born after 736, so the parade is EMPTYING, not cut, at the hard cut 751). Big: >= 6 % of the frame
 *  height each near his mouth. Never across his eyes. */
export const N_PARADE = 12;
export const paradeAt = (i: number, f: number): { u: number; morph: number; wave: number; on: number; lane: number } => {
  const b = 698 + (i * 38) / (N_PARADE - 1), u = clamp01((f - b) / 30);
  return { u, morph: smooth((u - 0.35) / 0.25), wave: Math.floor(f / 4) % 2, on: f >= b && f < 751 && u < 1 ? Math.min(1, (f - b) / 3) : 0, lane: ((i * 7) % 5) / 4 - 0.5 };
};
/** shot 11 THE BUTTON (the gym; local to GYM): BEAN (gym kit: a sweatband, his striped tee, shorts, sneakers) JOGS on the treadmill facing
 *  the camera (soles on the belt: TREAD_STAND). run (continuous jog-cycle phase, 0 after he stops), belt (0..1 the belt speed: 1 until
 *  STOP, then eases to 0 852-860), pant (frame-PAIR 0/1: each pant puffs out a little CO2 trio puff (fx) 751-846), nod (0..1 he nods up at
 *  the "GYM" sign 788-798), banner (0..1 the CO2 trios from his panting fly up + UNROLL the banner "FANCY / BREATHING / CLUB" down over
 *  the "GYM" sign 806-822: props banner; fx the trios carrying its top corners), thumb (0..1 a wheezy thumbs-up (cast_hb "thumbup": thumb
 *  UP) 824-844), stop (0..1 he slaps the big red STOP button on the side console 846-852), badge (0..1 the FOLLOW badge scales in
 *  top-centre / right 852-860, then a gentle slow pulse), point (0..1 he points UP at it 856-868, held), wink (0..1 a wink + grin 880-890,
 *  held). */
export const gymAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 11) return { run: 0, belt: 0, pant: 0, nod: 0, banner: 0, thumb: 0, stop: 0, badge: 0, point: 0, wink: 0 };
  const belt = 1 - ramp(t, T(852), T(8));
  return {
    run: f < 860 ? ((f - 751) % 16) / 16 : 0, belt, pant: f < 846 ? Math.floor(f / 8) % 2 : 0, nod: pulse(t, T(788), T(5), T(1), T(4)), banner: ramp(t, T(806), T(16)),
    thumb: ramp(t, T(824), T(8)) * (1 - ramp(t, T(840), T(6))), stop: pulse(t, T(846), T(3), T(2), T(4)), badge: ramp(t, T(852), T(8)), point: ramp(t, T(856), T(12)), wink: ramp(t, T(880), T(10)),
  };
};

// ---------------- contract points (local to their place) ----------------
/** BEAN's BEDROOM (local to BED; shots 1-7, 10): the camera looks -z at the back wall (z ROOM_BACK). The BED side-on against it (BED_C =
 *  the mattress centre on the floor, BED_W along x, BED_D deep, the mattress top at BED_Y; head end + PILLOW_L screen-RIGHT). THE WINDOW
 *  (WINDOW_L centre, WINDOW_W x WINDOW_H) in the back wall OVER the bed, its CURTAINS on a rail at CURTAIN_Y (props; curtainOpen). The
 *  bedside table NIGHTSTAND_L screen-right (top NIGHTSTAND_Y: a warm lamp + THE ALARM CLOCK ALARM_L). THE SCALE on the rug screen-left
 *  (SCALE_L = its platform centre on the floor, top SCALE_TOP; BEAN's soles SCALE_STAND); its DISPLAY on a slim column at the platform's
 *  screen-right side (DISPLAY_L = the display face centre, DISPLAY_W x DISPLAY_H, facing the camera; digits ~0.17 m tall). BEAN searches
 *  at SEARCH_L (the bed's foot). Asleep: head HEADLIE_L, mouth MOUTHLIE_L (cast's mouthAt is the exact drawn point). THE JAR (shots
 *  4-6 only) on the rug in front of the bed (JAR_L = its base centre, JAR_R, JAR_H; a little step-ladder on its screen-left side); the
 *  droplets walk CONGA_PATH. THE TURN: BEAN stands ON the bed at TURN_STAND (the closed curtains right behind him), his tummy TUMMY_L
 *  (= THE TUMMY IRIS centre). THE PEAK: BEAN stands at BEANM_L. */
export const ROOM_HW = 3.0, ROOM_H = 2.8, ROOM_BACK = -2.45;
export const BED_C: V3 = [0.0, 0, -1.85];
export const BED_W = 2.0, BED_D = 1.0, BED_Y = 0.5;
export const PILLOW_L: V3 = [0.72, 0.6, -1.85];
export const WINDOW_L: V3 = [0.0, 1.6, ROOM_BACK];
export const WINDOW_W = 1.3, WINDOW_H = 1.15;
export const CURTAIN_Y = 2.3;
export const NIGHTSTAND_L: V3 = [1.4, 0, -2.0];
export const NIGHTSTAND_Y = 0.6;
export const ALARM_L: V3 = [1.3, 0.6, -1.92];
export const SCALE_L: V3 = [-1.55, 0, -0.95];
export const SCALE_TOP = 0.07;
export const SCALE_STAND: V3 = [SCALE_L[0], SCALE_TOP, SCALE_L[2]];
export const DISPLAY_L: V3 = [SCALE_L[0] + 0.6, 1.05, SCALE_L[2] + 0.05];
export const DISPLAY_W = 0.56, DISPLAY_H = 0.3;
/** the runner's path (shot 3): out of the display's top -> a hop down to the floor -> a dash off screen-right along the rug */
// (QA fix A3) it hops UP + BACK over the display's top edge and drops down BEHIND the housing (hidden: it never crosses the digits),
// pops out under the display onto the rug and dashes off screen-right, leaving the frame ~182 (cast runnerSoles: the drop takes run
// 0-0.3, the dash 0.3-1)
export const RUN_PATH: V3[] = [[DISPLAY_L[0], DISPLAY_L[1] + DISPLAY_H / 2 + 0.1, DISPLAY_L[2] + 0.05], [DISPLAY_L[0] + 0.13, DISPLAY_L[1] + DISPLAY_H / 2 + 0.12, DISPLAY_L[2] - 0.16], [DISPLAY_L[0] + 0.15, 0, DISPLAY_L[2] - 0.16], [0.3, 0, DISPLAY_L[2] + 0.02]];
export const SEARCH_L: V3 = [-0.45, 0, -0.6];
export const HEADLIE_L: V3 = [0.7, 0.8, -1.65];
export const MOUTHLIE_L: V3 = [0.58, 0.74, -1.55];
export const JAR_L: V3 = [0.12, 0, -0.95];
export const JAR_R = 0.17, JAR_H = 0.5;
/** the conga (shots 4-6): mouth -> the duvet's front edge (leftward) -> slide down the duvet drape -> the rug -> up the ladder -> plop */
export const CONGA_PATH: V3[] = [
  [MOUTHLIE_L[0] - 0.04, MOUTHLIE_L[1] - 0.02, MOUTHLIE_L[2] + 0.12], [0.3, 0.66, -1.38], [0.02, 0.62, -1.32], [-0.12, 0.02, -1.18],
  [-0.12, 0, -0.98], [JAR_L[0] - JAR_R - 0.06, JAR_H + 0.04, JAR_L[2]], [JAR_L[0], JAR_H + 0.05, JAR_L[2]],
];
export const TURN_STAND: V3 = [0.0, BED_Y, -1.85];
export const TUMMY_L: V3 = [0.0, BED_Y + 0.79, -1.85];
export const BEANM_L: V3 = [-0.2, 0, -0.9];
/** THE FAT LAB (local to LAB; shots 8-9): nostril's NOSE HQ shell re-dressed as a cosy pink lab inside BEAN (x +-LAB_HW, ceiling LAB_H,
 *  the back wall at LAB_BACK). THE LAB TABLE (TABLE_L = its floor centre, TABLE_W x TABLE_D, top TABLE_Y), THE FAT BLOB sits on it
 *  (BLOB_L = its base centre on the table top, BLOB_H tall). The TEAL worker at WORKA_L (screen-left of the table: the HAIR DRYER, aimed
 *  side-on toward +x), the ORANGE worker at WORKB_L (screen-right: the CAMPFIRE tray FIRE_L on the table in front of the blob). THE
 *  WINDPIPE (PIPE_L = its base centre on the floor, radius PIPE_R): a big clear-walled ribbed pink tube rising through the ceiling at the
 *  back right (the morning sun pours DOWN it), an arched DOOR at its base facing the camera (PIPEDOOR_L), the "CO2" board on it
 *  (CO2SIGN_L, CO2SIGN_W x CO2SIGN_H: unlit + unreadable until labAt.co2), the EXIT sign high on it (EXIT_L). The trios walk TRIO_PATH. */
export const LAB_HW = 4.0, LAB_H = 4.6, LAB_BACK = -3.4;
export const TABLE_L: V3 = [-0.25, 0, -1.7];
export const TABLE_W = 1.5, TABLE_D = 0.8, TABLE_Y = 0.85;
export const BLOB_L: V3 = [-0.3, TABLE_Y, -1.75];
export const BLOB_H = 0.75;
// (QA-B fix C15) a step further left: his lowered (bigger) dryer stays out of C8blob until he swings it up
export const WORKA_L: V3 = [-1.62, 0, -1.45];
export const WORKB_L: V3 = [0.95, 0, -1.3];
export const FIRE_L: V3 = [0.12, TABLE_Y, -1.5];
export const PIPE_L: V3 = [1.75, 0, -2.75];
export const PIPE_R = 0.6;
export const PIPEDOOR_L: V3 = [PIPE_L[0], 0, PIPE_L[2] + PIPE_R];
// (QA-B fix B6) the board + the EXIT sign hang on the LEFT half of the pipe's front; the trios rise in the RIGHT half (never behind them)
export const CO2SIGN_L: V3 = [PIPE_L[0] - 0.47, 2.0, PIPE_L[2] + PIPE_R + 0.08];
export const CO2SIGN_W = 0.9, CO2SIGN_H = 0.47;   // (QA-B) >= 6 % in the wider C9pipe
export const EXIT_L: V3 = [PIPE_L[0] - 0.47, 2.68, PIPE_L[2] + PIPE_R + 0.06];
/** the trios' march (shot 9): the blob -> the table's front edge -> the floor -> across to the windpipe door -> up inside the pipe */
// (QA-B fix A3) along the table top to its front-right corner, a hop down, then ACROSS THE FRONT of the orange worker (z -0.85: never
// behind his legs), back into the door, then UP the right half of the pipe (near its front wall: clear of the board + EXIT)
export const TRIO_PATH: V3[] = [
  [BLOB_L[0], TABLE_Y + 0.02, BLOB_L[2] + 0.3], [0.38, TABLE_Y, -1.36], [0.6, 0, -1.0], [1.45, 0, -1.0], [PIPEDOOR_L[0] + 0.05, 0, PIPEDOOR_L[2] + 0.1],
  [PIPE_L[0] + 0.2, 0.25, PIPE_L[2] + 0.42], [PIPE_L[0] + 0.2, LAB_H + 0.5, PIPE_L[2] + 0.42],
];
/** the two WATER droplets: down off the table with the trios, then they waddle off the other way (screen-left, out of the frame) */
export const WATER_PATH: V3[] = [
  [BLOB_L[0], TABLE_Y + 0.02, BLOB_L[2] + 0.3], [0.38, TABLE_Y, -1.36], [0.6, 0, -1.0], [-0.2, 0, -0.75], [-2.6, 0, -0.5],
];
/** THE GYM (local to GYM; shot 11): a generic gym hall (x +-GYM_HW, ceiling GYM_H, the back wall at GYM_BACK; tall windows in the LEFT wall
 *  (the low sun from screen-left), the big wall SIGN centred high on the back wall behind BEAN (GYMSIGN_L, GYMSIGN_W x GYMSIGN_H: "GYM"
 *  until the BANNER "FANCY / BREATHING / CLUB" unrolls over it: gymAt.banner). THE TREADMILL (TREAD_L = its floor centre, facing the
 *  camera, belt top TREAD_Y; side rails at hip height FLANK BEAN (never cross him); a small console + the big red STOP button on a post at
 *  screen-right STOPBTN_L). BEAN's soles TREAD_STAND. */
export const GYM_HW = 4.0, GYM_H = 4.2, GYM_BACK = -3.4;
export const GYMSIGN_L: V3 = [0, 2.75, GYM_BACK + 0.04];
export const GYMSIGN_W = 2.4, GYMSIGN_H = 1.5;
export const TREAD_L: V3 = [0, 0, -1.5];
export const TREAD_Y = 0.2;
export const TREAD_STAND: V3 = [0, TREAD_Y, -1.45];
// (QA-B fix B12) a BIG red gag button on a wider console, moved out past the handrail (x 0.5)
export const STOPBTN_L: V3 = [0.72, 1.0, -1.3];
/** the shared palettes: BEAN's eye (= butterfly / deja / nostril EYE_PAL), the butterfly wings (fx_port drawButterfly: BF_PAL), and the
 *  BREATHE IT OUT things (WT_PAL: the scale + its amber display, the water droplets, the sweat drops, the jar, the fat blob, the CO2 trio
 *  (C charcoal, O red + white), the NOPE stamp red, the lab pinks, the crew (TEAL / ORANGE), the gym, the follow badge (a GENERIC pill)) */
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
/** BACK-COMPAT for the copied kits (cast_crew / body_art style code reads NC_PAL): the same crew colours */
export const NC_PAL = {
  wall: "#f2a8b0", wallDk: "#c86a80", tunnel: "#e88a98", pillow: "#ffb8c8", leftCrew: "#2aa8a0", leftCrewDk: "#1a7a74", rightCrew: "#ff8a3a",
  rightCrewDk: "#c85a1a", brass: "#d8a83a", clock: "#fff4dc", card: "#f4ecd0", onShift: "#4ad86a", offShift: "#e0404a", lab: "#5ab8ff",
  labDeep: "#1a2a6a", neon: "#7af0ff", lemon: "#ffe23a", pine: "#2a8a4a", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726",
};

// ---------------- camera (cam pass done: framings checked with stills at 0.4) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Bd = at(BED), Lb = at(LAB), Gm = at(GYM);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// youre 0 lighter 9 morning 23 | bed 52 | weigh 76 (SEAMLESS) tonight 95 | then 119 (HARD CUT) again 126 tomorrow 134 | gone 162 | where
// 190 go 204 | out 235 (HARD CUT) mouth 247 | every 271 (SEAMLESS) breath 282 water 313 | sweat 353 joins 362 | and 392 (SEAMLESS) night
// 403 adds 428 up 437 | now 464 (HARD CUT, THE TURN) weird 474 part 482 | (TUMMY IRIS 495-509) when 509 fat 529 | melt 567 | burn 596
// away 601 | most 628 (SEAMLESS) leaves 640 carbon 653 dioxide 662 | you 689 (HARD CUT, THE PEAK) breathe 709 fat 728 | so 751 (HARD CUT)
// gym 790 fancy 806 breathing 817 | follow 858 facts 900.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shots 1-2: BEDTIME (ONE camera timeline, seamless at 76): the medium wide (BEAN on the scale, the bed, the moonlit window, room
// for the MORNING BUBBLE), then the glide down onto THE SCALE (BEAN full figure + the big display) landing before "tonight" ----
const C1hook = (f: number, d = 0) => K(f, Bd(-1.22, 1.2, 2.0 - 0.06 * d), Bd(-1.22, 1.1, -0.95), 50);
const C2scale = (f: number, d = 0) => K(f, Bd(-1.25, 1.1, 1.72 - 0.04 * d), Bd(-1.25, 1.03, -0.93), 50);
// ---- shot 3: TOMORROW: THE MATCH CUT (= C2scale's end framing), then the glide right + wider for the search (BEAN kneeling at the bed's
// foot, the flashlight + the dust bunnies, the "?" room above him; the display still fully in at the left) ----
// (QA fix A5) a touch right + wider: the flashlight beam + its spot under the bed in frame, the display still fully in at the left
const C3search = (f: number) => K(f, Bd(-0.4, 1.05, 2.4), Bd(-0.4, 0.92, -0.75), 54);
// ---- shots 4-6: THE SLEEP (ONE camera timeline, seamless at 271 + 392): his sleeping head + the pillow (the whole head, the caption
// above it); the glide back to the conga medium (his head on the pillow, the duvet drape, the rug + THE JAR, the window above); then
// the time-lapse frame (the window + moon, the jar + its tag, the alarm clock on the nightstand) ----
// (QA fix B13) his face sits low-centre, the pillow is cropped to a strip (<= 20 %), the night window above holds the caption
const C4mouth = (f: number) => K(f, Bd(0.62, 1.24, -0.2), Bd(0.64, 1.05, -1.62), 50);
const C5conga = (f: number, d = 0) => K(f, Bd(0.28, 1.05, 1.35 - 0.06 * d), Bd(0.3, 0.95, -1.5), 54);
// (QA fix A4) centred on the jar + ladder + the window's moon (the clock at the right edge): the fill + the 3.2x stream read
const C6night = (f: number, d = 0) => K(f, Bd(0.3, 1.12, 1.9 - 0.08 * d), Bd(0.3, 1.0, -1.5), 54);
// ---- shot 7: THE TURN (a STILL frame: BEAN on the bed + the window + both curtains + the sun pool on the floor in ONE frame), then the
// push onto his drawn tummy (cast tummyAt: BED_Y + 0.79) for the iris ----
const C7turn = (f: number) => K(f, Bd(0.0, 1.4, 2.1), Bd(0.0, 1.15, -1.85), 46);
const C7tummy = (f: number) => K(f, Bd(0.0, TUMMY_L[1] + 0.03, TUMMY_L[2] + 0.95), Bd(0.0, TUMMY_L[1], TUMMY_L[2]), 46);
// ---- shots 8-9: THE FAT LAB (ONE camera timeline, seamless at 628): the blob + its tag; the glide left for the HAIR DRYER (teal worker
// + blob); the glide right for the CAMPFIRE (blob + orange worker; held through the POOF); the glide to the windpipe (door, CO2, EXIT) ----
// (QA-B fix B9) a touch back + up: the blob + its tag big, the new flask shelves + the lab dressing behind it (not a flat pink wall)
const C8blob = (f: number) => K(f, Lb(-0.36, 1.52, 1.1), Lb(-0.36, 1.32, -1.75), 52);
// (QA-B fix C16) a touch wider: the teal worker + the sunbathing blob's raised arm both inside the frame
const C8dry = (f: number) => K(f, Lb(-0.86, 1.35, 2.2), Lb(-0.86, 1.15, -1.55), 56);
const C8fire = (f: number) => K(f, Lb(0.4, 1.35, 2.2), Lb(0.4, 1.15, -1.5), 52);
// (QA-B fix A3/B14) ONE wide still frame for the breath, the POOF, the march + the pipe: the blob (left), the march lane on the floor in
// front of the orange worker, the door, the CO2 board + EXIT (right); the glide happens BEFORE the inhale (616-634)
const C9pipe = (f: number, d = 0) => K(f, Lb(0.84, 1.5, 2.9 - 0.08 * d), Lb(0.84, 1.8, -2.0), 63);
// ---- shot 10: THE PEAK (the meme head >= 35 % of the frame height, the hair inside the frame; the parade streams out to screen-right) ----
const C10meme = (f: number, d = 0) => K(f, Bd(BEANM_L[0] + 0.1, 1.36, BEANM_L[2] + 2.0 - 0.04 * d), Bd(BEANM_L[0] + 0.1, 1.33, BEANM_L[2]), 46);
// ---- shot 11: THE BUTTON (the gym): a medium on BEAN jogging ("so yes"), the glide back + up to the wide (BEAN on the treadmill, the
// sign + banner above him, room for the FOLLOW badge above the banner) landing before "gym" ----
const C11bean = (f: number) => K(f, Gm(0.0, 1.35, 0.85), Gm(0.0, 1.2, -1.45), 50);
// (QA-B fix B11) a touch lower: less dead ceiling, more of the sunlit floor + his shadow
const C11gym = (f: number, d = 0) => K(f, Gm(0.0, 1.62, 2.6 - 0.1 * d), Gm(0.0, 1.9, -1.5), 54);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(66, 1), C2scale(90), C2scale(119, 1)],
  2: [C1hook(0), C1hook(66, 1), C2scale(90), C2scale(119, 1)],
  3: [C2scale(119, 1), C2scale(172, 1.5), C3search(192), C3search(235)],
  4: [C4mouth(235), C4mouth(259), C5conga(281), C5conga(381, 1), C6night(399), C6night(464, 1)],
  5: [C4mouth(235), C4mouth(259), C5conga(281), C5conga(381, 1), C6night(399), C6night(464, 1)],
  6: [C4mouth(235), C4mouth(259), C5conga(281), C5conga(381, 1), C6night(399), C6night(464, 1)],
  // (QA fix C17) one 25-frame push 484-509: his head stays in frame through the start of the iris (495-499)
  7: [C7turn(464), C7turn(484), C7tummy(509)],
  8: [C8blob(509), C8blob(540), C8dry(560), C8dry(576), C8fire(594), C8fire(616), C9pipe(634), C9pipe(689, 1)],
  9: [C8blob(509), C8blob(540), C8dry(560), C8dry(576), C8fire(594), C8fire(616), C9pipe(634), C9pipe(689, 1)],
  10: [C10meme(689), C10meme(751, 1)],
  11: [C11gym(751), C11gym(950, 1)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the peak punch, the curtains flung, the POOF) */
const KICKS: [number, number][] = [[BEAT.peak, 0.012], [472, 0.004], [640, 0.004]];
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
