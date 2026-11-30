// "The Room Keeps Spinning" (why you get dizzy after spinning): Bean Stories short #24, timed to
// ~/dizzy-short/voice/words.json (91 words, last word "ears." ends 37.56 s = frame 1127; voice.wav 37.7 s). TOTAL 1155
// frames (38.5 s) = voice + ~0.9 s (the button: BEAN, earmuffs on, spins again ... and topples off his chair).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Spin around ten times and stop. You stopped... your
// ears didn't."), climbs to ONE twist: BALLET DANCERS spin all day and barely get dizzy: years of spinning shrank the part
// of their brain that feels it; it just stopped listening to their ears. 2 CAMERA few cuts: travel, LAND, then the key word
// is said while still; continuous glides + RIDEs + 2 portals + 2 SPIN WIPES (a matched camera roll across a dissolve).
// 3 LIGHT low sun, long shadows, blue shade, haze; the light CHANGES at the turn ("Now the weird part", 817: the warm/cool
// ballet STAGE). 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: ONE HARD CUT (741, out of the panicking
// BRAIN HQ into the living room), meme fully on 742 ("Whoa... the room is spinning!" 743-798), the room swinging round him
// (peakAt.orbit: the CAMERA orbits him while his card keeps facing it) + his eyes flicking (nystagmus: peakAt.nyst).
// Facts (SCRIPT.md): each inner ear has three fluid-filled semicircular canals; in each canal's swelling (the AMPULLA) a
// jelly flap (the CUPULA) sits on a ridge of HAIR CELLS; when the head turns the fluid lags, bends the cupula, the hairs
// signal rotation. When you stop, the fluid keeps moving for seconds -> the canals report turning the OTHER way while the
// eyes report a still room: the mismatch = dizziness (+ nystagmus). Ballet dancers "spot" and, after years of training,
// perceive less spinning; MRI: less grey matter in the cerebellar area tied to feeling self-motion (Nigmatullina et al.
// 2015, Cerebral Cortex): the brain turns the ear signal down.
// Watermark + captions on (Dizzy.tsx). World units metres. PLACES (each its own world offset):
//   ROOM  (0,0,0)     the asleep/door/headrush LIVING ROOM (sets_room.ts). Golden hour (shot 1), THE PEAK (shot 3, pop-art
//                    "peak" light), dusk (shot 6). NEW: a swivel OFFICE CHAIR on the rug in front of the sofa (CHAIR_L,
//                    seat CHAIR_SEAT; yaw chairYaw). BEAN sits in it (BEAN_SEAT_L: his card's seat line; head centre
//                    HEAD_L). The round ear X-RAY circle over his (screen-right) ear (XRAY_L: portal 0 out face).
//                    Cameras z 0.3..2.4 looking -z (the peak orbits him +-45 deg).
//   EAR   (2000,0,0)  INSIDE BEAN'S EAR + BRAIN HQ above it (one place, like headrush's tower: cameras RIDE up/down the
//                    NERVE CABLE between the two floors; open dollhouse front, cameras at z +0.3..+6.5 looking -z):
//                      y 0..6.4  the INNER-EAR CAVERN (pearly bony labyrinth, EARD): THREE giant glossy looped water-slide
//                                tubes (the semicircular canals, LOOPS: A = the hero loop facing the camera, B, C at right
//                                angles behind it), filled with fluid (particles/streaks along loopAt at fluid phase). At
//                                the bottom of loop A the AMPULLA: a fat glass bulb (AMP_L, AMP_R) with a round cut-away
//                                front window (AMPWIN_L / AMPWIN_D: portal 0 in face); inside on the CRISTA ridge (y
//                                CRISTA_Y) the wobbly jelly CUPULA (CUPULA_L, leans with bend) and a row of five cute
//                                HAIR-TUFT guys (the hair cells, HAIRS_L; the middle one = the EAR GUY with a little red
//                                phone EARPHONE_L). The NERVE CABLE (a fat braided phone line) runs from the crista to
//                                NERVE_X / NERVE_Z and straight up into BRAIN HQ.
//                      y 7.6     BRAIN HQ (headrush's switchboard room re-used, HQ_FLOOR / HQ_BACK): the OPERATOR behind
//                                the DESK (DESK_L) with two phones: the red "EARS" phone (PHONE_EAR_L) + the blue "EYES"
//                                phone (PHONE_EYE_L); the EYE GUY (an eyeball-headed bean, EYEGUY_L); on the back wall the
//                                big EYES screen (EYES_L, EYES_W x EYES_H: what BEAN sees; portal 2 out face in shot 5),
//                                the round SPIN-O-METER (SPINO_L), the "EAR CAM" monitor (EARCAM_L), the jack plugs
//                                (PLUG_EAR_L / PLUG_EYE_L). Shot 5 = the DANCER's HQ: the same room redressed (calm light,
//                                her operator in a swivel chair OPCHAIR_L, earmuffs, tea, the EAR plug pulled out).
//   STAGE (4000,0,0)  THE TURN (shot 4): a ballet STAGE (STAGED): a warm low key + a deep cool-blue wash, theatre haze. The
//                    DANCER (a generic ballerina bean) centre stage (DANCER_L) in a spotlight; a flown SUN -> MOON on wires
//                    across the cyclorama ("spin all day"); the BRAIN SCAN lightbox flies in above her (SCAN_L, SCAN_W x
//                    SCAN_H: portal 2 in face). Cameras in the house, z +1..+6, looking -z.
import { W } from "./words";
export { W, WF, WE, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1155;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const ROOM: V3 = [0, 0, 0];
export const EAR: V3 = [2000, 0, 0];
export const STAGE: V3 = [4000, 0, 0];

/** named beat FRAMES (audio cues + key gags). All derived from W: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 HOOK (room) ----
  count: fr(W.ten),                  // 16: "ten times": a little tally counter flips ... 8, 9, 10! (fx)
  stop: fr(W.stop),                  // 36: "stop.": the chair STOPS dead, BEAN facing us (camera kick)
  stopped: fr(W.stopped),            // 70: "You stopped...": BEAN smug, arms up, "ta-da"
  xray: fr(W.ears) - 9,              // 100-110: the round ear X-RAY circle opens over his ear (inside: the loops, fluid still swirling)
  ears: fr(W.ears),                  // 109: "your ears didn't."
  portal0: 118,                      // 118-150 PORTAL 0: push INTO the ear x-ray -> (dissolve 134-146) -> the ampulla window
  // ---- shot 2 THE EAR + BRAIN HQ (one place) ----
  three: fr(W.three),                // 164: landed wide: the THREE loops ("1 2 3" tags pop)
  tiny: fr(W.tiny),                  // 172: "tiny": the scale gag (a "REAL SIZE: 6 mm" tag, a grain of rice for scale)
  fluid: fr(W.fluid),                // 191: "of fluid": the fluid gleams, a lazy idle drift
  hairs: fr(W.hairs),                // 223: "lined with hairs": push in: the hair-tuft guys WAVE hi
  spin: fr(W.spin2),                 // 254: "Spin,": the head turns: the cavern lurches (camera kick), a big turning arrow
  slosh: fr(W.sloshes),              // 295: "sloshes": the fluid lags + sloshes the other way along the loop
  bends: fr(W.bends),                // 315: "bends the hairs": the cupula leans, the hair-tufts bend + hold on ("wheee")
  brain: fr(W.brain),                // 357: RIDE up the nerve (334-356) lands in BRAIN HQ: "Brain:" ...
  turning: fr(W.turning),            // 386: "... we're turning!": the operator on the PA mic, the SPIN-O-METER swings, the EYES screen whirls
  stop2: fr(W.stop2),                // 433: "Then you stop.": the EYES screen's whirling room HALTS (screech); the operator: phew
  fluid3: fr(W.fluid3),              // 479: RIDE down (450-476) to the ampulla: "But the fluid keeps swirling" (cupula leans the OTHER way)
  phone: 520,                        // 520-528: the EAR GUY grabs the red phone
  ears2: fr(W.ears2),                // 530: "Ears:" ...
  still: fr(W.still),                // 557: "... still spinning!": the EAR GUY yells into the phone
  eyes: fr(W.eyes),                  // 598: RIDE up (584-616) to HQ: "Eyes:" ...
  not: fr(W.not),                    // 640: "... no we're not!": the EYE GUY yells into the blue phone, pointing at the still EYES screen
  brain2: fr(W.brain2),              // 668: "Brain: who do I believe?!": the operator, a receiver at each ear, PANICS (LOOK ear -> panic 664-680)
  believe: fr(W.believe),            // 708
  cut: 741,                          // 741: THE ONE HARD CUT: back in the room, BEAN in the chair
  // ---- shot 3 THE PEAK (room) ----
  peakFace: fr(W.whoa) - 1,          // 742: THE PEAK: the MEME face fully on ("Whoa..." 743, "the room is spinning!" 771-798)
  room: fr(W.room),                  // 775: the orbit's biggest swing
  wipe1: 800,                        // 800-834 SPIN WIPE 1: the camera rolls a full turn across the dissolve (811-823) into the stage
  // ---- shot 4 THE TURN (stage) ----
  turn: fr(W.now),                   // 817: THE TURN "Now the weird part": the warm/cool STAGE light (look stage)
  ballet: fr(W.ballet),              // 853: "Ballet dancers": the dancer rises en pointe in the spotlight
  twirl: fr(W.spin3) - 3,            // 876-918: "spin all day": she pirouettes (4 turns, SPOTTING: the head whips round last)
  day: fr(W.day),                    // 898: the flown SUN crosses the cyc, then the MOON (stageAt.day 880-916)
  barely: fr(W.barely),              // 925: "and barely get dizzy": a perfect finish; ONE lonely birdie flutters by, she flicks it away
  years: fr(W.years),                // 973: "Years of spinning": a calendar's pages flutter off (fx); the BRAIN SCAN flies in (975-995)
  shrank: fr(W.shrank),              // 998: "shrank": the glowing "SPIN FEELING" blob on the scan SHRINKS (998-1012, a little "pfff")
  portal2: 1036,                     // 1036-1072 PORTAL 2: push INTO the scan -> (dissolve 1054-1066) -> out of the HQ EYES screen
  // ---- shot 5 THE DANCER'S HQ (ear place, calm) ----
  stopped2: fr(W.stopped2),          // 1083: "It just stopped listening": her operator: earmuffs, tea, feet up, the EAR plug pulled out
  ears3: fr(W.ears3),                // 1113: "to their ears.": she taps an earmuff, a smug sip
  wipe2: 1112,                       // 1112-1144 SPIN WIPE 2: she spins in her swivel chair; the camera rolls a full turn across the dissolve (1122-1134)
  // ---- shot 6 THE BUTTON (room, dusk) ----
  stop3: 1138,                       // 1138: BEAN (earmuffs on!) spinning in his chair STOPS dead, smug
  topple: 1143,                      // 1143-1151: ... and topples sideways off the chair; 1151 THUD on the rug; hold to 1155
  thud: 1151,
} as const;

export const FLASHES: number[] = [BEAT.peakFace]; // the MEME punch (one decaying flash, no strobe)

export type Look = "room" | "ear" | "panic" | "peak" | "stage" | "calm" | "dusk";
export type Place = "room" | "ear" | "stage";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 140, look: "room", place: "room", light: "golden" },      // HOOK (golden living room): BEAN spinning in the office chair "Spin around ten times" (0-31); "and stop." (36) dead stop; "You stopped..." (64-86) smug; "your ears didn't." (104-127): the ear X-RAY circle (fluid still swirling); PORTAL 0: push into it
  { id: 2, a: 140, b: 741, look: "ear", place: "ear", light: "golden" },      // THE EAR + BRAIN HQ (one continuous place): out of the AMPULLA window: "Each ear has three tiny loops of fluid, lined with hairs." (145-236); "Spin, and the fluid sloshes and bends the hairs." (254-339); RIDE up the nerve: "Brain: we're turning!" (357-400); "Then you stop." (421-446); RIDE down: "But the fluid keeps swirling." (471-512); "Ears: still spinning!" (530-580) the EAR GUY on the phone; RIDE up: "Eyes: no we're not!" (598-649); "Brain: who do I believe?!" (668-724) PANIC (LOOK ear -> panic)
  { id: 3, a: 741, b: 817, look: "peak", place: "room", light: "day" },       // THE PEAK (ONE HARD CUT, the room): BEAN in the chair, MEME face, the room swinging round him, eyes flicking: "Whoa... the room is spinning!" (743-798) (LOOK peak -> room 790-810); SPIN WIPE 1 (800-834)
  { id: 4, a: 817, b: 1060, look: "stage", place: "stage", light: "golden" }, // THE TURN (the ballet STAGE, warm key + cool wash + haze): "Now the weird part." (817-845); "Ballet dancers spin all day..." (853-909) pirouettes + the flown sun/moon; "and barely get dizzy." (919-954); "Years of spinning shrank the part of their brain that feels it." (973-1056) the BRAIN SCAN; PORTAL 2: push into the scan
  { id: 5, a: 1060, b: 1128, look: "calm", place: "ear", light: "golden" },   // THE DANCER'S HQ (calm): out of the EYES screen: "It just stopped listening to their ears." (1073-1127): earmuffs, tea, the EAR line unplugged; SPIN WIPE 2 (1112-1144)
  { id: 6, a: 1128, b: 1155, look: "dusk", place: "room", light: "golden" },  // THE BUTTON (the room at dusk): BEAN, earmuffs on, spinning in his chair; stops (1138), smug ... topples off (1143-1151); hold
];
/** dissolve lengths (frames) INTO shot id. 3 = the hard cut (no entry). 4 + 6 are SPIN WIPES (matched camera roll). */
export const XFADE: Record<number, number> = { 2: 12, 4: 12, 5: 12, 6: 12 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["ear", "panic", 664, 680, "ear"],             // "Brain: who do I believe?!": red/magenta alarm light in HQ (lightfx: flashing panel lamps)
  ["peak", "room", 790, 810, "room"],            // the pop-art MEME light eases back to golden before the spin wipe
];
/** shots that share another shot's (frozen) sun so a cut / continuous camera never sees the sun jump */
export const SUN_FROM: Record<number, number> = { 3: 1, 6: 1, 5: 2 };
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
/** a spin that STOPS dead facing front at frame fStop: turns RELATIVE to that stop (<= 0 before it, 0 after; an integer
 *  offset changes nothing, so the facing is front at fStop). v = turns per frame at full speed, D = brake frames. */
const spinTo = (f: number, fStop: number, v: number, D: number) => {
  const r = fStop - f;
  if (r <= 0) return 0;
  return r <= D ? -(v * r * r) / (2 * D) : -(v * D / 2 + v * (r - D));
};

/** shot 1 the hook (the golden room): turns (the office chair's turns: 2.1 turns/s, braking 30-36 to a dead stop facing
 *  front on "stop" 36; chairYaw = 2 pi turns), speed (0..1 how fast: smear lines, hair streaming), jolt (0..1 pulse on the
 *  stop: the chair rocks, his cheeks wobble), count (0..10 the tally counter: 10 on the stop), smug (0..1 "You stopped...":
 *  arms up, ta-da), xray (0..1 the round ear X-RAY circle opens EXACTLY on XRAY_L = the portal 0 out face), swirl (turns:
 *  the fluid's phase inside the x-ray circle: STILL swirling while BEAN sits still) */
export const hookAt = (id: number, t: number) => {
  if (id !== 1) return { turns: 0, speed: 0, jolt: 0, count: 0, smug: 0, xray: 0, swirl: 0 };
  const f = t * FPS;
  return {
    turns: spinTo(f, BEAT.stop, 0.07, 6), speed: 1 - ramp(t, T(BEAT.stop - 6), T(6)), jolt: pulse(t, T(BEAT.stop), T(1), T(2), T(8)),
    count: Math.min(10, 7 + Math.floor(3 * clamp01((f - BEAT.count) / (BEAT.stop - BEAT.count)) + 1e-6)), smug: ramp(t, W.stopped - 0.1, 0.25), xray: ramp(t, T(BEAT.xray), T(10)),
    swirl: 0.35 * t,
  };
};

// ---- the ear fluid (shot 2): a per-frame table, integrated once (deterministic): flow = the fluid's speed RELATIVE to
// the canal walls (signed, -1..1): 0 at rest; on "Spin" (254) the head turns and the fluid LAGS: flow -> -1 (sloshes, 270-300);
// on "stop" (433) the canal stops but the fluid keeps going: flow flips to +1 (433-447) and only slowly fades (to ~+0.6 by 741).
const flowF = (f: number) => {
  if (f < 262) return 0;
  if (f < 433) return -smooth((f - 262) / 38);
  return -1 + 2 * smooth((f - 433) / 14) - 0.4 * smooth((f - 480) / 260);
};
const PHASE: number[] = (() => { const a = [0]; for (let f = 0; f < TOTAL + 2; f++) a.push(a[f] + (flowF(f) * 0.5) / FPS); return a; })();
const phaseAt = (t: number) => { const x = Math.max(0, Math.min(TOTAL, t * FPS)), i = Math.floor(x); return PHASE[i] + (PHASE[i + 1] - PHASE[i]) * (x - i); };

/** shot 2 THE EAR (the cavern half): spin (0..1 the HEAD is turning: 254-433: the cavern lurches, a big turning arrow, a
 *  rumble), flow (signed -1..1 the fluid's speed relative to the canal: see flowF), phase (turns of the loop the fluid has
 *  moved: particles / streaks / bubbles ride loopAt(i, s + phase)), bend (signed -1..1 the CUPULA's lean (+ = toward +x)
 *  and the hair-tufts' bend: follows flow ~10 frames late), idle (0..1 a gentle shimmer before the spin), tags (0..1 the "1 2
 *  3" loop tags on "three"), wave (0..1 pulse: the hair-tufts wave hi on "hairs" 223), signal (0..1 a glowing pulse racing up
 *  the NERVE: 330-356 + 584-616), dizzy (0..1 the hair-tufts' dizzy faces after the stop), phone (0..1 the EAR GUY lifts the
 *  red phone, 520-528), yell (0..1 pulse "STILL SPINNING!" 557-592) */
export const earAt = (id: number, t: number) => {
  if (id !== 2) return { spin: 0, flow: 0, phase: phaseAt(t), bend: 0, idle: id === 5 ? 1 : 0, tags: 0, wave: 0, signal: 0, dizzy: 0, phone: 0, yell: 0 };
  const f = t * FPS;
  return {
    spin: ramp(t, T(BEAT.spin - 2), T(8)) * (1 - ramp(t, T(BEAT.stop2), T(6))), flow: flowF(f), phase: phaseAt(t), bend: flowF(f - 10),
    idle: 1 - ramp(t, T(BEAT.spin), T(10)), tags: pulse(t, T(BEAT.three - 2), T(4), T(26), T(6)), wave: pulse(t, T(BEAT.hairs - 4), T(4), T(18), T(6)),
    signal: Math.max(clamp01((f - 330) / 26) * (1 - ramp(t, T(356), T(4))), clamp01((f - 584) / 32) * (1 - ramp(t, T(616), T(4)))),
    dizzy: ramp(t, T(450), T(20)), phone: ramp(t, T(BEAT.phone), T(8)), yell: pulse(t, W.still - 0.1, 0.1, W.spinning + 0.45 - W.still, 0.3),
  };
};
/** BRAIN HQ (shots 2 + 5; global t): shot 2: whirl (0..1 the EYES screen shows BEAN's view WHIRLING: 1 while spinning, halts
 *  433-440 with a screech, then the still room), ear (signed: the EAR line's reading = earAt.bend: drives the SPIN-O-METER
 *  needle + the EAR CAM), eye (0..1 the EYE line says "spinning": 1 -> 0 at the stop), pa (0..1 pulse: the operator on the PA
 *  mic "WE'RE TURNING!" 380-418), phew (0..1 pulse: the operator relaxes on the stop), squawk (0..1 the red EARS phone
 *  squawks: the EAR GUY's voice, 557-741: receiver hopping, "STILL SPINNING!"), eyeYell (0..1 pulse: the EYE GUY "NO WE'RE
 *  NOT!" 629-662), panic (0..1 "who do I believe?!": the operator grabs both receivers, lamps flash, the needle flickers)
 *  | shot 5 (the DANCER's HQ): calm 1, unplugged 1 (the EAR plug out, dangling; the EARS phone off-hook, a tiny muffled squawk
 *  ignored), sip (0..1 pulse: a sip of tea 1076-1092), tap (0..1 pulse: she taps an earmuff on "ears" 1113), chair (turns:
 *  her swivel chair spins happily from 1112 into SPIN WIPE 2) */
export const hqAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 2) {
    return {
      whirl: 1 - ramp(t, T(BEAT.stop2), T(7)), ear: earAt(id, t).bend, eye: 1 - ramp(t, T(BEAT.stop2), T(7)),
      pa: pulse(t, W.were - 0.15, 0.12, W.turning + 0.55 - W.were, 0.3), phew: pulse(t, T(BEAT.stop2 + 6), 0.2, 0.5, 0.3),
      squawk: ramp(t, W.still - 0.1, 0.1), eyeYell: pulse(t, W.no - 0.1, 0.1, W.not + 0.4 - W.no, 0.3), panic: ramp(t, W.brain2 - 0.1, 0.5),
      calm: 0, unplugged: 0, sip: 0, tap: 0, chair: 0,
    };
  }
  if (id === 5) {
    return {
      whirl: 0, ear: 0.7, eye: 0, pa: 0, phew: 0, squawk: 0.3, eyeYell: 0, panic: 0, calm: 1, unplugged: 1,
      sip: pulse(t, T(1076), T(5), T(8), T(5)), tap: pulse(t, W.ears3 - 0.1, 0.1, 0.35, 0.2), chair: f < BEAT.wipe2 ? 0 : 1.6 * glide((f - BEAT.wipe2) / 32) + 0.4 * Math.max(0, (f - BEAT.wipe2 - 32) / 32),
    };
  }
  return { whirl: 0, ear: 0, eye: 0, pa: 0, phew: 0, squawk: 0, eyeYell: 0, panic: 0, calm: 0, unplugged: 0, sip: 0, tap: 0, chair: 0 };
};
/** shot 3 THE PEAK (the room): meme (0..1 the MEME face: fully on at BEAT.peakFace), orbit (radians: the CAMERA swings round
 *  BEAN about the chair's vertical axis (camAt applies it): the room appears to spin round him; his card keeps facing the
 *  camera), wobble (radians: an extra camera roll sway), nyst (0..1 sawtooth ~2.5 Hz: his pupils DRIFT slowly one way then SNAP
 *  back = nystagmus; the snap is 1 frame, never a strobe of the whole face), buzz (0..1 sawtooth for two-drawing jitter),
 *  birds (0..1 the orbiting stars + birdies) */
