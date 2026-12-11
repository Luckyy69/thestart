// "Mirror Eyes" (SACCADIC SUPPRESSION + CHRONOSTASIS): Bean Stories short, timed to ~/saccade-short/voice/words.json (97 words, the last word
// "facts." ends 34.53 s = frame 1036; voice.wav 34.85 s; a 1.0 s pause is already in the voice before "Now the weird part" (~592-644)).
// TOTAL 1076 frames (35.87 s) = the voice + a ~1.3 s loop tail (the FOLLOW sign poofs away, BEAN steps back up to the glass and squints at
// his reflection = frame 0). The mix is exactly MIX_SAMPLES = 1721600 samples at 48 kHz.
// THE FACT (SCRIPT.md): your eyes jump (saccades) ~3 times a second, and the brain cuts vision during every jump (saccadic suppression: Matin
// 1974; Burr, Morrone & Ross 1994), so in a mirror you can NEVER see your own eyes move, while a friend watching sees them jump every time
// (Ibbotson & Krekelberg 2011). THE TWIST (chronostasis, Yarrow et al. 2001): the brain does not show you the gap; it back-fills it with what
// comes next (the new image is antedated to the start of the jump), which is why a clock's first second looks too long. "Your brain edits
// your life... and you never notice the cut."
//
// ===================== THE MIRROR-CAM (lead-owned convention; EVERYONE must respect it) =====================
// THE BATHROOM's mirror is a tall, framed, floor-standing "dressing-room" mirror IN the bathroom's FRONT wall (the glass plane at z = MIRROR_Z,
// facing -z into the room). BEAN stands in the room and faces +z (toward the glass). THE MIRROR-CAM (shots 1, 4, 5, 6) sits on the far side of
// the glass (z > MIRROR_Z, "inside the mirror") and looks back at him THROUGH the glass opening: what we see = what HE sees in the mirror
// (frontal, centred, framed by the bulb-lined mirror frame). So the viewer IS his reflection: his eyes look straight into the lens. There is
// NO mirrored room and NO reflection card: the mirror world is the camera's side. Sets build the mirror wall double-faced (tiles on both
// faces) + the framed opening + a plain closed "mirror-side" space round the camera (floor, side walls, ceiling: never a void). The FRIEND
// shot (2) is the only camera INSIDE the bathroom (the third-person view: the eyes visibly JUMP).
// THE GAP (shot 1, his own view): on every saccade his pupils VANISH for GAP_N frames (blank white eyes) and the glass dims under a soft grey
// veil (<= 0.35, NEVER black, the frame + bulbs stay lit), then the pupils are simply AT the new place: he can't see them move.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact in line one ("You've never seen your own eyes move."), the viewer TRIES IT (63-352), building to ONE twist: "Your
//   brain edits your life... and you never notice the cut."
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("mirror" 107, "left" 147, "right" 198, "can't" 317, "jump" 399,
//   "off" 497, "gap" 707, "clock's" 814, "long" 856, "cut" 961): glides >= 18 frames, eased, never a whip, never through a wall or a prop +
//   5 HARD CUTS (353 "But a friend" THE FRIEND (inside the bathroom); 457 "Your brain" THE BOOTH; 888 "Your brain edits" back to the mirror:
//   LIFE; 930 "and you never notice the cut" THE MEME (in); 984 "Follow" (meme out)) + THE LOOP (1075 flows into 0). No dissolves.
// 3 LIGHT low sun, long shadows, blue shade, haze: THE BATHROOM ("bath": the late low sun through the FROSTED WINDOW in the back wall behind
//   him (a warm backlight + rim, long shadows toward the mirror), the warm VANITY BULBS round the mirror on his face, blue shade in the
//   corners + the tub, STEAM haze) -> THE BOOTH inside his head ("booth": the low sun through the PORTHOLE + console lamps, cool blue shade)
//   -> **THE TURN "Now the weird part" (644, THE BOOTH, C3turn STILL): the EDITOR yanks the big FILM PROJECTOR's lever: CLACK, its lamp BURSTS
//   on and a warm, soft-edged beam floods the dim booth (LOOK_RAMPS booth -> projector 644-662): the cause (the editor + the projector lamp)
//   and the effect (the warm flood + the beam on the shut eye-window) in ONE frame** -> LIFE + THE MEME + FOLLOW = exactly the hook's "bath".
// 4 FACES one feeling per line; THE MEME ONLY at the peak: HARD CUT in at 930 ("and you never notice the cut"), out on the HARD CUT 984:
//   THE SPLICED FACE: BEAN at the mirror, his head + body cut HORIZONTALLY through the bridge of the nose like a badly spliced film frame (a
//   strip of clear splice tape with sprocket notches across it): the TOP half (hair, brows, eyes) is from the moment he NOTICED (huge,
//   horrified eyes rolled DOWN at the seam, brows up, a sweat bead) and it sits MEME_SHIFT to the side of the BOTTOM half, which is still in
//   the happy toothbrushing frame (a blissful foamy smile, cheeks bobbing, the brush still scrubbing). On "cut" (961) the seam SNIPS: a scrap
//   of black film (the missing gap frame) drops out of it and flutters down. New: no earlier short used it (float = the forced grin + twitch;
//   rumble = tongue-out rock star; ghost = see-through horror; shower = diva; twonose = deadpan mugshot; ruler = swoon; eigengrau = head lid;
//   swallow = sunglasses; nose = cross-eyes; onion = tear fountains; blind = hands-on-cheeks; finger = x-ray bones; headrush = toilet strain;
//   blush = tomato red; voice = heart eyes; tickle = laugh explosion; sneeze = shockwave; chili = bulging eyes; hangry = rage).
// Every character GENERIC: BEAN; THE FRIEND (a generic bean, a different look: curly ginger hair, round glasses, a green hoodie); THE
// OPERATOR (a tiny bean in a cream lab coat + a headset, no letters); THE EDITOR (a bean in a green eyeshade visor, rolled sleeves, a pencil
// behind the ear). No logos, no brands, no platform UI; the FOLLOW sign is a generic pink pill on a pole.
// Watermark + captions on (Mirror.tsx).
// World units metres. PLACES (separate world offsets):
//   BATH = HOME (0,0,0)   THE BATHROOM (shots 1 hook + the mirror test, 2 the friend, 4 life, 5 THE MEME, 6 follow = THE LOOP): a cosy tiled
//                         bathroom; the bulb-lined mirror in the FRONT wall (BEAN faces it, +z), the frosted window + the tub on the back wall,
//                         the doorway (the friend) in the screen-left side wall. The mirror-cam lives on the camera side of the mirror wall.
//   BOOTH (1000,0,0)      THE BOOTH inside his head (shot 3): a cosy projection / control booth: the round EYE-WINDOW (his view, with an
//                         iris shutter), the VISION SWITCH (ON / OFF) + the tiny OPERATOR, the porthole (the low sun), the wall CLOCK, the
//                         FILM PROJECTOR + THE EDITOR, the LIGHTBOX editing table with the film strip.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1076;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1721600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
/** alias: the bathroom IS the home place */
export const BATH: V3 = HOME;
export const BOOTH: V3 = [1000, 0, 0];

/** THE PAUSE (frames, [a, b)): the 1.0 s of silence after "...three times a second." (591) before "Now the weird part" (644): the operator
 *  has collapsed over the console, panting; the editor walks to the projector + reaches for its lever (a comic beat, a STILL camera from 620).
 *  CAP_OFF = captions hidden (none in this short: [0, 0]). */
export const PAUSE: [number, number] = [592, 644];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP period. 1076 = 4 x 269 (269 is prime), so NO useful integer period divides it: every periodic idle in a looping shot (1, 6:
 *  breathing, bulb flicker, steam drift, foot tap...) is written as a function of cyc(f) = frac(loopF(f) * LOOP_N / TOTAL) (LOOP_N = 29 whole
 *  cycles per loop: one cycle = RING_P = 37.1 frames), or is still (equal) at 0 and 1076. */
export const LOOP_N = 29;
export const RING_P = TOTAL / LOOP_N;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK + THE MIRROR TEST (the bathroom; MIRROR-CAM: C1hook STILL 0-88 -> glide -> C1test STILL 106-353) ----
  youve: 0,       // frame 0 = the SCROLL-STOPPER = THE LOOP's landing: BEAN BIG, CENTRED, head-to-toe, framed by the bulb-lined mirror, nose almost
                  //   on the glass (BEAN_HOOK_L), leaning in, SUSPICIOUS: a hard squint, one brow up, lips pursed, staring straight into the lens
                  //   (= his reflection = the viewer). The squint deepens on "eyes" (34); he pulls back a touch on "move." (41), unconvinced
  eyes: 34,
  move: 41,
  try: 63,        // "TRY (63) IT (73).": a cheeky grin, brows up, he POINTS at the lens (63-90): the "you" hand (the INDEX straight at the lens,
  it: 73,         //   foreshortened, the other three curled, the thumb on top; never upright, never the middle); a little wink-nod on "it" (73)
  look: 96,       // "LOOK in a MIRROR (107)...": he hops BACK from the glass to BEAN_L (88-104) while the camera glides in (88-106: C1hook -> C1test);
  mirror: 107,    //   the steam on the glass edges: he wipes a clear patch with his open palm (96-108, two circles); "mirror" lands on the still
  at: 138,        // "AT your LEFT (147) EYE...": he leans in, concentrating; SACCADE 147: his pupils snap to HIS left eye (screen-right): THE GAP
  left: 147,      //   (pupils gone for GAP_N frames + the glass veil) then they are simply there
  now: 186,       // "NOW your RIGHT (198) EYE.": SACCADE 198 to his right eye (screen-left) with THE GAP; a tiny "?" moment: he blinks + frowns
  right: 198,     //   at his reflection (206-220: brows knot, head tilt), suspicious again (no "?" lettering: a drawn head-tilt + brow only)
  back: 224,      // "BACK and FORTH (235).": SACCADES 226 + 236, each with THE GAP; he squints harder
  forth: 235,
  see: 267,       // "SEE them MOVE (279)?": he TRIES: nose closer, eyes darting fast: SACCADES 272 / 280 / 288 / 296 / 304, each a GAP; rising
  move2: 279,     //   strain (cheeks puffed, sweat, a vein-free frown)
  cant: 317,      // "You CAN'T (317).": SACCADE 317 back to centre + he pulls back ANNOYED: hands on HIPS (never crossed over the chest), cheeks
                  //   puffed, a scowl at the mirror, a foot tap (cyc), a tiny steam puff from each ear (321-345), held to the cut
  // ---- shot 2 THE FRIEND (HARD CUT 353; INSIDE the bathroom, C2friend STILL 353-457) ----
  but: 353,       // "BUT a FRIEND (361) WATCHING (370) you SEES them JUMP (399) every single time.": the third-person view: BEAN at the mirror (3/4,
  friend: 361,    //   his face toward the lens), the FRIEND peeks in at the doorway behind him (356-372: leans in round the jamb, curious). BEAN keeps
  watching: 370,  //   testing: his eyes ZIP left <-> right (no gap here: the friend SEES them move) with speed lines + a springy "boing" per jump:
  jump: 399,      //   ZIPS 388 / 398 / 408 / 418 / 428 / 436 / 444 / 450; the friend's eyes follow them like a tennis match (388-410), then he
  every: 409,     //   SNORTS (412: an open hand over his mouth) and cracks up (428-456: doubled over, holding the jamb with his other hand)
  time: 428,
  // ---- shot 3 THE BOOTH (HARD CUT 457; C3switch STILL 457-600 -> glide -> C3turn STILL 620-668 -> glide -> C3gap STILL 688-788 -> glide ->
  //      C3clock STILL 806-888) ----
  brain: 463,     // "Your BRAIN SWITCHES (472) your VISION OFF (497) during EVERY (511) JUMP (519)...": inside his head: the tiny OPERATOR at the big
  switches: 472,  //   VISION SWITCH (a chunky toggle lever on a console, the plate "ON" | "OFF"); the round EYE-WINDOW shows his live view (his own
  vision: 487,    //   face in the mirror). He grabs the lever grip (472-486), winds up, and THROWS it to OFF on "off" (497): the eye-window's iris
  off: 497,       //   shutter SNAPS shut (dark, the brass iris blades), the window's lamp ring dims; ON again 503 (the view is back, the eyes MOVED);
  every2: 511,    //   OFF 511 / ON 515, OFF 519 / ON 523 (one OFF per jump)
  jump2: 519,
  about: 554,     // "ABOUT THREE (561) TIMES a SECOND (579).": THE FRENZY: OFF at 556 / 566 / 576 / 586 (3 per second), ON 4 frames after each;
  three: 561,     //   the operator flips faster + faster, sweat flying, the headset askew; the last OFF (586) STAYS off
  second: 579,
  pause: 592,     // THE PAUSE (592-644, silence): the operator collapses over the console (594-606), panting; the EDITOR (by the projector)
                  //   flexes his open hands, reaches for the PROJECTOR LEVER (628-640)
  now2: 644,      // "NOW the WEIRD (652) PART (660).": THE TURN: the editor YANKS the lever (644): CLACK, the projector lamp BURSTS on, the reels
  weird: 652,     //   spin, a warm soft beam floods the booth (644-662) and paints the NEXT frame (his face, the eyes already moved) onto the shut
  part: 660,      //   iris of the eye-window (652-668): the operator lifts his head, stunned
  doesnt: 684,    // "It DOESN'T SHOW you the GAP (707)...": the LIGHTBOX (an editing table with a lit, tilted glass top): the FILM STRIP of his view:
  gap: 707,       //   three big frames [eyes-left] [BLACK GAP] [eyes-right]; the editor (arrived 662-690) taps the black frame; it pulses (690-733)
  fills: 739,     // "it FILLS (739) it with what COMES NEXT (768).": the editor SNIPS the black frame out (scissors 736-742), it lifts + drops into
  comes: 760,     //   the bin (742-760); he slides a COPY of the NEXT frame (eyes-right) into the hole (750-768) and presses splice TAPE over it
  next: 768,      //   (764-774): the strip now reads [eyes-left] [eyes-right] [eyes-right]: the gap is gone, filled with "what comes next"
  thats: 797,     // "That's why a CLOCK'S (814) FIRST second looks too LONG (856).": the booth's wall CLOCK (no numerals): it has ticked normally
  clocks: 814,    //   all through the shot (every 30 frames); the operator glances up at it (806-816): the second hand jumps to the next tick (816)
  first: 825,     //   and STALLS there, STRETCHED (816-862: the hand trembles + bends like taffy, ~1.5x a second), the operator squints at it ("huh?",
  long: 856,      //   840-870), then it ticks on normally (862, 882)
  // ---- shot 4 LIFE (HARD CUT 888; MIRROR-CAM C4life STILL 888-930) ----
  edits: 902,     // "Your brain EDITS (902) your LIFE (914)...": BEAN at the mirror brushing his teeth, blissful (888-901); TWO DELIBERATE JUMP-CUTS
  life: 914,      //   of BEAN only (the camera + the set never move; a white splice flash + a "schlick"): 902 he is suddenly holding a yellow RUBBER
                  //   DUCK up beside his cheek, cheesy grin; 914 suddenly mid-GARGLE (head tipped back, cheeks puffed, a cup in his hand). These two
                  //   are the ONLY pose snaps in the short.
  // ---- shot 5 THE MEME (HARD CUT 930 in, 984 out; MIRROR-CAM C5meme STILL) ----
  and: 930,       // "AND you NEVER NOTICE (948) the CUT (961).": THE SPLICED FACE (rule 4) on the cut frame; the eyes stare DOWN at the seam (930-944),
  notice: 948,    //   then roll UP to the lens (948: "notice": a frozen, horrified stare at the viewer) while the bottom half keeps brushing happily;
  cut: 961,       //   "cut" (961): SNIP: the seam twitches and a scrap of BLACK film drops out of it and flutters down (961-983)
  // ---- shot 6 FOLLOW + THE LOOP (HARD CUT 984; MIRROR-CAM C6follow STILL 984-1040 -> glide -> C1hook STILL 1062-1076) ----
  follow: 984,    // "FOLLOW for more weird body FACTS (1023).": whole again (relieved), BEAN holds the FOLLOW sign up on its pole in his LEFT hand
  facts: 1023,    //   (screen-right, beside his head, never across his face) from the cut frame (a dip + up 984-994); a proud grin; a sly eye-flick
                  //   at the sign (1010-1018)
  loop: 1040,     // THE LOOP: the sign POOFS away (1040-1046: it shrinks into a puff, never a 1-frame pop), he steps up to the glass (1046-1062),
  end: 1076,      //   leans in + squints = frame 0 (1062-1076)
} as const;

