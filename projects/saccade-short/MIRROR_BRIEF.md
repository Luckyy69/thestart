# "Mirror Eyes" (SACCADIC SUPPRESSION + CHRONOSTASIS: YOU CAN NEVER SEE YOUR OWN EYES MOVE): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, 35.87 s (TOTAL **1076 frames @ 30 fps** = `MIRROR_FRAMES`; voice 34.85 s, the last word
"facts." ends at frame 1036, then a ~1.3 s loop tail), final render 2K (1440x2560). Comp **MirrorShort**, folder **src/videos/mirror**, sandbox
prefix **mi**, typecheck config **tsconfig.mi.json**, render script **out/runmirror.sh**. TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.

This skeleton is a copy of the FINAL "Floating Arm" (src/videos/float, brief FLOAT_BRIEF.md). **READ THE QA FIRST:
/home/user/lookmatch/FLOAT_QA_A.md + FLOAT_QA_B.md (+ RUMBLE_QA_* / GHOST_QA_* if time) and the "Lessons" below. Every finding there is a
mistake you must not repeat.**

It shares float's post chain, look/light system, captions (+ the `strong` halo), watermark, BEAN and every kit (cast_rl_limb + cast_rl_bean +
**cast_tn_hand (THE finger-level hand, incl. the "you" point)** + cast_tn_head / cast_tn_kit / cast_tn_props; fx_*, props_*, body_*,
lightfx_kit, sets_ghkit (the room kit), sets_kit). Dropped from the copy (float-only): sets_hall / sets_brain / sets_auction, sets_fatex,
body_fa*, cast_fa_chars. **READ-ONLY sources to copy from (under your own prefix `*_mi*`)**: src/videos/float FINAL (cast.ts: the BEAN plan,
safeTurn, mixArmS, the FOLLOW sign + the loop; cast_fa_chars.ts: the operator + crew; sets_hall / sets_brain + sets_ghkit: rooms;
lightfx_place.ts: HallFx / BrainFx; fx.ts; body_fa*.ts: machine building).

