# "Blind Spot" (the hole in your vision + the brain's paint-over): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, 32.0 s (TOTAL **960 frames @ 30 fps** = `BLIND_FRAMES`; voice 30.79 s, last word
"facts." 906-921 + a ~1.3 s loop tail), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Puppet Fingers" (src/videos/finger, brief /home/user/lookmatch/FINGER_BRIEF.md). **READ THE QA:
/home/user/lookmatch/FINGER_QA_A.md + FINGER_QA_B.md: every finding there is a mistake you must not repeat** (the "Lessons" list below
is the short version). Same post chain, look/light system, captions, watermark, BEAN, and the kits (already copied in from finger's
FINAL versions: sets_kit / sets_tex / sets_btex / sets_wtex / sets_ftex / sets_dzkit / sets_dztex / sets_paint / sets_mat / sets_ph /
lightfx_kit / cast_kit / cast_bean / cast_hb / cast_yawn / cast_body / cast_folk / cast_officer / cast_editor / **cast_nb** (BEAN: POSES
stand / you / invite / coverA / coverB / shrug / two / up / thumb / stretch / search / clench; nbBody, nbFront, nbHead, headDefaultsNB) /
**cast_p3** (REAL 3D hands projected onto cards) / **cast_crew** + cast_ptr (the TEAL + ORANGE crew beans) / cast_fgb / cast_wt / fx_draw /
fx_pop / fx_cards / fx_nose / fx_port / fx_cam / fx_wt / fx_nc / body_kit / body_mat / body_tex / body_art / props_tex / props_draw).
Copy in (READ-ONLY sources) whatever else fits, under your own file prefixes:
- **deja** sets_street.ts (the storybook street + a STRIPED AWNING: the model for THE STREET); **floaters** sets_eye.ts + body_eye.ts
  (the retina wall + optic disc: the model for THE SENSOR STADIUM); **nose** sets_hq.ts (the vision department film room); **door**
  sets_edit.ts (a projector + beam); **finger** everything else (lightfx_place, body_*, cast.ts, fx_wt dFollowBig).

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with black
ink lines. Family-friendly (the eye inside is a cosy SENSOR STADIUM full of little dish-holding beans: no real anatomy cutaways, no gore;
THE HOLE is a cartoon ink blot, never scary). Every character GENERIC. **No real people, no likenesses, no real logos / brands / product
names / platform UI / film posters** (a generic street, a generic cinema; the FOLLOW sign is a generic pink rounded pill with a drawn
"+"). ZERO glitches (renders unattended). **Backgrounds SHARP, not blurry.** Watermark + captions on (common/Watermark.tsx,
common/Captions.tsx, wired in Blind.tsx; CAP_Y per frame range; **CAP_WORDS snaps the words that start on a hard cut to switch exactly
on the cut frame AND trims the hang of the word before EVERY boundary (a cut or a CAP_Y switch)**: cuts 346, 368, 534, 570, 866).
**Emoji are DRAWN, never typed.** The director standard (/home/user/templates/director_standard.txt) applies: scroll-stopping frame 0,
escalation, payoff, a SEAMLESS LOOP, anticipation / impact / follow-through on every action, secondary animation, background gags. Its
OVERRIDE wins: the watermark, the captions and the "Follow for more weird body facts" ending STAY.

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange, PERSONAL, CHECKABLE fact ("There's a hole in your vision... right now."). **THE TEST (the viral
   read: shot 3, 126-345)**: the viewer closes their LEFT eye, stares at the CROSS and brings the phone closer: THE DOT VANISHES in
   their own vision. Climbing to ONE twist: the brain paints over the gap, "so part of what you're looking at right now... is fake."
   Facts: /home/user/blind-short/SCRIPT.md (the optic disc: no rods / cones where the nerve leaves; filling-in). Say "cable", "sensor",
   "paints over": never "broken", never "disease".
2. CAMERA: few cuts. Travel, LAND, then the key word on a still camera. Glides (**>= 18 frames, eased, the subject in frame on EVERY
   frame: no whips**) + 5 HARD CUTS (**346** THE PEAK, the first frame after "gone."; **368** "blind spot" inside the eye; **534** THE TURN
   "Now"; **570** "You've" the screen; **866** "Follow") + 3 SEAMLESS changes (**84** the hook glides onto the close-up; **669** the screen
   glides to the painter; **773** the painter glides to the full screen) + THE TEST CARD slide (110-126, a screen-space overlay) + THE LOOP
   (959 flows into 0).
