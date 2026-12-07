# HUM QA — reviewer B (frames 460–935)

Rendered from the main source with `COMP=HumShort` at scale 0.4. Frames checked: every 8 frames from 460 to 935, plus every 1–2 frames
at 495–510, 535–550, 570–574, 625–655, 700–804, 850–854, 880–890 and 920–935, plus frame 0.
Severity: **A** = breaks a key read or gag, or is a visible glitch. **B** = clearly weakens the shot. **C** = polish.

**Checks that passed:** 935→0 is seamless. The notes (same phase), the peg on the line, the sun, the pigeon, the watering can and the light all match. The only difference is the caption "You" on frame 0, which is expected. 696/697 is seamless. The hard cuts at 537/538, 571/572, 802/803 and 851/852 are clean, with no fades or double exposures. The flash at 803 is a single decaying frame. I found no black frames, empty quads or near-plane holes. The meme face (red nose, droop, drip 810–835, sniff 842, dab 846–850) and the FOLLOW sign are big and readable, and BEAN is on-model from 803 to 935.

---

## A — must fix

**A1. 628–660: the M coming out of the nostrils does not read.**
- **Problem:** At 628–634 you only see a red sliver and a poof under the studio floor. It is mostly hidden behind the nose tower's red outer shell and is about 4 % of the frame height. A legible red "M" first shows at about 655–662, roughly 30 frames after the word "M".
- **Cause:** C6letters (story.ts:500) looks at x 1.95 from x 1.75, so NOSTRIL_L (2.05, 2.98, -0.45) sits behind the tower shell (x 1.4–2.15). letterAt (story.ts:407–412) only brings the letter out to OUT_NOSE slowly after f1.
- **Fix:** Pop the nasal letters out IN FRONT of the shell (z ≥ 0) right at the nostril doors. Scale them about 1.5× at the exit and hold them beside the nostrils for 628–640 before the drift. Alternatively, frame C6letters lower and from the right so the nostril doors are seen in profile under the tower.

**A2. 646–652: the mouth letters form a yellow "M" right on the word "N".**
- **Problem:** The yellow A (exits 635) and E (exits 640) overlap at the lip doors and read together as a big yellow "M" coming out of the MOUTH, exactly when the narration says "N". This inverts the gag.
- **Cause:** In LETTERS (story.ts:290–296) A and E exit 5 frames apart and both drift to the single OUT_MOUTH point (story.ts:393, 410).
- **Fix:** Give each letter its own out-point and spread the mouth letters (for example in an arc up and right). Thin the vowels to 2–3 letters, and have them clear the doors before 640 so the nostrils own 640–660.

**A3. 655–696: the N is hidden behind the M.**
- **Problem:** Both nose letters drift to the same OUT_NOSE, so at 670–686 only the "M" is visible and the N reads as an "I"-shaped sliver behind it. The N never reads on its own.
- **Cause:** letterAt uses one `outP` for every nose letter (story.ts:399, 410).
- **Fix:** Offset each nasal letter's out-point, for example the N 0.45 m lower and to the right of the M (the B/D pair already does this with `L.as === "D" ? 0.45`). Then let M and N take their bow side by side.

**A4. 538–556: THE TURN does not read (cause and effect are not in one frame).**
- **Problem:** The bridge SHUTTERS are a small blue window directly behind the nose bean's head, so their opening at 541–546 is occluded. No hot golden shafts or long floor shadows are visible. The studio is already warm at 538, so there is no dim-to-sun change. The yank is staged front-on, not side-on with the whole body leaning. At 542–550 the dust poof sits over his hand and the cord instead of the shutters.
- **Cause:** C5studio (story.ts:496) puts SHUTTER_L (1.95, 3.75, -0.55) behind the bean. The "head" look in the studio is not dim or blue. The lightfx noseShaft cards are not visible from this camera.
- **Fix:**
  - Reframe so the shutter window sits beside him (camera x about 1.3, target about 1.85), with the bean in profile hauling the cord down.
  - Grade the studio blue and dim before 542.
  - Add two large shaft cards across the floor with long shadows from 542.
  - Anchor the poof at the shutters.

