# RULER QA A: frames 0-470 (report only, no code edited)

Method: about 110 stills at scale 0.4 from the main source (bridge-stills, COMP=RulerShort). I sampled every 6-8 frames, and every 1-2 frames around 0, 42-67, 152-160, 197-206, 270-274, 280-292, 430-470. Coordinates are at 1440x2560 unless marked "@0.4".
Severity: A = must fix (broken gag or limb law), B = visible flaw, C = polish.

## A: must fix

1. **[A] 47-66: the "Try it" POINT never reads. The pointing hand is hidden BEHIND his head.**
   - What you see: from 48 the right arm folds up with the elbow by his ribs, and the hand vanishes behind his chin and cheek. Only a sliver of skin shows at the jaw. He looks like he is scratching his neck. There is no index finger at the lens on any frame from 50 to 66.
   - Cause (cast.ts `beanPlan` id 1, ~L203-212):
     - `Wp` puts the wrist almost ON the shoulder (`shR + (0.02, -0.02..-0.05)`, z 0.3), so in projection the hand lands at the chin.
     - starPose returns `layerR: "front"` (L183), so in `rlBean` the hand is drawn BEFORE `rlHead` and the head covers it.
   - Fix:
     - Move the wrist target down and inward to mid-chest and toward the lens, e.g. `[shR.x + 0.10*UM, shR.y + 0.22*UM, 0.35*UM]`, so the big foreshortened "you" hand sits over the tee below the chin.
     - Set `layerR = "top"` once `pt > 0.3`, as shot 4 already does (L391).
     - Check that the nail and index tip read at 0.4 scale on 49 and 51.

2. **[A] 286-292: the screen-left arm (his RIGHT arm) swings the LONG way, up over his head, during the stretch.**
   - Frame by frame:
     - At 284-286 that arm is still down while the other arm is already out.
     - At 288 the forearm is hidden behind his head and only the hand pokes up over his hair: a floating hand with a missing forearm.
     - At 290 the arm points straight UP.
     - At 292 it sweeps down to the left.
   - This breaks the limb law and makes the stretch lopsided.
   - Cause (cast.ts id 3 `mkArm`, ~L308-311): `ang = lerp(down, full, arms)` with no angle unwrap. For sd = -1, `down` ≈ +101° and `full` = atan2 of a tip slightly above the shoulder ≈ -179°. The lerp runs through 0° (straight up and over).
   - Fix: unwrap before the lerp, e.g. `if (full - down > Math.PI) full -= 2*Math.PI; if (down - full > Math.PI) full += 2*Math.PI;`. Both arms then rise sideways together, mirror images, 279-300.

3. **[A] 93-272: the WORKBENCH comparison does not read, because the foot is completely hidden under the forearm.**
   - Once the arm lies down (from ~106), the sock foot is fully covered by the forearm. Only a 2-3 px white sliver shows under it @0.4.
   - So the whole gag is lost: the viewer never sees heel = elbow and toe = wrist. The same goes for:
     - the "Right?" toe wiggle at 233-252 (invisible)
     - the 178-184 toe wiggle (invisible)
     - the wrist/elbow pings at 117/130, which land on bare arm
   - Cause:
     - The sock card and the forearm project onto the same screen line (the foot is on the bench top, the arm right above it, and the camera is near eye level).
     - **C2foot moves the camera BACK** (story.ts L569-572: C2wide z 3.0 → C2foot z 3.6, y 1.0 → 1.12), so the "foot close-up" is a pull-out. The stack ends at about 28 % of the frame width and about 3 % of the frame height.
   - Fix:
     - Make C2foot a real push-in: z about 2.2, lower and slightly above the bench, looking down about 20°. The arm then sits visibly ON TOP of the foot with the sock showing below and in front of it.
     - Or offset the forearm about 4-6 cm behind the foot (toward the shed) so both read side by side, heel/elbow and toe/wrist aligned.
     - Target: the stack at 45 %+ of the frame width.

