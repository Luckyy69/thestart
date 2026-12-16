// "Planefood" (PLANE FOOD IS NOT BAD: your TASTE is. Up there, salty and sweet taste about 30 % weaker: the dry air and the low pressure numb
// your nose and your taste buds. THE TWIST: the loud engine noise makes sweet taste even weaker but makes SAVORY (umami) taste STRONGER:
// that's why so many people order TOMATO JUICE on planes. Your ears are changing your food): Bean Stories short, timed to
// ~/planefood-short/voice/words.json (69 words, the last word "facts." ends 26.26 s = frame 788; voice.wav 26.43 s; the 0.8 s pause is
// already in the voice before "Now the weird part" ("buds." ends 333 -> "Now" 376)). TOTAL 824 frames (27.467 s) = the voice + a ~1.2 s loop
// tail (the FOLLOW sign POOFS, the window shade rolls back up, the sad grey meal is back on his tray, BEAN lifts his fork to his mouth again =
// frame 0). The mix is exactly MIX_SAMPLES = 1318400 samples at 48 kHz.
// THE FACT (SCRIPT.md): in a simulated cabin (low pressure + dry air) the perception of salt and sugar dropped by roughly 30 % (Fraunhofer IBP
// study for an airline, 2010; widely reported); the dry, low-pressure cabin air also dulls smell, which drives flavour. Loud (~85 dB)
// aircraft-like noise suppressed SWEET taste and ENHANCED UMAMI (savory) taste (Yan KS & Dando R, "A crossmodal role for audition in taste
// perception", J Exp Psychol Hum Percept Perform 2015;41(3):590-596); tomato juice is unusually popular on flights, its umami suggested as one
// reason. On screen: "your taste" = THE FLAVOUR CLUB (cute round taste blobs living on BEAN's tray: SALTY = a salt-crystal CUBE blob, SWEET = a
// round CANDY-DROP blob, SAVORY = a round TOMATO blob) + round TASTE-BUD SPARKLE icons by his mouth + THE FLAVOUR METER dial; "the engine
// noise" = soft ROUND SOUND-WAVE RINGS rippling in from the window (never zigzag bolts). NO TONGUE ANYWHERE.
//
// ===================== THE CHANNEL STANDARD (as "Brainwash" / "Brainfuel") ====
// 1 HOOK TEXT (lead overlay, common/HookText.tsx, wired in Planefood.tsx): "PLANE FOOD / IS NOT / BAD" ("BAD" yellow). White with the thick
//   dark outline, FULLY VISIBLE ON FRAME 0 (no fade-in), three lines at the TOP below the watermark band (HOOK_TOP 0.125 -> its bottom edge
//   ~HOOK_BOTTOM), eases out by HOOK_OUT 75. BAD punches ON "bad" 25 (HOOK_PULSE). Frame 0 leaves room for it: BEAN's face, the window's sun
//   disc and the tray meal sit BELOW HOOK_CLEAR_Y in C1hook (never a letter over a face). Captions OFF 0-46 (CAP_OFF).
// 2 SHORT: 27.5 s, 5 shots, 4 cuts (102 under THE CLOUD WIPE, 232 hard, 446 hard, 584 hard), every gag lands on its word.
//
// STYLE RULES (channel, binding):
// 1 SCRIPT a strange fact up front ("Plane food isn't bad... your taste is. Up there, salty and sweet taste about thirty percent weaker. Dry air
//   and low pressure numb your nose and your taste buds."), building to ONE twist ("Now the weird part. The loud engine noise makes sweet taste
//   even weaker... but makes savory taste stronger."), the payoff + peak ("That's why so many people order tomato juice on planes. Your ears
//   are changing your food."), follow.
// 2 CAMERA few cuts: travel, LAND, then the key word on a STILL camera ("isn't bad" 18-25, "your taste is" 52-61, "salty and sweet" 119-140,
//   "thirty percent weaker" 170-191, "dry air" 232-243, "low pressure" 257-264, "numb your nose" 278-291, "taste buds" 311-320, "engine
//   noise" 428-437, "sweet even weaker" 453-482, "savory stronger" 524-548, "tomato juice" 622-632, "ears" 679, "changing your food"
//   689-704, "Follow" 731): glides >= 18 frames, eased, never a whip, never through a wall / prop / character. Cuts: 102 (THE CLOUD WIPE: the
//   camera pushes down into his tray meal 72-102, soft round cream-white CARTOON CLOUD PUFFS roll in over the frame 92-98 (never black, never
//   grey storm clouds), full cover 98-106, HARD CUT under it at 102, they part 106-112 onto THE FLAVOUR CLUB), 232 ("Dry air": back in THE
//   CABIN), 446 ("makes sweet taste even weaker": THE FLAVOUR CLUB under the noise), 584 ("That's why": THE CABIN, THE MEME). THE LOOP: 824
//   flows into 0 (the camera glides back to C1hook, no cut).
// 3 LIGHT low sun, long shadows, blue shade, haze: THE CABIN "golden" (frame 0: GOLDEN HOUR ABOVE THE CLOUDS: a LOW warm SUN DISC in the
//   OVAL WINDOW beside BEAN, a sea of pink-gold cloud tops below it, long warm window-shaped light patches across him + the seat backs, cool
//   blue shade in the cabin, warm haze + motes) -> THE FLAVOUR CLUB "club" (the same golden light pouring through THE GIANT WINDOW onto the
//   macro tray) -> THE CABIN "golden" -> THE TURN "Now the weird part" (C3turn STILL, the cause in frame): BEAN reaches up (366-370) and PULLS
//   THE WINDOW SHADE HALFWAY DOWN (shadeAt.pull 368-376): the cabin drops into a cosy SUNSET amber (look "golden" -> "shade" 370-384) and the
//   plane BANKS a little into the sunset (shadeAt.bank: the horizon + the clouds tilt in the window's lower half, the warm light band swings
//   across the cabin), and below the shade THE ENGINE outside the window starts to GLOW warm (engineAt.glow 378-398) and sends soft ROUND
//   SOUND RINGS rippling through the cabin (ringsAt) -> THE FLAVOUR CLUB "rings" (446-584: the macro tray under the engine's ring pulses, the
//   giant window's engine glowing, warm amber) -> THE CABIN "shade" (584-792: the sunset amber with the shade half down) -> THE LOOP ramp
//   "shade" -> "golden" 792-816 (the shade rolls back UP 792-806, the golden window light swings back) = frame 0.
// 4 FACES one feeling per line (BEAN hilariously UNIMPRESSED by his bite // "who, me?" at the YOU arrow // THE FLAVOUR CLUB partying, then
//   drooping + shrinking // BEAN numb + dazed (the frosty nose puff, the dimming taste-bud sparkles) // curious at the window as the engine
//   glows // SWEET dizzy + tiny // SAVORY proud + flexing // THE MEME // focused (hands cupped at his ears) // proud FOLLOW -> the meh bite again
//   = frame 0).
//   THE MEME ONLY at the peak (584-672): "THE TOMATO JUICE TOAST" (cartAt / juiceAt / toastAt): the cute round CREW BLOB (cap + scarf) rolls
//   the drinks CART in from screen-right (584-606), hands BEAN a glass of TOMATO JUICE at chest height (612-628: no straw, the crew's mitten +
//   the cart's wide flat handle bar at chest height); BEAN takes it in both mittens at CHEST height ("tomato juice" 622-632), SIPS (638-648:
//   the glass rim at his mouth, no straw, no tongue), his eyes go HUGE with delight (646-660: big round sparkly cartoon eyes), the tiny SAVORY
//   tomato blob does a little VICTORY DANCE on his tray (640-672); then BEAN slowly RAISES THE GLASS TO THE CAMERA (652-668: chest -> shoulder
//   height, short bent arms, open mittens round the glass, never across his face) with ONE deadpan NOD (662-672). The crew rolls back out
//   (652-672). NEW vs every earlier short (checked src/videos/*: the totally-normal sip (BEAN sipping deadpan with no reaction), the smug
//   chew, the buffering stare, the scroll freeze, the foggy stare, the grandpa ear flap, the night-guard nod, the pillow-crease stare, the
//   bed-head reboot, statue, slow clap, mirror wink, smug brow wiggle, dead-inside deflate, who-dis chin tuck, side-eye, proud nightlight,
//   green puffer, secondhand cringe, eyebrow wiggle, the nope, the proud parent tear, the stare-down). No record scratch, no wink, no jaw drop.
// Every character GENERIC: BEAN (the name BEAN: same drawing, messy brown hair, his normal RED cartoon nose, CUTE CARTOON EYES; a cosy
// LONG-SLEEVED travel HOODIE with cream cuffs at both wrists, joggers); THE FLAVOUR CLUB blobs (SALTY: a soft white-blue salt-crystal CUBE blob
// with rounded corners + faceted sparkle; SWEET: a round glossy pink-red CANDY-DROP blob with a white swirl (round, NEVER a tall pink capsule);
// SAVORY: a round red TOMATO blob with a green leaf cap; each with big cute eyes, rosy cheeks, short stubby arms with round mittens); THE CREW
// BLOB (a round WIDE friendly cabin-crew blob in a navy cap + a little scarf, NEVER a tall capsule, no airline logos). Generic airline: no
// logos, no real airline names, no real aircraft livery. The FOLLOW sign is the generic pink pill.
// CHANNEL SAFETY (highest priority; every QA lesson so far is binding): NO hand pose may read as an obscene gesture in ANY frame (never a lone
// upright digit, NO thumbs-up; blends included; BEAN's seated mittens never turn edge-on; every arm blend runs through a low, bent waypoint).
// OPEN palms / fists / MITTENS only (BEAN's seated mittens have no thumb, no fingers). Arms SHORT, BENT, SLEEVED (no long upright tubes with
// knob tips); ta-da / hello = OPEN-palm mittens at SHOULDER height; arms never cross faces; no single protruding digit at any frame. Hands
// NEVER at the lower belly, hips or crotch; every transition travels at CHEST height or above. NOTHING stick-, knob- or tube-shaped at belly
// height. SEAT RULES: BEAN sits upright in a generic cartoon airplane window seat, the SEATBELT a FLAT strap across his lap (no buckle
// protruding, nothing stick-shaped: it sits below the tray anyway), THE TRAY TABLE folded down in front of him at chest height (TRAY_Y); his
// hands ALWAYS on the tray top or at chest height or above; the FORK held at mouth / chest height only, held SIDEWAYS (its tines toward the
// plate / his mouth, NEVER pointing up like a digit, never a lone stick upright); the juice GLASS at chest height (both mittens), at his mouth
// only for the sip; NO STRAWS anywhere. No character directly behind another's hips. No tube / worm fx; no hoses, pipes, cables or straws.
// No tongue anywhere (open mouths are dark plum with NO pink lower fill; taste is shown by the blobs, the sparkle icons + the meter). No
// nose-picking (the numb puff sits ON his nose, his hands stay away from it). No tall pink capsule silhouettes. No smoking, no alcohol (the
// glass is tomato juice: a plain red juice in a plain tumbler, no celery stick, no garnish stick). No brands, no logos. Faces are never
// cropped. Signs: the FOLLOW board + pole appear TOGETHER as ONE piece (never a bare pole in a fist). Labels >= 6 % of the frame height and
// READABLE ON their key word ("YOU" 52, "SALTY" 119, "SWEET" 140, "-30%" 170, "DRY AIR" 243, "LOW PRESSURE" 264, "SAVORY +" 548, "EARS -> FOOD"
// 689, FOLLOW 731): SETTLED (no scaling, no motion blur) on the key-word frame. No partial words on holds. Slates / labels appear only after
// the camera LANDS, never over a face. Watermark + captions + the hook text on (Planefood.tsx). The watermark corner (top-left) stays clear on
// every frame. No hard light-shaft lines (soft feathered pools only). No floating box sets (THE CABIN is a CLOSED fuselage with a curved
// ceiling + overhead bins; THE FLAVOUR CLUB is the giant tray closed by the giant seat back + the giant cabin wall). Every set has a VISIBLE
// light source (THE SUN DISC in the oval window in the cabin; the giant window's sun disc / engine glow in the flavour club). No full-black
// frames. Clouds are never dark.
// World units metres. PLACES (separate world offsets):
//   CABIN (0,0,0)     THE CABIN (shots 1, 3, 5 = THE LOOP): a cosy generic cartoon airplane cabin. BEAN in his WINDOW SEAT facing the lens
//                     (one seated card in the plane z = BEAN_CARD_Z), the curved fuselage wall behind / beside him with THE OVAL WINDOW over his
//                     screen-right shoulder (the golden sky, the cloud sea, the wing + THE ENGINE in its lower half, THE SUN DISC low IN it),
//                     overhead bins above, THE TRAY TABLE folded down in front of him at chest height with THE SAD GREY TRAY MEAL on it; the
//                     aisle screen-right where THE CREW BLOB parks the CART (shot 5).
//   TRAY (1000,0,0)   THE FLAVOUR CLUB (shots 2 + 4): BEAN's tray seen HUGE (a macro set: the tray top is the floor, the meal's compartments
//                     + the grey mush are giant soft landscape pieces), THE GIANT SEAT BACK behind it and THE GIANT OVAL WINDOW (the golden sky;
//                     shot 4 the glowing ENGINE + its rings), THE FLAVOUR METER dial standing on the tray; SALTY, SWEET and SAVORY live here.
export { W, WF, WE, WEF, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 824;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1318400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const CABIN: V3 = [0, 0, 0];
export const TRAY: V3 = [1000, 0, 0];

/** THE HOOK TEXT (lead overlay, Planefood.tsx -> common/HookText): the lines ("*WORD*" = the yellow key word), visible from frame 0 (fully),
 *  easing out to gone at HOOK_OUT; its top edge at HOOK_TOP, its bottom edge ~HOOK_BOTTOM (3 lines at HOOK_SIZE @1080). BEAN's face, the sun
 *  disc + the tray meal sit below HOOK_CLEAR_Y while it shows (C1hook). BAD punches on "bad" 25 (HOOK_PULSE). */
export const HOOK_LINES = ["PLANE FOOD", "IS NOT", "*BAD*"];
export const HOOK_OUT = 75, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.33, HOOK_CLEAR_Y = 0.36, HOOK_SIZE = 124, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [25];
/** the pauses (frames, [a, b)): "weaker." -> "Dry" (the club sags) and THE BREATH ("buds." -> "Now": the glide to C3turn, BEAN reaches for the
 *  shade 360-368). CAP_OFF = captions hidden 0-46 (the hook text says "Plane food isn't bad"). */
export const PAUSE: [number, number] = [333, 376];
export const PAUSE1: [number, number] = [206, 232];
export const CAP_OFF: [number, number] = [0, 46];
/** THE LOOP grid: 824 frames = 1318400 samples = 40 beats x 32960 samples EXACTLY. LOOP_N = 20 whole idle cycles per loop (CYC_P = 41.2
 *  frames = 1.373 s: breathing, the blobs' bob, motes, the cloud drift in the window); BEAT_P = CYC_P / 2 = 20.6 frames = 87.38 BPM, 40 beats
 *  per loop (frame 0 = a downbeat; beat b at sample b x 32960). Every periodic idle in a looping shot (1, 5) is written as cyc(f, k) (k whole,
 *  or a whole fraction of LOOP_N like 1 / 20, 1 / 10, 1 / 5, 1 / 4, 1 / 2) or is still at 0 and 824. Never use f % CYC_P. */
export const LOOP_N = 20;
export const CYC_P = TOTAL / LOOP_N;
export const BEAT_P = CYC_P / 2;
export const BPM = (60 * FPS) / BEAT_P;
/** beat b's exact audio sample (the sound agent's grid) */
export const BEAT_SAMPLES = MIX_SAMPLES / (LOOP_N * 2);

/** named beat FRAMES (audio cues + key gags; the word frames are words.ts WF / WEF). NEVER hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE CABIN, GOLDEN HOUR (C1hook STILL 0-72 -> THE PUSH (RIDE) 72-102 down into his tray meal under THE CLOUD WIPE 92-112;
  //      HARD CUT 102 under it) ----
  plane: 0,       // frame 0 = THE SCROLL-STOPPER = THE LOOP's landing: golden hour above the clouds, BEAN in his window seat, the LOW SUN DISC
                  //   in the oval window beside him, a sad grey TRAY MEAL on the tray table (a grey mush compartment, a pale bread roll, a
                  //   wobbly grey pudding cup, a foil lid); the FORK at his MOUTH (biteAt.fork 1: he is taking a bite; the fork held sideways
                  //   in his RIGHT mitten, his LEFT mitten on the tray); the seatbelt-sign "ding" (audio). Faces + sun below HOOK_CLEAR_Y
  food: 10,       //   he chews (biteAt.chew 2-14), the fork goes back down to the meal (6-16)
  isnt: 18,       // "ISN'T BAD...": THE UNIMPRESSED FACE (biteAt.meh ON from frame 0, held to 48): flat heavy-browed round eyes, a long flat wavy
  bad: 25,        //   mouth, cheeks puffed once (a slow chew), a tiny sad-trombone "wah" (audio 16); BAD punches (HOOK_PULSE 25)
  your: 46,       // "YOUR TASTE IS.": THE "YOU" ARROW: a big pointing-arrow label "YOU" (ov_labels YOU_SCR: an arrow SHAPE, never a hand)
  taste: 52,      //   pops in next to his head (SETTLED exactly 1 from 51, held to 80, out 80-86); BEAN glances at it, then at us: a small
  is: 61,         //   "who, me?" (youAt.look 52-70: brows up, eyes round, a tiny o)
  // THE PUSH 72-102 (C1hook -> C1in, rested start, moving end) down into the meal; THE CLOUD WIPE 92-112 (cover 98-106, cut 102)
  // ---- shot 2 THE FLAVOUR CLUB (HARD CUT 102 under the wipe; C2club STILL 102-232; "club") ----
  cut1: 102,
  up: 102,        // "UP THERE,": the clouds part onto THE FLAVOUR CLUB: BEAN's tray seen HUGE, SALTY + SWEET partying on it (flavourAt: a
  there: 109,     //   happy little bounce to the beat, open mittens at shoulder height)
  salty: 119,     // "SALTY": SALTY hops + waves (a puff of salt sparkles), its name tag "SALTY" (ov_labels SALTY_SCR: SETTLED from 118, held to
  and: 133,       //   206); "SWEET" 140: SWEET hops + waves (a candy sparkle), "SWEET" (SWEET_SCR: SETTLED from 139, held to 206)
  sweet: 140,
  taste2: 151,    // "TASTE ABOUT THIRTY PERCENT WEAKER.": both blobs DROOP + SHRINK + go PALE (flavourAt.k 1 -> 0.7 over 151-191: smaller,
  about: 161,     //   desaturated, droopy round eyes, a wobbly little frown), THE FLAVOUR METER's needle drops (meterAt.needle 0 -> -0.3 over
  thirty: 170,    //   161-190), THE "-30%" STAMP slams onto the tray (ov_stamp STAMP_SCR: SETTLED exactly 1 from 169, ON "thirty" 170, held to
  percent: 180,   //   222, out 222-228)
  weaker: 191,
  // the pause 206-232: the blobs sag + sigh (a slow deflate), the meter needle wobbles low
  // ---- shot 3 THE CABIN (HARD CUT 232; C3seat STILL 232-336 -> THE BREATH glide 336-358 -> C3turn STILL 358-446; "golden" -> "shade") ----
  cut2: 232,
  dry: 232,       // "DRY AIR AND LOW PRESSURE": THE CABIN GAUGE plate (ov_gauge GAUGE_SCR: a cute round cabin gauge icon + two lines: "DRY AIR"
  air: 243,       //   SETTLED from 242 (ON "air" 243), "LOW PRESSURE" SETTLED from 263 (ON "pressure" 264), held to 326, out 326-332); tiny dry
  low: 257,       //   crackle sparkles in the air (dryAt.dry), the gauge needle drops on "low" (dryAt.pressure 257-268); BEAN's ears pop
  pressure: 264,  //   (a little pressure "pop" ring by his ear 266: audio + fx)
  numb: 278,      // "NUMB YOUR NOSE": a soft frosty-white COTTON PUFF settles ON his red nose (numbAt.nose 278-290: a cute round puff with a
  nose: 291,      //   few snowflake dots, never over his eyes), his eyes go a bit dazed (round, never half-lids)
  taste3: 311,    // "AND YOUR TASTE BUDS.": round TASTE-BUD SPARKLE icons twinkle round his mouth (fx: cute round sparkle dots, NO tongue,
  buds: 320,      //   never inside his mouth; on 300-306) and DIM on "buds" (numbAt.buds 1 -> 0.25 over 311-320); a little sad sigh
  // THE BREATH 333-376: glide 336-358 to C3turn (BEAN + THE WINDOW + the engine in one frame); BEAN looks at the window, reaches up 360-368
  now: 376,       // "NOW THE WEIRD PART.": his LEFT open mitten (screen-right, short bent arm at shoulder height, never across his face) PULLS
  weird: 385,     //   THE SHADE HALFWAY DOWN (shadeAt.pull 368-376), the cabin turns sunset amber ("golden" -> "shade" 370-384), the plane BANKS
  part: 393,      //   gently into the sunset (shadeAt.bank 376-392: the horizon tilts in the window), THE ENGINE below the shade starts to GLOW
                  //   (engineAt.glow 378-398) and hum; BEAN leans in, curious (beanMoodAt.curious)
  the2: 414,      // "THE LOUD ENGINE NOISE": soft ROUND SOUND RINGS ripple out of the window across the cabin (ringsAt.on 410-418 -> 1: round
  loud: 420,      //   concentric soft rings, never bolts), a big ring BURST ON "engine" 428 + "noise" 437 (ringsAt.burst; a small kick 428);
  engine: 428,    //   BEAN's messy hair ruffles a little in each ring
  noise: 437,
  // ---- shot 4 THE FLAVOUR CLUB under the noise (HARD CUT 446; C4tray STILL 446-500 -> glide 500-518 -> C4savory STILL 518-584; "rings") ----
  cut3: 446,
  makes: 446,     // "MAKES SWEET TASTE EVEN WEAKER...": the engine rings roll in through THE GIANT WINDOW over the tray (ringsAt.hit: each
  sweet2: 453,    //   ring a soft round wave passing over the blobs); SWEET gets DIZZY (little circling stars, wobbly round eyes, never spirals)
  taste4: 463,    //   and SHRINKS TINY (flavourAt sweet.k 0.7 -> 0.45 over 453-482, a sad little "eep"); SALTY just shrugs (unchanged 0.7)
  even: 473,
  weaker2: 482,
  // the pause 497-511: the glide 500-518 to C4savory (the tomato half in its bowl)
  but: 511,       // "BUT MAKES SAVORY TASTE STRONGER.": SAVORY (the TOMATO blob) pops up out of the tomato half (flavourAt savory.on 511-518),
  makes2: 516,    //   GROWS big + proud (savory.k 1 -> 1.6 over 524-548), FLEXES both short arms (mittens at shoulder height, never a fist
  savory: 524,    //   pump that reads as a gesture) ON "stronger" 548 (a power-up glow + a small kick), the meter needle swings up past the top
  taste5: 539,    //   (meterAt.needle -> +0.6), "SAVORY +" label (ov_labels SAVORY_SCR: SETTLED exactly 1 from 547, held to 578, out 578-584)
  stronger: 548,
  // ---- shot 5 THE CABIN at SUNSET, shade half down (HARD CUT 584; C5meme STILL 584-650 -> THE RAISE push-in 650-668 -> C5toast STILL
  //      668-706 -> glide 706-724 -> C5follow STILL 724-790 -> THE LOOP glide 790-816 -> C1hook STILL 816-824;
  //      "shade" -> "golden" 792-816) ----
  cut4: 584,
  thats: 584,     // "THAT'S WHY SO MANY PEOPLE ORDER TOMATO JUICE ON PLANES.": THE MEME "THE TOMATO JUICE TOAST" 584-672 (see the header):
  why: 591,       //   the crew blob + cart roll in 584-606 (cart rattle), the glass handed over 612-628, BEAN holds it at chest height ON
  people: 607,    //   "tomato juice" 622-632; the SIP 638-648; eyes HUGE 646-660; the tiny tomato blob's victory dance on his tray 640-672;
  order: 615,     //   THE SLOW RAISE to the lens 652-668 + ONE deadpan nod 662-672; the crew rolls out 652-672
  tomato: 622,
  juice: 632,
  planes: 644,
  your4: 673,     // "YOUR EARS ARE CHANGING YOUR FOOD.": the glass goes down onto the tray (672-678), both OPEN mittens CUP his ears (earsAt.cup
  ears: 679,      //   678-686: short bent arms at EAR height, palms toward his head, never over his face, held to 712), the engine rings flow
  changing: 689,  //   from the window into his cupped ears (ringsAt.ears), a soft dotted arrow sweeps from his ear down to the tray (fx), the
  food2: 704,     //   "EARS -> FOOD" label (ov_labels EARS_SCR: SETTLED exactly 1 from 688, held to 724, out 724-730)
  follow: 731,    // "FOLLOW for more weird body FACTS.": the mittens come down to chest height (712-722), the FOLLOW sign rises with a sparkle
  facts: 773,     //   (726-730: board + pole ONE piece about his RIGHT fist at chest height, the board above / screen-LEFT of his head, SETTLED
                  //   1 from 730), a proud grin + a nod (734-750); the tomato blob cheers on the tray (open mittens, shoulder height)
  loop: 786,      // THE LOOP: the sign POOFS (786-794) and so does the juice glass + the tomato blob (788-796); the shade rolls back UP 792-806,
                  //   "shade" -> "golden" 792-816 (the golden window light swings back across him, the plane levels: bank 1 -> 0); the camera
                  //   glides 790-816 back to C1hook; BEAN picks the fork back up (800-806) and lifts it to his mouth (806-824) = frame 0
  end: 824,
} as const;

export type Look = "golden" | "club" | "shade" | "rings";
export type Place = "cabin" | "tray";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 102, look: "golden", place: "cabin", light: "golden" },  // THE CABIN hook: "Plane food isn't bad... your taste is." + THE PUSH + THE CLOUD WIPE
  { id: 2, a: 102, b: 232, look: "club", place: "tray", light: "golden" },    // THE FLAVOUR CLUB (cut under the wipe): "Up there, salty and sweet ... thirty percent weaker."
  { id: 3, a: 232, b: 446, look: "golden", place: "cabin", light: "golden" }, // THE CABIN (hard cut): "Dry air ... taste buds. Now the weird part. The loud engine noise"
  { id: 4, a: 446, b: 584, look: "rings", place: "tray", light: "golden" },   // THE FLAVOUR CLUB (hard cut): "makes sweet taste even weaker... but makes savory taste stronger."
  { id: 5, a: 584, b: 824, look: "shade", place: "cabin", light: "golden" },  // THE CABIN at sunset (hard cut): THE MEME + "Your ears ..." + FOLLOW + THE LOOP
];
/** dissolve lengths (frames) INTO shot id: none (every transition is a HARD CUT; 102 is hidden under THE CLOUD WIPE) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["golden", "shade", 370, 384, "cabin"],      // THE TURN: BEAN pulls the shade halfway down 368-376: sunset amber, the engine glows
  ["shade", "golden", 792, 816, "cabin"],      // THE LOOP: the shade rolls back up, back to frame 0's golden hour
];
/** shots that share another shot's (frozen) sun: every cabin shot uses the hook's view (one world bearing; THE LOOP 5 == 1); the second
 *  flavour-club shot uses the first one's */
export const SUN_FROM: Record<number, number> = { 3: 1, 5: 1, 4: 2 };
export const CUTS = [102, 232, 446, 584];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
export const inPlace = (id: number, p: Place) => SHOTS[id - 1].place === p;
/** every cabin shot (1, 3, 5) */
export const inCabin = (id: number) => inPlace(id, "cabin");
/** which 3D layer Planefood.tsx draws at global frame f (one live shot: no freezes, no dissolves) */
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
/** loop-safe cycle phase 0..1 (LOOP_N * mult whole cycles per loop; base period CYC_P = 41.2 frames) */
export const cyc = (f: number, mult = 1) => { const x = (loopF(f) * LOOP_N * mult) / TOTAL; return x - Math.floor(x); };
/** a loop-safe sine (mult = a whole multiple of the base cycle, or a whole fraction of LOOP_N) */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * (cyc(f, mult) + ph));
/** THE BEAT (the audio bed's pulse): phase 0..1 inside the current beat (0 = ON the beat; 2 beats per cycle, 40 per loop: loop-safe) + the
 *  beat index 0..39 */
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
 *  at f0 - 5, a tiny squash, and holds exactly 1 from f0 - 1 (0 before f0 - 7). (The -30 % stamp's envelope: stampAt below.) */
export const slamAt = (f: number, f0: number) => (f < f0 - 7 ? 0 : keys(f, [[f0 - 7, 1.35], [f0 - 5, 0.96], [f0 - 3, 1.02], [f0 - 1, 1]])[0]);
/** a POP-IN that is SETTLED before its key word: 0 before f0 - 6, eased in with a 10 % overshoot, exactly 1 from f0 - 1 */
export const settleAt = (f: number, f0: number) => (f < f0 - 6 ? 0 : keys(f, [[f0 - 6, 0], [f0 - 3, 1.1], [f0 - 1, 1]])[0]);
/** a pop-OUT: 1 before f0, shrinking smoothly to 0 at f1 (the WHOLE thing scales uniformly about its grip) */
export const popOut = (f: number, f0: number, f1: number) => 1 - smooth((f - f0) / (f1 - f0));
/** a label / card: settled exactly 1 from `key` - 1 (settleAt), held to `hold`, shrinking away over `out` frames; 0 outside */
const labelAt = (f: number, key: number, hold: number, out = 6) => (f < key - 6 || f >= hold + out ? 0 : f < hold ? settleAt(f, key) : popOut(f, hold, hold + out));

// ---------------- BEAN's BODY CONTRACT (the shared limb / hand kits read these; ONE design, fixed lengths) ----------------
/** BEAN's proportions in METRES (cast draws them EXACTLY). ONE ARM DESIGN everywhere (the seated mitten arms of cast_pf_bean: one sleeve, one
 *  skin tone, one ink weight). */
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

// ---------------- contract points (local to their place) ----------------
export const GROUND_Y = 0, WALL_T = 0.14;
/** THE CABIN (local to CABIN; shots 1, 3, 5). A cosy, CLOSED, generic cartoon airplane cabin (floor GROUND_Y, x CB_X0..CB_X1 along the rows,
 *  the curved FUSELAGE WALL behind BEAN at CB_WALL_Z (it curves into the ceiling: CB_CEIL at the centre, overhead bins along the wall top), a
 *  front closure CB_FRONT_Z behind every camera (closed for the shadow map)). THE SEAT: a generic cartoon airplane seat (SEAT_X0..SEAT_X1, its
 *  cushion top SEAT_Y, its back top + headrest SEATBACK_Y; armrests at ARMREST_Y) against the wall, BEAN sits UPRIGHT in it in ONE card in
 *  the plane z = BEAN_CARD_Z (cast_pf_bean: x = 300 + wx * UM, y = 975 - wy * UM: drawn points ARE world points on that plane): his seat point
 *  BEAN_SEAT_O, his head centre BEAN_HEAD_SIT, chest line BEAN_CHEST_Y (his hands never below it), mouth BEAN_MOUTH_Y, ears at BEAN_EAR_DX
 *  either side of his head centre. THE OVAL WINDOW (WINDOW_C, WINDOW_W x WINDOW_H, a rounded oval: a cream bezel, a deep reveal) in the wall
 *  over his screen-right shoulder: the golden sky, the cloud sea, the wing + THE ENGINE in its lower half (ENGINE_UV: the engine's spot in
 *  window coords 0..1), THE SUN DISC low IN it (SUN_UV); THE SHADE slides down inside the bezel (shadeAt.down = the covered fraction). THE
 *  TRAY TABLE (TRAY_C its top centre at chest height TRAY_Y, TRAY_W x TRAY_D: a flat grey-cream tray folded down in front of him; no arms, no
 *  struts below it that read as sticks: a solid soft-edged slab hinged from the seat ahead, out of frame). THE MEAL (MEAL_C its centre on the
 *  tray, MEAL_W x MEAL_D: the sad grey airline box meal), THE CUP REST (CUP_REST: where the juice glass stands after 678). THE CART STOP
 *  (CART_STOP: the drinks cart's centre on the floor in the aisle screen-right of BEAN, its top + its wide flat handle bar at chest height
 *  CART_TOP_Y; CART_W x CART_D) + THE CREW SPOT (CREW_C: the crew blob's soles just past the tray's right end, in front of the cart). The tiny SAVORY blob on his tray in the meme
 *  (BLOB_TRAY_C, scale BLOB_CABIN_SC). The FOLLOW board above / screen-LEFT of his head (FOLLOW_C). */
export const CB_X0 = -2.4, CB_X1 = 2.4, CB_WALL_Z = -1.15, CB_FRONT_Z = 4.2, CB_CEIL = 2.45;
export const SEAT_X0 = -0.95, SEAT_X1 = -0.25, SEAT_Y = 0.45, SEATBACK_Y = 1.62, ARMREST_Y = 0.66;
export const BEAN_CARD_Z = -0.5;
export const BEAN_SEAT_O: V3 = [-0.6, SEAT_Y, BEAN_CARD_Z];
export const BEAN_HEAD_SIT: V3 = [-0.6, 1.3, BEAN_CARD_Z];
export const BEAN_CHEST_Y = 0.95, BEAN_MOUTH_Y = 1.2, BEAN_EAR_DX = 0.21;
export const WINDOW_C: V3 = [-0.02, 1.42, CB_WALL_Z], WINDOW_W = 0.46, WINDOW_H = 0.64;
export const SILL_Y = WINDOW_C[1] - WINDOW_H / 2;
/** the window view's spots (window coords: u 0..1 across, v 0..1 up the opening): THE SUN DISC low over the cloud sea; THE ENGINE (round nacelle
 *  under the wing, in the lower half: still visible below the half-down shade) */
export const SUN_UV: [number, number] = [0.42, 0.6], ENGINE_UV: [number, number] = [0.55, 0.24];
export const TRAY_Y = 0.86;
export const TRAY_C: V3 = [-0.55, TRAY_Y, -0.18], TRAY_W = 0.78, TRAY_D = 0.42;
export const MEAL_C: V3 = [-0.6, TRAY_Y, -0.2], MEAL_W = 0.36, MEAL_D = 0.26;
export const CUP_REST: V3 = [-0.3, TRAY_Y, -0.12];
export const CART_STOP: V3 = [1.05, GROUND_Y, -0.1], CART_W = 0.42, CART_D = 0.55, CART_TOP_Y = 0.9;
export const CREW_C: V3 = [0.45, GROUND_Y, 0.05];
export const BLOB_TRAY_C: V3 = [-0.86, TRAY_Y, -0.1], BLOB_CABIN_SC = 0.14;
export const FOLLOW_C: V3 = [-0.7, 1.98, -0.42], FOLLOW_W = 0.8, FOLLOW_H = 0.3;
/** the cabin's keys (WORLD bearings, deg; 270 = from -z = through the window behind him): the low golden SUN; the sunset amber after the shade
 *  (lower, warmer, swung by the bank) */
export const CB_SUN_BEARING = 262, CB_SUN_EL = 6;
export const CB_SET_BEARING = 250, CB_SET_EL = 3;

/** THE FLAVOUR CLUB (local to TRAY; shots 2 + 4): BEAN's tray seen HUGE. The TRAY TOP is the floor (GROUND_Y), a soft grey-cream plastic
 *  plain with a raised rim far behind (TT_BACK_Z) + the GIANT SEAT BACK rising behind it (TT_WALL_Z) with THE GIANT OVAL WINDOW (GW_C, GW_W x
 *  GW_H: the golden sky + clouds + the low sun disc; in shot 4 THE ENGINE glowing in its lower half and its rings rolling in), a curved giant
 *  cabin ceiling (TT_CEIL) closing it. THE GIANT MEAL: soft round compartments as landscape (a grey mush hill MUSH_C, a giant bread-roll dome
 *  ROLL_C, a wobbly grey pudding cup PUD_C, the tomato half in its little bowl TOMATO_C: SAVORY's home). THE BLOBS stand on the tray top
 *  (SALTY_C, SWEET_C, SAVORY_C: their soles; BLOB_H their full height at k 1). THE FLAVOUR METER (METER_C its base on the tray, its round dial
 *  face centre at METER_Y, METER_R, tilted to the lens: a flat round face, three soft coloured zones, a painted needle; NO knob, no lever, no
 *  text). */
export const TT_X0 = -4, TT_X1 = 4, TT_BACK_Z = -3.0, TT_WALL_Z = -3.4, TT_CEIL = 5.2;
export const GW_C: V3 = [1.2, 2.6, TT_WALL_Z], GW_W = 1.7, GW_H = 2.3;
export const MUSH_C: V3 = [-1.9, GROUND_Y, -1.6], ROLL_C: V3 = [-0.4, GROUND_Y, -2.2], PUD_C: V3 = [1.9, GROUND_Y, -1.5], TOMATO_C: V3 = [0.15, GROUND_Y, -0.9];
export const SALTY_C: V3 = [-0.85, GROUND_Y, -0.35], SWEET_C: V3 = [0.75, GROUND_Y, -0.35], SAVORY_C: V3 = [0.15, GROUND_Y, -0.75];
export const BLOB_H = 0.8;
export const METER_C: V3 = [-1.3, GROUND_Y, -1.6], METER_Y = 1.15, METER_R = 0.42;
/** the flavour club's key: the golden window light from behind + above (shot 4 the same, warmer: the engine glow) */
export const TT_KEY_BEARING = 70, TT_KEY_EL = 26;

/** the 2D OVERLAYS (fractions of the frame: centre x, y, CAP height as a fraction of the frame height (>= 0.06)): "YOU" (ov_labels: the
 *  arrow label next to his head, pointing at it), "SALTY" + "SWEET" (ov_labels: name tags above the blobs), "-30%" (ov_stamp: centre, above
 *  the drooping blobs), THE GAUGE plate "DRY AIR" / "LOW PRESSURE" (ov_gauge: two lines + a round gauge icon, screen-left above his
 *  shoulder), "SAVORY +" (ov_labels: above the flexing tomato), "EARS -> FOOD" (ov_labels: a label with a drawn arrow between the words, below /
 *  beside his head). All clear of faces, the hook band 0-75 (.125-.36) and the watermark corner (cam pass). WIPE_SCR = THE CLOUD WIPE's start
 *  (the meal on screen at 92). */
export const YOU_SCR: [number, number, number] = [0.76, 0.44, 0.07];
export const SALTY_SCR: [number, number, number] = [0.3, 0.337, 0.06];
export const SWEET_SCR: [number, number, number] = [0.7, 0.462, 0.06];
export const STAMP_SCR: [number, number, number] = [0.5, 0.208, 0.08];
export const GAUGE_SCR: [number, number, number] = [0.5, 0.2, 0.06];
export const SAVORY_SCR: [number, number, number] = [0.5, 0.28, 0.075];
export const EARS_SCR: [number, number, number] = [0.5, 0.22, 0.065];
export const WIPE_SCR: [number, number] = [0.45, 0.66];

// ---------------- anchors (world) ----------------
const Cb = (x: number, y: number, z: number): V3 => at(CABIN, x, y, z);
const Tt = (x: number, y: number, z: number): V3 => at(TRAY, x, y, z);
/** BEAN's head centre at rest (world): the contract line (fx / lightfx guards; cast headAt is the drawn one) */
export const beanHeadPt = (): V3 => Cb(BEAN_HEAD_SIT[0], BEAN_HEAD_SIT[1], BEAN_CARD_Z + 0.04);
/** BEAN's ear (world, at rest): side R = his RIGHT (screen-left), L = his LEFT (screen-right, the window side) */
export const beanEarPt = (side: "R" | "L"): V3 => Cb(BEAN_HEAD_SIT[0] + (side === "R" ? -1 : 1) * BEAN_EAR_DX, BEAN_HEAD_SIT[1] - 0.02, BEAN_CARD_Z + 0.04);
/** BEAN's seat point (world): BEAN_SEAT_O in every cabin shot (he never leaves his seat) */
export const beanSeatAt = (_id: number, _t: number): V3 => Cb(...BEAN_SEAT_O);
export const windowPt = (): V3 => Cb(...WINDOW_C);
/** the ENGINE's spot seen in the window (world, on the window plane): the rings' source */
export const enginePt = (): V3 => Cb(WINDOW_C[0] + (ENGINE_UV[0] - 0.5) * WINDOW_W, WINDOW_C[1] + (ENGINE_UV[1] - 0.5) * WINDOW_H, WINDOW_C[2] + 0.02);
export const trayPt = (): V3 => Cb(...TRAY_C);
export const mealPt = (): V3 => Cb(...MEAL_C);
export const cupRestPt = (): V3 => Cb(...CUP_REST);
export const cartStopPt = (): V3 => Cb(...CART_STOP);
export const blobTrayPt = (): V3 => Cb(...BLOB_TRAY_C);
export const meterPt = (): V3 => Tt(METER_C[0], METER_Y, METER_C[2]);
export const giantWindowPt = (): V3 => Tt(...GW_C);
export const tomatoPt = (): V3 => Tt(...TOMATO_C);

// ---------------- story state (pure functions of t = global seconds (f / FPS)) ----------------
/** one cartoon blink envelope 0..1: closing over c frames up to the peak p, held h frames, reopening over o frames */
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) =>
  f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** BEAN's idle BLINKS (peak frames; never ON a key word, none in THE MEME's delight / raise (646-672), never near frame 0 / 824) */
