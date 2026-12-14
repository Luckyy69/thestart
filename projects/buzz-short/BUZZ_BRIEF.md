# "Phantom Buzz" (YOUR PHONE DIDN'T BUZZ: ~9 IN 10 PEOPLE FEEL FAKE PHONE BUZZES; THE MORE YOU USE IT, THE MORE IT HAPPENS): build brief (shared by all agents)

Comp **BuzzShort** (src/videos/buzz, Buzz.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 697 frames =
23.23 s**, mix **exactly 1115200 samples @ 48 kHz**. Voice /home/user/buzz-short/voice/{voice.wav, words.json} (22.21 s, 61 words, the
0.8 s pause already in it before "Now"; IGNORE the *_raw files). Output /home/user/buzz-short/phantom_buzz_2k.mp4 via **out/runbuzz.sh**
(chunks out/chunks_buzz, seams on the cuts 0 / 218 / 372 / 522 / 697).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).

## THE CHANNEL UPDATE (fifth use, after "Home Smell", "Foot Six", "Face Glow", "Earworm")
1. **HOOK TEXT (lead-owned, DONE, wired in Buzz.tsx exactly like earworm): "YOUR PHONE / DIDN'T / BUZZ"** ("BUZZ" yellow), THREE lines,
   `HOOK_SIZE 140`, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), "BUZZ" punches on "buzz." 34
   (HOOK_PULSE), gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .345**.
   **Everyone: nothing important under it 0-75**: BEAN's hair top AND the top of every buzz line below **HOOK_CLEAR_Y .37** in C1hook. No
   face, phone, sun disc, bus-stop flag or bright sign behind the letters. Never over BEAN's face. Captions are off 0-50 (CAP_OFF).
2. **LENGTH 23.2 s**, 4 shots, 3 hard cuts (218, 372, 522), a gag on every key word. The pause (344-387) is the only breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; the six + glow + earworm QA lessons are binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.** Every arm turn through edge-on
  uses cast.ts **safeTurn** + shortest-path wrist blends (earworm QA A1: the 85 upright-digit flip came from a blend WITHOUT safeTurn).
