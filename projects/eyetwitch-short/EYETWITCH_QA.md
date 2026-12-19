# EYETWITCH QA: "Eyetwitch" (EyetwitchShort), frames 0-778: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the sandbox copy (entry src/sandboxes/et_qa/index.tsx, comp
EyetwitchShort) with the hook, captions and watermark ON, one still process at a time, in batches of 8, at scale 0.4.

What I checked:
- **About 175 frames at scale 0.4.** That is every ~10th frame, every key-word frame, and every cut +/-2:
  - the hook + push-in: 0/1/2/10/20/29/40/50/60/70/75/80/90/100/110/120
  - the eye + squint + cut 177: 131/138/145/151/160/170/175/176/177/178/179/180/181/182/183
  - the inside bubble + badges: 190/200/210/220/230/237/249/260/270/278/285/292/296/300/312/321/330/340/350/360/372/376/378/379
  - THE TURN (cut 380, click 392): 380/382/385/388/390/392/394/397/400/405/410/414/420/425/430
  - FEELS HUGE: 434/437/443/450/455/460/465/470/472
  - THE STARE-DOWN (cut 473) + split + mirror: 473/474/476/478/480/484/486/488/490/492/498/505/512/516/520/524/533/540/546/550/555/562/566/573
  - the shrug + frantic: 583/584/586/588/590/592/594/596/597/598/599/600/602/604/608/613/614
  - only you (cut 615) + the ask: 615/616/617/620/625/630/634/642/646/650/657/660/664/666/668/672/680/690/700/705/710/716/720/722/726/728/730
  - the loop: 732/735/738/741/744/746/748/750/752/755/758/760/763/766/768/770/772/774/776/777/778, then 0/1/2
- **Zoom crops** (PIL, 2-4.5x) of hands, lids, noses, props and faces at 0, 380, 388, 443, 460, 486, 498, 520, 573, 584, 586, 590,
  592, 594, 597, 598, 599, 600, 602, 608 and 730.
- **Seam numbers:** mean luma difference below the hook band (y > 0.36): 776->777 1.14, 777->778 1.01, **778->0 1.25**, 0->1 1.29.
- **Cleanup.** My stills, crops and contact sheets are deleted. Each of my bundles (`remotion-webpack-bundle-*`, naming
  `sandboxes/et_qa`) was deleted right after its render, along with the chromium/asset temp dirs that run created. /home/user/remotion-tmp
  is back to its starting 23 entries.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag / fact that doesn't read.
- **C** = polish.

**Totals: 6 A, 13 B, 9 C.**

## Passes
- **THE LOOP 778 -> 0 is seamless** (1.25/255, the same as a normal frame step): C1hook, golden, lamps off, the cup up mid-sip, the
  "wait... what?" face, the twitch on. Only the wobble ring pops (C7).
- **No black frames, no hard light shafts.** Dusk (414-746) stays bright; faces are lit. No smoking, no alcohol, no brands, no text on
  the cafe. No tongue and no open mouth anywhere (mouths are closed curves, "o" and "~" shapes).
- **The cuts at 177, 380, 473 and 615 are clean.** The camera is truly still 177-183 (only THE INSIDE BUBBLE pops open; I checked
  the window pixels: 0.01-0.06 difference).
- **The watermark corner is clear on every frame I checked.** The top labels (NOT YOU, LID MUSCLE, the badges, FEELS HUGE, the split,
  DID YOURS?) all start at y >= 0.13, below the corner.
- **The hook (0-75)** is fully on at frame 0, the face + cup + SUN DISC sit under it, and the twitch band + ticks + dashed ring move
  from frame 0. It is gone by 75.
- **THE LID MUSCLE is cute:** a round orange blob with big eyes, short arms and a short stack of coil rings (no tube, no capsule). The
  sweat and the flinch read.
