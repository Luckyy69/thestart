// "Hangry" (why hunger makes you angry): Bean Stories short #31, timed to ~/hangry-short/voice/words.json (82 words, last
// word "sandwich." ends 28.84 s = frame 865; voice.wav 29.02 s). TOTAL 900 frames (30.0 s) = voice + 1.2 s (the button: the
// partner chews the sandwich, blissful, a little heart; the slow sloth waiter still inching away in the background).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Being hangry is real science."), climbs to ONE twist:
// scientists gave married couples a little DOLL of their partner + PINS, and the hungrier they were, the more pins went in.
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 18 frames, eased, never a whip) + 1 PORTAL
// (the HANGRY-METER's round dial on BEAN's café table -> the round BLOOD SUGAR dial on Brain HQ's sugar tank: a bounce, the
// pull-back reveals the tank) + 2 HARD CUTS (324: THE PEAK meme; 361: "Except there's no bear.") + 2 NAPKIN WIPES (a giant
// chequered café napkin swoops over the frame, the cut hides under it: 446 = THE TURN, 739 = back to the café) + 3 SEAMLESS
// shot changes (153 + 215 in Brain HQ, 644 in the lab: same place, the camera never breaks).
// 3 LIGHT low sun, long shadows, blue shade, haze: the golden late-afternoon CAFÉ TERRACE -> Brain HQ (dim, warm) -> RED ALARM
// on "panics" (128-136, back to warm 148-160 for the feast) -> RED again on the EMERGENCY LEVER (246-254) -> pop-art MEME
// (324) -> the café, deadpan -> THE TURN "Now the weird part" (453, under the napkin wipe at 446): the LAB at BLUE DUSK, ONE
// warm lamp over the table (cool blue shade everywhere, a pool of warm light on the couple, the dolls + the pins) -> the
// café at DUSK for the button (the sun nearly down, rosy, warm string lights).
// 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: the hard cut at 324 ("fight" 324) to BEAN in FULL RAGE
// MODE: beet-red face, bulging veins, steam from his ears, fists up, roaring at... nothing; held to the hard cut at 361.
// "Except there's no bear." (361-404) DEADPAN: the empty spot where the bear should be, one leaf blows by. "Just a slow
// waiter." (405-434): a generic SLOTH waiter inching toward BEAN's table with one plate.
// Facts (SCRIPT.md): the brain uses ~20 % of the body's glucose at rest and is very sensitive to falling blood sugar
// (Mergenthaler 2013); falling glucose releases counter-regulatory stress hormones (cortisol, adrenaline: fight-or-flight)
// (Cryer 2008; MacCormack & Lindquist 2019); hunger goes with more anger + irritability (Swami 2022); 107 married couples got a
// voodoo doll of their spouse + 51 pins each evening for 21 days: the lower the evening blood glucose, the more pins went in
// (Bushman, DeWall, Pond & Hanus, PNAS 2014). Kept CUTE: felt dolls, big round-headed pins, the dolls go "eep", never creepy.
// Watermark + captions on (Hangry.tsx). World units metres. PLACES (each its own world offset):
//   CAFE (0,0,0)      a storybook CAFÉ TERRACE in the golden late afternoon (shots 1, 5 pop-art, 6, 9 at dusk): BEAN at a little
//                     round bistro table (a long chequered cloth to the floor) under a striped awning, the HANGRY-METER (a big
//                     round dial on a stand: FINE -> PECKISH -> HANGRY) on the table (METERP_L: portal 1 out face), more
//                     tables, potted plants, the café door + window behind (the sloth waiter comes out of it), a street + low
//                     sun raking across from screen-left.
//   HQ (1000,0,0)     BRAIN HQ (shots 2, 3, 4; one continuous camera): the tall glass SUGAR TANK (cubes + golden syrup) with its
//                     round BLOOD SUGAR dial (TDIAL_L: portal 1 inn face), a CONVEYOR of sugar cubes running to THE BRAIN (a
//                     giant cute pink brain character in a bib, at its own little dining table, the "20 %" PIE sign above),
//                     the OFFICER's console, the big red EMERGENCY LEVER beside him, the STRESS hormone shelf + the pipes.
//   LAB (2000,0,0)    the cosy LAB at blue dusk (shots 7, 8; one continuous camera): a big window onto a dusk sky, ONE warm
//                     lamp over the lab table, a SCIENTIST bean, a MARRIED COUPLE (two generic beans with rings) seated behind
//                     the table, the pin cushion, a wall board: the HUNGER gauge + the PIN COUNTER.
import { W } from "./words";
export { W, WF, WE, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 900;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1440000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const CAFE: V3 = [0, 0, 0];
export const HQ: V3 = [1000, 0, 0];
export const LAB: V3 = [2000, 0, 0];

/** the numbers of the film: the brain eats 20 % of the body's sugar; the study's pins per evening */
export const BRAIN_PCT = 20;
export const PINS_MAX = 51;

/** named beat FRAMES (audio cues + key gags). Derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the café terrace, golden) ----
  being: 0,                          // 0: BEAN at his café table, an EMPTY plate, tapping his fork (tap 0-40), the HANGRY-METER on the table
  hangry: fr(W.hangry),              // 11: "HANGRY": the meter's needle slides FINE -> PECKISH -> into the red HANGRY zone (needle 8-22), its
                                     //     red zone lights + pings; BEAN's brows crash down
  real: fr(W.real),                  // 28: "is REAL SCIENCE (36).": his stomach GROWLS (growl 26-46: rumble lines, the table rattles), he glares
  science: fr(W.science),            //     at the café door; still 50-: PORTAL 1 (bounce) pushes into the meter's dial 54-72 (dissolve 66-78)
  // ---- shot 2 SUGAR DROP (Brain HQ) ----
  sugar: fr(W.sugar),                // 86: out of the round BLOOD SUGAR dial the camera pulls back (72-92) onto the tall SUGAR TANK
  drops: fr(W.drops),                // 95: "DROPS...": the tank DRAINS (drop 95-118: the cubes + syrup sink, a big glug, the dial needle swings
                                     //     to E / red)
  brain: fr(W.brain),                // 124: glide 112-128 to the OFFICER at his console: "your BRAIN PANICS (132).": he panics (hands on head,
  panics: fr(W.panics),              //      eyes bulging, papers flying), the red alarm lamps spin: RED ALARM 128-136 (back to warm 148-160)
  // ---- shot 3 THE HUNGRIEST ORGAN (Brain HQ, seamless) ----
  hungriest: fr(W.hungriest),        // 163: glide 146-162 along the conveyor to THE BRAIN (a giant pink brain in a bib, knife + fork): "It's the
  organ: fr(W.organ),                //      HUNGRIEST ORGAN (177) you HAVE (190).": it GOBBLES the sugar cubes (eat 160-212, chomps on frame
                                     //      pairs), the big "20 %" PIE sign pops on "organ" (pie 176-186), the brain grabs its slice
  // ---- shot 4 THE EMERGENCY LEVER (Brain HQ, seamless) ----
  pulls: fr(W.pulls),                // 223: glide 203-221 to the officer + the huge red EMERGENCY LEVER: "So it PULLS the EMERGENCY LEVER (250)":
  lever: fr(W.lever),                //      he grabs it (grab 222-236), heaves (240-250), CLUNK at 250: klaxon, RED ALARM 246-254
  stress: fr(W.stress),              // 286: "the same STRESS HORMONES (297)": the shelf of STRESS bottles tips + pours into the pipes (pour
  hormones: fr(W.hormones),          //      282-312), the pipes glow + gurgle (flow 290-324) out of HQ toward BEAN
  // ---- shot 5 THE PEAK (HARD CUT, the café, pop-art) ----
  cut: 324,                          // 324: THE HARD CUT -> BEAN's MEME, fully on 324 on "FIGHT (324) a BEAR (333)": FULL RAGE: beet-red, veins,
  bear: fr(W.bear),                  //      steam, fists up, roaring at nothing (screen-left); held to the hard cut at 361
  // ---- shot 6 NO BEAR (HARD CUT, the café) ----
  except: fr(W.except),              // 361: "Except there's NO BEAR (382).": DEADPAN: the EMPTY spot where the bear should be, one LEAF blows
  no: fr(W.no),                      //      across it (leaf 366-400); BEAN's rage fizzles (deflate 362-378), fists still up, blinking
  slow: fr(W.slow),                  // 414: glide 396-412: "Just a SLOW WAITER (422).": the SLOTH waiter inching toward BEAN's table with ONE
  waiter: fr(W.waiter),              //      plate (inch 400-446, a slow-mo stride), BEAN's eye twitches
  wipe1: 434,                        // 434-459: NAPKIN WIPE 1 = THE TURN (close 434-443, shut 443-449, the cut at 446, swept off 449-459)
  // ---- shot 7 THE TURN: THE LAB (blue dusk, one warm lamp) ----
  turn: fr(W.now),                   // 453: "NOW the WEIRD part.": the lab at blue dusk, the warm lamp over the table, the couple seated
  scientists: fr(W.scientists),      // 504: "SCIENTISTS GAVE MARRIED COUPLES (537)": the scientist presents (present 500-520), the couple waves
  doll: fr(W.doll),                  // 559: "a little DOLL of their PARTNER (574)": the scientist hands each a felt doll OF THE OTHER (give 548-562,
  partner: fr(W.partner),            //      in their hands from 558); the couple compare: the doll looks like the partner (574-590)
  pins: fr(W.pins),                  // 612: "and PINS.": a big tomato pin cushion bristling with big round-headed pins lands on the table (608-616)
  // ---- shot 8 THE PINS (the lab, seamless) ----
  hungrier: fr(W.hungrier),          // 650: "The HUNGRIER they WERE (666)": the HUNGER gauge on the board climbs (hunger 646-676), stomachs growl,
                                     //      brows crash: hangry faces
  more: fr(W.more),                  // 698: "the MORE PINS (704) went IN (718).": still camera: pins go in (stab per pin), the dolls turn into
  pins2: fr(W.pins2),                //      little HEDGEHOGS (cute: "eep" faces), the PIN COUNTER races up to PINS_MAX (pinsK 694-724)
  wipe2: 727,                        // 727-752: NAPKIN WIPE 2 (close 727-736, shut 736-742, the cut at 739, swept off 742-752)
  // ---- shot 9 THE BUTTON (the café at dusk) ----
  snaps: fr(W.snaps),                // 768: "So if someone SNAPS (768) at you TODAY (788)...": BEAN (calm, fed, crumbs) + his PARTNER across the table:
  today: fr(W.today),                //      the partner SNAPS (snap 762-800: red face, a little rage puff, a tiny BEAN doll + a pin raised!),
                                     //      the meter on the table swings to HANGRY again
  hand: fr(W.hand),                  // 838: "maybe just HAND them a SANDWICH (849).": BEAN calmly picks up the sandwich from his plate (pick 830)
  sandwich: fr(W.sandwich),          //      and hands it over (hand 834-849: in the partner's hand from 849); CHOMP (856): instant calm, blissful
  end: 900,                          //      chewing, a little heart (heart 866-890), the meter swings back to FINE; the sloth inches away
} as const;

export const FLASHES: number[] = [BEAT.cut]; // the MEME punch (one decaying flash, no strobe)

export type Look = "cafe" | "hq" | "alarm" | "meme" | "lab" | "dusk";
export type Place = "cafe" | "hq" | "lab";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 72, look: "cafe", place: "cafe", light: "golden" },     // THE HOOK: "Being hangry is real science." (0-53) + PORTAL 1 into the meter's dial
  { id: 2, a: 72, b: 153, look: "hq", place: "hq", light: "golden" },       // SUGAR DROP: "When your blood sugar drops... your brain panics." (69-148)
  { id: 3, a: 153, b: 215, look: "hq", place: "hq", light: "golden" },      // THE HUNGRIEST ORGAN (seamless): "It's the hungriest organ you have." (153-202)
  { id: 4, a: 215, b: 324, look: "hq", place: "hq", light: "golden" },      // THE LEVER (seamless): "So it pulls the emergency lever... the same stress hormones you'd use to" (215-322)
  { id: 5, a: 324, b: 361, look: "meme", place: "cafe", light: "golden" },  // THE PEAK (HARD CUT): "fight a bear." (324-347): RAGE BEAN
  { id: 6, a: 361, b: 446, look: "cafe", place: "cafe", light: "golden" },  // NO BEAR (HARD CUT): "Except there's no bear. Just a slow waiter." (361-434) + NAPKIN WIPE 1
  { id: 7, a: 446, b: 644, look: "lab", place: "lab", light: "day" },       // THE TURN: "Now the weird part. Scientists gave married couples a little doll of their partner... and pins." (453-625)
  { id: 8, a: 644, b: 739, look: "lab", place: "lab", light: "day" },       // THE PINS (seamless): "The hungrier they were... the more pins went in." (644-726) + NAPKIN WIPE 2
  { id: 9, a: 739, b: 900, look: "dusk", place: "cafe", light: "golden" },  // THE BUTTON: "So if someone snaps at you today... maybe just hand them a sandwich." (748-865)
];
/** dissolve lengths (frames) INTO shot id: 2 = the portal. 5 + 6 = hard cuts; 7 + 9 = cuts under the NAPKIN WIPES; 3, 4, 8 =
 *  SEAMLESS (same place, the camera continues: one key list per place) */
export const XFADE: Record<number, number> = { 2: 12 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["hq", "alarm", 128, 136, "hq"],             // "panics": RED ALARM
  ["alarm", "hq", 148, 160, "hq"],             // the feast: back to the warm HQ (finishes in shot 3)
  ["hq", "alarm", 246, 254, "hq"],             // the EMERGENCY LEVER: RED ALARM to the hard cut
];
/** shots that share another shot's (frozen) sun: the café (5, 6, 9 share shot 1's), HQ (3, 4 share 2's), the lab (8 shares 7's) */
export const SUN_FROM: Record<number, number> = { 3: 2, 4: 2, 5: 1, 6: 1, 8: 7, 9: 1 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** HQ (2, 3, 4) and the LAB (7, 8) each share ONE timeline (seamless): their state is a function of the global time t */
export const inHq = (id: number) => id >= 2 && id <= 4;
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

/** THE NAPKIN WIPES (global frame f; Hangry.tsx draws fx_vision NapkinWipe): shut (0..1) a giant chequered café NAPKIN (red/
 *  white gingham, a folded hem, a soft shadow) swoops in from screen-right like a magician's cloth and COVERS the frame 100 %
 *  while shut = 1 (the cut hides there), then is WHIPPED off to screen-left (ease-out, a flutter) so the new place shows fast.
 *  n = 1: THE TURN (shut 443-449, cut 446; >= 70 % open on "Now" 453); n = 2: back to the café (shut 736-742, cut 739). */
// QA B17 (GLOBAL, both wipes): the napkin's leading edge travels <= ~12 % of the frame width per frame (fx_vision: edge x =
// 1600 px * shut, so |d shut| <= 0.078 / frame): a 15-frame close + a 15-frame whip, each a trapezoid (2-frame ease at both
// ends, constant speed between). Shut 100 % from shut0 through the cut (shut1 = the cut frame), whipped off from the cut.
export const NAPKINS: { close: number; shut0: number; shut1: number; open1: number }[] = [
  { close: 428, shut0: 443, shut1: 446, open1: 461 },
  { close: 721, shut0: 736, shut1: 739, open1: 754 },
];
/** a trapezoid-velocity ease 0..1 (accel / decel over the fraction a at each end, constant speed 1 / (1 - a) between) */
const trap = (x: number, a = 0.15) => {
  const u = clamp01(x), v = 1 / (1 - a);
  return u < a ? (v * u * u) / (2 * a) : u > 1 - a ? 1 - (v * (1 - u) * (1 - u)) / (2 * a) : v * (u - a / 2);
};
export const napkinAt = (f: number): { shut: number; n: number; out: boolean } => {
  for (let i = 0; i < NAPKINS.length; i++) {
    const N = NAPKINS[i];
    if (f < N.close || f >= N.open1) continue;
    if (f < N.shut0) return { shut: trap((f - N.close) / (N.shut0 - N.close)), n: i + 1, out: false };
    if (f < N.shut1) return { shut: 1, n: i + 1, out: false };
    return { shut: 1 - trap((f - N.shut1) / (N.open1 - N.shut1)), n: i + 1, out: true };
  }
  return { shut: 0, n: 0, out: false };
};
/** the HANGRY-METER's needle (0 = FINE (green, screen-left) .. 0.5 = PECKISH .. 1 = HANGRY (red, screen-right)) at global frame f:
 *  shot 1 it slides into the red on "hangry" (8-22, a little overshoot wobble to 30); shot 9 it sits at FINE (BEAN is fed),
 *  swings to HANGRY on the partner's "snaps" (764-778) and back to FINE on the CHOMP (856-870). Elsewhere: HANGRY. */
export const meterAt = (f: number) => {
  if (f < 72) return keys(f, [[0, 0.12], [8, 0.12], [20, 1.06], [26, 0.95], [32, 1]])[0];
  if (f < 739) return 1;
  return keys(f, [[739, 0.08], [764, 0.08], [778, 1.04], [786, 1], [856, 1], [870, 0.08]])[0];
};
/** shot 1 THE HOOK: tap (frame-pair 0/1: BEAN taps his fork on the empty plate 0-40), glare (0..1 brows crash down on "hangry" 9-15),
 *  ping (0..1 the meter's red zone pings 18-30), growl (0..1 his stomach GROWLS on "real science" 26-46: rumble lines, the plate
 *  rattles), still (0..1 he holds still, glaring at the café door, for the portal push 50-) */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { tap: 0, glare: 1, ping: 0, growl: 0, still: 1 };
  return {
    tap: f < 40 ? Math.floor(f / 3) % 2 : 0, glare: ramp(t, T(9), T(6)), ping: pulse(t, T(18), T(3), T(4), T(5)),
    growl: pulse(t, T(26), T(4), T(12), T(4)), still: ramp(t, T(48), T(4)),
  };
};
/** HQ (shots 2-4, global time): sugar (the tank level 1 = full .. 0.15 = nearly empty: holds full until "drops" 95, drains 95-118),
 *  glug (frame-PAIR 0/1 bubbles while draining), dial (the tank dial needle 0 = E .. 1 = F: follows sugar), panic (0..1 the
 *  officer PANICS 128-150: hands on head, eyes bulging, papers flying; it eases off for the feast), alarm (0..1 the red ceiling
 *  lamps spin 128-150 + again from the lever 248-), spin (lamp rotor angle, radians, one turn per 16 frames), conveyor (the belt
 *  offset, metres: it runs from 150), eat (0..1 the brain gobbling 160-212; chomp = frame-pair 0/1 jaw), pie (0..1 the "20 %" pie
 *  sign pops 176-186, then holds), grab (0..1 the officer grabs the lever 222-236), pull (0..1 the lever swings down 240-250: the
 *  CLUNK on "lever" 250), pour (0..1 the STRESS bottles tip + pour 282-312), flow (0..1 the orange hormone flow runs down the pipes
 *  288-324: a travelling front) */
export const hqAt = (id: number, t: number) => {
  const f = t * FPS;
  if (!inHq(id)) return { sugar: 1, glug: 0, dial: 1, panic: 0, alarm: 0, spin: 0, conveyor: 0, eat: 0, chomp: 0, pie: 0, grab: 0, pull: 0, pour: 0, flow: 0 };
  const sugar = 1 - 0.85 * ramp(t, T(95), T(23));
  return {
    sugar, glug: f >= 95 && f < 120 ? Math.floor(f / 2) % 2 : 0, dial: sugar,
    panic: pulse(t, T(127), T(5), T(17), T(8)), alarm: Math.max(pulse(t, T(128), T(4), T(16), T(8)), ramp(t, T(248), T(4))),
    spin: (f / 16) * Math.PI * 2, conveyor: Math.max(0, (f - 150) * 0.012),
    eat: pulse(t, T(158), T(4), T(48), T(6)), chomp: f >= 160 && f < 212 ? Math.floor(f / 3) % 2 : 0, pie: ramp(t, T(176), T(8)),
    grab: ramp(t, T(222), T(10)), pull: ramp(t, T(240), T(10)), pour: ramp(t, T(282), T(10)), flow: clamp01((f - 288) / 36),
  };
};
/** shot 5 THE PEAK: meme (1 for the whole shot: a STEP at 324 = the first frame; the shot ends on the hard cut at 361, so the
 *  meme NEVER fades: no double exposure), buzz (0/1 frame-pair rage jitter), roar (0..1 the ROAR: mouth wide open on "fight a
 *  bear" 324-348, then a seething huff), steam (0..1 ear STEAM 326-), veins (0/1 frame-pair vein throb), fists (0/1 frame-pair:
 *  the fists pump, two drawings) */
export const memeAt = (id: number, t: number) => {
  if (id !== 5) return { meme: 0, buzz: 0, roar: 0, steam: 0, veins: 0, fists: 0 };
  const f = t * FPS;
  return {
    meme: 1, buzz: Math.floor(f / 2) % 2, roar: 1 - 0.4 * ramp(t, T(348), T(6)), steam: ramp(t, T(326), T(4)),
    veins: Math.floor(f / 4) % 2, fists: Math.floor(f / 3) % 2,
  };
};
/** shot 6 NO BEAR: deflate (0..1 BEAN's rage fizzles to a deadpan blink, fists still up 362-378), leaf (0..1 ONE leaf blows across
 *  the empty spot, tumbling, 366-400), blink (0..1 his slow deadpan blink 384-392), twitch (0/1 frame-pair: his eye twitches as the
 *  sloth inches 414-440), lower (0..1 his fists sink 396-410) */
export const nobearAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 6) return { deflate: 0, leaf: 0, blink: 0, twitch: 0, lower: 0 };
  return {
    deflate: ramp(t, T(362), T(16)), leaf: clamp01((f - 366) / 34), blink: pulse(t, T(384), T(3), T(2), T(3)),
    twitch: f >= 414 && f < 440 ? Math.floor(f / 4) % 2 : 0, lower: ramp(t, T(396), T(14)),
  };
};
/** THE SLOTH WAITER (cafe, local soles): shot 6 it inches from SLOTH_L0 toward BEAN's table (400-446: a SLOW-MOTION stride, ~1 cm
 *  per frame, one plate held high on its claw, a sleepy smile); shot 9 it has delivered BEAN's sandwich and inches back toward
 *  the café door from SLOTH_L1 (739-900). step = the stride phase 0..1 (slow: one stride per 40 frames). Elsewhere: off. */
