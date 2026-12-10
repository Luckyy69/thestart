# "Floating Arm" (THE KOHNSTAMM PHENOMENON: PUSH, LET GO, AND YOUR ARM RISES BY ITSELF): build brief (shared by all agents)

Bean Stories short. Vertical cartoon science short, 39.53 s (TOTAL **1186 frames @ 30 fps** = `FLOAT_FRAMES`; voice 38.52 s, the last word
"facts." ends at frame 1152, then a ~1.1 s loop tail), final render 2K (1440x2560). Comp **FloatShort**, folder **src/videos/float**, sandbox
prefix **fa**, typecheck config **tsconfig.fa.json**, render script **out/runfloat.sh**. TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.

This skeleton is a copy of the FINAL "Muscle Rumble" (src/videos/rumble, brief RUMBLE_BRIEF.md). **READ THE QA FIRST:
/home/user/lookmatch/RUMBLE_QA_A.md + RUMBLE_QA_B.md + GHOST_QA_A.md + GHOST_QA_B.md and the "Lessons" below. Every finding there is a
mistake you must not repeat.**

It shares rumble's post chain, look/light system, captions (+ the `strong` halo), watermark, BEAN and every kit (cast_rl_limb + cast_rl_bean +
**cast_tn_hand (THE finger-level hand)** + cast_tn_head / cast_tn_kit / cast_tn_props; fx_*, props_*, body_*, lightfx_kit, sets_ghkit (the room
kit), sets_kit). Dropped from the copy (rumble-only): sets_garden / sets_arm / sets_lab / sets_ear / sets_stage, sets_mrtex, sets_gdtex,
body_mr*, cast_mr_chars. **READ-ONLY sources to copy from (under your own prefix `*_fa*`)**: src/videos/rumble FINAL (cast.ts: the BEAN plan,
safeTurn, mixArmS, the FOLLOW sign + the loop; cast_mr_chars.ts: the crew = the operator / auctioneer / bidders starting point; sets_lab /
sets_stage + sets_ghkit: rooms; lightfx_place.ts: LabFx / StageFx / GardenFx; fx.ts; body_mr*.ts: machine building).

House style: flat bean-head characters (Canvas2D cards with ink outlines) in a colourful, contrasty, painted three.js 3D world with black ink
lines. Family-friendly. The control room + the shoulder bay are cosy cartoon PLACES inside his head, never real anatomy (no gore; the
"shoulder" is a friendly striped muscle pillow over a ball joint).

**Every character is GENERIC.** THE OPERATOR = a tiny generic bean in a cream lab coat + a little headset (no letters). THE AUCTIONEER = a
generic bean in a dark suit + a red bow tie with a wooden gavel. THE BIDDERS = generic seated bean silhouettes. THE GIRAFFE = a friendly
cartoon giraffe with a red bow (no mascot / brand likeness). No real people, logos, brands, product names, auction-house names or platform UI.
The FOLLOW sign is a generic pink pill on a pole.

Production rules: ZERO glitches (it renders unattended). **Backgrounds SHARP, not blurry.** **Emoji are DRAWN, never typed.**

On-screen text, spelled exactly (the list is EXHAUSTIVE: no other words anywhere): **PUSH** (the timer dial + the lever plate), **ARM**,
**MUSCLES**, **BRAIN** (the three tags), **SOLD!** (the bubble), **FOLLOW** (the sign). (Drawn tick marks, "!" squiggles, stars and sparkles
are allowed; NO "?" lettering.) The placeholder labels in the skeleton ("WINDOW", "PORTHOLE", "OPERATOR", "AUCTIONEER", "BIDDER",
"GIRAFFE") must ALL be gone at merge.

Watermark + captions are ON (common/Watermark.tsx + common/Captions.tsx, wired in Float.tsx): CAP_Y per range, CAP_WORDS snaps the cut words
onto the cuts, `CAP_ISSUES` stays empty, CAP_OFF is EMPTY (THE HOLD 530-589 simply has no spoken word: the caption is gone there by itself),
`strong` halo everywhere. Cuts: **302, 509, 779, 844, 1054, 1101** (story CUTS).

**The director standard (/home/user/templates/director_standard.txt) applies:** a scroll-stopping frame 0 (no intro), build-up, escalation,
a payoff, a SEAMLESS LOOP (1185 flows into 0), perfect character consistency, anticipation / impact / follow-through, deliberate comic pauses
with no jitter, background gags + secondary animation (EXCEPT in THE HOLD), SFX on every impact, music never over the voice, no black frames,
no accidental hard cuts, all text spelled right + readable. Its **OVERRIDE wins: the watermark, the captions and the "Follow for more weird
body facts" ending STAY.**

## CHANNEL SAFETY (the HIGHEST priority, above everything else)
- **No obscene hand pose in ANY frame, flips + blends included.** Never a lone upright middle finger; **NO single raised / pointing finger at
  all in this short.** Use `safeTurn` + rumble's hand code (cast_tn_hand, per-joint blends: the middle finger never leads).
- **THE FLOATING ARM rises SIDEWAYS (abduction, in the screen plane): STRAIGHT, relaxed, the OPEN hand, four fingers TOGETHER, palm down / out**
  (the palm toward the lens, tilted ~30-45 deg to the floor, a soft drooping wrist). NEVER edge-on, never one finger. `heroUp(id, t)` (story)
  is its angle in EVERY module.
- **THE DOORFRAME PUSH:** the arm HANGS STRAIGHT at his side and the **BACK of the open hand presses OUTWARD against the jamb** (fingers
  together pointing DOWN; drawn 3/4 toward the lens so it never collapses to a stick).
- **No lewd or phallic props: nothing long near the groin, never rounded skin-coloured protrusions.** The snack is a TRIANGLE SANDWICH (never a
  hot dog / banana / baguette); the goo is AMBER; the deltoid pillow is striped RED; the giraffe's neck stays above shoulder height of every
  character except where its chin rests on BEAN's HEAD; the lever is a brass lever with a red knob held at chest height, never at the hips.

