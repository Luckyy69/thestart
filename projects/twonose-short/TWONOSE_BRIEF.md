# "Two Noses" (Aristotle's illusion: cross your fingers, rub your nose, feel two): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, 36.27 s (TOTAL **1088 frames @ 30 fps** = `TWONOSE_FRAMES`; voice 35.25 s, the last word
"facts." ends at frame 1055, then a ~1.1 s loop tail), final render 2K (1440x2560). Comp **TwoNoseShort**, folder **src/videos/twonose**
(NOT src/videos/nose: that is an older short). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.

This skeleton is a copy of the FINAL "Human Ruler" (src/videos/ruler, brief RULER_BRIEF.md). **READ THE RULER QA FIRST:
/home/user/lookmatch/RULER_QA_A.md + RULER_QA_B.md and the "Lessons" below. Every finding there is a mistake you must not repeat.**

It shares ruler's post chain, look/light system, captions (+ the `strong` halo), watermark, BEAN and kits. Copied in from ruler FINAL:
- Sets / light kits: sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_ph, sets_cut, sets_gdtex,
  lightfx_kit. **sets_garden.ts is the ruler's FINAL garden, inherited working** (adapt it).
- Body / props kits: body_kit, body_mat, body_tex, body_art, body_glyph, body_swkit, body_rl, props_tex, props_draw, props_sw, props_eg, props_rl.
- Cast kits: cast_kit, cast_bean, cast_nb, cast_bsb, **cast_rl_limb** (THE limb renderer), **cast_rl_bean** (rlBean, rlHead, followSignRl),
  cast_rl_artist, cast_rl_heart, cast_hmb, cast_hmini, cast_hmx, cast_hb, cast_eg, ... (cast_p3 is still there: do NOT use it for BEAN).
- Fx kits: fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_cam, fx_wt, fx_nc, fx_eg, **fx_rl_draw**.
- ov_prompt.tsx: the ruler chalk slate (glyphs C R O S + U B already exist).

**READ-ONLY sources to copy from (under your own prefix `*_tn*`)**: src/videos/ruler FINAL (cast.ts: starPose, the point, mixArmS + lerpAng,
the FOLLOW sign + the loop; lightfx_place.ts: GardenFx + the guards; fx.ts), src/videos/finger FINAL (**cast_trick.ts: a 5-finger hand posed in 3D
and projected onto one card**: the starting point for THE FINGER-LEVEL HAND).

