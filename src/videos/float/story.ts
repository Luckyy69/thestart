// "Floating Arm" (THE KOHNSTAMM PHENOMENON): Bean Stories short, timed to ~/float-short/voice/words.json (103 words, last word "facts." ends
// 38.38 s = frame 1152; voice.wav 38.52 s; THE HOLD pause (1.0 s) is already in the voice after "Keep going..." (~530-588)).
// TOTAL 1186 frames (39.53 s) = voice + a ~1.1 s loop tail (BEAN drops the FOLLOW sign, pushes his floating arm down with his other hand and
// it drifts back up = frame 0).
// THE FACT (SCRIPT.md): after a long, hard push of the back of the hand OUTWARD against a doorframe (shoulder abduction, isometric, ~15-60 s),
// relaxing lets the arm FLOAT UP by itself (Kohnstamm 1915; De Havas, Gomi & Haggard 2017): the deltoid is really contracting (EMG), driven by
// a central "push" command that stays SWITCHED ON after the effort stops (Ghosh, Rothwell & Haggard 2014). People feel it as NOT their own
// doing (no sense of agency). THE TWIST: "It's your arm... your muscles... your brain. But it's not your choice."
//
// ===================== THE TRY-IT (lead-owned timing; EVERYONE must respect it) =====================
// THE VIEWER DOES IT. "Stand in a doorway" (107-121) BEAN hops back into the hall doorway; "press the back of your hand hard against the
// frame" (149-203): his LEFT arm hangs STRAIGHT at his side and the BACK of his open hand presses OUTWARD on the screen-right jamb
// (JAMB_PUSH_L); he strains. THE PUSH TIMER (a big round kitchen-timer dial on a stand, "PUSH" in its middle) pops up beside the doorway once
// the camera has landed (138-146) and its ring FILLS 150 -> 588 (timerK): it keeps the viewer pushing through the brain explanation (302-508)
// and THE HOLD (530-588: "Keep going..." + 1 s of silence, a STILL camera, nothing moves but BEAN's strain shiver + the creeping ring). The
// ring is FULL + DINGS at 588 ("Now" 589). "step out" (604): he hops out; "go loose" (644): the arm hangs limp; "Is it floating up?"
// (675): the arm RISES SIDEWAYS by itself, slow + smooth, on a STILL camera (the viewer compares with their own arm).
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact in line one ("Your arm can move all by itself."), the viewer TRIES IT (107-718), climbing to ONE twist: "It's your
//   arm... your muscles... your brain. But it's not your choice."
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("itself" 40, "doorway" 121, "frame" 203, "push signal" 332-340,
//   "shoulder" 358, "stuck" 466, "loose" 644, "floating" 675, "stopped" 859, "arm" 960, "muscles" 986, "brain" 1019, "choice" 1075): glides
//   >= 18 frames, eased, never a whip + 6 HARD CUTS (302 "Your brain" THE CONTROL ROOM; 509 "Keep going" back to the doorway; 779 "Your brain
//   is still" THE CONTROL ROOM; 844 "even though" THE BENCH; 1054 "But it's not your choice" THE MEME (in); 1101 "Follow" (meme out)) +
//   THE LOOP (1185 flows into 0). No dissolves.
// 3 LIGHT low sun, long shadows, blue shade, haze: THE HALLWAY in the late-afternoon low sun through the window + the warm wall sconce / floor
//   lamp ("hall") -> THE CONTROL ROOM (warm console lamps + a low sun through the porthole; the shoulder bay below in blue shade + haze, the
//   glowing nerve cable) -> **THE TURN "Now the weird part" (899, THE BENCH, C5snack STILL): his floating hand bumps the floor lamp's PULL-CHAIN
//   (897-900): CLICK, the lamp dies (900-903) and the hall drops from cosy lamp-light into a deep orange SUNSET through the window: long
//   dramatic shadows, deep blue shade, a feathered sun beam through haze (LOOK_RAMPS hall -> sunset 900-916): cause (his own arm + the lamp +
//   the window sun) and effect in ONE frame** -> THE MEME (the auction room's warm chandelier gala light) -> FOLLOW = exactly the hook's
//   "hall" light (for the loop).
// 4 FACES one feeling per line; THE MEME ONLY at the peak: HARD CUT in at 1054 ("But it's not your choice"), out on the HARD CUT 1101: THE
//   AUCTION: BEAN sits in the front row of a posh auction room; his floating arm rises HIGH (open hand = a BID), the generic auctioneer BANGS
//   the gavel (1061): "SOLD!"; the LOT he just bought is a LIVE GIRAFFE (a big red bow round its neck) that leans down and rests its chin on
//   his head, chewing (1068-1100). BEAN's MEME FACE: a huge clenched-teeth FORCED GRIN (all teeth), PINPOINT pupils, one eye TWITCHING, the
//   colour DRAINING from his face top-down (pale blue), a fat sweat drop. New: no earlier short used it (rumble = the tongue-out rock star;
//   ghost = the see-through horror; shower = the diva; twonose = the deadpan mugshot; ruler = the swoon; eigengrau = the head lid; swallow =
//   sunglasses; nose = cross-eyes; onion = tear fountains; blind = hands-on-cheeks; finger = x-ray bones; headrush = the toilet strain).
// Every character GENERIC: BEAN; THE OPERATOR (a tiny generic bean in a cream lab coat + a little headset, no letters); THE AUCTIONEER (a
// generic bean in a dark suit + bow tie, a wooden gavel); THE BIDDERS (generic bean silhouettes, open hands); THE GIRAFFE (a cartoon giraffe).
// No logos, no brands, no platform UI; the FOLLOW sign is a generic pink pill on a pole.
// Watermark + captions on (Float.tsx).
// World units metres. PLACES (separate world offsets):
//   HALL = HOME (0,0,0)    THE HALLWAY (shots 1 hook + doorway push, 3 the hold + the release + the float, 5 the bench + THE TURN + the three
//                          beats, 7 follow + the loop): a sunny painted hallway; the DOORWAY in the back wall (an open door frame into a lit
//                          room beyond), the window + bench + floor lamp screen-left, a wall sconce screen-right. BEAN faces +z; cameras at +z.
//   BRAIN (1000,0,0)       THE CONTROL ROOM inside his head (shots 2, 4): a cosy balcony control room (consoles, the big PUSH LEVER, the tiny
//                          OPERATOR), the glowing NERVE CABLE running from the lever over the balcony rail DOWN into THE SHOULDER BAY below
//                          (a giant cartoon shoulder joint: a striped deltoid "muscle pillow" over a ball joint, BEAN's striped sleeve beam).
//   AUCTION (2000,0,0)     THE AUCTION ROOM (shot 6, THE MEME): wood panels, red curtains, a chandelier, rows of chairs, the podium + the
//                          auctioneer on a low riser, the giraffe (the lot) on the floor in front of the riser, BEAN in the front row.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1186;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1897600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
/** alias: the hallway IS the home place */
export const HALL: V3 = HOME;
export const BRAIN: V3 = [1000, 0, 0];
export const AUCTION: V3 = [2000, 0, 0];

/** THE HOLD (frames, [a, b)): "Keep going..." + the 1.0 s silence in the voice: a STILL camera, BEAN strains, the timer creeps to full.
 *  CAP_OFF = captions hidden (none in this short: [0, 0]; the hold simply has no word on screen). */
export const HOLD: [number, number] = [530, 589];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP period. 1186 = 2 x 593 (593 is prime), so NO useful integer period divides it: every periodic idle (rings, bobs, breaths, chews
 *  in a looping shot) is written as a function of cyc(f) = frac(loopF(f) * LOOP_N / TOTAL) (LOOP_N = 32 whole cycles per loop: one cycle =
 *  RING_P = 37.06 frames), or is still (equal) at 0 and 1186. */
export const LOOP_N = 32;
export const RING_P = TOTAL / LOOP_N;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK + THE DOORWAY PUSH (the hallway; C1hook STILL 0-96 -> glide -> C1door STILL 118-302) ----
  your: 0,        // frame 0 = the SCROLL-STOPPER = THE LOOP's landing: BEAN BIG, CENTRED, fully in frame at BEAN_L; his LEFT arm (screen-right)
                  //   FLOATS UP SIDEWAYS (~48 deg, straight, relaxed, the open hand palm down/out, fingers together) like a balloon; his RIGHT
                  //   OPEN palm presses flat ON TOP of the left elbow / upper forearm, trying to push it down (the one allowed cross: a clean
                  //   diagonal below his chin); BAFFLED (eyes on the arm, brows knotted, a wobbly mouth). The arm keeps drifting UP (0-40)
  arm: 8,         // "Your ARM can move all by ITSELF (40).": on "itself" the arm BOINGS up out from under his palm (36-42, a balloon bob);
  itself: 40,     //   his palm finds it again and SHOVES it down (46-62, a strain): it sinks to his side (62, "plonk")
  try: 83,        // "TRY (83) IT (92).": he turns to the LENS (78-90), eyebrows up, a cheeky grin, his RIGHT OPEN palm offered toward the
  it: 92,         //   viewer ("your turn", 84-100: four fingers together, palm up; NEVER a pointing finger)
  stand: 107,     // "STAND in a DOORWAY (121)...": a little crouch (104-108), he HOPS BACK into the doorway (108-118), lands (118-121) square in
  doorway: 121,   //   the opening, beside the screen-right jamb (PUSH_BEAN_L); the camera has landed (C1door from 118)
  press: 149,     // "and PRESS (149) the BACK (161) of your HAND (176) HARD (184) against the FRAME (203).": the PUSH TIMER dial pops up on its
  back: 161,      //   stand (138-146, after the land); his LEFT arm swings out a touch (140-149) so the BACK of his open hand (fingers together,
  hand: 176,      //   pointing down) meets the jamb at JAMB_PUSH_L: "thunk" (149); the ring starts filling (150); he pushes HARDER (149-203:
  hard: 184,      //   lean into the jamb, cheeks puffing, a determined frown, a tiny two-drawing shiver)
  frame: 203,
  keep: 239,      // "KEEP pressing while I TALK (266).": a determined side-glance at the lens + a strained nod (244-256)
  talk: 266,
  // ---- shot 2 THE CONTROL ROOM (HARD CUT 302; C2lever STILL 302-336 -> glide down the cable 336-354 -> C2shoulder STILL 354-392 -> glide
  //      392-412 -> C2stuck STILL 412-509) ----
  brain: 302,     // "Your BRAIN is SENDING a PUSH (332) SIGNAL (340) to your SHOULDER (358)...": the tiny OPERATOR grabs the big lever's knob
  push: 332,      //   (306-316) and YANKS it ON (318-332: overshoot 330, the lever's lamp glows); a glowing PULSE leaves the base (336) and runs
  signal: 340,    //   along the NERVE CABLE over the rail + DOWN into the shoulder bay (336-356: the camera follows it); it hits the giant
  shoulder: 358,  //   SHOULDER (358): the deltoid pillow PUFFS + glows and the striped arm beam LIFTS a little (358-372); a train of pulses follows
  longer: 397,    // "and the LONGER you PUSH (411), the more that signal gets STUCK (466) ON (474).": back on the lever (C2stuck): amber glowing
  push2: 411,     //   GOO creeps up over the lever pivot + base (397-466, it only GROWS), the lever glows hotter; "stuck" (466): the goo SETS
  stuck: 466,     //   (a squelch + a wobble + a glow flash); 470-508 the operator braces a foot on the base and TUGS back in vain (it never moves)
  on: 474,
  // ---- shot 3 THE HOLD + THE RELEASE + THE FLOAT (HARD CUT 509; C3door STILL 509-596 -> glide 596-624 -> C3float STILL 624-779) ----
  keep2: 509,     // "KEEP GOING...": BEAN at the jamb, MAX strain (red cheeks, sweat drops, the shiver), the timer nearly full
  hold: 530,      // THE HOLD (530-589): a STILL camera, NO idle gags; the ring creeps to FULL + DINGS (588: the bell on top wiggles)
  now: 589,       // "NOW (589) STEP (596) OUT (604)...": relief; his hand leaves the jamb (589-596, the arm back to straight-down); a crouch, he HOPS
  step: 596,      //   OUT forward (598-612: mid-air on "out" 604), lands at BEAN_L (610-614)
  out: 604,
  loose: 644,     // "and let your ARM GO LOOSE (644).": he shakes his arms out (624-638), then lets the LEFT arm hang LIMP (a dangling wobble
                  //   that dies away 638-656); "loose" lands on the still
  floating: 675,  // "Is it FLOATING (675) UP (686)?": a tiny twitch (656-660), then the LEFT arm RISES SIDEWAYS BY ITSELF (660-778: slow, smooth,
  up: 686,        //   straight, the open hand palm down/out, fingers together: ~12 deg on "floating", 62 deg by 718, 85 deg by 778); he watches
                  //   it, amazed (670-690: eyes wide, an "ooh")
  youre: 719,     // "YOU'RE not DOING (731) that.": he shows his RIGHT hand doing nothing: an OPEN palm up out to his side + a shrug (722-740),
  doing: 731,     //   a deadpan "not me" face, held to the cut
  // ---- shot 4 THE CONTROL ROOM again (HARD CUT 779; C4hang STILL) ----
  brain2: 779,    // "Your BRAIN is STILL sending the PUSH (814)...": the lever is still stuck ON in its goo, glowing; the operator HANGS off the
  push3: 814,     //   knob with both hands, feet off the floor, legs kicking slowly; pulses keep running down the cable
  // ---- shot 5 THE BENCH + THE TURN + THE THREE BEATS (HARD CUT 844; C5snack STILL 844-930 -> C5arm STILL 950-964 -> C5musc STILL 982-996
  //      -> C5brain STILL 1014-1054) ----
  even: 844,      // "EVEN though you STOPPED (859).": BEAN sits relaxed on the hall bench (SEAT_L) under the window, munching a big triangle
  stopped: 859,   //   SANDWICH (right hand; bites 850 / 866 / 882), totally chill, while his LEFT arm keeps floating UP on its own (70 -> 112 deg)
  now2: 899,      // "NOW the WEIRD (909) PART (918).": THE TURN: the floating hand bumps the floor lamp's PULL-CHAIN (CHAIN_L, 897-900): CLICK, the
  weird: 909,     //   lamp dies (900-903), the hall falls into the deep orange SUNSET through the window (900-916); BEAN freezes mid-bite (900-912),
                  //   eyes dart to the dead lamp, then to his arm (912-930): slow realisation
  its: 948,       // "It's your ARM (960)...": C5arm: the "ARM" luggage tag pops on its string from his floating wrist (952-958)
  arm3: 960,
  muscles: 986,   // "your MUSCLES (986)...": C5musc: his shoulder (the deltoid under the sleeve) GLOWS + flexes (982-992), the "MUSCLES" tag (984)
  brain3: 1019,   // "your BRAIN (1019).": C5brain: a soft glowing cartoon brain lights up over the top of his head (1014-1022), the "BRAIN" tag (1016);
                  //   his eyes roll UP toward it
  // ---- shot 6 THE MEME (HARD CUT in 1054, out 1101; THE AUCTION ROOM; C6sold STILL) ----
  but: 1054,      // "BUT it's not your CHOICE (1075).": THE MEME (rule 4): the arm already high (a bid), rising higher (1054-1062); the auctioneer
  bang: 1061,     //   raises the gavel (1056-1060) and BANGS it (1061): "SOLD!" bubble (1062-1068, held); the LIVE GIRAFFE (the lot) swings its head
  choice: 1075,   //   down (1066-1076) and rests its chin on BEAN's head (1076 "choice"), chewing (1078+); THE MEME FACE from the cut frame
  // ---- shot 7 FOLLOW + THE LOOP (HARD CUT 1101; the hook's hallway light; C7follow STILL 1101-1144 -> glide -> C1hook STILL 1166-1186) ----
  follow: 1101,   // "FOLLOW for more weird body FACTS (1138).": the FOLLOW sign pops UP on its pole IN his floating LEFT hand's grip (1101-1113: dip,
  facts: 1138,    //   up, overshoot, settle; held high beside him, screen-right, never across his face); BEAN SHRUGS with his right open palm up,
                  //   a sheepish grin (1106-1132: "what can I do?")
  loop: 1134,     //   THE LOOP: the hand OPENS (fingers together) and the sign drops STRAIGHT DOWN out of the frame (1134-1148); his right palm
  end: 1186,      //   comes onto the left elbow and pushes the arm down (1146-1164), it starts drifting UP again (1164-1186), baffled = frame 0
} as const;

