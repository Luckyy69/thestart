# "Fearsmell" (YOU CAN SMELL FEAR. LITERALLY: scientists collected armpit sweat from people watching scary movies; then strangers sniffed it. THE TWIST: just smelling fear sweat made the sniffers make a scared face too: their eyes went wide, and they had no idea why. Fear is contagious... through your nose (de Groot et al., Psychological Science 2012).): build brief (shared by all agents)

Comp **FearsmellShort** (src/videos/fearsmell, Fearsmell.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 736
frames = 24.533 s**, mix **exactly 1177600 samples @ 48 kHz**. Voice /home/user/fearsmell-short/voice/{voice.wav, words.json} (23.51 s,
mono; the 0.8 s pause is already in it: "it." ends 240, "Now" 283; "facts." ends 699; **ignore every *_raw file**). Output
/home/user/fearsmell-short/fear_smell_2k.mp4 via **out/runfearsmell.sh** (chunks out/chunks_fearsmell, seams on the cuts 0 / 83 / 332 /
552 / 632 / 736).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail;
every module's LEAD PLACEHOLDER header is the build spec for that module). Mirrors "Laugh" (LAUGH_BRIEF.md: the seated kit, the scientist
blobs, the pipeline) and "Mosquito" (the lab set) and every QA lesson (PLANEFOOD_QA.md, BRAINWASH_QA.md, BRAINFUEL_QA.md, HOTEL_QA.md,
EARS_QA.md, **MOSQUITO_QA.md, LAUGH_QA.md** (the most relevant)): the same kit, pipeline, sandboxes and rules.
**Never touch src/videos/{laugh,mosquito,ears,planefood,brainwash,brainfuel,hotel,dreams,past,bones,upside,babymem,stomach} (or any other
short), any other sandbox, and never pkill chrome.**

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Fearsmell.tsx): "YOU CAN / SMELL / FEAR"** ("FEAR" yellow), three lines, HOOK_SIZE 124,
   HOOK_WORD_GAP 0.2 em. **Fully visible ON FRAME 0**, FEAR punches ON "fear" 17 (HOOK_PULSE), gone by **HOOK_OUT 75**. Top HOOK_TOP .125,
   bottom ~HOOK_BOTTOM .33. **Nothing important under it 0-75:** every face, the jar, the puff and THE SUN DISC sit below **HOOK_CLEAR_Y
   .36** in C1hook. Captions off 0-45 (CAP_OFF).
2. **LENGTH 24.5 s**, 5 shots, 4 HARD cuts (83 "Scientists", 332 "Just", 552 "Fear is contagious", 632 the pause before "Follow"). The
   pause 240-283 (THE BREATH before "Now the weird part": SCI A hops to the button) is the only long pause.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO thumbs-up, no bumps on fists.** Open palms / fists /
  MITTENS only (the shared four-equal-lobe mittShape). Every arm transition through mixArm / viaArm (LIFTED, shortest path). No pointing.
- **Arms SHORT, BENT, SLEEVED.** BEAN's shrug ("no idea why") = OPEN mittens at SHOULDER height just outside the shoulders; the popcorn
  hold + the collar pull at CHEST / CHIN height; arms never cross a face; never long upright tubes with knob tips (not in the scared pops
  either: **scared = the FACE only**, the arms stay down / at the chest).
- **Hands never at the lower belly / hips / crotch;** every transition at CHEST height or above (CHEST_MIN clamp). **Nothing stick-, knob-
  or tube-shaped at belly height:** the stools are fat DRUMS, the stands + the button console are FAT SOLID plinths (never a thin column).
- **SWEAT = clean + cartoony:** the volunteers (PAL + PIP) wear small ROUND WHITE COTTON PADS at their torso sides under the arms, **arms
  DOWN / bent at the chest, NEVER raised to show an armpit**; SCI B collects them on a FLAT TRAY at chest height; they go into a round glass
  jar labelled "FEAR" (one "CALM" jar beside it). **Sweat drops = cute light-blue TEARDROPS on FOREHEADS only.**
- **SNIFFING = a LEAN toward the jar / the puff** (head forward + down a touch, eyes half shut). **NEVER a hand or a mitten at the nose. No
  tongue.** THE SMELL PUFF = soft ROUND green-grey puffs (2-3 overlapping round blobs): never a wavy tube, a hose, a straw or a stream.
- **SCARED FACE = CUTE:** big round wide eyes (white + dark pupil + shine), raised brows, a tiny CLOSED dark "o" mouth (filled, no inside
  detail). Never creepy, never bloodshot, never an open screaming mouth.
- **THE GHOST MOVIE = a CUTE round friendly-spooky cartoon ghost** (dot eyes, rosy cheeks, a small "o" mouth, little round arms) on a
  night-blue screen with stars: no gore, no real film, no brand, no text. Popcorn bowls held in BOTH mittens at CHEST height (no drinks, no
  straws).
