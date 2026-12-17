# EARS QA: "Ears" (EarsShort), frames 0-728: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp EarsShort (main entry, src/videos/ears) with the hook,
captions and watermark ON, one still process at a time, in batches of 8 or fewer.

What I checked:
- **About 95 frames at scale 0.4.** That is every ~15th frame, every key-word frame, the cuts ±2 (214-218, 386-390, 702-706) and the loop
  (726-728, 0).
- **About 45 frames at scale 1**, zoom-cropped:
  - BEAN: the startle (0, 716, 720, 724) and the CHECK (28, 40).
  - The doctor: the tap (220-226) and the ruler (258-266, 293).
  - Grandpa: the flap and lift (520-544), the cup and catch (580-606), the FOLLOW grow (632-648) and the poof (684-692).
- **The tiles were made with PIL.** I used one bundle (remotion-webpack-bundle-D6GGLe, checked as mine, then deleted). My two temp scripts and
  all my stills (eaqaR, including the leftovers from the earlier reviewer) are deleted.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag / fact that doesn't read.
- **C** = polish.

**Totals: 6 A, 7 B, 5 C.**

## Passes
- **THE LOOP 728 -> 0 is seamless.** The mean luma difference below the hook band is 0.68/255, against 0.72 for 727->728. The pose, the
  reflection, the sun disc and the camera all match.
- **The cuts are clean.**
  - 216 and 704 sit under the full ruler-yellow tick wipe.
  - 388 is a clean hard cut.
  - There are no full-black frames.
- **The hook** is fully on at frame 0, fades 62-75, and no face sits under it.
- **Rule 3 light.**
  - The bath window sun disc shows at 0 and 728.
  - The lamp click at 226 works: the doctor's mitten is at the puck with click lines (224-226), the dome lights, and the room goes from blue
    to warm by 232.
  - The porch sun disc arcs down 398-424 into the sunset.
  - There are no light shafts.
- **Labels pass.**
  - "312" lands on 293.
  - "0.2 mm / a year" is settled from 338.
  - "+1 cm" is settled from 458 at about 7 %.
  - "GRAVITY" is settled 570-626.
  - FOLLOW is settled from 644.
  - All are spelled right and none is over a face.
- **Other passes.**
  - The watermark corner is clear except for the known tally corner.
  - Ears are round C-ears with gentle scale.
  - The candle flames are tiny.
  - There is no cane, stethoscope, cable, tongue or logo.
  - The patients' and the doctor's mittens stay at chest height.
  - The FOLLOW board and pole grow as one piece from the apple (634-644), and both are gone at 692-694.

## A: must fix
1. **The BEAN startle uses long upright arm tubes with knob tips.** Frames 0-15, 716-728 (worst at 720).
   - **What I saw:** the upper arms hang to the hip, the elbows are at belly height, and the forearms rise vertically to round fist knobs at
     the shoulders. At 720 it is two vertical blue tubes in front of the chest. These are fists, not open splayed mittens.
   - **Cause:** cast_ea_bean.ts:117 `stR/stL` (wrist B(±0.35, 0.45), pole [±0.3, 1, 0.6]) with full-length UPPER_M 0.26 / FOREARM_M 0.24
     (story.ts:293).
   - **Fix:**
     - Pole the elbows OUT sideways (pole x ±1, y ≈ 0) so the elbows sit at chest height.
     - Shorten the startle arm (clamp IK at forearm ≈ 0.75 × upper).
     - Use the flat open-palm mitten (`mitten(..., k=1)`) splayed outward.
     - Frame 0 must stay identical to 728.
2. **Something like a lone upright digit pokes up in the CHECK.** Frame 40 (check 28-50).
   - **What I saw:** at scale 1, a small tan bump pokes UP above the round fist, between BEAN's screen-right ear and the reflection's ear. It
     reads as a raised thumb or finger.
   - **Cause:** cast_ea_bean.ts:118 `ckL` (mitten angle -0.22, nearly upright, pole [0.9, 1, 0.2]) blended at :120. The mitten paddle shows
     end-on behind the cuff.
   - **Fix:**
     - Turn the mitten to lie flat, cupped BESIDE the ear (angle ≈ ±1.2, palm facing the ear).
     - Lower the target to ear-centre height so no paddle tip rises above the fist.
     - Re-check 26-52 frame by frame.
3. **Grandpa has long sleeve tubes with knob hands at belly height through all of shot 3.** Frames 405-560, 640-690.
   - **What I saw:** both cardigan arms run down in long U-tubes to round tan knob hands on the chair arms, level with his cardigan pockets
     (lower belly). It reads clearly at 450-495 (C3ear close-up) and through the whole meme.
   - **Cause:**
     - REST `top()` in cast_ea_bean.ts:168-169 targets CHAIR_ARM_Y + 0.035 = 0.895 (story.ts:370).
     - The chair arm tops render at his belly on the card, and the arms are full length.
   - **Fix:**
     - Raise the REST palms to GP_CHEST_Y + 0.08 (at least the breast-pocket line), with the elbows out.
     - Shorten grandpa's forearm.
     - Or raise the rocker's arm tops (sets/props) so they truly sit at his chest, and use flat open mittens, not balls.
