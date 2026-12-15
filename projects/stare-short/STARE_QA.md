# STARE QA: "Someone Staring" (StareShort), frames 0-731: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp StareShort (src/videos/stare, main entry) with the hook
text, captions and watermark ON.

What I checked:
- **117 stills at scale 0.4**: every 8 frames 0-728, plus every key word (24, 39, 66, 70, 74, 115, 189, 271, 364, 382, 465, 525, 531,
  541, 552, 586, 588, 601, 614, 623, 643, 698, 718) and the cut and loop pairs 95/96, 305/306, 524/525, 569/570 and 731/0.
- **63 stills at scale 1**, zoom-cropped:
  - BEAN: the mug hold and the zap 0-72; the spin 570-588; the stare-down 596-623; FOLLOW 636-650; the POOF and the mug back 690-710;
    the loop 731.
  - The guard: shrug, slam and gasp 248-305; the panic slams 530-569; the cameo 606-643.
  - The scientist: 306-382.
  - The testers: 411-510.
  - The far stranger: 189.
- I also read cast_st_kit.ts sleeveArm (the cuff) and cast_st_chars.ts drawCameo (the "NEVER MISS / A STARE" sign).

The stills are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the render).
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 4 A, 13 B, 8 C.**

## Passes
- **No obscene hand pose found.** I found no lone upright finger in any frame or in-between I checked at scale 1:
  - BEAN's mug grip (both hands wrapped around it) and his FOLLOW fist are both safe.
  - The guard's shrug palms, flat slams, gasp hands and cameo salute are all safe.
  - The scientist's present hand is open, and her clipboard grip is a fist.
  - The testers' cheers are open 5-finger hands.
- **No tongue, no nose-picking, no worm or tube fx.** The tingle is zigzag ticks, the zap is one jagged spark and the puffs are round.
- **The eyes are cute throughout.** The far stranger's eyes are hidden by round sunglasses, and the poster face has big friendly eyes.
  The statue's blank pale discs are fine (see C5).
- **BEAN's mug stays at his chest** in every frame checked (0-96, 570-640, 698-731). The table hides his lap.
- **Spelling matches fx.ts:** SOMEONE IS / STARING AT / YOU, AWAY, ?, AT ME! (the dial plate and the lab bar), WRONG, NEVER MISS /
  A STARE, FOLLOW and the captions. There are no brands or UI chrome.
- **The hook:**
  - It is fully on at frame 0, three lines, with "YOU" in yellow, and is gone by 75.
  - BEAN's face is below it.
  - The hair spikes at 66-72 come within about 1% of "YOU" but never overlap it (see C1).
- **"NEVER MISS / A STARE" exists.** It is drawn in cast_st_chars.ts drawCameo. It is up and settled 612-636 with a pole and a
  saluting guard.
- **The statue reads as a statue**, not a plain teal block: a verdigris bust with a face, a collar and a pigeon on its head, on a
  plinth.
- **The hard cuts 95/96, 305/306, 524/525 and 569/570 are clean.** There are no black frames and no 1-frame pops.
- **The loop 731 -> 0 is seamless.** The camera, the head position, the slid eyes, the knotted brows, the sweat drop, the tingle and the
  mug all match. Only the hook overlay differs, which is expected.
- **The watermark corner is clear** on every still frame.
- **Key labels are at least 6% of the frame height:** "?" 115, "AT ME!" 271, the lab "AT ME!" 465 and FOLLOW 646+.

## A: must fix

