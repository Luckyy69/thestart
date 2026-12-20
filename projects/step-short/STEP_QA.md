# STEP_QA: "StepShort" QA pass (report only, no code edited)

Date: 2026-12-20. Build: the merged lead comp in `src/videos/step` (StepShort, main entry), rendered at 0.5 (540x960).
I rendered 170 stills: every 12 frames, each key frame ±2, every cut ±2, the blink-out in-betweens 460-467, the heart pop 216-219, the loop 620-647, plus 7 `noOverlays` frames (0, 91, 264, 386, 466, 560, 606). I checked them as contact sheets and PIL zoom-crops (hands, feet, faces, labels with 0.07/0.93 guides).
All stills and the bundle folders I created are deleted, and /home/user/remotion-tmp matches its pre-run listing.

Grades: **A** = must fix · **B** = should fix · **C** = nice to have.

---

## A issues (must fix)

| # | frames | issue | where |
|---|---|---|---|
| A1 | 0-174, 174-190, 216-250, 323-466, 499-540, 620-647 (most of the short) | **Side-by-side round chest fists.** BEAN's REST pose is two smooth round mittens pressed side by side at mid-chest, with cream cuffs either side. At phone size this is exactly the "two round shapes at the chest" read, and it is on screen for most of the video, including frame 0 and the loop frame. Replace it with a pose that has no paired round shapes at the chest, e.g. arms relaxed and bent with one mitten at the collar, or open palms at shoulder height in shot 1 for the alarm. | `cast_sp_bean.ts` 184-186 (`restR` / `restL`, "ONE merged clasp at MID-CHEST") |
| A2 | 258-323 (THE WALL HUG), 540-612 (C5ask) | **BEAN's forearms stick straight out sideways at belly height, with both fists in a row pointing at PAL's lap / olive trousers.** This is a horizontal tube at hip height, ending at another character's crotch area. The forearms also do NOT rest on the parapet top: the parapet coping sits lower and further right, so the arms float in the air. In shot 5 BEAN also stands in front of PAL's lower body, so PAL reads as "behind BEAN's hips". Fix: the forearms must lie ON the coping, pointing away from PAL, at chest height, and BEAN must clear PAL's hips in C3wall and C5ask (move PAL_SEAT along +x/z, or BEAN_WALL). | `cast_sp_bean.ts` 194-198 (`wR` / `wL`, `wx` / `wy`); `story.ts` 358 `PAL_SEAT` (z changed 1.3 to 0.5 in the cam pass) + `BEAN_WALL`; cams C3wall 738, C5ask 744 |
| A3 | 76-96 (worst at 84-91) | **The JOLT BURST's inner zig-zag point pokes into BEAN's belly at hip height** as a dark stick stroke on the screen-left side, visible in the `noOverlays` still at 91. The lower spikes also sit at hip level, and the brief says "never spikes at the hips". Push R0 out beyond the body silhouette, or mask the burst behind the body, and keep the points above the waist. | `fx.ts` 54-66 (`burst`: R0 168..204 is too small), card at 135 |
| A4 | 130-141 (seen at 132) | **The slam speed ticks are four straight vertical capsules** (round-capped bars, 130 px long) beside the shin: tube-like fx. Swap them for short curved arcs or small round puffs, like the lurch arcs in `fx.ts` 68. | `fx.ts` 78-82 (`ticks`), 140 |
| A5 | ~626-636 (seen at 630) | **PAL's face is cut by the right frame edge** during the loop glide (half his head out of frame). Also at 252 (glide 232-252) a purple sliver of PAL shows at the right edge. Keep PAL fully in or fully out while the camera glides. | `story.ts` 750 (CAMS 5: C5ask to C1hookTop glide), shot 3 glide 232-252 |
| A6 (story) | 0-174 | **THE MISSING STEP never appears on screen.** This one is outside the zero-tolerance list, but it is graded A because the premise fails without it. In frame 0, "isn't there" 40 and the whole shoe close-up 112-174, BEAN stands flat on the landing. Nothing shows an edge or empty air under the shoe, and in C2shoe both shoes rest on flat paving. The shoe lift is tiny (missAt lift 0.06 m in shot 2), and "slams down into NOTHING" lands on solid floor. Frames 38-42 are static (frame diff 0.2), so the "isn't there" slow-mo drop does not read. Put the camera / BEAN at the stair edge so the shoe hangs over the drop, with the steps falling away below it, and make the lift and drop big. | `story.ts` 452-461 `missAt`; BEAN_TOP / C1hook 725-726 / C2shoe framing; `cast_sp_bean.ts` 217+ |

