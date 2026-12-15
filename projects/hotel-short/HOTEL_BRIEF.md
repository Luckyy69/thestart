# "Hotel" (HALF YOUR BRAIN STAYS AWAKE: on your first night in a new place, the LEFT half of your brain keeps night watch and wakes you faster when it hears a weird sound): build brief (shared by all agents)

Comp **HotelShort** (src/videos/hotel, Hotel.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 676 frames =
22.533 s**, mix **exactly 1081600 samples @ 48 kHz**. Voice /home/user/hotel-short/voice/{voice.wav, words.json} (21.51 s; the pause
already in it: "bad." ends 209, "Now" 252; "facts." ends ~639; **ignore every *_raw file**). Output
/home/user/hotel-short/hotel_brain_2k.mp4 via **out/runhotel.sh** (chunks out/chunks_hotel, seams on the cuts 0 / 244 / 472 / 676; 244 sits
under THE HEAD WIPE's full cover and may be dropped from STARTS).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Dreams" (DREAMS_BRIEF.md): the same kit, pipeline, sandboxes and rules. **"Dreams" (DreamsShort, dm_qa) is in QA right now: never
touch src/videos/{dreams,past,bones,upside,babymem,stomach,alarm}, src/sandboxes/dm_* (or any other short / sandbox), and never pkill
chrome.**

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Hotel.tsx): "HALF YOUR / BRAIN STAYS / AWAKE"** ("AWAKE" yellow), THREE lines, HOOK_SIZE 124,
   `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (never a fade-in), the key word punches ON "half" 56 (HOOK_PULSE), fades 62-75, gone
   by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .33**. **Everyone: nothing important under it 0-75**: BEAN's face, the
   setting sun disc and the DO NOT DISTURB hanger sit below **HOOK_CLEAR_Y .36** in C1hook. Captions off 0-50 (CAP_OFF).
2. **LENGTH 22.5 s**, 3 shots, 2 hard cuts (244 under THE HEAD WIPE, 472), a gag on every key word. THE BREATH (209-252) is the only pause
   (the clock ticks, the push into his head, the wipe).
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included. Never a lone upright middle finger.** Every arm turn through edge-on uses cast.ts
  **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`. Prefer open palms / fists.
- **Hand vocabulary:** OPEN; REST (BEAN: ON TOP of the quilt at chest height); GRIP (only the FOLLOW pole, at CHEST height; the cocoa mug
  held in BOTH of Lefty's mittens at chest / mouth height); **PRESS** (a flat open mitten coming DOWN onto the desk lamp's round base button /
  the WAKE UP dome, at Lefty's chest height = the desk top); **WAVE** (ONE open mitten at shoulder height, Lefty ON "left"); **SALUTE** (THE
  MEME insert: ONE open flat mitten raised level to the cap brim, the arm short + bent: NO fingers, NO thumb). Nothing else (no shush, no
  thumbs, no counting fingers, no waving fingers).
- **BED RULES (this short's special risk):** BEAN is in bed in every room frame: **FULL PYJAMAS with LONG sleeves (cuffs at both wrists); the
  white hotel duvet covers him TO THE CHEST lying; BOTH HANDS ALWAYS ABOVE THE QUILT, NEVER under it, never moving under it, never sliding
  along under the hem.** Lying: the mittens rest ON TOP of the quilt at chest height. Sitting bolt upright (474-642): the quilt at his WAIST,
  the hands ON TOP of it at chest height or raised (the FOLLOW fist). No hand ever near his lap / below the chest line of the quilt. Righty
  (brain house) obeys the same rules in its bed.
- **THE BRAIN HOUSE RULE: "your brain" is a cosy cartoon TWO-ROOM BRAIN HOUSE (a cut-away dollhouse on a grassy knoll), NEVER an anatomical
  brain.** No brain tissue, folds, neurons, nerves, no eyeball interior. The RIGHT room: RIGHTY (a round peach blob in a striped night-cap)
  fast asleep in bed, its lamp OFF. The LEFT room: LEFTY (a round periwinkle blob) on NIGHT WATCH in a navy SECURITY CAP with a little round
  HEADLAMP (**no flashlight, no baton, no truncheon, no radio aerial**), sitting in a chair behind a CHEST-HEIGHT desk with THE BIG ROUND
  WAKE UP BUTTON (a red DOME: never a lever, stick, toggle or handle) + its "WAKE UP" plate, a round SOUND-METER (needle gauge), a cute desk
  lamp (short straight stem + round shade, no cord), a cocoa mug. **No pipes, hoses, cables, wires, tubes anywhere.** Lamp light is a SOFT
  glow, **never a hard beam or light shaft** (the headlamp: a soft round glow pool, never a cone).
- **The weird sound is spooky-but-CUTE:** a round water DROPLET "plink" icon + a wobbly "creak" squiggle (a dripping tap / a creaky door).
  **Nothing scary, no monsters, no shadows at the window, no intruder.**
- **Crew = round, WIDE blobs** (wider than tall, NEVER tall capsules), stubby sleeved arms, round MITTENS with NO thumb bump.
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES (BEAN's pyjama cuffs, the blobs' stubby arms). **No bare sleeve TUBES, no long tan arm curves, no blocky
    wrists:** clamp every IK reach (0.7 x upper arm <= forearm <= 1.0 x upper arm). Out of reach -> TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps.**
  - **NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height:** no levers, joysticks, handles, flashlights, batons,
    microphones on stands, pointers. The wake control is a DOME, the lamp switch a round base BUTTON, the FOLLOW pole at chest height.
  - **No tongue anywhere** (open mouths are a dark plum shape with no pink lower fill). **No nose-picking** (hands never near a nose).
  - **No tall pink capsule silhouettes** (the FOLLOW pill is a horizontal board; the fob is a wide tag; Righty's night-light small + round;
    no pink bolsters / pillows standing up).
- **NO smoking, NO alcohol** (no minibar bottles, no wine glass, no champagne in the hotel room: a water bottle WITHOUT a label + a glass, and
  Lefty's COCOA mug only).
- **Eyes stay CUTE CARTOON EYES** (simple lids with a few lashes; sleep = closed happy U-lids; never half-lidded, bloodshot, veiny,
  realistic or anatomical; BEAN's ONE open eye is round + glossy with a normal pupil: no spiral, no pinprick).
- **NEVER stage a character directly behind another's hips** (Lefty sits ALONE behind his desk; Righty alone in its bed).
- **Arms never cross faces.** The FOLLOW board screen-LEFT of BEAN's head, the pole never slanting across a face. The salute mitten sits at
  the cap brim, never over the eyes.
- **Faces are never cropped** (every camera, every glide).
- Generic characters only. **No name shown, no logos, brands, real hotel chains, room-card brands, app / platform UI.** Spelling exactly as
  in the text list below.

## THE FACT (everyone must understand it)
1. **The first-night effect:** people sleep worse on their first night in a new place (Agnew HW et al., "The first night effect",
   Psychophysiology 1966).
2. **THE TWIST:** on that first night the LEFT hemisphere (its default-mode network) sleeps LESS deeply than the right, stays more
   responsive to unusual sounds, and those sounds wake people up FASTER: a "night watch" in one half of the brain, like birds and dolphins
   that sleep with one half at a time (Tamaki M, Bang JW, Watanabe T, Sasaki Y, "Night watch in one brain hemisphere during sleep associated
   with the first-night effect in humans", Current Biology 2016). Framed "doesn't fully sleep" + a cartoon night-guard. Sources:
   /home/user/hotel-short/SCRIPT.md.

How we show it:
- **THE HOTEL ROOM (shot 1, 0-244, dusk -> night):** frame 0 = a cosy generic HOTEL ROOM at dusk: the big window with CITY LIGHTS + the low
  SETTING SUN DISC, the DO NOT DISTURB hanger on the door knob, BEAN big in the hotel bed (pyjamas, duvet to the chest, both hands on top)
  with **ONE EYE WIDE OPEN (his RIGHT eye, screen-left) and the other ASLEEP** (a closed happy U-lid), the split mouth; the "1st NIGHT" key
  fob on the nightstand, the wall clock at 8:00. The open eye darts round the room 26-50; pops ON "half" 56; **THE TIME-LAPSE 98-122**: the
  window races to NIGHT (sun down, city lights + stars up), the clock's hands spin to 3:00, he tosses (head only) 80-118; **"Seriously." 126:
  the deadpan to the lens**; the clock ticks to 3:01 ON 182 while both eyes look up at it (156-212 both open); **"hotel sleep feels so bad"
  169-209: THE BIG DROOPY FACE**; the push into his head 222-244 + THE HEAD WIPE (night-blue iris with stars) 234-251, the hard cut 244 under
  full cover.
- **THE BRAIN HOUSE (shot 2, 244-472):** the iris opens on the cosy two-room house at night; **ON "Now" 252 Lefty's flat mitten presses the
  desk lamp's button: THE DESK LAMP + HIS HEADLAMP CLICK ON (the light change's visible cause); Righty's room stays dark** (only its tiny
  night-light). "the LEFT half" 330-337: the "LEFT" gable plate bounces + glows, Lefty's proud little wave; "night watch" 387-395: Lefty sits
  up on duty, the headlamp glow sweeping slowly, a sip of cocoa 398-422; **"weird sound" 447-455: a droplet "plink" + a creak squiggle drift
  in through the round window, the SOUND-METER needle JUMPS into the red**, Lefty's eyes snap wide; **458-470 he SLAMS the WAKE UP dome**
  (lit hot red ON 463), Righty only stirs.
- **THE HOTEL ROOM (shot 3, 472-676, night):** BEAN asleep 472-474, **ON 474 the JOLT: bolt upright, hair blasted up, both eyes WIDE**, speed
  lines; **"FASTER" stamp ON 491**; THE MEME 525-585; FOLLOW 586; the poof 638-646, the flop back + his LEFT eye drifts shut 642-654, the
  time-lapse to dusk 646-662 = THE LOOP.

## THE 4 RULES (the channel's, binding)
1. **Frame 0 is a scroll-stopper:** the hook text + BEAN big with ONE EYE OPEN in a hotel bed + the DO NOT DISTURB hanger + the setting sun
   over city lights, all readable at phone size. Motion from frame 1 (the eye dart idle, breathing, the city twinkle).
2. **A gag on every key word, on a still camera:** half your brain 56-69 (the eye pops, the hook pulse), Seriously 126 (deadpan), hotel
   sleep feels so bad 169-197 (droopy face), left half 330-337 (LEFT plate), night watch 387-395 (Lefty on duty + headlamp), weird sound
   447-455 (droplet + creak + needle in the red), wakes you up faster 477-491 (the jolt + FASTER), security guard 551-564 (the salute).
3. **Light with a visible cause:** the evening SUN DISC in the window (shot 1 hook) -> night (city lights + stars + the moon); in the brain
   house the light change at 252 is CAUSED by Lefty's desk lamp + headlamp clicking ON (Righty's room stays dark). Never full black.
4. **FACES:** one feeling per line. **THE MEME only at the peak (525-585): "THE NIGHT-GUARD NOD"** (saluteAt; see the story.ts header):
   BEAN bolt upright, both eyes WIDE + round, a flat tiny mouth, frozen; a round porthole insert beside his head shows LEFTY at his desk
   giving a very serious SALUTE (545-551, held to 570, a tiny "ding" sparkle ON 551); BEAN slowly turns his head to the LENS 552-566 and
   gives ONE slow deadpan NOD 568-580. NEW vs earlier shorts: NOT the pillow-crease stare (dreams), NOT the bed-head reboot (alarm), NOT the
   buffering face / stare, slow clap, statue, mirror wink, smug brow wiggle, dead-inside deflate, who-dis chin tuck, totally-normal sip,
   side-eye, nope. No spiral eyes, no pinprick pupil, no wink, no jaw drop.

## Lessons (binding; DREAMS + PAST + BONES + UPSIDE + STOMACH + ALARM + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: BEAN's rest / toss / deadpan / droop (0-244), asleep (472-474), the
  jolt + the stare + the turn + the nod + the way to the FOLLOW grip (474-590), FOLLOW (586-646), the poof + flop (638-676); Lefty's press
  (246-259), wave (334-346), sip (398-422), slam (456-470); the insert salute (545-576).
- **BED: hands ALWAYS on top of the quilt** (every frame, every blend, the jolt included: the hands LAND on top at chest height).
- **Wrists:** no blocky wrist joins; the cuff overlaps the heel of the hand. **No sleeve tubes** (THE INSERT's saluting arm especially: the
  lead placeholder's arm reads as a tube, rebuild it as a short bent sleeved blob arm).
- **No 1-frame pops / flips.** The fob + hanger are still; the dome squashes over 5 frames; the lamps ease on with an overshoot; the needle
  springs; the insert puffs in + pops into FILLED puffs; **FOLLOW: the board and the pole appear TOGETHER as ONE piece, scaling about the
  grip**; the POOF shrinks the WHOLE sign + pole uniformly.
- **Plates appear only after the camera LANDS:** "LEFT" / "RIGHT" readable on the still C2house (from 266); "WAKE UP" on the still C2desk
  (from 366, SETTLED 455-472); FASTER settled on 491 (C3jolt landed 474); the insert on the still C3meme (from 526).
- **Hands sit ON their contact points:** the desk lamp button (body `lampBtnAt(t)` / story `deskLampBtnPt`), the WAKE UP dome (body
  `wakeTopAt(t)` / story `wakePt`), the mug (cast-owned, rests at `mugRestPt`), the FOLLOW pole (cast `signAt`). The pressing / gripping
  hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size; labels SETTLED on their key word; every label >= 6 % of the frame height:** "DO NOT DISTURB" (C1hook, two
  lines), "1st NIGHT" (C1hook / C1clock: if it cannot reach 6 % tell the lead: it may be dropped to a decoration), "LEFT" / "RIGHT"
  (C2house), "WAKE UP" (C2desk), "FASTER" (C3jolt), FOLLOW 590+. No partial words on holds; no label cut by a frame edge.
- **Signs have poles** (FOLLOW: board + pole ONE piece); **a pole never slants across a head.**
- **Poof / pop circles are FILLED** (glyph drawPoof).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for room shots 1 / 3,
  `inWatermarkBrain` for 2). No sun, moon, glint, label, lamp, clock or prop there.
- **Lighting rules:** no hard light-shaft or laser lines (sun / moon pools feathered; the desk lamp + headlamp are soft glows); **no floating
  box sets** (the hotel room is CLOSED with a ceiling, the window shows sky + city; the brain house stands ON a knoll under a starry sky with
  far hills, never a box in a void); every set has a VISIBLE light source (the sun disc in shot 1's window; the bedside lamp; the desk lamp).
- **No dark disc / halo round heads. No haze veil over a face, a label or a sign. No full-black frames** (the night is a readable blue; the
  dark brain house before 252 is a readable starlit blue).
- **Long holds need secondary life:** breathing, the eye's idle dart, city twinkle, motes, the clock's second-ish tick, Righty's snore +
  Zzz, Lefty's sway on the beat, the headlamp sweep, blinks (BLINKS, BLOB_BLINKS).
- **THE LOOP is seamless (675 -> 0).** 676 = 13 x 52 EXACTLY (LOOP_N 13, CYC_P 52; BEAT_P 26 = 69.23 BPM, 26 beats): periodic motion uses
  `cyc(f)` / `cycSin(f)` / `beatPh(f)` or is still at 0 and 676. At 676: C1hook, the "dusk" look, oneEyeAt(3, 676) == oneEyeAt(1, 0),
  clockAt.hours 44 == 20 (mod 12).

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/hotel/genwords.py). W / WF (start s / frames), WE / WEF (ends). Repeats
  suffixed: `your2` 64, `your3` 525, `sleep2` 179, `night2` 387, `in2` 299, `the2` 326, `half2` 337, `it2` 433, `it3` 472, `a2` 444, `a3`
  549, `weird2` 447, `weird3` 608, `brain2` 531. "facts." ends ~639.
- **Timeline + contracts: src/videos/hotel/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points, HT_PAL (DM_PAL /
  PS_PAL / BN_PAL / ... = compat aliases for the copied kits), CAMS / RIDE / KICKS / dofAt. **Its KIT COMPAT block (BEDROOM, BUBBLE_IN,
  CONSOLE_C, alarmAt, NIGHTLIGHT_C, sleepAt, hookAt, wakeAt) exists ONLY so the inherited dreams kits keep compiling: never use it in new
  code; the lead removes it after the merge.**
- **world.ts / Hotel.tsx (lead):** the pipeline (world.ts draws THE SUN / MOON DISC per look). Props `noHook` / `noCaptions` / `noWatermark`
  / `noOverlays` (THE FASTER STAMP + THE GUARD INSERT + THE HEAD WIPE) switch overlays off for stills; `dbg` camera (sets.ts; 8th value =
  roll).
- **glyph.ts (lead):** `drawSparkle`, `drawDot`, `drawPlate`, `drawCross`, `drawBadge`, `drawConfetti`, `drawBubble`, `drawThought`,
  `drawQuestion`, `drawTicks`, `drawPoof`, `drawPuff`, `drawStars`, `drawStamp`, `drawSpinner`, ...
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). **The room =
  the dreams bedroom (sets_bedroom + props_dm bedroom(): honey bed, patchwork quilt, star wallpaper, rug: NOT a hotel yet); BEAN = the dreams
  bed card via the compat block (it CANNOT draw one open eye yet: both eyes read asleep at frame 0); the brain house = rough boxes + gables;
  Lefty / Righty = the dreams crew kit re-dressed (cast_ht_chars); body draws the clock, fob, hanger, plates, desk lamp, meter, WAKE UP dome
  + plate as primitives + canvas plates; fx draws Zzz, droplet, creak, ticks, poof; ov_wipe / ov_faster / ov_insert are rough working
  overlays.** The first-pass cameras are rough: frame against the CONTRACT points. **Known first-pass issues (cam pass fixes): C1hook crops
  BEAN's head at the left edge; the gable plates are not yet readable in C2house (placeholder roofs); Righty's lying card is rough.**
- **References (READ-ONLY):** src/videos/dreams (the bedroom + BEAN-in-bed card + the crew kit + the wipe overlay; **in QA: read only**), the
  alarm FINAL modules (src/videos/alarm: BEAN in bed as ONE rolled card with the pillow + quilt drawn in it), past (round blob crew), bones
  (FOLLOW + poof + loop). Copy what you reuse INTO your sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| ROOM | (0,0,0) | 1, 3 | a cosy CLOSED generic hotel room (RM_X0..X1, back z RM_BACK_Z -1.5, ceiling): THE BED along x against the back wall (BED_X0..BED_X1, head at -x, tall padded HEADBOARD), BEAN in it (BEAN_BED_O, card at BEAN_CARD_Z -0.5; head BEAN_HEAD_BED lying / BEAN_SIT_HEAD sitting), THE WINDOW in the back wall (WINDOW_C [0.25,1.42], 1.0 x 0.9: sky + CITY skyline + the sun / moon IN it), THE DOOR (DOOR_C [1.35], .82 x 2.05) with THE HANGER (HANGER_C), THE NIGHTSTAND (NIGHTSTAND_C) + BEDSIDE LAMP (LAMP_C, LAMP_H) + KEY + FOB (KEY_C, KEY_TAG_C), THE WALL CLOCK (WALLCLOCK_C [-0.95,1.88], R .2), FOLLOW_C |
| BRAIN | (1000,0,0) | 2 | THE BRAIN HOUSE, a cut-away two-room dollhouse (BH_X0..X1 +-2, back z -1.2, front .6, floor .3, ceiling 2.3, ridges 3.3) on a grassy knoll under stars + far hills: the gable plates "LEFT" (PLATE_L_C) / "RIGHT" (PLATE_R_C) 1.5 x .5; LEFT room: LEFTY (LEFTY_L) in his CHAIR (CHAIR_C) behind THE DESK (DESK_C, top DESK_TOP .9) with WAKE_C dome + WAKE_LABEL_C plate, METER_C, DLAMP_C / DLAMP_BTN / DLAMP_HEAD, MUG_C, the round window SOUNDWIN_C, his empty bed LBED_C; RIGHT room: RIGHTY (RIGHTY_L) in RBED_C, RLAMP_C (off), RNIGHT_C |

## Shot table
| shot | frames | place | look | cameras (first pass) | words |
|---|---|---|---|---|---|
| 1 THE HOTEL ROOM | 0-244 | room | dusk -> night 98-122 | C1hook 0-136, glide, C1clock 156-222, RIDE push -> C1in 222-244 (HEAD WIPE 234-251) | Your first night in a new place, half your brain doesn't fully sleep. Seriously. That's why hotel sleep feels so bad. (THE BREATH 209-252) |
| 2 THE BRAIN HOUSE | 244-472 | brain | dark -> watch 252-262 | C2house 244-346, glide, C2desk 366-472 | Now the weird part. In studies, it's the left half. It stays on night watch... and if it hears a weird sound, |
| 3 THE HOTEL ROOM | 472-676 | room | night (SUN_FROM 1) -> dusk 646-662 | C3jolt 472-500, glide, C3meme 520-646, glide, C1hook 666-676 | it wakes you up faster. Your brain hired a security guard. Follow for more weird body facts. (+ loop tail) |

Kicks: 252 (lamp click), 463 (slam), 474 (jolt).

## Beat list (frame per key word; story.ts BEAT / WF)
your 0, first 8, night 17, (eye darts 26-50), new 29, place 34, **half 56** (eye pop + hook pulse), your2 64, brain 69, doesnt 77, fully 86
(toss 80-118), sleep 94, (TIME-LAPSE 98-122), **seriously 126** (deadpan 120-150), (both eyes open 156-212; clock 160-176), thats 157, why
164, **hotel 169** (droop 167-214), sleep2 179, (clock tick 182), feels 186, so 193, **bad 197**, (pause 209-252; push 222-244; wipe 234-251;
CUT 244), **now 252** (desk lamp + headlamp CLICK ON; dark -> watch 252-262), the 258, weird 262, part 269, in2 299, studies 305, its 320,
the2 326, **left 330** (plate bounce 324-329 + glow 330-348, wave 334-346), half2 337, it 367, stays 373, on 382, **night2 387** (duty, sweep
370-440), watch 395, (sip 398-422), and 424, if 429, it2 433, hears 436, (icons 440-468), a2 444, **weird2 447** (drip 447, needle jump
447-455, alert 446-452), creak 452, **sound 455**, (SLAM 458-470, lit 463; CUT 472) it3 472, (JOLT 474), **wakes 477**, you 483, up 487,
**faster 491** (stamp 484-512), your3 525, (insert 526-586) brain2 531, hired 540, a3 549, **security 551** (salute 545-576, ding 551), (turn
552-566), **guard 564**, (nod 568-580), **follow 586** (sign 584-590), for 596, more 601, weird3 608, body 617, facts 626, (poof 638-646, flop
642-654, eye shut 648-654, time-lapse 646-662), end 676.

## Key reads (at phone size; check in the named cameras)
- **0 (C1hook):** BEAN's whole face (ONE eye open, one asleep, the split mouth) + the hands on the quilt + the window's SETTING SUN DISC over
  city lights + the DO NOT DISTURB hanger, all below .36; the fob if it can read; nothing in the watermark corner.
- **56-150 (C1hook):** the eye pop ON 56; the time-lapse 98-122 (sun down, night up, the clock spinning); the deadpan face 126 whole.
- **156-212 (C1clock):** the wall clock + BEAN's face (both eyes up at it 160-176), the tick ON 182; THE DROOPY FACE 169-209 whole.
- **252 (C2house):** the whole house: Lefty's mitten ON the lamp button + the desk lamp + headlamp lighting up + Righty asleep in the dark
  right room + "LEFT" / "RIGHT" plates, in ONE frame.
- **330-346 (C2house):** "LEFT" >= 6 %, bouncing + glowing; Lefty's wave.
- **387-472 (C2desk):** Lefty's face + cap + headlamp; the sip; "WAKE UP" >= 6 %; the meter needle in the red 447-455 + the droplet / creak
  icons through the round window; the slam ON 463 with the mitten ON the dome.
- **474-512 (C3jolt):** BEAN bolt upright, face whole, hands on the quilt; "FASTER" >= 6 %, settled on 491, clear of his face.
- **525-586 (C3meme):** the whole MEME face + the hands on the quilt + the insert (Lefty's salute readable) beside his head (never over
  it); the turn to the lens + the nod.
- **590+ (C3meme):** the FOLLOW board screen-left of BEAN's head, whole.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, MIX_SAMPLES, ROOM, BRAIN, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, BEAT, PAUSE, HOOK_*; cyc / cycSin / beatPh,
  keys / k1, stampAt / settleAt / popOut; **room points** RM_*, BED_*, MATTRESS_Y, HEADBOARD_H, BEAN_CARD_Z, BEAN_BED_O, BEAN_HEAD_BED,
  BEAN_SIT_HEAD, QUILT_*, NIGHTSTAND_C / _W / _TOP, LAMP_C / LAMP_H, KEY_C, KEY_TAG_C / _W / _H, WALLCLOCK_C / _R, WINDOW_C / _W / _H, DOOR_C
  / _W / _H, HANGER_C / _W / _H, FOLLOW_C / _W / _H, ROOM_SUN_* / ROOM_MOON_*, WIPE_SCR, FASTER_SCR, INSERT_SCR; **brain points** BH_*,
  PLATE_L_C / PLATE_R_C / PLATE_W / PLATE_H, BLOB_H / BLOB_CHEST_Y, LEFTY_L, CHAIR_C, DESK_C / _W / _D / _H, DESK_TOP, WAKE_C / WAKE_R,
  WAKE_LABEL_C / _W / _H, METER_C / METER_R, DLAMP_C / DLAMP_BTN / DLAMP_HEAD, MUG_C, SOUNDWIN_C / _R, LBED_C, RBED_C / _W / _D, RMATTRESS_Y,
  RIGHTY_L, RLAMP_C, RNIGHT_C, BH_DARK_* / BH_WATCH_*; **anchors** beanBedAt / beanSoles, beanHeadAt(sit), clockPt, keyTagPt, lampPt,
  windowPt, hangerPt, Who2, leftySoles, rightyAt, deskPt, wakePt, wakeLabelPt, meterPt, deskLampPt, deskLampBtnPt, mugRestPt, soundWinPt,
  platePt(side), rightyLampPt; **state** blinkAt / BLINKS, blobBlinkAt / BLOB_BLINKS, **oneEyeAt** (open, other, dart, pop, toss, deadpan,
  clock, droop, split), **clockAt** (hours, spin, tick), **wipeAt**, **leftLampAt** (press, desk, head, click, right), **watchAt** (duty,
  wave, sweep, sip, alert, mugDown), **soundAt** (level, red, icons, drip, creak), **buttonAt** (press, lit, ring, slam), **plateAt** (l,
  glow), **snoreAt** (ph, zzz, stir), **jumpAt** (asleep, jolt, sit, hair, lines, faster, shake), **saluteAt** (on, k, salute, stare, turn,
  nod, ding), **endAt** (sign, grin2, nod, poof, flop, sleep, snug); HT_PAL; CAMS / RIDE / KICKS / camAt / dofAt.
- **sets (a):** Sets, RoomShell (sets_room), BrainShell (sets_brain); sets_layout ROOMD, BRAIND, worldSun, rigAt, inWatermark,
  inWatermarkBrain; looks LOOKS / SunKey; lightfx FXK / LightFx, lightfx_place RoomFx / BrainFx.
- **body / props / overlays (b):** Body, Props; clockBodyAt, wakeTopAt, lampBtnAt, meterTipAt; ov_wipe HeadWipe; ov_faster Faster; ov_insert
  GuardInsert.
- **cast / fx (c):** castAt, beanAt, Who ("bean" | "lefty" | "righty"), safeTurn, headAt, noseAt, eyesAt, openEyeAt, mouthAt, handAt,
  signAt, signHomeAt, headScr; cast_ht_chars htCharHead, htHandAt, htChars; fxAt.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"HALF YOUR / BRAIN STAYS / AWAKE" (hook), "DO NOT / DISTURB" (the hanger), "1st / NIGHT" (the key fob), "LEFT" / "RIGHT" (the gable
plates), "WAKE UP" (the desk plate), "FASTER" (the stamp), "Zzz" (fx, sleeping), "FOLLOW" (the sign), the captions (Hotel.tsx), the
watermark. No other words (no clock digits, no meter numbers, no room number, no hotel name, no labels on the water bottle, suitcase, mug,
cap or badge).

## Looks (looks.ts; first pass in place)
- **dusk** (1 0-98; 3 from 662 = THE LOOP): the low warm evening sun (ROOM_SUN 262 / 4), the SUN DISC in the window over the city, peach-gold
  sky, warm long light, blue shade, the bedside lamp on low.
- **night** (1 122-244, 3 472-646): cool moonlight (ROOM_MOON 274 / 14), the moon in the window, city lights twinkling, the bedside lamp's
  warm glow as fill. Readable blue, never black.
- **dark** (2, 244-252): the brain house before the click: cool starlight from the open front, Righty's tiny night-light; readable.
- **watch** (2, 252-262 ramp -> held): Lefty's desk lamp = the warm key in the LEFT room (BH_WATCH 200 / 30) + his headlamp glow; the RIGHT
  room stays dim blue.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/ht_<name>/videos/hotel/` (with videos/bridge and videos/common; entry
`src/sandboxes/ht_<name>/index.tsx`). Sandboxes: **ht_sets, ht_interior, ht_cast.** The merge base is **/home/user/lookmatch/hotel_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_ht*` / `lightfx_ht*`, `body_ht*` / `props_ht*` / `ov_*`,
  `cast_ht*` / `fx_ht*`).
