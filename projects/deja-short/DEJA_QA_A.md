# DEJA QA A: frames 0-450 (report only)

I rendered stills from the main source at scale 0.4 (432x768): about 150 frames, every 1-2 frames in all the hot zones listed in the brief. Pixel positions below are at that scale.
Severity: **A** = a visible glitch or a broken gag, must fix. **B** = clearly wrong, fix before the final. **C** = polish.

## A

1. **0-28 (also shots 4 + 9): BEAN's feet are buried in the pavement.** His legs end in a flat horizontal cut with no sneakers. At 16 one shoe tip peeks out under the cut. Because the feet are hidden, the walk cycle (`djWalk` lift) can't be seen, so frame 0 does not read as "mid-step rounding the corner". Cause: sets_street.ts `PAVE_Y = 0.12` (a raised flagstone slab), but story.ts `BEAN_WALK` / `BEAN_L` / `BEAN9_L` (and `GPA_WALK`) put the soles at y = 0. cast.ts `beanAt` passes them through unchanged. Fix: add `PAVE_Y` to every street sole (in `beanAt` / `gpaAt`, or set y = 0.12 in the contract points). Then re-check the meme framing and shot 9.

2. **52-72: the officer's mug covers his face.** The sip pose (cast.ts `SIP` wr [206,508], `ON` wr [208,506]) puts the mug right over his nose and mouth for about 20 frames, so the "oops" face (62-74) is hidden behind it. The brief says the mug goes beside the mouth, never over it. Fix: move the mug wrist out to the screen-left of his cheek (wr x about 150, y about 540) with a smaller tilt, and lower the mug from 60 so the oops eyes and mouth read at 62-74.

3. **57-72: the "BOOP!" burst covers the "SEEN IT!" label (and part of "NOW SHOWING").** The key word is hidden at the exact moment of the press. Cause: fx.ts around line 107, `near(B, -0.06, -0.17)` puts the 0.44-size burst over the button's label board. Fix: anchor it under or to the left of the button, over the empty console between the two domes or above the printer. Or shrink it to about 0.3 and lift it clear of both labels, so "SEEN IT!" stays readable while it lights.

4. **37-90: the officer is cropped by the right frame edge.** Half his face, his shoulder and his arm are cut off for the whole console shot. His head also hides the "!" of "SEEN IT!" (and part of the "T" at 43-56). Cause: story.ts `C2console` (pos x -1.72, look x -1.78, fov 46) against `OFFICER_L` x -1.2. Fix: pan the camera to about x -1.55 (look -1.6) and/or widen the fov to about 50. Or move the officer to x about -1.3 and back a little in z, so his head sits beside the label board, not on it.

5. **37-92: the watermark sits on top of the "NOW SHOWING" monitor picture.** "BEAN STORIES" is drawn over the picture's sky and the little bean, and the brief says the monitor must stay out of that corner. Cause: `MONITOR_L` (-2, 2.35) seen by `C2console`. The monitor fills the top-left of the frame. Fix: lower the camera's look / raise its pos so the monitor's top edge sits below y about 0.13 of the frame, or move `MONITOR_L` x to about -1.6.

6. **201-223: the "100% SURE" stamp covers BEAN's mouth corner and chin.** After the slam the stamp sits over the left end of the grin for the whole hold. Cause: the fx.ts `dSure` placement in shot 4 (it lands higher than the 196 position). Fix: land it lower-left on the shirt (frame y about 0.62-0.72, x about 0.12-0.4), fully below the chin. Keep the dust ring inside the frame.

7. **402-410: the scientist's clicker fist covers the word cards.** "DREAM" reads as "DREA" (402-407) and "YAWN" loses its N at 410. Cause: the cast.ts sci board-pointing arm during C6board: the fist sits at slot 4-5 height on the board face. Fix: keep the clicker hand at waist height (per the brief), or have it point from outside the board's right edge, below `CARD_Y[4] - 0.2`.

8. **186-223: the PEAK jab doesn't read as a jab at the lens.** The finger points up and back toward his own chin, from a thin stick forearm laid over his chest, so it looks like "wait, one sec" or a hand growing out of his belly. Cause: cast.ts `JAB` (sh SH_L, el [492,652], gp [412-8jb, 582-6jb], k 1.45). Fix: a big foreshortened hand at screen centre-right below the chin, the index finger aimed straight down the lens (fingertip toward the camera, knuckles visible) and the forearm hidden behind the hand. Move only the finger and hand on the jab pair.