Borderline, my call is A-watch (B if the lead disagrees): PAL's snack hold (2 round mittens + a round snack at mid-chest, 252-540, 540-647) is another cluster of round shapes at the chest. At 0.5 it reads as "holding a cookie", but it sits right next to A1/A2. Consider holding the snack in one hand, raised to the mouth. (`cast_sp_bean.ts` 211-214)

## B issues (should fix)

- **B1 Blue "dark" flash 84-104:** it fills the whole frame with a saturated blue (the centre is only slightly lighter), so it reads as a blue colour filter, not "in the dark". The gradient (`ellipse 62% 48%`, clear only to 30 %) reaches every pixel. Use a real edge vignette: clear to ~55-60 %, a darker navy only at the rim, and the centre and face untouched. `ov_fx.tsx` 56.
- **B2 BEAN's mood is wrong after THE JOLT:** a happy closed smile 100-111 on "in the dark?", a smile at 174 at the cut, a smile 240-252 while "heart jumps", and a smile at 72 just before the jolt. The jolt/heart beats need panic or startled faces. `story.ts` 596 `beanMoodAt`.
- **B3 THE GHOST STEP fit (384-408):** the slab appears IN FRONT of BEAN's feet. The rear shoe is hidden inside/behind the translucent slab (it shows through its front face, a z-sort read), and the lifted shoe hovers above the slab's back edge instead of landing on its top face. From 420 on, both shoes sit on top correctly. Move GHOST_C back ~0.1-0.15 in z, or draw the slab under the foot's contact point. `story.ts` GHOST_C / BEAN_ON_GHOST 355; `fx.ts` ghost card.
- **B4 The FREEZE mid-air 484-494 doesn't read:** after the blink-out (466-467, which is fine) BEAN keeps his feet at slab height, but nothing shows the gap (no shadow, no floor reveal), so he just looks like he's standing. The plop at 499 is a tiny white ring. Add a ground shadow that separates, bigger plop dust and a squash. `fx.ts` plop; `cast_sp_bean.ts`.
- **B5 THE BRAIN's shrug 506-528 isn't visible:** the brain just smiles. The brain also reads as a baby head, and the blue scroll at its chin reads as a pacifier or bottle. Make it brain-shaped (lobes, a centre fold), put the scroll in a mitten to the side, and give it a clear shrug. `ov_thought.tsx`.
- **B6 The lanterns at the light turn are tiny and at the frame edge:** in C3wall the cause is on screen (the sun slides behind the ridge 288-300, and 3-4 lanterns are warm from ~305), but the lanterns are ~10 px dots, half cut by the left edge in C4meme. The "pop on" barely registers. Frame 1-2 lanterns bigger in C3wall, or add glow pools. `story.ts` 738 C3wall; `lightfx_place.ts`.
- **B7 The THE JOLT burst is weak on 76:** a thin pale outline (it reads by 84). Make it full strength on 76.
- **B8 The captions are low contrast where they cross the cream parapet** in shot 5 ("Has" 540, "ever" 560, "Tell" 591 look clipped against the light coping). Add an outline or shadow, or move the parapet out of CAP_Y.
- **B9 The shot-5 foreground parapet** is a tall light plank shape rising from the bottom edge to PAL's seat, centre-right. It reads like a post or board aimed at the characters' hips. Lower or crop it. `story.ts` 744 C5ask.
- **B10 BEAN never really looks into the lens in C5ask:** his grin is three-quarter and small in frame. The ask would land better with BEAN bigger and facing the lens.
- **B11 The parapet in C3wall looks like wooden planks or a box** (warm brown boards), not stone with a rounded coping. `sets_stairs.ts` 250+ / material.

