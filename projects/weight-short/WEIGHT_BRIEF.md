# "Breathe It Out" (overnight weight loss + where fat goes): build brief (shared by all agents)

Bean Stories short #36. Vertical cartoon science short, 31.67 s (TOTAL **950 frames @ 30 fps** = `WEIGHT_FRAMES`; voice 30.56 s,
last word "facts." 900-915 + a ~1.2 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Nose Shifts" (src/videos/nostril, brief /home/user/lookmatch/NOSTRIL_BRIEF.md). **READ THE QA:
/home/user/lookmatch/BUTTERFLY_QA_A.md + BUTTERFLY_QA_B.md (+ any NOSTRIL_QA_* / DEJA_QA_* / NOSE_QA_*): every finding there is a
mistake you must not repeat** (the "Lessons" list below is the short version). Same post chain, look/light system, captions, watermark,
BEAN, and the kits (already copied in from nostril's FINAL versions: sets_kit / sets_tex / sets_btex / sets_dzkit / sets_dztex /
sets_paint / sets_mat / sets_ph / lightfx_kit / cast_kit / cast_bean / cast_hb / cast_yawn / cast_body / cast_folk / cast_officer /
cast_editor / **cast_nb** (nostril's BEAN: pyjamas "pj", bed hair, POSES you / shrug / up / two, the LYING drawing nbBed) / **cast_crew**
(the TEAL + ORANGE crew beans) / fx_draw / fx_pop / fx_cards / fx_nose / fx_port / fx_cam / body_kit / body_mat / body_tex / props_tex /
props_draw; fx_vision.tsx = butterfly's TummyIris). Copy in (READ-ONLY sources) whatever else fits, under your own file prefixes:
- **nostril** (the latest everything): sets_hq.ts (NOSE HQ = the FAT LAB's shell), sets_bed.ts + lightfx_place.ts (the night bedroom,
  moon shaft, lamp halo, the haze guards), body_*.ts (crisp Dyn canvases, the side-on lever), cast.ts (BEAN lying on his side, workers).
- **tall** sets_room.ts (BEAN's BEDROOM: window, moon, star curtains); **butterfly** fx_vision.tsx / body_gut.ts; **freeze** (a gym
  hall); **nose** cast_nose.ts (the pyjamas + the foreshortened "YOU" point); **yawn / hangry / dizzy** (crew beans, labs).

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black
ink lines. Family-friendly (fat is a CUTE yellow blob character, never gross; no body-shaming: BEAN is happy, the joke is the science).
Every character GENERIC. **No real people, no likenesses, no real logos / brands / product names / platform UI** (a GENERIC bathroom
scale, a GENERIC gym + treadmill: no chain's look; the FOLLOW badge is a generic rounded pill with a drawn "+"). ZERO glitches (renders
unattended). **Backgrounds SHARP, not blurry.** Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in
Weight.tsx; CAP_Y per frame range; **CAP_WORDS snaps the words that start on a hard cut to switch exactly on the cut frame AND pulls the
previous word off**: cuts 119, 235, 464, 689, 751). **Emoji are DRAWN, never typed** (headless Chrome has no emoji font).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange, PERSONAL, CHECKABLE fact ("You're lighter in the morning than when you went to bed."): the VIRAL
   formula = a claim about YOUR body the viewer can TEST. **"Weigh yourself tonight... then again tomorrow." = THE WEIGH-IN: a big
   readable scale DISPLAY (digits >= 6 % of the frame height), 70.0 tonight -> 69.5 tomorrow, a CLEAR drop**, shown as a MATCH CUT (the
   same framing at 119: night -> dawn). Climbing to ONE twist: **fat doesn't melt or burn away: MOST of it leaves as CARBON DIOXIDE: you
   literally BREATHE OUT your fat.** Button: "So yes... the gym is just fancy breathing." Facts (/home/user/weight-short/SCRIPT.md):
   overnight mass drop = mostly insensible water loss (breath vapour + sweat) + exhaled CO2 (a few hundred g, up to ~1 kg: 0.5 kg is
   inside the range); ~84 % of metabolised fat leaves as CO2 via the lungs, ~16 % as water (Meerman & Brown, BMJ 2014): **"MOST", never
   "all"** (the last two trios in shot 9 are WATER drops: the 16 %).
2. CAMERA: few cuts. Travel, LAND, then the key word on a still camera. Glides (**>= 18 frames, eased, the subject in frame on EVERY
   frame: no whips**) + 5 HARD CUTS (**119** "then" the DAWN MATCH CUT on the scale; **235** "Out" night, BEAN asleep; **464 THE TURN**;
   **689 THE PEAK**; **751** "So" the gym) + 4 SEAMLESS shot changes (**76** the hook glides onto the scale; **271** + **392** in the
   sleeping bedroom (one camera timeline 235-464); **628** in the fat lab (one camera timeline 509-689)) + 1 **TUMMY IRIS** (495-509:
   a circle opens from BEAN's tummy onto THE FAT LAB inside him).
3. LIGHT: low sun, long shadows, blue shade, haze. The bedroom at NIGHT (cool moonlight through the window, a warm bedside lamp) ->
   DAWN (curtains CLOSED: a blue gloom, ONE warm sliver through the curtain gap, BEAN's flashlight) -> NIGHT (the sleep; the moon ARCS
   across the window in the time-lapse 395-440) -> **THE TURN "Now the weird part" (464, HARD CUT in, a STILL camera): BEAN springs up on
   his bed and FLINGS THE CURTAINS OPEN, side to side IN THE PICTURE PLANE (466-474): the low MORNING SUN FLOODS IN (LOOK_RAMPS dawn ->
   morning 468-486): long golden window shafts across the bed + floor toward the camera, blue shade, warm haze. The cause (his hands on
   the curtains) and the effect (the shafts) in ONE still frame.** -> THE FAT LAB (warm pink, the morning sun pouring DOWN THE WINDPIPE:
   golden shafts across the lab floor) -> THE PEAK (the sunny bedroom, hotter) -> THE GYM (the low sun through tall LEFT windows, long
   shadows, haze).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **HARD CUT in at 689 ("You literally breathe out your fat."): BEAN
   close-up (head >= 35 % of the frame), cheeks HUGELY puffed, eyes bulging (689-698), then BLOWING a huge curling puff to screen-right
   (698-745): a PARADE of little FAT BLOBS that MORPH mid-air into CO2 BUBBLE TRIOS (one black C + two red O's with faces) and WAVE
   GOODBYE as they float up + off the frame edge. Held to the HARD CUT OUT at 751 (it never fades; nothing born after 736, so the parade
   is EMPTYING, not cut). Clean exit: no dark empty backing board, no half-faded second head.**

## Lessons from the butterfly + nostril QA (binding)
- **Captions off faces + key reads; no previous word on a cut frame** (CAP_WORDS handles 119, 235, 464, 689, 751; check those + the
  iris end 509). CAP_Y per range (Weight.tsx): 0-76 .86, 76-235 .90, 235-271 .30 (above his sleeping face), 271-464 .12 (top: the
  conga + jar are low), 464-509 .88, 509-689 .90, 689-751 .88, 751-950 .88. The cam pass re-checks each against faces + the display.
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays CLEAR** of anything readable on EVERY frame: the scale
  display, the "?" (shot 3), the alarm clock, the JAR's "0.5 kg", the "FAT" tag, the NOPE stamps, the CO2 board + EXIT sign, the GYM sign
  / banner, the FOLLOW badge (top-CENTRE / right).
- **Everything readable fully INSIDE the frame on every frame it is on**, anchored toward screen-centre, held >= 10 frames, **text >= 6 %
  of the frame height** (see "Key reads"). Bubbles / signs / badges inside the frame.
- **Characters fully in frame, FEET ON THE GROUND** (floors at y 0; BEAN on the scale platform SCALE_TOP; standing ON the mattress at
  TURN_STAND (y = BED_Y) in the turn; on the treadmill belt TREAD_Y; the blob ON the table top TABLE_Y; the droplets ON the duvet / rug),
  ARMS PRESENT on their key words; **no props over faces** (the flashlight low, the hair dryer side-on below the worker's face, the
  marshmallow stick beside the blob, the NOPE stamps BESIDE the blob).
- **No arm-pose snaps / hand swaps** (cast_hb solveArm, a fixed elbow side; pose changes cross-fade along a path >= 8 frames; **hands
  never leave the frame mid-gesture**: the "YOU" point, the thumb at the bed, the curtain fling (his hands RIDE props.curtainEdge), the
  tummy pat, the thumbs-up, the point UP at the badge).
- **The key action READS at phone size, staged SIDE-ON / in the picture plane**: the curtain fling is side to side across the window;
  the hair dryer blasts side-on (left -> right); the campfire is in front of the blob, the marshmallow held out sideways; the conga runs
  ACROSS the frame (left along the duvet edge, then DOWN the drape); the treadmill seen square with BEAN facing us; the STOP slap is a big
  hand onto a big red button beside him.
- **No early gag reveal**: the display is dark until 78 and reads 70.0 only from 95; 69.5 only from 152; the "-0.5" runner only from 154;
  the JAR exists only in 4-6 and is empty at 235; the "FAT" tag is face-down until 526; NOPE only at 567 / 596; the CO2 board unlit +
  UNREADABLE until 652; no meme before 689; the banner rolled up (unreadable) until 806; the FOLLOW badge from 852.
- **A visible cause for every light change**: night lamp + moon (window); dawn = the curtain gap sliver + the flashlight; THE TURN =
  the curtain fling (in frame); the lab = the windpipe's sun; the CO2 board lights when the trios arrive.
- **Haze / glow must NOT wash characters out**: guard a cylinder round every character (soles to head, r ~0.35) in every lightfx layer;
  no face shadow seams; no hard glow edge across a face.
- **Gestures read correctly**: the "YOU" point = the foreshortened point at the lens; the thumbs-up = cast_hb "thumbup" (thumb UP); the
  point UP at the badge = straight up; the shrug = both palms up.
- **Clean meme exit** (above); small-part two-drawing alternations only (cheeks, sweat, quake) on frame PAIRS, never a strobe.
- **No flat single-colour portal frames; wipes / irises ease <= 12 % of the frame per frame**: THE TUMMY IRIS carries a RICH rim (pyjama
  fabric edge, a stitched hem, a button, ink both sides), never a flat ring.
- **No catwalks / poles / rails through bodies**: the treadmill side rails FLANK BEAN at hip height (his arms swing outside / above them),
  the display column stands BESIDE him, the lab table's legs never cross a worker, the windpipe never crosses a trio.
- **BIG gag props**: the display digits, the jar + its "0.5 kg" line, the hair dryer (huge, cartoony), the campfire + marshmallow, the
  NOPE stamps (>= 8 %), the windpipe + EXIT, the GYM sign + banner, the STOP button.
- **No coplanar faces / z-fighting**: signs >= 1-2 cm off their boards / walls; the display face >= 5 mm proud of its housing; the
  clock's face + hands >= 5 mm apart.
- Plus: no near-lens fly-bys; no fx over eyes / mouths (the breath puffs + the parade come OUT of the mouth to the side, never across
  the eyes); pad every card that reaches / points / waves (no limb cut by a canvas edge); one shared drawing per thing (a droplet, a CO2
  trio, a fat blob, a Z); every show condition a closed frame range.

## Read first
- Script/facts: /home/user/weight-short/SCRIPT.md; words: /home/user/weight-short/voice/words.json (-> **words.ts**, generated: W = word
  starts (s), WE = ends, WF = start frames, WEF = end frames; keys ASCII-folded + lower-cased: `youre`; repeats get suffixes: in2,
  the2/the3, it2-it5, out2/out3, a2, little2, and2, when2, you2/you3, doesnt2, of2, fat2, your2, weird2).
- Timeline + contracts: **src/videos/weight/story.ts** (header = the three places; BEAT; SHOTS; LOOK_RAMPS; SUN_FROM; IRIS / irisAt /
  layersAt; the state functions; contract points; palettes; CAMS). Key everything off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws `castAt()`
  cards + `fxAt()` cards. Composition = Weight.tsx (layersAt: during the iris 495-509 TWO shot layers render, shot 8 clipped to a CSS
  circle; fx_vision `TummyIris` on the rim; the peak flash at 689). Card near-cull: cards closer than 0.6 m (x scale) to the camera are
  dropped EXCEPT keys starting "bean". A card with `yaw` undefined faces the camera. **No character card receives sun shadows; a cast card
  key containing "|noshadow" casts none either.** Modules hide groups by SHOTS[id-1].place.
- **One timeline per run of seamless shots**: the bedtime 1-2 (`inBedtime`, seamless at 76); THE SLEEP 4-5-6 (`inSleep`, seamless at
  271 + 392: sleepAt / dropAt / jarFill / congaClock are functions of the global frame); THE FAT LAB 8-9 (`inLab`, seamless at 628).
  Check the pairs 75/76, 270/271, 391/392, 627/628.
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there.** Captions per Weight.tsx CAP_Y.
- Quality bar: /home/user/nostril-short/nose_shifts_2k.mp4, /home/user/butterfly-short/gut_texts_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 100 (BEAN + the display "70.0" at night), 300 (the conga: BEAN lying, the
  droplets, the jar "0.5 kg"), 560 (the fat lab placeholder). Placeholders everywhere EXCEPT BEAN (cast_nb) and the kits. **The first-pass
  cameras are rough** (100: BEAN's head + the display clipped by the frame; 560: the orange worker at the right edge): the cam pass fixes
  them; frame your work against the CONTRACT points, not the current framing.
- Fast typecheck: `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.wt.json 2>&1 | grep -v TS6133 | grep "wt_<name>"`
  (the full-project tsc can OOM: never run it).

## Places (separate world offsets; full layout in the story.ts contract block + sets_layout.ts)
| place | offset | what |
|---|---|---|
| BED | (0,0,0) | **BEAN's BEDROOM** (shots 1-7 + 10 THE PEAK). Room ROOM_HW 3 (x +-3), ROOM_H 2.8, back wall ROOM_BACK -2.45. **The bed side-on against the back wall** BED_C (0,0,-1.85), BED_W 2 x BED_D 1, mattress top BED_Y 0.5, the PILLOW PILLOW_L (0.72,0.6,-1.85) (head end screen-RIGHT). **The WINDOW over the bed** WINDOW_L (0,1.6,-2.45), WINDOW_W 1.3 x WINDOW_H 1.15, CURTAINS on a rail at CURTAIN_Y 2.3 (`curtainOpen`: OPEN at night, CLOSED at dawn (3 + the start of 7), flung open 466-474). The bedside table NIGHTSTAND_L (1.4,0,-2) top NIGHTSTAND_Y 0.6, the ALARM clock ALARM_L (1.3,0.6,-1.92). **THE SCALE** on the rug screen-left SCALE_L (-1.55,0,-0.95), platform top SCALE_TOP 0.07 (BEAN stands at SCALE_STAND); **its DISPLAY on a column beside him** DISPLAY_L (-1.05,1.05,-0.9), DISPLAY_W 0.56 x DISPLAY_H 0.3 (the runner pops out of its top + dashes along RUN_PATH). SEARCH_L (-0.75,0,-1) (BEAN kneels with the flashlight at the bed's foot). Asleep: head HEADLIE_L (0.7,0.8,-1.65), mouth MOUTHLIE_L (0.58,0.74,-1.55). **THE JAR** JAR_L (0.12,0,-0.95), JAR_R 0.17, JAR_H 0.5 (shots 4-6 only; a little ladder on its left side). CONGA_PATH: mouth -> the duvet's front edge (leftward) -> slide down the drape -> the rug -> up the ladder -> plop. THE TURN: BEAN stands ON the mattress at TURN_STAND (0,0.5,-1.85), tummy TUMMY_L (0,1.12,-1.8) = THE IRIS centre. THE PEAK: BEAN stands at BEANM_L (-0.2,0,-0.9) in front of the sunny window. BEDD camera space. |
| LAB | (1000,0,0) | **THE FAT LAB inside BEAN** (shots 8, 9): nostril's NOSE HQ shell re-dressed as a cosy pink lab (LAB_HW 4, LAB_H 4.6, back wall LAB_BACK -3.4). THE LAB TABLE TABLE_L (-0.25,0,-1.7) TABLE_W 1.5 x TABLE_D 0.8, top TABLE_Y 0.85; **THE FAT BLOB** sits on it BLOB_L (-0.3,0.85,-1.75), BLOB_H 0.75. The TEAL worker WORKA_L (-1.45,0,-1.45) (the HAIR DRYER, aimed side-on toward +x), the ORANGE worker WORKB_L (0.95,0,-1.3) (the CAMPFIRE tray FIRE_L (0.12,0.85,-1.5) on the table). **THE WINDPIPE** PIPE_L (1.75,0,-2.75) R 0.6: a clear-walled ribbed pink tube rising through the ceiling at the back right (the morning sun pours DOWN it), an arched DOOR at its base facing the camera (PIPEDOOR_L), the "CO2" board on it CO2SIGN_L (1.7,2.05,-2.07) 0.95 x 0.5, the EXIT sign EXIT_L (1.7,3.3,-2.09). The trios march TRIO_PATH (blob -> table edge -> floor -> the door -> up the pipe). LABD camera space. |
| GYM | (2000,0,0) | **A GENERIC GYM** (shot 11): a hall GYM_HW 4, GYM_H 4.2, back wall GYM_BACK -3.4, tall windows in the LEFT wall (the low sun from screen-left). The big wall sign GYMSIGN_L (0,2.75,-3.36) GYMSIGN_W 2.4 x GYMSIGN_H 1.5 ("GYM", then the BANNER unrolls over it). **THE TREADMILL** TREAD_L (0,0,-1.5) facing the camera, belt top TREAD_Y 0.2, BEAN at TREAD_STAND (0,0.2,-1.45); the side rails at hip height FLANK him; the big red STOP button STOPBTN_L (0.62,1.0,-1.3) on a post screen-right. GYMD camera space. |

## Shot table
| shot | frames | place | look | cut in | beats |
|---|---|---|---|---|---|
| 1 HOOK | 0-76 | bed | night | start | BEAN in pyjamas ON THE SCALE at bedtime, frame 0 already POINTING at the lens ("YOU'RE" 0-8); THE MORNING BUBBLE (9-66: a tiny sunny window, tiny BEAN floating up off a tiny scale + an up-arrow); the thumb at his bed (36-52), a yawn (52-66) |
| 2 TONIGHT | 76-119 | bed | night | seamless 76 | the glide onto THE SCALE (BEAN full figure + the big display): the display wakes (78-84), rolls, LANDS 70.0 at 95; a satisfied nod |
| 3 TOMORROW | 119-235 | bed | dawn | **HARD 119 (match cut)** | the SAME framing at dawn: curtains closed, bed hair, the display 70.0 (126) COUNTS DOWN to **69.5** (136-152, 3-frame ticks); the eye-pop (154-160); the "-0.5" RUNNER pops out, salutes + DASHES off screen-right (154-190) on "GONE" (162); the glide wider (172-192); the FLASHLIGHT search under the bed (190-212); the baffled shrug + "?" (212-234) |
| 4 MOUTH | 235-271 | bed | night | **HARD 235** | close on his sleeping face: a soft breath puff leaves his mouth on each exhale (breath cycle 32 frames from 236) |
| 5 CONGA | 271-392 | bed | night | seamless 271 | the glide back to the conga medium: each exhale puffs out WATER-DROPLET characters (groups of 3 at 284 / 316 / 348 / 380) that CONGA along the duvet, slide down the drape + march up the ladder into THE JAR; SWEAT drops hop off his forehead (348-360) + join in (362-381) |
| 6 ADDS UP | 392-464 | bed | night | seamless 392 | THE TIME-LAPSE (395-440: the moon arcs across the window, the alarm clock spins 23:00 -> 6:30, the conga streams at 3.2x); THE JAR fills to its "0.5 kg" line on "UP" (437) + DING (437-445) |
| 7 TURN | 464-509 | bed | dawn -> morning 468-486 | **HARD 464** | a STILL frame: BEAN springs up ON his bed, grabs both curtains (464-467) + FLINGS them open (466-474, overshoot 472-476): the sun floods in; a squint, a sly lean to the lens (476-490); he pats his tummy (486-496): THE TUMMY IRIS (495-509) |
| 8 FAT LAB | 509-628 | lab | lab | iris 495-509 | the FAT BLOB on the lab table waves hello; its "FAT" tag flips up (524-532) on "fat" (529); "doesn't MELT": the TEAL worker's giant HAIR DRYER (552-578): the blob just sunbathes, sunglasses: **NOPE** stamp (565-586); "doesn't BURN AWAY": the ORANGE worker's CAMPFIRE (582-622): the blob roasts a marshmallow: **NOPE** (594-616) |
| 9 CO2 | 628-689 | lab | lab | seamless 628 | "MOST of it": the blob takes a big breath (628-640), **POOF** (640-646): it becomes CO2 TRIOS (12, born 641 + 2.5 i; the last two are WATER drops) that march into + up THE WINDPIPE; the "CO2" board lights (652-660); the EXIT sign blinks (660-668); the glide to the pipe (612-632) |
| 10 PEAK | 689-751 | bed | meme | **HARD 689 + flash** | THE MEME (rule 4): cheeks puffed (689-698), THE BLOW (698-745): the PARADE (12, born 698-736, 30-frame life, blob -> trio morph, waving bye), sweat, quake; held to the hard cut |
| 11 BUTTON | 751-950 | gym | gym | **HARD 751** | BEAN jogging on the treadmill, panting little CO2 puffs; a nod at the "GYM" sign (788-798); two trios fly up + unroll the BANNER "FANCY / BREATHING / CLUB" over it (806-822); a wheezy thumbs-up (824-846); he slaps STOP (846-852), the belt stops (852-860); the FOLLOW badge (852-860, then a slow pulse); he points UP at it (856-868); the wink (880-890); hold to 950 |

## Beat list (frame per key word; story.ts W / WF / BEAT; word ends in WEF)
you're 0 | lighter 9 | morning 23 | bed 52 | weigh 76 | tonight 95 | then 119 | again 126 | tomorrow 134 | gone 162 | where 190 | go 204 |
out 235 | mouth 247 | every 271 | breath 282 | carries 291 | water 313 | a 342 | sweat 353 | joins 362 | in 371 | and 392 | all 398 |
night 403 | long 410 | adds 428 | up 437 | now 464 | the 470 | weird 474 | part 482 | when 509 | lose 521 | fat 529 | it 552 | melt 567 |
burn 596 | away 601 | most 628 | leaves 640 | as 649 | carbon 653 | dioxide 662 | you 689 | literally 696 | breathe 709 | out 719 | fat 728 |
so 751 | yes 758 | the 785 | gym 790 | fancy 806 | breathing 817 | follow 858 | facts 900 (ends 915).

## THE WEIGH-IN (rule 1: the viral read)
scaleAt(id, t): `lit` (display on 78-84), `value`, `text` ("70.0" lands at 95; shot 3 shows 70.0 from 119, counts 70.0 -> 69.5 in 0.1
steps on 3-frame ticks 136-152), `land` (the landing glow pulse). **The digits are the hero: >= 6 % of the frame height in C2scale +
the match cut, fully in frame, never in the watermark corner, never under a caption** (CAP_Y .90 in 76-235). Same camera on 118/119:
only the light, the curtains, BEAN's hair + face, and the digits change. The "-0.5" runner (runnerAt) is a little cartoon chip with legs.

## THE TURN: frame 464 (rule 3)
C7turn is STILL 464-484: BEAN standing ON the mattress (feet on BED_Y), both hands ON the curtains' inner edges (props.curtainEdge),
the window between them, the bed, the floor where the shafts land, all in ONE frame. The curtains swing side to side IN THE PICTURE
PLANE (466-474, overshoot 472-476); the look ramps dawn -> morning 468-486; the shafts + haze grow WITH the opening (lightfx reads
curtainOpen). His face stays readable against the bright window (a warm bounce / rim on BEAN; the shafts guarded off his face). "part."
leaves the captions at 495 (the iris).

## Key reads (>= sizes at phone size; check in the named cameras)
the "YOU" point at the lens on frame 0 (C1hook); the MORNING bubble's tiny scene (C1hook); **the display "70.0" / "69.5" >= 6 %**
(C2scale + the match cut); the "-0.5" runner (>= 5 % tall); the "?" >= 6 % (C3search); the breath puff (C4mouth); **the droplets >= 5 %
of the frame height each** (C5conga) + their faces; the JAR + "0.5 kg" >= 6 % (C6night); the alarm clock's spinning hands; THE TURN
(C7turn, above); the "FAT" tag >= 6 %; the hair dryer + the wind; NOPE >= 8 %; the campfire + marshmallow; the POOF; the trios (>= 5 %
each) + the "CO2" board >= 6 % + EXIT; the meme head >= 35 % (C10meme) + the parade items >= 6 %; the GYM sign; "FANCY" / "BREATHING" /
"CLUB" >= 6 % each (C11gym); the STOP button; "FOLLOW" >= 6 %.

## Contract exports (code against these names; the lead merges)
- story.ts (lead): `TOTAL` (950), `MIX_SAMPLES` (1520000), `FPS`, `BEAT`, `FLASHES` ([689]), `SHOTS`, `shotAt`, `XFADE` ({}),
  `LOOK_RAMPS` ([dawn -> morning 468-486 bed]), `SUN_FROM` ({2:1, 4:1, 5:1, 6:1, 9:8, 10:7}), `Look` ("night" | "dawn" | "morning" |
  "lab" | "meme" | "gym"), `Place` ("bed" | "lab" | "gym"), `inBedtime`, `inSleep`, `inLab`, `inBed`, `keys`, `beat2`, `smooth`, `glide`,
  `clamp01`, `alongXZ`, `polyLen`, `along3`; overlays: `IRIS` ({into 8, f0 495, f1 509, c [0.5,0.5], rim 70}) / `irisAt(f)` / `layersAt(f)`;
  state (sleepAt.jar = the jar fill; congaClock / dropBorn / WALK are module-private): `bedAt` (you, bubble, thumb, yawn, lookDown, nod, sleepy, pop, follow, walk, peek, sweep, shrug, q), `scaleAt` (lit, value, text,
  land), `runnerAt` (pop, salute, run, leg, on), `sleepAt` (breath, exhale, sweat, lapse, jar, moonU, clock, ding), 
  `N_WATER` 12, `N_SWEAT` 4, `N_DROPS`, `dropAt(i, f)` ({u, on, kind, step}), `turnAt` (grab, fling,
  sun, squint, lean, tummy, pat), `curtainOpen(id, t)`, `labAt` (hello, tag, dryer, blast, nope1, fire, marsh, nope2, inhale, poof, co2,
  exit, workers, flame), `N_TRIOS` 12 + `trioAt(i, f)` ({u, on, step, wave, water}), `memeAt` (meme, puff, blow, quake, sweat, bulge),
  `N_PARADE` 12 + `paradeAt(i, f)` ({u, morph, wave, on, lane}), `gymAt` (run, belt, pant, nod, banner, thumb, stop, badge, point, wink);
  palettes `EYE_PAL`, `BF_PAL`, `WT_PAL`, `NC_PAL` (compat); every contract point in "Places"; `CAMS`, `RIDE`, `PORTAL_SPANS` ([]),
  `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `BEDD`, `LABD`, `GYMD`, `worldSun`, `rigAt`, `class Sets` (BedShell, LabShell, GymShell); looks.ts
  `LookDef`, `LOOKS` (all 6), `SunKey` ("moon" | "dawn" | "sun" | "lab" | "gym"), `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK`
  (sun, motes, haze, moon, lamp, sliver, pipe), `fkAt`, `class LightFx` (lightfx_place `BedFx`, `LabFx`, `GymFx`).
- body.ts (b): `SCALE_AT`, `DISPLAY_AT`, `DISPLAY_TOP`, `JAR_AT`, `JAR_MOUTH`, `jarLevelY(id, t)`, `FIRE_AT`, `PIPEDOOR_AT`, `CO2SIGN_AT`,
  `EXIT_AT`, `TREAD_AT`, `BELT_AT`, `STOPBTN_AT`, `class Body`.
- props.ts (b): `BED_AT`, `PILLOW_AT`, `curtainEdge(id, t, side)`, `ALARM_AT`, `alarmHours(id, t)`, `LAMP_AT`, `lampOn(id, t)`,
  `TABLE_AT`, `GYMSIGN_AT`, `bannerCorners(id, t)`, `bannerDrop(id, t)`, `class Props`.
- cast.ts (c): `castAt(id, t, cam, light)`, `Who` ("bean" | "teal" | "orange" | "blob"), `headAt(id, t, who?)`, `mouthAt(id, t)` (BEAN's
  drawn mouth: the breath puffs, the conga start + the parade aim there), `tummyAt(id, t)` (the iris centre), `handAt(id, t, who?)`,
  `BEAN_SC` (0.95), `beanAt(id, t)` (soles), `WORKER_SC`, `workerAt(id, t, "teal" | "orange")`, `BLOB_SC`, `blobAt(id, t)`, `runnerPos(id, t)`,
  `dropPos(i, f)`, `trioPos(i, f)`.
- fx.ts (c): `fxAt(id, t, cam): FxPlace[]`; fx_vision.tsx `TummyIris({f, r, cx, cy})`.

## Looks (looks.ts; first pass in place)
night (cool moonlight from the window, a warm lamp pool, blue shade; faces READABLE, never black) -> HARD CUT dawn (a blue gloom, the
warm curtain-gap sliver, the flashlight cone) -> HARD CUT night -> HARD CUT dawn -> **morning (THE TURN 468-486: low golden sun
through the window, long shafts toward the camera, blue shade, warm haze)** -> iris lab (warm pink, golden shafts down the windpipe, blue
shade in the corners) -> HARD CUT meme (the sunny bedroom, hotter + saturated) -> HARD CUT gym (low sun from screen-left through tall
windows, long shadows across the floor, haze). SUN GROUPS (SUN_BEARING / SUN_EL): moon 252 / 30; dawn 266 / 5; sun 262 / 12 (through
the window behind the bed: backlight toward the camera); lab 285 / 40 (down the pipe); gym 196 / 11. **"morning" must be visibly
warmer + brighter than "dawn" by 486; the shafts the brightest thing, BEAN's face still readable.**

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/wt_<name>/videos/weight/` (already created from the base; merge base =
/home/user/lookmatch/weight_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit story.ts /
world.ts / Weight.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W / WF / WE / BEAT and
tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code against the names; the lead
merges. Do NOT touch src/videos/weight (the lead's base), src/videos/nostril or any other short (copy what you reuse INTO your sandbox
under your own prefix), or any other sandbox. Keep CPU use modest (three builders share the machine).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | wt_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_bed / sets_lab / sets_gym (placeholders), sets_kit, sets_tex, sets_btex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_ph), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | wt_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tex, props_draw) |
| c CAST + FX | wt_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_hb, cast_kit, cast_yawn, cast_body, cast_folk, cast_officer, cast_editor, cast_nb, cast_crew), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_cam, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox wt_sets)
Story state you read: curtainOpen + turnAt.sun (THE TURN), sleepAt (moonU, lapse), labAt (co2), gymAt, LOOK_RAMPS. Each sets_*.ts
placeholder has a BUILD header: follow it.
- **THE BEDROOM (sets_bed.ts; BEDD)**: tall's sets_room + nostril's sets_bed are the model: a cosy kid's bedroom, the big window OVER the
  bed (a real hole in the back wall: the night sky + stars + THE MOON on sleepAt.moonU (arcing across in the time-lapse 395-440); at dawn
  a pale blue pre-dawn sky; in the morning a low golden sun + a soft garden/roofs view, SHARP), glow-in-the-dark ceiling stars, a rug
  (the scale + the jar stand on it), a toy shelf. **Calm plain wall areas behind BEAN's head** in C1hook / C2scale (the display column
  sits screen-right of him) and C10meme (the parade flies screen-right: keep that region calm + bright). Rigs: night, dawn, morning, meme.