- **There is NO point in this short.** Every hand is OPEN (the startled fling, the pocket SLAP = a flat palm on the chest pocket, the queue's
  slaps, the worker's begging palms at his CHIN + the cheer palms OUT at his sides), a GRIP (the phone, the burger, the book, the FOLLOW
  pole) or a FIST (the worker's slam). Blend poses PER JOINT, all four fingers together.
- **THE PHONE LIVES IN BEAN's SHIRT CHEST POCKET** (his LEFT chest = screen-right, POCKET_OFF) **or in his hand at chest-to-chin height.
  NEVER a trouser pocket, never at the hip** (his trousers have NO visible pockets). **THE TWITCH is shown on his UPPER ARM or chest**
  (ARM_TWITCH_OFF; the body-map board's upper arm in the control room). The queue's phones are in THEIR chest pockets too.
- **Nothing lewd or phallic.**
  - No long rounded skin-coloured shapes; **nothing gripped or tugged at belly / hip height; no hands at the crotch, lap or hip-front.**
    Resting hands hang OUT at the sides. The burger is carried at CHEST height out at his right side (never at the belly).
  - **No stretched forearms:** clamp every IK reach (forearm >= 0.7 x upper arm). Out of reach (e.g. the worker to the button) -> TELL THE LEAD.
  - **No tube-, worm-, tadpole-like fx.** THE BUZZ LINES are short bold ink-edged yellow ZIGZAG strokes (glyph.ts **drawBuzz**), never
    wavy tails or trails. Chat bubbles are ROUND / rounded-rect with a tiny triangle tail (glyph.ts **drawBubble**). The snack is a ROUND
    BURGER: no hot dogs, bananas, cucumbers anywhere. The headset mic boom is thin and short, at the worker's cheek.
  - **No tongue anywhere** ("hello?" is a small round mouth).
- **Arms never cross faces.** The burger goes to his RIGHT ear with his RIGHT hand; the FOLLOW sign is in his LEFT hand beside his head
  screen-right; the phone stays at chest-to-chin height, never over his face.
- **Faces are never cropped** (the push to C1felt, the pull-back to the queue, C4meme, every glide).
- **The phone is GENERIC:** a rounded slab, plain dark bezel, NO logo, NO brand, NO real app UI. Its screen shows only cartoon bubbles
  ("…" / a heart / a smiley) or the big "0" + an EMPTY bubble outline. No notification ever appears (the phone NEVER really buzzes). No real
  ringtone, no OS notification sound.

## THE FACT (everyone must understand it)
1. **Phantom vibration** is near-universal: 89 % of undergraduates felt their phone vibrate when it had not (Drouin, Kaiser & Miller 2012);
   68 % of hospital staff (Rothberg et al., BMJ 2010). The brain, primed to expect a message, misreads ordinary sensations (a tiny muscle
   twitch, clothing rubbing) as the phone buzzing: a TACTILE HALLUCINATION.
2. **THE TWIST:** it is linked to HEAVIER phone use: the more you use your phone, the more your brain hallucinates texts.

How we show it:
- **THE PHANTOM RATTLE (buzzAt / buzzSites, BUZZ_HITS):** every phantom = bold zigzag buzz lines round a SITE (the pocket, his upper arm, his
  chest, all round him, the burger, the board, the button) on a fixed 20-frame two-pulse envelope (rattleEnv: "bzz-bzz"). `real` is always false.
- **THE QUEUE (shot 1):** BEAN is first of 10 at a bus stop; on "feel fake phone buzzes" 158-184 the 9 phone-beans flinch + slap their
  chest pockets like dominoes; THE READER (paper book, no phone) turns a page on "buzzes" 184, smug. "9/10" on the arrival board 128-142.
- **THE MESSAGE CONTROL ROOM (shot 2):** inside his head a sweaty WORKER with a huge headset stares at the dark "NEW MESSAGE?" lamp, begs
  ("message" 247), the body-map board's UPPER ARM spot sparks + a tiny bell "tinks" ("twitch" 312), he SLAMS the giant "BUZZ!" button
  ("buzz" 330): the lamp flashes, the room jolts. He invented the message.
- **THE TURN (387):** a cartoon CLOUD swallows the low sun disc, the street drops into dusk, the streetlamp flickers on, BEAN's phone glow
  takes his face. **THE TWIST:** the SCREEN TIME gauge on the shelter ad slams into the red on "phone" 456; phantoms multiply: pocket 476,
  upper arm 481, chest 487, EVERYWHERE 490.
- **THE PEAK (shot 4):** phantom chat bubbles swirl round him (and the pigeons); THE MEME: his burger buzzes and he answers it.

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("Your phone didn't just buzz. But you felt it, right?"), the number, ONE explanation (the control room),
   ONE twist ("The more you use your phone, the more it happens."), the peak ("hallucinating texts"), the follow line.
2. **CAMERA:** 3 hard cuts. Travel, LAND, then the key word on a STILL camera:
   - **buzz 34, felt 74, right 86, nine out of ten 128-142, buzzes 184, message 247, twitch 312, buzz 330, Now 387, use your phone 446-456,
     happens 490, hallucinating 551, texts 572.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, pole, shelter, prop or character.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Bus stop "golden":** the LOW sun at the far end of the street behind the queue (STOP_SUN_BEARING 284 / EL 5): warm backlight + rims,
     long shadows toward the lens, blue shade, haze + motes. **THE SUN DISC IN FRAME in C1queue + C3turn** (never in C1hook's hook band,
     never in the watermark corner).
   - **Head "ctrl":** cool monitor glow + the warm hanging bulb + the low sun through the two round EYE WINDOWS (backlight).
   - **THE TURN 387 (golden -> dusk 387-405) with a VISIBLE cause:** the cloud slides over the sun disc (cloudAt, cover 1 by 396), the
     STREETLAMP flickers on (lampAt 393-402) + its warm pool, the phone's cold blue glow on BEAN's face. Cause + effect in ONE frame (C3turn).
   - **THE LOOP 662-686 (dusk -> golden):** the cloud slides OFF the sun, the lamp clicks off (668-676). All bus-stop shots freeze their sun
     from shot 1 (SUN_FROM).
4. **FACES:** one feeling per line. **THE MEME only at 539-605: "THE BURGER CALL"** (new; story header + memeAt):
   - Round SAUCER eyes (huge whites), tiny PINNED pupils darting left / right (4-frame two-drawing, never a strobe), a sweat bead.
   - The burger in his RIGHT hand buzzes ON "hallucinating" 551; he lifts it OUT and UP to his RIGHT ear (556-566) and answers it: a small
     round "hello?" mouth ON "texts" 572, dead serious; phantom chat bubbles swirling.
   - NOT a wink, NOT a side-eye, NOT cross-eyed, NOT bulging red eyes, NOT a smug chew.

## Lessons (binding)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the pocket slap + fling (0-8, 74-84, 690-697), the phone draw +
  turn to the lens (8-62), the queue's slaps (158-186) + phones out (192-216), the worker's beg (247-290), wind-up + slam (318-352), cheer
  (346-372), scroll + burger (372-522), the burger to the ear (556-566), the FOLLOW sign (606-662), the settle (668-686).
- **No 1-frame pops / flips.** Pop-ins scale from 0 ("9/10", FOLLOW, bubbles). The POOF (656-662) shrinks the WHOLE sign + pole uniformly.
- **Hands sit ON their contact points:** `pocketAt`, `armSpotAt`, `burgerAt`, `buttonAt.fists`, the sign pole. The gripping hand draws IN
  FRONT of what it grips. Never offset locally.
- **Gags must READ at phone size, strong contrast:** buzz lines bold yellow with a thick ink edge (>= 4 % of frame height per burst in
  C1hook); "0" readable on the phone ON 34; "9/10" >= 6 % ON 128 (C1queue); "NEW MESSAGE?" >= 6 % ON 247 (C2lamp); the arm spark + bell
  the hottest thing ON 312 (C2board); "BUZZ!" >= 6 % ON 330; the gauge needle in the red ON 456 (C3use); bubbles bold white, big in C4meme.
- **Frame 0 is a scroll-stopper.** BEAN BIG, centred, WHOLE, below the hook text, FROZEN MID-FLINCH: LEFT palm flat on his shirt CHEST
  POCKET (elbow out), RIGHT arm flung out (open palm), eyes WIDE, brows up, small "o" mouth, hair up, buzz lines round the pocket. Motion
  from frame 1 (the rattle, breathing: cyc).
- **Labels and signs appear only after the camera LANDS**, >= 6 % of the frame height, never over a face, spelled exactly as in fx.ts's
  text list. Signs have poles ("9/10" on the bus-stop pole; FOLLOW).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermarkOf`). No sun, lamp, bubble
  (sanity still 560: a bubble sat near it: fx must steer bubbles out), buzz burst or bright window there.
- **Lighting rules:** no hard light-shaft lines (eye-window beams, lamp pool, phone glow are FEATHERED); no floating box sets (the street
  is a full street: buildings both sides, trees, the far end; the control room is closed); every set has a VISIBLE light source.
- **No dark disc / halo round heads. No haze veil over a face, a label or the sign.**
- **Long holds need secondary life:** the rattle, breathing, the queue sway, the pigeons' bob, the monitors' scroll, the lamp flash, motes.
- **THE LOOP is seamless (696 -> 0).** 697 = 8 x 87.125 (CYC_P; BEAT_P 21.78 = 82.6 BPM): periodic motion uses `cyc(f)` / `cycSin(f)` /
  `beatPh(f)` or is still at 0 and 697. `pair()` is never used in frame 0. The 693 rattle crosses the seam (frame 0 = its d 4).

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/buzz/genwords.py). W / WE (s), WF / WEF (frames). Repeats are
  suffixed (`phone2/3`, `your2/3/4`, `it2/3`, `buzz2`, `the2/3`, `you2`, `more2/3`, `brain2`, `weird2`). "facts." ends at frame 662.
- **Timeline + contracts: src/videos/buzz/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions (frame ranges in their doc comments),
  the contract points, BZ_PAL (+ compat palettes), CAMS / KICKS / dofAt.
- **world.ts / Buzz.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` switch overlays off for stills.
- **glyph.ts (lead):** `drawBuzz(g, cx, cy, r0, len, {n, a0, arc, k, jit, col})` (EVERY buzz line uses it) and
  `drawBubble(g, kind "dots"|"heart"|"smile"|"bang"|"ask", cx, cy, w, {tail, round, alpha, dots, fill})` (EVERY chat bubble).
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is still
  the earworm card (striped tee): cast repaints his wardrobe. The first-pass cameras are rough: frame against the CONTRACT points.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| STOP (the bus stop) | (0,0,0) | 1, 3, 4 | a city pavement at golden hour; BEAN STANDING at BEAN_L (0,0,0) facing +z (his RIGHT = -x = screen-left); **THE QUEUE** QUEUE_L[1..9] receding down -z (0.9 m apart, zig-zag x), READER_I 9; the road screen-right (KERB_X 1.3, ROAD_Y -.14); **THE SHELTER** x -2.1..-1.0, z -6.6..-1.5, h 2.45, its front-end **AD PANEL** AD_C (-1.55,1.35,-1.46) .95 x 1.4 = **THE SCREEN-TIME GAUGE** GAUGE_C r .34; **THE BUS-STOP POLE** BUS_POLE_L (.95,0,-.85), round flag BUS_FLAG_C y 2.6 r .24, **"9/10" BOARD** BOARD9_C (.95,2.02,-.8) .7 x .42; **THE STREETLAMP** STREETLAMP_L (1.5,0,-3.8), head LAMP_HEAD (1.0,4.0,-3.8); **PIGEONS** PIGEON_L (flag top + board top x2); POCKET_OFF / ARM_TWITCH_OFF (BEAN-relative); sun 284 / 5 at the far end of the street |
| HEAD (the message control room) | (1000,0,0) | 2 | x -2.4..2.4, z -2..4.6, ceiling 3.2; **EYE WINDOWS** EYE_WIN_C (+-1.6,2.45,-2) d .8; **"NEW MESSAGE?" LAMP** MSG_LAMP_C (-.75,2.05,-1.72) r .3, label MSG_LABEL_C (-.75,1.52,-1.92) 1.25 x .3; **BODY-MAP BOARD** BOARD_C (.95,1.5,-1.94) .85 x 1.15, **ARM_SPOT** (its upper arm), **BELL_C** (.75,2.24,-1.85) r .07; MON_C (.1,1.9,-1.94) .7 x .5; **CONSOLE** CONSOLE_L (0,0,-.3) 1.7 x .55 h .8; **"BUZZ!" BUTTON** BUZZ_BTN_C (.05,.9,-.45) r .17 tilt .9, **plate** BUZZ_PLATE_C .6 x .24; **THE WORKER** WORKER_L (.05,0,-.82) WORKER_SC .72; HEAD_BULB (-1.6,2.85,.5); sun 270 / 8 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-218 | stop / golden | **C1hook STILL 0-50** -> glide -> **C1felt STILL 70-98** -> pull back -> **C1queue STILL 124-218** | THE HOOK under the hook text: frame 0 mid-flinch slapping the chest pocket (rattle from 693 across the seam); draws the phone 8-20, frowns, **turns the screen to the lens: "0" + an empty bubble ON "buzz" 34**, stows it 50-62; **"felt" 74: another phantom at the pocket, flinch + slap**; **"right?" 86: deadpan stare to the lens**; the pull-back reveals THE QUEUE; **"nine out of ten" 128-142: "9/10" pops on the board**; **"feel fake phone buzzes" 158-184: the domino of flinches + slaps**, THE READER turns a page ON 184 (smug 190); 192-216 everyone fishes out phones: nothing |
| 2 | 218-372 | head / ctrl | **C2lamp STILL 218-268** -> glide -> **C2board STILL 290-372** | HARD CUT "Your brain" INTO HIS HEAD: the WORKER stares at the dark lamp, drumming; **"message" 247: "NEW MESSAGE?" readable, he begs (palms at his CHIN)**; **"twitch" 312: the board's upper-arm spot sparks + the bell tinks**, his head whips, eyes pop; wind-up 318-327, **"buzz" 330: SLAM the "BUZZ!" button**: the lamp flashes (3 Hz), the room jolts (KICK), buzz lines burst off the board; cheer 346-372 through the pause |
| 3 | 372-522 | stop / golden -> **dusk 387-405** | **C3turn STILL 372-422** -> glide -> **C3use STILL 440-522** | HARD CUT in the pause: BEAN scrolling (phone LEFT hand at chin height, burger RIGHT hand at chest height out at his side); **"Now" 387: THE TURN: the cloud swallows the sun disc, dusk, the lamp flickers on 393-402, the phone glow on his face**; **"more / use your phone" 436-456: the SCREEN TIME gauge needle climbs and SLAMS into the red ON 456**, the phone creeps closer to his chin; **"the more it happens" 476-490: phantoms multiply: pocket 476, upper arm 481 (twitch spark), chest 487, EVERYWHERE 490**; he jitters |
| 4 | 522-697 | stop / dusk -> **golden 662-686** | **C4meme STILL 522-588** -> glide -> **C4follow STILL 606-664** -> glide -> **C1hook STILL 688-697** | HARD CUT close on BEAN (phone back in the pocket, glowing through it); phantom chat bubbles bloom 526+ (and on the pigeons); **THE MEME "THE BURGER CALL" 539-605: saucer eyes, pinned darting pupils; "hallucinating" 551 the burger buzzes; to his ear 556-566; "hello?" ON "texts" 572**; bubbles drift off 605-640; **FOLLOW 606-614** (LEFT hand, high), grin, **wink 647**, **POOF 656-662**, a pigeon steals the burger 652-670; the cloud slides off + the lamp off 662-686; settle 668-686; **twitch spark 688 -> rattle 693 -> flinch + slap 690-697 = frame 0** |

## Beat list (frame per key word; story.ts BEAT / WF)
- **Shot 1:** your 0, phone 8, didn't 17, just 26, **buzz 34** (ends 48) | but 64, you 69, **felt 74**, it 82, **right 86** (ends 97) | almost 116,
  **nine 128**, out 135, of 139, **ten 142**, people 149, feel 161, fake 168, phone 176, **buzzes 184** (ends 199)
- **Shot 2 (HARD CUT 218):** your 218, brain 225, wants 233, that 241, **message 247** (ends 257), so 258, badly 264 | it 283, turns 287, any 296,
  tiny 303, **twitch 312** (ends 319), into 321, a 328, **buzz 330** (ends 344)
- **[PAUSE 344-387; HARD CUT 372]** **now 387**, the 394, weird 397, part 404 (ends 414) | the 430, more 436, you 442, **use 446**, your 451,
  **phone 456** (ends 468), the 476, more 481, it 487, **happens 490** (ends 506)
- **Shot 4 (HARD CUT 522):** your 522, brain 528, is 536, literally 539, **hallucinating 551**, **texts 572** (ends 587) | **follow 606**, for 617,
  more 622, weird 629, body 639, **facts 647** (ends 662), then the loop 662-697.

## Key reads (at phone size; check in the named cameras)
- **0 (C1hook):** the hook crisp; BEAN whole BELOW it (hair + bursts below .37), big + centred; the slap on the CHEST pocket reads; the
  bus-stop pole / flag NOT under the letters; motion from frame 1.
- **34:** the "0" + empty bubble on the phone screen readable, phone at chest-to-chin height, never over his face.
- **74-86 (C1felt):** the pocket burst + slap; the deadpan face whole.
- **124-218 (C1queue):** "9/10" >= 6 % ON 128; the whole queue legible (heads not stacked behind each other); the domino reads left to
  right in order; the READER visible (book, no phone); THE SUN DISC in frame (not in the watermark corner).
- **247 (C2lamp):** "NEW MESSAGE?" >= 6 %, the worker's face + begging palms at his chin.
- **312-330 (C2board):** the arm spark + bell, the worker, the button and "BUZZ!" in one frame; the slam fists never at hip-front.
- **387 (C3turn):** the cloud over the sun disc, the lamp head AND BEAN's blue-lit face in one frame; BEAN whole.
- **446-456 (C3use):** "SCREEN TIME" + the needle in the red ON 456; the phone never over his face.
- **490:** buzz bursts all round him, never over his eyes; the burger at chest height out at his side.
- **539-605 (C4meme):** head big (~40 %), saucer eyes + pinned pupils, the burger at his RIGHT ear (arm on his right side), "hello?" ON 572;
  bubbles never over his eyes, never in the watermark corner; the pigeons + their bubbles in frame.
- **606-662 (C4follow):** FOLLOW whole, >= 6 %, never across his face; the wink 647; the poof.
- **688-697:** the glide lands C1hook; the twitch spark + rattle; frame 696 -> 0 seamless.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead).**
  - Basics: FPS, TOTAL, MIX_SAMPLES, V3, STOP, HEAD, HOME, HOOK_*, PAUSE, CAP_OFF, LOOP_N, CYC_P, BEAT_P, BPM.
  - Timeline: BEAT, SHOTS, XFADE, CUTS, LOOK_RAMPS, SUN_FROM, shotAt / shotStart / inHook / inPlace / inStop / layersAt.
  - Helpers: cyc / cycSin / beatPh / beatIdx / beat2 / keys / popAt / wob / spring / grow / along3 / pair / hash2 / loopF.
  - State functions:
    - **buzzAt(id,t)** {rattle, src, sites, flinch, twitch, phantom, level, real:false} (THE PHANTOM-BUZZ INTENSITY: fx bursts, cast
      flinch, lightfx, AUDIO); **buzzSites(id,t)** [{src, rattle, d}]; BUZZ_HITS, TWITCH_F, RATTLE_LEN, rattleEnv, BuzzSrc
    - **hookAt** {startle, slap, draw, look, show, deadpan, pump}
    - **queueAt(id,t,i)** {flinch, slap, rattle, scroll, page, smug, sway}, QUEUE_N, READER_I, QUEUE_HIT; **countAt** {on, nine, ten}
    - **ctrlAt** {stare, beg, sweat, twitch, bell, whip, wind, slam, press, lamp, shake, cheer}
    - **cloudAt** {cover, slide}, **lampAt** {on}, **phoneAt** {hand, screen "dark"|"zero"|"feed", glow, toLens, pocketGlow}
    - **turnAt** {dusk, scroll, burger, gauge, glue, jitter}
    - **memeAt** {meme, eyes, pupils, dart, sweat, ear, hello, phantom}
    - **endAt** {sign, grin, wink, poof, steal, host, twitch, flinch}
  - Soles: beanSoles, queueSoles, workerSoles.
  - Every KERB_* / ROAD_Y / BEAN_L / QUEUE_L / SHELTER_* / AD_* / GAUGE_* / BUS_* / BOARD9_* / STREETLAMP_L / LAMP_HEAD / PIGEON_L /
    POCKET_OFF / ARM_TWITCH_OFF / HD_* / EYE_WIN_* / MSG_* / BOARD_* / ARM_SPOT / BELL_* / MON_* / CONSOLE_* / BUZZ_BTN_* / BUZZ_PLATE_* /
    WORKER_* / HEAD_BULB / *_SUN_* constant.
  - The BEAN body consts, **BZ_PAL** (+ compat palettes), camAt / dofAt / CAMS / RIDE / KICKS ([330, .0016], [490, .0008]).
- **glyph.ts (lead):** drawBuzz, drawBubble, BubbleKind. **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets. **sets_layout.ts (a):** STOPD, HEADD, worldSun, rigAt, inWatermarkOf, inWatermark (bus-stop shots 1, 3, 4), duskAt.
- **looks.ts (a):** LOOKS (golden, dusk, ctrl), LookDef, SunKey ("stop" | "ctrl"), SUN_BEARING / SUN_EL, sunKeyOf.
- **lightfx.ts (a):** LightFx, fkAt, FK {haze, halo, rim, motes, lamp, phone, monitors, bulb, eyeBeams, msgLamp}.
- **body.ts (b):** Body, **board9At** {face, on, nine, ten}, **gaugeAt** {C, needle, angle, red}, **streetLampAt** {bulb, on},
  **msgLampAt** {C, label, lit}, **boardAt** {C, spot, spark, bell, swing, flashAll}, **buttonAt** {C, press, fists [R, L], plate}.
- **props.ts (b):** Props (street + control-room dressing).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "worker" | "pigeon" | `queue${n}`), safeTurn, headAt, noseAt, eyesAt, cheekAt,
  handAt, headScr, **pocketAt, armSpotAt, burgerAt, signAt**.
