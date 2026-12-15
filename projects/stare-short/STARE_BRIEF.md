# "Someone Staring" (SOMEONE IS STARING AT YOU: that feeling is your brain GUESSING: when it can't tell where someone is looking, it ASSUMES they're looking at YOU; the blurrier the eyes, the more people say "at me"; THE TWIST: your brain would rather be WRONG than MISS A STARE): build brief (shared by all agents)

Comp **StareShort** (src/videos/stare, Stare.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 732 frames =
24.4 s**, mix **exactly 1171200 samples @ 48 kHz**. Voice /home/user/stare-short/voice/{voice.wav, words.json} (23.37 s, 62 words, the
0.8 s pause already in it before "Now"; IGNORE the *_raw files). Output /home/user/stare-short/someone_staring_2k.mp4 via **out/runstare.sh**
(chunks out/chunks_stare, seams on the cuts 0 / 96 / 306 / 525 / 570 / 732).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Contagious Itch" + "Body Alarm" (ITCH_BRIEF.md / ITCH_QA.md / ALARM_BRIEF.md): the same kit, pipeline, sandboxes and rules.
**"Contagious Itch" is in QA / render right now: never touch src/videos/itch or src/sandboxes/it_*, and never pkill chrome.**

## THE CHANNEL UPDATE (ninth use, after "Home Smell", "Foot Six", "Face Glow", "Earworm", "Phantom Buzz", "Name Gone", "Body Alarm", "Contagious Itch")
1. **HOOK TEXT (lead-owned, DONE, wired in Stare.tsx exactly like itch): "SOMEONE IS / STARING AT / YOU"** ("YOU" yellow), THREE lines,
   `HOOK_SIZE 140`, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), "YOU" punches on "you." 39
   (HOOK_PULSE), gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .345**.
   **Everyone: nothing important under it 0-75**: BEAN's face, his mug and the neck-tingle core below **HOOK_CLEAR_Y .37** in C1hook. No face,
   sun, statue or sign behind the letters. Never over BEAN's face. Captions are off 0-50 (CAP_OFF).
