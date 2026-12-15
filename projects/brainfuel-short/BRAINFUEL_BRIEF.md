# "Brainfuel" (YOUR BRAIN EATS YOUR FOOD: your brain is only 2 % of your body but eats 20 % of your energy; hard thinking barely costs extra, most of it is spent just STAYING SWITCHED ON): build brief (shared by all agents)

Comp **BrainfuelShort** (src/videos/brainfuel, Brainfuel.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 787
frames = 26.233 s**, mix **exactly 1259200 samples @ 48 kHz**. Voice /home/user/brainfuel-short/voice/{voice.wav, words.json} (25.23 s,
mono; the pause is already in it: "own." ends 260, "Now" 314; "facts." ends 751; **ignore every *_raw file**). Output
/home/user/brainfuel-short/brain_energy_2k.mp4 via **out/runbrainfuel.sh** (chunks out/chunks_brainfuel, seams on the cuts 0 / 342 / 544 /
787; 342 sits under THE BRAINY WIPE's full cover and may be dropped from STARTS).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more
detail). Mirrors "Hotel" (HOTEL_BRIEF.md) and the DREAMS_QA.md lessons: the same kit, pipeline, sandboxes and rules. **"Hotel" (HotelShort,
ht_qa) is in QA right now: never touch src/videos/{hotel,dreams,past,bones,upside,babymem,stomach}, src/sandboxes/ht_* (or any other short /
sandbox), and never pkill chrome.**

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Brainfuel.tsx): "YOUR BRAIN / EATS YOUR / FOOD"** ("FOOD" yellow), THREE lines, HOOK_SIZE 124,
   `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (never a fade-in), FOOD punches ON Brainy's second chomp at "two" 27 (HOOK_PULSE),
   fades 62-75, gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .33**. **Everyone: nothing important under it 0-75**:
   BEAN's face, BRAINY's face, the sandwich and the sun disc sit below **HOOK_CLEAR_Y .36** in C1hook. Captions off 0-50 (CAP_OFF).
2. **LENGTH 26.2 s**, 3 shots, 2 hard cuts (342 under THE BRAINY WIPE, 544), a gag on every key word. THE BREATH (260-314: the sun sinks,
   the glide to C1turn) is the only pause.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO thumbs-up.** Every arm turn through edge-on uses
  cast.ts **safeTurn** + shortest-path wrist blends. Prefer OPEN palms / fists / MITTENS. No point is planned.
- **Hand vocabulary.** BEAN:
  - HOLD: the SANDWICH in BOTH mittens at mouth / chest height; the PHONE in BOTH mittens at CHEST height, never in the lap.
  - TAP: ONE flat open mitten DOWN onto the lamp PUCK on the side table, at chest height (314, 750-758).
  - SWIPE: his LEFT flat open mitten up the phone screen, no thumb.
  - GRIP: only the FOLLOW pole, at chest height.
  - REST: on top of the cushion, at chest height.

  Brainy:
  - GRAB: a pie slice, at its chest / mouth height.
  - PALM: a flat open mitten ON the THINK dial's face.
  - SHRUG: both short bent arms out at SHOULDER height, open palms up.
  - HOLD: the price tag at shoulder height; the JUICE BOX in both mittens at mouth height.

  TA-DA / hello = short bent sleeved arms with OPEN palms at SHOULDER height. Nothing else.
- **SOFA RULES:** BEAN SITS UPRIGHT on the sofa in every living-room frame, a soft CUSHION + a folded BLANKET over his lap (drawn in his
  card), a LONG-SLEEVED hoodie with cuffs at both wrists. **Hands always at CHEST height or above; never at the belly, hips or crotch, never
  in the lap; transitions travel at chest height or above.**
- **NOTHING stick-, knob- or tube-shaped at belly / hip height.** The floor lamp's stem is HIDDEN behind the side table + the sofa arm (only
  the shade shows); the lamp switch is a flat round PUCK; the dial is a FLAT round face with a painted pointer (no knob, no lever); no
  joysticks, handles, pipes, hoses. **NO CABLES OR WIRES ANYWHERE: charging = THE FLOATING BATTERY ICON with a lightning bolt.**
- **BRAINY is a cute ROUND LILAC-GREY brain blob** (wider than tall, a few soft lazy squiggle lines on its top half, big cute eyes, rosy
  cheeks, stubby sleeved arms, round mittens with NO thumb bump, a little cream BIB). **NEVER pink, NEVER anatomical (no folds, tissue,
  stem, nerves), NEVER a tall capsule.** Hat-sized in the living room (on BEAN's head / on the sofa back at shoulder height); full blob size in
  THE CONTROL ROOM. Never directly behind anyone's hips.
- **Crew = round WIDE blobs.**
- **Food at mouth / chest height. No tongue anywhere** (open mouths are dark plum with no pink lower fill). **No nose-picking.** **No tall pink
  capsule silhouettes** (the FOLLOW sign is a horizontal board; no pink bolsters standing up). **No smoking, no alcohol** (Brainy's JUICE BOX
  is an orange carton with a short straw).
- **Eyes stay CUTE CARTOON EYES** (no half-lids, no spiral, no pinprick). **Arms never cross faces. Faces never cropped.**
- Generic only: **no logos, brands, app / platform UI** (the phone is a slab with soft generic tiles; no real-app icons), no currency
  symbols except the price tag's "$$$$".

## THE FACT (everyone must understand it)
1. The adult brain is ~2 % of body mass but uses ~20 % of the body's resting energy (Raichle ME & Gusnard DA, "Appraising the brain's energy
   budget", PNAS 2002).
2. **THE TWIST:** hard thinking raises it only a few % over the already-high resting cost; most of the budget just keeps the neurons READY
   (Raichle 2002; Raichle & Mintun, Annu Rev Neurosci 2006). Framed "barely costs extra" / "staying switched on". Sources:
   /home/user/brainfuel-short/SCRIPT.md.

How we show it:
- **THE LIVING ROOM (shot 1, 0-342, golden hour):**
  - Frame 0: BEAN upright on a cosy sofa at golden hour, the low SUN DISC in the big window, a BIG SANDWICH held at mouth height. BRAINY
    (hat-sized, ON his head) leans down taking a HUGE BITE. BEAN is SHOCKED.
  - THE BODY GAUGE "2%" on "two" 27.
  - THE ENERGY PIE (5 slices) floats beside his head. Brainy GRABS a whole slice on "eats" 99, and "20%" settles on "twenty" 107.
  - THE CALENDAR flips MON→TUE→WED→THU on "every single day" (158/168/178); the pie refills and Brainy grabs again each time.
  - THE PRICE TAG "$$$$" on "most expensive" 217-223, a ka-ching, and BEAN's jaw drops.
  - THE BREATH: the sun sinks below the sill (284-312). **ON "Now" 314 BEAN taps the lamp puck: THE FLOOR LAMP CLICKS ON** and he picks up
    the PHONE, whose screen glows blue.
  - THE PUSH into his head 326-342, under THE BRAINY WIPE 330-351 (a lilac iris); the hard cut 342 lands under it.
- **THE CONTROL ROOM (shot 2, 342-544):** Brainy's round cockpit inside his head, EVERYTHING ALREADY ON (monitors, bulbs).
  - "thinking really hard": Brainy turns the THINK dial to MAX (settled on "hard" 383, a kick). THE THINK INSERT (BEAN sweating over "2+2=?")
    shows top-right.
  - "barely costs extra": the ENERGY meter nudges 20→21 (394-397), "+1%" chip, then Brainy SHRUGS.
  - "staying switched on": Brainy yawns, but every monitor stays lit, and the "ON" neon sign glows up on "staying" 494.
- **THE LIVING ROOM (shot 3, 544-787, lamp light):**
  - "even while you scroll": BEAN scrolls, his face blank.
  - **THE MEME 597-692 "THE SCROLL FREEZE":** BEAN lowers the phone, turns to the LENS and holds a dead-still deadpan stare. Brainy is on the
    sofa back with THE BATTERY ICON (it charges on "phone charger" 631-640), sipping a juice box, smug. "NEVER UNPLUGS" stamp on "never" 657.
  - FOLLOW 692-698: the phone turns into the FOLLOW sign.
  - The poof 745-753, then THE NEXT MORNING 752-772: the lamp clicks off at 758, the sun rises, the calendar goes back to MON, a fresh
    sandwich, and Brainy hops back on his head and leans in. 787 == 0 (THE LOOP).

## THE 4 RULES (the channel's, binding)
1. **Frame 0 is a scroll-stopper:** the hook text, BEAN big and shocked, Brainy biting the sandwich, and the sun disc in the window, all
   readable at phone size. Motion from frame 1 (the chomp, crumbs, breathing, motes).
2. **A gag on every key word, on a still camera:**

   | words | frames | gag |
   |---|---|---|
   | two percent | 27-43 | gauge |
   | eats twenty percent | 99-124 | slice grab + "20%" |
   | every single day | 155-178 | calendar flips |
   | most expensive | 217-223 | tag + ka-ching |
   | Now | 314 | lamp click |
   | thinking really hard | 362-383 | dial to MAX + insert |
   | barely costs extra | 391-414 | meter 20→21, "+1%", shrug |
   | staying switched on | 494-516 | ON sign |
   | scroll | 564 | the swipes |
   | phone charger | 631-640 | battery charges |
   | never unplugs | 657 | stamp |
   | Follow | 698 | FOLLOW sign |
3. **Light with a visible cause:**
   - "golden": THE SUN DISC low in the window.
   - THE TURN 304-320: the sun dips below the sill, and the lamp click at 314 (the tap is in frame) brings "lamp": the warm lamp key plus the
     BLUE phone-screen glow on his face.
   - "ctrl": monitors, bulbs, the ON sign.
   - Back in "lamp" for shot 3, then the next-morning ramp to "golden" (752-772).
   - Never full black, no hard light shafts.
4. **FACES:** one feeling per line. **THE MEME only at the peak (597-692): "THE SCROLL FREEZE"** (freezeAt; the story.ts header): new vs
   every earlier short (not the night-guard nod, pillow-crease stare, bed-head reboot, totally-normal sip ...). No wink, no spiral eyes, no
   jaw drop in the meme (the jaw drop is "most expensive").

## Lessons (binding; HOTEL + DREAMS_QA + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4:
  - BEAN: the bite hold (0-66), the lowering (66-84), the sandwich onto the plate (296-304), the puck tap (304-314), the phone pickup
    (316-324), the swipes (546-602), the lower + turn (606-628), FOLLOW (692-745), the poof + the morning tap + the sandwich pickup (745-787).
  - Brainy: the bite, the slice grabs, the tag, the dial palm (358-392), the shrug (406-426), the yawn, the juice-box sips, the cheer.
- **No 1-frame pops / flips.** The pie pops in with an overshoot, the calendar pages CURL over 4 frames, the lamp eases on with an overshoot,
  and the needle springs. **FOLLOW: the phone morphs into the board + pole as ONE piece, scaling about his fist.** The POOF shrinks the whole
  sign uniformly; poof / pop circles are FILLED.
- **Labels appear only after the camera LANDS and are SETTLED on their word, >= 6 % of the frame height:**
  - "2%" (C1hook 26+), "20%" (C1pie 106+), the calendar day (C1pie: if it cannot reach 6 % tell the lead), "$$$$" (C1tag 222+)
  - "THINK" + "MAX" (C2room), the readout "20%" / "21%" + "+1%" (C2room 400+), "ON" (C2wide 494)
  - "NEVER UNPLUGS" (C3meme 656+), FOLLOW 698+

  No partial words on holds; no label cut by a frame edge or over a face.
- **Hands sit ON their contact points:**
  - the sandwich (cast) at biteAt
  - the slice (body `pieSliceAt`)
  - the puck (body `puckTopAt`)
  - the dial (body `dialFaceAt`)
  - the phone / FOLLOW pole (cast `signAt`)

  The pressing / gripping hand draws IN FRONT. Never offset locally.
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for the living room,
  `inWatermarkCtrl` for the control room). No sun, glint, label, lamp, calendar or bulb there.
- **No floating box sets:** the living room is CLOSED with a ceiling and the window shows sky + far rooftops; the control room is a CLOSED
  round cockpit with a ceiling + a big round window. Every set has a VISIBLE light source.
- **No dark halo round heads, no haze veil over a face / label / sign, no full-black frames.**
- **Long holds need secondary life:** breathing, chewing, motes, monitor scroll, bulb twinkle, blinks (BLINKS, BLOB_BLINKS), Brainy's
  sway.
- **THE LOOP is seamless (786 -> 0).** 787 is PRIME, so the loop grid is **LOOP_N 20 cycles of CYC_P 39.35 frames** (BEAT_P 19.675 = 91.5
  BPM, 40 beats). Periodic motion uses `cyc(f)` / `cycSin(f)` / `beatPh(f)` (never `f % CYC_P` with integers) or is still at 0 and 787.
  At 787 the state must equal frame 0:
  - camera C1hook, look "golden", lamp off, calendar on MON
  - biteAt(787) == biteAt(0): fresh sandwich up, Brainy on his head biting

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/brainfuel/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  - Repeats are suffixed: `your2` 46, `percent2` 116, `of2` 124, `your3` 127, `the2` 320, `most2` 449, `of3` 457, `energy2` 465, `is2`
    476, `you2` 560, `your4` 597, `brain2` 603, `is3` 610, `that2` 651, `weird2` 720, `body2` 729.
  - Gaps: own.→Now 260-314, part.→Thinking 343-362, on...→even 527-546, scroll.→Your 578-597, unplugs.→Follow 682-698.
- **Timeline + contracts: src/videos/brainfuel/story.ts.** Key everything off it. NEVER hard-code seconds.
  - Contents: the header, BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points, EN_PAL, CAMS / RIDE / KICKS
    / dofAt.
  - EN_PAL extends HT_PAL; PS_PAL / BN_PAL / ... = EN_PAL aliases for the copied kits.
  - **Its KIT COMPAT block (HT_POSE_F, ROOM / BRAIN, RM_* / BED_* / NIGHTSTAND_* / WALLCLOCK_C / DESK_* / WAKE_* / PLATE_* / DLAMP_* /
    SOUNDWIN_*, oneEyeAt / jumpAt / saluteAt / endAt, clockAt / leftLampAt / watchAt / soundAt / buttonAt / plateAt / snoreAt, BEDROOM /
    alarmAt / ...) maps the inherited hotel / dreams kits onto the new geometry so they keep compiling. Never use it in new code; the lead
    removes it after the merge.**
- **world.ts / Brainfuel.tsx (lead):** the pipeline (world.ts draws THE SUN DISC per look).
  - Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` switch overlays off for stills. `noOverlays` covers ov_labels,
    ov_think, ov_stamp and ov_wipe.
  - `dbg` camera (sets.ts; the 8th value = roll).