- **cast_bz_chars.ts (c):** bzChars, bzCharHead.
- **fx.ts (c):** fxAt (buzz bursts per buzzSites, the queue wave bursts, twitch sparks, the phantom bubbles, the poof). Its header holds the
  exhaustive text list: the hook lines, "0", "9/10", "SCREEN TIME", "NEW MESSAGE?", "BUZZ!", "FOLLOW", "!" / "?" in bubbles. No other text.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| golden | 1, 3 to 387, 4 from 662-686 | the LOW sun at the far end of the street (284 / 5): warm backlight + rims, long shadows toward the lens, blue shade, haze + motes, the sun disc visible; == the hook (THE LOOP) |
| dusk | 3 from 387-405, 4 to 686 | the cloud over the sun (disc dimmed by cloudAt.cover), a cool blue street, the STREETLAMP's warm pool, the phone's cold blue face glow (shot 3), the pocket glow through the shirt (shot 4), haze |
| ctrl | 2 | cool monitor glow + the warm hanging bulb + the low sun through the two eye windows (270 / 8): backlight + haze; the "NEW MESSAGE?" lamp flashing warm red-orange from 330 |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/bz_<name>/videos/buzz/` (with videos/bridge and videos/common; entry
`src/sandboxes/bz_<name>/index.tsx`). The merge base is **/home/user/lookmatch/buzz_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_bz*` / `lightfx_bz*`, `body_bz*` / `props_bz*` / `ov_*`,
  `cast_bz*` / `fx_bz*`).
