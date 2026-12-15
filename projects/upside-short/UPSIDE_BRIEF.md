# "Upside Down" (YOUR EYES SEE EVERYTHING UPSIDE DOWN: the lens in your eye flips the picture, your brain quietly flips it back. THE TWIST: a scientist once wore glasses that turned the whole world upside down, for days, and after a while his brain made the upside-down world feel NORMAL): build brief (shared by all agents)

Comp **UpsideShort** (src/videos/upside, Upside.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 679
frames = 22.633 s**, mix **exactly 1086400 samples @ 48 kHz**. Voice /home/user/upside-short/voice/{voice.wav, words.json} (21.61 s, 58
words, the 0.8 s pause already in it before "Now"; IGNORE the *_raw files). Output /home/user/upside-short/upside_down_2k.mp4 via
**out/runupside.sh** (chunks out/chunks_upside, seams on the cuts 0 / 80 / 249 / 586 / 679; 80 sits under THE LENS WIPE's full cover and
may be dropped from STARTS).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Stomach Eats Itself" (STOMACH_BRIEF.md) + "Right Ear" (RIGHTEAR_BRIEF.md / RIGHTEAR_QA.md): the same kit, pipeline, sandboxes and
rules.
**Other agents are working on other shorts ("babymem" in camera / QA, "stomach" rendering): never touch src/videos/{stomach,babymem},
src/sandboxes/{sm_*,bm_*} (or any other short / sandbox), and never pkill chrome.**

## THE CHANNEL UPDATE (fourteenth use, after "Stomach Eats Itself")
1. **HOOK TEXT (lead-owned, DONE, wired in Upside.tsx exactly like stomach): "YOUR EYES SEE / UPSIDE / DOWN"** ("DOWN" yellow), THREE lines.
   "YOUR EYES SEE" (13 characters) is the widest: HookText fits all three lines to ~123 px (HOOK_SIZE 140 is the cap), `HOOK_WORD_GAP 0.2`
   em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), the key word punches ON "down" 40 (HOOK_PULSE), fades 61-74, gone by
   **HOOK_OUT 74**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .31**.
   **Everyone: nothing important under it 0-74**: BEAN's face and the "?" puff below **HOOK_CLEAR_Y .34** in C1hook. No face, sun or label
   behind the letters. Captions are off 0-52 (CAP_OFF; "Seriously." 55 is the first caption, at the bottom).