export const peakAt = (id: number, t: number) => {
  if (id !== 3) return { meme: 0, orbit: 0, wobble: 0, nyst: 0, buzz: 0, birds: 0 };
  const f = t * FPS, e = ramp(t, T(BEAT.cut), T(10)) * (1 - ramp(t, T(BEAT.wipe1 - 4), T(10)));
  return {
    meme: ramp(t, T(BEAT.peakFace) - 0.05, 0.05), orbit: e * (0.55 * Math.sin((f - BEAT.cut) * 0.085) + 0.18 * Math.sin((f - BEAT.cut) * 0.23)),
    wobble: e * 0.07 * Math.sin((f - BEAT.cut) * 0.19 + 0.6), nyst: ((f - BEAT.cut) * 2.5 / FPS) % 1, buzz: (f % 4) / 4, birds: ramp(t, T(BEAT.peakFace), T(6)),
  };
};
/** shot 4 THE TURN (the stage): rise (0..1 en pointe on "Ballet"), twirl (turns: 4 pirouettes 876-918, glide in/out, ending
 *  facing front; cast SPOTS her head: it lags then whips round each turn), day (0..1 the flown SUN crosses the cyc 880-898, the
 *  MOON 898-916), finish (0..1 her perfect finish pose from 918), birdie (0..1 pulse: one lonely birdie 928-958, she flicks it
 *  away ~948), years (0..1 pulse: the calendar pages 970-996), drop (0..1 the BRAIN SCAN lightbox flies in 975-995, a little
 *  bounce), shrink (0..1 the "SPIN FEELING" blob on the scan shrinks on "shrank" 998-1012), point (0..1 an arrow "THIS BIT"
 *  on "part of their brain" 1011-1050) */
