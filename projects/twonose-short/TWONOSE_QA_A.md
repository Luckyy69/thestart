# TWONOSE QA-A: frames 0-560 (reviewer A, report only)

I rendered stills at scale 0.4 from the main source (TwoNoseShort). Samples were taken about every 8 frames, plus 1-2 frame steps at 0, 45-62, 68-72, 80-146,
155-175, 205-284, 290-352, 358-366, 388-395, 420-426, 437-445 and 520-560.
Frame numbers are global. Severity: **A** must fix (gag reads wrong, a broken limb or a rule break), **B** should fix, **C** polish. Ranked by severity.

Clean: the watermark corner stays clear in every sample. The hard cuts at 70 and 423 are clean. The stopwatch makes one even lap (284-354). There are no black
frames, no near-plane clipping and no camera inside geometry. The ink and skin match on both arms. BEAN is 58 % of the frame height at frame 0, centred, and his jazz hands are well inside the edges.

---

## A

**1. 290-423 (also 210-276): THE RUB reads as a raised MIDDLE FINGER / nose-picking at phone size.**
- **Problem:** In the chest-up shot (C2try, 290-423) the crossed pair is vertical and back to the lens, rising from a fist in front of his mouth, and it collapses into ONE
upright finger: this is the "flipping the bird" silhouette (crop of 320). In the insert (210-276) both fingertips sit on the nose's UNDERSIDE over the
nostrils, which reads as nose-picking. They do not straddle the tip.
- **Cause:** cast.ts `rubArm` (92-99), `Nc = NOSE0 + 2.2*rub` pushes the contact point down; cast_tn_hand.ts `crossPose` keeps the fingers parallel
and vertical.
- **Fix:**
  - Bring the hand in diagonally from screen-left, with the fingers angled about 45-70 deg (not vertical).
  - Fan the crossed tips so the X and BOTH nails read.
  - Land the gap on the front/top of the nose ball (the highlight side), not on the nostrils.
  - In C2try, scale the hand up about 1.3x or keep a soft highlight on the X so the cross reads at 290+.

**2. 72-160: the cross-insert forearm is a thin, sleeveless skin stick under a giant hand.**
- **Problem:** The hand card fills about 50 % of the width, but the forearm drawn from it is about 1/4 of the palm width and runs off the bottom diagonally. It has no
striped cuff (the brief requires the cuff at the frame bottom). It reads as a puppet hand on a stick: a limb that "shrinks".
- **Cause:** The tn_hand is drawn with the depth/zoom scale (fx_cam `zoomCard` / `windowed`), but cast_rl_limb draws the forearm width in flat card
units, with no perspective scale, so near the lens the arm stays thin. See cast.ts `crossArm` (100-104).
- **Fix:** Scale limb width by the per-joint depth (J.zOf) in rlArm, or draw a full-width wrist plus the striped sleeve cuff at the insert's frame bottom.

**3. 278-292: the CROSS + RUB slate and the stopwatch pop in OVER HIS FACE.**
- **Problem:** At 280 the slate sits on his hair. At 284 it covers his forehead and brows just above his shut eyes, and the stopwatch sits on his
screen-right eye and cheek. This breaks "slates never over faces".
- **Cause:** PROMPT/TIMER start at 278/280 (story.ts, ov_prompt.tsx, ov_timer.tsx) in fixed screen space while the camera is still gliding C2rub -> C2try (276-294),
with the face still huge.
- **Fix:** Start both at >= 294, after the glide lands. Or delay the slate to 292 with a fast pop and hold the timer until 294.

