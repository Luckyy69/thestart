// "Nose Shifts" (the NASAL CYCLE: you only breathe through one nostril at a time): Bean Stories short #35, timed to
// ~/nostril-short/voice/words.json (86 words, last word "facts." ends 31.30 s = frame 939; voice.wav 31.39 s). TOTAL 975 frames (32.5 s)
// = voice + ~1.2 s (the button: BEAN winks under the FOLLOW badge; a clean end).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Right now, you're only breathing through one nostril."), a
// personal CHECKABLE claim the viewer tests on the spot (the VIRAL formula: "Try it. Cover one side... then the other." is staged so
// the viewer COPIES BEAN), climbing to ONE twist: each nostril smells the world a little differently, and lying on your side makes the
// BOTTOM one clock out and the TOP one take over. Button: "your nose is running. Two shifts."
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 18 frames, eased, never a whip) + 5 HARD CUTS (189
// "One" NOSE HQ; 402 THE PEAK meme; 477 THE TURN NOSE HQ; 604 "And" the bedroom; 747 "So" the button) + 4 SEAMLESS changes (80 on the
// street: the nose close-up glides back to the MIRROR framing; 246 + 325 in NOSE HQ (one camera timeline 189-402); 521 in the smell lab)
// + 1 NOSE IRIS (642-656: a circle opens from BEAN's nose as he lies on his side, onto the TILTED NOSE HQ).
// 3 LIGHT low sun, long shadows, blue shade, haze: a storybook STREET at golden hour (the low sun from screen-left, long shadows, blue
// shade, a warm haze, leaves drifting) -> NOSE HQ (the low sun pours IN through the two nostril TUNNELS at the back: long golden shafts
// across the floor toward camera, blue shade, dusty haze; only the WORKING tunnel blazes) -> THE PEAK (the street, re-lit: a roaring
// wind-tunnel look) -> **THE TURN "Now the weird part" (477, hard cut in, a STILL camera): the FOREMAN throws the big LAB LEVER side-on
// (477-483): roller BLINDS drop over both tunnel mouths (480-492: the golden shafts die WITH them), cool blue LAB LAMPS + a "SMELL LAB"
// neon sign glow up (486-500): HQ becomes a blue-violet smell lab** -> the bedroom at NIGHT (moonlight + a warm bedside lamp) -> the
// TILTED NOSE HQ at night (moonlight through the tunnels) -> the golden street again (the button).
// 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: the HARD CUT at 402 ("the other side does all the work"): BEAN
// close-up, his working nostril HUGE and flaring like a JET INTAKE sucking in leaves, a butterfly, a sock, a hat; the other one pinched
// shut and SNORING (a nightcap, a snot-bubble-free snore bubble "Zzz"), sweat flying, eyes bulging, hair blown toward the intake; held to
// the hard cut at 477 (it never fades).
// Facts (SCRIPT.md): the NASAL CYCLE: the turbinates (erectile tissue) of one side swell while the other side's shrink, so airflow is
// dominant in one nostril at a time, swapping every few hours (~2-7 h, most adults; Kayser 1895; Pendolino et al. 2018); lying on your
// side congests the BOTTOM nostril and opens the TOP one (Haight & Cole 1986); the high-flow and low-flow nostrils pick up different
// odorants better (Sobel et al., Nature 1999). Keep it fuzzy: "every few hours", never an exact period.
// Every character GENERIC: no real people, no likenesses, no logos, no brands (the FOLLOW badge is a generic pill, no platform's look).
// Watermark + captions on (Nostril.tsx). World units metres. PLACES (each its own world offset):
//   STREET (0,0,0)    a storybook STREET at golden hour (shots 1, 2, 6 THE PEAK "meme", 11): pavement + cobbles, warm house fronts, a
//                     tree with drifting leaves, the low sun from screen-left. BEAN stands on BEAN_L facing the camera.
//   HQ (1000,0,0)     NOSE HQ inside BEAN's nose (shots 3, 4, 5, 7 THE TURN, 8 the smell lab): a cosy pink "nasal works" engine room;
//                     the FRONT wall holds the two arched TUNNEL GATES "LEFT" (screen-left) + "RIGHT" (they run out to the nostrils:
//                     the low sun pours in), the punch CLOCK "NOSE SHIFT" + the SHIFT WHISTLE between them; a giant BELLOWS + a
//                     HAMMOCK in each tunnel mouth; the LAB LEVER + the "SMELL LAB" neon for the turn.
//   BED (2000,0,0)    BEAN's BEDROOM at night (shot 9): the bed side-on, the moon in the window, a warm bedside lamp.
//   TILT (3000,0,0)   THE TILTED NOSE HQ (shot 10): the SAME room rolled +90 deg about z (tiltPt: the LEFT gate is now at the BOTTOM,
//                     the RIGHT gate at the TOP; the old left wall is the floor at y 0), at night.
import { W } from "./words";
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 975;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1560000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const STREET: V3 = [0, 0, 0];
export const HQ: V3 = [1000, 0, 0];
export const BED: V3 = [2000, 0, 0];
export const TILT: V3 = [3000, 0, 0];

/** named beat FRAMES (audio cues + key gags). Derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the street) ----
  right: 0,                          // 0: BEAN on the golden street, already POINTING at the lens ("RIGHT NOW" 0-17), finger down 18-28
  breathing: fr(W.breathing),        // 35: he breathes in (35-60): the push onto his nose lands by 50
  one: fr(W.one),                    // 53: "ONE NOSTRIL (58).": the air stream goes into ONE nostril only (the other: a tiny "closed" puff)
  nostril: fr(W.nostril),
  // ---- shot 2 TRY IT (seamless at 80: the camera glides back to the MIRROR framing, still from 84) ----
  try: fr(W.try),                    // 85: "TRY IT. (95)": eyes on the lens, brows up, a nod, his finger rises beside his nose (the invite)
  cover: fr(W.cover),                // 117: "COVER ONE SIDE (133)...": the finger presses his LEFT nostril (screen-right) 117-127; a BIG WHOOSH
  side: fr(W.side),                  //      inhale through the right one 129-150 (hair streams back, a leaf sucked in, chest swells)
  other: fr(W.other),                // 163: "then the OTHER.": the finger hops across (153-161); a PATHETIC WHEEZE 163-185 (one leaf barely twitches)
  // ---- shot 3 SLACKING (HARD CUT: NOSE HQ; ONE HQ timeline 189-402) ----
  hq: 189,                           // 189: "ONE SIDE IS SLACKING (207).": the LEFT worker lounges in his hammock, the RIGHT worker sweats at his bellows
  slacking: fr(W.slacking),
  // ---- shot 4 SHIFT CHANGE (seamless at 246) ----
  every: fr(W.every),                // 246: "EVERY FEW HOURS (261),": the punch CLOCK "NOSE SHIFT": its hands SPIN (246-276)
  hours: fr(W.hours),
  switches: fr(W.switches),          // 283: "your nose SWITCHES SHIFTS (294).": the WHISTLE (279-290); right drops the handle + flops into his hammock,
  shifts: fr(W.shifts),              //      left hops out + grabs his bellows (283-300); the ON SHIFT arrow flips RIGHT -> LEFT (286-294)
  // ---- shot 5 SWELL (seamless at 325) ----
  swells: fr(W.swells),              // 342: "One side SWELLS UP (354)": the RIGHT tunnel's pink walls inflate like pillows, squeezing the gate shut (342-358)
  break: fr(W.break),                // 372: "and takes a BREAK...": sleep mask on (363-372), the BREAK sign flips (368-376), Zzz
  // ---- shot 6 THE PEAK (HARD CUT: the street, the meme) ----
  peak: 402,                         // 402: "the OTHER SIDE does ALL the WORK (432).": BEAN THE JET-INTAKE MEME (fully on 402), held to 476
  work: fr(W.work),
  // ---- shot 7 THE TURN (HARD CUT: NOSE HQ; a still camera) ----
  turn: 477,                         // 477: "NOW the WEIRD (486) PART (493).": the FOREMAN throws the LAB LEVER (477-483), the BLINDS drop (480-492),
  weird: fr(W.weird),                //      LOOK hq -> lab (481-497): the lab lamps + the "SMELL LAB" neon glow up (486-500)
  part: fr(W.part),
  // ---- shot 8 THE SMELL LAB (seamless at 521) ----
  each: fr(W.each),                  // 521: "EACH NOSTRIL (529) SMELLS (543) the WORLD (556)": the two TASTERS sniff the same flower (540-552)
  smells: fr(W.smells),
  differently: fr(W.differently),    // 573: "a little DIFFERENTLY.": the verdict cards: LEFT "LEMON!" (562-570), RIGHT "...PINE?" (566-574); they stare at each other
  // ---- shot 9 LIE ON YOUR SIDE (HARD CUT: the bedroom at night; NOSE IRIS out 642-656) ----
  bed: 604,                          // 604: "And if you LIE (618) ON YOUR SIDE (630)...": BEAN flops onto his side in bed (618-632)
  lie: fr(W.lie),
  side5: fr(W.side5),
  // ---- shot 10 THE TILT (the NOSE IRIS in: the tilted NOSE HQ) ----
  bottom: fr(W.bottom),              // 659: "the BOTTOM one CLOCKS OUT (674-684),": the bottom worker punches OUT (674-684, ka-chunk 682) and leaves
  clocks: fr(W.clocks),
  out: fr(W.out),
  top: fr(W.top),                    // 705: "and the TOP one TAKES OVER (717-725).": the top worker jolts awake, punches IN (711-717), pumps
  over: fr(W.over),
  // ---- shot 11 THE BUTTON (HARD CUT: the street) ----
  so: 747,                           // 747: "SO YES... (752) your NOSE is RUNNING (802).": BEAN nods, deadpan; his NOSE sprouts tiny legs + jogs (800-834)
  running: fr(W.running),
  two: fr(W.two),                    // 837: "TWO SHIFTS. (844)": two fingers up beside his face + a "2 SHIFTS" card
  follow: fr(W.follow),              // 881: "FOLLOW for more weird body facts. (923)": he points UP at the FOLLOW badge (878-891), winks (904-914)
  facts: fr(W.facts),
  end: 975,
} as const;

export const FLASHES: number[] = [BEAT.peak]; // the MEME punch (one decaying flash, no strobe)

export type Look = "street" | "meme" | "hq" | "lab" | "night" | "tilt";
export type Place = "street" | "hq" | "bed" | "tilt";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 80, look: "street", place: "street", light: "golden" },   // THE HOOK: "Right now, you're only breathing through one nostril." (0-73)
  { id: 2, a: 80, b: 189, look: "street", place: "street", light: "golden" }, // TRY IT (seamless): "Try it. Cover one side... then the other." (85-173)
  { id: 3, a: 189, b: 246, look: "hq", place: "hq", light: "golden" },        // SLACKING (HARD CUT): "One side is slacking." (189-224)
  { id: 4, a: 246, b: 325, look: "hq", place: "hq", light: "golden" },        // SHIFT CHANGE (seamless): "Every few hours, your nose switches shifts." (246-309)
  { id: 5, a: 325, b: 402, look: "hq", place: "hq", light: "golden" },        // SWELL (seamless): "One side swells up and takes a break..." (325-386)
  { id: 6, a: 402, b: 477, look: "meme", place: "street", light: "golden" },  // THE PEAK (HARD CUT): "the other side does all the work." (402-441)
  { id: 7, a: 477, b: 521, look: "hq", place: "hq", light: "golden" },        // THE TURN (HARD CUT; hq -> lab 481-497): "Now the weird part." (477-505)
  { id: 8, a: 521, b: 604, look: "lab", place: "hq", light: "golden" },       // THE SMELL LAB (seamless): "Each nostril smells the world a little differently." (521-590)
  { id: 9, a: 604, b: 656, look: "night", place: "bed", light: "golden" },    // LIE ON YOUR SIDE (HARD CUT; NOSE IRIS out 642-656): "And if you lie on your side..." (604-646)
  { id: 10, a: 656, b: 747, look: "tilt", place: "tilt", light: "golden" },   // THE TILT (iris in): "the bottom one clocks out, and the top one takes over." (655-736)
  { id: 11, a: 747, b: 975, look: "street", place: "street", light: "golden" }, // THE BUTTON (HARD CUT): "So yes... your nose is running. Two shifts. Follow for more weird body facts." (747-939)
];
/** dissolve lengths (frames) INTO shot id. None in this short (the iris into 10 is a clipped second layer: IRIS) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["hq", "lab", 481, 497, "hq"],               // THE TURN "Now the weird part": the blinds drop over the sunny tunnels, the blue lab lamps come up
];
/** shots that share another shot's (frozen) sun: the street (2, 6, 11 share 1's), NOSE HQ (4, 5, 7, 8 share 3's) */
export const SUN_FROM: Record<number, number> = { 2: 1, 6: 1, 11: 1, 4: 3, 5: 3, 7: 3, 8: 3 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };

/** a trapezoid-velocity ease 0..1 (accel / decel over the fraction a at each end, constant speed 1 / (1 - a) between) */
const trap = (x: number, a = 0.15) => {
  const u = clamp01(x), v = 1 / (1 - a);
  return u < a ? (v * u * u) / (2 * a) : u > 1 - a ? 1 - (v * (1 - u) * (1 - u)) / (2 * a) : v * (u - a / 2);
};
const coverR = (c: [number, number], pad: number) => Math.max(...[[0, 0], [1080, 0], [0, 1920], [1080, 1920]].map(([x, y]) => Math.hypot(x - c[0] * 1080, y - c[1] * 1920))) + pad;
/** THE NOSE IRIS (shot 9 -> 10; global frame f; Nostril.tsx): the TILTED NOSE HQ layer (shot `into`) is drawn OVER the bedroom, clipped
 *  to a circle centred on BEAN's NOSE (C9nose looks at NOSELIE_L, so c = the frame centre) whose radius grows from 0 (f0) to full cover
 *  (f1: past the farthest corner + the rim); trapezoid speed, <= ~10 % of the frame width per frame. fx_vision NoseIris draws the rim (a
 *  soft pink NOSTRIL rim + a few comic nose hairs). From f1 on only shot `into` renders. The bedroom camera must hold his nose on c from
 *  f0 - 6. Words: "side..." ends 646, "the" 655: the iris sits on the pause. */
export const IRIS = { into: 10, f0: 642, f1: 656, c: [0.5, 0.5] as [number, number], rim: 70 };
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
/** the STREET shots 1-2 share ONE timeline (seamless at 80); NOSE HQ shots 3-5 share ONE timeline (seamless at 246 + 325) and shots 7-8
 *  another (seamless at 521): their state is a function of the global time t. Shots 6 (THE PEAK) + 11 (THE BUTTON) are the street too,
 *  their own moments after a hard cut. */
export const inStreet = (id: number) => id === 1 || id === 2 || id === 6 || id === 11;
export const inHq = (id: number) => id === 3 || id === 4 || id === 5 || id === 7 || id === 8;
/** the HQ "day shift" timeline (3-5: the shift change + the swell) vs the "lab" timeline (7-8: the turn + the smell lab) */
export const inShift = (id: number) => id === 3 || id === 4 || id === 5;
export const inLab = (id: number) => id === 7 || id === 8;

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

/** THE STREET (shots 1, 2, 11; local to STREET). bean = BEAN's SOLES (pavement at y 0), yaw (0 = facing the camera (+z)).
 *  NOSTRIL NAMES ARE BEAN'S: his LEFT nostril is on SCREEN-RIGHT (he faces us). Before the shift change his RIGHT nostril works (HQ:
 *  the RIGHT worker pumps) and his LEFT one slacks.
 *  shot 1: walk (1 -> 0: he is finishing a stride on frame 0, planted by 8), point (0..1 his finger aimed AT THE LENS: 1 from frame 0 (the
 *  first frame already reads), down 18-28), breath (0..1 a slow inhale 35-60, held, out 66-78), flow (0..1 the AIR STREAM into his RIGHT
 *  nostril (screen-left) 40-76: fx draws it; his left nostril shows a tiny blocked "pff" + a little "closed" mark).
 *  shot 2 (the MIRROR: the viewer copies him): invite (0..1 "Try it." 85-95: brows up, eyes on the lens, a little nod, his index finger
 *  rises beside his nose), coverA (0..1 the finger PRESSES his LEFT nostril (screen-right) 117-127, held to 151), whoosh (0..1 the BIG
 *  inhale through the right one 129-150: hair streams back toward his nose, chest + cheeks swell, a drifting LEAF gets sucked in;
 *  fx WHOOSH lines), coverB (0..1 the finger hops across to the RIGHT nostril (screen-left) 151-161, held to 186), wheeze (0..1 the
 *  pathetic inhale through the LEFT 163-185: cheeks hollow, eyes cross a little, a thin squeaky stream, a second leaf barely twitches),
 *  shrug (0..1 a tiny "see?" shrug 176-188).
 *  shot 11 (THE BUTTON): nod (0..1 "So yes..." a slow wise nod 747-762), legs (0..1 his NOSE sprouts two tiny legs in sneakers 798-806,
 *  tucked away 830-838), jog (frame-PAIR 0/1 the nose legs jog on the spot 802-832), look (0..1 he looks down cross-eyed at his jogging
 *  nose 804-814, back to the lens 828-836), two (0..1 two fingers up beside his cheek on "Two shifts" 834-842, down 868-878), badge (0..1
 *  the FOLLOW badge pops in above him 876-884: a scale-in, never a pop), point (0..1 he points UP at it 878-890, held), wink (0..1 a
 *  wink + grin 904-914, held). */
export const streetAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { bean: BEAN_L as V3, yaw: 0, walk: 0, point: 0, breath: 0, flow: 0, invite: 0, coverA: 0, whoosh: 0, coverB: 0, wheeze: 0, shrug: 0, nod: 0, legs: 0, jog: 0, look: 0, two: 0, badge: 0, wink: 0 };
  if (id === 1 || id === 2) {
    return {
      ...Z, walk: 1 - ramp(t, 0, T(8)), point: 1 - ramp(t, T(18), T(10)), breath: pulse(t, T(35), T(25), T(6), T(12)), flow: pulse(t, T(40), T(8), T(20), T(8)),
      invite: ramp(t, T(85), T(10)) * (1 - ramp(t, T(113), T(6))),
      coverA: ramp(t, T(117), T(10)) * (1 - ramp(t, T(151), T(5))), whoosh: pulse(t, T(121), T(16), T(4), T(9)),
      coverB: ramp(t, T(157), T(6)) * (1 - ramp(t, T(184), T(4))), wheeze: pulse(t, T(163), T(16), T(2), T(6)), shrug: pulse(t, T(176), T(6), T(4), T(4)),
    };
  }
  if (id === 11) {
    return {
      ...Z, nod: pulse(t, T(747), T(8), T(0), T(8)), legs: ramp(t, T(798), T(8)) * (1 - ramp(t, T(830), T(8))), jog: f >= 802 && f < 832 ? Math.floor(f / 2) % 2 : 0,
      look: ramp(t, T(804), T(10)) * (1 - ramp(t, T(828), T(8))), two: ramp(t, T(834), T(8)) * (1 - ramp(t, T(868), T(10))),
      badge: ramp(t, T(876), T(8)), point: ramp(t, T(878), T(12)), wink: ramp(t, T(904), T(10)),
    };
  }
  return Z;
};
/** the drifting LEAVES of shot 2 (local to STREET): leaf i (0 = the one sucked in on the whoosh 129-148: it drifts down the LEFT edge of
 *  the mirror frame, then is pulled sideways at NOSE height into his RIGHT nostril, never crossing his eyes; 1 = the one that barely twitches on the wheeze
 *  163-185, screen-RIGHT of his face) drifts down in front of BEAN; p = its centre, spin (rad), on 0..1 (it vanishes INTO his nostril
 *  at the end of the whoosh: scale-out, never a pop). */
