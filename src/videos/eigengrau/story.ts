// "Own Grey" (EIGENGRAU: WHEN YOU CLOSE YOUR EYES YOU DON'T SEE BLACK): Bean Stories short, timed to ~/eigengrau-short/voice/words.json
// (93 words, last word "facts." ends 37.79 s = frame 1134; voice.wav 37.91 s; the 0.8 s "try it" pause is already in the voice after
// "cover them." = 160-197). TOTAL 1168 frames (38.93 s) = voice + a ~1 s loop tail (BEAN lowers the FOLLOW sign and claps his palms back
// over his eyes, grinning = frame 0).
// STYLE RULES (channel, binding): 1 SCRIPT a strange, personal, CHECKABLE fact in line one ("When you close your eyes... you don't see
// black."): the viewer TRIES IT (close + cover: it's GREY), the cause (the eye makes its own light: body heat flips a light catcher, the
// brain thinks "light!": eigengrau = "own grey"), climbing to ONE twist: black only exists NEXT TO LIGHT (a black shirt in the sun looks
// blacker than total darkness).
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 18 frames, eased, never a whip) + HARD CUTS (48 "you
// don't see black" INTO THE EYELID VIEW (the push onto his clamped palms lands in the POV); 86 "Try it." back in the bedroom; 744 "Now" THE
// TURN; 983 "Black only exists" THE PEAK; 1081 "Follow") + ONE PORTAL (212-250: the push into BEAN's eye dissolves 230-242 into the PUPIL
// GATE of the retina stadium, same screen spot + size) + ONE RIDE (548-590: the fake-light spark zips up the optic cable to BRAIN HQ, the
// camera follows) + ONE SEAMLESS change (870 turn -> shirt) + THE LOOP (1167 flows into 0).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE BEDROOM AT DUSK (blackout curtains shut, cool blue shade, ONE low warm bedside
// lamp) -> THE EYELID VIEW (a soft fuzzy charcoal-grey field, faint sparkles, pink lid rims) -> THE RETINA STADIUM (a dark violet-blue
// field lit only by a low warm glow through the pupil gate behind the camera: long shadows of the light catchers, blue haze) -> BRAIN HQ
// (a warm low lamp-lit control room) -> **THE TURN "Now the weird part" (744, HARD CUT, a STILL camera): the dusk bedroom; BEAN (back 3/4
// to the camera, both hands ON the blackout-curtain edges) YANKS them apart (745-754, overshoot 750): A LOW GOLDEN SUN BEAM BLASTS IN (a
// hot window-shaped shaft across the floor onto BEAN + the swatch stand, long shadows, dust motes); look ramp dusk -> sun 747-763. Cause
// (hands + curtains + the sun beyond the glass) and effect (shaft, warm room) in ONE frame** -> the sunny bedroom (the shirt, THE PEAK)
// -> FOLLOW = exactly the hook's dusk light (curtains shut, the lamp), for the loop.
// 4 FACES one feeling per line; THE MEME ONLY at the peak: HARD CUT in at 983 ("Black", snapped from 983.19), out on the HARD CUT 1081
// ("Follow", snapped from 1081.05): BEAN MIND-BLOWN in the sun beam: hands on his temples, eyes huge, jaw dropped, and on "exists" the
// top of his head POPS UP like a lid (KA-BOOM): out rises a tiny swirling BLACK HOLE ringed with GOLDEN LIGHT (black, next to light) in
// a puff of star confetti; deadpan blink; the ring BLAZES on "next to light". New: no earlier short used a mind-blown / head-lid meme.
// Facts (SCRIPT.md): in total darkness people see a uniform dark grey ("eigengrau", intrinsic grey; Fechner / Helmholtz "Eigenlicht"),
// caused by retinal noise: rhodopsin in the rods occasionally isomerises from THERMAL energy, a photon-like event the brain can't tell
// from real light (Baylor, Matthews & Yau 1980; Aho et al. 1988; Barlow 1957). Perceived black depends on contrast with surrounding
// light (lightness induction): a black object in a lit scene looks darker than eigengrau (Hering 1878; Gilchrist 2006). In the cartoon:
// "light catchers" = the rods (tiny beans with catcher MITTS standing in a stadium = the retina), "body heat flips one" = a thermal
// flip (a backflip), "Pop!" = a fake spark of light, the signal zips up "the cable" (the optic nerve) to BRAIN HQ (a brain bean at a
// monitor). Every character GENERIC: no real people, no likenesses, no logos, no brands (a generic paint-chip stand, generic paint can,
// a plain black tee (no print), a generic hourglass, the FOLLOW sign = a generic pink pill). Watermark + captions on (Eigengrau.tsx).
// World units metres. PLACES:
//   HOME (0,0,0)     THE BEDROOM (shots 1 hook, 3 try, 5 turn, 6 shirt, 7 peak, 8 follow + the loop): a cosy kid's bedroom at dusk,
//                    the back wall at ROOM_WALL_Z with THE WINDOW + BLACKOUT CURTAINS screen-left (the turn's cause), the bed + a
//                    nightstand with ONE warm lamp screen-right behind, THE PAINT-CHIP STAND screen-right of BEAN (the BLACK chip, later
//                    the GREY swatch + the tags; the black tee hangs on its hook). BEAN stands at BEAN_L facing the lens (+z); cameras +z.
//   LIDS (1000,0,0)  THE EYELID VIEW (shot 2, POV): what you see with your eyes shut: a soft concave field of fuzzy charcoal GREY (slowly
//                    drifting noise, faint sparkles), warm pink lid rims + lash silhouettes at the top + bottom edges; a pure BLACK paint
//                    chip on a stick slides in from screen-right for comparison. Camera at +z looking -z.
//   EYE (2000,0,0)   INSIDE THE EYE (shot 4): THE PUPIL GATE (the portal's inn face: a giant iris ring with a round pupil hole, facing +z)
//                    -> THE RETINA STADIUM (a dark bowl field packed with rows of tiny bean LIGHT CATCHERS holding catcher mitts) -> the
//                    OPTIC CABLE (a thick cable from the stadium's back rising up + back) -> BRAIN HQ (a cosy control room up the cable:
//                    a big dark MONITOR, a console with a red SIREN, a desk with the paint can).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 1168;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1868800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const HOME: V3 = [0, 0, 0];
export const LIDS: V3 = [1000, 0, 0];
export const EYE: V3 = [2000, 0, 0];

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the dusk bedroom; C1hook still 0-30, push onto his palms 30-48) ----
  when: 0,        // frame 0 = the SCROLL-STOPPER: BEAN BIG (~50 % of the frame height), CENTRED, fully in frame, leaning toward the lens,
                  //   both PALMS CLAMPED over his eyes, cheeks squished up into a HUGE grin, while tiny grey-white FIZZ SPARKLES leak out
                  //   between his fingers like a shaken soda (his eyes making their own light: period 16). Dusk blue room, the curtains
                  //   shut behind (a thin gold slit), ONE warm lamp; the BLACK paint chip on the stand beside him
  close: 11,      // "When you CLOSE your EYES (25)...": he presses harder (squish 10-24: the grin squashes wider, the fizz puffs)
  eyes: 25,
  push: 30,       // the camera PUSHES onto his clamped palms (30-48): the dark gap between his fingers fills the frame -> HARD CUT 48
  // ---- shot 2 THE EYELID VIEW (HARD CUT 48: the POV) ----
  you2: 48,       // "you DON'T (52) SEE (58) BLACK (63).": the fuzzy charcoal-GREY field (NOT black: drifting soft noise, faint sparkles),
  black: 63,      //   pink lid rims; a pure BLACK paint chip on a stick (BEAN's hand) slides in from screen-right (50-62, overshoot 58) and
                  //   parks beside centre: the field is visibly GREY next to it. A few sparkles twinkle up (66-86)
  // ---- shot 3 TRY IT (HARD CUT 86; C3try STILL 86-212, centred on his screen-right eye = the portal's rest pose) ----
  try: 86,        // "TRY IT (94).": BEAN (hands down) POINTS AT THE VIEWER (86-91 thrust, overshoot 90, held to 104, back 104-112: a REAL
  it: 94,         //   3D arm + foreshortened hand at the lens, centred, ONE arm, never stretched); the CHALK SLATE "CLOSE + / COVER" pops
                  //   in (103-109, upper band, OFF his face), held still
  close2: 121,    // "CLOSE them (130),": he squeezes his eyes shut (121-125, held)
  cover: 143,     // "and COVER them (151).": both palms come up over his eyes (143-150), a little PAT (151); the fizz leaks again
  pause: 160,     // THE PAUSE (160-197): the viewer closes + covers. CALM: the camera holds; a small HOURGLASS pops in BESIDE his head
                  //   (158-164, screen-left, never on his face or belly) and its sand runs (164-194); BEAN peeks between two fingers with
                  //   ONE eye (176-186: the fingers part, the eye looks at the viewer), then closes them again (186-190). The slate shrinks
                  //   out (193-199) and the hourglass pops away empty (194-200)
  its: 197,       // "It's GREY (205).": a big GREY paint SWATCH ("GREY") STAMPS onto the stand next to the BLACK chip (201-205, impact 205:
  grey: 205,      //   a dust puff, a tiny camera kick); he drops his hands (207-214), nods "told you" (210-222)
  portal: 212,    // THE PORTAL (212-250): the camera pushes into his screen-right EYE (wide open + still 212-242), the iris fills the
                  //   frame, a dissolve (230-242) to THE PUPIL GATE (a giant iris ring at the same screen spot + size), through the pupil
  // ---- shot 4 INSIDE THE EYE (the portal; the retina stadium -> the RIDE up the cable -> BRAIN HQ) ----
  your2: 233,     // "Your eyes NEVER (247) see TRUE BLACK (266)...": through the gate (250-268) into the dark RETINA STADIUM: the field is
  never: 247,     //   DIM, NEVER black: everything glows a faint fuzzy eigengrau grey-violet (motes, haze)
  because: 284,   // "because they make their OWN (309) LIGHT (314).": here + there a light catcher's mitt fizzes a faint spark (284-330),
  own: 309,       //   on "own light" a ripple of sparks twinkles across the whole field like a starfield (306-326)
  eye: 351,       // "Your EYE is FULL (360) of TINY (370) LIGHT CATCHERS (387)...": the glide to C4rows (330-352): low along a row of
  catchers: 387,  //   tiny beans holding catcher mitts up, waiting; on "light catchers" a WAVE of mitts rises down the row (380-402)
  sometimes: 419, // "and SOMETIMES, BODY (447) HEAT (457)": the glide to C4hero (408-428); a wobbly warm HEAT SHIMMER drifts in (440-458)
  heat: 457,      //   and a little THERMOMETER pops up beside the HERO light catcher, its red line climbing (447-462): he blushes + sweats
  flips: 463,     // "FLIPS (463) ONE (473),": the hero does a BACKFLIP all by himself (464-476, lands 476: squash), "ALL BY ITSELF (502)."
  itself: 502,    //   he shrugs and looks around innocently (490-516)
  pop: 535,       // "POP!": anticipation squeeze (528-534), his mitt POPS a bright SPARK of fake light (535: a flash on a STILL camera, kick)
  brain: 564,     // "Your BRAIN (564) THINKS (573):": the spark zips into a socket (548-554) and up the OPTIC CABLE; THE RIDE follows it
  light3: 594,    //   (548-590) and lands on BRAIN HQ: "LIGHT!": a dot flashes on the dark MONITOR (588), the BRAIN BEAN JUMPS up (592-604),
                  //   yelling "LIGHT!" (a speech bubble, tail on his mouth, 594-612), the red SIREN spins (594-622)
  scientists: 622,// "SCIENTISTS call this GREY (653)": the glide to C4lab (612-634); a lab-coat SCIENTIST bean walks in from screen-left
  grey2: 653,     //   with a clipboard + a paint can (612-634), sets the can on the desk (636-646); the brain bean starts ROLLING grey paint
                  //   over the dark monitor with a paint roller (650-700: the grey only grows)
  eigengrau: 665, // "EIGENGRAU (665)...": the scientist SLAPS a big label "EIGENGRAU" on the can (662-668, impact 665)
  own2: 705,      // "OWN GREY (713).": a second tag "= OWN GREY" pops under it (702-708); the brain bean gives a thumbs-up (712-722)
  // ---- shot 5 THE TURN (HARD CUT 744: a STILL camera at the window, then the glide forward) ----
  now: 744,       // "NOW the WEIRD (753) PART (760).": the dusk bedroom, BEAN (back 3/4) at the window, hands ON the curtain edges: he YANKS
  yank: 745,      //   them apart (745-754, overshoot 750): THE LOW GOLDEN SUN BEAM BLASTS IN (look ramp dusk -> sun 747-763; dust motes
                  //   750-764); he squints, shading his eyes (752-770), turns to the lens, eyebrows up (758-772)
  to: 791,        // "To SEE REAL BLACK (809)...": he walks forward INTO THE BEAM to his spot (774-794) as the camera glides to C5mid
  black3: 809,    //   (774-796), held
  you3: 835,      // "you NEED LIGHT (846).": he spreads his hands in the beam, golden light on his palms (838-850, held to 862)
  // ---- shot 6 THE SHIRT (SEAMLESS 870; the glide to C6shirt 854-874, STILL to 983) ----
  a: 876,         // "A BLACK SHIRT (888) in the SUN (902)": he lifts a plain BLACK TEE on a hanger off the stand hook (862-872) and holds
  shirt: 888,     //   it up IN THE BEAM beside him (872-884, overshoot 880); "SHIRT IN SUN" tag pops on the hanger (902-908)
  sun: 902,
  blacker: 917,   // "looks BLACKER (917)": a chalk arrow + "BLACKER!" stamps at the shirt (915-922, impact 917), STILL camera: the tee is a
                  //   deep true black, clearly darker than the GREY swatch on the stand
  total: 934,     // "than TOTAL DARKNESS (945).": the "TOTAL DARKNESS" tag pops on the GREY swatch (932-938); he points at it (944-964)
  realize: 966,   //   his eyes widen, hands rising to his temples (966-983): the anticipation for the peak
  // ---- shot 7 THE PEAK (HARD CUT 983 in, 1081 out) ----
  peak: 983,      // "BLACK only EXISTS (1000)... NEXT to LIGHT (1054).": THE MEME (rule 4): BEAN close-up in the beam, hands on temples,
  exists: 1000,   //   eyes huge, a head tremble (frame pairs 983-998); KA-BOOM (1000): the top of his head pops up like a LID (998-1008),
  next: 1043,     //   a tiny swirling BLACK HOLE ringed with GOLDEN LIGHT rises out (1002-1016) in star confetti; jaw dropped; a deadpan
  light5: 1054,   //   slow blink in the gap (1026-1032); on "next to light" the golden ring BLAZES (1043-1058); held to the cut
  // ---- shot 8 FOLLOW + THE LOOP (HARD CUT 1081) ----
  follow: 1081,   // "FOLLOW for more weird body FACTS (1121).": the dusk bedroom (= the hook's light), BEAN pops the FOLLOW sign up in ONE
  facts: 1121,    //   hand (1081-1093: dip, up, settle), a ONE-EYE wink (1124-1134); THE LOOP: the sign goes straight down out of the
  loop: 1132,     //   frame bottom with his hand on its pole (1136-1146), both palms rise (anticipation dip 1142-1146) and CLAMP over his
  end: 1168,      //   eyes (1146-1157, a pat 1157), the grin, the lean, the fizz (from 1156); the camera glides back to C1hook (1132-1168)
} as const;

