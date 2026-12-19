// "Fearsmell" (YOU CAN SMELL FEAR, literally: scientists collected armpit sweat from people watching scary movies; then strangers sniffed it.
// THE TWIST: just smelling fear sweat made the sniffers make a scared face too: their eyes went wide, and they had no idea why. Fear is
// contagious... through your nose (de Groot JHB, Smeets MAM, Kaldewaij A, Duijndam MJA & Semin GR, "Chemosignals communicate human emotions",
// Psychological Science 2012;23(11):1417-1424; earlier: Chen D & Haviland-Jones J, Perceptual and Motor Skills 2000;91:771-781)): Bean Stories
// short, timed to ~/fearsmell-short/voice/words.json (56 words, the last word "facts." ends 23.31 s = frame 699; voice.wav 23.51 s; the pause
// is already in the voice before "Now the weird part" ("it." ends 240 -> "Now" 283)). TOTAL 736 frames (24.533 s) = the voice + a ~1.2 s loop
// tail (the FOLLOW sign POOFS, the light goes golden again, the camera glides back to the hook framing, BEAN leans in to the FEAR jar and his
// eyes SNAP WIDE = frame 0). The mix is exactly MIX_SAMPLES = 1177600 samples at 48 kHz.
// THE FACT (SCRIPT.md): sweat was collected from the armpits of men watching frightening film clips; other people later smelled it without
// knowing what it was; the sniffers made a fearful face themselves (the eye-widening forehead muscle), opened their eyes wider, without
// consciously noticing the smell (de Groot et al. 2012). On screen: "smell fear" = BEAN sniffing a jar labelled "FEAR", his eyes SNAP wide
// (frame 0); "armpit sweat" = little round white COTTON PADS under the volunteers' arms; "scary movies" = THE MINI CINEMA (a CUTE round ghost
// on a big screen; PAL + PIP with popcorn, cute light-blue sweat drops); SCI B collects the pads on a FLAT TRAY into the FEAR jar; "strangers
// sniffed it" = BEAN + SCI A at THE SNIFF STATION sniffing a jar labelled "?" (they don't know); "Now the weird part" = SCI A presses THE BIG
// RED BUTTON: THE SPOOKY MODE LAMP turns the lab a moody (bright) purple-blue + the blinds roll halfway down; "scared face" = BEAN's face morphs
// into the cute SCARED FACE + THE TWIN CARD ("MOVIE WATCHER" = "SNIFFER", both scared); "eyes went wide" = his eyes POP bigger + a ring
// burst; "no idea why" = a shrug + "NO IDEA WHY" + a big "?"; "contagious... through your nose" = THE MEME "THE NOSE DOMINO".
//
// ===================== THE CHANNEL STANDARD (as "Laugh" / "Mosquito") ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Fearsmell.tsx): "YOU CAN / SMELL / FEAR" ("FEAR" yellow). White with the thick
//   dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> its bottom edge
//   ~HOOK_BOTTOM), eases out by HOOK_OUT 75. FEAR punches ON "fear" 17 (HOOK_PULSE). Frame 0 leaves room for it: every face, the jar, the puff
//   and THE SUN DISC sit BELOW HOOK_CLEAR_Y in C1hook. Captions OFF 0-45 (CAP_OFF: the hook says it).
// 2 SHORT: 24.5 s, 5 shots, 4 HARD cuts (83 "Scientists", 332 "Just", 552 "Fear", 632 the pause before "Follow"), every gag on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("You can smell fear. Literally."), the evidence ("Scientists collected armpit sweat from people watching
//   scary movies. Then strangers sniffed it."), building to ONE twist ("Now the weird part. Just smelling fear sweat made the sniffers make a
//   scared face too. Their eyes went wide... and they had no idea why."), the peak ("Fear is contagious... through your nose."), follow.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("smell fear" 9-17, "literally" 46, "armpit sweat" 113-125, "scary
//   movies" 157-167, "strangers sniffed" 208-223, "scared face" 398-407, "eyes went wide" 454-469, "no idea why" 510-524, "contagious" 565,
//   "through your nose" 596-608, "Follow" 644): glides >= 18 frames, eased, never a whip, never through a prop / character. Cuts: 83 (hard,
//   "Scientists": THE MINI CINEMA), 332 (hard, "Just": BEAN's close-up), 552 (hard, "Fear": THE NOSE DOMINO), 632 (hard, the pause before
//   "Follow": BEAN at his station). THE LOOP: 736 flows into 0 (the camera glides back to C1hook, no cut).
// 3 LIGHT golden hour through the BIG ROUND LAB WINDOWS: THE LAB "golden" (frame 0: a cosy lab at golden hour, a LOW warm SUN DISC in the
//   left round window, long warm window light across the checker floor toward the lens, cool blue shade, haze + motes) -> "Now the weird part"
//   283 (C2calmB STILL, THE CAUSE IN FRAME): SCI A presses THE BIG ROUND RED BUTTON (buttonAt 280-286) -> THE SPOOKY MODE LAMP (a round ceiling
//   lamp) clicks on purple, the window BLINDS roll halfway down (blindsAt 285-305: soft, never hard light shafts) -> the lab turns a moody but
//   BRIGHT purple-blue (look "golden" -> "spooky" 285-301; faces bright, never dark) -> spooky through the twist + THE MEME + FOLLOW -> THE LOOP
//   (C5follow -> the glide): THE LAMP clicks off + the blinds roll up (704-722), warm gold floods back ("spooky" -> "golden" 704-724) = frame 0.
// 4 FACES one feeling per line (BEAN's hilarious cute SHOCK at the FEAR jar // the volunteers' nervous popcorn movie night // the strangers'
//   innocent curious sniff // the SCARED FACE // the eye POP // the clueless shrug // THE NOSE DOMINO: the chain of pops, BEAN's deadpan +
//   the collar // the proud FOLLOW -> the sniff + SNAP = frame 0).
//   THE MEME ONLY at the peak (552-632): "THE NOSE DOMINO" (dominoAt / collarAt / puffAt): a ROW of sniffers (SCI B standing, PIP, PAL, BEAN
//   on round stools); the soft green-grey smell PUFF rises from the open FEAR jar to SCI B's nose -> SCI B's eyes POP WIDE (pop!) -> the puff
//   HOPS to PIP's nose -> PIP pops ON "contagious" 565 -> hops to PAL -> PAL pops (576) -> the chain reaches BEAN at the end: he SEES IT COMING
//   (his eyes follow the drifting puff 584-596), DEADPANS into the lens ON "through" 596 and slowly pulls his sweatshirt COLLAR up over his
//   nose (600-612: both mittens at CHIN height on the collar, never touching the nose); the puff bumps the collar ON "nose" 612 and fizzles.
//   NEW vs every earlier short (checked src/videos/*: the nothing joke + clipboard deadpan, the magnet coronation, the tomato juice toast, the
//   totally-normal sip, the smug chew, the buffering stare, the scroll freeze, the foggy stare, the grandpa ear flap, the night-guard nod, the
//   pillow-crease stare, the proud parent tear, the stare-down, the dead-inside deflate, the who-dis chin tuck, the side-eye of betrayal, the
//   proud nightlight, the green puffer, the secondhand cringe, the eyebrow wiggle, the nope: no chain reaction of pops, no collar-over-nose).
// Every character GENERIC: BEAN (the name BEAN: messy brown hair, his normal RED cartoon nose, CUTE CARTOON EYES; a cosy coral LONG-SLEEVED
// sweatshirt with cream cuffs + a soft roll COLLAR (THE COLLAR gag), navy shorts, cream knee socks: never bare long tan arm curves); PAL
// (curly ginger hair, a mint long-sleeved tee, olive shorts); PIP (a short dark bob + a soft yellow beanie, a lilac long-sleeved hoodie,
// denim-blue shorts); THE SCIENTISTS (SCI A + SCI B: two ROUND WIDE cute blobs (scale SCI_SC) in white lab coats, round lab goggles on the
// forehead, bump-free MITTENS, DOT EYES; NO headphones). Never tall capsules. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up, no bumps on fists; blends included; every arm turn through edge-on uses safeTurn / shortest-path blends).
// OPEN palms / fists / MITTENS only. Arms SHORT, BENT, SLEEVED (no long tan arm curves, no long upright arm tubes with knob tips, also NOT in
// the startle / scared / pop poses); the shrug = short bent sleeved arms with OPEN palm mittens at SHOULDER height; arms never cross faces;
// no single protruding digit at any frame. Hands NEVER in front of the lower belly, hips or crotch (anyone); every transition at CHEST height
// or above. NOTHING stick-, knob- or tube-shaped at belly / hip height (THE STANDS are fat solid round plinths, THE STOOLS fat round drums,
// the button console a solid round pedestal; no tape, tubes, poles, sticks). Held items at chest height or above only (the popcorn bowls (both
// mittens), the tray (flat, both mittens), the FOLLOW sign). No character directly behind another's hips. No tube / worm fx: the smell is
// soft ROUND PUFFS, never wavy tubes; no hoses, pipes, cables, cords, straws (the ceiling lamp is FLUSH, no cord; the screen has no cable). No
// tongue. NO nose-picking: NEVER a finger or a hand at a nose (the sniff = a lean + a puff; THE COLLAR is gripped at CHIN height). No tall pink
// capsule silhouettes. No smoking, no alcohol, no drinks (popcorn only). No brands, no logos (the screen: a cute generic ghost, no film).
// Eyes are always cute cartoon eyes. NO OPEN MOUTH showing its inside. THE SCARED FACE = cute: BIG ROUND WIDE EYES (white ring + dark pupil +
// shine), raised brows, a tiny closed "o" mouth (filled dark, no inside detail); never creepy, never bloodshot, no screaming open mouth.
// SWEAT = little light-blue teardrops on FOREHEADS only + small round white COTTON PADS under the volunteers' arms (arms DOWN at the sides or
// bent at chest: never raised, never showing an armpit). Faces are never cropped. Signs: the FOLLOW board + pole appear TOGETHER as ONE piece
// (never a bare pole in a fist), the board never crosses any face; on exit board + pole vanish together on the SAME frame under ONE round
// LIGHT poof cloud (no columns, no rings, never dark). Labels >= 6 % of the frame height and READABLE ON their key word ("LITERALLY" 46,
// "STRANGERS" 208, "SPOOKY MODE" 289, "SCARED FACE" 398, THE TWIN CARD 407, "NO IDEA WHY" 510, FOLLOW 644): SETTLED (no scaling, no motion
// blur) on the key-word frame. No partial words on holds. Slates / labels appear only after the camera LANDS, never over a face. Watermark +
// captions + hook text on (Fearsmell.tsx). The watermark corner (top-left) stays clear on every frame. No hard light-shaft lines (soft
// feathered pools only). No floating box sets (THE LAB is a closed room: walls, ceiling, floor). A VISIBLE light source: THE SUN DISC in the
// left round window (frame 0, C2calm, THE LOOP) + THE SPOOKY MODE LAMP after 283. No full-black frames.
// World units metres. ONE PLACE:
//   LAB (0,0,0)   THE LAB (every shot): a cosy cartoon lab looking toward -z: the back wall with TWO BIG ROUND WINDOWS (the low golden sun disc
//                 in the LEFT one), roll-down BLINDS in both, THE SPOOKY MODE LAMP flush on the ceiling; THE SNIFF STATION in the middle (BEAN's
//                 round stool + THE STAND with THE JAR on it, screen-right of him; THE BUTTON CONSOLE screen-right beyond it with SCI A);
//                 THE MINI CINEMA screen-right (THE SCREEN angled in the back-right corner, PAL + PIP on round stools facing the lens with
//                 popcorn, SCI B with the tray beside them, THE SIDE TABLE with the FEAR + CALM jars); THE DOMINO ROW screen-left (shot 4
//                 only: SCI B, PIP, PAL on the row; BEAN at his station = the end of the row; THE ROW STAND with the jar in front of SCI B).
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 736;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1177600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const LAB: V3 = [0, 0, 0];

