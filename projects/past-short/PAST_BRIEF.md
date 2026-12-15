# "Past" (YOU LIVE IN THE PAST: everything you see already happened: light hits your eyes and your brain needs a moment to build the picture. THE TWIST: your brain HIDES the delay: it waits for all your senses to arrive, then plays you one perfectly synced movie, about a tenth of a second late): build brief (shared by all agents)

Comp **PastShort** (src/videos/past, Past.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 688 frames = 22.933 s**,
mix **exactly 1100800 samples @ 48 kHz**. Voice /home/user/past-short/voice/{voice.wav, words.json} (21.93 s, 62 words, the pause already in
it: "picture." ends 261, "Now" 301; "facts." ends 652). Output /home/user/past-short/live_in_past_2k.mp4 via **out/runpast.sh** (chunks
out/chunks_past, seams on the cuts 0 / 199 / 301 / 538 / 688; 199 sits under THE REEL WIPE's full cover and may be dropped from STARTS).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Bones" (BONES_BRIEF.md): the same kit, pipeline, sandboxes and rules. **Other agents are working on other shorts: never touch
src/videos/{bones,upside,babymem,stomach}, src/sandboxes/bn_* (or any other short / sandbox), and never pkill chrome.**

## THE CHANNEL UPDATE (after "Bones")
1. **HOOK TEXT (lead-owned, DONE, wired in Past.tsx exactly like bones): "YOU LIVE / IN THE / PAST"** ("PAST" yellow), THREE lines,
   HOOK_SIZE 132, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), the key word punches ON "past" 17
   (HOOK_PULSE), fades 62-75, gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .33**.
   **Everyone: nothing important under it 0-75**: BEAN's face, the "LIVE" board and the "?" puff sit below **HOOK_CLEAR_Y .36** in C1hook.
   No face, sun or label behind the letters. Captions are off 0-50 (CAP_OFF; "Seriously." 52 is the first caption, at the bottom).
2. **LENGTH 22.9 s**, 4 shots, 3 hard cuts (199 under THE REEL WIPE, 301, 538), a gag on every key word. THE BREATH (261-301) is the only
   pause.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included. Never a lone upright middle finger.** Every arm turn through edge-on uses cast.ts
  **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`. Prefer open palms / fists.
- **Hand vocabulary:** OPEN; GRIP (the FOLLOW pole, a jigsaw piece, the editor's round stopwatch, the "LIVE" cover's edge, a coffee mug: ALL
  at CHEST height); PRESENT / TA-DA (open palms at chest height); WAVE (open palm, fingers together, shoulder height); **THE HIGH FIVE** (an
  OPEN palm, fingers together, at SHOULDER height: THE MEME); **PRESS** (a flat open palm coming DOWN onto the round PLAY dome; the desk top is
  the editor's chest height); REST. Nothing else (no shush, no thumbs, no counting fingers).
- **THE STUDIO RULE (this short's special risk): "your brain" is a cosy cartoon TV CONTROL ROOM, NEVER an anatomical brain.** No brain
  tissue, no folds, no neurons, no nerves, no eyeball interior. **The signals are labelled FILM CANS ("EYES", "EARS", "TOUCH") rolling on a
  CHEST-height box conveyor. NO tubes, pipes, hoses, cables, wires or ribbons anywhere** (headsets have a tiny round mic on a SHORT stub; the
  monitors + lamps have no cords; the conveyor is a chunky box belt; the hatch is a square flap).
- **THE LIGHT TRAIL (shot 1) is a stream of separate little round warm sparkles over a faint feathered glow, NEVER a solid beam, tube, worm
  or laser line.** The push into BEAN's eye goes into a FLAT CUTE CARTOON EYE; THE REEL WIPE takes over (no iris texture, no retina, no optic
  nerve).
- **THE CREW + THE EDITOR are round, WIDE blobs** (wider than tall, never tall capsules): lavender-blue crew with chunky headsets + little
  caps; the editor a warm-orange blob with a big headset, a little cap and round CLEAR glasses (cute eyes behind), seen CHEST-UP behind her
  desk.
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES (BEAN's teal hoodie cuffs, PAL's mustard sweater cuffs, the crew's stubby blob arms). **No bare sleeve
    TUBES, no long tan arm curves, no blocky wrists:** clamp every IK reach (0.7 x upper arm <= forearm <= 1.0 x upper arm). Out of reach ->
    TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps.**
  - **NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height:** no canes, levers, joysticks, handles, microphones on
    stands, clapperboard sticks or pointers. The PLAY control is a big round DOME, the stopwatch is round and held at chest height, the
    jigsaw pieces are flat squares tossed from chest height, the FOLLOW pole at chest height.
  - **No tongue anywhere** (open mouths are a dark plum shape with no pink lower fill). **No nose-picking.**
  - **No tall pink capsule silhouettes** (the FOLLOW pill is a horizontal board; the ON AIR lamp is a wide red box).
- **NO smoking (no pipe!), NO alcohol** (coffee mugs only).
- **Eyes stay CUTE CARTOON EYES** (simple lids with a few lashes; never half-lidded, bloodshot, veiny, realistic or anatomical; THE MEME's
  freeze keeps them round + glossy + level; the eye glint on "hits" is a cute star glint).
- **NEVER stage a character directly behind another's hips** (PAL stands BESIDE BEAN, screen-right; the crew stand BESIDE the picture table;
  the editor stands BEHIND HER DESK with nobody near her).
- **Arms never cross faces.** The high five meets BETWEEN BEAN and PAL at shoulder height (HIFIVE_C), never across a face; the FOLLOW board
  screen-LEFT of BEAN's head, the pole never slanting across a face; the coffee sips come up FROM BELOW.
- **Faces are never cropped** (every camera, every glide: PAL leaves the frame during the loop glide 660-680, never on a hold).
- Generic characters only. No name shown, no logos, brands, real TV-network / app / platform UI (the "ON AIR" lamp, "LIVE", "REPLAY" and the
  PLAY dome are generic). Spelling exactly as in the text list below.

## THE FACT (everyone must understand it)
1. **Perception lags the world:** light and sound reach the senses, then the brain needs time to process them; conscious vision trails the
   physical event by roughly 80-100+ ms.
2. **THE TWIST:** the brain waits and integrates over a short window so signals that arrive at different speeds (sound, touch, sight) are
   perceived as ONE simultaneous moment, i.e. it shows a synced "movie" about a tenth of a second late (Eagleman DM & Sejnowski TJ, "Motion
   integration and postdiction in visual awareness", Science 2000; Eagleman DM, "Brain time", 2009; Fujisaki W et al., "Recalibration of
   audiovisual simultaneity", Nature Neuroscience 2004). Framed as "about a tenth of a second". Sources: /home/user/past-short/SCRIPT.md.

How we show it:
- **THE PARK (shot 1, 0-199):** frame 0 = a golden-hour park: BEAN big, FULLY in frame, PUZZLED, looking at THE "LIVE" BOARD beside him
  screen-left (a little outdoor screen on a chunky post: a red "LIVE" + red dot, CROSSED OUT with a fat red X and a "REPLAY" STAMP across it);
  a "?" PUFF beside his head screen-right; THE SUN DISC low screen-right. "past" 17: brows climb; "Seriously." 52: deadpan look into the lens
  + one slow nod, the puff pops 53-59. Glide 76-96 to THE FLOWER (C1flower). "Everything you see" 86-104: THE BUTTERFLY flutters in and lands
  ON "see" 104. **"already happened" 112-123: THE REWIND**: the butterfly flies BACKWARD up off the flower 112-118, lands again 118-122, THE
  REPLAY FRAME overlay (viewfinder corners 111-144) + the **"ALREADY HAPPENED" stamp SETTLED ON 123**; BEAN reacts LATE ("oh!" 126-136).
  THE TRAIL RIDE 140-166 along THE LIGHT TRAIL (flower -> BEAN's eye), C1eye still 166-189: the trail **reaches his eye ON "hits" 176** (a
  happy glint). The PUSH into the eye 189-199 + **THE REEL WIPE** (a round golden film reel swells from EYE_SCR 191-197, full cover 197-201,
  HARD CUT 199 under it, its holes open 201-207).
- **THE PICTURE BAY (shot 2, 199-301, "studio"):** THE BRAIN STUDIO: the crew pop up + wave ("brain" 207); **"needs a moment to build the
  picture" 215-245: they toss 9 JIGSAW PIECES onto THE PICTURE TABLE (snaps ON PIECES 217..241), the picture COMPLETE + SETTLED ON "picture"
  245**, the WALL MONITOR flicks from static to the picture 244-250; THE BREATH 261-301: proud, coffee mugs, blinks. HARD CUT ->
- **THE CONTROL CORNER (shot 3, 301-538):** "Now" 301: cool blue standby, **THE "ON AIR" LAMP SNAPS ON ON 301** (onAirAt: 0.4 on the cut,
  overshoot 303, settled 307) -> "onair" by 309; the editor swivels to the lens 303-312. **"hides the delay" 345-372: THE DELAY CLOCK's red
  "DELAY" wedge (readable 345-358) gets a blue "LIVE" COVER slid over it 359-366 (SETTLED from 367, ON "delay" 372)**, sly grin + innocent
  ta-da. Glide 386-404 -> C3belt: **"waits for all your senses to arrive" 404-452: THE FILM CANS leave the hatch together at 404 and arrive
  at different speeds: EARS 418, TOUCH 426, EYES (the wobbly slowpoke) 452**; the editor holds a stopwatch up + taps her foot, clicks it ON
  452. Glide 458-476 -> C3play: **she PRESSES THE PLAY DOME ON 479**, THE EDIT MONITOR plays the movie 480-492, **"SYNCED" stamp SETTLED ON
  509**; proud ta-da 512-532. HARD CUT ->
- **THE PARK again (shot 4, 538-688):** **THE MEME "THE BUFFERING FACE" 538-599**: PAL offers BEAN a high five at shoulder height (538-544);
  BEAN FREEZES mid-smile with a LOADING SPINNER over his head 544-578, the **"-0.1 s" WATCH BADGE settled ON "tenth" 548**; PAL waits, brows
  climbing; the spinner pings away 578-583 and **BEAN high-fives a beat LATE ON 583** (star pop); both grin. **FOLLOW 600-606** (board +
  pole as ONE piece, screen-left of his head); POOF 652-660; the glide back to C1hook 660-680; the puzzled look + "?" puff return = frame 0
  (THE LOOP).

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("You live in the past. Seriously."), ONE explanation ("Everything you see already happened. Light hits
   your eyes, and your brain needs a moment to build the picture."), ONE twist ("Now the weird part. Your brain hides the delay. It waits for
   all your senses to arrive... then plays you one perfectly synced movie."), the peak ("About a tenth of a second late."), follow.
2. **CAMERA:** 3 hard cuts (199 under the wipe, 301, 538) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **past 17, Seriously 52, see 104, already happened 112-123, hits 176, build the picture 235-245, Now 301, hides the delay 359-372, waits
     407, senses ... arrive 418-452, plays 479, synced movie 509-518, tenth 548, late 569-583, follow 600.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character. First pass (story.ts CAMS / RIDE): C1hook STILL
     0-76 -> glide -> C1flower STILL 96-140 -> THE TRAIL RIDE 140-166 (RIDE, rested both ends) -> C1eye STILL 166-189 -> the PUSH 189-199
     (C1in, under the wipe); C2bay STILL 199-301; C3desk STILL 301-386 -> glide -> C3belt STILL 404-458 -> glide -> C3play STILL 476-538;
     C4duo STILL 538-660 -> glide 660-680 -> C1hook STILL 680-688. KICKS 301, 479, 583.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Park "golden" (1 + 4 = THE LOOP):** the LOW sun PARK_SUN_BEARING 281 / EL 6: warm rims, long shadows, blue shade, warm haze + motes.
     **THE SUN DISC in frame** (C1hook low screen-right; C4duo low beside them; never in the watermark corner, behind the hook letters, a
     face, the puff, the board, the badge or the FOLLOW board).
   - **THE PICTURE BAY "studio" (2):** a cosy warm TV studio: warm desk / ceiling practicals, the cool-cream glow of the monitors + THE
     PICTURE TABLE's light-table glow, soft amber shade. Never dark.
   - **THE CONTROL CORNER "dim" -> "onair" (3) with a VISIBLE cause:** a cool readable blue standby at 301 (never black), THE ON AIR LAMP
     SNAPS ON ON 301 + the monitors warm up, warm-red / cream "onair" by 309 (LOOK_RAMPS). Cause + effect in ONE frame (C3desk ON 301: the
     lamp in frame).
4. **FACES:** one feeling per line. **THE MEME only at the peak (538-599): "THE BUFFERING FACE"** (bufferAt; see the story.ts header). NEW vs
   earlier shorts: NOT the buffering STARE (spinners IN the eyes), NOT sunglasses + spinner, NOT the slow clap, statue, secondhand cringe,
   mirror wink, smug brow wiggle, dead-inside deflate, who-dis chin tuck, totally-normal sip, smug chew, stare-down, nope, side-eye, proud
   nightlight, proud parent tear. The gag is THE LATE HIGH FIVE. No wink, no jaw drop.

## Lessons (binding; BONES + UPSIDE + STOMACH + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: BEAN's rest / look / nod (0-96, 660-688), his "oh!" bounce (126-136),
  the freeze + high five + its way to the FOLLOW grip (538-606), FOLLOW (600-660), the poof; PAL's offer / wait / clap / wave (538-660); the
  crew's pop / hello / tosses / mugs (199-301); the editor's swivel / cover slide / stopwatch / tap / press / ta-da (301-538).
- **Wrists:** no blocky wrist joins; the cuff overlaps the heel of the hand. **No sleeve tubes.**
- **No 1-frame pops / flips.** The "?" puff scales; stamps land with stampAt (scale + settle); the spinner fades + scales in and pings OUT
  (never vanishes); the watch badge settles with a scale; **FOLLOW: the board and the pole appear TOGETHER as ONE piece, scaling about the
  grip**; the POOF shrinks the WHOLE sign + pole uniformly; a jigsaw piece hands over from cast (held) to body (flying / snapped) on ONE frame
  at ONE spot (tossPt / pieceFlyPt), drawn once; cans glide in (no teleport); the LIVE cover slides; the ON AIR lamp's clunk eases.
- **Plates appear only after the camera LANDS:** "ALREADY HAPPENED" lands from 116 on a still C1flower; "DELAY" there from 301 (C3desk);
  "EARS" / "TOUCH" / "EYES" readable on a still C3belt 418-452; "SYNCED" settled 509 on a still C3play; "-0.1 s" settled 548 on a still
  C4duo.
- **Hands sit ON their contact points:** the jigsaw pieces (story `piecePt` / body `tossPt`), the "LIVE" cover's edge (body
  `clockBodyAt.coverEdge`), the PLAY dome (body `playBodyAt.top` / story `playPt`), the high five (story `hifivePt`), the FOLLOW pole (cast
  `signAt`). The gripping hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size; labels SETTLED on their key word; every label >= 6 % of the frame height:** "LIVE"/"REPLAY" (C1hook),
  "ALREADY HAPPENED" 123 (two lines, each >= 6 %), "DELAY" 345-358 + the "LIVE" cover 367-388 (C3desk), "EARS" / "TOUCH" / "EYES" 418-452
  (C3belt), "SYNCED" 509-518, "-0.1 s" 548-569, FOLLOW 606+, "ON AIR" 301+. No partial words on holds; no label cut by a frame edge.
- **Signs have poles** (FOLLOW; the "LIVE" board on its chunky post: board + post ONE piece); **a pole never slants across a head.**
- **Poof / pop circles are FILLED** (glyph drawPoof).
- **Frame 0 is a scroll-stopper.** BEAN big, FULLY in frame, face below the hook, the crossed-out "LIVE" board readable, the "?" puff, the sun
  disc low. Motion from frame 1 (the puff bob, breathing, the board's dot pulse, motes).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for park shots 1 / 4,
  `inWatermarkStudio` for 2 / 3). No sun, glint, label, lamp, monitor or prop there. **(The first-pass C3desk puts the ON AIR lamp near it:
  the cam pass fixes the camera; a: keep the lamp's bloom out of it.)**
- **Lighting rules:** no hard light-shaft or laser lines (THE LIGHT TRAIL is sparkles; the ON AIR lamp is a soft bloom; the monitors glow);
  no floating box sets (the park reaches far hills + a little town; THE BRAIN STUDIO is a CLOSED room with a ceiling); every set has a
  VISIBLE light source.
- **No dark disc / halo round heads. No haze veil over a face, a label or a sign.**
- **Long holds need secondary life:** breathing, motes, the puff bob, the board's dot pulse, the crew's mugs on the beat, the monitors'
  flicker (held >= 4 frames, never a strobe), the ON AIR hum glow, the spinner, blinks (BLINKS, PAL_BLINKS, CREW_BLINKS, EDITOR_BLINKS).
- **THE LOOP is seamless (687 -> 0).** 688 = 8 x 86 EXACTLY (CYC_P 86; BEAT_P 21.5 = 83.72 BPM): periodic motion uses `cyc(f)` /
  `cycSin(f)` / `beatPh(f)` or is still at 0 and 688. At 688: C1hook, endAt == hookAt(0), puff on, the board static.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/past/genwords.py). W / WF (start s / frames), WE / WEF (ends). Repeats
  suffixed: `you2` 99, `your2` 202, `the2` 242, `the3` 307, `your3` 345, `brain2` 351, `the4` 369, `to2` 438, `your4` 424, `you3` 482, `a2`
  546, `a3` 557, `for2` 611, `weird2` 623. "facts." ends at frame 652.
- **Timeline + contracts: src/videos/past/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES, SAFETY,
  the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points, PS_PAL (BN_PAL / UD_PAL /
  SM_PAL / RE_PAL / BL_PAL / CH_PAL / ST_PAL = aliases, + the compat palettes the copied kits import), CAMS / RIDE / KICKS / dofAt.
- **world.ts / Past.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (THE REEL WIPE + THE REPLAY
  FRAME) switch overlays off for stills; `dbg` camera (sets.ts; 8th value = roll).
- **glyph.ts (lead):** `drawSparkle`, `drawDot`, `drawPlate`, `drawCross`, `drawBadge`, `drawConfetti`, `drawBubble`, `cloudPts` /
  `cloudPath`, `drawThought`, `drawQuestion`, `drawTicks`, `drawPoof`, `drawPuff`, `drawStars`, + NEW **`drawStamp`** (a rubber stamp,
  "A|B" = two lines: REPLAY / ALREADY HAPPENED / SYNCED), **`drawSpinner`** (the loading ring of dots), **`drawWatchBadge`** (the "-0.1 s"
  stopwatch badge).
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is a rough
  standing card; PAL, the crew and the editor are labelled placeholder figures; sets / body / props draw grey boxes + labels (body already
  wires the board, the flower, the wall monitor, the picture + pieces, the ON AIR lamp, the edit monitor, the clock + cover, the belt, the
  cans, the dome); fx draws rough glyphs; ov_reel + ov_replay are rough working overlays. The first-pass cameras are rough: frame against the
  CONTRACT points.
- **References (READ-ONLY):** the bones FINAL modules (src/videos/bones: the golden park, the standing BEAN with lids, FOLLOW + poof + loop,
  the round blob crew, the dive wipe overlay), upside (Brainy's desk, the lens wipe), stomach (the closed cosy room). Copy what you reuse INTO
  your sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| PARK | (0,0,0) | 1, 4 | golden-hour lawn: BEAN (BEAN_L), the "LIVE" board (LIVE_POST_C) screen-left, the flower bed front-left (FLOWER_BED_C / FLOWER_C), the shade tree (TREE_C), far trees + hills + a little town, the low sun; PAL (PAL_L) screen-right, shot 4 only |
| STUDIO | (1000,0,0) | 2, 3 | THE BRAIN STUDIO, a CLOSED cosy TV control room (ST_X0..X1 +-3.2, back z -3, front 5, ceiling 3.2): shot 2 THE PICTURE BAY (WALL_MON_C on the back wall, TABLE_C / PIC_C the tilted picture table, CART_C, reel shelves); shot 3 THE CONTROL CORNER on the LEFT wall (ONAIR_C high, EDMON_C, DESK_C with CLOCK_C + PLAY_C, EDITOR_L behind it, THE CONVEYOR BELT_A -> BELT_B at chest height from the wall hatch) |

## Shot table
| shot | frames | place | look | cameras (first pass) | words |
|---|---|---|---|---|---|
| 1 THE PARK | 0-199 | park | golden | C1hook 0-76, glide, C1flower 96-140, RIDE 140-166, C1eye 166-189, push C1in 189-199 (REEL WIPE 191-207) | You live in the past. Seriously. Everything you see already happened. Light hits your eyes, |
| 2 THE PICTURE BAY | 199-301 | studio | studio | C2bay 199-301 | and your brain needs a moment to build the picture. (THE BREATH 261-301) |
| 3 THE CONTROL CORNER | 301-538 | studio | dim -> onair 301-309 | C3desk 301-386, glide, C3belt 404-458, glide, C3play 476-538 | Now the weird part. Your brain hides the delay. It waits for all your senses to arrive... then plays you one perfectly synced movie. |
| 4 THE PARK | 538-688 | park | golden (sun of 1) | C4duo 538-660, glide, C1hook 680-688 | About a tenth of a second late. Follow for more weird body facts. (+ loop tail) |

## Beat list (frame per key word; story.ts BEAT / WF)
you 0, live 7, past 17, seriously 52, everything 86, see 104, already 112, happened 123, light 168, hits 176, eyes 189, and 199, brain 207,
needs 215, moment 224, build 235, picture 245, (pause 261-301), now 301, weird 311, part 319, your3 345, hides 359, delay 372, it 402, waits
407, senses 428, arrive 442, then 468, plays 474 (press 479), synced 509, movie 518, about 538, tenth 548, second 560, late 569 (clap 583),
follow 600, facts 639, loop 652 (poof 652-660), end 688.

## Key reads (at phone size; check in the named cameras)
- **0 (C1hook):** BEAN head-to-sneakers, his face + the board + the puff below .36; "LIVE" crossed out + "REPLAY" readable; the sun disc low
  screen-right; PAL NOT in frame.
- **104-123 (C1flower):** the butterfly ON the flower; the rewind reads as BACKWARD (reverse speed lines); "ALREADY HAPPENED" settled 123.
- **176 (C1eye):** the sparkle trail ends ON BEAN's eye (trailPt(1) == his eye in C1eye), cute glint; never a tube.
- **245 (C2bay):** the picture complete on the table + the wall monitor showing it; all three crew faces whole.
- **301 (C3desk):** the ON AIR lamp + the editor + the clock in ONE frame; "DELAY" >= 6 % by 345; the "LIVE" cover by 372.
- **418 / 426 / 452 (C3belt):** each can's label readable as it arrives; the editor's stopwatch at chest height.
- **479-509 (C3play):** the palm ON the dome; the movie on the edit monitor; "SYNCED" >= 6 %.
- **548-583 (C4duo):** BEAN's face + the spinner + the badge + PAL's face + the high-five point all in frame; the late clap ON 583.
- **606+ (C4duo):** FOLLOW board screen-left of BEAN's head, whole.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, MIX_SAMPLES, PARK, STUDIO, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, BEAT, PAUSE, HOOK_*; cyc / cycSin / beatPh, keys /
  k1, stampAt / settleAt / popOut; **park points** BEAN_L, BEAN_HEAD, LIVE_POST_C, LIVE_C / LIVE_W / LIVE_H, PUFF_C, FLOWER_BED_C, FLOWER_C,
  FLY_PTS, TRAIL_PTS, PAL_L / PAL_YAW / PAL_HEAD, HIFIVE_C, SPIN_C, WATCH_C, FOLLOW_C, TREE_C, EYE_SCR, PARK_SUN_*; **studio points** ST_X0 ..,
  WALL_MON_C, TABLE_C, PIC_C, CART_C, CREW_L / CREW_YAW / CrewWho, ONAIR_C, EDMON_C, DESK_C, EDITOR_L, CLOCK_C / CLOCK_R, PLAY_C / PLAY_R,
  BELT_A / BELT_B / BELT_Y, CAN_R, CREW3_L; **anchors** beanSoles, palSoles, puffPt, livePt, flowerPt, flyPt(u), trailPt(u), hifivePt,
  spinPt, watchPt, crewSoles(id, who), editorSoles, picPt, piecePt(k), cartPt, wallMonPt, onAirPt, edMonPt, clockPt, playPt, beltPt(u),
  CAN_SLOT_U, canPt(u); **state** blinkAt / palBlinkAt / crewBlinkAt / editorBlinkAt, hookAt, puffAt, **liveAt**, butterflyAt, **replayAt**,
  **beamAt**, **reelAt**, crewAt, PIECES / pieceWho / pieceAt, **puzzleAt**, picGlowAt, wallMonAt, **onAirAt**, **delayCoverAt**, CANS /
  **cansAt**, **playAt**, editorAt, **bufferAt**, endAt; PS_PAL; CAMS / RIDE / KICKS / camAt / dofAt.
- **sets (a):** Sets, ParkShell, StudioShell; sets_layout PARKD, STUDIOD, worldSun, duskAt, inWatermark, inWatermarkStudio, rigAt; looks
  LOOKS / SunKey; lightfx FK / fkAt / LightFx, lightfx_place ParkFx / StudioFx.
- **body / props / overlays (b):** Body, Props; liveBodyAt, flowerTopAt, tossPt(k), pieceFlyPt, clockBodyAt (coverEdge), playBodyAt (top),
  canBodyAt, onAirBodyAt, wallMonBodyAt, edMonBodyAt; ov_reel ReelWipe; ov_replay ReplayFrame / REPLAY_STAMP.
- **cast / fx (c):** castAt, beanAt, BEAN_SC, Who, safeTurn, headAt, noseAt, eyesAt, mouthAt, handAt, signAt, headScr; cast_ps_chars PsWho,
  psCharHead, psHandAt, psChars; fxAt.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"YOU LIVE / IN THE / PAST" (hook), "LIVE" (the board, red, crossed out), "REPLAY" (stamp on the board), "ALREADY HAPPENED" (stamp, two
lines), "ON AIR" (the lamp), "DELAY" (the clock's wedge), "LIVE" (the blue cover), "EARS", "TOUCH", "EYES" (the cans), "SYNCED" (stamp),
"-0.1 s" (the watch badge), "?" (the puff), "FOLLOW" (the sign), the captions (Past.tsx), the watermark. No other words (no labels on
monitors, shelves, mugs, headsets).

## Looks (looks.ts; first pass in place)
- **golden** (1, 4): the low sun 281 / 6, warm key, blue shade, warm haze.
- **studio** (2): warm practicals (STUDIO_KEY 70 / 45), cream monitor fill, amber shade.
- **dim** (3, 301 only): a cool readable blue standby, never black.
- **onair** (3, 301-309 ramp -> held): warm red-cream key from the lamp side (ONAIR_KEY 20 / 35), sunCol #ffd8c0.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/ps_<name>/videos/past/` (with videos/bridge and videos/common; entry
`src/sandboxes/ps_<name>/index.tsx`). Sandboxes: **ps_sets, ps_interior, ps_cast.** The merge base is **/home/user/lookmatch/past_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_ps*` / `lightfx_ps*`, `body_ps*` / `props_ps*` / `ov_*`,
  `cast_ps*` / `fx_ps*`).
- Do NOT edit story.ts, world.ts, Past.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/past (the lead's), src/videos/{bones,upside,babymem,stomach} or any other short (copy what you reuse INTO your
  sandbox), any other sandbox (**never src/sandboxes/bn_***), or src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT (OOM kills happened): stills in batches of <= 8, ONE render process at a time, scale 0.4.** Disk is tight (every bundle
  copies public/): delete your stills + any `remotion-webpack-bundle-*` YOU created (with TMPDIR=/home/user/remotion-tmp the bundle lands in
  /home/user/remotion-tmp itself: note its name from the creation time and check it is yours, e.g. it names your sandbox; delete only that
  one; never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | ps_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_park**, **sets_studio** (placeholders), sets_ph, sets_kit, ... + new sets_ps*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_ps*) |
| b INTERIOR / PROPS + overlays | ps_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_ps* / props_ps*), `ov_*.tsx` (**ov_reel.tsx**, **ov_replay.tsx**) |
| c CAST + FX | ps_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_ps_chars** (placeholder) + new cast_ps*), `fx.ts`, `fx_*.ts` (+ new fx_ps*) |
| lead | (src/videos/past) | `story.ts`, `world.ts`, `Past.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, sign, plate and held item has exactly ONE owner)
| prop / element | owner | notes |
|---|---|---|
| park ground, lawn, the shade tree (TREE_C), far trees, hills, the little far town, sky, clouds, a drifting leaf | a | sets_park |
| studio shell: walls, ceiling + beams, floor + rug, soft wall panels, film-reel SHELVES, the wall HATCH's frame (square, chunky), the ceiling / desk LAMP fixtures (no cords) | a | sets_studio |
| all light: sun halo, haze, motes, rims, **THE LIGHT TRAIL (beamAt: sparkles over a faint feathered glow, flower -> trailPt(1))**, the picture table's light-table glow, the monitors' glow pools, **THE ON AIR lamp's bloom + red wash (onAirAt)**, the dim -> onair key | a | lightfx / lightfx_place |
| THE "LIVE" BOARD: the screen + its chunky post (ONE piece), the red "LIVE" + dot, the red X, the "REPLAY" stamp (liveAt) | b | body (liveBodyAt) |
| THE FLOWER BED + THE FLOWER (the butterfly's landing spot) | b | body (flowerTopAt) / props (bed) |
| park dressing (daisies, clover, a far bench: nothing near anyone) | b | props |
| THE WALL MONITOR (static -> the picture, wallMonAt) | b | body (wallMonBodyAt) |
| THE PICTURE TABLE + THE PICTURE (puzzleAt, picGlowAt) + every jigsaw piece from its toss frame on (flying + snapped) | b | body (tossPt / pieceFlyPt / pieceAt) |
| the piece CART, chairs, coffee flask + spare mugs on a shelf, reel cans on shelves (unlabelled) | b | props |
| THE "ON AIR" LAMP (wide red box + "ON AIR" letters + emissive, onAirAt) | b | body (onAirBodyAt); its bloom is a's |
| THE EDIT MONITOR + the played movie + the "SYNCED" stamp (playAt) | b | body (edMonBodyAt) |
| THE EDITOR's DESK | b | props |
| THE DELAY CLOCK + its red "DELAY" wedge + the blue "LIVE" COVER (delayCoverAt) | b | body (clockBodyAt.coverEdge) |
| THE CONVEYOR (chunky box belt at chest height) + the hatch FLAP + THE FILM CANS "EARS" / "TOUCH" / "EYES" (cansAt) | b | body (canBodyAt, beltPt / canPt) |
| THE PLAY DOME (press + light, playAt) | b | body (playBodyAt.top) |
| THE REPLAY FRAME overlay (viewfinder corners + the "ALREADY HAPPENED" stamp, replayAt) | b | ov_replay.tsx |
| THE REEL WIPE overlay (reelAt) | b | ov_reel.tsx |
| BEAN (+ teal hoodie, jeans, sneakers) + THE MEME's freeze + the FOLLOW sign + pole | c | cast (hookAt / bufferAt / endAt; signAt) |
| PAL (+ mustard sweater) | c | cast_ps_chars (bufferAt) |
| THE CREW (+ headsets, caps, the jigsaw piece HELD until its toss frame, coffee mugs) | c | cast_ps_chars (crewAt, pieceWho / tossPt) |
| THE EDITOR (+ headset, cap, round glasses, the round STOPWATCH) | c | cast_ps_chars (editorAt) |
| the "?" puff, THE BUTTERFLY (butterflyAt) + reverse speed lines, the eye glint, pop ticks, THE SPINNER, THE "-0.1 s" WATCH BADGE, the high-five star, the poof | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox ps_sets)
The sets_park / sets_studio / sets_layout / looks / lightfx / lightfx_place headers are the spec.
- **THE PARK:** the bones-style golden park: soft rolling lawn, the big round tree behind, far trees + hills + a little town, THE SUN DISC low
  at bearing 281 (framable in C1hook screen-right and C4duo), a few soft clouds. Calm sky behind the hook band; calm lawn behind the flower.
