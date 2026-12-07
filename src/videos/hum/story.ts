// "Nose Hum" (YOU CAN'T HUM WITH YOUR NOSE CLOSED): Bean Stories short, timed to ~/hum-short/voice/words.json (82 words, last word
// "facts." ends 30.18 s = frame 905; voice.wav 30.28 s; the 2 s "try it" pause is already in the voice at 128-188). TOTAL 936 frames
// (31.2 s) = voice + ~1 s loop tail (BEAN tucks the FOLLOW sign away, closes his eyes and HUMS again: notes from his NOSTRILS = frame 0).
// STYLE RULES (channel, binding): 1 SCRIPT a strange, personal, CHECKABLE fact in line one ("You can't hum with your nose closed."): the
// viewer TRIES IT (pinch + hum: it dies), climbing to ONE twist: your nose secretly says every M and N, so with a cold "my nose" turns into
// "by dose".
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 18 frames, eased, never a whip) + HARD CUTS (251 "A
// hum" INTO THE HEAD HOUSE (a match cut: the push into his nose continues as the pull back from the nostril doors); 538 "Now" THE TURN;
// 572 "Your nose talks"; 803 "by dose" THE PEAK; 852 "Follow") + SEAMLESS changes (74 hook -> try; 194 try -> dies; 697 talk -> cold) +
// THE LOOP (935 flows into 0).
// 3 LIGHT low sun, long shadows, blue shade, haze: the BALCONY in the low golden sun (long shadows across the deck, blue shade, warm haze
// over the roofs) -> THE HEAD HOUSE (the low sun streams in through the EYE WINDOW: a warm shaft over the cut-away rooms, blue shade in the
// throat) -> **THE TURN "Now the weird part" (538, HARD CUT, a STILL camera): in the NOSE STUDIO (the nose tower's top room) the NOSE
// bean yanks the SHUTTER CORD (538-541): the nose tower's two bridge SHUTTERS fly open (541-546) and the low sun POURS in (two hot golden
// shafts, long shadows across the studio floor), the red ON AIR lamp lights (546); look ramp head -> onair 542-554. Cause (cord +
// shutters + the sun beyond) and effect (shafts, lamp) in ONE frame** -> the head house ON AIR (6-7) -> the balcony (8 meme, 9 follow:
// the hook's light = the loop).
// 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: HARD CUT in at 803 ("by", snapped from 804.3), out on the HARD CUT
// 852 ("Follow"): BEAN with a HUGE red runny nose, droopy watery eyes, a crumpled tissue, deadpan-miserable, the bubble "BY DOSE".
// Facts (SCRIPT.md): a hum = voicing with the lips closed + the velum (soft palate) LOWERED: the voiced air leaves through the NOSE
// (nasal stops /m/ /n/). Pinch the nose + lips shut = the tract is sealed: air piles up above the larynx, the pressure across the vocal
// folds equalises and voicing stops within ~1 s (Ohala 1983). M and N are nasal consonants: blocked nose (a cold) -> hyponasal speech:
// /m/ -> [b], /n/ -> [d] ("my nose" -> "by dose") (Kummer). In the cartoon: "the soft-palate trapdoor" = the velum, "the singer in the
// voice box" = the larynx, "air beans" = airflow. Say "air", "nose", "mouth": no anatomy cutaways, no gore, nothing gross (the cold's
// plug is a cartoon cork of goo, never realistic snot).
// Every character GENERIC: no real people, no likenesses, no logos, no brands (a generic town balcony; the cold germ is a generic cartoon
// germ; the FOLLOW sign is a generic pill). Watermark + captions on (Hum.tsx). World units metres. PLACES:
//   HOME (0,0,0)    A SUNNY ROOFTOP BALCONY over a storybook town in the low golden sun (shots 1-3 hook / try / dies, 8 THE PEAK, 9
//                   FOLLOW + the loop). BEAN stands on the deck at BEAN_L; in the hook he faces screen-right (3/4 profile, his notes
//                   streaming up-right from his nostrils), from 44 on he faces the lens (+z). The rail + the town behind (-z), the
//                   LAUNDRY LINE screen-right (the clothes-peg's home), the pigeon on the rail, the neighbour's cat (background gags).
//   HEAD (1000,0,0) THE HEAD HOUSE: BEAN's head as a giant CUT-AWAY DOLL'S HOUSE in profile (facing +x = screen-right, the cut face toward
//                   the camera at +z), standing in a warm hazy sky: the LUNG BELLOWS in the basement, the THROAT stairwell, the VOICE BOX
//                   stage (the singer bean), the SOFT-PALATE TRAPDOOR, the MOUTH room + the MOUTH DOOR (red lip doors), the CHEEK
//                   balloon room, the NOSE corridor -> the NOSE TOWER (the NOSE STUDIO up top, the twin NOSTRIL DOORS below), the EYE
//                   WINDOW, his cap on the roof (shots 4-7).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 936;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1497600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
export const HEAD: V3 = [1000, 0, 0];

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the balcony; still 0-40, glide to the front 40-54) ----
  you: 0,         // frame 0 = the SCROLL-STOPPER: BEAN in 3/4 profile in the low sun, eyes blissfully CLOSED, HUMMING: little MUSIC NOTES
                  //   stream out of his NOSTRILS (not his mouth), up-right into the sky (noseNotes: periodic, the loop's landing)
  hum: 16,        // "can't HUM": the notes keep coming; on the laundry line (screen-right) a wooden CLOTHES-PEG jiggles (14-20: anticipation)
  nose: 30,       // "your NOSE CLOSED (37)": the peg LAUNCHES off the line (20), flies an arc (20-32) and SNAPS onto his nose (32: SNAP!,
  snap: 32,       //   impact squash, his eyes POP open); the next notes JAM against the peg (33-42: they crumple + bunch up); he goes
  closed: 37,     //   cross-eyed at it, deadpan (36-50)
  try: 54,        // "TRY IT (62).": the camera has glided to the front (40-54); he turns to the lens (42-54) and POINTS AT THE VIEWER (55-61, a
  it: 62,         //   REAL 3D arm + hand, foreshortened, held to 70), the peg still on his nose (nasal + funny)
  // ---- shot 2 TRY IT (seamless at 74; the camera STILL from 90) ----
  pinch: 74,      // "PINCH your NOSE (86)...": the pointing hand comes back to the peg (70-77), PLUCKS it off (77) and flicks it away screen-
  pluck: 77,      //   right (78-83): the peg spins back and clips onto the laundry line (92: tick, a background gag); the same hand PINCHES his
  pinched: 90,    //   nose (84-90: a real 3D pinch: thumb + index on the nostrils)
  and: 106,       // "and HUM (111).": he hums with the nose pinched: the cheeks start to inflate (111-194, slowly, only growing), the face
  hum2: 111,      //   slowly reddens, little squeezed notes press against his fingers; the prompt "PINCH + HUM" (ov_prompt, 108-194)
  pause: 128,     // THE PAUSE (128-188): the VIEWER tries it. CALM: the camera HOLDS, BEAN holds his pinched hum (cheeks still growing, a
                  //   slow blink 150), ONE gentle gag: the PIGEON on the rail tries it too (puffs itself up 140-176, deflates 176-186)
  // ---- shot 3 SEE? IT DIES (seamless at 194) ----
  see: 194,       // "SEE? (194) It DIES (220).": BEAN rolls one eye to the lens (194-200); the LAST NOTE squeezes out past his fingers (198-
  dies: 220,      //   206), sputters (206-220) and DIES (220: it droops, wilts and flops onto the deck 220-232, a little "x" face); he lets go
  exhale: 226,    //   + EXHALES (226-238: "PAH", cheeks deflate, colour back); the camera PUSHES INTO HIS NOSE (233-251), he goes cross-eyed
  // ---- shot 4 INSIDE THE HEAD HOUSE (HARD CUT 251: the match cut out of the nostril doors) ----
  a: 251,         // "A HUM (257) is AIR (270) SNEAKING (279) OUT through your NOSE (307)": the pull back from the nostril doors (251-272) to
  air: 270,       //   the whole cut-away head; the LUNG BELLOWS pump, fluffy AIR BEANS climb the throat stairs, pass the SINGER on the voice-
  sneaking: 279,  //   box stage (singing "mmm", eyes closed) and turn MUSICAL (a note hat each), TIPTOE (sneaking) up through the open soft-
  nose2: 307,     //   palate trapdoor, along the nose corridor and out of the twin NOSTRIL DOORS as music notes floating into the sky
  mouth: 326,     // "while your MOUTH (326) stays SHUT (342).": one air bean tries the MOUTH DOOR (326-336: it rattles: locked, a padlock
  shut: 342,      //   swings), shrugs, follows the others to the nose (336-350)
  pinchHH: 363,   // "PINCH the NOSE (377)...": THE GIANT CLOTHES-PEG (the same wooden peg, huge) swings in from the right (352-363) and
  clamp: 365,     //   CLAMPS the nose tower (365: CLAMP!, the nostril doors squeezed shut, a camera kick); notes half-out pop back in
  trapped: 418,   // "and the AIR (408) is TRAPPED (418).": the air beans PILE UP behind the nostril doors (368-440: the pile only grows),
                  //   banging on the doors (frame pairs 400-440)
  cheeks: 450,    // "Your CHEEKS PUFF UP (450-476)": the CHEEK room inflates like a balloon as the air overflows into it (448-478: only grows)
  sound: 490,     // "and the SOUND CHOKES (502).": the crowd squeezes back down the throat and SQUASHES the singer (488-500): his last note is
  chokes: 502,    //   STRANGLED (500-516: a tiny crushed note, his face red, "hrk"); hold
  // ---- shot 5 THE TURN (HARD CUT 538: the NOSE STUDIO; a STILL camera) ----
  now: 538,       // "NOW the WEIRD (548) PART (556).": the dim, blue-shaded nose studio; the NOSE bean (headphones, at his mic + a big brass
  yank: 541,      //   MEGAPHONE aimed down to the nostrils) grabs the SHUTTER CORD (538-540) and YANKS it (541): the two bridge SHUTTERS fly
  shutters: 542,  //   open (541-546, overshoot) and the LOW SUN pours in (two hot golden shafts, long shadows; ramp head -> onair 542-554);
  onair: 546,     //   the ON AIR lamp lights red (546); he taps the mic + grins (550-566)
  // ---- shot 6 YOUR NOSE TALKS (HARD CUT 572) ----
  talks: 587,     // "Your NOSE (578) TALKS (587) TOO (597).": the head house front (mouth + nose), sunlit: the nose bean talks into the
  too: 597,       //   megaphone: speech squiggles out of the nostrils (587-610); the glide to the letters frame (609-622)
  every: 617,     // "Every M (628) and every N (649) comes out of your NOSE (678).": the letters leave the voice box (LETTERS): vowels + other
  m: 628,         //   letters (E, A, O, S) fly out of the MOUTH door; the soft-palate trapdoor DROPS for the nasals: a big red 3D "M" bursts out
  n: 649,         //   of the NOSTRILS on 628, an "N" on 649 (each: squash, pop, a little bow outside in the sun)
  nose6: 678,
  // ---- shot 7 THE COLD (seamless 697) ----
  thats: 697,     // "That's why with a COLD (717)...": a generic green fuzzy COLD GERM bounces in from the right with a big gooey CORK (699-714)
  cold: 717,      //   and JAMS it into the nostril doors (716-722: SPLOT 720), dusts its hands, smug (724+)
  my: 753,        // ""MY (753) NOSE (765)" turns into...": the "M" flies up the nose, SLAMS into the cork (BONK 758), drops back and comes out
  bonkM: 758,     //   of the MOUTH door as a dizzy "B" (762-772); the "N" (launch 760) BONKS (770) and comes out as a dizzy "D" (775-785); B and
  bonkN: 770,     //   D hang outside the mouth door, dazed (785-803)
  // ---- shot 8 THE PEAK (HARD CUT 803 in, 852 out) ----
  peak: 803,      // ""BY DOSE (817)."": THE MEME (rule 4): BEAN close-up on the balcony with a HUGE red runny nose, droopy watery eyes, a
  dose: 817,      //   crumpled tissue, deadpan-miserable; the bubble "BY DOSE" (ov_bubble 805-852); a big wet SNIFF (836); held to the cut
  // ---- shot 9 FOLLOW + THE LOOP (HARD CUT 852) ----
  follow: 852,    // "FOLLOW for more weird body FACTS (891).": BEAN (healthy) holds up the FOLLOW sign (852-864: a dip, up, a bounce, held);
  facts: 891,     //   wink (880-890); THE LOOP: the sign goes down out of frame (898-908), he turns back to 3/4 profile (900-918), closes his eyes
  loop: 900,      //   (908-914) and HUMS: notes stream from his nostrils again (from 912); the camera glides back to C1hum (900-936) = frame 0
  end: 936,
} as const;

