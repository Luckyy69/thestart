# SHOWER QA B: frames 400-799 (reviewer B, report only)

Stills: about 150 frames rendered at scale 0.4 from the main source (ShowerShort). Every 1-2 frames in the hall (408-447), the meme cut (446-452), the
diva (455-480), the wipe (468-500), the knob (540-572), the glide (580-594), the speakers (600-640), the join (657-661), the wipe and reveal (712-760)
and the end (780-799). Roughly every 8 frames elsewhere. The stills are deleted.

**What works:** the hard cuts at 408 and 448 are clean. The curtain wipe covers 100 % for 481-483, with no gap or double exposure, and its edge
moves at about 11 % of the frame width per frame. The turn at 484 reads at once as a change from pink and steamy to deep blue. The knob turn
from a little to MAX (546-564) reads clearly, with the LED arc and the showerhead glint. The speaker wall lights up gadget by gadget. The watermark
corner stays clear on every frame I checked. Captions stay off the faces.

Severity: **A** = breaks a gag or shows a visible glitch. **B** = weakens what the viewer reads, or breaks a brief rule. **C** = polish.

## A

1. **750-799: the THUMBS UP reads as a THUMBS DOWN gripping the booth-door handle.** BEAN's screen-right hand is a fist with the thumb pointing
   down. It sits exactly on the door's vertical handle near the right edge, and it never becomes a thumbs up. This is the final button.
   *Cause:* cast.ts `studioPose`, `thumb: PK = { el:[492,572], gp:[446,452], hand:"thumb" }` on the mirrored arm (`Lr`, `mirror:true`). The mirrored
   "thumb" hand is drawn flipped, and armsCard puts the hand out at the door handle. *Fix:* draw the thumb hand unmirrored, or rotate it by π, so the
   thumb points up. Bring gp in front of his chest, below the face and away from the door handle and the right edge (about [400,440]). Check that
   the hand is at least 6 % of the frame height.

2. **712-738: the WIPE does not wipe.** The arm is a rigid horizontal pole and the open palm is parked at the frame's LEFT EDGE (cut, x ≈ 0-0.06)
   on every frame. It sits outside the cleared patch, and the patch grows by itself while the hand stays still (712, 716, 720, 724, 728). It is not
   the brief's "palm on wipeHand, 2.5 circles".
   *Cause:* cast.ts `studioPose` `solve(SH_R, uOf(cam, M, wipeHand(f)), -1)`. The target (WIPE_C x -0.62, r up to 0.36, 0.3 m behind BEAN at
   BEANST_L x -0.12) is out of the arm's reach, so the solve clamps to full extension. *Fix:* put BEAN next to the patch (BEANST_L x ≈ -0.3, or WIPE_C
   x ≈ -0.4). Cap the radius so the solve keeps a bent elbow, and check that the palm lands on the patch rim on every frame 712-734.

3. **729-800: BEAN blocks the reveal.** At 731 his wiping arm crosses the singer's FACE (mouth and chin covered), and at 734-738 it crosses her
   chest. For the whole reveal (734-800), BEAN's head and body hide the right half of the cleared patch: the singer's raised fist and the
   SHOWERHEAD MIC sit behind his head, and only a black arc of the mic shows. The punchline image is half covered.
   *Cause:* BEAN's soles BEANST_L (-0.12,0,-1.86) sit between the C8booth camera and the window (WIPE_C -0.62, SINGER_L -0.66). *Fix:* move BEAN to the
   screen-right of the patch (x ≈ +0.2…+0.3, still reachable after fix 2), or move the singer, mic and WIPE_C 0.3 m to the left. Retract the wiping arm
   by 731, or route it below her face.

4. **658→659 (SEAMLESS JOIN): the echo ribbon vanishes in one frame.** At 657-658 it is a bright cyan band across the upper frame, and at 659 it is
   gone. The brief requires that nothing changes visibly at 659.
   *Cause:* fx.ts studio ribbon `gone = 1 - rmp(f, 646, 16)`, and `beads()` quantizes alpha with `q(b.a, 5)`. About 300 overlapping beads look
   solid until the alpha drops below the 0.1 step, then all of them snap to 0. The fade window (646-662) straddles the join. *Fix:* finish the
   ribbon fade by about 652 with a fine alpha step (`q(…, 20)`), or draw the ribbon as one strip with one group alpha. Re-check 657-661.

