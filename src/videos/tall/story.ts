// "Morning Giant" (why you're taller in the morning): Bean Stories short #28, timed to ~/tall-short/voice/words.json (89 words,
// last word "breakfast." ends 35.97 s = frame 1079; voice.wav 35.97 s). TOTAL 1110 frames (37.0 s) = voice + ~1 s (the button:
// BEAN measures himself before breakfast, toast in his mouth, a wink).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("You wake up taller than you went to bed."), climbs to ONE
// twist: in space there's no gravity to squash you, so astronauts grow up to 5 cm taller ... then come home and shrink right
// back. 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: continuous glides (>= 20 frames, never a whip) + 2
// PORTALS (the X-RAY disc on BEAN's torso -> the hero cushion of the SPINE TOWER (bounce) | the MOON in the bedroom window ->
// the space station's round PORTHOLE (bounce: THE TURN)) + ONE HARD CUT (445: the peak) + 2 overlay WIPES that hide a hard
// cut (LIGHTS-OUT 474-484, cut at 479 | the re-entry CLOUD WIPE 862-892, cut at 878). 3 LIGHT low sun, long shadows, blue shade,
// haze: the golden SUNRISE bedroom -> a sun-sweep timelapse to blue EVENING -> the warm amber SPINE cavern -> pop-art MEME ->
// the moonlit blue NIGHT bedroom -> THE TURN "Now the weird part" (651): cold SPACE, a hard white sun low on Earth's limb, blue
// earthshine, inky shade -> back to a golden DAWN (the garden + the bedroom). 4 FACES one feeling per line; BEAN's MEME face
// ONLY at the peak: the hard cut at 445 to BEAN squashed accordion-short at his height chart, GRAVITY sitting on his head
// ("You literally SHRINK.": fully on 445, held to the lights-out at ~476).
// Facts (SCRIPT.md): ~1 % of stature (~1-2 cm) lost over the day, regained lying down (Tyrrell, Reilly & Troup 1985); the 23
// intervertebral discs are water-rich cushions: upright loading squeezes fluid out, lying flat rehydrates them (Adams et al.
// 1987; Botsford et al. 1994); in microgravity astronauts grow up to ~3 % (~5 cm) taller, then shrink back on return (NASA HRP;
// Sayson et al. 2013). The astronaut + the station + the capsule are GENERIC: no agency logos, flags, insignia or likenesses.
// Watermark + captions on (Tall.tsx). World units metres. PLACES (each its own world offset):
//   ROOM  (0,0,0)    BEAN's BEDROOM (shots 1, 3, 4, 6) + the back GARDEN seen through its big open window. The back wall z
//                    -2.0 (inner face) holds the WINDOW (WIN_L, open casements: the sunrise pours in, at night the MOON hangs in
//                    it, in shot 6 the camera looks out through it at the garden), the BED under it (head toward -x), the DOOR
//                    at the right with the HEIGHT CHART on its left casing (CHART_L: pencil marks, MARK_LO_Y / MARK_HI_Y). The
//                    garden (z < -2.4, ground y 0): lawn, a paddling POOL (POOL_L: the capsule splashes down in it), a fence,
//                    a tree, a washing line, hedges, rooftops beyond. Cameras z -0.8..+3.8 looking -z (a cutaway set).
//   SPINE (1000,0,0) INSIDE BEAN'S BACK (shot 2): THE SPINE TOWER: 24 chunky ivory VERTEBRAE stacked up the y axis with 23 squishy
//                    aqua jelly CUSHIONS between them (cute faces), standing in a warm fleshy cavern (rib arches, back-muscle
//                    curtains, haze, a low warm glow from one side). GRAVITY (a grumpy cast-iron weight guy) plops on top.
//   SPACE (2000,0,0) a GENERIC SPACE STATION module (shot 5): padded white panels, handrails, cables, laptops, floating gear; the
//                    round PORTHOLE (PORT5_L) in the back wall with Earth's glowing limb + a low hard white sun outside; the
//                    ASTRONAUT bean floats + stretches; GRAVITY's "OUT OF OFFICE" sign drifts by.
import { W } from "./words";
export { W, WF, WE, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1110;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1776000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const ROOM: V3 = [0, 0, 0];
export const SPINE: V3 = [1000, 0, 0];
export const SPACE: V3 = [2000, 0, 0];

/** named beat FRAMES (audio cues + key gags). All derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the sunrise bedroom -> evening) ----
  wake: fr(W.wake),                  // 6: "You WAKE up": BEAN asleep in bed in the low gold sunrise: his eyes POP open
  up: fr(W.up),                      // 13: "UP": he SPRINGS out of bed (spring 12-30: a cartoon leap, the duvet flies) and lands with his back to
                                     // the HEIGHT CHART on the door casing (30); glide 12-36 follows him
  bed: fr(W.bed),                    // 42: "taller than you went to BED.": the pencil flat on his head: the new MARK lands ABOVE last night's (40-48)
  centimetre: fr(W.centimetre),      // 78: "About a CENTIMETRE taller.": a big ZOOM bubble on the two marks (72-122): a ruler, "1 cm"; BEAN smug (90-)
  tonight: fr(W.tonight),            // 131: "By TONIGHT, it's GONE (144).": a sun-sweep TIMELAPSE (126-150: the window light races across the
  gone: fr(W.gone),                  //   room, the clock hands whizz, dawn gold -> blue evening); BEAN DEFLATES to last night's mark (138-152); "1 cm" poofs
  xray: 152,                         // 152: an X-RAY disc blooms on his torso (150-160): PORTAL 1 (bounce) pushes into it 158-182 -> dissolve 176-188
  // ---- shot 2 THE SPINE (inside BEAN's back) ----
  spine: fr(W.spine),                // 208: the pull-back (182-206) out of the hero cushion lands on the whole SPINE TOWER: "Between the bones in your SPINE"
  twentythree: fr(W.twentythree),    // 225: "sit TWENTY-THREE SQUISHY (240) CUSHIONS (252)": the 23 cushions wave hello bottom-to-top (222-252), a "23"
  squishy: fr(W.squishy),            //   counter; on "squishy" they jiggle (238-256)
  gravity: fr(W.gravity),            // 317: glide 268-290 up to the tower top: "All day, GRAVITY": GRAVITY drops in and PLOPS on top (306-317)
  squeezes: fr(W.squeezes),          // 331: "SQUEEZES them...": the cushions squash + bulge, faces straining (328-352)
  leaks: fr(W.leaks),                // 388: "and WATER (380) LEAKS OUT (396)": droplets squirt out like sweat (378-420), puddles; the cushions thin
  literally: fr(W.literally),        // 431: "You LITERALLY": the whole tower top sinks (400-444) with GRAVITY riding it down
  // ---- shot 3 THE PEAK (the bedroom, pop-art) ----
  cut: 445,                          // 445: THE ONE HARD CUT -> "SHRINK." (445-460): the MEME: BEAN squashed accordion-short at his chart,
  peakFace: 445,                     //   GRAVITY sitting on his head; fully on 445, held to the LIGHTS-OUT (474-484: black 478-481, the cut at 479)
  // ---- shot 4 THE NIGHT (the moonlit bedroom) ----
  night: fr(W.night),                // 485: "At NIGHT you lie FLAT (513)": the moonlight fades up (480-492); a big yawn (488-504); he FLOPS flat
  flat: fr(W.flat),                  //   onto the bed (506-516: "flump"), under the duvet
  slurp: fr(W.slurp),                // 560: "and the cushions SLURP the water BACK UP (582-598)": the X-RAY INSET over the bed (536-628): cushions
                                     //   sip water through straws (558-580), plump up (580-600)
  boing: fr(W.boing),                // 617: "BOING.": the cushions spring fat; BEAN stretches: his FEET POP out of the end of the bed (617-622)
  // ---- shot 5 THE TURN: SPACE ----
  turn: fr(W.now),                   // 651: PORTAL 2 (bounce) pushes into the MOON in the window 626-646 -> dissolve 640-652 -> pulls back out
                                     //   of the station PORTHOLE (646-674): "NOW the weird part.": cold space light, Earth's limb
  space: fr(W.space),                // 708: "In SPACE,": the ASTRONAUT floats in, a slow somersault (696-730)
  nograv: fr(W.no),                  // 733: "there's NO GRAVITY to squash you.": GRAVITY's "OUT OF OFFICE" sign drifts through (728-780)
  grow: fr(W.grow),                  // 807: glide 772-792: "So astronauts GROW up to FIVE (823) CENTIMETRES taller (847).": he stretches like a
  five: fr(W.five),                  //   cat (800-822), a MEASURING TAPE unrolls beside him to "+5 cm" (818-850); smug on "taller"
  taller3: fr(W.taller3),
  // ---- shot 6 HOME + THE BUTTON (dawn: the garden through the window -> the height chart) ----
  cloud: 862,                        // 862-892: the re-entry CLOUD WIPE (covered 872-880, the cut at 878)
  home: fr(W.home),                  // 899: "Then they come HOME...": through the open window a CAPSULE sways down under a striped parachute
  splash: 906,                       //   (878-906) and SPLASHES into the garden paddling pool (906); the astronaut climbs out (912-934)
  shrink2: fr(W.shrink2),            // 940: "and SHRINK right BACK (956).": GRAVITY (back from holiday, sunhat) plops on his head: BOOP, he
  back2: fr(W.back2),                //   squashes back to normal (938-956)
  tall: fr(W.tall),                  // 999: glide 962-986 to the chart: "Want to be TALL?": BEAN on tiptoe, toast in hand (994-1014)
  measure: fr(W.measure),            // 1030: "MEASURE yourself (1040) before BREAKFAST (1061).": the pencil mark lands HIGH again (1040-1050),
  breakfast: fr(W.breakfast),        //   a big proud toast CRUNCH (1062-1068); a wink (1086-1096); hold to 1110
  end: 1110,
} as const;

export const FLASHES: number[] = [BEAT.peakFace]; // the MEME punch (one decaying flash, no strobe)

export type Look = "dawn" | "eve" | "spine" | "peak" | "night" | "space" | "morning";
export type Place = "room" | "spine" | "space";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 182, look: "dawn", place: "room", light: "golden" },     // THE HOOK: "You wake up taller than you went to bed. About a centimetre taller. By tonight, it's gone." (0-156): wake, spring, the mark, the zoom, the timelapse; PORTAL 1 into the X-RAY disc
  { id: 2, a: 182, b: 445, look: "spine", place: "spine", light: "golden" }, // THE SPINE: "Between the bones in your spine sit twenty-three squishy cushions. All day, gravity squeezes them... and water leaks out. You literally" (176-444)
  { id: 3, a: 445, b: 479, look: "peak", place: "room", light: "golden" },   // THE PEAK (HARD CUT): "shrink." (445-460): the squashed meme; LIGHTS-OUT 474-484
  { id: 4, a: 479, b: 646, look: "night", place: "room", light: "day" },     // THE NIGHT: "At night you lie flat, and the cushions slurp the water back up. Boing." (479-632); PORTAL 2 into the moon
  { id: 5, a: 646, b: 878, look: "space", place: "space", light: "day" },    // THE TURN: "Now the weird part. In space, there's no gravity to squash you. So astronauts grow up to five centimetres taller." (651-861)
  { id: 6, a: 878, b: 1110, look: "morning", place: "room", light: "golden" }, // HOME + BUTTON: "Then they come home... and shrink right back. Want to be tall? Measure yourself before breakfast." (880-1079); hold to 1110
];
/** dissolve lengths (frames) INTO shot id: 2 + 5 = the portals. 3 = THE HARD CUT, 4 = under the LIGHTS-OUT, 6 = under the CLOUD WIPE. */
export const XFADE: Record<number, number> = { 2: 12, 5: 12 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["dawn", "eve", 126, 150, "room"],           // "By tonight, it's gone.": the sun-sweep timelapse: sunrise gold -> blue evening
];
/** shots that share another shot's (frozen) sun so the bedroom's light direction never jumps: 3, 4, 6 use shot 1's */
export const SUN_FROM: Record<number, number> = { 3: 1, 4: 1, 6: 1 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;

// ---------------- story state (pure functions of id, t) ----------------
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

/** BEAN's HEIGHT (shots 1, 3, 6 at the chart; cast stretches his standing drawing so his HEAD TOP sits EXACTLY at
 *  beanTopY(id, t) while he stands at the chart): tall (0..1: 1 = this morning's height, head top at MARK_HI_Y; 0 = last
 *  night's, MARK_LO_Y), squash (0..1 the PEAK accordion squash: his head top drops to ~PEAK_TOP_Y, body folded like a
 *  concertina, wide), smug (0..1 he puffs up proud). */
export const tallAt = (id: number, t: number) => {
  if (id === 1) return { tall: 1 - ramp(t, T(138), T(14)), squash: 0, smug: pulse(t, T(88), T(6), T(28), T(8)) };
  if (id === 3) return { tall: 0, squash: 1, smug: 0 };
  if (id === 6) return { tall: 1, squash: 0, smug: ramp(t, T(1062), T(8)) };
  return { tall: 0, squash: 0, smug: 0 };
};
/** the y of BEAN's head top at the chart (local to ROOM) */
export const beanTopY = (id: number, t: number) => {
  const H = tallAt(id, t);
  return (MARK_LO_Y + (MARK_HI_Y - MARK_LO_Y) * H.tall) * (1 - H.squash) + PEAK_TOP_Y * H.squash;
};
/** shot 1 THE HOOK: sleep (0..1 asleep in bed 0-6), wake (0..1 his eyes POP open on "wake" 5-9), spring (0..1 the leap out of
 *  bed 12-30: beanAt follows it), pencil (0..1 the pencil flat on his head: up 34-40, marks 40-48, away 50-58), look (0..1 he
 *  steps aside + double-takes at the marks 50-64), deflate (0..1 he sinks to last night's mark, shoulders slump, 138-152),
 *  xray (0..1 the X-RAY disc blooms on his torso 150-160: portal 1's out face) */
export const wakeAt = (id: number, t: number) => {
  if (id !== 1) return { sleep: 0, wake: 0, spring: 0, pencil: 0, look: 0, deflate: 0, xray: 0 };
  return {
    sleep: 1 - ramp(t, T(BEAT.wake - 1), T(3)), wake: ramp(t, T(BEAT.wake - 1), T(4)), spring: glide((t * FPS - 12) / 18),
    pencil: ramp(t, T(34), T(6)) * (1 - ramp(t, T(50), T(8))), look: pulse(t, T(52), T(5), T(8), T(6)), deflate: ramp(t, T(138), T(14)), xray: ramp(t, T(150), T(10)),
  };
};
/** the HEIGHT-CHART marks (shots 1, 3, 6): hi (0..1 the NEW (morning) mark drawn by the pencil: shot 1 40-48, shot 6 1040-1050;
 *  shot 3/4 it stays), zoom (0..1 the "1 cm" ZOOM bubble on the marks 72-122: scale in, hold, out), poof (0..1 the "1 cm" label
 *  poofs as he deflates 138-148), clock (0..1 the timelapse: the window light sweeps + the wall clock hands whizz 126-150) */
export const markAt = (id: number, t: number) => {
  if (id === 1) return { hi: ramp(t, T(40), T(8)), zoom: pulse(t, T(72), T(6), T(38), T(8)), poof: pulse(t, T(138), T(3), T(4), T(5)), clock: ramp(t, T(126), T(24)) };
  if (id === 3 || id === 4) return { hi: 1, zoom: 0, poof: 0, clock: 1 };
  if (id === 6) return { hi: ramp(t, T(1040), T(10)), zoom: 0, poof: 0, clock: 0 };
  return { hi: 0, zoom: 0, poof: 0, clock: 0 };
};
/** BEAN's soles (WORLD) per shot: shot 1 in bed (lying: cast) until the spring, then the leap arc to the chart; shots 3 + 6 at
 *  the chart; shot 4 beside the bed until the flop (then lying: cast) */
export const beanAt = (id: number, t: number): V3 => {
  const C: V3 = [ROOM[0] + BEAN_CHART_L[0], ROOM[1] + BEAN_CHART_L[1], ROOM[2] + BEAN_CHART_L[2]];
  if (id === 1) {
    const u = wakeAt(id, t).spring, B: V3 = [ROOM[0] + BED_SIT_L[0], ROOM[1] + BED_SIT_L[1], ROOM[2] + BED_SIT_L[2]];
    return [B[0] + (C[0] - B[0]) * u, B[1] + (C[1] - B[1]) * u + 0.7 * Math.sin(Math.PI * u), B[2] + (C[2] - B[2]) * u];
  }
  if (id === 4) return [ROOM[0] + BED_STAND_L[0], ROOM[1] + BED_STAND_L[1], ROOM[2] + BED_STAND_L[2]];
  return C;
};
/** shot 2 THE CUSHIONS (all 23, i = 0 bottom .. 22 top): fill (0..1 water: 1 = plump, it drains to ~0.25 as the water leaks,
 *  378-444), squash (0..1 GRAVITY's pressure: squashed flat + bulging sideways 328-352, stays), wave(i) (0..1 cushion i waves
 *  hello, a ripple bottom -> top 222-252), jiggle (signed -1..1 the "squishy" wobble 238-256), leak (0..1 droplets squirting
 *  378-420), strain (0..1 straining faces). Shot 4 (the X-RAY INSET, fx): fill rises 0.25 -> 1 on the slurp (558-600), boing
 *  617 (a spring overshoot). */
export const cushAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 2) {
    return {
      fill: 1 - 0.75 * ramp(t, T(378), T(66)), squash: ramp(t, T(328), T(20)), wave: (i: number) => pulse(t, T(222 + i * 1.1), T(4), T(4), T(5)),
      jiggle: f >= 238 && f < 262 ? Math.sin((f - 238) * 0.9) * (1 - (f - 238) / 24) : 0, leak: pulse(t, T(378), T(6), T(30), T(8)), strain: ramp(t, T(318), T(10)),
    };
  }
  if (id === 4) {
    const boing = f >= BEAT.boing ? Math.exp(-(f - BEAT.boing) / 6) * Math.sin((f - BEAT.boing) * 0.8) : 0;
    return { fill: 0.25 + 0.75 * ramp(t, T(558), T(40)) + 0.25 * boing, squash: 0, wave: () => 0, jiggle: boing, leak: 0, strain: 0 };
  }
  return { fill: 1, squash: 0, wave: () => 0, jiggle: 0, leak: 0, strain: 0 };
};
/** the SPINE TOWER's stack (shot 2; local to SPINE): bottom y of vertebra k (0..VERT_N-1), centre y + height of cushion i
 *  (0..CUSH_N-1, between vertebrae i and i+1), and the tower top (top face of the last vertebra). Body + cast + fx place
 *  everything on the tower from THIS. */