3. LIGHT: low sun, long shadows, blue shade, haze. The street in the LOW GOLDEN SUN (down the street ahead-left of the POV, long
   shadows toward the camera, blue shade on the house fronts, warm haze) -> the eye (the sun pours through THE PUPIL window high behind
   the cameras: a golden shaft through the jelly onto the stadium, blue-violet depths) -> the cinema (warm sconces, red velvet) ->
   **THE TURN "Now the weird part" (534, HARD CUT, a STILL frame): the PROJECTIONIST throws THE BIG SWITCH (536-540): CLACK (540), the
   sconces DIE (540-548), THE PROJECTOR bangs on (frame-pair flicker 540-544): a cool blue-white beam from the booth through the haze,
   the screen glowing, the house deep blue; LOOK_RAMPS house -> proj 540-552. Cause (switch + projector) and effect (beam + screen) in ONE
   frame.** -> HARD CUT the street again (10: exactly the hook's light, for the loop).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **HARD CUT in at 346 (the first frame after "gone." ends 345.96):
   BEAN close-up in the street (head >= 40 % of the frame height), his LEFT eye (screen-right) SQUEEZED SHUT, his RIGHT eye (screen-left)
   BULGING HUGE (a pop on the cut, a second BOING at 357), JAW DROPPED to his chest, BOTH HANDS ON HIS CHEEKS, a tiny head tremble (frame
   pairs), sweat. His head OUTLINE intact. Held to the HARD CUT OUT at 368 (never fades). Clean exit, no double exposure.** Generic
   cartoon shock: no likeness of any poster / character.

## Lessons from the finger QA (binding)
- **Captions off faces + key reads; no previous word on a cut frame; the caption Y changes ONLY in word gaps.** CAP_WORDS (Blind.tsx)
  snaps the cut words + trims the hang before every boundary; CAP_Y switches at 80, 126, 346, 368, 392, 458, 534, 566, 570, 664, 768,
  866, all in word gaps (verified: no word on screen across a switch; "gone." leaves exactly at 346, "blind" / "Now" / "You've" /
  "Follow" switch on their cut frame). **If the cam pass moves a CAP_Y switch it must stay inside a gap** (words.ts gaps, frames: 41-54, 70-84,
  115-129, 158-163, 216-238, 263-324, 346-355, 387-397, 453-462, 522-534, 561-570, 621-630, 658-669, 721-728, 763-773, 829-834, 854-866). During
  THE TEST the captions sit on the card's BOTTOM backdrop band (y 0.9), never on the card.
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays CLEAR** of anything readable on EVERY frame: the BLIND SPOT
  sign, NO SENSORS, CHUNK!, CLACK!, SLAP!, the FOLLOW sign, the test card hints (the card's top backdrop band holds the watermark).
- **Everything readable / every bubble / every character fully INSIDE the frame on every frame it is on**, held >= 10 frames, **text
  >= 6 % of the frame height** when it is spoken (BLIND SPOT, NO SENSORS, FOLLOW). Pad every card that reaches / points / waves.
- **Characters fully in frame, FEET ON THE GROUND**: BEAN on the pavement (soles beanAt), the fixer on the ledge (FIXER_L), the sensor
  beans on their tiers, the crew in their seats, the projectionist on the booth floor, the painter on his scaffold deck.
- **No flat single-colour portal / wipe frames** (the test card is NOT a portal: it is a printed CARD with a dark backdrop band top +
  bottom; it slides in, eased, overshoot 24 px; no flat-colour frame anywhere).
- **The key action READS at phone size**: the finger IN the hole (C1pov), the point at the viewer, the pirate SLAP over the LEFT eye
  (C2front: big, the hand flat over his screen-right eye), THE DOT (95 px dot / 110 px cross at 2560: sizes fixed), the meme face, the
  plug + THE KICK side-on (C5plug), the bare patch in the stadium (C5wall), the switch throw side-on (C6turn), the dropper on the stripes,
  the brush strokes over the hole (C8paint), the sticker PEEL (C9full: the corner lifts >= 4 % of the frame width).
- **Clean meme exits**: hard cut in at 346, hard cut out at 368: no fade, no double exposure; two-drawing alternations only (tremble,
  sweat) on frame PAIRS, never a strobe.
- **No early gag reveal**: the painter's hand only on the slide changes in 7 (597-606, 627-634), his face only from 664; the peel only
  from 830; the floating patch in 10 only after the hard cut 866; the NO SENSORS sign from 482.
- **A visible cause for every light change**: the low sun (street), THE PUPIL window (eye), the sconces + THE SWITCH + THE PROJECTOR
  (cinema), all in frame at the change.
- **Haze / glow never washes characters out, tints faces orange, or lays a seam across a face**: guard a cylinder round every character.
- No near-lens fly-bys; no fx over eyes / mouths; every show condition a closed frame range; no coplanar faces (signs >= 1-2 cm off
  their boards).

## THE TEST CARD (the heart of the video: shot 3; OWNER: agent b, `ov_testcard.tsx`; spec = story `TC`, `TC_HINTS`, `tcAt`)
A screen-space SVG overlay (viewBox 0 0 1440 2560 = final-output px) drawn by Blind.tsx OVER the 3D. Slides up 110-126 (keys: below the
frame at 110, 24 px overshoot at 122, settled 126), then **PIXEL-IDENTICAL on every frame 126-345** (no drift, breathing, grain, light
change, animated hint, shadow wobble: nothing). Gone on the hard cut at 346.
- A calm dark BACKDROP band top (y < 330: the watermark sits on it) + bottom (y > 2130: the captions sit on it), `backdrop` / `backdropDk`.
- THE CARD: y 330-2130, a UNIFORM, evenly lit warm off-white `paper` (#f7f0e1), edge to edge horizontally (its rounded corners off-
  screen). No gradient, no texture, no vignette within `clear` (350 px) of the dot.
- **A bold black CROSS** centred (170, 1050): arm length 110 px, stroke 22 px. **A SOLID black DOT** centred (1270, 1050), diameter 95 px.
  1100 px apart (~5.3 cm on a phone: the dot vanishes at ~20 cm, LEFT eye closed, RIGHT eye on the cross). `ink` #14101a.
- **NOTHING within 350 px of the dot** except plain card. Hints far away, spelled right, static: "LEFT EYE CLOSED" + a DRAWN closed-eye
  icon (box 300,440-1140,600), "STARE HERE" under the cross (40,1150-560,1290), "MOVE YOUR PHONE CLOSER" + a drawn phone + double arrow
  (120,1830-1100,1990), a small static drawing of BEAN with his hand over his LEFT eye (60,1420-440,1800).
- **The dot is NEVER removed, faded, moved or blurred by us**: the viewer's own brain makes it vanish. No "it's gone" animation.
- Under the card 126-345 the base layer renders shot 4 frozen at 346 (story `layersAt`: hidden, keeps the WebGL canvas warm: no cold-
  tab lighting on the cut at 346). Nothing in the 3D may try to show during 126-345.

## Read first
- Script/facts: /home/user/blind-short/SCRIPT.md; words: /home/user/blind-short/voice/words.json (-> **words.ts**, generated: W = word
  starts (s), WE = ends, WF = start frames, WEF = end frames; keys ASCII-folded + lower-cased: `theres`, `thats`, `youve`, `its`;
  repeats get suffixes: your..your7, a2, in2, the..the4, theres2, its/its2, right2, now/now2/now3, hole2, it2, and..and4, part2, at2,
  weird2).
- Timeline + contracts: **src/videos/blind/story.ts** (header; BEAT (every gag frame documented); SHOTS; LOOK_RAMPS; SUN_FROM; TC /
  TC_HINTS / tcAt / layersAt; the state functions with their frame ranges in the doc comments; contract points; geometry (screenPt,
  SCREEN_HOLE, strokeUV, painterSoles, pokeTip, SAMPLE_UV, PATCH_UVH, PEEL_UV); palettes (BS_PAL); CAMS). Key everything off these.
  NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws `castAt()`
  cards + `fxAt()` cards. Composition = Blind.tsx (layersAt; TestCard over the layers; the meme grade + flash in shot 4). Card near-cull:
  cards closer than 0.6 m to the camera are dropped EXCEPT keys starting "bean" (the POV finger is "beanPOV"). A card with `yaw`
  undefined faces the camera. No character card receives sun shadows; a cast card key containing "|noshadow" casts none.
- **One timeline per run of seamless shots**: the hook 1-2 (`inHook`, seamless at 84); the screen 7-9 (`inScreen`, seamless at 669 +
  773). Check the pairs 83/84, 668/669, 772/773. **THE LOOP: frame 959 -> frame 0**: endAt at 960 == hookAt at 0 (camera C1pov, the hand
  on the rim, the hole, the light, every periodic background gag: periods must divide 960).
- Placeholders: every owned module is a LEAD PLACEHOLDER (boxes, labels, phFig figures) with a detailed BUILD header listing every item:
  read your headers, they are part of this brief.
- **The first-pass cameras are rough** (C1pov at frame 0 sits in BEAN's head: his body card is hidden while pov > 0.5): frame your work
  against the CONTRACT points, not the current framing; the cam pass fixes them.
- Fast typecheck: `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.bs.json 2>&1 | grep -v TS6133 | grep "bs_<name>"`
  (the full-project tsc can OOM: never run it).

## Places (separate world offsets; full layout in the story.ts contract block + sets_layout.ts STREETD / EYED / CND)
| place | offset | what |
|---|---|---|
| STREET | (0,0,0) | **A SUNNY STORYBOOK STREET** (shots 1-4, 10). Pavement PAVE_Y 0, the street runs along -z between house fronts at x +-STREET_HW 4. BEAN's soles BEAN_L (0,0,0), his eye BEAN_EYE_L (0,1.36,0) (the POV camera). **THE HOLE** floats at HOLE_L (0.1,1.33,-0.72), radius HOLE_R 0.15, face toward +z: a ragged inked black blot with a slow jelly wobble (body). THE SHOP with THE STRIPED AWNING (red / cream) on the right, AWNING_L (3,2.6,-5) (the painter copies these stripes). The low sun down the street ahead-left. Calm wall behind BEAN for the meme + follow (cameras at +x). |
| EYE | (1000,0,0) | **INSIDE THE EYE: THE SENSOR STADIUM** (shot 5). The retina = a big concave stadium wall facing +z near RET_Z -6, tiers of tiny SENSOR BEANS (rods slim violet, cones red / green / blue, each holding up a little DISH) from TIER_Y0 0.6 in steps TIER_DY 0.42. **THE PATCH**: a round BARE disc (OPTIC_L (1.6,2.5,-5.9), PATCH_R 1.15: NO sensor bean inside) with **THE PLUG** at its centre (PLUG_L (1.6,2.4,-5.85), sticking out PLUG_OUT 0.45; the CABLE = the optic nerve, thick braided pink-cream, running out through the wall; the sensors' little wires run into the plug). **"BLIND SPOT" sign** with bulbs above the plug (BSSIGN_L (1.6,3.25,-5.78), 1.5 x 0.42). The service LEDGE LEDGE_Y 1.45; the FIXER stands at FIXER_L (1.05,1.45,-5.55). THE PUPIL window high behind the cameras (PUPIL_L (-2.5,6,6)): the light source. Jelly haze. |
| CINEMA | (2000,0,0) | **THE BRAIN CINEMA** (shots 6-9). Hall x +-CN_HW 5, ceiling CN_H 7.5, back wall CN_BACK 6. **THE SCREEN**: VERTICAL 9:16, centre SCREEN_C (0,3.4,-7.4), SCREEN_W 3.0 x SCREEN_H 5.333, a gilded frame + red curtains; its picture is a canvas in screen UV (screenPt(u,v,dz): u left->right, v TOP->bottom). THE HOLE in the picture at HOLE_UV [.56,.44], radius HOLE_UVR .09 (width units). Front row seats ROW1_Z -2.2, the crew at CREW_X [-.55,.55]. THE BOOTH in the back wall (floor BOOTH_Y 3.6): THE PROJECTOR lens PROJ_L (-1.2,4.55,5.5), the projectionist PROJECTIONIST_L (-2.05,3.6,5.55), THE BIG SWITCH pivot SWITCH_L (-2.7,4.45,5.35) (switchGrip). THE PAINTER's rolling scaffold: deck PAINT_DECK_Y 2.35 at PAINT_Z -6.85 (painterSoles). |

## Shot table
| shot | frames | place | look | cut in | beats |
|---|---|---|---|---|---|
| 1 HOOK | 0-84 | street | street | start / THE LOOP | **frame 0 = the scroll-stopper**: BEAN's POV down the sunny street, a ragged black HOLE floating in mid-view, his finger touching its rim (jelly wobble); "a HOLE" (12): the fingertip pokes INTO it (10-16) and vanishes, pulls out with a plop (18-22); the hand drops out (24-32); the camera ORBITS out of his head to his side (30-54: his body enters through the frame edge, never the lens); "RIGHT NOW": he turns to the lens (50-58) and POINTS AT THE VIEWER (56-63, held to 76) |
| 2 CLOSE | 84-126 | street | street | seamless 84 | the glide in to BEAN facing the lens (74-94); "close your LEFT EYE": the LEFT hand rises (90-97), **the PIRATE SLAP** over his LEFT eye (99: impact, cheek squash, SLAP!), a cheeky one-eyed grin + head bob (101-112); **THE TEST CARD slides up over it 110-126** |
| 3 TEST | 126-346 | (overlay) | - | card locked 126 | **THE TEST CARD, PIXEL-STILL**: "Stare at the cross (143)... bring your phone closer (200). Watch the dot (251). It's gone (332)." |
| 4 PEAK | 346-368 | street | meme | **HARD 346** + flash | THE MEME (rule 4); "That's your..." (355-366); the 2nd BOING at 357; out on the hard cut |
| 5 EYE | 368-534 | eye | eye | **HARD 368** | C5spot still on THE PATCH: the BLIND SPOT sign's bulbs light (368-372) on "blind spot"; the glide to THE PLUG (392-414): loose, jiggling + sparking (400-427); the FIXER winds up (427-432) and KICKS it home on "plugs" (433: CHUNK!, cable wobble, dusts his hands 440-452); the glide back to C5wall (456-474): the whole stadium + the bare patch; on "not" the fixer SHRUGS (475-485) + holds up NO SENSORS (482-492); the nearest sensor beans peek into the patch (490-505) |
| 6 TURN | 534-570 | cinema | house -> proj 540-552 | **HARD 534** | a STILL low frame up at the booth: the projectionist grabs THE BIG SWITCH (534-536), throws it (536-540: CLACK!), sconces die, THE PROJECTOR bangs on (frame pairs 540-544), the beam, the crew turn to the screen (546-556) |
| 7 LIFE | 570-669 | cinema | proj | **HARD 570** | C7screen: the vertical screen shows BEAN's VIEW through his life (slides: baby, kid, today); on each slide change THE HOLE shows for a blink and the PAINTER's hand + brush darts in and slaps a patch on it (597-606, 627-634 faster); the crew munch popcorn, oblivious, nod on "never seen it" |
| 8 PAINTER | 669-773 | cinema | proj | seamless 669 | the glide to C8paint (662-682): the raw STREET slide (the hole open); THE PAINTER rolls in on his scaffold (664-680); the EYEDROPPER sucks up the AWNING STRIPES (686-697) + the SKY (699-710), squirts + mixes on his palette (708-726); "PAINTS OVER the GAP": 4 brush strokes across the hole (734-760, the stripes + sky continue perfectly), a drip flicked away (752-757), the flourish + chef's kiss (760-771) |
| 9 TWIST | 773-866 | cinema | proj | seamless 773 | the painter rolls out (773-790); the camera centres until **THE SCREEN FILLS THE FRAME (800) = YOUR VIEW** (like frame 0, the hole painted over); "is FAKE": the patch's corner PEELS like a sticker (830-842: black under it); the painter leans in from the right edge (842-846), FREEZES, caught (846-856), smooths it back (850-858), a sheepish grin, out (860-866) |
| 10 FOLLOW + LOOP | 866-960 | street | street | **HARD 866** | BEAN holds up the FOLLOW sign (866-878: dip, up, bounce, held); behind him a neat square PATCH floats where the hole was (background gag); wink (912-922); THE LOOP: he tucks the sign away (930-938), turns back to the street (934-944), the patch peels + falls (936-952: THE HOLE is back), the camera orbits back into his head (936-960), his hand rises to the rim (948-960) = frame 0 |

## Beat list (frame per key word; story.ts W / WF / BEAT; word ends in WEF)
There's 0 | hole 12 | vision 28 | right 54 | now 61 | Close 84 | left 98 | eye 105 | Stare 129 | cross 143 | closer 200 | dot 251 |
It's 324 | gone 332 (ends 345.96) | That's 355 | your 363 | blind 368 (snapped from 367.6) | spot 376 | It's 397 | cable 423 | plugs 433 |
in 443 | and 462 | not 475 | light 494 | sensor 502 | there 512 | Now 534 | weird 542 | part 550 | You've 570 (snapped) | hole 589 |
life 610 | never 637 | seen 644 | it 652 | Your 669 | brain 675 | copies 684 | around 705 | paints 734 | gap 752 | So 773 |
looking 798 | right 810 | now 816 | is 834 | fake 841 | Follow 866 | facts 906 (ends 921).

## Key reads (>= sizes at phone size; check in the named cameras)
the HOLE + the finger on its rim (C1pov, frame 0: the hole >= 25 % of the frame width, its ragged ink edge crisp, the street SHARP
behind); the fingertip VANISHING into the hole (12); BEAN's point at the lens (C1side -> turn); **the pirate SLAP** (C2front: the hand
covering his screen-right eye, SLAP! beside his head, off his face); **THE TEST CARD** (sizes fixed by TC); the meme head >= 40 % + both
hands (C4meme); **"BLIND SPOT" >= 6 %** (C5spot); the plug + THE KICK side-on (C5plug); the bare patch among thousands of dishes +
**"NO SENSORS" >= 6 %** (C5wall); the switch + projector + beam in ONE frame (C6turn); the life slides + the patch slap (C7screen); the
dropper filling with stripes / sky + the 4 strokes (C8paint); **the PEEL + the caught painter** (C9full); **"FOLLOW" >= 6 %** + the
floating patch (C10follow).

## Contract exports (code against these names; the lead merges)
- story.ts (lead): `TOTAL` (960), `MIX_SAMPLES` (1536000), `FPS`, `BEAT`, `FLASHES` ([346]), `SHOTS`, `shotAt`, `shotStart`, `XFADE` ({}),
  `LOOK_RAMPS` ([house -> proj 540-552 cinema]), `SUN_FROM` ({2:1, 3:1, 4:1, 10:1, 7:6, 8:6, 9:6}), `Look` ("street" | "meme" | "eye" |
  "house" | "proj"), `Place` ("street" | "eye" | "cinema"), `STREET`, `EYE`, `CINEMA`, `inHook`, `inScreen`, `inCinema`, `inStreet`,
  `inEye`, `keys`, `beat2`, `pair`, `smooth`, `glide`, `clamp01`, `along3`, `polyLen3`; overlay: `TC`, `TC_HINTS`, `tcAt(f)`, `layersAt(f)`;
  state: `hookAt` (pov, poke, dip, handDown, wob, wph, turn, point, look, slapUp, slap, squash, grin, bob), `memeAt` (meme, squeeze, bulge,
  jaw, cheeks, shake, sweat), `eyeAt` (sign, loose, jig, windUp, kick, home, cableWob, dust, shrug, sign2, peek, dph), `cinemaAt` (grab,
  sw, house, proj, crewTurn, slide 0-4, slideK, holeK, paint, drip, peel, munch), `painterAt` (hand, roll, dropper, suck, sample, mix,
  brush, stroke, flick, flourish, lean, caught, smooth, grin), `endAt` (sign, wink, tuck, turnBack, patchPeel, patchFall, reach, pov);
  geometry: `screenPt(u, v, dz)`, `SCREEN_HOLE`, `HOLE_UVR_V`, `SAMPLE_UV`, `PATCH_UVH`, `PEEL_UV`, `strokeUV(id, t)`, `painterSoles(id,
  t)`, `pokeTip(id, t)`; every contract point in "Places"; palettes `BS_PAL` (+ `EYE_PAL`, `BF_PAL`, `WT_PAL`, `NC_PAL` compat); `CAMS`,
  `RIDE`, `PORTAL_SPANS` ([]), `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `STREETD`, `EYED`, `CND`, `worldSun`, `rigAt`, `class Sets` (sets_street `StreetShell`, sets_eye
  `EyeShell`, sets_cinema `CinemaShell`); looks.ts `LookDef`, `LOOKS` (all 5), `SunKey` ("street" | "eye" | "house" | "proj"),
  `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK` (sun, motes, haze, pupil, sconce, beam, spill), `fkAt`, `class
  LightFx` (lightfx_place `StreetFx`, `EyeFx`, `CinemaFx`).
- body.ts (b): `HOLE_AT`, `holeAt(id, t)` ({c, r, wob, on}), `HERO_SENSORS` (3 soles), `PLUG_AT`, `plugAt(id, t)` ({face, prong, out}),
  `PROJ_AT`, `projLens(id, t)` ({c, on}), `SWITCH_AT`, `SWITCH_LEN`, `switchGrip(id, t)`, `SCREEN_AT`, `screenHoleAt(id, t)` ({c, open,
  peel}), `class Body`.
- props.ts (b): `PATCH_HS`, `patchSt(id, t)` ({c, hs, peel, fall, on}: the floating patch of 10), `BSSIGN_AT`, `bsSignAt(id, t)`,
  `scaffoldAt(id, t)`, `class Props`. **ov_testcard.tsx (b): `TestCard({f})`**.
- cast.ts (c): `castAt(id, t, cam, light)`, `Who` ("bean" | "fixer" | "sensor" | "projectionist" | "crew" | "painter"), `BEAN_SC` (0.95),
  `CREW_SC` (0.8), `beanAt(id, t)` (soles), `headAt(id, t, who?, i?)`, `mouthAt(id, t)`, `handAt(id, t)`, `FIXER_AT`, `PROJECTIONIST_AT`,
  `crewSeatAt(i)`, `brushTipAt(id, t)`.
- fx.ts (c): `fxAt(id, t, cam): FxPlace[]`.

## Looks (looks.ts; first pass in place)
street (the low golden sun down the street, bearing 250 / 10 deg: long shadows toward the camera, blue shade on the house fronts, warm
haze down the street, a clear sky gradient + painted clouds) -> meme (the same street, punchier + saturated; cards near-neutral; Blind.tsx
MEME_GRADE) -> eye (the pupil's golden shaft, bearing 120 / 28: long shadows of the sensor beans + dishes on the tiers, blue-violet depths,
jelly haze) -> house (warm sconces, red velvet, a dim blue ceiling) -> **proj (THE TURN 540-552: the sconces out, a cool blue-white key
from the booth toward the screen, the house deep blue with a cool fill so every face reads, haze in the beam; the screen + beam the
brightest things)** -> street (10 = EXACTLY the hook's look for the loop). SUN GROUPS (SUN_BEARING / SUN_EL): street 250 / 10, eye 120 /
28, house 200 / 14, proj 90 / 12.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/bs_<name>/videos/blind/` (already created; merge base =
/home/user/lookmatch/blind_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit story.ts / world.ts
/ Blind.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W / WF / WE / BEAT and tell the
lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code against the names; the lead merges.
Do NOT touch src/videos/blind (the lead's base), src/videos/finger or any other short (copy what you reuse INTO your sandbox under your
own prefix), or any other sandbox. **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | bs_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_street / sets_eye / sets_cinema (placeholders), sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_dzkit, sets_dztex, sets_paint, sets_mat), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS + THE TEST CARD | bs_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art), `props.ts`, `props_*.ts` (props_tex, props_draw), **`ov_testcard.tsx`, `ov_*.tsx`** |
| c CAST + FX | bs_cast | `cast.ts`, `cast_*.ts` (cast_nb, cast_p3, cast_crew, cast_ptr, cast_fgb, cast_bean, cast_hb, cast_kit, cast_yawn, cast_body, cast_folk, cast_officer, cast_editor, cast_wt), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_cam, fx_wt, fx_nc) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox bs_sets)
Story state you read: cinemaAt (house, proj), eyeAt (sign), LOOK_RAMPS, body projLens / SCREEN_AT / holeAt. sets_street.ts, sets_eye.ts,
sets_cinema.ts carry BUILD headers: follow them.
- **THE STREET (sets_street.ts; STREETD)**: a sunny storybook street (deja's technique): cobbles + pavement, pastel house fronts with
  windows + flower boxes, lamp posts + bollards (their long shadows toward the camera), THE SHOP with the big RED / CREAM STRIPED AWNING
  on the right (AWNING_L: bold stripes that read in the POV + on the cinema slide), bunting, a distant crossroads. **Frame 0 must STOP
  THE SCROLL**: the street a clean, deep, sharp vanishing perspective round the hole. A calm wall behind BEAN for C2front / C4meme /
  C10follow. **Background gags** (periodic, periods dividing 960 so the loop is seamless): a cat on a windowsill, a pigeon pecking,
  laundry on a line, a shop sign swinging. **THE LOOP rule: nothing in the street may differ between frame 959+1 and frame 0.**
- **THE SENSOR STADIUM (sets_eye.ts; EYED)**: the concave retina wall (warm pink-peach plaster with soft vessel-line murals, cute, never
  anatomical), the tiers (ledges every TIER_DY) of thousands of tiny sensor beans holding up dishes (INSTANCED, each its own dish wobble
  phase eyeAt.dph), **THE PATCH bare** (a round smooth disc, no beans, no dishes, its rim a clean ring), the service ledge at LEDGE_Y,
  the pupil window high behind (the light source; a round bright opening with an iris-coloured rim if it ever shows), jelly haze.
- **THE BRAIN CINEMA (sets_cinema.ts; CND)**: red velvet walls + seats, gilded sconces (on -> dying 540-548), a dim blue painted ceiling
  with tiny stars, THE SCREEN FRAME (vertical 9:16 gilded frame + red curtains; the PICTURE is body's), the booth window in the back wall
  with THE PROJECTOR's port, a carpeted aisle. **In C9full nothing of the set crosses the picture.**
- **LOOKS (looks.ts)**: tune all 5 per RULE 3.
- **LIGHTFX (lightfx.ts + lightfx_place.ts StreetFx / EyeFx / CinemaFx, all NOINK, transparent, depthWrite false)**: the street's warm
  haze down the street + sun motes (periodic over 960), long-shadow-friendly; **the PUPIL SHAFT** (eye: a golden shaft through the jelly
  onto the stadium, motes); the sconces' warm glows (house); **THE PROJECTOR BEAM** (from projLens toward the screen, haze + dust motes
  in it, banging on with cinemaAt.proj on frame pairs, then steady) + the screen's cool spill on the crew + the front rows. **Guards:
  never over THE HOLE (street), never over the screen picture in C9full, never over a face.**

### b. INTERIOR / PROPS + THE TEST CARD: `body*.ts`, `props*.ts`, `ov_*.tsx` (sandbox bs_interior)
Story state: hookAt (wob, wph, dip), endAt (patchPeel, patchFall), eyeAt (loose, jig, home, cableWob, sign), cinemaAt (sw, proj, slide,
slideK, holeK, paint, drip, peel), painterAt (roll), screenPt / strokeUV / SAMPLE_UV / PATCH_UVH / PEEL_UV, BS_PAL. See the body.ts +
props.ts + ov_testcard.tsx headers for every item. Musts:
- **THE TEST CARD (ov_testcard.tsx)**: the spec above, exactly. Draw it ONCE as a static SVG; only the slide-in transform changes.
- **THE HOLE** (street: holeAt): a ragged, inked, glossy-black cartoon blot (a slow jelly wobble, impacts on the poke + plop), the
  fingertip HIDDEN inside it during the dip (draw it over the finger: a NOINK depth trick or a mask). On in 1-2 + 10 (after the patch
  falls). It must look like a hole IN THE VIEW (no shading that reads as a ball).
- **THE PLUG + CABLE** (eye: plugAt): a round socket plate, a fat plug head with grip ribs, the braided cable out through the wall, the
  sensors' little wires; loose (jiggling on frame pairs + sparks) 400-432, slammed HOME 433 (CHUNK), the cable's damped wobble.
- **THE PROJECTOR + THE BIG SWITCH** (cinema): a chunky retro projector (two reels, a lens with a glow on cinemaAt.proj) in the booth
  port; the switch = a big knife-switch lever on a plate, pivot SWITCH_AT, length SWITCH_LEN, its grip EXACTLY at switchGrip(id, t).
- **THE SCREEN PICTURE** (cinema: a crisp canvas on the screen in screen UV): slide 1-3 = BEAN's VIEW through his life (baby: a cot +
  mobile; kid: a playground; today: a desk + window), each with THE HOLE at HOLE_UV for a blink (holeK) then the painter's slapped patch;
  slide 4 = THE STREET POV (the awning stripes right of the hole, the sky above) with the hole open, then the PAINT covering EXACTLY
  what strokeUV has passed (the stripes + sky continuing seamlessly), drips (drip); THE PEEL (peel: the top-right corner PEEL_UV curls
  like a sticker showing black under it, smoothed back). A projector shutter tick on slideK.
