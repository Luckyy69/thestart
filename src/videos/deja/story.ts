// "Deja Vu" (why a brand-new moment can feel familiar): Bean Stories short #33, timed to ~/deja-short/voice/words.json (79 words,
// last word "it." ends 28.27 s = frame 848; voice.wav 28.47 s). TOTAL 885 frames (29.5 s) = voice + 1.2 s (the button: GRANDPA
// strolls round the same street corner without a flicker of deja vu, young BEAN behind him in a full double take).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Deja vu happens when your brain hits the wrong button."),
// climbing to ONE twist: brain scans show it's NOT the memory glitching, it's the brain's FACT-CHECKER catching the mistake, so
// deja vu means your brain is WORKING (and it fades with age).
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 18 frames, eased, never a whip) + 1 BRAIN IRIS
// (37 "brain": a circle opens from BEAN's head onto Brain HQ: two layers, the HQ layer clipped to the iris, 29-43) + 1 SEAMLESS
// change in HQ (92) + 3 HARD CUTS (186 THE PEAK meme on the street; 224 "But it doesn't." back in HQ; 308 "Scientists" the lab) +
// 1 SEAMLESS change in the lab (433 = THE TURN: no cut, the LIGHT turns: the blinds drop, the scanner room goes dark) + 1 SCAN
// WIPE (a hot glow bursts from the scan's frontal lobe and covers the frame: the cut at 586 = the FACT-CHECK office) + 1 HARD CUT
// (743 "And weirdly..." the same street corner at dusk).
// 3 LIGHT low sun, long shadows, blue shade, haze: the STREET CORNER in the late afternoon (the low sun pours round the corner from
// the cross street, long shadows, blue shade) -> Brain HQ (dim, warm practicals) -> THE PEAK (pop-art: the street re-lit hot,
// a sunburst) -> HQ again, then a sad dim red "FALSE ALARM" wash (270-280) -> THE LAB in the late afternoon (low sun through the
// venetian blinds: warm stripes across the room, blue shade) -> **THE TURN "Now the weird part" (433): the scientist yanks the
// blinds down (432-440): the warm stripes die, the room drops to a DARK, COOL scanner room (433-445), the scanner ring + the giant
// SCAN SCREEN glow up (cyan / blue scan colours)** -> the FACT-CHECK office at the front of Brain HQ (dark cool, the glowing hot
// orange frontal panels behind him) -> the street corner at DUSK (the sun nearly down, rosy, warm street lamps).
// 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: the HARD CUT at 186 ("I know this!"): BEAN wildly
// OVER-CONFIDENT on the street corner: eyes HUGE + sparkly, a smug giant grin, brows sky-high, a finger jabbing at the camera, an
// "I KNOW THIS!" shout bubble, a "100% SURE" stamp slamming on; held to the hard cut at 224. "But it doesn't." (224-270) is
// DEADPAN: the clerk yanks the memory drawer: EMPTY, a single moth flutters out. "False alarm." (271-307): the sheepish alarm lamp
// gives one sad weak "wee-oo", a big "FALSE ALARM" sign flips down, the officer rubs his neck.
// Facts (SCRIPT.md): deja vu = familiarity without recollection (Cleary 2008; Brown 2003); it can be induced in the lab with DRM
// word lists (related words, the "lure" word never shown) (O'Connor & Moulin; Urquhart et al. 2021); fMRI of lab deja vu showed
// FRONTAL decision-making regions active, not the hippocampus / memory regions: conflict / error checking (Urquhart, Sivakumaran,
// Macfarlane & O'Connor, Memory 29:921-932, 2021); deja vu declines with age (Brown 2003). Every character GENERIC: no real
// people, no likenesses, no logos, no brands; the "scan" is a cartoon brain, not a real image.
// Watermark + captions on (Deja.tsx). World units metres. PLACES (each its own world offset):
//   STREET (0,0,0)    a storybook STREET CORNER in the late afternoon (shots 1, 4 THE PEAK "meme", 9 at "dusk"): the CORNER building
//                     screen-right (block x > CORNER_L.x, z > CORNER_L.z: a little shop with an awning, flower boxes, no words), the
//                     pavement running away along -z in front of it, the CROSS STREET at the corner (z < CORNER_L.z) where the low
//                     sun pours in from screen-right: BEAN (and later GRANDPA) come ROUND THE CORNER out of the cross street.
//   HQ (1000,0,0)     BRAIN HQ inside BEAN's head (shots 2, 3 one camera; 5): the CONSOLE (screen-left: two BIG buttons "NEW" + "SEEN
//                     IT!", a ticket printer, the "NOW SHOWING" monitor above), the OFFICER; the archive DOORWAY (centre) with the
//                     ALARM LAMP above it; the MEMORY ARCHIVE (screen-right: filing cabinets, the hero DRAWER, the CLERK on a stool);
//                     the FALSE ALARM sign hanging folded up under the ceiling.
//   LAB (2000,0,0)    the SCANNER LAB (shots 6, 7 one camera): a big window with VENETIAN BLINDS on the screen-left wall (the low sun),
//                     the WORD BOARD (screen-left), the SCIENTIST, the brain SCANNER (screen-right) with the VOLUNTEER sitting on its
//                     bed, the giant SCAN SCREEN on the back wall (dark until the turn).
//   FRONT (3000,0,0)  the FACT-CHECK OFFICE at the front of Brain HQ (shot 8): a desk, an IN tray, a red rubber STAMP, a magnifying
//                     glass, the FACT-CHECKER; behind him the big glowing FRONTAL panels (brain folds lit hot orange: "the front of
//                     the brain lights up").
import { W } from "./words";
export { W, WF, WE, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 885;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1416000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const STREET: V3 = [0, 0, 0];
export const HQ: V3 = [1000, 0, 0];
export const LAB: V3 = [2000, 0, 0];
export const FRONT: V3 = [3000, 0, 0];

/** named beat FRAMES (audio cues + key gags). Derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the street corner) ----
  deja: 0,                           // 0: BEAN mid-step rounding the street corner in the low sun (walk 0-26), the camera pushes in on him
  brain: fr(W.brain),                // 37: "your BRAIN": THE BRAIN IRIS opens from his head (29-43) onto Brain HQ
  // ---- shot 2 WRONG BUTTON (Brain HQ: the console) ----
  hits: fr(W.hits),                  // 45: "HITS the WRONG (55) BUTTON (64).": the clumsy OFFICER leans in for a sip of coffee, his ELBOW slips onto
  wrong: fr(W.wrong),                //     the big "SEEN IT!" button (press 57-62: it lights, DING), the console PRINTS a "SEEN IT!" ticket (64-80),
  button: fr(W.button),              //     his "oops" face (62-74)
  // ---- shot 3 NEW MOMENT (HQ, seamless: glide 80-102 to the archive) ----
  brand: fr(W.brand),                // 96: "A BRAND NEW MOMENT (110) WALKS (119) IN (129)...": a generic bean in a "HELLO, I'M NEW" name tag walks
  walks: fr(W.walks),                //      in through the archive doorway (newmoAt 114-138), waves "hi!" (140-160)
  memory: fr(W.memory),              // 159: "and your MEMORY YELLS (169),": the memory CLERK looks up (156-162), JUMPS off his stool + yells, pointing
  yells: fr(W.yells),                //      (yell 167-172, a "!!" shout burst)
  // ---- shot 4 THE PEAK (HARD CUT: the street corner, pop-art) ----
  peak: 186,                         // 186: HARD CUT -> '"I KNOW THIS!"' (know 193, this 199): BEAN THE OVER-CONFIDENT MEME (fully on 186), held to 223
  know: fr(W.know),
  this: fr(W.this),
  // ---- shot 5 BUT IT DOESN'T / FALSE ALARM (HARD CUT: HQ, the archive) ----
  cut2: 224,                         // 224: HARD CUT -> "BUT it DOESN'T (232).": the clerk yanks the drawer (226-234): EMPTY; a MOTH flutters out
  doesnt: fr(W.doesnt),              //      (moth 234-268), the clerk deadpan (238-246); glide 248-268 back to the wide
  false: fr(W.false),                // 271: "FALSE ALARM (281).": the sheepish ALARM LAMP gives one weak "wee-oo" (lamp 271-300), the "FALSE ALARM"
  alarm: fr(W.alarm),                //      sign FLIPS DOWN (sign 271-279), the officer in the doorway sheepish (sheep 276-288); LOOK hq -> alarm 270-280
  // ---- shot 6 THE LAB (HARD CUT) ----
  cut3: 308,                         // 308: HARD CUT -> "SCIENTISTS can even TRIGGER (338) it in a LAB (358)...": the sunny lab, the scientist +
  trigger: fr(W.trigger),            //      clicker (click 338-344), the volunteer on the scanner bed
  list: fr(W.list),                  // 388: "with a LIST of WORDS (398).": the cards pop onto the WORD BOARD one by one (CARD_F 381-405: BED REST
  words: fr(W.words),                //      TIRED DREAM YAWN); the volunteer: "SLEEP!" (a bubble with the lure card + a big "?": sleep 412-432)
  // ---- shot 7 THE TURN (seamless: the LIGHT turns) ----
  turn: fr(W.now),                   // 433: "NOW the WEIRD (443) part.": the scientist yanks the blinds down (432-440), the lab goes DARK + COOL
  weird: fr(W.weird),                //      (LOOK lab -> scan 433-445), the scanner ring + the SCAN SCREEN glow up (438-452), the bed slides in (446-472)
  scans: fr(W.scans),                // 492: "BRAIN (481) SCANS SHOW (504)...": glide 452-478 onto the giant SCAN SCREEN (a glowing cartoon brain)
  not: fr(W.not),                    // 519: "it's NOT your MEMORY (534) GLITCHING (544).": the "MEMORY" area (labelled) stays DARK + asleep, "zzz"
  glitching: fr(W.glitching),        //      (zzz 516-560)
  its2: fr(W.its2),                  // 566: "It's your BRAIN'S (577)...": the FRONT of the scan brain lights up HOT (front 562-576), the camera pushes
                                     //      into it (566-584), the SCAN WIPE bursts from it (571-598, the cut at 586)
  // ---- shot 8 THE FACT-CHECKER (the FACT-CHECK office) ----
  factchecker: fr(W.factchecker),    // 587: "FACT-CHECKER...": the office opens out of the glow: the fact-checker at his desk, the SEEN IT! ticket
  catching: fr(W.catching),          // 628: "CATCHING the MISTAKE (643).": magnifier up (612-626), his eye huge in the lens, "caught it!" (catch 628-
  mistake: fr(W.mistake),            //      636), STAMP! a red "ERROR!" slams onto the ticket (stamp 636-656, ink 645), held up to camera (show 652-664)
  deja2: fr(W.deja2),                // 684: "So DEJA VU MEANS your BRAIN (714) is WORKING (725).": he turns to camera: a clear THUMBS UP (thumbs
  working: fr(W.working),            //      706-716, held to 743), the frontal panels pulse warm
  // ---- shot 9 THE BUTTON (HARD CUT: the street corner at dusk) ----
  cut4: 743,                         // 743: HARD CUT -> "And WEIRDLY (749)...": the same corner at dusk, BEAN on his spot, a faint deja-vu frown
  older: fr(W.older),                // 791: "the OLDER you GET (804),": GRANDPA (glasses, cardigan, flat cap) strolls round the corner (gpaAt 760-885),
  get: fr(W.get),                    //      totally unbothered; BEAN behind him DOUBLE-TAKES (look grandpa 796, the corner 804, grandpa 812)
  less: fr(W.less),                  // 825: "the LESS you HAVE it (841).": still camera: grandpa serene, tips his cap (840-852), BEAN baffled
  end: 885,
} as const;

export const FLASHES: number[] = [BEAT.peak]; // the MEME punch (one decaying flash, no strobe)

export type Look = "street" | "meme" | "hq" | "alarm" | "lab" | "scan" | "front" | "dusk";
export type Place = "street" | "hq" | "lab" | "front";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 43, look: "street", place: "street", light: "golden" },  // THE HOOK: "Deja vu happens when your brain" (0-44) + the BRAIN IRIS (29-43)
  { id: 2, a: 43, b: 92, look: "hq", place: "hq", light: "golden" },          // WRONG BUTTON (under the iris from 29): "hits the wrong button." (45-76)
  { id: 3, a: 92, b: 186, look: "hq", place: "hq", light: "golden" },         // NEW MOMENT (seamless): "A brand new moment walks in... and your memory yells," (92-181)
  { id: 4, a: 186, b: 224, look: "meme", place: "street", light: "golden" },  // THE PEAK (HARD CUT): '"I know this!"' (186-211)
  { id: 5, a: 224, b: 308, look: "hq", place: "hq", light: "golden" },        // FALSE ALARM (HARD CUT): "But it doesn't. False alarm." (224-294); hq -> alarm 270-280
  { id: 6, a: 308, b: 433, look: "lab", place: "lab", light: "golden" },      // THE LAB (HARD CUT): "Scientists can even trigger it in a lab... with a list of words." (308-414)
  { id: 7, a: 433, b: 586, look: "lab", place: "lab", light: "golden" },      // THE TURN (seamless; lab -> scan 433-445): "Now the weird part. Brain scans show it's not your memory glitching. It's your brain's" (433-585)
  { id: 8, a: 586, b: 743, look: "front", place: "front", light: "day" },     // THE FACT-CHECKER (under the scan wipe): "fact-checker... catching the mistake. So deja vu means your brain is working." (587-738)
  { id: 9, a: 743, b: 885, look: "dusk", place: "street", light: "golden" },  // THE BUTTON (HARD CUT): "And weirdly... the older you get, the less you have it." (743-848)
];
/** dissolve lengths (frames) INTO shot id. None in this short (the iris into 2 is a clipped second layer: IRIS) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["hq", "alarm", 270, 280, "hq"],              // "False alarm.": a dim, sad red wash (held to the hard cut at 308)
  ["lab", "scan", 433, 445, "lab"],             // THE TURN "Now the weird part": the blinds drop, the sunny lab -> the dark, cool scanner room
];
/** shots that share another shot's (frozen) sun: the street (4 shares 1's), HQ (3, 5 share 2's), the lab (7 shares 6's) */
export const SUN_FROM: Record<number, number> = { 3: 2, 4: 1, 5: 2, 7: 6 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };

/** THE BRAIN IRIS (37 "brain"; global frame f; Deja.tsx): the HQ layer (shot `into`) is drawn OVER the street, clipped to a circle
 *  centred on BEAN's head (screen fraction c of 1080 x 1920) whose radius grows from 0 (f0) to full cover (f1: past the farthest
 *  corner + the rim); trapezoid speed, <= ~10 % of the frame width per frame. fx_vision BrainIris draws the pink brain-fold RIM on
 *  the circle edge. From f1 on only shot `into` renders. The street's camera must hold BEAN's head on c from f0 - 6. */
export const IRIS = { into: 2, f0: 29, f1: 43, c: [0.5, 0.38] as [number, number], rim: 60 };   // QA fix: c on his cranium (was the nose)
/** a trapezoid-velocity ease 0..1 (accel / decel over the fraction a at each end, constant speed 1 / (1 - a) between) */
const trap = (x: number, a = 0.15) => {
  const u = clamp01(x), v = 1 / (1 - a);
  return u < a ? (v * u * u) / (2 * a) : u > 1 - a ? 1 - (v * (1 - u) * (1 - u)) / (2 * a) : v * (u - a / 2);
};
const coverR = (c: [number, number], pad: number) => Math.max(...[[0, 0], [1080, 0], [0, 1920], [1080, 1920]].map(([x, y]) => Math.hypot(x - c[0] * 1080, y - c[1] * 1920))) + pad;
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
/** THE SCAN WIPE (global frame f; Deja.tsx draws fx_vision ScanWipe): a HOT glow (the scan's frontal-lobe orange -> white-gold)
 *  bursts from the frontal lobe's screen point c0 and COVERS the frame 100 % from shut0 through shut1 (the cut at 586 hides
 *  there), then a hole opens from c1 (the frame centre-ish: the fact-checker) and the glow ring sweeps out past the corners.
 *  cover 0..1 = the burst radius / its full-cover radius while closing; while opening (out) cover 1..0 = 1 - hole radius / full.
 *  Radii grow <= ~12 % of the frame width per frame (trapezoid). */
export const SCANWIPE = { close: 571, shut0: 584, shut1: 586, open1: 599, c0: [0.36, 0.42] as [number, number], c1: [0.5, 0.45] as [number, number], rim: 80 };
export const scanAt = (f: number): { cover: number; out: boolean; r: number; cx: number; cy: number } => {
  const S = SCANWIPE;
  if (f < S.close || f >= S.open1) return { cover: 0, out: false, r: 0, cx: 0, cy: 0 };
  // QA-B: the burst rides the HOT frontal lobe through the camera's push (it was pinned to c0 while the lobe slid off top-left);
  // it eases onto c0 by shut0, so the full cover + the closing->opening colour hand-off are unchanged
  if (f < S.shut0) { const k = trap((f - S.close) / (S.shut0 - S.close)), lp = lobeOnScreen(f), e = smooth((f - S.close) / (S.shut0 - S.close)), c: [number, number] = [lp[0] + (S.c0[0] - lp[0]) * e, lp[1] + (S.c0[1] - lp[1]) * e]; return { cover: k, out: false, r: k * coverR(c, S.rim), cx: c[0] * 1080, cy: c[1] * 1920 }; }
  if (f < S.shut1) return { cover: 1, out: false, r: 1e4, cx: S.c0[0] * 1080, cy: S.c0[1] * 1920 };
  const k = trap((f - S.shut1) / (S.open1 - S.shut1));
  return { cover: 1 - k, out: true, r: k * coverR(S.c1, S.rim), cx: S.c1[0] * 1080, cy: S.c1[1] * 1920 };
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** HQ shots 2-3 share ONE timeline (seamless at 92), the LAB shots 6-7 share ONE timeline (seamless at 433): their state is a
 *  function of the global time t. Shot 5 is HQ too (its own moment after a hard cut: hqAt covers it with its own keys). */
export const inHQ = (id: number) => id === 2 || id === 3 || id === 5;
export const inLab = (id: number) => id === 6 || id === 7;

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
/** linear piecewise keys (constant walking speed between keys) */
const lin = (f: number, K: number[][]): number[] => {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = (f - A[0]) / (B[0] - A[0]); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
};

/** THE STREET (shots 1, 9; local to STREET). BEAN's walk round the corner in the hook: his SOLES along BEAN_WALK (frame, x, y, z;
 *  he slows to a stop on BEAN_L by 26), yaw (rad: the way he faces: 0 = the camera (+z), + = toward screen-right) and `step` (the
 *  walk-cycle phase 0..1, frozen once he stops). Shot 9: BEAN stands on BEAN9_L; GRANDPA strolls round the corner along GPA_WALK. */
export const BEAN_WALK: number[][] = [[0, 0.85, 0, -1.75], [12, 0.55, 0, -1.15], [26, 0.25, 0, -0.55]];   // in view from frame 0 (just round the corner)
// QA-B: 0.35-0.45 m further from the corner post: he steps out from behind the corner by ~785 and strolls in clear view (he was half
// hidden by the post 780-816, then squeezed against it); still on the near pavement (z > kerbZ -2.45, x < the block's 1.25)
export const GPA_WALK: number[][] = [[760, 2.2, 0, -2.0], [790, 0.75, 0, -1.75], [826, 0.45, 0, -0.95], [885, 0.38, 0, -0.25]];   // >= 0.45 m off the block (x 1.25); cast uses it as is
export const streetAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 1) {
    // walking at full speed on frame 0, easing to a stop on BEAN_L at 26 (ease-out along the polyline: no mid-path stop)
    const u = clamp01(f / 26), s = 1 - (1 - u) * (1 - u), P = BEAN_WALK.map((k) => k.slice(1));
    const l1 = Math.hypot(P[1][0] - P[0][0], P[1][2] - P[0][2]), l2 = Math.hypot(P[2][0] - P[1][0], P[2][2] - P[1][2]), d = s * (l1 + l2);
    const [A, B, k] = d < l1 ? [P[0], P[1], d / l1] : [P[1], P[2], (d - l1) / l2];
    const p = [A[0] + (B[0] - A[0]) * k, 0, A[2] + (B[2] - A[2]) * k];
    return {
      bean: [p[0], p[1], p[2]] as V3, yaw: keys(f, [[0, -0.9], [14, -0.4], [26, 0]])[0], step: ((s * 26) / 14) % 1, // the walk-cycle phase follows the distance walked (frozen once he stops: no jump)
      huh: ramp(t, T(26), T(8)),        // 26-34: he stops: a faint "huh... this feels familiar" squint (no meme)
      gpa: [0, 0, 0] as V3, gstep: 0, take: 0, cap: 0, baffled: 0,
    };
  }
  if (id === 9) {
    const g = lin(f, GPA_WALK);
    return {
      bean: BEAN9_L, yaw: 0, step: 0, huh: 0.6,
      gpa: [g[0], g[1], g[2]] as V3, gstep: (f / 22) % 1,                       // grandpa's slow stroll phase
      // BEAN's DOUBLE TAKE: head look -1 = at grandpa (screen-right / front), +1 = back at the corner; three clear holds
      take: keys(f, [[790, 0], [796, -1], [802, -1], [806, 1], [810, 1], [814, -1]])[0],
      cap: pulse(t, T(840), T(5), T(6), T(6)),                                  // grandpa tips his cap (840-857)
      baffled: ramp(t, T(816), T(8)),                                           // BEAN baffled from 816 (holds to the end)
    };
  }
  return { bean: BEAN_L, yaw: 0, step: 0, huh: 0, gpa: [0, 0, 0] as V3, gstep: 0, take: 0, cap: 0, baffled: 0 };
};
/** shot 4 THE PEAK: meme (1 for the whole shot: a STEP at 186 = the first frame; it ends at the hard cut 224: never fades), jab
 *  (frame-PAIR 0/1: the pointing finger jabs at the lens, ONE small part), sparkle (frame-PAIR 0/1: the eye sparkles twinkle),
 *  bubble (0..1 the "I KNOW THIS!" shout bubble: scales in 186-191, held), stamp (0..1 the "100% SURE" stamp slams on 196-201:
 *  from 1.6x to 1x + a dust ring, held), burst (continuous phase 0..1: the pop-art sunburst turns slowly) */