- **glyph.ts (lead):** `drawSparkle`, `drawPlate`, `drawStamp`, `drawPoof`, `drawBadge`, `drawSweat`, `drawDial`, `drawCalPage`, ...
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief).
  - The living room = the hotel room shell (sets_room) re-skinned with the living-room contract (no sofa yet in the shell).
  - THE CONTROL ROOM = sets_ctrl (an open cylinder + a window ring + bulbs).
  - Props = plain boxes (sofa, side table, lamp, plate, console, chair).
  - Body = primitives + canvas labels (pie wedges, calendar day, puck ring, dial + pointer, THINK plate, meter + readout, monitors, ON
    sign).
  - **BEAN = the hotel BED card FROZEN at HT_POSE_F 566 (a lying-bed pose in pyjamas, no sandwich, no phone): it must be REBUILT as a
    seated sofa card.**
  - Brainy = cast_en_brainy (a lilac blob + squiggles + bib; no held props yet).
  - fx = battery icon, crunch, click ticks, poof.
  - ov_labels / ov_think / ov_stamp / ov_wipe are rough working overlays.

  The first-pass cameras are rough: frame against the CONTRACT points.
- **References (READ-ONLY):** src/videos/hotel (in QA: read only). Seated BEAN: hotel/cast_bean.ts ("Catch This Yawn" seated BEAN) and
  asleep/sets_room (a sofa). The blob kit is hotel/cast_ht_chars. FOLLOW + poof + loop come from bones / hotel. Copy what you reuse INTO
  your sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| LIVING | (0,0,0) | 1, 3 | See below. |
