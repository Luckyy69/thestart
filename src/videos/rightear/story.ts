// "Right Ear" (ASK INTO THEIR RIGHT EAR: need a favor? ask into their RIGHT ear. In loud nightclubs, researchers made a small request into
// strangers' right or left ear; people said YES more often to the RIGHT ear. THE TWIST: your right ear wires mostly to the LEFT side of your
// brain, the side scientists link to "approach" = saying yes): Bean Stories short, timed to ~/rightear-short/voice/words.json (63 words, the
// last word "facts." ends 22.51 s = frame 675; voice.wav 22.63 s; a 0.8 s pause is already in the voice before "Now the weird part" ("left."
// ends 346 -> "Now" 389)). TOTAL 709 frames (23.633 s) = the voice + a ~1.1 s loop tail (the FOLLOW sign POOFs, BEAN's phone pops back into
// his hand, he leans back in beside his friend's head with a hand cupped by his mouth, the RIGHT arrow sign glowing = frame 0). The mix is
// exactly MIX_SAMPLES = 1134400 samples at 48 kHz.
// THE FACT (SCRIPT.md): Marzoli D & Tommasi L, "Side biases in humans (Homo sapiens): three ecological studies on hemispheric asymmetries",
// Naturwissenschaften 2009: in noisy nightclubs, requests made into the RIGHT ear got a yes significantly more often than into the left (the
// study's request was a cigarette: THE VIDEO SHOWS A HARMLESS FAVOR, a phone charger, and NO smoking anywhere). Auditory input from the right
// ear is processed predominantly by the LEFT hemisphere (contralateral dominance; Kimura 1961; Hugdahl, dichotic listening). The authors link
// the effect to left-hemisphere specialisation for "approach" behaviour.
//
// ===================== THE CHANNEL UPDATE (user-approved standard; twelfth use, after "Blink Blackout") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in RightEar.tsx exactly like blink): "ASK INTO / THEIR RIGHT / EAR" ("EAR"
//   yellow), white with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band
//   (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM 0.345 of the frame height), eases out by HOOK_OUT 80, the key word punches on "right" 63
//   (HOOK_PULSE). FRAME 0's composition leaves room for it: both FACES, BEAN's cupped hand, the RIGHT arrow sign + its pole sit BELOW
//   HOOK_CLEAR_Y 0.37 in C1hook from 0 to 80; nothing important (a face, the sun, a bright sign) under the letters. Captions OFF 0-98 (CAP_OFF:
//   the hook text already says "ask into their right ear"; captions start with "Scientists" 108).
// 2 SHORT: 23.6 s, 4 shots, 3 hard cuts (108, 389, 545), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Need a favor? Ask into their right ear."), ONE explanation ("Scientists went into loud nightclubs and
//   asked strangers for a small favor. Said into the right ear, people said yes more often than into the left.": a cheerful all-ages DANCE
//   CLUB; a scientist bean with a clipboard asks two strangers; little "R" / "L" tags pop on the ear he speaks into; the club SCOREBOARD's
//   "RIGHT EAR" yes-bar SHOOTS UP, the "LEFT EAR" bar stays short with a sad face), ONE twist ("Now the weird part. Your right ear wires mostly to
//   the left side of your brain...": INSIDE THE FRIEND'S HEAD: two cosy brain-half rooms, "LEFT" and "RIGHT"; the left room's neon "YES"
//   sign flicks ON (the turn's light cause); a request card flies in through the RIGHT EAR window and travels along a glowing DOTTED PATH of
//   sparkle-dots ACROSS the middle into the LEFT room, where a happy worker bean stamps it "YES!"), the peak ("...the side scientists link to
//   saying yes.": back on the street BEAN tries it: he whispers into his friend's right ear, the friend says "YES!" instantly and hands over
//   the charger: THE MEME), the follow line.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("favor" 10, "right ear" 63-71, "nightclubs" 146, "favor" 204, "right
//   ear" 255-263, "yes" 295, "left" 333, "Now" 389, "right ear" 444-452, "left side" 486-493, "brain" 506, "saying yes" 582-591, "Follow"
//   619): glides >= 18 frames, eased, never a whip, never through a wall / prop / character + 3 HARD CUTS (108 "Scientists" INTO THE CLUB;
//   389 "Now" INTO THE FRIEND'S HEAD; 545 "the side..." back on THE STREET) + THE LOOP (708 flows into 0: C4meme glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE STREET "golden" (shots 1 + 4 = THE LOOP: the street outside the club at golden hour:
//   the LOW sun (STREET_SUN_BEARING / EL) from the back-left over an open side avenue: warm rims + side light, long shadows across the
//   pavement, blue shade, warm haze + motes) -> THE CLUB "club" (shot 2: a cheerful neon dance club: soft glowing neon signs, coloured light
//   POOLS, a few round soft spots, a mirror ball's soft speckles; NEVER hard laser / shaft lines) -> **THE TURN "Now the weird part" (389,
//   C3wide STILL): INSIDE THE FRIEND'S HEAD, dim ("headdim": a cosy dusk-blue room lit by a faint warm glow from two small eye windows) ->
//   THE LEFT ROOM'S NEON "YES" SIGN FLICKS ON (389-397, "yesneon"): warm pink-gold light floods the LEFT room, spills across the partition
//   into the right room, the workers' faces warm up. Cause (the neon) and effect (the light) in ONE frame** -> "golden" (545-709 = frame 0: THE
//   LOOP).
// 4 FACES one feeling per line (cheeky whisper / pleading "favor?" / sly whisper // curious scientist / asking / delighted at the bar / sorry
//   for the short bar // the YES worker: waiting -> eager -> STAMP! -> happy dance; the right worker: "not my department" shrug // BEAN: the
//   whisper -> THE MEME // proud FOLLOW -> the cheeky whisper again = frame 0). THE MEME ONLY at the peak (591-618): "THE EYEBROW WIGGLE"
//   (memeAt): right after the friend's instant "YES!", BEAN turns his face straight to the LENS with a closed-mouth SMUG SMIRK (one mouth
//   corner up), eyes open + level (cute round cartoon eyes, NOT half-lidded, NOT squinting), and BOTH EYEBROWS BOUNCE UP-DOWN TWICE (a quick
//   comic wiggle, 596-612, in time with the "ba-dum-tss" sting), a tiny head tilt; the borrowed charger held up at chest height in his left
//   hand (never across his face), his phone's battery filling up in his right. New: no earlier short used it (blink = the staring contest /
//   suspicious squint; chills = the secondhand cringe; stare = the stare-down; itch = the slow clap (half-lidded); mirror = the spliced
//   face; earworm = the smug CHEW (jaw); six = the side-eye; name = the buffering stare; pulse = the nope; glow = the proud nightlight;
//   smell = the green puffer; alarm = the bed-head reboot; ear = the round "O" + cork pop; wink / jaw drops / heart eyes / bulging eyes all
//   taken): NOT a wink, NOT a side-eye (he looks INTO the lens), NOT half-lidded, NOT a chew, NOT an "O" mouth.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; here a LONG-SLEEVED teal bomber jacket (cuffs at
// both wrists) over a white tee, navy jeans, white sneakers); THE FRIEND (shots 1, 3 (as the owner of the head), 4: a friendly bean, short
// black curly hair that leaves BOTH CARTOON EARS visible, a long-sleeved coral sweatshirt, light-blue jeans, yellow sneakers; his RIGHT EAR
// (screen-left, facing BEAN) is a simple cute cartoon ear); THE SCIENTIST (shot 2: a white lab coat (long sleeves), round glasses, a mint
// bow tie, a clipboard held at chest height); STRANGER A + STRANGER B (shot 2: party outfits, long sleeves, each holding a SODA CUP with a lid
// + a straw at CHEST height); the DANCERS (shot 2: generic happy beans bopping, arms bent at shoulder / chest height); THE YES WORKER (shot 3,
// LEFT room: a cheerful bean in a red cardigan + a big round-handled rubber STAMP held at chest height); THE RIGHT WORKER (shot 3, RIGHT room:
// a calm bean in a grey cardigan + round glasses). No logos, brands, real people or platform UI. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright middle finger; blends + flips included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Points
// (none planned) are a clear 3/4 INDEX (the others curled, the thumb visible) at chest / shoulder height. Every hand is OPEN, the CUP (a
// relaxed curved hand beside the mouth at HEAD height, fingers together, the whisper), a GRIP (the phone + the charger at chest height, the
// FOLLOW pole at CHEST height, the clipboard, the soda cups, the rubber stamp at the worker's chest height over his tall desk), a PRESENT (a
// flat open palm at chest height) or a REST. Arms SHORT and BENT, with SLEEVES (clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm;
// no long tan arm curves). Hands NEVER pass in front of anyone's lower belly, hips or crotch; transitions travel at CHEST HEIGHT or above; NO
// hands in laps. NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height (the stamp handle, the FOLLOW pole: chest height;
// no levers, no handles, no magnifiers, no telescopes; the scoreboard runs by itself). Whispering = the asker standing BESIDE the listener
// (never behind his hips), the hand cupped beside the mouth at head height, the heads apart by a HAND'S WIDTH (never touching: no kissing
// read). No character directly behind another's hips. No tube / worm / cable fx: the ear -> brain "wiring" is a glowing DOTTED PATH of
// travelling sparkle-dots (pathAt), NEVER a cable, tube or hose; the charger is a cute brick with NO cable. No tongue anywhere. No
// nose-picking. NO smoking, cigarettes, alcohol or drinks that read as alcohol (soda cups with lids + straws only, at chest height). Eyes stay
// CUTE CARTOON EYES (never bloodshot, veiny, pin-pupil or realistic; eyelids are simple cartoon lids with a few lashes). Ears are simple cute
// cartoon ears (never anatomical). Arms never cross faces. Faces are never cropped. Signs have poles (the RIGHT arrow sign, FOLLOW). Labels >=
// 6 % of the frame height and READABLE ON their key word ("RIGHT" 63, "R" 255, "RIGHT EAR" / "LEFT EAR" 255-333, the "YES" neon 389+, "LEFT" /
// "RIGHT" room plates 389+, "YES!" stamp 506, the friend's "YES!" 591, FOLLOW 619): labels + signs are SETTLED (no scaling, no motion) on the
// key-word frame. No partial words at the frame edges. Slates / labels appear only after the camera LANDS, never over a face. No characters
// entering half-cropped on holds.
// Watermark + captions + the hook text on (RightEar.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft or
// laser lines (club spots + the eye-window glows are FEATHERED). No floating box sets (the street reaches a skyline under the low sun; THE
// CLUB is a closed room; THE HEAD is a closed room whose eye windows show the sky). Every set has a VISIBLE light source (THE SUN DISC on the
// street (cam pass: C4meme or C1pair); the club's neon signs + spots + mirror ball; the head's eye windows + THE "YES" NEON).
// World units metres. PLACES (separate world offsets):
//   STREET (0,0,0)      THE STREET outside the club (shots 1 + 4 = THE LOOP): BEAN (screen-left) beside his FRIEND (screen-right) on the
//                       pavement facing +z (the lens), the club facade behind them (-z) with its wordless neon music-note sign, the corner
//                       screen-left opening onto a side avenue toward the low sun; THE RIGHT ARROW SIGN on its pole behind BEAN, the board
//                       over his head, the arrowhead pointing DOWN at the FRIEND'S RIGHT EAR.
//   CLUB (1000,0,0)     THE CLUB (shot 2): a cheerful all-ages neon dance club: light-up dance-floor tiles, THE SCOREBOARD on the back wall
//                       (two columns: "LEFT EAR" screen-left, "RIGHT EAR" screen-right), neon signs (a note, a star: no words), a mirror
//                       ball, soft spots; THE SCIENTIST in the middle between STRANGER B (screen-left) and STRANGER A (screen-right); dancers.
//   HEAD (2000,0,0)     THE FRIEND'S HEAD (shot 3): two cosy brain-half rooms side by side seen from behind the eyes (the viewer's left = his
//                       LEFT): THE LEFT ROOM (screen-left: the "LEFT" plate, the neon "YES" sign, the YES worker at his tall desk) | a LOW
//                       PARTITION with a little glowing arched BRIDGE on top in the middle (THE CROSSING) | THE RIGHT ROOM (screen-right: the
//                       "RIGHT" plate, the right worker at his desk, THE RIGHT EAR WINDOW in the right side wall); two small eye windows in
//                       the back wall (the sky outside).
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

