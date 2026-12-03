# "Shower Star" (why you sing better in the shower + the studio twist): build brief (shared by all agents)

Bean Stories short #32. Vertical cartoon science short, 26.67 s (TOTAL **800 frames @ 30 fps** = `SHOWER_FRAMES`; voice 25.36 s,
last word "too." 745-755 + a 1.5 s button), final render 2K (1440x2560). TOP MODEL, NO SPARE MODE: insanely good AND FUNNY.
This skeleton is a copy of "Hangry" (src/videos/hangry, brief /home/user/lookmatch/HANGRY_BRIEF.md). **READ THE QA:
/home/user/lookmatch/HANGRY_QA_A.md + HANGRY_QA_B.md + CHILI_QA_A/B.md (and NOSE_QA_A/B): every finding there is a mistake you
must not repeat** (the "Lessons" list below is the short version). Same post chain, look/light system, captions, watermark, BEAN,
the kits (sets_kit / sets_tex / sets_btex / sets_dzkit / sets_dztex / sets_paint / sets_mat / sets_ph / lightfx_kit / cast_kit /
cast_bean / **cast_hb** (hangry's final BEAN head + body + the never-flipping arm solve) / cast_yawn / cast_body / cast_folk (with
hangry's `armsFn` / `frontFn` / `coat` / `ring` / `flush` hooks) / cast_editor / cast_officer / fx_draw / fx_pop / fx_cards /
fx_nose / body_kit / body_mat / body_tex / props_tex / props_draw: already copied in from hangry's FINAL versions). Copy in
(READ-ONLY sources) whatever else fits, under your own file prefixes:
- **nose = the bathroom**: src/videos/nose/sets_bath.ts (mint tiles + grout, the frosted window, sets_kit `curtain`, its own imat
  rig), props_bath.ts (the sink, a rubber duck, a toothbrush cup), body_scr.ts.
- **hangry = the latest everything**: cast.ts (BEAN via cast_hb: hStand / hArms / hHead, the solveArm fixed-side IK, the RAGE meme
  head layer = how the DIVA head is built), cast_sloth.ts / cast_brain.ts (new non-bean character technique = the CAT), cast_folk
  `coat` (the engineer's cardigan), props_cafe.ts / body_dial.ts (crisp Dyn dial faces = the ECHO knob + VU meters), props_lab.ts
  (the BOARD's Dyn canvases), lightfx_place.ts (café shafts + motes = the SUNBEAM; the lab lamp pool = the studio lamp), sets_lab.ts
  (a cosy room at blue dusk = the studio shell), fx_vision.tsx (NapkinWipe: the eased full-frame wipe = the CurtainWipe's model).
- **chili** fx_chili.ts (steam puffs), **blush** fx_blush.ts (pop-art burst ring, sparkles), **yawn** cast_bean seat modes.

House style: flat bean-head characters (Canvas2D cards, ink outlines) in a colourful, contrasty, painted three.js 3D world with
black ink lines. Family-friendly; every character GENERIC. **No real people, no likenesses, NO REAL SINGERS, no real logos /
brands / product names** (the shampoo bottles have a bubble icon only; the gadgets on the speaker wall are generic, logo-free;
the gold disc on the studio wall is plain; the singer is a generic bean, not anyone famous). **BEAN in the shower is a plain bean
body (no anatomy), hidden below the waist by the SUDS bank + the tub; framed waist-up.** ZERO glitches (renders unattended).
**Backgrounds SHARP, not blurry.** Watermark + captions on (common/Watermark.tsx, common/Captions.tsx, wired in Shower.tsx;
captions take a per-frame `y`, Shower.tsx CAP_Y).

## THE 4 RULES (the channel's, binding)
1. SCRIPT: line one is a strange fact ("Your shower is a cheat code for singing."), climbing to ONE twist: **music studios FAKE
   shower echo on purpose: they add it to almost every voice you hear, so your favourite singer is basically singing in a shower
   too.** Button: BEAN wipes the steamed-up booth window: the singer inside is in a SHOWER CAP with a RUBBER DUCK under a
   SHOWERHEAD mic, the booth tiled like a shower; BEAN's thumbs up.
2. CAMERA: few cuts. Travel, LAND, then the key word is said on a still camera. Glides (**>= 18 frames, eased, the subject in frame
   on EVERY frame: no whips**) + 4 SEAMLESS shot changes (67, 163, 268 in the bathroom; 659 in the studio: one continuous camera per
   place: NOTHING may change visibly at those frames) + 2 HARD CUTS (**408 "Bad singer?"** the dry hallway; **448 THE PEAK**) + 1
   **CURTAIN WIPE** (close 470-482, shut 482-484, **the cut at 484 = THE TURN**, swept off 484-497).
3. LIGHT: low sun, long shadows, blue shade, haze. The BATHROOM: **a LOW WARM SUNBEAM through the frosted window, steam haze, BLUE
   TILE SHADE** -> a GOLDEN swell on "deep and rich" (356-368) -> the HALLWAY (flat, cool, drab: no magic out here) -> THE PEAK
   (the shower as a STAGE: hot spotlight, magenta/violet) -> **THE TURN "Now the weird part" (484, under the curtain wipe): the
   MOODY STUDIO at night: cool deep blue everywhere, warm amber pools from the floor lamp + the VU meters + the desk LEDs, the red
   REC lamp** -> on "shower" (734-748) the wiped booth window spills WARM shower-gold light into the room. The turn must READ as a
   light change at once (warm/steamy -> deep blue/amber).
4. FACES: one feeling per line. BEAN's MEME face ONLY at the peak: **the HARD CUT at 448 ("Not in here.") to BEAN the DIVA ROCK
   STAR in the shower: eyes shut, head thrown back, mouth wide BELTING into the shampoo-bottle mic held like a stadium mic, a
   SHOWER CAP with shampoo FOAM bursting out of it like a rock-star mane, the other arm flung up (a rock fist / devil-horns-free
   "point to the sky"), sparkles, a hot SPOTLIGHT from above, shampoo bubbles floating. Held to the curtain wipe (fully covered at
   482): it never fades.** "Bad singer?" (408-447) is the DEADPAN setup: BEAN dry in the hall, earnest, singing into a hairbrush,
   the note CRACKS (broken notes fall + shatter), the cat flattens its ears + covers them, BEAN freezes awkwardly.

## Lessons from the hangry + chili QA (binding)
- **Captions OFF faces + key signs** (hangry A5: "emergency" sat on the EMERGENCY plate): CAP_Y per shot (Shower.tsx), every switch
  in a word gap; keep faces, the CHEAT CODE banner, the wobbly / gold notes, the duck, the cat, the diva's mic, "ECHO", the speaker
  wall, the booth's wiped patch + the singer out of the band.
- **The watermark corner (top-left: x < 420, y 150-215 at 1080x1920) stays CLEAR** of anything readable ON EVERY FRAME of every move
  (hangry A11: a sign drifted into it during a glide): the banner, notes, waves, ribbon, sparkles, steam, the showerhead, the
  window, the RECORDING lamp, gadgets: none there. Check the glides 56-74, 266-288, 576-598, 646-674.
- **Every bubble, banner, note, ring, sparkle, steam puff sits fully INSIDE the frame on every frame it is on.** Anchor toward
  screen-centre, hold >= 10 frames.
- **Characters fully in frame, ARMS PRESENT** on their key words; **no arm-pose flicker** (hangry A2: an elbow side flipped in one
  frame; B6: three hands): use cast_hb solveArm (fixed elbow side); pose changes cross-fade along a path >= 8 frames; a two-drawing
  alternation (singing mouth, sway, sparkle) changes ONE small part, never the whole arm.
- **Held props stay IN hands and never cross faces** (hangry B9/B11/B16: dolls + a sandwich swept across faces): the shampoo mic
  sits BELOW + beside the mouth (never over it), the hairbrush likewise, the singer's duck at chest height, BEAN's wiping palm on
  the glass beside his head (never over his eyes), the engineer's hand ON knobGrip. Drawn by cast on the hand's card every frame.
- **No double exposure at transitions**: the curtain wipe COVERS 100 % for 482-484; the meme never fades; no dissolves in this short.
- **The key action must READ at phone size (key words >= 6 % of the frame height)**: "CHEAT CODE ACTIVATED" (letters >= 6 %), "+100
  SINGING" (>= 5 %), the voice-wave + the tile FLASH (a flash >= 8 % across), the echo RIBBON (thick, bright), THE WOBBLY NOTE (>=
  8 % of the frame height, its worried face readable), the shiny note, the BASS RINGS (>= 40 % of the frame width), the DUCK's hop
  (>= 5 %), THE GOLD NOTE (>= 8 %), the broken note (>= 6 %) + the cat (>= 12 % of the frame height), THE DIVA head (>= 35 % of
  the frame height, mic + cap + foam in frame), "ECHO" (>= 6 %) + the knob turn (the knob >= 20 % of the frame width in C7knob),
  the speaker wall's glows (each gadget >= 4 %), the wiped patch (>= 30 % of the frame width by 734) + the singer's cap + duck
  inside it (cap + duck each >= 5 %), the thumbs up (>= 6 %).
- **Don't reveal a gag's character before the narration mentions it** (hangry A1/A12: the sloth + the brain showed early): the
  WOBBLY note first appears at 231 (wobbly 233); the gold note at 358 (deep 362); the broken note at 417 (singer?); the DIVA only at
  448; the singer's SHOWER CAP + DUCK + showerhead mic + shower tiles are HIDDEN by the fog until the wipe reaches them (~728-734,
  shower 735); the cat may sit visible from 408 (it is set dressing) but reacts only from 421.
- **Meme exits clean**: memeAt.meme = 1 for the whole shot 6; small-part two-drawing alternations only (sway / sparkle), never two
  heads at 50 %.
- **Wipes ease smoothly: <= 12 % of the frame width per frame** (hangry A17/B4: the napkin snapped 20-30 %/frame): story
  `curtainAt` is a 12/13-frame trapezoid over a 1200 px travel (max ~11 %/frame); fx_vision must not add jumps.
- **Light changes READ** (hangry B18/B20: the "dusk" looks didn't read): the turn at 484 is warm-steam -> deep-blue-and-amber; the
  "rich" swell + the "booth" spill must be visible, not subtle.
- **No one-frame lighting pops**: lightfx / rig changes ramp over >= 8 frames. **Emissives stay coloured** (amber VU <= 1.2, the
  REC lamp saturated red, never white).
- Plus: no camera whips; no fx over eyes/mouths; no face shadow seams; small labels >= 5 % of the frame height or left out; pad
  every card that reaches / flings / wipes (no limb cut by a canvas edge); no prop tangent on a head (the showerhead, the niche,
  the window edge, the mic stand); no near-lens fly-bys; one shared drawing per thing (fx_port).

## Read first
- Script/facts: /home/user/shower-short/SCRIPT.md; words: /home/user/shower-short/voice/words.json (-> words.ts, generated: W =
  word starts (s), WE = ends, WF = start frames; repeats get suffixes: your2/3, over2, the2-4, and2-4, on2, every2, voice2, you2,
  singer2, is2, singing2, in2, a2, shower2, so2).
- Timeline + contracts: **src/videos/shower/story.ts** (header = the three places; BEAT; SHOTS; LOOK_RAMPS; SUN_FROM; CURTAINS /
  curtainAt; ECHO_KEYS / echoAt / hitK; the state functions; contract points; palettes; CAMS). Key everything off these. NEVER
  hard-code seconds.
- world.ts (lead-owned) calls Sets, Body, Props `.update(id,t,f,cam)`, LightFx `.update(id,t,f,cam,sunDir,look)`, then draws
  `castAt()` cards + `fxAt()` cards. Composition = Shower.tsx (captions + watermark + the peak flash at 448 + fx_vision.tsx's
  `CurtainWipe` (story curtainAt) over the 3D layers, under the captions). Card near-cull: cards closer than 0.6 m (x scale) to the
  camera are dropped EXCEPT keys starting "bean". A card with `yaw` undefined faces the camera. **No character card receives sun
  shadows.**
- **The bathroom shots 1-4 share ONE timeline (bathAt, global t); the studio shots 7-8 share ONE timeline (studioAt)** (story
  `inBath(id)`, `inStudio(id)`): every module draws them identically for those ids. Shot 6 (THE PEAK) is the bathroom too but its
  own moment (memeAt; the curtain open; bathAt returns its neutral open state there).
- Safe zones (1080x1920): **watermark top-left (x < 420, y 150-215): NOTHING readable goes there.** Captions per Shower.tsx CAP_Y
  (first pass 0.88-0.9; the cam pass re-checks).
- Quality bar: /home/user/hangry-short/hangry_2k.mp4, /home/user/chili-short/fake_fire_2k.mp4, /home/user/nose-short/invisible_nose_2k.mp4.
- Skeleton stills (rendered + checked by the lead, deleted): 30 (the hook: silhouette through the curtain + the banner), 330 (the
  booms), 460 (THE PEAK), 600 (the speaker wall), 740 (the reveal). Placeholders everywhere EXCEPT BEAN (standing / meme mode).
- Fast typecheck (~10 s): `cd /home/user/remotion-demo && npx tsc --noEmit -p tsconfig.sh.json 2>&1 | grep -v TS6133 | grep "sh_<name>"`.

## Places (separate world offsets; full layout in the story.ts header + sets_layout.ts)
| place | offset | what |
|---|---|---|
| BATH | (0,0,0) | BEAN's TINY BATHROOM in the late afternoon (shots 1-4 one camera, 6 THE PEAK). Room x +-1.5, back wall z -1.25, door wall z 3.0 (behind the cameras), ceiling 2.6. **The tub ALCOVE along the back wall: tiled side walls at x +-0.78 (ALCOVE_HW) from z -1.25 to -0.45 (ALCOVE_Z); the BATHTUB TUB_L (0,0,-0.86), 1.56 x 0.78, rim TUB_Y 0.55; the CURTAIN on a rail at z -0.44 (CURTAIN_Z), RAIL_Y 2.12; BEAN standing IN the tub: soles BEAN_L (0,0.14,-0.86), head HEAD_L (0,1.44,-0.825), his singing MOUTH_L (0,1.34,-0.78); the SHOWERHEAD SHOWERHEAD_L (0.3,2.06,-1.1); the FROSTED WINDOW in the screen-left alcove wall WINDOW_L (-0.78,1.78,-0.85) 0.46 x 0.56 (the sunbeam's source); the shampoo NICHE NICHE_L (-0.42,1.12,-1.25); the DUCK on the rim DUCK_L (0.5,0.55,-0.56); the SINK SINK_L (1.22,0,0.75) + MIRROR_L (1.48,1.45,0.75) on the screen-right wall; the voice-wave hit points ECHO_KEYS.** BATHD camera space \|x\| < 0.9, z -0.2..2.9, y 0.9..2.2 EMPTY. |
| STUDIO | (1000,0,0) | the MOODY STUDIO (shots 7, 8; one camera). Room x +-3.0, ceiling 3.0, **the BOOTH WALL at z -2.2 (STUDIO_BACK) with the BOOTH WINDOW BOOTHWIN_L (-0.62,1.48,-2.2) 1.3 x 1.06 (FOGGED glass) + the booth DOOR BOOTHDOOR_L (0.75,0,-2.2) + the REC lamp RECLAMP_L (0.75,2.3,-2.14); THE BOOTH behind (to z -4.4), tiled like a shower: the SINGER SINGER_L (-0.66,0,-3.25), the SHOWERHEAD MIC MIC_L (-0.42,1.62,-2.95); the MIXING DESK DESK_L (0.15,0,-0.95) 2.3 x 0.75, front top 0.86, controls facing +z; THE ECHO KNOB ECHO_L (-0.35,0.93,-0.82), ECHO_R 0.11, tilted ~35 deg to camera; the VU METERS VU_L (0.55,1.14,-1.3); the ENGINEER seated BEHIND the desk facing the camera ENGINEER_L (0.85,0.45,-1.62); THE SPEAKER WALL SPKWALL_L (2.95,1.45,-0.7) on the screen-right wall, 2.6 (along z) x 2.0; the floor LAMP LAMP_L (-1.9,0,-1.4); BEAN (shot 8) soles BEANST_L (-0.12,0,-1.86), hidden behind the desk until he pops up; his fog WIPE centre WIPE_C (-0.62,1.5,-2.17), wipeHand(f).** STUDIOD camera space \|x\| < 1.4, z -0.2..3.8, y 1.0..2.0 EMPTY. |
| HALL | (2000,0,0) | the plain HALLWAY (shot 5). Back wall z -1.0; **BEAN dry: soles HB_L (-0.1,0,-0.25), head HBHEAD_L; the closed BATHROOM DOOR BATHDOOR_L (-1.25,0,-0.98); the CONSOLE table CONSOLE_L (0.78,0,-0.72), top 0.74; the CAT on it CAT_L (0.8,0.74,-0.68).** HALLD camera space \|x-0.2\| < 1.0, z 0.6..3.0 EMPTY. |

## Shot table
| shot | frames | place | look | beats |
|---|---|---|---|---|
| 1 THE HOOK | 0-67 (**SEAMLESS out**) | BATH | bath | **On frame 0: the steamy bathroom, the closed frosted curtain glowing warm (the window behind), BEAN's dark SILHOUETTE behind it singing into a shampoo bottle (sing frame pairs).** "Your SHOWER (8) is a CHEAT (24) CODE (33)": the arcade **"CHEAT CODE ACTIVATED"** banner pops (cheat 22-30, out 56-64), **"for SINGING (44)."**: a pixel "+100 SINGING" pops off his mic (plus 44-50); the silhouette warms to his real colours (sil 38-46, still behind the closed curtain); **BEAN FLINGS the curtain open like a stage curtain (curtain 46-58, his palm on curtainEdgeAt)**, revealing himself mid-song in the tub. Slow push 0-48; glide 56-74 into the alcove mouth |
| 2 BOUNCE | 67-163 (**SEAMLESS**) | BATH | bath | lands 74 (C2stall: BEAN in the tub, the back + side walls): **"Hard TILES (75) BOUNCE (86) your VOICE (100) BACK (108)...": a glowing cyan voice-WAVE leaves his mouth (84), hits the left tiles (92: the tile FLASHES + a ripple), the right (100), the back (106), and comes BACK to his ear (114: his eyebrows pop, delighted)** (ECHO_KEYS, trailing echo copies); **"OVER (132) and OVER (146).": faster ping-pong L-R-L-R-L-R (128-158), every hit flashing** |
| 3 SMEAR | 163-268 (**SEAMLESS**) | BATH | bath | glide 150-168 closer (C3close): **"The ECHOES (169) SMEAR (179) TOGETHER (188)...": the echo copies blend into ONE soft glowing RIBBON looping round BEAN (ribbon 166-200)**; **"and HIDE (218) every WOBBLY (233) NOTE (245).": a sad, wiggly, off-key green NOTE character pops out of his mouth (wob 231-241), the ribbon SWALLOWS + smooths it (241-250), it pops out STRAIGHT + SHINY, proud (shine 250-262)**; BEAN sings on, eyes closed, blissful |
| 4 BOOM | 268-408 (**SEAMLESS in; HARD CUT out**) | BATH | bath -> **rich (356-368)** | glide 266-288 back to the door (C4room: the WHOLE tiny room): **"And the TINY (277) ROOM (287) BOOMS (296) on the LOW (314) NOTES (320)...": BEAN drops his voice: fat blue LOW notes + big BASS RINGS from his chest (BOOMS 296, 306, 317, 328), the tiles shake, the RUBBER DUCK hops on the rim, the niche bottles wobble, the mirror rattles**; glide 334-356 back in (C4rich): **"so you sound DEEP (362) and RICH (382).": his note turns a fat, velvety GOLD note (gold 358-376), BEAN puffs up proudly (chest 360-372, a deep-voice "barrel chest" face), the light swells golden** |
| 5 BAD SINGER? | 408-448 (**HARD CUT in + out**) | HALL | hall | **DEADPAN: BEAN DRY in the plain hallway (his striped tee, a HAIRBRUSH mic), earnest, singing: "BAD (408) SINGER (417)?": the note CRACKS (crack 417-423: a strained face, the note splits), the broken halves + shards fall + shatter (fall 418-442), the CAT on the console flattens its ears + covers them (cat 421-429), BEAN freezes, awkward (awk 432-446)**. Still camera (slow push) |
| 6 **PEAK** | 448-484 (**HARD CUT in; CURTAIN WIPE out: close 470-482, cut 484**) | BATH | diva | **THE PEAK (448): "NOT (448) in HERE (458).": BEAN THE DIVA ROCK STAR (meme fully on 448, one warm-white flash + a camera kick): eyes shut, head back, BELTING into the shampoo-bottle mic, shower cap + a foam mane, the free arm flung to the sky, sparkles twinkling (frame pairs), a hot spotlight, bubbles. It never fades: the shower CURTAIN sweeps over it (470-482)** |
| 7 THE TURN: THE STUDIO | 484-659 (curtain off 484-497; **SEAMLESS out**) | STUDIO | **studio** | **THE TURN: "NOW (484) the WEIRD (492) part.": the curtain sweeps off to screen-left onto the MOODY STUDIO (deep blue, amber VU glow, the lamp pool, the red REC lamp): the engineer behind the desk nodding, the FOGGED booth window (a pale singer shape swaying behind it)**; "MUSIC (520) STUDIOS (530)" on the wide; glide 524-542 down onto the desk (C7knob): **"FAKE (544) this on PURPOSE (562).": the engineer CRANKS the big ECHO knob from a little to MAX (knob 546-564, overshoot, the LED arc lights up, the tiny showerhead icon at MAX glints)**; **"They ADD ECHO (589) to...": the echo RIBBON (the bathroom's ribbon look) pours out of the booth window over the desk (ribbon 566-596)**; glide 576-598 to the wall (C7wall): **"ALMOST (601) EVERY VOICE (620) you HEAR (633).": the WALL of speakers / radios / phones / TV / earbuds lights up row by row as ribbon strands reach each one (wall 600-638)** |
| 8 THE BUTTON | 659-800 (**SEAMLESS in**) | STUDIO | studio -> **booth (734-748)** | glide 646-674 to the booth window (C8booth: the window big, the engineer screen-right): **"So your FAVOURITE (669) SINGER (680)...": the fogged window, the singer a pale ghost behind it; "is BASICALLY (707) SINGING (721) in a...": BEAN pops up from behind the desk (rise 698-710) and WIPES the fog in growing circles (wipe 712-734, palm on wipeHand); "SHOWER (735)": the cleared patch REVEALS the singer belting in a SHOWER CAP under a SHOWERHEAD mic, a RUBBER DUCK in hand, the booth TILED like a shower, steam (reveal 734-742), warm light spills out (LOOK booth); "TOO (745).": BEAN turns to camera: THUMBS UP + a knowing grin (thumbs 746-758), the engineer grins + nods (eng 738-750)**; hold to 800 (the singer keeps belting, the duck squeaks a little star) |

Transitions: 1->2->3->4 SEAMLESS (one bathroom camera) | 4->5 HARD CUT (408) | 5->6 HARD CUT (448: THE PEAK) | 6->7 CURTAIN
WIPE (the cut at 484: THE TURN) | 7->8 SEAMLESS (one studio camera).

## Beat list (frame per key word; story.ts W / WF / BEAT)
your 0 | shower 8 | **cheat 24, code 33** (banner 22-64) | **singing 44** (plus 44-66; sil 38-46; CURTAIN FLING 46-58) | push 0-48 |
glide 56-74 | hard 67, **tiles 75, bounce 86** (wave M84 L92 R100 B106 E114), your2 95, **voice 100, back 108** | **over 132**, and
142, **over2 146** (ping-pong 128-158) | glide 150-168 | the 163, **echoes 169, smear 179, together 188** (ribbon 166-200) | and2
212, **hide 218**, every 225, **wobbly 233, note 245** (wob 231-241, swallow 241-250, shine 250-262) | glide 266-288 | and3 268,
the2 274, **tiny 277, room 287, booms 296** (BOOMS 296/306/317/328: rings, shake, duck hop), on 307, the3 310, **low 314, notes
320** (low 312-340) | glide 334-356 | so 344, you 349, sound 353, **deep 362** (gold 358-376, chest 360-372, LOOK rich 356-368),
and4 374, **rich 382** | **HARD CUT 408: bad 408, singer 417** (crack 417-423, fall 418-442, cat 421-429, awk 432-446) | **HARD
CUT 448 THE PEAK: not 448**, in 455, **here 458** | CURTAIN close 470-482 | **cut 484 THE TURN: now 484**, the4 489, **weird
492**, part 499 (curtain off 484-497) | **music 520, studios 530** | glide 524-542 | **fake 544** (knob 546-564, grab 536-572),
this 552, on2 558, **purpose 562** | they 575, add 582, **echo 589** (ribbon 566-596) | glide 576-598 | **almost 601, every2
611, voice2 620**, you2 629, **hear 633** (wall 600-638) | glide 646-674 | so2 659, your3 665, **favourite 669, singer2 680** |
is2 701 (rise 698-710), **basically 707, singing2 721** (wipe 712-734), in2 730, a2 732, **shower2 735** (reveal 734-742, LOOK
booth 734-748), **too 745** (thumbs 746-758) | button hold to 800 | TOTAL 800.

## THE PEAK: frame 448
The hard cut is at **448** (BEAT.peak, the first frame of shot 6) and the DIVA MEME is FULLY on at **448** ("Not in here."). Why
here: (1) "Bad singer?" sets it up deadpan: dry BEAN, a cracked note, a suffering cat; (2) "Not in here." is the punch: the SAME
BEAN back in the shower is a STADIUM LEGEND; (3) it pays off everything the shower did (bounce, smear, boom, gold); (4) the
biggest jump in the film: a flat grey hallway -> a blazing spotlit shower. Make it hilarious: eyes squeezed shut in ecstasy,
head thrown back ~20 deg, a HUGE open belting mouth (teeth, tongue, a wobbling uvula), brows high, the shampoo bottle gripped
like a stadium mic just below + beside the mouth (never covering it), the free arm thrust to the sky (index finger up), a
SHOWER CAP (pink, frilly, with little ducks) with white shampoo FOAM bursting out of it like a rock mane (foam jiggles on
memeAt.foam), sparkles + bubbles round him, one hot spotlight cone from above, the tiles gleaming. Never strobe: two-drawing
small-part alternations on frame pairs (memeAt.sway / sparkle). The head sits clear of the caption band + the watermark corner.
**It never fades: shot 6 ends under the CURTAIN WIPE (fully covered 482-484): no double exposure.**

## Contract exports (code against these names; the lead merges)
- story.ts (lead): above + `TOTAL` (800), `MIX_SAMPLES` (1280000), `FPS`, `BEAT`, `SHOTS`, `XFADE` ({}), `LOOK_RAMPS`, `SUN_FROM`,
  `Look` ("bath" | "rich" | "hall" | "diva" | "studio" | "booth"), `Place` ("bath" | "studio" | "hall"), `inBath`, `inStudio`,
  `keys`, `beat2`, `smooth`, `glide`, `clamp01`, `SEAT_Y`; overlays (global f): `curtainAt(f)` ({shut, n, out}), `CURTAINS`;
  `ECHO_KEYS`, `echoAt(f)` ({p, on, seg}), `hitK(i, f)`; state: `bathAt` (sing, sil, curtain, cheat, plus, waves, ribbon, wob,
  swallow, shine, boom, shake, duck, low, gold, chest; `BOOMS`), `hallAt` (sing, crack, fall, cat, awk), `memeAt` (meme, belt, sway,
  sparkle, foam, spot), `studioAt` (rec, knob, grab, ribbon, wall, ghost, rise, wipe, reveal, thumbs, eng; `KNOB0`), `wallK(id, t, i,
  n)`, `wipeHand(f)`, `WIPE_C`, `WIPE_BRUSH`, `vuAt(f, i)`; palettes `EYE_PAL`, `NOTE_PAL`, `ECHO_PAL`, `TILE_PAL`, `DUCK_PAL`,
  `STUDIO_PAL`; contract points BATH / STUDIO / HALL, BATH_HW / BATH_H / BATH_BACK / BATH_FRONT, ALCOVE_HW / ALCOVE_Z, TUB_L / TUB_W
  / TUB_D / TUB_Y, CURTAIN_Z / RAIL_Y, BEAN_L, HEAD_L, MOUTH_L, SHOWERHEAD_L, WINDOW_L / WINDOW_W / WINDOW_H, NICHE_L, DUCK_L,
  SINK_L, MIRROR_L, HALL_HW / HALL_H / HALL_BACK, HB_L, HBHEAD_L, BATHDOOR_L, CONSOLE_L / CONSOLE_Y, CAT_L, STUDIO_HW / STUDIO_H /
  STUDIO_BACK / BOOTH_BACK, BOOTHWIN_L / BOOTHWIN_W / BOOTHWIN_H, BOOTHDOOR_L, RECLAMP_L, SINGER_L, MIC_L, DESK_L / DESK_W / DESK_D
  / DESK_Y, ECHO_L / ECHO_R, VU_L, ENGINEER_L, SPKWALL_L / SPKWALL_W / SPKWALL_H, LAMP_L, BEANST_L; `CAMS`, `RIDE`, `PORTAL_SPANS`
  ([]), `camAt`, `dofAt`.
- sets.ts / sets_layout.ts (a): `BATHD`, `HALLD`, `STUDIOD`, `worldSun`, `rigAt`, `class Sets`; looks.ts `LookDef`, `LOOKS` (all 6),
  `SunKey` ("bath" | "hall" | "studio"), `SUN_BEARING`, `SUN_EL`, `sunTravel`, `sunKeyOf`; lightfx.ts `type FK`, `fkAt`, `class
  LightFx` (lightfx_place `BathFx`, `HallFx`, `StudioFx`).
- body.ts (b): `SUDS_Y`, `curtainOpen(id,t)`, `curtainEdgeAt(id,t)`, `SHOWERHEAD_AT`, `class Body`.
- props.ts (b): `DUCK_AT`, `duckY(id,t)`, `KNOB_AT`, `KNOB_TILT`, `knobGrip(id,t)`, `VU_AT`, `BOOTHWIN_AT`, `MIC_AT`, `GADGET_N`,
  `gadgetAt(i)`, `CONSOLE_AT`, `class Props`.
- cast.ts (c): `castAt(id,t,cam,light): Stage`, `headAt(id,t,who)` ("bean" | "singer" | "engineer" | "cat"), `mouthAt(id,t,who)`,
  `handAt(id,t,who)` ("bean" | "engineer" | "singer"), `BEAN_SC`, `beanAt(id,t)` (soles), `SINGER_SC`, `SINGER_AT`, `ENG_SC`,
  `ENG_AT`, `CAT_SC`, `CAT_AT`.
- fx.ts (c): `fxAt(id,t,cam): FxPlace[]`; fx_port.ts (THE shared pictures) `drawNote(g, cx, cy, h, kind, rot, {wob, split, face,
  glow})` (kind "plain" | "wobbly" | "shiny" | "gold" | "broken" | "low"), `drawDuck(g, cx, cy, h, flip, squeak)` (props' rim duck,
  cast's singer duck), `drawShampoo(g, cx, cy, h, col, rot, mic)` (props' niche, cast's mic), `drawKnob(g, cx, cy, R, turn, glow)`
  + `KNOB_A0` / `KNOB_SPAN` (props' ECHO knob face), + hangry's `drawEyeFace` / `drawIris` / `irisAt` / `drawEyeBezel` /
  `drawSandwich`; fx_vision.tsx `CurtainWipe({f, shut, n, out})`.

## Looks (looks.ts; first pass in place)
bath (the steamy bathroom: a LOW WARM SUNBEAM from the window (screen-left), BLUE tile shade, warm steam haze) -> **rich (356-368
"deep and rich": golden swell, honey bounce)** -> HARD CUT hall (flat, cool, drab daylight, grey-blue shade: no sunbeam, no steam)
-> HARD CUT diva (the shower as a stage: a hot white-gold spotlight, magenta/violet shade, gleaming tiles) -> **studio (THE TURN,
under the curtain wipe at 484: deep night blue everywhere, warm amber pools: the floor lamp, the VU meters, the desk LEDs; the red
REC lamp: felt the instant the curtain sweeps off)** -> **booth (734-748: the wiped window spills warm shower-gold light; warm rims
on BEAN + the engineer)**. SUN GROUPS (SUN_BEARING / SUN_EL): bath = bath + rich + diva (shots 1-4, 6; SUN_FROM 2:1, 3:1, 4:1,
6:1; low 12 deg through the window); hall (5); studio = studio + booth (7, 8; SUN_FROM 8:7; the "sun" = the floor lamp).

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy `src/sandboxes/sh_<name>/videos/shower/` (already created from the base; merge base =
/home/user/lookmatch/shower_base). Edit ONLY your owned files; you may ADD files with your own prefixes. Do NOT edit story.ts /
world.ts / Shower.tsx / words.ts (lead-owned). If you need a state value story.ts lacks, derive it locally from W / WE / BEAT and
tell the lead. Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types: code against the names; the
lead merges. Do NOT touch src/videos/shower (the lead's base), src/videos/hangry, chili, nose, yawn or any other short (copy what
you reuse INTO your sandbox under your own prefix), or any other sandbox. Keep CPU use modest (three builders share the machine).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | sh_sets | `sets.ts`, `sets_*.ts` (sets_layout, sets_bath / sets_hall / sets_studio (placeholders), sets_kit, sets_tex, sets_btex, sets_dzkit, sets_dztex, sets_paint, sets_mat, sets_ph), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, lightfx_place (placeholder)) |
| b INTERIOR / PROPS | sh_interior | `body.ts`, `body_*.ts` (body_kit, body_mat, body_tex), `props.ts`, `props_*.ts` (props_tex, props_draw) |
| c CAST + FX | sh_cast | `cast.ts`, `cast_*.ts` (cast_bean, cast_hb, cast_kit, cast_yawn, cast_body, cast_folk, cast_editor, cast_officer), `fx.ts`, `fx_*.ts` / `fx_*.tsx` (fx_draw, fx_pop, fx_cards, fx_nose, fx_port, fx_vision.tsx) |

### a. SETS + LOOKS: `sets*.ts`, `looks.ts`, `lightfx*.ts` (sandbox sh_sets)
Contract: see "Contract exports". Story state you read: bathAt (sil: the curtain backlight; gold: the swell; shake), memeAt (spot),
studioAt (rec, wipe, reveal), vuAt, hitK (the tiles' gleam), LOOK_RAMPS. Technique: nose sets_bath.ts (bathroom), hangry
sets_lab.ts (a cosy room at blue dusk -> the studio), hangry lightfx_place.ts (shafts, motes, lamp pool), sets_kit imat / lset.
- **THE BATHROOM (sets_bath.ts; BATHD)**: the hero set. THE ALCOVE: BIG GLOSSY TILES (~0.2 m, pale aqua/mint + cream accent rows,
  crisp dark grout, a real glaze sheen: the hits must read as light on glass), a darker dado band, bullnose trims; the BATHTUB
  (white enamel, rolled rim, a tiled front panel, chrome tap + spout low at the screen-left end); the FROSTED WINDOW in the
  screen-left alcove wall (glowing warm: the low sun). THE ROOM: small floor tiles, pastel walls over a tile dado, a ceiling with an
  extractor grille, a towel rail + a fluffy towel (screen-left room wall). TINY + cosy in C4room. Keep x > 1.0, z 0.3..1.2 clear for
  the sink + mirror (props). Behind BEAN's head: plain tiles. Rigs: bath, rich, diva.
- **THE HALLWAY (sets_hall.ts; HALLD)**: plain + slightly drab: striped wallpaper over a wood dado, skirting, two framed pictures
  (no people, no words), a flat ceiling light, a runner rug, THE CLOSED BATHROOM DOOR (a duck + water-drop sign, no words; a warm
  line + a steam wisp under it). Keep CONSOLE_L's 0.5 m clear. Rig: hall.
- **THE STUDIO (sets_studio.ts; STUDIOD)**: a cosy MOODY control room at night: acoustic foam wedges (deep blue/charcoal) between
  warm wood slats, a fabric ceiling with dim downlights, a dark rug, a big plant, a plain gold disc in a frame, an empty couch,
  THE WARM FLOOR LAMP (LAMP_L). THE BOOTH WALL with the window + door OPENINGS (props fill them). THE BOOTH behind: tiled like a
  shower (the bathroom's tiles), a corner shelf, a warm glow + steam, readable round SINGER_L / MIC_L once the fog clears. Keep the
  SPEAKER WALL rectangle + the desk + the camera space clear. Rigs: studio, booth.
- **LOOKS (looks.ts)**: tune all 6 per RULE 3 (first pass in the file). THE TURN (484-497) must read at once.
- **LIGHTFX (lightfx.ts + lightfx_place.ts BathFx / HallFx / StudioFx, all NOINK, transparent, depthWrite false)**: see the
  lightfx.ts header: THE SUNBEAM (a fat golden shaft from the window across the alcove through the steam: the short's signature
  light; a visible beam in every bath framing), steam haze layers (warm in the beam, blue in the shade), motes, the curtain's warm
  backlight in shot 1, a gleam bloom at each tile hit, the gold swell; the DIVA spotlight cone + coloured stage haze + bokeh
  behind him; the hall's door-gap glow; the studio lamp pool + cone, the VU glow (pulsing with vuAt), desk LEDs, the REC halo, cool
  haze; the booth spill from 734. Guard faces (cast headAt), "ECHO", the wiped patch. Backgrounds SHARP.

### b. INTERIOR / PROPS: `body*.ts`, `props*.ts` (sandbox sh_interior)
Contract: see "Contract exports". Story state: bathAt (curtain, sil, shake, duck, boom), hitK + ECHO_KEYS, studioAt (knob, wipe,
rec, wall), wallK, wipeHand / WIPE_C / WIPE_BRUSH, vuAt, NOTE_PAL / TILE_PAL / DUCK_PAL / STUDIO_PAL. Technique: hangry props_cafe /
body_dial (crisp Dyn canvases, redraw on change), props_lab (boards), nose props_bath (sink, duck), sets_kit `curtain`, body_mat
Batch / glassMat / tmat.
- **THE CURTAIN + RAIL (body)**: chrome rail + big rings across the alcove mouth; a FROSTED translucent curtain (little ducks +
  bubbles on pale aqua, soft folds, a weighted hem), opacity ~0.7, backlit in shot 1 so BEAN's dark silhouette reads through it
  (no opaque motif over his head/mic area). FLUNG open to screen-left on bathAt.curtain (46-58): rings slide, folds bunch at the
  left end, a small overshoot (curtainOpen); export curtainEdgeAt (BEAN's palm). Open from 58 + in shot 6.
- **THE SHOWERHEAD + SPRAY (body)**: a big chrome rose on an arm, screen-right of his head; thin bright streaks + droplets BEHIND
  his head plane, never over the face.
- **THE TILE HITS + SHAKE (body)**: at each wall key of ECHO_KEYS the tile there FLASHES on hitK (a glossy highlight + neighbouring
  tiles catching the gleam, emissive decal 2 mm off the wall, NOINK, >= 8 % of the frame across in C2stall); on the booms the alcove
  tiles shimmer/jiggle 2-4 mm (a decal layer), the rings rattle.
- **THE SUDS (body)**: a fluffy bank of soap suds in the tub in front of BEAN's legs to SUDS_Y (it hides everything below his waist),
  big glossy bubbles + rainbow glints, wobbles on the booms.
- **PROPS (props.ts)**: BATH: THE RUBBER DUCK (fx_port drawDuck look; hops on bathAt.duck with a squash; >= 5 % in C4room), the
  shampoo NICHE (3 generic bottles = drawShampoo colours, a soap bar; wobble on booms), the SINK + a STEAMY MIRROR (a little smiley
  drawn in the steam), a toothbrush cup, a bath mat, a loofah. HALL: the CONSOLE table (a little lamp, a key bowl, the cat's
  cushion), a coat hook, a shoe rack. STUDIO: THE MIXING DESK (faders, knob rows, LEDs, a talkback mic, controls facing +z) with
  **THE BIG ECHO KNOB** (fx_port drawKnob on a crisp Dyn canvas, turn = studioAt.knob; "ECHO" >= 6 % in C7knob; export knobGrip ON
  the cap rim) + **THE VU METERS** (two warm analogue meters, needles on vuAt, amber emissive <= 1.2); monitor speakers; **THE BOOTH
  WINDOW GLASS + ITS FOG** (glass >= 1 cm off its frame; a FOG Dyn canvas on the control-room side: milky steam + droplets + drips,
  opacity ~0.85: the singer only a pale ghost; CLEARED along wipeHand from 712 to f (stroke WIPE_BRUSH, soft edge, drips at the
  rim): the patch >= 30 % of the frame width + the singer's cap + duck readable by 734); the BOOTH DOOR + the RECORDING lamp ("REC"
  only, lit on studioAt.rec); **THE SHOWERHEAD MIC** (a chrome boom stand whose head is a showerhead with a pop filter, MIC_L,
  screen-right of + above the singer's face); **THE SPEAKER WALL** (shelves of GENERIC gadgets: boombox, radios, phone, tablet, TV,
  earbuds case, car-radio face, smart speaker, headphones, a gramophone horn: no logos; each grille/screen glows on wallK(id,t,i,
  GADGET_N); export gadgetAt(i)). Nothing in a camera space or between a camera and a face.

### c. CAST + FX: `cast*.ts`, `fx*.ts`, `fx_vision.tsx` (sandbox sh_cast)
Contract: see "Contract exports". All new drawings in the hangry / chili style (technique: hangry cast.ts + cast_hb (BEAN, the
fixed-side arm solve, the meme head layer), cast_folk (+ armsFn / frontFn hooks), cast_sloth / cast_brain (new non-bean
characters), blush fx_blush (sparkles, burst rings), chili fx_chili (steam)). Expressions land 0-3 frames before their word.
- **BEAN** (hangry's BEAN via cast_hb). **In the SHOWER (shots 1-4)**: a plain bean body (no tee; no anatomy) waist-up above the
  suds (SUDS_Y), a lathered SHAMPOO-FOAM pompadour on his head, the SHAMPOO-BOTTLE MIC (fx_port drawShampoo mic) in his screen-right
  hand below + beside his mouth, singing (bathAt.sing frame pairs: ONLY the mouth). Shot 1: drawn as a dark SILHOUETTE behind the
  curtain while bathAt.sil (fade to colour 38-46, still covered), then his free arm FLINGS the curtain (palm on curtainEdgeAt 46-58,
  a showman's sweep, pad the card), a big grin. Shot 2: delighted as the echo comes back (114). Shot 3: eyes closed, blissful; a
  brief "uh-oh" at the wobbly note (231-241), relieved when it comes out shiny. Shot 4: a deep "barrel chest" pose on the booms (chin
  down, brows serious), puffed up proud on "deep and rich" (chest). **HALL (shot 5)**: DRY (striped tee, joggers, the green headset),
  standing at HB_L, earnest, singing into a HAIRBRUSH; the CRACK: a strained face (417-423), then a frozen awkward deadpan (awk) +
  a sweat drop. **THE PEAK (shot 6)**: THE DIVA (see THE PEAK; a bigger meme head card; standing at BEAN_L in the tub). **STUDIO
  (shot 8)**: hidden behind the desk, POPS UP (rise 698-710: sneaky, curious), WIPES the fog (his palm ON wipeHand 712-734: a
  continuous circular path, the elbow never flips), then turns to camera: a knowing grin + THUMBS UP (746-758).
- **THE CAT** (new cast_cat.ts; shot 5): a generic round grey tabby sitting on the console (CAT_L), sleepy; on hallAt.cat it
  flattens its ears and claps its paws over them, a pained squint; >= 12 % of the frame height.
- **THE ENGINEER** (cast_folk: beard, beanie, headphones round the neck, a cosy cardigan; seated behind the desk at ENGINEER_L,
  facing camera, the desk hides his lower half): nodding to the beat (slow, continuous), his fingertips ON knobGrip 538-572 cranking
  the knob (a gleeful "here we go" face), a delighted grin + nod at the reveal (eng).
- **THE SINGER** (cast_folk or new cast_singer.ts: big curly hair, a sparkly top, big studio headphones; standing at SINGER_L in the
  booth): before the wipe ONLY a pale ghost behind the fog (props' fog does the hiding: draw the singer normally); swaying
  (studioAt.ghost). Revealed (734+): a pink frilly SHOWER CAP under the headphones, eyes shut, belting under the showerhead mic like
  BEAN's diva, a RUBBER DUCK (fx_port drawDuck) held at chest height, steam around. Never a real singer's likeness.
- **FX** (fx.ts; drawings in fx_draw / fx_pop / fx_cards / fx_nose / fx_port + new fx_*.ts): see the fx.ts header for the full
  list. Musts: THE CHEAT CODE BANNER (arcade pixel font, >= 6 %), "+100 SINGING", the VOICE WAVES along echoAt + trailing copies +
  hit ripples, THE ECHO RIBBON (one look for the bathroom + the studio), THE WOBBLY NOTE -> SHINY NOTE, BASS RINGS + low notes, THE
  GOLD NOTE, the BROKEN NOTE + shards, the diva's sparkles + bubbles, the studio ribbon into each gadget + sound rings, the reveal
  steam puff + drips, the thumbs-up twinkle. **fx_vision.tsx `CurtainWipe`** (Shower.tsx draws it): a giant SHOWER CURTAIN (the
  bathroom curtain's pattern, chrome rings on a rail at the frame top, soft folds + shading, a weighted hem, an ink outline) swept
  in from screen-right (470-482), **COVERS the frame 100 % 482-484** (the cut), swept off to screen-left 484-497; the edge path is
  story curtainAt's (<= ~11 % of the width per frame): no extra jumps; rich at 1440x2560. Two-drawing alternations on frame pairs,
  never a per-frame strobe; scale/fade in, never pop; every effect gone before its shot's hard cut / the wipe.

**cam (lead, second wave, not a build agent):** story.ts CAMS + Shower.tsx CAP_Y, after the merge (the hook framing on the curtain +
banner, the glide into the alcove (both side walls for the ping-pong), the close on BEAN + the wobbly note, the tiny-room wide (the
duck readable), the gold close, the hall deadpan (BEAN + cat), the diva framing (head >= 35 %), the studio wide, the knob close,
the wall 3/4, the booth window two-shot).

## AUDIO (sound agent; audio = /home/user/shower-short/audio/mix.wav, muxed by out/runshower.sh with -shortest)
Copy the synth pipeline from **/home/user/hangry-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py: own synthesis only,
no samples, no downloads, no voice cloning, no recognisable melodies of real songs) into /home/user/shower-short/audio/, retarget
build.py (FPS 30, **TOTAL 800, DUR 26.6667 s, N = 1280000 samples, 48 kHz stereo**, assert it; voice = ../voice/voice.wav (25.36 s),
words ../voice/words.json), and write **mix.wav: exactly 1280000 samples, integrated -15 LUFS, true peak <= -1 dBTP** (+ stems:
stem_voice, stem_music, stem_sfx, stem_amb, stem_hit). Verify with ffmpeg ebur128 (integrated + true peak) and soundfile / wave
(frames == 1280000). The voice sits on top: duck music/sfx under every word (-6..-9 dB), keep sfx short + punchy, never mask a key
word (shower, cheat code, singing, tiles, bounce, voice, back, over and over, echoes, smear, wobbly note, tiny room, booms, low
notes, deep, rich, bad singer, not in here, now, weird, music studios, fake, purpose, echo, almost every voice, hear, favourite
singer, basically, shower, too).
**THE CONCEPT FOR THE SOUND: REVERB IS THE STORY.** Use the mix to DEMONSTRATE the fact: the bathroom music + sfx sit in a big
bright tiled reverb (a dense synthetic room / plate: short pre-delay, ~1.2-1.8 s tail, bright); the HALLWAY is bone DRY (no reverb
at all: flat, close, a bit sad); THE PEAK is a huge arena reverb; the studio starts dry and the ECHO knob crank (546-564) audibly
SWEEPS the reverb send up on the studio music (dry -> lush). Do NOT put reverb on the narration voice (keep it intelligible),
except a short tasteful slap-echo tail on "over and over" (146-160) and "echo" (589-600) only if the words stay clear.
Sound world: the bathroom = a gentle shower hiss (filtered noise, low), drips, a faint extractor-fan hum; the hall = a quiet room
tone, a clock tick; the studio = a low console hum, a soft air-con, faint headphone bleed.
**The PEAK must be LOUD and COMEDIC**: at the hard cut 448 everything cuts dead and a huge stadium sting hits: a power-chord synth
stab + an orchestra hit + a cymbal crash + a CROWD-ROAR-like swell (synthesised: layered filtered noise bursts + formant sweeps, NOT
a real crowd sample), a glittering "sparkle" shimmer (447-470), a gospel-ish "AAAH" pad chord (synth vowels, no words, no real
voice); it cuts under the curtain wipe's "whoosh" (470-484). Make the peak the loudest moment (the hit stem near the limiter; the
voice still intelligible).
Music map: A HOOK (0-67) a bouncy, cheeky shower-pop tune (plucky synth bass, a bright toy-piano/marimba lead, finger snaps), in
the big tiled reverb; an 8-bit "power-up" arpeggio + coin "bling" on "CHEAT CODE" (24-34), a pixel "+100" chirp (44), a curtain
"SHHK" of rings on the rail (46-58); B BOUNCE (67-163) a glassy "PING" per tile hit (ECHO_KEYS 92, 100, 106 + the ping-pong 133-158,
pitched alternately L/R and PANNED to the side of the hit: left wall = left channel), a soft "boing" return at 114; C SMEAR (163-268)
the pings melt into a swelling shimmer pad (the ribbon); a sour, wobbly, detuned kazoo-ish note (231-241, synth, off-key), a
smoothing "whoosh-swirl" (241-250), a pure bright bell "ding!" as it comes out shiny (250); D BOOM (268-408) the tune drops an
octave: four huge sub-bass BOOMS (296, 306, 317, 328) with tile-rattle clatters + a rubber-duck SQUEAK on each hop (synth squeak),
then a rich warm brass-pad swell + a golden harp gliss on "deep and rich" (358-385); E HALL (408-448) everything cuts DRY: a thin,
dry little melody (one plinky instrument), then the CRACK (417-423: a voice-crack-like pitch break on a synth "squeak + glass
tink", NOT a real voice), a few tinkles of the note falling + shattering (420-442), a cat's offended "mrrp" (synth, short, 423),
then silence + one clock tick (deadpan); F THE PEAK (above); the CURTAIN WIPE (470-497): a big cloth "SHHHWOOP" + rings rattling on
the rail; G THE TURN: THE STUDIO (484-659) a moody, slinky late-night groove (soft kick, brushed snare, warm Rhodes-like keys, a
round bass) starting DRY; "fake this on purpose": a chunky knob CLICK-ratchet (546-564) as the reverb send sweeps up (the groove
blooms lush), a "fwoom" as the ribbon pours (566-596); "almost every voice you hear": each gadget lighting up adds a tiny distinct
blip/radio-tune-in chirp (600-638, staggered, panned to the wall side = right), building; H BUTTON (659-800): the groove continues,
softer under "So your favourite singer"; squeaky glass-wipe "squeak-squeak" rubs (712-734, one per wipe circle); "shower": the
REVEAL: the shower-pop hook from A returns IN THE BIG TILED REVERB + a shower hiss swell + a rubber-duck squeak (735-745); a
cheerful "ding" sparkle on the thumbs-up (750), the tune resolves to a final bright two-chord button; out by 800 (no tail past
26.67 s: fade the reverb tails by 798).

| frame | cue |
|---|---|
| 0-67 | the bathroom: shower hiss + drips; the cheeky shower-pop tune in a big tiled reverb |
| **22-34** | "cheat code": an 8-bit power-up arpeggio + a coin "bling" |
| **44-58** | "singing": a pixel "+100" chirp (44), the curtain rings "SHHK" along the rail (46-58) |
| **84-158** | the voice-wave: glassy tile "PING"s on every hit (92, 100, 106; 133, 138, 143, 148, 153, 158), panned to the hit's side; a "boing" return at 114 |
| **163-268** | the pings melt into a shimmer pad; a sour wobbly kazoo-ish note (231-241), a smoothing swirl (241-250), a bright "ding!" (250) |
| **296-340** | "booms": four sub-bass BOOMS (296, 306, 317, 328) + tile rattles + duck squeaks on each hop |
| **356-390** | "deep and rich": a warm brass-pad swell + a golden harp gliss |
| **408** | HARD CUT: everything DRY (no reverb): a thin plinky melody, a quiet room tone |
| **417-445** | "singer?": the crack (a squeaky pitch break + glass tink), the note's shards tinkling down, a cat "mrrp" (423), silence + one clock tick |
| **448** | HARD CUT THE PEAK: power-chord stab + orchestra hit + cymbal + a synth crowd-roar swell + sparkle shimmer + an "AAAH" synth choir pad, huge arena reverb |
| **470-497** | the CURTAIN WIPE: a big cloth "SHHHWOOP" + rings rattling |
| 484-659 | THE STUDIO: a moody late-night groove, DRY at first; console hum |
| **546-566** | "fake this on purpose": a ratcheting knob click; the reverb send sweeps up (the groove blooms) |
| **566-600** | "echo": a "fwoom" as the ribbon pours |
| **600-640** | "almost every voice you hear": staggered gadget blips / radio tune-in chirps (panned right), building |
| **712-734** | the fog wipe: squeaky glass rubs, one per circle |
| **735-760** | "shower": the shower-pop hook returns in the BIG TILED REVERB + a hiss swell + a duck squeak; a "ding" on the thumbs-up (750) |
| 760-800 | the button: a bright two-chord ending, tails faded by 798 |

## Rules (zero glitches)
- No pops: nothing pops within a visible frame. Scale or fade things in (the banner, "+100", waves, the ribbon, notes, rings, the
  duck hop, sparkles, the knob LEDs, gadget glows, the fog clearing; colours blend, never switch). Steps ONLY at: the hard cuts
  (408, 448), the cut under the curtain (484).
- **Seamless boundaries 67, 163, 268, 659**: every module draws the bathroom / the studio as a function of the global frame (story
  inBath / inStudio): nothing may change between frames 66/67, 162/163, 267/268, 658/659 except continuous motion (check pairs).
- Camera clearance: the camera is never inside geometry and never within 0.6 m of a card (BEAN's cards are the lead's exception).
  Nothing in the BATH / HALL / STUDIO camera spaces (sets_layout *D).
- **Props, cords, effects sane**: nothing crosses a face; held props drawn IN the hand; no limb cut by a canvas edge (pad every card
  that flings, wipes, cranks, belts); no floating detached parts; the shower is family-friendly (suds + framing).
- **The key action must READ at phone size** (see the Lessons list).
- **Characters fully in frame on the key words (arms present)**: BEAN's silhouette + the curtain + the banner on cheat code; BEAN +
  the curtain edge in his hand on the fling; BEAN + the flashing tiles on tiles / bounce / back / over; BEAN + the ribbon on smear;
  the wobbly note whole on wobbly note; the room + BEAN + the duck on tiny room booms; BEAN + the gold note on deep rich; BEAN whole +
  the hairbrush + the broken note + the cat on bad singer; the diva head + the mic + the cap + the raised arm on not in here; the
  engineer + the window + the VU on now weird; the knob + "ECHO" + the hand on fake; the wall on almost every voice; the window +
  BEAN + his wiping hand on basically singing; the singer's cap + duck + the showerhead mic + BEAN's thumbs up on shower too.
- **No sun-shadow seams on faces**; no hard lightfx glow edge across a face.
- **Poses ease**: no 2-frame pose snaps; holds end on a readable, funny face.
- No z-fighting: no coplanar surfaces (the window glass >= 1 cm off its frame, the fog >= 1 cm in front of the glass, tile-hit
  decals 2 mm off the wall, the knob face >= 5 mm off the desk). Transparent effects go on NOINK.
- Deterministic: everything is a pure function of (id, t). Seeded randomness only.
- No bounding-sphere culling on big/animated meshes (frustumCulled = false).
- Performance: merge static geometry, instance repeats (tiles, bubbles, suds, foam wedges, gadgets, motes), textures <= 2048,
  CPU-friendly frames; canvases redraw only when their content changes (the knob, the VU, the fog).
- Typecheck: `cd /home/user/remotion-demo && npx tsc --noEmit -p tsconfig.sh.json 2>&1 | grep "sandboxes/sh_<name>" | grep -v TS6133`
  (~10 s; the whole-project `npx tsc --noEmit -p .` takes ~2-3 min: run it in the background).
- Stills (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4-0.5):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/sh_<name>/index.tsx COMP=ShowerShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/shower/<name>/x_ <frames> 0.4`
  The first-pass cameras are rough: use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}'`, local
  to the shot's place) or body_kit DEBUG_CAMS (world coordinates: STUDIO is x +1000, HALL x +2000), but turn it OFF before
  reporting. Delete scratch stills you no longer need.
- Check frames: hook 0, 10, 24, 30, 40, 46, 50, 54, 58, 62, 66/67 | bounce 74, 84, 92, 100, 106, 114, 120, 133, 138, 143, 148, 153,
  158, 162/163 | smear 168, 180, 200, 220, 231, 236, 241, 246, 250, 256, 262, 267/268 | boom 276, 288, 296, 300, 306, 317, 328, 340,
  356, 362, 370, 382, 400, 407 | hall 408, 417, 420, 425, 430, 440, 447 | peak 448, 452, 460, 468, 470, 476, 482 | turn 484, 488,
  492, 497, 510, 524, 534, 542, 546, 556, 564, 570, 576, 588, 598, 610, 625, 640, 652, 658/659 | button 668, 680, 698, 706, 712,
  720, 728, 734, 738, 745, 752, 770, 799.
- Budget ~90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, the exact
  positions/contracts you changed or added.