- **THE COLLAR (the meme's end):** BEAN pulls his sweatshirt's roll collar up over his nose with both mittens at CHIN height ON THE COLLAR;
  the mittens never touch the nose; his eyes stay visible above it.
- No nose-picking, no tall pink capsules, no smoking, no alcohol, no brands / logos, no hoses / pipes / cables / cords / straws (THE LAMP is
  flush on the ceiling: no cord; THE SCREEN sits on a solid cabinet: no cables). Everyone fully clothed; nobody directly behind anyone's hips.

## THE FACT (everyone must understand it)
- **Fear sweat is a signal:** sweat was collected from the armpits of men while they watched scary film clips (or disgusting clips); other
  people later smelled the samples without knowing what they were (de Groot JHB, Smeets MAM, Kaldewaij A, Duijndam MJA & Semin GR,
  "Chemosignals communicate human emotions", Psychological Science 2012;23(11):1417-1424).
- **Smelling it copies the fear:** the sniffers of fear sweat made a fearful facial expression themselves (more activity in the muscle that
  widens the eyes), opened their eyes wider and took in more of their surroundings, without consciously noticing the smell (same study).
- **Earlier:** people picked out the sweat of people who had watched frightening films above chance (Chen D & Haviland-Jones J, Perceptual
  and Motor Skills 2000;91:771-781).
- On screen: "smell fear" = BEAN's frame-0 sniff + shock at the FEAR jar; "armpit sweat ... scary movies" = THE MINI CINEMA (cute ghost,
  popcorn, cotton pads hopping onto SCI B's tray, into the FEAR jar); "strangers sniffed it" = BEAN + SCI A sniffing a "?" jar (they don't
  know); "Now the weird part" = THE BIG RED BUTTON -> SPOOKY MODE; "a scared face too" = BEAN's face morphs into the scared face + THE TWIN
  CARD (MOVIE WATCHER = SNIFFER); "eyes went wide" = THE EYE POP + ring burst; "no idea why" = the shrug + "NO IDEA WHY ?"; "contagious
  through your nose" = THE NOSE DOMINO.

## THE 4 RULES (the channel's, binding)
1. **A strange fact building to ONE twist:** you can smell fear (literally) -> scientists collected scary-movie armpit sweat -> strangers
   sniffed it -> (twist) the sniffers made the scared face too, eyes wide, without knowing why -> fear is contagious through your nose.
2. **CAMERA:** 4 cuts; travel, LAND, then the key word on a STILL camera: smell fear 9-17, literally 46, armpit sweat 113-125, scary movies
   157-167, strangers sniffed 208-223, Now 283, scared face 398-407, eyes went wide 454-469, no idea why 510-524, contagious 565, through your
   nose 596-608, Follow 644. Glides >= 18 frames (the push-in 12), eased, never through anything.
3. **LIGHT:** a cosy GOLDEN-HOUR LAB: two big ROUND WINDOWS with a LOW SUN DISC outside (window A), long warm shadows toward the lens,
   blue shade, haze + motes (frame 0) -> **THE TURN (C2calm, the cause in frame): SCI A presses THE BIG RED BUTTON ON "Now" 283 -> the round
   "SPOOKY MODE" CEILING LAMP clicks on purple (283-287), the room goes a moody but BRIGHT purple-blue (look "golden" -> "spooky" 285-301),
   the blinds roll HALFWAY down (285-305: soft, the sun disc + some sky stay visible, no hard shafts)** -> spooky through THE NOSE DOMINO +
   FOLLOW -> **THE LOOP: the button again 699-702, lamp off 702-706, blinds up 704-722, golden back 704-724** = frame 0. Never a dark or
   full-black frame.
4. **THE MEME only at the peak (552-632): "THE NOSE DOMINO"** (new: no earlier short has it): THE ROW (screen-left -> right: SCI B, PIP,
   PAL, BEAN) by the row stand + the FEAR jar; the green puff rises from the jar into SCI B's nose -> SCI B's eyes POP WIDE (558) -> the puff
   HOPS to PIP (pop 566, ON "contagious" 565) -> to PAL (pop 576) -> drifts slowly toward BEAN (582-612); BEAN SEES it coming (584-596),
   DEADPANS into the lens (594+), and slowly pulls his sweatshirt COLLAR up over his nose (600-612: mittens at chin height on the collar);
   the puff BUMPS the collar ON 612 and fizzles (612-622); he holds the deadpan above the collar to the cut 632.

## Lessons (binding)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the popcorn holds (cinema shots), the tray (SCI B), the button reach
  (SCI A 274-293, 694-711), the shrug (498-538), the collar pull (600-612), FOLLOW (632-724).
- **No 1-frame pops / flips; no ghost torso or blink in-betweens.** Labels pop with an overshoot. **FOLLOW: board + pole appear as ONE piece
  scaling about BEAN's RIGHT fist (633-641, settled 642); ONE round LIGHT poof (>= FOLLOW_W x 0.65, opaque, then filled puffs) swallows
  both ON 704 (703-713).** FOLLOW board >= 7 % of the frame height (FOLLOW_H 0.4 m in C5follow ~ 13 %).
- **Labels appear only after the camera LANDS, SETTLED (exactly 1, no blur, no scaling) on their key word, >= 6 % of the frame height:**
  "LITERALLY" (45+), "STRANGERS" (207+), "SPOOKY MODE" (288+), "SCARED FACE" (397+), THE TWIN CARD (406+), "NO IDEA WHY" + "?" (509+ / 515+),
  FOLLOW (642+). **Captions never on a label** (CAP_Y per range in Fearsmell.tsx).
- **No prop covers a face** (the jar, the bowls, the tray, the sign, the labels, the twin card, the puffs (they only touch a NOSE as they
  shrink into it), the ring burst, the pop stars: never over an eye or a mouth). Faces never cropped.