export const stageAt = (id: number, t: number) => {
  if (id !== 4) return { rise: 0, twirl: 0, day: 0, finish: 0, birdie: 0, years: 0, drop: 0, shrink: 0, point: 0 };
  const f = t * FPS, d = clamp01((f - 975) / 20);
  return {
    rise: ramp(t, T(BEAT.ballet - 5), T(8)), twirl: 4 * glide((f - BEAT.twirl) / 42), day: clamp01((f - 880) / 36), finish: ramp(t, T(918), T(4)),
    birdie: pulse(t, T(928), T(4), T(22), T(6)), years: pulse(t, T(970), T(4), T(18), T(6)),
    drop: d >= 1 ? 1 : d < 0.8 ? smooth(d / 0.8) * 1.04 : 1.04 - 0.04 * smooth((d - 0.8) / 0.2), shrink: ramp(t, T(BEAT.shrank), T(14)), point: pulse(t, T(1011), T(5), T(30), T(6)),
  };
};
/** shot 6 THE BUTTON (the room at dusk): turns (the chair's turns: spinning when the wipe lands, dead stop facing front at
 *  1138), smug (0..1 1138-1143: arms folded, earmuffs on, "nailed it"), topple (0..1 1143-1151: he tips over sideways to
 *  screen-left, off the chair, onto the rug at FALL_L), slide (0..1 the empty chair rolls away + slowly spins after) */
