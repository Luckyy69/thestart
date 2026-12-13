# GLOW QA: "Face Glow" (GlowShort), frames 0-722: the glitch review

Reviewer, report only (no code edited). Live comp GlowShort (src/videos/glow), main entry, hook text + captions ON.
What I checked:
- 160 stills at scale 0.4 (432x768): every 8 frames, every key word, the cut pairs 85/86, 206/207, 419/420, 633/634 and 722/0, plus
  2-frame steps at 26-52, 108-112, 150-158, 336-350, 356-378, 460-484, 576-580, 628-644 and 694-710.
- 34 stills at scale 1 (1080x1920). I zoom-cropped every hand (BEAN, the scientist, both workers), the clock, the gauge, the portholes and
  the loop faces.

The stills are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the render).
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Passes:**
- **Safety (mostly clean):** no lone or upright middle finger in any frame or in-between. No phallic shape, no tube or tadpole fx (the
  photons are round dots and 4-point stars), no nose-picking read.
- **BEAN's poses are safe:**
  - The 4 pm fists at the hips (466-476) sit OUT at his sides at waist height, curled and safe.
  - The magnifier grip, the deadpan hands, the FOLLOW pole (it pops tiny at 636-638 and grows) and the settle-back palms are all clean.
- **The workers' food is round** (apple, pear, round roll, cheese at chest height). **The tripod is clean.**
- **The hook text** is fully on at frame 0, "GLOWING" is yellow, the hair top is below .31 and the text is gone by 75.
- **The cuts and the loop:**
  - The four hard cuts are clean.
  - **The loop 722 -> 0 is seamless:** pose, palms, mouth and camera all match. Only the hook overlay and one mote differ.
- **"Dark" (352-442) reads:** a blue-black room, BEAN's faint aura, the screen the brightest thing.
- **The false-colour screen** is about 13 % of the frame height and develops well (378-384).
- **The "4 PM" flag + clock** in C4clock (504-560) is big and crisp. FOLLOW is about 9 % of the frame height and never over his face.
- **The meme's one-eye stare + the moth landing** on the screen-right cheek (612-633) read and are funny.
- **The magnified eye** (216-260) is the best gag in the short.
- No misspellings. The watermark is clear in the bedroom shots.

## A: must fix

