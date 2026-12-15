// "Brainfuel" (YOUR BRAIN EATS YOUR FOOD: your brain is only 2 % of your body but eats 20 % of your energy, every single day: the most
// expensive thing you own. THE TWIST: thinking really hard barely costs extra; most of that energy is spent just STAYING SWITCHED ON, even
// while you scroll: your brain is a phone charger that never unplugs): Bean Stories short, timed to ~/brainfuel-short/voice/words.json (67
// words, the last word "facts." ends 25.03 s = frame 751; voice.wav 25.23 s; the 0.8 s pause is already in the voice before "Now the weird
// part" ("own." ends 260 -> "Now" 314)). TOTAL 787 frames (26.233 s) = the voice + a ~1.2 s loop tail (the FOLLOW sign POOFS, THE NEXT
// MORNING time-lapse: the lamp clicks OFF, the sun rises back into the window, the calendar flips round to MON, BEAN picks up a fresh
// sandwich, BRAINY hops back onto his head and leans in for the bite = frame 0). The mix is exactly MIX_SAMPLES = 1259200 samples at 48 kHz.
// THE FACT (SCRIPT.md): the adult brain is ~2 % of body mass but uses ~20 % of the body's resting energy (Raichle ME & Gusnard DA,
// "Appraising the brain's energy budget", PNAS 2002). Hard thinking raises it only a little (a few %) over the already-high resting cost;
// most of the budget keeps the neurons READY (Raichle 2002; Raichle & Mintun, Annu Rev Neurosci 2006). Framed "barely costs extra".
// ON SCREEN "your brain" is BRAINY: a cute ROUND cartoon brain CHARACTER (a soft LILAC-GREY round blob, wider than tall, a few soft squiggle
// lines on its top half (cute, NEVER anatomical folds), big cute eyes, rosy cheeks, short stubby SLEEVED arms with round MITTENS (no thumb
// bump), a little BIB). NEVER pink, NEVER anatomical, NEVER a tall capsule. In the living room Brainy is HAT-SIZED and rides on BEAN's head
// (sitting on top like a little buddy) / perches on the sofa back by his shoulder; in THE CONTROL ROOM (Brainy's cosy cockpit inside BEAN's
// head) Brainy is full blob size, sitting at the console.
//
// ===================== THE CHANNEL UPDATE (user-approved standard; after "Hotel") ====
// 1 HOOK TEXT (lead-owned overlay, common/HookText.tsx, wired in Brainfuel.tsx exactly like hotel): "YOUR BRAIN / EATS YOUR / FOOD" ("FOOD"
//   yellow). White with the thick dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), THREE lines at the TOP below the watermark band
//   (HOOK_TOP 0.125 -> its bottom edge ~HOOK_BOTTOM), eases out by HOOK_OUT 75 (fade 62-75). The voice says "Your brain is only two
//   percent" over 0-50, so the key word FOOD punches ON Brainy's second chomp at "two" 27 (HOOK_PULSE). Frame 0
//   leaves room for it: BEAN's face, BRAINY's face, the sandwich + the sun disc sit BELOW HOOK_CLEAR_Y in C1hook (never a letter over a
//   face). Captions OFF 0-50 (CAP_OFF), on from "body" 50 at the bottom.
// 2 SHORT: 26.2 s, 3 shots, 2 hard cuts (342 under THE BRAINY WIPE, 544), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Your brain is only two percent of your body... but it eats twenty percent of your energy. Every single
//   day. It's the most expensive thing you own."), building to ONE twist ("Now the weird part. Thinking really hard barely costs extra. Most
//   of that energy is spent just staying switched on... even while you scroll."), the peak ("Your brain is basically a phone charger that
//   never unplugs."), follow.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("two percent" 27-43, "twenty percent" 107-124, "every single day"
//   155-176, "most expensive" 217-239, "Now" 314 (THE LAMP CLICK), "thinking really hard" 362-383, "barely costs extra" 391-414, "staying
//   switched on" 494-516, "scroll" 564, "phone charger" 631-640, "never unplugs" 657-665, "Follow" 698): glides >= 18 frames, eased, never a
//   whip, never through a wall / prop / character. Cuts: 342 (THE BRAINY WIPE: the camera pushes into BEAN's head / Brainy 326-342, a soft
//   round LILAC IRIS with cute squiggles + sparkles (never black) swells from Brainy 330-336, full cover 336-346, HARD CUT under it at 342, the
//   iris opens 346-351 onto THE CONTROL ROOM), 544 ("even while you scroll": back in THE LIVING ROOM, lamp-lit). THE LOOP: 786 flows into 0
//   (the camera glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE LIVING ROOM "golden" (frame 0 = golden hour: a LOW warm sun through the big window
//   (THE SUN DISC visible IN the window, low above the sill), long warm window-shaped light patches across the sofa + the rug, blue shade,
//   warm haze + motes) -> THE TURN "Now the weird part" (C1turn STILL, the cause in frame): the SUN DISC SINKS BELOW THE WINDOW SILL
//   (sunAt 284-312: the warm patches slide up + fade) and ON 314 BEAN's open mitten taps THE LAMP PUCK (a round push-button on the side
//   table at his chest height): THE FLOOR LAMP CLICKS ON (lampAt) + he picks up his PHONE, its screen lights (scrollAt.screen 318-326): the
//   room becomes "lamp" (blue-hour outside, the warm lamp key, a cool BLUE SCREEN-GLOW on his face) -> THE CONTROL ROOM "ctrl" (342-544:
//   everything ALREADY ON: dozens of glowing monitors, round wall bulbs, the "ON" neon sign: cool screen-blue + warm bulbs; never dark) ->
//   THE LIVING ROOM "lamp" (544-752) -> THE NEXT-MORNING TIME-LAPSE 752-772 (the lamp clicks OFF 758, the sun rises back above the sill into
//   its golden spot, "lamp" -> "golden") = frame 0 (THE LOOP).
// 4 FACES one feeling per line (BEAN: shocked at the bite // proud-ish "only two percent" // horrified as Brainy steals a whole slice //
//   resigned "every single day" // JAW DROP at the price tag // the lamp + phone (cosy) // THE CONTROL ROOM: Brainy cranks THINK to MAX, the
//   meter barely nudges, Brainy SHRUGS // everything stays ON, Brainy leans back with a yawn and it all STAYS lit // BEAN scrolling, blank
//   // THE MEME // proud FOLLOW -> the next morning, sandwich up, Brainy leans in = frame 0).
//   THE MEME ONLY at the peak (597-692): "THE SCROLL FREEZE" (freezeAt): BEAN mid-scroll on the sofa (the phone in BOTH mittens at chest
//   height), Brainy perched on the sofa back behind his shoulder (screen-right) with THE FLOATING BATTERY ICON above its head (FULL + a
//   lightning bolt: batteryAt; it "charges" with a bwee-dun ON "phone charger" 631-640); BEAN slowly LOWERS the phone to his chest (606-620)
//   and turns his head to the LENS (612-628): a DEAD-STILL deadpan stare (626-690: eyes level + round, a flat tiny mouth, no blink); behind him
//   Brainy SIPS a JUICE BOX with a SMUG face (sips 636-652, 666-680); "NEVER UNPLUGS" stamp (ov_stamp, settled ON "never" 657). NEW vs every
//   earlier short (checked src/videos/*: the night-guard nod (hotel), the pillow-crease stare (dreams), the bed-head reboot (alarm), the
//   buffering face, stare, slow clap, statue, secondhand cringe, mirror wink, smug brow wiggle, dead-inside deflate, who-dis chin tuck,
//   totally-normal sip (BEAN sipping: here it is the SIDEKICK's sip while BEAN freezes), smug chew, stare-down, nope, side-eye, proud
//   nightlight, proud parent tear). No spiral eyes, no pinprick pupil, no wink, no jaw drop in the meme (the jaw drop is "most expensive").
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, red nose; a cosy LONG-SLEEVED hoodie (cuffs at both wrists)
// + joggers; ON THE SOFA HE SITS UPRIGHT with a soft CUSHION / folded BLANKET over his lap (drawn in his card), his hands always at CHEST
// height or above); BRAINY "brainy" (see above). No logos, brands, real people, app or platform UI (the phone is a generic slab with soft
// generic tiles; no icons that read as a real app). The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up; blends included; every arm turn through edge-on uses cast.ts safeTurn + shortest-path wrist blends). Prefer
// OPEN palms / fists / MITTENS. BEAN's hands: HOLD (the sandwich at mouth / chest height in BOTH mittens; the phone at CHEST height in BOTH
// mittens, never in the lap), TAP (ONE open flat mitten DOWN onto the lamp puck at chest height), GRIP (the FOLLOW pole at chest height),
// REST (on top of the cushion at chest height). Brainy: GRAB (a pie slice, open mitten round it at its chest / mouth height), PALM (a flat
// open mitten on the THINK dial's face, turning it), SHRUG (both short bent arms out at shoulder height, OPEN palms up), HOLD (the juice box
// in both mittens at mouth height). TA-DA / hello = short bent sleeved arms with OPEN palm mittens at SHOULDER height. No single protruding
// digit in any frame. Arms SHORT and BENT, with SLEEVES (clamp every IK reach: forearm >= 0.7 and <= 1.0 x upper arm; no long tan arm
// curves; never long upright arm tubes with knob tips). Arms never cross faces. Hands NEVER pass in front of anyone's lower belly, hips or
// crotch; transitions travel at CHEST HEIGHT or above. NOTHING stick-, knob- or tube-shaped at belly / hip height (no lamp stems in front of
// him, no cables, no wires, NO CHARGING CABLE ANYWHERE: charging is THE FLOATING BATTERY ICON with a lightning bolt). The phone in BOTH
// mittens at chest height; the sandwich at mouth / chest height. No character directly behind another's hips (Brainy rides ON TOP of his
// head or on the sofa back at SHOULDER height, never lower). No tube / worm fx. No tongue anywhere (open mouths are dark plum with NO pink
// lower fill). No nose-picking. No tall pink capsule silhouettes. No smoking, no alcohol (Brainy's JUICE BOX: an orange carton, a short
// straw). Eyes stay CUTE CARTOON EYES. Faces are never cropped. Signs have poles: the FOLLOW board + pole appear TOGETHER as ONE piece
// (never a bare pole in a fist). Labels >= 6 % of the frame height and READABLE ON their key word ("2%" 27-43, "20%" 107-124, "MON / TUE /
// WED" 155-188, "$$$$" 217-239, "THINK" + "MAX" 362-383, "+1%" 391-414, "ON" 494-516, "NEVER UNPLUGS" 657-690, FOLLOW 698+): SETTLED (no
// scaling, no motion blur) on the key-word frame. No partial words on holds. Slates / labels appear only after the camera LANDS, never
// over a face.
// Watermark + captions + the hook text on (Brainfuel.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft
// lines (the sun comes through the window as SOFT feathered pools). No floating box sets (THE LIVING ROOM is a CLOSED room with a ceiling,
// the window shows a sky + far rooftops; THE CONTROL ROOM is a closed ROUND cockpit with a ceiling + a big round window). Every set has a
// VISIBLE light source (THE SUN DISC in the living-room window at golden hour; the floor lamp + the phone after 314; the monitors + bulbs in
// the control room). No full-black frames.
// World units metres. PLACES (separate world offsets):
//   LIVING (0,0,0)      THE LIVING ROOM (shots 1 + 3 = THE LOOP): a cosy generic living room; THE SOFA against the back wall (-z), BEAN
//                       sitting upright on it (one card, his cushion drawn in it); THE BIG WINDOW in the back wall screen-RIGHT of him (the
//                       sun IN it); THE SIDE TABLE at the sofa's left arm (screen-LEFT) with THE LAMP PUCK, the PHONE, the sandwich PLATE;
//                       THE FLOOR LAMP behind it (only its shade shows above the sofa arm); THE WALL CALENDAR on the wall above-left of the window (above the pie).
//   CTRL (1000,0,0)     THE CONTROL ROOM (shot 2): Brainy's cosy round cockpit (inside BEAN's head): THE CONSOLE (the THINK dial, the
//                       ENERGY meter), the monitor wall round the big round window, the "ON" neon sign, round wall bulbs.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 787;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1259200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;

