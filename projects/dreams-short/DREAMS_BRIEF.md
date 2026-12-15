# "Dreams" (YOU DREAM EVERY NIGHT: 4-6 dreams a night, even if you think you don't. THE TWIST: while you dream your brain switches off its SAVE button, so the dream plays and nothing gets saved... unless you wake up in the middle of it): build brief (shared by all agents)

Comp **DreamsShort** (src/videos/dreams, Dreams.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 679 frames =
22.633 s**, mix **exactly 1086400 samples @ 48 kHz**. Voice /home/user/dreams-short/voice/{voice.wav, words.json} (21.6 s, 57 words, the
pause already in it: "night." ends 209, "Now" 252; "facts." ends ~643). Output /home/user/dreams-short/dreams_every_night_2k.mp4 via
**out/rundreams.sh** (chunks out/chunks_dreams, seams on the cuts 0 / 245 / 526 / 679; 245 sits under THE DREAM WIPE's full cover and may be
dropped from STARTS).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Past" (PAST_BRIEF.md): the same kit, pipeline, sandboxes and rules. **Other agents are working on other shorts ("Past" is being
fixed right now): never touch src/videos/{past,bones,upside,babymem,stomach,alarm}, src/sandboxes/ps_* (or any other short / sandbox), and
never pkill chrome.**

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Dreams.tsx exactly like past): "YOU DREAM / EVERY / NIGHT"** ("NIGHT" yellow), THREE lines,
   HOOK_SIZE 132, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), the key word punches ON "night" 37
   (HOOK_PULSE), fades 62-75, gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .33**.
   **Everyone: nothing important under it 0-75**: BEAN's face, the pancake bubble and the moon sit below **HOOK_CLEAR_Y .36** in C1hook.
   No face, moon, sun or label behind the letters. Captions are off 0-50 (CAP_OFF).