- **THE BRAIN STUDIO:** a cosy cartoon TV control room, CLOSED, with a ceiling: warm soft panels, reel shelves, a rug, lamp fixtures; the
  CONTROL CORNER on the left wall. Leave the monitor / table / desk / lamp / belt / hatch spots clear. Never anatomical, no pipes / cables.
- **Lightfx:** park halo + haze + motes + rims; **THE LIGHT TRAIL** (sparkles + feathered glow along trailPt, flowing 142-176, a soft flare
  on the eye 176-184); the studio's practical pools; the monitors' glow (flicker held >= 4 frames); **THE ON AIR clunk-on bloom + warm-red
  wash** (onAirAt + LOOK_RAMPS 301-309). Never a veil over a face or a label. Check the watermark corner in every camera, glides too.

### b. INTERIOR / PROPS + overlays (sandbox ps_interior)
The body.ts / props.ts / ov_reel.tsx / ov_replay.tsx headers are the spec. The gag machines are yours: THE "LIVE" BOARD, THE FLOWER, THE
PICTURE (a jigsaw of the park scene: the flower + butterfly + sun, 9 pieces), THE WALL MONITOR, THE ON AIR LAMP, THE DELAY CLOCK + cover, THE
CONVEYOR + CANS, THE PLAY DOME, THE EDIT MONITOR + "SYNCED"; the stamps (glyph drawStamp, one design for REPLAY / ALREADY HAPPENED / SYNCED);
THE REEL WIPE (warm gold, never black) and THE REPLAY FRAME. Every label >= 6 % at its camera, SETTLED on its word.