2. **LENGTH 24.4 s**, 5 shots, 4 hard cuts (96, 306, 525, 570), a gag on every key word. The pause (475-525) is the only breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; all earlier QA lessons, itch's + alarm's included, are binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.** Every arm turn through edge-on uses
  cast.ts **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`.
- **Hand vocabulary:** OPEN, GRIP (BEAN's mug, a sign pole, the clipboard, a card edge), PRESS (a FLAT palm, fingers together, on a
  chest-height button), SALUTE / SHADE (a flat hand at the brow / cap brim), REST. Nothing else.
- **Nothing lewd or phallic (itch A1 / A2 / A3 are the lessons).**
  - Short, bent arms with SLEEVES (BEAN's coral jumper, the guard's navy uniform, the scientist's lab coat, the testers' jumpers, the far
    stranger's track jacket). **No long tan arm curves, no "banana" arms:** clamp every IK reach (0.7 x upper arm <= forearm <= 1.0 x upper
    arm). Out of reach -> TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps.**
    BEAN's mug stays at his CHEST (below his chin, elbows on the table edge; the table hides his lap). The guard's button is on a stand at
    his CHEST height (BUTTON_C .74 for GUARD_SC .78); the testers' buttons on pedestals at their CHEST (TESTER_BTN y .92) in FRONT of them.
  - **NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height:** no levers, handles, magnifiers, telescopes, binoculars
    or straps, flashlights, batons (none planned). The sign poles are gripped at CHEST height with the board above. The statue holds NOTHING
    and raises no arm. Desk drawer knobs are flush on the front, nowhere near a hand.
  - **No tube-, worm-, larva-like fx.** The neck tingle = short blunt ZIGZAG ticks + 3 short hairs; the zap = one short jagged spark; the
    spin = a few short blunt speed ticks (never a trail or a smear across a face); puffs are round.
  - **No tongue anywhere. No nose-picking** (nobody's hand goes near a nose).
- **Eyes stay cute cartoon eyes.** The blurry card eyes are soft round blobs (never smeared realistic eyes); the statue's eyes are smooth
  blank discs; the far stranger's eyes are hidden by round sunglasses; the poster face has big round friendly eyes.
- **NEVER stage a character directly behind another's hips:** the testers sit on a diagonal (each head clear of the next), the guard stands
  beside his desk (never behind a sitter), the scientist stands beside the easel, the guard's cameo rises out of BEAN's hair (above him).
- **Arms never cross faces.** The mug stays below BEAN's chin; FOLLOW is in his LEFT fist with the board SCREEN-RIGHT; the guard's sign board
  is above-right of his cap; the guard's brow-shade hand is flat at the brow (never across his eyes).
- **Faces are never cropped** (C1hook, C1zap, C2dial (the guard whole to the desk), C2view (the far stranger whole + the guard's head),
  C3cards, C3row (all three testers' heads whole), C4alarm, C5meme (BEAN + the statue's face + the guard cameo), every glide).
- Generic people only. No logos, brands, real people or real app / platform UI. Spelling exactly as in fx.ts's text list.

## THE FACT (everyone must understand it)
1. **Default = "they're looking at ME":** when it is hard to tell where someone is looking, people are biased to judge the gaze as directed
   at themselves (Mareschal, Calder & Clifford, *Current Biology* 2013).
2. **More uncertainty, more "at me":** adding noise / blur to the eyes INCREASED "direct gaze" answers (same study).
3. **THE TWIST:** the prior is thought to be adaptive: missing a real stare costs more than a false alarm (Mareschal et al. 2013; Clifford &
   Palmer, *Front Psychol* 2018). Your brain would rather be wrong than miss a stare.

How we show it:
- **THE PLAZA (shots 1 + 5, THE LOOP):** BEAN at a café table on a sunny town plaza at golden hour. Frame 0: FROZEN STIFF mid-sip (the mug in
  both hands at his chest), his EYES SLID hard to screen-left (head square to the lens), knotted brows, a sweat drop, HAIR-ON-NECK TINGLE
  LINES on the screen-left side of his neck (stareAt). "staring" 24: a prickle. **"Right now" 66: a TINGLE ZAP shoots up his neck, he jolts,
  eyes pop, the mug rattles.**
- **GAZE HQ (shot 2, inside his head):** a cosy round security office; two big round EYE WINDOWS look out at the plaza; THE GAZE-O-METER dial
  between them ("AWAY" / "?" / "AT ME!") wobbles; **"?" pops ON "guessing" 115**; through the left window THE FAR STRANGER in round dark
  sunglasses, head drifting, unreadable (**glint ON "looking" 189**); the nervous GUARD shrugs, SLAMS the big red button (258) and **the
  needle SNAPS to "AT ME!" ON 271**; he gasps.
- **THE LAB (shot 3):** a scientist flips face cards with blurrier and blurrier eyes (**settled ON "blurrier" 364 and "eyes" 382**); three
  testers slam their chest-height buttons (411 / 420 / 443 / 450 / 461), the "AT ME!" bar climbs, **all three slam ON "me." 465: the bar
  maxes, its "AT ME!" flashes.**
- **THE TURN (shot 4, 525):** back in GAZE HQ, **the RED ALARM BEACON flips up + SPINS ON**: blue dark + soft red sweeps; the guard PANICS
  and slams the button at every vague shape in the eye windows: **a COAT RACK 530, a PIGEON 541, a POSTER of a face 552**.
- **THE PEAK (shot 5):** "Your brain" 570: back at the café; **BEAN SPINS round in his chair (572-586) to confront the starer: a blank-eyed
  STATUE with a pigeon on its head** -> THE MEME "THE STARE-DOWN" (590-640: slit eyes, one cocked brow, leaning in nose-to-nose); **"WRONG"
  stamp on the plinth (settled by 600, ON 601)**; **"miss a stare" 614-623: the GUARD pops out of a hatch in BEAN's hair with "NEVER MISS /
  A STARE" on a pole (settled by 612), saluting**; FOLLOW 643; the sign POOFs, the mug rises back to the frozen mid-sip, the eyes slide
  left = frame 0.

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("You feel someone staring at you. Right now."), ONE explanation (your brain guesses; when it can't tell it
   assumes "at you"; scientists: blurrier eyes -> more "at me"), ONE twist ("Now the weird part": the alarm at every vague shape), the
   peak ("Your brain would rather be wrong than miss a stare."), follow.
2. **CAMERA:** 4 hard cuts (96, 306, 525, 570) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **staring 24, you 39, Right now 66-74, guessing 115, looking 189, assumes 241, at you 271, Scientists 306, blurrier 364, eyes 382,
     more people said 405-420, staring at me 450-465, Now 525, wrong 601, miss a stare 614-623, Follow 643.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Plaza "golden" (1, 5 = THE LOOP):** the LOW sun behind the statue (PLAZA_SUN_BEARING 240 / EL 6): warm backlight + rims, long shadows
     toward the lens, blue shade on the fronts, haze + motes. **THE SUN DISC in frame in C5meme** (low beside the statue; never in the
     watermark corner, never behind the hook letters; out of C1hook).
   - **GAZE HQ "hq" (96-306, 525-533):** cosy + warm: the low sun (268 / 7) through the two big eye windows (feathered beams), the dial's warm
     backlight, a green desk lamp.
   - **THE LAB "lab" (306-525):** bright + clean: the low sun (255 / 7) through the tall windows, long warm floor beams, cool mint shade.
   - **THE TURN 525 (hq -> alarm 525-533) with a VISIBLE cause:** the RED ALARM BEACON flips up + spins on (525-531), the room drops to cool
     blue dark with soft red rotating sweeps (FEATHERED, each pass >= 4 frames, never a strobe). Cause + effect in ONE frame (C4alarm).
4. **FACES:** one feeling per line. **THE MEME only at 570-642: "THE STARE-DOWN"** (memeAt): BEAN spins round (572-586), finds the statue
   (588), narrows his eyes to suspicious SLITS (two thick lid lines, a sliver of pupil), cocks ONE brow sky-high, puffs his cheeks, presses
   his lips, sweats, and LEANS IN nose-to-nose with the statue, not blinking (590-640), the mug still at his chest. NOT half-lidded flat
   (itch's slow clap), NOT a side-eye (six: his head turns WITH his eyes), NOT the buffering stare (name: wide + blank), NOT a jaw drop,
   NOT a wink.

## Lessons (binding; ITCH_QA.md A1-A4 / B + alarm + name QA included)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: BEAN's frozen mug hold + the rattle (0-96), the spin with the mug
  (570-590), the stare-down (590-640), FOLLOW in the left fist + the mug in the right (643-698), the mug back + the rise (698-732); the
  guard's cap-hand, brow-shade, shrug, palm slams, gasp, panic slams, the cameo sign + salute; the scientist's present, card flips,
  clipboard; the testers' palm slams + cheers; the far stranger's folded arms.
- **No 1-frame pops / flips.** Pop-ins scale from 0 (the "?", sparkle, slam ticks, the guard's sign, FOLLOW). The POOF (690-698) shrinks the
  WHOLE sign + pole uniformly. The guard's cameo rises / sinks smoothly through the hatch. BEAN's spin: any card switch (front -> 3/4 back)
  happens behind the speed ticks at the spin's midpoint with the hands holding the mug (no hand flip).
- **Hands sit ON their contact points:** the mug (`mugAt`), the button caps (`buttonTopAt`, `testerButtonAt(i)`), the card's top edge
  (`cardsBodyAt.topEdge`), the sign poles. The gripping hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size, strong contrast; labels SETTLED on their key word (no scaling / motion ON the word frame):** every label
  >= 6 % of the frame height: "?" 115 (C2dial), "AT ME!" 271 (C2snap), the lab "AT ME!" 465 (C3row), "WRONG" 601 (C5meme, stampAt settles
  it from 600), "NEVER MISS / A STARE" 614-623 (C5meme, settled by 612), FOLLOW 643+. No partial words on holds.
- **Frame 0 is a scroll-stopper.** BEAN big, centred, fully in frame, face below the hook, FROZEN stiff, eyes slid sideways in suspicion,
  the neck tingle + hairs, a sweat drop. Motion from frame 1 (tingle shimmer, breathing, a tiny mug tremble).
- **Labels and signs appear only after the camera LANDS**, never over a face, never cut by a frame edge. Signs have poles.
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for plaza shots 1/5,
  `inWatermarkBrain` for 2/4, `inWatermarkLab` for 3). No sun, beacon, sweep, label or prop there.
- **Lighting rules:** no hard light-shaft lines (all beams + the beacon sweep FEATHERED); no floating box sets (the plaza reaches the
  horizon; GAZE HQ + THE LAB are closed rooms whose windows show a world); every set has a VISIBLE light source (**the sun disc in C5meme**,
  the lanterns; the eye-window sun, the desk lamp, THE BEACON; the lab windows' sun).
- **No dark disc / halo round heads. No haze veil over a face, a label or a sign.**
- **Long holds need secondary life:** breathing, the tingle shimmer, the needle wobble, the far stranger's head drift, the bar's glow, the
  awning flutter, motes, the pigeon's head turns.
- **THE LOOP is seamless (731 -> 0).** 732 = 8 x 91.5 EXACTLY (CYC_P 91.5; BEAT_P 22.875 = 78.69 BPM): periodic motion uses `cyc(f)` /
  `cycSin(f)` / `beatPh(f)` or is still at 0 and 732. `pair()` is never used in frame 0. The statue is OUT of C1hook.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/stare/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  Repeats suffixed: `you2` (39) `you3` (271), `someone2`, `it2` `it3`, `looking2`, `at2` `at3`, `the2..4`, `theyre2`, `staring2` (450),
  `now2` (525), `your2` (570), `brain2` (577), `more2`, `weird2`; contractions without apostrophes (`thats`, `cant`, `theyre`). "facts."
  ends at frame 696.
- **Timeline + contracts: src/videos/stare/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points, ST_PAL (+ the
  compat palettes the copied kits import), CAMS / KICKS / dofAt.
- **world.ts / Stare.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` switch overlays off for stills; `dbg` camera.
- **glyph.ts (lead):** `drawTingle`, `drawZap`, `drawQuestion`, `drawStamp`, `drawPlate` (1 or 2 lines: "NEVER MISS|A STARE"),
  `drawSparkle`, `drawTicks`, `drawSweat`, `drawCoo`.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is still
  the standing card sunk behind the table holding an invisible mug (cast rebuilds him SEATED with the mug); the other characters are
  labelled placeholder beans; body / props draw grey labelled boxes. The first-pass cameras are rough: frame against the CONTRACT points.
