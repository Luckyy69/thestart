# UPSIDE QA: "Upside Down" (UpsideShort), frames 0-679: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp UpsideShort (main entry, src/videos/upside) from one bundle,
with the hook, captions and watermark ON.

What I checked:
- **148 stills at scale 0.4**:
  - every 10th frame 0-670, plus 677 and 678 (vs 0);
  - every key-word frame (30, 40, 55, 88, 110, 123, 147, 153, 167, 182, 194, 249, 294, 324, 353, 370, 380, 392, 410, 417, 547, 554, 586);
  - every cut ±2 (78-82, 247-251, 584-588);
  - every 4th frame through THE ROLL (336-400) and THE ROLL BACK (648-676);
  - the brief's check list.
- **12 stills at scale 1**, zoom-cropped: 0, 30, 160, 182, 249, 316, 360, 392, 440, 587, 640 and 656.
- I measured the luma at the seams.

The stills and my bundle (/home/user/remotion-tmp/udqa) are deleted.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 0 A, 10 B, 5 C.**

## Passes
- **THE LOOP 678 -> 0 is seamless.** The mean luma difference below the hook is 0.84/255, about the same as 677->678 (0.77). The camera,
  roll, pose, "?" puff and sun all match. The hook text is fully on at frame 0 and gone by 74.
- **The cuts are clean.**
  - 80 sits under a full warm-cream lens cover 78-82 (luma 235-239, never black). Each step there is ≤ 3.5/255.
  - 249 and 586 are clean hard cuts.
- **No safety hit found.**
  - BEAN's hands:
    - Shot 1: open palms out to the sides at elbow height, never in front of the hips.
    - Shot 4: fists at the chest.
  - Brainy is a round chubby pink bean (no capsule). His FLIP SLAP is a flat palm on the dome (182), and the ta-da is open palms.
  - The scientist:
    - lapels at the chest;
    - goggles on with the hands at the SIDES of the head (324); the goggles have no tubes;
    - the cup rises from below, so his eyes stay clear (556-566);
    - the newspaper stays below his chin;
    - he is upright through both rolls, and his hat and clothes stay on.
  - Open mouths (182, 324, 380) are dark plum with no tongue. The eyes are cute throughout. There is no pipe and no alcohol.
- **Labels and spelling are correct:** LENS, FLIP, DAY 1..8 and FOLLOW, each ≥ 6 % and settled on its word (88, 182, 417, 590+).
- **These reads work:**
  - The screen picture spins and is settled upside-down on 123, then upright on 194.
  - THE ROLL 341-372 turns the room round the upright scientist on a held camera, settled by 372.
  - The sun disc is in frame at 0 (low, below BEAN) and in C4follow (top-right, clear of the board and face).

## B: should fix

**B1. 587-588: a bare white pole stands up out of BEAN's fist with no board (a stick at chest height).**
- *What:*
  - At 587 (scale 1) a long white rounded rod rises from the fist beside his face.
  - At 588 a tiny board sits on top of it.
  - This repeats the babymem A1 lesson.
- *Cause:* cast_ud_bean.ts:42 `followBoardK` (the pole grows first over k 0..0.3), with story.ts:639 (`sign` 586->590).
- *Fix:* Scale the WHOLE sign + pole together from the fist (pole length and board scale from the same k), or pop the board at full pole
  length on the frame the pole first shows. Re-check 586-589 at scale 1.

**B2. 638-643 (and the puff pop 58-62): THE POOF circles read HOLLOW.**
- *What:* At 640 they are ink rings with the FOLLOW board and sky showing through. The brief requires filled puffs.
- *Cause:* glyph.ts:189 `g.globalAlpha = 0.92 * (1 - k)` fades the white fill linearly, so it is only about 0.46 opaque at mid-poof.
- *Fix:*
  - Keep the fill opaque to k 0.6 (`alpha = 1 - smooth((k - .6) / .4)`), and fade the stroke with it.
  - Make the puffs bigger and overlapping, so they COVER the shrinking board (fx.ts:64).

**B3. 652-660: BEAN's turf tuft clips through the rolling lawn.**
- *What:* At 656 the tuft is half-buried. A flat bright slab of its top shows, cut by the lawn plane, under his sneakers.
- *Cause:*
  - The tuft is upright (props.ts:42-54, uprightMatrix) while the PARK rolls.
  - Its buried body (TUFT_TOP - 0.17) swings out through the ground.