| CTRL | (1000,0,0) | 2 | See below. |

**LIVING** is a cosy CLOSED living room (LV_X0..X1 ±2.6, back z LV_BACK_Z -1.5, front 4.5, ceiling 2.7).
- THE SOFA against the back wall (SOFA_X0 -1.2..X1 .95, z SOFA_Z0..SOFA_Z1 -.18, seat SEAT_Y .45, back SOFA_BACK_Y .98, arms .66).
- BEAN's card at BEAN_CARD_Z -.5: seat BEAN_SEAT_O, head BEAN_HEAD_SIT [-.6,1.3]; BEAN_CHEST_Y .95, BEAN_MOUTH_Y 1.2, CUSHION_Y .72.
- THE SIDE TABLE at screen-left: SIDE_C [-1.5,0,-.62], R .24, top .86. On it: PUCK_C, PHONE_REST, PLATE_C.
- THE FLOOR LAMP: LAMP_C [-1.78,0,-1.15], shade LAMP_SHADE at 1.45.
- THE WINDOW: WINDOW_C [.45,1.55], 1x1, SILL_Y 1.05.
- THE CALENDAR: CAL_C [1.25,1.6], .46x.56.
- THE PIE: PIE_C [.02,1.3,-.32], R .28, tilt 1.0.
- Brainy perches (scale .36): BRAINY_HEAD_PERCH and BRAINY_BACK_PERCH.
- FOLLOW_C [-.8,1.97,-.42], .85x.3.

**CTRL** is Brainy's round cockpit (CT_CENTER [0,0,-.4], CT_R 2.2, ceiling 2.95).
- THE CONSOLE: CONSOLE_C, 1.9x.5, top CONSOLE_TOP .62 = Brainy's chest.
- BRAINY_SEAT [0,0,-1].
- THE THINK DIAL: DIAL_C [-.55,.65,-.42], R .17, tilt .7. Its plate THINK_LABEL_C is .56x.18.
- THE ENERGY METER: METER_C [.55,1.02,-.55], R .3.
- THE ROUND WINDOW: CTWIN_C, R .72.
- MONITORS (8 rects on the curved wall).
- THE "ON" SIGN: ONSIGN_C [0,2.62], .9x.42.
- BULB_Y 2.82.