export const FLASHES: number[] = [BEAT.peak]; // THE PEAK punch (one decaying flash, no strobe)

export type Look = "sun" | "meme" | "head" | "onair";
export type Place = "home" | "head";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 74, look: "sun", place: "home", light: "golden" },      // THE HOOK: "You can't hum with your nose closed. Try it." (0-68)
  { id: 2, a: 74, b: 194, look: "sun", place: "home", light: "golden" },    // TRY IT (seamless): "Pinch your nose... and hum." (74-124) + THE PAUSE (128-188)
  { id: 3, a: 194, b: 251, look: "sun", place: "home", light: "golden" },   // SEE? IT DIES (seamless): "See? It dies." (194-235) + the push into his nose
  { id: 4, a: 251, b: 538, look: "head", place: "head", light: "golden" },  // INSIDE (HARD CUT): "A hum is air sneaking out ... and the sound chokes." (251-518)
  { id: 5, a: 538, b: 572, look: "head", place: "head", light: "golden" },  // THE TURN (HARD CUT; head -> onair 542-554): "Now the weird part." (538-567)
  { id: 6, a: 572, b: 697, look: "onair", place: "head", light: "golden" }, // YOUR NOSE TALKS (HARD CUT): "Your nose talks too. Every M and every N comes out of your nose." (572-691)
  { id: 7, a: 697, b: 803, look: "onair", place: "head", light: "golden" }, // THE COLD (seamless): "That's why with a cold... "my nose" turns into..." (697-803)
  { id: 8, a: 803, b: 852, look: "meme", place: "home", light: "golden" },  // THE PEAK (HARD CUT in + out): ""by dose."" (803-833)
  { id: 9, a: 852, b: 936, look: "sun", place: "home", light: "golden" },   // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (852-905)
];
/** dissolve lengths (frames) INTO shot id. None in this short. */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["head", "onair", 542, 554, "head"],        // THE TURN "Now the weird part": the shutters fly open, the low sun pours into the nose
];
/** shots that share another shot's (frozen) sun: the balcony (2, 3, 8, 9 share the hook's: THE LOOP needs 935 -> 0 seamless); the head
 *  house ON AIR (6, 7 share THE TURN's 5: its ramp lands on the onair sun) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 8: 1, 9: 1, 6: 5, 7: 5 };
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
/** CUMULATIVE ramp (QA lesson: cumulative effects only ever GROW, never flicker back): a monotonic smooth climb f0 -> f1 */
const grow = (f: number, f0: number, f1: number) => smooth((f - f0) / (f1 - f0));