export const STREET: V3 = [0, 0, 0];
export const CLUB: V3 = [1000, 0, 0];
export const HEAD: V3 = [2000, 0, 0];
/** (kit compat) the main place */
export const HOME: V3 = STREET;
export const STOP: V3 = STREET;
export const PLAZA: V3 = STREET;
export const ROOF: V3 = STREET;
export const PROM: V3 = STREET;

/** THE HOOK TEXT (lead overlay, RightEar.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP (fraction of the frame height), its bottom edge ~HOOK_BOTTOM (3 lines at
 *  HOOK_SIZE px @1080). Both faces, BEAN's cupped hand and the RIGHT arrow sign must sit below HOOK_CLEAR_Y in C1hook while it shows (cast +
 *  body + the cam pass check it). The key word punches on "right" (HOOK_PULSE). HOOK_WORD_GAP = extra word spacing (em). */
export const HOOK_LINES = ["ASK INTO", "THEIR RIGHT", "*EAR*"];
export const HOOK_OUT = 80, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.345, HOOK_CLEAR_Y = 0.37, HOOK_SIZE = 140, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [63];
/** THE PAUSE (frames, [a, b)): the silence after "...than into the left." (ends 346) before "Now the weird part" (389). THE CLUB keeps moving
 *  in it (the dancers bop on the beat, the mirror ball turns, the scoreboard's sad face sighs, the scientist nods), then HARD CUT 389 into
 *  THE TURN. CAP_OFF = captions hidden 0-98 (the hook text is up and says the same; "ear." ends 82; captions start with "Scientists" 108). */
export const PAUSE: [number, number] = [346, 389];
export const CAP_OFF: [number, number] = [0, 98];
/** THE LOOP grid: 709 frames = 8 x 88.625 EXACTLY. LOOP_N = 8 whole idle cycles per loop (CYC_P = 88.625 frames = 2.954 s: breathing, the
 *  neon chase bulbs, motes). Every periodic idle in a looping shot (1, 4) is written as cyc(f, k) (k whole) or is still at 0 and 709. The
 *  AUDIO bed uses the same grid (BEAT_P = CYC_P / 4 = 22.156 frames = 81.24 BPM, 32 beats per loop = exactly 35450 samples per beat; frame 0 =
 *  a downbeat; the club groove may run at DOUBLE time = 162.5 BPM on the same grid). */
