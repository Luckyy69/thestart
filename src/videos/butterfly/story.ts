// "Gut Texts" (why you get butterflies in your stomach): Bean Stories short #34, timed to ~/butterfly-short/voice/words.json (83 words,
// last word "you." ends 28.11 s = frame 843; voice.wav 28.28 s). TOTAL 880 frames (29.33 s) = voice + ~1.1 s (the button: BEAN steps
// out into the warm spotlight, calm, his gut's last text buzzing in his pocket).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Butterflies in your stomach are a stress alarm."), climbing to
// ONE twist: your gut has its OWN nervous system (hundreds of millions of nerve cells) and it talks to your brain way more than your
// brain talks back: butterflies are your GUT TEXTING YOU.
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 18 frames, eased, never a whip) + 1 TUMMY IRIS
// (24 "stomach": a circle opens from BEAN's tummy onto GUT TOWN: two layers, the town clipped to the iris, 26-40) + 5 HARD CUTS (82
// "When" Brain HQ; 131 "ready" backstage; 173 "Blood" the gut map; 400 THE PEAK meme backstage; 440 THE TURN gut town; 712 "So" the
// button backstage) + 2 SEAMLESS changes (298 in gut town: the map glide lands in the emptied square; 616 in the nerve city: the
// label shot rises up the vagus cable) + 1 NERVE WIPE (a cyan nerve-fibre burst out of the glowing manhole covers the frame: the
// cut at 486 = THE SECOND BRAIN city).
// 3 LIGHT low sun, long shadows, blue shade, haze: BACKSTAGE at a small school theatre's talent show at GOLDEN HOUR (the low sun pours
// in horizontally through the half-open scenery DOCK DOOR screen-left: long shadows to screen-right, blue shade, dusty haze; warm
// STAGE LIGHT leaks through the curtain gap) -> GUT TOWN (a cosy pink-peach town inside the tummy, lit by a big warm SUN LAMP low on
// its skyline: long shadows, blue shade) -> Brain HQ (dim + cosy, a "LIVE" monitor of the stage) -> THE PEAK (a queasy green
// spotlight backstage) -> **THE TURN "Now the weird part" (440, hard cut in, then on a STILL camera): the stomach yanks the town's
// big LIGHT SWITCH (440-446): the sun lamp clicks OFF (446-458), the warm light dies, the town drops to a cool NIGHT BLUE and the
// hidden NERVE NETWORK in its streets glows up cyan (450-470)** -> the SECOND BRAIN (a glowing blue nerve-network city at night,
// a cool haze) -> backstage again (golden), and BEAN walks out into the warm spotlight.
// 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: the HARD CUT at 400 ("flutter."): BEAN PALE GREEN and wobbly,
// cheeks puffed, eyes spiralling, a SWARM of cartoon butterflies pouring out of his collar and the corners of his mouth; held to
// the hard cut at 440 (it never fades).
// Facts (SCRIPT.md): nervousness = the sympathetic fight-or-flight response: blood flow shifts away from the gut to the muscles, gut
// motility changes: "butterflies" (Cannon 1915; Browning & Travagli 2014); the gut's own ENTERIC nervous system has roughly 200-600
// MILLION neurons (Furness 2012: say "hundreds of millions", never an exact count); about 80 % of vagus fibres are AFFERENT (gut ->
// brain) (Breit et al. 2018): the up/down message counter ends ~4 : 1 (80 vs 20). Every character GENERIC: no real people, no
// likenesses, no logos, no brands, no app logos (the phone + chat UI are generic cartoons).
// Watermark + captions on (Butterfly.tsx). World units metres. PLACES (each its own world offset):
//   BACK (0,0,0)      BACKSTAGE in the wings of a small school theatre (shots 1, 4, 7 THE PEAK "meme", 11): the heavy red MAIN CURTAIN
//                     across the back (z CURT_Z) with a GAP (GAP_L) leaking warm stage light (the stage + its SPOTLIGHT beyond), the
//                     half-open scenery DOCK DOOR in the screen-left wall (the low golden sun), ropes, sandbags, a costume rail.
//   HQ (1000,0,0)     BRAIN HQ (shot 3): the console + the "LIVE" monitor (the stage + the audience as BEAN sees them), the giant red
//                     "RUN!" LEVER, the OFFICER.
//   GUT (2000,0,0)    GUT TOWN, the stomach's little town (shots 2, 5, 6, 8): the town SQUARE (cobbles; the STRESS ALARM bell tower
//                     screen-left; the light SWITCH post; the glowing MANHOLE), the warm SUN LAMP low on the skyline, the HIGHWAY out
//                     through the town gate to a FORK with the "ARMS" / "LEGS" signs.
//   NERVE (3000,0,0)  THE SECOND BRAIN (shots 9, 10): a glowing blue nerve-network city at night under the town; the "SECOND BRAIN"
//                     hard-hat sign; the VAGUS cable rising from the hub to the BRAIN building above; the up/down message COUNTER.
import { W } from "./words";
export { W, WF, WE, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 880;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1408000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const BACK: V3 = [0, 0, 0];
export const HQ: V3 = [1000, 0, 0];
export const GUT: V3 = [2000, 0, 0];
export const NERVE: V3 = [3000, 0, 0];

/** named beat FRAMES (audio cues + key gags). Derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (backstage) ----
  butterflies: 0,                    // 0: BEAN peeking through the curtain gap at the spotlit stage; he pulls back, gulps, clutches his tummy
  stomach: fr(W.stomach),            // 24: "your STOMACH": THE TUMMY IRIS opens from his tummy (26-40) onto GUT TOWN
  // ---- shot 2 STRESS ALARM (gut town square, under the iris from 26) ----
  stress: fr(W.stress),              // 44: "are a STRESS ALARM (55).": butterflies flutter round the square; the STRESS ALARM bell RINGS on 55
  alarm: fr(W.alarm),
  // ---- shot 3 NERVOUS (HARD CUT: Brain HQ) ----
  when: 82,                          // 82: "WHEN you're NERVOUS (93), your BODY (118) GETS (125)": the officer sees the LIVE monitor (the audience!),
  nervous: fr(W.nervous),            //     gulps (93-105), grabs the giant RUN! lever (110-120) and SLAMS it (122-127, a kick)
  gets: fr(W.gets),
  // ---- shot 4 READY TO RUN (HARD CUT: backstage) ----
  ready: 131,                        // 131: "READY to RUN (141).": BEAN drops into a SPRINTER'S CROUCH aimed at the dock door (131-141), quivering
  run: fr(W.run),
  // ---- shot 5 BLOOD RUSHES (HARD CUT: gut town from above: the road map) ----
  blood: 173,                        // 173: "BLOOD RUSHES AWAY from your STOMACH (207)...": the blood-cell beans' little cars drive OUT of town
  stomach2: fr(W.stomach2),          //      (carAt 176-300); glide 222-244 up the highway to the fork
  arms: fr(W.arms),                  // 248: "to your ARMS and LEGS (261).": the cars split at the fork under the big "ARMS" / "LEGS" signs
  legs: fr(W.legs),
  // ---- shot 6 HEY! (seamless at 298: the glide lands in the EMPTIED square) ----
  gut: fr(W.gut),                    // 304: "Your GUT GOES, "HEY! (324) WHERE'S EVERYBODY GOING?" (357)": the stomach alone in its empty town, arms
  hey: fr(W.hey),                    //      out, the big speech bubble (324-378); a tumbleweed rolls through (300-345)
  starts: fr(W.starts),              // 388: "And it STARTS to FLUTTER": the stomach shakes + flutters (385-399), butterflies lift off it
  // ---- shot 7 THE PEAK (HARD CUT: backstage, the meme) ----
  peak: 400,                         // 400: HARD CUT -> "FLUTTER.": BEAN THE QUEASY MEME (fully on 400), held to 439
  // ---- shot 8 THE TURN (HARD CUT: gut town square; the light changes on a still camera) ----
  turn: 440,                         // 440: "NOW the WEIRD (450) PART (458).": the stomach yanks the LIGHT SWITCH (440-446), the SUN LAMP clicks off
  weird: fr(W.weird),                //      (446-458): warm -> night blue (LOOK gut -> night 446-458); the street NERVE NETWORK glows up (450-470);
  part: fr(W.part),                  //      the camera pushes down into the glowing MANHOLE (470-486); THE NERVE WIPE 474-498 (cut 486)
  // ---- shot 9 THE SECOND BRAIN (under the nerve wipe: the glowing nerve city) ----
  gut2: fr(W.gut2),                  // 503: "Your GUT HAS ITS OWN NERVOUS SYSTEM (526-548)...": the network city, the "SECOND BRAIN" hard-hat sign
  own: fr(W.own),                    //      swings up on its post (sign 512-522), nerve-cell workers in hard hats, pulses running
  nervous2: fr(W.nervous2),
  hundreds: fr(W.hundreds),          // 561: "with HUNDREDS of MILLIONS (577) of NERVE CELLS (599).": the label "HUNDREDS OF MILLIONS OF NERVE CELLS" (label
  millions: fr(W.millions),          //      555-612), the whole city twinkles (fire)
  cells: fr(W.cells),
  // ---- shot 10 TEXTING (seamless at 616: the camera rises along the VAGUS cable to the brain) ----
  talks: fr(W.talks),                // 624: "And it TALKS to your BRAIN (640) WAY MORE (650-661)": the stomach types like mad at the cable's foot, a FLOOD
  brain: fr(W.brain),                //      of chat bubbles shoots UP the cable (flood 628-700), the COUNTER races (up 80 vs down 20 by 700)
  way: fr(W.way),
  talks2: fr(W.talks2),              // 677: "than your brain TALKS BACK (685).": the officer at the brain's window sends ONE tiny "k" down (k 677-703)
  back: fr(W.back),
  // ---- shot 11 THE BUTTON (HARD CUT: backstage) ----
  so: 712,                           // 712: "SO NEXT TIME you GET (734) BUTTERFLIES (739)...": BEAN backstage again, nervous; his PHONE BUZZES (734-744),
  get: fr(W.get),                    //      he lifts it (740-754): a chat from "GUT" + a butterfly: "u got this" (chat 748-754, held)
  listen: fr(W.listen),              // 782: "LISTEN.": he breathes in (782-798), his butterflies settle into a neat V formation, he smiles (794-804)
  texting: fr(W.texting),            // 823: "Your GUT is TEXTING YOU.": he has walked out through the curtain into the warm SPOTLIGHT (804-826); still
  end: 880,                          //      camera from 820; he glances back with a confident grin (826-836), one last buzz + a butterfly (836-850)
} as const;

export const FLASHES: number[] = [BEAT.peak]; // the MEME punch (one decaying flash, no strobe)

export type Look = "back" | "meme" | "hq" | "gut" | "night" | "nerve";
export type Place = "back" | "hq" | "gut" | "nerve";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 40, look: "back", place: "back", light: "golden" },     // THE HOOK: "Butterflies in your stomach" (0-34) + the TUMMY IRIS (26-40)
  { id: 2, a: 40, b: 82, look: "gut", place: "gut", light: "golden" },      // STRESS ALARM (under the iris from 26): "are a stress alarm." (36-70)
  { id: 3, a: 82, b: 131, look: "hq", place: "hq", light: "golden" },       // NERVOUS (HARD CUT): "When you're nervous, your body gets" (82-130)
  { id: 4, a: 131, b: 173, look: "back", place: "back", light: "golden" },  // READY TO RUN (HARD CUT): "ready to run." (131-154)
  { id: 5, a: 173, b: 298, look: "gut", place: "gut", light: "golden" },    // BLOOD RUSHES (HARD CUT): "Blood rushes away from your stomach... to your arms and legs." (173-276)
  { id: 6, a: 298, b: 400, look: "gut", place: "gut", light: "golden" },    // HEY! (seamless): "Your gut goes, "Hey! Where's everybody going?" And it starts to" (298-398)
  { id: 7, a: 400, b: 440, look: "meme", place: "back", light: "golden" },  // THE PEAK (HARD CUT): "flutter." (400-414)
  { id: 8, a: 440, b: 486, look: "gut", place: "gut", light: "golden" },    // THE TURN (HARD CUT; gut -> night 446-458): "Now the weird part." (440-470)
  { id: 9, a: 486, b: 616, look: "nerve", place: "nerve", light: "day" },   // THE SECOND BRAIN (under the nerve wipe): "Your gut has its own nervous system... with hundreds of millions of nerve cells." (496-610)
  { id: 10, a: 616, b: 712, look: "nerve", place: "nerve", light: "day" },  // TEXTING (seamless): "And it talks to your brain way more than your brain talks back." (616-696)
  { id: 11, a: 712, b: 880, look: "back", place: "back", light: "golden" }, // THE BUTTON (HARD CUT): "So next time you get butterflies... listen. Your gut is texting you." (712-843)
];
/** dissolve lengths (frames) INTO shot id. None in this short (the iris into 2 is a clipped second layer: IRIS) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["gut", "night", 446, 458, "gut"],            // THE TURN "Now the weird part": the stomach switches the sun lamp OFF: golden town -> cool night blue
];
/** shots that share another shot's (frozen) sun: backstage (4, 7, 11 share 1's), gut town (5, 6, 8 share 2's), the nerve city (10 shares 9's) */
export const SUN_FROM: Record<number, number> = { 4: 1, 7: 1, 11: 1, 5: 2, 6: 2, 8: 2, 10: 9 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };

/** a trapezoid-velocity ease 0..1 (accel / decel over the fraction a at each end, constant speed 1 / (1 - a) between) */
const trap = (x: number, a = 0.15) => {
  const u = clamp01(x), v = 1 / (1 - a);
  return u < a ? (v * u * u) / (2 * a) : u > 1 - a ? 1 - (v * (1 - u) * (1 - u)) / (2 * a) : v * (u - a / 2);
};
const coverR = (c: [number, number], pad: number) => Math.max(...[[0, 0], [1080, 0], [0, 1920], [1080, 1920]].map(([x, y]) => Math.hypot(x - c[0] * 1080, y - c[1] * 1920))) + pad;
/** THE TUMMY IRIS (24 "stomach"; global frame f; Butterfly.tsx): the GUT TOWN layer (shot `into`) is drawn OVER backstage, clipped to a
 *  circle centred on BEAN's TUMMY (screen fraction c of 1080 x 1920: C1tummy looks at TUMMY_L, so c = the frame centre) whose radius
 *  grows from 0 (f0) to full cover (f1: past the farthest corner + the rim); trapezoid speed, <= ~10 % of the frame width per frame.
 *  fx_vision TummyIris draws the soft pink TUMMY-WALL rim on the circle edge. From f1 on only shot `into` renders. The backstage
 *  camera must hold his tummy on c from f0 - 6. */
export const IRIS = { into: 2, f0: 26, f1: 40, c: [0.5, 0.67] as [number, number], rim: 60 };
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
/** THE NERVE WIPE (global frame f; Butterfly.tsx draws fx_vision NerveWipe): a burst of glowing CYAN nerve fibres (branching dendrites,
 *  bright synapse dots) grows out of the glowing MANHOLE's screen point c0 (C8dive looks straight at it: the frame centre) and COVERS the
 *  frame 100 % from shut0 through shut1 (the cut at 486 hides there), then a hole opens from c1 and the fibre ring sweeps out past the
 *  corners onto the nerve city. cover 0..1 = the burst radius / its full-cover radius while closing; while opening (out) cover 1..0.
 *  Radii grow <= ~12 % of the frame width per frame (trapezoid). Words: "part." ends 470, "Your" 496: the wipe sits in the gap. */
export const NERVEWIPE = { close: 474, shut0: 484, shut1: 486, open1: 498, c0: [0.5, 0.5] as [number, number], c1: [0.5, 0.48] as [number, number], rim: 80 };
export const wipeAt = (f: number): { cover: number; out: boolean; r: number; cx: number; cy: number } => {
  const S = NERVEWIPE;
  if (f < S.close || f >= S.open1) return { cover: 0, out: false, r: 0, cx: 0, cy: 0 };
  if (f < S.shut0) { const k = trap((f - S.close) / (S.shut0 - S.close), 0.1); return { cover: k, out: false, r: k * coverR(S.c0, 50), cx: S.c0[0] * 1080, cy: S.c0[1] * 1920 }; }   // QA-B B#5: a flatter trapezoid + a slimmer pad: <= 12 % of the width per frame
  if (f < S.shut1) return { cover: 1, out: false, r: 1e4, cx: S.c0[0] * 1080, cy: S.c0[1] * 1920 };
  const k = trap((f - S.shut1) / (S.open1 - S.shut1));
  return { cover: 1 - k, out: true, r: k * coverR(S.c1, S.rim), cx: S.c1[0] * 1080, cy: S.c1[1] * 1920 };
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** GUT TOWN shots 5-6 share ONE timeline (seamless at 298), the NERVE city shots 9-10 share ONE timeline (seamless at 616): their state is
 *  a function of the global time t. Shots 2 and 8 are gut town too (their own moments after a cut: gutAt covers them with their own keys). */
export const inGut = (id: number) => id === 2 || id === 5 || id === 6 || id === 8;
export const inNerve = (id: number) => id === 9 || id === 10;
export const inBack = (id: number) => id === 1 || id === 4 || id === 7 || id === 11;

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

/** BACKSTAGE (shots 1, 4, 11; local to BACK). bean = BEAN's SOLES (on the stage-floor boards, y 0), yaw (rad: 0 = facing the camera
 *  (+z), +PI = his back to us (peeking through the curtain), -PI/2 = facing screen-left (the dock door)).
 *  shot 1: peek (1 -> 0: his head through the curtain gap 0-8, pulls back 8-14), turn (0..1 he turns round to face us 8-16), gulp (0..1
 *  a big nervous gulp 14-20), clutch (0..1 both hands on his tummy 18-26, held: the iris opens from there).
 *  shot 4: crouch (0..1 he DROPS into a sprinter's crouch facing the dock door 131-141, held), quiver (frame-PAIR 0/1 his legs quiver
 *  143-172), dart (0..1 his eyes dart to the door 150-158).
 *  shot 11: nerv (0..1 nervous again 712-730), buzz (frame-PAIR 0/1 the phone BUZZES in his hand 734-746 + 836-846), lift (0..1 he lifts
 *  the phone to read 740-754), chat (0..1 the GUT's message pops up on the screen 748-754, held), breathe (0..1 a big calm breath in
 *  782-794, out 794-804), smile (0..1 794-804, held), part (0..1 the curtain halves part wide 798-812 as he walks through), walk (0..1
 *  along BEAN_OUT 804-826: through the gap into the SPOTLIGHT), glance (0..1 he glances back at the wings with a confident grin
 *  826-836, held), formation (0..1 his little butterflies settle into a neat V 784-800). */
export const BEAN_OUT: number[][] = [[0.2, -1.45], [0.5, -2.2], [0.55, -3.3]];   // BEAN_L -> the gap -> SPOT_L (x, z)
export const backAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { bean: BEAN_L as V3, yaw: 0, peek: 0, turn: 1, gulp: 0, clutch: 0, crouch: 0, quiver: 0, dart: 0, nerv: 0, buzz: 0, lift: 0, chat: 0, breathe: 0, smile: 0, part: 0, walk: 0, glance: 0, formation: 0 };
  if (id === 1) {
    const back = ramp(t, T(6), T(10)), b: V3 = [BEAN_PEEK[0] + (BEAN_L[0] - BEAN_PEEK[0]) * back, 0, BEAN_PEEK[2] + (BEAN_L[2] - BEAN_PEEK[2]) * back];
    const turn = ramp(t, T(8), T(8));
    return { ...Z, bean: b, yaw: Math.PI * (1 - turn), peek: 1 - ramp(t, T(6), T(6)), turn, gulp: pulse(t, T(14), T(3), T(1), T(3)), clutch: ramp(t, T(18), T(8)) };
  }
  if (id === 4) return { ...Z, yaw: -Math.PI / 2, crouch: ramp(t, T(131), T(10)), quiver: f >= 143 && f < 173 ? Math.floor(f / 2) % 2 : 0, dart: ramp(t, T(150), T(8)) };
  if (id === 11) {
    const walk = ramp(t, T(804), T(22)), p = alongXZ(BEAN_OUT, walk);
    return {
      ...Z, bean: [p.x, 0, p.z] as V3, yaw: Math.PI * (ramp(t, T(800), T(6)) - (1 - keys(f, [[826, 1], [831, 0.58], [834, 0.42], [839, 0]])[0])),   // turns away 800-806; QA-B B#17: back round 826-839 via a held profile
      nerv: ramp(t, T(712), T(18)) * (1 - ramp(t, T(784), T(12))),
      buzz: (f >= 734 && f < 746) || (f >= 836 && f < 846) ? Math.floor(f / 2) % 2 : 0,
      lift: ramp(t, T(740), T(14)) * (1 - ramp(t, T(796), T(8))), chat: ramp(t, T(748), T(6)) * (1 - ramp(t, T(796), T(8))),
      breathe: pulse(t, T(782), T(12), T(0), T(10)), smile: ramp(t, T(794), T(10)), part: ramp(t, T(798), T(14)), walk, glance: ramp(t, T(826), T(10)),
      formation: ramp(t, T(784), T(16)),
    };
  }
  return Z;
};
/** shot 7 THE PEAK (backstage, BEAN on BEAN_L): meme (1 for the whole shot: a STEP at 400 = the first frame; it ends at the hard cut 440:
 *  never fades), wobble (frame-PAIR 0/1: his whole body wobbles queasily: ONE small skew, alternate drawings), spiral (continuous phase
 *  0..1: the eye spirals turn), puff (frame-PAIR 0/1: the puffed cheeks bulge a little more / less), swarm (0..1: the butterfly swarm
 *  pours out of his collar + the corners of his mouth: ramps 400-406, then a continuous stream: fx/cast use swarmAt), green (0..1 the
 *  pale-green skin: 1 from 400). */
export const memeAt = (id: number, t: number) => {
  if (id !== 7) return { meme: 0, wobble: 0, spiral: 0, puff: 0, swarm: 0, green: 0 };
  const f = t * FPS;
  return { meme: 1, wobble: Math.floor(f / 3) % 2, spiral: (f % 24) / 24, puff: Math.floor(f / 4) % 2, swarm: ramp(t, T(400), T(6)), green: 1 };
};
/** THE MEME SWARM: butterfly i (0..N_SWARM-1) at global frame f: born at the collar or a mouth corner (src 0 = collar, 1 = mouth L, 2 =
 *  mouth R), it flaps up + out in a widening spiral (head-card units are cast's; this gives the abstract flight: u 0..1 its life,
 *  ang = its outward heading (rad), wing = frame-PAIR flap 0/1, on 0..1). Each lives 18 frames and loops (N_SWARM staggered evenly: a steady stream from 400 to 440). */
export const N_SWARM = 20;
export const swarmAt = (i: number, f: number): { u: number; ang: number; src: number; wing: number; on: number } => {
  const o = (i * 18) / N_SWARM, c = f - 400 - o, n = Math.floor(c / 18), u = c >= 0 ? (c - 18 * n) / 18 : 0;
  const on = f >= 400 && f < 440 && c >= 0 ? Math.min(1, u * 6, (1 - u) * 6) : 0;
  return { u, ang: -Math.PI / 2 + ((((i + 7 * n) * 137.5) % 360) - 180) * (Math.PI / 360) * 1.4, src: i % 3, wing: Math.floor((f + i) / 2) % 2, on };
};
/** BRAIN HQ (shot 3; global t): watch (0..1 the officer watching the LIVE monitor 82-92), nervous (0..1 he GULPS, sweats, collar tug
 *  93-105, held), grab (0..1 both hands grab the RUN! lever's handle 108-118), slam (0..1 the lever THROWN 0 = up/back .. 1 = down/forward
 *  120-127: a fast ease-in, a small bounce at 127-130), live (continuous phase: the monitor's audience shimmer). */
export const hqAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { watch: 0, nervous: 0, grab: 0, slam: 0, live: 0 };
  return { watch: ramp(t, T(82), T(10)), nervous: ramp(t, T(93), T(10)), grab: ramp(t, T(108), T(10)), slam: keys(f, [[116, 0], [121, -0.18], [124, 0.3], [127, 1.03], [129, 0.97], [131, 1]])[0], live: (f % 60) / 60 };
};
/** GUT TOWN (shots 2, 5-6 one timeline, 8; global t):
 *  shot 2: flutter (continuous phase: the butterflies' loops round the square), bell (0..1 the STRESS ALARM bell's swing amplitude: rings
 *  52-82, peak on 55: bellSwing(t) gives the angle), ears (0..1 the stomach covers its ears 56-64, held).
 *  shots 5-6: (the cars: carAt), tumble (0..1 a tumbleweed rolls across the empty square 300-345), arms (0..1 the stomach throws its arms
 *  out 316-326, held to 378), hey (0..1 the "HEY! WHERE'S EVERYBODY GOING?" bubble: in 324-330, held, out 372-378), shake (0..1 it
 *  starts to shake + flutter 384-394, held to 400: shakeAt frame pairs), lift (0..1 butterflies lift off it 388-400).
 *  shot 8: dazed (0..1 the stomach still dizzy from the peak 440-450), pull (0..1 it yanks the big LIGHT SWITCH down 440-446), lamp (1 ->
 *  0 the SUN LAMP's bulb dies 446-458), net (0..1 the NERVE NETWORK in the streets glows up cyan 450-470), grate (0..1 the MANHOLE glows
 *  450-466), pulse (continuous phase 0..1 the network's firing pulses). */