export const FLASHES: number[] = [BEAT.peak]; // THE PEAK punch (one decaying flash, no strobe)

export type Look = "dusk" | "lids" | "retina" | "hq" | "sun" | "meme";
export type Place = "home" | "lids" | "eye";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 48, look: "dusk", place: "home", light: "golden" },      // THE HOOK: "When you close your eyes..." (0-38) + the push onto his palms
  { id: 2, a: 48, b: 86, look: "lids", place: "lids", light: "golden" },     // THE EYELID VIEW (HARD CUT): "you don't see black." (48-76)
  { id: 3, a: 86, b: 236, look: "dusk", place: "home", light: "golden" },    // TRY IT (HARD CUT): "Try it. Close them, and cover them. [PAUSE 160-197] It's grey." (86-219) + THE PORTAL out
  { id: 4, a: 236, b: 744, look: "retina", place: "eye", light: "golden" },  // INSIDE THE EYE (the portal; retina -> hq ramp 562-590): "Your eyes never see true black ... own grey." (233-725)
  { id: 5, a: 744, b: 870, look: "dusk", place: "home", light: "golden" },   // THE TURN (HARD CUT; dusk -> sun 747-763): "Now the weird part. To see real black... you need light." (744-857)
  { id: 6, a: 870, b: 983, look: "sun", place: "home", light: "golden" },    // THE SHIRT (SEAMLESS): "A black shirt in the sun looks blacker than total darkness." (876-964)
  { id: 7, a: 983, b: 1081, look: "meme", place: "home", light: "golden" },  // THE PEAK (HARD CUT in + out): "Black only exists... next to light." (983-1065)
  { id: 8, a: 1081, b: 1168, look: "dusk", place: "home", light: "golden" }, // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (1081-1134)
];
/** dissolve lengths (frames) INTO shot id: 4 = THE PORTAL (230-242, BEAN's iris -> the pupil gate, same screen spot + size). The rest
 *  are hard cuts (2, 3, 5, 7, 8) or seamless (6: same place, the camera continues). */
