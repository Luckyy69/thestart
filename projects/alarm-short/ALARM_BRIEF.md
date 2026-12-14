# "Body Alarm" (YOU WOKE UP BEFORE YOUR ALARM: your body has a SECRET ALARM CLOCK: expecting six, the brain starts pumping a WAKE-UP HORMONE (ACTH) about an hour before; THE TWIST: only if you KNOW the time: a surprise wake-up = NO hormone): build brief (shared by all agents)

Comp **AlarmShort** (src/videos/alarm, Alarm.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 649 frames =
21.6333 s**, mix **exactly 1038400 samples @ 48 kHz**. Voice /home/user/alarm-short/voice/{voice.wav, words.json} (20.63 s, 60 words, the
0.8 s pause already in it before "Now"; IGNORE the *_raw files). Output /home/user/alarm-short/body_alarm_2k.mp4 via **out/runalarm.sh**
(chunks out/chunks_alarm, seams on the cuts 0 / 114 / 490 / 561 / 649; the 534 cut is inside chunk 490-560).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Name Gone" (NAME_BRIEF.md / NAME_QA.md): the same kit, pipeline, sandboxes and rules.

## THE CHANNEL UPDATE (seventh use, after "Home Smell", "Foot Six", "Face Glow", "Earworm", "Phantom Buzz", "Name Gone")
1. **HOOK TEXT (lead-owned, DONE, wired in Alarm.tsx exactly like name): "YOU WOKE UP / BEFORE YOUR / ALARM"** ("ALARM" yellow), THREE
   lines, `HOOK_SIZE 140`, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), "ALARM" punches on "alarm" 45
   (HOOK_PULSE), gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .345**.
   **Everyone: nothing important under it 0-75**: BEAN's face, the clock face, the ring ticks below **HOOK_CLEAR_Y .37** in C1hook. No face,
   bright window, sun or sign behind the letters. Never over BEAN's face. Captions are off 0-60 (CAP_OFF).