export const BLINKS = [88, 248, 348, 404, 600, 718, 760];
export const blinkAt = (t: number) => {
  const f = t * FPS;
  let b = 0;
  for (const p of BLINKS) b = Math.max(b, lidEnv(f, p));
  return { l: b, r: b, any: b };
};
/** THE BLOBS' blinks (each blob 3 frames after the previous one; none on key words, none near 0 / 824) */
export const BLOB_BLINKS = [128, 162, 214, 468, 504, 572, 610, 700, 764];
export const blobBlinkAt = (t: number, who: Who = "salty") => { const f = t * FPS - (who === "sweet" ? 3 : who === "savory" ? 6 : who === "crew" ? 9 : 0); let b = 0; for (const p of BLOB_BLINKS) b = Math.max(b, lidEnv(f, p)); return b; };

/** THE BITE (shot 1 + THE LOOP's end; cast BEAN's fork arm + face, b the meal's dent): fork (0..1 the FORK in his RIGHT mitten: 0 = resting
 *  on the meal (the mitten ON the tray), 1 = AT HIS MOUTH (frame 0 = 1: he is taking a bite); down 6-16; THE LOOP: picked up 800-806, lifted
 *  806-824 -> 1 = frame 0), chew (0..1 the chewing envelope 2-16, a slow second chew 30-44), meh (0..1 THE UNIMPRESSED FACE: ON at frame 0 (the hook),
 *  held to 48, out 48-54; THE LOOP: back on 806-818 = 1 at 824 == 0), wah (envelope ON 16: the sad-trombone "wah" cue + a tiny slump), clink (envelope ON 8: the
 *  fork's clink on the tray box). */