- **References (READ-ONLY):** the itch FINAL modules (src/videos/itch: sets_park / sets_brain / sets_itkit / sets_ittex, lightfx_place,
  body + body_itart / body_itkit, props, cast + cast_it_bean / cast_it_kit / cast_it_chars, fx) are the closest finished models: copy what
  you reuse INTO your sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| PLAZA (golden hour) | (0,0,0) | 1, 5 | terracotta paving, café facades + striped awning at CAFE_Z -3.6, lanterns (PLAZA_LAMPS), rooftops + far hills; sun 240 / 6. **BEAN's TABLE** TABLE_C (0,0,.42) top TABLE_Y .74 r TABLE_R .34; **CHAIR** CHAIR_C (0,0,-.12) SEAT_Y .46 CHAIR_BACK_Y .95; **BEAN** BEAN_SEAT (0,.46,-.08), head BEAN_HEAD_SIT (0,1.18,-.05), card z BEAN_CARD_Z 0; **MUG** CUP_HOLD (0,.95,.13) CUP_D .095 CUP_H .1; **STATUE** STATUE_C (-1.45,0,-1.85) PLINTH_W .62 PLINTH_H .95 STATUE_H 1.15 STATUE_YAW .6, head STATUE_HEAD (-1.45,1.85,-1.85), PIGEON_PERCH (-1.45,2.12,-1.85), **WRONG** STAMP_WRONG_C (plinth front, y .52); other tables PLAZA_TABLES |