- **PROPS**: the floating PATCH of 10 (patchSt: a neat painted square over HOLE_AT, peels + flutters down 936-952), the BLIND SPOT sign
  (bulbs lighting 368-372), the painter's rolling SCAFFOLD (scaffoldAt), popcorn tubs in the crew seats, street dressing (benches,
  planters, a bike).

### c. CAST + FX: `cast*.ts`, `fx*.ts` (sandbox bs_cast)
See the cast.ts + fx.ts headers for every item. Expressions land 0-3 frames before their word. Musts:
- **BEAN** (cast_nb: striped tee + cap, IDENTICAL in every shot): **THE POV ARM + HAND** (cast_p3: a perspective-correct 3D arm entering
  from the lower right, index tip EXACTLY at pokeTip; card key "beanPOV"); the orbit out (his body enters through the frame edge only),
  the turn + POINT AT THE VIEWER (POSES.you); **the PIRATE SLAP** (LEFT hand over his LEFT eye, squash, grin, bob); **THE MEME** (rule 4);
  FOLLOW (the sign IN his hands), the wink, THE LOOP (tuck, turn back, the hand to the rim).
- **THE FIXER** (a maintenance bean: the scratch, eyes on the plug, the WIND-UP + KICK + hop + dusting, the SHRUG + the NO SENSORS sign).
  **THE HERO SENSOR BEANS** (3, the peek). **THE PROJECTIONIST** (hand ON switchGrip from 534, the throw, the nod). **THE CREW** (seated,
  popcorn, chatting -> turn to the screen, munching, the convinced nod). **THE PAINTER** (cream smock, navy beret, palette: the hand
  darts, roll in, THE EYEDROPPER (fills with stripes / sky), mix, THE BRUSH (tip EXACTLY on screenPt(strokeUV)), flick, flourish +
  chef's kiss, roll out, lean in, CAUGHT, smooth, sheepish grin). His head + arm in C9full in front of the picture, >= 0.6 m from the lens.
- **FX** (fx.ts header): the hole's wobble rings, PLOP!, SLAP!, the meme speed lines + sweat + BOING ring, the sign glow, plug sparks,
  CHUNK!, "?", CLACK!, paint splats, SLURP lines, drips, the chef's-kiss sparkle, the peel glint, the caught sweat drop, the wink
  sparkle, the patch flutter. Nothing over faces, nothing in the watermark corner, no fx 952-959 (the loop converges on frame 0).

**cam (lead, second wave, not a build agent):** story.ts CAMS + RIDE + Blind.tsx CAP_Y after the merge: frame 0 (the scroll-stopper),
the hook ORBIT 30-54 (a true arc round HOLE_L: BEAN's head leaves / enters through the frame edge), the slap close-up, the meme, the eye
glides, the turn still, the screen glides, C9full exact, the follow + THE LOOP orbit 936-960 (the reverse of the hook's).

## AUDIO (sound agent; audio = /home/user/blind-short/audio/mix.wav, muxed by out/runblind.sh with -shortest)
Copy the synth pipeline from **/home/user/finger-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis only, no
samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand jingles / notification sounds / film
fanfares) into /home/user/blind-short/audio/, retarget build.py (FPS 30, **TOTAL 960, DUR 32.0 s, N = 1536000 samples, 48 kHz stereo**,
assert `TOTAL * SR // FPS == N == 1536000`; voice = ../voice/voice.wav (30.79 s = 1478052 samples, 48 kHz MONO: centre), words
../voice/words.json (keys "w", "s", "e")), and write **mix.wav: exactly 1536000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+
stems: stem_voice, stem_music, stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and wave (frames ==
1536000). The voice sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a key word (hole in
your vision, right now, close your left eye, stare at the cross, phone closer, watch the dot, it's gone, blind spot, cable plugs in,
not a single light sensor, now the weird part, your whole life, never seen it, copies, paints over the gap, is fake, follow). No reverb
on the narration. **Cut everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 346, 368, 534, 570, 866, 960]); 84, 669, 773 are
seamless (no gate); the card slide 110-126 is a whoosh, not a cut. THE LOOP: the last 0.3 s must flow into frame 0's sound (end on the
hook tune's pickup / the hole's wobble "bloop", no hard tail; no fade to silence).**

