// "Blood Falls Down" (why you see stars when you stand up too fast): Bean Stories short #23, timed to
// ~/headrush-short/voice/words.json (110 words, voice "Liam", last word "toilet." ends 37.06 s = frame 1112; voice.wav
// 37.1 s). TOTAL 1155 frames (38.5 s) = voice + ~1.4 s (the button: BEAN on his couch at dusk tries the squeeze).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Stand up too fast, and your blood falls down.
// Seriously."), climbs to ONE twist: fighter pilots get it so badly they BLACK OUT, so they train to squeeze their whole
// body "like they're stuck on the toilet". 2 CAMERA very few cuts: travel, LAND, then the key word is said while still;
// continuous glides + RIDEs + portal transitions. 3 LIGHT low sun, long shadows, blue shade, haze; the light CHANGES when
// the story turns (the cool high-altitude SKY BLUE on "Now the weird part", 883). 4 FACES one feeling per line; BEAN's
// MEME face ONLY at the peak: ONE hard cut (480, back into the living room), meme fully on 488 ("Whoa... head rush!"
// 489-535), his vision greying out + sparkly (visionAt -> Headrush.tsx filter + fx_vision overlay).
// Facts (SCRIPT.md): on standing, gravity shifts ~0.5-1 L of blood into the legs + belly; venous return and cardiac output
// drop, blood pressure + brain perfusion dip for a few seconds (initial orthostatic hypotension; Wieling et al. 2007).
// Vision greys first. Baroreceptors (pressure sensors) in the carotid arteries of the NECK + the aortic arch detect the
// drop; the baroreflex raises the heart rate + constricts the vessels within seconds. Fighter pilots under high +Gz:
// greyout -> blackout (G-LOC); anti-G suits + the anti-G straining manoeuvre (tense legs, abs, glutes + forced breathing
// against a closed airway: "like on the toilet").
// Watermark + captions on (Headrush.tsx). World units metres. PLACES (each its own world offset):
//   ROOM  (0,0,0)     the asleep/door LIVING ROOM (sets_room.ts) at GOLDEN HOUR (shots 1, 3) and at DUSK (shot 6). The SOFA
//                    against the back wall (x -1..1, z -1.95..-1.15, seat y 0.42), the window + blinds behind-left, the TV
//                    front-right (TV_L / TV_N). Shot 1: BEAN sits on the SOFA gaming (BEAN_SOFA_L), springs UP (BEAN_UP_L,
//                    standing on the rug); the round X-RAY circle over his belly + thighs (XRAY_L: portal 0 out face).
//                    Shot 3: standing at BEAN_UP_L, wobbling; the neck X-RAY circle (XRAY2_L: portal 1 out face).
//                    Shot 6: back on the sofa (BEAN_SOFA_L), his face at FACE6_L (portal 3 in face). Cameras z 0.4..2.4.
//   BODY  (2000,0,0)  INSIDE BEAN: the BODY CITY, one tall dollhouse-cutaway PLUMBING TOWER (shots 2 + 4), stacked bottom ->
//                    top, open front (cameras at z +1..+3.2 looking -z), back walls z ~ -2.4:
//                      y 0     the LEG POOL: a municipal water park "LEGS" (POOL: basin x -1.7..1.7, z -2.1..-0.5, water
//                              y -0.12), the round life-ring sign "LEGS" on the back wall (RING_L: portal 0 in face), the
//                              WATER SLIDE coming down from the heart deck at the left (slideAt), a "1 LITER" level gauge
//                      y 0..5.4 the VEIN PIPES (VEIN_X, z VEIN_Z): two fat return pipes from the pool's right end up to the
//                              heart's inlet (squeeze rings: "veins tighten")
//                      y 4.8   the HEART PUMP-HOUSE deck: the heart-shaped PUMP (HEART_L) with a big CRANK (CRANK_L), the
//                              heart WORKER cranking (WORKER_L), the "RETURNS" inlet (INLET_L) + a BPM dial
//                      y 9.0   the NECK: a narrow nightclub entrance: the velvet-rope GATE (GATE_L), the two BOUNCERS
//                              (BOUNCER_L: the pressure sensors), the round PRESSURE GAUGE (GAUGE_L: portal 1 in face)
//                      y 0.2..13.2 the TUBE ELEVATOR (TUBE_X, TUBE_Z, TUBE_R): a clear pneumatic tube up the left side
//                      y 13.0  BRAIN HQ (asleep's switchboard room reused, no dome): the OPERATOR (OPERATOR_L) at the jack
//                              panel with the EYES plug (PLUG_L), the BATTERY gauge (BATT_L), the big EYES screen showing
//                              what BEAN sees (EYES_L, EYES_W x EYES_H: portal 2 out face)
//                    The red-cell guys (cast) ride slideAt / veinAt / tubeAt and crowd the pool.
//   SKY   (4000,0,0)  THE TURN (shot 5): high above a golden-blue sea of clouds at low sun. A GENERIC cartoon fighter JET
//                    (no insignia, no real type) fixed at the origin flying toward -z (nose JET.nose, tail JET.tail); the
//                    clouds stream past (+z) under it. The PILOT (a BEAN-style bean in a generic helmet + mask) sits at
//                    PILOT_L facing -z (his face PILOT_FACE_L: portal 3 out face); the HUD glass in front of him (HUD_L,
//                    facing +z toward him: portal 2 in face); the canopy over him. Cameras: his POV through the HUD, a
//                    wide off the left wing, and in FRONT of the cockpit looking back (+z) at his face.
import { W } from "./words";
export { W, WF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1155;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const ROOM: V3 = [0, 0, 0];
export const BODY: V3 = [2000, 0, 0];
export const SKY: V3 = [4000, 0, 0];

/** named beat FRAMES (audio cues + key gags). All derived from W: never hard-code seconds elsewhere. */
export const BEAT = {
  jump: 3,                           // 3-13 "Stand up": BEAN SPRINGS off the couch ("SNACK TIME!" bubble), lands standing 14
  land: 14,                          // he lands on the rug, standing (whoosh ends)
  xray: fr(W.blood) - 6,             // 31-40 the round X-RAY circle opens over his belly + thighs
  slide: fr(W.blood),                // 37: "blood falls down": inside the x-ray the red-cell guys go WHEEE down a slide into his legs
  seriously: fr(W.seriously),        // 82: "Seriously.": BEAN, still grinning, a first tiny twinkle by his head; portal 0 (96-130)
  liter: fr(W.liter),                // 135: landed in the LEG POOL: the "1 LITER" gauge (the pool filling)
  legs: fr(W.legs),                  // 169: "drops into your legs": a cannonball crowd SPLASH
  heart: fr(W.heart),                // 198: the HEART pump-house: the worker cranks ("keeps pumping" 205-235)
  less: fr(W.less),                  // 247: "less comes back": the RETURNS inlet dribbles, an empty conveyor
  brain: fr(W.brain),                // 289: BRAIN HQ: the battery gauge drains to LOW ("runs low" 299-320)
  first: fr(W.first),                // 347: "the first thing it cuts?": the operator's hand hovers over the panel, picks the EYES plug
  vision: fr(W.vision),              // 389: YANK: the EYES plug comes out
  grey: fr(W.grey),                  // 438: the EYES screen goes GREY + SPARKLY (LOOK body -> dim 428-466)
  cut: 480,                          // 480: THE ONE HARD CUT: back in the room, BEAN standing, his vision greying out + sparkly
  peakFace: fr(W.whoa) - 1,          // 488: THE PEAK: the MEME face fully on ("Whoa... head rush!" 489-535)
  rush: fr(W.rush),                  // 519: "rush!": the wobble's biggest lean
  clear: 535,                        // 535-548 the grey + sparkles clear; the neck X-RAY circle opens (540); portal 1 (538-572)
  bouncers: fr(W.bouncers),          // 567: landed on the neck's PRESSURE GAUGE; pull back: the two BOUNCERS at the velvet rope
  sensors: fr(W.pressure),           // 601: "Pressure sensors": they flash their badges ("PRESSURE SENSOR")
  drop: fr(W.drop),                  // 652: "feel the drop": the gauge needle DROPS, the bouncers' eyes snap to it
  squeeze: fr(W.squeeze),            // 676: "SQUEEZE!": a bouncer yells into a megaphone down the shaft (LOOK body -> turbo 672-680)
  turbo: fr(W.heart2),               // 709: "heart speeds up": the pump goes TURBO, the worker cranks like mad, BPM 140
  veins: fr(W.veins),                // 745: "veins tighten": the vein pipes squeeze like toothpaste tubes (rings clamp)
  shoot: fr(W.blood2),               // 781: "blood shoots back up": the TUBE ELEVATOR launches the red-cell guys up (RIDE 781-830)
  few: fr(W.few),                    // 841: "few seconds": BRAIN HQ: the EYES plug back in, lights on, a stopwatch "3 SEC" (turbo -> body 836-852)
  portal2: 866,                      // 866-900 push INTO the EYES screen -> (dissolve 873-887) -> the jet's HUD
  turn: fr(W.now),                   // 883: THE TURN "Now the weird part": the cool high SKY (look sky)
  pilots: fr(W.fighter),             // 927: wide: the generic jet over the cloud sea, the pilot
  pull: fr(W.get),                   // 947: the jet pulls a hard turn: G meter 1 -> 9, the pilot's face sags (bank + roll)
  black: fr(W.black),                // 979: "black out": the frame greys + closes to BLACK (979-998), reopens (998-1010)
  train: fr(W.train),                // 1016: "train to squeeze": the pilot TENSES, red-faced
  whole: fr(W.whole),                // 1042: "whole body": squeeze lines on legs + belly + arms
  toilet: fr(W.like),                // 1076-1112 "like they're stuck on the toilet": the classic strain face + the (tasteful) toilet gag
  portal3: 1104,                     // 1104-1132 push INTO the pilot's straining face -> (dissolve 1111-1125) -> BEAN's straining face
  rise: 1130,                        // 1130-1142 BEAN (dusk, on the couch, mid-squeeze) slowly STANDS UP ... no stars
  ok: 1142,                          // 1142: a tiny proud grin + thumbs-up; hold to 1155
} as const;

export const FLASHES: number[] = [BEAT.peakFace]; // the MEME punch (one decaying flash, no strobe)

export type Look = "room" | "body" | "dim" | "peak" | "turbo" | "sky" | "dusk";
export type Place = "room" | "body" | "sky";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 118, look: "room", place: "room", light: "golden" },     // HOOK (golden living room): BEAN on the couch gaming SPRINGS UP "Stand up too fast" (0-27, "SNACK TIME!"); "and your blood falls down" (28-75): the X-RAY circle over his belly + thighs: the red-cell guys go WHEEE down a slide into his legs; "Seriously." (82); PORTAL 0: push into the x-ray circle
  { id: 2, a: 118, b: 480, look: "body", place: "body", light: "golden" },   // THE BODY CITY (one continuous tower): out of the "LEGS" life ring: "Up to a liter of it drops into your legs" (121-185) the LEG POOL; up to the HEART pump-house "Your heart keeps pumping... but less comes back" (192-275); up to BRAIN HQ "So your brain runs low" (279-320) battery LOW; "And the first thing it cuts? Your vision." (338-410) the EYES plug YANKED; "Everything goes grey and sparkly" (419-470) the EYES screen (LOOK body -> dim)
  { id: 3, a: 480, b: 556, look: "room", place: "room", light: "day" },      // THE PEAK (ONE HARD CUT, the room): BEAN standing, wobbling, his vision grey + sparkly: "Whoa... head rush!" (489-535) MEME (LOOK room -> peak -> room); the grey clears; PORTAL 1: push into the neck x-ray circle
  { id: 4, a: 556, b: 880, look: "body", place: "body", light: "golden" },   // THE BOUNCERS (the body city again): out of the neck's PRESSURE GAUGE: "But you have bouncers in your neck. Pressure sensors." (554-630); "They feel the drop and yell: SQUEEZE!" (635-700, LOOK body -> turbo); down: "Your heart speeds up" (703-735) TURBO; "your veins tighten" (739-768); "and the blood shoots back up" (771-828) the TUBE ELEVATOR RIDE up; "All in a few seconds." (829-870) BRAIN HQ back on (LOOK turbo -> body); PORTAL 2: push into the EYES screen
  { id: 5, a: 880, b: 1118, look: "sky", place: "sky", light: "golden" },    // THE TURN (the cool high sky): out of the jet's HUD: "Now the weird part." (883-905); "Fighter pilots get this so badly" (927-975) the jet pulls hard, 9 G, the pilot's face sags; "they black out" (975-1000) the frame closes to black; "So they train to squeeze their whole body" (1007-1070) the strain; "like they're stuck on the toilet" (1076-1112) the gag; PORTAL 3: push into the pilot's straining face
  { id: 6, a: 1118, b: 1155, look: "dusk", place: "room", light: "golden" }, // THE BUTTON (the living room at dusk): out of BEAN's own straining face: he is on the couch trying the squeeze; he stands up slowly (1130-1142): no stars; a proud thumbs-up; hold
];
/** dissolve lengths (frames) INTO shot id. 3 = the hard cut (no entry). */
export const XFADE: Record<number, number> = { 2: 12, 4: 14, 5: 14, 6: 14 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["body", "dim", 428, 466, "body"],           // "grey and sparkly": the body city's warm light drains to a dim, grey, low-battery blue
  ["room", "peak", 484, 489, "room"],          // "Whoa... head rush!": the pop-art MEME light
  ["peak", "room", 536, 548, "room"],          // ... back to the golden room as his vision clears
  ["body", "turbo", 672, 680, "body"],         // "SQUEEZE!": the hot red ALARM / turbo light (warning beacons spin: lightfx)
  ["turbo", "body", 836, 852, "body"],         // "few seconds": everything back to normal, warm
];
/** shots that share another shot's (frozen) sun so a cut / continuous camera never sees the sun jump */
export const SUN_FROM: Record<number, number> = { 3: 1, 4: 2, 6: 1 };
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