export const memeAt = (id: number, t: number) => {
  if (id !== 4) return { meme: 0, jab: 0, sparkle: 0, bubble: 0, stamp: 0, burst: 0 };
  const f = t * FPS;
  return { meme: 1, jab: Math.floor(f / 4) % 2, sparkle: Math.floor(f / 3) % 2, bubble: ramp(t, T(186), T(5)), stamp: ramp(t, T(196), T(5)), burst: (f % 90) / 90 };
};
/** BRAIN HQ (shots 2-3 one timeline + shot 5; global t):
 *  shot 2: lean (0..1 the officer leans in to sip his coffee 44-56), elbow (0..1 his screen-left ELBOW slides ONTO the "SEEN IT!"
 *  button 54-58, held, lifts 66-72), press (0..1 the SEEN IT! dome pressed down 57-59, back up 64-68), seen (0..1 the SEEN IT!
 *  button LIT 57-60, stays lit), ding (0..1 a short flash ring on the press 57-66), ticket (0..1 the "SEEN IT!" ticket prints out of
 *  the slot 64-80, then hangs there), oops (0..1 the officer's "oops" face 62-70, held to 92).
 *  shot 3: newmo (0..1 the NEW MOMENT's walk from the doorway to his mark 114-138: newmoAt), wave (frame-PAIR 0/1: his "hi!" wave
 *  140-162), look (0..1 the clerk looks up from his cards 156-162), yell (0..1 the clerk JUMPS off his stool + yells, pointing
 *  167-172, held to 186).
 *  shot 5: drawer (0..1 the hero drawer yanked open 226-234, a small overshoot), empty (0..1 the clerk peers in: EMPTY 234-240),
 *  dead (0..1 the clerk's deadpan 240-248, held), sign (0..1 the FALSE ALARM sign flips down 271-279 with a little bounce), lamp
 *  (0..1 the alarm lamp's weak, sad "wee-oo" 272-300: a slow droopy turn, never a strobe), sheep (0..1 the officer's sheepish neck
 *  rub 276-288, held). */