5. **544-572: the engineer's knob hand intersects the knob and does not read as a hand.** The hand is a bare skin "sausage" coming from the right
   frame edge. No fingers or cardigan sleeve are visible. At 556-572 the knob's face and rim are drawn THROUGH the palm, so the hand looks
   translucent, and at 556-562 it covers the pointer during the key turn. At 562-570 the ripple ring sits on top of the hand.
   *Cause:* cast.ts the `engArm` card is upright (no yaw) at `knobGrip z + 0.04`, while the knob (props_studio, KNOB_TILT ≈ 35°) leans toward the
   camera, so the knob geometry pierces the card. In cast_sh `engArm`, the sleeve stops at 0.6 of el→wr, which is off-frame. *Fix:* push the
   card 0.08-0.1 m out along the knob normal (or turn depthTest off for this one card). Grip the cap's TOP-RIGHT rim with visible fingers, never over
   the pointer. Bring the cardigan cuff into the frame.

6. **582-588: the glide to the wall is a near-lens fly-by and whip.** At 584-586 the camera skims past the engineer's head, which fills about a third
   of the frame and is cropped at the top and left. At 586 the ribbon beads blow up huge at the lens. Screen motion is about 25-30 % of the frame
   per frame, and no subject stays in frame (knob → VU → face → sofa → wall).
   *Cause:* story.ts the straight lerp `C7knob(576,1)` → `C7wall(598)`: the eye path passes the ENGINEER (0.85,·,-1.62) while the target swings
   about 90°. *Fix:* route the glide through a pulled-back waypoint (z +0.8, above the desk), or use a pathAt with eased yaw. Keep the ribbon as the
   subject in frame, and cull beads closer than about 0.6 m.

7. **448-482: THE DIVA's shampoo-bottle mic does not read.** It is a tiny pink box held at belly height, about 30 % of the frame height below the
   mouth. It reads as a phone or a die, not a stadium mic.
   *Cause:* cast.ts `DIVA_R gp:[196,532]` and the bottle size in cast_sh. *Fix:* raise the grip to just below and beside the mouth (about [230,430]),
   scale the bottle about ×2 with a pump top, and tilt it toward the mouth like a stadium mic.

8. **494-733: the booth window does not read as FOGGED GLASS with a singer behind it.** It is a flat near-white sheet with faint grid and droplet
   scribbles, so it reads as a whiteboard or graph paper. No pale singer shape is visible (only a faint red streak at 668-700), so "your favourite
   singer…" has no ghost to point at.
   *Cause:* props_studio fog texture: too opaque and white, and the ghost alpha is too low. *Fix:* use a cool blue-grey fog with a soft vertical
   gradient and drips. Show a blurred magenta silhouette at about 35 % alpha, swaying (story `ghost`).

## B

9. **659-800: the engineer is missing from C8booth.** The brief has the engineer screen-right, grinning and nodding at 738-750. Off-frame, that
   beat is lost. *Cause:* story.ts `C8booth` eye St(-1.05,1.74,…) and target St(-0.3,1.32,-2.2) leave out ENGINEER_L (0.85). *Fix:* add a small
   screen-right engineer inset by widening or moving the target, or cut the beat from the brief.

10. **448-482: the diva has no eyes.** The shower-cap brim sits directly on the nose, so the face reads as eyeless rather than "eyes shut, bliss".
    *Cause:* cast_sh `hDiva`: the cap and foam sit too low. *Fix:* raise the brim about 40 units, and draw thick shut-eye lash arcs plus raised
    brows under it.

11. **448-458: the diva's raised fist is clipped by the right frame edge,** and the soap bubbles are cut at the right edge (455, 458). *Cause:*
    cast.ts `divaPose L gp [548,214]` combined with C6meme's tight fov (48), and fx.ts bubble x range ±(0.38-0.64). *Fix:* bring the fist to about
    [505,230] or widen the fov to 52, and clamp the bubble x to ±0.5.

