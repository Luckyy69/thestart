# ITCH QA: "Contagious Itch" (ItchShort), frames 0-728: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp ItchShort (src/videos/itch, main entry) with the hook
text, captions and watermark ON.

What I checked:
- **146 stills at scale 0.4**: every 8 frames 0-728, plus every key word (26, 58, 90/96, 111/117, 130/136, 169, 180, 210-255, 318, 349,
  378, 384, 410, 422, 436, 445-455, 478, 482, 496/497, 518-522, 541, 550, 575, 597, 604/614/621, 638, 646, 684-698, 704, 718, 722) and
  the cut and loop pairs 207/208, 289/290, 586/587 and 728/0.
- **94 stills at scale 1**, zoom-cropped:
  - BEAN: the reach, lower and fold 0-60; the strain fists 169-207; the slow clap 597-636; FOLLOW 638-642; the POOF, settle and loop
    696-728.
  - The stranger: the three scratches 84-152.
  - The row: 208-280.
  - The operator: levers 384-437; trot, stamp and shrug 455-575.
  - The detective: silhouette 437-445; magnifier and shrug 455-575.
  - Brainy: whistle, wave and hop 597-690.
- I also read the darken() and magnifier code in cast_it_chars.ts, and the STAMP_C, C1feel and C3turn notes in story.ts and body.ts.

The stills are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the render).
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 4 A, 14 B, 11 C.**

## Passes
- **No obscene hand pose found.** I found no lone upright finger in any frame or in-between I checked at scale 1:
  - BEAN's reach is an open hand with all four fingers together. His strain fists, clap palms (flat, fingers together) and FOLLOW grip
    are all safe.
  - The stranger's head claw, the row's claws and the operator's knob grips are safe.
  - Brainy's wave is a 4-finger open hand.
  - The post-POOF empty fist (694-702) is a plain fist (see C9).
- **No tongue anywhere.** The yawns are round black "O"s, Brainy's whistle is a small pucker and the meme mouth is a flat line.
- **No bug or worm fx.** The ripples are round rings, the itch lines are zigzags and the puffs are round. But see B13 for the elbow
  icon.
- **Spelling matches fx.ts:** YOU'RE ABOUT / TO FEEL / ITCHY, ITCH, SCRATCH!, BODY SCAN, NO BUG, NO RASH, NOTHING, FOLLOW and the
  captions. There are no brands or UI chrome.
- **The hook** is fully on at frame 0, has three lines and fades out by 75. BEAN's face sits below it. The captions are off until 50.
- **Frame 0 is a strong scroll-stopper:** a big centred BEAN, one wide eye and one squinting eye, a wavy mouth, itch lines and a bold
  yellow "ITCHY".
- **The hard cuts are clean** (207/208, 289/290, 586/587): no black frames and no 1-frame pops.
- **The loop 728 -> 0 is seamless.** The pose, the hand, the eyes, the itch lines, the camera and the light all match. Only the hook
  overlay differs.
- **THE TURN 445 has a visible cause.** The lamp swings in 445-449, the cone glows 449, and the room drops to blue 451-455. The cone is
  feathered, with no hard shaft. (But see B8.)
- **The watermark corner is clear** on every sampled frame. At 422 the dome rib stops just above the icon (C10).

## A: must fix

**A1. 384-437 (C3hq, the lever pulls): the operator grabs the middle lever's red BALL KNOB with both hands in front of his lower belly,
and the black stick rises from the console straight up in front of his crotch line.**
- *What:*
  - 400 is the worst frame: both fists clasp the ball at his belly, with the shaft going down into the console top just below his hips.
  - 384-392: the side pulls also put the knob at belly height. The far-lever reach stretches the forearm across his body.
  - At phone size the centre lever reads as phallic.
- *Files:* body.ts leverKnobAt / LEVER_L / CONSOLE top (b); cast_it_chars.ts the operator lever block, about line 389 (c); story.ts
  OP_L (lead).
- *Fix:*
  - Put the knobs at his CHEST/SHOULDER height: raise the console top by about 0.15 m, or seat him lower (a stool), or set the levers on
    the console's back edge angled AWAY from him (pull toward the shoulder).
  - Never use a two-hand grip on the centre knob in front of the body. Pull with one hand from the side, and put the other hand on the
    console edge.
  - Re-check 384, 392, 400, 410, 420 and 437 at scale 1.