- Do NOT edit story.ts, world.ts, Buzz.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/buzz, src/videos/earworm or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | bz_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_stop**, **sets_ctrl** (placeholders), sets_ph, sets_kit, sets_ghkit, sets_tex, sets_mat, sets_paint, ... + new sets_bz*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_bz*) |
| b INTERIOR / PROPS + overlays | bz_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new props_bz*), `ov_*.tsx` |
| c CAST + FX | bz_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_head, cast_tn_kit, ..., **cast_bz_chars** (placeholder) + new cast_bz*), `fx.ts`, `fx_*.ts` (+ new fx_bz*) |
| lead | (src/videos/buzz) | `story.ts`, `world.ts`, `Buzz.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### a. SETS + LOOKS (sandbox bz_sets)
The sets_stop / sets_ctrl / sets_layout / lightfx_place headers are the spec.
- **THE BUS STOP:** a full, closed city street at golden hour: pavement + kerb + road (screen-right), shop fronts both sides receding to a
  far end where the LOW SUN sits (the sun disc framed in C1queue + C3turn), street trees, **THE SHELTER carcass** (glass, roof, bench; body
  owns the ad panel / gauge), **THE BUS-STOP POLE + flag** (body owns the "9/10" board), **THE STREETLAMP post** (body owns the bulb).
  No real shop names / logos: blank awnings, cartoon icons only (a cup, a loaf). Nothing tall under the hook band in C1hook.
- **THE CLOUD:** a big soft cartoon cumulus card placed in the sky by worldSun + cloudAt.slide (first pass in sets_stop): it must visibly
  swallow the disc 380-396 and slide off 662-686, never in C1hook's frame.
- **THE CONTROL ROOM:** a cosy round room inside the skull (soft, cute, never anatomical: no brain folds, no veins): panelled walls, cables,
  two round EYE WINDOWS (brass rims, lashes as painted trim) looking out at the bus stop + the low sun, the bulb's cord. Body owns the lamp,
  board, monitors, console + button.
- **Lightfx:** sun haze + motes + rims; THE LAMP POOL (feathered, lampAt.on); the PHONE GLOW on BEAN's face (phoneAt.glow) + the pocket glow
  (pocketGlow); the monitors' glow, eye-window beams, the msg-lamp flash (ctrlAt.lamp); a soft halo per buzz burst (buzzAt.level), never a veil.
- Tune the 3 looks to RULE 3. Check the watermark corner in every camera, including glides.

### b. INTERIOR / PROPS + overlays (sandbox bz_interior)
The body.ts / props.ts headers are the spec.
- **THE "9/10" ARRIVAL BOARD** on the pole (board9At: pops 126-133, "9" punches 128, "/10" 142; >= 6 % in C1queue).
- **THE SCREEN-TIME GAUGE** on the shelter ad panel (gaugeAt: "SCREEN TIME", a big dial green -> yellow -> RED, the needle from turnAt.gauge,
  overshoot 456, the red zone glows).
- **THE STREETLAMP head + bulb** (streetLampAt: off -> flicker -> on 393-402, off 668-676).
- **THE CONTROL ROOM:** the "NEW MESSAGE?" dome lamp + label (dark, flashing from 330), the BODY-MAP BOARD (BEAN's outline, little bulbs,
  THE ARM SPOT + spark at 312, THE TINY BELL swinging, all bulbs flash 330), the monitors (abstract scrolling bars: no real UI), THE CONSOLE
  + the giant red **"BUZZ!" BUTTON** (cap sinks on press 328-352, the plate "BUZZ!" on the console front; `buttonAt.fists` = where the
  worker's fists land: at the cap, CHEST height for him, never hip-front).
- **Props:** street dressing (bins, a bike rack, planters, the bench, a timetable panel with blank lines), control-room dressing (dials,
  levers, a mug, cable reels). No text except fx.ts's list.

### c. CAST + FX (sandbox bz_cast)
The cast.ts / cast_bz_chars.ts / fx.ts headers are the spec.
- **BEAN STANDING** (the earworm BEAN repainted: sky-blue SHORT-SLEEVED button shirt with ONE CHEST POCKET on his LEFT chest holding THE
  PHONE (top edge peeking out), navy trousers with NO visible pockets, sneakers). **Frame 0 == 697** (hookAt at 0 / endAt at 697).
  - The frame-0 flinch (LEFT palm flat ON pocketAt, RIGHT arm flung out), the phone draw / "0" to the lens / stow, the felt slap, the
    deadpan; scrolling (LEFT hand at chin height) + the BURGER (RIGHT hand, chest height, out at his side); the jitters (buzzAt.flinch);
  - **THE MEME** (saucer eyes, pinned darting pupils, sweat, the burger to his RIGHT ear via safeTurn, "hello?" mouth), FOLLOW (LEFT hand,
    high, screen-right), grin, wink, poof, the burger steal (or poof), the settle, the 688 twitch + 690-697 flinch.
- **THE QUEUE** (9 generic phone-beans, varied shirts, each with a chest pocket + phone; the domino flinch + flat-palm slap on QUEUE_HIT;
  phones out 192-216; THE READER: cardigan + paper book, page turn 184, smug 190). Heads must not stack in C1queue.
- **THE WORKER** (mint jumpsuit, huge over-ear headset, sweaty; stare, beg (palms at CHIN), whip, wind-up, two-fist SLAM ON buttonAt.fists,
  cheer palms OUT). Clamp his reach; if the button is out of reach, TELL THE LEAD (contract: shoulder ~0.41 m from the cap vs a 0.46 m arm).
- **THE PIGEONS** (3 round cartoon pigeons on PIGEON_L, bob on cyc; one swoops for the burger 652-670).
- **FX:** buzz bursts per buzzSites (drawBuzz; round the pocket / arm / chest / everywhere / burger, never over eyes, never in the hook band
  0-75 above .37, never in the watermark corner), the queue wave bursts, twitch sparks, THE PHANTOM BUBBLES (drawBubble: "…", heart, smiley,
  "!", "?"; bloom 526+, swirl, drift off 605-640; on the pigeons too), the poof.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN big + whole below a THREE-line hook; the pole + flag must not sit under the letters (screen-right edge).
- **C1queue:** 10 beans legible in depth + "9/10" >= 6 % + the sun disc, all in one frame.
- **C2board:** board + bell + worker + button + "BUZZ!" in one frame. **C3turn:** cloud + sun disc + lamp head + BEAN. **C3use:** the gauge.
- **C4meme:** head ~40 % with room for the burger at the ear + bubbles + the pigeons. The C4follow -> C1hook loop glide, and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/buzz-short/audio/mix.wav, muxed by out/runbuzz.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/earworm-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/buzz-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real ringtone, no real phone vibration recording, no OS / app
  notification sound, no recognisable melody of any real song, jingle or ad**. ORIGINAL score + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 697, DUR 23.2333 s, N = 1115200 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1115200` and `abs(DUR - 697/30) < 1e-6`
  - **CUTS = [0, 218, 372, 522, 697]**; cues keyed off this brief, story.ts BEAT / BUZZ_HITS / buzzAt / ctrlAt / memeAt / endAt, and the
    beat grid below.