export const hqAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { lean: 0, elbow: 0, press: 0, seen: 0, ding: 0, ticket: 0, oops: 0, newmo: 0, wave: 0, look: 0, yell: 0, drawer: 0, empty: 0, dead: 0, sign: 0, lamp: 0, sheep: 0 };
  if (!inHQ(id)) return Z;
  if (id === 5) {
    return {
      ...Z, seen: 1, ticket: 1, newmo: 1, look: 1, yell: 1,
      drawer: keys(f, [[226, 0], [232, 1.08], [236, 1]])[0], empty: ramp(t, T(234), T(6)), dead: ramp(t, T(240), T(8)),
      sign: keys(f, [[271, 0], [277, 1.06], [281, 1]])[0], lamp: pulse(t, T(272), T(4), T(18), T(6)), sheep: ramp(t, T(276), T(12)),
    };
  }
  return {
    ...Z,
    lean: pulse(t, T(44), T(12), T(14), T(10)), elbow: pulse(t, T(54), T(4), T(8), T(6)), press: pulse(t, T(57), T(2), T(5), T(4)),
    seen: ramp(t, T(57), T(3)), ding: pulse(t, T(57), T(1), T(2), T(6)), ticket: ramp(t, T(64), T(16)), oops: ramp(t, T(62), T(8)),
    newmo: ramp(t, T(114), T(24)), wave: f >= 140 && f < 162 ? Math.floor(f / 4) % 2 : 0, look: ramp(t, T(156), T(6)), yell: ramp(t, T(167), T(5)),
  };
};
/** the NEW MOMENT's soles (local to HQ): out of the dark corridor behind the archive doorway to his mark NEWMO_L (hqAt.newmo) */
export const newmoAt = (id: number, t: number): V3 => {
  const k = hqAt(id, t).newmo;
  return [ARCHDOOR_L[0] + (NEWMO_L[0] - ARCHDOOR_L[0]) * k, 0, ARCHDOOR_L[2] - 0.45 + (NEWMO_L[2] - ARCHDOOR_L[2] + 0.45) * k];
};
/** THE MOTH (shot 5; local to HQ): out of the open drawer (234) in lazy flutter loops up + to screen-left, gone above the frame by
 *  ~272 (fx draws it: a dusty little moth, wings on frame pairs). on = 0 outside 234-272. */