export const LIVING: V3 = [0, 0, 0];
export const CTRL: V3 = [1000, 0, 0];

/** THE HOOK TEXT (lead overlay, Brainfuel.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT (fade 62-75); its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM (3 lines at HOOK_SIZE @1080). BEAN's
 *  face, BRAINY's face, the sandwich + the sun disc sit below HOOK_CLEAR_Y while it shows (C1hook). FOOD punches on the bite's echo (Brainy's
 *  second chomp ON "two" 27: HOOK_PULSE). */
export const HOOK_LINES = ["YOUR BRAIN", "EATS YOUR", "*FOOD*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [27];
/** THE BREATH (frames, [a, b)): the gap after "...the most expensive thing you own." (ends 260) before "Now the weird part" (314): the price
 *  tag pops away, the camera glides back to C1turn, THE SUN SINKS toward the sill (cause), BEAN puts the sandwich down on the side-table plate
 *  (296-304), his mitten goes to the lamp puck (304-314). CAP_OFF = captions hidden 0-50 (the hook text says it). */
export const PAUSE: [number, number] = [260, 314];
export const CAP_OFF: [number, number] = [0, 50];
/** THE LOOP grid: 787 frames (a prime) = 1259200 samples = 40 beats x 31480 samples EXACTLY. LOOP_N = 20 whole idle cycles per loop (CYC_P =
 *  39.35 frames = 1.31 s: breathing, the bulbs' twinkle, motes); BEAT_P = CYC_P / 2 = 19.675 frames = 91.5 BPM, 40 beats per loop (frame 0 =
 *  a downbeat; beat b at sample b x 31480). Every periodic idle in a looping shot (1, 3) is written as cyc(f, k) (k whole, or a whole
 *  fraction of LOOP_N like 1 / 20, 1 / 10, 1 / 5, 1 / 4, 1 / 2) or is still at 0 and 787. Frame periods are NOT whole numbers: never use
 *  f % CYC_P. */
export const LOOP_N = 20;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE LIVING ROOM ("golden" -> THE TURN 304-320 -> "lamp"; C1hook STILL 0-66 -> glide 66-86 -> C1pie STILL 86-200 -> glide
  //      200-214 -> C1tag STILL 214-268 -> glide 268-290 -> C1turn STILL 290-326 -> THE PUSH 326-342 (RIDE) into his head under THE BRAINY
  //      WIPE 330-351; HARD CUT 342 under it) ----
  your: 0,        // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: golden hour, a cosy living room, the SUN DISC low in the big window;
                  //   BEAN BIG on the sofa (upright, cushion over his lap) holding a BIG SANDWICH in both mittens at MOUTH height, and BRAINY
                  //   (hat-sized, sitting ON his head) leaning down taking a HUGE BITE out of it (biteAt.bite 1 at 0: its mouth ON the bread);
                  //   BEAN's SHOCKED face (eyes wide, brows up, an "o" (plum, no tongue)). Faces, sandwich + sun below HOOK_CLEAR_Y. Motion
                  //   from frame 1 (the chomp, crumbs, breathing, motes)
  brain: 8,       //   the chomp: Brainy pulls back with a big chunk (a bite mark appears ON 3), chews happily 4-40 (cheeks full)
  only: 20,
  two: 27,        // "TWO PERCENT OF YOUR BODY": THE BODY GAUGE (ov_labels: a cream card with a cute gingerbread-person outline labelled
  percent: 33,    //   "BODY" + a tiny "2%" chip on its head: settled by 26, readable 27-50, out 56-62); Brainy's second little chomp ON 27
  of: 43,         //   (HOOK_PULSE: FOOD punches); BEAN lowers the sandwich to chest height 66-84
  your2: 46,
  body: 50,
  // glide 66-86 (C1pie: BEAN + Brainy + THE ENERGY PIE floating beside his head, screen-right) ----
  but: 90,        // "BUT IT EATS TWENTY PERCENT OF YOUR ENERGY.": THE ENERGY PIE (a big round pizza-like pie on a plate, 5 equal slices, a
  it: 96,         //   cute "lightning" crust pattern: body) pops in 88-96 floating at head height beside BEAN (PIE_C); ON "eats" 99 BRAINY
  eats: 99,       //   leans over and GRABS ONE WHOLE SLICE (pieAt.grab 99-106) with an open mitten; ON "twenty percent" 107-124 the big "20%"
  twenty: 107,    //   label (ov_labels: settled by 106) beside the gap; Brainy gulps the slice 112-140 (cheeks full); BEAN horrified
  percent2: 116,
  energy: 131,
  every: 155,     // "EVERY SINGLE DAY.": THE WALL CALENDAR flips (dayAt) MON -> TUE (158), -> WED (168), -> THU (178); each flip the pie
  single: 166,    //   REFILLS (pieAt.refill) and Brainy grabs + gulps another slice (pieAt.grab 160 / 170 / 180); BEAN resigned (a flat
  day: 176,       //   sigh); still C1pie; the pie pops away 196-204
  // glide 200-214 (C1tag: closer on BEAN + Brainy) ----
  its: 207,       // "IT'S THE MOST EXPENSIVE THING YOU OWN.": THE PRICE TAG (a big cream tag "$$$$" on a short ribbon loop hung on Brainy's
  most: 217,      //   head: cast) drops in 210-216 and swings, SETTLED by 222, readable 217-262; ON "expensive" 223 a KA-CHING sparkle; BEAN's
  expensive: 223, //   JAW DROPS 220-250 (tagAt.jaw: an "O" mouth, plum, no tongue); Brainy proud; the tag pops away 266-274
  own: 250,
  // THE BREATH 260-314: glide 268-290 to C1turn (wide: the window + the side table + the lamp in frame); THE SUN SINKS (sunAt 284-312);
  //   BEAN sets the sandwich on the side-table plate (296-304), his RIGHT open mitten taps the round LAMP PUCK (lampAt.press 304-314)
  now: 314,       // "NOW THE WEIRD PART.": THE FLOOR LAMP CLICKS ON (lampAt.on: 0.4 ON 314, overshoot 316, settled 320), the sun is below
  the2: 320,      //   the sill: "golden" -> "lamp" 304-320; he picks the PHONE up off the side table (both mittens, chest height 316-324),
  weird: 323,     //   ITS SCREEN LIGHTS (scrollAt.screen 318-326): blue glow on his face; THE PUSH 326-342 into his head + THE BRAINY WIPE
  part: 331,
  // ---- shot 2 THE CONTROL ROOM (HARD CUT 342 under the wipe; C2room STILL 342-420 -> glide 420-440 -> C2wide STILL 440-544; "ctrl") ----
  cut1: 342,
  thinking: 362,  // "THINKING REALLY HARD": THE THINK INSERT (ov_think: a round porthole top-right: BEAN chest-up with a WORKSHEET "2+2=?"
  really: 374,    //   held at chest height, SWEATING, brows knotted: thinkDialAt.insert 354-420); in the cockpit Brainy (at the console)
  hard: 383,      //   puts a flat open mitten on the big round THINK dial's face and TURNS it to MAX (thinkDialAt.turn 364-383: SETTLED at
                  //   MAX ON "hard" 383; small kick 383)
  barely: 391,    // "BARELY COSTS EXTRA.": the big ENERGY METER (a round gauge + a digital "20%" readout) only NUDGES 20 -> 21
  costs: 402,     //   (meterAt.pct: ticks to 21 at 394-398) + a tiny "+1%" chip (ov_labels: settled by 401, readable 402-418); Brainy looks at
  extra: 414,     //   it, looks at us, SHRUGS (open palms up at shoulder height 406-424); the dial eases back to normal 424-440
  // glide 420-440 (C2wide: the whole cockpit: the monitor wall + the round window + the bulbs + THE "ON" SIGN) ----
  most2: 449,     // "MOST OF THAT ENERGY IS SPENT JUST STAYING SWITCHED ON...": Brainy leans back in its chair with a big cosy YAWN
  energy2: 465,   //   (monitorsAt.yawn 452-490) but EVERY monitor + bulb STAYS LIT (monitorsAt.on 1 always; a soft hum); ON "staying
  staying: 494,   //   switched on" 494-516 THE "ON" NEON SIGN (a board on the wall, no pole) glows up (monitorsAt.sign: settled bright by
  switched: 504,  //   494, a gentle pulse after 516)
  on: 516,
  // ---- shot 3 THE LIVING ROOM (HARD CUT 544; "lamp"; C3sofa STILL 544-578 -> glide 578-597 -> C3meme STILL 597-745 -> glide 745-764 ->
  //      C3morn (BEAN to the side table) -> glide 764-784 -> C1hook STILL 784-787; "lamp" -> THE NEXT-MORNING time-lapse 752-772 -> "golden") ----
  cut2: 544,
  even: 546,      // "EVEN WHILE YOU SCROLL.": BEAN on the sofa in the lamp light SCROLLING (the phone in both mittens at chest height: a
  while: 554,     //   flat open mitten SWIPES up the screen ON 546 / 554 / 560 / 564: scrollAt.swipe; no thumb), blank face, the blue
  you2: 560,      //   screen-glow; Brainy on his head, eyes half-glazed too (cute, never droopy-lidded: a soft "o"); a tiny "20%" chip
  scroll: 564,    //   floats by Brainy 548-590 (meterAt.chip, optional)
  // glide 578-597 (closer: C3meme); Brainy hops from his head onto the sofa back by his shoulder (brainyAt.hop 580-596) ----
  your4: 597,     // "YOUR BRAIN IS BASICALLY A PHONE CHARGER THAT NEVER UNPLUGS.": THE MEME "THE SCROLL FREEZE" 597-692 (freezeAt; see the
  brain2: 603,    //   header): THE FLOATING BATTERY ICON above Brainy (batteryAt: pops 599-605, FULL + a bolt); BEAN scrolls 597-606, LOWERS
  basically: 614, //   the phone to his chest 606-620, turns to the LENS 612-628, the dead-still DEADPAN STARE 626-690; Brainy's juice box
  phone: 631,     //   (616-692) + SIPS (636-652, 666-680) + SMUG; ON "phone charger" 631-640 the battery CHARGES (batteryAt.bolt: the bolt
  charger: 640,   //   pulses, bwee-dun); ON "never unplugs" 657-665 "NEVER UNPLUGS" stamp (ov_stamp: freezeAt.stamp settled exactly 1 from
  never: 657,     //   656, held to 690, out 690-696)
  unplugs: 665,
  follow: 698,    // "FOLLOW for more weird body FACTS.": the PHONE turns into the FOLLOW sign with a sparkle (692-698: followAt.sign: the
  facts: 737,     //   board + pole as ONE piece scaling about BEAN's RIGHT fist at CHEST height, the board above / screen-LEFT of his head
                  //   (FOLLOW_C)); a proud grin + a nod (706-722); Brainy raises the juice box (cheers) at shoulder height
  loop: 745,      // THE LOOP: the sign POOFS (745-753); THE NEXT MORNING 752-772: his free RIGHT mitten taps the lamp puck (750-758: the
                  //   lamp clicks OFF 758), the sun RISES back above the sill (sunAt), "lamp" -> "golden", the calendar flips THU -> FRI
                  //   -> SAT -> SUN -> MON (dayAt), a FRESH sandwich on the plate (sparkle 756-762), BEAN picks it up (760-770) to mouth
                  //   height (770-780), Brainy hops back onto his head (760-776) and leans in (776-787) = frame 0's bite; the camera glides
                  //   via C3morn (764) back to C1hook (784)
  end: 787,
} as const;

export type Look = "golden" | "lamp" | "ctrl";
export type Place = "living" | "ctrl";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 342, look: "golden", place: "living", light: "golden" }, // THE LIVING ROOM: "Your brain is only two percent ... the most expensive thing you own. Now the weird part." + THE PUSH + THE BRAINY WIPE
  { id: 2, a: 342, b: 544, look: "ctrl", place: "ctrl", light: "golden" },   // THE CONTROL ROOM (HARD CUT under the wipe): "Thinking really hard ... staying switched on..."
  { id: 3, a: 544, b: 787, look: "lamp", place: "living", light: "golden" }, // THE LIVING ROOM (HARD CUT): "even while you scroll. ... Follow for more weird body facts." + THE MEME + THE LOOP
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 342 is hidden under THE BRAINY WIPE overlay) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "lamp", 304, 320, "living"],   // THE TURN: the sun sinks below the sill + THE LAMP CLICK 314 + the phone screen 318-326
  ["lamp", "golden", 752, 772, "living"],   // THE NEXT-MORNING time-lapse back to frame 0's golden hour (the lamp clicks OFF 758)
];
/** shots that share another shot's (frozen) sun: the shot-3 living room uses the hook's view (one world bearing; THE LOOP 3 == 1) */
export const SUN_FROM: Record<number, number> = { 3: 1 };
export const CUTS = [342, 544];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the hook (1) + the end (3) share the living room + the hook camera; THE LOOP: the shot-3 state at 787 == the shot-1 state at 0 */
export const inHook = (id: number) => id === 1 || id === 3;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every living-room shot (1, 3) */
export const inLiving = (id: number) => inPlace(id, "living");
/** THE CONTROL ROOM (2) */
export const inCtrl = (id: number) => inPlace(id, "ctrl");
/** (compat names) */
export const inRoom = inLiving;
export const inBrain = inCtrl;
/** which 3D layer Brainfuel.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
export const k1 = (f: number, K: number[][]) => keys(f, K)[0];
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 52 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 26 per loop: loop-safe) + the
 *  beat index 0..25 */