export type Look = "bath" | "booth" | "projector";
export type Place = "bath" | "booth";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 353, look: "bath", place: "bath", light: "golden" },      // THE HOOK + THE MIRROR TEST: "You've never seen your own eyes move. ... You can't." (0-330)
  { id: 2, a: 353, b: 457, look: "bath", place: "bath", light: "golden" },    // THE FRIEND (HARD CUT): "But a friend watching you sees them jump every single time." (353-441)
  { id: 3, a: 457, b: 888, look: "booth", place: "booth", light: "golden" },  // THE BOOTH (HARD CUT; booth -> projector 644-662): "Your brain switches ... looks too long." (457-869)
  { id: 4, a: 888, b: 930, look: "bath", place: "bath", light: "golden" },    // LIFE (HARD CUT): "Your brain edits your life..." (888-927)
  { id: 5, a: 930, b: 984, look: "bath", place: "bath", light: "golden" },    // THE MEME (HARD CUT in + out): "and you never notice the cut." (930-971)
  { id: 6, a: 984, b: 1076, look: "bath", place: "bath", light: "golden" },   // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (984-1036)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["booth", "projector", 644, 662, "booth"],   // THE TURN "Now the weird part": the editor yanks the projector lever, the lamp bursts on, the warm beam floods the booth
];
/** shots that share another shot's (frozen) sun: every bathroom shot shares shot 1's (one sun for one bathroom; THE LOOP 6 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 4: 1, 5: 1, 6: 1 };
export const CUTS = [353, 457, 888, 930, 984];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + FOLLOW (6) share the hook spot + light; THE LOOP: endAt at 1076 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 6;
/** every bathroom shot */
export const inBath = (id: number) => SHOTS[id - 1].place === "bath";
/** the shots seen through the mirror (the MIRROR-CAM: the camera on the far side of the glass) */
export const MIRROR_SHOTS = [1, 4, 5, 6];
export const inMirror = (id: number) => MIRROR_SHOTS.includes(id);
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Mirror.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** CUMULATIVE ramp (QA lesson: cumulative effects only ever GROW, never flicker back): a monotonic smooth climb f0 -> f1 */
export const grow = (f: number, f0: number, f1: number) => smooth((f - f0) / (f1 - f0));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period RING_P = 37.1 frames): seamless across THE LOOP */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle) */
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