export const mothAt = (f: number): { p: V3; on: number; wing: number } => {
  const u = clamp01((f - 234) / 38), a = u * Math.PI * 3.2;
  // QA fix: a slower drift early (it stays in the drawer close-up + the glide), then off up + left past the sign
  const p: V3 = [DRAWER_L[0] - 0.25 * u - 0.6 * u * u * u + 0.1 * Math.sin(a), DRAWER_L[1] + 0.1 + 1.0 * u + 0.4 * u * u * u + 0.08 * Math.sin(a * 1.7), DRAWER_L[2] + 0.5 + 0.25 * u];
  return { p, on: f >= 234 && f < 272 ? Math.min(1, (f - 234) / 4, (272 - f) / 6) : 0, wing: Math.floor(f / 2) % 2 };
};
/** THE LAB (shots 6-7 one timeline, global t): talk (frame-PAIR 0/1 the scientist talking 308-372), click (0..1 his TRIGGER clicker
 *  click 338-344), cardK(i) (the i-th WORD CARD pops onto the board at CARD_F[i], 0..1 over 5 frames, held), sleep (0..1 the
 *  volunteer's "SLEEP!" bubble with the LURE card + a big red "?" 412-418, held, gone 428-433), sure (0..1 the volunteer's proud
 *  "I heard it!" face 410-430), shake (0..1 the scientist double-checks the board + shakes his head 418-430),
 *  THE TURN: yank (0..1 the scientist yanks the blinds cord 428-433), blinds (0..1 the venetian blinds DROP 432-440, a little
 *  bounce), screen (0..1 the scan screen + the scanner ring power up 438-452), bed (0..1 the bed slides into the bore, the
 *  volunteer lying back 446-472), scan (continuous phase 0..1: the scan sweep line), zzz (0..1 the MEMORY area's "zzz" 516-560),
 *  front (0..1 the FRONT of the scan brain lights up HOT 562-576, held), push (0..1 the camera's push into the front 566-584). */
