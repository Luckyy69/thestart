// "Laugh" (YOU ALMOST NEVER LAUGH ALONE: people laugh about 30 times more with others than by themselves (Provine & Fischer 1989). THE TWIST:
// most laughs aren't even about jokes: scientists secretly listened to real-life laughter and only about ONE IN FIVE laughs came after
// something funny; the rest followed lines like "see you later!" (Provine 1993). Laughing isn't for jokes: it's how your brain says "I like
// you."): Bean Stories short, timed to ~/laugh-short/voice/words.json (72 words, the last word "facts." ends 25.73 s = frame 772; voice.wav
// 25.83 s; the pause is already in the voice before "Now the weird part" ("yourself." ends 137 -> "Now" 191)). TOTAL 805 frames (26.833 s) =
// the voice + a ~1.1 s loop tail (the FOLLOW sign POOFS, BEAN takes his phone back in both mittens, the camera glides back to the hook framing,
// his friends behind him still laughing = frame 0). The mix is exactly MIX_SAMPLES = 1288000 samples at 48 kHz.
// THE FACT (SCRIPT.md): laughter diaries: people laughed ~30x more often with others than alone (Provine RR & Fischer KR, "Laughing, smiling,
// and talking: relation to sleeping and social context in humans", Ethology 1989;83:295-305). In ~1,200 overheard real-life laugh episodes only
// ~10-20 % of the comments before a laugh were even remotely humorous; most were ordinary lines like "I'll see you guys later" or "I know!"
// (Provine RR, "Laughter punctuates speech", Ethology 1993;95:291-298; Provine, Laughter: A Scientific Investigation, 2000). Laughter works
// mainly as a social bonding signal (Provine 2000; Dunbar RIM et al., Proc R Soc B 2012). On screen: "never laugh alone" = BEAN alone on a
// park bench with his phone, DEADPAN, while his friends behind him on the picnic blanket burst out laughing (round "HA" letters popping);
// "thirty times more" = a big PILE of HA letters over the friends + the "x30" stamp vs BEAN's ONE tiny lone "ha"; "aren't even about jokes"
// = the "JOKES?" label with a big round question mark; "secretly listened" = TWO SCIENTISTS with big round headphones peeking over a round
// bush; "one in five" = THE JOKE COUNTER: 5 round speech bubbles, only ONE with a joke star + "1 IN 5"; "see you later" = THE NOTHING JOKE
// (THE MEME); "I like you" = little hearts linking the friends + the cloud slides off the sun.
//
// ===================== THE CHANNEL STANDARD (as "Mosquito" / "Planefood") ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Laugh.tsx): "YOU RARELY / LAUGH / ALONE" ("ALONE" yellow). White with the thick
//   dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> its bottom edge
//   ~HOOK_BOTTOM), eases out by HOOK_OUT 75. ALONE punches ON "alone" 31 (HOOK_PULSE). Frame 0 leaves room for it: every face, the HA
//   letters and THE SUN DISC sit BELOW HOOK_CLEAR_Y in C1hook (never a letter over a face). Captions OFF 0-51 (CAP_OFF: the hook says it).
// 2 SHORT: 26.8 s, 4 shots, 3 HARD cuts (300 "Scientists", 502 "The rest?", 708 the FOLLOW beat), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You almost never laugh alone. You laugh about thirty times more with other people than by yourself."),
//   building to ONE twist ("Now the weird part. Most laughs aren't even about jokes. Scientists secretly listened to people laughing in real
//   life... and only about one in five laughs came after something funny. The rest? Stuff like 'see you later!'"), the peak + the payoff
//   ("Laughing isn't for jokes. It's how your brain says 'I like you.'"), follow.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("never laugh alone" 17-31, "thirty times more" 69-86, "other people"
//   96-102, "by yourself" 114-118, "aren't even about jokes" 247-266, "secretly listened" 322-334, "one in five" 422-430, "something funny"
//   462-472, "see you later" 550-564, "isn't for jokes" 605-616, "I like you" 672-686, "Follow" 717): glides >= 18 frames, eased, never a whip,
//   never through a prop / character. Cuts: 300 (hard, "Scientists": THE BUSH), 502 (hard, "The rest?": THE BLANKET, THE MEME), 708 (hard, in
//   the pause before "Follow": back to BEAN's bench). THE LOOP: 805 flows into 0 (the camera glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE PARK "golden" (frame 0: GOLDEN HOUR in a cartoon park: a LOW warm SUN DISC just above
//   the rolling hills behind the friends, long shadows across the lawn toward the lens, cool blue shade, warm haze + motes) -> THE TURN "Now
//   the weird part" (C1turn STILL, the cause in frame): a BIG SOFT ROUND CLOUD drifts over the sun (cloudAt 171-191, covering it ON "Now" 191)
//   -> the park turns a cool blue "SECRET SPY" SHADE (look "golden" -> "shade" 178-196: soft, cool, never murky, faces bright) -> THE BUSH +
//   THE MEME in the shade -> "I like you" 672 (C3heart STILL, the cause in frame): THE CLOUD SLIDES OFF the sun (cloudAt 662-680, the disc
//   bursts back out ON 672) and WARM GOLD FLOODS BACK (look "shade" -> "golden" 664-682) -> FOLLOW + THE LOOP "golden" = frame 0.
// 4 FACES one feeling per line (BEAN deadpan on his phone while his friends laugh behind him // BEAN's ONE tiny lone "ha" vs their pile //
//   the friends laughing on, no joke in sight ("JOKES?") // the scientists' sneaky concentration // the joke counter // THE MEME // the warm
//   "I like you" // proud FOLLOW -> deadpan on his phone again = frame 0).
//   THE MEME ONLY at the peak (529-592): "THE NOTHING JOKE" (memeAt / clipboardAt): the three friends sit on the blanket; PIP gives a little
//   bye-bye wave (an OPEN mitten at shoulder height 538-566) and says "SEE YOU LATER!" (a speech bubble, settled ON "see" 550); the whole
//   group EXPLODES in laughter ON "later" 564-566 (closed crescent eyes, closed "D" grins, shoulders bouncing, a burst of round HA letters);
//   behind the round bush the scientist with the clipboard slowly FLIPS it round to the lens (568-576: a "NOT FUNNY" tag pops off it, settled
//   575) and gives the camera ONE slow DEADPAN look (578-600); BEAN, a beat late, finally gets it and JOINS the laugh (578-584, his own little
//   HA burst 580). NEW vs every earlier short (checked src/videos/*: the tomato juice toast, the totally-normal sip, the smug chew, the
//   buffering stare, the scroll freeze, the foggy stare, the grandpa ear flap, the night-guard nod, the pillow-crease stare, the proud parent
//   tear, the stare-down, the dead-inside deflate, the who-dis chin tuck, the side-eye of betrayal, the proud nightlight, the green puffer, the
//   secondhand cringe, the eyebrow wiggle, the nope, the magnet coronation: no group laugh burst, no deadpan clipboard reveal anywhere).
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, his normal RED cartoon nose, CUTE CARTOON EYES; a cosy coral
// LONG-SLEEVED sweatshirt with cream cuffs, navy shorts, cream knee socks: never bare long tan arm curves); PAL (the second round bean from
// "Mosquito": curly ginger hair, a mint long-sleeved tee, olive shorts); PIP (a NEW round friend: a round bean with a short dark bob + a
// soft yellow beanie, a lilac long-sleeved hoodie, denim-blue shorts, cute eyes); THE SCIENTISTS (SCI A + SCI B: two ROUND WIDE cute blobs
// in white lab coats, round lab goggles, BIG ROUND OVER-EAR HEADPHONES (a soft padded band over the head, round cups, NO cables); SCI B
// holds a FLAT clipboard at chest height and a fat short CRAYON held flat, never pointing up). Never tall capsules. The FOLLOW sign is the
// generic pink pill. THE PHONE is a generic rounded slab (a plain soft screen glow, NO logo, NO app icons, no text).
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up, no bumps on fists; blends included; every arm turn through edge-on uses safeTurn / shortest-path blends).
// OPEN palms / fists / MITTENS only. Arms SHORT, BENT, SLEEVED (no long tan arm curves, no long upright arm tubes with knob tips, also not in
// startle / surprise poses); hello / bye = short bent sleeved arms with OPEN palm mittens at SHOULDER height; arms never cross faces; no
// single protruding digit at any frame (the phone is tapped with the WHOLE mitten). Hands NEVER in front of the lower belly, hips or crotch
// (anyone); every transition at CHEST height or above. NOTHING stick-, knob- or tube-shaped at belly / hip height (the bench's arms are FLAT
// wide armrests on SOLID side panels; the poufs are fat round cushions). Held items at chest height or above only (the phone, the clipboard,
// the crayon (fat, short, held FLAT), the FOLLOW sign). No character directly behind another's hips (the scientists stand BEHIND THE BUSH,
// screen-right of the friends, never behind anyone's hips). No tube / worm fx; no hoses, pipes, cables, cords or straws (the headphones have
// NO cable; no microphones, no poles). No tongue. No nose-picking. No tall pink capsule silhouettes. No smoking or alcohol (the picnic has
// juice in plain cups, no straws). No brands, no logos. Eyes are always cute cartoon eyes. NO OPEN MOUTH showing its inside. LAUGHING = happy
// CLOSED CRESCENT eyes + a wide CLOSED smile curve (or a small filled dark "D" with NO teeth / tongue / inside detail), shoulders bouncing,
// little round "HA" letters popping; never a wide open mouth. Faces are never cropped. Signs: the FOLLOW board + pole appear TOGETHER as ONE
// piece (never a bare pole in a fist), the board never crosses any face; on exit board + pole vanish together on the SAME frame under ONE
// round LIGHT poof cloud (no columns, no rings, never dark). Labels >= 6 % of the frame height and READABLE ON their key word ("x30" 69,
// "JOKES?" 266, "1 IN 5" 422, "SEE YOU LATER!" 550, "I LIKE YOU" 672, FOLLOW 717): SETTLED (no scaling, no motion blur) on the key-word frame.
// No partial words on holds. Slates / labels appear only after the camera LANDS, never over a face. Watermark + captions + the hook text on
// (Laugh.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines (soft feathered pools only). No floating
// box sets (THE PARK is closed by the hills, the hedges, the trees + the sky). A VISIBLE light source in every shot where possible (THE SUN
// DISC low over the hills: frame 0, THE TURN, "I like you", THE LOOP). No full-black frames.
// World units metres. ONE PLACE:
//   PARK (0,0,0)   THE PARK (every shot): a cartoon park lawn at golden hour, looking toward -z (the low sun + the hills behind everyone):
//                  THE BENCH in front (a cosy SOFA-LIKE park bench: plump cushions, a soft rounded back, FLAT wide armrests on SOLID side
//                  panels) where BEAN sits ALONE on its left half (shots 1, 4); THE PICNIC BLANKET behind it (screen-right) with three fat
//                  round POUFS (PAL's, PIP's and the empty one BEAN takes in shots 2, 3), a basket + juice cups; THE ROUND BUSH behind the
//                  blanket, screen-right (the scientists hide behind it: shots 2, 3); round trees, hedges, a soft path; rolling hills on
//                  the horizon with THE SUN DISC low over them; THE CLOUD in the sky beside the sun.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 805;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1288000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const PARK: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Laugh.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM (3 lines at HOOK_SIZE @1080). Every face, the HA
 *  letters + the sun disc sit below HOOK_CLEAR_Y while it shows (C1hook). ALONE punches on "alone" 31 (HOOK_PULSE). */