2. **LENGTH 22.6 s**, 3 shots, 2 hard cuts (245 under THE DREAM WIPE, 526), a gag on every key word. THE BREATH (209-252) is the only pause
   (the six bubbles bob, the counter glows + fades, the push + wipe).
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included. Never a lone upright middle finger.** Every arm turn through edge-on uses cast.ts
  **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`. Prefer open palms / fists.
- **Hand vocabulary:** OPEN; REST (BEAN: ON TOP of the quilt at chest height); GRIP (only the FOLLOW pole, at CHEST height); TA-DA (short
  bent sleeved arms, OPEN palm mittens with NO thumb bump, at SHOULDER height, splayed outward); **PRESS** (a flat open palm coming DOWN onto
  the projector's round ON dome / the SAVE rocker's OFF half, at the worker's chest height); **LIFT** (both open palms under the box lid's
  front edge at chest height); SHRUG / "job done" palm brush (open palms at chest height). Nothing else (no shush, no thumbs, no counting
  fingers, no waving fingers).
- **BED RULES (this short's special risk):** BEAN is in bed in every bedroom frame: **FULL PYJAMAS with LONG sleeves (cuffs at both
  wrists); the quilt covers him TO THE CHEST lying; BOTH HANDS ALWAYS ABOVE THE QUILT, NEVER under it, never moving under it, never sliding
  along under the hem.** Lying: the mittens rest ON TOP of the quilt at chest height. Sitting up: the quilt at his WAIST, the hands ON TOP of
  it at chest height or raised (the FOLLOW fist). Scratching (none planned) only head / neck / shoulder. No hand ever near his lap / below
  the chest line of the quilt.
- **THE CINEMA RULE: "your brain" is a cosy cartoon DREAM CINEMA / recording booth, NEVER an anatomical brain.** No brain tissue, folds,
  neurons, nerves, no eyeball interior. The kit: a big SCREEN between velvet curtains, a chunky vintage PROJECTOR (two round reels turning ON
  it: **no film ribbons, strips, loops, tubes, pipes, hoses, cables or wires anywhere**), a recording CONSOLE with a lever-free **SAVE
  ROCKER** (two halves "ON" / "OFF", pressed with a flat palm: never a stick, lever, toggle or handle) and a **"REC" lamp**, and an EMPTY
  **SAVED DREAMS** box. The projector's light is a SOFT glow on the curtains / screen, **never a hard beam or light shaft**.
- **Dream content is wholesome + funny** (a giant flying pancake, a friendly round dragon with no teeth or fire, a cake castle, a cloud
  trampoline, a rubber-duck boat, a strawberry balloon): **nothing scary, no monsters, no falling.**
- **THE CREW are round, WIDE blobs** (wider than tall, never tall capsules): the operator lavender with a floppy blue night-cap + pompom,
  the projectionist mint with a little yellow cap, both with chunky headsets (a round ear cup + a tiny round mic bud on a SHORT stub).
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES (BEAN's pyjama cuffs, the crew's stubby blob arms). **No bare sleeve TUBES, no long tan arm curves, no
    blocky wrists:** clamp every IK reach (0.7 x upper arm <= forearm <= 1.0 x upper arm). Out of reach -> TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps.**
  - **NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height:** no levers, joysticks, handles, microphones on stands,
    pointers. The SAVE control is a ROCKER, the projector's control a round DOME, the FOLLOW pole at chest height.
  - **No tongue anywhere** (open mouths are a dark plum shape with no pink lower fill). **No nose-picking** (BEAN's hands never near his
    nose).
  - **No tall pink capsule silhouettes** (the FOLLOW pill is a horizontal board; the REC lamp is a wide box; the night-light is small + round).
- **NO smoking (no pipe!), NO alcohol** (a coffee mug at most).
- **Eyes stay CUTE CARTOON EYES** (simple lids with a few lashes; sleep = closed happy U-lids; never half-lidded, bloodshot, veiny,
  realistic or anatomical; THE MEME's wide eye is round + glossy with a normal pupil: no spiral, no pinprick).
- **NEVER stage a character directly behind another's hips** (the operator stands BEHIND THE CONSOLE alone; the projectionist BESIDE the
  projector).
- **Arms never cross faces.** The FOLLOW board screen-LEFT of BEAN's head, the pole never slanting across a face.
- **Faces are never cropped** (every camera, every glide).
- Generic characters only. No name shown, no logos, brands, real cinema chains, app / platform UI. Spelling exactly as in the text list below.

## THE FACT (everyone must understand it)
1. **Everyone dreams every night,** mostly in REM sleep: roughly 4-6 REM periods (dream episodes) a night, even people who say they never
   dream.
2. **THE TWIST:** during REM sleep the brain's memory-encoding chemistry is turned down (noradrenaline is near zero, the prefrontal cortex is
   quiet), so dreams are not stored into long-term memory: you forget them. Dreams you DO remember are the ones you woke up during or right
   after (Hobson JA, "REM sleep and dreaming: towards a theory of protoconsciousness", Nat Rev Neurosci 2009; Nielsen TA, "A review of
   mentation in REM and NREM sleep", Behav Brain Sci 2000). Framed as "scientists think" + a cartoon SAVE button. Sources:
   /home/user/dreams-short/SCRIPT.md.

How we show it:
- **THE BEDROOM (shot 1, 0-245, night -> dawn -> night):** frame 0 = a cosy MOONLIT bedroom: BEAN BIG, fast ASLEEP on his back (pyjamas, quilt
  to the chest, both hands on top), a blissful smile; a BIG dream bubble above him (3 little round trail puffs from his head) showing him
  RIDING A GIANT FLYING PANCAKE; THE MOON DISC in the window; the night-light's warm glow. "night" 37: the smile widens. **THE TIME-LAPSE
  48-60**: the window races to dawn (moon down, SUN DISC up IN the window), the alarm clock's hands spin; ON 52 his eyes pop open and the
  bubble POPS (forgotten!); he sits up 54-64. **"Even if you think you don't" 57-92: smug + certain, THE NOPE HEAD SHAKE ON "don't" 81.**
  **"Seriously." 112: deadpan into the lens** (C1sit). He flops back + the time-lapse back to night 118-138 (glide to C1count). **"Four,
  five, six dreams a night" 141-209: dream bubbles pop up above the sleeping BEAN one by one (four in a cascade, then five, then six), THE
  COUNTER badge reads "4" ON 141, "5" ON 160, "6" ON 178**; it glows on "night" 200, fades 222-230. THE PUSH into the pancake bubble 228-245 +
  **THE DREAM WIPE** (a puffy lilac-cream cloud iris from WIPE_SCR 234-242, full cover 242-248, HARD CUT 245 under it, opens 248-252).
- **THE DREAM CINEMA (shot 2, 245-526, house -> show):** "Now" 252: **the projectionist's flat palm presses the projector's ON dome, THE
  PROJECTOR CLICKS ON ON 252** (lamp glows, the reels turn, the screen lights up with the pancake dream), **THE HOUSE LIGHTS DIM 252-262**, THE
  REC LAMP visibly OFF. "Scientists think while you dream, your brain switches off its save button" 294-384 (C2panel): the sleepy operator
  behind the console, the REC lamp's hopeful "ready" pulse 310-372, the rocker still ON; **ON "save" 377 the operator's flat palm presses the
  rocker -> it CLACKS to OFF (373-377), the REC lamp DIES 377-382; "button" 384: "OFF" readable.** "So the dream plays" 412-446 (C2screen):
  the pancake dream big on the screen, **a loop-the-loop ON "plays" 430**. **"And nothing gets saved" 468-504 (C2box): the operator lifts the
  SAVED DREAMS box lid -> EMPTY: a dust puff, a cobweb, a dust bunny rolls out; an open-palm shrug ON "saved" 490.** HARD CUT ->
- **THE BEDROOM at dawn (shot 3, 526-679):** "Unless" 526: BEAN asleep in golden dawn light with the pancake bubble; **THE ALARM CLOCK RINGS
  530-552; ON "wake" 539-540 he JOLTS up to sitting, the bubble pops. THE MEME "THE PILLOW-CREASE STARE" 541-589** + **THE
  PICTURE-IN-BUBBLE 566-594** (inside it the REC lamp FLASHES ON 572 and ONE polaroid of the pancake dream drops into the SAVED DREAMS box
  576-584: this one got saved). **FOLLOW 590-596** (board + pole as ONE piece, screen-left of his head), grin + nod; POOF 640-648; he flops
  back asleep 646-658, the time-lapse back to night 648-664, the glide back to C1hook 644-668, the bubble returns 660-670 = frame 0 (THE LOOP).

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("You dream every single night. Even if you think you don't. Seriously."), ONE explanation ("Four, five,
   six dreams a night."), ONE twist ("Now the weird part. Scientists think while you dream, your brain switches off its save button. So the
   dream plays... and nothing gets saved."), the peak ("Unless you wake up in the middle of it."), follow.
2. **CAMERA:** 2 hard cuts (245 under the wipe, 526) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **night 37, don't 81, Seriously 112, four 141, five 160, six 178, Now 252, save button 377-384, plays 430, nothing gets saved 474-490,
     wake up 539-546, follow 590.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character. First pass (story.ts CAMS / RIDE): C1hook STILL 0-62
     -> glide -> C1sit STILL 80-118 -> glide -> C1count STILL 138-228 -> THE PUSH 228-245 (RIDE, C1in, under the wipe); C2now STILL 245-298
     -> glide -> C2panel STILL 318-398 -> glide -> C2screen STILL 416-452 -> glide -> C2box STILL 470-526; C3bed STILL 526-546 -> the stare
     push 546-566 -> C3meme STILL 566-644 -> glide 644-668 -> C1hook STILL 668-679. KICKS 252, 377, 540.
3. **LIGHT:** low sun, long shadows, blue shade, haze, a VISIBLE cause for every change.
   - **Bedroom "night" (0-48, 138-245, 664-679 = THE LOOP):** cool readable MOONLIGHT (BED_MOON_BEARING 274 / EL 11) through the window as a
     SOFT feathered pool, **THE MOON DISC in the window**, blue shade, the night-light's small warm glow, soft dust motes. Never black.
   - **Bedroom "dawn" (60-124, 526-648):** a LOW warm sun (BED_SUN_BEARING 262 / EL 4) through the window: **THE SUN DISC in the window**
     (rule: a visible sun disc in >= 1 shot), long golden shadows across the quilt + floor, blue shade, warm haze + motes.
   - **THE TIME-LAPSES (48-60, 124-138, 648-664):** LOOK_RAMPS night <-> dawn: the window sky races, the disc moves, the clock hands spin.
   - **THE DREAM CINEMA "house" -> "show" (2) with a VISIBLE cause:** "house" at 245 = warm wall sconces up, the screen blank cream, the
     projector dark; **ON 252 THE PROJECTOR CLICKS ON (its lamp glows) + the screen lights up + THE HOUSE LIGHTS DIM -> "show" by 262**
     (screen-lit, warm projector glow from the right-front, sconces low, the REC lamp visibly OFF). Cause + effect in ONE frame (C2now ON
     252: the projector + the screen + a sconce in frame). Never dark.
4. **FACES:** one feeling per line. **THE MEME only at the peak (541-589): "THE PILLOW-CREASE STARE"** (wakeAt; see the story.ts header):
   jolted awake sitting up, hands on the quilt at chest height, hair slept FLAT on one side with ONE tuft sticking straight up, a red pillow
   crease across his cheek, ONE eye wide (round, glossy, normal pupil), the other under a low puzzled brow, a tiny crooked mouth, frozen +
   slowly tilting while the camera creeps in, then "wait... I was riding a PANCAKE?" (a delighted smile). NEW vs earlier shorts: **NOT the
   bed-head reboot (the alarm short: hair blasted up, spiral eye + pinprick, "WHERE AM I?")**, NOT the buffering face / stare, NOT the slow
   clap, statue, secondhand cringe, mirror wink, smug brow wiggle, dead-inside deflate, who-dis chin tuck, totally-normal sip, smug chew,
   stare-down, nope, side-eye, proud nightlight, proud parent tear. No spiral eyes, no pinprick pupil, no wink, no jaw drop.

## Lessons (binding; PAST + BONES + UPSIDE + STOMACH + ALARM + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: BEAN's rest / sit-up / smug / shake / deadpan / flop (0-138), asleep
  (138-245, 526-540), the jolt + the stare + the realise + the way to the FOLLOW grip (540-596), FOLLOW (590-648), the poof + flop (640-679);
  the projectionist's press + cheer (245-280); the operator's sleepy sway / press / palm brush / lid lift / peek / shrug (318-508).
- **BED: hands ALWAYS on top of the quilt** (every frame, every blend, the jolt included: the hands LAND on top at chest height).
- **Wrists:** no blocky wrist joins; the cuff overlaps the heel of the hand. **No sleeve tubes.**
- **No 1-frame pops / flips.** Bubbles scale in (pin) and pop into FILLED puffs; the counter digit swaps under its punch; the rocker rocks
  over 4 frames; the REC lamp eases on / off; the lid swings; **FOLLOW: the board and the pole appear TOGETHER as ONE piece, scaling about the
  grip**; the POOF shrinks the WHOLE sign + pole uniformly.
- **Plates appear only after the camera LANDS:** the counter on the still C1count (4 settled 141); "SAVE" / "ON" / "OFF" / "REC" readable on
  the still C2panel (318+); "SAVED DREAMS" on the still C2box (470+); the picture-in-bubble on the still C3meme (566+).
- **Hands sit ON their contact points:** the projector dome (body `projBodyAt(t).btn` / story `projBtnPt`), the SAVE rocker (body
  `saveRockerAt(t).top` / story `savePt`), the box lid edge (body `boxLidAt(t).edge`), the FOLLOW pole (cast `signAt`). The pressing /
  gripping hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size; labels SETTLED on their key word; every label >= 6 % of the frame height:** the counter "4" / "5" / "6"
  (141 / 160 / 178), "SAVE" + "ON" / "OFF" (377-398, C2panel), "REC" (C2panel), "SAVED DREAMS" (474-504, two lines each >= 6 %), FOLLOW
  596+. No partial words on holds; no label cut by a frame edge.
- **Signs have poles** (FOLLOW: board + pole ONE piece); **a pole never slants across a head.**
- **Poof / pop circles are FILLED** (glyph drawPoof).
- **Frame 0 is a scroll-stopper.** BEAN big, his face whole + below the hook, asleep with the bliss smile, the pancake bubble big + readable,
  the moon disc in the window. Motion from frame 1 (breathing, the bubble bob, the pancake's flight loop, motes).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for bedroom shots 1 / 3,
  `inWatermarkCinema` for 2). No moon, sun, glint, label, lamp, bubble or prop there.
- **Lighting rules:** no hard light-shaft or laser lines (the moon / dawn pools are feathered; the projector light is a soft glow); no
  floating box sets (both rooms CLOSED with ceilings; the window shows a sky + far roofs); every set has a VISIBLE light source.
- **No dark disc / halo round heads. No haze veil over a face, a label or a sign. No full-black frames.**
- **Long holds need secondary life:** breathing, motes, the bubbles' bob + the dreams' own loops, the night-light's soft pulse, the reels'
  turn, the screen's dream, the REC pulse, the crew's sway on the beat, blinks (BLINKS, CREW_BLINKS).
- **THE LOOP is seamless (678 -> 0).** 679 = 7 x 97 EXACTLY (LOOP_N 7, CYC_P 97; BEAT_P 24.25 = 74.23 BPM, 28 beats): periodic motion uses
  `cyc(f)` / `cycSin(f)` / `beatPh(f)` or is still at 0 and 679. At 679: C1hook, "night", endAt / wakeAt == hookAt / sleepAt at 0, the
  hero bubble on, alarmAt.hours 27 == 3 (mod 12).

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/dreams/genwords.py). W / WF (start s / frames), WE / WEF (ends). Repeats
  suffixed: `you2` 67, `think2` 310, `you3` 77, `you4` 324, `you5` 536, `dream2` 328, `dream3` 421, `night2` 200, `the2` 418, `the3` 551,
  `weird2` 613. "facts." ends ~643.
- **Timeline + contracts: src/videos/dreams/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points, DM_PAL (PS_PAL /
  BN_PAL / UD_PAL / SM_PAL / RE_PAL / BL_PAL / CH_PAL / ST_PAL = aliases, + the compat palettes the copied kits import), CAMS / RIDE / KICKS
  / dofAt.
- **world.ts / Dreams.tsx (lead):** the pipeline (world.ts now also draws THE MOON DISC + THE SUN DISC per look: LookDef sunDisc / discAz /
  discEl / moonDisc / moonAz / moonEl). Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (THE COUNTER + THE PICTURE-IN-BUBBLE +
  THE DREAM WIPE) switch overlays off for stills; `dbg` camera (sets.ts; 8th value = roll).
- **glyph.ts (lead):** `drawSparkle`, `drawDot`, `drawPlate`, `drawCross`, `drawBadge`, `drawConfetti`, `drawBubble`, `drawThought`,
  `drawQuestion`, `drawTicks`, `drawPoof`, `drawPuff`, `drawStars`, `drawStamp`, `drawSpinner`, ...
- **fx_dm_dream.ts (c; read-only for a + b): `drawDream(g, dream, cx, cy, r, ph, { loop?, wave? })`** = THE ONE painter for the six dream
  pictures, used by the bubbles (fx), the cinema screen (body) and the polaroid (ov_insert). Keep its signature.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is a
  rough in-bed card; the crew are labelled blob figures; sets / body / props draw boxes + labels (body already wires the alarm clock, the
  screen, the projector + dome, the console + "SAVE" plate + ON / OFF rocker + REC lamp, the box + "SAVED DREAMS" plate + lid); fx draws
  rough bubbles + pops; ov_wipe / ov_count / ov_insert are rough working overlays. The first-pass cameras are rough: frame against the
  CONTRACT points. **Known first-pass framing issues (cam pass fixes): C1hook crops BEAN's head at the left edge and the bubble touches the
  hook band.**
- **References (READ-ONLY):** the alarm FINAL modules (src/videos/alarm: THE BEDROOM model: BEAN in bed as ONE rolled card with the pillow +
  quilt drawn in it, the nightstand + clock), the past FINAL modules (src/videos/past: the round blob crew with headsets + caps, the closed
  studio room, the wipe overlay; **being fixed: read only**), bones (FOLLOW + poof + loop). Copy what you reuse INTO your sandbox under your
  own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| BEDROOM | (0,0,0) | 1, 3 | a small cosy CLOSED bedroom (RM_X0..X1 +-2.6, back z -1.5, front 4.5, ceiling 2.7): THE BED along x against the back wall (BED_X0 -1.3 .. BED_X1 1.0, head at -x), BEAN in it (BEAN_BED_O, card at BEAN_CARD_Z; head BEAN_HEAD_BED lying / BEAN_SIT_HEAD sitting), THE WINDOW in the back wall (WINDOW_C, the moon / the dawn sun IN it), THE NIGHTSTAND (NIGHTSTAND_C) with THE ALARM CLOCK (ALARM_C) + THE NIGHT-LIGHT (NIGHTLIGHT_C), THE BUBBLES above him (BUBBLE_C, BUBBLES6), FOLLOW_C |
| CINEMA | (1000,0,0) | 2 | THE DREAM CINEMA, a CLOSED cosy picture house (CN_X0..X1 +-3.4, back z -3.4, front 5, ceiling 3.6): THE SCREEN (SCREEN_C) on the back wall between velvet curtains, THE CONSOLE (CONSOLE_C) with THE SAVE ROCKER (SAVE_C) + "SAVE" plate (SAVE_LABEL_C) + THE REC LAMP (REC_C), the operator behind it (CREW_L.c0; at CREW_BOX_L from 440), THE SAVED DREAMS BOX (BOX_C, plate BOX_LABEL_C) screen-left, THE PROJECTOR (PROJ_C, lens PROJ_LENS, ON dome PROJ_BTN) on its cart right-front with the projectionist (CREW_L.c1), seats, sconces |

## Shot table
| shot | frames | place | look | cameras (first pass) | words |
|---|---|---|---|---|---|
| 1 THE BEDROOM | 0-245 | bedroom | night -> dawn 48-60 -> night 124-138 | C1hook 0-62, glide, C1sit 80-118, glide, C1count 138-228, PUSH C1in 228-245 (DREAM WIPE 234-252) | You dream every single night. Even if you think you don't. Seriously. Four, five, six dreams a night. (THE BREATH 209-252) |
| 2 THE DREAM CINEMA | 245-526 | cinema | house -> show 252-262 | C2now 245-298, glide, C2panel 318-398, glide, C2screen 416-452, glide, C2box 470-526 | Now the weird part. Scientists think while you dream, your brain switches off its save button. So the dream plays... and nothing gets saved. |
| 3 THE BEDROOM | 526-679 | bedroom | dawn (SUN_FROM 1) -> night 648-664 | C3bed 526-546, push, C3meme 566-644, glide, C1hook 668-679 | Unless you wake up in the middle of it. Follow for more weird body facts. (+ loop tail) |

## Beat list (frame per key word; story.ts BEAT / WF)
you 0, dream 7, every 16, single 27, night 37, (time-lapse 48-60, wake 52, bubble pop 52-58, sit 54-64), even 57, think 71, don't 81,
seriously 112, (flop + time-lapse 118-138), four 141, five 160, six 178, dreams 188, night2 200, (pause 209-252; push 228-245; wipe 234-252;
CUT 245), now 252 (projector ON + house dim 252-262), weird 262, part 269, scientists 294, (REC pulse 310-372), dream2 328, brain 349,
switches 357, off 368, save 377 (rocker OFF + REC dies), button 384, so 412, dream3 421, plays 430 (loop-the-loop 428-446), and 468 (lid
468-476), nothing 474, gets 483 (bunny 482-498), saved 490 (shrug 488-508), (CUT 526) unless 526, (alarm 530-552), wake 539 (JOLT 540), up
546, middle 554, it 566 (insert 566-594: REC 572, polaroid 576-584), follow 590, facts 629, loop 640 (poof 640-648, flop 646-658,
time-lapse 648-664, bubble back 660-670), end 679.

## Key reads (at phone size; check in the named cameras)
- **0 (C1hook):** BEAN's whole face (asleep, bliss smile) + the hands on the quilt + the pancake bubble (BEAN on the pancake readable) + the
  moon disc in the window, all below .36; nothing in the watermark corner.
- **52-112 (C1hook / C1sit):** the bubble pops as his eyes open; the sun disc in the window; the shake ON 81; the deadpan face 112 whole.
- **141 / 160 / 178 (C1count):** all six bubbles' dreams readable as they arrive; the counter digit >= 6 %, settled on each word; BEAN's face
  whole below them.
- **252 (C2now):** the projector (lamp ON) + the projectionist's palm on the dome + the screen lighting up + a dimming sconce + the dark REC
  lamp in ONE frame.
- **377-398 (C2panel):** the operator's face + its palm ON the rocker; "SAVE" + "OFF" + "REC" each >= 6 %; the rocker reads OFF from 377.
- **430 (C2screen):** the pancake dream big on the screen, the loop-the-loop.
- **474-504 (C2box):** "SAVED DREAMS" >= 6 % (two lines); the empty inside + cobweb + dust bunny; the operator's face + shrug.
- **540-589 (C3meme):** the whole MEME face (crease, the tuft, the wide eye, the low brow) + the hands on the quilt + the insert bubble
  beside his head (never over it); the alarm clock visible at the jolt (C3bed).
- **596+ (C3meme):** the FOLLOW board screen-left of BEAN's head, whole.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, MIX_SAMPLES, BEDROOM, CINEMA, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, BEAT, PAUSE, HOOK_*; cyc / cycSin / beatPh,
  keys / k1, stampAt / settleAt / popOut; **bedroom points** RM_*, BED_X0 / BED_X1 / BED_Z0 / BED_Z1, MATTRESS_Y, HEADBOARD_H, BEAN_CARD_Z,
  BEAN_BED_O, BEAN_HEAD_BED, BEAN_SIT_HEAD, QUILT_EDGE_X / QUILT_Y / QUILT_SIT_Y, NIGHTSTAND_C / _W / _TOP, ALARM_C / ALARM_H / ALARM_FACE_D /
  ALARM_YAW, NIGHTLIGHT_C, WINDOW_C / _W / _H, BUBBLE_C / BUBBLE_R, BUBBLES6 / BUBBLE6_R, FOLLOW_C / _W / _H, BED_SUN_* / BED_MOON_*,
  WIPE_SCR, COUNT_SCR, INSERT_SCR; **cinema points** CN_*, SCREEN_C / _W / _H, CONSOLE_C / _W / _D / _H, SAVE_C / _W / _H, SAVE_LABEL_C,
  REC_C / _W / _H, BOX_C / _W / _D / _H, BOX_LABEL_C, PROJ_C / _W / _H / _D, PROJ_LENS, PROJ_BTN, CREW_H / CREW_CHEST_Y / CREW_SC, CrewWho,
  CREW_L / CREW_YAW / CREW_BOX_L, CN_KEY_*, SHOW_KEY_*; **anchors** beanBedAt (= beanSoles), beanHeadAt(sit), bubblePt, bubbleTrailPt(k,
  sit), bubble6Pt(i), alarmPt, nightLightPt, windowPt, crewSoles(t, who), screenPt, consolePt, savePt, recPt, boxPt, projPt, projLensPt,
  projBtnPt; **state** blinkAt / crewBlinkAt, **sleepAt**, hookAt, COUNT_DREAMS / BUBBLE_IN / **bubbleAt**, **dreamCountAt**, **wipeAt**,
  **projectorAt**, **houseAt**, **screenAt**, **saveSwitchAt** (v 1 = ON .. 0 = OFF, press, clack), **recAt**, **savedBoxAt**, crewAt,
  **alarmAt**, **wakeAt**, **insertAt**, endAt; DM_PAL; CAMS / RIDE / KICKS / camAt / dofAt.
- **sets (a):** Sets, BedroomShell, CinemaShell; sets_layout BEDD, CIND, worldSun, duskAt, inWatermark, inWatermarkCinema, rigAt; looks
  LOOKS / SunKey; lightfx FK / fkAt / LightFx, lightfx_place BedroomFx / CinemaFx.
- **body / props / overlays (b):** Body, Props; alarmBodyAt, projBodyAt (btn), saveRockerAt (top), recBodyAt, boxLidAt (edge, inside),
  screenBodyAt; ov_wipe DreamWipe; ov_count Counter; ov_insert Insert.
- **cast / fx (c):** castAt, beanAt, Who, safeTurn, headAt, noseAt, eyesAt, mouthAt, handAt, signAt, headScr; cast_dm_chars DmWho,
  dmCharHead, dmHandAt, dmChars; fxAt; fx_dm_dream drawDream / DreamOpts.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"YOU DREAM / EVERY / NIGHT" (hook), "4" / "5" / "6" (the counter), "Zzz" (fx, sleeping), "SAVE" (the console plate), "ON" / "OFF" (the rocker
halves), "REC" (the lamp; also in the insert), "SAVED DREAMS" (the box plate, two lines; "SAVED" alone on the insert's tiny box is allowed),
"FOLLOW" (the sign), the captions (Dreams.tsx), the watermark. No other words (no clock digits, no labels on reels, seats, books, the
popcorn tub, headsets).

## Looks (looks.ts; first pass in place)
- **night** (1, 3; THE LOOP): cool moonlight 274 / 11, the moon disc in the window, blue shade, warm night-light fill. Readable, never black.
- **dawn** (1 60-124, 3 526-648): the low warm sun 262 / 4, the sun disc in the window, long golden shadows, blue shade.
- **house** (2, 245-252): warm sconce key (CN_KEY 60 / 40), cream screen fill.
- **show** (2, 252-262 ramp -> held): screen-lit cool-cream front fill + the warm projector glow (SHOW_KEY 270 / 18), sconces low.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/dm_<name>/videos/dreams/` (with videos/bridge and videos/common; entry
`src/sandboxes/dm_<name>/index.tsx`). Sandboxes: **dm_sets, dm_interior, dm_cast.** The merge base is **/home/user/lookmatch/dreams_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_dm*` / `lightfx_dm*`, `body_dm*` / `props_dm*` / `ov_*`,
  `cast_dm*` / `fx_dm*`).
- Do NOT edit story.ts, world.ts, Dreams.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/dreams (the lead's), src/videos/{past,bones,upside,babymem,stomach,alarm} or any other short (copy what you reuse
  INTO your sandbox), any other sandbox (**never src/sandboxes/ps_***), or src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT (OOM kills happened): stills in batches of <= 8, ONE render process at a time, scale 0.4.** Disk is tight (every bundle
  copies public/): delete your stills + any `remotion-webpack-bundle-*` YOU created (with TMPDIR=/home/user/remotion-tmp the bundle lands in
  /home/user/remotion-tmp itself: note its name from the creation time and check it is yours, e.g. its bundle.js names your sandbox; delete
  only that one; never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache). Use PRIVATE still / script
  paths (never shared scratchpad scripts like st.sh).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | dm_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_bedroom**, **sets_cinema** (placeholders), sets_ph, sets_kit, ... + new sets_dm*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_dm*) |
| b INTERIOR / PROPS + overlays | dm_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_dm* / props_dm*), `ov_*.tsx` (**ov_wipe.tsx**, **ov_count.tsx**, **ov_insert.tsx**) |
| c CAST + FX | dm_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_dm_chars** (placeholder) + new cast_dm*), `fx.ts`, `fx_*.ts` (**fx_dm_dream** = the shared dream painter + new fx_dm*) |
| lead | (src/videos/dreams) | `story.ts`, `world.ts`, `Dreams.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, sign, plate and held item has exactly ONE owner)
| prop / element | owner | notes |
|---|---|---|
| bedroom shell: floor boards, walls (star wallpaper), ceiling, skirting, THE WINDOW frame + sill + glass + curtains + tie-backs, the night sky / dawn sky + far roofs + a far tree in the window, a framed generic picture (a drawn star, no text), a ceiling lamp fixture (off; no cord) | a | sets_bedroom |
| THE MOON DISC + THE SUN DISC in the window (world.ts draws them from LookDef; a places them via looks moonAz / moonEl / discAz / discEl) | a | looks.ts |
| cinema shell: carpet, plum walls, ceiling, the PROSCENIUM + velvet curtains + gold pelmet round the screen, the wall SCONCE fixtures, a back wall door (closed, no sign), aisle steps | a | sets_cinema |
| all light: moonlight pool, dawn pool, the time-lapse sky race, haze, motes, rims, the night-light's glow, the sconces' glow + dimming (houseAt), **the projector's soft glow + lens glow (projectorAt, never a shaft)**, the screen's light spill, **the REC lamp's small bloom (recAt)**, the alarm clock's ring glow-free | a | lightfx / lightfx_place |
| THE BED (frame, headboard, footboard, mattress side) + the quilt's FAR part (QUILT_EDGE_X -> the foot) | b | props |
| THE NIGHTSTAND + picture books + a cup of water (no straw), THE NIGHT-LIGHT (the lamp object), slippers, the rug, a toy shelf + teddy + toy rocket | b | props |
| THE ALARM CLOCK (twin bells, hammer, analogue face + hands, the hop; alarmAt) | b | body (alarmBodyAt) |
| THE SCREEN surface + the dream on it (screenAt; drawDream) | b | body (screenBodyAt) |
| THE PROJECTOR + its cart + its two round REELS (turning ON it) + THE ON DOME (projectorAt) | b | body (projBodyAt.btn) |
| THE CONSOLE + flat dials / faders + the "SAVE" plate + THE SAVE ROCKER ("ON" / "OFF" halves; saveSwitchAt) + THE REC LAMP ("REC"; recAt) | b | body (saveRockerAt.top, recBodyAt) |
| THE SAVED DREAMS BOX + its "SAVED DREAMS" plate + the LID + the cobweb + the DUST BUNNY (savedBoxAt) | b | body (boxLidAt.edge / inside) |
| cinema seats, the popcorn tub (no brand), the aisle runner, a side table + the operator's mug | b | props |
| THE COUNTER overlay (dreamCountAt) | b | ov_count.tsx |
| THE PICTURE-IN-BUBBLE overlay (insertAt; the mini REC lamp, the mini box, the polaroid) | b | ov_insert.tsx |
| THE DREAM WIPE overlay (wipeAt) | b | ov_wipe.tsx |
| BEAN (+ pyjamas, the pillow + THE QUILT drawn in his card, the pillow crease, the hair tuft) + THE MEME + the FOLLOW sign + pole | c | cast (sleepAt / hookAt / wakeAt / endAt; signAt) |
| THE OPERATOR c0 (+ night-cap, headset) + THE PROJECTIONIST c1 (+ cap, headset) | c | cast_dm_chars (crewAt) |
| THE SIX DREAM PICTURES (the shared painter) | c | fx_dm_dream.ts (drawDream) |
| the hero bubble + trail puffs + the six count bubbles + every bubble pop, the "Zzz", the alarm ring ticks, the jolt ticks, the projector click ticks, the save clack ticks, the dust puff, the realise sparkle, the poof | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox dm_sets)
The sets_bedroom / sets_cinema / sets_layout / looks / lightfx / lightfx_place headers are the spec.
- **THE BEDROOM:** a small cosy cartoon kid's-style bedroom, CLOSED, with a ceiling: soft blue star wallpaper, warm floor boards, THE WINDOW
  in the back wall above the bed's foot half framing the night sky (moon) / the dawn sky (sun) over far roofs; curtains open. Leave the bed /
  nightstand / bubble / FOLLOW spots clear. Calm wall behind the hook band and behind the bubbles.