export const XFADE: Record<number, number> = { 4: 12 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["retina", "hq", 562, 590, "eye"],   // THE RIDE up the optic cable: the dark stadium -> the warm lamp-lit Brain HQ
  ["dusk", "sun", 747, 763, "home"],   // THE TURN "Now the weird part": the blackout curtains fly open, the low golden sun blasts in
];
/** shots that share another shot's (frozen) sun: EVERY bedroom shot shares shot 5's (the turn owns the window's sun, so the dusk slit,
 *  the shaft, the shirt, the peak and the loop all agree on one world bearing; THE LOOP 1167 -> 0 needs 8 == 1) */
export const SUN_FROM: Record<number, number> = { 1: 5, 3: 5, 6: 5, 7: 5, 8: 5 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
/** which 3D layers Eigengrau.tsx draws at global frame f: one layer, or two during a dissolve (THE PORTAL 230-242) */
export const layersAt = (f: number): { id: number; alpha: number; fr?: number; hidden?: boolean }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the bedroom BEFORE the turn (one state function of the global t: hookAt): the hook (1) + try (3). THE LOOP: shot 8's last frame (1167)
 *  flows into frame 0: endAt at 1168 == hookAt at 0 (camera, BEAN's palms-over-eyes grin + lean, the fizz, the shut curtains + the lamp,
 *  the stand with only the BLACK chip + the tee on its hook, the light, every periodic background gag). Periods must divide
 *  1168 = 2^4 * 73: 8, 16, 73, 146, 292, 584. */
export const inHook = (id: number) => id === 1 || id === 3;
/** the turn + the shirt (5-6: ONE timeline, seamless at 870: turnAt is a function of the global t) */
export const inTurn = (id: number) => id === 5 || id === 6;
export const inRoom = (id: number) => SHOTS[id - 1].place === "home";
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;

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
const lerp3 = (A: V3, B: V3, u: number): V3 => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u];
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL (every periodic gag of the bedroom keys on this: 1167 flows into 0) */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** THE FIZZ cycle (frame 0 + THE LOOP): the eigengrau sparkles puffing out between his fingers, period FIZZ_P (divides 1168) */
export const FIZZ_P = 16;
export const fizzPh = (f: number) => (loopF(f) % FIZZ_P) / FIZZ_P;

// ---------------- the screen-space overlay (Eigengrau.tsx composes it; owner: interior, ov_*.tsx) ----------------
/** THE PROMPT "CLOSE + / COVER" (ov_prompt.tsx), in FINAL-OUTPUT pixels (viewBox 0 0 1440 2560): swallow's hand-lettered chalk-slate
 *  sticker (cream chalk on a dark slate in a wooden frame, inked, tilted ~ -4 deg), two lines "CLOSE +" / "COVER" (spelled exactly; cap
 *  height >= 150 px = 6 % of the frame height), a small DRAWN closed-eye icon + a drawn palm icon. It POPS in (103-109), STILL through THE
 *  PAUSE, and out (193-199: a quick shrink + tilt) before "It's grey." box = [x0, y0, x1, y1]: the UPPER BAND (below the watermark
 *  corner x < 560, y 190-300), never over BEAN's face, hands or the hourglass (the cam pass frames his head + the hourglass BELOW the box:
 *  y > 820 in output pixels). */
export const PROMPT = { f0: 103, f1: 199, box: [250, 385, 1310, 815] as [number, number, number, number], lines: ["CLOSE +", "COVER"], tilt: -4, w: 1440, h: 2560 };
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};

// ---------------- story state (pure functions of (id, t)) ----------------
/** THE BEDROOM before the turn, shots 1 + 3 (ONE function of the global t; local to HOME). The hook pose (frame 0): cover 1 (BOTH palms
 *  clamped over his eyes), grin 1 (a huge squished grin), lean 1 (leaning toward the lens), fizz 1 (the sparkles leaking between his
 *  fingers: fizzPh). THE LOOP: endAt at 1168 == these values at 0.
 *  squish (0..1 he presses harder 10-24), point (0..1 THE POINT at the viewer 86-91, overshoot 90, held, back 104-112), shut (0..1 his eyes
 *  squeezed shut 121-125, held to 207, open 207-212), cover (0..1 the palms over his eyes: 1 in the hook, 0 at 86, up again 143-150, down
 *  207-214), pat (the palms' pat envelope at 151), glass (0..1.1 THE HOURGLASS pop scale beside his head 158-164 in, out 194-200), sand
 *  (0..1 its sand runs 164-194), peek (0..1 two fingers part + ONE eye peeks at the viewer 176-180, held, closes 186-190), stamp (0..1 the
 *  GREY swatch STAMPS onto the stand 201-205; 1 = stuck on, from then on in every shot but 1 + 8), stampHit (the envelope at 205), nod
 *  (0..1 the "told you" nod 210-222), smug (0..1 the "told you" brows 208-226), wide (0..1 his eyes wide open + STILL for THE PORTAL
 *  212-242: his screen-right eye exactly on EYEP_L). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { cover: 0, grin: 0, lean: 0, fizz: 0, squish: 0, point: 0, shut: 0, pat: 0, glass: 0, sand: 0, peek: 0, stamp: 0, stampHit: 0, nod: 0, smug: 0, wide: 0 };
  if (!inHook(id)) return Z;
  if (id === 1) return { ...Z, cover: 1, grin: 1, lean: 1, fizz: 1, squish: pulse(t, T(10), T(5), T(5), T(4)) };
  const cover = keys(f, [[86, 0], [143, 0], [150, 1], [207, 1], [214, 0]])[0];
  return {
    ...Z, cover, grin: 0.4 + 0.6 * ramp(t, T(196), T(8)), fizz: 0.6 * clamp01((cover - 0.5) * 2) * (f < 207 ? 1 : 0), point: keys(f, [[86, 0], [90, 1.08], [92, 1], [104, 1], [112, 0]])[0],
    shut: ramp(t, T(121), T(4)) * (1 - ramp(t, T(207), T(5))), pat: wob(f, 151, 1, 4), glass: keys(f, [[158, 0], [162, 1.1], [164, 1], [194, 1], [200, 0]])[0], sand: clamp01((f - 164) / 30),
    peek: keys(f, [[176, 0], [180, 1], [186, 1], [190, 0]])[0], stamp: keys(f, [[201, 0], [205, 1]])[0], stampHit: wob(f, 205, 1, 4), nod: pulse(t, T(210), T(5), T(2), T(5)),
    smug: pulse(t, T(208), T(6), T(12), T(6)), wide: ramp(t, T(212), T(4)),
  };
};
/** THE EYELID VIEW, shot 2 (local to LIDS): drift (s: the fuzz's slow drift phase), chip (0..1.06 the BLACK chip on its stick slides in from
 *  screen-right 50-62, overshoot 58), spark (0..1 a few faint sparkles twinkle up 66-86), breathe (0..1 the lid rims' slow breathing) */