4. **[A] 199-272: the "MATCH" tag text is about 2.5 % of the frame height (rule: >= 6 %).**
   - @0.4 the letters are about 19 px of 768. Together with finding 3, the payoff word is a thumbnail on a phone.
   - The tag also reads as a far-off signpost in the hedge (x 35-170, y 390-460 @0.4), not as a stamp on the stack.
   - Cause: props.ts `matchAt` / MATCH_L and the MATCH size in props_rl.ts `matchTag`, which are sized for the wide camera.
   - Fix: scale MATCH about 2.4x (or move it nearer to the lens). After the C2foot push-in from finding 3, place it beside the stack below his face line.

## B: visible flaws

5. **[B] 201-209: the MATCH dust puff and impact ticks sit IN FRONT of the word.**
   - A white cartoon puff covers "TCH" for about 8 frames, and white tick strokes cross the letters.
   - Cause: fx.ts L110-115. `mpuff` is placed at the tag centre (`y + 0.04*ppm`) with depth `d + 0.02`, and `mtick` at `d - 0.08`, centred on the text.
   - Fix: anchor the puff at `M2.stake` (the stake's foot, under the tag) with depth `d + 0.05`. Put the ticks in a ring outside the tag box: radius > tag half-width.

6. **[B] 458-470+: the "1 cm" magnifier is on the WRONG side, has no visible leader to the gap, and its label is too small.**
   - It pops at screen-LEFT (x 30-175, y 180-320 @0.4), over the square's top-left corner and touching his hair. No leader line is visible.
   - "1 cm" is about 30 px of 768 = 3.9 % of the frame height (rule: >= 6 %).
   - Cause: fx.ts L147-155. The right-side box is clamped by `clampBox` into the head circle, so the `overlapsCircle` fallback flips it left. The leader is drawn at `min(gd, hd) - 0.14`, behind the lens and tape.
   - Fix:
     - Shrink D to about 460 and bias it up and right (above the right shoulder, under the square's top-right).
     - Draw the leader in front of the tape.
     - In fx_rl_draw.ts `dRlLens`, raise the "1 cm" glyph size from 26/170 to about 40 % of the lens diameter.

7. **[B] Every shot: the screen-right arm (his LEFT arm) is a grey-brown, desaturated skin.**
   - Clear in the T-pose (302-470): left forearm peach, right forearm taupe. Also on the hip arm in the hook (0-66) and the hanging arm in shot 2.
   - This breaks "one limb design, same skin" consistency.
   - Cause: the left arm card or pass gets a shade or tint (most likely the card light term `lt`, or a "far arm" darkening in the body card, cast_rl_bean.ts / cast.ts `finish`). The sleeve stripe is greyed too, so it is a whole-arm multiply, not the capsule shade.
   - Fix: draw both arms with the same skin and no extra multiply. If a far-side shade is wanted, keep it to the existing 0.12 underside stroke.

8. **[B] 0-41 (frame 0): the raised arm reads as a ruler STICK, not an arm.**
   - The band covers the whole arm width from shoulder to wrist. No skin shows, and the splayed hand is mostly hidden behind the band's top end (only 3 fingertips poke out).
   - Frame 0 is the scroll-stopper, so the "my arm IS a ruler" idea needs the arm visible.
   - Cause: cast_rl_bean.ts `rulerBand` width ≈ ARM_W+ and runs to `tipOf(armR)`.
   - Fix: make the band about 60 % of ARM_W, drawn as a strip along the outer edge of the arm (skin and ink visible on the other side). End it at the wrist and draw the hand on top (hand pass after the band).

9. **[B] 67-~100: the shed's roof edge runs through the watermark zone** (x < 560, y 200-290; about (400-500, 230-260)). The brief explicitly bans a shed roof edge there.
   - Cause: C2wide framing (story.ts L569).
   - Fix: pan C2wide about 0.15 m left, or tilt down slightly, until the roof edge enters at x > 560. Or crop the roof with the sky.

10. **[B] 426-470+ (and the tiptoe that follows): the bottom edge of the tape square lies ACROSS his sneakers.**
    - From 430 the bottom strip covers both shoes. The 468-476 tiptoe (the next reviewer's range) starts with the feet hidden, so the rise will read weakly.
    - Cause: props.ts `squareTapeAt` bottom segment, at the sole height and in front of BEAN's card.
    - Fix: drop the bottom strip about 2 cm in front of and below the soles (on the grass at the toe line), or draw it behind the card. Keep the shoes fully visible above it.

11. **[B] 46-50: the arm band shrinks onto the SLEEVE instead of zipping into the tape case on his hip.**
    - At 48 a stub of the band sits on the shoulder cuff like a patch, while the case at the hip shows no reel-in.
    - Cause: the `rulerBand` length param `bands` shrinks from the tip toward the shoulder (cast_rl_bean.ts `armPass`).
    - Fix: reverse the shrink direction (keep the end near the hip and pull the band toward `beltCase`). Or add a short yellow streak from the shoulder to the hip case at 44-48 with a "zzip" tick.

## C: polish

12. **[C] 148-193 (the pause): almost nothing moves.**
    - The tape is a tiny strip on the bench's front edge (numbers unreadable at about 1 % of the frame height).
    - The "end markers" are not visible.
    - The eye dart is the only life.
    - Fix: after the push-in (finding 3), the tape and markers will read. Also add a secondary background gag (the crow from shot 3, a tulip nod, the shoe on the grass toppling).

13. **[C] 158-166: "SNAP!" sits over BEAN's hand and fingertips** (fx.ts L108: `x + 60, y - 170` from the tape tip, which is under his hand).
    - Fix: anchor it above the case end (screen-right) or offset y by -300.

14. **[C] 67-272: the kicked-off shoe on the grass is cropped by the right frame edge** (x 380-432 @0.4) and reads as a blue blob.
    - Fix: move SHOE_L about 0.25 m left, fully in frame.

15. **[C] 0-41: the standing leg overlaps the deckchair legs.** The chair's frame and his leg tangle into one silhouette.
    - Fix: move the deckchair about 0.3 m screen-right or back, so its legs clear his leg.

16. **[C] 394-424: the zipping tape passes in front of his upper chest just under the chin and hides both arms and hands completely** for about 30 frames.
    - The arms are the subject, so let the tape run along the TOP edge of the arms.
    - Fix: raise it about 3 cm in spanTips or the zip segment, or draw it behind the forearms.

17. **[C] 272-470: the red tape case at screen-left (x 0-30, y 570-600 @0.4) is cropped by the frame edge.**
    - Fix: move it 0.2 m right, or out of shot.

18. **[C] 436-440: the "height" caption appears at 440, so 438 still shows "your".** The still-camera landing and the word are 2 frames apart.
    - Check CAP_WORDS for "height" (it should be 438 per the brief).

19. **[C] 320-365 (the pause): the strain pose is good** (cheeks, sweat). Apart from the drops and the crow, the frame is fully static for 45 frames.
    - A slow (0.5 Hz) arm quiver or a fence-top bird hop would keep it alive. Avoid per-frame jitter.

Checked and clean in 0-470:
- No black or empty quads.
- No near-plane clipping, and the camera is never inside geometry.
- The cuts at 67 and 272 are clean, with no 1-frame pops.
- The watermark is clear apart from finding 9.
- Captions never sit over faces.
- The slates (FOOT / = FOREARM?, ARMS / OUT WIDE!) are spelled right, large, and never over his face. The ARMS slate clears the hair by about 2.3 % (the known risk).
- Frame 0: BEAN is 57 % of the frame height and fully in frame, with more than 80 px margins.
- Arm lengths are equal in the T-pose.
- The square closes cleanly at 438-444 and stays.
