# "Contagious Itch" (YOU'RE ABOUT TO FEEL ITCHY: itching is CONTAGIOUS like yawning: just SEEING someone scratch lights up the itch parts of your brain; THE TWIST: no bug, no rash, nothing touched you: YOUR BRAIN MADE THE ITCH UP): build brief (shared by all agents)

Comp **ItchShort** (src/videos/itch, Itch.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 729 frames =
24.3 s**, mix **exactly 1166400 samples @ 48 kHz**. Voice /home/user/itch-short/voice/{voice.wav, words.json} (23.28 s, 54 words, the
0.8 s pause already in it before "Now"; IGNORE the *_raw files). Output /home/user/itch-short/contagious_itch_2k.mp4 via **out/runitch.sh**
(chunks out/chunks_itch, seams on the cuts 0 / 208 / 290 / 587 / 729).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Name Gone" + "Body Alarm" (NAME_BRIEF.md / ALARM_BRIEF.md): the same kit, pipeline, sandboxes and rules.
**"Body Alarm" is in QA right now: never touch src/videos/alarm or src/sandboxes/al_*.**

## THE CHANNEL UPDATE (eighth use, after "Home Smell", "Foot Six", "Face Glow", "Earworm", "Phantom Buzz", "Name Gone", "Body Alarm")
1. **HOOK TEXT (lead-owned, DONE, wired in Itch.tsx exactly like name): "YOU'RE ABOUT / TO FEEL / ITCHY"** ("ITCHY" yellow), THREE lines,
   `HOOK_SIZE 140`, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), "ITCHY" punches on "itchy" 26
   (HOOK_PULSE), gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .345**.
   **Everyone: nothing important under it 0-75**: BEAN's face, his frozen reaching hand and the core of the itch lines below
   **HOOK_CLEAR_Y .37** in C1hook. No face, sun or sign behind the letters. Never over BEAN's face. Captions are off 0-50 (CAP_OFF).
