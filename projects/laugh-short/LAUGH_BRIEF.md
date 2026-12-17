# "Laugh" (YOU ALMOST NEVER LAUGH ALONE: people laugh about 30 times more with others than by themselves (Provine & Fischer 1989). THE TWIST: most laughs aren't even about jokes: scientists secretly listened to real-life laughter and only about ONE IN FIVE laughs came after something funny; the rest followed lines like "see you later!" (Provine 1993). Laughing isn't for jokes: it's how your brain says "I like you."): build brief (shared by all agents)

Comp **LaughShort** (src/videos/laugh, Laugh.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 805 frames =
26.83 s**, mix **exactly 1288000 samples @ 48 kHz**. Voice /home/user/laugh-short/voice/{voice.wav, words.json} (25.83 s, mono; the pause
is already in it: "yourself." ends 137, "Now" 191; "facts." ends 772; **ignore every *_raw file**). Output
/home/user/laugh-short/laugh_alone_2k.mp4 via **out/runlaugh.sh** (chunks out/chunks_laugh, seams on the cuts 0 / 300 / 502 / 708 / 805).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail;
every module's LEAD PLACEHOLDER header is the build spec for that module). Mirrors "Mosquito" (MOSQUITO_BRIEF.md) and every QA lesson
(PLANEFOOD_QA.md, BRAINWASH_QA.md, BRAINFUEL_QA.md, HOTEL_QA.md, EARS_QA.md, MOSQUITO_QA.md if present): the same kit, pipeline, sandboxes
and rules.
**"Mosquito" (MosquitoShort) is in QA in src/sandboxes/mq_qa: never touch src/videos/{mosquito,ears,planefood,brainwash,brainfuel,hotel,
dreams,past,bones,upside,babymem,stomach}, src/sandboxes/mq_* (or any other short / sandbox), and never pkill chrome.**

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Laugh.tsx): "YOU RARELY / LAUGH / ALONE"** ("ALONE" yellow), three lines, HOOK_SIZE 124,
   HOOK_WORD_GAP 0.2 em. **Fully visible ON FRAME 0**, ALONE punches ON "alone" 31 (HOOK_PULSE), gone by **HOOK_OUT 75**. Top HOOK_TOP
   .125, bottom ~HOOK_BOTTOM .33. **Nothing important under it 0-75:** every face, the HA letters and THE SUN DISC sit below **HOOK_CLEAR_Y
   .36** in C1hook. Captions off 0-51 (CAP_OFF).
2. **LENGTH 26.8 s**, 4 shots, 3 HARD cuts (300 "Scientists", 502 "The rest?", 708 the pause before "Follow"). The pause 137-191 (THE
   BREATH: the glide to C1turn while THE CLOUD drifts toward the sun) is the only long pause.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO thumbs-up, no bumps on fists.** Every arm turn
  through edge-on uses `safeTurn` / shortest-path wrist blends. Open palms / fists / MITTENS only. **The phone is tapped with the WHOLE
  mitten** (never a finger). No pointing anywhere.
- **Arms SHORT, BENT, SLEEVED** (no long tan arm curves; no long upright arm tubes with knob tips, also not in surprise poses). PIP's
  bye-bye wave = an OPEN mitten at SHOULDER height; the laugh pats + the "JOKES?" shrug at CHEST height; arms never cross a face; **no arm
  shoulder drawn on a NEARER card**.
- **Hands never at the lower belly / hips / crotch;** every transition at CHEST height or above. **Nothing stick-, knob- or tube-shaped at
  belly height** (THE BENCH has FLAT wide armrests on SOLID side panels; the poufs are fat round cushions).
- **HELD ITEMS at chest height or above:** THE PHONE (both mittens, chest), THE CLIPBOARD (flat, chest), THE CRAYON (fat, short, held FLAT:
  never a pen pointing up), the FOLLOW sign. Juice in plain cups, no straws.
- **THE SCIENTISTS** = two ROUND WIDE cute blobs (lab coats, goggles, BIG ROUND OVER-EAR HEADPHONES with **NO cable**), BEHIND THE BUSH,
  screen-right of the friends: **never behind anyone's hips**. No microphones, no poles, no cables.
- **LAUGHING = closed crescent eyes + a wide CLOSED smile curve (or a small filled dark "D" with NO teeth / tongue / inside), shoulders
  bouncing, round "HA" letters.** Never a wide open mouth. No tongue. No nose-picking, no tall pink capsules, no smoking, no alcohol, no
  brands / logos (THE PHONE: a plain rounded slab, no logo, no icons, no text), no hoses / pipes / cables / cords / straws, no tube or worm
  fx. BEAN's normal RED cartoon nose.

