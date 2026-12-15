# BABYMEM QA: "Baby Memory" (BabyMemShort), frames 0-717: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp BabyMemShort (main entry) with the hook, captions and
watermark ON.

What I checked:
- **169 stills at scale 0.4**: every 10th frame 0-710, plus every key-word frame and every cut ±2 (149-153, 240-244, 356-362, 596-600,
  716/717 vs 0).
- **14 stills at scale 1**, zoom-cropped: 0, 109, 264, 297, 320, 371, 483, 518, 581, 606, 618, 631, 636 and 688.
- I measured the loop seam and the cloud-wipe luma.

The stills and my bundle (/home/user/remotion-tmp/bmqa) are deleted.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 3 A, 14 B, 6 C.**

## Passes
- **THE LOOP 717 -> 0 is seamless.** The mean luma difference below the hook is 0.96/255, smaller than the 716->717 step (1.1). The
  camera, the "?" puff, the squint and the "HUH?" palm all match.
- **The hard cuts 151, 242 and 598 are clean.** 360 is fully hidden under the cloud: the mean luma is 252-253 for 356-362, white with soft
  puffs and stars, never black.
- **The hook is fully on at frame 0** (three lines, BABY yellow) and gone by 75. BEAN's face, the polaroid and the "?" puff sit below it.
  The watermark corner is clear in every shot.
- **The baby rules hold.**
  - He is always in the full mint romper and always sitting. No adult touches him.
  - The rattle (blue ball, short pink grip) stays at his chest. There is no tongue anywhere.
  - The eyes are cute throughout (the doze uses soft arcs).
- **No hands at laps or crotches**, and no one stands behind anyone's hips. B10 covers one rest hand at hip height.
- **Spelling is correct:** AGE 0-3, MEMORIES, UNDER CONSTRUCTION, MEMORY CENTER and FOLLOW.
- **These key reads work:**
  - AGE 3 is >= 6 %, in clear sun, with the sun disc and the cake bubble ON 210.
  - The MEMORIES slam ON 272.
  - The wipe 581-597: the bot is readable and the polaroids go cream row by row.
  - The meme chin tuck + flat mouth 614-631. Photo-baby's wave is readable.

## A: must fix

**A1. 684-692: the FOLLOW pole shrinks into a short white rounded CAPSULE sticking up out of an edge-on fist.**
- *What:*
  - At 688 (scale 1) the pole is a short white stub poking out of the fist. A thin dark line also runs diagonally across the forearm.
  - At phone size it reads as a lone upright finger or a knob.
  - The board meanwhile shrinks to a tiny "FOLLOW" floating mid-sky, away from the pole, so the POOF is not one uniform shrink.
- *Cause:*
  - cast_bm_bean.ts:58-63: the pole `top` lerps down to the grip by `pk*sc`, while the board scales about its own centre.
  - cast_bm_plan.ts:95: the fo -> cupF blend 684-692 turns the fist edge-on while the stub still exists.
- *Fix:*
  - Scale the WHOLE sign + pole group uniformly about one pivot (the board centre), with the puffs covering it.
  - Or hide the pole outright once sc < 0.7.
  - Start the cupF blend only after the pole is gone (from 690), keeping the knuckles to the lens.
  - Drop the highlight stroke when the pole is short.
  - Re-check 684, 686, 688 and 690 at scale 1.

**A2. 417-597: the neuron workers are tall purple CAPSULES (an eggplant silhouette).**
- *What:*
  - Each body is about 2.2:1 tall, with tiny stub legs and arms close in.
  - In C4center (518-597) they are big in the foreground. This is the banned "tall capsule shape", in purple.
- *Cause:* cast_bm_chars.ts:280 `W_RX = 0.3, W_RY = 0.66`.
- *Fix:*
  - Make them round beans of about 1.15:1 (e.g. W_RX 0.38, W_RY 0.44) in a lighter lilac.
  - Use a bigger face, visible sleeved arms out to the sides and wider boots.
  - Re-check 445, 518 and 560 at scale 1.

**A3. 371 "Now": no visible light CAUSE (rule 3).**
- *What:*
  - Only the LEFT work-lamp is in C4lib. Its head faces away, so the lens is never seen.
  - The yellow housing looks the same at 366 and at 380.
  - Nothing changes ON 371-372. The room just warms over 373-380 with no bloom at any lamp.
  - The second lamp is out of frame.
- *Cause:*
  - body.ts:467-470: the lens colour lerps on a face the camera can't see.
  - C4lib at story.ts:940; WORKLAMPS.
- *Fix:*
  - Aim both heads 3/4 toward the lens, and give each a lit lens disc plus a bloom sprite following `libAt.lamps`.
  - Put both lamps in C4lib (move the right lamp in, or widen the camera), and make 371 itself the visible jump.

## B: should fix

**B1. 297 "Lots": nothing happens on the word.**
- *What:*
  - The drawers pop around 300 and the cascade runs 303-316.
  - The flying polaroids cross the "MEMORIES" letters (303-310).