export const biteAt = (t: number) => {
  const f = t * FPS;
  if (f >= 102 && f < 786) return { fork: 0, chew: 0, meh: 0, wah: 0, clink: 0 };
  if (f >= 786) return { fork: k1(f, [[800, 0], [806, 0.15], [822, 1]]), chew: 0, meh: k1(f, [[806, 0], [818, 1]]), wah: 0, clink: 0 };
  const chew = Math.max(Math.sin(Math.PI * clamp01((f - 2) / 14)), 0.6 * Math.sin(Math.PI * clamp01((f - 30) / 14)));
  return { fork: 1 - k1(f, [[6, 0], [16, 1]]), chew, meh: k1(f, [[0, 1], [48, 1], [54, 0]]), wah: wob(f, 16, 1, 6), clink: wob(f, 8, 1, 3) };
};
/** THE "YOU" ARROW (shot 1; ov_labels draws it, cast BEAN's reaction): sign (the label's scale: SETTLED exactly 1 from 51 (before "taste" 52),
 *  held to 80, out 80-86), look (0..1 BEAN's "who, me?": eyes to the arrow 50-56, then to the lens 60-66, brows up, a tiny o; out 74-80). */
export const youAt = (t: number) => {
  const f = t * FPS;
  if (f >= 102) return { sign: 0, look: 0, toLens: 0 };
  return { sign: labelAt(f, 52, 80), look: k1(f, [[50, 0], [56, 1], [74, 1], [80, 0]]), toLens: k1(f, [[58, 0], [64, 1]]) };
};
/** the flavour characters */
export type Who = "salty" | "sweet" | "savory" | "crew";
/** THE FLAVOUR CLUB (shots 2, 4 + the tiny savory blob in shot 5; cast draws the blobs, ov_labels the name tags): per blob: on (0..1 shown;
 *  savory pops up out of the tomato half 511-518; in shot 5 the tiny savory on his tray from 584, poofs 788-796), k (taste STRENGTH 0..2: 1
 *  normal; salty + sweet 1 -> 0.7 over 151-191 ("thirty percent weaker"), sweet 0.7 -> 0.45 over 453-482 ("even weaker"), savory 1 -> 1.6 over
 *  524-548 ("stronger"): the blob's SIZE x k, its colour desaturates below 1, glows above 1), droop (0..1 sad: drooping eyes + a wobbly frown,
 *  shoulders down), party (0..1 the happy bounce: shot 2 102-150, the meme cheer), hop (envelope: the name-call hop ON 119 (salty) / 140
 *  (sweet)), dizzy (0..1 sweet in shot 4: circling stars, wobbly round eyes 453-500), flex (0..1 savory: both short arms up at shoulder
 *  height, mittens round: 540-578, a pulse ON 548), dance (0..1 savory's victory dance on BEAN's tray 640-672: a little side-to-side hop),
 *  label (the name tag's scale: SALTY settled from 118 / SWEET from 139, held to 206; savory's "SAVORY +" settled from 547, held to 578). */