- Do NOT edit story.ts, world.ts, Hotel.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/hotel (the lead's), src/videos/{dreams,past,bones,upside,babymem,stomach,alarm} or any other short (copy what you
  reuse INTO your sandbox), any other sandbox (**never src/sandboxes/dm_***), or src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT (OOM kills happened): stills in batches of <= 8, ONE render process at a time, scale 0.4.** Disk is tight (every bundle
  copies public/): delete your stills + any `remotion-webpack-bundle-*` YOU created (with TMPDIR=/home/user/remotion-tmp the bundle lands in
  /home/user/remotion-tmp itself: note the folder list before you render, and check the new one is yours: its bundle.js names YOUR sandbox
  path `sandboxes/ht_<name>`; delete only that one; never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or
  node_modules/.cache). Use PRIVATE still / script paths (never shared scratchpad scripts like st.sh).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | ht_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_room**, **sets_brain** (placeholders), sets_bedroom (the dreams placeholder kit), sets_ph, sets_kit, ... + new sets_ht*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_ht*) |
| b INTERIOR / PROPS + overlays | ht_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_ht* / props_ht*), `ov_*.tsx` (**ov_wipe.tsx**, **ov_faster.tsx**, **ov_insert.tsx**) |
| c CAST + FX | ht_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, cast_dm_bean / cast_dm_arm / cast_dm_eye (the dreams kits), **cast_ht_chars** (placeholder) + new cast_ht*), `fx.ts`, `fx_*.ts` (+ new fx_ht*) |
| lead | (src/videos/hotel) | `story.ts`, `world.ts`, `Hotel.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, sign, plate and held item has exactly ONE owner)
| prop / element | owner | notes |
|---|---|---|
| hotel room shell: carpet, walls (calm warm wallcovering + a teal accent wall behind the headboard), ceiling + a flush ceiling light (off), skirting, THE WINDOW frame + sill + glass + sheer + heavy curtains + tie-backs, THE DOOR (frame + leaf + a FLAT round knob, NO peephole text, no room number) | a | sets_room |
| the view in the window: dusk / night sky, the CITY SKYLINE (generic blocky towers, lit windows twinkling, no logos / signs / text), far stars | a | sets_room |
| a framed generic wall picture (an abstract hill, no text), a wall-mounted TV OFF (a plain black slab, no logo) if needed, a mirror without reflections | a | sets_room |
| THE SUN DISC + THE MOON DISC in the window (world.ts draws them from LookDef; a places them via looks) | a | looks.ts |
| brain house shell: THE KNOLL + grass + far hills + the starry night sky, the raised wooden base, back + side + middle walls (with the arched doorway), floors, ceilings, the cut-away front trim, the TWIN-GABLED thatched roof + gable fronts, THE ROUND WINDOW (SOUNDWIN_C frame + starry view), the left room's rug, a little framed star picture, a coat hook (nothing stick-like) | a | sets_brain |
| all light: sun / moon pools, the time-lapse sky race, city glow, haze, motes, rims, **the bedside lamp's glow**, **the desk lamp's glow (leftLampAt.desk) + the HEADLAMP's soft glow pool following headAt "lefty" (leftLampAt.head, watchAt.sweep; never a cone)**, Righty's night-light glow, **the LEFT plate's glow bloom (plateAt.glow)**, **the WAKE UP dome's red bloom (buttonAt.lit)**, the meter's red-zone bloom (soundAt.red) | a | lightfx / lightfx_place |
| THE BED (headboard, frame, base, mattress side) + the white duvet's FAR part + the teal runner + extra pillows behind his card | b | props |
| THE NIGHTSTAND + THE BEDSIDE LAMP (the object) + a water bottle (no label) + a glass (no straw), the luggage rack + closed suitcase, hotel slippers | b | props |
| THE ROOM KEY + its "1st NIGHT" FOB | b | body |
| THE "DO NOT DISTURB" HANGER (on the door knob) | b | body |
| THE WALL CLOCK (face, ticks, hands; clockAt) | b | body (clockBodyAt) |
| THE GABLE PLATES "LEFT" / "RIGHT" (plateAt.l) | b | body |
| THE DESK + LEFTY's CHAIR + Lefty's empty little bed + RIGHTY's BED (frame + headboard + the quilt's FAR part) + Righty's bedside table + LAMP (off) + the night-light object | b | props |
| THE DESK LAMP (base, round button, stem, shade; leftLampAt) | b | body (lampBtnAt) |
| THE SOUND-METER (face, arcs, needle; soundAt) | b | body (meterTipAt) |
| THE WAKE UP BUTTON (dome + base; buttonAt) + its "WAKE UP" plate | b | body (wakeTopAt) |
| THE HEAD WIPE overlay (wipeAt) | b | ov_wipe.tsx |
| THE SPEED LINES + THE "FASTER" STAMP overlay (jumpAt) | b | ov_faster.tsx |
| THE GUARD INSERT overlay (saluteAt; the porthole + the saluting Lefty + the ding sparkle) | b | ov_insert.tsx |
| BEAN (+ pyjamas, his pillow + THE DUVET's near part drawn in his card, the hair) + the one-eye face + the jolt + THE MEME + the FOLLOW sign + pole | c | cast (oneEyeAt / jumpAt / saluteAt / endAt; signAt) |
| LEFTY (+ security cap + star badge + HEADLAMP object) + THE COCOA MUG (in his mittens or resting at MUG_C) + RIGHTY (+ night-cap + its quilt's near part + pillow) | c | cast_ht_chars (watchAt / leftLampAt / buttonAt / snoreAt) |
| the "Zzz" (Righty; BEAN asleep 472-474 + after the flop), the eye-dart glints, the lamp click ticks, the DROPLET + CREAK icons, the meter boing ticks, the alarm ring lines on the slam, the jolt ticks + stars, the poof | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox ht_sets)
The sets_room / sets_brain / sets_layout / looks / lightfx / lightfx_place headers are the spec.
- **THE HOTEL ROOM:** a cosy generic cartoon hotel room, CLOSED, with a ceiling: calm warm walls, a teal accent wall behind the bed, carpet;
  THE WINDOW in the back wall framing the dusk / night CITY (the sun disc low in it in the hook window, frame 0); THE DOOR screen-right with
  the hanger (b's) on its knob. Calm wall behind the hook band. Leave the bed / nightstand / clock / FOLLOW spots clear. Replace the dreams
  bedroom placeholder entirely (no star wallpaper, no toy shelf).
- **THE BRAIN HOUSE:** a cosy cut-away dollhouse with two rooms + twin thatched gables on a grassy knoll under a starry sky with far hills;
  never a floating box, never anatomical. The gable fronts hold the plates (b's) clear of the roof edge.
- **Lightfx:** sun / moon pools, the time-lapses, city twinkle, motes, the bedside lamp; THE CLICK at 252 (the desk lamp warm key + the
  headlamp glow; Righty's room stays dark), the sweep, the blooms. Never a veil over a face or a label. Check the watermark corner in every
  camera, glides too.

### b. INTERIOR / PROPS + overlays (sandbox ht_interior)
The body.ts / props.ts / ov_wipe.tsx / ov_faster.tsx / ov_insert.tsx headers are the spec. The gag machines are yours: THE WALL CLOCK, THE
FOB, THE HANGER, THE GABLE PLATES, THE DESK LAMP, THE SOUND-METER, THE WAKE UP BUTTON; THE HEAD WIPE (night-blue + stars, never black),
FASTER, THE GUARD INSERT (Lefty's salute: ONE flat mitten at the brim, short bent sleeved arm: the placeholder's arm reads as a TUBE, rebuild
it). Every label >= 6 % at its camera, SETTLED on its word. Replace the dreams bedroom props with the hotel bed / nightstand / lamp.

### c. CAST + FX (sandbox ht_cast)
The cast.ts / cast_ht_chars.ts / fx.ts headers are the spec.
- **BEAN IN BED** (full pyjamas, long sleeves; ONE rolled card with the pillow + the white hotel duvet drawn in it, like the alarm / dreams
  shorts) WITH **ONE EYE OPEN** (his RIGHT, screen-left; oneEyeAt): the dart, the pop, the toss (head only), the deadpan, the clock look, THE
  DROOPY FACE, the split mouth; the JOLT bolt upright (jumpAt); THE MEME (stare, the turn to the lens, ONE nod); FOLLOW (right fist at chest
  height above the quilt, board screen-left, ONE piece), grin + nod, the POOF, flop back with the left eye drifting shut = THE LOOP. **Hands ON
  TOP of the quilt always. Rebuild the dreams card.**
- **LEFTY + RIGHTY** (round + wide blobs): Lefty's press ON 252, duty, wave ON "left", sweep, sip, alert, SLAM ON 463; Righty asleep with
  the snore + a stir. Keep THE INSERT's Lefty (b's overlay) on-model with yours: send b your colours / cap design.
- **FX:** see fx.ts. Never over eyes, never in the hook band 0-75 above .36, never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN's face whole (first pass crops his head at the left edge) + the sun disc + the hanger below .36 in 9:16 (the room is
  wide: the head is at x -0.85, the hanger at x 1.03).
- **C1clock:** the clock + BEAN's face; the push lands his head on WIPE_SCR at 234.
- **C2house:** the whole 4 m house in 9:16 with "LEFT" / "RIGHT" >= 6 % (plates 1.5 x .5) + Lefty's mitten on the lamp button ON 252.
- **C2desk:** "WAKE UP" >= 6 % + the meter + the round window + Lefty's face.
- **C3jolt / C3meme:** FASTER (FASTER_SCR) clear of the face; the meme face + the insert (INSERT_SCR) + the FOLLOW board in 9:16.
- **The loop glide 646-666** and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/hotel-short/audio/mix.wav, muxed by out/runhotel.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/dreams-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: the .py files ONLY; NOT its
  wavs, build.log or __pycache__) into **/home/user/hotel-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction (synth tones / noise
  only: the snores are SOFT SYNTH snores, no voice), no OS / app notification sound, no real hotel / elevator / lobby jingle, no recognisable
  melody of any real song, jazz standard, lullaby, ad, cartoon, film score, spy / heist theme (no "Pink Panther"-alike), game-show cue or
  security-alarm product sound.** ORIGINAL melodies + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 676, DUR 22.5333 s, N = 1081600 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1081600` and `abs(DUR - 676/30) < 1e-6`
  - **CUTS = [0, 244, 472, 676]**; cues keyed off this brief, story.ts BEAT / BLINKS / oneEyeAt / clockAt / wipeAt / leftLampAt / watchAt /
    soundAt / buttonAt / plateAt / snoreAt / jumpAt / saluteAt / endAt, and the beat grid below. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (21.51 s, mono, centred). Use voice.wav / words.json, **NOT any *_raw files**. The pause is already in it
  ("bad." ends ~209, "Now" 252).