## THE MECHANIC (everyone must understand it)
The viewer DOES IT LIVE. Line one: "Your arm can move all by itself." "Stand in a doorway... and press the back of your hand hard against the
frame. Keep pressing while I talk." The viewer pushes through the brain explanation (THE CONTROL ROOM: the brain's PUSH lever, yanked ON,
the signal running down the nerve cable to the shoulder, and the longer you push, the more it gets STUCK ON: goo over the lever), then **THE
HOLD (530-589: "Keep going..." + 1 s of silence)**, then "Now step out... and let your arm go loose. Is it floating up?" (it IS: the
Kohnstamm phenomenon). "You're not doing that. Your brain is still sending the push... even though you stopped." **THE TWIST: "It's your
arm... your muscles... your brain. But it's not your choice."** Facts: /home/user/float-short/SCRIPT.md (Kohnstamm 1915; De Havas, Gomi &
Haggard 2017; Ghosh, Rothwell & Haggard 2014).

**THE PUSH TIMER** (a big kitchen-timer dial on a floor stand, "PUSH" on its face) keeps the viewer pushing: it pops up at 138-146 (after the
camera lands on the doorway) and its orange ring fills **150 -> 588** (story timerK) right through the control room cut-away; full + DING at
588; "Now" 589. THE HOLD is sacred: a STILL camera, BEAN straining (only his two-drawing shiver + sweat), the ring creeping, no idle gags, the
sound near-silent.

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** line one is a strange, PERSONAL, CHECKABLE fact: "Your arm can move all by itself." The viewer TRIES IT (107-718) and it
   climbs to ONE twist: **it's your arm, your muscles, your brain... but it's not your choice.**
2. **CAMERA:** few cuts. Travel, LAND, then the key word on a STILL camera:
   - **"itself" 40, "doorway" 121, "frame" 203, "push signal" 332-340, "shoulder" 358, "stuck" 466, "loose" 644, "floating" 675, "stopped"
     859, "arm" 960, "muscles" 986, "brain" 1019, "choice" 1075** all land on STILL cameras.
   - Glides are **>= 18 frames, eased, the subject in frame on EVERY frame: no whips.** No camera kick in THE HOLD.
   - 6 HARD CUTS: **302** "Your brain" THE CONTROL ROOM, **509** "Keep going" back to the doorway, **779** "Your brain is still" THE CONTROL
     ROOM, **844** "even though" THE BENCH, **1054** "But it's not your choice" THE MEME (in), **1101** "Follow" (meme out). No dissolves.
   - THE LOOP: 1185 flows into 0 (camera C7follow -> C1hook(TOTAL) == C1hook(0); endAt(1186) == hookAt(0); heroUp(7, 1186) == heroUp(1, 0) == 48).
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - THE HALLWAY: the late-afternoon low sun through the window (screen-left), long shadows, blue shade in the corners + the next room, the
     warm floor lamp + sconce as fill.
   - THE CONTROL ROOM: the low sun through the porthole + console lamps; THE SHOULDER BAY below in blue shade + haze, a warm work lamp.
   - **THE TURN "Now the weird part" (899, THE BENCH, C5snack STILL): his floating hand BUMPS the floor lamp's PULL-CHAIN (897-900): CLICK,
     the lamp dies (900-903) and the hall drops from cosy lamp-light into a deep orange SUNSET through the window (LOOK_RAMPS hall -> sunset
     900-916): long dramatic shadows, deep blue shade, a feathered sun beam through haze. Cause (his own arm + the lamp + the window) and
     effect in ONE frame.**
   - THE MEME: the auction room's warm gold chandelier light. FOLLOW = exactly the hook's "hall" light.
4. **FACES:** one feeling per line. THE MEME appears ONLY at 1054-1100.
   - **HARD CUT in at 1054 ("But it's not your choice"), out at 1101 (HARD CUT, no fade).**
   - **THE AUCTION:** BEAN in the front row of a posh auction room; his floating arm is UP (= a BID, open hand, fingers together); the
     auctioneer BANGS the gavel (1061): "SOLD!"; the LOT he just bought is a LIVE GIRAFFE (a red bow) that swings its head down and rests its
     CHIN on his head (1076 "choice"), chewing. **THE MEME FACE (from the cut frame): a huge CLENCHED-TEETH FORCED GRIN (all teeth), PINPOINT
     pupils, one eye TWITCHING, the colour DRAINING from his face top-down (pale blue), a fat sweat drop.**
   - **New:** do NOT reuse rumble's tongue-out rock star, ghost's see-through horror, shower's diva, twonose's deadpan mugshot, ruler's swoon,
     eigengrau's head lid, swallow's sunglasses, nose's cross-eyes, onion's tear fountains, blind's hands-on-cheeks, finger's x-ray bones or
     headrush's toilet strain.

## Lessons (rumble + ghost QA, binding)
- **HAND SAFETY IS THE TOP PRIORITY** (see CHANNEL SAFETY). Check every hand pose AND every in-between at 0.4 scale. No edge-on hand flips
  (the push hand -> the float hand switch at 589-596 goes through safeTurn).
