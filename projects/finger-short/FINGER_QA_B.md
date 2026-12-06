# FINGER_QA_B: "Puppet Fingers" QA, frames 455-989 (reviewer B)

I rendered 181 stills from the main source (`COMP=FingerShort`, scale 0.4, output 432x768). Sampling was every 8 frames, and every 1-3 frames
in the dense windows. Cut frames checked: 459, 502, 644, 682, 762, 900. Report only: no code was changed.

What passed: no black or empty quads, no near-plane clipping, no holes in the sets. Every cut frame shows the right caption with no
leftover word (458/459, 501/502, 643/644, 681/682, 761/762, 899/900). The meme face appears only in 644-681. The meme head outline is
intact (no wedges), the red flush is drawn and the quake runs on frame pairs. The knot bow reads at about 11 % of the frame width.
"LAZY?" passes the 6 % size rule and the X stamp is about the placard's height. The tangle reads. The point at FOLLOW goes straight
UP. "FOLLOW" passes the 6 % size rule. The ending (960-989) is clean.

## Severity A

1. **535-643: the trick is shot from above and in front, not from the side. You cannot see whether the ring finger lifts or stays stuck.**
   C6side looks down about 35 degrees onto the back of the hand, from the fingertip side. You can't see the gap between the fingertip and the
   wood, or the fingertip's drop shadow, so "it stays stuck" can't be shown. BEAN's effort face (606-616) is also out of frame, so it
   is wasted.
   *Cause:* story.ts `C6side` (eye `Dk(-0.06,1.26,-0.24)` -> target `Dk(0.24,0.72,-1.0)`, 0.54 m above the table).
   *Fix:* use a low side camera, with the eye about 6-10 cm above TABLE_Y on the screen-right/little-finger side (x about 0.75, z about -1.0),
   aimed along -x at HAND_L. Or use a low 3/4 view where the wood line runs under all four fingertips. Keep the hand at 25 % of the frame
   width or more.

2. **556-643: the middle-finger fold doesn't read, and the hand looks malformed.** After the fold (562+) all five digits still show
   flat on the table. The middle finger is only a little shorter and has no nail; there is no knuckle bump and no curl under. The back of the
   hand turns into a thick flat oval disc ("hockey puck") with a rim (562-643, clearest at 591). It doesn't read as a hand.
   *Cause:* cast.ts `leftArm` id 6. The fold flexes the middle finger to (1.0, 1.95, 0.75) and tilts the palm by `0.24*fold`. Seen from the
   fingertip side, the curled finger projects straight back down its own length. The palm card's thickness rim (drawHandSet / cast_hb
   palm) shows as a slab when seen nearly edge-on from above.
   *Fix:* from the side camera in #1, the curl reads at once. Also hide the middle finger's distal segments under the palm (tuck it
   further, or add a visible knuckle bump on the back). Cap the palm rim thickness when it's seen from above.

3. **598-602: the "index + little fingers lift freely" beat mangles the hand.** At 598 the index finger becomes a curled lump on the back
   of the hand. At 600 the little finger bends sideways and lies flat to the right, like a broken finger.
   *Cause:* cast.ts:145. `pose.flex[0][0] -= 0.62*others` and `pose.flex[3][0] -= 0.62*others` drive the base joint negative
   (hyperextension), and the projection renders that as a sideways bend.
   *Fix:* lift these two fingers with `pose.lift` (the same mechanism as the ring finger), or clamp the flex at 0 or more and tilt the finger up
   about its knuckle. From the side camera the free lift becomes a clear "see, these work".

4. **604-641: the guide arrow and "?" sit on top of the ring finger and hide it.** The white up-arrow's tail lands on the ring finger,
   and the ring-tremble ticks fan out at its tip. The finger the viewer must watch is covered for the whole "lift your ring finger" beat.
   *Cause:* fx.ts:141-146. `aup` is anchored to `fingerTipAt(RING)` with `dy 0.17`, `h 0.16`, so it is centred on the finger in this
   top-down framing.
   *Fix:* start the arrow's tail just ABOVE the fingertip (place the box bottom at the tip + a margin), or put it beside the finger on the
   little-finger side. Keep the "?" off the hand.