export type Look = "hall" | "sunset" | "brain" | "gala";
export type Place = "home" | "brain" | "auction";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 302, look: "hall", place: "home", light: "golden" },       // THE HOOK + THE DOORWAY PUSH: "Your arm can move all by itself. ... Keep pressing while I talk." (0-279)
  { id: 2, a: 302, b: 509, look: "brain", place: "brain", light: "golden" },   // THE CONTROL ROOM (HARD CUT): "Your brain is sending a push signal to your shoulder... ... stuck on." (302-482)
  { id: 3, a: 509, b: 779, look: "hall", place: "home", light: "golden" },     // THE HOLD + THE RELEASE + THE FLOAT (HARD CUT): "Keep going... Now step out... ... You're not doing that." (509-749)
  { id: 4, a: 779, b: 844, look: "brain", place: "brain", light: "golden" },   // THE CONTROL ROOM (HARD CUT): "Your brain is still sending the push..." (779-827)
  { id: 5, a: 844, b: 1054, look: "hall", place: "home", light: "golden" },    // THE BENCH (HARD CUT; hall -> sunset 900-916): "even though you stopped. Now the weird part. It's your arm... your muscles... your brain." (844-1032)
  { id: 6, a: 1054, b: 1101, look: "gala", place: "auction", light: "golden" }, // THE MEME (HARD CUT in + out): "But it's not your choice." (1054-1089)
  { id: 7, a: 1101, b: 1186, look: "hall", place: "home", light: "golden" },   // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (1101-1152)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["hall", "sunset", 900, 916, "home"],   // THE TURN "Now the weird part": the floating hand bumps the lamp chain (CLICK 900), the lamp dies, the sunset takes over
];
/** shots that share another shot's (frozen) sun: every hallway shot shares shot 1's (one sun for one hallway; THE LOOP 7 == 1); 4 shares 2 */
export const SUN_FROM: Record<number, number> = { 3: 1, 5: 1, 7: 1, 4: 2 };
export const CUTS = [302, 509, 779, 844, 1054, 1101];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + FOLLOW (7) share the hook spot + light; THE LOOP: endAt at 1186 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 7;
/** every hallway shot */
export const inHall = (id: number) => SHOTS[id - 1].place === "home";
/** compat aliases (inherited kits): "in the garden" / "in the room" = in the hallway */
export const inGarden = inHall;
export const inRoom = inHall;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Float.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
const wob = (f: number, f0: number, a = 1, decay = 5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / decay));
/** CUMULATIVE ramp (QA lesson: cumulative effects only ever GROW, never flicker back): a monotonic smooth climb f0 -> f1 */
export const grow = (f: number, f0: number, f1: number) => smooth((f - f0) / (f1 - f0));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period RING_P = 37.06 frames): seamless across THE LOOP */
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

