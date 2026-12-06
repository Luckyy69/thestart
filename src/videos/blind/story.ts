// "Blind Spot" (THERE'S A HOLE IN YOUR VISION RIGHT NOW): Bean Stories short #38, timed to ~/blind-short/voice/words.json (89 words,
// last word "facts." ends 30.71 s = frame 921; voice.wav 30.79 s). TOTAL 960 frames (32.0 s) = voice + ~1.3 s (the button: BEAN + the
// FOLLOW sign, then THE LOOP: the camera slides back into BEAN's POV, the painted patch falls off the street and THE HOLE is back = frame 0).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("There's a hole in your vision... right now."), a personal CHECKABLE
// claim the viewer TESTS RIGHT NOW (THE TEST CARD 126-346: left eye closed, right eye on the cross, phone closer: the dot vanishes, done by
// the viewer's own brain), climbing to ONE twist: you have never seen the hole because the BRAIN COPIES the surroundings and PAINTS OVER
// THE GAP: "So part of what you're looking at right now... is fake."
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 18 frames, eased, never a whip) + HARD CUTS (346 THE
// PEAK in; 368 "blind" the eye; 534 "Now" THE TURN; 570 "You've" the cinema screen; 866 "Follow") + THE TEST CARD (a screen-space
// overlay that slides up over shot 2 110-126 and is LOCKED 126-346) + SEAMLESS changes (84 hook -> close; 669 the screen -> the painter;
// 773 the painter -> THE TWIST) + THE LOOP (959 -> 0).
// 3 LIGHT low sun, long shadows, blue shade, haze: the STREET in the low golden sun (long shadows, blue shade, haze down the street) ->
// INSIDE THE EYE (a warm shaft through the PUPIL window high behind the camera = the light cause, the sensor wall glowing, blue-violet
// shade, haze in the jelly) -> **THE TURN "Now the weird part" (534, hard cut, a STILL camera): in the BRAIN CINEMA the PROJECTIONIST
// throws THE BIG SWITCH (CLACK 540): the warm house sconces die and THE PROJECTOR bangs on: a cool blue-white beam through the haze, the
// screen lights up, the house turns blue (look house -> proj 540-552). Cause (switch + projector) + effect (beam, screen, blue house)
// in ONE frame** -> the cinema under the projector (7-9) -> the street (10, the hook's light = the loop).
// 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: HARD CUT in at 346 (right after "gone." ends 345.96): BEAN close-up,
// his LEFT eye (screen-right) SQUEEZED shut, his RIGHT eye (screen-left) BULGING HUGE, jaw DROPPED, both hands on his cheeks; held to
// the HARD CUT OUT at 368 ("blind": it never fades).
// Facts (SCRIPT.md): every eye has a blind spot = the OPTIC DISC, where the optic nerve + vessels leave the eye: NO photoreceptors (no
// rods, no cones); ~12-15 deg temporal to fixation, ~5 x 7 deg (Kandel ch. 22; Purves ch. 11). Mariotte 1660 (the cross-and-dot test).
// FILLING-IN: the brain fills the gap with the surrounding colour / pattern (Ramachandran 1992; Komatsu 2006); with two eyes open each
// eye also covers the other's blind spot. "cable" = the optic nerve, "light sensors" = rods + cones, "paints over" = filling-in.
// Every character GENERIC: no real people, no likenesses, no logos, no brands (a generic storybook street, a generic cinema; the FOLLOW
// sign is a generic pill). Watermark + captions on (Blind.tsx). World units metres. PLACES:
//   STREET (0,0,0)       A SUNNY STORYBOOK TOWN STREET in the low golden sun (shots 1-2 hook + close, 4 THE PEAK, 10 FOLLOW + the loop).
//                        BEAN stands on the pavement at BEAN_L. In the hook he faces -z (down the street: the POV), from 54 on he faces +x
//                        (the side / front cameras sit at +x). THE HOLE floats at his arm's reach (HOLE_L, a touch to the RIGHT of his
//                        line of sight: a right eye's blind spot is temporal). The striped AWNING (the painter's stripes) on the right.
//   EYE (1000,0,0)       INSIDE BEAN'S EYE: THE BACK WALL = the retina as a STADIUM of tiny light-sensor beans (rods + cones holding little
//                        light-catching dishes), lit by the low sun through the PUPIL window high behind the camera; THE PATCH = a round
//                        bare area with NO sensors round THE PLUG (the eye's cable socket = the optic disc) (shot 5).
//   CINEMA (2000,0,0)    THE BRAIN CINEMA: a VERTICAL 9:16 SCREEN (the brain shows you a phone-shaped movie), red seats, the crew in
//                        the front row, the PROJECTION BOOTH at the back (projectionist + THE BIG SWITCH + the projector, the eye's cable
//                        plugged into its back), THE PAINTER's rolling scaffold in front of the screen (shots 6-9).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 960;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1536000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const STREET: V3 = [0, 0, 0];
export const EYE: V3 = [1000, 0, 0];
export const CINEMA: V3 = [2000, 0, 0];

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the street, BEAN's POV, then the orbit to his side) ----
  theres: 0,      // frame 0 = the SCROLL-STOPPER: BEAN's POV down a sunny street, a ragged black HOLE floating in mid-view, his finger
                  //   touching its rim: it WOBBLES like jelly (contact on frame 0: the loop's approach is 948-959)
  hole: 12,       // "a HOLE": his finger pokes INTO the hole (10-16): the fingertip VANISHES into the black (gag), pulls out with a "plop" (18-22)
  vision: 28,     // "in your VISION...": the hand drops out of frame (24-32); the camera ORBITS out of his head to his side (30-54)
  right: 54,      // "RIGHT NOW (61).": side-on: BEAN + the hole; he TURNS to the lens (50-58) and POINTS AT THE VIEWER (56-63, held to 76)
  now: 61,
  // ---- shot 2 CLOSE YOUR LEFT EYE (seamless at 84) ----
  close: 84,      // "CLOSE your LEFT (98) EYE (105).": the glide in to BEAN facing the lens (74-94); he SLAPS his LEFT hand over his LEFT
  left: 98,       //   eye (screen-right) pirate-style: the hand rises (90-97: anticipation), SLAP (99: impact, cheek squash 99-103), a cheeky
  eye: 105,       //   one-eyed grin + a head bob (101-112: follow-through)
  cardIn: 110,    // THE TEST CARD slides up over the frame 110-122 (overshoot) -> 126 (settled = LOCKED); the street + BEAN stay under it
  // ---- shot 3 THE TEST (126-346: the overlay ONLY, perfectly still) ----
  locked: 126,    // the card is still from here; "Stare at the CROSS (143)... and slowly bring your PHONE CLOSER (200). Watch the DOT (251).
  stare: 129,     //   It's GONE (332)." NOTHING on the card changes until the hard cut at 346 (the dot is NEVER faded by us)
  cross: 143,
  closer: 200,
  dot: 251,
  gone: 332,
  // ---- shot 4 THE PEAK (HARD CUT 346 in, 368 out) ----
  peak: 346,      // the first frame after "gone." (ends 345.96): THE MEME (rule 4); "That's your..." (355-366) over it; a 2nd BOING at 357
  // ---- shot 5 INSIDE THE EYE (HARD CUT 368) ----
  blind: 368,     // "BLIND SPOT (376).": a still frame on THE PATCH: the bare round area in the sensor stadium, THE PLUG in it, the
  spot: 376,      //   "BLIND SPOT" sign (its bulbs light 368-372)
  where: 403,     // "It's where your eye's CABLE (423) PLUGS IN (433)...": the glide to THE PLUG (392-414); the plug is LOOSE (jiggling,
  cable: 423,     //   little sparks, 400-427); the FIXER bean winds up (427-432) and KICKS it home on "plugs" (433: CHUNK, follow-through:
  plugs: 433,     //   the cable wobbles, he dusts his hands 440-452)
  not: 475,       // "and there's NOT a single LIGHT SENSOR (494-511) there.": the glide back to THE WALL (456-474): thousands of sensor
  sensor: 502,    //   beans holding up their dishes in the pupil light, the bare PATCH round the plug; on "not" the fixer SHRUGS (475-485) and
                  //   holds up the "NO SENSORS" sign (482-492 up, held); the nearest sensor beans peek at the patch (490-505)
  // ---- shot 6 THE TURN (HARD CUT 534: the brain cinema; a STILL camera) ----
  turn: 534,      // "NOW the WEIRD (542) PART (550).": the PROJECTIONIST grabs THE BIG SWITCH (534-536), throws it (536-540: CLACK 540): the
  clack: 540,     //   house sconces die (540-548), THE PROJECTOR bangs on (540-544 frame pairs, then steady): the beam + the screen + the blue
  weird: 542,     //   house (LOOK_RAMPS house -> proj 540-552); the crew in the front row turn to the screen (546-556)
  // ---- shot 7 YOUR WHOLE LIFE (HARD CUT 570: the screen) ----
  youve: 570,     // "You've had this HOLE (589) your WHOLE LIFE (603-621)...": the vertical screen shows BEAN's VIEW through his life, three
  life: 610,      //   slides (baby 540-596, kid 597-626, today 627-668): each new slide shows THE HOLE for a blink and THE PAINTER's hand darts
  never: 637,     //   in from the screen's edge and slaps a patch on it (597-605, 627-634: faster the 2nd time); "and NEVER SEEN IT (644-658)."
  seen: 644,      //   lands still: the crew in the front row munch popcorn, oblivious (no early painter reveal: only his hand + brush)
  // ---- shot 8 THE PAINTER (seamless 669: the glide to the screen's hole + the painter on his scaffold) ----
  brain: 675,     // "Your BRAIN COPIES (684) whatever's AROUND (705) it...": the raw street slide (THE HOLE open) + THE PAINTER rolls in on his
  copies: 684,    //   scaffold (664-680); the EYEDROPPER: he sucks up the AWNING STRIPES (686-694) and the SKY (699-707) beside the hole (the
  around: 705,    //   dropper's glass fills with stripes / blue), squirts them on his palette + mixes (708-726)
  paints: 734,    // "and PAINTS OVER the GAP (752).": big brush strokes paint across the hole 734-760 (the stripes + sky continue PERFECTLY),
  gap: 752,       //   drips run + he flicks one away (748-756); a proud brush FLOURISH + a "chef's kiss" (760-770), a sparkle on the patch
  // ---- shot 9 THE TWIST (seamless 773) ----
  so: 773,        // "So part of what YOU'RE LOOKING AT RIGHT NOW (793-829)...": the painter rolls OUT of frame (773-790); the camera pulls back +
  looking: 798,   //   centres until THE SCREEN FILLS THE FRAME (773-800) = YOUR VIEW (the street, like frame 0); held still
  fake: 841,      // "is FAKE.": the patch's corner PEELS like a sticker (830-842: the black hole shows under it); the painter's head + arm
                  //   lean in from the frame's right edge (842-846), FREEZE, caught (846-856: eyes to the lens, a sweat drop), SMOOTH it back
                  //   (850-858), a sheepish grin (857+) + out (860-866)
  // ---- shot 10 FOLLOW + THE LOOP (HARD CUT 866: the street) ----
  follow: 866,    // "FOLLOW for more weird body FACTS (906).": BEAN holds up the FOLLOW sign (866-878: a dip, up, a bounce, held); behind him a
  facts: 906,     //   neat square PATCH floats where the hole was (a background gag); wink (912-922); THE LOOP: he tucks the sign away (930-938),
  loop: 936,      //   turns back to the street (934-944); the patch peels + falls (936-952): THE HOLE is back; the camera orbits back into his
  end: 960,       //   POV (936-960: the REVERSE of the hook's orbit); his hand rises to the rim (948-960) = frame 0
} as const;