5. **469-501: the stagehand lets go of the lever.** From the throw on, his fists float about a hand's length to the LEFT of the grip, while the
   handle swings down-left into his own legs (clear at 471, 479, 501). The cause-and-effect frame of the turn is broken.
   *Cause:* the stagehand's arm solve (cast.ts / cast_crew, stagehand pose) doesn't follow `leverGrip(5,t)` after 469; his arms hold a
   fixed "pulled" pose. `leverAngle` ends at about -0.95 rad, which points the handle back at him.
   *Fix:* solve both hands to `leverGrip` on every frame (pad the card). Re-check the throw direction so the handle ends beside his hip,
   not through his legs.

6. **469-501: the spotlight never visibly "bangs on".** No beam cone runs from the fixture to the ring puppet. The only changes are an
   overall darker grade, a small pool on the deck and a hot red wedge on the top-left proscenium. The flicker and the swing onto the ring
   puppet (471-479) don't read at phone size, and the ring puppet is not the brightest thing in frame.
   *Cause:* lightfx_place.ts:173-182. The beam strength `sk = K.spot*st.spot` and the cone width/haze are too faint for C5turn's distance.
   The gobo circle is small and far away.
   *Fix:* make the beam an obvious haze cone (wider and brighter, with an additive core) from `spotLens` to `spotAim`. Add a clear bright pool
   and rim on the ring puppet. Darken the house more by 481.

7. **469-479: the "CLUNK!" burst is cut off flat along its bottom edge** (the letters are clipped at 469, 471 and 479).
   *Cause:* fx.ts clunk `put(..., LEVER_AT, { dx 0.36, dy -0.14, h 0.22 ... })`. The card sits partly below the house floor plane and is
   depth-clipped by it (the same flat cut on every frame).
   *Fix:* raise `dy` (to about +0.05) or set depthTest off / renderOrder high for fx bursts, and keep the whole burst above the floor line.

8. **686-760: the RING puppeteer, the hero of the knot shot, is hidden behind the sleeping MIDDLE puppeteer's head.** The purple cap
   and head cover most of the orange puppeteer's face (695, 703, 712, 735). You can't see his heave, red face or braced feet. All you see
   is the strings jiggling.
   *Cause:* the middle puppeteer's sleep slump (cast.ts puppeteer pose, `crewAt.sleep`) leans his head toward +x and toward the camera,
   in front of PTR_X[3]. C8knot looks straight on, so the two overlap.
   *Fix:* slump the sleeper to the LEFT and down onto his bar. Or step the ring puppeteer up or forward, or give him a bigger heave lean to
   the right. Check that his whole face is visible on every frame from 684 to 752.

## Severity B

9. **502-527: in C6flat the hand is far too small.** The flat hand is about 12-15 % of the frame width (the rule is 25 % or more), and its five
   fingers are not countable at phone size. *Cause:* story.ts `C6flat` (eye 1.65 m high, 2.15 m back, FOV 46). *Fix:* push in so the
   hand fills about 30 % of the width while BEAN's face stays in the top third, or start closer.

10. **502-508: BEAN's arms go into the table.** The screen-left (right) forearm ends at the table's front edge with no hand, so the hand is
    buried under the tabletop. The raised left forearm also clips at the edge until 508.
    *Cause:* cast.ts `rightArm` id 6, `W = at(DESK,-0.04,0.63,-1.42)`: y 0.63 is below TABLE_Y 0.68. *Fix:* rest the right hand on
    the top (y = TABLE_Y + 0.035, like the other branches), and keep the left elbow above the table plane during the lay.

11. **644-681: on the meme close-up the ring-finger tremble ticks float in the wrong place.** They sit on BEAN's trousers or chair,
    about 0.1 frame height above the real ring finger. *Cause:* fx.ts:162 `fingerTipAt(id,t,RING)` doesn't match the flat id-7 hand
    (it probably returns the unflexed or raised tip). *Fix:* use the same tip as the id-7 `leftArm` flat pose, or anchor to `handShadow`'s
    ring cap.

12. **644-681: the stuck hand on the meme close-up reads as a 3-4-finger claw.** No thumb is visible, the fingers droop off the palm
    edge, and you can't pick out which one is the ring finger. *Cause:* the id-7 `leftArm` pose (fold = 1, plus the arched tilt) seen from
    C7meme's high angle. *Fix:* flatten the tilt for 7, splay the fingers, and frame so that all five plus the thumb read.

