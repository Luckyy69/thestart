# EARWORM QA: "Earworm" (EarwormShort), frames 0-742: the glitch review

Reviewer, report only (no code edited). Live comp EarwormShort (src/videos/earworm), main entry, with the hook text, captions and watermark ON.

What I checked:
- **157 stills at scale 0.4** (432x768): every 8 frames, every key word, and the cut pairs 102/103, 329/330, 443/444, 592/593 and 742/0.
- **26 in-betweens at scale 0.6:** 83-93 every 1-2 frames, 350-372, 380-397, 649-654 and 710-730.
- **40 stills at scale 1** (1080x1920). I zoom-cropped:
  - every hand: BEAN in the hook, the point, the yank, the chew, the meme, FOLLOW and the settle; the worker at 216-300; the singer at
    490-592;
  - the watermark corner in every place;
  - the loop faces.

The stills are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the render).
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Passes:**
- **Frame 0 is a strong scroll-stopper.**
  - BEAN is big, centred and whole, annoyed, with his palms on his temples (elbows out) and the twitch lines on his LEFT eye.
  - The bold ♪/♫ ring sits round his head.
  - The hook is crisp ("HEAD?" yellow). The hair top is at about .384 and the ring top at about .40 (both below .37 CLEAR).
  - The hook is fully on at 0 and fades out by 75. It never covers his face.
- **The loop 742 -> 0 is seamless.** Pose, camera, palms, the ring and the door all match; only the hook overlay and the twitch phase
  differ.
- **The four hard cuts are clean** (102/103 is the ring -> record match cut).
- **The 352 light change has a visible cause.** The door swings open, the bulb is lit inside the pantry, and the warm flood spreads over
  the floor (355-372) in the same frame. There is no hard shaft edge.
- **The worker is clean.** The RIGHT fist sits on the cap rim (216-247), the free hand is an open palm, and the flop (290-330) has open
  hands out at his sides.
- **The meme reads.** Both lids are half-down and smug, the side chew works, the round pink bubble grows 600-618 under the nose (never
  over the eyes), the POP is on 619, and the grey notes pop like soap bubbles.
- **Text and the corner:**
  - "99%" is about 7 % of the frame height and readable. Its red flash works.
  - No misspellings: SONG STUCK / IN YOUR / HEAD?, REPEAT, 99%, FOLLOW.
  - The watermark corner is clear in every place. The stage horn ends just under the corner (see C).
- **Safety (otherwise clean):**
  - The notes are glyphs: no tails, worms or tubes. The gum is round. There is no tongue.
  - The mouth stage reads as a cute theatre (velvet, plank stage, teeth as a white balcony row).
  - No hands at the crotch on BEAN or the worker.

## A: must fix

1. **85 (84-86): a ONE-FRAME UPRIGHT-DIGIT FLIP beside BEAN's face (the return from THE POINT).**
   - At 85 his RIGHT arm (screen-left) inverts: the forearm stands vertical beside his cheek, with a single long rounded digit/forearm
     shape pointing UP and the hand folded at the bottom.
   - At phone size this reads as a raised single finger, or a long upright skin-coloured shape, next to the face.
   - At 86 the arm snaps out flat and stretched to the frame edge with no hand visible. At 88 it is back on the temple.
   - It is also a 2-frame pose snap (84 point -> 85 flip -> 86 stretched).

   *Cause:*
   - cast.ts:318-321 (c): `mixArmS(mid, P1, ...)` / `mixArmS(T0, mid, ...)` blends the elbow through a flip.
   - Shot 1 has no `safeTurn` (shots 3 and 5 have one).
   - Also, `mid`'s rest/clutch hand mix flips the hand at the half-way point.

   *Fix:*
   - Wrap the shot-1 RIGHT arm in `safeTurn(A, 1)`.
   - Route the return (82-90) as point -> an OPEN palm low OUT at his side (shoulder height or below, outside the body line) -> temple, over
     at least 8 frames, blending all four fingers together (never through `clutchH`).
   - Zoom-check 80-92 frame by frame.