**A1. 0-96 and 698-731, including FRAME 0 and the loop (BEAN's arms): two long flat coral BARS cross in an "X" over his chest, from the
hands down-out toward his hips. There are no visible forearms.**
- *What:*
  - The big upper-arm shapes hang at his sides, and the hands float at the mug.
  - The only link between them is a thin red strip with an ink rim. It runs from each hand diagonally down and out, about 2x the hand
    length.
  - At 0.4 it reads as two sticks crossing his body toward his lap: a glitch on the scroll-stopper frame, and "stick near hips"
    territory.
  - The same bar shows at the wrists at 640 and 702.
- *Files:* cast_st_kit.ts sleeveArm, the cuff block (lines 54-60: cuffE = W, c0 = 84% along E->W) (c); cast_st_bean.ts, the arm layer
  order vs the torso and the upper-arm shapes (c).
- *Fix:*
  - Make the forearm sleeve stroke (S->E->W) visible IN FRONT of the torso up to the wrist, so the cuff sits on a sleeve rather than
    alone.
  - Clamp the cuff band to a short length (at most 0.6 x cw) right at the hand, never along a long E->W.
  - If E is placed far outside the upper-arm shape, re-solve the IK so the elbow sits at the end of the upper-arm shape (elbows on the
    table edge).
  - Re-check 0, 40, 66, 95, 640, 702, 718 and 731 at scale 1.

**A2. 541 (C4alarm, THE PIGEON panic slam): the pigeon is not visible.**
- *What:*
  - SHAPE_C pigeon is at (-1.1, 1.45, -4.7), which is through the LEFT eye window. C4alarm crops the left window off the frame
    edge: only a sliver of its rim is visible at the left.
  - The right window still shows the coat rack at 541.
  - The guard slams at nothing, so the 2nd of the 3 shape gags fails.
- *Files:* story.ts CAMS C4alarm (lead); body.ts / props.ts SHAPE_C or the pigeon slide (b / c pigeonAt 4).
- *Fix (either):*
  - Pull C4alarm back or shift it left so BOTH eye windows are whole. The brief's key read already requires "the beacon + the dial +
    both windows + the guard".
  - Or move the pigeon's ledge into the RIGHT window and make sure the coat has slid out by 538-540.
  - Re-check 536, 541 and 548.

**A3. 643 ("Follow"): the FOLLOW sign is not up on its word.**
- *What:*
  - At 643 BEAN's left fist is empty, and only the sinking guard's shrinking "NEVER MISS" board is visible.
  - At 646 FOLLOW is already full size, so it snaps in about 3 frames: a near-pop, and late.
- *Files:* story.ts endAt.sign timing (lead); cast_st_bean.ts sign k (c).
- *Fix:*
  - Grow the sign over at least 6 frames (636-642) and settle it by 642 (settleAt), so it is fully readable and still ON 643.
  - Start the guard's sink earlier (630-640) so the two signs don't overlap.

**A4. 610-616 ("miss" 614): the "NEVER MISS / A STARE" board is CUT by the right frame edge on its key word.**
- *What:*
  - At 610 the top line is clipped. At 614 and 616 the "S" of MISS and the board's right rim are past the edge.
  - It is whole only from about 620.
- *Files:* cast_st_chars.ts boardC (the 0.5 x UM screen-right offset) (c); story.ts C5meme framing (lead).
- *Fix:*
  - Put the board directly above the guard's cap (offset x 0.1-0.2 UM, not 0.5), or reframe C5meme about 4% to the right so the board
    clears the edge by 3% or more from 610.
  - Re-check 610, 614 and 623.

## B: should fix

**B1. 525 (THE TURN): the room is already blue-dark ON the cut, while the beacon is still a folded, unlit dark dome.**
- *What:* the red light only comes on at 528, and the plate under the dial is an empty black box at 525. So on 525 the effect comes
  before its cause.
- *Files:* world.ts / looks.ts LOOK_RAMPS hq -> alarm 525-533 (lead / a); body.ts beaconAt (b).
- *Fix:* start 525 in "hq" warm with the beacon already flipping up and glowing (lit by 525-526), then ramp to alarm 526-533.

**B2. 531-569: a floating dark navy DISC to the right of the guard's head (536, 541, 548), apparently the unlit desk-lamp shade or a
"dark disc".**
- *What:* it reads as a hole in the wall beside his face.
- *Files:* props.ts the desk lamp / lightfx_place.ts BrainFx practicals under the alarm look (b / a).
- *Fix:* keep the lamp shade lit green-ish (with an ink rim) in the alarm look, or move it out of the guard's head zone.

**B3. 150-205 (C2view): the guard is absent, and there is no glint ON "looking" 189.**
- *What:*
  - The key read asks for "the guard's head whole at the edge".
  - At 189 the sunglasses show no visible sparkle or ting at 0.4 or at scale 1.
- *Files:* story.ts CAMS C2view (lead); fx.ts glint (c).
- *Fix:*
  - Widen or offset C2view to include the guard's peering head at the lower right.
  - Make the glint a 4-point sparkle at least 3% of the frame height on the lens, popping 186-189 and holding to 195.

**B4. 356-386 (C3cards): the "blurrier eyes" gag barely reads.**
- *What:*
  - Cards 2 and 3 show nearly normal eyes with a faint purple halo.
  - The scientist's head covers the left third of every card face (the card's left eye sits next to her glasses).