// ---------------- the screen-space overlays (Hum.tsx composes them; owner: interior, ov_*.tsx) ----------------
/** THE PROMPT "PINCH + HUM" (ov_prompt.tsx), in FINAL-OUTPUT pixels (viewBox 0 0 1440 2560): a hand-lettered chalk-slate sticker
 *  (cream chalk on a dark slate with a wooden frame, inked, tilted ~ -4 deg), two lines "PINCH +" / "HUM" (spelled exactly; cap height
 *  >= 150 px = 6 % of the frame height). It POPS in (108-114: scale 0 -> 1.12 -> 1, eased) and out (188-194: a quick shrink + tilt),
 *  STILL in between (no bob, no breathing: the pause is calm). box = [x0, y0, x1, y1]: upper RIGHT, never in the watermark corner (x <
 *  560, y 190-300), never over BEAN's face or pinching hand (the cam pass frames BEAN's head below / left of it). */
export const PROMPT = { f0: 108, f1: 194, box: [600, 300, 1370, 770] as [number, number, number, number], lines: ["PINCH +", "HUM"], tilt: -4, w: 1440, h: 2560 };
/** THE PEAK bubble "BY DOSE" (ov_bubble.tsx): a white comic speech bubble with an ink outline, its tail pointing at BEAN's mouth (tail tip
 *  in final px), the text in two lines "BY" / "DOSE" (thick, wobbly, a touch soggy: deadpan; cap height >= 150 px), POPS on 805-809
 *  (eased, overshoot), held, gone on the HARD CUT 852 (no fade). Upper right, out of the watermark corner, off his face. */
export const BUBBLE = { f0: 805, f1: 852, box: [800, 130, 1410, 560] as [number, number, number, number], tail: [800, 1335] as [number, number], lines: ["BY", "DOSE"], w: 1440, h: 2560 };
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** which 3D layers Hum.tsx draws at global frame f (no dissolves: one layer) */
export const layersAt = (f: number): { id: number; alpha: number; fr?: number; hidden?: boolean }[] => [{ id: shotAt(f).id, alpha: 1 }];
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** ONE timeline per run of seamless shots (their state is a function of the global time t; nothing may change across the seams 73/74,
 *  193/194, 696/697 except continuous motion): the balcony 1-3 (inHome), the head house ON AIR 6-7 (inTalk). THE LOOP: shot 9's last frame
 *  (935) flows into frame 0: endAt at 936 == homeAt at 0 (camera, BEAN's pose + closed eyes + the hum, the notes, the light, every gag). */
export const inHome = (id: number) => id >= 1 && id <= 3;
export const inHead = (id: number) => id >= 4 && id <= 7;
export const inTalk = (id: number) => id === 6 || id === 7;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE BALCONY, shots 1-3 (ONE timeline, global t; local to HOME). hum (1 while he HUMS freely with the nose open: notes stream from his
 *  nostrils, 0..32; 0 once the peg snaps), eyes (1 = blissfully CLOSED 0-31; 0 = open from the snap), pegJig (0..1 the peg jiggles on the
 *  line 14-20: anticipation), pegFly (0..1 its flight from the line to his nose 20-32: an arc, it opens its jaws 26-30), snap (the SNAP
 *  impact envelope at 32: squash + his eyes pop), pegOn (1 while the peg is ON his nose 32-77), jam (0..1 the live notes crumple + bunch
 *  against the peg 33-42), cross (0..1 cross-eyed at the peg 36-50, again on the push 238-251), turn (0..1 he turns from 3/4 profile to
 *  the lens 42-54), point (0..1 he POINTS AT THE VIEWER 55-61, held, the hand leaves 70-77), toPeg (0..1 the same hand to the peg 70-77),
 *  pluck (0..1 he plucks it off 77-79), pegBack (0..1 the flicked peg's flight back to the line 78-92: it clips on at 92), pinch (0..1
 *  his thumb + index close on his nostrils 84-90, held; released on the exhale 226-232), hum2 (1 while he hums PINCHED 111-206),
 *  puff (0..1 the cheeks inflate 111-194: CUMULATIVE, only grows; holds; deflates on the exhale 226-238), red (0..1 the face reddens
 *  120-194, CUMULATIVE; back on the exhale), press (0..1 the squeezed notes press against his fingers 115-196), blink (a slow blink
 *  148-154), pigeon (0..1 the pigeon puffs itself up 140-176, deflates 176-186), see (0..1 he rolls one eye to the lens 194-200),
 *  sputter (0..1 the last note squeezes out 198-206 + sputters 206-220), die (0..1 it droops + flops onto the deck 220-232), exhale (0..1
 *  "PAH" 226-238), push (0..1 the camera push into his nose 233-251). */
export const homeAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { hum: 0, eyes: 0, pegJig: 0, pegFly: 0, snap: 0, pegOn: 0, jam: 0, cross: 0, turn: 0, point: 0, toPeg: 0, pluck: 0, pegBack: 0, pinch: 0, hum2: 0, puff: 0, red: 0, press: 0, blink: 0, pigeon: 0, see: 0, sputter: 0, die: 0, exhale: 0, push: 0 };
  if (!inHome(id)) return Z;
  const rel = 1 - ramp(t, T(226), T(12));
  return {
    ...Z, hum: f < 32 ? 1 : 0, eyes: f < 32 ? 1 : 0, pegJig: f >= 14 && f < 20 ? 1 : 0, pegFly: ramp(t, T(20), T(12)), snap: wob(f, 32, 1, 3), pegOn: f >= 32 && f < 77 ? 1 : 0,
    jam: ramp(t, T(33), T(9)), cross: ramp(t, T(36), T(4)) * (1 - ramp(t, T(46), T(5))) + ramp(t, T(238), T(6)), turn: ramp(t, T(42), T(12)),
    point: ramp(t, T(55), T(6)) * (1 - ramp(t, T(70), T(7))), toPeg: ramp(t, T(70), T(7)), pluck: ramp(t, T(77), T(2)), pegBack: ramp(t, T(78), T(14)),
    pinch: ramp(t, T(84), T(6)) * (1 - ramp(t, T(226), T(6))), hum2: f >= 111 && f < 206 ? 1 : 0, puff: grow(f, 111, 194) * rel, red: grow(f, 120, 194) * rel,
    press: ramp(t, T(115), T(10)) * (1 - ramp(t, T(196), T(6))), blink: pulse(t, T(148), T(2), T(2), T(2)), pigeon: pulse(t, T(140), T(14), T(22), T(10)),
    see: ramp(t, T(194), T(6)), sputter: ramp(t, T(198), T(22)), die: ramp(t, T(220), T(12)), exhale: pulse(t, T(226), T(3), T(5), T(4)), push: glide((f - 233) / 18),
  };
};
/** THE BALCONY's nose NOTES (fx: they leave BEAN's nostrils (cast noseAt) and drift up-right, wobbling, growing then fading over
 *  NOTE_LIFE frames). One note every NOTE_P frames (spawn frames s = 0 mod NOTE_P) while the free hum is on: the hook (s <= 24) and THE
 *  LOOP (s >= 912). THE LOOP: a spawn at s < 0 is the loop tail's spawn s + 936 (so frame 935 -> 0 is seamless: at 0 the notes spawned at
 *  -24, -12, 0 = 912, 924, 936). jam (0..1, the hook only): notes still alive at the snap (32) crumple + bunch against the peg instead of
 *  drifting on. k = a stable index (pitch / colour / wobble seed). Shots 1 + 9 only. */