/** shot 1 the hook (the golden room): jump (0..1 BEAN springs off the couch: 0 seated at BEAN_SOFA_L, 1 standing at
 *  BEAN_UP_L), air (0..1 pulse: airborne), snack (0..1 the "SNACK TIME!" bubble), xray (0..1 the round X-RAY circle opens
 *  EXACTLY on XRAY_L = the portal 0 out face), slide (0..1 inside the x-ray: the red-cell guys slide from his chest down
 *  into his legs: WHEEE), twinkle (0..1 pulse on "Seriously": one tiny star by his head, a foreshadow) */
export const hookAt = (id: number, t: number) => (id === 1 ? {
  jump: ramp(t, T(BEAT.jump), T(BEAT.land - BEAT.jump)), air: pulse(t, T(BEAT.jump + 1), T(3), T(4), T(3)),
  snack: pulse(t, T(5), T(5), T(26), T(6)), xray: ramp(t, T(BEAT.xray), T(9)),
  slide: clamp01((t - W.blood) / (W.down + 0.55 - W.blood)), twinkle: pulse(t, W.seriously - 0.05, 0.12, 0.3, 0.3),
} : { jump: 0, air: 0, snack: 0, xray: 0, slide: 0, twinkle: 0 });
/** shot 2 the body city: pool (0..1 the leg pool fills: the "1 LITER" gauge rises), splash (0..1 pulse: the cannonball
 *  crowd splash on "legs"), crank (the heart crank's angle in turns: steady), ret (0..1 "less comes back": the RETURNS inlet
 *  flow fades to a dribble: flow = 1 - 0.75 ret), batt (1..0.2 BRAIN HQ's battery), reach (0..1 the operator's hand goes to
 *  the EYES plug), plug (0..1 the plug YANKED out on "vision"), grey (0..1 the EYES screen goes grey + sparkly) */
