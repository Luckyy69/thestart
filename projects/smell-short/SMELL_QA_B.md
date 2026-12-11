# SMELL QA B: frames 380-747 (Nose HQ, Door, Meme, Follow, loop)

Reviewer B, report only (no code edited). Comp SmellShort, live src/videos/smell. I checked 104 stills at scale 0.4 (432x768): every 8 frames, plus
1-2 frame steps at 413-425, 458-463, 478-500, 565-575, 640-646, 740-747 and frame 0. I zoom-cropped every hand with PIL.
Severity: **A** = safety, broken limb or brief-breaking (must fix before render). **B** = visible glitch or gag that doesn't read. **C** = polish.

## A: must fix

1. **460-482: BEAN's door hand is never ON the handle; the arm reads as a stump.** From 460 to 478 his right arm is just a fist floating at
   his own shoulder, in front of his chest. No forearm reads, and no handle is visible under the hand. At 482 the hand hangs in the air beside
   the opening door edge. At 484 the arm shoots out straight and horizontal across the friend's chest (a stretched forearm), and the hand is
   hidden behind the friend. The key read "BEAN's hand ON the handle + the yank" fails.
   *Cause:* cast.ts:225-231. `gripArm` toward `doorAt.handle` is reach-clamped: BEAN_DOOR_L (-3.55,0,.82) is too far from DOOR_HANDLE
   (-4.13,1.0,1.2), so the clamp leaves the fist in mid-air. The arm then follows the swinging handle into the friend.
   *Fix:* move BEAN_DOOR_L closer to the handle (about 0.35 m in x/z) or turn him side-on to the door. Release the grip at about 40° of swing,
   not at the end. Assert in a still that `palmOf(armR)` is within 2 cm of the projected handle for 460-482.

2. **492-496: BEAN's right hand sweeps across the FRONT of his pelvis** (494: fingers curled at the front of his waistband, crotch level). This
   happens in the release-to-welcome transition.
   *Cause:* cast.ts:229-231. `mixArmS(g, restArm, rel)`, then `mixArmS(.., welcomeArm, greet)`, blends far-apart solutions through the body
   front (brief: "re-solve targets, never mixArmS far-apart solutions").
   *Fix:* route the hand through an explicit side waypoint (hand out at the hip SIDE, about 0.3 m lateral), or keep the hand up and go
   straight from the handle to the welcome palm.

3. **619-624 (621 worst): in the meme, the screen-left hand curls into the front of his waistband / crotch.** The screen-right hand is a
   curled claw at the hip.
   *Cause:* cast.ts:256-257. `mixArmS(restArm, stiffArm, stiff)` interpolates across the front of the body.
   *Fix:* the same side waypoint, or start the stiff arms from hands-out-at-sides. The hands should splay early and never pass in front of the
   pelvis.

4. **724-732: the swing back to THE HOST crosses the arms in front of the belly and pelvis.** At 726 the screen-left hand sits at the front of
   the waistband. At 730 the screen-right fist is in front of the stomach instead of on the hip side.
   *Cause:* cast.ts:289-293. `mixArmS(gUp, hipArm, host)` and `mixArmS(aR, presentArm, host)` are direct blends between far-apart poses.
   *Fix:* lower the sign arm out through the side (a waypoint), and bring `hipArm` in from the side, not across the front.

5. **624-659: the meme hands are cropped by the frame edges (known risk, confirmed).** The screen-left hand is completely off-frame. The
   screen-right fingers are sliced by the right edge (640, 645, 652, 659). The key read "arms rigid out with fingers spread" is lost.
   *Cause:* cast.ts `stiffArm` (around line 123): the reach is 0.31 UM down and out. C4meme (story.ts:594) uses fov 34 at z 2.9.
   *Fix:* bend the meme arms up to "jazz hands" level (hands beside the shoulders, splayed, inside ±0.4 m), or shorten the reach and widen
   C4meme a little. Both hands need to sit at least 4% inside the frame edge.