export const leafAt = (i: number, f: number): { p: V3; spin: number; on: number } => {
  if (i === 0) {
    const d = Math.max(0, f - 98), s = clamp01((f - 129) / 18), s2 = s * s;
    const x0 = -0.2, y0 = 1.42 - 0.006 * d, N = NOSE_L;   // drifts down the frame's LEFT edge (C2mirror is only ~0.6 m wide), outside his eyes
    return { p: [x0 + (N[0] - 0.03 - x0) * s2, y0 + (N[1] - 0.01 - y0) * s2, BEAN_L[2] + 0.35 - 0.3 * s2], spin: 0.08 * f + 6 * s2, on: f >= 98 && f < 149 ? Math.min(1, (f - 98) / 4, (1 - s) * 8) : 0 };
  }
  // (QA fix C#20) beside his jaw (screen-right, the slacking LEFT nostril's side), clear of the ear; a visible feeble twitch on the wheeze
  const d = f - 150, tw = f >= 163 && f < 186 ? 0.032 * Math.max(0, Math.sin((f - 163) * 0.55)) * (1 - (f - 163) / 23) : 0;
  return { p: [0.185 - 0.0004 * d - tw, 1.17 - 0.002 * d + 0.4 * tw, BEAN_L[2] + 0.3], spin: 0.05 * f + 3 * tw, on: f >= 150 && f < 189 ? Math.min(1, (f - 150) / 4) : 0 };
};
/** shot 6 THE PEAK (the street, BEAN on BEAN_L, a big close-up): meme (1 for the whole shot: a STEP at 402 = the first frame; it ends at
 *  the hard cut 477: never fades), flare (frame-PAIR 0/1: the giant LEFT nostril (screen-right) pulses wider / less wide: ONE part
 *  changes), roar (continuous phase 0..1: the intake's swirl lines turn), snore (0..1 the PINCHED right nostril's snore bubble grows and
 *  shrinks on a slow 30-frame breath, never pops in one frame), sweat (frame-PAIR 0/1), hair (0..1 his hair streams toward the intake),
 *  quake (frame-PAIR skew -1 / +1: his whole head shudders a little). Items sucked in: suckAt. */