- **The light's cause stays in frame** at the turn (C2calm: SCI A + THE BUTTON + THE LAMP + a window with its blind) and on the loop.
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark`). No window sun, lamp,
  label or fx there.
- **No floating box sets:** the lab is a closed room (floor, ceiling, walls, round windows with a painted golden view + THE SUN DISC).
- **No dark halo round heads, no haze veil over a face / label.** Long holds need secondary life (breathing, the popcorn crunch, the ghost's
  bob, the lamp's hum, motes, blinks: BLINKS / FRIEND_BLINKS / SCI_BLINKS; blinks are skipped while scared-wide).
- **Captions never hang across a cut** (Fearsmell.tsx CAP_ISSUES must stay empty).
- **THE LOOP is seamless (736 -> 0).** **LOOP_N 23 cycles of CYC_P 32 frames** (BEAT_P 16 = 112.5 BPM, 46 beats). Periodic motion uses
  `cyc(f)` / `cycSin(f)` / `beatPh(f)` (never `f % CYC_P`) or is still at 0 and 736. At 736 == frame 0: camera C1hook, look "golden",
  blinds up, lamp off, BEAN leaning in at the FEAR jar (sniff 1) with the scared face SNAPPED on (730-734) and the loop puff rising into his
  nose (714-742 wraps to 6).

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/fearsmell/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  - Starts: you 0, can 5, smell 9, fear 17, literally 46, scientists 83, collected 100, armpit 113, sweat 125, from 132, people 137,
    watching 146, scary 157, movies 167, then 201, strangers 208, sniffed 223, it 233, now 283, the 289, weird 292, part 299, just 332,
    smelling 339, fear2 351, sweat2 359, made 368, the2 373, sniffers 376, make 390, a 395, scared 398, face 407, too 416, their 446, eyes
    454, went 463, wide 469, and 494, they 499, had 504, no 510, idea 515, why 524, fear3 552, is 560, contagious 565, through 596, your
    604, nose 608, follow 644, for 655, more 660, weird2 668, body 677, facts 685 (ends 699).
  - Pauses: fear.->Literally 29-46, Literally.->Scientists 64-83, movies.->Then 182-201, it.->Now 240-283 (THE BREATH), part.->Just
    310-332, too.->Their 427-446, wide...->and 485-494, why.->Fear 536-552, contagious...->through 587-596, nose.->Follow 622-644.
- **Timeline + contracts: src/videos/fearsmell/story.ts.** Key everything off it. NEVER hard-code seconds. Contents: the header, BEAT, SHOTS,
  CUTS, LOOK_RAMPS, SUN_FROM, the contract points, the state functions, the palettes (FS_PAL; EYE_PAL / RL_PAL / TN_PAL / BN_PAL = FS_PAL
  for the shared kits), CAMS / RIDE / KICKS / dofAt. **No compat block.**
- **world.ts / Fearsmell.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (covers ov_labels +
  ov_twin); the `dbg` camera (sets.ts; 8th value = roll).
- **glyph.ts (lead):** drawSparkle, drawPlate, ... (reads BN_PAL = FS_PAL).
- **Placeholders (all compile + render; every owned module is a LEAD PLACEHOLDER with a BUILD header):**
  - sets_lab = THE LAB shell (checker floor, ceiling, wallpaper + dado, two ROUND WINDOWS with a painted golden view + THE SUN DISC in
    window A, THE BLINDS (blindsAt), shelves with round flasks + a plant, THE SPOOKY MODE LAMP (flush dome, spookyAt.lamp), a clock with no
    numbers). lightfx_place = LabFx (window sun glows dimmed by the blinds, the lamp glow, sun + lamp pools, motes).
  - props = the drum STOOLS, THE STAND + THE ROW STAND (fat plinths), THE SNIFF JAR (lid, FEAR / "?" labels), THE SIDE TABLE + FEAR / CALM
    jars (+ pads), THE SCREEN on its cabinet with THE GHOST MOVIE (canvas), THE BUTTON CONSOLE + THE BIG RED BUTTON.
  - BEAN + PAL + PIP = the seated card kit (cast_fs_bean): per-shot seats (seatAt / seatK), the sniff lean, dot eyes -> THE SCARED FACE
    (wideEye), the "o" mouth, forehead sweat drops, worn cotton pads, popcorn bowls, BEAN's shrug, THE COLLAR, FOLLOW. THE SCIENTISTS
    (cast_fs_sci) = blobs with coats + goggles, the sniff, THE BUTTON reach, THE TRAY, the scared pop. fx = the puffs, pad hops, popcorn
    hops, the ring burst, the domino pop stars, FOLLOW sparkle + poof. ov_* = rough working overlays (labels + the twin card).
  - The first-pass cameras are rough (the lead's cam pass reframes): frame against the CONTRACT points.
- **References (READ-ONLY):** src/videos/laugh (the seated kit, the blobs, labels, FOLLOW + poof + loop), src/videos/mosquito (the lab).
  Copy what you reuse INTO your sandbox under your own prefix.

## Place (one world offset)
| place | offset | shots | what |
|---|---|---|---|
| LAB | (0,0,0) | 1-5 | room x -3.8..3.8, back wall z -3, front z 6, ceiling 3.2. ROUND WINDOWS (back wall) A [-1.3, 1.85] (THE SUN DISC: LAB_SUN_UV) + B [1.2, 1.85], r 0.8, blinds halfway max. THE LAMP [0.15, 3.12, -0.7] r 0.34. **THE SNIFF STATION:** BEAN's stool x -0.55 (seat 0.45, card z 0; head ~[-0.55, 1.3]), THE STAND [-0.17, 0, 0.3] top 0.86 r 0.15 + THE SNIFF JAR (r 0.1, h 0.2). THE BUTTON CONSOLE [0.95, 0, -0.35] top 0.86 (button r 0.1). SCI A: sniff spot [0.32, 0, -0.05] (shot 2 to 258) / button spot [1.42, 0, -0.35]. **THE MINI CINEMA (screen-right):** PAL stool [1.75, 0.45, -0.35], PIP [2.38, 0.45, -0.35]; THE SCREEN [3.0, 1.62, -2.1] 1.6 x 1.0, yaw -0.7, on a cabinet; SCI B [3.08, 0, 0.2] with THE TRAY; SIDE TABLE [2.72, 0, 0.8] top 0.8 r 0.3 + FEAR jar [2.6, 0.8, 0.8] + CALM jar [2.86, 0.8, 0.8]. **THE DOMINO ROW (shot 4 only; screen-left):** SCI B [-2.7, 0, -0.1], ROW STAND [-2.33, 0, 0.34] top 0.72 (+ the jar), PIP [-1.98, 0.45, 0], PAL [-1.28, 0.45, 0], BEAN at his station. FOLLOW board [-1.0, 1.95, 0.18] 1.0 x 0.4. Sun bearing 264 / el 14; spooky key 250 / 62 (the lamp). |

## Shot table
| shot | frames | look | cameras (first pass) | content |
|---|---|---|---|---|
| 1 | 0-83 | golden | C1hook STILL 0-83 | frame 0: BEAN on his stool LEANING IN at the open FEAR jar on its stand, the green puff rising into his nose, his eyes SNAPPED WIDE (the cute shock), sweat drops; the round window + low SUN DISC behind; FEAR punch 17 (the eye re-pop); the shock fades to a worried blink 56-83; **"LITERALLY" ON 46**; **HARD CUT 83** |
| 2 | 83-332 | golden -> spooky 285-301 | C2cinema STILL 83-182 -> glide 182-200 -> C2calm STILL 200-332 | THE MINI CINEMA: PAL + PIP with popcorn + cotton pads + forehead sweat, the cute ghost floats in 90-110; **the pads hop onto SCI B's tray 114-128 (landed ON "sweat" 125)**; **the ghost's BOO 153-176 (ON "scary" 157): PAL + PIP scared-wide, popcorn hops**; the tray tips the pads into the FEAR jar 154-178; glide to THE SNIFF STATION; BEAN + SCI A (curious "hmm?") at the "?" jar, **"STRANGERS" ON 208**, the lid pops 212, **the sniff 214-244 ("sniffed" 223)**; THE BREATH: SCI A hops to the button 258-272; **"Now" 283: THE BUTTON -> SPOOKY MODE (lamp, blinds, look), "SPOOKY MODE" ON 289**, BEAN looks up 288-312; **HARD CUT 332** |
| 3 | 332-552 | spooky | C3close STILL 332-440 -> push-in 440-452 -> C3eyes STILL 452-476 -> pull-back 476-494 -> C3shrug STILL 494-552 | BEAN's close-up: the puff 336-352 ("smelling" 339), his face MORPHS 392-397 into THE SCARED FACE **settled ON "scared" 398** ("SCARED FACE" 398) + **THE TWIN CARD ON "face" 407** (MOVIE WATCHER = SNIFFER, to 438); push in: **THE EYE POP 452-468, SETTLED ON "wide" 469 + the ring burst 469-481**; pull back: **the shrug 498-538 + "NO IDEA WHY" ON 510 + the "?" ON 515**; **HARD CUT 552** |
| 4 | 552-632 | spooky | C4domino STILL 552-632 | **THE NOSE DOMINO** (see rule 4): pops 558 / 566 / 576, the drift 582-612, BEAN sees 584-596, deadpan 594+, **THE COLLAR 600-612**, bump 612, fizzle 612-622; **HARD CUT 632** |
| 5 | 632-736 | spooky -> golden 704-724 | C5follow STILL 632-708 -> THE LOOP glide 708-728 -> C1hook 728-736 | BEAN at his station; **FOLLOW** rises 633-641 (settled 642, ON "Follow" 644) + sparkle 640, proud grin + nod 648-664; SCI A presses the button again 694-711 (lamp off 702-706); **POOF ON 704** (703-713); blinds up + golden back 704-724; BEAN eases back to the frame-0 pose 708-724, the loop puff 714+, the sniff 714-726, the scared SNAP 730-734 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
smell 9, fear 17 (HOOK_PULSE), literally 46, scientists 83 (cut), armpit 113, sweat 125, scary 157, movies 167, strangers 208, sniffed 223,
Now 283 (THE BUTTON), the 289 (SPOOKY MODE), smelling 339, scared 398, face 407, eyes 454, wide 469, no 510, idea 515, fear3 552 (cut),
contagious 565, through 596, nose 608, follow 644.

## Key reads (at phone size)
- C1hook: BEAN's scared face + the jar's "FEAR" label + the puff + the sun disc in the window, all below .36; nothing in the watermark corner.
- C2cinema: PAL + PIP's faces + popcorn + pads, THE SCREEN's ghost, SCI B + the tray, the FEAR + CALM jars on the side table.
- C2calm: BEAN + the "?" jar + SCI A + THE BUTTON + THE LAMP (in frame for the turn) + a window with its blind; "STRANGERS" / "SPOOKY MODE"
  clear of faces.
- C3close: BEAN's head + shoulders + the jar top; "SCARED FACE" above, THE TWIN CARD below his chin (never over it). C3eyes: the eyes big +
  the ring burst AROUND the head (never over the eyes). C3shrug: the open palms at shoulder height + "NO IDEA WHY ?" above.
- C4domino: the whole row (SCI B, PIP, PAL, BEAN) + the row stand + jar + the puff hops, every face whole.
- C5follow: the FOLLOW board whole, clear of faces, the left edge and the watermark.

## Contract exports (code against these names; the lead merges)
- **story.ts state (t = seconds):** `sniffAt(t, who)`, `scaredAt(t, who)`, `dominoAt` {pop, i, sees, deadpan, bump}, `DOMINO_POP`, `popAt`
  {hook, eyes, ring}, `puffAt(t)` -> Puff[] {from, to, u, k, hop, bump} (`PUFFS`, ends "jar" | Who), `jarAt` {at, label, open, lidPop,
  glow}, `movieAt` {on, bob, peek, boo, glow}, `padsAt` {worn, hop, toJar, inJar, onTray}, `trayAt` {held, tilt, pads}, `popcornAt(t, who)`
  {held, crunch, spill}, `sweatAt(t, who)`, `spookyAt` {k, lamp, hum}, `buttonAt` {reach, press, lit}, `blindsAt(t)`, `twinAt` {card},
  `shrugAt(t)`, `collarAt(t)`, `followAt` {sign, sparkle, grin, nod, poof, reset}, `beanMoodAt` {scared, sniff, bewildered, curious, lookUp,
  sees, deadpan, shrug, grin}, `friendMoodAt(t, who)` {scared, watch, sniff, crunch}, `labelsAt` {literally, strangers, spooky, scared,
  twin, noIdea, noIdeaQ}, `blinkAt`, `friendBlinkAt`, `sciBlinkAt`.
- **story.ts anchors (world):** `seatAt(who, id)`, `headRestPt(who, id)`, `beanHeadPt`, `sciPt(who, id, t)`, `sciHeadRest`, `jarPt(id)`,
  `jarMouthPt(id)`, `fearJarPt`, `followPt`, `lampPt`, `buttonPt`, `screenPt`, `inShot(id)`; the constants (LB_*, WIN_*, LAMP_*, SEAT_Y,
  STOOL_R, BEAN_X, STAND_*, JAR_*, BUTTON_*, SCI_A_*, SCREEN_*, CIN_*, SCI_B_*, SIDE_*, JAR_FEAR_C, JAR_CALM_C, ROW_*, FOLLOW_*, SCI_SC), the
  overlay spots LITERALLY_SCR / STRANGERS_SCR / SPOOKY_SCR / SCARED_SCR / TWIN_SCR / NOIDEA_SCR.
- **sets (a):** `LABD`, `worldSun`, `rigAt`, `spookyRigAt`, `inWatermark`, `inWatermarkOf`; sets_lab `LabShell`, `labSunLocal`,
  `labLampLocal`; lightfx `fkAt`; lightfx_place `loopT`, `hookW`, `cornerK`, `LabFx`.
- **props / overlays (b):** props self-contained (`Props`); ov_kit `textW`, `placeBox`, `Word`, `solve`, `facesOver`, `hits`; ov_labels
  `Labels`, `twinRect`; ov_twin `Twin`.
- **cast (c):** `headAt(id, t, who)`, `nosePt(id, t, who)`, `handAt(id, t, side, who)`, `padAt(id, i)`, `padHopU(i, t)`, `trayAt3(id, t)`,
  `signAt`, `signHomeAt`, `signPoofAt`, `headScr`, `beanAt`, `castAt`, `Who`; cast_fs_bean `seatK`, `SITTERS`, `Sitter`, `signCenter`,
  `drawMitt`, `wideEye`, `sweatDrops`; cast_fs_sci `sciCards`, `sciHeadAt`, `trayPt`.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"YOU CAN / SMELL / FEAR" (hook), "LITERALLY", "STRANGERS", "SPOOKY MODE", "SCARED FACE", THE TWIN CARD's "MOVIE WATCHER" + "SNIFFER" + "=",
"NO IDEA WHY" + "?", the jar labels "FEAR" / "CALM" / "?", "FOLLOW", the captions, the watermark. No text on the screen / ghost movie, the
button, the lamp, the coats, the tray, the bowls, the clock.

## Looks (looks.ts; first pass in place)
- **golden** (shot 1, shot 2 to 285, shot 5 from 724 = THE LOOP): low warm sun through the round windows (264 / 14), THE SUN DISC in window
  A, long shadows toward the lens, blue shade, haze + motes.
- **spooky** (285-704): THE LAMP on: a moody purple-blue room that stays BRIGHT (key from the lamp 250 / 62, soft shadows), the blinds
  halfway (the disc + sky still visible below them), faces bright, never murky, never dark.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/fs_<name>/videos/fearsmell/` (with videos/bridge and videos/common; entry
`src/sandboxes/fs_<name>/index.tsx`). Sandboxes: **fs_sets, fs_interior, fs_cast.** The merge base is **/home/user/lookmatch/fearsmell_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes: a `sets_fs*` / `lightfx_fs*`; b `props_fs*` / `ov_*`; c `cast_fs*` /
  `fx_fs*`.