export const LOOP_N = 8;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 4;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE STREET (golden; C1hook STILL 0-28 -> glide 28-48 -> C1pair STILL 48-108) ----
  need: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: the street outside the club at golden hour: BEAN (screen-left) BIG, fully in
                  //   frame (head to sneakers), LEANING beside his friend's head (beside him, never behind him; the heads a hand's width
                  //   apart), his LEFT hand CUPPED beside his mouth at head height (toward the friend), a CHEEKY GRIN, his RIGHT hand holding
                  //   his phone at chest height; the FRIEND (screen-right) listening, eyes to the side, his RIGHT EAR (screen-left) toward
                  //   BEAN; above them THE RIGHT ARROW SIGN glowing (marquee bulbs, "RIGHT"), its arrowhead pointing DOWN at the friend's
                  //   right ear; a few sparkle-dots of the "psst" between BEAN's cupped hand and the ear. Faces + the sign below the hook
                  //   text. Motion from frame 1 (BEAN straightens, the sign dims a touch, breathing: loop-safe)
  favor: 10,      // "Need a FAVOR?": BEAN straightens up (0-8) and holds his phone up toward the friend at chest height (hookAt.show, settled
                  //   ON 10): its screen shows an EMPTY red BATTERY glyph (no real UI); a pleading puppy-eyed face; the friend glances at it
                  //   ("hmm?"); the arrow sign dims to a low glow (6-14)
  ask: 41,        // "ASK into their RIGHT EAR.": (glide 28-48 -> C1pair, waist-up two-shot) BEAN leans back in (41-52) and cups his LEFT
  right: 63,      //   hand beside his mouth; THE ARROW SIGN LIGHTS UP again (54-62: the bulbs chase on, settled ON 63, "RIGHT" >= 6 %, the
  ear: 71,        //   arrowhead pointing down at the friend's right ear); ON "ear" 71 the "psst" puff of sparkle-dots drifts from his cupped
                  //   hand into the friend's RIGHT ear (psst 66-80); the friend's ear WIGGLES (perk 71-80), his eyes go happy-wide, a
                  //   smile (74-107) -> HARD CUT 108
  // ---- shot 2 THE CLUB (HARD CUT 108 "Scientists"; C2floor STILL 108-210 -> glide 210-232 -> C2board STILL 232-389; "club") ----
  scientists: 108, // "SCIENTISTS went into loud NIGHTCLUBS": a cheerful all-ages neon dance club: THE SCIENTIST (lab coat, clipboard at chest)
  nightclubs: 146, //   in the middle of the dance floor between STRANGER B (screen-left) and STRANGER A (screen-right), both holding soda cups;
                  //   dancers bop behind; the light-up floor + the neon signs + the mirror ball ON "nightclubs" 146 (the floor tiles pulse on
                  //   the beat, never a strobe)
  asked: 165,     // "...and ASKED strangers for a small FAVOR.": the scientist leans to STRANGER A's RIGHT ear (screen-left side of A's head),
  favor2: 204,    //   his hand cupped by his mouth (scientistAt.lean +1 165-176); a little "R" tag pops beside A's ear (earTagAt.r 170-176); a
                  //   speech bubble with a CHARGER icon + "?" pops above them, SETTLED ON 204 (scientistAt.favor); bubble + tag shrink away
                  //   214-222; THE SCOREBOARD (back wall, both bars empty) is in the top of the frame
  said: 238,      // (glide 210-232 -> C2board: the scoreboard big above, the trio waist-up below) "Said into the RIGHT EAR,": the scientist
  right2: 255,    //   leans to A's right ear again (240-250), the "R" tag SETTLED ON 255; the "RIGHT EAR" column (screen-right, above A)
  ear2: 263,      //   glows (yesAt.rHi 251-275)
  yes: 295,       // "people said YES": A beams + nods (strangerAt.aYes 284-330); THE "RIGHT EAR" YES-BAR SHOOTS UP (284-294, SETTLED ON 295,
                  //   a little overshoot before it) + a DING sparkle at its top
  left: 333,      // "more often than into the LEFT.": the scientist turns + leans to STRANGER B's LEFT ear (screen-right side of B's head,
                  //   312-322), the "L" tag SETTLED ON 323; B shrugs "meh" (328-389); THE "LEFT EAR" BAR rises only a little and sags
                  //   (322-332, SETTLED ON 333, short) + a SAD TROMBONE FACE on it (settled 333); THE PAUSE 346-389: dancers bop, the sad
                  //   face sighs, the scientist nods at the board -> HARD CUT 389
  // ---- shot 3 THE FRIEND'S HEAD (HARD CUT 389 "Now"; C3wide STILL 389-456 -> glide 456-480 -> C3left STILL 480-545; "headdim" ->
  //      "yesneon" 389-397) ----
  now: 389,       // "NOW the weird part.": INSIDE THE FRIEND'S HEAD: the two brain-half rooms, dim; THE LEFT ROOM'S NEON "YES" SIGN FLICKS ON
  weird: 399,     //   (neonAt.yes 389-397: one soft flicker dip at 392-393, never a strobe): warm pink-gold light floods the left room; the YES
                  //   worker looks up at it, delighted; the right worker blinks at the glow
  your: 437,      // "Your RIGHT EAR": a REQUEST CARD (a white speech-bubble card with a charger icon + "?") squeezes in through THE RIGHT EAR
  right3: 444,    //   WINDOW (right side wall, screen-right: pathAt.card 440-446, settled by 446) on "right ear" 444-452
  ear3: 452,
  wires: 458,     // "WIRES mostly to the LEFT SIDE of your BRAIN...": the card flies along a glowing DOTTED PATH of travelling sparkle-dots
  left2: 486,     //   (pathAt) up through the right room (the right worker watches it pass + shrugs "not my department"), ARCS OVER THE PARTITION
  side: 493,      //   THROUGH THE LITTLE BRIDGE in the middle (THE CROSSING ~475; the camera glides 456-480 with it to C3left) and lands in the
  brain: 506,     //   LEFT room beside the YES worker (pathAt.arrive, settled ON 493); he lifts his big rubber stamp at chest height (494-500)
                  //   and STAMPS IT: "YES!" in red on the card, SETTLED ON 506 (pathAt.stamp); the neon "YES" pulses happily; the worker's
                  //   happy little dance 510-545 -> HARD CUT 545
  // ---- shot 4 THE PEAK + FOLLOW + THE LOOP (HARD CUT 545 "the side..."; C4meme STILL 545-676 -> glide 676-698 -> C1hook STILL 698-709) ----
  the5: 545,      // "...the SIDE scientists link to SAYING YES.": back on the street, BEAN leaning in, his hand cupped, whispering into his
  saying: 582,    //   friend's RIGHT ear (psst 552-576); the friend's ear perks (572); the friend beams "YES!" INSTANTLY (friendAt.yes 582-588)
  yes2: 591,      //   + a "YES!" speech bubble above his head SETTLED ON 591 (>= 6 %) and hands over the charger brick (pops into his hand
                  //   582-588, handed to BEAN's LEFT hand at chest height 592-602)
  meme: 591,      // THE MEME "THE EYEBROW WIGGLE" (591-618): BEAN turns to the LENS, smug closed-mouth smirk, both brows bounce up-down twice
                  //   (596-612) ("ba-dum-tss"), the charger held up at chest height, his phone's battery fills up red -> green (600-612)
  follow: 619,    // "FOLLOW for more weird body FACTS.": the phone + the charger shrink away (612-618), the FOLLOW sign pops up in BEAN's RIGHT
  facts: 660,     //   fist (619-625: the pole at chest height, the board beside his head SCREEN-LEFT, never across his face or the friend's), a
                  //   proud grin, a smug little nod (640-660); the friend gives a thumbs-free happy bop
  loop: 676,      // THE LOOP: the sign POOFs (676-684: the WHOLE sign + pole shrink uniformly), his phone pops back into his right hand (686-
                  //   694, battery empty again), he leans back in beside the friend's head, his left hand rising to the CUP (690-706), the
                  //   cheeky grin; the camera glides back to C1hook (676-698); the friend back to the listening pose = frame 0
  end: 709,
} as const;

