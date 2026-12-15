# "Blink Blackout" (YOU GO BLIND ALL DAY: you go blind about fifteen times a minute, every time you blink; each blink is a tiny blackout, and summed up your eyes are closed about TEN PERCENT of the day. THE TWIST: you never notice, because your brain DELETES the blackouts and STITCHES the picture back together): build brief (shared by all agents)

Comp **BlinkShort** (src/videos/blink, Blink.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 709 frames =
23.633 s**, mix **exactly 1134400 samples @ 48 kHz**. Voice /home/user/blink-short/voice/{voice.wav, words.json} (22.63 s, 60 words, the
0.8 s pause already in it before "Now"; IGNORE the *_raw files). Output /home/user/blink-short/blink_blackout_2k.mp4 via **out/runblink.sh**
(chunks out/chunks_blink, seams on the cuts 0 / 175 / 407 / 620 / 709).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Song Chills" + "Someone Staring" (CHILLS_BRIEF.md / CHILLS_QA.md / STARE_QA.md): the same kit, pipeline, sandboxes and rules.
**"Song Chills" is in QA / render right now: never touch src/videos/chills or src/sandboxes/ch_*, and never pkill chrome.**

## THE CHANNEL UPDATE (eleventh use, after "Song Chills")
1. **HOOK TEXT (lead-owned, DONE, wired in Blink.tsx exactly like chills): "YOU GO / BLIND ALL / DAY"** ("DAY" yellow), THREE lines,
   `HOOK_SIZE 140`, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), the key word punches on "blind" 11
   (HOOK_PULSE), gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .345**.
   **Everyone: nothing important under it 0-75**: BEAN's face (both eyes, the heavy lid), the BLINK burst and the CLICKER below
   **HOOK_CLEAR_Y .37** in C1hook. No face, sun or sign behind the letters. Never over BEAN's face. Captions are off 0-50 (CAP_OFF).
   The hook text, captions and watermark are drawn ON TOP of THE EYELID SHUTTERS (readable during every blackout).