- *Cause:* story.ts:615 (`overflow k1 [[297,0],[316,1]]`); body.ts:382 (`(f-298-d)/6`).
- *Fix:*
  - Start the pop at about 293, so the drawers are open ON 297.
  - Route the arcs out and down, below the board.
  - Make the cascade bigger.

**B2. C1row 104-150: the row reads small and the shrug reads wrong.**
- *What:*
  - The four beans sit in a band at y .45-.62, with faces about 3 % of the frame and the lower 40 % empty lawn.
  - The shrug palms face the lens ("hands up / surrender"), not palms UP.
- *Cause:* story.ts:916; the row shrug arms in cast_bm_chars.
- *Fix:*
  - Lower the camera and tilt it down (look y about 0.95) so the row sits lower and larger.
  - Or stagger in depth, with BEAN front-right.
  - Rotate the shrug hands palm-up.

**B3. 88-96 glide: the red row bean's face is cut by the left frame edge (90), then the blue one (94).**
- *Fix:* Re-path the 84-104 glide (pull back before panning left), or bring the row in later.

**B4. 186-194 glide: the camera skims the AGE 1 board edge-on.**
- *What:* There is a dark slab at the left edge, and the AGE 3 board shows as a partial "E 3" behind the tree.
- *Cause:* story.ts:948 (C2fog -> C2age3).
- *Fix:* Route the glide wider to the path's right and higher.

**B5. C2fog 151-180: the fog bank reads as a white stone wall beside the signs.**
- *What:*
  - AGE 1 and AGE 2 are not fogged at all.
  - The "first memory" parting glow (168-177) barely changes.
- *Cause:* lightfx_place.ts (LaneFx; laneAt / ageSignAt.fogK).
- *Fix:*
  - Use soft puffs in front of the AGE 1/2 boards (readable but veiled).
  - Make the glow at least 2x brighter ON 168-177.

**B6. 360-386: the "UNDER CONSTRUCTION" board touches the left frame edge, and 395-405 shows partial words ("ER" / "TION") mid-glide.**
- *Cause:* story.ts:940.
- *Fix:* Shift the C4lib look about 0.15 m right or pull back, and keep the sign whole or wholly off during the glide.

**B7. 262-266: the puppy's head is hidden by the polaroid flash glow, and the "puppy" reads as a teddy bear (round ears).**
- *Cause:* The memFlight flash origin is on the puppy (body.ts); the puppy is drawn at cast_bm_chars.ts:238+.
- *Fix:* Start the flash above or beside the head, and give it floppy ears and a snout.

**B8. 318-326: the baby's yawn reads as an angry scowl.**
- *Cause:* cast_bm_chars.ts:231: `lid 0.35*yawn` slants the upper lids.
- *Fix:* No lid on the yawn, with soft raised brows (or go straight to the closed doze arcs).

**B9. 242-360: the baby is cut flat by the playmat, so no legs or feet show.**
- *What:* The torso looks sunk into the mat, against the "covered legs + feet" rule.
- *Cause:* cast_bm_chars.ts:150 legs at the soles; story.ts:417 `BABY_L` at GROUND_Y under the mat's thickness.
- *Fix:* Lift babySoles by the mat height (+0.03-0.05), or draw the card over the mat.

**B10. 598-626: the meme opens wrong.**
- *What:*
  - BEAN's RIGHT arm is a long sleeve loop hanging to HIP height, with the hand beside the hip.
  - 598-606 he GRINS (the double take should be deadpan).
- *Cause:* cast_bm_plan.ts:46 `restArm` (dy 0.17); the smile mouths in the meme branch before `M.flat`.
- *Fix:* Rest the hand bent at chest level (dy <= 0.05), and use a flat or neutral mouth from 598.

**B11. 469-483 "new brain cells": no cell visible on the words.**
- *What:* The first pops are hidden behind the workers and shelves, and the 491-497 burst is tiny at phone size.
- *Cause:* story.ts:685 CELL_BIRTHS; the cell scale in body.
- *Fix:* Make the cells about 2x bigger, put the first six in front of the shelves in clear spots, and add glow rings.

**B12. 539-545: "MEMORY CENTER" lighting up doesn't read.**
- *What:* The plate is already bright and readable from 360.
- *Cause:* body.ts:479-482 (emissive 0.2 base).
- *Fix:* Unlit = darker (emissive 0, letters dim grey) until 539.

**B13. 636-684: the FOLLOW sign is badly staged.**
- *What:*
  - The board covers half the sun disc.
  - The pole meets the board only at its bottom-left corner, so it looks unattached.
- *Cause:* cast_bm_plan.ts:113 (board offset); cast_bm_bean.ts:61.
- *Fix:* Centre the board on the pole top and shift it left or lower, clear of the sun.

**B14. 510-530: the leftmost worker's face is cut by the left frame edge in C4center.**
- *Fix:* Pull WORKER_SPOTS inward, or widen C4center.

## C: nice

