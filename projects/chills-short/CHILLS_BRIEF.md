# "Song Chills" (WHY SONGS GIVE YOU CHILLS: chills are your brain giving itself a REWARD: at the best part of a song it releases DOPAMINE, the same feel-good chemical as food. THE TWIST: the dopamine starts BEFORE the best part: your brain knows it's coming and gets excited EARLY): build brief (shared by all agents)

Comp **ChillsShort** (src/videos/chills, Chills.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 814 frames =
27.133 s**, mix **exactly 1302400 samples @ 48 kHz**. Voice /home/user/chills-short/voice/{voice.wav, words.json} (26.11 s, 67 words, the
0.8 s pause already in it before "Now"; IGNORE the *_raw files). Output /home/user/chills-short/song_chills_2k.mp4 via **out/runchills.sh**
(chunks out/chunks_chills, seams on the cuts 0 / 154 / 392 / 509 / 627 / 814).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Someone Staring" + "Contagious Itch" (STARE_BRIEF.md / ITCH_QA.md): the same kit, pipeline, sandboxes and rules.
**"Someone Staring" is in QA / render right now: never touch src/videos/stare or src/sandboxes/st_*, and never pkill chrome.**

## THE CHANNEL UPDATE (tenth use, after "Home Smell", "Foot Six", "Face Glow", "Earworm", "Phantom Buzz", "Name Gone", "Body Alarm", "Contagious Itch", "Someone Staring")
1. **HOOK TEXT (lead-owned, DONE, wired in Chills.tsx exactly like stare): "WHY SONGS / GIVE YOU / CHILLS"** ("CHILLS" yellow), THREE lines,
   `HOOK_SIZE 140`, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), "CHILLS" punches on "chills" 14
   (HOOK_PULSE), gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .345**.
   **Everyone: nothing important under it 0-75**: BEAN's face, his headphones, the raised forearm and the shiver core below **HOOK_CLEAR_Y .37**
   in C1hook. No face, sun or sign behind the letters. Never over BEAN's face. Captions are off 0-50 (CAP_OFF).
