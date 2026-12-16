# PLANEFOOD QA: "Planefood" (PlanefoodShort), frames 0-823: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp PlanefoodShort (main entry, src/videos/planefood) with the
hook, captions and watermark ON, one still process at a time, in batches of 8 or fewer.

What I checked:
- **About 105 frames at scale 0.4.** That is every ~15th frame, every key-word frame, the cuts ±2 (100/104, 230/232/234, 444/446/448,
  582/584/586), the shade reach + pull (360-392), the toast (600-680), the ear cup, FOLLOW + poof (726-798), and the loop (815-823, 0-61).
- **8 frames at scale 1**, zoom-cropped: 0, 370, 378, 548, 612, 656, 787, 789.
- **The tiles were made with PIL.** My stills are deleted, and so are my bundles (5 of them, each one deleted right after its render). The
  bundle count is back to its starting 67.
- Time-boxed to ~45 min, so most in-betweens were checked at 0.4 only. Frames I did not render: 712-718, 658-662 and 786.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag / fact that doesn't read.
- **C** = polish.

**Totals: 3 A, 8 B, 6 C.**

## Passes
- **THE LOOP 823 -> 0 is seamless.**
  - The mean luma difference below the hook band is 0.63/255. For comparison, 822->823 is 0.77.
  - These all match: the shade up, the sun disc, the MEH face, and the fork at his mouth.
- **The cuts are clean, and there are no black frames.**
  - 102 sits under the full cloud cover (100-104).
  - 232, 446 and 584 are clean hard cuts.
  - The darkest frame checked is 584 (luma 135).
- **The hook is fully on at frame 0 and gone by 75.** BEAN's face, the meal and the sun disc are all below .36. The watermark corner is clear
  in every frame I checked.
- **SEAT RULES pass.** The hands are on the tray or at chest height and above everywhere except the reach (A1). The seatbelt is a flat dark
  strap with a flat plate. The fork is sideways at his mouth (0, 815-823). The glass stays at chest, at his mouth for the sip, and at shoulder
  height for the raise (664-672, screen-right of his face). There is no straw.
- **Rule 3 reads.**
  - The shade comes halfway down 372-376.
  - The view banks 380+.
  - The cabin goes amber 380-392.
  - The sun disc stays visible under the shade.
- **The labels pass:**
  - SALTY 119, SWEET 140, -30% 165-170, DRY AIR 243, LOW PRESSURE 264, SAVORY + 548, EARS -> FOOD 690 and FOLLOW 730 are all landed, at least
    6 % of the frame height, and spelled right.
  - SALTY and SWEET never overlap.
  - Captions never sit on a label.
- **Nothing else from the safety list showed up:** no zigzag bolts, no light shafts, no logos, no text on the cart.

## A (safety / binding)
1. **The shade reach is a long, straight, near-upright sleeve tube with a small knob mitten (365-378).**
   - At 368-372 the forearm is almost vertical with a small round mitten on top. At 380 the return is a long straight diagonal tube down to the
     tray edge.
   - Cause: cast_pf_bean.ts:212-228. `armTo(J, SL, tgt, ...)` and the `mixArm` blend straighten the arm toward a far window target.
   - Fix:
     - Pull the reach target in (closer to his shoulder, at the shade lip).
     - Keep the elbow bent: pole out and down, giving an elbow angle under about 120°.
     - Make the mitten an OPEN splayed palm, about 1.3x bigger.
     - On the return (376-384), keep the wrist above TRAY_Y and inside the tray's x range.
2. **The crew's far mitten sits on its own face across the whole toast (600-656).** It covers its right eye: an arm across a face.
   - Cause: cast_pf_blobs.ts:300. `s.L = toFig(cart bar)`: the cart parks behind the crew, so the bar projects onto the crew's face.
   - Fix (either one):
     - Clamp `s.L` outside the body ellipse, at chest height (y < eyeY - eyeR*2, |x| > rx).
     - Or move CART_STOP so the bar sits beside the crew's hip-right at chest height.
   - Also check the wave (648-662) after the fix.