/** THE HOOK TEXT (lead overlay, Fearsmell.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM (3 lines at HOOK_SIZE @1080). Every face, the jar,
 *  the puff + the sun disc sit below HOOK_CLEAR_Y while it shows (C1hook). FEAR punches on "fear" 17 (HOOK_PULSE). */
export const HOOK_LINES = ["YOU CAN", "SMELL", "*FEAR*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [17];
/** the pauses (frames, [a, b)): THE BREATH "it." -> "Now" (C2calm holds: the strangers' innocent sniff settles, SCI A hops to the button);
 *  PAUSE1 "fear." -> "Literally." (BEAN's shock holds), PAUSE2 "Literally." -> "Scientists" (the cut 83), PAUSE3 "movies." -> "Then" (the glide
 *  182-200 to C2calmA), PAUSE4 "part." -> "Just" (the cut 332), PAUSE5 "too." -> "Their" (the push-in 440-452), PAUSE6 "why." -> "Fear" (the cut
 *  552), PAUSE7 "nose." -> "Follow" (the collar gag ends, the cut 632). CAP_OFF = captions hidden 0-45 (the hook text says "You can smell
 *  fear"). */
export const PAUSE: [number, number] = [240, 283];
export const PAUSE1: [number, number] = [29, 46];
export const PAUSE2: [number, number] = [64, 83];
export const PAUSE3: [number, number] = [182, 201];
export const PAUSE4: [number, number] = [310, 332];
export const PAUSE5: [number, number] = [427, 446];
export const PAUSE6: [number, number] = [536, 552];
export const PAUSE7: [number, number] = [622, 644];
export const CAP_OFF: [number, number] = [0, 45];
/** THE LOOP grid: 736 frames = 1177600 samples = 46 beats x 25600 samples EXACTLY. LOOP_N = 23 whole idle cycles per loop (CYC_P = 32 frames
 *  EXACTLY: breathing, the popcorn crunch, the ghost's bob, motes); BEAT_P = CYC_P / 2 = 16 frames = 112.5 BPM, 46 beats per loop (frame 0 = a
 *  downbeat; beat b at sample b x 25600 = frame b x 16). Every periodic idle in a looping shot (1, 5) is written as cyc(f, k) (k whole, or a
 *  whole fraction of LOOP_N: 1 / 23) or is still at 0 and 736. Never use f % CYC_P. */
export const LOOP_N = 23;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE SNIFF STATION, GOLDEN HOUR (C1hook STILL 0-83; HARD CUT 83) ----
  you: 0,         // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: the cosy golden-hour lab, the LOW SUN DISC in the left round window, long
  can: 5,         //   warm light across the floor; BEAN on his round stool LEANS IN to the open jar labelled "FEAR" on its little round stand
  smell: 9,       //   (sniffAt 1), a soft round green-grey PUFF rising from the jar into his nose (puffAt), and his eyes are SNAPPED WIDE in a
  fear: 17,       //   hilarious cute SHOCK (scaredAt 1: big round eyes, raised brows, a tiny "o", one sweat drop); FEAR punches 17 + a re-POP of
                  //   the eyes (popAt.hook) + the lid wobble; PAL + PIP far behind in the cinema corner (popcorn). Everything below HOOK_CLEAR_Y
  literally: 46,  // "LITERALLY.": "LITERALLY" label (ov_labels LITERALLY_SCR: SETTLED from 45, ON 46, held to 72, out 72-78); BEAN eases back
                  //   into a bewildered blink (56-74), the shock fading to a small worried look
  // ---- shot 2 THE MINI CINEMA -> THE SNIFF STATION (HARD CUT 83; C2cinema STILL 83-182 -> glide 182-200 -> C2calmA STILL 200-244 -> glide -> C2calmB STILL 270-332; "golden"
  //      -> "spooky" 285-301) ----
  cut1: 83,
  scientists: 83, // "SCIENTISTS COLLECTED ARMPIT SWEAT FROM PEOPLE WATCHING SCARY MOVIES.": THE MINI CINEMA: PAL + PIP on round stools facing the
  collected: 100, //   lens, a big screen angled in the corner beside them with a CUTE round GHOST bobbing (movieAt), both holding POPCORN bowls at
  armpit: 113,    //   chest height in both mittens (crunch); small round white COTTON PADS under their arms (padsAt.worn) + cute light-blue sweat
  sweat: 125,     //   drops (sweatAt); "armpit" 113 - "sweat" 125: the pads HOP (a soft arc each) from under their arms onto SCI B's FLAT TRAY
  from: 132,      //   (padsAt.hop 114-128, settled ON "sweat" 125: a little pad glow); "scary" 157: THE GHOST goes "BOO" (movieAt.boo: grows +
  people: 137,    //   wiggles 154-166), PAL + PIP jump (scaredAt 1 156-182, popcorn hops out of the bowls), sweat drops pop; SCI B tips the tray:
  watching: 146,  //   the pads hop into the FEAR jar on the side table (padsAt.toJar 160-172; the CALM jar beside it keeps its own two pads)
  scary: 157,
  movies: 167,
  // the glide 182-200 to C2calmA (BEAN on his stool + THE STAND with the "?" jar + SCI A + THE BUTTON CONSOLE + the windows + THE LAMP)
  then: 201,      // "THEN STRANGERS SNIFFED IT.": BEAN + SCI A at THE SNIFF STATION: the jar now labelled "?" (they don't know: jarAt.label);
  strangers: 208, //   "STRANGERS" label (ov_labels STRANGERS_SCR: SETTLED from 207, ON 208, held to 236, out 236-242); the lid pops off 212
  sniffed: 223,   //   (jarAt.lidPop); "sniffed" 223: BOTH lean in + sniff (sniffAt 214-244), two small puffs (puffAt) into their noses: innocent,
  it: 233,        //   curious, no reaction yet (beanMoodAt.curious)
  // THE BREATH 240-283: a calm beat; SCI A hops sideways to THE BUTTON CONSOLE (sciPt 258-272)
  now: 283,       // "NOW THE WEIRD PART.": SCI A presses THE BIG ROUND RED BUTTON ON "Now" (buttonAt.press 279-286, clunk 283) -> THE SPOOKY MODE
  the: 289,       //   LAMP clicks on purple (spookyAt.lamp 283-287) + "SPOOKY MODE" (ov_labels SPOOKY_SCR: SETTLED from 288, ON "the" 289, held
  weird: 292,     //   to 318, out 318-324) + the BLINDS roll halfway down (blindsAt 285-305) -> the lab turns a moody BRIGHT purple-blue (look
  part: 299,      //   "golden" -> "spooky" 285-301); BEAN + SCI A look up at the lamp (beanMoodAt.lookUp 288-310)
  // ---- shot 3 BEAN's CLOSE-UP (HARD CUT 332; C3close STILL 332-440 -> push-in 440-452 -> C3eyes STILL 452-476 -> pull-back 476-494 ->
  //      C3shrug STILL 494-552; "spooky") ----
  cut2: 332,
  just: 332,      // "JUST SMELLING FEAR SWEAT MADE THE SNIFFERS MAKE A SCARED FACE TOO.": BEAN at the open FEAR jar (close-up: his face + the jar
  smelling: 339,  //   top); "smelling" 339: he leans in + sniffs, a puff into his nose (puffAt 336-352); a beat; his face MORPHS into the cute
  fear2: 351,     //   SCARED FACE (scaredAt 392-397: big round wide eyes, raised brows, a tiny "o", a sweat drop), SETTLED ON "scared" 398;
  sweat2: 359,    //   "SCARED FACE" label (ov_labels SCARED_SCR: SETTLED from 397, ON 398, held to 438, out 438-444); THE TWIN CARD (ov_twin
  made: 368,      //   TWIN_SCR: SETTLED from 406, ON "face" 407, held to 438, out 438-444: "MOVIE WATCHER" (PAL's scared face) = "SNIFFER"
  the2: 373,      //   (BEAN's scared face), side by side, both scared)
  sniffers: 377,
  make: 390,
  a: 395,
  scared: 398,
  face: 407,
  too: 416,
  // the push-in 440-452 to C3eyes (his face big: the eyes)
  their: 446,     // "THEIR EYES WENT WIDE...": his eyes grow on "eyes" 454 (popAt.eyes) and POP even BIGGER, SETTLED ON "wide" 469 with a soft
  eyes: 455,      //   RING BURST round his head (popAt.ring ON 469: one expanding round light ring of little dots: never a hard line)
  went: 463,
  wide: 469,
  // the pull-back 476-494 to C3shrug (his upper body: room for the shrug + the label)
  and: 494,       // "AND THEY HAD NO IDEA WHY.": still scared-eyed, BEAN SHRUGS (shrugAt 498-536: short bent sleeved arms, OPEN palm mittens at
  they: 499,      //   SHOULDER height, splayed outward) + "NO IDEA WHY" label with a BIG round "?" (ov_labels NOIDEA_SCR: SETTLED from 509, ON
  had: 504,       //   "no" 510; the "?" pops ON "idea" 515; held to 540, out 540-546)
  no: 510,
  idea: 515,
  why: 524,
  // ---- shot 4 THE NOSE DOMINO (HARD CUT 552; C4domino STILL 552-632; "spooky") ----
  cut3: 552,
  fear3: 552,     // "FEAR IS CONTAGIOUS... THROUGH YOUR NOSE.": THE MEME (see the header): the row SCI B, PIP, PAL, BEAN; the puff jar -> SCI B
  is: 560,        //   552-558 (SCI B pops 558), SCI B -> PIP 560-566 (PIP pops ON "contagious" 565-566), PIP -> PAL 570-576 (PAL pops 576), PAL ->
  contagious: 565, //  BEAN 582-612 (a slow drift: BEAN SEES IT COMING 584-596, DEADPANS into the lens ON "through" 596, pulls his COLLAR up over
  through: 596,   //   his nose 600-612 (collarAt), the puff BUMPS the collar ON "nose" 612 + fizzles 612-622)
  your: 604,
  nose: 608,
  // ---- shot 5 FOLLOW (HARD CUT 632; C5follow STILL 632-708 -> THE LOOP glide 708-728 -> C1hook STILL 728-736; "spooky" -> "golden" 704-724) ----
  cut4: 632,
  follow: 644,    // "FOLLOW FOR MORE WEIRD BODY FACTS.": BEAN at his station (collar down), the FOLLOW sign rises with a sparkle (633-640: board +
  for: 655,       //   pole ONE piece about his RIGHT fist at CHEST height, the board above / screen-LEFT of his head, never over a face, SETTLED 1
  more: 660,      //   from 642 (before "Follow" 644)), a proud grin + a nod (648-664)
  weird2: 668,
  body: 677,
  facts: 685,
  loop: 703,      // THE LOOP: ONE round LIGHT POOF swallows the sign: board + pole vanish together ON 704 (followAt.poof 703-713); SCI A presses the
                  //   button again (buttonAt 698-706): THE LAMP clicks off + the blinds roll up (704-722), gold floods back ("spooky" -> "golden"
                  //   704-724); the camera glides 708-728 back to C1hook; BEAN leans in to the jar (sniffAt 716-726), the puff rises (714-),
                  //   his eyes SNAP WIDE 731-734 = frame 0
  end: 736,
} as const;