**A2. 455-586 (C3scan): the detective's MAGNIFIER comes out of a long tan "banana" arm whose hand sits at his BELT/HIP, with the long
wooden handle rising diagonally from the hip to the lens.**
- *What:*
  - 482-545: the shoulder-to-hand arm curves down to the hip (forearm about 1.4 x upper arm), and the hand sits at belt height.
  - 555-586 (the shrug): the hand drops further to the hip, and the handle angles up from there.
  - It is a long rod with a round end at hip height on every frame of the scan. It also breaks "no long arm curves".
- *Files:* cast_it_chars.ts the detective arms, magnifier draw and lensTarget (lines 342, 438-470) (c); body.ts scanBodyAt.armPt (b).
- *Fix:*
  - Hold the magnifier at CHEST/SHOULDER height with a bent arm (the clamp forearm >= 0.7 upper arm also needs forearm <= 1.0 upper
    arm). The hand must stay above his belt + 0.25 m.
  - Shorten the handle to about 0.6 x the lens diameter, and point it DOWN-OUT from the lens (the hand is below the lens but above the
    chest line).
  - In the shrug, pocket or lower the magnifier: scale it to 0 or tuck it under the folded arm, then do the palms-up shrug at chest
    height (see C8).
  - Re-check 470, 488, 496, 518, 545, 560 and 575.

**A3. 128-156 (C1bench and the glide): the stranger's "over the shoulder" scratch reads as a yellow SAUSAGE/club standing up beside his
head.**
- *What:*
  - The raised upper arm is a fat rounded yellow tube pointing up-left with a round tip.
  - The hand dangles IN FRONT of the shoulder, not behind it, so the scratch spot (the upper back) never reads.
  - At 148-156 the glide crops him to just this upright tube + hand at the frame edge, which makes it worse.
- *Files:* cast_it_chars.ts the stranger's RIGHT arm, about lines 221-240 (c); story.ts scratchAt / strangerSpotAt (lead).
- *Fix:*
  - Elbow UP and BACK, beside the head (behind the head plane, z -0.08). The forearm drops BEHIND the shoulder so that only the claw's
    fingertips peek over the shoulder line.
  - Show the bent elbow as a clear angle, not a dome.
  - Keep the arm down to the rail before the glide starts (by 140), so he never leaves frame mid-pose.

**A4. 518-537: "NO RASH" is unreadable ON its key word "rash" 518, and only "NO RAS" until about 537.**
- *What:*
  - The stamp head, the operator's hand and the slam ticks cover it for about 20 frames, not the 3 the brief expected.
  - At 518-520 the stamp is also held horizontally at the operator's mid-torso, pointing at the chart.
- *Files:* body.ts CHART_STAMPS.rash (b); cast_it_chars.ts the stamp lift-off (c); fx.ts slam ticks (c).
- *Fix:*
  - Raise the rash spot to about y 1.12 (beside BUG, not under it), so the stamp lands at chest height.
  - Lift the stamp clear within 2 frames of the slam: 518 contact, 520 the stamp above the word, 522 back at the shoulder.
  - Draw the slam ticks OUTSIDE the imprint rectangle.
  - Check that "NO RASH" is fully legible at 519-521.

## B: should fix

**B1. 208-290 (C2row): the row's folded arms sit at their LAPS/lower bellies, not high on the chest.**
- *What:* purple, green and blue at 208-232 have the fold just above the thighs (the hands at the lap line).
- *File:* cast_it_chars.ts foldArm Wm(S, ..., 0.165/0.195, ...) (c).
- *Fix:* raise the fold target by about 0.08 m so the wrists sit at the armpit line. Check 208 and 232 at scale 1.

**B2. 208-255: the domino chain doesn't read at phone size.**
- *What:*
  - The five beans fill only the middle third of the frame (faces about 5 % of the width), and the bottom 40 % is empty gravel path.
  - The 210 (far, head) and 222 (arm) scratches are invisible, and the row ripples are tiny.
  - Only the 238 head scratch and the 255 yawn read.
- *Files:* story.ts C2row (lead); fx.ts row ripple size (c).
- *Fix:*
  - Push C2row in about 25 % and lower the look-at so the bench fills 55-60 % of the height. Keep all five heads whole.
  - Make the row ripples about 2x bigger.
  - Make the far scratches bigger: the claw higher, elbow out.

**B3. 227-244: the green bean's raised neck-scratch arm is semi-transparent (a ghost sleeve), and the far pink bean is veiled by haze.**
- *What:* at 222-280 the far pink bean's face is washed out.
- *Files:* cast_it_chars.ts the row scratch arm alpha / NOINK order (c); lightfx (a) haze depth.
- *Fix:*
  - Draw the arm at full opacity.
  - Exclude row cards from the haze veil, or cap the haze at 0.15 on characters.