export const spineStack = (id: number, t: number) => {
  const C = cushAt(id, t), ch = CUSH_H_MIN + (CUSH_H_MAX - CUSH_H_MIN) * C.fill * (1 - 0.6 * C.squash);
  const vy = (k: number) => TOWER_Y0 + k * (VERT_H + ch);
  return { vy, cy: (i: number) => vy(i) + VERT_H + ch / 2, ch, top: vy(VERT_N - 1) + VERT_H, bulge: 1 + 0.3 * C.squash + 0.06 * C.jiggle };
};
/** GRAVITY (a grumpy cast-iron weight guy): p (WORLD: the centre of his BOTTOM, where he sits), k (0..1 visible), sc (card
 *  scale: huge on the spine, hat-sized on a head), plop (0..1 the landing squash 317-323), smug (0..1 arms folded, smug), shot:
 *  2 = drops on the tower top (306-317) and rides it down; 3 = sits on BEAN's squashed head; 6 = plops on the ASTRONAUT's
 *  head (936-944, back from holiday: a sunhat) */
export const gravAt = (id: number, t: number): { p: V3; k: number; sc: number; plop: number; smug: number } => {
  const f = t * FPS;
  if (id === 2) {
    const top = spineStack(id, t).top, u = smooth((f - 304) / 13), y = top + 5.0 * (1 - u) * (1 - u);
    return { p: [SPINE[0], SPINE[1] + y, SPINE[2]], k: f >= 300 ? 1 : 0, sc: 0.75, plop: pulse(t, T(BEAT.gravity), T(2), T(2), T(6)), smug: ramp(t, T(336), T(10)) };
  }
  if (id === 3) return { p: [ROOM[0] + BEAN_CHART_L[0], ROOM[1] + PEAK_TOP_Y + 0.08, ROOM[2] + BEAN_CHART_L[2] + 0.03], k: 1, sc: 0.22, plop: 0, smug: 1 };
  if (id === 6) {
    const A = astroAt(id, t), u = smooth((f - 930) / 8), top = A.top;
    return { p: [A.p[0], top + 1.6 * (1 - u) * (1 - u), A.p[2] + 0.03], k: f >= 926 ? 1 : 0, sc: 0.22, plop: pulse(t, T(BEAT.shrink2 - 2), T(2), T(3), T(6)), smug: ramp(t, T(950), T(8)) };
  }
  return { p: SPINE, k: 0, sc: 0, plop: 0, smug: 0 };
};
/** shot 3 THE PEAK: meme (0 | 1: a STEP: the first frame of the shot is the full meme; it is never faded: the LIGHTS-OUT covers
 *  its exit), buzz (0/1 frame-pair jitter), squeak (0..1 an extra squish pulse on "shrink" 445-458) */