export const FLASHES: number[] = [BEAT.peak]; // the MEME punch (one decaying flash, no strobe)

export type Look = "street" | "meme" | "eye" | "house" | "proj";
export type Place = "street" | "eye" | "cinema";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 84, look: "street", place: "street", light: "golden" },    // THE HOOK: "There's a hole in your vision... right now." (0-70)
  { id: 2, a: 84, b: 126, look: "street", place: "street", light: "golden" },  // CLOSE (seamless; the card slides over it 110-126): "Close your left eye." (84-115)
  { id: 3, a: 126, b: 346, look: "street", place: "street", light: "golden" }, // THE TEST: the OVERLAY only (TC): "Stare at the cross... It's gone." (129-346)
  { id: 4, a: 346, b: 368, look: "meme", place: "street", light: "golden" },   // THE PEAK (HARD CUT in + out): "That's your..." (355-366)
  { id: 5, a: 368, b: 534, look: "eye", place: "eye", light: "golden" },       // INSIDE THE EYE (HARD CUT): "blind spot. It's where your eye's cable plugs in... and there's not a single light sensor there." (368-522)
  { id: 6, a: 534, b: 570, look: "house", place: "cinema", light: "golden" },  // THE TURN (HARD CUT; house -> proj 540-552): "Now the weird part." (534-561)
  { id: 7, a: 570, b: 669, look: "proj", place: "cinema", light: "golden" },   // YOUR WHOLE LIFE (HARD CUT): "You've had this hole your whole life... and never seen it." (570-658)
  { id: 8, a: 669, b: 773, look: "proj", place: "cinema", light: "golden" },   // THE PAINTER (seamless): "Your brain copies whatever's around it... and paints over the gap." (669-763)
  { id: 9, a: 773, b: 866, look: "proj", place: "cinema", light: "golden" },   // THE TWIST (seamless): "So part of what you're looking at right now... is fake." (773-854)
  { id: 10, a: 866, b: 960, look: "street", place: "street", light: "golden" }, // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (866-921)
];
/** dissolve lengths (frames) INTO shot id. None in this short (the test card is a screen-space overlay: TC) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["house", "proj", 540, 552, "cinema"],       // THE TURN "Now the weird part": the switch: the sconces die, the PROJECTOR bangs on
];
/** shots that share another shot's (frozen) sun: the street (2, 3, 4, 10 share the hook's: THE LOOP needs 959 -> 0 seamless), the cinema
 *  under the projector (7, 8, 9 share THE TURN's 6: its ramp lands on the proj sun) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1, 10: 1, 7: 6, 8: 6, 9: 6 };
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

// ---------------- THE TEST CARD (screen space; ov_testcard.tsx draws it; Blind.tsx composes it) ----------------
/** THE TEST CARD, in FINAL-OUTPUT pixels (1440 x 2560; the overlay's SVG viewBox is 0 0 1440 2560, so these are exact at every scale).
 *  A full-frame OPAQUE overlay: a calm, static dark BACKDROP band top (y < card[1]: the watermark sits on it) + bottom (y > card[3]:
 *  the captions sit on it), and between them THE CARD: a uniform, evenly lit warm off-white sheet running EDGE TO EDGE horizontally
 *  (its rounded corners just off-screen: nothing but plain card within `clear` px of the dot), a bold black CROSS centred at `cross`
 *  (arm length crossLen, stroke crossW) and a solid black DOT centred at `dot` (diameter dotD): 1100 px apart (~5.3 cm on a phone: the
 *  dot vanishes at ~20 cm with the LEFT eye closed + the RIGHT eye on the cross). y in the upper-middle: clear of the platforms' lower-
 *  right button rail. NOTHING else within `clear` px of the dot: the hint texts live in TC_HINTS' boxes (none crosses the clear circle;
 *  none in the watermark corner). keys = the slide-up: [frame, y offset px] (eased between): it starts fully below the frame (110),
 *  overshoots 24 px up (122) and SETTLES at 126 = `locked`; from `locked` to `f1` the overlay is PIXEL-IDENTICAL on every frame (no
 *  drift, no breathing, no grain, no light change: the 3D world is NOT visible). f1 = the hard cut to THE PEAK. The dot is NEVER faded,
 *  moved or removed by us: the viewer's own brain makes it vanish. */
