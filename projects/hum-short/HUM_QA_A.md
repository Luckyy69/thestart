# HUM QA A: frames 0-480 (reviewer A, report only)

Rendered from src/videos/hum at scale 0.4: 72 stills (every ~8 frames, plus dense sampling at 0, 24-38, 44-74, 73-104, 193-254, 355-372 and 430-480).
Frame coordinates below are at 432x768 (scale 0.4). Ranked by severity (A = must fix, B = clearly hurts the read, C = polish).

## A

1. **73-81: the caption "Pinch" never shows.** It flashes for about 1 frame (72.6-74), then 74-81 has no caption until "your" at 82.
   Cause: Hum.tsx CAP_WORDS. "Pinch" starts at 73.5, before the CAP_Y boundary at 74, so the hang trim sets e = 74/30 - 0.501, which is before its start. The 74 switch is not in a word gap (the gap is 68-73.5).
   Fix: drop the redundant [74,194] CAP_Y split (it is 0.88, the same as 0-74), or snap words that start within 1.5 frames of a CAP_Y boundary to that boundary, as CUTS already do. A node check of all boundaries shows "Pinch" is the only word affected.

2. **251-256: the match cut lands on a frame you can't read.** The lower half is a big wooden plank (the outside ledge) seen from above. The "nostril doors" read as two pink slippers under gold domes. There is a pink haze band at y≈300, and from 251-262 a character torso in a green jacket sits at top-left, behind the watermark. The position roughly matches (the nostrils at y≈355 on 250, the doors at y≈380), but the size and the read don't: nothing says "nostrils", so the cut feels like a jump into a random room. 251-254 is also nearly frozen, because the pull-back eases in.
   Cause: story.ts C4in (cam Hh(3.6,2.98,0.55) -> Hh(2.1,2.86,-0.45)) looks down and across the GERM_LEDGE plank (y 2.62) at the doors from front-right and below.
   Fix: put C4in square on to the doors at door height, above the ledge (e.g. cam Hh(2.9,2.98,0.2) looking at NOSTRIL_L), and frame the two doors at the size of frame 250's nostrils (two dark ovals ≈ 45 % of the width). Hide or shorten the ledge plank for 251-262. Give the doors a dark nostril-hole inner read. Keep the top-left corner clear: move the green-jacket figure or the camera.

3. **≈82-86 (seen at 84): the flick arm stretches to about twice its length.** It reaches from BEAN's shoulder across his chin and face, out of frame at the top-right, chasing the flying peg. It reads as a rubber-limb glitch.
   Cause: cast.ts / cast_p3.ts. The pluck/flick hand target follows pegSt().P with no reach clamp.
   Fix: clamp the wrist to the arm length (≈0.55 m from the shoulder), release the peg at full reach with a wrist flick, and keep the arm on his own side of the face.

4. **88-233: the PINCH doesn't read as a pinch.** It is a fist with the index finger standing beside the nose, which reads as "shh" or nose-picking. The red nose bulb stays fully visible and round, the thumb isn't on the other nostril, and the fist covers the mouth, so "mouth shut + cheeks puff" is partly hidden. This is THE viral instruction.
   Cause: cast_p3.ts pinch hand drawing/pose, and cast_nb nbHead nosR/nosL "pinched" not visibly squeezing.
   Fix: thumb and index visibly on either side of the nose, the nose squashed narrow (pinched -1 visible), the hand rotated so both fingertips silhouette against the face, the palm below the mouth line so the shut mouth shows.

5. **198-236: the dying note doesn't read.** It is about 3.5 % of the frame height and sits at the right edge (x 380-425), half against the clothes pole. It flops into the bottom-right corner (228), and "plip" (236) is on the edge. A key read (needs ≥ 4 % and centred) is lost.
   Cause: fx.ts ~227-245. hover = out0 + B.R*0.3 pushes it screen-right toward the pole and the edge, sz 0.14.
   Fix: emit it up and toward screen centre, over the clear sky between the face and the pole. Raise sz to ≈0.22, and make it land on the rail top (in frame) rather than the deck corner. Put the coughs and "plip" left of the pole.