// ---------------- THE PUSH TIMER + THE HERO ARM (shared by every module) ----------------
/** THE PUSH TIMER's ring fill 0..1 (linear: 0 to 150, FULL at 588 = the end of THE HOLD; held full after). Shown in shots 1 + 3 only. */
export const TIMER_F0 = 150, TIMER_F1 = 588;
export const timerK = (f: number) => clamp01((f - TIMER_F0) / (TIMER_F1 - TIMER_F0));
/** the timer: on (its pop-in: the stand rises 138-146, after C1door lands; 1 in shot 3), k (the ring fill), ding (envelope 588: the bell
 *  on top wiggles); all 0 outside shots 1 + 3 */
export const timerAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1 && id !== 3) return { on: 0, k: 0, ding: 0 };
  return { on: id === 1 ? popAt(f, 138, 302, 8, 0) : 1, k: timerK(f), ding: wob(f, TIMER_F1, 1, 7) };
};

/** THE HERO ARM = BEAN's LEFT arm (screen-right). heroUp(id, t) = its ABDUCTION angle in DEGREES (0 = hanging straight at his side, 90 =
 *  straight out sideways, 150 = up high), SIDEWAYS in the screen plane (the frontal plane), the arm STRAIGHT + relaxed, the open hand palm
 *  down / out, four fingers together. EVERY module that touches the arm (cast draws it; fx hangs the ARM tag on its wrist; the lamp chain is
 *  bumped by its hand; the FOLLOW sign is in its grip) reads THIS. Shot 1: 48 at 0 (rising under his pressing palm), the boing on "itself"
 *  (40), shoved down 50-62; the swing out to the jamb (+13, 140-149). Shot 3: 13 at the jamb, down 589-596, limp, the twitch 656-664, THE
 *  FLOAT 660-778 (22 at 690, 62 at 718, 85 at 778). Shot 5: 70 -> 112 at the chain (897), settles ~100 + a slow loop-safe bob. Shot 6: 128
 *  -> 150 (the bid). Shot 7: 128 (the sign held HIGH: the board clears his head), pushed down 1146-1164, drifting back up to 48 at 1186
 *  (== 0). */