export const CARD_WORDS = ["BED", "REST", "TIRED", "DREAM", "YAWN"] as const;
export const LURE = "SLEEP";
export const CARD_F = [381, 387, 393, 399, 405];
export const cardK = (i: number, f: number) => smooth((f - CARD_F[i]) / 5);
export const labAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { talk: 0, click: 0, sleep: 0, sure: 0, shake: 0, yank: 0, blinds: 0, screen: 0, bed: 0, scan: 0, zzz: 0, front: 0, push: 0 };
  if (!inLab(id)) return Z;
  return {
    talk: f >= 308 && f < 372 ? Math.floor(f / 4) % 2 : 0, click: pulse(t, T(338), T(2), T(2), T(2)),
    sleep: ramp(t, T(418), T(6)) * (1 - ramp(t, T(428), T(5))), sure: pulse(t, T(410), T(4), T(14), T(4)), shake: pulse(t, T(418), T(4), T(6), T(4)),
    yank: pulse(t, T(428), T(4), T(2), T(4)), blinds: keys(f, [[432, 0.5], [438, 1.05], [441, 1]])[0], screen: ramp(t, T(438), T(14)),
    bed: ramp(t, T(446), T(26)), scan: (f % 45) / 45, zzz: ramp(t, T(516), T(6)) * (1 - ramp(t, T(560), T(8))), front: ramp(t, T(562), T(14)),
    push: ramp(t, T(566), T(18)),
  };
};
/** THE FACT-CHECK OFFICE (shot 8, global t): lift (0..1 he picks the SEEN IT! ticket out of the IN tray 590-604), mag (0..1 the
 *  MAGNIFIER up between his eye and the ticket 612-626), catch (0..1 "caught it!": his eye huge in the lens, brows shoot up 628-
 *  636), stamp (the STAMP arm: 0 rest .. 0.5 raised (636-643) .. 1 SLAMMED down (643-646), lifted 650-656), err (0..1 the red
 *  "ERROR!" ink on the ticket from 645), show (0..1 he holds the stamped ticket up to the camera 652-664, held to 690), thumbs
 *  (0..1 he turns to camera: a clear THUMBS UP 706-716, held to 743), glow (0..1 the frontal panels pulse warm 712-730). */
export const frontAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 8) return { lift: 0, mag: 0, catch: 0, stamp: 0, err: 0, show: 0, thumbs: 0, glow: 0 };
  return {
    lift: ramp(t, T(590), T(14)), mag: ramp(t, T(612), T(14)) * (1 - ramp(t, T(640), T(6))), catch: ramp(t, T(628), T(8)),
    stamp: keys(f, [[636, 0], [643, 0.5], [646, 1], [650, 1], [656, 0]])[0], err: ramp(t, T(645), T(2)),
    show: ramp(t, T(652), T(12)) * (1 - ramp(t, T(690), T(12))), thumbs: ramp(t, T(706), T(10)), glow: pulse(t, T(712), T(8), T(10), T(12)),
  };
};

// ---------------- contract points (local to their place) ----------------
/** THE STREET (local to STREET; shots 1, 4, 9). The CORNER building screen-right: its corner edge at CORNER_L (the block fills x >
 *  CORNER_L.x, z > CORNER_L.z: its face along the pavement faces -x; a little shop at the corner, an awning, flower boxes; no
 *  words); the PAVEMENT (x STREET_KERB .. CORNER_L.x) runs away along -z; the CROSS STREET at the corner (z < CORNER_L.z) runs along
 *  x: the LOW SUN pours out of it from screen-right (long shadows across the pavement toward screen-left). BEAN comes round the
 *  corner (BEAN_WALK) to his mark BEAN_L (head HEAD_L); the peak meme stands there too; shot 9: BEAN on BEAN9_L, GRANDPA along
 *  GPA_WALK. */
