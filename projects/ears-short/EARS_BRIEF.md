# "Ears" (YOUR EARS NEVER STOP GROWING: ears lengthen ~0.2 mm a year, so by old age they are ~1 cm longer; gravity is slowly stretching you): build brief (shared by all agents)

Comp **EarsShort** (src/videos/ears, Ears.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 729 frames = 24.3 s**,
mix **exactly 1166400 samples @ 48 kHz**. Voice /home/user/ears-short/voice/{voice.wav, words.json} (23.28 s, mono; the pause is already in
it: "year." ends 176, "Now" 226; "facts." ends 693; **ignore every *_raw file**). Script /home/user/ears-short/SCRIPT.md. Output
/home/user/ears-short/ears_growing_2k.mp4 via **out/runears.sh** (chunks out/chunks_ears, seams on the cuts 0 / 216 / 388 / 704 / 729; 216
and 704 sit under THE TICK WIPE's full cover and may be dropped from STARTS).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more
detail). Mirrors "Brainfuel" (BRAINFUEL_BRIEF.md) and the HOTEL_QA.md / BRAINFUEL_QA.md lessons: the same kit, pipeline, sandboxes and rules.
**"Brainfuel" (BrainfuelShort, en_qa) is in QA right now: never touch src/videos/{brainfuel,hotel,dreams,past,bones,upside,babymem,stomach,
ear,rightear}, src/sandboxes/en_* (or any other short / sandbox), and never pkill chrome.** (Note: `src/videos/ear` + `src/sandboxes/ear_*`
belong to an OLDER short; ours are `ears` / `ea_*`.)

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Ears.tsx): "YOUR EARS / NEVER STOP / GROWING"** ("GROWING" yellow), THREE lines, HOOK_SIZE 124,
   `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (never a fade-in), GROWING punches ON "longer" 31 (HOOK_PULSE), fades 62-75, gone by
   **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .33**. **Everyone: nothing important under it 0-75**: BEAN's face, the
   REFLECTION's face and the window's sun disc sit below **HOOK_CLEAR_Y .36** in C1hook. Captions off 0-62 (CAP_OFF).
2. **LENGTH 24.3 s**, 4 shots, 3 hard cuts (216 under THE TICK WIPE, 388, 704 under THE TICK WIPE), a gag on every key word. THE BREATH
   (176-226: the last candles, the lean to the mirror, THE PUSH toward his ear + the wipe) is the only pause.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO thumbs-up.** Every arm turn through edge-on uses
  cast.ts **safeTurn** + shortest-path wrist blends. **MITTENS only** (round, no thumb bump, no fingers): nothing can protrude. Never use
  cast_nb's "two" / "you" / "torch" hands. No point is planned.
- **Hand vocabulary.**
  - BEAN (bathroom): STARTLE (both open palm mittens up beside his chest at chest / shoulder height, splayed, never across the face), CHECK
    (ONE open mitten cupped BESIDE his own screen-right ear at head height, never over his face), WOW (both mittens at chest height), REST
    (both mittens loosely together at chest height), LEAN (hands at chest height on nothing: the counter is below his chest, never lean on it).
  - GRANDPA (porch): REST (both mittens on the rocker's HIGH arm tops at chest height), CUP (both open mittens cupped at CHEST height
    screen-right to catch the apple), HOLD (the apple in both mittens at chest height), GRIP (the FOLLOW pole at chest height, his RIGHT
    = screen-left fist). **NO CANE / WALKING STICK EVER.**
  - THE DOCTOR: TAP (ONE flat open mitten DOWN on the switch puck at his chest height), RULER (the SHORT FLAT RULER upright in one mitten at
    EAR height beside the front patient's ear). Patients: mittens resting at chest height.
- **Arms SHORT, BENT, SLEEVED** (tee cuffs, cardigan cuffs, coat cuffs; clamp IK: forearm 0.7-1.0 x upper; never long tan tubes, never
  long upright arm tubes with knob tips). Arms never cross faces.
- **Hands NEVER in front of anyone's lower belly, hips or crotch; transitions at CHEST HEIGHT or above.**
- **Nothing stick-, knob- or tube-shaped at belly / hip height:** no faucet spout (the basin's mixer is a LOW FLAT PUCK), no lamp stem (the
  exam lamp is a dome on a WIDE DRUM), no towel rail, no porch railing posts in front of grandpa, no rocker spindles in front of his belly
  (solid apron), no cane, no cables, no hoses, **NO STETHOSCOPE**. Held items (ruler, apple, FOLLOW sign) at chest / head height only.
- **No character directly behind another's hips:** the queue stands SIDE BY SIDE in a shallow diagonal; the measured patient exits
  SCREEN-RIGHT (QUEUE_EXIT), never toward the lens.
- **EARS = CUTE ROUND C-SHAPED cartoon ears** (skin colour, an ink rim, one soft inner C curl). NEVER anatomical (no canal, no wax, no blood,
  no hanging lobes), NEVER pointy elf ears, NEVER tube- or stick-shaped, NEVER pink capsules. **GROWTH = a SMOOTH GENTLE UNIFORM SCALE**
  (earScaleAt) about the attachment, never a long droopy stretch. THE FLAP = a gentle rotation about the attachment (both ears in sync).
- No tube / worm fx (the LONGER tape is a FLAT strip), no tongue (open mouths dark plum, no pink lower fill), no nose-picking (CHECK is beside
  the ear, never near the nose), no tall pink capsules (blob folk are WIDE + round, pastels), no smoking, no alcohol, no brands / logos /
  real people, no app or platform UI.
- Cute cartoon eyes everywhere (grandpa's behind ROUND GLASSES, still big + round).

## THE FACT (everyone must understand it)
- Adult ears keep lengthening slowly through life: about **0.22 mm a year** on average (Heathcote JA, "Why do old men have big ears?", BMJ
  1995;311:1668; later cross-sectional studies agree). Over ~50 adult years that is **about 1 cm**.
- Why: the skin + cartilage slowly lose elasticity (collagen / elastin changes) and sag: the script frames it as **"gravity is slowly
  stretching you"** (a playful, fair simplification).
- On screen: "0.2 mm" / "a year" (the loupe), "+1 cm" (the ear ruler), "312" on the tally ("hundreds of ears"), "GRAVITY".

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** a strange fact up front ("Your ears keep getting longer... your whole life. Seriously. Every single year.") -> ONE twist ("Now
   the weird part. A doctor measured hundreds of ears... about a fifth of a millimeter a year. So by the time you're old... your ears are a
   whole centimeter longer.") -> the peak ("That's why grandpa's ears look huge. Gravity is slowly stretching you.") -> FOLLOW.
2. **CAMERA: few cuts (3), every key word on a STILL camera:** "ears" 8, "longer" 31, "whole life" 72-80, "Seriously" 108, "every single
   year" 143-164, "Now" 226 (THE LAMP CLICK), "doctor measured" 272-282, "hundreds" 293, "fifth of a millimeter a year" 339-366, "old" 421,
   "whole centimeter longer" 460-481, "grandpa's ears look huge" 518-544, "gravity" 571, "stretching you" 600-613, "Follow" 639. Glides >= 18
   frames, eased, never a whip, never through a wall / prop / character.
3. **LIGHT:** low sun, long shadows, blue shade, haze. THE BATHROOM at golden hour (the SUN DISC low in the little window) -> **THE TURN "Now
   the weird part" 226: the doctor's mitten taps the switch puck and THE ROUND EXAM LAMP CLICKS ON** (the cause in frame; a soft warm glow,
   no beam) -> THE PORCH, bright late afternoon -> **THE YEARS FLY BY 398-424** (a sky time-lapse: the sun disc arcs down to the far hills,
   clouds race) -> sunset -> THE BATHROOM golden (THE LOOP). Every set has a visible light source (bath window sun disc, the exam lamp, the
   porch sun disc).
4. **FACES: one feeling per line**; **THE MEME only at the peak 505-570: "THE GRANDPA EAR FLAP"** (grandpa in his porch rocker at sunset: a
   gentle breeze flaps his big round ears like little wings, on "ears" 532 he LIFTS AN INCH off the seat (0.025 m) for a beat, settles, turns
   to the LENS DEADPAN on "huge" 544-570). Checked NEW vs every earlier short (the scroll freeze, the night-guard nod, the pillow-crease stare,
   the buffering face, the slow clap, the statue, the secondhand cringe, the mirror wink, the eyebrow wiggle, the dead-inside deflate, the
   who-dis chin tuck, the totally-normal sip, the smug chew, the stare-down, the nope, the side-eye of betrayal, the proud nightlight, the
   proud parent tear, the green puffer). No spiral eyes, no pinprick pupils, no wink, no jaw drop in the meme.

## Lessons (binding; BRAINFUEL_QA + HOTEL_QA + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: BEAN's startle (0, 716-729), CHECK (26-52), the lean (196-212,
  706-724); the doctor's tap (216-234) + the ruler raise (258-266) + every measure tap; grandpa's rest -> cup (580-590) -> hold (598-634) ->
  grip (634-694).
- **No 1-frame pops / flips.** Labels pop with an overshoot over 6 frames and SETTLE; candles rise + light over 4 frames; the lamp eases on
  with an overshoot; the tally ROLLS (soft streaks) and settles. **FOLLOW: the apple morphs into the board + pole as ONE piece, scaling about
  his fist.** THE POOF hides the whole sign; poof / pop circles are FILLED.
- **Labels appear only after the camera LANDS and are SETTLED on their word, >= 6 % of the frame height:** "LONGER" (C1hook 30+), "312"
  (C2queue 291+), "0.2 mm / a year" (C2ruler 338+), "+1 cm" (C3ear 458+), "GRAVITY" (C3meme 569+), FOLLOW (640+). No partial words on holds;
  no label cut by a frame edge or over a face.
- **Hands sit ON their contact points:** the switch puck (body `puckTopAt`), the measured ear (story MEASURE_EAR / cast `rulerTipAt`), the
  apple (cast `appleAtW`: story APPLE_CATCH), the FOLLOW pole (cast `signAt`). The pressing / holding hand draws IN FRONT.
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560. No sun, glint, label, lamp, photo, tally or
  branch there.
- **No floating box sets:** the bathroom + clinic are CLOSED rooms with ceilings (windows show sky); the porch is a real porch on a house.
- **No dark halo round heads, no haze veil over a face / label / sign, no hard light shafts, no full-black frames** (THE TICK WIPE is
  ruler-yellow, never black).
- **Long holds need secondary life:** breathing, rocking (rockAt), motes, candle flicker, blinks (BLINKS, BLOB_BLINKS), the breeze.
- **THE LOOP is seamless (728 -> 0).** 729 = 3^6 (no clean frame period), so the loop grid is **LOOP_N 20 cycles of CYC_P 36.45 frames**
  (BEAT_P 18.225 = 98.77 BPM, 40 beats). Periodic motion uses `cyc(f)` / `cycSin(f)` / `beatPh(f)` (never `f % CYC_P`) or is still at 0 and
  729. At 729 the state must equal frame 0: camera C1hook, look "golden", young BEAN startled at the mirror (hookAt(729) == hookAt(0)),
  earScaleAt(729, "bean") == 1, the reflection's ears 1.18, no cake, no labels.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/ears/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  - Repeats are suffixed: `your2` 66, `ears2` 307, `a2` 336, `of2` 346, `a3` 349, `a4` 364, `year2` 366, `the2` 405, `your3` 441, `ears3`
    447, `a5` 458, `whole2` 460, `longer2` 481, `ears4` 532, `weird2` 663.
  - Gaps: longer.→Your 47-66, life.→Seriously 91-108, Seriously.→Every 127-143, **year.→Now 176-226 (THE BREATH)**, part.→A 252-268,
    ears...→about 320-329, year.→So 376-396, old...→your 433-441, longer.→That's 495-505, huge.→Gravity 557-571, you.→Follow 620-639.
- **Timeline + contracts: src/videos/ears/story.ts.** Key everything off it. NEVER hard-code seconds. Contents: the header, BEAT, SHOTS,
  CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points + anchors, EA_PAL (+ the kit palettes EYE_PAL / BF_PAL / TN_PAL /
  RL_PAL: kit-only, never use them in new code), CAMS / RIDE / KICKS / dofAt. **Clean copy: there is NO compat block.**
- **world.ts / Ears.tsx (lead):** the pipeline (world.ts draws the porch SUN DISC per look). Props `noHook` / `noCaptions` / `noWatermark` /
  `noOverlays` (covers ov_labels, ov_loupe, ov_wipe) switch overlays off for stills. `dbg` camera (sets.ts; the 8th value = roll).
- **glyph.ts (lead):** `drawSparkle`, `drawTicks`, `drawPlate`, `drawPoof`, `drawPuff`, `drawStars`, `drawSpeedLines`, ...
- **Kit files (copied clean from brainfuel, owner c unless noted):** cast_kit, cast_bean (the channel BEAN head incl. its `ear()`), cast_nb
  (nbHead), cast_yawn, fx_port, cast_dm_eye (cuteEye), cast_dm_arm (safeTurn), cast_tn_kit (windowed), cast_tn_hand, cast_tn_head,
  cast_tn_props, cast_rl_limb, fx_cam; body_dm_kit + body_ea_kit (b; a may import body_dm_kit's mk / colMat / hotMat); lightfx_kit (a);
  ov_kit (b).
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief):
  - THE BATHROOM / THE CLINIC = flat walls with holes (sets_kit holedWall), a mirror box, window sky cards. THE PORCH = deck slab, house box,
    eave, hills, a box-and-sphere apple tree.
  - Props = boxes (vanity, basin + flat mixer puck, towel, cabinet, bench, stool, the rocking chair (tilts with rockAt)).
  - Body = primitives (photo frames, cake + candles + flames, exam dome + lens + puck, the tally box + a Dyn digit canvas, the ear ruler).
  - **Cast = ONE flat canvas card per character** (cast_ea_bean: BEAN / REFLECTION / GRANDPA (age blend); cast_ea_doc: doctor + patients);
    the apple + the FOLLOW sign are fx-style cards. **All must be REBUILT on the channel kit (window cards, nbHead, cuteEye, limb kit).**
  - fx = ticks, "+1" chips, sparkles, the poof. ov_labels / ov_loupe / ov_wipe are rough working overlays.

  The first-pass cameras are rough: frame against the CONTRACT points.
- **References (READ-ONLY):** src/videos/brainfuel (in QA: read only): cast_en_bean.ts (window-card BEAN on the channel kit), cast_en_brainy.ts
  (a blob character on windowed cards), ov_wipe.tsx (the iris wipe pattern), sets_room.ts (a closed room with a painted window sun). Copy what
  you reuse INTO your sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| BATH | (0, 0, 0) | 1, 4 | the closed cosy bathroom at golden hour: THE VANITY along the back wall (x -1.45..0.95, top 0.86) + round basin (BASIN_C), THE MIRROR above it (MIRROR_C [0.25, 1.62], 0.85 x 0.95) with THE MIRRORED HALF-ROOM behind (0.9 deep; THE REFLECTION stands at REFL_O), THE LITTLE WINDOW (WINDOW_C [1.2, 1.7], sun disc low in it), THE PHOTO ROW (PHOTO_C, 5 frames at y 1.64, x -1.97..-0.93), BEAN at BEAN_STAND [-0.5, 0, -0.35], THE CAKE on the counter at CAKE_C [-1.02, 0.86, -1.2] |
| CLINIC | (1000, 0, 0) | 2 | the closed cosy doctor's room: THE CABINET (CABINET_C [-1.25, 0, -1.2], top 0.72) + THE EXAM LAMP (EXAM_LAMP_C) + THE SWITCH PUCK (SWITCH_C), THE DOCTOR at DOC_O [-0.62, 0, -0.85], THE QUEUE (QUEUE[0] = the measure spot [0.12, 0, -0.85] .. QUEUE[4]), exit QUEUE_EXIT [2.3, 0, 0.4] (screen-right), THE TALLY COUNTER (TALLY_C [0.95, 2.0]), THE EAR POSTER, a small evening window |
| PORCH | (2000, 0, 0) | 3 | the wooden porch of a sky-blue house (wall z -1.3, the house corner x 1.0, eave y 2.55 to z -0.25), THE ROCKING CHAIR (ROCKER_C [-0.1, 0, 0.2], seat 0.46, arm tops 0.86), grandpa's head GP_HEAD [-0.1, 1.27, 0.2], THE APPLE TREE (TREE_C [2.3, 0, 0.1]) + its branch to BRANCH_TIP, THE APPLE (APPLE_HANG -> APPLE_CATCH), THE EAR RULER (EAR_RULER_C), FOLLOW_C [-0.62, 1.95, 0.3]; the garden, far hills, the sky + sun disc beyond the house corner |

## Shot table
| id | frames | place | look | cameras (story CAMS) | what |
|---|---|---|---|---|---|
| 1 | 0-215 | bath | golden | C1hook 0-44 → C1photos 62-88 → C1brow 106-124 → C1cake 142-196 → RIDE push 196-216 (C1ear) | the hook + startle, LONGER, the photo row, "Seriously.", the candles, THE PUSH + THE TICK WIPE 206-225 |
| 2 | 216-387 | clinic | clinicDim → clinic (226-232) | C2lamp 216-252 → C2queue 270-318 → C2ruler 336-388 | THE LAMP CLICK 226, the measuring + the tally 312, the loupe "0.2 mm a year" |
| 3 | 388-703 | porch | porchDay → sunset (398-424) | C3porch 388-434 → C3ear 450-494 → C3meme 512-704 | THE YEARS FLY BY (BEAN → GRANDPA), "+1 cm", THE MEME, GRAVITY + the apple, FOLLOW, THE POOF, THE TICK WIPE 694-713 |
| 4 | 704-728 | bath | golden | C1hook (still) | THE LOOP's tail: young BEAN leans in + startles = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
| frame | word | beat |
|---|---|---|
| 0 | Your | **FRAME 0:** golden-hour bathroom; BEAN at the mirror, STARTLED (both mittens up at chest height, eyes wide, a small plum "o"); his REFLECTION's ears visibly BIGGER (1.18); hook text on; the sun disc low in the window |
| 8 | ears | the reflection's ears "boing" (+0.08, 6-18); BEAN's eyes dart to it |
| 31 | longer | THE LONGER TAPE settled (24-30 pop, held to 52); BEAN CHECKS his ear (one mitten cupped beside it 28-50); his ears +0.03; GROWING punches |
| 62-80 | your whole life | (C1photos lands 62) THE PHOTO ROW pings 62 / 66 / 70 / 74 / 78, baby → grandpa, ears bigger in each; BEAN's wonder |
| 108 | Seriously | (C1brow lands 106) BEAN to the LENS, ONE BROW RAISED, deadpan (settled ON 108, held to 132) |
| 143-176 | every single year | (C1cake lands 142; the cake pops 134-140) THE CANDLES count up 143 → 196 (16), each a "+1" + his ears +0.0035; BEAN alarmed |
| 176-226 | (THE BREATH) | last candles; BEAN leans to the mirror 196-212; THE PUSH 196-216 toward his ear; **THE TICK WIPE 206-225 (CUT 216)** |
| 226 | Now | **THE LAMP CLICKS ON** (the doctor's mitten on the puck 218-228; on 0.4 → 1.15 @228 → 1 @232; kick); "clinicDim" → "clinic" |
| 234-252 | weird part | the doctor's curious "hmm" to the lens |
| 272 / 282 / 293 / 304 / 314 | doctor measured hundreds of ears | the flat ruler at the front patient's ear (raised 258-266); MEASURES ticks; the queue shuffles after the first four; **TALLY 001 @272, 002 @282, rolls 284-291 → 312 settled ON "hundreds" 293** |
| 339-366 | fifth of a millimeter a year | (C2ruler lands 336) THE LOUPE (pops 332-338) + "0.2 mm / a year" (settled 338, held to 380) |
| 388 | (HARD CUT) | THE PORCH, bright afternoon; young BEAN rocking |
| 396-421 | So by the time you're old | **THE YEARS FLY BY 398-424**: the sun disc arcs down, clouds race; ageAt 0 → 1 over 398-419 (white tuft, round glasses, cardigan, ears 1.06 → 1.2): GRANDPA settled ON "old" 421 |
| 460-481 | whole centimeter longer | (C3ear lands 450) THE EAR RULER (slides in 442-450); ears +0.06 over 452-466; "+1 cm" settled 458 (held to 494) |
| 505-570 | That's why grandpa's ears look huge | **THE MEME "THE GRANDPA EAR FLAP"**: breeze 508-566, flap 512-562, LIFT 530-552 (ON "ears" 532), turn to the lens 538-546, DEADPAN 546-570 (no blink) |
| 571 | Gravity | "GRAVITY" + its soft down arrow settled 569 (held to 626); grandpa looks up 572-584, cups his mittens at chest height 580-590 |
| 584-613 | is slowly stretching you | THE APPLE drops 584-598, soft catch IN his mittens 598; MOCK-BETRAYED to the lens 600-632; ears +0.025 over 600-613 |
| 639 | Follow | the apple → THE FOLLOW SIGN (634-640, board + pole ONE piece about his RIGHT fist at chest height); grin 640-690, nod 650-666 |
| 686-694 | (facts.) | THE POOF (filled cloud hides board + pole) |
| 694-713 | (loop) | **THE TICK WIPE from grandpa's ear (CUT 704)** → THE BATHROOM: young BEAN leans in 706-716, startles 716-724 = frame 0 |

## Key reads (at phone size; check in the named cameras)
- **C1hook (0, 31, 720):** BEAN's whole face + the reflection's whole face + the bigger reflected ears + the window sun disc, all below .36;
  the LONGER tape from his ear, clear of both faces.
- **C1photos (70):** all 5 photos whole, the ear growth readable left → right. **C1brow (108):** one raised brow reads at phone size.
- **C1cake (164):** the candles readable (count), BEAN's face, his ears; the "+1" chips beside the cake, not over a face.
- **C2lamp (226):** the doctor's mitten ON the puck + the lamp dome + the doctor's face in one frame.
- **C2queue (293):** every patient whole (no hips behind another), the doctor + ruler at ear height, "312" >= 6 %.
- **C2ruler (350):** the ruler at the ear, the loupe + "0.2 mm" clear of faces.
- **C3porch (410):** BEAN → GRANDPA readable, the sun disc + racing clouds in frame (screen-right, never in the watermark corner).
- **C3ear (470):** the ear ruler beside the ear, "+1 cm" readable. **C3meme (532, 560, 598, 650):** the lift, the deadpan, the catch, the sign
  whole and clear of his face.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** FPS, TOTAL, MIX_SAMPLES, V3, clamp01, smooth, glide, BATH / CLINIC / PORCH, HOOK_*, PAUSE, CAP_OFF, LOOP_N / CYC_P /
  BEAT_P / BPM / BEAT_SAMPLES, BEAT, Look, Place, ShotDef, SHOTS, XFADE, LOOK_RAMPS, SUN_FROM, CUTS, shotAt, inHook / inBath / inClinic /
  inPorch, layersAt, keys / k1 / wob / spring / popAt / popOut / lidEnv / hash2 / pair / loopF / cyc / cycSin / beatPh / beatIdx.
  - BEAN body: BEAN_H, BEAN_HEAD_Y, BEAN_HEAD_R, SHOULDER_Y, SHOULDER_HW, HIP_Y, HIP_HW, UPPER_M, FOREARM_M, HAND_M, SPAN_M, LEG_M, FOOT_M,
    ANKLE_Y, TIPTOE_DY, FIST_D, ARM_Y, PALM_M, MID_M, FING_M, FING_W, NOSE_D, **EAR_H, EAR_PIVOT_DY**.
  - Points: every BA_* / VANITY_* / BASIN_* / MIRROR_* / REFL_O / WINDOW_* / SILL_Y / PHOTO_* / BEAN_STAND / BEAN_HEAD / BEAN_EAR /
    BEAN_CHEST_Y / CAKE_*; CL_* / CABINET_* / EXAM_LAMP_* / SWITCH_* / DOC_* / QUEUE / QUEUE_EXIT / PATIENT_H / PATIENT_EAR_Y /
    MEASURE_EAR / TALLY_* / EAR_POSTER_C / CL_WINDOW_*; PO_* / ROCKER_C / SEAT_Y / CHAIR_ARM_Y / GP_SEAT / GP_HEAD / GP_CHEST_Y / LIFT_M /
    TREE_C / BRANCH_TIP / APPLE_HANG / APPLE_CATCH / APPLE_R / EAR_RULER_* / FOLLOW_*; the keys BA_SUN_* / CL_LAMP_* / PO_SUN_*.
  - Screen spots: WIPE_SCR, TAPE_SCR, MM_SCR, CM_SCR, GRAVITY_SCR, LOUPE_SCR.
  - Anchors: beanStandAt, reflSoles, grandpaSeatAt, beanHeadPt, mirrorPt, windowPt, photoPt, cakePt, docSoles, examLampPt, switchPt,
    tallyPt, measureEarPt, rockerPt, earRulerPt, followPt.
  - **State:** `earScaleAt(t, who: "bean" | "refl" | "patient")`, `hookAt`, `seriousAt`, `photosAt` (+ PHOTO_PINGS / PHOTO_EARS /
    PHOTO_AGES), `candlesAt` (+ CANDLES), `lampAt`, `docAt`, `measureAt` (+ MEASURES), `tallyAt`, `loupeAt`, `sunAt`, `ageAt`, `rockAt`,
    `earRulerAt`, `flapAt`, `gravityAt`, `appleAt`, `followAt`, `labelsAt`, `wipeAt` (+ WIPES), `beanMoodAt`, `blinkAt` / BLINKS,
    `blobBlinkAt` / BLOB_BLINKS.
  - EA_PAL (+ kit-only EYE_PAL, BF_PAL, TN_PAL, RL_PAL), CAMS, RIDE, camBase, camAt, dofAt.
- **sets (a):** Sets, BAD / CLD / POD, worldSun (sets_layout).
- **lightfx (a):** LightFx, fkAt, FK.
- **body (b):** Body, `tallyPtAt()`, `lampLensAt()`, `puckTopAt(t)`, `cakeTopAt()`. **props (b):** Props.
- **cast (c):** castAt, Who, patientAt, `headAt(id, t, who)`, `earAt(id, t, side, who)`, `handAt(id, t, side, who)`, `rulerTipAt`,
  `appleAtW`, `signAt`, `signHomeAt`, `headScr`, safeTurn. **fx (c):** fxAt.
- **overlays (b):** Labels (ov_labels), Loupe (ov_loupe), TickWipe (ov_wipe).

## On-screen text (the COMPLETE list; spelling exact; nothing else)
- the hook: "YOUR EARS" / "NEVER STOP" / "GROWING" (lead)
- "LONGER" (printed on THE LONGER TAPE, ov_labels)
- the tally digits "000" / "001" / "002" ... "312" (body)
- the candle chips "+1" (fx)
- "0.2 mm" + "a year" (ov_labels)
- "+1 cm" (ov_labels)
- "GRAVITY" (ov_labels)
- "FOLLOW" (the sign, cast)
- the captions + the watermark (lead)

Rulers (the doctor's, the ear ruler, the loupe, the wipe) carry tick marks ONLY, no numbers. The poster has an icon, no text. No other text
anywhere (no signs, no book titles, no labels on bottles).

## Looks (looks.ts; first pass in place)
"golden" (bath, frame 0 + the loop), "clinicDim" (216-226), "clinic" (226-232 ramp on THE LAMP CLICK), "porchDay" (388-398), "sunset"
(398-424 ramp = THE YEARS FLY BY; world's sun disc moves high → low). The bathroom window paints its own sun disc (sets_bath).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/ea_<name>/videos/ears/` (with videos/bridge and videos/common; entry
`src/sandboxes/ea_<name>/index.tsx`). Sandboxes: **ea_sets, ea_interior, ea_cast.** The merge base is **/home/user/lookmatch/ears_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes:

  | agent | new-file prefixes |
  |---|---|
  | a | `sets_ea*` / `lightfx_ea*` |
  | b | `body_ea*` / `props_ea*` / `ov_*` |
  | c | `cast_ea*` / `fx_ea*` |