export const slothAt = (id: number, t: number): { pos: V3; on: boolean; step: number; plate: boolean } => {
  const f = t * FPS, s = (f % 40) / 40;
  // QA A1: OFF (off-frame) through "no bear"; it steps in from screen-left at 398 (outside the C6empty frame) and is revealed by
  // the glide on "Just a slow waiter" (405+)
  if (id === 6) { const u = clamp01((f - 400) / 46); return { pos: [SLOTH_L0[0] + 0.55 * u, 0, SLOTH_L0[2] + 0.3 * u], on: f >= 400, step: (Math.max(0, f - 400) % 40) / 40, plate: true }; }
  if (id === 9) { const u = clamp01((f - 739) / 161); return { pos: [SLOTH_L1[0] - 0.4 * u, 0, SLOTH_L1[2] - 0.25 * u], on: true, step: s, plate: false }; }
  return { pos: SLOTH_L0, on: false, step: 0, plate: true };
};
/** the LAB (shots 7, 8, global time): present (0..1 the scientist presents the box of dolls 500-520), wave (0..1 the couple's
 *  shy wave 520-536), give (0..1 the scientist hands the dolls over 548-562: doll i is in partner i's hands from GIVE_F), compare
 *  (0..1 the couple hold up their dolls: "it's YOU!" 574-596), cushion (0..1 the pin cushion lands on the table 608-616: a
 *  bounce), hunger (0..1 the HUNGER gauge climbs 646-676 + the hangry faces), growl (0..1 stomachs growl 650-670), pinsK (0..1
 *  pins going in 694-724: pinsIn(i) = the pin count in doll i), counter (0..PINS_MAX the PIN COUNTER), stab (frame-PAIR 0/1: the
 *  hands jab, two drawings), eep (0..1 the dolls' "eep" faces 700-) */