export const heroUp = (id: number, t: number): number => {
  const f = t * FPS;
  if (id === 1) return keys(f, [[0, 112], [34, 120], [40, 130], [44, 127], [50, 118], [62, 2], [66, 0]])[0] + (f >= 140 ? 13 * smooth((f - 140) / 9) : 0);
  if (id === 3) {
    if (f < 589) return 13;
    if (f < 656) return keys(f, [[589, 13], [596, 0]])[0];
    // (QA-B6) THE FLOAT: ONE smooth ease-out rise (no per-key stops) from the twitch: clearly up on "floating" (675: ~31 deg), ~62 at 700,
    // drifting on to 85 by 778; the twitch (656-664) is a little bump on top
    const u = clamp01((f - 658) / 120), rise = 85 * (1 - Math.pow(1 - u, 3)) * smooth((f - 658) / 10);
    return rise + 4 * Math.sin(Math.PI * clamp01((f - 655) / 9));
  }
  if (id === 5) return keys(f, [[844, 70], [897, 112], [900, 114], [916, 104], [940, 100]])[0] + (f >= 940 ? 2.5 * smooth((f - 940) / 12) * cycSin(f, 1) : 0);
  if (id === 6) return keys(f, [[1054, 128], [1062, 150]])[0];
  if (id === 7) return keys(f, [[1101, 116], [1108, 131], [1112, 128], [1134, 128], [1146, 124], [1164, 74], [1168, 74], [1186, 112]])[0];
  return 0;
};

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE HOOK + THE DOORWAY PUSH (shot 1, the hallway). Values at frame 0 == endAt(7) at 1186 (THE LOOP).
 *  press (0..1 his RIGHT open palm ON TOP of the left elbow: 1 at 0, lifted 36-40 as the arm boings out, back on 44-50, pushing down 50-62,
 *  off 64-72), baffled (0..1: 1 at 0, out 64-74), boing (envelope 40: the arm bobs up out from under his palm), strainDn (0..1 the shove
 *  48-62), phew (0..1 relief 62-76), lens (0..1 turned to the LENS 78-90, held to 100-106), offer (0..1 his right OPEN palm offered to the
 *  viewer 84-100), step (0..1 the hop BACK into the doorway 108-118; the crouch 104-108 + the land squash 118-121 are cast's), swing (0..1 the
 *  left arm swings out so the back of the hand meets the jamb 140-149), thunk (envelope 149), push (0..1 the effort 149-203, held), glance
 *  (0..1 a determined glance at the lens 244-262), nod (envelope 250). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { press: 0, baffled: 0, boing: 0, strainDn: 0, phew: 0, lens: 0, offer: 0, step: 0, swing: 0, thunk: 0, push: 0, glance: 0, nod: 0 };
  if (id !== 1) return Z;
  return {
    press: keys(f, [[0, 1], [36, 1], [40, 0.4], [44, 0.4], [50, 1], [64, 1], [72, 0]])[0], baffled: 1 - ramp(T(f), T(64), T(10)), boing: wob(f, 40, 1, 6),
    strainDn: pulse(T(f), T(48), T(4), T(8), T(4)), phew: pulse(T(f), T(62), T(4), T(6), T(6)), lens: ramp(T(f), T(78), T(12)) * (1 - ramp(T(f), T(100), T(6))),
    offer: pulse(T(f), T(84), T(5), T(8), T(5)), step: glide((f - 108) / 10), swing: ramp(T(f), T(140), T(9)), thunk: wob(f, 149, 1, 5),
    push: ramp(T(f), T(149), T(54)), glance: pulse(T(f), T(244), T(5), T(10), T(6)), nod: wob(f, 250, 1, 6),
  };
};
/** THE CONTROL ROOM (shots 2 + 4, local to BRAIN). grab (0..1 the operator's hands reach the knob 306-316), lever (0..1.08 the lever
 *  OFF -> ON: yanked 318-332, overshoot 330, settle 334; 1 = ON; held ON for good), pulse (0..1 the FIRST pulse along the cable 336-356;
 *  -1 outside), hit (envelope 358: the pulse hits the shoulder), puff (0..1 the deltoid puffs + glows 358-362, eases to 0.6 by 372), beamUp
 *  (0..1 the striped arm beam lifts 358-372, held), goo (0..1 the amber goo creeps over the lever 397-466: GROWS only, held), glow (0..1 the
 *  lever's heat glow 397-466, held), stuck (envelope 466: the goo SETS: squelch + wobble + flash), tug (0..1 the operator's vain tug cycle
 *  470-508: a heave every TUG_P frames), hang (shot 4: 1 = he hangs off the knob, feet off the floor), kick (shot 4: his slow leg kick -1..1). */
export const TUG_P = 12;
export const brainAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { grab: 0, lever: 0, pulse: -1, hit: 0, puff: 0, beamUp: 0, goo: 0, glow: 0, stuck: 0, tug: 0, hang: 0, kick: 0 };
  if (id === 4) return { ...Z, grab: 1, lever: 1, puff: 0.6, beamUp: 1, goo: 1, glow: 1, hang: 1, kick: Math.sin(((f - 779) / 26) * Math.PI * 2) };
  if (id !== 2) return Z;
  const u = (((f - 470) % TUG_P) + TUG_P) % TUG_P, tug = f < 470 ? 0 : u < 4 ? smooth(u / 4) : 1 - smooth((u - 4) / (TUG_P - 4));
  return {
    grab: ramp(T(f), T(306), T(10)), lever: keys(f, [[318, 0], [330, 1.08], [334, 1]])[0], pulse: f >= 336 && f <= 356 ? Math.pow((f - 336) / 20, 1.3) : -1,
    hit: wob(f, 358, 1, 6), puff: keys(f, [[357, 0], [362, 1], [372, 0.6]])[0], beamUp: ramp(T(f), T(358), T(14)),
    goo: grow(f, 397, 466), glow: grow(f, 397, 466), stuck: wob(f, 466, 1, 7), tug: tug * ramp(T(f), T(470), T(4)), hang: 0, kick: 0,
  };
};
/** the pulse TRAIN along the cable (u values 0..1; each pulse takes PULSE_T frames, one leaves every PULSE_P): shot 2 the first pulse
 *  (336-356) + the train from 372; shot 4 the whole shot (the signal still running). Empty elsewhere. */
export const PULSE_P = 14, PULSE_T = 20;
export const pulsesAt = (id: number, t: number): number[] => {
  const f = t * FPS, out: number[] = [];
  if (id === 2) { const p = brainAt(id, t).pulse; if (p >= 0) out.push(p); }
  const f0 = id === 2 ? 372 : id === 4 ? 779 - PULSE_T : Infinity;
  if (!(f >= f0)) return out;
  for (let k = Math.floor((f - f0) / PULSE_P); k >= 0; k--) { const u = (f - f0 - k * PULSE_P) / PULSE_T; if (u > 1) break; if (u >= 0) out.push(u); }
  return out;
};
/** THE HOLD + THE RELEASE + THE FLOAT (shot 3, the hallway). push (0..1 still pressing the jamb until 589, off 589-596), strain (0..1 MAX
 *  509-589: red, sweat, the shiver; out 589-597), relief (0..1 589-605), hop (0..1 the hop OUT forward 598-612; the crouch 594-598 + the land
 *  squash 612-616 are cast's), shake (0..1 he shakes both arms out 624-638), limp (0..1 the left arm hangs LIMP 636-666: the dangle wobble
 *  dies away), twitch (envelope 656), amazed (0..1 670-690, held), shrug (0..1 the right OPEN palm up + shoulders up 722-740, held), deadpan
 *  (0..1 the "not me" face 726-740, held). The arm angle = heroUp(3, t). */
export const doorAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { push: 0, strain: 0, relief: 0, hop: 0, shake: 0, limp: 0, twitch: 0, amazed: 0, shrug: 0, deadpan: 0 };
  if (id !== 3) return Z;
  return {
    push: 1 - ramp(T(f), T(589), T(7)), strain: 1 - ramp(T(f), T(589), T(8)), relief: pulse(T(f), T(589), T(6), T(4), T(6)), hop: glide((f - 598) / 14),
    shake: pulse(T(f), T(624), T(3), T(8), T(3)), limp: ramp(T(f), T(636), T(6)) * (1 - ramp(T(f), T(660), T(6))), twitch: wob(f, 656, 1, 4),
    amazed: ramp(T(f), T(670), T(20)), shrug: ramp(T(f), T(722), T(18)), deadpan: ramp(T(f), T(726), T(14)),
  };
};
/** THE BENCH + THE TURN + THE THREE BEATS (shot 5, the hallway bench). bite (0..1 sandwich bites: up to the mouth + a chomp at 850 / 866 /
 *  882), chew (0..1 the chewing jaw 844-898), chill (0..1 the content half-lidded face 844-899), bump (envelope 899: his floating hand meets
 *  CHAIN_L 897-900), click (envelope 900: the chain is yanked: CLICK), lamp (1 -> 0 the floor lamp dies 900-903), freeze (0..1 he freezes
 *  mid-bite 900-903, thaws 940-950), realise (0..1 eyes to the lamp, then to his arm 912-930), tagArm (pop 952: the ARM tag, held), muscle
 *  (0..1 the shoulder glow + flex 982-992, held), tagMus (pop 984, held), brain (0..1 the brain glow 1014-1022, held), tagBrain (pop 1016,
 *  held), lookArm / lookShoulder / lookUp (0..1 where his eyes go per beat). */