// ---------------- THE GAZE + THE GAP (shared by every module that draws his eyes: cast BEAN, the eye-window picture, the film frames) --------
/** how many frames his pupils are GONE on a saccade seen from his own view (shot 1: THE GAP) */
export const GAP_N = 3;
/** frames the pupils take to TRAVEL on a zip seen from outside (shot 2: the friend's view; speed lines) */
export const ZIP_N = 3;
/** the SACCADES: [frame, target gaze x] (x in HIS frame: +1 = toward HIS LEFT eye = screen-RIGHT in the mirror-cam, -1 = his right eye =
 *  screen-left, 0 = straight ahead). Shot 1 = seen from his own view (THE GAP), shot 2 = seen by the friend (ZIPS). */
export const SACC: Record<number, [number, number][]> = {
  1: [[147, 1], [198, -1], [226, 1], [236, -1], [272, 1], [280, -1], [288, 1], [296, -1], [304, 1], [317, 0]],
  2: [[388, 1], [398, -1], [408, 1], [418, -1], [428, 1], [436, -1], [444, 1], [450, -1]],
};
/** BEAN's gaze (shots 1, 2; 0 elsewhere unless a shot's state says so): x (-1..1, HIS frame), y (-1 up .. 1 down), blank (1 = the pupils are
 *  GONE: THE GAP, shot 1 only), gap (0..1 the glass veil strength, shot 1 only: 1 on the saccade frame, fading over GAP_N frames), zip (0..1
 *  the pupils are TRAVELLING: shot 2 only; draw speed lines + a smear while > 0), jump (envelope at the latest saccade: the boing / snap) */