export const beatPh = (f: number) => cyc(f, 2);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 2) / TOTAL);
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
// ---------------- BEAN's BODY CONTRACT (the buzz / name / itch / chills / blink / past BEAN, unchanged: ONE design, fixed lengths) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (cast_rl_limb rlArm + cast_tn_hand: one renderer, one
 *  sleeve, one skin tone, one ink weight, one finger-level hand set; the forearm ALWAYS drawn from the pyjama cuff to the hand). In bed he
 *  lies in ONE rolled card (see THE BEDROOM contract): the same proportions. */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (= 1.57; kit compat) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
export const ARM_Y = SHOULDER_Y + 0.01;
/** THE FINGER-LEVEL HAND (cast_tn_hand.ts, inherited: ONE design for BEAN's hands): palm PALM_M + four separate 3-joint fingers (index FING_M,
 *  middle MID_M, FING_W wide, nails) + a thumb. HAND LAW (CHANNEL SAFETY, the highest priority): NO pose may read as an obscene gesture in ANY
 *  frame (blends + twists included): NEVER a lone upright MIDDLE finger, no "rock horns", no palm-in "V", no fist with the middle knuckle
 *  raised. NO POINT is planned; if one is ever added it is cast_tn_hand "point" (the INDEX straight, middle + ring + little CURLED, the THUMB
 *  visible), the hand in 3/4, at chest / shoulder height. BEAN's hands are OPEN (resting ON TOP of the quilt at chest height), a FIST, the
 *  FOLLOW GRIP (chest height) or a short "no" sweep (open palms down at chest height), blended PER JOINT (all curls together). Every twist
 *  through edge-on goes through cast.ts `safeTurn`; arm moves blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two
 *  far-apart solutions: no flips). Arms never tangle or cross a face. THE CREW use round mitten hands (open / press / lift / ta-da / shrug:
 *  same rules; ta-da = OPEN palm mittens with NO thumb bump at shoulder height, splayed outward, arms short + bent). */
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
/** THE LIVING ROOM (local to LIVING; shots 1 + 3). A cosy, CLOSED, generic living room (floor GROUND_Y, x LV_X0..LV_X1, back wall LV_BACK_Z,
 *  front wall LV_FRONT_Z behind every camera, a flat ceiling LV_CEIL). THE SOFA against the back wall (SOFA_X0..SOFA_X1 along x, SOFA_Z0
 *  (its back, at the wall) .. SOFA_Z1 (the seat's front edge), seat top SEAT_Y, back top SOFA_BACK_Y, arm tops SOFA_ARM_Y). BEAN sits
 *  UPRIGHT on its LEFT seat (screen-left): ONE window card (cast) in the plane z = BEAN_CARD_Z, his seat point BEAN_SEAT_O, his head centre
 *  BEAN_HEAD_SIT, chest line BEAN_CHEST_Y (his hands never below it), mouth BEAN_MOUTH_Y; the LAP CUSHION / folded blanket is drawn IN his
 *  card (top CUSHION_Y). THE SIDE TABLE (round, SIDE_C its floor centre, SIDE_R, top SIDE_TOP = his chest-height reach) at the sofa's left
 *  arm, on it: THE LAMP PUCK (PUCK_C, PUCK_R: a round push button), THE PHONE's rest spot (PHONE_REST), THE SANDWICH PLATE (PLATE_C, PLATE_R).
 *  THE FLOOR LAMP behind the side table + the sofa arm (LAMP_C its foot, LAMP_SHADE the drum shade centre at LAMP_H: only the SHADE shows
 *  above the arm; its stem stays hidden behind the table + the arm: nothing stick-shaped beside his hips). THE BIG WINDOW (WINDOW_C, WINDOW_W
 *  x WINDOW_H, the sill top at SILL_Y) in the back wall screen-RIGHT of BEAN: the golden-hour sky + far rooftops, THE SUN DISC low in it (it
 *  sinks below SILL_Y at THE TURN). THE WALL CALENDAR (CAL_C, CAL_W x CAL_H) on the wall between BEAN and the window, above the pie. THE ENERGY PIE floats at head height
 *  beside him (PIE_C, PIE_R, tilted PIE_TILT toward the lens). BRAINY's perches: ON his head (BRAINY_HEAD_PERCH = its soles) and on the sofa
 *  back by his left shoulder (BRAINY_BACK_PERCH, shot 3 meme), hat-sized (BRAINY_LIV_SC x the blob size). The FOLLOW board above / screen-LEFT
 *  of his head (FOLLOW_C). */
export const LV_X0 = -2.6, LV_X1 = 2.6, LV_BACK_Z = -1.5, LV_FRONT_Z = 4.5, LV_CEIL = 2.7;
export const SOFA_X0 = -1.08, SOFA_X1 = 0.95, SOFA_Z0 = LV_BACK_Z + 0.05, SOFA_Z1 = -0.18, SEAT_Y = 0.45, SOFA_BACK_Y = 0.98, SOFA_ARM_Y = 0.66;
export const BEAN_CARD_Z = -0.5;
export const BEAN_SEAT_O: V3 = [-0.6, SEAT_Y, BEAN_CARD_Z];
export const BEAN_HEAD_SIT: V3 = [-0.6, 1.3, BEAN_CARD_Z];
export const BEAN_CHEST_Y = 0.95, BEAN_MOUTH_Y = 1.2, CUSHION_Y = 0.86;
export const SIDE_C: V3 = [-1.29, GROUND_Y, -0.6], SIDE_R = 0.2, SIDE_TOP = 0.86;
export const PUCK_C: V3 = [-1.17, SIDE_TOP, -0.5], PUCK_R = 0.06;
export const PHONE_REST: V3 = [-1.3, SIDE_TOP, -0.6];
export const PLATE_C: V3 = [-1.37, SIDE_TOP, -0.7], PLATE_R = 0.1;
export const LAMP_C: V3 = [-1.66, GROUND_Y, -1.15], LAMP_H = 1.45;
export const LAMP_SHADE: V3 = [LAMP_C[0], LAMP_H, LAMP_C[2]];
export const WINDOW_C: V3 = [0.6, 1.55, LV_BACK_Z], WINDOW_W = 1.0, WINDOW_H = 1.0;
export const SILL_Y = WINDOW_C[1] - WINDOW_H / 2;
export const CAL_C: V3 = [-0.24, 2.0, LV_BACK_Z + 0.03], CAL_W = 0.6, CAL_H = 0.7;
export const PIE_C: V3 = [0.02, 1.3, -0.32], PIE_R = 0.28, PIE_TILT = 1.0;
/** BRAINY in the living room: the blob kit's figure scaled by BRAINY_LIV_SC (~0.36 m tall), its soles ON BEAN's head top / on the sofa back */
export const BRAINY_LIV_SC = 0.36;
export const BRAINY_HEAD_PERCH: V3 = [-0.6, 1.5, BEAN_CARD_Z + 0.04];
export const BRAINY_BACK_PERCH: V3 = [-0.04, SOFA_BACK_Y, -1.05];
export const FOLLOW_C: V3 = [-0.8, 1.98, -0.42], FOLLOW_W = 0.8, FOLLOW_H = 0.3;
/** the living room's keys: the low golden SUN through the window (from the back, slightly screen-right) + the FLOOR LAMP (from screen-left,
 *  behind the sofa arm) after THE TURN */
export const LIV_SUN_BEARING = 262, LIV_SUN_EL = 7;
export const LIV_LAMP_BEARING = 215, LIV_LAMP_EL = 32;
/** THE BRAINY WIPE's start on screen (fraction of the frame: x from the left, y from the top) = where Brainy / BEAN's head projects at 330 (cam
 *  pass) */
export const WIPE_SCR: [number, number] = [0.5, 0.42];
/** THE OVERLAY LABELS (ov_labels.tsx; fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): THE BODY
 *  GAUGE card (its "2%" chip), the "20%" label (beside the pie's gap), the "+1%" chip (beside the ENERGY meter); clear of faces, the hook
 *  band 0-75 (.125-.36) and the watermark corner (cam pass) */
export const GAUGE_SCR: [number, number, number] = [0.8, 0.715, 0.078];
export const PCT_SCR: [number, number, number] = [0.85, 0.5, 0.075];
export const PLUS_SCR: [number, number, number] = [0.8, 0.74, 0.065];
/** THE THINK INSERT (ov_think.tsx; centre x, y, radius as a fraction of the frame WIDTH): top-right in C2room, never over Brainy's face */
export const THINK_SCR: [number, number, number] = [0.55, 0.205, 0.2];
/** THE "NEVER UNPLUGS" STAMP (ov_stamp.tsx; centre x, y, cap height fraction): above BEAN's head in C3meme, clear of both faces + the battery */
export const STAMP_SCR: [number, number, number] = [0.5, 0.3, 0.065];

/** THE CONTROL ROOM (local to CTRL; shot 2): Brainy's cosy ROUND cockpit inside BEAN's head: a round room (the curved wall a circle of radius
 *  CT_R round CT_CENTER, the floor at GROUND_Y, a domed / flat round ceiling at CT_CEIL), the back of the curve at CT_BACK_Z. THE BIG ROUND
 *  WINDOW (CTWIN_C, CTWIN_R: the view out of BEAN's eyes = the lamp-lit living room, painted) in the back wall, ringed by THE MONITOR WALL
 *  (MONITORS: [x, y, w, h] rects on the curved back wall, all ALWAYS lit: soft generic graphs, waves, dots; no text, no logos), THE "ON"
 *  NEON SIGN (ONSIGN_C, ONSIGN_W x ONSIGN_H: a BOARD on the wall above the window, no pole), a ring of round glowing WALL BULBS set in the
 *  trim at BULB_Y (no strings, no wires). THE CONSOLE (CONSOLE_C floor centre, CONSOLE_W x CONSOLE_D, top CONSOLE_TOP = Brainy's chest) in
 *  FRONT of Brainy (between Brainy and the lens: it hides its lower half): THE THINK DIAL (DIAL_C its face centre, DIAL_R, its face tilted
 *  DIAL_TILT up toward the lens: a big round flat dial with a fat pointer PAINTED on its face, turned by a flat palm ON the face: NO knob
 *  stick) + its "THINK" plate on the console front (THINK_LABEL_C, THINK_LABEL_W x THINK_LABEL_H; "MAX" printed at the dial's end stop),
 *  THE ENERGY METER (METER_C its face centre, METER_R: a big round gauge on a short wide base on the console, "ENERGY" + a fat digital "20%"
 *  readout on its face). BRAINY sits in its round chair behind the console (BRAINY_SEAT = its soles, full blob size BLOB_H). */