export const CORNER_L: V3 = [1.25, 0, -1.25];   // cam pass: = the BUILT block (sets STREETD.bx / bz), clear of both walks
export const STREET_KERB = -1.7;
/** QA fix: the street's flagstone pavement is a RAISED slab (top at y PAVE_Y): every street sole (BEAN, grandpa) stands ON it
 *  (cast beanAt / gpaAt add it; the contract points + walks keep y 0 = "on the pavement") */
export const PAVE_Y = 0.12;
export const BEAN_L: V3 = [0.25, 0, -0.55];
export const HEAD_L: V3 = [0.25, 1.3 + PAVE_Y, -0.515];
export const BEAN9_L: V3 = [-0.3, 0, -1.15];
/** BRAIN HQ (local to HQ; shots 2, 3, 5): a room x +-HQ_HW, ceiling HQ_H, the FRONT wall at z HQ_FRONT (the cameras look -z).
 *  CONSOLE zone (screen-left): the CONSOLE (base centre CONSOLE_L, CONSOLE_W x CONSOLE_D, its slanted panel from CONSOLE_Y at the
 *  front edge up to 1.25 at the back; controls face +z) with the two BIG BUTTONS (NEWBTN_L green "NEW", SEENBTN_L amber "SEEN
 *  IT!", radius BTN_R, domes facing up the slant), the ticket PRINTER slot (PRINTER_L, the console's screen-right end), the "NOW
 *  SHOWING" MONITOR on the wall above (MONITOR_L, MONITOR_W x MONITOR_H: what BEAN sees: the street corner), the OFFICER standing
 *  at OFFICER_L (shot 2) / sheepish in the doorway at OFFICER5_L (shot 5). The archive DOORWAY (ARCHDOOR_L: an opening 0.95 x 2.1
 *  in the front wall onto a short warm-lit corridor) with the ALARM LAMP above it (ALARM_L). The MEMORY ARCHIVE (screen-right):
 *  filing CABINETS along the front wall (x CAB_X0 .. CAB_X1, fronts at z CAB_Z, height CAB_H), the hero DRAWER (front centre
 *  DRAWER_L, DRAWER_W x DRAWER_H, slides out +z by DRAWER_OUT on hqAt.drawer), the CLERK (soles CLERK_L: on a tall stool in shot 3,
 *  standing at the drawer CLERK5_L in shot 5), the NEW MOMENT's mark NEWMO_L, the FALSE ALARM SIGN (FASIGN_L = its centre when
 *  down, FASIGN_W x FASIGN_H, hinged at its top edge: folded flat under the ceiling bar until 271). */
export const HQ_HW = 4.0, HQ_H = 4.2, HQ_FRONT = -3.0;
export const CONSOLE_L: V3 = [-2.0, 0, -2.2];
export const CONSOLE_W = 1.6, CONSOLE_D = 0.7, CONSOLE_Y = 1.0;
export const NEWBTN_L: V3 = [-2.38, 1.1, -2.08];
export const SEENBTN_L: V3 = [-1.62, 1.1, -2.08];
export const BTN_R = 0.15;
export const PRINTER_L: V3 = [-2.0, 0.86, -1.72];   // cam pass: a printer stand in front of the console between the buttons (the officer hid the old one)
export const MONITOR_L: V3 = [-2.0, 2.35, -2.96];
export const MONITOR_W = 1.6, MONITOR_H = 1.0;
export const OFFICER_L: V3 = [-1.12, 0, -1.72];   // QA fix: 8 cm screen-right (his head clears the SEEN IT! plate's "!")
export const OFFICER5_L: V3 = [0.35, 0, -2.45];
export const ARCHDOOR_L: V3 = [0.35, 0, -3.0];
export const ALARM_L: V3 = [0.35, 2.8, -2.9];   // cam pass: higher (out of C3door's frame + the watermark corner)
export const CAB_X0 = 0.95, CAB_X1 = 3.35, CAB_Z = -2.5, CAB_H = 2.1;
export const DRAWER_L: V3 = [1.85, 1.15, -2.5];
export const DRAWER_W = 0.5, DRAWER_H = 0.3, DRAWER_OUT = 0.45;
export const CLERK_L: V3 = [2.5, 0, -1.8];
export const CLERK5_L: V3 = [2.2, 0, -1.95];   // QA fix: 10 cm screen-left (in C5wide's frame)
export const STOOL_Y = 0.68;
export const NEWMO_L: V3 = [0.6, 0, -1.7];
export const FASIGN_L: V3 = [1.6, 2.55, -2.42];
export const FASIGN_W = 1.8, FASIGN_H = 0.64;   // cam pass: bigger (FALSE ALARM >= 6 % in C5wide)
/** THE LAB (local to LAB; shots 6, 7): a room x +-LAB_HW, ceiling LAB_H, the BACK wall at z LAB_BACK. The big WINDOW in the
 *  screen-LEFT wall (WIN_L centre, facing +x, WIN_W along z x WIN_H) with VENETIAN BLINDS (raised until 432, DROPPED 432-440: the
 *  low sun's warm stripes vanish); the giant SCAN SCREEN on the back wall (SCREEN_L centre, SCREEN_W x SCREEN_H: dark glass until
 *  labAt.screen; the scan picture lays out by the SCAN_* uv below); the WORD BOARD (WORDBOARD_L centre, facing +z, BOARD_W x BOARD_H:
 *  five card slots, centres CARD_Y, card height CARD_H); the SCIENTIST (soles SCI_L); the SCANNER (gantry base centre SCANNER_L, the
 *  bore centre at height BORE_Y, outer radius GANTRY_R, the bore axis turned SCANNER_YAW from +z toward -x: its open face + the
 *  BED point at the camera-left); the bed's free end BED_END_L where the VOLUNTEER sits (VOL_L = his seat point). */
