# FLOAT QA A: frames 0-620 (hook, doorway push, control room, THE HOLD, step out)

Reviewer A, report only (no code edited). Main project render (src/index.ts, COMP FloatShort), stills at scale 0.4, captions on.
Frames checked (106): 0, 8, 20, 30, 36, 40, 44, 48, 52, 56, 60, 64, 76, 84, 90, 95, 100, 104, 108, 112, 116, 118, 121, 130, 138, 139, 140, 142,
146, 149, 155, 162, 170, 178, 186, 194, 203, 210, 238, 250, 262, 270, 285, 300, 301, 302, 303, 310, 314, 318, 324, 326, 330, 332, 334, 336, 340,
346, 352, 356, 358, 360, 365, 372, 385, 392, 396, 398, 402, 404, 406, 408, 410, 412, 425, 440, 455, 460, 464, 466, 470, 478, 486, 494, 502, 507,
508, 509, 520, 530, 545, 560, 575, 586, 588, 589, 591, 593, 595, 598, 602, 606, 612, 620.

**Channel safety:** no obscene hand pose found in 0-210 or 589-620: no lone or upright middle finger, and no single raised finger. The
push-to-float hand blend at 591-593 is a crumpled knot, ugly but not obscene (B5). The goo is amber and the lever stays at chest or head height.
The deltoid is the one risk (B4): from 356 it turns salmon or flesh-pink on a pale pinkish pedestal.
**Clean:** no black or empty frames, no z-fighting seen, the watermark corner is clear except during the 404-406 glide (A4). The cuts at 301/302
and 508/509 are clean, with no leftover state across the cut. The timer ring grows smoothly and only grows. THE HOLD (530-586) is truly still
apart from the ring and the sweat.

---

## A: must fix

**A1. 314-508: the lever knob sits on the operator's HEAD; his hands look clamped to his ears.**
- **Frames:** 318, 324, 330, 332, 334, 340, 404-508 (and probably shot 4, 779-843).
- **Problem:**
  - At 318-340 the knob is hidden behind his head, and both arms bend up to his ears or headset. The steel shaft runs straight into his face.
  - At 470-508 the red knob sprouts out from behind his hair, like a red ball stuck to his head.
  - So the grab, the yank ON and the vain tug never read. It looks like he is holding his head while a pole pokes his ear. This breaks the
    "props intersecting faces" rule and the "hands ON the knob" contract.
- **Probable cause:**
  - In story.ts, `leverKnob(ON)` comes out at about y 1.06 m, x -0.29 (pivot 0.42 + 0.78*cos(-0.6)). That is exactly the operator's head
    height when he stands on the stool (STOOL_H 0.25, OP_SC 0.55), and 1.0 m from OP_L.
  - In cast_fa_chars.ts `opState`, the base pose has `onKnob: 1` for the whole of 342-508.
  - In `opDraw`, the grip arms (`onK`) are drawn BEFORE the head, so the head covers the hands and the knob.
  - During the hang (316-334), HANG_DROP puts the knob right at his crown.
- **Fix:**
  - Put the ON knob at the operator's CHEST: LEVER_A_ON about -1.0, or LEVER_LEN about 0.6, or drop the stool to 0 for 342-508. Story.ts is
    lead-owned, so this needs the lead.
  - Or move the operator about 0.25 m further screen-left so the knob sits beside his head, never behind it.
  - Draw the gripping forearms and fists after the head whenever the knob is above shoulder height, so the fists visibly wrap the red knob.
  - For the hang (316-334), hang him from straight arms with the knob above his hair and a visible gap.

**A2. 149-301 and 509-588: the doorframe PUSH (the move the viewer must copy) does not read.**
- **Problem:**
  - At phone size the hand just hangs straight down beside his thigh. It is edge-on to the jamb, and the jamb's inner face cannot be seen.
  - The "squash" and strain ticks land on his trouser HIP, as a green lump with three tick marks (203, 250, 509, 545). It reads as a hip
    twitch, not "back of the hand pressing out against the wood".
  - THE HOLD's tension depends on this one image.
- **Probable cause:**
  - In story.ts, JAMB_PUSH_L is at y 0.47 (hip height), on the jamb at z -0.5.
  - C1door and C3door look almost straight on (eye x -0.62 toward -0.24), so the jamb's inner face is edge-on and hidden behind BEAN's own leg.
  - In fx.ts, `jstrain` is placed at J + (-0.03, 0.03), which lands on the hip.
  - In cast.ts, `jambOn` keeps the hand flat against his thigh line.
- **Fix:**
  - Swing C1door and C3door 25-35 deg further round from screen-left (or turn BEAN 3/4) so the jamb's lit inner face shows beside the hand.
  - Abduct the arm 10-15 deg so there is clear air between the thigh and the hand.
  - Show the back of the hand 3/4 to the lens, flattened on the wood.
  - Put the thunk star and the strain ticks on the WOOD side of the contact (x + 0.03). Optionally add a little wood-creak crack line or
    dust puff on the jamb.