House style: flat bean-head characters (Canvas2D cards with ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink
lines. Family-friendly. THE BOOTH is a cosy cartoon PLACE inside his head (a projection / control booth), never real anatomy.

**Every character is GENERIC.** BEAN (the float BEAN). THE FRIEND = a generic bean, curly ginger hair, round glasses, a green hoodie. THE
OPERATOR = a tiny generic bean in a cream lab coat + a little headset (no letters). THE EDITOR = a generic bean in a green eyeshade visor,
rolled sleeves, a pencil behind the ear. No real people, logos, brands, product names, film studios or platform UI. The FOLLOW sign is a
generic pink pill on a pole.

Production rules: ZERO glitches (it renders unattended). **Backgrounds SHARP, not blurry.** **Emoji are DRAWN, never typed.**

On-screen text, spelled exactly (the list is EXHAUSTIVE: no other words anywhere): **ON** + **OFF** (the vision switch plate), **FOLLOW** (the
sign). NO clock numerals, NO "?" lettering, NO "BOING", NO "HA", NO "CUT". (Drawn tick marks, squiggles, stars and sparkles are allowed.) The
placeholder labels in the skeleton ("WINDOW", "HIS VIEW", "EYES L", "EYES R", "FRIEND", "OPERATOR", "EDITOR") must ALL be gone at merge.

Watermark + captions are ON (common/Watermark.tsx + common/Captions.tsx, wired in Mirror.tsx): CAP_Y per range, CAP_WORDS snaps the cut words
onto the cuts, `CAP_ISSUES` stays empty, CAP_OFF is EMPTY (THE PAUSE 592-644 simply has no spoken word), `strong` halo everywhere. Cuts:
**353, 457, 888, 930, 984** (story CUTS).

**The director standard (/home/user/templates/director_standard.txt) applies:** a scroll-stopping frame 0 (no intro), build-up, escalation,
a payoff, a SEAMLESS LOOP (1075 flows into 0), perfect character consistency, anticipation / impact / follow-through, deliberate comic pauses
with no jitter, background gags + secondary animation, SFX on every impact, music never over the voice, no black frames, no accidental hard
cuts (the two deliberate LIFE jump-cuts 902 / 914 are BEAN-only pose snaps with a splice flash), all text spelled right + readable. Its
**OVERRIDE wins: the watermark, the captions and the "Follow for more weird body facts" ending STAY.**

## CHANNEL SAFETY (the HIGHEST priority, above everything else)
- **No obscene hand pose in ANY frame, flips + blends included.** Never a lone upright middle finger. **The ONLY single extended finger is THE
  "YOU" POINT on "Try it" (63-90):** BEAN's RIGHT hand (screen-left), cast_tn_hand `"you"`: the INDEX straight AT THE LENS, foreshortened
  (the fat fingertip pad toward us), the other three curled, the thumb on top, the arm forward + slightly down: NEVER upright, never the
  middle finger, blended in through the open hand. Every other hand is OPEN (fingers together) or a GRIP. Every twist through edge-on goes
  through `safeTurn`.
- **Arms never tangle across the chest.** "Annoyed" = BOTH HANDS ON HIS HIPS (elbows out). The editor taps with a flat OPEN hand.
- **No lewd or phallic props: nothing long or rounded skin-coloured near the hips.** The toothbrush is short + TEAL and only ever AT HIS
  MOUTH; the duck is yellow at his CHEEK; the cup blue at his chin; the projector lever + the switch lever are steel with RED grips at
  chest height of whoever holds them; the FOLLOW pole is held high beside his head.
- **THE SPLICED FACE is funny + safe:** a clean horizontal film splice (clear tape with sprocket notches), nothing inside the seam, no gore.

## THE MECHANIC (everyone must understand it)
1. Your eyes jump (SACCADES) ~3 times a second. During every jump the brain switches vision OFF (saccadic suppression).
2. So in a mirror you can NEVER see your own eyes move: you only ever see them already arrived. A friend watching sees every jump.
3. **THE TWIST (chronostasis):** the brain does not show you the gap: it back-fills it with what comes NEXT (the new image is stamped back to
   the start of the jump). That's why a clock's first second looks too long. "Your brain edits your life... and you never notice the cut."

How we show it:
- **THE MIRROR-CAM** (shots 1, 4, 5, 6): the mirror is a tall floor-standing bulb-lined dressing mirror IN the bathroom's front wall (glass at
  z = MIRROR_Z, facing -z). BEAN faces +z. The camera sits on the FAR side of the glass, looking back through the opening: **the viewer IS
  his reflection.** No reflected room, no reflection card. Sets build the mirror wall double-faced + a closed "mirror side" space round the
  camera (never a void). HIS LEFT = screen-RIGHT (gazeAt x +1).
- **THE GAP (shot 1, his own view):** on every saccade (story SACC[1]) his PUPILS VANISH for GAP_N = 3 frames (white eyes, lids unchanged:
  never a blink) and the glass dims under a soft grey-blue VEIL (body, <= 0.35, never black, the frame + bulbs stay lit); then the pupils are
  simply at the new place. He can't see them move.