**A5. 806–851: the BY DOSE bubble is over his face and its tail is not on his mouth.**
- **Problem:** The tail cuts across BEAN's right eye and the red nose, and its tip lands on the nostril, not the mouth (818, 826, 834). The bubble body covers the top-right of his hair. At 806 the pop starts as a mini bubble sitting on the nose.
- **Cause:** The BUBBLE anchor/tail in story.ts and ov_bubble.tsx against C8meme.
- **Fix:** Route the tail down the right side outside the cheek outline to the mouth corner (about x 0.53, y 0.46 of the frame at C8meme). Shift the bubble up and right, clear of the eye, and grow the pop from the tail tip at the mouth.

## B — should fix

**B1. 495–516: the singer's choke does not read at phone size.**
- **Problem:** The singer is jammed against the left frame edge (arms cropped at 497–499) and is about 12 % of the frame height. The crowd "squash" (488–500) is invisible, the strangled note is not visible, and "hrk!" is about 2.5 % of the frame height, below the fx.ts rule of ≥ 5 %.
- **Cause:** C4cheek (story.ts:494) targets x 0.6, which leaves VOX_L at x -0.5 on the frame edge. fx.ts:267 uses scale 0.05.
- **Fix:** Shift the C4cheek target to about x 0.3, or add a short push onto the singer for 488–516. Double the "hrk!" scale, make the crowd beans visibly press down on his head, and draw a visible crushed note.

**B2. 476–484: "eek!" is tiny and floats in empty sky below the balloon.**
- **Cause:** fx.ts:261, `y + 110`, scale 0.05.
- **Fix:** Put it at the balloon's top or right rim at ≥ 5 % of the frame height.

**B3. 460–537: the bellows (known risk, confirmed).**
- **Problem:** At the bottom-left they are a small dark object that reads as a hanging fan or umbrella, not lungs. The bottom 35 % of C4cheek is dead throat pipe and clouds.
- **Fix:** Use bigger, brighter bellows with a visible pump, or frame them out and use the space.

**B4. 572–734: the roof peak sits under the watermark (known risk, confirmed).**
- **Problem:** A dark brown roof peak sits directly behind the logo and "BEAN STORIES" through C6talk/C6letters. The roof corner is still in the top-left in C7bonk (742–802). This breaks the "watermark corner stays clear" rule.
- **Fix:** Shift the C6 cameras +x by 0.3, or lower/trim the cap-roof peak on the left.

**B5. 572–610: "Your nose talks too" is invisible.**
- **Problem:** The nose bean is about 6 % of the frame height in a small window. The megaphone speech squiggles are about 1 % of the frame height (596: a faint gold scribble). About half the frame is empty clouds.
- **Cause:** C6talk is too far out (z 5.6, story.ts:499).
- **Fix:** Push in to about z 3.5 on the studio and nostrils, and make the squiggles ≥ 5 % of the frame height.

**B6. 618–690: the mouth letters are unreadable.**
- **Problem:** The first E reads as a blank yellow slab (620–640) and the O and S read as round potatoes (662–686).
- **Cause:** The bow tilts the letters on x (−0.55 rad, body.ts:322–325), which shows the top of the extrusion instead of the glyph face.
- **Fix:** Bow with a z-roll or a dip in y and keep the face toward the lens. Thicker ink and larger letters would also help.

**B7. 694: stray dark specks in the sky.**
- **Problem:** Fading letters shrink to their ink-outline dots.
- **Cause:** The fade multiplies scale down to 0.001 (body.ts:321, 326).
- **Fix:** Fade by opacity, or set `visible = false` once fade < 0.1.

**B8. 699–800: the cork does not read.**
- **Problem:** The germ's "gooey cork" reads as a small yellow-green bucket or plant pot about 3 % of the frame height. The jam at 716–722 happens mostly behind the tower shell, so the SPLOT has no visible cause.
- **Fix:** Use a bigger, lumpy, glossy goo cork seated in front of the shell (CORK_L at z ≥ 0 or the nostril doors on the cut face), and stage the jam side-on.