- *Fix:*
  - Scale or fade the tuft in from 0 over about 656-668: it is not visible in C4follow anyway.
  - Or lift BEAN + tuft a few cm during 648-672 so the lawn passes beneath.

**B4. 356-362: the room's chandelier sweeps across the upright "DAY 1" calendar pad.**
- *What:* At 360 brass arms and shades are drawn over and intersecting the "DAY" card.
- *Cause:*
  - CHANDELIER_C (-.85, 2.45, -1.7) and CAL_C (1.28, 1.42, -1.72) are at the same depth.
  - The calendar is counter-rotated (uprightMatrix) while the chandelier rolls, so they cross in screen space and interpenetrate.
- *Fix:* Move the calendar easel forward (z about -1.2) or the chandelier back (z about -2.3), so the calendar always draws in front.

**B5. 350-362: the watermark corner is cluttered during THE ROLL.**
- *What:* The bookshelf tops and the GLOBE (356, 360) sweep under the BEAN STORIES badge. At 540 (the push-in) the rug edge sits under it.
- *Cause:* props.ts:142-143 (the globe, never tested against `inWatermarkStudy`); the shelf placement in sets_study.
- *Fix:*
  - Test the globe, orrery and shelf tops with `inWatermarkStudy(…, holdRoll)` over 341-372 and drop or move them.
  - Or move the desk-top globe off the sweep path.

**B6. 160-248 (C2desk): the screen frame and its upside-down tree sit under the watermark.**
- *What:* Very visible during the spin back 182-192 (186: the tree canopy is right behind the badge).
- *Cause:* C2desk story.ts:790. The look (1.0, .75, -2.6) puts the screen's top-left corner into x < 560 px, y 170-320 px.
- *Fix:* Shift C2desk about 0.25 m screen-right / look a touch lower, or crop the screen top-left with the curtain (sets_eye).

**B7. 147-153 "your brain": the wave happens mid-glide.**
- *What:* The camera travels C2screen -> C2desk 142-160, so "brain" (153) is not on a still camera. This breaks rule 2.
- *Cause:* story.ts:805 (`C2screen(142, 32), C2desk(160)`).
- *Fix:* Glide 124-142, right after "picture" 123, so C2desk is still from 142. Or delay the wave to 158-170 and the glide to 136-154.

**B8. 392 BONK lands during the glide.**
- *What:* The camera moves C3study -> C3wobble 380-398, so the bonk and its kick are on a moving camera (the brief's known weak point).
- *Cause:* story.ts:806 `C3study(380,131), C3wobble(398)`.
- *Fix:* Run the glide 374-390 (still from 390), or hold C3study to 400 and move the bonk to about 404. Same for KICKS [392].

**B9. 249 "Now": the cause is weak in the cut frame.**
- *What:*
  - At 249 (scale 1) the chandelier's frosted shades are plain white, with no flame or bloom. The lamp only reads lit from 250-251.
  - The fixture is small and half cut by the left frame edge in C3study.
- *Cause:*
  - lampAt story.ts:559 `[[248,.15],[251,1.25]]` gives about 0.43 on 249.
  - The bloom threshold means nothing glows yet.
  - C3study (story.ts:795) puts the chandelier at x ≈ 0-0.2.
- *Fix:*
  - Key flare to 1 ON 249 (`[[248,.15],[249,1],[251,1.25]]`), with a visible flame and bloom sprite on 249.
  - Pan C3study about 0.3 m left or widen it, so the whole chandelier is in frame.

**B10. 546-586 THE MEME: the upside-down room barely reads, and the hat-stand pole slices the frame beside his body.**
- *What:*
  - At waist-up, the background is wood panels plus the rug strip at the top. Nothing obviously hangs.
  - The book gag (566-572) is a tiny red sliver at the top-right edge.
  - The hat stand's tall dark pole runs the full height of the frame just left of his elbow and hip (a stick shape at hip height, though
    unheld).