**Output and checks:**
- Write **mix.wav: exactly 1081600 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1081600).

**THE SCORE: a cosy ORIGINAL LATE-NIGHT LOUNGE piece in a MAJOR key** at **69.23 BPM** (story BPM; BEAT_P 26 frames; **exactly 26 beats per
676-frame loop: beat b at b x 41600 samples**, so the loop is sample-exact; frame 0 = a downbeat). Soft warm RHODES (e-piano) chords +
melody, BRUSHED SNARE (swishes + soft taps), a round UPRIGHT BASS walking gently; a little vibraphone-ish sparkle allowed. The motif is
ORIGINAL (a lazy rising-then-sighing phrase).
- **Shot 1 (0-244):** the lounge groove, soft + sleepy; the time-lapse 98-122 a quick Rhodes run up + down; "Seriously." 126: a deadpan
  stop-beat (one dry brush tap); the droop 169-209: a sagging Rhodes bend down + a sad bass slide; THE BREATH 209-222 on Rhodes + brushes;
  the push + wipe 222-251 rise into a soft whoosh + shimmer.
- **Shot 2: after the lamp click 252 the groove turns into a SNEAKY TIPTOE "NIGHT WATCH" PIZZICATO** (still major-ish, same BPM: plucked
  pizzicato strings on staccato tiptoe eighths + the upright bass + soft brushes; playful, on-duty, never scary); "left half" 330: a proud
  little two-note lift; the sip 398-422: the tiptoe drops to bass alone for a beat; "weird sound" 447: the groove FREEZES (a held tremolo
  pizzicato note) under the drip + creak; the slam 463 hits on a beat.