- **THE DREAM CINEMA:** a cosy little picture house, CLOSED: plum walls, velvet curtains + gold pelmet round THE SCREEN, a warm carpet, wall
  sconces. Never anatomical, no pipes / cables.
- **Lightfx:** moonlight + dawn pools (feathered), the time-lapses, motes, the night-light glow; the sconces dimming 252-262, the projector
  glow + lens glow from 252, the screen spill, the REC bloom. Never a veil over a face or a label. Check the watermark corner in every
  camera, glides too.

### b. INTERIOR / PROPS + overlays (sandbox dm_interior)
The body.ts / props.ts / ov_wipe.tsx / ov_count.tsx / ov_insert.tsx headers are the spec. The gag machines are yours: THE ALARM CLOCK, THE
SCREEN (drawDream), THE PROJECTOR + ON dome, THE CONSOLE + SAVE ROCKER + REC LAMP, THE SAVED DREAMS BOX (empty: cobweb + dust bunny); THE
COUNTER, THE PICTURE-IN-BUBBLE and THE DREAM WIPE (lilac-cream, never black). Every label >= 6 % at its camera, SETTLED on its word.

### c. CAST + FX (sandbox dm_cast)
The cast.ts / cast_dm_chars.ts / fx.ts / fx_dm_dream.ts headers are the spec.
- **BEAN IN BED** (full periwinkle star pyjamas, long sleeves; ONE rolled card with the pillow + quilt drawn in it, like the alarm short)
  WITH CARTOON LIDS: asleep + bliss, the eyes-pop wake + sit-up, smug + NOPE shake, deadpan, flop + snuggle; THE MEME (jolt, crease, tuft,
  one wide eye, low brow, tilt, realise smile); FOLLOW (right fist at chest height above the quilt, board screen-left, ONE piece), grin +
  nod, the POOF, flop back asleep = THE LOOP. **Hands ON TOP of the quilt always. Rebuild the rough card.**