## Shot table
| shot | frames | place | look | cameras (first pass) | words |
|---|---|---|---|---|---|
| 1 THE LIVING ROOM | 0-342 | living | golden -> lamp 304-320 | C1hook 0-66, glide, C1pie 86-200, glide, C1tag 214-268, glide, C1turn 290-326, RIDE push -> C1in 326-342 (BRAINY WIPE 330-351) | Your brain is only two percent of your body... but it eats twenty percent of your energy. Every single day. It's the most expensive thing you own. (THE BREATH 260-314) Now the weird part. |
| 2 THE CONTROL ROOM | 342-544 | ctrl | ctrl | C2room 342-420, glide, C2wide 440-544 | Thinking really hard barely costs extra. Most of that energy is spent just staying switched on... |
| 3 THE LIVING ROOM | 544-787 | living | lamp (SUN_FROM 1) -> golden 752-772 | C3sofa 544-578, glide, C3meme 597-745, glide, C1hook 772-787 | even while you scroll. Your brain is basically a phone charger that never unplugs. Follow for more weird body facts. (+ loop tail) |

Kicks: 314 (lamp click), 383 (dial MAX).

## Beat list (frame per key word; story.ts BEAT / WF)

**Shot 1 (0-342):**
- your 0 (THE BITE), brain 8 (chomp), is 16, only 20
- **two 27** (FOOD pulse, second chomp, gauge 20-62), percent 33, of 43, your2 46, body 50
- (glide 66-86, sandwich lowered 66-84; pie pops in 88-96) but 90, it 96
- **eats 99** (SLICE GRAB 99-106), **twenty 107** ("20%" 100-146), percent2 116, of2 124, your3 127, energy 131 (gulp 112-140)
- **every 155** (flip 156), single 166 (flip 166), **day 176** (flip 176; refills 157/167/177; grabs 160/170/180; the pie pops away 196-204)
- (glide 200-214) its 207 (tag drop 210-216), the 214, **most 217**, **expensive 223** (KA-CHING), thing 239, you 245, own 250 (jaw 220-250)
- [THE BREATH 260-314: glide 268-290, the sun sinks 284-312, the sandwich onto the plate 296-304, the tap 304-314]
- **now 314** (LAMP CLICK + kick; "golden" -> "lamp" 304-320; phone 316-324, screen 318-326), the2 320, weird 323, part 331
- (PUSH 326-342; WIPE 330-351; CUT 342)

**Shot 2 (342-544):**
- (insert 354-422) **thinking 362**, really 374 (dial turn 364-383), **hard 383** (MAX + kick)
- **barely 391** (meter 394-397, bip 397, "+1%" 395-424), costs 402, extra 414 (shrug 406-426; dial back 424-440)
- (glide 420-440) most2 449 (yawn 452-492), of3 457, that 459, energy2 465, is2 476, spent 480, just 488
- **staying 494** (ON sign settled), switched 504, on 516 (pulse)
- (CUT 544)

**Shot 3 (544-787):**
- even 546 (swipes 546/554/560/564/572/582/590/597/602), while 554, you2 560, **scroll 564**
- (glide 578-597; Brainy hops 580-596) your4 597 (MEME 597-692; battery 599-605), brain2 603
- (lower 606-620, turn 612-628, stare 626-690) is3 610, basically 614, a 628
- **phone 631**, **charger 640** (bolt pulse 631-646; sips 636-652, 666-680), that2 651
- **never 657** (STAMP settled 656-690), unplugs 665
- **follow 698** (phone -> sign 692-698), for 709, more 714, weird2 720, body2 729, facts 737
- (poof 745-753; THE NEXT MORNING 752-772: lamp OFF 758, sun up, calendar -> MON, fresh sandwich; Brainy hops 760-776), end 787

## Key reads (at phone size; check in the named cameras)
- **0 (C1hook):**
  - BEAN's whole face (shocked) + Brainy's face biting the sandwich, held at his mouth height in both mittens.
  - The window's SUN DISC, all below .36; the hook text above.
  - Nothing in the watermark corner.
- **27-62 (C1hook):** the body gauge + "2%" clear of both faces.
- **99-200 (C1pie):**
  - The pie (5 slices) beside his head; the grab ON 99 with the slice in Brainy's mitten.
  - "20%" settled 107; the calendar day readable on each flip.
- **217-262 (C1tag):** "$$$$" >= 6 %; BEAN's jaw drop.
- **290-326 (C1turn):** the window with the sun sinking, the puck tap ON 314, the lamp shade lighting, and the phone glow on his face, in ONE
  frame.