export const CT_CENTER: V3 = [0, GROUND_Y, -0.4], CT_R = 2.2, CT_CEIL = 2.95;
export const CT_BACK_Z = CT_CENTER[2] - CT_R;
export const BLOB_H = 1.0, BLOB_CHEST_Y = 0.6;
export const CONSOLE_C: V3 = [0, GROUND_Y, -0.45], CONSOLE_W = 1.9, CONSOLE_D = 0.5, CONSOLE_H = 0.62;
export const CONSOLE_TOP = GROUND_Y + CONSOLE_H;
export const BRAINY_SEAT: V3 = [-0.3, GROUND_Y, -1.0];
/** Brainy's chair seat top (its soles sit here: cast CHAIR_DY) */
export const CHAIR_SEAT_Y = 0.48;
export const DIAL_C: V3 = [-0.62, CONSOLE_TOP + 0.03, -0.42], DIAL_R = 0.17, DIAL_TILT = 0.7;
export const THINK_LABEL_C: V3 = [-0.36, 0.42, CONSOLE_C[2] + CONSOLE_D / 2 + 0.005], THINK_LABEL_W = 0.92, THINK_LABEL_H = 0.34;
export const METER_C: V3 = [0.66, CONSOLE_TOP + 0.46, -0.55], METER_R = 0.25;
export const CTWIN_C: V3 = [0, 1.62, CT_BACK_Z + 0.02], CTWIN_R = 0.66;
export const MONITORS: [number, number, number, number][] = [
  [-1.25, 1.95, 0.5, 0.34], [-1.3, 1.45, 0.46, 0.32], [-1.2, 0.98, 0.42, 0.28], [1.25, 1.95, 0.5, 0.34], [1.3, 1.45, 0.46, 0.32],
  [1.2, 0.98, 0.42, 0.28], [-0.97, 2.43, 0.4, 0.24], [0.97, 2.43, 0.4, 0.24],
];
export const ONSIGN_C: V3 = [0, 2.45, CT_BACK_Z + 0.25], ONSIGN_W = 0.9, ONSIGN_H = 0.5;
export const BULB_Y = 2.82;
/** the control room's key: the warm-cool screen light from the monitor wall (from behind Brainy, high) + a soft front fill */
export const CT_KEY_BEARING = 75, CT_KEY_EL = 38;

// ---------------- anchors (world) ----------------
const Lv = (x: number, y: number, z: number): V3 => at(LIVING, x, y, z);
const Ct = (x: number, y: number, z: number): V3 => at(CTRL, x, y, z);
/** BEAN's seat point (world): BEAN_SEAT_O in every living-room shot (he never leaves the sofa) */
export const beanSeatAt = (_id: number, _t: number): V3 => Lv(...BEAN_SEAT_O);
/** BEAN's head centre at rest (world): the contract line cast follows (fx / lightfx guards; cast headAt is the drawn one) */
export const beanHeadPt = (): V3 => Lv(...BEAN_HEAD_SIT);
/** THE LIVING ROOM's contract points (world) */
export const puckPt = (): V3 => Lv(PUCK_C[0], PUCK_C[1] + 0.03, PUCK_C[2]);
export const phoneRestPt = (): V3 => Lv(...PHONE_REST);
export const platePt = (): V3 => Lv(...PLATE_C);
export const lampShadePt = (): V3 => Lv(...LAMP_SHADE);
export const windowPt = (): V3 => Lv(...WINDOW_C);
export const calPt = (): V3 => Lv(...CAL_C);
export const piePt = (): V3 => Lv(...PIE_C);
/** THE CONTROL ROOM's contract points (world) */
export const consolePt = (): V3 => Ct(CONSOLE_C[0], CONSOLE_TOP, CONSOLE_C[2]);
export const dialPt = (): V3 => Ct(...DIAL_C);
export const thinkLabelPt = (): V3 => Ct(...THINK_LABEL_C);
export const meterPt = (): V3 => Ct(...METER_C);
export const ctrlWinPt = (): V3 => Ct(...CTWIN_C);
export const onSignPt = (): V3 => Ct(...ONSIGN_C);
/** a monitor's centre (world; i into MONITORS: x along the curved back wall, its z ON the curve) */
export const monitorPt = (i: number): V3 => { const [x, y] = MONITORS[i]; return Ct(x, y, CT_CENTER[2] - Math.sqrt(Math.max(0, CT_R * CT_R - x * x)) + 0.06); };

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never in THE MEME 597-692, never near frame 0 / 787) */
export const BLINKS = [44, 141, 196, 286, 556, 588, 712, 733];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** BRAINY's blinks (none in the meme's smug sips, none near 0 / 787) */
export const BLOB_BLINKS = [70, 150, 238, 300, 372, 432, 472, 522, 572, 726];
const blinkOf = (L: number[], t: number) => { const f = t * FPS; let b = 0; for (const p of L) b = Math.max(b, lidEnv(f, p)); return b; };
export const blobBlinkAt = (t: number) => blinkOf(BLOB_BLINKS, t);

/** THE SANDWICH + THE BITE (shots 1 + 3; cast draws the sandwich in BEAN's mittens + Brainy's chomp; b's plate holds it when put down):
 *  lean (0..1 Brainy leaning DOWN from his head to bite: 1 ON frame 0 (its mouth ON the bread) -> pulls back with a chunk by 8; the second
 *  chomp ON "two" 27 (22-34); THE LOOP lean-in 776-787 (1 at 787 == frame 0)), chomp (envelope ON 3 + 27: the CRUNCH), bites (bite marks in
 *  the sandwich: 0 at 0-3 (fresh), 1 from 3, 2 from 28; the fresh next-day sandwich has 0), chew (0..1 Brainy's full cheeks 4-62), hold
 *  (0..1 the sandwich in BEAN's BOTH mittens: shot 1 0-296; set down on the plate 296-304; shot 3 picked up 760-770), high (0..1: 1 = at
 *  MOUTH height (0-66, 770-787), 0 = at CHEST height), plate (0..1 the sandwich lies on the side-table PLATE: shot 1 from 304; shot 3 the
 *  FRESH one 758-770), fresh (envelope ON 758: the fresh sandwich's sparkle), shock (0..1 BEAN's SHOCKED face: 1 at 0, easing 40-56; back
 *  778-787). THE LOOP: biteAt(787 / FPS) == biteAt(0). */
export const biteAt = (t: number) => {
  const f = t * FPS;
  if (f >= 342 && f < 544) return { lean: 0, chomp: 0, bites: 0, chew: 0, hold: 0, high: 0, plate: 0, fresh: 0, shock: 0 };
  if (f < 342) {
    return { lean: Math.max(k1(f, [[0, 1], [5, 0.2], [9, 0]]), k1(f, [[22, 0], [26, 0.75], [29, 0.75], [34, 0]])), chomp: Math.max(wob(f, 3, 1, 4), wob(f, 27, 0.8, 4)),
      bites: f < 3 ? 0 : f < 28 ? 1 : 2, chew: k1(f, [[4, 0], [8, 1], [56, 1], [62, 0]]), hold: 1 - k1(f, [[296, 0], [304, 1]]),
      high: 1 - k1(f, [[66, 0], [84, 1]]), plate: k1(f, [[300, 0], [304, 1]]), fresh: 0, shock: 1 - k1(f, [[40, 0], [56, 1]]) };
  }
  return { lean: k1(f, [[776, 0], [787, 1]]), chomp: 0, bites: 0, chew: 0, hold: k1(f, [[760, 0], [770, 1]]), high: k1(f, [[770, 0], [780, 1]]),
    plate: f < 756 ? 0 : 1 - k1(f, [[760, 0], [770, 1]]), fresh: wob(f, 758, 1, 5), shock: k1(f, [[778, 0], [787, 1]]) };
};
/** THE ENERGY PIE (shot 1; body draws the pie + plate, cast the slice in Brainy's mitten): on (0..1 pops in 88-96 floating at PIE_C after
 *  C1pie lands, pops away 196-204), n (whole slices ON the plate: 5, or 4 after a grab until the refill), grab (0..1 the current slice lifted
 *  from its gap (slice index 0 = the screen-left upper slice, nearest Brainy) to Brainy's mitten + mouth: 99-106 / 160-164 / 170-174 / 180-184),
 *  gulp (0..1 the slice disappearing into Brainy's mouth: 112-140 / quick e+4..e+9), refill (envelope ON 157 / 167 / 177: the gap refills with
 *  a pop + sparkle), day (0..3 which grab this is). Cast reads grab / gulp; body hides slice 0 while n == 4. */
export const PIE_GRABS = [99, 160, 170, 180];
export const pieAt = (t: number) => {
  const f = t * FPS;
  const on = f < 88 || f >= 204 ? 0 : f < 196 ? k1(f, [[88, 0], [93, 1.1], [96, 1]]) : popOut(f, 196, 204);
  let day = -1;
  for (let i = 0; i < PIE_GRABS.length; i++) if (f >= PIE_GRABS[i]) day = i;
  if (day < 0) return { on, n: 5, grab: 0, gulp: 0, refill: 0, day: 0 };
  const e = PIE_GRABS[day], first = day === 0, nxt = PIE_GRABS[day + 1];
  const refilled = nxt !== undefined && f >= nxt - 3;
  const grab = refilled ? 0 : first ? k1(f, [[e, 0], [e + 7, 1]]) : k1(f, [[e, 0], [e + 4, 1]]);
  const gulp = refilled ? 0 : first ? k1(f, [[e + 13, 0], [e + 41, 1]]) : k1(f, [[e + 4, 0], [e + 9, 1]]);
  return { on, n: refilled ? 5 : 4, grab, gulp, refill: nxt !== undefined ? wob(f, nxt - 3, 1, 4) : 0, day };
};
/** THE WALL CALENDAR (body; shots 1 + 3): page (float: 0 MON .. 7 = MON again; floor % 7 = the page showing, the fraction = the curl of the
 *  page flipping over), day (the showing page's text), next. MON until 156; flips -> TUE 156-160, -> WED 166-170, -> THU 176-180 ("every
 *  single day"); THU in shot 3; THE NEXT-MORNING time-lapse 752-772 flips THU -> FRI -> SAT -> SUN -> MON (4 flips x 5 frames) = frame 0. */
export const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
export const dayAt = (t: number) => {
  const f = t * FPS;
  const fl = (a: number) => k1(f, [[a, 0], [a + 4, 1]]);
  const page = f < 752 ? fl(156) + fl(166) + fl(176) : 3 + 4 * k1(f, [[752, 0], [772, 1]]);
  const i = Math.floor(page + 1e-6), c = page - i;
  return { page, curl: c, day: DAYS[((i % 7) + 7) % 7], next: DAYS[(((i + 1) % 7) + 7) % 7] };
};
/** THE PRICE TAG (cast: a big cream tag "$$$$" (>= 6 %) on a short ribbon loop hung over Brainy's head; shot 1): on (0..1 it DROPS in from
 *  above 210-216, readable 217-262, pops away 266-274), swing (rad: a damped swing after the drop, still by 222: SETTLED on "most" 217 ..
 *  "expensive" 223 within 0.03 rad), ka (envelope ON "expensive" 223: the KA-CHING sparkle), jaw (0..1 BEAN's JAW DROP 219-252: an "O",
 *  plum, no tongue). */
export const tagAt = (t: number) => {
  const f = t * FPS;
  const on = f < 210 || f >= 274 ? 0 : f < 266 ? k1(f, [[210, 0], [216, 1]]) : popOut(f, 266, 274);
  return { on, swing: f < 216 || f >= 266 ? 0 : 0.22 * Math.exp(-(f - 216) / 3.2) * Math.sin((f - 216) * 0.9), ka: wob(f, 223, 1, 6),
    jaw: k1(f, [[219, 0], [223, 1], [252, 1], [262, 0]]) };
};
/** THE SUN (living room; sets_room paints the disc IN the window, looks / lightfx the warm patches): up (0..1: 1 = the golden spot low above
 *  the sill (frame 0), 0 = sunk BELOW the sill: shot 1 1 -> 0 over 284-312 (THE TURN's visible cause, on the still C1turn); shot 3 0 -> 1
 *  over 752-772 (THE NEXT MORNING)). THE LOOP: sunAt(787) == sunAt(0). */