export const endAt = (id: number, t: number) => {
  if (id !== 6) return { turns: 0, smug: 0, topple: 0, slide: 0 };
  const f = t * FPS;
  return {
    turns: spinTo(f, BEAT.stop3, 0.06, 6) + (f > BEAT.thud ? 0.25 * smooth((f - BEAT.thud) / 12) : 0), smug: ramp(t, T(BEAT.stop3), T(3)),
    topple: clamp01((f - BEAT.topple) / (BEAT.thud - BEAT.topple)) ** 1.6, slide: ramp(t, T(BEAT.topple + 4), T(10)),
  };
};
/** the office chair's yaw (radians about +y; 0 = facing +z toward the camera) at (id, t) */
export const chairYaw = (id: number, t: number) => 2 * Math.PI * (id === 1 ? hookAt(id, t).turns : id === 6 ? endAt(id, t).turns : 0);
/** the full-frame DIZZY overlay (global frame f; Dizzy.tsx draws fx_vision.tsx SwirlOverlay): swirl (0..1 curly spiral motion
 *  lines round the frame edges + a soft vignette: the peak), ang (radians: the swirl's rotation) */
export const swirlAt = (f: number) => {
  if (f >= BEAT.cut && f < BEAT.wipe1 + 6) { const k = smooth((f - BEAT.cut) / 4) * (1 - smooth((f - (BEAT.wipe1 - 6)) / 12)); return { swirl: 0.85 * k, ang: (f - BEAT.cut) * 0.06 }; }
  if (f < BEAT.stop + 2) return { swirl: 0.35 * (1 - smooth((f - (BEAT.stop - 4)) / 6)), ang: f * 0.44 };
  return { swirl: 0, ang: 0 };
};
/** the SPIN WIPES (global frame f): k (0..1 a radial speed-line ring over the frame, Dizzy.tsx draws fx_vision SpinWipe),
 *  ang (radians: the camera roll at f, the same for both shots of the dissolve) */