export const GIVE_F = 558;
export const labAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { present: 0, wave: 0, give: 0, compare: 0, cushion: 0, hunger: 0, growl: 0, pinsK: 0, pinsIn: (_i: number) => 0, counter: 0, stab: 0, eep: 0 };
  if (!inLab(id)) return Z;
  const pinsK = clamp01((f - 694) / 30);
  return {
    present: ramp(t, T(500), T(20)), wave: pulse(t, T(520), T(4), T(8), T(4)), give: ramp(t, T(548), T(14)), compare: pulse(t, T(574), T(5), T(14), T(5)),
    cushion: ramp(t, T(608), T(8)), hunger: ramp(t, T(646), T(30)), growl: pulse(t, T(650), T(4), T(12), T(4)),
    pinsK, pinsIn: (i: number) => Math.round(pinsK * (i === 0 ? 14 : 12)), counter: Math.round(PINS_MAX * smooth(pinsK)),
    stab: f >= 694 && f < 726 ? Math.floor(f / 2) % 2 : 0, eep: ramp(t, T(700), T(5)),
  };
};
/** shot 9 THE BUTTON: snap (0..1 the PARTNER snaps at BEAN 762-800: red face, a rage puff, a tiny BEAN doll + a pin raised),
 *  calm (0..1 BEAN's serene, knowing face 790-), pick (0..1 BEAN picks the sandwich off his plate 828-836: in his hand from PICK_F),
 *  hand (0..1 he hands it across 836-849: in the partner's hand from HAND_F), chomp (0..1 the partner's big CHOMP 852-860),
 *  chew (frame-PAIR 0/1 blissful chewing 860-900), bliss (0..1 instant calm 856-866), heart (0..1 a little heart rises 866-890) */