export const NOTE_P = 12, NOTE_LIFE = 30;
export const noseNotes = (id: number, t: number): { k: number; age: number; jam: number }[] => {
  const f = Math.round(t * FPS), out: { k: number; age: number; jam: number }[] = [];
  if (id !== 1 && id !== 9) return out;
  const on = (s: number) => (s < 0 ? s + TOTAL >= 906 : s <= 24 || s >= 906);
  for (let s = Math.floor((f - NOTE_LIFE) / NOTE_P) * NOTE_P; s <= f; s += NOTE_P) {
    if (s <= f - NOTE_LIFE || !on(s)) continue;
    if (id === 9 && s < 906) continue;
    const k = ((s % TOTAL) + TOTAL) % TOTAL / NOTE_P;
    out.push({ k, age: f - s, jam: id === 1 ? homeAt(id, t).jam : 0 });
  }
  return out;
};
/** THE HEAD HOUSE, shot 4 (local to HEAD). flow (0..1 the air crowd marches: the lung bellows pump, air beans climb the throat 251-262 on),
 *  sing (1 while the SINGER hums "mmm" on the voice-box stage 257-500), sneak (0..1 the beans tiptoe through the trapdoor + out of the
 *  nostrils as notes 279-290 on; 0 once the peg clamps), mouthTry (0..1 one air bean tries the MOUTH DOOR 326-336 (rattle frame pairs
 *  330-336), gives up 336-350), pegIn (0..1 THE GIANT PEG swings in from the right 352-363), clamp (1 from 365: the nostril doors squeezed
 *  shut; clampHit = the impact envelope at 365), pile (0..1 the air beans PILE UP behind the nostril doors 368-440: CUMULATIVE, only grows),
 *  bang (frame-PAIR -1/+1 the beans bang on the doors 400-440, 0 otherwise), cheek (0..1 the CHEEK room inflates 448-478: CUMULATIVE),
 *  squash (0..1 the crowd squashes the singer 488-500), choke (0..1 his last note STRANGLED 500-516), aph (continuous crowd phase). */
export const houseAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { flow: 0, sing: 0, sneak: 0, mouthTry: 0, rattle: 0, pegIn: 0, clamp: 0, clampHit: 0, pile: 0, bang: 0, cheek: 0, squash: 0, choke: 0, aph: 0 };
  if (id !== 4) return Z;
  return {
    ...Z, flow: ramp(t, T(251), T(11)), sing: f >= 257 && f < 500 ? 1 : 0, sneak: ramp(t, T(279), T(11)) * (f < 365 ? 1 : 0),
    mouthTry: pulse(t, T(326), T(4), T(10), T(14)), rattle: f >= 330 && f < 336 ? pair(f) : 0, pegIn: ramp(t, T(352), T(11)),
    clamp: f >= 365 ? 1 : 0, clampHit: wob(f, 365, 1, 4), pile: grow(f, 368, 440), bang: f >= 400 && f < 440 ? pair(f) : 0, cheek: grow(f, 448, 478),
    squash: ramp(t, T(488), T(12)), choke: ramp(t, T(500), T(16)), aph: f / 30,
  };
};
/** THE TURN, shot 5 (local to HEAD): grab (0..1 the nose bean grabs the shutter cord 538-540), yank (0..1 the yank 540-542: anticipation
 *  dip at 540), shutters (0..1 the two bridge shutters fly open 541-546, a 6 % overshoot at 544), sun (0..1 the shafts pour in = the look
 *  ramp 542-554), onAir (0..1 the ON AIR lamp lights 546-548; 1 in 6-7), grin (0..1 he taps the mic + grins 550-556). In 6-7 shutters /
 *  sun / onAir stay 1. */
export const turnAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id === 6 || id === 7) return { grab: 0, yank: 0, shutters: 1, sun: 1, onAir: 1, grin: 1 };
  if (id !== 5) return { grab: 0, yank: 0, shutters: 0, sun: 0, onAir: 0, grin: 0 };
  return {
    grab: ramp(t, T(538), T(2)), yank: keys(f, [[539, 0], [540, -0.15], [542, 1]])[0], shutters: keys(f, [[541, 0], [544, 1.06], [546, 1]])[0],
    sun: ramp(t, T(542), T(12)), onAir: ramp(t, T(545), T(2)), grin: ramp(t, T(550), T(6)), // (QA-B B15) the lamp is lit ON the 546 beat
  };
};
/** THE LETTERS (shots 6-7, local to HEAD): each leaves the voice box at f0 and EXITS at f1 (through the nostrils for "nose", the mouth
 *  door for "mouth"); a "bonk" letter flies up the nose, SLAMS into the cork at fb, drops back and exits the MOUTH at f1 as `as` (the
 *  letter swaps behind the squash + puff 2 frames after fb). After the exit a letter drifts outside (up-right, a bow / a dazed wobble)
 *  and leaves the frame by `gone` (never a pop: it drifts out of frame or, for B + D, is cut at 803). velum: the trapdoor drops for the
 *  nasals (M, N). Key frames are the words: E "Every" 617, M 628, A "and" 635, E "every" 640, N 649, O "comes" 658, S "out" 664 (vowel /
 *  oral letters out of the mouth), cold: M "my" 753 -> bonk 758 -> B, N "nose" 765 -> bonk 770 -> D. */