## C issues (nice)

- C1: the pink flower box sits exactly behind BEAN's head in C1hook/C1jolt (0-111, 636-647) and reads as a flower growing from his hair. Shift the flower box or the camera.
- C2: lanterns are cut by the left frame edge (72-111 C1jolt, 174-250 C3lurch, the C4meme column).
- C3: the heart's motion ticks show on one side only and overlap the sun disc (222-250), and the heart partly covers the sun.
- C4: the NOTHING sticker (a dashed cyan ring) and the LURCH sticker (an arc) are abstract icons.
- C5: a small dark object (roof or bracket edge) pokes in at the far left just below the watermark row, 540-620.
- C6: the flail palms (192-210, 470-494) read as a shrug rather than a flail. Safe: four-lobe open mittens, no lone digit or thumb.

## Checklist results

- **Hands / arms:** I found no lone digit, thumbs-up, thumb nub, raised lone mitten or arm crossing a face in any sampled frame, in-betweens included. **Fail on side-by-side chest fists (A1)** and on the horizontal forearm tube at hip height (A2).
- **Hips / lower body:** **fail.** The A2 fists point at PAL's lap, BEAN stands in front of PAL's hips (C5ask), and the jolt-burst point pokes in at hip height (A3).
- **Bodies / FX:** **fail on the tube-like speed ticks (A4).** I saw no tongue or open mouth (the "oof"/"o" mouths are closed squiggles), no hand at the nose and no creepy eyes. No tall pink capsules: BEAN's legs are navy and chunky, though in C2shoe they fill the frame as long columns. That is acceptable but not "short".
- **Frames / light:** no black or near-black frames (min mean luma 106 at frame 173), and no hard light shafts.
- **Framing / labels:** all labels are within 0.07-0.93 (JOLT! 0.80, NOTHING 0.83, LURCH 0.83, BA-DUM! ~0.80, PRE-BUILT 0.83, WRONG! ~0.80, A GUESS ~0.80, the bubble ~0.84, TELL ME + chevron ~0.84). No label covers a face or mouth, and nothing sits in the BEAN STORIES corner (top-left in this build). **Face cut: PAL at the loop glide (A5).**
- **Glitches:** the cuts land exactly on 112 / 174 / 323 / 540, there is no camera jump inside a shot, and there are no unexplained pops. The heart, labels and thought bubble scale in, and the ghost slab blinks out (466 gone, 467 faint flicker, as designed). The loop 647 to 0 matches (same camera, sun and pose; the hook appears on 0 by design).

## Answers to the judge questions

- **Light turn at 286:** yes, it works. The sun visibly slides behind the ridge 288-300, the sky goes blue dusk by 309, and the lanterns glow from ~305. The change only starts ~290 and the lanterns are small (B6), but the cause is on screen.
- **Blue flash 84-104:** it does not read as "dark". It is a full-frame blue tint (B1).
- **Ghost step under the foot:** close. It is right from 420 (both shoes on top), but 384-408 the foot is behind or inside the slab front (B3).
- **BEAN's legs short?** In the medium shots, yes: chunky, with round red shoes. In C2shoe the navy legs fill the upper half as tall columns.
- **PAL in frame where expected:** yes in C3wall, C4meme and C5ask (fully in). He is half cut at ~630 and a sliver at 252 (A5).
- **End bubble "HAPPENED / TO YOU?" + "TELL ME" chevron:** both read clearly. They are big and high-contrast, the shoe-print sticker reads, and the chevron bobs. The tag sits over BEAN's legs, not his face.
- **Hook text 0-75:** readable. It is a white stack with heavy ink on the sky, "A STEP" is yellow, and it fades 68-75 before JOLT! comes in.
- **Funny and clear?** Partly. The ghost-step meme in shot 4 (brain builds the step, smug step-up, blink-out, WRONG!) is clear and the best part. Shots 1-2 lose the premise because no missing step is shown (A6), and BEAN smiles through the jolt and heart (B2). The freeze/plop and the brain's shrug (B4, B5) undersell the punchline.