- **THE FAT LAB (sets_lab.ts; LABD)**: nostril's sets_hq re-dressed: warm pink plaster + honey wainscot, soft "tummy" vaults, brass lamps,
  side-wall shelves of beakers; **THE WINDPIPE** (a big clear-walled ribbed pink tube at PIPE_L rising through the ceiling: the sun
  pours DOWN it; its arched door at the base; keep its front face clear for body's CO2 board + EXIT sign). Rig: lab.
- **THE GYM (sets_gym.ts; GYMD)**: a bright generic gym hall: a wood floor, pale walls with a coloured stripe, TALL LEFT WINDOWS (the low
  sun + long window shadows across the floor), mirrors only if they reflect nothing wrong (prefer none). **The back wall around the sign
  calm** (body/props put the sign + banner there; the top-centre / right of C11gym stays calm for the FOLLOW badge). Rig: gym.
- **LOOKS (looks.ts)**: tune all 6 per RULE 3 (first pass in the file).
- **LIGHTFX (lightfx.ts + lightfx_place.ts BedFx / LabFx / GymFx, all NOINK, transparent, depthWrite false)**: the moon shaft + the lamp
  halo (night); the curtain-gap SLIVER + dust (dawn); THE TURN's window SHAFTS + motes + haze growing with curtainOpen (no pop); the
  pipe's golden shafts + motes (lab); the gym's window shafts + haze. **Guard every character (soles-to-head cylinder) + every readable
  sign: haze never washes anyone out.** Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox wt_interior)
