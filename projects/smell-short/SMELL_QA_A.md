# SMELL QA A: frames 0-400 (shot 1 hook + sleeve test, shot 2 nose HQ to 400)

Reviewer A, report only (no code edited). Main project `src/videos/smell`, comp SmellShort, stills at scale 0.4. Sampled every 1-2 frames over
0-10, 60-80, 164-170, 202-206, 222-228, 250-261 and 396-400, and every ~8 frames elsewhere (about 90 stills). Hands zoom-cropped with PIL.
All stills have been deleted.

**Passes:**
- The hook text is fully visible on frame 0 and gone by 75. It never covers a face.
- BEAN's hair top sits below the hook band.
- The watermark corner is clear on every frame.
- The hard cut at 253 is clean, with no black frames.
- The "Nothing" deadpan (210-222) reads well.
- The shoulder sniff keeps both hands DOWN, with no nose-picking read.
- No single extended finger appears anywhere in 0-400.
- The day/night cycle in the nostrils reads.
- MUTE is spelled correctly and readable.

Severity: **A** = must fix before render (safety, lewd read, pop, missing limb); **B** = clear quality miss; **C** = polish.

## A

1. **220-229: the shrug arms sweep through the FRONT of the pelvis.**
   - Problem: At 224 both hands meet curled at the waistband/crotch front (safety rule: no hands at the crotch). At 226 his right hand (screen-left) is a mangled fist-claw mid-flip.
   - Cause: `cast.ts:168` uses `mixArmS(restArm, shrugArm, shrug)`, which blends two far-apart IK solutions. The in-betweens pass inward. The brief forbids exactly this.
   - Fix: Drive one wrist TARGET along a path that goes OUT to the side first, then up to chest height. Re-solve `arm3` per frame and blend the hand pose per joint (open throughout). Do not mix solved arms.

2. **256-400: the HQ smell wisp reads as a SPERM CELL.**
   - Problem: `wispGuy` is a round green head with a single thin wiggly tail. Two or three of them are on screen at once (368-399), swimming toward the reporter. This is a lewd read on a family channel.
   - Cause: `fx.ts:63-78` (wispGuy: 3 thin tail strokes of 9-15 px on a 384 px card at 0.34 m collapse into one thread at phone size) and `fx.ts:192-202` (WISP_IN instances overlap).
   - Fix: Redraw as a fat cloud-puff with 2-3 THICK curled stink-lines rising upward (the shot-1 wisp style), with no long single tail. Allow only ONE wisp on screen at a time, fading out before the next enters.

3. **259-304, 312-399: the reporter's LEFT arm (screen-right) is a semi-transparent ghost.**
   - Problem: You can see through the sleeve and hand. A hard-edged pale rectangle sits behind it, best seen at 272-288 and 396. In 259-304 that arm is also a very long horizontal bar ending in a raised hand.
   - Cause: probably the NoseFx haze `Shaft` (`lightfx_place.ts:156-162`; additive and depth-free, with guards only for the head, the MUTE plate and the bell, not the torso or arms) washing over the arm card. A secondary cause could be the arm card's own alpha (`cast_sm_chars.ts` reporter).
   - Fix: Add a guard cylinder for the reporter's torso and arms to `haze.cyl`, and feather the shaft edges. Check that the arm card is opaque. Shorten the excite arm: elbow down at the side, hand up beside the shoulder.

4. **226-252: the shrug hands are OUT OF FRAME.**
   - Problem: The arms stretch horizontally to both frame edges and both palms are cut off for the whole ~25-frame hold that ends shot 1. The C1sniff contract says "the shrugging hands at chest height whole". The arms also look stretched.
   - Cause: `cast.ts:116-117` `shrugArm` (lateral 0.25 UM, forearm out ha ±1.45) against `story.ts:577` C1sniff (fov 36, z 2.6).
   - Fix: Bend the elbows at his sides, with the palms up about 0.15-0.18 UM out from the shoulders at chest height. Or widen C1sniff from 221 (the camera is still, so ease the change over 10+ frames).