## THE FACT (everyone must understand it)
- **~30x:** in laughter diaries people laughed ~30 times more often with others than alone (Provine RR & Fischer KR, "Laughing, smiling,
  and talking: relation to sleeping and social context in humans", Ethology 1989;83:295-305).
- **~1 in 5:** in ~1,200 overheard real-life laugh episodes only ~10-20 % of the comments before a laugh were even remotely funny; most were
  ordinary lines ("I'll see you guys later", "I know!") (Provine RR, "Laughter punctuates speech", Ethology 1993;95:291-298; Provine,
  Laughter: A Scientific Investigation, 2000).
- **Social signal:** laughter works mainly as a bonding signal (Provine 2000; Dunbar RIM et al., Proc R Soc B 2012).
- On screen: "never laugh alone" = BEAN deadpan with his phone vs the laughing friends behind him; "thirty times more" = the HA PILE +
  "x30" vs BEAN's ONE tiny lone "ha"; "aren't about jokes" = "JOKES?"; "secretly listened" = THE SPIES behind the bush; "one in five" = THE
  JOKE COUNTER (5 bubbles, ONE joke star) + "1 IN 5"; "see you later" = THE NOTHING JOKE; "I like you" = hearts linking the friends + the sun
  coming back + "I LIKE YOU".

## THE 4 RULES (the channel's, binding)
1. **A strange fact building to ONE twist:** you rarely laugh alone (x30) -> most laughs aren't about jokes (1 in 5) -> the rest: "see you
   later!" -> (twist) laughing is how your brain says "I like you".
2. **CAMERA:** 3 cuts; travel, LAND, then the key word on a STILL camera: never laugh alone 17-31, thirty times more 69-86, other people
   96-102, by yourself 114-118, Now 191, aren't even about jokes 247-266, secretly listened 322-334, one in five 422-430, something funny
   462-472, see you later 550-564, isn't for jokes 605-616, I like you 672-686, Follow 717. Glides >= 18 frames, eased, never through anything.
3. **LIGHT:** GOLDEN HOUR park, a LOW warm SUN DISC just above the rolling hills behind the friends, long shadows toward the lens (frame 0)
   -> **THE TURN (C1turn, the cause in frame): a BIG SOFT ROUND CLOUD drifts over the sun 171-191, covering it ON "Now" 191** -> cool blue
   "SECRET SPY" SHADE (look "golden" -> "shade" 178-196; faces bright, never murky) for the bush + the counter + THE MEME -> **"I like you"
   (C3heart, the cause in frame): THE CLOUD SLIDES OFF 662-680, the disc bursts back out ON 672, warm gold floods back** (look "shade" ->
   "golden" 664-682) -> FOLLOW + THE LOOP golden = frame 0. No hard light shafts, no full-black frames.
4. **THE MEME only at the peak (529-592): "THE NOTHING JOKE"** (new: no group laugh burst, no deadpan clipboard reveal in any earlier
   short): the three friends on the blanket; PIP waves bye-bye (open mitten, shoulder height, 538-566) and says "SEE YOU LATER!" (a speech
   bubble, settled ON "see" 550); the group EXPLODES laughing ON "later" 564-566 (crescent eyes, closed grins, bouncing, a burst of HA
   letters); behind the bush SCI B slowly FLIPS the clipboard to the lens 568-576 ("NOT FUNNY" tag settled 575) and gives the camera ONE slow
   DEADPAN look 578-600; BEAN, blank 564-576, gets it and JOINS LATE 578-584 (his own HA burst 580).

## Lessons (binding)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the phone hold + taps (0-300, 708-805), the laugh pats (every shot),
  the shrug (268-292), the listen mittens (326-390, 406-500), the scribble + crayon (346-391, 440-480), PIP's wave (538-566), THE FLIP
  (568-576), FOLLOW (708-792), the phone back in both mittens (778-792).
- **No 1-frame pops / flips; no ghost torso or blink in-betweens.** Labels pop with an overshoot. **FOLLOW: board + pole appear as ONE piece
  scaling about his RIGHT fist; ONE round LIGHT poof (>= FOLLOW_W x 0.65, opaque, then FILLED puffs) swallows both ON 774.**
- **Labels appear only after the camera LANDS, SETTLED (exactly 1, no blur, no scaling) on their key word, >= 6 % of the frame height:**
  "x30" (C1x30 68+), "JOKES?" (C1jokes 265+), the joke counter (all settled by 420), "1 IN 5" (C2count 421+), "SEE YOU LATER!" (C3meme
  549+), "NOT FUNNY" (575+), "I LIKE YOU" (C3heart 671+), FOLLOW (C4follow 716+). **Captions never on a label / bubble** (CAP_Y per range).
- **No prop covers a face** (the phone, the clipboard, the sign, the bubbles, the HA letters, the hearts: never over an eye or a mouth).
- **The light's cause stays in frame** at both turns (C1turn: the sun + THE CLOUD + the friends; C3heart: the friends + the sun + THE CLOUD
  sliding off).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark`). No sun, cloud, label, HA
  letter or heart there.
- **No floating box sets:** the park is closed by the hills, hedges, round trees + sky. THE SUN DISC is the light source.
- **No dark halo round heads, no haze veil over a face / label.** Long holds need secondary life (breathing, the laugh bounce, the HA
  letters, motes, the cloud's puff, blinks: BLINKS / FRIEND_BLINKS / SCI_BLINKS).
- **Captions never hang across a cut** (Laugh.tsx CAP_ISSUES must stay empty).
- **THE LOOP is seamless (805 -> 0).** **LOOP_N 23 cycles of CYC_P 35 frames** (BEAT_P 17.5 = 102.86 BPM, 46 beats). Periodic motion uses
  `cyc(f)` / `cycSin(f)` / `beatPh(f)` (never `f % CYC_P`) or is still at 0 and 805. At 805 == frame 0: camera C1hook, look "golden", the
  sun free (cloud parked screen-right), no sign, BEAN deadpan with the phone in both mittens, PAL + PIP laughing.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/laugh/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  - Starts: you 0, almost 7, never 17, laugh 24, alone 31, you2 51, laugh2 56, about 62, thirty 69, times 77, more 86, with 91, other 96,
    people 102, than 109, by 114, yourself 118, now 191, the 197, weird 201, part 209, most 231, laughs 239, arent 247, even 254, about2
    259, jokes 266, scientists 306, secretly 322, listened 334, to 343, people2 346, laughing 355, in 367, real 371, life 379, and 402, only
    408, about3 414, one 422, in2 427, five 430, laughs2 439, came 449, after 455, something 462, funny 472, the2 502, rest 507, stuff 529,
    like 538, see 550, you3 561, later 564, laughing2 593, isnt 605, for 612, jokes2 616, its 638, how 644, your 648, brain 652, says 660,
    i 672, like2 679, you4 686, follow 717, for2 728, more2 732, weird2 740, body 748, facts 756 (ends 772).
  - Pauses: alone.->You 44-51, yourself.->Now 137-191 (THE BREATH), part.->Most 220-231, jokes.->Scientists 284-306, life...->and 391-402,
    funny.->The 485-502, rest?->Stuff 520-529, later!->Laughing 577-593, jokes.->It's 633-638, you.->Follow 695-717.
- **Timeline + contracts: src/videos/laugh/story.ts.** Key everything off it. NEVER hard-code seconds. Contents: the header, BEAT, SHOTS,
  CUTS, LOOK_RAMPS, SUN_FROM, the contract points, the state functions, the palettes (LG_PAL; EYE_PAL / RL_PAL / TN_PAL / BN_PAL = LG_PAL for
  the shared kits), CAMS / RIDE / KICKS / dofAt. **No compat block.**
- **world.ts / Laugh.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (covers ov_labels,
  ov_bubbles, ov_stamp); the `dbg` camera (sets.ts; 8th value = roll).
- **glyph.ts (lead):** drawSparkle, drawPlate, ... (reads BN_PAL = LG_PAL).
- **Placeholders (all compile + render; every owned module is a LEAD PLACEHOLDER with a BUILD header):**
  - sets_park = lawn, path ring, meadow, rolling hills, hedges, round trees, THE ROUND BUSH (lumps), THE SUN DISC + THE CLOUD cards
    (SUN_DIST, CLOUD_DIST, cloudDirAt). lightfx_place = ParkFx (sun bloom dimmed by sunAt.glow, motes, bench + blanket pools).
  - props = THE BENCH (box seat + cushion + back + SOLID side panels with FLAT armrests), the gingham BLANKET, three POUFS, basket, cups.
  - BEAN + PAL + PIP = the seated card kit (cast_lg_bean): per-shot seats (seatAt / seatK), the phone, crescent laugh eyes, laugh pats,
    shrug, PIP's wave + bob + beanie, FOLLOW. THE SCIENTISTS (cast_lg_sci) = rough blobs with coats, goggles, headphones, the clipboard +
    crayon + flip. fx = HA letters (rise / pile / solo / bursts / late), stamp dust, hearts + link + burst, FOLLOW sparkle + poof. ov_* =
    rough working overlays.
  - The first-pass cameras are rough (the lead's cam pass reframes): frame against the CONTRACT points.
- **References (READ-ONLY):** src/videos/mosquito (the seated kit, the blobs, labels, stamp, FOLLOW + poof + loop), src/videos/planefood.
  Copy what you reuse INTO your sandbox under your own prefix.

## Place (one world offset)
| place | offset | shots | what |
|---|---|---|---|
| PARK | (0,0,0) | 1-4 | lawn x -9..9, hedges z -7.5, hills z -60 (crest el 2.2 deg). THE BENCH [-0.45, 0, -0.08] 1.4 x 0.62 (seat 0.45, back 1.05, armrests 0.64): BEAN x -0.78 (card z 0, head ~[-0.78, 1.3]) in shots 1 + 4. BLANKET [0.6, 0, -2.35] 2.5 x 1.7. POUFS r 0.21, top 0.45: BEAN's [0.02, 0, -2.3] (empty in 1 + 4), PAL [0.58, 0, -2.45], PIP [1.14, 0, -2.3] (card planes = pouf z + 0.05). BASKET [-0.42, 0, -2.85], CUPS [-0.12, 0, -2.9]. ROUND BUSH [2.05, 0, -3.75] r 0.78, top 1.0. SCI A [1.78, 0.42, -4.2], SCI B [2.38, 0.42, -4.2] (hidden step 0.42). CLIP [2.38, 1.04, -4.0] 0.34 x 0.42. FOLLOW board [-1.24, 1.96, 0.18] 0.8 x 0.3. Sun bearing 266 / el 15 (disc el 4.6); shade key 262 / 40. CLOUD +7.5 deg bearing (screen-right of the sun at rest), el 6.2, r 4.2 deg |

## Shot table
| shot | frames | look | cameras (first pass) | content |
|---|---|---|---|---|
| 1 | 0-300 | golden -> shade 178-196 | C1hook STILL 0-42 -> glide 42-62 -> C1x30 STILL 62-140 -> THE BREATH glide 140-164 -> C1turn STILL 164-226 -> glide 226-246 -> C1jokes STILL 246-300 | frame 0: BEAN ALONE on the bench with his phone (deadpan), PAL + PIP laughing on the blanket behind (HA letters), the low sun disc; ALONE 31; the HA PILE 62-146 + **"x30" slams ON 69**; BEAN's ONE tiny "ha" 112-136; THE CLOUD over the sun 171-191, **"Now" 191 = cool shade**, BEAN looks up 192-214; **"JOKES?" ON 266** + the friends' shrug 268-292; **HARD CUT 300** |
| 2 | 300-502 | shade | C2spy STILL 300-388 -> glide 388-406 -> C2count STILL 406-502 | THE SPIES rise over THE BUSH 302-318 (tiptoe), **"secretly listened" 322-334**: mittens to the headphones, SCI B scribbles 346-391; THE JOKE COUNTER: 5 bubbles pop in 407-419 (BEAN now on his pouf with the friends, little laugh bursts per pop), **"1 IN 5" ON 422**, the joke-star bubble glows ON "something funny" 462-478 (the others dim), bubbles pop away 490-500; **HARD CUT 502** |
| 3 | 502-708 | shade -> golden 664-682 | C3meme STILL 502-640 -> glide 640-660 -> C3heart STILL 660-708 | "The rest?" calm smiles 502-528; **THE MEME 529-600** (wave 538-566, "SEE YOU LATER!" ON 550, **BURST ON 564-566**, **FLIP 568-576 + "NOT FUNNY"**, DEADPAN 578-600, BEAN late 578-584); the lone joke-star bubble drifts in 598-612 and **POPS ON "jokes" 616**; hearts 640-708; **"I like you" 672: THE CLOUD slides off, gold floods back, the heart link + burst, "I LIKE YOU"**; **HARD CUT 708** |
| 4 | 708-805 | golden | C4follow STILL 708-778 -> THE LOOP glide 778-800 -> C1hook 800-805 | BEAN back on the bench, phone in his LEFT mitten; FOLLOW rises 709-714 (settled 716, ON "Follow" 717), grin + nod 720-736, friends laughing behind; **POOF ON 774** (770-784); phone back in both mittens + deadpan 778-798 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
| frame | beat |
|---|---|
| 0 | THE SCROLL-STOPPER: BEAN deadpan on his phone, the friends laughing behind, golden sun disc, hook text; phone tap 10 |
| **17-31** | **"never laugh alone"** (ALONE pulse 31) |
| **51-86** | **"you laugh about thirty times more"**: the HA PILE grows 62-102, **"x30" settled 68 (ON 69)** + dust |
| **91-118** | **"with other people than by yourself"**: the pile held; BEAN's ONE lone "ha" 112-136 (droops) |
| 137-191 | THE BREATH: glide to C1turn, THE CLOUD drifts over the sun 171-191 |
| **191** | **"Now"**: the sun covered, golden -> shade; BEAN looks up 192-214 |
| **231-266** | **"most laughs aren't even about jokes"**: **"JOKES?" settled 265 (ON 266)**, the shrug 268-292 |
| **300-334** | HARD CUT + **"Scientists secretly listened"**: the peek 302-318, the listen 326-390 |
| **346-391** | "to people laughing in real life": SCI B scribbles |
| **402-430** | **"and only about one in five"**: bubbles 407-419, **"1 IN 5" settled 421 (ON 422)** |
| **462-472** | **"after something funny"**: the joke-star bubble glows, the others dim |
| **502-528** | HARD CUT + **"The rest?"** |
| **529-600** | **THE MEME "THE NOTHING JOKE"** ("see" 550: the bubble; "later" 564: THE BURST; 568-576 THE FLIP + "NOT FUNNY"; 578-600 DEADPAN; BEAN late 578-584) |
| **593-616** | **"Laughing isn't for jokes"**: the lone joke-star bubble POPS ON 616 |
| **638-686** | "It's how your brain says... **I like you**": hearts 640+, **672: the cloud slides off, gold floods back, the link + burst, "I LIKE YOU"** |
| **708-717** | HARD CUT + **"Follow"**: sign settled 716 |
| 773-805 | THE POOF 774, the phone back, deadpan, glide back to C1hook = frame 0 |

## Key reads (at phone size)
- C1hook: BEAN's face + the phone + both friends' faces + the HA letters + the sun disc below .36; nothing in the watermark corner.
- C1x30: the pile + "x30" over the friends' side, clear of every face; BEAN's tiny "ha" beside his head. C1turn: the sun + THE CLOUD + BEAN
  + the friends in ONE frame. C1jokes: the friends + "JOKES?" above them.
- C2spy: both scientists' faces + headphones over the bush + the clipboard. C2count: the three friends + the bubble row + "1 IN 5" (bubbles
  above, the label below the row, neither over a face) + the spies behind.
- C3meme: the three friends + PIP's wave + the bubble near PIP + SCI B + clipboard screen-right + "NOT FUNNY" beside it. C3heart: the three
  friends + the sun + THE CLOUD sliding off + "I LIKE YOU".
- C4follow: the FOLLOW board whole, clear of faces, the left edge and the watermark.

## Contract exports (code against these names; the lead merges)
- **story.ts state (t = seconds):** `phoneAt` {bean, one, glow, tap}, `laughAt(t, who)` (0..1 per Sitter), `laughBounce(t, who)`, `haAt`
  {group, pile, solo, burst, lateBean}, `stampAt(t)` (the "x30" scale), `cloudAt` {x, cover, puff}, `sunAt` {glow, up}, `jokesAt` {label,
  shrug, nope}, `spyAt` {sci, peekA, peekB, tiptoe, listen, nod, scribble}, `clipboardAt` {held, flip, deadpan, write, label}, `BUBBLE_TEXT`,
  `STAR_I`, `bubbleK(t, i)`, `bubblesAt` {n, label, star, dim, out, pop, jokePop, jokeIn}, `memeAt` {rest, wave, bubble, burst, flip, stare,
  blank, beanLate, label}, `heartsAt` {on, link, burst}, `followAt` {sign, sparkle, grin, nod, poof, reset}, `beanMoodAt` {deadpan, look,
  tiny, blank, laugh, grin}, `friendMoodAt(t, who)` {laugh, shrug, rest, wave, warm}, `labelsAt` {x30, jokes, oneIn5, notFunny, meme, iLike},
  `blinkAt`, `friendBlinkAt`, `sciBlinkAt`.
- **story.ts anchors (world):** `seatAt(who, id)`, `headRestPt(who, id)`, `beanHeadPt`, `beanEarPt(side)`, `bushPt`, `sciPt(who)`,
  `clipPt`, `followPt`, `blanketPt`, `beanOnBench(id)`; the constants (PK_*, BENCH_*, SEAT_Y, BENCHBACK_Y, ARMREST_Y, BEAN_BENCH_X,
  BLANKET_*, POUF_*, BASKET_C, CUPS_C, BUSH_*, SCI_*, CLIP_*, FOLLOW_*, CLOUD_*), the overlay spots STAMP_SCR / JOKES_SCR / ONEIN5_SCR /
  BUBBLES_SCR / MEME_SCR / NOTFUNNY_SCR / ILIKE_SCR.
- **sets (a):** `PARKD`, `worldSun`, `rigAt`, `shadeAt`, `inWatermark`, `inWatermarkOf`; sets_park `ParkShell`, `SUN_DIST`, `CLOUD_DIST`,
  `cloudDirAt`; lightfx `fkAt`, lightfx_place `loopT`, `hookW`, `cornerK`.
- **props / overlays (b):** props self-contained; ov_kit `textW`, `placeBox`, `Word`, `hits`; ov_bubbles `bubbleRow` (ov_labels keeps
  "1 IN 5" below it).
- **cast (c):** `headAt(id, t, who)`, `handAt(id, t, side, who)`, `phoneAt3`, `signAt`, `signHomeAt`, `signPoofAt`, `clipAt`, `headScr`,
  `beanAt`, `castAt`, `Who`; cast_lg_bean `seatK`, `SITTERS`, `Sitter`, `signCenter`; cast_lg_sci `sciCards`, `sciHeadAt`, `clipAt`.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"YOU RARELY / LAUGH / ALONE" (hook), "HA" (the fx letters), "x30" (lowercase x), "JOKES?", the bubbles "HI!" / "OK!" / (the joke star: NO
words) / "I KNOW!" / "SEE YOU LATER!", "1 IN 5", "SEE YOU LATER!" (THE MEME bubble), "NOT FUNNY", "I LIKE YOU", "FOLLOW", the captions, the
watermark. No text on the phone, the clipboard sheet (scribble lines only), the bench, the blanket, the cups, the basket, the coats.

## Looks (looks.ts; first pass in place)
- **golden** (shot 1 to 178; shot 3 from 682; shot 4 = THE LOOP): low warm sun (266 / 15), the SUN DISC just over the hills (disc el 4.6),
  long shadows toward the lens, blue shade, haze + motes.
- **shade** (shot 1 from 196; shots 2 + 3 to 664): THE CLOUD over the sun: a cool, BRIGHT blue "secret spy" shade (key 262 / 40, soft
  shadows), the disc dimmed behind the cloud (its gold rim), faces bright, never murky.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/lg_<name>/videos/laugh/` (with videos/bridge and videos/common; entry
`src/sandboxes/lg_<name>/index.tsx`). Sandboxes: **lg_sets, lg_interior, lg_cast.** The merge base is **/home/user/lookmatch/laugh_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes: a `sets_lg*` / `lightfx_lg*`; b `props_lg*` / `ov_*`; c `cast_lg*` /
  `fx_lg*`.
