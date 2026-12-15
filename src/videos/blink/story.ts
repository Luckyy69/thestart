// "Blink Blackout" (YOU GO BLIND ALL DAY: you go blind about fifteen times a minute, every time you blink; each blink is a tiny blackout, and
// summed up your eyes are closed about TEN PERCENT of the day. THE TWIST: you never notice, because your brain DELETES the blackouts and
// STITCHES the picture back together): Bean Stories short, timed to ~/blink-short/voice/words.json (60 words, the last word "facts." ends
// 22.44 s = frame 673; voice.wav 22.63 s; a 0.8 s pause is already in the voice before "Now the weird part" ("dark." ends 357 -> "Now" 407)).
// TOTAL 709 frames (23.633 s) = the voice + a ~1.2 s loop tail (the FOLLOW sign POOFs, BEAN's hands fly back up to the startled "whoa", a
// heavy lid starts to drop over one eye = frame 0). The mix is exactly MIX_SAMPLES = 1134400 samples at 48 kHz.
// THE FACT (SCRIPT.md): adults blink ~15-20 times a minute at rest (Bentivoglio et al., Movement Disorders 1997); each blink lasts ~100-400 ms
// and the visual system is suppressed during it (Volkmann, Riggs & Moore, "Eyeblinks and visual suppression", Science 1980); summed, the eyes
// are closed for roughly 10 % of waking time (common estimate); the brain suppresses the blink's dark gap and keeps the scene continuous, so
// blinks go unnoticed (Bristow, Haynes, Sylvester, Frith & Rees, "Blinking suppresses the neural response to unchanging retinal stimulation",
// Current Biology 2005).
//
// ===================== THE CHANNEL UPDATE (user-approved standard; eleventh use, after "Song Chills") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Blink.tsx exactly like chills): "YOU GO / BLIND ALL / DAY" ("DAY" yellow),
//   white with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band (HOOK_TOP 0.125
//   -> its bottom edge ~HOOK_BOTTOM 0.345 of the frame height), eases out by HOOK_OUT 75, the key word punches on "blind" 11 (HOOK_PULSE).
//   FRAME 0's composition leaves room for it: BEAN's face (his eyes, the heavy lid, the BLINK burst by his eye) sits BELOW HOOK_CLEAR_Y 0.37
//   in C1hook from 0 to 75; nothing important (a face, the sun, a bright sign) under the letters. Captions OFF 0-50 (CAP_OFF).
// 2 SHORT: 23.6 s, 4 shots, 3 hard cuts (175, 407, 620), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You go blind about fifteen times a minute. Every time you blink."), ONE explanation ("Each blink is a
//   tiny blackout. Add them all up, and your eyes spend about ten percent of the day... closed. In the dark.": THE EYELID SHUTTERS close over
//   the whole frame; a big CLICKER counter in BEAN's hand rolls up to 15; a "BLACKOUT" sign; THE DAY CLOCK (a big pie-chart sign on the
//   promenade) grows a navy 10 % slice, BEAN dozes off beside it, the slice turns into a night sky with a moon), ONE twist ("Now the weird
//   part. You never notice.": INSIDE HIS HEAD, THE EDITING ROOM (an old cinema-style cutting room): the projector lamp switches on; the cinema
//   screen plays what his eyes see; on the editor's light-box lies the film strip, every blink a navy frame), the peak ("Your brain deletes
//   the blackouts and stitches the picture back together.": the EDITOR snips the navy frames out with cute round safety scissors, they drop
//   into the "DELETED" bin, he tapes the strip back together, "NO BLINKS"; on the screen BEAN's reflection in a hand mirror: THE MEME), the
//   follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("blind" 11, "fifteen" 26, "blink" 85, "blackout" 138, "ten percent"
//   239-245, "closed" 303, "dark" 346, "never notice" 460-467, "deletes" 523, "stitches" 556, "together" 586, "Follow" 620): glides >= 18
//   frames, eased, never a whip, never through a wall / prop / character + 3 HARD CUTS (175 "Add" THE DAY CLOCK on the promenade; 407 "Now"
//   INTO HIS HEAD: THE EDITING ROOM; 620 "Follow" back on THE PROMENADE) + THE LOOP (708 flows into 0: C4follow glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE PROMENADE "golden" (shots 1, 2, 4 = THE LOOP: a sunny seaside promenade at golden
//   hour: the LOW sun over the sea (PROM_SUN_BEARING / EL): warm rims, long shadows, blue shade, sea haze + sparkle on the water; THE SUN DISC
//   in frame in C2clock, low over the sea (never behind the hook letters, never in the watermark corner, never behind a face or a label)) ->
//   **THE TURN "Now the weird part" (407, C3room STILL): THE EDITING ROOM inside his skull, dim ("editdark": a faint warm glow through two
//   small round eye windows high on the back wall, the low sun outside) -> THE PROJECTOR LAMP SWITCHES ON (407-415, "projector"): the lamp
//   housing blazes, a SOFT warm beam glow fans to the screen (feathered: NO hard shaft lines), the screen lights up, warm pools on the desk.
//   Cause (the lamp) and effect (the light) in ONE frame** -> "golden" (620-709 = frame 0: THE LOOP).
// 4 FACES one feeling per line (shocked mid-blink / counting / blink / "blackout!" proud / presenting the clock / dozing / waking to the night //
//   the editor: busy -> sly -> snip -> tape -> proud, then a sneaky wink // THE MEME // proud FOLLOW -> the startled loop face). THE MEME ONLY
//   at the peak (508-619): "THE STARING CONTEST" (memeAt), seen on the editing room's cinema screen = what BEAN sees in his hand mirror (his
//   reflection, the mirror's oval filling the screen): 508-584 he tries to CATCH HIMSELF BLINKING: cheeks PUFFED (holding his breath), lips
//   pressed into a tiny wobbly pout, brows pushed up + QUIVERING, eyes round and fixed with the lids TREMBLING (cute cartoon eyes, normal
//   size: never bulging, never veiny), a sweat bead sliding down his temple; he never sees a blink (the editor cuts every one out);
//   588-619 "THE SUSPICIOUS SQUINT": he narrows ONE eye (the lower lid up, the brow down), the other stays round, mouth pursed to ONE side,
//   one cheek still puffed, head tilted, a slow suspicious "hmm"; meanwhile the editor at the desk gives the lens a SNEAKY WINK (604-612).
//   New: no earlier short used it (stare = the stare-down: BOTH eyes slits + a cocked brow + a lean-IN; chills = the secondhand cringe: one eye
//   SHUT + a clenched grimace; itch = the deadpan slow clap: half-lidded; float = a forced grin + a twitch; mirror = the spliced face; alarm =
//   bed-head reboot; name = the buffering stare; six = the side-eye; pulse = the nope; eigengrau = the deadpan blink; swallow = sunglasses;
//   nose = cross-eyes; jaw drops / hands on cheeks / bulging eyes / heart eyes / rage / tomato red all taken): NOT a lean-in, NOT both eyes
//   slits, NOT a grimace, NOT half-lidded, NOT bulging, NOT a jaw drop, NOT a wink by BEAN (the wink is the EDITOR's).
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; here a LONG-SLEEVED sky-blue + white striped
// breton top (both sleeves to the wrist, cuffs), rolled-up navy chinos, red canvas sneakers; STANDING on the promenade); THE EDITOR (shot 3:
// a small friendly older bean: a green eyeshade visor, round glasses, a cosy mustard cardigan over a white shirt (long sleeves), WHITE
// COTTON GLOVES (film handlers' gloves: no bare hands), a grey moustache; he STANDS behind his tall light-box desk, its top at his CHEST);
// BEAN's REFLECTION (shot 3, on the cinema screen: his head + shoulders inside an oval hand-mirror rim, BIG). No logos, brands, real people or
// platform UI. The FOLLOW sign is the generic pink pill on a pole.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright middle finger; blends + flips included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Points
// (none planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder height. Every hand is OPEN (the startled
// "whoa": flat open palms at CHEST height), a GRIP (the CLICKER at shoulder height, the BLACKOUT + FOLLOW sign poles at CHEST height, the
// round SAFETY SCISSORS + the TAPE ROLL at the editor's chest height on the desk top), a PRESS (the clicker button under his thumb; the
// editor's flat palm smoothing the tape), a PRESENT (BEAN's flat open palm toward the day clock at chest height) or a REST. Arms SHORT and
// BENT, with SLEEVES or gloves (clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm; no long tan arm curves). Hands NEVER pass in
// front of anyone's lower belly, hips or crotch; transitions travel at CHEST HEIGHT or above; NO hands in laps. NOTHING stick- or knob-shaped
// is ever held or gripped at belly / hip height (the sign poles are gripped at CHEST height; the scissors are cute ROUND-HANDLED SAFETY
// SCISSORS with ROUNDED tips, held at CHEST height over the desk, blades pointing DOWN at the strip, never at anyone; NO levers, NO handles,
// NO cranks: the projector switches on by itself / a round chest-height push button). No character directly behind another's hips (the
// editor's hips are hidden by the desk front). No tube / worm fx (film strips are FLAT with square sprocket holes, lying flat on the desk or
// held flat at chest height; the falling snipped frames are flat squares). No tongue anywhere. No nose-picking. Eyes stay CUTE CARTOON EYES
// (never bloodshot, veiny, pin-pupil or realistic; NO eyeball close-ups with anatomy; eyelids are simple cartoon lids with a few lashes).
// BLACKOUTS are NEVER full-black frames: a blink blackout = THE EYELID SHUTTERS (cartoon lids, top + bottom, deep navy with a few lashes on
// their edges) closing to cover ~88 % of the frame for 3-5 frames, then reopening (shutterAt); the hook text + captions + watermark stay
// readable ON TOP. Arms never cross faces. Faces are never cropped. Signs have poles (the BLACKOUT sign, the DAY CLOCK, FOLLOW). Labels >= 6 %
// of the frame height and READABLE ON their key word ("15" 50, "BLACKOUT" 138, "10%" 239-261, "DELETED" 536, "NO BLINKS" 586, FOLLOW 620):
// labels + signs are SETTLED (no scaling, no motion) on the key-word frame. No partial words at the frame edges. Slates / labels appear only
// after the camera LANDS, never over a face. No characters entering half-cropped on holds.
// Watermark + captions + the hook text on (Blink.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines
// (the projector beam, the eye-window beams are FEATHERED glows). No floating box sets (the promenade reaches the sea horizon; THE EDITING
// ROOM is a closed room whose eye windows show a world outside). Every set has a VISIBLE light source (THE SUN DISC in C2clock; the eye
// windows' low sun + THE PROJECTOR LAMP in the editing room).
// World units metres. PLACES (separate world offsets):
//   PROM (0,0,0)        THE PROMENADE (shots 1, 2, 4 = THE LOOP): a sunny seaside promenade at golden hour: BEAN standing at the origin facing
//                       +z (the lens), a painted iron RAILING behind him, the beach + the sea + the sun beyond it (-z), lamp posts, beach huts,
//                       bunting; THE DAY CLOCK sign planted beside him (screen-left in shot 1's view; shot 2 frames it with the sun + the sea).
//   EDIT (1000,0,0)     THE EDITING ROOM (shot 3): an old cinema-style cutting room inside his skull: THE CINEMA SCREEN on the back wall between
//                       velvet curtains (his view plays on it), an "EDITING ROOM" marquee plate above it, two small round EYE WINDOWS high in
//                       the back wall corners, THE PROJECTOR on a tall stand (screen-right, foreground) aimed at the screen, THE EDITOR's tall
//                       LIGHT-BOX DESK (the film strip lying flat on its glowing top) and THE "DELETED" BIN beside it.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 709;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1134400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const PROM: V3 = [0, 0, 0];
export const EDIT: V3 = [1000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = PROM;
export const STOP: V3 = PROM;
export const PLAZA: V3 = PROM;
export const ROOF: V3 = PROM;

/** THE HOOK TEXT (lead overlay, Blink.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3 lines at
 *  HOOK_SIZE px @1080). BEAN's face (eyes, the heavy lid), the BLINK burst and the CLICKER must sit below HOOK_CLEAR_Y in C1hook while it
 *  shows (cast + fx + the cam pass check it). The key word punches on "blind" (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["YOU GO", "BLIND ALL", "*DAY*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.345, HOOK_CLEAR_Y = 0.37, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [11];
/** THE PAUSE (frames, [a, b)): the silence after "...In the dark." (ends 357) before "Now the weird part" (407). THE PROMENADE keeps moving
 *  in it (the night slice's stars twinkle, BEAN blinks awake at the moon, the sea sparkles), then HARD CUT 407 into THE TURN. CAP_OFF =
 *  captions hidden 0-50 (the hook text is up; "You go blind about fifteen times a minute." ends 61). */
export const PAUSE: [number, number] = [357, 407];
export const CAP_OFF: [number, number] = [0, 50];
/** THE LOOP grid: 709 frames = 8 x 88.625 EXACTLY. LOOP_N = 8 whole idle cycles per loop (CYC_P = 88.625 frames = 2.954 s: breathing, the
 *  bunting flutter, the sea sparkle, motes). Every periodic idle in a looping shot (1, 2, 4) is written as cyc(f, k) (k whole) or is still at 0
 *  and 709. The AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 22.156 frames = 81.24 BPM, 32 beats per loop = exactly 35450 samples per
 *  beat; frame 0 = a downbeat). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE PROMENADE (golden; C1hook STILL 0-60 -> glide 60-80 -> C1face STILL 80-175) ----
  you: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: BEAN on the seaside promenade at golden hour, BIG, centred, fully in frame
                  //   (head to sneakers), face below the hook text, MID-BLINK: his LEFT eye (screen-right) half-closed by a HEAVY cartoon lid
                  //   (blinkAt.l 0.55, a few lashes), his RIGHT eye WIDE + shocked (round, brows up), mouth a small shocked "o", both hands up
                  //   in a startled "whoa" (flat open palms at CHEST height, elbows bent: hookAt.whoa); a big comic BLINK BURST (a white-yellow
                  //   starburst + speed ticks, NO text) beside his half-closed eye, never over his face (hookAt.burst). Motion from frame 1
                  //   (the lid lifts, the burst fades, breathing: loop-safe)
  blind: 11,      // "You go BLIND": ON 11 THE EYELID SHUTTERS close over the frame (shutterAt: 9-14, ~88 % covered at 11-12, deep navy with
                  //   lashes) + BEAN's own lids close (blinkAt); "DAY" punches in the hook (on top of the shutters)
  fifteen: 26,    // "about FIFTEEN TIMES A MINUTE." his LEFT hand has taken a big round CLICKER counter (pops into his hand 18-24, held up
  minute: 50,     //   beside his head SCREEN-RIGHT at shoulder height); his thumb clicks it and the digits ROLL 1 -> 15 (26-50, clickerAt.n) with
                  //   a tick each; "15" SETTLED ON 50 (>= 6 %); he glances at it, impressed
  blink: 85,      // (glide 60-80 -> C1face: waist-up) "Every time you BLINK.": ON 85 THE SHUTTERS again (83-88) + his lids; the clicker shrinks
                  //   away in his hand (96-104)
  tiny: 128,      // "Each blink is a TINY BLACKOUT.": ON "tiny" 128 THE SHUTTERS (126-131); as they reopen a little "BLACKOUT" sign pops up on
  blackout: 138,  //   its pole in his LEFT fist (pole at CHEST height, the board beside his head SCREEN-RIGHT: blackoutAt.sign, SETTLED ON 138,
                  //   >= 6 %), a proud "ta-da" face; the sign POOFs 166-174 -> HARD CUT 175
  // ---- shot 2 THE DAY CLOCK (HARD CUT 175 "Add"; C2clock STILL 175-407; "golden") ----
  add: 175,       // "ADD them all up, and your eyes spend about TEN PERCENT of the DAY..." the promenade from the other side: the sea + THE SUN
  ten: 239,       //   DISC low over the water; THE DAY CLOCK (a big round pie-chart sign on a pole: a sunny day face) beside BEAN; he PRESENTS
  percent: 245,   //   it (his RIGHT flat palm toward it at chest height, 228-275); a navy SLICE sweeps open 228-239 to 10 % (dayAt.slice) + the
  day: 261,       //   label "10%" SETTLED ON 239 (>= 6 %), held through "day" 261
  closed: 303,    // "...CLOSED." BEAN's eyes droop SHUT (296-303), a sleepy head-nod, a soft smile (sleepAt.closed)
  dark: 346,      // "In the DARK." the navy slice turns into a NIGHT SKY: a crescent MOON + tiny stars inside it (dayAt.night, settled ON 346);
                  //   THE PAUSE 357-407: the stars twinkle, BEAN peeks one eye open at the moon (356-364), then both, blinking -> HARD CUT 407
  // ---- shot 3 THE EDITING ROOM (HARD CUT 407 "Now"; C3room STILL 407-486 -> glide 486-504 -> C3desk STILL 504-620; "editdark" ->
  //      "projector" 407-415) ----
  now: 407,       // "NOW the weird part.": INSIDE HIS HEAD: THE EDITING ROOM: THE PROJECTOR LAMP SWITCHES ON (projAt.lamp 407-415: the housing
  weird: 417,     //   blazes, a soft warm beam glow fans to the screen, the reels turn), the CINEMA SCREEN lights up with his view (the promenade
                  //   at sunset); THE EDITOR at his light-box desk looks up
  you3: 454,      // "You NEVER NOTICE.": the screen shows BEAN raising a hand mirror (his reflection fills the screen: screenAt.mirror 446-458);
  never: 460,     //   on the light-box the FILM STRIP (flat, sprocket holes) shows every blink as a NAVY frame (filmAt.dark); the editor gives the
  notice: 467,    //   lens a sly little smile + a shrug (editorAt.sly 458-480)
  your2: 508,     // (glide 486-504 -> C3desk: the desk + the strip + the bin big, the screen above) "Your brain DELETES (523) the blackouts":
  deletes: 523,   //   THE MEME starts on the screen (508); the editor lifts the round SAFETY SCISSORS at chest height (514-521) and SNIPS ON 523
  blackouts: 536, //   (filmAt.snip): the navy frames come free + drop into the "DELETED" bin (524-536, a bonk ON 536, "DELETED" >= 6 %)
  stitches: 556,  // "and STITCHES the picture back TOGETHER.": the strip closes up (552-566), the editor tapes the joint (editorAt.tape 556-582:
  together: 586,  //   the round tape roll at chest height), pats it flat; "NO BLINKS" stamp SETTLED ON 586 (filmAt.stamp, >= 6 %, at the screen's
                  //   lower-right corner, never over the reflection's face); the screen plays smooth (a soft shine sweep 586-598); THE MEME's
                  //   suspicious squint 588-619; the editor's SNEAKY WINK at the lens 604-612 -> HARD CUT 620
  // ---- shot 4 FOLLOW + THE LOOP (HARD CUT 620 "Follow"; C4follow STILL 620-676 -> glide 676-698 -> C1hook STILL 698-709) ----
  follow: 620,    // "FOLLOW for more weird body FACTS.": back on the promenade, the FOLLOW sign up in BEAN's LEFT fist (pops 621-627: the pole at
  facts: 660,     //   chest height, the board beside his head SCREEN-RIGHT), a proud grin, a smug little nod (640-660)
  loop: 676,      // THE LOOP: the sign POOFs (676-684: the WHOLE sign + pole shrink uniformly), his hands fly back up to the startled "whoa"
                  //   (684-700), the camera glides back to C1hook (676-698), the shocked face returns (696-709) and the heavy lid drops over his
                  //   LEFT eye (702-709) + the BLINK burst springs (703-709) = frame 0
  end: 709,
} as const;

export type Look = "golden" | "editdark" | "projector";
export type Place = "prom" | "edit";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 175, look: "golden", place: "prom", light: "golden" },      // THE PROMENADE: "You go blind ... a tiny blackout." (0-155)
  { id: 2, a: 175, b: 407, look: "golden", place: "prom", light: "golden" },    // THE DAY CLOCK (HARD CUT): "Add them all up ... In the dark." (175-357) + THE PAUSE
  { id: 3, a: 407, b: 620, look: "editdark", place: "edit", light: "golden" },  // THE EDITING ROOM (HARD CUT): "Now the weird part ... back together." (407-601); editdark -> projector 407-415
  { id: 4, a: 620, b: 709, look: "golden", place: "prom", light: "golden" },    // FOLLOW + THE LOOP (HARD CUT): "Follow for more weird body facts." (620-673)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained): shot 3 is "editdark"
 *  at 407 and "projector" from 415 on. */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["editdark", "projector", 407, 415, "edit"],   // THE TURN "Now the weird part": the projector lamp switches on
];
/** shots that share another shot's (frozen) sun: every promenade shot uses the hook's (one world bearing; THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 4: 1 };
export const CUTS = [175, 407, 620];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (4) share the hook camera; THE LOOP: endAt at 709 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 4;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every promenade shot (1, 2, 4) */
export const inProm = (id: number) => inPlace(id, "prom");
/** the editing-room shot (3) */
export const inEdit = (id: number) => inPlace(id, "edit");
/** (kit compat) */
export const inStop = inProm;
export const inPark = inProm;
export const inPlaza = inProm;
export const inRoof = inProm;
/** which 3D layer Blink.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];
// ---------------- story state helpers ----------------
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
const k1 = (f: number, K: number[][]) => keys(f, K)[0];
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
/** a damped SPRING (boing): 0 before f0, then overshoots + settles to 1 (k = the bounce frequency per frame, d = the decay in frames) */
export const spring = (f: number, f0: number, k = 0.55, d = 5) => (f < f0 ? 0 : 1 - Math.exp(-(f - f0) / d) * Math.cos((f - f0) * k));
/** CUMULATIVE ramp (QA lesson: cumulative effects only ever GROW, never flicker back): a monotonic smooth climb f0 -> f1 */
export const grow = (f: number, f0: number, f1: number) => smooth((f - f0) / (f1 - f0));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 88.625 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's slow pulse): phase 0..1 inside the current beat (0 = ON the beat; 4 beats per cycle, 32 per loop: loop-safe) +
 *  the beat index 0..31 */