2. **LENGTH 22.6 s**, 4 shots, 3 hard cuts (80 under THE LENS WIPE, 249, 586), a gag on every key word. THE PAUSE (206-249) is the only
   breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends, flips and THE ROLL included. Never a lone upright middle finger.** Every arm turn through
  edge-on uses cast.ts **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`.
- **Hand vocabulary:** OPEN; GRIP (the FOLLOW pole, the goggles' rims, the cup handle + saucer, the teapot handle, the folded newspaper: ALL
  at CHEST height); PRESENT / TA-DA (open palms at chest height); WAVE (open palm, fingers together, shoulder height); **THE FLIP SLAP**
  (Brainy's FLAT open palm coming DOWN onto the dome, fingers together); the scientist's PROUD hands at his waistcoat lapels (chest);
  REST. Nothing else.
- **THE EYE RULE (this short's special risk): eyes are CUTE CARTOON EYES, always.** The camera pushes into BEAN's cartoon eye and the round
  LENS WIPE takes over: no iris close-up texture, no veins, no retina, no optic nerve, no cross-section. **The eye's inside is THE EYE
  CINEMA: a cosy camera-obscura cinema ROOM** (a round LENS WINDOW at the front, a big CURVED SCREEN at the back, plush seats, velvet,
  brass). Never anatomical. "Your brain" is **BRAINY**, a chubby pink usher bean in a red cap, never a brain organ.
- **THE UPSIDE-DOWN RULE:** the world turns upside down by ROLLING THE CAMERA (story flipAt); every UPRIGHT thing (BEAN + his turf tuft +
  FOLLOW; the scientist + everything he wears / holds; his chest-height things: goggle pedestal, tea table, hat stand, calendar easel; fx
  near them) is counter-rotated (flipPt / flipRoll / uprightMatrix) so it stays upright on screen. **People never hang upside down; hats and
  hair stay on; no clothing flips; nothing falls ON anyone** (the meme's sliding book falls far from him, toward the top of the frame).
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES (BEAN's hoodie cuffs, Brainy's cream sleeves, the scientist's shirt sleeves with garters under the tweed
    waistcoat). **No bare sleeve TUBES, no long tan arm curves, no blocky wrists:** clamp every IK reach (0.7 x upper arm <= forearm <= 1.0
    x upper arm). Out of reach -> TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps.**
    Brainy's hands never go below his desk top.
  - **NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height:** no canes, levers, umbrellas, telescopes, handles; the
    goggles rest on a CHEST-height pedestal, the tea things on a CHEST-height table, the FLIP button is a big round DOME on the desk top.
  - **No tube-, worm-, cable-, hose-, ribbon-like shapes or fx.** The light through the lens window is a soft feathered glow; the tea is
    ROUND droplets (never a stream); **the goggles have NO tubes or barrels**; the wobble marks are short arcs, never spirals.
  - **No tongue anywhere** (open mouths are a dark plum shape with no pink lower fill). **No nose-picking.**
- **NO smoking (NO PIPE), NO alcohol** (tea only; no decanters, no glasses of anything on the study desk).
- **Eyes stay CUTE CARTOON EYES** (simple lids with a few lashes; never half-lidded; the scientist's eyes stay READABLE behind clear goggle
  glass with a glint; dizzy = round open eyes + wobble marks, never spirals).
- **NEVER stage a character directly behind another's hips** (Brainy stands BEHIND HIS DESK: the desk hides his lower body, nobody else is
  near him; the scientist is alone).
- **Arms never cross faces.** Goggles go on with the hands at the SIDES of the head; the sip comes up FROM BELOW; the newspaper stays below
  the chin; FOLLOW screen-left beside BEAN's head.
- **Faces are never cropped** (every camera, every glide, THE ROLL).
- Generic people only. **The scientist is ONLY "a scientist": a generic cartoon 1890s bean; NEVER a name, portrait, likeness, caption or
  date that identifies a real person.** No logos, brands, real app / platform UI. Spelling exactly as in the text list below.

## THE FACT (everyone must understand it)
1. **The eye's lens projects an INVERTED (upside-down) image onto the retina; the brain interprets it as upright** (standard optics /
   physiology; Kandel, Principles of Neural Science).
2. **THE TWIST:** a psychologist in 1896-97 wore an inverting lens system for days (8 days in the second experiment); by the later days the
   inverted world increasingly felt normal and he could act in it naturally (Stratton 1897, Psychological Review). On screen: "a scientist".

How we show it:
- **THE UPSIDE-DOWN PARK (shot 1):** a golden-hour park, BUT THE WHOLE PARK IS UPSIDE DOWN behind BEAN (camera roll PI): the lawn + trees hang
  from the top of the frame, the golden sky fills the bottom, THE SUN DISC glows low in it BELOW him. Frame 0: BEAN big, upright on his
  little round TURF TUFT, unbothered + a little confused, a "?" PUFF beside his head. He glances up at the hanging lawn (22-44); "Seriously."
  55: a deadpan nod. The camera PUSHES into his cartoon eye 64-80; THE LENS WIPE grows from his eye 70-79, HARD CUT 80 under full cover ->
- **THE EYE CINEMA (shot 2):** the lens disc SHRINKS onto THE ROUND LENS WINDOW (a match cut, 82-88); "LENS" plate SETTLED ON 88; the camera
  TURNS (90-110) to THE CURVED SCREEN where the park picture fades up (92-104) and **SPINS upside down 110-120 ("flips the picture", settled
  ON 123)**; BRAINY the projectionist waves (147-162, "your brain"), goes SNEAKY ("quietly" 164-180), **SLAPS THE BIG FLIP BUTTON ON 182**,
  the picture spins UPRIGHT 182-192, settled ON 194 ("back"), smug ta-da; THE PAUSE (206-249) he leans back proud. HARD CUT ->
- **THE STUDY (shot 3, 1890s):** "Now" 249: dusk-blue, **THE GAS CHANDELIER FLARES ON 249** (whoomph) -> warm lamplit by 257. The scientist
  puffs up proudly (290-310, "scientist"), picks the CHUNKY BRASS GOGGLES off their chest-height pedestal, **puts them on, settled ON 324
  ("glasses")**. **THE ROLL 341-372: the whole study turns upside down round him** (he and his things stay upright; settled before "upside
  down" 370-380). Woozy: wobble 384-404, **BONK into the hat stand ON 392**, **the tear-off calendar DAY 1 -> DAY 8 (404-416), "DAY 8"
  SETTLED ON 417 ("days")**; THE TEA MISS 420-448 (round droplets plop into the saucer). "After a while" 450-500 he adapts: a calm stroll
  (466-494), a wave (497-506), reads the newspaper (511-538). **THE MEME "THE TOTALLY-NORMAL SIP" 547-586** ("feel normal"). HARD CUT ->
- **THE PARK again (shot 4):** the park the RIGHT way up; **FOLLOW 586-592** in BEAN's right fist (board screen-left), grin + nod; POOF
  636-644; the camera glides back to C1hook 640-662 while **the world ROLLS upside down again 648-676**; he looks round, puzzled; the "?"
  puff returns 664-672 = frame 0 (THE LOOP).

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("Your eyes see everything upside down. Seriously."), ONE explanation ("The lens in your eye flips the
   picture. Your brain just quietly flips it back."), ONE twist ("Now the weird part. A scientist once wore glasses that turned the whole
   world upside down. For days."), the peak ("And after a while... his brain made the upside-down world feel normal."), follow.
2. **CAMERA:** 3 hard cuts (80, 249, 586) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **upside down 30-40, Seriously 55, lens 88, flips the picture 110-123, your brain 147-153, quietly flips it back 167-194, Now 249,
     scientist 294, glasses 324, whole world upside down 353-380 (THE ROLL: position holds, only the roll turns, settled 372), For days
     410-417, feel normal 547-554, follow 586.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character. First pass: C1hook STILL 0-64 -> the PUSH (RIDE)
     64-80 into the eye (C1in, under the wipe); C2lens STILL 80-90 -> THE TURN 90-110 (RIDE via C2turn) -> C2screen STILL 110-142 -> glide
     142-160 -> C2desk STILL 160-249; C3study STILL 249-381 (THE ROLL on it) -> glide -> C3wobble STILL 400-450 -> glide -> C3adapt STILL
     470-528 -> the meme PUSH-IN 528-546 -> C3meme STILL 546-586; C4follow STILL 586-640 -> glide 640-662 -> C1hook STILL 662-679.
   - **In THE STUDY every camera key is LEVEL at FLIP_Y 1.5 (pos.y == look.y; half the 3 m room height), so after THE ROLL the scientist's
     soles land exactly on the ceiling.** Don't break this in the cam pass.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Park "golden" (1 + 4 = THE LOOP):** the LOW sun PARK_SUN_BEARING 278 / EL 6: warm rims on BEAN, long shadows, blue shade, warm haze +
     motes. **THE SUN DISC in frame** (frame 0: low in the flipped sky BELOW BEAN; C4follow: low beside him; never in the watermark corner,
     behind the hook letters, a face, the puff or the FOLLOW board).
   - **THE EYE CINEMA "cinema" (2):** the warm golden park light pours in through THE ROUND LENS WINDOW (a soft feathered glow, NEVER a hard
     shaft) onto THE CURVED SCREEN; warm velvet + brass, little shell sconces; never dark (EYE_KEY 90 / 18).
   - **THE STUDY "dusk" -> "lamplit" (3) with a VISIBLE cause:** a cool readable blue DUSK at 249 (never black), THE GAS CHANDELIER FLARES ON
     ON 249 (lampAt.flare), warm sepia lamplit by 257 (LOOK_RAMPS). Cause + effect in ONE frame (C3study ON 249). STUDY_KEY 95 / 60.
4. **FACES:** one feeling per line. **THE MEME only at the peak (547-586): "THE TOTALLY-NORMAL SIP"** (memeAt): in the upside-down study, the
   scientist (upright, goggles on) looks straight into the lens, lifts his teacup FROM BELOW to his moustache, a slow, deliberate, utterly
   calm SIP (eyes round + open + level), lowers it to the saucer, ONE slow knowing nod with a tiny content closed-mouth smile + one brow
   lifted a hair: "nothing to see here". Behind him the upside-down room goes on (pendulum, flames, a book slides out and "falls" UP toward
   the top of the frame, far from him). NEW vs earlier shorts: NOT the slow clap, statue, secondhand cringe, mirror wink, smug brow WIGGLE,
   dead-inside deflate, who-dis chin tuck, smug chew, buffering stare, stare-down, nope, side-eye; no wink, no jaw drop.

## Lessons (binding; STOMACH + RIGHTEAR + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: BEAN's rest / shrug (0-80, 662-679), FOLLOW (586-644), the poof;
  Brainy's wave / sneak / FLIP SLAP / ta-da / relax (100-249); the scientist's lapels, the goggle grab + on (310-332), the dizzy sway, the
  bonk, cup + saucer + teapot (418-448), the wave, the newspaper (506-544), THE SIP (550-572).
- **Wrists:** no blocky wrist joins; the cuff overlaps the heel of the hand. **No sleeve tubes.**
- **No 1-frame pops / flips.** The "?" puff scales; FOLLOW pops with a scale; the POOF shrinks the WHOLE sign + pole uniformly; the goggles
  change from body (on the cushion) to cast (in his hand) on ONE frame (316) at ONE spot (drawn once); the calendar pages curl off (2 frames
  each); the chandelier flare eases; THE ROLL is eased (glide).
- **Plates appear only after the camera LANDS:** "LENS" settles 84-88 on a still C2lens; "FLIP" is on the desk front, readable on a still
  C2desk ON 182; "DAY 8" settled ON 417 on a still C3wobble.
- **Hands sit ON their contact points:** the FLIP button (story `flipBtnPt`), the goggles (story `gogglePt` while resting), the tea table
  (`teaPt`), the hat stand (`hatStandPt`), the FOLLOW pole (cast `signAt`). The gripping hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size, strong contrast; labels SETTLED on their key word; every label >= 6 % of the frame height:** "LENS" 88
  (C2lens), "FLIP" 182 (C2desk), "DAY 8" 417 (C3wobble), FOLLOW 586+ (C4follow), the "?" (C1hook). No partial words on holds; no label cut
  by a frame edge.
- **Signs have poles** (FOLLOW); **a pole never slants across a head.** Plates hang on brackets / sit on the desk front.
- **Poof / pop circles are FILLED** (glyph drawPoof).
- **Frame 0 is a scroll-stopper.** BEAN big, FULLY in frame, face below the hook, the "?" puff, the WHOLE park upside down behind him, the
  sun disc low in the flipped sky. Motion from frame 1 (the puff bob, breathing, motes, a leaf drifting UP).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for park shots 1/4,
  `inWatermarkEye` for 2, `inWatermarkStudy` for 3; these already account for the camera roll). No sun, glint, label, lamp or prop there,
  also DURING THE ROLL (the corner sweeps across the room).
- **Lighting rules:** no hard light-shaft or laser lines; no floating box sets (the park reaches far hills + a little town under the sky; THE
  EYE CINEMA and THE STUDY are CLOSED rooms, also seen upside down: no missing ceiling!); every set has a VISIBLE light source.
- **No dark disc / halo round heads. No haze veil over a face, a label or a sign.**
- **Long holds need secondary life:** breathing, motes, the puff bob, the reels spinning, the chandelier flutter, the pendulum, blinks
  (BLINKS, BRAINY_BLINKS, SCI_BLINKS).
- **THE LOOP is seamless (678 -> 0).** 679 = 8 x 84.875 EXACTLY (CYC_P 84.875; BEAT_P 21.219 = 84.83 BPM): periodic motion uses `cyc(f)` /
  `cycSin(f)` / `beatPh(f)` or is still at 0 and 679. At 679: flipAt PI, C1hook, endAt == hookAt(0), puff on.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/upside/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  Repeats suffixed: `your2` 98, `your3` 147, `the2` 119, `the3` 255, `the4` 349, `the5` 517, `flips2` 182, `upside2` 370, `down2` 380,
  `a2` 465, `brain2` 503, `world2` 539, `for2` 598, `weird2` 611. "facts." ends at frame 643.
- **Timeline + contracts: src/videos/upside/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, UPSIDE-DOWN RULES, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, THE FLIP contracts,
  the contract points, UD_PAL (SM_PAL / RE_PAL / BL_PAL / CH_PAL / ST_PAL = aliases, + the compat palettes the copied kits import), CAMS /
  RIDE / KICKS / dofAt.
- **world.ts / Upside.tsx (lead):** the pipeline. The camera applies `cam.rotateZ(roll)` (roll = flipAt + kicks). Props `noHook` /
  `noCaptions` / `noWatermark` / `noOverlays` (the lens wipe) switch overlays off for stills; `dbg` camera (8th value = roll).
- **glyph.ts (lead):** `drawSparkle`, `drawDot`, `drawPlate`, `drawBubble`, `drawTicks`, `cloudPts` / `cloudPath`, `drawThought`,
  `drawQuestion`, `drawCalPage` ("DAY n"), `drawDial`, `drawSweat`, `drawSpeedLines`, `drawPoof`, `drawPuff`, `drawStars`, `drawDroplet`,
  `drawWobble`.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is a rough
  standing card (no lids, no FOLLOW board yet); Brainy and the scientist are labelled placeholder beans; sets / body / props draw grey boxes +
  labels (body already wires the screen spin, button, chandelier flames and the upright group); fx draws rough glyphs; ov_lens draws a rough
  working wipe. The first-pass cameras are rough: frame against the CONTRACT points.
- **References (READ-ONLY):** the stomach modules (src/videos/stomach: golden park, standing BEAN, FOLLOW + poof + loop, the plates, the
  wipe overlay), the rightear / blink / chills FINAL modules. Copy what you reuse INTO your sandbox under your own prefix.

## THE FLIP (how the upside-down world works; everyone must follow it)
- `flipAt(id, t)` (rad): shot 1 = PI (the hook park is upside down), shot 2 = 0, shot 3 = 0 -> PI over 341-372 (glide), shot 4 = 0 -> PI
  over 648-676. `camAt` adds it to the camera roll; `camBase` is the camera WITHOUT the roll (and without kicks).
- `flipAxis(id, t)` {o, u, a}: the camera position, its backward axis, the angle. `flipPt(id, t, p)` rotates a world point about that line;
  `flipRoll(id, t)` is the card-roll to add.
- **A rolled camera looking at flipped points == an un-rolled camera looking at the originals.** So: compute every upright thing's framing,
  pose and window crop UNFLIPPED (camB / camSamples-style helpers ignore the roll for exactly this reason) and only transform the final
  placement. Cast: `flipPlaces(places, i0, id, t)` (position -> flipPt, roll += flipRoll). Body / props: `uprightMatrix(id, t, origin, out)`
  (b's body.ts) on a root-level group with matrixAutoUpdate false. Fx: positions through flipPt (fx cards copy the camera quaternion so they
  stay screen-upright by themselves).
- **The PLACE (sets, room dressing, chandelier, window, shelves, clock, desk, seats, sky) is NEVER flipped**: it is what turns upside down.
- Lightfx: guards / glows near an upright thing use `flipPt(id, t, headAt(...))`.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| PARK (golden hour) | (0,0,0) | 1, 4 | grass; **BEAN** BEAN_L (0,0,.1) yaw .08, eye BEAN_EYE (.06,1.36,.3) (EYE_SCR .47/.46 in C1hook at 70: the wipe starts there); his **TURF TUFT** under his soles, radius TUFT_R .42 (upright); **TREE** TREE_C screen-left; **"?" PUFF** PUFF_C (.42,1.52,.2) r PUFF_R .13; sun PARK_SUN 278 / 6 |
| EYE (THE EYE CINEMA) | (1000,0,0) | 2 | x EY_X0 -2.4..EY_X1 2.4, z EY_BACK_Z -3.6..EY_FRONT_Z 3.0, ceiling EY_CEIL 3.4; **LENS WINDOW** LENSWIN_C (0,1.85,3) r .72 (LENSWIN_SCR .5/.4 in C2lens); **"LENS" plate** LENS_PLATE_C (0,.86,2.94) .9 x .34; **CURVED SCREEN** SCREEN_C (0,1.75,-3.3) 2.2 x 1.5, curve radius 4.0; **SEATS** rows z SEAT_ROWS (.3, 1.25), x ±SEAT_X 1.5, back height SEAT_H .85; **DESK** DESK_C (1,0,-1.65) 1.2 x .5, top .8; **FLIP BUTTON** FLIP_BTN_C (1.3,.85,-1.72) r .11; **"FLIP" plate** FLIP_PLATE_C (1,.5,-1.39) .62 x .24; **REELS** REELS_C; **BRAINY** BRAINY_L (1,0,-2.15), BRAINY_SC .8; key EYE_KEY 90 / 18 |
| STUDY | (2000,0,0) | 3 | x ±ST_X 3.2, z ST_BACK_Z -3..ST_FRONT_Z 6, ceiling ST_CEIL 3 (= 2 x FLIP_Y); **CHANDELIER** CHANDELIER_C (-.85,2.45,-1.7); **SCIENTIST** SCI_L (.2,0,-.8) (stroll to x -.05), SCI_SC 1; **GOGGLE PEDESTAL** GOGGLE_STAND_C (.72,0,-1.05) top 1.0 (upright); **TEA TABLE** TEA_TABLE_C (-.5,0,-1.2) top 1.0 (upright); **HAT STAND** HATSTAND_C (-.85,0,-.45) h 1.75 (upright); **CALENDAR EASEL** CAL_EASEL_C (1.28,0,-1.75), pad CAL_C (1.28,1.42,-1.72) .5 x .62 (upright); SCI_DESK_C, WINDOW_C, SHELF_C, BOOK_GAG_C, CLOCK_C (the room's: flipped with it); key STUDY_KEY 95 / 60 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-80 | park / golden (**world rolled PI**) | **C1hook STILL 0-64** -> the PUSH 64-80 (RIDE) -> C1in | THE HOOK: frame 0 = BEAN upright on his tuft, unbothered-confused, the "?" puff, the WHOLE park upside down, sun disc low in the flipped sky; glance up 22-44; **"Seriously." 55: deadpan nod 55-67**, puff pops 56-62; the push into his eye; **THE LENS WIPE grows 70-79**, full cover 79-82, **HARD CUT 80 under it** |
| 2 | 80-249 | eye / cinema | **C2lens STILL 80-90** -> THE TURN 90-110 (RIDE via C2turn) -> **C2screen STILL 110-142** -> glide 142-160 -> **C2desk STILL 160-249** | the wipe shrinks onto THE LENS WINDOW 82-88, **"LENS" settled ON 88**; the picture fades up 92-104; **"flips the picture" 110-123: the picture spins upside down, settled ON 123**; Brainy watches proudly; **"your brain" 147-162: Brainy's hello wave**; **"quietly" 164-180: sneaky**; **THE FLIP SLAP ON 182** (button click + glow), the picture spins upright 182-192, **settled ON 194 ("back")**; ta-da 195-214; THE PAUSE 206-249: proud lean-back -> HARD CUT |
| 3 | 249-586 | study / **dusk -> lamplit 249-257** (**world rolls 0 -> PI 341-372**) | **C3study STILL 249-381** -> glide -> **C3wobble STILL 400-450** -> glide -> **C3adapt STILL 470-528** -> PUSH-IN 528-546 -> **C3meme STILL 546-586** | **"Now" 249: THE CHANDELIER FLARES ON**; "scientist" 290-310: proud lapels; the goggle grab 310-318, **ON his face, settled ON 324 ("glasses")**; **THE ROLL 341-372** (the room upside down round him, settled before "upside down" 370); dizzy; wobble 384-404, **BONK ON 392**; **calendar DAY 1 -> 8 404-416, "DAY 8" ON 417**; THE TEA MISS 420-448; adapts 450-500: stroll 466-494, wave 497-506, newspaper 506-544; **THE MEME "THE TOTALLY-NORMAL SIP" 547-586** -> HARD CUT |
| 4 | 586-679 | park / golden (**world rolls 0 -> PI 648-676**) | **C4follow STILL 586-640** -> glide 640-662 -> **C1hook STILL 662-679** | the park the right way up; **FOLLOW 586-592** (right fist, board screen-left), grin + nod 602-618, blinks 612 / 630, sun disc beside him; **POOF 636-644**; the glide back + THE ROLL back; he looks round puzzled (650-670), the "hm" face returns 656-672, the "?" puff returns 664-672 = frame 0 (THE LOOP) |

## Beat list (frame per key word; story.ts BEAT / WF)
your 0, eyes 8, see 14, everything 20, **upside 30**, **down 40**, **seriously 55**, the 83, **lens 88**, in 95, your2 98, eye 103,
**flips 110**, the2 119, **picture 123**, your3 147, **brain 153**, just 161, **quietly 167**, **flips2 182**, it 191, **back 194**,
(pause 206-249), **now 249**, the3 255, weird 258, part 266, a 290, **scientist 294**, once 310, wore 317, **glasses 324**, that 336,
**turned 341**, the4 349, **whole 353**, world 361, **upside2 370**, **down2 380**, for 410, **days 417**, and 450, after 456, a2 465,
while 467, his 497, brain2 503, made 511, the5 517, upsidedown 521, world2 539, **feel 547**, **normal 554**, **follow 586**, for2 598,
more 604, weird2 611, body 620, facts 628 (ends 643).

## Key reads (at phone size; check in the named cameras)
- **C1hook (0-64, 662-679):** BEAN big + FULLY in frame (head to sneakers + tuft), face + "?" puff BELOW .34 under the three-line hook; the
  park clearly UPSIDE DOWN (lawn + tree hanging at the top, sky + sun disc at the bottom); his eye at EYE_SCR at 70.
- **C2lens (80-90):** THE LENS WINDOW's ring at LENSWIN_SCR (the wipe lands on it), the golden park glowing through it, "LENS" >= 6 % ON 88.
- **C2screen (110-142):** THE CURVED SCREEN whole: the picture's spin + upside-down park readable ON 123; Brainy at his desk.
- **C2desk (160-249):** Brainy waist-up (desk hides his lower body), THE FLIP BUTTON + "FLIP" >= 6 % ON 182, the screen behind him (spin back,
  upright ON 194).
- **C3study (249-381):** the scientist full figure, THE CHANDELIER in frame ON 249 (cause + effect), the goggle pedestal (screen-right), the
  tea table + hat stand (screen-left); the goggles ON his face ON 324; THE ROLL reads as the ROOM turning (he stays upright, soles on the
  ceiling).
- **C3wobble (400-450):** him + hat stand (BONK ON 392 is before the land: keep it readable in the glide end or move the land; cam pass) +
  tea table + THE CALENDAR ("DAY 8" >= 6 % ON 417).
- **C3adapt (470-528):** full figure strolling / waving / reading, the upside-down room round him.
- **C3meme (546-586):** him waist-up big, face square to the lens, the cup + saucer at his chest, the sip from below; the book gag far behind.
- **C4follow (586-640):** BEAN waist-up, FOLLOW >= 6 % screen-left (never cropped), **THE SUN DISC in frame** (clear of faces, the board, the
  watermark corner).

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, FPS, MIX_SAMPLES, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, XFADE, shotAt, shotStart, inHook / inPlace / inEye /
  inStudy (+ compat helpers), HOOK_* consts, CAP_OFF, PAUSE, BEAT, LOOP_N / CYC_P / BEAT_P / BPM, cyc / cycSin / beatPh / k1 / wob / settleAt
  / popOut / lidEnv and the other kit helpers.
  - **THE FLIP:** **flipAt(id, t)**, **flipAxis(id, t)** {o, u, a}, **flipPt(id, t, p)**, **flipRoll(id, t)**.
  - **blinkAt(t)** (BLINKS [612, 630]); **brainyBlinkAt(t)** (BRAINY_BLINKS [100, 138, 228]); **sciBlinkAt(t)** (SCI_BLINKS [270, 306,
    460, 488, 530]); **hookAt** {confused, glance, deadpan, nod}; **puffAt** {on, bob}; **lensAt(f)** {on, grow, shrink, cover, x0, y0, x1,
    y1} (THE LENS WIPE); **screenAt** {on, rot, glow} + **screenFlipAt(id, t)** (= rot); **buttonAt** {press, glow}; **brainyAt** {look,
    watch, wave, sneak, press, taDa, proud, relax}; **lampAt** {flare, flutter}; **adaptAt(id, t)** (0..1); **sciAt** {x, walk, look, proud,
    reach, goggles (0 cushion / 1 hands / 2 face), dizzy, wobble, bump, cup, teapot, pour, miss, wave, paper, read, smile}; **hatStandAt**
    {wobble}; **daysAt** {day, next, flip} (DAY_FLIPS 404..416 step 2); **roomAt** {pendulum, book}; **memeAt** {on, look, sip, nod, smile,
    brow}; **endAt** {sign, grin, nod, poof, look, confused}.
  - Anchors (UNFLIPPED world points): **beanSoles**, **puffPt()**, **brainySoles**, **flipBtnPt()**, **screenPt()**, **lensWinPt()**,
    **sciSoles**, **gogglePt()**, **teaPt()**, **hatStandPt()**, **calPt()**.
  - Every BEAN_* / TUFT_R / TREE_C / PUFF_* / EYE_SCR / PARK_SUN_* / EY_* / LENSWIN_* / LENS_PLATE_* / SCREEN_* / SEAT_* / DESK_* /
    FLIP_BTN_* / FLIP_PLATE_* / REELS_C / BRAINY_* / EYE_KEY_* / ST_* / FLIP_Y / CHANDELIER_C / SCI_* / GOGGLE_STAND_* / TEA_TABLE_* /
    HATSTAND_* / CAL_* / SCI_DESK_C / WINDOW_C / SHELF_C / BOOK_GAG_C / CLOCK_C / STUDY_KEY_* constant. **UD_PAL**, camAt / camBase / dofAt /
    CAMS / RIDE / KICKS ([182, .0006], [324, .0005], [392, .0006]).
- **glyph.ts (lead):** see above. **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets, PARKD, EYED, STUDYD, worldSun, rigAt. **sets_layout.ts (a):** PARKD, EYED, STUDYD, worldSun, duskAt, rigAt,
  sunTravel, inWatermarkOf, inWatermark (1/4), inWatermarkEye (2), inWatermarkStudy (3). **sets_park.ts / sets_eye.ts / sets_study.ts (a):**
  ParkShell, EyeShell, StudyShell.
- **looks.ts (a):** LOOKS (golden, cinema, dusk, lamplit), LookDef, SunKey ("park" | "eye" | "study"), sunKeyOf, SUN_BEARING, SUN_EL.
  **lightfx.ts (a):** LightFx, fkAt, FK {haze, halo, rim, motes, beams, practicals, lens, lamp, dusk, pools}. **lightfx_place.ts (a):**
  ParkFx, EyeFx, StudyFx.
- **body.ts (b):** Body, **screenBodyAt** (the screen plane + picture rot), **buttonBodyAt** (dome press / glow), **lampBodyAt** (chandelier
  flames), **uprightMatrix(id, t, origin, out)** (THE FLIP for b's upright things).
- **props.ts (b):** Props (park tuft + eye seats + study dressing). **ov_lens.tsx (b):** **LensWipe** (wired by the lead in Upside.tsx under
  the hook).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "brainy" | "sci"), **flipPlaces(places, i0, id, t)**, safeTurn(A, dir,
  keepIndex), headAt(id, t, who), noseAt, eyesAt, mouthAt, handAt(id, t, side, who), headScr, **signAt** (FOLLOW in 4, screen-left). All
  points UNFLIPPED. **cast_ud_chars.ts (c):** udChars, udCharHead, udHandAt, UdWho.
- **fx.ts (c):** fxAt (the "?" puff + its pop, the FLIP click ticks + button sparkles, the ta-da sparkles, the wobble marks, the bonk stars,
  the tea droplets, the poof).

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"YOUR EYES SEE / UPSIDE / DOWN" (hook, lead), "LENS" (plate under the lens window, b), "FLIP" (desk-front plate, b), "DAY 1" .. "DAY 8"
(calendar pages, b), "?" (puff, c), "FOLLOW" (c), the captions (lead). No words on the screen picture, the newspaper (grey squiggles only),
the books, the clock (no numerals), the reels, the dials or any park item. No name, date or caption for the scientist.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| golden | 1, 4 | the park at golden hour: low sun 278 / 6, warm rims, long shadows, blue shade, warm haze + motes; THE SUN DISC (frame 0: in the flipped sky below BEAN; C4follow beside him); == the hook (THE LOOP) |
| cinema | 2 | THE EYE CINEMA: warm golden glow through THE LENS WINDOW (feathered, no shaft), the screen's soft bounce, warm velvet + brass, shell sconces; faces warm + readable |
| dusk | 3 at 249 only (ramps out by 257) | THE STUDY before the lamp: cool readable blue dusk through the window, the chandelier's pilot a tiny blue flame; never black |
| lamplit | 3 from 249-257 | THE GAS CHANDELIER flared: warm sepia key from above (95 / 60), soft amber pools, cosy wood + green wallpaper; the window still dusk-violet outside |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/ud_<name>/videos/upside/` (with videos/bridge and videos/common; entry
`src/sandboxes/ud_<name>/index.tsx`). Sandboxes: **ud_sets, ud_interior, ud_cast.** The merge base is **/home/user/lookmatch/upside_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_ud*` / `lightfx_ud*`, `body_ud*` / `props_ud*` / `ov_*`,
  `cast_ud*` / `fx_ud*`).
- Do NOT edit story.ts, world.ts, Upside.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state
  value story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/upside (the lead's), src/videos/{stomach,babymem} or any other short (copy what you reuse INTO your sandbox), any
  other sandbox (**never src/sandboxes/sm_* or bm_***), or src/Root.tsx. **Never pkill chrome.**
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.** Disk is tight (every bundle
  copies public/, ~1.3 GB): delete your stills + any `remotion-webpack-bundle-*` YOU created (point REMOTION_TMP at your own dir; never
  delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | ud_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_park**, **sets_eye**, **sets_study** (placeholders), sets_ph, sets_kit, ... + new sets_ud*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_ud*) |
| b INTERIOR / PROPS + overlays | ud_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_ud* / props_ud*), `ov_*.tsx` (**ov_lens.tsx**) |
| c CAST + FX | ud_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_ud_chars** (placeholder) + new cast_ud*), `fx.ts`, `fx_*.ts` (+ new fx_ud*) |
| lead | (src/videos/upside) | `story.ts`, `world.ts`, `Upside.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, sign, plate and held item has exactly ONE owner)
| prop / element | owner | notes |
|---|---|---|
| park ground, grass, the big shade tree (TREE_C), far trees, hills, little far town, sky, sun disc, clouds, a drifting leaf | a | sets_park (NOT flipped: it is what hangs upside down) |
| eye cinema shell: walls, floor + red runner, ceiling, velvet curtains + gold trim, shell sconces (fixtures), the lens window's wall opening | a | sets_eye |
| study shell: walls (green-striped wallpaper + wood panels), floor, ceiling + cornice, the tall WINDOW (frame + dusk view: violet sky, far rooftops), built-in bookshelves (the shelf structure + rows of books), skirting, the rug | a | sets_study (NOT flipped) |
| all light: sun halo, haze, motes, rims, the lens window's feathered glow + motes, the screen's bounce, sconce glows, the chandelier's BLOOM + light pools, the dusk tint | a | lightfx |
| BEAN's round TURF TUFT (upright) | b | props (uprightMatrix) |
| park dressing (daisies, a bench far off, a lamp-post-free lawn: nothing near BEAN) | b | props (NOT flipped) |
| THE LENS WINDOW's brass ring + glass + the park glowing in it | b | body |
| "LENS" plate (on two brackets under the window) | b | body (settleAt 88) |
| THE CURVED SCREEN + frame + THE PICTURE (the park, spinning: screenAt.rot) + its glow | b | body (screenBodyAt) |
| the two rows of plush cinema seats | b | props |
| Brainy's CONTROL DESK + dials + THE BIG FLIP BUTTON (dome, press, glow) + "FLIP" desk-front plate + the twin-reel machine | b | body (buttonBodyAt) |
| THE GAS CHANDELIER fixture + glass shades + flames (emissive by lampAt) | b | body (lampBodyAt); its bloom is a's |
| THE GOGGLE PEDESTAL + velvet cushion (upright) + THE GOGGLES while RESTING on it (until 316) | b | body (uprightMatrix; gogglePt) |
| THE TEA TABLE (upright) + the teapot / newspaper while RESTING on it | b | body (uprightMatrix; teaPt) |
| THE HAT STAND + the BOWLER on its hook (upright; wobbles after 392; the bowler never falls) | b | body (hatStandAt) |
| THE CALENDAR EASEL + tear-off pad "DAY 1".."DAY 8" + curling / fluttering pages (upright) | b | body (daysAt) |
| study dressing: the big desk, globe, orrery, books on the desk, wall clock + pendulum (no numerals), THE SLIDING BOOK gag, armchair, potted fern, a landscape painting | b | props (NOT flipped; roomAt) |
| THE LENS WIPE overlay | b | ov_lens.tsx (lensAt) |
| BEAN (+ hoodie, jeans, sneakers) + the FOLLOW sign + pole | c | cast (signAt; flipPlaces) |
| BRAINY (+ cap, waistcoat) | c | cast_ud_chars |
| THE SCIENTIST (+ moustache, waistcoat, bowtie) + THE GOGGLES from the grab (316) on, the CUP + SAUCER, the TEAPOT while held (420-446), the NEWSPAPER while held (506-544) | c | cast_ud_chars (flipPlaces) |
| the "?" puff + pop, FLIP click ticks, button + ta-da sparkles, wobble marks, bonk stars, tea droplets, the poof | c | fx (positions via flipPt) |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox ud_sets)
The sets_park / sets_eye / sets_study / sets_layout / looks / lightfx / lightfx_place headers are the spec.
- **THE PARK:** a warm cartoon park at golden hour, built to read BOTH ways up: soft rolling lawn, the big round tree screen-left, far trees +
  hills + a little town, THE SUN DISC low at bearing 278 (framable in C1hook BELOW BEAN once rolled, and in C4follow), a few soft clouds.
  Shot 1 is seen through a camera rolled 180 deg: what is "sky above" is at the bottom of frame 0. Keep soft sky behind the hook band.