| BRAIN (GAZE HQ) | (1000,0,0) | 2, 4 | x BR_X0 -2.6..BR_X1 2.6, z BR_BACK_Z -2..BR_FRONT_Z 4, ceiling BR_CEIL 3.3; **EYE WINDOWS** EYE_WIN_C (-1.2,2,-2) + (1.2,2,-2) d EYE_WIN_D 1.05; **DIAL** DIAL_C (0,1.72,-1.93) DIAL_R .4 DIAL_SWING 1.15; **BEACON** BEACON_C (0,2.42,-1.88); **DESK** GUARD_DESK_C (1.3,0,-.72) DESK_W .9 DESK_D .45 DESK_TOP .62; **BUTTON** BUTTON_C (1.05,.74,-.66) BUTTON_R .09; **GUARD** GUARD_L (1.38,0,-1.1) GUARD_SC .78; **THE VIEW** VIEW_GROUND_Y .95 from VIEW_Z0 -4.5; **FAR STRANGER** FAR_BENCH_C (-1.5,.95,-7), FAR_SEAT (-1.5,1.4,-7.15) FAR_SC 1; **SHAPES** SHAPE_C coat (1.35,.95,-5.6) / pigeon (-1.1,1.45,-4.7) / poster (1.1,1.75,-7.4); sun 268 / 7 |
| LAB | (2000,0,0) | 3 | x LAB_X0 -3..LAB_X1 3, z LAB_BACK_Z -2.4..LAB_FRONT_Z 4.5, ceiling LAB_CEIL 3.4; **WINDOWS** LAB_WIN_C (-2.2,1.95,-2.4) + (2.3,1.95,-2.4) LAB_WIN_W .9 x LAB_WIN_H 2; **SCIENTIST** SCI_L (-1.45,0,-1.1) SCI_SC .95; **CARDS** CARDS_C (-.62,1.3,-1.35) CARD_W .6 x CARD_H .78 CARDS_YAW .2 CARD_N 3; **TESTERS** TESTER_SEATS (.25,.55,-.8) / (.95,.55,-1.3) / (1.65,.55,-1.8) TESTER_SC .9; **BUTTONS** TESTER_BTN (x, .92, seat z + .38) TESTER_BTN_R .08; **BAR** BAR_C (.55,1.95,-2.35) BAR_W .36 x BAR_H 1.3, plate BAR_LABEL_C (.55,2.84,-2.34) 1.1 x .4; sun 255 / 7 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-96 | plaza / golden | **C1hook STILL 0-40** -> push -> **C1zap STILL 60-96** | THE HOOK: frame 0 = frozen mid-sip, eyes slid left, the neck tingle, sweat; **prickle ON "staring" 24**; "YOU" 39; **THE ZAP ON "Right" 66** (jolt, eyes pop, mug rattle 66-76), frozen again on "now" 74, eyes creep back left -> HARD CUT |
| 2 | 96-306 | brain / hq | **C2dial STILL 96-130** -> glide -> **C2view STILL 150-205** -> glide -> **C2snap STILL 228-306** | "That's" 96: GAZE HQ; the needle wobbles, the guard puzzled; **"?" settled ON "guessing" 115**; C2view: through the LEFT eye window: the far stranger in sunglasses, head drifting; the guard peers, shading his brow; **glint ON "looking" 189**; C2snap: **shrug 243-252, palm SLAM 258, the needle swings 262-270 and SNAPS to "AT ME!" ON 271** (KICK), gasp 271-300 -> HARD CUT |
| 3 | 306-525 | lab / lab | **C3cards STILL 306-386** -> glide -> **C3row STILL 404-525** | "Scientists" 306: the scientist presents the first face card; **flips: card 2 settled ON "blurrier" 364, card 3 ON "eyes" 382**; C3row: **slams 411 / 420 / 443 / 450 / 461, ALL THREE ON "me." 465** (bar maxes, "AT ME!" flashes); THE PAUSE 475-525: cheers, the scientist nods + writes -> HARD CUT |
| 4 | 525-570 | brain / hq -> **alarm 525-533** | **C4alarm STILL 525-570** | **"Now" 525: THE TURN: the beacon flips up + spins on**, blue dark + red sweeps; the guard panics: **coat rack 530, pigeon 541, poster 552** (each a palm slam + the needle SNAP) -> HARD CUT |
| 5 | 570-732 | plaza / golden | **C5meme STILL 570-694** -> glide 694-718 -> **C1hook STILL 718-732** | "Your brain" 570: frozen; **THE SPIN 572-586**; the statue 588; **THE STARE-DOWN 590-640**; **"WRONG" stamp settled by 600 (ON 601)**; **the guard's cameo + "NEVER MISS / A STARE" settled by 612 (ON 614-623)**, salute, sinks 636-648; **FOLLOW 643** (LEFT fist, board screen-right), proud grin; POOF 690-698; the left hand back to the mug 698-708; the mug rises 702-722, the stare returns 706-718 = frame 0 (THE LOOP) |

## Beat list (frame per key word; story.ts BEAT / WF)
you 0, feel 7, someone 14, **staring 24**, at 35, **you2 39**, **right 66**, **now 74**, **thats 96**, your 104, brain 108, **guessing 115**,
when 148, it 154, cant 157, tell 164, where 170, someone2 176, is 185, **looking 189**, it2 231, just 235, **assumes 241**, theyre 253,
looking2 259, at2 267, **you3 271**, **scientists 306**, tested 322, it3 333, the 359, **blurrier 364**, the2 378, **eyes 382**, the3 401,
**more 405**, **people 411**, **said 420**, theyre2 443, **staring2 450**, at3 461, **me 465**, (pause 475-525), **now2 525**, the4 531,
weird 535, part 543, **your2 570**, brain2 577, would 584, rather 589, be 597, **wrong 601**, than 609, **miss 614**, a 620, **stare 623**,
**follow 643**, for 652, more2 657, weird2 665, body 673, **facts 682** (ends 696).