export type Look = "golden" | "spooky";
export type Place = "lab";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 83, look: "golden", place: "lab", light: "golden" },    // THE SNIFF STATION hook + "LITERALLY"
  { id: 2, a: 83, b: 332, look: "golden", place: "lab", light: "golden" },  // THE MINI CINEMA -> the strangers' sniff -> THE BUTTON (spooky 285-301)
  { id: 3, a: 332, b: 552, look: "spooky", place: "lab", light: "golden" }, // BEAN's CLOSE-UP: the scared face, the eye pop, "no idea why"
  { id: 4, a: 552, b: 632, look: "spooky", place: "lab", light: "golden" }, // THE NOSE DOMINO (the meme)
  { id: 5, a: 632, b: 736, look: "spooky", place: "lab", light: "golden" }, // FOLLOW + THE LOOP (golden again 704-724)
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "spooky", 285, 301, "lab"],      // "Now the weird part": SCI A's button -> THE SPOOKY MODE LAMP + the blinds: moody bright purple-blue
  ["spooky", "golden", 704, 724, "lab"],      // THE LOOP: the lamp clicks off + the blinds roll up: warm gold floods back = frame 0
];
/** shots that share another shot's (frozen) sun: every shot uses the hook's world bearing (one sun; THE LOOP 5 == 1) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1, 5: 1 };
export const CUTS = [83, 332, 552, 632];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** which 3D layer Fearsmell.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 32 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 46 per loop: loop-safe) + the
 *  beat index 0..45 */
export const beatPh = (f: number) => cyc(f, 2);
export const beatIdx = (f: number) => Math.floor((loopF(f) * LOOP_N * 2) / TOTAL);
/** overlay pop scale at f (0 = off): eased in over `inn` frames with a 12 % overshoot, held, a quick shrink over `out` frames before f1.
 *  (Named popScale: popAt is THE EYE POP state below.) */
export const popScale = (f: number, f0: number, f1: number, inn = 6, out = 6): number => {
  if (f < f0 || f >= f1) return 0;
  const a = keys(f, [[f0, 0], [f0 + inn * 0.65, 1.12], [f0 + inn, 1]])[0];
  return out > 0 && f >= f1 - out ? a * (1 - smooth((f - (f1 - out)) / out)) : a;
};
/** a seeded 0..1 hash (deterministic per integer pair) */
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a SLAM that is SETTLED before its key word (no scaling / motion ON the key-word frame): it lands FROM 1.35 at f0 - 7 to 0.96 at f0 - 5,
 *  a tiny squash, and holds exactly 1 from f0 - 1 (0 before f0 - 7) */
export const slamAt = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 (the WHOLE thing scales uniformly about its grip) */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
/** a label / card: settled exactly 1 from `key` - 1 (settleAt), held to `hold`, shrinking away over `out` frames; 0 outside */
const labelAt = (f: number, key: number, hold: number, out = 6) => (f < key - 6 || f >= hold + out ? 0 : f < hold ? settleAt(f, key) : popOut(f, hold, hold + out));

// ---------------- the BODY CONTRACT (the shared limb / hand kits read these; ONE design, fixed lengths) ----------------
/** BEAN's (and his friends') proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (the seated mitten arms of
 *  cast_fs_bean: one sleeve, one skin tone, one ink weight). */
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