export const TC = {
  f0: 110, locked: 126, f1: 346, w: 1440, h: 2560,
  card: [0, 330, 1440, 2130] as [number, number, number, number], radius: 56,
  cross: [170, 1050] as [number, number], crossLen: 110, crossW: 22,
  dot: [1270, 1050] as [number, number], dotD: 95, clear: 350,
  keys: [[110, 2560], [122, -24], [126, 0]] as [number, number][],
  paper: "#f7f0e1", ink: "#14101a", backdrop: "#23324f", backdropDk: "#16203a",
};
/** the hint texts' boxes (final-output px, [x0, y0, x1, y1]) + their text (readable, spelled right; icons DRAWN, never typed emoji):
 *  "eye" = a drawn CLOSED-eye icon + "LEFT EYE CLOSED" (top of the card, centred); "stare" = "STARE HERE" under the cross; "closer" = a
 *  drawn phone + "MOVE YOUR PHONE CLOSER" with a double arrow (low on the card); "bean" = a small static drawing of BEAN with his hand
 *  over his LEFT eye (bottom-left of the card). All static from `locked`. */
export const TC_HINTS: Record<"eye" | "stare" | "closer" | "bean", { box: [number, number, number, number]; text: string }> = {
  eye: { box: [300, 440, 1140, 600], text: "LEFT EYE CLOSED" },
  stare: { box: [40, 1150, 560, 1290], text: "STARE HERE" },
  closer: { box: [120, 1830, 1100, 1990], text: "MOVE YOUR PHONE CLOSER" },
  bean: { box: [60, 1420, 440, 1800], text: "" },
};
/** the overlay at global frame f: on (drawn), y = its slide offset (px, + = down), locked (126 .. f1: pixel-identical) */
export const tcAt = (f: number): { on: boolean; y: number; locked: boolean } => {
  if (f < TC.f0 || f >= TC.f1) return { on: false, y: TC.h, locked: false };
  if (f >= TC.locked) return { on: true, y: 0, locked: true };
  return { on: true, y: keys(f, TC.keys)[0], locked: false };
};
/** which 3D layers Blind.tsx draws at global frame f. During THE TEST (locked .. f1) the opaque card covers everything, so the base layer
 *  renders THE PEAK's first frame (shot 4 at frame f1) UNDER it (`fr` = a frozen frame, `hidden` = fully covered): it keeps the one WebGL
 *  canvas warm (no cold-tab lighting on the hard cut at 346) and never shows. */
