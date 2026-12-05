# "Nose Shifts" (the nasal cycle: you only breathe through one nostril at a time): build brief (shared by all agents)

Bean Stories short #35. Vertical cartoon science short, 32.5 s (TOTAL **975 frames @ 30 fps** = `NOSTRIL_FRAMES`; voice 31.39 s,
last word "facts." 923-939 + a 1.2 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Gut Texts" (src/videos/butterfly, brief /home/user/lookmatch/BUTTERFLY_BRIEF.md). **READ THE QA:
/home/user/lookmatch/BUTTERFLY_QA_A.md + BUTTERFLY_QA_B.md (+ DEJA_QA_A/B, NOSE_QA_A/B): every finding there is a mistake you must
not repeat** (the "Lessons" list below is the short version). Same post chain, look/light system, captions, watermark, BEAN, the kits
(already copied in from butterfly's FINAL versions: sets_kit / sets_tex / sets_btex / sets_dzkit / sets_dztex / sets_paint / sets_mat /
sets_ph / lightfx_kit / cast_kit / cast_bean / **cast_hb** (BEAN's head + body + the never-flipping arm solve + the upright "thumbup"
hand) / cast_yawn / cast_body / cast_folk / **cast_officer** (= THE FOREMAN: reuse him) / cast_editor (edIK) / fx_draw / fx_pop /
fx_cards / fx_nose / **fx_port** (BEAN's eyes, drawButterfly, drawChat, ...) / **fx_cam** (camera + card geometry) / body_kit / body_mat /
body_tex / props_tex / props_draw). Copy in (READ-ONLY sources) whatever else fits, under your own file prefixes:
- **butterfly** (the latest everything): sets_back.ts + lightfx_place.ts (golden-hour shafts, motes, the guards that keep haze OFF
  characters), body_hq.ts (THE side-on lever fix), body_gut.ts (the switch + the lamp dying), fx_vision.tsx (TummyIris = NoseIris's
  model), cast.ts / cast_bf.ts (BEAN via cast_hb, the meme head layer, the officer), props_place.ts, body_art.ts / props_art.ts (signs).
- **deja** sets_street.ts (THE low-sun storybook street), sets_hq.ts (an HQ room); **nose** ("Invisible Nose": cast_nose.ts = BEAN's
  PYJAMAS + bed hair + the foreshortened "YOU" point at the lens, sets_hq.ts / props_hq.ts, fx_nose.ts sound words); **tall** sets_room.ts
  (BEAN's BEDROOM: window, moon, star curtains, its imat rig) + cast_kids; **blush** body_lever.ts (a lever's build), body_tube.ts
  (tunnels); **yawn**, **hangry**, **dizzy** (HQ rooms, crew beans).

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with
black ink lines. Family-friendly (a NOSE short: cute, never gross: NO snot, NO bogeys, NO drips). Every character GENERIC. **No real
people, no likenesses, no real logos / brands / product names / platform UI** (the FOLLOW badge is a generic rounded pill with a drawn
"+": no platform's colours, icons or wording beyond "FOLLOW"). ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.**
Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in Nostril.tsx; captions take a per-frame `y`, Nostril.tsx
CAP_Y; **CAP_WORDS snaps the words that start on a hard cut to switch exactly on the cut frame AND pulls the previous word off, so a cut
frame never shows the previous shot's word** (butterfly QA A#3)). **Emoji are DRAWN, never typed** (headless Chrome has no emoji font).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange, PERSONAL, CHECKABLE fact ("Right now, you're only breathing through one nostril."): our VIRAL formula
   ("Why You're Taller in the Morning": 31k views, 87 % stayed) = a claim about YOUR body that the viewer can TEST RIGHT NOW. **"Try it.
   Cover one side... then the other." is staged so the viewer COPIES BEAN**: a still MIRROR framing, square to the lens, BEAN looks
   straight at us, raises his finger, presses one nostril (a huge WHOOSH), then the other (a pathetic WHEEZE). Climbing to ONE twist:
   **each nostril smells the world a little differently, and lying on your side makes the BOTTOM one clock out and the TOP one take
   over.** Button: "So yes... your nose is RUNNING (it sprouts legs). Two shifts." Facts (SCRIPT.md): the nasal cycle (turbinates swell
   on one side while the other side's shrink; it swaps every few hours, ~2-7 h, in most adults; Kayser 1895, Pendolino 2018: **keep it
   fuzzy: "every few hours", never an exact period**); side-lying congests the bottom nostril (Haight & Cole 1986); the high- and
   low-flow nostrils detect different odorants better (Sobel et al., Nature 1999).
2. CAMERA: few cuts. Travel, LAND, then the key word is said on a still camera. Glides (**>= 18 frames, eased, the subject in frame
   on EVERY frame: no whips**) + 5 HARD CUTS (**189** "One" -> NOSE HQ; **402 THE PEAK**; **477 THE TURN**; **604** "And" -> the bedroom;
   **747** "So" -> the button) + 4 SEAMLESS shot changes (**80** on the street: the nose close-up glides back to the mirror; **246** and
   **325** in NOSE HQ (one camera timeline 189-402); **521** in the smell lab) + 1 **NOSE IRIS** (642-656: a circle opens from BEAN's
   nose as he lies on his side, onto THE TILTED NOSE HQ).
3. LIGHT: low sun, long shadows, blue shade, haze. **The STREET at GOLDEN HOUR** (the low sun from screen-left, long shadows, blue shade,
   warm haze, gold leaves drifting) -> **NOSE HQ** (the low sun POURS IN through the two nostril TUNNELS at the back of the room: long
   golden shafts across the floor toward the camera, blue shade, dusty haze: only the WORKING tunnel blazes, and the light slides across
   when the shift switches) -> THE PEAK (the street as a roaring wind tunnel) -> **THE TURN "Now the weird part" (477, HARD CUT in, a
   STILL camera): the FOREMAN throws the giant LAB LEVER (a wall knife switch, IN THE PICTURE PLANE, 477-483); roller BLINDS drop over both
   tunnel mouths (480-492: the golden shafts die WITH them: the visible cause); cool blue LAB LAMPS + the "SMELL LAB" neon glow up
   (486-500)**: HQ becomes a blue-violet smell lab -> the BEDROOM at NIGHT (moonlight through the window + a warm bedside lamp) -> THE
   TILTED NOSE HQ at night (moonlight down the tunnels) -> the golden street again (the button). **The turn must READ at once as a light
   change, with its CAUSE (the lever + the blinds coming down) visible in the same still frame.**
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **the HARD CUT at 402 ("the other side does all the work"): BEAN
   close-up, his working nostril HUGE and flaring like a JET INTAKE sucking in leaves, butterflies, a sock, a feather, a little hat; the
   other nostril PINCHED SHUT and SNORING (a tiny nightcap on it, a snore bubble growing + shrinking); sweat flying, eyes bulging, his hair
   blown toward the intake: held to the hard cut at 477 (it never fades; the stream is EMPTYING, not cut, at the cut).**

## NOSTRIL NAMES (read twice)
Always BEAN's own: facing us, **his LEFT nostril is on SCREEN-RIGHT**. In NOSE HQ (we look OUT through his nose, the way he looks) the
**LEFT tunnel is screen-LEFT**. The story: **before the shift change the RIGHT side works** (the RIGHT worker pumps; on the street his
right nostril (screen-left) breathes: "cover one side" = the finger on his LEFT nostril (screen-right) -> a WHOOSH through the right;
"then the other" = the finger on his RIGHT nostril -> a WHEEZE through the slacking left). **At "switches shifts" (283-300) the LEFT side
takes over**; the RIGHT tunnel swells up + its worker naps. THE PEAK: the LEFT nostril (screen-right) is the jet intake, the right one
(screen-left) is pinched + snoring. Lying on his LEFT side (head screen-right on the pillow): the LEFT tunnel is at the BOTTOM: it
clocks OUT; the RIGHT one (top) takes over. The crews read by COLOUR too: LEFT = TEAL overalls + hat, RIGHT = ORANGE.

## Lessons from the butterfly + deja QA (binding)
- **Captions off faces + key labels; no previous word on a cut frame** (butterfly QA A#3: CAP_WORDS in Nostril.tsx handles 189, 402,
  477, 604, 747; check the cut frames 189, 402, 477, 604, 747 + the iris end 656). CAP_Y per shot (Nostril.tsx); the cam pass re-checks
  (C2mirror: BEAN's hands at his nose vs the band; C10tilt: the band sits BETWEEN the two tunnels).
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays CLEAR** of anything readable on EVERY frame of every move:
  the LEFT board in C3wide / C7turn, the clock, the SMELL LAB neon, the tilted room's "RIGHT" board + the IN clock (C10tilt: the top of
  the tall frame!), the FOLLOW badge (C11bean: put it top-CENTRE / right), the intake stream's items.
- **Everything readable fully INSIDE the frame on every frame it is on** (no "TOMAC" crops: butterfly QA A#2): the LEFT / RIGHT boards,
  "NOSE SHIFT", ON SHIFT, BREAK, SMELL LAB, the verdict cards, OUT / IN, 2 SHIFTS, FOLLOW. Anchor toward screen-centre, hold >= 10 frames.
  **Text >= 6 % of the frame height** (see "Key reads").
- **Characters fully in frame, FEET ON THE GROUND** (every floor at y 0; the tilted room's catwalk at CATWALK_Y: cast stands the top
  worker ON it), ARMS PRESENT on their key words; **no props over faces** (the score cards beside the head, never over it; the lunchbox at
  the hip; the foreman's hands on the lever beside his face); **the finger on the nostril is the ONE intended face contact**: a single
  index finger pressing the SIDE of the nose (the ala), never over the eyes or the mouth.
- **No arm-pose snaps** (butterfly QA A#10): cast_hb solveArm (fixed elbow side); pose changes cross-fade along a path >= 8 frames
  (the point at the lens -> rest -> finger up -> left nostril -> right nostril -> rest; the "two fingers" -> the point up).
- **The key action READS at phone size, staged SIDE-ON / in the picture plane** (butterfly QA A#1: a lever thrown at the camera read as
  a fist pump): the bellows stroke is UP / DOWN in the picture plane; the LAB LEVER swings across the wall; the shift swap is two
  mirrored moves in their own tunnels + the ON SHIFT arrow flipping; the pillows inflate visibly; the punch clocks' ka-chunk is a big
  card-in-slot press seen side-on; BEAN's flop onto his side is side-on.
- **No early gag reveal** (butterfly QA A#4): the ON SHIFT arrow points RIGHT until 286; the RIGHT tunnel is NOT swollen before 342;
  the BREAK sign shows its blank side until 368; no meme before 402; the SMELL LAB neon is unlit + UNREADABLE (dark tubes) before 486;
  the verdict cards are face-down / at the hip until 562 / 566; the tilted room's OUT / IN clocks only exist in TILT; the nose legs only
  from 798; the 2 SHIFTS card from 834; the FOLLOW badge from 876.
- **A visible cause for every light change** (butterfly QA B#9 / deja QA B#9): the shift light slide (the bellows + the ON SHIFT sign),
  THE TURN (lever + blinds, in one still frame), the swell (the pillows squeezing the gate), the tilt's top tunnel opening (tiltAt.glow).
- **Haze / glow must NOT wash characters out** (butterfly QA B#1: the spotlight cone ghosted BEAN): guard a cylinder round every
  character (soles to head, r ~0.35) in every lightfx layer, or fade the haze where they stand.
- **Gestures read correctly**: "two" = two fingers UP (a V beside his cheek, palm to us); the point at the lens = the foreshortened
  "YOU" point (nose's cast_nose); the point UP at the badge = straight up; if any thumbs-up appears it uses cast_hb "thumbup" (thumb
  UP, never sideways: butterfly QA B#2).
- **Clean meme exits** (butterfly QA A/B): memeAt.meme = 1 for the whole shot 6; small-part two-drawing alternations only (flare, sweat,
  quake), never two heads at 50 %; the shot ends on the hard cut 477; no double exposure; the intake stream stops spawning at 462.
- **Avoid flat single-colour portal frames; wipes / irises ease <= 12 % of the frame per frame**: the NOSE IRIS (story irisAt, a
  trapezoid) carries a RICH rim (fleshy pink, ink both sides, nose hairs), never a flat ring.
- **No coplanar faces / z-fighting**: signs >= 1-2 cm off their boards / walls; flat leaves >= 2 mm off the pavement; the clock's
  face + hands >= 5 mm apart.
- Plus: no camera whips (a glide >= 20 % of the frame per frame is a whip); no fx over eyes / mouths (the air streams + the intake
  stream aim at the NOSTRILS, never across the eyes); no near-lens fly-bys; no face shadow seams; pad every card that reaches / pulls /
  points / waves (no limb cut by a canvas edge); one shared drawing per thing (a leaf, a butterfly, a Z); no fx re-trigger ghosts (every
  show condition is a closed range).

## Read first
- Script/facts: /home/user/nostril-short/SCRIPT.md; words: /home/user/nostril-short/voice/words.json (-> words.ts, generated: W = word
  starts (s), WE = ends, WF = start frames, WEF = end frames; keys are ASCII-folded + lower-cased: `youre`; repeats get suffixes: one2-6,
  side2-5, the2-7, other2, nostril2, takes2, and2/3, a2, your2/3, nose2, is2, now2, shifts2, weird2).
- Timeline + contracts: **src/videos/nostril/story.ts** (header = the four places; BEAT; SHOTS; LOOK_RAMPS; SUN_FROM; IRIS / irisAt /
  layersAt; the state functions; contract points; palettes; CAMS). Key everything off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws `castAt()`
  cards + `fxAt()` cards. Composition = Nostril.tsx (layersAt: during the iris 642-656 TWO shot layers render, shot 10 clipped to a CSS
  circle; fx_vision `NoseIris` on the rim; the peak flash at 402). Card near-cull: cards closer than 0.6 m (x scale) to the camera are
  dropped EXCEPT keys starting "bean". A card with `yaw` undefined faces the camera. **No character card receives sun shadows; a cast
  card key containing "|noshadow" casts none either.**
- **One timeline per run of seamless shots**: the street 1-2 (streetAt, seamless at 80); NOSE HQ 3-4-5 (hqAt, `inShift`, seamless at
  246 + 325); NOSE HQ 7-8 (hqAt, `inLab`, seamless at 521). Every module draws them identically across those boundaries (check the pairs
  79/80, 245/246, 324/325, 520/521). Shots 6 + 11 are the street too (their own moments after a cut: `inStreet`).
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there.** Captions per Nostril.tsx CAP_Y.
- Quality bar: /home/user/butterfly-short/gut_texts_2k.mp4, /home/user/deja-short/deja_vu_2k.mp4, /home/user/nose-short (Invisible Nose).
- Skeleton stills (rendered + checked by the lead, deleted): 120 (the mirror + the hero leaf at the frame edge), 135, 140, 300 (the HQ
  wide), 486 (THE TURN: lever + blinds + clock + neon + foreman in one frame), 650 (the iris onto the tilted HQ). Placeholders everywhere
  EXCEPT BEAN (standing, from cast_hb) and the kits.
- Fast typecheck: `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.nc.json 2>&1 | grep -v TS6133 | grep "nc_<name>"`
  (the full-project tsc can OOM: never run it).

## Places (separate world offsets; full layout in the story.ts header + sets_layout.ts)
| place | offset | what |
|---|---|---|
| STREET | (0,0,0) | **THE STREET at GOLDEN HOUR** (shots 1, 2, 6 THE PEAK, 11). The camera on the PAVEMENT (y 0) looking -z at **BEAN on BEAN_L (0,0,-1.2)** (head HEAD_L (0,1.3,-1.165), nose NOSE_L (0,1.24,-1.1): cast's `noseAt` is the exact drawn point); the KERB behind him at KERB_Z -2.4, the cobbled road, house fronts across the road (z -6 .. -7) receding both ways, the TREE TREE_L (2.6,0,-3.6) shedding gold leaves; the low sun from screen-left. STREETD camera space in sets_layout. |
| HQ | (1000,0,0) | **NOSE HQ** (shots 3, 4, 5, 7, 8): a cosy pink "nasal works" engine room (HQ_HW 4, HQ_H 4.6, FRONT wall HQ_FRONT -3.4). **The two arched TUNNEL GATES GATE_L (-1.15,0,-3.4) "LEFT" + GATE_R (1.15,0,-3.4) "RIGHT", GATE_W 1.3 x GATE_H 2.3, boards at GATESIGN_Y 2.72; tunnels 4 m long to the sunny nostril openings. BELLOWS_L / R (+-1.15,0,-2.8) in the tunnel mouths, pump handle on the inner side; the workers' spots WORK_L / R (+-0.55,0,-2.45); HAMMOCK_L / R (+-1.15,1.3,-3.15). THE FRONT-WALL STACK (x 0): the LAB LEVER (a wall knife switch) pivot LABLEVER_L (0,1.15,-3.3), LEVER_LEN 0.55, labLeverAng; the ON SHIFT sign SHIFTSIGN_L (0,2.05) 0.9 x 0.38; the punch CLOCK "NOSE SHIFT" CLOCK_L (0,2.85) r CLOCK_R 0.42; the SHIFT WHISTLE WHISTLE_L (0.6,3.3,-3.25); the "SMELL LAB" neon NEON_L (0,4.05) 1.8 x 0.45. The FOREMAN (7-8) at FOREMAN_L (0.5,0,-2.95). THE SMELL LAB: TASTE_L / R (+-0.62,0,-1.75), the FLOWER on a lab stand FLOWER_L (0,1.2,-1.8).** HQD camera space. |
| BED | (2000,0,0) | **THE BEDROOM at NIGHT** (shot 9): the bed side-on BED_C (0,0,-1.6) 2.1 x 1.0, mattress top BED_Y 0.52, the pillow PILLOW_L (0.75,0.6,-1.6) (head end screen-RIGHT), the window + moon WINDOW_L (-0.6,1.75,-2.3), back wall z -2.35. BEAN sits (soles SIT_L (0.15,0,-0.95)), then lies on his LEFT side: head HEADLIE_L (0.72,0.76,-1.45), nose **NOSELIE_L (0.72,0.72,-1.36) = THE NOSE IRIS centre**. BEDD camera space. |
| TILT | (3000,0,0) | **THE TILTED NOSE HQ** (shot 10, night): the HQ room rolled +90 deg about z: **`tiltPt` (x, y, z) -> (1.1 - y, x + 4, z)** (the old LEFT wall = the new FLOOR at y 0; the LEFT gate's mouth centre LGATE_T (-0.05,2.85,-3.4) = BOTTOM, RGATE_T (-0.05,5.15,-3.4) = TOP). Sets / body build their HQ things in a group at TILTD.shellPos = TILT + (1.1, 4, 0), rotation.z = TILT_ROLL (+PI/2). Gravity-correct extras: the OUT punch clock PUNCH_T (-1.55,0,-2.6), the bottom worker BOTW_T (-0.9,0,-2.2) (exits screen-left along the floor), the LADDER LADDER_T (0.7,0,-2.9), the TOP CATWALK deck CATWALK_Y 3.95, the top worker's dangle HANG_T (0.15,3.2,-2.9) then TOPW_T (-0.35,3.95,-2.75), the IN punch clock PUNCHTOP_T (-1.25,3.95,-3.1). TILTD camera space. |

## Shot table
| shot | frames | place | look | beats |
|---|---|---|---|---|
| 1 THE HOOK | 0-80 (**SEAMLESS out**) | STREET | street | **Frame 0 already READS: BEAN on the golden street, mid-stop, his index finger POINTED AT THE LENS ("RIGHT NOW" 0-17, the foreshortened "YOU" point), a knowing look.** Finger down 18-28. "you're only BREATHING (35)": a slow, smug breath in (35-60); the camera pushes onto his nose (22-48, C1wide -> C1nose); **"through ONE NOSTRIL (53-58)": still on his nose: the AIR STREAM curls into his RIGHT nostril (screen-left) ONLY; at the left one a tiny blocked "pff" + a small drawn no-entry mark (40-76)** |
| 2 TRY IT | 80-189 (SEAMLESS in; **HARD CUT out**) | STREET | street | glide back 66-86 to **C2mirror** (chest-up, square to the lens: the viewer's mirror), **STILL from 86 to 189**. **"TRY IT. (85-95)"**: brows up, eyes on us, a nod, his index finger rises beside his nose (the invite). **"COVER (117) ONE SIDE (133)..."**: the finger PRESSES his LEFT nostril (screen-right) 117-127; **a BIG WHOOSH inhale 129-150**: hair streams toward his nose, chest + cheeks swell, the hero LEAF (leafAt 0, drifting down the frame's left edge since 98) is SUCKED IN (gone by 148). **"then the OTHER (163)."**: the finger hops across to his RIGHT nostril 151-161; **a PATHETIC WHEEZE 163-185**: cheeks hollow, eyes cross a little, a thin squeaky stream, the second leaf (leafAt 1, screen-right) barely twitches; a tiny "see?" shrug 176-188 |
| 3 SLACKING | 189-246 (**HARD CUT in**; SEAMLESS out) | HQ | hq | **"ONE (189) SIDE IS SLACKING (207).": the NOSE HQ wide (C3wide): the golden sun blazing in through the RIGHT tunnel; the ORANGE (right) worker sweats pumping his giant bellows (up / down in the picture plane, a puff of air into the tunnel per stroke); in the LEFT tunnel the TEAL worker LOUNGES in his hammock (sunglasses, a wordless comic, a toe wiggle), his tunnel dim** |
| 4 SHIFT CHANGE | 246-325 (SEAMLESS in + out) | HQ | hq | glide 224-246 to **C4clock**: **"EVERY FEW HOURS (246-270),": the punch CLOCK "NOSE SHIFT": its hands SPIN through a few hours (246-276)**; glide 262-282 back to the wide; **"your nose SWITCHES SHIFTS (283-309).": the WHISTLE on the clock TOOTS by itself (279-290); the RIGHT worker drops his handle + flops back into his hammock (286-300), the LEFT worker rolls out of his, lands + grabs his bellows (283-296); the ON SHIFT arrow FLIPS from RIGHT to LEFT (286-294); the sun slides from the right tunnel to the left (283-300)** |
| 5 SWELL | 325-402 (SEAMLESS in; **HARD CUT out**) | HQ | hq | glide 318-340 to **C5right** (the RIGHT tunnel close): **"One side SWELLS UP (342-357)": its pink walls INFLATE like soft PILLOWS / a bouncy castle, squeezing the gate ~85 % shut (342-358, a squashy overshoot), its light dies to a sliver; "and takes a BREAK... (372)": the worker snuggles in, sleep mask down (363-372), the BREAK sign flips over (368-376), Zzz (372-402)** |
| 6 **PEAK** | 402-477 (**HARD CUT in + out**) | STREET | meme | **THE PEAK (402): "the OTHER SIDE does ALL the WORK (432).": BEAN THE JET-INTAKE MEME** (see THE PEAK); held to 476: it never fades |
| 7 THE TURN | 477-521 (**HARD CUT in**; SEAMLESS out) | HQ | hq -> **lab (481-497)** | **"NOW (477) the WEIRD (486) PART (493).": a STILL wide (C7turn): the FOREMAN, both hands ON the LAB LEVER (a giant wall knife switch between the gates), THROWS it over + down to screen-right (477-483, CLUNK + a kick at 483); the roller BLINDS drop over both tunnels (480-492): the golden shafts die WITH them; cool blue LAB LAMPS + the "SMELL LAB" neon glow up (486-500)**; 497-519 the two workers pull on LAB GOGGLES and walk to the tasting spots (the right one rolling out of his hammock, sleep mask pushed up); glide 503-524 to C8lab |
| 8 THE SMELL LAB | 521-604 (SEAMLESS in; **HARD CUT out**) | HQ | lab | **"EACH NOSTRIL (521-541) SMELLS (543) the WORLD (556)": the two TASTERS (LEFT teal, RIGHT orange, goggles) sniff the SAME flower from each side (540-556); visible scent wisps (LEMON-yellow swirls into the left one, PINE-green into the right one); "a little DIFFERENTLY (573).": they flip up their score cards: LEFT "LEMON!" (562-570), RIGHT "...PINE?" (566-574) (>= 6 % each), then turn and STARE at each other, baffled (578-592); the foreman scratches his head** |
| 9 LIE ON YOUR SIDE | 604-656 (**HARD CUT in; NOSE IRIS out 642-656**) | BED | night | **"And (604) if you LIE (618) ON YOUR SIDE (630)...": the bedroom at night (C9bed): BEAN in pyjamas sits on the bed edge, a yawn (605-617), FLOPS onto his LEFT side (618-632, side-on: head on the pillow screen-right, face to us), snuggles, eyes shut (632-642)**; glide 624-642 onto his NOSE (C9nose); **THE NOSE IRIS opens from his nose (642-656)** |
| 10 THE TILT | 656-747 (iris in; **HARD CUT out**) | TILT | tilt | **THE TILTED NOSE HQ at night (C10tilt, a tall still frame: the LEFT tunnel at the BOTTOM, the RIGHT one at the TOP): loose things slide down to the new floor (656-668); the bottom tunnel's pillows SAG + swell shut (660-690); "the BOTTOM (659) one CLOCKS OUT (674-684),": the TEAL worker slots his time card into the floor punch clock "OUT" (674-684, KA-CHUNK 682), grabs his lunchbox, waves bye + walks off screen-left (686-714); "and the TOP (705) one TAKES OVER (717-725).": the ORANGE worker, dangling from his tipped hammock up top, jolts awake (696-704), scrambles onto the TOP catwalk (702-713), punches IN (711-717), and pumps his (tipped) bellows SIDEWAYS (717-747); the top tunnel's moonlight brightens (705-725)** |
| 11 THE BUTTON | 747-975 (**HARD CUT in**) | STREET | street | **"SO (747) YES... (752)": BEAN on the golden street (C11bean, a slow push), a slow wise nod; "your NOSE (792) is RUNNING (802).": his NOSE sprouts two tiny legs in tiny sneakers (798-806) and JOGS on the spot (802-832, frame pairs, dust puffs), BEAN looks down cross-eyed at it (804-814), back to us (828-836), the legs tuck away (830-838); "TWO (837) SHIFTS (844).": two fingers UP beside his cheek + the "2 SHIFTS" card (sun + moon icons) (834-878); "FOLLOW (881) for more weird body facts (923).": the FOLLOW badge pops above him (876-884), he points UP at it (878-890), WINKS + grins (904-914); hold to 975, a clean end (the badge's gentle slow pulse only)** |

Transitions: 1->2 SEAMLESS (80, one street camera) | 2->3 HARD CUT (189) | 3->4 SEAMLESS (246) | 4->5 SEAMLESS (325) | 5->6 HARD CUT
(402 THE PEAK) | 6->7 HARD CUT (477 THE TURN) | 7->8 SEAMLESS (521) | 8->9 HARD CUT (604) | 9->10 NOSE IRIS (642-656) | 10->11 HARD
CUT (747).

## Beat list (frame per key word; story.ts W / WF / BEAT; word ends in WEF)
**right 0, now 9** (point 0-17, down 18-28), you're 22, only 29, **breathing 35** (breath 35-60), through 45, **one 53, nostril 58-73**
(flow 40-76; push 22-48 lands on the nose) | glide 66-86 | **SEAMLESS 80: try 85, it 95** (invite 85-95) | **cover 117**, one2 127,
**side 133-148** (coverA 117-127, WHOOSH 129-150, leaf 0 in by 148) | then 153, the 159, **other 163-173** (coverB 151-161, WHEEZE
163-185, leaf 1 twitches, shrug 176-188) | **HARD CUT 189: one3 189**, side2 197, is 204, **slacking 207-224** | glide 224-246 |
**SEAMLESS 246: every 246, few 256, hours 261** (clock 246-276) | glide 262-282 | your 271, nose 276, **switches 283, shifts 294-309**
(whistle 279-290, hop 283-296, flop 286-300, sign 286-294, the sun slides 283-300) | glide 318-340 | **SEAMLESS 325: one4 325**, side3
332, **swells 342, up 354** (swell 342-358), and 359, takes 363, a 370, **break 372-386** (nap 363-372, BREAK 368-376, zzz 372-402) |
**HARD CUT 402: the2 402 THE PEAK**, other2 407, side4 413, does 419, all 424, the3 428, **work 432-441** (meme to 476) | **HARD CUT
477: now2 477** (lever 477-483 + kick 483), the4 483, **weird 486, part 493-505** (blinds 480-492, LOOK hq -> lab 481-497, lab lamps +
neon 486-500) | walk to the bench 497-519, glide 503-524 | **SEAMLESS 521: each 521, nostril2 529, smells 543** (sniff 540-556), the5
552, **world 556**, a2 564, little 566, **differently 573-590** (LEMON! 562-570, ...PINE? 566-574, stare 578-592) | **HARD CUT 604:
and2 604**, if 609, you 612, **lie 618**, on 623, your2 626, **side5 630-646** (yawn 605-617, lie 618-632, snug 632-642) | glide
624-642 | **NOSE IRIS 642-656** | the6 655, **bottom 659**, one5 669, **clocks 674, out 684-693** (punch OUT 674-684, ka-chunk 682,
leave 686-714) | and3 696, the7 702, **top 705**, one6 713, **takes2 717, over 725-736** (wake 696-704, climb 702-713, punch IN 711-717,
pump 717-) | **HARD CUT 747: so 747, yes 752-768** (nod 747-762) | your3 787, **nose2 792**, is2 799, **running 802-814** (legs 798-806,
jog 802-832, look 804-814) | **two 837, shifts2 844-859** (two 834-878) | **follow 881**, for 891, more 896, weird2 904, body 914, **facts
923-939** (badge 876-884, point 878-890, wink 904-914) | hold to 975 | TOTAL 975.

## THE PEAK: frame 402
The hard cut is at **402** (BEAT.peak, the first frame of shot 6) and the JET-INTAKE MEME is FULLY on at **402** ("the other side does
all the work"). Why here: (1) the setup builds pressure: a slacker in a hammock, a shift whistle, a tunnel swelling shut, a napping
worker: so the LAST nostril standing has to do EVERYTHING; (2) the punch is the literal picture: BEAN's one working nostril sucking in
the WORLD; (3) it is the biggest jump in the film: a cosy pink engine room -> a roaring street close-up; (4) "Now the weird part" right
after resets the mood. Make it hilarious: a big close-up (the head >= 35 % of the frame height, clear of the caption band + the
watermark); his LEFT nostril (screen-right) HUGE, flared wide open like a JET-ENGINE INTAKE (a dark round mouth with a ring of motion
lines spinning on memeAt.roar, its rim pulsing wider / narrower on memeAt.flare frame pairs); a STREAM of things spiralling INTO it
(story suckAt: leaves, two butterflies (fx_port drawButterfly), a sock, a feather, a little hat, a paper scrap: each shrinks INTO the
nostril, never pops, never crosses his eyes); his RIGHT nostril (screen-left) PINCHED shut into a little slit wearing a tiny NIGHTCAP,
a SNORE BUBBLE swelling + shrinking (memeAt.snore, a slow 30-frame breath, never a one-frame pop) with a tiny "z"; his eyes BULGING
(drawEyeFace bulge), brows strained, sweat drops flying off toward the intake (memeAt.sweat pairs), his hair + the headset cord blown
toward his nose (memeAt.hair), a small shudder (memeAt.quake frame pairs: a small skew); the street behind him streaking with wind
lines + leaves (still readable as the street: lightfx / sets). One flash + a kick at 402. **It never fades: shot 6 ends on the hard cut
at 477; the stream stops spawning at 462 so it is emptying, not cut, at the cut.**

## THE TURN: frame 477 (rule 3)
A hard cut from the meme to NOSE HQ on a STILL camera (C7turn, held 477-503). The cause and the effect in ONE frame: the FOREMAN (right
of the wall between the gates) has both hands ON the giant LAB LEVER (a knife switch on the front wall, up + leaning screen-left on 477)
and THROWS it over + down to screen-right (477-483: a big effort, CLUNK at 483, sparks at the contact); the ROLLER BLINDS drop over BOTH
tunnel mouths (480-492): the golden sun shafts die WITH them (lightfx: never a pop: they shrink + fade as the blinds come down); the
cool blue LAB LAMPS swing on and the "SMELL LAB" neon (unreadable dark tubes before) warms up (486-500: a quick flicker on frame PAIRS,
then steady); the room goes BLUE-VIOLET (LOOK hq -> lab 481-497): warm -> cool in ~16 frames. The neon, the lever, both blinds, the clock
and the foreman's face all inside the frame, clear of the watermark + the caption band.

## Key reads (>= sizes at phone size; check in the named cameras)
BEAN's finger at the lens on frame 0 (C1wide); the ONE-nostril air stream (C1nose); his finger ON his nostril (C2mirror, both covers);
"LEFT" / "RIGHT" boards >= 6 % (C3wide); the bellows stroke (>= 8 % of the frame height of handle travel, C3wide); "NOSE SHIFT" >= 6 %
(C4clock) and its spinning hands; "ON SHIFT" >= 6 % + its arrow (C3wide); the "TOOT!" >= 6 %; the inflating pillows (C5right); "BREAK"
>= 6 % (C5right); the meme head >= 35 % (C6meme); "SMELL LAB" >= 6 % + the lever's swing (C7turn); "LEMON!" / "...PINE?" >= 6 % (C8lab);
the flop onto his side (C9bed); "OUT" / "IN" >= 6 % (C10tilt); the nose legs (C11bean: >= 6 % tall); "2 SHIFTS" >= 6 %; "FOLLOW" >= 6 %.

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `TOTAL` (975), `MIX_SAMPLES` (1560000), `FPS`, `BEAT`, `FLASHES` ([402]), `SHOTS`, `shotAt`, `XFADE` ({}),
  `LOOK_RAMPS` ([hq -> lab 481-497]), `SUN_FROM` ({2:1, 6:1, 11:1, 4:3, 5:3, 7:3, 8:3}), `Look` ("street" | "meme" | "hq" | "lab" | "night"
  | "tilt"), `Place` ("street" | "hq" | "bed" | "tilt"), `inStreet`, `inHq`, `inShift`, `inLab`, `keys`, `beat2`, `smooth`, `glide`,
  `clamp01`, `alongXZ`, `polyLen`; overlays (global f): `IRIS` / `irisAt(f)` ({r, on, cx, cy}) / `layersAt(f)`; state: `streetAt`
  (walk, point, breath, flow, invite, coverA, whoosh, coverB, wheeze, shrug, nod, legs, jog, look, two, badge, wink), `leafAt(i, f)`
  ({p, spin, on}), `memeAt` (meme, flare, roar, snore, sweat, hair, quake), `suckAt(i, f)` ({u, ang, kind, spin, on}; `N_SUCK` 14,
  `SUCK_KINDS`), `hqAt` (pump, work, lounge, sweat, clock, whistle, hop, flop, sign, swell, nap, brk, zzz, lever, blinds, lab, toLab,
  sniffL, sniffR, verdictL, verdictR, stare), `clockHands(id,t)` ({hour, minute}), `labLeverAng(lever)`, `labLeverHandleL(id,t)`, `bedAt`
  (sit, yawn, lie, snug), `tiltAt` (settle, squash, punchOut, leave, wake, climb, punchIn, pump, glow); palettes `EYE_PAL`, `BF_PAL`,
  `NC_PAL`; contract points STREET / HQ / BED / TILT, STREET_HW, KERB_Z, BEAN_L, HEAD_L, NOSE_L, TREE_L, HQ_HW / HQ_H / HQ_FRONT,
  GATE_L / GATE_R / GATE_W / GATE_H / GATESIGN_Y, BELLOWS_L / BELLOWS_R, WORK_L / WORK_R, HAMMOCK_L / HAMMOCK_R, CLOCK_L / CLOCK_R,
  SHIFTSIGN_L / SHIFTSIGN_W / SHIFTSIGN_H, WHISTLE_L, NEON_L / NEON_W / NEON_H, LABLEVER_L / LEVER_LEN, FOREMAN_L, TASTE_L / TASTE_R,
  FLOWER_L, BED_C / BED_W / BED_D / BED_Y, PILLOW_L, WINDOW_L, SIT_L, HEADLIE_L, NOSELIE_L, TILT_ROLL, `tiltPt(p)`, LGATE_T / RGATE_T,
  PUNCH_T, BOTW_T, CATWALK_Y, LADDER_T, HANG_T, TOPW_T, PUNCHTOP_T; `CAMS`, `RIDE`, `PORTAL_SPANS` ([]), `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `STREETD`, `HQD`, `BEDD`, `TILTD`, `worldSun`, `rigAt`, `class Sets` (StreetShell, HqShell (built twice:
  `new HqShell(true)` = the tilted one), BedShell); looks.ts `LookDef`, `LOOKS` (all 6), `SunKey` ("street" | "hq" | "bed" | "tilt"),
  `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK` (sun, motes, haze, gate, wind, lab, moon, lamp), `fkAt`, `class
  LightFx` (lightfx_place `StreetFx`, `HqFx`, `BedFx`, `TiltFx`).
- body.ts (b): `Side` ("L" | "R"), `BELLOWS_AT(side)`, `bellowsStroke(id,t,side)`, `bellowsHandle(id,t,side)`, `CLOCK_AT`, `WHISTLE_AT`,
  `LABLEVER_AT`, `labLeverHandle(id,t)`, `NEON_AT`, `punchOutSlot`, `punchInSlot`, `class Body`.
- props.ts (b): `GATESIGN_AT(side)`, `HAMMOCK_AT(side)`, `BREAKSIGN_AT`, `breakFlip(id,t)`, `FLOWER_AT`, `BED_AT`, `PILLOW_AT`,
  `CATWALK_AT`, `LADDER_AT`, `class Props`.
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` / `handAt(id,t,who)` (who: `Who` = "bean" | "left" | "right" |
  "foreman"), `noseAt(id,t)` (BEAN's drawn nose point: the air streams, the leaves, the intake stream and the iris aim there),
  `BEAN_SC`, `beanAt(id,t)` (soles), `WORKER_SC`, `workerAt(id,t,side)`, `FOREMAN_SC`, `foremanAt(id)`.
- fx.ts (c): `fxAt(id,t,cam): FxPlace[]`; fx_port.ts (the shared pictures: `drawButterfly`, `drawEyeFace`, ... + yours: add a shared
  `drawLeaf` (the street leaves, the hero leaves, the intake stream's leaves) and `drawZ` (the Zzz's)); fx_vision.tsx `NoseIris({f, r,
  cx, cy})`.

## Looks (looks.ts; first pass in place)
street (golden hour: the low sun from screen-left, long shadows to screen-right, blue shade, warm haze) -> HARD CUT hq (NOSE HQ: the low
sun pouring in through the working tunnel: backlight, long shadows toward the camera, blue shade, dusty haze) -> HARD CUT meme (the
street, hotter + harsher, a violet shade: a wind tunnel) -> HARD CUT hq -> **lab (THE TURN 481-497: cool blue lab lamps, violet / cyan
beaker glows, the neon; the tunnels' sun gone behind the blinds)** -> HARD CUT night (the bedroom: cool moonlight through the window,
a warm bedside lamp) -> NOSE IRIS tilt (the tilted HQ at night: moonlight down the tunnels, warm work lamps) -> HARD CUT street (golden
again). SUN GROUPS (SUN_BEARING / SUN_EL): street (1, 2, 6, 11) 159 / 10 deg; hq (3, 4, 5, 7, 8) 284 / 12 (from BEHIND the front wall:
through the tunnels); bed (9) 235 / 28 (the window); tilt (10) 280 / 15. **"lab" must be visibly cooler + darker than "hq" at 497 (the
neon + the lamps the brightest things); "night" + "tilt" faces readable, never black. The first pass of the HQ placeholder renders too
purple-dark: the "hq" look must read WARM GOLD (sunlight through the tunnels) against blue shade.**

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/nc_<name>/videos/nostril/` (already created from the base; merge base =
/home/user/lookmatch/nostril_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit story.ts /
world.ts / Nostril.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W / WF / WE / BEAT and
tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code against the names; the lead
merges. Do NOT touch src/videos/nostril (the lead's base), src/videos/butterfly or any other short (copy what you reuse INTO your
sandbox under your own prefix), or any other sandbox. Keep CPU use modest (three builders share the machine).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | nc_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_street / sets_hq / sets_bed (placeholders), sets_kit, sets_tex, sets_btex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_ph), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | nc_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tex, props_draw) |
| c CAST + FX | nc_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_hb, cast_kit, cast_yawn, cast_body, cast_folk, cast_editor, cast_officer), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_cam, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox nc_sets)
Contract: see "Contract exports". Story state you read: streetAt (for the shadows only), memeAt (roar: the wind look), hqAt (work: which
tunnel blazes; swell: the right tunnel's light; blinds + lab: THE TURN), bedAt, tiltAt (squash, glow), LOOK_RAMPS. Each sets_*.ts
placeholder has a BUILD header: follow it.
- **THE STREET (sets_street.ts; STREETD)**: the hero exterior, used 4x (hook + try-it, the meme, the button). Deja's FINAL sets_street is
  the model: warm flagstones under BEAN, a granite kerb, cobbles, painted house fronts (shutters, flower boxes, a striped awning, a bakery
  bay: NO words, NO logos) receding down the street, lamp posts, the big gold TREE (TREE_L) shedding leaves. The low sun from screen-left,
  long shadows, BLUE shade, a warm haze. **Behind BEAN's head in C2mirror / C6meme / C11bean: calm plain areas** (a shaded wall, soft
  foliage); the top of the C11bean frame stays calm (the FOLLOW badge goes there). The meme look re-lights the SAME street.
- **NOSE HQ (sets_hq.ts; HQD; HqShell built twice)**: a cosy pink "nasal works" engine room: honey wainscot + warm pink plaster, brass
  trim + rivets, side-wall pipes ("air ducts") + gauges, a pin-board of rotas (squiggles), a tea corner, soft nasal-pink vaults with
  brass lamps; the FRONT WALL with the two arched gates + their soft pink ribbed TUNNELS (gentle "turbinate" ridges) running out to the
  round NOSTRIL OPENINGS onto the bright golden outside. **Keep the front-wall stack (x -0.5 .. 0.5, y 0.9 .. 4.3) flat + clear for body's
  lever, sign, clock, whistle + neon.** The LAB (rig hq -> lab 481-497): cool blue lab lamps + shelves of glowing beakers / test tubes on
  the side walls, a lab bench behind the tasting spots. **THE TILT (HqShell(true), TILTD)**: the same room rolled, at NIGHT: the tunnel
  ends show a navy sky + moonlight; GRAVITY is down: anything that hangs or stands is re-hung UPRIGHT in the tilted group (or lies fallen
  on the new floor: funny); the new floor (the old left wall) gets floorboards (y 0). Rigs: hq, lab, tilt.
- **THE BEDROOM (sets_bed.ts; BEDD)**: tall's FINAL sets_room is the model: a cosy kid's bedroom at night, the big window + the MOON
  (a navy sky, stars), the moonlight laying a cool window-shaped pool across the bed + floor, glow-in-the-dark ceiling stars, star
  curtains tied back, a toy shelf, a rug; a calm plain wall behind the pillow (the iris opens from his nose there). Rig: night.
- **LOOKS (looks.ts)**: tune all 6 per RULE 3 (first pass in the file). "hq" must read WARM GOLD + blue shade (not purple); the turn's
  "lab" clearly cooler; the meme hot + loud; the night looks readable.
- **LIGHTFX (lightfx.ts + lightfx_place.ts StreetFx / HqFx / BedFx / TiltFx, all NOINK, transparent, depthWrite false)**: see the
  lightfx.ts header: the street's low shafts + motes + drifting leaves (the two hero leaves are fx's); the meme's wind streaks; HQ's sun
  shafts out of the WORKING tunnel (sliding across 283-300; squeezed by the swell; dying WITH the blinds 480-492, never a pop), dust
  motes riding the airflow INTO the tunnel on each bellows stroke; the lab glows; the bedroom moon shaft + the lamp halo; the tilted
  room's moon shafts (bottom dims, top brightens). **Guard every character (a cylinder soles-to-head) + every readable sign: haze never
  washes anyone out.** Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox nc_interior)
Contract: see "Contract exports". Story state: hqAt (pump, work, clock, whistle, sign, swell, blinds, lever, lab, brk), clockHands,
labLeverAng / labLeverHandleL, tiltAt (squash, punchOut, punchIn, pump), NC_PAL. Technique: butterfly's body_hq (THE side-on lever fix)
/ body_gut (crisp Dyn canvases, redraw on change), body_mat Batch / glassMat / tmat, blush's body_lever.ts. See the body.ts + props.ts
headers for every item. Musts:
- **NOSE HQ machines**: **THE TWO BELLOWS** (giant forge bellows in the tunnel mouths, pumped UP / DOWN in the picture plane on
  bellowsStroke; brass nozzle into the tunnel; the handover 283-300 smooth); **THE PUNCH CLOCK "NOSE SHIFT"** (brass, cream face, hands on
  clockHands, a red shift-mark tick; "NOSE SHIFT" >= 6 % in C4clock); **THE SHIFT WHISTLE** (beside the clock top, blows by itself
  279-290: its valve lever kicks); **THE ON SHIFT SIGN** (a lit green enamel arrow box, flips RIGHT -> LEFT 286-294, >= 6 % in C3wide);
  **THE PILLOWS** (the RIGHT tunnel's inflating cushions 342-358, squashy overshoot, then a slow breathing wobble; stays swollen in 7-8);
  **THE ROLLER BLINDS** (drop 480-492, a little bounce); **THE LAB LEVER** (a giant wall KNIFE SWITCH, its arm swinging IN THE PICTURE
  PLANE on labLeverAng, a sun icon at the up end, a flask icon at the down end, sparks on contact (fx)); **THE "SMELL LAB" NEON** (dark
  unreadable tubes until 486, then a frame-PAIR flicker into a steady cyan-violet glow; >= 6 % in C7turn).
- **THE TILTED HQ machines**: the same machines in a tilted group (the TOP bellows pumps SIDEWAYS from 717; the BOTTOM tunnel's pillows
  sag + swell shut on tiltAt.squash 660-690) + **two UPRIGHT punch clocks "OUT" (floor, PUNCH_T) and "IN" (catwalk, PUNCHTOP_T)** with
  a card slot + a press lever (ka-chunk 682 / 716: the lever drops, the clock shudders), words >= 6 % in C10tilt.
- **PROPS**: the **LEFT / RIGHT gate boards** (teal / orange trims, >= 6 %, fully in frame, never in the watermark corner), **the two
  HAMMOCKS** (striped canvas, ropes to brass hooks, a gentle sway), **the BREAK sign** (flips 368-376, >= 6 % in C5right), the tea
  corner, coat rack + hard hats, toolbox; the **LAB STAND + the FLOWER** (one big friendly daisy-ish bloom in a glass beaker at FLOWER_L),
  a lab bench with beakers + a notepad (squiggles); the **BED** (side-on, patchwork duvet, the PILLOW screen-right), bedside table + warm
  LAMP, slippers, a teddy; the **TILTED room's** LADDER, TOP CATWALK (deck at CATWALK_Y, a railing), the re-hung hammocks (the top one
  TIPPED, hanging from one end), the re-hung LEFT (low) / RIGHT (high) boards, fallen mugs + the coat rack on the new floor, the bottom
  worker's lunchbox by the OUT clock (hidden from 686: cast carries it); the **street dressing** (bench, flower tubs, lamp post, a
  generic bicycle, a café table across the road, a few flat leaves on the pavement).

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox nc_cast)
Contract: see "Contract exports". All new drawings in the butterfly / deja / nose style (cast_hb BEAN + a meme head layer, cast_folk
hooks, cast_officer). Expressions land 0-3 frames before their word. See the cast.ts + fx.ts headers for every item. Musts:
- **BEAN** (cast_hb; the street outfit: the striped tee, joggers, sneakers, the green headset round his neck; the bedroom: nose's blue
  moon PYJAMAS + bed hair). **His NOSE gets two clear NOSTRILS** (dark rounded openings under the red nose) for the close-ups. **Shot 1**:
  frame 0 already POINTING at the lens (the foreshortened "YOU" point), a knowing smirk; the smug breath; the one-nostril air stream
  (fx). **Shot 2 (THE MIRROR: the viewer copies him; square to the lens, eyes on US)**: the invite (finger up beside the nose, brows up,
  a nod); the finger PRESSING his LEFT nostril (screen-right) from the side (the ala squashed, the finger never over an eye); the WHOOSH
  (chest + cheeks swell, eyes wide, hair streaming toward his nose); the finger hops across (8+ frames along a path) to his RIGHT nostril;
  the WHEEZE (cheeks hollow, eyes cross a little, a strained squeak face); the "see?" shrug. **Shot 6 THE PEAK** (see THE PEAK; a bigger
  meme head card). **Shot 9**: pyjamas, the yawn, the FLOP onto his LEFT side (a lying drawing: head on the pillow screen-right, face to
  the camera, body along -x under the duvet edge: NOT a rolled standing card), snuggle, eyes shut, his nose exactly at NOSELIE_L (the iris
  centre; noseAt). **Shot 11**: the slow nod; THE NOSE LEGS (two tiny legs in tiny sneakers sprouting from under his nose, jogging on
  frame pairs, cute + clean); the cross-eyed look down; TWO FINGERS up beside his cheek; the point UP at the badge; the WINK + grin.
- **THE TWO WORKERS** (new: round nose-pink crew beans, big eyes, hard hats + overalls: LEFT = TEAL, RIGHT = ORANGE): pumping (both hands
  ON bellowsHandle, a whole-body push down, sweat), lounging in a hammock (sunglasses, a wordless comic, a toe wiggle), the swap (hop
  out + grab; let go + flop back), napping (sleep mask, snuggled between the pillows), the TASTERS (lab goggles; the right one with the
  sleep mask pushed up; lean in + SNIFF; flip up the score cards "LEMON!" / "...PINE?" held BESIDE their heads, >= 6 %; the baffled
  stare); the TILT (the bottom one: card into the OUT slot (his hand ON punchOutSlot), lunchbox, a wave, walking off screen-left; the top
  one: dangling from the tipped hammock asleep, jolted awake, scrambling up onto the catwalk, card into the IN slot, pumping sideways).
- **THE FOREMAN** (cast_officer re-dressed: peaked cap, hi-vis vest, a clipboard): shots 7-8 only: both hands ON labLeverHandle (solveArm,
  no flips), the big throw 477-483 (side-on effort), then stepping aside (497-520), clipboard, a head scratch at the verdicts.
- **FX** (fx.ts; drawings in fx_draw / fx_pop / fx_cards / fx_nose / fx_port + new fx_*.ts): see the fx.ts header. Musts: the ONE-NOSTRIL
  AIR STREAM + the blocked "pff"; the WHOOSH lines + the hero leaf sucked in; the WHEEZE squeak line + the twitching leaf; the bellows
  air puffs; sweat; "TOOT!" + steam (beside the whistle, never over the clock or the boards); the swap arcs; the pillows' boing lines;
  Zzz; THE INTAKE STREAM (suckAt) + its swirl + THE SNORE BUBBLE; the lever's CLUNK star + contact sparks; the scent wisps (lemon-yellow
  vs pine-green, with a tiny drawn lemon + a pine sprig); the "?"s; the yawn + flop puff; the KA-CHUNK stars at OUT / IN; the nose legs'
  dust puffs; **the "2 SHIFTS" card** (sun + moon icons, >= 6 %) and **the FOLLOW badge** (a generic pink pill, a drawn "+" and "FOLLOW"
  >= 6 %, top-centre / right: never in the watermark corner; scale-in, then a gentle slow pulse). **fx_vision.tsx `NoseIris`** (the soft
  pink NOSTRIL rim on the iris circle 642-656 + a few comic nose hairs bending outward; butterfly's FINAL TummyIris is the model; warm
  inside / cool moonlit outside; gone at 656). Two-drawing alternations on frame pairs, never a per-frame strobe; scale/fade in, never
  pop; every effect gone before its shot's hard cut / the iris.

**cam (lead, second wave, not a build agent):** story.ts CAMS + Nostril.tsx CAP_Y, after the merge (the hook's point + the push onto the
nose, the mirror framing (hands + nose + eyes, the captions under his chest), the HQ wide (both gates, both workers, the boards, the clock
stack), the clock push, the swap wide, the right-tunnel close, the meme framing (head >= 35 %, the stream in), THE TURN still (foreman +
lever + blinds + neon), the lab bench, the bedroom + the push onto his nose for the iris, the tall tilt frame, the button medium + the
badge room).

## AUDIO (sound agent; audio = /home/user/nostril-short/audio/mix.wav, muxed by out/runnostril.sh with -shortest)
Copy the synth pipeline from **/home/user/butterfly-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis only, no
samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand jingles / notification sounds) into
/home/user/nostril-short/audio/, retarget build.py (FPS 30, **TOTAL 975, DUR 32.5 s, N = 1560000 samples, 48 kHz stereo**, assert
`TOTAL * SR // FPS == N == 1560000`; voice = ../voice/voice.wav (31.39 s, 48 kHz MONO: put it centre), words ../voice/words.json (keys
"w", "s", "e")), and write **mix.wav: exactly 1560000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems: stem_voice,
stem_music, stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and wave (frames == 1560000). The voice
sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a key word (right now, one nostril, try it,
cover one side, the other, slacking, every few hours, switches shifts, swells up, break, the other side does all the work, now, weird
part, each nostril smells the world, differently, lie on your side, bottom, clocks out, top, takes over, so yes, running, two shifts,
follow). No reverb on the narration. **Cut everything at the hard cuts (189, 402, 477, 604, 747) with a 3-4 ms gate, as butterfly did
(CUTS = [0, 189, 402, 477, 604, 747, 975]); the NOSE IRIS (642-656) is NOT a cut: a whoosh carries across it.**

**THE CONCEPT FOR THE SOUND: BREATH + A FACTORY SHIFT.** Two motifs: (1) THE BREATH: the music literally breathes: a soft in-out
swell (filtered noise + a pad) on a slow cycle, and every big inhale is a pitched "whoosh up"; (2) THE NOSE WORKS: a cosy little
"industrial" groove (bellows wheeze-pumps on the beat, a brass clock tick, a woodblock, a tuba bass, a toy-piano melody): a jolly
cartoon factory. The SHIFT WHISTLE (a synth steam toot, two-tone) is the recurring "shift" sound: the clock spin, the toot at 280, the
punch clocks' KA-CHUNK. The world smells different per nostril -> the lab gets a "two-flavour" chord (a bright lemony major vs a woody
pine minor, panned LEFT vs RIGHT). Sound world: the street = soft birds (generic chirps), a gentle breeze, rustling leaves; NOSE HQ = a warm
room tone, the bellows, a kettle tick, the clock; the bedroom = night crickets (soft), a ticking alarm clock; the tilted HQ = the same
room, muffled + sleepy, a creak as things settle.
**The PEAK must be LOUD and COMEDIC**: at the hard cut 402 everything cuts dead and a huge JET-ENGINE INTAKE hits: a rising turbine
whine + a roaring vacuum "HHHHWOOOOOO" (filtered noise sweeping up, wide), little comic "fwip" / "flp" sucks as each item flies in
(one per suckAt item, panned by its side), a snore (a nasal "hhhnk-shhh" synth, slow, on memeAt.snore: in at the bubble's growth), a
wobbly brass "WAH" stab on 402 + an orchestra hit + a cymbal; the whine rides up through "does ALL the WORK" (432) and CUTS DEAD at 477
(hard cut) into a beat of near-silence + the lever's big CLUNK (483).
Music map: A HOOK (0-80) a sly, curious little tune (pizzicato + celesta + a soft brushed snare), the breath swell under "breathing";
a small "sparkle-ding" on "ONE nostril" (58); B TRY IT (80-189): the music thins to let the viewer try: a soft tick-tock pulse only; the
WHOOSH (129-150: a big rising inhale whoosh + a leaf "fwip" at 146), a beat; the WHEEZE (163-185: a tiny, pathetic squeaky whistle
"eeeee" + a deflating kazoo-ish bend, comic); a tiny "see?" boop (180); C SLACKING (189-246): HARD CUT into the NOSE WORKS groove (tuba +
woodblock + toy piano), the RIGHT bellows' wheeze-pump on the beat (panned right), a lazy slide-whistle "yawn" for the lounger (210,
panned left); D SHIFT CHANGE (246-325): the clock SPIN (246-276: a fast ratcheting tick-tick-tick accelerando + a "time flies" swoosh),
the SHIFT WHISTLE "TOOT-TOOOT" (280), a busy clatter + a "boing" hop (285), a hammock "flump" (296), the ON SHIFT sign's "clack" flip
(290), the bellows now pumping on the LEFT (pan follows); E SWELL (325-402): a rubbery balloon-inflating stretch "squeeee-bwomp" (342-358),
a sleepy lullaby turn of the groove (music box, slower), a soft snore (372-400) building quietly; F THE PEAK (above); G THE TURN (477-521):
dead quiet, then the lever's heavy CLUNK + a spark zap (483), two roller-blind "rrrrip-thunk"s (480-492), a power-up hum + the neon's
buzz-flicker (486-500), then a cool, curious "lab" theme (vibes + soft synth arps, a little theremin-ish lead: generic); H THE SMELL LAB
(521-604): two sniffs (540 panned left, 544 panned right: short nasal "snf-snf"), the verdict stings: a bright LEMON major "ding!"
(562, left) vs a woody PINE minor "bonk" (566, right): two different flavours; a baffled "hmm?" two-note question (580); I THE BEDROOM
(604-656): HARD CUT to night: soft crickets, a ticking alarm clock, a big yawn (605-617: a synth yawn-swoop, no voice), the mattress
"flump" + a spring "boing" (626-632), a sleepy pad; the NOSE IRIS (640-656): a soft wet-free airy "fwoomp" + a rising shimmer, carrying
into J THE TILT (656-747): everything tilting: a slow comic "creeeak" + sliding clatter (656-668), the bottom tunnel's rubbery sag
(660-690), the punch clock KA-CHUNK (682) + a time-clock "ding", a whistled "bye" two-note (690), footsteps walking off left; the top
worker's startled "hup!" honk (synth, 698), ladder clanks (702-713), KA-CHUNK (716), the bellows pumping again (sideways: a different,
squeakier wheeze, from 717); the groove returns, sleepy-jolly; K THE BUTTON (747-975): HARD CUT to the street: birds, a warm reprise
of the sly hook tune; on "running" (802) a frantic tiny-feet patter (fast, high, light: tip-tip-tip, 802-832) + a cartoon "running"
woodblock gallop; a soft tuck-in "pomf" (834); "two shifts" (837-859): the shift whistle's two-tone as a gentle chime; the FOLLOW badge pop
(880: a bright friendly "bloop" + a sparkle), a wink "ting" (906); a warm final chord; out by 975 (fade the tails by 972).

| frame | cue |
|---|---|
| 0-80 | the street: birds, a breeze, leaves; a sly pizzicato/celesta tune; the breath swell (35-60); a sparkle-ding on "one nostril" (58) |
| 80-117 | the music thins to a soft tick-tock (the viewer tries it) |
| **129-150** | the WHOOSH: a big rising inhale + a leaf "fwip" (146) |
| **163-185** | the WHEEZE: a tiny pathetic squeaky whistle + a deflating bend; a "see?" boop (180) |
| **189** | HARD CUT: NOSE HQ: the NOSE WORKS groove (tuba, woodblock, toy piano); the RIGHT bellows wheeze-pump on the beat (panned right) |
| 205-215 | the lounger's lazy slide-whistle yawn (panned left) |
| **246-276** | the CLOCK SPIN: an accelerating ratchet tick + a "time flies" swoosh |
| **279-300** | the SHIFT WHISTLE "TOOT-TOOOT" (280); the hop "boing" (285), the sign "clack" (290), the hammock "flump" (296); the pumping moves LEFT |
| **342-358** | the SWELL: a rubbery balloon stretch "squeeee-bwomp" |
| 363-402 | a lullaby turn (music box), a soft snore (372-400) |
| **402** | HARD CUT THE PEAK: a JET-INTAKE turbine whine + roaring vacuum (wide, 402-476), item "fwip"s (suckAt), a nasal snore loop, a brass "WAH" + orchestra hit + cymbal on 402; LOUDEST moment |
| **477** | HARD CUT: dead quiet |
| **477-500** | the lever CLUNK + spark zap (483); the blinds "rrrrip-thunk" x2 (480-492); a power-up hum + the neon buzz-flicker (486-500); the cool lab theme starts |
| 521-604 | the lab theme (vibes, soft arps); two sniffs (540 L, 544 R); LEMON "ding!" (562, L) vs PINE "bonk" (566, R); a baffled two-note "hmm?" (580) |
| **604** | HARD CUT: night: crickets, a ticking alarm clock, a sleepy pad; a synth yawn-swoop (605-617) |
| 618-632 | the flop: a mattress "flump" + a spring boing |
| **640-656** | the NOSE IRIS: an airy "fwoomp" + a rising shimmer (carries across 656) |
| 656-690 | the TILT: a comic creak + sliding clatter (656-668); a rubbery sag (660-690) |
| **674-716** | KA-CHUNK + ding (682); a whistled "bye" (690) + footsteps off left; the top worker's "hup!" honk (698); ladder clanks (702-713); KA-CHUNK (716) |
| 717-747 | the sideways bellows' squeaky wheeze-pump; the sleepy-jolly groove |
| **747** | HARD CUT: the street: birds, a warm reprise of the hook tune |
| **802-834** | the NOSE LEGS: a frantic tiny-feet patter + a woodblock gallop; a tuck-in "pomf" (834) |
| 837-859 | "two shifts": the whistle's two-tone as a gentle chime |
| 876-914 | the FOLLOW badge "bloop" + sparkle (880); a wink "ting" (906) |
| 914-975 | a warm final chord; tails faded by 972 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the air streams, the leaves, Zzz, TOOT!, the ON SHIFT flip,
  the pillows, the BREAK flip, the neon (frame-pair flicker is the ONE allowed alternation), the score cards, the punch-clock stars, the
  nose legs, the 2 SHIFTS card, the badge; colours blend, never switch). Steps ONLY at: the hard cuts (189, 402, 477, 604, 747) and the
  iris end (656: only shot 10 renders from there).
- **Seamless boundaries 80, 246, 325, 521**: every module draws the street / NOSE HQ as a function of the global frame (story inStreet /
  inShift / inLab): nothing may change between frames 79/80, 245/246, 324/325, 520/521 except continuous motion (check pairs).
- **The iris (642-656)**: shot 9 and shot 10 both render; shot 10's world must be fully valid from frame 642 (both workers, the tilted
  machines, the clocks), nothing in shot 10 may "start" at 656.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards are the lead's exception).
  Nothing in the STREET / HQ / BED / TILT camera spaces (sets_layout *D).
- **Props, effects sane**: nothing crosses a face (the finger on the nostril is the one intended contact); held props drawn IN the hand;
  no limb cut by a canvas edge (pad every card that reaches / pulls / points / pumps / waves); no floating detached parts.
- **The key action must READ at phone size** (see "Key reads").
- **Characters fully in frame on the key words (arms present)**: BEAN + his pointing hand on "right now"; his nose + the air stream on
  "one nostril"; BEAN's face + his finger ON the nostril on "cover one side" + "the other"; both workers + both gates on "slacking"; the
  clock on "every few hours"; both workers + the ON SHIFT sign on "switches shifts"; the right tunnel + its worker + the pillows on
  "swells up"; the BREAK sign + the napper on "break"; the meme head + the intake on "all the work"; the foreman + the lever + the blinds +
  the neon on "now the weird part"; both tasters + the flower + both cards on "differently"; BEAN whole on the bed on "lie on your side";
  the bottom worker + the OUT clock on "clocks out"; the top worker + the IN clock on "takes over"; BEAN's face + the nose legs on
  "running"; the two fingers + the card on "two shifts"; BEAN + the badge on "follow".
- **No sun-shadow seams on faces**; no hard lightfx glow edge across a face; no haze over a character.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting: no coplanar surfaces (see Lessons). Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id, t). Seeded randomness only.
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (flagstones, cobbles, house windows, leaves, tunnel ribs, beakers, motes),
  textures <= 2048, CPU-friendly frames; canvases redraw only when their content changes (the clock face (hands are meshes), the signs,
  the neon).
- Typecheck: `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.nc.json 2>&1 | grep "sandboxes/nc_<name>" | grep -v TS6133`
  (never the full-project tsc: it can OOM).
- Stills (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/nc_<name>/index.tsx COMP=NostrilShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/nostril/<name>/x_ <frames> 0.4`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
  shot's place) or body_kit DEBUG_CAMS (world coordinates: HQ is x +1000, BED x +2000, TILT x +3000), but turn it OFF before reporting.
  Delete scratch stills you no longer need.
- Check frames: hook 0, 9, 20, 35, 48, 58, 66, 76, 79/80 | try 86, 95, 110, 117, 125, 133, 140, 148, 153, 158, 163, 170, 180, 188 |
  HQ 189, 207, 224, 235, 245/246, 255, 270, 280, 286, 290, 294, 300, 318, 324/325, 342, 350, 358, 372, 390, 401 | peak 402, 410, 420,
  432, 450, 462, 476 | turn 477, 480, 483, 486, 490, 494, 500, 510, 520/521 | lab 530, 543, 552, 562, 570, 580, 592, 603 | bed 604, 612,
  618, 625, 632, 640, 642, 646, 650, 655 | tilt 656, 662, 674, 682, 690, 700, 705, 713, 717, 730, 746 | button 747, 760, 790, 802, 810,
  820, 832, 840, 860, 878, 884, 891, 906, 920, 950, 974.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