- Do NOT edit story.ts, world.ts, Laugh.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch: src/videos/laugh (the lead's), src/videos/{mosquito,ears,planefood,brainwash,brainfuel,hotel,dreams,past,bones,upside,
  babymem,stomach} or any other short, any other sandbox (**never src/sandboxes/mq_***), src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT: stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **DISK IS FULL-ish (the architect's first still run hit ENOSPC):** always set REMOTION_TMP=/home/user/remotion-tmp
  TMPDIR=/home/user/remotion-tmp; check `df -h /` first (a bundle needs ~150 MB + assets). Note the bundle folder list before you render;
  afterwards delete ONLY the new `remotion-webpack-bundle-*` whose bundle.js names YOUR sandbox path `sandboxes/lg_<name>` (and the
  org.chromium.* / remotion-*-assets* dirs YOUR run created, by name + time), and your stills. Never delete anything else in
  /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache (never guess).
- Use PRIVATE still / script paths (out/laugh/<name>/; never shared scratchpad scripts or scratchpad root files).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | lg_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_park** (placeholder), sets_kit, sets_mat + new sets_lg*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_lg*) |
| b INTERIOR / PROPS + overlays | lg_interior | `props.ts`, `props_*.ts` (props_kit + new props_lg*), `ov_*.tsx` (**ov_labels**, **ov_bubbles**, **ov_stamp**), ov_kit.ts |
| c CAST + FX | lg_cast | `cast.ts`, `cast_*.ts` (**cast_lg_bean**, **cast_lg_sci** + the kit files cast_rl_* / cast_tn_* / cast_dm_* / cast_nb / cast_bean / cast_bsb / cast_yawn / cast_kit), `fx.ts`, `fx_*.ts` (fx_cam, fx_port + new fx_lg*) |
| lead | (src/videos/laugh) | `story.ts`, `world.ts`, `Laugh.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, sign, plate and held item has exactly ONE owner)
| prop / element | owner | where |
|---|---|---|
| park ground: lawn, path, meadow, rolling hills, hedges, round trees | a | sets_park |
| THE ROUND BUSH the scientists hide behind (+ its little berries) | a | sets_park |
| the sky, THE SUN DISC over the hills (dimmed by sunAt.glow), THE CLOUD (cloudAt: drifts over 171-191, slides off 662-680, gold rim) | a | looks + world sky / sets_park |
| all light: sun bloom + halo, haze, motes, the soft bench + blanket pools | a | lightfx / lightfx_place |
| THE BENCH (sofa-like: plump cushion, rounded back, FLAT armrests on SOLID side panels) | b | props |
| the gingham PICNIC BLANKET, the three POUFS, the picnic basket, the juice cups (no straws) | b | props |
| "JOKES?" (+ its big "?"), "1 IN 5", "NOT FUNNY", "I LIKE YOU" (labelsAt) | b | ov_labels.tsx |
| THE JOKE COUNTER (5 bubbles, ONE joke star), THE LONE JOKE-STAR BUBBLE (598-616), THE MEME's "SEE YOU LATER!" bubble | b | ov_bubbles.tsx |
| "x30" stamp (stampAt) | b | ov_stamp.tsx |
| BEAN (coral sweatshirt, navy shorts, cream socks, faces: deadpan, tiny ha, look up, laugh, blank, late laugh, grin) | c | cast_lg_bean |
| PAL (mint tee, ginger curls) + PIP (lilac hoodie, dark bob, yellow beanie): faces, laugh pats, shrug, PIP's wave | c | cast_lg_bean |
| THE PHONE (BEAN's: both mittens at chest; left mitten only during FOLLOW) | c | cast_lg_bean (phoneAt3) |
| THE FOLLOW SIGN (board + pole ONE piece) | c | cast_lg_bean (signAt) |
| THE SCIENTISTS (coats, goggles, THE HEADPHONES), THE CLIPBOARD (+ its scribble sheet, THE FLIP), THE CRAYON | c | cast_lg_sci (clipAt) |
| HA letters (rise, pile, solo, bursts, late), stamp dust, hearts + link + burst, FOLLOW sparkle + THE POOF | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox lg_sets)
Build THE PARK (sets_park: a lush cartoon lawn with a soft path, round trees + hedges closing it, rolling hills with THE SUN DISC low over
the crest behind the friends, THE ROUND BUSH, THE CLOUD: a big soft round cartoon cumulus that drifts over the disc and back), and the light
(golden hour, the cool bright "shade" while the cloud covers the sun, the warm flood back at 672). Tune looks.ts so both looks read (faces
bright; shade stays BLUE + bright, never murky). Check frames 0, 60, 170, 185, 191, 200, 260, 320, 430, 560, 660, 672, 690, 740, 804.

### b. INTERIOR / PROPS + overlays (sandbox lg_interior)
Build props.ts per its header (THE BENCH, blanket, poufs, basket, cups) and the overlays ("x30", "JOKES?", the joke counter, "1 IN 5",
"SEE YOU LATER!", the lone joke-star pop, "NOT FUNNY", "I LIKE YOU"). Every label >= 6 % and SETTLED on its key word; the counter's words
readable (two rows for "SEE YOU LATER!" if needed). Check 0, 69, 100, 266, 410, 422, 465, 495, 550, 576, 600, 612, 616, 672.

### c. CAST + FX (sandbox lg_cast)
Rebuild BEAN + PAL + PIP (faces per mood, the phone + taps, the laugh bounce + pats, the shrug, the meme, the late laugh, FOLLOW), THE
SCIENTISTS (peek, listen, scribble, THE FLIP, THE DEADPAN), and the fx per fx.ts. Safety first: every hand pose + in-between at 0.4. Check
0, 10, 69, 115, 200, 270, 310, 330, 360, 410, 465, 540, 560, 566, 572, 580, 590, 616, 672, 690, 712, 717, 774, 785, 804.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points: C1hook (bench + three faces + sun below .36 in a
vertical frame), C1turn (sun + cloud + both groups), C2spy (side angle on the bush), C2count (the row + "1 IN 5" vs faces), C3meme (one still
for the meme + "isn't for jokes"), C3heart (sky + friends), C4follow (board vs left edge + watermark), the loop glide 778-800, CAP_Y.

## AUDIO (sound agent; audio = /home/user/laugh-short/audio/mix.wav, muxed by out/runlaugh.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/mosquito-short/audio** (the .py files ONLY: build.py, dsp.py, instruments.py, sfx_gen.py, ...;
  NOT its wavs, mix.wav, stems, build.log or __pycache__) into **/home/user/laugh-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, NO HUMAN VOICE (real OR synthesized) for any laugh
  or reaction.** Every "ha" is a playful stand-in: **bouncy synth blips, squeaky rubber-toy boings, kazoo-like buzz synth hits.** No formant /
  vowel synthesis that reads as a voice. No recognisable melody of any real song, jingle, cartoon, sitcom or game-show cue (no laugh track,
  no "wah-wah" quote, no spy-movie theme quote). **ORIGINAL melodies + synthesized SFX only.**
- Retarget build.py: **FPS 30, TOTAL 805, DUR 26.8333 s, N = 1288000 samples, 48 kHz stereo**; `assert TOTAL * SR // FPS == N == 1288000`
  and `abs(DUR - 805/30) < 1e-6`. **CUTS = [0, 300, 502, 708, 805]** (all hard). Key the cues off this brief, the beat grid and story.ts:
  BEAT, BLINKS, phoneAt, laughAt, haAt, stampAt, cloudAt, jokesAt, spyAt, clipboardAt, bubbleK / bubblesAt, memeAt, heartsAt, followAt,
  labelsAt. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (25.83 s, mono, centred). **NOT any *_raw file.** The pause is in it ("yourself." 137, "Now" 191).