export const gutAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { flutter: 0, bell: 0, ears: 0, tumble: 0, arms: 0, hey: 0, shake: 0, lift: 0, dazed: 0, pull: 0, lamp: 1, net: 0, grate: 0, pulse: 0 };
  if (!inGut(id)) return Z;
  if (id === 2) return { ...Z, flutter: (f % 40) / 40, bell: ramp(t, T(52), T(3)) * (1 - ramp(t, T(68), T(14))), ears: ramp(t, T(56), T(8)) };
  if (id === 8) return { ...Z, dazed: 1 - ramp(t, T(440), T(10)), pull: pulse(t, T(440), T(6), T(4), T(8)), lamp: 1 - ramp(t, T(446), T(12)), net: ramp(t, T(450), T(20)), grate: ramp(t, T(450), T(16)), pulse: (f % 30) / 30 };
  return {
    ...Z, flutter: (f % 40) / 40, tumble: clamp01((f - 300) / 45), arms: ramp(t, T(316), T(10)) * (1 - ramp(t, T(378), T(8))),
    hey: ramp(t, T(324), T(6)) * (1 - ramp(t, T(372), T(6))), shake: ramp(t, T(384), T(10)), lift: ramp(t, T(388), T(12)),
  };
};
/** the STRESS ALARM bell's swing angle (rad, about its yoke; + = toward screen-right) at (id, t): a fast clang swing on gutAt.bell */
export const bellSwing = (id: number, t: number) => 0.5 * gutAt(id, t).bell * Math.sin(t * FPS * 0.55);
/** the stomach's shake (frame-PAIR skew -1 / +1 while shaking; 0 otherwise) */
export const shakeAt = (id: number, t: number) => { const s = gutAt(id, t).shake, f = t * FPS; return s > 0.01 ? s * (Math.floor(f / 2) % 2 ? 1 : -1) : 0; };
/** THE BLOOD CARS (gut town; local to GUT): car i (0..N_CARS-1: a cute red blood-cell bean driving a little round car) at global frame f.
 *  Shot 2: parked round the square (PARK[i], facing yaw PARK_YAW[i]). Shot 5: they drive off one after another (car i leaves at
 *  ~176-250, evenly spaced: see CAR_T0) along ROAD_MAIN to the FORK, then even i -> ROAD_ARMS, odd i -> ROAD_LEGS, at CAR_SPEED; on = 0 once at its road's end.
 *  Shots 6 + 8: none (the town is EMPTY). p = soles (y 0), yaw (0 = +z), k 0..1 along its whole route, wheel = the wheel phase. */