export type Look = "golden" | "club" | "headdim" | "yesneon";
export type Place = "street" | "club" | "head";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 108, look: "golden", place: "street", light: "golden" },   // THE STREET: "Need a favor? Ask into their right ear." (0-82)
  { id: 2, a: 108, b: 389, look: "club", place: "club", light: "golden" },     // THE CLUB (HARD CUT): "Scientists went ... than into the left." (108-346) + THE PAUSE
  { id: 3, a: 389, b: 545, look: "headdim", place: "head", light: "golden" },  // THE FRIEND'S HEAD (HARD CUT): "Now the weird part ... of your brain..." (389-519); headdim -> yesneon 389-397
  { id: 4, a: 545, b: 709, look: "golden", place: "street", light: "golden" }, // THE PEAK + FOLLOW + THE LOOP (HARD CUT): "...the side ... saying yes. Follow ..." (545-675)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained): shot 3 is "headdim"
 *  at 389 and "yesneon" from 397 on. */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["headdim", "yesneon", 389, 397, "head"],   // THE TURN "Now the weird part": the left room's neon "YES" sign flicks on
];
/** shots that share another shot's (frozen) sun: the street shots use the hook's (one world bearing; THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 4: 1 };
export const CUTS = [108, 389, 545];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (4) share the street + the hook camera; THE LOOP: endAt at 709 == hookAt at 0 */
export const inHook = (id: number) => id === 1 || id === 4;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every street shot (1, 4) */
export const inStreet = (id: number) => inPlace(id, "street");
/** the club shot (2) */
export const inClub = (id: number) => inPlace(id, "club");
/** the head shot (3) */
export const inHead = (id: number) => inPlace(id, "head");
/** (kit compat) */
export const inProm = inStreet;
export const inStop = inStreet;
export const inPark = inStreet;
export const inPlaza = inStreet;
export const inRoof = inStreet;
/** which 3D layer RightEar.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
// ---------------- BEAN's BODY CONTRACT (the buzz / name / itch / chills / blink BEAN, unchanged: ONE design, fixed lengths, in EVERY shot) ----------------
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
 *  ring + little CURLED, the THUMB visible along the side), the hand in 3/4, at chest / shoulder height. THE CUP (the whisper) = a relaxed
 *  curved hand, all four fingers TOGETHER + gently curled, the thumb along the side, held BESIDE the mouth (on the side toward the listener)
 *  at HEAD height, the palm facing the listener's ear; it never covers the mouth or the face. Every hand is OPEN, the CUP, a GRIP (the phone,
 *  the charger brick, the FOLLOW pole, the clipboard, a soda cup, the rubber stamp), a PRESENT or a REST, blended PER JOINT (all curls
 *  together). NO hand at the crotch, lap or hip-front; every grip at CHEST height or above. Every twist through edge-on goes through cast.ts
 *  `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions: no flips). Arms never
 *  tangle or cross a face (BEAN, frame 0: his LEFT hand cupped beside his mouth toward the friend at head height, his RIGHT hand holding the
 *  phone at chest height; the FOLLOW pole in his RIGHT fist at chest height, the board SCREEN-LEFT of his head (the friend is screen-right);
 *  the charger in his LEFT hand at chest height). */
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
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 (the WHOLE thing scales uniformly about its grip) */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE STREET (local to STREET; shots 1 + 4). The pavement outside the club at golden hour (pavement top GROUND_Y: warm sandstone slabs, a
 *  kerb at KERB_Z, the road beyond (+z, under the cameras)). BEAN STANDS at BEAN_L (his soles; facing +z = the lens, turned BEAN_YAW toward
 *  his friend), his head at ~BEAN_HEAD (cast draws it exactly; he LEANS toward the friend with hookAt.lean / endAt.lean). THE FRIEND stands at
 *  FRIEND_L (FRIEND_YAW), his head at ~FRIEND_HEAD, his RIGHT EAR (screen-left side of his head, facing BEAN) at ~FRIEND_EAR_R (cast returns
 *  the drawn ear: earAt). THE CLUB FACADE runs behind them at FACADE_Z from FACADE_X0 (the corner, screen-left: beyond it an open side
 *  avenue runs off toward the low sun) to FACADE_X1, FACADE_H tall (brick + a big round-topped door at CLUB_DOOR (dark glass, a soft
 *  coloured glow inside), a wordless neon MUSIC-NOTE sign above it at CLUB_NEON). THE RIGHT ARROW SIGN (body's): a round pole at ARROW_POLE
 *  (foot) up to ARROW_POLE_H, an arm reaching right to the board centred at ARROW_C (ARROW_W x ARROW_H, facing +z): a glowing marquee board
 *  "RIGHT" with chasing bulbs whose arrowhead (right end) bends DOWN, its tip at ARROW_TIP pointing at the friend's right ear. The low sun at
 *  STREET_SUN_BEARING / EL (back-left: warm rims + side light + long shadows toward the camera-right; OUT of C1hook; THE SUN DISC in frame in
 *  C4meme or C1pair (cam pass), never behind a face, the arrow board, the hook letters or the watermark corner). */
export const BEAN_L: V3 = [-0.34, GROUND_Y, 0.1], BEAN_YAW = 0.3;
export const BEAN_HEAD: V3 = [-0.32, 1.32, 0.12];
export const FRIEND_L: V3 = [0.36, GROUND_Y, 0], FRIEND_YAW = -0.15;
export const FRIEND_HEAD: V3 = [0.36, 1.31, 0.02];
export const FRIEND_EAR_R: V3 = [0.14, 1.3, 0.02];
export const KERB_Z = 1.6;
export const FACADE_Z = -2.0, FACADE_X0 = -0.9, FACADE_X1 = 9, FACADE_H = 5.2;
export const CLUB_DOOR: V3 = [1.7, GROUND_Y, FACADE_Z], CLUB_NEON: V3 = [1.7, 2.75, FACADE_Z + 0.08];
export const ARROW_POLE: V3 = [-0.74, GROUND_Y, -0.36], ARROW_POLE_H = 2.0;
export const ARROW_C: V3 = [-0.164, 1.82, -0.3], ARROW_W = 0.9, ARROW_H = 0.48;
export const ARROW_TIP: V3 = [0.16, 1.58, -0.3];
export const STREET_SUN_BEARING = 247, STREET_SUN_EL = 10;   // cam pass: down the side avenue, THE SUN DISC in C4meme / C4close (clear of the arrow pole)

/** THE CLUB (local to CLUB; shot 2): a cheerful all-ages neon dance club (floor GROUND_Y, x CL_X0..CL_X1, back wall CL_BACK_Z, front wall
 *  CL_FRONT_Z behind every camera, ceiling CL_CEIL): a LIGHT-UP DANCE FLOOR of square tiles centred at DANCE_C (DANCE_W x DANCE_D), deep
 *  violet walls with soft neon trim, a wordless neon MUSIC NOTE + a neon STAR on the back wall (NEON_NOTE / NEON_STAR), a MIRROR BALL at
 *  MIRROR_BALL, round soft spots. THE SCOREBOARD (body's) on the back wall at BOARD_C (BOARD_W x BOARD_H, facing +z): a chunky arcade-style
 *  board with bulbs round the rim and TWO COLUMNS: "LEFT EAR" screen-left (above STRANGER B), "RIGHT EAR" screen-right (above STRANGER A),
 *  each a tall bar slot (yesAt). THE SCIENTIST at SCI_L, STRANGER A at STR_A (screen-right: his RIGHT ear = the screen-left side of his head,
 *  facing the scientist), STRANGER B at STR_B (screen-left: his LEFT ear = the screen-right side of his head, facing the scientist), all at
 *  CLUB_SC; the DANCERS at DANCERS (behind, spread out: never directly behind anyone's hips in C2floor / C2board). */
export const CL_X0 = -4.2, CL_X1 = 4.2, CL_BACK_Z = -3.2, CL_FRONT_Z = 6.0, CL_CEIL = 4.0;
export const DANCE_C: V3 = [0, GROUND_Y, -0.9], DANCE_W = 5.0, DANCE_D = 3.6;
export const NEON_NOTE: V3 = [-2.65, 2.55, CL_BACK_Z + 0.06], NEON_STAR: V3 = [2.65, 2.55, CL_BACK_Z + 0.06];
export const MIRROR_BALL: V3 = [0, 3.6, -0.2];   // cam pass: forward, so it no longer covers the scoreboard top in C2floor
export const BOARD_C: V3 = [0, 2.62, CL_BACK_Z + 0.1], BOARD_W = 2.9, BOARD_H = 2.4;
export const SCI_L: V3 = [0, GROUND_Y, 0], STR_A: V3 = [0.68, GROUND_Y, -0.1], STR_B: V3 = [-0.68, GROUND_Y, -0.1], CLUB_SC = 0.95;
export const DANCERS: V3[] = [[-2.5, GROUND_Y, -1.9], [-1.45, GROUND_Y, -2.45], [1.5, GROUND_Y, -2.4], [2.55, GROUND_Y, -1.8], [-3.2, GROUND_Y, -0.7], [3.25, GROUND_Y, -0.6]];
/** the club's KEY light (no sun indoors: a soft high stage key from the front-left, looks "club"): world bearing / elevation (deg) */
export const CLUB_KEY_BEARING = 120, CLUB_KEY_EL = 38;

/** THE FRIEND'S HEAD (local to HEAD; shot 3): two cosy brain-half rooms inside his head (cute, never anatomical: no brain folds, no veins),
 *  seen from BEHIND HIS EYES (the back wall at HD_BACK_Z = his face; the viewer's left = his LEFT): floor GROUND_Y, x HD_X0..HD_X1, front
 *  wall HD_FRONT_Z behind every camera, a rounded skull-dome ceiling HD_CEIL. A LOW PARTITION at x PART_X from the back wall to PART_Z1,
 *  PART_H tall, PART_T thick, splits THE LEFT ROOM (screen-left) from THE RIGHT ROOM (screen-right); on top of it in the middle THE CROSSING:
 *  a little glowing arched BRIDGE at CROSS_C (the sparkle path arcs over the partition through it). Two small round EYE WINDOWS high in the
 *  back wall (EYE_WIN_C, EYE_WIN_D: the golden sky outside). THE RIGHT EAR WINDOW in the RIGHT side wall (x = HD_X1) at EAR_WIN_C (EAR_WIN_D:
 *  a cute ear-shaped rim around a round porthole: the requests come in here). The room PLATES (body's) "LEFT" at LEFT_SIGN_C + "RIGHT" at
 *  RIGHT_SIGN_C (ROOM_SIGN_W x ROOM_SIGN_H) high on the back wall; THE NEON "YES" SIGN (body's) on the left room's back wall at YES_NEON_C
 *  (YES_NEON_W x YES_NEON_H). THE YES WORKER stands behind his tall desk in the LEFT room (LWORK_L; desk LDESK_C, top LDESK_Y = his chest);
 *  THE RIGHT WORKER behind his desk in the RIGHT room (RWORK_L; RDESK_C); both at WORKER_SC. THE REQUEST CARD's flight = PATH_PTS (from the
 *  ear window, up across the right room, over the partition through the bridge, down into the left room) ending at REQ_END (the card centre,
 *  hovering beside the YES worker, facing +z, REQ_W x REQ_H) where the "YES!" stamp lands. */
export const HD_X0 = -1.5, HD_X1 = 1.5, HD_BACK_Z = -2.2, HD_FRONT_Z = 4.4, HD_CEIL = 3.2;
export const PART_X = 0, PART_Z1 = -0.55, PART_H = 1.45, PART_T = 0.16;
export const CROSS_C: V3 = [0, 1.82, -1.15];
export const EYE_WIN_C: [V3, V3] = [[-1.1, 2.15, HD_BACK_Z], [1.1, 2.15, HD_BACK_Z]], EYE_WIN_D = 0.42;
export const EAR_WIN_C: V3 = [HD_X1, 1.6, -1.0], EAR_WIN_D = 0.6;
export const LEFT_SIGN_C: V3 = [-0.55, 2.85, 0], RIGHT_SIGN_C: V3 = [0.56, 2.85, 0], ROOM_SIGN_W = 1.0, ROOM_SIGN_H = 0.55;   // hanging from the ceiling (body RP_*)
export const YES_NEON_C: V3 = [-0.45, 2.04, HD_BACK_Z + 0.07], YES_NEON_W = 0.84, YES_NEON_H = 0.64;
export const LDESK_C: V3 = [-1.0, GROUND_Y, -0.85], RDESK_C: V3 = [0.85, GROUND_Y, -0.85], DESK_W = 0.7, DESK_D = 0.42, LDESK_Y = 0.92;
export const LWORK_L: V3 = [-1.05, GROUND_Y, -1.2], RWORK_L: V3 = [0.85, GROUND_Y, -1.2], WORKER_SC = 0.85;
export const REQ_END: V3 = [-0.42, 1.3, -0.8], REQ_W = 0.8, REQ_H = 0.56;
/** the low sun outside his eye windows (a soft warm backlight through them: "headdim"; the neon is the main light from 389) */
export const HEAD_SUN_BEARING = 262, HEAD_SUN_EL = 8;
/** THE SPARKLE PATH (local to HEAD): the request card's flight, polyline (constant speed along it: pathPt) */
export const PATH_PTS: V3[] = [[1.42, 1.6, -1.0], [0.75, 1.95, -1.1], [0.0, 1.98, -1.15], [-0.3, 1.66, -0.95], REQ_END];
/** (kit compat) */
export const EDITOR_SC = WORKER_SC;

// ---------------- soles / anchors (world) ----------------
const St = (x: number, y: number, z: number): V3 => at(STREET, x, y, z);
const Cl = (x: number, y: number, z: number): V3 => at(CLUB, x, y, z);
const Hd = (x: number, y: number, z: number): V3 => at(HEAD, x, y, z);
/** BEAN's soles (world) in every street shot (1, 4) */
export const beanSoles = (_id: number, _t: number): V3 => St(...BEAN_L);
/** THE FRIEND's soles (world; shots 1, 4) */
export const friendSoles = (_id: number, _t: number): V3 => St(...FRIEND_L);
/** the club cast's soles (world; shot 2): "sci" | "a" | "b" | "d0".."d5" (the dancers) */
export const clubSoles = (who: string): V3 => {
  if (who === "sci") return Cl(...SCI_L);
  if (who === "a") return Cl(...STR_A);
  if (who === "b") return Cl(...STR_B);
  const i = Number(who.slice(1)) || 0;
  return Cl(...DANCERS[Math.min(DANCERS.length - 1, i)]);
};
/** the head workers' soles (world; shot 3): "l" = THE YES WORKER, "r" = THE RIGHT WORKER */
export const workerSoles = (who: "l" | "r"): V3 => (who === "l" ? Hd(...LWORK_L) : Hd(...RWORK_L));
/** a point a fraction u (0..1) along THE SPARKLE PATH (world; constant speed) */
export const pathPt = (u: number): V3 => { const p = along3(PATH_PTS, u); return Hd(p[0], p[1], p[2]); };

// ---------------- story state (pure functions of (id, t)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 2, h = 1, o = 2) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; shots 1 + 4; never ON a key word, never at 0 / 709) */
export const BLINKS = [32, 96, 566, 650];
/** BEAN's lids (cast: simple cartoon lids with a few lashes). l / r 0..1 closed; any = max */
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** BEAN in shot 1 (THE HOOK; values at 0 == endAt(4) at 709). lean (0..1 leaning toward the friend's right ear, heads a hand's width apart:
 *  1 at 0, straightening by 8; back in 41-52), cup (0..1 his LEFT hand CUPPED beside his mouth at head height (the friend's side): 1 at 0, down
 *  to his chest by 8; back up 42-52), phone (0..1 his phone in his RIGHT hand at chest height: 1 all shot 1), show (0..1 he holds the phone
 *  up toward the friend + the lens at chest height, the EMPTY battery glyph showing: settled ON "favor?" 10, lowered 30-40), battery (0..1
 *  the phone's battery glyph: 0 = empty red .. 1 = full green; 0 all shot 1), plead (0..1 the pleading puppy-eyed face 4-34), grin (0..1 the
 *  CHEEKY GRIN: 1 at 0 -> 0 by 6; 44-52 -> 1, held), psst (0..1 the "psst" sparkle-dot puff from his cupped hand into the friend's right ear:
 *  0.6 at 0 fading by 6; 63-86 (full ON "ear" 71))). */
export const hookAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { lean: 0, cup: 0, phone: 0, show: 0, battery: 0, plead: 0, grin: 0, psst: 0 };
  if (id !== 1) return Z;
  return { lean: k1(f, [[0, 1], [8, 0], [41, 0], [52, 1]]), cup: k1(f, [[0, 1], [8, 0], [42, 0], [52, 1]]), phone: 1,
    show: k1(f, [[0, 0], [3, 0], [9, 1], [30, 1], [40, 0]]), battery: 0, plead: k1(f, [[0, 0], [4, 0], [9, 1], [30, 1], [36, 0]]),
    grin: k1(f, [[0, 1], [6, 0], [44, 0], [52, 1]]), psst: Math.max(k1(f, [[0, 0.6], [6, 0]]), k1(f, [[63, 0], [68, 1], [78, 1], [86, 0]])) };
};
/** THE RIGHT ARROW SIGN (shots 1 + 4; body draws it, lightfx its soft glow). lit (0..1 the bulbs + the "RIGHT" letters glowing: 1 at 0,
 *  dims to 0.25 over 6-14 ("favor?"), chases back on 54-62, SETTLED 1 ON "right" 63; 1 all shot 4 = THE LOOP), chase (0..1 loop-safe phase of
 *  the chasing bulbs, cyc), tip (0..1 the arrowhead's little "boop" toward the ear ON 71 + ON 552 (shot 4))). */