export const layersAt = (f: number): { id: number; alpha: number; fr?: number; hidden?: boolean }[] => {
  if (f >= TC.locked && f < TC.f1) return [{ id: 4, alpha: 1, fr: TC.f1, hidden: true }];
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** ONE timeline per run of seamless shots (their state is a function of the global time t; nothing may change across the seams 83/84,
 *  668/669, 772/773 except continuous motion): the hook + close 1-2 (inHook), the cinema screen 7-9 (inScreen). THE LOOP: shot 10's last
 *  frame (959) flows into frame 0: endAt at 960 == hookAt at 0 (the camera, BEAN's hand, the hole, the light). */
export const inHook = (id: number) => id === 1 || id === 2;
export const inScreen = (id: number) => id >= 7 && id <= 9;
export const inCinema = (id: number) => id >= 6 && id <= 9;
export const inStreet = (id: number) => SHOTS[id - 1].place === "street";
export const inEye = (id: number) => id === 5;

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE HOOK + CLOSE (shots 1-2, ONE timeline, global t; local to STREET). pov (1 while the camera is in / beside BEAN's head 0-36: cast draws ONLY
 *  the POV hand card, never his head / body; < 0.5 from 37 (THE HOOK ORBIT has the lens 0.3 m clear, his body off-frame left): the body
 *  enters through the LEFT frame edge 38-42, never through the lens), poke (0..1
 *  the RIGHT index's reach to the hole's rim: 1 = touching on frame 0, a small anticipation pull-back to 0.7 2-11, never leaving the frame), dip (0..1 the fingertip pushed
 *  INTO the hole 10-15, held, out 18-22: the tip is hidden inside the black (body masks it; cast draws the finger cut at the rim)),
 *  handDown (0..1 the POV hand drops out of the frame bottom 24-32), wob (the hole's jelly wobble amplitude 0..1: impacts at 0, 12 (in)
 *  and 20 (the "plop" out)), wph (continuous wobble phase, cycles), turn (0..1 BEAN turns from the hole to the lens 50-58), point (0..1 he
 *  POINTS AT THE VIEWER (his index at the lens, foreshortened) 56-63, held, down 76-84), look (0..1 his eyes to the lens 52-56), slapUp
 *  (0..1 the LEFT hand rises toward his LEFT eye 90-97: anticipation), slap (0/1 the hand ON the eye from 99: held under the card),
 *  squash (0..1 the impact cheek squash 99-104), grin (0..1 a cheeky one-eyed pirate grin 101-108, held), bob (the follow-through head
 *  bob from 99, damped; units of ~1 cm). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { pov: 0, poke: 0, dip: 0, handDown: 0, wob: 0, wph: 0, turn: 0, point: 0, look: 0, slapUp: 0, slap: 0, squash: 0, grin: 0, bob: 0 };
  if (!inHook(id)) return Z;
  return {
    ...Z, pov: 1 - ramp(t, T(35), T(4)), poke: 1 - 0.3 * pulse(t, T(2), T(5), T(1), T(4)), dip: pulse(t, T(10), T(5), T(3), T(4)),
    handDown: ramp(t, T(24), T(8)), wob: Math.min(1, wob(f, 0) + wob(f, 12, 0.7) + wob(f, 20, 1)), wph: f / 7,
    turn: ramp(t, T(50), T(8)), point: ramp(t, T(56), T(7)) * (1 - ramp(t, T(76), T(8))), look: ramp(t, T(52), T(4)),
    slapUp: ramp(t, T(90), T(7)), slap: f >= 99 ? 1 : 0, squash: pulse(t, T(99), T(1), T(1), T(3)), grin: ramp(t, T(101), T(7)),
    bob: f >= 99 ? Math.sin((f - 99) * 0.9) * wob(f, 99, 1, 4) : 0,
  };
};
/** shot 4 THE PEAK (BEAN close-up in the street): meme (1 for the whole shot: a STEP at 346 = the first frame; ends at the hard cut 368:
 *  never fades), squeeze (1: his LEFT eye (screen-right) squeezed SHUT, crinkled), bulge (his RIGHT eye (screen-left) HUGE: 1 = huge;
 *  a pop on the cut (1.15 -> 1) and a second BOING at 357 (1.2 -> 1)), jaw (0.85 at the cut -> 1 by 350: dropped to his chest, a cartoon
 *  tongue), cheeks (1: both hands on his cheeks, squashing them in a little), shake (frame-PAIR -1/+1 a tiny head tremble), sweat (0/1 on
 *  4-frame steps: two sweat drops flying off). His head OUTLINE stays intact. Cartoon only, generic. */
export const memeAt = (id: number, t: number) => {
  if (id !== 4) return { meme: 0, squeeze: 0, bulge: 0, jaw: 0, cheeks: 0, shake: 0, sweat: 0 };
  const f = t * FPS;
  return {
    meme: 1, squeeze: 1, bulge: 1 + 0.15 * wob(f, 346, 1, 2) + 0.2 * wob(f, 357, 1, 3), jaw: 0.85 + 0.15 * ramp(t, T(346), T(4)), cheeks: 1,
    shake: pair(f), sweat: Math.floor(f / 4) % 2,
  };
};
/** shot 5 INSIDE THE EYE (local to EYE). sign (0..1 the "BLIND SPOT" sign's bulbs light up 368-372, held), loose (0..1 THE PLUG is loose:
 *  it jiggles + sparks 400-432, 0 once kicked home), jig (frame-PAIR -1/+1 its jiggle while loose), windUp (0..1 the FIXER's wind-up
 *  427-432), kick (0..1 the kick 432-434, back by 441), home (0..1 the plug slammed home 433-435: CHUNK), cableWob (the cable's damped
 *  wobble after the CHUNK, -1..1), dust (0..1 he dusts off his hands 440-452), shrug (0..1 the fixer's big SHRUG 475-485, held), sign2
 *  (0..1 he holds up the "NO SENSORS" sign 482-492, held), peek (0..1 the sensor beans at the patch's edge lean + peek in 490-505, held),
 *  dph (continuous phase of the sensor crowd's little dish wobbles: every bean its own phase; never a strobe). */
export const eyeAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, loose: 0, jig: 0, windUp: 0, kick: 0, home: 0, cableWob: 0, dust: 0, shrug: 0, sign2: 0, peek: 0, dph: 0 };
  if (!inEye(id)) return Z;
  const loose = ramp(t, T(400), T(5)) * (f < 433 ? 1 : 0);
  return {
    ...Z, sign: ramp(t, T(368), T(4)), loose, jig: loose > 0 ? pair(f) : 0, windUp: ramp(t, T(427), T(5)) * (1 - ramp(t, T(432), T(2))),
    kick: pulse(t, T(432), T(2), T(2), T(5)), home: f >= 433 ? ramp(t, T(433), T(2)) : 0, cableWob: f >= 433 ? Math.sin((f - 433) * 0.8) * wob(f, 433, 1, 6) : 0,
    dust: pulse(t, T(440), T(3), T(6), T(3)), shrug: ramp(t, T(475), T(10)), sign2: ramp(t, T(482), T(10)), peek: ramp(t, T(490), T(15)), dph: f / 40,
  };
};
/** THE BRAIN CINEMA (shots 6-9, local to CINEMA). grab (0..1 the projectionist grabs THE BIG SWITCH 534-536), sw (0..1 the switch THROWN
 *  536-540 (eased; CLACK at 540), a little overshoot 542), house (1 -> 0 the warm house sconces die 540-548), proj (0..1 THE PROJECTOR: off
 *  534-540; bangs on 540-544 on frame PAIRS, then steady; 1 in 7-9), crewTurn (0..1 the crew in the front row turn to the screen 546-556),
 *  slide (which picture the screen shows: 0 = blank (before 540), 1 = "baby" (540-596), 2 = "kid" (597-626), 3 = "today" (627-668), 4 =
 *  "street" (669+: THE HOOK's street view, its HOLE open = the raw feed)), slideK (1 on the 2 frames of a slide change: a projector-shutter
 *  blink, never a strobe), holeK (0..1 how open THE HOLE is in the screen picture: on each life slide it shows for a blink at the change
 *  (597-602, 627-631) until the painter's hand slaps the patch on; slide 4: open from 669 until the paint covers it), paint (0..1 THE PAINT
 *  covering the hole 734-760: body masks the hole by this), drip (0..1 the drips run 748-758), peel (0..1 the patch's corner PEELS 830-842,
 *  smoothed back to 0 850-858), munch (continuous popcorn phase for the crew). */
/** (QA-B fix 11) the life slides' SLAP frames (the painter's hand slaps the patch on the open hole: body + fx + cast key off these) */
export const LIFE_SLAP: [number, number] = [602, 632];
export const cinemaAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { grab: 0, sw: 0, house: 1, proj: 0, crewTurn: 0, slide: 0, slideK: 0, holeK: 0, paint: 0, drip: 0, peel: 0, munch: 0 };
  if (!inCinema(id)) return Z;
  const flick = f >= 540 && f < 544 ? (Math.floor((f - 540) / 2) % 2 ? 0.5 : 1) : f >= 544 ? 1 : 0;
  const slide = f < 540 ? 0 : f < 597 ? 1 : f < 627 ? 2 : f < 669 ? 3 : 4;
  const chg = [540, 597, 627].find((c) => f >= c && f < c + 2);
  // (QA-B fix 11) the hole stays OPEN 3-4 clear frames after the shutter blink (597-598 / 627-628) until the SLAP (LIFE_SLAP 602 / 632)
  const lifeHole = (f >= 597 && f < LIFE_SLAP[0] ? 1 : 0) + (f >= 627 && f < LIFE_SLAP[1] ? 1 : 0);
  return {
    ...Z, grab: ramp(t, T(534), T(2)), sw: keys(f, [[536, 0], [540, 1], [542, 1.06], [545, 1]])[0], house: 1 - ramp(t, T(540), T(8)), proj: id === 6 ? flick : 1,
    crewTurn: ramp(t, T(546), T(10)), slide, slideK: chg !== undefined ? 1 : 0, holeK: slide === 4 ? 1 : lifeHole, paint: ramp(t, T(734), T(26)),
    drip: pulse(t, T(748), T(3), T(4), T(3)), peel: ramp(t, T(830), T(12)) * (1 - ramp(t, T(850), T(8))), munch: f / 9,
  };
};
/** THE PAINTER (shots 7-9, local to CINEMA; his soles = painterSoles). In 7 only his ARM + brush dart in from the screen's right edge on
 *  the slide changes (hand 0..1: 597-606 + 627-634, faster); in 8 he ROLLS IN on his scaffold (roll 664-680), dropper (0..1 the big
 *  EYEDROPPER up 682-686), suck (0..1 he squeezes the bulb + the glass fills: 686-697 the STRIPES, 699-710 the SKY: `sample` 1 / 2 says
 *  which), mix (0..1 squirts on the palette + mixes 708-726), brush (0..1 the big brush up 726-732), stroke (continuous stroke phase
 *  734-760: 4 strokes, each a swipe with anticipation + follow-through), flick (0..1 he flicks a drip away 752-757), flourish (0..1 the
 *  proud twirl + kiss 760-771); in 9 the scaffold rolls OUT of frame (roll -> 0 773-790), he LEANS back IN from the frame's right edge
 *  (lean 842-846, back out 860-866), caught (0..1 FROZEN, eyes to the lens, sweat 846-856), smooth (continuous: two swipes 850-858),
 *  grin (0..1 sheepish 857-861). */
