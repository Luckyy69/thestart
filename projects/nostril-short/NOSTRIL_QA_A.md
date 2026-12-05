# NOSTRIL_QA_A: "Nose Shifts", frames 0-500 (reviewer A, report only)

I rendered stills from the main source (`bridge-stills.mjs`, scale 0.4): every 8 frames, and every 1-2 frames in all the requested
windows (about 190 frames). Frame positions are given at 0.4 scale (432 x 768).
The checks that passed: the seamless pairs 79/80, 245/246 and 324/325 match; the cut-frame captions are correct at 189 ("One"),
402 ("the") and 477 ("Now"), with no previous word showing; the meme is fully on at 402 and holds to 476 with no fade; the BREAK
board shows its blank side until it flips at 371-373; the neon flicker (490/492/494) runs on frame pairs; both blinds are down by
about 488.

Severity: **A** = breaks a key read or the viral beat, **B** = clearly visible glitch or weak gag, **C** = polish.

## A

1. **117-160 (also 88-92): BEAN's hand leaves the frame and detours, so the "Try it" moves cannot be followed.**
   - 113-119: the invite finger drops to his waist. At 121 the arm swings out past the right frame edge (the hand is cut off). At
     123 he points at his own chest before reaching the nose at 125.
   - 152-160: for "the other" side he uses his OTHER hand. It comes in from off-frame left (forearm cut by the edge at 156-158) and
     points at his chin at 158. The brief wants the finger to visibly "hop across".
   - At 90 the invite arm also swings out of frame on the right.
   - Probable cause: cast.ts `beanPose` crossfades between whole POSES, and `solveArm` keeps a fixed elbow-out side, so the palm
     takes a wide arc. The arm switches to `P.R` while `coverB` is up (cast.ts ~l.405).
   - Fix: keyframe the palm path in card space so it hugs the face: fingertip from beside the nose, to the screen-right nostril,
     then sliding UNDER the nose to the screen-left nostril (one hand, 8+ frames, never leaving the 10-90 % width band). If the hand
     must switch, swap it while the first hand is still on the nose, inside the frame. **A**

2. **115-188: the press on ONE nostril is too small to copy at phone size.**
   - In C2mirror the nose is about 8 % of the frame width and the fingertip about 4 %. The press reads as "a finger under the nose",
     not "this nostril shut, that one open".
   - His eyes close on the press itself (127-129), so we lose eye contact on the copy moment.
   - Probable cause: the story.ts C2mirror framing (chest-up, still from 86) and cast.ts expression timing.
   - Fix: a slow push (110-125) to head and shoulders (head at least 35-40 % of the frame height), then hold. Add the shot-1 markers
     to the pressed side (a small "closed" mark) and an "open" airflow arrow on the working side. Keep his eyes open and on us
     from 117 to 133. **A**

3. **189-402: the NOSE HQ "slacking" gag does not read: no visible hammocks, heads in the machinery, no visible pumping.**
   - The hammock canvas is not visible on any frame. The lounger cards float horizontally across the arches (teal 189-283, orange
     296-402) and look like falling men.
   - The teal head sits on the LAB LEVER's red knob (191-244, very clear at 234). The orange head is pushed into the lever cabinet
     (300-402, see 384).
   - The working crew stands between the gates and grimaces. The pump handle is a thin stick and its stroke is only about 2-3 % of
     the frame height (brief: at least 8 %). No per-stroke air puff is visible, so he reads as "wiping his brow".
   - Probable cause: cast.ts `lounge()` / `loungeW` (the card sits in front of the hammock, rolled +-90 deg); props_place.ts hammock
     depth and size; `bellowsHandle` / `hqAt.pump` amplitude (props / body_hq); WORKX 0.39 keeps the crew near the room centre.
   - Fix:
     - Draw the hammock sag in front of the lower body (or move it nearer the lens) so he clearly lies IN it.
     - Move the hammocks outward or down so the heads clear the lever stack.
     - Give the bellows a big, coloured T-handle with at least 8 % travel and a puff into the tunnel on each down-stroke.
     - Stand the crew at the bellows (WORK_L / WORK_R), not in the middle. **A**

## B

4. **0-17: the hook's "YOU" point does not read.** The hand is a raised fist with the index finger pointing up-left toward his own
   head, not a foreshortened point at the lens.
   - Probable cause: the cast_hb "you" hand and the `POSES.you` placement.
   - Fix: hand centred in front of his chest and larger, with the fingertip as a foreshortened disc aimed straight at the camera. **B**