export const N_CARS = 8;
export const CAR_SPEED = 0.12;   // m per frame
/** frames between departures (QA-A B#6: 8, so the queue never stacks nose-in-tail) */
export const CAR_GAP = 8;
/** QA-A B#6: the cars MERGE onto ROAD_MAIN evenly spaced (CAR_GAP frames = 0.96 m apart): each car's road coordinate is
 *  (f - CAR_T0 - CAR_GAP i) * CAR_SPEED; before it reaches its join point (ROAD_MAIN[0], or [1] for the spots already past [0]) it drives
 *  its own approach leg from its parking spot, so no car ever catches up with the one ahead. */
const CAR_T0 = 194;
export const carAt = (i: number, f: number, id: number): { p: V3; yaw: number; k: number; on: number; wheel: number } => {
  const P0 = PARK[i];
  if (id !== 2 && id !== 5 && id !== 6) return { p: [0, 0, 0], yaw: 0, k: 1, on: 0, wheel: 0 };
  const road = [...ROAD_MAIN, ...(i % 2 ? ROAD_LEGS : ROAD_ARMS).slice(1)], Lr = polyLen(road);
  const j = P0[1] < ROAD_MAIN[0][1] ? 1 : 0, cj = polyLen(ROAD_MAIN.slice(0, j + 1)), Rj = ROAD_MAIN[j];
  const l0 = Math.hypot(Rj[0] - P0[0], Rj[1] - P0[1]), L = l0 + Lr - cj;
  const sRoad = (f - CAR_T0 - CAR_GAP * i) * CAR_SPEED, d = sRoad - (cj - l0);
  if (id === 2 || d <= 0) return { p: [P0[0], 0, P0[1]], yaw: PARK_YAW[i], k: 0, on: 1, wheel: 0 };
  let x: number, z: number, yaw: number;
  if (sRoad < cj) { const u = d / l0; x = P0[0] + (Rj[0] - P0[0]) * u; z = P0[1] + (Rj[1] - P0[1]) * u; yaw = Math.atan2(Rj[0] - P0[0], Rj[1] - P0[1]); }
  else { const a = alongXZ(road, sRoad / Lr); x = a.x; z = a.z; yaw = a.yaw; }
  const k = clamp01(d / L);
  // alternate cars keep to their own lane (odd = screen-right, the LEGS side), eased in as they pull away
  const o = (i % 2 ? -1 : 1) * 0.16 * Math.min(1, d / 0.6), ox = Math.cos(yaw) * o, oz = -Math.sin(yaw) * o;
  return { p: [x + ox, 0, z + oz], yaw, k, on: k < 1 ? Math.min(1, (1 - k) * L / 0.6) : 0, wheel: (d / 0.35) % 1 };
};
/** THE SECOND BRAIN (shots 9-10 one timeline; global t): sign (0..1 the "SECOND BRAIN" hard-hat sign swings up on its post 512-522),
 *  work (frame-PAIR 0/1 the nerve-cell workers' little hammering / waving), fire (continuous phase 0..1: firing pulses run along the
 *  fibres), twinkle (0..1 the WHOLE city twinkles brighter on "hundreds of millions" 561-575), label (0..1 the "HUNDREDS OF MILLIONS OF
 *  NERVE CELLS" label: in 555-561, held, out 606-612), type (frame-PAIR 0/1 the stomach typing like mad at the cable's foot 620-700),
 *  flood (0..1 the up-flood intensity 628-700), k (0..1 the officer's lone "k" 677-703: bubbleK), count ({ up, down }: countAt). */