2. **LENGTH 27.1 s**, 5 shots, 4 hard cuts (154, 392, 509, 627), a gag on every key word. The pause (466-509) is the only breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; all earlier QA lessons, stare's + itch's included, are binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.** Every arm turn through edge-on uses
  cast.ts **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`.
- **Hand vocabulary:** OPEN, GRIP (the FOLLOW pole, the burger, the music note, the medal, the popper, the clipboard), PRESS (a FLAT palm,
  fingers together, on a chest-height machine button), the HOLD-ON palm (flat, fingers together, at SHOULDER height: THE MEME), CUP (BEAN's
  left hand on his headphone ear cup, beside his head), REST. Nothing else.
- **Nothing lewd or phallic (itch A1 / A2 / A3 are the lessons).**
  - Short, bent arms with SLEEVES or glove cuffs (BEAN's mustard hoodie, Brainy's long white glove cuffs, the crew's waistcoat sleeves, the
    scientist's lab coat). BEAN's ONE bare forearm (the right sleeve pushed up for the goosebumps) is SHORT, bent ~90 deg, held LEVEL at CHEST
    height in front of him. **No long tan arm curves, no "banana" arms:** clamp every IK reach (0.7 x upper arm <= forearm <= 1.0 x upper
    arm). Out of reach -> TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps.**
    BEAN in the scanner: both hands rest on the blanket at his CHEST. The machine's buttons are round PUSH buttons at Brainy's CHEST height.
  - **NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height:** the machine has NO lever, NO handle, NO crank (round push
    buttons only); the FOLLOW pole is gripped at CHEST height with the board above; Brainy's party popper (a short FAT cone) is held at his
    SHOULDERS / above his head and pulled there; the "BEFORE!" sign's pole rises behind the screen frame, above everyone.
  - **No tube-, worm-, larva-like fx.** The shiver = short blunt ZIGZAG ticks; goosebumps = small ROUND bumps (+ tiny shiver ticks), never
    hair-on-skin close-ups; DOPAMINE = round golden sparkle-COINS + 4-point STARS, NEVER drops, tubes or liquid; confetti = round dots + flat
    paper bits, never streamers; the poof = round puffs.
  - **Headphones are WIRELESS: no cords, no cables, no logo.**
  - **No tongue anywhere. No nose-picking.**
- **Eyes stay cute cartoon eyes** (BEAN, Brainy, the crew, the scientist; the monitor's brain is a friendly cartoon brain; nothing realistic).
- **NEVER stage a character directly behind another's hips:** in shot 5 Brainy stands ON the parapet coping BESIDE BEAN (screen-left, 0.78 m
  to the side, his feet at BEAN's hip height but never behind BEAN's body); the crew dance at the room's sides; the scientist stands beside
  the monitor, clear of the bed.
- **Arms never cross faces.** BEAN's ear-cup hand stays BESIDE his head; the goosebump forearm stays below his chin; THE MEME's hold-on palm
  is at shoulder height BESIDE his face (screen-left), never across it; FOLLOW is in his LEFT fist with the board SCREEN-RIGHT.
- **Faces are never cropped** (C1hook, C1arm, C2room, C2bar, C2food, C3scan (BEAN's face under the dome readable), C4party, C5meme (BEAN +
  Brainy), every glide).
- Generic people only. No logos, brands, real people or real app / platform UI (the song screen is a cartoon TV with a chunky bar: no app
  look, no time codes). Spelling exactly as in fx.ts's text list.

## THE FACT (everyone must understand it)
1. **Chills = dopamine:** at the peak emotional moments of music (with chills) dopamine is released in the striatum (nucleus accumbens)
   (Salimpoor, Benovoy, Larcher, Dagher & Zatorre, *Nature Neuroscience* 2011).
2. **Same reward system as food:** the striatal dopamine system is the one involved in rewards like food (same paper, discussion).
3. **THE TWIST:** dopamine release (in the caudate) happened during the ANTICIPATION, in the seconds BEFORE the peak (same paper). Your brain
   knows the best part is coming and gets excited early.

How we show it:
- **THE ROOFTOP (shots 1 + 5, THE LOOP):** BEAN standing on a cosy city rooftop terrace at golden hour, big round WIRELESS headphones on.
  Frame 0 (= THE DROP of the song): eyes WIDE, mouth a round "o", a SHIVER running through him (zigzags both sides, hair standing up in
  SPIKES), his left hand cupping the ear cup, his right sleeve pushed up and the bare forearm raised level at CHEST height with GOOSEBUMPS.
  **"chills" 14: a shiver ZAP** (judder, the spikes spring). **"Goosebumps" 63: the bumps POP, he stares at his arm, amazed.** **"shivers"
  87: a full-body WOBBLE.** **"the whole thing" 118: the hair POOFS.**
- **THE REWARD ROOM (shot 2, inside his head):** a cheerful round arcade-like room: THE SONG SCREEN (a chunky bar, the playhead, a glowing
  BEST PART marker) between two round eye windows; THE DOPAMINE MACHINE (a friendly slot / vending machine, marquee "DOPAMINE"); BRAINY (a
  cute pink brain character in a gold waistcoat) runs it. **"reward" 193: Brainy pins a gold MEDAL on his OWN chest.** **"best part" 242: the
  playhead hits the BEST PART marker, it blazes.** **"dopamine" 284: JACKPOT: a fountain of golden sparkle-coins.** **"food" 360: Brainy
  holds up a BURGER + a MUSIC NOTE, both glow gold.**
- **THE LAB (shot 3):** BEAN lies in a cute dome scanner, headphones on, eyes closed, blissful; **"scanned" 408: the dome ring lights up**;
  the monitor shows a glowing cartoon brain + a rising graph line; the scientist leans in, fascinated.
- **THE TURN (shot 4, 509):** back in THE REWARD ROOM, **THE DISCO BALL drops + switches on with four stage spots**: violet party dark +
  drifting sparkles + coloured pools. The song replays: the playhead is still FAR from the marker, yet **the JACKPOT pays out EARLY on
  "starts" 568**; **"BEFORE!" 577: a red arrow sign springs up pointing at the gap**; Brainy + two crew beans party early.
- **THE PEAK (shot 5):** "Your brain" 627: back on the rooftop, BEAN listening calmly; BRAINY pops up on the parapet beside him and BOUNCES
  ("knows it's coming" 639-651), **POPS a party popper ON "excited" 681**, **VICTORY DANCE ON "early" 692** while the song is nowhere near the
  drop -> THE MEME "THE SECONDHAND CRINGE" (BEAN, 645-718); FOLLOW 726; Brainy flops + hops down behind the parapet; the sign POOFs, the arm
  rises, the anticipation shiver creeps up = frame 0, where THE REAL DROP finally lands (late).

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("Ever get chills from a song? Goosebumps, shivers, the whole thing."), ONE explanation (a reward:
   dopamine at the best part, the same as food; scientists scanned brains), ONE twist ("Now the weird part": the dopamine starts BEFORE the
   best part), the peak ("Your brain knows it's coming... and gets excited early."), follow.
2. **CAMERA:** 4 hard cuts (154, 392, 509, 627) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **chills 14, Goosebumps 63, shivers 87, whole thing 118-124, That's 154, itself 180, reward 193, best part 235-253, releases 270,
     dopamine 284, same 319, food 360, Scientists 392, scanned 408, brains 429, Now 509, dopamine 554, starts 568, before 577, Your brain
     627, knows it's coming 639-651, excited 681, early 692, Follow 726.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Rooftop "golden" (1, 5 = THE LOOP):** the LOW sun behind BEAN (ROOF_SUN_BEARING 258 / EL 6): warm backlight + rims, long shadows toward
     the lens, blue shade on the fronts, haze over the skyline + motes, the string lights glowing. **THE SUN DISC in frame in C5meme** (low over
     the skyline; never in the watermark corner, never behind the hook letters, never behind a face or FOLLOW; out of C1hook).
   - **THE REWARD ROOM "reward" (154-392, 509-517):** cheerful + warm: the low sun (268 / 7) through the two eye windows (feathered beams), the
     marquee's chasing bulbs, the song screen's glow, gold coin shimmer.
   - **THE LAB "lab" (392-509):** bright + clean: the low sun (255 / 7) through tall windows, long warm floor beams, cool mint shade, the dome's
     teal ring glow.
   - **THE TURN 509 (reward -> party 509-517) with a VISIBLE cause:** THE DISCO BALL drops out of its ceiling hatch + switches on with four
     stage spots (509-517); the room drops to violet-blue party dark with slow drifting sparkle dots + soft coloured spot pools (FEATHERED,
     each colour >= 4 frames, never a strobe). Cause + effect in ONE frame (C4party).
4. **FACES:** one feeling per line. **THE MEME only at 627-725: "THE SECONDHAND CRINGE"** (memeAt): while Brainy parties WAY too early, BEAN
   winces at him: his RIGHT eye (screen-left, nearer Brainy) squeezed SHUT (a "^" crease), the other a tight squint, a wide clenched-teeth
   GRIMACE (flat teeth, corners pulled DOWN-and-out, no smile), brows pinched UP in the middle, shoulders hunched to his ears, his head tilted +
   leaning AWAY from Brainy, ONE flat "hold on" palm raised toward Brainy at shoulder height. NOT a lean-in stare-down (stare), NOT half-lidded
   (itch's slow clap), NOT a forced grin + twitch (float), NOT a side-eye (six), NOT the nope (pulse), NOT a jaw drop, NOT a wink.

## Lessons (binding; STARE_BRIEF / ITCH_QA A1-A4 / B + alarm + name QA included)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: BEAN's ear cup + the raised forearm (0-154), the wobble + the poof
  (85-130), the head turn + THE CRINGE's hold-on palm (630-726), FOLLOW in the left fist (726-776), the arm rise back (776-814); Brainy's
  press, medal pin, cheer, burger + note, party dance, the bounce + popper + the victory dance + the tired flop; the crew's dance; the
  scientist's clipboard + note; BEAN lying (hands on the blanket at his chest).
- **No 1-frame pops / flips.** Pop-ins scale from 0 (the medal, the glow sparkles, "BEFORE!", FOLLOW, the coins). The POOF (768-776) shrinks
  the WHOLE sign + pole uniformly. Brainy hops down behind the parapet smoothly (gone 762-780). The disco ball lowers + eases on.
- **Hands sit ON their contact points:** the machine button (`machineButtonAt`), the ear cup (cast's own head), Brainy's props
  (`brainyHandAt`), the FOLLOW pole. The gripping hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size, strong contrast; labels SETTLED on their key word (no scaling / motion ON the word frame):** every label
  >= 6 % of the frame height: "BEST PART" 235-253 (C2bar), "DOPAMINE" 284 (C2bar) + C4party, "BEFORE!" 577 (C4party, beforeAt settles it from
  576), FOLLOW 726+. No partial words on holds.
- **Frame 0 is a scroll-stopper.** BEAN big, centred, FULLY in frame, face below the hook, wireless headphones on, eyes wide, mouth an "o", the
  visible shiver (zigzags + hair spikes), the goosebump forearm at chest height. Motion from frame 1 (shiver shimmer, a tiny tremble, breathing).
- **Labels and signs appear only after the camera LANDS**, never over a face, never cut by a frame edge. Signs have poles.
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for rooftop shots 1/5,
  `inWatermarkBrain` for 2/4, `inWatermarkLab` for 3). No sun, spot pool, sparkle, confetti, coin, label or prop there (the confetti burst
  in C5meme must stay out of it: fx + the cam pass).
- **Lighting rules:** no hard light-shaft lines (all beams + spot pools FEATHERED); no floating box sets (the rooftop reaches the skyline +
  hills; THE REWARD ROOM + THE LAB are closed rooms whose windows show a world); every set has a VISIBLE light source (**the sun disc in
  C5meme**, the string lights; the eye-window sun, the marquee bulbs, THE DISCO BALL + spots; the lab windows' sun).
- **No dark disc / halo round heads. No haze veil over a face, a label or a sign.**
- **Long holds need secondary life:** breathing, the shiver shimmer, the playhead creep, the marquee chase, the coin stream, the scan sweep,
  BEAN's head-bob in the scanner, the string-light sway, motes.
- **THE LOOP is seamless (813 -> 0).** 814 = 8 x 101.75 EXACTLY (CYC_P 101.75; BEAT_P 25.4375 = 70.76 BPM): periodic motion uses `cyc(f)` /
  `cycSin(f)` / `beatPh(f)` or is still at 0 and 814. `pair()` is never used in frame 0. Brainy is OUT of C1hook (hopped down by 780).

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/chills/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  Repeats suffixed: `a2` (190) `a3` (250), `the2..6`, `song2` (253), `part2` (528) `part3` (597), `dopamine2` (554), `best2` (590), `your2`
  (627), `brain2` (632), `weird2`; contractions without apostrophes (`thats`, `its`, `peoples`, `feelgood`). "facts." ends at frame 779.
- **Timeline + contracts: src/videos/chills/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points, CH_PAL (+ ST_PAL
  alias + the compat palettes the copied kits import), CAMS / KICKS / dofAt.
- **world.ts / Chills.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` switch overlays off for stills; `dbg` camera.
- **glyph.ts (lead):** `drawShiver`, `drawBumps`, `drawCoin`, `drawSparkle`, `drawNote`, `drawPlate`, `drawArrowSign`, `drawTicks`,
  `drawConfetti`, `drawPoof`.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is a rough
  standing card (no headphones, no spikes); BEAN lying, Brainy, the crew and the scientist are labelled placeholder beans; body / props draw
  grey labelled boxes. The first-pass cameras are rough: frame against the CONTRACT points.