export const gazeAt = (id: number, t: number) => {
  const f = t * FPS, L = SACC[id];
  const Z = { x: 0, y: 0, blank: 0, gap: 0, zip: 0, jump: 0 };
  if (!L) return Z;
  let x = 0, prev = 0, last = -1e9;
  for (const [sf, tx] of L) { if (f >= sf) { prev = x; x = tx; last = sf; } }
  const d = f - last;
  if (id === 1) {
    // his own view: the pupils simply ARE at the new place after the gap (no travel)
    // (QA B11) the veil is a HARD 3-frame step with the blank pupils (a deliberate cut): 0 on the return frame (never a fading tail)
    const blank = d >= 0 && d < GAP_N ? 1 : 0, gap = blank;
    return { x, y: 0, blank, gap, zip: 0, jump: wob(f, last, 1, 4) };
  }
  // the friend's view: the pupils TRAVEL over ZIP_N frames (fast, eased) with speed lines
  const u = d >= 0 && d < ZIP_N ? smooth(d / ZIP_N) : 1;
  return { x: prev + (x - prev) * u, y: 0, blank: 0, gap: 0, zip: d >= 0 && d < ZIP_N + 1 ? 1 - d / (ZIP_N + 1) : 0, jump: wob(f, last, 1, 5) };
};

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE HOOK + THE MIRROR TEST (shot 1, the bathroom, MIRROR-CAM). Values at frame 0 == endAt(6) at 1076 (THE LOOP).
 *  lean (0..1 leaning in toward the glass: 1 at 0 = nose almost on it), chin (0..1 his LEFT fist rubbing his chin: 1 at 0, down 46-60), squint (0..1 the suspicious squint: 1 at 0, harder on "eyes" 34
 *  (1.2), eased off 41-62), browUp (0..1 his screen-left brow up: 1 at 0), purse (0..1 pursed lips at 0), point (0..1 the "you" point at the
 *  lens 63-90), grin (0..1 cheeky 62-96), step (0..1 the hop BACK from BEAN_HOOK_L to BEAN_L 88-104), wipe (0..1 the open-palm wipe of the
 *  steam 96-108; the circles are cast's), focus (0..1 leaning in + concentrating 138-310), huh (0..1 the "?" moment 206-220: a head tilt +
 *  a knotted brow), tries (0..1 the strain of trying 267-310), annoyed (0..1 hands on hips + scowl 317-352, held), huff (0..1 puffed cheeks
 *  + the ear steam puffs 321-345). The eyes = gazeAt(1, t). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { lean: 0, squint: 0, browUp: 0, purse: 0, chin: 0, point: 0, grin: 0, step: 0, wipe: 0, focus: 0, huh: 0, tries: 0, annoyed: 0, annoyedArms: 0, huff: 0 };
  if (id !== 1) return Z;
  return {
    lean: keys(f, [[0, 1], [38, 1], [48, 0.7], [62, 0.7], [70, 0.85], [88, 0.85], [100, 0]])[0], squint: keys(f, [[0, 1], [30, 1], [36, 1.2], [42, 1.2], [52, 0.5], [62, 0]])[0],
    browUp: keys(f, [[0, 1], [52, 1], [62, 0]])[0], purse: keys(f, [[0, 1], [52, 1], [60, 0]])[0], chin: keys(f, [[0, 1], [46, 1], [60, 0]])[0], point: keys(f, [[62, 0], [72, 1], [84, 1], [94, 0]])[0],
    grin: pulse(T(f), T(62), T(5), T(24), T(6)), step: glide((f - 88) / 16), wipe: pulse(T(f), T(96), T(3), T(8), T(3)),
    focus: ramp(T(f), T(138), T(8)) * (1 - ramp(T(f), T(312), T(5))), huh: pulse(T(f), T(206), T(4), T(8), T(4)), tries: ramp(T(f), T(267), T(10)) * (1 - ramp(T(f), T(312), T(5))),
    annoyed: ramp(T(f), T(309), T(6)), annoyedArms: ramp(T(f), T(310), T(13)), huff: pulse(T(f), T(321), T(4), T(16), T(6)),
  };
};
/** THE FRIEND (shot 2, the bathroom, the camera INSIDE the room). peek (0..1 the friend leans in round the doorway jamb 356-372, held),
 *  follow (0..1 his eyes track BEAN's zips like a tennis match 386-416: read gazeAt(2) for the side), snort (envelope 412: an open hand over
 *  his mouth), laugh (0..1 doubled over laughing 428-456, held), focus (0..1 BEAN concentrating at the mirror, the whole shot). BEAN's eyes =
 *  gazeAt(2, t) (ZIPS). */
export const friendAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { peek: 0, follow: 0, snort: 0, laugh: 0, focus: 0 };
  return {
    peek: ramp(T(f), T(356), T(16)), follow: ramp(T(f), T(386), T(4)) * (1 - ramp(T(f), T(410), T(6))), snort: wob(f, 412, 1, 6),
    laugh: ramp(T(f), T(428), T(8)), focus: 1,
  };
};
/** THE VISION SWITCH throws: [OFF frame, ON frame] (the last OFF stays off: the operator collapses). The lever is thrown over the 2 frames
 *  BEFORE each frame (anticipation), the iris shutter follows 1 frame later. */
export const VISION_OFF: [number, number][] = [[497, 503], [511, 515], [519, 523], [556, 560], [566, 570], [576, 580], [586, 1e9]];
/** THE BOOTH (shot 3, local to BOOTH). sw (0 = ON .. 1 = OFF: the lever position), shut (0 open .. 1 shut: the eye-window's iris shutter),
 *  view (-1 / +1 the gaze x of his face shown on the eye-window: it flips on every re-open = the eyes have MOVED), grab (0..1 the operator's
 *  hands reach the grip 472-486; ON it for good after), windup (0..1 the lean-back 488-497), frenzy (0..1 554-590: faster + more frantic),
 *  flop (0..1 the collapse over the console 592-606, held to 644), pant (0..1 his panting puffs 604-660), stunned (0..1 head up, stunned by
 *  the projector 648-668), sweat (0..1). */
export const boothAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sw: 0, shut: 0, view: 0, grab: 0, windup: 0, frenzy: 0, flop: 0, pant: 0, stunned: 0, sweat: 0 };
  if (id !== 3) return Z;
  let sw = 0, shut = 0, n = 0;
  for (const [a, b] of VISION_OFF) {
    if (f >= a - 2) { sw = Math.max(sw, smooth((f - (a - 2)) / 2) * (1 - (f >= b - 2 ? smooth((f - (b - 2)) / 2) : 0))); }
    if (f >= a - 2) { shut = Math.max(shut, smooth((f - (a - 2)) / 2) * (1 - (f >= b - 1 ? smooth((f - (b - 1)) / 2) : 0))); }
    if (f >= b) n++;
  }
  return {
    sw, shut, view: n % 2 ? 1 : -1, grab: ramp(T(f), T(472), T(14)), windup: pulse(T(f), T(488), T(5), T(1), T(3)), frenzy: ramp(T(f), T(554), T(8)) * (1 - ramp(T(f), T(588), T(4))),
    flop: ramp(T(f), T(592), T(14)) * (1 - ramp(T(f), T(648), T(12))), pant: ramp(T(f), T(604), T(6)) * (1 - ramp(T(f), T(660), T(10))), stunned: ramp(T(f), T(648), T(10)),
    sweat: ramp(T(f), T(554), T(10)) * (1 - ramp(T(f), T(700), T(20))),
  };
};
/** THE PROJECTOR (shot 3). reach (0..1 the editor's hands go to the lever 628-640), yank (envelope 644: CLACK), on (0..1 the lamp: a burst
 *  644-647 to 1.25, settles 1 at 652, held), flood (0..1 the warm room flood 644-662 = the LOOK ramp), picture (0..1 the NEXT frame painted
 *  onto the shut iris 652-668, held), reel (rad: the reels' spin angle, from 644). */
export const projAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { reach: 0, yank: 0, on: 0, flood: 0, picture: 0, reel: 0 };
  return {
    reach: ramp(T(f), T(628), T(12)) * (1 - ramp(T(f), T(650), T(8))), yank: wob(f, 644, 1, 5), on: f < 644 ? 0 : keys(f, [[644, 0], [647, 1.25], [652, 1]])[0],
    flood: ramp(T(f), T(644), T(18)), picture: ramp(T(f), T(652), T(16)), reel: f < 644 ? 0 : ((f - 644) / FPS) * 2 * Math.PI * 1.5 * smooth((f - 644) / 10),
  };
};
/** THE SPLICE (shot 3, THE LIGHTBOX). walk (0..1 the editor walks from the projector to the lightbox 662-690), tap (envelope 700: he taps the
 *  black frame), glow (0..1 the black GAP frame's ominous pulse 690-742), snip (0..1 the scissors close 736-742), lift (0..1 the cut-out
 *  gap frame lifts + drops into the bin 742-760), slide (0..1 a COPY of the NEXT frame slides into the hole 750-768), tape (0..1 the splice
 *  tape pressed over the joins 764-774), proud (0..1 the editor dusts his hands, proud 776-796). */