- **THE ZIP (shot 2, the friend's view):** the same eyes visibly TRAVEL (ZIP_N = 3 frames) with speed lines + a springy boing; the friend's
  eyes follow like a tennis match; he snorts, then cracks up.
- **THE BOOTH:** the operator throws the VISION SWITCH to OFF on "off" (497): the eye-window's iris SNAPS shut; one OFF per jump; the FRENZY
  (3 per second, 554-590); the last OFF stays; THE PAUSE (592-644): the operator collapses. **THE TURN (644):** the editor yanks the
  projector lever: the lamp bursts on, a warm soft beam floods the booth and paints the NEXT frame onto the shut iris. THE LIGHTBOX: the film
  strip [eyes-left][BLACK GAP][eyes-right]: snip, bin, a copy of the next frame slides in, tape. THE CLOCK: ticks every 30 frames, then the
  first tick after the operator's glance STALLS stretched (816-862, taffy wobble), then normal.
- **LIFE (888-930):** brushing in the mirror; two deliberate jump-cuts (902 duck, 914 gargle) = his life, edited.
- **THE MEME (930-984): THE SPLICED FACE** (rule 4): the top half (horrified eyes, from the moment he noticed) spliced onto the bottom half
  (still happily brushing), shifted sideways; the eyes stare DOWN at the seam, then UP at the lens on "notice" (948); "cut" (961): snip, a
  black film scrap drops out.

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** a strange fact in line one ("You've never seen your own eyes move."), the viewer TRIES IT, ONE twist ("Your brain edits your
   life... and you never notice the cut.").
2. **CAMERA:** few cuts; travel, LAND, then the key word on a STILL camera: **mirror 107, left 147, right 198, can't 317, jump 399, off 497,
   gap 707, clock's 814, long 856, cut 961.** Glides >= 18 frames, eased, never a whip, never through a wall or prop.
3. **LIGHT:** low sun, long shadows, blue shade, haze. Bathroom = the late sun through the FROSTED WINDOW behind BEAN (backlight + rim, long
   shadows toward the mirror) + the warm vanity bulbs on his face + steam haze; booth = the porthole sun + console lamps, cool. **The light
   changes at "Now the weird part" (644) with a VISIBLE cause:** the editor yanks the projector lever, the lamp bursts on, warm flood (LOOK
   booth -> projector 644-662), cause + effect in ONE frame (C3turn).
4. **FACES:** one feeling per line (suspicious / cheeky / concentrating / annoyed / amused friend / frantic operator / proud editor / blissful
   / horrified / proud); **THE MEME only at the peak** (930-984): THE SPLICED FACE, new vs every earlier meme (float = forced grin + twitch;
   rumble = tongue-out rocker; ghost = see-through horror; ... see story header).

## Lessons (float + rumble + ghost QA, binding)
- **HAND SAFETY IS THE TOP PRIORITY.** Check every hand pose AND every in-between at 0.4 scale (the "you" point blend 63-69 + 84-90 above
  all; the wipe; hands-on-hips blend 317-325; the grips).
- **Hands sit ON their grip points:** the operator's hands ON `switchAt(id,t).grip` (body), the editor's hands ON `projectorAt(id,t).lever`
  (body), the scissors' blades AT the black frame (`filmAt`), BEAN's grip ON the brush / duck / cup / pole.
- **Faces never cropped** (C1test, C4life, C5meme: the whole head + hair tuft; C2friend: both faces whole, the friend never behind BEAN's head).
- **Frame 0 is a scroll-stopper and its IDEA must read:** BEAN BIG (~56-62 % of the frame height), CENTRED, FULLY IN FRAME (>= 80 px clear of
  every edge), framed by the bulb-lined mirror, leaning in, a hard suspicious squint straight into the lens.
- **Slates / signs / labels never pop in over faces;** they appear only after the camera LANDS. **Signs have poles or handles; labels >= 6 %
  of the frame height, never blocked, no stray letters** (the FOLLOW board must fit INSIDE the mirror opening: smaller than float's; it POOFS
  away at 1040-1046, it never slides out past a frame edge).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 190-300 at 1440x2560 (incl. glides): no bulbs across the mirror's
  top rail, no clock / porthole / projector beam there.
- **No hard light-shaft lines** (every beam feathered: the projector cone too). **No floating box sets, no flat-card set edges** (every room
  closed; the mirror side closed). **Every set has a VISIBLE light source** (window + bulbs; porthole + console lamps; the projector lamp).
- **No dark disc / halo round heads. No haze veil over a character's face** (THE GAP veil is on the glass, <= 0.35, never black, and it is
  the ONLY veil allowed over BEAN, only on the gap frames of shot 1).
- **No 1-frame pops between state branches** except the deliberate LIFE snaps (902, 914). Pop-ins scale from 0. No z-fighting.
- **CUMULATIVE things only GROW** (the wiped patch; the spliced strip; the snipped gap in the bin).
- **Long holds need secondary life** (the annoyed hold 320-352: foot tap + ear steam; the PAUSE: operator panting; the clock stall: wobble).
- **Eyes look at their subject** (the friend at BEAN's eyes; the operator at the switch / the clock; the editor at the frames).
- **THE LOOP is seamless (1075 -> 0)** and **1076 = 4 x 269 (269 prime): NO useful integer period divides it.** Every periodic idle in a
  looping shot (1, 6) uses `cyc(f)` / `cycSin(f)` (LOOP_N 29 = RING_P 37.1 frames) or is still at 0 and 1076. `pair()` never in frame 0.

## Read first
- **Script / facts:** /home/user/saccade-short/SCRIPT.md. **Words:** /home/user/saccade-short/voice/words.json -> **words.ts** (generated by
  src/videos/mirror/genwords.py; 97 words). Exports W / WE (s), WF / WEF (frames); repeats suffixed (`your2`..`your7`, `jump2`, `now2`,
  `and2`, `move2`, ...).
- **Timeline + contracts: src/videos/mirror/story.ts** (the header, BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, SACC + **gazeAt**, the state
  functions (frame ranges in their doc comments), the BODY + HAND CONTRACT, the contract points per place, MI_PAL (+ compat palettes), CAMS +
  KICKS + dofAt, mirrorCamAt). Key everything off these. NEVER hard-code seconds.
- **world.ts** (lead): calls Sets, Body, Props `.update(id,t,f,cam)` and LightFx `.update(id,t,f,cam,sunDir,look)`, then `castAt()` + `fxAt()`
  cards. Card near-cull at 0.6 m EXCEPT keys starting "bean". No character card receives sun shadows.
- **Mirror.tsx** (lead): the 3D layer, captions (CAP_Y), watermark.
- **One timeline:** hookAt + gazeAt(1) (1) -> friendAt + gazeAt(2) (2) -> boothAt / projAt / spliceAt / clockAt (3) -> lifeAt (4) -> memeAt
  (5) -> endAt (6) -> frame 0.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header. Read your headers: they are part of this brief.
  **The first-pass cameras are rough** (C2friend especially): frame your work against the CONTRACT points.

## Places (separate world offsets; full layout in story.ts + sets_layout.ts BATHD / BOOTHD)
| place | offset | shots | what |
|---|---|---|---|
| BATH (= HOME) | (0,0,0) | 1, 2, 4, 5, 6 | the tiled bathroom; the mirror wall at z 0.4 (opening 1.2 x 2.18 m, bulbs both sides); frosted window + tub on the back wall (z -2.6); doorway in the x -1.6 wall (z -1.85) + hall stub; sink; the mirror side z 0.54..4.8 round the mirror-cams |
| BOOTH | (1000,0,0) | 3 | the padded booth: eye-window (back wall, r 0.6), porthole, vision switch + operator, wall clock, projector (front-left) + editor, lightbox + bin (right) |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-352 | bath / bath | C1hook STILL 0-88 -> glide -> C1test STILL 106-353 (mirror-cam) | THE HOOK (frame 0 squint), "Try it" point, hop back + wipe, THE MIRROR TEST with THE GAP on every saccade, annoyed |
| 2 | 353-456 | bath / bath | C2friend STILL (inside the room) | THE FRIEND: the eyes ZIP, the friend peeks, follows, snorts, laughs |
| 3 | 457-887 | booth / booth -> projector 644-662 | C3switch 457-600 -> C3turn 620-668 -> C3gap 688-788 -> C3clock 806-888 | THE SWITCH + FRENZY, THE PAUSE, THE TURN (projector), THE SPLICE, THE CLOCK STALL |
| 4 | 888-929 | bath / bath | C4life STILL (mirror-cam) | LIFE: brushing -> 902 duck -> 914 gargle (jump-cuts) |
| 5 | 930-983 | bath / bath | C5meme STILL (mirror-cam close) | THE MEME: THE SPLICED FACE; notice 948; cut 961 scrap |
| 6 | 984-1075 | bath / bath | C6follow STILL 984-1040 -> glide -> C1hook 1062-1076 | FOLLOW sign; poof 1040-1046; step up 1046-1062; = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
youve 0, eyes 34, move 41, try 63, it 73, look 96, **mirror 107**, at 138, **left 147**, now 186, **right 198**, back 224, forth 235, see 267,
move 279, **can't 317** | but 353, friend 361, watching 370, **jump 399**, every 409, time 428 | brain 463, switches 472, vision 487, **off 497**,
every 511, jump 519, about 554, three 561, second 579, [PAUSE 592-644], **now 644**, weird 652, part 660, doesn't 684, **gap 707**, fills 739,
comes 760, next 768, that's 797, **clock's 814**, first 825, **long 856** | your 888, edits 902, life 914 | and 930, notice 948, **cut 961** |
follow 984, facts 1023 | loop 1040-1076.
Caption word gaps (s): mirror->at 121.6-137.9 f; eye->now 166.5-185.6; can't->But 330.5-352.8; second->Now 591.4-643.7; long->Your 869-888.

## Key reads (at phone size; check in the named cameras)
- frame 0 (C1hook): BEAN whole, centred, the squint + raised brow + pursed lips, the bulb frame round him.
- 63-90 (C1hook): the "you" point reads as pointing AT US (fat fingertip), never a raised finger.
- 147 / 198 / 226 / 236 / 272-304 (C1test): the pupils GONE for 3 frames + the glass veil, then at the new place. Eyes big enough (>= ~3 % of the frame width each).
- 317 (C1test): hands on hips, scowl. 399 (C2friend): BEAN's eyes mid-zip with speed lines + the friend's face following, both whole.
- 497 (C3switch): the lever at OFF, the plate "ON | OFF" readable, the iris shut, the operator's hands on the grip.
- 644-662 (C3turn): the editor + the lever + the lamp burst + the warm beam reaching the eye-window, the collapsed operator: ONE frame.
- 707 (C3gap): the black frame on the strip, big and clear between the two eye frames. 768: the filled strip.
- 814-856 (C3clock): the whole clock + the stalled, bending second hand + the operator's face looking up.
- 902 / 914 (C4life): the duck / the gargle cup read on the snap frame.
- 930 (C5meme): THE SPLICED FACE reads on the CUT frame. 948: the stare at the lens. 961: the scrap.
- 984-1040 (C6follow): FOLLOW whole inside the glass, >= 6 %, never across his face.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** FPS, TOTAL, MIX_SAMPLES, V3, BATH/HOME, BOOTH, BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, inBath, inMirror, MIRROR_SHOTS,
  **mirrorCamAt(id,f)**, GAP_N, ZIP_N, SACC, **gazeAt(id,t)** {x, y, blank, gap, zip, jump}, hookAt, friendAt, VISION_OFF, boothAt, projAt,
  spliceAt, CLOCK_TICKS, clockAt, lifeAt, MEME_SHIFT, memeAt, endAt, beanSoles, friendSoles, operatorSoles, editorSoles(t), switchGrip(k),
  filmFrame(i), every *_L / *_R / MIRROR_* / BULB_* / BOOTH_* constant, BEAN body consts (BEAN_H, SHOULDER_Y, PALM_M, ...), MI_PAL + the
  compat palettes, camAt, dofAt, cyc / cycSin / keys / popAt / wob / grow / pair.
- **sets.ts (a):** Sets, BATHD, BOOTHD, worldSun, rigAt (sets_layout: inWatermarkOf, inWatermark (bath shots), duskAt).
- **looks.ts (a):** LOOKS (bath, booth, projector), LookDef, SUN_BEARING / SUN_EL (bath 250 / 10, booth 235 / 14), sunTravel, sunKeyOf.
  **lightfx.ts (a):** LightFx, fkAt, FK {sunGlow, motes, haze, steam, bulbs, lamps, beam}.
- **body.ts (b):** Body, **glassAt(id,t)** {C, w, h, veil, wipe, mirrorCam}, **switchAt** {grip, a, k}, **eyeWindowAt** {C, r, shut, view,
  picture}, **projectorAt** {lens, lever, on, reel}, **filmAt** {frames, gapPos, copyPos, tape, snip, glow, lift, slide}, **clockHandAt** {C, r,
  ang, bend, wob}. **props.ts (b):** Props.
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "friend" | "operator" | "editor"), friendFigAt, operatorAt, editorAt, safeTurn,
  **headAt(id,t,who)**, mouthAt, noseAt, **eyesAt**, handAt(id,t,"R"|"L"), **seamAt(id,t)** {C, shift}, headScr, **signAt**.
  **fx.ts (c):** fxAt.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| bath | 1, 2, 4, 5, 6 | the frosted-window low sun behind BEAN (bearing 250, el 10: backlight + rim, shadows toward the mirror), warm bulbs on the face, blue shade, steam haze; FOLLOW == the hook (THE LOOP) |
| booth | 3 to 644 | the porthole sun (bearing 235, el 14) + console lamps; cool blue shade; a little dim |
| projector | 3 from 644 (ramp 644-662) | the projector lamp's warm amber flood; same sun az/el (no shadow swing); warmer shade, haze in the beam |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/mi_<name>/videos/mirror/` (with videos/bridge and videos/common). The merge base
is /home/user/lookmatch/mirror_base.
- Edit ONLY your owned files. You may ADD files with your own prefixes.
- Do NOT edit story.ts, world.ts, Mirror.tsx, words.ts or genwords.py (lead-owned). If you need a state value story.ts lacks, derive it locally
  from W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/mirror, src/videos/float or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | mi_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_bath**, **sets_booth** (placeholders), sets_ghkit, sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_cut, sets_tnmat), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder)) |