export const sunAt = (t: number) => {
  const f = t * FPS;
  const up = f < 342 ? 1 - k1(f, [[292, 0], [312, 1]]) : f < 544 ? 0 : k1(f, [[752, 0], [772, 1]]);
  return { up, set: 1 - up };
};
/** THE FLOOR LAMP + ITS PUCK (body draws the puck + lamp object, lightfx the glow, cast BEAN's tapping mitten; living room): press (0..1
 *  BEAN's RIGHT open flat mitten DOWN on the puck at chest height: 304-314 held to 316, up by 320; the loop's OFF tap 750-762), on (the lamp:
 *  0 before 314, CLICKS ON 314: 0.4 on the frame, overshoot 1.2 at 316, settled 1 by 320; OFF 758 -> 0 by 764), click (envelope ON 314 /
 *  758). */
export const lampAt = (t: number) => {
  const f = t * FPS;
  if (f >= 342 && f < 544) return { press: 0, on: 1, click: 0 };
  return { press: Math.max(k1(f, [[304, 0], [310, 1], [316, 1], [320, 0]]), k1(f, [[751, 0], [755, 1], [758, 1], [762, 0]])),
    on: f < 314 ? 0 : f < 758 ? k1(f, [[314, 0.4], [316, 1.2], [320, 1]]) : 1 - k1(f, [[758, 0], [764, 1]]), click: Math.max(wob(f, 314, 1, 3), wob(f, 758, 1, 3)) };
};
/** THE THINK DIAL + THE THINK INSERT (shot 2; body draws the dial + plate, cast Brainy's palm, ov_think the insert): palm (0..1 Brainy's flat
 *  open mitten ON the dial's face 360-386), turn (0..1 the dial's pointer from NORMAL (0) to MAX (1) 364-383, SETTLED at MAX ON "hard" 383,
 *  held, eased back 424-440), max (envelope ON 383: a little ratchet bounce + the small kick), insert (0..1 THE THINK INSERT puffs in 354-360
 *  (after the iris has opened), pops away 416-422), sweat (0..1 BEAN in the insert: worksheet "2+2=?", sweat drops, knotted brows 362-418). */
export const thinkDialAt = (t: number) => {
  const f = t * FPS;
  if (f < 342 || f >= 544) return { palm: 0, turn: 0, max: 0, insert: 0, sweat: 0 };
  const insert = f < 354 || f >= 422 ? 0 : f < 416 ? k1(f, [[354, 0], [358, 1.1], [360, 1]]) : popOut(f, 416, 422);
  return { palm: k1(f, [[358, 0], [364, 1], [386, 1], [392, 0]]), turn: k1(f, [[364, 0], [380, 1.04], [383, 1], [424, 1], [440, 0]]), max: wob(f, 383, 1, 4),
    insert, sweat: k1(f, [[362, 0], [372, 1], [412, 1], [418, 0]]) };
};
/** THE ENERGY METER (shot 2; body) + its chips: pct (the readout: 20, nudging to 21 at 394-397 ("barely"), back to 20 at 444-452), shown
 *  (Math.round(pct): the digits drawn), needle (0..1 = pct / 100 on the round gauge), bip (envelope ON 397: the tiny meter bip), plus1 (0..1
 *  the "+1%" chip (ov_labels): pops 395-400, SETTLED exactly 1 from 400 (before "costs" 402), held to 418, out 418-424), chip (0..1 shot 3's
 *  optional tiny "20%" chip by Brainy 548-590 (fx: "even while you scroll" it's still 20 %)). */
export const meterAt = (t: number) => {
  const f = t * FPS;
  const pct = f >= 342 && f < 544 ? 20 + k1(f, [[394, 0], [397, 1], [444, 1], [452, 0]]) : 20;
  const plus1 = f < 395 || f >= 424 ? 0 : f < 418 ? k1(f, [[395, 0], [398, 1.1], [400, 1]]) : popOut(f, 418, 424);
  return { pct, shown: Math.round(pct), needle: pct / 100, bip: wob(f, 397, 1, 4), plus1, chip: f >= 544 ? k1(f, [[548, 0], [554, 1], [584, 1], [590, 0]]) : 0 };
};
/** THE OVERLAY LABELS (ov_labels.tsx; global frame): gauge (THE BODY GAUGE card + its "2%" chip, GAUGE_SCR: pops 20-26 (1.1 overshoot),
 *  SETTLED exactly 1 from 26, held to 56, out 56-62), pct (the big "20%" label beside the pie's gap, PCT_SCR: pops 100-106, SETTLED 1 from
 *  106, held to 140, out 140-146), plus1 (= meterAt.plus1: the "+1%" chip beside the ENERGY meter, PLUS_SCR). Shot 1 / shot 2 only. */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  const pop = (a: number, b: number) => (f < a || f >= b + 6 ? 0 : f < b ? k1(f, [[a, 0], [a + 4, 1.1], [a + 6, 1]]) : popOut(f, b, b + 6));
  return { gauge: pop(20, 56), pct: pop(100, 140), plus1: meterAt(t).plus1 };
};
/** THE CONTROL ROOM's ALWAYS-ON gear (shot 2; body draws the monitors + ON sign, sets the bulbs, lightfx the glows): on (1: EVERY monitor +
 *  bulb is lit the whole shot: they NEVER switch off), ph (the screens' content scroll phase: t-based, shot 2 has cuts both sides), sign
 *  (the "ON" neon sign's brightness: 0.75, swelling to 1 over 486-494 (SETTLED bright ON "staying" 494), a gentle hum-pulse after 516),
 *  yawn (0..1 Brainy leans back in its chair + a big cosy yawn 452-490: "even at rest" everything stays ON), hum (1: the hum bed). */
export const monitorsAt = (t: number) => {
  const f = t * FPS;
  const s = 0.75 + 0.25 * k1(f, [[486, 0], [494, 1]]);
  return { on: 1, ph: t, sign: f > 516 ? s * (0.94 + 0.06 * Math.cos(((f - 516) / 18) * Math.PI * 2)) : s, yawn: k1(f, [[452, 0], [462, 1], [484, 1], [492, 0]]), hum: 1 };
};
/** THE PHONE + THE SCROLL (cast draws the phone in BEAN's mittens; lightfx its screen-glow; shots 1 + 3): held (0..1 in BOTH mittens at
 *  CHEST height: shot 1 picked up off the side table 316-324; shot 3 from 544 until it turns into the FOLLOW sign 692-698), screen (0..1
 *  the screen ON: 318-326 (blue glow on his face), off as it becomes the sign), swipe (0..1 a sawtooth: ONE flat open mitten (his LEFT,
 *  screen-right) swiping UP the screen, 6 frames per swipe, on SWIPES), n (swipes so far), lift (0..1 the phone held a little higher (upper
 *  chest) while scrolling; lowered to mid-chest by freezeAt.lower). */
export const SWIPES = [546, 554, 560, 564, 572, 582, 590, 597, 602];
export const scrollAt = (t: number) => {
  const f = t * FPS;
  if (f >= 342 && f < 544) return { held: 0, screen: 0, swipe: 0, n: 0, lift: 0 };
  if (f < 342) return { held: k1(f, [[316, 0], [324, 1]]), screen: k1(f, [[318, 0], [326, 1]]), swipe: 0, n: 0, lift: 0 };
  let sw = 0, n = 0;
  for (const s of SWIPES) if (f >= s) { n++; sw = f < s + 6 ? smooth((f - s) / 6) : 0; }
  const out = k1(f, [[692, 0], [698, 1]]);
  return { held: 1 - out, screen: 1 - k1(f, [[686, 0], [692, 1]]), swipe: sw, n, lift: 1 - k1(f, [[606, 0], [620, 1]]) };
};
/** THE FLOATING BATTERY ICON (fx; shot 3 meme): on (0..1 pops in above Brainy 599-605 (after C3meme lands), held, out 690-696), level (1:
 *  FULL, always), bolt (0..1 the lightning bolt's glow: 0.35 idle, PULSING bright ON "phone charger" 631-640 (the bwee-dun), back to 0.35 by
 *  646), charge (envelope ON 631). No cable, no plug, ever. */
export const batteryAt = (t: number) => {
  const f = t * FPS;
  const on = f < 599 || f >= 696 ? 0 : f < 690 ? k1(f, [[599, 0], [603, 1.1], [605, 1]]) : popOut(f, 690, 696);
  return { on, level: 1, bolt: f < 631 ? 0.35 : k1(f, [[631, 0.35], [634, 1], [640, 1], [646, 0.35]]), charge: wob(f, 631, 1, 6) };
};
/** THE MEME "THE SCROLL FREEZE" (shot 3; BEAN + Brainy + ov_stamp): scroll (0..1 still scrolling 597-606), lower (0..1 BEAN slowly LOWERS
 *  the phone to mid-chest 606-620), turn (0..1 his head turns from the phone to the LENS 612-628, held through FOLLOW, back to frame 0's
 *  pose 745-772), stare (0..1 the DEAD-STILL deadpan stare 626-690: eyes level + round, a flat tiny mouth, NO blink, nothing moves but
 *  breathing), juice (0..1 Brainy holds its JUICE BOX in both mittens at mouth height 612-745, gone in the poof 745-753), sip (0..1 the straw
 *  at its mouth: 636-652, 666-680), smug (0..1 Brainy's smug face (a closed-eye satisfied smile, a little brow raise) 628-710), stamp (the
 *  "NEVER UNPLUGS" stamp's scale: stampAt 657 = SETTLED exactly 1 from 656, held to 690, shrinking away 690-696). */
export const freezeAt = (t: number) => {
  const f = t * FPS;
  if (f < 544) return { scroll: 0, lower: 0, turn: 0, stare: 0, juice: 0, sip: 0, smug: 0, stamp: 0 };
  return { scroll: f < 606 ? 1 : 1 - k1(f, [[606, 0], [608, 1]]), lower: k1(f, [[606, 0], [620, 1]]) * (1 - k1(f, [[692, 0], [700, 1]])),
    turn: k1(f, [[612, 0], [628, 1], [745, 1], [772, 0]]), stare: k1(f, [[626, 0], [628, 1], [690, 1], [694, 0]]),
    juice: k1(f, [[612, 0], [618, 1]]) * (1 - k1(f, [[745, 0], [753, 1]])), sip: Math.max(k1(f, [[636, 0], [640, 1], [648, 1], [652, 0]]), k1(f, [[666, 0], [670, 1], [676, 1], [680, 0]])),
    smug: k1(f, [[628, 0], [634, 1], [700, 1], [710, 0]]), stamp: f >= 696 ? 0 : stampAt(f, 657) * (f < 690 ? 1 : popOut(f, 690, 696)) };
};
/** FOLLOW + THE LOOP (shot 3; BEAN): sign (0..1.08 THE PHONE TURNS INTO THE FOLLOW SIGN with a sparkle 692-698 (the board + pole ONE piece
 *  scaling about his RIGHT fist at CHEST height; the board above / screen-LEFT of his head at FOLLOW_C); SETTLED 1 from 698; shrinking in the
 *  poof 745-753), sparkle (envelope ON 692), grin (0..1 a proud grin 698-750), nod (-1..1 a little nod 706-722), poof (0..1 745-753), cheer
 *  (0..1 Brainy raises its juice box at SHOULDER height 702-740). */
export const followAt = (t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, sparkle: 0, grin: 0, nod: 0, poof: 0, cheer: 0 };
  if (f < 544) return Z;
  const poof = k1(f, [[745, 0], [753, 1]]);
  return { sign: f < 692 || f >= 753 ? 0 : k1(f, [[692, 0], [696, 1.08], [698, 1]]) * (1 - poof), sparkle: wob(f, 692, 1, 5), grin: k1(f, [[698, 0], [702, 1], [742, 1], [750, 0]]),
    nod: f > 706 && f < 722 ? Math.sin(((f - 706) / 16) * Math.PI * 2) * 0.5 : 0, poof, cheer: k1(f, [[702, 0], [708, 1], [736, 1], [742, 0]]) };
};
/** BRAINY's whereabouts + moods (cast; every shot): onHead (0..1 living room: 1 = sitting ON BEAN's head (BRAINY_HEAD_PERCH), 0 = on the sofa
 *  back by his shoulder (BRAINY_BACK_PERCH); hops head -> back 580-596, back -> head 760-776), hop (0..1 the hop arc's height), glaze (0..1
 *  shot 3's scroll daze 546-580: a soft "o", eyes round (never droopy-lidded)), shrug (0..1 THE SHRUG 406-426: both short bent arms out at
 *  SHOULDER height, OPEN palms up), yawn (= monitorsAt.yawn), proud (0..1 the price-tag pride 216-262). */