export const lidsAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { drift: 0, chip: 0, spark: 0, breathe: 0 };
  return { drift: t, chip: keys(f, [[50, 0], [58, 1.06], [62, 1]])[0], spark: ramp(t, T(66), T(8)), breathe: 0.5 - 0.5 * Math.cos(((f - 48) / 38) * Math.PI) };
};
/** INSIDE THE EYE, shot 4 (local to EYE; the retina stadium, the cable, Brain HQ). glow (0..1 the field's faint eigengrau self-glow: on
 *  from 236, never black), twinkle (0..1 the sparse random mitt sparks 284-330; peaks 1 over 306-326 "own light"), tph (s: their phase),
 *  wave (0..1 the mitt wave rolling down the row 380-402: wph = where the crest is, 0..1 along the row), heat (0..1 the heat shimmer drifts
 *  to the hero 440-458, held to 480, fades 480-492), thermo (0..1 the thermometer pops up beside the hero 445-450; tline = its red line
 *  0..1 climbing 447-462, held), warm (0..1 the hero blushes + sweats 452-466: grows, back to 0 by 520), flip (0..1 THE BACKFLIP 464-476),
 *  land (the landing envelope at 476), shrug (0..1 the innocent shrug + look-around 490-516), squeeze (0..1 the anticipation squeeze
 *  528-534), pop (the POP flash envelope at 535), spark (0..1 the fake-light spark ball hovering over his mitt 535-548), zip (0..1 the
 *  spark's trip: mitt -> socket -> up the cable -> into the monitor 548-588: sparkAt), blip (0..1 the dot of light on the monitor 588-610, fading 610-618: (QA-B 10) it stays lit while he yells),
 *  jump (0..1.1 the brain bean jumps up 592-598, lands 604), yell (0..1 "LIGHT!" bubble 594-612), siren (0..1 594-622; sph its turn),
 *  sci (0..1 the scientist walks in from screen-left 612-634), can (0..1 he sets the can on the desk 636-646), roll (0..1 the grey paint
 *  covers the dark monitor 650-700: CUMULATIVE, only grows), label (0..1.1 the "EIGENGRAU" label slap 662-668), labelHit (envelope 665),
 *  own (0..1 the "= OWN GREY" tag 702-708), thumbs (0..1 the brain bean's thumbs-up 712-722, held). */
export const eyeAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { glow: 0, twinkle: 0, tph: 0, wave: 0, wph: 0, heat: 0, thermo: 0, tline: 0, warm: 0, flip: 0, land: 0, shrug: 0, squeeze: 0, pop: 0, spark: 0, zip: 0, blip: 0, jump: 0, yell: 0, siren: 0, sph: 0, sci: 0, can: 0, roll: 0, label: 0, labelHit: 0, own: 0, thumbs: 0 };
  if (id !== 4) return Z;
  return {
    ...Z, glow: 1, twinkle: Math.max(0.35 * pulse(t, T(284), T(8), T(30), T(10)), pulse(t, T(306), T(4), T(14), T(8))), tph: t,
    wave: pulse(t, T(380), T(3), T(16), T(4)), wph: clamp01((f - 380) / 22), heat: pulse(t, T(440), T(18), T(22), T(12)),
    thermo: ramp(t, T(445), T(5)) * (1 - ramp(t, T(516), T(8))), tline: grow(f, 447, 462), warm: grow(f, 452, 466) * (1 - ramp(t, T(505), T(15))),
    flip: smooth((f - 464) / 12), land: wob(f, 476, 1, 4), shrug: pulse(t, T(490), T(6), T(14), T(6)), squeeze: pulse(t, T(528), T(6), T(0), T(2)),
    pop: wob(f, 535, 1, 5), spark: ramp(t, T(535), T(2)) * (f < 548 ? 1 : 0), zip: f >= 548 ? glide((f - 548) / 40) : 0, blip: pulse(t, T(588), T(2), T(20), T(8)),
    jump: keys(f, [[592, 0], [596, 1.1], [598, 1], [604, 0]])[0], yell: popAt(f, 594, 612, 4, 4), siren: ramp(t, T(594), T(3)) * (1 - ramp(t, T(618), T(6))), sph: f >= 594 ? (f - 594) * 0.35 : 0,
    sci: ramp(t, T(612), T(22)), can: ramp(t, T(636), T(10)), roll: grow(f, 650, 700), label: keys(f, [[662, 0], [665, 1.1], [668, 1]])[0], labelHit: wob(f, 665, 1, 4),
    own: keys(f, [[702, 0], [706, 1.1], [708, 1]])[0], thumbs: ramp(t, T(712), T(6)),
  };
};
/** THE TURN + THE SHIRT, shots 5-6 (ONE timeline, global t, seamless at 870; local to HOME): grip (1: both hands ON the curtain edges at
 *  the cut), open (THE BLACKOUT CURTAINS: 0 shut .. 1 yanked open, 1.08 overshoot at 750), sun (0..1 = the look ramp 747-763), dust (0..1
 *  the motes in the new beam 750-764), squint (0..1 he squints, a hand shading his eyes 752-770), face (0 back 3/4 to the camera .. 1 facing
 *  the lens: the turn 758-772), step (0..1 he walks forward into the beam BEANW_L -> BEAN_L 774-794; walk = its step phase), spread (0..1
 *  hands spread in the beam, palms up, 838-850 held to 862), grab (0..1 he lifts the black tee off the stand hook 862-872), shirt (0..1.06
 *  the tee held up IN THE BEAM beside him 872-884), sunTag (0..1 "SHIRT IN SUN" tag 902-908), blacker (0..1.12 the "BLACKER!" arrow stamp
 *  913-918: full size ON 917), blackerHit (envelope 917), darkTag (0..1 "TOTAL DARKNESS" tag on the grey swatch 932-938), point2 (0..1 he points at the
 *  swatch 944-964), realize (0..1 eyes widen, hands rising to his temples 966-983). */