export const bodyAt = (id: number, t: number) => (id === 2 ? {
  pool: ramp(t, W.liter - 0.25, W.legs + 0.6 - W.liter), splash: pulse(t, W.legs - 0.05, 0.08, 0.25, 0.35),
  crank: t * 0.9, ret: ramp(t, W.but - 0.1, W.back + 0.3 - W.but), batt: 1 - 0.8 * ramp(t, W.brain - 0.2, W.low + 0.5 - W.brain),
  reach: ramp(t, W.first - 0.2, 0.45), plug: ramp(t, W.vision - 0.08, 0.12), grey: ramp(t, W.grey - 0.3, W.sparkly + 0.5 - W.grey),
} : { pool: id === 4 ? 1 : 0, splash: 0, crank: id === 4 ? neckAt(id, t).crank : 0, ret: 0, batt: id === 4 ? 0.2 + 0.8 * neckAt(id, t).relit : 1, reach: 0, plug: id === 4 ? 1 - neckAt(id, t).relit : 0, grey: id === 4 ? 1 - neckAt(id, t).relit : 0 });
/** shot 3 THE PEAK (the room): sway (signed -1..1 his wobble, biggest on "rush"), meme (0..1 the MEME face: fully on at
 *  BEAT.peakFace), buzz (a 0..1 sawtooth for two-drawing jitter), clear (0..1 his vision clears), xray2 (0..1 the neck X-RAY
 *  circle opens EXACTLY on XRAY2_L = the portal 1 out face) */
