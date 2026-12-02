# "Invisible Nose" (why you never see your own nose + why you go blind every time your eyes jump): build brief (shared by all agents)

Bean Stories short #29. Vertical cartoon science short, 32.0 s (TOTAL **960 frames @ 30 fps** = `NOSE_FRAMES`; voice 31.21 s,
last words "your nose now." 909-930 + a 1 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND
FUNNY. This skeleton is a copy of "Red Alert" (src/videos/blush, brief /home/user/lookmatch/BLUSH_BRIEF.md). **READ THE QA:
/home/user/lookmatch/BLUSH_QA_A.md + BLUSH_QA_B.md (and the older FLOATERS / YAWN / DIZZY QA files): every finding there is a
mistake you must not repeat** (the "Lessons" list below is the short version). Same post chain, look/light system, captions,
watermark, portals, BEAN (cast_bean.ts), the kits (sets_kit / sets_tex / sets_btex / sets_dzkit / sets_dztex / sets_paint /
lightfx_kit / cast_kit / cast_bean / cast_yawn / cast_body / cast_folk / fx_draw / fx_pop / fx_cards / body_kit / body_mat /
body_tex / props_tex / props_draw: already copied in from blush's FINAL versions). Copy in (READ-ONLY sources) whatever else
fits, under your own file prefixes:
- **floaters = THE EYE KIT**: fx_eye.ts `drawIrisFace` + story IRIS_PAL (= our EYE_PAL: the iris look for the EYEPORT card,
  BEAN's drawn eye and the HQ screen bezels), fx_vision.tsx `IrisWipe` (lids/iris overlay technique for our BlinkWipe),
  sets_hill.ts (a storybook outdoor set lit by the world rig: grass, tussocks, daisies, a footpath, a fence, a big tree, a
  painted valley: START THE PARK FROM IT), cast_folk.ts / cast_gpa.ts (generic folk), cast_meme.ts.
- **dizzy / yawn / headrush sets_hq.ts + sets_hqtex.ts + props_hq.ts = BRAIN HQ** (the sage neuron-sprig wallpaper, honey
  wainscot, dusty boards, the pink brain-fold ceiling, desks, gauges, screens): start the EDITING SUITE from it.
- yawn / headrush / dizzy **props_tv.ts + props_tex Dyn canvases** = how a screen picture redraws only on change (the three
  round screens), headrush sets_room.ts / yawn sets_room.ts = how an interior lights itself (window holes, golden rigs: the
  bathroom), blush sets_trig.ts (own light rigs), blush cast_red.ts (the BEAN meme head technique + a portal disc drawn in
  the head card at an exact contract point + its self-check), blush cast_body.ts (the operator / worker / bouncer drawings:
  a base for the EDITOR), blush fx_blush.ts (pop-art burst ring, steam puffs).

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with
black ink lines. Family-friendly; every character GENERIC. **No real people, no likenesses, no real logos / brands / park or
shop names** (the ice-cream cart has painted cones, no name). ZERO glitches (renders unattended). **Backgrounds SHARP, not
blurry.** Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in Nose.tsx; captions take a per-frame
`y`, Nose.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Your nose is in everything you see."), climbing to ONE twist: **you can't see your own
   eyes move in a mirror: the brain CUTS the picture during every jump and stitches it back together, so you go blind a few
   times a second and never notice.** Button: "Okay. You can stop looking at your nose now." BEAN (like the viewer) is stuck
   cross-eyed on his own nose and walks smack into a lamppost.
2. CAMERA: few cuts. Travel, LAND, then the key word is said on a still camera. Glides (**>= 20 frames, eased, the subject in
   frame on EVERY frame: no whips**) + 3 EYE PORTALS (1 BEAN's eye -> the LEFT EYE screen in Brain HQ, bounce 84-116 | 2 the
   mirror-BEAN's eye -> HQ's OUTPUT screen, bounce 594-632 | 3 the OUTPUT screen -> BEAN's eye in the dusk park, bounce
   786-818) + 2 BLINK WIPES (the viewer's own eyelids close over the frame; the cut hides under the shut lids: 56 and **416 =
   THE TURN**) + 2 HARD CUTS (**337 THE PEAK**, 385 "Sorry.").
3. LIGHT: low sun, long shadows, blue shade, haze. The golden late-afternoon PARK -> the warm dim Brain HQ EDITING SUITE (pink
   NOSE ALERT 306-316) -> pop-art MEME -> HQ -> **THE TURN "Now the weird part" (420, under the blink 404-427): everything after
   it is the BLUE side of the day: the BATHROOM at blue dawn with ONE warm low lamp -> HQ on the night shift (blue monitor glow,
   one warm desk lamp) -> the PARK at blue dusk (a last warm low streak, the street lamps lit)**.
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **the HARD CUT at 337 (the first frame of shot 4) to BEAN
   CROSS-EYED, staring down at his own GIANT NOSE, horrified, on "you can't UNSEE it." (337-366)**. It must be HILARIOUS and
   READ in one glance. "Sorry." (385) is a DEADPAN beat (the editor, a hand-lettered card, one slow shrug).

## Lessons from the blush (+ floaters / yawn / dizzy) QA (binding)
- **Captions OFF faces** (blush B #16: "Your" on the worker's face, "too." over the STOP sign): CAP_Y per shot (Nose.tsx), every
  switch in a word gap; keep faces, the screens' noses, the IGNORED cards, the SORRY card and the counter out of the band.
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays CLEAR** of anything readable, stars, rays, hair,
  steam, notes, lamp heads, screen bezels.
- **Every bubble, burst, label, card, note and star sits fully INSIDE the frame on every frame it is on** (blush B #6: "SNAP!"
  half off the edge). Anchor bursts toward screen-centre, hold them >= 10 frames.
- **Characters fully in frame** on their key words (blush A #1: the operator cropped for all of RED ALERT; B #1: the worker
  slid off-screen; B #24 edge crops): see the "must be in frame" list in Rules.
- **No flat single-colour portal frames** (blush B #2: 15 frames of plain red): each push stops when the iris / the screen glass spans
  ~80 % of the frame WIDTH (kMid 0.1 / 0.2 / 0.6): the iris fibres + flecks + catch-light, the bezel + the picture inside read at
  the dissolve; the EYEPORT card is crisp at 2048.
- **The key action must READ at phone size** (blush A #2 the FIRE slam never landed, #10 JOLT a speck, B #4 the bump never
  touched, #7 the meter too small, #20 the faker tiny): the POV nose, "YOUR NOSE", the point at the viewer, each eye screen's
  nose on its own side, the DELETE slam (palm ON the cap), the erase, the three IGNORED stamps, the noses popping back HUGE, the
  cross-eyed meme + the giant nose, the SORRY card, the pupils JUMPING in the mirror, the snip + the BLACK screen + the tape, the
  rapid blackouts + the counter, the whistle notes, the cross-eyes, the slap, the BONK.
- **Meme exits clean, no double exposure** (blush B #3: a two-face cross-dissolve read as a glitch): our meme NEVER fades: it
  holds to the hard cut at 385. `memeAt.meme` is 1 for the whole shot 4.
- **No 1-frame shape snaps** except the designed steps (the hard cuts, the cuts under the blinks, THE SACCADE JUMPS (they are
  the gag), the OUTPUT blackouts): every pose / expression / prop change morphs or cross-fades over >= 4-6 frames (blush A #4
  four arms, #8 operator pose switches, B #10 BEAN pose pop).
- **One continuous object** across hand-offs (blush B #5 the lever handle changed shape at the snap): the stamp, the scissors,
  the tape, the SORRY card, the toothbrush are drawn BY CAST IN THE HAND; the cut film ends are interior's strip.
- Plus: no camera whips; no fx over faces; no face shadow seams (no character card receives sun shadows); small labels >= 5 %
  of the frame height or left out; no limb cut by a canvas edge (pad every card that points / slams / slaps); no prop
  tangent on a head (blush B #23: the clock "antenna"; A #18 the birdcage); no near-lens fly-bys; one shared drawing per
  portal face (fx_port.ts).

## Read first
- Script/facts: /home/user/nose-short/SCRIPT.md; words: /home/user/nose-short/voice/words.json (-> words.ts, generated: W =
  word starts (s), WE = ends, WF = start frames; repeats get suffixes: your..your5, see/see2/see3, it..it6, now..now4,
  that/that2, and..and4, you..you4, the..the3, look/look2, a..a3, never..never3, eyes/eyes2, brain/brain2, can/can2, in/in2,
  nose/nose2).
- Timeline + contracts: **src/videos/nose/story.ts** (header = the three places; SHOTS; BEAT; LOOK_RAMPS; SUN_FROM; the state
  functions; contract points; CAMS / PORTALS / PORTAL_SPANS). Key everything off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` character cards + `fxAt()` effect cards. Composition = Nose.tsx (captions + watermark + the meme flash at 337 +
  fx_vision.tsx's `NoseView` (story noseAt), `MirrorFrame` (story mirrorAt.frame), `BlinkWipe` (story blinkAt) + the blackout
  dip (story dipAt) over the 3D layers, under the captions). Card near-cull: cards closer than 0.6 m (x their scale) to the
  camera are dropped EXCEPT keys starting "bean". A card with `yaw` undefined faces the camera. **No character card receives
  sun shadows.**
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there.** Captions per Nose.tsx CAP_Y
  (first pass: 0.66 in the POV (the nose owns the bottom), 0.86-0.9 elsewhere; the cam pass re-checks).
- Quality bar: /home/user/blush-short/red_alert_2k.mp4, /home/user/floaters-short/jelly_ghosts_2k.mp4,
  /home/user/yawn-short/catch_this_yawn_2k.mp4, /home/user/dizzy-short/the_room_spins_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 70 (BEAN in the park + the faint viewer nose), 200 (Brain HQ),
  360 (THE PEAK). Placeholders everywhere (grey boxes, labelled blobs) EXCEPT BEAN (the standing drawing, cross-eyed at the
  peak + the button).

## Places (separate world offsets; full layout in the story.ts header)
| place | offset | what |
|---|---|---|
| PARK | (0,0,0) | a storybook city PARK (shots 1, 2, 4 golden afternoon; 8 blue dusk). The PATH along z (\|x\| < PATH_HW 1.0) through BEAN's mark **BEAN_L (0,0,0)** (facing +z), his head HEADP_L (0,1.3,0.035), **his SCREEN-RIGHT EYE EYEP_L (0.087,1.311,0.045), EYEP_D 0.07 (the iris) = portal 1 out face + portal 3 inn face**. Shot 1 = BEAN's POV walking up the path (eye height POV_Y 1.48, z POV_Z0 5.6 -> POV_Z1 4.2, the view gliding from the DUCK POND (left, PARKD.pond) past the big TREE to the ICE-CREAM CART (right)): the first 12 m must be FULL of things. The LAMPPOST LAMP_L (1.3,0,-0.08), LAMP_H 3.2 (shot 8: he strolls right 818-850 to x 0.55, then the fatal steps 920-935 to x 0.98 and walks into its pole). The low sun rakes ACROSS the path from screen-left (long shadows). PARKD camera space \|x\| < 1.2, z 0.6..6.4, y 0.9..2.2 EMPTY. |
| HQ | (1000,0,0) | BRAIN HQ: the VISION DEPT. EDITING SUITE (shots 3, 5, 7). The FRONT WALL at HQ_FRONT -3.0 (room x +-3.6, ceiling 5.4) holds the **three ROUND SCREENS** (facing +z): **LEYE_L (-0.72,3.9,-2.92) + REYE_L (0.72,3.9,-2.92), EYE_SD 1.0** (each eye's raw view; **LEYE = portal 1 inn face**) over the big **OUTPUT screen OUT_L (0,2.55,-2.92), OUT_D 1.5** ("what BEAN sees": **portal 2 inn + portal 3 out face**), each in an IRIS BEZEL (fx_port drawEyeBezel). The EDITOR stands in front facing us: EDITOR_L (0.25,0,-1.55) (shots 3, 5); the DELETE plunger DELETE_L (0.9,0,-1.4), cap top DELETE_Y 1.0 (his left hand = screen-right); the INBOX easel INBOX_L (-0.48,0,-1.45) (screen-left; cards at cardPoint(i)); shot 7: the SPLICER bench SPLICER_L (0,0,-1.15), top SPLICER_Y 0.92 (in front of him; he stands behind it at EDITOR7_L (0,0,-1.75)), the BLACKOUT COUNTER COUNTER_L (0.62,1.12,-0.98) on the bench. HQD camera space z -0.2..3.6 \|x\| < 1.4 y 1.0..3.4 EMPTY. |
| BATH | (2000,0,0) | BEAN's small BATHROOM at blue dawn (shot 6). **THE CAMERA IS THE MIRROR**: cameras at z 1.0..2.4 looking -z at BEAN (BEANM_L (0,0,0), facing +z = into the mirror; his eye **EYEPM_L = BEANM_L + EYEP_L offsets = portal 2 out face**); the SINK SINK_L (0,0,0.42), top SINK_Y 0.86, low in the foreground; the room BEHIND him (back wall BATH_BACK -1.7, side walls +-1.6, the frosted window upper-left, the door right, the shower curtain left, the warm low lamp WARM_L (-1.25,1.15,-0.9)); NO wall on the mirror side (MIRROR_Z 0.78). fx_vision MirrorFrame draws the mirror's own edge + glass over the frame. BATHD camera space z 0.6..2.8 \|x\| < 0.9 EMPTY. |

## Shot table
| shot | frames | place | look | beats |
|---|---|---|---|---|
| 1 THE HOOK (POV) | 0-56 (blink 47-63) | PARK | park | **BEAN's POV walking up the golden park path (a small head bob; the view glides left -> right 14-46: the duck pond, the big tree, the ice-cream cart). THE NOSE: a big soft translucent pink blob rising from the bottom-centre (fx_vision NoseView, on from FRAME 0).** "Your NOSE (8)": a hand-drawn chalk ring + arrow + "YOUR NOSE" draws itself round it (ring 6-14, gone by 46); "is in EVERYTHING (20) you SEE (36)": the view sweeps across the park and the nose is in every bit of it (a duck, the tree, the cart: all with a pink blob in front). BLINK 1: the lids close 47-53, shut 53-57 (the cut at 56), open 57-63 |
| 2 RIGHT NOW | 56-100 (portal 1 dissolve 94-106) | PARK | park | the lids open on BEAN standing on the path facing us (medium: head to waist, face upper-middle), the park behind him SHARP: **"RIGHT (63) NOW. (70)": he points straight at the viewer (point 60-86, his screen-LEFT arm toward the lens, foreshortened: READ), a knowing smirk**; and YOUR nose ghosts in faintly at the bottom of the frame (noseAt shot 2: 66-89: "right now"). His face dead still from 82; PORTAL 1 (bounce) pushes into his screen-right EYE (84-100) |
| 3 THE FILTER | 100-337 (dissolve 94-106) | HQ | hq -> **alert (306-316)** | out of the LEFT EYE screen's iris bezel the camera pulls back (100-116), glides (116-140) to the wide: the VISION DEPT. EDITING SUITE: two round EYE SCREENS up top, the big OUTPUT screen below, the EDITOR (a generic bean film editor: green eyeshade visor, rolled sleeves + sleeve garters, a pencil behind his ear, headphones round his neck, a cardigan; deadpan pro) beside his big red DELETE plunger; **"BOTH EYES (108) can SEE (121) it...": each eye screen shows the golden park with the pink nose on ITS side (LEYE: lower-right, REYE: lower-left), a ring pulses round each nose (see 104-134)**; **"but your brain DELETES (169) it.": the editor SLAMS the DELETE plunger (press 166-176: palm ON the cap, a camera nudge), an eraser swipe wipes both noses off (erase 170-186, crumbs); the OUTPUT screen shows the clean, nose-free park**; glide (190-212) to the INBOX easel: **"It IGNORES (209) ANYTHING (221) that NEVER (239) CHANGES (247).": three boring-signal cards pop up one at a time (cardIn) and he STAMPS each with a big red "IGNORED" (stamp 211 / 226 / 241): the NOSE, the SOCKS ("the feel of socks"), the CLOCK TICK**; he yawns (250-280); glide (286-306) back to the OUTPUT screen framing: **"And now that I've SAID (306) it...": the NOSE card's IGNORED mark peels off and flutters away (peel 294-308), and the noses POP BACK on all three screens, HUGE (back 306-318, overshoot), the room goes pink NOSE ALERT, the editor gasps (308-), a slow push in on the giant nose on the OUTPUT screen (314-336)** |
| 4 **PEAK** | 337-385 (**HARD CUT in, HARD CUT out**) | PARK | peak | **THE PEAK (337): BEAN's MEME face fully on 337 (one warm-white flash + a camera kick): CROSS-EYED, both pupils jammed toward his nose, staring down at his own nose which is suddenly GIANT (a big glossy pink cartoon nose filling the lower half of his face), horrified: brows up in a pinched wobble, mouth a wobbly "o" of dread, sweat drops, his hands half-raised either side of the nose like it is a bomb; "you can't UNSEE (349) it." -> on "unsee" (347-353) the nose SWELLS +15 %, the eyes cross harder, a shudder + a second kick; pop-art burst ring BEHIND his head, horror lines; holds to the hard cut (never fades)** |
| 5 SORRY | 385-416 (**HARD CUT in**; blink 404-427) | HQ | hq | the editor, flat deadpan, holds up a small hand-lettered **"SORRY" card** (card 385-391; the letters >= 5 % of the frame height), one slow shrug (395-410); behind him the screens still show the giant noses. BLINK 2 = THE TURN: the lids close 404-412, shut 412-417 (the cut at 416), open 417-427 fast |
| 6 THE TURN: THE MIRROR | 416-612 (portal 2 dissolve 606-618) | BATH | **dawn** | the lids open on **THE TURN: "NOW (420) the WEIRD (429) part.": the bathroom at blue dawn (cool, quiet, one warm low lamp): we ARE the mirror: BEAN in pyjamas (bed hair sticking up, toothbrush in his mouth, foam) blinks at us sleepily (brush 416-468)**; slow push (416-462); **"Look in a MIRROR (480),": he takes the toothbrush out, leans in to look (lean 466-476)**; **"and look from one EYE (524) to the OTHER (534).": his pupils JUMP: one frame they look at his left eye, the next at his right (SACCADES 523, 533): NO in-between drawing, ever (the gag); tiny "?" marks pop beside his head**; glide (545-562) to his face close; **"You'll NEVER (571) see your eyes MOVE (595).": squinting, suspicious, he tries to catch them (more jumps 575, 584, 592: still instant)**; his face dead still from 588; PORTAL 2 (bounce) pushes into his screen-right eye (594-612); the mirror frame scales out (596-606) |
| 7 CUT + STITCH | 612-802 (dissolve 606-618; portal 3 dissolve 796-808) | HQ | night | out of the OUTPUT screen's bezel the camera pulls back (612-632) to the night-shift HQ (blue monitor glow, one warm desk lamp): the editor now behind a vintage FILM SPLICER bench, the film strip snaking down from both eye screens through the splicer and up into the OUTPUT screen (the screens show the mirror view: BEAN's face); **"Every time they JUMP (642),": the eye screens' pictures whip-smear sideways (jump 639-650)**; **"your brain CUTS (663) the picture...": SNIP: giant scissors cut the strip, the OUTPUT screen goes BLACK (663-712), the BLACKOUT COUNTER rolls over**; **"and STITCHES (701) it back together (720).": he tapes the cut (tape 700-712): the picture snaps back (712), a tidy pat**; **"You go BLIND (764) a few TIMES (779) a second (789)...": he snips like a mad barber (snips 763, 771, 779; frantic 756-786): each blacks the OUTPUT for 3 frames + a soft full-frame dip (dipAt), the counter racing**; PORTAL 3 (bounce) pushes into the OUTPUT screen (786-802; it shows the dusk park by then) |
| 8 THE BUTTON | 802-960 (dissolve 796-808) | PARK | **dusk** | out of BEAN's eye the camera pulls back (802-818) to the park at blue dusk (a last warm streak across the path, the street lamps lit warm): **"and never NOTICE (821).": BEAN strolls along screen-right, whistling, oblivious (stroll + whistle 818-852: music notes); the camera trucks with him (818-850) and lands on BEAN + the lamppost**; **"OKAY (854).": he stops; his eyes slowly drift CROSS-EYED onto his own nose (cross 856-868): he's been doing it too**; **"You can STOP (890) looking at your NOSE (913) NOW (921).": he slaps both cheeks (886-896), the eyes uncross ... and drift right back (904-914); he turns to walk on, cross-eyed (920-935) ... BONK (935): straight into the lamppost (squash + recoil, the pole wobbles, the lamp flickers once (>= 4 frames), a ring of cartoon stars); dazed, wobbly, STILL cross-eyed, a goofy smile (940-960)** |

Transitions: 1->2 BLINK 1 (fx_vision BlinkWipe, the cut at 56 under the shut lids) | 2->3 PORTAL 1 (bounce): push into BEAN's
screen-right eye (the crisp EYEPORT card: fx_port drawEyeFace) -> 12-frame dissolve at the same screen size into the LEFT EYE
screen's iris bezel (fx_port drawEyeBezel: the same iris) -> pull back | 3->4 HARD CUT (THE PEAK) | 4->5 HARD CUT ("Sorry.") |
5->6 BLINK 2 = THE TURN (the cut at 416) | 6->7 PORTAL 2 (bounce): push into the mirror-BEAN's eye -> dissolve into the OUTPUT
screen's bezel -> pull back to the splicer | 7->8 PORTAL 3 (bounce): push into the OUTPUT screen -> dissolve into BEAN's eye in
the dusk park -> pull back.

## Beat list (frame per key word; story.ts W / WF / BEAT)
your 0 (THE NOSE on from frame 0) | **nose 8** (ring 6-46) | **everything 20**, see 36 (the view glides 14-46) | blink 47-63 (cut
56) | **right 63, now 70** (point 60-86, viewer nose 66-89) | portal 1 84-116 (dissolve 94-106) | both 100, **eyes 108**, see2 121
(see rings 104-134) | glide 116-140 | brain 160, **deletes 169** (press 166-176, erase 170-186) | glide 190-212 | **ignores 209,
anything 221, never 239, changes 247** (stamps 211 / 226 / 241) | glide 286-306 | **said 306** (peel 294-308, back 306-318,
NOSE ALERT 306-316, gasp 308-) | push 314-336 | **cut 337 (HARD CUT: THE PEAK)**, you2 337, cant 341, **UNSEE 349** (swell
347-353), it5 359 | **sorry 385 (HARD CUT)** (card 385-391, shrug 395-410) | blink 404-427 (cut 416) | **now3 420 (THE TURN)**,
weird 429, part 439 | push 416-462 | look 469, **mirror 480** (lean 466-476) | **eye 524, other 534** (SACCADES 523, 533) |
glide 545-562 | youll 564, never2 571, **move 595** (jumps 575, 584, 592; squint 564-) | portal 2 594-632 (dissolve 606-618) |
every 624, **jump 642** (smear 639-650) | **cuts 663** (snip 662, black 663-712) | **stitches 701**, together 720 (tape 700-712) |
**blind 764**, times 779, second 789 (snips 763, 771, 779; dips) | portal 3 786-818 (dissolve 796-808) | never3 814, **notice
821** (stroll + whistle 818-852) | **okay 854** (cross 856-868) | **stop 890** (slap 886-896) | **nose2 913**, now4 921 (cross
again 904-914) | go 920-935 | **BONK 935** | daze 940-960 | TOTAL 960.

## THE PEAK: frame 337
The hard cut is at **337** (BEAT.cut, the first frame of shot 4) and the MEME face is FULLY on at **337** ("you" starts 337).
Why here: (1) the line is a wind-up and a punch: "And now that I've said it..." (the pause 321-337 is the held breath while the
nose swells on the OUTPUT screen) "you can't UNSEE it." The face lands on "you" and the nose swells again on "unsee": the viewer
hears the payoff ON the face; (2) it pays off everything the film just showed: we SAW the brain delete the nose and stamp it
IGNORED, and the narrator just un-ignored it: the machine breaks, and right now the viewer is doing exactly what BEAN is doing
(looking at their own nose); (3) it is the biggest jump in the film: a dim HQ room -> BEAN's huge cross-eyed face in hot pop-art
light; (4) it sits at 35 % and kicks the film into its second act ("Sorry." -> the turn). Make it hilarious: properly
cross-eyed (pupils jammed inward + down toward the nose, the whites showing), the nose GIANT, glossy, a shine highlight, his
hands hovering either side of it like it's ticking, sweat drops, a tiny trembling mouth. Never strobe: a two-drawing jitter on
frame pairs (memeAt.buzz). The meme head sits clear of the caption band (captions 0.88 on his chest) and the watermark corner;
the pop-art ring + horror lines stop short of the frame edges + the watermark. **It never fades: shot 4 ends on the hard cut
to "Sorry." (385): no double exposure.**

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `TOTAL` (960), `MIX_SAMPLES` (1536000), `FPS`, `BEAT`, `SHOTS`, `XFADE`, `LOOK_RAMPS`, `SUN_FROM`,
  `Look` ("park" | "hq" | "alert" | "peak" | "dawn" | "night" | "dusk"), `Place` ("park" | "hq" | "bath"), `keys`, `beat2`,
  `smooth`, `glide`; overlays (global f): `blinkAt(f)` ({shut}), `noseAt(f)` ({k, s, ring, bob, dbl}), `dipAt(f)`; state:
  `walkAt` (step), `hookAt` (point, smirk, still), `filterAt` (see, press, erase, cardIn(i), stamp(i), inked(i), peel, back,
  gasp; `STAMPS`), `memeAt` (meme, buzz, unsee, sweat), `sorryAt` (card, shrug), `mirrorAt` (brush, lean, look (-1/0/1 STEPS
  on `SACCADES`), squint, frame), `spliceAt` (jump, snip, black, tape, count, frantic; `SNIPS`, `BLACKOUTS`, `COUNT0`), `endAt`
  (x, stroll, whistle, cross, slap, go, bonk, daze); palettes `EYE_PAL`, `NOSE_PAL`; contract points PARK / HQ / BATH, BEAN_L,
  HEADP_L, EYEP_L / EYEP_D, POV_Y / POV_Z0 / POV_Z1, PATH_HW, LAMP_L / LAMP_H, HQ_FRONT / HQ_HW / HQ_H, LEYE_L / REYE_L /
  EYE_SD, OUT_L / OUT_D, EDITOR_L, EDITOR7_L, DELETE_L / DELETE_Y, INBOX_L, cardPoint(i), SPLICER_L / SPLICER_Y, COUNTER_L,
  BEANM_L, EYEPM_L, SINK_L / SINK_Y, MIRROR_Z / BATH_BACK / BATH_HW, WARM_L; `CAMS`, `RIDE`, `PORTAL_SPANS`, `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `PARKD`, `HQD`, `BATHD`, `worldSun`, `rigAt`, `class Sets`; looks.ts `LookDef`, `LOOKS` (all 7),
  `SunKey`, `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK`, `fkAt`, `class LightFx`.
- body.ts (b): `LEYE_AT`, `REYE_AT`, `OUT_AT`, `SNIP_AT`, `class Body`.
- props.ts (b): `LAMP_AT`, `DELETE_AT`, `INBOX_AT`, `CARD_AT(i)`, `SPLICER_AT`, `COUNTER_AT`, `SINK_AT`, `class Props`.
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` ("bean" | "editor"), `handAt(id,t,who)`, `BEAN_SC`,
  `BEAN_AT`, `beanAt(id,t)`, `EYEPORT_AT(id)` (== the place origin + story EYEP_L / EYEPM_L exactly), `EDITOR_SC`, `editorAt(id)`.
- fx.ts (c): `fxAt(id,t,cam): FxPlace[]`, `EYEPORT_C(id)`, `portK(id,f)`; fx_port.ts `drawEyeFace(g, cx, cy, R, {look, shine})`,
  `drawEyeBezel(g, cx, cy, R)`, `drawNoseBlob(g, cx, cy, w, {k, dbl})` (THE shared pictures: fx's cards, cast's eye, interior's
  screens + bezels + the NOSE card, fx_vision's NoseView); fx_vision.tsx `NoseView({f, k, s, ring, bob, dbl})`, `BlinkWipe({f,
  shut})`, `MirrorFrame({f, k})`.

## Looks (looks.ts; first pass in place)
park (the golden late-afternoon park: a honey low sun raking across the path from screen-left, long tree + lamppost shadows,
blue shade, warm haze over the pond) -> hq (the dim cosy editing suite: warm practical lamps + the screens' glow) -> **alert
(306-316: a pink NOSE-ALERT wash, plum shade, faces readable)** -> HARD CUT peak (pop-art: the park's colours pushed hot
pink-orange, magenta shade) -> HARD CUT hq -> **dawn (THE TURN, under the blink at 416: the bathroom at blue dawn: cool blue
everywhere, ONE warm low lamp + a cool backlight through the frosted window: felt the instant the lids open)** -> night (HQ on
the night shift: blue monitor glow, one warm desk lamp over the splicer) -> dusk (the park at blue dusk: a last warm low streak,
the street lamps warm). SUN GROUPS (SUN_BEARING / SUN_EL): park = park + peak (shots 1, 2, 4; SUN_FROM 2:1, 4:1); hq = hq +
alert + night (3, 5, 7; SUN_FROM 5:3, 7:3); bath = dawn (6); dusk = dusk (8).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/ns_<name>/videos/nose/` (already created from the base; merge base =
/home/user/lookmatch/nose_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit story.ts /
world.ts / Nose.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W / WE / BEAT and
tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code against the names;
the lead merges. Do NOT touch src/videos/nose (the lead's base), src/videos/blush, floaters, yawn or any other short (copy what
you reuse INTO your sandbox under your own prefix), any other sandbox, and **never src/videos/tall or src/sandboxes/tl_*** (a
parallel short is being built there: keep your CPU use modest).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | ns_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_park / sets_hq / sets_bath (placeholders), sets_kit, sets_tex, sets_btex, sets_dzkit, sets_dztex, sets_paint, sets_ph), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | ns_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tex, props_draw) |
| c CAST + FX | ns_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_kit, cast_yawn, cast_body, cast_folk), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_port, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox ns_sets)
Contract: see "Contract exports" (keep names/types). Story state you read: filterAt (back: the NOSE ALERT), spliceAt (black:
the screen-spill dips), endAt (bonk: the lamppost's lamp flicker is props', its light pool yours), PORTAL_SPANS. Technique:
floaters sets_hill.ts (an outdoor set lit by the world rig), dizzy/yawn/headrush sets_hq.ts + sets_hqtex.ts (Brain HQ),
yawn/headrush sets_room.ts (an interior that lights itself), sets_kit imat / Aperture / lset, blush sets_trig.ts.
- **THE PARK (sets_park.ts; PARKD)**: the hero set (shots 1, 2, 4, 8). A gorgeous storybook city park: a sandy winding PATH
  with painted edging stones, rich lawns with mown stripes, a DUCK POND (reeds, lily pads, a little wooden jetty; ducks are
  cast/fx extras if wanted), the big round shade TREE, flower beds (tulips, daisies), clipped hedges, a picnic lawn, a
  bandstand far back, a low skyline of painted rooftops + a generic clock tower, kites; **the POV (shot 1) walks up the path
  and glides from the pond to the cart: its first 12 m must be packed with things to see, all SHARP**. Behind BEAN in C2point
  / C4meme / C8lamp: lawn + trees + sky, SHARP + readable, never a busy pattern right behind his eyes or nose. Rigs: park
  (golden), peak (pop-art: the park pushed hot pink-orange, magenta shade), dusk (blue hour: a last warm streak across the
  path, the sky deep blue-violet, warm windows in the far rooftops).
- **BRAIN HQ: THE EDITING SUITE (sets_hq.ts; HQD)**: dizzy/yawn's switchboard room re-dressed as a cosy old FILM CUTTING
  ROOM inside BEAN's head: a "VISION DEPT." sign (big, high + centred, never in the watermark corner), film cans stacked, reels
  on the walls, strips of film hanging from a line of clothes pegs, a "QUIET: EDITING" light (no small text: big or none), a
  pin-board, a kettle + mugs, an armchair; the FRONT WALL a dark padded acoustic wall that frames interior's three round
  screens (their discs + bezels stay CLEAR). Rigs: hq (warm dim practicals + the screens' glow), alert (a pink wash), night
  (blue monitor glow, one warm desk lamp over the splicer).
- **THE BATHROOM (sets_bath.ts; BATHD)**: small, cosy, blue dawn: pastel tiles with grout, a frosted WINDOW upper-left glowing
  blue (soft cool shafts through steam), a striped shower curtain (left), a towel rail + a fluffy towel, the door ajar (right)
  onto a dark hall, a little shelf (toothpaste, a rubber duck, a plant), a bath mat; **ONE WARM LOW LAMP at WARM_L** (a warm
  pool on the tiles + a warm rim on BEAN's screen-left side); everything else cool blue. NO wall on the mirror side. Behind his
  head in C6mirror / C6close: tiles + the window glow, SHARP, nothing tangent to his hair.
- **LOOKS (looks.ts)**: tune all 7 per RULE 3 (first pass in the file). THE TURN (416-427: the lids open straight onto blue
  dawn: a different world at once); "alert" pink but faces readable; "peak" pop-art; "dusk" blue with the warm lamps.
- **LIGHTFX (lightfx.ts + lightfx_place.ts ParkFx / HqFx / BathFx, all NOINK, transparent, depthWrite false)**: see the lightfx.ts
  header: the tree's sun shafts + pollen motes + pond sparkle, a warm rim behind BEAN's head, the peak's pop-art glow behind
  his head; the screens' glow spill (cool eyes / warm OUTPUT), projector dust, the PINK NOSE-ALERT beacon sweeps (>= 6 frames
  per sweep), the night desk-lamp cone, the spill dipping with every blackout; the bathroom's dawn shafts + steam haze + the
  warm lamp pool; the dusk street-lamp glow cones + pools, fireflies. Guard faces (cast headAt). Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox ns_interior)
Contract: see "Contract exports". Story state: filterAt, spliceAt, endAt, PORTAL_SPANS, NOSE_PAL / EYE_PAL. Technique:
headrush / yawn / dizzy props_tv.ts + props_tex Dyn canvases (screens that redraw only on change), dizzy / yawn props_hq.ts
(desks, gauges, screens, the big plunger / lever on a hazard plate), body_mat Batch / glassMat / tmat.
- **THE THREE ROUND SCREENS (body.ts)**: the heroes of HQ. Glass discs set into the front wall, each in a chunky 3D IRIS
  BEZEL ring painted with fx_port drawEyeBezel (**the portal 1 / 2 / 3 hand-overs: BEAN's iris -> the bezel at the SAME
  screen size: they must look like the same iris**), a glass glint + faint scanlines. Pictures (Dyn canvases, crisp from 0.35
  m, redraw ONLY on a state change): the EYE screens show the golden park (the same view as the POV: path, pond, tree, cart)
  with the pink nose (fx_port drawNoseBlob) on ITS side (LEYE lower-right, REYE lower-left), the "see" ring pulsing on it, the
  ERASER swipe (a big pink eraser sweeps across + crumbs, 170-186), the POP-BACK (the nose returns HUGE with an overshoot,
  306-318); the OUTPUT screen = the merged view (shot 3 clean park, then the GIANT nose bottom-centre on "said": the gag: it
  must read at phone size; shot 5 the nose still there); shot 7: the eye screens + OUTPUT show the mirror view (BEAN's face
  in the bathroom), spliceAt.jump = the eye pictures whip-smear sideways, spliceAt.black = the OUTPUT goes BLACK (dead glass
  + faint static grain, NO words), back on 712; from 786 the OUTPUT shows the DUSK park path (portal 3 pushes into it).
- **THE FILM STRIP (body.ts, shot 7)**: a sprocketed film ribbon snaking from each eye screen down to the SPLICER and up into
  the OUTPUT, its frames scrolling (tiny eye pictures); on each SNIP it visibly PARTS at the splicer jaws (SNIP_AT: two cut
  ends spring apart + curl) until the tape (700-712) joins it (a strip of tape across the join); the rapid snips 763-783 part
  + rejoin it fast (>= 3 frames each).
- **PROPS (props.ts)**: PARK: THE LAMPPOST (LAMP_AT: a classic green cast-iron park lamp, LAMP_H tall; its glass head lit warm
  at dusk; on endAt.bonk the pole quivers (a damped wobble) + the lamp flickers once (>= 4 frames per state)), the ICE-CREAM
  CART (striped canopy, painted cones, no name), benches, a litter bin, a drinking fountain, a kite, a balloon: the POV passes
  them within 12 m; nothing in PARKD's camera space. HQ: the big red DELETE PLUNGER (DELETE_AT: a domed red cap on a
  hazard-striped pedestal, a "DELETE" plate (>= 5 % of the frame height in C3wide) or a big pictogram; it squashes on
  filterAt.press); the INBOX EASEL (INBOX_AT: a slanted board facing the camera, a little pneumatic slot the cards pop out of;
  the three cards at cardPoint(i): NOSE (fx_port drawNoseBlob sketch), SOCKS, CLOCK TICK (pictures, big + simple; slide up on
  cardIn(i)); the red rubber-stamp "IGNORED" mark on inked(i) (>= 5 % of the frame height in C3stamp, a slight rotation, ink
  texture); the NOSE card's mark peels off + flutters on peel; shot 7: the FILM SPLICER bench (SPLICER_AT: a chunky vintage
  splicer with brass jaws + a guillotine blade, film reels, a TAPE DISPENSER, film cans) + the BLACKOUT COUNTER (COUNTER_AT: a
  brass mechanical odometer, big rolling digits (>= 5 % of the frame height in C7splice), a shut-eye pictogram plate; the digits
  roll over in 3 frames on each spliceAt.count change). BATH: the SINK (SINK_AT, top SINK_Y: a white basin on a little vanity,
  a chrome tap, a toothbrush cup, a toothpaste tube, a soap dish, a rubber duck), low in the frame. No logos. Nothing in a
  camera space or between a camera and a face.

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox ns_cast)
Contract: see "Contract exports". All new drawings in the blush / floaters / yawn style (technique: cast_bean.ts + cast_kit
(faces: `face(..)` already has `cross` (cross-eyed) + `look`; hands), blush cast_red.ts (a portal disc in the head card at an
exact contract point + its self-check: do the same for the EYE), cast_body.ts (crew drawings), floaters fx_eye.ts). Expressions
land 0-3 frames before their word. One feeling per line.
- **BEAN** (cast_bean.ts; striped tee, joggers, the green headset round his neck): **His SCREEN-RIGHT EYE: the iris centre
  EXACTLY at EYEPORT_AT(id) (story EYEP_L / EYEPM_L), EYEP_D = the iris diameter, drawn with fx_port drawEyeFace colours
  (EYE_PAL) whenever a portal is near (PORTAL_SPANS -12: shot 2 72-100, shot 6 582-612, shot 8 802-830): no head tilt, no
  hand across it; self-check it (console.warn) like blush's cheek.** Poses: shot 2 the POINT at the viewer (screen-LEFT arm,
  foreshortened, a knowing smirk; it must READ as "you"); **shot 4 THE MEME** (see THE PEAK; a bigger MEME head card; the
  GIANT nose = a separate layer so it can swell on unsee); shot 6 PYJAMAS (a soft blue pyjama top with little moons, bed
  hair sticking up), the toothbrush (in his hand / mouth, foam), sleepy blink, leaning in, **the SACCADE gag: his pupils snap
  between his-left and his-right on SACCADES (no in-between drawing, ever: the ONE place a 1-frame step is the design)**,
  squinting suspicious; shot 8 strolling (a 2-drawing walk on frame pairs, whistling pursed lips), the stop, **CROSS-EYES**
  (face cross, eased in over the drift: draw intermediate pupil positions so the drift is smooth), the double cheek SLAP
  (both hands on his cheeks, squish), the cross-eyed turn + walk, **the BONK** (a squash against the pole, recoil, a bump
  rising on his forehead), dazed wobble, still cross-eyed, a goofy smile.
- **THE EDITOR** (new cast_editor.ts, from cast_body's crew kit): a generic bean film editor, a calm deadpan pro: green
  eyeshade visor, rolled sleeves + sleeve garters, a cardigan, a pencil behind his ear, headphones round his neck. Shot 3:
  watching (arms folded), the DELETE SLAM (palm ON DELETE_AT at filterAt.press: a full-arm slam), wiping his hands; the
  STAMPING (a rubber stamp in his hand: slam on each card at cardPoint(i) on stamp(i), ink on the stamp); a bored yawn
  (250-280); the GASP on "said" (308-: eyes wide, visor pushed up, hands up). Shot 5: deadpan, holding up the hand-lettered
  "SORRY" card (in both hands, the letters >= 5 % of the frame height, felt-pen wobble), one slow shrug. Shot 7: at the
  splicer: giant scissors in one hand (the blades close ON SNIP_AT on SNIPS), the tape (tears a strip, presses it on 700-712),
  a tidy pat; THE MAD-BARBER run (756-786: snipping in a blur, tongue out, visor askew: 2 drawings on frame pairs). Pad his
  card (raised arms, the scissors) so nothing touches a canvas edge.
- **Park extras (optional, only if they READ + stay out of faces / camera spaces)**: a couple of ducks on the pond in the
  POV, a pigeon on the path, a distant jogger: generic, small, no likenesses.
- **FX** (fx.ts; drawings in fx_draw.ts / fx_pop.ts / fx_cards.ts + new fx_*.ts): see the fx.ts header for the full list.
  Musts: **the EYEPORT card** (portK: on 8 frames before portals 1 + 2's pushes, through portal 3's dissolve to f1 + 6: crisp
  at 2048 as the camera reaches ~0.02 m: drawEyeFace: fibres, flecks, the catch-light: never a flat disc); the DELETE impact
  ring + eraser crumbs; the stamp ink splats; the peeled stamp fluttering; the "!" over the editor on "said"; THE MEME's
  pop-art ring BEHIND his head + horror lines + sweat drops (never over his face, in frame, off the watermark); the mirror
  gag's tiny "?" marks (scale in, beside his head); the SNIP flash at SNIP_AT; the whistle's MUSIC NOTES; the BONK burst +
  circling STARS. **fx_vision.tsx** (Nose.tsx draws it): **`NoseView`** (the POV nose: a big soft translucent pink nose
  silhouette from the bottom-centre, out of focus, ~34 % of the frame width, the two-eye double image; ON FROM FRAME 0; the
  chalk ring + arrow + "YOUR NOSE" drawn on stroke by stroke on "nose": >= 5 % of the frame height, never in the watermark
  corner; shot 2's faint viewer nose); **`BlinkWipe`** (the viewer's own EYELIDS: upper + lower lids with lashes, almond
  curves, soft skin shading, a dark wet inner edge: it must read as a BLINK and look rich at 1440x2560); **`MirrorFrame`**
  (shot 6: the mirror's bevelled edge round the frame, faint glass sheen streaks, toothpaste flecks + a little steam in the
  bottom corners, never over his eyes / the watermark; scales out + fades 596-606). Two-drawing alternations on frame pairs,
  never a per-frame strobe; scale/fade in, never pop; every effect gone before its shot's portal push / hard cut (except the
  portal faces).

**cam (lead, second wave, not a build agent):** story.ts CAMS / PORTALS + Nose.tsx CAP_Y, after the merge (the POV glide, the
point framing, the portal 1 landing (LEYE) + the glide to the wide, the stamp + OUTPUT framings, the meme framing, the mirror
push + close-up, the splicer landing, the dusk truck + lamppost framing).

## AUDIO (sound agent; audio = /home/user/nose-short/audio/mix.wav, muxed by out/runnose.sh with -shortest)
Copy the synth pipeline from **/home/user/blush-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis
only, no samples, no downloads, no voice cloning) into /home/user/nose-short/audio/, retarget build.py (FPS 30, **TOTAL 960,
DUR 32.0 s, N = 1536000 samples, 48 kHz stereo**, assert it; voice = ../voice/voice.wav (48 kHz mono, 31.21 s), words
../voice/words.json), and write **mix.wav: exactly 1536000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems:
stem_voice, stem_music, stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and soundfile / wave
(frames == 1536000). The voice sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a
key word (nose, everything, see, right, now, eyes, deletes, ignores, never, changes, said, unsee, sorry, now (420), weird,
mirror, eye, other, move, jump, cuts, stitches, together, blind, times, second, notice, okay, stop, nose, now).
Sound world: the park = a warm late-afternoon park (birdsong, distant kids, a duck quack, leaves; dusk: crickets + a soft lamp
hum); Brain HQ = a cosy old cutting room (a projector's whirr + sprocket clatter, relay clicks, a kettle-ish hum; night: the
same but quieter, a desk-lamp buzz); the bathroom = hushed blue dawn (a dripping tap, a faint fridge-ish hum from the hall,
a bird outside). **The BLINKS** = a soft wet "blink" (a short low "thup" + a tiny lash flutter), the same sound both times.
**The PEAK sting must be LOUD and COMEDIC**: at the hard cut 337 everything else cuts dead and a huge cartoon sting hits: a
pop-art horror "DUN-DUN-DUNNN" brass stab + an orchestra hit + a cymbal swell, a wobbly theremin "ooOOoo" of dread under "can't",
and on "UNSEE" (349) a second, bigger stab + a rubbery "BWOING" nose-swell stretch; it sits ~-6 dB under the voice WHILE a word
is spoken and blooms in the gaps (337 before "you", 366-385); it CUTS DEAD at 385 for the deadpan: "Sorry." lands in near
silence (just the HQ room tone + one cricket-dry "tick" of a clock). Make it the loudest moment of the mix (the hit stem near
the limiter; the voice stays intelligible).
Music map: A HOOK + RIGHT NOW (0-100) a breezy, curious walking tune (pizzicato strings + a bouncy upright bass + a glockenspiel,
brushed snare, in step with the POV bob: 2 steps per second); a "ta-da" ping on the ring (8) and a cheeky "dun!" on "Right
now" (63); a magical swirl INTO the eye (84-100); B HQ (100-337) a tidy little office groove (a ticking hi-hat, a walking bass,
a typewriter-ish mallet figure); the DELETE: a big mechanical "KA-CHUNK" + a rubbery eraser "squeak-squeak" + a sparkly "poof"
(166-186); the stamps: three rubber-stamp "THUNK"s + ink squelch (211, 226, 241), each answered by a deadpan bass "bomp"; a
yawn (250-280); "said it": the music STOPS dead (294), a peeling "fwip" (300), a pink alarm "BWEEP-BWEEP" (306-316) + three
"BOING"s as the noses pop back (306-318), a rising tension string tremolo + a slide-whistle up (314-336) INTO the cut; C THE
PEAK (above); D SORRY (385-416) near silence + one sad trombone "wah" AFTER the word (402-410) + the blink "thup" (412); E THE
TURN (416-612) a cool, gentle dawn theme (a mellow electric piano + soft vibes + a muted trumpet, blue + sleepy); the
toothbrush (a fizzy brushing "shk-shk-shk" 416-462), a tap drip; THE SACCADES: each jump is a tiny dry "tik" (a camera-shutter
click, 523, 533, 575, 584, 592) + a quizzical two-note "hm?" pluck after the first two; a magical swirl INTO the eye (594-612);
F CUT + STITCH (612-802) the HQ groove returns in a night-shift colour (muted, a lonely sax line); "jump": a whip "fwip" (642);
"cuts": a big scissors "SNIKT" (662) + the OUTPUT's dead-screen "thunk-hiss" (663) + a sudden drop to near silence (663-700);
"stitches": a tape-dispenser screech "SKRRRT" + a satisfied "pat-pat" + the picture's "bloop" back on (700-712), the groove
returns; "blind": the rapid snips "snip-snip-snip" (763, 771, 779), each with a tiny drop-out of the music (a 3-frame gate)
and the counter's mechanical "tk-tk-tk" roll; a swirl INTO the screen (786-802); G BUTTON (802-960) a warm dusk version of the
walking tune with a WHISTLED melody (BEAN whistling: a synthesized whistle, a little out of tune, 818-852), crickets; "Okay." the
whistle stops mid-note (852); the cross-eyes: a slow descending "woo-woo" slide (856-868); the slap: two cartoon "SLAP"s
(888, 892) + a rising "dwip" as the eyes uncross, then the slide again (904-914); BONK (935): a big hollow metal "BONNNG" of
the lamppost (ringing, decaying ~1 s) + a cartoon "boing" + twittering birdies (stars) to the end; a last warm chord under
the birdies, out by 960 (no tail past 32.0 s).

| frame | cue |
|---|---|
| 0-56 | the PARK ambience (birdsong, distant kids, leaves); POV footsteps on a sandy path (2 per second) |
| 0-46 | the breezy walking tune; a chalky "ta-da" ping as the ring draws on (6-14) |
| **47-57** | BLINK 1: a soft wet "thup" + a tiny lash flutter |
| **60-80** | "Right now.": a cheeky "dun!" stab on the point (62) |
| **84-106** | PORTAL 1: a magical swirl INTO the eye, a soft glassy "bloop" at the dissolve (100) |
| 100-337 | HQ: a projector whirr + sprocket clatter, relay clicks; the office groove |
| 104-134 | "Both eyes": two little radar "pings" as the rings pulse (L then R) |
| **166-186** | DELETE: a big mechanical "KA-CHUNK" (169), an eraser "squeak-squeak" + a sparkly "poof" |
| 190-212 | the glide: a soft whoosh |
| **211 / 226 / 241** | three rubber-stamp "THUNK"s + ink squelch, a deadpan bass "bomp" after each |
| 250-280 | the editor's bored yawn |
| **294-336** | "said it": the music stops dead (294), a peeling "fwip" (300), a pink alarm "BWEEP-BWEEP" (306-316), three "BOING"s as the noses pop back (306-318), a tension tremolo + slide-whistle up into the cut |
| **337** | THE HARD CUT: everything cuts dead -> |
| **337-385** | THE PEAK: "DUN-DUN-DUNNN" brass + orchestra hit + cymbal swell (337), a theremin "ooOOoo", a second bigger stab + a rubbery "BWOING" nose-swell on "unsee" (349); cuts dead at 385 |
| **385-416** | SORRY: near silence (room tone, one clock tick), a sad trombone "wah" after the word (402-410) |
| **404-417** | BLINK 2: the same wet "thup" (412) |
| **416-612** | THE TURN: hushed blue dawn (a dripping tap, a bird outside), the cool dawn theme; brushing "shk-shk-shk" (416-462) |
| **523 / 533 / 575 / 584 / 592** | the SACCADES: a dry shutter "tik" each; a quizzical "hm?" pluck after 523 + 533 |
| **594-618** | PORTAL 2: a swirl INTO the eye, a glassy "bloop" at the dissolve (612) |
| 612-802 | HQ night: the whirr, a desk-lamp buzz; the night-shift groove (a lonely sax) |
| **639-650** | "jump": a whip "fwip" |
| **662-712** | "cuts": scissors "SNIKT" (662), the OUTPUT's dead "thunk-hiss" (663), near silence; "stitches": a tape "SKRRRT" + "pat-pat" + a "bloop" as the picture returns (700-712) |
| **756-786** | "blind": "snip-snip-snip" (763, 771, 779), a 3-frame music drop-out on each, the counter's "tk-tk-tk" roll |
| **786-808** | PORTAL 3: a swirl INTO the screen, a glassy "bloop" at the dissolve (802) |
| 802-960 | the PARK at dusk: crickets, a soft lamp hum, a distant dog |
| **818-852** | BEAN's whistle (a little off-key), the warm walking tune; it stops mid-note on "Okay." (852) |
| **856-914** | the cross-eyes: a descending "woo-woo" slide (856-868); two "SLAP"s (888, 892) + a rising "dwip"; the slide again (904-914) |
| **935-960** | BONK: a hollow ringing "BONNNG" of the lamppost + a cartoon "boing" (935), twittering birdies to the end, a last warm chord, out by 960 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the ring, the cards, the stamps' ink, the SORRY card,
  the notes, the stars; colours blend, never switch). Steps ONLY at: the cuts (56, 337, 385, 416), the SACCADE pupils, the
  OUTPUT blackouts, the counter's digit roll start.
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards + the portal pushes are
  the lead's exceptions). Nothing in the POV path (PARKD) or the HQ / BATH camera spaces.
- **Props, cords, effects sane**: nothing crosses a face; held props are drawn IN the hand; no limb cut by a canvas edge (pad
  every card that bends, stretches, points or slams); no prop reads as something rude; no floating detached parts.
- **The key action must READ at phone size** (see the Lessons list).
- **Characters fully in frame on the key words**: BEAN's whole face + the pointing hand on right / now; both eye screens + both
  noses on eyes; the editor + the plunger on deletes; the editor + the card on each stamp (ignores / anything / changes); the
  OUTPUT screen's giant nose + the editor's gasp on said; the meme head + the whole giant nose on unsee; the editor + the SORRY
  card on sorry; BEAN's face (both eyes) on mirror / eye / other / move; the eye screens on jump; the editor + the scissors +
  the OUTPUT on cuts / stitches; the OUTPUT + the counter on blind; BEAN whole on notice / okay; BEAN's face on stop / nose;
  BEAN + the lamppost on the BONK.
- **No sun-shadow seams on faces** (world.ts: no character card receives sun shadows); no hard lightfx glow edge across a face.
- **Poses ease**: no 2-frame pose snaps (except the SACCADE pupils); holds end on a readable, funny face.
- No z-fighting: no coplanar surfaces (the screens' pictures sit >= 1 cm in front of the wall; side-by-side cards >= 3 cm apart
  in z). Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id, t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (grass tufts, flowers, tiles, film cans, reels, motes), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/ns_<name>" | grep -v TS6133`
- Stills (shared CPU with the parallel "tall" build: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4-0.5):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/ns_<name>/index.tsx COMP=NoseShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/nose/<name>/x_ <frames> 0.4`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`,
  local to the shot's place) or a temporary DEBUG camera in your own module (body_kit DEBUG_CAMS), but turn it OFF before
  reporting. Delete scratch stills you no longer need.
- Check frames: hook 0, 8, 20, 36, 50 | point 60, 66, 72, 84, 94 | HQ 100, 110, 124, 140, 168, 172, 180, 200, 214, 228, 244,
  270, 296, 308, 316, 330 | peak 337, 342, 350, 370, 384 | sorry 386, 395, 408 | mirror 418, 424, 440, 470, 522, 523, 524, 533,
  550, 575, 594, 604 | splice 612, 620, 640, 662, 668, 704, 712, 740, 764, 772, 780, 790 | button 800, 808, 820, 840, 856, 870,
  890, 914, 930, 936, 944, 959.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