5. **399 -> 400: a one-frame pop.**
   - Problem: Two fully opaque wisps vanish in a single frame. In the same frame the reporter's face snaps from a smug half-lid to angry teeth-grit.
   - Cause: `fx.ts:194` `if (... f >= 400) return` (a hard cut-off), and the reporter face switch at the start of `hqAt.reach` (401) not being eased.
   - Fix: Fade the wisps out over 390-400 (alpha by f), or end their flight inside the window. Ease the face into the determined squint over 4-6 frames from about 396.

## B

6. **165-170 and 202-205: double head on the head turn.**
   - Problem: While the face card is still frontal, the 3/4 hair layer appears behind it. The hair replaces his right ear (screen-left) and two hair outlines show, so it reads as a second head behind his. The face then snaps front -> 3/4 between 169 and 170, and 3/4 -> front between 204 and 205 (one-frame flips).
   - Cause: `cast.ts` sleeve plan head yaw: the front/3-4 head and hair variants (`cast_rl_bean` / `cast_tn_head`) are switched on a threshold, not cross-faded.
   - Fix: Switch the head design only at one consistent yaw, with the hair layer switched in the same frame. Or keep the frontal head and sell the sniff with tilt + squash only.

7. **25-56: the BOOP doesn't read.**
   - Problem: The sock wisp's fat head is chopped by the face guard into broken green shards (a loose triangle at 25) and ends as a green stick poking at his upper lip and mouth. The planned curl under the nose never forms.
   - Cause: `props_smwisp.ts:194-205`. The soft mouth zone thins the ribbon right where the curl should be, and the `head:true` envelope is cut mid-body.
   - Fix: Place the curl beside the nostril on the cheek side, outside the mouth zone. Exempt the boop ribbon's last 15% from the guard, or draw the curl as a separate card.

8. **66-86: the lungful reads as a green MUSTACHE.**
   - Problem: Four streams run across both cheeks and hide the red nose (74-80). It covers the face and doesn't read as an inhale.
   - Cause: `props_smwisp.ts:207-215` (SUCK). The start points at ±0.6 m sideways at nose height make the streams horizontal across the face.
   - Fix: Bring the streams up from below and the sides (chest height) into the nostrils, with tapered tips that END at the nostrils. Make them thinner, keep the red nose visible, and add bold sniff lines.

9. **0-80, 150-210, 236-252: the drift wisps are long zigzag "tentacles" over BEAN's body and hands.**
   - Problem: They wrap across his torso at chest height. They cover the presenting palm (0-10, 60-76) and the hanging hands and forearms (194-210). They also run off the left frame edge (0-10). They read as snakes or noodles, not soft smell curls.
   - Cause: `props_smwisp.ts:179-192` (DRIFT orbit `hugR` in FRONT of him at chest height, with waves amp 0.06). The guard covers faces only (line 152-156).
   - Fix: Add hand and forearm zones to `guard`. Route the orbit behind him (back arc only) or above the shoulders. Use shorter segments with soft curled tips, and keep them inside the frame.

10. **0-252: a red letter "L" sits in the window beside BEAN's head.**
    - Problem: A red sock on the outside washing line is built from two boxes and reads as the letter "L" at phone size. It is right next to his face on frame 0 and in all of shot 1. The on-screen text list is exhaustive.
    - Cause: `sets_home.ts:361-364` (two `rbox`es per sock; the 0.008 m cord is invisible).
    - Fix: Draw real stripy sock shapes with a rounded heel and toe, plus a peg, and thicken the line. Or drop the red sock, or move it away from his head.

11. **253-371 (C2hq): the reporter is TINY.**
    - Problem: His head is about 8% of the frame height, sitting in the lower third. Half the frame is empty pink wall and window. "Thrilled", "talking into the mic" and the bell gag don't read at phone size.
    - Cause: `story.ts:581` C2hq (z 3.0, fov 40, look y 1.5).
    - Fix: Push in (z ~2.3, fov ~32, look ~1.25) so the windows crop at the top and the reporter + bell + MUTE fill the lower two-thirds.