2. **LENGTH 23.6 s**, 4 shots, 3 hard cuts (175, 407, 620), a gag on every key word. The pause (357-407) is the only breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; all earlier QA lessons, chills' + stare's included, are binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.** Every arm turn through edge-on uses
  cast.ts **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`.
- **Hand vocabulary:** OPEN; the WHOA (flat open palms, fingers together, at CHEST height: frame 0 + the loop); GRIP (the clicker at shoulder
  height, the BLACKOUT + FOLLOW poles at CHEST height, the editor's safety scissors + tape roll at HIS chest height over the desk); PRESS (the
  thumb on the clicker button; the editor's flat palm patting the tape); PRESENT (BEAN's flat open palm toward the day clock at chest height);
  REST. Nothing else.
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES or gloves (BEAN's long-sleeved breton top, the editor's cardigan sleeves + white cotton gloves). **No long
    tan arm curves:** clamp every IK reach (0.7 x upper arm <= forearm <= 1.0 x upper arm). Out of reach -> TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps.**
    The editor STANDS behind a tall light-box desk whose glowing top is at his CHEST (the solid desk front hides his hips).
  - **NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height:** the sign poles at CHEST height (boards beside his head);
    the scissors are cute ROUND-HANDLED SAFETY SCISSORS with ROUNDED blades held at chest height over the desk, blades DOWN at the strip,
    never pointed at anyone; the projector has NO lever / crank / handle (it switches on by itself or by a round push button); NO
    magnifiers, NO telescopes, NO binocular straps.
  - **No tube-, worm-, ribbon-like fx.** FILM STRIPS ARE FLAT with square sprocket holes (lying on the glass, held flat at chest height); the
    snipped blink frames are FLAT SQUARES; the burst is a starburst; ticks are short + blunt.
  - **No tongue anywhere. No nose-picking.**
- **Eyes stay CUTE CARTOON EYES** (BEAN, the editor, the reflection): never bloodshot, veiny, pin-pupil or realistic; NO eyeball close-ups
  with anatomy; eyelids are simple cartoon lids with a few lashes. THE MEME's eyes are round + fixed, never bulging.
- **BLACKOUTS are never full-black frames** (the QA tool flags black frames; it reads as a glitch): a blink blackout = **THE EYELID SHUTTERS**
  (ov_shutter.tsx: two cartoon lids, top + bottom, deep NAVY with a few lashes, closing to cover ~88 % of the frame for 3-5 frames, then
  reopening: story shutterAt), a warm bright slit always remains. The navy film frames are navy, not black.
- **NEVER stage a character directly behind another's hips** (one live person per place: BEAN alone on the promenade; the editor alone in the
  room, his hips behind the desk; the reflection is ON the screen, above the editor's head).
- **Arms never cross faces.** The whoa palms stay in front of his shoulders / chest, below his chin; the clicker + the BLACKOUT / FOLLOW
  boards sit SCREEN-RIGHT beside his head; the PRESENT palm at chest height; the editor's hands stay on the desk top.
- **Faces are never cropped** (C1hook, C1face, C2clock, C3room, C3desk (the editor + the reflection), C4follow, every glide). The reflection's
  whole head sits inside the oval mirror rim.
- Generic people only. No logos, brands, real people or real app / platform UI. Spelling exactly as in fx.ts's text list.

## THE FACT (everyone must understand it)
1. **You blink ~15-20 times a minute** at rest (Bentivoglio et al., *Movement Disorders* 1997).
2. **Each blink is a tiny blackout** (~100-400 ms; vision is suppressed during it: Volkmann, Riggs & Moore, *Science* 1980); summed, the eyes are
   closed for roughly **10 % of waking time** (common estimate; SCRIPT.md).
3. **THE TWIST:** you never notice: the brain suppresses the dark gap and keeps the scene continuous (Bristow, Haynes, Sylvester, Frith & Rees,
   *Current Biology* 2005; Volkmann 1980). We show it as an editor in your head cutting the dark frames out and taping the film back together.

How we show it:
- **THE PROMENADE (shots 1, 2, 4 = THE LOOP):** BEAN on a sunny seaside promenade at golden hour (breton top). Frame 0: MID-BLINK: his LEFT eye
  half-closed by a HEAVY lid, his RIGHT eye wide + shocked, a small "o" mouth, both hands up in a startled WHOA, a big comic BLINK BURST (no
  text) beside the half-closed eye. **"blind" 11: THE SHUTTERS** close over the frame. **"fifteen times a minute" 26-50: the CLICKER** in his
  left hand rolls 1 -> 15 ("15" settled ON 50). **"blink" 85: THE SHUTTERS.** **"tiny" 128: THE SHUTTERS; "blackout" 138: a little
  "BLACKOUT" sign pops up** in his fist. Cut. **THE DAY CLOCK (shot 2):** a big round pie-chart sign beside him, the sea + THE SUN DISC behind;
  he presents it; **a navy wedge sweeps open to "10%" ON 239**; **"closed" 303: he dozes off**; **"dark" 346: the wedge becomes a NIGHT SKY
  with a moon**; in the pause he peeks at the moon.
- **THE EDITING ROOM (shot 3, inside his head):** an old cinema-style cutting room: the cinema screen (his view), "EDITING ROOM" above it, the
  projector, the editor at his light-box desk, the "DELETED" bin. **"Now" 407: THE PROJECTOR LAMP SWITCHES ON** (the turn's visible cause);
  the screen plays the promenade; **"never notice" 460-467**: the screen shows BEAN raising a hand mirror (his reflection), the film strip on the
  light-box shows every blink as a NAVY frame, the editor smiles slyly. **"deletes" 523: SNIP** (round safety scissors), the navy frames drop
  into the bin (**"DELETED", bonk ON 536**); **"stitches" 556: the strip closes up + tape**; **"together" 586: "NO BLINKS" stamp** + the screen
  shines. On the screen: **THE MEME** (BEAN's reflection, 508-619). The editor's SNEAKY WINK 604-612.
- **FOLLOW (shot 4):** back on the promenade, FOLLOW sign, a smug grin; POOF; the whoa + the heavy lid return = frame 0 (THE LOOP).

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("You go blind about fifteen times a minute. Every time you blink."), ONE explanation ("Each blink is a tiny
   blackout. Add them all up... ten percent of the day... closed. In the dark."), ONE twist ("Now the weird part. You never notice."), the
   peak ("Your brain deletes the blackouts and stitches the picture back together."), follow.
2. **CAMERA:** 3 hard cuts (175, 407, 620) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **blind 11, fifteen 26, minute 50, blink 85, tiny 128, blackout 138, Add 175, ten percent 239-245, day 261, closed 303, dark 346, Now
     407, never notice 460-467, Your brain 508-514, deletes 523, blackouts 536, stitches 556, together 586, Follow 620, facts 660.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character (first pass: C1hook -> C1face 60-80; C3room ->
     C3desk 486-504; C4follow -> C1hook 676-698).
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Promenade "golden" (1, 2, 4 = THE LOOP):** the LOW sun over the sea (PROM_SUN_BEARING 238 / EL 6; off to the side of shot 1's view:
     warm side / back light + rims), long shadows across the paving, blue shade, sea haze + glints + motes. **THE SUN DISC in frame in
     C2clock** (low over the sea; never in the watermark corner, never behind the hook letters, a face, the clock or "10%"; OUT of C1hook).
   - **THE EDITING ROOM "editdark" -> "projector" (407-415) with a VISIBLE cause:** dim at 407 (a faint warm glow through two small eye windows
     high in the back wall: the low sun outside, ED_SUN 262 / 6); **THE PROJECTOR LAMP switches on 407-415** (the housing blazes, a SOFT
     FEATHERED beam glow to the screen with drifting motes: NO hard shaft lines; the screen lights up cream; the light-box desk glows). Cause
     + effect in ONE frame (C3room ON 407).
4. **FACES:** one feeling per line. **THE MEME only at 508-619: "THE STARING CONTEST"** (memeAt), on the cinema screen = BEAN's reflection in
   his hand mirror (head + shoulders big inside the oval rim): 508-584 he tries to CATCH HIMSELF BLINKING: cheeks PUFFED, lips pressed into a
   tiny wobbly pout, brows pushed UP + QUIVERING, eyes ROUND and FIXED with TREMBLING lids (never closing, never bulging), a sweat bead
   sliding down his temple; 588-619 "THE SUSPICIOUS SQUINT": ONE eye narrowed (his left, screen-right), the other round, mouth pursed to one
   side, one cheek still puffed, a slow head tilt. **The reflection NEVER blinks** (the editor cut them all out: that is the joke). NOT a
   lean-in (stare), NOT both eyes slits (stare), NOT a clenched grimace (chills), NOT half-lidded (itch), NOT bulging, NOT a jaw drop, NOT a
   wink by BEAN (the wink is the EDITOR's, 604-612).

## Lessons (binding; CHILLS_QA + STARE_QA + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the WHOA (0-24, 684-709), the whoa -> clicker (14-26), the clicker
  clicks (26-50) + its exit (96-104), the BLACKOUT pole (128-174), the PRESENT palm (226-280), the doze (292-358), FOLLOW in the left fist
  (620-684), the poof -> whoa (676-700); the editor's look-up, shrug, scissors (512-534), tape (552-586), pat (581-598), wink.
- **No 1-frame pops / flips.** Pop-ins scale from 0 (the clicker, BLACKOUT, "10%", the moon, "NO BLINKS" (stampAt), FOLLOW). The POOFs shrink
  the WHOLE sign + pole uniformly. The screen's view -> mirror crossfades (446-458). The lamp eases on (one soft dip, never a strobe).
- **Hands sit ON their contact points:** the clicker button (cast's own), the sign poles (cast's), the strip + the snip + the tape (body
  `stripFrameAt` / `snipAt` / `deskTop`). The gripping hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size, strong contrast; labels SETTLED on their key word (no scaling / motion ON the word frame):** every label
  >= 6 % of the frame height: "15" 50 (C1hook), "BLACKOUT" 138 (C1face), "10%" 239-261 (C2clock), "EDITING ROOM" 407+ (C3room), "DELETED"
  536 (C3desk), "NO BLINKS" 586 (C3desk), FOLLOW 620+. No partial words on holds.
- **Frame 0 is a scroll-stopper.** BEAN big, centred, FULLY in frame, face below the hook, mid-blink (one heavy half lid, one wide shocked
  eye), the WHOA hands, the BLINK burst by the half-closed eye. Motion from frame 1 (the lid lifts, the burst fades, breathing).
- **Labels and signs appear only after the camera LANDS**, never over a face, never cut by a frame edge. Signs have poles.
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for promenade shots 1/2/4,
  `inWatermarkEdit` for 3). No sun, glint, beam, label or prop there.
- **Lighting rules:** no hard light-shaft lines (the projector beam + the window glows FEATHERED); no floating box sets (the promenade reaches
  the sea horizon; THE EDITING ROOM is a closed room whose eye windows show a world); every set has a VISIBLE light source (**the sun disc in
  C2clock**; the eye windows' sun + THE PROJECTOR LAMP).
- **No dark disc / halo round heads. No haze veil over a face, a label or a sign.**
- **Long holds need secondary life:** breathing, the sea swell + glints, the bunting flutter, gulls, the night stars' twinkle, the reels
  turning, motes in the beam, the editor's small moves, the reflection's tremble.
- **THE LOOP is seamless (708 -> 0).** 709 = 8 x 88.625 EXACTLY (CYC_P 88.625; BEAT_P 22.15625 = 81.24 BPM): periodic motion uses `cyc(f)` /
  `cycSin(f)` / `beatPh(f)` or is still at 0 and 709. `pair()` is never used in frame 0.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/blink/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  Repeats suffixed: `you2` (81) `you3` (454), `blink2` (114), `a2`, `about2` (232), `the2..5`, `your2` (508), `and2` (552), `weird2` (643).
  "facts." ends at frame 673.
- **Timeline + contracts: src/videos/blink/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES, SAFETY,
  the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points, BL_PAL (+ CH_PAL / ST_PAL
  aliases + the compat palettes the copied kits import), CAMS / KICKS / dofAt.
- **world.ts / Blink.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` / `noShutter` switch overlays off for stills;
  `dbg` camera.