6. **436-480: the giant peg (the clamp) leaves the frame after the glide to C4cheek.** At 440 only the corridor pile shows; from 449 the nose tower and the peg are fully out (only a stub plus a strut at the right edge). The cause of the cheek puff is not visible while the cheeks puff (known risk, confirmed).
   Cause: story.ts C4cheek (cam Hh(0.55,2.45,5.4), target x 0.6).
   Fix: pull C4cheek back and right (e.g. target Hh(1.0,2.75,0), z 6.2) so the clamped nose tower and the peg jaws stay in frame with the cheek balloon. Or add a background-gag pass where the peg's tail stays visible top-right.

## B

7. **0-40: the hook framing is weak for a scroll-stopper.** The back of BEAN's head and his body are cut by the left edge. A huge foreground clothes pole eats the right third. The hero peg on the line is at or past the right edge (≈2 % of the height, barely visible at 0), so the jiggle (14-20) and the launch (20) happen off-frame, and the peg enters from the top-right corner at 24. The notes are small (the biggest ≈4 %).
   Cause: story.ts C1hum (cam Ho(0.85,1.3,2.5), target Ho(0.25,1.15,0)); the pole position in sets_home.
   Fix: widen or retarget (e.g. cam Ho(1.05,1.35,2.95), target Ho(0.45,1.2,0)) so the whole head is in and PEG_HOME sits at about 75 % of the width. Move the pole out of the near foreground. Make the notes about 30 % bigger.

8. **52-72: the "Try it." point isn't the big lens point.** At 52-60 the hand is a smallish fist low-left at chest height (the finger is end-on and doesn't read). The drawing pops between 60 and 66. From 66-72 the index points up-left across his own cheek, not into the lens. The tick lines are only present 56-60. It is not big, foreshortened or centred.
   Cause: cast.ts / cast_p3.ts pointAtViewer target and hand drawing swap.
   Fix: aim the fingertip at the camera position, extend the arm toward the lens (forearm foreshortened, hand ≈ 18-22 % of the width, centred under the face), swap the hand drawing behind motion lines at k 0.5, and hold the ticks to 70.

9. **52-80: the peg front-on reads as a brown "V" blob between his eyes, and the pluck reads as an eye-poke and face-palm.** At 73-74 the returning index finger lands on his eye. At 77-80 the palm covers his eye and the peg (the peg pokes out above the hand).
   Cause: cast_p3 pluck path; props_peg on-nose orientation when BEAN faces the lens.
   Fix: give the peg a slight 3/4 yaw on the nose so its silhouette stays readable front-on. Bring the hand in from below or the side, under the eye line, gripping the peg's tail so the peg stays visible.

10. **251-480: "ON AIR" is readable from the first head-house frame.** The red-ish letters are readable at 262, 272, 355-449. That spoils THE TURN, where the lamp lights at 546.
    Cause: props.ts ~270. The unlit lamp colour multiplier (0.42, 0.36, 0.38) leaves the text legible.
    Fix: unlit ≈0.12-0.18 and greyed (letters ≈ the box colour), or a hinged cover over the lamp until 546.

11. **272-480: the bellows are small, dark brown triangles** at the bottom (x 45-130, y 580-640 at 272) and don't read as lungs or bellows (known risk, confirmed).
    Cause: sets_head / body.ts bellows material and scale.
    Fix: warmer, brighter leather with highlights, about 1.5x bigger, and a visible pump squash (with puff ticks) on every breath.

12. **279-440: the air beans, the mouth-door try and the pile are too small to read at phone size.** The beans are ≈2-3 % of the height. The mouth-door rattle (326-336) is a 15-px bean at the lips. The pile (368-440) is a grey lump.
    Cause: body_air.ts bean size (~0.22 m) at C4house distance 7.6 m.
    Fix: beans ≈0.3 m. Stage the mouth try on one hero bean at 2x scale with rattle ticks. Bring C4clamp closer on the pile, or make the pile beans bigger and squashed with faces visible.

13. **361-430: the giant peg is pale beige on a pale peach sky** (low contrast), and its tail runs into the right edge (x 425-432) (known risk, confirmed).
    Cause: body.ts giantPegAt (1.8 m long, axis +x); story.ts C4clamp target x 2.0.
    Fix: darker wood with a strong ink outline and a rim shadow. Shift C4clamp right (target x ≈2.25) or shorten the tail so the whole peg is in frame.