export const turnAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { grip: 0, open: 0, sun: 0, dust: 0, squint: 0, face: 1, step: 1, walk: 0, spread: 0, grab: 0, shirt: 0, sunTag: 0, blacker: 0, blackerHit: 0, darkTag: 0, point2: 0, realize: 0 };
  if (id === 7) return { ...Z, open: 1, sun: 1, dust: 1, shirt: 0, sunTag: 0, darkTag: 1, blacker: 0 };
  if (!inTurn(id)) return Z;
  return {
    ...Z, grip: 1 - ramp(t, T(752), T(6)), open: keys(f, [[745, 0], [750, 1.08], [754, 1]])[0], sun: ramp(t, T(747), T(16)), dust: ramp(t, T(750), T(14)),
    squint: pulse(t, T(752), T(6), T(8), T(4)), face: ramp(t, T(758), T(14)), step: glide((f - 774) / 20), walk: f >= 774 && f < 794 ? (f - 774) / 10 : 0,
    spread: pulse(t, T(838), T(12), T(12), T(6)), grab: ramp(t, T(862), T(10)), shirt: keys(f, [[872, 0], [880, 1.06], [884, 1]])[0],
    sunTag: ramp(t, T(902), T(6)), blacker: keys(f, [[913, 0], [916, 1.12], [918, 1]])[0], blackerHit: wob(f, 917, 1, 4), darkTag: ramp(t, T(932), T(6)),
    point2: pulse(t, T(944), T(6), T(10), T(6)), realize: ramp(t, T(966), T(17)),
  };
};
/** THE PEAK, shot 7 (BEAN close-up in the beam): meme (1 for the whole shot: a STEP at 983; ends on the hard cut 1081, never fades),
 *  temples (1: both hands on his temples), tremble (frame-pair head tremble -1/+1 983-998, 0 after), bulge (0..1 eyes huge), jaw (0..1
 *  dropped 1000-1004, held), lid (THE HEAD LID: 0 shut .. 1 popped up on a hinge at the back of his head; -0.05 anticipation squash 998,
 *  1.15 overshoot 1004, 1 at 1008; floats + wobbles (lidWob) after), boom (the KA-BOOM envelope at 1000), galaxy (0..1 the tiny BLACK HOLE
 *  + its golden ring rise out 1002-1016; gph its swirl phase), confetti (0..1 the star-confetti burst 1000-1020), blink (0..1 a slow deadpan
 *  blink 1026-1032), ring (0..1 the golden ring BLAZES on "next to light" 1043-1058, held). */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 7) return { meme: 0, temples: 0, tremble: 0, bulge: 0, jaw: 0, lid: 0, lidWob: 0, boom: 0, galaxy: 0, gph: 0, confetti: 0, blink: 0, ring: 0 };
  return {
    meme: 1, temples: 1, tremble: f < 998 ? pair(f) : 0, bulge: 0.7 + 0.3 * ramp(t, T(998), T(4)), jaw: ramp(t, T(1000), T(4)),
    lid: keys(f, [[997, 0], [999, -0.05], [1003, 1.6], [1008, 1]])[0], lidWob: f >= 1008 ? 0.06 * Math.sin(((f - 1008) / 73) * Math.PI * 2 * 3) : 0,
    boom: wob(f, 1000, 1, 5), galaxy: ramp(t, T(1000), T(9)), gph: (f - 983) / 30, confetti: f >= 1000 && f < 1020 ? (f - 1000) / 20 : 0,
    blink: pulse(t, T(1026), T(3), T(1), T(3)), ring: ramp(t, T(1043), T(15)),
  };
};
/** FOLLOW + THE LOOP, shot 8 (local to HOME, the dusk bedroom = the hook's set + light): sign (0..1 THE FOLLOW sign in ONE hand: a dip
 *  1081-1083 (anticipation), up 1083-1089 (overshoot 1.06), settle 1093, held), wink (0..1 ONE eye + grin 1124-1130, held to 1134, open
 *  1134-1138), down (0..1 the sign goes STRAIGHT DOWN out of the frame bottom, his hand on its pole 1136-1146: no toss, no swing), palms
 *  (= cover: both palms rise to his eyes: a dip 1142-1146 (anticipation), up 1146-1155 (overshoot 1.05), clamped 1157), pat (envelope 1157),
 *  lean (0..1 1148-1164), fizz (0..1 from 1156), grin 1. THE LOOP rule: at frame 1168 every value equals hookAt at 0 (cover = grin = lean =
 *  fizz = 1, squish 0, the camera C1hook). */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, wink: 0, down: 0, palms: 0, pat: 0, lean: 0, fizz: 0, grin: 1 };
  if (id !== 8) return Z;
  return {
    ...Z, sign: keys(f, [[1081, 0], [1083, -0.08], [1089, 1.06], [1093, 1]])[0], wink: ramp(t, T(1124), T(6)) * (1 - ramp(t, T(1134), T(4))), down: ramp(t, T(1136), T(10)),
    palms: keys(f, [[1142, 0], [1146, -0.1], [1155, 1.05], [1158, 1]])[0], pat: wob(f, 1157, 1, 4), lean: ramp(t, T(1148), T(16)), fizz: ramp(t, T(1156), T(8)),
  };
};

// ---------------- contract points (local to their place) ----------------
/** THE BEDROOM (local to HOME; shots 1, 3, 5-8). The floor at GROUND_Y, the back wall at ROOM_WALL_Z (x -2.2..2.2), a side wall screen-
 *  right at x 2.2. THE WINDOW on the back wall screen-left (WINDOW_L its centre, WINDOW_W x WINDOW_H; top <= 1.95 so the curtain RAIL stays
 *  BELOW the watermark band in C1hook) with THE BLACKOUT CURTAINS (curtainAt: their inner edges = BEAN's hand points 744-752); the LOW SUN
 *  beyond the glass (its beam lands across the floor onto BEAN_L + the stand by 760). The BED screen-right against the back wall (BED_L
 *  its floor centre), the NIGHTSTAND + ONE warm LAMP (LAMP_L = the bulb). BEAN's soles BEAN_L (facing the lens), BEANW_L at the window
 *  (the turn; back 3/4 to the camera). THE PAINT-CHIP STAND screen-right of BEAN (STAND_L its base; CHIP_BLACK_L the BLACK chip, CHIP_GREY_L
 *  the GREY swatch's stamped spot below it, STAND_HOOK_L the hook the black tee hangs from). CAMERA SPACE z > 0.5 EMPTY. The WATERMARK
 *  corner (top-left of every framing) = calm plain wallpaper (no curtain rail, no frame, no shelf, no poster there). */
export const GROUND_Y = 0;
export const ROOM_WALL_Z = -2.0;
export const WINDOW_L: V3 = [-0.6, 1.3, ROOM_WALL_Z + 0.02];
export const WINDOW_W = 1.3, WINDOW_H = 1.25;
export const BEAN_L: V3 = [0, GROUND_Y, 0];
export const BEANW_L: V3 = [-0.6, GROUND_Y, -1.6];
/** BEAN's head centre height (standing) */
export const BEAN_HEAD_Y = 1.34;
export const BED_L: V3 = [1.05, GROUND_Y, -1.3];
export const LAMP_L: V3 = [0.55, 0.78, -1.75];
export const STAND_L: V3 = [0.5, GROUND_Y, -0.15];
export const CHIP_BLACK_L: V3 = [0.5, 1.5, -0.12];
export const CHIP_GREY_L: V3 = [0.5, 1.22, -0.12];
export const CHIP_W = 0.2;
export const STAND_HOOK_L: V3 = [0.62, 1.0, -0.1];
/** THE BLACK TEE held up in the beam (6): the hanger hook's top, in BEAN's RIGHT hand (screen-left of him), the tee hanging below it
 *  (~0.5 m tall): THE SHIRT (screen-left) | BEAN | THE GREY SWATCH on the stand (screen-right) in one still frame (C6shirt). */
// (QA-B 2) held lower (hook top at his ear, the tee over the lower window + sill), in the golden light: the beam's haze shows right round
// it (a tight guard), a hot golden halo + sun rim behind it (lightfx + props); in FRONT of his card plane (his arm passes behind it)
export const SHIRT_UP_L: V3 = [-0.5, 1.42, 0.12];
/** BEAN's screen-right eye (his left eye; local to HOME, BEAN at BEAN_L facing the lens): THE PORTAL's out face. cast draws that eye's
 *  iris centre EXACTLY here (EYEP_D across) whenever hookAt.wide > 0 (212-242): eyes open, still, no blink, no fx over it. */