- **glyph.ts (lead):** `drawBurst`, `drawSparkle`, `drawPlate`, `drawStamp`, `drawMoon`, `drawFilmStrip`, `drawTicks`, `drawPoof`.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is a rough
  standing card (no lids, no clicker, no signs); the editor + the reflection are labelled placeholder beans; body / props draw grey boxes +
  labels; ov_shutter draws plain navy lids. The first-pass cameras are rough: frame against the CONTRACT points.
- **References (READ-ONLY):** the chills FINAL modules (src/videos/chills: sets_roof / sets_brain / sets_chkit / sets_chtex / sets_chtown,
  lightfx_place / lightfx_chkit, body + body_chkit / body_chart, props, cast + cast_ch_bean / cast_ch_plan / cast_ch_kit / cast_ch_chars, fx)
  and the stare FINAL modules are the closest finished models; src/videos/blind (sets_cinema, body_proj, body_screen: an earlier cinema +
  projector), src/videos/eigengrau / mirror / floaters (cartoon lids + lashes). Copy what you reuse INTO your sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| PROM (golden hour) | (0,0,0) | 1, 2, 4 | sandstone paving; **BEAN** standing at BEAN_L (0,0,0) facing +z, head ~BEAN_HEAD (0,1.32,.02); **RAILING** z RAIL_Z -1.4, RAIL_H 1.0, x PROM_X0 -8..PROM_X1 8; beach BEACH_Y -1.8; sea from SEA_Z0 -9; lamps PROM_LAMPS (-2.7,0,-1.2) / (2.9,0,-1.2) PROM_LAMP_H 3.2; **THE DAY CLOCK** CLOCK_C (-1.55,1.75,.2) CLOCK_R .6 CLOCK_YAW .9 (out of frame in 1 + 4); sun 238 / 6 |