- Do NOT edit story.ts, world.ts, Fearsmell.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state
  value story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch: src/videos/fearsmell (the lead's), src/videos/{laugh,mosquito,ears,planefood,brainwash,brainfuel,hotel,dreams,past,bones,
  upside,babymem,stomach} or any other short, any other sandbox, src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT: stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **DISK IS FULL-ish (~4.4 GB free):** always set REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp; check `df -h /`
  first. Note the bundle folder list before you render; afterwards delete ONLY the new `remotion-webpack-bundle-*` whose bundle.js names
  YOUR sandbox path `sandboxes/fs_<name>` (and the org.chromium.* / remotion-*-assets* dirs YOUR run created, by name + time), and your
  stills. Never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache (never guess).
- Use PRIVATE still / script paths (out/fearsmell/<name>/; never shared scratchpad scripts or scratchpad root files).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | fs_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_lab** (placeholder), sets_kit, sets_mat + new sets_fs*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_fs*) |
| b INTERIOR / PROPS + overlays | fs_interior | `props.ts`, `props_*.ts` (props_kit + new props_fs*), `ov_*.tsx` (**ov_labels**, **ov_twin**), ov_kit.ts |
| c CAST + FX | fs_cast | `cast.ts`, `cast_*.ts` (**cast_fs_bean**, **cast_fs_sci** + the kit files cast_rl_* / cast_tn_* / cast_dm_* / cast_nb / cast_bean / cast_bsb / cast_yawn / cast_kit), `fx.ts`, `fx_*.ts` (fx_cam, fx_port + new fx_fs*) |
| lead | (src/videos/fearsmell) | `story.ts`, `world.ts`, `Fearsmell.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, sign, plate and held item has exactly ONE owner)
| prop / element | owner | where |
|---|---|---|
| THE LAB shell: checker floor, ceiling, wallpaper + dado + trims, the wall-mounted shelves with flasks / jars / the potted plant, the clock (no numbers) | a | sets_lab |
| THE TWO ROUND WINDOWS (frames + the painted golden view: hills, sky, clouds) + THE SUN DISC in window A | a | sets_lab (+ looks sky) |
| THE BLINDS (soft roll-down cloth + hem bar; blindsAt: halfway max) | a | sets_lab |
| THE SPOOKY MODE LAMP (flush round dome + brass rim on the ceiling, no cord; cream off -> glowing purple on) | a | sets_lab |
| all light: the window sun glows (dimmed by the blinds), THE LAMP's glow + pool, the sun pools, haze, motes; both looks | a | lightfx / lightfx_place / looks |
| the drum STOOLS (BEAN's station, the cinema pair, the row pair) | b | props |
| THE STAND + THE ROW STAND (fat solid plinths) | b | props |
| THE SNIFF JAR (glass, the lid + its pop / tip, the "FEAR" / "?" labels, the inner glow) | b | props |
| THE SIDE TABLE + THE FEAR JAR (+ the pads inside once padsAt.inJar) + THE CALM JAR (lidded, its own pads) + their labels | b | props |
| THE SCREEN (frame + cabinet, no cables) + THE GHOST MOVIE (movieAt: bob, peek, BOO) | b | props |
| THE BUTTON CONSOLE + THE BIG RED BUTTON (buttonAt: press, lit) | b | props |
| "LITERALLY", "STRANGERS", "SPOOKY MODE", "SCARED FACE", "NO IDEA WHY" + its "?" disc (labelsAt) | b | ov_labels.tsx |
| THE TWIN CARD (two round scared portraits, "MOVIE WATCHER" = "SNIFFER" plates, the "=" disc) | b | ov_twin.tsx |
| BEAN (coral sweatshirt with the ROLL COLLAR, navy shorts; faces: sniff, scared, bewildered, curious, look-up, eye pop, shrug, sees, deadpan, grin) | c | cast_fs_bean |
| PAL (mint tee, ginger curls) + PIP (lilac hoodie, dark bob, yellow beanie): faces (watch, scared, sniff, domino pops), forehead sweat | c | cast_fs_bean |
| the worn COTTON PADS (at PAL's + PIP's torso sides until they hop) | c | cast_fs_bean (padAt) |
| the POPCORN BOWLS (PAL + PIP, both mittens at chest) | c | cast_fs_bean |
| THE COLLAR pull (BEAN, shot 4) | c | cast_fs_bean |
| THE FOLLOW SIGN (board + pole ONE piece) | c | cast_fs_bean (signAt) |
| THE SCIENTISTS (coats, goggles; SCI A's sniff + button press; SCI B's sniff + domino pop) + THE TRAY (+ the pads on it) | c | cast_fs_sci (trayPt) |
| THE SMELL PUFFS (all flights incl. the domino hops + the collar bump), THE PAD HOPS (armpits -> tray -> FEAR jar), THE POPCORN HOPS, THE RING BURST, THE DOMINO POP STARS, FOLLOW sparkle + THE POOF | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox fs_sets)
Build THE LAB (sets_lab: a cosy cartoon lab, big ROUND windows with a lush golden view and THE SUN DISC low in window A, the blinds, the
shelves, THE SPOOKY MODE LAMP), and the light (golden hour; the bright purple-blue "spooky" look after the button; back to golden on the
loop). Tune looks.ts so both looks read (faces bright; spooky stays BRIGHT, never murky). Check frames 0, 60, 150, 260, 283, 290, 305, 400,
470, 580, 650, 704, 715, 735.

### b. INTERIOR / PROPS + overlays (sandbox fs_interior)
Build props.ts per its header (stools, stands, THE SNIFF JAR + lid + labels, side table + FEAR / CALM jars, THE SCREEN + THE GHOST MOVIE,
THE BUTTON CONSOLE) and the overlays (the five labels + THE TWIN CARD). Every label >= 6 % and SETTLED on its key word ("SPOOKY MODE" is
wide: two lines if a one-liner at 6 % does not fit with margins); the twin card's portraits read as the scared face at phone size. Check 0,
46, 100, 157, 208, 212, 283, 289, 398, 407, 510, 516, 580.

### c. CAST + FX (sandbox fs_cast)
Rebuild BEAN + PAL + PIP (the sniff lean, THE SCARED FACE + its morph 392-398, the eye pop, sweat drops, worn pads, popcorn, the shrug, the
domino pops, sees / deadpan, THE COLLAR, FOLLOW + the loop reset), THE SCIENTISTS (the sniff, the hop + THE BUTTON, THE TRAY + tilt, SCI B's
domino pop), and the fx per fx.ts. Safety first: every hand pose + in-between at 0.4. Check 0, 10, 17, 70, 120, 157, 170, 222, 270, 283,
345, 398, 469, 475, 515, 558, 566, 576, 600, 612, 640, 704, 720, 735.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points: C1hook (BEAN + jar + sun below .36), C2cinema
(SCI B + the tray close to the lens; the screen readable), C2calm (BEAN + SCI A + the button + THE LAMP + a window in ONE vertical frame),
C3eyes (too tight in the first pass: the ring burst must sit AROUND the head), C4domino (four characters across a vertical frame), C5follow
(board vs left edge + watermark), the loop glide 708-728, CAP_Y.

## AUDIO (sound agent; audio = /home/user/fearsmell-short/audio/mix.wav, muxed by out/runfearsmell.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/laugh-short/audio** (the .py files ONLY: build.py, dsp.py, instruments.py, sfx_gen.py; NOT its
  wavs, mix.wav, stems, build.log or __pycache__) into **/home/user/fearsmell-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, NO HUMAN VOICE (real OR synthesized)** for any
  sniff, gasp or reaction (the sniff = filtered noise; the ghost's "wooo" = a sine glide). No formant / vowel synthesis that reads as a
  voice. No recognisable melody of any real song, jingle, horror / spooky film or TV theme, cartoon or game cue (no "Toccata", no
  theremin-film quotes). **ORIGINAL melodies + synthesized SFX only.**
- Retarget build.py: **FPS 30, TOTAL 736, DUR 24.5333 s, N = 1177600 samples, 48 kHz stereo**; `assert TOTAL * SR // FPS == N == 1177600`
  and `abs(DUR - 736/30) < 1e-6`. **CUTS = [0, 83, 332, 552, 632, 736]** (all hard). Key the cues off this brief, the beat grid and
  story.ts: BEAT, BLINKS, sniffAt, scaredAt, popAt, PUFFS / puffAt, jarAt, movieAt, padsAt, trayAt, popcornAt, spookyAt, buttonAt,
  blindsAt, twinAt, shrugAt, dominoAt / DOMINO_POP, collarAt, followAt, labelsAt. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (23.51 s, mono, centred). **NOT any *_raw file.** The pause is in it ("it." ends 240, "Now" 283).