export const flavourAt = (t: number, who: Who) => {
  const f = t * FPS, Z = { on: 0, k: 1, droop: 0, party: 0, hop: 0, dizzy: 0, flex: 0, dance: 0, label: 0 };
  if (who === "crew") return Z;
  const s2 = f >= 102 && f < 232, s4 = f >= 446 && f < 584, s5 = f >= 584;
  if (who === "salty" || who === "sweet") {
    if (!s2 && !s4) return Z;
    const weak = 1 - 0.3 * k1(f, [[151, 0], [191, 1]]);
    if (s2) {
      return { ...Z, on: 1, k: weak, droop: k1(f, [[151, 0], [175, 1]]), party: 1 - k1(f, [[146, 0], [154, 1]]),
        hop: wob(f, who === "salty" ? 119 : 140, 1, 6), label: labelAt(f, who === "salty" ? 119 : 140, 206) };
    }
    if (who === "salty") return { ...Z, on: 1, k: 0.7, droop: 0.6 };
    return { ...Z, on: 1, k: 0.7 - 0.25 * k1(f, [[453, 0], [482, 1]]), droop: 0.8, dizzy: k1(f, [[453, 0], [458, 1], [500, 1], [508, 0]]) };
  }
  // savory
  if (s4) return { ...Z, on: k1(f, [[511, 0], [516, 1.1], [518, 1]]), k: 1 + 0.6 * k1(f, [[524, 0], [548, 1]]), flex: k1(f, [[538, 0], [544, 1], [574, 1], [580, 0]]) + 0.15 * wob(f, 548, 1, 5), label: labelAt(f, 548, 578) };
  if (s5) return { ...Z, on: 1 - k1(f, [[788, 0], [796, 1]]), k: 1.3, party: k1(f, [[734, 0], [740, 1], [776, 1], [782, 0]]), dance: k1(f, [[640, 0], [644, 1], [668, 1], [672, 0]]) };
  return Z;
};
/** THE FLAVOUR METER (shots 2 + 4; b draws the dial (body)): show (0..1), needle (-1..1: 0 = "normal" at the top; 161-190 it drops to -0.3
 *  (thirty percent weaker), wobbling low in the pause; shot 4: -0.3 -> -0.5 with sweet (453-482), then swings up past the top to +0.6 with
 *  savory 524-548, a quiver ON 548), quiver (envelope). */