- **References (READ-ONLY):** the stare FINAL modules (src/videos/stare: sets_plaza / sets_brain / sets_lab / sets_stkit / sets_sttex /
  sets_sttown, lightfx_place / lightfx_stkit, body + body_stkit / body_start, props, cast + cast_st_bean / cast_st_beanplan / cast_st_kit /
  cast_st_chars, fx) and the itch FINAL modules (src/videos/itch: Brainy, the standing bean, the FOLLOW loop) are the closest finished
  models: copy what you reuse INTO your sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| ROOF (golden hour) | (0,0,0) | 1, 5 | wooden decking; **BEAN** standing at BEAN_L (0,0,0) facing +z, head ~BEAN_HEAD (0,1.32,.02); **PARAPET** z PARAPET_Z -.85, PARAPET_H .95, PARAPET_T .32, x -4.5..4.5 (stone coping); **BRAINY** on the coping at BRAINY_ROOF (-.78,.95,-.85) (shot 5); string-light posts ROOF_POSTS (±2.3,0,-.55) ROOF_POST_H 2.3; planters ROOF_PLANTERS; skyline from CITY_Z0 -9; sun 258 / 6 |
| BRAIN (THE REWARD ROOM) | (1000,0,0) | 2, 4 | x BR_X0 -2.6..BR_X1 2.6, z BR_BACK_Z -2..BR_FRONT_Z 4, ceiling BR_CEIL 3.3; **EYE WINDOWS** EYE_WIN_C (±1.62,2.45,-2) d EYE_WIN_D .7; **SONG SCREEN** SCREEN_C (0,2.35,-1.92) SCREEN_W 1.5 x SCREEN_H .8, BAR_INSET .14, **BEST_POS .72**; **MACHINE** MACHINE_C (.55,0,-1.5) .9 x .62 x 1.85, MARQUEE_C (.55,1.68,-1.18) .86 x .28, REELS_C (.55,1.3,-1.18), **BUTTONS** MACHINE_BTN_C (.32,.8,-1.12) r .06 (+.14 / +.28 in x), PAYOUT_C (.6,.72,-1.17), TRAY_C (.6,.55,-1), COIN_PILE_C (.75,0,-.72); **BRAINY** BRAINY_L (-.3,0,-.95) BRAINY_SC .75; **DISCO** DISCO_UP (0,3.35,.4) -> DISCO_C (0,2.75,.4) r .22; STAGE_SPOTS 4 on the ceiling rim; **CREW** CREW_L (-1.75,0,-.6) / (1.85,0,-.45) CREW_SC .62; **"BEFORE!"** BEFORE_C (-.62,1.78,-1.75) .62 x .26; sun 268 / 7 |
| LAB | (2000,0,0) | 3 | x LAB_X0 -3..LAB_X1 3, z LAB_BACK_Z -2.4..LAB_FRONT_Z 4.5, ceiling LAB_CEIL 3.4; **WINDOWS** LAB_WIN_C (±2.3,1.95,-2.4) .9 x 2; **BED** BED_C (.15,0,-1.15) BED_L 1.9 x BED_W .72, top BED_Y .66; **DOME** DOME_C (.98,.98,-1.15) r .46; **BEAN lying** head BEAN_LIE_HEAD (.92,.86,-1.02); **MONITOR** MONITOR_C (-1.2,1.55,-1.7) .95 x .62 yaw .35; **SCIENTIST** SCI_L (-1.8,0,-.95) SCI_SC .95; sun 255 / 7 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-154 | roof / golden | **C1hook STILL 0-44** -> push -> **C1arm STILL 60-154** | THE HOOK: frame 0 = the drop: eyes wide, "o", the shiver + hair spikes, ear cup, goosebump forearm at chest; **shiver ZAP ON "chills" 14**; **bumps POP ON "Goosebumps" 63** (he stares at his arm); **WOBBLE ON "shivers" 87**; **hair POOF ON "whole" 118**, delighted grin -> HARD CUT |
| 2 | 154-392 | brain / reward | **C2room STILL 154-212** -> glide -> **C2bar STILL 230-300** -> glide -> **C2food STILL 318-392** | "That's" 154: THE REWARD ROOM; Brainy presses the buttons (158-178); **the MEDAL settled ON "reward" 193**; C2bar: the playhead runs, **hits BEST PART ON "part" 242** (blazes, held through "song" 253); reels spin 262-282, **JACKPOT ON "dopamine" 284** (KICK), coins pour; Brainy cheers; C2food: **burger + note glow settled ON "food" 360** -> HARD CUT |
| 3 | 392-509 | lab / lab | **C3scan STILL 392-509** | "Scientists" 392: BEAN on the scanner bed slides under the dome (392-402); **the ring LIGHTS settled ON "scanned" 408**; the monitor: glowing brain + graph 410-470; the scientist leans in ("brains" 429); THE PAUSE 466-509: head-bob, nods, notes -> HARD CUT |
| 4 | 509-627 | brain / reward -> **party 509-517** | **C4party STILL 509-627** | **"Now" 509: THE TURN: the disco ball drops + switches on**, violet party dark + sparkles + spot pools; the screen replays, the playhead far from the marker; reels spin 546-566, **EARLY JACKPOT ON "starts" 568**; **"BEFORE!" settled ON 577**; Brainy + the crew party early -> HARD CUT |
| 5 | 627-814 | roof / golden | **C5meme STILL 627-760** -> glide 760-790 -> **C1hook STILL 790-814** | "Your brain" 627: BEAN calm, listening; Brainy on the parapet BOUNCES (636-664), raises the popper (666-678), **POPS it ON "excited" 681** (confetti, KICK), **VICTORY DANCE ON "early" 692**; **THE SECONDHAND CRINGE 645-718**; **FOLLOW 726** (LEFT fist, board screen-right), grin; Brainy flops (740-762) + hops down (762-780); POOF 768-776; ear cup 776-788; arm rises 782-798; the anticipation shiver 792-814 = frame 0 (THE LOOP) |