### c. CAST + FX (sandbox ps_cast)
The cast.ts / cast_ps_chars.ts / fx.ts headers are the spec.
- **BEAN** (long-sleeved teal hoodie, navy jeans, white sneakers) WITH CARTOON LIDS (blinkAt): the puzzled look at the board, brows, the
  deadpan nod, watching the flower, the LATE "oh!", the glint face; THE MEME freeze (mid-smile, level round eyes) + the LATE high five;
  FOLLOW (right fist, board screen-left, ONE piece), grin + nod, the POOF, back to the puzzled look = THE LOOP. **Rebuild the rough card.**
- **PAL** (shot 4): the offer (open palm at SHOULDER height toward HIFIVE_C), the patient wait (brows climb), the clap ON 583, grin, wave;
  leaves C1hook's frame (never cropped on a hold).
- **THE CREW** (round + wide): pops, hello, tosses (the held piece hands over to body ON its toss frame), proud, mugs. **THE EDITOR**: swivel,
  sly grin, the cover slide (palm at chest height ON coverEdge), stopwatch + foot tap, relief click 452, PRESS 479 (flat palm DOWN on the
  dome), ta-da.
- **FX:** see fx.ts. Never over eyes, never in the hook band 0-75 above .36, never in the watermark corner, never cut by a frame edge. The
  spinner is a ring of dots ABOVE the head (never in the eyes).

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN FULLY in frame AND his face + the board + the puff below .36; the sun disc low screen-right; PAL out of frame.
- **C1flower / the RIDE / C1eye:** the trail's end == BEAN's eye in C1eye; the push lands the eye on EYE_SCR at 191.
- **C2bay:** all three crew + the table + the wall monitor.
- **C3desk:** ON AIR + clock + editor ON 301, the lamp OUT of the watermark corner; "DELAY" >= 6 %.
- **C3belt / C3play:** can labels >= 6 %; the dome + monitor + editor's face.
- **C4duo:** both faces, the spinner, the badge, the high-five point AND the FOLLOW board in 9:16 (may need a slightly wider lens or a push).
- **The loop glide 660-680** (PAL exits cleanly) and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/past-short/audio/mix.wav, muxed by out/runpast.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/bones-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/past-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction (synth tones / noise
  only), no OS / app notification sound, no recognisable melody of any real song, jingle, ad, cartoon, film score, TV-network ident or
  game-show cue**. ORIGINAL melodies + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 688, DUR 22.9333 s, N = 1100800 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1100800` and `abs(DUR - 688/30) < 1e-6`
  - **CUTS = [0, 199, 301, 538, 688]**; cues keyed off this brief, story.ts BEAT / BLINKS / hookAt / puffAt / liveAt / butterflyAt /
    replayAt / beamAt / reelAt / crewAt / PIECES / pieceAt / puzzleAt / wallMonAt / onAirAt / delayCoverAt / CANS / cansAt / editorAt /
    playAt / bufferAt / endAt, and the beat grid below. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (21.93 s, mono, centred). Use voice.wav / words.json, **NOT any *_raw files**. The pause is already in it
  ("picture." ends ~261, "Now" 301).

**Output and checks:**
- Write **mix.wav: exactly 1100800 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1100800).

**THE SCORE: a playful ORIGINAL score in a MAJOR key with a "TAPE-ECHO / DELAYED" character** at **83.72 BPM** (story BPM; BEAT_P 21.5
frames; **exactly 32 beats per 688-frame loop: beat b at b x 34400 samples**, so the loop is sample-exact; frame 0 = a downbeat). The motif
is ORIGINAL and plays with lateness: every phrase is answered by its own slightly-late echo (a dotted-eighth tape echo with a little wow /
flutter and a warm low-pass), call-and-response that "arrives late".
Instruments: a soft electric piano / vibraphone lead, a warm muted bass, brushed light drums, a tape-echo send (feedback ~0.35, gentle wow),
a little glockenspiel sparkle.
- **Shot 1 (0-199):** the motif, light and curious, echo audible; a two-note question figure on the "?"; a stop-time beat on "Seriously" 52;
  the rewind 112-118 = the music itself briefly REVERSES (a reversed swell of the last bar) then resumes; the trail 140-176 a shimmering rise;
  the push + wipe 189-207 sucked into a whoosh.
- **Shot 2 (199-301): THE PICTURE BAY:** the motif fuller, a cheerful busy-hands pulse; the piece clicks sit on the grid; "picture" 245 a
  bright resolving chord; THE BREATH 261-301 thins to e-piano + soft brushes, a cosy lull.
- **Shot 3 from 301: turns into a BUSY TV-STUDIO GROOVE** (still major, same BPM): the ON AIR clunk is the downbeat; a tight funky groove
  (clavinet-style synth stabs, slap-free round bass, hi-hat, handclap-free snare), the tape echo now rhythmic; "hides" 359 a sneaky little
  descending figure; the cans 404-452: the groove thins to the stopwatch ticks + bass while we wait, building; **the PLAY clunk 479 -> a
  short stop -> the "TA-DA" chord ON "synced" 509: a big bright SYNCED chord where ALL the delayed echoes land TOGETHER for once.**
- **Shot 4 (538-688):** back to the park motif; THE MEME 544-578: the band STALLS (a held, slightly warbling chord + the spinner loop, the
  tape slowing), released ON the late clap 583 back into the motif, celebratory; FOLLOW 600 a bright sting; 660-687 builds into frame 0's
  downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit, peak in the first 40 ms: a tight low thump +
a bright e-piano / glock stab WITH its own late tape-echo repeat (the echo is the joke). It is ALSO the loop landing: 660-687 builds into it.

**THE AMBIENCE (stem_amb):** THE PARK (1, 4): golden-hour park: soft breeze, leaves (filtered noise), synthesized tone-based BIRD chirps
(never a sample), loop-safe at 0 / 688. THE PICTURE BAY (2): a cosy small-room tone + soft monitor hum. THE CONTROL CORNER (3): standby
room tone, then the ON AIR lamp's soft electrical hum from 301 + faint equipment hum.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration (the tape echo is
music only). Never mask a key word:
- you live in the past, seriously, everything you see already happened, light hits your eyes, and your brain needs a moment to build the picture
- now the weird part, your brain hides the delay, it waits for all your senses to arrive, then plays you one perfectly synced movie
- about a tenth of a second late, follow for more weird body facts

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (199 is covered by the reel whoomp; 301 is the ON AIR clunk; 538
is a hard stop after the ta-da tail). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-51** | **THE HIT on frame 0** (stab + its late echo) + park birds + breeze + the motif; the "LIVE" board's dot pulse (a faint soft tick on each cycle, quiet); "past" 17 (a stab with the hook pulse) |
| **52-85** | **"Seriously." 52: a deadpan stop-time beat + one dry tap on the nod (52-64)**; the "?" puff pops 53-59 (a soft "pip"); the glide 76-96 (a soft airy whoosh) |
| **86-111** | THE BUTTERFLY 86-104: a light fluttery tremolo (synth, fast soft amplitude flutter); **lands ON "see" 104 (a tiny soft "tink")** |
| **112-139** | **"already happened": a TAPE-REWIND WHOOSH 112-118 (a fast reversed swoosh with a falling-then-rising pitch warble + chattering tape-chirp), the replay 118-122 (a soft forward "flup"), THE STAMP ON 123 (a solid rubber-stamp THUNK)**; the viewfinder corners 111 (a tiny camera-ready "bip", synth); BEAN's late "oh!" 126-136 (a delayed two-note "boing-ish" wobble, NOT a voice) |
| **140-189** | **THE LIGHT TRAIL 140-176: a LIGHT-BEAM SHIMMER (high glassy sparkle cluster riding a rising airy sweep, following the RIDE)**; **"hits" 176: a bright glint "ting"** + the eye flare 176-184 (soft shimmer tail) |
| **189-210** | the push 189-199 (an accelerating whoosh); **THE REEL WIPE 191-207: a warm REEL WHOOMP swell 191-197 with film-reel clatter (fast soft clicks) + a soft woody "pop" at full cover 197-201**; HARD CUT 199 under it; the holes open 201-207 (a reverse shimmer); the crew pop 201-212 (springy blips) |
| **213-260** | **JIGSAW CLICKS: one crisp satisfying plastic-free "click-snap" per piece ON PIECES (217, 220, ... 241), each a step higher up the major scale**; tosses (a tiny "fwip" ~6 frames before each); **"picture" 245: a bright completion chime + the wall monitor flicking on 244-250 (a soft static crackle -> clean tone)** |
| **261-300** | THE BREATH: e-piano + brushes, a cosy lull; mugs clink 266-300 (tiny china "tink"s on the beat); blinks silent |
| **301-358** | HARD CUT: **"Now" 301: THE ON AIR CLUNK (a chunky heavy switch "KA-CHUNK" + a bright electric "fwump") + its soft HUM from 301 (low, continuous through shot 3) + a small camera kick -> the TV-STUDIO GROOVE enters on it**; monitors warm up 301-309 (rising soft tones); the editor's swivel 303-312 (a little chair squeak, synth) |
| **359-403** | **"hides": a CURTAIN SWISH 359-366 (a soft cloth swoosh: band-passed noise, NOT a recording) as the "LIVE" cover slides + a tiny "click" as it seats 367**; the sneaky descending figure; the innocent ta-da 372-386 (a light two-note sting); the glide 386-404 (soft whoosh) |
| **404-458** | **THE CONVEYOR RATTLE 404-452 (a soft rhythmic box-belt rattle on the 16ths, quiet) + the hatch flap 404 (a soft "flap") + THREE DISTINCT ARRIVAL DINGS: EARS 418 (a high bell), TOUCH 426 (a middle bell), EYES 452 (a low, slightly wobbly, comically late bell)**; **STOPWATCH TICKS 404-452 (crisp ticks on every beat-eighth) + the foot tap (soft knocks)**; the stopwatch click ON 452 (a "click" + a relieved sigh-like synth slide, NOT a voice) |
| **459-537** | the glide 458-476 (soft whoosh); **THE PLAY BUTTON 479: a BIG CLUNK (a deep dome press + spring) -> a short stop -> the groove + movie 480-492**; **"synced" 509: the SYNCED STAMP THUNK + THE TA-DA CHORD (all echoes landing together)**; the editor's ta-da 512-532 (a proud flourish) |
| **538-599** | HARD CUT: the park (birds + breeze) + the motif; PAL's offer 538-544 (a cheery two-note "up" figure); **THE MEME 544-578: a SPINNER "BUFFERING" LOOP (a soft cyclic 8-step blip loop, one per spinner dot, synced to the spinner phase) under the stalled warbling chord**; the "-0.1 s" badge ON 548 (a little "tock" pop); PAL's brows 560-575 (a tiny rising "hm?" slide, NOT a voice); **the spinner pings away 578 (a bright "ping") -> THE LATE HIGH-FIVE CLAP ON 583 (a crisp synthesized clap: a short noise burst + a tight body thump) + a star sparkle + the motif kicks back in** |
| **600-651** | **"follow" 600: the FOLLOW sign "bloop" + a bright sting**; the motif in full; grin + nod 615-631 (two soft taps); PAL's wave 640-656 (a light two-note figure) |
| **652-687** | **the POOF 652-660 (two soft "pff" puffs)**; the glide back 660-680 (soft whoosh); the "?" puff returns 672-680 (a soft "bloop"); **BUILD INTO frame 0's HIT (664-687: a short riser with a tape-echo tail that lands ON frame 0) = THE LOOP** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (199 under the reel wipe,
  301, 538).
- **No black frames:** the standby "dim" is a readable blue; the reel wipe is warm gold, never a dead frame.
- **THE BREATH (261-301):** THE PICTURE BAY keeps moving (the crew sip + admire, the wall monitor's picture, blinks).
- **THE LOOP 687 -> 0:** every module draws as a function of the global frame (hookAt / endAt / blinkAt / puffAt / liveAt). Frame 687 + 1
  == frame 0. Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 86 frames; 32 beats of BEAT_P 21.5).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or a sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache stamp / label /
  badge / spinner textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.ps.json 2>&1 | grep "sandboxes/ps_<name>" | grep -v TS6133`
- **Stills** (shared machine, MEMORY TIGHT: nice -n 15, <= 8 frames per call, ONE render at a time, scale 0.4; never pkill chrome):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/ps_<name>/index.tsx COMP=PastShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/past/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it); `noOverlays` hides the reel wipe + replay frame.
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll]}}'`, local to the
    shot's place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need and the bundle dir YOU created (see Sandboxes). Never delete anything else in
    /home/user/remotion-tmp or /tmp/remotion*.
- **Check frames:**
  - hook + flower + trail: 0, 1, 17, 30, 52, 58, 64, 76, 86, 96, 104, 112, 115, 118, 121, 123, 130, 140, 153, 166, 176, 180, 189, 191, 194, 197
  - picture bay: 199, 201, 204, 207, 212, 217, 223, 229, 235, 241, 245, 250, 261, 280, 300
  - control corner: 301, 303, 307, 309, 330, 345, 359, 363, 367, 372, 386, 395, 404, 410, 418, 426, 440, 452, 458, 467, 476, 479, 486, 492,
    509, 518, 530, 537
  - park meme + follow + loop: 538, 541, 544, 548, 560, 569, 578, 581, 583, 590, 600, 603, 606, 620, 640, 652, 656, 660, 670, 676, 680, 687
    (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