| b INTERIOR / PROPS + overlays | mi_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art, body_glyph, body_swkit, body_rl + your new body_mi*), `props.ts`, `props_*.ts` (props_tex, props_draw, props_sw, props_eg, props_rl, props_hand), `ov_*.tsx` (none planned) |
| c CAST + FX | mi_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_nb, cast_kit, cast_tn_hand, cast_tn_head, cast_tn_kit, cast_tn_props, ..., **cast_mi_chars** (placeholder) + your new cast_mi_*), `fx.ts`, `fx_*.ts` (fx_cam, fx_rl_draw, fx_draw, fx_pop, ...) |
| lead | (src/videos/mirror) | `story.ts`, `world.ts`, `Mirror.tsx`, `words.ts` (+ genwords.py) |

### a. SETS + LOOKS (sandbox mi_sets)
Musts: **THE BATHROOM** closed + cosy (tiles, warm floor, cream band), **THE MIRROR WALL double-faced** with the opening, the gold frame rail
and the bulb columns (no top bulbs: watermark), **THE MIRROR SIDE** closed round the mirror-cams (never a void, never seen blocking the
opening); the FROSTED WINDOW = the visible sun (behind BEAN in every mirror-cam), the tub + striped curtain, the doorway + lit hall stub (the
friend's), the sink beside (not inside) the mirror. **THE BOOTH** closed + padded with the eye-window HOLE (cut it; body fills it), the
porthole, consoles + lamps, hanging lamps. Lightfx: window glow + feathered haze, bulb halos, low steam (loop-safe), porthole glow, console
glows, **the projector's soft cone + hot lens core from 644** (fk beam), motes in it. Tune the three looks to RULE 3 (faces warm + clean).
Check the watermark corner in every bathroom + booth camera incl. glides (inWatermarkOf, still variant).

### b. INTERIOR / PROPS (sandbox mi_interior)
Musts (body.ts header is the spec): **THE GLASS** (sheen, steam edges, the wiped patch from 96-108 growing only, **THE GAP veil = glassAt.veil**
on the gap frames only, never black); **THE VISION SWITCH** ("ON | OFF" plate >= 6 % in C3switch, lamps, the lever in the screen plane, red
grip at switchGrip); **THE EYE-WINDOW** (his live face, pupils at `view`, the 8-blade iris shutter, the projected next frame on the closed
iris from 652); **THE PROJECTOR** (stand on the floor, spinning reels from 644, the red-knobbed ON lever); **THE LIGHTBOX + FILM STRIP**
(three big frames with tiny painted BEAN faces, the black gap frame snipped -> bin, the copy slides in, tape); **THE CLOCK** (no numerals, the
stalled bending second hand 816-862). Small props: plain sink items, booth clutter; nothing in the opening, the watermark corner or on
BEAN's / the editor's spots.

### c. CAST + FX (sandbox mi_cast)
Musts (cast.ts + fx.ts headers are the spec): BEAN's whole performance incl. **frame 0 == 1076** (hookAt at 0 / endAt at 1076), **THE GAP
pupils** (`h.R = 0` is the rough: make "pupils gone, lids unchanged" draw cleanly), the "you" point (hand law), hands-on-hips, the zips,
brushing / duck / gargle (hard snaps 902 / 914), **THE SPLICED FACE** (the rough clips two rlBean draws at the nose bridge: build it properly:
the seam through the nose bridge, the tape with sprocket notches, the top half shifted MEME_SHIFT, readable on the cut frame 930), the FOLLOW
sign SMALLER (inside the opening, >= 6 %), the poof; the FRIEND / OPERATOR / EDITOR from float's crew with hands ON body's grip points.
FX: speed lines + boing (no letters), ear steam, clunk / clack / snip stars, sweat, the splice flash (902 / 914), the falling scrap, the poof.

### Cam pass (lead, second wave)
Every key word on a still camera, framings against the merged sets + cast; **C2friend is a known weak point** (the room between BEAN and the
mirror is only 0.85 m deep: BEAN fills the frame and overlaps the friend; may need FRIEND_L / DOOR_Z moved back or a wider lens); C1hook bulb
columns vs frame edges; CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/saccade-short/audio/mix.wav, muxed by out/runmirror.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/float-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py) into **/home/user/saccade-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand / studio jingles, no
  film-studio logo stings, OS or notification sounds. ORIGINAL synthesized music + SFX only.