House style: flat bean-head characters (Canvas2D cards with ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink
lines. Family-friendly. Brain HQ is a cosy cartoon MAP ROOM, never real anatomy.

**Every character is GENERIC.**
- **THE PHILOSOPHER** ("Aristotle") is a generic old toga-and-beard bean: a white toga with one bare shoulder, a big curly grey beard, a bald dome
  with a fringe, sandals, bushy brows. NO likeness of any statue, bust, coin or painting; no laurel wreath; no name on screen.
- **THE MAP-READER** is a generic little bean in a navy cap, round glasses and a navy waistcoat, with a brass pointer stick.
- No real people, likenesses, logos, brands, product names or platform UI. The clown nose is a plain red ball on a thin black elastic. The FOLLOW
  sign is a generic pink pill with a drawn "+". The stopwatch has no brand, no numbers.

Production rules: ZERO glitches (it renders unattended). **Backgrounds SHARP, not blurry.** **Emoji are DRAWN, never typed.**

On-screen text, spelled exactly (the list is EXHAUSTIVE: no other words anywhere):
**CROSS**, **+ RUB**, **NEVER**, **2 NOSES!**, **2,300 YEARS AGO**, **IT'S ONE NOSE**, **1 NOSE?**, **TRUTH**, **MAP**, **FOLLOW**.
(Drawn "?" squiggles in fx thought puffs are allowed. "ARISTOTLE" is NOT used.)

Watermark + captions are ON (common/Watermark.tsx and common/Captions.tsx, wired in TwoNose.tsx):
- CAP_Y sets the caption height per frame range. CAP_WORDS snaps any word starting within 1.5 frames of a boundary onto that boundary.
- `CAP_ISSUES` must stay empty (it is now). Cuts: **70, 423, 702, 828, 873, 925, 999** (story CUTS). `capStrong` (the dark halo) runs 0-999.

**The director standard (/home/user/templates/director_standard.txt) applies:**
- A scroll-stopping frame 0 (no intro), a 2-8 s build-up, an 8-20 s escalation, a final payoff, and a SEAMLESS LOOP (1087 flows into 0).
- Perfect character consistency. Anticipation, impact and follow-through on every action. Deliberate comic pauses with no jitter.
- Show, don't explain: BACKGROUND GAGS and secondary animation everywhere (cloth, hair, ambient life).
- SFX on every impact, ambience, music never over the voice. No black frames, freezes or accidental hard cuts. All text spelled right + readable.
- QA asks: would frame 1 stop a scroll? Characters consistent? Any glitches? Ending memorable? Would it stand next to the top Shorts?

Its **OVERRIDE wins: the watermark, the captions and the "Follow for more weird body facts" ending STAY.**

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** line one is a strange, PERSONAL, CHECKABLE fact: "You have two noses. Try it." The viewer TRIES IT (the 2.0 s pause, voice
   ~275-361), and it climbs to ONE twist: **even now that you know, it still feels like two: your brain trusts its map more than the truth.**
   Facts: /home/user/twonose-short/SCRIPT.md (Aristotle, Metaphysics IV.6 / On Dreams 460b; Benedetti 1985/1988).
   - THE SCIENCE ON SCREEN (be exact): with the MIDDLE finger crossed OVER the POINTER, the nose touches the two skin surfaces that are the FAR
     edges of the uncrossed pair: **the pointer's THUMB side and the middle finger's RING side.** On the brain's FINGER MAP those two edges are
     far apart and "never touch the same thing", so the brain decides there are two things. The map's pins sit exactly there.
2. **CAMERA:** few cuts. Travel, LAND, then the key word on a STILL camera:
   - **"Cross" 82, "rub" 213, "Two noses" 361, "map" 445, "two" 655, "two" 898, "truth" 975** all land on STILL cameras.
   - Glides are **>= 18 frames, eased, with the subject in frame on EVERY frame: no whips.**
   - 7 HARD CUTS: **70** (THE CROSS INSERT, the gap after "it."), **423** "Your brain" (BRAIN HQ), **702** "Now the weird part" (THE STOA = THE
     TURN), **828** "And even now" (KNOW IT), **873** "it still feels" (THE MEME in), **925** "Your brain trusts" (BRAIN HQ; the meme out),
     **999** "Follow". No dissolves, no portals.
   - THE LOOP: 1087 flows into 0.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - THE BACK GARDEN AT GOLDEN HOUR (the ruler garden + light: a low warm sun behind-left, bearing 235, el 9; long lawn shadows; blue shade; soft haze).
   - BRAIN HQ: a cosy map room: warm desk lamps, the map's cool cyan glow, blue-violet corners. Never murky.
   - **THE TURN "Now the weird part" (702, HARD CUT, the STILL camera C4stoa looking OUT of an ancient golden STOA into the low sun):**
     - The sun disc sits BETWEEN the two middle columns just above a far RIDGE of hills (the sea glinting below).
     - **THE SUN DROPS BEHIND THE RIDGE (704-736)** with a last golden flare as it ducks (722-732). LOOK_RAMPS stoa -> torch runs 704-736.
     - **A bronze TORCH on a column FLARES UP (722-736: whoomp)** and becomes the warm key on the philosopher; it flickers softly after.
     - **Cause (the sun + the ridge + the torch in frame) and effect (blue dusk + torchlight) in ONE frame.** The ridge OCCLUDES the disc: it
       never just fades or pops.
   - KNOW IT (828-873): the garden AFTER sunset (look "dusk": blue-violet, a warm afterglow band, first fireflies). The light stays turned.
   - THE MEME: the photo booth: a flat frontal FLASH key, a clean pale backdrop, the punchy MEME_GRADE.
   - FOLLOW = exactly the hook's golden light, for the loop.
4. **FACES:** one feeling per line. THE MEME appears ONLY at the peak.
   - **HARD CUT in at 873 ("it still feels like two"), out at 925 (HARD CUT, gone by 924, never fades, no double exposure).**
   - **THE DEADPAN PASSPORT PHOTO / MUGSHOT:** a camera FLASH (873); BEAN dead straight-on in the PHOTO BOOTH inside a white passport-photo border
     (ov_photo), shoulders square, a flat mouth line, half-lidded unimpressed eyes at the lens, **TWO BIG RED NOSES side by side** (the felt nose made
     real), holding a mugshot placard **"1 NOSE?"** at his chest. One slow blink (884-892). On **"two" (898)**: a second FLASH and **THE SIREN NOSES**:
     the two noses light up ALTERNATELY like a police light (6-frame holds, never a strobe; a "wee-woo" made of two honks); one eyebrow creeps up
     (902-912). Nothing else moves: the deadpan IS the joke.
   - **New:** no earlier short used it. Do NOT reuse ruler's soap-opera swoon, eigengrau's head lid, swallow's sunglasses, the nose short's
     cross-eyes (**BEAN is NEVER cross-eyed in this short**), onion's tear fountains or blind's hands-on-cheeks.

## Lessons from the ruler QA (binding)
- **THE CORE HAND GAG MUST READ AT PHONE SIZE FROM THE START.** On ruler, foot = forearm was invisible until a late push-in insert. Here THE
  CROSS and THE RUB are planned as BIG INSERTS NOW:
  - **C2cross (70-142): the hand fills >= 50 % of the frame WIDTH on a still camera:** BEAN's RIGHT hand, back of the hand to the lens, fingers up,
    the INDEX and MIDDLE fingers each clearly drawn (nails, knuckles, ink), the middle crossing IN FRONT of the index; his striped sleeve cuff at the
    frame bottom (it is BEAN's hand); a calm hedge + sky behind (no busy flowers).
  - **C2rub (206-276): the crossed fingertips + his nose tip fill >= 50 % of the frame width**; the GAP between the crossed fingertips visibly
    cradles his red nose tip; his shut eyes at the frame top.
  - Draw the hand as its own WINDOW card at full resolution in the inserts (fx_cam zoomCard): crisp at 2K.
- **BEAN'S ARMS + HANDS: ONE DESIGN EVERYWHERE (THE LIMB LAW + THE HAND LAW, cast.ts header).**
  - One arm renderer (cast_rl_limb rlArm), the same sleeve, skin, ink weight and lengths (UPPER_M 0.26, FOREARM_M 0.24, HAND_M 0.135) in every shot.
  - **ONE NEW FINGER-LEVEL HAND (cast_tn_hand.ts)** used for EVERY BEAN hand (jazz, point, V, CROSSED, rub, grip, thumbs-up, fist), every shot,
    every scale: four separate fingers + a thumb, each finger a 3-joint chain with a nail on its back (story PALM_M, FING_M, MID_M, FING_W).
    The philosopher and the map-reader use the SAME hand design in their own skin tone.
  - Both forearms ALWAYS drawn, continuous from the sleeve to the hand: never a missing forearm, never a floating hand.
  - **Angle blends are SHORTEST-PATH** (lerpAng / unwrap: ruler QA-A 2, the long-way arm swing) and arm blends RE-SOLVE the IK (mixArmS).
  - **Pointing hands have a CLEARLY extended index finger and are drawn on the TOP layer, never behind the head** (ruler QA-A 1).
  - **Both arms the SAME skin** (ruler QA-A 7 / QA-B 4: one arm read grey-brown): no extra multiply on either arm.
- **FRAME 0 HOOK:** BEAN BIG (**55-65 % of the frame height**), **CENTRED, FULLY IN FRAME** (>= 80 px clear of every edge at 1440 wide,
  including both splayed hands), MID-GAG: JAZZ HANDS + TWO RED NOSES + a huge proud grin. A calm hedge + sky behind his head (**no house roof
  or tree crown on his head**: ruler QA-B 10 "broccoli on his head"). Check frame 0 at 0.4 scale before reporting.
- **Signs + labels >= 6 % of the frame height and NEVER blocked** (by a hand, prop, card, caption or fx): CROSS / + RUB, NEVER, 2 NOSES!,
  2,300 YEARS AGO, IT'S ONE NOSE, 1 NOSE?, TRUTH, MAP, FOLLOW (ruler QA-A 4 + QA-B 2 + 14 + 15: four labels were 2-4 %).
- **Slates never over faces. Props + signs never cross faces. The FOLLOW sign + the IT'S ONE NOSE sign stay IN his grip** on every frame
  (ruler QA-B 1: the sign fell out of his hand) and go STRAIGHT DOWN with the hand on the pole.
- **Stamp puffs / impact ticks never sit in front of the stamped word** (ruler QA-A 5).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 200-290 at 1440x2560 (x < 420, y 150-215 at 1080x1920): nothing
  readable or busy there: no roof edge, map line, pin, column capital, torch, sun, sign, slate, rail or SFX shape.
- **No hard lines from light shafts, flares, haze or shadow-catcher quads** (ruler QA-B 22): every glow has soft feathered edges.
- **No floating box sets in a void:** the garden continues to the horizon; BRAIN HQ and the booth are closed rooms filling every camera; the
  stoa looks out onto a terrace, cypresses, the ridge, the sea and the sky.
- **Mirrored / instanced meshes need correct materials** (columns, fluting, boards): no black or inside-out faces.
- **Clean meme in and out:** hard cut in at 873, hard cut out at 925. Two-drawing alternations only on frame PAIRS or longer, never a strobe.
- **THE LOOP is seamless: 1087 -> 0.** endAt(1088) == hookAt(0) in every value, the camera C8follow -> C1hook(TOTAL) == C1hook(0), blinks
  held open from 1066 (cast blinkAt), every idle gag on loopF with a period dividing **1088 = 2^6 * 17 (8, 16, 17, 32, 34, 68, 136, 272)**.
- **CUMULATIVE things only GROW:** the map lines (437-447), the second nose drawing (641-652), the "2 NOSES!" stamp, the scroll (786-798), the
  crumple, the "MAP" stamp, the torch once lit.
- **Captions off faces and hands** (ruler QA-B 23): off the inserts' hand + nose, the slate, the stopwatch, the pins, the placard.
- **The chest-glow / "BA-DUM!" lesson:** no off-list text (ruler QA-B 16). Effects are drawn shapes.
- No murky light: faces never grey, haze never milky over the upper frame. No near-lens fly-bys. No fx over eyes or mouths (the rubbing
  fingertips ON the nose tip are the one named exception). Every show condition is a closed frame range. No coplanar faces (labels >= 1-2 cm off
  their boards).

## Read first
- **Script / facts:** /home/user/twonose-short/SCRIPT.md.
- **Words:** /home/user/twonose-short/voice/words.json -> **words.ts** (generated by /home/user/lookmatch/twonose_base/genwords.py; 97 words).
  - Exports W (starts, s), WE (ends), WF (start frames), WEF (end frames). Keys ASCII-folded + lower-cased; repeats suffixed (`two2` ... `two6`,
    `your2` ... `your7`, `map2`, `map3`, `noses2`, `it2`, `it3`, `now2`, `and2`, `and3`, ...).
- **Timeline + contracts: src/videos/twonose/story.ts.** It holds the header, BEAT (every gag frame documented), SHOTS, CUTS, XFADE (none),
  LOOK_RAMPS, SUN_FROM, PROMPTS / PROMPT / TIMER / PHOTO / popAt, the state functions (frame ranges in their doc comments), the BODY + HAND
  CONTRACT, the contract points, palettes (TN_PAL + the compat palettes incl. RL_PAL), and CAMS + KICKS + dofAt. Key everything off these.
  NEVER hard-code seconds.
- **world.ts** (lead-owned): calls Sets, Body and Props `.update(id,t,f,cam)` and LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` and `fxAt()` cards. Card near-cull: cards closer than 0.6 m to the camera are dropped, EXCEPT keys starting "bean" (the inserts sit
  0.35-0.5 m from BEAN's hand: keep his keys "bean..."). No character card receives sun shadows. A key containing "|noshadow" casts none.
- **TwoNose.tsx** composes: the 3D layer, PhotoFrame (873-925), PromptCard, TimerCard, the two meme flashes (FLASHES 873 + 898), captions,
  watermark; grades: shot 6 = MEME_GRADE, shots 3 + 7 = HQ_GRADE, else gradeFor(light).
- **One timeline:** hookAt (1) -> crossAt (2) -> mapAt (3; 7 reads its end state) -> stoaAt (4) -> knowAt (5) -> memeAt (6) -> trustAt (7) ->
  endAt (8) -> frame 0.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER (boxes, labels, phFig figures, a standing BEAN) with a detailed BUILD header. Read
  your headers: they are part of this brief.
- **The first-pass cameras are rough.** Frame your work against the CONTRACT points, not the current framing. The cam pass fixes them.

## Places (separate world offsets; full layout in the story.ts contract block + sets_layout.ts GARDEND / HQD / STOAD / BOOTHD)

**GARDEN = HOME (0,0,0): THE BACK GARDEN** (shots 1, 2, 5, 8). The ruler garden. Floor GROUND_Y 0. BEAN faces +z; cameras sit at +z.
- **THE HOOK SPOT:** BEAN_L (0,0,0), the hedge at HEDGE_Z -2.6, the deckchair (DECK_L, optional dressing).
- **THE CROSS INSERT:** CROSS_L (-0.34, 1.22, 0.1) = his RIGHT palm centre while the fingers cross (raised BESIDE his head on the screen-left).
- **THE RUB:** NOSE_L (0, 1.25, 0.02) nominal; **cast exports noseAt(id, t, which)** = the drawn nose (0 = his own, 1 = the second nose: the clown
  nose in 1 + 8, the ghost nose in 2, the meme's second nose in 6). Everything keyed to the nose reads noseAt.
- The ruler's workbench (x +3) and fence (x -3.5) are out of every twonose camera.
- CAMERA SPACE z > 0.3 in front of BEAN_L stays EMPTY.

**HQ (1000,0,0): BRAIN HQ** (shots 3, 7). A closed map room: back wall HQ_BACK_Z -2.0, side walls +-HQ_HW 2.6, ceiling HQ_CEIL 3.6.
- **THE FINGER MAP:** MAP_L (-0.15, 1.95, -1.94), MAP_W 1.9 x MAP_H 2.3, the BACK of a RIGHT hand, fingers UP, thumb on the screen-LEFT (the same
  view as BEAN's insert hand). **The PINS: mapPt(PIN_A_UV [-0.2, 0.36]) on the INDEX's THUMB-SIDE edge near its tip, mapPt(PIN_B_UV [0.12,
  0.37]) on the MIDDLE's RING-SIDE edge near its tip** (pinsAt()). The NEVER label + dashed double arrow between them, above the fingertips.
- THE MAP-READER: MAPPER_L (0.78, 0, -0.95). THE STAMP DESK: DESK_L (1.05, 0, -0.35), top DESK_H 0.98; the REPORT / the TRUTH note at REPORT_L
  (REPORT_W 0.46 x REPORT_H 0.34). The pneumatic TUBE mouth TUBE_L (1.75, 2.0, -1.2).

**STOA (2000,0,0): THE STOA** (shot 4).
- The FRONT ROW of columns at STOA_COL_Z -1.4, x = STOA_COLS [-2.4, -1.2, 0, 1.2, 2.4], COL_H 3.3; the ridge + sun on STOA_SUN_BEARING 270 (-z),
  el STOA_EL0 5 -> STOA_EL1 -1.5 over the ramp.
- THE PHILOSOPHER: soles PHIL_L (0.5, 0, -0.05), seated on PHIL_SEAT_L (0.5, 0.45, -0.12). THE TORCH flame TORCH_L (-1.2, 1.95, -1.12).
  THE SCROLL: SCROLL_L (-0.42, 1.02, 0.28), SCROLL_W 0.62 x SCROLL_H 0.42.

**BOOTH (3000,0,0): THE PHOTO BOOTH** (shot 6). BEAN at BOOTH_BEAN_L; the backdrop at BOOTH_BACK_Z -0.7 (walls +-BOOTH_HW 1.0); the placard
PLACARD_L (0, 0.8, 0.12), PLACARD_W 0.5 x PLACARD_H 0.24.

**THE BODY + HAND CONTRACT (story.ts, metres):** the ruler BEAN unchanged (BEAN_H 1.56, head centre BEAN_HEAD_Y 1.28, R 0.22, SHOULDER_Y 1.02,
half-width 0.155, HIP_Y 0.55, UPPER_M 0.26, FOREARM_M 0.24, HAND_M 0.135, BEAN_SC 0.98) + **the finger-level hand: PALM_M 0.067, MID_M 0.068
(middle finger), FING_M 0.062 (index), FING_W 0.021; NOSE_D 0.085 (his nose ball), CLOWN_D 0.095 (the clip-on clown nose).**

## Shot table
| id | frames | look | place | cut in | camera (story CAMS, first pass) |
|---|---|---|---|---|---|
| 1 HOOK | 0-70 | gold | home | (THE LOOP) | C1hook STILL |
| 2 TRY | 70-423 | gold | home | HARD | **C2cross INSERT STILL 70-142** -> glide -> C2med STILL 160-188 -> glide -> **C2rub INSERT STILL 206-276** -> glide -> C2try STILL 294-423 |
| 3 MAP | 423-702 | hq | hq | HARD | C3hq STILL 423-491 -> glide -> **C3pins STILL 512-586** -> glide -> C3hq STILL 604-702 |
| 4 TURN | 702-828 | stoa -> torch (704-736) | stoa | HARD | **C4stoa STILL 702-731** (into the sun) -> glide -> C4phil STILL 749-828 |
| 5 KNOW IT | 828-873 | dusk | home | HARD | C5know STILL |
| 6 MEME | 873-925 | meme | booth | HARD (+ flashes 873, 898) | C6meme STILL (head >= 40 % of the frame height, both noses + the placard inside PHOTO.box) |
| 7 TRUST | 925-999 | hq | hq | HARD | C7trust STILL |
| 8 FOLLOW | 999-1088 | gold | home | HARD | C8follow STILL -> glide to C1hook 1058-1088 |

What happens in each shot (voice in quotes):
1. **HOOK** — "You have two noses. Try it."
   - JAZZ HANDS + TWO RED NOSES (his own + the clip-on clown nose on a black elastic), huge grin. A shimmy on "two" (13), the two noses BOING
     on "noses" (20-32).
   - "Try it": the LEFT hand snatches the clown nose off (40-46, HONK + elastic snap 45; it stays in his fist at his hip), the RIGHT hand POINTS
     at the lens (47-53, overshoot 51), held to the cut.
2. **TRY** — "Cross your middle finger over your pointer finger... close your eyes... and rub the tip of your nose with the gap between them.
   [PAUSE] Two noses. Right?"
   - **THE CROSS INSERT (70-142):** the hand rises in a "V" (70-80); the middle finger wiggles on "middle" (96-106, a highlight ring); on "over"
     it LIFTS + CROSSES IN FRONT of the index (112-128, overshoot 124), a "twist" SQUEAK at 126; held.
   - C2med (160-188): eyes shut on "close" (160-166), chin up, smug; the crossed hand up beside his head (screen-left, off his face).
   - **THE RUB INSERT (206-276):** the crossed hand rises to the nose (196-212), the fingertip GAP ON the nose tip; RUB from 212 (rubAt, RUB_P
     16: smooth); a dotted ring round the gap on "gap" (249-262).
   - **THE PAUSE (275-361) on C2try:** the slate "CROSS / + RUB" (278-357, upper band), the STOPWATCH beside his head (280-357, one lap 284-354,
     ding 354), he keeps rubbing, eyes shut, concentrating. CALM.
   - **"Two noses." (361):** a GHOST SECOND NOSE pops beside his real one (358-365, overshoot 362: translucent glowing pink, a dotted "feel"
     outline, x-ray scan lines); he JOLTS (eyes still shut; a tiny camera kick).
   - **"Right?" (391):** one eye cracks open (389-395), baffled; held to the cut.
3. **MAP** — "Your brain has a map of your fingers... and on that map, these two sides never touch the same thing. So it decides... there must be two."
   - The FINGER MAP powers on (437-447) on "map" 445; the map-reader taps the index (461) + middle (470).
   - C3pins: pin A (529-536) on "two", pin B (536-543) on "sides", **"NEVER" + the dashed double arrow (546-553)**; a marble rolls A -> B, falls
     short, rolls back (556-590).
   - C3hq: **both pins FLASH AT ONCE (596)**; the reader ponders (604-630), SHRUGS (628-644), DRAWS a second nose on the report (641-652),
     **STAMPS "2 NOSES!" (650-656, impact 655)**, smug.
4. **TURN** — "Now the weird part. Aristotle found this over two thousand years ago."
   - **THE SUNSET between the columns (704-736) + THE TORCH flaring (722-736)** on C4stoa.
   - C4phil: the philosopher crosses his fingers on his nose (742-750), rubs (750+), PUZZLED (758+); **the scroll unrolls "2,300 YEARS AGO"
     (786-798)**; a small shrug on "ago" (810-822).
5. **KNOW IT** — "And even now that you know..."
   - The "IT'S ONE NOSE" sign pops up in his LEFT hand (828-838, beside him, screen-right), the right hand still rubbing crossed; the smug
     KNOWING nod (852-868); his face drops into doubt (864-872).
6. **MEME** — "it still feels like two." (rule 4).
7. **TRUST** — "Your brain trusts its map more than the truth."
   - The "TRUTH" note pops out of the tube (928-936), caught (936-942), CRUMPLED (943-951), dropped on the desk (951-955); he PATS the map (955,
     961); **he STAMPS "MAP" right over the crumpled TRUTH note on "truth" (970-976, impact 975)**; smug, dusts his hands.
8. **FOLLOW** — "Follow for more weird body facts."
   - The FOLLOW sign pops up in his LEFT hand (999-1011) beside him; a clean thumbs-up (1009-1056).
   - THE LOOP: the sign STRAIGHT DOWN out of the frame bottom (1056-1066, hand on the pole); the clown nose from his pocket SNAPPED back on beside
     his nose (1060-1072, honk 1072); JAZZ HANDS (dip 1074, overshoot 1080, settle 1083) = frame 0.

## Beat list (frame per key word; story.ts BEAT / WF; word ends in WEF)
you 0 · two 13 · **noses 20** · try 47 · it 56 · **CUT 70** · **cross 82** · middle 96 · over 114 · pointer 125 · finger 135 · close 160 · eyes 174 ·
and 207 · **rub 213** · tip 222 · nose 235 · gap 249 · them 267 · [pause 275-361] · **two noses 361** · right 391 · **CUT 423 your** · brain 429 ·
**map 445** · fingers 461 · and 491 · map 508 · these 524 · two 532 · sides 538 · **never 548** · touch 557 · thing 575 · so 596 · decides 604 ·
there 640 · must 645 · **two 655** · **CUT 702 now** · weird 710 · part 718 · aristotle 750 · found 767 · two thousand 786 · years 802 · ago 809 ·
**CUT 828 and** · even 834 · now 841 · know 856 · **CUT 873 it** · still 877 · feels 884 · **two 898** · **CUT 925 your** · trusts 940 · map 955 ·
**truth 975** · **CUT 999 follow** · facts 1041 (ends 1055).

Caption word gaps (CAP_Y may change ONLY inside these): 36-47, 62-82, 149-160, 188-207, 275-361, 385-391, 403-423, 478-491, 519-524, 586-596,
626-640, 666-702, 731-750, 821-828, 868-873, 909-925, 988-999.

## Key reads (minimum sizes at phone size; check in the named cameras)
- **Frame 0 (C1hook):** BEAN 55-65 % of the frame height, centred, fully in frame (both hands >= 80 px from the edges); BOTH NOSES read as two
  separate red balls side by side; the elastic reads.
- **C2cross:** the hand >= 50 % of the frame width; the index + middle each clearly drawn (nails + knuckles); the crossing reads as "middle IN
  FRONT of index"; nothing else busy in frame.
- **C2rub:** fingertips + nose >= 50 % of the frame width; the gap on the nose tip reads; his shut eyes visible at the top.
- **C2try:** the slate caps >= 150 px of 2560 (PROMPT.box [250,385,1310,815]), off his head; the stopwatch inside TIMER.box [1010,880,1350,1220],
  off his face; the ghost nose >= the real nose's size, beside it, never over his eyes.
- **C3pins:** both pins + the two fingertips + "NEVER" (>= 6 %) in frame; the pins clearly on the two FAR edges of the pair.
- **C3hq:** the map + the reader + the report in frame; "2 NOSES!" >= 6 %.
- **C4stoa:** the sun disc between two columns + the ridge + the torch in ONE frame; the sun clear of the watermark corner.
- **C4phil:** the philosopher (face + crossed fingers on his nose) + the torch + the scroll ("2,300 YEARS AGO" >= 6 %) in frame.
- **C5know:** "IT'S ONE NOSE" >= 6 %, IN his hand, beside him; the crossed fingers on his nose read.
- **C6meme:** his head >= 40 % of the frame height; both noses + "1 NOSE?" (>= 6 %) inside PHOTO.box [90,300,1350,2150]; the siren glow reads.
- **C7trust:** "TRUTH" (>= 6 % before the crumple) + "MAP" (>= 6 %) readable; the reader + the map edge + the desk in frame.
- **C8follow:** the FOLLOW sign >= 6 %, IN his hand, beside him.

## Contract exports (code against these names; the lead merges)
- **story.ts:**
  - Basics: FPS, TOTAL (1088), MIX_SAMPLES (1740800), BEAT, FLASHES, SHOTS, CUTS, XFADE, LOOK_RAMPS, SUN_FROM, shotAt, layersAt, inHook, inGarden
    (= inRoom), inPlace; places HOME/GARDEN, HQ, STOA, BOOTH.
  - Helpers: keys, along3, polyLen3, beat2, pair, loopF, GLINT_P (34), glintPh, RUB_P (16), rubAt, smooth, glide, clamp01.
  - Overlays: PROMPTS, PROMPT, TIMER, PHOTO, popAt.
  - State: hookAt, crossAt, mapAt, stoaAt, knowAt, memeAt, trustAt, endAt.
  - **The body + hand contract:** BEAN_H, BEAN_HEAD_Y, BEAN_HEAD_R, SHOULDER_*, HIP_*, UPPER_M, FOREARM_M, HAND_M, PALM_M, MID_M, FING_M,
    FING_W, NOSE_D, CLOWN_D (+ compat SPAN_M, LEG_M, FOOT_M, ANKLE_Y, TIPTOE_DY, FIST_D, HEART_D, ARM_Y, CHEST_WIN_D).
  - Contract points as in the Places section; mapPt, pinsAt, beanSoles; TN_PAL (+ compat palettes incl. RL_PAL).
  - Camera: camAt, CAMS, RIDE (empty), PORTAL_SPANS (empty), dofAt.
- **sets.ts / sets_layout.ts (a):** Sets, GARDEND, HQD, STOAD, BOOTHD, worldSun, rigAt (+ duskAt, inWatermark, blocksSunset for sets_garden).
- **looks.ts (a):** the looks gold / hq / stoa / torch / dusk / meme; LookDef, LOOKS, sunTravel, sunKeyOf, DUSK_EL.
- **lightfx.ts (a):** LightFx, FK / fkAt (sunGlow, afterglow, motes, haze, fireflies, mapGlow, torch, lamps); lightfx_place: GardenFx, HqFx, StoaFx,
  BoothFx.
- **body.ts (b):** `mapBoardAt` -> {C, w, h, on, pinA {P, k}, pinB {P, k}, never, marble {P, on}, signal, show}, `reportAt` -> {P, w, h, draw, pen,
  stamp, hit, on}, `noteAt` -> {P, crumple, stamp, hit, on}, `tubeAt`, `Body`.
- **props.ts (b):** `scrollAt` -> {P, top, w, h, unroll, on}, `Props`.
- **ov_prompt.tsx (b):** PromptCard. **ov_timer.tsx (b):** TimerCard. **ov_photo.tsx (b):** PhotoFrame.
- **cast.ts (c):** castAt, Who ("bean" | "reader" | "phil"), BEAN_SC, beanAt, READER_SC, readerAt, PHIL_SC, philAt, headAt, mouthAt, **noseAt(id, t,
  which)**, handAt, headScr, signAt.
- **fx.ts (c):** fxAt.
- **Shared touch points** (both sides read story or the owner's export; never offset one locally):
  - The rubbing fingertip GAP ON noseAt(id, t, 0) (2: 212-423; 5: 828-873); the philosopher's on his own nose.
  - The ghost nose (fx) at noseAt(2, t, 1); the clown nose (cast) at noseAt(1 / 8, t, 1); the meme's second nose at noseAt(6, t, 1).
  - The pointer stick tip ON mapBoardAt().pinA.P / pinB.P / the tapped fingers; the marker tip ON reportAt().pen (641-652); the stamp face ON
    reportAt().P (650-656) / noteAt().P (970-976); the reader's hand ON noteAt().P while he holds it (936-951; body follows handAt(7, t, "R")).
  - The signs + the placard IN BEAN's hands; the FOLLOW sign IN his left hand.

## Looks (looks.ts; first pass in place)
| look | used by | what |
|---|---|---|
| `gold` | 1, 2, 8 | the ruler's golden-hour garden: a warm low sun (group "garden", bearing 235, el 9), long shadows, blue shade, a soft haze, sun disc ON |
| `hq` | 3, 7 | BRAIN HQ: a warm lamp key (group "hq"), the map's cyan glow (lightfx), blue-violet corners; HQ_GRADE |
| `stoa` | 4 (702-704) | the stoa's low golden sun straight out between the columns (group "stoa", bearing 270, el 5), long column shadows |
| `torch` | 4 (from 704-736) | the sun under the ridge (el -1.5): blue dusk, a warm horizon band, the TORCH's warm light as the new key |
| `dusk` | 5 | the garden after sunset: blue-violet, a warm afterglow, fireflies |
| `meme` | 6 | the booth: a flat frontal flash (group "booth"), a clean pale backdrop; MEME_GRADE |

Tune all six to RULE 3. Every garden shot shares shot 1's sun (SUN_FROM), so the loop agrees. `sunDisc` is true in gold / dusk / stoa / torch:
never toggle it mid-ramp (the ridge hides the disc).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/tn_<name>/videos/twonose/` (with videos/bridge and videos/common). The merge base
is /home/user/lookmatch/twonose_base.
- Edit ONLY your owned files. You may ADD files with your own prefixes.
- Do NOT edit story.ts, world.ts, TwoNose.tsx or words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from
  W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/twonose, src/videos/ruler, src/videos/nose or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | tn_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_garden** (inherited), **sets_hq**, **sets_stoa**, **sets_booth** (placeholders), sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_gdtex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_cut), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder)) |