- **THE CREW** (round + wide): the projectionist's press ON 252 + cheer; the operator's sleepy sway, the rocker PRESS ON 377, the palm brush,
  the lid LIFT, the peek, the shrug ON 490.
- **THE DREAMS (fx_dm_dream):** six cute, instantly readable little pictures (BEAN riding the pancake is THE hero: it must read inside the
  frame-0 bubble at phone size).
- **FX:** see fx.ts. Never over eyes, never in the hook band 0-75 above .36, never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN's face whole + the bubble + the moon below .36 (first pass crops his head and the bubble touches the hook band).
- **C1count:** all six bubbles + the counter (top-right) + BEAN's face; the push lands the pancake bubble on WIPE_SCR at 234.
- **C2now:** projector + screen + sconce + REC lamp in one frame ON 252; the projectionist's face whole.
- **C2panel / C2box:** labels >= 6 %; the operator's face + palm on its contact point.
- **C3meme:** the meme face + the insert (INSERT_SCR) + the FOLLOW board in 9:16.
- **The loop glide 644-668** and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/dreams-short/audio/mix.wav, muxed by out/rundreams.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/past-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: the .py files ONLY; NOT its
  wavs, build.log or __pycache__) into **/home/user/dreams-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction (synth tones / noise
  only: the snores are SOFT SYNTH snores, no voice), no OS / app notification sound, no recognisable melody of any real song, lullaby,
  jingle, ad, cartoon, film score, cinema ident or game-show cue** (no "Brahms' Lullaby", no "Twinkle Twinkle"). ORIGINAL melodies +
  synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 679, DUR 22.6333 s, N = 1086400 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1086400` and `abs(DUR - 679/30) < 1e-6`
  - **CUTS = [0, 245, 526, 679]**; cues keyed off this brief, story.ts BEAT / BLINKS / sleepAt / hookAt / bubbleAt / BUBBLE_IN /
    dreamCountAt / wipeAt / projectorAt / houseAt / screenAt / recAt / saveSwitchAt / savedBoxAt / crewAt / alarmAt / wakeAt / insertAt /
    endAt, and the beat grid below. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (21.6 s, mono, centred). Use voice.wav / words.json, **NOT any *_raw files**. The pause is already in it
  ("night." ends ~209, "Now" 252).

**Output and checks:**
- Write **mix.wav: exactly 1086400 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1086400).

**THE SCORE: a dreamy ORIGINAL lullaby in a MAJOR key** at **74.23 BPM** (story BPM; BEAT_P 24.25 frames; **exactly 28 beats per 679-frame
loop: beat b at b x 38800 samples**, so the loop is sample-exact; frame 0 = a downbeat). The motif is ORIGINAL: a gentle MUSIC-BOX /
CELESTA melody (rising-and-floating, like drifting off) over soft warm PADS + a slow sub-bass pulse; a little harp-like arpeggio sparkle.
- **Shot 1 (0-245):** the music-box motif, soft + sleepy over pads; a cheeky little pizzicato-ish "nope" figure under the shake 79-93; a
  deadpan stop-beat ON "Seriously" 112; the count 130-209 adds one glassy celesta note per bubble (rising chimes, see the cue table); THE
  BREATH 209-228 drifts on pads; the push + wipe 228-252 rise into a dreamy harp glissando + soft whoosh.
- **Shot 2 from 252: turns into a COSY CINEMA GROOVE** (still major, same BPM): soft brushed drums + a walking UPRIGHT BASS + muted e-piano
  comping + the music-box motif on top; the projector's whirr is part of the groove; "save button" 377: the groove DROPS OUT for a beat on
  the clack + power-down, then resumes thinner (the REC lamp is dead); "plays" 430: a happy swung fill; "nothing gets saved" 474-504: the
  groove stops to a hollow beat (bass alone + wind), deflated.
- **Shot 3 (526-679):** dawn: the music-box motif on a bright celesta, a few soft birds; the ALARM 530-552 rings over it; THE MEME 541-589:
  the music hangs on a held, slightly wobbly "dazed" chord + a tiny ticking clock, then a warm sparkly swell on the realise 566-580 + the REC
  flash 572; FOLLOW 590 a bright little sting; 640-679 drifts back to night, building gently into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy but soft hit ON frame 0 under the hook text, on stem_hit, peak in the first 40 ms: a warm
low thump + a bright celesta / music-box stab with a little sparkle tail. It is ALSO the loop landing: 664-678 builds into it.

**THE AMBIENCE (stem_amb):** THE BEDROOM at night (0-48, 138-245, 648-679): soft NIGHT CRICKETS (synthesized chirp trains, gentle, loop-safe
at 0 / 679) + a faint room tone; **dawn (60-124, 526-648): a soft DAWN BIRD** (tone-based chirps, never a sample) + a little breeze; the
time-lapses 48-60 / 124-138 / 648-664 cross-sweep crickets <-> bird with a quick airy "whoosh-tick" (the clock). THE DREAM CINEMA (2): a cosy
room tone + the projector WHIRR from 252 (soft mechanical purr + a faint reel tick on the eighths, continuous to 526).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key word:
- you dream every single night, even if you think you don't, seriously, four five six dreams a night
- now the weird part, scientists think while you dream your brain switches off its save button, so the dream plays, and nothing gets saved
- unless you wake up in the middle of it, follow for more weird body facts

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (245 is covered by the wipe's whoosh; 526 is a hard stop after
the hollow wind into the alarm-clock morning). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-47** | **THE HIT on frame 0** + night crickets + the music-box motif over pads; **SOFT SYNTH SNORES** (a slow filtered-noise "in" + a soft low tone "out", NO voice, on every second beat, quiet) while asleep; the pancake bubble's float (a faint airy shimmer); "night" 37 (a celesta sparkle with the hook pulse) |
| **48-111** | **THE TIME-LAPSE 48-60: a fast "whoosh-tick" sweep + the clock hands spinning (rapid soft ticks), crickets -> dawn bird**; **ON 52 the eyes pop + the bubble POPS (a round soft "bloop-pop" + a falling sparkle: forgotten)**; the sit-up 54-64 (a soft quilt "fff", band-passed noise); smug 64-100 (a cheeky two-note figure); **THE NOPE SHAKE ON "don't" 81 (two quick soft "wub-wub" whips)** |
| **112-140** | **"Seriously." 112: a deadpan stop-beat + one dry tap**; the flop 118-130 (a soft pillow "pmf") + THE TIME-LAPSE back 124-138 (the reverse sweep, bird -> crickets); snores resume from 132 |
| **130-209** | **THE COUNT: each bubble's pop-in = a soft BUBBLE POP ("plip") + a RISING CELESTA CHIME (one step up the major scale per bubble: 130, 132, 134, 136 a quick rising cascade; 153 / "five" 160 the 5th, 171 / "six" 178 the 6th, the highest)**; **the counter "4" 141 / "5" 160 / "6" 178: a soft wooden "tock" on each settle**; the counter glow ON "night" 200 (a warm shimmer) |
| **209-252** | THE BREATH: pads + crickets + the music box; the counter fades 222-230; **THE PUSH 228-245 (a rising airy whoosh) + THE DREAM WIPE 234-252: a dreamy HARP GLISSANDO + soft cloud "whoomf" at full cover 242-248**; HARD CUT 245 under it; the iris opens 248-252 (a reverse shimmer) |
| **245-300** | **"Now" 252: THE PROJECTOR CLUNK (a chunky mechanical "ka-CHUNK" on the dome press) + its WHIRR spinning up 252-264 (a rising mechanical purr + reel ticks, then continuous) + a small camera kick -> the COSY CINEMA GROOVE (brushes + upright bass) enters ON 252**; the house lights dim 252-262 (a soft descending "vwoom" on pads); the screen lights up (a soft glassy shimmer); the projectionist's cheer 262-280 (a happy two-note blip) |
| **301-376** | the REC lamp's "ready" pulse 310-372 (a soft high "beep" on every pulse peak, quiet, period 24 frames); the operator's sleepy sway (nothing); the groove under "scientists think while you dream, your brain switches off its" |
| **377-411** | **"save" 377: THE BIG CHUNKY SWITCH CLACK (a heavy plastic-free rocker "KLACK" + a short spring) + THE POWER-DOWN "BWOOP" (a falling sine-sweep with a soft filter close) as the REC lamp DIES 377-382 + a small camera kick; the groove drops out for one beat, then resumes thinner**; "button" 384 (silent: let the word land); the palm brush 388-400 (two soft "pat"s) |
| **412-467** | the glide 398-416 (soft whoosh); **THE REEL CLATTER 412-452 (the projector reels' fast soft rattle swelling as the dream plays big)**; **"plays" 430: the loop-the-loop (a happy "wheee"-shaped synth slide up + down, NOT a voice) + a swung drum fill**; the glide 452-470 (soft whoosh) |
| **468-525** | **the lid creak-free LIFT 468-476 (a soft wooden "clok")**; **"nothing" 474-486: THE EMPTY-BOX HOLLOW THUNK (a deep hollow wooden "tunk" with a short boxy resonance) + a soft dust "pfff" 476-486 + TUMBLEWEED-ISH WIND (a thin lonely filtered-noise whistle) 476-520**; the dust bunny's roll 482-498 (tiny soft "tip-tip-tip"); **"saved" 490: the shrug (a deflating two-note "wah-wah"-free descending pluck)**; the groove stops to bass + wind 474-525 |
| **526-546** | HARD CUT: **"Unless" 526: dawn (soft bird + the bright celesta motif)**; **THE ALARM 530-552: a SYNTH ALARM-CLOCK RING (a fast two-tone metallic bell trill from FM bells + the hammer rattle, NOT a phone / app tone) + the clock's hops (tiny knocks)**; **"wake" 539-540: THE JOLT (a springy "boing-ish" spring + a soft quilt flump) + the bubble POP 540-546 + a small camera kick** |
| **541-589** | **THE MEME: right on the stare 543: a RECORD-SCRATCH STING (a short synthesized vinyl-scratch: a pitched noise sweep back-and-forth, NOT a sample), then the music HANGS on a held wobbly "dazed" chord + a tiny clock tick** through the stare + tilt; the creep-in push 546-566 (a faint rising air tone); **the insert 566-571 (a soft bubble "plip"), the REC lamp FLASHES ON 572 (a bright "bip" + a little power-up "bwip", the inverse of 377), the polaroid drop 576-584 (a soft "fwip") + its LANDING 584 in the box (a tiny wooden "tok" + a sparkle chime)**; the realise smile 566-580 (a warm sparkly swell) |
| **590-639** | **"follow" 590: the FOLLOW sign "bloop" + a bright celesta sting**; the motif in full; grin + nod 604-620 (two soft taps) |
| **640-678** | **the POOF 640-648 (two soft "pff" puffs)**; the flop 646-658 (a soft pillow "pmf"); **THE TIME-LAPSE back to night 648-664 (the sweep: bird -> crickets, clock ticks)**; the bubble returns 660-670 (a soft "bloop"); snores resume ~658; **BUILD INTO frame 0's HIT (664-678: a short gentle music-box riser that lands ON frame 0) = THE LOOP** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (245 under the dream wipe,
  526).
- **No black frames:** the night is a readable moonlit blue; the dream wipe is lilac-cream; the "show" cinema stays readable.
- **THE BREATH (209-252):** the bedroom keeps moving (breathing, the six bubbles bob, the dreams' loops, motes, the counter glow + fade).
- **THE LOOP 678 -> 0:** every module draws as a function of the global frame (sleepAt / hookAt / wakeAt / endAt / blinkAt / bubbleAt /
  alarmAt). Frame 678 + 1 == frame 0. Periodic motion uses cyc() / beatPh() (LOOP_N 7 cycles of CYC_P 97 frames; 28 beats of BEAT_P 24.25).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or a sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache label / badge /
  dream / screen textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.dm.json 2>&1 | grep "sandboxes/dm_<name>" | grep -v TS6133`
- **Stills** (shared machine, MEMORY TIGHT: nice -n 15, <= 8 frames per call, ONE render at a time, scale 0.4; never pkill chrome):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/dm_<name>/index.tsx COMP=DreamsShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/dreams/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it); `noOverlays` hides the counter, insert + wipe.
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll]}}'`, local to the
    shot's place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need and the bundle dir YOU created (see Sandboxes). Never delete anything else in
    /home/user/remotion-tmp or /tmp/remotion*.
- **Check frames:**
  - bedroom hook + count: 0, 1, 20, 37, 48, 52, 55, 60, 64, 72, 81, 86, 100, 112, 118, 124, 130, 134, 138, 141, 153, 160, 171, 178, 200,
    215, 228, 234, 238, 242, 244
  - cinema: 245, 248, 252, 254, 258, 262, 270, 298, 310, 318, 330, 360, 367, 373, 377, 380, 384, 392, 398, 416, 430, 440, 452, 470, 474,
    478, 484, 490, 498, 510, 525
  - dawn meme + follow + loop: 526, 530, 536, 539, 540, 543, 546, 556, 566, 572, 576, 584, 590, 594, 596, 610, 620, 640, 644, 648, 656,
    664, 668, 678 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