export const spliceAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { walk: 0, tap: 0, glow: 0, snip: 0, lift: 0, slide: 0, tape: 0, proud: 0 };
  return {
    walk: glide((f - 662) / 28), tap: wob(f, 700, 1, 6), glow: ramp(T(f), T(690), T(8)) * (1 - ramp(T(f), T(736), T(6))), snip: ramp(T(f), T(736), T(6)),
    lift: grow(f, 742, 760), slide: grow(f, 750, 768), tape: grow(f, 764, 774), proud: ramp(T(f), T(776), T(8)),
  };
};
/** THE CLOCK's ticks (shot 3): every 30 frames from 460 to 790, then THE FIRST SECOND after the operator's glance: a tick at 816 that HOLDS
 *  (STRETCHED) to 862, then normal again (862, 882). */
export const CLOCK_TICKS: number[] = [...Array.from({ length: 12 }, (_, i) => 460 + 30 * i), 816, 862, 882];
/** THE CLOCK (shot 3): ticks (the second hand's position in TICKS, each tick an eased 3-frame snap with a tiny overshoot; 0 = 12 o'clock at
 *  457), stall (0..1 the stretched hold 818-862: the hand trembles + bends like taffy), wob (-1..1 the tremble), glance (0..1 the operator
 *  looks up at it 806-816), huh (0..1 his "huh?" squint 840-870). */
export const clockAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { ticks: 0, stall: 0, wob: 0, glance: 0, huh: 0 };
  let ticks = 0;
  for (const k of CLOCK_TICKS) if (f >= k) ticks += keys(f, [[k, 0], [k + 2, 1.08], [k + 3, 1]])[0]; else break;
  const stall = ramp(T(f), T(818), T(6)) * (1 - ramp(T(f), T(858), T(4)));
  return { ticks, stall, wob: stall * Math.sin(((f - 818) / 5) * Math.PI * 2), glance: ramp(T(f), T(806), T(10)), huh: pulse(T(f), T(840), T(6), T(18), T(6)) };
};
/** LIFE (shot 4, MIRROR-CAM). pose (0 = A brushing his teeth, blissful; 1 = B (902) the rubber duck up beside his cheek, cheesy grin; 2 = C
 *  (914) mid-gargle: head back, cheeks puffed, a cup): a STEP at 902 + 914 = the two deliberate jump-cuts, flash (envelope 902 / 914: the
 *  white splice flash across him), brush (-1..1 the brushing scrub at ~4 Hz), hum (0..1 the blissful half-lidded hum). */
export const lifeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { pose: 0, flash: 0, brush: 0, hum: 0 };
  return { pose: f >= 914 ? 2 : f >= 902 ? 1 : 0, flash: Math.max(wob(f, 902, 1, 2), wob(f, 914, 1, 2)), brush: Math.sin(((f - 888) / 7.5) * Math.PI * 2), hum: 1 };
};
/** THE MEME (shot 5, MIRROR-CAM; HARD CUT in 930, out 984): meme (1), split (1: THE SPLICED FACE from the cut frame), shift (m: the top
 *  half's sideways offset from the bottom half, toward screen-right; MEME_SHIFT, held), lookDn (0..1 the top half's eyes DOWN at the seam
 *  930-944), stare (0..1 the eyes rolled UP to the lens on "notice" 946-950, held), brush (-1..1 the bottom half's happy scrub, ~4 Hz),
 *  snip (envelope 961: the seam twitches), scrap (0..1 the black film scrap drops out of the seam + flutters down 961-983), tremble (-1 / +1
 *  the top half's fear tremble, two-drawing). */
/** (QA2 B15) 0.045 -> 0.1: the top half visibly STEPS (head outline + ears); the CUT (961) knocks it a further MEME_CUT_SHIFT (cumulative) */
export const MEME_SHIFT = 0.1, MEME_CUT_SHIFT = 0.03;
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5) return { meme: 0, split: 0, shift: 0, lookDn: 0, stare: 0, brush: 0, snip: 0, scrap: 0, tremble: 0 };
  return {
    meme: 1, split: 1, shift: MEME_SHIFT + MEME_CUT_SHIFT * keys(f, [[960, 0], [962, 1.25], [966, 1]])[0], lookDn: 1 - ramp(T(f), T(944), T(4)), stare: ramp(T(f), T(946), T(4)), brush: Math.sin(((f - 930) / 7.5) * Math.PI * 2),
    snip: wob(f, 961, 1, 5), scrap: grow(f, 961, 983), tremble: pair(f),
  };
};
/** FOLLOW + THE LOOP (shot 6, MIRROR-CAM, the hook's light): sign (0..1.06 the FOLLOW sign in his LEFT hand's grip, beside + above his head
 *  screen-right: already in his hand on the cut frame, a dip + up 984-995 (overshoot), held; 0 from 1046), grin (0..1 984-1040), flick (0..1
 *  a sly eye-flick at the sign 1010-1020), poof (0..1 the sign shrinks into a puff 1040-1046: gone from 1046), step (0..1 he steps from BEAN_L
 *  up to the glass (BEAN_HOOK_L) 1046-1062), lean / squint / browUp / purse (-> frame 0's values by 1070). THE LOOP rule: at 1076 every
 *  value equals hookAt at 0 and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, flick: 0, poof: 0, step: 0, lean: 0, squint: 0, browUp: 0, purse: 0, chin: 0 };
  if (id !== 6) return Z;
  return {
    sign: f >= 1046 ? 0 : keys(f, [[984, 0.92], [988, 0.9], [992, 1.06], [995, 1]])[0], grin: ramp(T(f), T(984), T(6)) * (1 - ramp(T(f), T(1040), T(10))),
    flick: pulse(T(f), T(1010), T(3), T(4), T(3)), poof: ramp(T(f), T(1040), T(6)), step: glide((f - 1046) / 16),
    lean: ramp(T(f), T(1058), T(12)), squint: ramp(T(f), T(1060), T(10)), browUp: ramp(T(f), T(1060), T(10)), purse: ramp(T(f), T(1062), T(8)),
    chin: ramp(T(f), T(1044), T(16)),
  };
};

// ---------------- BEAN's BODY CONTRACT (the rumble / float BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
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
 *  (index FING_M, middle MID_M, FING_W wide, nails) + a thumb. HAND LAW (twonose + ghost + rumble + float QA, CHANNEL SAFETY, the highest
 *  priority): NO pose may read as an obscene gesture in ANY frame (blends, twists and flips included): NEVER a lone upright MIDDLE finger, no
 *  "rock horns", no palm-in "V", no fist with the middle knuckle raised. The ONLY single extended finger in this short is THE "YOU" POINT on
 *  "Try it" (63-90): the INDEX aimed straight at the lens (foreshortened, horizontal: never upright), the middle + ring + little CURLED
 *  tight, the thumb on top (cast_tn_hand "you"). Every other hand is OPEN (four fingers together) or a GRIP (all four round the thing + the
 *  thumb). Every twist through edge-on goes through cast.ts `safeTurn`. Arms never tangle across the chest (the annoyed pose = hands on HIPS). */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to their place) ----------------