**4. Frame 0 (0-44): the HOOK's "two noses" is tiny and fused.**
- **Problem:** The clown ball overlaps and hides about half of his own nose. The pair is about 3 % of the frame height, so at phone size it reads as ONE red
blob. The black elastic crosses the cheeks like cat whiskers. The grin is medium, not "huge proud".
- **Cause:** `PAIR_OWN` / `PAIR_CLOWN` (cast.ts / story.ts) are too close, `CLOWN_RU` is small, and the elastic is drawn over the face.
- **Fix:**
  - Put the two noses side by side with a visible gap (or barely touching), and make the clown ball about 1.3-1.5x bigger.
  - Run the elastic thinner and behind the ears from the clown ball only.
  - Use a bigger grin.
  - Optionally tighten C1hook so BEAN is at 63-65 % of the frame height.

## B

**5. 47-69: THE POINT does not point at the viewer.**
- **Problem:** The index is extended but points up and to screen-right across his own chest/shoulder ("this guy"), held to the cut. It never reads as "you, try it".
- **Cause:** cast.ts 149-155: wrist `Wp` z 0.36 UM, `handP("point")` with `pt: 0.5`. The lens-ward foreshortening collapses in the card projection, leaving the
in-plane direction.
- **Fix:** Aim the index at the lens with an obvious foreshortened fingertip and nail disc, the other fingers curled. Or point diagonally down-left toward
the viewer below his chin (top layer).

**6. 360-423: the GHOST NOSE sits on his CHEEK and reads as a striped pink pig snout / bubble gum.**
- **Problem:** It overlaps his left eye after the peek (391-423: fx over the eye).
- **Cause:** fx.ts 143-145 `noseAt(id,t,1)` (the second nose spot is too far right/low), and `dGhost` draws horizontal scanlines (fx.ts 75).
- **Fix:**
  - Place it touching the real nose (beside it, at the same height), below the eye line.
  - Use the same round nose silhouette as his nose, translucent pink inside the dotted "feel" outline, with no scanlines.
  - Keep it clear of the eye that opens at 389.

**7. 82-160 + 207-276: captions on the hand and forearm in both inserts (known risk, confirmed).**
- **Problem:** "Cross", "your", "finger" sit on the forearm stick and palm. "and", "rub", "the", "of", "nose", "gap", "between" and "them." sit on the back of the hand.
- **Cause:** TwoNose.tsx `CAP_Y [70, 423, 0.86]`.
- **Fix:** Split CAP_Y at gaps:
  - 70-149: about 0.22-0.28, the empty sky above the hand, below the watermark band.
  - 188-276: reframe C2rub so the bottom band is clear, or put the caption in the hair band at about 0.06.
  - 275-423: back to 0.86 (the shirt, fine).

**8. 142-160: the glide out of the cross insert looks broken.**
- **Problem:** The hand stays at insert scale to 146, then shrinks by about 3x by 155 while a huge half head slides in from screen-right (150). The red sleeve
floats horizontally at the frame bottom, detached from the cropped torso.
- **Cause:** The zoomCard/window zoom ramp does not follow the camera distance during C2cross -> C2med.
- **Fix:** Tie the window zoom to the camera distance each frame, or frame the glide so the head enters smoothly while the hand stays in frame.

**9. 112-142: THE CROSS reads weakly.**
- **Problem:** The fingers stay nearly parallel and lean together, and they cross low near the knuckles. The crossed pair spans only about 28 % of the frame width.
Ring, little finger and thumb are hidden, so the hand reads as a two-finger mitten.
- **Cause:** cast_tn_hand.ts `crossPose`.
- **Fix:** Cross at mid-finger with a wider X. Show the thumb over the curled ring and little fingers (as in the brief). Show both nails clearly and the middle finger IN FRONT. Make the X at least 40 % of the width.

**10. 423-560: the Brain HQ ceiling reads as a HOLE above the wall.**
- **Problem:** A flat, featureless pink band fills the top 7-14 % (C3hq and C3pins) with a hard edge. It looks like a void or sky over a box set. In C3pins
(500-560) its hard pink/blue edge and the dark band run right at the watermark band.
- **Cause:** sets_hq.ts 101 (the ceiling is plain within 0.45 m of the walls) and the C3hq/C3pins look heights (story.ts 580-582).
- **Fix:** Tilt C3pins and C3hq down so no ceiling shows, or add a cove molding plus visible brain folds and keep that edge out of y 150-215 (1080p).