## Key reads (at phone size; check in the named cameras)
- **C1hook (0-40, 718-732):** BEAN big + centred, face + mug + the tingle core BELOW .37 under a THREE-line hook; the statue out of frame.
- **C1zap (60-96):** his face + the screen-left side of his neck big (the zap spark readable), the mug at chest.
- **C2dial (96-130):** the dial ("?" >= 6 %) + both eye windows + the guard whole to the desk.
- **C2view (150-205):** the far stranger whole through the window rim, sunglasses readable; the guard's head whole at the edge.
- **C2snap (228-306):** the needle + "AT ME!" >= 6 % + the guard + his button in one frame.
- **C3cards (306-386):** the scientist + the card faces (the eyes' blur readable at phone size).
- **C3row (404-525):** three testers' heads whole on the diagonal (no stacking) + their buttons + the bar ("AT ME!" >= 6 %).
- **C4alarm (525-570):** the beacon + the dial + both windows (the shapes) + the guard: cause + effect in ONE frame ON 525.
- **C5meme (570-694):** BEAN + the statue (its face whole, the pigeon) + the sun disc; "WRONG" >= 6 %; the guard's sign >= 6 % above BEAN
  (never over a face); FOLLOW screen-right of his head.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, FPS, MIX_SAMPLES, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, shotAt, inPlaza / inBrain / inLab / inHook, layersAt,
  HOOK_* consts, CAP_OFF, PAUSE, BEAT, LOOP_N / CYC_P / BEAT_P / BPM, cyc / cycSin / beatPh / beatIdx / pair / keys / wob / spring / grow /
  popAt / slamAt / **stampAt** / **settleAt** / hash2 / along3 / polyLen3.
  - **stareAt(t)** {level, tingle, zap, slide, sweat}: BEAN's SUSPICION meter (the neck tingle, the zap, the eye slide, the sweat; 0.55 at 0
    == 732).
  - **hookAt** {freeze, sip, jolt, wide, rattle}; **dialAt** {needle, q, lit, snap, whir}; **guardAt** {puzzle, look, peer, shrug, press,
    gasp, panic}; **farAt** {yaw, glint}; **CARD_F** [364, 382] + **cardsAt** {shown, flip, blur}; **sciAt** {present, flipHand, nod,
    write}; **BUTTON_F** + **testerAt(i)** {press, eager, cheer}; **barAt** {level, tick, flash}; **alarmAt** {on, spin, sweep};
    **SHAPE_F** {coat 530, pigeon 541, poster 552} + **shapeAt** {k, out}; **memeAt** {spin, reveal, meme, lids, brow, lean, back};
    **STAMP_F** {wrong 601} + **wrongAt**; **guardPopAt** {hatch, rise, sign, salute, sink}; **pigeonStateAt** {coo, turn}; **endAt**
    {sign, grin, poof, settle, sip, stare}.
  - Anchors: **beanSeatAt**, **guardSoles**, **guardHatchAt** (5), **farSeatAt**, **sciSoles**, **testerSeatAt(i)**, **pigeonAt** (4 + 5).
  - Every TABLE_* / CHAIR_* / SEAT_Y / BEAN_SEAT / BEAN_HEAD_SIT / BEAN_CARD_Z / CUP_* / STATUE_* / PLINTH_* / PIGEON_PERCH / STAMP_WRONG_C /
    PLAZA_* / CAFE_Z / BR_* / EYE_WIN_* / DIAL_* / BEACON_C / GUARD_* / DESK_* / BUTTON_* / VIEW_* / FAR_* / SHAPE_C / LAB_* / SCI_* / CARD* /
    TESTER_* / BAR_* / *_SUN_* constant. The BEAN body consts, **ST_PAL** (+ compat palettes), camAt / dofAt / CAMS / RIDE / KICKS ([66,
    .0008], [271, .0014], [525, .0008], [596, .001]).
- **glyph.ts (lead):** drawTingle, drawZap, drawQuestion, drawStamp, drawPlate, drawSparkle, drawTicks, drawSweat, drawCoo.
  **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets. **sets_layout.ts (a):** PLAZAD, BRAIND, LABD, worldSun, rigAt, inWatermarkOf, inWatermark (1/5), inWatermarkBrain
  (2/4), inWatermarkLab (3). **sets_plaza.ts (a):** PlazaShell. **sets_brain.ts (a):** BrainShell (+ THE VIEW). **sets_lab.ts (a):** LabShell.
- **looks.ts (a):** LOOKS (golden, hq, lab, alarm), LookDef, SunKey ("plaza" | "brain" | "lab"), sunKeyOf. **lightfx.ts (a):** LightFx, fkAt,
  FK {haze, halo, rim, motes, lanterns, beams, practicals, dial, beacon}. **lightfx_place.ts (a):** PlazaFx, BrainFx, LabFx.
- **body.ts (b):** Body, **dialBodyAt** {C, r, tip, qC + dialAt}, **buttonTopAt**, **beaconAt** {C, aim + alarmAt}, **cardsBodyAt** {C,
  topEdge + cardsAt}, **testerButtonAt(i)**, **barBodyAt** {C, label, fillTop + barAt}, **statueAt** {head, eyes, perch, stamp, wrong}.
- **props.ts (b):** Props (plaza + HQ + lab dressing; the shot-4 coat rack + face poster).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who, safeTurn(A, dir, keepIndex), headAt, noseAt, eyesAt, mouthAt, handAt(id, t, "R"|"L"),
  **neckAt**, **mugAt**, headScr, **signAt**. **cast_st_chars.ts (c):** stChars, stCharHead, **farGlassesAt**, **pigeonHeadAt**,
  **guardSignAt**.
- **fx.ts (c):** fxAt (neck tingle, zap, sweat, mug rattle, glint, slam ticks, guard sweat, spin ticks, coo, poof, hatch puff). Its header holds
  the exhaustive text list: "SOMEONE IS / STARING AT / YOU", "AWAY", "AT ME!", "?", "AT ME!" (bar), "WRONG", "NEVER MISS / A STARE",
  "FOLLOW", the captions. No other text.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| golden | 1, 5 | the plaza at golden hour: low sun 240 / 6 behind the statue, the SUN DISC in C5meme, warm rims + backlight, long shadows toward the lens, blue shade on the fronts, haze + motes; == the hook (THE LOOP) |