2. **LENGTH 21.6 s**, 5 shots, 4 hard cuts (114, 490, 534, 561), a gag on every key word. The pause (336-373) is the only breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; all earlier QA lessons, name's included, are binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.** Every arm turn through edge-on uses
  cast.ts **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`. The clock TAP is a FLAT fingertips-together press from above.
- **THE BED LAW (shots 1, 3, 5):** BEAN's hands stay ABOVE the quilt at CHEST or FACE level (or holding the quilt's top edge at his chin).
  **Nothing under the quilt moves.** The quilt is a simple FLAT patchwork panel (rounded top edge, straight hem): NO bumps, lumps or tenting,
  never shaped to what is under it below the chest; it only breathes as one whole panel (1-2 %). The tap travels at chest / shoulder height.
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES (BEAN's pyjama sleeves to the wrist; the worker's boiler suit to the forearm; the roommate's hoodie).
    **No long tan arm curves, no stretched forearms:** clamp every IK reach (forearm >= 0.7 x upper arm). Out of reach -> TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above.** The roommate's pot +
    lid are at CHEST / FACE height, OUT to the sides. The worker's clipboard is at CHEST height; asleep, his hands rest on the armrests OUT at
    his sides, never in his lap.
  - **No tube-, worm-, tadpole-like fx.** The hormone is SEPARATE ROUND bubbles in a glass pipe (gaps always visible); ring ticks are short
    + blunt; puffs are round. The pipe itself is a straight-run brass-bracketed glass pipe with elbows, never a fleshy tube.
  - **No tongue anywhere** (snore = a small round mouth; yawn = a round "O"; the meme = a crooked "wha?" with teeth at most).
- **NEVER stage a character directly behind another** (no one behind another's hips, no heads stacking). The roommate stays IN THE DOORWAY
  (ROOMMATE_L, far screen-right), never behind / overlapping the bed. The worker is alone in his room.
- **Arms never cross faces.** The FOLLOW sign is in BEAN's LEFT hand beside his head screen-right; the tap arm stays below his face.
- **Faces are never cropped** (C1smug, C3surprise, every glide; the roommate in C3surprise is whole or fully out of frame; no one enters
  half-cropped on a hold).
- Generic people only. No logos, brands, real people or real app / platform UI. Spelling exactly as in fx.ts's text list.

## THE FACT (everyone must understand it)
1. **Self-awakening:** many people wake just before an alarm (Ikeda & Hayashi 2010).
2. **The mechanism** (Born, Hansen, Marshall, Mölle & Fehm, Nature 1999): sleepers told they'd be woken at 6 showed ACTH (a wake-up /
   stress hormone) rising from about an hour before 6.
3. **THE TWIST:** the group told they could sleep till 9, then woken by surprise at 6, had NO such rise: the body alarm only works if you
   KNOW the time.

How we show it:
- **THE BEDSIDE ALARM CLOCK (story clockAt / body clockBodyAt, THE STAR PROP):** red twin-bell clock, digital face. Frame 0: 5:59, the bell
  hammer FROZEN. 44 it flips 6:00, rings 45-54, BEAN's tap kills it on 54 ("beat you"). Shot 3: 6:00, silent (he expected 9). Shot 5: 5:58 ->
  5:59 ON 640 (his eyes snap = frame 0).
- **THE BRAIN NIGHT SHIFT (shots 2 + 4):** inside his skull a cosy night-shift control room. THE WORKER (a tiny BEAN-alike in a navy boiler
  suit + a long striped NIGHTCAP) winds the giant brass **"SECRET ALARM" dial** to six (192-228, CLUNK 227 "six"), trots to the **VALVE**
  and spins it (252-272): ROUND orange **WAKE-UP HORMONE** bubbles flow from the **TANK** up the glass pipe toward the eye windows (269+); the
  **WALL CLOCK** flips 4:59 -> 5:00 on "pumping" 269; the **STATUS SIGN** on its pole rises "1 HOUR BEFORE" (308-314).
- **THE TURN (373):** the hormone reaches the eyelids: the two pink **EYELID BLINDS** over the round eye windows SNAP UP and the low golden
  SUNRISE floods in (the sun disc in the right eye window). Then **THE SCHEDULE CLIPBOARD:** "SCHEDULE / 6:00", slap on "know" 445, ✓ on
  "time" 454.
- **THE PEAK (shots 3 + 4):** another morning, BEAN expects to sleep in: the ROOMMATE clashes a pot + lid ON 497 + 503 -> BEAN rockets up:
  THE MEME "THE BED-HEAD REBOOT"; cut inside: the tap is DRY (a dust cough), the worker ASLEEP in his armchair, "NO HORMONE".

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("Ever woke up one minute before your alarm? That's not luck."), ONE explanation (the secret alarm clock,
   the wake-up hormone an hour before), ONE twist ("Now the weird part. It only works if you know the time."), the peak ("Surprise wake-up?
   No hormone."), follow.
2. **CAMERA:** 4 hard cuts (114, 490, 534, 561) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **alarm 45, luck 93, secret alarm clock 145-165, six 227, pumping 269, hormone 292, hour before 311-319, Now 373, know the time
     445-454, Surprise 490-503, No hormone 535-540, Follow 561.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character.
3. **LIGHT:** pre-dawn blue, then a low golden sunrise; long shadows, haze.
   - **Bedroom "predawn" (1, 5 = THE LOOP):** deep blue room, the window a dark-blue sky with a faint peach horizon band + one far
     streetlamp, the clock's warm amber face the only warm source.
   - **Brain "night" (114-373):** cool blue-dark, the dial's glow, the tank's orange glow, the bubbles.
   - **THE TURN 373 (night -> dawn 373-381) with a VISIBLE cause:** the eyelid blinds snap up (373-377) and the sunrise pours in, the SUN
     DISC in the right eye window. Cause + effect in ONE frame (C2window).
   - **Bedroom "sunrise" (490-534):** the SUN DISC rising in the bedroom window behind the bed, long golden shadows across the quilt, haze.
   - **Brain "dry" (534-561):** blinds blasted open, flat glary daylight, the tank dark + empty.
4. **FACES:** one feeling per line. **THE MEME only at 503-534 (inside the 490-560 peak): "THE BED-HEAD REBOOT"** (memeAt): sitting bolt
   upright, the quilt clutched at his chin in BOTH fists, hair BLASTED STRAIGHT UP into a tall spiky crest (quivering), MISMATCHED eyes (one
   HUGE round eye with a turning SPIRAL pupil + one tiny squinting PINPRICK), a red PILLOW-CREASE across one cheek, a crooked "wha?" mouth (NO
   tongue), a slow dazed wobble, "WHERE AM I?" thought bubble 510-534. NOT a spinner (name), NOT cross-eyed, NOT orbiting birds / stars, NOT
   a wink.

## Lessons (binding; NAME_QA.md A1-A4 / B included)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the tap (46-66), the meme fists (503-534), FOLLOW (561-624), the
  worker's pat / crank / wheel / clipboard / slap (160-490), the roommate's pot + lid (490-534). (name A1: no long point forearm; A2: no arm
  hidden at the hip; A3: no hand passing the belly; A4: no face cropped in a glide.)
- **No 1-frame pops / flips.** Pop-ins scale from 0 (the status sign, ✓, "WHERE AM I?", FOLLOW). The POOF (606-614) shrinks the WHOLE sign
  + pole uniformly.
- **Hands sit ON their contact points:** `clockBodyAt.btn` (the tap), `dialBodyAt.knob` (crank), `valveAt.grips` (wheel), the clipboard
  (`clipAt`), the pot handle / lid knob (`potAt`), the FOLLOW pole, the quilt edge. The gripping hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size, strong contrast:** every label >= 6 % of the frame height ON its key word: the clock "5:59" 0 (C1hook),
  "6:00" 45, "SECRET ALARM" 156-165 (C2dial), "WAKE-UP HORMONE" 292 (C2tap), "5:00" 269 (C2tap), "1 HOUR BEFORE" 311-319 (C2tap), "6:00 ✓"
  454 (C2clip), "WHERE AM I?" 510+ (C3surprise), "NO HORMONE" 540 (C4dry), FOLLOW 561+.
- **Frame 0 is a scroll-stopper.** BEAN in bed, BIG, his face below the hook, EYES SNAPPED WIDE OPEN in the dark-blue pre-dawn, staring at
  the bedside clock reading **5:59**, its bell hammer frozen, both fists at the quilt edge at his chin. Motion from frame 1 (breathing, the
  twitch 8, the squint 20-40).
- **Labels and signs appear only after the camera LANDS**, never over a face, never cut by a frame edge (no partial words). Signs have
  poles (the STATUS sign; FOLLOW).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for room shots 1/3/5,
  `inWatermarkBrain` for 2/4). No window glow, sun, bubble or label there.
- **Lighting rules:** no hard light-shaft lines (the sunrise beams are FEATHERED); no floating box sets (the bedroom and the control room are
  closed rooms); every set has a VISIBLE light source (**the sun disc rising in the bedroom window in shot 3** + in the eye window from 373).
- **No dark disc / halo round heads. No haze veil over a face, a label or the sign.**
- **Long holds need secondary life:** breathing (the quilt panel as a whole), the clock glow pulse, the pipe bubbles, the dial's tick, the
  worker's bob, motes in the sunrise.
- **THE LOOP is seamless (648 -> 0).** 649 = 8 x 81.125 (CYC_P; BEAT_P 20.28 = 88.75 BPM): periodic motion uses `cyc(f)` / `cycSin(f)` /
  `beatPh(f)` or is still at 0 and 649. `pair()` is never used in frame 0.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/alarm/genwords.py). W / WE (s), WF / WEF (frames). Repeats suffixed
  (`up2`, `your2/3`, `alarm2`, `before2`, `you2`, `the2`, `wakeup2`, `hormone2`, `weird2`, `body2`); contractions without apostrophes
  (`thats`, `its`). "facts." ends at frame 615.
- **Timeline + contracts: src/videos/alarm/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points, AL_PAL (+ the
  compat palettes the copied kits import), CAMS / KICKS / dofAt.
- **world.ts / Alarm.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` switch overlays off for stills.
- **glyph.ts (lead):** `drawClockFace(g, text, cx, cy, w, {glow, roll, flip})` (EVERY clock face: bedside + wall), `drawThought(g, text,
  cx, cy, w, trail, {alpha})` ("WHERE AM I?"), `drawZzz(g, cx, cy, h, ph)`, `drawRingLines(g, cx, cy, w, d, k)`, `drawShock(g, cx, cy, r,
  u)`, `drawCheck(g, cx, cy, s, k)`.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is
  still the name card ROUGHLY rolled into bed (cast repaints + rebuilds him lying); body draws grey labelled boxes (the clock face is a STATIC
  "5:59" label: body must drive it from clockAt.text). The first-pass cameras are rough: frame against the CONTRACT points.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| ROOM (the bedroom) | (0,0,0) | 1, 3, 5 | x -2.6..2.6, z -1.5 (back wall)..4.5, ceiling 2.7. **THE BED** along the back wall, x -1.3..1.0, z -1.48..-0.25, mattress top .5, headboard 1.05 (head end at -x = screen-left); **BEAN** on ONE card in the plane z BEAN_CARD_Z -.5, rolled +90°, BEAN_BED_O (-1.15,.5,-.5), head BEAN_HEAD_BED (-.85,.76,-.5), sitting BEAN_SIT_HEAD (-.6,1.3,-.5); quilt edge QUILT_EDGE_X -.62, QUILT_Y .68; **NIGHTSTAND** (-.42,0,-.02) r .19 top .56 in FRONT of his shoulders; **CLOCK** CLOCK_C (-.42,.7,-.02) h .3, face d .18, yaw -.35, button CLOCK_BTN (-.42,.865,-.05); **WINDOW** (-.15,1.72,-1.5) 1.25 x 1.05 (the sun disc in shot 3); **DOOR** (1.75,1,-1.5) .85 x 2; **ROOMMATE** ROOMMATE_L (1.75,0,-1.0) SC 1; sun 270 / 4 |