- Voice = ../voice/voice.wav (22.21 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in
  it ("buzz." ends 344, "Now" 387).

**Output and checks:**
- Write **mix.wav: exactly 1115200 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1115200).

**THE PHANTOM RATTLE (the star of the soundtrack; the recognisable motif):**
- A synthesized, GENERIC phone-on-a-table vibrate "bzz-bzz": two short pulses (story rattleEnv: pulse 0-7 frames, dip 7-10, pulse 10-17,
  fade to 20) of a ~150-180 Hz buzzy motor tone (a detuned square / pulse wave with fast 30-40 Hz amplitude flutter) + a light plastic /
  fabric "rattle" layer (band-passed noise gated at the flutter rate). Dry, close, a little tinny. NOT any real device's pattern, NO
  melody, NO chime. The SAME motif every time (that is the joke: you learn it), varied only by site:
  - pocket = muffled through cloth (low-pass ~2.5 kHz), centred; arm / chest = slightly left / right; burger = squishy (+ a soft bun
    "thup" resonance); board / button = boxy inside-the-head version; "all" (490) = 6-8 overlapping copies panned wide, detuned +-3-8 %.
- **Place every hit SAMPLE-EXACT** at `round(f * 1600)` for each BUZZ_HITS frame (74, 312, 330, 476, 481, 487, 490, 551, 693). **The 693 hit
  rattles ACROSS THE SEAM** (its tail is the first 16 frames of the file: write it wrapped, so 696 -> 0 is continuous). The frame-0 sound =
  that rattle at d 4 + THE HIT.