**Output and checks:**
- **mix.wav: exactly 1288000 samples, integrated -15 LUFS, true peak <= -1.5 dBTP**, plus stems stem_voice, stem_music, stem_sfx, stem_amb,
  stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak), with wave (frames == 1288000), AND with a test AAC encode (`ffmpeg -i mix.wav -c:a aac
  -b:a 256k test.m4a`, then ebur128 on it: TP must still be <= -1.0 dBTP so AAC never clips; delete test.m4a after).

**THE SCORE:**
- **Beat grid 102.86 BPM** (story BPM; BEAT_P 17.5 frames). **Exactly 46 beats per 805-frame loop: beat b at b x 28000 samples**
  (BEAT_SAMPLES). Frame 0 = a downbeat. Place notes on the sample grid (never round beats to whole frames).
- **A bouncy ORIGINAL feel-good score in a MAJOR key:** a PLUCKY UPRIGHT BASS (walking, bouncy), GLOCKENSPIEL, a WHISTLE-LIKE SINE LEAD
  (the hook motif: a cheerful little whistled figure, original), FINGER SNAPS (synth, on 2 + 4). Light, warm, never loud.
- 0-178: the warm park groove (bass + glock + snaps + the whistle motif on frame 0 and around "thirty times" 69).
- **After 191 (the cloud): THE SNEAKY "SPY" VARIATION** (cooler, filtered: low-passed pizzicato tiptoe line, muted bass, sparse snaps, the
  whistle motif played sneaky + minor-ish colour WITHOUT leaving the key) through the bush 300-400; the joke counter 402-502 brightens a
  little (glock counting the bubbles); THE MEME 529-600 keeps the spy groove under the comedy.
