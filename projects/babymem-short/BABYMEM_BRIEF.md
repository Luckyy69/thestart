# "Baby Memory" (YOU FORGOT BEING A BABY: try to remember being a baby: you can't, nobody can; most people's first memory is from around age three. But babies DO make memories, lots of them. THE TWIST: scientists think your baby brain grew new brain cells so fast that they rewired the memory center and wiped the old files): build brief (shared by all agents)

Comp **BabyMemShort** (src/videos/babymem, BabyMem.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 718
frames = 23.93 s**, mix **exactly 1148800 samples @ 48 kHz**. Voice /home/user/babymem-short/voice/{voice.wav, words.json} (22.91 s, 58
words, the 0.8 s pause already in it before "Now"; "facts." ends frame 683; IGNORE any *_raw files). Output
/home/user/babymem-short/baby_memory_2k.mp4 via **out/runbabymem.sh** (chunks out/chunks_babymem, seams on the cuts 0 / 151 / 242 / 360 /
598 / 718; 360 sits under THE CLOUD WIPE's full cover and may be dropped from STARTS).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Stomach Eats Itself" (STOMACH_BRIEF.md): the same kit, pipeline, sandboxes and rules.
**Other agents are working on other shorts: never touch src/videos/stomach, src/sandboxes/sm_* (or any other short / sandbox), and never
pkill chrome.**

## THE CHANNEL UPDATE (fourteenth use, after "Stomach Eats Itself")
1. **HOOK TEXT (lead-owned, DONE, wired in BabyMem.tsx exactly like stomach): "YOU FORGOT / BEING A / BABY"** ("BABY" yellow), THREE lines,
   `HOOK_SIZE 140`, `HOOK_WORD_GAP 0.2` em ("YOU FORGOT" ~913 px: inside 0.92 x 1080). **Fully visible ON FRAME 0** (punch-in, never a
   fade-in), a pulse ON "baby" 34 (HOOK_PULSE), gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .345**.
   **Everyone: nothing important under it 0-75**: BEAN's face, the polaroid, the "HUH?" palm and THE "?" PUFF below **HOOK_CLEAR_Y .37** in
   C1hook. No face, sun or label behind the letters. Captions are off 0-40 (CAP_OFF; they start with "You" 72).
2. **LENGTH 23.9 s**, 5 shots, 4 hard cuts (151, 242, 360 under the cloud wipe, 598), a gag on every key word. The pause (316-371) is the
   only breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.** Every arm turn through edge-on uses
  cast.ts **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`.
- **Hand vocabulary:** OPEN; **the "HUH?" PALM** (BEAN's RIGHT hand open, palm UP, at CHEST height, screen-left: the confusion); GRIP (BEAN's
  BABY POLAROID in his LEFT hand at chest height; the shrug row's polaroids at SHOULDER height on 109; the FOLLOW pole at CHEST height; baby
  BEAN's RATTLE at his chest); SHRUG (open palms up at SHOULDER height); CLAP (baby, at his chest); WAVE (photo-baby, at shoulder height);
  CHEER (the workers, open palms up at shoulder height); REST. Nothing else.
- **THE BABY RULES (this short's special risk):** baby BEAN is ALWAYS in his FULL one-piece ROMPER (long sleeves, covered legs + feet,
  pastel mint with a duck patch), a single hair curl, a rattle (round head, short chunky grip, at his CHEST; never a bottle). He is ALWAYS
  SITTING on the PLAYMAT (or inside a photo). **Never unclothed, no diapers, no bath, no feeding, no crying (no cry sounds either). No adult
  touches or holds him in this short.**
- **No brain anatomy.** THE MEMORY LIBRARY is a cosy round library room reached through the baby's DREAM BUBBLE (THE CLOUD WIPE), never by
  zooming into a head. **BRAIN CELLS = cute glowing STAR / SPROUT pops** (round pops, never strands, never connecting lines, never
  neuron "tentacles"). **MEMORY FILES = colourful FOLDERS + POLAROIDS. WIPING = the cute squeegee bot sweeping polaroids BLANK white**:
  never shredding, never fire, never tearing.
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES (BEAN's mustard cardigan cuffs, the row's long sleeves, the romper's sleeves, the workers' sleeves). **No
    bare sleeve TUBES, no long tan arm curves, no blocky wrists:** clamp every IK reach (0.7 x upper arm <= forearm <= 1.0 x upper arm).
    Out of reach -> TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps**
    (the baby's hands stay at his chest).
  - **NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height:** the FOLLOW pole + the rattle at chest height; the
    workers' TOOL BELT is a band at the CHEST; no levers, handles, magnifiers, telescopes, wands; the lamps, cabinet, shelves and bot run by
    themselves. The bot's squeegee blade is held flat at ITS FACE height.
  - **No tube-, worm-, cable-, ribbon-like fx.** The fog is soft round puffs; confetti is round dots; speed lines are short + straight;
    the cloud wipe is round lobes. No lamp cables (the work lamps are battery lamps on tripods).
  - **No tongue anywhere** (open mouths are dark plum with NO pink lower fill: BEAN's "o", the baby's yawn + giggle, the puppy). **No
    nose-picking.**
- **Eyes stay CUTE CARTOON EYES** (never bloodshot, veiny, pin-pupil or realistic; simple lids with a few lashes; no eyeball close-ups;
  BEAN's squint = knitted brows + lower lids up a touch, still round, never sleepy half-lids; the baby's doze = soft happy closed arcs).
- **NEVER stage a character directly behind another's hips** (the shrug row stands side by side, spaced; the workers spaced on WORKER_SPOTS).
- **Arms never cross faces.** The polaroid at chest height (never raised over the face); the shrug polaroids at shoulder height beside the
  heads; FOLLOW screen-left beside his head.
- **Faces are never cropped** (every camera, every glide).
- Generic people only. No logos, brands, real people, real camera / photo brands, real app / platform UI. Spelling exactly as in the text
  list below.

## THE FACT (everyone must understand it)
Adults' earliest memories date from about age 3 (childhood amnesia). Babies DO form memories (lasting days to weeks), but scientists think
the baby brain makes new neurons so fast (hippocampal neurogenesis) that the memory circuits get remodelled and the old memories become
unreachable. Framed as "scientists think" (Akers et al. 2014, shown in infant mice). We SHOW it as: a foggy memory lane where the signs
before AGE 3 are lost in fog; a nursery where every happy moment files a polaroid; a library where tiny workers pop new star-cells, the
shelves slide around and a squeegee bot wipes the old polaroids blank.

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("Try to remember being a baby. You can't. Nobody can."), ONE explanation ("Most people's first memory is
   from around age three. But babies do make memories. Lots of them."), ONE twist ("Now the weird part. Scientists think your baby brain grew
   new brain cells so fast, they rewired the memory center and wiped the old files."), follow.
2. **CAMERA:** 4 hard cuts (151, 242, 360, 598) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **baby 34, can't 77, Nobody 109, first memory 168-177, age three 204-210, make memories 265-272, Lots of them 297-308, Now 371, new
     brain cells 469-483, so fast 491-497, rewired 528, memory center 545-554, wiped the old files 581-598, Follow 632.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character. First pass: C1hook STILL 0-84 -> C1row (84-104);
     C2fog STILL 151-180 -> C2age3 (180-200); C3mat STILL 242-322 -> the PUSH (RIDE) 322-360 into the dream bubble (C3in, under the cloud
     wipe); C4lib STILL 360-500 -> C4center (500-518); C5photo STILL 598-680 -> C1hook (680-704).
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Garden "golden" (1 + 5 = THE LOOP):** the LOW sun from the back-right (GARDEN_SUN 282 / 6): warm rims, long shadows across the lawn
     toward camera-left, blue shade, warm haze + motes. **THE SUN DISC in frame in at least one camera** (C5photo; also C2age3 in the lane;
     never in the watermark corner, behind the hook letters, a face, a label or a bubble).
   - **Lane "lane" (2):** golden hour, the sun LOW AHEAD down the path (LANE_SUN 288 / 7), a soft white FOG BANK (soft round puffs, never a
     flat grey wall) swallowing AGE 0-2, AGE 3 in clear warm sun; the fog parts + glows 168-177.
   - **Nursery "nursery" (3):** warm late-afternoon sun through the back-wall window (feathered sun patches on the floor + playmat, never hard
     shafts), cool blue shade, the window shows the garden + the low sun. Closed room.
   - **Library "dim" -> "construction" (4) with a VISIBLE cause:** 360-371 a sleepy blue night-light library (the MOON NIGHT-LIGHT is the
     source); **ON "Now" 371 the two CONSTRUCTION WORK-LAMPS clunk ON (371-375, one tiny flicker at 372, never a strobe) + the "UNDER
     CONSTRUCTION" sign's bulbs chase from 375**: warm bright work light ("construction"). Cause + effect in ONE frame (C4lib ON 371).
     **No hard shaft lines, no lasers**: feathered light pools + soft bloom.
4. **FACES:** one feeling per line. **THE MEME only at the peak (574-631; it plays 598-631): "THE WHO-DIS CHIN TUCK"** (memeAt): back in the
   garden BEAN holds the baby polaroid at chest height, the photo to the lens; INSIDE it photo-baby WAVES at him (from 600). BEAN looks at the
   photo (598-604), at the LENS (606-610), back at the photo (610-614): a deadpan double take; then a slow CHIN TUCK (614-622: the head sinks
   ~4 % into his collar, a double chin) while ONE brow (his LEFT = screen-right) rises and HOLDS dead still, mouth a tiny flat sideways line;
   dead still to 631 while the baby keeps waving. Round eyes, open + level, normal pupils. NEW vs earlier shorts: NOT the smug brow wiggle
   (no moving brow, no smirk), NOT the dead-inside deflate, NOT the slow clap, the statue, the secondhand cringe, the mirror wink, the
   buffering stare, the side-eye, the jaw drop; no wink.

## Lessons (binding; STOMACH + RIGHTEAR + BLINK + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the polaroid hold + "HUH?" palm (0-84, 680-718), the static-bubble
  blank (72-104), THE SHRUG (102-121, all four beans), the baby's rattle + clap + giggle (242-316), the yawn (318-330), the workers (417-560),
  the bot's arms (574-598), the meme (598-631), FOLLOW in the right fist (632-690), the poof (682-690).
- **Wrists:** no blocky wrist joins; the cuff overlaps the heel of the hand. **No sleeve tubes.**
- **No 1-frame pops / flips.** Pop-ins scale from 0 (the "?" puff, the static bubble, the cake bubble (settleAt), the flying polaroids, the
  dream bubble, the cells, FOLLOW). The POOF shrinks the WHOLE sign + pole uniformly. The lamps snap on with ONE eased flicker. A blanked
  polaroid goes white with a soft swipe edge (blankAt), never a frame flip.
- **Plates appear only after the camera LANDS:** the cake bubble 204-210 on a still C2age3; "MEMORY CENTER" lights 539-545 on a still
  C4center; FOLLOW 632 on a still C5photo.
- **Hands sit ON their contact points:** the polaroid (cast `photoPt`), the FOLLOW pole (cast `signAt`), the rattle (cast, baby's right hand).
  The gripping hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size, strong contrast; labels SETTLED on their key word (no scaling / motion ON the word frame):** every label
  >= 6 % of the frame height: "AGE 3" 204-210 (C2age3), "AGE 0/1/2" readable through the fog in C2fog, "MEMORIES" 272 (C3mat), "UNDER
  CONSTRUCTION" 371+ (C4lib), "MEMORY CENTER" 545 (C4center), FOLLOW 632+ (C5photo), the "?" 0 + 704+ (C1hook). No partial words on holds;
  no label cut by a frame edge.
- **Signs have poles** (AGE 0-3 signposts, FOLLOW; the MEMORIES board on two posts; the UNDER CONSTRUCTION sign on two legs); **a pole never
  slants across a head.** Wall plates (MEMORY CENTER) hang on visible brackets.
- **The baby photo must READ** at phone size: the polaroid >= ~9 % of the frame height in C1hook / C5photo, photo-baby's face + romper + hair
  curl clear, turned 3/4 to the lens.
- **Poof / pop circles are FILLED** (glyph drawPoof fills at 0.92: never ring outlines that read as holes).
- **No far bird "V" or speck lined up on a head or hair** (garden + lane sky).
- **Frame 0 is a scroll-stopper.** BEAN big, FULLY in frame, face below the hook, the confused squint at the polaroid, the "HUH?" palm, the
  "?" puff. Motion from frame 1 (the puff bob, breathing, motes).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for garden shots 1/5,
  `inWatermarkLane` / `inWatermarkNursery` / `inWatermarkLibrary`). No sun, glint, label, lamp, sign or prop there.
- **Lighting rules:** no hard light-shaft or laser lines; no floating box sets (the garden + lane reach hedges, trees, far hills + sky; the
  nursery + library are closed rooms); every set has a VISIBLE light source.
- **No dark disc / halo round heads. No haze or fog veil over a face, a label or a sign's key word** (AGE 3 is in CLEAR sun).
- **Long holds need secondary life:** breathing, the puff bob, motes, fog drift (laneAt.drift), the mobile, the baby's bounce, the puppy's
  wag, cell twinkles, the UC bulbs' chase, the lamps' gentle hum glow.
- **THE LOOP is seamless (717 -> 0).** 718 = 8 x 89.75 EXACTLY (CYC_P 89.75; BEAT_P 22.4375 = 80.22 BPM): periodic motion uses `cyc(f)` /
  `cycSin(f)` / `beatPh(f)` or is still at 0 and 718. `pair()` is never used in frame 0.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/babymem/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  Repeats suffixed: `baby2` 446, `brain2` 475, `the2` 542, `memory2` 545, `the3` 588, `weird2` 653. "facts." ends at frame 683.
- **Timeline + contracts: src/videos/babymem/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, THE BABY RULES, the meme, the cast, places), BEAT (every gag frame), SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the
  contract points, BM_PAL (SM_PAL / RE_PAL / BL_PAL / CH_PAL / ST_PAL = aliases, + the compat palettes the copied kits import), CAMS / RIDE /
  KICKS / dofAt.
- **world.ts / BabyMem.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (the cloud wipe) switch
  overlays off for stills; `dbg` camera.
- **glyph.ts (lead):** `drawSparkle`, `drawDot`, `drawPlate`, `drawBubble`, `drawTicks`, `cloudPts` / `cloudPath`, `drawThought`,
  `drawQuestion`, `drawSpeedLines`, `drawPoof`, **`drawStatic`** (TV snow, step-seeded), **`drawCake`**, **`drawStarCell`**,
  **`drawPolaroid(g, cx, cy, w, pic, wave, blank, dir)`** (+ stomach leftovers biteOut / drawBurger / drawCalPage / drawDial / drawChomper /
  drawSweat: unused).
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is the
  stomach BEAN card retargeted (polaroid via `photoPt`, the "HUH?" palm, FOLLOW); the shrug row, baby BEAN, the puppy, the workers and the bot
  are labelled placeholder beans; sets / body / props draw grey boxes + labels; fx draws rough glyphs; ov_cloud draws a rough working wipe.
  The first-pass cameras are rough: frame against the CONTRACT points.
- **References (READ-ONLY):** the stomach FINAL modules (/home/user/lookmatch/stomach_base is the PLACEHOLDER base; the finished ones are in
  src/videos/stomach: sets_park (golden-hour park), lightfx_place, body, props, cast + cast_sm_*, fx, ov_cloud) and the rightear / blink /
  ruler (sets_garden*) FINAL modules are the closest models. Copy what you reuse INTO your sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| GARDEN | (0,0,0) | 1, 5 | a back garden at golden hour: lawn, curved flower border, low hedge, little shed, big round apple tree (TREE_C), far tree line + hills, the low sun back-right; THE SHRUG ROW to BEAN's right (screen-left) at ROW_X |
| LANE | (500,0,0) | 2 | MEMORY LANE: a winding gravel path (LANE_PATH, LANE_W) between lavender edges; four signposts on its left (AGE_SIGNS); the FOG BANK FOG_Z0..FOG_Z1 over AGE 0-2; AGE 3 in clear sun + the cake bubble (CAKE_C); the sun low ahead |
| NURSERY | (1000,0,0) | 3 | a sunny CLOSED nursery: star PLAYMAT (MAT_C), baby BEAN (BABY_L), blocks (BLOCKS_C), duck (DUCK_C), puppy (PUPPY_L), MEMORIES cabinet (CABINET_C) + board (MEM_BOARD_C), window (WINDOW_C), crib (CRIB_C) |
| LIBRARY | (1500,0,0) | 4 | THE MEMORY LIBRARY: a CLOSED round room, lilac dome ceiling with painted stars, three shelf units (SHELF_X), MEMORY CENTER plate (CENTER_PLATE_C), two work lamps (WORKLAMPS), UNDER CONSTRUCTION sign (UC_C), moon night-light (NIGHTLIGHT_C), rug; workers on WORKER_SPOTS, cells in CELL_BOX |

## Shot table
| shot | frames | place | look | cameras (first pass) | line |
|---|---|---|---|---|---|
| 1 | 0-151 | garden | golden | C1hook STILL 0-84 -> C1row 104-151 | "Try to remember being a baby. You can't. Nobody can." |
| 2 | 151-242 | lane | lane | C2fog STILL 151-180 -> C2age3 200-242 | "Most people's first memory is from around age three." |
| 3 | 242-360 | nursery | nursery | C3mat STILL 242-322 -> RIDE push 322-360 -> C3in (under THE CLOUD WIPE 348-369) | "But babies do make memories. Lots of them." + THE PAUSE |
| 4 | 360-598 | library | dim -> construction 371-375 | C4lib STILL 360-500 -> C4center 518-598 | "Now the weird part. Scientists think your baby brain grew new brain cells so fast, they rewired the memory center and wiped the old" |
| 5 | 598-718 | garden | golden | C5photo STILL 598-680 -> C1hook 704-718 | "files." THE MEME 598-631 + "Follow for more weird body facts." + THE LOOP |

## Beat list (frame per key word; story.ts BEAT / WF)
try 0 · baby 34 · you 72 · can't 77 · nobody 109 · can 121 · most 151 · first 168 · memory 177 · age 204 · three 210 · but 242 · babies 248 ·
make 265 · memories 272 · lots 297 · them 308 · (pause 316-371) · now 371 · weird 380 · scientists 417 · baby2 446 · new 469 · cells 483 ·
so 491 · fast 497 · rewired 528 · memory2 545 · center 554 · and 574 · wiped 581 · old 592 · files 598 · (meme 598-631) · follow 632 ·
facts 669 · loop 680 · end 718.

## Key reads (at phone size; check in the named cameras)
- **C1hook (0-84, 704-718):** BEAN big + FULLY in frame; his face + the polaroid (photo-baby readable) + the "HUH?" palm + THE "?" PUFF BELOW
  .37 under a THREE-line hook; the static thought bubble ON 77 readable (static + blank frames), clear of his face.
- **C1row (104-151):** BEAN + the three row beans side by side, all FOUR full figures, every face + shrug + polaroid readable ON 109; nobody
  behind anybody.
- **C2fog (151-180):** the path receding, AGE 0 / AGE 1 / AGE 2 on their posts fading into the fog (the nearest still readable), the glow
  through the parted fog ON 168-177.
- **C2age3 (200-242):** "AGE 3" >= 6 % in clear sun ON 204-210, the cake bubble ON 210 (never over the letters), THE SUN DISC low ahead.
- **C3mat (242-322):** baby BEAN full figure on the playmat, the tower + duck + puppy, the cabinet + "MEMORIES" board >= 6 % ON 272, every
  polaroid flight start -> land in frame, the overflow ON 297 whole.
- **C3in (360):** the dream bubble fills the frame at DREAM_SCR (THE CLOUD WIPE starts there).
- **C4lib (360-500):** the three shelf units, both WORK LAMPS and the UNDER CONSTRUCTION sign IN FRAME ON 371 (cause + effect), the four
  workers full figure 417-500, the cells popping (the "so fast" burst 491-497 readable).
- **C4center (518-598):** the middle unit + "MEMORY CENTER" >= 6 % ON 545, the slide + clack ON 528, the bot + all four wiped rows 581-597.
- **C5photo (598-680):** BEAN waist-up, the polaroid big (photo-baby's wave readable), the meme face, FOLLOW >= 6 % screen-left (never
  cropped), **THE SUN DISC in frame** (clear of faces, the board, the watermark corner).

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, FPS, MIX_SAMPLES, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, XFADE, shotAt, shotStart, inGarden / inLane / inNursery /
  inLibrary / inHook / inPlace (+ compat names), layersAt, HOOK_* consts, CAP_OFF, PAUSE, BEAT, LOOP_N / CYC_P / BEAT_P / BPM, cyc / cycSin /
  beatPh / beatIdx / pair / keys / k1 / wob / spring / grow / popAt / popOut / slamAt / stampAt / settleAt / hash2 / along3 / lidEnv.
  - **blinkAt(t)** (BLINKS [52, 140, 652]); **babyBlinkAt(t)**; **hookAt** {squint, photo, turn, look, palm, blank, shrug, bounce, tilt};
    **thoughtAt** {q, on, static, bob, pop}; **rowAt(id, t, i)**; **laneAt** {fog, part, glow, drift}; **ageSignAt(id, t, i)** {fogK,
    sway, photo, sun}; **cakeAt** {on, confetti, flicker}; **babyAt** {look, clap, giggle, shake, bounce, wow, yawn, doze}; **toyAt** {tower,
    duck, duckHop}; **puppyAt** {wag, hop, look, doze}; **MEM_FLIGHTS** + **memFlight(k, id, t)**; **memAt** {count, fill, drawer, slam,
    board, overflow, wobble} (= the `memAt` contract); **overflowAt(i)** (OVER_N 24); **dreamAt** {on, grow, lib, bob}; **cloudAt(f)** {on,
    grow, burst, cover, x, y} (THE CLOUD WIPE); **libAt** {lamps, uc, chase, night, clunk}; **workerAt(id, t, i)** {on, x, z, walk, pop,
    zip, cheer, look}; **cellsAt** {density, rate, n} (= the `cellsAt` contract) + **cellPop(i, f)** {on, pos, s, ring, twinkle, kind, hue}
    (CELL_N 64, CELL_BIRTHS); **slotItem**; **shelfAt** {dx, lock, jiggle}; **centerAt** {glow, sparkle}; **wipeAt** {on, bot, u, row,
    swish, blade} (= the `wipeAt` contract; WIPE_ROWS) + **blankAt(id, t, u, r, s)**; **memeAt** {on, look, tuck, brow, flat, wave,
    wavePh}; **endAt** {photo, turn, sign, grin, nod, poof, look, palm, squint, tilt}.
  - Anchors: **beanSoles**, **rowSoles(i)**, **qpuffPt()**, **thoughtPt()**, **ageSignPt(i)**, **cakePt()**, **babySoles**,
    **puppySoles**, **cabSlotPt()**, **memBoardPt()**, **dreamPt()**, **slotPt(u, r, s)**, **centerPlatePt()**, **workerSoles(id, t, i)**.
  - Every BEAN_* / PHOTO_* / QPUFF_* / THOUGHT_* / ROW_* / BORDER_Z / HEDGE_Z / SHED_C / TREE_C / GARDEN_SUN_* / LANE_* / AGE_* / FOG_* /
    FIRST_GLOW_C / CAKE_* / NU_* / WINDOW_C / MAT_* / BABY_* / BLOCKS_C / DUCK_C / PUPPY_* / CABINET_C / CAB_* / MEM_BOARD_* / DREAM_* /
    CRIB_C / NURSERY_SUN_* / LB_* / SHELF_* / SLOT_W / CENTER_PLATE_* / WORKLAMP* / UC_* / NIGHTLIGHT_C / WORKER_* / NEURON_N / CELL_BOX /
    LIB_KEY_* constant. The BEAN body consts, **BM_PAL**, camAt / dofAt / CAMS / RIDE / KICKS ([77, .0005], [272, .0006], [297, .0005],
    [371, .0007], [528, .0005]).
- **glyph.ts (lead):** see above. **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets, GARDEND, LANED, NURSERYD, LIBRARYD, worldSun, rigAt. **sets_layout.ts (a):** + duskAt, inWatermarkOf, inWatermark
  (1/5), inWatermarkLane (2), inWatermarkNursery (3), inWatermarkLibrary (4). **sets_garden / sets_lane / sets_nursery / sets_library.ts
  (a):** GardenShell, LaneShell, NurseryShell, LibraryShell.
- **looks.ts (a):** LOOKS (golden, lane, nursery, dim, construction), LookDef, SunKey ("garden" | "lane" | "nursery" | "library"),
  SUN_BEARING, SUN_EL, sunTravel, sunKeyOf. **lightfx.ts (a):** LightFx, fkAt, FK {haze, halo, rim, motes, fog, patches, practicals, night,
  lamps, cells}. **lightfx_place.ts (a):** GardenFx, LaneFx, NurseryFx, LibraryFx.
- **body.ts (b):** Body, **signBodyAt(i)** {board, post, ...} (the AGE sign boards: cast + fx + lightfx read them), **towerTopAt(id, t)**,
  **lampBodyAt(id, t)** {...libAt, heads} (the lamp heads: a's bloom sits on them), **slotBodyAt(id, t, u, r, s)** (a shelf slot's centre
  incl. THE SLIDE: the bot + cells read it), **centerBodyAt(id, t)** {glow, sparkle, C}.
- **props.ts (b):** Props (garden + lane + nursery + library dressing). **ov_cloud.tsx (b):** **CloudWipe** (wired by the lead in
  BabyMem.tsx under the hook).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | BmWho), safeTurn(A, dir, keepIndex), headAt(id, t, who), noseAt, eyesAt, mouthAt,
  handAt(id, t, side, who), **photoPt(id, t)** {C, turn} | null (BEAN's held polaroid, shots 1 + 5), headScr, **signAt** (FOLLOW in 5,
  screen-left). **cast_bm_chars.ts (c):** bmChars, bmCharHead, bmHandAt, BmWho ("f0" | "f1" | "f2" | "baby" | "puppy" | "n0".."n3" |
  "bot").
- **fx.ts (c):** fxAt (the "?" puff, the static thought bubble + blank frames, the cake bubble + confetti, the dream bubble + mini library,
  moment sparkles, pop ticks, speed lines, swish streaks, the poof).

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"YOU FORGOT / BEING A / BABY" (hook, lead), "AGE 0", "AGE 1", "AGE 2", "AGE 3" (signpost boards, b), "MEMORIES" (cabinet board, b),
"UNDER CONSTRUCTION" (lamp sign, b), "MEMORY CENTER" (wall plate, b), "?" (fx puff, c), "FOLLOW" (c), the captions (lead). No words on
polaroids, folders (colour + a simple icon only), the cake, the crib, the window, the playmat or any garden item; folder tabs blank.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| golden | 1, 5 | the garden at golden hour: low sun 282 / 6 from the back-right, warm rims, long shadows, blue shade, warm haze + motes; THE SUN DISC in C5photo; == the hook (THE LOOP) |
| lane | 2 | golden hour down the path, sun 288 / 7 low ahead (disc in C2age3), the fog bank soft white-gold (laneAt.fog), AGE 3 in clear sun; the parted-fog glow 168-177 |
| nursery | 3 | warm sun through the window (feathered patches on floor + mat), cool blue shade, warm wall bounce; faces warm + readable |
| dim | 4: 360-371 | sleepy blue library, the moon night-light the warm practical; faces + shelves still readable (never black) |
| construction | 4: from 371-375 (LOOK_RAMPS) | the work lamps ON: bright warm key from the two lamp heads (feathered pools + soft bloom, no shafts), the UC bulbs chasing, cells glowing; never blown out |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/bm_<name>/videos/babymem/` (with videos/bridge and videos/common; entry
`src/sandboxes/bm_<name>/index.tsx`). The merge base is **/home/user/lookmatch/babymem_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_bm*` / `lightfx_bm*`, `body_bm*` / `props_bm*` / `ov_*`,
  `cast_bm*` / `fx_bm*`).
- Do NOT edit story.ts, world.ts, BabyMem.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state
  value story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/babymem (the lead's), src/videos/stomach or any other short (copy what you reuse INTO your sandbox), any other
  sandbox (**never src/sandboxes/sm_***), or src/Root.tsx. **Never pkill chrome.**
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.** Disk is tight (every bundle
  copies public/, ~1.3 GB): delete your stills + any `remotion-webpack-bundle-*` YOU created (point REMOTION_TMP at your own dir; never
  delete anything else in /home/user/remotion-tmp or /tmp/remotion*).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | bm_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_garden**, **sets_lane**, **sets_nursery**, **sets_library** (placeholders), sets_ph, sets_kit, ... + new sets_bm*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_bm*) |
| b INTERIOR / PROPS + overlays | bm_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_bm* / props_bm*), `ov_*.tsx` (**ov_cloud.tsx**) |
| c CAST + FX | bm_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_bm_chars** (placeholder) + new cast_bm*), `fx.ts`, `fx_*.ts` (+ new fx_bm*) |
| lead | (src/videos/babymem) | `story.ts`, `world.ts`, `BabyMem.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop has exactly ONE owner)
| prop / element | owner | notes |
|---|---|---|
| garden ground: lawn, curved flower border, low hedge, garden SHED, big apple TREE (TREE_C), far tree line, hills, sky, clouds, THE SUN DISC | a | sets_garden |
| lane ground: gravel path, lavender edges, fields, far trees, hills, sky, THE SUN DISC | a | sets_lane |
| nursery shell: walls, floor, ceiling, skirting, the WINDOW frame + the garden VIEW + the sun in it, door | a | sets_nursery |
| library shell: round walls, floor, lilac DOME ceiling + painted stars, the rug | a | sets_library (the shelf UNITS are b's) |
| all light: sun halo, haze, motes, rims, THE FOG BANK + its parting + THE FIRST-MEMORY GLOW, window sun patches, night-light glow pool, the work lamps' BLOOM + light pools, the cells' soft glow on surroundings | a | lightfx (laneAt, ageSignAt.fogK, libAt) |
| the four AGE SIGNPOSTS (posts + boards "AGE 0".."AGE 3") + the polaroid pinned to each post (blank / fogged; the cake on AGE 3) | b | body (signBodyAt, ageSignAt) |
| the round star PLAYMAT | b | body |
| the BLOCK TOWER (+ its boing) | b | body (toyAt.tower, towerTopAt) |
| the RUBBER DUCK (+ squeak hop) | b | body (toyAt.duck) |
| the MEMORIES FILING CABINET (drawers, slam, pop open, wobble) + the "MEMORIES" BOARD on its two posts | b | body (memAt) |
| the FLYING POLAROIDS (shot 3) + their flash glow | b | body (memFlight; the sparkles round the flash are c's fx) |
| the OVERFLOW CASCADE polaroids + the floor pile | b | body (overflowAt) |
| the three SHELF UNITS + every folder + polaroid on them + THE SLIDE (rewire) + the jiggle + the BLANKING (white polaroids, cream folders) | b | body (shelfAt, slotItem, blankAt, slotBodyAt) |
| the NEW BRAIN CELLS (star / sprout pops + glow rings + twinkles) | b | body (cellsAt, cellPop) |
| the two CONSTRUCTION WORK-LAMPS on tripods (fixture + emissive heads) | b | body (libAt.lamps, lampBodyAt); their bloom / pools are a's |
| the "UNDER CONSTRUCTION" lamp sign on its legs + its chasing bulbs | b | body (libAt.uc / chase) |
| the moon NIGHT-LIGHT + its side table | b | body (libAt.night); its glow pool is a's |
| the "MEMORY CENTER" wall plate + brackets + bulbs | b | body (centerAt, centerBodyAt) |
| garden dressing: watering can, flower pots, a small bench, butterflies, a birdbath | b | props (no hoses) |
| lane dressing: lavender clumps, stepping stones, a little wooden fence, flowers | b | props |
| nursery dressing: CRIB (CRIB_C), shelves with plush toys, a star MOBILE, a toy chest, a rug, framed pictures (no words) | b | props |
| library dressing: side tables, spare folder stacks, a traffic cone pair, a reading pouf | b | props |
| THE CLOUD WIPE | b | ov_cloud.tsx (cloudAt) |
| BEAN (garden) + his held BABY POLAROID (incl. photo-baby drawn IN it, waving in the meme) + the FOLLOW sign + pole | c | cast (photoPt, signAt, memeAt.wave) |
| THE SHRUG ROW f0 / f1 / f2 + their own held polaroids | c | cast_bm_chars (rowAt) |
| BABY BEAN (romper, hair curl) + his RATTLE | c | cast_bm_chars (babyAt) |
| THE PUPPY | c | cast_bm_chars (puppyAt) |
| THE NEURON WORKERS n0..n3 (+ hard hats with the star, chest tool bands) | c | cast_bm_chars (workerAt) |
| THE SQUEEGEE BOT + its blade | c | cast_bm_chars (wipeAt.bot / blade, reads slotBodyAt) |
| the "?" PUFF, THE STATIC THOUGHT BUBBLE (+ static + blank frames), THE CAKE BUBBLE + confetti, THE DREAM BUBBLE + mini library, moment sparkles, pop ticks, speed lines, swish streaks, the poof | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox bm_sets)
The sets_garden / sets_lane / sets_nursery / sets_library / sets_layout / looks / lightfx / lightfx_place headers are the spec.
- **THE GARDEN:** a warm cartoon back garden at golden hour, framable in C1hook (BEAN full figure, only soft sky / tree canopy under the hook
  band), C1row (wide: four beans) and C5photo (THE SUN DISC low at 282 framable beside BEAN, clear of the watermark corner).
- **MEMORY LANE:** a winding path receding to far hills under a low sun ahead (disc framable in C2age3); leave the sign spots clear (b's).
  **THE FOG BANK** (yours, lightfx): soft round white-gold puffs drifting slowly (loop-irrelevant: shot 2 only), thickening with ageSignAt
  .fogK, parting + glowing 168-177; never a veil over AGE 3, never a flat grey wall, never a hard edge.
- **THE NURSERY:** a cosy closed room in soft pastels, the back-wall WINDOW showing the garden + the low sun (the visible source), feathered
  sun patches across the floor + playmat; the cabinet + mat spots clear.
- **THE LIBRARY:** a cosy closed ROUND room, lilac dome with painted stars, warm wood floor + rug; the three shelf-unit spots clear (b's).
  **NO anatomy, nothing organ-like, no pipes or cables.**
- **Lightfx:** the garden + lane halos, haze, motes, rims; the window patches; the dim library's night-light glow; THE TURN 371-375 (the
  lamps' bloom + pools follow libAt.lamps, one flicker 372), the cells' soft glow. Check the watermark corner in every camera, glides too.

### b. INTERIOR / PROPS + overlays (sandbox bm_interior)
The body.ts / props.ts / ov_cloud.tsx headers are the spec. The gag machines are yours: the AGE signposts (fogged, AGE 3 in sun), the
toys (tower boing, duck squeak), the MEMORIES cabinet (polaroid flights 252-296, slam ON 272, overflow ON 297), the shelves (slide + clack
ON 528, blanking 581-597), the brain cells (pop-pop-pop 469-505), the work lamps (clunk ON 371), the UC sign, the night-light, the MEMORY
CENTER plate (lights ON 545); all dressing; THE CLOUD WIPE (348-369, starting at DREAM_SCR).

### c. CAST + FX (sandbox bm_cast)
The cast.ts / cast_bm_chars.ts / fx.ts headers are the spec.
- **BEAN** (messy brown hair, red nose, mustard-yellow LONG-SLEEVED cardigan over a white tee, teal trousers, white sneakers) WITH CARTOON
  LIDS (blinkAt): the confused squint at the polaroid + the "HUH?" palm (frame 0), the blank stare (77), the shrug (109), THE MEME (the
  who-dis chin tuck 598-631), FOLLOW (right fist, board screen-left), the POOF, back to frame 0 = THE LOOP. The polaroid ALWAYS in his LEFT
  hand at chest height (photoPt), photo-baby drawn inside it (waving in the meme).
- **THE SHRUG ROW** (three generic adults, different hair + long-sleeved tops): the synced shrug ON 109 with polaroids at shoulder height,
  the bounce ON 121. **BABY BEAN** (THE BABY RULES): delighted, the clap, giggles, the bounce, the yawn, the happy doze. **THE PUPPY** (no
  tongue): wag + hop 262-270. **THE NEURON WORKERS** (lilac, yellow star hard hats, chest tool bands): march in 417-445, pop cells, zip
  488-507, cheer. **THE SQUEEGEE BOT:** hovers in 574-581, wipes row by row 581-597, beams.
- **FX:** see fx.ts. Never over eyes, never in the hook band 0-75 above .37, never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN FULLY in frame AND his face + polaroid + "?" puff below .37 under a THREE-line hook.
- **C1row in 9:16:** four full-figure beans side by side in a narrow frame (may need to pull back / stagger in depth, never behind hips).
- **C2fog:** the fogged signs must still read as "AGE 0/1/2"; C2age3: the sun disc + AGE 3 + cake bubble without overlap.
- **C3mat:** baby + toys + puppy + cabinet + flights + overflow in one narrow frame; the dream bubble's screen spot == DREAM_SCR.
- **C4lib:** both lamps + UC sign + shelves + four workers in one frame ON 371.
- **THE SUN DISC:** C5photo (and C2age3), clear of faces, FOLLOW, labels and the watermark corner.
- **The loop glide 680-704** and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/babymem-short/audio/mix.wav, muxed by out/runbabymem.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/stomach-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/babymem-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction (synth tones /
  noise only), NO BABY CRIES or baby voices (the giggles are synth blips), no OS / app notification sound, no real camera-brand shutter, no
  recognisable melody of any real song, lullaby (NOT "Twinkle Twinkle", "Brahms' Lullaby", "Rock-a-bye" or any nursery rhyme), jingle, ad,
  cartoon or film score**, no "Happy Birthday" tune. ORIGINAL melodies + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 718, DUR 23.9333 s, N = 1148800 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1148800` and `abs(DUR - 718/30) < 1e-6`
  - **CUTS = [0, 151, 242, 360, 598, 718]**; cues keyed off this brief, story.ts BEAT / BLINKS / hookAt / thoughtAt / rowAt / laneAt /
    cakeAt / babyAt / toyAt / puppyAt / MEM_FLIGHTS / memAt / overflowAt / dreamAt / cloudAt / libAt / workerAt / CELL_BIRTHS / cellsAt /
    shelfAt / centerAt / WIPE_ROWS / wipeAt / memeAt / endAt, and the beat grid below. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (22.91 s, mono, centred). Use voice.wav / words.json, **NOT any *_raw files**. The 0.8 s pause is already in it
  ("them." ends ~316, "Now" 371).

**Output and checks:**
- Write **mix.wav: exactly 1148800 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1148800).

**THE SCORE: a warm music-box / celesta ORIGINAL lullaby-ish cue** at **80.22 BPM** (story BPM; BEAT_P 22.4375 frames; **exactly 32 beats
per 718-frame loop: beat b at b x 35900 samples**, so the loop is sample-exact; frame 0 = a downbeat). Instruments: music box, celesta,
glockenspiel, soft felt piano, warm pad, gentle pizzicato strings, a soft upright-bass pluck, brushed light percussion; an ORIGINAL gentle
3-note "remember?" motif (rising, then a questioning unresolved step).
- **Shot 1 (0-151):** the music-box motif, warm + dreamy, with garden birds; on "can't" 77 it detunes / wobbles under the static whoosh,
  then a playful pizz "shrug" figure 104-121.
- **Shot 2 (151-242):** the motif on celesta + pad, airy and hazy through the fog (filtered), brightening as the fog parts 168-177; a warm
  resolve on "three" 210 under the party-horn toot.
- **Shot 3 (242-360):** a happy bouncy nursery version (music box + glock + pizz), each moment a little ornament; slam ON 272 on the
  beat; the cascade 297-316 a sparkly run; THE PAUSE: a slow sleepy music-box wind-down (a little rallentando FEEL kept ON the grid) into
  the dream + the whoosh of the cloud wipe.
- **360-371:** dim library: a near-silent soft pad + one music-box note, a faint night hum.
- **From 371 (THE TURN): busy CONSTRUCTION-PIZZICATO**: the same motif turned into a perky staccato pizzicato + woodblock + glock "busy
  workers" groove (bass pluck on the beat, light shaker), building in density with the cells (469-507 frantic double-time), a cheeky slide on
  the rewire (518-528), a bright chord on "memory center" 545; the squeegee swishes on the beat 581-597.
- **Shot 5 (598-718):** THE MEME: the music STOPS DEAD with a "RECORD STOP" (a synthesized vinyl slow-down "wrrrp", 598-604) and silence
  under the meme (only birds + breeze) to 631; FOLLOW 632: the warm music-box motif back, fuller (celesta + pad + soft pizz); 680-717 builds
  gently into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy but warm hit ON frame 0 under the hook text, on stem_hit: peak in the first 40 ms: a soft
low thump + a bright music-box / glock "huh?" sting (a quick two-note questioning figure: up, then a half-step bend). It is ALSO the loop
landing: 700-717 builds into it.

**THE AMBIENCE (stem_amb):** THE GARDEN (1, 5) + MEMORY LANE (2): golden-hour garden: a soft breeze, leaves rustling (filtered noise),
SYNTHESIZED garden bird chirps (tone-based, never a sample; sparser in the lane, a soft airy fog-hiss bed there), loop-safe at 0 / 718.
THE NURSERY (3): a warm quiet room tone, a faint wind-up mobile tinkle. THE LIBRARY (4): a soft hushed room tone (dim), then from 371 a gentle
work-lamp hum + faint busy ticking.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- try to remember being a baby, you can't, nobody can
- most people's first memory is from around age three, but babies do make memories, lots of them
- now the weird part, scientists think your baby brain grew new brain cells so fast, they rewired the memory center and wiped the old files,
  follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (the score may continue across 151 / 242 with a timbre switch on
the beat grid; 360 is covered by the cloud-wipe whoosh; 598 is the record stop). **THE LOOP:** the last 0.3 s flows into frame 0's sound;
no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-71** | **THE HIT on frame 0** + garden birds + breeze + the music-box motif; the "?" puff bob (a tiny soft "boop" ON 0 inside the hit); the polaroid turn 24-34 (a soft paper "fwip") |
| **72-104** | **"can't" 77: the "?" puff swells into the static bubble (72-77): a STATIC / FOG WHOOSH (filtered white-noise TV static swelling, a fuzzy airy whoosh, settled ON 77)** + the motif detunes; BEAN's blank (a tiny "blink" tick); the bubble pops away 98-104 (two soft "pff" puffs) under the glide whoosh 84-104 |
| **102-150** | **"Nobody" 109: THE SHRUG BOINGS (a synced springy "boing" ON 109, four voices slightly detuned + a pizz shrug figure)**; **the bounce ON 121 (a second smaller "boing")**; 140-150 a short soft riser into the cut |
| **151-200** | HARD CUT: the lane (airy fog hiss + sparse birds); **SIGNPOST POPS: a soft wooden "tok" as each fogged sign comes into view (on the beat, 151 / 158 / 165, muffled by the fog)**; **"first memory" 168-177: the fog PARTS (a warm airy swell + a celesta shimmer)**; the glide 180-200 (soft footstep-free whoosh) |
| **200-241** | **the AGE 3 sign (a clear wooden "pop" ON 200 as the camera lands)**; **"three" 210: THE BIRTHDAY BUBBLE POP + a synth PARTY-HORN TOOT ON 210 (a short bright buzzy "toot-toooo", synthesized) + a warm major chord**; confetti 210-226 (tiny sparkly ticks) |
| **242-271** | HARD CUT: the nursery; **the block tower boing 246-254 (wooden BLOCK CLACKS: three quick "clok-clok-clok" + a spring)**; **the duck ON 258 (a SQUEAKY-DUCK synth toot, a rubbery two-tone squeak)**; the puppy hop 262-270 (a soft "bwip" + happy synth yip-blip, NOT a real bark); each polaroid flash **252 / 258 / 264: a POLAROID CAMERA CLICK + WHIR (a synthesized shutter click + a short motor whir as the photo slides out)**; baby claps (soft pat ticks) + giggle blips (synth, NOT a voice) |
| **272-296** | **"memories" 272: THE DRAWER SLAM (a solid wooden "clunk-SLAM" ON 272)** + the board bounce (a little spring); the quick flights 274-296: rapid soft click-whirs + "fwip"s into the drawer, getting faster |
| **297-316** | **"Lots" 297: THE OVERFLOW CASCADE (drawers pop "pok-pok-pok" + a fluttering papery cascade of polaroids, sparkly glock run) settled by ~318**; the cabinet wobble (a wooden creak-rock) |
| **316-359** | THE PAUSE: the baby's yawn (a soft descending synth "hmmm", NOT a voice); the dream bubble floats up 322-332 (a soft "bloop" + music-box chime); the push; **THE CLOUD WIPE 348-369: a big soft airy WHOOSH swelling 348-356 with a muffled "poomf" at full cover 356** |
| **360-370** | HARD CUT under the cloud: **the cloud bursts open 362-369 (puffy "pff-pff-pff")**; the dim library: a hushed pad + a single music-box note, a faint night-light hum |
| **371-416** | **"Now" 371: CONSTRUCTION LAMPS CLUNK ON (a heavy switch "CLUNK" ON 371 + a second ON 373 for the other lamp, a tiny electric flicker crackle 372, a warm hum rising)** + **the UC sign's bulbs chase from 375 (soft rhythmic ticks)**; the construction-pizzicato groove starts ON 371 |
| **417-468** | the workers march in 417-445 (tiny soft footstep ticks on the beat, a little "hup" whistle-blip); they look around (two curious synth chirps) |
| **469-507** | **"new brain cells" 469-483: RAPID POP-POP-POP of new cells (bright round bubble-pops, one per CELL_BIRTHS, pitched up the scale), first one by one then FASTER AND FASTER; "so fast" 491-497: a frantic pop burst** + worker zips (short whooshes 488-507) + the shelf jiggle (a soft wooden rattle) |
| **500-544** | the glide 500-518 (soft whoosh); **"rewired" 518-528: SHELF SLIDES (wooden "shhk-shhk" slides, alternate rows panned L / R) + a satisfying CLACK ON 528 as the rows lock**; |
| **539-573** | **"memory center" 545: the plate lights up (a warm rising "vwoom" + a bright glock ding settled ON 545)** + sparkle shimmer |
| **574-597** | the bot hovers in 574-581 (a gentle hover hum + a cheerful two-note beep); **"wiped" 581: SQUEEGEE SWISH per row ON 581 / 585 / 589 / 593 (a squeaky rubber "SWEEE-ish" + a glassy wipe), every blanked polaroid a soft "fff"**; the bot's proud beep 596 |
| **598-631** | HARD CUT: **THE MEME: a "RECORD STOP" (a synthesized vinyl slow-down "wrrrp" 598-604) and the music stops dead**; garden birds + breeze only; the photo-baby's wave (tiny sparkly ticks 600-604); the double take (two soft "tik" eye-darts 606, 610); the chin tuck (a soft low "bwomp" 614-622, very quiet); the brow up (a tiny "ting" 618); silence to 631 |
| **632-679** | **"Follow" 632: the FOLLOW sign "bloop" + a bright proud music-box sting**; the warm motif back; the nod 646-660 (two woodblock taps); blinks silent |
| **680-717** | **the POOF 682-690 (two soft "pff" puffs)**; the glide back 680-704 (soft whoosh); the "HUH?" palm (a tiny questioning pluck 694); **the "?" puff pops back 704-712 (a soft "boop") + BUILD INTO frame 0's HIT (700-717: a gentle music-box riser) = THE LOOP** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (151, 242, 360 under the
  cloud, 598).
- **No black frames:** THE LIBRARY in "dim" is blue + readable, never dark; the cloud wipe is white, never a dead frame (soft puffs drift in it).
- **THE PAUSE (316-371):** THE NURSERY keeps moving (the pile settles, the yawn, the dream bubble, the push), the cloud wipe, the dim library
  breathing; the lamps clunk ON 371.
- **THE LOOP 717 -> 0:** every module draws as a function of the global frame (hookAt / endAt / blinkAt / thoughtAt). Frame 717 + 1 == frame 0.
  Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 89.75 frames; 32 beats of BEAT_P 22.4375).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces and labels stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze / fog over a character's face, a label or a sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache plate / sign /
  polaroid / shelf textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.bm.json 2>&1 | grep "sandboxes/bm_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4; never pkill chrome):
  `cd /home/user/remotion-demo && mkdir -p /home/user/remotion-tmp/bm_<name> && REMOTION_TMP=/home/user/remotion-tmp/bm_<name> TMPDIR=/home/user/remotion-tmp/bm_<name> BRIDGE_ENTRY=src/sandboxes/bm_<name>/index.tsx COMP=BabyMemShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/babymem/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it); `noOverlays` hides the cloud wipe.
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need and the bundle dirs inside YOUR /home/user/remotion-tmp/bm_<name> (the disk is tight). Never
    delete anything else in /home/user/remotion-tmp or /tmp/remotion*.
- **Check frames:**
  - hook + garden: 0, 1, 24, 34, 52, 72, 77, 84, 94, 104, 109, 115, 121, 140, 150
  - lane: 151, 158, 168, 177, 180, 190, 200, 204, 210, 218, 226, 241
  - nursery: 242, 246, 252, 258, 262, 264, 268, 272, 280, 290, 297, 305, 316, 322, 330, 340, 348, 352, 356, 359
  - library: 360, 362, 366, 369, 371, 372, 375, 380, 400, 417, 430, 445, 469, 476, 483, 491, 497, 505, 518, 524, 528, 536, 539, 545, 554, 574,
    581, 585, 589, 593, 597
  - meme + follow + loop: 598, 600, 604, 608, 612, 618, 622, 631, 632, 636, 638, 646, 652, 660, 680, 684, 688, 692, 700, 704, 708, 712, 717 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