export type LetterDef = { ch: string; to: "nose" | "mouth" | "bonk"; f0: number; f1: number; fb?: number; as?: string; gone: number; hold?: V3; out?: V3 };
// (QA-B A1-A3, B9) every letter owns its out-point (local HEAD): the nasal M + N burst out IN FRONT of the shell beside the nostril doors
// (hold), hold there big, then take their bow side by side (out: the N lower-right of the M); the vowels (thinned to E / A / O) leave the
// mouth door each to its own spot below the ledge, then slide off frame right; B + D hang apart outside the mouth door.
export const LETTERS: LetterDef[] = [
  { ch: "E", to: "mouth", f0: 609, f1: 618, gone: 640, out: [2.2, 1.9, 0.3] },
  { ch: "M", to: "nose", f0: 616, f1: 628, gone: 696, hold: [2.85, 3.12, 0.35], out: [2.85, 3.95, 0.3] },
  { ch: "A", to: "mouth", f0: 626, f1: 635, gone: 664, out: [2.45, 1.75, 0.3] },
  { ch: "N", to: "nose", f0: 637, f1: 649, gone: 696, hold: [2.85, 3.12, 0.35], out: [3.2, 3.2, 0.3] },
  { ch: "O", to: "mouth", f0: 649, f1: 658, gone: 690, out: [2.25, 1.85, 0.3] },
  { ch: "M", to: "bonk", f0: 744, fb: 758, f1: 768, as: "B", gone: 804, out: [1.85, 1.75, 0.2] },
  { ch: "N", to: "bonk", f0: 756, fb: 770, f1: 780, as: "D", gone: 804, out: [2.6, 2.2, 0.2] },
];
/** THE COLD, shots 6-7 (local to HEAD): speak (0..1 the nose bean talks into the megaphone 587-610), velum (0..1 the soft-palate
 *  trapdoor LOWERED (open to the nose): 1 while a nose letter passes it, 0 = raised (mouth letters); eased), mouthOpen (0..1 the mouth
 *  door open for the mouth letters 606-668 + the B / D 760-803), germIn (0..1 the COLD GERM bounces in 699-714), plug (0..1 the cork jammed
 *  into the nostril doors 716-722; splot = the impact envelope at 720), smug (0..1 the germ dusts its hands + grins 724-740, held), bonk
 *  (the BONK envelopes at 758 + 770: cork squash, stars). */
export const coldAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { speak: 0, velum: 0, mouthOpen: 0, germIn: 0, plug: 0, splot: 0, smug: 0, bonk: 0 };
  if (!inTalk(id)) return Z;
  const nas = LETTERS.filter((L) => L.to !== "mouth").map((L) => pulse(t, T(L.f0 + 1), T(3), T((L.fb ?? L.f1) - L.f0 - 6), T(3)));
  return {
    ...Z, speak: pulse(t, T(586), T(3), T(18), T(4)), velum: Math.min(1, nas.reduce((a, b) => a + b, 0)),
    mouthOpen: pulse(t, T(606), T(5), T(52), T(6)) + ramp(t, T(760), T(5)), germIn: ramp(t, T(699), T(15)), plug: ramp(t, T(716), T(6)),
    splot: wob(f, 720, 1, 4), smug: ramp(t, T(724), T(8)), bonk: Math.min(1, wob(f, 758, 1, 4) + wob(f, 770, 1, 4)),
  };
};
/** THE PEAK, shot 8 (BEAN close-up on the balcony, with a cold): meme (1 for the whole shot: a STEP at 803; ends on the hard cut 852,
 *  never fades), drip (0..1 the runny drop under his nose slowly stretches 803-834, SNIFFED back up 836-840, stretches again 842-852),
 *  sniff (the sniff envelope at 836: nostrils pinch, a tiny head jerk), droop (1: droopy, half-lidded watery eyes; a slow miserable
 *  blink 824-830), tear (0..1 the tears well 803-820), tissue (0..1 the crumpled tissue (ALWAYS in his hand, chest height) rises to
 *  dab his nose 840-850), shiver
 *  (frame-PAIR -1/+1, very small). Deadpan: NO big motion. Generic cartoon, family-friendly (a clear-ish drip, never gross). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 8) return { meme: 0, drip: 0, sniff: 0, droop: 0, blink: 0, tear: 0, tissue: 0, shiver: 0 };
  return {
    meme: 1, drip: f < 836 ? ramp(t, T(803), T(31)) : f < 842 ? 1 - ramp(t, T(836), T(4)) : ramp(t, T(842), T(10)) * 0.6, sniff: wob(f, 836, 1, 3),
    droop: 1, blink: pulse(t, T(824), T(2), T(2), T(2)), tear: ramp(t, T(803), T(17)), tissue: ramp(t, T(840), T(10)), shiver: pair(f),
  };
};
/** FOLLOW + THE LOOP, shot 9 (local to HOME): sign (0..1 BEAN holds up the FOLLOW sign: a dip 852-854 (anticipation), up 854-860, a
 *  bounce 860-864, held), wink (0..1 a wink + grin 880-890, held to 896), down (0..1 the sign goes down out of the frame bottom 898-908,
 *  the hand stays on its pole), turnBack (0..1 he turns back to the hook's 3/4 profile 900-918), eyes (0..1 his eyes close 908-914), hum
 *  (1 from 906: the free hum, notes stream from his nostrils: noseNotes). THE LOOP rule: at frame 936 every value equals homeAt at 0. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, wink: 0, down: 0, turnBack: 0, eyes: 0, hum: 0 };
  if (id !== 9) return Z;
  return {
    ...Z, sign: keys(f, [[852, 0], [854, -0.08], [860, 1.06], [864, 1]])[0], wink: ramp(t, T(880), T(10)) * (1 - ramp(t, T(896), T(6))), down: ramp(t, T(898), T(10)),
    turnBack: ramp(t, T(900), T(18)), eyes: ramp(t, T(908), T(6)), hum: f >= 906 ? 1 : 0,
  };
};

// ---------------- contract points (local to their place) ----------------
/** THE BALCONY (local to HOME; shots 1-3, 8, 9). The deck at DECK_Y. BEAN's soles BEAN_L (his nose / head are cast's noseAt / headAt). The
 *  rail runs along x behind him at RAIL_Z (top RAIL_Y), the town + the low sun beyond (-z). THE LAUNDRY LINE screen-right between LINE_A
 *  and LINE_B (a towel + socks + pegs); PEG_HOME_L = the clothes-peg's spot on the line (frame 0 + 92..935: clipping the towel's corner).
 *  The PIGEON sits on the rail at PIGEON_L (screen-left of BEAN in the front cameras, never in the watermark corner); the neighbour's CAT
 *  on the next balcony at CAT_L (screen-right, far). Cameras at +z. */