- **THE QUEUE WAVE (158-184):** one rattle per QUEUE_HIT frame (158, 161, 164, 167, 170, 173, 177, 180, 184), each a detuned copy (+-2-6 %),
  panned from near-centre to far-left as the line recedes, each a little quieter + further (more reverb), + a soft "pat" (palm on pocket).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit: peak in the first 40 ms: a tight kick + a
bright comic "boing-stab" (a springy pluck + a short electric zap) on top of the pocket rattle, 0-8 frames, landing ON the bed's downbeat.
It is ALSO the loop landing: 688-696 builds into it (twitch tink 688 -> rattle 693 -> HIT 0).

**THE BED (music):** a soft lo-fi pulse at **82.6 BPM** (story BPM; BEAT_P 21.78 frames; **exactly 32 beats per 697-frame loop**: beat b at
round(b x 1115200 / 32) samples, so the loop is sample-exact): muted Rhodes chords, a soft kick + rim, a little vinyl-free tape warmth; it
ducks under the voice and drops out on the key hits. Shot 2 = the same groove "inside the head" (filtered, + monitor bleeps on the beat:
original, non-melodic); shot 3 from 387 = the bed goes minor / darker (dusk); shot 4 = the meme gets its own tiny cue (below).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- your phone didn't just buzz, felt it, right
- nine out of ten, fake phone buzzes
- that message, tiny twitch, into a buzz
- now the weird part, use your phone, the more it happens
- literally hallucinating texts, follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (the bed may continue across 218 / 372 / 522 with a timbre
switch, on the beat grid). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-33** | **THE HIT on frame 0** + the tail of the 693 pocket rattle (wrapped) + the street bed (soft traffic hush, a far bird, a distant bus idle); the phone draw 8-20 (a cloth rustle) |
| **34-62** | **"buzz" 34: a comic deflating "bwomp" + a hollow empty-screen "plink" (nothing came)**; the stow 50-62 (rustle) |
| 63-115 | **"felt" 74: THE RATTLE (pocket) + a palm SLAP "pat"**; **"right?" 86: a dry deadpan "tik" + the bed drops for a beat**; the pull-back 98-124: a soft whoosh |
| **116-157** | the queue reveal (crowd murmur, shoe shuffles); **"nine" 128: a board flip-clack + a bright "ding" as "9/10" pops; "ten" 142: a second clack** |
| **158-217** | **THE QUEUE WAVE: 9 rattles + pats, dominoing down the line**; **"buzzes" 184: the READER's crisp PAGE TURN (clear, in the middle of the gap)**; 190 a tiny smug "hm" synth blip; 192-216 phones out (rustles) + a collective deflated "bwomp" chord; whoosh into the cut |
| **218-311** | HARD CUT the control room: a hum of machinery + soft monitor bleeps (original), the worker's finger-drumming on the console (wooden taps on the beat); **"message" 247: a hopeful high pad swell (the dark lamp) + the beg: a tiny pleading synth "pweee" (no voice)**; sweat drip "plip" |
| **312-329** | **"twitch" 312: THE TINK: a tiny bright BELL (a high triangle-like ping, ~3-4 kHz, short ring) + a small electric spark crackle**; the head whip (a quick "zip"); the wind-up 318-327 (a rising ratchet / slide-whistle up) |
| **330-371** | **"buzz" 330: THE BIG BUZZ BUTTON SLAM: a heavy chunky arcade-button "CLONK" + a low thump + the room jolt + the boxy "board" RATTLE + an alarm "wah-wah" on the lamp's 3 Hz flash** (330-372, ducked under the voice tail, louder in the PAUSE 344-372) + the worker's cheer (a little "ta-da" synth fanfare 346) |
| **372-386** | HARD CUT the bus stop in the PAUSE: the street bed, BEAN's thumb-scroll "flicks" (tiny soft clicks on the beat); a distant wind as the cloud drifts in |
| **387-435** | **"Now" 387: THE TURN: a deep cartoon "WHOOMPH" (the cloud swallows the sun) + the bed slides minor / darker + a cool shimmer as the street drops into dusk**; **the STREETLAMP flicker 393-402: an electric "bzt-bzt-tink" + a warm hum once on**; the phone glow (a faint cold sine pad) |
| **436-475** | **the GAUGE needle 436-456: a rising mechanical RATCHET (clicks speeding up) + a strained creak, SLAMMING into the red on "phone" 456 (a hard "CLANG" + a warning beep-beep)**; the glue (the bed narrows) |
| **476-521** | **the phantoms MULTIPLY: rattle pocket 476, the twitch tink + rattle on his arm 481, chest 487, then "happens" 490: THE SWARM (6-8 detuned rattles panned wide + a camera-kick thud)**; his jitters (tiny cloth flicks); swell into the cut |
| **522-550** | HARD CUT close on BEAN: the street bed thins; **PHANTOM CHIME SWIRLS: soft synthesized "message-like" blips (short sine / FM plinks, ORIGINAL random pentatonic, never a real notification tone) blooming one per bubble from 526, circling in the stereo field (auto-pan), getting denser to 546** |
| **551-605** | **THE MEME "THE BURGER CALL": its own tiny cue (a tense pizzicato + low-string tremolo "paranoid" vamp, NOT the bed)**; **"hallucinating" 551: THE BURGER RATTLE (squishy + a bun "thup")**; the pupil darts (tiny "tik-tik" on each dart); the lift to his ear 556-566 (a little swish); **"texts" 572: a dead-silent beat then a tiny deadpan "boop" under "hello?"**; the chime swirls keep circling (phantom 1), thinning from 605 |
| **606-655** | "follow" 606: a bright proud sting (NOT the rattle) + the bed back (dusk voicing); the sign "bloop" + sparkle (606-614); **a wink "tink" (647)**; the last chime swirls drift off by 640; pigeon coos (synthesized, soft) |
| **656-687** | **the POOF (656-662: two soft "pff" puffs)**; **the pigeon steal 652-670: a flurry of wing flaps + a smug coo**; **the cloud slides off 662-684: a reverse "whoomph" + warm golden shimmer, the bed back to major**; **the lamp click-off 668-676 (a flicker "bzt" + click)** |
| **688-696** | **the twitch TINK 688 (tiny) -> THE POCKET RATTLE 693 (crossing the seam) + a quick riser building into frame 0's HIT (THE LOOP)** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (218, 372, 522).
- **THE PAUSE (344-387):** shot 2 holds C2board still to 372 (the lamp flash, the cheer); shot 3's C3turn holds still; breathing, the
  scroll and the cloud drift keep moving; THE TURN is ON 387.
