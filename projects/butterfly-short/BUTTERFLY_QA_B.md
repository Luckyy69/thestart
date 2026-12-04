# BUTTERFLY QA B: frames 430-879 (main source, 0.4 scale stills)

Sampled 120 stills: 430, 436, 444-460 every 2, 464-500 every 2 (+484-488 every frame), 508-548 every 8, 552-614 every 1-4,
616-622, 628-652 every 8, 657-690 every 3, 696-716, 724-740, 748-770, 776-796, 802-840, 848-879.
Checked and clean: meme face only up to 439 (gone at 444); the night look at 456-470 is a real navy, with the cyan network as the
brightest thing; the wipe's closing and opening colours match at 484/486 (no flash); no black quads, no camera inside geometry;
the 836 "dotted artifact" did NOT show up (836/837 show only the planned pocket-buzz lines); the "u got this" text is about 10% of
frame height and reads well.

Severity: A = must fix (reads wrong or broken at phone size), B = visible glitch or a gag that half-works, C = polish.

## A

1. **816-879: BEAN looks washed out and see-through in the spotlight.** His legs, pants, shoes and the top of his hair are hazed to
   a pale, ghostly translucency (strongest 818-840; the hair spike nearly vanishes at 818-828). This is the film's last image.
   Probable cause: lightfx_place.ts BackFx, `this.spot.cone(...)` (the volumetric SPOTLIGHT cone at SPOT_L) is drawn in front of him.
   `guard` / `cyl` protect BEAN_L (his first mark) and perhaps the head, but not his body once he stands at SPOT_L.
   Fix: guard a cylinder that follows BEAN along BEAN_OUT (soles to head, r ~0.35), or fade the cone's haze to ~0.1 while
   `walk > 0`. Keep the floor pool decal.
2. **838-845 reads as a thumbs-DOWN, and the end pose 848-879 is not a clear thumbs-up.** At 840 the fist sits at his chest with the
   thumb pointing straight down (mid-swing from the hip, an arm snap of about 3 frames: 837 hip, 840 chest). From 848 to 879 the thumb
   points sideways and back over his shoulder, so at phone size it reads as a hitch-hike or "point behind". cast.ts L170
   `R_(f, [[834, REST_R], [843, ap(150, 432, -1, "thumb", 0)]])`: the "thumb" hand is drawn along the forearm direction during the
   blend (cast_hb `hand === "thumb"` angle) and the end angle is not vertical. Fix: force the thumb up for the whole blend (draw
   the fist with an upright thumb whatever the forearm angle), lengthen the move to 834-846, and end with the fist beside his
   cheek and the thumb pointing straight up.
3. **628-711: the chat flood runs off the RIGHT frame edge.** Cut or touching text: 636 "u ok??", 644 "u ok??", 652/659
   "WE'RE NERVOUS" (the S is clipped), 662/665/674/677 "hello??" (the emoji is clipped), 671/674/683 "SO MANY PEOPLE", 690 "u ok??"
   and "HELP", 696/708/710 "brb panicking". Cause: fx.ts id 10, `side = 1` and `P = at(cp, side*(0.1 + w/2) + zig, ...)`. Every
   bubble rides to the right of the cable, and a wide bubble pushes its right edge out of frame (the camera keeps the cable at
   ~30-50% x). Fix: clamp each bubble's centre in NDC so its right edge stays <= 0.92, or alternate sides as story's `side`
   intends, or pan C10cable/C10brain ~0.3 m right so the cable sits at about 35% x.
4. **677-711: the "k" punchline is diluted.** (a) Three replies (k at 677, k at 692, ok at 700) plus a DOWN counter that starts
   rolling at 660, before the brain has replied at all (671 already shows down 0x->04), so "talks back" is not one lonely
   blip. (b) The hero "k" is drawn as large as the up bubbles (h 0.42 vs H_UP 0.34): it reads as just another message. (c) At 696
   two "k"s are on screen. At 690-711 the hero k drifts down behind the SECOND BRAIN sign's pole and under the caption ("back.")
   and sits there half hidden until the cut. Cause: story.ts `DOWN_F = [677, 692, 700]`, `countAt` down from 660, fx.ts `dn` sizes.
   Fix: one "k" at 677-680 (the lead's brief says a single blip), drawn SMALL (~0.6x an up bubble, white, maybe with a tiny "sent"
   tick), held near the brain's window, never sliding into the sign/caption band. Start the down count at 677, and count it
   up in a few jumps as the k lands, not a smooth roll.