export const DECK_Y = 0;
export const BEAN_L: V3 = [0, DECK_Y, 0];
export const RAIL_Z = -0.95, RAIL_Y = 1.0;
export const LINE_A: V3 = [0.8, 1.78, -0.7], LINE_B: V3 = [2.4, 1.78, -0.7];
export const PEG_HOME_L: V3 = [1.05, 1.76, -0.7];
export const PIGEON_L: V3 = [-0.6, RAIL_Y, RAIL_Z]; // (QA B15 / C19: fully in frame in C1front + C2pinch)
export const CAT_L: V3 = [2.7, 1.05, -2.6];
/** THE HEAD HOUSE (local to HEAD; shots 4-7): BEAN's head as a giant cut-away doll's house in PROFILE facing +x (screen-right), its cut
 *  face on the plane z = 0 toward the cameras (+z), rooms 1.2 m deep (back walls at z -1.2). Floor y 0 = the shirt-collar plinth.
 *  LUNGS_L the two lung BELLOWS in the basement; the THROAT stairwell (x -0.75 .. -0.25, y 0.9 .. 2.6); VOX_L the voice-box stage (the
 *  SINGER's soles); the JUNCTION (y 2.6 .. 3.0); VELUM_L the soft-palate TRAPDOOR's hinge (it drops toward the junction = open to the nose);
 *  the MOUTH room (x 0 .. 1.35, y 2.1 .. 2.8) and MOUTH_DOOR_L (the red lip doors on the front face, opening outward); CHEEK_L the cheek
 *  balloon room (radius CHEEK_R0 -> CHEEK_R1 inflated: houseAt.cheek); the NOSE corridor (x -0.1 .. 1.4, y 3.0 .. 3.5) -> THE NOSE TOWER
 *  (x 1.4 .. 2.15, y 2.85 .. 3.95: the NOSE STUDIO up top (STUDIO_L floor centre; the NOSE bean's soles NOSEBEAN_L; the MEGAPHONE from
 *  MEGA_L down to the nostrils), the twin NOSTRIL DOORS on its underside-front (NOSTRIL_L = the exit point between them, the doors at z
 *  NOSTRIL_L[2] +- NOSTRIL_DZ); the two bridge WINDOWS + SHUTTERS on its top-front (SHUTTER_L, the turn's light cause); EYE_WIN_L the eye
 *  window (the "head" light: the low sun through it); the cap on the roof (y 4.6 .. 5.3). CORK_L = where the cold's cork jams (the nostril
 *  doors); GERM_L the germ's soles when it has plugged them (outside, on the tower's front ledge GERM_LEDGE_Y). CAMERA SPACE z > 0.4 EMPTY. */
export const LUNGS_L: V3 = [-0.75, 0.25, -0.55];
export const VOX_L: V3 = [-0.5, 1.5, -0.25];
export const VELUM_L: V3 = [-0.1, 2.95, -0.3];
export const MOUTH_DOOR_L: V3 = [1.45, 2.42, -0.3];
export const CHEEK_L: V3 = [0.6, 2.45, -0.75];
export const CHEEK_R0 = 0.34, CHEEK_R1 = 0.78;
export const STUDIO_L: V3 = [1.72, 3.32, -0.5];
export const NOSEBEAN_L: V3 = [1.55, 3.32, -0.25];
export const MEGA_L: V3 = [1.85, 3.55, -0.45];
export const NOSTRIL_L: V3 = [2.05, 2.98, -0.45];
export const NOSTRIL_DZ = 0.2;
export const SHUTTER_L: V3 = [1.95, 3.75, -0.55];
export const EYE_WIN_L: V3 = [0.95, 4.1, -1.1];
export const CORK_L: V3 = [2.14, 2.95, -0.2]; // (QA-B B8) seated IN FRONT at the nostril doors (pokes out of the cut face)
export const GERM_LEDGE_Y = 2.62;
export const GERM_L: V3 = [2.45, GERM_LEDGE_Y, -0.2];
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const H_ = (x: number, y: number, z: number): V3 => at(HEAD, x, y, z);
/** the air / letter routes (world): voice box -> junction -> (trapdoor) -> nose corridor -> the nostril exit -> outside (up-right); and
 *  voice box -> junction -> mouth room -> the mouth door -> outside. NOSE_PATH ends at NOSTRIL_L, MOUTH_PATH at MOUTH_DOOR_L; OUT_NOSE /
 *  OUT_MOUTH continue outside (the drift). The air crowd (body) follows LUNG_PATH + NOSE_PATH; the letters (body) follow these too. */
export const LUNG_PATH: V3[] = [H_(-0.75, 0.6, -0.4), H_(-0.6, 1.0, -0.3), H_(-0.4, 1.5, -0.3)];
export const NOSE_PATH: V3[] = [H_(-0.5, 1.75, -0.3), H_(-0.45, 2.7, -0.3), H_(-0.1, 3.1, -0.3), H_(1.2, 3.2, -0.35), H_(1.8, 3.05, -0.45), NOSTRIL_L.map((v, i) => v + HEAD[i]) as V3];
export const MOUTH_PATH: V3[] = [H_(-0.5, 1.75, -0.3), H_(-0.45, 2.55, -0.3), H_(0.2, 2.45, -0.3), H_(1.2, 2.42, -0.3), MOUTH_DOOR_L.map((v, i) => v + HEAD[i]) as V3];
export const OUT_NOSE: V3 = H_(3.0, 3.6, 0.1);
export const OUT_MOUTH: V3 = H_(2.7, 2.2, 0.1);
/** a letter's state at (id, t) (world): P (its centre), s (scale: 0..1, the pop at the exit 1.0 -> 1.25 -> 1), ch (the drawn glyph: the
 *  `as` glyph from fb + 2 on), bonk (the squash envelope at the cork), dazed (0..1 after a bonk), on (inside its life f0 .. gone). */