export const HOOK_LINES = ["YOU RARELY", "LAUGH", "*ALONE*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [31];
/** the pauses (frames, [a, b)): THE BREATH "yourself." -> "Now" (the glide to C1turn + THE CLOUD drifting over the sun); PAUSE1 "alone." ->
 *  "You", PAUSE2 "part." -> "Most" (the glide to C1jokes), PAUSE3 "jokes." -> "Scientists" (the cut 300), PAUSE4 "life..." -> "and" (the
 *  glide to C2count), PAUSE5 "funny." -> "The" (the cut 502), PAUSE6 "you." -> "Follow" (the cut 708). CAP_OFF = captions hidden 0-51 (the hook
 *  text says "You rarely laugh alone"). */
export const PAUSE: [number, number] = [137, 191];
export const PAUSE1: [number, number] = [44, 51];
export const PAUSE2: [number, number] = [220, 231];
export const PAUSE3: [number, number] = [284, 306];
export const PAUSE4: [number, number] = [391, 402];
export const PAUSE5: [number, number] = [485, 502];
export const PAUSE6: [number, number] = [695, 717];
export const CAP_OFF: [number, number] = [0, 51];
/** THE LOOP grid: 805 frames = 1288000 samples = 46 beats x 28000 samples EXACTLY. LOOP_N = 23 whole idle cycles per loop (CYC_P = 35 frames
 *  = 1.167 s: breathing, the laugh bounce, motes, the cloud's puff); BEAT_P = CYC_P / 2 = 17.5 frames = 102.86 BPM, 46 beats per loop (frame
 *  0 = a downbeat; beat b at sample b x 28000). Every periodic idle in a looping shot (1, 4) is written as cyc(f, k) (k whole, or a whole
 *  fraction of LOOP_N: 1 / 23) or is still at 0 and 805. Never use f % CYC_P. THE LAUGH BOUNCE rides the beat: laughBounce (2 bounces per
 *  beat = cyc(f, 4)). */
export const LOOP_N = 23;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE PARK, GOLDEN HOUR -> SHADE (C1hook STILL 0-42 -> glide 42-62 -> C1x30 STILL 62-140 -> THE BREATH glide 140-164 -> C1turn
  //      STILL 164-226 -> glide 226-246 -> C1jokes STILL 246-300; HARD CUT 300) ----
  you: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: golden-hour park, the LOW SUN DISC over the hills, long shadows; BEAN
  almost: 7,      //   ALONE on the left half of THE BENCH (front, screen-left), his phone in both mittens at chest height, DEADPAN (zero laugh,
  never: 17,      //   beanMoodAt.deadpan), while just behind him (screen-right) PAL + PIP on their poufs on THE PICNIC BLANKET BURST OUT
  laugh: 24,      //   LAUGHING (laughAt 1: crescent eyes, closed grins, bouncing shoulders, round "HA" letters popping, haAt.group). The empty
  alone: 31,      //   third pouf beside them. Faces + HA letters + sun below HOOK_CLEAR_Y. ALONE punches 31; BEAN's phone tap blip 10
  you2: 51,       // "YOU LAUGH ABOUT THIRTY TIMES MORE WITH OTHER PEOPLE THAN BY YOURSELF.": (C1x30) the friends' HA letters STACK into a big
  laugh2: 56,     //   wobbly PILE over their heads (haAt.pile 62-102, ~30 letters at its peak by "people" 102), THE "x30" STAMP slams in over
  about: 62,      //   the friends' side (ov_stamp STAMP_SCR: SETTLED exactly 1 from 68, ON "thirty" 69, held to 130, out 130-136); on "by
  thirty: 69,     //   yourself" BEAN, alone with his phone, manages ONE tiny lone "ha" (haAt.solo 112-136: a small single "ha" letter that
  times: 77,      //   pops up, wobbles and droops; laughAt bean 0.25 112-128) next to their mountain
  more: 86,
  with: 91,
  other: 96,
  people: 102,
  than: 109,
  by: 114,
  yourself: 118,
  // THE BREATH 137-191: the glide 140-164 out to C1turn (BEAN on the bench + the friends + the sun disc + THE CLOUD in one frame); THE CLOUD
  //   drifts over the sun 171-191 (cloudAt), the light cools 178-196 ("golden" -> "shade")
  now: 191,       // "NOW THE WEIRD PART.": THE CLOUD sits over the sun ON "Now" 191 (cloudAt.cover 1): the park in cool blue SPY SHADE; BEAN
  the: 197,       //   glances up from his phone at the sky (beanMoodAt.look 192-214); the friends' laughter keeps bubbling on
  weird: 201,
  part: 209,
  // the glide 226-246 to C1jokes (the friends on the blanket, close)
  most: 231,      // "MOST LAUGHS AREN'T EVEN ABOUT JOKES.": the friends laugh on and on; the "JOKES?" label (ov_labels JOKES_SCR: "JOKES" + a BIG
  laughs: 239,    //   round question mark, SETTLED exactly 1 from 265, ON "jokes" 266, held to 292, out 292-298); PAL + PIP glance at each
  arent: 247,     //   other mid-laugh, puzzled shrug at chest height (jokesAt.shrug 268-290), and keep laughing
  even: 254,
  about2: 259,
  jokes: 266,
  // ---- shot 2 THE BUSH (HARD CUT 300; C2spy STILL 300-388 -> glide 388-406 -> C2count STILL 406-502; "shade") ----
  cut1: 300,
  scientists: 306, // "SCIENTISTS SECRETLY LISTENED TO PEOPLE LAUGHING IN REAL LIFE...": the round BUSH from the side (C2spy); the two blob
  secretly: 322,  //   SCIENTISTS rise up behind it on tiptoe, one after the other (spyAt.peekA 302-312, peekB 308-318: a sneaky little hop,
  listened: 334,  //   settled before "secretly" 322), BIG ROUND HEADPHONES on (no cables); "listened" 334: both press a mitten to one cup, eyes
  to: 343,        //   narrowed, concentrating (spyAt.listen 326-388); SCI B scribbles on its FLAT clipboard with a fat crayon held flat
  people2: 346,   //   (spyAt.scribble 346-391); the friends' laughter drifts in (off screen); tiptoe wobble (spyAt.tiptoe)
  laughing: 355,
  in: 367,
  real: 371,
  life: 379,
  // the glide 388-406 to C2count (the friends laughing in the foreground + the bush with the two spies behind, screen-right)
  and: 402,       // "AND ONLY ABOUT ONE IN FIVE LAUGHS CAME AFTER SOMETHING FUNNY.": THE JOKE COUNTER: 5 round speech bubbles pop up in a row
  only: 408,      //   over the friends one by one (bubblesAt.n 407-419, all SETTLED by 420): "HI!", "OK!", the JOKE-STAR bubble (a star icon,
  about3: 414,    //   no text), "I KNOW!", "SEE YOU LATER!"; each pop = a little laugh burst from the group; "1 IN 5" (ov_labels ONEIN5_SCR:
  one: 422,       //   SETTLED exactly 1 from 421, ON "one" 422, held to 486, out 486-492); "something funny" 462-472: the joke-star bubble
  in2: 427,       //   glows + bounces (bubblesAt.star), the other four dim a little (bubblesAt.dim); the bubbles pop away 490-500
  five: 430,
  laughs2: 439,
  came: 449,
  after: 455,
  something: 462,
  funny: 472,
  // ---- shot 3 THE BLANKET (HARD CUT 502; C3meme STILL 502-640 -> glide 640-660 -> C3heart STILL 660-708; "shade" -> "golden" 664-682) ----
  cut2: 502,
  the2: 502,      // "THE REST?": BEAN now sits on the third pouf WITH his friends (no phone); calm little smiles, a look round (memeAt.rest)
  rest: 507,
  stuff: 529,     // "STUFF LIKE 'SEE YOU LATER!'": THE MEME "THE NOTHING JOKE" (see the header): PIP's bye-bye wave 538-566, the "SEE YOU
  like: 538,      //   LATER!" bubble (ov_bubbles MEME_SCR: SETTLED from 549, ON "see" 550, held to 584, out 584-590); the BURST ON "later"
  see: 550,       //   564 (memeAt.burst, HA letters burst 566); SCI B flips the clipboard 568-576 ("NOT FUNNY" tag settled 575, held to 600,
  you3: 561,      //   out 600-606) + THE SLOW DEADPAN LOOK at the lens 578-600; BEAN joins late 578-584 (HA burst 580)
  later: 564,
  laughing2: 593, // "LAUGHING ISN'T FOR JOKES.": the group laughing on, warm; the lone JOKE-STAR bubble drifts in over them and simply POPS ON
  isnt: 605,      //   "jokes" 616 (bubblesAt.jokePop: a soft round pop, nobody cares), they keep laughing
  for: 612,
  jokes2: 616,
  // the glide 640-660 to C3heart (lower: the three friends + the sky with THE CLOUD over THE SUN DISC)
  its: 638,       // "IT'S HOW YOUR BRAIN SAYS 'I LIKE YOU.'": little HEARTS float up between the friends (heartsAt.on 640-708) and link them
  how: 644,       //   head to head in a soft arc (heartsAt.link 668-700); THE CLOUD SLIDES OFF THE SUN (cloudAt 662-680, the disc out ON 672):
  your: 648,      //   WARM GOLD FLOODS BACK ("shade" -> "golden" 664-682); "I LIKE YOU" (ov_labels ILIKE_SCR: SETTLED from 671, ON "I" 672,
  brain: 652,     //   held to 700, out 700-706); a happy group squeeze (laughAt 0.8)
  says: 660,
  i: 672,
  like2: 679,
  you4: 686,
  // ---- shot 4 THE BENCH (HARD CUT 708; C4follow STILL 708-778 -> THE LOOP glide 778-800 -> C1hook STILL 800-805; "golden") ----
  cut3: 708,
  follow: 717,    // "FOLLOW FOR MORE WEIRD BODY FACTS.": BEAN back on his bench (the phone in his LEFT mitten at chest), the FOLLOW sign rises with a
  for2: 728,      //   sparkle (709-716: board + pole ONE piece about his RIGHT fist at CHEST height, the board above / screen-LEFT of his head,
  more2: 732,     //   never over a face, SETTLED 1 from 716 (before "Follow" 717)), a proud grin + a nod (720-736); the friends laugh on behind him
  weird2: 740,
  body: 748,
  facts: 756,
  loop: 773,      // THE LOOP: ONE round LIGHT POOF swallows the sign: board + pole vanish together ON 774 (followAt.poof 773-783); his RIGHT
                  //   mitten returns to the phone (778-792); his face eases back to DEADPAN (778-798); the camera glides 778-800 back to C1hook
                  //   = frame 0
  end: 805,
} as const;

export type Look = "golden" | "shade";
export type Place = "park";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 300, look: "golden", place: "park", light: "golden" },  // THE PARK hook + x30 + THE TURN + "JOKES?"
  { id: 2, a: 300, b: 502, look: "shade", place: "park", light: "golden" }, // THE BUSH (hard cut): the spies + THE JOKE COUNTER
  { id: 3, a: 502, b: 708, look: "shade", place: "park", light: "golden" }, // THE BLANKET (hard cut): THE MEME + "I like you" (the cloud slides off)
  { id: 4, a: 708, b: 805, look: "golden", place: "park", light: "golden" }, // THE BENCH (hard cut): FOLLOW + THE LOOP
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "shade", 178, 196, "park"],      // THE TURN: THE CLOUD covers the sun (ON "Now" 191): cool blue spy shade
  ["shade", "golden", 658, 676, "park"],      // "I like you": THE CLOUD slides off (the disc out ON 672): warm gold floods back
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 4 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1 };
export const CUTS = [300, 502, 708];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Laugh.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];
/** BEAN sits on THE BENCH in shots 1 + 4 (alone, the phone), on THE THIRD POUF with his friends in shots 2 + 3 */
export const beanOnBench = (id: number) => id === 1 || id === 4;