**Output and checks:**
- **mix.wav: exactly 1177600 samples, integrated -15 LUFS, true peak <= -1.5 dBTP**, plus stems stem_voice, stem_music, stem_sfx, stem_amb,
  stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak), with wave (frames == 1177600), AND with a test AAC encode (`ffmpeg -i mix.wav -c:a
  aac -b:a 256k test.m4a`, then ebur128 on it: TP must still be <= -1.0 dBTP so AAC never clips; delete test.m4a after).

**THE SCORE:**
- **Beat grid 112.5 BPM** (story BPM; BEAT_P 16 frames). **Exactly 46 beats per 736-frame loop: beat b at b x 25600 samples**
  (BEAT_SAMPLES). Frame 0 = a downbeat. Place notes on the sample grid (never round beats to whole frames).
- **A playful ORIGINAL "spooky-cute" score, minor-but-silly:** PIZZICATO STRINGS (the tiptoe pulse), CELESTA / MUSIC-BOX (the hook motif:
  a little original creepy-cute figure), a soft THEREMIN-LIKE SINE LEAD with a slow vibrato (answers the motif), a TIPTOE BASSOON-LIKE SYNTH
  (staccato low line on the beat), light, never loud, never genuinely scary.
- **0-283: WARM + LIGHT** (golden hour: pizzicato + music box + the bassoon tiptoe, the sine lead only as a sweet little answer; the cinema
  83-200 adds a soft "movie" shimmer).