- **Shot 3 (472-676):** the jolt 474 restarts the lounge groove a notch brighter; FASTER 491 a quick upward Rhodes glissando; THE MEME
  525-585: the music drops to a hushed held Rhodes chord + soft brushes (deadpan), the salute ding 551 + a tiny proud sting, the nod
  568-580 two soft bass "dum"s; FOLLOW 586 a bright little Rhodes sting; 646-676 the time-lapse back to dusk, building gently into frame
  0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy but soft hit ON frame 0 under the hook text, on stem_hit, peak in the first 40 ms: a warm low
thump + a bright Rhodes / vibe stab with a short sparkle tail. It is ALSO the loop landing: 662-675 builds into it.

**THE AMBIENCE (stem_amb):** THE HOTEL ROOM (0-244, 472-676): a DISTANT CITY HUM (low filtered noise + a faint traffic rumble, loop-safe at
0 / 676) + an occasional FAR CAR SWOOSH (a soft filtered-noise doppler pass: one ~40, one ~150, one ~600) + the air-con room tone; the
WALL CLOCK TICK (a soft wooden tick on every beat in the room shots, louder at the clock close-up 156-222; the time-lapses 98-122 / 646-662
rapid soft ticks). THE BRAIN HOUSE (2): a cosy night room tone + faint crickets outside the knoll; Righty's SOFT SYNTH SNORES all shot.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key word:
- your first night in a new place, half your brain doesn't fully sleep, seriously, that's why hotel sleep feels so bad
- now the weird part, in studies it's the left half, it stays on night watch, and if it hears a weird sound
- it wakes you up faster, your brain hired a security guard, follow for more weird body facts

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (244 is covered by the wipe's whoosh; 472 is a hard stop after
the slam's alarm bwoop into the room's sleepy hush). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to
silence.