export const peakAt = (id: number, t: number) => (id === 3 ? {
  sway: Math.sin((t - T(BEAT.cut)) * 5.2) * (0.35 + 0.65 * pulse(t, T(BEAT.peakFace), 0.3, W.rush - T(BEAT.peakFace), 0.5)) * (1 - ramp(t, T(BEAT.clear), 0.4)),
  meme: ramp(t, T(BEAT.peakFace) - 0.05, 0.05) * (1 - ramp(t, T(BEAT.clear), 0.25)), buzz: ((t * FPS) % 4) / 4,
  clear: ramp(t, T(BEAT.clear), T(13)), xray2: ramp(t, T(540), T(8)),
} : { sway: 0, meme: 0, buzz: 0, clear: 0, xray2: 0 });
/** shot 4 the BOUNCERS + the fix: badge (0..1 pulse: "Pressure sensors": the bouncers flash their badges), gauge (0..1 the
 *  pressure GAUGE needle: 1 = OK, 0.25 = the drop on "drop", back to 1 as the blood shoots back up), alarm (0..1 the
 *  bouncers notice: eyes snap to the gauge), yell (0..1 pulse: SQUEEZE! into the megaphone), turbo (0..1 the heart goes
 *  TURBO), crank (the crank's angle in turns: x4 in turbo), bpm (70..140), veins (0..1 the vein pipes squeeze), shoot (0..1
 *  the tube elevator ride: the red-cell guys from the pool to BRAIN HQ), relit (0..1 BRAIN HQ back on: EYES plug in, screen
 *  on, battery full), watch (0..1 the "3 SEC" stopwatch) */
export const neckAt = (id: number, t: number) => {
  if (id !== 4) return { badge: 0, gauge: 1, alarm: 0, yell: 0, turbo: 0, crank: 0, bpm: 70, veins: 0, shoot: 0, relit: 0, watch: 0 };
  const turbo = ramp(t, W.heart2 - 0.15, 0.3) * (1 - ramp(t, W.seconds, 0.6)), t0 = W.heart2 - 0.15;
  return {
    badge: pulse(t, W.pressure - 0.1, 0.15, W.sensors + 0.4 - W.pressure, 0.25),
    gauge: 1 - 0.75 * ramp(t, W.drop - 0.12, 0.3) + 0.75 * ramp(t, W.shoots, W.few - W.shoots),
    alarm: ramp(t, W.drop - 0.05, 0.15), yell: pulse(t, W.squeeze - 0.08, 0.08, 0.5, 0.25), turbo,
    crank: t * 0.9 + 3 * 0.9 * Math.max(0, Math.min(t, W.seconds + 0.6) - t0) * (t > t0 ? 1 : 0),
    bpm: 70 + 70 * turbo, veins: ramp(t, W.veins - 0.1, W.tighten + 0.4 - W.veins) * (1 - ramp(t, W.seconds, 0.6)),
    shoot: clamp01((t - (W.blood2 - 0.1)) / (W.all - W.blood2 + 0.1)), relit: ramp(t, W.few - 0.15, 0.3),
    watch: pulse(t, W.all - 0.1, 0.2, W.seconds + 0.15 - W.all, 0.25), // (cam) gone by ~860, before the portal 2 push (866)
  };
};
/** shot 5 THE TURN (the sky): g (the G load 1..9 for the HUD G meter), bank (0..1 the hard turn: camera roll + the horizon
 *  tilts), sag (0..1 the pilot's face sags under G), squeeze (0..1 the pilot STRAINS: red-faced, tensed), whole (0..1 the
 *  whole-body squeeze lines: legs, belly, arms), toilet (0..1 the toilet gag) */
export const turnAt = (id: number, t: number) => (id === 5 ? {
  g: 1 + 8 * ramp(t, W.get - 0.1, W.they2 - W.get + 0.1), bank: ramp(t, W.get - 0.2, 0.6), sag: ramp(t, W.badly - 0.2, W.black - W.badly + 0.2) * (1 - ramp(t, W.train - 0.2, 0.3)),
  squeeze: ramp(t, W.train - 0.1, 0.3), whole: ramp(t, W.whole - 0.1, 0.3), toilet: ramp(t, W.like - 0.1, 0.35),
} : { g: 1, bank: 0, sag: 0, squeeze: 0, whole: 0, toilet: 0 });
/** shot 6 THE BUTTON (the room at dusk): strain (0..1 BEAN on the couch squeezing, same face as the pilot), rise (0..1 he
 *  slowly STANDS UP: sofa -> BEAN_UP_L), ok (0..1 no stars: a tiny proud grin + thumbs-up) */