export const WIPES: { f0: number; f1: number; into: number }[] = [{ f0: BEAT.wipe1, f1: 834, into: 4 }, { f0: BEAT.wipe2, f1: 1144, into: 6 }];
export const wipeAt = (f: number) => {
  for (const w of WIPES) if (f >= w.f0 && f <= w.f1) { const u = (f - w.f0) / (w.f1 - w.f0); return { k: Math.sin(Math.PI * u) ** 2, ang: 2 * Math.PI * glide(u) }; }
  return { k: 0, ang: 0 };
};

// ---------------- contract points (local to their place) ----------------
/** ROOM: the OFFICE CHAIR (floor centre under the seat; seat top CHAIR_SEAT), BEAN's seat point in it (his card's seat
 *  line; seated head centre 0.83 above = HEAD_L), the round ear X-RAY circle (portal 0 out face, XRAY_D across, facing +z:
 *  over his SCREEN-RIGHT ear, ~0.23 m right of the head centre), where he lands when he topples (FALL_L, shot 6), the TV */
export const CHAIR_L: V3 = [-0.12, 0, -0.62];
export const CHAIR_SEAT = 0.5;
export const BEAN_SEAT_L: V3 = [-0.12, 0.5, -0.6];
export const HEAD_L: V3 = [-0.12, 1.33, -0.58];
export const XRAY_L: V3 = [0.11, 1.31, -0.53];
export const XRAY_D = 0.22;
export const FALL_L: V3 = [-0.78, 0, -0.42];
export const TV_L: V3 = [0.6, 0.62, -0.32];
export const TV_N: V3 = [-0.38, 0, 0.925];
/** the TV screen's basis: r = screen right, u = up, n = TV_N */
export const TV_R: V3 = [TV_N[2], 0, -TV_N[0]];
/** EAR: the three CANALS (centreline circles: centre, radius, plane normal; A = the hero loop facing +z), the canal tube
 *  radius, the AMPULLA bulb (centre, radius) at the bottom of loop A, its round cut-away front window (portal 0 in face,
 *  facing +z), the CRISTA ridge top (y), the CUPULA (base centre on the crista, height, width), the five HAIR-TUFT guys'
 *  soles (HAIRS_L[2] = the EAR GUY), the EAR GUY's little red phone, the NERVE cable riser (x, z, bottom/top y) */