| b INTERIOR / PROPS + THE OVERLAYS | tn_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art, body_glyph, body_swkit, body_rl), `props.ts`, `props_*.ts` (props_tex, props_draw, props_sw, props_eg, props_rl), **`ov_prompt.tsx`, `ov_timer.tsx`, `ov_photo.tsx`, `ov_*.tsx`** |
| c CAST + FX | tn_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_nb, cast_bsb, cast_kit, ... + your new **cast_tn_hand.ts**, cast_tn_*), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_cam, fx_rl_draw, fx_draw, fx_pop, ...) |
| lead | (src/videos/twonose) | `story.ts`, `world.ts`, `TwoNose.tsx`, `words.ts` (+ genwords.py) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox tn_sets)
Story state you read: stoaAt (sunset, flare, torch, flick), mapAt (mapOn), crossAt (the insert spans), LOOK_RAMPS, the contract points. sets_hq,
sets_stoa, sets_booth, lightfx and lightfx_place carry BUILD headers: follow them.
- **THE GARDEN (sets_garden.ts, inherited):** keep the ruler's lawn, hedge, far hill, trees, flower beds and sky. **Frame 0: a calm hedge + sky
  behind his head (move the far house / tree crowns off his head silhouette in C1hook + C8follow).** The INSERT backgrounds (C2cross looks at the
  hedge top + sky beyond his right shoulder; C2rub at his face) must be calm + SHARP. Shot 5 dusk: the afterglow band, fireflies. The workbench +
  fence spots: drop or keep as far dressing. Background gags (periods dividing 1088: 16, 17, 34, 68, 136): a butterfly loop, a bird hopping on the
  hedge, a sprinkler; never in the top-left.