- **THE LOOP 696 -> 0:** every module draws as a function of the global frame (hookAt / buzzAt / endAt). Frame 696 + 1 == frame 0.
  Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 87.125 frames; 32 beats of BEAT_P 21.78).
- **Camera clearance:** the camera is never inside geometry; only BEAN's cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). BEAN + the bursts stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or the sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache buzz / bubble
  glyph textures per kind + colour + step).
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.bz.json 2>&1 | grep "sandboxes/bz_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/bz_<name>/index.tsx COMP=BuzzShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/buzz/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it).
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
    shot's place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 1, 4, 10, 20, 30, 34, 40, 50, 60, 70, 74, 80, 86, 98, 110
  - queue: 124, 128, 133, 142, 158, 165, 172, 180, 184, 190, 200, 210, 217
  - control room: 218, 230, 247, 260, 280, 290, 303, 312, 316, 322, 328, 330, 334, 346, 360, 371
  - turn: 372, 380, 387, 392, 396, 400, 405, 422, 436, 446, 456, 466, 476, 481, 487, 490, 500, 521
  - meme: 522, 530, 539, 546, 551, 556, 561, 566, 572, 580, 590, 605
  - follow + loop: 606, 611, 614, 630, 647, 652, 656, 660, 664, 670, 676, 686, 688, 690, 693, 696 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