export const beatPh = (f: number) => cyc(f, 4);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 4) / TOTAL);
/** (kit compat) glint / rub phases */
export const GLINT_P = CYC_P;
export const glintPh = (f: number) => cyc(f);
export const RUB_P = 16;
export const rubAt = (f: number, f0: number) => (f < f0 ? 0 : smooth((f - f0) / 4) * Math.sin(((f - f0) / RUB_P) * Math.PI * 2));
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a STAMP slam scale at f (0 before f0): it lands FROM 1.35 (big, falling toward the paper) to 1 in 3 frames with a tiny squash, held */
export const slamAt = (f: number, f0: number) => (f < f0 - 2 ? 0 : keys(f, [[f0 - 2, 1.35], [f0, 0.96], [f0 + 2, 1.02], [f0 + 4, 1]])[0]);
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a SCRATCH stroke: -1..1 fast back-and-forth of the scratching fingertips (period `p` frames), 0 outside [f0, f1) with soft ends */
export const strokeAt = (f: number, f0: number, f1: number, p = 5) =>
  f < f0 || f >= f1 ? 0 : Math.sin(((f - f0) / p) * Math.PI * 2) * smooth((f - f0) / 3) * smooth((f1 - f) / 3);
// ---------------- BEAN's BODY CONTRACT (the buzz / name / itch / chills BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (cast_rl_limb rlArm + cast_tn_hand: one renderer, one
 *  sleeve, one skin tone, one ink weight, one finger-level hand set; the forearm ALWAYS drawn from the sleeve to the hand). Every other
 *  character uses the SAME limb design (their own sleeves). */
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
 *  (index FING_M, middle MID_M, FING_W wide, nails) + a thumb. HAND LAW (CHANNEL SAFETY, the highest priority): NO pose may read as an obscene
 *  gesture in ANY frame (blends, twists and flips included): NEVER a lone upright MIDDLE finger, no "rock horns", no palm-in "V", no fist with
 *  the middle knuckle raised. NO POINT is planned in this short; if one is ever added it is cast_tn_hand "point" (the INDEX straight, middle +
 *  ring + little CURLED, the THUMB visible along the side), the hand in 3/4, at chest / shoulder height. A PRESS = a FLAT palm, all four fingers
 *  TOGETHER, on a chest-height button cap. Every hand is OPEN, a GRIP, a PRESS, a SALUTE / SHADE (flat at the brow) or a REST, blended PER
 *  JOINT (all curls together). NO hand at the crotch, lap or hip-front; every grip at CHEST height or above. Every twist through edge-on goes
 *  through cast.ts `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions: no flips).
 *  Arms never tangle or cross a face (BEAN, frame 0: both hands up in the startled "whoa", flat open palms at CHEST height, beside his
 *  body, never over his face; the CLICKER in his LEFT hand at shoulder height beside his head SCREEN-RIGHT; the BLACKOUT + FOLLOW poles in his
 *  LEFT fist at chest height, the boards SCREEN-RIGHT; THE EDITOR's gloves on the desk top at his chest). */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** his red NOSE ball; NOSE_D its diameter (CLOWN_D: kit compat) */
export const NOSE_D = 0.085, CLOWN_D = 0.095;
/** (kit compat: cast_rl_bean) the ruler's peek-window size; unused in this short */
export const CHEST_WIN_D = 0.2;

/** a STAMP that is SETTLED before its key word (QA lesson: no scaling / motion ON the key-word frame): it lands FROM 1.35 at f0 - 7 to 0.96
 *  at f0 - 5, a tiny squash, and holds exactly 1 from f0 - 1 (0 before f0 - 7) */
export const stampAt = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE PROMENADE (local to PROM; shots 1, 2, 4). A sunny seaside promenade at golden hour (paving top GROUND_Y: warm sandstone flags). BEAN
 *  STANDS at BEAN_L (his soles; facing +z = the lens; BEAN_YAW 0), his head at ~BEAN_HEAD (cast draws it exactly). A painted iron RAILING
 *  runs behind him at RAIL_Z (RAIL_H tall, from PROM_X0 to PROM_X1); beyond it the promenade wall drops to the BEACH (sand at BEACH_Y), then
 *  the SEA from SEA_Z0 to the horizon, the low sun over it at PROM_SUN_BEARING / EL (to the -z / -x side: out of frame in C1hook + C1face +
 *  C4follow (never behind the hook letters, never in the watermark corner); THE SUN DISC sits low over the sea in C2clock). Lamp posts at
 *  PROM_LAMPS (PROM_LAMP_H). THE DAY CLOCK (shot 2): a big ROUND pie-chart sign on a pole planted on the promenade, its face centre at CLOCK_C
 *  (radius CLOCK_R, turned CLOCK_YAW about y toward the C2clock camera), OUT of frame in shots 1 + 4 (screen-left, beyond C1hook's edge). */
export const BEAN_L: V3 = [0, GROUND_Y, 0], BEAN_YAW = 0;
export const BEAN_HEAD: V3 = [0, 1.32, 0.02];
export const RAIL_Z = -1.4, RAIL_H = 1.0, PROM_X0 = -8, PROM_X1 = 8;
export const BEACH_Y = -1.8, SEA_Z0 = -9;
export const PROM_LAMPS: V3[] = [[-2.7, GROUND_Y, -1.2], [2.9, GROUND_Y, -1.2]], PROM_LAMP_H = 3.2;
export const CLOCK_C: V3 = [-1.0, 2.0, -0.5], CLOCK_R = 0.6, CLOCK_YAW = 0.65;
export const PROM_SUN_BEARING = 248, PROM_SUN_EL = 6;

/** THE EDITING ROOM (local to EDIT; shot 3): an old cinema-style cutting room inside his skull (floor GROUND_Y, x ED_X0..ED_X1, back wall
 *  ED_BACK_Z, front wall ED_FRONT_Z behind every camera, ceiling ED_CEIL: dark wood panelling, a deep red carpet, brass trim; cute, never
 *  anatomical). Two small round EYE WINDOWS high in the back wall corners (EYE_WIN_C, EYE_WIN_D: brass rims, open glass: outside the golden sky
 *  + the low sun at ED_SUN_BEARING / EL = a visible source). THE CINEMA SCREEN on the back wall (SCREEN_C its face centre, SCREEN_W x
 *  SCREEN_H; velvet curtains either side; it plays what his eyes see: the promenade at sunset, then from 446-458 his REFLECTION in a hand
 *  mirror: the oval mirror rim MIRROR_RX x MIRROR_RY round SCREEN_C, BEAN's head centre at REFL_HEAD, REFL_SC = the reflection's size relative to the real
 *  BEAN (2.2 x: his head ~1 m wide, whole inside the oval)); the "EDITING ROOM" marquee plate
 *  above it at EDIT_SIGN_C (EDIT_SIGN_W x EDIT_SIGN_H). THE PROJECTOR on a tall stand screen-right in the foreground (PROJ_C its body centre,
 *  PROJ_LENS its lens, aimed at SCREEN_C; two reels on top; the lamp housing blazes at 407). THE EDITOR's tall LIGHT-BOX DESK (DESK_C its
 *  foot-print centre, DESK_W x DESK_D, its glowing glass top at DESK_Y = the editor's CHEST height; its solid front panel hides his hips) with
 *  THE FILM STRIP lying flat on it (STRIP_C its centre, STRIP_L long along x, STRIP_W wide, STRIP_N frames, the blink frames DARK_IDX navy).
 *  THE EDITOR stands behind the desk at EDITOR_L (EDITOR_SC), facing +z. THE "DELETED" BIN beside the desk (BIN_C its foot centre, BIN_R,
 *  BIN_H; the plate "DELETED" on its front). THE "NO BLINKS" STAMP lands on the screen's lower-right corner at STAMP_C (STAMP_W x STAMP_H),
 *  never over the reflection's face. */
export const ED_X0 = -2.4, ED_X1 = 2.4, ED_BACK_Z = -2.4, ED_FRONT_Z = 4.0, ED_CEIL = 3.9;
export const EYE_WIN_C: [V3, V3] = [[-1.8, 2.8, ED_BACK_Z], [1.8, 2.8, ED_BACK_Z]], EYE_WIN_D = 0.55;
export const SCREEN_C: V3 = [0, 1.95, ED_BACK_Z + 0.06], SCREEN_W = 1.7, SCREEN_H = 1.25;
export const MIRROR_RX = 0.58, MIRROR_RY = 0.56;
export const REFL_HEAD: V3 = [0, 1.98, ED_BACK_Z + 0.1], REFL_SC = 2.2;
export const EDIT_SIGN_C: V3 = [0, 2.9, ED_BACK_Z + 0.1], EDIT_SIGN_W = 1.3, EDIT_SIGN_H = 0.27;
export const PROJ_C: V3 = [1.35, 1.45, 1.0], PROJ_LENS: V3 = [1.22, 1.45, 0.76];
export const DESK_C: V3 = [-0.2, GROUND_Y, 0.2], DESK_W = 1.4, DESK_D = 0.62, DESK_Y = 0.98;
export const STRIP_C: V3 = [-0.2, DESK_Y + 0.004, 0.3], STRIP_L = 1.25, STRIP_W = 0.13, STRIP_N = 9;
/** the strip's BLINK frames (indices 0..STRIP_N-1, left -> right): navy, snipped out ON 523 */
export const DARK_IDX = [3, 4, 7];
export const EDITOR_L: V3 = [-0.2, GROUND_Y, -0.32], EDITOR_SC = 0.92;
export const BIN_C: V3 = [0.75, GROUND_Y, 0.42], BIN_R = 0.24, BIN_H = 0.8;
export const STAMP_C: V3 = [0.5, 1.45, ED_BACK_Z + 0.12], STAMP_W = 0.72, STAMP_H = 0.24;
export const ED_SUN_BEARING = 262, ED_SUN_EL = 6;
/** the supporting cast's card scale (kit compat) */
export const WORKER_SC = EDITOR_SC;

// ---------------- soles / anchors (world) ----------------
const Pm = (x: number, y: number, z: number): V3 => at(PROM, x, y, z);
const Ed = (x: number, y: number, z: number): V3 => at(EDIT, x, y, z);
/** BEAN's soles (world) in every promenade shot (1, 2, 4) */
export const beanSoles = (_id: number, _t: number): V3 => Pm(...BEAN_L);
/** THE EDITOR's soles (world; shot 3) */
export const editorSoles = (_id: number, _t: number): V3 => Ed(...EDITOR_L);
/** BEAN's REFLECTION head centre on the cinema screen (world; shot 3, from screenAt.mirror) */
export const reflHead = (_id: number, _t: number): V3 => Ed(...REFL_HEAD);

// ---------------- story state (pure functions of (id, t)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 2, h = 1, o = 2) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's OWN BLINKS (peak frames; his lids, shots 1, 2, 4): the three SHUTTER blinks (11, 85, 128) + idle blinks (212, 270, 652) + the
 *  waking blinks in THE PAUSE (372, 386). NONE in shot 3: his REFLECTION on the cinema screen NEVER blinks (the editor cuts every blink out:
 *  that is the joke; its lids only tremble: memeAt). */
export const BLINKS = [11, 85, 128, 212, 270, 372, 386, 652];
/** THE BLINK (blinkAt: the ONE eyelid contract for BEAN, global frame time t (s); cast draws his lids from it (simple cartoon lids with a few
 *  lashes, never anatomy), fx the blink ticks, audio the "shk"). l / r 0..1 = how far his LEFT (screen-right) / RIGHT (screen-left) upper lid
 *  is closed (1 = shut); any = max(l, r).
 *  - frame 0 (THE LOOP): l 0.55 = the HEAVY lid half over his LEFT eye, r 0 = his RIGHT eye wide + shocked; the lid lifts by 5; it drops
 *    again 701-709 (= frame 0).
 *  - every BLINKS frame: both lids (lidEnv: 2 frames closing, 1 shut, 2 opening).
 *  - "closed" 303 (shot 2): both eyes droop SHUT 294-302 (sleepy), held through "In the dark" 346; the LEFT eye peeks open 355-360 (at the
 *    moon), the RIGHT 362-367. */
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  const loop = f < 10 ? k1(f, [[0, 0.55], [5, 0]]) : f > 690 ? k1(f, [[701, 0], [709, 0.55]]) : 0;
  const sleepL = f > 290 && f < 370 ? k1(f, [[294, 0], [302, 1], [355, 1], [360, 0]]) : 0;
  const sleepR = f > 290 && f < 370 ? k1(f, [[294, 0], [302, 1], [362, 1], [367, 0]]) : 0;
  const l = Math.max(b, loop, sleepL), r = Math.max(b, sleepR);
  return { l, r, any: Math.max(l, r) };
};
/** THE EYELID SHUTTERS (the full-frame blink blackouts; peak frames) */
export const SHUTTERS = [11, 85, 128];
/** THE SHUTTER (shutterAt: the screen-blink overlay contract, global frame time t (s); ov_shutter.tsx draws it UNDER the hook text, the
 *  captions and the watermark; audio the "shk" + the muffled dropout). k 0..1 the closure (lidEnv per SHUTTERS frame: 2 frames closing, 1
 *  held, 2 opening = 5 frames); cover = 0.88 * k = the fraction of the frame height the two lids cover TOGETHER at their deepest (top lid
 *  ~0.5 x cover from the top, bottom lid ~0.5 x cover from the bottom: a thin bright slit always remains: NEVER a full-black frame); lash
 *  0..1 = how far the lash fringe along each lid edge has fanned out (= k). The lids are deep navy (BL_PAL.lid) with a soft inner shade + a
 *  few cartoon lashes, never flesh-coloured, never realistic. 0 everywhere else. */
export const shutterAt = (t: number) => {
  const f = t * FPS;
  let k = 0;
  for (const p of SHUTTERS) k = Math.max(k, lidEnv(f, p));
  return { k, cover: 0.88 * k, lash: k };
};
/** BEAN in shot 1 (THE HOOK; values at 0 == endAt(4) at 709). whoa (0..1 both hands up in the startled "whoa": flat open palms at CHEST
 *  height; 1 at frame 0, lowered by 24: the LEFT hand goes to the clicker, the RIGHT to a rest), shock (0..1 the shocked face: his RIGHT eye
 *  wide + round, brows up, a small "o" mouth; 1 at 0 -> 0.4 by 18), burst (0..1 the BLINK BURST beside his half-closed LEFT eye: 1 at 0,
 *  fading 3-10), look (0 = the lens .. 1 = glancing at the clicker SCREEN-RIGHT, 30-54), proud (0..1 the "ta-da" face with the BLACKOUT sign,
 *  132-170), sign (0..1 the BLACKOUT sign in his LEFT fist: blackoutAt). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { whoa: 0, shock: 0, burst: 0, look: 0, proud: 0 };
  if (id !== 1) return Z;
  return { whoa: k1(f, [[0, 1], [14, 1], [24, 0]]), shock: k1(f, [[0, 1], [8, 1], [18, 0.4], [60, 0.4], [70, 0]]), burst: k1(f, [[0, 1], [3, 1], [10, 0]]),
    look: k1(f, [[28, 0], [34, 1], [48, 1], [54, 0]]), proud: k1(f, [[132, 0], [137, 1], [164, 1], [170, 0]]) };
};
/** THE CLICKER (shot 1; cast draws it in BEAN's LEFT hand: a big round chrome tally counter, a round push button on top under his thumb, a
 *  window with chunky white digits on black-navy, >= 6 % of the frame height in C1hook). show (0..1.1 pops into his hand 18-24, shrinks away
 *  96-104), n (the integer on the display: 0 before 26, rolls 1 -> 15 over 26-50, "15" SETTLED from 50), tick (0..1 envelope of the latest
 *  click: the button dips + a tick fx; one per step), press (0..1 his thumb on the button). */
export const clickerAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { show: 0, n: 0, tick: 0, press: 0 };
  const steps = (f - 26) * (14 / 24);
  const n = f < 26 ? 0 : Math.min(15, 1 + Math.floor(steps));
  const tick = f < 26 || f >= 51 ? 0 : 1 - (steps - Math.floor(steps));
  return { show: k1(f, [[18, 0], [22, 1.05], [24, 1], [96, 1], [104, 0]]), n, tick, press: f >= 26 && f < 51 ? 1 : k1(f, [[22, 0], [26, 1], [51, 1], [56, 0]]) };
};
/** THE BLACKOUT SIGN (shot 1; cast draws it in BEAN's LEFT fist: a small cream board "BLACKOUT" (navy letters, a tiny lightbulb-off icon is
 *  fine, no other words) on a short pole, the pole at CHEST height, the board beside his head SCREEN-RIGHT, never across his face). sign (0..1
 *  pops up as the 128 shutter reopens: SETTLED ON 138 (settleAt), held), poof (0..1 the WHOLE sign + pole shrink uniformly 166-174). */
export const blackoutAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1) return { sign: 0, poof: 0 };
  const poof = k1(f, [[166, 0], [174, 1]]);
  return { sign: f >= 174 ? 0 : settleAt(f, 138) * (1 - poof), poof };
};
/** THE DAY CLOCK (shot 2; body draws the sign at CLOCK_C: a round pie-chart face (a sunny day: warm cream + a little sun icon), an ink rim,
 *  on a pole). slice (0..0.1 the navy wedge sweeping open clockwise from 12 o'clock 228-239: the fraction of the circle; CUMULATIVE), label
 *  (0..1 the "10%" plate beside / on the wedge, SETTLED ON 239 (settleAt), >= 6 %), night (0..1 the wedge turns into a NIGHT SKY: deep blue,
 *  a crescent MOON + tiny stars, settled 344 (before "dark" 346)), twinkle (0..1 loop-free star twinkle phase in THE PAUSE). */
export const dayAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { slice: 0, label: 0, night: 0, twinkle: 0 };
  return { slice: 0.1 * smooth((f - 228) / 11), label: settleAt(f, 239), night: k1(f, [[334, 0], [344, 1]]), twinkle: f < 344 ? 0 : 0.5 + 0.5 * Math.sin((f - 344) / 6) };
};
/** BEAN in shot 2 (beside THE DAY CLOCK). present (0..1 his RIGHT flat open palm toward the clock at CHEST height, 226-280), sleepy (0..1 the
 *  droopy face + a slow head-nod as his eyes shut (blinkAt) 292-355), nod (-1..1 the head-nod phase while sleepy), peek (0..1 he peeks at the
 *  moon with one eye 355-364, then both, a delighted "ooh" 364-400). */
export const clockBeanAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { present: 0, sleepy: 0, nod: 0, peek: 0 };
  const sleepy = k1(f, [[292, 0], [302, 1], [352, 1], [358, 0]]);
  return { present: k1(f, [[226, 0], [234, 1], [272, 1], [280, 0]]), sleepy, nod: sleepy * Math.sin(((f - 302) / 26) * Math.PI), peek: k1(f, [[355, 0], [362, 1], [400, 1]]) };
};
/** THE PROJECTOR (shot 3; body draws it + its lamp housing, lightfx the beam glow + the warm pools). lamp (0..1 THE LAMP SWITCHES ON
 *  407-415: one soft dip at 410-411, never a strobe), reel (rad: the two reels turning from 409), screen (0..1 the cinema screen's
 *  brightness: lit by the lamp, 408-418). */
export const projAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { lamp: 0, reel: 0, screen: 0 };
  return { lamp: k1(f, [[407, 0], [410, 0.75], [411, 0.62], [415, 1]]), reel: f < 409 ? 0 : ((f - 409) / FPS) * 1.4 * Math.PI * 2, screen: k1(f, [[408, 0], [418, 1]]) };
};
/** THE CINEMA SCREEN's content (shot 3; body draws the backdrop + the oval mirror rim, cast BEAN's reflection head card at REFL_HEAD). mirror
 *  (0 = his view of the promenade at sunset .. 1 = his view of his own face in the hand mirror: a crossfade 446-458; the mirror rim + the
 *  reflection fade in with it), shine (0..1 a soft diagonal shine sweeping across the screen 586-598: "plays smooth"). The screen NEVER goes
 *  dark: the blinks never reach it. */
export const screenAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { mirror: 0, shine: 0 };
  return { mirror: k1(f, [[446, 0], [458, 1]]), shine: f < 586 || f > 598 ? 0 : Math.sin(((f - 586) / 12) * Math.PI) };
};
/** THE FILM STRIP (shot 3; body draws it flat on the light-box (sprocket holes both edges, STRIP_N little pale frames each showing a tiny
 *  sunset scene; the DARK_IDX blink frames navy) + the snipped pieces + the bin + the stamp; fx the snip ticks + the bonk). slide (0..1 the
 *  strip slides onto the light-box from screen-left 436-450), dark (0..1 the navy frames read: 1 from 450 until they are cut), cut (0..1 ON
 *  "deletes" 523 the navy frames come FREE of the strip), drop (0..1 the freed navy frames tumble (flat squares) off the desk edge into the
 *  "DELETED" bin 524-536: in by 536), pile (0..1 CUMULATIVE: the navy frames visible in the bin's mouth, from 530), join (0..1 the gaps close up:
 *  the pale frames slide together 552-566), tape (0..1 the clear tape strip laid over each joint 560-580), stamp (0..1.35 the "NO BLINKS" stamp
 *  plate slamming onto the screen's lower-right corner at STAMP_C: SETTLED ON 586 (stampAt)). */
export const filmAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { slide: 0, dark: 0, cut: 0, drop: 0, pile: 0, join: 0, tape: 0, stamp: 0 };
  return { slide: k1(f, [[436, 0], [450, 1]]), dark: f < 523 ? k1(f, [[444, 0], [450, 1]]) : 1, cut: k1(f, [[522, 0], [524, 1]]), drop: k1(f, [[524, 0], [536, 1]]),
    pile: grow(f, 530, 538), join: k1(f, [[552, 0], [566, 1]]), tape: k1(f, [[560, 0], [580, 1]]), stamp: stampAt(f, 586) };
};
/** THE EDITOR (shot 3; cast_bl_chars; editorSoles). look (0 = down at the light-box .. 1 = up at the screen), sly (0..1 "you never notice":
 *  a sly sideways smile at the lens + a little shrug, hands on the desk, 458-484), scissors (0..1 the round SAFETY SCISSORS raised in his
 *  RIGHT glove at CHEST height over the strip (blades DOWN), 512-534), snip (envelope ON 523: the blades close), tape (0..1 the round tape
 *  roll in his LEFT glove, pulling tape across the joint ON the desk top, 552-586), pat (0..1 his flat RIGHT palm pats the taped strip flat
 *  ON "together" 586), proud (0..1 a proud nod from 586), wink (0..1 a SNEAKY WINK at the lens, 604-612: one eye shut, a tiny grin). */
export const editorAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { look: 0, sly: 0, scissors: 0, snip: 0, tape: 0, pat: 0, proud: 0, wink: 0 };
  return { look: k1(f, [[407, 0.2], [412, 1], [434, 1], [440, 0], [488, 0], [494, 0.7], [508, 0.7], [512, 0], [588, 0], [594, 0.6]]),
    sly: k1(f, [[458, 0], [463, 1], [478, 1], [484, 0]]), scissors: k1(f, [[512, 0], [520, 1], [528, 1], [534, 0]]), snip: wob(f, 523, 1, 4),
    tape: k1(f, [[552, 0], [558, 1], [582, 1], [586, 0]]), pat: k1(f, [[581, 0], [585, 1], [592, 1], [598, 0]]), proud: k1(f, [[586, 0], [590, 1]]),
    wink: k1(f, [[604, 0], [606, 1], [610, 1], [612, 0]]) };
};
/** THE MEME "THE STARING CONTEST" (shot 3, 508-619, on the cinema screen = BEAN's REFLECTION in the hand mirror; see the header). on (0..1
 *  the reflection's meme face takes over from the neutral mirror face, 506-510), contest (0..1 506-584: cheeks PUFFED, a tiny wobbly pout,
 *  brows pushed up + quivering, eyes round + fixed), tremble (-1..1 the lids' + brows' quiver while contest: a fine shake, never a blink),
 *  sweat (0..1 a sweat bead slides down his temple 530-584), squint (0..1 586-619 THE SUSPICIOUS SQUINT: ONE eye narrowed (his LEFT, screen-
 *  right), mouth pursed to one side, one cheek still puffed), tilt (0..1 a slow suspicious head tilt 588-604). The reflection NEVER blinks. */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { on: 0, contest: 0, tremble: 0, sweat: 0, squint: 0, tilt: 0 };
  const contest = k1(f, [[506, 0], [512, 1], [580, 1], [588, 0]]);
  return { on: k1(f, [[506, 0], [510, 1]]), contest, tremble: contest * Math.sin(f * 1.9), sweat: grow(f, 530, 576) * k1(f, [[584, 1], [592, 0]]),
    squint: k1(f, [[586, 0], [592, 1]]), tilt: k1(f, [[588, 0], [604, 1]]) };
};
/** FOLLOW + THE LOOP (shot 4). sign (0..1.08 the FOLLOW sign pops up in his LEFT fist 621-627: the pole at chest height, the board beside his
 *  head SCREEN-RIGHT (never across his face); 0 from 684), grin (0..1 a proud grin 620-680), nod (-1..1 a smug little nod 640-660), poof (0..1
 *  the WHOLE sign + pole shrink uniformly into puffs 676-684), whoa (0..1 both hands fly back up to the startled "whoa" 684-700), shock (0..1
 *  the shocked face returns 696-706), burst (0..1 the BLINK BURST springs by his LEFT eye 703-709). THE LOOP rule: at 709 every value equals
 *  hookAt at 0, blinkAt(709) == blinkAt(0) and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, grin: 0, nod: 0, poof: 0, whoa: 0, shock: 0, burst: 0 };
  if (id !== 4) return Z;
  const poof = k1(f, [[676, 0], [684, 1]]);
  return { sign: f < 621 || f >= 684 ? 0 : k1(f, [[621, 0], [625, 1.08], [627, 1]]) * (1 - poof), grin: k1(f, [[620, 0.6], [624, 1], [674, 1], [682, 0]]),
    nod: f > 640 && f < 660 ? Math.sin(((f - 640) / 20) * Math.PI * 2) * 0.5 : 0, poof, whoa: k1(f, [[684, 0], [700, 1]]), shock: k1(f, [[696, 0], [706, 1]]),
    burst: k1(f, [[703, 0], [709, 1]]) };
};
/** the shared palettes: kit compat (EYE_PAL, BF_PAL, WT_PAL, NC_PAL, SW_PAL, EG_PAL, RL_PAL, TN_PAL: the copied kits import them) */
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
/** "Blink Blackout"'s things. BEAN: a LONG-SLEEVED sky-blue + white striped breton top (cuffs at both wrists), rolled-up navy chinos, red
 *  canvas sneakers; the same head (skin, messy brown hair, red nose). THE EYELID SHUTTERS: deep navy lids (lid / lidDk) with a soft inner
 *  shade and a few ink lashes; the slit between them stays warm-bright. THE CLICKER: chrome + a navy display window with white digits. THE
 *  BLACKOUT SIGN: a cream board, navy letters. THE PROMENADE: warm sandstone paving, a mint-green painted iron railing, white lamp posts,
 *  striped beach huts (coral / mint / butter), bunting, golden sand, a turquoise sea with sparkles, a peach-to-lilac sky, the low sun. THE DAY
 *  CLOCK: a cream face with a little sun, an ink rim, the navy 10 % wedge -> night (deep blue, a lemon moon, white stars), a white pole.
 *  THE EDITING ROOM: walnut panelling, deep red velvet curtains + carpet, brass trim, a warm cream screen; the projector (a dark green
 *  vintage body, chrome reels, a warm lamp glow); the light-box desk (walnut + a glowing milky glass top); the film strip (warm amber base,
 *  pale frames with tiny sunset scenes, navy blink frames, square sprocket holes); the "DELETED" bin (a round tin, red plate, white letters);
 *  the "NO BLINKS" stamp (stamp red, a rough inky edge). THE EDITOR: a green eyeshade visor, round glasses, a mustard cardigan over a white
 *  shirt, white cotton gloves, a grey moustache. The FOLLOW sign = the pink pill. */
export const BL_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", top: "#7cc4f0", topStripe: "#ffffff", topDk: "#4a94c8", chinos: "#2a3a6a", chinosDk: "#1c2848",
  sneaker: "#e0403a", sneakerSole: "#f8f6f0", ink: "#241726", sweat: "#bfe8ff", cheek: "#ff9a9a",
  lid: "#1c2450", lidDk: "#0e1430", lidShade: "#2e3a78", lash: "#0a0c1e", slit: "#ffe8c0", burst: "#fff6b0", burstHi: "#ffffff", burstEdge: "#ffb83a",
  clicker: "#d8dce4", clickerDk: "#8a90a0", display: "#141a38", digit: "#ffffff", btn: "#e0403a",
  board: "#fff4dc", boardInk: "#1c2450", pole: "#f8f6f0",
  paving: "#e8c89a", pavingDk: "#c8a070", rail: "#6ad0b0", railDk: "#3a9a80", lamp: "#f8f6f0", hutA: "#ff8a7a", hutB: "#7ad8c0", hutC: "#ffd870",
  bunting: "#ff5a8a", sand: "#f2d49a", sea: "#3ab8c8", seaDk: "#1a7a9a", seaGlint: "#fff4c8", skyLow: "#ffb070", skyHigh: "#a890d8", sun: "#ffd890",
  clockFace: "#fff4dc", clockRim: "#241726", wedge: "#1c2450", night: "#1a2a6a", moon: "#ffe880", star: "#ffffff", clockSun: "#ffc83a",
  wood: "#7a4a2e", woodDk: "#4e2c1a", velvet: "#a8202e", velvetDk: "#6e1420", carpet: "#8a1a28", brass: "#d8a83a", screen: "#fff4e0",
  projector: "#2e5a48", projectorDk: "#1a3a2e", chrome: "#d8dce4", lampGlow: "#ffe0a0", deskTop: "#fff8e8", deskGlow: "#fff2d0",
  film: "#e0a040", filmDk: "#a86a1a", frame: "#fff0d8", frameScene: "#ffb080", frameDark: "#1c2450", sprocket: "#241726", tape: "#e8f6ff",
  bin: "#b8c0cc", binDk: "#7a8290", binPlate: "#e0303a", binInk: "#ffffff", stamp: "#e0242a", stampInk: "#ffffff",
  visor: "#3aa860", cardigan: "#e8b23a", cardiganDk: "#b8861e", shirt: "#ffffff", glove: "#ffffff", moustache: "#c8c8d0", glasses: "#241726",
  scissors: "#ff8ac0", scissorsBlade: "#d8dce4", tapeRoll: "#e8f6ff",
  follow: "#ff4a6a", followText: "#ffffff",
};
/** (kit compat: copied modules that still read CH_PAL / ST_PAL get BL_PAL) */
export const CH_PAL = BL_PAL;
export const ST_PAL = BL_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// You 0 go 6 BLIND 11 about 19 FIFTEEN 26 times 39 a 49 MINUTE 50 | (glide 60-80) every 68 time 76 you 81 BLINK 85 each 107 blink 114 is 123
// a 126 TINY 128 BLACKOUT 138 | ADD 175 (HARD CUT, THE DAY CLOCK) them 182 all 187 up 193 and 204 your 210 eyes 216 spend 224 about 232 TEN
// 239 PERCENT 245 of 255 the 257 DAY 261 CLOSED 303 in 338 the 343 DARK 346 | [THE PAUSE 357-407] NOW 407 (HARD CUT, THE EDITING ROOM) the 413
// weird 417 part 425 you 454 NEVER 460 NOTICE 467 | (glide 486-504) YOUR 508 brain 514 DELETES 523 the 533 BLACKOUTS 536 and 552 STITCHES
// 556 the 567 picture 571 back 581 TOGETHER 586 | FOLLOW 620 (HARD CUT, THE PROMENADE) for 631 more 636 weird 643 body 652 FACTS 660 | THE
// LOOP glide 676-698 -> C1hook -> frame 0.
// ---- shots 1, 2, 4: THE PROMENADE (the watermark corner = plain sky) ----
// C1hook (0-60, 698-709): frame 0 + THE LOOP's landing: BEAN BIG + CENTRED, FULLY in frame (head to sneakers), his hair tuft just under the
// hook (~.385), eyes ~.47, soles ~.89 (captions are off 0-50); the BLINK burst + the clicker (screen-right of his head) in frame; the DAY
// CLOCK is not shown in 1 / 4 and the sun is OFF frame; under the hook text only soft sky. (cam pass: pulled back + look raised)
const C1hook = (f: number) => K(f, Pm(0.0, 1.12, 4.3), Pm(0.02, 1.19, 0), 40);
// C1face (80-175): waist-up, a touch screen-left so the clicker / the BLACKOUT board (screen-right of his head) fit: his face big for the
// blinks, the board >= 6 %
const C1face = (f: number, d = 0) => K(f, Pm(0.19, 1.3, 2.25 - 0.0004 * d), Pm(0.15, 1.24, 0), 40);
// C2clock (175-407): from the front-right: BEAN (screen-right, waist-up) + THE DAY CLOCK (now at CLOCK_C (-1, 2, -.5), upper-left behind
// him, whole, "10%" >= 6 %) + THE SUN DISC low over the sea (never behind a face or the clock, never in the watermark corner)
const C2clock = (f: number, d = 0) => K(f, Pm(1.6, 1.5, 3.2 - 0.0003 * d), Pm(-0.5, 1.5, -0.2), 44);
// C4follow (620-676): BEAN waist-up, the FOLLOW board screen-right of his head
const C4follow = (f: number, d = 0) => K(f, Pm(0.18, 1.3, 2.3 - 0.0004 * d), Pm(0.12, 1.26, 0), 40);
// ---- shot 3: THE EDITING ROOM (the watermark corner = plain panelling / ceiling) ----
// C3room (407-486): from behind THE PROJECTOR (screen-right foreground, its lamp housing + lens = THE CAUSE) along its beam to THE CINEMA
// SCREEN (top, the raised "EDITING ROOM" marquee above it, the left eye window) + THE EDITOR at his light-box desk (left, whole head + gloves):
// cause + effect in ONE frame ON 407
const C3room = (f: number, d = 0) => K(f, Ed(1.4, 1.6, 3.9 - 0.0004 * d), Ed(0.3, 1.6, -1.2), 52);
// C3deskA (504-537): the high "over the desk" view: the screen (the meme, top), the editor + the light-box strip (the SNIP ON 523), the tall
// "DELETED" bin (screen-right, ON 536); the marquee is above the frame
const C3deskA = (f: number, d = 0) => K(f, Ed(1.0, 3.45, 3.5 - 0.0004 * d), Ed(0.0, 0.82, -1.2), 48);
// C3deskB (555-620): pushed in: THE MEME face big on the screen (top), "NO BLINKS" across its lower third (ON 586), the editor's face (the
// wink 604-612) + the strip's tape on the glass (bottom); the bin is below the frame, the marquee above it (only its bottom bulbs graze)
const C3deskB = (f: number, d = 0) => K(f, Ed(0.15, 2.6, 2.2 - 0.0004 * d), Ed(0.0, 1.32, -1.2), 52);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(60), C1face(80), C1face(175, 95)],
  2: [C2clock(175), C2clock(407, 232)],
  3: [C3room(407), C3room(486, 79), C3deskA(504), C3deskA(545, 41), C3deskB(560), C3deskB(620, 60)],   // (QA A3) the desk view holds to 545: "DELETED" read whole, then the glide
  4: [C4follow(620), C4follow(676, 56), C1hook(698), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (THE BLIND SHUTTER 11, THE TURN 407, THE SNIP 523, THE STAMP 586). Never at the loop. */
const KICKS: [number, number][] = [[11, 0.0006], [407, 0.0008], [523, 0.0008], [586, 0.001]];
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
// (708 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [60, 0.035], [80, 0.04], [174, 0.04], [175, 0.03], [406, 0.03], [407, 0.03], [619, 0.03],
  [620, 0.04], [676, 0.04], [698, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