export const snackAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { bite: 0, chew: 0, chill: 0, bump: 0, click: 0, lamp: 1, freeze: 0, realise: 0, tagArm: 0, muscle: 0, tagMus: 0, brain: 0, tagBrain: 0, lookArm: 0, lookShoulder: 0, lookUp: 0 };
  if (id !== 5) return Z;
  const bite = Math.max(...[850, 866, 882].map((b) => pulse(T(f), T(b - 5), T(5), T(2), T(6))));
  return {
    bite, chew: f < 898 ? 0.5 + 0.5 * Math.sin(((f - 844) / 7) * Math.PI * 2) : 0, chill: ramp(T(f), T(844), T(4)) * (1 - ramp(T(f), T(899), T(3))),
    bump: wob(f, 899, 1, 4), click: wob(f, 900, 1, 5), lamp: 1 - ramp(T(f), T(900), T(3)), freeze: ramp(T(f), T(900), T(3)) * (1 - ramp(T(f), T(940), T(10))),
    realise: ramp(T(f), T(912), T(18)), tagArm: popAt(f, 952, 1054, 6, 0), muscle: ramp(T(f), T(982), T(10)), tagMus: popAt(f, 984, 1054, 6, 0),
    brain: ramp(T(f), T(1014), T(8)), tagBrain: popAt(f, 1016, 1054, 6, 0),
    lookArm: pulse(T(f), T(948), T(5), T(14), T(6)), lookShoulder: pulse(T(f), T(978), T(5), T(16), T(6)), lookUp: ramp(T(f), T(1010), T(8)),
  };
};
/** THE MEME (shot 6, THE AUCTION ROOM): meme (1: a STEP at 1054, ends on the hard cut 1101), face (1: THE MEME FACE from the cut frame),
 *  gavelUp (0..1 the auctioneer raises the gavel 1056-1060, down on the bang), bang (envelope 1061: BANG), sold (pop 1062: the "SOLD!" bubble,
 *  held), neck (0..1 the giraffe swings its head down 1066-1076: its chin lands on BEAN's head at 1076), chew (0..1 its chewing from 1078),
 *  drain (0..1 the colour drains from BEAN's face top-down 1062-1074, held), twitch (0/1 his eye twitch, a 3-frame pattern from 1064). The arm
 *  = heroUp(6). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 6) return { meme: 0, face: 0, gavelUp: 0, bang: 0, sold: 0, neck: 0, chew: 0, drain: 0, twitch: 0 };
  return {
    meme: 1, face: 1, gavelUp: ramp(T(f), T(1056), T(4)) * (1 - ramp(T(f), T(1060), T(1))), bang: wob(f, 1061, 1, 5), sold: popAt(f, 1062, 1101, 6, 0),
    neck: glide((f - 1066) / 10), chew: f >= 1078 ? 0.5 + 0.5 * Math.sin(((f - 1078) / 8) * Math.PI * 2) : 0, drain: ramp(T(f), T(1062), T(12)),
    twitch: f >= 1064 && Math.floor(f / 3) % 3 === 0 ? 1 : 0,
  };
};
/** FOLLOW + THE LOOP, shot 7 (local to HOME, the hook's spot + light): sign (0..1.06 THE FOLLOW sign pops UP in his floating LEFT hand's grip:
 *  a dip 1101-1103, up 1103-1109 (overshoot), settle 1113, held), shrug (0..1 his RIGHT open palm up + shoulders 1106-1118, out 1128-1134),
 *  grin (0..1), drop (0..1 the hand OPENS + the sign falls STRAIGHT DOWN out of the frame bottom 1134-1148; gone from 1148), press (0..1 his
 *  right palm back ON TOP of the left elbow 1144-1152, pushing the arm down to 1162), baffled (0..1 the frame-0 face 1160-1176). THE LOOP
 *  rule: at frame 1186 every value equals hookAt at 0 (press = baffled = 1; heroUp 48), the camera C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, shrug: 0, grin: 0, drop: 0, press: 0, baffled: 0 };
  if (id !== 7) return Z;
  return {
    sign: 1,   // (cam pass: a clean reveal) the sign is already IN his hand on the cut frame; the arm lifts it (heroUp 7: 1101-1110)
    shrug: ramp(T(f), T(1106), T(12)) * (1 - ramp(T(f), T(1128), T(6))),
    grin: ramp(T(f), T(1104), T(8)) * (1 - ramp(T(f), T(1150), T(10))), drop: ramp(T(f), T(1134), T(14)), press: ramp(T(f), T(1144), T(8)),
    baffled: ramp(T(f), T(1160), T(16)),
  };
};

// ---------------- BEAN's BODY CONTRACT (the twonose / ghost / rumble BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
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
 *  (index FING_M, middle MID_M, FING_W wide, nails) + a thumb. HAND LAW (twonose + ghost + rumble QA, CHANNEL SAFETY, the highest priority):
 *  NO pose may read as an obscene gesture in ANY frame (blends, twists and flips included): NEVER a lone upright MIDDLE finger, no single
 *  raised / pointing finger at all in this short, no "rock horns", no palm-in "V", no fist with the middle knuckle raised. THE FLOATING HAND
 *  = OPEN, four fingers TOGETHER (a mitten silhouette), the palm facing the lens tilted ~30-45 deg toward the floor (a relaxed drooping wrist):
 *  NEVER edge-on (edge-on = one stick). THE PUSH HAND = the BACK of the open hand flat on the jamb, fingers together pointing DOWN. THE
 *  PRESS HAND (frame 0) = an open palm flat on top of the left elbow. THE GRIP (FOLLOW) = all four fingers wrapped round the pole + the thumb.
 *  Every twist through edge-on goes through cast.ts `safeTurn` (the fingers cup + the hand turns horizontal). */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to their place) ----------------
/** THE HALLWAY (local to HOME; shots 1, 3, 5, 7). A CLOSED painted hallway running along x (floor GROUND_Y, ceiling HALL_CEIL, the BACK WALL's
 *  centre plane at HALL_BACK_Z (WALL_T thick), the ends at HALL_X0 / HALL_X1, a front wall far behind the cameras at HALL_FRONT_Z).
 *  THE DOORWAY: an open painted door frame in the back wall centred on DOOR_X (inner half-width DOOR_HW, height DOOR_H, trim DOOR_TRIM),
 *  opening into a LIT ROOM beyond (back wall NEXT_BACK_Z: closed, its own window light, never a void). BEAN_L = THE HOOK / FLOAT / FOLLOW
 *  spot (his soles, in front of the doorway); PUSH_BEAN_L = his soles IN the doorway beside the screen-right jamb; JAMB_PUSH_L = where the
 *  BACK of his left hand presses (the inner face of the screen-right jamb, hand height). TIMER_L = THE PUSH TIMER dial centre (on a floor
 *  stand, facing +z; radius TIMER_R; the stand foot at [TIMER_L x, 0, TIMER_L z]). SCONCE_L = the warm wall sconce screen-right of the door
 *  (visible bulb). WIN_L = the WINDOW centre in the back wall screen-left (WIN_W x WIN_H; the low sun outside). THE BENCH under it (BENCH_L
 *  centre on the floor, BENCH_W x BENCH_D, seat height BENCH_H); SEAT_L = seated BEAN's pelvis. THE FLOOR LAMP at LAMP_L (foot), its shade
 *  centre LAMP_SHADE_L, its PULL-CHAIN bead CHAIN_L (bumped by his floating hand at 897-900: THE TURN). CAMERA SPACE z > 0.9 stays EMPTY. The
 *  WATERMARK corner (top-left of every camera) = plain wall / ceiling: no rails, frames or window edges there. */