12. **259 and the dings at 321/352/365/377: the bell ding is invisible.**
    - Problem: The ding lines are thin, faint grey brackets round a small bell. The first DING on "nose" is not BIG, as the key reads require.
    - Cause: `fx.ts:203` (ringArcs card 0.42 m, colour #fff6c0 on pink, no ink).
    - Fix: Make the first ding 2x the size with ink-outlined yellow arcs, a bell bounce and a squash. Later dings can then shrink visibly.

13. **253-384: an emblem looks like a TV-channel ident.**
    - Problem: The desk-front emblem (a nose with broadcast arcs on a dark square) sits at the very bottom edge, half cut off by the frame, directly under every caption. It reads as a channel logo.
    - Cause: `body_smhq.ts:74` (emblemTex at y 0.36 on the desk front).
    - Fix: Remove it, or shrink it and raise it onto the desk top's front lip, clear of the caption band.

14. **0-10: frame 0 is close but not a scroll-stopper.**
    - Problem: The presenting palm is hidden under a wisp (see #9), the grin is a modest smile rather than HUGE, and the left wisp exits the frame as a zigzag. No single gag pops.
    - Cause: `cast.ts` hostFace (`mouthS` 1.32) and the wisp layout (#9).
    - Fix: Clear the palm. Push the grin bigger (teeth, cheeks up). Let one fat wisp curl up from the presented palm like a "ta-da", as the frame-0 gag.

## C

15. **172-198: the sniff details don't read.**
    - Problem: The squeezed eyes are drawn as empty white circles with a lid line, which read as glasses or blank eyes. The sniff streaks are tiny white dashes, invisible at phone size.
    - Cause: `cast.ts` sleeve face (eyes) and `fx.ts:184-187` (sniff card 0.26 m).
    - Fix: Draw the closed eyes as thick "> <" arcs, and make the sniff lines about 0.45 m with ink.

16. **84-100: the cat's deadpan turn doesn't read.**
    - Problem: The cat already faces the lens with half-lid eyes from frame 0, so nothing visibly changes.
    - Cause: `catAt.look` start pose in `cast_sm_chars.ts`.
    - Fix: Start the cat in profile (looking at the pot) or with its eyes closed, and turn it to the lens on 84-100.

17. **0-252: the plume icons are too small and flickery.**
    - Problem: The sock icon reads as another "L". The fish bone is about 15 px at phone size and pops in and out at the plume head (0-8, 88-104).
    - Cause: `props_smwisp.ts:172, 261-269` (icon scale 0.21).
    - Fix: Make the icons 2x the size with a white backing disc, or drop the fish bone.

18. **0-74: the hook text word gaps nearly vanish.**
    - Problem: It reads "YOURHOUSE / HASA SMELL" at phone size.
    - Cause: `common/HookText.tsx:42` (LS -4/150 em; lead-owned).
    - Fix: Add `wordSpacing: 0.2em`, or render the words as separate spans with a gap.

19. **253-259: the reporter's expression flickers before "nose".**
    - Problem: Neutral wide eyes (253-254) change to a sultry half-lid with lashes (256-257), then to thrilled (259). The HQ wisp also fades in mid-window instead of drifting in from outside.
    - Cause: the reporter face in `cast_sm_chars.ts` (excite ramp 256) and `fx.ts:195` (fade-in at u≈0).
    - Fix: Hold the neutral face, then go to a startled pop on 256. Spawn the wisp outside the window rim so it drifts in.

20. **Assorted polish:**
    - 128-144 (glide): his arms hang very long, with the hands below the crotch line at his sides. The shoes crop at 144. The "Try" / "it." captions sit on his shoes and legs.
    - 164: a grey smear at his mouth corner.
    - 226-228: a brown, lipstick-like mouth fill.
    - 253+: the reporter's sleep mask is parked on his forehead from the cut, which hides the "slick side-parted hair" design.
    - Cause: rest-arm length in `cast.ts` `restArm`, the mouth fills in `cast_tn_head`, and the reporter design in `cast_sm_chars.ts`.
    - Fix: Shorten the rest reach slightly, check the mouth fill colours, and start the mask hidden (or off) until 426.