export const memeAt = (id: number, t: number) => {
  if (id !== 6) return { meme: 0, flare: 0, roar: 0, snore: 0, sweat: 0, hair: 0, quake: 0 };
  const f = t * FPS;
  return { meme: 1, flare: Math.floor(f / 3) % 2, roar: (f % 18) / 18, snore: 0.5 - 0.5 * Math.cos(((f - 402) / 30) * Math.PI * 2), sweat: Math.floor(f / 4) % 2, hair: ramp(t, T(402), T(4)), quake: Math.floor(f / 2) % 2 ? 1 : -1 };
};
/** THE INTAKE STREAM (shot 6): item i (0..N_SUCK-1) spirals INTO the giant nostril: u 0..1 its life (born at the frame edge, swallowed at
 *  u = 1: it shrinks into the nostril, never pops), ang = its start heading (rad, round the nostril), kind = what it is (SUCK_KINDS), spin
 *  (rad), on 0..1. Each lives 26 frames; the stream loops 402-476 (staggered evenly; nothing is born after 462 so the stream is
 *  EMPTYING, not cut, at the hard cut). */
export const N_SUCK = 14;
export const SUCK_KINDS = ["leaf", "leaf", "butterfly", "leaf", "sock", "leaf", "feather", "butterfly", "leaf", "hat", "leaf", "paper", "leaf", "butterfly"] as const;
export const suckAt = (i: number, f: number): { u: number; ang: number; kind: (typeof SUCK_KINDS)[number]; spin: number; on: number } => {
  const L = 26, o = (i * L) / N_SUCK, c = f - 402 - o, n = Math.floor(c / L), born = 402 + o + n * L, u = c >= 0 ? (c - L * n) / L : 0;
  const on = f >= 402 && f < 477 && c >= 0 && born <= 462 ? Math.min(1, u * 8) : 0;
  return { u, ang: ((((i + 5 * n) * 137.5) % 360) * Math.PI) / 180, kind: SUCK_KINDS[i % SUCK_KINDS.length], spin: u * 7 + i, on };
};
/** NOSE HQ (global t). NAMES: the LEFT worker (his station: the LEFT tunnel, screen-left) + the RIGHT worker; the FOREMAN (cast_officer's
 *  bean: peaked cap, hi-vis vest, a whistle on a cord).
 *  shots 3-5 (inShift, ONE timeline): pump (continuous phase 0..1 of the WORKING bellows: one stroke per 16 frames), work (0 = the RIGHT
 *  side works .. 1 = the LEFT side works: the swap 283-300), lounge (frame-PAIR 0/1 the slacker's lazy idle: a toe wiggle / a page of a
 *  (wordless) comic), sweat (frame-PAIR 0/1 the working worker's sweat drops), clock (0..1 the punch CLOCK's hands SPIN through "a few
 *  hours" 246-276: clockHands), whistle (0..1 the SHIFT WHISTLE on top of the clock blows BY ITSELF as the hour hand hits the shift
 *  mark 279-290: steam + a "TOOT": the clock is its visible cause; no foreman in shots 3-5), hop (0..1 the LEFT worker
 *  rolls out of his hammock, lands + grabs his bellows handle 283-296), flop (0..1 the RIGHT worker lets go of his handle, staggers +
 *  flops back into his hammock 286-300), sign (0..1 the "ON SHIFT" arrow sign flips from pointing RIGHT to LEFT 286-294), swell (0..1
 *  the RIGHT tunnel's pink walls INFLATE like soft pillows / a bouncy castle, squeezing its gate almost shut 342-358), nap (0..1 the
 *  right worker pulls a sleep mask down + snuggles in 363-372), brk (0..1 the "BREAK" sign flips over on its hook 368-376), zzz (0..1
 *  his Zzz bubbles 372-402).
 *  shots 7-8 (inLab): lever (0..1 the FOREMAN (only in 7-8: at FOREMAN_L, right of the wall between the gates) THROWS the LAB LEVER: a
 *  giant wall KNIFE SWITCH thrown IN THE PICTURE PLANE from up-left to down-right 477-483: labLeverAng), blinds (0..1 roller blinds drop over
 *  both tunnel mouths 480-492: the golden shafts die with them), lab (0..1 the cool LAB LAMPS + the "SMELL LAB" neon glow up 486-500), toLab (0..1 the two workers (LEFT from his bellows, RIGHT
 *  rolling out of his hammock, sleep mask pushed up) pull on LAB GOGGLES and walk to the tasting spots TASTE_L / TASTE_R 497-519, during
 *  the glide to C8lab),
 *  sniffL / sniffR (0..1 the two TASTERS (the left + right workers in lab goggles; the right one with his sleep mask pushed up on his
 *  forehead) lean in and SNIFF the flower 540-552 / 544-556), verdictL (0..1 the LEFT taster flips up his score card "LEMON!" 562-570),
 *  verdictR (0..1 the RIGHT taster's card "...PINE?" 566-574), stare (0..1 they turn and stare at each other, baffled 578-592). */