5. **228-240 and 268-276: the LEFT / RIGHT boards slide off the frame edges** (known risk, confirmed: "EFT", "RIGH", "RI", "FT",
   "RIG").
   - Probable cause: C4clock (FOV 30, very close) in the story.ts SHIFTCAMS glide.
   - Fix: make C4clock a medium (FOV about 40) that keeps both boards inside, or hold the wide longer and push only once the boards
     are cleared within 2-3 frames. **B**

6. **230-238 and 270-274: captions cover faces and labels during the clock glides.**
   - 230-236: "slacking." sits on the orange worker's helmet and face.
   - 238: "slacking." sits on the ON SHIFT board.
   - 270: "hours," touches ON SHIFT. 274: "your" overlaps the orange worker's cheek.
   - Probable cause: Nostril.tsx CAP_Y is 0.88 for 189-402, and the "slacking." hang runs to about 239.
   - Fix: end "slacking." at 224 (the glide start) and use CAP_Y 0.95 for 262-282, or put the caption in the dark top band below the
     watermark for those ranges. **B**

7. **Unlit "SMELL LAB" neon is legible before 486** (known risk, confirmed).
   - In the pushes (230-238, 268-274) the outlined letters are about 6 % tall, fully readable, and run right behind the watermark
     (236, 270, 272).
   - In the wide (189-485) they are faint but still legible.
   - Probable cause: the neon tube texture (body_art / sets_hq) draws a light rim on the unlit tubes.
   - Fix: unlit = tube colour within about 5 % of the backing board, no rim, until `hqAt.lab`; or a closed hatch over the sign. **B**

8. **477-482: the FOREMAN floats and covers ON SHIFT, and the lever is hidden.**
   - His soles are about 0.3 m above the floor: feet at y about 585/768, while the cabinet foot is at about 640. This is the
     intended `foreRig` "lift" (hanging off the handle), but the handle is hidden behind his body, so he simply floats.
   - His cap covers "SHIFT" on ON SHIFT (477-481).
   - From 484 to 500 he is behind the right bellows (only head and arms show). The teal worker stands in front of the lever base for
     the whole turn, so the lever, the CAUSE in rule 3, is small and partly blocked.
   - The blinds do read as a cause.
   - Probable cause: cast.ts `foreRig` (lift, x = handle + 0.36, FORE_Z -2.95), the teal crew at the room centre, and body_hq lever
     size.
   - Fix: drop the lift or make the raised handle clearly visible above his raised arms. Bring the foreman forward (z about -2.6) and
     keep his cap below the ON SHIFT board. Move the teal worker to his bellows. Make the lever a big knife switch at least 10 % of the
     frame. **B**

9. **325-402: the swell is played in the wide.**
   - C5right = Hq(0.45, 1.65, 2.85), FOV 55, is almost C3wide = Hq(0, 1.8, 3.0), FOV 54, so the 318-340 glide does nothing.
   - The pillows (342-364) fill a gate that is about 12 % of the frame wide. The "squeezed 85 % shut" bounce reads only weakly, and
     the light "dying to a sliver" is barely visible.
   - Probable cause: story.ts l.461 C5right.
   - Fix: a real close on the right tunnel (camera about x 0.9, z 0.8, FOV 45) with the BREAK board and the napper's face inside
     the frame. **B**