export const nerveAt = (id: number, t: number) => {
  const f = t * FPS;
  if (!inNerve(id)) return { sign: 0, work: 0, fire: 0, twinkle: 0, label: 0, type: 0, flood: 0, k: 0 };
  return {
    sign: keys(f, [[512, 0], [519, 1.08], [522, 1], [614, 1], [630, 2]])[0], work: Math.floor(f / 5) % 2, fire: (f % 36) / 36, twinkle: pulse(t, T(561), T(6), T(10), T(12)),
    label: ramp(t, T(555), T(6)) * (1 - ramp(t, T(606), T(6))), type: f >= 620 && f < 700 ? Math.floor(f / 2) % 2 : 0,
    flood: ramp(t, T(628), T(8)) * (1 - ramp(t, T(700), T(10))), k: f >= 680 && f < 712 ? 1 : 0,
  };
};
/** THE CHAT BUBBLES up the VAGUS cable (local to NERVE): up bubble i (0..N_UP-1) leaves the stomach's phone at 628 + 5 i and rides UP the
 *  cable to the brain in 36 frames (u 0..1 from VAGUS_BASE to VAGUS_TOP; side = which side of the cable it rides, -1 / +1); text =
 *  UP_TEXTS[i % n] (a "*" = draw the BUTTERFLY icon, never an emoji glyph). The brain's replies: DOWN bubble j (0..N_DOWN-1, the hero
 *  "k" is j = 0 at 677) rides DOWN in 26 frames. on 0..1 (a 3-frame scale in/out at the ends). */
