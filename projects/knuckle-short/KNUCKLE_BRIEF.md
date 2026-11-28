# "Bubble Pop" (why knuckles crack): build brief (shared by all agents)

Bean Stories short #18. Vertical cartoon science short, 37.07 s (TOTAL **1112 frames @ 30 fps** = voice 36.08 s + ~1 s
tag), final render 2K (1440x2560). The bar is funny ("Live Wire", src/videos/funny, just finished: this skeleton copies
its architecture 1:1), growl and freeze. Make it insanely good AND FUNNY. House style: flat bean-head characters
(Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink lines.
Family-friendly. ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.** Watermark + captions on (same
systems as funny: common/Watermark.tsx, common/Captions.tsx, already wired in Knuckle.tsx).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Cracking your knuckles isn't your bones snapping. It's a bubble being born.").
   It climbs to ONE twist: a doctor cracked ONLY his LEFT hand for 60 years, never his right: NO arthritis in EITHER
   hand... and won an IG NOBEL for it.
2. CAMERA: very few cuts. Travel, LAND, then the key word is said while the camera is still. Continuous moves + portal
   transitions. Exactly ONE hard cut (the peak, shot 3, "Pop.").
3. LIGHT: low sun, long shadows, blue shade, haze. The light CHANGES when the story turns ("Now the weird part": the
   warm spa -> the doctor's study under venetian-blind stripes; then again at "The result?": the x-ray lightbox).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak (shot 3, "POP.").

## Read first
- Script/facts: /home/user/knuckle-short/SCRIPT.md; words: /home/user/knuckle-short/voice/words.json (-> words.ts,
  generated: W = word starts (s), WF = word frames; repeats get suffixes: your, your2 ..., knuckles2, arthritis2, hand2).
- Timeline + contracts: **src/videos/knuckle/story.ts** (header = every place's layout; SHOTS with every beat in the
  comments; BEAT = named frames; LOOK_RAMPS; SUN_FROM; state functions hookAt, jointAt, peakAt, refillAt, studyAt,
  yearAt, LEFT_POPS, stageAt; KNUCKLE_L, DIAL_L, CLOCK_L, LIGHTBOX_L; CAMS / RIDE). Key everything off these. NEVER
  hard-code seconds.
- world.ts (lead-owned) calls Sets, Joint, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`,
  then draws `castAt()` character cards + `fxAt()` effect cards. Composition = Knuckle.tsx (captions + watermark).
- Safe zones (1080x1920): watermark top-left (x < 420, y 150-215); captions centred at y ~1345 (band ~1270-1420).
  Keep faces, sign/calendar/x-ray text and key gags out of both.
- Technique (READ-ONLY): **funny/*** (the closest sibling: sets_kit.ts + sets_tex.ts = rooms with their own light rig +
  painted textures; arm.ts/arm_kit.ts/arm_town.ts = a giant organic interior with a little town; cast_bean.ts /
  cast_folk.ts / cast_kit.ts = BEAN incl. the meme face, finger folk, portraits; fx.ts/fx_draw.ts = bursts, x-ray window,
  "BA-DUM-TSS"; props.ts = the split-flap plaque; lightfx.ts/lightfx_kit.ts = beams, motes, spotlight), growl/* (belly =
  organic interior), freeze/* (its peak = a hard cut to the meme face), bridge/* (library). Quality bar: funny stills in
  /home/user/remotion-demo/out/fn/.
- Smoke stills of this skeleton: /home/user/remotion-demo/out/kn/sk_60.jpg, sk_500.jpg, sbx_sheet.jpg (381/700/1060).

## Places (separate world offsets; full layout in the story.ts header)
| place | offset | what |
|---|---|---|
| LIB | (0,0,0) | sunny school LIBRARY, low warm MORNING sun through three tall arched windows in the RIGHT wall (x +3.6, z -2/0/+2). Reading TABLE top y 0.74 (x -1.6..1.6, z -0.45..0.45). BEAN SITS behind it at (0,0,-0.85) facing +z; his interlaced KNUCKLES pushed toward the lens at KNUCKLE_L (0.02,0.9,-0.78). Back table z -1.9 with two READERS (x -0.7 / +0.75); LIBRARIAN at her desk (-1.3,0,-2.6/-2.95), "QUIET PLEASE". Shelves on the back wall z -3.2. |
| JOINT | (1000,0,0) | inside the knuckle: the "SYNOVIAL SPA". Golden fluid pool (surface y 0) inside a pink translucent CAPSULE dome (r 6.5); deck ring r > 3.2 (y 0.15). Two BONE ENDS along x at axis y 0.7: METACARPAL head (-x, dome, r 1.5) + PHALANX base (+x, cup, r 1.4); faces at x = -/+ gapAt(id,t) (0.12 rest -> 0.85 pulled). BABY BUBBLE at (0,0.8,0), radius bubbleR(id,t) (-> 0.62). LIFEGUARD chair at (-2.95,0,-2.0), seat y 1.5. GAUGE (-2.1,1.45,-2.25) facing +z. Shot 4: CLOSED sign (0,1.7,1.22) + timer DIAL (0,1.98,1.24) = portal; banner (0,3.4,-0.6). |
| STUDY | (2000,0,0) | the doctor's home study, 1938 -> 1998. Back wall front face z -2.1: CLOCK (-1.15,2.0) = portal landing, CALENDAR (1.15,1.75), X-RAY LIGHTBOX 1.3x0.6 at (0,1.85). RIGHT wall x +2.8 window with VENETIAN BLINDS (z -0.6). LEFT-wall doorway (x -2.8, z 0.5..1.4). DESK top y 0.76 (x -0.85..0.85, z -1.1..-0.4). DOCTOR at (0,0,-1.25); his LEFT hand (screen RIGHT) at (0.34,0.8,-0.95); his RIGHT hand in a GLASS CASE at (-0.36,0.76,-0.92). MOM walks (-2.9,0,0.95) -> (-0.9,0,0.9). |
| STAGE | (3000,0,0) | the IG NOBEL ceremony. Deck top y 0.8 (x -4..4, z -3..+1.0), house floor y 0 for z > 1. Curtains z -3, banner (0,3.3,-2.9), podium (-1.2,0.8,-0.6). DOCTOR (old, tux) at (0.25,0.8,-0.7), PRESENTER (-0.55,0.8,-0.7). Seat rows z 2.3/3.2/4.1/5.0; BEAN front row at (0.75,0,2.5). |

## Shot table
| shot | frames | place | look (-> ramps) | beats |
|---|---|---|---|---|
| 1 HOOK | 0-134 | LIB | lib | windup 2-22: BEAN interlaces fingers, arms out, palms to the lens; **CRACK (24)** on "knuckles", readers' heads snap up, librarian glares "SHH"; BEAN smug; "isn't your bones snapping" (32-72): cutaway THOUGHT PANEL pops open (36), a cartoon bone SNAPS (57), a red X STAMPS it (67); "It's a bubble being born" (79-106): round MAGNIFIER lens opens over his knuckles (81), a tiny baby bubble inside opens its eyes on "born" (106); DIVE into the lens (108-134) |
| 2 SPA | 134-378 (dissolve 128-140) | JOINT | joint -> pull (205-228) -> bubble (318-340) | fall through the capsule roof, land wide "joints float" (141-150), the bones bob; "slippery" (164) the duck SKIDS across the cartilage; "fluid" (178); "Pull the joint apart" (209-229): tendon ropes go taut, the bones slide apart, the channel widens + the fluid sinks; glide to the gauge + lifeguard: "pressure DROPS so FAST" (255-283) needle plunges (266), whistle falls out of his gaping mouth; glide back to the gap: "a gas bubble POPS into existence" (309-343): the BABY BUBBLE is born (324), swells, blinks (350) |
| 3 **PEAK** | 378-404 (**HARD CUT in**, flash 378) | LIB | peak | **"POP." (382)**: BEAN's MEME face, POP! letters, books fly up |
| 4 REFILL | 404-530 (dissolve 400-408) | JOINT | bubble -> refill (440-475) | "That's the crack" (406-418): banner "IT'S A BUBBLE!" unfurls (414), lifeguard claps, the bubble beams; "takes about twenty minutes" (449-473): the CLOSED - BACK IN 20 MIN sign swings in (445), the timer winds to 20:00 (462) and ticks; "before you can do it again" (481-502): the bubble yawns (481), nightcap, dozes (500), slowly shrinks, the bones drift back; PORTAL: push INTO the timer dial (506-538) |
| 5 STUDY | 530-988 (dissolve 522-538) | STUDY | study -> xray (886-900) | pull out of the wall CLOCK: land wide "Now the weird part" (533-549) = THE TURN (blind stripes, dusty teal); "Your mom said it gives you arthritis" (571-601): MOM leans in from the doorway, WAGS her finger into the lens on "arthritis" (601); "One doctor tested that... on himself" (629-696): the young doctor (1938) looks up, a sly look, cracks his LEFT hand at us (700); "For sixty years" (732-748): CALENDAR flips 1938 -> 1998 (740-800) while he ages (grey, white moustache); "only his left hand" (798-819): push in, the happy LEFT hand pops (798/808/814/822); "Never his right." (852-864): glide to the RIGHT hand sulking in the glass case "DO NOT CRACK"; "The result?" (894-899): the X-RAY LIGHTBOX flickers on (891); "No arthritis." (932-938) green CHECK on the left film (934); "In either hand." (963-976) CHECK on the right film (970), the two hands fist-bump through the glass (976); PORTAL: push into the lightbox glow (978-996) |
| 6 PRIZE | 988-1112 (dissolve 980-996) | STAGE | stage | out of the spotlight glow, pull back to the wide: "He won a prize for it." (1003-1030) applause, paper airplanes, the presenter hands over the trophy (1012); "An Ig Nobel." (1050-1063) he raises it (1059); TAG: BEAN in the front row cracks his knuckles: POP (1084); the doctor's LEFT-hand thumbs up (1094); hold to 1112 |

Transitions: 1->2 crash-zoom into the magnifier lens + 12-frame dissolve, fall through the capsule roof | 2->3 THE ONE
HARD CUT | 3->4 an 8-frame pop dissolve back into the spa | 4->5 PORTAL: push into the round TIMER DIAL, 16-frame
dissolve to the round study CLOCK, pull out (round-into-round match: dial and clock both centred, same screen size) |
5->6 PORTAL: push into the glowing white LIGHTBOX, 16-frame dissolve to the stage SPOTLIGHT glow, pull back.

## Beat list (frame per key word; story.ts W / WF / BEAT)
cracking 0, knuckles 18 | isnt 32, bones 45, snapping 55 | its 79, bubble 88, born 106 | joints 141, float 150,
slippery 164, fluid 178 | pull 209, joint 221, apart 229 | pressure 255, drops 266, so 276, fast 283 | gas 309,
bubble2 318, pops 327, existence 343 | **pop 382** | thats 406, crack 418 | takes 449, twenty 464, minutes 473,
before 481, again 502 | now 533, weird 542, part 549 | mom 576, said 583, arthritis 601 | one 629, doctor 636,
tested 645, that2 655, on 691, himself 696 | for 732, sixty 738, years 748 | cracked 769, knuckles2 781, only 798,
left 812, hand 819 | never 852, right 864 | result 899 | no 932, arthritis2 938 | in2 963, either 968, hand2 976 |
won 1007, prize 1014, it4 1030 | an 1050, ig 1057, nobel 1063 (voice ends 1078; wav ends 1082).

## THE PEAK: frame 381
Hard cut at **378** (BEAT.peak, one decaying flash); the meme face is FULLY on by **381** (BEAT.peakFace), one frame
before "Pop." (382, a one-word sentence with silence on both sides: 365-382 and 396-406); hold to 400, dissolve out
400-408. Why here, not the twist: (1) "Pop." is literally the sound of the crack, so cut + sound + word + face all land
on one beat: the hardest-hitting sync in the script. (2) It is the physical payoff of the hook (we saw him crack in the
library, then saw WHY from inside); cutting from the dim pearly joint to the bright library is the biggest light + scale
jump in the film, exactly like funny's "live WIRE". (3) It sits at 34 %, leaving the second half to climb to the
doctor twist on its own terms: the twist belongs to the DOCTOR (BEAN is not in that world), and its punch is the
two green checks + the trophy, not a face. (4) The meme reads in one glance: BEAN's eyes have turned into two huge
glassy BUBBLES, his mouth a perfect round "O" (the bubble shape again), hair blown back by his own POP.

## Audio cue frames (sound designer)
| frame | cue |
|---|---|
| 2-22 | finger interlace + arm stretch (cloth creak, tiny knuckle creaks) |
| **24** | THE CRACK: big crunchy knuckle CRACK (library-quiet room tone before it), page rustle as readers look up (26) |
| 30 | librarian "SHHH!" |
| 36 | thought panel pops open (card flap) |
| 57 | cartoon bone SNAP (dry stick snap) |
| 67 | red X STAMP (rubber-stamp thunk) |
| 81 | magnifier lens opens (whoosh + glass ding) |
| 106 | baby bubble opens its eyes (tiny squeak) |
| 108-134 | dive whoosh into the lens; spa ambience (warm water lapping, distant spa harp) from 134 |
| 164 | duck SKID (rubber squeak) |
| 209-229 | tendon ropes go taut (rope creak, winch ratchet), bones sliding apart (deep stone slide) |
| **266-283** | pressure DROP: gauge needle plunge (descending slide whistle) + whistle falls (tiny tink at 285) |
| **324** | BUBBLE BIRTH: shimmer rise + a soft "bloop"; baby coo at 350 |
| **378** | THE PEAK: hard cut, a HUGE cartoon "POP!" (cork + bubble pop), book flutter (through 404) |
| 400-408 | pop dissolve (reverse-bloop) |
| 414 | banner unfurl: party horn + tiny "yay" + confetti |
| 445 | CLOSED sign swings in (rope creak, wood knock) |
| 462 | timer wound to 20:00 (kitchen-timer ratchet), then ticking 470-530 |
| 481 | bubble YAWN; snore bubbles 500+ |
| 506-538 | portal whoosh into the dial; clock TICK-TOCK from 530 (study room tone, distant 1940s radio) |
| **533** | THE TURN: low mysterious sting (muted trumpet / noir bass) on "Now the weird part" |
| 601 | finger WAG "tsk tsk" (cartoon swish x3) |
| 700 | doctor's left-hand CRACK (smaller, satisfying) |
| 740-800 | calendar pages flutter (montage whoosh), era-shift radio jingle optional |
| 798, 808, 814, 822 | happy left-hand pops (pop pop pop pop, rising pitch) |
| 864 | right hand's sulky sigh (tiny "hmph") |
| **891** | lightbox flicker-on (fluorescent tink-tink-hum) |
| **934** | green CHECK 1 (bright ding) |
| **970** | green CHECK 2 (bright ding, a step higher); fist-bump through glass (glass tok) at 976 |
| 978-996 | portal whoosh into the lightbox glow; theatre applause swells from 990 |
| 1012 | trophy handover (applause peak) |
| **1059** | trophy raised: fanfare sting |
| **1084** | BEAN's front-row knuckle POP (the callback) |
| 1094 | doctor's thumbs up (tiny "ding") |

## Looks (looks.ts; first pass in place)
lib (warm low morning sun through tall windows, honey stripes across the table, blue shade between the shelves) -> joint
(cosy golden-honey spa, pink glowing capsule) -> pull (tense: cooler key, deeper shade) -> bubble (pearly cyan-white
glow from the gap) -> **peak** (the library under a hard bubble-CYAN key, magenta-navy shade, pop-art) -> bubble ->
refill (calm, dim, sleepy lavender) -> **study** (THE TURN: venetian-blind stripes of a low late sun, dusty TEAL shade,
amber haze, noir) -> xray (the room drops dim, cold blue-white lightbox glow) -> stage (warm spotlight key, deep blue
house). SUN_FROM {3:1, 4:2}: looks sharing a shot (or a SUN_FROM pair) must keep equal sunAz/sunEl
(joint = pull = bubble = refill; lib = peak; study = xray).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/kn_<name>/videos/knuckle/` (already created from the base;
merge base = /home/user/lookmatch/knuckle_base). Edit ONLY your owned files; you may ADD files with your own prefix. Do
NOT edit story.ts / world.ts / Knuckle.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it
locally from W/BEAT and tell the lead. Other modules' exports in your sandbox are PLACEHOLDERS with the final names and
types: code against the names; the lead merges.

| agent | sandbox | owned files |
|---|---|---|
| 1 SETS | kn_sets | `sets.ts`, `sets_*.ts` |
| 2 INTERIOR | kn_interior | `joint.ts`, `joint_*.ts` |
| 3 CAST | kn_cast | `cast.ts`, `cast_*.ts` |
| 4 PROPS + FX | kn_fx | `props.ts`, `props_*.ts`, `fx.ts`, `fx_*.ts` |
| 5 LOOKS + LIGHT | kn_looks | `looks.ts`, `lightfx.ts`, `lightfx_*.ts` |

### 1. SETS: `sets.ts`, `sets_*.ts` (sandbox kn_sets)
Contract (keep names/types): `TABLE {x0,x1,z0,z1,y}`, `BACK_TABLE`, `LIB_DESK: V3`, `LIB_SHELF_Z`, `LIB_WIN_X`,
`type Win` (with optional `blinds`), `WINDOWS: Win[]`, `DESK`, `STUDY_WALL_Z`, `STUDY_DOOR {x,z0,z1,h}`, `CLOCK_AT`
(== STUDY + story CLOCK_L, exactly), `CLOCK_R`, `LIGHTBOX_AT` (== STUDY + LIGHTBOX_L), `LIGHTBOX_SIZE`, `STAGE_Y`,
`STAGE_FRONT`, `PODIUM_AT`, `BANNER_AT`, `SEAT_ROWS`, `class Sets { root; update(id,t,f,cam) }` (hide each place by
SHOTS place). Technique: funny/sets_kit.ts (room with its own light rig) + sets_tex.ts (painted textures).
- LIBRARY (shots 1, 3): a sunny school library people want to sit in: warm honey floorboards, a long oak reading table
  (green banker's lamp, a stack of books, a pencil cup, a "SILENCE IS GOLDEN" table card), tall wooden BOOKSHELVES
  floor to ceiling on the back wall (thousands of colourful spines, a rolling ladder, a "SCIENCE" and a "HUMAN BODY"
  sign: foreshadowing), three tall arched windows on the RIGHT wall throwing long honey stripes across the floor + table
  (mullions + a plant silhouette in the stripe), the back table, the LIBRARIAN's desk (date stamp, a bell, a "QUIET
  PLEASE" sign above it, a cardboard "SHHH" cutout), a globe, a poster "READ!" with a cartoon skeleton reading (gag), a
  wall clock. Peak camera (shot 3) is ~1.45 m in front of BEAN looking -z: the shelves behind him must read crisp.
- STUDY (shot 5): a cosy old doctor's home study, frozen in 1938 (the montage happens on the calendar + the doctor,
  NOT by swapping the set; optional: 2-3 small era props that FADE, never pop: a 1938 radio that becomes a 1970s TV,
  etc.): deep teal wallpaper with a damask stripe, dark wood floor + a worn Persian rug, a big walnut DESK (leather top,
  an inkwell, a stethoscope, a notebook with a hand-drawn tally chart "LEFT ||||| ||||| ..." / "RIGHT 0" = GAG,
  a framed photo of MOM), the round wall CLOCK at CLOCK_AT (cream face, black numerals, hands that TICK with real time
  from t: it is the portal landing so the face must read clearly at fov 32 from 0.36 m), the X-RAY LIGHTBOX at
  LIGHTBOX_AT (a steel-framed box; its glow face is driven by studyAt.lightbox with a 2-3 flicker stutter in the first
  0.25 s: deterministic, no strobe; films are props'), the RIGHT-wall window with VENETIAN BLINDS (slats tilted so the
  low sun throws hard stripes across the desk + back wall: the look of THE TURN), the LEFT-wall doorway (a hallway
  peeking through, a coat hook with MOM's hat), bookshelves with medical books ("ARTHRITIS?", "KNUCKLES: A HISTORY"),
  an anatomy chart of a hand, a potted fern.
- STAGE (shot 6): a grand-but-silly theatre: deep red velvet curtains with gold fringe, a wooden stage deck, footlights
  along the front edge (emissive bulbs), a hand-painted banner "THE IG NOBEL PRIZES" (generic lettering, no real logo),
  a podium with a little microphone, rows of red plush seats (the house floor y 0) with cardboard audience-cut-out
  silhouettes (heads + raised hands, instanced, a few holding paper airplanes), balcony rail at the back. The paper
  airplanes themselves are props'. The spotlight cone is lightfx's.

### 2. INTERIOR: `joint.ts`, `joint_*.ts` (sandbox kn_interior)
Contract: `FLUID_Y`, `AXIS_Y`, `HEAD_R`, `BASE_R`, `CAPSULE_R`, `DECK_R0`, `DECK_Y`, `gapAt(id,t)` (half-gap; the head
face at local x -gapAt, the base face at +gapAt), `BUBBLE_AT`, `bubbleR(id,t)`, `bubbleTop(id,t)`, `CHAIR_AT`,
`LIFEGUARD_AT`, `TENDON_L`, `TENDON_R`, `class Joint { root; update(id,t,f,cam) }`. You may move points slightly (tell
the lead); keep the cameras' clearances (story.ts CAMS/RIDE shots 2 + 4: the FALL comes through the capsule roof from
y 6 at z 3.6, the gauge camera stands at ~(-1.0, 1.7, 0.7), the gap camera at (0.05,1.25,3.2), the portal
ends 0.28 m in front of the dial). Technique: funny/arm.ts + arm_kit.ts + arm_town.ts, growl/belly.ts.
- It must read on a phone, in one glance, as BOTH "inside a knuckle" AND "a fancy spa". The POOL: glossy golden-honey
  synovial fluid (a gentle animated sheen + slow caustic ripples; a slightly thick, syrupy look: "slippery"), gentle
  wavelets lapping at the bones. The CAPSULE: a big pink translucent membrane dome (veins, a soft glow coming THROUGH
  it from above: the sun outside the finger), with fleshy ligament "pillars" holding it at the sides.
- The BONES: two huge glossy rounded ends, half sunk, the cartilage caps pale blue-white and GLASS-SMOOTH (strong
  specular rim), the shafts running off into the capsule walls (ivory, subtle bone texture). They bob gently (jointAt.bob)
  and slide apart on the pull (gapAt) with a tiny lag/overshoot. The channel between them: the fluid surface in the
  channel SINKS on the pull (a dip + swirl rings: the pressure drop made visible), then a RIPPLE RING expands from the
  bubble on its birth (jointAt.birth) and a bright meniscus rings the bubble where it meets the fluid.
- The TENDONS: two thick braided rope-tendons from the bone shafts (TENDON_L/R) up over cute brass PULLEYS in the
  capsule roof, slack -> TAUT (jointAt.taut: they twang straight, a little vibration).
- The SPA dressing (the gag): pink tissue deck tiles round the rim, a chrome pool LADDER, a stack of fluffy towels, a
  lounger, an inflatable ring, a sign "SYNOVIAL SPA - NO RUNNING" and a "CAUTION: VERY SLIPPERY" wet-floor sign on the
  deck, the lifeguard's tall white CHAIR at CHAIR_AT (with a red cross + a parasol). Refill time (shot 4, refillAt.close):
  the bones drift back toward each other (the gap never fully closes: the sleeping bubble is still there).
- The 3D bubble: optional: a thin glossy refractive-looking shell (fresnel rim, environment streaks) at BUBBLE_AT with
  radius bubbleR, BEHIND the cast's face card (agree the layering with cast: the card carries the face, bonnet,
  pacifier; your shell gives the 3D gloss). It must SCALE in, never pop.

### 3. CAST: `cast.ts`, `cast_*.ts` (sandbox kn_cast)
Contract: `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)`, `handAt(id,t,who)`, `momAt(id,t)`, `BEAN_SC`,
`BEAN_LIB`, `KNUCKLE_AT` (== story KNUCKLE_L: the lens + dive target, keep his knuckles there in shots 1 + 3),
`READERS`, `LIBRARIAN_AT`, re-exported `LIFEGUARD_AT / BUBBLE_AT / bubbleR`, `FOLK_SC`, `MOM_FROM`, `MOM_AT`, `DOC_AT`,
`DOC_SC`, `LEFT_HAND`, `RIGHT_HAND`, `DOC_STAGE`, `PRESENTER_AT`, `BEAN_STAGE`. All drawings NEW (technique:
funny/cast_bean.ts + cast_folk.ts + cast_kit.ts, growl/cast.ts, bridge/toon.ts Pen). Expressions land 0-3 frames
before their word. One feeling per line.
- BEAN (shots 1, 3, 6; SEATED behind the table, a chair under him): striped tee, messy hair. Shot 1: the dramatic
  WINDUP (hookAt.windup: fingers interlaced, arms pushed straight out toward the lens, palms out, eyes closed in
  "concentration", a little tongue out), the CRACK pose (hookAt.crack: squash, shoulders up), SMUG (hookAt.smug: eyes
  half closed, satisfied grin: one feeling), CURIOUS (hookAt.curious: leans in, peering at his own knuckles under the
  lens). Shot 3 **THE MEME** (peakAt.pop): his EYES are two huge glassy bubbles (round, highlights, slightly
  bulging out of his head), mouth a perfect round "O", hair blown straight back, cheeks puffed, the knuckles mid-POP;
  alternate 2 drawings on peakAt.buzz (jitter, not strobe); peakAt.settle eases it. Shot 6 (front row, seen from behind
  3/4): clapping, then the TAG (stageAt.tagCrack): turns to the lens and cracks his knuckles with the same smug face.
- READERS (2 kids) + LIBRARIAN (cardigan, glasses on a chain, bun with a pencil): reading -> heads snap up "!"
  (hookAt.look); the librarian's GLARE + finger to lips (hookAt.glare). Peak: they are mid-jump, books flying.
- LIFEGUARD (shots 2 + 4, on his chair at LIFEGUARD_AT): a plump cream-yellow synovial-cell blob, red tank top
  "SPA STAFF", sunglasses, zinc-white nose, whistle on a cord. Chill (lounging, sipping a juice box) -> GASP
  (jointAt.gasp: jaw drops, the whistle falls out of his mouth, sunglasses slide down) -> CLAP (refillAt.clap) -> in
  shot 4 he also hangs the timer sign (pointing at it) and tucks the bubble in (optional).
- The BABY BUBBLE (shots 2 + 4, centred on BUBBLE_AT, diameter 2*bubbleR): a glossy cyan-white round baby: big shiny
  eyes, a frilly pink bonnet, a pacifier, a tiny curl. NEW (birth: eyes closed, shimmering) -> HI! (jointAt.wake: opens
  its eyes, blinks, waves a tiny bubble-hand) -> PROUD (refillAt.proud: beams under the banner) -> YAWN (refillAt.yawn)
  -> SLEEP (refillAt.sleep: nightcap, closed eyes, a snore bubble is fx's) while it shrinks (bubbleR). Translucent look:
  a light card (agree layering with interior's optional 3D shell).
- MOM (shot 5, momAt): 1940s mom: apron, curlers or a neat wave, hands on hips -> leans in and WAGS her finger right
  into the lens (studyAt.wag: oscillate the finger ~4 Hz, one feeling: disapproval), then huffs out the doorway
  (studyAt.momOut).
- The DOCTOR (shot 5, DOC_AT, seated): round glasses, white coat, bow tie, tidy side parting; studyAt.doc looks up at
  us; studyAt.sly: a sly eyebrow raise "on himself"; studyAt.selfCrack: cracks his LEFT hand at the lens. AGES on
  studyAt.years (yearAt): 1938 young dark hair -> 1960s grey temples + moustache -> 1990s white hair, white moustache,
  bifocals (3-4 drawings, crossfade with a squash on each change, never pop). Keep him a generic cartoon doctor: NO
  likeness of the real person, NO name.
- The doctor's HANDS (separate small cards, so they sit in front of the desk): the LEFT hand (LEFT_HAND) is HAPPY: a
  little face on the back of the hand, grinning, popping on LEFT_POPS (a squash + stretch each pop); the RIGHT hand
  (RIGHT_HAND, inside the glass case) is BORED / SULKY (studyAt.right: drooping fingers, a pout), then on studyAt.bump
  the two hands fist-bump through the glass. His arms on the body card reach down toward them.
- Stage (shot 6): the doctor OLD in a tux with a bow tie, proud tears, raises the trophy (stageAt.raise) with his LEFT
  hand, then a LEFT-hand thumbs up (stageAt.thumbs); the PRESENTER (a sparkly Nobel-ish professor with a big medal and
  a bow tie) hands the trophy over (stageAt.hand: handAt is where props attaches the trophy).

### 4. PROPS + FX: `props.ts`, `props_*.ts`, `fx.ts`, `fx_*.ts` (sandbox kn_fx)
Contract: `GAUGE_AT`, `GAUGE_R`, `gaugeNeedle(id,t)`, `DIAL_AT` (== JOINT + story DIAL_L, exactly), `DIAL_R`, `SIGN_AT`,
`SIGN_SIZE`, `signSwing(id,t)`, `BANNER_J`, `duckAt(id,t)`, `CAL_AT`, `CAL_SIZE`, `CASE_AT`, `CASE_SIZE`, `FILMS`,
`TROPHY_FROM`, `TROPHY_TO`, `trophyAt(id,t)`, `class Props { root; update(id,t,f,cam) }`, `fxAt(id,t,cam): FxPlace[]`.
- props.ts (3D): the brass PRESSURE GAUGE on a post (cream face, "PRESSURE" + "HIGH / LOW" arcs, a red needle: a
  smooth plunge on jointAt.gauge with a wobble at the bottom); the RUBBER DUCK (duckAt: bobbing, then skidding across
  the slick cartilage on "slippery", spinning); the "IT'S A BUBBLE!" birth BANNER (pale blue, bunting, unrolls downward
  from the capsule roof on refillAt.banner); the CLOSED SIGN ("CLOSED - BACK IN 20 MIN", hand-lettered on a little
  wooden board on a rope across the channel, swings in with a damped overshoot: signSwing) with the round kitchen-TIMER
  DIAL on top (a tomato-red timer: the hand winds to 20 on refillAt.timer with a ratchet stutter, then sweeps back on
  refillAt.tick; it is the PORTAL: the face must be crisp at fov 30 from 0.28 m and centred on DIAL_AT); the tear-off
  CALENDAR (big red YEAR on a cream page: yearAt; pages tear off and flutter during the montage; draw on ONE canvas and
  set needsUpdate when the year changes: do NOT create 61 cached textures); the GLASS CASE round the right hand
  (bevelled glass box with a brass base plate "DO NOT CRACK", glossy reflections, no z-fight with the hand card: the
  hand card sits inside, keep the glass on a transparent pass with depthWrite false); the two X-RAY FILMS on the
  lightbox (FILMS[0] LEFT hand, FILMS[1] RIGHT hand: blue-black film, white finger bones with clean joints, an "L" / "R"
  marker; invisible until studyAt.lightbox, then they light from behind); the IG NOBEL TROPHY (a deliberately odd,
  handmade-looking trophy, e.g. a golden knuckle on a wooden base; generic, not a real trophy design; trophyAt rides the
  hands) and the PAPER AIRPLANES (instanced, deterministic gliding paths across the house + stage on stageAt.planes).
- fx.ts (cards): shot 1 "CRACK!" burst at the knuckles (24) + creak squiggles during the windup, readers' "!" marks,
  librarian "SHHH!", the CUTAWAY THOUGHT PANEL (comic panel with a cloud tail to BEAN: a cartoon bone snaps on
  hookAt.snap, splinters, then a big red X STAMP hookAt.xmark with a squash), the MAGNIFIER LENS over KNUCKLE_AT
  (hookAt.lens: brass rim + handle, inside a cartoon close-up of the knuckle skin with the tiny baby bubble that opens
  its eyes on hookAt.born); shot 2 duck skid lines, a "DROP" arrow by the gauge, the lifeguard's falling whistle, the
  birth SHIMMER + sparkles + "bloop" (jointAt.birth); shot 3 giant "POP!" lettering + concentric bubble rings + flying
  books/pages (two-drawing buzz, no strobe); shot 4 confetti from the banner, the timer's "tick" marks, "ZZZ" + snore
  bubble; shot 5 "TSK TSK" by MOM's finger, "crk" on the self-crack, happy "pop" bubbles on each LEFT_POPS frame, torn
  calendar pages (montage), a sulk cloud over the right hand, green CHECK STAMPS on FILMS (check1 / check2, squash in),
  a fist-bump spark; shot 6 confetti, trophy glint, BEAN's tag "POP!" in the front row.

### 5. LOOKS + LIGHT: `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (sandbox kn_looks)
Contract: `LookDef`, `LOOKS: Record<Look, LookDef>` (all 9 looks), `class LightFx { root; update(id,t,f,cam,sunDir,look) }`.
- looks.ts: tune ALL 9 looks per RULE 3 (the first pass + the colour arc are in the file header). Equal az/el inside
  each sun group (see Looks above). Check every look on stills, including the ramps (215, 330, 460, 893) and the turn
  (533-560: the study must feel like a DIFFERENT, mysterious light at once).
- lightfx.ts (all NOINK, transparent, depthWrite false): haze SHAFTS from the library's three windows (sets.WINDOWS)
  aligned with the frozen sunDir, drifting DUST MOTES in them; the study's STRIPED blind beam (Win.blinds: a shaft
  sliced into slats) + motes; the capsule's soft glow from above + CAUSTIC ripples off the golden pool on the bones
  (shots 2/4); the bubble's pearly BIRTH GLOW (jointAt.birth/grow, look bubble) and a soft halo while it sleeps; the cyan
  POP rim in the peak; the LIGHTBOX glow spilling onto the desk + doctor (studyAt.lightbox, look xray); the stage
  SPOTLIGHT cone + floor pool on the doctor with haze, footlight glows. Keep backgrounds SHARP: glow, don't fog out
  detail.

### cam (lead, second wave): story.ts CAMS / RIDE only, after the merge.

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card.
- No z-fighting: no coplanar surfaces. Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id,t). Seeded randomness only.
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats, textures <= 2048, CPU-friendly frames.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/kn_<name>" | grep -v TS6133`
- Stills (shared CPU: nice -n 15, <= 8 frames per call, one render at a time):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/kn_<name>/index.tsx COMP=KnuckleShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/kn/<name>/x_ <frames> 0.5`
  The first-pass cameras are rough: use a temporary DEBUG camera in your own module if they don't show your work, but
  turn it OFF before reporting.
- Check frames: hook 10, 24, 57, 67, 100 | spa 150, 164, 229, 270, 283, 330, 352 | peak 381, 395 | refill 418, 465,
  500, 525 | study 549, 576, 601, 636, 700, 745, 790, 812, 864, 899, 938, 976 | stage 1007, 1014, 1063, 1088, 1100.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the
  exact positions/contracts you changed or added.