export const painterAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { hand: 0, roll: 0, dropper: 0, suck: 0, sample: 0, mix: 0, brush: 0, stroke: 0, flick: 0, flourish: 0, lean: 0, caught: 0, smooth: 0, grin: 0 };
  if (!inScreen(id)) return Z;
  return {
    // (QA-B fix 11) the hand darts in to land the SLAP on LIFE_SLAP (602 / 632), holds, darts out
    ...Z, hand: pulse(t, T(598), T(4), T(2), T(3)) + pulse(t, T(628), T(4), T(2), T(3)), roll: ramp(t, T(664), T(16)) * (1 - ramp(t, T(773), T(17))),
    dropper: ramp(t, T(682), T(4)) * (1 - ramp(t, T(724), T(4))), suck: pulse(t, T(686), T(4), T(4), T(3)) + pulse(t, T(699), T(4), T(4), T(3)),
    sample: f < 697 ? 1 : 2, mix: pulse(t, T(708), T(4), T(10), T(4)), brush: ramp(t, T(726), T(6)), stroke: f >= 734 && f < 760 ? (f - 734) / 6.5 : 0,
    flick: pulse(t, T(752), T(2), T(1), T(2)), flourish: pulse(t, T(760), T(4), T(4), T(3)),
    lean: ramp(t, T(842), T(4)) * (1 - ramp(t, T(860), T(6))), caught: ramp(t, T(846), T(2)) * (1 - ramp(t, T(856), T(4))), smooth: f >= 850 && f < 858 ? (f - 850) / 4 : 0,
    grin: ramp(t, T(857), T(4)),
  };
};
/** shot 10 FOLLOW + THE LOOP (local to STREET). sign (0..1 BEAN holds up the FOLLOW sign: a dip 866-868 (anticipation), up 868-874, a
 *  bounce 874-878, held), wink (0..1 a wink + grin 912-922, held), tuck (0..1 he tucks the sign under his arm 930-938), turnBack (0..1 he
 *  turns back to face down the street (-z) = the hook's facing 934-944), patchPeel (0..1 the floating patch's corner lifts 936-940),
 *  patchFall (0..1 it falls + flutters down out of frame 940-952: THE HOLE is open again from 942), reach (0..1 his RIGHT hand rises to the
 *  hole's rim 948-960 = hookAt.poke at frame 0), pov (0..1: his body card is off from 951, when THE LOOP ORBIT has carried him out through the
 *  LEFT frame edge; the camera reaches his head ~953). THE LOOP rule: at frame 960 every value equals hookAt at frame 0. */
export const endAt = (id: number, t: number) => {
  const Z = { sign: 0, wink: 0, tuck: 0, turnBack: 0, patchPeel: 0, patchFall: 0, reach: 0, pov: 0 };
  if (id !== 10) return Z;
  return {
    ...Z, sign: keys(t * FPS, [[866, 0], [868, -0.08], [874, 1.06], [878, 1]])[0], wink: ramp(t, T(912), T(10)), tuck: ramp(t, T(930), T(8)),
    // (QA-B fix A2) the reach starts once THE LOOP ARC has the lens back at his head (950): the hand rises from below the frame edge
    // (monotonic, eased) to the rim at 960 = frame 0; his body card is off from 948 (his head left the frame through the left edge by 944)
    turnBack: ramp(t, T(934), T(10)), patchPeel: ramp(t, T(936), T(4)), patchFall: ramp(t, T(940), T(12)), reach: ramp(t, T(950), T(10)), pov: ramp(t, T(946), T(4)),
  };
};

// ---------------- contract points (local to their place) ----------------
/** THE STREET (local to STREET; shots 1-4, 10). Ground y PAVE_Y. BEAN's soles BEAN_L; his eye BEAN_EYE_L (the POV camera's position);
 *  THE HOLE floats at HOLE_L (centre, its face toward +z (his eye); radius HOLE_R: a ragged inked blot with a slow jelly wobble), a touch
 *  right of his line of sight. The street runs along -z (STREET_HW = the half-width between the house fronts); the shop with THE STRIPED
 *  AWNING on the right (AWNING_L: its stripes are what the painter copies), the low sun down the street ahead-left. The floating PATCH of
 *  shot 10 = a painted square over HOLE_L (same centre). The hook's side camera + the meme + follow cameras sit at +x (BEAN faces +x
 *  from 54 on). */
export const PAVE_Y = 0;
export const STREET_HW = 4.0;
export const BEAN_L: V3 = [0, PAVE_Y, 0];
export const BEAN_EYE_L: V3 = [0, 1.36, 0];
export const HOLE_L: V3 = [0.0, 1.24, -0.78];
export const HOLE_R = 0.13; // (cam pass) a touch LOW-LEFT of his line of sight + smaller: the POV shows THE STRIPED AWNING up-right of the hole
export const AWNING_L: V3 = [3.0, 2.6, -5.0];
/** INSIDE THE EYE (local to EYE; shot 5). THE BACK WALL = the retina: a big concave STADIUM wall facing +z (its face near RET_Z, curving
 *  toward the camera at the sides), tier ledges of sensor beans from TIER_Y0 up in steps of TIER_DY; THE PATCH = a round bare disc
 *  (centre OPTIC_L, radius PATCH_R: NO sensor bean inside it, no dish) with THE PLUG at its centre (PLUG_L: a big round socket plate,
 *  the fat plug head with grip ribs sticking out PLUG_OUT toward +z, the CABLE (the optic nerve: a thick braided pink-cream cable) running
 *  OUT through the wall behind it; the sensor beans' little wires run across the wall into the plug). The "BLIND SPOT" sign above the
 *  plug inside the patch (BSSIGN_L, w x h); the FIXER (a maintenance bean) stands on the service LEDGE at the patch's bottom (FIXER_L
 *  soles). THE PUPIL window = the light source high behind the cameras (PUPIL_L). The vitreous jelly fills the camera space (haze). */
export const RET_Z = -6.0;
export const TIER_Y0 = 0.6, TIER_DY = 0.42;
export const OPTIC_L: V3 = [1.6, 2.5, -5.9];
export const PATCH_R = 1.15;
export const PLUG_L: V3 = [1.6, 2.4, -5.85];
export const PLUG_OUT = 0.45;
export const BSSIGN_L: V3 = [1.6, 3.25, -5.78];
export const BSSIGN_W = 1.5, BSSIGN_H = 0.42;
export const LEDGE_Y = 1.45;
export const FIXER_L: V3 = [1.05, LEDGE_Y, -5.55];
export const PUPIL_L: V3 = [-2.5, 6.0, 6.0];
/** THE BRAIN CINEMA (local to CINEMA; shots 6-9). Hall x +-CN_HW, ceiling CN_H, the screen wall at SCREEN_Z, the back wall CN_BACK.
 *  THE SCREEN: a VERTICAL 9:16 movie screen (SCREEN_C = its centre, SCREEN_W x SCREEN_H, in a gilded frame + curtains): its picture is a
 *  canvas in SCREEN UV (u 0..1 left -> right, v 0..1 TOP -> bottom: screenPt), THE HOLE in the picture at HOLE_UV (radius HOLE_UVR of
 *  the WIDTH: where it sits in the hook's POV); the picture's STRIPES (the awning) right of the hole, the SKY above it. The front row
 *  SEATS (ROW1_Z; the crew sit at CREW_X); THE PROJECTION BOOTH high in the back wall (BOOTH_Y floor), THE PROJECTOR's lens PROJ_L, the
 *  projectionist (PROJECTIONIST_L soles) and THE BIG SWITCH on the booth wall (SWITCH_L: its pivot); THE EYE CABLE arrives into the
 *  projector's back. THE PAINTER's rolling scaffold (its deck PAINT_DECK_Y, in front of the screen at PAINT_Z; painterSoles(id, t)). */