2. **490-593: THE GUMMED MIC sits at the SINGER'S BELLY / HIP, and he strains and tugs at it (the mouth-interior stage).**
   - The mic head is at his waist, not his chest (MIC_C y .68 against a SINGER_SC .6 card). From 494 the splat becomes a lumpy, lobed,
     hot-pink blob over his belly and hip front.
   - His gripping hand is hidden behind the blob. At 510-526 his face screws up red and straining while he "tugs" on it.
   - At phone size this reads as a pink fleshy lump at the crotch being pulled. It is the worst possible read in the stage the brief says
     must be cute and theatrical.

   *Owners:* story.ts MIC_C / MIC_L (lead), body_ewstage.ts Gum splat lobes + MicStand (b), and the cast_ew_chars.ts:254-262 grip + tug
   (c).

   *Fix:*
   - Lead: raise MIC_C to the singer's chest/chin on screen (about y .9-.95 at SINGER_SC .6), so the ball sits just below his mouth (the
     brief: "the mic at the singer's CHEST").
   - b: make the splat ONE smooth round wrap centred ON the mic ball, with no side lobes. Use fewer and smaller round drips, and never
     "settle BELOW the mic head" (body_ewstage.ts:115).
   - c: draw the gripping RIGHT hand IN FRONT of the gum, at chest height. Tug sideways/OUT through his side, never downward. Keep the
     straining face only while the hands are above his chest line.
   - Re-check 486-593 every 4 frames at 0.4.

3. **56-84: THE POINT doesn't read (the one specified point).**
   - The index is foreshortened straight at the lens into a pale round disc in front of his chest centre. The hand crosses to the
     body centre, and there is no visible thumb or diagonal.
   - At 0.4 it reads as a knob or ball on his shirt, not "try this". It also breaks the brief's "out at his side at chin height, on a
     diagonal".
   - (It is not obscene, but the safety contract asks for this exact pose.)

   *Owner:* cast.ts:89 `pointArm` (target `[S+0.08, S+0.14, 0.4]`) and POINT_H (c).

   *Fix:*
   - Move the hand target OUT to his right side at chin height (x about S - 0.25 UM, y about S + 0.05 UM, z about 0.25 UM).
   - Aim the index on a 30-40 degree diagonal toward the image centre, with the thumb up and visible and three fingers curled.
   - Check at 0.4 that the index silhouette is at least 2x its width.

## B: should fix

4. **86: two mouths are stacked.** The knowing smirk and the frown cross-fade into a dark smudge.
   *Owner:* cast face mouth blend (c).
   *Fix:* swap the mouth shape on one frame inside the arm move, or cross-fade over at most 2 frames with the outgoing mouth at alpha <
   0.3.

5. **349-356: the door yank has NO CONTACT, and the forearm stretches.**
   - BEAN's LEFT fist hangs about 60 px short of the door at 350-352 (there is no knob on the visible left edge).
   - The door flies open on its own at 353.
   - At 355 the arm is shot out straight, with the bare forearm about 2x the sleeve length.
   *Owners:* body.ts pantryAt.handle vs PANTRY_HANDLE (b; the knob is drawn on the hinge side?), cast.ts:332 `gripOn` (c).
   *Fix:*
   - Put the knob on the opening (left) edge exactly at pantryAt.handle, and have the fist ride it 349-354.
   - Clamp the reach (forearm <= 1.1x the upper arm) and let go by 354 with an eased bend.

6. **380-399: THE GUM SHAKE + PELLET happen during the glide, at WAIST height, and the pellet lands on his NOSE.**
   - The pack is held at hip level (the spec says chest), and the shake (384-390) is on a moving camera.
   - At 397 the pink pellet sits right on the red nose (a nose read).
   *Owners:* cast.ts:335-337 `chest` target (c), fx pellet arc (c), C3turn -> C3chew glide timing (lead).
   *Fix:*
   - Raise `held` to real chest height, beside his left shoulder.
   - Land the glide by 382, so the shake is on a still camera.
   - End the pellet arc into the open mouth, below the nose. The last 3 frames should come from below or the side, never through the
     nose.

7. **396-444: C3chew: long noodle forearms hang to hip level.** The bare forearms are about 2x the sleeve, with the screen-left hand dangling beside the thigh, close to the hip
   front. This is the GLOW B7 lesson again.
   *Owner:* cast.ts `restArm` (c).
   *Fix:* clamp the forearm to <= 1.1x the upper arm, bend the elbows out, and keep the hands clearly outside the hip line (or move the
   empty hand to the chest).