export const peakAt = (id: number, t: number) => {
  if (id !== 3) return { meme: 0, buzz: 0, squeak: 0 };
  const f = t * FPS;
  return { meme: f >= BEAT.peakFace ? 1 : 0, buzz: Math.floor(f / 2) % 2, squeak: pulse(t, T(BEAT.peakFace), T(2), T(6), T(6)) };
};
/** the LIGHTS-OUT (global frame f; Tall.tsx draws fx_vision LightsOut): dark (0..1: the lamp clicks off over the meme 474-478
 *  (fast ease-in), FULLY dark 478-481 (the hard cut to the night at 479 hides there), the moonlight fades up 481-492) */
export const lightsAt = (f: number) => {
  if (f < 474 || f >= 492) return { dark: 0 };
  if (f < 478) return { dark: smooth((f - 474) / 4) };
  if (f < 481) return { dark: 1 };
  return { dark: 1 - smooth((f - 481) / 11) };
};
/** shot 4 THE NIGHT: yawn (0..1 a big yawn beside the bed 488-504), flop (0..1 he falls back flat onto the bed 506-516: from
 *  standing to LYING, "flump"), inset (0..1 the X-RAY INSET over the bed (fx): scales in 534-542, out 622-630), slurp (0..1
 *  the cushions sip through straws 558-580), plump (0..1 swelling back 580-600), boing (0..1 the spring 617-625), feet (0..1
 *  his feet pop out of the end of the bed 617-622 and stay, toes wiggling), stretch (0..1 he lies longer under the duvet) */