export const endAt = (id: number, t: number) => (id === 6 ? {
  strain: 1 - ramp(t, T(BEAT.rise), T(6)), rise: ramp(t, T(BEAT.rise), T(BEAT.ok - BEAT.rise)), ok: ramp(t, T(BEAT.ok), T(5)),
} : { strain: 0, rise: 0, ok: 0 });
/** the VISION effect on the whole frame (global frame f; Headrush.tsx applies it as a CSS filter + fx_vision's overlay):
 *  grey (0..1 desaturation), stars (0..1 the sparkly "seeing stars" field), black (0..1 the tunnel closing to BLACK).
 *  Shot 3: BEAN's head rush; shot 5: the pilot's greyout -> blackout. Never during a portal dissolve. */
export const visionAt = (f: number) => {
  const r = (a: number, d: number) => smooth((f - a) / d);
  if (f >= BEAT.cut && f < 552) {
    const g = (0.45 + 0.25 * r(BEAT.peakFace - 2, 6)) * (1 - r(BEAT.clear, 13));
    return { grey: g, stars: (0.7 + 0.3 * r(BEAT.peakFace - 2, 6)) * (1 - r(BEAT.clear, 13)), black: 0.12 * (1 - r(BEAT.clear, 13)) };
  }
  if (f >= 950 && f < 1012) {
    const g = r(950, 26), b = r(BEAT.black - 2, 14) * (1 - r(998, 12));
    return { grey: g * (1 - r(998, 12)), stars: 0.5 * g * (1 - r(990, 10)), black: b };
  }
  return { grey: 0, stars: 0, black: 0 };
};

/** (cam) the jet's canopy GLASS opacity factor (props_jet): 1, fading to 0 before portal 3 dives through it to the face */
export const canopyAt = (id: number, t: number) => (id === 5 ? 1 - smooth((t * FPS - 1098) / 10) : 1);
/** (cam) the CLOUD punch-through in shot 5 (global frame f): cover 0..1 (Headrush.tsx draws fx_vision CloudWipe over the 3D
 *  layers): the POV (inside the canopy) is swapped for the camera off the left wing under the FULL cover (911-915) */
export const cloudAt = (f: number) => (f >= 900 && f < 930 ? smooth((f - 903) / 8) * (1 - smooth((f - 915) / 11)) : 0);

// ---------------- contract points (local to their place) ----------------
/** ROOM: BEAN on the SOFA (seat point: his card's soles line is the seat, card yaw FIXED 0; shots 1 + 6), BEAN standing on
 *  the rug (soles; shots 1 + 3), the round X-RAY circle over his belly + thighs (portal 0 out face, XRAY_D across, facing
 *  +z), the neck X-RAY circle (portal 1 out face), his face on the sofa in shot 6 (portal 3 in face, FACE_D across) */
export const BEAN_SOFA_L: V3 = [-0.2, 0.42, -1.1];
export const BEAN_UP_L: V3 = [-0.12, 0, -0.62];
export const XRAY_L: V3 = [-0.12, 0.55, -0.56];
export const XRAY_D = 0.42;
export const XRAY2_L: V3 = [-0.12, 1.02, -0.56];
export const XRAY2_D = 0.2;
export const FACE6_L: V3 = [-0.2, 1.25, -1.08];
export const FACE_D = 0.3;
export const TV_L: V3 = [0.6, 0.62, -0.32];
export const TV_N: V3 = [-0.38, 0, 0.925];
/** the TV screen's basis: r = screen right, u = up, n = TV_N */
export const TV_R: V3 = [TV_N[2], 0, -TV_N[0]];
/** BODY: the LEG POOL (deck y 0; basin + water level), the "LEGS" life-ring sign (portal 0 in face, facing +z), the vein
 *  pipes (x of each, z, bottom/top y, radius), the HEART pump (centre), its crank hub, the heart worker's soles, the RETURNS
 *  inlet; the NECK deck (y), the velvet-rope gate (centre on the floor), the two bouncers' soles, the PRESSURE GAUGE (portal 1
 *  in face, facing +z); the TUBE elevator (x, z, bottom/top y, radius); BRAIN HQ (floor y, back wall face z), the operator's
 *  soles, the EYES plug, the battery gauge, the EYES screen (portal 2 out face, facing +z) */
