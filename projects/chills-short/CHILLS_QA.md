# CHILLS QA: "Song Chills" (ChillsShort), frames 0-813: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp ChillsShort (src/videos/chills, main entry) with the hook
text, captions and watermark ON.

What I checked:
- **119 stills at scale 0.4**: every 8 frames 0-808 and 813, plus the key words and the cut and loop pairs: 152/153/154, 193, 242, 284,
  360, 391/392, 508/509, 512, 516, 568, 576/577, 626/627, 632, 681, 692, 726, 772, 813/0.
- **44 stills at scale 1**, zoom-cropped:
  - BEAN: the forearm, cup and goosebumps 0, 14, 63, 90, 118, 152; lying in the scanner 400, 470; the cringe palms 640-716; the FOLLOW
    grip 708-726; the sign, the POOF and the loop 744-813.
  - Brainy: the press 160; the medal 186/193; the glide 224/264; the jackpot 284/290; the burger and note 316/360; the party 509-600; the
    popper, bounce, dance and flop 640-776.
  - The scientist and the monitor: 400, 470.
- I also read story.ts (CAMS, brainyAt, memeAt, endAt, jackpotAt), cast_ch_plan.ts, cast_ch_chars.ts (shot 5 Brainy), fx.ts (the coin
  fountain) and the cast_kit.ts "eeee" eye.

The stills are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the render).
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 3 A, 15 B, 12 C.**

## Passes
- **No obscene hand pose found.** I found no lone upright finger in any frame or in-between I checked at scale 1:
  - BEAN's cup hand, goosebump hand, both hold-on palms, the palm-to-fist blend 708-722 and the FOLLOW fist are all safe. At 656 and
    712-716 the knuckles curl together.
  - Brainy's press is a flat glove with the fingers together. His cheer and dance gloves are open, and his pump hand is a plain fist.
  - The scientist's hands are on the clipboard.
- **Nothing lewd near hips:**
  - Every hand stays at chest height or above. BEAN's resting forearm in shot 5 sits just above the hoodie pocket.
  - The music note, the burger, the popper and the FOLLOW fist are all at chest height.
  - Brainy stands on the coping, well to the side of BEAN, never behind his hips.
- **No tongue, no cords, no worm or tube fx.** The headphones are wireless. The shiver is zigzag ticks, the poof is round puffs and the
  confetti is dots and squares.
- **Spelling matches fx.ts:** WHY SONGS / GIVE YOU / CHILLS, BEST PART, DOPAMINE, BEFORE!, FOLLOW and the captions. There are no brands
  or app UI.
- **Labels are at least 6% on their words:** BEST PART 242 (~8%), DOPAMINE 284 (~7%), BEFORE! 577 (~8%) and FOLLOW 726 (~9%). Each is
  settled on its key frame.
- **The hard cuts are clean:** 153/154, 391/392, 508/509 and 626/627. There are no black frames.
- **The loop 813 -> 0 is seamless.** The camera, the pose, the spikes, the "o" mouth, the forearm, the cup hand and the shiver ticks all
  match. Only the hook overlay differs, as expected.
- **The hook is fully on at frame 0** and gone by 75, and BEAN's face is below it at frame 0.
- **The C5meme sun disc** is low over the skyline. It is never in the watermark band and never behind a face or FOLLOW.
- **The confetti stays out of the watermark corner.**
- **The cringe face reads:**
  - The screen-left eye is squeezed shut with a "^" crease and the other eye is a tight squint.
  - The flat-teeth grimace has its corners down.
  - There is no smile and no jaw drop.

## A: must fix

**A1. 636-690 (Brainy on the parapet, "knows it's coming" to the pop): BLOODSHOT EYES.**
- *What:* Brainy's bounce face uses the "eeee" eye: huge white eyeballs with red vein squiggles and tiny pin pupils. This breaks "eyes stay
  cute cartoon eyes", and it reads as creepy or crazed, not excited.