- **BRAIN HQ (sets_hq.ts):** a closed, cosy map room (wood floor + rug, navy walls, a pink "brain-fold" plaster ceiling relief (cute, never
  anatomical), the brass-framed MAP PANEL (body draws the map on it), the slanted STAMP DESK, the brass pneumatic TUBE, filing cabinets, lamps).
- **THE STOA (sets_stoa.ts):** a golden colonnade (fluted Doric columns, architrave, roof edge, stone floor), outside a terrace, cypresses, olive
  bushes, a far RIDGE with an inked rim, the sea, the sky. **The sun disc between the two middle columns in C4stoa, OCCLUDED by the ridge as it
  sets (704-736).** The torch bracket; the philosopher's stone bench.
- **THE BOOTH (sets_booth.ts):** a plain pale-blue backdrop filling C6meme edge to edge; walls + curtain edge; NO height chart, NO text.
- **LIGHTFX** (all NOINK, transparent, depthWrite false, **soft feathered edges: no hard lines**): port ruler's GardenFx (sun glow, motes, haze,
  fireflies); HqFx (lamp pools, the map glow on mapOn, motes); StoaFx (the sun haze sinking with the disc, **THE FLARE 722-732**, the afterglow,
  **THE TORCH flame + glow pool flaring 722-736 and flickering on stoaAt.flick**, sparks); BoothFx (a soft vignette at most).