| EDIT (THE EDITING ROOM) | (1000,0,0) | 3 | x ED_X0 -2.4..ED_X1 2.4, z ED_BACK_Z -2.4..ED_FRONT_Z 4, ceiling ED_CEIL 3.4; **EYE WINDOWS** EYE_WIN_C (±1.8,2.8,-2.4) d EYE_WIN_D .55; **CINEMA SCREEN** SCREEN_C (0,1.95,-2.34) SCREEN_W 1.7 x SCREEN_H 1.25, mirror rim MIRROR_RX .58 x MIRROR_RY .56; **REFLECTION** head REFL_HEAD (0,1.98,-2.3) REFL_SC 2.2; **"EDITING ROOM"** EDIT_SIGN_C (0,2.9,-2.3) 1.3 x .27; **PROJECTOR** PROJ_C (1.35,1.45,1.0) lens PROJ_LENS (1.22,1.45,.76); **DESK** DESK_C (-.2,0,.2) 1.4 x .62, top DESK_Y .98; **STRIP** STRIP_C (-.2,.984,.3) STRIP_L 1.25 x STRIP_W .13, STRIP_N 9, DARK_IDX [3,4,7]; **EDITOR** EDITOR_L (-.2,0,-.32) EDITOR_SC .92; **BIN** BIN_C (.85,0,.42) BIN_R .24 BIN_H .5; **"NO BLINKS"** STAMP_C (.5,1.45,-2.28) .72 x .24; sun 262 / 6 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-175 | prom / golden | **C1hook STILL 0-60** -> glide 60-80 -> **C1face STILL 80-175** | THE HOOK: frame 0 = mid-blink (heavy half lid + wide eye), the WHOA, the BLINK burst; **SHUTTERS ON "blind" 11**; the clicker pops into his left hand 18-24, **rolls 1 -> 15 over "fifteen times a minute" 26-50 ("15" settled ON 50)**; **SHUTTERS ON "blink" 85**; the clicker away 96-104; **SHUTTERS ON "tiny" 128**; **"BLACKOUT" settled ON 138**, ta-da; poof 166-174 -> HARD CUT |
| 2 | 175-407 | prom / golden | **C2clock STILL 175-407** | "Add" 175: THE DAY CLOCK beside BEAN, the sea + THE SUN DISC; idle blinks 212 / 270; he presents it (226-280); **the navy wedge sweeps 228-239, "10%" settled ON 239**, held through "day" 261; **"closed" 303: he dozes off** (eyes shut 294-302, a nod); **"dark" 346: the wedge turns into a NIGHT SKY + moon (settled 344)**; THE PAUSE 357-407: stars twinkle, he peeks with one eye (355-360), both (362-367), "ooh", blinks 372 / 386 -> HARD CUT |
| 3 | 407-620 | edit / editdark -> **projector 407-415** | **C3room STILL 407-486** -> glide 486-504 -> **C3desk STILL 504-620** | **"Now" 407: THE PROJECTOR LAMP SWITCHES ON**, the screen lights up (his promenade view), the editor looks up; the strip slides onto the light-box 436-450 (navy blink frames); the screen crossfades to the hand-mirror view 446-458; **"never notice" 460-467: the editor's sly smile + shrug**; **THE MEME 508-619**; scissors up 512-521, **SNIP ON "deletes" 523**, the navy frames drop into the bin 524-536 (**bonk + "DELETED" ON 536**); **"stitches" 556: the strip closes up (552-566) + tape (560-580)**; **"together" 586: pat + "NO BLINKS" settled + the screen shine**; the suspicious squint 588-619; the editor's SNEAKY WINK 604-612 -> HARD CUT |
| 4 | 620-709 | prom / golden | **C4follow STILL 620-676** -> glide 676-698 -> **C1hook STILL 698-709** | **FOLLOW 621-627** (left fist, board screen-right), proud grin, smug nod 640-660, blink 652; POOF 676-684; the WHOA returns 684-700; the shocked face 696-706; the heavy lid 701-709 + the burst 703-709 = frame 0 (THE LOOP) |

## Beat list (frame per key word; story.ts BEAT / WF)
you 0, go 6, **blind 11**, about 19, **fifteen 26**, times 39, a 49, **minute 50**, every 68, time 76, you2 81, **blink 85**, each 107,
blink2 114, is 123, a2 126, **tiny 128**, **blackout 138**, **add 175**, them 182, all 187, up 193, and 204, your 210, eyes 216, spend 224,
about2 232, **ten 239**, **percent 245**, of 255, the 257, **day 261**, **closed 303**, in 338, the2 343, **dark 346**, (pause 357-407),
**now 407**, the3 413, weird 417, part 425, you3 454, **never 460**, **notice 467**, **your2 508**, brain 514, **deletes 523**, the4 533,
**blackouts 536**, and2 552, **stitches 556**, the5 567, picture 571, back 581, **together 586**, **follow 620**, for 631, more 636,
weird2 643, body 652, **facts 660** (ends 673).

## Key reads (at phone size; check in the named cameras)
- **C1hook (0-60, 698-709):** BEAN big + centred + FULLY in frame (head to sneakers), face + the burst + the clicker BELOW .37 under a
  THREE-line hook; the day clock + the sun OUT of frame; "15" >= 6 % ON 50.
- **C1face (80-175):** waist-up, his eyes big (the blinks read), "BLACKOUT" >= 6 % beside his head ON 138.
- **C2clock (175-407):** BEAN (face big) + THE DAY CLOCK whole + "10%" >= 6 % ON 239 + THE SUN DISC low over the sea (clear of faces, the
  clock and the watermark corner); the moon + stars readable ON 346.