/** THE BATHROOM (local to BATH = HOME; shots 1, 2, 4, 5, 6). A CLOSED, cosy tiled bathroom (floor GROUND_Y, ceiling BATH_CEIL; the side walls
 *  at BATH_X0 / BATH_X1; the BACK wall at BATH_BACK_Z; the FRONT wall = THE MIRROR WALL, its room-side face at MIRROR_Z (WALL_T thick).
 *  THE MIRROR: a tall floor-standing dressing-room mirror set INTO the front wall: the glass opening centred on MIRROR_X, MIRROR_W wide, from
 *  MIRROR_Y0 (just above the floor: his soles must show through it) to MIRROR_Y1 (above every mirror-cam's top edge); a chunky frame rail
 *  MIRROR_RAIL wide round it; round VANITY BULBS up BOTH sides (x = MIRROR_X +- BULB_X, at BULB_YS; NONE across the top: the watermark band)
 *  = the warm face light. THE GLASS (body's: sheen, steam fog round the edges, THE GAP veil) lies in the opening at MIRROR_Z. THE MIRROR SIDE
 *  (z > MIRROR_Z + WALL_T, out to MIRROR_SIDE_Z1): where the mirror-cams live: a plain closed space (floor + walls + ceiling) so no camera
 *  ever sees a void; the mirror wall's camera-side face is tiled like the room.
 *  BEAN_HOOK_L = his soles nose-to-glass (frame 0 / THE LOOP); BEAN_L = the test / life / meme / follow spot (0.85 m from the glass).
 *  THE FROSTED WINDOW (WIN_L on the back wall, WIN_W x WIN_H: the low sun behind it = THE visible key source, seen through the mirror behind
 *  BEAN), THE TUB along the back wall screen-right (TUB_L centre on the floor, TUB_W x TUB_D, rim TUB_H) + a striped shower curtain, THE
 *  DOORWAY in the screen-left side wall (DOOR_Z centre, DOOR_HW inner half-width, DOOR_H tall) into a lit hall stub (out to HALL_X), THE
 *  FRIEND's soles FRIEND_L (in the opening, leaning in), the SINK against the front wall screen-right of the mirror (SINK_L), the towel rail
 *  (TOWEL_L). The sun: BATH_SUN_BEARING / BATH_SUN_EL (behind the back wall: the light travels toward the mirror). */
export const GROUND_Y = 0;
export const BATH_X0 = -1.6, BATH_X1 = 1.6, BATH_BACK_Z = -2.6, BATH_CEIL = 2.8, WALL_T = 0.14;
export const MIRROR_Z = 0.4, MIRROR_X = 0, MIRROR_W = 1.04, MIRROR_Y0 = 0.02, MIRROR_Y1 = 2.2, MIRROR_RAIL = 0.08, MIRROR_SIDE_Z1 = 4.8;
export const BULB_X = MIRROR_W / 2 + MIRROR_RAIL / 2, BULB_YS = [0.44, 0.74, 1.04, 1.34, 1.64], BULB_R = 0.045;
export const BEAN_HOOK_L: V3 = [0, GROUND_Y, 0.1];
export const BEAN_L: V3 = [0, GROUND_Y, -0.45];
export const WIN_L: V3 = [-0.7, 1.62, BATH_BACK_Z], WIN_W = 0.62, WIN_H = 0.78;
export const TUB_L: V3 = [0.78, GROUND_Y, -2.2], TUB_W = 1.5, TUB_D = 0.72, TUB_H = 0.55;
export const DOOR_Z = -1.85, DOOR_HW = 0.42, DOOR_H = 2.05, DOOR_TRIM = 0.09, HALL_X = -3.4;
/** (QA B6) the friend stands IN the doorway, a step into the room (clear of both jambs, nearer the camera): a clear two-shot with BEAN */
export const FRIEND_L: V3 = [BATH_X0 + 0.17, GROUND_Y, DOOR_Z - 0.1];
export const SINK_L: V3 = [1.12, GROUND_Y, 0.12];
export const TOWEL_L: V3 = [BATH_X1, 1.2, -0.9];
/** (kit compat) BEAN's head / ears / hands at the test spot (rough; cast's headAt / handAt are the drawn truth) */
export const NOSE_L: V3 = [BEAN_L[0], 1.2422, BEAN_L[2]];
export const EARS_L: [V3, V3] = [[BEAN_L[0] - 0.215, 1.27, BEAN_L[2]], [BEAN_L[0] + 0.215, 1.27, BEAN_L[2]]];
export const HANDS_L: V3 = [BEAN_L[0], 1.0, BEAN_L[2] + 0.22];
/** the bathroom's sun (the low late sun OUTSIDE THE FROSTED WINDOW behind BEAN: a backlight + rim from the mirror-cam, long shadows toward the
 *  mirror): world bearing (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevation. ONE sun for every bathroom shot (SUN_FROM). */
export const BATH_SUN_BEARING = 250, BATH_SUN_EL = 10;

/** THE BOOTH (local to BOOTH; shot 3). A CLOSED, cosy projection / control booth inside his head (floor y 0, back wall BOOTH_BACK_Z, side
 *  walls BOOTH_X0 / BOOTH_X1, ceiling BOOTH_CEIL, a front wall BOOTH_FRONT_Z behind every camera; padded, warm wood + quilted panels, NOT
 *  anatomy). THE EYE-WINDOW (body's): a big round window in the back wall (centre EYE_L, radius EYE_R) showing his LIVE VIEW (his own face in
 *  the mirror, the gaze = boothAt.view), with a brass IRIS SHUTTER that closes when vision is OFF (boothAt.shut). THE PORTHOLE (sets'):
 *  PORT_L, radius PORT_R: the low sun outside = THE visible key source before the turn. THE VISION SWITCH (body's): a console pedestal at
 *  SWITCH_L (its front face toward the camera at z SWITCH_L + SWITCH_FACE), a toggle lever pivoting at SWITCH_PIVOT_Y on that face, SWITCH_LEN
 *  long, swinging IN THE SCREEN PLANE from SWITCH_A_ON (leaning screen-left) to SWITCH_A_OFF (leaning screen-right) (rad from vertical-up,
 *  + = screen-right); the plate reads "ON" on the left, "OFF" on the right (>= 6 % in C3switch); switchGrip(k) = the red grip centre.
 *  THE OPERATOR (OP_L soles, OP_SC) stands screen-left of it, his hands ON the grip. THE CLOCK (body's): a big round wall clock (tick marks
 *  only, NO numerals) at CLOCK_L, radius CLOCK_R. THE PROJECTOR (body's): a chunky old film projector on a tall stand (foot on the floor
 *  under PROJ_L), two reels on top, its lens aimed at the eye-window, its big ON lever at PROJ_LEVER_L (the editor's grip). THE EDITOR (ED_SC)
 *  stands at ED_L0 by the projector until 662, walks to ED_L1 at the lightbox (spliceAt.walk 662-690). THE LIGHTBOX (body's): an editing
 *  table (its top centre LIGHTBOX_L; the top's normal = (0, sin LIGHTBOX_TILT, cos LIGHTBOX_TILT): mostly up, tipped toward the camera; a plane
 *  facing +z rotated by rotation.x = -LIGHTBOX_TILT; lit from inside) carrying THE FILM STRIP: three big frames
 *  FILM_FW x FILM_FH side by side (filmFrame(i): i 0 = eyes-left, 1 = THE GAP (black), 2 = eyes-right), the bin under its screen-left end
 *  (BIN_L). The booth's sun: BOOTH_SUN_BEARING / BOOTH_SUN_EL (through the porthole). */
export const BOOTH_X0 = -2.3, BOOTH_X1 = 2.3, BOOTH_BACK_Z = -2.0, BOOTH_CEIL = 2.8, BOOTH_FRONT_Z = 5.0;
export const EYE_L: V3 = [0.75, 1.45, BOOTH_BACK_Z + 0.06], EYE_R = 0.6;
export const PORT_L: V3 = [-1.55, 1.85, BOOTH_BACK_Z], PORT_R = 0.3;
export const SWITCH_L: V3 = [-0.35, GROUND_Y, -1.2], SWITCH_FACE = 0.2, SWITCH_PIVOT_Y = 0.42, SWITCH_LEN = 0.32, SWITCH_A_ON = -0.6, SWITCH_A_OFF = 0.6;
/** (QA A3) OP_SC 0.7 -> 0.88: the switch grip now sits at his CHEST (it was at his chin) */
export const OP_L: V3 = [-0.8, GROUND_Y, -0.9], OP_SC = 0.88;
export const CLOCK_L: V3 = [-0.35, 1.98, BOOTH_BACK_Z + 0.05], CLOCK_R = 0.32;
/** (QA2 A2) the ON lever sticks out of the stand's camera side, its red grip at the editor's SHOULDER height, beside him (screen-left of his
 *  card, a touch behind it): never behind his face */