6. **Wisp ribbons pass over BEAN's crotch and hips as long, rounded tubes.** At 562 a thick green ribbon snakes down over his crotch and
   thigh. At 498-510 yellow ribbons cross his hip line. At 690-697 a huge near-lens green ribbon cuts diagonally across his legs and crotch.
   The brief rule is "no long rounded shapes at hip level".
   *Cause:* props_smwisp.ts DRIFT / WALL. The guards only protect faces, the watermark and the hook band.
   *Fix:* add a pelvis guard (thin the ribbon to nothing inside an ellipse at each character's hip/crotch, as for faces). Clamp the DRIFT
   orbit height to chest level and above, and keep the PAH-return ribbons away from the lens (690-697).

7. **486-530: the friend is a washed-out ghost behind a haze veil (known risk, confirmed),** and the whole frame goes milky and low-contrast
   (492-530). At 488-494 his body, face and daisy pot look semi-transparent. The rule is "no haze veil over a face".
   *Cause:* lightfx_place.ts, the door FLOOD haze / beam (FK.haze / flood) drawn in front of the friend's card at the doorway.
   *Fix:* start the flood haze behind the friend (inside the room only, from the threshold onward) or fade it where it covers his card.
   Lower the flood haze peak about 40% so the faces stay contrasty.

8. **419-421: the falling SOCK covers the watermark (known risk, confirmed).** The sock enters through the top-left corner and hides
   "BEAN STORIES" at 419, 420 and 421.
   *Cause:* the sock drop path in body_smhq.ts / body.ts (`bellAt.muffled`): it drops from above BELL_L, which projects into the watermark
   corner in C2mute.
   *Fix:* drop it from straight above along screen x > 0.4, or start it already inside the frame below y 0.13 with a scale-in. Check it with
   `inWatermarkOf`.

## B: visible glitches / gags that don't read

9. **405-440: the reporter's raised forearm and hand are TRANSLUCENT.** The pink wall shows through the hand at 405, 415, 418, 423 and 430.
   A hard-edged lighter vertical band (about x 0.78-0.9, y 0.58-0.73) crosses the arm.
   *Cause:* lightfx_place.ts:157-165. The nostril haze `windows` shaft and/or the desk-lamp glow card draw over the reporter card (transparent
   with depthTest off or sorted after).
   *Fix:* depth-test the HQ haze against the cast cards, or keep the shafts behind REPORTER_L z. Feather the band edge.
   The SLAM payoff is also unseen: at 419-422 the slam star hides the hand completely, and by 423 the hand has already sprung back up, so
   "the palm flat ON the MUTE cap" never reads. *Fix:* hold the palm on `muteAt.C` for 419-424, draw the star smaller and offset behind and
   beside the palm (fx.ts slam star), and lift the hand after 425.

10. **569-588: the BLAST doesn't read at phone size.** The friend only makes a small wince. There is a tiny hair flick, no blast lines are
    visible, and his glasses stay straight. The DAISY doesn't wilt visibly: it is upright at 571 and simply GONE by 580 (a vanish, not a
    droop).
    *Cause:* cast_sm_chars.ts friend blast pose (`turnAt.blast` / `wilt`) and fx.ts blast lines (too small or missing).
    *Fix:* hair swept fully back, glasses knocked crooked, a big lean-back with one foot lifted, bold speed lines. The daisy head should flop
    over the pot rim in 3 readable steps, about 2x larger.