- **283 "Now": EXTRA SPOOKY MODE** through 704: a LOW DRONE pad enters with the lamp hum, CELESTA TRILLS, the sine lead wider vibrato, the
  pizzicato slightly darker (lower octave, low-passed) but still playful; the domino 552-632 keeps the groove tight under the pops.
- **704-736: back to warm** (the lamp off, golden): the drone fades, the music box returns and builds into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** the music-box motif's first note + a bright pizzicato/celesta downbeat chord + a big cute EYE BOING
(BEAN's shock) + a soft sniff whoosh tail, ON frame 0 under the hook text, on stem_hit, peaking in the first 40 ms, layered with a soft low
thump. It is ALSO the loop landing: 708-735 (the sniff 714-726, the snap 730-734) builds into it.

**THE AMBIENCE (stem_amb):** the cosy lab: a soft room tone (gentle filtered noise), a very faint flask bubble now and then (synth), the
clock's soft tick (quiet, on the beat grid); after 283 the LAMP HUM (a soft low sine hum, loop-safe) under a slightly darker filter; warm
again after 704. Loop-safe at 0 / 736.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key
word: you can smell fear, literally, scientists collected armpit sweat, scary movies, strangers sniffed it, now the weird part, smelling
fear sweat, a scared face too, their eyes went wide, no idea why, fear is contagious, through your nose, follow for more weird body facts.

**Cuts and the loop:** gate at the hard cuts 83 / 332 / 552 / 632 with a 3-4 ms gate. **THE LOOP:** the last 0.3 s flows into frame 0's hit.
No hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-45** | **THE FRAME-0 HIT** (motif + eye BOING + sniff tail); the warm groove; **the FEAR punch 17: a second smaller eye "pop"** (popAt.hook) + a soft celesta sting; a tiny worried blink plink 56-70 |
| **45-83** | **"LITERALLY" pop 46** (a round label pop); HARD CUT 83 |
| **83-130** | THE MINI CINEMA: a soft movie shimmer; the ghost floats in 90-110 (a gentle rising sine "wooo" glide, NO voice); **POPCORN CRUNCH** (soft synth crunch ticks on PAL / PIP's crunch rhythm, quiet, panned); **THE PAD HOPS 114-128: four soft "puff" plops in a rising run (staggered every 3 frames), landing on the tray ON "sweat" 125** (a soft cushiony tap) |
| **150-182** | **THE GHOST'S BOO 153-166 ("scary" 157): a bigger "wooo" sine glide up + a cute vibrato wobble** -> PAL + PIP's scared eyes: **two quick eye BOINGS 155 / 158**; the popcorn hops 157 (3-4 tiny poppy blips); the tray tips 156-166 (a soft tilt swish) and the pads drop into the FEAR jar 160-172 (four little glassy plinks) |
| **182-283** | the glide 182-200 (a soft swish); C2calm: BEAN + SCI A's curious "hmm?" (a questioning pizzicato pluck 206); **"STRANGERS" pop 208**; **JAR LID POP 212** (a cork-like "pop" + a tiny glassy rattle as it tips); **THE SNIFF 214-244 ("sniffed" 223): two filtered-noise SNIFF whooshes (BEAN + SCI A, slightly offset, no voice)**; the puffs rise (soft airy fizz); THE BREATH 240-283: the groove thins; SCI A's sideways hop 258-272 (two tiptoe bassoon blips) |
| **283-332** | **"Now" 283: THE BUTTON CLUNK** (a chunky soft-plastic clunk ON 283) **+ THE LAMP clicking on 283-287 (a warm electric "vmmm" rising into the LAMP HUM)**; **THE BLINDS ROLL 285-305** (a soft fabric roll, two windows, gently panned); the score turns SPOOKY MODE (the drone + celesta trills); **"SPOOKY MODE" pop 289** (a purple-ish celesta sparkle); BEAN looks up 288 (a tiny questioning pluck); HARD CUT 332 |
| **332-398** | the close-up: the puff 336-352 + **a SNIFF whoosh ON "smelling" 339**; the tension: the drone + a slow tiptoe; **THE MORPH 392-397: a rising cartoon "sproing" into ONE EYE BOING settled ON "scared" 398** + "SCARED FACE" pop 398 |
| **398-452** | **THE TWIN CARD pop 407 ("face")** (two quick card plinks + a soft "=" ding); the push-in 440-452 (a short rising swell) |
| **452-494** | **THE EYE POP: a stretchy rising "boooing" 452-468 -> a big cute POP ON "wide" 469 + THE RING BURST 469-481** (a bright celesta / glass ring shimmer spreading out, stereo widening) |
| **494-552** | the shrug 498-506 (a soft two-note "shrug" pluck, up then down); **"NO IDEA WHY" pop 510 + the "?" PLINK ON 515-516** (a bright questioning plink); HARD CUT 552 |
| **552-632** | **THE NOSE DOMINO:** a SNIFF whoosh + puff fizz per sniffer (SCI B 552-560, PIP 560-568, PAL 570-578) and a **RISING CHAIN OF EYE POPS: SCI B 558, PIP 566 (ON "contagious" 565), PAL 576** (each a semitone or two higher, each with a tiny pop-star sparkle); the slow drift 582-612 (a soft wavering sine glide toward BEAN); BEAN sees it 584 (a tiny dry pluck), deadpan 594+ (the groove drops to a dry tiptoe); **THE COLLAR ZIP / SWISH 600-612** (a soft fabric zip-swish rising), **the puff BUMPS the collar ON 612** (a soft muffled "pff") and fizzles 612-622; HARD CUT 632 |
| **632-704** | the spooky groove; **FOLLOW rises 633-641** (a bright rising celesta sweep) + **sparkle 640**; the grin + nod 648-664 (a tiny pluck); SCI A presses the button again 698-702 (a smaller clunk) and the lamp hum winds down 702-706 |
| **703-736** | **THE POOF ON 703-704** (one soft round cushiony puff); the blinds roll up 704-722 (a soft reversed roll); golden back 704-724 (the drone fades, the music box returns); the loop puff + **the sniff 714-726** (a sniff whoosh) and **the scared SNAP 730-734** lead straight into frame 0's hit (THE LOOP) |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.fs.json | grep -v TS6133 | grep -E 'videos/fearsmell|fs_'
```

It must print nothing. tsconfig.fs.json includes src/videos/fearsmell and src/sandboxes/fs_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/fs_<name>/index.tsx COMP=FearsmellShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/fearsmell/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time. Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook | 0 / 10 / 17 / 46 / 70 |
| the cinema | 100 / 125 / 157 / 170 |
| the strangers | 208 / 212 / 223 / 265 |
| THE TURN | 280 / 283 / 290 / 305 |
| scared face | 345 / 398 / 407 / 430 |
| eyes went wide | 460 / 469 / 476 |
| no idea why | 505 / 516 / 535 |
| THE NOSE DOMINO | 556 / 566 / 576 / 590 / 600 / 612 / 625 |
| FOLLOW | 636 / 644 / 680 |
| the poof + loop | 704 / 710 / 720 / 730 / 735 |