export const PICK_F = 830, HAND_F = 849;
export const buttonAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 9) return { snap: 0, calm: 0, pick: 0, hand: 0, chomp: 0, chew: 0, bliss: 0, heart: 0 };
  return {
    snap: pulse(t, T(762), T(5), T(30), T(8)), calm: ramp(t, T(790), T(8)), pick: ramp(t, T(828), T(8)), hand: ramp(t, T(836), T(13)),
    chomp: pulse(t, T(852), T(3), T(2), T(3)), chew: f >= 860 ? Math.floor(f / 4) % 2 : 0, bliss: ramp(t, T(856), T(10)), heart: ramp(t, T(866), T(24)),
  };
};

// ---------------- contract points (local to their place) ----------------
/** THE CAFÉ TERRACE (local to CAFE; shots 1, 5, 6, 9). BEAN SEATED at his bistro table (shots 1, 9: cast_bean "seat" mode as in
 *  yawn: BEAN_L = his SEAT point (the chair seat, y SEAT_Y; the card is lowered by DANGLE), head centre HEADP_L = seat + 0.83); STANDING beside it in rage (shots 5, 6: soles BEANUP_L, head HEADUP_L). The round bistro TABLE
 *  (base centre TABLE_L, top height TABLE_Y, radius TABLE_R; a long chequered cloth to the floor hides the seated legs); the
 *  HANGRY-METER on it (props: a big round dial on a little stand; dial centre METERP_L facing +z, METER_D across = PORTAL 1's out
 *  face, drawn with fx_port drawDial); BEAN's plate (PLATE_L, empty in shot 1, the SANDWICH on it in shot 9 until PICK_F); the
 *  PARTNER's seat point across the table (shot 9: PAL_L, seated); the EMPTY BEAR SPOT (shot 6: BEARSPOT_L, open terrace, nothing on it
 *  but the leaf's path); the café DOOR (DOOR_L, the sloth's way in/out); the sloth's marks SLOTH_L0 (shot 6 start) / SLOTH_L1
 *  (shot 9 start). */