/** (QA-B fix A2) THE THROW: a readable arc: the grip settles (477-478), a short wind-up back (478-479), then the yank accelerates over +
 *  down into the jaws (479-483, CLUNK on 483), a small bounce, settled by 487 */
const leverK = (f: number): number => {
  if (f < 479) return keys(f, [[477, 0], [479, -0.05]])[0];
  if (f < 483) { const u = (f - 479) / 4; return -0.05 + 1.08 * (u * u * (1.6 - 0.6 * u)); }
  return keys(f, [[483, 1.03], [485, 0.98], [487, 1]])[0];
};
/** (QA-B fix B5/C#23) the RIGHT worker's own lab leg (global frame): he rolls out of his hammock only once the foreman has marched off
 *  (hop 509-514), then walks to his tasting spot (514-525) */
export const labRightU = (f: number) => clamp01((f - 509) / 16);
export const hqAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { pump: 0, work: 0, lounge: 0, sweat: 0, clock: 0, whistle: 0, hop: 0, flop: 0, sign: 0, swell: 0, nap: 0, brk: 0, zzz: 0, lever: 0, blinds: 0, lab: 0, toLab: 0, sniffL: 0, sniffR: 0, verdictL: 0, verdictR: 0, stare: 0 };
  if (inShift(id)) {
    return {
      ...Z, pump: (f % 16) / 16, work: ramp(t, T(283), T(17)), lounge: Math.floor(f / 6) % 2, sweat: Math.floor(f / 4) % 2, clock: ramp(t, T(246), T(30)),
      whistle: pulse(t, T(279), T(3), T(6), T(4)), hop: ramp(t, T(283), T(13)), flop: ramp(t, T(286), T(14)), sign: ramp(t, T(286), T(8)),
      swell: ramp(t, T(342), T(16)), nap: ramp(t, T(363), T(9)), brk: ramp(t, T(368), T(8)), zzz: ramp(t, T(372), T(8)),
    };
  }
  if (inLab(id)) {
    return {
      ...Z, pump: (f % 16) / 16, work: 1, swell: 1, nap: 1, lever: leverK(f), blinds: ramp(t, T(480), T(12)), lab: ramp(t, T(486), T(14)), toLab: ramp(t, T(497), T(22)),
      sniffL: pulse(t, T(540), T(5), T(4), T(4)), sniffR: pulse(t, T(544), T(5), T(4), T(4)), verdictL: ramp(t, T(562), T(8)), verdictR: ramp(t, T(566), T(8)), stare: ramp(t, T(578), T(10)),
    };
  }
  return Z;
};
/** the punch clock's hands (rad, clockwise from 12) at (id, t): before 246 ~ 9:00; 246-276 the hour hand sweeps "a few hours" (to ~1:00)
 *  while the minute hand whirls 4 turns (eased: never a strobe: <= 0.6 rad per frame on the minute hand) */