| frame | cue |
|---|---|
| **0-55** | **THE HIT on frame 0** + city hum + clock ticks + the lounge groove; **SOFT SYNTH SNORES** (a slow filtered-noise "in" + a soft low tone "out", NO voice, quiet) from the sleeping half (BEAN's breath, every second beat); the eye darts 26-50 (two tiny "tik" glances); a far car swoosh ~40 |
| **56-97** | **"half" 56: the eye POP (a small bright "plip") with the hook pulse**; the toss 80-118 (soft pillow rustles, band-passed noise) |
| **98-155** | **THE TIME-LAPSE 98-122: a fast airy sweep + RAPID clock ticks + a Rhodes run; dusk -> night (the city hum shifts darker)**; **"Seriously." 126: deadpan stop-beat + one dry brush tap**; a far car swoosh ~150 |
| **156-222** | the clock close-up: ticks louder; **ON 182 the minute hand TICK (a crisp single "tock" with a tiny spring)**; **"hotel sleep feels so bad" 169-209: THE DROOP (a sagging Rhodes bend + a descending "wah"-free sad pluck slide)** |
| **222-251** | THE PUSH into his head (a rising airy whoosh) + THE HEAD WIPE 234-251 (a soft night "whoomf" + a starry shimmer at full cover 240-247); HARD CUT 244 under it; the iris opens 247-251 (a reverse shimmer) |
| **252-329** | **"Now" 252: THE LAMP CLICK ON (a crisp plastic-free switch "click" + a warm soft "hum-on" swell) + the headlamp's tiny second click 254 + a small camera kick -> THE TIPTOE PIZZICATO enters ON 252**; Righty's synth snores + crickets; Lefty's duty sit-up 256-270 (a little "ahem"-free two-note blip) |
| **330-397** | **"left" 330: the LEFT plate bounce + glow (a warm bright chime) + Lefty's wave 334-346 (two tiny pluck blips)**; "night watch" 387-395: the headlamp sweep 370-440 (a faint soft "vwmm" pan left / right, very quiet) |
| **398-446** | **THE COCOA SIP 398-422 (a cute SYNTH SIP BLIP: a short rising filtered-noise "slrp"-ish blip, NO voice, + a tiny contented "mm"-free warm tone)**; the mug set down 440-446 (a soft ceramic tok) |
| **447-471** | **"weird sound" 447-455: THE DRIPPING-TAP PLINK (a pure synth water-drop "plink" with a tiny ripple) ON 447 + a CREAK (a slow pitched-noise door creak, cute not horror) ON 452 + THE METER BOING (a springy "boing" as the needle jumps 447-450)**; the pizzicato freezes; Lefty's alert 446-452 (a tiny "dink"); **THE SLAM 458-463: a BIG CHUNKY BUTTON SLAM (a heavy padded "THUNK" + a plastic-free spring) ON 463 + THE ALARM "BWOOP" (a rising-falling synth siren-ish "bwoop-bwoop", two cycles, NOT a real alarm product sound) 463-472 + a small camera kick**; Righty's snore hiccups on 464 (the stir) |
| **472-524** | HARD CUT: the room hush (city hum) 472-474; **ON 474 THE JOLT (a springy quilt "flump" + a quick spring "boing-ish" + a small camera kick) + the lounge groove restarts brighter**; the speed lines 474-492 (a short whoosh); **"faster" 491: THE FASTER STAMP (a punchy stamp "thwack" + a WHOOSH ON 484-491 as it slams in)** |
| **525-585** | **THE MEME: the music hushes to a held Rhodes chord + soft brushes**; the insert puffs in 526-532 (a soft round "plip"); **the SALUTE 545-551 + THE "DING" ON 551 (a tiny bright bell "ding") + a short proud STING (three rising Rhodes notes) under "security guard"**; the turn 552-566 (a faint creak-free slow air tone); **the NOD 568-580: two soft deadpan bass "dum"s (down 574, up 580)**; the insert pops 580-586 (two soft "pff"s) |
| **586-637** | **"follow" 586: the FOLLOW sign "bloop" + a bright Rhodes sting**; the motif in full; grin + nod 600-616 (two soft taps) |
| **638-675** | **the POOF 638-646 (two soft "pff" puffs)**; the flop 642-654 (a soft pillow "pmf"); **THE TIME-LAPSE back to dusk 646-662 (the sweep + rapid ticks, night -> dusk city hum)**; snores resume ~656; **BUILD INTO frame 0's HIT (662-675: a short gentle Rhodes riser that lands ON frame 0) = THE LOOP** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (244 under the head wipe,
  472).