- Do NOT edit story.ts, world.ts, Ears.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch any of these: src/videos/ears (the lead's); src/videos/{brainfuel,hotel,dreams,past,bones,upside,babymem,stomach,ear,rightear}
  or any other short (copy what you reuse INTO your sandbox); any other sandbox (**never src/sandboxes/en_***); src/Root.tsx. **Never pkill
  chrome.**
- **MEMORY IS TIGHT (OOM kills happened): stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **Disk is tight** (every bundle copies public/). Delete your stills and any `remotion-webpack-bundle-*` YOU created:
  - With TMPDIR=/home/user/remotion-tmp the bundle lands in /home/user/remotion-tmp itself.
  - Note the folder list before you render. Check that the new one is yours: its bundle.js names YOUR sandbox path `sandboxes/ea_<name>`.
  - Delete only that one. Never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache.
- Use PRIVATE still / script paths (never shared scratchpad scripts or scratchpad root files).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | ea_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_kit, **sets_bath**, **sets_clinic**, **sets_porch** (placeholders) + new sets_ea*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_ea*) |
| b INTERIOR / PROPS + overlays | ea_interior | `body.ts`, `body_*.ts` (body_dm_kit, body_ea_kit + new body_ea*), `props.ts`, `props_*.ts` (+ new props_ea*), `ov_*.tsx` / `ov_kit.ts` (**ov_labels**, **ov_loupe**, **ov_wipe**) |
| c CAST + FX | ea_cast | `cast.ts`, `cast_*.ts` (the kit: cast_kit, cast_bean, cast_nb, cast_yawn, cast_dm_eye, cast_dm_arm, cast_tn_*, cast_rl_limb; **cast_ea_bean**, **cast_ea_doc** (placeholders) + new cast_ea*), `fx.ts`, `fx_*.ts` (fx_port, fx_cam + new fx_ea*) |
| lead | (src/videos/ears) | `story.ts`, `world.ts`, `Ears.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, sign, plate and held item has exactly ONE owner)
| prop / element | owner | notes |
|---|---|---|
| bathroom shell: tiles + grout, cream upper wall, floor, ceiling + cove, skirting, a short flat towel hook disc on the wall | a | sets_bath |
| THE MIRROR: frame, glass sheen, THE MIRRORED HALF-ROOM behind it (its walls / tiles / a soft painted window glow) | a | sets_bath |
| THE LITTLE WINDOW: frame + sill, the golden-hour sky + far rooftops, **THE SUN DISC painted low in the pane** + its halo | a | sets_bath |
| clinic shell: teal walls + cream dado, floor + round rug, ceiling + flush light (off), THE EAR POSTER (round C-ear icon, no text), the evening window, a plant, a framed star picture | a | sets_clinic |
| porch: deck + steps, the house wall + window + door + flower box, the eave + corner posts (far from grandpa), the garden, far hills, **THE APPLE TREE + its branch** (leaves sway with flapAt.breeze), racing clouds (sunAt.clouds) | a | sets_porch |
| THE PORCH SUN DISC (world.ts draws it from LookDef; a places it via looks; it sinks 398-424) | a | looks.ts |
| all light: window pools + patches, haze, motes, rims; **THE EXAM LAMP's glow + pools (lampAt.on)**, the puck's pilot glow; the porch sunset haze + breeze motes; the mirror shimmer on "ears" 8 | a | lightfx / lightfx_place |
| THE VANITY + counter + doors (flat disc knobs) + THE BASIN + its LOW FLAT mixer puck (no spout) + THE TOWEL (folded on the counter) + soap dish + a little plant pot | b | props |
| THE CABINET, THE EXAM BENCH (solid plinth), the stool (solid drum), a side plant | b | props |
| THE ROCKING CHAIR (solid front apron, HIGH arm tops, cushions, wide rockers; tilts with rockAt) + a solid side table + a folded blanket | b | props |
| THE PHOTO ROW (5 frames + painted BEAN portraits at PHOTO_AGES, ears PHOTO_EARS; photosAt ping + wiggle) | b | body |
| THE BIRTHDAY CAKE + its STAND (short wide drum foot) + THE CANDLES + FLAMES (candlesAt) | b | body (cakeTopAt) |
| THE EXAM LAMP object (dome + wide drum base + lens) + THE SWITCH PUCK (lampAt.press / on) | b | body (lampLensAt, puckTopAt) |
| THE TALLY COUNTER (box + 3 digit windows, the roll; tallyAt) | b | body (tallyPtAt) |
| THE EAR RULER on the porch (earRulerAt) | b | body |
| THE LONGER TAPE, "0.2 mm / a year", "+1 cm", "GRAVITY" + its arrow (labelsAt) | b | ov_labels.tsx |
| THE LOUPE (loupeAt) | b | ov_loupe.tsx |
| THE TICK WIPE ×2 (wipeAt) | b | ov_wipe.tsx |
| BEAN (tee, joggers, socks, hair) + every face + pose; his REFLECTION (the mirrored card) | c | cast (hookAt / seriousAt / beanMoodAt / earScaleAt) |
| GRANDPA BEAN (white tuft, round glasses, cardigan; age blend), seated in the rocker (props' chair) | c | cast (ageAt / rockAt / flapAt / gravityAt / followAt) |
| THE APPLE (hanging from a's branch, falling, held) + its morph into THE FOLLOW SIGN (board + pole ONE piece) | c | cast (appleAt / followAt; appleAtW / signAt) |
| THE DOCTOR (coat, head mirror) + his SHORT FLAT RULER (held) + THE PATIENTS | c | cast_ea_doc (docAt / lampAt.press / measureAt) |
| startle ticks, the reflection's boing lines, candle "+1" chips, lamp click ticks, measure ticks, tally click ticks, breeze swooshes + leaves, lift dust puffs, the catch sparkle, the FOLLOW sparkle, THE POOF | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox ea_sets)
The sets / sets_layout / sets_bath / sets_clinic / sets_porch / looks / lightfx / lightfx_place headers are the spec.
- **THE BATHROOM:** cosy, generic, CLOSED; the mirror must read as a MIRROR (frame + a faint sheen + the mirrored half-room behind, matching
  the room's tiles + light) so the reflection card reads as BEAN's reflection; the little window screen-right of the mirror with the sun IN
  it; a calm wall behind the hook band.
- **THE CLINIC:** cosy, friendly, never scary or hospital-cold; no medical instruments on the walls; the poster is a cute icon.
- **THE PORCH:** a real porch + garden + far hills + sky; the apple tree's branch visibly holds the apple above-right of grandpa's head;
  nothing stick-like in front of grandpa (no railing posts in front of him).
- **Lightfx:** the lamp click 226 (soft warm glow, never a beam); THE YEARS FLY BY 398-424 (smooth, no flicker); the breeze motes in THE MEME.
  Never a veil over a face or a label. Check the watermark corner in every camera, glides too.

### b. INTERIOR / PROPS + overlays (sandbox ea_interior)
The body.ts / props.ts / ov_*.tsx headers are the spec. The gag machines are yours: THE PHOTO ROW, THE CAKE + CANDLES, THE EXAM LAMP + PUCK,
THE TALLY, THE EAR RULER, and the three overlays.
- Every label >= 6 % at its camera, SETTLED on its word. The tally "312" >= 6 % in C2queue.
- The basin has NO spout; the lamp has NO stem; the cake stand has NO stem; the rocker's front is a solid apron.
- The photos must read as BEAN at 5 ages with ears visibly growing (a uniform scale, cute round ears).

### c. CAST + FX (sandbox ea_cast)
The cast.ts / cast_ea_bean.ts / cast_ea_doc.ts / fx.ts headers are the spec.
- **BEAN standing:** rebuild on the channel kit (nbHead + the cast_bean ear() for the round C-ears, scaled by earScaleAt about EAR_PIVOT_DY;
  cuteEye; cast_rl_limb arms; mittens). The startle, the check, the deadpan brow, the alarmed candles, the lean. THE REFLECTION = the same
  drawing mirrored behind the glass (bigger ears; mirrors his pose).
- **GRANDPA:** the same BEAN aged (white tuft, round glasses, mustard cardigan; ageAt blends smoothly 398-419), seated in the rocker,
  tilting with rockAt; THE MEME (flapAt: flap, lift 0.025 m, turn, deadpan); the cup + catch + hold; mock-betrayed; the apple → FOLLOW sign
  + grin + nod; THE POOF. **Hands at chest height or above, always. NO cane.**
- **THE DOCTOR + PATIENTS:** wide round blobs (windowed cards), the tap on the puck ON 226, the flat ruler at ear height, the queue shuffle
  (exit screen-right), blinks.
- **FX:** see fx.ts. Never over eyes, never in the hook band 0-75 above .36, never in the watermark corner, never cut by a frame edge. No
  tube / worm shapes (breeze swooshes are short open arcs).

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN (whole face; the placeholder sits too far screen-left) + the reflection + the sun disc below .36; THE LONGER TAPE from his
  ear (TAPE_SCR); the LOOP landing 704-729.
- **C1photos / C1cake:** the photos + BEAN's glance; the candles + his ears + the mirror edge.
- **The push 196-216:** lands his ear on WIPE_SCR[0] at 206.
- **C2lamp / C2queue / C2ruler:** the tap + the lamp in one frame; every patient whole, the exiting patient out screen-right; "312" >= 6 %;
  the loupe + "0.2 mm" clear of faces.
- **C3porch / C3ear / C3meme:** the sun disc + clouds in the sky (screen-right, not in the watermark corner); the ear ruler; GRAVITY + the
  apple fall + the FOLLOW board without overlap; grandpa's ear on WIPE_SCR[1] at 694.
- CAP_Y per range (Ears.tsx).

## AUDIO (sound agent; audio = /home/user/ears-short/audio/mix.wav, muxed by out/runears.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/brainfuel-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: the **.py files ONLY**;
  NOT its wavs, mix.wav, stems, build.log or __pycache__) into **/home/user/ears-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction** (synth tones /
  noise only). No OS / app notification or phone-UI sound, no recognisable melody of any real song, lullaby, ad jingle, cartoon or game-show
  cue (no "Happy Birthday" melody: the candle count-up uses original "ting" notes). ORIGINAL melodies + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 729, DUR 24.3 s, N = 1166400 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1166400` and `abs(DUR - 729/30) < 1e-6`
  - **CUTS = [0, 216, 388, 704, 729]**. Key the cues off this brief, the beat grid below, and these story.ts exports: BEAT, BLINKS,
    hookAt, photosAt (PHOTO_PINGS), candlesAt (CANDLES), lampAt, measureAt (MEASURES), tallyAt, loupeAt, sunAt, ageAt, earRulerAt, flapAt,
    gravityAt, appleAt, followAt, labelsAt, wipeAt (WIPES). Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (23.28 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The pause is already in it
  ("year." ends 176, "Now" 226).

**Output and checks:**
- Write **mix.wav: exactly 1166400 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1166400).

