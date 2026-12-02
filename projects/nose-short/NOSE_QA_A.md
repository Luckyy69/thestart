# NOSE_QA_A: "Invisible Nose" (NoseShort), frames 0-430

Reviewer A, report only (no code changed). Stills were rendered from the main source at scale 0.4 (432x768). I sampled about every 8 frames, and every 1-4 frames around the blink at 50-60, the point at 63-80, the portal at 92-140, DELETE at 165-185, the stamps at 205-260, the pop-back at 300-320, the cut at 334-345, Sorry at 383-390 and the blink at 404-430. Pixel positions below are in 432x768 still pixels unless marked as 1080x1920.

Severity: **A** = a visible glitch or a key gag that fails, fix before the final render. **B** = clearly hurts the read or breaks a brief rule. **C** = polish.

## A

1. **94-106 PORTAL 1: the dissolve shows a double exposure of BEAN's whole face, not iris into bezel.**
   - Problem: the dissolve starts while the push is only part of the way in. At 94-98 the iris covers about 35-45 % of the frame width, and it sits off-centre (centre about x 0.61, y 0.29 of the frame). His red nose, smirk and stripes ghost over the HQ wall and the OUTPUT screen through 96-104. This is the double exposure the blush QA flagged (B#3).
   - Probable cause: `story.ts` PORTAL1 (`bounceTo(84, SHOTS[2].a, 116, 0.1, C2point(84,1) …)`). One of two things is wrong. Either the eye cast draws is not on the EYEP_L contract point (the push aims at EYEP_W, but the drawn eye stays upper-right), or the EYEPORT card (`fx_port` drawEyeFace) is missing or misplaced. kMid 0.1 also never reaches about 80 % of the width before 94.
   - Fix:
     - Run cast's eye self-check (`cast.ts` ~l.68) at 84-100 and make the drawn screen-right eye sit exactly on EYEP_L.
     - Make sure the crisp EYEPORT card is laid over the eye during PORTAL_SPANS.
     - Lower kMid, or start the 94-106 dissolve only once the iris spans about 80 % of the width, so only the iris and the bezel cross.

2. **350-384 THE PEAK: the cross-eye stops reading.**
   - Problem: after the "unsee" swell, the pupils are jammed into the inner-lower corners and mostly hidden behind the giant nose, which overlaps the bottoms of both eye rings. At 372-384 the eyes read as two blank white discs. From 337-345 the cross reads, but only weakly.
   - Probable cause: `cast_nose.ts` head, where the cross pupil offset plus `memeAt.unsee` push the pupils past the sclera clip, and the nose is drawn over the eyes and grows into them.
   - Fix:
     - Clamp the pupil offset so at least 70 % of each pupil stays visible.
     - Move the pupils inward and down, but keep them above the nose's top edge.
     - Make the pupils bigger.
     - Draw the eyes over the nose, or let the nose swell downward and not upward.

3. **56-60 and 84-100: BEAN's screen-left arm is missing.**
   - Problem: while `hookAt.point` is near 0, the screen-left sleeve ends in a straight cut and no forearm or fist is drawn. This is clearest at 86-90 on a medium shot. The arm is only there during the point (63-80).
   - Probable cause: `cast.ts` shot 2 sets `body.pointArm = true` for the whole shot. In `cast_nose.ts drawArms`, the pointArm branch draws the fist at `A0.gp` of the stand pose, which is not visible (behind the torso or outside the front card).
   - Fix: when point < 0.3, cross-fade to the normal `nArm` rest arm. Or draw the "fist at his side" where it can be seen.

4. **14-46 "YOUR NOSE" is clipped and reads "YOUR NOS" plus half an E.**
   - Problem: the right side of the final E is cut off on every frame the label is on.
   - Probable cause: `fx_vision.tsx` l.67, where `clipPath nsWrite` is `x = W/2-330`, width 660. The 110 px bold text, rotated -4°, is about 760 px wide.
   - Fix: make the clip `x = W/2-440`, width `880*pt`. The left edge also needs the margin.

## B

5. **0-46: the POV nose reads as a pale finger or cone, not a nose, and the "in everything" gag does not land.**
   - Problem: only the narrow tapered tip shows. It is faint, sits low at bottom-centre and never covers the duck, the tree or the cart.
   - Probable cause: `fx_vision.tsx NoseView`, where `cy = H + 0.35*w` hides the wide base below the frame, and the soft blur plus the gradient fill make it look ghostly.
   - Fix:
     - Raise the base to about `H + 0.05*w`.
     - Use s of about 1.3 so the wings and nostril shading show at the bottom edge.
     - Make the fill more opaque (about 0.9 for the main lobe).
     - Let the view sweep (14-46) carry the duck, the tree and the cart through the area just above the tip.

6. **200, 296-336, 385-416: an eye-screen or OUTPUT picture sits behind the watermark corner.**
   - Problem: the top-left bezel and the picture inside it (pond, ice-cream cart, tower) fill x < 420, y 150-215 (1080 units), which breaks the brief's watermark rule. It is worst in C3out (300-336) and C5sorry.
   - Probable cause: `story.ts` C3out, C5sorry and C3wide(190) framing.
   - Fix: lower or tighten the framing so the screen bezels clear the top 230 px (1080 units) on the left side, or move the look point x +0.1.

7. **226-336: the NOSE card (card 0) is at or past the left edge, and its mark reads "GNORED".**
   - Problem: from 226 the IGNORED text spills past the card and past the frame edge, so the "I" is lost (226, 241, 256, 288). In C3out (296-336) the card is half off the frame, and at 336 fully off. This is the card whose mark is meant to peel off.
   - Probable cause: `story.ts` C3stamp/C3out look x (-0.25 / 0.02) against `cardPoint(0)` (x -0.68). The stamp text is wider than the card (the IGNORED ink drawing in props_hq or fx_cards).
   - Fix:
     - Move C3stamp's camera and look about 0.12 m to screen-left.
     - Keep card 0 at least 6 % from the edge in C3out.
     - Fit the IGNORED text to about 85 % of the card width, clipped to the card.

8. **211-286: the IGNORED marks are too small.**
   - Problem: the letters are about 2 % of the frame height (the brief asks for at least 5 %). The three stamps read as red splats on small cards.
   - Probable cause: C3stamp distance (cam z about 1.1 → board at -1.45) and the card size.
   - Fix: push C3stamp about 25 % closer on the easel, or make the cards and the stamp text bigger with a thicker red outline.

9. **128-136: the caption sits on the editor's face.**
   - Problem: during the 116-140 glide, "it..." (0.88) lands on his visor and chin at 128, and on his chin and tie at 132.
   - Probable cause: `Nose.tsx` CAP_Y [100, 286, 0.88], combined with the glide bringing his head down to 0.85-0.9.
   - Fix: add a band for [121, 140) at 0.95 (or 0.62). Or land C3wide so his head is above 0.8 by 121.

10. **100-121: on "BOTH EYES" (108), only one eye screen is in frame.**
    - Problem: REYE is off the right edge until about 124, and the see-rings (104-134) are thin, faint yellow lines.
    - Probable cause: `story.ts` C3LAND_POS (-0.3, 3.0, 2.2) is centred on LEYE.
    - Fix: land the pull-back centred between the two eye screens (x 0), with both bezels inside by 108. Make the rings thicker and more saturated.

11. **300-312: the IGNORED peel reads as a blank white paper strip.**
    - Problem: from 306 to 312 the flying tag is plain white with no text, so the "un-ignore" beat is lost. The text only shows again at 316.
    - Probable cause: the peel drawing (props_hq / fx peel) draws the tag's back or plain face during the flutter.
    - Fix: keep "IGNORED" visible in red on the tag throughout the peel (it can be mirrored on its back), and make it bigger.

12. **312-336: the giant noses on the screens no longer read as noses.**
    - Problem: at the 1.25 overshoot and during the push, each screen is a flat pink disc with no outline or nostrils. The push 314-336 shows pink glass.
    - Probable cause: the screen picture's nose scale (body_scr / props_tex, `filterAt.back`).
    - Fix: cap the scale so the tip, the nostrils and an ink outline stay inside the glass, and add the shine and highlight.

13. **320-336: the easel covers the editor's face.**
    - Problem: during the gasp, the easel board hides his screen-left glasses lens and cheek.
    - Probable cause: the C3out push with INBOX_L (-0.48) in front of EDITOR_L.
    - Fix: move the C3out camera x about +0.15, or tilt down to lose the easel top.

14. **337-384 MEME: his hands are cut by the frame edges.**
    - Problem: the screen-left fingers run past x = 0 (337, 340, 350, 372, 384), and the screen-right fingers touch x = 1.
    - Probable cause: C4meme fov 42 is too tight for the `POSES.meme` hands (`cast_nose.ts`).
    - Fix: either widen to fov about 47, or bring the hands about 10 % toward the face.

15. **337-384 MEME: the light is murky and milky, not hot pop-art.**
    - Problem: a pale haze covers the frame, and the upper face has a lavender wash. A dark tree canopy blob fills the top 20 %. The pop-art burst only peeks out on the right behind his ear, so it never reads as a ring.
    - Probable cause: the `looks.ts` peak look (haze and contrast), the C4meme framing under the tree, and the burst ring centre in fx.
    - Fix:
      - Raise contrast and saturation in the peak look.
      - Re-aim the camera so the canopy clears the frame, or swap the tree for sky.
      - Centre the burst on HEADP_L, scaled so it rings the whole head inside the frame.

16. **165-186: the DELETE slam and the erase read small at phone size.**
    - Problem: the editor is about 25 % of the frame height, the plunger is about 8 % of the width at bottom-right, and the eraser swipes are tiny white smudges.
    - Probable cause: C3wide is held from 140 to 190 with no nudge-in.
    - Fix: add a 10-15 % push or nudge toward the plunger for 160-186, or make the plunger cap and the "DELETE!" burst bigger. Make the eraser larger and easier to see on the eye screens.

17. **63-89: the point and the viewer nose are weak.**
    - Problem: the foreshortened point reads as a fist with a white circle, not an index finger aimed at the lens. The "your nose ghosts in" (66-89) is an almost invisible pale cone on his trousers.
    - Probable cause: `cast_nose.ts` pointAtYou, and `story.ts noseAt` shot 2 (k 0.42).
    - Fix: draw the extended index finger plainly (with a nail and knuckle lines), make it bigger and add a small speed ring. Raise the viewer-nose k to about 0.6, with the same base fix as #5.

## C

18. **226-288: the editor is cropped on the right.** His screen-right hand and arm are cut by the right edge in C3stamp. Move the camera a little left together with #7, or keep him in frame.
19. **248: the stamp arm crosses his visor and cheek on the lift.** Let the lift arc outward, away from his face.
20. **256-288: the stamp arm misbehaves.** It passes behind the easel ledge and comes back out below it. The stamp floats with a gap under the fist (256, 272, 288). Keep the arm in front of the easel and draw the stamp handle inside the fist (one continuous object in the hand).
21. **385-410 SORRY: the arms look broken and the shrug barely reads.** The upper arms stick straight out sideways like a scarecrow, then the forearms drop to the card corners. The shrug (395-410) barely changes the silhouette. Bring the elbows down to the sides (`cast_body` / `cast_editor` sorry pose) and make the shrug a bigger shoulder lift with the head sinking.
22. **8-46: the chalk ring runs off the bottom, and the caption crowds the label.** RING cy+ry = 1940 > 1920, so the ring is cut at the bottom of the frame. The caption (0.66) sits right on top of "YOUR NOSE" (about 0.73). Set RING.cy to H-235, and either put the caption at 0.6 for 0-46 or lower the label about 30 px.
23. **32-48: a lamppost cuts through the middle of the frame.** It is in the near foreground and splits the frame centre on "see", with the cart behind it. Adjust the POV path or the lamppost position.
24. **418-430 the TURN: the bathroom reads as flat daylight.** No warm low lamp is visible (WARM_L is not in frame or not lit), so "blue dawn, one warm lamp" does not read. The faucet spout also rises like a pole to his chest. Bring the lamp's glow into the frame, deepen the blue and use a shorter spout.
25. **0-46: no head bob.** `noseAt` bob is always [0, 0], so the nose is frozen while the camera walks. Feed `walkAt` into bob for a small sway (the brief asks for "a small head bob").

## Checked and fine
- **Blink 1 (47-63) and blink 2 (404-427):** the lids are clean, fully shut on 52-57 and 412-417, so the cuts are hidden.
- **The meme on 337:** fully on, with no fade before the hard cut at 385. The 334 → 337 hard cut is clean.
- **SORRY:** the card is clear and large, and the letters are at least 5 % of the frame height.
- **The pop-back:** the noses popping back (306-312) read as big, and the editor's gasp reads.
- **Captions:** no empty quads, near-plane clipping or holes in the sets in this range, and no captions over the watermark.