export type Loop = { c: V3; r: number; n: V3 };
export const LOOPS: Loop[] = [
  { c: [0, 2.75, -2.4], r: 1.6, n: [0, 0, 1] },     // A: the hero loop, a loop-the-loop water slide facing the camera
  { c: [-1.35, 4.55, -3.05], r: 1.3, n: [1, 0, 0] }, // B: at right angles (seen edge-on-ish, upper left, behind)
  { c: [1.1, 5.15, -2.9], r: 1.2, n: [0, 1, 0] },    // C: lying flat (upper right, behind)
];
export const CANAL_R = 0.28;
export const AMP_L: V3 = [0, 1.15, -2.4];
export const AMP_R = 1.1;
export const AMPWIN_L: V3 = [0, 1.15, -1.3];
export const AMPWIN_D = 1.9;
export const CRISTA_Y = 0.42;
export const CUPULA_L: V3 = [0, 0.42, -2.4];
export const CUPULA_H = 1.55, CUPULA_W = 1.2;
export const HAIRS_L: V3[] = [-0.58, -0.29, 0, 0.29, 0.58].map((x): V3 => [x, CRISTA_Y, -1.85]);
export const EARPHONE_L: V3 = [0.145, 0.6, -1.72];
export const NERVE_X = 2.9, NERVE_Z = -1.6, NERVE_Y0 = 0.25, NERVE_Y1 = 8.4;
/** BRAIN HQ (EAR place, top floor): floor y, back wall face z; the operator's soles (standing behind the desk, shot 2); the
 *  desk (front-centre on the floor, top 0.8 up); the two desk phones; the EYE GUY's soles; the EYES screen (centre, size,
 *  facing +z: portal 2 OUT face in shot 5); the round SPIN-O-METER (centre, diameter); the EAR CAM monitor (centre, size);
 *  the jack plugs; the swivel chair of the DANCER's operator (shot 5; floor centre, seat 0.48 up) */
export const HQ_FLOOR = 7.6, HQ_BACK = -2.1;
export const OPERATOR_L: V3 = [0, 7.6, -1.55];
export const DESK_L: V3 = [0, 7.6, -1.05];
export const DESK_TOP = 0.8;
export const PHONE_EAR_L: V3 = [-0.55, 8.42, -1.12];
export const PHONE_EYE_L: V3 = [0.55, 8.42, -1.12];
export const EYEGUY_L: V3 = [1.08, 7.6, -0.9];   // (qa) in from the frame edge + forward: his eyeball sits UNDER the SPIN-O-METER, not on it
export const EYES_L: V3 = [-0.35, 9.5, -2.08];
export const EYES_W = 1.5, EYES_H = 0.84;
export const SPINO_L: V3 = [1.3, 9.55, -2.06];
export const SPINO_D = 0.62;
export const EARCAM_L: V3 = [-1.75, 9.35, -2.07];
export const EARCAM_W = 0.62, EARCAM_H = 0.44;
export const PLUG_EAR_L: V3 = [1.6, 8.75, -2.05];
export const PLUG_EYE_L: V3 = [1.88, 8.75, -2.05];
export const OPCHAIR_L: V3 = [-1.18, 7.6, -0.85];   // (cam) beside the desk (behind it she was hidden below the shoulders)
/** STAGE: the dancer's soles (centre stage, in the spot), the BRAIN SCAN lightbox (its LANDED centre, size (same aspect
 *  as the EYES screen), facing +z: portal 2 IN face; it flies in from SCAN_FROM_Y), the flown sun / moon track (y, z, x0..x1) */