**THE CONCEPT FOR THE SOUND: A CINEMA + AN OPTICIAN'S TEST.** Two motifs: (1) THE HOLE: a soft, rubbery, slightly hollow "bwomp / jelly
wobble" (own synthesis: a pitch-dropping sine + a low formant) for the hole, the dip, the plop, reused for the peel and the patch fall;
(2) a playful old-cinema organ / celesta theme (a cheeky bouncing tune, own composition) that becomes a projector-whirr waltz in the
cinema. Sound world: the street = soft birds, distant bicycle bell (generic synthesised), light breeze; the eye = a warm, wet, muffled
room tone with a faint chorus of tiny "beep" dish pings (the sensors); the cinema = a velvet hush, the projector's whirr + film clatter
from 540, popcorn crunches.
**UNDER THE TEST (128-345) the music is MINIMAL AND CALM: one soft held pad (a warm, slowly breathing chord, very low in the mix) + a
gentle, regular clock-like TICK (quiet, every 15 frames); nothing that draws the eye or startles; no swells, no risers, no sfx at all
except the tick; let the voice + the viewer's own experiment carry it. "It's gone." (324-346) lands over the same calm bed: no sting
before the cut.**
**The PEAK must be LOUD and COMEDIC**: at the hard cut 346 everything cuts dead: a huge cartoon "BOING" + a slide-whistle DOWN (the jaw
drop) + an orchestra hit + a cymbal on 346; a second smaller BOING on 357 (the eye's 2nd bulge); a trembling "brrr" under the head shake
(frame pairs); CUT DEAD at 368.

| frame | cue |
|---|---|
| 0-28 | the sunny street: birds; the HOLE's jelly wobble "bwomp" on frame 0 (the loop's landing); the cheeky cinema-organ hook tune starts (light, under the voice); a squishy "squelch" as the fingertip pokes IN (10-16) + a rubbery "PLOP" out (18-22) |
| 28-84 | the orbit out: a soft whoosh (30-54); the turn + POINT at the viewer: a playful "you!" boing-pluck (58) |
| 84-126 | the pirate SLAP: a tiny wind-up rise (90-97) + a cartoon "SLAP!" (99) + a cheeky pirate "arr" squeezebox chord (101-108); **THE CARD slide: a smooth paper "whoosh-thup" (110-126, the thup on the settle at 122-126)** |
| 126-346 | **THE TEST: the calm pad + the gentle tick ONLY** (see the concept); the music bed sits ~ -30 LUFS short-term under the voice |
| **346** | HARD CUT THE PEAK (see the concept): BOING + slide-whistle down + hit + cymbal; the 2nd BOING (357); LOUDEST moment; CUT DEAD at 368 |
| **368** | HARD CUT the eye: the wet room tone + the sensors' tiny dish pings; the BLIND SPOT sign's bulbs "tink-tink-tink" lighting (368-372); a curious, sparse celesta motif |
| 392-456 | the glide to the plug (a soft whoosh); the loose plug: an electrical crackle + little spark "tsk"s on the jiggle pairs (400-432); the WIND-UP (427-432: a cartoon rising "wheee") + **the KICK "CHUNK!" (433)** + a cable "wubwubwub" wobble (433-445) + a hand-dusting "pat-pat" (440-452) |
| 456-534 | the glide back to the wall (whoosh); the fixer's SHRUG: a deadpan two-note "meh" bassoon (475-485); the NO SENSORS sign: a cardboard "flap" (482); the sensors peeking: a few curious "beep?" pings (490-505) |
| **534** | HARD CUT THE TURN: a velvet hush; the switch grab (534), the throw: a big mechanical "KA-CLACK" (540) + the sconces dying (a falling "fwoom", 540-548) + THE PROJECTOR banging on (a heavy "THUNK" + the whirr + film clatter starting, 540-544 on the flicker pairs); a dramatic low organ chord under "now the weird part" (542-560) |
| **570** | HARD CUT the screen: the projector waltz (soft, whirr + clatter underneath), popcorn crunches (munch); each slide change a projector "ka-chik" (597, 627) + the hole "bwomp" blink + a quick paint "SPLAT" as the painter's hand slaps the patch on (599-603, 628-631); a gentle "hmm, never noticed" nod chord (644-658) |
| 669-773 | the painter: the scaffold's rolling squeak (664-680); the EYEDROPPER: two bulb squeezes + "SLURP"s (686-697 stripes, 699-710 sky); squirt + mixing squelches (708-726); **the 4 BRUSH STROKES: wet "fwish" swipes (734-760)**; the drip flick "plip" (752-757); the chef's-kiss "mwah" (a synth kiss, generic) + a sparkle "ting" (760-771) |
| 773-866 | the painter rolls out (squeak); the push to the full screen: the music thins to a held suspense note under "so part of what you're looking at right now" (773-830); **THE PEEL: a sticky sticker-peel "skrrrrtch" (830-842)** + the hole's "bwomp" under it; the CAUGHT freeze: everything stops for a beat (846) + a nervous "gulp" (848) + a rubbing "squeak-squeak" smooth (850-858) + a sheepish two-note slide (857-864) |
| **866** | HARD CUT the street: the hook tune's warm reprise; the FOLLOW sign up: a "bloop" + sparkle (866-878); the wink "ting" (914); THE LOOP: the patch peels + flutters down (936-952: a peel "skrtch" + a paper flutter), a soft reverse-whoosh (936-960: the orbit back into his head), the tune lands on its pickup into frame 0's "bwomp" (948-960) |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in. Steps ONLY at: the hard cuts (346, 368, 534, 570, 866) and the
  frame-pair alternations named in story.ts.