1. **344-350: THE SCIENTIST PUNCHES HIMSELF IN THE EYE (the "darkness" beat).**
   - The "switch flip" fist lands on his own right eye socket, his forearm across his cheek. At phone size it reads as him rubbing or
     punching his eye, or picking at his face.
   - The switch itself is never seen. It is off-frame right in C3dark at 343-347; it only shows beside his head at 374. So LIGHTS OUT has
     no visible cause.
   - At 336-342 the ring pull also drags his bare forearm straight up across his face (the face is half covered on "total").

   *Cause:*
   - cast_gl_chars.ts:95 / :113 / :414 aims the arm at `switchAt.C` and `blindAt.ring`. Both points lie BEHIND and to the right of the
     scientist from the C3dark camera, so the projected arm folds across his face.
   - story.ts C3dark (lead) frames the scientist hard on the right edge.

   *Fix:*
   - **Lead:** reframe C3dark (334-420) wider / further left, so the window, the ring AND the switch plate (SWITCH_L) are in frame to the
     right of his head with about 8 % margin. Or move SCI_L about 0.25 m toward +x/-z, so the switch sits beside his shoulder and not
     behind his head.
   - **Cast:**
     - Route both reaches OUT through his left side, with the hand drawn beside his head, never over the face (safeTurn / depth-sort the arm
       card behind the head when the target's depth is behind the head).
     - Clamp the reach.
     - Zoom-check 330-350 every 2 frames.

2. **THE GLOW DOESN'T READ ANYWHERE IN DUSK, including frame 0 (the premise and the scroll-stopper).**
   - At 0-85, 207-340 and 634-723 the room is a bright, even lilac.
   - The aura is only a faint lighter patch behind the head, and the face is no brighter than the walls.
   - "YOUR FACE IS GLOWING" sits over a face that visibly isn't. Frame 0 reads as "surprised kid with a red nose", not "glowing face".

   *Owners:* looks.ts `dusk` (a: far too bright, flat fill), lightfx strip / lamp (a), and the fx.ts aura strength in dusk (c).

   *Fix:*
   - Drop the dusk ambient / fill about 35-45 %, so the walls go blue-grey in shade with only the window strip and the lamp warm.
   - Raise the dusk aura (glowAt.face in dusk) to a clear warm halo about 1.4x the head radius, with a rim light on the cheeks.
   - Check that frame 0 reads "face = brightest warm thing" at 0.4 scale.
   - Keep the dark look as is.

3. **"thousand" 232: the "×1000" label is NOT THERE on its word, and when it arrives it is too small.**
   - At 232 only the stub of the orange arrow shows. The label first reads at about 238-240.
   - The label is about 4.2 % of the frame height (the brief asks for at least 6 %).

   *Cause:*
   - story.ts:320 `times: ramp(T(f), T(230), T(8))` (lead). It is still about 0.25 at 232.
   - The label size is in body.ts / body_glart.ts (b).

   *Fix:*
   - Lead: start `times` at about 222-224 (full by 230).
   - b: scale the label plate about 1.5x (at least 6 %, about 115 px tall at 1920), keeping it inside the gauge column and off BEAN's face.

4. **"cells" 165: THE NEIGHBOUR CELLS DON'T PUFF (the explanation's payoff).**
   - Both portholes in C2wide show a pink interior with door-like pillars, not domes with chimneys.
   - No photon puffs are visible in either porthole (150-206).
   - The gag "every cell does this" is invisible.

   *Owners:* sets_cell.ts NEIGHBOURS / NB_FILL (a) and the props_glphoton neighbour puffs (b); the C2wide sight lines (lead).

   *Fix:*
   - Put one clear dome + chimney centred in each porthole's sight line from C2wide, with its chimney top in the upper half of the glass.
   - Puff fat round photon clusters (dots at least 1.2 % of the frame width) from 160, peaking on 165.
   - Light them warm against the low sun, and check at 0.4 scale.

## B: should fix

5. **119 "light": the photon BURST doesn't read, and C2furnace (86-128) is too tight.**
   - The chimney top is cropped inside the hatch ring, so only a few sparks drift up beside the pipe.
   - WORKER A is out of frame.
   - WORKER B's lever handle sits on his forehead at 106-119, so "pulling the lever" reads as him slapping his brow.

   *Fix:*
   - Lead: widen C2furnace, so the chimney top + about 15 % of sky above it, both workers and the belt are in frame.
   - b: a big round-dot burst out of the chimney top on 119 (about 40 dots, radius up to 2 % of the frame).
   - c / b: put leverAt.grip at his chest height, pulled down in front of his chest, not at the face.

6. **86-140: the chimney hatch ring + stack sit in the WATERMARK CORNER** (x < 560, y 170-320 at 1440x2560). The big orange ring and the
   pipe run right behind "BEAN STORIES".
   *Fix:* the lead reframes C2furnace (see 5) or sets_cell moves the hatch. The ring must clear the corner on every frame of the glide too
   (136-150, where the cord bulb also pops in at the left edge, 136-144).

7. **165-206: WORKER B's free arm is a long noodle.** The upper arm is short and the bare forearm about 2x as long, hanging to a round fist
   at hip level (worst at 165, 184, 192). It is a long, rounded, skin-coloured shape at hip height.
   *Owner:* cast_gl_chars.ts worker arms (c).
   *Fix:* clamp the forearm to at most 1.0-1.1x the upper arm, bend the elbow out, and rest the fist on the hip or the chest, outside the
   body line.