| BRAIN (the night-shift control room) | (1000,0,0) | 2, 4 | x -2.4..2.4, z -2..4.6, ceiling 3.4; **EYE WINDOWS** EYE_WIN_C (±.75,2.6,-2) d .9 + the eyelid blinds; **WAKE lamp** WAKE_C (0,2.6,-1.92) d .42; **TANK** TANK_C (-1.65,0,-1.35) r .48 h 1.7, label TANK_LABEL_C (-1.65,.78,-.85) .9 x .46; **VALVE** VALVE_C (-.95,.86,-1.2) d .44, SPOUT_C (-.95,.5,-1.12); **HORMONE_PIPE** valve -> up the back wall -> the eye windows, PIPE_R .06; **WALL CLOCK** (-1.55,2.25,-1.94) d .52; **STATUS** pole STATUS_POLE_L (-.05,0,-1.6), board STATUS_C (-.05,1.75,-1.6) .95 x .4; **DIAL** DIAL_C (1.55,1.35,-1.94) d 1, plaque (1.55,.68,-1.92) .95 x .26, CRANK_C (2.02,1,-1.8); worker spots WK_DIAL_L (2.08,0,-1.25), WK_VALVE_L (-.6,0,-.7), **ARMCHAIR** CHAIR_L (-.7,0,-.35); WORKER_SC .72; sun 272 / 6 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-114 | room / predawn | **C1hook STILL 0-60** -> glide -> **C1smug STILL 80-100** -> push 100-113 | THE HOOK: frame 0 = the wide-eyed stare at 5:59, the hammer frozen; twitch "woke" 8, squint 20-40; **44 flips 6:00, "alarm" 45 RINGS** (bells shaking, ring ticks), flinch, his RIGHT hand reaches at chest / shoulder height, **TAP ON 54** (ring dead), back to the quilt edge 57-66; smug smile; **"That's not luck" 78-104**: eyes slide to the LENS 84-90, brow WAGGLE on "luck" 93 -> HARD CUT |
| 2 | 114-490 | brain / night -> **dawn 373-381** | **C2dial STILL 114-232** -> **C2tap STILL 250-336** -> (the pause) -> **C2window STILL 356-410** -> **C2clip STILL 428-490** | "Your body" 114: the worker DOZING on the crank, snorts awake 120; **"secret alarm clock" 145-165**: the plaque "SECRET ALARM" glows 143-148, the dial face lights 163-167, a proud pat 160; yawn 186-198; **"expect to wake up at six" 190-227**: he WINDS the crank, the WAKE hand sweeps to six, **CLUNK ON "six" 227** (KICK); trot to the valve 234-250; **"brain starts pumping" 252-272**: he spins the wheel, the round orange bubbles flow 266+, **wall clock 4:59 -> 5:00 ON "pumping" 269**; **"wake-up hormone" 292**: the tank label lights 286-292; **"about an hour before" 302-319**: the STATUS SIGN rises "1 HOUR BEFORE" 308-314 (>= 6 % ON 311-319); the pause 336-373: the wall clock RACES 340-370 to 6:00, the bubbles reach the eyelids; **"Now" 373: THE TURN**: the blinds SNAP UP, the sunrise floods in (sun disc in the right eye window), the worker dazzled; status lowered 404-414; **"know the time" 445-454**: the SCHEDULE clipboard "6:00", slap 445, **✓ ON 454**, a knowing nod -> HARD CUT |
| 3 | 490-534 | room / sunrise | **C3surprise STILL 490-534** | "Surprise" 490: another morning, the SUN DISC rising in the window, the clock reads 6:00 silent, BEAN DEEP asleep (snore, drool bead, Zzz); the ROOMMATE in the doorway raises a pot + lid 490-495, **CLASH 497** (BEAN twitches) + **CLASH 503 "wake-up"** -> BEAN ROCKETS UP to sitting: **THE MEME "THE BED-HEAD REBOOT" 503-534**, "WHERE AM I?" 510-534 -> HARD CUT |
| 4 | 534-561 | brain / dry | **C4dry STILL 534-561** | **"No hormone" 535-540**: the blinds blasted open, glary daylight, the tank EMPTY + dark, the valve's spout coughs a dust puff 538, the worker ASLEEP in the armchair (nightcap over his eyes, Zzz), "NO HORMONE" rises on the status sign 535-541 (>= 6 % ON 540) |
| 5 | 561-649 | room / predawn | **C5follow STILL 561-612** -> glide 612-638 -> **C1hook STILL 638-649** | **FOLLOW 561-614** (LEFT hand, pole at chest height above the quilt, board beside his head screen-right), grin, **wink "facts" 600**, **POOF 606-614**; the hand settles back at the quilt edge 614-624, eyes shut 620-628; the clock 5:58; **640: 5:59 + his eyes SNAP OPEN** = frame 0 (THE LOOP) |