- *Files:* body.ts / body_start.ts the card face textures (b); story.ts SCI_L or C3cards (lead).
- *Fix:*
  - Make the blur step obvious: card 2 = soft blobs at 2x the eye size; card 3 = big fuzzy round smudges with no pupils (still cute).
  - Move the scientist 0.25 m screen-left, or the easel right, so the card face is fully clear of her head.

**B5. 411-465 (the tester SLAMS): the palms never land on the red buttons.**
- *What:*
  - Each slam is a dark scribble fan of hands at the tester's chest, 0.1-0.15 m above and behind the cap.
  - At 465 ("ALL THREE ON me.") all three still read as "arms folded", not as slamming.
- *Files:* cast_st_chars.ts tester arms vs body.ts testerButtonAt(i) (c / b).
- *Fix:* IK the slam hand ONTO testerButtonAt(i) (a flat palm on the cap, the cap squashed) on each BUTTON_F frame, with a short
  anticipation lift. Keep the speed ticks off the faces.

**B6. 570-640 (THE MEME): the reveal and the "STARE-DOWN" don't read as a meme.**
- *What:*
  - The statue is in frame from 570, before the spin.
  - BEAN doesn't spin. He swivels his head (575-588), stays in his chair at screen-right and squints sideways.
  - There is no lean-in, no nose-to-nose, and no cocked brow sky-high.
  - The statue faces the lens, not BEAN. At phone size it reads as "BEAN side-eyes a bust in the background".
- *Files:* cast_st_bean.ts memeAt spin / lean (c); story.ts C5meme (lead); body.ts STATUE_YAW (b).
- *Fix:*
  - Keep the statue OUT of frame (or hidden by BEAN) until 586, then a real spin (the torso turns too, speed ticks).
  - Make the stare-down a 2-shot profile: BEAN leaning in close to the statue's face, the statue yawed toward him, both faces whole.
  - A slight camera push 590-600 on a still camera before "wrong" 601.

**B7. 600-640: the "WRONG" stamp lettering is about 4% of the frame height.**
- *What:* the stamp box is about 7%, but the letters are only about 4%.
- *Files:* body.ts STAMP size / body_start.ts stamp texture (b).
- *Fix:* enlarge the stamp (or fill the box tighter) so the letters are at least 6%.

**B8. 612-636: the "NEVER MISS / A STARE" letters are about 2.5% of the frame height.**
- *What:* the board is about 9% tall, but the text is small and two-line, and hard to read at phone size.
- *Files:* cast_st_chars.ts BOARD_W/H, CAMEO_SC (c).
- *Fix:*
  - Scale the board 1.6-1.8x (letters at least 5-6%), anchored above the guard and inside the frame (see A4).
  - Or the camera pushes before 612.