export const POOL = { x0: -1.7, x1: 1.7, z0: -2.1, z1: -0.5, water: -0.12, deep: -0.9 };
export const RING_L: V3 = [0, 1.75, -2.35];
export const RING_D = 0.5;
export const VEIN_X = [1.65, 2.1], VEIN_Z = -1.8, VEIN_Y0 = 0.0, VEIN_Y1 = 5.4, VEIN_R = 0.19;
export const HEART_DECK = 4.8;
export const HEART_L: V3 = [0, 6.1, -1.6];
export const HEART_W = 1.5;
export const CRANK_L: V3 = [-1.05, 5.75, -1.2];
export const WORKER_L: V3 = [-1.45, 4.8, -0.95];
export const INLET_L: V3 = [1.25, 5.6, -1.6];
export const NECK_DECK = 9.0;
export const GATE_L: V3 = [0, 9.0, -0.85];
export const BOUNCER_L: V3[] = [[-0.75, 9.0, -1.0], [0.75, 9.0, -1.0]];
export const GAUGE_L: V3 = [0, 10.4, -1.85];
export const GAUGE_D = 0.44;
export const TUBE_X = -2.05, TUBE_Z = -1.25, TUBE_Y0 = 0.2, TUBE_Y1 = 13.2, TUBE_R = 0.32;
export const HQ_FLOOR = 13.0, HQ_BACK = -2.1;
export const OPERATOR_L: V3 = [-0.55, 13.0, -1.55];
export const PLUG_L: V3 = [-0.9, 14.2, -2.05];
export const BATT_L: V3 = [1.75, 14.9, -2.06];
export const EYES_L: V3 = [0.4, 15.0, -2.08];
export const EYES_W = 1.5, EYES_H = 0.84;
/** SKY: the jet (the cockpit at the origin; nose / tail z, wing span), the pilot's seat (his card's soles line = the
 *  seat, facing -z), his face (portal 3 out face, FACE_D across, facing -z toward the front cameras), the HUD glass (centre,
 *  width, facing +z toward the pilot: portal 2 in face) */
