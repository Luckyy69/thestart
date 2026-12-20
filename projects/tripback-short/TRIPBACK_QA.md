# TRIPBACK_QA: "TripbackShort" QA pass (report only, no code edited)

Date: 2026-12-20. Build: the merged lead comp in `src/videos/tripback` (TripbackShort, main entry), rendered at 0.5 (540x960).
I rendered 155 overlay stills (every ~15 frames, each key word ±2, every cut ±2, the glides 24-36 / 192-226 / 470-528 / 700-738, the loop 735-2)
and 16 `noOverlays` stills (0, 105, 225, 300, 450, 498-514, 508, 591, 595, 690). I checked them as contact sheets and PIL zoom-crops (hands, faces,
labels against 0.07 / 0.93 guides). I ran one render at a time with at most 8 frames per call, while Tongue was rendering.
All my tqa_* stills and the bundle folders I created are deleted. Housekeeping note: while Tongue's pipeline was finishing, one bundle
(`remotion-webpack-bundle-Z5Xf8r`) appeared during one of my calls with no `remotion render` process running, and my cleanup removed it. No render
was using it (nothing was running afterwards), but it may not have been mine.

Grades: **A** = must fix · **B** = should fix · **C** = nice to have.

---

## A issues (must fix)

| # | frames | issue | where |
|---|---|---|---|
| A1 | 0-75 (worst 0-2; again on the loop to 0) | **The hook is too wide.** "THE TRIP HOME" spans about 0.02-0.98 of the frame (~0.96 wide, stroke included), so it is wider than 0.86 and breaks the 4 % side margins. | `Tripback.tsx` 157 passes no `maxW`, so `HookText` uses its default 0.92 and the stroke adds more (`common/HookText.tsx` 59). Pass `maxW` ~0.82, or lower `HOOK_SIZE` 124 (`story.ts` 101). |
| A2 | 0-2, 30-31, 735-738 (the loop) · 215-232 | **Something sits in the watermark corner.** In C1hook the farmhouse roof and wall sit right behind "BEAN STORIES" (frame 0 and the loop). In C3sun the CLOUD and the SUN DISC sit directly under the watermark (cloud at x 0.08-0.24, y 0.11-0.15 at 225), and at 220 the cloud is also cut by the left edge. | `story.ts` 769 `C1hook` (aim or position, so the house falls out of the top-left), 783 `C3sun` (`[-2.4,3.6,0]` → `[0,2.53,0]`, fov 84); `cloudPt` 502 / sun bearing. |
| A3 | 0-30 (0, 7, 15, 24, 30), 715-738 (PAL) · 210-284 (210, 225, 240, 262, 282), 495-499 (BEAN) · 504-508 (PAL) | **Long straight door arms that hang down to hip height.** The door arm is not "bent along the door top". It hangs straight down the outside of the door as a long sleeve tube, with the mitten at hip or door-bottom level, so it reads as a long arm tube plus a hand at the hips. This is clearest for BEAN in C3sun (225: his teal arm goes from the shoulder to below the door line) and for PAL on frame 0 and the loop. A-watch in the same shots (225-282): a tall red pill (PAL's sleeve or body) stands upright beside BEAN at belly height. | `cast_tb_bean.ts` 186-212 `doorArm` (wrist `Wq` at DOOR_Y-0.08 with the palm "hanging DOWN outside the door"; from high or side cameras the forearm stretches far below the rim). Keep the forearm ON the rim, with the hand at rim height. |
| A4 | 504-510 (seen at 506 / 508 clean) | **A hand at a face, and one face hidden.** At the driveway swing, C4arr sees the car broadside. PAL's card stacks in front of BEAN's, so BEAN shows only as hair, and BEAN's teal arm and fist poke up right beside PAL's face. PAL's door mitten also hangs below the door here. | `story.ts` 790-792 `C4arr` / CAMS 4 (504, 508), the side-on stacking in `cast_tb_bean.ts` `seatK`. Frame the swing from the front 3/4, or offset the cards. |
| A5 | 497, 506-512 | **The thought-bubble tail dots sit over faces.** The dots are aimed once at `faceOf("bean", 296, 466)`, but during the zip, the glide and the swing the car moves under them. At 508 a white dot covers the driver's face, and at 497 a dot sits on PAL's head. | `ov_thought.tsx` 92 / 135-142 (a static tail). Fade the tail out over 470-528, or re-aim it per frame. |
| A6 | ~588-592 (seen at 591) | **The brain's blend into the shrug has a hand at its face and a raised lone mitten.** At 591 the brain's left mitten is pressed against its cheek, and its right mitten is raised alone above the dial rim before the open palms appear (595 on). | `ov_thought.tsx` 410-460 (`hand(sd)` blend from the dial hold into the shrug; `palmK` 425). Route the hands outward and down, away from the face, and open both palms together. |
| A7 | 461 (pop), 678 (pop) | **Labels are wider than 0.86 at their pop peak.** "LONG DRIVE" reaches ~0.88 (x 0.06-0.94) at 461, then settles at ~0.83. "TELL ME" + chevron reaches ~0.89 (x 0.06-0.95) at 678, then settles at ~0.84 by 680. Both fit at rest, but the pop overshoot pushes them past the limit and past the 0.07 guide. | `ov_thought.tsx` 57 `tagGeo` (room = 0.86·OW leaves no room for the pop scale); `ov_bubble.tsx` 70 `fitLine("TELL ME", …, 0.86*OW …)`. Size each label so that size × pop peak ≤ 0.86. |

A-watch (my call is B, but it sits next to STEP_QA A1): from 284 to 610, PAL holds the snack at MID-CHEST (not at his shoulder side) in a fist under it, and BEAN's round wheel fist sits right beside it. The chest band holds two light round shapes side by side. Move the snack to PAL's outer shoulder (`palSnackAt` / snack arm in `cast_tb_bean.ts`).

## B issues (should fix)

- **B1 The hook punch collides:** at 35-36, "IS" touches "SHORTER" ("ISSHORTER"), because the bounce scale eats the word gap. Fix in `HOOK_WORD_GAP` 0.2 (`story.ts` 101), or scale the punch around the word.
- **B2 THE SUN DISC is missing where the brief wants it:** it is not in C1hook (0-63), C1ride or C2bend. It only shows 215-252 (C3sun) and 610-720. The hook's "golden low sun" read is lost.
- **B3 The headlights on 241 are not visible.** C3sun looks down from behind and to the side, so the lamps are off frame. The light turn still reads well: the cloud slides over the sun 236-248 (fully covered by 248, smooth, no jump), and the sky and fields go blue-violet by 248-262. The headlight "click" is lost. A lamp glow on the road ahead in frame would sell it.
- **B4 The shot-3 swing 192-226 is very fast.** Between 200→204→210→215 the view rotates about 90° in roughly 15 frames, so it reads close to a whip. It ends on a small car with PAL's head directly behind and above BEAN's (stacked, 215-284). `story.ts` 779-784 (C3ride → C3sun).
- **B5 The zip and the home arrival are hard to read:** 488 (the car tiny far ahead) → 495 (the car fills half the frame, very close to the lens) → 499-501 (small again) → 506-510 (tiny in the driveway). On 508 the car and the mailbox are both in frame, but small and about a third of the frame apart, and the boing barely registers. Then 510→528 is a rushed push-in onto C4home. `story.ts` CAMS 4: C4zip 497, C4arr 504/508, C4home 528.
- **B6 The thought bubble touches or crosses the right frame edge** at 360-380 and 461-530 (cloud lobes clipped).
- **B7 "YOUR GUESS" covers the caption** at 591-595 (the caption "Your" sits under the label's bottom). Lift the label or move it away from CAP_Y.
- **B8 The meme is small.** The brain and dial fill about 0.3 of the frame width in the corner bubble, and the needle droop on "NOPE" (364) is hard to see. QUICK? (from 330), NOPE (settled 362-369), LONG DRIVE and the shrug are all readable, and the brain is cute and brain-shaped (no baby-head problem). The joke lands, just small.
- **B9 The mailbox base** is a narrow brown stump (about 0.6 of the drum's width), not a fat barrel, and the red flag sits on a thin stalk. At phone size it edges toward "a thin post". `props.ts` mailbox.
- **B10 C5ask:** BEAN's look into the lens is mild (three-quarter, faces at mid-size). "NOTICED / THIS?" + the car icon (~0.85 wide) sits close under the watermark (its top at about y 0.065). It doesn't overlap, but it is tight.
- **B11 The shot-1 glide 30→33** whips about 90° in 3 frames (rear 3/4 to front). Ease it.

## C issues (nice)

- C1: THE ARROW ROCK sits on the asphalt in the middle of the road in C2bend rather than on a gravel turnaround. The car loops round it 99-112 without clipping.
- C2: The clock (555-610) overlaps the roof edge. It is fine, but a little busy.

## Checks that passed

- **No full-black frames** (the lowest mean luma is 120, at 262). No tongue, no open mouths, no thumbs-up or lone digits seen. BEAN's wheel fist is a smooth round mitten.
- **Cuts** 63 / 155 / 284 / 615 are clean hard cuts.
- **The loop matches:** the 738→0 image change equals the neighbouring frame changes, and the car and camera line up. The hook appearing on frame 0 is by design.
- **Labels settle on their key words:** SAME ROAD (75-90), SAME SPEED (130), WHOOSH! (165-180), QUICK? (330-367), NOPE (362), LONG DRIVE (463), HOME! (506), clock (552), YOUR GUESS (593), NOTICED / THIS? (630-649), TELL ME (680).
- **The premise reads:** hook → same bend out and back → whoosh → the cloud over the sun → the guess-o-meter → home → clock / guess → ask. The end bubble is clear and readable.
