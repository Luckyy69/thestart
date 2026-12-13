# "Earworm" (A SONG STUCK IN YOUR HEAD = A TINY PIECE ON REPEAT; CHEWING GUM BLOCKS IT): build brief (shared by all agents)

Comp **EarwormShort** (src/videos/earworm, Earworm.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 743 frames =
24.77 s**, mix **exactly 1188800 samples @ 48 kHz**. Voice /home/user/earworm-short/voice/{voice.wav, words.json} (23.74 s, 61 words, the
0.8 s pause already in it before "Now"; IGNORE the *_raw files). Output /home/user/earworm-short/earworm_2k.mp4 via **out/runearworm.sh**
(chunks out/chunks_earworm, seams on the cuts 0 / 103 / 330 / 444 / 593 / 743).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.**

## THE CHANNEL UPDATE (fourth use, after "Home Smell", "Foot Six", "Face Glow")
1. **HOOK TEXT (lead-owned, DONE, wired in Earworm.tsx exactly like glow): "SONG STUCK / IN YOUR / HEAD?"** ("HEAD?" yellow), THREE lines,
   `HOOK_SIZE 140`, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (a punch-in scale, never a fade-in), "HEAD?" punches on 32, gone by
   **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .345**.
   **Everyone: nothing important under it 0-75**: BEAN's hair top AND the top of the note ring below **HOOK_CLEAR_Y .37** in C1hook. No face,
   note, sun disc, bright window edge or pantry bulb behind the letters. Never over BEAN's face. Captions are off 0-42 (CAP_OFF).
2. **LENGTH 24.8 s**, 5 shots, 4 hard cuts, a gag on every key word. The pause (297-352) is the only breath (and the earworm does NOT pause:
   it keeps looping, that is the joke).
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; the six + glow QA lessons are binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.**
- **THE ONE POINT ("Try this", 56-90, hookAt.point):** BEAN's RIGHT hand, a clear INDEX aimed at the LENS on a DIAGONAL, the THUMB visible,
  the other three fingers CURLED. Never straight up, never edge-on. No other point anywhere.
- Every other hand is OPEN (palms on his temples, awe palms, the shrug), a GRIP (the pantry knob, the gum pack, the REPEAT cap rim, the
  mic, the FOLLOW pole) or a FIST. Blend poses PER JOINT, all four fingers together. safeTurn whenever a hand passes edge-on.
- **Nothing lewd or phallic.**
  - **No long rounded skin-coloured shapes at hip level; no hands at the crotch or lap.** BEAN's resting hands hang OUT at his sides.
  - The mic stand is THIN chrome with the mic at the singer's CHEST; the horns hang HIGH from the palate; the tonearm is up on the jukebox;
    no rolling pins / cucumbers / bananas in the kitchen.
  - **No stretched forearms:** clamp every IK reach (forearm >= 0.7 x upper arm). Out of reach -> TELL THE LEAD.
  - **No tube-, worm-, tadpole- or sperm-like fx.** The NOTES are classic **♪ / ♫ GLYPHS** (src/videos/earworm/glyph.ts drawNote: thick ink
    edge, gloss), never comets, tails or trails. "Earworm" is NEVER drawn as a worm. The gum is a ROUND blob / ROUND bubble, never a
    stretched string; soap-bubble pops are round droplets.
  - **No nose-picking read:** the gum pellet hops from the shaken pack at CHEST height into his open mouth (no hand at his face).
  - **No tongue gags:** no tongue anywhere (the mouth's floor is a plank STAGE).
- **Arms never tangle across the chest or swing across faces.** Each hand stays on its own side; moves go out through the sides.
- **Faces are never cropped** (the push 85-103, THE MEME, every glide).

## THE FACT (everyone must understand it)
1. An earworm (involuntary musical imagery) is usually a **tiny fragment** of a song (often the chorus) **looping** in your head, not the
   whole song (Williamson et al. 2012; Beaman & Williams 2010). It keeps replaying, like a loop that can't finish.
2. **THE TWIST:** **chewing gum blocks it** (Beaman, Powell & Rapley 2015): your inner voice rehearses the tune with the same speech-motor
   system your mouth uses; chewing keeps it busy. Your mouth **secretly sings along**. "No mouth, no song."

How we show it:
- **THE NOTE RING (notesAt / noteAt):** bold ♪ ♫ notes circling BEAN's head on the beat whenever the earworm is on (frame 0 = the hook).
- **THE BRAIN JUKEBOX (shot 2):** inside his head a jukebox plays only a lit **SLICE** of the record ("tiny piece" 127-137); the tonearm
  jumps back to the slice start every two beats; the **REPEAT** button sinks and sticks ("repeat" 179); the worker can't pull it up; the
  marquee bar stalls at **99%** ("finish" 283: it never finishes).
- **THE TURN (352):** BEAN yanks the PANTRY door: golden bulb light floods out; the GUM PACK glows like treasure; shake, pellet, **CHOMP**
  ("gum" 407): the notes flinch and go grey.
- **BACKSTAGE IN HIS MOUTH (shot 4):** a tiny singer croons the jingle on a stage that bounces with every chew; a gum blob drops and
  **gums up the mic** (490 "blocks"); the curtain whips open: caught ("secretly" 538); he tries again: a bubble, pop ("sings" 552).
- **THE MEME (593-652):** the last notes pop like soap bubbles; BEAN blows a pink bubble: POP on "song" 619.

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("Got a song stuck in your head? Try this."), ONE explanation (a tiny piece on repeat), ONE twist (chew
   gum -> the mouth secretly sings along -> "No mouth, no song."), the follow line.
2. **CAMERA:** 4 hard cuts. Travel, LAND, then the key word on a STILL camera:
   - **head 32, tiny piece 127-137, repeat 179, loop 266, finish 283, gum 407, sings 552, No mouth no song 593-619.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Kitchen "sunny":** low late-afternoon sun (bearing 200 / el 6) through the window in the LEFT wall (screen-left): a warm FEATHERED
     strip across BEAN + the floor, long shadows toward screen-right + the lens, blue shade, haze + motes.
   - **Head "head":** the jukebox's warm neon + a hanging bulb + the low sun through his two round EYE WINDOWS in the back wall (backlight),
     violet-blue shade.
   - **THE TURN 352-372 (sunny -> pantry) with a VISIBLE cause:** the pantry door yanked open + its bulb inside; the golden flood across
     BEAN + the floor. Cause + effect in ONE frame (C3turn).
   - **Mouth "stage":** a warm spotlight on a VISIBLE lamp (STAGE_LAMP) + the footlights + the low sun through the parted lips / teeth at the
     back (backlight), deep red-violet shade.
   - **THE LOOP 700-716 (pantry -> sunny):** the pantry door swings shut by itself. All kitchen shots freeze their sun from shot 1 (SUN_FROM).
4. **FACES:** one feeling per line. **THE MEME only at 593-652: "THE SMUG CHEW"** (new; story header + memeAt):
   - Heavy HALF-LIDDED eyes, ONE brow cocked, a slow side-to-side chew (chewAt.side), head tipped back a touch.
   - The leftover grey notes POP LIKE SOAP BUBBLES one by one (POP_F 596-619).
   - ONE big ROUND glossy PINK bubble (600-618) POPS on "song" 619 and snaps back onto his lips; he keeps chewing, unbothered.
   - NOT a wink, NOT a one-eye stare, NOT cross-eyed, NOT a side-eye. Head ~40 % of the frame height (C5meme).

## Lessons (binding)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the temple palms (0-56, 714-743), THE POINT (56-90), the door yank
  (349-358), the gum grab + shake (362-399), the worker's heave (215-247), the singer's grip on the gummed mic (490-593), the FOLLOW sign
  (658-706), the settle back (714-734).
- **No 1-frame pops / flips.** Pop-ins scale from 0 ("99%", the FOLLOW sign). The POOF (700-706) shrinks the WHOLE sign uniformly.
- **Hands sit ON their grip points:** `pantryAt.handle`, `pantryAt.gum`, `repeatAt.grip`, `micAt.head`, the sign pole. The gripping hand
  draws IN FRONT of what it grips. Never offset locally.
- **Gags must READ at phone size, strong contrast:** the notes >= 5 % of the frame height each in C1hook; the SLICE the hottest thing in
  C2record; "REPEAT" >= 6 % ON 179 (C2button); "99%" >= 6 % ON 283 (C2wide); the gum hot pink; the bubble big in C5meme.
- **Frame 0 is a scroll-stopper.** BEAN BIG, centred, WHOLE, below the hook text, ANNOYED, one eye TWITCHING on the beat, both palms on his
  temples (elbows out), the ring of ♪ notes circling his head. Motion from frame 1 (the ring spin, the twitch, breathing: cyc).
- **Labels and signs appear only after the camera LANDS**, >= 6 % of the frame height, never over a face, spelled exactly as in fx.ts's
  text list. Signs have poles.
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermarkOf`). No window glare, sun,
  note, neon or lamp there.
- **Lighting rules:** no hard light-shaft lines (strip, flood, eye-window beams, spot are FEATHERED); no floating box sets (all three
  places closed); every set has a VISIBLE light source.
- **No dark disc / halo round heads. No haze veil over a face, a label or the sign.**
- **The camera never passes through anything** (the pantry door at 352-364 swings TOWARD the lens: keep C3turn clear of its arc).
- **Long holds need secondary life:** the ring, the twitch, the record spin, the speaker pump, the chew, breathing, the stage bounce.
- **THE LOOP is seamless (742 -> 0).** 743 = 6 x 123.83 (EAR_P = one 2-bar jingle pass; BEAT_P 15.48): periodic motion uses `cyc(f)` /
  `cycSin(f)` / `beatPh(f)` or is still at 0 and 743. `pair()` is never used in frame 0.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/earworm/genwords.py). W / WE (s), WF / WEF (frames). Repeats are
  suffixed (`a2/3`, `song2/3`, `stuck2`, `your2/3`, `it2/3`, `the2`, `gum2`, `mouth2`, `no2`, `weird2`). "facts." ends at frame 708.
- **Timeline + contracts: src/videos/earworm/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions (frame ranges in their doc comments),
  the contract points, EW_PAL (+ compat palettes), CAMS / KICKS / dofAt.
- **world.ts / Earworm.tsx (lead):** the glow pipeline. Props `noHook` / `noCaptions` / `noWatermark` switch overlays off for stills.
- **glyph.ts (lead):** `drawNote(g, "♪" | "♫", cx, cy, h, col, {grey, alpha, squash})`: EVERY note in the short uses it.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header. The headers are part of this brief. The
  first-pass cameras are rough: frame your work against the CONTRACT points; the lead's cam pass reframes.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| HOME (the kitchen) | (0,0,0) | 1, 3, 5 | room x -2.2..1.7, z -1.4..4.6, ceiling 2.6; BEAN STANDING at BEAN_L (0,0,0) facing +z (his RIGHT = -x = screen-left); **the WINDOW in the LEFT wall** WIN_C (-2.2,1.45,-.35) 1.1 x 1.0; the COUNTER along the back-left (x -2.2..-.55, h .9, d .6); **THE PANTRY** PANTRY_L (.85,0,-.55) .7 x .5 h 2.1, front z -.3, hinge on its RIGHT edge (PANTRY_HINGE_X 1.2), open angle 1.9 rad, knob PANTRY_HANDLE (.55,1.0,-.27), shelves y .5/1.08/1.6, bulb PANTRY_BULB (.85,1.92,-.55); **THE GUM PACK** GUM_L (.6,1.14,-.36) .12 x .07 x .03; MOUTH_OFF (head-relative); sun 200 / 6 |
| HEAD (the jukebox room) | (1000,0,0) | 2 | x -2.6..2.6, z -2..5, ceiling 3.4 (a skull dome); **EYE WINDOWS** EYE_WIN_C (+-1.4,1.75,-2) d 1.1; **THE JUKEBOX** JUKE_L (0,0,-1.2) 1.2 x .6 h 1.85; **RECORD_C** (0,1.12,-.88) r .27, **the SLICE** SLICE_A0..A1 (-.3..+.3 rad from 12 o'clock, before the spin); TONEARM_L (.36,1.44,-.86); **PROGRESS_C** (0,1.66,-.88) .8 x .15; SPEAKER_C (0,.5,-.88); **THE REPEAT BUTTON** REPEAT_L / REPEAT_C (1.05,.92,-.25) r .2 tilt .6; **THE WORKER** WORKER_L (1.5,0,-.05) WORKER_SC .72; HEAD_BULB (-.9,2.9,.6); sun 270 / 8 |
| MOUTH (backstage) | (2000,0,0) | 4 | x -2.2..2.2, z -1.6..4.4, ceiling (palate) 2.4; the STAGE floor y 0 bounces STAGE_BOUNCE .12 x chewAt.jaw (`stageLift`); upper teeth lower edge TEETH_TOP_Y 1.3, lower teeth top TEETH_BOT_Y .8; LIPS_C (0,1.05,-1.6) 2.6 x 1.0 (the opening at the back); **THE SIDE CURTAIN** x .3..1.5 at z .05; **THE SINGER** SINGER_L (.62,0,-.35) SINGER_SC .6; **THE MIC** MIC_L (.45,0,-.1), head MIC_C (.45,.68,-.1); **HORNS** HORN_IN (-.35,1.95,-.55), HORN_OUT (1.0,1.95,-.55); **THE GUM** GUM_R .2 from GUM_DROP (.1,2.3,-.2) (`gumAt`); STAGE_LAMP (-1.3,2.15,1.3); FOOTLIGHT_Z 1.2; sun 270 / 6 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-103 | home / sunny | **C1hook STILL 0-85** -> push -> **C1push 103** | THE HOOK under the hook text: BEAN annoyed, palms on temples, one eye twitching on the beat, THE NOTE RING circling his head; **"head?" 32: the ring flares + spins ahead, a head judder**; **"Try this" 56-61: THE POINT at the lens** (knowing look), back 82-90; the push into his head 85-103 (the ring spins faster: match cut) |
| 2 | 103-330 | head / head | **C2record STILL 103-150** -> **C2button STILL 172-194** -> glide -> **C2wide STILL 214-330** | HARD CUT (match cut: the spinning ring -> the spinning record) into THE JUKEBOX ROOM; **"tiny piece" 127-137: THE SLICE lights hot yellow, the rest dims**; the needle crawls the slice and jumps back every 2 beats; **"repeat" 179: the REPEAT cap sinks + sticks, "REPEAT" lights**; "brain keeps replaying it" 215-247: THE WORKER heaves on the cap, tumbles 247; **"loop" 266: the needle jump ON the word, the notes circle back into the speaker**; **"finish" 283: the bar stalls at "99%" + flashes red (2 Hz)**; the worker flops 290-310; hold into the pause |
| 3 | 330-444 | home / sunny -> **pantry 352-372** | **C3turn STILL 330-376** -> glide -> **C3chew STILL 396-444** | HARD CUT in the pause: annoyed BEAN, the ring still going; **"Now" 352: THE TURN: he yanks the pantry door, the bulb flood**; awe 358-376; grabs the gum pack 362-368, shakes 384-390, the pellet hops 390-399 into his mouth; **"gum" 407: CHOMP** (cheeks bulge, the notes flinch + go grey); relief, chewing |
| 4 | 444-593 | mouth / stage | **C4stage STILL 444-506** -> glide -> **C4singer STILL 528-593** | HARD CUT INTO HIS MOUTH: backstage, THE SINGER croons the jingle into the mic on the bouncing stage (small chews; BIG chews from "chewing" 474: the notes grey + muffled); the gum blob drops 481, hops, **SPLATS on the mic 490 ("blocks"): the jingle dies**; the singer tugs 495-526; **"secretly" 538: the curtain whips open: caught**; **"sings" 552: he tries: a pink bubble out of the mic, POP 558**; the shrug |
| 5 | 593-743 | home / pantry -> **sunny 700-716** | **C5meme STILL 593-640** -> glide -> **C5follow STILL 658-705** -> glide -> **C1hook STILL 731-743** | HARD CUT on "No" (THE RECORD SCRATCH): **THE MEME "THE SMUG CHEW" 593-652**: soap-bubble pops 596-619, the pink bubble 600-618, **POP on "song" 619**; FOLLOW sign up 658-666 (LEFT hand, high), grin, wink 693, **POOF 700-706**; the pantry door swings shut 700-712, he stops chewing 708-722, the notes creep back 712-736, the hook pose 714-734 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
- **Shot 1:** got 0, a 8, song 10, stuck 19, in 25, your 28, **head 32** | **try 61**, this 69 (ends 81)
- **Shot 2 (HARD CUT 103):** it's 103, usually 110, just 119, a 125, **tiny 127**, **piece 137**, of 145, the 147, song 150, stuck 166, on 175,
  **repeat 179** | your 208, brain 215, keeps 223, replaying 232, it 247, like 258, a 264, **loop 266**, it 273, can't 276, **finish 283** (ends 297)
- **[PAUSE 297-352; HARD CUT 330]** **now 352**, the 358, weird 362, part 369 | chew 399, **gum 407** (ends 418)
- **Shot 4 (HARD CUT 444):** scientists 444, found 460, that 468, **chewing 474**, gum 484, **blocks 490**, it 502 | because 514, your 524,
  mouth 529, **secretly 538**, **sings 552**, along 560 (ends 574)
- **Shot 5 (HARD CUT 593):** **no 593**, mouth 599, no 613, **song 619** (ends 631) | **follow 653**, for 664, more 670, weird 677, body 686,
  **facts 693** (ends 708), then the loop 708-743.

## Key reads (at phone size; check in the named cameras)
- **0 (C1hook):** the hook crisp; BEAN whole BELOW it (hair + ring top below .37), big + centred; the ring of bold notes reads as "music
  stuck round his head"; annoyed + twitching; the palms in frame; the window + sun strip screen-left; motion from frame 1.
- **56-90:** THE POINT reads as a clear index (thumb visible), never upright.
- **85-103:** the push keeps his face whole; the ring spinning into the cut.
- **127-137 (C2record):** the lit slice the hottest thing in frame; the rest of the record dim; the needle on the slice.
- **179 (C2button):** "REPEAT" readable (>= 6 %), the cap down; the worker's face in frame.
- **266-283 (C2wide):** the needle jump ON "loop"; "99%" readable ON "finish"; the jukebox, the button, the worker whole.
- **352-376 (C3turn):** the door yank, the bulb AND the flood in one frame; BEAN whole; the door never hits the lens; no hard shaft edge.
- **399-407 (C3chew):** the pellet arc into the mouth (no hand at his face); the CHOMP; the notes going grey.
- **490 (C4stage):** the gum blob splatting on the mic, the singer's face clear of the gum.
- **552-558 (C4singer):** the bubble out of the mic + the pop; the curtain open.
- **593-652 (C5meme):** head ~40 %, half-lidded smug, the soap-bubble pops, the pink bubble big (never over his eyes), POP on 619.
- **658-705 (C5follow):** FOLLOW whole, >= 6 %, never across his face; the wink 693.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead).**
  - Basics: FPS, TOTAL, MIX_SAMPLES, V3, HOME, HEAD, MOUTH, HOOK_*, PAUSE, CAP_OFF, LOOP_N, EAR_P, BEAT_P, BPM (GLOW_P / RING_P compat).
  - Timeline: BEAT, SHOTS, XFADE, CUTS, LOOK_RAMPS, SUN_FROM, shotAt / shotStart / inHook / inPlace / inHome / layersAt.
  - Helpers: cyc / cycSin / beatPh / beatIdx / beat2 / keys / popAt / wob / spring / grow / along3 / pair / hash2.
  - State functions:
    - **hookAt** {annoy, temples, point, knowing, twitch, judder, push, pump}
    - **notesAt(id,t)** {level, muffle, spin, beat, bob, twitch, flare, flinch, scratch, fizzle} (THE EARWORM INTENSITY: fx ring, props
      notes, cast face, lightfx, AUDIO)
    - **noteAt(id,t,i)** {glyph, col, off, front, on, pop, size, grey}, NOTE_N, NOTE_RING_R / TILT / DY, NOTE_SIZE, POP_F
    - **jukeAt** {spin, slice, dim, needle, jump, press, stuck, lit, tug, capUp, tumble, flop, progress, flash, beat}, SLICE_A0 / A1
    - **turnAt** {annoy, door, flood, awe, grab, carry, shake, pellet, catch, chomp, relief}
    - **chewAt** {on, jaw, big, side} (BEAN's jaw, the stage bounce, the AUDIO squishes)
    - **stageAt** {sing, sway, drop, splat, stuck, tug, curtain, caught, tryK, bubble, popB, shrug}, **gumAt** {P, on, squash}, GUM_R
    - **memeAt** {meme, lids, brow, tilt, bubble, popG, smug}, BUBBLE_R
    - **endAt** {sign, grin, wink, poof, door, host, annoy, pump}
  - Soles: beanSoles, workerSoles, singerSoles, stageLift.
  - Every ROOM_* / WIN_* / COUNTER_* / PANTRY_* / GUM_* / MOUTH_OFF / HD_* / EYE_WIN_* / JUKE_* / RECORD_* / TONEARM_L / PROGRESS_* /
    SPEAKER_C / REPEAT_* / WORKER_* / HEAD_BULB / MO_* / STAGE_* / TEETH_* / LIPS_* / CURTAIN_* / SINGER_* / MIC_* / HORN_* / STAGE_LAMP /
    FOOTLIGHT_Z / *_SUN_* constant.
  - The BEAN body consts, **EW_PAL** (+ compat palettes), camAt / dofAt / CAMS / RIDE / KICKS.
- **glyph.ts (lead):** drawNote, Glyph. **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets, ROOMD, HEADD, MOUTHD, worldSun, rigAt. sets_layout: inWatermarkOf, inWatermark (kitchen shots 1, 3, 5), duskAt.
- **looks.ts (a):** LOOKS (sunny, pantry, head, stage), LookDef, SunKey, SUN_BEARING / SUN_EL, sunTravel, sunKeyOf.
- **lightfx.ts (a):** LightFx, fkAt, FK {winGlow, motes, haze, strip, flood, notes, neon, eyeBeams, bulb, spot, foot, teeth}.
- **body.ts (b):** Body, **pantryAt(id,t)** {door, doorAng, handle, bulb, glow, gum, gumOnShelf}, **jukeboxAt** {record, spin, slice, dim,
  sliceA, needle, jump, progress, flash, marquee, speaker, beat}, **repeatAt** {C, press, lit, capUp, grip}, **stageFloorAt** {lift},
  **micAt** {head, foot, gummed, bubble, popB}, **curtainAt** {open, edge}, **hornAt** {inBell, outBell}.
- **props.ts (b):** Props (kitchen / jukebox room / backstage dressing). **props_ewnotes.ts (b):** FlyingNotes (head + mouth notes).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "worker" | "singer"), safeTurn, headAt, noseAt, eyesAt, cheekAt, handAt, headScr,
  **signAt**.
- **cast_ew_chars.ts (c):** ewChars, ewCharHead.
- **fx.ts (c):** fxAt (THE NOTE RING, soap-bubble pops, the pellet, chomp, the meme bubble + pop, poof). Its header holds the exhaustive text
  list: the hook lines, "REPEAT", "99%", "FOLLOW". No other text anywhere.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| sunny | 1, 3 to 352, 5 from 700 | the low late-afternoon sun through the LEFT-wall window (200 / 6): a warm feathered strip across BEAN + long shadows toward screen-right + the lens; blue shade; haze + motes; == the hook (THE LOOP) |
| pantry | 3 from 352-372, 5 to 716 | the pantry door open: the warm golden bulb flood across BEAN + the floor on top of the sun; the gum pack glints |
| head | 2 | the jukebox neon + the hanging bulb + the low sun through the two eye windows (270 / 8): backlight + haze, violet-blue shade; the slice glows hot |
| stage | 4 | the warm spot on the visible stage lamp + the footlights + the low sun through the lips at the back (270 / 6): backlight, deep red-violet shade |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/ew_<name>/videos/earworm/` (with videos/bridge and videos/common; entry
`src/sandboxes/ew_<name>/index.tsx`). The merge base is **/home/user/lookmatch/earworm_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_ew*` / `lightfx_ew*`, `body_ew*` / `props_ew*` / `ov_*`,
  `cast_ew*` / `fx_ew*`).
- Do NOT edit story.ts, world.ts, Earworm.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state
  value story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/earworm, src/videos/glow or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | ew_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_kitchen**, **sets_head**, **sets_mouth** (placeholders), sets_ph, sets_kit, sets_ghkit, sets_tex, sets_mat, sets_paint, ... + new sets_ew*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_ew*) |
| b INTERIOR / PROPS + overlays (incl. THE FLYING NOTES) | ew_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (**props_ewnotes** + new props_ew*), `ov_*.tsx` |
| c CAST + FX (incl. THE NOTE RING) | ew_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_head, cast_tn_kit, cast_kit, cast_nb, ..., **cast_ew_chars** (placeholder) + new cast_ew*), `fx.ts`, `fx_*.ts` (+ new fx_ew*) |
| lead | (src/videos/earworm) | `story.ts`, `world.ts`, `Earworm.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### a. SETS + LOOKS (sandbox ew_sets)
The sets_kitchen / sets_head / sets_mouth / lightfx_place headers are the spec.
- **THE KITCHEN:** closed + cosy: butter-yellow walls, white tiles behind the counter, a terracotta floor, mint counter + worktop + sink
  along the back-left, **the WINDOW in the LEFT wall** (frame, sill, a plant; a garden + the low sun outside; never in the watermark
  corner), **THE PANTRY carcass** (tall honey-wood cupboard right of BEAN; body owns its door, shelves contents, bulb, gum). No text.
- **THE JUKEBOX ROOM:** a round attic under a pink skull dome (soft, cute, never anatomical: no brain folds, no veins), quilted panels,
  two round EYE WINDOWS in the back wall (brass rims, lashes as a painted trim) looking out at the sunny kitchen, the bulb's cord.
- **BACKSTAGE:** a little theatre inside the mouth: honey plank stage (body owns the bouncing floor), the palate as a soft red-velvet
  ceiling vault, the UPPER TEETH row as a proscenium arch at the back with the parted LIPS + the low sun outside, side flats, the lamp truss.
  Cute, never anatomical; NO tongue.
- **Lightfx:** the sun strip + motes; **the PANTRY FLOOD 352-372 (feathered, follows the door)**; the jukebox neon + eye-window beams +
  the slice glow; the stage spot + footlight pools + the backlight through the teeth; the notes' soft glow (notesAt.level).
- Tune the 4 looks to RULE 3. Check the watermark corner in every camera, including glides.

### b. INTERIOR / PROPS + overlays (sandbox ew_interior)
The body.ts / props.ts / props_ewnotes.ts headers are the spec.
- **THE PANTRY DOOR + KNOB + BULB + SHELVES + THE GUM PACK** (pantryAt; yank 352-358 with overshoot, shut 700-712; the pack generic).
- **THE JUKEBOX** (record, THE SLICE, tonearm + needle jumps, the marquee bar + "99%" + the red flash, the speaker pump on the beat).
- **THE REPEAT BUTTON** (pedestal, red cap, "REPEAT" + loop-arrows lit from 179, sinks 172-179, heaves 215-247).
- **BACKSTAGE:** the bouncing stage floor + lower teeth + footlights (stageLift), the thin mic stand + mic, the gum blob (gumAt: ROUND), the
  mic bubble (552-558), the side curtain (whips open 538-546), the brass horns.
- **THE FLYING NOTES (props_ewnotes):** out of the speaker on the beat (head), down HORN_IN / up into HORN_OUT (mouth); grey + droop with
  muffle; the last ones fizzle 490-505. Glyphs only (drawNote).
- **Props:** kitchen dressing (round fruit, teapot, toaster, radio, clock without numbers), jukebox-room dressing, backstage dressing.

### c. CAST + FX (sandbox ew_cast)
The cast.ts / cast_ew_chars.ts / fx.ts headers are the spec.
- **BEAN STANDING** (the glow standing BEAN). **Frame 0 == 743** (hookAt at 0 / endAt at 743).
  - The temple palms (elbows OUT, never over the eyes), annoyed, THE TWITCH (his LEFT eye on every 2nd beat), the judder 32, THE POINT.
  - The door yank (LEFT fist ON pantryAt.handle), awe, the grab (ON pantryAt.gum), the shake, the pellet catch, THE CHOMP + chewing (jaw
    from chewAt.jaw, cheeks puff).
  - **THE MEME** (half-lidded smug, brow, side chew, tilt), the FOLLOW sign (LEFT hand, high), the poof, the settle back.
- **THE WORKER** (foot-tap, eyes pop 179, BOTH fists ON repeatAt.grip 215-247, tumble 247, flop 290).
- **THE SINGER** (croon + sway on the bouncing floor, hands ON micAt.head, uh-oh 481, gummed 490 (mouth free), tug, caught 538, the shrug).
- **FX:** THE NOTE RING (noteAt + headAt + drawNote; near half in front of the head card, never over the eyes, never in the hook band),
  the soap-bubble pops, the pellet arc, the chomp burst, the meme bubble + pop (never covering the eyes), the poof.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN big + whole below a THREE-line hook (the ring top below .37): he may land smaller than in glow.
- **C2record / C2button / C2wide:** the slice, "REPEAT" and "99%" each >= the read size ON their words; the worker's face in frame.
- **C3turn:** the door's swing arc vs the lens; the flood + BEAN + the pack in one frame. **C3chew:** the pellet path in frame.
- **C4stage / C4singer:** the splat + the singer's face; the curtain. **C5meme:** head ~40 %, room for the bubble.
- The C5follow -> C1hook loop glide, and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/earworm-short/audio/mix.wav, muxed by out/runearworm.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/glow-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/earworm-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no recognisable melody of any real song, jingle or ad** (the earworm
  must be an ORIGINAL tune), no brand / TV / studio jingles, no OS or notification sounds. ORIGINAL melody + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 743, DUR 24.7667 s, N = 1188800 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1188800` and `abs(DUR - 743/30) < 1e-6`
  - **CUTS = [0, 103, 330, 444, 593, 743]**; cues keyed off this brief, story.ts BEAT / notesAt / chewAt, and the jingle grid below.
- Voice = ../voice/voice.wav (23.74 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in
  it ("finish." ends 297, "Now" 352).

**Output and checks:**
- Write **mix.wav: exactly 1188800 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music (= THE JINGLE +
  score), stem_sfx, stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1188800).

**THE JINGLE (the star of the soundtrack; the "earworm"):**
- An ORIGINAL, super-catchy, slightly annoying **2-bar** hook: **116.3 BPM** (story BPM), **one pass = 2 bars = 8 beats = EAR_P 123.83
  frames**; **exactly 6 passes per 743-frame loop** (48 beats; beat b at frame b x 743 / 48 = b x 15.479; place onsets at
  round(b x 1188800 / 48) samples so the loop is sample-exact). Bouncy toy-pop: a plucky lead (square / glockenspiel blend) + a simple
  oom-pah bass + a hand-clap on 2 and 4. Hummable in one listen; the LAST note of the 2 bars is UNRESOLVED (lands on the leading tone /
  the 2nd) so it begs to start again. Same notes every pass (it is stuck!).
- It **loops audibly UNDER the voice** (ducked -8..-10 dB under words, never masking them) from frame 0 to the gum, **including through the
  pause** (297-352: the voice stops, the jingle does NOT: it gets louder in the gap, that is the joke).
- Shot 2 (the jukebox): the jingle comes out of the jukebox speaker (a slightly boxy "jukebox" EQ + vinyl crackle); the **needle jump-backs**
  (every 2 beats from 137, story jukeAt.jump) are audible tiny **record skips** (a click + the last half-beat repeating); **"loop" 266: a
  big obvious skip ON the word**; **"finish" 283: the jingle reaches its last bar and STUTTERS on the unresolved note** (a stuck-record
  4-repeat on the 2 Hz flash rhythm 283-330) instead of resolving.
- **Muffled by the gum:** from the CHOMP 407 a gentle low-pass (notesAt.muffle 0.25 by 437); shot 4 = the singer's version (a soft crooner
  "voice" made of a synthesized vowel / kazoo-like tone, NOT a human voice clone): muffle up hard over 474-490 (low-pass sweep, pitch
  wobble, as if sung through gum) -> **490 "blocks": the GUM SPLAT ("gloop") and the jingle DIES** (a squashed muffled "mmf" + a tape-stop
  wow down over ~0.3 s). After 505: NO jingle (only the leftover warble in shot 5, see the table).
- **THE LOOP:** the jingle creeps back 712-736 (notesAt level 0 -> 1: filtered, then open) and is at full level, on its downbeat, ON frame 0.

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit: peak in the first 40 ms: a tight kick +
a bright "boing-stab" (a springy pluck + a glock chord) + a tiny riser tail, 0-8 frames, landing ON the jingle's downbeat. It is ALSO the
loop landing: 712-742 builds into it.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- song stuck in your head, try this
- tiny piece, on repeat, replaying, like a loop, can't finish
- now the weird part, chew gum
- scientists found, chewing gum blocks it, mouth secretly sings along
- no mouth no song, follow

**Cuts and the loop:**
- Gate everything at the hard cuts with a 3-4 ms gate (the jingle may continue across 103 / 330 with a timbre switch: kitchen -> jukebox
  EQ -> kitchen; it stays on the beat grid).
- **THE LOOP:** the last 0.3 s flows into frame 0's sound. Frame 0 = THE HIT + the jingle downbeat + the kitchen bed (soft room tone, a
  far bird, a fridge hum). No hard tail, no fade to silence.

**CHEWING:** a juicy cartoon chew squish ("squish-smack", pitched slightly per chew) ON every chew of story **chewAt** (one per beat where
jaw peaks): shot 3 from 399 (**the CHOMP 407: a big crunchy "CHOMP" + the notes' flinch "wobble-boing"**); shot 4 the stage BOUNCES with
each chew: a wooden stage "thump" + creak per chew under the squish (BIG from 474); shot 5 slow smug chews (one per 2 beats), paused
598-620 (the bubble), stopping 708-722.

| frame | cue |
|---|---|
| **0-31** | **THE HIT on frame 0** + THE JINGLE (full, already looping for the loop); the kitchen bed; the eye-twitch "tik" (a tiny dry click) on every 2nd beat (hookAt.twitch) |
| **32-55** | **"head?" 32: a comic "sproing" + the jingle swells one bar (the ring flare)**; a head-judder rattle |
| 56-102 | "Try this" 56-61: a bright "ding!" (idea) on the point; the push into his head 85-103: a rising whoosh + a reverse-cymbal into the cut |
| **103-150** | HARD CUT THE JUKEBOX: the jingle from the jukebox (boxy EQ + crackle); the record's needle drop; **"tiny piece" 127-137: a bright "glint" shimmer as the slice lights + the rest of the music thins (high-pass) for a beat** |
| 137-178 | the tonearm skips every 2 beats (tiny record skips); the glide: a soft whoosh |
| **179-214** | **"repeat" 179: a big mechanical "CLUNK" as the REPEAT cap sinks + sticks + a neon "bzzt" as it lights** |
| 215-265 | the WORKER's heave: strained rubbery creaks + a "hnnng" synth groan (no voice), the cap rattling; his tumble 247: a bonk + dizzy "tweet-tweets" |
| **266-282** | **"loop" 266: THE BIG RECORD SKIP ON the word** (scratch-back + the phrase restarts) |
| **283-329** | **"finish" 283: the stuck-record stutter on the unresolved last note (4 repeats, 2 Hz) + a sad "bwomp" alarm on the red flash**; the worker flops 290: a deflating "pfff"; the jingle restarts as if nothing happened (through the pause) |
| **330-351** | HARD CUT the kitchen in the PAUSE: the voice is silent, the JINGLE keeps going (louder in the gap); an annoyed sigh-like synth "hmph" (no voice) |
| **352-376** | **"Now" 352: THE TURN: the pantry door yanked (a woody creak + rattle) + a heavenly "aah" choir pad (synthesized vowel pad, no voice) + a warm bulb hum as the golden flood pours out**; a treasure "twinkle" on the gum pack 358-366 |
| 362-406 | the grab (a crinkly pack rustle); the SHAKE 384-390 (pellet rattle "chk-chk-chk"); the pellet "pop" out 390 + a little "boing" arc + the catch "gulp-pop" 399 |
| **407-443** | **"gum" 407: THE CHOMP (big crunch) + the notes' flinch wobble; from here the jingle LOW-PASSES (muffled)**; chewing squishes on the beat |
| **444-489** | HARD CUT BACKSTAGE: the singer's version of the jingle on stage (crooner vowel-tone lead + stage reverb + the stage thump per chew); "chewing" 474: the chews get BIG (bigger thumps) and the jingle gets muffled hard (low-pass sweep 474-490); the gum blob falling 481 (a descending "fwee"), hops 486 ("bloop bloop") |
| **490-537** | **"blocks" 490: THE SPLAT ("GLOOP") + the jingle DIES (muffled "mmf" + tape-stop)**; the last notes fizzle 490-505 (tiny wet pops); the singer's muffled tug "mmf-mmf" + rubbery stretch creaks 495-526; near-quiet stage bed |
| **538-592** | **"secretly" 538: the curtain WHIPS open (a fabric swoosh + rail rattle) + a "caught!" sting (two-note brass "da-dum")**; **"sings" 552: one muffled note into the gummed mic -> a rubbery bubble-inflate squeak -> POP 558**; the shrug: a little "womp-womp" |
| **593-652** | **HARD CUT on "No": THE RECORD SCRATCH (a big vinyl scratch-stop) -> THE MEME "THE SMUG CHEW": a lazy lounge vamp (soft electric piano + brushed snare, its own tiny cue, NOT the jingle)**; a faint slowed warbly fragment of the jingle under it fading by 612 (notesAt level .55, muffle .6); **8 soap-bubble "plip" pops on POP_F 596-619** (pitched up one by one); the big bubble stretching (rubbery squeak 600-618) + **the POP on "song" 619 (a loud wet "POP")**; smug slow chew squishes |
| **653-699** | "follow" 653: a bright proud sting (NOT the jingle) + the kitchen bed; the sign "bloop" + sparkle (658-666); **a wink "tink" (693)** |
| **700-742** | **the POOF (700-706: two soft "pff" puffs)**; the pantry door swings shut (a slow creak + a soft "thup" 712); the chewing slows + stops 708-722; **the JINGLE CREEPS BACK 712-736 (filtered -> open, on the beat grid)** building into frame 0's HIT (THE LOOP) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (103, 330, 444, 593).
- **THE PAUSE (297-352):** shot 2 holds C2wide still to 330 (the stutter, the flop); shot 3's C3turn holds still; the ring, the twitch and
  breathing keep moving; the door yank is ON 352.
- **THE LOOP 742 -> 0:** every module draws as a function of the global frame (hookAt / notesAt / endAt). Frame 742 + 1 == frame 0.
  Periodic motion uses cyc() / beatPh() (LOOP_N 6 cycles of EAR_P 123.83 frames; 48 beats of BEAT_P 15.48).
- **Camera clearance:** the camera is never inside geometry; only BEAN's cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). BEAN + the ring stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or the sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (the note glyph
  textures are cached per glyph + colour + grey step).
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.ew.json 2>&1 | grep "sandboxes/ew_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/ew_<name>/index.tsx COMP=EarwormShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/earworm/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it).
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
    shot's place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 1, 10, 20, 32, 36, 50, 56, 61, 70, 75, 85, 95, 102
  - jukebox: 103, 115, 127, 132, 137, 150, 160, 172, 179, 194, 214, 225, 240, 247, 256, 266, 270, 283, 290, 310, 329
  - turn: 330, 345, 349, 352, 355, 358, 364, 368, 376, 384, 390, 395, 399, 407, 420, 443
  - backstage: 444, 460, 474, 481, 486, 490, 494, 505, 515, 526, 538, 546, 552, 556, 558, 570, 592
  - meme: 593, 596, 600, 605, 612, 618, 619, 622, 640, 652
  - follow: 653, 658, 663, 666, 680, 693, 700, 703, 706, 712, 722, 734, 742 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
