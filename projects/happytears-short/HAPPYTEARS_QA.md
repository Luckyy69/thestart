# HAPPYTEARS_QA: "HappytearsShort" QA pass 1 (report only, no code edited)

Comp HappytearsShort, 708 frames. I rendered 104 stills with overlays at scale 0.5, plus 8 clean frames (`noOverlays`). Hands, faces, knees, the brain and the labels were checked in PIL zoom crops.
Frames: 0-91 every ~15, 93, 97, 99, 101, 105, 116, 118-126, 128, 135, 147-151, 161-165, 173-175, 180, 186, 190, 201-212, 225, 238, 250, 256, 262-278,
285, 292, 305, 318-322, 335, 345, 360, 375, 386, 394-402, 415, 431-448, 456, 470, 490, 505, 520, 535, 550, 565, 572-582, 586, 592, 599-613,
621, 623, 635, 645-652, 659-665, 675, 685, 695, 700, 707.

The A items below are rendered problems, so they stay fails even where the brief allows the pose. Several are poses the brief allows (splayed shoulder palms, PAL's clap, the brain's palms) that break the zero-tolerance list in this QA brief.

## A: MUST FIX (zero tolerance)

| # | issue | frames | where |
|---|---|---|---|
| A1 | **KNOWN, CONFIRMED (worst item): BEAN's kneel = two big round blue knees side by side under the sweater hem**, each with a shine + a smile-crease. It is shaped like a pair of buttocks at crotch height. It shows in EVERY kneeling frame: the C1reveal (75-91), C2run from 105 to 149, the whole C3yard (250-320), the whole C4meme (320-601; the TOO BIG!/SAD/BRAKES labels only hide it part of the time), and it PEEKS IN at the bottom edge of C5ask (601-678: two blue round humps on the bottom frame edge). | 75, 89, 105-149, 147, 250-320, 335-599, 603-665 | cast_hy_bean.ts:482-499 (`legs()`, the "KNEELING (in front of the hem)" block: two `blobPts` knees at hx +-0.098, the shine, and the crease `thru(...)`). Fix: one wide flat squashed denim bar (or the hem simply resting on the grass, with the soles only) and no paired round lobes. Also lower C5ask so nothing of the legs shows (story.ts:784). |
| A2 | **The PAT = a raised lone upright mitten.** The palm stands UPRIGHT on the puppy's far side (lobes up), not on its head. | 186, 190 (178-200) | cast_hy_bean.ts:187-192 (`pat = armTo(... px + PUP_R*1.15+0.04 ...)`). Lay the palm flat on top of the head, lobes forward, or drop the pat. |
| A3 | **A long upright arm-tube arc in the catch in-between.** BEAN's screen-right arm swings UP past his cheek in a tall loop (the upper arm vertical above the shoulder) on its way to the hold. The arm is right beside his face. | 122 (~120-124) | cast_hy_bean.ts arm blend into the hold (mixArm to `under`, ~l.185-192). Lift it low and outside, never above shoulder height. |
| A4 | **The welcome/run arms are long hanging tubes.** At 105 both upper arms run down the torso to elbows at belly height, then the forearms flick out. These are long upright arm tubes plus hands near the hips. | 105 (~103-108) | cast_hy_bean.ts welcome blend (the splay helper l.175 + mixArm from rest). Shorter, bent arms that rise straight out. |
| A5 | **PAL's claps = two raised open palms side by side beside his shoulders/chest.** At 278 and 580 both forearms come IN across the chest in a ">-<" shape (long tubes with the palms meeting in front of the chest). | 262-278, 580-599 (CLAPS 266/270, SLOW_CLAPS 584/593) | cast_hy_bean.ts:218-224 (`dx = lerp(0.36, 0.27, Pc.clap)`, palms at `Uy(..., 0.98)`). Cut the clap (PAL can do a small happy bounce or a nod), or keep both hands low at his sides and show the clap only as clap-ring fx. |
| A6 | **The brain's two round palms side by side.** At rest, two pink round mittens sit at the brain's lower sides. ON THE BONK (577-586) both palms press together at the brain's bottom centre: two round fists side by side at "crotch" height. | 320-600, worst 577-586 | ov_thought.tsx:392-400 (`hands` / `palms` / `palmDown`), Palm l.186-198, Mitt l.201. Use one palm for the bonk (or a single round "paddle"), and hide the rest hands behind the body. |
| A7 | **The brain's hand at its face.** The wind-up raises both open palms beside the brain's eyes. Holding the can, the mitten sits at its temple/cheek, at eye height. | 431-448 (can), 564-575 (wind-up) | ov_thought.tsx: CAN_HOLD / WIND anchors (l.75-82) + `hands` l.392-397. Hold the can below the face line. Keep the wind-up palms out at the far sides, below eye level. |
| A8 | **The puppy's face is cut by the right frame edge** on the run (the ear and the side of its head are clipped). | 116, 118 (~113-119) | C2run camera story.ts:772 (widen it or aim it more right) or PUP_MID/the run lane x. |
| A9 | **PAL's face is cut by the frame edge in the C3 glide.** Only an ear plus a sleeve and a fist show at the right edge. | 238 (~230-246) | story.ts:788 (C3tears(228) -> C3yard(250) glide). Let PAL enter whole, or keep him out of frame until the camera settles. |

No A hits on: tongues/open mouths (all closed curves, puppy "w" closed), thumbs/claws (all mittens are bump-free four-lobe or smooth), black frames,
hard light shafts, the watermark corner (nearest: the thought bubble ~0.03 below it at 360-575, the HAPPENED bubble ~0.03 below at 603-670), readable
text/brands, z-fighting, camera passing through objects. Tears are round drops everywhere (one cosmetic glitch: see B6).