## Beat list (frame per key word; story.ts BEAT / WF)
ever 0, get 8, **chills 14**, from 23, a 28, song 31, **goosebumps 63**, **shivers 87**, the 114, **whole 118**, **thing 124**, **thats 154**,
your 161, brain 165, giving 173, **itself 180**, a2 190, **reward 193**, at 227, the2 232, **best 235**, **part 242**, of 248, a3 250,
**song2 253**, it 265, **releases 270**, **dopamine 284**, the3 313, **same 319**, feelgood 329, chemical 342, as 356, **food 360**,
**scientists 392**, **scanned 408**, peoples 418, **brains 429**, while 440, they 445, listened 451, (pause 466-509), **now 509**, the4 515,
weird 519, part2 528, the5 549, **dopamine2 554**, **starts 568**, **before 577**, the6 586, best2 590, part3 597, **your2 627**,
brain2 632, **knows 639**, its 647, **coming 651**, and 669, gets 675, **excited 681**, **early 692**, **follow 726**, for 737, more 742,
weird2 750, body 757, **facts 764** (ends 779).

## Key reads (at phone size; check in the named cameras)
- **C1hook (0-44, 790-814):** BEAN big + centred + FULLY in frame (head to sneakers), face + headphones + forearm + shiver core BELOW .37 under
  a THREE-line hook; Brainy out of frame; the sun out.
- **C1arm (60-154):** his face + the raised forearm big (the goosebumps readable at phone size), the headphones, room for the wobble + poof.
- **C2room (154-212):** the screen + the machine + Brainy whole + the medal readable ON 193.
- **C2bar (230-300):** "BEST PART" >= 6 % + the playhead ON 242; "DOPAMINE" >= 6 % + the chute + the coin fountain ON 284; Brainy's head.
- **C2food (318-392):** Brainy waist-up, the burger + the note both whole, glowing ON 360.
- **C3scan (392-509):** BEAN's face under the dome (readable, headphones on, eyes closed) + the dome ring + the monitor (brain + graph) + the
  scientist's whole head.