- **No black frames:** the night is a readable blue; the dark brain house before 252 is starlit blue; the head wipe is night-blue with
  stars + a cream rim.
- **THE BREATH (209-252):** the room keeps moving (breathing, the eye's idle, the clock, city twinkle, motes).
- **THE LOOP 675 -> 0:** every module draws as a function of the global frame (oneEyeAt / clockAt / jumpAt / endAt / blinkAt). Frame 675
  + 1 == frame 0. Periodic motion uses cyc() / beatPh() (LOOP_N 13 cycles of CYC_P 52 frames; 26 beats of BEAT_P 26).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or a sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache label / plate
  textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.ht.json 2>&1 | grep "sandboxes/ht_<name>" | grep -v TS6133`
- **Stills** (shared machine, MEMORY TIGHT: nice -n 15, <= 8 frames per call, ONE render at a time, scale 0.4; never pkill chrome):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/ht_<name>/index.tsx COMP=HotelShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/hotel/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it); `noOverlays` hides FASTER, the insert + wipe.
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll]}}'`, local to the
    shot's place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need and the bundle dir YOU created (see Sandboxes). Never delete anything else in
    /home/user/remotion-tmp or /tmp/remotion*.
- **Check frames:**
  - room hook + clock: 0, 1, 20, 30, 40, 56, 64, 80, 98, 104, 110, 116, 122, 126, 140, 156, 165, 175, 182, 190, 200, 212, 222, 230, 234,
    238, 242, 243
  - brain house: 244, 247, 250, 252, 254, 258, 262, 270, 300, 326, 330, 340, 366, 380, 395, 405, 418, 440, 447, 450, 455, 458, 463, 466,
    471
  - night jolt + meme + follow + loop: 472, 474, 476, 480, 484, 491, 500, 506, 512, 520, 526, 532, 545, 551, 560, 566, 574, 580, 586, 590,
    600, 620, 638, 642, 648, 654, 662, 666, 675 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