export const PROJ_L: V3 = [-1.55, 1.25, 0.55], PROJ_LEVER_L: V3 = [-1.45, 0.8, 0.94];
/** (QA2) ED_PRE: off camera-left in C3switch; he walks in to ED_L0 during the C3switch -> C3turn glide (596-620) */
export const ED_PRE: V3 = [-1.85, GROUND_Y, 1.55], ED_ENTER0 = 596, ED_ENTER_N = 24;
export const ED_L0: V3 = [-1.1, GROUND_Y, 1.0], ED_L1: V3 = [0.95, GROUND_Y, -0.45], ED_SC = 0.8;
export const LIGHTBOX_L: V3 = [1.42, 0.82, -0.85], LIGHTBOX_TILT = 0.95, FILM_FW = 0.3, FILM_FH = 0.24;
export const BIN_L: V3 = [1.55, GROUND_Y, -0.3];
export const BOOTH_SUN_BEARING = 235, BOOTH_SUN_EL = 14;
/** the vision lever's grip centre (local to BOOTH) for k (0 ON .. 1 OFF) */
export const switchGrip = (k: number): V3 => {
  const a = SWITCH_A_ON + (SWITCH_A_OFF - SWITCH_A_ON) * k;
  return [SWITCH_L[0] + SWITCH_LEN * Math.sin(a), SWITCH_PIVOT_Y + SWITCH_LEN * Math.cos(a), SWITCH_L[2] + SWITCH_FACE + 0.06];
};
/** the centre of film frame i (0..2, local to BOOTH) on the tilted lightbox top (the strip runs along x; the top tilts up toward the camera) */
export const filmFrame = (i: number): V3 => {
  const dx = (i - 1) * (FILM_FW + 0.04);
  return [LIGHTBOX_L[0] + dx, LIGHTBOX_L[1] + 0.012 * Math.sin(LIGHTBOX_TILT), LIGHTBOX_L[2] + 0.012 * Math.cos(LIGHTBOX_TILT)];
};

const Bh = (x: number, y: number, z: number): V3 => at(BATH, x, y, z);
const mixV = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** BEAN's SOLES (world) per shot: shot 1 BEAN_HOOK_L -> the hop BACK (88-104) -> BEAN_L; shots 2, 4, 5 BEAN_L; shot 6 BEAN_L -> the step up
 *  to the glass (1046-1062) -> BEAN_HOOK_L (== frame 0). Shot 3 has no BEAN (his face is the eye-window picture). The hop's arc is cast's. */
export const beanSoles = (id: number, t: number): V3 => {
  if (id === 1) return Bh(...mixV(BEAN_HOOK_L, BEAN_L, hookAt(1, t).step));
  if (id === 6) return Bh(...mixV(BEAN_L, BEAN_HOOK_L, endAt(6, t).step));
  return Bh(...BEAN_L);
};
/** the friend's soles (world, shot 2) */
export const friendSoles = (): V3 => at(BATH, ...FRIEND_L);
/** the operator's soles (world, shot 3) */
export const operatorSoles = (): V3 => at(BOOTH, ...OP_L);
/** the editor's soles (world, shot 3): by the projector, then the walk to the lightbox (662-690) */
export const editorEnter = (t: number) => glide((t * FPS - ED_ENTER0) / ED_ENTER_N);
export const editorSoles = (t: number): V3 => at(BOOTH, ...mixV(mixV(ED_PRE, ED_L0, editorEnter(t)), ED_L1, spliceAt(3, t).walk));

/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL, RL_PAL, TN_PAL: the copied kits import them) + MI_PAL */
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
/** "Mirror Eyes"'s things. THE GAP colour = a soft grey-blue veil (never black); THE FILM = warm amber celluloid with dark sprocket edges; the
 *  projector beam = warm cream-amber. The rubber duck is yellow; the toothbrush is teal with white bristles + white foam (held at his MOUTH,
 *  never long near the hips). */