## B

9. **308-432: the lab is murky and flat grey-beige, and the blinds are never on screen.** The window and blinds are out of frame in C6wide and C6sleep. Only a pale floor patch hints at the sun, with no warm stripes across the room or the characters. So the "yank, the blinds DROP" cause of THE TURN can't be seen. The cord hangs from the middle of the ceiling in front of the dark scan screen (308-450), attached to nothing. Cause: looks.ts `lab` / sets_lab.ts rig, plus the story.ts `C6wide` / `C6sleep` framing against `WIN_L` on the left wall. Fix: get part of the window and blinds into the C6sleep frame (pan left, or show the blinds' shadow stripes clearly across the back wall, the board and the people). Warm up the lab key, and hang the cord at the window. The light change at 433-440 itself reads well: cool and blue by 442.

10. **414-432: the SLEEP two-shot loses the board.** At 414-416 the partial cards ("ED/EST/IRED/EAM/WN") slide out past the left frame edge, the known risk, confirmed. From 418 the board is gone, apart from a sliver at the left edge. So "SLEEP was never on the board" and "the scientist checks the board" don't read. Cause: story.ts `C6sleep` (look x 0.3). Fix: frame both. Look x about -0.3 so the board's five cards stay in frame beside the volunteer's bubble, or end the glide on a framing that keeps the right half of the board.

11. **412-417: the SLEEP bubble shows up before its owner.** The volunteer is still off-screen, so the bubble floats over the scientist's head and reads as his thought. Cause: the fx sleep bubble starts at 412 while the glide only reveals the volunteer at about 418. Fix: start the pop at 418 (the brief allows "sleep 412-432", so shift it to 418-432, still at least 10 frames), or anchor the tail so it visibly points off-screen right.

12. **29-34: the brain iris opens from BEAN's NOSE, not his head.** At 30-31 the tiny pink ring sits on the nose like a nose ring. Cause: story.ts `IRIS.c = [0.5, 0.5]` while C1head puts the head centre, not the brain, there. Fix: `IRIS.c` about [0.5, 0.36] (forehead and hair), or aim C1head's look about 0.15 m lower so the cranium is at frame centre.

13. **84-101: the glide is too fast and leaves no subject.** Around 89-92 the pan moves about 20-25 % of the frame width per frame (the officer goes from x 0-170 at 90 to almost gone at 92), which is close to a whip. From 92 to about 101 the frame holds an empty doorway and corridor. The new moment only peeks out at 102 and the officer is out of frame. Cause: story.ts `HQCAMS` C2console(80) to C3door(102), a big lateral move in 22 frames. Fix: start at 76 or end at 106 with a softer ease, and keep a subject in frame, for example the new moment's shadow or head peeking out at about 96, or the officer's shoulder until 96.

14. **156-185 and 262-307: the clerk is cut by the right frame edge.** His raised fist arm, shoulder and stool are cut at 165-185, and his side and arm in the shot-5 wide. Cause: `C3archive` (look x 1.52) and `C5wide` (look x 1.35) against `CLERK_L` x 2.5 / `CLERK5_L` x 2.3. Fix: look x +0.2 to 0.3, or move the clerk 0.2 m screen-left.

15. **166-173: the clerk's yell beat breaks.** The white jump speed lines (fx.ts `jump|v`, `dJump` at `toward(at(c, 0, -0.5, 0))`) sit over his torso like cage bars. His index cards vanish between 168 and 169: the prop leaves his hands. He also only stands up rather than jumping. The "pointing" hand is a fist. Fix: anchor the speed lines below his feet and stool. Throw the cards up as a fluttering fx card (or keep them in his far hand). Use a "point" hand on the reaching arm.

16. **282-307: the officer's "rub the neck" arm is clipped by the left frame edge.** The raised elbow and upper arm leave the frame, and the rest reads as a floating sleeve by his ear. Cause: the cast.ts officer sheep pose (elbow far out) in C5wide. Fix: bring the elbow in (el x +60 units), or frame C5wide 0.2 m wider to the left.