// ---------------- contract points (local to LAB) ----------------
export const GROUND_Y = 0, WALL_T = 0.12;
/** THE LAB (local to LAB; every shot). Looking toward -z (the back wall + its two big round windows; the lens at +z). A closed room: the
 *  floor (GROUND_Y) x LB_X0..LB_X1, the back wall at LB_BACK_Z, a front closure at LB_FRONT_Z behind every camera, the ceiling LB_CEIL.
 *  THE WINDOWS: two BIG ROUND windows in the back wall (WIN_A centre (x, y) = the LEFT one with THE SUN DISC low in its painted golden view at
 *  LAB_SUN_UV; WIN_B the right one), radius WIN_R; each with a roll-down BLIND (blindsAt: 0 rolled up .. 1 = halfway down).
 *  THE SPOOKY MODE LAMP (LAMP_C, radius LAMP_R): a big round lamp FLUSH on the ceiling (no cord), warm-off / purple-on (spookyAt.lamp).
 *  THE SNIFF STATION: BEAN's round STOOL (seat top SEAT_Y, radius STOOL_R) at BEAN_X (his card plane z = STATION_Z); THE STAND (STAND_C, a
 *  fat solid round plinth, top STAND_Y, radius STAND_R) in front of him screen-right; THE JAR on it (JAR_R, JAR_H: a round glass jar, a
 *  round lid, a cream label "FEAR" / "?" (jarAt.label)). THE BUTTON CONSOLE (BUTTON_C: a solid round pedestal, the BIG ROUND RED BUTTON on
 *  top at BUTTON_Y, BUTTON_R) screen-right of the stand; SCI A stands at SCI_A_SNIFF (shot 2 until 258) / SCI_A_BUTTON (beside the console).
 *  THE MINI CINEMA (screen-right): THE SCREEN (SCREEN_C centre, SCREEN_W x SCREEN_H, turned SCREEN_YAW rad about y from facing +z: angled in
 *  the back-right corner toward the stools), PAL + PIP on round stools at CIN_PAL / CIN_PIP (card planes), SCI B standing at SCI_B_CIN with
 *  the tray, THE SIDE TABLE (SIDE_C, top SIDE_Y) with the FEAR jar (JAR_FEAR_C) + the CALM jar (JAR_CALM_C).
 *  THE DOMINO ROW (shot 4; screen-left of BEAN): SCI B at SCI_B_ROW (standing), PIP at ROW_PIP, PAL at ROW_PAL (stools), BEAN at his station
 *  = the END of the row; THE ROW STAND (ROW_STAND_C, top ROW_STAND_Y) with the jar in front of SCI B.
 *  The FOLLOW board above / screen-LEFT of BEAN's head at his station (FOLLOW_C). */
export const LB_X0 = -3.8, LB_X1 = 3.8, LB_BACK_Z = -3.0, LB_FRONT_Z = 6.0, LB_CEIL = 3.2;
export const WIN_A: [number, number] = [-1.3, 1.85], WIN_B: [number, number] = [1.2, 1.85], WIN_R = 0.8;
/** THE SUN DISC's spot in WIN_A's painted view (u, v 0..1 across the window square, v up) */
export const LAB_SUN_UV: [number, number] = [0.4, 0.34];
export const LAMP_C: V3 = [0.15, LB_CEIL - 0.08, -0.7], LAMP_R = 0.34;
export const SEAT_Y = 0.45, STOOL_R = 0.24;
export const BEAN_X = -0.55, STATION_Z = 0;
export const STAND_C: V3 = [-0.17, GROUND_Y, 0.3], STAND_Y = 0.86, STAND_R = 0.15;
export const JAR_R = 0.1, JAR_H = 0.2;
export const BUTTON_C: V3 = [0.72, GROUND_Y, -0.58], BUTTON_Y = 0.56, BUTTON_R = 0.1;
export const SCI_A_SNIFF: V3 = [0.32, GROUND_Y, -0.05], SCI_A_BUTTON: V3 = [1.27, GROUND_Y, -0.1];
export const SCREEN_C: V3 = [3.0, 1.62, -2.1], SCREEN_W = 1.6, SCREEN_H = 1.0, SCREEN_YAW = -0.7;
export const CIN_PAL: V3 = [1.97, SEAT_Y, -0.35], CIN_PIP: V3 = [2.53, SEAT_Y, -0.35];
export const SCI_B_CIN: V3 = [3.2, GROUND_Y, 0.25];
export const SIDE_C: V3 = [3.56, GROUND_Y, -0.6], SIDE_Y = 1.2, SIDE_R = 0.22;
export const JAR_FEAR_C: V3 = [3.47, SIDE_Y, -0.6], JAR_CALM_C: V3 = [3.67, SIDE_Y, -0.6];
export const SCI_B_ROW: V3 = [-2.25, GROUND_Y, -0.25], ROW_PIP: V3 = [-1.55, SEAT_Y, 0], ROW_PAL: V3 = [-1.05, SEAT_Y, 0];
export const ROW_STAND_C: V3 = [-1.99, GROUND_Y, 0.4], ROW_STAND_Y = 0.38;
export const FOLLOW_C: V3 = [-0.84, 1.95, 0.18], FOLLOW_W = 1.0, FOLLOW_H = 0.4;
/** a seated character's head centre above its seat point (the seated kit: hip 0.56 + head 0.74) */
export const SIT_HEAD_DY = 0.85;
/** THE SCIENTISTS' card scale (the round blob drawn at 0.82 m tall x SCI_SC: eyes at ~0.585 x SCI_SC above the soles) */
export const SCI_SC = 1.3;
/** THE KEY LIGHTS (WORLD bearings, deg; 270 = from -z = through the back windows): the golden window sun (LB_SUN_*: low, long warm light
 *  across the floor toward the lens) and THE SPOOKY key (LB_SPOOKY_*: high, from THE LAMP: soft short shadows, purple-blue). */
export const LB_SUN_BEARING = 264, LB_SUN_EL = 14;
export const LB_SPOOKY_BEARING = 250, LB_SPOOKY_EL = 62;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06); the cards: [x, y, card
 *  height]): "LITERALLY" (ov_labels; below the hook band, it lands while the hook eases out), "STRANGERS", "SPOOKY MODE" (beside THE LAMP),
 *  "SCARED FACE", THE TWIN CARD (ov_twin: two round portraits + their name plates), "NO IDEA WHY" (+ the big "?"). All clear of faces, the
 *  hook band 0-75 (.125-.36) and the watermark corner (cam pass). */
export const LITERALLY_SCR: [number, number, number] = [0.5, 0.7, 0.07];
export const STRANGERS_SCR: [number, number, number] = [0.5, 0.22, 0.065];
export const SPOOKY_SCR: [number, number, number] = [0.6, 0.2, 0.06];
export const SCARED_SCR: [number, number, number] = [0.5, 0.2, 0.07];
export const TWIN_SCR: [number, number, number] = [0.5, 0.74, 0.26];
export const NOIDEA_SCR: [number, number, number] = [0.5, 0.2, 0.065];
export const HOLD_SCR: [number, number, number] = [0.5, 0.24, 0.065];

// ---------------- anchors (world) ----------------
const Lb = (x: number, y: number, z: number): V3 => at(LAB, x, y, z);
export type Sitter = "bean" | "pal" | "pip";
export type SciWho = "sciA" | "sciB";
export type Who = Sitter | SciWho;
/** a sitter's seat point (world: the hip line's x on the stool top, its card plane z) per shot: BEAN always at THE SNIFF STATION; PAL + PIP
 *  in THE MINI CINEMA (shots 1, 2, 3, 5) or on THE DOMINO ROW (shot 4) */
export const seatAt = (who: Sitter, id: number): V3 => {
  if (who === "bean") return Lb(BEAN_X, SEAT_Y, STATION_Z);
  const p = id === 4 ? (who === "pal" ? ROW_PAL : ROW_PIP) : who === "pal" ? CIN_PAL : CIN_PIP;
  return Lb(p[0], p[1], p[2]);
};
/** a sitter's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const headRestPt = (who: Sitter, id: number): V3 => { const s = seatAt(who, id); return [s[0], s[1] + SIT_HEAD_DY, s[2] + 0.04]; };
/** BEAN's head centre at rest at his station (world) */
export const beanHeadPt = (): V3 => headRestPt("bean", 1);
/** a scientist's soles (world) at (shot id, t), or null when not in the shot: SCI A: THE BUTTON spot (1, 3, 4, 5), shot 2: the sniff spot ->
 *  a little sideways hop to THE BUTTON 258-272; SCI B: THE MINI CINEMA with the tray (1, 2, 3, 5), THE DOMINO ROW (4) */