export const N_UP = 14, N_DOWN = 1;   // QA-B A#4: ONE lonely "k" (the bonk at 680), no extra replies
export const UP_TEXTS = ["u ok??", "!!!", "*", "WE'RE NERVOUS", "hello??", "*", "!!", "SO MANY PEOPLE", "*", "u ok??", "HELP", "*", "!!!", "brb panicking"];
export const DOWN_TEXTS = ["k"];
export const DOWN_F = [680];
export const bubbleUp = (i: number, f: number) => { const u = (f - (628 + 5 * i)) / 36; return { u: clamp01(u), side: i % 2 ? 1 : -1, text: UP_TEXTS[i % UP_TEXTS.length], on: u >= 0 && u < 1 && f < 712 ? Math.min(1, u * 12, (1 - u) * 12) : 0 }; };
/** the hero "k": drops out of the brain at 680, eases a short way down (u 1 -> 0.9 by 692) and HOLDS by the brain until the cut */
export const bubbleDown = (j: number, f: number) => { const d = f - DOWN_F[j]; return { u: 1 - 0.1 * smooth(d / 12), text: DOWN_TEXTS[j], on: d >= 0 && f < 712 ? Math.min(1, (d + 1) / 4) : 0 }; };
/** the message COUNTER (body's board by the cable): up 0 -> 80, down 0 -> 20 over 628-700 (~4 : 1, the vagus fibre fact), integers */
/** the DOWN count stays 0 until the brain's one reply (680), then clicks up in four quick jumps (5 each) to 20 by ~697 */
export const downRoll = (f: number) => { let s = 0; for (let k = 0; k < 4; k++) s += 5 * smooth((f - (680 + 4.5 * k)) / 3); return s; };
export const countAt = (f: number) => ({ up: Math.round(80 * smooth((f - 628) / 72)), down: Math.round(downRoll(f)) });