export const LAB_HW = 3.2, LAB_H = 3.0, LAB_BACK = -2.6;
export const WIN_L: V3 = [-3.15, 1.55, -1.22];   // QA fix: 0.42 m further back (its back edge shows at the left of C6sleep: the blinds DROP on screen)
export const WIN_W = 2.4, WIN_H = 1.7;
export const SCREEN_L: V3 = [0.15, 1.75, -2.57];
export const SCREEN_W = 2.0, SCREEN_H = 1.8;
export const WORDBOARD_L: V3 = [-1.45, 1.45, -1.55];
export const BOARD_W = 1.2, BOARD_H = 1.75;
export const CARD_H = 0.26;
export const CARD_Y = [2.0, 1.72, 1.44, 1.16, 0.88];
export const SCI_L: V3 = [-0.55, 0, -1.15];
export const SCANNER_L: V3 = [1.85, 0, -1.75];
export const BORE_Y = 1.0, GANTRY_R = 0.95, SCANNER_YAW = -0.55;
export const BED_END_L: V3 = [0.9, 0.72, -0.7];
export const VOL_L: V3 = [0.9, 0.72, -0.7];
/** the SCAN picture's layout on the screen (u 0..1 left -> right, v 0..1 top -> bottom of SCREEN_W x SCREEN_H): the cartoon brain
 *  in side view, FRONT to screen-LEFT; SCAN_MEM_UV = the MEMORY area (the hippocampus: deep + low, labelled "MEMORY"), SCAN_FRONT_UV =
 *  the FRONTAL lobe (the fact-checker's area: it lights up hot). props/body paint the screen with these; fx + fx_vision aim with them. */
export const SCAN_MEM_UV: [number, number] = [0.56, 0.6];
export const SCAN_FRONT_UV: [number, number] = [0.26, 0.4];
/** the world point (local to LAB) of a scan-picture uv on the screen face (+5 mm) */
export const scanPt = (u: number, v: number): V3 => [SCREEN_L[0] + (u - 0.5) * SCREEN_W, SCREEN_L[1] - (v - 0.5) * SCREEN_H, SCREEN_L[2] + 0.005];
/** THE FACT-CHECK OFFICE (local to FRONT; shot 8): a small office x +-FRONT_HW, ceiling FRONT_H, the BACK wall at z FRONT_BACK = the
 *  big glowing FRONTAL PANELS (brain folds behind frosted glass, lit hot orange: the "lit-up front of the brain"); the DESK (base
 *  centre FCDESK_L, FCDESK_W x FCDESK_D, top FCDESK_Y) with the IN tray (INTRAY_L), the STAMP PAD (STAMPPAD_L), a desk lamp; the
 *  SEEN IT! ticket starts in the tray (cast lifts it: frontAt.lift); the FACT-CHECKER standing behind the desk (soles FC_L). */
export const FRONT_HW = 2.4, FRONT_H = 3.0, FRONT_BACK = -2.0;
export const FCDESK_L: V3 = [0, 0, -0.85];
export const FCDESK_W = 1.7, FCDESK_D = 0.7, FCDESK_Y = 0.82;
export const INTRAY_L: V3 = [-0.55, FCDESK_Y, -0.78];
export const STAMPPAD_L: V3 = [0.4, FCDESK_Y, -0.7];   // QA-B: a little in (the stamp hand left the frame at 640 + 662)
export const FC_L: V3 = [0.08, 0, -1.4];
/** the shared palettes: BEAN's eye (= hangry / shower EYE_PAL), the DEJA things (the ticket, the ERROR stamp, the word cards, the
 *  two buttons, the scan colours, the alarm, the moth) */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