- **362-420 (C2room):**
  - Brainy's face; its palm ON the dial; "THINK" + "MAX" >= 6 %.
  - The readout "20%" -> "21%" >= 6 %; "+1%"; the insert (never over Brainy's face); the shrug.
- **440-544 (C2wide):** every monitor + bulb lit through the yawn; "ON" >= 6 %, settled on 494.
- **597-692 (C3meme):**
  - BEAN chest-up: the phone lowered to his chest, the turn to the lens, the dead-still stare.
  - Brainy on the sofa back (shoulder height) with the juice box, the battery icon above it, and "NEVER UNPLUGS" above them (never over a
    face).
- **698+ (C3meme):** the FOLLOW board above / screen-left of BEAN's head, whole.
- **745-787:** the loop glide back to C1hook; 787 == 0.

## Contract exports (code against these names; the lead merges)

**story.ts (lead):**
- Constants: FPS, TOTAL, MIX_SAMPLES, LIVING, CTRL, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, BEAT, PAUSE, HOOK_*, LOOP_N / CYC_P / BEAT_P / BPM /
  BEAT_SAMPLES.
- Helpers: cyc / cycSin / beatPh, keys / k1, stampAt / popOut / wob, pair.
- **Living points:** LV_*, SOFA_*, SEAT_Y, BEAN_CARD_Z, BEAN_SEAT_O, BEAN_HEAD_SIT, BEAN_CHEST_Y / BEAN_MOUTH_Y / CUSHION_Y, SIDE_C / _R /
  _TOP, PUCK_C / _R, PHONE_REST, PLATE_C / _R, LAMP_C / LAMP_H / LAMP_SHADE, WINDOW_C / _W / _H, SILL_Y, CAL_C / _W / _H, PIE_C / _R / _TILT,
  BRAINY_LIV_SC, BRAINY_HEAD_PERCH, BRAINY_BACK_PERCH, FOLLOW_C / _W / _H, LIV_SUN_* / LIV_LAMP_*.
- **Screen spots:** WIPE_SCR, GAUGE_SCR, PCT_SCR, PLUS_SCR, THINK_SCR, STAMP_SCR.
- **Ctrl points:** CT_CENTER / CT_R / CT_CEIL / CT_BACK_Z, BLOB_H / BLOB_CHEST_Y, CONSOLE_C / _W / _D / _H / CONSOLE_TOP, BRAINY_SEAT,
  DIAL_C / _R / _TILT, THINK_LABEL_C / _W / _H, METER_C / _R, CTWIN_C / _R, MONITORS, ONSIGN_C / _W / _H, BULB_Y, CT_KEY_*.
- **Anchors:** beanSeatAt, beanHeadPt, puckPt, phoneRestPt, platePt, lampShadePt, windowPt, calPt, piePt, consolePt, dialPt, thinkLabelPt,
  meterPt, ctrlWinPt, onSignPt, monitorPt(i), brainySoles(id, t), brainyScale(id).
- **State functions:**
  - blinkAt / BLINKS, blobBlinkAt / BLOB_BLINKS
  - **biteAt** (lean, chomp, bites, chew, hold, high, plate, fresh, shock)
  - **pieAt** (on, n, grab, gulp, refill, day; PIE_GRABS)
  - **dayAt** (page, curl, day, next; DAYS)
  - **tagAt** (on, swing, ka, jaw)
  - **sunAt** (up, set)
  - **lampAt** (press, on, click)
  - **thinkDialAt** (palm, turn, max, insert, sweat)
  - **meterAt** (pct, shown, needle, bip, plus1, chip)
  - **monitorsAt** (on, ph, sign, yawn, hum)
  - **scrollAt** (held, screen, swipe, n, lift; SWIPES)
  - **batteryAt** (on, level, bolt, charge)
  - **freezeAt** (scroll, lower, turn, stare, juice, sip, smug, stamp)
  - **followAt** (sign, sparkle, grin, nod, poof, cheer)
  - **brainyAt** (onHead, hop, glaze, shrug, yawn, proud)
  - **labelsAt** (gauge, pct, plus1)
  - **wipeAt**, **beanMoodAt**
- EN_PAL; CAMS / RIDE / KICKS / camAt / dofAt.

**sets (a):**
- Sets: RoomShell (sets_room) for "living", CtrlShell (sets_ctrl) for "ctrl".
- sets_layout: LIVD (+ ROOMD compat), CTRLD, worldSun, rigAt, inWatermark, inWatermarkCtrl.
- looks: LOOKS (golden / lamp / ctrl), SunKey.
- lightfx: FXK / LightFx; lightfx_place: RoomFx / BrainFx.

**body / props / overlays (b):**
- Body, Props.
- Contacts: pieSliceAt(i), puckTopAt(t), dialFaceAt(t), meterTipAt(t), readoutAt().
- Overlays: ov_wipe HeadWipe, ov_labels Labels, ov_think ThinkInsert, ov_stamp Stamp.

**cast / fx (c):**
- castAt, beanAt, Who ("bean" | "brainy"), safeTurn.
- headAt, noseAt, eyesAt, openEyeAt, mouthAt, handAt, signAt, signHomeAt, headScr.
- cast_en_brainy: brainyHead, brainyHand, brainyCards.
- fxAt.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
- Hook: "YOUR BRAIN / EATS YOUR / FOOD".
- Overlays: "BODY" + "2%" (the gauge), "20%" (the pie label), "+1%" (the chip), "2+2=?" (the insert's worksheet), "NEVER UNPLUGS" (the
  stamp).
- The calendar: "MON" "TUE" "WED" "THU" (+ "FRI" "SAT" "SUN" in the morning flip).
- "$$$$" (the price tag).
- The control room: "THINK" (the plate), "MAX" (the dial), "ENERGY" (the meter), "20%" / "21%" (the readout), "ON" (the sign).
- "FOLLOW" (the sign), the captions, the watermark.

No other words (no numbers on the calendar, no text on the monitors, the phone, the juice box or the bib).

## Looks (looks.ts; first pass in place)
- **golden** (shot 1 0-304; shot 3 from 772 = THE LOOP): the low warm sun (LIV_SUN 262 / 7) with THE SUN DISC low in the window, long warm
  window patches, blue shade, haze + motes.
- **lamp** (shot 1 320-342; shot 3 544-752): blue hour outside; the FLOOR LAMP as the warm key (LIV_LAMP 215 / 32) from screen-left; the
  phone's cool BLUE glow on BEAN's face (while scrollAt.screen). Readable, never dark.
- **ctrl** (shot 2): cool monitor-blue fill, warm bulb rims (CT_KEY 75 / 38), the ON sign's pink bloom, the round window's warm view.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/en_<name>/videos/brainfuel/` (with videos/bridge and videos/common; entry
`src/sandboxes/en_<name>/index.tsx`). Sandboxes: **en_sets, en_interior, en_cast.** The merge base is **/home/user/lookmatch/brainfuel_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes:

  | agent | new-file prefixes |
  |---|---|
  | a | `sets_en*` / `lightfx_en*` |
  | b | `body_en*` / `props_en*` / `ov_*` |
  | c | `cast_en*` / `fx_en*` |
- Do NOT edit story.ts, world.ts, Brainfuel.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state
  value story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch any of these:
  - src/videos/brainfuel (the lead's)
  - src/videos/{hotel,dreams,past,bones,upside,babymem,stomach} or any other short (copy what you reuse INTO your sandbox)
  - any other sandbox (**never src/sandboxes/ht_***)
  - src/Root.tsx

  **Never pkill chrome.**
- **MEMORY IS TIGHT (OOM kills happened): stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **Disk is tight** (every bundle copies public/). Delete your stills and any `remotion-webpack-bundle-*` YOU created:
  - With TMPDIR=/home/user/remotion-tmp the bundle lands in /home/user/remotion-tmp itself.
  - Note the folder list before you render. Check that the new one is yours: its bundle.js names YOUR sandbox path `sandboxes/en_<name>`.
  - Delete only that one. Never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache.
- Use PRIVATE still / script paths (never shared scratchpad scripts).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | en_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_room** (the living room placeholder), **sets_ctrl** (placeholder), sets_ph, sets_kit, ... + new sets_en*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_en*) |
| b INTERIOR / PROPS + overlays | en_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_en* / props_en*), `ov_*.tsx` (**ov_wipe**, **ov_labels**, **ov_think**, **ov_stamp**) |
| c CAST + FX | en_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_kit, cast_dm_arm / cast_dm_eye, **cast_ht_bean** (the placeholder BEAN), **cast_en_brainy** (placeholder) + new cast_en*), `fx.ts`, `fx_*.ts` (+ new fx_en*) |
| lead | (src/videos/brainfuel) | `story.ts`, `world.ts`, `Brainfuel.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, sign, plate and held item has exactly ONE owner)
| prop / element | owner | notes |
|---|---|---|
| living room shell: honey wood floor, warm cream walls + a sage accent wall behind the sofa, ceiling + a flush ceiling light (off), skirting, THE BIG WINDOW (frame, sill, glass, a light sheer + curtains + tie-backs), a framed abstract picture (no text), a bookshelf-free calm wall behind the hook band | a | sets_room (living) |
| the view in the window: golden-hour / blue-hour sky + FAR ROOFTOPS (roofs / roofsDk; no logos, no text) | a | sets_room |
| THE SUN DISC (world.ts draws it from LookDef; a places it via looks; it sinks 284-312 + rises 752-772 via sunAt) | a | looks.ts |
| control room shell: the curved navy-plum wall, teal floor, ceiling, brass bands, THE ROUND WINDOW (ring + a warm view), THE WALL BULBS (twinkle) | a | sets_ctrl |
| all light: sun pools + window patches, haze, motes, rims; **the floor lamp's warm glow (lampAt.on)**; **the phone's blue screen-glow on BEAN's face (scrollAt.screen)**; the monitors' blue fill; the bulbs' warm glow; **the ON sign's pink bloom (monitorsAt.sign)**; the readout's green glow; the battery bolt's glow pool | a | lightfx / lightfx_place |
| THE SOFA (frame, seat + back cushions, arms, a throw pillow) + the round rug + a potted plant | b | props |
| THE SIDE TABLE + THE FLOOR LAMP (the object: shade + hidden stand) + THE PLATE | b | props |
| THE CONSOLE (body, top, flat light dots + flat square buttons) + BRAINY's CHAIR | b | props |
| THE ENERGY PIE (plate, 5 slices, the gap, the refills; pieAt) | b | body (pieSliceAt) |
| THE WALL CALENDAR (pages, curl flips; dayAt) | b | body |
| THE LAMP PUCK (lampAt.press / on) | b | body (puckTopAt) |
| THE THINK DIAL (face, bezel, painted pointer, "MAX") + its "THINK" plate (thinkDialAt) | b | body (dialFaceAt) |
| THE ENERGY METER (face, "ENERGY", needle, the "20%" / "21%" readout; meterAt) | b | body (meterTipAt, readoutAt) |
| THE MONITORS (bezels + always-on screens; monitorsAt) | b | body |
| THE "ON" NEON SIGN (board + neon letters; monitorsAt.sign) | b | body |
| THE BRAINY WIPE overlay (wipeAt) | b | ov_wipe.tsx |
| THE BODY GAUGE + "2%", the "20%" label, the "+1%" chip (labelsAt) | b | ov_labels.tsx |
| THE THINK INSERT (porthole + BEAN chest-up + the "2+2=?" worksheet + sweat; thinkDialAt.insert / sweat) | b | ov_think.tsx |
| THE "NEVER UNPLUGS" STAMP (freezeAt.stamp) | b | ov_stamp.tsx |
| BEAN (+ hoodie + joggers + hair; THE CUSHION + BLANKET over his lap drawn in his card) + every face + pose | c | cast (beanMoodAt / biteAt / lampAt / scrollAt / freezeAt / followAt) |
| THE SANDWICH (held, the bite gap, on the plate, the FRESH one) | c | cast (biteAt) |
| THE PHONE (held at chest, screen tiles, swipes) + its morph into THE FOLLOW SIGN (board + pole ONE piece) | c | cast (scrollAt / followAt; signAt) |
| BRAINY (+ bib) + THE GRABBED PIE SLICE (from the moment it leaves the plate) + THE PRICE TAG "$$$$" (tagAt) + THE JUICE BOX + straw (freezeAt.juice / sip) | c | cast_en_brainy |
| THE BATTERY ICON (batteryAt), crumbs + crunch ticks (biteAt), the gulp crumbs + refill sparkles (pieAt), the ka-ching sparkle (tagAt.ka), the lamp click ticks (lampAt.click), the dial sweat drops (thinkDialAt.sweat), the meter bip ticks (meterAt.bip), the optional "20%" chip by Brainy in shot 3 (meterAt.chip), the FOLLOW sparkle, THE POOF, the fresh-sandwich sparkle | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox en_sets)
The sets / sets_room / sets_ctrl / sets_layout / looks / lightfx / lightfx_place headers are the spec.
- **THE LIVING ROOM:** rebuild the hotel-room placeholder into a cosy generic living room, CLOSED, with a ceiling: THE WINDOW in the back
  wall screen-right of BEAN with the sun IN it, low over far rooftops, and a calm wall behind the hook band. Leave the sofa / side table /
  calendar / pie / FOLLOW spots clear. No hotel stuff: no door hanger, no headboard, no city towers.