export const GROUND_Y = 0;
export const HALL_BACK_Z = -0.5, WALL_T = 0.14, HALL_X0 = -4.2, HALL_X1 = 3.2, HALL_CEIL = 2.7, HALL_FRONT_Z = 6.5;
export const DOOR_X = 0, DOOR_HW = 0.42, DOOR_H = 2.05, DOOR_TRIM = 0.09, NEXT_BACK_Z = -3.6;
export const BEAN_L: V3 = [0.12, GROUND_Y, 0.35];
export const PUSH_BEAN_L: V3 = [-0.02, GROUND_Y, HALL_BACK_Z];
export const JAMB_PUSH_L: V3 = [DOOR_X + DOOR_HW, 0.5, HALL_BACK_Z];
export const TIMER_L: V3 = [0.68, 1.16, -0.2], TIMER_R = 0.23;
export const SCONCE_L: V3 = [0.95, 1.78, HALL_BACK_Z + WALL_T / 2 + 0.06];
export const WIN_L: V3 = [-1.95, 1.72, HALL_BACK_Z], WIN_W = 0.8, WIN_H = 1.0;
export const BENCH_L: V3 = [-1.85, GROUND_Y, -0.22], BENCH_W = 1.2, BENCH_D = 0.4, BENCH_H = 0.44;
export const SEAT_L: V3 = [-1.92, BENCH_H + 0.04, -0.2];
export const LAMP_L: V3 = [-1.0, GROUND_Y, -0.2];
export const LAMP_SHADE_L: V3 = [-1.0, 1.5, -0.2];
export const CHAIN_L: V3 = [-1.22, 1.16, -0.2];
/** (kit compat) the head / ears / hands of BEAN at the hook spot (rough; cast's headAt / handAt are the drawn truth) */
export const NOSE_L: V3 = [BEAN_L[0], 1.2422, BEAN_L[2]];
export const EARS_L: [V3, V3] = [[BEAN_L[0] - 0.215, 1.27, BEAN_L[2]], [BEAN_L[0] + 0.215, 1.27, BEAN_L[2]]];
export const HANDS_L: V3 = [BEAN_L[0], 1.0, BEAN_L[2] + 0.22];
/** the hallway's sun (the low late-afternoon sun outside the window; behind-left of the hook spot): world bearing (deg, atan2(z, x) of the
 *  horizontal vector TOWARD the sun) + elevation. ONE sun for every hallway shot (SUN_FROM); THE TURN changes its colour + strength only. */
export const SUN_BEARING = 225, SUN_EL_GOLD = 11;

/** THE CONTROL ROOM (local to BRAIN; shots 2, 4). THE BALCONY: a cosy closed control room (floor y 0 from BR_X0 to the rail at BALC_EDGE_X,
 *  back wall BR_BACK_Z, ceiling BR_CEIL; padded pink-and-cream walls, a curved console with little dials + screens (NO words), a round
 *  PORTHOLE window PORT_L on the back wall (the low sun outside = the visible source) + console lamps); the open RAIL at BALC_EDGE_X looks down
 *  into THE SHOULDER BAY (floor BAY_Y, the far wall BAY_X1, the same back wall + ceiling: one closed hall). THE PUSH LEVER: its base on the
 *  balcony floor at LEVER_L (a brass base block with the "PUSH" plate on its front face), its pivot LEVER_PIVOT_Y above the floor, its arm
 *  LEVER_LEN long ending in a big red KNOB (radius LEVER_KNOB_R); it swings in the SCREEN PLANE (x-y): angle (rad from vertical, + = toward
 *  screen-right) lerp(LEVER_A_OFF, LEVER_A_ON, brainAt.lever); leverKnob(k) = the knob centre. THE OPERATOR stands screen-left of it (OP_L
 *  soles, card scale OP_SC) and hauls the knob toward himself. THE NERVE CABLE: from the lever base along CABLE_PTS (over the rail, down the
 *  bay wall) into THE SHOULDER (cablePt(u)): the ball joint centre SHOULDER_L (DELTOID_R the muscle pillow's radius), the striped arm BEAM
 *  running out to +x (through a soft gasket in the bay's far wall), lifting by up to BEAM_LIFT rad on brainAt.beamUp. */
export const BR_X0 = -2.4, BALC_EDGE_X = 0.95, BR_BACK_Z = -1.8, BR_FRONT_Z = 4.5, BR_CEIL = 2.6, BAY_Y = -3.2, BAY_X1 = 4.2;
export const PORT_L: V3 = [-1.35, 1.55, BR_BACK_Z];
export const LEVER_L: V3 = [0.15, GROUND_Y, -0.45], LEVER_PIVOT_Y = 0.42, LEVER_LEN = 0.78, LEVER_KNOB_R = 0.085;
export const LEVER_A_OFF = 0.15, LEVER_A_ON = -0.97;
export const OP_L: V3 = [-0.8, GROUND_Y, -0.12], OP_SC = 0.55;
export const CABLE_PTS: V3[] = [[0.3, 0.06, -0.45], [0.88, 0.06, -0.45], [0.98, -0.12, -0.5], [1.02, -1.55, -0.55], [1.35, -2.2, -0.6]];
export const SHOULDER_L: V3 = [1.75, -2.35, -0.6], DELTOID_R = 0.45, BEAM_LIFT = 0.35;
/** the lever's knob centre (local to BRAIN) for a lever value k (0 OFF .. 1 ON; the overshoot 1.08 swings a touch past ON) */
export const leverKnob = (k: number): V3 => {
  const a = LEVER_A_OFF + (LEVER_A_ON - LEVER_A_OFF) * k;
  return [LEVER_L[0] + LEVER_LEN * Math.sin(a), LEVER_PIVOT_Y + LEVER_LEN * Math.cos(a), LEVER_L[2]];
};
/** a point a fraction u along the nerve cable (local to BRAIN): 0 the lever base .. 1 the shoulder */
export const cablePt = (u: number): V3 => along3([...CABLE_PTS, SHOULDER_L], u);

/** THE AUCTION ROOM (local to AUCTION; shot 6): a CLOSED posh room (floor y 0, back wall AUC_BACK_Z, side walls +-AUC_HW, ceiling AUC_CEIL;
 *  wood panels, red velvet curtains, a CHANDELIER at CHANDELIER_L = the visible key light, wall lamps), a low RISER at the back (height
 *  RISER_H, its front edge at RISER_Z) carrying THE PODIUM (PODIUM_L on the riser, top PODIUM_H above it; the gavel's sound block on top at
 *  BLOCK_L) with THE AUCTIONEER behind it (AUCT_L soles, card scale AUCT_SC). THE LOT = THE GIRAFFE standing on the floor in front of the riser
 *  (GIRAFFE_L soles, card scale GIRAFFE_SC; ~4 m tall; its chin lands on BEAN's head at 1076). Rows of chairs (CHAIR_ROWS z, CHAIR_DX
 *  apart, seat CHAIR_SEAT_H); BEAN sits in the front row (AUC_SEAT_L = his pelvis), the BIDDERS fill the other chairs (bidderSeat(r, i)). */