8. **312-334 (the reveal glide) and 334-420 (C3dark): the scientist is CROPPED at the right edge.**
   - At 312-320 half his face is outside the frame.
   - In C3dark his left shoulder and arm are cut off, and the tripod's right leg runs off the bottom-right.
   - The tripod and camera are big in the foreground.

   *Fix (lead):* with finding 1's reframe, land the scientist whole with at least 6 % margin. Start the glide so his face enters whole.

9. **576-580 (the push into THE MEME): both fists drift INWARD to his waist at the bottom edge,** curled against the shorts and cropped by
   the frame. It is close to the "hands at the lap" rule and in the most watched close-up.
   *Owner:* cast (proud -> meme arm blend) + the C4meme push.
   *Fix:* blend the proud palms down OUT at his sides (hands outside the hip line) before 572, or keep them up at chest height out of the
   push. Never pull the hands toward the centre line.

10. **585-633: THE CHEEK BULBS read as pale grey discs, not lit bulbs,** and the face is milky.
    - The afternoon haze plus the warm bloom wash the face and the arms. The long arms become featureless beige columns, with no hands in
      frame.
    - The bulbs are a flat cream fill with a small star. On "cheeks" 585 there is no visible spring or flash.

    *Owners:* looks.ts `afternoon` haze (a, six QA B12 again), fx.ts bulb glints + cast cheeks (c).

    *Fix:*
    - Cut the afternoon haze over the face by about 50 % in C4meme.
    - Make the bulbs a hot yellow-white core with an orange rim + additive bloom.
    - A 6-frame scale spring + glint burst on 585.

11. **443-466 (THE TURN): nothing readable happens for 23 frames after "Now".**
    - In C4turn the clock is about 12 % of the frame width, and its spin is a faint blur.
    - The cause (the flag + the blind snap) only lands at 466-470, very fast. The light then floods in over about 6 frames.

    *Fix:* the lead pushes C4turn a bit toward the clock + window. b makes the spin fan bolder (a translucent disc + DING stars from 460).
    a stretches the flood to the specced 466-490 ramp.

12. **694-716 (the settle back): two mouths are stacked.** At 704 the grin and the "o" overlap and the nose goes semi-transparent. At 712 a
    ghost grin still shows behind the surprised "o".
    *Owner:* cast_bean.ts / cast face mouth blend (c).
    *Fix:* swap the mouth shape on ONE frame inside the poof, or crossfade at most 3 frames. Keep the nose opaque.

13. **0-50 (the hook): the cheval mirror's post cuts through BEAN's raised RIGHT palm.** The screen-left hand is half hidden behind the
    upright, so the "both palms in frame" read fails on frame 0. The same happens in the wonder beat (29-50) and at 712-722.
    *Fix:* the lead nudges C1hook (or MIRROR_L about 0.15 m toward -x), so the post clears the palm by about 3 % of the frame width.

14. **207-216: the magnifier rides at crotch height** (the gold ring + handle beside his shorts) before it comes up.
    *Fix:* c starts the lift on the cut, or holds the magnifier at chest height from 207.

## C: polish

15. **The spider plant:** the black, thin-leaved potted plant on the dresser reads as a big black SPIDER at phone size (0-85, 207-300,
    504-640). *Fix:* props / sets give it green, rounded leaves and a lighter outline.
16. **The clock's red "4":** the numeral sits beside the "3" in red, so it reads "3 4" and telegraphs the 4 pm twist from frame 0.
    *Fix:* b draws it in ink like the others until the ding, and only turns it red from 466.
17. **374 (the camera CLICK):** no shutter bulb is visible in either of the scientist's hands, and the flash comes from behind the camera
    body. *Fix:* show the bulb squeeze beside the camera (c) and source the flash from RIG_LENS toward BEAN (fx).
18. **56-85 (the deadpan + push):** the arms hang long and the hands are cut by the bottom edge at 80-85.
    The push lands on his chest, not his glowing cheek, so the match cut into the furnace mouth is weak.
    *Fix:* end C1cheek on the cheek glow (face whole) as the brief asks.
19. **136-150 (the cell glide):** the hanging bulb flashes in as a bright blob at the left edge before the camera settles.
