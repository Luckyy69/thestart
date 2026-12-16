# "Brainwash" (YOUR BRAIN WASHES ITSELF: while you sleep, fluid washes the day's junk out of your brain; in mouse studies the gaps between brain cells got ~60 % bigger in sleep so the wash flows right through; skip sleep and the trash piles up = the foggy feeling): build brief (shared by all agents)

Comp **BrainwashShort** (src/videos/brainwash, Brainwash.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 807
frames = 26.9 s**, mix **exactly 1291200 samples @ 48 kHz**. Voice /home/user/brainwash-short/voice/{voice.wav, words.json} (25.88 s, mono;
the 0.8 s pause is already in it: "day." ends 201, "Now" 244; "facts." ends 772; **ignore every *_raw file**). Output
/home/user/brainwash-short/brain_wash_2k.mp4 via **out/runbrainwash.sh** (chunks out/chunks_brainwash, seams on the hard cuts 0 / 291 / 515 /
807; 115 and 598 sit under a wipe's full cover and are not seams).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail;
every module's LEAD PLACEHOLDER header is the build spec for that module). Mirrors "Brainfuel" + "Hotel" (BRAINFUEL_BRIEF.md, HOTEL_BRIEF.md)
and every QA lesson: the same kit, pipeline, sandboxes and rules. **"Ears" (EarsShort, ea_qa) is in QA right now: never touch
src/videos/{ears,brainfuel,hotel,dreams,past,bones,upside,babymem,stomach,shower}, src/sandboxes/ea_* (or any other short / sandbox), and
never pkill chrome.**

## THE CHANNEL UPDATE
1. **HOOK TEXT (lead-owned, DONE, wired in Brainwash.tsx): "YOUR BRAIN / WASHES / ITSELF"** ("ITSELF" yellow), three lines, HOOK_SIZE 124,
   HOOK_WORD_GAP 0.2 em. **Fully visible ON FRAME 0**, ITSELF punches ON THE SPLASH at "bath" 39 (HOOK_PULSE), gone by **HOOK_OUT 75**. Top
   HOOK_TOP .125, bottom ~HOOK_BOTTOM .33. **Nothing important under it 0-75:** BEAN's face, BRAINY's face and the sun disc sit below
   **HOOK_CLEAR_Y .36** in C1hook. Captions off 0-60 (CAP_OFF).
2. **LENGTH 26.9 s**, 5 shots, 4 cuts (115 under THE BUBBLE WIPE, 291 hard, 515 hard, 598 under THE FOG WIPE). THE BREATH (201-244: the
   glide to C2lamp, Brainy reaches for the button) is the only pause.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends included: never a lone upright digit, NO thumbs-up.** Every arm turn through edge-on uses
  `safeTurn` + shortest-path wrist blends. Open palms / fists / MITTENS only. No point anywhere.
- **Arms SHORT, BENT, SLEEVED.** No long upright tubes with knob tips; ta-da / cheer = OPEN-palm mittens at SHOULDER height; arms never cross
  a face; **no arm shoulder drawn on a NEARER card** (the knob-tube lesson).
- **Hands never at the lower belly / hips / crotch;** every transition at CHEST height or above. **Nothing stick-, knob- or tube-shaped at
  belly height** (THE BED TABLE is a little BOX-TABLE with a solid front apron: NO legs).
- **Held items only at CHEST / HEAD height:** the SPONGE (Brainy, head height), the BUCKET (Brainy, head height), the MUG (BEAN, both hands,
  chest height), the trash bags (Brainy, head height, thrown out of the door).
- **BED RULES:** full long-sleeved pyjamas; lying, the quilt covers him to the CHEST; **both hands ALWAYS ON TOP of the quilt** (chest
  height, or by the pillow / face), **never a hand under it**; scratching only head / neck / shoulder; sitting up, the quilt at the WAIST,
  hands on top at chest height or raised.
- **THE BATH:** Brainy in a ROUND, WIDE, CLAWLESS tub, FOAM to its CHEST, a SHORT ROUND FAUCET HEAD at the rim only, the SHOWER CAP on, both
  mittens ABOVE the foam, no nudity cues. A generic rubber-duck toy is fine.
- **THE WASH is a gentle BUBBLY BLUE FLOW:** wavy sheets + ribbons full of round bubbles. **No tube / hose / pipe / cable / straw shapes, no
  plumbing anywhere** (the junk leaves through a round OUTFLOW ARCH). No tube / worm fx.
- **Characters:** CUTE CARTOON EYES always. BRAINY = the brainfuel design (round, lilac-grey, NEVER pink, NEVER anatomical, never a tall
  capsule). THE CELLS = round PASTEL BUBBLE-BLOBS (no tentacles, branches or strings). No character directly behind another's hips.
- No tongue (open mouths dark plum, no pink lower fill), no nose-picking, no tall pink capsules, no smoking, no alcohol (the mug: cocoa, no
  steam that reads as smoke), no brands, no logos, no real people, no lab gear on the mouse card (a cosy sleeping mouse only).

## THE FACT (everyone must understand it)
- **Sleep drives brain clean-up:** during sleep cerebrospinal fluid flows through the brain far more and clears metabolic waste (e.g.
  beta-amyloid) faster than awake (Xie L et al., "Sleep drives metabolite clearance from the adult brain", Science 342:373-377, 2013).
- **The gaps grew ~60 %:** in sleeping mice the interstitial space between brain cells increased by about 60 % (Xie et al. 2013).
- "Skip sleep, the trash piles up" + "the foggy feeling" are the script's plain-language framing (SCRIPT.md).
- On screen: the "wash" is THE WASH (a bubbly blue flow), the "junk" is ROUND cute junk (paper balls, grey dust bunnies, a sock lump,
  crumbs), the "gaps" are the channels between round cell-blobs, the "trash" is round grey trash bags. "Your brain" is BRAINY.

## THE 4 RULES (the channel's, binding)
1. **A strange fact building to ONE twist:** your brain takes a bath -> (twist) the gaps between brain cells get 60 % bigger in sleep so the
   wash flows through -> skip sleep, the trash piles up -> the foggy feeling -> it needs a rinse.
2. **CAMERA:** few cuts (4); travel, LAND, then the key word on a STILL camera: bath 39, Seriously 68, fluid washes out the junk 138-166,
   whole day 183-189, Now 244, mouse studies 297-306, gaps between brain cells 330-356, sixty percent bigger 376-397, flow right through
   468-484, skip sleep 515-525, trash piles up 554-573, foggy 610, rinse 685, Follow 714. Glides >= 18 frames, eased, never through
   anything.
3. **LIGHT:** dusk with a LOW warm SUN DISC in the bedroom window (frame 0) -> the warm bath -> **ON 244 Brainy presses the round
   chest-height LAMP BUTTON and the blue "NIGHT WASH" lamps click on** (look "bath" -> "wash" 240-252, the cause + effect on the still
   C2lamp) -> the cool night-wash cells -> NIGHT in the bedroom (THE MOON in the window) -> THE NEXT MORNING (a morning sun disc) -> THE LOOP
   ramp "morning" -> "dusk" 770-800. No hard light-shaft lines, no full-black frames.
4. **THE MEME only at the peak (598-690): "THE FOGGY STARE"** (new: checked against every earlier meme, incl. the buffering stare, the
   scroll freeze, the grandpa ear flap, the night-guard nod, the pillow-crease stare): the next morning BEAN sits up in bed behind THE BED
   TABLE, a MUG in both hands at chest height, a soft grey CARTOON FOG CLOUD round his head, BRAINY peeking out of THE HEAD DOOR, drowsy,
   beside a tiny pile of trash bags; BEAN slowly turns to the lens (612-630), deadpan, ONE slow blink (635-651). No record scratch.

## Lessons (binding; BRAINFUEL_QA + HOTEL_QA + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: BEAN's sit-up (515-524), the mug hold (598-704), the mug set-down
  (698-704), FOLLOW (706-768), the lie-down (768-790); Brainy's scrub, dunk, sponge wave, the button press (236-252), the wheee (468-502),
  the bag throws (542-572), the bucket tip (660-706), the cheer, the duck-in + pop-up (776-800).
- **No 1-frame pops / flips; no ghost torso or blink in-betweens.** Labels pop with an overshoot; the door lid flips over 2-4 frames; the
  lamps ease on with an overshoot. **FOLLOW: the board + pole appear as ONE piece, scaling about his fist; THE POOF cloud is >= FOLLOW_W x
  0.65, opaque, then FILLED puffs.**
- **Labels appear only after the camera LANDS, SETTLED (exactly 1, no blur, no scaling) on their key word, >= 6 % of the frame height:**
  "JUNK" (C2tub 165+), "MOUSE STUDIES" (C3cells 296+), "+60%" (C3cells 375+), "PILES UP" (C4night 562+), FOLLOW (C5meme 713+). No partial
  words on holds; no label cut by a frame edge or over a face; **captions never on a plate / label** (CAP_Y per range).
- **No prop covers a face** (the bucket, the bags, the mug, the sign, the fog puffs: never over BEAN's eyes / nose / mouth or Brainy's face).
- **The light's cause stays in frame** at THE TURN (C2lamp: the button + the lamps + Brainy in one frame).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` bedroom, `inWatermarkBath`,
  `inWatermarkCells`). No sun, moon, glint, label, lamp or bubble there.
- **No floating box sets:** the bedroom + the bath are CLOSED rooms with ceilings; the cells a closed soft dome. Every set has a visible
  light source.
- **No dark halo round heads, no haze veil over a face / label / sign.** Long holds need secondary life (breathing, bubbles, motes, ripples,
  the cells' snooze, blinks: BLINKS / BLOB_BLINKS).
- **Captions never hang across a cut** (Brainwash.tsx CAP_ISSUES must stay empty: why the first cut is 115, not 112).
- **THE LOOP is seamless (807 -> 0).** The loop grid: **LOOP_N 20 cycles of CYC_P 40.35 frames** (BEAT_P 20.175 = 89.22 BPM, 40 beats).
  Periodic motion uses `cyc(f)` / `cycSin(f)` / `beatPh(f)` (never `f % CYC_P`) or is still at 0 and 807. At 807 == frame 0: camera C1hook,
  look "dusk", BEAN lying asleep (awakeAt.sit 0), the door open, Brainy up with cap + sponge, bubbles rising (doorAt(807) == doorAt(0)).

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/brainwash/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  - Starts: every 0, night 10, brain 22, takes 30, bath 39, seriously 68, while 107, sleep 119, fluid 138, washes 148, out 158, junk 166,
    whole 183, day 189, now 244, weird 253, part 261, in 291, mouse 297, studies 306, gaps 330, between 338, brain2 348, cells 356, got 364,
    sixty 376, percent 386, bigger 397, sleep2 413, so 445, wash 454, flow 468, right 477, through 484, skip 515, sleep3 525, and 545,
    trash 554, piles 563, up 573, thats 598, foggy 610, feeling 621, your3 645, literally 662, rinse 685, follow 714, facts 757.
  - Repeats are suffixed: your2, the2..the6, brain2, brain3, sleep2, sleep3, your3, a2, weird2.
  - Gaps: day.->Now 201-244, part.->In 272-291, studies,->the 320-325, sleep...->so 426-445, through.->Skip 496-515, sleep...->and 537-545,
    up.->That's 581-598, feeling.->Your 635-645, rinse.->Follow 698-714.
- **Timeline + contracts: src/videos/brainwash/story.ts.** Key everything off it. NEVER hard-code seconds. Contents: the header, BEAT,
  SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the contract points, the state functions, the palettes (BW_PAL; EYE_PAL / RL_PAL / TN_PAL / BN_PAL for
  the shared kits), CAMS / RIDE / KICKS / dofAt. **No compat block.**
- **world.ts / Brainwash.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noOverlays` (covers ov_labels,
  ov_mouse, ov_stamp, ov_wipe, ov_fog); the `dbg` camera (sets.ts; 8th value = roll).
- **glyph.ts (lead):** drawSparkle, drawPlate, drawStamp, drawPoof, drawPuff, cloudPts, drawSweat, ... (reads BN_PAL = BW_PAL).
- **Placeholders (all compile + render; every owned module is a LEAD PLACEHOLDER with a detailed BUILD header):**
  - sets_room = the brainfuel living-room shell re-pointed to the bedroom (the window + painted disc work; REBUILD into the bedroom, add the
    moon + morning sun spots). sets_bath = the brainfuel round cockpit re-pointed (REBUILD into the tiled bathhouse). sets_cells = a floor +
    backdrop.
  - props / body = primitives (bed boxes, nightstand, bed table, tub + foam disc + faucet ball + duck ball; clock disc + hand, button, a floor
    water sheet, junk balls, the cell spheres (cellR works), a stream bar).
  - BEAN = the hotel bed card (cast_bw_bean) re-wired: asleep / the jolt / sitting with a placeholder mug + a placeholder head door.
  - Brainy = the brainfuel blob (cast_bw_brainy) + placeholder cap / sponge / bucket / bag / float; NOT clipped at the door rim yet.
  - fx = bubbles, splash, ticks, thuds, a fog ring, the FOLLOW sparkle + poof. ov_* = rough working overlays.
  - The first-pass cameras are rough (the lead's cam pass reframes): frame against the CONTRACT points.
- **References (READ-ONLY):** src/videos/brainfuel (Brainy, the iris wipe, the stamp, the labels), src/videos/hotel (the bed card, the
  bedroom, FOLLOW + poof + loop), src/videos/dreams (the bedroom kit, the alarm clock, the night window). Copy what you reuse INTO your
  sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| BEDROOM | (0,0,0) | 1, 4, 5 | closed cosy bedroom x -2.6..2.6, back z -1.5, front 4.5, ceiling 2.7. THE BED along the back wall (x -1.3 headboard .. 1.0, z -1.48..-0.25, mattress 0.5); BEAN's card plane z -0.5 (head lying [-0.85, 0.76], sitting [-0.6, 1.3]; quilt top 0.68). THE WINDOW [0.3, 1.48, -1.5] 1.0 x 0.9 (sill 1.03) above the bed's foot half: dusk sun / moon / morning sun IN it. NIGHTSTAND [-1.68, 0, -1.05] top 0.58 + THE ALARM CLOCK [-1.62, 0.58, -0.95] r 0.11. TRASH pile on the quilt at [0.62, 0.7, -0.72]. BED TABLE top [-0.42, 0.86, -0.3] 0.62 x 0.32, MUG_REST [-0.52, 0.86, -0.3]. FOLLOW board [-0.8, 1.97, -0.42] 0.85 x 0.3 |
| BATH | (1000,0,0) | 2 | round tiled bathhouse (r 2.2 round [0, 0, -0.4], dome 2.95, lamps y 2.15). TUB [-0.1, 0, -0.7] r 0.78 rim 0.58, foam to 0.74, Brainy's soles [-0.1, 0.12, -0.75] (chest 0.72). FAUCET head [-0.66, 0.58, -1.05]. DUCK [0.45, 0.58, -0.12]. LAMP BUTTON top [0.92, 0.72, -0.55] r 0.13. OUTFLOW ARCH [0.55, 0, -2.5] 1.0 x 0.85. PORTHOLE [-0.7, 1.75, -2.35] r 0.42 |
| CELLS | (2000,0,0) | 3 | cell garden: 5 x 4 cells on a square grid (spacing 1.1, row 0 at y 0.55, plane z -0.6), GAP0 0.18 -> x 1.6 at gap 1 (cellR); THE STREAM along y 2.2 (in front by 0.08), x -2.9..2.9; Brainy tiny (0.26) on its duck float |

## Shot table
| shot | frames | place | look | cameras (first pass) | content |
|---|---|---|---|---|---|
| 1 | 0-115 | bedroom | dusk | C1hook STILL 0-88 -> THE PUSH (RIDE) 88-115 -> C1in | frame 0: BEAN asleep, THE HEAD DOOR open, Brainy peeking in its shower cap with the sponge, bubbles; the scrub; THE DUNK + SPLASH on "bath" 39; Brainy's deadpan "Seriously." 64-92; it waves + ducks in; THE BUBBLE WIPE 100-121 (cover 106-116, **cut 115**) |
| 2 | 115-291 | bath | bath -> wash 240-252 | C2tub STILL 115-200 -> glide 200-222 -> C2lamp STILL | Brainy in the tub with the junk; THE WASH sweeps in 134-148 and carries the junk to the arch 148-190; "JUNK" 165-202; THE DAY REEL 174-198; THE BREATH; **THE LAMP BUTTON 236-244, click 244**, the night-wash lamps on |
| 3 | 291-515 | cells | cells | C3cells STILL 291-420 -> glide 420-444 -> C3flow STILL | the MOUSE STUDIES card 290-328; the cells tight + "boop" 330-356, dozing 340-364; THE GAPS GROW 364-392, "+60%" 375-420; the wash pours in 450-468; Brainy rides the duck float 462-500, splash on "through" 484 |
| 4 | 515-598 | bedroom | night | C4night STILL | THE JOLT 515-524 (eyes wide, hair up), the alarm clock whizzing + ticking; the door pops 538-542; grumpy Brainy hurls bags landing 554 / 560 / 566 / 572; "PILES UP" 556-596; THE FOG WIPE 590-606 (cover 596-600, **cut 598**) |
| 5 | 598-807 | bedroom | morning -> dusk 770-800 | C5meme STILL 598-772 -> THE LOOP glide 772-800 -> C1hook 800-807 | THE MEME "THE FOGGY STARE" 598-690 (fog swells on "foggy" 610, the turn 612-630, the stare 626-690, the slow blink 635-651); the RINSE (bucket 660-668, tip 678-686, pour 682-694, sparkle 690, fog clears 686-700); mug down 698-704; FOLLOW 706-768 (settled 713); POOF 760-768 + the bed table poofs 762-770; BEAN lies down 768-790; Brainy ducks in 776-786, pops up with cap + sponge 790-800 = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
| frame | beat |
|---|---|
| 0 | THE SCROLL-STOPPER: asleep BEAN, door open, Brainy + cap + sponge, bubbles, dusk sun disc, hook text |
| 33-39 / **39** | the dunk / **THE SPLASH** (ITSELF pulse, kick) |
| **68** | **"Seriously."** Brainy's deadpan to the lens + slow nod |
| 88-115 | THE PUSH into the door; BUBBLE WIPE 100-121; cut 115 |
| **138-166** | **"fluid washes out the junk"**: the wave 134-148, the junk swept 148-190, "JUNK" settled 165 |
| **183-189** | **"whole day"**: the day reel 174-198 |
| 201-244 | THE BREATH (glide to C2lamp 200-222; the reach 230-236) |
| **244** | **"Now"**: THE LAMP BUTTON click, the night-wash lamps on (kick) |
| 291 | cut: THE CELLS |
| **297-306** | **"mouse studies"**: the card settled 296-322 |
| **330-356** | **"gaps between brain cells"**: boops 330 / 338 / 348 / 356 |
| **376-397** | **"sixty percent bigger"**: the gaps grow 364-392, "+60%" settled 375 |
| **468-484** | **"flow right through"**: the stream 450-468, the ride 462-500, the splash 484 |
| **515-525** | cut + **"Skip sleep"**: THE JOLT |
| **554-573** | **"trash piles up"**: bag thuds 554 / 560 / 566 / 572, "PILES UP" settled 562 |
| 590-606 | THE FOG WIPE (cut 598) |
| **610** | **"foggy"**: the fog puff (THE MEME 598-690) |
| 612-651 | the turn, the stare, the slow blink |
| **685** | **"rinse"**: the tip + pour, sparkle 690, the fog washes away 686-700 |
| **714** | **"Follow"**: the sign settled 713, grin + nod |
| 760-807 | THE POOF, the lie-down, morning -> dusk, Brainy's duck-in + pop-up = frame 0 |

## Key reads (at phone size)
- C1hook: BEAN's sleeping face + Brainy in the door + the sun disc, all below .36; nothing in the watermark corner.
- C2tub: Brainy's face above the foam, the junk, the arch; "JUNK" clear of Brainy. C2lamp: Brainy + the button + the lamps in one frame.
- C3cells: several whole cell faces + their gaps; the card and "+60%" clear of the cells' faces. C3flow: the duck float mid-frame on 484.
- C4night: BEAN's wide eyes, the clock, the pile, the moon; "PILES UP" over the pile, clear of both faces.
- C5meme: BEAN chest-up, the mug, the fog round his head (never over his face), Brainy + its tiny pile in the door; the FOLLOW board whole.

## Contract exports (code against these names; the lead merges)
- **story.ts state (t = seconds):** `doorAt` {open, peek, bubbles}, `splashAt` {dunk, splash, drip}, `washAt` {flow 0..1, ph, glow},
  `junkAt` {on, out, day, label}, `lampAt` {press, on, click}, `mouseAt` {card, snore, z}, `gapAt` {gap 0 tight -> 1 = +60 %, sleepy, boop,
  pct, snooze}, `throughAt` {flow, ride, splash, ph}, `awakeAt` {sit, wide, clock, tick}, `trashAt` {n, pile 0..1, drop, thud, stamp, tiny},
  `fogAt` {wipe, fog, puff, turn, stare, blink, drowsy}, `rinseAt` {bucket, tip, pour, sparkle, clear}, `followAt` {mug, table, sign,
  sparkle, grin, nod, poof, cheer}, `sunAt` {up, moon, morn}, `brainyAt` {cap, sponge, scrub, deadpan, wave, wheee, throw, grumpy, drowsy,
  cheer}, `brainySoles`, `brainyScale`, `beanMoodAt` {asleep, wide, stare, refreshed, grin}, `blinkAt`, `blobBlinkAt`, `labelsAt` {junk,
  pct, mouse, stamp}, `wipeAt(f)` (THE BUBBLE WIPE), `cellR(g)`, `cellC(i, j)`, `BAG_LANDS`.
- **story.ts anchors (world):** `beanHeadPt(sit)`, `clockPt`, `windowPt`, `trashPt`, `bedTablePt`, `mugRestPt`, `tubPt`, `foamPt`,
  `faucetPt`, `buttonPt`, `outflowPt`, `cellPt(i, j)`, `streamPt(u)`; the local constants (BED_*, BEAN_*, QUILT_*, NIGHTSTAND_*, CLOCK_*,
  WINDOW_*, TRASH_C, BAG_R, BEDTABLE_*, MUG_REST, FOLLOW_*, BH_*, TUB_*, FOAM_Y, FAUCET_C, DUCK_C, LAMP_BTN_*, OUTFLOW_*, CELL_*, GAP0,
  STREAM_*), the overlay spots JUNK_SCR / PCT_SCR / MOUSE_SCR / STAMP_SCR / WIPE_SCR / FOGWIPE_SCR.
- **sets (a):** `BEDD`, `BATHD`, `CELLSD`, `worldSun`, `rigAt`, `warmSkyAt`, `inWatermark`, `inWatermarkBath`, `inWatermarkCells`;
  sets_room `discAt`, `WIN_RECT`, `skyGoldAt`; sets_bath `BULBS`, `bulbK`, `PORT_Z`, `RING_C`.
- **body (b):** `buttonTopAt(t)` (Brainy's press target), `clockFaceAt()` (fx ticks).
- **cast (c):** `headAt`, `eyesAt`, `mouthAt`, `handAt`, `signAt`, `signHomeAt`, `headDoorAt` {p, tilt}, `mugAt`, `headScr`, `beanStateAt`,
  `castAt`; cast_bw_bean `BED_K`, `doorPtOf`; cast_bw_brainy `brainyHead`, `brainyMouth`, `brainyHand`, `brainyCards`.

## On-screen text (the COMPLETE list; spelling exact; nothing else)
"YOUR BRAIN / WASHES / ITSELF" (hook), "JUNK", "MOUSE STUDIES", "+60%", "PILES UP", "FOLLOW", the captions, the watermark. No text on the
clock, the cap, the bags, the bucket, the mug, the duck, the day icons.

## Looks (looks.ts; first pass in place)
- **dusk** (shot 1; shot 5 from 800 = THE LOOP): the low warm sun (BR_SUN 262 / 4; lights the room from 30 deg), the SUN DISC low in the
  window, warm patches across the quilt, blue shade, haze + motes.
- **bath** (shot 2 to 244): warm wall lamps (BH_KEY 75 / 38), steamy warm haze. **wash** (244-291): the cool aqua night-wash glow, caustics.
- **cells** (shot 3): the night-wash blue (CE_KEY 100 / 40), glowing pastel cells.
- **night** (shot 4): cool moonlight (BR_MOON 274), THE MOON in the window. **morning** (shot 5 598-770): pale cool-gold (BR_MORN 285),
  the morning sun disc higher in the window; ramps to dusk 770-800.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/bw_<name>/videos/brainwash/` (with videos/bridge and videos/common; entry
`src/sandboxes/bw_<name>/index.tsx`). Sandboxes: **bw_sets, bw_interior, bw_cast.** The merge base is **/home/user/lookmatch/brainwash_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes: a `sets_bw*` / `lightfx_bw*`; b `body_bw*` / `props_bw*` / `ov_*`;
  c `cast_bw*` / `fx_bw*`.
- Do NOT edit story.ts, world.ts, Brainwash.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state
  value story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch: src/videos/brainwash (the lead's), src/videos/{ears,brainfuel,hotel,dreams,past,bones,upside,babymem,stomach,shower} or any
  other short, any other sandbox (**never src/sandboxes/ea_***), src/Root.tsx. **Never pkill chrome.**
- **MEMORY IS TIGHT: stills in batches of <= 8, ONE render process at a time, scale 0.4.**
- **Disk is tight:** always set REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp. Note the bundle folder list before you
  render; afterwards delete ONLY the new `remotion-webpack-bundle-*` whose bundle.js names YOUR sandbox path `sandboxes/bw_<name>`, and your
  stills. Never delete anything else in /home/user/remotion-tmp, /tmp/remotion* or node_modules/.cache (never guess).
- Use PRIVATE still / script paths (out/brainwash/<name>/; never shared scratchpad scripts or scratchpad root files).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | bw_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_room** (bedroom placeholder), **sets_bath** (placeholder), **sets_cells** (placeholder), sets_kit, sets_mat, sets_dmkit, sets_entex + new sets_bw*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_bw*) |
| b INTERIOR / PROPS + overlays | bw_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_bw* / props_bw*), `ov_*.tsx` (**ov_wipe**, **ov_fog**, **ov_labels**, **ov_mouse**, **ov_stamp**), ov_kit.ts |
| c CAST + FX | bw_cast | `cast.ts`, `cast_*.ts` (**cast_bw_bean**, **cast_bw_brainy** + the kit files cast_rl_* / cast_tn_* / cast_dm_* / cast_nb / cast_bean / cast_bsb / cast_yawn / cast_kit), `fx.ts`, `fx_*.ts` (fx_cam, fx_port + new fx_bw*) |
| lead | (src/videos/brainwash) | `story.ts`, `world.ts`, `Brainwash.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### Prop ownership (EVERY prop, sign, plate and held item has exactly ONE owner)
| prop / element | owner | where |
|---|---|---|
| bedroom shell: walls + star-dot wallpaper, floor, ceiling, skirting, a framed soft picture, THE WINDOW (frame, sill, glass, curtains + tie-backs) | a | sets_room |
| the view in the window: dusk / night / morning skies, far rooftops + lit windows at night (no text) | a | sets_room |
| THE SUN DISC (dusk), THE MOON, THE MORNING SUN painted in the window (sunAt up / moon / morn) | a | sets_room (discAt) + looks |
| bath shell: tiled round wall, dome + skylight ring, the warm WALL LAMPS + the blue NIGHT-WASH lamps (lampAt.on), THE OUTFLOW ARCH, THE PORTHOLE, a towel hook + towel, a plant | a | sets_bath |
| cells dome + backdrop | a | sets_cells |
| all light: window pools, haze, motes, rims, the moon glow, the morning light, the lamps' glows, the wash caustics (bath + cells), the button's glow, the clock face glow | a | lightfx / lightfx_place |
| THE BED (frame, headboard, mattress, the quilt's overhang matching cast's quilt, footboard), THE NIGHTSTAND, the rug | b | props |
| THE BED TABLE (box-table + a plate with a round pastry; poofs 762-770) | b | props |
| THE TUB + FOAM + THE FAUCET HEAD + THE DUCK toy + bath mat | b | props |
| THE ALARM CLOCK (awakeAt.clock / tick) | b | body (clockFaceAt) |
| THE LAMP BUTTON + drum (lampAt) | b | body (buttonTopAt) |
| THE WASH water (tub ripples, the wave, the floor flow to the arch; washAt) | b | body |
| THE JUNK + THE DAY REEL (junkAt) | b | body |
| THE CELL WALL (cellC / cellR, faces, boops; gapAt) | b | body |
| THE STREAM (throughAt) | b | body |
| THE BUBBLE WIPE (wipeAt) | b | ov_wipe.tsx |
| THE FOG WIPE (fogAt.wipe) | b | ov_fog.tsx |
| "JUNK", "+60%" (labelsAt) | b | ov_labels.tsx |
| THE MOUSE STUDIES card + the sleeping mouse + its "z" (mouseAt) | b | ov_mouse.tsx |
| "PILES UP" stamp (trashAt.stamp) | b | ov_stamp.tsx |
| BEAN (pyjamas, hair, faces, the quilt + pillow IN his card), THE HEAD DOOR (rim + lid, doorAt.open) | c | cast_bw_bean |
| THE MUG (held at chest height; on the table at MUG_REST after 704) | c | cast_bw_bean (mugAt) |
| THE FOLLOW SIGN (board + pole ONE piece) | c | cast_bw_bean (signAt) |
| BRAINY + THE SHOWER CAP + THE SPONGE + THE BUCKET + THE TRASH BAGS (in flight + the pile on the quilt + the tiny meme pile) + THE DUCK FLOAT | c | cast_bw_brainy |
| door bubbles, THE SPLASH, the lamp click ticks, the cell boop rings, the splash crown, the clock ticks, the thud puffs, THE FOG CLOUD round his head, THE RINSE pour + sparkle, the FOLLOW sparkle, THE POOF (sign + table) | c | fx |
| hook text, captions, watermark, cameras | lead | |

### a. SETS + LOOKS (sandbox bw_sets)
Build the bedroom (sets_room: replace the living-room dressing, keep the painted-disc logic; add the MOON + MORNING-SUN disc spots, night
sky + stars, lit rooftop windows), the tiled bathhouse (sets_bath: tiles, lamps + night-wash lamps on lampAt.on, the arch, the porthole), the
cells dome (sets_cells), and the light (lightfx_place: morning light, the night-wash glows + caustics, the cells' glow). Tune looks.ts so
every look reads (faces bright, never murky). Check frames 0, 60, 150, 240, 250, 350, 480, 540, 640, 785, 806.

### b. INTERIOR / PROPS + overlays (sandbox bw_interior)
Build props.ts + body.ts per their headers (the box-table bed table; the tub; the clock; the button; THE WASH + junk + day reel; the cell wall
with sleepy faces; the stream), and the five overlays per their headers ("JUNK", "+60%", the mouse card, "PILES UP", the bubble + fog wipes).
Every label >= 6 % and SETTLED on its key word. Check 104, 110, 118, 166, 186, 244, 300, 340, 380, 470, 484, 563, 592, 598, 604, 765.

### c. CAST + FX (sandbox bw_cast)
Rebuild BEAN's faces + the head door + the mug + the fog stare (cast_bw_bean) and Brainy's props + the door clip (cast_bw_brainy); the fx
per fx.ts. Safety first: every hand pose + in-between at 0.4. Check 0, 20, 39, 68, 96, 150, 240, 244, 484, 520, 554, 572, 610, 640, 685,
714, 764, 790, 806.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points: C1hook (faces + sun below .36, the door +
Brainy whole), the push landing on WIPE_SCR at 100, C2tub (Brainy's face above the foam, the arch in frame), C2lamp (cause + effect), C3cells
(the card + "+60%" clear of the cell faces), C3flow (the float mid-frame on 484), C4night (BEAN + clock + pile + moon), C5meme (BEAN, mug,
fog, Brainy, tiny pile, FOLLOW without overlap), the loop glide 772-800, CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/brainwash-short/audio/mix.wav, muxed by out/runbrainwash.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/ears-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: the .py files ONLY; NOT its
  wavs, mix.wav, stems, build.log or __pycache__) into **/home/user/brainwash-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction** (snores, yawns,
  "wheee" = SYNTH tones / noise only). No OS / app sounds, no recognisable melody of any real song, lullaby, ad jingle, cartoon or game-show
  cue. **ORIGINAL melodies + synthesized SFX only.**
- Retarget build.py: **FPS 30, TOTAL 807, DUR 26.9 s, N = 1291200 samples, 48 kHz stereo**; `assert TOTAL * SR // FPS == N == 1291200`
  and `abs(DUR - 807/30) < 1e-6`. **CUTS = [0, 115, 291, 515, 598, 807]** (115 + 598 under wipes). Key the cues off this brief, the beat grid
  and story.ts: BEAT, BLINKS, doorAt, splashAt, washAt, junkAt, lampAt, mouseAt, gapAt, throughAt, awakeAt, trashAt (BAG_LANDS), fogAt,
  rinseAt, followAt, wipeAt. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (25.88 s, mono, centred). **NOT voice_raw.wav / words_raw.json.** The pause is in it ("day." 201, "Now" 244).

**Output and checks:**
- **mix.wav: exactly 1291200 samples, integrated -15 LUFS, true peak <= -1.5 dBTP**, plus stems stem_voice, stem_music, stem_sfx, stem_amb,
  stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1291200).