3. **Open mouths show their inside.**
   - SAVORY at 548-570 has a dark open mouth with a green/red shape inside, which reads as a tongue or food. The zoom at 548 confirms it.
   - BEAN's delight grin (656) and the crew's "D" grin (612-626, 656) also show a dark interior.
   - Cause:
     - The `grin`/`proud` mouth: cast_pf_blobs.ts:185-187.
     - BEAN's `mouth = {kind:"grin"}`: cast_pf_bean.ts:173.
   - Fix:
     - Use closed smile arcs, or a white teeth band that fills the whole mouth (no dark area).
     - For SAVORY, remove whatever green/red shape is drawn inside the mouth.

## B (visible glitch / read)
1. **SWEET reads as a second tomato.**
   - Under the club / rings light, #ff6a8a renders crimson, so SWEET looks just like the SAVORY tomato. The swirl is invisible.
   - At 446-453 SWEET is also cut by the right frame edge.
   - Fix:
     - story.ts:688 PF_PAL.sweet: a lighter candy pink or lilac (e.g. #ff9fc8).
     - cast_pf_blobs.ts:126: swirl alpha 0.4 -> 0.85, plus a white candy highlight.
2. **C2club and C4tray frame the blobs small and low, with the bottom ~40 % an empty floor.**
   - At 110-150, SWEET is cropped at the right edge and the meter at the left.
   - In C4tray, SWEET's dizzy face is about 3 % of the frame height at 482-495, so "sweet even weaker" doesn't read at phone size.
   - Fix: story.ts:737 / 739 (C2club / C4tray): drop the target y by about 0.4 and pull back slightly so the whole blob row is in frame,
     centred lower-middle.
3. **The sound rings in the cabin are thin and pale (420-444) and barely read at phone size.**
   - Fix: fx.ts:68-78. Widen the core (w x1.6), raise the ink alpha to 0.8, and let the rings spread further into the cabin.
4. **The tomato juice glass disappears off the tray between 710 and 720,** well before the poofs at 786-796. It looks like a pop.
   - Cause: the glassAt / juiceAt window in cast_pf_bean.ts (around line 234).
   - Fix: keep the glass at CUP_REST until its poof (786), or poof it on screen.
5. **FOLLOW: the bare pole sticks out under the poof cloud (785-789)** while the board is hidden. At 785 the cloud is also narrower than the
   board, so the red ends show.
   - Fix: make the cloud at least FOLLOW_W x 1.1 from 785, and cover the pole too (drop the cloud's centre or add a lower puff). Or fade the
     pole to 0 by 786.
6. **The FOLLOW pole runs along the left edge of BEAN's face and ear (730-785).**
   - Fix: move the grip x about 0.06 m screen-left (cast_pf_bean.ts:129, the FOLLOW grip).
7. **The meme (584-650): the crew is a huge, tall egg and BEAN is small.**
   - The tiny savory on the tray is cut at the left edge (620-648).
   - The cart barely shows, and the crew is not visibly pushing its bar.
   - Fix: story.ts:729 C5meme. Pan about 0.15 left, and scale the crew down to a wider, shorter blob (GEO.crew ry 0.5 -> 0.4).
8. **Grey "pellet" dust row on the floor under the blobs (175-185).** After the -30% slam it reads as droppings.
   - Fix (fx stamp dust): use a cream colour, puffs not dots, and put it under the stamp, not on the floor.

## C (polish)
1. The YOU arrow (51-75) butts against the bottom of the hook's BAD. Move it down about 3 %.
2. The FLAVOUR CLUB banner touches the SAVORY + label (548-578) and is covered by the shrinking -30% (225). This one was already known.
3. The DRY AIR / LOW PRESSURE plate's top edge sits just below the watermark band (243-320). Add about 1 % margin.
4. The ear cup starts after "ears" 679 (hands still on the tray at 680). Lead it by about 4 frames.
5. The C3turn right half is empty wall (376-444). Engine glow 378-398 is weak.
6. Tiny dark specks beside the window at 30 and 785, which look like a fly. Probably the tick or sparkle fx at small scale. Check fx.ts.