export const letterAt = (id: number, t: number, i: number): { P: V3; s: number; ch: string; bonk: number; dazed: number; on: boolean } => {
  const L = LETTERS[i], f = t * FPS, off = { P: H_(0, -10, 0), s: 0, ch: L.ch, bonk: 0, dazed: 0, on: false };
  if (!inTalk(id) || f < L.f0 || f >= L.gone) return off;
  const lerp3 = (A: V3, B: V3, u: number): V3 => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u];
  const O = H_(...(L.out ?? [2.5, 2.0, 0.2]));
  let P: V3, s = 1;
  if (L.to === "nose") {
    // inside to the nostril (f0 .. f1-3), BURST out in front of the shell to `hold` (f1-3 .. f1, growing), hold big (to hE), glide to the
    // bow spot (hE .. hE+8), bow (668-684), then fly off up-right out of the frame (gone-12 .. gone): never a shrink-out
    const Hd = H_(...L.hold!), hE = L.f1 + (L.ch === "M" ? 12 : 10), nos = NOSE_PATH[NOSE_PATH.length - 1];
    const gone0 = L.gone - 12, offP: V3 = [O[0] + 1.7, O[1] + 1.1, O[2]];
    if (f < L.f1 - 3) { P = along3(NOSE_PATH, smooth((f - L.f0) / (L.f1 - 3 - L.f0))); s = 0.7; }
    else if (f < L.f1) { const u = (f - (L.f1 - 3)) / 3, e = 1 - (1 - u) * (1 - u); P = lerp3(nos, Hd, e); s = 0.7 + 0.8 * e; }
    else if (f < hE) { P = [Hd[0], Hd[1] + 0.03 * Math.sin((f - L.f1) * 0.5), Hd[2]]; s = keys(f, [[L.f1, 1.5], [L.f1 + 3, 1.85], [L.f1 + 7, 1.5]])[0]; }
    else if (f < gone0) { const u = smooth((f - hE) / 8); P = lerp3(Hd, O, u); s = 1.5 - 0.2 * u; }
    else { const u = (f - gone0) / 12; P = lerp3(O, offP, u * u); s = 1.3; }
    return { P, s, ch: L.ch, bonk: 0, dazed: 0, on: true };
  }
  if (L.to === "mouth") {
    // out of the mouth door to its own spot (f1 .. f1+8, the pop), a little hover, then slide off frame right (gone-14 .. gone)
    const door = MOUTH_PATH[MOUTH_PATH.length - 1], gone0 = L.gone - 14, offP: V3 = [O[0] + 2.0, O[1] - 0.5, O[2]];
    if (f < L.f1) P = along3(MOUTH_PATH, smooth((f - L.f0) / (L.f1 - L.f0)));
    else if (f < L.f1 + 8) { P = lerp3(door, O, smooth((f - L.f1) / 8)); s = keys(f, [[L.f1, 1], [L.f1 + 3, 1.25], [L.f1 + 7, 1.1]])[0]; }
    else if (f < gone0) { P = [O[0], O[1] + 0.03 * Math.sin((f - L.f1) * 0.4 + i), O[2]]; s = 1.1; }
    else { const u = (f - gone0) / 14; P = lerp3(O, offP, u * u); s = 1.1; }
    return { P, s, ch: L.ch, bonk: 0, dazed: 0, on: true };
  }
  // "bonk": up the nose to the cork (f0 .. fb), SLAM + hold at the cork while the glyph swaps under the puff (fb .. fb+4), back down the
  // nose + IN FRONT of the cheek balloon (z > 0) to the mouth door (fb+4 .. f1), out to its own spot (f1 .. f1+10), dazed hover
  const cork = CORK_L.map((v, k) => v + HEAD[k] - (k === 0 ? 0.2 : 0)) as V3, fb = L.fb!;
  if (f < fb) P = along3([...NOSE_PATH.slice(0, -1), cork], smooth((f - L.f0) / (fb - L.f0)));
  else if (f < fb + 4) P = cork;
  else if (f < L.f1) {
    const back = [cork, H_(1.6, 3.1, -0.3), H_(0.4, 3.2, -0.3), H_(-0.3, 2.9, -0.3), H_(-0.35, 2.6, 0.12), H_(0.3, 2.62, 0.18), H_(1.2, 2.5, 0.18), H_(1.5, 2.42, 0.12)];
    P = along3(back, smooth((f - fb - 4) / (L.f1 - fb - 4)));
  } else {
    const u = smooth((f - L.f1) / 10); P = lerp3(H_(1.5, 2.42, 0.12), O, u);
    s = keys(f, [[L.f1, 1], [L.f1 + 3, 1.25], [L.f1 + 7, 1.1]])[0];
  }
  const swapped = L.as !== undefined && f >= fb + 2;
  return { P, s, ch: swapped ? L.as! : L.ch, bonk: wob(f, fb, 1, 4), dazed: swapped ? 1 : 0, on: true };
};

/** BEAN's NOSE TIP (world) at (id, t) on the balcony (shots 1-3, 8, 9): the peg clamps HERE, the notes leave from HERE (between his
 *  nostrils), the pinch grips HERE. cast MUST draw his nose so its tip lands exactly on this point (projected along the camera ray onto
 *  his head card, like a hand on a 3D thing); props + fx read it. In 3/4 profile (the hook 0-42, THE LOOP 918-936) it sits forward-right
 *  of his head centre (he faces screen-right); facing the lens (from 54) it is centred on his face. Recoils on the SNAP (32). */
export const BEAN_HEAD_Y = 1.34;
export const beanNose = (id: number, t: number): V3 => {
  const f = t * FPS, H = homeAt(id, t), E = endAt(id, t);
  const prof = inHome(id) ? 1 - H.turn : id === 9 ? E.turnBack : 0;
  const recoil = inHome(id) ? 0.025 * H.snap : 0, sniff = id === 8 ? -0.006 * memeAt(id, t).sniff : 0;
  void f;
  return at(HOME, BEAN_L[0] + 0.13 * prof - recoil, BEAN_L[1] + BEAN_HEAD_Y - 0.045 + sniff, BEAN_L[2] + 0.1 + 0.02 * (1 - prof));
};
/** THE COLD GERM's soles (world, shot 7): it bounces in along the outside ledge from off-frame right (699-714: 3 hops, squash on each
 *  landing at 704, 709, 714), stands at GERM_L (the cork goes in 716-722), smug; before 699 it is parked off-frame right. */
export const germSoles = (id: number, t: number): V3 => {
  const f = t * FPS, g = coldAt(id, t).germIn, x = 3.9 + (GERM_L[0] - 3.9) * g;
  const hop = f >= 699 && f < 714 ? Math.abs(Math.sin(((f - 699) / 5) * Math.PI)) * 0.22 : 0;
  return at(HEAD, x, GERM_LEDGE_Y + hop, GERM_L[2]);
};

/** the shared palettes: BEAN's eye (= the house EYE_PAL) + the copied kits' (BF_PAL, WT_PAL, NC_PAL compat) + HM_PAL (the nose hum things) */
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
export const HM_PAL = {
  note: "#2a1e3a", noteHi: "#ffd84a", noteB: "#ff6a8a", noteC: "#5ab8ff", peg: "#e8c48a", pegDk: "#a8783a", pegSpring: "#b8c0c8",
  deck: "#c8945a", rail: "#f4ece0", plaster: "#f2c890", shade: "#5a6ab8", towel: "#5ac8b0", sock: "#ff8a3a", pigeon: "#a8a8c0",
  skin: "#ffd2b0", head: "#ffcfa6", headDk: "#e09a78", room: "#fff0d8", throat: "#f4a8a0", air: "#f8f8ff", airDk: "#c8d8f0",
  lips: "#e0404a", lipsDk: "#a8182a", cheek: "#ff9aa8", velum: "#e88a98", brass: "#d8a83a", onair: "#ff2a3a", shutter: "#3a7ab8",
  letterNose: "#ff3a4a", letterMouth: "#ffd84a", germ: "#7ac83a", germDk: "#4a8a2a", cork: "#c8d84a", corkDk: "#8a9a2a",
  nose: "#ff5a5a", noseCold: "#ff2a3a", tissue: "#fbfaf4", drip: "#bfe8ff", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726",
};