export const meterAt = (t: number) => {
  const f = t * FPS;
  if (f >= 102 && f < 232) return { show: 1, needle: -0.3 * k1(f, [[161, 0], [190, 1]]) + 0.02 * Math.sin(f * 0.5) * k1(f, [[200, 0], [206, 1]]), quiver: wob(f, 190, 1, 6) };
  if (f >= 446 && f < 584) return { show: 1, needle: -0.3 - 0.2 * k1(f, [[453, 0], [482, 1]]) + 1.1 * k1(f, [[524, 0], [548, 1]]), quiver: wob(f, 548, 1, 6) };
  return { show: 0, needle: 0, quiver: 0 };
};
/** THE "-30%" STAMP (shot 2; ov_stamp STAMP_SCR): its scale: slams 163-169, SETTLED exactly 1 from 169 (ON "thirty" 170), held to 222,
 *  shrinking away 222-228; 0 otherwise. (fx: a soft dust puff on the tray on the slam) */
export const stampAt = (t: number) => {
  const f = t * FPS;
  if (f < 102 || f >= 228) return 0;
  return slamAt(f, 170) * (f < 222 ? 1 : popOut(f, 222, 228));
};
/** DRY AIR + LOW PRESSURE (shot 3; ov_gauge draws the plate, fx the dry sparkles + the ear-pop ring): plate (0..1 the whole plate: in with
 *  its first line), dryLine ("DRY AIR": SETTLED exactly 1 from 242, ON "air" 243), lowLine ("LOW PRESSURE": SETTLED from 263, ON "pressure"
 *  264), both held to 326, out 326-332; dry (0..1 tiny dry-crackle sparkles in the cabin air 236-300), pressure (0..1 the gauge icon's needle
 *  dropping 257-268), pop (envelope ON 266: his ears pop: a little round ring by his ear). */