- *Where:* clearly visible at 640, 656, 664 and 681-688, even at 0.4.
- *File:* cast_ch_chars.ts:215 (`e = Bz.jump > 0.3 ? "eeee" : "happy"`). The art is cast_kit.ts:364 (`case "eeee"`: "red veins, electric
  rims").
- *Fix:* swap in an expression with plain cute eyes, such as "happy" or "sparkle" (big round eyes with highlights and no veins). Also check
  that no other Brainy, crew or BEAN state uses "eeee", "zap" or "pop" eyes, which are bloodshot too (cast_kit.ts:313, 344).

**A2. 560-627, THE TWIST (C4before): the EARLY JACKPOT is off-screen.**
- *What:*
  - On "starts" 568 nothing visibly pays out. The camera has glided in to C4before, which leaves the payout chute and tray off the
    right edge.
  - Only 2 or 3 coin specks peek in at about 584-592.
  - So the core twist ("the dopamine pays out BEFORE the playhead reaches BEST PART") is half missing. The viewer sees a far playhead and a
    BEFORE! sign, but no early dopamine.
- *File:* story.ts CAMS[4] / C4before (`Br(-0.3, 1.3, 2.0)` -> `Br(-0.3, 1.7, -1.6)`). The coins are in fx.ts:59-66.
- *Fix:*
  - Frame C4before to include the song bar (with the gap), the chute or tray, and the BEFORE! board: move the look point about +0.4 m in x,
    or pull back to about 2.6 m.
  - Make the early payout big: see A3 for the fountain fix. Also spray a few coins up across the screen, in front of the bar.

**A3. 284 "dopamine" (and 568): the JACKPOT fountain is EMPTY on its key frame and tiny after.**
- *What:*
  - In fx.ts the burst is `u = (f - Jf)/24 - hash*0.5`, so every coin has u <= 0 at f == Jf. Frame 284 shows zero coins.
  - After that, 14 coins of 0.09 m trickle into the tray (290-304), which reads as a few drips, not a JACKPOT.
  - Brainy's cheer carries the beat, but the payout (dopamine = reward) doesn't read at phone size.
- *File:* fx.ts:60-66 (the coin loop), story.ts jackpotAt.
- *Fix:*
  - Start the arcs at Jf - 1 with u > 0 for at least 8 coins.
  - Raise the count to about 30 and the size to 0.14-0.16 m, with the arcs going UP past the marquee.
  - Keep the burst settled-visible ON 284.
  - Make the coin pile visibly grow in the tray, with a gold flash on the marquee.

## B: should fix

**B1. 56-75 (C1arm push while the hook is still up): BEAN's headphone band and hair spikes sit BEHIND "CHILLS".**
- *What:* frame 0 is clear, but after the 44-60 push-in the band and spikes cross the bottom of the yellow line (63 and 72 are the
  clearest). This breaks HOOK_CLEAR_Y .37 "while it shows".
- *File:* story.ts C1arm / CAMS[1].
- *Fix:* any one of these:
  - Hold C1hook until HOOK_OUT 75.
  - Lower the C1arm look point about 0.1 m so the head sits below 0.37.
  - Fade the hook out over 50-62.

**B2. 0-153 and 627-813 (BEAN's sleeves): each pushed-up sleeve and cuff ends in a flat translucent orange ELLIPSE "lid".**
- *What:* the ellipse sits at the elbow and shoulder and shows a highlight and the shiver ticks through it. It reads as a disc or coin stuck
  to his arm. It is huge in the push-in at 144-153 and on both arms in the cringe at 652-716.
- *File:* cast_ch_kit.ts sleeveArm (the sleeve end cap), as drawn by cast_ch_bean.ts.
- *Fix:* draw the pushed-up sleeve as a soft bunched ROLL (an outlined ring of folds the width of the arm, opaque). Don't draw a flat
  end-cap ellipse.

**B3. 136-153 (the push into his head): the goosebumps in close-up read as BLISTERS or a rash.**
- *What:* a cluster of beige ringed circles fills the bottom of the frame at 144-153.
- *Fix:* fade the bumps (chillAt.bumps x (1 - push)) as the push passes about 140, or crop the forearm out of C1in. Keep them small and
  sparse in close-ups. The brief bans skin close-ups for the bumps.
- *File:* fx.ts drawBumps call / story.ts C1in.

**B4. 256-276 (the C2bar -> C2dop glide): Brainy's FACE is CROPPED by the bottom edge.**
- *What:* at 264 only his brow and eyes show at the bottom edge. In 232-256 he is out of frame entirely, although C2bar promises "Brainy's
  upper body".
- *File:* story.ts C2bar / C2dop.
- *Fix:* raise C2bar's camera height and look point less (or widen the fov to about 56) so Brainy's head stays in frame. Alternatively,
  glide with Brainy entering from the side, never with his face cut at the edge.

**B5. 272-304 (C2dop): the WATERMARK sits on the song screen's gold frame and bulbs.**
- *What:* this breaks the "corner clear" rule. It's cluttered and hard to read.
- *File:* story.ts C2dop (`Br(0.2, 1.5, 1.4)`), checked with inWatermarkBrain.
- *Fix:* tilt or pull C2dop so the corner is plain wall, for example by dropping the camera 0.15 m. Alternatively, move the look point
  +0.15 m in x so the screen frame clears x < 560 px.

**B6. Partial marquee words on holds.**
- *What:*
  - 320-391 (C2food): "DOP" / "DUP" is cut by the top-right edge.
  - 552-626 (C4before): "DOPA" / "DOPAM" is cut by the right edge, including on "dopamine" 554.
- *File:* story.ts C2food, C4before.
- *Fix:* frame the marquee wholly in or wholly out. C2food: lower the look point, or move left until the marquee is off-frame. C4before:
  this is fixed together with A2 by widening to include the whole machine.

**B7. 577-626 (THE BEFORE! sign).**
- *What:* the red arrow points up-right at the DOPAMINE machine's corner, not at the chevron GAP between the playhead and the marker. Its
  pole is not visible, so the board floats across the left wall.
- *File:* body.ts BEF_C / BEF_ROT / beforeBodyAt.
- *Fix:*
  - Rotate the board so the tip lands on the chevrons (about +15 deg less tilt, the tip about 0.25 m up and left).
  - Show the pole rising from behind the screen frame (signs have poles).

**B8. 509-627 (THE TURN): THE CREW never appears.**
- *What:* CREW_L x = -1.75 and +1.85 are outside both C4party (56 deg, ~1.1 m half-width at that depth) and C4before. "Brainy and two crew
  beans party early" reads as Brainy alone.
- *File:* story.ts CREW_L (or C4party / C4before).
- *Fix:* move the crew to x of about ±0.95-1.05, at the room's sides but in frame, in front of the shelves. They must stay clear of
  Brainy's face and the BEFORE! board.

**B9. 392-509 (C3scan): the SCIENTIST is cut by the left frame edge.**
- *What:* her body is half off-frame. Her face is in, but only just (x of about 5-60 px at 0.4).
- *File:* story.ts C3scan / SCI_L.
- *Fix:* move SCI_L about +0.3 m in x, or pan C3scan's look point -0.2 m.

**B10. 392-509: BEAN lying reads as a jumble.**
- *What:*
  - His head is rotated about 110 deg, with the hair at the bottom right and the chin up. His blissful smile reads upside-down, like a
    frown.
  - His sleeve arm makes a big orange "O" loop over his chest with a yellow wedge.
  - The dome reads as a white beanie or pillow.
- *File:* cast_ch_chars.ts (the beanLie figure) and body.ts (the dome).
- *Fix:*
  - Turn the face toward the lens with at most about 30 deg roll, so the head top points right and up and the face is upright and
    readable.
  - Rest both forearms flat on the blanket.
  - Give the dome a visible teal ring rim (see B11).

**B11. 408 "scanned": the dome ring doesn't visibly LIGHT UP.**
- *What:* only the monitor's brain turns gold. The dome stays pale grey-white, and there is no scan band.
- *File:* lightfx.ts / body.ts scanner (scanAt.on / sweep).
- *Fix:* add an emissive teal ring (about 0.05 m thick) round the dome rim that turns on, settled ON 408, plus a soft moving band. It needs
  enough contrast to read at 0.4.

**B12. 400-509: the monitor's cartoon brain has a small pink rounded STUB hanging under it (the brainstem).**
- *What:* at phone size it reads as a drop or a tongue under a glowing blob. The brief bans drop and tube shapes.
- *File:* body_chart.ts (the monitor brain picture).
- *Fix:* remove the stem, or tuck it in as a short wide lobe drawn the same colour as the brain.

**B13. 640-692 (THE POPPER): the popper stays at CHEST height and the payoff is tiny.**
- *What:*
  - Brief: held at the shoulders and raised ABOVE his head on 668-678. In the render it never rises (brainyAt.raise only moves the wrist
    3 cm).
  - The pop on 681 is a few black tick lines plus about 15 small confetti dots that land over the sun disc.
  - The "excited" gag is weak at phone size.
- *File:* cast_ch_chars.ts:197-201 (hold / pumpL), fx.ts confetti.
- *Fix:*
  - Raise `hold` with Bz.raise to about -0.25 m (above the head, the mouth aimed up and away).
  - Double the confetti count and size, and add a bright burst star on 681.

**B14. 692-740 "early": the VICTORY DANCE doesn't read.**
- *What:* Brainy just stands with his gloves at his shoulders and a slight lean. There is no visible bounce (`up = ... * 0`), wiggle or
  spin.
- *File:* cast_ch_chars.ts:193-214 (`up = Bz.hop * 0.06 / BR5_SC * 0`; dance lean 0.07).
- *Fix:*
  - Restore the hop by removing the `* 0`.
  - Add an alternating arm pump and hip wiggle (2-drawing, on beatPh) and a little 360 card flip on about 700-712.
  - Brainy is small in C5meme, so the motion must be big.

**B15. 722-768 (FOLLOW): the long thin pole crosses in FRONT of BEAN's right ear cup, and it is drawn over his fist.**
- *What:* the board sits half over his head top. The brief says the gripping hand draws in front and the board is beside his head
  screen-right.
- *File:* cast_ch_bean.ts (sign draw order) / cast_ch_plan.ts gripArm / signCentre.
- *Fix:*
  - Draw the fist after the pole.
  - Move the grip out to about +0.22 m and up to chest-high, and make the pole near-vertical so it passes outside the ear cup.
  - Move the board further right, clear of the hair.

## C: nice to have

**C1. 0-75, frame 0: the scroll-stopper.**
- *What:* BEAN is mid-size (about 45% of the height), and the goosebumps are unreadable specks at phone size.
- *Fix:* push C1hook about 0.4 m closer, keeping the face below 0.37. Alternatively, make the bumps larger and fewer, with a white rim.

**C2. 0-154: the cup hand shows its PALM to the lens, with the fingers up flat on the ear cup.**
- *What:* it reads as a "hello" hand beside his ear, not a cup.
- *Fix (cast_ch_plan.ts cupArm):* turn it to the back of the hand with the fingers curled over the cup.

**C3. 63 "Goosebumps": he doesn't really STARE at his arm.** Only his pupils drop a little.
- *Fix:* tilt his head down about 10 deg and push the pupils down-left (hookAt.look) on 63.

**C4. 160 and 193-230: Brainy's faces.**
- 160 is an angry frown while pressing. 193-230 "proud" is a half-lidded smug or sultry look.
- *Fix (cast_ch_chars.ts expressions):* "happy" while pressing, and "proud" with open eyes and the chin up.

**C5. 360-391 "food": the burger and the note barely GLOW.**
- *What:* there are three small sparkles each and no gold halo. Brainy's brows are worried and sloped instead of a happy "see?" face.
- *Fix (fx.ts food glow, cast_ch_chars.ts):* add a soft gold halo disc behind each prop, settled ON 360, and happy brows.

**C6. 232-256: the captions ("the", "best", "of", "song,") sit on the reel window, which is busy.**
- *Fix:* raise the caption Y for shot 2, or frame the reels higher.

**C7. 509-514: the disco ball is off the top edge on the cut "Now".**
- *What:* it is half in at 512 and only fully lit by 516. The four stage-spot fixtures are never visible (only the floor pools).
- *Fix:* start C4party about 0.2 m lower in look, or drop the ball from 506. Put a visible spot head in a top corner (outside the
  watermark).

**C8. Shot 2/4: a thin brown rod sticks out of the upper-right wall at an angle and ends at the frame edge.**
- *What:* it reads as a floating box edge or pole (154-230 and 509-544).
- *Fix (sets_brain.ts):* end it on a bracket or remove it.

**C9. 392-509 (C3scan): the lower half of the frame is empty bed base and floor.**
- *What:* BEAN's face is small.
- *Fix:* lower the camera and push in about 0.5 m.

**C10. 660-714 (THE MEME).**
- *What:*
  - BOTH palms are raised (the brief wants ONE hold-on palm toward Brainy, the left hand staying on the cup).
  - The screen-right palm is cut by the right frame edge.
  - There is no visible lean or tilt AWAY from Brainy, so the meme reads but not instantly as "secondhand cringe".
- *Fix (cast_ch_plan.ts):*
  - Keep the left hand on the cup.
  - Raise only the right palm, at shoulder height toward Brainy.
  - Add a 0.1 rad head tilt plus a lean away (memeAt.lean is barely visible).

**C11. 720 and 766-790: BEAN's blend faces.**
- *What:* half-lidded eyes with a smirk read as sleepy or "stoned" (CALM top 0.28 + mixes).
- *Fix (cast_ch_plan.ts CALM):* top about 0.1, with softer brows.

**C12. 772-780: Brainy sinks behind the parapet.**
- *What:* his head is left resting on the coping with half-lidded eyes (a disembodied-head look) at 776. A blue arrow-shaped roof vent on
  the skyline (772-790) reads like a UI arrow.
- *Fix:*
  - Speed brainyAt.gone so he is below the coping by 774, or tilt him back as he drops.
  - Restyle the vent as a plain chimney (sets_roof.ts).