export const CN_HW = 5.0, CN_H = 7.5, CN_BACK = 6.0;
export const SCREEN_Z = -7.4;
export const SCREEN_W = 3.0, SCREEN_H = 5.3333;
export const SCREEN_C: V3 = [0, 3.4, SCREEN_Z];
export const HOLE_UV: [number, number] = [0.56, 0.44];
export const HOLE_UVR = 0.09;
export const ROW1_Z = -2.2;
export const CREW_X = [-0.55, 0.55];
export const BOOTH_Y = 3.6;
export const PROJ_L: V3 = [-1.2, 4.55, 5.5];
export const PROJECTIONIST_L: V3 = [-2.0, BOOTH_Y, 5.55]; // (QA-B fix 7) beside the (bigger) switch plate, no longer hidden behind it // (cam pass) = cast PROJECTIONIST_AT: his arm reaches the grip through the throw
export const SWITCH_L: V3 = [-2.7, 4.72, 5.37]; // (QA-B fix 7) raised: the bigger lever's thrown handle stays above the window sill // (cam pass) the plate's backing sits flush on sets' post face (z 5.40)
export const PAINT_DECK_Y = 2.35, PAINT_Z = -6.85;
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** a point of THE SCREEN's picture (world): u 0..1 left -> right, v 0..1 TOP -> bottom; dz = metres in front of the screen surface */
export const screenPt = (u: number, v: number, dz = 0): V3 =>
  at(CINEMA, SCREEN_C[0] + (u - 0.5) * SCREEN_W, SCREEN_C[1] + (0.5 - v) * SCREEN_H, SCREEN_C[2] + dz);
/** the hole's centre on the screen (world) */
export const SCREEN_HOLE: V3 = screenPt(HOLE_UV[0], HOLE_UV[1], 0);
/** the hole's radius on the picture in V units (HOLE_UVR is in WIDTH units) */
export const HOLE_UVR_V = (HOLE_UVR * SCREEN_W) / SCREEN_H;
/** THE PAINTER's sample points on the picture (UV): the awning STRIPES right of the hole + the SKY above it (the eyedropper's tip
 *  touches these 686-697 / 699-710) */
export const SAMPLE_UV = { stripes: [0.75, 0.47] as [number, number], sky: [0.52, 0.25] as [number, number] };
/** THE PATCH on the picture (UV): a soft-cornered square over the hole (half-size PATCH_UVH in WIDTH units) that the paint becomes; its
 *  TOP-RIGHT corner (PEEL_UV) is the one that peels in THE TWIST (830-842) + gets smoothed back (850-858) */
export const PATCH_UVH = HOLE_UVR * 1.3;
export const PEEL_UV: [number, number] = [HOLE_UV[0] + PATCH_UVH, HOLE_UV[1] - (PATCH_UVH * SCREEN_W) / SCREEN_H];
/** the BRUSH TIP on the picture (UV) at (id, t) during THE PAINT (734-760; null outside): 4 overlapping strokes across the hole, top ->
 *  bottom, each left -> right (eased: a slow start + a fast swipe); body's paint mask covers EXACTLY what the tip has passed (paint = the
 *  stripes + sky continued); cast puts the brush's tip here (screenPt(u, v, 0.02)) */
export const strokeUV = (id: number, t: number): [number, number] | null => {
  const f = t * FPS;
  if (id !== 8 || f < 734 || f >= 760) return null;
  const s = (f - 734) / 6.5, i = Math.min(3, Math.floor(s)), u = smooth(s - i), dir = i % 2 ? -1 : 1;
  // (cam pass) BOUSTROPHEDON: even strokes left -> right, odd right -> left, the brush stepping DOWN to the next swath in each stroke's
  // last 25 % (no 1-frame jump back to the left edge); body_screen strokeSwath() draws the same swaths
  const vi = i + (i < 3 ? smooth((s - i - 0.75) / 0.25) : 0);
  return [HOLE_UV[0] + dir * (u * 2 - 1) * HOLE_UVR * 1.35, HOLE_UV[1] + (-0.75 + 0.5 * vi) * HOLE_UVR_V];
};
/** THE PAINTER's soles (world) at (id, t): on his rolling scaffold deck, right of the hole (he reaches LEFT to it); before 664 + after
 *  790 the scaffold is parked off to the right, out of every frame; in 9 he LEANS back in (cast leans his upper body; the soles stay) */
export const painterSoles = (id: number, t: number): V3 => {
  const P = painterAt(id, t), x = 0.95 + 2.4 * (1 - P.roll);
  return at(CINEMA, x, PAINT_DECK_Y, PAINT_Z);
};
/** BEAN's RIGHT fingertip in the POV (world; shots 1-2 while pov > 0, and 10 while reach > 0): on the hole's rim at poke 1, out of the
 *  frame (below + right) at 0; dip pushes it 6 cm INTO the hole along -z (body hides it there). At 960 (shot 10) == at 0 (shot 1). */
export const pokeTip = (id: number, t: number): V3 => {
  const H = hookAt(id, t), E = endAt(id, t), k = id === 10 ? E.reach : clamp01(H.poke) * (1 - H.handDown), d = id === 10 ? 0 : H.dip;
  const rim: V3 = at(STREET, HOLE_L[0] - 0.09, HOLE_L[1] - 0.08, HOLE_L[2] + 0.01);
  // (QA-B fix A2) THE LOOP's reach rises from far below the frame edge (straight up into the view, monotonic on screen); the hook's own
  // pull-back + drop keep their path. Both meet at the rim (k 1): 960 == 0.
  if (id === 10) { const j = 1 - k; return [rim[0] + 0.1 * j, rim[1] - 0.75 * j, rim[2] + 0.06 * j]; }
  return [rim[0] + 0.22 * (1 - k), rim[1] - 0.35 * (1 - k), rim[2] + 0.12 * (1 - k) - 0.06 * d];
};