Story state: scaleAt, sleepAt (clock, jar, ding), curtainOpen, labAt (co2, exit, fire, flame), gymAt (belt, banner, stop),
WT_PAL. Technique: nostril's body_*.ts (crisp Dyn canvases, redraw on change), body_mat Batch / glassMat / tmat. See the body.ts +
props.ts headers for every item. Musts:
- **THE SCALE** (a GENERIC bathroom scale: a chunky rounded platform, a rubber mat top) + **THE DISPLAY on a column beside him** (a big
  cartoon LCD panel facing the camera: dark until 78, warm amber digits "70.0" / "69.5" >= 6 %, a little "kg"; crisp canvas redrawn only
  when the text changes; a landing glow on scaleAt.land). The runner pops out of its top edge (cast draws the runner).
- **THE JAR** (a big glass jar with a lid off + a little ladder on its left; a "0.5 kg" line + label >= 6 % in C6night; the water level
  on jarLevelY(id, t) (sleepAt.jar): clear blue water with a bright meniscus; visible only in 4-6).
- **THE LAB** body: the CAMPFIRE tray (cartoon logs + flames on labAt.flame, on a metal tray at FIRE_L: no real fire hazard look); the
  WINDPIPE DOOR (an arched door at its base); **the "CO2" board** (unlit + unreadable until 652, then lit: "CO2" with a small "2", >= 6 %)
  + **EXIT** sign (blinks 660-668).