export const EYEP_L: V3 = [0.085, 1.39, 0.06];
export const EYEP_D = 0.1;
/** THE EYELID VIEW (local to LIDS; shot 2): the camera sits at LIDS_CAM_L looking -z at the concave fuzz dome (LIDS_SCREEN_L its centre,
 *  ~5 m wide so it fills every framing), the lid rims frame the top + bottom edges (sets). The BLACK chip on its stick: CHIP_IN_L (off
 *  frame right) -> CHIP_PARK_L (just right of centre), chip CHIP_W * 2.5 across at that distance (reads >= 12 % of the frame width). */
export const LIDS_CAM_L: V3 = [0, 1.5, 1.6];
export const LIDS_SCREEN_L: V3 = [0, 1.5, -2.5];
export const CHIP_IN_L: V3 = [1.25, 1.2, -0.2];
export const CHIP_PARK_L: V3 = [0.22, 1.42, -0.2];
/** INSIDE THE EYE (local to EYE; shot 4).
 *  THE PUPIL GATE (GATE_L its centre, facing +z, GATE_D = its iris ring's OUTER diameter; its pupil hole PUPIL_FR * GATE_D across, the
 *  same ratio as BEAN's drawn pupil/iris): THE PORTAL's inn face; it must look like BEAN's iris (story EYE_PAL) seen from inside.
 *  THE RETINA STADIUM behind it: the field floor at FIELD_Y over x FIELD_X (half width), z FIELD_Z0 (front) .. FIELD_Z1 (back), curving up
 *  at the far edges like a bowl; rows of tiny LIGHT CATCHERS (instanced, ROD_H tall, ROW_DZ between rows, ROD_DX between beans) facing +z
 *  (the light comes from the gate). THE HERO light catcher's soles HERO_L (front-centre-right, a cast card the same size + design), its
 *  MITT at heroMitt(); the THERMOMETER at THERMO_L; the cable SOCKET in the floor at SOCKET_L.
 *  THE OPTIC CABLE (CABLE_PATH): from the socket along the floor to the stadium's back, then up + back to BRAIN HQ.
 *  BRAIN HQ (its floor at HQ_Y around HQ_L): the big MONITOR (MONITOR_L its centre, MONITOR_W x MONITOR_H, facing +z), the BRAIN BEAN's
 *  soles BRAINB_L (at the monitor, screen-left of it, with the roller), the console + SIREN (SIREN_L), the DESK screen-right (DESK_L its
 *  top centre) with the PAINT CAN at CAN_L, the SCIENTIST's soles SCI_IN_L (off frame left) -> SCI_L. CAMERA SPACE: z > GATE_L z + 0.3 is
 *  the portal corridor (EMPTY); in HQ z > -20.5 EMPTY. */
export const GATE_L: V3 = [0, 1.6, 6.0];
export const GATE_D = 1.6;
export const PUPIL_FR = 0.4;
export const FIELD_Y = 0;
export const FIELD_X = 6, FIELD_Z0 = 4.2, FIELD_Z1 = -7;
export const ROD_H = 0.3, ROW_DZ = 0.42, ROD_DX = 0.24;
export const HERO_L: V3 = [0.36, FIELD_Y, 2.4];
export const THERMO_L: V3 = [0.7, FIELD_Y, 2.45];
export const SOCKET_L: V3 = [0.62, FIELD_Y, 2.1];
export const HQ_Y = 6.0;
export const HQ_L: V3 = [0, HQ_Y, -22.5];
export const MONITOR_L: V3 = [-0.1, HQ_Y + 1.35, -23.6];
export const MONITOR_W = 2.0, MONITOR_H = 1.25;
export const BRAINB_L: V3 = [-0.55, HQ_Y, -22.9];
export const SIREN_L: V3 = [-1.12, HQ_Y + 1.05, -23.3]; // (QA C22) 0.2 m right: fully inside C4hq
export const DESK_L: V3 = [1.05, HQ_Y + 0.72, -22.7];
export const CAN_L: V3 = [1.0, HQ_Y + 0.72, -22.6];
export const SCI_IN_L: V3 = [-2.4, HQ_Y, -22.3];
export const SCI_L: V3 = [0.55, HQ_Y, -22.3];
const He = (x: number, y: number, z: number): V3 => at(EYE, x, y, z);
/** THE OPTIC CABLE (world): socket -> along the floor to the back of the stadium -> up + back -> into the back of the monitor */
export const CABLE_PATH: V3[] = [He(0.62, 0.02, 2.1), He(0.62, 0.02, -7.2), He(0.6, 1.2, -9.5), He(0.4, 4.2, -14.5), He(0.3, 5.72, -20.2), He(0.1, 5.72, -23.4)];
/** the hero's MITT (world): where the spark is born (cast draws the mitt here while standing; during the flip it follows the flip) */
export const heroMitt = (_id: number, _t: number): V3 => He(HERO_L[0] + 0.09, HERO_L[1] + ROD_H * 0.95, HERO_L[2] + 0.03);
/** THE SPARK of fake light (world, shot 4): P, s (its scale: 0 = none), on. Born at the mitt (535), hovers (535-548), then ZIPS (548-588):
 *  mitt -> the socket -> CABLE_PATH -> into the monitor (the blip 588). THE RIDE's camera follows it (the cam pass keeps it in frame). */
export const sparkAt = (id: number, t: number): { P: V3; s: number; on: boolean } => {
  const E = eyeAt(id, t), f = t * FPS, M = heroMitt(id, t);
  if (id !== 4 || f < 535 || f >= 590) return { P: M, s: 0, on: false };
  if (f < 548) return { P: at(M, 0, 0.06 * E.spark, 0), s: E.spark, on: true };
  const u = E.zip, first = 0.06;
  const P = u < first ? lerp3(at(M, 0, 0.06, 0), CABLE_PATH[0], u / first) : along3(CABLE_PATH, (u - first) / (1 - first));
  return { P, s: 1 - 0.4 * ramp(t, T(582), T(6)), on: true };
};
/** THE CURTAINS (world, the bedroom): their two inner edges at mid-height (BEAN's hands are ON them 744-752: cast + sets read this), open
 *  (0 shut: the edges meet at the window centre leaving a thin gold slit; 1 yanked apart to the window's sides). Shut in 1, 3, 8. */
export const curtainAt = (id: number, t: number): { edgeL: V3; edgeR: V3; open: number } => {
  const o = inRoom(id) ? turnAt(id, t).open : 0, W0 = at(HOME, ...WINDOW_L), dx = 0.03 + (WINDOW_W / 2 + 0.05) * o;
  return { edgeL: at(W0, -dx, -0.15, 0.12), edgeR: at(W0, dx, -0.15, 0.12), open: o };
};
/** BEAN's SOLES (world): BEAN_L, except in the turn: at the window BEANW_L (744-774), walking forward into the beam (774-794) */
export const beanSoles = (id: number, t: number): V3 => (id === 5 ? lerp3(at(HOME, ...BEANW_L), at(HOME, ...BEAN_L), turnAt(id, t).step) : at(HOME, ...BEAN_L));
/** BEAN's facing: 0 = back 3/4 to the camera (at the window, 744-758), 1 = facing the lens */
export const beanFace = (id: number, t: number): number => (id === 5 ? turnAt(id, t).face : 1);
/** BEAN's screen-right eye (world) = the portal's out face (shot 3) */
export const beanEye = (_id: number, _t: number): V3 => at(HOME, ...EYEP_L);