/** the shared palettes: BEAN's eye (= the house EYE_PAL), the butterfly / weight / crew kits' (compat for the copied kits), and THE BLIND
 *  SPOT things (BS_PAL: the hole, the street, the sensors, the plug, the cinema, the screen, the paint + patch, the signs, the badge) */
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
export const BS_PAL = {
  hole: "#0a0810", holeRim: "#241726", holeSheen: "#3a3450", awningA: "#e0303a", awningB: "#fff4dc", sky: "#8ac0f0", skyHi: "#c8e4ff",
  plaster: "#f2c890", shade: "#5a6ab8", cobble: "#c8a080",
  retina: "#f4a088", retinaDk: "#c86a6a", vessel: "#d8404a", rod: "#7a6ad8", coneR: "#ff6a5a", coneG: "#5ad06a", coneB: "#5a8aff",
  dish: "#f4f0e8", plug: "#f4e8d8", plugDk: "#b8a090", cable: "#f0b8b0", cableDk: "#c07a7a", spark: "#fff2a8", fixer: "#ffb02a",
  velvet: "#c8243a", velvetDk: "#7a1024", gold: "#e8b84a", seat: "#a81830", screen: "#f8f4ea", beam: "#d8ecff", sconce: "#ffd27a",
  smock: "#f4f0e8", beret: "#2a2a6a", paintRed: "#e0303a", paintBlue: "#6aaee8", palette: "#d8a868", patch: "#f8f0e0",
  sign: "#fff4dc", signInk: "#241726", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726",
};

// ---------------- camera (FIRST PASS: rough; the cam pass frames every shot after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const St = (x: number, y: number, z: number): V3 => at(STREET, x, y, z), Ey = (x: number, y: number, z: number): V3 => at(EYE, x, y, z);
const Cn = (x: number, y: number, z: number): V3 => at(CINEMA, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// theres 0 hole 12 vision 28 | right 54 now 61 | close 84 (SEAMLESS) left 98 eye 105 | (CARD 110-126, LOCKED 126-346) stare 129 cross 143
// closer 200 dot 251 gone 332 | (HARD CUT 346 THE PEAK) thats 355 | blind 368 (HARD CUT) spot 376 | cable 423 plugs 433 | not 475 single
// 484 sensor 502 | now 534 (HARD CUT, THE TURN) weird 542 part 550 | youve 570 (HARD CUT) hole 589 life 610 never 637 seen 644 | brain 675
// (SEAMLESS 669) copies 684 around 705 | paints 734 gap 752 | so 773 (SEAMLESS) looking 798 right 810 now 816 | fake 841 | follow 866
// (HARD CUT) facts 906 | THE LOOP 936-960 -> frame 0.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shots 1-2: THE HOOK + CLOSE (ONE camera timeline, seamless at 84): BEAN's POV (the hole big in mid-frame, his finger at its rim),
// the ORBIT out of his head round the hole to his side (30-54: side-on, BEAN screen-left, the hole screen-right), the push in to BEAN
// facing the lens (74-94) for the pirate slap ----
/** THE POV key: frame 0 AND THE LOOP's landing (shot 10 ends exactly here at 960) */
const C1pov = (f: number, d = 0) => K(f, St(-0.01, 1.36, 0.03 - 0.015 * d), St(0.24, 1.39, -1.55), 62);
// (QA fix B7) pulled back + aimed lower / between BEAN + the hole: BEAN whole (hair ~0.15, soles ~0.82 of the frame height: the caption
// sits under them, x ~0.33), the hole right (~0.8); the old key (C1sideL) stays for THE LOOP's orbit (shot 10, second fixer's range)
const C1side = (f: number, d = 0) => K(f, St(2.75, 1.12, 0.72 - 0.03 * d), St(0.0, 0.86, -0.27), 50);
const C1sideL = (f: number, d = 0) => K(f, St(2.6, 1.42, 0.55 - 0.03 * d), St(0.02, 1.2, -0.4), 50);
// THE ORBIT keys (cam pass): out of his head forward-right (his head drops BEHIND-LEFT of the lens: his body card is hidden until hookAt.pov
// < 0.5 at 36, when the camera is ~0.45 m clear), round the hole to his side (his body ENTERS through the LEFT frame edge 38-46). THE LOOP
// flies the same keys in reverse (936-960: he LEAVES through the left edge by 946; endAt.pov hides him from 949).
const C1out = (f: number) => K(f, St(0.42, 1.37, -0.12), St(0.0, 1.24, -0.85), 60);
const C1mid = (f: number) => K(f, St(1.6, 1.4, 0.0), St(0.02, 1.22, -0.5), 54);
const C2front = (f: number, d = 0) => K(f, St(1.45, 1.38, 0.12 - 0.02 * d), St(0.0, 1.29, -0.05), 52); // (QA fix B9) a touch wider: the slap elbow + wind-up hand in frame
// ---- shot 3: THE TEST (the overlay covers the frame; the camera is irrelevant: it holds C2front) ----
// ---- shot 4: THE PEAK (BEAN's head BIG (>= 40 % of the frame height), both hands on his cheeks in frame, the street behind) ----
const C4meme = (f: number, d = 0) => K(f, St(1.48, 1.36, 0.03 - 0.015 * d), St(0.0, 1.28, 0.0), 48); // (QA) both hands inside the frame (head still > 50 %)
// ---- shot 5: INSIDE THE EYE: C5spot (still on THE PATCH + sign + plug, "blind spot" 368-387), the glide to C5plug (392-414: the plug +
// the fixer big, "cable plugs in" 423-453), the glide back to C5wall (456-474: the WHOLE stadium + the bare patch + the fixer's NO
// SENSORS sign, "not a single light sensor" 475-522) ----
const C5spot = (f: number, d = 0) => K(f, Ey(1.5, 2.5, -2.5 - 0.05 * d), Ey(1.5, 2.5, -5.9), 54); // (QA fix B15) the whole fixer inside
// (QA fix A3) C5plug is SIDE-ON (~55 deg off the wall normal): the plug sticks out in PROFILE (its travel home reads), the fixer jump-kicks
// it from the left (screen-left of its face), the socket + wall on the right
const C5plug = (f: number, d = 0) => K(f, Ey(3.15, 2.3, -3.3 - 0.03 * d), Ey(1.2, 2.15, -5.5), 44);
const C5wall = (f: number, d = 0) => K(f, Ey(1.05, 2.45, -2.3 - 0.06 * d), Ey(1.4, 2.25, -5.85), 56);
// ---- shot 6: THE TURN (a STILL, low frame from the front of the hall looking back + up at THE BOOTH: the projectionist + THE BIG SWITCH +
// the projector lens at the top, the beam coming down toward the lens, the crew's heads in the front row below, lit by the screen) ----
// (QA-B fixes 7 + 9) pulled back + wider: BOTH crew whole in the front row (no shoulder / hand on the frame edges), the booth window with the
// projectionist + THE BIG SWITCH (bigger, raised in the window) + the projector port upper right: cause + effect in one still frame
const C6turn = (f: number, d = 0) => K(f, Cn(0.35, 1.0, -6.2 - 0.03 * d), Cn(-1.0, 3.2, 5.4), 60);
// ---- shots 7-9: THE SCREEN (ONE camera timeline): C7screen (the vertical screen + the crew's heads in the front row, 570-662), the glide
// to C8paint (662-682: the hole + the painter on his scaffold), C9full (773-800: the screen's picture FILLS the frame (its frame just
// outside the edges) = YOUR VIEW, held to 866) ----
const C7screen = (f: number, d = 0) => K(f, Cn(0, 2.2, 0.6 - 0.08 * d), Cn(0, 2.27, SCREEN_Z), 56);
const C8paint = (f: number, d = 0) => K(f, Cn(0.75, 3.75, -3.6 - 0.05 * d), Cn(0.45, 3.8, SCREEN_Z), 44);
const C9full = (f: number, d = 0) => K(f, Cn(0, 3.4, SCREEN_Z + (SCREEN_H * 0.985) / (2 * Math.tan((44 * Math.PI) / 360)) - 0.02 * d), Cn(0, 3.4, SCREEN_Z), 44);
// ---- shot 10: FOLLOW (BEAN facing the lens holding up the FOLLOW sign, the floating patch behind him) + THE LOOP: the orbit back into his
// head (936-960: C10follow -> C1pov at 960 = frame 0) ----
// (QA-B fix 16) pulled back + panned right: BEAN whole on the left, the raised FOLLOW sign, and the floating patch WHOLE on the right
const C10follow = (f: number, d = 0) => K(f, St(2.75, 1.3, 0.05 - 0.05 * d), St(0.0, 1.22, -0.33), 50);
export const CAMS: Record<number, CK[]> = {
  1: [C1pov(0), C1pov(26, 1), C1side(54), C1side(74, 1), C2front(94), C2front(126, 1)],
  2: [C1pov(0), C1pov(26, 1), C1side(54), C1side(74, 1), C2front(94), C2front(126, 1)],
  3: [C2front(126, 1), C2front(346, 1)],
  4: [C4meme(346), C4meme(368, 1)],
  5: [C5spot(368), C5spot(392, 1), C5plug(414), C5plug(456, 1), C5wall(474), C5wall(534, 1)],
  6: [C6turn(534), C6turn(570, 1)],
  7: [C7screen(570), C7screen(662, 1), C8paint(682), C8paint(773, 1), C9full(800), C9full(866, 1)],
  8: [C7screen(570), C7screen(662, 1), C8paint(682), C8paint(773, 1), C9full(800), C9full(866, 1)],
  9: [C7screen(570), C7screen(662, 1), C8paint(682), C8paint(773, 1), C9full(800), C9full(866, 1)],
  10: [C10follow(866), C10follow(932, 1), C1pov(960)], // (QA-B fix A3) 932-960 = loopArc (camAt)
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]): THE HOOK ORBIT 26-54 and THE LOOP 936-960
 *  (the same keys reversed): true arcs round the hole; BEAN's body leaves / enters through the LEFT frame edge, never the lens. */