export const brainyAt = (t: number) => {
  const f = t * FPS;
  const onHead = f < 544 ? 1 : 1 - k1(f, [[580, 0], [596, 1]]) + k1(f, [[760, 0], [776, 1]]);
  const hop = f >= 544 ? Math.max(Math.sin(Math.PI * clamp01((f - 580) / 16)), Math.sin(Math.PI * clamp01((f - 760) / 16))) : 0;
  return { onHead, hop, glaze: f >= 544 ? k1(f, [[546, 0], [552, 1], [574, 1], [580, 0]]) : 0, shrug: f >= 342 && f < 544 ? k1(f, [[406, 0], [412, 1], [420, 1], [426, 0]]) : 0,
    yawn: f >= 342 && f < 544 ? monitorsAt(t).yawn : 0, proud: f < 342 ? k1(f, [[216, 0], [222, 1], [256, 1], [264, 0]]) : 0 };
};
/** BRAINY's soles (world): the control room = its chair (BRAINY_SEAT, full size); the living room = its perch (hat-sized, BRAINY_LIV_SC),
 *  blended along the hop (an arc of hop x 0.12 m) */
export const brainySoles = (id: number, t: number): V3 => {
  if (SHOTS[id - 1].place === "ctrl") return Ct(...BRAINY_SEAT);
  const B = brainyAt(t), u = smooth(B.onHead), A = BRAINY_BACK_PERCH, H = BRAINY_HEAD_PERCH;
  return Lv(A[0] + (H[0] - A[0]) * u, A[1] + (H[1] - A[1]) * u + 0.12 * B.hop, A[2] + (H[2] - A[2]) * u);
};
/** BRAINY's size (figure scale): 1 in the control room, BRAINY_LIV_SC in the living room */
export const brainyScale = (id: number) => (SHOTS[id - 1].place === "ctrl" ? 1 : BRAINY_LIV_SC);
/** THE BRAINY WIPE (ov_wipe.tsx overlay, global frame; the hard cut 342 happens under full cover): grow (0..1 a soft round LILAC IRIS with
 *  cute squiggle lines + cream sparkles + a soft glowing rim swells from Brainy / BEAN's head (x0, y0 = WIPE_SCR) to cover the whole frame
 *  330-336), cover (0..1: 1 over 336-346), open (0..1 the iris OPENS from the centre 346-351, revealing THE CONTROL ROOM), spin (rad: the
 *  squiggles' slow swirl). Outside 330-351: nothing. Never black. */
export const wipeAt = (f: number) => {
  const on = f >= 330 && f < 351, grow = smooth((f - 330) / 6), open = smooth((f - 346) / 5);
  return { on, grow: on ? grow : 0, open: on ? open : 0, cover: !on ? 0 : f < 336 ? grow : f < 346 ? 1 : 1 - open, spin: (f - 330) * 0.06, x0: WIPE_SCR[0], y0: WIPE_SCR[1] };
};
/** BEAN's face moods per line (cast; shots 1 + 3; one feeling per line): shock (= biteAt.shock), proud ("only two percent" 20-50: a smug
 *  little smile), horror (Brainy steals the slice 99-150: eyes wide, a wobbly frown), resigned ("every single day" 155-200: a flat sigh,
 *  brows sagging (eyes stay round: never half-lids)), jaw (= tagAt.jaw), cosy (the lamp + phone 316-342: a content little smile, the blue
 *  glow), blank (scrolling 546-606: a blank soft face, eyes on the phone), stare (= freezeAt.stare), grin (= followAt.grin). */
export const beanMoodAt = (t: number) => {
  const f = t * FPS;
  if (f >= 342 && f < 544) return { shock: 0, proud: 0, horror: 0, resigned: 0, jaw: 0, cosy: 0, blank: 0, stare: 0, grin: 0 };
  return { shock: biteAt(t).shock, proud: f < 342 ? k1(f, [[20, 0], [26, 1], [50, 1], [60, 0]]) : 0, horror: f < 342 ? k1(f, [[99, 0], [103, 1], [146, 1], [154, 0]]) : 0,
    resigned: f < 342 ? k1(f, [[155, 0], [162, 1], [196, 1], [206, 0]]) : 0, jaw: tagAt(t).jaw, cosy: f < 342 ? k1(f, [[316, 0], [322, 1]]) : 0,
    blank: f >= 544 ? k1(f, [[544, 1], [600, 1], [608, 0]]) : 0, stare: freezeAt(t).stare, grin: followAt(t).grin };
};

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
/** the "Upside Down" palette, kept whole as the KIT base (the copied kits read these names) */
const KIT_PAL = {
  skin: "#ffcfa6", skinDk: "#e8a27e", hair: "#7a4a2a", hoodie: "#2ab4a8", hoodieDk: "#1a8a80", tee: "#ffffff", jeans: "#2a3a6a", jeansDk: "#1c2848",
  sneaker: "#f8f6f0", sneakerSole: "#d8d4cc", ink: "#241726", sweat: "#bfe8ff", cheek: "#ff9a9a", lid: "#ffcfa6", lash: "#241726", mouthDk: "#5a1e2a",
  grass: "#7cc04a", grassDk: "#3e8a3a", grassLit: "#c8e070", hill: "#5a8a5a", valley: "#8aa0d8", farHill: "#9a8ac8", town: "#e8a090",
  tree: "#3e9a4a", treeDk: "#25603a", trunk: "#7a4e30", skyLow: "#ffb070", skyHigh: "#a890d8", sun: "#ffd890", daisy: "#ffffff", daisyEye: "#ffd23a",
  tuft: "#7cc04a", tuftDk: "#3e8a3a", tuftRoot: "#8a5a3a",
  cloud: "#ffffff", cloudShade: "#e6e8f4",
  velvet: "#9a2a4a", velvetDk: "#5e1a34", curtain: "#b8304a", curtainDk: "#7a1a30", gold: "#e8b84a", goldDk: "#a8782a", brass: "#d8a83a", brassDk: "#8a6a2a",
  cinemaFloor: "#8a5a3a", runner: "#c8304a", seat: "#c8304a", seatDk: "#8a1a30", seatTrim: "#fff0d8", lensGlass: "#fff2c8", lensGlassDk: "#e8c070",
  screen: "#fff4e0", screenFrame: "#e8b84a", desk: "#2a9a90", deskDk: "#1a6a64", button: "#e8303a", buttonHi: "#ff8a8a", buttonDk: "#a8182a",
  dial: "#fff8e8", reel: "#3a3a4a", sconce: "#ffe0a0",
  brainy: "#ff9ab8", brainyDk: "#e06a8e", brainFold: "#e06a8e", cap: "#e0303a", capBand: "#ffd23a", waistcoat: "#c8303a", waistcoatDk: "#8a1a2a", sleeve: "#fff0dc", button2: "#ffd23a",
  wallpaper: "#2e6a4a", wallpaperB: "#3e7a5a", wood: "#6a3a24", woodDk: "#44220f", rug: "#8a2a3a", rugB: "#d8a860", duskSky: "#6a5aa8", duskSkyLow: "#d890a8",
  chandelier: "#d8a83a", shade: "#fff4e0", flame: "#ffd27a", flameBlue: "#7ab0ff", book: "#a8302a", bookB: "#2a5a8a", bookC: "#d8a83a", globe: "#5aa0c8",
  sciSkin: "#ffc8a0", sciSkinDk: "#e09a78", moustache: "#4a2a18", sciHair: "#5a3a22", tweed: "#8a5a3a", tweedDk: "#5e3a22", shirt: "#fffaf0", bowtie: "#d8243a",
  trousers: "#7a7a88", shoe: "#5a3a22", goggleRim: "#d8a83a", goggleRimDk: "#8a6a2a", goggleGlass: "#d8f0ff", strap: "#7a4a2a",
  china: "#ffffff", chinaRim: "#3a6ad8", tea: "#b8742a", teaHi: "#e8a860", paper: "#f4ecd8", paperInk: "#8a8070",
  hatStand: "#5e3a22", bowler: "#2a2430", velvetCushion: "#5a2a6a", pedestal: "#6a3a24",
  plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", calendar: "#fff8ec", calRed: "#e8303a", calInk: "#241726",
  gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a",
  spark: "#fff6c8", sparkGold: "#ffd23a", star: "#ffe25a", poof: "#ffffff", stampRed: "#e0242a", follow: "#ff4a6a", followText: "#ffffff",
  // (glyph / kit compat names)
  plate: "#fff4dc", plateCream: "#fff4dc", card: "#ffffff",
};
/** "Dreams"' things. BEAN: FULL PYJAMAS (pj / pjDk periwinkle, pjStar cream stars, cuffs pjCuff at both wrists + ankles); the same head (skin,
 *  messy brown hair, red nose); in bed the PILLOW (pillow / pillowDk) + THE QUILT (quilt / quiltDk patchwork with quiltB / quiltC squares,
 *  quiltEdge piping) drawn in his card; the PILLOW CREASE (crease). THE BEDROOM: night-blue + dawn-cream walls (bedWall / bedWallDk, a star
 *  wallpaper dot wallStar), a honey wood bed + headboard (bedWood / bedWoodDk), the mattress side (mattress), a sage nightstand (stand /
 *  standDk), THE ALARM CLOCK (alarm red body, alarmDk, alarmFace cream, alarmHand ink, the brass bells bell / bellDk), THE NIGHT-LIGHT
 *  (nightLight / nightLightGlow), the window frame (winFrame), curtains (curtainBd / curtainBdDk), a round rug (rugBd), THE MOON (moon /
 *  moonGlow), the night sky (nightSky / nightSkyLow), far roofs (roof). THE DREAM BUBBLES (bubble cream-white, bubbleRim lilac, bubbleShine)
 *  + the dreams (pancake / pancakeDk / butter / syrup, dragon / dragonDk / dragonBelly, cake / cakeB / frosting / cherry, cloudPink, duck /
 *  duckBeak, balloon / balloonDk / basket). THE COUNTER (countBg / countInk / countRim). THE DREAM WIPE (wipeA / wipeB / wipeGlow). THE DREAM
 *  CINEMA: plum walls (cnWall / cnWallDk), velvet curtains (velvet / velvetDk), gold trim (gold / goldDk), a warm carpet (carpet / carpetDk),
 *  sconces (sconce / sconceGlow), seats (seat / seatDk), THE SCREEN (screenBlank / screenFrame), THE PROJECTOR (proj / projDk, projBrass,
 *  reel / reelHub, projLamp warm), THE CONSOLE (console / consoleDk / consoleTop), THE SAVE ROCKER (rockOn green / rockOnLit, rockOff red /
 *  rockOffLit, rockText cream, saveLabel cream plate + saveInk), THE REC LAMP (recOff dark plum-red glass, recOn hot red, recText cream,
 *  recBox), THE SAVED DREAMS BOX (box / boxDk wood, boxLabel brass plate, boxInk, cobweb, dust / dustDk), THE POLAROID (polaroid frame).
 *  THE CREW: operator lavender (crew / crewDk) + night-cap (nightcap / nightcapDk, pompom), projectionist mint (crew1 / crew1Dk) + cap (cap /
 *  capDk), headsets (headset / headsetPad). The FOLLOW sign = the pink pill. */