export const arrowAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 1 && id !== 4) return { lit: 0, chase: 0, tip: 0 };
  const lit = id === 4 ? 1 : k1(f, [[0, 1], [6, 1], [14, 0.25], [54, 0.25], [62, 1]]);
  return { lit, chase: cyc(f, 4), tip: wob(f, id === 1 ? 71 : 552, 1, 5) };
};
/** THE FRIEND (shots 1 + 4; cast_re_chars; friendSoles). listen (0..1 the listening pose: head tilted a touch toward BEAN, eyes to the side;
 *  1 at 0 + 709), look (0 = the lens .. 1 = BEAN's phone / BEAN), skeptic (0..1 a "hmm?" raised-brow face at the phone 10-40), perk (0..1 his
 *  RIGHT EAR wiggles happily: ON 71-80 (shot 1) + 572-580 (shot 4); 0 at 0 / 709), happy (0..1 eyes happy-wide + a smile 74-108), yes (0..1
 *  shot 4: the instant beaming "YES!" face 582-588 -> held to 660, easing back to listening 690-706), bubble (0..1 the "YES!" speech bubble
 *  above his head: SETTLED ON 591 (settleAt), held to 640, shrinks 640-648), charger (0..1 the cute charger brick (no cable) in his RIGHT hand
 *  at chest height: pops in 582-588, held out to BEAN 592-602; AT 602 it changes hands = endAt.charger 1 (ONE charger: both hands meet at
 *  the hand-off point between them at chest height on 602; cast draws it exactly once)), give (0..1 his hand reaching across toward BEAN's
 *  LEFT hand at CHEST height 592-602, back 602-610), bop (0..1 a happy little bop 619-676: loop-free; 0 by 680). */
export const friendAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { listen: 0, look: 0, skeptic: 0, perk: 0, happy: 0, yes: 0, bubble: 0, charger: 0, give: 0, bop: 0 };
  if (id === 1) return { ...Z, listen: k1(f, [[0, 1], [8, 0], [44, 0], [54, 1]]), look: k1(f, [[0, 0], [8, 1], [36, 1], [44, 0]]), skeptic: k1(f, [[9, 0], [14, 1], [36, 1], [42, 0]]),
    perk: f >= 71 && f < 82 ? Math.sin(((f - 71) / 11) * Math.PI) : 0, happy: k1(f, [[73, 0], [79, 1]]) };
  if (id === 4) return { ...Z, listen: k1(f, [[545, 1], [580, 1], [586, 0], [690, 0], [706, 1]]), look: k1(f, [[586, 0], [592, 1], [604, 1], [612, 0]]),
    perk: f >= 572 && f < 583 ? Math.sin(((f - 572) / 11) * Math.PI) : 0, yes: k1(f, [[582, 0], [587, 1], [660, 1], [690, 0]]),
    bubble: f >= 619 ? 0 : settleAt(f, 591) * popOut(f, 613, 619), charger: f >= 602 ? 0 : f < 582 ? 0 : k1(f, [[582, 0], [586, 1.1], [588, 1]]),
    give: k1(f, [[592, 0], [600, 1], [602, 1], [610, 0]]), bop: f >= 619 && f < 680 ? Math.sin(((f - 619) / BEAT_P) * Math.PI) ** 2 * k1(f, [[619, 0], [624, 1], [670, 1], [680, 0]]) : 0 };
  return Z;
};
/** THE SCIENTIST (shot 2; cast_re_chars; clubSoles("sci")). lean (-1 = leaning to STRANGER B's LEFT ear (screen-left) .. 0 upright .. +1 =
 *  leaning to STRANGER A's RIGHT ear (screen-right); heads a hand's width apart: 165-176 +1, back 210-218; 240-250 +1, back 266-274; 312-322
 *  -1, back 336-344), cup (0..1 his free hand cupped beside his mouth at head height while leaning; the clipboard in the other hand at chest
 *  height), look (-1..1 where he looks: -1 B, 0 the lens, 1 A; 2 = up at the scoreboard), favor (0..1 the speech bubble with a CHARGER icon +
 *  "?" above him: SETTLED ON 204, shrinks 214-222), nod (0..1 an impressed nod at the board 296-312 + 350-380). */