- **THE GYM** body: THE TREADMILL (generic: a deck, a moving belt texture on gymAt.belt (stops 852-860), side rails at hip height flanking
  BEAN, a small console with a drawn heart icon + squiggles) + the big red STOP button on a post (presses in 846-852).
- **PROPS** (props.ts header): the bed + patchwork duvet with a smooth drape (the droplets slide down it), the pillow; **THE CURTAINS**
  (star-print, closed with a thin gap at dawn, open at night, flung on curtainEdge in 7); the nightstand + lamp + **THE ALARM CLOCK**
  (alarmHours: spinning 395-440); the lab table + benches + a fire extinguisher sight gag; **the GYM sign + THE BANNER** ("FANCY" /
  "BREATHING" / "CLUB" three lines, each >= 6 %, rolled up + unreadable until 806, unrolling down on bannerDrop, its top corners at
  bannerCorners (the trios hold them)); gym dressing (all generic, no brands).

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox wt_cast)
See the cast.ts + fx.ts headers for every item. Expressions land 0-3 frames before their word. Musts:
- **BEAN** (cast_nb / cast_hb; pyjamas + bed hair in the bedroom; a sporty tee + shorts + sneakers + a sweatband in the gym). Shot 1: the
  "YOU" point on frame 0, the thumb at the bed, the yawn; shot 2: a satisfied nod at 70.0; shot 3: bed hair, sleepy -> the eye-pop at
  69.5, the salute back, **kneeling with a FLASHLIGHT** at the bed's foot (the beam low, never over his face), the big shrug; shots 4-6:
  **LYING asleep on his side** (head on the pillow screen-right, face to the camera, the duvet over him: a lying drawing, NOT a rolled
  standing card), breathing on sleepAt.breath, sweat on his forehead; shot 7: standing ON the mattress, hands riding curtainEdge, the
  squint, the sly lean, the tummy pat; shot 10: THE MEME head (>= 35 %); shot 11: jogging on the belt (feet ON TREAD_Y), the nod, the
  thumbs-up ("thumbup"), the STOP slap, the point UP, the wink.