export const MI_PAL = {
  stripeRed: "#e0303a", stripeCream: "#fff0d8", skin: "#ffcfa6", hair: "#7a4a2a",
  tile: "#bfe4e0", tileDk: "#7ab8b8", grout: "#e8f4f0", tileWarm: "#f4e6d0", floorTile: "#e8d8c0", floorTileDk: "#b89a80",
  mirrorFrame: "#e8c070", mirrorFrameDk: "#a8783a", glass: "#dff2ff", glassVeil: "#b8c4d4", steam: "#f4f8ff", bulb: "#fff2c8", bulbGlow: "#ffd890",
  window: "#ffe0b0", windowFrost: "#f4f0ff", sun: "#ffc070", tub: "#f8f6f0", tubDk: "#c8c4bc", curtain: "#4ab0c8", curtainB: "#fff4e4",
  towel: "#ff8a6a", towelB: "#ffe0c8", sink: "#f8f6f0", door: "#b8743a", doorDk: "#7a4a22", hallWall: "#f4e2c0", shadeBlue: "#4a5aa8",
  hoodie: "#3aa86a", hoodieDk: "#1f7a48", friendHair: "#e0782a", glasses: "#241726",
  brush: "#2ab0a0", bristle: "#ffffff", foam: "#ffffff", duck: "#ffd83a", duckBeak: "#ff8a2a", cup: "#7ab8f0",
  boothWall: "#c8824a", boothWallDk: "#8a5230", boothPad: "#f4d8b0", console: "#3a4a7a", consoleHi: "#5a6aa8", brass: "#d8a83a", brassDk: "#8a6a2a",
  iris: "#3a3440", irisHi: "#8a8494", eyeRing: "#d8a83a", plate: "#fff4dc", plateInk: "#241726", grip: "#e0242a", lever: "#b8bcc8",
  clockFace: "#fff4dc", clockRim: "#d8a83a", clockHand: "#e0242a", projector: "#4a5a6a", projectorHi: "#7a8a9a", reel: "#3a3a44", beam: "#ffe8b0",
  lightbox: "#fff8e0", film: "#e8a040", filmDk: "#3a2410", gapFrame: "#0c0a10", tape: "#e8f4ff", bin: "#7a8a9a",
  coat: "#f8f8ff", headset: "#2a2a3a", visor: "#3ab06a", visorDk: "#1f7a48", vest: "#6a4a8a",
  splice: "#ffffff", spliceTape: "#e8f4ff", scrap: "#0c0a10",
  follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const Ba = (x: number, y: number, z: number): V3 => at(BATH, x, y, z), Bo = (x: number, y: number, z: number): V3 => at(BOOTH, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// youve 0 eyes 34 move 41 | try 63 it 73 | (glide 88-106) look 96 MIRROR 107 | at 138 LEFT 147 | now 186 RIGHT 198 | back 224 forth 235 |
// see 267 move 279 | you 311 CAN'T 317 | but 353 (HARD CUT, THE FRIEND, inside the bathroom) friend 361 watching 370 JUMP 399 every 409 time 428 |
// your 457 (HARD CUT, THE BOOTH) brain 463 switches 472 vision 487 OFF 497 every 511 jump 519 | about 554 three 561 second 579 | [THE PAUSE
// 592-644; glide 600-620] NOW 644 (THE TURN) weird 652 part 660 | (glide 668-688) doesn't 684 GAP 707 | fills 739 next 768 | (glide 788-806)
// that's 797 CLOCK'S 814 first 825 LONG 856 | your 888 (HARD CUT, LIFE, mirror-cam) edits 902 life 914 | and 930 (HARD CUT, THE MEME) notice
// 948 CUT 961 | follow 984 (HARD CUT) facts 1023 | THE LOOP glide 1040-1062 -> C1hook STILL -> frame 0.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// MIRROR-CAMS (shots 1, 4, 5, 6): the camera on the far side of the glass (z > MIRROR_Z + WALL_T), looking -z THROUGH the opening at BEAN.
// ---- shot 1: THE HOOK + THE MIRROR TEST ----
// C1hook: frame 0 + THE LOOP's landing: BEAN head-to-toe at BEAN_HOOK_L, BIG + CENTRED (~56-62 % of the frame height), fully in frame (>= 80 px
// from every edge), framed by the mirror's side rails + the bulb columns (the top rail above the frame: the watermark band stays plain)
// (QA A4) tighter: BEAN ~66 % of the frame height (was 57 %), still head-to-toe + centred
// (QA2 B13) tighter again (fov 39 -> 32.5, a touch lower): the mirror's side posts leave the frame edges, so nothing sits under the
// watermark at frame 0 / the loop's landing (the posts + the cornice ran under it)
const C1hook = (f: number) => K(f, Ba(0, 0.87, MIRROR_Z + 3.35), Ba(0, 0.75, BEAN_HOOK_L[2]), 32.5);
// C1test: THE MIRROR TEST: BEAN at BEAN_L from the hips up, his face big + centred (the eyes must read at phone size: the gap + the snaps),
// the frosted window glowing behind his head (screen-left), a slow push-in (k)
const C1test = (f: number, k = 0) => K(f, Ba(0, 1.28, MIRROR_Z + 1.45 - 0.15 * k), Ba(0, 1.18, BEAN_L[2]), 40);
// ---- shot 2: THE FRIEND (INSIDE the bathroom: the front-right corner beside the mirror, looking back diagonally) ----
// BEAN's face 3/4 toward the lens (his eyes must read), the friend peeking in at the doorway behind him (screen-left, never behind his head)
// (QA B6) lower + tighter: a two-shot, both faces >= 12 % of the frame width, the friend clear of the jamb (screen-right of BEAN's head)
const C2friend = (f: number, d = 0) => K(f, Ba(1.45, 1.5, 0.15 - 0.0008 * d), Ba(-0.62, 1.05, -0.95), 44);
// ---- shot 3: THE BOOTH ----
// C3switch: the operator + the VISION SWITCH (its ON | OFF plate >= 6 %) + the EYE-WINDOW (his face) + the clock in one frame
// (QA A5 / B12) from the front-left: the WHOLE eye-window + bezel inside the frame, the operator whole (not at the edge), less empty rug
const C3switch = (f: number, d = 0) => K(f, Bo(-0.75, 1.2, 2.7 - 0.002 * d), Bo(-0.03, 1.15, -1.3), 58);
// C3turn: THE TURN in ONE frame: the editor + the projector (screen-left, its lamp) + the beam across the room + the eye-window + the
// collapsed operator
const C3turn = (f: number, d = 0) => K(f, Bo(-1.0, 2.45, 4.2 - 0.002 * d), Bo(-0.62, 0.95, -0.3), 60);
// C3gap: the LIGHTBOX film strip (the three frames big, readable) + the editor's hands + face
// (QA2 B12 / B20) lower + wider: the eye-window's bezel sits BELOW the watermark band (its top under y 300 full-res), the editor's whole head in
const C3gap = (f: number, d = 0) => K(f, Bo(1.95, 1.5, 1.62 - 0.0008 * d), Bo(1.24, 1.06, -0.75), 55);
// C3clock: the CLOCK (big, whole) + the operator's head + face below it (looking up)
// (QA2) panned left: the operator's whole head in frame (it was cropped at the left edge), the eye-window mostly out on the right
const C3clock = (f: number, d = 0) => K(f, Bo(-0.7, 1.3, 1.75 - 0.002 * d), Bo(-0.52, 1.42, -1.95), 46);
// ---- shot 4: LIFE (mirror-cam): BEAN from the thighs up brushing, the bulbs, the window behind ----
const C4life = (f: number, d = 0) => K(f, Ba(0, 1.18, MIRROR_Z + 2.0 - 0.002 * d), Ba(0, 1.08, BEAN_L[2]), 42);
// ---- shot 5: THE MEME (mirror-cam close: head + chest, the seam across the middle of the frame) ----
// (QA2 B15) wider + centred on the SPLICED face (the bottom half + the shifted top half + the scissors' tip all in frame)
const C5meme = (f: number, d = 0) => K(f, Ba(0.12, 1.3, MIRROR_Z + 1.0 - 0.002 * d), Ba(0.12, 1.24, BEAN_L[2]), 44);
// ---- shot 6: FOLLOW (mirror-cam: BEAN knees-up + the FOLLOW sign beside his head, inside the glass) + THE LOOP (glide back to C1hook) ----
// (QA2 B16) wider + a touch right: the FOLLOW board keeps >= 80 px from the right edge
const C6follow = (f: number, d = 0) => K(f, Ba(0.16, 1.2, MIRROR_Z + 1.75 - 0.002 * d), Ba(0.16, 1.2, BEAN_L[2]), 41);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(88), C1test(106), C1test(353, 1)],
  2: [C2friend(353), C2friend(457, 104)],
  3: [C3switch(457), C3switch(600, 143), C3turn(620), C3turn(668, 48), C3gap(688), C3gap(788, 100), C3clock(806), C3clock(888, 82)],
  4: [C4life(888), C4life(930, 42)],
  5: [C5meme(930), C5meme(984, 54)],
  6: [C6follow(984), C6follow(1040, 56), C1hook(1062), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {
  // (cam pass) C3gap -> C3clock: one flight through a raised mid key, so the clock enters LOW (never through the watermark corner) and the
  // editor slides out below frame instead of filling it; (QA2 B18) the mid key higher + further back (it skimmed the editor)
  3: [{ k: [C3gap(788, 100), K(797, Bo(0.7, 1.95, 2.35), Bo(0.15, 1.6, -1.6), 50), C3clock(806)], rest: [true, true] }],
};
/** camera shakes: [frame, amplitude] (the switch throw, the projector burst, the snip). Never in THE PAUSE, never at the loop. */
const KICKS: [number, number][] = [[BEAT.off, 0.0015], [BEAT.now2, 0.003], [BEAT.cut, 0.004]];   // (QA2) a harder jolt on the CUT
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
/** true while shot id's camera is on the MIRROR SIDE of the glass (the mirror-cam): sets / body show the glass's camera face (sheen / steam /
 *  THE GAP veil); false in the friend shot (the camera is inside the bathroom). */
export const mirrorCamAt = (id: number, f: number) => inBath(id) && camAt(id, f).pos[2] > MIRROR_Z + WALL_T;
/** (kit compat) no portals in this short */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = [];
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends
// (1075 == 0); steps only on the cuts
const DOFK: [number, number][] = [[0, 0.025], [352, 0.025], [353, 0.03], [456, 0.03], [457, 0.05], [887, 0.05], [888, 0.025], [929, 0.025], [930, 0.03],
  [983, 0.03], [984, 0.025], [TOTAL, 0.025]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