export const DM_PAL = {
  ...KIT_PAL,
  // (glyph / kit compat: the "Bones" / "Past" names the shared glyphs read)
  greyTuft: "#c8c8d0", partyHat: "#ff4a8a", partyHatB: "#ffd23a", pompom: "#ffffff", badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a",
  crossRed: "#e8242a", vest: "#c8ff3a", mug: "#ffffff", mugDk: "#c8c8d0", coffee: "#7a4a2a",
  // BEAN in bed
  pj: "#8aa4ec", pjDk: "#5a74c4", pjStar: "#fff4c8", pjCuff: "#fff4e4", pillow: "#fffaf2", pillowDk: "#d8d0e4", crease: "#e06a6a",
  quilt: "#ffcf5a", quiltDk: "#d89a2a", quiltB: "#ff8a8a", quiltC: "#5ac8b8", quiltEdge: "#fff4e4",
  // THE BEDROOM
  bedWall: "#a8b4e8", bedWallDk: "#7a84c0", wallStar: "#fff4c8", bedFloor: "#c8945a", bedFloorDk: "#94643a", bedWood: "#d8a060", bedWoodDk: "#a06a30", mattress: "#f4ecf8",
  stand: "#8ac0a0", standDk: "#5a9070", alarm: "#e8403a", alarmDk: "#a8202a", alarmFace: "#fff8ec", alarmHand: "#241726", bell: "#e8b84a", bellDk: "#a8782a",
  nightLight: "#ffd88a", nightLightGlow: "#ffe8b0", winFrame: "#fff4e4", curtainBd: "#f2a0b8", curtainBdDk: "#c07090", rugBd: "#7ac0d8",
  moon: "#fff6d8", moonGlow: "#e8f0ff", nightSky: "#2a3a7a", nightSkyLow: "#4a5aa8", roof: "#4a3a6a",
  // THE DREAM BUBBLES + the dreams
  bubble: "#fffaff", bubbleRim: "#b8a0e8", bubbleShine: "#ffffff", pancake: "#f0b860", pancakeDk: "#c8843a", butter: "#fff08a", syrup: "#b8642a",
  dragon: "#6ad08a", dragonDk: "#3a9a5a", dragonBelly: "#fff0b8", cake: "#ffd8e8", cakeB: "#ffb0c8", frosting: "#ffffff", cherry: "#e8303a",
  cloudPink: "#ffe0f0", duck: "#ffd83a", duckBeak: "#ff8a2a", balloon: "#ff5a6a", balloonDk: "#c8303a", basket: "#c8945a",
  // THE COUNTER + THE DREAM WIPE
  countBg: "#fff4dc", countInk: "#2a1c3a", countRim: "#ffd23a", wipeA: "#e8dcff", wipeB: "#fff4fa", wipeGlow: "#fffbe8",
  // THE DREAM CINEMA
  cnWall: "#8a4a7a", cnWallDk: "#5a2a52", carpet: "#b8304a", carpetDk: "#801c34", sconceGlow: "#ffe0a0",
  screenBlank: "#fff4e0", proj: "#3aa8a0", projDk: "#24786e", projBrass: "#e8b84a", projLamp: "#fff0c0",
  console: "#3a4a8a", consoleDk: "#24305e", consoleTop: "#5a6aaa",
  rockOn: "#2aa85a", rockOnLit: "#7affa8", rockOff: "#c8303a", rockOffLit: "#ff6a6a", rockText: "#fff8ec", saveLabel: "#fff4dc", saveInk: "#241726",
  recOff: "#4a1a26", recOn: "#ff2a2a", recText: "#fff4e0", recBox: "#2e2e3e",
  box: "#c8945a", boxDk: "#8a5a2a", boxLabel: "#e8c060", boxInk: "#241726", cobweb: "#f4f4ff", dust: "#c8c0d0", dustDk: "#8a8298", polaroid: "#fffdf6",
  // THE CREW
  crew: "#9a9af0", crewDk: "#6a68c0", crew1: "#7ad8c0", crew1Dk: "#3aa890", nightcap: "#4a6ad8", nightcapDk: "#2a44a8", headset: "#2e2e3e", headsetPad: "#ff8a5a",
  cap: "#ffd23a", capDk: "#d8a81a",
};
/** "Hotel"'s things (on top of the dreams kit palette DM_PAL, which the inherited BEAN card + bedroom kits read). BEAN: the same FULL
 *  PYJAMAS (pj / pjDk / pjStar / pjCuff) under a crisp HOTEL DUVET (duvet white / duvetDk, a teal bed RUNNER across the foot: runner /
 *  runnerDk) on a big hotel pillow (pillow). THE HOTEL ROOM: warm greige walls (htWall / htWallDk) with a teal accent wall behind the bed
 *  (htAccent / htAccentDk), a tall padded HEADBOARD (headboard / headboardDk), a patterned carpet (htCarpet / htCarpetDk), dark walnut
 *  furniture (walnut / walnutDk), the brass bedside lamp + cream shade (lampBrass / lampShade / lampGlow), THE ROOM KEY (keyBrass) + its fob
 *  (fob / fobInk), the wall clock (clockFace / clockRim / clockHand), the door (door / doorDk), the "DO NOT DISTURB" hanger (hanger /
 *  hangerInk / hangerMoon), the window (winFrame), the city outside (city / cityDk / cityLit / cityLitWarm), the dusk sky (duskSky /
 *  duskSkyLow / sunset) + the night sky (nightSky / nightSkyLow / moon). THE BRAIN HOUSE: the thatch roof = BEAN's hair (thatch / thatchDk),
 *  cream plaster walls (bhWall / bhWallDk), warm wooden floor + base (bhWood / bhWoodDk), the cut-away trim (bhTrim), the knoll (knoll /
 *  knollDk), far hills (hill), stars (star); THE GABLE PLATES (plateBg / plateInk / plateRim from the kit, the "LEFT" glow plateGlow); THE DESK (desk /
 *  deskDk), THE WAKE UP BUTTON (wake / wakeLit / wakeDk / wakeBase, its plate wakePlate / wakeInk), THE SOUND-METER (meterFace / meterGreen /
 *  meterYellow / meterRed / needle / meterRim), THE DESK LAMP (dlamp / dlampShade / dlampGlow), the mug + cocoa (mug / cocoa), Lefty's +
 *  Righty's little beds (bedBlue / bedPink), Righty's night-light (nightLight). THE BLOBS: LEFTY periwinkle (lefty / leftyDk) + navy SECURITY
 *  CAP (guardCap / guardCapDk, a gold star badge capStar) + HEADLAMP (headlamp / headlampLens / headlampGlow, band headlampBand); RIGHTY
 *  peach (righty / rightyDk) + a striped night-cap (rcap / rcapB, pompom). THE HEAD WIPE (wipeA night-blue / wipeB / wipeStar / wipeRim: HT_PAL overrides the dreams lilac),
 *  THE FASTER STAMP (fast / fastDk / fastInk, speed lines speed), THE GUARD INSERT (insertRim / insertBg). */
export const HT_PAL = {
  ...DM_PAL,
  duvet: "#fbf8f2", duvetDk: "#d8d2e0", runner: "#2a8a8a", runnerDk: "#1a6064",
  htWall: "#e8dcc8", htWallDk: "#b8a890", htAccent: "#3a8a8e", htAccentDk: "#24646a", headboard: "#d8c4a8", headboardDk: "#a8906e",
  htCarpet: "#7a5a7a", htCarpetDk: "#4e3a52", walnut: "#7a4a2e", walnutDk: "#4e2c18",
  lampBrass: "#d8a83a", lampShade: "#fff0d0", lampGlow: "#ffd890", keyBrass: "#e8b84a", fob: "#c8303a", fobInk: "#fff4dc",
  clockFace: "#fff8ec", clockRim: "#3a3a4a", clockHand: "#241726", door: "#a8744a", doorDk: "#6e4a2a",
  hanger: "#fff4dc", hangerInk: "#2a1c3a", hangerMoon: "#ffd23a",
  city: "#3a3a6a", cityDk: "#24244a", cityLit: "#ffe08a", cityLitWarm: "#ffb85a",
  duskSky: "#ff9a6a", duskSkyLow: "#ffc890", sunset: "#ffb050",
  thatch: "#7a4a2a", thatchDk: "#4e2c18", bhWall: "#fff0dc", bhWallDk: "#d8c0a0", bhWood: "#c8945a", bhWoodDk: "#8a5a2a", bhTrim: "#fff8ec",
  knoll: "#4a8a5a", knollDk: "#2a5a3a", hill: "#3a4a7a", star: "#fff4c8",
  plateGlow: "#ffe08a",
  desk: "#8a5a3a", deskDk: "#5a3a22", wake: "#d8242a", wakeLit: "#ff5a4a", wakeDk: "#8a1018", wakeBase: "#3a3a4a", wakePlate: "#fff4dc", wakeInk: "#2a1c3a",
  meterFace: "#fff8ec", meterGreen: "#4ac86a", meterYellow: "#ffd23a", meterRed: "#e8303a", needle: "#241726", meterRim: "#3a3a4a",
  dlamp: "#3a8a8e", dlampShade: "#ffe8a8", dlampGlow: "#ffd890", cocoa: "#7a4a2a",
  bedBlue: "#8ab0e8", bedPink: "#ffb8c8",
  lefty: "#9aa8f0", leftyDk: "#6a74c4", guardCap: "#2a3466", guardCapDk: "#1a2048", capStar: "#ffd23a",
  headlamp: "#3a3a4a", headlampLens: "#fff8d0", headlampGlow: "#fff0b0", headlampBand: "#2a2a3a",
  righty: "#ffc0a0", rightyDk: "#e08a6a", rcap: "#ff8aa8", rcapB: "#fff4ec",
  wipeA: "#2a3a7a", wipeB: "#3a4a9a", wipeStar: "#fff4c8", wipeRim: "#ffe8a8",
  fast: "#ffd23a", fastDk: "#e0a01a", fastInk: "#2a1c3a", speed: "#ffffff", insertRim: "#ffe8a8", insertBg: "#2a3466",
};
/** "Brainfuel"'s things (on top of HT_PAL, which the inherited kits read). BEAN: a cosy HOODIE (hoodie / hoodieDk, cuffs hoodCuff at both
 *  wrists) + joggers (jog / jogDk); his LAP CUSHION (cushion / cushionDk, a folded blanket blanket / blanketDk). BRAINY: soft LILAC-GREY
 *  (brainy / brainyDk, squiggle lines brainySq: NEVER pink), rosy cheeks, a little BIB (bib / bibDk). THE LIVING ROOM: warm cream walls
 *  (lvWall / lvWallDk) with a sage accent (lvAccent / lvAccentDk), a honey wood floor (lvFloor / lvFloorDk), a round rug (lvRug / lvRugB), THE
 *  SOFA (sofa / sofaDk, cushions sofaCush), THE SIDE TABLE (side / sideDk), THE LAMP PUCK (puck / puckLit), THE FLOOR LAMP shade (lampShade
 *  from HT_PAL, lampBase), the window frame (winFrame), the golden sky (goldSky / goldSkyLow / sunset) + far rooftops (roofs / roofsDk), THE
 *  WALL CALENDAR (cal / calTop red / calInk), THE PLATE (plate / plateDk). THE SANDWICH (bread / breadDk / crust, lettuce, tomato, cheese).
 *  THE ENERGY PIE (pieCrust / pieCrustDk, pieSauce, pieCheese / pieCheeseDk, pieBolt: little cream lightning squiggles on the crust, piePlate).
 *  THE PRICE TAG (tag cream / tagInk / tagRibbon). THE PHONE (phone / phoneDk, screen / screenGlow, tiles tileA..tileD: generic soft tiles).
 *  THE CONTROL ROOM: navy-plum curved walls (ctWall / ctWallDk), a teal floor (ctFloor / ctFloorDk), brass trim (brass from the kit), THE
 *  CONSOLE (console / consoleDk / consoleTop), THE THINK DIAL (dial / dialDk / dialPointer, dialMax red end stop), its plate (thinkPlate /
 *  thinkInk), THE ENERGY METER (meterFace from HT_PAL, meterRim, meterGreen / meterYellow / meterRed, readout lcd / lcdDigit), THE MONITORS
 *  (monBezel / monScreen / monGlowA / monGlowB / monGlowC), THE "ON" SIGN (onBoard / onNeon / onGlow), THE WALL BULBS (bulb / bulbGlow), the
 *  round window view (ctView). OVERLAYS: THE BODY GAUGE (gaugeCard / gaugeInk / gaugeFill / chip / chipInk), "20%" (pctBg / pctInk), "+1%"
 *  (plusBg / plusInk), THE THINK INSERT (thinkRim / thinkBg, worksheet paper / paperInk, sweat), THE STAMP (stampRed / stampInk), THE BRAINY
 *  WIPE (wipeA lilac / wipeB / wipeSq / wipeStar / wipeRim: overrides HT_PAL's night-blue). FX: THE BATTERY ICON (battery / batteryDk /
 *  batteryFill green / bolt yellow / boltGlow), crumbs (crumb), sweat (sweat), sparkles. THE JUICE BOX (juice / juiceDk / juiceStraw). */