- **672 "I like you": THE WARM SWELL** (the cloud slides off: a warm pad + the full groove back, glock sparkle); warm to the end; FOLLOW 717
  rides the warm groove; THE LOOP 774-805 builds into frame 0's downbeat + whistle.

**THE FRAME-0 HIT (channel standard):** the whistle motif's first note + a bright glock/bass downbeat chord + a cluster of bouncy "ha" blips
(the friends laughing) ON frame 0 under the hook text, on stem_hit, peaking in the first 40 ms, layered with a soft low thump. It is ALSO the
loop landing: 778-804 builds into it.

**THE AMBIENCE (stem_amb):** the park: soft open-air (gentle filtered noise), a few SYNTH bird chirps, a faint breeze; cooler + quieter in the
shade (191-664: a slightly darker filter), warm again after 672. Loop-safe at 0 / 805.

**THE LAUGHS (stem_sfx, never a voice):** each laughing character = a little rhythmic cluster of bouncy synth blips + rubber-toy squeaks,
following laughAt (rate) + laughBounce (the bounce rhythm), panned to where they sit (PAL + PIP screen-right in shots 1 + 4); kept UNDER the
voice (-9 dB ducking), never masking a word.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key
word: never laugh alone, thirty times more, other people, by yourself, now the weird part, aren't even about jokes, scientists secretly
listened, one in five, something funny, the rest, see you later, laughing isn't for jokes, I like you, follow for more weird body facts.