**THE SCORE:**
- **Beat grid 89.22 BPM** (story BPM; BEAT_P 20.175 frames). **Exactly 40 beats per 807-frame loop: beat b at b x 32280 samples**
  (BEAT_SAMPLES). Frame 0 = a downbeat. Place notes on the sample grid (never round beats to whole frames).
- **0-244: a cosy BUBBLY LULLABY-FUNK in a MAJOR key** (ORIGINAL): a soft MARIMBA motif (a sleepy rocking two-bar "rub-a-dub" figure), a
  PLUCKY SYNTH counter-line, a BRUSHED kit (brush swishes on 2 + 4, a soft kick), a WARM round BASS. Bath-time happy, never loud.
  - THE PUSH + BUBBLE WIPE 88-121: a rising bubbly shimmer into a soft "bloop" at full cover (the cut 115 under it).
  - Shot 2: the groove with a little extra marimba sparkle while the junk washes out; THE BREATH 201-244 thins to bass + brushes.
- **From the LAMP CLICK 244: a cool "NIGHT WASH" LO-FI GROOVE**: same BPM + key centre, a dusty lo-fi drum loop (soft kick, rimshot,
  shaker), warm electric-piano-ish chords, a deep round bass, and WATER-LIKE ARPEGGIOS (a filtered plucky synth with a gentle ripple /
  chorus, rising + falling like flowing water). The marimba motif returns softly as a memory.
  - Shot 3: the night-wash groove; the gaps growing 364-392: a slow upward filter swell; "flow right through" 468-484: the arpeggios run
    across the stereo field left -> right with the duck float.
  - Shot 4 (515-598): the groove drops to a tense sparse version (bass + ticking hats) under the clock ticks; the bag thuds punch in.
  - **THE MEME 598-690: a FOGGY LOW HUM** (a soft detuned low pad, muffled, the beat gone) **+ a SILENCE BEAT** (music to near-zero over ~4
    frames around the turn 626-640, held ~0.4 s, the voice untouched). **No record scratch.**
  - "rinse" 685: the rinse sparkle clears the fog: the groove returns bright (a cymbal-free shimmer + the marimba motif).
  - FOLLOW 714 -> THE LOOP 770-807: the lullaby-funk comes back and builds into frame 0's downbeat.