## Beat list (frame per key word; story.ts BEAT / WF)
ever 0, woke 8, one 20, minute 25, before 31, **alarm 45**, thats 78, not 87, **luck 93**, your2 114, body 120, **secret 145, alarm2 156,
clock 165**, when 190, expect 201, wake 214, **six 227**, brain 252, starts 260, **pumping 269**, wakeup 281, **hormone 292**, about 302,
**hour 311, before2 319**, (pause 336-373), **now 373**, weird 383, part 392, it 418, only 422, works 430, if 438, **know 445**, the2 450,
**time 454**, **surprise 490**, **wakeup2 503**, **no 535, hormone2 540**, **follow 561**, more 576, weird2 584, body2 592, facts 600.

## Key reads (at phone size; check in the named cameras)
- **C1hook (0-60, 638-649):** BEAN big, face + the clock BELOW .37 under a THREE-line hook, "5:59" >= 6 %, the hammer frozen, both fists at
  the quilt edge at his chin; the ring ticks + the tap readable 45-54.
- **C1smug (80-100):** BEAN's face big, eyes to the lens, the brow waggle; the clock (6:00) in frame.
- **C2dial (114-232):** the worker WHOLE + the dial + "SECRET ALARM" >= 6 % (156-165) + "WAKE" + the crank in one frame.
- **C2tap (250-336):** the valve + tank label "WAKE-UP HORMONE" + the wall clock "5:00" + "1 HOUR BEFORE" + the bubbles in one frame (the
  densest frame: the cam pass may split it).