**B9. 570-694 (C5meme): there is no SUN DISC in frame.**
- *What:* the sky beside the statue is a flat salmon-pink slot.
- *Files:* lightfx.ts / lightfx_place.ts PlazaFx sun halo; sets_plaza.ts sky gap (a).
- *Fix:* place the low sun disc (with a soft halo) in the open sky beside the statue's head. Keep it out of the watermark corner and
  off faces.

**B10. 636-642 (the glide into the FOLLOW framing): BEAN's face is CROPPED by the left frame edge.**
- *What:* at 640 his left cheek and ear are off frame.
- *Files:* story.ts CAMS glide 625-648 (lead).
- *Fix:* keep the face whole along the path: lerp the camera's x first, then push.

**B11. 690-698 (THE POOF): the poof puffs and the shrinking FOLLOW board pass over BEAN's face.**
- *What:* at 694 a puff covers his right eye, and the board sits at eye level.
- *Files:* fx.ts poof position; cast_st_bean.ts sign shrink pivot (c).
- *Fix:*
  - Shrink the sign about its BOARD centre (screen-right, above the head), not toward the fist.
  - Anchor the puffs on the board, at least 0.1 frame width from his face.

**B12. 643-690 (FOLLOW grip): the left fist holding the pole sits at LOWER-chest / table-edge height.**
- *What:*
  - The fist is level with the mug, just above the table. The pole's butt pokes about 0.03 m below the fist.
  - It is not in front of his belly, so it is not an A, but it is below the "chest height" rule, and a long stick rises from it.
- *Files:* cast_st_bean.ts FOLLOW arm IK (c).
- *Fix:*
  - Raise the fist to shoulder height (elbow bent, out at his side).
  - Cut the pole flush at the bottom of the fist (no butt below the hand).

**B13. 96-306 (C2dial / C2snap):**
- *What:*
  - The LEFT eye window is cropped off the left frame edge.
  - The plate under the dial is an empty BLACK box from 96 to 264, which reads as a dead screen.
- *Files:* story.ts CAMS (lead); body.ts dial plate (b).
- *Fix:*
  - Frame both windows. The brief's key read asks for "the dial + both eye windows".
  - Give the plate an unlit "AT ME!" (dim red letters on dark) so 271 lights up something already visible.

## C: nice to have

**C1. 66-72:** BEAN's zap hair spikes come within about 1% of the frame height of "YOU". Shorten the spikes about 15%, or lower the
head about 1%, to give clear air.

**C2. 578-586 (the spin):** a tan wedge (the "ghost head" smear) floats behind BEAN's head and reads as a stray skin-coloured shape. Use
2-3 blunt speed ticks only (cast_st_bean.ts ghosts).

**C3. 80-95:** the camera moves (BEAN shifts right and bigger) AFTER "now" 74, right into the cut. Land the C1zap push by 60 as planned,
or hold the camera still 74-96 (story.ts CAMS).

**C4. 356 and 374 (the card flips):** the scientist's flipping hand sits at the card's lower-left, not on cardsBodyAt.topEdge. Also,
the flipping page is a big grey slab above the easel at 376. Put her hand on the top edge and make the page curl (body.ts / cast).

**C5. 570-640:** the statue's blank discs are pale and slightly vacant. Add a soft highlight or a gentle lid line so it reads as a
cute garden statue (body.ts statue).

**C6. 525-569 (C4alarm):** the top 20% of the frame is an empty flat navy ceiling, with an unexplained diagonal brown rod entering
from the top-right corner. Tilt the camera down or reframe, and remove or justify the rod (sets_brain.ts / props.ts).

**C7. 144 (the glide into C2view):** the brass window rim sweeps through the watermark corner for a few frames. Bias the glide path
right (story.ts CAMS).

**C8. 0 (scroll-stopper):** frame 0 reads: big BEAN, eyes slid, tingle, sweat and a bold hook. But the background is a flat pinkish
wall with no plaza context and no hint of "someone". A tiny blurred figure or the café awning visible behind him would sell the place.