- *Cause:* C3meme story.ts:802 at x -0.3 frames HATSTAND_C (-.85, 0, -.45) right behind him; BOOK_GAG_C story.ts:414.
- *Fix:*
  - Move C3meme about 0.4 m screen-right (x +0.1) so the pole leaves the frame.
  - Frame the upside-down chandelier or window above his head as the hero cue.
  - Make the book bigger, nearer frame centre, and falling UP.

## C: polish
- **C1. 0-74: "YOUR EYES SEE" spans x 18-1061 of 1080 (a 1.7 % margin).** It risks clipping by the UI. Cap HOOK_SIZE so line 1 keeps at
  least 4 % margins (story HOOK_SIZE / HookText fit).
- **C2. 52-55: the first caption is "down." (under the hook's DOWN), and "Seriously." only appears at 56.**
  - Extend CAP_OFF to [0, 54] (story.ts:133).
  - Or trim the hang so "Seriously." shows ON 55.
- **C3. 90-108 THE TURN passes a blank velvet wall (100) and a half-cropped "ENS" plate (95).**
  - Bias C2turn's look (story.ts:784) toward the curtains and screen, so the turn reads as discovering the screen.
- **C4. 158-162: Brainy's screen-left hand is a small pink pinch beside his cheek at the wave-to-sneak hand-off (ambiguous at phone
  size).**
  - Blend wave -> sneak through an open palm (cast_ud_chars.ts:269-273), and keep the hand clear of the face.
- **C5. 0-64: the flipped park reads mostly as "green wall above, pink sky below".**
  - Add one unmistakable inverted cue in C1hook: a cloud under BEAN, or the tree trunk clearly hanging with its roots up (sets_park, props).

## FIXED (fixer, sandbox src/sandboxes/ud_qa/videos/upside; tsc clean; verified in stills)
- **B1** cast_ud_bean.ts `followPop`/`drawFollow` (+ cast.ts signAt): the WHOLE sign (full pole + board) scales up together about the fist 586-590; no bare pole frame (587/588 checked at scale 1: a small complete sign, board above-left of the head, never over the face).
- **B2** glyph.ts drawPoof: overlapping fully-opaque puffs drawn rims-first then fills (one solid cloud), shrinking away instead of fading; fx.ts sign poof card widened (1.3 x 0.87) so the cloud covers the board by 638; board hidden once sc < 0.2 (no leftover sliver at 643). The "?" pop (58-62) is filled too.
- **B3** props.ts: the tuft shrinks about its top 651-656 and sprouts back 660-668 (no lawn clipping at 656; full by 668, loop seam unchanged: 0 vs 678 diff 0.82/255).
- **B4** story.ts CAL_EASEL_C/CAL_C moved forward to z -1.28/-1.25 (x 1.2): the calendar is in front of the chandelier's sweep (360 clean); DAY 1/DAY 8 still whole in C3study/C3wobble/C3adapt.
- **B5** props.ts: desk globe + orrery dropped where inWatermarkStudy (incl. THE ROLL) would put them under the badge. Bookshelf bays still sweep the corner for a few roll frames (accepted as wall sweep).
- **B6** story.ts C2desk: pos z 2.3, look y 1.2: the screen's top edge sits below the badge (only plain pelmet velvet there; gold edges auto-dropped). FLIP plate still >= 6 %, clear of captions.
- **B7** CAMS 2: glide C2screen(124) -> C2desk(142): "brain" 153 on a still camera.
- **B8** CAMS 3: glide C3study(374) -> C3wobble(390): the bonk 392 (+ its kick) on a still camera.
- **B9** lampAt flare keyed 1.15 ON 249; lightfx lit full ON 249 with a 249-255 flash boost (core/halo/bloom, ceiling + floor pools); bigger flames, warmer brighter shades. The whole chandelier is in frame in C3study.
- **B10** C3meme x -0.3 -> +0.1: the hat-stand pole is at the far left edge, clear of his silhouette; the upside-down framed landscape (sky at the bottom) is the hero cue right of him, with the upside-down window at left and the rug on top. The book gag is now off-frame (harmless).
- **C1** Upside.tsx HookText maxW 0.82: about 6 % side margins on frame 0, including the settle scale. **C2** CAP_OFF [0, 56]: no stray "down." caption; "Seriously." shows from 56.
- Not done: C3, C4, C5.