export const scientistAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { lean: 0, cup: 0, look: 0, favor: 0, nod: 0 };
  const lean = k1(f, [[165, 0], [176, 1], [210, 1], [218, 0], [240, 0], [250, 1], [266, 1], [274, 0], [312, 0], [322, -1], [336, -1], [344, 0]]);
  return { lean, cup: Math.abs(lean), look: k1(f, [[108, 0], [120, 0], [130, -0.6], [146, 0.6], [160, 1], [218, 1], [226, 0], [276, 0], [284, 2], [300, 2], [306, 1], [310, -1], [344, -1], [350, 2]]),
    favor: f >= 222 ? 0 : settleAt(f, 204) * popOut(f, 214, 222), nod: Math.max(k1(f, [[296, 0], [302, 1], [306, 1], [312, 0]]), f >= 350 && f < 380 ? Math.sin(((f - 350) / 15) * Math.PI) ** 2 : 0) };
};
/** THE STRANGERS (shot 2; cast_re_chars; clubSoles("a" / "b")): both hold a soda cup with a lid + a straw at CHEST height; bop (0..1 the idle
 *  dance bop, on the beat (beatPh), both + the dancers), aYes (0..1 A beams + nods "yes!" 284-330, held to 389), aNod (-1..1 A's nod phase),
 *  bMeh (0..1 B's "meh" shrug 326-334, held to 389: a lopsided frown + one shoulder up, the cup held level). */
export const strangerAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { bop: 0, aYes: 0, aNod: 0, bMeh: 0 };
  const aYes = k1(f, [[284, 0], [290, 1]]);
  return { bop: Math.sin(beatPh(f) * Math.PI) ** 2, aYes, aNod: f > 288 && f < 312 ? Math.sin(((f - 288) / 12) * Math.PI * 2) * 0.5 : 0, bMeh: k1(f, [[326, 0], [332, 1]]) };
};
/** THE EAR TAGS (shot 2; fx draws them beside the ear the scientist speaks into: cast earAt): r (0..1 a round mint "R" tag beside STRANGER
 *  A's RIGHT ear: pops 170-176, shrinks 214-222; again SETTLED ON 255, held to 389), l (0..1 a round coral "L" tag beside STRANGER B's LEFT
 *  ear: SETTLED ON 323, held to 389). >= 6 % in C2board. */
export const earTagAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { r: 0, l: 0 };
  return { r: f < 222 ? (f < 170 ? 0 : k1(f, [[170, 0], [174, 1.1], [176, 1]]) * popOut(f, 214, 222)) : settleAt(f, 255), l: settleAt(f, 323) };
};
/** THE SCOREBOARD (shot 2; body draws it on the club's back wall at BOARD_C; fx the ding sparkle). right (0..~1 the "RIGHT EAR" yes-bar
 *  height (fraction of its slot): 0 until 284, SHOOTS UP 284-292 overshooting to 1.0, SETTLED 0.9 from 294 (ON "yes" 295: no motion)), left
 *  (the "LEFT EAR" bar: 0 until 322, rises to 0.34 by 328, sags to 0.24, SETTLED from 332 (ON "left" 333)), rHi (0..1 the RIGHT EAR column's
 *  glow: 251-275 + 290-310), lHi (0..1 the LEFT EAR column's glow 322-346), ding (0..1 envelope ON 295: the bar-top sparkle + the audio ding),
 *  sad (0..1 the SAD TROMBONE FACE on the left bar top (a droopy cartoon face: two dot eyes, a wobbly frown): SETTLED ON 333), sigh (0..1 the
 *  sad face's slow sigh in THE PAUSE 356-380). */
export const yesAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { right: 0, left: 0, rHi: 0, lHi: 0, ding: 0, sad: 0, sigh: 0 };
  return { right: k1(f, [[284, 0], [292, 1.0], [294, 0.9]]), left: k1(f, [[322, 0], [328, 0.34], [332, 0.24]]),
    rHi: Math.max(k1(f, [[251, 0], [255, 1], [271, 1], [275, 0]]), k1(f, [[290, 0], [294, 1], [306, 1], [310, 0]])), lHi: k1(f, [[322, 0], [326, 1], [342, 1], [346, 0]]),
    ding: wob(f, 295, 1, 6), sad: settleAt(f, 333), sigh: f > 356 && f < 380 ? Math.sin(((f - 356) / 24) * Math.PI) : 0 };
};
/** THE NEON "YES" SIGN (shot 3; body draws it on the left room's back wall at YES_NEON_C; lightfx the pink-gold glow + the light flood).
 *  yes (0..1 FLICKS ON 389-397: one soft flicker dip at 392-393, never a strobe; THE TURN's light cause), pulse (0..1 a happy brighter pulse
 *  ON the stamp 506-520), buzz (0..1 the buzz envelope 389-400: audio). */
export const neonAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { yes: 0, pulse: 0, buzz: 0 };
  return { yes: k1(f, [[389, 0], [391, 0.8], [392, 0.45], [393, 0.5], [397, 1]]), pulse: f >= 506 && f < 520 ? Math.sin(((f - 506) / 14) * Math.PI) : 0, buzz: k1(f, [[389, 0], [390, 1], [397, 1], [400, 0]]) };
};
/** THE SPARKLE PATH + THE REQUEST CARD (shot 3; fx draws the card (a white speech-bubble card with a charger icon + "?") flying along
 *  PATH_PTS (pathPt(u)) + the dotted trail of travelling sparkle-dots behind it (NEVER a cable / tube: separate round dots + tiny 4-point
 *  sparkles, gaps between them) + the "YES!" stamp ink; cast the workers' looks + the stamp hand). on (0..1 the path exists: 440 ->),
 *  card (0..1 the card scale: squeezes in through the ear window 440-446 (settled by 446, ON "right ear" 444-452 it sits IN the window)),
 *  u (0..1 the card's position along the path: 0 -> 0.02 440-452 (in the window), then a smooth flight 452-493: THE CROSSING (u ~0.61, over
 *  the partition through the bridge) ~475, ARRIVES at REQ_END settled by 493 (ON "side" 493)), trail (0..1 how much of the dotted path behind
 *  the card glows: it stays as a glowing dotted line ear -> left room until 545), flow (frames: the travelling phase of the trail's dots:
 *  they keep travelling ear -> left), cross (0..1 envelope while the card crosses the middle 466-484: a little sparkle burst at the bridge),
 *  arrive (0..1 settled at REQ_END 488-493), stamp (0..1.35 the red "YES!" ink slamming onto the card: SETTLED ON 506 (stampAt)). */
export const pathAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { on: 0, card: 0, u: 0, trail: 0, flow: 0, cross: 0, arrive: 0, stamp: 0 };
  const u = f < 452 ? 0.02 * smooth((f - 440) / 12) : 0.02 + 0.98 * smooth((f - 452) / 41);
  return { on: k1(f, [[438, 0], [442, 1]]), card: f < 440 ? 0 : k1(f, [[440, 0], [444, 1.1], [446, 1]]), u, trail: k1(f, [[444, 0], [452, 1]]), flow: f - 440,
    cross: f >= 466 && f < 484 ? Math.sin(((f - 466) / 18) * Math.PI) : 0, arrive: k1(f, [[488, 0], [493, 1]]), stamp: stampAt(f, 506) };
};
/** THE HEAD WORKERS (shot 3; cast_re_chars; workerSoles). lLook (THE YES WORKER: 0 = the lens .. 1 = up at his neon (390-404) .. 2 = toward
 *  the crossing / the incoming card (466-494)), ready (0..1 he lifts his big round-handled rubber stamp at CHEST height over his desk
 *  494-500), slam (0..1 the stamp arm presses toward the card 500-505: contact ON 506 at the card's face, held 506-509, lifting 509-514),
 *  happy (0..1 his happy little dance 512-545: cyc), rLook (THE RIGHT WORKER: 0 = his desk .. 1 = watching the card fly past overhead
 *  452-480), shrug (0..1 his calm "not my department" shrug 476-492, palms open at chest height). */