- **C3room (407-486):** the projector + its lamp (the cause) + the beam glow + the screen + "EDITING ROOM" + the editor's head + gloves +
  the light-box: cause + effect in ONE frame ON 407.
- **C3desk (504-620):** the reflection's face BIG on the screen (top half, whole inside the oval) + the strip + the scissors + "DELETED" >= 6 %
  + "NO BLINKS" >= 6 % + the editor's face (never overlapping the reflection's).
- **C4follow (620-676):** BEAN waist-up, FOLLOW screen-right of his head.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, FPS, MIX_SAMPLES, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, shotAt, inProm / inEdit / inHook (+ compat inRoof /
  inPlaza / inPark / inStop), layersAt, HOOK_* consts, CAP_OFF, PAUSE, BEAT, LOOP_N / CYC_P / BEAT_P / BPM, cyc / cycSin / beatPh / beatIdx /
  pair / keys / wob / spring / grow / popAt / slamAt / stampAt / settleAt / hash2 / along3 / polyLen3 / lidEnv.
  - **blinkAt(t)** {l, r, any}: BEAN's EYELID contract (l = his LEFT eye (screen-right), r = his RIGHT; 0 open .. 1 shut); **BLINKS** = [11,
    85, 128, 212, 270, 372, 386, 652] (lidEnv: 2 frames closing, 1 shut, 2 opening) + the doze (both shut 294/302-355, L opens 355-360, R
    362-367) + THE LOOP's heavy lid (l 0.55 at 0 -> 0 by 5; 0 at 701 -> 0.55 at 709). NONE in 407-620 (the reflection never blinks).
  - **shutterAt(t)** {k, cover, lash}: THE EYELID SHUTTERS (**SHUTTERS** = [11, 85, 128]; k = lidEnv, 5 frames; cover = 0.88 k).
  - **hookAt** {whoa, shock, burst, look, proud}; **clickerAt** {show, n, tick, press}; **blackoutAt** {sign, poof}; **dayAt** {slice, label,
    night, twinkle}; **clockBeanAt** {present, sleepy, nod, peek}; **projAt** {lamp, reel, screen}; **screenAt** {mirror, shine}; **filmAt**
    {slide, dark, cut, drop, pile, join, tape, stamp}; **editorAt** {look, sly, scissors, snip, tape, pat, proud, wink}; **memeAt** {on,
    contest, tremble, sweat, squint, tilt}; **endAt** {sign, grin, nod, poof, whoa, shock, burst}.
  - Anchors: **beanSoles** (1/2/4), **editorSoles**, **reflHead**.
  - Every BEAN_L / BEAN_HEAD / RAIL_* / PROM_* / BEACH_Y / SEA_Z0 / CLOCK_* / ED_* / EYE_WIN_* / SCREEN_* / MIRROR_* / REFL_* / EDIT_SIGN_* /
    PROJ_* / DESK_* / STRIP_* / DARK_IDX / EDITOR_* / BIN_* / STAMP_* / *_SUN_* constant. The BEAN body consts, **BL_PAL** (CH_PAL + ST_PAL =
    aliases, + compat palettes), camAt / dofAt / CAMS / RIDE / KICKS ([11, .0006], [407, .0008], [523, .0008], [586, .001]).
- **glyph.ts (lead):** drawBurst, drawSparkle, drawPlate, drawStamp, drawMoon, drawFilmStrip, drawTicks, drawPoof. **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets. **sets_layout.ts (a):** PROMD, EDITD, worldSun, rigAt, inWatermarkOf, inWatermark (1/2/4), inWatermarkEdit (3).
  **sets_prom.ts (a):** PromShell. **sets_edit.ts (a):** EditShell.
- **looks.ts (a):** LOOKS (golden, editdark, projector), LookDef, SunKey ("prom" | "edit"), sunKeyOf. **lightfx.ts (a):** LightFx, fkAt, FK {haze,
  halo, rim, motes, glints, beams, practicals, screen, lamp}. **lightfx_place.ts (a):** PromFx, EditFx.
- **body.ts (b):** Body, **clockBodyAt** {C, r, yaw, label + dayAt}, **screenBodyAt** {C, w, h, rx, ry, bright + screenAt}, **projBodyAt** {C, lens
  + projAt}, **deskTop()**, **stripFrameAt(id, t, i)**, **snipAt(id, t)**, **binAt** {mouth, plate, pile}, **stampBodyAt** {C, s}.
- **props.ts (b):** Props (promenade + editing-room dressing). **ov_shutter.tsx (b):** Shutter (THE EYELID SHUTTERS overlay).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "editor" | "refl"), safeTurn(A, dir, keepIndex), headAt, noseAt, eyesAt, **eyeLAt**,
  mouthAt, handAt(id, t, "R"|"L"), **clickerPt**, headScr, **signAt** (BLACKOUT in 1, FOLLOW in 4). **cast_bl_chars.ts (c):** blChars,
  blCharHead, **editorHandAt**, **scissorsAt**.
- **fx.ts (c):** fxAt (the BLINK burst, the blink + click + snip + bonk + stamp ticks, the poofs). Its header holds the exhaustive text list:
  "YOU GO / BLIND ALL / DAY", "15", "BLACKOUT", "10%", "EDITING ROOM", "DELETED", "NO BLINKS", "FOLLOW", the captions. No other text.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| golden | 1, 2, 4 | the promenade at golden hour: low sun 238 / 6 over the sea (side / back light on BEAN in shot 1), THE SUN DISC in C2clock, warm rims, long shadows, blue shade, sea haze + glints + motes; == the hook (THE LOOP) |
