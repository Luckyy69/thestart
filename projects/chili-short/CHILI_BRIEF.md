# "Fake Fire" (why chili feels hot when it isn't + why birds don't feel it at all): build brief (shared by all agents)

Bean Stories short #30. Vertical cartoon science short, 32.0 s (TOTAL **960 frames @ 30 fps** = `CHILI_FRAMES`; voice 30.98 s,
last words "no mammals allowed." 893-924 + a 1.2 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good
AND FUNNY. This skeleton is a copy of "Invisible Nose" (src/videos/nose, brief /home/user/lookmatch/NOSE_BRIEF.md). **READ THE QA:
/home/user/lookmatch/NOSE_QA_A.md + NOSE_QA_B.md (and BLUSH_QA_A/B, TALL_QA_A/B, the older FLOATERS / YAWN / DIZZY QA files):
every finding there is a mistake you must not repeat** (the "Lessons" list below is the short version). Same post chain,
look/light system, captions, watermark, portals, BEAN, the kits (sets_kit / sets_tex / sets_btex / sets_dzkit / sets_dztex /
sets_paint / sets_ph / lightfx_kit / cast_kit / cast_bean / cast_nose / cast_yawn / cast_body / cast_folk / cast_editor / fx_draw /
fx_pop / fx_cards / fx_nose / body_kit / body_mat / body_tex / props_tex / props_draw: already copied in from nose's FINAL versions;
fx_port keeps nose's eye functions). Copy in (READ-ONLY sources) whatever else fits, under your own file prefixes:
- **nose = the latest everything**: sets_park.ts (an outdoor storybook set lit by the world rig: START THE STREET's technique from
  it), sets_hq.ts (Brain HQ, the editing suite: START THE HEAT DESK FROM IT), lightfx_place.ts (park shafts + motes, the HQ screen
  spill + the beacon sweeps), props_hq.ts / props_art.ts / props_park.ts (the DELETE plunger on a hazard pedestal = the FIRE
  button; the lamppost = how a 3D prop wobbles; the IGNORED stamp texture = how big readable lettering is painted), body.ts /
  body_scr.ts (round screens in a bezel, Dyn canvases that redraw only on change, the portal hand-over), cast.ts / cast_nose.ts
  (BEAN's poses, the meme head layer, the portal face self-check), cast_editor.ts (THE EDITOR = the base for the OFFICER),
  fx_nose.ts (impact rings, splats, the peak ring, stars), fx_vision.tsx (BlinkWipe: how a rich full-frame overlay is drawn).
- **blush** cast_red.ts (the meme head technique + a portal disc drawn in the head card at an exact contract point + its
  self-check), fx_blush.ts (pop-art burst ring, STEAM puffs); **floaters** sets_hill.ts (grass, tussocks, a big tree, a painted
  valley: START THE JUNGLE VALLEY FROM IT), cast_meme.ts; **yawn / headrush / dizzy** sets_hq + sets_hqtex + props_hq (Brain HQ),
  props_tv + props_tex Dyn canvases; **tall** (the latest folk + outdoor dressing).

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with
black ink lines. Family-friendly; every character GENERIC. **No real people, no likenesses, no real logos / brands / shop or
product names** (the market stalls have picture signs, no words; the chili is a generic chili; the bird is a generic songbird,
the burglar a generic masked pepper: NOT any existing mascot). ZERO glitches (renders unattended). **Backgrounds SHARP, not
blurry.** Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in Chili.tsx; captions take a per-frame `y`,
Chili.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Chili peppers aren't hot."), climbing to ONE twist: **birds can't feel chili at all,
   because the pepper WANTS birds to spread its seeds: the burn is a "NO MAMMALS ALLOWED" sign.** Button: the sign BONKS BEAN as he
   reaches for one more pepper; he backs away, dazed.
2. CAMERA: few cuts. Travel, LAND, then the key word is said on a still camera. Glides (**>= 20 frames, eased, the subject in
   frame on EVERY frame: no whips**) + 2 PORTALS (1 BEAN's open mouth -> the giant LIPS GATE of the tongue world: a DIVE, the push
   carries on through the lips, dissolve 86-98 | 2 the hero alarm's red beacon LAMP -> Brain HQ's round ALARM screen, bounce,
   dissolve 208-220) + 2 HARD CUTS (**255 THE PEAK**, 334 "You sweat.") + 1 LEAF WIPE (**497 = THE TURN**: big jungle leaves close
   over the frame, the cut hides under them) + 2 SEAMLESS shot changes (695, 784: the jungle shots 6 -> 7 -> 8 are one continuous
   camera in one place: NOTHING may change visibly at those frames).
3. LIGHT: low sun, long shadows, blue shade, haze. The golden late-afternoon MARKET STREET -> the warm pink MOUTH (low sun beams
   in through the lips + teeth) -> Brain HQ (dim, warm) -> **RED ALARM (238-248)** -> pop-art MEME -> the street -> **THE TURN "Now
   the weird part" (502, under the leaf wipe 484-510): everything after it is the JUNGLE RIDGE: cool blue-green shade, ONE warm
   low sun RIM from behind the chili bush (glowing leaf edges, glossy pepper highlights), layered blue haze over the valley.**
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **the HARD CUT at 255 (the first frame of shot 4) to BEAN
   with BULGING eyes, a FLAMETHROWER of cartoon fire roaring out of his mouth, STEAM from his ears, his HAIR standing straight
   up, on "screams FIRE..." (FIRE 256-273), held to the hard cut at 334**. It must be HILARIOUS and READ in one glance. **"at room
   temperature" (285-315) lands DEADPAN: the big calm THERMOMETER beside the inferno still reads 21°C.**

## Lessons from the nose (+ blush / tall / floaters / yawn / dizzy) QA (binding)
- **Captions OFF faces** (nose B #1, blush B #16): CAP_Y per shot (Chili.tsx), every switch in a word gap; keep faces, the
  thermometer's "21°C" badge, the padlock + "43°C", the FIRE button, the flame jet, the sign's letters out of the band.
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays CLEAR** of anything readable (nose B #7, #18): no
  steam, flames, sparks, stars, leaves, hair, sirens, gauges, sign corners, screen bezels there.
- **Every bubble, burst, label, card, note, star, flame, spray and sweat jet sits fully INSIDE the frame on every frame it is on**
  (nose B #7, #14: "?" + "BONK!" clipped). Anchor bursts toward screen-centre, hold them >= 10 frames.
- **Characters fully in frame, ARMS PRESENT** on their key words (nose A #4 the editor tiny, B #9 a detached arm, B #16 sleeve
  holes; blush A #1). See the "must be in frame" list in Rules.
- **No flat single-colour portal frames** (blush B #2; nose B #17 a muddy dissolve: BEAN's black "o" smeared over the editor): each
  push stops when the face spans ~80-100 % of the frame WIDTH: the MOUTHPORT card (lips, teeth, the tongue + the chili chunk, the
  throat) / the lamp (ribs, bulb, reflector) read at the dissolve; both faces painted from ONE fx_port drawing.
- **The key action must READ at phone size** (nose B #12 notes 2 %, #13 stars 2 %, A #2 the counter cut off; blush A #2, #10, B
  #7): **make signs, thermometers and gags BIG**: the chili (>= 15 % of the frame height in C1hook), the "21°C" badge (>= 6 %),
  the shrug, the CHOMP, the padlock + "43°C" (>= 5 %), the lockpick + the CLICK + the lamp going red, the FIRE slam (palm ON the
  cap) + the FIRE sign (>= 8 %), the flamethrower (>= 40 % of the frame width), the ear steam, the hair, the sprinkler sweat + the
  tear fountains (they cross >= 30 % of the frame width), the nose's legs (the nose >= 4 % of the frame height), the tumbleweed (>=
  8 %), the bird gulping (the pepper in its beak visible), the candy sparkle, the seeds + the sprouts (>= 1.2 m tall, readable from
  C7valley), the SIGN (letters >= 6 %, the crossed-out icon >= 12 %), the BONK + the stars (>= 6 %).
- **Frame shots so all key props read** (nose A #4: the splice shot lost the gag at phone size): every shot's key props are fully in
  frame AND big: the thermometer whole beside BEAN + the chili (shot 1), the box + lamp + lock + burglar (shot 2), the screen + the
  officer + the button + the sign (shot 3), the meme head + the whole flame jet + the thermometer (shot 4), BEAN + the sprays (shot
  5), the bird on its perch + BEAN (shot 6), the bird + the seeds + the sprouts (shot 7), the WHOLE sign + BEAN + the mother pepper
  (shot 8).
- **Meme exits clean, no double exposure** (blush B #3; nose C #21 a mouth cross-fade double exposure): the meme NEVER fades: it
  holds to the hard cut at 334. `memeAt.meme` is 1 for the whole shot 4. Expression changes swap drawings at a frame where the
  shapes match, or cross-fade parts (never two whole mouths at 50 %).
- **No 1-frame shape snaps** except the designed steps (the hard cuts 255 / 334, the cut under the leaves 497, the CLICK's shackle
  start, pepper i vanishing under the beak at PICKS[i], the chili's bite at 70 under the chomp burst): every pose / expression /
  prop change morphs or cross-fades over >= 4-6 frames (nose B #8 editor pose pops).
- **One continuous object** across hand-offs (nose A #3 the tape landed on the counter; B #6 the floating toothbrush): BEAN's chili,
  the milk glass, the lockpick, the officer's mug are drawn BY CAST IN THE HAND; the sign is ONE props object (it rises, holds,
  tips); the peppers the bird eats are props until PICKS[i], then cast's (in the beak) from that frame on, at the same spot.
- Plus: no camera whips; no fx over faces; no face shadow seams (no character card receives sun shadows); small labels >= 5 % of
  the frame height or left out; no limb cut by a canvas edge (pad every card that reaches / slams / flaps); no prop tangent on a
  head (nose B #13 a far lamp head behind his hair); no near-lens fly-bys (the dive through the lips gate: nothing within 0.5 m of
  its path); one shared drawing per portal face (fx_port.ts).

## Read first
- Script/facts: /home/user/chili-short/SCRIPT.md; words: /home/user/chili-short/voice/words.json (-> words.ts, generated: W =
  word starts (s), WE = ends, WF = start frames; repeats get suffixes: chili2, peppers2, your2/your3, you2, the2..the5, at2, a2,
  birds2, so2, its2).
- Timeline + contracts: **src/videos/chili/story.ts** (header = the four places; SHOTS; BEAT; LOOK_RAMPS; SUN_FROM; the state
  functions; contract points; CAMS / PORTALS / PORTAL_SPANS). Key everything off these. NEVER hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` character cards + `fxAt()` effect cards. Composition = Chili.tsx (captions + watermark + the meme flash at 255 +
  fx_vision.tsx's `LeafWipe` (story leafAt) over the 3D layers, under the captions). Card near-cull: cards closer than 0.6 m (x
  their scale) to the camera are dropped EXCEPT keys starting "bean". A card with `yaw` undefined faces the camera. **No character
  card receives sun shadows.**
- **The jungle shots 6, 7, 8 share ONE timeline**: their state functions (beanJAt, birdAt, seedsAt, motherAt) take the global t
  and return the same values whatever the id (story `inJungle(id)`); every module draws the jungle identically for ids 6-8.
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there.** Captions per Chili.tsx CAP_Y
  (first pass: 0.88-0.9 everywhere; the cam pass re-checks).
- Quality bar: /home/user/nose-short/invisible_nose_2k.mp4, /home/user/blush-short/red_alert_2k.mp4,
  /home/user/floaters-short/jelly_ghosts_2k.mp4, /home/user/yawn-short/catch_this_yawn_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 30 (the hook), 160 (the tongue), 300 (THE PEAK). Placeholders
  everywhere (grey boxes, labelled blobs) EXCEPT BEAN (the standing drawing with a face per beat).

## Places (separate world offsets; full layout in the story.ts header + sets_layout.ts)
| place | offset | what |
|---|---|---|
| STREET | (0,0,0) | a storybook MARKET STREET in the golden late afternoon (shots 1, 4 pop-art, 5). Cobbles along z (\|x\| < STREET_HW 2.4), market stalls both sides. **BEAN_L (0,0,0)** facing +z, head HEADP_L (0,1.3,0.035), **his OPEN MOUTH MOUTHP_L (0,1.215,0.05), MOUTH_D 0.13 = portal 1 out face** (the "AAH" after the bite, dead still from 78). **THE THERMOMETER (a cast character) THERMO_L (0.56,0,0.08) to his screen-right, THERMO_H 1.6, its "21°C" badge centre READ_L (0.56,1.08,0.1)**. The tumbleweed lane z TUMBLE_Z -2.4 (x -2.2 -> 2.2). The low sun rakes ACROSS the street from screen-left. STREETD camera space \|x\| < 1.4, z 0.6..5, y 0.8..2.2 EMPTY. |
| MOUTH | (1000,0,0) | INSIDE BEAN's MOUTH (shot 2), shrunk-down scale. **The giant LIPS GATE MGATE_L (0,1.5,6.0), MGATE_W 3.4 = portal 1 inn face** (an opening in a big outer face wall of BEAN skin, >= 12 x 14 m), the TONGUE crown y 0 from z 5.6 to the throat at -12 (\|x\| < 3.2), teeth cliffs beyond, the palate at y 4.6. **The HERO ALARM box ALARM_BOX_L (0.3,0,-0.5), ALARM_BOX_H 0.78; its PADLOCK LOCK_L (0.3,0.42,-0.27) marked "43°C"; its beacon LAMP ALARMP_L (0.3,0.98,-0.5), ALARMP_D 0.3 = portal 2 out face.** The alarm field alarmPoint(i), i < 9. **The BURGLAR's soles BURGLAR_L (-0.12,0,-0.2)** (he tiptoes in from x -1.6). MOUTHD camera space \|x\| < 0.9, y 0.4..2.0, z -0.2..9 EMPTY (the dive + the glide). |
| HQ | (2000,0,0) | BRAIN HQ: the HEAT DESK (shot 3). The FRONT WALL at HQ_FRONT -3.0 (room x +-3.6, ceiling 5.4) holds **the round ALARM screen ALARM_L (0,2.6,-2.92), ALARM_D 1.5 = portal 2 inn face**, the "FIRE" box sign FIRESIGN_L (0,4.05,-2.9), the two SIRENS SIREN_L (+-2.3,4.2,-2.75). **The OFFICER's soles OFFICER_L (-0.15,0,-1.5)** facing +z; **the FIRE button FIRE_L (0.62,0,-1.32), cap top FIRE_Y 1.02** (his screen-right hand). HQD camera space z -0.2..3.6 \|x\| < 1.4 y 1.0..3.4 EMPTY. |
| JUNGLE | (3000,0,0) | the JUNGLE RIDGE + the VALLEY (shots 6, 7, 8). The ridge floor y 0 for z > RIDGE_Z -2.6, the valley beyond (y down to -12, hills to z -90). **The hero CHILI BUSH BUSH_L (0.6,0,-0.9), BUSH_H 1.75, BUSH_R 0.95; the MOTHER PEPPER's face MOTHER_L (0.62,1.05,-0.32) (cast); the bird's PERCH PERCH_L (1.05,1.42,-0.55) (a sets branch); the 4 hero peppers PEPPER_L(i) by the perch (props); BEAN's soles BEANJ_L (-0.62,0,0.4); the SIGN's stake base SIGN_L (0.22,0,-0.1), board centre SIGN_Y 1.86, SIGN_W 1.3 x SIGN_H 0.8 (props); the sprouts SPROUT_L(i) on the valley slopes (props).** The bird's flight path = story birdAt (BIRD_K); its stroll 888-936 along z 0.8, x -1.5 -> 1.6. JUNGLED camera space \|x\| < 1.5, y 0.8..2.0, z 1.4..4.6 + the crane path over the bush (y 2.5..4 from z 3 to -1) EMPTY. |

## Shot table
| shot | frames | place | look | beats |
|---|---|---|---|---|
| 1 THE HOOK | 0-92 (portal 1 dissolve 86-98) | STREET | street | **On frame 0: BEAN on the golden market street holds up a BIG shiny red chili (his screen-right hand, beside his face, toward the thermometer), proud "check this out"; beside him the big calm cartoon THERMOMETER (a character: a round red bulb with a deadpan face, stubby arms, a glass tube with a BIG scale, the "21°C" badge).** "Chili peppers AREN'T (20) HOT (26).": the thermometer's red column bobs + SETTLES on 21°C (settle 16-30), its badge pings (24-34); "NOT (47) even a LITTLE (60).": the thermometer's slow DEADPAN SHRUG (48-66); 60-80 the camera glides in on BEAN's face; BEAN shrugs "fine then" and BITES the chili (CHOMP 64-72, a bite out of the tip from 70), the chili hand drops (72-80), his mouth hangs open "AAH... wait" (aah 74-80), eyes widening; head dead still from 78; PORTAL 1 (dive) pushes into his OPEN MOUTH (80-92) |
| 2 TONGUE SECURITY | 92-214 (dissolve 86-98; portal 2 dissolve 208-220) | MOUTH | mouth | the push carries on through the giant LIPS GATE (92-106) and glides low over the pink TONGUE LANDSCAPE (106-128): **"Your TONGUE (98) has TINY (111) HEAT (120) ALARMS (125)...": cute heat-ALARM boxes stand all over the tongue, their beacon lamps blinking on in a wave (108-128); the glide LANDS on the HERO box: its big brass PADLOCK reads "43°C"**; "and CHILI (167)": the BURGLAR, a red chili-pod bean in a black eye-mask + striped jumper, tiptoes in from screen-left (sneak 140-170) and kneels at the lock; **"PICKS (176) the LOCK (187).": the lockpick in, jiggling (176-187) ... CLICK: the padlock pops open, the beacon flips RED and spins (188-192)**, the burglar grins + tiptoes back; the alarm field goes red in a wave (192-212); PORTAL 2 (bounce) pushes into the red LAMP (196-214) |
| 3 BRAIN ALARM | 214-255 (dissolve 208-220; **HARD CUT out**) | HQ | hq -> **alarm (238-248)** | out of the round ALARM screen's beacon bezel the camera pulls back (214-232) to the HEAT DESK: the screen shows the hero alarm box going off (red lamp, open padlock, a big flame pictogram); **"So your BRAIN (228)": the OFFICER (nose's editor re-dressed as a duty officer) jolts, eyes bulging at the screen (see 220-228); "SCREAMS (237)": he SCREAMS + SLAMS the big red FIRE button (press 238-246: palm ON the cap, a camera nudge at 241), the "FIRE" sign lights, the sirens spin, the room goes RED ALARM** |
| 4 **PEAK** | 255-334 (**HARD CUT in, HARD CUT out**) | STREET | peak | **THE PEAK (255): BEAN's MEME fully on 255 (one warm-white flash + a camera kick): BULGING eyes (huge, bloodshot-free cartoon eyes popping forward), a FLAMETHROWER jet of cartoon fire roaring out of his mouth to SCREEN-LEFT, STEAM blasting from both ears, his HAIR standing straight up, beet-red face; "FIRE... (256-273)"; then "at ROOM (290) TEMPERATURE (297).": beside the inferno (screen-right) the big THERMOMETER stands perfectly calm, DEADPAN: 21°C, its badge pings (deadpan 284-), one slow blink (304-312); the flames gutter a little after "FIRE" (276-) but never stop; holds to the hard cut (never fades)** |
| 5 THE REACTIONS | 334-497 (**HARD CUT in**; leaf wipe 484-510) | STREET | street | the street again (BEAN singed, smoking hair): **"You SWEAT (340).": SPRINKLER sweat: rotating jets of sweat spraying from his scalp like a lawn sprinkler (336-372); "You CRY (378).": two arcing tear FOUNTAINS (375-410); "Your NOSE (418) RUNS (425).": his nose sprouts tiny legs (413-423) and RUNS off his face, down his body and off screen-right past the thermometer's feet (425-452), BEAN noseless + baffled**; glide 440-458 to BEAN + the thermometer: **"For NOTHING (463).": the thermometer: still 21°C, a second slow shrug (462-478); a TUMBLEWEED rolls across the street behind them (450-496), a cricket beat**; LEAF WIPE (484-510): big jungle leaves sweep in and close (484-493), shut (493-500, the cut at 497) |
| 6 THE TURN: THE BIRD | 497-695 (leaves part 500-510; **SEAMLESS out**) | JUNGLE | **jungle** | the leaves part on **THE TURN: "NOW (502) the WEIRD (511) part.": the jungle ridge, blue-green shade, a warm low rim from behind the glowing CHILI BUSH; BEAN (his nose back, a band-aid on it if wanted) sulks at the left with a big glass of MILK (sip 505-540)**; slow push (499-540); a BIRD (a generic round songbird) flutters in and lands on the perch (520-552); glide (540-562) closer; **"BIRDS (560) CAN'T (571) FEEL (578) it at ALL (591).": the bird plucks a pepper and swallows it, totally chill (gulp 585)**; **"They EAT (627) the HOTTEST (635) PEPPERS (644) like CANDY (661).": gulp, gulp, gulp (627, 644, 656), blissful; a candy sparkle on "candy" (661-676)**; BEAN horrified + jealous (jaw drop, the milk trembling 600-690) |
| 7 THE SEEDS | 695-784 (**SEAMLESS in + out**) | JUNGLE | jungle | the bird takes off (690-) over the valley; the camera rises over the bush and follows (690-724-740): **"Because the PEPPER (707) WANTS (717) birds to...": the MOTHER PEPPER on the bush winks at the bird (715-728)**; **"SPREAD (738) its SEEDS (749).": seeds drop from the bird in an arc (738-756) and CHILI PLANTS POP UP on the hills in a row behind it (744 + 6 i)**; 768- the camera starts back down |
| 8 THE BUTTON | 784-960 (**SEAMLESS in**) | JUNGLE | jungle | the glide (768-808) lands back on the bush, BEAN + the mother pepper: **"So the BURN (793) isn't an ACCIDENT (810).": her smug slow nod (795-810)**; **"It's a SIGN (853)": she HOISTS a big wooden sign on a stake up out of the bush (846-858, overshoot + wobble): "NO MAMMALS ALLOWED" + a crossed-out BEAN icon**; **"that says... NO (893) MAMMALS (900) ALLOWED (911).": still camera; the bird strolls past under the sign, unbothered (888-936); BEAN reads it, red-faced (870-)**; BEAN sneaks a hand toward one more pepper (926-936) ... **the sign tips down: BONK (940)** (stars, a squash); he backs away, dazed (946-960) |

Transitions: 1->2 PORTAL 1 (dive): push into BEAN's open mouth (the crisp MOUTHPORT card: fx_port drawMouthFace) -> 12-frame
dissolve at the same screen size into the giant LIPS GATE (painted with the same lips + teeth) -> the push carries on through the
lips | 2->3 PORTAL 2 (bounce): push into the red beacon (fx_port drawAlarmLamp, body's crisp lamp) -> dissolve into the ALARM
screen (the same lamp picture in the same bezel) -> pull back | 3->4 HARD CUT (THE PEAK) | 4->5 HARD CUT ("You sweat.") | 5->6 LEAF
WIPE (the cut at 497 under the shut leaves) | 6->7, 7->8 SEAMLESS (one continuous camera, one place).

## Beat list (frame per key word; story.ts W / WF / BEAT)
chili 0 (BEAN + the chili + the thermometer on from frame 0) | **arent 20, hot 26** (settle 16-30, ping 24-34) | **not 47,
little 60** (shrug 48-66) | glide 60-80 | bite 64-72 (bitten 70) | aah 74-80, still 78- | portal 1 80-106 (dissolve 86-98) |
your 91, **tongue 98**, has 105, tiny 111, heat 120, **alarms 125** (wave 108-128) | glide 106-128 | sneak 140-170 | **chili2
167** | **picks 176** (pick 174-187) | **lock 187 (CLICK; red 188-192)** | ring wave 192-212 | portal 2 196-232 (dissolve 208-220) |
so 218, **brain 228** (see 220-228) | **screams 237** (press 238-246, sign + sirens 240-, ALARM 238-248) | **cut 255 (HARD CUT: THE
PEAK)**, **FIRE 256** | at 285, **room 290, temperature 297** (deadpan 284-, blink 304-312) | **cut 334 (HARD CUT)**, you 334,
**sweat 340** (336-372) | you2 373, **cry 378** (375-410) | your3 411, **nose 418** (legs 413-423), **runs 425** (run 425-452) |
glide 440-458 | for 457, **nothing 463** (shrug 462-478, tumble 450-496) | leaf wipe 484-510 (cut 497) | **now 502 (THE TURN)**,
weird 511, part 519 | sip 505-540 | bird lands 520-552 | glide 540-562 | **birds 560**, cant 571, **feel 578**, it 585, **all 591**
(gulp 585) | horror 600-690 | they 620, **eat 627** (gulp 627), **hottest 635**, **peppers 644** (gulp 644), like 656 (gulp 656),
**candy 661** (sparkle 661-676) | take-off 690- | crane 690-740 | because 695, **pepper 707**, **wants 717** (wink 715-728) |
**spread 738** (drop 738-756), **seeds 749** (sprouts 744-776) | glide 768-808 | so2 784, **burn 793** (nod 795-810), **accident 810**
| its2 844, **sign 853** (hoist 846-858) | that 862, says 867 | read 870- | **no 893, mammals 900, allowed 911** (stroll 888-936) |
reach 926-936 | **BONK 940** (tip 934-940-948-958) | back + daze 944-960 | TOTAL 960.

## THE PEAK: frame 255
The hard cut is at **255** (BEAT.cut, the first frame of shot 4) and the MEME face is FULLY on at **255** ("FIRE" starts 256).
Why here: (1) the line is a wind-up and a punch: "So your brain screams..." (the officer slams the button: the room goes red)
"FIRE!" The face lands on "FIRE" and the viewer hears the payoff ON the flames; (2) it pays off everything we just saw: the
burglar picked the lock, the alarm went off, the brain panicked: now BEAN's whole head is the fire alarm; (3) it is the biggest
jump in the film: a dim red HQ -> BEAN's huge face in hot pop-art light with a jet of fire; (4) "at room temperature" then
lands DEADPAN on the SAME still shot: the calm thermometer reading 21°C beside the inferno is the joke of the whole film (the fire
is fake). Make it hilarious: eyes BULGING (huge, popping forward on little stalks or just enormous, tiny pupils), the mouth a
wide-open roaring "O" with the flame jet coming straight out of it, hair straight up like a flame itself, steam jets from the
ears, a beet-red face, sweat drops flying. The flame jet = layered cartoon fire (white core -> yellow -> orange -> red, curling
smoke at the tip, sparks), >= 40 % of the frame width, to SCREEN-LEFT (away from the thermometer). The thermometer = utterly
unbothered: half-lidded eyes, a tiny flat mouth, maybe sipping a little cup of tea; its badge "21°C" BIG and clear of the flames.
Never strobe: two-drawing flame + jitter on frame pairs (memeAt.flick / buzz). The meme head sits clear of the caption band
(captions 0.88 on his chest) and the watermark corner; the flames + steam stop short of the frame edges + the watermark. **It
never fades: shot 4 ends on the hard cut to "You sweat." (334): no double exposure.**

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `TOTAL` (960), `MIX_SAMPLES` (1536000), `FPS`, `BEAT`, `SHOTS`, `XFADE`, `LOOK_RAMPS`, `SUN_FROM`, `Look`
  ("street" | "mouth" | "hq" | "alarm" | "peak" | "jungle"), `Place` ("street" | "mouth" | "hq" | "jungle"), `inJungle`, `keys`,
  `beat2`, `smooth`, `glide`, `TEMP_C` (21), `ALARM_C` (43), `thermoLevel(c)`; overlays (global f): `leafAt(f)` ({shut}); state:
  `hookAt` (settle, ping, shrug, bite, bitten, aah, still), `tongueAt` (alarmOn(i), sneak, kneel, pick, jig, click, red, spin,
  ringOn(i), grin; `ALARM_N`), `hqAt` (see, scream, press, sign, sirens, spin), `memeAt` (meme, buzz, fire, flick, steam, deadpan,
  blink), `reactAt` (sweat, spin, cry, legs, run, gone, deadpan, shrug, tumble), `beanJAt` (sip, horror, read, reach, bonk, back,
  daze; `BACK_DX`), `birdAt` (pos, mode, flap, land, pluck(i), gulp(i), chill, candy, stroll; `GULPS`, `PICKS`), `seedsAt` (drop,
  sprout(i); `SPROUT_N`), `motherAt` (wink, nod, hoist, tip; `SIGN_TIP`); palettes `EYE_PAL`, `CHILI_PAL`, `TONGUE_PAL`,
  `ALARM_PAL`; contract points STREET / MOUTH / HQ / JUNGLE, BEAN_L, HEADP_L, EYEP_L, MOUTHP_L / MOUTH_D, THERMO_L / THERMO_H /
  READ_L, STREET_HW, TUMBLE_Z, MGATE_L / MGATE_W, TONGUE_Z0 / TONGUE_Z1 / TONGUE_HW / PALATE_Y, ALARM_BOX_L / ALARM_BOX_H, LOCK_L,
  ALARMP_L / ALARMP_D, alarmPoint(i), BURGLAR_L, HQ_FRONT / HQ_HW / HQ_H, ALARM_L / ALARM_D, FIRESIGN_L, OFFICER_L, FIRE_L / FIRE_Y,
  SIREN_L, RIDGE_Z, BUSH_L / BUSH_H / BUSH_R, MOTHER_L, PERCH_L, PEPPER_L(i), BEANJ_L, SIGN_L / SIGN_Y / SIGN_W / SIGN_H, SPROUT_L(i);
  `CAMS`, `RIDE`, `PORTAL_SPANS`, `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `STREETD`, `MOUTHD`, `HQD`, `JUNGLED`, `worldSun`, `rigAt`, `class Sets`; looks.ts `LookDef`,
  `LOOKS` (all 6), `SunKey`, `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK`, `fkAt`, `class LightFx`.
- body.ts (b): `BOX_AT`, `LOCK_AT`, `LAMP_AT`, `SCREEN_AT`, `class Body`.
- props.ts (b): `FIRE_AT`, `FIRESIGN_AT`, `SIREN_AT`, `PEPPER_AT(i)`, `SIGN_AT`, `SIGN_C`, `SPROUT_AT(i)`, `class Props`.
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` ("bean" | "thermo" | "burglar" | "officer" | "bird" | "mother"),
  `handAt(id,t,who)`, `BEAN_SC`, `BEAN_AT`, `beanAt(id,t)`, `MOUTHPORT_AT(id)` (== STREET + story MOUTHP_L exactly), `mouthAt(id,t)`
  (the flamethrower origin), `THERMO_SC`, `THERMO_AT`, `BURGLAR_SC`, `burglarAt(id,t)`, `OFFICER_SC`, `OFFICER_AT`, `BIRD_SC`,
  `MOTHER_SC`, `MOTHER_AT`.
- fx.ts (c): `fxAt(id,t,cam): FxPlace[]`, `MOUTHPORT_C(id)`, `portK(id,f)`; fx_port.ts (THE shared pictures) `drawMouthFace(g, cx,
  cy, w, {chunk})` (cast's mouth, fx's MOUTHPORT card, sets' LIPS GATE), `drawAlarmLamp(g, cx, cy, R, {k, spin})` (body's hero lamp +
  field lamps + the HQ screen's bezel + feed), `drawThermoBadge(g, cx, cy, R, c)` (cast's thermometer), `drawChili(g, x, y, L, rot,
  {bite})` (cast's chili + burglar, sets' / props' peppers), + nose's `drawEyeFace` / `drawIris` / `irisAt` / `drawEyeBezel`;
  fx_vision.tsx `LeafWipe({f, shut})`.

## Looks (looks.ts; first pass in place)
street (the golden late-afternoon market: a honey low sun raking across the street from screen-left, long awning + crate shadows,
blue shade, warm dusty haze) -> mouth (warm wet pinks, plum-blue shade, the low sun beaming in through the lips + teeth from
behind the camera: long papillae shadows) -> hq (the dim cosy heat desk: warm practicals + the screen's glow) -> **alarm (238-248:
a RED wash, maroon shade, faces readable, the siren sweeps)** -> HARD CUT peak (pop-art: the street pushed hot orange-red, magenta
shade) -> HARD CUT street -> **jungle (THE TURN, under the leaf wipe at 497: cool blue-green shade everywhere, ONE warm low sun
from behind the bush (backlight: glowing leaf edges, glossy pepper rims), layered blue valley haze: felt the instant the leaves
part)**. SUN GROUPS (SUN_BEARING / SUN_EL): street = street + peak (shots 1, 4, 5; SUN_FROM 4:1, 5:1); mouth = mouth (2); hq = hq +
alarm (3); jungle = jungle (6, 7, 8; SUN_FROM 7:6, 8:6).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/ch_<name>/videos/chili/` (already created from the base; merge base =
/home/user/lookmatch/chili_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit story.ts /
world.ts / Chili.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W / WE / BEAT and
tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code against the names; the
lead merges. Do NOT touch src/videos/chili (the lead's base), src/videos/nose, blush, tall or any other short (copy what you
reuse INTO your sandbox under your own prefix), or any other sandbox. Keep CPU use modest (three builders share the machine).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | ch_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_street / sets_mouth / sets_hq / sets_jungle (placeholders), sets_kit, sets_tex, sets_btex, sets_dzkit, sets_dztex, sets_paint, sets_ph), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | ch_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tex, props_draw) |
| c CAST + FX | ch_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_nose, cast_kit, cast_yawn, cast_body, cast_folk, cast_editor), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox ch_sets)
Contract: see "Contract exports" (keep names/types). Story state you read: tongueAt (red / spin / ringOn: the red sweeps in the
mouth), hqAt (sirens / spin / sign: the red alarm sweeps), memeAt (fire: the flame glow), birdAt / seedsAt (nothing to draw: keep
the perch + SPROUT_L spots clear), PORTAL_SPANS. Technique: nose sets_park.ts + lightfx_place.ts (outdoor set + shafts), nose
sets_hq.ts (Brain HQ), floaters sets_hill.ts (the valley), sets_kit imat / Aperture / lset, blush sets_trig.ts (own rigs).
- **THE MARKET STREET (sets_street.ts; STREETD)**: the hero set of the first half (shots 1, 4, 5). A gorgeous storybook market
  street: warm cobbles, stalls both sides with striped awnings, wooden counters, crates + baskets HEAPED with glossy chilies (red,
  orange, green), strings of dried red chilies (ristras) hanging from the awning poles, bunting high across the street, shopfronts
  with PICTURE signs (a pepper, a cup, a loaf: NO words), potted plants, a little square + fountain far down the street, a painted
  skyline. Behind BEAN in C1hook / C4meme / C5bean: a stall + awning + sky, SHARP + readable, never a busy pattern right behind
  his face, the chili or the thermometer's badge. The tumbleweed lane (z -2.4) clear. Rigs: street (golden), peak (pop-art: hot
  orange-red, magenta shade, the stalls still readable).
- **INSIDE THE MOUTH (sets_mouth.ts; MOUTHD)**: cute + gorgeous, never gross. THE LIPS GATE (portal 1 inn): the opening's lips +
  upper teeth painted from fx_port drawMouthFace's colours + shapes (at the dissolve the camera is ~8.7 m out from the gate (92)
  -> 2.4 m (106): the outer face wall of BEAN skin fills everything round the lips: no other feature); THE TONGUE LANDSCAPE: a
  rolling pink plain (TONGUE_PAL) with rounded papillae bumps (instanced), the midline groove, a wet sheen + glints, curling up
  into big glossy white molar cliffs (gum-pink bases); the ridged palate overhead; the uvula + a dark throat far back (a cool
  haze). Gently rolling but LEVEL where interior's alarm boxes stand (ALARM_BOX_L, alarmPoint(i)). Rig: mouth (warm; the sun beams
  in through the lips + the gaps between the teeth from behind the camera).
- **BRAIN HQ: THE HEAT DESK (sets_hq.ts; HQD)**: nose's final editing suite re-dressed as the brain's cosy old heat + pain
  SECURITY DESK: a dark padded front wall framing interior's round ALARM screen + props' FIRE sign + the sirens (all CLEAR); a wall
  of little round dial gauges + indicator bulbs (no words), a pin-board of tongue maps (pictures), a fire bucket + a coiled fire
  hose, a kettle + mugs, a coat stand with a security cap. Rigs: hq (warm dim practicals + the screen's glow), alarm (a RED wash).
- **THE JUNGLE RIDGE + THE VALLEY (sets_jungle.ts; JUNGLED)**: the second half's hero set (shots 6-8). THE CHILI BUSH: a wild
  bird's-eye chili bush (woody branches, glossy dark leaves, white star flowers, LOTS of small glossy upright red + orange
  peppers), its sturdy PERCH branch (PERCH_L), space left for props' 4 hero peppers, cast's mother pepper (MOTHER_L) and props'
  sign stake (SIGN_L, the sign rises from INSIDE the bush: leave a gap); around: monstera + banana leaves, ferns, vines, mossy
  roots + rocks, leaf walls framing both sides; beyond the ridge THE VALLEY: rolling green hills in layered blue haze, a winding
  river, misty far ridges, a far waterfall; open grass at SPROUT_L(i). Behind BEAN / the sign in C6wide / C8sign: valley haze +
  sky, SHARP + readable, never busy behind a face or the sign's letters. Rig: jungle (blue-green shade, warm low backlight rim).
- **LOOKS (looks.ts)**: tune all 6 per RULE 3 (first pass in the file). THE TURN (500-510: the leaves part straight onto the
  jungle: a different world at once); "alarm" red but faces readable; "peak" pop-art.
- **LIGHTFX (lightfx.ts + lightfx_place.ts StreetFx / MouthFx / HqFx / JungleFx, all NOINK, transparent, depthWrite false)**: see
  the lightfx.ts header: the street's low shafts between the awnings + dust/spice motes + a warm rim behind BEAN + the
  thermometer; the peak's pop-art glow behind his head + a hot bloom BEHIND the flames; the mouth's sun shafts through the lips +
  teeth (the dive flies through them) + mist motes + tongue glints, then the lamp's ROTATING red sweep (>= 6 frames per sweep) +
  the field's red glows; HQ's screen glow + the siren sweeps + the FIRE sign's glow; the jungle's rim glows + god rays + pollen +
  valley haze + a river glint. Guard faces (cast headAt), the "21°C" badge and the sign. Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox ch_interior)
Contract: see "Contract exports". Story state: tongueAt, hqAt, birdAt (PICKS), motherAt, seedsAt, PORTAL_SPANS, ALARM_PAL /
CHILI_PAL. Technique: nose body.ts + body_scr.ts (a round screen in a bezel + Dyn canvases that redraw only on change), nose
props_hq.ts + props_art.ts (the DELETE plunger on a hazard pedestal; the IGNORED stamp's big painted lettering), nose
props_park.ts (the lamppost's wobble), body_mat Batch / glassMat / tmat.
- **THE HEAT ALARMS (body.ts, shot 2)**: the heroes of the mouth. THE HERO ALARM BOX (ALARM_BOX_L): a chunky, cute heat-alarm box
  (a cream enamel box, rounded corners, rivets, a hazard stripe, a speaker grille, two stubby feet in the tongue); on top its
  BEACON LAMP (ALARMP_L, ALARMP_D: fx_port drawAlarmLamp on a crisp 2048 Dyn canvas: green "armed" glow -> RED with a ROTATING
  reflector on tongueAt.red / spin: **PORTAL 2's out face: at the dissolve the lamp spans ~80 % of the frame width: ribs, bulb +
  reflector read, never a flat red disc**); on its front the big brass PADLOCK (LOCK_L) engraved **"43°C" in BIG digits (>= 5 % of
  the frame height in C2lock)** + a keyhole: on tongueAt.click the shackle POPS up + swings open (3 frames + a bounce); a small
  dial window (the needle swings into the red on the click). THE ALARM FIELD (alarmPoint(i)): smaller copies (~0.6 x) blinking
  on in a wave (alarmOn(i)) and going red in a wave (ringOn(i)); merged / instanced, lamp states on shared textures.
- **THE HQ ALARM SCREEN (body.ts, shot 3)**: ALARM_L, ALARM_D, glass >= 1 cm off the wall, a chunky BEACON BEZEL painted with
  drawAlarmLamp's rim (**PORTAL 2 inn: through the dissolve (208-220) the screen shows the SAME red lamp picture at the SAME size
  as the tongue's lamp**), then the alarm feed (the hero box with its open padlock + a flashing red lamp + a BIG flame pictogram,
  no words, >= 20 % of the screen), a red border throb on hqAt.sign (8-frame, no strobe), scanlines + a glint.
- **PROPS (props.ts)**: STREET: the hero dressing by BEAN (a crate of chilies + a basket on the nearest counter, a ristra, a
  hand-cranked fan, a chalkboard with a CHILI PICTURE): nothing within 0.5 m of BEAN_L / THERMO_L, nothing in STREETD's camera
  space or the tumbleweed lane. HQ: **THE FIRE BUTTON (FIRE_AT: a huge red mushroom cap on a hazard pedestal, a flipped-up clear
  safety cover, a FLAME pictogram plate (>= 5 % in C3wide); squashes on hqAt.press with the officer's palm ON it)**, the officer's
  console (dials, a microphone, a red phone), **THE "FIRE" BOX SIGN (FIRESIGN_AT: chunky letters >= 8 % of the frame height in
  C3wide, dark until hqAt.sign, then lit red-orange, a slow throb)**, **THE TWO SIRENS (SIREN_AT: red rotating beacons on brackets,
  rotors on hqAt.spin)**. JUNGLE: **THE 4 HERO PEPPERS (PEPPER_AT(i): big glossy red pods on stems by the perch; pepper i gone from
  PICKS[i], a little stem bounce)**; **THE SIGN (SIGN_AT: a rustic wooden board on a stake, "NO MAMMALS ALLOWED" in 3 BIG hand-
  painted lines (>= 6 % of the frame height in C8sign) + a red no-entry circle-slash over a cartoon BEAN/mouse silhouette (>= 12
  %); a crisp 2048 texture; rises out of the bush on motherAt.hoist (overshoot + wobble), tips toward screen-left onto BEAN's head
  on motherAt.tip (pivot = the stake base, SIGN_TIP rad: the board's left end meets his head at the BONK 940))**; **THE SPROUTS
  (SPROUT_AT(i): little chili plants that POP up on the slopes on seedsAt.sprout(i), overshoot + leaf flutter, red dots of
  peppers, >= 1.2 m tall)**. No logos. Nothing in a camera space or between a camera and a face.

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox ch_cast)
Contract: see "Contract exports". All new drawings in the nose / blush / floaters style (technique: nose cast.ts + cast_nose.ts
(BEAN: poses, arms, the meme head layer, the eye self-check), cast_kit (faces + hands), blush cast_red.ts (the meme head), nose
cast_editor.ts (crew), blush fx_blush.ts (steam)). Expressions land 0-3 frames before their word. One feeling per line.
- **BEAN** (start from nose's cast_nose.ts BEAN; striped tee, joggers, the green headset round his neck). Shot 1: holding the BIG
  shiny chili (fx_port drawChili, >= 15 % of the frame height) up beside his face in his screen-right hand, proud; a "fine then"
  shrug, the CHOMP (64-72: the chili to his mouth, cheeks puffed, a bite gone from 70), the chili hand drops (72-80) and **his
  mouth hangs open "AAH" (74-80): THE PORTAL FACE: the open mouth centred EXACTLY on MOUTHPORT_AT(1) (story MOUTHP_L), MOUTH_D
  wide, drawn with fx_port drawMouthFace (the tongue + a chili chunk); from 68 no head tilt / move, no hand or chili across it;
  self-check it (console.warn) like nose's eye.** Shot 4: **THE MEME** (a bigger MEME head card: bulging eyes, the roaring "O"
  mouth at mouthAt(4) (the flame origin), hair standing straight up, beet red, sweat; jitter on memeAt.buzz). Shot 5: singed +
  smoking hair; sweating (the sprinkler is fx), **CRYING (bawl; the fountains are fx: start them AT his eyes)**, the NOSE: on
  reactAt.legs his nose sprouts legs (the nose becomes its own little card at his nose position: same drawing), **runs off** on
  reactAt.run (a 2-drawing scamper on frame pairs: down his chest, off screen-right past the thermometer's feet: it must READ),
  his face NOSELESS + baffled (gone), then deadpan "For nothing." Shots 6-8: nose back (+ a little band-aid), a big glass of MILK
  in hand (sip), sulking; horror + jealousy on the gulps (jaw drop, the milk trembling); reading the sign red-faced; the sneaky
  reach (926-936); **the BONK** (a squash, eyes spiral/cross, a bump rising), backing away dazed (back, BACK_DX) with stars.
- **THE THERMOMETER** (new cast_thermo.ts; shots 1, 4, 5): a big CALM cartoon thermometer character (THERMO_H 1.6 tall incl.
  feet): a round red BULB at the bottom with a deadpan face (half-lidded eyes, a tiny flat mouth), two stubby arms, little
  feet, a tall glass tube with a BIG black scale (0-50 C, ticks + numbers 10/20/30/40/50 >= 2.5 % of the frame height), the
  red column at thermoLevel(21) (it bobs + settles on hookAt.settle), **the "21°C" badge (fx_port drawThermoBadge) centred on
  READ_L, >= 6 % of the frame height in C1hook / C4meme / C5two, never covered**. Shrugs (hookAt.shrug, reactAt.shrug: palms up,
  the tube tilting slightly, deadpan), the deadpan ping + one slow blink in the meme (memeAt.deadpan / blink): optionally a tiny
  teacup. Pad its card (the shrug arms).
- **THE BURGLAR** (new cast_burglar.ts; shot 2): a generic red chili-pod bean (CHILI_PAL: a glossy curved pepper body with a
  green calyx cap + stem, little legs + gloved hands), a black eye-mask, a striped jumper; tiptoes in (sneak: a 2-drawing
  tiptoe on frame pairs), kneels (kneel), the lockpick (a thin pick + a tension wrench, drawn IN his hands) in the keyhole at body
  LOCK_AT jiggling on tongueAt.jig, the CLICK (his eyes go wide, a grin: grin), tiptoes back. It must READ at phone size.
- **THE OFFICER** (new cast_officer.ts from nose's cast_editor.ts; shot 3): the brain's heat-desk duty officer: a security cap, a
  hi-vis sash, a walkie-talkie on the belt, a mug; jolt + eyes bulging at the screen (see), the SCREAM (scream: mouth wide,
  hands up) + the FIRE SLAM (press: a full-arm slam, palm ON props FIRE_AT). Pad his card.
- **THE BIRD** (new cast_bird.ts; shots 6-8): a generic round cartoon songbird (a bright plumage, a little crest, a short beak,
  NOT any existing mascot), centre at birdAt.pos: flying (flap: 2 drawings on frame pairs), landing (land), perching; plucking a
  pepper (pluck(i): the pepper IN its beak from PICKS[i]) and gulping (gulp(i): a cartoon bulge going down), blissfully chill
  (chill: half-shut happy eyes), the candy moment (candy); seeds (fx); the stroll (stroll: a 2-drawing waddle, unbothered,
  maybe whistling). ~0.42 m tall; it must READ in C6bird + C7valley (fx may add a soft halo in C7valley if it gets small).
- **THE MOTHER PEPPER** (new cast_mother.ts; shots 6-8): a big glossy red pepper hanging at the bush front (MOTHER_L) with a sly,
  smug face + two leaf arms: the wink on "wants" (wink), the smug nod (nod), the HOIST (her leaf arms push the sign's stake up on
  motherAt.hoist: her hands ON the stake), the tip (she gives it a nudge). Stays put (she grows on the bush).
- **FX** (fx.ts; drawings in fx_draw.ts / fx_pop.ts / fx_cards.ts / fx_nose.ts + new fx_*.ts): see the fx.ts header for the full
  list. Musts: **the MOUTHPORT card** (portK: on from portal 1's f0 - 8 (72) to the dissolve's end (98): drawMouthFace crisp at
  2048 as the camera reaches ~0.3 m: never a flat dark disc); the CHOMP burst + crumbs; the CLICK burst; THE MEME's FLAMETHROWER
  (>= 40 % of the frame width, to screen-left, layered, 2 drawings on frame pairs) + EAR STEAM + a pop-art ring BEHIND his head;
  the SPRINKLER sweat + the TEAR FOUNTAINS; the TUMBLEWEED; the CANDY SPARKLES; the SEEDS + sprout puffs; the BONK burst + STARS
  (>= 6 %, inside the frame, near the contact point). **fx_vision.tsx `LeafWipe`** (Chili.tsx draws it): big glossy jungle leaves
  (monstera / banana + chili-bush leaves with a couple of red peppers + white star flowers on the leading edges; veins,
  highlights, ink outlines; cool blue-green with a warm rim) sweep in from the sides + bottom, **COVER the frame 100 % during
  493-500** (the cut at 497), then part fast so the jungle shows on "Now" (502: >= 60 % open). Rich at 1440x2560. Two-drawing
  alternations on frame pairs, never a per-frame strobe; scale/fade in, never pop; every effect gone before its shot's portal
  push / hard cut / the leaf wipe (except the portal face).

**cam (lead, second wave, not a build agent):** story.ts CAMS / PORTALS + Chili.tsx CAP_Y, after the merge (the hook framing +
the glide onto the mouth, the dive through the lips + the glide over the tongue to the box, the lock framing, the HQ wide, the
meme framing (fire + thermometer), the reaction framings + the 2-shot, the jungle wide + bird framing, the crane + the valley,
the glide back + the sign framing with the bird's stroll clear of the caption band).

## AUDIO (sound agent; audio = /home/user/chili-short/audio/mix.wav, muxed by out/runchili.sh with -shortest)
Copy the synth pipeline from **/home/user/nose-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis only, no
samples, no downloads, no voice cloning) into /home/user/chili-short/audio/, retarget build.py (FPS 30, **TOTAL 960, DUR 32.0 s, N
= 1536000 samples, 48 kHz stereo**, assert it; voice = ../voice/voice.wav (resample to 48 kHz mono if needed; 30.98 s), words
../voice/words.json), and write **mix.wav: exactly 1536000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems:
stem_voice, stem_music, stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and soundfile / wave
(frames == 1536000). The voice sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a key
word (chili, hot, little, tongue, alarms, chili, picks, lock, brain, screams, FIRE, room temperature, sweat, cry, nose, runs,
nothing, now, weird, birds, feel, all, eat, hottest, peppers, candy, pepper, wants, spread, seeds, burn, accident, sign, no
mammals allowed).
Sound world: the street = a warm late-afternoon market (distant chatter murmur (no words), a pigeon coo, an awning flap, a
far accordion-ish drone in the music only); the mouth = a soft wet cave (a low warm hum, a slow drip, gentle breath swells); Brain
HQ = the cosy heat desk (a relay click, a kettle-ish hum, a ticking dial); the jungle = cool + alive (tropical birds far off,
insects, leaves rustling, a distant river). **The PEAK sting must be LOUD and COMEDIC**: at the hard cut 255 everything cuts dead
and a huge cartoon sting hits: a pop-art brass "BWAAAH" stab + an orchestra hit + a cymbal crash, under it a ROARING cartoon
FLAMETHROWER (a wide noisy "FWOOOOSH" with crackle, 255-334, ducked -6 dB under the words, blooming in the gaps), two kettle-
whistle STEAM shrieks from the ears (257, 268), a boiling-over rumble; on "room temperature" (285-315) the roar keeps going but
the music drops to ONE deadpan pizzicato "plink" + a tiny triangle "ting" on the thermometer's badge ping (286) and a soft "blink"
tick (308): the contrast IS the joke; it CUTS DEAD at 334. Make it the loudest moment of the mix (the hit stem near the limiter;
the voice stays intelligible).
Music map: A HOOK (0-92) a sunny, cheeky market tune (a plucky guitar-ish pluck + a bouncy upright bass + a little marimba,
light hand percussion); a "ding" on the thermometer settling (26), a deadpan bass "bomp" on the shrug (52); a big comedic CHOMP
(68) + a crunchy chew; a hollow "aaah" cave swell + a magical WHOOSH into the mouth (80-98); B TONGUE (92-214) a sneaky
pizzicato heist tune (tiptoe pizz, a walking bass, a vibraphone): tiny "bip" chirps as the alarms blink on in a wave (108-128),
tiptoe plucks under the sneak (140-170), lockpick "tink-tink-tink" (176-187), a big mechanical "CLICK-CLACK" (187) + a rising
ALARM "WEE-OO" (188-214), a whoosh INTO the lamp (196-214); C HQ (214-255) the heist tune's bass turns into a tense office
throb; the officer's jolt "boing" (221), his SCREAM (a short cartoon "AAAH!" synth-vocal-free: a brassy rising squeal) + a
huge "KA-CHUNK" button slam (241) + fire-bell clangs + two sirens whooping (240-255), a riser INTO the cut; D THE PEAK (above);
E REACTIONS (334-497) a sad-trombone-ish comic shuffle: "You sweat.": a lawn-sprinkler "tch-tch-tch" (336-372); "You cry.": two
gushing fountain streams + a sobbing trombone wah (375-410); "Your nose runs.": a tiny scampering "pitter-patter" + a slide-whistle
down (413-452); "For nothing.": the music STOPS, one cricket "chirp... chirp", a dry wind + a tumbleweed rolling rustle
(450-496); the LEAF WIPE: a big leafy "SHWOOSH" + a jungle-bird call as the leaves part (484-510); F THE TURN (497-695) a cool,
lush jungle theme (a mellow marimba + soft flute + a hand drum, a warm pad): the bird's wing flutters + a cheerful tweet on
landing (552), a crisp "pluck" + a satisfied "GULP" per pepper (585, 627, 644, 656) + a happy chirp, a sparkly "ting-a-ling"
on "candy" (661-676); BEAN's horrified little "glk" (604); G SEEDS (695-784) the theme lifts + soars as the camera rises
(695-740), a sly "wink" ping (717), seeds pattering (738-756), five rising "POP"s as the plants sprout (744-776, a rising
pentatonic run); H BUTTON (784-960) the theme settles, sly + smug (a muted trumpet line): a smug "hmm" bassoon nod (795-810), the
sign rising with a wooden "SHUNK" + a boing wobble (846-858), a tiny ta-da on "sign" (853), the bird's waddle "pip-pip" steps
(888-936), a held breath under "no mammals allowed" (893-924: the music thins so the line lands); the sneaky reach (926-936) a
tiptoe pluck ... the sign's wooden "WHACK-BONK" (940) + a cartoon "boing" + twittering birdies (stars) + a deflating slide-whistle
as he backs away; a last warm chord under the birdies, out by 960 (no tail past 32.0 s).

| frame | cue |
|---|---|
| 0-92 | the MARKET STREET ambience (chatter murmur, a pigeon, an awning flap); the cheeky market tune |
| **20-34** | "aren't hot": a little "ding" as the column settles on 21°C (26) |
| **48-66** | "Not even a little": a deadpan bass "bomp" on the thermometer's shrug (52) |
| **64-80** | the CHOMP (68) + a crunchy chew; a hollow "aaah" cave swell |
| **80-98** | PORTAL 1: a magical WHOOSH into the mouth, a wet "bloop" at the dissolve (92) |
| 92-214 | INSIDE THE MOUTH: a soft wet cave hum, a slow drip; the sneaky pizzicato heist tune |
| **108-128** | "tiny heat alarms": a wave of tiny "bip" chirps as the lamps blink on |
| 140-174 | the burglar's tiptoe plucks |
| **176-187** | "picks the lock": lockpick "tink-tink-tink" |
| **187-214** | "lock": a big "CLICK-CLACK" (187), a rising alarm "WEE-OO" (188-), the field's alarms joining in a wave (192-212), a whoosh INTO the lamp (196-214) |
| **214-232** | PORTAL 2: a glassy "bloop" at the dissolve (214), the pull-back whoosh |
| **220-236** | "So your brain": a jolt "boing" (221), a tense office throb |
| **237-255** | "screams": the officer's brassy scream-squeal, the "KA-CHUNK" slam (241), fire-bell clangs + two siren whoops (240-), a riser into the cut |
| **255** | THE HARD CUT: everything cuts dead -> |
| **255-334** | THE PEAK: brass "BWAAAH" stab + orchestra hit + cymbal crash (255), the FLAMETHROWER roar + crackle (255-334, ducked under words), two kettle-whistle steam shrieks (257, 268); "room temperature": the music drops to one deadpan pizzicato "plink" + a tiny triangle "ting" (286), a soft blink tick (308); cuts dead at 334 |
| **334-372** | "You sweat.": a lawn-sprinkler "tch-tch-tch" |
| **375-410** | "You cry.": two gushing fountain streams + a sobbing trombone "wah" |
| **413-452** | "Your nose runs.": a scampering "pitter-patter" + a slide-whistle down |
| **450-496** | "For nothing.": the music STOPS; one cricket "chirp... chirp", a dry wind + the tumbleweed's rustle |
| **484-510** | THE LEAF WIPE: a big leafy "SHWOOSH" (484-493), a jungle-bird call as the leaves part (500) |
| 497-960 | THE JUNGLE ambience (far tropical birds, insects, leaves, a distant river); the lush jungle theme |
| **520-552** | the bird flutters in, a cheerful tweet on landing (552) |
| **579-660** | the bird's crisp "pluck" + a satisfied "GULP" per pepper (585, 627, 644, 656) + a happy chirp |
| **661-676** | "candy": a sparkly "ting-a-ling" |
| 600-690 | BEAN's horrified little "glk" (604) |
| **690-740** | the take-off flutter (690), the theme lifts + soars with the crane |
| **715-728** | "wants": a sly "wink" ping (717) |
| **738-776** | "spread its seeds": seeds pattering (738-756), five rising "POP"s as the sprouts pop up (744, 750, 756, 762, 768) |
| **795-810** | "burn ... accident": a smug bassoon "hmm" on the nod |
| **846-858** | "sign": the sign rising with a wooden "SHUNK" + a boing wobble, a tiny ta-da (853) |
| **888-936** | the bird's waddle "pip-pip" steps; the music thins under "no mammals allowed" (893-924) |
| **926-960** | the sneaky reach (a tiptoe pluck), the sign's "WHACK-BONK" (940) + a cartoon "boing" + twittering birdies, a deflating slide-whistle as he backs away, a last warm chord, out by 960 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the badge ping, the click burst, the flames' start is the
  hard cut, the sprays, the tumbleweed, the sparkles, the sprouts, the sign, the stars; colours blend, never switch). Steps ONLY
  at: the cuts (255, 334, 497), the chili's bite (70, under the chomp burst), the padlock's click start (187), pepper i vanishing
  under the beak (PICKS[i]).
- **Seamless boundaries 695 + 784**: every module draws the jungle as a function of the global frame (story inJungle): nothing may
  change between frames 694/695 and 783/784 except continuous motion (check them as a pair).
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards + the portal pushes are the
  lead's exceptions). Nothing in the dive's path (MOUTHD) or the STREET / HQ / JUNGLE camera spaces.
- **Props, cords, effects sane**: nothing crosses a face; held props are drawn IN the hand; no limb cut by a canvas edge (pad every
  card that bends, stretches, reaches or slams); no prop reads as something rude (the bird's seed drop is a sprinkle from its feet
  / a seed pouch: never droppings); no floating detached parts.
- **The key action must READ at phone size** (see the Lessons list).
- **Characters fully in frame on the key words (arms present)**: BEAN + the chili + the WHOLE thermometer + its badge on hot /
  little; BEAN's whole open mouth on the push (80-92); the hero box + lamp + padlock ("43°C") on alarms; the burglar + the lock on
  chili / picks / lock; the screen + the officer + the button + the FIRE sign on brain / screams; the meme head + the whole flame
  jet + the WHOLE thermometer + its badge on FIRE / room temperature; BEAN's head + the sprays on sweat / cry; BEAN's face + the
  nose with legs on nose / runs; BEAN + the thermometer + the tumbleweed on nothing; the bush + BEAN on now / weird; the bird on
  its perch + BEAN on birds / feel / all / eat / peppers / candy; the mother pepper on wants; the bird + the seeds + the sprouts
  on spread / seeds; the WHOLE sign + BEAN + the mother pepper on sign / no / mammals / allowed; BEAN + the sign on the BONK.
- **No sun-shadow seams on faces** (world.ts: no character card receives sun shadows); no hard lightfx glow edge across a face.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting: no coplanar surfaces (the screen's picture sits >= 1 cm in front of the wall; side-by-side cards >= 3 cm apart in
  z; the sign's board >= 2 cm in front of the bush leaves). Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id, t). Seeded randomness only (bridge/cast `hh`).
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (papillae, cobbles, chilies, leaves, alarm boxes, grass, motes), textures
  <= 2048, CPU-friendly frames; canvases redraw only when their content changes.
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p . 2>&1 | grep "sandboxes/ch_<name>" | grep -v TS6133` (the
  whole-project tsc takes ~2-3 min: run it in the background).
- Stills (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4-0.5):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/ch_<name>/index.tsx COMP=ChiliShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/chili/<name>/x_ <frames> 0.4`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`, local
  to the shot's place) or a temporary DEBUG camera in your own module (body_kit DEBUG_CAMS: its E() helper offsets x by 2000 =
  HQ; MOUTH is 1000), but turn it OFF before reporting. Delete scratch stills you no longer need.
- Check frames: hook 0, 20, 30, 52, 60, 68, 76, 84, 90 | tongue 94, 100, 112, 126, 150, 168, 180, 187, 190, 200, 210 | HQ 214, 224,
  232, 238, 242, 250 | peak 255, 262, 280, 296, 310, 333 | reactions 334, 345, 365, 385, 405, 420, 430, 445, 460, 470, 485, 493,
  496 | jungle 497, 500, 505, 515, 535, 552, 565, 585, 600, 630, 645, 660, 670, 690, 694/695, 710, 720, 740, 750, 765, 775,
  783/784, 795, 810, 830, 850, 856, 870, 895, 905, 915, 930, 938, 941, 950, 959.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