8. **407-443: the notes DON'T go grey after the CHOMP.** At 416 and 443 the ring is still fully saturated pink, green and blue. Only a white
   chomp puff shows, so the twist "chewing blocks it" has no visual on "gum".
   *Owners:* fx.ts ring colour vs notesAt.grey / muffle (c); check story notesAt.muffle from 407 (lead).
   *Fix:* a flinch squash on 407, then lerp each note to EW_PAL.noteGrey (grey >= .7 by 420) with a droop.

9. **127-152: the SLICE glow is detached from the slice.** A soft yellow light blob drifts round the record on its own:
   - at 132 to the left of the slice;
   - at 144 lower right;
   - at 152 lower left.
   It reads as a second light. Also, the needle is not on the slice on "tiny" (127-132); it only reaches it at about 144.
   *Owners:* lightfx_place.ts slice glow (a: wrong angle or direction against jukeboxAt.sliceA), body_ewjuke.ts needle (b).
   *Fix:* drive the glow from the same `sliceA` as the wedge (same sign and offset), and park the needle ON the slice from 127.

10. **172-194: "REPEAT" is about 4.5 % of the frame height in C2button** (the brief asks for at least 6 % on 179). The cap reads, but the
    word is small.
    *Fix:* the lead pushes C2button about 20 % closer, or b scales the lettering 1.35x on the cap.

11. **644-706: the FOLLOW sign is about 3.5 % of the frame height** (the brief asks for at least 6 %). It is crisp, but too small at phone
    size in the wide C5follow.
    *Fix:* scale the sign board about 1.8x (cast.ts smallSign / SIGN_*), or push C5follow in (BEAN is only about 25 % of the frame).
    Keep it beside the head, off the face.

12. **552-558: the mic bubble doesn't come OUT OF THE MIC.**
    - At 556 a big translucent pink disc floats screen-left of the mic, detached from it and cropped by the left frame edge. 552 shows
      nothing.
    - "He tries to sing: a bubble" is lost.
    *Owners:* body_ewstage.ts bubble centre (b), C4singer framing (lead).
    *Fix:* grow the bubble FROM the mic ball (its centre offset along the mic's facing at most 1 radius), from 552, to about 12 % of the
    frame height, fully in frame. Keep the pop 558 at the same centre.

13. **444-506: the "inside the mouth" read is weak in C4stage.**
    - The singer is about 15 % of the frame height, far right and half behind the curtain.
    - The teeth read as balcony seats, and the lips aren't visible. At phone size it reads as "a theatre", not "his mouth".
    *Fix:*
    - Lead: frame C4stage so the upper-teeth arch + the parted lips + the sun gap are in the upper third.
    - a: give the teeth a clear tooth shape (rounded tops, a gum-pink band) and show the lip curve round the opening. Keep it cute and
      non-anatomical.

14. **0-103 (and 714-743): the kitchen has no visible light source.**
    - C1hook shows no window, no sun disc and no warm feathered strip or long shadows. The room is an even dusky yellow under a lilac
      ceiling.
    - Rule 3 ("every set has a VISIBLE light source", sun strip across BEAN) fails in the most-watched shot.
    *Fix:*
    - a: put the feathered sun strip across BEAN's legs and the floor, with long shadows toward screen-right.
    - Lead: optionally nudge C1hook so the window frame edge enters screen-left (below the watermark band and below the hook band).

## C: nice to have

15. **0-85: the ring notes sit ON his temple fingers.** The glyphs and the splayed fingers merge into one busy cluster. Move the ring
    radius out about 10 %, or put the near-side notes behind the hands.
16. **103-127: 24 frames of a dark, featureless record** before the slice lights. Add a faint groove sheen or a subtle spin streak so the
    match cut keeps energy.
17. **256-264: "99%" pops up green about 19 frames before "finish".** Keep the bar climbing (95..98 %) and land "99%" ON 283. Also verify
    the 258-262 pop-in scales from 0.
18. **619: the popped bubble fragments sit as pink ovals at his cheeks**, like extra ears or blush. Make them small round droplets flying
    out, plus the skin snapping back onto the lips.
19. **700-706: the POOF.** The board vanishes but the pole stays full length under the cloud, then disappears. Shrink the pole with the
    board.
20. **444-506: the stage horn's pipe ends at about y 230/1920**, just under the watermark corner (128-240). Give it 40 px more clearance.
21. **C2wide (208-330): the jukebox is cropped at the left edge, and the worker is small (about 10 % of the frame height).** It is fine
    for the gag, but a 5 % wider or right-shifted frame would land the whole jukebox.
