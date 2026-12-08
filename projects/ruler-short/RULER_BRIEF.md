# "Human Ruler" (your body is a ruler: foot = forearm, arm span = height, fist = heart): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, 30.83 s (TOTAL **925 frames @ 30 fps** = `RULER_FRAMES`; voice 29.82 s, the last word
"facts." ends at frame 891, then a ~1 s loop tail), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Own Grey" (src/videos/eigengrau, brief /home/user/lookmatch/EIGEN_BRIEF.md). **READ THE EIGENGRAU QA:
/home/user/lookmatch/EIGEN_QA_A.md + EIGEN_QA_B.md and the "Lessons" below. Every finding there is a mistake you must not repeat.**

It shares eigengrau's post chain, look/light system, captions (+ the `strong` halo), watermark, BEAN and kits. These were copied in from
eigengrau's FINAL versions. They are story-free kits: read them, and extend them under your own prefix.
- Sets / light kits: sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_ph, sets_cut, lightfx_kit.
- Body / props kits: body_kit, body_mat, body_tex, body_art, body_glyph, body_swkit, props_tex, props_draw, props_sw, props_eg.
- Cast kits: cast_kit, cast_bean, **cast_nb**, **cast_bsb** (yaw turn, followSign), cast_hmb, cast_hmini, cast_hmx, cast_hb, cast_eg, etc.
  - cast_p3 (3D arms) is still in the folder. **Do NOT use it for BEAN** (see THE LIMB LAW).
- Fx kits: fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_cam, fx_wt, fx_nc, fx_eg.

**Copy in** whatever else fits from these READ-ONLY sources, under your own prefix (`*_rl*.ts`):
- **eigengrau** FINAL: cast.ts (the follow sign, palms, the peek pose), lightfx_place.ts (shaft guards), body_egcrowd.ts (instancing),
  sets_home.ts (window + sun beyond), fx.ts.
- **floaters / eigengrau**: the portal faces (a painted ring on both sides; the out face drawn EXACTLY on the card).