/** the chair-seat height of every seated character (BEAN, the partner, the couple): cast_bean's seat drawing puts the head 0.83 m
 *  (x scale / BEAN_SC) above it */
export const SEAT_Y = 0.45;
export const BEAN_L: V3 = [0, SEAT_Y, 0];
export const HEADP_L: V3 = [0, SEAT_Y + 0.83, 0.035];
export const BEANUP_L: V3 = [-0.35, 0, 0.3];
export const HEADUP_L: V3 = [-0.35, 1.3, 0.335];
export const TABLE_L: V3 = [0.3, 0, 0.55];
export const TABLE_Y = 0.74, TABLE_R = 0.4;
export const METER_L: V3 = [0.57, TABLE_Y, 0.62];
export const METERP_L: V3 = [0.57, 1.11, 0.66];
export const METER_D = 0.46;
export const PLATE_L: V3 = [0.08, TABLE_Y, 0.72];
export const PAL_L: V3 = [1.0, SEAT_Y, 0.12];
export const BEARSPOT_L: V3 = [-1.15, 0, 0.75];     // QA A1: closer still: BEAN + the empty spot fill the deadpan two-shot
export const DOOR_L: V3 = [-2.2, 0, -3.4];
export const SLOTH_L0: V3 = [-3.35, 0, -1.0];   // QA A1: off-frame screen-left in C6empty
export const SLOTH_L1: V3 = [-0.9, 0, -0.7];
/** BRAIN HQ (local to HQ; shots 2-4): a room x +-HQ_HW, ceiling HQ_H, the FRONT WALL at z HQ_FRONT. The SUGAR TANK (base centre
 *  TANK_L, radius TANK_R, TANK_H tall: glass, sugar cubes + golden syrup inside, body owns it) with its round BLOOD SUGAR DIAL
 *  (centre TDIAL_L facing +z, TDIAL_D across = PORTAL 1's inn face: fx_port drawDial, the SAME bezel + layout as the meter); the
 *  CONVEYOR from the tank's spout (CONV_A) to THE BRAIN's plate (CONV_B) (body); THE BRAIN (cast: base centre BRAIN_L, ~1.5 m)
 *  at its dining table (props: BTABLE_L, top BTABLE_Y); the "20 %" PIE sign (props: centre PIE_L on the front wall, radius PIE_R);
 *  the OFFICER (cast: soles OFFICER_L, facing +z) at his CONSOLE (props: CONSOLE_L); the EMERGENCY LEVER (props: floor box base
 *  LEVER_L, the handle's pivot LEVER_PIV, its knob at rest LEVER_KNOB: the officer's screen-right hand grips it from 222 and
 *  pulls it down toward the camera by LEVER_SWING rad); the STRESS hormone SHELF (body: centre SHELF_L on the front wall, the
 *  bottles tip into a funnel) + the PIPES (body: through PIPE_K, out of the room's screen-left wall toward BEAN); the red alarm
 *  lamps (props: SIREN_L). */