- **C2window (356-410):** BOTH eye windows + blinds + the sun disc + the worker dazzled: cause + effect in ONE frame ON 373.
- **C2clip (428-490):** the clipboard "SCHEDULE / 6:00 ✓" >= 6 % + the worker's face.
- **C3surprise (490-534):** BEAN whole in bed + the roommate whole in the doorway (never behind him) + the sun disc in the window + the clock;
  after 503 BEAN's meme face big, "WHERE AM I?" beside it (never over a face / the watermark).
- **C4dry (534-561):** "NO HORMONE" >= 6 % + the dry tap + the empty tank + the sleeping worker. Only 27 frames: must read instantly.
- **C5follow (561-612):** FOLLOW + wink + poof, his face whole.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, FPS, MIX_SAMPLES, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, shotAt, inRoom / inBrain, layersAt, HOOK_* consts,
  CAP_OFF, PAUSE, BEAT, LOOP_N / CYC_P / BEAT_P / BPM, cyc / cycSin / beatPh / pair / keys / wob / spring / grow / popAt / hash2 / along3 /
  polyLen3.
  - **clockAt(id, t)** {which "bed"|"wall", text, flip, roll, ring, hammer, shake, tap, glow}: THE STAR PROP (bedside in 1/3/5, wall in 2/4).
  - **hormoneAt(id, t)** {spin, flow, front, level, tank, label, dry, cough}; **pipeBubblesAt(id, t)** [{P, r, k}] (round bubbles only).
  - **dialAt** {angle, crank, set, setK, glow, face, tick}; **lidsAt** {open, flutter}; **statusAt** {text, up, flip}; **workerAt** {doze,
    pat, yawn, crank, trot, wheel, proud, dazzle, clip, slap, check, nod, asleep, snore}; **hookAt** {stare, twitch, squint, flinch, reach,
    smug, lookCam, waggle}; **BANG_F** [497, 503]; **roommateAt** {raise, bang, grin}; **surpriseAt** {asleep, snore, drool, jolt, startle};
    **memeAt** {meme, hair, spiral, wobble, bubble}; **endAt** {sign, grin, wink, poof, settle, shut, snap, stare}.
  - Anchors: **beanBedAt**, **roommateSoles**, **workerSoles(id, t)** (dial -> valve 234-250; shot 4 the chair).
  - Every RM_* / BED_* / BEAN_CARD_Z / BEAN_BED_O / BEAN_HEAD_BED / BEAN_SIT_HEAD / QUILT_* / NIGHTSTAND_* / CLOCK_* / WINDOW_* / DOOR_* /
    ROOMMATE_* / BR_* / EYE_WIN_* / WAKE_* / TANK_* / VALVE_* / SPOUT_C / WALL_CLOCK_* / STATUS_* / DIAL_* / CRANK_C / WK_* / CHAIR_L /
    WORKER_SC / PIPE_R / HORMONE_PIPE / ROOM_SUN / BRAIN_SUN constant. The BEAN body consts, **AL_PAL** (+ compat palettes), camAt / dofAt /
    CAMS / RIDE / KICKS ([227, .0008], [497, .0016], [503, .0012]).
- **glyph.ts (lead):** drawClockFace, drawThought, drawZzz, drawRingLines, drawShock, drawCheck. **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets. **sets_layout.ts (a):** ROOMD, BRAIND, worldSun, rigAt, inWatermarkOf, inWatermark (1/3/5), inWatermarkBrain (2/4).
  **sets_bedroom.ts (a):** RoomShell. **sets_brain.ts (a):** BrainShell.
- **looks.ts (a):** LOOKS (predawn, night, dawn, sunrise, dry), LookDef, SunKey ("room" | "brain"), sunKeyOf. **lightfx.ts (a):** LightFx,
  fkAt, FK {haze, halo, rim, motes, clock, skyGlow, beams, practicals, glare}.
- **body.ts (b):** Body, **clockBodyAt** {C, face, normal, btn, bells, ...clockAt}, **wallClockAt**, **dialBodyAt** {C, plaque, window,
  knob, ...dialAt}, **tankAt** {C, label, ...hormoneAt}, **valveAt** {C, grips, spout, spin}, **gaugeAt**, **blindsAt**, **statusSignAt**,
  **chairAt** (seat).
- **props.ts (b):** Props (bedroom + control-room dressing).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "worker" | "roommate"), safeTurn(A, dir, keepIndex), headAt, noseAt, eyesAt,
  mouthAt, handAt(id, t, "R"|"L"), headScr, **signAt**. **cast_al_chars.ts (c):** alChars, alCharHead, **clipAt**, **potAt**.
- **fx.ts (c):** fxAt (ring ticks, pipe bubbles, Zzz, shockwave rings, "WHERE AM I?", dry cough, poof). Its header holds the exhaustive text
  list: "YOU WOKE UP / BEFORE YOUR / ALARM", "5:59", "6:00", "5:58", "4:59", "5:00" + the race digits, "SECRET ALARM", "WAKE" + 12 / 3 / 6 /
  9, "WAKE-UP HORMONE", "1 HOUR BEFORE", "NO HORMONE", "SCHEDULE", "6:00 ✓", "WHERE AM I?", "Zzz", "FOLLOW", the captions. No other text.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| predawn | 1, 5 | deep blue room, the window a dark blue sky + faint peach horizon + one far streetlamp, the clock's warm amber face the only warm source; == the hook (THE LOOP) |