**THE FRAME-0 HIT (channel standard):** a bright BUBBLE-POP hit ON frame 0 under the hook text, on stem_hit, peaking in the first 40 ms (a
cluster of 3-4 synthesized bubble pops + a warm low thump + a marimba stab). It is ALSO the loop landing: 790-806 builds into it.

**THE AMBIENCE (stem_amb):** the bedroom at dusk (0-115, 800-807): a soft warm room tone + a far, quiet evening air (filtered noise; no
birds, no traffic); the bath (115-291): a soft wet room tone, faint drips + a gentle water lap (synth noise), warmer; the night wash after
244 adds a soft flowing-water bed; the cells (291-515): a muffled underwater-ish bed + slow bubble trickles; the bedroom at night (515-598):
a quiet night tone + the clock; the morning (598-800): a bright soft room tone. Loop-safe at 0 / 807.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb or echo on the narration. Never mask a key
word: bath, seriously, fluid washes out the junk, whole day, now the weird part, mouse studies, gaps between brain cells, sixty percent
bigger, flow right through, skip sleep, trash piles up, foggy, rinse, follow for more weird body facts.

**Cuts and the loop:** gate at the hard cuts 291 / 515 with a 3-4 ms gate; 115 is covered by the wipe's bloop, 598 by the fog's whoosh.
**THE LOOP:** the last 0.3 s flows into frame 0's bubble-pop hit. No hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-32** | **THE BUBBLE-POP HIT on frame 0** + the lullaby-funk + room tone; soft bubble pops as bubbles leave the door (loop-safe); **SPONGE SQUEAKS** on the scrub 4-32 (short pitched synth squeaks) |
| **33-60** | the dunk 33-39 (a quick "gloop" down); **"bath" 39: THE SPLASH** (a bright watery splash: filtered-noise burst + bubbly pitched plinks); drips 44-74 (tiny plinks) |
| **60-100** | **"Seriously" 68**: a tiny deadpan "bonk" note on Brainy's nod; a soft synth SNORE from BEAN (filtered noise + a low sine purr, no voice) under it; the wave 92-100 (a little squeak) |
| **100-121** | THE PUSH whoosh + THE BUBBLE WIPE (a rising bubbly shimmer -> a soft "bloop" at full cover; cut 115 under it); the iris opens 116-121 (a reverse bubble shimmer) |
| **115-200** | the bath room tone + bubbles; **THE WASH 134-148: a rolling FLOWING-WATER WHOOSH** (a soft wave swell); **the JUNK SWOOSH 148-190** (a long swirling swoosh panning toward the arch, little tumbling plonks); "JUNK" pop 159-165; the day reel 174-198 (four tiny pops, one per icon) |
| **200-243** | THE BREATH: the groove thins; the reach 230-236 (a little anticipating rise) |
| **244-290** | **"Now" 244: THE LAMP CLICK** (a crisp chunky switch click) **+ a cool SHIMMER swell + the switch to the NIGHT-WASH groove**; the water starts to ripple-glow (a soft watery arpeggio fade-in) |
| **291-330** | HARD CUT 291: the cells bed; **THE MOUSE CARD pop 290-296** (a soft paper pop) + **the MOUSE SNORE** (a tiny high synth snore-whistle on 298 + 310, no voice) |
| **330-363** | **"gaps / between / brain / cells": the CELLS "BOOP" on 330 / 338 / 348 / 356** (round soft pitched boops, rising a step each) |
| **364-420** | the gaps grow 364-392 (a slow stretchy upward filter swell); **"sixty" 376: THE +60% STING** (a bright short two-note "ta-daa" synth sting, on the label settle 375) |
| **420-500** | the glide; **the wash pours in 450-468 (a flowing-water whoosh)**; Brainy's ride 462-500: a synth "wheee" (a sine glide up, no voice) + the water arpeggios L -> R; **"through" 484: the SPLASH** |
| **515-545** | HARD CUT 515: night tone; **THE JOLT** (a quick "boing"-free springy synth zip up) + the **CLOCK TICKS** on every beat (a crisp tick-tock) + the hands whizzing 520-544 (a fast ratchet whirr); the door pop 540 (a cork-ish synth pop) |
| **545-596** | **TRASH-BAG THUDS on 554 / 560 / 566 / 572** (soft heavy thumps + a papery rustle, a little bigger each time) + a whoosh on each throw 542-566; **"piles" 563: the STAMP slam** (a short punchy thunk) |
| **590-606** | **THE FOG WIPE: a soft muffled fog WHOOSH** (low filtered noise swell; cut 598 under it) |
| **598-690** | **THE MEME: the FOGGY LOW HUM**; "foggy" 610: a soft "fwump" puff; the turn 612-630: near silence; **the SILENCE BEAT ~626-640**; the slow blink 641 (a tiny soft "blip"); the bucket lift 660-668 (a light clink) |
| **685-713** | **"rinse" 685: the RINSE** (a bright bubbly pour 682-694) **+ the RINSE SPARKLE 690** (a glittery chime run); the fog clears 686-700 (the hum lifts away); the mug set down 698-704 (a soft ceramic tap) |
| **706-759** | **"Follow" 714: the sign sparkle 706** (a bright twinkle) + the lullaby-funk back; the nod 720-736; Brainy's cheer 716-752 |
| **760-807** | **THE POOF 760-768** (a soft puff) + the table poof 762-770; the lie-down 768-790 (a soft quilt rustle); Brainy ducks in 776-786 (a "gloop") and pops up 790-800 (a bubbly "blip" + bubbles); the groove builds into frame 0's bubble-pop hit (THE LOOP) |