// (QA-B fix A3) the old keyed LOOP_ORBIT (C10follow 936 -> C1mid 946 -> C1out 954 -> C1pov 960) packed ~90 deg of yaw into 946-954 (a whip):
// replaced by loopArc (the hook's true arc flown backwards, 932-960; see arcCam)
export const RIDE: Record<number, Path[]> = {};
void C1sideL; void C1mid; void C1out;
/** (QA fix B6) THE HOOK ORBIT 26-54 as a TRUE ARC round THE HOLE (no whip: the yaw turns ~75 deg over 28 frames, eased, peak ~6 deg /
 *  frame): the lens leaves his head out to the right (position eased over 26-46) while it keeps THE HOLE in frame (aimed with an offset
 *  that slides from C1pov's to C1side's, + a small right-turn bump 28-52 so his card, switched on at 37, is still wholly off the LEFT
 *  edge); BEAN then slides in through the left frame edge (~41-48) and lands whole at C1side (54). Pure function of f; endpoints = the
 *  keys C1pov(26, 1) + C1side(54) exactly (zero speed at both ends, like the neighbouring holds). */
const HOOK_ARC = { f0: 26, f1: 54, posF: 20, bump: (8 * Math.PI) / 180, b0: 28, bd: 22, pivot: HOLE_L };
/** (QA-B fix A3) THE LOOP ORBIT 932-960 = THE HOOK ARC flown BACKWARDS (the same pivot, the same eased arc, the same right-turn bump):
 *  local arc time s = 960 - f, from C1pov(960) (s 0 = frame 0's camera) out to C10follow(932, 1) (s 28). The yaw is spread over all 28
 *  frames (glide: zero speed at both ends, no whip), and BEAN's body leaves through the LEFT frame edge exactly as it enters in the hook. */
const LOOP_ARC = { f0: 932, f1: 960 };
const hookArc = (f: number): Cam => arcCam(C1pov(HOOK_ARC.f0, 1), C1side(HOOK_ARC.f1), f - HOOK_ARC.f0);
const loopArc = (f: number): Cam => arcCam(C1pov(LOOP_ARC.f1), C10follow(LOOP_ARC.f0, 1), LOOP_ARC.f1 - f);
/** the arc from A0 (the POV end) to A1 (the side end) at local arc time s (0 .. HOOK_ARC.f1 - HOOK_ARC.f0) */
const arcCam = (A0: CK, A1: CK, s: number): Cam => {
  const PV = at(STREET, ...HOOK_ARC.pivot), T = HOOK_ARC.f1 - HOOK_ARC.f0, sb = HOOK_ARC.b0 - HOOK_ARC.f0;
  const yawOf = (v: V3) => Math.atan2(v[0], -v[2]), pitOf = (v: V3) => Math.asin(v[1] / (len(v) || 1));
  const pol = (P: V3) => { const d = sub(P, PV); return { a: Math.atan2(d[0], d[2]), r: Math.hypot(d[0], d[2]), y: P[1] }; };
  const off = (k: CK) => { const F = sub(k.look, k.pos), H = sub(PV, k.pos); return [yawOf(F) - yawOf(H), pitOf(F) - pitOf(H)]; };
  const s0 = pol(A0.pos), s1 = pol(A1.pos), o0 = off(A0), o1 = off(A1);
  const u = glide(s / T), up = glide(s / HOOK_ARC.posF);
  const a = s0.a + (s1.a - s0.a) * up, r = Math.exp(Math.log(s0.r) + (Math.log(s1.r) - Math.log(s0.r)) * up), y = s0.y + (s1.y - s0.y) * up;
  const pos: V3 = [PV[0] + r * Math.sin(a), y, PV[2] + r * Math.cos(a)];
  const H = sub(PV, pos), bump = HOOK_ARC.bump * Math.sin(Math.PI * clamp01((s - sb) / HOOK_ARC.bd)) ** 2;
  const yw = yawOf(H) + o0[0] + (o1[0] - o0[0]) * u + bump, pt = pitOf(H) + o0[1] + (o1[1] - o0[1]) * u;
  const ld = len(sub(A0.look, A0.pos)) + (len(sub(A1.look, A1.pos)) - len(sub(A0.look, A0.pos))) * u; // the look distance (= the lens focus)
  const look: V3 = [pos[0] + ld * Math.sin(yw) * Math.cos(pt), pos[1] + ld * Math.sin(pt), pos[2] - ld * Math.cos(yw) * Math.cos(pt)];
  return { pos, look, fov: A0.fov + (A1.fov - A0.fov) * u, roll: 0 };
};
/** camera shakes: [frame, amplitude] (the meme punch, the plug CHUNK, the switch CLACK). NEVER inside the test (126-346). */
const KICKS: [number, number][] = [[BEAT.peak, 0.012], [433, 0.004], [540, 0.004]];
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
  const c: Cam = inHook(id) && f > HOOK_ARC.f0 && f < HOOK_ARC.f1 ? hookArc(f) : id === 10 && f > LOOP_ARC.f0 && f < LOOP_ARC.f1 ? loopArc(f) : Q ? pathAt(Q, f) : camKey(CAMS[id], f);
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
// (QA-B fix 17) no lens blur on FOLLOW (866-932: the wall behind BEAN SHARP); it eases back during THE LOOP ARC so 959 == 0
const DOFK: [number, number][] = [[0, 0.3], [865, 0.3], [866, 0], [932, 0], [956, 0.3], [TOTAL, 0.3]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