| night | 2 to 373 | the cool blue-dark control room: the dial glow, the tank's orange glow + the bubbles, a desk lamp; the blinds shut |
| dawn | 2 from 373-381 | the blinds UP: the low golden sunrise through the eye windows (272 / 6), the sun disc in the right window, feathered warm beams + haze + motes |
| sunrise | 3 | the bedroom at sunrise: the SUN DISC rising in the window behind the bed, long golden shadows across the quilt, haze, warm rims |
| dry | 4 | the blinds blasted open, flat glary daylight, the tank dark + empty |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/al_<name>/videos/alarm/` (with videos/bridge and videos/common; entry
`src/sandboxes/al_<name>/index.tsx`). The merge base is **/home/user/lookmatch/alarm_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_al*` / `lightfx_al*`, `body_al*` / `props_al*` / `ov_*`,
  `cast_al*` / `fx_al*`).
- Do NOT edit story.ts, world.ts, Alarm.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/alarm, src/videos/name or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | al_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_bedroom**, **sets_brain** (placeholders), sets_ph, sets_kit, ... + new sets_al*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_al*) |
| b INTERIOR / PROPS + overlays | al_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_al* / props_al*), `ov_*.tsx` |
| c CAST + FX | al_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_al_chars** (placeholder) + new cast_al*), `fx.ts`, `fx_*.ts` (+ new fx_al*) |
| lead | (src/videos/alarm) | `story.ts`, `world.ts`, `Alarm.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### a. SETS + LOOKS (sandbox al_sets)
The sets_bedroom / sets_brain / sets_layout / lightfx_place headers are the spec.
- **THE BEDROOM:** a full, closed, cosy kid-ish bedroom: back wall + side walls + ceiling + floor + rug; **THE WINDOW** behind / above the
  bed (frame, sill, curtains half open: a dark-blue pre-dawn sky with a faint peach horizon band, rooftops, one far streetlamp; in "sunrise"
  the SUN DISC rising low in it, below the hook band / never in the watermark corner); **THE BED** (wooden headboard + footboard, mattress,
  sheet; the quilt + pillow are drawn IN BEAN's card by cast: leave the top of the mattress clean); the **bedside table** (body puts the
  clock on it); **THE DOORWAY** (open door, warm hall beyond) for the roommate; shelves, a lamp (off), slippers spot. No posters with text.
- **THE CONTROL ROOM:** a cosy night-shift room inside his skull (soft, cute, never anatomical: no brain folds, no veins): panelled walls,
  the two round EYE WINDOWS (brass rims; outside: the bedroom-window view of rooftops + the pre-dawn / sunrise sky) with deep wells where
  the eyelid blinds roll (body owns the blinds), the WAKE lamp, wooden floor + rug, pipe brackets along HORMONE_PIPE's route.
- **Lightfx:** predawn window glow + streetlamp glow + the clock's amber glow; the night control-room practicals; THE TURN's sunrise
  beams (FEATHERED, never hard shafts) + haze + motes; the bedroom sunrise rims + haze. Never a veil over a face or a label.
- Tune the 5 looks to RULE 3. Check the watermark corner in every camera, including glides.

### b. INTERIOR / PROPS + overlays (sandbox al_interior)
The body.ts / props.ts headers are the spec.
- **THE ALARM CLOCK** (clockBodyAt): red twin-bell clock, brass bells + hammer (frozen at 0; hammering 45-54; dead on the tap), top button
  (pressed by tap), digital face via glyph **drawClockFace** driven by `clockAt.text / flip / glow` (>= 6 % in C1hook). **Replace the static
  "5:59" placeholder label.**
- **THE BRAIN MACHINES:** the giant brass **SECRET ALARM DIAL** (face with 12 / 3 / 6 / 9 + a "WAKE" hand, the crank + knob, the "SECRET
  ALARM" plaque), **THE TANK** (glass, orange hormone level, "WAKE-UP HORMONE" label, a gauge), **THE VALVE** wheel + brass spout, **THE
  HORMONE PIPE** (glass, brass brackets, straight runs + elbows; bubbles are fx's), **THE WALL CLOCK** (drawClockFace; the race 340-370),
  **THE EYELID BLINDS** (pink roller blinds with a painted lash fringe; snap up 373), **THE STATUS SIGN ON ITS POLE** ("1 HOUR BEFORE" /
  "NO HORMONE", rises + flips), **THE ARMCHAIR** (shot 4; chairAt.seat).
- **Props:** bedroom (slippers, books, a plant, a glass of water, a lamp); control room (a mug, a toolbox, a coat hook, a blanket on the
  chair). No text except fx.ts's list.

### c. CAST + FX (sandbox al_cast)
The cast.ts / cast_al_chars.ts / fx.ts headers are the spec.
- **BEAN IN BED** (the name BEAN in a sky-blue PYJAMA top): ONE card in the vertical plane z BEAN_CARD_Z, rolled +90° (src/videos/jerk
  cast.ts is the reference), the PILLOW + the FLAT QUILT drawn IN the card; **THE BED LAW**. The stare (frame 0 == 649), the tap (54, ON
  clockBodyAt.btn), smug + look to lens + waggle; asleep + drool + snore; the JOLT to sitting (503) + THE MEME; FOLLOW (LEFT hand), wink 600,
  poof, settle, shut, SNAP 640. **The placeholder roll is rough (see the 0 still): rebuild it lying properly.**
- **THE WORKER** (tiny BEAN-alike, navy boiler suit, striped nightcap + pompom, slippers): doze, pat, yawn, crank (ON dialBodyAt.knob),
  trot, wheel (ON valveAt.grips), proud, dazzle, the SCHEDULE clipboard (clipAt; slap 445, ✓ 454 via drawCheck), nod; shot 4 asleep in the
  armchair.
- **THE ROOMMATE** (green hoodie, top-knot, joggers): in the doorway, pot (LEFT) + lid (RIGHT) at chest / face height, clashes ON 497 + 503,
  cheeky grin. Never behind BEAN.
- **FX:** ring ticks (45-54), round pipe bubbles, Zzz (worker 114-124 + shot 4, BEAN 490-503), shockwave rings ON BANG_F, "WHERE AM I?"
  (drawThought, >= 6 %), the dry cough 538, the poof. Never over eyes, never in the hook band 0-75 above .37, never in the watermark corner,
  never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN's face + the clock under a THREE-line hook (bottom .345): little vertical room; the tap arm must not cross his face.
- **C2tap:** label density (tank label, wall clock, status sign, valve, worker) at >= 6 % in 9:16; may need a mid-shot glide 302-308.
- **C2window:** both blinds + the sun disc + the worker in one frame ON 373; the status pole must not cut the worker's head.
- **C3surprise:** BEAN, the roommate in the doorway, the window sun and the clock in one frame; then the meme face big enough (cut-in?).
- **C4dry is only 27 frames.** The C5follow -> C1hook loop glide, and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/alarm-short/audio/mix.wav, muxed by out/runalarm.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/name-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/alarm-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real alarm-clock / phone alarm recording, no real air-horn sample, no
  OS / app notification sound, no recognisable melody of any real song, jingle or ad**. ORIGINAL score + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 649, DUR 21.6333 s, N = 1038400 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1038400` and `abs(DUR - 649/30) < 1e-6`
  - **CUTS = [0, 114, 490, 534, 561, 649]**; cues keyed off this brief, story.ts BEAT / clockAt / dialAt / hormoneAt / statusAt / lidsAt /
    workerAt / BANG_F / surpriseAt / memeAt / endAt, and the beat grid below. Frame f = sample `round(f * 1600)`.