## Rules (everyone)

**Typecheck:**

```
cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.bw.json | grep -v TS6133 | grep -E 'videos/brainwash|bw_'
```

It must print nothing. tsconfig.bw.json includes src/videos/brainwash and src/sandboxes/bw_*.

**Stills (your sandbox):**

```
cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/bw_<name>/index.tsx COMP=BrainwashShort PROPS='{"noCaptions":true}' nice -n 15 timeout 900 node scripts/bridge-stills.mjs out/brainwash/<name>/x_ <frames> 0.4
```

- Batches of <= 8 frames, one process at a time. Delete your stills + YOUR bundle folder afterwards.

**Check frames:**

| set | frames |
|---|---|
| the hook | 0 / 20 / 39 / 68 |
| the push + wipe | 96 / 106 / 115 / 120 |
| the wash + junk | 140 / 166 / 186 |
| THE TURN | 236 / 244 / 252 |
| the cells | 300 / 340 / 380 / 400 |
| the ride | 470 / 484 |
| the night | 520 / 554 / 566 / 572 |
| the fog wipe | 592 / 598 / 604 |
| THE MEME | 610 / 630 / 641 / 660 |
| the rinse | 685 / 692 |
| FOLLOW | 714 / 740 |
| the poof + loop | 764 / 785 / 806 |