- **Seamless boundaries 84, 669, 773 + THE LOOP 959 -> 0**: every module draws as a function of the global frame (inHook / inScreen);
  nothing may change between frames 83/84, 668/669, 772/773 except continuous motion; frame 959 + 1 == frame 0.
- **THE TEST 126-345 is pixel-still**: the overlay covers everything; nothing under it may show; nothing on it may change.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards are the lead's exception; in the
  POV the camera is in his head: his body card is hidden). Nothing in the STREETD / EYED / CND camera spaces (sets_layout).
- **Hands meet their things exactly**: BEAN's fingertip = pokeTip, the fixer's foot = plugAt().face on the kick, the projectionist's
  hand = switchGrip, the dropper tip = screenPt(SAMPLE_UV.*), the brush tip = screenPt(strokeUV), the smoothing palm = PEEL_UV (cast and
  body BOTH read story: never offset one locally).
- **Props, effects sane**: nothing crosses a face; held props drawn IN the hand; no limb cut by a canvas edge; no floating parts.
- **Characters fully in frame on the key words (arms present)**: BEAN + the hole on "hole"; BEAN pointing on "right now"; BEAN + the
  slap on "left eye"; the meme head + hands on "that's your"; the sign on "blind spot"; the plug + fixer on "plugs"; the patch + NO
  SENSORS on "not a single light sensor"; the switch + projector on "now the weird part"; the screen + crew on "whole life"; the dropper
  on "copies"; the brush on "paints over the gap"; the full screen + peel on "fake"; BEAN + FOLLOW on "follow".