- Voice = ../voice/voice.wav (20.63 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in
  it ("before." ends 335, "Now" 373).

**Output and checks:**
- Write **mix.wav: exactly 1038400 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1038400).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit: peak in the first 40 ms: a tight kick + a
comic "eyes SNAP open" stab (a bright two-note pluck "ding-dink" + a short rising zip), landing ON the bed's downbeat. It is ALSO the loop
landing: 628-648 builds into it (the 5:59 flip click 640 + the snap).

**THE AMBIENCE (stem_amb):** bedroom pre-dawn (1, 5): a soft room tone, a far bird or two, the clock's quiet TICK on every beat; shot 3
(sunrise): brighter birdsong, the same room tone. Brain (2, 4): a warm machine-room hum + soft ticking (the dial / wall clock), muffled.

**THE BED (music):** a sleepy-cute lullaby-to-morning groove at **88.75 BPM** (story BPM; BEAT_P 20.28 frames; **exactly 32 beats per
649-frame loop**: beat b at round(b x 1038400 / 32) samples, so the loop is sample-exact): music-box + pizzicato + soft brushed kit, ducked
under the voice, out on the key hits. Shot 2 = the same groove "night shift" (lower, a ticking clockwork bass); from 373 it blooms warm +
major (the sunrise); shot 3 = cut out for the crash, then the meme cue; shot 4 = a deflated sad trombone-ish synth; shot 5 = the lullaby back.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- one minute before your alarm, that's not luck
- secret alarm clock, wake up at six, pumping a wake-up hormone, an hour before
- now the weird part, know the time
- surprise wake-up, no hormone, follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (the bed may continue across 114 / 490 / 534 / 561 with a timbre
switch, on the beat grid). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-44** | **THE HIT on frame 0** + the bedroom pre-dawn room tone + **clock TICKS on the beat**; "woke" 8: a tiny eye-twitch "blink" pip; the squint 20-40: a suspicious low pizzicato walk |
| **44-60** | 44 the digit flip "clack"; **"alarm" 45-54: THE BELL ALARM RING (synthesized: a fast hammer between two detuned metal bells, FM-bell partials, a 25 Hz trill, the clock rattling), CUT DEAD ON 54 by the TAP (a plastic button "click" + a tiny clunk)**; the reach (a soft cloth rustle at 46) |
| 60-113 | smug: a sly two-note woodwind; the glide 60-80 (soft whoosh); **"luck" 93: a brow-waggle "boing-boing" (two tiny springs)**; **the push-in 100-113: a rising whoosh INTO the head** |
| **114-189** | HARD CUT inside: the machine-room hum + clockwork ticks; a sleepy SNORE + snort awake 120; **"secret alarm clock" 145-165: the plaque glow "shimmer" 143-148 + the dial face light-up "bwom" 163-167**; the pat 160 (a soft brass "tunk"); the yawn 186-198 (a small synth yawn slide) |
| **190-251** | THE CRANK: a ratchet "clk-clk-clk" on each turn (192-228); **"six" 227: THE CLUNK (a heavy brass clunk + a bright "ding")** (KICK); the trot 234-250 (patter footsteps in slippers) |
| **252-335** | **THE VALVE: a squeaky wheel 252-272**; **THE BUBBLING PIPES from 266: soft round "blup-blup" bubbles travelling up the pipe (panned with the bubble front), continuous until 490**; **"pumping" 269: the wall clock flip "clack" 4:59 -> 5:00**; **"hormone" 292: the tank label hum-on**; **"hour before" 311: THE STATUS SIGN: a rising pole whirr + a "ding"** |
| 336-372 | THE PAUSE: the bed thins to a held note + the bubbles; **THE CLOCK RACE 340-370: a fast-forward clockwork whirr, accelerating ticks** ending on a tiny bell 370 |
| **373-444** | **"Now" 373: THE TURN: THE BLINDS SNAP UP (two fast roller "FWAP"s + a lash flutter "brrrp") + THE CURTAIN-WHOOSH of light + THE SUNRISE SWELL (a warm major pad + bright chime bloom 373-400)**; birds through the windows; the worker's dazzled "ooh" blip; the status sign lowers 404-414 (whirr down); the clipboard up 410-420 (paper flap) |
| **445-489** | **"know" 445: the clipboard SLAP (a crisp palm "whap")**; **"time" 454: THE CHECK STAMP (a bright "ding!" + a marker "tsk")**; the knowing nod (a small "mm-hm" woodblock pair) 458-472; a riser into 490 |
| **490-503** | HARD CUT the bedroom at sunrise: birdsong, the room tone; BEAN's snore (a soft whistling snore loop); the pot + lid raised (a little metal scrape 490-495); **497: the FIRST CLASH (a synthesized pot-lid crash: inharmonic metal partials + noise burst)**; **503: THE BIG CLASH (louder, + a comedy AIR-HORN-like synth blast: detuned saw stack, NOT a sample)** |
| **503-533** | **THE JOLT: a big "BOING" on 503-504 + a hair "sproing-zap" (static crackle) 504**; **THE DIZZY WOBBLE 504-534: a woozy pitch-bending warble (vibrato synth + a slow tremolo), the spiral eye's turn as a soft rising/falling whistle**; "WHERE AM I?" pop 510 (a bubble "blup") |
| **534-560** | HARD CUT inside, "dry": glary room tone (thin); **538: THE DRY TAP COUGH (a dusty "pff-kh" + a squeak)**; **"No hormone" 535-541: a sad DEFLATE (a descending "wah-wah" + a deflating air hiss) as the status sign rises + "dong"**; the worker's slow snore under it |
| **561-605** | HARD CUT the bedroom pre-dawn: the lullaby bed back; **"follow" 561: a bright proud sting + the sign "bloop"**; **wink "facts" 600: a "tink"** |
| **606-648** | **the POOF (606-614: two soft "pff" puffs)**; the snuggle 614-628 (a quilt rustle + a contented sigh-pad), the clock ticks return; the glide back 612-638 (soft whoosh); **640: the 5:59 flip "clack" + the eye SNAP building INTO frame 0's HIT (THE LOOP)** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (114, 490, 534, 561).
- **THE PAUSE (336-373):** C2tap holds to 336, the glide to C2window lands by 356; the bubbles, the clock race and breathing keep moving;
  THE TURN is ON 373.
- **THE LOOP 648 -> 0:** every module draws as a function of the global frame (hookAt / endAt / clockAt). Frame 648 + 1 == frame 0.
  Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 81.125 frames; 32 beats of BEAT_P 20.28).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces, the clock face and labels stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or the sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache clock-face /
  glyph textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.al.json 2>&1 | grep "sandboxes/al_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/al_<name>/index.tsx COMP=AlarmShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/alarm/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it).
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
    shot's place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 1, 8, 20, 32, 44, 45, 48, 51, 54, 57, 62, 66, 75, 84, 90, 93, 97, 105, 113
  - brain night: 114, 120, 124, 145, 156, 160, 165, 186, 192, 210, 227, 234, 242, 250, 256, 266, 269, 280, 292, 308, 311, 319, 336
  - pause + turn: 340, 356, 365, 370, 373, 375, 377, 381, 390, 404, 414
  - clipboard: 420, 428, 445, 452, 454, 458, 470, 489
  - surprise + meme: 490, 495, 497, 500, 503, 504, 506, 510, 516, 525, 533
  - dry: 534, 535, 538, 541, 550, 560
  - follow + loop: 561, 565, 580, 600, 606, 610, 614, 620, 628, 638, 640, 643, 648 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