**B4. 80-160 and 646-704: BEAN's folded arms and resting forearm sit across his mid/lower belly.**
- *What:* in C1bench the fold is just above the lap. After FOLLOW his LEFT forearm lies across the belly for about 60 frames.
- *File:* cast_it_bean.ts / cast_it_kit.ts the fold and settle targets (c).
- *Fix:*
  - Fold HIGH: the wrists at the armpit line.
  - From 646 put the left arm on the back rail or the armrest top, as the brief says.

**B5. 111-127: the stranger's "elbow" scratch reads as folded-arm rubbing.**
- *What:* the scratched arm is horizontal across the chest, and the claw is on the forearm. The brief asks for the elbow UP at shoulder
  height.
- *File:* cast_it_chars.ts the elbowUp arm (about line 224) (c).
- *Fix:* raise the left elbow to shoulder height, out to the side (the hand behind the head), and put the right claw on the elbow
  point.

**B6. Faces cropped in glides.**
- *What:*
  - 72: BEAN's face is cut by the left edge.
  - 72-80: the stranger enters half-cropped at the right.
  - 148-156: only the stranger's arm and a cheek sliver show.
  - 416-424: the detective's face is cropped bottom-left.
  - 464-472: the operator enters half-cropped at the right.
- *File:* story.ts glides C1hook -> C1bench, C1bench -> C1feel, C3hq -> C3turn, C3turn -> C3scan (lead).
- *Fix:*
  - Widen the mid-glide FOV by about 10 %, or route the glides so the edge characters are fully in or fully out.
  - Trot the operator in from behind the easel instead of from the frame edge.

**B7. 160-208 (C1feel): the stranger is not in frame at all.**
- *What:* the brief asks for "the stranger whole behind-right". The frame is BEAN alone.
- *File:* story.ts C1feel (lead).
- *Fix:* shift the camera about 0.35 m screen-left or widen it a touch, so the stranger (blissful, small) sits whole at the right
  third, behind BEAN's shoulder.

**B8. 410-456 (C3turn): the turn frame is incomplete.**
- *What:*
  - The lamp sits top-RIGHT and is cut by the frame edge from 447 to 456, so its "click on" is half off-screen.
  - The frozen operator is not in the frame (story.ts C3turn asks for him).
  - Before the lamp, the detective is a solid black cut-out (darken 0.82) standing in a well-lit purple room 416-447. That reads as a
    rendering error, not as a "dark corner".
- *Files:* story.ts C3turn (lead); cast_it_chars.ts darken k (c); lightfx (a) corner shadow.
- *Fix:*
  - Frame the lamp head fully in, at the top-left, as the story notes say, with the console + operator at the right.
  - Lower darken to about 0.55 and add a real shadow pool on that corner (a local light drop) so the silhouette has a cause.

**B9. Labels are below 6 % of the frame height.**
- *What (measured at 0.4):*
  - "ITCH" about 4.7 %.
  - "SCRATCH!" about 4.3 %.
  - "BODY SCAN" about 5.4 % per line.
  - The stamp letters about 4.5 %.
  - "FOLLOW" about 4 %.
- *Files:* body.ts drawPlate sizes / CHART layout (b); glyph.ts drawStamp (lead); cast.ts signAt (c).
- *Fix:* scale the letter heights to >= 6 % (about 115 px at 1920): bigger plates, tighter padding, or push the cameras in.

**B10. "NO BUG" and "NOTHING" are partly covered on their holds.**
- *What:*
  - 496-497: "NO*UG", with the stamp head and ticks on the B.
  - 504-530: the G is under the operator's hand or stamp.
  - 552-586: the magnifier lens sits ON "NOTHING" (it reads "NOT[lens]ING").
  - "NOTHING" also overprints both earlier stamps.
- *Files:* cast_it_chars.ts the stamp lift and lensTarget during the shrug (c); body.ts CHART_STAMPS (b).
- *Fix:*
  - Lift the stamp off within 2 frames.
  - Keep the lens off the stamp rectangles after 541.
  - Place "NOTHING" across the empty lower half so it doesn't cover BUG/RASH (or let it cover them deliberately, at full contrast).

**B11. 514-520 and 550-586: the operator's stamp is a problem in two places.**
- *What:*
  - Its long silver telescopic handle runs vertically across his face during the shrug (it covers his nose and eye).
  - At 514-520 it is held horizontally from his mid-torso.