**B9. 758–800: the B/D path is muddled.**
- **Problem:**
  - The M→B swap at 760–762 happens under a poof at the left frame edge.
  - At 766 the B passes THROUGH the cheek balloon (an intersection).
  - At 770–784 the red B squeezes through the red lip doors, red on red with no contrast.
  - B and D overlap at 790–796.
  - The swap and exit only read from about 790.
- **Cause:** The "back" path in letterAt (story.ts:405) via (-0.3, 2.9) → (-0.4, 2.55) → MOUTH_PATH runs through CHEEK_L.
- **Fix:** Swap the glyph in view right after the bonk at the cork, route the return path behind the balloon (z ≤ -1.2) or above it, recolour B/D or the lips for contrast, and space the B and D out-points.

**B10. 841–844: "sniff" sits on his left cheek, inside the head outline.**
- **Problem:** fx.ts promises "off his face". The word is also about 2.5 % of the frame height.
- **Fix:** Place it outside the head outline at ≥ 5 % of the frame height.

**B11. 803–851: the meme props read wrong.**
- **Problem:** The TISSUE reads as folded white paper triangles or a paper plane, not a crumpled tissue. The SCARF hangs like a blue strap with no wrap visible round the neck.
- **Fix:** Use a soft, lumpy, round crumpled wad, and show the scarf loop around the neck.

**B12. 803–935: the arms and hands are off-model.**
- **Problem:** They render as jointed wooden artist-mannequin limbs, with joint seams, cylinder forearms and ball wrists (the meme hand, the follow arm, the loop hands). They clash with the flat inked bean cards.
- **Cause:** The cast_p3 material.
- **Fix:** Flat toon skin shading in BEAN's palette, an ink outline and no joint seams.

**B13. 852–904: the FOLLOW sign pole lines up with the laundry post.**
- **Problem:** The sign pole is aligned with the laundry post and shares its deck base, so the sign reads as mounted on the post. At 852–854 his raised hand is not on the pole. At 898–904 the sign comes away in his hand while the post stays, which reads as a duplicate or teleport.
- **Fix:** Give the sign its own short handle gripped in his fist, offset in x from the post, with no deck base.

**B14. 884–890: the wink reads as a blink.**
- **Problem:** The viewer-right eye closes for the wink, but the viewer-left eye also half-closes at 886 and closes at 888, so both eyes are shut at 888. The closed lid is drawn over a still-visible eye-white ring (888, and again at 912 in the turn-back).
- **Cause:** The eye drawing in cast_nb / cast_bsb.
- **Fix:** Keep the other eye open (a slight squint at most), and hide the eye ring whenever the lid is closed.

**B15. 548–553: the ON AIR "ding!" rays cross the "AIR" letters.**
- **Problem:** The "ding" word is clipped into an "@"-like glyph above the sign. The lamp also lights at 548, not at the beat 546 (`onAir` ramps 546–548, story.ts:279).
- **Fix:** Draw the rays outside the sign box, put the word in clear space beside it, and start the ramp at 545.

## C — polish

**C1. 538–571:** A near-camera cut-away wall post fills the left 15–20 % of the C5studio frame. A brass/red object is cropped at the bottom edge (538). Trim the wall or nudge the camera.

**C2. 476–537:** The cheek balloon's left rim intersects the pink velum lever/plank.

**C3. 742–802:** In C7bonk the bottom 40 % of the frame is empty clouds and plinth, and all the action is crowded into the upper middle. Lower the target y by about 0.3 to use the frame.

**C4. 860–864:** The sign-bounce ticks are drawn across the "FOLLOW" letters (fx sign ticks 859–865). Keep them outside the pill.

**C5. 852–935:** The captions sit over BEAN's shoes. Part of a purple object is cropped at the bottom-left corner (852–904) and is unreadable. In the 920–935 hold (and frame 0) the back of his head is cropped by the left edge. This matches frame 0, so it is not a loop problem.