export const HQ_FRONT = -3.0, HQ_HW = 4.0, HQ_H = 5.4;
export const TANK_L: V3 = [-2.3, 0, -2.0];
export const TANK_R = 0.75, TANK_H = 3.0;
export const TDIAL_L: V3 = [-2.3, 1.55, -1.2];
export const TDIAL_D = 0.56;
export const CONV_A: V3 = [-1.6, 0.95, -1.7];
export const CONV_B: V3 = [-0.55, 0.95, -1.15];
export const BRAIN_L: V3 = [-0.25, 0, -1.55];
export const BTABLE_L: V3 = [-0.25, 0, -1.05];
export const BTABLE_Y = 0.78;
export const PIE_L: V3 = [0.1, 3.15, -2.94];   // QA B11: 0.2 m screen-right, out of the watermark corner
export const PIE_R = 0.62;
export const OFFICER_L: V3 = [1.35, 0, -1.45];
export const CONSOLE_L: V3 = [1.2, 0, -1.95];
export const LEVER_L: V3 = [2.05, 0, -1.3];
export const LEVER_PIV: V3 = [2.05, 0.55, -1.3];
export const LEVER_KNOB: V3 = [2.05, 1.45, -1.42];
export const LEVER_SWING = 1.0;
export const SHELF_L: V3 = [2.35, 2.55, -2.88];
export const PIPE_K: V3[] = [[2.35, 1.75, -2.8], [2.35, 4.6, -2.8], [-3.9, 4.6, -2.8]];
export const SIREN_L: V3[] = [[-1.0, 3.95, -2.4], [1.02, 3.0, -2.4]];   // QA A4: the screen-right lamp moved off the tipping bottles   // cam pass: dropped on long rods so the panic framing holds them
/** THE LAB (local to LAB; shots 7, 8): a room x +-LAB_HW, ceiling LAB_H, the back wall at z LAB_BACK with a BIG window (blue dusk
 *  sky). The LAB TABLE (base centre LTABLE_L, top LTABLE_Y, LTABLE_W wide, a front panel to the floor hides the seated legs); the
 *  couple SEATED behind it (cast: seat points WIFE_L + HUSB_L, "seat" mode, facing +z); the SCIENTIST standing screen-left (cast: soles
 *  SCI_L); the PIN CUSHION on the table (props: base centre CUSHION_L, a big tomato cushion bristling with big round-headed pins);
 *  the one WARM LAMP over the table (sets: shade centre LAMP_L; lightfx: its pool); the wall BOARD (props: centre BOARD_L on the
 *  back wall, BOARD_W x BOARD_H: the HUNGER gauge (left half) + the PIN COUNTER (right half)). */
export const LAB_HW = 3.5, LAB_H = 3.6, LAB_BACK = -2.7;
export const LTABLE_L: V3 = [0.35, 0, -0.5];
export const LTABLE_Y = 0.74, LTABLE_W = 1.9;
export const WIFE_L: V3 = [0.0, SEAT_Y, -0.95];
export const HUSB_L: V3 = [0.72, SEAT_Y, -0.95];
export const SCI_L: V3 = [-0.95, 0, -0.45];
export const CUSHION_L: V3 = [0.36, LTABLE_Y, -0.3];
export const LAMP_L: V3 = [0.36, 2.35, -0.6];
export const BOARD_L: V3 = [0.36, 2.2, -2.66];
export const BOARD_W = 2.2, BOARD_H = 0.9;
/** the shared palettes: BEAN's eye (= chili EYE_PAL), the DIAL (meter + tank dial: one look), SUGAR (cubes + syrup), STRESS
 *  (the hormone bottles + the pipe flow), the FELT dolls + PINS */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