export const workerAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { lLook: 0, ready: 0, slam: 0, happy: 0, rLook: 0, shrug: 0 };
  return { lLook: k1(f, [[389, 0], [394, 1], [404, 1], [410, 0], [466, 0], [474, 2], [494, 2], [500, 0]]), ready: k1(f, [[494, 0], [500, 1], [514, 1], [520, 0]]),
    slam: k1(f, [[500, 0], [505, 1], [509, 1], [514, 0]]), happy: k1(f, [[512, 0], [518, 1]]), rLook: k1(f, [[448, 0], [456, 1], [478, 1], [486, 0]]),
    shrug: k1(f, [[476, 0], [482, 1], [488, 1], [494, 0]]) };
};
/** THE MEME "THE EYEBROW WIGGLE" (shot 4, 591-618; see the header). on (0..1 588-592), look (0..1 BEAN's face turns to the LENS 586-594),
 *  wiggle (-1..1 both brows' offset: two quick up-down bounces 596-612, 0 outside), smirk (0..1 the closed-mouth smug smirk, one corner up,
 *  590-618), tilt (0..1 a small head tilt toward the friend 600-612). Eyes open + level (cute round cartoon eyes), never half-lidded. */
export const memeAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 4) return { on: 0, look: 0, wiggle: 0, smirk: 0, tilt: 0 };
  const on = k1(f, [[588, 0], [592, 1], [616, 1], [620, 0]]);
  return { on, look: k1(f, [[586, 0], [594, 1], [616, 1], [622, 0.6]]), wiggle: f >= 596 && f < 612 ? Math.sin(((f - 596) / 8) * Math.PI * 2) : 0,
    smirk: k1(f, [[588, 0], [592, 1], [618, 1], [624, 0]]), tilt: k1(f, [[600, 0], [606, 1], [612, 1], [620, 0]]) };
};
/** THE PEAK + FOLLOW + THE LOOP (shot 4; BEAN). lean (0..1 leaning to the friend's right ear: 1 at 545, straightening + turning to the lens
 *  584-592, 0 until 690, back in 690-706 -> 1 at 709), cup (0..1 his LEFT hand cupped by his mouth: 1 at 545, down 580-586, back up 694-706),
 *  psst (0..1 the whisper puff 552-576; 0.6 at 709 = frame 0), phone (0..1 his phone in his RIGHT hand at chest height: 1 until 612, shrinks
 *  612-618, pops back 686-694, 1 at 709), battery (0..1 the battery glyph: 0 -> 1 600-612 ("charging"); 0 again when it pops back), charger
 *  (0..1 the charger in his LEFT hand at chest height: his hand reaches to the friend's 594-602, takes it ON 602 (friendAt.charger -> 0 on the
 *  same frame, same spot: one charger), held up proudly 602-612, shrinks 612-618), sign (0..1.08 the FOLLOW sign
 *  pops up in his RIGHT fist 619-625: the pole at chest height, the board beside his head SCREEN-LEFT; 0 from 684), grin (0..1 a proud grin
 *  619-680), nod (-1..1 a smug little nod 640-660), poof (0..1 the WHOLE sign + pole shrink uniformly into puffs 676-684), cheeky (0..1 the
 *  cheeky whisper grin returns 696-709 = frame 0). THE LOOP rule: at 709 every value equals hookAt at 0 (lean 1, cup 1, phone 1, show 0,
 *  battery 0, psst 0.6; endAt.cheeky 1 == hookAt.grin 1), reach (0..1 his LEFT hand reaching to the friend's hand at chest height 592-610),
 *  arrowAt.lit 1, friendAt.listen 1 and the camera is C1hook. */
export const endAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { lean: 0, cup: 0, psst: 0, phone: 0, battery: 0, charger: 0, reach: 0, sign: 0, grin: 0, nod: 0, poof: 0, cheeky: 0 };
  if (id !== 4) return Z;
  const poof = k1(f, [[676, 0], [684, 1]]);
  return { lean: k1(f, [[545, 1], [584, 1], [592, 0], [690, 0], [706, 1]]), cup: k1(f, [[545, 1], [580, 1], [586, 0], [694, 0], [706, 1]]),
    psst: Math.max(k1(f, [[552, 0], [556, 1], [570, 1], [576, 0]]), k1(f, [[700, 0], [709, 0.6]])),
    phone: f < 686 ? popOut(f, 612, 618) : k1(f, [[686, 0], [692, 1.08], [694, 1]]), battery: f < 686 ? k1(f, [[600, 0], [612, 1]]) : 0,
    charger: f < 602 ? 0 : popOut(f, 612, 618), reach: k1(f, [[592, 0], [600, 1], [602, 1], [610, 0]]),
    sign: f < 619 || f >= 684 ? 0 : k1(f, [[619, 0], [623, 1.08], [625, 1]]) * (1 - poof), grin: k1(f, [[619, 0.6], [623, 1], [674, 1], [682, 0]]),
    nod: f > 640 && f < 660 ? Math.sin(((f - 640) / 20) * Math.PI * 2) * 0.5 : 0, poof, cheeky: k1(f, [[696, 0], [709, 1]]) };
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
/** "Right Ear"'s things. BEAN: a LONG-SLEEVED teal bomber jacket (cuffs at both wrists, a darker collar) over a white tee, navy jeans, white
 *  sneakers; the same head (skin, messy brown hair, red nose). His PHONE: a rounded navy phone, its screen showing only a cartoon BATTERY glyph
 *  (empty red -> full green). THE CHARGER: a cute rounded white brick with two short stubby prongs, NO cable. THE FRIEND: short black curly
 *  hair (both ears visible), a long-sleeved coral sweatshirt, light-blue jeans, yellow sneakers. THE STREET: warm sandstone pavement, a grey
 *  kerb, a plum-brick club facade, a dark-glass round-topped door with a soft violet glow, a wordless neon music note (hot pink), the side
 *  avenue's peachy skyline, a peach-to-lilac sky, the low sun. THE RIGHT ARROW SIGN: a cream marquee board with an ink rim, warm bulbs round it,
 *  red "RIGHT" letters, the arrow body + head in sunny yellow, a white pole. THE CLUB: deep violet walls, magenta / cyan / lime neon, light-up
 *  floor tiles (pink, cyan, lemon, lilac), a silver mirror ball; THE SCOREBOARD: a navy board, a cream rim with bulbs, cream labels, the RIGHT
 *  EAR bar mint-green, the LEFT EAR bar coral, the sad face lemon; the "R" tag mint, the "L" tag coral; soda cups (bright paper cups, white
 *  lids, striped straws). THE SCIENTIST: a white lab coat, a mint bow tie, round glasses, a pale-blue clipboard. THE HEAD: cosy dusk-blue walls
 *  with cream wainscot, a peach skull-dome ceiling, a teal carpet; THE LEFT ROOM's warm accents (coral), THE RIGHT ROOM's cool accents (blue);
 *  the partition in cream with a brass-gold glowing bridge on top; the ear window with a pink ear-shaped rim; the "LEFT" / "RIGHT" plates
 *  cream with navy letters; THE "YES" NEON hot pink-gold; the request card white with an ink rim; the sparkle dots gold-white; the "YES!"
 *  stamp ink red. The FOLLOW sign = the pink pill. */