export const DANCER_L: V3 = [0, 0, -1.2];
export const SCAN_L: V3 = [0, 3.6, -2.0];
export const SCAN_W = 1.6, SCAN_H = (1.6 * 0.84) / 1.5;
export const SCAN_FROM_Y = 9.0;
export const SUNTRACK = { y: 3.2, z: -4.7, x0: -3.2, x1: 3.2 };   // (cam) y 4.7 sat above the stage wide

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Ro = at(ROOM), Eo = at(EAR), So = at(STAGE);
// RULE 2: every move is a glide (CAMS) or a RIDE that LANDS before its key word. Key-word frames: spin 0 ten 16 stop 36 |
// stopped 70 | ears 109 | three 164 tiny 172 fluid 191 | hairs 223 | spin 254 sloshes 295 bends 315 | brain 357 turning 386 |
// stop 433 | fluid 479 swirling 497 | still spinning 557 | eyes 598 not 640 | believe 708 | WHOA 743 ROOM IS SPINNING 775-798
// (PEAK) | now 817 weird 826 | ballet 853 spin 879 day 898 | barely 925 dizzy 940 | years 973 shrank 998 | feels 1040 |
// stopped 1083 listening 1092 ears 1113.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- PORTALS: a push INTO a flat face that continues, across the dissolve, as a push toward a matching face in the
// next place (same normalised dolly line in each face's own basis: the two faces sit at the SAME screen position + size on
// every frame of the dissolve). See headrush/story.ts.
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };            // a face looking +z (the camera in front)
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; f1: number; kEnd: number; fov: number; u0: V3; dir: V3; out: Face; inn: Face };
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const inB = (v: V3, b: Basis): V3 => [dot(v, b.r), dot(v, b.u), dot(v, b.n)];
const ofB = (v: V3, b: Basis): V3 => [v[0] * b.r[0] + v[1] * b.u[0] + v[2] * b.n[0], v[0] * b.r[1] + v[1] * b.u[1] + v[2] * b.n[1], v[0] * b.r[2] + v[1] * b.u[2] + v[2] * b.n[2]];
const mkPortal = (f0: number, f1: number, kEnd: number, rest: CK, out: Face, inn: Face): Portal => ({
  f0, f1, kEnd, fov: rest.fov, out, inn,
  u0: inB([(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w], out.b),
  dir: inB([rest.look[0] - rest.pos[0], rest.look[1] - rest.pos[1], rest.look[2] - rest.pos[2]], out.b),
});
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side], d = ofB(Q.u0, o.b), v = ofB(Q.dir, o.b);
  const pos: V3 = [o.c[0] + o.w * k * d[0], o.c[1] + o.w * k * d[1], o.c[2] + o.w * k * d[2]];
  return K(f, pos, [pos[0] + v[0], pos[1] + v[1], pos[2] + v[2]], Q.fov);
};
const portalK = (Q: Portal, f: number) => 1 + (Q.kEnd - 1) * glide((f - Q.f0) / (Q.f1 - Q.f0));
// ---- shot 1: the hook (the golden room; cameras in front z 0.3..2.4, looking -z) ----
const C1wide = (f: number, d = 0) => K(f, Ro(-0.1, 1.15, 2.2 - 0.06 * d), Ro(-0.12, 0.95, -0.62), 50);                // BEAN spinning in the chair: "Spin around ten times and stop." (0-48): still through "stop" (36)
const C1mid = (f: number, d = 0) => K(f, Ro(-0.05, 1.34, 1.9 - 0.06 * d), Ro(-0.05, 1.3, -0.6), 50);   // (qa) back + up a little: his raised arms in frame, less of the near seat                  // (cam) BEAN smug, head + chest + the X-RAY: "You stopped..." (70) "your ears didn't" (109)
const C1push = (f: number) => K(f, Ro(XRAY_L[0], XRAY_L[1] + 0.02, 0.32), Ro(...XRAY_L), 50);                         // onto the ear x-ray circle (portal 0 rest pose)
const PORTAL0 = mkPortal(BEAT.portal0, 150, 0.3, C1push(BEAT.portal0), { id: 1, c: Ro(...XRAY_L), w: XRAY_D, b: FRONT }, { id: 2, c: Eo(...AMPWIN_L), w: AMPWIN_D, b: FRONT });
// ---- shot 2: the ear cavern + BRAIN HQ (one place; cameras OUTSIDE the open front, looking -z; RIDEs along the nerve) ----
const C2wide = (f: number, d = 0) => K(f, Eo(0.3, 3.0, 7.0 - 0.1 * d), Eo(0.2, 2.85, -2.4), 50);                          // the cavern: the THREE loops: "three tiny loops of fluid" (164-205)
const C2amp = (f: number, d = 0) => K(f, Eo(0.05, 1.12, 1.6 - 0.08 * d), Eo(0, 1.0, -2.1), 46);                         // the AMPULLA + the cupula + the hair-tufts: "lined with hairs" (223) ... "bends the hairs" (315-339)
const C2ear = (f: number, d = 0) => K(f, Eo(0.07, 0.86, -0.45 - 0.04 * d), Eo(0.04, 0.74, -1.85), 44);                   // (cam) the EAR GUY on the red phone: "Ears: still spinning!" (530-590)
const C2hq = (f: number, d = 0) => K(f, Eo(0.22, 9.05, 3.25 - 0.08 * d), Eo(0.22, 8.97, -1.6), 54);                        // BRAIN HQ: operator, desk + phones, EYES screen, SPIN-O-METER: "Brain: we're turning!" (357-400) "Then you stop" (433)
const C2op = (f: number, d = 0) => K(f, Eo(0.05, 8.78, 2.0 - 0.06 * d), Eo(0, 8.55, -1.6), 50);   // (qa) lower: the EYES DEPT. banner off the watermark                        // (cam) push in on the operator: "who do I believe?!" (708)
const RIDE2a: Path = { k: [C2amp(334, 1), K(345, Eo(1.7, 4.6, 4.2), Eo(2.2, 4.8, -1.6), 52), C2hq(356)], rest: [true, true] };              // ampulla -> HQ up the nerve: "Brain:" lands 356
const RIDE2b: Path = { k: [C2hq(450, 1), K(463, Eo(1.7, 4.4, 4.2), Eo(2.2, 4.2, -1.6), 52), C2amp(476)], rest: [true, true] };              // HQ -> ampulla (down the nerve): "fluid" lands 476
const RIDE2c: Path = { k: [C2ear(584, 1), K(600, Eo(1.7, 4.6, 4.2), Eo(2.2, 4.8, -1.6), 52), C2hq(616)], rest: [true, true] };              // ampulla -> HQ: "Eyes:" (598) over the ride, lands 616 before "no" (629)
// ---- shot 3: THE PEAK (the room, BEAN in the chair; the orbit is applied in camAt) ----
const C3peak = (f: number, d = 0) => K(f, Ro(-0.12, 1.34, 1.55 - 0.06 * d), Ro(-0.1, 1.3, -0.6), 48);                   // "Whoa... the room is spinning!" (743-798)
const C3in = (f: number) => K(f, Ro(-0.12, 1.33, 0.45), Ro(-0.12, 1.3, -0.6), 48);                                     // SPIN WIPE 1: spiral in on his face (800-823)
// ---- shot 4: THE TURN (the stage; cameras in the house) ----
const C4in = (f: number) => K(f, So(0, 1.55, 1.4), So(0, 1.4, -1.2), 48);                                               // SPIN WIPE 1 in: close on the dancer, rolling (811-834)
const C4wide = (f: number, d = 0) => K(f, So(0, 1.7, 4.8 - 0.1 * d), So(0, 1.25, -1.2), 48);   // (qa) further back + framed lower: her feet sit above the caption band, more stage around her                           // the stage: dancer in the spot + the cyc (sun/moon): "weird part" (826) ... "barely get dizzy" (940)
const C4scan = (f: number, d = 0) => K(f, So(0, 2.4, 2.55 - 0.06 * d), So(0, 2.5, -1.6), 50);                            // the dancer + the BRAIN SCAN above her: "shrank" (998) ... "feels it" (1040)
const C4push = (f: number) => K(f, So(0, SCAN_L[1], SCAN_L[2] + 3.05), So(...SCAN_L), 50);                              // onto the scan (portal 2 rest pose)
const PORTAL2 = mkPortal(BEAT.portal2, 1072, 0.3, C4push(BEAT.portal2), { id: 4, c: So(...SCAN_L), w: SCAN_W, b: FRONT }, { id: 5, c: Eo(...EYES_L), w: EYES_W, b: FRONT });
// ---- shot 5: THE DANCER'S HQ (calm) ----
const C5hq = (f: number, d = 0) => K(f, Eo(-0.78, 8.9, 2.4 - 0.06 * d), Eo(-0.82, 8.62, -1.2), 50);                        // her operator: earmuffs, tea: "stopped listening" (1083) "ears" (1113)
const C5in = (f: number) => K(f, Eo(-1.15, 9.0, 1.55), Eo(-1.18, 8.72, -0.85), 48);   // (qa) back + up: her chair back no longer fills the lens                                               // SPIN WIPE 2: push in on her spinning chair (1112-1134)
// ---- shot 6: THE BUTTON (the room at dusk) ----
const C6in = (f: number) => K(f, Ro(-0.12, 1.2, 0.7), Ro(-0.12, 1.05, -0.6), 48);                                       // SPIN WIPE 2 in: close on BEAN spinning (1122-1144)
const C6wide = (f: number, d = 0) => K(f, Ro(-0.3, 1.0, 1.75 - 0.04 * d), Ro(-0.35, 0.75, -0.6), 50);                   // BEAN stops, smug ...
const C6fall = (f: number, d = 0) => K(f, Ro(-0.72, 0.95, 1.9 - 0.04 * d), Ro(-0.88, 0.5, -0.5), 54);   // (qa) further left + wider: his face lands in frame                 // (cam) ... pans with him as he topples to FALL_L (he was cut off on the left)
export const CAMS: Record<number, CK[]> = {
  1: [C1wide(0), C1wide(48, 1), C1mid(64), C1mid(110, 1), C1push(BEAT.portal0)],
  2: [portalPose(PORTAL0, "inn", PORTAL0.kEnd, 150), C2wide(164), C2wide(196, 1), C2amp(212), C2amp(334, 1), C2hq(356), C2hq(450, 1), C2amp(476), C2amp(516, 1),
    C2ear(528), C2ear(584, 1), C2hq(616), C2hq(668, 1), C2op(700), C2op(741, 1)],
  3: [C3peak(BEAT.cut), C3peak(796, 1), C3in(823)],
  4: [C4in(811), C4wide(838), C4wide(954, 1), C4scan(970), C4scan(1028, 1), C4push(BEAT.portal2)],
  5: [portalPose(PORTAL2, "inn", PORTAL2.kEnd, 1072), C5hq(1084), C5hq(1112, 1), C5in(1134)],
  6: [C6in(1122), C6wide(1143), C6fall(1153), C6fall(1155, 0.5)],
};
/** per shot: the RIDEs (continuous flights through several keys; used inside [first key, last key], CAMS holds their
 *  end keys): up / down the nerve cable between the ampulla and BRAIN HQ */