- **Labels pass for spelling and size:** FLUTTER, NOT YOU, LID MUSCLE, STRESS, COFFEE, BAD SLEEP, FEELS HUGE, WHAT YOU FEEL, WHAT THEY
  SEE, DID YOURS?, TELL ME. Each is 6-10 % of the frame height and settled on its key word. Captions never sit on a label, and they
  hide during THE SPLIT.
- **The light turn at 392 has a cause in frame:** THE BARISTA's open mitten on THE WALL DIAL 386-397, the globe lamps glow 397+, the
  window goes blue 400-414. The loop reverses it in a wide shot (744-750 dial, lamps off 748). (B5 covers the read at phone size.)
- **The meme only plays at the peak** (the magnifier, the split, the mirror, the shrug: 474-614).
- **The ending bubble reads:** "DID YOURS?" + the drawn eye icon (672-738), "TELL ME" + the round chevron (720-738), both clear of
  BEAN's face.
- **The cup holds** (0-60, 240-340, 615-748, 763-778): both round mittens on the cup at chest/chin, no bumps, the mouth visible above
  the rim.

## A (safety / binding)
1. **"FLUTTER" covers BEAN's mouth** (79-124, the whole label hold).
   - C1eye has no chin in frame, so FLUTTER_SCR (y 0.79) lands on his mouth and lower cheeks; only the mouth corners peek out above the
     pill (90, 120).
   - It also starts popping at 75, while the push-in is still moving (lands 78).
   - Files: story.ts:658 (C1eye) + story.ts:364 (FLUTTER_SCR) (owner lead), ov_labels.tsx (owner b).
   - Fix:
     - Pull C1eye back about 15 % and look lower so the chin + collar show, then put FLUTTER on the collar/cup band (y about 0.86).
     - Or keep the framing and put FLUTTER on the hair band at the top (NOT YOU's spot is free until 137).
     - Start the pop at 78.
2. **THE MAGNIFIER handle is a long thin stick across PAL's face, and the lens sits over his own eye** (476-590).
   - The handle runs from his mitten at chest height diagonally over his cheek and mouth corner up to the lens (486, 520, 573).
   - The brief says a SHORT FAT handle with the lens BESIDE the face, never over it.
   - File: cast_et_bean.ts:451 (the magnifier, magAt3) + PAL's right arm. Owner: c.
   - Fix:
     - Hold the lens beside PAL's face on BEAN's side, at eye height, with the mitten right at the lens rim (handle no longer than the lens
       radius, as fat as a thumb).
     - Draw the "huge eye" inside the lens as his magnified eye seen from the side, or aim the lens at BEAN's lid.
3. **The shrug lead-in shows a lone raised digit-like mitten and belly-height dangling hands** (586-600).
   - 588-598: after the mirror pops out, BEAN's screen-left mitten stays raised as a single upright oval on an upright sleeve at
     shoulder/cheek height. At phone size it reads as a raised finger or thumb.
   - 590-598: the chest fists of both BEAN and PAL show a thumb-like nub; at 597 PAL's clasp at his chin has one lobe pointing up.
   - 598-600: both swing their arms as long upside-down U tubes over the shoulders, palms hanging DOWN at table/belly height. BEAN's
     sleeve sweeps up beside his cheek (599), and the two inner hands dangle toward each other.
   - File: cast_et_bean.ts:219 (shrugAt / mixArm from the mirror + clasp to the palms). Owner: c.
   - Fix:
     - Lower the mirror hand to the chest as it pops out (584-588), opening there.
     - Open every mitten at the chest first (four equal lobes, no nub), then route OUT and up via the shoulder (never above the shoulder,
       never below the chest: CHEST_MIN).
     - Keep the elbows bent and tucked; no arc over the shoulder.
4. **The FEELS HUGE flap turns the lid band into a worm / tongue shape** (about 450-465, worst at 460), and the split's "WHAT YOU FEEL"
   portrait repeats it (486-522).
   - At 460 the band leaves the lid and hangs as a thick, tapered salmon sausage below the eye, reaching across onto the red nose.
   - In the split portrait the band is a pink pointed wedge sticking out over the nose (a pennant or tongue), not a lid.
   - Files: cast_et_bean.ts:350-360 (the twitch draw, `amp = 1 + 2.2 * fl`) (owner c), ov_split.tsx:24-31 (the portrait lid) (owner b).
   - Fix:
     - Pin both ends of the band to the eye corners at every flap level. Show the "flag" through a thicker crescent, a tilt of at most
       about 15 degrees, more and bigger ticks and the ring, never by moving the band out of the lid line.
     - Cap the band width at the eye width, and never let it pass the nose.
     - In the portrait, draw the same pinned crescent and add motion arcs.
5. **The loop pull-back starts 20 frames early, on "below", and cuts faces at the frame edge** (728-741, then 758-763).
   - CAMS shot 5 (story.ts:681) goes C5ask(728) -> C3cafe(740), so the camera moves on "below" 730 and during the bubble/chevron hold
     (until 738). The brief has C5ask STILL to 748.
   - 730: a sliver of PAL's face at the right edge. 732: PAL's face half out at the right. 735-741: TELL ME + DID YOURS ride on a moving
     wide shot, over the table and BEAN's lap.
   - 758-763 (the push-in back to C1hook): THE BARISTA's face (758-760) and PAL's face (763) are cut by the right edge.
   - Owner: lead (story.ts:681).
   - Fix:
     - Hold C5ask to about 744 (the bubble gone), then glide.
     - To keep the cause in frame, put THE DIAL + THE BARISTA's mitten into C5ask's right side, or cut hard to C3cafe at 744.
     - On the way back to C1hook, keep every head fully in frame or fully out (never straddling x = 0 or x = 1).
6. **The cake dome covers THE BARISTA's face** (380-414 THE TURN, 735-760 the loop).
   - The glass dome on the counter sits in front of the barista's right eye and mouth; one eye shows. This is the shot whose cause must
     read.
   - File: props.ts:101 (the dome at `cx - 0.4`). Owner: b (or c: BARISTA_PT).
   - Fix: move the dome to the far end of the counter (`cx + 0.4`) or lower it, or step the barista 0.2 toward the dial so his face is
     clear above the counter.

## B (visible glitch / read)
1. **The C1eye close-up is cropped on three sides** (75-177): hair cut at the top, both cheeks/ears at the edges. With A1's pull-back
   this is solved. Owner: lead (story.ts:658).
2. **BEAN's red nose has two dark nostril dots** (every shot; huge in 75-177, 430-470, 615-648). In the close-ups it reads as a pig nose
   or a ladybird, and the dashed wobble ring runs over it.
   - Owner: c (cast_nb noseDraw via cast_et_bean). Fix: one shine dot, no nostrils; shrink the ring radius so it stays off the nose.
3. **The lid band reads as a dark eye bag / bruise** in the close-ups (0-62, 75-177, 430-470): a dark brown filled crescent under the
   eye.
   - Owner: c. Fix: a skin-tone lid crescent with one ink line + a pink edge; no dark fill.
4. **Labels exit by shrinking to floating specks:** NOT YOU (175), the three badges (376-379, scattered over the window), FEELS HUGE
   (470), the split panels (520: tiny panels on PAL's arm and near the top-left), the bubble (741).
   - Owner: b. Fix: pop out (scale 1 -> 1.08 -> 0) in 4-5 frames with a fade, or slide off; never a speck that lingers.
5. **Overshoots touch or cross the frame edge:** COFFEE at 285 (the icon disc clipped by the left edge, the text at the right edge),
   LID MUSCLE at 210 (x 0.01-0.99), the chevron disc at 720 (right edge 0.99).
   - Owner: b. Fix: cap the overshoot width at 0.92 of the frame.
6. **C3cafe is too wide for the light turn** (380-414, and the loop 741-752).
   - Heads are about 3.5 % of the frame height, the dial about 3 % wide, and the bottom 45 % is empty floor. The barista's mitten on
     the dial and the lamps switching on are hard to see at phone size.
   - BEAN's "look up" 396-414 doesn't read (tiny, and his eyes are closed 414-420).
   - Owners: lead (story.ts:663) + c (the look-up). Fix: push in 25-30 % and frame from the lamps to the table base; make the dial 1.4x;
     tilt BEAN's eyes + head up visibly, no blink there.
7. **The push-in 414-430 whips from the wide cafe to a face close-up in 16 frames**, past PAL; at 420 a glowing lamp is cut by the top
   edge and the barista is sliced at the right edge.
   - Owner: lead. Fix: cut hard to C3huge on "It" 428, or start from a tighter C3cafe (B6).
8. **THE STARE-DOWN doesn't read as a stare-down** (473-615).
   - PAL never leans across: the heads stay about a head-width apart and BEAN isn't facing him.
   - C4stare and C4mirror are wide (heads about 7 % of the frame height); the push-in 546-562 barely changes the framing; the mirror
     (about 6 % wide) and its still eye don't read.
   - The table's pedestal column fills the lower 40 % between the two laps.
   - Owners: lead (story.ts:668/670) + c (stareAt lean). Fix: push in about 1.5x (heads >= 10 %), frame from the table top to just
     above the hair; lean PAL 0.15 toward BEAN with his face turned to BEAN's eye; mirror 1.4x.
9. **BEAN's mirror arm is a long straight upright sleeve** (512-586) with the mitten under the mirror at cheek height (the FEARSMELL
   "upright arm tube" lesson). Owner: c. Fix: bend the elbow out to the side, shorter forearm, mitten at the mirror's rim.
10. **PAL's clasp sits pressed under his chin** (380-470, 590-597), two stacked mittens against the mouth line.
    - Owner: c. Fix: one merged clasp at mid-chest.
11. **THE SPLIT exit leaves mini panels over PAL** (518-521; see B4) and the panels never fill the frame (0.13-0.87, the lamp and
    pedestal show around them). Owner: b. Fix: full-frame panels, out with a whoosh by 522.
12. **C5quiet is so tight that BEAN's cheek/ear touch or cross the left edge as he sways** (620-630). Owner: lead (story.ts:672). Fix:
    pull back about 10 %, or damp the sway.
13. **The hook face is not much of a "wait... what?"** (0-44): the brow is barely up, the mouth a tiny line; the only motion is the twitch.
    The BY ITSELF punch is hard to see at 29.
    - Owners: c (the "what" face) + lead (HOOK_PULSE). Fix: one brow way up, eyes a touch wider, a tiny head shiver; a bigger BY ITSELF
      punch (1.15x with a bounce).

## C (polish)
1. **The twitch ticks end in a black dot + arc near the ear**, which reads as a mole or a semicolon (0-177, 430-470). Fix: round ticks
   only. Owner: c.
2. **Glowing globe lamps are cut by the top edge** (473-615, 732). Fix: tilt down a little or frame them whole. Owner: lead.
3. **Floor shadows:** dark diagonal window stripes in the dusk/golden switch (394-414, 744-760) and window-mullion sun shadows on the floor
   in dusk (650-740), where the light should come from the lamps. Fix: soften, and fade the sun shadows with the dusk ramp. Owner: a.
4. **The STRESS badge icon reads as a grey rose / swirl**, not a storm cloud + clock. Owner: b.
5. **The DID YOURS? thought dots point at the window**, not at BEAN's head. Owner: b.
6. **TELL ME starts popping at 716**, four frames before "Tell". Owner: b.
7. **The wobble ring pops on at the loop seam** (absent 768-778, full at 0). Fix: ramp it in from 770. Owner: c / story flutterAt.ring.
8. **BEAN's "baffled" face (524-583) reads as angry** (brows down). Fix: one brow up, a squiggle mouth. Owner: c.
9. **PAL's shoulder shows a square teal block beside his chin** (486-590, the raised magnifier arm's upper sleeve). Owner: c.