| hq | 2, 4 to 525 | GAZE HQ cosy + warm: low sun 268 / 7 through the two big eye windows, the dial's warm backlight, the green desk lamp |
| lab | 3 | bright + clean: low sun 255 / 7 through the tall windows, long warm floor beams, cool mint shade |
| alarm | 4 from 525-533 | THE TURN: blue dark, THE BEACON's soft red rotating sweep, the view outside dims to dusk blue; the dial + faces readable |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/st_<name>/videos/stare/` (with videos/bridge and videos/common; entry
`src/sandboxes/st_<name>/index.tsx`). The merge base is **/home/user/lookmatch/stare_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_st*` / `lightfx_st*`, `body_st*` / `props_st*` / `ov_*`,
  `cast_st*` / `fx_st*`).
- Do NOT edit story.ts, world.ts, Stare.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/stare, src/videos/itch, src/videos/alarm or any other short (copy what you reuse INTO your sandbox), any other
  sandbox (**never src/sandboxes/it_***), or src/Root.tsx. **Never pkill chrome** (itch is rendering).
- **Keep CPU use modest (three builders share the machine, itch's render too): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | st_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_plaza**, **sets_brain**, **sets_lab** (placeholders), sets_ph, sets_kit, ... + new sets_st*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_st*) |
| b INTERIOR / PROPS + overlays | st_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_st* / props_st*), `ov_*.tsx` |
| c CAST + FX | st_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_st_chars** (placeholder) + new cast_st*), `fx.ts`, `fx_*.ts` (+ new fx_st*) |
| lead | (src/videos/stare) | `story.ts`, `world.ts`, `Stare.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### a. SETS + LOOKS (sandbox st_sets)
The sets_plaza / sets_brain / sets_lab / sets_layout / lightfx / lightfx_place headers are the spec.
- **THE PLAZA:** a sunny cartoon town plaza + café terrace reaching the horizon: terracotta paving, cream + apricot café facades with a
  red-and-cream striped awning, window boxes, potted bay trees, lanterns, a far fountain, rooftops + hazy hills under the low sun; BEAN's
  bistro TABLE + CHAIR (TABLE_* / CHAIR_*), other bistro tables. Keep the sky open beside the statue's head in C5meme (the sun disc). No
  signs with text.