**A3. 0-36 (and the loop landing 1166-1185): the frame-0 idea does not read; the "floating" arm points DOWN.**
- **Problem:**
  - At heroUp 48 the arm is about 42 deg below horizontal and the hand is well below the shoulder.
  - The right hand holds the forearm, not the elbow.
  - In 0.5 s it reads as "a boy holding his arm out" or "pointing at the floor", not "my arm is rising by itself". The scroll-stopper misses.
- **Probable cause:** story.ts `heroUp(1, 0)` = 48, which is the loop contract value. Cast.ts handles the press pose.
- **Fix:**
  - Lead: raise the frame-0 and loop value to about 75-85 deg, so the hand is level with or above the shoulder (and update endAt and heroUp 7
    to match).
  - Put the pressing palm on TOP of the elbow, with strain ticks.
  - Keep the white rise lines under the hand.
  - Keep the hand at least 80 px from the right edge: the camera may need about 0.1 m more distance.

**A4. 396-410: the C2shoulder -> C2stuck glide flies THROUGH the balcony.**
- **Problem:**
  - At 404 a giant flat maroon quad (the balcony front or underside) fills two-thirds of the frame. There is no subject, and the PUSH plate
    and console sit in the watermark corner.
  - At 406 the operator's face is cropped at the left edge and sits UNDER the watermark.
  - 398 also has a near-lens wooden post.
- **Probable cause:** in story.ts `CAMS[2]`, the straight eased lerp from Br(1.05, -1.45, 2.7) to Br(-0.12, 0.85, 2.45) crosses the balcony
  floor plane (y 0, x < BALC_EDGE_X 0.95). The camera passes inside the set.
- **Fix:**
  - Add a mid key in front of the balcony edge (for example Br(0.9, -0.2, 3.6)) so the path arcs outside the slab, or lift z to about 3.5
    for the whole glide.
  - Check that the operator lands right of the watermark (x > 560 px) from 406 on.

---

## B: should fix

**B1. 336-352: "signal" (340) lands mid-glide, and the glide is a near-lens fly-by.**
- **Problem:**
  - At 340 the camera is already moving and no pulse or cable is in frame. The "pulse on signal" contract fails.
  - At 346 two ladder rails pass right at the lens, the dark balcony underside fills the top, and the subject (the pulse) is a small glow on
    the left.
- **Cause:** story.ts CAMS 2 (C2lever 336 -> C2shoulder 354), together with the ladder or rail meshes in sets_brain.ts on the glide path.
- **Fix:**
  - Hold C2lever until about 342 with the cable start and the first pulse in frame. Then glide (still at least 18 frames) on a path well in
    front of the ladder.
  - Or move the ladder off the path in sets_brain.ts.

**B2. 40-48: on "itself", the floating hand leaves the frame on the right.**
- **Frames:** 40 and 44 (hand cut at the edge).
- **Problem:** the key word needs "BEAN + the floating arm fully in frame".
- **Cause:** the boing overshoot of heroUp in story.ts or the cast.ts hookAt pose is too wide for C1hook (story.ts).
- **Fix:** cap the overshoot, or widen or shift C1hook so the fingertips stay at least 80 px inside.

**B3. 84-100: the "try it" open-palm offer to the lens is cropped off the LEFT edge.**
- **Frames:** 90, 95, 100 (the fingers are outside the frame).
- **Problem:** the gag does not read.
- **Cause:** the offer pose in cast.ts reaches out sideways instead of toward the lens.
- **Fix:** bring the hand forward in front of the chest (toward the lens), palm up, inside the frame.

**B4. 352-392: the deltoid pillow turns salmon or flesh-pink, and the shoulder does not read as a shoulder (channel-safety risk).**
- **Problem:**
  - It is bright red only at 352. From 356 on it is a pale coral or skin colour, sitting on a pale pink-white bulging joint and a pale pink
    stacked pedestal.
  - At phone size it reads as a fleshy blob or a pink boxing glove. That is close to the brief's "never rounded skin-coloured protrusions".
  - The ivory ball is not identifiable as a joint.
- **Cause:**
  - In body_fa_nerve.ts, the `deltoid` xPhong colour is washed by the puff and glow and by the bay's warm work-lamp light (lightfx_place
    BrainFx bay lamp).
  - The pedestal material is pale pink.