/** the shared palettes: BEAN's eye (= the house EYE_PAL) + the copied kits' (BF_PAL, WT_PAL, NC_PAL, SW_PAL compat) + EG_PAL */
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
/** swallow's palette (kept for the copied cast_swb / props_sw kits) */
export const SW_PAL = {
  juice: "#ffa21e", juiceHi: "#ffd27a", juiceDk: "#d8661a", glass: "#e8f6ff", jug: "#f4f0e8", grass: "#7cc04a", grassDk: "#3e8a3a",
  blanket: "#e8404a", blanketB: "#fff4e4", table: "#c8945a", squirrel: "#c8783a", crossPost: "#f4f0e8", crossRed: "#e0242a", crossWhite: "#ffffff",
  lampRed: "#ff2a2a", lampGreen: "#3af06a", air: "#f8f8ff", airDk: "#c8d8f0", airBlue: "#8ab8f0", airPipe: "#7ab8f0", airPipeDk: "#3a7ac8",
  foodPipe: "#ff9a6a", foodPipeDk: "#d8603a", throat: "#f4a8a0", head: "#ffcfa6", headDk: "#e09a78", room: "#fff0d8", tongue: "#ff7a8a",
  trap: "#e88a98", trapDk: "#b85a6a", stopRed: "#e0242a", stopText: "#ffffff", milk: "#fffdf6", milkDk: "#e8e0d0", rock: "#b8a8c8", rockDk: "#7a6a8a",
  duck: "#ffd83a", duckBeak: "#ff8a2a", curtain: "#5a7ad8", curtainDk: "#3a4aa8", wallpaper: "#fff0d8", crib: "#f4ece0", onesie: "#ff8a8a",
  onesieB: "#fff4ea", bottle: "#f0f8ff", teat: "#f0c8a0", shades: "#1a1424", badge: "#ff4a6a", badgeText: "#ffffff", ink: "#241726",
};
/** "Own Grey"'s things. THE TWIST'S COLOUR RULE: shirt (the tee) must RENDER darker than eigen (the GREY swatch / the eyelid fuzz) in
 *  every look: the tee is a near-zero albedo + a tight sun sheen; the swatch + fuzz a mid charcoal grey with a soft self-glow. black =
 *  the paint chip (pure black). */
export const EG_PAL = {
  eigen: "#4a4a56", eigenHi: "#6a6a78", eigenDk: "#33333d", fizz: "#e8e8f4", black: "#050507", shirt: "#060608", shirtSheen: "#3a3428",
  chipCard: "#f4efe4", stand: "#c8a070", curtain: "#2a3466", curtainDk: "#1a2048", slit: "#ffc870", lamp: "#ffc070", lampShade: "#ffe0a8",
  wallpaper: "#a8b8e0", bedsheet: "#f4d0d8", lid: "#f0a0a0", lidDk: "#c06a78", lash: "#241726", iris: "#b8742a",
  rod: "#9aa8ff", rodDk: "#5a64c8", mitt: "#e08a3a", mittDk: "#a85a20", field: "#2a2a48", fieldDk: "#16162c", spark: "#fffbe0", sparkGlow: "#ffe08a",
  heat: "#ff7a3a", thermoRed: "#e0242a", cable: "#5ac8ff", cableDk: "#2a6aa8", hqWall: "#f0c8a0", monitor: "#0a0a10", paint: "#5a5a66",
  roller: "#ffd23a", siren: "#ff3a2a", coat: "#f8f8ff", brain: "#ff9ab8", brainDk: "#d86a8a", canBody: "#c8ccd4", label: "#fff4dc",
  hole: "#020203", ringGold: "#ffc23a", ringHot: "#fff2b0", confetti: "#ffd84a", follow: "#ff4a6a", followText: "#ffffff", ink: "#241726",
};