export const AUC_BACK_Z = -4.2, AUC_HW = 3.8, AUC_CEIL = 5.6, AUC_FRONT_Z = 7;
export const RISER_H = 0.45, RISER_Z = -1.6;
export const PODIUM_L: V3 = [1.35, RISER_H, -2.0], PODIUM_H = 1.1;
export const BLOCK_L: V3 = [1.35, RISER_H + PODIUM_H + 0.03, -1.9];
export const AUCT_L: V3 = [1.35, RISER_H, -2.35], AUCT_SC = 0.95;
export const GIRAFFE_L: V3 = [0.45, GROUND_Y, -1.0], GIRAFFE_SC = 1.0;
export const CHANDELIER_L: V3 = [0, 4.7, -1.0];
export const CHAIR_ROWS = [0.4, 1.35, 2.3], CHAIR_DX = 0.62, CHAIR_SEAT_H = 0.46;
export const AUC_SEAT_L: V3 = [-0.55, CHAIR_SEAT_H + 0.04, 0.4];
/** a bidder's seated pelvis (local to AUCTION): row r (0 front), seat i (-3..3; BEAN's seat (r 0, i -1) is skipped by cast) */
export const bidderSeat = (r: number, i: number): V3 => [i * CHAIR_DX + 0.07, CHAIR_SEAT_H + 0.04, CHAIR_ROWS[r] ?? CHAIR_ROWS[0]];
/** every OCCUPIED chair [r, i] besides BEAN's (r 0, i -1): only OUTSIDE the centre (|x| > 1.0 m) in every row: a bidder must never block
 *  BEAN, the podium or the giraffe in C6sold (the rows behind sit NEARER the camera). The chairs (sets) = BEAN's + these. */
export const BIDDER_SEATS: [number, number][] = [];
for (let r = 0; r < CHAIR_ROWS.length; r++) for (let i = -3; i <= 3; i++) {
  if (r === 0 && i === -1) continue;
  if (Math.abs(i * CHAIR_DX + 0.07) <= 1.0) continue;
  BIDDER_SEATS.push([r, i]);
}

const Hm = (x: number, y: number, z: number): V3 => at(HOME, x, y, z);
const mixV = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** BEAN's SOLES (world) per shot: shot 1 BEAN_L -> the hop BACK into the doorway (108-118) -> PUSH_BEAN_L; shot 3 PUSH_BEAN_L -> the hop OUT
 *  (598-612) -> BEAN_L; shot 5 the bench (soles on the floor just in front of SEAT_L); shot 6 his auction chair; shot 7 BEAN_L. The hops'
 *  vertical arcs are cast's (this is the ground track). */
export const beanSoles = (id: number, t: number): V3 => {
  if (id === 1) return Hm(...mixV(BEAN_L, PUSH_BEAN_L, hookAt(1, t).step));
  if (id === 3) return Hm(...mixV(PUSH_BEAN_L, BEAN_L, doorAt(3, t).hop));
  if (id === 5) return Hm(SEAT_L[0], GROUND_Y, SEAT_L[2] + 0.2);
  if (id === 6) return at(AUCTION, AUC_SEAT_L[0], GROUND_Y, AUC_SEAT_L[2] + 0.2);
  return Hm(...BEAN_L);
};
/** the operator's soles (world) */
export const operatorSoles = (): V3 => at(BRAIN, ...OP_L);

/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL, RL_PAL, TN_PAL: the copied kits import them) + FA_PAL */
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
/** "Floating Arm"'s things. THE SIGNAL colour = a warm electric yellow with a cyan core (the pulses, the lever glow); THE PUSH colour = the
 *  timer's orange ring. The goo is AMBER (never skin-coloured). The giraffe is warm yellow with brown patches. */