export const sciPt = (who: SciWho, id: number, t: number): V3 | null => {
  const f = t * FPS;
  if (who === "sciA") {
    if (id !== 2) return Lb(...SCI_A_BUTTON);
    const u = k1(f, [[258, 0], [272, 1]]), hop = 0.06 * Math.sin(Math.PI * u);
    return Lb(SCI_A_SNIFF[0] + (SCI_A_BUTTON[0] - SCI_A_SNIFF[0]) * u, hop, SCI_A_SNIFF[2] + (SCI_A_BUTTON[2] - SCI_A_SNIFF[2]) * u);
  }
  return id === 4 ? Lb(...SCI_B_ROW) : Lb(...SCI_B_CIN);
};
/** a scientist's head (eye-line) centre at rest (world; cast sciHeadAt is the drawn one) */
export const sciHeadRest = (who: SciWho, id: number, t: number): V3 | null => { const p = sciPt(who, id, t); return p ? [p[0], p[1] + 0.585 * SCI_SC, p[2]] : null; };
/** THE SNIFF JAR's centre (world) in shot id: on THE STAND (BEAN's station) or on THE ROW STAND (shot 4) */
export const jarPt = (id: number): V3 => (id === 4 ? Lb(ROW_STAND_C[0], ROW_STAND_Y + JAR_H / 2, ROW_STAND_C[2]) : Lb(STAND_C[0], STAND_Y + JAR_H / 2, STAND_C[2]));
/** the jar's open MOUTH (world): where every puff starts */
export const jarMouthPt = (id: number): V3 => { const j = jarPt(id); return [j[0], j[1] + JAR_H / 2 + 0.02, j[2]]; };
export const followPt = (): V3 => Lb(...FOLLOW_C);
export const lampPt = (): V3 => Lb(...LAMP_C);
export const buttonPt = (): V3 => Lb(BUTTON_C[0], BUTTON_Y, BUTTON_C[2]);
export const screenPt = (): V3 => Lb(...SCREEN_C);
export const fearJarPt = (): V3 => Lb(JAR_FEAR_C[0], JAR_FEAR_C[1] + JAR_H / 2, JAR_FEAR_C[2]);
/** who is IN a shot (drawn; the faces-guard of the overlays): sitters always; SCI A in shots 1, 2, 3, 5; SCI B always */
export const inShot = (id: number): Who[] => ["bean", "pal", "pip", "sciA", "sciB"].filter((w) => w === "bean" || w === "pal" || w === "pip" || sciPt(w as SciWho, id, SHOTS[id - 1].a / FPS) !== null) as Who[];

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, never while SCARED-WIDE (cast skips them under scaredAt > 0.5), never near 0 / 736) */
export const BLINKS = [60, 68, 190, 252, 270, 318, 372, 430, 490, 580, 626, 670, 694];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** the friends' blinks (offset from BEAN's: never in sync; cast skips a blink while scared-wide) */
export const FRIEND_BLINKS: Record<"pal" | "pip", number[]> = { pal: [40, 96, 140, 250, 400, 520, 690], pip: [52, 108, 148, 262, 410, 530, 700] };
export const friendBlinkAt = (t: number, who: "pal" | "pip") => { const f = t * FPS; let b = 0; for (const p of FRIEND_BLINKS[who]) b = Math.max(b, lidEnv(f, p)); return b; };
/** THE SCIENTISTS' blinks (SCI B offset by 4 frames; none ON "sniffed" / the button / the domino pop) */
export const SCI_BLINKS = [30, 104, 196, 248, 318, 420, 520, 640, 690];
export const sciBlinkAt = (t: number, who: SciWho = "sciA") => { const f = t * FPS - (who === "sciB" ? 4 : 0); let b = 0; for (const p of SCI_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };

/** THE SNIFF (cast: a LEAN toward the jar / the incoming puff (head forward + down a touch, the body tipped), the nose wiggle, eyes half
 *  closed on the inhale; NEVER a hand at the nose) 0..1 per character:
 *   bean: frame 0 = 1 (leaning in at the FEAR jar) -> 0 by 24; shot 2 214-244 (the strangers' sniff); shot 3 334-366 ("smelling" 339);
 *     THE LOOP 716-726 -> 1 at 736 = frame 0
 *   sciA: shot 2 214-244 (with BEAN); sciB: shot 4 552-566 (the domino's first nose); pip: 560-574; pal: 570-584 */
export const sniffAt = (t: number, who: Who): number => {
  const f = t * FPS;
  if (who === "bean") {
    if (f < 83) return k1(f, [[0, 1], [12, 1], [26, 0]]);
    if (f < 332) return k1(f, [[214, 0], [222, 1], [236, 1], [244, 0]]);
    if (f < 552) return k1(f, [[334, 0], [340, 1], [356, 1], [366, 0]]);
    if (f < 632) return 0;
    return k1(f, [[714, 0], [726, 1]]);
  }
  if (who === "sciA") return f >= 83 && f < 332 ? k1(f, [[214, 0], [222, 1], [236, 1], [244, 0]]) : 0;
  if (f < 552 || f >= 632) return 0;
  if (who === "sciB") return k1(f, [[552, 0.6], [555, 1], [560, 1], [566, 0]]);
  if (who === "pip") return k1(f, [[560, 0], [564, 1], [568, 1], [574, 0]]);
  return k1(f, [[570, 0], [574, 1], [578, 1], [584, 0]]);
};
/** THE DOMINO (shot 4; cast the pops + BEAN's look, fx the pop stars + the puff hops, audio the rising chain of pops): pop (envelope ON each
 *  sniffer's eye-pop frame: sciB 558, pip 566, pal 576), i (0..3 who has the puff: 0 SCI B, 1 PIP, 2 PAL, 3 BEAN), sees (0..1 BEAN's eyes
 *  follow the drifting puff 584-596), deadpan (0..1 BEAN's flat DEADPAN look into the lens 596-632), bump (envelope ON 612: the puff bumps the
 *  collar) */
export const DOMINO_POP: Record<"sciB" | "pip" | "pal", number> = { sciB: 558, pip: 566, pal: 576 };
export const dominoAt = (t: number) => {
  const f = t * FPS;
  if (f < 552 || f >= 632) return { pop: 0, i: 0, sees: 0, deadpan: 0, bump: 0 };
  return { pop: Math.max(...Object.values(DOMINO_POP).map((p) => wob(f, p, 1, 5))), i: f < 560 ? 0 : f < 570 ? 1 : f < 582 ? 2 : 3,
    sees: k1(f, [[584, 0], [590, 1], [596, 1], [600, 0]]), deadpan: k1(f, [[594, 0], [598, 1]]), bump: wob(f, 612, 1, 5) };
};
/** SCARED (cast: THE CUTE SCARED FACE: BIG ROUND WIDE EYES (white ring + dark pupil + shine), raised brows, a tiny CLOSED "o" mouth (filled
 *  dark), a sweat drop; never an open mouth) 0..1 per character:
 *   bean: frame 0 = 1 (THE SHOCK at the FEAR jar) to 56, easing to a small worried 0.2 by 74; shot 2: 0; shot 3: the MORPH 392-397, 1 SETTLED
 *     ON "scared" 398, held to 552 (popAt makes the eyes even bigger); shot 4: 0 (he deadpans + the collar); THE LOOP: SNAPS to 1 731-734 = 0
 *   pal / pip: shot 2: the ghost's BOO 155-158 -> 1, held to 182, 0.45 by 200 (nervous); shot 4: their domino pops (566 / 576) -> 1 held
 *   sciB: shot 4: its domino pop 558 -> 1 held; sciA: 0 */
export const scaredAt = (t: number, who: Who): number => {
  const f = t * FPS;
  if (who === "bean") {
    if (f < 83) return k1(f, [[0, 1], [56, 1], [74, 0.2]]);
    if (f < 332) return 0;
    if (f < 552) return k1(f, [[392, 0], [397, 1]]);
    if (f < 632) return 0;
    return k1(f, [[730, 0], [734, 1]]);
  }
  if (who === "sciA") return 0;
  if (f >= 552 && f < 632) return who === "sciB" ? k1(f, [[556, 0], [558, 1]]) : k1(f, [[DOMINO_POP[who] - 2, 0], [DOMINO_POP[who], 1]]);
  if (who === "sciB") return 0;
  return f >= 83 && f < 332 ? k1(f, [[154, 0], [158, 1], [182, 1], [200, 0.45]]) : 0;
};
/** THE EYE POP (cast: BEAN's scared eyes grow beyond the scared size; fx the ring burst; audio the boings): hook (envelope: the re-POP ON
 *  "fear" 17 in the hook + the SNAP 731-734 = frame 0's fresh shock), eyes (0..1 the extra-wide scale: grows on "eyes" 454, SETTLED 1 ON
 *  "wide" 469 (keys 452 0 -> 460 0.55 -> 466 1.1 -> 468 1), held to 500, easing to 0.35 by 524), ring (0..1 the ring burst's expansion
 *  469-481, 0 outside) */
export const popAt = (t: number) => {
  const f = t * FPS;
  const hook = f < 83 ? wob(f, 17, 1, 6) : f >= 632 ? wob(f, 731, 1, 6) : 0;
  if (f < 332 || f >= 552) return { hook, eyes: 0, ring: 0 };
  return { hook, eyes: k1(f, [[452, 0], [460, 0.6], [465, 1.22], [468, 1], [500, 1], [524, 0.35]]), ring: f >= 469 && f < 481 ? (f - 469) / 12 : 0 };
};
/** THE SMELL PUFFS (fx: a soft ROUND green-grey puff (2-3 overlapping round blobs, a light ink edge, never a wavy tube) travelling along a soft
 *  ARC from `from` to `to` (u 0..1), growing in, shrinking into the nose at the end; hop = the arc height (m); k = its visibility 0..1):
 *  the ends are symbolic ("jar" = jarMouthPt(id); a Who = that character's NOSE (cast headAt + a nose offset)). Several may fly at once. */
export type PuffEnd = "jar" | Who;
export type Puff = { from: PuffEnd; to: PuffEnd; u: number; k: number; hop: number; bump: number };
/** the flights: [f0, f1, from, to, hop] (the loop flight wraps: 714 -> 742 == 6) */
export const PUFFS: [number, number, PuffEnd, PuffEnd, number][] = [
  [714, 742, "jar", "bean", 0.1],    // THE LOOP -> frame 0: rising into BEAN's nose (u 0.79 at frame 0)
  [212, 228, "jar", "bean", 0.08],   // the strangers' sniff
  [212, 228, "jar", "sciA", 0.08],
  [336, 352, "jar", "bean", 0.08],   // "smelling" 339
  [552, 558, "jar", "sciB", 0.08],   // THE NOSE DOMINO: jar -> SCI B
  [560, 566, "sciB", "pip", 0.16],   //   SCI B -> PIP (pops ON "contagious" 565-566)
  [570, 576, "pip", "pal", 0.16],    //   PIP -> PAL
  [582, 612, "pal", "bean", 0.1],    //   PAL -> BEAN: a slow drift; BONKS off his puffed cheek ON 612 (bump), then pops 612-616
];
export const puffAt = (t: number): Puff[] => {
  const f = t * FPS, out: Puff[] = [];
  for (const [a, b, from, to, hop] of PUFFS) {
    for (const g of [f, f + TOTAL]) {
      if (g < a || g > b + 10) continue;
      if (to === "bean" && from === "pal") {
        // the collar bump: it stops just short of his nose, squashes ON 612, fizzles away 612-622
        // THE BONK: it drifts onto his PUFFED CHEEK (never a nose), squashes ON 612, bounces back a touch + POPS (gone by 616)
        const u = g <= b ? k1(g, [[a, 0], [b, 1]]) : 1 - 0.05 * k1(g, [[b, 0], [b + 3, 1]]), k = g <= b ? k1(g, [[a, 0], [a + 3, 1]]) : 1 - k1(g, [[b + 1, 0], [b + 4, 1]]);
        out.push({ from, to, u, k, hop, bump: g >= b ? k1(g, [[b, 1], [b + 4, 0]]) : 0 });
      } else {
        const u = clamp01((g - a) / (b - a)), k = g <= b ? k1(g, [[a, 0], [a + 3, 1], [b - 2, 1], [b, 0.25]]) : 0.25 * (1 - k1(g, [[b, 0], [b + 6, 1]]));
        out.push({ from, to, u: smooth(u), k, hop, bump: 0 });
      }
    }
  }
  return out;
};
/** THE SNIFF JAR (props: a round glass jar on THE STAND (or THE ROW STAND in shot 4); the lid; the cream label): at ("station" | "row"),
 *  label ("FEAR" in shots 1, 3, 4, 5; "?" in shot 2: the strangers don't know), open (0..1 the lid off: 1 in 1, 3, 4, 5; shot 2: lifts off
 *  212), lidPop (envelope ON 212: the lid hops up + tips onto the stand beside the jar), glow (0..1 a faint green-grey glow inside while a puff
 *  leaves it) */
export const jarAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  const open = id === 2 ? k1(f, [[210, 0], [214, 1]]) : 1;
  const glow = Math.max(0, ...puffAt(t).filter((p) => p.from === "jar").map((p) => p.k * (1 - p.u)));
  return { at: (id === 4 ? "row" : "station") as "row" | "station", label: (id === 2 ? "?" : "FEAR") as "FEAR" | "?", open, lidPop: id === 2 ? wob(f, 212, 1, 5) : 0, glow };
};
/** THE MINI CINEMA's MOVIE (props: THE SCREEN shows a CUTE round friendly-spooky GHOST on a soft night-blue backdrop with tiny stars: no gore,
 *  no real film, no text): on (1: the screen always glows), bob (a loop-safe float phase: cycSin(f, 1)), peek (0..1 how far the ghost has
 *  floated into the picture: 1 in shots 1, 3, 4, 5; shot 2: floats in 90-110), boo (0..1 THE BOO: the ghost swells + wiggles its round arms
 *  155-166, ON "scary" 157; envelope), glow (0..1 the screen's light on the volunteers' faces) */