**11. 423-436: the finger map is a dead pitch-black rectangle.**
- **Problem:** It fills about 35 % of the frame for the first half-second of the HQ shot and reads as a black/empty quad.
- **Cause:** The map's "off" state before the 437-447 power-on (sets_hq / lightfx).
- **Fix:** Use an idle state: a dim navy grid with a faint hand outline and a slow standby glow, then power up.

**12. 548-560: NEVER is crowded.**
- **Problem:** The dashed double arrow passes over the bottom of the "N" and "R" ("ticks never in front of the word"). The orange frame rail runs right behind the middle
of the word, which lowers its readability.
- **Cause:** The NEVER fx placement and the arrow arc (fx.ts / map pins).
- **Fix:** Move NEVER down onto the dark map below the rail with a dark outline, and run the arrow BELOW the word between the pins (or above it, clear of it).

**13. 358-366: THE JOLT is weak.**
- **Problem:** Only the alert ticks fire. His head barely moves (`headDy -9`), and the brows and hair barely change.
- **Cause:** cast.ts 207.
- **Fix:** A real 2-frame anticipation squash, a head pop of about 25-30, a hair spring, brows high, and the "ooh" mouth bigger. Sync with the camera kick.

**14. 40-50: the clown nose snatch puts the ball in front of his mouth.**
- **Problem:** The ball and fist cover his mouth, so he looks like he is eating a cherry or lollipop (prop over face). During the 26-45 push-in his right arm is cropped at the frame's left
edge (45) and his hand overlaps the robin.
- **Cause:** cast.ts 139-147 `ballQ` / `grab` targets.
- **Fix:** Pull the ball out to screen-right, away from his mouth, and keep the right hand inside the frame during the push.

**15. 205-209: the rub hand enters SIDEWAYS across his face.**
- **Problem:** At 206 the crossed fingertips sit over his screen-left eye. The brief says it rises from below (196-212).
- **Cause:** cast.ts `rubArm` blend from `crossArm` (`X.raise`).
- **Fix:** Route the wrist low (from the chin up) before it lands on the nose.

## C

**16. 45-50: the honk fx float detached in the sky.** A zigzag and a large thin concentric ring at upper right (at 50 a big faint circle like a lens
artifact). Anchor them at the ball or remove the big ring.

**17. 214-423: the concentrating tongue** pokes out as a pink blob beside the fingers mid-face and reads as a stray shape. Make it smaller, or put it at the mouth corner
away from the hand.

**18. 210-423: stray black "spider-leg" ink strokes** at both sides of the crossed-finger base (the curled finger or thumb outlines poking out of the palm).
cast_tn_hand.ts `crossPose` curl/ink.

**19. 389-414: the peek eye** stays shut to 392, then is fully open by 395 (a near pop). It half-lids at 404, then is wide again at 414 (a flutter). Make the open
monotonic over 389-397 (`X.peek` / `shutE` in cast.ts 208).

**20. 423-491: the map-reader is small (about 40 % of the frame)** with an unidentifiable brown bag dangling under his stick fist. Make it read as the stamp or
remove it, and frame him slightly bigger.

**21. 558-560: the "touch the same thing" marble** is about 5 % of the width and sits under pin A. It will not read at phone size. Make it about 2x and give it a
bright rim.

**22. 160-200: in C2med the crossed hand is about 10 % of the width.** The X is unreadable there (OK only because the insert carried it). Consider a slightly larger hand
or a highlight blink on the X at "close" 160.

**23. 88-96: the robin** at the left edge of the cross insert vanishes between samples (a black wedge at x=0 at 96). Check for a 1-frame exit pop.

**24. 437-445: the map draws in** with a hard horizontal cyan line at the wipe front (437). Feather the wipe edge.