export const FA_PAL = {
  stripeRed: "#e0303a", stripeCream: "#fff0d8", skin: "#ffcfa6", hair: "#7a4a2a",
  hallWall: "#f4e2c0", hallWallDk: "#d8b890", hallTrim: "#fff6e6", doorWood: "#b8743a", doorWoodDk: "#7a4a22", floorWood: "#c8884a", runner: "#3a6ab8",
  nextRoom: "#a8d0c8", sconce: "#ffd27a", lampShade: "#ffe6b0", bench: "#8a5a3a", window: "#ffd8a0", sunset: "#ff8a3a", shadeBlue: "#4a5aa8",
  timerFace: "#fff4dc", timerRing: "#ff7a2a", timerRingBg: "#e8dcc8", timerBody: "#e0303a", timerBell: "#ffd23a", push: "#241726",
  ctrlWall: "#f4b8c0", ctrlWallDk: "#c87a8a", ctrlPad: "#fff0e0", console: "#3a4a7a", consoleHi: "#5a6aa8", brass: "#d8a83a", brassDk: "#8a6a2a",
  lever: "#c8ccd4", knob: "#e0242a", plate: "#fff4dc", goo: "#ffb02a", gooHi: "#ffe08a", gooDk: "#c86a10",
  nerve: "#ffe23a", nerveHi: "#fffbe0", nerveCore: "#3ae0ff", deltoid: "#e8505a", deltoidHi: "#ff9aa0", deltoidDk: "#a82a3a", joint: "#f4f0e8",
  coat: "#f8f8ff", headset: "#2a2a3a",
  panel: "#7a3a2a", panelHi: "#a85a3a", velvet: "#a8182a", velvetDk: "#6a0a1a", gold: "#ffc23a", goldDk: "#b8862a", suit: "#2a2a3a", bowTie: "#e0242a",
  gavel: "#8a5a2a", giraffe: "#ffc84a", giraffePatch: "#a8601a", bow: "#e0242a", sold: "#e0242a", soldText: "#ffffff", chair: "#7a2a3a",
  tag: "#fff4dc", tagInk: "#241726", tagString: "#c8a070", glowMus: "#ff7a4a", glowBrain: "#ff9ad0", glowBrainHi: "#fff0fa",
  follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const Ho = (x: number, y: number, z: number): V3 => at(HOME, x, y, z), Br = (x: number, y: number, z: number): V3 => at(BRAIN, x, y, z);
const Au = (x: number, y: number, z: number): V3 => at(AUCTION, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// your 0 arm 8 ITSELF 40 | try 83 it 92 | (glide 96-118) stand 107 DOORWAY 121 | press 149 hand 176 hard 184 FRAME 203 | keep 239 talk 266 |
// brain 302 (HARD CUT, THE CONTROL ROOM) PUSH 332 SIGNAL 340 | (glide 336-354 down the cable) SHOULDER 358 | (glide 392-412) longer 397 push 411
// STUCK 466 on 474 | keep 509 (HARD CUT, the doorway) [THE HOLD 530-589: STILL] now 589 | (glide 596-624) step 596 out 604 LOOSE 644 FLOATING 675
// up 686 you're 719 doing 731 | your brain 779 (HARD CUT, THE CONTROL ROOM) push 814 | even 844 (HARD CUT, THE BENCH) STOPPED 859 | THE TURN now
// 899 weird 909 | (glide 930-950) its 948 ARM 960 | (glide 964-982) MUSCLES 986 | (glide 996-1014) BRAIN 1019 | but 1054 (HARD CUT, THE MEME)
// CHOICE 1075 | follow 1101 (HARD CUT) facts 1138 | THE LOOP glide 1144-1166 -> C1hook STILL -> frame 0.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shot 1: THE HOOK + THE DOORWAY PUSH ----
// C1hook: frame 0 + THE LOOP's landing: BEAN head-to-feet, BIG + CENTRED (~65 % of the frame height), the floating arm + the pressing hand +
// his whole head fully in frame (>= 80 px from every edge), the doorway softly behind him (a calm wall behind his head)
const C1hook = (f: number) => K(f, Ho(0.34, 0.95, 3.78), Ho(0.34, 0.9, 0.35), 40);
// C1door: THE PUSH: the whole door frame + BEAN in it head-to-toe + the PUSH TIMER on its stand screen-left; a touch from screen-left so the
// inner face of the screen-right jamb (where the back of his hand presses) reads
// (QA A2) a 3/4 view from screen-left: the lit inner face of the screen-right jamb + the back of his hand on it read; the timer screen-right;
// k = the gentle push-in (0 at 150 -> 1 at 302)
const C1D_P = Ho(-1.45, 1.02, 2.8), C1D_L = Ho(0.34, 0.9, -0.38);
const C1door = (f: number, k = 0) => K(f, mix3(C1D_P, C1D_L, 0.1 * k), C1D_L, 45);
// ---- shot 2: THE CONTROL ROOM ----
// C2lever: the operator + the lever + the PUSH plate + the cable's start; C2shoulder: down in the bay: the giant shoulder (deltoid + joint +
// the beam) + the cable arriving; C2stuck: closer on the gummed lever + the operator tugging (his whole body + the knob)
const C2lever = (f: number, d = 0) => K(f, Br(-0.16, 1.05, 3.65 - 0.01 * d), Br(-0.16, 0.62, -0.35), 47);
const C2shoulder = (f: number, d = 0) => K(f, Br(1.05, -1.45, 2.7 - 0.01 * d), Br(1.7, -2.25, -0.6), 44);
const C2stuck = (f: number, d = 0) => K(f, Br(-0.25, 0.95, 3.4 - 0.01 * d), Br(-0.25, 0.6, -0.35), 40);
// ---- shot 3: THE HOLD + THE RELEASE + THE FLOAT ----
// C3door ~ C1door (the same push framing: the viewer is still at their doorway); C3float: BEAN at BEAN_L from the knees up + the WHOLE
// floating arm up to 90 deg (the hand + fingertips >= 80 px inside the right edge), his whole head, a calm wall behind
const C3door = (f: number, d = 0) => K(f, mix3(C1D_P, C1D_L, 0.1 + 0.001 * d), C1D_L, 45);
// (QA-A5 / C25) centred between the shrug hand (screen-left) + the 85 deg float hand (screen-right): both hands whole
const C3float = (f: number, d = 0) => K(f, Ho(0.25, 1.02, 3.95 - 0.01 * d), Ho(0.25, 0.97, 0.35), 40);
// ---- shot 4: THE CONTROL ROOM: the operator hanging off the stuck lever ----
// (QA-A4) the operator dangling off the knob (screen-left, clear air under his kicking feet, the tipped stool) + the gummed PUSH base
const C4hang = (f: number, d = 0) => K(f, Br(-0.3, 1.0, 3.75 - 0.01 * d), Br(-0.3, 0.62, -0.3), 40);
// ---- shot 5: THE BENCH ----
// C5snack: THE TURN in ONE frame: seated BEAN + the floating arm + the lamp + its chain + the window (the sun); C5arm: the floating arm + the
// ARM tag + his head; C5musc: his shoulder + head (the glow + the MUSCLES tag); C5brain: his head + the brain glow + the BRAIN tag (whole head)
// (QA-B14) every bench framing keeps the window's top rail ABOVE the watermark band (look heights tuned for it, glides included)
const C5snack = (f: number, d = 0) => K(f, Ho(-1.6, 1.0, 3.6 - 0.01 * d), Ho(-1.6, 0.9, -0.2), 40);
// (QA-B8 / A1) the three beats BUILD in ONE readable frame: the floating hand + the ARM tag, the MUSCLES tag + the BRAIN tag all stay in
// frame with his whole head to the cut (a small push-in + tilt-up per beat, never past the hand)
const C5arm = (f: number, d = 0) => K(f, Ho(-1.6, 1.03, 3.4 - 0.01 * d), Ho(-1.6, 0.95, -0.2), 40);
const C5musc = (f: number, d = 0) => K(f, Ho(-1.59, 1.05, 3.3 - 0.01 * d), Ho(-1.59, 0.97, -0.2), 40);
const C5brain = (f: number, d = 0) => K(f, Ho(-1.56, 1.08, 3.25 - 0.01 * d), Ho(-1.56, 1.0, -0.2), 40);
// ---- shot 6: THE MEME: BEAN (front row, his arm UP) big in the foreground, the auctioneer + gavel + the giraffe behind, all in ONE frame ----
const C6sold = (f: number, d = 0) => K(f, Au(-0.72, 1.0, 3.8 - 0.02 * d), Au(0.08, 1.5, -1.0), 54);
// ---- shot 7: FOLLOW (BEAN + the FOLLOW sign high in his floating hand, screen-right) + THE LOOP (the glide back to C1hook 1144-1166) ----
const C7follow = (f: number, d = 0) => K(f, Ho(0.32, 1.2, 4.85 - 0.02 * d), Ho(0.32, 1.18, 0.35), 40);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(96), C1door(118), C1door(150), C1door(302, 1)],
  2: [C2lever(302), C2lever(340, 1), C2shoulder(358), C2shoulder(392, 1), C2stuck(412), C2stuck(509, 1)],
  3: [C3door(509), C3door(596), C3float(624), C3float(779, 1)],
  4: [C4hang(779), C4hang(844, 1)],
  5: [C5snack(844), C5snack(930, 1), C5arm(950), C5arm(964, 1), C5musc(982), C5musc(996, 1), C5brain(1014), C5brain(1054, 1)],
  6: [C6sold(1054), C6sold(1101, 1)],
  7: [C7follow(1101), C7follow(1144, 1), C1hook(1166), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {
  // (QA B1 / A4) the two control-room glides arc OUT in front of the balcony slab + the ladder (never through the set, nothing at the lens)
  2: [
    //   (the camera crosses the slab's height only while it looks DOWN into the bay: the slab's fascia stays out of the frame)
    { k: [C2lever(340, 1), K(349, Br(0.75, 0.3, 3.95), Br(1.1, -1.3, -0.55), 43), C2shoulder(358)], rest: [true, true] },
    { k: [C2shoulder(392, 1), K(401, Br(0.75, 0.25, 3.95), Br(1.15, -1.5, -0.6), 43), C2stuck(412)], rest: [true, true] },
  ],
};
/** camera shakes: [frame, amplitude] (the jamb thunk, the goo setting, THE TURN's click, the gavel BANG). NEVER in THE HOLD (530-589). */
const KICKS: [number, number][] = [[149, 0.0012], [BEAT.stuck, 0.0025], [900, 0.0015], [BEAT.bang, 0.004]];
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
// (1185 == 0); steps only on the cuts
const DOFK: [number, number][] = [[0, 0.025], [301, 0.025], [302, 0.06], [508, 0.06], [509, 0.025], [778, 0.025], [779, 0.06], [843, 0.06], [844, 0.025],
  [1053, 0.025], [1054, 0.06], [1100, 0.06], [1101, 0.025], [TOTAL, 0.025]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