- **Fix:**
  - Lock the pillow to saturated red (about #d4202c) with clear cream stripes, and cap the warm glow add at about +15 % luminance.
  - Make the pedestal brass or grey-blue.
  - Show the ivory ball clearly as a ball, with a socket ring.

**B5. 589-595: the push-to-float hand switch goes through a crumpled tangle of fingers.**
- **Frames:** 591 and 593. 595 is fine (open, fingers together).
- **Problem:** it is not obscene, but it is a mangled knot at the "Now" relief beat.
- **Cause:** the cast.ts and cast_tn_hand per-joint blend from the push pose to the rest pose curls all the joints mid-way, instead of going
  through `safeTurn`.
- **Fix:** blend through an open, flat intermediate pose (all fingers straight together), or keep the push pose until 593 and then rotate the
  whole flat hand.

**B6. 314-330: the operator is half out of frame (screen-right) while he grabs and hangs on the OFF knob.**
- **Problem:** the grab does not read.
- **Cause:** C2lever in story.ts is framed on x -0.05, while the OFF knob (and his hanging body) is at x of about 0.55.
- **Fix:** frame C2lever about 0.2 m further screen-right, or slightly wider (z +0.3).

**B7. 138-588: the doorway behind BEAN is a flat, murky dark-teal void.**
- **Problem:**
  - It fills about 35 % of the frame, right behind his head in every push frame.
  - It has no visible light and no detail except one shelf line.
  - The brief asks for "the next room lit + calm (never a void)". It also makes the push shots dull and murky.
- **Cause:** the next-room lighting and paint in sets_hall.ts and lightfx_place HallFx.
- **Fix:** add a warm lamp pool or window light on the next room's back wall, a gentle gradient, and one or two calm props (a picture frame,
  a plant) kept away from his head.

**B8. 606-616: the timer slides out of the frame on the left and shows the stray letters "USH" (612).**
- **Problem:** the brief rule is no stray letters.
- **Cause:** the C3door -> C3float glide (story.ts) pans past the timer, while body_fa_timer.ts keeps it fully drawn until gone.
- **Fix:** sink or fold the timer away from 596 to 606 (the reverse of the pop-in), or fade the dial face before it crosses the edge.

**B9. 149-301: 150 frames on the same camera and the same pose; only the ring creeps.**
- **Problem:**
  - No secondary life and no background gag: the nod at 250 is not visible, and nothing moves in the hall.
  - This is outside THE HOLD, so the director standard asks for secondary animation and gags.
- **Cause:** the cast.ts and sets_hall content in shot 1.
- **Fix:**
  - Add escalation beats: a strain level-up at "hard" (184), and a jamb creak plus a dust trickle from the lintel.
  - Make the 250 nod readable.
  - Add a lamp-chain sway or a cat-tail gag in the next room, kept clear of his head.

---

## C: polish

**C1. 62-76 and 589-600: the phew and relief puffs sit ON his face.**
- **Frames:** 64, 76, 591, 593, 598.
- **Problem:** at 593 and 598 the puff covers the cheek and eye area.
- **Cause:** fx.ts lines 102 and 127 anchor the card at `mouthAt` -0.12..-0.24 with a 0.16 m card.
- **Fix:** start the puff 0.08 m further out to the side and keep it below eye level.

**C2. 40-48: the BOING lines are dark ink scribbles on the blue wainscot.**
- **Problem:** they read like a hair or a smudge, not like springs.
- **Cause:** fx.ts line 99 uses `rgba(INK, k)`.
- **Fix:** use cream or white arcs with an ink edge, like the rise lines, and make them bigger.

**C3. All hall frames (0-301, 509-620): the caption sits on BEAN's shoes.**
- **Problem:** it overlaps the feet and the shoe laces.
- **Fix (Float.tsx):** move CAP_Y down onto the rug, about 0.73 H, only inside the caption word gaps.

**C4. 466: "stuck" has no squelch or flash on the word itself; the burst comes at 470.**
- **Problem:** the goo also reads as flat matte orange, not glossy amber.
- **Cause:** body_fa_lever.ts.
- **Fix:** pull the set flash to 464-468, and add specular highlights and a darker amber rim to the goo.

**C5. 404-508: the lever shaft looks pale pink-lilac.**
- **Problem:** it is a long pink rod rising out of the goo.
- **Cause:** the material in body_fa_lever.ts.
- **Fix:** use steel grey with an ink outline and a highlight stripe (safer and reads as metal).

**C6. 302-316: the operator's leap has an excited "wheee"/jolly face with both arms up before the grab (310).**
- **Problem:** it reads as a celebration ahead of the yank.
- **Fix:** use a determined face and reach straight for the knob (cast_fa_chars.ts `opState` 306-316).

**C7. 586-589: the DING flash bleaches the whole dial white.**
- **Problem:** the FULL ring (the payoff of the timer) is never seen clearly. 586 shows about 99 %, and 588-589 are white.
- **Fix (body_fa_timer.ts):** keep the orange ring on top of the flash, or limit the flash to the bell and the rim.

**C8. 104-116: the hop-back glide crops BEAN's arm at the right edge (112), and the left jamb drops out (108).**
- **Problem:** this is minor, but the hop's anticipation crouch (104) is barely visible.
- **Fix:** make the crouch deeper, and reduce the lateral travel of the glide (story.ts C1hook to C1door).