- **THE DROPLETS** (water: round blue drops with tiny faces + legs; sweat: smaller paler drops with sweatbands): one shared drawing,
  hopping on frame PAIRS along dropAt/dropPos, sliding down the drape on their bottoms (funny), climbing the ladder, a plop into the jar.
  >= 5 % of the frame height each in C5conga.
- **THE "-0.5" RUNNER** (a little amber number chip "-0.5" with stick legs + arms): pops out, salutes, dashes off screen-right (runnerPos).
- **THE FAT BLOB** (a cute round yellow blob character, big eyes, a "FAT" name tag on a string that flips up 524-532; sunglasses during
  the dryer; a marshmallow on a stick at the fire; the big inhale; POOF). Never gross.
- **THE WORKERS** (cast_crew: TEAL = WORKA, ORANGE = WORKB, lab coats over overalls, goggles): the teal one aims the giant HAIR DRYER
  side-on (both hands on it, below his face); the orange one tends the campfire, then shrugs; both watch the trios go.
- **THE CO2 TRIOS** (one black "C" bean + two red "O" beans holding hands; tiny faces; the last two of 12 are WATER drops): march
  TRIO_PATH (trioPos), wave goodbye at the pipe door, rise up the windpipe; in shot 11 two trios fly up holding the banner's corners.