// ---------------- story state helpers ----------------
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
/** a damped impact envelope: a at frame f0, decaying with `decay` frames; 0 before it */
export const wob = (f: number, f0: number, a = 1, decay = 5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / decay));
/** a damped SPRING (boing): 0 before f0, then overshoots + settles to 1 (k = the bounce frequency per frame, d = the decay in frames) */
export const spring = (f: number, f0: number, k = 0.55, d = 5) => (f < f0 ? 0 : 1 - Math.exp(-(f - f0) / d) * Math.cos((f - f0) * k));
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** loop time: frame mod TOTAL */
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 35 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 46 per loop: loop-safe) + the
 *  beat index 0..45 */
export const beatPh = (f: number) => cyc(f, 2);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 2) / TOTAL);
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1 */
export const popAt = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a SLAM that is SETTLED before its key word (QA lesson: no scaling / motion ON the key-word frame): it lands FROM 1.35 at f0 - 7 to 0.96
 *  at f0 - 5, a tiny squash, and holds exactly 1 from f0 - 1 (0 before f0 - 7). (The "x30" stamp's envelope: stampAt below.) */
export const slamAt = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 (the WHOLE thing scales uniformly about its grip) */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
/** a label / card: settled exactly 1 from `key` - 1 (settleAt), held to `hold`, shrinking away over `out` frames; 0 outside */
const labelAt = (f: number, key: number, hold: number, out = 6) => (f < key - 6 || f >= hold + out ? 0 : f < hold ? settleAt(f, key) : popOut(f, hold, hold + out));

// ---------------- the BODY CONTRACT (the shared limb / hand kits read these; ONE design, fixed lengths) ----------------
/** BEAN's (and his friends') proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (the seated mitten arms of
 *  cast_lg_bean: one sleeve, one skin tone, one ink weight). */
export const BEAN_H = 1.56, BEAN_HEAD_Y = 1.28, BEAN_HEAD_R = 0.22;
export const SHOULDER_Y = 1.02, SHOULDER_HW = 0.155, HIP_Y = 0.55, HIP_HW = 0.1;
export const UPPER_M = 0.26, FOREARM_M = 0.24, HAND_M = 0.135;
/** fingertip -> fingertip in a T-pose (the limb kit's span) */
export const SPAN_M = 2 * (SHOULDER_HW + UPPER_M + FOREARM_M + HAND_M);
export const LEG_M = 0.5, FOOT_M = 0.24, ANKLE_Y = 0.06;
export const TIPTOE_DY = 0.01;
export const FIST_D = 0.11, HEART_D = 0.11;
/** the finger-level hand kit's sizes (unused by the seated mittens; kept for the shared kits: NEVER a point) */
export const PALM_M = 0.067, MID_M = HAND_M - PALM_M, FING_M = 0.062, FING_W = 0.021;
/** (the head kit) the peek-window size of the ruler kit: unused in this short */
export const CHEST_WIN_D = 0.2;

// ---------------- contract points (local to PARK) ----------------
export const GROUND_Y = 0;
/** THE PARK (local to PARK; every shot). Looking toward -z (the hills + the low sun behind everyone; the lens at +z). A soft LAWN (GROUND_Y)
 *  from behind every camera (PK_FRONT_Z) back to the far HEDGES (PK_HEDGE_Z, x PK_X0..PK_X1) with round trees + a soft curving path, a meadow
 *  beyond, rolling HILLS on the horizon (PK_HILL_Z: their crest at the sun's bearing sits ~PK_CREST_EL deg above the lens horizon), THE SUN
 *  DISC low over them (PK_DISC_EL) and THE CLOUD beside it (CLOUD_*).
 *  THE BENCH (front; BENCH_C its centre on the lawn, BENCH_W wide, BENCH_D deep): a cosy SOFA-LIKE park bench (plump seat cushion top
 *  SEAT_Y, a soft rounded back to BENCHBACK_Y, FLAT wide armrests at ARMREST_Y on SOLID side panels); BEAN sits on its LEFT half (BEAN_BENCH_X,
 *  his card plane BENCH_CARD_Z), the right half EMPTY (alone).
 *  THE PICNIC BLANKET (BLANKET_C, BLANKET_W x BLANKET_D) behind the bench, screen-right, with THREE fat round POUFS (POUF_R, top POUF_Y = the
 *  seat height: the seated card kit sits on them like a chair): BEAN's pouf (POUF_BEAN: EMPTY in shots 1 + 4, his seat in 2 + 3), PAL's
 *  (POUF_PAL), PIP's (POUF_PIP); a picnic basket + two juice cups on the blanket's back corner (no straws). The friends' card planes = their
 *  pouf centres' z (+ CARD_DZ toward the lens).
 *  THE ROUND BUSH (BUSH_C base centre, BUSH_R, top BUSH_H) behind the blanket, screen-right of the friends (never behind a face from the
 *  story cameras); the two SCIENTISTS stand behind it on a hidden low step (SCI_STEP high: invisible behind the bush) at SCI_A / SCI_B
 *  (soles), peeking over its top. SCI B's clipboard at CLIP_C (chest height when risen; CLIP_W x CLIP_H).
 *  The FOLLOW board above / screen-LEFT of BEAN's head on the bench (FOLLOW_C). */
export const PK_X0 = -9, PK_X1 = 9, PK_HEDGE_Z = -7.5, PK_FRONT_Z = 9, PK_HILL_Z = -60, PK_CREST_EL = 2.2;
export const BENCH_C: V3 = [-0.45, GROUND_Y, -0.08], BENCH_W = 1.4, BENCH_D = 0.62;
export const SEAT_Y = 0.45, BENCHBACK_Y = 1.05, ARMREST_Y = 0.64;
export const BEAN_BENCH_X = -0.78, BENCH_CARD_Z = 0;
export const BLANKET_C: V3 = [0.6, GROUND_Y, -2.35], BLANKET_W = 2.5, BLANKET_D = 1.7;
export const POUF_R = 0.27, POUF_Y = 0.24, CARD_DZ = 0.05;
export const POUF_BEAN: V3 = [0.02, GROUND_Y, -2.3], POUF_PAL: V3 = [0.58, GROUND_Y, -2.45], POUF_PIP: V3 = [1.14, GROUND_Y, -2.3];
export const BASKET_C: V3 = [-0.42, GROUND_Y, -2.85], CUPS_C: V3 = [-0.12, GROUND_Y, -2.9];
export const BUSH_C: V3 = [2.05, GROUND_Y, -3.75], BUSH_R = 0.78, BUSH_H = 1.0;
export const SCI_STEP = 0.42;
export const SCI_A: V3 = [1.78, GROUND_Y, -4.2], SCI_B: V3 = [2.38, GROUND_Y, -4.2];
export const CLIP_C: V3 = [2.38, SCI_STEP + 0.62, -4.0], CLIP_W = 0.34, CLIP_H = 0.42;
export const FOLLOW_C: V3 = [-0.95, 2.05, 0.18], FOLLOW_W = 1.0, FOLLOW_H = 0.4;
export const BEAN_CHEST_Y = 0.95, BEAN_MOUTH_Y = 1.2, BEAN_EAR_DX = 0.21;
/** a seated character's head centre above its seat point (the seated kit: hip 0.56 + head 0.74) */
export const SIT_HEAD_DY = 0.85;
/** THE SKY (WORLD bearings, deg; 270 = from -z = behind everyone): THE SUN DISC (PK_DISC_EL over the crest, between BEAN's bench and the
 *  friends in C1hook) + the key light (PK_SUN_EL: the long shadows reach the lens without flattening the faces); THE SHADE key = the sky's
 *  cool fill through the cloud (PK_SHADE_*). THE CLOUD (sets_park): a big soft round cartoon cumulus centred CLOUD_DB deg of bearing
 *  (+ = screen-RIGHT: bearings grow toward +x) beside the sun at rest (frame 0 = THE LOOP), CLOUD_EL above the horizon, CLOUD_R (angular radius, deg); it drifts LEFT over the disc
 *  (cloudAt.x 0 -> 1) and back. */
export const PK_SUN_BEARING = 266, PK_SUN_EL = 15, PK_DISC_EL = 4.6;
export const PK_SHADE_BEARING = 262, PK_SHADE_EL = 40;
export const CLOUD_DB = 7.5, CLOUD_EL = 6.2, CLOUD_R = 4.2;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "x30" (ov_stamp, over the
 *  friends' side, under their HA pile), "JOKES?" (ov_labels: "JOKES" + a big round "?"), "1 IN 5" (ov_labels, under the bubble row),
 *  THE JOKE COUNTER row (ov_bubbles BUBBLES_SCR: the row's centre x, y + one bubble's height), THE MEME's "SEE YOU LATER!" bubble (ov_bubbles
 *  MEME_SCR: next to PIP's head, its tail pointing at him), "NOT FUNNY" (ov_labels NOTFUNNY_SCR: a tag popping off SCI B's clipboard, a short
 *  pointer down to it), "I LIKE YOU" (ov_labels ILIKE_SCR). All clear of faces, the hook band 0-75 (.125-.36) and the watermark corner (cam
 *  pass). */
export const STAMP_SCR: [number, number, number] = [0.7, 0.74, 0.075];
export const JOKES_SCR: [number, number, number] = [0.5, 0.24, 0.07];
export const ONEIN5_SCR: [number, number, number] = [0.5, 0.42, 0.07];
export const BUBBLES_SCR: [number, number, number] = [0.5, 0.26, 0.085];
export const MEME_SCR: [number, number, number] = [0.66, 0.26, 0.06];
export const NOTFUNNY_SCR: [number, number, number] = [0.8, 0.36, 0.06];
export const ILIKE_SCR: [number, number, number] = [0.5, 0.2, 0.065];

// ---------------- anchors (world) ----------------
const Pk = (x: number, y: number, z: number): V3 => at(PARK, x, y, z);
export type Sitter = "bean" | "pal" | "pip";
/** a sitter's seat point (world: the hip line's x on the seat top, its card plane z) per shot: BEAN on THE BENCH (1, 4) or on his pouf (2,
 *  3); PAL + PIP always on their poufs */
export const seatAt = (who: Sitter, id: number): V3 => {
  if (who === "bean" && beanOnBench(id)) return Pk(BEAN_BENCH_X, SEAT_Y, BENCH_CARD_Z);
  const p = who === "bean" ? POUF_BEAN : who === "pal" ? POUF_PAL : POUF_PIP;
  return Pk(p[0], POUF_Y, p[2] + CARD_DZ);
};
/** a sitter's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const headRestPt = (who: Sitter, id: number): V3 => { const s = seatAt(who, id); return [s[0], s[1] + SIT_HEAD_DY, s[2] + 0.04]; };
/** BEAN's head centre at rest on THE BENCH (world) */
export const beanHeadPt = (): V3 => headRestPt("bean", 1);
/** BEAN's ear (world, at rest on the bench): side R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const beanEarPt = (side: "R" | "L"): V3 => { const h = beanHeadPt(); return [h[0] + (side === "R" ? -1 : 1) * BEAN_EAR_DX, h[1] - 0.02, h[2]]; };
export const bushPt = (): V3 => Pk(BUSH_C[0], BUSH_H, BUSH_C[2]);
/** a scientist's soles (world: on the hidden step behind the bush) */
export const sciPt = (who: "sciA" | "sciB"): V3 => { const p = who === "sciA" ? SCI_A : SCI_B; return Pk(p[0], SCI_STEP, p[2]); };
export const clipPt = (): V3 => Pk(...CLIP_C);
export const followPt = (): V3 => Pk(...FOLLOW_C);
export const blanketPt = (): V3 => Pk(...BLANKET_C);

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, none while he laughs (crescent eyes), never near frame 0 / 805) */
export const BLINKS = [46, 150, 236, 296, 396, 498, 520, 626, 702, 762];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** the friends' blinks (offset from BEAN's: never in sync; only while NOT laughing hard: cast skips a blink under closed crescent eyes) */
export const FRIEND_BLINKS: Record<"pal" | "pip", number[]> = { pal: [140, 226, 384, 512, 546, 744], pip: [158, 244, 396, 522, 700, 752] };
export const friendBlinkAt = (t: number, who: "pal" | "pip") => { const f = t * FPS; let b = 0; for (const p of FRIEND_BLINKS[who]) b = Math.max(b, lidEnv(f, p)); return b; };
/** THE SCIENTISTS' blinks (SCI B offset by 4 frames; none ON "listened" / the deadpan stare's start) */
export const SCI_BLINKS = [316, 352, 380, 440, 470, 530, 556, 622, 690];
export type SciWho = "sciA" | "sciB";
export const sciBlinkAt = (t: number, who: SciWho = "sciA") => { const f = t * FPS - (who === "sciB" ? 4 : 0); let b = 0; for (const p of SCI_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };

/** THE PHONE (cast: a generic rounded slab, a plain soft screen glow, NO logo, NO icons, no text; held FLAT-ish in BOTH mittens at CHEST height,
 *  screen toward BEAN): bean (0..1 held in both mittens: shot 1 = 1 (frame 0); 0 in shots 2 + 3 (put away: he sits with his friends); shot 4:
 *  the RIGHT mitten leaves it for the FOLLOW sign (one 1, 708-778) and comes back 778-792 = frame 0), one (0..1 held in the LEFT mitten only),
 *  glow (0..1 the screen's soft glow on his face), tap (envelope: a soft whole-MITTEN pat on the screen, never a finger: ON 10, 60, 112, 790) */
export const phoneAt = (t: number) => {
  const f = t * FPS;
  if (f >= 300 && f < 708) return { bean: 0, one: 0, glow: 0, tap: 0 };
  const one = f < 708 ? 0 : 1 - k1(f, [[778, 0], [792, 1]]);
  return { bean: 1, one, glow: 1, tap: Math.max(...[10, 60, 112, 790].map((b) => wob(f, b, 1, 4))) };
};
/** the LAUGH BOUNCE (cast: shoulders + head bouncing while laughing; loop-safe, 2 bounces per beat): -1..1 * intensity */
export const laughBounce = (t: number, who: Sitter) => {
  const f = t * FPS, ph = who === "pal" ? 0 : who === "pip" ? 0.31 : 0.62;
  return laughAt(t, who) * Math.abs(Math.sin(Math.PI * (cyc(f, 4) + ph)));
};
/** LAUGHTER per character (cast: the face + the bounce; fx: the HA letters; audio: the "ha" blips). 0 = not laughing .. 1 = a full belly laugh
 *  (CLOSED crescent eyes, a wide closed grin / small filled "D", shoulders bouncing, mittens patting together at chest height).
 *   PAL / PIP: frame 0 = 1 (THE HOOK: bursting out laughing behind BEAN) -> 0.7 under the voice 44-62 -> 1 for the x30 pile 62-136 -> 0.7
 *     through THE BREATH + THE TURN -> 0.9 in C1jokes; shot 2: 0.75 (off screen in C2spy; the counter: + a burst per bubble pop); shot 3:
 *     0.15 "The rest?" -> 0 during PIP's wave -> THE BURST ON "later" 564-566 (1 to 600) -> 0.85 -> 0.75 warm (the hearts); shot 4: 1 (behind
 *     BEAN) = frame 0.
 *   BEAN: shot 1: 0 (deadpan on his phone) except ONE tiny lone "ha" 112-128 (0.25); shot 2: 0.7 with the group; shot 3: 0.15 "The rest?",
 *     0 through the joke, JOINS LATE 578-584 (memeAt.beanLate) -> 1 to 600 -> 0.8; shot 4: 0 (the proud FOLLOW grin, then deadpan) = frame 0. */
export const laughAt = (t: number, who: Sitter): number => {
  const f = t * FPS;
  if (who === "bean") {
    if (f < 300) return 0.25 * k1(f, [[110, 0], [114, 1], [124, 1], [130, 0]]);
    if (f < 502) return 0.7 + 0.25 * bubblesAt(t).pop;
    if (f < 708) return f < 560 ? 0.15 * k1(f, [[506, 0], [512, 1], [534, 1], [540, 0]]) : k1(f, [[578, 0], [584, 1], [604, 1], [616, 0.8]]);
    return 0;
  }
  if (f < 300) return k1(f, [[0, 1], [40, 1], [50, 0.7], [60, 0.7], [66, 1], [132, 1], [146, 0.7], [240, 0.7], [250, 0.9]]);
  if (f < 502) return 0.75 + 0.25 * bubblesAt(t).pop;
  if (f < 708) {
    const wave = who === "pip" ? k1(f, [[534, 0], [540, 1], [562, 1], [565, 0]]) : 0;
    return Math.max(0, k1(f, [[502, 0.15], [534, 0.15], [540, 0], [563, 0], [566, 1], [600, 1], [616, 0.85], [650, 0.85], [662, 0.75]]) - wave);
  }
  return 1;
};
/** THE HA LETTERS (fx: round chunky "HA" letter cards popping up + wobbling + fading above the laughers' heads: ink outline, cream / warm
 *  yellow, never over a face, never in the watermark corner): group (0..1 the rate over the laughing friends = their laughAt), pile (0..1
 *  shot 1 "thirty times": the letters STACK into a big wobbly PILE above PAL + PIP 62-102 (~30 at 1), held to 132, tumbling away 132-146),
 *  solo (0..1 BEAN's ONE tiny lone "ha": a small single letter popping up beside his head 112-118, wobbling, drooping 124-136), burst
 *  (envelope: a big burst ON 566 (THE MEME) + BEAN's own ON 580 + ON each joke-counter pop), lateBean (0..1 BEAN's late HA letters 580-604) */
export const haAt = (t: number) => {
  const f = t * FPS;
  const pile = f < 300 ? k1(f, [[62, 0], [102, 1], [132, 1], [146, 0]]) : 0;
  const solo = f < 300 ? k1(f, [[112, 0], [117, 1], [124, 1], [136, 0]]) : 0;
  const burst = f < 300 ? 0 : f < 502 ? bubblesAt(t).pop : Math.max(wob(f, 566, 1, 10), wob(f, 580, 0.7, 8));
  return { group: Math.max(laughAt(t, "pal"), laughAt(t, "pip")), pile, solo, burst, lateBean: f >= 502 && f < 708 ? k1(f, [[580, 0], [584, 1], [600, 1], [608, 0]]) : 0 };
};
/** THE "x30" STAMP (shot 1; ov_stamp STAMP_SCR): its scale: slams 61-67, SETTLED exactly 1 from 68 (ON "thirty" 69), held to 130, shrinking
 *  away 130-136; 0 otherwise. (fx: a soft round dust puff + a few HA letters jumping on the slam; audio: the stamp thunk) */
export const stampAt = (t: number) => {
  const f = t * FPS;
  if (f >= 300) return 0;
  return slamAt(f, 69) * (f < 130 ? 1 : f < 136 ? popOut(f, 130, 136) : 0);
};
/** THE CLOUD (a: sets_park draws it in the sky + dims THE SUN DISC behind it; lightfx the sun halo; looks follow LOOK_RAMPS): x (0 = parked
 *  screen-RIGHT of the sun (frame 0 = THE LOOP) .. 1 = centred over the sun: drifts over 171-191, back off 662-680), cover (0..1 how much of
 *  the disc it hides: 1 ON "Now" 191; 0 again ON "I like you" 672 (the disc bursts back out)), puff (a slow loop-safe breathing of its
 *  puffs: cycSin(f, 1 / 23)) */
export const cloudAt = (t: number) => {
  const f = t * FPS;
  const x = f < 400 ? k1(f, [[171, 0], [191, 1]]) : 1 - k1(f, [[652, 0], [670, 1]]);
  const cover = f < 400 ? k1(f, [[178, 0], [191, 1]]) : 1 - k1(f, [[655, 0], [669, 1]]);
  return { x, cover, puff: cycSin(f, 1 / 23) };
};
/** THE SUN DISC (a: the park sky): glow (0..1 its brightness: 1 free, ~0.25 behind the cloud), up (always 1: it never sets) */
export const sunAt = (t: number) => ({ glow: 1 - 0.75 * cloudAt(t).cover, up: 1 });
/** "JOKES?" (shot 1; ov_labels JOKES_SCR; cast the shrug): label ("JOKES" + a BIG round "?": SETTLED exactly 1 from 265, ON "jokes" 266,
 *  held to 292, out 292-298), shrug (0..1 PAL + PIP glance at each other mid-laugh + a little shrug with OPEN palms at CHEST height 268-290),
 *  nope (shot 3: the JOKE-STAR bubble pops on "isn't for jokes" = bubblesAt.jokePop) */
export const jokesAt = (t: number) => {
  const f = t * FPS;
  if (f >= 300) return { label: 0, shrug: 0, nope: bubblesAt(t).jokePop };
  return { label: labelAt(f, 266, 292), shrug: k1(f, [[268, 0], [274, 1], [286, 1], [292, 0]]), nope: 0 };
};
/** THE SPIES (shots 2, 3; cast_lg_sci): sci (1 in shots 2 + 3: behind THE BUSH), peekA / peekB (0..1 each rises over the bush on tiptoe: A
 *  302-312, B 308-318 (settled before "secretly" 322); 0 = ducked fully behind it), tiptoe (a little sneaky bob: t-based, only while rising),
 *  listen (0..1 both press one OPEN mitten to a headphone cup at head height, eyes narrowed, concentrating 326-388; again in the counter
 *  406-500 at 0.6), nod (a small loop-safe listening nod -1..1), scribble (0..1 SCI B scribbles on its FLAT clipboard with a FAT SHORT CRAYON
 *  held flat at chest height 346-391 + 440-480) */
export const spyAt = (t: number) => {
  const f = t * FPS;
  if (f < 300 || f >= 708) return { sci: 0, peekA: 0, peekB: 0, tiptoe: 0, listen: 0, nod: 0, scribble: 0 };
  // (shot 3: SCI A stays DUCKED behind the bush: from the meme camera its head sat right above PIP's beanie; SCI B alone does the board)
  return { sci: 1, peekA: f >= 502 ? 0 : k1(f, [[302, 0], [312, 1]]), peekB: k1(f, [[308, 0], [318, 1]]), tiptoe: f < 320 ? Math.sin((f - 300) * 0.9) : 0,
    listen: f < 502 ? Math.max(k1(f, [[326, 0], [332, 1], [384, 1], [390, 0]]), 0.6 * k1(f, [[406, 0], [412, 1], [494, 1], [500, 0]])) : 0,
    nod: cycSin(f, 1), scribble: f < 502 ? Math.max(k1(f, [[346, 0], [350, 1], [386, 1], [391, 0]]), k1(f, [[440, 0], [444, 1], [476, 1], [480, 0]])) : 0 };
};
/** THE CLIPBOARD (shots 2, 3; cast_lg_sci draws it in SCI B's mittens, FLAT at CHEST height (never pointing up); its sheet = a few scribble
 *  lines (no text); the "NOT FUNNY" tag is ov_labels'): held (1 in shots 2, 3), flip (0..1 THE MEME: SCI B slowly turns the board round to
 *  face the lens 568-576), deadpan (0..1 SCI B's ONE slow DEADPAN look into the lens 578-600: flat lids, a flat closed mouth, a tiny slow head
 *  turn), write (= spyAt.scribble), label ("NOT FUNNY" tag: SETTLED from 575, held to 600, out 600-606) */
export const clipboardAt = (t: number) => {
  const f = t * FPS;
  if (f < 300 || f >= 708) return { held: 0, flip: 0, deadpan: 0, write: 0, label: 0 };
  return { held: 1, flip: f < 502 ? 0 : k1(f, [[568, 0], [576, 1], [604, 1], [614, 0]]), deadpan: f < 502 ? 0 : k1(f, [[578, 0], [586, 1], [600, 1], [608, 0]]),
    write: spyAt(t).scribble, label: f < 502 ? 0 : labelAt(f, 576, 600) };
};
/** THE JOKE COUNTER (shot 2; ov_bubbles BUBBLES_SCR; cast + fx the group's little laugh bursts): n (0..5 bubbles popped in, left -> right,
 *  one every ~3 frames 407-419, all SETTLED by 420), each bubble's own scale = bubbleK(t, i), label ("1 IN 5": SETTLED exactly 1 from 421, ON
 *  "one" 422, held to 486, out 486-492), star (0..1 the JOKE-STAR bubble (index STAR_I) glows + bounces on "something funny" 462-472), dim
 *  (0..1 the other four dim a little 462-486), out (0..1 the bubbles pop away 490-500), pop (envelope: ON each bubble's pop (the group's
 *  little laugh burst)), jokePop (shot 3: the lone joke-star bubble drifts in 600-612 over the group and POPS ON "jokes" 616: envelope) */
export const BUBBLE_TEXT = ["HI!", "OK!", "*", "I KNOW!", "SEE YOU LATER!"];
export const STAR_I = 2;
export const bubbleK = (t: number, i: number) => {
  const f = t * FPS;
  if (f < 300 || f >= 502) return 0;
  const f0 = 407 + 3 * i;
  if (f < f0) return 0;
  return keys(f, [[f0, 0], [f0 + 2, 1.12], [f0 + 4, 1]])[0] * (f < 490 + i ? 1 : f < 496 + i ? popOut(f, 490 + i, 496 + i) : 0);
};
export const bubblesAt = (t: number) => {
  const f = t * FPS;
  if (f < 300) return { n: 0, label: 0, star: 0, dim: 0, out: 0, pop: 0, jokePop: 0, jokeIn: 0 };
  if (f >= 502) return { n: 0, label: 0, star: 0, dim: 0, out: 0, pop: 0, jokePop: f < 708 ? wob(f, 616, 1, 4) : 0, jokeIn: f < 708 ? (f < 616 ? k1(f, [[598, 0], [612, 1]]) : 0) : 0 };
  let n = 0;
  for (let i = 0; i < 5; i++) if (f >= 407 + 3 * i) n = i + 1;
  return { n, label: labelAt(f, 422, 486), star: k1(f, [[460, 0], [464, 1], [472, 1], [478, 0]]), dim: k1(f, [[460, 0], [466, 1], [484, 1], [490, 0]]),
    out: k1(f, [[490, 0], [500, 1]]), pop: Math.max(...[0, 1, 2, 3, 4].map((i) => wob(f, 407 + 3 * i, 0.8, 5))), jokePop: 0, jokeIn: 0 };
};
/** THE MEME "THE NOTHING JOKE" (shot 3; cast the friends + SCI B, ov_bubbles the speech bubble, ov_labels "NOT FUNNY", fx the HA burst):
 *  rest (0..1 "The rest?": calm little smiles, a look round 502-528), wave (0..1 PIP's bye-bye wave: an OPEN mitten at SHOULDER height,
 *  short bent sleeved arm, a side wiggle 538-566), bubble ("SEE YOU LATER!" bubble at MEME_SCR, its tail to PIP: SETTLED exactly 1 from
 *  549, ON "see" 550, held to 584, out 584-590), burst (0..1 THE BURST: the group explodes laughing ON "later" 564-566, held; = laughAt),
 *  flip / stare (= clipboardAt.flip / .deadpan), beanLate (0..1 BEAN's blank beat 564-576 (he looks from one to the other, eyes round,
 *  closed mouth), then he GETS IT and joins 578-584), label ("NOT FUNNY" = clipboardAt.label) */
export const memeAt = (t: number) => {
  const f = t * FPS;
  if (f < 502 || f >= 708) return { rest: 0, wave: 0, bubble: 0, burst: 0, flip: 0, stare: 0, blank: 0, beanLate: 0, label: 0 };
  const C = clipboardAt(t);
  return { rest: k1(f, [[502, 0], [508, 1], [524, 1], [530, 0]]), wave: k1(f, [[538, 0], [544, 1], [560, 1], [566, 0]]), bubble: labelAt(f, 550, 566),
    burst: k1(f, [[563, 0], [566, 1], [600, 1], [616, 0]]), flip: C.flip, stare: C.deadpan, blank: k1(f, [[564, 0], [567, 1], [576, 1], [579, 0]]),
    beanLate: k1(f, [[578, 0], [584, 1]]), label: C.label };
};
/** THE HEARTS (shot 3; fx: little round pink hearts (ink outline, a shine) floating up between the friends, then linking them head to head in
 *  a soft arc; never over a face): on (0..1 640-708), link (0..1 the arc of tiny hearts from BEAN's head over PAL's to PIP's 668-700), burst
 *  (envelope ON "I" 672: a little ring of hearts + sparkles as the sun comes back) */
export const heartsAt = (t: number) => {
  const f = t * FPS;
  if (f < 502 || f >= 708) return { on: 0, link: 0, burst: 0 };
  return { on: k1(f, [[640, 0], [652, 1], [700, 1], [708, 0.6]]), link: k1(f, [[666, 0], [672, 1], [698, 1], [706, 0]]), burst: wob(f, 672, 1, 8) };
};
/** FOLLOW + THE LOOP (shot 4; cast BEAN's sign, fx the sparkle + THE POOF): sign (0..1.08 the FOLLOW sign rises 709-714 (board + pole ONE
 *  piece scaling about his RIGHT fist at CHEST height; the board above / screen-LEFT of his head at FOLLOW_C, never over a face); SETTLED 1
 *  from 716 (before "Follow" 717); held to 773; GONE (board + pole together) from 774 under THE POOF), sparkle (envelope ON 714), grin (0..1
 *  a proud grin 710-776), nod (-1..1 a little nod 720-736), poof (0..1 ONE round LIGHT poof cloud over the whole sign 773-783: fully opaque
 *  over the sign at 773-774, then bursting into soft filled puffs), reset (0..1 his face + mittens ease back to frame 0's 778-798) */
export const followAt = (t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, sparkle: 0, grin: 0, nod: 0, poof: 0, reset: 0 };
  if (f < 708) return Z;
  return { sign: f < 709 || f >= 774 ? 0 : k1(f, [[709, 0], [714, 1.08], [716, 1]]), sparkle: wob(f, 714, 1, 5),
    grin: k1(f, [[709, 0], [716, 1], [772, 1], [780, 0]]), nod: f > 720 && f < 736 ? Math.sin(((f - 720) / 16) * Math.PI * 2) * 0.5 : 0,
    poof: f < 773 ? 0 : k1(f, [[773, 0], [783, 1]]), reset: k1(f, [[778, 0], [798, 1]]) };
};
/** BEAN's face moods per line (cast; one feeling per line): deadpan (THE PHONE DEADPAN: half lids, eyes down at the phone, a flat closed mouth,
 *  zero laugh: frame 0 = 1 through shot 1 (except the tiny ha + the look up), THE LOOP: back on 778-798 = 1 at 805 == 0), look (0..1 glances up
 *  at the sky as the cloud covers the sun 192-214), tiny (0..1 the tiny lone "ha" face 112-128: a small closed smile, one squinty eye), blank
 *  (= memeAt.blank: eyes round, looking from one friend to the other, closed mouth), laugh (= laughAt bean), grin (= followAt.grin) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS;
  const dead = f < 300 ? 1 : f >= 708 ? k1(f, [[778, 0], [798, 1]]) : 0;
  return { deadpan: dead, look: f < 300 ? k1(f, [[192, 0], [198, 1], [208, 1], [214, 0]]) : 0, tiny: f < 300 ? k1(f, [[110, 0], [114, 1], [124, 1], [130, 0]]) : 0,
    blank: memeAt(t).blank, laugh: laughAt(t, "bean"), grin: followAt(t).grin };
};
/** a friend's face moods (cast): laugh (= laughAt), shrug (= jokesAt.shrug), rest (= memeAt.rest: calm smile), wave (PIP only: = memeAt.wave:
 *  a sweet "bye!" smile), warm (0..1 the "I like you" soft happy look 640-708) */
