# BONES QA: "Bones" (BonesShort), frames 0-662: the glitch review

I reviewed this as a reporter only and edited no code. I rendered the live comp BonesShort (main entry, src/videos/bones) from one bundle,
with the hook, captions and watermark ON.

What I checked:
- **168 stills at scale 0.4**:
  - every 10th frame 0-660, plus 661 and 662 (vs 0);
  - every key-word frame on the brief's check list;
  - every cut ±2 (148-158, 365-369, 490-494).
- **10 stills at scale 1**, zoom-cropped: 0, 177, 367, 474, 544, 560, 576, 577, 632 and 640.
- I measured the luma at the seams and the loop.

The stills and my bundle (/home/user/remotion-tmp/bnqa) are deleted.

Severity:
- **A** = channel safety, or a binding rule broken.
- **B** = a visible glitch, or a gag that doesn't read.
- **C** = polish.

**Totals: 1 A, 8 B, 8 C.**

## Passes
- **THE LOOP 662 -> 0 is seamless.** The mean luma difference below the hook is 1.92/255, about the same as 661->662 (1.81) and 0->1
  (1.65). The pose, the "?" puff, the buddy's wave, the camera and the sun all match.
- **The hook** is fully on at frame 0 (a punch-in), and gone by 75.
- **The cuts are clean.**
  - 150 sits under a full honeycomb cover 148-152.
  - At 367 the scene is a readable blue: luma 61, never black. The lamp is already lit, and the flood reaches luma 148 by 375.
  - 492 is a clean hard cut (0.85 the frame after).
- **Labels and spelling are correct:** "DEAD ROCK", "RENOVATION PLAN", "10 YEARS", "30" and FOLLOW. Each is ≥ 6 % and settled on its word
  (121, 367+, 467, 505, 581+).
- **No obscene hand pose found on BEAN.**
  - He uses open shrug palms at 0 and 660.
  - At 576-577 his fist at chest height is empty, with no lone digit.
  - FOLLOW scales in as ONE piece from 578.
  - The hands stay at chest height through THE MEME.
- **Other safety checks pass.**
  - The plan outline has no knobs, ribs or pelvis.
  - Open mouths are dark plum with no tongue.
  - The buddy is cute: a round head, big eyes and a pink dot nose.
  - The tear is one cute sparkly drop.
  - The meme shows only at 546-576.
- **These key words land on still cameras:** shot 1 (25, 63, 121, 128), shot 3 (367, 429-436, 467) and shot 4 (505, 544).

## A: must fix

**A1. 466-491: the builder chief's cheer arm reads as a THUMBS-UP on a long tube.**
- *What:* At 474 (scale 1), its raised left arm is a long curved orange sausage. The mitten tip points up with a separate thumb bump, so the
  silhouette is a thumbs-up and a phallic tube.
- *Cause:*
  - cast_bn_chars.ts:488-490 (the cheer targets hands at 0.56·W2F, angle ±0.3).
  - mitten() cast_bn_chars.ts:69-72 always draws the thumb bump.
- *Fix:*
  - On the cheer, draw the mitten as a flat OPEN palm facing the lens, with no thumb bump (ts 0).
  - Keep the arm short and bent: reach ≤ 0.8·Lr, with the hands at shoulder height beside the head, not above it.
  - Or swap the cheer for a chest-height clap.
  - Re-check 466-491 at scale 1.

## B: should fix

**B1. 367-440: THE FLOODLIGHT reads as a yellow box or toaster, not a lamp.**
- *What:*
  - We see the head from behind: its lens is aimed at the board, away from the lens.
  - It is cropped by the left and bottom frame edges and fills about 25 % of C3plan.
  - The cause of the light doesn't read.
- *Cause:*
  - body.ts:249-275 (the box head + fins; aim() points it at PLAN_C).
  - FLOOD_C story.ts:402 (-1.8, 0, 2.35): the brief's spot was (-1, 0, 3.7).
  - C3plan story.ts:805.
- *Fix:*
  - Place the lamp fully in frame in the screen-left mid-ground.
  - Yaw it so the lens shows 3/4 to camera: a ROUND hot-white emissive lens with a bloom disc ON 367.
  - Make it smaller (≤ 12 % of the frame).