- **C4party (509-627):** the disco ball + the screen (the playhead SHORT of the marker) + "BEFORE!" >= 6 % + the machine paying out + Brainy +
  the crew: cause + effect in ONE frame ON 509; the gap readable ON 577.
- **C5meme (627-760):** BEAN (waist-up, face big) + Brainy whole on the parapet (faces never overlapping) + the confetti (out of the watermark
  corner) + the sun disc; FOLLOW screen-right of BEAN's head.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, FPS, MIX_SAMPLES, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, shotAt, inRoof / inBrain / inLab / inHook (+ compat inPlaza
  / inPark / inStop), layersAt, HOOK_* consts, CAP_OFF, PAUSE, BEAT, LOOP_N / CYC_P / BEAT_P / BPM, cyc / cycSin / beatPh / beatIdx / pair /
  keys / wob / spring / grow / popAt / slamAt / stampAt / settleAt / hash2 / along3 / polyLen3.
  - **chillAt(t)** {level, shiver, zap, bumps, spikes, wobble}: BEAN's SHIVER meter (the zigzags, the goosebumps, the hair spikes, the zap
    judder, the wobble; 0.9 / bumps .75 / spikes .8 at 0 == 814).
  - **songAt(id, t)** {pos, best, hit, drop, gap}: the SONG PROGRESS (the playhead on the song screen 2 + 4; BEST_POS .72; the drop ON 242 in 2
    and ON 0 = THE LOOP; shot 4 always short of the marker; audio builds the score off it).
  - **hookAt** {arm, ear, look, wide, oh, poof}; **jackpotAt** {lights, spin, stars, burst, pay, pile} (JACKPOT 284 / 568); **brainyAt**
    {press, medal, proud, watch, cheer, hold, glow, early, jump, hop, raise, pop, dance, tired, gone}; **scanAt** {slide, on, sweep, graph,
    brain, bob}; **sciAt** {look, lean, nod, note}; **partyAt** {drop, on, spin, dance, crew}; **beforeAt** {sign, wig}; **memeAt** {look,
    cringe, lids, grimace, hunch, palm, lean, back}; **endAt** {sign, grin, poof, ear, arm, chill}.
  - Anchors: **beanSoles**, **beanLieHead**, **brainySoles** (2 / 4 / 5), **crewSoles(i)**, **sciSoles**.
  - Every BEAN_L / BEAN_HEAD / PARAPET_* / BRAINY_ROOF / ROOF_* / CITY_Z0 / BR_* / EYE_WIN_* / SCREEN_* / BAR_INSET / BEST_POS / MACHINE_* /
    MARQUEE_* / REELS_C / PAYOUT_C / TRAY_C / COIN_PILE_C / BRAINY_L / BRAINY_SC / DISCO_* / STAGE_SPOTS / CREW_* / BEFORE_* / LAB_* / BED_* /
    DOME_* / BEAN_LIE_HEAD / MONITOR_* / SCI_* / *_SUN_* constant. The BEAN body consts, **CH_PAL** (ST_PAL = alias, + compat palettes),
    camAt / dofAt / CAMS / RIDE / KICKS ([14, .0008], [87, .001], [284, .0014], [509, .0008], [681, .001]).
- **glyph.ts (lead):** drawShiver, drawBumps, drawCoin, drawSparkle, drawNote, drawPlate, drawArrowSign, drawTicks, drawConfetti, drawPoof.
  **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets. **sets_layout.ts (a):** ROOFD, BRAIND, LABD, worldSun, rigAt, inWatermarkOf, inWatermark (1/5), inWatermarkBrain
  (2/4), inWatermarkLab (3). **sets_roof.ts (a):** RoofShell. **sets_brain.ts (a):** BrainShell. **sets_lab.ts (a):** LabShell.
- **looks.ts (a):** LOOKS (golden, reward, lab, party), LookDef, SunKey ("roof" | "brain" | "lab"), sunKeyOf. **lightfx.ts (a):** LightFx, fkAt,
  FK {haze, halo, rim, motes, bulbs, beams, practicals, screen, disco}. **lightfx_place.ts (a):** RoofFx, BrainFx, LabFx.
- **body.ts (b):** Body, **screenBodyAt** {C, barL, barR, head, best, label + songAt}, **machineButtonAt(id, t, i)**, **machineBodyAt**
  {marquee, reels, chute, tray, pile + jackpotAt}, **discoAt** {C, r, spots + partyAt}, **beforeBodyAt** {C, tip + beforeAt}, **scannerAt**
  {dome, bedTop, monitor + scanAt}.
- **props.ts (b):** Props (rooftop + reward room + lab dressing).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who, safeTurn(A, dir, keepIndex), headAt, noseAt, eyesAt, mouthAt, handAt(id, t, "R"|"L"),
  **neckAt**, **forearmAt** {C, dir}, **shiverPts**, headScr, **signAt**. **cast_ch_chars.ts (c):** chChars, chCharHead, **brainyHandAt**,
  **foodAt** {burger, note}, **medalAt**, **popperAt**.
- **fx.ts (c):** fxAt (the shiver, the goosebumps, the poof lines, the jackpot coins + stars, the coin stream, the press ticks, the medal +
  food sparkles, the confetti, the sign poof). Its header holds the exhaustive text list: "WHY SONGS / GIVE YOU / CHILLS", "DOPAMINE", "BEST
  PART", "BEFORE!", "FOLLOW", the captions. No other text.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| golden | 1, 5 | the rooftop at golden hour: low sun 258 / 6 behind BEAN, the SUN DISC in C5meme over the skyline, warm rims + backlight, long shadows toward the lens, blue shade on the fronts, haze + motes, the string lights; == the hook (THE LOOP) |