13. **644-681: the watermark sits on BEAN's hair** (top-left of the head), and a sweat drop flies in beside it (645, 680). *Cause:*
    the C7meme framing puts the head's top-left at x < 0.3, y about 0.1. *Fix:* shift the head about 6 % right and down, or pull back slightly.
    The head stays above 35 %.

14. **469-501: a hard bright-red light wedge cuts diagonally across the top-left proscenium, right under the watermark.** It looks like a
    lighting seam, and it is brighter than the ring puppet. *Cause:* lightfx_place.ts gobo (`this.gobo.set(..., this.bmin, this.bmax, ...)`):
    the spot-key "sun" lights geometry outside the gobo's house box. *Fix:* extend bmin/bmax to cover the proscenium, or mask the key
    outside the circle.

15. **459-501: the C5turn framing is wasteful.** The bottom 30 % is empty dark house carpet. A brown cut-off seat-back wedge sits at the
    bottom-left edge (x < 0.07). The puppets are only about 5 % of the frame height, the lever and dial about 8 %, and the "!" marks are tiny.
    *Cause:* story.ts `C5turn` (target y 1.9, eye 5.5 m back). *Fix:* lower and tighten the frame (target about 1.5, eye about 4.2 m) so
    the lever, stagehand, spotlight and stage fill the frame. Remove or move the front-row seat.

16. **902-906: the FOLLOW badge appears across BEAN's sleeve and chest (904), then rides up with his rising fingertip** to sit on his hair
    tuft (906-989). *Cause:* fx.ts:205, where the badge is anchored to `fingerTipAt(id,t,1)` with `dy 0.2`. *Fix:* anchor it to a fixed spot
    above the head (top-centre/right), scale it in place from 902, and clear the hair tuft by about 2 % of the frame height.

17. **860-899: the ring puppet's shrug doesn't read.** Its arms stay straight out to the sides (a T-pose) inside the tangle the whole
    time, with no palms-up shrug. Only the "?" sells it. *Cause:* the puppet arm pose ignores `pupAt.shrug` when `tangle` is greater than 0
    (cast_pup). *Fix:* raise the forearms and palms and lift the shoulders with `shrug`, and add a small head tilt.

18. **686-760: the "Zzz" floats over the INDEX (blue) puppeteer's cap, not the sleeping middle one.** It sits on the watermark row at about
    y 0.14 (the known risk is confirmed). *Cause:* fx.ts zz, `dx -0.14 - 0.05*life` from the middle puppeteer's head, drifting left onto his
    neighbour. *Fix:* use `dx` of about +0.02 and rise straight up or right, between the purple and orange caps, below y 0.12.

19. **762-899: the bottom 25-30 % is the empty red apron with its star panels (known risk confirmed), and the bow knot is jammed against
    the top edge** next to the watermark row (762-899). *Cause:* the story.ts `C9lazy` / `C9tangle` targets sit too high. *Fix:* lower the
    target by about 0.2 m, or tilt down so the deck sits about 15 % from the bottom and the bow drops to y of about 0.15 or more.

## Severity C

20. **682-899: a stray diagonal string enters from the right edge** (just above the deck, right of the little puppet) and has no visible
    owner. It is probably `palmString`. *Fix:* hide the palm-helper string in shots 8-9 (the helper is out of frame).
21. **776-840: "LAZY?" has no visible flying lines.** A batten with a hook hangs unattached at the top-left. A diagonal beam-edge light seam
    also crosses the sign's right third. *Fix:* draw two lines from the sign to the batten, and keep the sign fully inside the beam or the fill.
22. **766-830: the apron panels show a doubled star at one panel seam** (x about 0.95). This is a texture tiling or UV seam (sets_theatre
    apron). *Fix:* offset the UVs per panel.
23. **644-681: the red "nngh" squiggle by the left shoulder is cut by the left frame edge.** *Fix:* clamp x to 0.04 or more (fx.ts `nngh` dx).
24. **900-989: the lamp is cut at the left edge (known risk confirmed), and a mug is cropped at the far left.** The "Follow / more / weird"
    captions (CAP_Y .87) sit on BEAN's resting right hand on the table. *Fix:* nudge C10end about 0.1 m left, and use CAP_Y of about .92.
25. **Captions, 502-682: CAP_Y in Finger.tsx (.9 for 502-644, .72 for 644-682) differs from the brief (.15, .93).** On screen it works: no
    face is covered. In the meme the caption sits on BEAN's belly between his hands. Note this for the lead, or update the brief.

Stills were deleted after review.