export const clockHands = (id: number, t: number) => { const c = hqAt(id, t).clock; return { hour: (9 / 12) * Math.PI * 2 + c * (4 / 12) * Math.PI * 2, minute: c * 4 * Math.PI * 2 }; };
/** the LAB LEVER arm angle (rad from straight UP, IN THE PICTURE PLANE (about the world z axis); + = toward screen-RIGHT, the foreman's
 *  side): 0 = up, leaning a little screen-left ("DAY"), 1 = thrown over + down to screen-right ("LAB"): the handle drops ~0.7 m across
 *  the wall: the whole arm stays visible, never pointing at the lens (butterfly QA A#1: a lever thrown at the camera read as a fist pump) */
export const labLeverAng = (lever: number) => -0.3 + 2.45 * lever;   // (QA-B fix A2) a lower, shorter switch: the foreman reaches the up handle with his feet on the floor
/** the LAB LEVER handle centre (local to HQ) at (id, t): the foreman's hands grip it (cast), body draws it */
export const labLeverHandleL = (id: number, t: number): V3 => { const a = labLeverAng(hqAt(id, t).lever); return [LABLEVER_L[0] + LEVER_LEN * Math.sin(a), LABLEVER_L[1] + LEVER_LEN * Math.cos(a), LABLEVER_L[2]]; };
/** shot 9 THE BEDROOM (night; local to BED): sit (1: BEAN in pyjamas sits on the bed's front edge at SIT_L), yawn (0..1 a big yawn 605-617),
 *  lie (0..1 he FLOPS onto his side (LEFT side down: his head lands screen-right on the pillow, his face to the camera, body along -x)
 *  618-632: side-on, readable), snug (0..1 he snuggles in, eyes shut, a content smile 632-642). */