- Guards: never over a face, a hand in the inserts, a sign / label, the slate / stopwatch boxes, the pins, or the watermark corner.

### b. INTERIOR / PROPS + THE OVERLAYS: `body*.ts`, `props*.ts`, `ov_*.tsx` (sandbox tn_interior)
See the body.ts, props.ts, ov_prompt.tsx, ov_timer.tsx and ov_photo.tsx headers for every item. Musts:
- **THE FINGER MAP:** the back of a right hand, fingers up, thumb screen-left, cyan glowing map lines on navy, the index + middle brighter; powers
  on 437-447 (only grows); the tap ripples (461, 470); **THE PINS exactly on the INDEX's THUMB-SIDE edge and the MIDDLE's RING-SIDE edge near the
  tips (mapPt PIN_A_UV / PIN_B_UV)**; **"NEVER" >= 6 % + the dashed double arrow**; the marble; the simultaneous pin flash (596).
- **THE REPORT:** a face sketch with one nose; the second nose drawn stroke by stroke (641-652); **"2 NOSES!" stamp (655), >= 6 %, never covered
  by the puff.**
- **THE TRUTH NOTE:** "TRUTH" >= 6 %, out of the tube, caught, crumpled (still readable), dropped; **the "MAP" stamp slammed over it (975).**
- **THE SCROLL:** a stand + a scroll unrolling "2,300 YEARS AGO" (786-798, only grows; >= 6 %, sepia hand-lettering, the comma included).
- **THE OVERLAYS** (static SVG in the 1440 x 2560 viewBox; only the pop transform changes; spelled exactly):
  - ov_prompt: the chalk slate "CROSS" / "+ RUB" (278-357) + a drawn crossed-fingers-on-nose icon; caps >= 150 px.
  - ov_timer: a cartoon stopwatch (no numbers, no words) in TIMER.box, its hand sweeping one lap 284-354, a "ding" bump at 354.
  - ov_photo: the white passport-photo border round PHOTO.box, exactly 873-925 (a step with the cuts).