## B

5. **474-484: the nerve wipe grows too fast.** The radius goes from ~r 245 px to ~r 430 px between 480 and 482 (0.4 scale,
   576-px-wide frame): ~16% of the frame width per frame at the peak (a ~19% measured jump on the 480->482 pair), over the 12% rule.
   Cause: story.ts `wipeAt` closing trapezoid over 10 frames (474-484) to coverR ~1180 px. Fix: start the close at 471 (13 frames) or
   use a softer trap, and stay <= 12%/frame. The opening (486-498) measures ~10%/frame and is fine.
6. **486-616: the counter is a dark, unlit box ("↑00 / ↓00" in near-black digits) at the top of the nerve city, beside the
   watermark.** At 492-532 its left edge is at ~24% x and its top at ~6% y, so it shares the watermark band (the watermark text runs to
   ~31% x, y 8-11%). For 130 frames it reads as a black void. Cause: body_nerve.ts COUNTER (unlit until 616) + the C9arrive framing.
   Fix: hide or dim the counter's box (or turn it away) until 612, or frame C9arrive lower so the box's top sits >= 14% y and its
   left edge is > 40% x while it is unlit.
7. **659-690: the counter is clipped by the LEFT frame edge** (665, 668, 671, 674, 677, 680: the box's left edge and part of the "↑"
   arrow are off frame) during the glide to the brain. Cause: C10cable(659) -> C10brain(677) framing with COUNTER_L at x 1.5 local.
   Fix: shift the C10brain/C10cable look-at x by about +0.25 m, or move COUNTER_L toward the cable.
8. **540-616: the brain building appears early, and its bottom shows above the label.** The pink brain enters the top of frame at
   540 (the brief says it stays out of frame or lost in haze until the rise at 612-640). At 552-612 the brain's lower lobes and its
   cable-cap sit just above the label, with the officer's window cut by the top edge. This clutters the label's moment.
   Cause: story.ts C9label (eye y 2.2, fov 46) shows up to BRAIN_L y ~5.3. Fix: aim C9label ~0.3 m lower or narrow the fov, or haze
   the brain to the sky colour until 612.
9. **616-711: the SECOND BRAIN sign is cropped on the left and reads "COND RAIN"** (from 620 until the cut). From 671 the
   caption ("brain", "talks", "back.") sits on top of the sign's letters. Cause: the C10 cameras + CAP_Y 0.88 (Butterfly.tsx). Fix: let
   the sign leave frame cleanly (it should exit fully by about 630) or keep it whole. Also move CAP_Y for 616-712 off the sign, or
   frame the sign above the caption band.
10. **Text below the size rules.** The counter digits are ~5% of frame height at 640-711 (rule >= 6%). In the label (555-612),
    "HUNDREDS" is ~5.5-6% (rule 7%) and "OF NERVE CELLS" ~4.5% (rule 6%). Cause: fx.ts label `letter(..., 146*s / 118*s)` in a
    50-1030 x 250-760 box, and the counter face size in body_nerve.ts. Fix: give the label ~1.25x height (y 230-860), split it
    into 2 lines ("HUNDREDS OF MILLIONS" / "OF NERVE CELLS"), and scale the counter face ~1.25x.
11. **636-665: new up-bubbles spawn on top of a worker's hard hat or face** (636 "!!!" over the right worker's hat, 644 "WE'RE
    NERVOUS" over the worker's head at the bottom right, 665 "SO MANY PEOPLE" over the worker's face at the bottom right). Cause: fx.ts
    `S0 = at(typer, 0.55 + w/2, -0.15, 1.0)`: the start point lies where WORKERS[0] (1, 0, -1.5) stands. Fix: start the bubbles
    from the stomach's phone and go straight UP along the cable, or move that worker left or behind the cable for shot 10.
12. **444-450: the stomach's hand is not ON the switch handle.** Its arm goes BEHIND the switch box toward the striped post, and
    the handle on the box front is already moving down at 444 with nothing touching it. Cause: cast_gut.ts (stomach pull pose) vs
    body_gut.ts `switchHandle()`. Fix: put the hand card in front of the box at `switchHandle(id,t)` and keep it there 440-448.