**THE SCORE:**
- **The beat grid: 98.77 BPM** (story BPM; BEAT_P 18.225 frames). **Exactly 40 beats per 729-frame loop: beat b at b x 29160 samples**
  (BEAT_SAMPLES), so the loop is sample-exact. Frame 0 = a downbeat. Do NOT round the beat to whole frames; place notes on the sample grid.
- **Shot 1 (0-216): a bouncy ORIGINAL PIZZICATO + CELESTA + SOFT TUBA tune in a MAJOR key** (plucky pizz strings on the off-beats, a soft
  round tuba on the downbeats, a twinkly celesta melody; light brush-free percussion: a soft wood tick). Playful, curious, a little cheeky.
  - THE BREATH 176-226: the band thins to celesta + tuba, a soft rising shimmer into the wipe.
- **From THE LAMP CLICK 226 (shot 2): a MYSTERIOUS "SCIENCE" MARIMBA GROOVE** (a soft mallet ostinato in a minor-ish mode, a muted tuba
  pulse, a gentle shaker on the off-beats, a high celesta "discovery" sparkle on key words). Same BPM.
- **Shot 3 (388-704): a NOSTALGIC LITTLE WALTZ-FEEL for grandpa** (keep the 98.77 BPM grid: the waltz lilt is phrased in groups of three
  beats over it, or a 6/8 swing on the eighths; music-box celesta melody, warm tuba + pizz "oom-pah-pah"), warm and sweet.
  - THE YEARS FLY BY 398-424: a fast time-lapse whoosh + a rising-falling celesta glissando as the sun sinks.
  - THE MEME 505-570: the waltz drops to a hushed music-box line + the breeze; at the deadpan 546-570 near silence (one held soft tuba note).
  - FOLLOW 639: the waltz returns, cheeky.
  - 694-729: THE TICK WIPE + the bathroom tail: the shot-1 pizzicato tune returns and builds into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy cartoon SURPRISE "BOING" ON frame 0 under the hook text, on stem_hit, peaking in the first