- **THE EYE CINEMA:** a cosy cartoon camera-obscura cinema (CLOSED room): velvet + brass, curtains framing the screen, a red runner, shell
  sconces. Leave the lens window opening, the screen rect and the desk spot for b. NEVER anatomical (no veins, no pink fleshy walls).
- **THE STUDY:** 1890s gentleman-scientist's study (CLOSED room, ceiling included: it is the top of frame before THE ROLL and the bottom after
  it). Green-striped wallpaper, wood panels, shelves, the tall dusk window, a rug. Watermark corner clean both ways up.
- **Lightfx:** park halo + haze + motes + rims; the lens window glow (feathered, no shaft); sconces; the chandelier flare (matching lampAt +
  LOOK_RAMPS 249-257). Never a veil over a face or a label. Check the watermark corner in every camera, glides and THE ROLL too.

### b. INTERIOR / PROPS + overlays (sandbox ud_interior)
The body.ts / props.ts / ov_lens.tsx headers are the spec. The gag machines are yours: the lens window + "LENS", THE SCREEN + its spinning
picture, the desk + THE FLIP BUTTON + "FLIP" + reels, the chandelier, the goggle pedestal (+ resting goggles), the tea table, the hat stand +
bowler (the bonk wobble), the calendar (DAY 1..8, "DAY 8" settled ON 417), BEAN's turf tuft, the seats, the study dressing (clock +
pendulum, the sliding book); THE LENS WIPE. Every UPRIGHT item uses `uprightMatrix`; the room's own things never do.