| reward | 2, 4 to 509 | THE REWARD ROOM cheerful + warm: low sun 268 / 7 through the eye windows, the marquee's chasing bulbs, the screen glow, gold coin shimmer, soft plum shade |
| lab | 3 | bright + clean: low sun 255 / 7 through the tall windows, long warm floor beams, cool mint shade, the dome's teal ring |
| party | 4 from 509-517 | THE TURN: violet-blue party dark, THE DISCO BALL's drifting sparkle dots + four feathered coloured spot pools; the screen, "BEFORE!", the coins + faces readable |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/ch_<name>/videos/chills/` (with videos/bridge and videos/common; entry
`src/sandboxes/ch_<name>/index.tsx`). The merge base is **/home/user/lookmatch/chills_base**. (The old chili ch_* sandboxes were moved to
/home/user/lookmatch/old_sandboxes_chili.)
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_ch*` / `lightfx_ch*`, `body_ch*` / `props_ch*` / `ov_*`,
  `cast_ch*` / `fx_ch*`).
- Do NOT edit story.ts, world.ts, Chills.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/chills, src/videos/stare, src/videos/itch or any other short (copy what you reuse INTO your sandbox), any other
  sandbox (**never src/sandboxes/st_***), or src/Root.tsx. **Never pkill chrome** (stare is rendering).
- **Keep CPU use modest (three builders share the machine, stare's render too): few stills, scale 0.4, one render at a time.** Disk is
  tight: delete your stills + any `remotion-webpack-bundle-*` you created in /home/user/remotion-tmp.

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | ch_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_roof**, **sets_brain**, **sets_lab** (placeholders), sets_ph, sets_kit, ... + new sets_ch*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_ch*) |
| b INTERIOR / PROPS + overlays | ch_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_ch* / props_ch*), `ov_*.tsx` |
| c CAST + FX | ch_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_ch_chars** (placeholder) + new cast_ch*), `fx.ts`, `fx_*.ts` (+ new fx_ch*) |
| lead | (src/videos/chills) | `story.ts`, `world.ts`, `Chills.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### a. SETS + LOOKS (sandbox ch_sets)
The sets_roof / sets_brain / sets_lab / sets_layout / lightfx / lightfx_place headers are the spec.
- **THE ROOFTOP:** a cosy cartoon city rooftop terrace reaching the horizon: wooden decking, the red-brick parapet + cream coping (Brainy
  stands on it), string-light posts + swagged bulbs, terracotta planters with lavender, neighbouring roofs, chimneys, a water tower, a peach /
  lilac skyline with warm windows (no signs, no text), hazy hills under the low sun. Keep the sky open low over the skyline in C5meme (the
  sun disc) and only soft sky under the hook band in C1hook.
- **THE REWARD ROOM:** a round cheerful room inside his skull (soft, cute, never anatomical): plum + gold quilted walls, brass trim, a domed
  ribbed ceiling with the disco hatch, a teal + gold floor, TWO round EYE WINDOWS high on the back wall with the golden sky + the low sun.
- **THE LAB:** a bright clean lab: mint walls, pale tiles, tall windows with the low sun, white benches.
- **Lightfx:** the golden-hour haze + motes + rims, the SUN DISC halo (C5meme), the string-light glows; the eye-window beams + the marquee
  chase + the screen glow + the BEST PART bloom + the coin shimmer; THE TURN's disco sparkle field + four feathered spot pools + the violet
  drop; the lab's window beams + motes + the dome ring glow + the monitor glow. Never a veil over a face or a label.
- Tune the 4 looks to RULE 3. Check the watermark corner in every camera, including glides.

### b. INTERIOR / PROPS + overlays (sandbox ch_interior)
The body.ts / props.ts headers are the spec.
- **THE SONG SCREEN** (screenBodyAt): the gold-framed cartoon TV, the chunky bar + waveform, the playhead on songAt.pos, the BEST PART star
  pin + label (>= 6 %, blazing with songAt.hit ON 242).
- **THE DOPAMINE MACHINE** (machineBodyAt, machineButtonAt): rounded cherry red + gold, the "DOPAMINE" marquee (>= 6 %) with chasing bulbs,
  the reels (spin -> three gold stars), three round chest-height PUSH buttons (NO lever), the chute, the tray filling, the floor pile.
- **THE DISCO BALL + SPOT CANS** (discoAt), **THE "BEFORE!" ARROW SIGN** (beforeBodyAt, settled ON 577, >= 6 %).
- **THE SCANNER + THE MONITOR** (scannerAt): bed, dome hood + teal ring, the monitor's glowing cartoon brain + graph line (no words).
- **Props:** rooftop, reward-room and lab dressing. No text except fx.ts's list.

### c. CAST + FX (sandbox ch_cast)
The cast.ts / cast_ch_chars.ts / fx.ts headers are the spec.
- **BEAN STANDING** (mustard hoodie, right sleeve pushed up, dark-teal jeans, white sneakers, coral WIRELESS headphones). Frame 0: eyes wide,
  "o", hair SPIKES, left hand on the ear cup, the bare right forearm level at chest; the zap 14; stares at his arm 63; the wobble 87; the
  poof 118; shot 5: calm, turns to Brainy, **THE SECONDHAND CRINGE** (one eye shut, clenched grimace, hunch, lean away, hold-on palm), back to
  the lens, FOLLOW (LEFT fist, board screen-right), grin, POOF, back to frame 0 = THE LOOP. **The placeholder is a rough standing card:
  rebuild.**
- **BEAN LYING IN THE SCANNER** (shot 3): on his back under a lilac blanket, head under the dome turned to the lens, headphones on, eyes
  closed, blissful, hands on the blanket at his chest, a gentle bob.
- **BRAINY** (pink brain head with soft folds, big cute eyes, gold waistcoat, red bow tie, white gloves): press, medal, proud, watch, cheer,
  burger + note (glow), party; shot 5 the bounce, the popper, the victory dance, the flop, the hop down.
- **THE CREW** (two tiny worker beans, gold waistcoats): dancing at the sides in shot 4. **THE SCIENTIST** (lab coat, glasses, black bun):
  clipboard at her chest, looks, leans in, nods, notes.