40 ms: a springy synth boing (a fast pitch-bent sine with a wobble) + a soft low thump + a bright pizz-celesta stab. It is ALSO the loop
landing: 716-728 (the startle) builds into it.

**THE AMBIENCE (stem_amb):**
- THE BATHROOM golden (0-216, 704-729): a soft warm small-room tone + faint far outdoor evening air (filtered noise), loop-safe at 0 / 729.
- THE CLINIC (216-388): a quiet cosy room tone; after 226 the lamp's faint warm hum.
- THE PORCH (388-704): a gentle outdoor bed (soft filtered wind, distant leaf rustle; NO real birds, no recorded nature); the breeze swells
  508-566.

**Voice on top:**
- Duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration.
- Never mask a key word: your ears keep getting longer, your whole life, seriously, every single year / now the weird part, a doctor measured
  hundreds of ears, about a fifth of a millimeter a year / so by the time you're old, your ears are a whole centimeter longer / that's why
  grandpa's ears look huge, gravity is slowly stretching you, follow for more weird body facts.

**Cuts and the loop:**
- Gate everything at the hard cuts with a 3-4 ms gate. 216 + 704 are covered by the wipe's "tick-whoomf"; 388 is a hard switch from the
  clinic to the porch's outdoor bed + the waltz's first downbeat.