export const nightAt = (id: number, t: number) => {
  if (id !== 4) return { yawn: 0, flop: 0, inset: 0, slurp: 0, plump: 0, boing: 0, feet: 0, stretch: 0 };
  return {
    yawn: pulse(t, T(488), T(5), T(8), T(5)), flop: ramp(t, T(506), T(10)), inset: ramp(t, T(534), T(8)) * (1 - ramp(t, T(622), T(8))),
    slurp: pulse(t, T(558), T(4), T(16), T(4)), plump: ramp(t, T(580), T(20)), boing: pulse(t, T(BEAT.boing), T(2), T(4), T(4)), feet: ramp(t, T(BEAT.boing), T(5)), stretch: ramp(t, T(BEAT.boing), T(5)),
  };
};
/** the ASTRONAUT (a GENERIC astronaut bean: plain white suit/coveralls, no flags, no logos, no agency patches): p (WORLD body
 *  centre), roll (radians: the somersault 696-730), stretch (0..1 he GROWS: 800-822), smug (0..1 on "taller" 847-), k (0..1
 *  visible), top (WORLD y of his head top: GRAVITY's seat in shot 6), climb (0..1 shot 6: out of the capsule hatch onto the
 *  lawn 912-934), shrink (0..1 shot 6: squashed back to normal by GRAVITY 938-956) */
/** (qa) the cartoon growth: his torso stretches by ASTRO_GROW_M at stretch 1 (~15 % of his height: it READS) */
export const ASTRO_GROW_M = 0.25;
/** (qa) the boop squash: at squash 1 his whole height compresses by ASTRO_SQ (soles planted) */
export const ASTRO_SQ = 0.25;
export const astroAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 5) {
    // (qa) he rolls IN from off-screen left, low + near (fully hidden until he enters; his curled body leads, not a hand)
    const u = smooth((f - 664) / 50), p: V3 = [SPACE[0] + ASTRO_L[0] - 1.3 * (1 - u), SPACE[1] + ASTRO_L[1] + 0.1 * (1 - u) + 0.05 * Math.sin(t * 1.3), SPACE[2] + ASTRO_L[2] + 1.4 * (1 - u)];
    // (qa) a big cartoon stretch with a "boing" overshoot as it lands
    const b = f >= 818 ? 0.14 * Math.exp(-(f - 818) / 6) * Math.sin((f - 818) * 0.6) : 0, stretch = ramp(t, T(800), T(20)) + b;
    return { p, roll: -2 * Math.PI * smooth((f - 672) / 58), stretch, smug: ramp(t, T(BEAT.taller3), T(6)), k: f >= 664 ? 1 : 0, top: p[1] + 0.95 + ASTRO_GROW_M * stretch, climb: 0, shrink: 0, squash: 0 };
  }
  if (id === 6) {
    const c = smooth((f - 912) / 22), S: V3 = [ROOM[0] + POOL_L[0], ROOM[1] + 0.55, ROOM[2] + POOL_L[2] - 0.35], E: V3 = [ROOM[0] + ASTRO6_L[0], ROOM[1], ROOM[2] + ASTRO6_L[2]];
    const p: V3 = [S[0] + (E[0] - S[0]) * c, S[1] + (E[1] - S[1]) * c + 0.35 * Math.sin(Math.PI * c), S[2] + (E[2] - S[2]) * c];
    const shrink = ramp(t, T(938), T(18));
    // (qa) the BOOP: squashed 25 % on 940, a springy bounce back to his (shorter) normal height by ~956
    const squash = f < 938 ? 0 : f < 941 ? smooth((f - 938) / 3) : Math.max(-0.3, Math.exp(-(f - 941) / 4.5) * Math.cos((f - 941) * 0.42));
    return { p, roll: 0, stretch: 1 - shrink, smug: 0, k: f >= 912 ? 1 : 0, top: p[1] + (1.62 + ASTRO_GROW_M * (1 - shrink)) * (1 - ASTRO_SQ * squash), climb: c, shrink, squash };
  }
  return { p: SPACE, roll: 0, stretch: 0, smug: 0, k: 0, top: 0, climb: 0, shrink: 0, squash: 0 };
};
/** shot 5 GRAVITY's "OUT OF OFFICE" sign (fx: a big wooden door-hanger sign with his grumpy face doodle): p (WORLD centre), rot
 *  (radians, a slow tumble), k (0..1 visible: it drifts in from screen-left 728-748, across, out to the right 770-790) */