- **No sun-shadow seams on faces**; no hard lightfx glow edge across a face; no haze over a character.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting. Transparent effects go on NOINK. Deterministic: pure functions of (id, t); seeded randomness only.
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, INSTANCE repeats (the sensor crowd, cobbles, seats, motes), textures <= 2048; canvases redraw only
  when their content changes (the screen picture by slide + paint + peel key, signs).
- Typecheck: `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.bs.json 2>&1 | grep "sandboxes/bs_<name>" | grep -v TS6133`
  (never the full-project tsc: it can OOM).
- Stills (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/bs_<name>/index.tsx COMP=BlindShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/blind/<name>/x_ <frames> 0.4`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"400":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
  shot's place) or body_kit DEBUG_CAMS (world coordinates: EYE is x +1000, CINEMA x +2000), but turn it OFF before reporting. Delete
  scratch stills you no longer need.
- Check frames: hook 0, 6, 12, 16, 22, 30, 42, 54, 61, 70, 83/84 | close 90, 99, 104, 110, 118, 125 | test 126, 200, 345 | peak 346, 350,
  357, 367 | eye 368, 376, 392, 405, 420, 430, 433, 440, 456, 474, 480, 490, 505, 533 | turn 534, 538, 540, 542, 546, 552, 569 | life 570,
  589, 597, 600, 610, 627, 630, 644, 662, 668/669 | painter 675, 684, 692, 705, 715, 734, 745, 752, 760, 768, 772/773 | twist 785, 800,
  816, 830, 838, 842, 846, 852, 858, 865 | follow 866, 872, 878, 906, 916, 930, 938, 944, 950, 955, 959 (vs 0).
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