- **THE LOOP:** the last 0.3 s flows into frame 0's boing. No hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-24** | **THE SURPRISE BOING on frame 0** + the pizzicato tune + room tone; a soft glassy **MIRROR SHIMMER** (6-14) as the reflection's ears boing ON "ears" 8 (a smaller second boing) |
| **24-58** | THE LONGER TAPE pops 24-30 (a quick tape-measure "zzip" + a soft tick on 30); the ear check 28-50 (a soft cloth rustle); a tiny "boop" as his ears grow 26-34 |
| **58-100** | **THE PHOTO PINGS 62 / 66 / 70 / 74 / 78: five soft PHOTO-FRAME CLICKS** (little wooden clicks, each a celesta note climbing a major arpeggio) |
| **100-140** | **"Seriously" 108: the raised-brow sting** (a single cheeky pizz "plunk" + a tiny tuba "bwomp" on 106-108, the band drops out for the word) |
| **134-196** | the cake pops in 134-140 (a soft pop); **THE CANDLE "TING" COUNT-UP on every CANDLES frame 143 … 196** (16 bright little glassy "tings", rising in pitch, speeding up with the candles, original notes; each with a tiny "+1" sparkle) |
| **196-225** | the lean (soft rustle); **THE PUSH 196-216** (a soft rising whoosh) + **THE TICK WIPE 206-225** (a ruler "tick-tick-tick" ratchet swell + a soft yellow "whoomf" at full cover 212; HARD CUT 216 under it; a reverse shimmer as it opens 220-225) |
| **216-260** | the clinic room tone; the doctor's mitten on the puck 218-224 (a soft pat); **"Now" 226: THE LAMP CLICK** (a crisp switch click + a warm soft "hum-on" swell) + **the switch to the science marimba groove**; small kick |
| **258-320** | the ruler raise 258-266 (a light wooden slide); **RULER TICK BLIPS ON 272 / 282 / 293 / 304 / 314** (short clean high blips); **TALLY CLICKS 272 / 282** (a chunky mechanical counter clack) + **the TALLY ROLL 284-291** (a fast clicky reel) **settling with a "ding-clack" on 291**; the patients' happy hops off after each measure (soft synth "bwip"s, no voices) |
| **330-388** | THE LOUPE pops 332-338 (a glassy "pwing"); the "0.2 mm" label pop (a soft pop); a tiny bright sparkle as the gap highlights 338-344; the groove resolves toward 386 |
| **388-440** | HARD CUT 388: the porch bed + **the waltz downbeat**; the rocker's gentle creak-free wooden rock (soft low thuds on the rock); **THE YEARS FLY BY 398-424: a TIME-LAPSE WHOOSH** (a long airy sweep, clouds rushing) + a celesta glissando; "old" 421 a warm tuba note |
| **440-500** | THE EAR RULER slides in 442-450 (a soft slide); a gentle "boop" as his ears grow 452-466; "+1 cm" pops 452-458 (a soft pop) |
| **505-570** | **THE MEME: the BREEZE** (508-566, a soft swelling wind) + **SOFT WING-FLAPS** (512-562, gentle papery "fwup-fwup" flaps synced to the ear flaps, ~3 per second) + **THE LIFT "BLOOP" ON 530-532** (a soft rising bubbly bloop) + a soft settle "bwomp" 552; the turn to the lens 538-546 (near silence); the deadpan 546-570 (one held soft tuba note) |
| **563-640** | "GRAVITY" pops 563-569 (a low soft "dwoom"); the look up 572-584; **THE APPLE DROP 584-598** (a descending celesta slide-whistle-free glissando) + **a SOFT APPLE CATCH THUD ON 598** (a muffled soft thud into the mittens: NO bonk); the mock-betrayed beat 600-632 (a sad little two-note tuba "wah-wah", original); "stretching" 600-613 a tiny stretchy "boop" |
| **634-694** | **"Follow" 639: the apple → sign sparkle** (a bright little twinkle, 634-640) + the waltz back, cheeky; the nod 650-666 (two soft pizz plucks); **THE POOF 686-694** (a soft puff) |
| **694-729** | **THE TICK WIPE 694-713** (the ratchet swell + whoomf; CUT 704 under it); the bathroom tail: the pizzicato tune returns; young BEAN's lean 706-716 (soft rustle) + the startle 716-724 builds into frame 0's boing (THE LOOP) |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.ea.json | grep -v TS6133 | grep -E 'videos/ears|ea_'
```

It must print nothing. tsconfig.ea.json includes src/videos/ears and src/sandboxes/ea_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/ea_<name>/index.tsx COMP=EarsShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/ears/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time.
- Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook | 0 / 8 / 31 / 50 |
| the photos | 70 / 78 |
| Seriously | 108 |
| the candles | 150 / 164 / 196 |
| the wipe 1 | 208 / 216 / 222 |
| THE LAMP CLICK | 226 / 240 |
| the measuring + tally | 272 / 293 / 310 |
| the loupe | 350 / 366 |
| THE YEARS FLY BY | 396 / 410 / 421 |
| "+1 cm" | 470 |
| THE MEME | 520 / 532 / 556 |
| GRAVITY + the apple | 571 / 590 / 598 / 612 |
| FOLLOW | 650 |
| the poof | 690 |
| the wipe 2 + the loop | 696 / 704 / 712 / 720 / 728 |