export const signAt = (id: number, t: number) => {
  if (id !== 5) return { p: SPACE, rot: 0, k: 0 };
  const f = t * FPS, u = (f - 728) / 62;
  return { p: [SPACE[0] + SIGN_L[0] - 1.3 + 2.6 * clamp01(u), SPACE[1] + SIGN_L[1] + 0.08 * Math.sin(u * 3), SPACE[2] + SIGN_L[2]] as V3, rot: 0.5 * Math.sin(u * 2.4) - 0.2, k: ramp(t, T(728), T(10)) * (1 - ramp(t, T(780), T(10))) };
};
/** shot 5 the MEASURING TAPE beside the astronaut (fx): k (0..1 visible 816-866), cm (0..5: the reading climbs to 5 on "five
 *  centimetres" 818-848) */
export const tapeAt = (id: number, t: number) => {
  if (id !== 5) return { k: 0, cm: 0 };
  return { k: ramp(t, T(816), T(6)) * (1 - ramp(t, T(858), T(6))), cm: 5 * ramp(t, T(818), T(30)) };
};
/** the re-entry CLOUD WIPE (global frame f; Tall.tsx draws fx_vision CloudWipe): k (0..1: pink-gold dawn clouds billow UP across
 *  the frame 862-872 (we fall through them), FULLY covered 872-880 (the hard cut to the dawn bedroom at 878 hides there), they
 *  part + clear 880-892) */
export const cloudAt = (f: number) => {
  if (f < BEAT.cloud || f >= 892) return { k: 0 };
  if (f < 872) return { k: smooth((f - BEAT.cloud) / 10) };
  if (f < 880) return { k: 1 };
  return { k: 1 - smooth((f - 880) / 12) };
};
/** shot 6 THE CAPSULE (a generic cone capsule, scorched, no logos) under its big striped PARACHUTE (props): p (WORLD: the
 *  capsule's base centre), sway (radians), chute (0..1 the canopy: full until the splash, then it collapses over the lawn
 *  906-930), splash (0..1 the big splash 906-920: fx), hatch (0..1 its hatch pops open 910-916) */
export const capsuleAt = (id: number, t: number) => {
  const f = t * FPS;
  const P0: V3 = [ROOM[0] + POOL_L[0], ROOM[1] + 0.15, ROOM[2] + POOL_L[2]];
  if (id !== 6) return { p: P0, sway: 0, chute: 0, splash: 0, hatch: 0 };
  const u = clamp01((f - 878) / (BEAT.splash - 878)), drop = 4.4 * (1 - u) * (1 - 0.35 * u);
  return { p: [P0[0] + 0.25 * Math.sin(t * 2.1) * (1 - u), P0[1] + drop, P0[2]] as V3, sway: 0.12 * Math.sin(t * 2.1 + 0.6) * (1 - u), chute: 1 - ramp(t, T(906), T(24)), splash: pulse(t, T(BEAT.splash), T(2), T(6), T(8)), hatch: ramp(t, T(910), T(6)) };
};
/** shot 6 THE BUTTON: tiptoe (0..1 "Want to be TALL?": BEAN on his tiptoes, chin up 994-1014), pencil (0..1 the pencil on his
 *  head 1034-1052: the morning mark lands HIGH 1040-1050 = markAt.hi), toast (0..1 the TOAST in his other hand the whole button;
 *  crunch = the big bite 1062-1068), wink (0..1 to camera 1086-1096), proud (0..1 chest out from 1052) */
export const endAt = (id: number, t: number) => {
  if (id !== 6) return { tiptoe: 0, pencil: 0, toast: 0, crunch: 0, wink: 0, proud: 0, aside: 0 };
  // (qa) aside (0..1): after the mark he steps aside to screen-left (1051-1060) so the new HIGH mark shows beside his head
  return { tiptoe: pulse(t, T(994), T(5), T(12), T(6)), pencil: ramp(t, T(1034), T(6)) * (1 - ramp(t, T(1052), T(8))), toast: 1, crunch: pulse(t, T(1062), T(2), T(3), T(4)), wink: pulse(t, T(1086), T(3), T(6), T(3)), proud: ramp(t, T(1052), T(6)), aside: ramp(t, T(1051), T(9)) };
};

// ---------------- contract points (local to their place) ----------------
/** THE BEDROOM (local to ROOM): the back wall's inner face (z ROOM_BACK) holds the big open WINDOW (centre WIN_L, WIN_W x WIN_H,
 *  casements swung OUT: no glass in the opening: the camera looks + the portal-2 push flies through it) and the DOOR (the
 *  height CHART is its LEFT casing: front face CHART_L (bottom centre, facing +z), CHART_W wide; the pencil marks: last night's
 *  at MARK_LO_Y, this morning's at MARK_HI_Y (the "1 cm" gap is drawn as 5 cm: the ZOOM bubble labels it)); the BED along the
 *  back wall under the window (footprint centre BED_L, BED_LEN along x (head at -x), BED_WID along z, mattress top
 *  MATTRESS_Y); BEAN lying in bed: his head centre BEAN_BED_HEAD_L, feet FEET_L (-> FEET_POP_L after the boing); where he sits up
 *  in bed before the leap (BED_SIT_L: soles of the sitting card), where he stands beside the bed at night (BED_STAND_L); his
 *  soles at the chart (BEAN_CHART_L); the X-RAY disc on his torso at the chart (XRAY_L, XRAY_D: portal 1 out face); the wall
 *  CLOCK (the timelapse); the X-RAY INSET over the bed at night (INSET_L, INSET_W); the MOON outside the window (MOON_L, MOON_D:
 *  portal 2 out face: a painted disc ~5 m outside, the push line from C4bed through the window stays CLEAR); the garden: the
 *  paddling POOL (POOL_L centre on the lawn, POOL_D across), where the astronaut stands after climbing out (ASTRO6_L). */