- Retarget build.py to FPS 30, **TOTAL 1076, DUR 35.8667 s, N = 1721600 samples, 48 kHz stereo**, and assert `TOTAL * SR // FPS == N == 1721600`.
- Voice = ../voice/voice.wav (34.85 s, 48 kHz MONO, centred). Use voice.wav / words.json, **NOT voice_raw.wav / words_raw.json**; the 1.0 s
  pause is already in it (before "Now the weird part" ~592-644). Words from ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1721600 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb, stem_hit. Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1721600).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word: eyes
move, try it, mirror, left eye, right eye, can't, friend, jump, brain, vision off, three times a second, now the weird part, gap, what comes
next, clock's first second, too long, edits your life, never notice, cut, follow.

**Cuts and the loop:** cut everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 353, 457, 888, 930, 984, 1076]; plus a short
film-splice "tk" on the LIFE jump-cuts 902 / 914). **THE LOOP:** the last 0.3 s flows into frame 0's sound: frame 0 = the bathroom bed (a
soft tiled room tone, a faint drip, the bulbs' tiny warm hum) + the theme's pickup + a suspicious "squint" creak; the step-up + lean
(1046-1076) lands straight into it. No hard tail, no fade to silence.

**THE CONCEPT FOR THE SOUND: "AN OLD FILM REEL / AN EDITING ROOM."** Motifs (own compositions):
1. **THE GAP (the signature SFX):** a TAPE DROP-OUT: on every saccade of shot 1 the music + room tone dip for the 3 gap frames (a quick
   -12 dB notch with a soft "tk" splice click and a tiny pitch wobble), then snap back: the audience HEARS the cut they can't see. Never
   over a spoken syllable's onset (duck less if a word starts inside).