export const dryAt = (t: number) => {
  const f = t * FPS;
  if (f < 232 || f >= 446) return { plate: 0, dryLine: 0, lowLine: 0, dry: 0, pressure: 0, pop: 0 };
  const dryLine = labelAt(f, 243, 326), lowLine = labelAt(f, 264, 326);
  return { plate: dryLine, dryLine, lowLine, dry: k1(f, [[236, 0], [244, 1], [290, 1], [300, 0]]), pressure: k1(f, [[257, 0], [268, 1]]), pop: wob(f, 266, 1, 5) };
};
/** NUMB (shot 3; fx the nose puff + the taste-bud sparkles, cast BEAN's dazed eyes): nose (0..1 the frosty cotton puff settling ON his red
 *  nose 278-290 (settled before "nose" 291), held, melting away 336-350), buds (0..1 the TASTE-BUD SPARKLE icons' brightness: popping on
 *  300-306 at 1, DIMMING on "buds" 311-320 -> 0.25, gone 340-350), budsOn (0..1 the sparkles shown), daze (0..1 BEAN's dazed look 280-350). */
export const numbAt = (t: number) => {
  const f = t * FPS;
  if (f < 232 || f >= 446) return { nose: 0, buds: 0, budsOn: 0, daze: 0 };
  return { nose: k1(f, [[278, 0], [290, 1], [336, 1], [350, 0]]), buds: 1 - 0.75 * k1(f, [[311, 0], [320, 1]]), budsOn: k1(f, [[300, 0], [306, 1], [340, 1], [350, 0]]),
    daze: k1(f, [[280, 0], [290, 1], [340, 1], [352, 0]]) };
};
/** THE SHADE + THE BANK (cabin; a draws the shade + the tilted view in the window, cast BEAN's reaching mitten, looks follow LOOK_RAMPS):
 *  reach (0..1 BEAN's LEFT open mitten (screen-right) up to the shade's pull lip at shoulder / head height beside the window 360-368, held while
 *  pulling, back down 376-384), pull (0..1 the pull stroke 368-376), down (0..0.5 the window fraction the shade covers: 0 -> 0.5 over 368-376;
 *  shot 5 0.5; THE LOOP: rolls back UP 792-806 -> 0 = frame 0), bank (0..1 the plane's gentle bank into the sunset: the horizon + clouds tilt
 *  in the window (a's view), the warm light band swings; 376-392 -> 1, held; back 0 over 792-816). */
export const shadeAt = (t: number) => {
  const f = t * FPS;
  if (f < 232) return { reach: 0, pull: 0, down: 0, bank: 0 };
  if (f < 446) return { reach: k1(f, [[360, 0], [368, 1], [376, 1], [384, 0]]), pull: k1(f, [[368, 0], [376, 1]]), down: 0.5 * k1(f, [[368, 0], [376, 1]]), bank: k1(f, [[376, 0], [392, 1]]) };
  if (f < 584) return { reach: 0, pull: 0, down: 0.5, bank: 1 };
  return { reach: 0, pull: 0, down: 0.5 * (1 - k1(f, [[792, 0], [806, 1]])), bank: 1 - k1(f, [[792, 0], [816, 1]]) };
};
/** THE ENGINE (cabin window view (a paints it, lightfx its glow) + the flavour club's giant window in shot 4): glow (0..1 the engine nacelle's
 *  warm glow: 0 until 378, up 378-398, held through shots 3-5 + shot 4; THE LOOP: fades 792-806), hum (0..1 the hum's loudness: = glow, a
 *  swell ON "engine" 428), ph (the glow's slow pulse phase, t-based in shots 3 + 4, loop-safe in shot 5). */
export const engineAt = (t: number) => {
  const f = t * FPS;
  if (f < 232) return { glow: 0, hum: 0, ph: 0 };
  if (f < 446) { const g = k1(f, [[378, 0], [398, 1]]); return { glow: g, hum: Math.min(1, g * (0.7 + 0.3 * k1(f, [[420, 0], [428, 1]]))), ph: t }; }
  if (f < 584) return { glow: 1, hum: 1, ph: t };
  const g = 1 - k1(f, [[792, 0], [806, 1]]);
  return { glow: g, hum: 0.6 * g, ph: cyc(f, 1) };
};
/** THE SOUND RINGS (fx: soft ROUND concentric rings, never bolts): on (0..1 rings rippling out of the window across the cabin: 410-418 -> 1,
 *  to the cut 446; shot 4 rolling in through the giant window over the tray: 1; shot 5: a calm 0.35 (the engine still hums) until the ears
 *  beat, out by 806), burst (envelope ON "engine" 428 + "noise" 437: a big ring), hit (shot 4: envelope ON each ring's arrival at the blobs:
 *  453, 463, 473, 482), ears (0..1 shot 5: the rings FLOW from the window into his cupped ears 679-710), ph (ring travel phase: t-based in
 *  shots 3 + 4, loop-safe (cyc) in shot 5). */
export const ringsAt = (t: number) => {
  const f = t * FPS;
  if (f < 232) return { on: 0, burst: 0, hit: 0, ears: 0, ph: 0 };
  if (f < 446) return { on: k1(f, [[410, 0], [418, 1]]), burst: Math.max(wob(f, 428, 1, 7), wob(f, 437, 0.8, 7)), hit: 0, ears: 0, ph: t };
  if (f < 584) return { on: 1, burst: 0, hit: Math.max(...[453, 463, 473, 482].map((b) => wob(f, b, 1, 5))), ears: 0, ph: t };
  return { on: 0.35 * (1 - k1(f, [[792, 0], [806, 1]])) + 0.5 * k1(f, [[676, 0], [684, 1], [708, 1], [716, 0]]), burst: 0, hit: 0, ears: k1(f, [[679, 0], [686, 1], [706, 1], [712, 0]]), ph: cyc(f, 1) };
};
/** THE CART + THE CREW (shot 5; cast draws the crew blob + the cart): x (0..1 the cart + crew rolling in from off screen-right (0) to CART_STOP
 *  (1) 584-606 (eased, a tiny bounce), out again 652-672 (1 -> 0)), rattle (0..1 the cart's little rattle while rolling), offer (0..1 the crew's
 *  open mitten holding the glass out at CHEST height toward BEAN 612-624, let go 626-628), wave (0..1 the crew's friendly open-palm wave at
 *  shoulder height as it leaves 650-660). */
export const cartAt = (t: number) => {
  const f = t * FPS;
  if (f < 584 || f >= 680) return { x: 0, rattle: 0, offer: 0, wave: 0 };
  return { x: k1(f, [[584, 0], [604, 1.02], [608, 1], [652, 1], [672, 0]]), rattle: k1(f, [[584, 1], [606, 0], [652, 0], [656, 1], [672, 1]]),
    offer: k1(f, [[608, 0], [614, 1], [624, 1], [628, 0]]), wave: k1(f, [[648, 0], [652, 1], [658, 1], [662, 0]]) };
};
/** THE TOMATO JUICE (shot 5; cast draws the glass: in the crew's mitten, then BEAN's, then on the tray at CUP_REST): glass (0..1 shown: from
 *  606 (on the cart top), poofs 788-796), holder (0 = on the cart, 1 = the crew's mitten (608-626), 2 = BEAN's mittens (from 624: both mittens
 *  at CHEST height round the glass ON "tomato juice" 622-632), 3 = on the tray at CUP_REST (from 678)), take (0..1 the hand-over 620-628), fill
 *  (1 -> 0.75 after the sip), clink (envelope ON 626: the glass meets his mittens + ON 676: set down on the tray). */
export const juiceAt = (t: number) => {
  const f = t * FPS;
  if (f < 584) return { glass: 0, holder: 0, take: 0, fill: 1, clink: 0 };
  const holder = f < 608 ? 0 : f < 624 ? 1 : f < 678 ? 2 : 3;
  return { glass: (f < 600 ? 0 : k1(f, [[600, 0], [606, 1]])) * (1 - k1(f, [[788, 0], [796, 1]])), holder, take: k1(f, [[620, 0], [628, 1]]),
    fill: 1 - 0.25 * k1(f, [[640, 0], [648, 1]]), clink: Math.max(wob(f, 626, 1, 4), wob(f, 676, 1, 4)) };
};
/** THE TOAST (THE MEME; cast BEAN's arms + face, fx the delight sparkles + the "ahh"): sip (0..1 the glass rim up at his mouth 638-648 (no
 *  straw; his eyes close happily), back to chest 648-652), delight (0..1 his eyes go HUGE + sparkly 646-660, held to 668, settling into the
 *  deadpan), raise (0..1 THE SLOW RAISE: the glass from chest up to shoulder height toward the lens 652-668, held to 672), nod (-1..1 ONE
 *  deadpan nod 662-672), deadpan (0..1 the flat knowing look 660-676), ahh (envelope ON 648: the tiny satisfied synth "ahh" (audio) + a soft
 *  sparkle (fx)). */
export const toastAt = (t: number) => {
  const f = t * FPS;
  if (f < 584 || f >= 786) return { sip: 0, delight: 0, raise: 0, nod: 0, deadpan: 0, ahh: 0 };
  return { sip: k1(f, [[636, 0], [642, 1], [646, 1], [652, 0]]), delight: k1(f, [[646, 0], [650, 1], [660, 1], [664, 0]]),
    raise: k1(f, [[652, 0], [668, 1], [672, 1], [678, 0]]), nod: f > 662 && f < 672 ? Math.sin(((f - 662) / 10) * Math.PI) : 0,
    deadpan: k1(f, [[660, 0], [664, 1], [674, 1], [680, 0]]), ahh: wob(f, 648, 1, 8) };
};
/** THE EARS (shot 5; cast BEAN's cupping mittens, fx the arrow + the ring flow, ov_labels "EARS -> FOOD"): down (0..1 the glass lowered onto the
 *  tray 672-678), cup (0..1 both OPEN mittens CUP his ears: up 678-686 (short bent arms at EAR height, palms toward his head, beside it, never
 *  over his face), held to 712, down to chest height 712-722), arrow (0..1 the soft dotted arrow from his ear to the tray: drawn 688-698, held
 *  to 724), label ("EARS -> FOOD": SETTLED exactly 1 from 688 (before "changing" 689), held to 724, out 724-730). */