- **Hands sit ON their grip points** (QA: workers' hands off the rope): the operator's hands ON the knob (`leverKnob(brainAt.lever)`), the
  auctioneer's fist ROUND the gavel handle, BEAN's back of the hand ON the jamb (JAMB_PUSH_L), his fingertips ON the chain bead (CHAIN_L at
  897-900), the FOLLOW pole IN his floating hand's grip, his right palm ON the left elbow (frame 0).
- **Arms never tangle across the chest** (frame 0's right palm on the left elbow = the one allowed cross: a clean diagonal below the chin).
  Both forearms always drawn, continuous from the sleeves.
- **Faces never cropped** (C5brain, C5musc: the whole head + hair tuft; C6sold: BEAN's head + the giraffe's head both whole).
- **Frame 0 is a scroll-stopper and its IDEA must read:** BEAN BIG (~60-65 % of the frame height), CENTRED, FULLY IN FRAME (>= 80 px clear of
  every edge incl. the floating hand), the arm clearly UP by itself while his other hand pushes it down, the baffled face.
- **Slates / signs / labels never pop in over faces;** they appear only after the camera LANDS (the timer 138 after C1door lands at 118; the
  tags 952 / 984 / 1016 on still cameras; SOLD! 1062 on the still C6sold; the meme must read on its CUT frame 1054).
- **Signs have poles or handles** (the FOLLOW pill on a pole IN his hand; the timer on its floor stand; the tags on strings); **labels >= 6 %
  of the frame height, never blocked, no stray letters.**
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 190-300 at 1440x2560 (incl. glides).
- **No hard light-shaft lines** (every beam feathered). **No floating box sets, no flat-card set edges** (every room closed). **Every set has a
  VISIBLE light source** (the hall window + lamp + sconce; the porthole + console lamps + the bay work lamp; the chandelier). **No placeholder
  boxes left in.** **No blurry backgrounds.**
- **No dark disc / halo round heads** (rumble QA: lightfx face guards must only subtract light, never paint darkness). **No haze veil over a
  character.** No near-lens fly-bys.
- **No 1-frame pops between state branches;** no floating sign or pop at the loop (the sign falls OUT of the frame bottom 1134-1148, gone
  before the glide ends); no z-fighting flicker (runner rug, carpet, labels >= 1-2 cm off their boards).
- **CUMULATIVE things only GROW** (the goo once set; the timer ring; the tags once popped; the lamp once off).
- **THE LOOP is seamless (1185 -> 0)** and **1186 = 2 x 593 (593 is prime): NO integer period divides it.** Every periodic idle in a looping
  shot (1, 7, and anything on screen at 0 / 1185) uses `cyc(f)` / `cycSin(f)` (LOOP_N 32 cycles = RING_P 37.06 frames) or is still at both 0 and
  1186. `pair()` alternation is NOT loop-safe: never in frame 0's pose (the push shiver starts at 149).

## Read first
- **Script / facts:** /home/user/float-short/SCRIPT.md. **Words:** /home/user/float-short/voice/words.json -> **words.ts** (generated by
  src/videos/float/genwords.py; 103 words). Exports W / WE (s), WF / WEF (frames); repeats suffixed (`your2`.., `push2`, `brain2/3`, ...).
- **Timeline + contracts: src/videos/float/story.ts** (the header, BEAT (every gag frame), SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, **heroUp**, the
  state functions (frame ranges in their doc comments), the BODY + HAND CONTRACT, the contract points per place, FA_PAL (+ compat palettes),
  CAMS + KICKS + dofAt). Key everything off these. NEVER hard-code seconds.
- **world.ts** (lead): calls Sets, Body, Props `.update(id,t,f,cam)` and LightFx `.update(id,t,f,cam,sunDir,look)`, then `castAt()` + `fxAt()`
  cards. Card near-cull at 0.6 m EXCEPT keys starting "bean". No character card receives sun shadows; a key containing "|noshadow" casts none.
- **Float.tsx** (lead): the 3D layer, captions (CAP_Y), watermark.
- **One timeline:** hookAt (1) -> brainAt / pulsesAt (2) -> doorAt (3) -> brainAt (4) -> snackAt (5) -> memeAt (6) -> endAt (7) -> frame 0;
  timerAt (1, 3) and heroUp (every BEAN shot) run across them.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER (boxes, labels, phFig figures, a rough BEAN) with a detailed BUILD header. Read
  your headers: they are part of this brief. **The first-pass cameras are rough:** frame your work against the CONTRACT points.

## Places (separate world offsets; full layout in story.ts + sets_layout.ts HALLD / BRAIND / AUCD)
| place | origin | what |
|---|---|---|
| `home` THE HALLWAY | HOME (0,0,0) | a closed painted hallway along x (HALL_X0 -4.2 .. HALL_X1 3.2, back wall HALL_BACK_Z -0.5, ceiling 2.7); THE DOORWAY at DOOR_X 0 (inner half-width 0.42, height 2.05) into a lit next room (back NEXT_BACK_Z -3.6); BEAN_L (0.12, 0, 0.35) = hook / float / follow spot; PUSH_BEAN_L (0.12, 0, -0.5) in the doorway; JAMB_PUSH_L (0.42, 0.47, -0.5) the jamb push point; TIMER_L (-0.55, 1.36, -0.05) r 0.23; the window WIN_L (-1.95, 1.72) 0.8 x 1.0; the bench BENCH_L (-1.85, 0, -0.22) + SEAT_L; the floor lamp LAMP_L (-1.0, 0, -0.2), shade LAMP_SHADE_L, **chain bead CHAIN_L (-1.22, 1.16, -0.2)**; the sconce SCONCE_L |
| `brain` THE CONTROL ROOM | BRAIN (1000,0,0) | the balcony (floor 0 from BR_X0 -2.4 to the rail BALC_EDGE_X 0.95, back wall BR_BACK_Z -1.8, ceiling 2.6), the porthole PORT_L; THE PUSH LEVER at LEVER_L (0.15, 0, -0.45) (pivot 0.42, arm 0.78, knob r 0.085; angle OFF 0.55 -> ON -0.6 rad, `leverKnob(k)`); THE OPERATOR at OP_L (OP_SC 0.55); THE NERVE CABLE along CABLE_PTS over the rail + down into THE SHOULDER BAY (floor BAY_Y -3.2, far wall BAY_X1 4.2); THE SHOULDER at SHOULDER_L (1.75, -2.35, -0.6), DELTOID_R 0.45, the arm beam lifting by BEAM_LIFT 0.35 rad; `cablePt(u)` |
| `auction` THE AUCTION ROOM | AUCTION (2000,0,0) | a closed posh room (back AUC_BACK_Z -4.2, half-width 3.8, ceiling 5.6), the riser (RISER_H 0.45, front RISER_Z -1.6), the podium PODIUM_L (1.35, 0.45, -2.0) + the sound block BLOCK_L, THE AUCTIONEER at AUCT_L (AUCT_SC 0.95), THE GIRAFFE at GIRAFFE_L (0.45, 0, -1.0) (~4 m), the chandelier CHANDELIER_L, chairs in rows CHAIR_ROWS (0.4, 1.35, 2.3) x CHAIR_DX 0.62; BEAN's seat AUC_SEAT_L (-0.55, 0.5, 0.4); the bidders at `BIDDER_SEATS` (only |x| > 1 m: never blocking BEAN / the podium / the giraffe) |

## Shot table
| # | frames | place | look | cameras (CAMS; STILL = holds) | contract / what must read |
|---|---|---|---|---|---|
| 1 | 0-301 | home | hall | C1hook STILL 0-96 -> glide -> C1door STILL 118-302 | frame 0 = the arm floating up under his pressing palm, baffled; the BOING on "itself" 40 + the shove down; the lens + open-palm offer (84-100); the hop BACK into the doorway (108-118, "doorway" 121); the timer pops 138-146; the back of the hand meets the jamb (thunk 149) + the PUSH (149-302); ring filling from 150 |
| 2 | 302-508 | brain | brain | C2lever STILL 302-336 -> glide down the cable -> C2shoulder STILL 354-392 -> glide -> C2stuck STILL 412-509 | the operator grabs + yanks the lever ON (318-332, "push" 332); the first PULSE along the cable (336-356, "signal" 340); it hits the SHOULDER (358): puff + glow + the arm beam lifts; the goo creeps 397-466; "stuck" 466 the goo SETS; the vain tug 470-508 |
| 3 | 509-778 | home | hall | C3door STILL 509-596 (**THE HOLD 530-589 inside**) -> glide -> C3float STILL 624-779 | MAX strain at the jamb, the ring creeps to full + DING 588; relief 589, the hop OUT 598-612; arms shaken, the LEFT arm limp ("loose" 644); THE FLOAT 660-778 ("floating" 675: smooth, sideways, open hand); amazed; "not me" shrug 722-740 |
| 4 | 779-843 | brain | brain | C4hang STILL | the lever still ON in its set goo, glowing; the operator HANGING off the knob, feet off the floor; pulses still running |
| 5 | 844-1053 | home | hall -> sunset (900-916) | C5snack STILL 844-930 -> C5arm STILL 950-964 -> C5musc STILL 982-996 -> C5brain STILL 1014-1054 | BEAN chilling on the bench with a triangle sandwich while his arm floats up ("stopped" 859); **THE TURN: his fingertips bump the lamp chain 897-900, CLICK, lamp off, sunset**; freeze + realisation; ARM tag 952 ("arm" 960); MUSCLES glow + tag 982-992 ("muscles" 986); BRAIN glow + tag 1014-1022 ("brain" 1019) |
| 6 | 1054-1100 | auction | gala | C6sold STILL | THE MEME: the bid arm UP, the gavel BANG 1061, SOLD! 1062; the giraffe's chin lands on his head 1076 ("choice" 1075); the meme face from 1054 |
| 7 | 1101-1185 | home | hall | C7follow STILL 1101-1144 -> glide -> C1hook STILL 1166-1186 | the FOLLOW sign pops UP in his floating hand 1101-1113 (held HIGH, screen-right, never across his face); the shrug; THE LOOP: the sign drops STRAIGHT DOWN out of frame 1134-1148, his right palm back on the elbow 1144-1152, the arm pushed down then drifting back up (heroUp 48 at 1186), baffled = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
your 0 · arm 8 · **itself 40** · try 83 · it 92 · stand 107 · **doorway 121** · press 149 · back 161 · hand 176 · hard 184 · **frame 203** · keep 239 ·
talk 266 · **CUT 302 your** · brain 308 · sending 320 · **push 332** · **signal 340** · **shoulder 358** · longer 397 · push 411 · signal 450 ·
**stuck 466** · on 474 · **CUT 509 keep** · going 516 · [THE HOLD 530-589] · now 589 · step 596 · out 604 · let 624 · arm 634 · **loose 644** · is 665 ·
**floating 675** · up 686 · you're 719 · doing 731 · that 738 · **CUT 779 your** · brain 785 · still 796 · push 814 · **CUT 844 even** · **stopped 859** ·
**now 899 (THE TURN)** · weird 909 · part 918 · it's 948 · **arm 960** · **muscles 986** · **brain 1019** · **CUT 1054 but** · not 1064 · **choice 1075** ·
**CUT 1101 follow** · facts 1138 (ends 1152).

Caption word gaps (CAP_Y may change ONLY inside these): 57-83, 98-107, 139-143, 216-239, 279-302, 374-388, 424-433, 482-509, 529-589,
615-618, 657-665, 693-719, 749-779, 827-844, 873-899, 929-948, 972-980, 1005-1013, 1032-1054, 1089-1101.

## Key reads (at phone size; check in the named cameras)
- **Frame 0 (C1hook):** BEAN ~60-65 % of the frame height, centred, fully in frame; the LEFT arm clearly floating up sideways (open hand,
  fingers together), his RIGHT palm on top of the elbow pushing down, the baffled face. Reads in 0.5 s: "my arm is rising by itself".
- **C1door / C3door:** the whole door frame, BEAN in it head-to-toe, the BACK of his hand ON the inner face of the screen-right jamb (the
  contact must read: a squash + the strain lines), the PUSH timer whole with "PUSH" >= 6 % and the ring readable; never over his face.
- **C2lever:** the operator's both hands ON the knob, the PUSH plate >= 6 %, the cable start. **C2shoulder:** the pulse arriving + the deltoid
  puff + the beam lift. **C2stuck:** the gummed lever (amber, glossy) + the operator's tug.
- **C3float:** the WHOLE floating arm up to 85 deg + the hand >= 80 px inside the right edge, his head whole, a calm wall behind.
- **C5snack:** BEAN seated + the floating arm + the lamp + its chain + the window in ONE frame (THE TURN's cause + effect). **C5arm / C5musc /
  C5brain:** each tag >= 6 %, never over his face, its string attached to its thing.
- **C6sold:** on the CUT frame 1054 the meme reads: BEAN's forced grin + the arm up + the auctioneer + the giraffe; then the bang, SOLD! (>= 6 %,
  never over a face), the giraffe's chin ON his hair at 1076.
- **C7follow:** FOLLOW >= 6 %, IN his floating hand, beside + above him, never across his face.

## Contract exports (code against these names; the lead merges)
- **story.ts:** FPS, TOTAL (1186), MIX_SAMPLES (1897600), BEAT, SHOTS, CUTS, XFADE (none), LOOK_RAMPS, SUN_FROM, HOLD, CAP_OFF, LOOP_N,
  RING_P, cyc, cycSin, shotAt, inHook, inHall (= inGarden = inRoom), inPlace, layersAt; places HOME/HALL, BRAIN, AUCTION; helpers keys,
  along3, polyLen3, beat2, pair, loopF, ringPh, glintPh, popAt, grow, hash2, smooth, glide, clamp01; **heroUp** (the floating arm's angle,
  degrees); state: **timerAt / timerK (TIMER_F0 150, TIMER_F1 588), hookAt, brainAt (TUG_P), pulsesAt (PULSE_P, PULSE_T), doorAt, snackAt,
  memeAt, endAt**; the body + hand contract; contract points (HALL_*, DOOR_*, NEXT_BACK_Z, BEAN_L, PUSH_BEAN_L, JAMB_PUSH_L, TIMER_L / R,
  SCONCE_L, WIN_L / W / H, BENCH_L / W / D / H, SEAT_L, LAMP_L, LAMP_SHADE_L, CHAIN_L, NOSE_L, EARS_L, HANDS_L, SUN_BEARING, SUN_EL_GOLD;
  BR_X0, BALC_EDGE_X, BR_BACK_Z, BR_FRONT_Z, BR_CEIL, BAY_Y, BAY_X1, PORT_L, LEVER_L, LEVER_PIVOT_Y, LEVER_LEN, LEVER_KNOB_R, LEVER_A_OFF / ON,
  leverKnob, OP_L, OP_SC, CABLE_PTS, cablePt, SHOULDER_L, DELTOID_R, BEAM_LIFT; AUC_BACK_Z, AUC_HW, AUC_CEIL, AUC_FRONT_Z, RISER_H, RISER_Z,
  PODIUM_L, PODIUM_H, BLOCK_L, AUCT_L, AUCT_SC, GIRAFFE_L, GIRAFFE_SC, CHANDELIER_L, CHAIR_ROWS, CHAIR_DX, CHAIR_SEAT_H, AUC_SEAT_L,
  bidderSeat, BIDDER_SEATS), beanSoles, operatorSoles; FA_PAL (+ compat palettes); camAt, CAMS, KICKS, dofAt.
- **Float.tsx (lead):** FloatShort, FLOAT_FRAMES, CAP_ISSUES.
- **sets.ts / sets_layout.ts (a):** Sets, HALLD, BRAIND, AUCD, worldSun, rigAt (+ duskAt (0), inWatermark, inWatermarkOf).
- **looks.ts (a):** looks hall / sunset / brain / gala; LookDef, LOOKS, sunTravel, sunKeyOf, SUN_BEARING, SUN_EL (sun groups hall, brain, auction).
- **lightfx.ts (a):** LightFx, FK / fkAt (sunGlow, motes, haze, beam, lamps, nerve, spots); lightfx_place: HallFx, BrainFx, AuctionFx.
- **body.ts (b):** `timerDialAt(id, t)` -> {C, r, k, on, ding}, `leverAt` -> {knob, a, goo, glow, stuck}, `pulsePts` -> V3[], `deltoidAt` ->
  {C, r, puff, lift}, `Body`. **props.ts (b):** `blockAt` -> {C, bang}, `Props`.
- **cast.ts (c):** castAt, Who ("bean" | "operator" | "auctioneer" | "giraffe" | "bidder"), BEAN_SC, beanAt, operatorAt, auctioneerAt,
  giraffeAt, giraffeHeadAt, **safeTurn**, headAt, mouthAt, noseAt, **handAt (default "L" = the floating hand), fingertipAt, wristAt,
  beanShoulderAt**, gavelAt, headScr, signAt. **fx.ts (c):** fxAt.
- **Shared touch points** (both sides read story or the owner's export; never offset one locally): the back of BEAN's hand ON JAMB_PUSH_L
  (shots 1 + 3 push, from beanSoles + heroUp); the operator's hands ON `leverKnob(brainAt.lever)`; the pulses ON `cablePt(u)`; the deltoid at
  SHOULDER_L; BEAN's fingertips (cast `fingertipAt`) ON CHAIN_L at 897-900 (the chain's swing is sets'); the ARM tag on cast `wristAt`, the
  MUSCLES tag on `beanShoulderAt`, the BRAIN glow on `headAt`; the gavel ON BLOCK_L at 1061 (cast `gavelAt` / props `blockAt`); the
  giraffe's chin ON BEAN's head (cast `giraffeHeadAt`); the FOLLOW sign IN his floating hand.

## Looks (looks.ts; first pass in place)
| look | used by | what |
|---|---|---|
| `hall` | 1, 3, 5 (to 900), 7 | the late-afternoon window sun (bearing 225, el 11: behind-left), long shadows, blue shade, the warm lamp + sconce fill; faces warm + clean |
| `sunset` | 5 (900-916 on) | THE TURN: the lamp off, a deep orange sunset (same sun az / el: colour + strength only), deep blue shade, warm haze |
| `brain` | 2, 4 | the porthole sun (bearing 200, el 14) + console lamps; the bay in blue shade + haze |
| `gala` | 6 | the chandelier's warm gold key (bearing 70, el 48), deep red shade, punchy saturation |
**NOTE (a):** the hall sun comes from BEHIND the back wall: the placeholder shells cast NO sun shadows. Build the real window light (a window
cut in a shadow-casting wall so the sun patch + long window shadows land on the floor, or the place's own shader rig like rumble's lab).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/fa_<name>/videos/float/` (with videos/bridge and videos/common). The merge base
is /home/user/lookmatch/float_base.
- Edit ONLY your owned files. You may ADD files with your own prefixes.
- Do NOT edit story.ts, world.ts, Float.tsx, words.ts or genwords.py (lead-owned). If you need a state value story.ts lacks, derive it locally
  from W / WF / WE / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/float, src/videos/rumble or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | fa_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_hall**, **sets_brain**, **sets_auction** (placeholders), sets_ghkit, sets_ph, sets_kit, sets_tex, sets_btex, sets_wtex, sets_ftex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_cut, sets_tnmat), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder)) |
| b INTERIOR / PROPS + overlays | fa_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex, body_art, body_glyph, body_swkit, body_rl + your new body_fa*), `props.ts`, `props_*.ts` (props_tex, props_draw, props_sw, props_eg, props_rl, props_hand), `ov_*.tsx` (none planned; add only if needed) |
| c CAST + FX | fa_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_nb, cast_kit, cast_tn_hand, cast_tn_head, cast_tn_kit, cast_tn_props, ..., **cast_fa_chars** (placeholder) + your new cast_fa_*), `fx.ts`, `fx_*.ts` (fx_cam, fx_rl_draw, fx_draw, fx_pop, ...) |
| lead | (src/videos/float) | `story.ts`, `world.ts`, `Float.tsx`, `words.ts` (+ genwords.py) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox fa_sets)
State you read: snackAt (lamp, bump, click), LOOK_RAMPS, heroUp (nothing of yours touches the arm), the contract points. sets_hall /
sets_brain / sets_auction / lightfx / lightfx_place carry BUILD headers: follow them. Musts:
- **THE HALLWAY:** closed, warm, lived-in; THE DOORWAY with a solid, lit inner jamb face; the next room lit + calm (never a void, never busy
  behind his head); THE WINDOW = the visible sun (sky outside turns to a deep sunset in THE TURN); THE BENCH; THE FLOOR LAMP (bulb + shade
  glow die 900-903, no pop) + its PULL-CHAIN (bead at CHAIN_L, a damped swing from 899; still in shots 1, 3, 7); the sconce. Calm + static in
  THE HOLD (530-589) and equal at 0 / 1186.
- **THE CONTROL ROOM:** a cosy quilted room, curved consoles with dials + little wave screens (NO words, NO numbers), the porthole (low sun),
  console lamps, a brass rail, the drop into THE SHOULDER BAY (blue shade + haze, a warm work lamp, the far-wall gasket the arm beam runs into).
- **THE AUCTION ROOM:** wood panels, red velvet curtains, gilt frames (generic paintings), the chandelier (THE key light), the riser, gilt
  chairs (exactly at AUC_SEAT_L + BIDDER_SEATS), the ceiling visible above the giraffe.
- **LOOKS + LIGHTFX:** tune all 4 looks to RULE 3; the hall's feathered window beam + motes + lamp pool (lamps -> 0 at 900-903), THE TURN's
  sunset beam; the porthole shaft, the nerve glow, the bay haze; the chandelier glow. NOTHING moving in THE HOLD.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts`, `ov_*.tsx` (sandbox fa_interior)
See the body.ts + props.ts headers. Musts:
- **THE PUSH TIMER:** a red kitchen-timer dial (cream face, "PUSH" >= 6 % in C1door / C3door, a brass bell) on a floor stand (weighted foot ON
  the floor); the ORANGE RING fills clockwise with timerK (150 -> 588, linear, smooth: no per-frame stepping you can see); pops up 138-146
  (stand rises, dial springs open, overshoot); DING at 588 (bell wiggle + one eased white-gold flash); gone in shots 5 + 7.
- **THE PUSH LEVER:** brass base with the cream "PUSH" plate (>= 6 % in C2lever / C2stuck), a steel arm, a big red knob at `leverKnob(k)`;
  yanked ON 318-332 (overshoot 330), a base lamp lights; THE GOO: amber, glossy, blobby, creeping 397-466 (GROWS only), SETS on 466 (squelch
  wobble + flash), stays in shot 4; the lever's heat glow.
- **THE NERVE CABLE + PULSES:** a soft insulated warm-yellow cable with a cyan core stripe along CABLE_PTS (over the rail, down the bay wall)
  into the shoulder; glowing beads with comet tails at `cablePt(u)` for every u in `pulsesAt`; a little bulge as each passes.
- **THE SHOULDER:** the ivory ball joint under a striped red deltoid pillow (stitched seams), the striped sleeve beam out to the far wall;
  puffs + glows on 358, lifts by BEAM_LIFT (beamUp), held; shot 4 glowing with every pulse.
- **THE PODIUM + SOUND BLOCK:** carved wood, gold trim, a reading lamp (visible bulb), NO crest / words; the block at BLOCK_L jumps on 1061.
- Small hall props (a coat hook + scarf, a side table + plant): never near BEAN's spots or hips, never in the watermark corner, still.

### c. CAST + FX: `cast*.ts`, `fx*.ts` (sandbox fa_cast)
See the cast.ts + cast_fa_chars.ts + fx.ts headers. Expressions land 0-3 frames before their word. Musts:
- **BEAN = the rumble BEAN** (cast_rl_bean rlBean + rlHead + cast_tn_hand + cast_rl_limb; IDENTICAL in every shot, seated in 5 + 6).
  - **THE FLOATING ARM everywhere = `heroUp(id, t)`** (straight, sideways, open hand palm down/out, fingers together, never edge-on).
  - **Frame 0 / THE LOOP:** the arm at 48 deg drifting up, his RIGHT palm flat on the left elbow, baffled. The boing (40), the shove (48-62),
    phew, the lens + open-palm offer, the hop BACK (crouch 104-108, arc 108-118, squash 118-121).
  - **THE PUSH (1 + 3):** the back of the open hand ON JAMB_PUSH_L (a little squash of the hand where it meets the wood), lean, puffed cheeks,
    frown, the two-drawing shiver; shot 3 red + sweaty. THE HOLD: only the shiver.
  - **THE RELEASE + THE FLOAT:** relief, the hop OUT (598-612), the arm shake, the limp dangle (dies away), the twitch (656), THE FLOAT
    (660-778, smooth), amazed, the "not me" open-palm shrug + deadpan (722-740).
  - **THE BENCH:** SEATED (thighs foreshortened toward the lens, knees bent, soles on the floor), the triangle sandwich (bites 850 / 866 /
    882, chewing), chill; his FINGERTIPS reach CHAIN_L at 897-900 (fix heroUp only through the lead); freeze, the eyes to the dead lamp then
    to his arm; lookArm / lookShoulder / lookUp.
  - **THE MEME:** seated front row, the bid arm high; the meme face (see RULE 4) from 1054; the giraffe's chin on his head 1076 (his head
    squashes a touch, his eyes stay locked).
  - **FOLLOW + THE LOOP:** the sign IN his floating hand's grip (heroUp 128: the board clears his head), the shrug, the sign drops straight
    down out of frame (1134-1148), the right palm back on the elbow (1144-1152), baffled = frame 0 at 1186.
- **THE OPERATOR** (from rumble cast_mr_chars crew): both hands ON the knob (grab / yank / cheer / tug), shot 4 hanging + slow kick.
- **THE AUCTIONEER** (gavel up 1056-1060, BANG 1061 ON the block, then the handle toward BEAN), **THE BIDDERS** (seated, heads turn after the
  bang), **THE GIRAFFE** (~4 m, red bow, the neck swings down 1066-1076, chin ON his hair, chewing 1078+; its head may need its own card at
  BEAN's depth so the contact reads).
- **FX** (fx.ts header): boing lines, strain lines, the thunk star at the jamb (149), sweat, the ding twinkle (588), the rise lines under the
  floating hand (loop-safe cyc), crumbs, the bump spark + CLICK lines at CHAIN_L (899-900), **the ARM / MUSCLES / BRAIN tags (>= 6 %, on
  strings) + the shoulder glow + the brain glow**, the BANG star, **SOLD! (>= 6 %)**, the meme drain + sweat + twitch ticks, the FOLLOW
  sparkle; from 1148 only what frame 0 has (nothing).

**cam (lead, second wave):** story.ts CAMS + KICKS, and Float.tsx CAP_Y after the merge: frame 0, C1door (the timer + jamb + BEAN), C2lever /
C2shoulder / C2stuck, C3door (THE HOLD), C3float, C4hang, C5snack (THE TURN) / C5arm / C5musc / C5brain, C6sold, C7follow + THE LOOP glide.

## AUDIO (sound agent; audio = /home/user/float-short/audio/mix.wav, muxed by out/runfloat.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/rumble-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py) into **/home/user/float-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, no recognisable melodies of real songs, no real brand jingles, auction-house
  sounds lifted from media, OS or notification sounds. ORIGINAL synthesized music + SFX only.
- Retarget build.py to FPS 30, **TOTAL 1186, DUR 39.5333 s, N = 1897600 samples, 48 kHz stereo**, and assert `TOTAL * SR // FPS == N == 1897600`.
- Voice = ../voice/voice.wav (38.52 s, 48 kHz MONO, centred). Use voice.wav / words.json, **NOT voice_raw.wav / words_raw.json**; the pause is
  already in it (after "Keep going..." ~530-588). Words from ../voice/words.json (keys "w", "s", "e").

**Output and checks:**
- Write **mix.wav: exactly 1897600 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus the stems stem_voice, stem_music, stem_sfx,
  stem_amb, stem_hit. Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1897600).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word: arm,
itself, try it, doorway, press, back of your hand, frame, keep pressing, brain, push signal, shoulder, stuck on, keep going, now, step out,
loose, floating, not doing that, still, stopped, now the weird part, arm, muscles, brain, not your choice, follow.

**Cuts and the loop:** cut everything at the hard cuts with a 3-4 ms gate (CUTS = [0, 302, 509, 779, 844, 1054, 1101, 1186]). **THE LOOP:** the
last 0.3 s flows into frame 0's sound: frame 0 has the hall bed + the theme's pickup + the soft "floaty" balloon-rise tone under the arm; the
loop's push-down "squeak" + float-up shimmer (1146-1186) lands straight into it. No hard tail, no fade to silence.

**THE CONCEPT FOR THE SOUND: "A PUPPET ON INVISIBLE STRINGS."** Motifs (own compositions):
1. **THE FLOAT (the signature SFX):** a soft rising "balloon" shimmer: a slow upward glissando of a breathy sine + a gentle music-box sparkle,
   wobbling like a helium balloon; its pitch FOLLOWS heroUp (it rises when the arm rises). Faint under frame 0 / the loop, full in THE FLOAT
   (660-778) and on the bench.
2. **THE SIGNAL:** a warm electric "bzzt-thrum" pulse (a filtered saw blip with a tiny zap) for every pulse down the cable (one per PULSE_P 14
   frames in the control room), a low steady motor hum when the lever is ON.
3. **A curious, tiptoeing "puppet" theme** (pizzicato strings, a bassoon / clarinet-like lead, a light celesta, soft brushes; own melody) in
   the hallway; a busier gadget version (ticks, little servo whirrs) in the control room; **a POMPOUS mock-baroque harpsichord + brass
   fanfare for THE MEME (own)**; a warm reprise for FOLLOW.

Sound worlds: the hallway (a warm house room tone, a distant clock tick (OFF in THE HOLD), a soft afternoon bird outside the window (seeded,
sparse; OFF in THE HOLD)); the control room (console blips, servo whirrs, a low machine hum, the bay's big hollow echo-y room tone); the
auction room (a posh murmur of a small crowd, a chair creak, the chandelier tinkle).

**THE HOLD (530-588) IS NEAR-SILENT:**
- 516-532: the theme fades OUT under "going..." (gone by 530); the clock tick + birds fade out.
- **530-586: ONLY a faint low room tone (~ -40 LUFS short-term) + the timer's soft mechanical tick (one tiny tick every ~15 frames, steady,
  very quiet) + BEAN's faint strained "nnnnh" hum (synthesized, soft). No melody, no risers, no hits, no swell.**
- **588: the timer DING** (a bright kitchen-timer bell, 2-3 rings, decaying), then "Now" (589).

| frame | cue |
|---|---|
| 0-106 | the hall bed + the theme (already sounding at 0 for the loop) + THE FLOAT shimmer faint under the rising arm; a rubbery strain creak as his palm pushes the elbow; **"itself" (40): a springy "BOING!" as the arm pops up** + the float shimmer swells; the shove down: a squeaky strain + a soft "plonk" (62); a "phew" puff (66); the lens wink pluck (84) |
| 104-148 | the crouch "fwip" (104), **the hop BACK: a cartoon "boing-hop" + the land "thup" (118)**; "doorway" (121) a little doorbell-ish chime-pluck (own); **the timer pops up: a "bloop" + ratchet wind-up "crrrk" (138-146)** |
| 149-301 | **"press": a wooden "THUNK" (149)** + a creaky wood strain under the push; the timer's ring starts: a soft steady tick (from 150, very quiet, ducked); the theme settles into a determined tiptoe; the nod "hm!" (250) |
| **302** | HARD CUT THE CONTROL ROOM: the gadget theme variant + console blips; the operator's "hup!" grab (306-316); **the lever YANK: a big metal "KA-CHUNK" (330) + a power-up hum**; **the first PULSE: "bzzt-thrum" travelling down (336-356)** (a pitch drop as it falls into the bay); **"shoulder" (358): a soft squishy "WHUMPF" + a power swell as the deltoid puffs**; the pulse train (from 372) |
| 397-508 | **the goo: slow gloopy bubbles + a stretchy creak, rising (397-466)**; **"stuck" (466): a sticky "SQUELCH-SHLUCK" + a glossy "ting"**; the vain tug: comic grunts + a rubbery stretch "nnnngk" on every heave (470-508) |
| **509** | HARD CUT the doorway: the strain bed + a tense held string note fading out by 530; the timer ticks |
| **530-588** | **THE HOLD: near-silence (see above); 588 THE DING** |
| 589-659 | "Now": a relieved "haaah" exhale + a soft release whoosh (589-596); **the hop OUT: a hop "boing" + the land "thup" (612)**; the arm shake: floppy "flub-flub-flub" (624-638); the limp dangle wobble "wub" (640-656); the twitch "tik" (656) |
| **660-778** | **THE FLOAT: the signature shimmer rises with the arm (pitch follows heroUp), a music-box sparkle on "floating" (675)**; an amazed "ooh" woodwind swell (670-690); **"You're not doing that": a deadpan bassoon "bwomp" on the shrug (722-740)** |
| **779** | HARD CUT THE CONTROL ROOM: the motor hum + pulses keep coming ("bzzt-thrum" every 14 frames); the operator's hanging "nnngh" + a slow creak of the lever; little kick "whiffs" |
| **844** | HARD CUT THE BENCH: a relaxed lazy theme variant; **crunchy bites (850, 866, 882)** + soft chewing; the float shimmer under the rising arm |
| **897-916** | **THE TURN: the bead "tink" (899) + the pull-chain "CLICK" (900) + a lamp "fzzt-off" (900-903) + the theme CUTS (900)**; a warm deep sunset pad swells in (902-916); a record-scratch-free comic silence beat; the freeze "gulp" (912) |
| 948-1053 | **"arm" (960): a tag "pop" + a ding (952)**; **"muscles" (986): a muscle "flex" creak + a warm glow hum + tag pop (982-992)**; **"brain" (1019): a soft magical "wooOOOm" glow + tag pop (1014-1022)**; each beat a rising three-step motif (arm -> muscles -> brain), unresolved |
| **1054** | **HARD CUT THE MEME: the pompous harpsichord + brass fanfare slams in; the gavel "TOK... TOK..." raise (1056-1060) + a huge "BANG!" (1061) + a cash-register-free "SOLD!" brass stab (1062, own); the crowd gasp + polite applause; the giraffe's long "nnnyawn" neck-swing whoosh (1066-1076), a soft "boop" as its chin lands on his head (1076), contented chewing (1078+)**; ducked under "But it's not your choice"; CUT DEAD at 1101 |
| **1101** | HARD CUT FOLLOW: the theme's warm reprise; the FOLLOW sign "bloop" + sparkle (1101-1113); the shrug "hm-hm" (1110); THE LOOP: the sign "swoosh" down (1134-1148), a soft "plonk" offscreen (1148), the palm-on-elbow squeak + push-down strain (1146-1164), **the float shimmer back in (1164-1186) = frame 0's sound** (phase-continuous) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts.
- **THE HOLD (530-589):** nothing moves but BEAN's strain shiver + sweat + the timer ring; no camera motion; no idle gags.
- **THE LOOP 1185 -> 0:** every module draws as a function of the global frame (hookAt / endAt / heroUp). Frame 1185 + 1 == frame 0.
  Periodic motion uses cyc() (1186 has no useful integer period).
- **Camera clearance:** the camera is never inside geometry; only BEAN's "bean" cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points). Cast and body / props / sets BOTH read story; never offset one locally.
- **Characters fully in frame on the key words:** BEAN + the floating arm on "itself"; BEAN in the doorway on "doorway"; the hand ON the jamb on
  "frame"; the lever + operator on "push"; the pulse on "signal"; the deltoid on "shoulder"; the set goo on "stuck"; the limp arm on "loose";
  the whole rising arm on "floating"; BEAN + the arm + the lamp on "stopped" / "now"; the tags on "arm" / "muscles" / "brain"; the meme on
  "choice"; FOLLOW on "follow".
- **No sun-shadow seams on faces.** No hard lightfx edge anywhere. No haze over a character or a label. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- No z-fighting. Transparent effects on NOINK. Deterministic: pure functions of (id, t); seeded randomness only. frustumCulled = false on big or
  animated meshes. Merge static geometry; instance repeats (chairs, bidders); textures <= 2048; canvases redraw only when their content changes.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.fa.json 2>&1 | grep "sandboxes/fa_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/fa_<name>/index.tsx COMP=FloatShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/float/<name>/x_ <frames> 0.4`
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"700":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting. Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 20, 36, 40, 44, 55, 64, 76, 90, 100
  - doorway + push: 104, 112, 118, 121, 140, 146, 149, 160, 203, 250, 301
  - control room: 302, 310, 324, 330, 340, 350, 358, 365, 392, 412, 440, 466, 480, 500, 508
  - THE HOLD + release: 509, 530, 560, 586 (identical apart from the shiver, sweat + ring), 588, 592, 600, 605, 612
  - float: 624, 640, 656, 664, 675, 690, 718, 731, 760, 778
  - control room 2: 779, 800, 843
  - bench + THE TURN: 844, 850, 859, 880, 897, 899, 900, 903, 910, 916, 930
  - three beats: 950, 960, 982, 986, 996, 1014, 1019, 1040, 1053
  - meme: 1054, 1058, 1061, 1063, 1068, 1076, 1090, 1100
  - follow: 1101, 1103, 1109, 1113, 1125, 1134, 1140, 1148, 1155, 1166, 1176, 1185 (vs 0)
- **Budget** ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact positions or
  contracts you changed or added.