export const ROOM_BACK = -2.0, ROOM_CEIL = 2.7;
export const WIN_L: V3 = [-0.55, 1.6, ROOM_BACK];
export const WIN_W = 1.6, WIN_H = 1.4;
export const CHART_L: V3 = [1.3, 0, ROOM_BACK + 0.04];
export const CHART_W = 0.16;
export const MARK_LO_Y = 1.58, MARK_HI_Y = 1.63, PEAK_TOP_Y = 1.0;
export const BED_L: V3 = [-0.6, 0, -1.4];
export const BED_LEN = 2.0, BED_WID = 0.95, MATTRESS_Y = 0.5;
export const BEAN_BED_HEAD_L: V3 = [-1.3, 0.72, -1.3];
export const FEET_L: V3 = [0.25, 0.62, -1.3];
export const FEET_POP_L: V3 = [0.55, 0.62, -1.3];
export const BED_SIT_L: V3 = [-1.0, MATTRESS_Y, -1.15];
export const BED_STAND_L: V3 = [0.42, 0, -0.75];   // (qa) in from the frame edge on "night"
export const BEAN_CHART_L: V3 = [1.3, 0, -1.78];
export const XRAY_L: V3 = [1.3, 0.95, -1.7];   // (qa) lower: the disc's rim clears his chin
export const XRAY_D = 0.34;
export const CLOCK_L: V3 = [1.86, 1.88, ROOM_BACK - 0.07];   // (qa) hung on the DOOR above the marks' end: in frame for the timelapse (C1marks) + the peak, off the curtain + the watermark corner
export const INSET_L: V3 = [0.15, 2.05, -1.0];
export const INSET_W = 1.3;
export const MOON_L: V3 = [-0.4, 3.05, -12.5];   // (qa) a little higher: the zoom portal's last frames frame sky, not the fence   // (cam) beyond the fence: the portal-2 push ends over the far garden, not over the pool
export const MOON_D = 0.85;
export const POOL_L: V3 = [-0.45, 0, -6.4];
export const POOL_D = 1.9;
export const ASTRO6_L: V3 = [0.62, 0, -6.9];   // (qa) on the lawn clear of the pool rim (boots >= 0.2 m outside it)
/** THE SPINE (local to SPINE): the tower stands on the pelvis block (top TOWER_Y0) at x 0, z 0: VERT_N vertebrae (VERT_H tall,
 *  VERT_R radius, with cartoon processes: wings left/right, a spinous fin at the back) and CUSH_N jelly cushions between them
 *  (CUSH_R radius, height CUSH_H_MIN..CUSH_H_MAX with cushAt.fill: use spineStack for every y). Their faces look +z (the
 *  camera side). The HERO cushion CUSH_HERO (portal 1 inn face: the section vertebra-cushion-vertebra, SECT_D across, centred
 *  on its front at z CUSH_R). The cavern: floor y 0, walls >= 6 m from the axis, rib arches overhead; camera space z +1..+16
 *  |x| < 4 stays EMPTY. */
export const TOWER_Y0 = 0.6, VERT_N = 24, CUSH_N = 23, VERT_H = 0.32, VERT_R = 0.5, CUSH_R = 0.46, CUSH_H_MIN = 0.09, CUSH_H_MAX = 0.18;
export const CUSH_HERO = 11;
export const SECT_D = 1.1;
/** the hero section's centre (local to SPINE) at full fill (portal 1) */
export const SECT_L: V3 = [0, TOWER_Y0 + CUSH_HERO * (VERT_H + CUSH_H_MAX) + VERT_H + CUSH_H_MAX / 2, CUSH_R];
/** THE SPACE STATION (local to SPACE): a module "room": deck y 0, ceiling 2.5, back wall z SPACE_BACK with the round PORTHOLE
 *  (PORT5_L, PORT5_D: portal 2 inn face: a thick padded rim, the glass CLEAR: Earth's glowing limb across its lower third, the low
 *  hard white sun just above the limb at its right), side walls x +-1.8; the ASTRONAUT's rest centre (ASTRO_L: he floats there,
 *  astroAt), the sign's drift line (SIGN_L). Camera space z +0.4..+3.2 |x| < 1.2 stays EMPTY. */