### c. CAST + FX: `cast*.ts`, `fx*.ts` (sandbox tn_cast)
See the cast.ts and fx.ts headers for every item. Expressions land 0-3 frames before their word. Musts:
- **THE HAND LAW (first): write cast_tn_hand.ts ONCE** (start from finger/cast_trick.ts): a palm + thumb + four separate 3-joint fingers with nails,
  back-of-hand + palm views, poses splay / point / V / CROSSED / grip / thumbs-up / fist blended per joint; used by BEAN (every shot), the
  philosopher and the map-reader. The ruler limb law applies on top (rlArm, both forearms always drawn, shortest-path blends, mixArmS).
- **BEAN** (the ruler BEAN: cast_rl_bean rlBean + rlHead; IDENTICAL in every shot):
  - **Frame 0: JAZZ HANDS + TWO NOSES (his own + the clip-on clown nose on a black elastic), BIG, CENTRED, FULLY IN FRAME;** the boing (20-32);
    the snatch (40-46) + the POINT (47-53, the index clearly extended, TOP layer).
  - **THE CROSS INSERT:** the hero hand (70-142) at full resolution: rise, V, middle wiggle, THE CROSS (112-128), held.
  - The eyes-shut smug medium (160-188); **THE RUB INSERT** (the gap ON noseAt, the rub on crossAt.rub); the pause rub; the JOLT (361); the PEEK (389-395).
  - KNOW IT: the "IT'S ONE NOSE" sign IN his left hand beside him + the crossed-finger rub + the knowing nod + the doubt.
  - **THE MEME** (memeAt): the deadpan passport photo, two big noses, the "1 NOSE?" placard in both hands, the blink, **the SIREN NOSES**, the brow.
  - **FOLLOW:** the sign IN his left hand, the thumbs-up, THE LOOP (sign down, the clown nose snapped back on, jazz hands = frame 0).