// ---------------- contract points (local to their place) ----------------
/** BACKSTAGE (local to BACK; shots 1, 4, 7, 11): the wings of a small school theatre. The floor = dark painted stage boards at y 0 (NO
 *  raised slab under BEAN: soles stand at y 0: deja QA A#1). The MAIN CURTAIN (heavy red velvet folds) hangs across x +-BACK_HW at z
 *  CURT_Z; its GAP (GAP_L: the two halves parted GAP_W, warm stage light blazing through; parts to GAP_W2 on backAt.part) opens onto the
 *  STAGE beyond (z < CURT_Z: boards, the SPOTLIGHT pool SPOT_L r SPOT_R, a dim audience of generic silhouettes far beyond). The half-open
 *  scenery DOCK DOOR in the screen-LEFT wall (DOCK_L centre of the opening, DOCK_W along z x DOCK_H): the LOW golden sun pours in
 *  horizontally across the floor (long shadows to screen-right). BEAN: peeks at BEAN_PEEK (head through the gap), stands on BEAN_L
 *  (tummy TUMMY_L, head HEAD_L), walks out along BEAN_OUT to SPOT_L. */
export const BACK_HW = 4.0, BACK_H = 5.0;
export const CURT_Z = -2.2;
export const GAP_L: V3 = [0.5, 0, CURT_Z];
export const GAP_W = 0.7, GAP_W2 = 1.5;
export const SPOT_L: V3 = [0.55, 0, -3.3];
export const SPOT_R = 0.9;
export const DOCK_L: V3 = [-BACK_HW, 1.4, 0.4];
export const DOCK_W = 1.8, DOCK_H = 2.8;
export const BEAN_PEEK: V3 = [0.45, 0, -1.95];
export const BEAN_L: V3 = [0.2, 0, -1.45];
export const TUMMY_L: V3 = [0.2, 0.7, -1.41];
export const HEAD_L: V3 = [0.2, 1.3, -1.415];
/** BRAIN HQ (local to HQ; shot 3): deja's HQ room (x +-HQ_HW, ceiling HQ_H, the FRONT wall at z HQ_FRONT; cameras look -z), only the
 *  CONSOLE corner is filmed: the CONSOLE (CONSOLE_L, CONSOLE_W x CONSOLE_D, top CONSOLE_Y), the "LIVE" MONITOR on the front wall above
 *  it (MONITOR_L, MONITOR_W x MONITOR_H: the spotlit stage + rows of audience eyes, a red "LIVE" dot), the OFFICER at OFFICER_L, THE RUN!
 *  LEVER (RUNLEVER_L = its plinth base; the arm pivots at height LEVER_Y about the x axis, LEVER_LEN long: 0 = up + leaning back, 1 =
 *  thrown down toward +z; a big red "RUN!" plate on the plinth front). */
export const HQ_HW = 4.0, HQ_H = 4.2, HQ_FRONT = -3.0;
export const CONSOLE_L: V3 = [-2.0, 0, -2.2];
export const CONSOLE_W = 1.6, CONSOLE_D = 0.7, CONSOLE_Y = 1.0;
export const MONITOR_L: V3 = [-1.6, 2.2, -2.96];
export const MONITOR_W = 1.4, MONITOR_H = 0.9;
export const OFFICER_L: V3 = [-1.2, 0, -1.7];
export const RUNLEVER_L: V3 = [-0.45, 0, -1.95];
export const LEVER_Y = 1.0, LEVER_LEN = 0.68;
/** the lever arm's angle (rad about +x, from vertical; - = leaning back toward -z, + = thrown forward toward +z) at hqAt.slam */
// QA-A A#1: the lever swings SIDE-ON (about the world z axis, in the picture plane): 0 = up (a hair screen-right of vertical, clear of
// the officer's head), 1 = slammed over flat to screen-right (with the wind-up the ball travels ~1.0 m, > 25 % of the C3hq frame height)
export const leverAng = (slam: number) => 0.1 + 1.42 * slam;
/** the lever HANDLE's centre (local to HQ) at (id, t): the officer's hands grip it (cast), body draws it */
export const leverHandleL = (id: number, t: number): V3 => { const a = leverAng(hqAt(id, t).slam); return [RUNLEVER_L[0] + LEVER_LEN * Math.sin(a), LEVER_Y + LEVER_LEN * Math.cos(a), RUNLEVER_L[2]]; };
/** GUT TOWN (local to GUT; shots 2, 5, 6, 8): the stomach's cosy little town in a soft pink-peach valley. The TOWN SQUARE (SQUARE_L, r
 *  SQUARE_R: cobbles; houses round it, warm plaster, little round windows, NO words except the signs below). The STRESS ALARM BELL TOWER
 *  screen-left (BELLTOWER_L = its base centre, BELLTOWER_W square, BELLTOWER_H tall; the bell hangs at BELL_Y in an open belfry; the
 *  "STRESS ALARM" sign on its front BELLSIGN_L, BELLSIGN_W x BELLSIGN_H, facing +z). The STOMACH's mark STOM_L. The LIGHT SWITCH post
 *  SWITCH_L (a big lever switch box at SWITCH_Y, its cable runs off to the lamp). The SUN LAMP low on the skyline SUNLAMP_L (a giant warm
 *  round bulb in a reflector on a tall pole beyond the rooftops, radius SUNLAMP_R: THE town's sun). The MANHOLE GRATE GRATE_L (r GRATE_R,
 *  flush with the cobbles: glows cyan on gutAt.grate). THE HIGHWAY (x, z polylines): ROAD_MAIN from the square out through the town GATE
 *  (GATE_L: an arch with the "STOMACH" town sign) to the FORK (FORK_L), then ROAD_ARMS (to screen-left) + ROAD_LEGS (to screen-right);
 *  the two big road signs at the fork (ARMSIGN_L "ARMS" + an arrow left, LEGSIGN_L "LEGS" + an arrow right, ROADSIGN_W x ROADSIGN_H,
 *  facing +z, tilted back ROADSIGN_TILT toward the high camera). PARK / PARK_YAW = the blood cars' parking spots round the square. */