export const bedAt = (id: number, t: number) => {
  if (id !== 9) return { sit: 0, yawn: 0, lie: 0, snug: 0 };
  return { sit: 1, yawn: pulse(t, T(605), T(5), T(3), T(10)), lie: ramp(t, T(618), T(14)), snug: ramp(t, T(632), T(10)) };
};
/** shot 10 THE TILTED NOSE HQ (night; local to TILT; see tiltPt): settle (0..1 loose things slide down to the new floor + the room's
 *  wobble dies 656-668), squash (0..1 the BOTTOM (LEFT) tunnel's walls sag + swell shut under gravity 660-690), punchOut (0..1 the bottom
 *  worker slots his time card into the punch clock "OUT" 674-684: ka-chunk at 682), leave (0..1 he picks up his lunchbox, waves bye +
 *  walks off along the floor 686-714), wake (0..1 the top worker, dangling from his tipped hammock, jolts awake 696-704), climb (0..1 he
 *  scrambles up the ladder onto the TOP catwalk 702-713), punchIn (0..1 he punches IN at the top clock 711-717), pump (continuous phase
 *  of the TOP bellows from 717: he pumps it SIDEWAYS, the bellows being tipped too), glow (0..1 the top tunnel's moonlight brightens as
 *  it opens 705-725). */
export const tiltAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 10) return { settle: 0, squash: 0, punchOut: 0, leave: 0, wake: 0, climb: 0, punchIn: 0, pump: 0, glow: 0 };
  return {
    settle: ramp(t, T(656), T(12)), squash: ramp(t, T(660), T(30)), punchOut: keys(f, [[674, 0], [680, 0.8], [682, 1.05], [684, 1]])[0], leave: ramp(t, T(686), T(28)),
    wake: ramp(t, T(696), T(8)), climb: ramp(t, T(700), T(14)), punchIn: keys(f, [[711, 0], [715, 0.8], [716, 1.05], [717, 1]])[0], pump: f >= 717 ? ((f - 717) % 16) / 16 : 0, glow: ramp(t, T(705), T(20)),
  };
};

// ---------------- contract points (local to their place) ----------------
/** THE STREET (local to STREET; shots 1, 2, 6, 11): a storybook street at golden hour, the camera looking -z along it. The PAVEMENT at
 *  y 0 (NO raised slab under BEAN), a low kerb behind him at z KERB_Z, the cobbled road beyond, warm house fronts both sides receding, a big TREE screen-
 *  right shedding leaves, the low sun from screen-left (SUN_BEARING street). BEAN stands on BEAN_L facing the camera (head HEAD_L, his
 *  nose NOSE_L: the air streams + leaves aim there; cast's noseAt is the exact drawn point). */
export const STREET_HW = 6.0;
export const KERB_Z = -2.4;
export const BEAN_L: V3 = [0, 0, -1.2];
export const HEAD_L: V3 = [0, 1.3, -1.165];
export const NOSE_L: V3 = [0, 1.24, -1.1];
export const TREE_L: V3 = [2.6, 0, -3.6];
/** NOSE HQ (local to HQ; shots 3, 4, 5, 7, 8): a cosy pink engine room inside the nose (x +-HQ_HW, ceiling HQ_H, the FRONT wall at z
 *  HQ_FRONT; cameras look -z). The two arched TUNNEL GATES in the front wall: GATE_L (LEFT, screen-left) + GATE_R (RIGHT), GATE_W wide,
 *  GATE_H tall (arch top), each a tunnel running ~4 m out to its nostril opening (the low sun + the outside sky at the end); "LEFT" /
 *  "RIGHT" boards above the arches (GATESIGN_Y). In each tunnel mouth a giant BELLOWS (BELLOWS_L / BELLOWS_R: its pump handle on the
 *  INNER side, pumped DOWN by the worker standing at WORK_L / WORK_R, side-on to us) + a HAMMOCK slung across the arch above it
 *  (HAMMOCK_L / HAMMOCK_R = where the lounger lies). The FRONT WALL STACK (x 0): THE LAB LEVER low on the wall between the gates (a giant
 *  KNIFE SWITCH: LABLEVER_L = its pivot, LEVER_LEN arm, swinging in the picture plane: labLeverAng), the "ON SHIFT" arrow sign above it
 *  (SHIFTSIGN_L, SHIFTSIGN_W x SHIFTSIGN_H), the punch CLOCK "NOSE SHIFT" above the arches (CLOCK_L, radius CLOCK_R) with its brass SHIFT
 *  WHISTLE (WHISTLE_L, beside the clock's top: it blows BY ITSELF when the hour hand hits the shift mark), the "SMELL LAB" neon at the top
 *  (NEON_L, NEON_W x NEON_H: unlit dark tubes, unreadable until hqAt.lab). The FOREMAN (shots 7-8 only) at FOREMAN_L. THE SMELL LAB (shot 8): the two TASTERS at TASTE_L / TASTE_R, the FLOWER in a glass
 *  beaker on a lab stand at FLOWER_L (its bloom at FLOWER_L's height). */
export const HQ_HW = 4.0, HQ_H = 4.6, HQ_FRONT = -3.4;
export const GATE_L: V3 = [-1.15, 0, HQ_FRONT];
export const GATE_R: V3 = [1.15, 0, HQ_FRONT];
export const GATE_W = 1.3, GATE_H = 2.3, GATESIGN_Y = 2.72;
export const BELLOWS_L: V3 = [-1.15, 0, -2.8];
export const BELLOWS_R: V3 = [1.15, 0, -2.8];
export const WORK_L: V3 = [-0.55, 0, -2.45];
export const WORK_R: V3 = [0.55, 0, -2.45];
export const HAMMOCK_L: V3 = [-1.4, 1.18, -3.15];
export const HAMMOCK_R: V3 = [1.4, 1.18, -3.15];   // (QA fix A#3) x 1.4: the lounger's head clears the lever + ON SHIFT stack
export const CLOCK_L: V3 = [0, 2.85, HQ_FRONT + 0.04];
export const CLOCK_R = 0.42;
export const SHIFTSIGN_L: V3 = [0, 2.05, HQ_FRONT + 0.04];
export const SHIFTSIGN_W = 0.9, SHIFTSIGN_H = 0.52;   // (QA fix B#15) taller: a BIG "SHIFT" (cap ~0.19 m)
export const WHISTLE_L: V3 = [0.6, 3.3, HQ_FRONT + 0.15];
export const NEON_L: V3 = [0, 4.2, HQ_FRONT + 0.05];
export const NEON_W = 2.6, NEON_H = 0.65;   // (QA-B fix B1) bigger letters
export const LABLEVER_L: V3 = [0, 0.95, HQ_FRONT + 0.1];
export const LEVER_LEN = 0.5;
export const FOREMAN_L: V3 = [0.5, 0, -2.95];
export const TASTE_L: V3 = [-0.62, 0, -0.45];
export const TASTE_R: V3 = [0.62, 0, -0.45];
export const FLOWER_L: V3 = [0, 1.2, -0.5];
/** BEAN's BEDROOM (local to BED; shot 9, night): the BED side-on to the camera (BED_C = the mattress centre on the floor, BED_W along x,
 *  BED_D deep, the mattress top at BED_Y), the pillow at the screen-RIGHT end (PILLOW_L), a bedside lamp right, the WINDOW (moon) in the
 *  back wall above the bed (WINDOW_L). BEAN (pyjamas) SITS on the front edge (soles SIT_L on the floor), then lies on his LEFT side: his
 *  head on the pillow (HEADLIE_L), his NOSE at NOSELIE_L (THE NOSE IRIS centre: C9nose looks at it). */
