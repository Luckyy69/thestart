# NAME QA: "Name Gone" (NameShort), frames 0-694: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp NameShort (src/videos/name, main entry) with the hook
text, captions and watermark ON.

What I checked:
- **About 125 stills at scale 0.4** (576x1024): every 8 frames 0-688, plus every key word (16, 75, 147, 197, 206, 245, 250, 314, 326,
  364-399, 445, 450, 480, 499, 500, 505, 510, 515, 520, 526, 532, 538, 548, 556, 590, 607, 646, 652-690) and the cut and loop pairs
  172/173, 468/469, 540/541, 571/572 and 694/0.
- **78 stills at scale 1** (1080x1920), zoom-cropped:
  - The clasp and release 0-66, the wave and re-offer 124-146, the drift 172.
  - The worker's cue-card punch 243-264, the trot and ticket 284-304, the jitter 340.
  - The point 520-540.
  - The burst and cheer 541-562.
  - The warm shake and release 572-606, the FOLLOW rise 606-614, the POOF 652-664, the re-clasp 664-680, and 686/694/0.
- I also read cast.ts (restArm, offerArm, pointArm, claspRight), cast_nm_chars.ts (Sam's arms, the guests) and the story.ts state
  functions.

The stills are deleted.

Severity:
- **A** = channel safety, or a key read that fails (must fix before the render).
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 4 A, 11 B, 10 C.**

## Passes
- **No obscene hand pose found.** I checked every in-between at scale 1:
  - Sam's wave up and down (126-146). At 142 the dropping hand is a curled clump with no lone digit.
  - The clasp, release and re-clasp.
  - The worker's card grips, ticket hand and cheer palms (556-571).
  - BEAN's point (the index is horizontal and the other fingers are curled).
  - The FOLLOW fist (606-614 and 660-664: a closed fist).
- **No tongue, no tube or worm fx.** The bubbles are rounded with small tails, the puffs are round, and the ear hall reads as a corridor
  with a door.
- **Text is spelled right:** YOU FORGOT / THEIR NAME, SAM, HI, I'M SAM!, I'M BEAN!, NOW SERVING, YOU, UNREAD, SAM!, SAVED ✓, FOLLOW and the
  captions. There are no brands or logos.
- **The hook** is fully on at frame 0, has two lines, and is gone by 75. The heads and "?" sit below it (the "?" at about 0.34). The
  captions never sit over a face.
- **The watermark corner is clear** in every frame I checked, the shot-2 eye window and glides included.
- **The hard cuts are clean** (172/173, 468/469, 540/541, 571/572): no black frames and no 1-frame pops.
- **The loop 694 -> 0 is seamless.** The pose, clasp, panicked grin, "?", camera and light all match. Only the hook overlay differs.
- **THE TURN 391 has a visible cause.** The lamp is lit at 391 and dark at 393, and the spot head bangs on 392-396. The cone is
  feathered, with no hard shafts (but see B9).
- **The meme reads** at phone size: spinner eyes, the frozen half-smile, the antenna curl on 480, the ping to checks and sparkles on 500,
  and the blink.
- **"NOW SERVING / YOU" lands on 326** and reads well: "YOU" is about 7 % of the frame height.

## A: must fix

**A1. 528-541: THE POINT is a long, S-curved tan forearm, and the index aims at Sam's belt line, not his chest (C3say, the key word "Say
it back").**
- *What:*
  - From the coral sleeve, a thin bare forearm snakes about 1.5x the sleeve length across the gap to Sam.
  - The fingertip lands level with Sam's lowest shirt button and hem (about his hip and belt). It points slightly downward.
  - At phone size it reads as a long tube reaching toward Sam's lower body. The point itself is a clean 3/4 index.
- *File:* cast.ts pointArm (c).
- *Fix:*
  - Raise and shorten the wrist: W = [S0 - 0.14 UM, S1 - 0.06 UM, 0.24 UM] (was -0.21 / +0.04 / 0.22).
  - Aim `ha` at Sam's sternum: raise the `chest` target to about 1.12 * SAM_SC, since 0.98 lands at his navel from this camera.
  - Clamp forearm <= 1.0x the upper arm so the elbow stays bent DOWN at his side.
  - Re-check 528-541 at scale 1: the fingertip must be at or above Sam's second button.

**A2. 0-123, 147-172, 469-541 (wide), 572-695: Sam's far LEFT arm hangs BEHIND his torso on BEAN's side, and a long tan forearm and
fingertips show at his hip, in the gap between the two bodies. This includes FRAME 0.**
- *What:*
  - lBack draws the rest arm behind the torso, but the forearm sticks out along his BEAN-side flank.
  - The curled fingertips poke out at hip and buttock level, right next to BEAN's hip.
  - It sits in the scroll-stopper and in every two-shot.
- *File:* cast_nm_chars.ts restL / lBack (c).
- *Fix:* do one of the following.
  - Hide the far arm completely while lBack: target [SL0 - 0.04 UM, SL1 + 0.26 UM, -0.2 UM], fully inside the torso silhouette.
  - Or clip it to the torso polygon.
  - Or bring it to the FRONT as a short bent arm, with the hand OUT at his side at waist height (never between the two characters).
  - Check frames 0, 100, 526 and 672.

**A3. 58-64, 600-606, 668-676: the clasp release and re-offer pass both right hands CUPPED in front of their own lower belly / hip-front.**
- *What:*
  - At 60, Sam's right forearm sweeps across his belly with a splayed claw hand at his hip-front.
  - At 602-606, BEAN's palm-up cupped hand sits in front of his lower tummy, and Sam's hangs at his hip-front.
  - At 668-676, both re-offering hands rise from the same belly-front spot.
  - Cause: the linear wrist blend between rest (hand at the hip side) and offer (clasp at the chest) cuts through the hip-front.
- *Files:* cast.ts claspRight / mixSide(…, 0.24) / restArm (c); cast_nm_chars.ts mixArmS(restR, offer) (c).
- *Fix:*
  - Blend on an arc outside the body: add a mid waypoint at [sd * 0.2 UM, S1 + 0.18 UM, 0.18 UM] (out at the side, at chest-low
    height).
  - Or raise the hand first, then swing it in.
  - Keep the hand pose "flat" or "rest", never palm-up cupped, until it is above the navel.
  - Shorten the transit to about 5 frames.

**A4. 505-518: Sam's face enters cropped at the left frame edge during the C3meme -> C3say glide (known open item, still present).**
- *What:* at 510 only one eye and half of his face are in frame. The brief says Sam is either whole or fully out.
- *File:* story.ts C3meme / C3say keys (lead).
- *Fix:*
  - Glide from C3meme toward BEAN's RIGHT (screen-right) first, so Sam stays off-frame until about 512, then reveal him whole.
  - Or cut on 506 ("The fix?") straight to C3say.
  - Or move SAM_L 0.1 further screen-left in shot 3 only, so he is fully out until the camera has pulled back.

## B: should fix

**B1. 607-664: the GRILL sits right behind BEAN's raised FOLLOW fist (safety: grill near hands).**
- *What:*
  - From this camera, the kettle lid is directly beside and under the fist and pole.
  - At 660-662 the empty fist sits ON the grill silhouette.
  - The grill is also cut at the right frame edge for the whole of C5meet.
- *Files:* story.ts GRILL_C (lead) / C5meet (lead).
- *Fix:* move GRILL_C to about (2.6, 0, -4.4), or behind the hedge line, so it is out of C5meet or at least 0.15 frame-width away from
  the fist and pole. Alternatively, frame C5meet a touch left.

**B2. 364-386 (and 222-228): "UNREAD" slides in cut at the right edge ("UNREA", "UN") during the glides (known open item, still present).**
- *Files:* story.ts C2deli -> C2mail path / RIDE (lead); body.ts trayFaceAt label (b).
- *Fix:* add a RIDE key so the tray enters from frame centre-down, or fade the label plate in (alpha 0 -> 1, 380-386) only once it is
  fully inside. Do the same in the 214-234 RIDE.

**B3. 290-300 and 366-376: the "NOW SERVING" sign is a blank BLACK box when the camera arrives and leaves.**
- *What:*
  - At 296 and 298 it is a black slab on a pole. It goes dim at 300 and lights by 304.
  - It is lit "YOU" at 364 and fully black again by 370 while still in view. This is a pop, and it reads as a floating box.
- *Files:* body.ts serveSignAt / the sign's emissive (b), possibly gated by a shot range in lightfx.ts (a).
- *Fix:* keep the header lit (and "YOU" from 326) for all of shot 2. Never gate it on the camera key.

**B4. 173-364: the cue card's second line reads "'M BEAN." because the worker's thumbs cover the "I" and the "!". The text is only about
3 % of the frame height on "own name" 245-250.**
- *What:* the punch (1.12) barely changes the size.
- *Files:* cast_nm_chars.ts card grip (`CARD_W / 2 - 0.012 UM`, c), the punch scale.
- *Fix:*
  - Grip the card by its lower OUTER corners (x CARD_W / 2 + 0.01, y +0.04), so the thumbs sit outside the text block.
  - Make the punch bring the card to at least 12 % of the frame height (scale 1.8-2 toward the lens on 245-250, or a C2mirror push-in).

**B5. 206-469: the sealed name bubble reads as a white slab or rock, not a speech bubble.**
- *What:*
  - At 206 it leaves the mail slot edge-on (a thin sliver).
  - In the tray it is a lumpy grey-white wedge with a tape strip. There is no outline tail, and no "SAM" is visible.
  - So on "their name" 445-450 the payoff ("UNREAD" = the name) relies on the label alone.
- *Files:* fx.ts tray bubble (c) / story nameBubbleAt rot (lead) / body.ts tray (b).
- *Fix:*
  - Keep the bubble face-on to the camera (billboard yaw) and tilt it at most 25° in the tray.
  - Show the ink outline + tail, with "HI, I'M SAM!" readable under a narrow tape strip.
  - Make the dust a light overlay, not a grey fill.

**B6. 12-22, 128-150: Sam's round glasses turn into black SUNGLASSES when he talks.**
- *What:* the "hi" eyes fill the lenses with black and white glints. This is a character-consistency break, right on "names" 16 and "Hi,
  I'm Sam" 147.
- *File:* cast_nm_chars.ts Sam face (expression "hi") (c).
- *Fix:* keep the lenses clear (skin + white), with normal-size dark pupils and a sparkle inside each lens.

**B7. 56-130, 505-530, 606-668: the resting forearms of BEAN and Sam hang long and bare, with the hands at upper-thigh height.**
- *What:* the forearm is about 1.3-1.4x the sleeve. Sam's is the longest (warm-brown tube down the screen-left edge).
- *Files:* cast.ts restArm (c), cast_nm_chars.ts Sam restR (c).
- *Fix:*
  - Raise the hand: dy 0.3 -> 0.22 UM.
  - Bend the elbow out more: ex -0.3 -> -0.45.
  - Clamp forearm <= 1.0x the upper arm.
  - Keep the hand OUT past the hip line.

**B8. 658-662: the POOF leaves a stray thin black HORIZONTAL LINE across the puffs (the sign plate going edge-on, or the pole at scale
~0).**
- *What:* then an empty raised fist holds for about 4 frames.
- *Files:* cast.ts drawSign (s -> 0) / fx.ts poof (c).
- *Fix:*
  - Skip drawing the sign when s < 0.08.
  - Scale uniformly (no squash).
  - Open the fist (mixHand -> flat) from 656 and start the drop at 658.

**B9. 394-469: the spotlight pool doesn't land clearly ON the UNREAD tray, and the work lamp that clicks off is half cropped.**
- *What:*
  - The cone ends on the middle of the ear door.
  - The tray is only slightly brighter than the room.
  - The lamp shade is cut by the top-right frame edge, so the click-off cause is easy to miss.
- *Files:* lightfx.ts spot pool aim (spotAt.aim = TRAY_C) (a) / C2mail (lead).
- *Fix:*
  - Centre the feathered pool on TRAY_C with a radius of about 0.5 m.
  - Darken the room 10 % more outside it.
  - Pull C2mail down and left a little so the whole lamp shade is in frame at 391.

**B10. 142 -> 144: Sam's wave arm snaps from IN FRONT of his torso to BEHIND it (the lBack switch at wave < 0.3): a 1-frame draw-order
pop.**
- *File:* cast_nm_chars.ts lBack (c).
- *Fix:* finish the lowering in front, then switch lBack only when the hand is fully under the sleeve. Or switch it at wave = 0 and
  crossfade 2 frames.

**B11. 541-560: the ear door doesn't visibly BURST open.**
- *What:* the door leaf stays essentially closed. Only the gust lines and the earmuffs sell the burst, so cause and effect for the bubble
  leap are missing.
- *Files:* body.ts earDoorAt angle (b) / doorAt.open (lead).
- *Fix:* swing the leaf about 70° on 541-544 (an overshoot wobble), showing the bright ear hall behind. Keep it open to 571.

## C: nice to have

**C1. 232-282: the dressing mirror shows no reflection.**
- At 284-292 a stray reflected earmuff pokes out beside his head, which reads as a growth.
- *File:* body.ts mirrorAt (b) / cast_nm_chars reflection (c).
- *Fix:* show the reflected worker clearly with a blank card back, or none at all.

**C2. 469-500 (C3meme): the head fills about 70 % of the width, and both ears are cut by the frame edges.** The brief says the head is
about 40 %.
- *File:* story.ts C3meme (lead).
- *Fix:* pull back about 15 %.

**C3. 173-216 (C2door): the worker stands at the left edge with his arm cropped.** The big pink/red/blue rug target fills the bottom 25 %
and reads as a floating disc.
- *File:* story.ts C2door (lead) / sets_brain rug (a).

**C4. 292-298: the NOW SERVING pole passes exactly behind the worker's head, so it looks like it grows out of his crown.**
- *Files:* story WK_DELI_L / SERVE_POLE_L (lead).
- *Fix:* offset the pole about 0.25 m.

**C5. 0 / 694: the sun disc is mostly hidden behind Sam's hair, not between the two heads.**
- *Files:* story.ts YARD_SUN bearing (lead) / C1hook.

**C6. The two GUESTS are never in frame (they are off-frame in every yard camera).**
- The yard lacks ambient life. The picnic table and grill only show cut at the edges.
- *File:* story.ts GUEST_L (lead).
- *Fix:* bring one guest into C1hook and C5meet, far back (never behind BEAN or Sam).

**C7. Frame 0 scroll-stopper: good but not great.**
- What works: the panicked grin, the sweat and the "?" read.
- What doesn't: BEAN sits in the right half and is about 47 % of the height, and Sam's hidden hand (A2) is in it.
- *Fix:* centre the clasp, and BEAN about 10 % bigger.

**C8. 556-571: the "SAVED ✓" plate is about 9 % of the frame height, but its letters are about 4 %.** The plate sits near the right
frame edge.
- *Files:* body.ts cabinetAt stamp (b) / C4saved (lead).
- *Fix:* letters 1.4x, and frame the cabinet a touch left.

**C9. 156-164: the bubble drifting into his ear shows "I'M SAM!" because "HI," has dropped out (a partial phrase) before it shrinks
away.**
- *File:* fx.ts / story nameBubbleAt (typed) (c / lead).
- *Fix:* keep the full text while it shrinks.

**C10. 75-110 (C1why) and 607-648 (C5meet): Sam's right shoulder and hand are cut by the left frame edge.**
- *File:* story.ts C1why / C5meet (lead).
- *Fix:* shift about 4 % right.