export const earsAt = (t: number) => {
  const f = t * FPS;
  if (f < 584 || f >= 786) return { down: 0, cup: 0, arrow: 0, label: 0 };
  return { down: k1(f, [[672, 0], [678, 1]]), cup: k1(f, [[678, 0], [686, 1], [712, 1], [722, 0]]), arrow: k1(f, [[688, 0], [698, 1], [722, 1], [728, 0]]), label: labelAt(f, 689, 724) };
};
/** FOLLOW + THE LOOP (shot 5; cast BEAN's sign, fx the sparkle + the poofs, b resets the meal): sign (0..1.08 the FOLLOW sign rises 726-730
 *  (board + pole ONE piece scaling about his RIGHT fist at CHEST height; the board above / screen-LEFT of his head at FOLLOW_C); SETTLED 1 from
 *  730 (before "Follow" 731); shrinking in the poof 786-794), sparkle (envelope ON 728), grin (0..1 a proud grin 728-782), nod (-1..1 a little
 *  nod 736-752), poof (0..1 786-794: the sign; the glass + the tomato blob poof 788-796), reset (0..1 the sad meal's dent + fork back in place
 *  under the poof 790-798: b + cast). */
export const followAt = (t: number) => {
  const f = t * FPS;
  const Z = { sign: 0, sparkle: 0, grin: 0, nod: 0, poof: 0, reset: 0 };
  if (f < 584) return Z;
  const poof = k1(f, [[786, 0], [794, 1]]);
  return { sign: f < 724 || f >= 794 ? 0 : k1(f, [[726, 0], [729, 1.08], [730, 1]]) * (1 - poof), sparkle: wob(f, 728, 1, 5),
    grin: k1(f, [[726, 0], [730, 1], [780, 1], [786, 0]]), nod: f > 736 && f < 752 ? Math.sin(((f - 736) / 16) * Math.PI * 2) * 0.5 : 0, poof,
    reset: k1(f, [[790, 0], [798, 1]]) };
};
/** THE SUN DISC in the cabin window (a paints it, lightfx its bloom): up (0..1: the low golden sun at SUN_UV; always up in this short), low (0..1
 *  how far it has sunk toward the horizon with the bank: = shadeAt.bank * 0.5) */
export const sunAt = (t: number) => ({ up: 1, low: 0.5 * shadeAt(t).bank });
/** BEAN's face moods per line (cast; cabin shots; one feeling per line): meh (= biteAt.meh: the unimpressed face), who (= youAt.look: "who,
 *  me?"), numb (= numbAt.daze), curious (0..1 at the window: the turn 360-414, the engine), wonder (0..1 the rings 414-446: eyes wide, a small
 *  o), delight (= toastAt.delight), deadpan (= toastAt.deadpan), focus (= earsAt.cup: listening, brows knitted cutely), grin (= followAt.grin). */
export const beanMoodAt = (t: number) => {
  const f = t * FPS;
  return { meh: biteAt(t).meh, who: youAt(t).look, numb: numbAt(t).daze, curious: f >= 232 && f < 446 ? k1(f, [[356, 0], [362, 1], [410, 1], [416, 0]]) : 0,
    wonder: f >= 232 && f < 446 ? k1(f, [[414, 0], [420, 1]]) : 0, delight: toastAt(t).delight, deadpan: toastAt(t).deadpan, focus: earsAt(t).cup, grin: followAt(t).grin };
};
/** THE BLOBS' soles (world): THE FLAVOUR CLUB = their spots on the giant tray (SALTY_C / SWEET_C / SAVORY_C); THE CABIN (shot 5) = the tiny
 *  savory on his tray (BLOB_TRAY_C) and the crew at CREW_C sliding in with the cart (cartAt.x); null when not in the place */
export const blobSoles = (id: number, t: number, who: Who): V3 | null => {
  const p = SHOTS[id - 1].place;
  if (who === "crew") { if (id !== 5) return null; const x = cartAt(t).x; return Cb(CREW_C[0] + 1.8 * (1 - x), CREW_C[1], CREW_C[2]); }
  if (p === "tray") return who === "salty" ? Tt(...SALTY_C) : who === "sweet" ? Tt(...SWEET_C) : Tt(...SAVORY_C);
  return who === "savory" && id === 5 ? Cb(...BLOB_TRAY_C) : null;
};
/** a blob's figure scale: full in the flavour club, tiny on his tray in the cabin; the crew is a full-size person-blob (~1.15 m) */
export const blobScale = (id: number, who: Who) => (who === "crew" ? 1.15 : SHOTS[id - 1].place === "tray" ? 1 : BLOB_CABIN_SC);
/** the cart's centre on the floor (world) at t: slides in from off screen-right with the crew (cartAt.x) */
export const cartPt = (t: number): V3 => { const x = cartAt(t).x; return Cb(CART_STOP[0] + 1.8 * (1 - x), CART_STOP[1], CART_STOP[2]); };
/** THE CLOUD WIPE (ov_wipe.tsx overlay, global frame; the hard cut 102 happens under full cover): grow (0..1 soft round cream-white CARTOON
 *  CLOUD PUFFS (a warm golden rim light, a soft lilac shade underneath; never black, never storm grey) billow in from the meal's spot (x0, y0 =
 *  WIPE_SCR) to cover the whole frame 92-98), cover (0..1: 1 over 98-106), open (0..1 the clouds PART from the centre 106-112, revealing THE
 *  FLAVOUR CLUB), drift (the puffs' slow billow). Outside 92-112: nothing. */
export const wipeAt = (f: number) => {
  const on = f >= 92 && f < 112, grow = smooth((f - 92) / 6), open = smooth((f - 106) / 6);
  return { on, grow: on ? grow : 0, open: on ? open : 0, cover: !on ? 0 : f < 98 ? grow : f < 106 ? 1 : 1 - open, drift: (f - 92) * 0.05, x0: WIPE_SCR[0], y0: WIPE_SCR[1] };
};
/** THE OVERLAY LABELS (ov_labels.tsx / ov_stamp.tsx / ov_gauge.tsx; global frame): you ("YOU" YOU_SCR), salty ("SALTY" SALTY_SCR), sweet ("SWEET"
 *  SWEET_SCR), savory ("SAVORY +" SAVORY_SCR), ears ("EARS -> FOOD" EARS_SCR), stamp ("-30%" STAMP_SCR), dry / low (the gauge plate's lines) */