| editdark | 3 at 407 | THE EDITING ROOM dim + cosy: a faint warm glow through the two small eye windows (262 / 6), plum-brown shade, the light-box faintly lit |
| projector | 3 from 407-415 | THE PROJECTOR LAMP on: a warm amber key from screen-right + the soft feathered beam glow + the screen's cream bloom + the light-box's up-glow, blue-violet corners; the reflection + labels readable |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/bl_<name>/videos/blink/` (with videos/bridge and videos/common; entry
`src/sandboxes/bl_<name>/index.tsx`). The merge base is **/home/user/lookmatch/blink_base**. (The old "Blind Spot" bl_* sandboxes were moved
to /home/user/lookmatch/old_sandboxes_blind.)
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_bl*` / `lightfx_bl*`, `body_bl*` / `props_bl*` / `ov_*`,
  `cast_bl*` / `fx_bl*`).
- Do NOT edit story.ts, world.ts, Blink.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/blink (the lead's), src/videos/chills, src/videos/stare or any other short (copy what you reuse INTO your sandbox), any
  other sandbox (**never src/sandboxes/ch_***), or src/Root.tsx. **Never pkill chrome** (chills is rendering).
- **Keep CPU use modest (three builders share the machine, chills' render too): few stills, scale 0.4, one render at a time.** Disk is
  tight (~5 GB free; every bundle copies public/): delete your stills + any `remotion-webpack-bundle-*` you created in /home/user/remotion-tmp.

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | bl_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_prom**, **sets_edit** (placeholders), sets_ph, sets_kit, ... + new sets_bl*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_bl*) |
| b INTERIOR / PROPS + overlays | bl_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_bl* / props_bl*), `ov_*.tsx` (**ov_shutter.tsx**) |
| c CAST + FX | bl_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_bl_chars** (placeholder) + new cast_bl*), `fx.ts`, `fx_*.ts` (+ new fx_bl*) |
| lead | (src/videos/blink) | `story.ts`, `world.ts`, `Blink.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### a. SETS + LOOKS (sandbox bl_sets)
The sets_prom / sets_edit / sets_layout / lightfx / lightfx_place headers are the spec.
- **THE PROMENADE:** a sunny cartoon seaside promenade reaching the horizon: sandstone paving, a mint-green iron railing, the promenade wall,
  golden sand, a turquoise sea with a white surf line, white lamp posts, striped beach huts + bunting, a far headland / lighthouse in the
  haze, a peach-to-lilac sky. Keep the sea + sky open low on the horizon in C2clock (the sun disc) and only soft sky under the hook band in
  C1hook. THE DAY CLOCK's spot stays clear (body's).
- **THE EDITING ROOM:** an old cinema-style cutting room inside his skull (cosy, never anatomical): walnut panelling, brass trim, deep red
  velvet curtains round the screen, a red carpet, a coffered ceiling, two small round EYE WINDOWS high in the back corners with the golden sky
  + the low sun, film-can shelves, wordless poster frames.
- **Lightfx:** the golden-hour sun halo + sea haze + sea glints + motes + rims; the eye-window glows; THE TURN's projector lamp bloom + the
  SOFT FEATHERED beam glow (motes inside, NO hard shaft lines) + the screen bloom + the light-box glow. Never a veil over a face or a label.
- Tune the 3 looks to RULE 3. Check the watermark corner in every camera, including glides.

### b. INTERIOR / PROPS + overlays (sandbox bl_interior)
The body.ts / props.ts / ov_shutter.tsx headers are the spec.
- **THE EYELID SHUTTERS** (ov_shutter.tsx, shutterAt): two cartoon lids from the top + bottom edges, deep navy, soft inner shade, an almond
  curve, 5-7 cute lashes each; <= 88 % covered (a warm slit always remains: NEVER a full-black frame); 5 frames per blink.
- **THE DAY CLOCK** (clockBodyAt): the pie-chart sign on its pole, the navy wedge -> "10%" (>= 6 %, settled ON 239) -> the night sky + moon.
- **THE CINEMA SCREEN** (screenBodyAt): his promenade view -> the hand-mirror view (the oval rim; cast draws the reflection); the shine; never
  dark. **"EDITING ROOM"** marquee. **THE PROJECTOR** (projBodyAt): reels, lens, the lamp housing (emissive). **THE LIGHT-BOX DESK + THE FILM
  STRIP** (deskTop, stripFrameAt, snipAt): flat, sprockets, navy blink frames, the cut + the tumble into the bin + the closing-up + the tape.
  **THE "DELETED" BIN** (binAt). **THE "NO BLINKS" STAMP** (stampBodyAt, settled ON 586).
- **Props:** promenade + editing-room dressing. No text except fx.ts's list.

### c. CAST + FX (sandbox bl_cast)
The cast.ts / cast_bl_chars.ts / fx.ts headers are the spec.
- **BEAN STANDING** (breton top, navy chinos, red sneakers) WITH CARTOON LIDS (blinkAt: the heavy half lid at frame 0, every blink, the doze).
  Frame 0: mid-blink, the WHOA, shocked; the CLICKER (his left hand, "0" -> "15", >= 6 %); the BLACKOUT sign; the day-clock PRESENT palm, the
  doze, the peek; FOLLOW (left fist, board screen-right), the grin, the POOF, back to frame 0 = THE LOOP. **The placeholder is a rough
  standing card: rebuild.**
- **THE EDITOR** (visor, glasses, moustache, mustard cardigan, white gloves; behind the desk, hands on its chest-height glass top): looks up,
  the sly smile, the SAFETY SCISSORS + SNIP ON 523, the tape, the pat ON 586, the proud nod, the SNEAKY WINK.
- **THE REFLECTION** (on the cinema screen, big, inside the oval rim): curious -> THE MEME "THE STARING CONTEST" -> "THE SUSPICIOUS SQUINT";
  never blinks.
- **FX:** the BLINK burst, the blink / click / snip / bonk / stamp ticks, the poofs. Never over eyes, never in the hook band 0-75 above .37,
  never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** BEAN FULLY in frame (head to sneakers) AND his face + the clicker below .37 under a THREE-line hook; the clicker at shoulder
  height beside his head must stay below .37 and inside the frame edge.
- **C2clock:** BEAN + the clock + "10%" + THE SUN DISC in one 9:16 frame, the sun clear of faces + the clock + the watermark corner.
- **C3room -> C3desk:** the lamp switching on + the screen in ONE frame ON 407; then the reflection's face big AND the desk / strip / bin /
  editor in one frame (vertical stack: screen top, desk bottom); the editor's head must not overlap the screen's face.
- **The loop glide 676-698** and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/blink-short/audio/mix.wav, muxed by out/runblink.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/chills-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/blink-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction (synth tones only),
  no OS / app notification sound, no recognisable melody of any real song, jingle, ad or film score, no famous camera-shutter / projector
  sample**. ORIGINAL score + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 709, DUR 23.6333 s, N = 1134400 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1134400` and `abs(DUR - 709/30) < 1e-6`
  - **CUTS = [0, 175, 407, 620, 709]**; cues keyed off this brief, story.ts BEAT / BLINKS / SHUTTERS / blinkAt / shutterAt / hookAt /
    clickerAt / blackoutAt / dayAt / clockBeanAt / projAt / screenAt / filmAt / editorAt / memeAt / endAt, and the beat grid below. Frame f =
    sample `f * 1600`.