**B2. 403-425: the muncher chief PRESENTS AWAY from the board.**
- *What:* Its open mitten points toward the screen-right frame edge. The board is screen-left and behind it.
- *Cause:* cast_bn_chars.ts:479 `toBoard = mch ? 1 : -1` (it assumes the board is screen-right of "cm").
- *Fix:* Use toBoard -1 for "cm" in C3plan, or derive the side from the board's screen x.

**B3. 544-626: the buddy's "10" badge is tiny, so "your bones are basically TEN" doesn't land.**
- *What:*
  - The rosette is about 6 %, but the digits are about 1.8 % of the frame height.
  - The mittens cover its sides, and it sits low, just above the planter.
- *Cause:* cast_bn_chars.ts:200 (`drawBadge(..., 0.1 * UM)`).
- *Fix:*
  - Make it about 2.5x bigger, with digits ≥ 6 %.
  - Hold it up at chin or shoulder height with the mittens on its rim, clear of the face.
  - Do the same in C4meme.
  - This is the payoff gag, so it must read instantly.

**B4. 546-576: THE MEME is too small to read.**
- *What:*
  - C4meme is barely tighter than C4duo, so BEAN's face is about 20 % of the frame width.
  - The tear is about 1 %: it reads only at scale 1.
- *Cause:* story.ts:794 C4meme (z 2.97 vs C4duo 3.1).
- *Fix:*
  - Push to about z 2.1 with the look at y 1.28, so BEAN's face is ≥ 30 % of the width.
  - Keep the buddy's head + "10" and the FOLLOW slot whole. Re-check 577-626.

**B5. Shot 2 (150-366): the framing is too wide, and C2site crops a worker on the hold.**
- *What:*
  - The crew sit in a thin band at 50-65 % of the frame height, with about 40 % of the frame empty floor.
  - The bites (177..201) and lays (219..240) are unreadable at phone size.
  - In C2site (263-366, see 300), only one muncher and one builder show. The second builder is half-cropped at the right edge, the second
    muncher is missing, and the old wall is cut at the left.
  - In C2build, the sun window is cut at the left edge.
- *Cause:* story.ts:797-801 (C2munch / C2build / C2site: eye 1.15-1.5, look 0.75-1.15, about 4.7 m back).
- *Fix:*
  - Bring C2munch and C2build closer (about 2.8 m) and lower (eye about 0.8, look at chest about 0.5).
  - Widen C2site (fov about 60, or back off and pan) so all four workers and both walls are whole.

**B6. 630-634 and 66-72: the POOF and puff-pop circles read as HOLLOW ink rings.**
- *What:* At 632 (scale 1) they are rings over sky, with nothing filled.
- *Cause:* glyph.ts:192 (`globalAlpha = 0.96 * (1 - k * k)` fades the fill early) + fx.ts:38 / 77 (k up to 0.85).
- *Fix:* Keep the fill opaque to k 0.7, then fade the fill and stroke together, while the puffs shrink.

**B7. 0-66 and 640-662: the buddy's wave is a long curving orange sleeve tube ending in a white ball "knob".**
- *What:* The mitten touches or crosses the left frame edge (x ≈ 0-25 px at 0.4).
- *Cause:* the buddy's wave arm in cast_bn_chars (buddyAt.wave) + C1hook story.ts:783.
- *Fix:*
  - Use a shorter, bent arm with an open flat mitten (fingers-together shape), not a ball.
  - Pan C1hook about 0.1 m left, or move BUDDY_L in, so the mitten stays in frame.

**B8. 151-155: THE DIVE WIPE opens in about 2 frames instead of 7.**
- *What:*
  - The luma jumps 45 and 62 at 152->153->154.
  - A lone empty hex outline sits at the centre on 152.
- *Cause:* ov_dive.tsx (the open curve doesn't follow diveAt.open's 151-158 smooth).
- *Fix:* Shrink the cells by diveAt(f).open over the full 7 frames, and drop the stray centre cell.

## C: polish