export const RE_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", jacket: "#2aa89a", jacketDk: "#1a7a70", tee: "#ffffff", jeans: "#2a3a6a", jeansDk: "#1c2848",
  sneaker: "#f8f6f0", sneakerSole: "#d8d4cc", ink: "#241726", sweat: "#bfe8ff", cheek: "#ff9a9a", lid: "#ffcfa6", lash: "#241726",
  phone: "#22305a", phoneScreen: "#e8f4ff", battEmpty: "#e0303a", battFull: "#3ac86a", charger: "#fbfbf6", chargerDk: "#c8ccd4",
  friendHair: "#2a1e24", friendTop: "#ff7a5a", friendTopDk: "#d8553a", friendJeans: "#7aa8e0", friendSneaker: "#ffd23a",
  pavement: "#e8c89a", pavementDk: "#c8a070", kerb: "#a8a0a8", road: "#5a5068", brick: "#8a4a5a", brickDk: "#5e2e40", door: "#2a2048", doorGlow: "#b88aff",
  clubNeon: "#ff4ab8", skyline: "#e89a8a", skyLow: "#ffb070", skyHigh: "#a890d8", sun: "#ffd890",
  board: "#fff4dc", boardInk: "#e0303a", bulb: "#ffe8a0", arrow: "#ffd23a", arrowDk: "#d89a1a", pole: "#f8f6f0",
  clubWall: "#3a2266", clubWallDk: "#22143e", neonPink: "#ff4ab8", neonCyan: "#3af0ff", neonLime: "#b8ff3a", tileA: "#ff6ac8", tileB: "#3ad8ff",
  tileC: "#fff06a", tileD: "#b88aff", mirrorBall: "#e8ecf4", scoreBoard: "#1c2450", scoreRim: "#fff4dc", scoreInk: "#fff4dc", barRight: "#4ad8a0",
  barLeft: "#ff7a6a", sadFace: "#ffe23a", tagR: "#4ad8a0", tagL: "#ff7a6a", tagInk: "#241726", cup: "#ff8ac0", cupB: "#7ad0ff", cupLid: "#ffffff",
  straw: "#e0303a", coat: "#f8f8ff", coatDk: "#d0d4e4", bowTie: "#4ad8a0", clipboard: "#b8d8f0", paper: "#ffffff", glasses: "#241726",
  strA: "#ffb23a", strB: "#8a7aff", dancerA: "#ff6a8a", dancerB: "#3ac8ff", dancerC: "#c8f04a",
  headWall: "#4a5a9a", headWallDk: "#2e3a6a", wainscot: "#fff0dc", dome: "#ffc8a8", carpet: "#2a8a8a", leftAccent: "#ff7a5a", rightAccent: "#5a9aff",
  partition: "#fff0dc", bridge: "#ffd23a", bridgeGlow: "#fff2a8", earRim: "#ffb0c0", plate: "#fff4dc", plateInk: "#1c2450",
  yesNeon: "#ff5ab0", yesNeonHi: "#fff0f6", card: "#ffffff", spark: "#fff6c8", sparkGold: "#ffd23a", stampRed: "#e0242a",
  cardigan: "#e0403a", cardiganDk: "#a8202a", cardiganGrey: "#9aa0b0", desk: "#c8945a", deskDk: "#8a5a2e", stamp: "#e0303a", stampHandle: "#8a4a2a",
  follow: "#ff4a6a", followText: "#ffffff",
};
/** (kit compat: copied modules that still read BL_PAL / CH_PAL / ST_PAL get RE_PAL) */
export const BL_PAL = RE_PAL;
export const CH_PAL = RE_PAL;
export const ST_PAL = RE_PAL;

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
// Need 0 a 7 FAVOR 10 | (glide 28-48) ASK 41 into 51 their 57 RIGHT 63 EAR 71 | SCIENTISTS 108 (HARD CUT, THE CLUB) went 125 into 130 loud 137
// NIGHTCLUBS 146 and 161 asked 165 strangers 171 for 186 a 191 small 193 FAVOR 204 | (glide 210-232) said 238 into 245 the 251 RIGHT 255 EAR
// 263 people 278 said 288 YES 295 more 303 often 310 than 318 into 323 the 329 LEFT 333 | [THE PAUSE 346-389] NOW 389 (HARD CUT, THE HEAD)
// the 396 weird 399 part 407 your 437 RIGHT 444 EAR 452 | (glide 456-480, following the card) wires 458 mostly 469 to 479 the 482 LEFT 486
// SIDE 493 of 499 your 502 BRAIN 506 | the 545 (HARD CUT, THE STREET) side 550 scientists 558 link 574 to 579 SAYING 582 YES 591 [THE MEME
// 591-618] FOLLOW 619 for 630 more 635 weird 644 body 652 FACTS 660 | THE LOOP glide 676-698 -> C1hook -> frame 0.
// ---- shots 1 + 4: THE STREET (the watermark corner = plain facade / sky) ----
// C1hook (0-28, 698-709): frame 0 + THE LOOP's landing: BEAN + the friend BIG, FULLY in frame (head to sneakers), both faces + the arrow board
// (top ~1.97 m) below HOOK_CLEAR_Y .37 (the look point HIGH so they sit in the lower 2/3), the arrow POLE in frame; the sun OFF frame; under
// the hook text only the facade / soft sky
const C1hook = (f: number) => K(f, St(-0.02, 1.45, 4.7), St(-0.02, 1.62, 0), 40);
// C1pair (48-108): waist-up two-shot: both faces big, BEAN's cupped hand + the friend's right ear between them, "RIGHT" >= 6 % (the whole board
// inside the frame: no partial word), the arrowhead pointing at the ear
const C1pair = (f: number, d = 0) => K(f, St(-0.04, 1.55, 3.7 - 0.0004 * d), St(-0.02, 1.78, 0), 40);
// C4meme (545-676): a touch wider + lower than C1pair, a little from screen-right (BEAN's face turned to it for THE MEME), room for the
// friend's "YES!" bubble above his head + the FOLLOW board SCREEN-LEFT of BEAN's head; THE SUN DISC low over the side avenue (cam pass)
// view bearing 256 (12 deg left of -z, from screen-right): THE SUN DISC (247 / 10) low over the side avenue screen-left, clear of the pole
const SB = (bearing: number, d: number, look: V3, dy: number): V3 => { const b = (bearing * Math.PI) / 180; return [look[0] - Math.cos(b) * d, look[1] + dy, look[2] - Math.sin(b) * d]; };
const L4: V3 = St(-0.02, 1.52, 0), L4c: V3 = St(-0.1, 1.56, 0);
const C4meme = (f: number, d = 0) => K(f, SB(256, 3.95 - 0.0003 * d, L4, -0.1), L4, 42);
// C4close (578-676): THE MEME + FOLLOW: tighter on both faces (BEAN's face to the lens big), the friend's "YES!" above his head, FOLLOW clear
const C4close = (f: number, d = 0) => K(f, SB(256, 3.85 - 0.0003 * d, L4c, -0.1), L4c, 42);
// ---- shot 2: THE CLUB (the watermark corner = plain dark wall / ceiling) ----
// C2floor (108-210): the dance floor: the trio mid-frame (whole heads), dancers behind, the neon + the mirror ball, the empty SCOREBOARD up top
const C2floor = (f: number, d = 0) => K(f, Cl(0, 1.6, 5.4 - 0.0004 * d), Cl(0, 1.72, -1.0), 50);
// C2board (232-389): closer: THE SCOREBOARD big in the top half ("RIGHT EAR" / "LEFT EAR" >= 6 %), the trio waist-up below (all three faces +
// the "R" / "L" tags), the bars + the sad face readable
const C2board = (f: number, d = 0) => K(f, Cl(0, 1.72, 3.8 - 0.0003 * d), Cl(0, 2.05, -1.2), 50);
// ---- shot 3: THE FRIEND'S HEAD (the watermark corner = plain dome / wall) ----
// C3wide (389-456): both rooms: the LEFT room's neon "YES" flicking on (the cause) + its light (the effect) in ONE frame ON 389, the two
// plates, both workers' faces, THE RIGHT EAR WINDOW (right side wall) where the card enters on "right ear" 444-452, the bridge in the middle
// QA A1: a touch wider + panned right so the whole RIGHT EAR window is in frame on 444-452 (the LEFT plate still whole at the left edge)
const C3wide = (f: number, d = 0) => K(f, Hd(-0.3, 1.75, 4.3 - 0.0003 * d), Hd(0.48, 1.62, -1.0), 66);
// C3left (480-545): the LEFT room big: the YES worker + his desk + the neon "YES" + "LEFT" + the bridge at the screen-right edge (the card
// arrives over it 476-493), the "YES!" stamp >= 6 % ON 506
// cam pass: a MEDIUM shot that keeps the hanging LEFT plate in frame BELOW the watermark band (the glide never sweeps it through the corner)
// and the RIGHT plate fully OUT of frame (no partial word); "YES!" >= 6 %
const C3left = (f: number, d = 0) => K(f, Hd(-0.96, 2.05, 3.4 - 0.0004 * d), Hd(-0.84, 2.0, -1.0), 50);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(28), C1pair(48), C1pair(108, 60)],
  2: [C2floor(108), C2floor(210, 102), C2board(232), C2board(389, 157)],
  3: [C3wide(389), C3wide(456, 67), C3left(480), C3left(545, 65)],
  4: [C4meme(545), C4meme(556, 11), C4close(578), C4close(676, 98), C1hook(698), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the YES bar 295, THE TURN 389, THE STAMP 506, THE FRIEND'S YES 591). Never at the loop. */
const KICKS: [number, number][] = [[295, 0.0006], [389, 0.0007], [506, 0.001], [591, 0.0006]];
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
const camPathAt = (Q: Path, f: number): Cam => {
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
  const c: Cam = Q ? camPathAt(Q, f) : camKey(CAMS[id], f);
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
const DOFK: [number, number][] = [[0, 0.035], [28, 0.035], [48, 0.04], [107, 0.04], [108, 0.03], [388, 0.03], [389, 0.03], [544, 0.03],
  [545, 0.04], [676, 0.04], [698, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