10. **283-300: the shift swap is a mid-air pile-up.**
    - Both crew swap in the centre of the room. At 294-296 the orange worker's flying body passes over the teal worker's helmet.
    - The flop ends in a horizontal float, not in a hammock (see #3).
    - At 288 the teal worker's head and hand cover the ON SHIFT board in mid-flip.
    - Probable cause: cast.ts `crewShift` hop/flop paths between `workSoles` and `loungeW`, which cross because both crew stand at
      +-0.39.
    - Fix: keep each worker on his own side's path (outer arcs) and stage the flop away from the board. **B**

11. **189-402: no light difference between the tunnels.**
    - In shot 3 the LEFT (slacking) tunnel glows as warmly as the right one; it should be dim.
    - The 283-300 "sun slides right to left" is invisible.
    - Probable cause: lightfx_place / sets_hq gate back-glow is not driven by the `hqAt` sun side.
    - Fix: off-shift tunnel glow about 0.15, on-shift 1.0, with golden shafts only from the working side, crossfaded 283-300. **B**

12. **402-476 (THE PEAK): the intake stream and the wind-tunnel do not read.**
    - The sucked-in items (butterflies, leaves, sock, beanie) are about 2-3 % of the frame and gather on his screen-right shoulder
      instead of spiralling into the nostril.
    - No street wind streaks are visible; the sky and houses are static.
    - Probable cause: fx.ts suckAt item scale and paths; the lightfx shot-6 streaks are probably hidden behind the giant head.
    - Fix: items at 6-8 % of the frame on spiral paths from the frame edges into the intake rim; streaks in the visible strips on
      either side of the head and in the sky. **B**

13. **140-150 and 402-476: the "hair streaming" tufts look like spider-leg eyelashes.** They are drawn as separate dark spikes
    around both eyes.
    - Probable cause: cast_hb hair-stream overlay (`S.whoosh` / `memeAt.hair`).
    - Fix: bend the existing hair outline and fringe toward the nose; nothing inside the eye or cheek area. **B**

14. **163-185: the WHEEZE face misses the comic read.**
    - The eyes do not cross.
    - The "hollow cheek" line and the "oo" marks appear only on the screen-right cheek and read as a bruise.
    - The frowning brows read angry, not pathetic.
    - Probable cause: the cast.ts shot-2 wheeze expression.
    - Fix: cross the pupils 20-30 %, raise the inner brows (worried), hollow both cheeks symmetrically, and squeeze the mouth into a
      tiny "o". **B**

15. **Text under 6 % (known, confirmed).** In the wide, the "ON SHIFT" letters are about 2.5-3 % of the frame height, "BREAK" about
    3.5-4 %, and the Zzz (372-402) about 2 %.
    - Probable cause: the body_art / props_place board sizes.
    - Fix: enlarge the boards (or make ON SHIFT a big arrow plus a single large word) and the Zzz to about 6 %. **B**

## C

16. **131-150: a stray dark dot (becoming a small ring at 135-150) on BEAN's screen-left cheek, next to the nostril.**
    - Probable cause: the collapsed start of the `dWhooshLines` span at low `S.whoosh`, or the sucked leaf's card drawn at near-zero
      scale.
    - Fix: skip the span or card below a size threshold. **C**

17. **Captions over characters:** BEAN's shoes at 0-17 ("Right", "now,"), his shrug hands at 184-186, and the orange worker's legs
    at 189-226.
    - Probable cause: Nostril.tsx CAP_Y.
    - Fix: CAP_Y 0.9 for 0-30, and nudge it for 189-224. **C**

18. **484-490: "CLUNK!" covers the "NOSE SHIFT" plate and the clock top** (known risk, confirmed).
    - Probable cause: fx.ts l.177, anchored at the clock (`cp[1] - 160`).
    - Fix: anchor it at the lever contact (lower right, over the wall between the RIGHT gate and the clock), clear of every board. **C**

19. **282-286: "TOOT!" overlaps the top-right corner of the NOSE SHIFT plate and the right lamp.**
    - Probable cause: fx.ts l.123.
    - Fix: shift it up and right by about 60 px. **C**

20. **160-188: leaf 1 parks on BEAN's ear** and reads as an earring or stuck leaf; its "twitch" cannot be seen.
    - Probable cause: story.ts `leafAt(1)` x 0.25 at the ear line.
    - Fix: x about 0.33, y at cheek height, and a twitch of at least 0.03. **C**

21. **32-80: in the close-ups a hard cel terminator runs straight down the middle of BEAN's face and hair, through the nose.** It
    looks like a seam.
    - Probable cause: cast_hb `shadedFill` split at 0.4.
    - Fix: soften the edge or move it off the face centre for the street shots. **C**

22. **40-76: the blocked-side "pff" and the no-entry mark are too small** (about 2.5 % of the frame width), so "only ONE works" relies
    on the air stream alone.
    - Probable cause: fx.ts noentry at 11*ppu.
    - Fix: about 28*ppu, plus a clearer puff. **C**

23. **496-500: the sleeping worker's dangling hand covers the BREAK board's lower-left corner**, and the foreman's cap overlaps the
    sleeper's belly.
    - Probable cause: the cast lounge("R") arm poses and the foreman's position.
    - Fix: tuck the arm in and separate them in depth or x. **C**

24. **244-262 (C4clock): the hour hand sits on the "9" numeral**, which turns into a blob in the close-up.
    - Fix: shorten the hour hand or start the spin at 9:00 with the hour hand drawn under the numerals. **C**

25. **232-236 and 272-276: the orange worker is cut at the bottom edge mid-glide** (head only, partly under the caption).
    - Fix: comes with the C4clock change in #5. **C**

Stills deleted after review.