House style: flat bean-head characters (Canvas2D cards with ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink
lines. Family-friendly.
- Inside the chest is a cosy cartoon HEART ROOM, never real anatomy.
- The heart is a CUTE red cartoon heart character with a little face.
- The "before you were born" beat stays light and tasteful: a TINY cartoon heart in a pink bubble with a "3 WEEKS" tag. No embryo, no womb, no medical imagery.

**Every character is GENERIC.**
- **THE ARTIST** is a generic old bean with a beret, paint-smeared smock, round spectacles and a small moustache.
  - He is NOT Leonardo: no long beard, no Renaissance cap or robe.
  - His sketch is BEAN in a simple circle-and-square pose, drawn in OUR style. It is NOT a copy of the Vitruvian drawing: no
    four-arm/four-leg overlay, no mirror writing, no anatomy hatching.
- **No real people, likenesses, logos, brands, product names or platform UI.**
  - The tape measure is a generic yellow tape (no brand).
  - The crate, deckchair and shoe are plain.
  - The FOLLOW sign is a generic pink pill with a drawn "+".

Production rules:
- ZERO glitches (it renders unattended).
- **Backgrounds SHARP, not blurry.**
- **Emoji are DRAWN, never typed.**

On-screen text, spelled exactly:
**FOOT**, **= FOREARM?**, **MATCH**, **ARMS**, **OUT WIDE!**, **1 cm**, **500 YEARS**, **MAKE**, **A FIST!**, **=**, **BEATS**, **3 WEEKS**, **FOLLOW**.
- The height chart's numbers are 0-200 cm ticks with no words. No other text.

Watermark + captions are ON (common/Watermark.tsx and common/Captions.tsx, wired in Ruler.tsx):
- CAP_Y sets the caption height per frame range. CAP_WORDS snaps any word starting within 1.5 frames of a boundary onto that boundary.
- `CAP_ISSUES` must stay empty (it is now).
- Cuts: **67, 272, 593, 794, 839**. One extra CAP_Y switch at **733** (the portal, in the 730-736 gap). `capStrong` (the dark halo) runs 0-839.

**The director standard (/home/user/templates/director_standard.txt) applies:**
- A scroll-stopping frame 0 (no intro), a 2-8 s build-up, an 8-20 s escalation, a final payoff, and a SEAMLESS LOOP (924 flows into 0).
- Perfect character consistency.
- Anticipation, impact and follow-through on every action.
- Deliberate comic pauses with no jitter.
- Show, don't explain: BACKGROUND GAGS and secondary animation everywhere.
- SFX on every impact; music never over the voice.
- No black frames, freezes or accidental cuts.
- All text spelled right and readable.

Its **OVERRIDE wins: the watermark, the captions and the "Follow for more weird body facts" ending STAY.**

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** line one is a strange, PERSONAL, CHECKABLE fact: "Your body is a ruler. Try it." The viewer TRIES IT three times:
   - foot = forearm (pause 148-193)
   - arm span = height (pause 320-365)
   - make a fist (pause 650-685)
   - ONE twist: your fist is about the size of your HEART, squeezing nonstop since before you were born (the heart starts ~3 weeks in).
   - Facts: /home/user/ruler-short/SCRIPT.md.
2. **CAMERA:** few cuts. Travel, LAND, then the key word on a still camera:
   - **"Same length" 201, "height" 438, "heart" 719, "born" 819** all land on STILL cameras.
   - Glides are **>= 18 frames, eased, with the subject in frame on EVERY frame: no whips.**
   - 5 HARD CUTS:
     - **67** "Put" (THE WORKBENCH)
     - **272** "Now stretch" (THE FENCE)
     - **593** "Now the weird part" (THE TURN)
     - **794** "since" (THE PEAK)
     - **839** "Follow"
   - **THE PORTAL (724-760):** the push into BEAN's chest PEEK WINDOW (story CHEST_WIN_L, drawn on his card) dissolves (736-748) into the
     HEART ROOM's brass PORTHOLE (PORT_L) at the SAME screen spot + size, then flies through it (RIDE5 760-774).
     - **Never a flat single-colour portal frame:** both faces are painted brass rings with rivets + the warm red interior + the heart.
   - THE LOOP: 924 flows into 0.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - THE BACK GARDEN AT GOLDEN HOUR: a low warm sun over a far round HILL (SUN_BEARING 235°, el 9°), long lawn shadows, blue shade, a soft haze.
   - **THE TURN "Now the weird part" (593, HARD CUT, the STILL camera C4turn looking INTO the sun):**
     - The sun disc sits just above the hill behind BEAN's screen-left shoulder.
     - **THE SUN SINKS BEHIND THE HILL** (595-625), with a last golden flare as it ducks under the ridge (615-623).
     - LOOK_RAMPS gold → dusk runs 595-625. The garden goes blue-violet dusk, and BEAN's CHEST starts to GLOW warm red under his tee
       (610-630, ba-dum from 612).
     - **Cause (the sun + the hill in frame) and effect (dusk, the glow) in ONE frame.** The hill OCCLUDES the disc: it never just fades
       or pops.
   - THE HEART ROOM: warm red, cosy, lit by the heart's own glow, with blue shade in the arches.
   - THE PEAK: the dusk garden with a punchy grade.
   - FOLLOW = exactly the hook's golden light, for the loop.
4. **FACES:** one feeling per line. THE MEME appears ONLY at the peak.
   - **HARD CUT in at 794 ("since"):** BEAN close-up at dusk, the peek window glowing on his chest.
     - He stares at his raised FIST (794-803), then down at his CHEST (803-812).
     - A THOUGHT BUBBLE puffs up BESIDE his head (804-812): a TINY ba-dumming heart + a "3 WEEKS" tag.
   - **On "born" (819) comes THE SOAP-OPERA SWOON (816-838):**
     - lip wobble, eyelids fluttering (frame PAIRS only)
     - the back of his fist to his forehead, the other hand on his heart
     - he swoons backwards into the DECKCHAIR (822-834, **lands 832** with a bounce + a camera kick)
     - tiny drawn hearts orbit his head
     - one decaying flash on 819
   - **New:** no earlier short used a swoon. Do NOT reuse eigengrau's head lid / black hole, swallow's sunglasses, onion's tear fountains,
     or blind's hands-on-cheeks.
   - **HARD CUT OUT at 839, gone by 838 (never fades, no double exposure).**

## Lessons from the eigengrau + earlier QA (binding)
- **BEAN'S ARMS: ONE DESIGN EVERYWHERE (THE LIMB LAW, cast.ts header).**
  - One arm renderer for BEAN in every shot: same sleeve, same skin, same ink weight, same hand drawing, same lengths
    (UPPER_M 0.26, FOREARM_M 0.24, HAND_M 0.135).
  - Both forearms are ALWAYS drawn: **continuous from the sleeve to the hand, never a missing forearm, never a floating hand.**
  - No mix of 2D and 3D arms (no cast_p3).
  - Poses are solved by 2-bone IK onto story's contract points.
- **FRAME 0 HOOK:** BEAN BIG (**55-65 % of the frame height**), **CENTRED, FULLY IN FRAME**.
  - >= 80 px clear of every edge at 1440 wide, including his raised fingertip and kicked toe.
  - MID-GAG: the STAR POSE with the yellow ruler bands along his raised arm + kicked leg, a huge proud grin.
  - A calm hedge + sky behind his head.
  - Check frame 0 at 0.4 scale before reporting.
- **Speech / thought bubbles are CLAMPED INSIDE the frame** (>= 60 px margin) on every frame they show, held >= 10 frames. Tails go to the mouth.
- **Signs + labels >= 6 % of the frame height and NEVER blocked** (by a hand, prop, card, caption or fx): MATCH, 1 cm, 500 YEARS, BEATS,
  3 WEEKS and FOLLOW.
- **Props never cross faces:** the tape, the sign, the fist and the easel.
- Never two signs stacked. **Feet on the ground** (except the hook's kicked leg and the tiptoe).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 200-290 at 1440x2560 (x < 420, y 150-215 at 1080x1920).
  - Nothing readable or busy there: no shed roof edge, fence top, chart numbers, easel, sun, odometer, bubble, sign, slate or SFX word.
- **No hard lines from light shafts, flares or haze:** every glow, flare and haze has soft feathered edges and never a visible quad edge or
  a band across a face.
- **No floating dollhouse sets in a void:** the garden continues to the horizon (lawn, far hedges, the hill, the sky), and the heart room is
  a closed room (walls, arches, floor and ceiling fill every camera's view).
- **Mirrored / instanced meshes need correct materials:** check normals + side (DoubleSide or flipped winding) on mirrored instances
  (fence planks, rib arches, pipes, chart ticks). No black or inside-out faces.
- **Captions off faces and hands:** off the slate, fist, peek window, the MATCH tag, the bubble and the sign.
- **No flat single-colour portal frames** (see rule 2).
- **Clean meme in and out:** hard cut in at 794, hard cut out at 839, no double exposure. Two-drawing alternations only on frame PAIRS, never a strobe.
- **THE LOOP is seamless: 924 → 0.** endAt(925) == hookAt(0) in every value, and the camera C7follow → C1hook(TOTAL) == C1hook(0).
- **CUMULATIVE things only GROW, never flicker back:**
  - the tape square (once closed at 440, it stays to 593)
  - the artist's sketch
  - the "500 YEARS" ribbon
  - the odometer count
  - the dusk after 625
- **A WINK closes ONE eye only.**
- **THE FOLLOW GESTURE IS CLEAN:**
  - The sign pops up from LOW in ONE hand (839-851), held still beside him (screen-right).
  - It goes STRAIGHT DOWN out of the frame bottom with the hand on the pole (893-903): no toss, no swing.
  - The tape case flicks to his hip (903-907), then the star pose + the bands unspool (907-921) = frame 0.
- No murky light: faces are never grey, and haze is never milky over the upper frame. No near-lens fly-bys. No fx over eyes or mouths.
  Every show condition is a closed frame range. No coplanar faces (labels sit >= 1-2 cm off their cards).

## Read first
- **Script / facts:** /home/user/ruler-short/SCRIPT.md.
- **Words:** /home/user/ruler-short/voice/words.json → **words.ts** (generated by /home/user/lookmatch/ruler_base/genwords.py).
  - Exports W (starts, s), WE (ends), WF (start frames), WEF (end frames).
  - Keys are ASCII-folded + lower-cased; repeats get suffixes (`your2`, `now2`, `thats2` ...).
- **Timeline + contracts: src/videos/ruler/story.ts.**
  - It holds the header, BEAT (every gag frame documented), SHOTS, XFADE, LOOK_RAMPS, SUN_FROM, PROMPTS / PROMPT / popAt / layersAt, the
    state functions (frame ranges in their doc comments), the BODY CONTRACT + contract points, palettes (RL_PAL), and CAMS + RIDE + the PORTAL.
  - Key everything off these. NEVER hard-code seconds.
- **world.ts** (lead-owned) works as follows:
  - It calls Sets, Body and Props `.update(id,t,f,cam)` and LightFx `.update(id,t,f,cam,sunDir,look)`, then draws `castAt()` and `fxAt()` cards.
  - Card near-cull: cards closer than 0.6 m to the camera are dropped, EXCEPT keys starting "bean".
  - No character card receives sun shadows. A card key containing "|noshadow" casts none.
- **Ruler.tsx** composes:
  - the layers (two canvases during the portal dissolve 736-748)
  - PromptCard, the peak flash, captions, watermark
  - grades: shot 5 = HEART_GRADE, shot 6 = MEME_GRADE, else gradeFor(light)
- **One timeline:** hookAt (1) → footAt (2) → spanAt (3) → turnAt (4; shot 6 reads its end state) → roomAt (5) → memeAt (6) → endAt (7).
- **THE LOOP: frame 924 → frame 0.**
  - endAt at 925 == hookAt at 0: the camera C1hook, the star pose, the bands, the glint phase (glintPh), the gold light, and every periodic
    background gag.
  - **Periods must divide 925 = 5² · 37: 5, 25, 37, 185** (use loopF(f)).
- **Placeholders:** every owned module is a LEAD PLACEHOLDER (boxes, labels, phFig figures) with a detailed BUILD header listing every item.
  Read your headers: they are part of this brief.
- **The first-pass cameras are rough.** Frame your work against the CONTRACT points, not the current framing. The cam pass fixes them.

## Places (separate world offsets; full layout in the story.ts contract block + sets_layout.ts GARDEND / CHESTD)

**GARDEN = HOME (0,0,0): THE BACK GARDEN** (shots 1, 2, 3, 4, 6, 7). Floor GROUND_Y 0. BEAN faces +z; cameras sit at +z.
- **THE HOOK SPOT:** BEAN_L (0,0,0), with the hedge at HEDGE_Z -2.6. The DECKCHAIR sits at DECK_L (0.15,0,-0.7), seat DECK_SEAT_L (the swoon's landing).
- **THE WORKBENCH (x +3):**
  - Crate CRATE_L (3.05,0,-0.05) with H 0.42; BEAN sits at BEAN2_L.
  - Bench top BENCH_H 0.5.
  - **The foot:** FOOT_HEEL_L (2.66,0.54,0.08) → FOOT_TOE_L (heel x − 0.24).
  - **The forearm:** ELBOW2_L / WRIST2_L (y 0.62, same x as the heel / toe).
  - TAPE_CASE2_L, SHOE_L (3.35,0,0.35), the MATCH tag MATCH_L (2.3,0.98,0.15), SHED_L.
- **THE FENCE (x -3.5):**
  - BEAN3_L (-3.5,0,0), FENCE_Z -0.32, with the HEIGHT CHART CHART_L.
  - **The tape square:** squareAt (side = SPAN_M = 1.57, plane SQ_Z 0.08).
  - **The artist:** ARTIST_IN_L (-6.3,0,1.15) → ARTIST_L (-5.15,0,1.1).
  - EASEL_L (-4.72,0,1.25), parchment PARCH_L, 0.62 x 0.78.
- **THE HILL + SUN:** along SUN_BEARING 235° (HILL_L, 90 m out, 6.5 m high); the sun at el 9° (gold) → -2° (dusk) sinks behind it.
- **THE PEEK WINDOW:** CHEST_WIN_L (0,0.84,0.07), CHEST_WIN_D 0.2. The fist FIST_L (-0.21,0.88,0.12).
- CAMERA SPACE z > 0.6 in front of every BEAN spot stays EMPTY.

**CHEST (1000,0,0): THE HEART ROOM** (shot 5).
- **The porthole:** PORT_L (0,1.25,4.2), PORT_D 1.5, facing +z (the portal's inn face).
- Back wall ROOM_Z -1.6, with the rib arches.
- **THE HEART:** HEART_L (0,0.25,0) on its stage, HEART_H 1.1.
- **THE BEAT COUNTER** (odometer): ODO_L (1.25,1.75,-1.55), ODO_W 1.1.
- Pipes PIPE_L / PIPE_R.
- CAMERA SPACE: the portal corridor (z > 1.8) stays EMPTY.

**THE BODY CONTRACT (story.ts, metres; makes the facts literally TRUE in the 3D world):**
- BEAN_H 1.56, head centre 1.32 (R 0.22), SHOULDER_Y 1.02 (half-width 0.155), HIP_Y 0.55.
- UPPER_M 0.26, **FOREARM_M 0.24 = FOOT_M 0.24**, HAND_M 0.135.
- **SPAN_M 1.57 = BEAN_H + 1 cm** (the "almost exactly" gap, closed by TIPTOE).
- **FIST_D 0.11 = HEART_D 0.11.**
- Cast draws BEAN at exactly these sizes (BEAN_SC 0.98: card px → m). Props/body measure against the SAME numbers.

## Shot table
| id | frames | look | place | cut in | camera (story CAMS, first pass) |
|---|---|---|---|---|---|
| 1 HOOK | 0-67 | gold | home | (THE LOOP) | C1hook STILL |
| 2 WORKBENCH | 67-272 | gold | home | HARD | C2wide → glide C2foot 88-112, STILL to 272 |
| 3 FENCE | 272-593 | gold | home | HARD | C3span STILL 272-496 → glide C3art 496-522, STILL |
| 4 TURN | 593-742 | gold → dusk (595-625) | home | HARD | C4turn STILL 593-676 → glide C4fist 676-700, STILL → PORTAL push 724-760 |
| 5 HEART ROOM | 742-794 | heart | chest | THE PORTAL (dissolve 736-748) | PORTAL inn → RIDE5 760-774 → C5heart STILL |
| 6 PEAK | 794-839 | meme | home (dusk) | HARD (+ flash 819) | C6meme STILL (head >= 40 %, room for the bubble + the swoon) |
| 7 FOLLOW | 839-925 | gold | home | HARD | C7follow STILL → glide to C1hook 893-925 |

What happens in each shot (voice in quotes):
1. **HOOK** — "Your body is a ruler. Try it."
   - STAR POSE + ruler bands; a glint along the bands 23-33.
   - The bands zip into the case 42-50; the POINT at the lens 46-51 (one 2D arm).
2. **WORKBENCH** — "Put your foot against your forearm... wrist to elbow. [PAUSE] Same length. Right?"
   - Sock foot (big toe through a hole) up on the bench 67-84; wiggle; forearm laid on it 93-110; pings at 117 + 130.
   - The slate FOOT / = FOREARM? 140-197; the tape snaps out 150-160; markers 165-175.
   - **MATCH stamp 201**; smug 233-253.
3. **FENCE** — "Now stretch your arms out wide. [PAUSE] Fingertip to fingertip... that's your height. Almost exactly. Artists have used this for five hundred years."
   - T-pose 279-300; strain; the slate ARMS / OUT WIDE! 312-372.
   - The tape zips tip → tip 375-410, drops 418-426, sides swing up 426-438, top closes 434-440: **THE SQUARE 438**.
   - "1 cm" 458-464; TIPTOE 468-476, ding 476.
   - The artist walks in 500-524, sketches 530-585; 500 YEARS 552-560; thumbs 578.
4. **TURN** — "Now the weird part. Make a fist. [PAUSE] That's about the size of your heart."
   - **THE SUNSET 595-625**; the look back 596-616; the chest glow 610-630.
   - The fist 629-642; the slate MAKE / A FIST! 642-692; eyes dart 656-680.
   - The PEEK WINDOW opens 689-700; rings + "=" 706-714; **heart 719**.
5. **HEART ROOM** — "And it's been squeezing nonstop..."
   - The heart pumps (heartAt); pipes pulse.
   - **BEATS counter spins 765-790**; sweat drop + thumbs up 775-787.
6. **PEAK** — "since before you were born."
   - THE MEME (rule 4).
7. **FOLLOW** — "Follow for more weird body facts."
   - The sign 839-851; the wink 880-890.
   - THE LOOP: the sign down 893-903, the case 903-907, the star 907-915, the bands 911-921 = frame 0.

## Beat list (frame per key word; story.ts BEAT / WF; word ends in WEF)
your 0 · body 7 · **ruler 23** · try 42 · it 52 · **CUT 67 put** · foot 76 · forearm 93 · wrist 117 · elbow 130 · [pause 148-193] ·
**same 201** · length 210 · right 233 · **CUT 272 now** · stretch 279 · arms 295 · wide 308 · [pause 320-365] · fingertip 375 ·
fingertip 392 · that's 426 · **height 438** · almost 460 · exactly 471 · artists 506 · used 523 · five 539 · hundred 547 · years 556 ·
**CUT 593 now** · weird 601 · part 609 · make 629 · fist 638 · [pause 650-685] · that's 689 · size 705 · **heart 719** · (portal 724) ·
and 736 · squeezing 753 · nonstop 767 · **CUT 794 since** · before 801 · **born 819** · **CUT 839 follow** · facts 878 (ends 891).

Caption word gaps (CAP_Y may change ONLY inside these): 37-42, 59-66, 110-117, 144-201, 223-233, 246-272, 321-374, 410-426, 449-460,
487-506, 570-593, 620-629, 650-689, 730-736, 787-794, 830-839.

## Key reads (minimum sizes at phone size; check in the named cameras)
- **Frame 0 (C1hook):** BEAN 55-65 % of the frame height, centred, fully in frame (fingertip + toe >= 80 px from edges). The bands' ticks + numbers read.
- **C2foot:**
  - The foot + forearm stack >= 35 % of the frame width.
  - Heel = elbow and toes = wrist visibly aligned.
  - The MATCH tag >= 6 %, screen-left, off his face.
  - The sock's toe hole reads.
- **The PROMPT slates** (PROMPT.box [250,385,1310,815], the upper band): caps >= 150 px of 2560 (6 %), off BEAN's head and the key props.
- **C3span:**
  - BEAN whole + both fingertips + the whole square inside the frame with margin (SPAN 1.57 m wide: watch the width).
  - The chart numbers stay readable but quiet.
  - "1 cm" >= 6 % and not over his face.
- **C3art:** the artist + easel + parchment sketch + "500 YEARS" ribbon (>= 6 %) + BEAN in the square, all in frame.
- **C4turn:** the hill + the sun disc + BEAN + his chest glow in ONE frame, the sun clear of his head. The sun + flare stay out of the watermark corner.
- **C4fist:** the fist + the peek window + the heart inside >= 10 % of the frame width each, side by side; the rings + "=" read.
- **The portal dissolve (736-748):** the peek window ring and the porthole ring at the same screen spot + size (± 3 %).
- **C5heart:** the heart >= 30 % of the frame height; the BEATS counter digits >= 5 % and the label >= 6 %.
- **C6meme:**
  - BEAN's head >= 40 % of the frame height.
  - The bubble + "3 WEEKS" fully inside, beside his head.
  - The swoon + the deckchair landing in frame.
- **C7follow:** the FOLLOW sign >= 6 %, IN his hand, beside him.

## Contract exports (code against these names; the lead merges)
- **story.ts:**
  - Basics: FPS, TOTAL (925), MIX_SAMPLES (1480000), BEAT, FLASHES, SHOTS, XFADE, LOOK_RAMPS, SUN_FROM, shotAt, layersAt, inHook,
    inRoom/inGarden, inPlace.
  - Helpers: keys, along3, polyLen3, beat2, pair, loopF, GLINT_P, glintPh.
  - Heart timing: HEART_P / HEART_0 / HEART_DUB, heartAt, tinyBeat.
  - Prompts: PROMPTS, PROMPT, popAt.
  - State: hookAt, footAt, spanAt, turnAt, roomAt, memeAt, endAt.
  - **The body contract:** BEAN_H, SHOULDER_*, UPPER_M, FOREARM_M, HAND_M, SPAN_M, LEG_M, FOOT_M, FIST_D, HEART_D, ARM_Y, TIPTOE_DY.
  - Geometry: beanSoles, spanTips, squareAt, chestWin.
  - Contract points as in the Places section; RL_PAL (+ compat palettes).
  - Camera: camAt, CAMS, RIDE, PORTAL_SPANS, dofAt.
- **sets.ts / sets_layout.ts (a):** Sets, GARDEND, CHESTD, worldSun, rigAt.
- **looks.ts (a):** the looks gold / dusk / heart / meme.
- **lightfx.ts (a):** LightFx, FK / fkAt (sunGlow, afterglow, motes, haze, fireflies, heartGlow).
- **body.ts (b):** `odoAt` → {P, w, count, spin, on}, `pipesAt` → {L, R, pulse, on}, `Body`.
- **props.ts (b):** `tapeAt` → {case, zero, end, tip, read, on}, `matchAt` → {P, s, hit, on}, `shoeAt`, `squareTapeAt` → {segs, done, BL,
  TR, on}, `easelAt` → {P, grip, carried, parch, w, h, sketch, ribbon, on}, `deckAt` → {P, seat, sag, bounce, on}, `Props`.
- **ov_prompt.tsx (b):** PromptCard.
- **cast.ts (c):** castAt, Who, BEAN_SC, beanAt (= beanSoles), ARTIST_SC, artistAt, HEART_AT, HEART_SC, headAt, mouthAt, handAt, winAt.
- **fx.ts (c):** fxAt.
- **Shared touch points** (both sides read story or the owner's export; never offset one locally):
  - BEAN's elbow ON FOOT_HEEL_L / ELBOW2_L and his wrist ON WRIST2_L (93-200). His foot drawn heel → toe EXACTLY over FOOT_HEEL_L → FOOT_TOE_L.
  - His fingertips ON spanTips().L / R (300-593); the tape's ends ON them (tapeAt.zero / tip). The square ON squareAt(). His hair top
    touches the square's top on tiptoe (476).
  - The artist's hand ON easelAt().grip while carrying, his pencil ON the parchment while sketching.
  - The peek window drawn by cast ON CHEST_WIN_L / winAt (open + still over PORTAL_SPANS [f0-12, f1]); the fist ON FIST_L.
  - The HEART character drawn by cast at HEART_AT on body's stage; the pumping is on heartAt.
  - BEAN in the deckchair ON deckAt().seat (832-839); the deck's sag on the same frame.
  - The FOLLOW sign IN his left hand; bubble tails ON mouthAt.

## Looks (looks.ts; first pass in place)
| look | used by | what |
|---|---|---|
| `gold` | 1, 2, 3, 4 (593-595), 7 | golden-hour garden: a warm low sun (group "garden", bearing 235°, el 9°), long shadows, blue shade, a soft haze, sun disc ON |
| `dusk` | 4 (from 595-625) | blue-violet dusk: the sun under the hill (el -2°, sunI 0.6), a warm afterglow band on the horizon, fireflies, the chest glow carrying the warmth |
| `heart` | 5 | the warm red heart room, lit by the heart's glow (group "chest"), blue shade in the arches |
| `meme` | 6 | the dusk garden, punchy (Ruler.tsx MEME_GRADE) |

Tune all four to RULE 3. Every garden shot shares shot 1's sun (SUN_FROM), so the shadows, the sunset and the loop agree. `sunDisc` stays
true in all garden looks: the hill hides the disc. Never toggle it mid-ramp.

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/rl_<name>/videos/ruler/` (with videos/bridge and videos/common). The merge
base is /home/user/lookmatch/ruler_base.
- Edit ONLY your owned files. You may ADD files with your own prefixes.
- Do NOT edit story.ts, world.ts, Ruler.tsx or words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from
  W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/ruler, src/videos/eigengrau or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | rl_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_garden**, **sets_chest** (placeholders), sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_cut), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS + THE OVERLAY | rl_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art, body_glyph, body_swkit), `props.ts`, `props_*.ts` (props_tex, props_draw, props_sw, props_eg), **`ov_prompt.tsx`, `ov_*.tsx`** |
| c CAST + FX | rl_cast | `cast.ts`, `cast_*.ts` (cast_nb, cast_bsb, cast_hmb, cast_hmini, cast_kit, cast_bean, cast_eg, ... + your new **cast_rl_limb.ts**), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_cam, fx_wt, fx_nc, fx_eg) |
| lead | (src/videos/ruler) | `story.ts`, `world.ts`, `Ruler.tsx`, `words.ts` (+ genwords.py) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox rl_sets)
Story state you read: turnAt (sunset, flare, glow), hookAt, memeAt, LOOK_RAMPS, the contract points. sets_garden, sets_chest, lightfx and
lightfx_place carry BUILD headers: follow them.

**THE BACK GARDEN (sets_garden.ts)** — a lush, sunny cartoon back garden at golden hour that CONTINUES to the horizon (no void):
- lawn with mown stripes, flower beds, the hedge behind the hook spot, the DECKCHAIR (props owns its fabric; you own nothing of it unless
  b asks)
- far hedges / trees, **THE ROUND HILL** on the sun bearing with a ridge silhouette that **OCCLUDES the sun disc** as it sets (595-625)
- the shed + the low WORKBENCH + the upturned crate
- **THE PLANK FENCE with the painted HEIGHT CHART** (cm ticks, the numbers 0-200, red/blue bands, no words)
- **Frame 0: a calm hedge + sky behind BEAN's head.** **The watermark corner = plain sky or hedge.**
- Background gags (periods dividing 925: 25, 37, 185):
  - a butterfly loop
  - a sprinkler ticking round
  - a bird hopping on the fence
  - a snail crossing the bench edge (only grows)
  - never in the top-left
- At dusk: windows of a far house glow, fireflies (lightfx).

**THE HEART ROOM (sets_chest.ts)** — a closed, cosy warm-red room:
- cream rib ARCHES, a soft padded floor, the heart's little stage
- the round **brass PORTHOLE** front frame (rivets, a thick ring, glass rim): **it must MATCH cast's drawn peek window at the dissolve**
  (ring colour, rivet count, rim width)
- The pipes + odometer are body's (b).

**LIGHTFX** (all NOINK, transparent, depthWrite false, **soft feathered edges: no hard lines**):
- the sun glow around the disc
- THE SUNSET FLARE (615-623) as it ducks
- the dusk afterglow band
- motes + soft haze
- fireflies at dusk
- the heart room's pulsing heart glow (on heartAt)

Guards: never over a face, a sign / label / tag, the slate box, the peek window ring, or the watermark corner.

### b. INTERIOR / PROPS + THE OVERLAY: `body*.ts`, `props*.ts`, `ov_*.tsx` (sandbox rl_interior)
See the body.ts, props.ts and ov_prompt.tsx headers for every item. Musts:
- **THE TAPE MEASURE** (a generic yellow tape in a red case):
  - The hook bands are cast's; props provides the case.
  - The workbench tape snaps out along the foot + forearm (150-160), with END MARKERS (165-175).
  - THE SPAN TAPE zips tip → tip (375-410), drops (418-426), and the side copies swing up as clock hands (426-438). The top closes
    (434-440) = **THE SQUARE** (squareTapeAt; it stays to 593).
  - Ink ticks + cm numbers on the tape, readable but never words.
- **THE MATCH TAG:** a red rubber-stamp card "MATCH" + a drawn check mark. It stamps on at 201 with a dust puff (fx); >= 6 %; off his face.
- **THE SHOE** kicked off on the grass. **THE DECKCHAIR** (striped fabric; the sag + bounce on the 832 landing).
- **THE EASEL + PARCHMENT:**
  - Carried in 500-524 on easelAt().grip.
  - THE SKETCH draws line by line (530-585, only grows): BEAN in a circle-and-square, our style, NOT the Vitruvian drawing.
  - The **"500 YEARS"** ribbon unfurls 552-560.
- **BODY (the heart room's machinery):**
  - **THE BEAT COUNTER** (an odometer with "BEATS" label, 10 wheels): idles, then SPINS 765-790 into the billions (count ≈ 1,043,268,000+),
    readable digits.
  - The red + blue PIPES pulse with heartAt.
  - The heart's stage.
- **THE OVERLAY:** ov_prompt.tsx is the chalk slate for the three PROMPTS (FOOT / = FOREARM? 140-197; ARMS / OUT WIDE! 312-372; MAKE /
  A FIST! 642-692), in the upper band PROMPT.box [250,385,1310,815].
  - Static SVG; only the pop transform changes. Caps >= 150 px.
  - A drawn icon per prompt (a foot + forearm, a T-pose bean, a fist), never typed emoji. Spelled exactly.

### c. CAST + FX: `cast*.ts`, `fx*.ts` (sandbox rl_cast)
See the cast.ts and fx.ts headers for every item. Expressions land 0-3 frames before their word. Musts:
- **THE LIMB LAW (first):** write ONE BEAN limb renderer (e.g. cast_rl_limb.ts) with fixed lengths from the body contract and 2-bone IK.
  - Both forearms are always drawn, continuous from the sleeve.
  - The same hand drawing (open, point, fist, thumbs, on-heart) in every shot.
  - Used for EVERY BEAN pose, including the hook bands and the meme.
- **BEAN** (cast_nb + cast_bsb + cast_hmb; striped tee, messy hair, red nose, IDENTICAL in every shot):
  - **Frame 0: the STAR POSE, BIG, CENTRED, FULLY IN FRAME:**
    - His right arm up on a diagonal; his left fist on his hip holding the tape case; his right leg kicked out.
    - **Yellow RULER BANDS** (ticks + numbers) along the raised arm (shoulder → fingertip) and the kicked leg (hip → toe).
    - The glint 23-33; the zip into the case 42-50; the POINT at the lens 46-51 (one 2D arm, the same design).
  - **The workbench:**
    - Seated on the crate with the sock foot (big toe out of a hole) swung up onto the bench in PROFILE, heel near him (67-84, thump at 84).
    - The forearm laid on it (elbow ON the heel, wrist ON the toes).
    - The eye dart in the pause, the smug waggle.
  - **The fence:**
    - The T-pose with fingertips ON spanTips; the slow STRAIN in the pause (puffed cheeks, pink face, no jitter).
    - TIPTOE (468-476), smug; the slow arm tremble 530-593.
  - **The turn:**
    - The look back at the sun, eyebrows up; the CHEST GLOW under the tee (ba-dum).
    - The FIST (629-642, knuckles to the lens) ON FIST_L; the eyes fist → chest.
    - **THE PEEK WINDOW** (brass ring + rivets irising open 689-700, the cute heart beating inside, ON CHEST_WIN_L; held open + still over
      the portal span: it must MATCH the porthole).
  - **THE MEME** (memeAt): the stare, the swoon (fist to forehead, hand on heart, frame-pair flutter), the deckchair landing 832.
  - **FOLLOW:** the sign IN his left hand, the ONE-EYE wink, THE LOOP back into the star pose = frame 0.
- **THE ARTIST** (generic: beret, smock, round spectacles, small moustache, NO long beard): the bustle in with the easel, the fast sketch,
  the step back + pencil thumbs-up.
- **THE HEART** (cute red cartoon heart, big eyes, little arms): squeezing on heartAt (squash + stretch), the sweat drop, the grin +
  thumbs-up without missing a beat. The SAME design small in the peek window, and TINY in the "3 WEEKS" bubble.
- **FX** (fx.ts header):
  - the hook glint
  - pings at the wrist (117) + the elbow (130)
  - the stamp dust puff (201)
  - the "1 cm" magnifier callout (458-464)
  - the tiptoe "ding" sparkle (476)
  - the dotted comparison rings + "=" (706-714)
  - **the "3 WEEKS" thought bubble + tiny heart** (804-838, clamped inside)
  - the orbiting drawn hearts (824+)
  - the wink sparkle
  - Rules: nothing over faces, nothing in the watermark corner. THE PAUSES are calm: only the slate + tiny idle motion. No fx 893-906; from
    907 only what frame 0 has.

**cam (lead, second wave, not a build agent):** story.ts CAMS + RIDE + the PORTAL, and Ruler.tsx CAP_Y after the merge. It covers:
- frame 0
- the workbench glide
- C3span width (the full square + fingertips) and the C3art glide
- C4turn (sun + hill + BEAN)
- C4fist + the portal match
- RIDE5 into the heart room
- the meme framing (bubble + swoon)
- the follow + THE LOOP glide

## AUDIO (sound agent; audio = /home/user/ruler-short/audio/mix.wav, muxed by out/runruler.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/eigengrau-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py) into
  **/home/user/ruler-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand jingles, OS or
  notification sounds, or real medical-monitor beeps.
- Retarget build.py to FPS 30, **TOTAL 925, DUR 30.8333 s, N = 1480000 samples, 48 kHz stereo**, and assert
  `TOTAL * SR // FPS == N == 1480000`.
- Voice = ../voice/voice.wav (29.82 s, 48 kHz MONO, centred). Use voice.wav / words.json, **NOT the *_raw files**; the three pauses are
  already in it. Words come from ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1480000 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1480000).

**Voice on top:**
- Duck music and sfx under every word (-6..-9 dB). Keep sfx short and punchy. No reverb on the narration.
- Never mask a key word: body is a ruler, try it, foot, forearm, wrist to elbow, same length, stretch, arms out wide, fingertip to
  fingertip, height, almost exactly, artists, five hundred years, now the weird part, make a fist, size of your heart, squeezing, nonstop,
  since before you were born, follow.

**Cuts and the loop:**
- **Cut everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 67, 272, 593, 794, 839, 925]).**
- The portal (724-760) is continuous (no gate): a rising warm "whoomp" swirl INTO the chest (724-748) that lands soft in the heart room's
  cosy thump.
- **THE LOOP:** the last 0.3 s must flow into frame 0's sound. Frame 0 has the golden garden ambience + a bright "shing" glint shimmer
  (the GLINT_P 37 sparkle) under the star pose. The loop tail's "spring" (907-915) + the tape "zzzip-unspool" (911-921) land straight into
  it. No hard tail, no fade to silence.

**THE CONCEPT FOR THE SOUND: A SUNNY GARDEN SCIENCE FAIR → A HEARTBEAT.** Two motifs (own compositions):
1. **THE TAPE:** the ruler sound: a springy metallic "zzzip" (a filtered noise sweep + a ratchet tick train) for every tape move, and a
   bright "shing" glint. It is the measuring sound of shots 1-3.
2. **A bouncy, plucky "measuring" theme** (ukulele-ish pluck + marimba + light whistle, own melody, playful, low under the voice) in the
   golden garden. After THE TURN it slows and drops into **the HEARTBEAT**: a soft, warm cartoon "ba-dum" (two low sine-thumps, lub + dub)
   on **HEART_0 = 612 + k·24** (dub +7 frames). It becomes the pulse of the music (a warm pad + celesta on the beat) through the heart
   room, the peak and quietly under FOLLOW before the theme returns.

Sound worlds:
- **The golden garden:** birdsong (synthesized chirps, sparse, seeded), a soft breeze, a soft hum of summer insects.
- **The dusk:** crickets + the first firefly "twinkles."
- **The heart room:** a cosy muffled "inside" hush, the pipes' gentle "whoosh" on each beat, and the odometer's mechanical clicks.

**THE PAUSES ARE QUIET (148-193, 320-365, 650-685)** so the viewer can try it:
- No melody and no risers; only a soft ambience bed (~ -38 LUFS short-term) + the few gags named below.
- Pause 1: the tape snap (150-160) "zzip-tock" + two marker "tik"s (165, 175).
- Pause 2: a tiny strain "nnngh" creak (soft).
- Pause 3: the ba-dum heartbeat ONLY (soft).

**THE PEAK (794) is LOUD and COMEDIC:**
- At the hard cut everything cuts dead, except the heartbeat: louder, closer.
- The thought-bubble "bloop" (806); the tiny heart's mini "bip-bip" ba-dum (on tinyBeat, period 16).
- On "born" (819): a melodramatic soap-opera ORGAN STING (own chord, a big swell + vibrato).
- A wobbly violin-ish synth sob under the flutter (816-830), the swoon "whooooa" slide down.
- **The DECKCHAIR LANDING (832): the loudest hit of the short** (a cartoon "FWUMP" + canvas creak + a spring "boing").
- Harp-like twinkle hearts (824+).
- CUT DEAD at 839.

| frame | cue |
|---|---|
| 0-67 | the golden garden bed + the **glint "shing"** sweeping along the bands (23-33, already sounding at 0 for the loop); the measuring theme enters low (4); a proud "ta-da" pluck (23); **the bands ZIP into the case (42-50): "zzzzip-CLACK"**; the point "boop" pluck (48) |
| **67** | HARD CUT the workbench: the leg swing "whff" (67-84) + **a wooden THUMP on the bench (84)**; toe-wiggle squeaks (84-92); the forearm laid down "pat" (110); **two bright pings: "ting" (117) and "tong" (130)** |
| 140-197 | **PAUSE 1: QUIET.** The slate "tok" chalk-thunk (140), the tape snap-out "zzip-tock" (150-160), marker "tik" (165, 175), a tiny toe squeak (180); the slate "fwip" out (193) |
| **201** | **the MATCH STAMP: a chunky rubber-stamp "THUNK" + a happy two-note "ding-ding"**; the smug eyebrow "bwip-bwip" (233-245) |
| **272** | HARD CUT the fence: the arms stretch "whoosh" + cloth stretch (279-300); the slate "tok" (312) |
| 320-365 | **PAUSE 2: QUIET** (the garden bed, a tiny strain creak) |
| 375-440 | **the tape ZIPS tip to tip (375-410): a long "zzzzzzip"**; it drops "flap" (418-426); two "tick-tick-tick" ratchets as the sides swing up (426-438); **the square closes "CLACK" (440) + a bright chord** |
| 458-506 | the "1 cm" magnifier "pip" (460); **tiptoe squeak + a "DING" (476)**; a smug little trill |
| 500-593 | the artist's bustle (shuffling footsteps 500-524, an easel "clack-clack" set-up 524-530); **fast pencil scribbles** (530-585, rhythmic, ducked under the voice); the "500 YEARS" ribbon "fwoomp" unfurl (552-560); a tiny "chk" pencil thumbs-up (578); the measuring theme rounds off into the cut |
| **593** | HARD CUT THE TURN: a hush; **THE SUNSET (595-625): a warm descending synth swell "whooom" as the sun ducks behind the hill, a soft shimmer on the last flare (615-623)**, crickets fading in; **the first HEARTBEAT "ba-dum" at 612** (then every 24 frames) |
| 629-692 | the hand raise "whff" (629); **the FIST squeeze "crrk" (638)**; the slate "tok" (642); **PAUSE 3 (650-685): QUIET**, only the heartbeat |
| 689-724 | **the PEEK WINDOW iris-open: a brass "shhk-clink" (689-700)**; the comparison rings "pip-pip" + "=" "ding" (706-714); "heart" (719) lands on a beat |
| 724-760 | **the portal whoomp-swirl INTO the chest** (rising, warm), the heartbeat growing bigger + rounder as we go in, no gate at 736-748 |
| 742-794 | the heart room: the cosy muffled hush, BIG ba-dums + pipe whooshes; **on "nonstop" the BEATS COUNTER SPINS (765-790): a rattling mechanical odometer whirr rising in pitch**; the sweat drop "plip" (778) + a thumbs-up "click" (775) |
| **794** | HARD CUT THE PEAK (+ the flash 819): see above; CUT DEAD at 839 |
| **839** | HARD CUT FOLLOW: the measuring theme's warm reprise (low) + a soft heartbeat under it; the FOLLOW sign "bloop" + sparkle (841-851); the wink "ting" (884); THE LOOP: the sign "swoosh" down (893-903), the case flick "clack" (905), the "boing" spring into the star (907-915), the bands "zzzip-unspool" (911-921), **the glint "shing" = frame 0's sound** (phase-continuous) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in.
  - Steps happen ONLY at the hard cuts (67, 272, 593, 794, 839) and at the frame-pair alternations named in story.ts.
- **THE LOOP 924 → 0:** every module draws as a function of the global frame (hookAt / endAt / loopF). Frame 924 + 1 == frame 0.
- **THE PORTAL (736-748):**
  - Both layers render, and the peek window and the porthole match in spot, size and colour.
  - No other card or fx crosses the window 712-760, and the faces are never flat discs.
- **THE PAUSES (148-193, 320-365, 650-685) are CALM:** the camera holds, and no new fx appear except those named.
- **Camera clearance:** the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards are the exception for the portal).
- **Hands meet their things exactly** (see the Contract touch points). Cast and body / props BOTH read story; never offset one locally.
- **Props and effects stay sane:**
  - Nothing crosses BEAN's face.
  - Held signs are drawn IN the hand.
  - No limb is cut by a canvas edge.
  - No floating parts: **forearms are continuous from the sleeves in every shot (THE LIMB LAW).**
- **Characters fully in frame on the key words (arms present):**
  - BEAN + bands on "ruler"; the point on "try it"
  - the foot + forearm on "forearm" / "same length"; the MATCH tag on "same"
  - the T-pose on "wide"; the square on "height"; the tiptoe on "exactly"; the artist + sketch on "artists" / "years"
  - the sun + hill on "weird part"; the fist on "fist"; fist + window on "heart"
  - the counter on "nonstop"; the meme on "since" / "born"; BEAN + FOLLOW on "follow"
- **No sun-shadow seams on faces.** No hard lightfx edge anywhere. No haze over a character or a label.
- **Poses ease:** no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting. Transparent effects go on NOINK.
- Deterministic: pure functions of (id, t); seeded randomness only.
- No bounding-sphere culling on big or animated meshes (frustumCulled = false).
- **Performance:**
  - Merge static geometry.
  - INSTANCE repeats (fence planks, grass tufts, flowers, motes, fireflies), with correct materials on mirrored instances.
  - Textures <= 2048.
  - Canvases redraw only when their content changes.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.rl.json 2>&1 | grep "sandboxes/rl_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/rl_<name>/index.tsx COMP=RulerShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/ruler/<name>/x_ <frames> 0.4`
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"438":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
    shot's place) or body_kit DEBUG_CAMS (world coordinates: CHEST is x +1000). Turn it OFF before reporting.
  - Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 12, 28, 46, 52, 66
  - workbench: 67, 76, 84, 100, 118, 131, 155, 170, 185, 201, 210, 240, 271
  - fence: 272, 290, 300, 340, 380, 400, 422, 432, 438, 462, 476, 500, 515, 530, 556, 580, 592
  - turn: 593, 600, 610, 618, 625, 640, 665, 695, 700, 714, 719, 730, 736, 742
  - heart room: 748, 760, 774, 780, 790, 793
  - peak: 794, 806, 812, 819, 826, 832, 838
  - follow: 839, 851, 884, 898, 905, 912, 918, 924 (vs 0)
- **Budget** ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact positions
  or contracts you changed or added.