export const BED_C: V3 = [0, 0, -1.6];
export const BED_W = 2.1, BED_D = 1.0, BED_Y = 0.52;
export const PILLOW_L: V3 = [0.75, 0.6, -1.6];
export const WINDOW_L: V3 = [-0.6, 1.75, -2.3];
export const SIT_L: V3 = [0.15, 0, -0.95];
export const HEADLIE_L: V3 = [0.72, 0.76, -1.45];
export const NOSELIE_L: V3 = [0.72, 0.72, -1.36];
/** THE TILTED NOSE HQ (local to TILT; shot 10): NOSE HQ rolled +90 deg about the z axis, so BEAN's LEFT tunnel is at the BOTTOM and the
 *  RIGHT one at the TOP (he lies on his left side). tiltPt maps an HQ-local point to TILT-local: (x, y, z) -> (1.1 - y, x + 4, z): the
 *  old LEFT wall (x = -HQ_HW) is the new FLOOR at y 0, the old floor is the new right wall (x 1.1), the old ceiling the left wall (x
 *  -3.5). Sets build the room as their HQ shell in a group (position TILT + (1.1, 4, 0), rotation.z = +PI/2). GRAVITY points down in
 *  TILT: hammocks hang, characters stand upright on the new floor / the catwalk, every sign's text stays UPRIGHT (re-hung signs + a
 *  floor PUNCH CLOCK "OUT" at PUNCH_T, a top PUNCH CLOCK "IN" at PUNCHTOP_T; a ladder LADDER_T from the floor to the TOP CATWALK under
 *  the top tunnel (catwalk deck at CATWALK_Y)). Workers: the bottom worker stands at BOTW_T (then walks off screen-left along the
 *  floor), the top worker dangles from his tipped hammock at HANG_T, then stands on the catwalk at TOPW_T. */
export const TILT_ROLL = Math.PI / 2;
export const tiltPt = (p: V3): V3 => [1.1 - p[1], p[0] + 4, p[2]];
export const LGATE_T: V3 = tiltPt([GATE_L[0], GATE_H / 2, GATE_L[2]]);   // (-0.05, 2.85, -3.4): the BOTTOM tunnel's mouth centre
export const RGATE_T: V3 = tiltPt([GATE_R[0], GATE_H / 2, GATE_R[2]]);   // (-0.05, 5.15, -3.4): the TOP tunnel's mouth centre
export const PUNCH_T: V3 = [-1.55, 0, -2.6];
export const BOTW_T: V3 = [-0.9, 0, -2.2];
export const CATWALK_Y = 3.95;
export const LADDER_T: V3 = [0.7, 0, -2.9];
export const HANG_T: V3 = [0.3, 2.25, -2.9];   // (QA-B fix A4) his SOLES: he dangles fully BELOW the deck (hands at the sack's hook), never through it
export const TOPW_T: V3 = [-0.35, CATWALK_Y, -2.75];
export const PUNCHTOP_T: V3 = [-1.45, CATWALK_Y, -3.1];   // (QA-B fix B1) left a little: the bigger IN plate clears the RIGHT board
/** the shared palettes: BEAN's eye (= butterfly / deja EYE_PAL), the butterfly wings (fx_port drawButterfly: BF_PAL), and the NOSE SHIFT
 *  things (NC_PAL: the nose-pink HQ, the workers' overalls (LEFT = teal, RIGHT = orange: the two sides read by COLOUR too), the punch
 *  clock, the lab blues, the follow badge (a GENERIC pill: no platform's colours or icons)) */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