- **THE MAP-READER** (generic: navy cap, round glasses, waistcoat, brass pointer stick): taps, points at the pins, ponders, shrugs, draws, stamps;
  catches, crumples, pats, stamps "MAP", smug.
- **THE PHILOSOPHER** (generic: toga, curly beard, bald dome, sandals): seated, crosses his fingers on his nose, rubs, puzzled, a small shrug.
- **FX** (fx.ts header): the boing lines, the honk rings, point speed lines, the middle-finger highlight, the twist squeak lines, the rub arcs,
  the gap ring, **THE GHOST SECOND NOSE (358-423: must READ as a second nose)**, jolt lines, tap ripples, pin sparks, the simultaneous pin flash,
  the "?" squiggles, stamp puffs (beside the words, never over them), the tube puff, torch sparks, sparkles, the elastic snap at 1072.
  - Rules: nothing over faces (except the rub fingertips on the nose), nothing in the watermark corner. THE PAUSE is calm. From 1076 only what
    frame 0 has.

**cam (lead, second wave, not a build agent):** story.ts CAMS + KICKS, and TwoNose.tsx CAP_Y after the merge. It covers: frame 0, the two
INSERTS (>= 50 % width), C2try (slate + stopwatch + ghost nose), C3pins, the stoa sunset framing, C4phil, C5know, the meme inside the photo frame,
C7trust, the follow + THE LOOP glide.

## AUDIO (sound agent; audio = /home/user/twonose-short/audio/mix.wav, muxed by out/runtwonose.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/ruler-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py) into
  **/home/user/twonose-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs (no circus "Entry of the Gladiators", no
  police-siren recordings), no real brand jingles, OS or notification sounds, no real camera-shutter recordings.
- Retarget build.py to FPS 30, **TOTAL 1088, DUR 36.2667 s, N = 1740800 samples, 48 kHz stereo**, and assert
  `TOTAL * SR // FPS == N == 1740800`.
- Voice = ../voice/voice.wav (35.25 s, 48 kHz MONO, centred). Use voice.wav / words.json, **NOT the *_raw files**; the 2.0 s pause is already in
  it (after "them.", ~275-361). Words come from ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1740800 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1740800).

**Voice on top:**
- Duck music and sfx under every word (-6..-9 dB). Keep sfx short and punchy. No reverb on the narration.
- Never mask a key word: two noses, try it, cross, middle finger, pointer finger, close your eyes, rub, tip of your nose, gap, two noses, right,
  brain, map, fingers, never touch the same thing, decides, there must be two, now the weird part, Aristotle, two thousand years ago, even now that
  you know, still feels like two, trusts, map, truth, follow.

**Cuts and the loop:**
- **Cut everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 70, 423, 702, 828, 873, 925, 999, 1088]).**
- **THE LOOP:** the last 0.3 s must flow into frame 0's sound. Frame 0 has the golden garden ambience + the cheeky theme's pickup + a tiny
  "boing" tail (the noses). The loop tail's elastic SNAP + HONK (1072) and the jazz-hands "ta-da" sparkle swoosh (1074-1083) land straight into it.
  No hard tail, no fade to silence.

**THE CONCEPT FOR THE SOUND: A CHEEKY MAGIC TRICK.** Two motifs (own compositions):
1. **THE HONK:** the nose sound: a rubbery squeeze-horn "honk" (a pitched, slightly detuned square/saw blat with a fast pitch blip, plus a rubber
   squeak) for the clown nose, and a softer, airier "boop" for the felt / ghost nose. The meme's siren = TWO honk pitches alternating ("wee-woo"),
   synthesized, never a real siren.
2. **A sneaky, plucky "magic trick" theme** (pizzicato strings + a muted-trumpet-like synth lead + a light celesta, own melody, a tiptoe feel, low
   under the voice) in the garden. In BRAIN HQ it turns into a ticking "map room" groove (a soft clock tick, a warm electric hum, a little
   typewriter-ish rhythm). AT THE TURN it drops into a warm ancient colour: a plucked lyre-like harp + a soft flute-like pad (own, modal), crickets,
   the torch crackle. The theme returns, cheeky, for FOLLOW.

Sound worlds:
- **The golden garden:** sparse synthesized birdsong (seeded), a soft breeze, summer insects.
- **Brain HQ:** a cosy room tone, the map's hum, distant pneumatic "pfft"s, a clock tick.
- **The stoa:** an evening breeze, cicadas -> crickets after the sunset, the torch crackle, a far sea wash.
- **The booth:** a dead, close room; the flash whine.
- **KNOW IT (dusk garden):** crickets + a soft afterglow pad.

**THE PAUSE IS QUIET (275-361)** so the viewer can try it:
- No melody and no risers; only a soft ambience bed (~ -38 LUFS short-term) + the named gags:
- the slate "tok" (278), the stopwatch's soft "tik"s (every 8 frames 284-354), the lap "ding" (354), a faint skin-rub "fff" on each rub cycle
  (RUB_P 16, very soft).

**THE MEME (873-925) is DEADPAN and COMEDIC:**
- At the hard cut everything cuts dead: a camera **"ka-CHIK" shutter + a flash whine** (873), then near-silence (the booth room tone).
- The slow blink: a tiny dry "blink" tick (887).
- **On "two" (898): a second "ka-CHIK" + flash, then THE SIREN: honk-honk "wee-woo" alternating every 6 frames with the glowing noses (898-924),**
  dry, deadpan, not too loud under "two"; the eyebrow "bwip" (902-912).