2. **LENGTH 24.3 s**, 4 shots, 3 hard cuts (208, 290, 587), a gag on every key word. The pause (391-445) is the only breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; all earlier QA lessons, alarm's + name's included, are binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.** Every arm turn through edge-on uses
  cast.ts **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`.
- **THE SCRATCH LAW (this short's big risk): SCRATCHING ONLY on the HEAD, the ARM, the ELBOW, the NECK, the SHOULDER or the UPPER BACK
  (reached OVER the shoulder). NEVER the belly, hips, legs, bottom or crotch.** The stranger: back of the head (90), the raised elbow (111),
  over the shoulder down the upper back (130). The row: head / arm / neck / head (DOMINO_PART). BEAN only ever REACHES toward the back of his
  head (frame 0 / the loop) and never actually scratches on screen. Scratching fingers are curled fingertips ON the spot, never a fist,
  never a single finger.
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES (everyone is long-sleeved: BEAN's teal sweatshirt, the stranger's jumper, the row's hoodies, the
    operator's boiler suit to the forearm, the detective's trench coat, Brainy's pink sleeves). **No long tan arm curves, no stretched
    forearms:** clamp every IK reach (forearm >= 0.7 x upper arm). The elbow scratch keeps the scratched arm BENT, elbow up at shoulder
    height. Out of reach -> TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps:**
    seated rests are the backrest rail, arms folded HIGH on the chest, or the armrest top. BEAN's straining fists are in front of his CHEST.
    The slow clap meets in front of his CHEST. The stamp, the magnifier and the lever pulls stay at chest / shoulder height.
  - **No tube-, worm-, larva-like fx. No bugs at all** (the "NO BUG" is a stamp; if anyone ever adds an imagined bug it is a cute ROUND
    cartoon mosquito or ladybug inside a thought bubble only: none planned). Itch ripples are ROUND rings, itch lines short blunt ZIGZAG
    ticks, notes are music-note glyphs, puffs are round.
  - **No tongue anywhere** (the yawn = a round "O"; Brainy's whistle = a small round pucker; the meme = a dead-flat mouth line).
- **NEVER stage a character directly behind another's hips** (no heads stacking): the stranger's bench is diagonal back-RIGHT of BEAN's;
  the row sits side by side on one angled bench (receding, never overlapping a torso); the operator + the detective flank the chart; Brainy
  stands on the armrest BESIDE BEAN at shoulder height.
- **Arms never cross faces.** The over-the-shoulder scratch keeps the elbow up BESIDE the head (never across the face); the FOLLOW sign is
  in BEAN's RIGHT fist, the board beside his head SCREEN-LEFT, Brainy on the other side.
- **Faces are never cropped** (C1hook, C1bench (the stranger whole), C2row (all five heads whole), every glide; no one enters half-cropped
  on a hold).
- Generic people only. No logos, brands, real people or real app / platform UI (the monitor shows a cartoon replay, no UI chrome, the pause
  icon is a glyph). Spelling exactly as in fx.ts's text list.

## THE FACT (everyone must understand it)
1. **Itch is contagious:** watching people scratch makes viewers itchy and makes them scratch (Holle, Warne, Seth, Critchley & Ward, PNAS
   2012; Ward, Burckhardt & Holle 2013). Like yawning.
2. **The brain makes it:** just SEEING scratching activates the brain's itch network (insula, premotor cortex) with NO physical stimulus.
   An itch lecture made the audience scratch (Niemeier, Kupfer & Gieler 2000).
3. **THE TWIST:** there is no bug, no rash, nothing touched you: your brain made the itch up.

How we show it:
- **THE PARK BENCH (shots 1 + 4, THE LOOP):** BEAN on a park bench at golden hour. Frame 0: he stares AT YOU, twitchy + suspicious, his
  LEFT hand FROZEN mid-reach to the back of his head, wiggly ITCH LINES buzzing round his head (itchAt). On "watch" he looks at THE STRANGER
  on the next bench, who does three huge, blissful scratches (90 / 111 / 130); each launches a round ITCH RIPPLE that hops to BEAN's head
  (lands 96 / 117 / 136): BEAN twitches harder each time, then STRAINS not to scratch ("Feel it yet?").
- **THE DOMINO ROW (shot 2):** five beans on a long bench: the itch hops head to head (210 / 222 / 227 / 238), the nearest one YAWNS on
  "yawning" 255 and his neighbour catches the yawn: itch spreads like yawns.
- **ITCH HQ (shot 3, inside his head):** the MONITOR replays the stranger scratching (zoom on "scratch" 318); the "ITCH" SWITCHBOARD lights
  panel by panel (331-378, "ITCH" on 349); in the pause the OPERATOR yanks the "SCRATCH!" levers frantically.
- **THE TURN (445):** the INVESTIGATION LAMP swings down from the ceiling and clicks on: the room drops to blue dark, a warm feathered cone
  on the BODY SCAN chart + THE DETECTIVE. The magnifier sweeps the chart; the operator SLAMS stamps: **"NO BUG" 496, "NO RASH" 518,
  "NOTHING" 541**; both shrug.
- **THE PEAK (shot 4):** back on the bench, BEAN's own little pink BRAIN ("Brainy") stands on the armrest whistling innocently, a feather
  behind its back: THE MEME "THE SLOW CLAP" (604 / 614 / 621). FOLLOW, Brainy hops back into his head, the itch creeps back = frame 0.

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("You're about to feel itchy. Just watch."), ONE explanation (contagious like yawning; seeing a scratch
   lights up the itch parts of your brain), ONE twist ("Now the weird part. There's no bug. No rash. Nothing touched you."), the peak
   ("Your brain made the itch up."), follow.
2. **CAMERA:** 3 hard cuts (208, 290, 587) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **itchy 26, watch 58, scratch 90 / 111 / 130, feel it yet 169-180, contagious 227, yawning 255, seeing someone scratch 297-318, lights
     up the itch parts 331-361, brain 378, Now 445, no bug 496, no rash 518, nothing touched you 541-559, made the itch up 604-621,
     Follow 638.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Park "golden" (1, 2, 4 = THE LOOP):** a leafy city park at golden hour, the LOW sun over the far trees (PARK_SUN_BEARING 288 / EL 5):
     warm backlight + rims, long shadows toward the lens, blue shade on the fronts, haze + motes over the lawn. **THE SUN DISC in frame in
     C1bench** (low, between BEAN's and the stranger's heads; never in the watermark corner, never behind the hook letters).
   - **ITCH HQ "hq" (290-445):** a busy warm control room: the monitor's cool glow, the switchboard warm-orange, the low sun (272 / 6)
     through the two small round eye windows.
   - **THE TURN 445 (hq -> probe 445-453) with a VISIBLE cause:** the investigation lamp SWINGS DOWN + CLICKS ON (445-451), the room drops to
     cool blue dark, one warm FEATHERED cone + pool on the BODY SCAN chart + the detective. Cause + effect in ONE frame (C3turn).
   - **"probe" (453-587):** blue dark, the lamp pool, the monitor paused (a pause glyph), the switchboard dimmed.
4. **FACES:** one feeling per line. **THE MEME only at 587-637: "THE SLOW CLAP"** (memeAt): BEAN turns his head 3/4 to Brainy (589-597)
   and gives it a DEADPAN SARCASTIC slow clap: heavy half-lidded flat eyes, a dead-flat mouth line, zero expression, palms meeting in front
   of his CHEST exactly ON 604, 614, 621 (CLAP_F; clap ticks), Brainy sweating from 621. Looks straight AT the brain (NOT a side-eye: six
   used "the side-eye of betrayal"), NOT a jaw drop, NOT a wink, NOT a spinner, NOT the bed-head reboot (alarm) or the buffering stare
   (name).

## Lessons (binding; NAME_QA.md A1-A4 / B + alarm QA included)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: BEAN's frozen reach + lower + fold (0-62) and its return (700-729),
  the straining fists (169-208), the stranger's three scratches (84-165), the row's chain + yawn (208-290), the operator's lever pulls +
  stamps (384-560), the detective's magnifier + shrug (445-587), the slow clap (597-637), FOLLOW (638-698), Brainy's whistle + wave + hop.
- **No 1-frame pops / flips.** Pop-ins scale from 0 (ripples, stamps, FOLLOW, notes). The POOF (690-698) shrinks the WHOLE sign + pole
  uniformly. Brainy's hop-in sinks smoothly (684-694).
- **Hands sit ON their contact points:** the scratch spots (`scratchAt` / `strangerSpotAt`), the lever knobs (`leverKnobAt`), the stamp
  (`stampHandAt` / `scanBodyAt.stampPt`), the magnifier (`magnifierAt` / `scanBodyAt.armPt`), the backrest rail (BACK_RAIL_Y), the FOLLOW
  pole, the feather. The gripping hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size, strong contrast:** every label >= 6 % of the frame height ON its key word: "ITCH" 349 (C3hq), "SCRATCH!"
  384-440 (C3hq / C3turn), "BODY SCAN" 482-496 (C3scan), "NO BUG" 496, "NO RASH" 518, "NOTHING" 541 (C3scan), FOLLOW 638+.
- **Frame 0 is a scroll-stopper.** BEAN big, centred, face below the hook, staring AT the viewer, suspicious twitch, the LEFT hand frozen
  mid-reach to the back of his head, itch lines buzzing. Motion from frame 1 (lines jitter, breathing, micro eye twitch).
- **Labels and signs appear only after the camera LANDS**, never over a face, never cut by a frame edge (no partial words on holds). Signs
  have poles (FOLLOW).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for park shots 1/2/4,
  `inWatermarkBrain` for 3). No sun, lamp, ripple or label there.
- **Lighting rules:** no hard light-shaft lines (the lamp cone + the eye-window beams are FEATHERED); no floating box sets (the park reaches
  the horizon: lawn, trees, a far skyline; ITCH HQ is a closed room); every set has a VISIBLE light source (**the sun disc in C1bench**, the
  park lamps, the monitor, the switchboard, the investigation lamp).
- **No dark disc / halo round heads. No haze veil over a face, a label or the sign.**
- **Long holds need secondary life:** breathing, leaf sway, motes, the itch-line shimmer, the monitor replay, the board pulse, the lamp sway.
- **THE LOOP is seamless (728 -> 0).** 729 = 9 x 81 EXACTLY (CYC_P 81; BEAT_P 20.25 = 88.89 BPM): periodic motion uses `cyc(f)` /
  `cycSin(f)` / `beatPh(f)` or is still at 0 and 729. `pair()` is never used in frame 0. The stranger is OUT of C1hook (frame 0 == 729).

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/itch/genwords.py). W / WE (s), WF / WEF (frames). Repeats suffixed
  (`scratch2/3/4`, `feel2`, `just2`, `no2`, `your2`, `brain2`, `the2/3`, `itch2`, `up2`, `weird2`); contractions without apostrophes
  (`youre`, `theres`). "facts." ends at frame 693.
- **Timeline + contracts: src/videos/itch/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points, IT_PAL (+ the
  compat palettes the copied kits import), CAMS / KICKS / dofAt.
- **world.ts / Itch.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` switch overlays off for stills; `dbg` camera.
- **glyph.ts (lead):** `drawItchLines` (the zigzag ticks), `drawRipple` (round wobbly rings + spark), `drawStamp` (the red stamp imprints),
  `drawPlate` (the "ITCH" / "SCRATCH!" / "BODY SCAN" plates), `drawNotes` (music notes), `drawClapTicks`, `drawSweat`.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is
  still the name card roughly sunk onto the bench (cast rebuilds him SEATED); the other characters are labelled placeholder beans; body
  draws grey labelled boxes. The first-pass cameras are rough: frame against the CONTRACT points.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| PARK (golden hour) | (0,0,0) | 1, 2, 4 | gravel path along x, z PATH_Z0 .35..PATH_Z1 2.2 in FRONT of the benches; lawn, plane trees, lamp posts (PARK_LAMPS), a far skyline; sun 288 / 5. **BENCH A** (BEAN's, facing +z) BENCH_A_C (0,0,.15) len 1.5, SEAT_Y .45, SEAT_D .45, ARMREST_Y .66, BACK_RAIL_Y .92 / Z -.32; **BEAN** BEAN_SEAT (.12,.45,-.05), head BEAN_HEAD_SIT (.12,1.18,-.03), card z BEAN_CARD_Z .02; **BRAINY** perch BRAIN_PERCH (.72,.66,-.05) on the right armrest, BRAINY_SC .4. **BENCH B** BENCH_B_C (1.75,0,-1.35) yaw -.4; **STRANGER** STRANGER_SEAT (1.72,.45,-1.55) SC 1.02. **THE ROW BENCH** ROW_C (-5.1,0,-1.1) len 3.3 yaw .64, ROW_N 5, ROW_SC 1, ROW_SEATS far -> near (-3.9,.45,-2) .. (-6.3,.45,-.2) |
| BRAIN (ITCH HQ) | (1000,0,0) | 3 | x BR_X0 -2.8..BR_X1 2.6, z BR_BACK_Z -2..BR_FRONT_Z 4.6, ceiling BR_CEIL 3.4; **MONITOR** MONITOR_C (-.3,2.42,-1.92) 1.25 x .82; **SWITCHBOARD** BOARD_C (1.5,1.6,-1.94) 1.0 x 1.3, BOARD_N 6, plate BOARD_LABEL_C (1.5,2.12,-1.91) .82 x .26; **LEVER CONSOLE** CONSOLE_C (.45,0,-1) W 1.1 D .5 top .95, LEVER_P x .2/.45/.7, LEVER_L .34, plate CONSOLE_LABEL_C (.45,.64,-.74) .92 x .26; **OPERATOR** OP_L (.45,0,-1.45) -> OP_SCAN_L (-.72,0,-1.2); **LAMP** LAMP_PIVOT (-1,3.32,-.75) arm .95 head d .42; **BODY SCAN** easel SCAN_C (-1.45,1.38,-1.6) .95 x 1.25, STAMP_C {bug, rash, nothing}; **DETECTIVE** DET_L (-2.12,0,-1.15); **EYE WINDOWS** EYE_WIN_C (-1.55,2.95,-2) + (1.5,2.95,-2) d .55; WORKER_SC .72; sun 272 / 6 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-208 | park / golden | **C1hook STILL 0-62** -> glide -> **C1bench STILL 84-140** -> glide -> **C1feel STILL 160-208** | THE HOOK: frame 0 = the suspicious stare + the frozen LEFT reach + itch lines; **twitch ON "itchy" 26**; lowers the hand + folds arms HIGH 40-62, **eyes slide screen-right to the stranger ON "watch" 58**; C1bench (the SUN DISC between their heads): **THE STRANGER's 3 scratches 90 head / 111 elbow / 130 over the shoulder**, ripples hop to BEAN (96 / 117 / 136), twitches harder each time; C1feel: **"Feel it yet?" 169-180: STRAINING** (fists at chest, eye twitch, sweat), the LEFT hand creeps up 200-208 -> HARD CUT |
| 2 | 208-290 | park / golden | **C2row STILL 208-290** | "Itching" 208: THE DOMINO ROW: the itch hops far -> near: **210 head, 222 arm, 227 NECK ON "contagious", 238 head**; the nearest bean **YAWNS ON "yawning" 255** (round "O"), his neighbour catches it 268-286 -> HARD CUT |
| 3 | 290-587 | brain / hq -> **probe 445-453** | **C3hq STILL 290-410** -> glide (the pause) -> **C3turn STILL 436-455** -> glide -> **C3scan STILL 478-587** | "Just seeing" 290: the monitor flickers on 290-296, replays the stranger; **zoom ON "scratch" 318**; **the switchboard lights 331 / 340 / 349 / 361 / 370 / 378, "ITCH" ON 349**, full + pulsing 378; THE PAUSE 391-445: the operator yanks the "SCRATCH!" levers (LEVER_F 384-437); **"Now" 445: THE TURN: the lamp swings down + clicks on**, blue dark, the cone on the chart + the detective, the operator FREEZES; trot to the chart with the stamp 455-478; **magnifier sweep 482-494, "NO BUG" SLAM 496, "NO RASH" 518, "NOTHING" 541** (KICKS), shrugs 550-575 -> HARD CUT |
| 4 | 587-729 | park / golden | **C4meme STILL 587-694** -> glide 694-718 -> **C1hook STILL 718-729** | "Your brain" 587: Brainy on the armrest, whistling, feather behind its back; BEAN turns to it 589-597: **THE SLOW CLAP ON 604 / 614 / 621**; Brainy sweats 621+; **FOLLOW 638** (RIGHT fist, board screen-left), proud grin, Brainy's sheepish wave 646-664; Brainy hops into his hair 684-694, **POOF 690-698**, arm back on the rail 698-708; the itch creeps back 700-724, the LEFT hand rises to the frozen reach 704-722, eyes to the lens = frame 0 (THE LOOP) |

## Beat list (frame per key word; story.ts BEAT / WF)
youre 0, about 8, feel 18, **itchy 26**, just 50, **watch 58**, **scratch 90, scratch2 111, scratch3 130**, **feel2 169**, it 177, **yet
180**, **itching 208**, is 222, **contagious 227**, like 247, **yawning 255**, just2 290, **seeing 297**, someone 306, **scratch4 318**,
**lights 331**, up 340, **itch 349**, parts 361, your 373, **brain 378**, (pause 391-445), **now 445**, weird 455, part 463, theres 482,
no 491, **bug 496**, no2 512, **rash 518**, **nothing 541**, touched 550, you 559, your2 587, brain2 594, **made 604**, the3 610, **itch2
614**, **up2 621**, **follow 638**, more 653, weird2 660, body 670, **facts 679** (ends 693).

## Key reads (at phone size; check in the named cameras)
- **C1hook (0-62, 718-729):** BEAN big + centred, face + the raised hand + the itch-line core BELOW .37 under a THREE-line hook; the stranger
  out of frame; the hand never crosses his face.
- **C1bench (84-140):** BEAN screen-left + the stranger WHOLE on bench B (never behind BEAN's hips) + the SUN DISC low between their heads;
  each ripple's hop readable; every scratch spot clearly head / elbow / upper back.
- **C1feel (160-208):** BEAN's straining face big, fists at chest height, the stranger whole behind-right.
- **C2row (208-290):** all five beans and their heads whole, receding without stacking; the yawner big near-left.
- **C3hq (290-410):** the monitor + the switchboard ("ITCH" >= 6 %) + the console ("SCRATCH!" >= 6 %) + the operator in one frame (the
  densest frame: the cam pass may split it).
- **C3turn (436-455):** the lamp swinging on + the room going dark + the chart + the detective + the frozen operator: cause + effect in ONE
  frame ON 445.
- **C3scan (478-587):** "BODY SCAN" + the three stamps >= 6 %, the detective screen-left, the operator screen-right, both faces whole.
- **C4meme (587-694):** BEAN's deadpan face + the clapping hands at chest + Brainy whole on the armrest; then FOLLOW + grin + Brainy.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, FPS, MIX_SAMPLES, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, shotAt, inPark / inBrain / inHook, layersAt, HOOK_* consts,
  CAP_OFF, PAUSE, BEAT, LOOP_N / CYC_P / BEAT_P / BPM, cyc / cycSin / beatPh / beatIdx / pair / keys / wob / spring / grow / popAt / slamAt /
  strokeAt / hash2 / along3 / polyLen3.
  - **itchAt(t)** {level, lines, twitch, hit, hitK}: BEAN's itch meter (the itch lines; 0.35 at 0 == 729). **SCRATCH_F** [90, 111, 130],
    **RIPPLE_HOP** 6, **rippleAt(t)** (the hop stranger -> BEAN), **scratchAt(t)** (the stranger: head / elbow / back, bliss, sigh).
  - **hookAt(t)** {stare, reach, fold, look, smug, jolt, resist, eyeTwitch, creep}.
  - **DOMINO_F** [210, 222, 227, 238, 255], **DOMINO_PART** [head, arm, neck, head, yawn], **dominoAt(i, t)**, **rowRippleAt(t)**.
  - **monitorAt** {on, ph, zoom, glow, paused}; **BOARD_F** + **boardAt** {lit, label, flash, alarm, dim}; **LEVER_F** + **leverAt** {pull[3],
    frantic, frozen, last}; **lampAt** {swing, on, sway}; **STAMP_F** {bug 496, rash 518, nothing 541} + **scanAt**; **operatorAt**;
    **detectiveAt**.
  - **CLAP_F** [604, 614, 621], **memeAt** {meme, turn, lids, clap, clapK, flat}; **brainyAt** {whistle, notePh, feather, sweat, wave, hop,
    sink}; **endAt** {sign, grin, poof, settle, reach, stare}.
  - Anchors: **beanSeatAt**, **strangerSeatAt**, **rowSeatAt(i)**, **operatorSoles(t)** (console -> chart 455-478), **detectiveSoles**,
    **brainySoles(t)** (armrest; the hop 684-692 onto his head).
  - Every PATH_* / BENCH_* / SEAT_* / ARMREST_Y / BACK_RAIL_* / BEAN_SEAT / BEAN_HEAD_SIT / BEAN_CARD_Z / BRAIN_PERCH / BRAINY_SC /
    STRANGER_* / ROW_* / PARK_LAMPS / PARK_SUN_* / BR_* / MONITOR_* / BOARD_* / CONSOLE_* / LEVER_* / OP_* / LAMP_* / SCAN_C / STAMP_C /
    DET_L / EYE_WIN_* / WORKER_SC / BRAIN_SUN_* constant. The BEAN body consts, **IT_PAL** (+ compat palettes), camAt / dofAt / CAMS /
    RIDE / KICKS ([445, .0008], [496, .0012], [518, .0012], [541, .0016]).
- **glyph.ts (lead):** drawItchLines, drawRipple, drawStamp, drawPlate, drawNotes, drawClapTicks, drawSweat. **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets. **sets_layout.ts (a):** PARKD, BRAIND, worldSun, rigAt, inWatermarkOf, inWatermark (1/2/4), inWatermarkBrain (3).
  **sets_park.ts (a):** ParkShell. **sets_brain.ts (a):** BrainShell.
- **looks.ts (a):** LOOKS (golden, hq, probe), LookDef, SunKey ("park" | "brain"), sunKeyOf. **lightfx.ts (a):** LightFx, fkAt, FK {haze,
  halo, rim, motes, lanterns, beams, practicals, screen, cone}. **lightfx_place.ts (a):** ParkFx, BrainFx.
- **body.ts (b):** Body, **monitorBodyAt**, **boardBodyAt** (panels), **leverKnobAt(id, t, i)**, **STAMP_REST**, **lampHeadAt** {head, aim,
  on, swing, sway}, **scanBodyAt** {C, header, armPt(u), stampPt}.
- **props.ts (b):** Props (park + HQ dressing).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who, safeTurn(A, dir, keepIndex), headAt, noseAt, eyesAt, mouthAt, handAt(id, t, "R"|"L"),
  **clapAt**, headScr, **signAt**. **cast_it_chars.ts (c):** itChars, itCharHead, **strangerSpotAt**, **magnifierAt**, **stampHandAt**,
  **brainyMouthAt**, **featherAt**.
- **fx.ts (c):** fxAt (itch lines, ripples + row ripples, strain + operator + Brainy sweat, notes, clap ticks, poof, hop puff). Its header
  holds the exhaustive text list: "YOU'RE ABOUT / TO FEEL / ITCHY", "ITCH", "SCRATCH!", "BODY SCAN", "NO BUG", "NO RASH", "NOTHING",
  "FOLLOW", the captions. No other text.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| golden | 1, 2, 4 | the park at golden hour: low sun 288 / 5 over the far trees, the SUN DISC in C1bench, warm rims + backlight, long shadows toward the lens, blue shade on the fronts, haze + motes; == the hook (THE LOOP) |
| hq | 3 to 445 | ITCH HQ busy + warm: the monitor's cool glow, the switchboard warm-orange (brightening as it lights), low sun 272 / 6 through the two small eye windows |
| probe | 3 from 445-453 | THE TURN: blue dark, the investigation lamp's warm FEATHERED cone + pool on the BODY SCAN + the detective, the monitor paused, the board dimmed |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/it_<name>/videos/itch/` (with videos/bridge and videos/common; entry
`src/sandboxes/it_<name>/index.tsx`). The merge base is **/home/user/lookmatch/itch_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_it*` / `lightfx_it*`, `body_it*` / `props_it*` / `ov_*`,
  `cast_it*` / `fx_it*`).
- Do NOT edit story.ts, world.ts, Itch.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/itch, src/videos/alarm, src/videos/name or any other short (copy what you reuse INTO your sandbox), any other
  sandbox, or src/Root.tsx.
- **Keep CPU use modest (three builders share the machine, alarm QA too): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | it_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_park**, **sets_brain** (placeholders), sets_ph, sets_kit, ... + new sets_it*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_it*) |
| b INTERIOR / PROPS + overlays | it_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_it* / props_it*), `ov_*.tsx` |
| c CAST + FX | it_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_it_chars** (placeholder) + new cast_it*), `fx.ts`, `fx_*.ts` (+ new fx_it*) |
| lead | (src/videos/itch) | `story.ts`, `world.ts`, `Itch.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### a. SETS + LOOKS (sandbox it_sets)
The sets_park / sets_brain / sets_layout / lightfx_place headers are the spec.
- **THE PARK:** a full leafy city park reaching the horizon (no floating box): lawn, the gravel path, plane trees (big soft canopies, dappled
  ground), old-fashioned lamp posts (PARK_LAMPS, glowing warm), a low hedge, a far skyline silhouette under the low sun; **BENCH A** (wood
  slats, cast-iron ends, a back rail at BACK_RAIL_Y, armrests at ARMREST_Y: Brainy stands on the RIGHT one), **BENCH B** (angled), **THE
  ROW BENCH** (long, angled, ROW_C / ROW_LEN / ROW_YAW); a bin + a pigeon or two allowed (props is b's). No signs with text.
- **ITCH HQ:** a cosy round control room inside his skull (soft, cute, never anatomical: no brain folds, no veins, nothing wet): panelled
  curved walls, a domed ceiling with the lamp's ceiling track, wooden floor + rug, the two small round EYE WINDOWS (brass rims; outside: the
  golden park sky + trees), cable runs, warm practical sconces.
- **Lightfx:** the golden-hour haze + motes + rims, the SUN DISC + halo (C1bench), the park lamp glows; HQ practicals + the monitor's screen
  glow + the eye-window beams (FEATHERED); THE TURN's lamp cone + pool (FEATHERED, never a hard shaft), the blue-dark drop. Never a veil over a
  face or a label.
- Tune the 3 looks to RULE 3. Check the watermark corner in every camera, including glides.

### b. INTERIOR / PROPS + overlays (sandbox it_interior)
The body.ts / props.ts headers are the spec.
- **THE MONITOR** (monitorBodyAt): a chunky retro screen high on the wall: flicker-on 290-296, a cartoon replay of the stranger scratching
  (a simple drawn loop: his head + the scratching hand, the scratch spots per the SCRATCH LAW), the zoom ON 318, a paused glyph from 445.
- **THE "ITCH" SWITCHBOARD** (boardBodyAt): 6 panels with simple body-part icons (head, ear, elbow, shoulder, neck, back: no lower-body
  icons), lighting warm-orange on BOARD_F, the "ITCH" header plate (drawPlate, >= 6 % ON 349), flashing + pulsing from 378, dimmed in probe.
- **THE LEVER CONSOLE** (leverKnobAt): three big levers with round knobs, the "SCRATCH!" plate (>= 6 %), pulled on LEVER_F.
- **THE INVESTIGATION LAMP** (lampHeadAt): a big cone lamp on a swing arm from LAMP_PIVOT: parked up -> swings down 445 + clicks on 447-449,
  a gentle sway after.
- **THE BODY SCAN chart** (scanBodyAt) on an easel: "BODY SCAN" header (>= 6 %), a simple friendly BEAN outline (head + arms + torso to the
  chest: nothing below the waist drawn in detail), the magnifier path armPt(u) over the ARM; **the stamps** (drawStamp) "NO BUG" 496, "NO
  RASH" 518, "NOTHING" 541 diagonally across, each >= 6 %, scaled in with a slam, never over a face; STAMP_REST on the console.
- **Props:** park (a bin, a pigeon or two, fallen leaves, a lamp-post flower basket); HQ (a mug, a filing cabinet, a coat hook with the
  detective's spare hat, cables). No text except fx.ts's list.

### c. CAST + FX (sandbox it_cast)
The cast.ts / cast_it_chars.ts / fx.ts headers are the spec.
- **BEAN SEATED** (the name BEAN in a teal long-sleeved sweatshirt, jeans, white sneakers): rebuild him SITTING on bench A (thighs forward,
  knees, feet on the gravel; hands NEVER in the lap). Frame 0's frozen LEFT reach (elbow out at head height, fingers curled, not touching),
  the RIGHT arm along the back rail; the twitch 26, fold arms high, look 58, the three jolts, the STRAIN (fists at chest, eye twitch two
  drawings), the creep 200-208; shot 4: the head turn, THE SLOW CLAP (clapAt, palms meet ON CLAP_F in front of his chest), FOLLOW (RIGHT
  fist), grin, settle, the creep back = frame 0. **The placeholder is a rough standing card sunk onto the bench (see the 0 still): rebuild.**
- **THE STRANGER** (mustard cable-knit jumper, corduroys, green beanie, round glasses): the three blissful scratches per the SCRATCH LAW
  (strangerSpotAt), eyes closed, a contented sigh; rest = arms on the back rail.
- **THE ROW** (5 generic beans, all long-sleeved, varied hats / skin tones): idle, the domino scratches (head / arm / neck / head), the YAWN
  (round "O", head back, eyes squeezed, NO hands at the face, NO tongue), the caught yawn.
- **THE OPERATOR** (tiny BEAN-alike, orange boiler suit, headset): stare up at the monitor, frantic lever pulls (ON leverKnobAt), freeze
  445, trot 455-478 with the stamp, SLAMS (stampHandAt ON scanBodyAt.stampPt), sweat, shrug.
- **THE DETECTIVE** (tan trench coat, brown hat, big round magnifier): arms folded high, grim; the magnifier sweep (magnifierAt along
  scanBodyAt.armPt), lowers it, shrug (palms up at chest height).
- **BRAINY** (a cute pink rounded blob, simple curvy grooves, big eyes, tiny legs, pink sleeves, a tiny white feather): whistle (round
  pucker, notes), eyes to the sky, the feather peeking behind its back, sweat 621+, sheepish wave, the hop into BEAN's hair (684-694).
- **FX:** itch lines (shots 1 + 4, itchAt), ripples (1) + row ripples (2), sweat, notes, clap ticks, the poof, the hop puff. Never over
  eyes, never in the hook band 0-75 above .37, never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN's face + the raised LEFT hand under a THREE-line hook (bottom .345): little vertical room; the hand must not cross his face.
- **C1bench:** BEAN + the stranger whole + the sun disc between their heads, nothing in the watermark corner.
- **C2row:** five sitters in 9:16 without stacking (the angle of the bench).
- **C3hq:** label density (monitor, "ITCH", "SCRATCH!", operator) at >= 6 %; may need a mid-shot glide in 320-330.
- **C3turn:** lamp + chart + detective + frozen operator in one frame ON 445; the 54-frame pause must keep moving.
- **C4meme:** BEAN's face + the clap + Brainy; FOLLOW screen-left; the 694-718 loop glide; CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/itch-short/audio/mix.wav, muxed by out/runitch.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/name-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/itch-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real scratching / yawning recording, no human voice for the yawn or
  the whistle, no OS / app notification sound, no recognisable melody of any real song, jingle or ad**. ORIGINAL score + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 729, DUR 24.3 s, N = 1166400 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1166400` and `abs(DUR - 729/30) < 1e-6`
  - **CUTS = [0, 208, 290, 587, 729]**; cues keyed off this brief, story.ts BEAT / SCRATCH_F / rippleAt / itchAt / DOMINO_F / monitorAt /
    BOARD_F / LEVER_F / lampAt / STAMP_F / CLAP_F / memeAt / brainyAt / endAt, and the beat grid below. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (23.28 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in
  it ("brain." ends 391, "Now" 445).

**Output and checks:**
- Write **mix.wav: exactly 1166400 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1166400).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit: peak in the first 40 ms: a tight kick + a
comic "itch" stab (a short bright detuned pizzicato cluster + a crackly "zzzt" buzz for the itch lines), landing ON the bed's downbeat. It is
ALSO the loop landing: 700-728 builds into it (the itch shimmer rising as the hand creeps back).

**THE AMBIENCE (stem_amb):** park at golden hour (1, 2, 4): soft city-park air, distant birds, faint far traffic hush, leaves rustling
(loop-safe at 0 / 729). ITCH HQ (3): a warm control-room hum + soft relay ticks; from 445 a lower, quieter room tone with the lamp's buzz.

**THE BED (music):** a sneaky, fidgety comic groove at **88.89 BPM** (story BPM; BEAT_P 20.25 frames; **exactly 36 beats per 729-frame
loop: beat b at b x 32400 samples**, so the loop is sample-exact): pizzicato strings + muted plucks + a soft brushed kit + little "tickle"
trills, ducked under the voice, out on the key hits. Shot 2 = the same groove, chain-reaction staccato; shot 3 = busier "control room"
(bleepy synth arps, a tick-tock bass) to 445, then THE TURN: a noir detective vamp (low upright-bass-like synth walk, brushed snare, a muted
trumpet-ish synth) under the scan; shot 4 = the groove back, deadpan for the meme, proud for FOLLOW.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- you're about to feel itchy, just watch, scratch x3, feel it yet
- itching is contagious, like yawning, just seeing someone scratch, lights up the itch parts of your brain
- now the weird part, no bug, no rash, nothing touched you
- your brain made the itch up, follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (the bed may continue across 208 / 290 / 587 with a timbre
switch, on the beat grid). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-62** | **THE HIT on frame 0** + park ambience + a faint continuous ITCH-LINE crackle (soft filtered "tsss" zigzag, level = itchAt); **"itchy" 26: the eye-twitch "blip" + a crackle spike**; the arm fold 52-62 (a cloth rustle); "watch" 58: a sly two-note woodwind (eyes slide) |
| 62-89 | the glide (soft whoosh); the bed settles |
| **90-140** | **THE THREE SCRATCHES (synthesized: band-passed noise bursts with a 12-18 Hz fingernail "rasp" amplitude comb, a little pitch movement), 90 head (soft), 111 elbow (crisper), 130 over the shoulder (longest, most satisfying) + a contented synth "ahh" pad swell (not a voice)**; each launches an **ITCH RIPPLE SHIMMER** (a rising glassy chime + a wobbly tremolo) that hops and **lands on BEAN 96 / 117 / 136 (a "zing" + his twitch blip, louder each time)** |
| 140-207 | the glide 140-160; **"Feel it yet?" 169-208: THE STRAIN: a tense trembling string tremolo rising, the eye twitch "blip" pairs (4 Hz), a sweat-drop "plink"**; the creep 200-208: a sneaky rising pizzicato -> cut |
| **208-254** | HARD CUT the row: **THE DOMINO SCRATCH CHAIN: four short scratches 210 / 222 / 227 / 238, each with its ripple "zing" hopping toward the lens (panned far-right -> near-left, rising pitch); "contagious" 227 the clearest** |
| **255-289** | **THE YAWN 255: a synthesized YAWN-LIKE SLIDE WHISTLE (a slow rise + a long wobbly fall, breathy; NOT a voice)** + a lazy trombone-ish synth droop under it; **the caught yawn 268-286: a smaller slide-whistle echo** |
| **290-330** | HARD CUT inside: the HQ hum; **the monitor POWER-ON 290-296 (a CRT "thunk" + a rising whine + a flicker buzz)**; the replay's tiny scratch sounds (filtered, "through the screen"); **"scratch" 318: the ZOOM (a quick "zwip")** |
| **331-390** | **THE SWITCHBOARD: a chunky relay CLICK + a warm "bwom" on each panel 331 / 340 / 349 / 361 / 370 / 378, rising in pitch; "ITCH" 349: a brighter "ding"**; 378: the full board + **an ALARM PULSE (a soft two-tone "bee-boo" synth, on the beat)** |
| **391-444** | THE PAUSE: the bed thins; **LEVER PULLS (LEVER_F 384-437): a heavy mechanical "ka-CHUNK" each + a spring "boing" back, accelerating (frantic)**, the alarm pulse under it; a riser into 445 |
| **445-481** | **"Now" 445: THE TURN: the LAMP SWING (a creaky swing-arm "wheee-ooh" 445-447) + the LAMP SWING-ON (a big switch "KLUNK" + an electric hum swell 447-451) + the room drop (a low "dun" stab, the noir vamp starts)**; everything else hushes; the operator's freeze (a tiny squeak); the trot 455-478 (patter footsteps) |
| **482-560** | the magnifier sweep (a soft "hmmm" synth glide, a glassy hum) 482-494, 506-516; **STAMP THUNKS: "NO BUG" 496, "NO RASH" 518 (a heavy rubber "THUNK" + a paper slap, KICK), "NOTHING" 541 the BIGGEST (+ a low boom)**; the shrug 550-575 (a two-note "dunno" pizzicato) |
| **587-603** | HARD CUT the park: the groove back, ambience; **BRAINY's INNOCENT WHISTLE (a synthesized SLIDE WHISTLE, NOT a voice: a breezy wandering tune, original, 590-637)**; the head turn 589-597 (a small whoosh) |
| **604-637** | **THE SLOW CLAPS 604 / 614 / 621: dry, flat, deadpan palm claps (synth: short noise burst + low body), exactly ON the frames, the bed DROPPED OUT under them**; **THE BETRAYED STING on 621 (a sour "wah" brass-ish synth droop) as Brainy sweats** (a small one on 604 optional); the whistle falters 621-637 |
| **638-689** | **"follow" 638: a bright proud sting + the sign "bloop"**; Brainy's sheepish wave 646-664 (a tiny "tee-hee" pluck pair); **the hop-in 684-694: a springy "boing" + a soft POP as he sinks into the hair** |
| **690-728** | **the POOF (690-698: two soft "pff" puffs)**; the arm settles (a rustle 698-708); the glide back 694-718 (soft whoosh); **THE ITCH CREEPS BACK 700-724: the itch-line crackle fades up + a rising ripple shimmer, building INTO frame 0's HIT (THE LOOP)** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (208, 290, 587).
- **THE PAUSE (391-445):** C3hq holds to 410, the glide to C3turn lands by 436; the levers, the board pulse and breathing keep moving;
  THE TURN is ON 445.
- **THE LOOP 728 -> 0:** every module draws as a function of the global frame (hookAt / endAt / itchAt). Frame 728 + 1 == frame 0.
  Periodic motion uses cyc() / beatPh() (LOOP_N 9 cycles of CYC_P 81 frames; 36 beats of BEAT_P 20.25).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces and labels stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or the sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache plate / stamp /
  glyph textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.it.json 2>&1 | grep "sandboxes/it_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/it_<name>/index.tsx COMP=ItchShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/itch/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it).
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 1, 8, 26, 40, 50, 58, 62, 75
  - bench + scratches: 84, 90, 96, 100, 111, 117, 122, 130, 136, 145, 160, 169, 180, 190, 200, 207
  - row: 208, 210, 216, 222, 227, 238, 247, 255, 262, 270, 280, 289
  - HQ: 290, 293, 297, 306, 318, 331, 340, 349, 361, 378, 384, 395, 410, 420, 436
  - turn + scan: 445, 447, 449, 451, 455, 465, 478, 482, 490, 496, 506, 518, 530, 541, 550, 559, 575, 586
  - meme + follow + loop: 587, 590, 597, 604, 609, 614, 621, 630, 638, 643, 655, 679, 684, 690, 694, 698, 704, 712, 718, 722, 728 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