export const BF_PAL = {
  wingA: "#ffb23a", wingB: "#ff6aa8", wingC: "#7ad0ff", wingD: "#b88aff", wingEdge: "#241726", body: "#3a2a3a",
  blood: "#e0303a", bloodDk: "#a8182a", car: "#ff5a4a", stomach: "#ff9ab0", stomachDk: "#e0607e", meme: "#b8e0a0", memeDk: "#7ab07a",
  nerve: "#3ae0ff", nerveHi: "#c8f8ff", nerveDeep: "#0a1a4a", synapse: "#fff2a8", chatGut: "#ffe27a", chatBrain: "#d8dce4", chatInk: "#241726",
  sign: "#2a7a4a", signText: "#ffffff", alarm: "#e0242a", lever: "#e0242a", hazard: "#ffcc1e", lamp: "#ffd27a", spot: "#fff0c8",
};
export const NC_PAL = {
  wall: "#f2a8b0", wallDk: "#c86a80", tunnel: "#e88a98", pillow: "#ffb8c8", leftCrew: "#2aa8a0", leftCrewDk: "#1a7a74", rightCrew: "#ff8a3a",
  rightCrewDk: "#c85a1a", brass: "#d8a83a", clock: "#fff4dc", card: "#f4ecd0", onShift: "#4ad86a", offShift: "#e0404a", lab: "#5ab8ff",
  labDeep: "#1a2a6a", neon: "#7af0ff", lemon: "#ffe23a", pine: "#2a8a4a", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726",
};

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const St = at(STREET), Hq = at(HQ), Bd = at(BED), Tl = at(TILT);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// right 0 now 9 | breathing 35 one 53 nostril 58 | try 85 it 95 (SEAMLESS 80) | cover 117 one 127 side 133 | then 153 other 163 | one 189
// (HARD CUT) slacking 207 | every 246 (SEAMLESS) hours 261 | switches 283 shifts 294 | one 325 (SEAMLESS) swells 342 up 354 | break 372 |
// the 402 (HARD CUT, THE PEAK) work 432 | now 477 (HARD CUT, THE TURN) weird 486 part 493 | each 521 (SEAMLESS) smells 543 differently
// 573 | and 604 (HARD CUT) lie 618 side 630 (NOSE IRIS 642-656) | bottom 659 clocks 674 out 684 | top 705 takes 717 over 725 | so 747
// (HARD CUT) running 802 | two 837 shifts 844 | follow 881 facts 923.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shots 1-2: THE STREET (ONE camera timeline, seamless at 80): the medium shot pushes onto his nose for "one nostril", then glides
// back to the MIRROR framing (chest-up, square to the lens: the viewer copies him), still from 84 to 189 ----
const C1wide = (f: number) => K(f, St(0.25, 1.35, 2.4), St(0.0, 1.05, BEAN_L[2]), 44);
const C1nose = (f: number, d = 0) => K(f, St(0.0, 1.27, NOSE_L[2] + 1.15 - 0.04 * d), St(0.0, 1.2, NOSE_L[2]), 42);
// (QA fix A#2) head + shoulders: the head ~46 % of the frame height, the nose + finger big; the chest under the captions
const C2mirror = (f: number) => K(f, St(0.0, 1.17, BEAN_L[2] + 1.45), St(0.0, 1.125, BEAN_L[2]), 44);
const STREETCAMS: CK[] = [C1wide(0), C1wide(22), C1nose(48), C1nose(66, 1), C2mirror(86), C2mirror(189)];
// ---- shots 3-5: NOSE HQ, ONE camera timeline (seamless at 246, 325): the wide (both gates, both workers); the push to the CLOCK for
// "every few hours"; back to the wide for the swap; the glide to the RIGHT tunnel for the swell + the break ----
const C3wide = (f: number, d = 0) => K(f, Hq(0.0, 1.8, 3.0 - 0.08 * d), Hq(0.0, 2.15, -2.8), 54);
const C4clock = (f: number) => K(f, Hq(0.0, 3.04, -0.12), Hq(0.0, 3.16, CLOCK_L[2]), 30.5);
// (QA fix B#5) the push + the pull are each ONE ride with a TILT leg (the boards stay fully inside) and a quick ZOOM leg (the boards
// cross the side edges in ~7-9 frames instead of ~17; in-frame speed <= 15 % of the frame per frame: no whip)
const C4tilt = (f: number) => K(f, Hq(0.0, 2.6, 2.6), Hq(0.0, 2.85, -2.8), 54);
// (QA fix B#9) a real close on the RIGHT tunnel: the RIGHT board, the BREAK board, the swelling gate + the napper in his hammock
const C5right = (f: number, d = 0) => K(f, Hq(1.15, 2.5, -0.9 - 0.05 * d), Hq(1.25, 2.0, -3.4), 62);
const SHIFTCAMS: CK[] = [C3wide(189), C3wide(224, 1), C4clock(246), C4clock(262), C3wide(282, 0.5), C3wide(318, 1), C5right(340), C5right(402, 1)];
// ---- shot 6: THE PEAK (the meme head >= 35 % of the frame height; the intake stream in frame) ----
const C6meme = (f: number, d = 0) => K(f, St(0.0, 1.3, 0.05 - 0.03 * d), St(0.0, 1.22, BEAN_L[2]), 46);
// ---- shots 7-8: THE TURN (a STILL wide: the foreman + the LAB LEVER + both gates (the blinds) + the SMELL LAB neon in ONE frame), then
// the glide in to the tasting bench (the two tasters + the flower + their cards) ----
const C7turn = (f: number) => K(f, Hq(0.0, 1.7, 2.95), Hq(0.0, 2.15, -2.8), 54);
const C8lab = (f: number, d = 0) => K(f, Hq(0.0, 1.0, 2.05 - 0.04 * d), Hq(0.0, 1.84, -3.4), 67);   // (QA-B fix C9) 0.15 m back: hands inside
const LABCAMS: CK[] = [C7turn(477), C7turn(503), C8lab(524), C8lab(604, 1)];
// ---- shot 9: THE BEDROOM (BEAN sits, lies on his side, the push onto his nose: NOSELIE_L on IRIS.c from 636) ----
const C9bed = (f: number) => K(f, Bd(0.3, 1.15, 2.3), Bd(0.4, 0.75, BED_C[2] + 0.2), 44);
const C9nose = (f: number) => K(f, Bd(NOSELIE_L[0], NOSELIE_L[1] + 0.02, NOSELIE_L[2] + 0.85), Bd(NOSELIE_L[0], NOSELIE_L[1], NOSELIE_L[2]), 42);
// ---- shot 10: THE TILT (a still, tall frame: the bottom tunnel + the floor punch clock low, the top tunnel + the catwalk high) ----
const C10tilt = (f: number, d = 0) => K(f, Tl(-0.8, 3.45, 4.6 - 0.1 * d), Tl(-0.8, 3.4, -3.0), 54);
// ---- shot 11: THE BUTTON (the street: BEAN medium, room above him for the FOLLOW badge) ----
const C11bean = (f: number, d = 0) => K(f, St(0.0, 1.3, 1.25 - 0.08 * d), St(0.0, 1.22, BEAN_L[2]), 46);
const C11close = (f: number) => K(f, St(0.0, 1.25, 0.55), St(0.0, 1.15, BEAN_L[2]), 46);
export const CAMS: Record<number, CK[]> = {
  1: STREETCAMS, 2: STREETCAMS,
  3: SHIFTCAMS, 4: SHIFTCAMS, 5: SHIFTCAMS,
  6: [C6meme(402), C6meme(477, 1)],
  7: LABCAMS, 8: LABCAMS,
  9: [C9bed(604), C9bed(628), C9nose(646), C9nose(656)],
  10: [C10tilt(656), C10tilt(747, 1)],
  11: [C11bean(747), C11bean(772, 0.3), C11close(796), C11close(846), C11bean(872, 0.4), C11bean(975, 1)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
const HQRIDE: Path[] = [{ k: [C3wide(224, 1), C4tilt(234), C4clock(246)], rest: [true, true] }, { k: [C4clock(262), C4tilt(271), C3wide(282, 0.5)], rest: [true, true] }];
export const RIDE: Record<number, Path[]> = { 3: HQRIDE, 4: HQRIDE, 5: HQRIDE };
/** camera shakes: [frame, amplitude] (the peak punch, the lever thrown, the punch clock ka-chunk) */
const KICKS: [number, number][] = [[BEAT.peak, 0.015], [483, 0.005], [682, 0.004]];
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