export const friendMoodAt = (t: number, who: "pal" | "pip") => {
  const f = t * FPS, M = memeAt(t);
  return { laugh: laughAt(t, who), shrug: jokesAt(t).shrug, rest: M.rest, wave: who === "pip" ? M.wave : 0, warm: f >= 502 && f < 708 ? k1(f, [[640, 0], [652, 1]]) : 0 };
};
/** THE OVERLAY LABELS (ov_labels.tsx / ov_stamp.tsx / ov_bubbles.tsx; global frame): x30 ("x30" STAMP_SCR), jokes ("JOKES?" JOKES_SCR),
 *  oneIn5 ("1 IN 5" ONEIN5_SCR), notFunny ("NOT FUNNY" NOTFUNNY_SCR), iLike ("I LIKE YOU" ILIKE_SCR), meme (the "SEE YOU LATER!" bubble
 *  MEME_SCR) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return { x30: stampAt(t), jokes: jokesAt(t).label, oneIn5: bubblesAt(t).label, notFunny: clipboardAt(t).label, meme: memeAt(t).bubble,
    iLike: f >= 502 && f < 708 ? labelAt(f, 672, 700) : 0 };
};

// ---------------- palettes ----------------
/** cute-eye kit colours (cast_dm_eye / fx_port) */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
/** the limb + head kits' colours (cast_rl_* read these names) */
export const RL_PAL = {
  tape: "#ffd23a", tapeHi: "#fff0a0", tapeCase: "#e0403a", tapeCaseDk: "#a8202a", tick: "#241726", sock: "#f8f4ec", sockStripe: "#e0403a",
  heart: "#e8303a", heartHi: "#ff7a7a", heartDk: "#a8182a", chestGlow: "#ff5a4a", brass: "#d8a83a", brassDk: "#8a6a2a", room: "#f08a8a", roomDk: "#b84a5a",
  rib: "#fff0e0", follow: "#ff4a6a", followText: "#ffffff",
};
/** the head / prop kits' colours (cast_tn_* read these names) */
export const TN_PAL = {
  nose: "#e8303a", noseDk: "#a8182a", clown: "#ff2a3a", clownHi: "#ffd0d0", elastic: "#1a1424", brass: "#d8a83a", stampRed: "#e0242a",
  placard: "#fff4dc", placardInk: "#241726", sign: "#fff4dc", signInk: "#241726",
};
/** "Laugh"'s things. BEAN: a cosy coral SWEATSHIRT (shirt / shirtDk, cream cuffs cuff), navy shorts (shorts / shortsDk), cream knee socks
 *  (sock); PAL: a mint long-sleeved tee (palShirt / palShirtDk), curly ginger hair (palHair / palHairDk), olive shorts (palShorts); PIP: a
 *  lilac hoodie (pipShirt / pipShirtDk), a short dark bob (pipHair / pipHairDk) under a soft yellow beanie (pipHat / pipHatDk), denim shorts
 *  (pipShorts); THE PHONE (phone / phoneDk body, phoneGlow screen: no logo). THE PARK: the lawn (grass / grassDk / grassHi), the path (path /
 *  pathDk), THE BENCH (bench / benchDk frame, cushion / cushionDk, armrests on solid panels), THE BLANKET (gingham blanket / blanketB /
 *  blanketDk), THE POUFS (poufA / poufB / poufC + poufDk), the basket (basket / basketDk), the juice cups (cup / juice), hedges + trees
 *  (hedge / hedgeDk / bark / leaf / leafDk), THE ROUND BUSH (bush / bushDk / bushHi + little berries bushBerry), the hills (hillNear /
 *  hillFar / hillHaze), THE CLOUD (cloudA / cloudB / cloudRim: soft cream-white puffs, a warm gold rim when the sun is behind it). THE
 *  SCIENTISTS (sci / sciDk blob, coat / coatDk, goggle / goggleRim, THE HEADPHONES phones / phonesDk / phonesPad (NO cable)), THE CLIPBOARD
 *  (clip board / clipDk / clipPaper / clipLine), the fat crayon (crayon / crayonDk). FX: HA letters (haFill / haFill2 / haInk), hearts
 *  (heartFx), sparkles, the dust puff. OVERLAYS: labels (labelBg / labelInk / labelRim), "x30" (stampRed / stampInk), "JOKES?" (jokesTag /
 *  jokesInk / jokesQ), "1 IN 5" (countTag / countInk), the bubbles (bubbleBg / bubbleInk / bubbleRim / bubbleStar / bubbleStarHi), "NOT
 *  FUNNY" (nopeTag / nopeInk), "I LIKE YOU" (likeTag / likeInk). The FOLLOW sign = the pink pill. */