export const SQUARE_L: V3 = [0, 0, -1.2];
export const SQUARE_R = 2.4;
export const BELLTOWER_L: V3 = [-1.75, 0, -2.7];
export const BELLTOWER_W = 0.9, BELLTOWER_H = 3.4, BELL_Y = 2.75;
export const BELLSIGN_L: V3 = [-1.75, 1.75, -2.24];
export const BELLSIGN_W = 1.3, BELLSIGN_H = 0.42;
export const STOM_L: V3 = [0.35, 0, -1.3];
export const SWITCH_L: V3 = [0.95, 0, -1.5];
export const SWITCH_Y = 1.0;
export const SUNLAMP_L: V3 = [3.6, 2.8, -10.0];
export const SUNLAMP_R = 0.9;
export const GRATE_L: V3 = [-0.25, 0, -0.55];
export const GRATE_R = 0.35;
export const GATE_L: V3 = [0.6, 0, -3.6];
export const ROAD_MAIN: number[][] = [[0.3, -2.2], [0.6, -3.6], [0.6, -6.5]];
export const FORK_L: V3 = [0.6, 0, -6.5];
export const ROAD_ARMS: number[][] = [[0.6, -6.5], [-1.2, -8.3], [-4.2, -10.5]];
export const ROAD_LEGS: number[][] = [[0.6, -6.5], [2.4, -8.3], [5.4, -10.5]];
export const ARMSIGN_L: V3 = [-0.55, 1.45, -6.2];
export const LEGSIGN_L: V3 = [1.75, 1.45, -6.2];
export const ROADSIGN_W = 1.6, ROADSIGN_H = 0.62, ROADSIGN_TILT = 0.35;
export const PARK: number[][] = [[-1.0, -0.6], [-0.4, -2.0], [1.3, -0.4], [1.5, -2.1], [-1.3, -1.6], [0.9, -2.6], [-0.2, -2.9], [1.9, -1.2]];
export const PARK_YAW: number[] = [0.6, 0.0, -0.8, -0.4, 1.0, -0.2, 0.2, -1.2];
/** THE SECOND BRAIN (local to NERVE; shots 9, 10): a glowing nerve-network CITY at night (x +-NERVE_HW, out to z -14): neuron "towers"
 *  (round cell bodies with glowing windows) joined by glowing fibre "streets" + overhead fibre cables. The HUB plaza HUB_L. The VAGUS
 *  CABLE (a thick, glowing, slightly braided nerve cable) rises from the junction tower at VAGUS_BASE to the underside of the BRAIN
 *  BUILDING at VAGUS_TOP (cablePt(u) = the point a fraction u up it); the BRAIN (BRAIN_L centre, BRAIN_W x BRAIN_H: a big pink cartoon
 *  brain = Brain HQ's outside, with a round WINDOW at BRAINWIN_L where the officer leans out); the message COUNTER board COUNTER_L
 *  (COUNTER_W x COUNTER_H, facing +z); the "SECOND BRAIN" hard-hat sign SBSIGN_L (SBSIGN_W x SBSIGN_H on a post, swings up on
 *  nerveAt.sign); the stomach typing at TYPER_L (sitting on a cable reel); the nerve-cell WORKERS at WORKERS. */
export const NERVE_HW = 6.0;
export const HUB_L: V3 = [0, 0, -1.6];
export const VAGUS_BASE: V3 = [0.3, 0.9, -2.6];
export const VAGUS_TOP: V3 = [0.3, 4.55, -3.3];
export const cablePt = (u: number): V3 => {
  const k = clamp01(u), sw = 0.12 * Math.sin(k * Math.PI);   // a gentle S-bow
  return [VAGUS_BASE[0] + (VAGUS_TOP[0] - VAGUS_BASE[0]) * k + sw, VAGUS_BASE[1] + (VAGUS_TOP[1] - VAGUS_BASE[1]) * k, VAGUS_BASE[2] + (VAGUS_TOP[2] - VAGUS_BASE[2]) * k];
};
export const BRAIN_L: V3 = [0.3, 5.25, -3.5];
export const BRAIN_W = 2.2, BRAIN_H = 1.5;
export const BRAINWIN_L: V3 = [0.75, 5.0, -2.85];
export const COUNTER_L: V3 = [-0.9, 3.3, -2.9];   // cam pass: the LEFT column above the SECOND BRAIN sign (the flood rides right)
export const COUNTER_W = 1.0, COUNTER_H = 0.8;
export const SBSIGN_L: V3 = [-1.05, 1.35, -1.9];
export const SBSIGN_W = 1.5, SBSIGN_H = 0.55;
export const TYPER_L: V3 = [-0.35, 0, -2.3];
export const WORKERS: V3[] = [[1.0, 0, -1.5], [-1.7, 0, -2.9], [1.9, 0, -3.8]];
/** the shared palettes: BEAN's eye (= deja / hangry / shower EYE_PAL), the GUT TEXTS things (the butterflies, the blood cars, the
 *  stomach, the nerve glow, the chat bubbles (the gut's = warm yellow, the brain's = grey; a GENERIC chat look, no app's colours), the
 *  signs, the lever) */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
