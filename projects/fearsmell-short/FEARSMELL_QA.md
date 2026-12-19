# FEARSMELL QA: "Fearsmell" (FearsmellShort), frames 0-735: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the sandbox copy (entry src/sandboxes/fs_qa/index.tsx, comp
FearsmellShort) with the hook, captions and watermark ON, one still process at a time, in batches of 8, at scale 0.4.

What I checked:
- **About 150 frames at scale 0.4.** That is every ~10-15th frame, every key-word frame, and these spans:
  - the hook + cut: 0/10/17/30/46/60/75/82/83
  - the cinema: 90/100/110/114/118/122/125/128/140/150/153/157/162/167/175
  - the glide 182-200: 182/185/186/188/189/191/192/194/195/197/200/206
  - the strangers + THE TURN: 208/212/218/223/233/244/252/258/265/272/278/281/283/285/287/290/295/301/305/312/320/331
  - the close-up, scared face, twin card, eye pop: 332/336/345/360/375/385/392/395/398/402/407/415/425/438/444/452/458/464/469/472/476/481/488
  - the shrug: 494/496/498/499/500/502/503/504/506/510/513/516/520/524/530/538/545
  - the domino + collar: 551/552/558/560/562/566/570/576/584/590/594/598/600/603/606/609/612/616/620/625/631
  - FOLLOW + poof: 632/633/634/635/636/637/641/644/655/665/680/694/698/700/702/703/704/705/707/710/713/716/720
  - the loop: 724/728/730/732/734/735, then 0
- **Zoom crops** (PIL, 1.5-3x) of hands, noses and faces at 0, 30, 82, 114, 122, 125, 157, 162, 167, 188, 191, 194, 200, 206, 265, 278,
  283, 287, 345, 407, 494, 496, 498, 499, 500, 502, 503, 504, 506, 516, 538, 545, 558, 566, 576, 600, 603, 606, 609, 612, 634, 641, 680,
  704, 705, 707, 710, 713, 716 and 720.
- **Cleanup.** My stills are deleted. My 19 bundles are deleted too: each one named `sandboxes/fs_qa`, and I deleted it right after its
  render. The /home/user/remotion-tmp entry count is back to its starting 22, and my temp scripts are deleted.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag / fact that doesn't read.
- **C** = polish.

**Totals: 7 A, 13 B, 5 C.**

## Passes
- **THE LOOP 735 -> 0 is seamless.**
  - The mean luma difference below the hook band (y > 0.36) is 1.17/255. 734 -> 735 is 0.88.
  - These all match: C1hook, the golden look, the blinds up, the lamp off, the sun disc in window A, and BEAN scared-wide with the puff at
    his nose and his fists clasped.
- **No black frames and no light shafts.** Spooky mode (290-703) is a bright lavender; the mean luma stays 150-155 everywhere. The floor sun
  pools in shot 2 are soft. The cuts at 83, 332, 552 and 632 are clean.
- **The hook (0-75)** is fully on at 0, FEAR pops at 17, and it is gone at 75. No letter is over a face. The sun disc shows in window A
  under it.
- **The watermark corner is clear on every frame I checked.** The FOLLOW sparkles (641) and "STRANGERS" sit below it.
- **The light change at 283 has a visible cause:** THE LAMP (top centre) turns purple at 285-287 with SCI A's mitten on the button. The
  blinds come halfway down by 305-320, with the disc and sky still visible below them. (A2 covers the arm pose.)
- **These labels pass:** "LITERALLY" (46), "STRANGERS" (208), "SPOOKY MODE" (289, two lines), "SCARED FACE" (398) and "NO IDEA WHY ?"
  (510/515).
  - Each one is spelled right and is 9-18 % of the frame height. None is over a face.
  - Captions never sit on a label.
- **THE POOF:** the board and pole are whole at 703. At 704 both are gone under ONE filled round cream poof. There is no ring, no column and
  no dark frame, and the poof is gone by 713.
- **Scared faces are cute:** round white eyes, raised brows and a small filled "o" mouth (BEAN, PAL, PIP and the twin card). There is no
  tongue and no open mouth showing its inside. The sweat is light-blue drops on foreheads only.
- **No hand at the crotch, lap or hips.** I saw no lone upright digit and no thumbs-up. The popcorn bowls are held at chest height. The
  puffs are soft round blobs, never tubes. The ghost is cute.
- **The story order is on the voice:** sniff + shock 0 -> LITERALLY 46 -> cinema + pads 114-128 -> BOO 157 -> STRANGERS 208 -> sniff 223
  -> button 283 -> SPOOKY MODE 289 -> morph 392-397 -> twin card 407 -> eye pop 469 -> shrug 498-538 -> domino 558/566/576 -> collar
  600-612 -> FOLLOW 637-641 -> poof 704 -> loop.
  - The meme only plays at the peak (552-632).