- **THE CONTROL ROOM:** a cosy, closed, round retro-futuristic cockpit: curved wall, ceiling, the big round window (a warm sunset-ish view of
  soft clouds: never an eyeball, never anatomical), the bulb row. Make the cockpit BUSY but readable.
- **Lightfx:**
  - THE TURN 304-320: the sun patches slide up + fade; the lamp click 314; the phone glow.
  - The next-morning ramp 752-772.
  - The control room's always-on glows; the ON sign bloom on 494.

  Never a veil over a face or a label. Check the watermark corner in every camera, glides too.

### b. INTERIOR / PROPS + overlays (sandbox en_interior)
The body.ts / props.ts / ov_*.tsx headers are the spec.

The gag machines are yours: THE PIE, THE CALENDAR, THE PUCK, THE THINK DIAL + plate, THE ENERGY METER, THE MONITORS, THE ON SIGN, and the
four overlays.
- Every label >= 6 % at its camera, SETTLED on its word.
- The dial is a FLAT face with a painted pointer; the lamp's stand is hidden.
- No knobs, levers, cables or pipes.
- The pie reads as a PIE CHART you could eat (5 equal slices, cut lines clear).

### c. CAST + FX (sandbox en_cast)
The cast.ts / cast_en_brainy.ts / fx.ts headers are the spec.
- **BEAN ON THE SOFA:** rebuild the frozen hotel bed card as ONE seated card (cushion + blanket over his lap drawn in it; hoodie, long
  sleeves; the reference is hotel/cast_bean.ts's seated BEAN).
  - THE BITE: shocked, the sandwich at his mouth in both mittens.
  - The moods per line (beanMoodAt).
  - The sandwich onto the plate; the TAP on the puck ON 314; the phone pickup.
  - THE SCROLL; THE MEME (lower, turn to the lens, dead-still stare).
  - FOLLOW: the phone morphs into the sign; a proud grin + nod.
  - THE POOF; the morning tap + the fresh sandwich up to his mouth = frame 0.
  - **Hands at chest height or above, always.**
- **BRAINY:**
  - Living room: hat-sized ON his head, the bite, the slice grabs + gulps, the price tag pride; the hop to the sofa back (580-596) and back
    (760-776).
  - Control room: full size at the console, the PALM on the dial, the shrug, the yawn.
  - THE MEME: the juice box, the sips, smug; the cheer.
  - Keep THE INSERT's BEAN (b's overlay) on-model with yours: send b your colours.