export const BF_PAL = {
  wingA: "#ffb23a", wingB: "#ff6aa8", wingC: "#7ad0ff", wingD: "#b88aff", wingEdge: "#241726", body: "#3a2a3a",
  blood: "#e0303a", bloodDk: "#a8182a", car: "#ff5a4a", stomach: "#ff9ab0", stomachDk: "#e0607e", meme: "#b8e0a0", memeDk: "#7ab07a",
  nerve: "#3ae0ff", nerveHi: "#c8f8ff", nerveDeep: "#0a1a4a", synapse: "#fff2a8", chatGut: "#ffe27a", chatBrain: "#d8dce4", chatInk: "#241726",
  sign: "#2a7a4a", signText: "#ffffff", alarm: "#e0242a", lever: "#e0242a", hazard: "#ffcc1e", lamp: "#ffd27a", spot: "#fff0c8",
};

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Bk = at(BACK), Hq = at(HQ), Gt = at(GUT), Nv = at(NERVE);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// butterflies 0 stomach 24 (IRIS 26-40) | stress 44 alarm 55 | when 82 (HARD CUT) nervous 93 body 118 gets 125 | ready 131 (HARD CUT) run
// 141 | blood 173 (HARD CUT) stomach 207 | arms 248 legs 261 | gut 304 (SEAMLESS 298) hey 324 going 357 | starts 388 | flutter 400 (HARD
// CUT, THE PEAK) | now 440 (HARD CUT, THE TURN) weird 450 part 458 (NERVE WIPE 474-498, cut 486) | gut 503 own 519 nervous 526 system 535
// | hundreds 561 millions 577 nerve 592 cells 599 | talks 624 (SEAMLESS 616) brain 640 way 650 more 656 | talks 677 back 685 | so 712
// (HARD CUT) get 734 butterflies 739 | listen 782 | gut 815 texting 823 you 836.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shot 1: BACKSTAGE (BEAN peeks, pulls back, clutches his tummy; the push onto his tummy: TUMMY_L on IRIS.c from 20) ----
const C1peek = (f: number) => K(f, Bk(-0.55, 1.45, 1.9), Bk(0.32, 1.15, -1.9), 46);
const C1tummy = (f: number, d = 0) => K(f, Bk(TUMMY_L[0], 1.0, 0.6 - 0.05 * d), Bk(TUMMY_L[0], 0.98, TUMMY_L[2]), 44);
// ---- shot 2: GUT TOWN square (the bell tower screen-left, the stomach, the butterflies, the parked blood cars) ----
const C2square = (f: number, d = 0) => K(f, Gt(-0.17, 1.6, 3.6 - 0.1 * d), Gt(-0.57, 1.45, -2.2), 64.5); // QA-A A#2: wider, so the STRESS ALARM sign AND the whole banner fit
// ---- shot 3: BRAIN HQ (the officer, the LIVE monitor, the RUN! lever) ----
const C3hq = (f: number, d = 0) => K(f, Hq(-0.59, 1.45, 2.7 - 0.1 * d), Hq(-0.63, 1.3, -2.1), 50);
// ---- shot 4: backstage: the sprinter crouch (side-on, the dock door's light screen-left) ----
const C4crouch = (f: number, d = 0) => K(f, Bk(0.22, 1.0, 1.9 - 0.06 * d), Bk(-0.2, 0.7, BEAN_L[2]), 46); // QA-A B#11: lead room toward the dock door (screen-left)
// ---- shots 5-6: GUT TOWN: ONE camera timeline (seamless at 298) ----
/** the road map: high over the square, the highway running up the frame toward the fork */
// QA-A B#4/#5/#15: lower + tighter on the square and the gate (the ARMS/LEGS sign stays out of frame until the 222-244 glide; the cars
// are bigger; the bell-tower sign is out of frame)
const C5map = (f: number) => K(f, Gt(0.45, 6.6, 1.2), Gt(0.45, 0.0, -2.3), 56);
/** the fork: the cars split under the two big signs (ARMS / LEGS >= 6 % of the frame height) */
const C5fork = (f: number, d = 0) => K(f, Gt(0.6, 4.9 - 0.15 * d, -3.9 - 0.2 * d), Gt(0.6, 0.55, -7.9), 56);   // high: the camera line clears the gate's town sign
/** the emptied square: the stomach alone, arms out, the HEY bubble above it */
const C6square = (f: number, d = 0) => K(f, Gt(0.45, 1.5, 3.6 - 0.08 * d), Gt(0.45, 1.2, -1.3), 44);
// cam pass: 298 is a HARD CUT (the fork empties as the last cars vanish into the tunnels -> CUT to the lonely stomach): an overhead ride
// back into the square showed the stomach card edge-on (cards are vertical billboards) and swept the signs through the watermark
const GUTCAMS5: CK[] = [C5map(173), C5map(222), C5fork(244), C5fork(298, 1)];
const GUTCAMS6: CK[] = [C6square(298), C6square(400, 1)];
// ---- shot 7: THE PEAK (the meme head >= 35 % of the frame height, the swarm in frame) ----
const C7meme = (f: number, d = 0) => K(f, Bk(0.2, 1.3, 0.0 - 0.04 * d), Bk(0.2, 1.2, BEAN_L[2]), 48);
// ---- shot 8: THE TURN (a still camera: the stomach + the switch + the SUN LAMP on the skyline), then the dive into the manhole ----
const C8turn = (f: number) => K(f, Gt(0.5, 1.45, 3.2), Gt(1.0, 1.35, -3.0), 52);
const C8dive = (f: number) => K(f, Gt(GRATE_L[0], 1.5, GRATE_L[2] + 0.75), Gt(GRATE_L[0], 0.0, GRATE_L[2]), 46);
// ---- shots 9-10: THE SECOND BRAIN: ONE camera timeline (seamless at 616) ----
const C9arrive = (f: number, d = 0) => K(f, Nv(-0.4, 1.6, 3.3 - 0.1 * d), Nv(-0.55, 1.45, -2.0), 50);
const C9label = (f: number) => K(f, Nv(-0.2, 2.25, 4.6), Nv(-0.2, 2.05, -4.0), 46);   // (QA-B B#8: the brain is veiled in haze until the rise: body_nerve)
const C10cable = (f: number, d = 0) => K(f, Nv(0.25, 2.2, 3.2 - 0.04 * d), Nv(0.25, 2.2, -2.9), 50);
const C10brain = (f: number, d = 0) => K(f, Nv(0.25, 3.95, 3.0 - 0.04 * d), Nv(0.25, 3.95, -2.9), 50);
const NERVECAMS: CK[] = [C9arrive(486), C9arrive(530, 1), C9label(552), C9label(612), C10cable(640), C10cable(659, 1), C10brain(677), C10brain(712, 1)];
// ---- shot 11: THE BUTTON (backstage: BEAN + the phone; the push onto the chat; the wide through the curtain gap onto the spotlight) ----
const C11bean = (f: number) => K(f, Bk(0.15, 1.25, 1.2), Bk(0.15, 1.02, BEAN_L[2]), 46);
const C11phone = (f: number) => K(f, Bk(-0.05, 0.98, -0.78), Bk(-0.05, 0.95, -1.3), 44);
const C11face = (f: number) => K(f, Bk(0.15, 1.2, 0.3), Bk(0.15, 1.12, BEAN_L[2]), 46);
const C11spot = (f: number, d = 0) => K(f, Bk(0.05, 1.3, 0.8 - 0.15 * d), Bk(0.5, 1.0, -3.0), 44);
export const CAMS: Record<number, CK[]> = {
  1: [C1peek(0), C1peek(4), C1tummy(22), C1tummy(40, 1)],
  2: [C2square(26), C2square(82, 1)],
  3: [C3hq(82), C3hq(131, 1)],
  4: [C4crouch(131), C4crouch(173, 1)],
  5: GUTCAMS5, 6: GUTCAMS6,
  7: [C7meme(400), C7meme(440, 1)],
  8: [C8turn(440), C8turn(460), C8dive(480), C8dive(486)],
  9: NERVECAMS, 10: NERVECAMS,
  11: [C11bean(712), C11bean(732), C11phone(762), C11phone(766),   // QA-B B#18: the push onto the phone spread over 30 frames (no snap)
     C11face(784), C11face(794), C11spot(818), C11spot(880)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
/** THE DIVE (460-480): tilt down onto the glowing manhole while pushing in, so the NERVE WIPE (474-) bursts from the frame centre ON it */
const DIVE: Path = { k: [C8turn(460), K(470, Gt(0.25, 1.85, 2.2), Gt(-0.2, 0.1, -0.6), 50), C8dive(480)], rest: [true, true] };
export const RIDE: Record<number, Path[]> = { 8: [DIVE] };
/** camera shakes: [frame, amplitude] (the bell clang, the lever slam, the peak punch, the switch click) */
const KICKS: [number, number][] = [[55, 0.005], [127, 0.008], [BEAT.peak, 0.015], [446, 0.004]];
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