export const movieAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  const peek = id === 2 ? k1(f, [[90, 0.2], [110, 1]]) : 1;
  return { on: 1, bob: cycSin(f, 1), peek, boo: id === 2 ? k1(f, [[153, 0], [157, 1], [166, 1], [176, 0]]) : 0, glow: 1 };
};
/** THE COTTON PADS (cast: small ROUND WHITE pads under PAL's + PIP's arms (arms DOWN / bent at chest: never raised); fx: the hops; props: the
 *  pads inside the FEAR jar): worn (0..1 visible under the arms: 1 in shots 1, 3, 5 (the cinema, frame 0); shot 2: 1 until each pad hops;
 *  0 in shot 4), hop (0..1 the four pads hop, staggered, from the armpits onto SCI B's tray 114-128 (landed ON "sweat" 125)), toJar (0..1 the
 *  pads hop from the tipped tray into the FEAR jar 160-172), inJar (0..1 the pads sit inside the FEAR jar: shot 2 from 172; 1 in 3, 4)
 *  (THE CALM jar always holds its own two pads) */
export const padsAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  if (id !== 2) return { worn: id === 4 ? 0 : 1, hop: 0, toJar: 0, inJar: id === 3 || id === 4 ? 1 : 0, onTray: 0 };
  const hop = k1(f, [[110, 0], [123, 1]]), toJar = k1(f, [[160, 0], [172, 1]]);
  return { worn: 1 - hop, hop, toJar, inJar: f >= 172 ? 1 : 0, onTray: hop >= 1 && toJar <= 0 ? 1 : 0 };
};
/** THE TRAY (cast_fs_sci: SCI B holds a FLAT round tray in BOTH mittens at CHEST height (never lower); the pads on it): held (1 in shots 1,
 *  2, 3, 5; 0 in shot 4), tilt (0..1 tips toward the FEAR jar 156-166, back 172-180), pads (= padsAt.onTray) */
export const trayAt = (t: number) => {
  const f = t * FPS, id = shotAt(f).id;
  return { held: id === 4 ? 0 : 1, tilt: id === 2 ? k1(f, [[154, 0], [160, 1], [170, 1], [178, 0]]) : 0, pads: padsAt(t).onTray };
};
/** THE POPCORN (cast: PAL + PIP hold a round popcorn bowl in BOTH mittens at CHEST height in the cinema (shots 1, 2, 3, 5); crunch = a
 *  loop-safe nibble bob; spill (envelope ON the boo 157: a few kernels hop out (fx))) */
export const popcornAt = (t: number, who: "pal" | "pip") => {
  const f = t * FPS, id = shotAt(f).id;
  return { held: id === 4 ? 0 : 1, crunch: Math.max(0, cycSin(f, 2, who === "pal" ? 0 : 0.37)), spill: id === 2 ? wob(f, 157, 1, 6) : 0 };
};
/** SWEAT (cast: cute light-blue TEARDROPS on the FOREHEAD only, 1-3 by amount): pal / pip: 0.5 in the cinema (shots 1, 3, 5), shot 2: 0.5 ->
 *  1 at the boo 156-160, 1 to 200, 0.6 after; their domino pops (shot 4) 1; bean: with scaredAt (shot 1 + 3 + the loop snap); sciB: its pop */
export const sweatAt = (t: number, who: Who): number => {
  const f = t * FPS, id = shotAt(f).id;
  if (who === "bean" || who === "sciB" || who === "sciA") return scaredAt(t, who);
  if (id === 4) return scaredAt(t, who);
  if (id === 2) return k1(f, [[100, 0.5], [156, 0.5], [160, 1], [200, 1], [210, 0.6]]);
  return 0.5;
};
/** THE SPOOKY MODE (sets THE LAMP + the room; lightfx the lamp glow; looks follow LOOK_RAMPS): k (0..1 the room's spooky amount = the look
 *  ramps 285-301 / 704-724), lamp (0..1 THE LAMP on: clicks on 283-287 (ON "Now"), off 702-706), hum (a loop-safe slow glow breathing) */
export const spookyAt = (t: number) => {
  const f = t * FPS;
  const k = f < 285 ? 0 : f < 704 ? k1(f, [[285, 0], [301, 1]]) : 1 - k1(f, [[704, 0], [724, 1]]);
  const lamp = f < 283 ? 0 : f < 702 ? k1(f, [[283, 0], [287, 1]]) : 1 - k1(f, [[702, 0], [706, 1]]);
  return { k, lamp, hum: cycSin(f, 1 / 23) };
};
/** THE BIG RED BUTTON (props the console + the button; cast SCI A's mitten): reach (0..1 SCI A's OPEN mitten on the button: 274-292, again
 *  694-712), press (0..1 the button pushed down: 280-283 ON "Now" 283, released 286-290; again 699-702), lit (0..1 the button's glow) */
export const buttonAt = (t: number) => {
  const f = t * FPS;
  const reach = Math.max(k1(f, [[274, 0], [279, 1], [288, 1], [293, 0]]), k1(f, [[694, 0], [698, 1], [706, 1], [711, 0]]));
  const press = Math.max(k1(f, [[279, 0], [283, 1], [286, 1], [290, 0]]), k1(f, [[698, 0], [701, 1], [703, 1], [707, 0]]));
  return { reach, press, lit: f >= 283 && f < 704 ? 1 : 0.35 };
};
/** THE BLINDS (sets: a soft roll-down blind in each round window): 0 rolled up .. 1 rolled HALFWAY down (never more: the sun disc + some
 *  sky stay visible): down 285-305, up 704-722 */
export const blindsAt = (t: number) => { const f = t * FPS; return f < 704 ? k1(f, [[285, 0], [305, 1]]) : 1 - k1(f, [[704, 0], [722, 1]]); };
/** THE TWIN CARD (ov_twin TWIN_SCR; shot 3): card (0..1: SETTLED from 406, ON "face" 407, held to 438, out 438-444): two round portraits
 *  side by side: "MOVIE WATCHER" (PAL's cute scared face) = "SNIFFER" (BEAN's cute scared face) */
export const twinAt = (t: number) => { const f = t * FPS; return { card: f >= 332 && f < 552 ? labelAt(f, 407, 438) : 0 }; };
/** THE SHRUG (cast; shot 3): 0..1 BEAN shrugs 498-536 (short bent sleeved arms, OPEN palm mittens at SHOULDER height, splayed outward; never
 *  across the face), still scared-eyed */