- *File:* cast_it_chars.ts the stamp hold in the shrug (c).
- *Fix:*
  - Collapse the telescopic handle after 541.
  - Hold the stamp at his shoulder (handle up, beside the head) or rest it on the crate.

**B12. 589-637: THE SLOW CLAP meme is half there.**
- *What:* BEAN keeps his head frontal and only slides his pupils screen-right, so it reads as the banned SIDE-EYE, not "turns his head
  3/4 to Brainy".
- *File:* cast_it_bean.ts memeAt.turn head yaw (c).
- *Fix:*
  - Turn the head about 30° to screen-right on 589-597 (3/4 view), with the eyes centred in the head toward Brainy.
  - Keep the flat mouth and half lids.

**B13. 290-445: the switchboard's "elbow" icon is a green bent TUBE with a round knob end.**
- *What:* at phone size it reads as a worm or a tube.
- *File:* body.ts boardBodyAt panel icons (b).
- *Fix:* draw a sleeved bent arm with a visible hand (a mitten), or replace it with a simple bean figure pointing at its own elbow (a
  red tick on the elbow).

**B14. 638-641: FOLLOW rises in cut by the left frame edge ("OLLOW"), on a long, straight, stretched teal arm.**
- *Files:* cast.ts signAt (c); story.ts C4meme (lead).
- *Fix:*
  - Pop the sign in from scale 0 at its final position (screen-left, fully in frame).
  - Bend the arm: the forearm should be no longer than the upper arm, with the fist beside the head.

## C: nice to have

**C1. 0-50 / 718-728: frame 0's frozen hand reads as an open "hello/hand to ear" rather than a reach to scratch.**
- *What:* the RIGHT hand along the rail is cut by the left edge.
- *File:* cast_it_kit.ts reach pose (c).
- *Fix:* curl the fingertips more (curl 0.65, so it reads as the claw), and frame the rail hand in or fully out.

**C2. 26: the twitch hair-spikes poke up into the bottom of "ITCHY".**
- *File:* cast_it_bean.ts jolt spikes (c).
- *Fix:* cap the spike height so it stays under HOOK_CLEAR_Y .37.

**C3. 117 and 136: the landing ripple sits over BEAN's eye.**
- *File:* fx.ts / story.ts rippleAt landing point.
- *Fix:* land the ripple on the top-back of the head, 0.1 m above the brow.

**C4. 168-207: the strain mouth is pink pursed lips, which reads a bit "kissy".**
- *File:* cast_it_bean.ts strain mouth (c).
- *Fix:* use a clenched flat line with teeth, or a wavy grimace.

**C5. 290-410: the captions overlap the lower-right corner of the "SCRATCH!" plate.**
- *Files:* Itch.tsx CAP_Y for shot 3 (lead).
- *Fix:* move the caption above the console, or shift the plate.

**C6. 470-480: the magnifier lens passes over the detective's own eye.**
- *File:* cast_it_chars.ts lensTarget (c).
- *Fix:* clamp the lens outside his head silhouette.

**C7. The BODY SCAN figure's arm and the monitor replay's arm are long stretched tubes.**
- *What:* the chart figure's blue arm is about 1.5x its torso height, straight. The monitor stranger's arm is a long yellow L.
- *Files:* body.ts scan figure / monitor replay (b).
- *Fix:* shorten both to normal proportions, with a visible bend at the elbow.

**C8. 550-575: the detective's shrug is arms hanging out to the sides, not palms up at chest height.**
- *What:* Brainy's arm curls across its own face at 662.
- *File:* cast_it_chars.ts (c).
- *Fix:*
  - Do a palms-up shrug at chest height.
  - End Brainy's wave with the hand going down, beside its body.

**C9. 694-702: after the POOF, BEAN holds an empty raised fist beside his head.**
- *What:* it reads as a salute. It is not unsafe.
- *File:* cast_it_bean.ts settle (c).
- *Fix:* open the hand as the sign poofs, then lower it.

**C10. 418-424: a dome rib descends to just above the watermark icon.**
- *Files:* sets_brain.ts ribs / story.ts glide (a / lead).
- *Fix:* keep the ribs out of x < 560, y < 320 (inWatermarkBrain), or lower the look-at during the glide.

**C11. 455-586: both HQ characters stand on wooden crates.**
- *What:* it is readable, but it looks like staging rather than a gag.
- *Fix:* optional. Hide the crates behind a low desk, or keep them and add a step-up beat on 470.