## A (safety / binding)
1. **Faces are cut by the frame edges during the 182-200 glide.** The camera agent was right.
   - Frames:
     - 188-189: SCI B's face is half out on the right.
     - 191-192: SCI A's face is cut at the left edge, PIP is cut at the right, and PAL is half out at 192.
     - 194-195: BEAN's face is cut through the eye at the left edge.
   - The camera holds still until about 186 and then swings through in about 10 frames, so the move is too fast as well.
   - File: story.ts CAMS, the glide C2cinema -> C2calmA (story.ts:728-731). Owner: lead.
   - Fix:
     - Pull back and up first, then travel. Or hard-cut to C2calmA on "Then" 201, since the pause 182-201 allows it.
     - Never let a head straddle x = 0 or x = 1.
2. **SCI A's button press is a long upright white arm tube with a knob fist** (278-331, about 50 frames, right beside his face).
   - The console top (BUTTON_Y 0.86) is at SCI A's eye height. His arm runs straight up from the hip to a round fist flat on the button.
   - Files: cast_fs_sci.ts:70-74 (the reach, `Math.max(by, 0.27)`, owner c) and props / story BUTTON_Y (owner b + lead).
   - Fix:
     - Lower the console to about SCI A's chest (BUTTON_Y about 0.55-0.6), or step SCI A closer.
     - Use a short bent sleeve with an OPEN mitten pressing down at chest height.
     - Release the reach by about 295, back to the arms-down rest.
     - Make the console a squat drum (wider than tall), not the current tall column.
3. **The collar pull puts BEAN's mitten at his nose, and his arm crosses PAL** (606-631).
   - His screen-left mitten sits on the collar right under the red nose, covering the mouth. The puff bumps the MITTEN, not the collar
     (609-612).
   - His screen-left sleeve is a horizontal tube drawn across PAL's shoulder (606-631).
   - File: cast_fs_bean.ts:198-204 (chin + M(0.095), CP [0.85, 0.35, 0.5]). Owner: c.
   - Fix:
     - Put the mitten targets at the collar's SIDES (chin y + 0.04, x +/- 0.16), below the mouth line, elbows tucked down.
     - Raise the collar fabric by itself, so it reaches the nose with no mitten above the chin.
     - Clamp each sleeve inside BEAN's own card. The puff must touch the collar only.
4. **The shrug in-between shows a raised clenched hand with finger bumps under the mouth** (499-500).
   - At 502-503 both open hands sit against the cheeks and chin, touching the face outline.
   - The hands rise straight up past the chin before they swing out.
   - File: cast_fs_bean.ts:191-196 (mixArm from the clasp to the shrug). Owner: c.
   - Fix:
     - Open the mittens while they are still at the chest.
     - Route the path OUT first and then up (via the shoulder, not the chin), keeping the hands at least 0.1 outside the head outline.
5. **The meme characters are too small, and the camera is not still** (C4domino 552-632).
   - Heads are about 4 % of the frame height. The top 30 % is ceiling and the bottom 40 % is floor.
   - The pops (558/566/576), the green puff and BEAN's deadpan don't read at phone size.
   - The framing drifts between 552, 562 and 566 (ON "contagious").
   - File: story.ts:744 (C4domino, dist 4.7, FOV 56). Owner: lead.
   - Fix:
     - Push in about 1.6x (heads 8 % or more). Frame from the stools' tops to just above the hats, with the row filling the width.
     - Kill the drift term on the key words.
6. **The FEAR jar covers SCI B's mouth and cheek** (552-631).
   - The row stand and jar sit in front of SCI B's lower face for the whole meme.
   - Files: story.ts ROW_STAND / SCI_B row spot (owner lead), props row stand (owner b).
   - Fix: move the row stand to x about -2.33 -> -2.2 and lower it (top 0.6), or move SCI B 0.15 screen-left and back. The jar must sit
     beside SCI B's face, below the chin.
7. **The FOLLOW board appears without its pole, beside BEAN's ear and not at his fist** (634-635).
   - At 634 a tiny board floats beside his ear, with no pole visible.
   - At 635 it slides partly behind his head.
   - It only settles over the fist at 636-637.
   - File: cast_fs_bean.ts:206-215 (signAt, `toGrip` 632-636 vs the sign scale). Owner: c.
   - Fix:
     - Start the sign scale only once the grip is at its target (toGrip = 1), so it scales about the fist.
     - Give the pole a minimum drawn width, so it shows at the smallest scale.
     - Keep the board above the head from its first frame.