export const shrugAt = (t: number) => { const f = t * FPS; return f >= 332 && f < 552 ? k1(f, [[498, 0], [506, 1], [530, 1], [538, 0]]) : 0; };
/** THE COLLAR (cast; shot 4): 0..1 BEAN slowly pulls his sweatshirt's roll COLLAR up over his NOSE (600-612; both mittens at CHIN height on
 *  the collar, NEVER touching the nose), held to 632 (his deadpan eyes above it) */
export const collarAt = (_t: number) => 0;
/** HOLD BREATH (cast; shot 4): 0..1.12 BEAN puffs his cheeks up big + round (mouth shut, eyes flat-determined, hands calmly clasped at the
 *  chest: no hand near the face) 598-605 after his deadpan, held to 632; the PAL puff BONKS off his puffed cheek ON 612 and pops */
export const breathAt = (t: number) => { const f = t * FPS; return f >= 552 && f < 632 ? k1(f, [[598, 0], [602, 1.12], [605, 1]]) : 0; };
/** FOLLOW + THE LOOP (shot 5; cast BEAN's sign, fx the sparkle + THE POOF): sign (0..1.08 the FOLLOW sign rises 633-640 (board + pole ONE
 *  piece scaling about his RIGHT fist at CHEST height; the board above / screen-LEFT of his head at FOLLOW_C, never over a face); SETTLED 1
 *  from 642 (before "Follow" 644); held to 703; GONE (board + pole together) from 704 under THE POOF), sparkle (envelope ON 640), grin (0..1 a
 *  proud grin 634-704), nod (-1..1 a little nod 648-664), poof (0..1 ONE round LIGHT poof cloud over the whole sign 703-713: fully opaque over
 *  the sign at 703-704, then bursting into soft filled puffs), reset (0..1 his face + mittens ease back to the hook pose 708-724) */
export const followAt = (t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, sparkle: 0, grin: 0, nod: 0, poof: 0, reset: 0 };
  if (f < 632) return Z;
  return { sign: f < 632 || f >= 704 ? 0 : k1(f, [[632, 0.86], [636, 1.08], [640, 1]]), sparkle: wob(f, 640, 1, 5),
    grin: k1(f, [[633, 0], [640, 1], [702, 1], [710, 0]]), nod: f > 648 && f < 664 ? Math.sin(((f - 648) / 16) * Math.PI * 2) * 0.5 : 0,
    poof: f < 703 ? 0 : k1(f, [[703, 0], [713, 1]]), reset: k1(f, [[708, 0], [724, 1]]) };
};
/** BEAN's face moods per line (cast; one feeling per line): scared (= scaredAt bean), sniff (= sniffAt bean), bewildered (0..1 the shock fading
 *  into a worried little blink 56-83), curious (0..1 the strangers' innocent "hmm?" face: one brow up, a small closed smile 201-282), lookUp
 *  (0..1 he looks up at THE LAMP clicking on 288-310), sees (= dominoAt.sees), deadpan (= dominoAt.deadpan), shrug (= shrugAt), grin
 *  (= followAt.grin) */
export const beanMoodAt = (t: number) => {
  const f = t * FPS, D = dominoAt(t);
  return { scared: scaredAt(t, "bean"), sniff: sniffAt(t, "bean"), bewildered: f < 83 ? k1(f, [[56, 0], [70, 1]]) : 0,
    curious: f >= 83 && f < 332 ? k1(f, [[198, 0], [206, 1], [280, 1], [288, 0]]) : 0, lookUp: f >= 83 && f < 332 ? k1(f, [[288, 0], [294, 1], [306, 1], [312, 0]]) : 0,
    sees: D.sees, deadpan: D.deadpan, shrug: shrugAt(t), grin: followAt(t).grin };
};
/** a friend's face moods (cast): scared (= scaredAt), watch (0..1 eyes on THE SCREEN (screen-right + up) in the cinema shots), sniff
 *  (= sniffAt), crunch (= popcornAt.crunch) */
export const friendMoodAt = (t: number, who: "pal" | "pip") => {
  const f = t * FPS, id = shotAt(f).id;
  return { scared: scaredAt(t, who), watch: id === 4 ? 0 : 1, sniff: sniffAt(t, who), crunch: popcornAt(t, who).crunch };
};
/** THE OVERLAY LABELS (ov_labels.tsx / ov_twin.tsx; global frame): literally ("LITERALLY" LITERALLY_SCR: SETTLED from 45, ON 46, held to 72,
 *  out 72-78), strangers ("STRANGERS" STRANGERS_SCR: from 207, ON 208, held to 236), spooky ("SPOOKY MODE" SPOOKY_SCR: from 288, ON "the"
 *  289, held to 318), scared ("SCARED FACE" SCARED_SCR: from 397, ON 398, held to 438), twin (= twinAt.card), noIdea ("NO IDEA WHY" NOIDEA_SCR:
 *  from 509, ON 510, held to 540), noIdeaQ (the big "?" pops ON "idea" 515 (settled 515), held with the label) */