## B: should fix

| # | issue | frames | where |
|---|---|---|---|
| B1 | **The hold** puts the puppy BESIDE BEAN's head (at head height), with his arm raised diagonally next to his cheek. The brief asks for the puppy against his UPPER CHEST with the arm wrapped from below. This is close to "arm near face" and to the A-list. | 0-91, 124-320, 601-708 | PUP_HELD_D / PUP_SHOULDER_D (story.ts) + the hold arm cast_hy_bean.ts ~185 |
| B2 | **The light turn at 270 does not read on the beat.** 266-272 look identical. The dusk then fades in slowly over 272-292, and the sun sinking behind the canopy is visible by 285. The bulbs are tiny specks at phone size, with no visible "pop on" at 270. | 262-292 | bulbOn/bulbsAt story.ts; bulb size BULB_R 0.06 + glows lightfx_place.ts; C3yard is too wide (story.ts:778) |
| B3 | **C3yard / C4meme** leave the bottom ~40% of the frame as empty grass, with the cast small at mid-height. The cut at 320 is wide-to-wide at almost the same angle, so it reads as a jump cut. | 250-601, cut 320 | story.ts:778 / 781 (C4meme lower, tighter, or from a different angle) |
| B4 | **The chin wobble** reads as a SECOND MOUTH: a wavy squiggle drawn above the old smile curve. At phone size the wobble barely registers. | 201-228 | cast_hy_bean.ts:148 (`mouth = curve(9, dWavy)`) + the chin crease draw |
| B5 | **The welcome / the flail** (splayed open palms at shoulder height, both sides) are allowed by the brief, but the palms are two shapes side by side at chest/shoulder height for ~190 frames. They are borderline on the A-list. Consider lifting them higher and wider, or making the flail a body bounce. | 104-124, 384-577 | cast_hy_bean.ts splay helper l.175, flail ~l.205-215 |
| B6 | The rolling tear at 175 is a grey semi-transparent drop with a stray dark stroke over the lower-lid pool. | 175 | tearDrops draw in cast_hy_bean.ts |
| B7 | THE DRIP (the meme beat) is a ~6 px blue speck at phone size, and the watering can is tiny. "+ A LITTLE SAD" carries the beat alone. | 433-448 | ov_thought.tsx can CS + drop size |
| B8 | The gauge's heart burst in the red zone stacks into a pink ribbed blob (worm-like at phone size). | 398-415 | ov_thought.tsx GaugeHearts l.329-333 (spread them, fewer) |
| B9 | PAL is not in C5ask at all (the brief: "PAL amused 606-676"). | 601-678 | C5ask story.ts:784 |
| B10 | BEAN's resting fist at the frame's lower-left in C1/C5 hangs at hip height (rest pose; OK, but it is near the "hands at hips" rule). | 0-75, 601-708 | rest arm pose |

## C: polish
- C1: Label widths are all under 0.86 but close at the pop peak (sticker included): ZOOM! ~0.83 (101), WELL UP ~0.82, TOO BIG! ~0.84 (400), SAD ~0.82, BRAKES! ~0.83, HAPPENED ~0.84 (605-609), TELL ME + chevron ~0.84 (647). Re-measure at full res after the fixes.
- C2: HAPPY?! sits at the top under WELL UP, but the brief says bottom (HAPPY_SCR). It still reads fine.
- C3: BRAKES! is full size by 577, 3 frames before "brakes" 580.
- C4: The eyes carry 4 catchlights (2 white + 2 grey dots). Slightly busy, not creepy.
- C5: The thought bubble and the HAPPENED bubble pass ~0.03 under the watermark. Clear, but leave more margin.
- C6: A small loose teal "cup" floats on the gauge rim and reads as a stray shape.
- C7: The brain's lower wrinkle curves read as a second frowning face.

## Judgement
- **Premise:** reads. You get the teary beaming face, the puppy, the tears and a "HAPPY?!" in the first 7 s.
- **Hook:** readable. "WHY AM I / CRYING? I'M / HAPPY" is fully on screen at frame 0 and clear of the faces (BEAN's hair is at ~0.41). It is gone by 75.
- **Catch (124):** it lands weakly. C2run is wide and BEAN is small, so the leap is small. The puppy ends up beside his head, not in his arms. The fwump ring and the squeeze-wince only read on the 128 close look. The run itself reads well (ZOOM! on 101-118).
- **Light turn (270):** it happens, but there is no single "click" moment (B2). The golden-to-dusk change over 272-292 is clear, and the bulbs are not.
- **Meme:** clear enough. The brain, gauge, dome and labels read, and TOO BIG! (pink glow, hearts, needle in the red) is the strongest beat. The DRIP is too small (B7). The BONK reads through the blue edge pulse plus the dome flash, but the two-palm press is an A (A6). It is mildly funny: PAL's deadpan helps, but 450-575 is a long stretch with no labels on a static wide shot.
- **Loop:** matches. 707 vs 0 differ by a mean of ~1/255 below the hook band, with the same camera, puppy, sun and tear. Only the hook text snaps in at 0, by design.
- **End bubble:** reads well. "HAPPENED / TO YOU?" with the drop + heart sticker, then "TELL ME" with the round chevron, both clear of the faces.
- **Cuts:** 91 (BEAN holding the puppy -> standing with the puppy far away) is OK as a flash-forward reset. 149 is clean. 320 reads as a jump cut (B3). 601 is clean. No pops or flicker were seen between the sampled neighbours.