export const LG_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#bfe8ff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", poof: "#ffffff", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a",
  // BEAN + PAL + PIP
  shirt: "#ff8a6a", shirtDk: "#d05a4a", cuff: "#fff4e4", shorts: "#3a4a7a", shortsDk: "#24305a", sock: "#fff4e4",
  palShirt: "#8ee0c0", palShirtDk: "#4aa888", palHair: "#e8803a", palHairDk: "#b0502a", palShorts: "#6a7a3a",
  pipShirt: "#b89ae8", pipShirtDk: "#7e62b8", pipHair: "#3a2a3a", pipHairDk: "#1e141e", pipHat: "#ffd86a", pipHatDk: "#d8a83a", pipShorts: "#5a86c8",
  phone: "#3a3a5a", phoneDk: "#24243a", phoneGlow: "#bfe8ff",
  // THE PARK
  grass: "#8ac85a", grassDk: "#5a9a4a", grassHi: "#c8e88a", path: "#f0d8b0", pathDk: "#c8a880",
  bench: "#c8784a", benchDk: "#8a4a2a", cushion: "#ff9a7a", cushionDk: "#d06a5a",
  blanket: "#ff7a7a", blanketB: "#fff4ec", blanketDk: "#c84a5a", poufA: "#5ab8e8", poufB: "#ffd23a", poufC: "#8ee0a0", poufDk: "#3a7aa8",
  basket: "#d8a060", basketDk: "#a86a3a", cup: "#ffffff", juice: "#ffb04a",
  hedge: "#4a9a5a", hedgeDk: "#2e6e44", bark: "#8a5a3a", leaf: "#5aa84a", leafDk: "#3a7a3a",
  bush: "#4aa058", bushDk: "#2e7044", bushHi: "#8ad070", bushBerry: "#ff6a8a",
  hillNear: "#7ab05a", hillFar: "#a8a8c8", hillHaze: "#f0c8a8", cloudA: "#fffaf0", cloudB: "#e8e4f4", cloudRim: "#ffd890",
  // THE SCIENTISTS
  sci: "#ffd8a8", sciDk: "#d8a070", sciB: "#c8e8ff", sciBDk: "#88b0d8", coat: "#ffffff", coatDk: "#c8d0e0", goggle: "#bfe8ff", goggleRim: "#5a6a8a",
  phones: "#ff6a8a", phonesDk: "#b83a5a", phonesPad: "#3a3a5a", clip: "#c8945a", clipDk: "#8a5a3a", clipPaper: "#fffaf0", clipLine: "#8ab0d8",
  crayon: "#ff8a3a", crayonDk: "#c8582a",
  // FX + OVERLAYS
  haFill: "#fff4c8", haFill2: "#ffd23a", haInk: "#241726", heartFx: "#ff5a8a",
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", jokesTag: "#fff4dc", jokesInk: "#2a1c3a", jokesQ: "#ffd23a",
  countTag: "#ffd23a", countInk: "#2a1c3a", bubbleBg: "#ffffff", bubbleInk: "#2a1c3a", bubbleRim: "#2a1c3a", bubbleStar: "#ffd23a", bubbleStarHi: "#fff6c8",
  nopeTag: "#fff4dc", nopeInk: "#e0242a", likeTag: "#ff8ab0", likeInk: "#2a1c3a",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = LG_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key words: never laugh alone 17-31 (C1hook STILL 0-42) | (glide
// 42-62) thirty times more 69-86, other people 96-102, by yourself 114-118 (C1x30 STILL 62-140) | (THE BREATH glide 140-164) Now 191 (C1turn
// STILL 164-226, THE CLOUD 171-191) | (glide 226-246) aren't even about jokes 247-266 (C1jokes STILL 246-300) || secretly listened 322-334
// (C2spy STILL 300-388) | (glide 388-406) one in five 422-430, something funny 462-472 (C2count STILL 406-502) || see you later 550-564,
// THE MEME, isn't for jokes 605-616 (C3meme STILL 502-640) | (glide 640-660) I like you 672-686 (C3heart STILL 660-708, THE CLOUD slides off
// 662-680) || Follow 717 (C4follow STILL 708-778) | THE LOOP glide 778-800 -> C1hook -> frame 0.
// (the watermark corner = plain sky / tree canopy, never the sun, the cloud, a label or an HA letter)
const Pk2 = (x: number, y: number, z: number): V3 => at(PARK, x, y, z);
// C1hook (0-42, 800-805): frame 0 + THE LOOP's landing: BEAN alone on the bench (screen-left, front) with his phone, PAL + PIP laughing on
// the blanket behind (screen-right), THE SUN DISC low between them; every face + the HA letters + the sun below HOOK_CLEAR_Y.
const C1hook = (f: number, d = 0) => K(f, Pk2(-0.05, 1.42, 4.4 - 0.0003 * d), Pk2(0.0, 1.28, -1.4), 50);
// C1x30 (62-140): a touch wider + higher: room above the friends for the HA PILE + "x30" over their side; BEAN's tiny "ha" beside his head
const C1x30 = (f: number, d = 0) => K(f, Pk2(0.15, 1.55, 4.9 - 0.0003 * d), Pk2(0.15, 2.05, -1.4), 54);
// C1turn (164-226): WIDE + a little low: BEAN on the bench + the friends + the sky with THE SUN DISC and THE CLOUD drifting over it
const C1turn = (f: number, d = 0) => K(f, Pk2(0.05, 1.2, 4.5 - 0.0003 * d), Pk2(0.0, 1.72, -2.0), 54);
// C1jokes (246-300): the friends laughing on the blanket (BEAN's bench out of frame screen-left), room up top for "JOKES?"
const C1jokes = (f: number, d = 0) => K(f, Pk2(0.85, 1.4, 1.0 - 0.0003 * d), Pk2(0.85, 1.25, -2.4), 50);
// C2spy (300-388): from the RIGHT side, high + pulled back on THE BUSH (mid-frame, lawn below): the two scientists peeking over it with their headphones + the clipboard (the
// friends out of frame screen-left)
const C2spy = (f: number, d = 0) => K(f, Pk2(3.6, 1.9, 0.8 - 0.0003 * d), Pk2(1.8, 1.2, -4.2), 46);
// C2count (406-502): the three friends laughing in the foreground + the bush with the two spies behind (screen-right); the bubble row above
const C2count = (f: number, d = 0) => K(f, Pk2(0.8, 1.9, 1.9 - 0.0003 * d), Pk2(0.88, 1.75, -3.2), 58);
// C3meme (502-640): the three friends on the blanket, medium; the bush + SCI B with the clipboard screen-right behind them; room for the
// "SEE YOU LATER!" bubble + "NOT FUNNY"
const C3meme = (f: number, d = 0) => K(f, Pk2(0.0, 1.9, 1.4 - 0.0003 * d), Pk2(1.0, 1.1, -3.3), 58);
// C3memeIn (502): "The rest?" opens a touch lower (the friends mid-frame), then tilts UP 502-538 to C3meme (LANDED before "see" 550): the
// friends + SCI B low in the frame, the sky above them free for THE MEME bubble (544-590) AND "NOT FUNNY" (570-606) at the same time
const C3memeIn = (f: number) => K(f, Pk2(0.0, 1.9, 1.4), Pk2(1.0, 0.98, -3.3), 58);
// C3heart (660-708): high, wide: the three friends + both scientists whole (screen-right) + the sky with THE CLOUD over THE SUN DISC above the heads (the cause of the warm flood)
const C3heart = (f: number, d = 0) => K(f, Pk2(0.9, 2.0, 0.6 - 0.0003 * d), Pk2(1.0, 1.55, -3.0), 76);
// C4follow (708-778): a touch wider than the hook: the FOLLOW board whole above / screen-left of BEAN's head (clear of the left edge + the
// watermark), the friends laughing behind
const C4follow = (f: number, d = 0) => K(f, Pk2(-0.7, 1.5, 4.0 - 0.0003 * d), Pk2(-0.4, 1.4, -1.4), 58);
export const CAMS: Record<number, CK[]> = {
  // C1turn -> C1jokes: a HARD CUT on "Most" 236 (any glide from the wide to the friends' close-up swept BEAN's face across the left edge)
  1: [C1hook(0), C1hook(42, 42), C1x30(62), C1x30(140, 78), C1turn(164), C1turn(235, 71), C1jokes(236), C1jokes(300, 64)],
  // the spies -> the count: a HARD CUT on "and" 402 (a glide here swept the friends' faces across the left edge)
  2: [C2spy(300), C2spy(401, 101), C2count(402), C2count(502, 100)],
  3: [C3memeIn(502), C3meme(538), C3meme(640, 102), C3heart(660), C3heart(708, 48)],
  4: [C4follow(708), C4follow(778, 70), C1hook(800), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the x30 slam 68, THE BURST 566). Never at the loop. */
const KICKS: [number, number][] = [[68, 0.0003], [566, 0.00025]];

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
/** the story camera at (id, f): camBase + the kicks (world.ts applies cam.rotateZ(roll)) */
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
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops); equal at THE LOOP's ends
// (805 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [299, 0.035], [300, 0.04], [501, 0.04], [502, 0.035], [707, 0.035], [708, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