- Voice = ../voice/voice.wav (22.63 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in it
  ("dark." ends 357, "Now" 407).

**Output and checks:**
- Write **mix.wav: exactly 1134400 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1134400).

**THE SCORE: a light, curious, PLAYFUL original cue** at **81.24 BPM** (story BPM; BEAT_P 22.15625 frames; **exactly 32 beats per 709-frame loop:
beat b at b x 35450 samples**, so the loop is sample-exact; frame 0 = a downbeat). Instruments: pizzicato strings, a celesta / glockenspiel
lead (an ORIGINAL bouncy, slightly sneaky melody), a soft upright-bass pluck, a brushed light kit (soft kick, rim clicks, shaker), a warm
pad. Character: "curious detective-lite": light staccato steps, little question-mark phrases.
- **Shot 1 (0-175):** the playful theme on the promenade (+ a faint seaside air); every SHUTTER blink = a tiny DROPOUT of the whole bed (see
  below).
- **Shot 2 (175-407):** the theme continues, a step calmer; **"closed" 303 -> "dark" 346: it dims into a soft lullaby colour** (celesta + pad,
  a music-box feel, the kit drops out); THE PAUSE 357-407: a gentle night-time hold (pad + celesta twinkles on the stars), a riser into 407.
- **Shot 3 (407-620):** THE TURN: the score re-enters with a sneaky "behind the scenes" variation (pizzicato + a low clarinet-ish synth,
  muted), a ticking film-rattle groove under it from 409; 508-586 the meme's comic tension (held notes, a slow tremolo); **586 a bright
  resolving chord** on "together".
- **Shot 4 (620-709):** the theme back, bright, proud; 676-709 builds back into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit: peak in the first 40 ms: a tight low thump +
a bright comic "BLINK!" sparkle (a quick rising glassy glint + a tiny pluck chord) + the eyelid "shk". It is ALSO the loop landing: 690-708
builds into it.

**THE BLINK SOUND (the signature, on stem_sfx):** a crisp synthesized eyelid **"shk"** (a very short filtered-noise swish, ~40-60 ms, a soft
click at its peak) ON every SHUTTERS frame (11, 85, 128) **+ a tiny muffled DROPOUT**: the whole music + ambience bed (NOT the voice) ducks
~-10 dB with a low-pass sweep to ~600 Hz for the 3-5 shutter frames (shutterAt.k), then snaps back. BEAN's other blinks (212, 270, 372, 386,
652, the loop lid) get only a much softer "shk" (-12 dB), no dropout.