export const labelsAt = (t: number) => {
  const f = t * FPS;
  return { literally: f < 83 ? labelAt(f, 46, 72) : 0, strangers: f >= 83 && f < 332 ? labelAt(f, 208, 236) : 0,
    spooky: f >= 83 && f < 332 ? labelAt(f, 289, 318) : 0, scared: f >= 396 && f < 444 ? (f < 438 ? k1(f, [[396, 0], [397, 0.7], [398, 1]]) : popOut(f, 438, 444)) : 0, twin: twinAt(t).card,
    noIdea: f >= 332 && f < 541 ? (f < 510 ? labelAt(f, 510, 540) : 1) : 0, noIdeaQ: f >= 332 && f < 541 ? (f < 516 ? labelAt(f, 516, 540) : 1) : 0,
    // (NO IDEA WHY + its "?" FADE out 536-541 at full size: never shrinking to a speck)
    noIdeaA: f >= 332 && f < 552 ? 1 - k1(f, [[536, 0], [541, 1]]) : 1,
    hold: f >= 552 && f < 632 ? (f < 626 ? labelAt(f, 604, 626) : 1) : 0, holdA: f >= 552 && f < 632 ? 1 - k1(f, [[624, 0], [630, 1]]) : 1 };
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
/** "Fearsmell"'s things. BEAN: a cosy coral SWEATSHIRT (shirt / shirtDk, cream cuffs cuff, the roll COLLAR collar / collarDk), navy shorts
 *  (shorts / shortsDk), cream knee socks (sock); PAL: a mint long-sleeved tee (palShirt / palShirtDk), curly ginger hair (palHair / palHairDk),
 *  olive shorts (palShorts); PIP: a lilac hoodie (pipShirt / pipShirtDk), a short dark bob (pipHair / pipHairDk) under a soft yellow beanie
 *  (pipHat / pipHatDk), denim shorts (pipShorts). THE SCARED FACE (eyeWhite / eyeInk / pupil / shine; the "o" mouth oMouth), the sweat drops
 *  (sweat / sweatHi), the cotton pads (pad / padDk). THE LAB: the checker floor (tileA / tileB), the wallpaper (wall / wallStripe), the dado
 *  (dado), trims (trim), THE WINDOWS (winFrame / winFrameDk, the painted view), THE BLINDS (blind / blindDk / blindHem), THE SPOOKY MODE LAMP
 *  (lampOff / lampOn / lampRim), the shelves + flasks (shelf, flaskA / flaskB / flaskC, cork). PROPS: THE STOOLS (stool / stoolDk / stoolTop),
 *  THE STANDS (stand / standDk / standTop), THE JARS (jarGlass / jarGlassHi / jarLid / jarLidDk / jarLabel / jarInk; FEAR label fearInk, CALM
 *  label calmInk), THE SIDE TABLE (side / sideDk), THE SCREEN (screenFrame / screenNight / screenStar, THE GHOST ghost / ghostShade /
 *  ghostCheek), THE BUTTON CONSOLE (console / consoleDk, button / buttonDk / buttonHi). THE SCIENTISTS (sci / sciDk = A, sciB / sciBDk = B,
 *  coat / coatDk, goggle / goggleRim), THE TRAY (tray / trayDk), THE POPCORN (bowl / bowlDk / bowlStripe, corn / cornDk). FX: THE PUFF (puff /
 *  puffDk / puffHi: soft green-grey), the ring burst (ring), the pop stars (popStar), sparkles, the poof. OVERLAYS: labels (labelBg /
 *  labelInk / labelRim), "LITERALLY" (litTag / litInk), "STRANGERS" (strTag / strInk), "SPOOKY MODE" (spookyTag / spookyInk), "SCARED FACE"
 *  (scaredTag / scaredInk), THE TWIN CARD (twinBg / twinRim / twinInk / twinEq), "NO IDEA WHY" (noTag / noInk / noQ). The FOLLOW sign = the
 *  pink pill. */
export const FS_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#9fdcff", sweatHi: "#ffffff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", poof: "#ffffff", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a",
  // BEAN + PAL + PIP
  shirt: "#ff8a6a", shirtDk: "#d05a4a", cuff: "#fff4e4", collar: "#ff9e82", collarDk: "#d86a56", shorts: "#3a4a7a", shortsDk: "#24305a", sock: "#fff4e4",
  palShirt: "#8ee0c0", palShirtDk: "#4aa888", palHair: "#e8803a", palHairDk: "#b0502a", palShorts: "#6a7a3a",
  pipShirt: "#b89ae8", pipShirtDk: "#7e62b8", pipHair: "#3a2a3a", pipHairDk: "#1e141e", pipHat: "#ffd86a", pipHatDk: "#d8a83a", pipShorts: "#5a86c8",
  eyeWhite: "#ffffff", eyeInk: "#241726", pupil: "#2a1a20", shine: "#ffffff", oMouth: "#4a1a2a", pad: "#ffffff", padDk: "#d8dcec",
  // THE LAB
  tileA: "#f6ead8", tileB: "#b8d8e8", wall: "#c8dcef", wallStripe: "rgba(255,255,250,0.3)", dado: "#7aa6c8", trim: "#fff4e4",
  winFrame: "#fff0dc", winFrameDk: "#c8a888", blind: "#f4d8a8", blindDk: "#d0a870", blindHem: "#c87a4a",
  lampOff: "#fff2d8", lampOn: "#b47aff", lampRim: "#d8b048", shelf: "#c8945a", flaskA: "#8ee0c0", flaskB: "#ffb0c8", flaskC: "#b8c8ff", cork: "#d8a060",
  hillFar: "#a8a8c8", hillNear: "#7ab05a",
  // PROPS
  stool: "#ff9a5a", stoolDk: "#c86a3a", stoolTop: "#ffd08a", stand: "#8ac0e8", standDk: "#5a88b8", standTop: "#fff4e4",
  jarGlass: "#d8f0ff", jarGlassHi: "#ffffff", jarLid: "#e8b040", jarLidDk: "#a8782a", jarLabel: "#fff8e8", jarInk: "#2a1c3a", fearInk: "#e0242a", calmInk: "#3a8a5a",
  side: "#c8945a", sideDk: "#8a5a3a", screenFrame: "#3a2e4a", screenNight: "#2e3a78", screenStar: "#fff6c8", ghost: "#ffffff", ghostShade: "#d8dcf4", ghostCheek: "#ffb0c8",
  console: "#8ac0e8", consoleDk: "#5a88b8", button: "#ff3a3a", buttonDk: "#b81a2a", buttonHi: "#ffb0a0",
  // THE SCIENTISTS + held things
  sci: "#ffd8a8", sciDk: "#d8a070", sciB: "#c8e8ff", sciBDk: "#88b0d8", coat: "#ffffff", coatDk: "#c8d0e0", goggle: "#bfe8ff", goggleRim: "#5a6a8a",
  tray: "#d8dce8", trayDk: "#8a90a8", bowl: "#ff5a6a", bowlDk: "#b83a4a", bowlStripe: "#ffffff", corn: "#fff4c8", cornDk: "#e8c870",
  // FX + OVERLAYS
  puff: "#b8d8a0", puffDk: "#7a9a78", puffHi: "#eaf6d8", ring: "#fff6c8", popStar: "#ffe25a",
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", litTag: "#ffd23a", litInk: "#2a1c3a", strTag: "#fff4dc", strInk: "#2a1c3a",
  spookyTag: "#b47aff", spookyInk: "#ffffff", scaredTag: "#fff4dc", scaredInk: "#e0242a", twinBg: "#fff4dc", twinRim: "#2a1c3a", twinInk: "#2a1c3a",
  twinEq: "#ffd23a", noTag: "#fff4dc", noInk: "#2a1c3a", noQ: "#ffd23a",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = FS_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames, the push-in 12), landing before its key word. Key words: smell fear 9-17, literally 46 (C1hook
// STILL 0-83) || armpit sweat 113-125, scary movies 157-167 (C2cinema STILL 83-182) | (glide 182-200) strangers sniffed 208-223, Now 283
// (C2calmA 200-244 -> C2calmB 270-332, the button + THE LAMP + the blinds in frame) || scared face 398-407 (C3close STILL 332-440) | (push-in 440-452) eyes
// went wide 454-469 (C3eyes STILL 452-476) | (pull-back 476-494) no idea why 510-524 (C3shrug STILL 494-552) || contagious 565, through your
// nose 596-608 (C4domino STILL 552-632) || Follow 644 (C5follow STILL 632-708) | THE LOOP glide 708-728 -> C1hook -> frame 0.
// (the watermark corner = plain wall / ceiling, never a window's sun, the lamp, a label or a face)
const Lb2 = (x: number, y: number, z: number): V3 => at(LAB, x, y, z);
// C1hook (0-83, 728-736): frame 0 + THE LOOP's landing: BEAN on his stool leaning in to the FEAR jar on its stand (screen-right of him), the
// left round window with THE SUN DISC behind, the cinema far screen-right; every face, the jar, the puff + the sun below HOOK_CLEAR_Y.
const C1hook = (f: number, d = 0) => K(f, Lb2(-0.25, 1.2, 2.5 - 0.0003 * d), Lb2(-0.45, 1.42, -1.0), 48);
// C2cinema (83-182): THE MINI CINEMA: PAL + PIP with popcorn facing the lens, THE SCREEN angled screen-right behind them (the ghost readable),
// SCI B + the tray + the side table with the FEAR + CALM jars screen-right
// C2cinema (83-182): THE MINI CINEMA, wide + frontal: PAL + PIP with popcorn, SCI B + THE TRAY in front, THE SIDE TABLE (FEAR + CALM jars)
// behind-right of SCI B, THE SCREEN behind (the ghost above the heads); the pad hops armpits -> tray -> FEAR jar all in frame
const C2cinema = (f: number, d = 0) => K(f, Lb2(2.74, 1.42, 3.8 - 0.0003 * d), Lb2(2.74, 0.98, -1.0), 54);
// C2calmA (200-244): THE SNIFF STATION: BEAN + the stand + the "?" jar + SCI A (sniff spot); camera HIGH so the sun disc in window A shows
// ABOVE BEAN's head (never behind it)
const C2calmA = (f: number, d = 0) => K(f, Lb2(-0.06, 1.85, 3.0 - 0.0003 * d), Lb2(-0.06, 1.3, -1.0), 54);
// C2calmB (270-332): pulled back + up: BEAN, the stand, SCI A at THE BUTTON CONSOLE (face + mitten; its body may leave the right edge,
// never the face), THE LAMP above (THE CAUSE of the spooky turn), window A's sun disc above BEAN's head, window B + its blind
const C2calmB = (f: number, d = 0) => K(f, Lb2(0.27, 1.74, 4.6 - 0.0003 * d), Lb2(0.27, 1.42, -1.0), 54);
// C3close (332-440): BEAN's head + shoulders + the jar's top, room above his hair for "SCARED FACE", ~40 % below his chin for THE TWIN
// CARD (captions at CAP_Y 0.93 under it); a WIDE lens (close in, fov 63) so the back wall shrinks: window A's blind roll sits at ~19 %
// of the frame height, BELOW the watermark corner (shot 3's three cameras all keep it there, glides included)
const C3close = (f: number, d = 0) => K(f, Lb2(-0.42, 1.24, 1.6 - 0.0002 * d), Lb2(-0.42, 1.17, 0), 63);
// C3eyes (452-476): pushed in on his head + shoulders (the eyes big; the ring burst round the head, inside the frame); the same wide lens
const C3eyes = (f: number, d = 0) => K(f, Lb2(-0.5, 1.3, 1.4 - 0.0002 * d), Lb2(-0.52, 1.28, 0), 57);
// C3shrug (494-552): pulled back + up: his upper body + the shrug's open palms; ~20 % above his hair for "NO IDEA WHY ?"
const C3shrug = (f: number, d = 0) => K(f, Lb2(-0.45, 1.45, 2.0 - 0.0002 * d), Lb2(-0.5, 1.45, 0), 48);
// C4domino (552-632): THE ROW whole: SCI B, the row stand + jar, PIP, PAL, BEAN left -> right; the puff's hops between the noses
const C4domino = (f: number, _d = 0) => K(f, Lb2(-1.5, 1.3, 4.45), Lb2(-1.5, 1.05, -1.0), 56);
// C5follow (632-708): BEAN at his station, the FOLLOW board whole above / screen-left of his head (clear of the left edge + the watermark)
const C5follow = (f: number, d = 0) => K(f, Lb2(-0.55, 1.55, 3.6 - 0.0003 * d), Lb2(-0.55, 1.5, -1.0), 54);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(83, 83)],
  2: [C2cinema(83), C2cinema(200.5, 117), C2calmA(200.51), C2calmA(244, 44), C2calmB(270), C2calmB(332, 62)],
  3: [C3close(332), C3close(440, 108), C3eyes(452), C3eyes(476, 24), C3shrug(494), C3shrug(552, 58)],
  4: [C4domino(552), C4domino(632, 80)],
  5: [C5follow(632), C5follow(708, 76), C1hook(728), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
export const RIDE: Record<number, Path[]> = {};
/** camera shakes: [frame, amplitude] (the button clunk 283, the eye pop 469). Never at the loop. */
const KICKS: [number, number][] = [[283, 0.00025], [469, 0.0003]];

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
// (736 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [82, 0.035], [83, 0.035], [331, 0.035], [332, 0.045], [551, 0.045], [552, 0.035], [631, 0.035], [632, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