2. **THE ZIP:** a springy "boing" (a short rising-falling bendy pluck) per zip in shot 2, alternating pitch left/right (pan +-0.3).
3. **A playful film-reel theme** (pizzicato strings, a soft projector-clatter rhythm (a muted 8th-note ticking shaker), celesta, a light
   clarinet lead; own melody) in the bathroom; a busier, clicky "control booth" variant in shot 3; a warm, glowing reprise after THE TURN; a
   tiny blissful "brushing" ditty for LIFE; for THE MEME a sudden stop + a sustained horror string cluster under a still-happy music-box
   ditty (the two halves of the face, two halves of the music); a warm reprise for FOLLOW.

Sound worlds: the bathroom (tiled room tone, a slow drip from the tap (seeded, sparse), faint steam hiss, distant evening birds behind the
frosted window); the booth (a warm machine-room hum, console blips, relay clicks, the porthole's faint outside air); the projector (a steady
rattling film-gate clatter + fan whirr from 644).

**THE PAUSE (592-644) IS NEAR-SILENT:** the frenzy music STOPS on the last OFF (586-590); 592-642 only the booth hum (low), the operator's
soft panting (synth breath, 2 puffs per second) + the editor's knuckle crack (628) + a tiny lever creak as he reaches (636-642). No melody.
**644: the projector CLACK + lamp "whoomph" + the film rattle starting + a warm pad blooming** (the light turn's sound), then "Now".

| frame | cue |
|---|---|
| 0-62 | the bath bed + the theme pickup (already sounding at 0 for the loop); a suspicious squeaky "creak" on the squint (0-10) + tighter on "eyes" (34); a sniff (41) |
| 63-90 | "Try it": a cheeky pluck on the point (63) + a wink "tink" (73) |
| 88-108 | the hop back "boing-hop" + land "thup" (104); the steam-wipe SQUEAK-squeak (96-108: two circular rubs on glass) |
| 138-310 | a concentrating tiptoe theme (sparse); **THE GAP drop-out on every saccade: 147, 198, 226, 236, 272, 280, 288, 296, 304, 317**; the "huh?" bassoon question (206-220, no voice); rising strain pizzicato 267-310 |
| 317-352 | "can't": a deflated trombone-ish "bwomp" (own synth) + two kettle-whistle ear-steam puffs (321-345) + foot taps |
| **353** | HARD CUT THE FRIEND: the theme brighter; the friend's curious "hm?" peek squeak (356-372); **boing zips at 388, 398, 408, 418, 428, 436, 444, 450**; the friend's SNORT (412) + muffled giggles -> laughing wheeze (428-456), ducked under the words |
| **457** | HARD CUT THE BOOTH: the booth variant + hum; the operator's grab "hup" (472-486); wind-up whoosh (488-494) |
| **497** | **"off": a big switch CLUNK + the iris shutter "shk"** (a dry metallic snap) + the eye-window's light "fwmp" down; ON "click" + iris open "shhp" (503); OFF/ON pairs 511/515, 519/523 |
| 554-590 | **THE FRENZY: CLUNK-shk / click-shhp at 556, 566, 576, 586 (3 per second) + a frantic accelerating theme + sweat "flicks"**; the last OFF holds |
| **592-643** | **THE PAUSE (see above)** |
| **644-668** | **THE TURN: CLACK + whoomph + film rattle + reels spin-up + warm pad bloom**; the next frame "paints" on with a soft glassy shimmer (652-668); the operator's stunned "oh" (648) |
| 662-796 | the editor's footsteps (662-690); the tap "tok" on the black frame (700) + an ominous low cello note under "gap" (707); **the scissors SNIP-snip (736-742)**, the frame's flutter + bin "plink" (760), the slide "shff" (750-768), **the TAPE rip + press "thup" (764-774)**, a satisfied "ta-da" pluck (776) |
| 797-887 | the clock's steady soft TICK every 30 frames (from 460, under everything in shot 3, ducked); **the first tick after the glance (816) is a stretched, slowed "tiiiiiick" (a long time-stretched creak, 816-862, pitch sagging) + a wobbly rubbery tone**, then normal ticks 862, 882; the operator's "huh?" (840-870, synth hum) |
| **888** | HARD CUT LIFE: a blissful brushing ditty + toothbrush scrub (4 Hz) + a hummed tune (synth); **902: a film-splice "tk" + a rubber-duck SQUEAK**; **914: "tk" + a gargle "glglgl"** |
| **930** | **HARD CUT THE MEME: the music stops dead; a horror string cluster swells under a still-tinkling happy music-box loop + the brushing scrub continuing; the stare "dun" (948); "cut" (961): a sharp scissors SNIP + a tiny paper flutter for the falling scrap**; CUT DEAD at 984 |
| **984** | HARD CUT FOLLOW: the theme's warm reprise; the sign "bloop" + sparkle (984-994); the eye-flick "tink" (1014); THE LOOP: the sign POOF (1040-1046: a soft "pff" puff), footsteps up to the glass (1046-1062), the suspicious squint creak building into frame 0's sound (1062-1076) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts + the two LIFE snaps (902,
  914) + THE GAP's pupils (designed: 3 frames gone).
- **THE PAUSE (592-644):** a still camera from 620; only the operator's panting + the editor's reach move.
- **THE LOOP 1075 -> 0:** every module draws as a function of the global frame (hookAt / endAt). Frame 1075 + 1 == frame 0. Periodic motion
  uses cyc() (1076 has no useful integer period).
- **Camera clearance:** the camera is never inside geometry; only BEAN's "bean" cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points). Cast and body / props / sets BOTH read story; never offset one locally.
- **Characters fully in frame on the key words** (see Key reads).
- **No sun-shadow seams on faces.** No hard lightfx edge anywhere. No haze over a character or a label. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps (except 902 / 914); finger poses blend per joint; holds end on a readable, funny face.
- No z-fighting. Transparent effects on NOINK. Deterministic: pure functions of (id, t); seeded randomness only. frustumCulled = false on big or
  animated meshes. Textures <= 2048; canvases redraw only when their content changes.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.mi.json 2>&1 | grep "sandboxes/mi_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/mi_<name>/index.tsx COMP=MirrorShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/mirror/<name>/x_ <frames> 0.4`
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"700":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting. Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 20, 36, 44, 63, 66, 73, 88, 96, 104, 108
  - test: 138, 147, 148, 150, 198, 199, 210, 226, 236, 272, 290, 304, 317, 325, 340, 352
  - friend: 353, 365, 389, 399, 412, 430, 456
  - booth: 457, 480, 492, 496, 497, 500, 504, 556, 570, 590, 600, 620, 640, 644, 648, 656, 668
  - splice: 688, 700, 707, 739, 750, 760, 768, 774, 788
  - clock: 806, 814, 830, 856, 862, 887
  - life: 888, 901, 902, 913, 914, 929
  - meme: 930, 940, 948, 961, 970, 983
  - follow: 984, 990, 1000, 1014, 1023, 1040, 1043, 1046, 1054, 1062, 1070, 1075 (vs 0)
- **Budget** ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact positions or
  contracts you changed or added.