- **C1. 60-62: the caption "you." shows before "Seriously."** Fix: CAP_OFF story.ts:127 → [0, 63].
- **C2. 0-62: the "?" puff top sits at about 0.30 of the frame height.** That is inside the hook band (the rule is below 0.34). Fix: lower
  PUFF_C y 1.55 → about 1.45.
- **C3. 116-140: the red X covers the middle letters of "DEAD ROCK".** Fix: run the strokes corner to corner with a thinner line, so the
  words stay legible.
- **C4. 546-575: both hands sit crossed on the chest and hide the "30" badge.** The brief says the RIGHT hand flat on the heart. Cause:
  cast_bn_plan.ts:53-58 / 114 (heart2Arm). Fix: drop the second hand, or keep it clear of BADGE30_V.
- **C5. 150-491: the watermark sits over busy brick-pore texture and vault ribs** (shot 2 and shot 3 top bands). Fix: calm that patch
  (sets_bone inWatermarkBone pores / ribs).
- **C6. 576-626: the sun disc touches BEAN's hair and ear edge in C4meme.** Fix: nudge the cam or the sun about 3° to the right.
- **C7. 367-440: the builder chief is absent from C3plan.** The muncher chief's hat overlaps the plan outline's legs.
- **C8. 280-366: a red bottle on the crate could read as a drink bottle.** Fix: make it a mug stack or a plain thermos with a cup.

## Is "your bones are basically ten" instantly clear?
No. The "30" badge lands clearly on 505, but the buddy's "10" is too small to read (B3), and the meme face is too small (B4). Fix B3 and
B4 first. Shot 3 reads well: the outline fills and the "10 YEARS" counter lands on 467.

## FIXED (fixer, sandbox src/sandboxes/bn_qa/videos/bones only; tsc clean; verified in stills; loop 662->0 luma diff 1.84/255)
- **A1** cast_bn_chars: new OPEN-PALM mitten (ts 0: flat paddle, two finger creases, no thumb bump). Both chiefs' screen-left hand is always
  an open palm; the cheer is a short bent arm (reach <= 0.82 Lr) with the palm beside the head at shoulder height, waving by angle; the
  other hand keeps fork / clipboard at chest-shoulder height. Checked 474/480 at scale 1.
- **B1** body.ts: the floodlight is now a ROUND drum lamp (round rim, round emissive lens + hot-white bulb disc + additive bloom disc, on 367)
  on a short box stand, lens turned 3/4 to camera; FLOOD_C (-2.45, 0, 2.36): whole, screen-left, ~12 % of the frame. Its lightfx bloom
  bias moved in front of the chief card (no depth seam).
- **B2** both chiefs present with the screen-left open palm toward the board; "cm" holds the fork in its LEFT, in frame; it looks at the board.
- **B3** the "10" badge r 0.18 fig m, digits 1.12 r (~7 % of frame), held under the chin with open palms on its LOWER rim; the buddy rises on
  tiptoe while holding (528-644) so the planter never hides it.
- **B4** C4meme z 2.4 (look y 1.24); the buddy stands 0.08 m closer in shot 4 (shuffles back 636-652, loop lands on BUDDY_L); tear 1.4x.
  FOLLOW, buddy head + "10" whole 577-626.
- **B5** walls 0.4 m inward, workers stand closer beside their bricks; C2munch / C2build closer + lower (sun window whole in C2build; b0 waits
  off the munch frame and scoots in 195-207); C2site fov 73: all four workers + both walls whole.
- **B6** drawPoof: opaque fill to k 0.7, then fill + rim fade together while the puffs shrink; poofs run to the end.
- **B7** buddy wave: short bent arm, open palm beside the cheek; C1hook panned 0.035 m left (mitten in frame, "?" puff in frame).
- **B8** dive wipe opens over the full 151-158 (linear outward ripple, cells fade as they shrink).
- **C1** CAP_OFF [0, 63]. **C2** PUFF_C y 1.385 (top below 0.34). **C3** thinner corner-to-corner X. **C4** second heart hand dropped
  ("30" readable). **C8** red flask -> fat blue coffee jug with handle + cup-cap.
- Not done: C5 (watermark texture), C6 (sun near BEAN's hat in C4meme), C7 (builder chief absent from C3plan).