17. **226-252: the empty-drawer gag doesn't read.** The clerk's hand floats palm-up in front of the drawer instead of gripping the handle. The camera is at drawer height, so the inside of the drawer is never visible: you only see the front slide out and a puff. Cause: story.ts `C5drawer` (pos y 1.48, look y 1.32) against the drawer at y 1.15, and the cast clerk arm not using `drawerHandle(id,t)`. Fix: raise the camera about 0.35 m and tilt down into the open drawer so "EMPTY" plus the cobweb read. Put the clerk's hand on `drawerHandle` every frame (a grip hand).

18. **102-160 and 255-307: the new moment's feet are leg stumps with detached shoes.** The legs end in rounded stumps and flat white shoe slabs float beside or under them. In shot 5 the slab peeks out next to the caption. Cause: the newmo walk and stand drawing in cast_folk.ts (the `stride` sneakers aren't attached to the leg ends). Fix: draw the sneaker at each leg's end point (as `djWalk` does), toe forward, and hide the stump.

19. **248-262: a fly-by and a lost moth during the glide.** In the C5drawer to C5wide glide the new moment passes huge and half-cropped in the left foreground (255-258). The moth touches the left edge at 246, is out of frame at 249-253, then re-enters. Fix: route the glide higher and further back (a bigger pos z early), or start the new moment further right. Keep the moth's path (`mothAt`) inside the frame for the whole glide.

20. **104-307: the "HELLO, I'M NEW" text spills off its tag.** The W of "NEW" is cut by the tag's right edge on most frames. Cause: the name-tag drawing in cast (the newmo `frontFn`). The font is too wide for the tag. Fix: fit the text to the tag width (measureText, then scale), or widen the tag by about 12 %.

21. **428-431 and 445-448: arm-pose snaps.** The volunteer's arm goes from pointing up (428) to a floating forward palm (430) to her lap (431) in 3 frames. The scientist's yank arm drops from raised (445) to his waist (448) in 3 frames. Cause: the cast.ts vol and sci pose keys switch without a path. Fix: cross-fade along a path over at least 8 frames (cast_hb `solveArm`, fixed elbow side).

22. **72-92: the "SEEN IT!" ticket is too small and clipped.** It is about 3 % of the frame height (the brief wants at least 5-6 %), and its lettering is cut by the ticket's edge ("EEN IT!" at 80-86). Cause: fx_port.ts `drawTicket` (text not fitted) and the ticket size in body `ticketAt`. Fix: fit the text inside the ticket and scale the ticket about 1.6x (or push the camera in a little at 70-80).

## C

23. **24-30: the "familiar" shimmer reads as glass.** The two thin pale arcs round BEAN's head look like a fishbowl or lens glare, not a déjà-vu shimmer. Cause: fx_dj.ts `dShimmer` (thin rings, offset). Fix: softer, wider double-vision ghosting of the head outline (a 2-3 px offset echo), or sparkles instead.

24. **186-192: the caption reads `"I`.** At phone size the opening quote plus the I reads as a stray glyph. Also, at 308 (the lab hard cut) the caption still shows "alarm." for one frame. Cause: words.ts WORDS text and the caption word timing. Fix: drop the quote marks from the displayed WORDS (`I`, `this!`), and start "Scientists" on frame 308 (or blank the caption on the cut frame).

25. **425-450: the blinds cord's top end touches the watermark.** The cord rises to the ceiling right at the end of "BEAN STORIES" (x about 140, y about 75 at 0.4). It also hangs across the scan screen's brain from 445. Cause: the cord position in sets_lab or props. Fix: move the cord to the window (see #9), which clears both.

## Checked and OK
- "Déjà" renders with both accents (0-9). The captions are readable everywhere and stay off faces in this range.
- The watermark is clear of signs, bubbles and cards elsewhere: FALSE ALARM, "I KNOW THIS!", the word cards and SLEEP? are all fully inside the frame.
- The hard cuts at 186, 224 and 308 are clean. No double exposure at the iris (two clean layers).
- The red alarm wash (from about 272) is clearly visible. The FALSE ALARM sign is folded until 271 and reads big (about 10 %). The "wee-oo..." text reads.
- The seamless change at 92 is invisible. At 433 the light turns cool and dark within about 10 frames, and the screen comes up cyan from 440.
- HQ monitor z-fighting: no flicker seen in any still from 37 to 92 (0.4 scale). It's still worth one full-res spot check: the glass is 4 mm in front of the housing, body_hq.ts line 175.
- The word cards are about 9 % of the frame height, SLEEP? about 6 %, and the "!!" burst about 8 %.