- **FX:** see fx.ts. Never over eyes, never in the hook band 0-75 above .36, never in the watermark corner, never cut by a frame edge. **The
  battery icon never has a cable or plug.**

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN + Brainy + the sandwich + the sun disc below .36, the gauge clear of the faces.
- **C1pie / C1tag:** the pie, the calendar and BEAN's face in one 9:16 frame; "$$$$" >= 6 %.
- **C1turn:** the window + the puck + the lamp shade + BEAN in one frame; the push lands his head on WIPE_SCR at 330.
- **C2room / C2wide:** "THINK", the readout and "ON" >= 6 %; the insert clear of Brainy.
- **C3meme:** BEAN, Brainy, the battery, the stamp and the FOLLOW board without overlap.
- **The loop glide 745-772** and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/brainfuel-short/audio/mix.wav, muxed by out/runbrainfuel.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/hotel-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: the .py files ONLY; NOT its
  wavs, mix.wav, stems, build.log or __pycache__) into **/home/user/brainfuel-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction** (synth tones /
  noise only: chomps, gulps and yawns are SYNTH blips). No OS / app notification or phone-UI sound, no real cash-register product sound, no
  recognisable melody of any real song, funk classic, ad jingle, cartoon or game-show cue. ORIGINAL melodies + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 787, DUR 26.2333 s, N = 1259200 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1259200` and `abs(DUR - 787/30) < 1e-6`
  - **CUTS = [0, 342, 544, 787]**. Key the cues off this brief, the beat grid below, and these story.ts exports: BEAT, BLINKS, biteAt,
    pieAt, dayAt, tagAt, sunAt, lampAt, thinkDialAt, meterAt, monitorsAt, scrollAt, batteryAt, freezeAt, followAt, wipeAt. Frame f = sample
    `f * 1600`.
- Voice = ../voice/voice.wav (25.23 s, mono, centred). Use voice.wav / words.json, **NOT voice_raw.wav / words_raw.json**. The pause is
  already in it ("own." ends 260, "Now" 314).

**Output and checks:**
- Write **mix.wav: exactly 1259200 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1259200).

**THE SCORE:**
- **The beat grid: 91.5 BPM** (story BPM; BEAT_P 19.675 frames). **Exactly 40 beats per 787-frame loop: beat b at b x 31480 samples**
  (BEAT_SAMPLES), so the loop is sample-exact. Frame 0 = a downbeat. 787 is prime: do NOT round the beat to whole frames; place notes on the
  sample grid.
- **The groove is a bouncy ORIGINAL SNACK-TIME FUNK in a MAJOR key:** a chunky CLAVINET riff (muted, wah-free, staccato), a SLAP-ish synth
  bass (plucky, octave pops), light drums (a tight kick, a snappy snare, closed hats with a swung sixteenth feel). The motif is ORIGINAL (a
  hungry little "nom-nom" call-and-response between the clav and the bass).
- **Shot 1 (0-314):**
  - The groove, bright and munchy.
  - The calendar flips 155-178: three quick clav stabs on the flips.
  - "most expensive" 217-223: the band hits a fat unison stab on the ka-ching.
  - THE BREATH 260-314: the groove thins to bass + hats as the sun sinks, with a slow downward filter sweep.
- **From the lamp click 314, the funk turns into a HUSHED HUMMING "ALWAYS-ON" SYNTH PAD** (a warm sustained pad with a slow filter breath,
  plus a soft TICK-TOCK PULSE on every beat: a filtered wood-block-ish tick alternating with a lower tock). Same BPM and key centre: the
  clav motif returns quietly, muffled, as a memory.
  - THE PUSH + WIPE 326-351: a soft rising shimmer + a lilac "whoomf" at full cover; the hard cut 342 sits under it.
- **Shot 2 (342-544):**
  - The always-on pad + tick-tock with a low MONITOR HUM bed.
  - The dial turn 364-383: a rising pitch ramp ending on a small hit at MAX 383.
  - "barely" 391-397: everything ducks for a tiny "bip".
  - The shrug 406-426: a two-note "meh" bass slide.
  - The yawn 452-492: the pad sags a semitone and comes back.
  - "staying switched on" 494: a warm pad swell + a soft neon buzz-glow.
- **Shot 3 (544-787):**
  - The pad + tick-tock, a lazy scroll groove (soft kick + hats on the off-beats).
  - THE MEME 597-692: drop to a near-silent held pad.
  - "phone charger" 631-640: the BWEE-DUN charging tone.
  - "never unplugs" 657: the STING (bright, short) and then a RECORD-STOP SILENCE gap (music to zero over ~4 frames, held ~0.35 s, the
    voice untouched).
  - The music returns under FOLLOW 698 as the funk riff, softly.
  - The next-morning 752-787 brightens back into the FULL FUNK, building into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy CRUNCH-BITE hit ON frame 0 under the hook text, on stem_hit, peaking in the first 40 ms: a
crisp bread-crunch (short bright filtered-noise bursts with a crackle) + a warm low thump + a clav stab. It is ALSO the loop landing: 772-786
builds into it.

**THE AMBIENCE (stem_amb):**
- THE LIVING ROOM golden (0-314, 772-787): a soft warm room tone + faint far birds-free outdoor air (filtered noise), loop-safe at 0 / 787.
- THE LIVING ROOM lamp (314-342, 544-772): a cosier room tone + the faint lamp hum.
- THE CONTROL ROOM (342-544): a MONITOR HUM bed (a soft 2-tone electrical hum + tiny data chirps, quiet) + the bulbs' faint buzz.

**Voice on top:**
- Duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration.
- Never mask a key word:
  - your brain is only two percent of your body, but it eats twenty percent of your energy, every single day, it's the most expensive thing
    you own
  - now the weird part, thinking really hard barely costs extra, most of that energy is spent just staying switched on
  - even while you scroll, your brain is basically a phone charger that never unplugs, follow for more weird body facts

**Cuts and the loop:**
- Gate everything at the hard cuts with a 3-4 ms gate.
- 342 is covered by the wipe's whoomf.
- 544 is a hard switch from the control room hum to the living room's lamp hush + the first swipe swish.
- **THE LOOP:** the last 0.3 s flows into frame 0's crunch. No hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-26** | **THE CRUNCH-BITE HIT on frame 0** + the funk groove + room tone; **chomp blips** (short pitched "nom" synth blips) on Brainy's chews 4-40 |
| **27-98** | "two" 27: Brainy's second chomp blip + the gauge pop (a soft "plip"); the pie pops in 88-96 (a bubbly pop) |
| **99-150** | **"eats" 99: the PIE-SLICE "SCHWIP"** (a quick bright filtered-noise swipe up + a tiny pluck) as Brainy grabs the slice; the "20%" label pop 100-106; the GULP 112-140 (a low synth "glk" + chomp blips) |
| **155-204** | **THE CALENDAR FLIPS ON 156 / 166 / 176** (crisp paper-flip swishes: short band-passed noise flicks) + the refill pops 157 / 167 / 177 + a schwip on each grab 160 / 170 / 180; the pie pops away 196-204 |
| **210-274** | the tag drops 210-216 (a little ribbon swish + a soft "tink"); **"expensive" 223: THE KA-CHING** (a synth register: two bright bell partials + a drawer-slide thunk, all synthesized); the jaw drop 220-250 (a descending slide-whistle-free synth "bwoo") |
| **260-313** | THE BREATH: the funk thins; the sun sinks 284-312 (a slow warm downward filter sweep); the sandwich onto the plate 296-304 (a soft ceramic tap) |
| **314-341** | **"Now" 314: THE LAMP CLICK** (a crisp switch click + a warm soft "hum-on" swell) **+ the switch to the always-on pad + tick-tock**; the phone screen 318-326 (a soft airy glass "shimmer-on", no UI sound); THE PUSH 326-342 (a rising airy whoosh) + THE BRAINY WIPE 330-351 (a lilac "whoomf" + sparkles; HARD CUT 342 under it) |
| **342-390** | the iris opens 346-351 (a reverse shimmer); **monitor hum** bed in; the insert puffs in 354-360 (a soft pop) + sweat plinks 362-418; **THE DIAL RATCHET 364-383** (a quick clicky ratchet run, rising pitch) **with the MAX hit + kick ON 383** |
| **391-440** | **"barely" 397: THE METER "BIP"** (a tiny clean sine blip, + a second higher one as 20→21) + the "+1%" chip pop 395-400; the shrug 406-426 ("meh" bass slide); the dial eases back 424-440 (a soft reverse ratchet) |
| **440-543** | the yawn 452-492 (a soft synth "yawn" pitch-bend pad, NO voice); **"staying" 494: THE ON SIGN glow-up (a neon buzz swell)**; the gentle hum pulse after 516 |
| **544-596** | HARD CUT 544: the lamp hush; **PHONE SWIPE SWISHES on every SWIPES frame 546 / 554 / 560 / 564 / 572 / 582 / 590** (short soft airy swishes, slightly varied); Brainy's hop 580-596 (a boing-free soft "bwip") |
| **597-656** | THE MEME: the battery icon pops in 599-605 (a soft pop); the swipes 597 / 602; the lower + turn 606-628 (near silence, a faint cloth rustle); **"phone charger" 631-640: THE CHARGING "BWEE-DUN"** (a rising sine "bwee" + a satisfied two-note "dun" chord); the juice-box sips 636-652 / 666-680 (soft synth slurp-free straw bubbles) |
| **657-697** | **"never" 657: THE STING + RECORD-STOP SILENCE** (the stamp slam on 656-657: a bright sting, then the music stops dead for ~0.35 s; the voice continues); the stamp out 690-696 (a soft whoosh) |
| **698-751** | **"Follow" 698: the phone -> sign sparkle** (a bright little twinkle) + the funk riff back, softly; the nod 706-722; Brainy's cheer 702-740 |
| **745-787** | THE POOF 745-753 (a soft puff); THE NEXT MORNING 752-772: **the lamp click OFF 758**, rapid calendar flips (4 quick swishes, FRI→SAT→SUN→MON), the sun-rise shimmer, a fresh-sandwich sparkle 756-762, Brainy's hop back 760-776; the full funk builds into frame 0's crunch (THE LOOP) |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.en.json | grep -v TS6133 | grep -E 'videos/brainfuel|en_'
```

It must print nothing. tsconfig.en.json includes src/videos/brainfuel and src/sandboxes/en_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/en_<name>/index.tsx COMP=BrainfuelShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/brainfuel/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time.
- Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook | 0 / 27 / 50 |
| the pie | 99 / 107 / 160 / 176 |
| the tag | 223 |
| THE TURN | 300 / 314 / 322 |
| the wipe | 334 / 342 / 348 |
| the dial | 383 |
| the meter | 400 |
| the shrug | 414 |
| the yawn | 470 |
| the ON sign | 500 |
| the scroll | 564 |
| THE MEME | 600 / 640 / 660 / 680 |
| FOLLOW | 710 |
| the poof | 749 |
| the morning | 765 |
| the loop | 786 |