### c. CAST + FX (sandbox ud_cast)
The cast.ts / cast_ud_chars.ts / fx.ts headers are the spec.
- **BEAN** (long-sleeved teal hoodie, navy jeans, white sneakers) WITH CARTOON LIDS (blinkAt): unbothered-confused + glance + deadpan nod
  (shot 1), FOLLOW (right fist, board screen-left), grin + nod, the POOF, puzzled look round, back to frame 0 = THE LOOP. **Rebuild the rough
  standing card.** Upright via flipPlaces.
- **BRAINY** (chubby round pink bean, never a tall capsule; brain-fold squiggles under a red usher cap; red waistcoat, cream sleeves) behind
  his desk: watch, wave, sneak, FLIP SLAP ON 182 (flat palm DOWN on flipBtnPt), ta-da, relax.
- **THE SCIENTIST** (generic 1890s bean: moustache, side hair, tweed waistcoat, white shirt with sleeve garters, red bowtie) + CHUNKY ROUND
  BRASS GOGGLES (no tubes) + cup/saucer, teapot, newspaper: proud, goggles on (hands at the sides of the head), dizzy, wobble + bonk, the tea
  miss, adapt, stroll, wave, read, THE MEME. Upright via flipPlaces.
- **FX:** see fx.ts. Never over eyes, never in the hook band 0-74 above .34, never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN FULLY in frame AND his face + puff below .34; the flipped park reads instantly; his eye at EYE_SCR at 70.
- **THE TURN 90-110** in a 4.8 m room: the camera must not clip the seats or the desk.
- **THE ROLL 341-372:** camera position holds; LEVEL keys at FLIP_Y; the watermark corner sweeps across the room.
- **The bonk 392** lands before C3wobble (400): decide whether C3study holds longer.
- **THE SUN DISC:** C1hook (in the flipped sky) and C4follow, clear of faces, FOLLOW, labels and the watermark corner.
- **The loop glide 640-662 + THE ROLL back 648-676** and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/upside-short/audio/mix.wav, muxed by out/runupside.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/stomach-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/upside-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction (synth tones /
  noise only), no OS / app notification sound, no recognisable melody of any real song, jingle, ad, cartoon, film score or music-hall
  standard**. ORIGINAL melodies + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 679, DUR 22.633 s, N = 1086400 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1086400` and `abs(DUR - 679/30) < 1e-6`
  - **CUTS = [0, 80, 249, 586, 679]**; cues keyed off this brief, story.ts BEAT / BLINKS / hookAt / puffAt / lensAt / screenAt / buttonAt /
    brainyAt / lampAt / sciAt / hatStandAt / DAY_FLIPS / daysAt / roomAt / memeAt / endAt / flipAt, and the beat grid below. Frame f =
    sample `f * 1600`.
- Voice = ../voice/voice.wav (21.61 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in it
  ("back." ends ~206, "Now" 249).

**Output and checks:**
- Write **mix.wav: exactly 1086400 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1086400).

**THE SCORE: a playful ORIGINAL bouncy PIZZICATO score in a MAJOR key** at **84.83 BPM** (story BPM; BEAT_P 21.219 frames; **exactly 32
beats per 679-frame loop: beat b at b x 33950 samples**, so the loop is sample-exact; frame 0 = a downbeat). Instruments: pizzicato strings
(lead), plucky bass, glockenspiel / celesta sparkle, a little bassoon, light woodblock + brushed snare; an ORIGINAL cheeky "topsy-turvy"
motif (a phrase that literally turns over: the second half is the first half's melodic INVERSION).
- **Shot 1 (0-80):** the pizz motif, light and curious, a slightly wobbly vibrato on the held notes (the world is upside down), sucked into
  the lens whoosh 70-80.
- **Shot 2 (80-249):** THE EYE CINEMA: the motif fuller (pizz + bassoon + celesta), a little "cinema organ" pad colour; a downward-tumbling
  pizz run on "flips the picture" 110-120; a sneaky tiptoe staccato figure on "quietly" 164-180; a cymbal-less "spin" glissando up 182-192
  into the ta-da 194; THE PAUSE 206-249 thins to pizz + reels ticking.
- **Shot 3 from 249: turns into a WARM OLD-TIMEY MUSIC-HALL WALTZ** (3/4 feel laid over the same beat grid: oom-pah-pah on tuba / bass +
  upright-piano chords + a warm clarinet / violin melody, ORIGINAL), entering on the gas-lamp whoomph 249; THE ROLL 341-380: the waltz
  WOBBLES (a slow pitch bend down and back, wow-and-flutter, while the long whoosh rises); dizzy section a little tipsy-free off-kilter
  rubato (no drunk cues); "after a while" 450+ it settles, steady and confident; THE MEME 547-586: everything drops to a single sustained
  piano chord + the teacup clinks, then the sting.
- **Shot 4 (586-679):** back to the bouncy pizz motif in major, fuller, then 648-678 the wobble returns as the world rolls, building into
  frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit, peak in the first 40 ms: a tight low thump
+ a cartoon "upside-down" sting (a quick pizz stab + a short reversed-sounding swell that flips pitch at the end). It is ALSO the loop
landing: 662-678 builds into it.

**THE AMBIENCE (stem_amb):** THE PARK (1, 4): golden-hour park: soft breeze, leaves rustling (filtered noise), synthesized tone-based BIRD
chirps (never a sample), loop-safe at 0 / 679. THE EYE CINEMA (2): a soft PROJECTOR WHIRR (a gentle mechanical purr + faint sprocket ticks)
under a warm small-room tone. THE STUDY (3): a quiet room tone, a soft CLOCK TICK (following roomAt.pendulum: one tick per swing), the gas
chandelier's faint hiss (from 249).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- your eyes see everything upside down, seriously
- the lens in your eye flips the picture, your brain just quietly flips it back
- now the weird part, a scientist once wore glasses that turned the whole world upside down, for days, and after a while his brain made the
  upside-down world feel normal, follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (80 is covered by the lens whoosh; 249 is the whoomph; 586 is a
hard stop after the meme sting). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-63** | **THE HIT on frame 0** + park birds + breeze + the pizz motif (wobbly vibrato); **the world is flipped: a short RECORD-SCRATCH / tape-WOBBLE gesture ON 0 under the hit** (synthesized: a pitch-bent noise scrub, not a sample); the glance up 22-44 (a curious little rising pizz "hm?"); "down" 40 (a pizz punch with the hook pulse); **"Seriously." 55: a deadpan woodblock tap on the nod**; the "?" puff pops 56-62 (a soft "pip") |
| **64-87** | the push into the eye 64-80 (an accelerating airy whoosh); **THE LENS WIPE 70-82: a glassy "shwoom" swell + a soft "plink" of glass at full cover**; HARD CUT 80 under it; the disc shrinks onto the lens window 82-88 (a reverse glass shimmer) |
| **88-109** | **"LENS" ON 88: a small brass "ding"**; **THE EYE CINEMA's PROJECTOR WHIRR starts** (amb) + the picture fades up 92-104 (a warm rising hum); the turn 90-110 (soft whoosh) |
| **110-146** | **"flips the picture" 110-120: a RECORD-SCRATCH + WOBBLE "spin" (pitch dives as the picture turns), settled ON 123 with a comic low "bwomp"**; Brainy watches (two proud pizz notes) |
| **147-181** | **"your brain" 147-162: Brainy's hello wave (a cheery celesta twinkle)**; **"quietly" 164-180: tiptoe pizz staccato + tiny creaky-floor synth ticks**; the wind-up 177-181 (a short riser) |
| **182-205** | **THE FLIP ON 182: a BIG CHUNKY BUTTON CLICK (a deep plastic "KA-CHUNK") + a SPIN-WHOOSH 182-192 as the picture turns upright (a rising rotary whoosh with a ratchet whirr)** + a small camera kick; **"back" 194: a bright TA-DA CHIME (an original 3-note glock + celesta arpeggio)**; the ta-da 195-214 (sparkle twinkles) |
| **206-248** | THE PAUSE: projector whirr + reel ticks + the thinned pizz; Brainy's satisfied lean-back (a soft contented bassoon note 222) |
| **249-289** | HARD CUT: **"Now" 249: the GAS-LAMP WHOOMPH (a warm, soft, airy ignition "fwoomph" + a low glow swell) -> the music-hall WALTZ enters**; study room tone + clock tick + gas hiss |
| **290-340** | **"scientist" 294: a proud little waltz flourish**; the goggle grab 310-318 (a soft cloth lift + brass rattle); **"glasses" 324: the GOGGLES CLANK (a chunky brass "clonk-clink") + a small camera kick** |
| **341-380** | **THE ROLL: a LONG RISING "UPSIDE-DOWN" WHOOSH 341-380** (a slow rotary swell that climbs through the roll, a doppler-ish turn at the halfway point ~356, landing with a soft "whump" ~372-376) while the waltz wobbles (pitch bend) |
| **381-409** | dizzy: a woozy slide-whistle-style synth wobble (wobble marks); **the BONK ON 392: a COMIC BONK (a hollow wooden "bonk" + a springy wobble "boing-oing" as the hat stand rocks) + a twinkly star-ring tinkle 392-404** + a small camera kick |
| **404-449** | **CALENDAR FLIPS 404-416 (a papery "fwip" on each page frame: 404, 406, ... 416, the last with a crisp "tear")**; "days" 417 (a waltz chord hit); **THE TEA MISS 420-448: TEACUP CLINKS (china "tink" as cup meets saucer 418-422), the pour (a soft trickle-free "glug-less" bubbly pour tone 428-440) + round droplet "plip-plip-plip" into the saucer 432-446** |
| **450-546** | "after a while": the waltz steadies, confident; the stroll (light footstep ticks on the beat 466-494); the wave (a celesta twinkle 499); the newspaper (a crisp paper rustle 506-512, a page turn ~525, folded 540-544); the push-in 528-546 (soft whoosh) |
| **547-585** | **THE MEME "THE TOTALLY-NORMAL SIP": the music drops to one sustained warm piano chord; teacup CLINK as the cup lifts off the saucer 550, a tiny polite "slurp-free" sip tone 558-566 (a soft synth "sip" blip, NOT a voice), CLINK back on the saucer 572; the slow nod 572-584 (a single soft woodblock); the book slides + lands softly far behind 556-572 (a muffled "thup")**; **585: a RECORD STOP (a tape-stop pitch dive) / comic sting into the hard cut** |
| **586-635** | HARD CUT: the park (birds + breeze) + the bouncy pizz motif back; **"follow" 586: the FOLLOW sign "bloop" + a bright proud sting**; grin + nod 602-618 (two woodblock taps); blinks silent |
| **636-678** | **the POOF 636-644 (two soft "pff" puffs)**; the glide back 640-662 (soft whoosh); **THE ROLL BACK 648-676: a shorter rising upside-down whoosh + a record-scratch wobble as the world turns over**; the "?" puff returns 664-672 (a soft "bloop") + **BUILD INTO frame 0's HIT (662-678: a short riser) = THE LOOP** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (80 under the lens wipe, 249,
  586).
- **No black frames:** THE STUDY's dusk is a readable blue; the lens wipe is warm glass, never a dead frame.
- **THE PAUSE (206-249):** THE EYE CINEMA keeps moving (reels spin, the picture glows, Brainy relaxes, blinks).
- **THE LOOP 678 -> 0:** every module draws as a function of the global frame (hookAt / endAt / blinkAt / puffAt / flipAt). Frame 678 + 1
  == frame 0. Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 84.875 frames; 32 beats of BEAT_P 21.219).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces stay below the hook text 0-74.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or a sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big, animated or FLIPPED meshes (the counter-rotation moves them far from their bounding spheres); textures <=
  2048; canvases redraw only when their content changes (cache plate / sign / glyph / calendar textures per text + step). tsconfig lib is
  es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.ud.json 2>&1 | grep "sandboxes/ud_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4; never pkill chrome):
  `cd /home/user/remotion-demo && mkdir -p /home/user/remotion-tmp/ud_<name> && REMOTION_TMP=/home/user/remotion-tmp/ud_<name> TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/ud_<name>/index.tsx COMP=UpsideShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/upside/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-74 (`noHook` only to inspect what is under it); `noOverlays` hides the lens wipe.
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll]}}'`, local to the
    shot's place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need and the bundle dirs inside YOUR /home/user/remotion-tmp/ud_<name> (the disk is tight). Never
    delete anything else in /home/user/remotion-tmp or /tmp/remotion*.
- **Check frames:**
  - hook + upside-down park: 0, 1, 22, 30, 40, 55, 60, 64, 70, 74, 79
  - eye cinema: 80, 84, 88, 95, 100, 104, 110, 115, 120, 123, 142, 150, 160, 167, 175, 180, 182, 186, 190, 194, 200, 210, 230, 248
  - study: 249, 251, 254, 257, 294, 305, 312, 316, 320, 324, 330, 341, 350, 356, 365, 372, 380, 390, 392, 396, 404, 410, 417, 425, 432, 440,
    450, 470, 480, 500, 515, 530, 546, 550, 556, 562, 566, 572, 578, 585
  - follow + loop: 586, 590, 600, 610, 620, 636, 640, 644, 650, 656, 662, 668, 672, 676, 678 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