// ---------------- camera (FIRST PASS: rough; the cam pass frames every shot after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const Ho = (x: number, y: number, z: number): V3 => at(HOME, x, y, z), Hl = (x: number, y: number, z: number): V3 => at(LIDS, x, y, z);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// when 0 close 11 eyes 25 | you 48 (HARD CUT: the eyelid view) dont 52 see 58 black 63 | try 86 (HARD CUT) it 94 | close 121 cover 143
// them 151 | (PAUSE 160-197: STILL) its 197 GREY 205 | your 233 (THE PORTAL 212-250, dissolve 230-242) never 247 true 259 black 266 |
// because 284 own 309 light 314 | your 344 eye 351 full 360 tiny 370 light 380 catchers 387 | sometimes 419 body 447 heat 457 flips 463
// one 473 itself 502 | POP 535 | brain 564 thinks 573 (THE RIDE 548-590) LIGHT 594 | scientists 622 grey 653 EIGENGRAU 665 own 705
// grey 713 | now 744 (HARD CUT, THE TURN) weird 753 part 760 | to 791 real 802 black 809 | you 835 need 840 light 846 | (SEAMLESS 870) a 876
// black 879 shirt 888 sun 902 BLACKER 917 total 934 darkness 945 | BLACK 983 (HARD CUT THE PEAK) exists 1000 next 1043 light 1054 | follow
// 1081 (HARD CUT) facts 1121 | THE LOOP 1132-1168 -> frame 0.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- PORTALS (floaters' technique): a push INTO a round face that continues, across the dissolve, at a matching round face in the next
// place (the same normalised dolly line in each face's own basis: the two faces sit at the SAME screen position + size on every frame of
// the dissolve). One exponential dolly kMid^glide through both sides; the inn side then flies on through the pupil hole (RIDE). ----
type Basis = { r: V3; u: V3; n: V3 };
const FRONT: Basis = { r: [1, 0, 0], u: [0, 1, 0], n: [0, 0, 1] };
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; fm: number; f1: number; kMid: number; fov: number; u0: V3; dir: V3; out: Face; inn: Face };
const facing = (c: V3, from: V3): Basis => { const n = nrm(sub(from, c)), r = nrm(cross([0, 1, 0], n)); return { r, u: cross(n, r), n }; };
const inB = (v: V3, b: Basis): V3 => [dot(v, b.r), dot(v, b.u), dot(v, b.n)];
const ofB = (v: V3, b: Basis): V3 => [v[0] * b.r[0] + v[1] * b.u[0] + v[2] * b.n[0], v[0] * b.r[1] + v[1] * b.u[1] + v[2] * b.n[1], v[0] * b.r[2] + v[1] * b.u[2] + v[2] * b.n[2]];
const mkPortal = (f0: number, fm: number, f1: number, kMid: number, rest: CK, out: Face, inn: Face): Portal => ({
  f0, fm, f1, kMid, fov: rest.fov, out, inn,
  u0: inB([(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w], out.b),
  dir: inB(sub(rest.look, rest.pos), out.b),
});
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side], d = ofB(Q.u0, o.b), v = ofB(Q.dir, o.b);
  const pos: V3 = [o.c[0] + o.w * k * d[0], o.c[1] + o.w * k * d[1], o.c[2] + o.w * k * d[2]];
  return K(f, pos, [pos[0] + v[0], pos[1] + v[1], pos[2] + v[2]], Q.fov);
};
/** an EXPONENTIAL dolly (constant zoom rate, eased in/out) */
const portalK = (Q: Portal, f: number) => Math.pow(Q.kMid, glide((f - Q.f0) / (Q.f1 - Q.f0)));
const EYEP_W = Ho(...EYEP_L), GATE_W = at(EYE, ...GATE_L);
// ---- shot 1: THE HOOK: C1hook (frame 0 + THE LOOP's landing: BEAN ~50 % of the frame height, centred, fully in frame, palms over his
// eyes; the stand screen-right, the curtains + slit behind screen-left, the lamp behind screen-right), the push onto his palms (30-48) ----
const C1hook = (f: number) => K(f, Ho(0.0, 0.92, 3.0), Ho(0.0, 0.88, 0), 46);
const C1hands = (f: number) => K(f, Ho(0.0, 1.4, 0.95), Ho(0.0, 1.4, 0), 40, { vd: -0.05 });
// ---- shot 2: THE EYELID VIEW (a slow drift into the fuzz) ----
const C2lids = (f: number, d = 0) => K(f, Hl(LIDS_CAM_L[0], LIDS_CAM_L[1], LIDS_CAM_L[2] - 0.15 * d), Hl(LIDS_SCREEN_L[0], LIDS_SCREEN_L[1], LIDS_SCREEN_L[2]), 50);
// ---- shot 3: TRY IT: C3try (STILL 86-212; it looks EXACTLY at his screen-right eye = THE PORTAL's rest pose: head + chest + the stand
// screen-right + the hourglass screen-left; his head BELOW the slate band) ----
const C3try = (f: number) => K(f, [EYEP_W[0] + 0.06, EYEP_W[1] + 0.12, EYEP_W[2] + 2.45], EYEP_W, 46);
// (QA B7) the out face is where BEAN's iris is DRAWN: on his card plane (his soles' z), along the C3try ray through EYEP (the cast's head
// carries the projection residual onto that ray). Measured at EYEP itself the drawn iris shrank ~1.5x against the gate as the dolly closed
// in (the card sits 6 cm behind EYEP): the two portal faces showed as a double ring.
const EYEP_CARD: V3 = (() => { const C = C3try(212).pos, k = (C[2] - HOME[2]) / (C[2] - EYEP_W[2]); return [C[0] + (EYEP_W[0] - C[0]) * k, C[1] + (EYEP_W[1] - C[1]) * k, C[2] + (EYEP_W[2] - C[2]) * k]; })();
const PORTAL1 = mkPortal(212, SHOTS[3].a, 250, 0.035, C3try(212), { id: 3, c: EYEP_CARD, w: EYEP_D, b: facing(EYEP_CARD, C3try(212).pos) }, { id: 4, c: GATE_W, w: GATE_D, b: FRONT });
// ---- shot 4: INSIDE THE EYE ----
const C4field = (f: number, d = 0) => K(f, He(1.1 - 0.05 * d, 1.45 - 0.03 * d, 4.7 - 0.06 * d), He(-0.3, -0.12, 0.6), 50);   // the stadium from above-front: rows into the dark, the faint glow
const C4rows = (f: number, d = 0) => K(f, He(1.25 - 0.04 * d, 0.55, 3.75), He(-0.3, 0.26, 1.4), 46);             // low along a row: the mitts, the wave
const C4hero = (f: number, d = 0) => K(f, He(0.5, 0.5, 3.75 - 0.02 * d), He(0.52, 0.22, 2.4), 40);           // the hero + the thermometer + neighbours: the flip + POP (STILL)
const C4hq = (f: number, d = 0) => K(f, He(-0.15, HQ_Y + 1.25, -19.0 - 0.03 * d), He(-0.2, HQ_Y + 1.1, -23.2), 50); // the brain bean + the monitor + the siren: "LIGHT!"
const C4lab = (f: number, d = 0) => K(f, He(0.5, HQ_Y + 1.3, -18.0 - 0.03 * d), He(0.46, HQ_Y + 1.06, -23.0), 50); // + the scientist + the desk + the can ((QA-B 11) tilted up: the frame bottom stays on the floor, off the front lip)
// (QA-B 6 + 7) THE LABEL KEY: pushed in on the scientist + the can (glide 640-660, STILL from 660 through "eigengrau" 665 + "own grey"
// 705-713): EIGENGRAU >= 6 % and "= OWN GREY" >= 4.5 % of the frame height, the scientist screen-left of the label (never over it)
const C4can = (f: number, d = 0) => K(f, He(0.76 - 0.01 * d, HQ_Y + 1.3, -19.2 - 0.02 * d), He(0.75, HQ_Y + 0.98, -22.6), 50);
const RIDE4a: Path = { k: [portalPose(PORTAL1, "inn", PORTAL1.kMid, 250), K(258, He(0, 1.75, 5.5), He(0, 0.6, -0.4), 50), C4field(268)], rest: [false, true] };   // on through the pupil hole: lands for "true black"
const RIDE4b: Path = { k: [C4hero(548, 1), K(560, He(1.0, 1.95, 1.3), He(0.62, 0.2, -5.0), 50), K(572, He(1.4, 3.0, -9.0), He(0.5, 4.6, -15.0), 52), K(582, He(0.8, HQ_Y + 1.9, -17.2), He(0.1, HQ_Y + 1.3, -22.8), 48), C4hq(590)], rest: [true, true] }; // THE RIDE: the spark up the optic cable to Brain HQ
// ---- shot 5-6: THE TURN (a STILL frame: the window + both curtains + BEAN's hands + the beam), the glide forward (774-796) with him, the
// glide to the shirt (854-874, held) ----
// (QA-B 1) pitched up (look y 0.62 -> 0.84): the curtain RAIL sits well below the watermark band (y >= 330 px at 2K) on every frame
const C5turn = (f: number, d = 0) => K(f, Ho(-0.22, 1.45, 2.55 - 0.02 * d), Ho(-0.4, 0.84, -1.5), 50);
const C5mid = (f: number, d = 0) => K(f, Ho(0.15, 1.2, 3.0 - 0.03 * d), Ho(0.1, 1.05, 0), 46);
const C6shirt = (f: number, d = 0) => K(f, Ho(-0.04, 1.2, 3.75 - 0.03 * d), Ho(-0.04, 1.1, -0.1), 46);   // the tee (screen-left, in the beam) | BEAN | the stand's GREY swatch (screen-right)
// ---- shot 7: THE PEAK (BEAN's head BIG (>= 40 % of the frame height) + headroom above for the lid + the black hole) ----
const C7meme = (f: number, d = 0) => K(f, Ho(0.0, 1.44, 2.15 - 0.02 * d), Ho(0.0, 1.44, 0), 40);
// ---- shot 8: FOLLOW (BEAN whole with the FOLLOW sign) + THE LOOP (the glide back to C1hook 1132-1168) ----
const C8follow = (f: number, d = 0) => K(f, Ho(0.2, 1.12, 3.4 - 0.04 * d), Ho(0.12, 1.02, 0), 46);
const C3k: CK[] = [C3try(86), C3try(212)];
const C56: CK[] = [C5turn(744), C5turn(774, 1), C5mid(796), C5mid(854, 1), C6shirt(874), C6shirt(983, 1)];
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(30), C1hands(48)],
  2: [C2lids(48), C2lids(86, 1)],
  3: C3k,
  4: [C4field(268), C4field(330, 1), C4rows(352), C4rows(408, 1), C4hero(428), C4hero(548, 1), C4hq(590), C4hq(612, 1), C4lab(634), C4lab(640, 0.2), C4can(660), C4can(744, 1)],
  5: C56,
  6: C56,
  7: [C7meme(983), C7meme(1081, 1)],
  8: [C8follow(1081), C8follow(1132, 1), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = { 4: [RIDE4a, RIDE4b] };
const PORTALS: Portal[] = [PORTAL1];
/** camera shakes: [frame, amplitude] (the stamp, POP, LIGHT!, THE PEAK's KA-BOOM). NEVER in the pause (160-197). */
const KICKS: [number, number][] = [[BEAT.grey, 0.004], [BEAT.pop, 0.008], [BEAT.light3, 0.008], [BEAT.exists, 0.012]];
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
  const R = PORTALS.find((r) => (r.out.id === id && f > r.f0) || (r.inn.id === id && f < r.f1));
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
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
/** THE PORTAL spans (cast keeps BEAN's eye open + still on EYEP_L over [f0 - 16, f1]; fx keeps every card off it) */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = PORTALS.map((p) => ({ f0: p.f0, fm: p.fm, f1: p.f1, out: p.out.id, inn: p.inn.id }));
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends (1167 == 0)
const DOFK: [number, number][] = [[0, 0.15], [47, 0.15], [48, 0.05], [85, 0.05], [86, 0.15], [235, 0.15], [236, 0.08], [743, 0.08], [744, 0.15], [982, 0.15], [983, 0.2], [1080, 0.2], [1081, 0.15], [TOTAL, 0.15]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