export const EN_PAL = {
  ...HT_PAL,
  hoodie: "#e86a4a", hoodieDk: "#b8442e", hoodCuff: "#fff0e0", jog: "#4a5a8a", jogDk: "#323e66",
  cushion: "#ffd27a", cushionDk: "#e0a040", blanket: "#7ac0b0", blanketDk: "#4a9080",
  brainy: "#c8bee0", brainyDk: "#9a8cbc", brainySq: "#8a7aac", bib: "#fff4dc", bibDk: "#e0d0b0",
  lvWall: "#f4e4cc", lvWallDk: "#c8b090", lvAccent: "#8ab89a", lvAccentDk: "#5a8a6a", lvFloor: "#c8945a", lvFloorDk: "#94643a", lvRug: "#e0705a", lvRugB: "#ffe0b0",
  sofa: "#3a8a9a", sofaDk: "#24646e", sofaCush: "#4aa0b0", side: "#a8744a", sideDk: "#6e4a2a", puck: "#fff4e4", puckLit: "#ffe08a", lampBase: "#3a3a4a",
  goldSky: "#ffb060", goldSkyLow: "#ffd890", sunset: "#ffb050", roofs: "#8a5a7a", roofsDk: "#5a3a5a",
  cal: "#fff8ec", calTop: "#e8403a", calInk: "#241726", plate: "#ffffff", plateDk: "#c8c8d8",
  bread: "#f2c27a", breadDk: "#c8904a", crust: "#a8642a", lettuce: "#7cc04a", tomato: "#e8403a", cheese: "#ffd23a",
  pieCrust: "#e8a860", pieCrustDk: "#b8742a", pieSauce: "#e0503a", pieCheese: "#ffd84a", pieCheeseDk: "#e8a81a", pieBolt: "#fff4dc", piePlate: "#f4f0ff",
  tag: "#fff4dc", tagInk: "#2a7a3a", tagRibbon: "#e8403a",
  phone: "#2e2e3e", phoneDk: "#1a1a26", screen: "#7ad0ff", screenGlow: "#a8e4ff", tileA: "#ff8a8a", tileB: "#ffd23a", tileC: "#7ad08a", tileD: "#b8a0ff",
  ctWall: "#3a3466", ctWallDk: "#262248", ctFloor: "#2a6a74", ctFloorDk: "#1a4a54", console: "#5a5aa8", consoleDk: "#3a3a7a", consoleTop: "#7a7ac8",
  dial: "#fff8ec", dialDk: "#c8c0b0", dialPointer: "#241726", dialMax: "#e8303a", thinkPlate: "#fff4dc", thinkInk: "#2a1c3a",
  meterRim2: "#3a3a4a", lcd: "#1e2a24", lcdDigit: "#7aff9a",
  monBezel: "#24243a", monScreen: "#1a3a5a", monGlowA: "#5ad8ff", monGlowB: "#7aff9a", monGlowC: "#ffd27a",
  onBoard: "#2a2440", onNeon: "#ff5a8a", onGlow: "#ffb0c8", bulb: "#fff0c0", bulbGlow: "#ffe08a", ctView: "#e8a070",
  gaugeCard: "#fff4dc", gaugeInk: "#2a1c3a", gaugeFill: "#c8bee0", chip: "#ffd23a", chipInk: "#2a1c3a", pctBg: "#ffd23a", pctInk: "#2a1c3a",
  plusBg: "#7aff9a", plusInk: "#1e2a24", thinkRim: "#ffe8a8", thinkBg: "#fff4e4", paper: "#ffffff", paperInk: "#2a3a7a",
  stampInk: "#ffffff", wipeA: "#c8bee0", wipeB: "#e4dcf4", wipeSq: "#8a7aac", wipeStar: "#fff4c8", wipeRim: "#fff8ec",
  battery: "#2e2e3e", batteryDk: "#1a1a26", batteryFill: "#4ad86a", bolt: "#ffe23a", boltGlow: "#fff6b0", crumb: "#c8904a",
  juice: "#ffa21e", juiceDk: "#d8661a", juiceStraw: "#7ad0ff",
};
/** (kit compat: glyph.ts reads BN_PAL) */
export const BN_PAL = EN_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word (THE PUSH 326-342 into his head is a travel that ends under THE
// BRAINY WIPE).
// Key-word frames: Your 0 brain 8 is 16 only 20 TWO 27 PERCENT 33 of 43 your 46 body 50 | (glide 66-86) but 90 it 96 EATS 99 TWENTY 107
// PERCENT 116 of 124 your 127 energy 131 | EVERY 155 SINGLE 166 DAY 176 | (glide 200-214) It's 207 the 214 MOST 217 EXPENSIVE 223 thing 239
// you 245 own 250 [THE BREATH 260-314: glide 268-290 -> C1turn; the sun sinks 284-312] NOW 314 (THE LAMP CLICK) the 320 weird 323 part 331
// [THE PUSH 326-342 + THE BRAINY WIPE 330-351, HARD CUT 342] | THINKING 362 REALLY 374 HARD 383 BARELY 391 COSTS 402 EXTRA 414 | (glide
// 420-440) Most 449 of 457 that 459 energy 465 is 476 spent 480 just 488 STAYING 494 SWITCHED 504 ON 516 | even 546 (HARD CUT 544, lamp-lit
// living room) while 554 you 560 SCROLL 564 | (glide 578-597) Your 597 brain 603 is 610 basically 614 a 628 PHONE 631 CHARGER 640 that 651
// NEVER 657 UNPLUGS 665 [THE MEME 597-692] | FOLLOW 698 for 709 more 714 weird 720 body 729 FACTS 737 | THE LOOP glide 745-764 C3morn -> 784 C1hook ->
// frame 0.
const Lv2 = (x: number, y: number, z: number): V3 => at(LIVING, x, y, z);
const Ct2 = (x: number, y: number, z: number): V3 => at(CTRL, x, y, z);
// ---- shots 1 + 3: THE LIVING ROOM (the watermark corner: plain wall / ceiling; no window, no sun, no calendar, no label there) ----
// C1hook (0-66, 772-787): frame 0 + THE LOOP's landing: BEAN on the sofa (face whole), the sandwich at his mouth, BRAINY on his head biting
// it, the window's low SUN DISC screen-right; every face + the sun below HOOK_CLEAR_Y; THE BODY GAUGE (ov_labels GAUGE_SCR) 26-62.
const C1hook = (f: number, d = 0) => K(f, Lv2(-0.28, 1.62, 2.65 - 0.0003 * d), Lv2(-0.3, 1.55, -0.5), 50);
// C1pie (86-200): BEAN + Brainy + THE ENERGY PIE floating beside his head (screen-right) + THE WALL CALENDAR (MON/TUE/WED/THU) in frame; the
// "20%" label (PCT_SCR)
const C1pie = (f: number, d = 0) => K(f, Lv2(-0.18, 1.75, 2.1 - 0.0003 * d), Lv2(-0.22, 1.55, -0.6), 48);
// C1tag (214-268): closer on BEAN + Brainy: THE PRICE TAG "$$$$" hanging from Brainy (>= 6 %), BEAN's jaw drop
const C1tag = (f: number, d = 0) => K(f, Lv2(-0.9, 2.25, 1.8 - 0.0003 * d), Lv2(-0.5, 1.38, -0.5), 50);
// C1turn (290-326): wider: BEAN on the sofa + THE SIDE TABLE (the lamp puck, the plate, the phone) + THE FLOOR LAMP's shade + THE WINDOW (the
// sun sinking below the sill): THE TURN's cause + effect in ONE frame (the lamp click 314, the phone screen 318-326)
const C1turn = (f: number, d = 0) => K(f, Lv2(-0.52, 1.5, 3.75 - 0.0003 * d), Lv2(-0.52, 1.2, -0.8), 57);
// C1in (342): THE PUSH's end (under the wipe): close on his head + Brainy
const C1in = (f: number) => K(f, Lv2(BEAN_HEAD_SIT[0], BEAN_HEAD_SIT[1] + 0.32, 0.3), Lv2(BEAN_HEAD_SIT[0], BEAN_HEAD_SIT[1] + 0.28, BEAN_CARD_Z), 46);
// C3sofa (544-578): BEAN scrolling in the lamp light, chest-up-ish, the side table + lamp shade screen-left, the dark-blue window screen-right
const C3sofa = (f: number, d = 0) => K(f, Lv2(-0.35, 1.5, 2.5 - 0.0003 * d), Lv2(-0.45, 1.4, -0.5), 50);
// C3meme (597-745): BEAN chest-up, close: THE MEME (his face big, the turn to the lens readable), BRAINY on the sofa back screen-right with
// THE BATTERY ICON above it, THE STAMP (STAMP_SCR) above them, then the FOLLOW board above / screen-left of his head (whole, >= 6 %)
const C3meme = (f: number, d = 0) => K(f, Lv2(-0.6, 1.62, 2.2 - 0.0003 * d), Lv2(-0.6, 1.47, -0.6), 50);
// C3morn (764): THE NEXT MORNING mid-glide: wide like C1turn (BEAN leaning to the side table, the calendar flipping, the sun rising)
const C3morn = (f: number) => K(f, Lv2(-0.5, 1.52, 3.0), Lv2(-0.55, 1.35, -0.8), 54);
// ---- shot 2: THE CONTROL ROOM (looking toward -z at the monitor wall + the round window; the watermark corner = plain curved wall) ----
// C2room (342-420): Brainy at the console (face whole), THE THINK DIAL + "THINK" plate (>= 6 %), THE ENERGY METER (its "20%" readout >= 6 %),
// THE THINK INSERT top-right (THINK_SCR), the "+1%" chip (PLUS_SCR) beside the meter
const C2room = (f: number, d = 0) => K(f, Ct2(0.06, 1.6, 3.2 - 0.0003 * d), Ct2(0.06, 1.2, -0.8), 50);
// C2wide (440-544): the whole cockpit: every monitor, the round window, the wall bulbs, THE "ON" SIGN (>= 6 %), Brainy's yawn
const C2wide = (f: number, d = 0) => K(f, Ct2(0.05, 1.55, 3.25 - 0.0003 * d), Ct2(0.05, 1.6, -1.3), 55);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(66, 66), C1pie(86), C1pie(200, 114), C1tag(214), C1tag(268, 54), C1turn(290), C1turn(326, 36), C1in(342)],
  2: [C2room(342), C2room(420, 78), C2wide(440), C2wide(544, 104)],
  3: [C3sofa(544), C3sofa(578, 34), C3meme(597), C3meme(745, 148), C3morn(764), C1hook(784), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). Shot 1: THE PUSH into his head (rested
 *  start, moving end, under THE BRAINY WIPE). */
export const RIDE: Record<number, Path[]> = {
  1: [{ k: [C1turn(326, 36), C1in(342)], rest: [true, false] }],
};
/** camera shakes: [frame, amplitude] (THE LAMP click 314, the dial's MAX 383). Never at the loop. */
const KICKS: [number, number][] = [[314, 0.0004], [383, 0.0004]];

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
/** the story camera WITHOUT the kicks */
export const camBase = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  return Q ? camPathAt(Q, f) : camKey(CAMS[id], f);
};
/** the story camera at (id, f): camBase + the kicks (world.ts applies cam.rotateZ(roll); no roll is planned in this short) */
export const camAt = (id: number, f: number): Cam => {
  const b = camBase(id, f);
  const c: Cam = { pos: b.pos, look: b.look, fov: b.fov, roll: b.roll };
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
// (786 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [66, 0.035], [86, 0.04], [200, 0.04], [214, 0.045], [268, 0.045], [290, 0.035], [326, 0.035], [341, 0.045],
  [342, 0.03], [420, 0.03], [440, 0.03], [543, 0.03], [544, 0.04], [578, 0.04], [597, 0.045], [745, 0.045], [764, 0.035], [784, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