export const SPACE_BACK = -1.6;
export const PORT5_L: V3 = [0.2, 1.45, SPACE_BACK];
export const PORT5_D = 1.0;
export const ASTRO_L: V3 = [-0.45, 1.05, -0.55];
export const SIGN_L: V3 = [0.1, 1.95, -0.3];
/** the palette shared by the portal faces + the cushions (cast faces, body jelly, fx x-ray drawings: one look) */
export const TALL_PAL = { jelly: "#7fe0e8", jellyDk: "#2fa8c0", jellyHi: "#e8ffff", bone: "#f4e8cc", boneDk: "#c8b48a", water: "#5ab8ff", xray: "#9ff4ff", xrayBg: "#0e3448", moon: "#f2f0e0" };

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Ro = at(ROOM), Sp = at(SPINE), Sx = at(SPACE);
const XRAY_W = Ro(...XRAY_L), SECT_W = Sp(...SECT_L), MOON_W = Ro(...MOON_L), PORT5_W = Sx(...PORT5_L);
// RULE 2: every move is a glide (CAMS, >= 20 frames) or a PORTAL that LANDS before its key word. Key-word frames:
// wake 6 up 13 | bed 42 | centimetre 78 taller 92 | tonight 131 gone 144 | spine 208 | twentythree 225 squishy 240 cushions 252 |
// gravity 317 squeezes 331 | water 380 leaks 388 out 396 | literally 431 | SHRINK 445 (THE PEAK) | night 485 flat 513 | slurp
// 560 back up 582 | boing 617 | NOW 651 (THE TURN) | space 708 | gravity 738 squash 752 | grow 807 five 823 taller 847 | home
// 899 | shrink 940 back 956 | tall 999 | measure 1030 breakfast 1061.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- PORTALS: a push INTO a round face that continues, across the dissolve, at a matching round face in the next place (same
// normalised dolly line in each face's own basis: the two faces sit at the SAME screen position + size on every frame of the
// dissolve). "bounce": push in to kMid at the shot boundary, then PULL BACK from the inn face to kIn (bounceTo lands EXACTLY
// on a given camera position).
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };            // a face looking +z (the camera in front)
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; fm: number; f1: number; kMid: number; kIn: number; bounce: boolean; fov: number; u0: V3; dir: V3; out: Face; inn: Face;
  /** (qa) ZOOM portal: the OUT side only dollies to k = zoom (staying inside the room) and narrows its fov so the face's screen
   *  size still equals the inn side's (k tan(fov/2) matched); the view re-aims to CENTRE the face over `ctr` = [up0, up1, down0,
   *  down1] (both sides alike, so the centred face matches on every dissolve frame whatever the two fovs) */
  zoom?: number; ctr?: [number, number, number, number] };
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const nrm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** a face basis whose normal points from the face centre c toward the point `from` (the camera rest position) */
const facing = (c: V3, from: V3): Basis => { const n = nrm(sub(from, c)), r = nrm(cross([0, 1, 0], n)); return { r, u: cross(n, r), n }; };
const inB = (v: V3, b: Basis): V3 => [dot(v, b.r), dot(v, b.u), dot(v, b.n)];
const ofB = (v: V3, b: Basis): V3 => [v[0] * b.r[0] + v[1] * b.u[0] + v[2] * b.n[0], v[0] * b.r[1] + v[1] * b.u[1] + v[2] * b.n[1], v[0] * b.r[2] + v[1] * b.u[2] + v[2] * b.n[2]];
const mkPortal = (f0: number, fm: number, f1: number, kMid: number, kIn: number, bounce: boolean, rest: CK, out: Face, inn: Face): Portal => ({
  f0, fm, f1, kMid, kIn, bounce, fov: rest.fov, out, inn,
  u0: inB([(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w], out.b),
  dir: inB(sub(rest.look, rest.pos), out.b),
});
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side], d = ofB(Q.u0, o.b);
  // (qa) the centring (zoom portals): the view direction swings from the rest direction onto the face centre and back
  let dir = Q.dir;
  if (Q.ctr) {
    const [a0, a1, b0, b1] = Q.ctr, c = glide((f - a0) / (a1 - a0)) * (1 - glide((f - b0) / (b1 - b0)));
    const dl = len(Q.dir), dn: V3 = [Q.dir[0] / dl, Q.dir[1] / dl, Q.dir[2] / dl], ul = len(Q.u0);
    dir = nrm([dn[0] + (-Q.u0[0] / ul - dn[0]) * c, dn[1] + (-Q.u0[1] / ul - dn[1]) * c, dn[2] + (-Q.u0[2] / ul - dn[2]) * c]);
  }
  const v = ofB(dir, o.b);
  let kp = k, fov = Q.fov;
  if (Q.zoom !== undefined && side === "out") {
    kp = 1 + (Q.zoom - 1) * glide((f - Q.f0) / (Q.fm - Q.f0));
    fov = (2 * Math.atan((Math.tan((Q.fov * Math.PI) / 360) * k) / kp) * 180) / Math.PI;
  }
  const pos: V3 = [o.c[0] + o.w * kp * d[0], o.c[1] + o.w * kp * d[1], o.c[2] + o.w * kp * d[2]];
  return K(f, pos, [pos[0] + v[0], pos[1] + v[1], pos[2] + v[2]], fov);
};
/** an EXPONENTIAL dolly (constant zoom rate, eased in/out) */
const portalK = (Q: Portal, f: number) => {
  if (!Q.bounce) return Math.pow(Q.kMid, Math.pow(clamp01((f - Q.f0) / (Q.f1 - Q.f0)), 3.2));
  if (f <= Q.fm) return Math.pow(Q.kMid, glide((f - Q.f0) / (Q.fm - Q.f0)));
  return Q.kMid * Math.pow(Q.kIn / Q.kMid, glide((f - Q.fm) / (Q.f1 - Q.fm)));
};
/** a bounce portal whose pull-back lands EXACTLY on the camera `land` (it must look at the inn face's centre) */
const bounceTo = (f0: number, fm: number, f1: number, kMid: number, rest: CK, out: Face, innId: number, innC: V3, innW: number, land: V3): Portal => {
  const P = mkPortal(f0, fm, f1, kMid, 1, true, rest, out, { id: innId, c: innC, w: innW, b: facing(innC, land) });
  return { ...P, kIn: len(sub(land, innC)) / (len(P.u0) * innW) };
};
// ---- shot 1: the hook (the bedroom; cameras in the front of the room, looking -z at the back wall) ----
const C1wake = (f: number) => K(f, Ro(-0.6, 1.3, 1.7), Ro(-0.95, 0.78, -1.3), 48);                                   // (cam) BEAN asleep in bed, the sunrise in the window + the floor sun pool (0-12)
const C1chart = (f: number, d = 0) => K(f, Ro(1.05, 1.35, 1.75 - 0.04 * d), Ro(1.28, 1.15, -1.78), 48);             // BEAN full figure at the chart: the mark (36-56)
// BEAN knees-up + the marks + room for the ZOOM bubble; PORTAL 1's rest pose (it looks EXACTLY at the X-RAY disc)
// (cam) BEAN on the LEFT third (x-ray disc at u ~0.3): the ZOOM bubble gets the right half of the frame; the portal keeps
// that offset, so the spine tower lands on the left third with the "23" counter to its right
const C1marks = (f: number) => K(f, [XRAY_W[0] - 0.02, XRAY_W[1] + 0.14, XRAY_W[2] + 3.0], [XRAY_W[0] + 0.24, XRAY_W[1] + 0.02, XRAY_W[2]], 46);
/** (cam) the LEAP: a wide, high middle key so BEAN (airborne, arms up, ~0.7 m over the bed line) stays whole in frame */
const RIDE1: Path = { k: [C1wake(12), K(22, Ro(0.32, 1.98, 3.3), Ro(0.46, 1.8, -1.4), 58), C1chart(36)], rest: [true, true] };
// ---- shot 2: the spine (cameras in front of the tower, looking -z) ----
const C2TOWER_POS = Sp(0.2, SECT_L[1] + 0.35, 7.9);   // (qa) CLOSE: ~6.5 m of tower (cushions ~5-17) so the faces + the wave READ; the glide 240-290 rides up to the top   // (cam) the WHOLE tower (top ~0.25 of the frame, the base at the bottom), the counter to its right   // the whole tower (12.4 m) in frame: the "23" count
const PORTAL1 = bounceTo(158, SHOTS[1].a, 206, 0.16, C1marks(158), { id: 1, c: XRAY_W, w: XRAY_D, b: facing(XRAY_W, C1marks(158).pos) }, 2, SECT_W, SECT_D, C2TOWER_POS);
// (qa) d: a slow truck right (the tower drifts to the left third: the captions + the "23" stay off the cushion faces)
const C2tower = (f: number, d = 0) => { const c = portalPose(PORTAL1, "inn", PORTAL1.kIn, f); return K(f, [c.pos[0] + 0.45 * d, c.pos[1], c.pos[2] - 0.1 * d], [c.look[0] + 0.45 * d, c.look[1], c.look[2]], c.fov); };
// (cam) the tower top on the right of centre (GRAVITY's fall clears the watermark corner), the staff + red arrow at the right
// edge; GRAVITY whole (the frame top ~2 m above the tower top); d = 0 (290) -> 0.4 (squeezed, 352) -> 1 (drained, 444)
// (qa) the camera follows only ~half of the sink (the top visibly drops past the staff's morning tab); the 3D staff whole at the right
const C2top = (f: number, d = 0) => K(f, Sp(-0.18 + 0.1 * d, 12.25 - 0.95 * d, 5.9), Sp(-0.1 + 0.1 * d, 12.0 - 0.95 * d, 0), 50);
// ---- shot 3: the peak (the bedroom, hard cut) ----
const C3peak = (f: number, d = 0) => K(f, Ro(1.32, 1.12, 0.56 - 0.06 * d), Ro(1.3, 1.08, -1.78), 56);   // (cam) back: the whole squashed meme, GRAVITY's handle + the high marks in frame              // THE MEME: squashed BEAN + GRAVITY on his head + the marks way above
// ---- shot 4: the night (the moonlit bedroom): the whole bed low in the frame, the window + the MOON in the upper middle, room
// for the X-RAY inset (PORTAL 2's rest pose: the push keeps the moon at its screen spot, ~0.37 of the frame height, as it grows) ----
const C4bed = (f: number) => K(f, Ro(-0.22, 1.45, 3.6), Ro(-0.3, 1.36, -1.4), 58);   // (cam) wider: BEAN standing at BED_STAND_L + the whole bed (feet pop out over the footboard)
// ---- shot 5: space ----
const C5PORT_POS = Sx(0.45, 1.4, 2.6);   // the module: the porthole + Earth's limb, the astronaut floating left of it
// (qa) PORTAL 2 is a ZOOM push: the camera dollies only ~3 m (it never leaves the room: no whip past BEAN, no flat far field)
// while the lens zooms onto the moon, re-centring it 626-640; the porthole stays centred through the dissolve, then the
// pull-back re-frames 652-674
const PORTAL2: Portal = { ...bounceTo(626, SHOTS[4].a, 674, 0.14, C4bed(626), { id: 4, c: MOON_W, w: MOON_D, b: facing(MOON_W, C4bed(626).pos) }, 5, PORT5_W, PORT5_D, C5PORT_POS), zoom: 0.8, ctr: [626, 640, 652, 674] };
const C5port = (f: number, d = 0) => { const c = portalPose(PORTAL2, "inn", PORTAL2.kIn, f); return K(f, [c.pos[0], c.pos[1], c.pos[2] - 0.05 * d], c.look, c.fov); };
const C5wide = (f: number, d = 0) => K(f, Sx(-0.42, 1.4, 2.95 - 0.05 * d), Sx(-0.35, 1.3, -1.0), 54);              // (cam) the porthole + the astronaut whole (somersault, the sign) (700-772)
const C5float = (f: number, d = 0) => K(f, Sx(-0.2, 1.36, 3.0 - 0.05 * d), Sx(-0.3, 1.3, -0.55), 48);   // (qa) lower: his boots sit above the captions, the grown head + raised gloves stay in frame             // (cam) the astronaut whole with his arms up + the tape beside him (792-862)              // the astronaut whole + the tape beside him (792-862)
// ---- shot 6: home (dawn: out of the window at the garden) + the button (the chart) ----
// (cam) shot 6 opens OUTSIDE in the dawn garden (just beyond the open window): looking up at the parachute, tilting down with
// it to the splash; the astronaut + GRAVITY's boop close; then it pulls BACK in through the open window (facing the garden all
// the way: no whip) and pans to the chart
const C6sky = (f: number) => K(f, Ro(-0.45, 1.05, -2.75), Ro(-0.4, 3.3, -6.4), 62);
const C6garden = (f: number, d = 0) => K(f, Ro(-0.45, 1.4 + 0.12 * d, -2.8 + 0.05 * d), Ro(-0.15, 1.0, -6.2), 58);
// (qa) lower: his sneakers sit above the captions; the new HIGH mark + the pencil stay in frame
const C6chart = (f: number, d = 0) => K(f, Ro(1.12, 1.12, 1.45 - 0.05 * d), Ro(1.28, 0.92, -1.78), 46);             // BEAN at the chart with his toast (986-1110)
// (qa) the pull-back passes the window HIGH (>= 0.6 m over the sill) so the sill never sweeps past the lens
const RIDE6: Path = { k: [C6garden(952, 1), K(972, Ro(-0.4, 1.78, 1.3), Ro(-0.35, 1.2, -6.0), 54), C6chart(994)], rest: [true, true] };
export const CAMS: Record<number, CK[]> = {
  1: [C1wake(0), C1wake(12), C1chart(36), C1chart(56, 1), C1marks(76)],
  2: [C2tower(206), C2tower(240, 1), C2top(290), C2top(352, 0.4), C2top(444, 1)],
  3: [C3peak(445), C3peak(479, 1)],
  4: [C4bed(479)],
  5: [C5port(674), C5wide(700), C5wide(772, 1), C5float(792), C5float(878, 1)],
  6: [C6sky(880), C6sky(890), C6garden(910), C6garden(952, 1), C6chart(994), C6chart(1110, 1)],
};
/** per shot: the RIDEs (continuous flights through several keys; used inside [first key, last key], CAMS holds their end keys) */
export const RIDE: Record<number, Path[]> = { 1: [RIDE1], 6: [RIDE6] };
/** the portal pushes (used from their f0 / through the dissolve) */
const PORTALS: Portal[] = [PORTAL1, PORTAL2];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.up + 4, 0.005], [BEAT.gravity, 0.012], [BEAT.peakFace, 0.02], [BEAT.flat + 1, 0.006], [BEAT.boing, 0.008], [BEAT.splash, 0.008], [BEAT.shrink2, 0.006]];
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[Math.min(i + 1, ks.length - 1)];
  if (f >= Bk.f) return { pos: Bk.pos, look: Bk.look, fov: Bk.fov, roll: Bk.roll ?? 0 };
  const Tn = Bk.f - A.f, u = (f - A.f) / Tn, g = glide(u);
  const look = mix3(A.look, Bk.look, g);
  const dA = sub(A.pos, A.look), dB = sub(Bk.pos, Bk.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir);
  const p0 = Math.log(lA), p1 = Math.log(lB), m0 = (A.vd ?? 0) * Tn, m1 = (Bk.vd ?? 0) * Tn, u2 = u * u, u3 = u2 * u;
  const d = Math.exp(p0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + p1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2));
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Bk.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Bk.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** time warp 0..1: eased (zero speed) at a rested end, constant speed at a moving end */
const warp = (u: number, r: [boolean, boolean]) => (r[0] && r[1] ? glide(u) : r[0] ? u * u * (2 - u) : r[1] ? u + u * u - u * u * u : u);
const pathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[i + 1], Tn = Bk.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(Bk) + h11 * Tn * tan(i + 1, g);
  return { pos: [ip((k) => k.pos[0]), ip((k) => k.pos[1]), ip((k) => k.pos[2])], look: [ip((k) => k.look[0]), ip((k) => k.look[1]), ip((k) => k.look[2])], fov: ip((k) => k.fov), roll: 0 };
};
export const camAt = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  const R = PORTALS.find((r) => (r.out.id === id && f > r.f0) || (r.inn.id === id && f < r.f1));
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
/** the portal faces (fx: the crisp XRAYPORT / MOONPORT cards are on from f0 - 8 through the dissolve; sets: the MOON + the
 *  PORTHOLE; body: the hero section) */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = PORTALS.map((p) => ({ f0: p.f0, fm: p.fm, f1: p.f1, out: p.out.id, inn: p.inn.id }));
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.35], [TOTAL, 0.35]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