export const JET = { nose: -6.5, tail: 5.0, span: 9.0 };
export const PILOT_L: V3 = [0, 0, 0.05];
export const PILOT_FACE_L: V3 = [0, 0.86, 0.06];
export const HUD_L: V3 = [0, 0.98, -0.62];
export const HUD_W = 0.26;

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Ro = at(ROOM), Bo = at(BODY), Sk = at(SKY);
// RULE 2: every move is a glide (CAMS) or a RIDE that LANDS before its key word. Key-word frames: stand 0 | blood 37 down 53
// | seriously 82 | liter 135 legs 169 | heart 198 less 247 | brain 289 low 308 | first 347 vision 389 | grey 438 sparkly 450 |
// WHOA HEAD RUSH 489-535 (PEAK) | bouncers 567 neck 586 | pressure 601 | drop 652 | SQUEEZE 676 | heart 709 | veins 745 |
// shoots 790 | few seconds 841 | weird 892 | fighter 927 | badly 965 | black out 979 | squeeze 1026 | whole body 1042 | toilet 1100.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- PORTALS: a push INTO a flat face that continues, across the dissolve, as a push toward a matching face in the
// next place. Both cameras ride the SAME normalised dolly line (offset u0 from the face centre in units of the face's
// width, expressed in each face's own basis: r = screen right, u = screen up, n = the face normal toward the camera),
// so the two faces sit at the SAME screen position at the SAME screen size on every frame of the dissolve. One glide
// k: 1 -> kEnd over [f0, f1] (rest at both ends; the dissolve sits in the middle); the outgoing shot uses it up to its
// last rendered frame, the incoming shot from its first.
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };            // a face looking +z (the camera in front)
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; f1: number; kEnd: number; fov: number; u0: V3; dir: V3; out: Face; inn: Face; top?: V3 };
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const inB = (v: V3, b: Basis): V3 => [dot(v, b.r), dot(v, b.u), dot(v, b.n)];
const ofB = (v: V3, b: Basis): V3 => [v[0] * b.r[0] + v[1] * b.u[0] + v[2] * b.n[0], v[0] * b.r[1] + v[1] * b.u[1] + v[2] * b.n[1], v[0] * b.r[2] + v[1] * b.u[2] + v[2] * b.n[2]];
const mkPortal = (f0: number, f1: number, kEnd: number, rest: CK, out: Face, inn: Face): Portal => ({
  f0, f1, kEnd, fov: rest.fov, out, inn,
  u0: inB([(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w], out.b),
  dir: inB([rest.look[0] - rest.pos[0], rest.look[1] - rest.pos[1], rest.look[2] - rest.pos[2]], out.b),
});
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side];
  let u0 = Q.u0, dir = Q.dir;
  if (Q.top) { // the dolly line swings up to `top` (face basis) as it closes in, ending aimed at the face centre
    const s = smooth(Math.sqrt(clamp01((1 - k) / (1 - Q.kEnd)))), L = Math.hypot(...Q.u0), a = nrm(Q.u0), b = nrm(Q.top);
    const m = nrm([a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s]);
    u0 = [m[0] * L, m[1] * L, m[2] * L];
    const dv = nrm(Q.dir), dl = Math.hypot(...Q.dir);
    const e = nrm([dv[0] - (dv[0] + m[0]) * s, dv[1] - (dv[1] + m[1]) * s, dv[2] - (dv[2] + m[2]) * s]);
    dir = [e[0] * dl, e[1] * dl, e[2] * dl];
  }
  const d = ofB(u0, o.b), v = ofB(dir, o.b);
  const pos: V3 = [o.c[0] + o.w * k * d[0], o.c[1] + o.w * k * d[1], o.c[2] + o.w * k * d[2]];
  return K(f, pos, [pos[0] + v[0], pos[1] + v[1], pos[2] + v[2]], Q.fov);
};
const BACKB: Basis = { r: [-1, 0, 0], u: [0, 1, 0], n: [0, 0, -1] };          // a face looking -z (the camera in front of the jet, looking back +z)
const portalK = (Q: Portal, f: number) => 1 + (Q.kEnd - 1) * glide((f - Q.f0) / (Q.f1 - Q.f0));
// ---- shot 1: the hook (the golden room; cameras in front z 0.6..2.4, looking -z) ----
const C1wide = (f: number, d = 0) => K(f, Ro(-0.1, 1.1, 2.3 - 0.06 * d), Ro(-0.15, 0.88, -1.1), 50);                  // BEAN on the couch gaming, springs UP: "Stand up too fast" (0-27): still through "fast" (19)
const C1mid = (f: number, d = 0) => K(f, Ro(-0.12, 1.06, 1.62 - 0.06 * d), Ro(-0.12, 0.93, -0.62), 50);                // (cam) BEAN standing, head to feet + the X-RAY circle: LANDS 34, "blood" (37) "down" (53) "Seriously" (82)
const C1push = (f: number) => K(f, Ro(-0.12, 0.62, 0.62), Ro(...XRAY_L), 50);                                          // onto the x-ray circle (portal 0 rest pose)
const PORTAL0 = mkPortal(96, 130, 0.3, C1push(96), { id: 1, c: Ro(...XRAY_L), w: XRAY_D, b: FRONT }, { id: 2, c: Bo(...RING_L), w: RING_D, b: FRONT });
// ---- shot 2: the body city (one tall tower; cameras OUTSIDE the open front, z >= 1.4, looking -z; RIDEs up the tower) ----
const C2pool = (f: number, d = 0) => K(f, Bo(0.2, 1.5, 2.7 - 0.1 * d), Bo(0, 0.45, -1.2), 52);                         // the LEG POOL: "a liter" (135) "drops into your legs" (169)
const C2heart = (f: number, d = 0) => K(f, Bo(0.1, 6.3, 3.0 - 0.1 * d), Bo(0, 5.9, -1.4), 52);                         // the HEART pump-house: "heart keeps pumping" (198-235)
const C2ret = (f: number, d = 0) => K(f, Bo(0.9, 5.95, 2.2 - 0.06 * d), Bo(1.2, 5.6, -1.6), 50);                       // the RETURNS inlet: "less comes back" (247-275)
const C2hq = (f: number, d = 0) => K(f, Bo(0.5, 14.35, 2.75 - 0.1 * d), Bo(0.6, 14.2, -2.0), 54);                      // (cam) BRAIN HQ incl. the BATTERY (x 1.75) + the operator: "brain runs low" (289-320)
const C2plug = (f: number, d = 0) => K(f, Bo(-0.6, 14.1, 1.45 - 0.06 * d), Bo(-0.8, 14.0, -2.0), 50);                  // the operator + the EYES plug: "first thing it cuts" (347) "vision" (389)
const C2eyes = (f: number, d = 0) => K(f, Bo(0.4, 14.75, 1.9 - 0.08 * d), Bo(0.4, 14.9, -2.08), 50);                   // the EYES screen goes grey + sparkly (438-470)
// the tower RIDEs (cranes UP the open front, arcing out to z ~3.5 so no deck edge ever crosses the lens)
const RIDE2a: Path = { k: [C2pool(180, 1), K(189, Bo(0.15, 3.9, 3.45), Bo(0.0, 3.3, -1.4), 52), C2heart(198)], rest: [true, true] };          // pool -> heart: "Your heart" (192) lands 198
const RIDE2b: Path = { k: [C2ret(268, 1), K(279, Bo(0.45, 9.9, 3.7), Bo(0.35, 9.6, -1.6), 53), C2hq(289)], rest: [true, true] };              // heart -> BRAIN HQ (past the bouncers): "brain" lands 289
// ---- shot 3: THE PEAK (the room, BEAN standing) ----
const C3peak = (f: number, d = 0) => K(f, Ro(-0.12, 1.12, 1.4 - 0.08 * d), Ro(-0.12, 0.95, -0.62), 50);                // "Whoa... head rush!" (489-535)
const C3neck = (f: number) => K(f, Ro(-0.12, 1.06, 0.45), Ro(...XRAY2_L), 50);                                         // onto the neck x-ray circle (portal 1 rest pose)
const PORTAL1 = mkPortal(538, 572, 0.3, C3neck(538), { id: 3, c: Ro(...XRAY2_L), w: XRAY2_D, b: FRONT }, { id: 4, c: Bo(...GAUGE_L), w: GAUGE_D, b: FRONT });
// ---- shot 4: the bouncers (the neck), down to the heart + veins, the tube ride up to BRAIN HQ ----
const C4gate = (f: number, d = 0) => K(f, Bo(0, 9.95, 2.6 - 0.12 * d), Bo(0, 9.85, -1.2), 52);                         // the bouncers + the gauge: "bouncers" (567) ... "SQUEEZE!" (676)
const C4heart = (f: number, d = 0) => K(f, Bo(0.1, 6.3, 3.0 - 0.1 * d), Bo(0, 5.9, -1.4), 52);                         // TURBO: "heart speeds up" (709-735)
const C4veins = (f: number, d = 0) => K(f, Bo(1.1, 3.95, 2.6 - 0.08 * d), Bo(2.15, 3.5, -1.8), 46);                    // (cam) "veins tighten" (745-768): above the pool hall's parasols
const C4tube0 = (f: number) => K(f, Bo(-2.2, 0.95, 2.3), Bo(-2.05, 1.3, -1.25), 52);                                                                  // the tube's foot: "blood" (781) the launch
const C4tube1 = (f: number) => K(f, Bo(-2.1, 13.7, 2.3), Bo(-2.0, 13.55, -1.25), 52);                                 // ... riding up WITH the cells (they top out ~819)
const C4hq = (f: number, d = 0) => K(f, Bo(0.2, 14.4, 2.6 - 0.1 * d), Bo(0.1, 14.3, -2.0), 52);                        // BRAIN HQ back on: "All in a few seconds" (841)
const C4eyes = (f: number) => K(f, Bo(0.4, 14.95, 0.95), Bo(...EYES_L), 50);                                           // onto the EYES screen (portal 2 rest pose)
const RIDE4a: Path = { k: [C4gate(680, 1), K(694, Bo(0.1, 8.3, 3.5), Bo(0.0, 7.7, -1.4), 52), C4heart(709)], rest: [true, true] };           // neck -> heart (falling): "heart" lands 709
const PORTAL2 = mkPortal(BEAT.portal2, 900, 0.3, C4eyes(BEAT.portal2), { id: 4, c: Bo(...EYES_L), w: EYES_W, b: FRONT }, { id: 5, c: Sk(...HUD_L), w: HUD_W, b: FRONT });
// ---- shot 5: THE TURN (the jet over the clouds). The POV sits INSIDE the canopy: it never flies out through the glass; the jet
// punches through a CLOUD (cloudAt 904-926, Headrush.tsx) and the camera re-frames off the left wing under the full cover (912).
const C5pov = (f: number) => K(f, Sk(0, 0.98, -0.04), Sk(0, 0.93, -12), 54);                                           // the pilot's POV through the HUD: "Now the weird part" (892-905)
const C5out = (f: number) => K(f, Sk(-4.3, 1.9, -6.4), Sk(0, 0.6, -0.5), 46);                                          // (under the cloud) just off the left wing, pulling back as the cloud clears
const C5wide = (f: number, d = 0) => K(f, Sk(-6.0 + 0.3 * d, 2.2, -9.0), Sk(0, 0.5, -0.5), 46);                       // off the left wing: the jet + the cloud sea: "Fighter pilots" (927)
const C5bank = (f: number, d = 0) => K(f, Sk(-1.0, 1.35, -2.3 + 0.1 * d), Sk(0, 0.85, 0.05), 48, { roll: -0.3 });       // the pilot under 9 G: "so badly" (965) "black out" (979)
const C5face = (f: number, d = 0) => K(f, Sk(-0.2, 1.35, -1.3 + 0.06 * d), Sk(0, 0.86, 0.06), 48);                      // the strain: "train to squeeze" (1016) (cam: high enough that the sight line clears the HUD glass + frame)
const C5body = (f: number) => K(f, Sk(-0.45, 1.6, -1.65), Sk(0, 0.55, 0.1), 50);                                       // the whole body in the seat: "whole body" (1042)
const C5toilet = (f: number, d = 0) => K(f, Sk(-0.1, 1.32, -0.98 + 0.04 * d), Sk(...PILOT_FACE_L), 46);                // close: "like they're stuck on the toilet" (1076-1112; portal 3 rest pose; the canopy glass fades 1098-1108)
const PORTAL3 = mkPortal(BEAT.portal3, 1132, 0.35, C5toilet(BEAT.portal3, 1), { id: 5, c: Sk(...PILOT_FACE_L), w: FACE_D, b: BACKB }, { id: 6, c: Ro(...FACE6_L), w: FACE_D, b: FRONT });
// ---- shot 6: THE BUTTON (the room at dusk) ----
const C6wide = (f: number, d = 0) => K(f, Ro(-0.15, 1.0, 1.65 - 0.05 * d), Ro(-0.18, 0.85, -1.1), 50);                 // BEAN on the couch, stands up: no stars; thumbs-up
export const CAMS: Record<number, CK[]> = {
  1: [C1wide(0), C1wide(18, 1), C1mid(34), C1mid(86, 1), C1push(96)],
  2: [portalPose(PORTAL0, "inn", PORTAL0.kEnd, 130), C2pool(141), C2pool(180, 1), C2heart(198), C2heart(234, 1), C2ret(246), C2ret(268, 1),
    C2hq(289), C2hq(334, 1), C2plug(347), C2plug(406, 1), C2eyes(420), C2eyes(480, 1)],
  3: [C3peak(480), C3peak(530, 1), C3neck(538)],
  4: [portalPose(PORTAL1, "inn", PORTAL1.kEnd, 572), C4gate(586), C4gate(680, 1), C4heart(709), C4heart(736, 1), C4veins(747), C4veins(768, 1),
    C4tube0(778), C4tube1(822), C4hq(838), C4hq(860, 1), C4eyes(BEAT.portal2)],
  5: [portalPose(PORTAL2, "inn", PORTAL2.kEnd, 900), C5pov(906), C5pov(911), C5out(912), C5wide(930), C5wide(945, 1), C5bank(962), C5bank(1004, 1), C5face(1016), C5face(1036, 1),
    C5body(1048), C5body(1070), C5toilet(1082), C5toilet(BEAT.portal3, 1)],
  6: [portalPose(PORTAL3, "inn", PORTAL3.kEnd, 1132), C6wide(1144), C6wide(1155, 0.5)],
};
/** per shot: the RIDEs (continuous flights through several keys; used inside [first key, last key], CAMS holds their
 *  end keys): the cranes up / down the body-city tower */
export const RIDE: Record<number, Path[]> = { 2: [RIDE2a, RIDE2b], 4: [RIDE4a] };
/** per shot: the portal pushes (used from their f0 / through the dissolve; see PORTALS above) */
const PORTALS: Portal[] = [PORTAL0, PORTAL1, PORTAL2, PORTAL3];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.land, 0.006], [BEAT.peakFace, 0.018], [BEAT.squeeze, 0.012], [BEAT.shoot, 0.008]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[i + 1];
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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.35], [TOTAL, 0.35]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