4. **The poof is a column, does not cover the sign, and goes hollow and grey.** Frames 687-692.
   - **What I saw:**
     - The cloud is a "?" shape: a round top plus a 3-lobe column down the pole to the fist.
     - At 688 the FOLLOW board pokes out under the cloud ("LLOW" visible).
     - At 690 the internal lobe rings show through.
     - At 692 only grey unfilled rings remain over the sky (dark, not filled).
   - **Cause:** fx.ts:136-139 (the three `gw` pole lobes), :141 (`al` fades the fill together with the rim while the sign is still at
     (1-poof) scale), :146-147 (a stroke per lobe, then fill).
   - **Fix:**
     - Use ONE round cloud: 5-6 lobes clustered round the board centre with radius about 0.45 m, covering the board + pole + fist.
     - Fill first, stroke the union outline only (or stroke, then fill all, then no inner strokes).
     - Keep alpha 1 until the sign is gone (sign = 0 by u = 0.6), then shrink and fade the whole cloud as one sprite. No ring-only frames.
5. **The FOLLOW board crosses grandpa's face while it grows.** Frames 636-638.
   - **What I saw:** at 636 the small board sits over his screen-left ear and the edge of his glasses. At 638 the board covers his tuft and
     forehead.
   - **Cause:** the sign scales about the fist (followAt.sign story.ts:601, cast `signAt`), but the board path passes through the head.
   - **Fix:** grow the board up and out on the screen-LEFT side of his head (an offset arc, x < head − 0.25 m) until it clears, or keep the
     board above the head before it reaches 0.6 scale.
6. **The LONGER tape sits across BEAN's belly / hips, not at his ear.** Frames 24-58.
   - **What I saw:** the tab with its round knob dot sits at his hip, and the strip covers his torso and both hands. It also breaks "held
     items / knob shapes never at belly height" and the brief's "tab at the ear".
   - **Cause:** story.ts:388 `TAPE_SCR = [0.58, 0.645, 0.062]` (ov_labels.tsx:90-92). BEAN's ear is at y ≈ 0.50.
   - **Fix:** set TAPE_SCR y ≈ 0.50-0.52 with the tab on his screen-right ear (x ≈ 0.37), running right below the reflection's chin. Shorten
     the strip (cap 0.06), or tilt it −8° downward to clear the reflection's face.

## B: should fix
1. **The loupe sits over the doctor's crotch and shrinks into his hip.** Frames 338-388.
   - **What I saw:** the round magnifier and its handle stub cover the lower coat. At 386-387 it scales down to a tiny dot on his hip.
   - **Cause:** story.ts:393 `LOUPE_SCR = [0.5, 0.76, 0.24]`, and ov_loupe.tsx:47 scales about its own centre.
   - **Fix:** move it to about [0.72, 0.52] beside the ruler (between the doctor and the patient, at chest/head height), or pop it out with
     a fade instead of a shrink.
2. **Captions sit on the loupe rim.** Frames 338-388 ("a", "fifth", "millimeter", "year."). Fix: with the B1 move, this clears. Otherwise
   lift the captions or hide them while `loupeAt.on`.
3. **THE MEME does not read at phone size.** Frames 505-570.
   - **What I saw:** in C3meme grandpa's head is about 12 % of the frame. The ear flap is a barely visible wobble, and the LIFT on "ears" 532
     is invisible (head y unchanged 520-544).
   - **Cause:** `LIFT_M = 0.025` (story.ts:373), flap 0.32 rad (cast_ea_bean.ts:140), wide C3meme (story.ts:747).
   - **Fix:**
     - Push C3meme in for 512-570 (head about 22 %) and pull back before 571.
     - Or raise LIFT_M to about 0.07 with a squash, and the flap amplitude to 0.5 rad with bigger ears.
4. **The doctor's measuring doesn't read.** Frames 258-388.
   - **What I saw:** the ruler is a tiny yellow stick (about 3 %) held at the doctor's OWN shoulder. It never reaches a patient's ear, and in
     C2queue the doctor is small at the frame edge (cut at 282).
   - **Cause:** cast_ea_doc.ts RULER pose / `rulerTipAt` versus `measureEarPt`, and C2queue story.ts:736.
   - **Fix:** put the ruler tip ON the front patient's ear (MEASURE_EAR), scale the ruler up about 1.5×, and frame the doctor whole
     (C2queue x −0.2).
5. **Faces are cropped at the frame edges.**
   - The reflection, half off the right edge in C1cake: 143-206.
   - The orange patient, half off the right in C2lamp: 222-255.
   - The doctor's side cut at 282.

   Fix: re-aim C1cake / C2lamp about 0.1 m left, or move those characters fully in or fully out.
6. **The photo row "ears bigger in each" is unreadable.** Frames 62-88. The photos are about 4 % of the frame and the pings are invisible
   at 0.4. Fix: push C1photos closer (photos at least 9 % tall), or enlarge PHOTO frames.
7. **A thin post / bracket sliver sits at the left edge and beside the ear ruler.** Frames 460-560.
   - **What I saw:** a dark vertical line with a tan bracket at the left edge (460-495), a pale post plus bracket at the left edge in C3meme,
     and a "[" fragment just left of the ear ruler (460-495).
   - **Fix:** trim or extend these set and body pieces fully into frame, or out of frame.

## C: polish
1. **The "Seriously" brow (108)** reads as a two-brow frown, not ONE raised brow. Raise one brow more (browUp) and flatten the other.
2. **BEAN smiles on "Every" (143)**, but the brief says alarmed. Start the alarm mood at 140.
3. **The candle count and the "+1" chips are tiny (143-196).** At phone size the count isn't readable. Make the chips about 5 % and push
   C1cake a little closer to the cake.
4. **The caption still shows "huge." on "Gravity" 571.** "Gravity" flashes late. Check the caption timing at 569-572.
5. **The grandpa cup (590-606)** has the screen-left sleeve lying across his lower chest. It's acceptable, but raise the catch about 0.05 m
   so the arms read at chest height.