export const RIDE: Record<number, Path[]> = { 2: [RIDE2a, RIDE2b, RIDE2c] };
/** per shot: the portal pushes (used from their f0 / through the dissolve) */
const PORTALS: Portal[] = [PORTAL0, PORTAL2];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.stop, 0.012], [BEAT.spin, 0.012], [BEAT.peakFace, 0.02], [BEAT.shrank, 0.008], [BEAT.thud, 0.014]];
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
  // THE PEAK: the camera orbits BEAN about the chair's vertical axis (his card keeps facing it): the room swings round him
  if (id === 3) {
    const P = peakAt(id, f / FPS), a = P.orbit, cx = ROOM[0] + CHAIR_L[0], cz = ROOM[2] + CHAIR_L[2];
    const rot = (p: V3): V3 => [cx + (p[0] - cx) * Math.cos(a) + (p[2] - cz) * Math.sin(a), p[1], cz - (p[0] - cx) * Math.sin(a) + (p[2] - cz) * Math.cos(a)];
    c.pos = rot(c.pos); c.look = rot(c.look); c.roll += P.wobble;
  }
  // the SPIN WIPES: both shots of the dissolve roll by the SAME angle (mod 2 pi): the outgoing 0 -> 2 pi, the incoming -2 pi -> 0
  for (const w of WIPES) {
    if (f < w.f0 || f > w.f1) continue;
    const ang = wipeAt(f).ang;
    if (id === w.into - 1) c.roll += ang;
    else if (id === w.into) c.roll += ang - 2 * Math.PI;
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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.35], [TOTAL, 0.35]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