export const DEJA_PAL = {
  ticket: "#fff3d6", seen: "#e8641a", error: "#e0242a", card: "#fff6e2", newBtn: "#3ac85a", seenBtn: "#ff8a1a",
  scanCool: "#2ad0ff", scanDeep: "#1a3a8a", scanMem: "#24305a", scanHot: "#ffb02a", scanHotHi: "#fff2a8", alarm: "#ff3a3a", moth: "#c8b89a", tag: "#e83a4a",
};

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Sa = at(STREET), Hq = at(HQ), Lb = at(LAB), Fr = at(FRONT);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// deja 0 vu 10 | brain 37 (IRIS 29-43) | hits 45 wrong 55 button 64 | brand 96 new 105 moment 110 walks 119 in 129 | memory 159
// yells 169 | I 186 know 193 this 199 (THE PEAK, HARD CUT) | but 224 doesnt 232 (HARD CUT) | false 271 alarm 281 | scientists 308
// (HARD CUT) trigger 338 lab 358 | list 388 words 398 | now 433 (THE TURN) weird 443 | brain 481 scans 492 | not 519 memory 534
// glitching 544 | its 566 brains 577 (SCAN WIPE 571-599, cut 586) | factchecker 587 | catching 628 mistake 643 | deja 684 vu 694
// brain 714 working 725 | and 743 (HARD CUT) weirdly 749 | older 791 get 804 | less 825 have 835 it 841.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shot 1: the STREET CORNER (BEAN rounds the corner; the push onto his head; his head on IRIS.c from 23) ----
const C1walk = (f: number) => K(f, Sa(-0.3, 1.4 + 0.08, 4.4), Sa(0.5, 1.0 + 0.08, -1.3), 50);
const C1head = (f: number, d = 0) => K(f, Sa(0.25, 1.36 + PAVE_Y, 1.25 - 0.06 * d), Sa(HEAD_L[0], HEAD_L[1], HEAD_L[2]), 40);
// ---- shots 2-3: BRAIN HQ: ONE camera timeline (seamless at 92) ----
/** the console: the two big buttons + the officer + the monitor's lower edge */
// QA fix: wider + higher + further back: the officer whole (no right-edge crop), the monitor's glass below the watermark band
const C2console = (f: number, d = 0) => K(f, Hq(-1.6, 1.66, 1.45 - 0.08 * d), Hq(-1.64, 1.5, -2.1), 52);
/** the archive: the doorway (the new moment walks in) + the clerk on his stool + the cabinets */
const C3archive = (f: number, d = 0) => K(f, Hq(1.6, 1.5, 3.3 - 0.12 * d), Hq(1.62, 1.2, -2.2), 54);   // QA fix: wider, the clerk's fist in frame
/** the doorway: the NEW MOMENT walks in (his name tag readable) */
const C3door = (f: number, d = 0) => K(f, Hq(0.74, 1.12, 1.15 - 0.08 * d), Hq(0.62, 0.98, -2.0), 46);
// QA fix: the console -> door glide 74-106 (was 80-102: nearly a whip): the officer stays in frame to ~95, the new moment peeks out from 96
const HQCAMS: CK[] = [C2console(43), C2console(74, 1), C3door(106), C3door(140, 1), C3archive(158), C3archive(186, 1)];
// ---- shot 4: THE PEAK (the meme head >= 35 % of the frame height; the bubble + the stamp in frame) ----
const C4meme = (f: number, d = 0) => K(f, Sa(0.25, 1.34 + PAVE_Y, 1.15 - 0.05 * d), Sa(0.25, 1.32 + PAVE_Y, -0.5), 46);
// ---- shot 5: HQ again (hard cut): the drawer close, then the wide with the lamp + the sign + the doorway ----
// QA fix: higher, looking DOWN into the open (sagging) drawer: EMPTY + the cobweb read
const C5drawer = (f: number) => K(f, Hq(2.0, 1.86, 0.55), Hq(2.04, 1.1, -2.3), 46);
const C5wide = (f: number, d = 0) => K(f, Hq(1.33, 1.72, 2.85 - 0.08 * d), Hq(1.33, 1.6, -2.4), 55);   // QA fix: wider (the officer's arm + the clerk in frame)
// ---- shots 6-7: THE LAB: ONE camera timeline (seamless at 433) ----
/** the lab wide: the scientist, the board, the volunteer on the scanner bed, the striped sun from the window */
const C6wide = (f: number, d = 0) => K(f, Lb(0.12, 1.5, 3.6 - 0.15 * d), Lb(0.2, 1.15, -1.2), 54);
/** "list of words": the WORD BOARD big (each word >= 6 % of the frame height) */
const C6board = (f: number) => K(f, Lb(-1.22, 1.45, 1.15), Lb(-1.42, 1.42, -1.55), 46);
/** the two-shot: the board + the volunteer's SLEEP? bubble (and THE TURN plays here: the light dies on a still camera) */
// QA fix: from the screen-right front corner (inside LABD's camera space): the board's five cards + the scientist + the volunteer
// with her bubble all in frame (the old two-shot lost the board), the sun's blind stripes on the back wall + the board
const C6sleep = (f: number) => K(f, Lb(1.55, 1.65, 4.45), Lb(-0.45, 1.28, -1.3), 58);
/** the SCAN SCREEN (the whole brain + "MEMORY" readable) */
const C7screen = (f: number, d = 0) => K(f, Lb(SCREEN_L[0] + 0.45, SCREEN_L[1] - 0.05, 1.45 - 0.12 * d), Lb(SCREEN_L[0] + 0.12, SCREEN_L[1] - 0.05, SCREEN_L[2]), 48);
/** the push into the glowing FRONTAL lobe (the scan wipe bursts from it) */
const FP = scanPt(...SCAN_FRONT_UV);
const C7front = (f: number) => K(f, Lb(FP[0] + 0.05, FP[1], -1.35), Lb(FP[0], FP[1], FP[2]), 44);
const LABCAMS: CK[] = [C6wide(308), C6wide(366, 1), C6board(381), C6board(406), C6sleep(424), C6sleep(452), C7screen(478), C7screen(566, 1), C7front(586)];
// ---- shot 8: THE FACT-CHECK OFFICE ----
const C8desk = (f: number) => K(f, Fr(0.0, 1.45, 2.3), Fr(0.0, 1.15, -1.1), 46);
const C8close = (f: number) => K(f, Fr(0.1, 1.3, 1.0), Fr(0.12, 1.06, -0.8), 46);   // QA-B: 4 cm right (the stamp hand at the pad touched the frame edge)
const C8thumbs = (f: number) => K(f, Fr(0.0, 1.4, 1.25), Fr(0.0, 1.25, -1.3), 42);
// ---- shot 9: the STREET CORNER at dusk (BEAN behind, grandpa strolling round the corner into the foreground) ----
const C9dusk = (f: number, d = 0) => K(f, Sa(0.22, 1.32 + 0.06, 3.3 - 0.1 * d), Sa(0.3, 1.0 + 0.06, -0.8), 46);
export const CAMS: Record<number, CK[]> = {
  1: [C1walk(0), C1walk(8), C1head(28), C1head(43, 1)],
  2: HQCAMS, 3: HQCAMS,
  4: [C4meme(186), C4meme(224, 1)],
  5: [C5drawer(224), C5drawer(248), C5wide(268), C5wide(308, 1)],
  6: LABCAMS, 7: LABCAMS,
  8: [C8desk(586), C8desk(598), C8close(618), C8close(660), C8thumbs(680), C8thumbs(743)],
  9: [C9dusk(743), C9dusk(885, 1)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
// QA fix: the console -> door glide (74-106) is ONE continuous ride through a high mid key (90): the camera pans right while it is
// still high (the monitor's glass stays below the watermark band until it has left the frame), then settles down onto the door.
// Shots 2 + 3 share the very same path (seamless at 92).
const HQ_RIDE: Path = { k: [C2console(74, 1), K(90, Hq(-0.42, 1.62, 1.38), Hq(-0.5, 1.42, -2.05), 49), C3door(106)], rest: [true, true] };
export const RIDE: Record<number, Path[]> = { 2: [HQ_RIDE], 3: [HQ_RIDE] };
/** camera shakes: [frame, amplitude] (the elbow press, the peak punch, the stamp slam) */
const KICKS: [number, number][] = [[57, 0.004], [BEAT.peak, 0.015], [646, 0.008]];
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
/** QA-B: the scan's frontal lobe (SCAN_FRONT_UV) projected through the shot-7 camera at frame f (0..1 of the frame) */
const lobeOnScreen = (f: number): [number, number] => {
  const c = camAt(7, f), P = scanPt(...SCAN_FRONT_UV), Pw: V3 = [LAB[0] + P[0], LAB[1] + P[1], LAB[2] + P[2]];
  const dv = sub(c.look, c.pos), dl = len(dv), d: V3 = [dv[0] / dl, dv[1] / dl, dv[2] / dl];
  const rx = -d[2], rz = d[0], rl = Math.hypot(rx, rz) || 1, r: V3 = [rx / rl, 0, rz / rl];   // right = d x up
  const u: V3 = [r[1] * d[2] - r[2] * d[1], r[2] * d[0] - r[0] * d[2], r[0] * d[1] - r[1] * d[0]];
  const v = sub(Pw, c.pos), z = v[0] * d[0] + v[1] * d[1] + v[2] * d[2], th = Math.tan((c.fov * Math.PI) / 360);
  if (z < 0.05) return SCANWIPE.c0;
  const nx = (v[0] * r[0] + v[1] * r[1] + v[2] * r[2]) / z / (th * (1080 / 1920)), ny = (v[0] * u[0] + v[1] * u[1] + v[2] * u[2]) / z / th;
  return [Math.min(0.9, Math.max(0.1, (1 + nx) / 2)), Math.min(0.9, Math.max(0.1, (1 - ny) / 2))];
};
/** no portals in this short (kept for the modules' shared API) */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = [];
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.3], [TOTAL, 0.3]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