- **FX** (fx.ts header): the morning bubble, the land glow, the tick sparkles, the runner's dust, "?", the breath puffs, Zzz, the
  time-lapse arcs, DING, the curtain SWISH arcs, the dryer wind, the NOPE stamps (>= 8 %, beside the blob), sparks, the POOF cloud,
  THE PARADE (paradeAt: blob -> trio morph, waving, >= 6 % near his mouth, never across his eyes, emptying at 751), the pant puffs, the
  STOP "!" star, **the FOLLOW badge** (generic pink pill, drawn "+" and "FOLLOW" >= 6 %, top-centre / right; scale-in, slow pulse).
  **fx_vision.tsx `TummyIris`** (re-skin butterfly's: a PYJAMA-fabric rim (blue with moons + stars, a stitched hem, a button), warm lab
  pink inside / sunny bedroom outside; gone at 509). Two-drawing alternations on frame pairs; scale/fade in, never pop; every effect gone
  before its shot's hard cut / the iris.

**cam (lead, second wave, not a build agent):** story.ts CAMS + Weight.tsx CAP_Y after the merge: the hook (BEAN + the bubble, head NOT
clipped), the scale framing (BEAN full figure + the display digits >= 6 %, both in frame: the match cut uses it), the search, the face
close-up, the conga medium (face + drape + jar + window), the time-lapse, THE TURN still, the tummy push, the lab wide (both workers
fully in), the pipe glide, the meme framing, the gym medium (BEAN + sign + badge room).

