# "Pitbull" (EXILED TO ALASKA?! The internet tried to exile Pitbull to the most remote Walmart in America... and he actually went): build brief (shared by all agents)

Comp **PitbullShort** (src/videos/pitbull, Pitbull.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 1646 frames =
54.867 s**, mix **exactly 2633600 samples @ 48 kHz**. Voice /home/user/pitbull-short/voice/{voice.wav, words.json} (53.82 s, female
narrator, **no pauses inserted: do not add any**). Output /home/user/pitbull-short/pitbull_exile_2k.mp4 via **out/runpitbull.sh** (chunks
out/chunks_pitbull, seams on the cuts 0 / 186 / 487 / 607 / 814 / 983 / 1140 / 1214 / 1298 / 1425 / 1499 / 1646).

**THE NEW SERIES (a NEW NICHE: funny TRUE stories about famous people, for a broad American audience):** there is **NO Bean mascot, NO
BEAN, NO PAL, NO "BEAN STORIES" watermark** (there is no watermark at all). It must look like a brand-new, premium, cinematic cartoon series:
bold, colourful, expressive, crisp 2D character cards in painted 3D worlds. **Never reuse a Bean head, face, outfit or design.** The Bean kit
files copied into src/videos/pitbull (cast_bean / cast_nb / cast_yawn / cast_tn_* / cast_rl_limb ...) are ENGINE LIBRARY ONLY (limb IK,
mitten shapes, ink helpers): draw NEW characters.

The story.ts header is part of this brief (it says everything below in more detail; every module's LEAD PLACEHOLDER header is the build spec
for that module). References (READ-ONLY): src/videos/lemon + src/videos/eyetwitch (the proven engine: cameras, shots, labels, HookText
pulseBounce, captions, the seated mitten kit `cast_lm_bean.ts`, ov_labels face-safe layout). Lessons: **/home/user/lookmatch/LEMON_QA.md and
EYETWITCH_QA.md** (binding).
**Never touch src/videos/{step,lemon,eyetwitch,fearsmell,laugh,mosquito,ears,planefood,brainwash,brainfuel,hotel,dreams,past,bones,upside,
babymem,stomach} (or any other short), any other sandbox, and never pkill chrome.**

## THE TRUE STORY (verified; do NOT add details beyond this)
Summer 2012, Walmart and an energy-strip brand ran a Facebook contest: the store that got the most new "likes" would get a visit from
Pitbull. Writer David Thorpe had a sneaky idea: everyone should vote for the most far-away store in the country: Kodiak, Alaska, an island.
Tens of thousands of people clicked "like" just to ship him off, and Kodiak won. Pitbull didn't get mad: he said he'd go anywhere in the world
for his fans, and invited the prankster to come along. On July 30 he landed in Kodiak, performed at the Coast Guard base, got a care package
with bear repellent, and the mayor gave him the key to the city. "Exiled? Nope. That's Mr. Worldwide." (Sources: /home/user/pitbull-short/
SCRIPT.md.) **Unknown details = SYMBOLS:** the contest = store pins on a giant US map with heart-like counters; the invitation = a paper-plane
ticket; the vote count = rolling digits / a race (never an exact number).

## THE FORMAT
1. **HOOK TEXT (lead-owned, DONE, wired in Pitbull.tsx): "EXILED / TO / ALASKA?!"** ("ALASKA?!" yellow), fully visible ON FRAME 0, punching
   ON "exile" 29 (HOOK_PULSE, pulseBounce), gone by **HOOK_OUT 75**. Band HOOK_TOP .07 -> HOOK_BOTTOM .29; every face below HOOK_CLEAR_Y .32
   in C1hook. Captions off 0-56 (CAP_OFF).
2. **11 shots, 10 HARD cuts**, ONE hero label per beat, every gag on its word.
3. **Frame 0 = THE SCROLL-STOPPER:** PITBULL in his suit + shades sitting on his SUITCASE on a TINY SNOWY ISLAND in a vast ICY SEA, a single
   generic blue big-box STORE behind him, snow falling, a GIANT CARTOON CURSOR ARROW rising away above him (it just "dropped" him: he has just
   landed, a squash), motion from frame 0 (camera push-in, snow, his tie flapping, the cursor rising). **THE LOOP:** 1646 flows into 0 (the
   cursor comes back down and drops him).

## CHANNEL SAFETY (the HIGHEST priority; zero tolerance; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO THUMBS-UP (the "like" button is a HEART-like
  button, NEVER a thumb), no raised lone mitten (greetings, cheers, performing = BOTH palms), no claws.** Bump-free FOUR-LOBE mitten palms /
  smooth fists only. Every arm transition LIFTED, shortest path (mixArm). No pointing.