- CUT DEAD at 925.

| frame | cue |
|---|---|
| 0-70 | the golden garden bed + the magic-trick theme low (already sounding at 0 for the loop); a jazz-hands "ta-da" sparkle shimmer (0-8); a shimmy rattle (13); **the double-BOING of the two noses (20-32)**; **the clown nose SNATCH: elastic "thwip" + HONK (45)**; the point "boop" pluck (50) |
| **70** | HARD CUT the cross insert: a soft "whff" as the hand rises (70-80); a little pizzicato "plink" on "middle" (96) + finger wiggle squeaks (96-106); **the cross: a stretchy "nnnyik" + the "twist" SQUEAK (126)** |
| 142-206 | the pull-back whoosh (142-160); the eyes-shut "blink" + a smug little harp gliss (162); the glide in (188-206) |
| 206-275 | the hand up to the nose "whff" (196-212); **the rub: soft rhythmic skin "fff-fff" on RUB_P (from 213)**; a tiny "pip" on the gap ring (249) |
| 275-361 | **THE PAUSE: QUIET.** The slate "tok" (278), stopwatch tiks (284-354), the "ding" (354), the faint rub; the slate "fwip" out (351) |
| **361** | **"Two noses": the GHOST NOSE "boop" (an airy, magical double-boop with a shimmer) + the JOLT "boing" (361)**; "Right?": a one-eye "squeak" open (390) |
| **423** | HARD CUT BRAIN HQ: room tone + the map-room groove; **the map POWERS ON (437-447): a rising electric hum + clunk**; stick taps "tok-tok" (461, 470) |
| 491-596 | the push whoosh (491-512); **pin pops "pok!" (532) "pok!" (538)**; **"NEVER": a firm low "dunk" + a red-buzzer-ish synth blip (548)**; the marble roll + a little "nope" bounce back (558-584) |
| **596-702** | **both pins FLASH: a "ding-DING" chord (596)**; the chin scratch (604-626); the shrug "hmm" bassoon-ish blip (628-644); marker squeaks (641-652); **the "2 NOSES!" STAMP: a chunky "THUNK" (655)**; a smug little trill (662) |
| **702** | HARD CUT THE STOA: a hush; cicadas; **THE SUNSET (704-736): a warm descending swell as the sun drops behind the ridge, a soft shimmer on the flare (722-732)**; **the TORCH: a "WHOOMP" ignition + crackle (722-736), crackling on**; crickets fade in; the lyre theme |
| 742-828 | the philosopher's finger rub "fff" (750+); a puzzled "hmm?" woodwind blip (760); **the scroll unroll "frrrrp" (786-798)**; the shrug blip (812) |
| **828** | HARD CUT KNOW IT: crickets + the afterglow pad; the sign pop "bloop" (828-838); the rub; the knowing nod "mm-hm" pluck (856); a doubtful slide down (864-872) |
| **873** | HARD CUT THE MEME: see above; CUT DEAD at 925 |
| **925** | HARD CUT BRAIN HQ: the groove back; **the tube "PFFT-thunk" (928)**, a catch "slap" (938); **paper CRUMPLE (943-951)**; desk drop "pap" (953); map pats "bum-bum" (955, 961); **the "MAP" STAMP: the loudest "THUNK" + a smug "ta-da" sting on "truth" (975)**; hand-dust "pat-pat" (982) |
| **999** | HARD CUT FOLLOW: the magic-trick theme's warm reprise; the FOLLOW sign "bloop" + sparkle (1001-1011); the thumbs-up "ting" (1010); THE LOOP: the sign "swoosh" down (1056-1066), the pocket rustle (1060), **the elastic SNAP + HONK (1072)**, the jazz-hands "ta-da" shimmer (1074-1083) = **frame 0's sound** (phase-continuous) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (70, 423, 702, 828, 873, 925, 999)
  and at the frame-pair / 6-frame alternations named in story.ts.
- **THE LOOP 1087 -> 0:** every module draws as a function of the global frame (hookAt / endAt / loopF). Frame 1087 + 1 == frame 0.
- **THE PAUSE (275-361) is CALM:** the camera holds (C2try from 294), and no new fx appear except those named (the slate, the stopwatch, the rub).
- **Camera clearance:** the camera is never inside geometry; only BEAN's "bean" cards may be within 0.6 m (the inserts).
- **Hands meet their things exactly** (see the shared touch points). Cast and body / props BOTH read story; never offset one locally.
- **Props and effects stay sane:** nothing crosses BEAN's face (except the rub fingertips ON the nose); held signs are drawn IN the hand; no limb is
  cut by a canvas edge; no floating parts: **forearms continuous from the sleeves in every shot.**
- **Characters fully in frame on the key words (arms present):** BEAN + both noses on "noses"; the point on "try it"; the hand on "cross" / "over";
  the rub on "rub"; the ghost nose on "two noses"; the map on "map"; the pins + NEVER on "never"; the stamp on "two" (655); the sun + ridge on
  "weird part"; the philosopher on "Aristotle"; the scroll on "years"; the sign on "know"; the meme on "feels" / "two"; the MAP stamp on "truth";
  BEAN + FOLLOW on "follow".
- **No sun-shadow seams on faces.** No hard lightfx edge anywhere. No haze over a character or a label.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- No z-fighting. Transparent effects go on NOINK. Deterministic: pure functions of (id, t); seeded randomness only.
- No bounding-sphere culling on big or animated meshes (frustumCulled = false).
- **Performance:** merge static geometry; INSTANCE repeats (columns, fluting, grass tufts, flowers, motes, fireflies) with correct materials on
  mirrored instances; textures <= 2048; canvases redraw only when their content changes.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.tn.json 2>&1 | grep "sandboxes/tn_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/tn_<name>/index.tsx COMP=TwoNoseShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/twonose/<name>/x_ <frames> 0.4`
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"445":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting. Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 13, 24, 44, 48, 53, 69
  - try: 70, 76, 84, 100, 116, 122, 128, 142, 150, 165, 195, 206, 213, 240, 252, 280, 300, 330, 356, 362, 370, 392, 422
  - map: 423, 440, 446, 461, 500, 512, 533, 540, 550, 570, 596, 610, 636, 648, 655, 680, 701
  - turn: 702, 712, 720, 726, 732, 740, 750, 770, 790, 800, 827
  - know: 828, 836, 856, 870, 872
  - meme: 873, 880, 888, 898, 904, 912, 924
  - trust: 925, 932, 940, 948, 956, 962, 972, 975, 990, 998
  - follow: 999, 1007, 1011, 1030, 1056, 1062, 1068, 1072, 1078, 1083, 1087 (vs 0)
- **Budget** ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact positions or
  contracts you changed or added.