## AUDIO (sound agent; audio = /home/user/weight-short/audio/mix.wav, muxed by out/runweight.sh with -shortest)
Copy the synth pipeline from **/home/user/nostril-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis only, no
samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand jingles / notification sounds / real scale
or gym-machine beeps) into /home/user/weight-short/audio/, retarget build.py (FPS 30, **TOTAL 950, DUR 31.667 s, N = 1520000 samples,
48 kHz stereo**, assert `TOTAL * SR // FPS == N == 1520000`; voice = ../voice/voice.wav (30.56 s, 48 kHz MONO: centre), words
../voice/words.json (keys "w", "s", "e")), and write **mix.wav: exactly 1520000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+
stems: stem_voice, stem_music, stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and wave (frames ==
1520000). The voice sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a key word (lighter,
morning, weigh yourself tonight, tomorrow, gone, out of your mouth, water, sweat, adds up, now, weird part, lose fat, melt, burn away,
most, carbon dioxide, literally breathe out your fat, gym, fancy breathing, follow). No reverb on the narration. **Cut everything at the
hard cuts (119, 235, 464, 689, 751) with a 3-4 ms gate (CUTS = [0, 119, 235, 464, 689, 751, 950]); the TUMMY IRIS (495-509) is NOT a
cut: a whoosh carries across it.**

**THE CONCEPT FOR THE SOUND: BREATH + A NIGHT-TO-MORNING LULLABY.** Two motifs: (1) THE BREATH: the music literally breathes (a soft
in-out swell: filtered noise + a pad on the sleep cycle, 32 frames from 236); every exhale is a soft "hhhh" puff; (2) THE WEIGH-IN: a
cute digital "bip" voice for the display (generic, own synthesis) that becomes the little droplets' and trios' marching tick. Sound
world: the night bedroom = soft crickets, a ticking alarm clock; dawn = a faint early bird, a curtain hush; the morning = birdsong,
brighter; the lab = a warm room tone + soft lab bubbles; the gym = a light hall echo (on sfx only), a treadmill hum + footfalls.
**The PEAK must be LOUD and COMEDIC**: at the hard cut 689 everything cuts dead: a cheek-puff "MMMMPH" stretch (689-698, a rubbery
synth), then a huge blown "PFFFFFFFFFHHH" (698-745: filtered noise sweeping, wide, panned toward screen-right), little "bloop -> pop"
morphs (one per paradeAt item), tiny "bye-bye" two-note squeaks, a brass "WAH" + orchestra hit + cymbal on 689; CUT DEAD at 751.