12. **448-482: the diva's body and suds look murky.** A square box neck or bib sits under the chin, and a lavender ring sits where the arm meets
    the shoulder. The suds bank is a flat translucent beige band with pink zigzags across the bottom 25 %. *Cause:* cast_sh `sBody` for the meme,
    and the suds card in sets_bath / props_bath. *Fix:* give the neck a rounded bean shape, and make the suds opaque white with outlined bubbles.

13. **413-446: the hall CRACK gag is too small.** The broken note is about 4 % of the frame height (the brief asks for at least 6 %). The cat's "!!"
    is about 3 %. The shards (432-446) read as a pale puddle on the rug, not a shatter. *Cause:* fx.ts `note("crack", …, 0.28*grow)`, the 0.46
    "!!" card, and the 0.5 card for `fxShards`. *Fix:* scale the note to 0.42 or more and the "!!" to 0.7. Make the shards burst outward with
    visible pieces and a little dust ring.

14. **408-416: the dry notes come out of BEAN's ELBOW, and the hairbrush sits on his shoulder.** The two notes appear to the left of the brush
    handle, far from the mouth, and the brush reads weakly as a mic. *Cause:* fx.ts `at(mt, -0.12 - 0.12*u - 0.12*i, …)` and cast.ts
    `BRUSH_ARM gp [228,572]`. *Fix:* raise the brush to just below and beside the mouth (gp about [235,480]), and emit the notes from
    `mouthAt` drifting up and right.

15. **417→420: the free arm snaps from the chest to a raised splay in 3 frames** (`poseAt [417,P_HEART],[420,P_CRACK]`), which breaks the brief's
    rule of 8 frames or more. If it is meant as a jolt, ease it over 417-423 along a path, or add one smear frame.

16. **484-540: the studio wide is murky.** The bottom 45 % is a near-black desk front and rug, and the floor-lamp pool is out of frame (the known
    risk is confirmed). Only the VU meters and the REC lamp carry the "warm amber pools". *Fix:* move LAMP_L into the wide (about x -1.2, or
    tighten C7wide toward screen-left), or add a warm pool on the desk top. Lift the desk-front fill a little.

17. **566-596: the ribbon never "pours out of the booth window over the desk".** At 566-576 the camera is on the knob, so the ribbon is not
    seen. It first appears at 586 as a blurry, over-bright streak at the lens. *Fix:* let its head cross the top of the C7knob frame from about
    566, or start the glide earlier. Reduce the bead bloom so it reads as a ribbon, not motion blur.

18. **716-730: the shower is revealed early.** The cleared patch shows the shower tiles and the SHOWERHEAD MIC from 716, and the singer's cap
    from 729, before "shower" (735). The brief keeps them hidden until about 728-734. *Fix:* start the wipe path on the fog below and away from
    the mic, or keep the fog over the mic until 728.

19. **738-800: the reveal haze washes over the singer.** The steam puffs and sparkle halo leave her outline and the duck milky (744-799). The
    duck is about 4 % of the frame height, below the brief's 5 %. *Cause:* fx.ts reveal puffs at `r = 0.36 + 0.22v` around WIPE_C, which is over
    the singer. *Fix:* set r ≥ 0.5 and keep the puffs on the rim only. In cast.ts `duckInHand(…, 110, …)`, scale the duck to about 150.

20. **740-800: the "booth" spill lights the whole wall above the window a flat, even beige.** It reads as the room lights coming on, not warm light
    pouring from the window, and the moody studio is lost for the button. *Fix:* make the look a radial falloff centred on the window, and keep
    the upper wall and corners deep blue.

## C

21. **616-652: ribbon strands run off the right frame edge** to gadgets outside C7wall, and a half lamp shade sits cut at the right edge
    (596-652). *Fix:* only send strands to gadgets in frame, and move the lamp in or out of frame.
22. **408-447: a blue round object is cut by the left edge** (y ≈ 0.3), and a blue sliver sits on the right edge (y ≈ 0.27) in the hall. *Fix:*
    sets_hall / props_hall: move them fully into or out of frame.
23. **544-572: a hard diagonal shadow wedge falls across the "O" of the ECHO plate** (from the arm or the desk shadow). *Fix:* exclude the arm
    card from the shadow, or soften it.
24. **418-430: the CRACK! burst sits on the sailboat picture frame,** and its zigzag border clutters with the frame's wire. *Fix:* nudge the burst
    0.1 m down and left, onto plain wallpaper.