11. **595-659: THE GREEN PUFFER isn't BIG + BOLD.** The head is about 20% of the frame height (spec about 40%). The wisp "ring" reads as a
    tangle of tentacles over his chest and arms, not a halo. **THE CAT with the peg never shows**: only a grey sliver at the right frame edge.
    *Cause:* story.ts:594 C4meme framing (head + chest + arms), and props_smwisp.ts RING radius and height.
    *Fix:* push C4meme in to head + shoulders (the hands problem in #5 goes away if the arms go up beside the head). Tighten the RING to a
    flat orbit above the brow. Re-aim so the cat + peg sits over his shoulder, screen-right, inside the frame.

12. **Wisps read as worms, snakes or tentacles, not soft curls** (460-476 olive worms in the dark hall; 540-570; the whole meme; 690). They
    are thick, ink-outlined, wiggly tubes.
    *Cause:* props_smwisp.ts ribbon style (W0 0.052, full ink both edges, high-frequency `amp/lam`).
    *Fix:* softer, wider, lower-frequency curls with a lighter edge, a semi-soft fill and short lengths. This also helps #6.

13. **742→743: a 1-frame pop in the loop tail on a still camera.** The garlic icon (and the plume tips under the hook band) disappears
    between 742 and 743.
    *Cause:* props_smwisp.ts:156, `hookBand = ... (id === 5 && f > TOTAL - 6)`, a hard frame step.
    *Fix:* ramp the hook-band guard in over about 730-747 (a scale/thin factor) so frame 747 still matches frame 0 without a step.

14. **482: a detached panel sticks out at an angle from the bottom of the door leaf** while it swings (the cat flap / kick plate reads as a
    loose quad).
    *Cause:* body_smdoor.ts (the leaf's lower panel isn't parented to the swing, or uses the wrong pivot).
    *Fix:* parent it to the leaf group at DOOR_HINGE.

15. **490-562: hard-edged light-beam lines cut across BEAN.** At 494 his shirt and trousers split vertically into lit and dark halves. At
    540-562 a hard diagonal beam edge runs across the floor and his legs. Rule: "no hard light-shaft lines".
    *Cause:* lightfx_place.ts, the door FLOOD beam.
    *Fix:* feather the beam edge (a wide falloff, at least 0.25 m).

16. **660-697: the follow framing is too tight on screen-left.** The PAH cloud covers the left half of his face (660-668). His ear and the
    left side of his head touch the left edge (660-664). His screen-left arm is cropped by the left edge (672-697).
    *Cause:* story.ts:597 C5follow centre x 0.16, and the fx.ts PAH puff position.
    *Fix:* shift C5follow about 0.1 m toward screen-left, launch the PAH puff from the mouth toward the LENS or screen-right, and keep the
    cloud off the eyes.

## C: polish

17. **668-672: the sign's "bloop" sparkle stars draw over the FOLLOW letters,** and the board's right end grazes the frame edge at 668.
    *Cause:* fx.ts sparkles + cast.ts SIGN_GX.
    *Fix:* place the stars outside the board outline, and pull the board 3% inside the frame.

18. **425-459: the sock is bigger than the reporter and hides the bell AND the mic,** so the gag reads as "a giant sock on the desk" more than
    "the bell muffled". Its edge sits right beside his cheek.
    *Fix (body_smhq.ts):* scale the sock about 0.7x so the bell's base and a little of the dome peek out, and keep it off the mic.

19. **371-390 (380): a dark hard-edged rectangle appears at the bottom centre** during the C2hq→C2mute glide (an exposed floor / chair-base
    quad below the desk lip).
    *Cause:* sets_hq.ts / props_smroom.ts (HQ chair or floor piece) revealed by the wider glide framing.
    *Fix:* give it a painted texture and an ink outline, or lift the glide's low end so it stays out of frame.

20. **540-588: hairline wisp outlines and BEAN's welcome hand.** Hairline wisp ribbons (thinned by the face guard) leave scratchy dark ink
    lines over BEAN's shirt and trousers (540, 548). From 567 to 588 BEAN's welcome hand merges into the friend's hands on the daisy pot (it
    reads as both holding the pot).
    *Fix:* fade the ink with the ribbon width in props_smwisp, and stop the welcome palm about 0.12 m short of the pot (cast.ts `welcomeArm`).

## Checked and OK
- **Cuts:** 460, 595 and 660 are clean hard cuts with no black frames.
- **Label size:** "MUTE" measures about 6.1% of the frame height in C2mute, which passes.
- **Hand poses:** no lone or extended single finger in any sampled frame. The FOLLOW grip is a fist on the pole. No hand is near a nose.
- **Meme face:** the green tide, tears and twitch work well, and the mask slides down by itself.
- **Loop:** 747 matches 0 in pose and camera, apart from #13 and the hook text punching in on 0, which is by design.

Stills were deleted after review.