| frame | cue |
|---|---|
| 0-76 | night: crickets, alarm-clock tick; a sly, sleepy pizzicato/celesta tune; a "sparkle" + a rising "floaty" whistle on the MORNING bubble (9-15); a big yawn swoop (52-66) |
| 76-119 | the display wakes: a soft power-up "bip" (78-84), a rolling digit ratchet, a bright "ding" as 70.0 LANDS (95); a satisfied "hm!" boop on the nod |
| **119** | HARD CUT dawn: a faint early bird, a blue hush |
| 126-152 | the countdown: a "bip" per tick (136-152, slightly descending), a big comic "BOING-dink" on 69.5 (152) |
| 154-190 | the eye-pop "!" (154), the runner's salute "tip" (160), a frantic tiny-feet patter + a zip-off whoosh (164-186), "GONE" lands on silence |
| 190-235 | the flashlight click (190), a rummaging under-bed shuffle + a sock "flop" (196-210), a baffled two-note "huh?" (214) |
| **235** | HARD CUT night: crickets, a ticking alarm clock; the breathing pad (in-out on the 32-frame cycle), soft exhale puffs |
| 271-392 | the conga: tiny "plip" steps on frame pairs, a slide-whistle "wheee" down the drape per group, "plink" drops into the jar; sweat drops' tiny "hup!" (348-360) |
| **395-440** | THE TIME-LAPSE: a fast-forward whirr, the alarm clock ticks accelerating into a blur, the conga plips speeding up; a jar "DING!" + sparkle on "up" (437) |
| **464** | HARD CUT: a beat of quiet, then two big curtain SWOOSHES (466-474) + a bright morning chord blooming with the light (468-486), birdsong in |
| 476-509 | a sly little lean "hmm-hmm" (476-490), a "pat pat" on the tummy (488-496), the TUMMY IRIS: a soft "fwoomp" + a rising shimmer (495-509, carries across 509) |
| 509-628 | the fat lab: a warm room tone, soft lab bubbles, a curious lab theme (vibes + soft arps); a "hiya" boop (512-526); the tag flip "flick" (526); the HAIR DRYER roar (552-578, panned left) + a smug lounging "ahh"; NOPE stamp "THUNK" (567); the campfire crackle (582-622, right) + a marshmallow "toasty" sizzle; NOPE stamp "THUNK" (596) |
| **628-689** | a big inhale whoosh up (628-640), the POOF (640: a soft round cloud "phomp"), the trios' marching tick (bip-bip, panned toward the pipe), a whoosh up the pipe, the CO2 board's "power-on" chime (652), the EXIT blink "bip-bip" (660-668) |
| **689** | HARD CUT THE PEAK: "MMMMPH" puff (689-698), the blown "PFFFFHHH" (698-745) + bloop->pop morphs + "bye" squeaks; brass "WAH" + hit + cymbal on 689; LOUDEST moment |
| **751** | HARD CUT the gym: a light upbeat reprise of the hook tune (sporty), a treadmill hum + quick footfalls, panting puffs on gymAt.pant |
| 788-846 | a nod "hm!" (790); two trios "whoosh" up + a cloth banner UNROLL "frrrrup" (806-822) + a little fanfare; a wheezy thumbs-up "heh" (824-846) |
| 846-890 | the STOP slap "BONK" (846-852), the treadmill winding down (852-860), the FOLLOW badge "bloop" + sparkle (852-860), a point "tink" (856), the wink "ting" (884) |
| 890-950 | a warm final chord; tails faded by 947 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the bubble, the display digits (they TICK: the only steps, on
  3-frame ticks), the runner, the "?", the droplets, Zzz, DING, the curtains' swing, NOPE, the POOF, the trios, the CO2 board, the parade,
  the banner, the badge; colours blend, never switch). Steps ONLY at: the hard cuts (119, 235, 464, 689, 751) and the iris end (509).
- **Seamless boundaries 76, 271, 392, 628**: every module draws as a function of the global frame (inBedtime / inSleep / inLab):
  nothing may change between frames 75/76, 270/271, 391/392, 627/628 except continuous motion.
- **The iris (495-509)**: shot 7 and shot 8 both render; shot 8's world must be fully valid from frame 495 (the blob, both workers, the
  table), nothing in shot 8 may "start" at 509.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards are the lead's exception).
  Nothing in the BEDD / LABD / GYMD camera spaces (sets_layout).
- **Props, effects sane**: nothing crosses a face; held props drawn IN the hand (the flashlight, the hair dryer, the marshmallow stick,
  the banner corners); no limb cut by a canvas edge (pad every card that reaches / points / waves); no floating detached parts.
- **Characters fully in frame on the key words (arms present)**: BEAN + his pointing hand on "you're"; BEAN + the display on "tonight" /
  "tomorrow"; the runner on "gone"; BEAN + "?" on "go"; his mouth + the puff on "mouth"; the droplets + jar on "water" / "adds up"; BEAN +
  both curtains + the window on "now the weird part"; the blob + its tag on "fat"; the dryer + blob + NOPE on "melt"; the fire + blob +
  NOPE on "burn away"; the trios + the CO2 board on "carbon dioxide"; the meme head + the parade on "breathe out your fat"; BEAN + sign on
  "gym"; the banner on "fancy breathing"; BEAN + the badge on "follow".
- **No sun-shadow seams on faces**; no hard lightfx glow edge across a face; no haze over a character.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting. Transparent effects go on NOINK. Deterministic: pure functions of (id, t); seeded randomness only.
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (stars, beakers, droplets, motes), textures <= 2048; canvases redraw only when
  their content changes (the display, the clock face, the CO2 board, the banner).
- Typecheck: `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.wt.json 2>&1 | grep "sandboxes/wt_<name>" | grep -v TS6133`
  (never the full-project tsc: it can OOM).
- Stills (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/wt_<name>/index.tsx COMP=WeightShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/weight/<name>/x_ <frames> 0.4`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
  shot's place) or body_kit DEBUG_CAMS (world coordinates: LAB is x +1000, GYM x +2000), but turn it OFF before reporting. Delete
  scratch stills you no longer need.
- Check frames: hook 0, 9, 15, 30, 45, 58, 66, 75/76 | tonight 84, 95, 105, 118 | tomorrow 119, 126, 136, 144, 152, 156, 162, 172, 186,
  192, 204, 214, 226, 234 | sleep 235, 247, 260, 270/271, 284, 300, 320, 348, 356, 370, 385, 391/392, 400, 415, 430, 437, 445, 463 |
  turn 464, 466, 470, 474, 478, 486, 490, 495, 500, 505, 508 | lab 509, 516, 528, 540, 555, 567, 580, 590, 600, 612, 620, 627/628, 636,
  642, 652, 660, 670, 688 | peak 689, 694, 700, 710, 720, 730, 740, 750 | button 751, 770, 790, 806, 814, 822, 834, 848, 856, 866, 885,
  910, 949.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