13. **440-470: the town gate sign reads "TOMACH"** on the hero turn still: the tower hides the S, and the lamp post cuts
    between A and C. Cause: the C8turn framing vs TOWNSIGN_AT / the street-lamp position (props_place.ts / sets_gut.ts). Fix: slide
    the sign about 0.4 m right, or move the lamp post off the lettering, so "STOMACH" reads whole (or drop it out of frame).
14. **784-800: the calm butterfly V is OFF FRAME.** Only one butterfly, cut in half, shows at the right edge at 786. The breath beat
    loses its picture. Cause: fx.ts `vee = at(head, 0.46 + 0.09*row, ...)` puts the V 0.46 m to the side of his head, outside
    C11face's narrow framing. Fix: put the V ~0.22 m beside and above his head, inside x 0.15-0.85.
15. **752-792: in the close-ups BEAN's phone-arm upper arm is a huge flat beige wedge** that fills the left third of the frame
    (752-770) and still reads as a slab behind his shoulder at 782-792. Cause: cast_hb solveArm with the grip target near the chest
    at close range: the shoulder-to-elbow segment is drawn as a wide flat quad toward the camera. Fix: drop the elbow lower and
    closer to the body for the "grip" pose (shorter upper arm in screen space), or hide the upper arm behind the torso in C11phone.
16. **794-802: the phone teleports away.** 794: the chat is gone. 796: a dark phone in his hand at the belly. 802: no phone, hands
    empty, with no pocketing motion shown. Cause: cast.ts `inHand = f >= 737 && f < 798`, then the R_ arm keys jump to REST_R by 806.
    Fix: animate the phone into the pocket (798-806: the hand travels to POCKET_AT and the phone shrinks into it) or keep it in hand.
17. **828-832: BEAN flips from the back view to a full front view in <= 4 frames** (a card swap). The "glance back" becomes a
    whole-body 180° pop, and he then plays the last 48 frames with his back to the audience. Cause: cast.ts `tv.v` switch "back" ->
    "front" on backAt.glance. Fix: keep the back view and turn only the head (3/4 profile with the grin and wink) over ≥ 8 frames, or
    add a 3/4 in-between drawing for the turn.
18. **748-752: the push onto the phone is a near-snap.** The phone doubles in size and the face leaves the frame in 4 frames.
    Cause: story.ts C11bean(738) -> C11phone(756) is an eased glide, but the motion bunches at 748-752. Check 744-752 every
    frame; spread the push to 736-758 with a gentler ease.

## C

19. **464-472: the dive covers ~9% of the frame per frame** (fast but under the whip limit). At 472-480 the cobbles near the
    manhole go soft and blurry (DOF or a low-res texture). The brief wants backgrounds sharp. Cause: DIVE path / dofAt in story.ts,
    sets_gut cobble texture. Fix: lower the DOF for C8dive and add a sharper cobble texture at close range.
20. **739-782: the caption "butterflies..." stays on for ~43 frames** through the silent phone close-up. Fix: Captions.tsx: end
    the word at WE + 6 frames.
21. **712-740: BEAN's "two little butterflies at his collar" are ~2% of the frame**, out at the shoulder/curtain edge, and don't read.
    Fix (fx.ts `nerv` point): bring them to his collar and make them ~0.07 tall.
22. **837-879: the last butterfly out of his pocket is ~2% tall** and drifts to hover by the green exit sign far behind him. It
    doesn't read as "one last text". Fix: size it to ~0.1 and have it circle his head, then fly up out of frame.
23. **561-575: the city twinkle is not visible.** No sparkle shows in the frame: the twinkle stars fall behind the label or off
    the camera. Fix: fx.ts twinkle positions inside C9label's view, below the label (y 0.4-1.2, z -2..-5).
24. **498-616: a worker is cut by the right frame edge** (only a hand and a wrench at 498-524, half a body at 548-616). Fix: move
    WORKERS[0] ~0.3 m left or out of frame.
25. **788-796: the closed eyes don't match.** The left eye is a clean closed arc, while the right eye shows a grey filled lid
    over a white eye, which looks off. Fix: cast_hb `shut`: draw both lids with the same closed-arc drawing once shut > 0.6.