**Cuts and the loop:** gate at the hard cuts 300 / 502 / 708 with a 3-4 ms gate. **THE LOOP:** the last 0.3 s flows into frame 0's hit. No
hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-50** | **THE FRAME-0 HIT** + the warm groove; the friends' laugh blips (bouncy, panned right, quiet under the voice); **PHONE TAP BLIPS** ON 10, 60, 112 (a tiny soft glassy "tik"); ALONE pulse 31 (a soft pop) |
| **51-146** | the HA PILE 62-102 (rising stacked blips + boings, one per few letters); **"x30" STAMP ON 69** (a punchy rubber-stamp thunk on the settle 68) + dust puff; the pile tumbles 132-146 (a cascade of boings) |
| **110-136** | **BEAN's ONE tiny "ha"** (a single small, slightly sad squeak-blip 112, droop 124-136: a tiny descending boing) |
| **137-196** | THE BREATH: the groove thins; **THE CLOUD WHOOSH 171-191** (a soft airy filtered whoosh drifting left) landing ON "Now" 191 with a gentle cool "shhh" pad as the light goes cool |
| **191-300** | the groove turns into **THE SPY VARIATION**; BEAN looks up 192 (a tiny questioning pluck); **"JOKES?" pop 265** + a bouncy "?"-shaped glide (a cheeky rising boing); the friends' shrug 268-292 (two soft plucks) + their laughs continuing (blips); HARD CUT 300 |
| **300-400** | **TIPTOE PLINKS** 302-320 (pizzicato plinks, one per tiptoe bob, as the spies rise); the headphone press 326-332 (a soft muffled "fmp"); **CLIPBOARD SCRIBBLES** 346-391 + 440-480 (light crayon-scratch synth: filtered noise ticks); the listened-to laughter = distant filtered blips |
| **402-502** | **BUBBLE POPS** 407 / 410 / 413 / 416 / 419 (five round pops in a rising little run; the 3rd = the joke star: **ONE SPARKLE CHIME** instead of a plain pop) + tiny laugh bursts per pop; "1 IN 5" pop 421; the star glow 462-478 (a sustained glock shimmer); the dim (a soft down-slide); the bubbles pop away 490-500 (five quick soft pops); HARD CUT 502 |
| **502-566** | "The rest?" (calm, a soft question pluck 507); PIP's wave 538-566 (a little friendly two-note whistle); the "SEE YOU LATER!" bubble pop 549 |
| **564-600** | **THE LAUGH BURST ON 564-566: a big comedic burst of rubber-toy BOINGS + bouncy blips + SYNTH CLAPS** (kazoo-like buzz hits on top), held under the voice; **THE FLIP 568-576** (a quick clipboard flip "fwip" + a paper-like synth flap) -> **"NOT FUNNY" ON 576: a synth RECORD-SCRATCH-STYLE STOP** (a pitched-down zip; music + laughs drop for ~6 frames); **THE DEADPAN 578-600** (near-silence + one dry low pluck); BEAN joins late 578-584 (his own blip cluster + boing 580) as the groove comes back |
| **598-616** | the lone joke-star bubble drifts in (a soft rising shimmer) and **POPS ON 616** (a sparkle pop) |
| **640-708** | **HEART TWINKLES** (soft glock twinkles as hearts float up 640+; a little rising run for the link 666-698); **672 "I": THE WARM SWELL** (the cloud slides off: a warm pad swell + the full groove back + a heart-burst chime); "I LIKE YOU" pop 671; HARD CUT 708 |
| **708-773** | the warm groove; **FOLLOW** rises 709-714 (a bright rising glock sweep) + **sparkle 714**; the grin + nod 720-736 (a tiny pluck); the friends' laugh blips behind (panned right) |
| **770-805** | **THE POOF ON 774** (one soft round cushiony puff); the phone back 778-792 (a tiny tap blip ON 790); the groove builds into frame 0's hit (THE LOOP) |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.lg.json | grep -v TS6133 | grep -E 'videos/laugh|lg_'
```

It must print nothing. tsconfig.lg.json includes src/videos/laugh and src/sandboxes/lg_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/lg_<name>/index.tsx COMP=LaughShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/laugh/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time. Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook | 0 / 10 / 31 / 50 |
| x30 + the lone ha | 69 / 100 / 118 / 140 |
| THE TURN | 175 / 191 / 205 |
| JOKES? | 266 / 280 |
| the spies | 305 / 320 / 334 / 360 |
| the counter | 412 / 422 / 466 / 495 |
| THE MEME | 530 / 550 / 566 / 576 / 590 |
| isn't for jokes | 605 / 616 |
| I like you | 650 / 672 / 690 |
| FOLLOW | 712 / 717 / 750 |
| the poof + loop | 774 / 785 / 798 / 804 |