- **FX:** the shiver, the goosebumps, the poof lines, the jackpot coins + stars + stream, the press ticks, the medal + food sparkles, the
  confetti, the sign poof. Never over eyes, never in the hook band 0-75 above .37, never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN FULLY in frame (head to sneakers) AND his face below .37 under a THREE-line hook: little vertical room (the first pass has
  his hair tips at ~.37).
- **C1arm:** the push 44-60 must land before "Goosebumps" 63; the forearm bumps readable.
- **C2bar:** the screen ("BEST PART") above the machine ("DOPAMINE") in one 9:16 frame, both >= 6 %.
- **C4party:** the ball + the screen + "BEFORE!" + the machine + three dancers in ONE frame; the gap between playhead and marker must read.
- **C5meme:** Brainy on the parapet beside BEAN without his face overlapping BEAN's; the confetti (out of the watermark corner); FOLLOW
  screen-right; the 760-790 loop glide; CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/chills-short/audio/mix.wav, muxed by out/runchills.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/stare-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/chills-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real crowd / applause / casino recordings, no human voice for the
  cheers (a synthesized chord stab), no OS / app notification sound, no recognisable melody of any real song, jingle, slot-machine tune or
  ad, no famous "drop" or ringtone**. ORIGINAL score + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 814, DUR 27.1333 s, N = 1302400 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1302400` and `abs(DUR - 814/30) < 1e-6`
  - **CUTS = [0, 154, 392, 509, 627, 814]**; cues keyed off this brief, story.ts BEAT / chillAt / songAt / hookAt / jackpotAt / brainyAt /
    scanAt / sciAt / partyAt / beforeAt / memeAt / endAt, and the beat grid below. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (26.11 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in it
  ("listened." ends 466, "Now" 509).

**Output and checks:**
- Write **mix.wav: exactly 1302400 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1302400).

**THE SONG (the score IS the story): an ORIGINAL emotional building song** at **70.76 BPM** (story BPM; BEAT_P 25.4375 frames; **exactly 32
beats per 814-frame loop: beat b at b x 40700 samples**, so the loop is sample-exact; frame 0 = a downbeat = THE DROP). Instruments: warm
felt piano, a lush string section (synth strings with slow attack), a soft synth pad, a sub bass, a light kit (soft kick, brushed snare,
shaker) that only enters at the drops. The progression should feel like a real anthem build (e.g. a vi-IV-I-V shape in a bright key,
ORIGINAL melody): verse -> lift -> a rising riser + snare roll -> **THE DROP: full strings + piano octaves + pad bloom + sub + a big cymbal
swell + a soft "whoosh-shimmer"** (the chills moment). Follow **songAt.pos**: the song "is" where the playhead is.
- **Shot 1 (0-154):** frame 0 = THE DROP landing (the loop landing): the full arrangement, then it settles into the post-drop groove under the
  voice. ON "chills" 14 a shiver zing on top.
- **Shot 2 (154-392):** the same song heard "from inside his head" (a touch filtered, roomier), building from 154 toward **THE DROP ON "part"
  242** (riser + snare roll 220-242; the drop lands ON 242 and stays big but ducked through "of a song" 248-264); the jackpot section rides on
  it; 318-392 a warm, satisfied post-drop groove.
- **Shot 3 (392-509):** the lab: the song heard through the scanner's headphones (softer, hi-passed, lo-fi) under a clean room tone; it keeps
  building gently through the pause 466-509 (no drop).
- **Shot 4 (509-627):** THE TURN: the song REPLAYS from earlier (a quieter verse; the playhead is far from the marker) with a party-disco
  colour (four-on-the-floor soft kick, a funky muted-guitar synth, filtered), **but the reward fires EARLY: the jackpot ON 568 while the song is
  still building** (no drop in shot 4!).
- **Shot 5 (627-814):** the song builds (a long riser, a pre-drop string climb) while Brainy parties EARLY: the popper 681 + the dance land
  on a build that has NOT dropped (comic tension); 726-760 FOLLOW over the build; **760-814 the final riser + snare roll building INTO frame
  0's DROP (THE LOOP): the real drop lands late, on the loop.**

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit: peak in the first 40 ms: a tight low kick +
a big string + piano octave stab (THE DROP's downbeat) + a bright glassy SHIVER ZING (a fast rising icy chirp with a tremolo shimmer). It is
ALSO the loop landing: 760-813 builds into it.

**THE AMBIENCE (stem_amb):** the rooftop at golden hour (1, 5): soft city air, faint distant traffic hum (a filtered wash), distant swifts
(synth chirps), a soft breeze on the string lights (tiny glassy tinks now and then; loop-safe at 0 / 814). THE REWARD ROOM (2, 4): a warm
small-room hum + the machine's soft electric idle hum + a faint marquee bulb-chase tick; from 509 a soft party room tone. THE LAB (3): a clean
airy room tone + the scanner's soft HUM (a low smooth sine-chord hum with a slow wobble, louder from 408: scanAt.on).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- ever get chills from a song, goosebumps, shivers, the whole thing
- that's your brain giving itself a reward, at the best part of a song it releases dopamine, the same feel-good chemical as food
- scientists scanned people's brains while they listened
- now the weird part, the dopamine starts before the best part, your brain knows it's coming and gets excited early, follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (the song may continue across 154 / 392 / 509 / 627 with a timbre
switch, on the beat grid). **THE LOOP:** the last 0.3 s flows into frame 0's sound (the snare roll lands on the drop); no hard tail, no fade to
silence.

| frame | cue |
|---|---|
| **0-44** | **THE HIT on frame 0 (THE DROP)** + rooftop ambience + the post-drop song + a continuous icy SHIVER shimmer (level = chillAt.shiver); **"chills" 14: a SHIVER ZING (a fast rising glassy chirp + a tremolo shimmer burst) + a tiny judder rattle** |
| 44-62 | the push-in (a soft rising whoosh) |
| **63-153** | **"Goosebumps" 63: GOOSEBUMP POPS (a quick cascade of 8-12 tiny soft bubbly "plip" pops, rising in pitch)**; **"shivers" 87: a full-body WOBBLE (a "brrr" tremolo shiver: a fast amplitude-wobbled glassy chord + a springy boing, two-way, damped)**; **"the whole thing" 118: the HAIR POOF (a soft "fwump" + a sparkly upward glissando)**; 140-153 a short riser into the cut |
| **154-229** | HARD CUT inside: the room hum, the song filtered "from inside"; **the BUTTON PRESSES (158-178: three soft arcade "boop" buttons, gold / mint / pink pitches)**; **"reward" 193: the MEDAL (a bright metallic "ting" + a tiny 3-note fanfare)**; the glide 212-230 (a soft whoosh) |
| **230-299** | the playhead runs: the song BUILDS (riser + snare roll 220-242); **"part" 242: THE DROP (full strings + piano + pad + sub + cymbal swell) + the BEST PART marker "shing" (a gold sparkle chime)**; held, ducked under "of a song"; **262-282 the REELS SPIN (a fast ratcheting synth tick that slows)** -> 279-282 three reel "clunk-clunk-clunk" stops (each with a ding) -> **284 THE JACKPOT: a bright arcade "DING-DING-DING" + a COIN CASCADE (a shower of synthesized metallic coin clinks, 60-80 grains, 284-330, thinning out) + a low boom (KICK)**; **Brainy's CHEER 286-308 (a synth "yay" chord stab, NOT voices)** |
| **300-391** | the glide 300-318 (soft whoosh); the coin trickle tails off; **"same" 319: the burger + note lift (a cartoon "ta-da" pluck)**; **"food" 360: the GOLD GLOW (a warm rising shimmer + two harmonised "ding"s, one per item)**; 375-391 a riser into the cut |
| **392-465** | HARD CUT the lab: the room tone; the song through headphones (lo-fi, hi-passed); **the bed slides (392-402: a soft motorised glide hum)**; **"scanned" 408: the SCANNER SWITCH-ON (a soft "fwoom" + the scanner HUM fading up) + a gentle scan sweep (a slow filtered whoosh back and forth)**; the monitor graph beeps softly (a gentle rising "bip" every 2 beats from 410) |
| 466-508 | THE PAUSE: the scanner hum, the song building softly in the headphones, the scientist's pen scribble (soft filtered noise strokes), the nods (tiny "hm" synth blips, NOT voices); the bed thins; a riser into 509 |
| **509-576** | HARD CUT: **"Now" 509: THE TURN: THE DISCO BALL drop (a descending mechanical "whirr" 509-515) + the SWITCH-ON (a big "ka-chunk" + a shimmering disco sparkle swell 511-517) + the spots clicking on (four soft "tok"s)**; the song switches to the party-disco replay (four-on-the-floor, filtered, the build early in the song); **546-566 the REELS SPIN** -> **568 THE EARLY JACKPOT (the same DING-DING-DING + COIN CASCADE as 284) WHILE the song is still building (no drop!)** |
| **577-626** | **"before" 577: the "BEFORE!" sign SPRING-UP (a "boing" + a sharp sting, settled 576)**; the crew + Brainy partying (party whoops = synth "woo" stabs, NOT voices, on the off-beats); 610-626 a riser into the cut |
| **627-680** | HARD CUT the rooftop: ambience back, the song mid-build (piano + strings, no drums yet) under the voice; Brainy's BOUNCES 636-664 (little springy "boing"s on each hop, pitched up); the popper raise (666-678: a tiny rising tension squeak) |
| **681-725** | **"excited" 681: THE PARTY POPPER (a sharp "POP!" crack + a paper-confetti flutter swish + a tiny kazoo-ish party-horn blat, synth) + KICK**; **"early" 692: the VICTORY DANCE (a cheesy cartoon dance riff: a funky synth bass + clap stabs, comic, over the build that has NOT dropped)**; **THE CRINGE 645-718: a deflating "wah-wah" muted-trumpet-ish synth slide at ~700 (comic, falling) + an awkward little "boop"** |
| **726-767** | **"follow" 726: a bright proud sting + the sign "bloop"**; Brainy's flop (740-762: a deflating whistle) + the hop down (762-780: a falling slide + a soft thud) |
| **768-813** | **the POOF (768-776: two soft "pff" puffs)**; the glide back 760-790 (soft whoosh); **THE BUILD INTO THE DROP 760-813: the final riser + a snare roll + a rising string swell + the shiver shimmer fading up (chillAt), landing ON frame 0's HIT = THE DROP (THE LOOP)** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (154, 392, 509, 627).
- **THE PAUSE (466-509):** THE LAB keeps moving (the scan sweep, the graph, BEAN's head-bob, the scientist's notes); HARD CUT ON 509.
- **THE LOOP 813 -> 0:** every module draws as a function of the global frame (hookAt / endAt / chillAt). Frame 813 + 1 == frame 0.
  Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 101.75 frames; 32 beats of BEAT_P 25.4375).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces and labels stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or the sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache plate / sign /
  glyph textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.ch.json 2>&1 | grep "sandboxes/ch_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4; never pkill chrome):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/ch_<name>/index.tsx COMP=ChillsShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/chills/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it).
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need (and the bundle dirs you created in /home/user/remotion-tmp: the disk is tight).
- **Check frames:**
  - hook + arm: 0, 1, 8, 14, 16, 30, 44, 52, 60, 63, 66, 75, 87, 90, 96, 105, 114, 118, 124, 140, 153
  - reward room: 154, 160, 170, 180, 190, 193, 205, 212, 221, 230, 235, 242, 253, 262, 275, 282, 284, 290, 300, 309, 318, 330, 345, 360, 375, 391
  - lab: 392, 396, 402, 408, 418, 429, 440, 451, 466, 480, 495, 508
  - turn: 509, 511, 513, 515, 517, 528, 546, 560, 568, 572, 576, 577, 590, 610, 626
  - meme + follow + loop: 627, 632, 639, 645, 651, 660, 670, 678, 681, 686, 692, 700, 710, 718, 726, 730, 745, 760, 768, 772, 776, 782,
    790, 798, 806, 813 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