**THE AMBIENCE (stem_amb):** the promenade at golden hour (1, 2, 4): a soft sea wash (filtered noise swells on the cyc grid, loop-safe at
0 / 709), distant gull-like synth chirps (tone-based, never a gull sample), a light breeze; in the pause a softer night tone. THE EDITING ROOM
(3): a warm small-room tone + from 409 the projector's soft whirr + a gentle film-gate rattle (a fast filtered tick train, steady).

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- you go blind about fifteen times a minute, every time you blink, each blink is a tiny blackout
- add them all up, and your eyes spend about ten percent of the day, closed, in the dark
- now the weird part, you never notice, your brain deletes the blackouts and stitches the picture back together, follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (the score may continue across 175 / 407 / 620 with a timbre switch,
on the beat grid). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-25** | **THE HIT on frame 0** + the promenade ambience + the playful theme; **"blind" 11: SHUTTER "shk" + the muffled DROPOUT (9-14)** |
| **18-60** | the clicker pops into his hand (a tiny "pop" 20); **"fifteen" 26-50: CLICKER TICKS** (a crisp mechanical click per step: 15 clicks accelerating over 26-50, each a short bright tick + a tiny pitch rise, the last one ON 50 with a little "ding") |
| 60-80 | the glide in (a soft whoosh) |
| **81-106** | **"blink" 85: SHUTTER "shk" + DROPOUT (83-88)**; the clicker away (a soft "fwip" ~100) |
| **107-174** | **"tiny" 128: SHUTTER "shk" + DROPOUT (126-131)**; **"blackout" 138: the BLACKOUT sign pop (a springy "boing" + a tiny comic power-down "bwomp" synth, settled 137)**; the poof (166-174: a soft "pff"); 160-174 a short riser into the cut |
| **175-302** | HARD CUT: the day clock: **"ten percent" 228-239: a PIE-CHART WHOOSH (a rising swish as the wedge sweeps 228-239) + a "ding" ON 239**; idle blinks 212 / 270 (soft shk) |
| **294-356** | **"closed" 303: the doze (a soft descending "yawn" synth glide, NOT a voice, 294-303) + the lullaby colour**; **"dark" 346: the NIGHT (an OWL-ISH SYNTH HOOT: two soft hollow tone-based "hoo-hoo" notes, sine + a little breath noise, ~340-352) + a celesta star twinkle** |
| 357-406 | THE PAUSE: star twinkles (soft celesta pings on dayAt.twinkle), the peek (a tiny "ooh" pluck 362), the blinks 372 / 386 (soft shk), a riser into 407 |
| **407-453** | HARD CUT: **"Now" 407: THE PROJECTOR SWITCH-ON (a chunky mechanical "ka-CHUNK" + a warm electrical hum swelling up 407-415, with ONE tiny flutter at 410) + the FILM RATTLE starting 409 (a steady soft film-gate tick train + the reels' whirr)**; the score's sneaky variation; the strip slides in (436-450: a soft paper-slide swish) |
| **454-507** | the mirror view (446-458: a MIRROR SHIMMER: a soft glassy rising sparkle chord); **"never notice" 460-467: the editor's sly shrug (a tiny two-note "hm-hm" plucked stab, NOT a voice)**; 486-504 the glide (soft whoosh) |
| **508-551** | THE MEME starts: the staring contest (a held tense tremolo string note + a faint ticking, comic); scissors up 512-521 (a tiny metallic "shing"); **"deletes" 523: SCISSORS SNIP (two crisp "snip-snip" shears clicks: short filtered noise + a metallic ping)**; the navy frames tumble (524-536: a light flutter) and **"blackouts" 536: the "DELETED" BIN BONK (a hollow tin "bonk" + a tiny rattle)** |
| **552-603** | **"stitches" 556: TAPE RIP (a quick sticky "zzrrip" of filtered noise with a rising pitch, 558-566) + the pat**; **"together" 586: the "NO BLINKS" STAMP (a firm rubber "THUNK", settled 586) + a bright resolving chord + the screen shine glint**; the suspicious squint (588-619: a slow comic "hmmm" low synth slide, NOT a voice) |
| **604-619** | **THE SNEAKY REFLECTION-WINK STING** on the editor's wink (604-612: a quick sly "ting!" glint + a two-note pizzicato "bloop-bloop"); a short riser into the cut |
| **620-675** | HARD CUT: the promenade: **"follow" 620: a bright proud sting + the sign "bloop"**; the smug nod (640-660: two soft woodblock taps); blink 652 (soft shk) |
| **676-708** | **the POOF (676-684: two soft "pff" puffs)**; the glide back 676-698 (soft whoosh); the whoa returns (684-700: a tiny rising "whoop"); **BUILD INTO frame 0's HIT (690-708: a short riser + a pizzicato run) = THE LOOP** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (175, 407, 620).
- **No black frames:** THE SHUTTERS never exceed 0.88 cover; the screen never goes dark; the editing room at 407 is dim, never black.
- **THE PAUSE (357-407):** THE PROMENADE keeps moving (the stars twinkle, the peek, the blinks, the sea); HARD CUT ON 407.
- **THE LOOP 708 -> 0:** every module draws as a function of the global frame (hookAt / endAt / blinkAt). Frame 708 + 1 == frame 0.
  Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 88.625 frames; 32 beats of BEAT_P 22.15625).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces and labels stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or the sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache plate / sign /
  glyph textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.bl.json 2>&1 | grep "sandboxes/bl_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4; never pkill chrome):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/bl_<name>/index.tsx COMP=BlinkShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/blink/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it); `noShutter` only to inspect under a blink.
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need (and the bundle dirs you created in /home/user/remotion-tmp: the disk is tight).
- **Check frames:**
  - hook + blinks: 0, 1, 5, 9, 11, 12, 14, 20, 26, 38, 50, 60, 70, 80, 85, 96, 104, 126, 128, 131, 134, 138, 150, 166, 170, 174
  - day clock: 175, 200, 212, 228, 234, 239, 245, 261, 280, 294, 303, 330, 340, 346, 356, 360, 366, 372, 386, 406
  - editing room: 407, 409, 410, 411, 413, 415, 430, 440, 450, 452, 458, 463, 470, 486, 495, 504, 508, 514, 520, 523, 526, 530, 536, 552,
    556, 566, 575, 580, 584, 586, 592, 604, 608, 612, 619
  - follow + loop: 620, 623, 627, 640, 652, 660, 676, 680, 684, 690, 698, 702, 706, 708 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