- **Arms SHORT, BENT, SLEEVED, never crossing faces.** Folded arms at the chest are fine (frame 0).
- **Hands never at the belly / hips / crotch;** every transition at CHEST height or above (the writer's mittens may REST on the desk top).
  **Nothing stick- / tube-shaped at hip height:** the key's shaft is SHORT + FAT and never reaches below the chest; railings are SOLID
  parapets; no poles near characters; the suitcase handle is a flat strap on its far side; map pins are fat TEARDROPS (never needles).
- **No tongue, no open mouth showing its inside** (grins are closed curves). No smoking, **no alcohol**.
- **NO BRAND LOGOS anywhere:** the store = a generic BLUE big-box store with the word "STORE" or no text; **the energy strips are NEVER
  shown**; no social-network logo (counters use a HEART icon); no airline logo on the plane; no brand on the repellent can; no app logo on
  the phone. **No real insignia** (Coast Guard folks wear generic navy jackets).
- Every character is a clearly STYLIZED cartoon (no photo likeness); **Pitbull is never mocked or humiliated: always cool + likeable.** The
  writer is SYMBOLIC (hoodie, laptop, grin, lightbulb), never a likeness.
- No full-black frames. **Faces never cropped; labels never over faces / mouths; label width <= ~0.86 of the frame**, cap >= 6 % of the frame
  height, SETTLED (exactly 1, no motion) on the key word, popping only after the camera LANDS. No hard light-shaft lines (soft pools only).

## THE 4 RULES (binding)
1. **A funny true story building to ONE payoff:** exiled? -> the contest -> the sneaky idea -> the farthest store -> the vote storm -> the
   twist (he loves it) -> he goes -> show, bear repellent, key -> "Exiled? Nope. That's Mr. Worldwide."
2. **CAMERA:** few cuts; travel, LAND, then the key word on a STILL camera: exile 29, went 158, 2012 209, contest 323, likes 413, Pitbull
   446, sneaky 544 / idea 556, far-away 654 (the zoom-out), Kodiak 714, island 786, thousands 830, off 903, won 957, mad 1010, anywhere 1060,
   along 1175, July 1221, landed 1249, Coast 1322, package 1372, bear 1390, key 1456, Exiled 1505, Nope 1543, Mr. 1580. Glides >= 16 frames,
   eased, never through anything.
3. **LIGHT per beat:** "icy" (crisp icy-blue Alaskan daylight, a LOW SUN DISC: THE ISLE hook, KODIAK, THE TOWN) / "golden" (sunny Miami-warm:
   THE MAP, MIAMI) / "warm" (THE DEN) / "stage" (THE HANGAR's warm stage lights) / "sunset" (the payoff) -> "icy" 1612-1640 (THE LOOP).
4. **FUN:** every beat has a visual gag (the cursor drop, the shrug, the pins popping, the lightbulb, the waaay-out zoom, the island slam,
   the heart blizzard + the race, the shades slide, the paper plane loop-de-loop, the bear + bells, the key shing, the NOPE stamp, the globe).

## Read first
- **Words:** voice/words.json -> **words.ts** (generated: `python3 src/videos/pitbull/genwords.py src/videos/pitbull/words.ts`). W / WF
  (start s / frames), WE / WEF (ends); repeats get a number (to2, the2, walmart2, pitbull2, pitbull3, kodiak2, kodiak3, ...; "2012" is key
  `2012`).
  - Starts: The 0, internet 6, tried 19, to 26, exile 29, Pitbull 42, to 56, the 60, most 63, remote 71, Walmart 80, in 93, America 96, and
    133, he 139, actually 143, went 158, Summer 186, 2012 209, Walmart 261, and 278, an 283, energy-strip 287, brand 305, ran 316, a 321,
    contest 323, whichever 356, store 369, got 378, the 382, most 386, new 395, Facebook 400, likes 413, would 422, get 427, a 431, visit
    433, from 441, Pitbull 446, Then 488, a 496, writer 499, named 509, David 515, Thorpe 526, had 537, a 542, sneaky 544, idea 556, What
    607, if 613, everyone 617, voted 630, for 639, the 643, most 646, far-away 654, store 668, in 676, the 679, country 682, Kodiak 714,
    Alaska 744, An 780, island 786, Tens 817, of 827, thousands 830, of 842, people 844, clicked 854, like 863, just 884, to 890, ship 893,
    him 899, off 903, And 938, Kodiak 944, won 957, But 984, Pitbull 989, didn't 999, get 1005, mad 1010, He 1039, said 1044, he'd 1050,
    go 1055, anywhere 1060, in 1072, the 1074, world 1077, for 1086, his 1090, fans 1094, and 1129, he 1137, invited 1140, the 1150,
    prankster 1154, to 1168, come 1170, along 1175, On 1215, July 1221, thirtieth 1231, he 1245, landed 1249, in 1258, Kodiak 1261, He 1298,
    performed 1304, at 1317, the 1319, Coast 1322, Guard 1330, base 1337, got 1358, a 1364, care 1365, package 1372, with 1385, bear 1390,
    repellent 1396, and 1426, the 1431, mayor 1435, gave 1443, him 1449, the 1452, key 1456, to 1461, the 1464, city 1468, Exiled 1499,
    Nope 1543, That's 1572, Mr. 1580, Worldwide 1588 (ends 1608).
  - Gaps (the voice's own breaths): America...->and 118-133, went.->Summer 174-186, 2012.->Walmart 243-261, contest:->whichever 347-356,
    Pitbull.->Then 464-488, idea.->What 575-607, country?->Kodiak 703-714, Alaska.->An 769-780, island!->Tens 809-817, off.->And 918-938,
    won.->But 971-984, mad.->He 1024-1039, fans...->and 1114-1129, along.->On 1192-1215, Kodiak.->He 1281-1298, repellent...->and
    1413-1426, city.->Exiled 1482-1499, Exiled?->Nope 1520-1543, Nope.->That's 1555-1572, Worldwide. 1608-1646 (THE LOOP).
- **Timeline + contracts: src/videos/pitbull/story.ts.** Key everything off it. NEVER hard-code seconds. **No compat block.**
- **world.ts / Pitbull.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noOverlays` (labels, stamp, prize card, race); the
  `dbg` camera (sets.ts; 8th value = roll). No watermark.
- **glyph.ts (lead):** drawSparkle, drawPlate, ... (reads BN_PAL = PB_PAL).
- **Placeholders (all compile + render; every owned module is a LEAD PLACEHOLDER with a BUILD header):** sets_pb (7 block shells),
  lightfx_pb (a rough snow layer), props (blocks: suitcase, globe, pins + counters, Kodiak pin, trophy, desk + laptop, plane, table + box +
  can), cast_pb (one flat block figure per character: Pitbull, writer, mayor, crowd, bear; pbPortraitURL), fx (cursor, bulb, ticket),
  ov_labels (plain tags: **too wide, no face-solve yet**), ov_cards (plain prize card + race bars).
- **Beat grid:** 1646 frames = 2633600 samples = **100 beats x 26336 samples EXACTLY** (**109.36 BPM**, BEAT_P 16.46 frames; LOOP_N 50
  idle cycles of CYC_P 32.92 frames). Frame 0 = a downbeat. Periodic motion in shots 1 / 11 uses `cyc` / `cycSin` (loop-safe) or is still at
  0 and 1646. Never `f % CYC_P`.

## Places (world offsets 1000 m apart; story PLACE_O)
| place | offset | shots | what |
|---|---|---|---|
| ISLE | (0,0,0) | 1, 11 | camera looks toward -z. Snowy island dome ISLE_C [0,0,-6] r 16, sea SEA_Y -0.7. **SUITCASE** SUIT_C [0,0,0] 0.72 x 0.42 x 0.34 (Pitbull's seat PB_SIT). **STORE** front centre STORE_C [0,0,-13], 13 w x 4.4 h x 7 d. **GLOBE** GLOBE_C [6,2,-48] r 7 (rises in shot 11). Sun: icy bearing 258 / el 7, sunset 262 / 3 (screen-left behind him in C1hook). |
| MAP | (1000,0,0) | 2, 4, 5 | sea plane y 0, land top MAP_LAND_Y 0.12; **mapPt(lon, lat)**: MAP_K 0.5 m/deg about lon -96 / lat 38 (mainland ~29 m wide). 16 STORE PINS (PINS), **KODIAK** KODIAK_LL [-152.4, 57.8] (local ~[-28.2, ., -9.9]), the DOTTED PATH PATH_LL (Seattle-ish -> up the coast -> Kodiak). |
| DEN | (2000,0,0) | 3, 7 | back wall DEN_BACK_Z -3.2 (x -2.6..2.6, h 2.8), **WINDOW** DEN_WIN [-1.35, 1.55, 1.2 w, 1.15 h] screen-left; **DESK** DESK_C [0,0,-0.35] 1.5 x 0.8 x 0.7; **LAPTOP** hinge LAPTOP_C [0,0.8,-0.78] (lid toward the writer); **WRITER** hip WRITER_SEAT [0,0.5,-1.25] (head ~0.82 above). |
| MIAMI | (3000,0,0) | 6 | terrace floor y 0, SOLID parapet at z -1.5 (top 1.1), Pitbull PB_MIAMI [0,0,-0.4]; palms, ocean, generic skyline; sun 275 / 9. |
| KODIAK | (4000,0,0) | 8 | runway along x at RUNWAY_Z -30 (26 wide). PLANE: PLANE_FROM [140,26,-36] -> PLANE_TOUCH [24,0,-30] (ON 1249) -> PLANE_STOP [-8,0,-30] (1278); Pitbull in the door PB_DOOR [-6.9,1.05,-28.55]. Sun 250 / 9. |
| HANGAR | (5000,0,0) | 9 | hangar 26 w x 11 h, back wall -14. **STAGE** STAGE_C [0,0,-5.5] 7 x 0.7 x 3.2; Pitbull PB_STAGE [-0.3,0.7,-7] -> PB_PKG [0.6,0.7,-7] (1352-1366); **TABLE** TABLE_C [1.75,0.7,-6.9] 0.9 x 0.78 x 0.55; **PACKAGE** PKG_C [1.6,1.48,-6.9] (0.46 w, 0.34 h); **BEAR** BEAR_PT [2.05,1.48,-6.85]; CROWD rows z -3.6 / -2.4 / -1.2, x +-5.5. |
| TOWN | (6000,0,0) | 10 | snowy square, STORE front TOWN_STORE_C [0,0,-16] 15 w x 4.6 h; MAYOR_PT [-0.62,0,-0.2], PB_TOWN [0.62,0,-0.2]. |

## Shot table (first-pass cameras: rough; the lead's cam pass reframes against the merged sets + cast)
| shot | frames | place / look | cameras | content |
|---|---|---|---|---|
| 1 | 0-186 | ISLE / icy | C1hook 0 -> push C1push 56 -> crane C1wide 96 (still to 128) -> glide C1went 146 -> still 186 | **frame 0: just DROPPED on the suitcase (squash), arms FOLDED, the CURSOR rising away (0-30), snow, tie flapping; hook text 0-75 (ALASKA?! punch 29)**; he glances up after the cursor 2-30; "most remote Walmart in America": the CRANE out reveals the TINY island + the lone store + the vast sea, **the SHRUG 74-106**; "and he actually went": STANDS 128-146, **ta-da palms 148-186 + grin, "HE WENT." ON 158**; HARD CUT 186 |
| 2 | 186-487 | MAP / golden | C2in 186 (descending) -> C2map 206 (slow drift to 487) | **"SUMMER 2012" ON 209**; STORE PINS pop 261-300 (one by one); **heart COUNTERS pop ON "contest" 318-326**, digits roll 356-436; **"MOST LIKES WINS" ON 413**; **THE PRIZE CARD (Pitbull portrait + "WIN A VISIT") spins in 434-441, ON "Pitbull." 446**; HARD CUT 487 |
| 3 | 487-607 | DEN / warm | C3a 487 -> push C3den 505 -> still 607 | the writer at his laptop (hoodie, mittens resting on the desk); **"had a sneaky idea": the slow mischievous GRIN 537-552, narrowed eyes, THE LIGHTBULB pops 541-544 (ding ON 544), "SNEAKY IDEA" ON 556**; lean-in + brow wiggle 572-600; HARD CUT 607 |
| 4 | 607-814 | MAP / golden | C4us 607 (still to 650) -> ZOOM OUT C4far 690 (still to 768) -> push C4isle 784 -> still 814 | the mainland pins; **"far-away" 654: the camera zooms WAAAY out 650-690** (mainland low, pale Canada, Alaska + tiny Kodiak far up the frame); **the DOTTED PATH hops over the sea 668-704**; **the KODIAK PIN SLAMS ON 714 + "KODIAK, ALASKA" ON 714** (cam kick 714); the push to the tiny island; **"AN ISLAND!" ON 786**; HARD CUT 814 |
| 5 | 814-983 | MAP / golden | C5storm 814 (still to 928) -> glide C5win 942 -> still 983 | **THE HEART BLIZZARD 814-948** swirling into the Kodiak counter (rate to a frenzy by 903); **"TENS OF THOUSANDS" ON 830**; **THE RACE 860-936: Kodiak's bar last -> FIRST, overtaking ON "off." 903**; **THE TROPHY pops 943-950 + confetti + "KODIAK WINS!" ON 957** (cam kick 957); HARD CUT 983 |
| 6 | 983-1140 | MIAMI / golden | C6news 983 (still to 1038) -> glide C6wide 1056 -> still 1140 | **the PHONE buzzes ON 984**, glows at his chest, he reads it, cool; **he LOWERS HIS SHADES a little 1003-1010 (eyes peek over the rim ON "mad." 1010)... and GRINS 1010-1030**; phone tucked 1030-1036; **"bring it on": BOTH palms wide at shoulder height 1048-1120, "ANYWHERE FOR MY FANS" ON 1060**; the paper-plane ticket pops into his mitten 1120-1126, **the TOSS 1122-1140** (chest height); HARD CUT 1140 |
| 7 | 1140-1214 | DEN / warm | C7den 1140 (still) | **the ticket flies in through the window 1140, a loop-de-loop, into the writer's mittens at chest by 1168**; he looks to the window 1142-1162, **SURPRISED 1148-1180**, catches it 1158-1166, delighted 1176+; **"COME ALONG!" ON 1175**; HARD CUT 1214 |
| 8 | 1214-1298 | KODIAK / icy | C8wide 1214 (still to 1264) -> glide C8door 1282 -> still 1298 | the small plane descends over the sea; **"JULY 30, 2012" ON 1221**; **TOUCHDOWN ON "landed" 1249 (snow puff)**, rolls to a stop 1249-1278, the door opens 1276-1284; **Pitbull in the doorway greets with BOTH palms 1282-1298**; HARD CUT 1298 |
| 9 | 1298-1425 | HANGAR / stage | C9show 1298 (still to 1352) -> glide C9pkg 1370 -> still 1425 | Pitbull PERFORMING on the stage (both palms pumping on the beat), the navy-jacket crowd cheering (both palms, bouncing), stage lights pulsing on the beat; **"COAST GUARD SHOW" ON 1322 + confetti**; he steps to the table 1352-1366; **the CARE PACKAGE pops open ON "package" 1372**; **the BEAR mascot pops up 1374-1380**; **the BEAR-REPELLENT CAN rises 1384-1390, "BEAR REPELLENT!" ON 1390**, the bells jingle ON 1392; Pitbull mock-surprised (shades slide a little) 1386-1408, then grins; HARD CUT 1425 |
| 10 | 1425-1499 | TOWN / icy | C10 1425 (still) | the snowy town square + the store; THE MAYOR (sash) presents the GIANT GOLDEN KEY at chest 1425-1450, **hands it over 1445-1456**, **SHING ON "key" 1456 + "KEY TO THE CITY" ON 1456**; Pitbull proud, holding it at chest; the mayor claps (palms at chest) 1460-1494; HARD CUT 1499 |
| 11 | 1499-1646 | ISLE / sunset -> icy 1612-1640 | C11pay 1499 (still to 1612) -> THE LOOP glide 1612-1640 -> C1hook 1640-1646 | **golden SUNSET**, Pitbull on his suitcase with the key over his shoulder (both mittens on it), the store glowing; **"EXILED?" pops 1499-1505 (settled from 1505)**; **"NOPE." STAMP slams onto it ON 1543** (cam kick) + his tiny cool head-shake 1541-1558; labels out 1564-1569; **THE GLOBE rises out of the sea 1556-1579, "MR. WORLDWIDE" ON 1580 + confetti + big grin**; THE LOOP: label out 1612-1617, globe sinks 1612-1632, key sparkles away 1614-1620, arms fold 1620-1634, sunset -> icy + snow 1612-1640, camera back to C1hook, the CURSOR comes down 1620-1640, clicks 1642, hop 1636-1646 -> lands = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
exile 29 (HOOK_PULSE), went 158, cut 186, 2012 209, pins 261-300, contest 323, likes 413, Pitbull 446, cut 487, sneaky 544, idea 556, cut 607,
far-away 654, Kodiak 714, island 786, cut 814, thousands 830, off 903, won 957, cut 983, buzz 984, mad 1010, anywhere 1060, toss 1137, cut
1140, along 1175, cut 1214, July 1221, landed 1249, cut 1298, Coast 1322, package 1372, bear 1390, bells 1392, cut 1425, key 1456, cut 1499,
Exiled 1505, Nope 1543, Mr. 1580, loop 1612, click 1642. Camera kicks 714 / 957 / 1543.

## Key reads (at phone size)
- C1hook: Pitbull (suit + shades + suitcase) whole + the store behind + snow + the cursor, his face below the hook band; the low sun
  screen-left. **First pass: the suitcase / figure sit too low + too big; the store fills the frame: the cam pass reframes.**
- C1wide: the TINY island in the VAST sea, the lone store, Pitbull a small figure on the suitcase (the joke: how remote).
- C2map / C4us: the mainland with pins + heart counters readable; room up top for the labels + the prize card.
- C4far: mainland + Alaska + Kodiak + the dotted path in ONE vertical frame (the camera looks north-west so Kodiak sits up the frame).
- C5storm / C5win: the Kodiak pin + its counter + the blizzard; the trophy; "KODIAK WINS!" clear of it.
- C6news: Pitbull's head + the phone at his chest + the shades slide (the comedy beat); C6wide: the balcony, palms, ocean, his spread palms.
- C3den / C7den: the writer's face + the bulb above + the window (C7) for the ticket's entry.
- C8wide / C8door: the plane landing on the snowy runway; Pitbull in the doorway.
- C9show: Pitbull on stage + crowd palms in the foreground + stage pools; C9pkg: the box, the can, the bear, Pitbull beside them.
- C10: the mayor + Pitbull + the key between them + the store.
- C11pay: the sunset island, Pitbull + key, the glowing store, the globe rising behind; "EXILED?" + "NOPE." up top, "MR. WORLDWIDE".

## Contract exports (code against these names; the lead merges)
- **story.ts state (t = seconds):** `pbAt` {sit, fold, shrug, tada, lookUp, phone, shades, grin, palms, toss, greet, perform, beat, wow,
  keyHold, keyShoulder, nope, shakeAng, cool}, `shadesAt` {down, glint}, `dropAt` {hop, squash}, `cursorAt` {k, y, click}, `snowAt` {k,
  wind}, `windAt` {flap, gust}, `phoneAt` {k, glow, buzz}, `ticketAt` {fold, thrown, u, held} + `TICKET_PATH()`, `writerAt` {grin, narrow,
  wiggle, lean, lookWin, surprised, catch, delighted}, `bulbAt` {k, glow, rays}, `pinAt(i, t)`, `counterAt(i, t)` {k, roll}, `kodiakPinAt`
  {slam, counter, win}, `pathAt` {u}, `blizzardAt` {k, rate}, `raceAt` {k, u}, `trophyAt` {k, shine}, `prizeAt` {k, spin}, `confettiAt`
  {k, t0}, `planeAt` {u, roll, door, puff, props}, `stageAt` {pulse, sweep, crowd}, `crowdAt` {cheer, bounce}, `packageAt` {k, open, can,
  bells}, `bearAt` {pop, jingle, wiggle}, `keyAt` {holder, pass, shing, shoulder, gone}, `mayorAt` {present, give, clap, clapPh},
  `globeAt` {rise, spin}, `storeGlowAt`, `stampAt`, `labelsAt` (Record<LabelKey, scale>), `blinkAt(t, who)`; texts `LABEL_TEXT`,
  windows `LABEL_WIN`, spots `LABEL_SCR`, `PRIZE_SCR`, `RACE_SCR`; helpers `cyc`, `cycSin`, `beatPh`, `beatIdx`, `slamAt`, `labelAt`,
  `labelFrom`, `popScale`, `wob`, `spring`, `k1`, `keys`, `wrapF`, `exitK`, `ovOp`, `along3`, `hash2`.
- **story.ts anchors (world):** `Pl(place, x, y, z)`, `PLACE_O`, `anchorAt(who, id)`, `headRestPt(who, id)`, `mapPt(lon, lat)`, `pinPt(i)`,
  `kodiakPt()`, `storePt`, `globePt`, `laptopPt`, `denWindowPt`, `pkgPt`, `bulbPt`, `inShot(id)`; constants ISLE_* / SUIT_* / STORE_* /
  GLOBE_* / MAP_* / PINS / KODIAK_LL / PATH_LL / DEN_* / DESK_* / LAPTOP_C / WRITER_SEAT / MIA_* / PB_MIAMI / RUNWAY_* / PLANE_* / PB_DOOR /
  HG_* / STAGE_* / PB_STAGE / PB_PKG / TABLE_* / PKG_* / BEAR_PT / CROWD_* / TOWN_STORE_* / MAYOR_PT / PB_TOWN / KEY_L; body PB_H, PB_HEAD_Y,
  PB_HEAD_R, SIT_HEAD_DY + the limb kit names; palette **PB_PAL** (= BN_PAL).
- **sets (a):** `Sets`; sets_pb `IsleShell`, `MapShell`, `DenShell`, `MiamiShell`, `KodiakShell`, `HangarShell`, `TownShell`; lightfx
  `LightFx`; looks `LOOKS`, `LookDef`.
- **props / overlays (b):** `Props` (self-contained); ov_kit `textW`, `fitLine`, `Word`, `solve`, `facesOver`, `MIN_CAP`; ov_labels
  `Labels`; ov_cards `Cards`.
- **cast (c):** `headAt(id, t, who)`, `handAt(id, t, side, who)`, `headScr(id, t, who)` ([x, y, r] in 1440 x 2560 px), `pbFeetAt(id, t)`,
  `castAt`, `Who`; cast_pb `pbPortraitURL(size)` (THE PRIZE CARD's portrait: keep the name + signature); fx `fxAt`.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"EXILED / TO / ALASKA?!" (hook), "HE WENT.", "SUMMER 2012", "MOST LIKES / WINS", "WIN A VISIT" (prize card), "SNEAKY IDEA", "KODIAK, /
ALASKA", "AN ISLAND!", "TENS OF / THOUSANDS", "KODIAK" (the race bar), "KODIAK / WINS!", "ANYWHERE / FOR MY FANS" (no quote marks),
"COME ALONG!", "JULY 30, 2012", "COAST GUARD / SHOW", "BEAR / REPELLENT!", "KEY TO / THE CITY", "EXILED?", "NOPE." (the stamp), "MR. /
WORLDWIDE", the rolling digits on the counters (no exact vote count), "STORE" on the store band (optional), the captions. **Nothing else:**
no brand, no logo, no city names, no text on the plane / can / phone / sash / box.

## Looks (looks.ts; first pass in place, agent a tunes)
- **icy** (shots 1, 8, 10; THE LOOP): crisp cold daylight, a LOW pale-gold SUN DISC (world sprite ON; THE ISLE bearing 258 / el 7), long
  blue shadows on the snow, a clear cyan-to-deep-blue sky.
- **golden** (shots 2, 4, 5, 6): sunny Miami-warm golden hour, saturated peach -> turquoise sky, warm bounce, teal shade.
- **warm** (shots 3, 7): THE DEN in warm afternoon sun through the window.
- **stage** (shot 9): warm stage key + coloured pools (pink / gold / cyan) pulsing on the beat; the hangar darker but never black.
- **sunset** (shot 11): a big orange sun on the horizon (262 / 3), pink-violet sky, warm rim, the store glowing; -> icy 1612-1640.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/pb_<name>/videos/pitbull/` (with videos/bridge and videos/common incl.
HookText.tsx; entry `src/sandboxes/pb_<name>/index.tsx`). Sandboxes: **pb_sets, pb_interior, pb_cast.** The merge base is
**/home/user/lookmatch/pitbull_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes: a `sets_pb*` / `lightfx_pb*`; b `props_pb*` / `ov_*`; c `cast_pb*` /
  `fx_pb*`.
- Do NOT edit story.ts, world.ts, Pitbull.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch: src/videos/pitbull (the lead's), src/videos/{step,lemon,eyetwitch,fearsmell,laugh,mosquito,ears,planefood,brainwash,
  brainfuel,hotel,dreams,past,bones,upside,babymem,stomach} or any other short, any other sandbox, src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT: stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **DISK IS LIMITED (~23 GB free; each bundle ~1.3 GB):** always set REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp;
  check `df -h /` first. Note the bundle folder list before you render; afterwards delete ONLY the new `remotion-webpack-bundle-*` whose
  bundle.js names YOUR sandbox path `sandboxes/pb_<name>` (and the org.chromium.* / remotion-*-assets* dirs YOUR run created, by name +
  time), and your stills. Never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache (never guess).
- Use PRIVATE still / script paths (out/pitbull/<name>/; never shared scratchpad scripts or scratchpad root files).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | pb_sets | `sets.ts`, `sets_*.ts` (**sets_pb** (placeholder), sets_kit, sets_mat + new sets_pb*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_pb** (placeholder) + new lightfx_pb*) |
| b INTERIOR / PROPS + overlays | pb_interior | `props.ts`, `props_*.ts` (props_kit + new props_pb*), `ov_*.tsx` (**ov_labels**, **ov_cards**), ov_kit.ts |
| c CAST + FX | pb_cast | `cast.ts`, `cast_*.ts` (**cast_pb** + the kit files cast_rl_limb / cast_tn_* / cast_dm_eye / cast_nb / cast_bean / cast_yawn / cast_kit), `fx.ts`, `fx_*.ts` (fx_cam, fx_port + new fx_pb*) |
| lead | (src/videos/pitbull) | `story.ts`, `world.ts`, `Pitbull.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Element ownership (EVERY element has exactly ONE owner)
| element | owner | where |
|---|---|---|
| THE ISLE shell: snowy island dome, drifts, rocks, ice floes, the ICY SEA, far snowy mountain islands | a | sets_pb |
| THE STORE on THE ISLE + its sunset glow (storeGlowAt); THE STORE in THE TOWN | a | sets_pb |
| THE MAP terrain: sea plane, mainland / Canada / Alaska / KODIAK island land shapes, inked coastlines, relief | a | sets_pb |
| THE DEN room: walls, floor, the sunny WINDOW, shelves, plant, posters WITHOUT text | a | sets_pb |
| MIAMI: terrace, SOLID parapet, palms, ocean, generic skyline | a | sets_pb |
| KODIAK: snowy ground, the runway + markings, mountains, sea | a | sets_pb |
| THE HANGAR: arched hangar, THE STAGE (platform + lit skirt), the light truss + lamps | a | sets_pb |
| THE TOWN: snowy square, wooden houses, mountains | a | sets_pb |
| every sky + look + sun disc; all visible light: glows, haze, window pool, stage pools (beat pulse), sea glitter; SNOW (snowAt) | a | looks / lightfx / lightfx_pb |
| THE SUITCASE; THE GLOBE (globeAt) | b | props |
| map STORE PINS (pinAt), heart COUNTERS (counterAt; HEART icon, rolling digits), THE KODIAK PIN (kodiakPinAt), THE DOTTED PATH (pathAt), THE TROPHY (trophyAt) | b | props |
| THE DESK, THE LAPTOP (blank lid), desk lamp, chair back | b | props |
| THE PLANE (planeAt; no logo), its door + steps, propeller discs | b | props |
| THE TABLE, THE CARE PACKAGE (packageAt), THE BEAR-REPELLENT CAN, THE BELLS | b | props |
| town benches / planters | b | props |
| the 16 LABELS (labelsAt / LABEL_TEXT / LABEL_WIN / LABEL_SCR) + THE "NOPE." STAMP (stampAt) | b | ov_labels.tsx |
| THE PRIZE CARD (prizeAt; uses cast pbPortraitURL) + THE RACE (raceAt) | b | ov_cards.tsx |
| PITBULL (all poses + moods: pbAt / shadesAt / dropAt / windAt), his SHADES + glint | c | cast / cast_pb* |
| THE WRITER (writerAt), THE MAYOR (mayorAt), THE CROWD (crowdAt), THE BEAR mascot (bearAt) | c | cast / cast_pb* |
| held items: THE PHONE (phoneAt), THE KEY (keyAt; held / passed / over the shoulder) | c | cast_pb* |
| Pitbull's portrait for the prize card (pbPortraitURL) | c | cast_pb |
| THE CURSOR (cursorAt), THE LIGHTBULB (bulbAt), THE PAPER-PLANE TICKET (ticketAt / TICKET_PATH), phone buzz arcs, THE HEART BLIZZARD (blizzardAt), CONFETTI (confettiAt), the plane's snow puff, the key SHING + sparkle-off, bell sparkles | c | fx / fx_pb* |
| hook text, captions, cameras, CAP_Y | lead | Pitbull.tsx / story.ts |

### a. SETS + LOOKS (sandbox pb_sets)
Build all seven places per sets.ts / sets_pb.ts headers as premium painted cartoon worlds (strong colour contrast, inked outlines via the
ink pass, depth): THE ISLE must read as TINY + REMOTE in C1wide (a vast icy sea to the horizon) and cosy-cool in C1hook; THE MAP must read as a
US map instantly (real coastline shapes, Alaska + Kodiak recognisable); the store is generic (blue, "STORE" or no text). Build the light
per look + the weather (snow), the stage pulse, the store glow, the sunset -> icy loop. Faces bright in every look. Check frames 0, 60, 96,
150, 186, 209, 300, 446, 500, 556, 620, 690, 714, 786, 830, 957, 990, 1060, 1150, 1221, 1249, 1290, 1322, 1390, 1456, 1505, 1580, 1620, 1645.

### b. INTERIOR / PROPS + overlays (sandbox pb_interior)
Build props.ts per its header (chunky glossy cartoon props, no logos, no sticks) and the overlays: 16 labels + the stamp (ov_labels: the
lemon tag + sticker + face-safe solve, width <= 0.86, cap >= 6 %, SETTLED on the key word), THE PRIZE CARD + THE RACE (ov_cards). **First
pass: the placeholder tags are too wide (two-line labels at full width): fix.** Check 158, 209, 261, 300, 323, 413, 446, 556, 654, 704, 714,
786, 830, 870, 903, 957, 1060, 1175, 1221, 1249, 1278, 1322, 1372, 1390, 1392, 1456, 1505, 1543, 1580, 1612.

### c. CAST + FX (sandbox pb_cast)
Design + build NEW characters (story CHARACTERS): PITBULL must read instantly as "the rapper in the suit and shades" (bald round head,
glossy dark shades, sharp dark suit, white shirt, slim tie, big closed grin, swagger) and be ALWAYS cool + likeable; the writer
(symbolic), the mayor, the crowd, the bear (plush, no claws). Port the seated mitten-arm IK from src/videos/lemon/cast_lm_bean.ts (READ-ONLY)
into cast_pb* and add a STANDING version (Pitbull, mayor, crowd). Every pose per pbAt (frame 0 folded arms + squash, the shrug, standing up,
ta-da, phone + shades slide + grin, bring-it-on palms, the toss, door greeting, performing, mock-surprise, key hold + over the shoulder,
nope, payoff grin, the loop hop). Every fx per fx.ts. **Safety first: every hand pose + in-between at 0.4.** Check 0, 10, 30, 80, 100, 136,
158, 544, 556, 590, 984, 1000, 1010, 1020, 1060, 1124, 1135, 1150, 1166, 1180, 1290, 1310, 1330, 1380, 1392, 1400, 1440, 1450, 1456, 1480,
1505, 1543, 1550, 1580, 1616, 1625, 1638, 1645.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points: C1hook (Pitbull too low + big; the store too
dominant; hook band), C1wide (the tiny island read), C4far (mainland + Kodiak in one vertical frame), C6news (the shades slide readable),
C7den (window + writer + ticket path), C8 (the plane path in frame, the door), C9show (crowd vs Pitbull), C11pay (globe + labels room), THE
LOOP glide 1612-1640, CAP_Y.

## AUDIO (sound agent; audio = /home/user/pitbull-short/audio/mix.wav, muxed by out/runpitbull.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/lemon-short/audio** (the .py files ONLY: build.py, dsp.py, instruments.py, sfx_gen.py; NOT its
  wavs, mix.wav, stems, build.log or __pycache__) into **/home/user/pitbull-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, NO HUMAN VOICE (real OR synthesized)** besides the
  narration; no formant / vowel synthesis that reads as a voice (THE CROWD CHEER = shaped filtered noise swells + synthesized claps, NEVER
  voice-like "woo"s / chants). **No recognisable melody of any real song** (in particular NOTHING that imitates any Pitbull song, any hook,
  chant, riff or famous Latin-pop / reggaeton hit, any jingle, film / TV / game cue). **ORIGINAL melodies + synthesized SFX only.**
- Retarget build.py: **FPS 30, TOTAL 1646, DUR 54.8667 s, N = 2633600 samples, 48 kHz stereo**; `assert TOTAL * SR // FPS == N == 2633600`
  and `abs(DUR - 1646/30) < 1e-6`. **CUTS = [0, 186, 487, 607, 814, 983, 1140, 1214, 1298, 1425, 1499, 1646]** (all hard). Key the cues
  off this brief, the beat grid and story.ts state (BEAT, pbAt, shadesAt, dropAt, cursorAt, snowAt, phoneAt, ticketAt, writerAt, bulbAt,
  pinAt, counterAt, kodiakPinAt, pathAt, blizzardAt, raceAt, trophyAt, prizeAt, confettiAt, planeAt, stageAt, crowdAt, packageAt, bearAt,
  keyAt, mayorAt, globeAt, stampAt, labelsAt). Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (53.82 s, mono, centred). Do not insert pauses, do not time-stretch.

**Output and checks:**
- **mix.wav: exactly 2633600 samples, integrated -15 LUFS, true peak <= -1.5 dBTP**, plus stems stem_voice, stem_music, stem_sfx, stem_amb,
  stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak), with wave (frames == 2633600), AND with a test AAC encode (`ffmpeg -i mix.wav -c:a
  aac -b:a 256k test.m4a`, then ebur128 on it: TP must still be <= -1.0 dBTP so AAC never clips; delete test.m4a after).

**THE SCORE (a FRESH party sound for the new series):**
- **Beat grid 109.36 BPM** (story BPM; BEAT_P 16.46 frames). **Exactly 100 beats per 1646-frame loop: beat b at b x 26336 samples**
  (BEAT_SAMPLES). Frame 0 = a downbeat. Place notes on the sample grid (never round beats to whole frames). 25 bars of 4/4.
- **An ORIGINAL upbeat Latin-pop / reggaeton-flavoured PARTY GROOVE:** a synthesized DEMBOW-style drum pattern (a round punchy kick on
  every beat, a snappy synth snare / clap on the "and-a" pattern (the 3-3-2 feel), shaker 16ths, a rim tick), a deep round sub bass
  (root-fifth bounce), BRIGHT SYNTH STABS (supersaw-ish plucks, an original 2-bar riff), synth BRASS HITS (bright, short, on the gags),
  a little marimba / steel-pan-like pluck for sunny colour. Major, sunny, confident, fun; never loud under the voice.
- **THE SIGNATURE "WORLDWIDE" MOTIF:** an original 4-note rising brass-stab figure (bright synth brass + a whoosh), used ON "went" 158
  (small), "won" 957 (full), "key" 1456 (small, golden) and "Mr. Worldwide" 1580 (FULL, the payoff).
- **0-186 THE ISLE (icy):** frame 0's HIT, then the groove starts LIGHT + chilly (kick + sub + icy bell plucks, wind); the crane-out
  60-96 = a filter sweep opening; "he actually went" 133-186 = the groove kicks in properly (a drum fill into 158).
- **186-983 THE PRANK (golden):** the FULL sunny party groove (Miami-warm: stabs, brass, shaker, pan plucks); 464-488 + 575-607 breaths:
  the groove thins to drums + bass; **607-814**: a sneaky tiptoe variation (staccato pizzicato-like plucks over the dembow) building through
  the zoom-out to the island slam; **814-983 THE VOTE STORM**: the energy builds to a frenzy (rising risers, ticking hi-hats, everything
  doubling) into the trophy fanfare 957, then a drop.
- **983-1214 THE TWIST (golden):** a cool half-time breakdown under "didn't get mad" (bass + soft stabs; the shades slide gets a cool
  wah-pluck), the groove back in full on "anywhere" 1060, a sunny lift for the invitation.
- **1214-1298 ALASKA (icy):** the groove COOLS to ICY CHIMES (glassy bell arps, airy pads, wind, a soft kick only), the plane's engine drone.
- **1298-1425 THE COAST GUARD SHOW (stage):** **EXPLODES into a FULL PARTY** (everything in, brass hits, crowd-cheer noise swells), a playful
  breakdown for the bear repellent 1385-1425.
- **1425-1499 THE KEY (icy):** chimes + groove light, a golden swell into the shing 1456.
- **1499-1646 THE PAYOFF (sunset):** a beat of near-silence on "Exiled?" (a suspense riser 1499-1543), the STAMP 1543 drops back into the
  FULL PARTY groove, the WORLDWIDE motif FULL ON 1580, then the loop tail cools to icy chimes (1612-1640) leading into frame 0's hit
  (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy brass-stab + kick + sub downbeat + the CURSOR CLICK + a "drop" thump (the landing squash)
+ a sparkly icy chime, ON frame 0 under the hook text, on stem_hit, peaking in the first 40 ms. It is ALSO the loop landing: 1620-1646 (the
cursor coming down 1620-1640, the click 1642) builds into it.

**THE AMBIENCE (stem_amb):** per place: THE ISLE = cold wind + soft sea lapping + snow hush (loop-safe at 0 / 1646); THE MAP = a light warm
air bed; THE DEN = a cosy room tone + faint outdoor birds-free breeze; MIAMI = soft ocean waves + warm breeze; KODIAK = wind + the plane;
THE HANGAR = a big reverberant room tone + the crowd's cheer swells (shaped noise, never voices); THE TOWN = soft snowy wind. Cut with the
shots (3-4 ms gates).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key word:
exile Pitbull, most remote Walmart in America, he actually went, Summer 2012, ran a contest, most new Facebook likes, a visit from Pitbull,
a sneaky idea, the most far-away store, Kodiak Alaska, an island, tens of thousands, ship him off, Kodiak won, didn't get mad, anywhere in
the world for his fans, invited the prankster, July thirtieth, landed in Kodiak, Coast Guard base, care package, bear repellent, key to the
city, Exiled? Nope. That's Mr. Worldwide.

**Cuts and the loop:** gate at the hard cuts 186 / 487 / 607 / 814 / 983 / 1140 / 1214 / 1298 / 1425 / 1499 with a 3-4 ms gate. **THE LOOP:**
the last 0.3 s flows into frame 0's hit. No hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-60** | **THE FRAME-0 HIT** (brass stab + kick + sub + CURSOR CLICK + landing "drop" thump + icy chime); the cursor rising away 0-30 (a soft rising "zwip"); snow wind; the hook's **ALASKA?! punch 29** (a bright brass blip); the push-in |
| **60-133** | **the CRANE out 60-96** (a big airy whoosh + filter sweep opening); the SHRUG 74-106 (a playful two-note "bwoop-bwoop" pluck) |
| **133-186** | he stands 128-146 (a springy rise); a drum fill; **"HE WENT." pop + the WORLDWIDE motif (small) ON 158**; ta-da sparkle; HARD CUT 186 (gate) |
| **186-300** | the descent over the map 186-206 (a whoosh); **"SUMMER 2012" pop 209** (a sunny brass blip); the FULL groove in; **STORE PINS pop 261-300** (a quick run of bubbly round "pop"s, one per pin, rising in pitch) |
| **300-487** | **the COUNTERS pop ON "contest" 318-326** (a cascade of little "ding"s); **digits ROLL 356-436** (counter TICKS accelerating, little heart "blips"); **"MOST LIKES WINS" pop 413**; **THE PRIZE CARD spin-in 434-441** (a whoosh-flip) + **a shiny "ta-ding" + brass hit ON "Pitbull." 446**; HARD CUT 487 (gate) |
| **487-607** | the den room tone; the push-in (soft swell); **the sneaky grin 537-552** (a sneaky low pizzicato walk); **THE LIGHTBULB pops 541 + "DING!" ON 544** (a bright bell ding + a warm hum); **"SNEAKY IDEA" pop 556**; brow wiggle 575-600 (two tiny cartoon "boing" plucks); HARD CUT 607 (gate) |
| **607-714** | the sneaky tiptoe groove; **THE ZOOM OUT 650-690** (a long rising "whoooosh" with a doppler + a filter sweep: "waaay out"); **THE DOTTED PATH 668-704** (a hopping run of tiny "pip"s, one per dot, skipping over the sea) |
| **714-814** | **THE KODIAK PIN SLAM ON 714** (a heavy island "THUD" + a snowy crunch + brass hit + camera kick); "KODIAK, ALASKA" pop; the push 768-784 (soft whoosh); **"AN ISLAND!" pop 786** (a bright "ta-da" + seagull-free sea splash); HARD CUT 814 (gate) |
| **814-957** | **THE HEART BLIZZARD 814-948** (a swirling airy whoosh bed full of tiny heart "blip"s, density following blizzardAt.rate); **"TENS OF THOUSANDS" pop 830**; **COUNTER TICKS rising to a FRENZY** 816-903 (a ticking that accelerates, a rising riser); **THE RACE pops 860-866**, **Kodiak overtakes ON 903** (a "zoom-past" whoosh + a swap "click") |
| **957-983** | **THE TROPHY pops 943-950** (a rising sparkle) + **the TROPHY FANFARE ON "won." 957** (the WORLDWIDE motif FULL + brass + cymbal-like noise crash + confetti pops) + camera kick; HARD CUT 983 (gate) |
| **983-1048** | **PHONE BUZZ ON 984 + 996** (a synthesized vibrating buzz, two pulses); the half-time breakdown; **THE SHADES SLIDE 1003-1010** (a cool descending "shhwip" + a wah-pluck ON "mad." 1010); the grin (a warm brass swell) |
| **1048-1140** | **"bring it on" palms 1048-1060** (a brass rise into the full groove ON 1060) + **"ANYWHERE FOR MY FANS" pop 1060**; the ticket pops into his mitten 1120-1126 (a paper fold "flick"); **the TOSS 1130-1137** (a paper-plane "fwip" whoosh flying off screen-right, panned right); HARD CUT 1140 (gate) |
| **1140-1214** | **the PAPER PLANE swoops in 1140-1168** (a whooshing paper flutter, panned left -> centre, the loop-de-loop = a doppler arc); the writer SURPRISED 1150 (a "boing!" pluck); the catch 1166 (a soft paper "tuk"); **"COME ALONG!" pop 1175** (a happy brass blip); HARD CUT 1214 (gate) |
| **1214-1298** | ICY: chimes + wind; **the PLANE's engine drone** approaching from the right (a two-prop synthesized hum with a doppler); **"JULY 30, 2012" pop 1221**; **TOUCHDOWN ON "landed" 1249** (a tyre "chirp" + a soft snow-puff whump); the roll + engine winding down 1249-1290; the door opens 1276-1284 (a soft "clunk-hiss"); Pitbull's greeting 1284 (a warm brass blip); HARD CUT 1298 (gate) |
| **1298-1352** | **THE FULL PARTY** (everything in) + **the CROWD CHEER** (shaped noise swells, synthesized claps on the beat; NEVER voices) + stage-light pulses; **"COAST GUARD SHOW" pop 1322 + a confetti burst** (a sparkly pop cluster) |
| **1352-1425** | the glide to the table (a whoosh); **the PACKAGE pops open ON 1372** (a cardboard "pop!" + a ribbon "flip"); **the BEAR pops up 1374-1380** (a cute "boop!"); **the CAN rises 1384-1390** (a rising "zwoop") + **"BEAR REPELLENT!" pop 1390**; **the BELLS JINGLE ON 1392** (synthesized little round bells) + re-jingles to 1420; mock-surprise (a comic "huh?" two-note horn, never a voice); HARD CUT 1425 (gate) |
| **1425-1499** | snowy town wind + light chimes; the mayor presents the key (a golden swell); the hand-over 1445-1456; **the KEY "SHING" ON 1456** (a bright metallic-free golden "shing" sweep made of FM bells) + the WORLDWIDE motif (small, golden) + "KEY TO THE CITY" pop; the CLAPS 1460-1494 (synthesized claps); HARD CUT 1499 (gate) |
| **1499-1572** | the sunset: **"EXILED?" pop 1505** over a suspense riser (near-silence + wind); **THE "NOPE." STAMP ON 1543** (a heavy rubber-stamp "THWACK" + camera kick) dropping back into the FULL PARTY groove; the cool head-shake 1541-1558 (a slick double "tick") |
| **1572-1612** | **THE GLOBE rises 1556-1579** (a big rising whoosh + a spinning shimmer) + **"MR. WORLDWIDE" pop + the WORLDWIDE motif FULL + confetti ON 1580** (the biggest moment) |
| **1612-1646** | THE LOOP: labels out (soft reverse pops), the globe sinks 1612-1632 (a descending whoosh), the key sparkles away 1614-1620 (a sparkle sweep), the groove cools to icy chimes + wind 1612-1640, **the CURSOR comes down 1620-1640** (a descending "zwoop") + **clicks 1642** (a click) -> straight into frame 0's hit (THE LOOP) |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.pb.json | grep -v TS6133 | grep -E 'videos/pitbull|pb_'
```

It must print nothing. tsconfig.pb.json includes src/videos/pitbull and src/sandboxes/pb_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/pb_<name>/index.tsx COMP=PitbullShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/pitbull/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time. Stills land as `x_<frame>.jpg`. Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook | 0 / 10 / 29 / 56 / 80 / 96 / 136 / 158 |
| the contest | 190 / 209 / 270 / 300 / 323 / 400 / 413 / 446 |
| the idea | 500 / 544 / 556 / 590 |
| the farthest store | 620 / 654 / 680 / 704 / 714 / 760 / 786 |
| the vote storm | 820 / 830 / 870 / 903 / 945 / 957 |
| the twist | 990 / 1010 / 1025 / 1060 / 1100 / 1126 / 1136 |
| the invitation | 1145 / 1158 / 1168 / 1175 / 1200 |
| the landing | 1221 / 1249 / 1270 / 1290 |
| the show + package | 1310 / 1322 / 1360 / 1372 / 1390 / 1400 |
| the key | 1430 / 1450 / 1456 / 1480 |
| the payoff + loop | 1505 / 1543 / 1560 / 1580 / 1612 / 1625 / 1640 / 1645 |