**C1. 0-75: the sun disc sits in the hook band, just right of "BABY".** The C1hook header (story.ts:913) says the sun is off frame here.
Nudge the look or the sun.

**C2. 72-98: the static thought bubble reads as a grey egg or stone.** Add the blank polaroid frames and coarser animated snow (fx).

**C3. 40-60: the caption "baby." repeats the hook.** Extend CAP_OFF to 72 (BabyMem.tsx / story CAP_OFF).

**C4. 338-350: the push crops "MEM" at the right edge and cuts the puppy's face at the right edge.** Tighten the RIDE path to the left.

**C5. 604-622: the camera pushes in during the meme double take** (the brief says C5photo is STILL). Push 598-604 or not at all.

**C6. 297-316: the overflow cascade is small at phone size.** See B1.

## FIXED (fixer, sandbox bm_qa)

All edits are in src/sandboxes/bm_qa/videos/babymem/. tsc is clean, and every fix was checked in stills (hands at scale 1). The stills
and bundles are deleted.

**A (all fixed)**
- **A1:**
  - drawFollow now scales the WHOLE sign (pole + board) about the board centre, and the pole is gone once the poof starts (sc < 0.9).
  - The FOLLOW grip closes into a round fist at the same spot (682-687), twists as a fist to the HUH spot (689-696), then opens into the
    palm (696-703).
  - The thin dark diagonal "line" was the sleeve cuff seen end-on (a sliver). sleeveArm now skips a cuff thinner than 0.55 x its width.
  - Checked 682-704 at scale 1: no stub and no single protrusion.
- **A2:** the workers are now WIDE ROUND beans:
  - Body: rx 0.5 / ry 0.42, warm toasty orange (#f6a050).
  - Clothing: a lime hi-vis vest with two reflective stripes and a pocket, plus a bigger yellow hard hat (star kept).
  - A bigger face, wider legs and boots, and the rest hands out at their sides at chest level.
- **A3:**
  - Both WORKLAMPS now stand on the library's left: (-1.75, -0.2) and (-3.0, -2.1). Both are in C4lib and out of C4center.
  - The heads aim 3/4 out at the room (WORKLAMP_AIM).
  - The lens is a toneMapped-off bright disc. The blooms are bigger and brighter, with a flash on the 371 clunk, and the warm shelf/rug
    pools are kept.
  - 366 shows dark discs; 371-372 shows lit discs + bloom.

**B (fixed)**
- **B1:**
  - The drawers pop 291-295 (all open ON 297), and the cascade launches from 292 out of the open drawer fronts: 32 larger polaroids.
  - The arcs are low and fan forward-right: never across the "MEMORIES" board or the puppy's face.
  - The kick moved to 294.
- **B2:** C1row is aimed higher, so the row sits lower and the empty lawn band is gone.
- **B3:** the 84-104 glide is now a RIDE through a pulled-back key at 93, so the faces cross the edge only briefly. It is improved, not
  eliminated: some edge crossing is inherent in this pan.
- **B5:**
  - Root cause: the white "stone wall" was the left hedge's box segments under the fog veil. The left hedge from z 3.2 back is removed.
  - The puffs are softer, AGE 1/2 keep a veil (guard 0.42), and the first-memory glow is more than 2x brighter.
- **B6 (part):** C4lib is pulled back and left, so the UC sign has a margin. The 395-405 glide still shows partial words as it exits.
- **B7:** the puppy has long floppy ears over the sides of its head and a bigger snout; the puppy flight's flash now pops above its head.
- **B8:** the yawn uses soft closed arcs with no slanted lids.
- **B9:** babySoles is lifted +0.05 m onto the mat, so his covered legs and feet show.
- **B10:** the meme rest is a loose fist bent at chest level, and the mouth is flat (deadpan) from 598.
- **B11:** the first six cells pop at the front of the box, spread out, and bigger (sprite 0.95, ring 1.6x).
- **B12:** the plate is unlit (emissive ~0, dim grey-plum letters) until it lights up at 539-545.
- **B13:** the FOLLOW board sits further left, clear of the sun and whole in frame, with the pole well inside its bottom edge.
- **B14:**
  - The workers waddle in to 0.66 x WORKER_SPOTS from 506-516.
  - C4center fov is 50: all four faces are in frame at 518-560.
  - The push directions face the centre.

**C (fixed):** C3 (CAP_OFF is now 0-70), C5 (C5tuck is framed still from the cut, so there is no push in the meme), C6 (via B1).

**Not done:** B4, the B6 glide words, and C1, C2 and C4.

**Contract notes (story.ts):**
- New: WORKLAMP_AIM, OVER_F0 / OVER_DT, and BM_PAL.wVest / wVestStripe.
- WORKLAMPS, workerAt (the tight line from 506), babySoles (+0.05), cellPop (the first six), MEM_FLIGHTS[2] (its origin), and the CAMS for
  shots 1, 4 and 5 all changed.
- The loop seam is still clean: 0 vs 717 mean diff is 0.82.