- **GAZE HQ:** a cosy round security office inside his skull (soft, cute, never anatomical): navy-teal quilted walls, brass trim, a domed
  ceiling, wood floor + a round mustard rug, TWO BIG round EYE WINDOWS (brass rims + little eyelid hoods) and **THE VIEW** outside (the far
  plaza raised to VIEW_GROUND_Y, the far stranger's bench, a ledge for the pigeon, a board / wall for the poster, sky + the low sun).
- **THE LAB:** a bright clean lab: mint walls, pale tiles, tall windows with the low sun, white benches.
- **Lightfx:** the golden-hour haze + motes + rims, the SUN DISC halo (C5meme), lanterns; the eye-window beams + the dial backlight + the
  desk lamp; THE TURN's red rotating sweep from the beacon (FEATHERED lobes, never a hard beam, never a strobe) + the blue-dark drop; the
  lab's window beams + motes + the bar's glow. Never a veil over a face or a label.
- Tune the 4 looks to RULE 3. Check the watermark corner in every camera, including glides.

### b. INTERIOR / PROPS + overlays (sandbox st_interior)
The body.ts / props.ts headers are the spec.
- **THE GAZE-O-METER** (dialBodyAt): the brass-rimmed dial, sectors "AWAY" / "?" zone / "AT ME!", the needle on dialAt.needle, the "?"
  (drawQuestion, >= 6 %, settled ON 115), the SNAP (the "AT ME!" sector lights red + a flash ring, >= 6 % ON 271).
- **THE DESK + BIG RED BUTTON** (buttonTopAt; chest height), **THE ALARM BEACON** (beaconAt: folded dark -> flips up + spins 525-531).
- **THE CARD EASEL + 3 FACE CARDS** (cardsBodyAt): cartoon faces, crisp -> blurry -> very blurry soft round eyes (cute), the page flip
  (settled 2 frames before 364 / 382).
- **THE TESTER BUTTONS** (testerButtonAt: pedestals in front of each tester, caps at chest height), **THE "AT ME!" BAR METER** (barBodyAt:
  the red fill climbing on barAt.level, the plate "AT ME!" >= 6 % ON 465, glowing with barAt.flash).
- **THE STATUE + "WRONG"** (statueAt): a verdigris garden statue of a generic bean on a sandstone plinth (blank round eyes, calm smile, arms
  down or folded high, NOTHING held, no raised arm), visible in shot 5 only; the "WRONG" stamp (drawStamp, stampAt: SETTLED from 600) on
  the plinth front, >= 6 % in C5meme.
- **Props:** café dressing, HQ dressing, lab dressing, the shot-4 COAT RACK (slides in 524-530, out 538-544) + FACE POSTER (springs up
  546-552). No text except fx.ts's list.

### c. CAST + FX (sandbox st_cast)
The cast.ts / cast_st_chars.ts / fx.ts headers are the spec.
- **BEAN SEATED** (coral long-sleeved jumper, cream chinos, brown boots) on the bistro chair behind the café table, the MUG in both hands at
  CHEST height (elbows on the table edge; never above his chin; the table hides his lap). Frame 0 frozen mid-sip, eyes slid hard left (head
  square), knotted brows, tight mouth; the prickle 24; THE ZAP 66 (jolt, eyes pop round, the mug rattle); shot 5: THE SPIN (572-586, the
  mug still at his chest), the reveal 588, **THE STARE-DOWN** (slits, cocked brow, puffed cheeks, the lean-in), back to the lens 634-646,
  FOLLOW (LEFT fist, board screen-right; the mug in his RIGHT hand), grin, POOF, the mug back to frame 0 = THE LOOP. **The placeholder is a
  rough standing card sunk behind the table: rebuild.**
- **THE GUARD** (tiny BEAN-alike, navy uniform, peaked cap, plain gold badge): puzzled, peering + brow-shade, shrug, palm SLAM on
  buttonTopAt, gasp; shot 4 panic slams; shot 5 the hatch cameo with "NEVER MISS / A STARE" (drawPlate on the board, the pole at his chest)
  + a salute, sinking back.
- **THE FAR STRANGER** (lime track jacket, bucket hat, round dark sunglasses): seated, arms folded high, the head drifting (farAt.yaw).
- **THE SCIENTIST** (white lab coat, teal top, purple bun, round glasses): present, flip the cards (hand on cardsBodyAt.topEdge), nod,
  write on a flat clipboard at chest height.
- **THE TESTERS** (3 generic beans, long sleeves): eager, flat-palm SLAMS on testerButtonAt(i) per BUTTON_F, cheers (hands up at shoulder).
- **THE PIGEONS** (round, cute, lilac-grey): on the statue's head (5), sliding onto the window ledge (4); coo bobs; never looking at BEAN.
- **FX:** the neck tingle + hairs, the zap, sweat, the mug rattle, the glint, slam ticks, guard sweat flicks, spin speed ticks, coo puffs,
  the poof, the hatch puff. Never over eyes, never in the hook band 0-75 above .37, never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN's face + the mug + the tingle under a THREE-line hook (bottom .345): little vertical room.
- **C1zap:** the push 40-60 must land before "Right" 66; the neck + face big.
- **C2view:** reading the sunglasses + the head drift through the window rim at phone size; the guard's head whole at the edge.
- **C3cards / C3row:** the blur reading on the card eyes; three testers + the bar "AT ME!" >= 6 % in 9:16.
- **C4alarm:** beacon + dial + both windows + the guard in one frame ON 525; only 45 frames: three shape gags must read.
- **C5meme:** BEAN's spin + the statue whole + the sun disc + "WRONG" + the guard's sign + FOLLOW screen-right; the 694-718 loop glide;
  CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/stare-short/audio/mix.wav, muxed by out/runstare.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/itch-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/stare-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real pigeon / crowd / alarm recordings, no human voice for the gasp
  (a synthesized whoop), no OS / app notification sound, no recognisable melody of any real song, jingle or ad, no famous suspense / spy /
  horror theme**. ORIGINAL score + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 732, DUR 24.4 s, N = 1171200 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1171200` and `abs(DUR - 732/30) < 1e-6`
  - **CUTS = [0, 96, 306, 525, 570, 732]**; cues keyed off this brief, story.ts BEAT / stareAt / hookAt / dialAt / guardAt / farAt /
    CARD_F / cardsAt / BUTTON_F / testerAt / barAt / alarmAt / SHAPE_F / memeAt / STAMP_F / guardPopAt / pigeonStateAt / endAt, and the beat
    grid below. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (23.37 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in
  it ("me." ends 475, "Now" 525).

**Output and checks:**
- Write **mix.wav: exactly 1171200 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1171200).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit: peak in the first 40 ms: a tight low kick +
a comic "someone's watching" stab (a short muted-brass / plucked-low-string cluster with a quick creepy-cute vibraphone glint on top) + a
bright NECK-TINGLE ZING (a fast rising glassy chirp), landing ON the bed's downbeat. It is ALSO the loop landing: 700-731 builds into it
(the suspense pulse + the tingle shimmer rising as the mug rises).

**THE AMBIENCE (stem_amb):** the plaza at golden hour (1, 5): soft town-square air, a distant fountain trickle, faint far chatter as a
filtered wash (no words), distant swifts / sparrows (synth chirps), a soft café clink now and then (loop-safe at 0 / 732). GAZE HQ (2, 4): a
warm small-room hum, a soft desk-clock tick, the plaza muffled "through the eyes"; from 525 the room tone drops low + a soft siren-hum bed
under the beacon. THE LAB (3): a clean airy room tone, a soft fridge / equipment hum.

**THE BED (music):** a sneaky, tiptoe "suspicious" comic groove at **78.69 BPM** (story BPM; BEAT_P 22.875 frames; **exactly 32 beats per
732-frame loop: beat b at b x 36600 samples**, so the loop is sample-exact) with a **double-time TENSE SUSPENSE PULSE** (a muted low
pluck / heartbeat-like pulse on the eighths, 157.38 BPM) + pizzicato strings, a brushed kit, a low clarinet-ish synth line, little vibraphone
"glances"; ducked under the voice, out on the key hits. Shot 2 = the same groove, "control room" colour (soft bleepy arps, a ticking
hi-hat) + the radar ping; shot 3 = brighter, curious lab version (marimba plinks, a counting pizzicato that steps up with the bar); THE TURN
525 = an urgent version (a two-note alarm "wee-woo" synth on the beat, a low pulse doubled, tremolo strings); shot 5 = the sneaky groove
back, DROPPED OUT for the spin + the stare-down's tension (just the suspense pulse + a held tremolo), then proud for FOLLOW.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- you feel someone staring at you, right now
- that's your brain guessing, when it can't tell where someone is looking, it just assumes they're looking at you
- scientists tested it, the blurrier the eyes, the more people said: they're staring at me
- now the weird part, your brain would rather be wrong than miss a stare, follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (the bed may continue across 96 / 306 / 525 / 570 with a timbre
switch, on the beat grid). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-40** | **THE HIT on frame 0** + plaza ambience + the TENSE SUSPENSE PULSE (soft, tiptoe) + a faint continuous NECK-TINGLE shimmer (a high glassy fizz, level = stareAt.tingle); **"staring" 24: a NECK-TINGLE ZING (a quick rising glassy chirp) + a tiny prickle crackle**; a held breathy "frozen" string note |
| 40-65 | the push-in (a soft rising whoosh); the pulse a touch faster in feel (same grid, added ticks) |
| **66-95** | **"Right" 66: THE ZAP: a big electric-cartoon ZAP-ZING (a bright zigzag FM chirp shooting UP) + a comic jolt "boing" + the MUG RATTLE (two quick porcelain clinks 66-76, synth: short high bandpassed hits)**; "now" 74: everything freezes on a held tremolo; 90-95 a short riser into the cut |
| **96-147** | HARD CUT inside: the HQ hum + the muffled plaza; **the DIAL WHIR (a wobbly motorised "whirr-whee" following the needle wobble: dialAt.whir)**; a soft RADAR PING (a round sine ping with a short echo, every 2 beats); **"guessing" 115: the "?" pop (a quizzical two-note rising "boop-bip?" synth)** |
| **148-230** | the glide 130-150 (a soft whoosh); the window view: the plaza a little louder ("looking out"); the radar ping continues; the needle swinging (the whir rising + falling); **"looking" 189: the SUNGLASS GLINT (a tiny bright "ting" + sparkle shimmer)**; the guard's peer: a tiny squinting "hmm" synth (NOT a voice) |
| **231-305** | "assumes" 241: **THE SHRUG (a two-note "dunno" pizzicato)**; **258 THE BUTTON SLAM (a fat plastic "BONK" + a spring)**; 262-270 **the DIAL WHIR swinging up (a fast rising whir)** -> **271 THE SNAP: a hard mechanical "KA-CHUNK" + a bright red "DING" + a low boom (KICK)**; **the GUARD's GASP (271-280): a synthesized rising-falling WHOOP (a quick formant-filtered saw swoop, NOT a voice)**; 285-305 a small alarmed "bee-boo" sting tail |
| **306-386** | HARD CUT the lab: the curious lab bed; the scientist's present (a bright little "ta-da" pluck 306-312); **CARD FLIPS (a crisp paper "fwip" + a small page slap) settled ON 364 and 382 (the flip sound 356-362, 374-380, the slap on the settle)**; each new card a slightly "blurrier" detuned vibraphone note (the pitch smears more on card 3) |
| **386-475** | the glide (soft whoosh); **BUTTON SLAMS 411 / 420 / 443 / 450 / 461 (plastic "BONK"s, slightly different pitches per tester) + a COUNTER TICK (a mechanical "tk-tk" step + a rising pizzicato note) on each bar notch**; **465 ALL THREE: a triple BONK + the bar MAXES: a bright arcade "DING-DING-DING" + a fanfare blip** |
| 475-524 | THE PAUSE: the testers' cheer (a bright synth "yay" chord stab, NOT voices), the bar's glow hum, the scientist's pen scribble (soft filtered noise strokes); the bed thins; a riser into 525 |
| **525-569** | HARD CUT: **"Now" 525: THE TURN: THE BEACON SWING-ON (a mechanical flip "klak" + a rising siren-motor whine 525-531) + the rotating ALARM (a two-tone "wee-woo" synth on the beat, filtered, never harsh) + a low "dun" stab**; the room tone drops; **the PANIC SLAMS: 530 the COAT RACK (a slide-in squeak + BONK + SNAP), 541 the PIGEON (a slide-in flutter of synth wing flaps + a SYNTH COO (two soft low "oo-roo" sine-formant hoots, no real samples) + BONK + SNAP), 552 the POSTER (a "boing" spring-up + BONK + SNAP)**; the guard's sweat flicks (tiny plinks) |
| **570-600** | HARD CUT the plaza: ambience back, the bed DROPPED to the suspense pulse; **THE SPIN 572-586: a big dramatic SPIN WHOOSH (a rising-falling filtered noise sweep + a chair creak) landing on a "DUN!" stab 586**; **588 the reveal: a DEFLATED TROMBONE-ISH SYNTH "WAH-wah" (a sliding detuned brass-like saw with a wah filter, falling)**; the stare-down 590-640: a held thin tremolo + a slow ticking clock-like pulse (tension, comic) |
| **596-623** | **THE WRONG STAMP: a heavy rubber "THUNK" + a paper slap landing at 596-600 (KICK), settled ON 601**; **605 + 625 the PIGEON COO (the synth coo)**; **"miss a stare" 604-614: the HATCH (a tiny "pop" 604) + the guard rising (a quick rising slide whistle 605-610, synth) + the SIGN (a "bloop" settled 612) + a proud mini fanfare under "miss a stare" (614-623)** |
| **630-689** | the guard sinks (a falling slide 636-648 + the hatch "pop"); **"follow" 643: a bright proud sting + the sign "bloop"**; the bed back, proud |
| **690-731** | **the POOF (690-698: two soft "pff" puffs)**; the mug clink back (698-708: a soft porcelain tap); the glide back 694-718 (soft whoosh); **THE SUSPICION CREEPS BACK 700-731: the suspense pulse + the neck-tingle shimmer fade up, building INTO frame 0's HIT (THE LOOP)** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (96, 306, 525, 570).
- **THE PAUSE (475-525):** THE LAB keeps moving (the bar's glow, cheers, the scientist writing, breathing); HARD CUT ON 525.
- **THE LOOP 731 -> 0:** every module draws as a function of the global frame (hookAt / endAt / stareAt). Frame 731 + 1 == frame 0.
  Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 91.5 frames; 32 beats of BEAT_P 22.875).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces and labels stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or the sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache plate / stamp /
  glyph textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.st.json 2>&1 | grep "sandboxes/st_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4; never pkill chrome):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/st_<name>/index.tsx COMP=StareShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/stare/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it).
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need.
- **Check frames:**
  - hook + zap: 0, 1, 12, 24, 30, 39, 50, 60, 66, 68, 70, 74, 80, 95
  - GAZE HQ: 96, 100, 108, 115, 125, 140, 150, 160, 175, 189, 200, 215, 228, 241, 248, 258, 265, 271, 275, 290, 305
  - lab: 306, 320, 340, 356, 360, 364, 374, 382, 386, 395, 404, 411, 420, 443, 450, 461, 465, 470, 490, 510, 524
  - turn: 525, 527, 529, 531, 535, 541, 548, 552, 560, 569
  - meme + follow + loop: 570, 574, 579, 583, 586, 588, 592, 600, 601, 606, 610, 614, 623, 630, 638, 643, 646, 660, 682, 690, 694, 698,
    704, 712, 718, 722, 731 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