// ---------------- camera (FIRST PASS: rough; the cam pass frames every shot after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const Ho = (x: number, y: number, z: number): V3 => at(HOME, x, y, z), Hh = (x: number, y: number, z: number): V3 => at(HEAD, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// you 0 cant 7 hum 16 nose 30 closed 37 | try 54 it 62 | pinch 74 (SEAMLESS) nose 86 hum 111 | (PAUSE 128-188: STILL) | see 194 (SEAMLESS)
// dies 220 | a 251 (HARD CUT: the match cut) hum 257 air 270 sneaking 279 nose 307 mouth 326 shut 342 | pinch 363 nose 377 trapped 418 |
// cheeks 450 puff 460 sound 490 chokes 502 | now 538 (HARD CUT, THE TURN) weird 548 | your 572 (HARD CUT) talks 587 every 617 m 628 n 649
// nose 678 | thats 697 (SEAMLESS) cold 717 my 753 nose 765 into 785 | by 803 (HARD CUT THE PEAK) dose 817 | follow 852 (HARD CUT) facts
// 891 | THE LOOP 900-936 -> frame 0.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shots 1-3: THE BALCONY (ONE camera timeline): C1hum (frame 0 + THE LOOP's landing: BEAN in 3/4 profile, his notes rising
// up-right, the laundry line + peg screen-right), the glide to C1front (40-54: BEAN facing the lens, pointing), the push to C2pinch (78-
// 96: closer; STILL 96-233 for "and hum" + THE PAUSE + "See? It dies"), the push into his nose (233-251) ----
const C1hum = (f: number) => K(f, Ho(0.6, 1.15, 3.6), Ho(0.24, 1.1, 0), 46); // HOOK FIX: BEAN ~54 % of the frame height, feet ~36 % across (>= 150 px clear of the left edge), a touch low + tilted up: open sky above-right for the nose notes; the hero peg ~92 % across (frame 0 = THE LOOP's landing)
const C1front = (f: number, d = 0) => K(f, Ho(0.18, 1.2, 2.7 - 0.04 * d), Ho(0.05, 1.08, 0), 46);
const C2pinch = (f: number) => K(f, Ho(-0.05, 1.43, 2.65), Ho(-0.12, 1.3, 0), 44); // the pigeon (PIGEON_L) in frame left
const C3nose = (f: number) => K(f, Ho(0.06, 1.31, 0.62), Ho(0.02, 1.27, 0), 40, { vd: -0.05 }); // still diving at the cut (vd): the match cut carries the motion
// ---- shot 4: THE HEAD HOUSE: C4in (251: close on the nostril doors, continuing the push), the pull back to C4house (251-272: the whole
// cut-away head), the glide to C4cheek (436-448: the mouth + cheek + nose + the singer, closer) ----
const C4in = (f: number) => K(f, Hh(3.95, 0.2, -0.45), Hh(2.05, 2.9, -0.45), 44, { vd: 0.06 }); // QA A2: in front of + below the nose tower, looking up into the two NOSTRIL holes side by side (= BEAN's nostrils at 250); already pulling back
const C4house = (f: number, d = 0) => K(f, Hh(0.45, 2.7, 7.6 - 0.05 * d), Hh(0.45, 2.65, 0), 48);
const C4clamp = (f: number, d = 0) => K(f, Hh(2.25, 3.2, 4.6 - 0.04 * d), Hh(2.25, 3.15, 0), 48); // the nose tower + the giant peg + the pile + the mouth door
const C4choke = (f: number, d = 0) => K(f, Hh(0.15, 1.95, 4.4 - 0.04 * d), Hh(0.15, 1.9, 0), 48); // (QA-B B1) the push onto the SINGER + the crowd squashing him (lands 500, before "chokes" 502), the balloon still in frame
const C4cheek = (f: number, d = 0) => K(f, Hh(1.25, 2.8, 6.6 - 0.05 * d), Hh(1.3, 2.75, 0), 48); // QA A6: the cheek balloon AND the clamped nose tower + peg jaws in frame
// ---- shot 5: THE TURN (a STILL frame in the nose studio: the nose bean, the cord, both shutters + the sun beyond, the ON AIR lamp) ----
const C5studio = (f: number, d = 0) => K(f, Hh(1.92, 3.85, 1.6 - 0.03 * d), Hh(1.64, 3.86, -0.7), 50); // (QA-B A4) from the right + above: both windows + shutters clear of his head, the cord, the floor pools
// ---- shots 6-7: THE TALK + THE COLD (ONE camera timeline): C6talk (572-609: the head's front, nose + megaphone + mouth door), the glide
// to C6letters (609-622: the exits + the sky they fly into), held; the push to C7bonk (734-750: the corked nostrils + the mouth door) ----
const C6talk = (f: number, d = 0) => K(f, Hh(1.95, 3.22, 3.7 - 0.04 * d), Hh(1.9, 3.2, 0), 50); // (QA-B B5) pushed in on the studio + nostrils
const C6letters = (f: number, d = 0) => K(f, Hh(2.1, 3.0, 5.3 - 0.04 * d), Hh(2.3, 2.95, 0), 50); // (QA-B B4) +x: the hair roof out of the watermark corner, room for the M + N
const C7bonk = (f: number, d = 0) => K(f, Hh(1.85, 2.75, 4.5 - 0.04 * d), Hh(1.95, 2.6, 0), 50); // (QA-B B4 / C3) +x, lower
// ---- shot 8: THE PEAK (BEAN's head BIG (>= 40 % of the frame height), the tissue hand in frame, the balcony behind) ----
const C8meme = (f: number, d = 0) => K(f, Ho(0.075, 1.333, 1.42 - 0.02 * d), Ho(0.025, 1.255, 0), 46); // (QA-B A5) a touch wider + his head left: room for the bubble up-right, clear of his eyes // his mouth on BUBBLE.tail
// ---- shot 9: FOLLOW (BEAN whole facing the lens with the FOLLOW sign) + THE LOOP (the glide back to C1hum 900-936) ----
const C9follow = (f: number, d = 0) => K(f, Ho(0.35, 1.25, 3.6 - 0.04 * d), Ho(0.22, 1.2, 0), 46); // the whole FOLLOW sign in frame
export const CAMS: Record<number, CK[]> = {
  1: [C1hum(0), C1hum(40), C1front(54), C1front(78, 1), C2pinch(96), C2pinch(233), C3nose(251)],
  2: [C1hum(0), C1hum(40), C1front(54), C1front(78, 1), C2pinch(96), C2pinch(233), C3nose(251)],
  3: [C1hum(0), C1hum(40), C1front(54), C1front(78, 1), C2pinch(96), C2pinch(233), C3nose(251)],
  4: [C4in(251), C4house(272), C4house(342, 1), C4clamp(361), C4clamp(430, 1), C4cheek(449), C4cheek(482, 1), C4choke(500), C4choke(538, 1)],
  5: [C5studio(538), C5studio(572, 1)],
  6: [C6talk(572), C6talk(604, 1), C6letters(624), C6letters(734, 1), C7bonk(752), C7bonk(803, 1)],
  7: [C6talk(572), C6talk(604, 1), C6letters(624), C6letters(734, 1), C7bonk(752), C7bonk(803, 1)],
  8: [C8meme(803), C8meme(852, 1)],
  9: [C9follow(852), C9follow(900, 1), C1hum(936)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the peg SNAP, the giant peg CLAMP, the cork SPLOT, THE PEAK punch). NEVER in the pause (128-188). */
const KICKS: [number, number][] = [[BEAT.snap, 0.004], [BEAT.clamp, 0.006], [720, 0.003], [BEAT.peak, 0.008]];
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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); 0 at THE LOOP's ends (935 == 0)
const DOFK: [number, number][] = [[0, 0.15], [250, 0.15], [251, 0.08], [802, 0.08], [803, 0.2], [851, 0.2], [852, 0.15], [TOTAL, 0.15]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