14. **236-250: a hard vertical tone seam runs down BEAN's face during the nose push.** The right half (x > ≈240) is darker and greyer, with a straight edge from the forehead to the chin, very visible at 244-250. This breaks the "no seam across a face" rule.
    Cause (probable): lightfx_place.ts HomeFx haze guard cylinder (or a shade plane) ending inside the card when the camera is 0.6 m from the face (C3nose).
    Fix: grow the guard radius and fade it with camera distance, or disable the haze/shade layer for f ≥ 233 in shot 3.

15. **140-186: the pigeon gag doesn't read.** The "puffed pigeon" is a translucent grey bubble with a tiny pigeon inside, which reads as a soap bubble. It is cropped by the left edge (x≈2), and the "pff" (186) is tiny.
    Cause: the pigeon card (cast.ts pigeon puff drawing).
    Fix: draw an opaque round feather ball with a strained red face and tiny feet, move it about 40 px into frame (or move PIGEON_L right), and make the "pff" about 2x bigger.

16. **449-480: the cheek balloon grows left through the grandfather clock** (the clock intersects the balloon at x 90-130 by 472-480) and turns into a translucent capsule. That reads as "a pill", not a cheek puffing.
    Cause: body.ts cheekAt growth (CHEEK_R1 0.78) vs the sets_head cheek-room clock position.
    Fix: move the clock out of the cheek room (or hide it once the balloon is up), keep the balloon round and opaque with a highlight, and press it against the walls with a squash.

17. **52-236: a tall, flat, featureless peach slab** (x 380-432, full height) at the right edge of the front and pinch frames reads like an untextured block.
    Cause: sets_home neighbour wall.
    Fix: give it a texture (windows, a drainpipe, an ivy line) or move it out of C1front / C2pinch.

18. **365-372: notes keep floating out of the nose after CLAMP!** That contradicts "the hum is choked".
    Cause: fx.ts / body_air nose notes not cut at houseAt.clamp.
    Fix: at 365 crumple and drop the notes already outside (one "squeak" note bounces off the peg), and emit none after.

## C

19. **52-72: the pigeon is half cut by the left edge** (x 0-55) during the point.
    Fix: C1front a touch wider, or PIGEON_L x +0.15.

20. **112-120: the "PINCH + HUM" slate touches the right edge on pop-in** ("+" at x≈425).
    Cause: ov_prompt.tsx pop overshoot.
    Fix: anchor about 20 px further left and cap the overshoot scale.

21. **≈90-96: the "peg flies back onto the line" gag happens at the right edge** (a sparkle at x 410 only). The peg is basically invisible.
    Fix: land it where C2pinch sees it, or drop the sparkle.

22. **111-193: no "squeezed notes pressing at his fingers"** are visible (the brief's beat).
    Fix: 1-2 crumpled notes poking between the fingers, growing with puff.

23. **440-480: in C4cheek the jaw/chin outline of the head shell reads as a random cream pipe** snaking through the sky down to the bottom.
    Fix: frame so the lips plus the chin read as a face profile, or add skin colour outside the cut band.

24. **32-38: a stray note floats behind the SNAP! burst**, far from the nose, while the jam should crumple the notes against the peg. Minor.
    Cause: fx.ts noseNotes jam positions.

25. **52-236: BEAN's idle arm hangs with an open palm forward at the hip, completely still.** There is no secondary animation for about 6 s.
    Fix: a relaxed half-fist plus a small sway, and a tremble during the puff.

## Checked and OK
- The SNAP at 32 reads (profile, peg ≈7 %, eyes pop, burst clear of the watermark).
- The glide 40-54 is smooth.
- The cheeks and red face only grow 112-193, with no flicker.
- The camera is still 96-193.
- The "See?" eye roll reads.
- C4house (272) reads as a head (hair, nose bump, lips, collar plinth).
- The CLAMP at 365 reads side-on.
- The watermark corner is clear of text and fx in all sampled frames.
- No black frames, no empty quads, no camera inside geometry (except the plank dominance at 251).