export const DIAL_PAL = { face: "#fff6e4", bezel: "#c8ccd6", bezelDk: "#7a7e8a", ink: "#241726", fine: "#4ac86a", peck: "#ffc93a", hangry: "#ff3a2a", needle: "#e8241e" };
export const SUGAR_PAL = { cube: "#fffaf0", cubeSh: "#d8d0e0", syrup: "#ffb43a", syrupDk: "#d8781a", glass: "#cfe8ff" };
export const STRESS_PAL = { bottle: "#8a4a2a", label: "#ffe8a0", flow: "#ff7a1a", flowHi: "#ffd23a" };
export const FELT_PAL = { wife: "#ff8ab0", husb: "#6ab0ff", stitch: "#fff4e0", pin: "#e8241e", pinAlt: "#ffd23a", steel: "#d8dce8", cushion: "#e8382e", leaf: "#3aa04a" };

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Ca = at(CAFE), Hq = at(HQ), Lb = at(LAB);
const METERP_W = Ca(...METERP_L), TDIAL_W = Hq(...TDIAL_L);
// RULE 2: every move is a glide (CAMS, >= 18 frames) or the PORTAL, landing before its key word. Key-word frames:
// hangry 11 real 28 science 36 | blood 79 sugar 86 drops 95 | brain 124 panics 132 | hungriest 163 organ 177 have 190 |
// pulls 223 emergency 235 lever 250 | stress 286 hormones 297 | fight 324 (THE PEAK) bear 333 | except 361 no 377 bear 382 |
// slow 414 waiter 422 | NOW 453 (THE TURN) weird 463 | scientists 504 married 527 couples 537 doll 559 partner 574 | pins 612
// | hungrier 650 were 666 | more 698 pins 704 in 718 | snaps 768 today 788 | hand 838 sandwich 849.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- the PORTAL: a push INTO a round face that continues, across the dissolve, at a matching round face in the next place (same
// normalised dolly line in each face's own basis: the two faces sit at the SAME screen position + size on every frame of the
// dissolve). "bounce": push in to kMid at the shot boundary, then move from the inn face to kIn (> kMid = a PULL BACK).
// (nose / blush / chili QA: no flat single-colour frames: the push stops when the dial spans ~100 % of the frame WIDTH: the
// numbers, the coloured zones, the needle + the bezel screws read at the dissolve)
type Basis = { r: V3; u: V3; n: V3 };
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; fm: number; f1: number; kMid: number; kIn: number; bounce: boolean; fov: number; u0: V3; dir: V3; out: Face; inn: Face; aim?: boolean; settle?: number };
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const nrm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** a face basis whose normal points from the face centre c toward the point `from` (the camera rest position) */
const facing = (c: V3, from: V3): Basis => { const n = nrm(sub(from, c)), r = nrm(cross([0, 1, 0], n)); return { r, u: cross(n, r), n }; };
/** a face basis with its normal straight along +z (a dial mounted flat on a wall / stand facing +z) */
const FACE_Z: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };
const inB = (v: V3, b: Basis): V3 => [dot(v, b.r), dot(v, b.u), dot(v, b.n)];
const ofB = (v: V3, b: Basis): V3 => [v[0] * b.r[0] + v[1] * b.u[0] + v[2] * b.n[0], v[0] * b.r[1] + v[1] * b.u[1] + v[2] * b.n[1], v[0] * b.r[2] + v[1] * b.u[2] + v[2] * b.n[2]];
const mkPortal = (f0: number, fm: number, f1: number, kMid: number, kIn: number, bounce: boolean, rest: CK, out: Face, inn: Face): Portal => ({
  f0, fm, f1, kMid, kIn, bounce, fov: rest.fov, out, inn,
  u0: inB([(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w], out.b),
  dir: inB(sub(rest.look, rest.pos), out.b),
});
/** an `aim` portal turns its view axis onto the face centre as it closes in (the same k-curve on both faces, so the dissolve
 *  still matches): the face is CENTRED + fills the frame at the dissolve */
const aimDir = (Q: Portal, k: number): V3 => {
  if (!Q.aim) return Q.dir;
  const w = 1 - smooth((k - 0.16) / (0.75 - 0.16)), L = len(Q.dir), c = nrm(Q.u0).map((x) => -x * L) as V3;
  return mix3(Q.dir, c, w);
};
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side], d = ofB(Q.u0, o.b), v = ofB(aimDir(Q, k), o.b);
  const pos: V3 = [o.c[0] + o.w * k * d[0], o.c[1] + o.w * k * d[1], o.c[2] + o.w * k * d[2]];
  return K(f, pos, [pos[0] + v[0], pos[1] + v[1], pos[2] + v[2]], Q.fov);
};
/** an EXPONENTIAL dolly (constant zoom rate): accelerate INTO the face, then (bounce) move to kIn from the inn face */
const portalK = (Q: Portal, f: number) => {
  if (!Q.bounce) return Math.pow(Q.kMid, Math.pow(clamp01((f - Q.f0) / (Q.f1 - Q.f0)), 3.2));
  if (Q.settle !== undefined) {
    // a SETTLING bounce (chili portal 2): the push arrives (the dial ~100 % of the frame width) BEFORE the dissolve, creeps through
    // it on both sides (a clean dial -> dial hand-over, nothing else in frame), then the pull-back runs from `settle` to f1
    const CR = 0.06;
    if (f <= Q.fm) { const u = clamp01((f - Q.f0) / (Q.fm - Q.f0)); return Math.pow(Q.kMid, (1 - CR) * glide(u / 0.75) + CR * u); }
    const v = clamp01((f - Q.fm) / (Q.f1 - Q.fm)), v0 = (Q.settle - Q.fm) / (Q.f1 - Q.fm);
    const x = clamp01((v - v0) / (1 - v0)), e = x * x * (3 - 2 * x) + 1.4 * (x * x * x - 2 * x * x + x);
    return Q.kMid * Math.pow(Q.kIn / Q.kMid, CR * v + (1 - CR) * e);
  }
  if (f <= Q.fm) { const u = clamp01((f - Q.f0) / (Q.fm - Q.f0)); return Math.pow(Q.kMid, u * u); }
  const v = clamp01((f - Q.fm) / (Q.f1 - Q.fm)); return Q.kMid * Math.pow(Q.kIn / Q.kMid, 1 - Math.pow(1 - v, 3));
};
/** a bounce portal whose inn move lands EXACTLY on the camera position `land` (on the inn face's dolly line) */
const bounceTo = (f0: number, fm: number, f1: number, kMid: number, rest: CK, out: Face, innId: number, innC: V3, innW: number, land: V3): Portal => {
  const P = mkPortal(f0, fm, f1, kMid, 1, true, rest, out, { id: innId, c: innC, w: innW, b: facing(innC, land) });
  return { ...P, kIn: len(sub(land, innC)) / (len(P.u0) * innW) };
};
/** the camera at the end of a portal's inn move (the inn shot's first CAMS key) */
const landed = (Q: Portal, f: number): CK => { const c = portalPose(Q, "inn", Q.kIn, f); return K(f, c.pos, c.look, c.fov); };
// ---- shot 1: the hook (BEAN seated at his table, the empty plate, the HANGRY-METER big beside him, the café behind) ----
const C1hook = (f: number, d = 0) => K(f, Ca(0.36, 1.34 - 0.06 * d, 2.8 - 0.3 * d), Ca(0.27, 1.05, 0.3), 47);   // QA B8: pushed in ~8 %
// ---- shot 2: Brain HQ (the pull-back out of the tank's BLOOD SUGAR dial lands on the tank: dial + cubes + syrup level) ----
const C2LAND_POS = Hq(-1.75, 1.95, 2.8);   // QA C24: 0.2 m back, the tank's finial in frame
const C2_LOOK = Hq(-2.15, 1.45, -1.8), C2_FOV = 46;
const PORTAL1: Portal = { ...bounceTo(54, SHOTS[1].a, 92, 0.215, C1hook(54, 1), { id: 1, c: METERP_W, w: METER_D, b: FACE_Z }, 2, TDIAL_W, TDIAL_D, C2LAND_POS), aim: true, settle: 77 };
const C2tank = (f: number, d = 0) => K(f, [C2LAND_POS[0] + 0.05 * d, C2LAND_POS[1] - 0.04 * d, C2LAND_POS[2] - 0.15 * d], C2_LOOK, C2_FOV);
const C2panic = (f: number, d = 0) => K(f, Hq(1.7, 1.32, 2.08 - 0.1 * d), Hq(1.74, 1.02, -1.45), 46);       // QA B13: the officer BIG (~60 %), framed under the STRESS sign, the lever box whole
// ---- shot 3: THE BRAIN at its table (+ the conveyor arriving + the "20 %" pie above) ----
const C3brain = (f: number, d = 0) => K(f, Hq(-0.3, 1.9, 1.95 - 0.15 * d), Hq(-0.2, 2.02, -1.6), 48);   // QA B11: tilted up, the pie clear of the watermark
// ---- shot 4: the officer + THE EMERGENCY LEVER + the STRESS shelf above ----
const C4lever = (f: number, d = 0) => K(f, Hq(1.72, 1.5, 2.35 - 0.2 * d), Hq(1.98, 1.36, -1.6), 50);   // QA A5 / B10: lower: EMERGENCY above the caption band, the badge out of frame
// QA A4: up onto the STRESS shelf for the pour (glide 262-280), then a pan up + screen-left along the pipe (304-323)
const C4pour = (f: number, d = 0) => K(f, Hq(2.3, 2.4, 2.05 - 0.15 * d), Hq(2.35, 2.55, -2.9), 44);
const C4pipe = (f: number) => K(f, Hq(2.3, 3.05, 2.1), Hq(2.15, 3.42, -2.8), 46);   // pull back + up: the sign whole, the glowing front climbs the pipe + races off screen-left
// ---- shot 5: THE PEAK (the café, hard cut): RAGE BEAN standing, fists up, roaring at screen-left ----
const C5meme = (f: number, d = 0) => K(f, Ca(BEANUP_L[0] - 0.05, 1.12, BEANUP_L[2] + 2.3 - 0.12 * d), Ca(BEANUP_L[0] - 0.1, 1.0, BEANUP_L[2]), 46);
// ---- shot 6: NO BEAR (deadpan: BEAN screen-right, the EMPTY spot screen-left) -> the slow sloth ----
const C6empty = (f: number, d = 0) => K(f, Ca(-0.72, 1.0, 4.0 - 0.08 * d), Ca(-0.74, 0.72, 0.4), 46);   // QA A1 / C23: tighter + lower: BEAN right, the EMPTY spot left
const C6sloth = (f: number, d = 0) => K(f, Ca(0.8, 1.3, 2.4 - 0.12 * d), Ca(-1.85, 0.8, -0.6), 52);       // QA A1 / B16: over BEAN's shoulder (right foreground): the sloth BIG left of centre, inching toward him
// ---- shots 7-8: the LAB: ONE camera timeline (the seamless boundary 644 cannot jump) ----
const C7wide = (f: number, d = 0) => K(f, Lb(0.0, 1.45, 3.5 - 0.3 * d), Lb(0.05, 1.1, -0.8), 48);          // the lab, the window, the lamp, all four
const C7dolls = (f: number, d = 0) => K(f, Lb(0.9, 1.3, 2.4 - 0.08 * d), Lb(0.4, 1.15, -0.8), 46);       // the couple + the dolls + the cushion
const C8pins = (f: number, d = 0) => K(f, Lb(0.36, 1.45, 2.75 - 0.1 * d), Lb(0.36, 1.5, -1.2), 48);
// QA-B #1: pushed IN + DOWN onto the dolls over the table edge (the dolls ~20 % of the frame), the PIN COUNTER still in the top
const C8close = (f: number, d = 0) => K(f, Lb(0.35, 1.08, 1.62 - 0.04 * d), Lb(0.35, 1.17, -1.0), 50);   // the dolls + the PIN COUNTER big        // the couple + the dolls + the BOARD
// ---- shot 9: THE BUTTON (the café at dusk): BEAN + the partner across the table + the meter; the sloth behind ----
const C9two = (f: number, d = 0) => K(f, Ca(0.46, 1.22, 3.6 - 0.15 * d), Ca(0.46, 1.03, 0.3), 48);
const HQCAMS: CK[] = [K(92, C2LAND_POS, C2_LOOK, C2_FOV), C2tank(112, 1), C2panic(128), C2panic(146, 1), C3brain(162), C3brain(203, 1), C4lever(221), C4lever(262, 1), C4pour(280), C4pour(304, 1), C4pipe(323)];
const LABCAMS: CK[] = [C7wide(446), C7wide(558, 1), C7dolls(576), C7dolls(628, 1), C8pins(646), C8pins(676, 1), C8close(694), C8close(739, 1)];
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(54, 1)],
  2: HQCAMS, 3: HQCAMS, 4: HQCAMS,
  5: [C5meme(324), C5meme(361, 1)],
  6: [C6empty(361), C6empty(396, 1), C6sloth(412), C6sloth(446, 1)],
  7: LABCAMS, 8: LABCAMS,
  9: [C9two(739), C9two(830, 1), C9two(900, 1.3)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
/** QA B10/B11: the brain -> lever glide TILTS DOWN first (the "20%" badge leaves through the frame top, never through the
 *  watermark corner), then pans across to the lever (one continuous Hermite ride, eased at both ends) */
const RIDE34: Path = { k: [C3brain(203, 1), K(212, Hq(0.55, 1.6, 2.1), Hq(0.45, 1.2, -1.6), 49), C4lever(221)], rest: [true, true] };
export const RIDE: Record<number, Path[]> = { 3: [RIDE34], 4: [RIDE34] };
/** the portal pushes (used from their f0 / through the inn move) */
const PORTALS: Portal[] = [PORTAL1];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.drops + 2, 0.004], [BEAT.lever, 0.01], [BEAT.cut, 0.02], [852, 0.004]];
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
  if (R === PORTAL1 && id === 2) {
    // once the dissolve is over, the pull-back turns from the dial onto the tank framing (done by 91, lands 92)
    const w = glide((f - 80) / 11);
    c.look = mix3(c.look, C2_LOOK, w); c.fov += (C2_FOV - c.fov) * w;
  }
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
/** the portal faces (props: the meter's dial is crisp from portal 1's f0 - 8; body: the tank dial shows the matching dial through
 *  the dissolve; fx may lay a crisp DIALPORT card over the meter if the prop texture cannot hold 2048 at ~0.1 m) */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = PORTALS.map((p) => ({ f0: p.f0, fm: p.fm, f1: p.f1, out: p.out.id, inn: p.inn.id }));
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
// QA-B #20: the dusk café (shot 9) is SHARPER (the switch hides under napkin 2, shut 736-739)
const DOFK: [number, number][] = [[0, 0.35], [737, 0.35], [738, 0.14], [TOTAL, 0.14]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
void mix3; void landed;