## B (visible glitch / read)
1. **The armpit-sweat pads don't read.** They are about 1 % of the frame height. At 125 ("sweat") the tray still reads empty, and the pads
   only show on it at 128.
   - Owner: c (padAt + fx pad hops).
   - Fix: make the pads 2x bigger, and land them by 123 so they rest ON 125.
2. **The tray tips the wrong way and crosses SCI B's face** (157-175).
   - It tilts toward screen-left, away from the FEAR jar, and its edge-on rim runs across his lower face (162-167).
   - The pads then appear at the jar out of nowhere (167).
   - File: cast_fs_sci.ts:79-81 (`c[0] - 0.06 * tl`, rot 0.35). Owner: c.
   - Fix: tip toward the jar (screen-right/back), keep the tray below the chin, and fly the pads in a visible arc into the jar.
3. **SCI A's other arm is a horizontal sleeve tube with a knob fist at belly height, running to or past the right edge** (191-265).
   - Owner: c (cast_fs_sci rest pose).
   - Fix: bend it down to the coat side with an open mitten.
4. **PIP's sleeve is drawn translucent across PAL's side** (122-125, and again at 182-188).
   - Owner: c.
   - Fix: clamp each arm inside its own card, with no alpha blend.
5. **C2calmA and C2calmB are small.** Heads are about 6 % of the frame height, the top half is ceiling + label (200-331), and BEAN's
   "looks up" at 288-312 doesn't show.
   - Owners: lead (story.ts:731/734) + c (the look-up).
   - Fix: push in about 20 % and keep THE LAMP at the top edge. Tilt BEAN's eyes and head up visibly.
6. **"SCARED FACE" fills the whole frame width on its overshoot** (395), touching both edges. It also appears 3 frames before "scared" 398.
   - Owner: b (ov_labels).
   - Fix: cap the overshoot at the side margins, and start the pop at 396.
7. **"Eyes went wide" is weak.** At 469 the eyes are only slightly bigger than the scared face at 452-464, and the "ring burst" is just
   scattered sparkles, with no ring.
   - Owner: c (wideEye / popAt.eyes, fx ring burst).
   - Fix: pop the eyes 1.4x with a squash overshoot, and add a soft round ring that expands AROUND the head.
8. **The shrug arms are long diagonal sleeves, and the screen-left hand is off frame** (504-530).
   - Files: cast_fs_bean.ts:192 (`hip[0] -/+ 0.43`, owner c) + C3shrug story.ts:742 (owner lead).
   - Fix: put the palms at hip x +/- 0.28, y 1.02, beside the shoulders with the elbows tucked. Make sure C3shrug shows both palms.
9. **"NO IDEA WHY" shrinks to a speck floating over the window** (545) instead of popping out.
   - Owner: b (ov_labels exit).
   - Fix: fade out the label + its "?" by 541, or end on a pop.
10. **The cause of the loop light change is off frame.** SCI A and the button are not in C5follow (694-711); only an edge of THE LAMP shows
    top-right.
    - Owner: lead (C5follow story.ts:746).
    - Fix: include the console + SCI A's mitten at screen-right, or show the whole lamp.
11. **After the poof, BEAN's empty hand stays raised upright** (704 a bare raised fist, then a claw mitten 705-716).
    - File: cast_fs_bean.ts:208-212. Owner: c.
    - Fix: drop the hand back to the chest clasp over 704-710, opening at chest height.
12. **PAL's head overlaps PIP's face on PAL's pop** (576).
    - Owner: c (the domino pop lean).
    - Fix: lean PAL straight up or toward BEAN, never toward PIP.
13. **C2cinema leaves the top 22 % empty ceiling.** The cast is small (heads about 8 %), and the ghost and jars are tiny (83-182).
    - Owner: lead (story.ts:728).
    - Fix: tilt down and push in about 15 %. Keep the screen + side table in.

## C (polish)
1. **BEAN's clasped chest fists stack into two balls with a crease** (0-82, 332-450, 720-735). They don't read as breasts, but they are
   lumpy.
   - Fix: one smooth merged clasp. Owner: c.
2. **THE TWIN CARD's "=" disc is small, and the portraits are about 5 % of the frame height** (407-438).
   - Fix: make the "=" 1.5x and the portraits 1.3x. Owner: b.
3. **BEAN's red nose has two dark nostril dots** that read as a ladybird or pig nose in the close-ups.
   - Fix: one shine dot. Owner: c.
4. **THE STAND in C2calm has an hourglass waist ring at BEAN's lap height** (197-331). It is fat enough, but a straight drum would remove
   any column read.
   - Owner: b.
5. **The smell puff at 345 sits on BEAN's cheek and mouth corner, not entering the nose.**
   - Fix: aim the shrink at nosePt. Owner: c.