export const labelsAt = (t: number) => {
  const D = dryAt(t);
  return { you: youAt(t).sign, salty: flavourAt(t, "salty").label, sweet: flavourAt(t, "sweet").label, savory: flavourAt(t, "savory").label,
    ears: earsAt(t).label, stamp: stampAt(t), dry: D.dryLine, low: D.lowLine };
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
/** "Planefood"'s things. BEAN: a cosy mustard travel HOODIE (hoodie / hoodieDk, cream cuffs hoodCuff), navy joggers (jog / jogDk), the flat
 *  SEATBELT strap (belt / beltDk: no buckle); his FORK (fork / forkDk: a short rounded cartoon fork held sideways), THE TOMATO JUICE GLASS
 *  (glass / glassRim clear-ish tumbler, juice / juiceDk / juiceHi). THE CABIN: cream-grey fuselage walls (cabWall / cabWallDk), soft blue seat
 *  fabric (seat / seatDk / seatHead cream headrest cover), the overhead bins (bin / binDk), a teal carpet (carpet / carpetDk), the window bezel
 *  (bezel / bezelDk), THE SHADE (shade / shadeDk), the views: the golden sky (sky / skyLow / sunset), the cloud sea (cloudTop / cloudSh), the
 *  wing + THE ENGINE (wing / wingDk / engine / engineDk / engineGlow), THE TRAY TABLE (tray / trayDk), THE SAD MEAL (mealBox / mealFoil, the
 *  grey mush mush / mushDk, the pale roll roll / rollDk, the grey pudding pud / pudDk). THE CART (cart / cartDk / cartBar) + THE CREW BLOB
 *  (crew / crewDk, cap crewCap / crewCapDk, scarf crewScarf). THE FLAVOUR CLUB blobs: SALTY (salty / saltyDk / saltyHi: soft white-blue crystal),
 *  SWEET (sweet / sweetDk / sweetSwirl: a pink-red candy drop with a white swirl), SAVORY (savory / savoryDk / savoryLeaf: a red tomato with a
 *  green leaf cap), mittens (mitten); THE FLAVOUR METER (meterFace / meterRim / meterLow / meterMid / meterHi zones / meterNeedle). THE
 *  TASTE-BUD SPARKLES (bud / budDim), THE NUMB PUFF (numb / numbDk / frost), THE SOUND RINGS (ring / ringHi: soft warm cream-gold). OVERLAYS:
 *  the labels (labelBg / labelInk / labelRim), "YOU" (youBg / youInk), the name tags (saltyTag / sweetTag), "SAVORY +" (savoryTag / savoryInk),
 *  "EARS -> FOOD" (earsBg / earsInk), THE STAMP (stampRed / stampInk), THE GAUGE plate (gaugeBg / gaugeInk / gaugeFace / gaugeRed), THE CLOUD
 *  WIPE (wipeA cream / wipeB / wipeShade lilac / wipeRim gold). FX: sparkles, puffs (puff), stars (star). The FOLLOW sign = the pink pill. */
export const PF_PAL = {
  // the shared glyph + kit names (glyph.ts / cast kits read these)
  ink: "#241726", sweat: "#bfe8ff", cheek: "#ff9a9a", cloud: "#ffffff", cloudShade: "#e6e8f4", brass: "#d8a83a", brassDk: "#8a6a2a",
  plate: "#fff4dc", plateBg: "#fff4dc", plateInk: "#4a1a3a", plateRim: "#ffd23a", card: "#ffffff", calendar: "#fff8ec", calRed: "#e8303a",
  calInk: "#241726", gaugeFace: "#fff8e8", gaugeRed: "#e8303a", needle: "#241726", hazard: "#ffd23a", spark: "#fff6c8", sparkGold: "#ffd23a",
  star: "#ffe25a", poof: "#ffffff", stampRed: "#e0242a", stampInk: "#ffffff", follow: "#ff4a6a", followText: "#ffffff", tea: "#b8742a",
  badge30: "#ff5a6a", badge10: "#3aa8ff", badgeText: "#ffffff", badgeRim: "#ffd23a", crossRed: "#e8242a", vest: "#c8ff3a",
  partyHat: "#ff4a8a", partyHatB: "#ffd23a",
  // BEAN in his seat
  hoodie: "#f0b43a", hoodieDk: "#c0842a", hoodCuff: "#fff4e4", jog: "#3a4a7a", jogDk: "#24305a", belt: "#5a6a8a", beltDk: "#3a4664",
  fork: "#e0e6ee", forkDk: "#8a96a8", glass: "#e8f4ff", glassRim: "#ffffff", juice: "#e0402a", juiceDk: "#a82418", juiceHi: "#ff8a6a",
  // THE CABIN
  cabWall: "#ece6dc", cabWallDk: "#bcb2a4", seat: "#5a84c8", seatDk: "#3a5a98", seatHead: "#f4efe6", bin: "#f4f0e8", binDk: "#c8c0b4",
  carpet: "#3a8a94", carpetDk: "#24646c", bezel: "#f8f4ec", bezelDk: "#c8beb0", shade: "#f4ecd8", shadeDk: "#c8b898",
  sky: "#ffb878", skyLow: "#ffd8a0", sunset: "#ff9a5a", cloudTop: "#ffe4d0", cloudSh: "#d8a8b8",
  wing: "#d8dce4", wingDk: "#9aa0ac", engine: "#c8ccd6", engineDk: "#7a808e", engineGlow: "#ffc870",
  tray: "#d8d4cc", trayDk: "#a8a298", mealBox: "#c8c8c4", mealFoil: "#d8dce2", mush: "#9a9a92", mushDk: "#74746c", roll: "#e8dcc0", rollDk: "#c0ac88",
  pud: "#a8a4a0", pudDk: "#807c78",
  cart: "#d8dce4", cartDk: "#9aa0ac", cartBar: "#5a84c8", crew: "#8ad0e8", crewDk: "#5aa0c0", crewCap: "#2a3a6a", crewCapDk: "#1a2448", crewScarf: "#ff6a5a",
  // THE FLAVOUR CLUB
  salty: "#eef6ff", saltyDk: "#a8c4e0", saltyHi: "#ffffff", sweet: "#ffa6d6", sweetDk: "#b07ad0", sweetSwirl: "#ffffff",
  savory: "#ff4a32", savoryDk: "#b82418", savoryLeaf: "#5ab84a", mitten: "#fff4e4",
  meterFace: "#fff8ec", meterRim: "#5a84c8", meterLow: "#a8b4c8", meterMid: "#ffd23a", meterHi: "#ff6a3a", meterNeedle: "#241726",
  bud: "#ffe25a", budDim: "#c8c0a8", numb: "#ffffff", numbDk: "#c8d8ec", frost: "#bfe8ff", ring: "#fff0c8", ringHi: "#ffffff",
  // OVERLAYS + FX
  labelBg: "#fff4dc", labelInk: "#2a1c3a", labelRim: "#ffd23a", youBg: "#ffd23a", youInk: "#241726", saltyTag: "#bfe0ff", sweetTag: "#ffc0d0",
  savoryTag: "#ff5a3a", savoryInk: "#ffffff", earsBg: "#fff4dc", earsInk: "#2a1c3a", gaugeBg: "#fff4dc", gaugeInk: "#2a1c3a",
  wipeA: "#fff8ec", wipeB: "#ffe8c8", wipeShade: "#d8c8e8", wipeRim: "#ffc870", puff: "#e8e4ec",
};
/** (glyph.ts reads BN_PAL) */
export const BN_PAL = PF_PAL;

// ---------------- camera (FIRST PASS: rough; the CAM PASS frames against the merged sets / cast; every key word lands on a still camera) ------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export type Path = { k: CK[]; rest: [boolean, boolean] };
// RULE 2: every move is a glide (>= 18 frames), landing before its key word (THE PUSH 72-102 into the meal is a travel that ends under THE
// CLOUD WIPE). Key words: isn't bad 18-25, your taste is 52-61 (C1hook STILL 0-72) | salty and sweet 119-140, thirty percent weaker 170-191
// (C2club STILL 102-232) | dry air 232-243, low pressure 257-264, numb your nose 278-291, taste buds 311-320 (C3seat STILL 232-336) | (THE
// BREATH glide 336-358) Now 376, engine noise 428-437 (C3turn STILL 358-446) | sweet even weaker 453-482 (C4tray STILL 446-500) | (glide
// 500-518) savory stronger 524-548 (C4savory STILL 518-584) | tomato juice 622-632 (C5meme STILL 584-650) | (THE RAISE push-in 650-668)
// ears 679, changing your food 689-704 (C5toast STILL 668-706) | (glide 706-724) Follow 731 (C5follow STILL 724-790) | THE LOOP glide
// 790-816 -> C1hook -> frame 0.
// ---- shots 1, 3, 5: THE CABIN (the watermark corner: plain cabin wall / overhead bin; never the window, the sun, a label there) ----
const Cb2 = (x: number, y: number, z: number): V3 => at(CABIN, x, y, z);
const Tt2 = (x: number, y: number, z: number): V3 => at(TRAY, x, y, z);
// C1hook (0-72, 816-824): frame 0 + THE LOOP's landing: BEAN in his window seat (face whole), the fork at his mouth, the sad meal on the tray,
// the oval window's low SUN DISC screen-right of his head; every face + the sun below HOOK_CLEAR_Y.
const C1hook = (f: number, d = 0) => K(f, Cb2(-0.36, 1.7, 2.3 - 0.0003 * d), Cb2(-0.36, 1.58, -0.5), 50);
// C1in (102): THE PUSH's end (under the wipe): close down onto the meal on the tray
const C1in = (f: number) => K(f, Cb2(MEAL_C[0] + 0.05, MEAL_C[1] + 0.42, 0.42), Cb2(MEAL_C[0], MEAL_C[1] + 0.02, MEAL_C[2]), 46);
// C3seat (232-336): BEAN chest-up in his seat (face whole), the window screen-right, the gauge plate up top (GAUGE_SCR)
const C3seat = (f: number, d = 0) => K(f, Cb2(-0.42, 1.62, 1.95 - 0.0003 * d), Cb2(-0.4, 1.5, -0.5), 48);
// C3turn (358-446): a touch wider + right: BEAN, THE WINDOW (the shade, the engine below it) and the cabin the rings ripple across, in one frame
const C3turn = (f: number, d = 0) => K(f, Cb2(-0.26, 1.52, 2.3 - 0.0003 * d), Cb2(-0.3, 1.38, -0.6), 50);
// C5meme (584-650): WIDE: BEAN in his seat screen-left, the crew rolling in + handing over the glass, the cart's left half at the right edge
const C5meme = (f: number, d = 0) => K(f, Cb2(-0.03, 1.5, 3.5 - 0.0003 * d), Cb2(-0.05, 1.2, -0.3), 52);
// C5toast (668-706): THE RAISE pushes in on BEAN (the hero: the glass raised to the lens), then the cupped ears + "EARS -> FOOD" above his head
const C5toast = (f: number, d = 0) => K(f, Cb2(-0.38, 1.5, 2.4 - 0.0003 * d), Cb2(-0.42, 1.3, -0.5), 50);
// C5follow (724-790): a touch wider + lower: the FOLLOW board whole above / screen-left of his head (clear of the left edge + the watermark)
const C5follow = (f: number, d = 0) => K(f, Cb2(-0.5, 1.48, 2.95 - 0.0003 * d), Cb2(-0.55, 1.28, -0.5), 52);
// ---- shots 2, 4: THE FLAVOUR CLUB (looking toward -z at the blobs on the giant tray, the giant window behind; the watermark corner = plain
// giant seat back / ceiling) ----
// C2club (102-232): SALTY + SWEET whole (both faces), their name tags above them, the meter screen-left, the giant window's sun behind
const C2club = (f: number, d = 0) => K(f, Tt2(-0.1, 1.66, 5.3 - 0.0003 * d), Tt2(-0.1, 1.0, -0.8), 50);
// C4tray (446-500): the same club, wider up: the giant window's glowing engine + its rings rolling in over SWEET + SALTY
const C4tray = (f: number, d = 0) => K(f, Tt2(-0.08 + 0.002 * d, 1.68 - 0.002 * d, 5.0 - 0.008 * d), Tt2(-0.08 + 0.002 * d, 1.18 - 0.002 * d, -0.8), 50);
// C4savory (518-584): closer on the tomato half: SAVORY growing big + flexing, "SAVORY +" above it, the meter needle swinging up (screen-left)
const C4savory = (f: number, d = 0) => K(f, Tt2(-0.25, 1.52, 5.0 - 0.0003 * d), Tt2(-0.25, 1.1, -0.8), 50);
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(72, 72), C1in(102)],
  2: [C2club(102), C2club(232, 130)],
  3: [C3seat(232), C3seat(336, 104), C3turn(358), C3turn(446, 88)],
  4: [C4tray(446), C4tray(500, 54), C4savory(518), C4savory(584, 66)],
  5: [C5meme(584), C5meme(650, 66), C5toast(668), C5toast(706, 38), C5follow(724), C5follow(790, 66), C1hook(816), C1hook(TOTAL)],
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). Shot 1: THE PUSH down into the meal (rested
 *  start, moving end, under THE CLOUD WIPE). */
export const RIDE: Record<number, Path[]> = {
  1: [{ k: [C1hook(72, 72), C1in(102)], rest: [true, false] }],
};
/** camera shakes: [frame, amplitude] (the engine BURST 428, SAVORY's flex ON "stronger" 548). Never at the loop. */
const KICKS: [number, number][] = [[428, 0.0004], [548, 0.0003]];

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
// (824 == 0); steps only on the cuts.
const DOFK: [number, number][] = [[0, 0.035], [72, 0.035], [101, 0.045], [102, 0.03], [231, 0.03], [232, 0.035], [336, 0.035], [358, 0.035], [445, 0.035],
  [446, 0.03], [500, 0.03], [518, 0.04], [583, 0.04], [584, 0.04], [790, 0.04], [816, 0.035], [TOTAL, 0.035]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk2 = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk2[0] > A[0] ? clamp01((f - A[0]) / (Bk2[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk2[1] - A[1]) * u };
};
