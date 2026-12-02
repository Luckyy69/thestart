# NOSE_QA_B: NoseShort QA, frames 410-959 (Mirror / Splice / Button)

Method: about 160 stills from the main source at scale 0.4 (bridge-stills, COMP=NoseShort). Sampled every ~8 frames, and every 1-2 frames around the turn, the saccades, the portals, the snip, the tape, the blackouts, the cross-eyes and the BONK. Extra in-betweens: 466/468, 694-697, 939/941/943. Report only, no code was edited. Severity: A = must fix (the gag breaks, or a hard rule is broken), B = visible flaw that should be fixed, C = polish.

What works: the blink turn at 416 (lids, then blue dawn), the saccade steps at 523/533/575/584 (instant and readable), the OUTPUT blackouts at 663/764/772/780 with the full-frame dips, the snap back at 712, the dusk park lighting, the cross-eye drift at 856-868 and the slap read.

## A

1. **612-618: the caption "move." sits on the editor's face** (it is on his chin and visor at 612 and 614, then on his arm at 616). Probable cause: in `Nose.tsx` CAP_Y, the row `[420, 624, 0.88]` keeps the mirror band through portal 2, and "move." is held through the 605-624 word gap. Fix: end that row at 606 and use about 0.70 for 606-624, or hide the caption during the 605-624 gap. Also check 606-632 against C7splice.

2. **616-800: the BLACKOUT COUNTER is unreadable.** It is cut off by the right edge of the frame. The editor's screen-right forearm (the brown stick under the grey sleeve) passes through and over its digit window the whole time: 632-790 read as "172_7", "172_8", "172_0", always with one digit hidden. The digits are about 3 % of the frame height, below the 5 % spec. Probable cause: `story.ts` `COUNTER_L` (0.3, 1.12, -0.98) "(cam)" was moved into his right arm's reach, and the C7splice framing is off-centre (see #4). Draw code is in `props_hq.ts:209`. Fix: move the counter to the free bench at screen-left (about x -0.55, by the tape dispenser), or raise it on a small stand above his arm line. Scale the digits to 5 % or more, and keep it inside the frame with a margin. Known risk confirmed.

3. **698-712: the TAPE gag happens on the counter, not on the film.** At 697-712 his tape hand and a beige tape patch land on the counter's digit window ("1 7 _ 7 9 8" with a tape rectangle over it). The film join at the splicer jaws is never seen being taped, so "stitches it back" does not read. Probable cause: the tape target of `cast_editor.ts` (the hand IK for the `tape` prop) is aimed at or near COUNTER_AT instead of SNIP_AT (`body.ts:39`), and the counter is placed in the path anyway. Fix: press the tape at SNIP_AT and make the patch on the strip visible (larger, catching the light). With #2 fixed, the counter is no longer in the way.

4. **612-790: the C7splice framing loses the gag.** The OUTPUT screen is cut about 20 % by the right edge, and the REYE screen is mostly out of frame. The editor is tiny (his head is about 6 % of the frame height) at the bottom. The scissors, SNIP bursts and the mad-barber face (756-786: tongue out, visor askew) are too small to read on a phone. Probable cause: `story.ts` `C7SPLICE_POS = Hq(0.15, 2.0, 3.4)` plus the `landed(PORTAL2, ...)` look target sit right of centre and too far back. Fix: centre on x about 0 (the OUTPUT and the splicer), come in to about z 2.6, and accept LEYE/REYE cropped at the top. Or add a second, closer C7 framing for 756-786 (the editor's head at 10 % or more, the scissors visible). Recheck portal 2's landing and portal 3's start.

5. **920-945: the BONK does not land.** BEAN never turns. He slides sideways while still facing the camera (a crab walk, 920-935). The pole then overlaps his shoulder and ear (937-943: the pole is drawn over his sleeve, so they intersect). There is no readable squash or recoil, and the impact flash floats beside his ear. Probable cause: `story.ts` `endAt.x` ends at 0.98 while `LAMP_L.x` is 1.3: his half-width plus the pole radius make them overlap. `go` only shifts x, and cast does not turn the body. Fix: turn him to 3/4 facing screen-right over 920-926 (2-drawing walk). Stop his head at the pole's surface (x about 0.85-0.9 for the face plane). Squash his head and body against the pole over 935-938, then recoil back-left over 938-947. Put the impact flash at the contact point.

## B

6. **468-600: the toothbrush floats.** After 466 his hand sinks below the sink rim and the brush stands upright in mid-air in front of his chest. No hand or cup is visible through the whole shot (526-600, even in the close-up). Probable cause: `cast.ts:186` blends to `P0.brushDown`, which puts the grip under the sink top (SINK_Y 0.86) while the brush is still drawn. Fix: keep the grip above the sink rim, or drop the brush into the tumbler (`props_bath.ts`, already on the counter) over 466-472 and stop drawing it in his hand.

7. **524-560: the "?" marks are clipped and crowd the watermark.** The first "?" is half-cut by the right edge of the MirrorFrame (524-548). The second is cut at the left edge and sits just under the watermark (534-548). Both are small. Probable cause: `fx.ts:117` places them in world space beside his head, but C6mirror is so tight that the head fills the frame width. Fix: place them in screen space inside the mirror inset (for example at 15 % and 85 % of the width, about 0.25 of the height). Clamp them clear of the watermark box. Scale them 1.5x.

8. **663→664 and 696→697: 1-frame pops on the editor.** At 663→664 his face snaps from gritted teeth to a closed-eye blushing smile. At 696→697 the whole pose and face snap: the raised scissor arm and smile become arms across the bench and a neutral face, with the tape suddenly in place. Neither is a designed step. Probable cause: the expression and pose keys in `cast.ts` (editor, shot 7) and `cast_editor.ts` switch with no blend. Fix: cross-fade over 4-6 frames (664-669 and 692-698).

9. **684-696: the editor's raised arm looks broken.** The white sleeve stands upright beside his head, and the hand appears separately low by the reel, so it reads as a detached limb. Probable cause: the IK for the raised scissor pose in `cast_editor.ts`, where the forearm is hidden behind the sleeve. Fix: re-pose it (elbow out, hand with scissors at shoulder height, visibly connected).

10. **566-588: the squint reads as striped eyes.** The upper and lower squint lids are filled pale blue-white with ink lines across the eyeball, instead of skin, so he does not look suspicious. Probable cause: the BEAN face squint lid fill in `cast_bean.ts` (lid colour from the light or eye-white palette). Fix: fill the lids with skin tone (shaded), use one heavy lid line, and lower the brows harder.

11. **850-960: THE lamppost's lamp head is never in frame.** C8lamp and C8near stop below LAMP_H (3.2 m, glass about 3.37 m). The warm lamp, its glow and the planned flicker (`LAMP_FLICKER` 937-941, `lightfx_place.ts:30`) are all invisible, so the "lamp flickers" beat is lost. Probable cause: `story.ts` C8lamp/C8near, with the camera at y 1.28-1.3 aimed at y 1.12-1.16 with fov 46. Fix: tilt C8near up or pull it back so the lamp head is in frame at 930-960, or make the pool and flicker clearly visible on the path beside him.

12. **818-852: the whistle notes do not read.** The notes are about 2 % of the frame height and drift high into the dark-green tree canopy (820-852), dark on dark. Probable cause: the note spawn point and scale in `fx.ts` (whistle notes). Fix: spawn them from his pursed mouth at 2x scale, cream or gold with an ink outline, rising beside his head against the sky.

13. **940-959: the daze props are weak.** The ring of stars and birds is tiny (about 2 %). The forehead bump is a glossy red ball that reads as a second clown nose. A far street-lamp head sits exactly behind his hair (tangent, 932-959). Probable cause: the BONK and daze scale in `fx.ts`, the bump colour in cast BEAN, and the C8near x against the far lamp positions in `sets_park.ts` (PARKD.farLamps). Fix: scale the stars 2x and orbit them closer round his head. Make the bump skin-pink with a white highlight. Shift C8near by about 0.15 m, or move that far lamp.

14. **935-950: the "BONK!" burst is clipped by the right frame edge** (936, 942, 945, 950) and floats in the top-right corner, well above the contact point. Probable cause: the BONK burst anchor in `fx.ts` (pole top or world point) with no safe-area clamp. Fix: anchor it at the contact point, offset up-left, clamped inside the frame with a 6 % margin.

15. **419-600: the bathroom's warm low lamp is invisible.** WARM_L is hidden behind BEAN and the mirror bezel. The only trace is a faint yellow patch behind the duck at 432-440. There is no warm rim on his screen-left side, and the shot reads flat lavender. Probable cause: `story.ts` `WARM_L` (-0.85, 1.05, -1.25) "(cam)" lies outside the C6mirror frustum after the push, and the rim in `lightfx_place.ts:187-204` is too weak. Fix: move WARM_L to about (-0.55, 1.25, -1.0) so the lamp head shows between his shoulder and the frame, and raise his warm rim. Known risk.

16. **806-960: BEAN's sleeves show a pale beige disc at each shoulder.** It is the arm cap seen end-on and reads as a hole. The hanging palms-forward hands give him a stiff "zombie" stance through the stroll. Probable cause: the arm-cap draw order and colour in `cast_body.ts`, and the default dusk pose in `cast.ts`. Fix: colour the cap like the sleeve or hide it, and relax the hands (palms in, fingers curled).

17. **606-612: the portal 2 dissolve is muddy.** BEAN's black "o" mouth, foam dots and red nose are blown up into big dark and red blobs over the editor and bench at 608-610. Probable cause: a full-frame cross-dissolve while the face's features are still huge (`Nose.tsx` portal XFADE, `fx_port`). Fix: mask the outgoing layer to the iris disc during 604-612, or fade the face features out first.

18. **612-668: the watermark overlaps the LEYE screen's bezel**, next to the screen-BEAN's face (616, 640-668). Probable cause: the C7splice framing (#4). Fix: comes with the C7 reframe, so the LEYE screen sits clear of the top-left 22 % x 6 % box.

19. **754-790: the counter does not "race".** It only ticks 4 times in the whole frantic run (798→799→800→801), and the digits that change are hidden (#2). Probable cause: in `story.ts` spliceAt, count = COUNT0 + the number of blackouts. Fix: during frantic, add fast spinning ticks (for example +1 every 2 frames with a roll blur) on top of the blackout ticks, so the counter reads as racing.

## C

20. **416-600: the foam reads as pimples.** It is drawn as small ink-outlined circles round the mouth (strongest 470-600). Fix (`cast_bean.ts` foam): use soft white filled blobs with no ink outline, and fade them out by about 500.

21. **584-585 and 941-942: mouth cross-fades show a double exposure.** At 584-585 the frown overlaps a translucent "o". At 941-942 the "o" and the smile morph into a purple fanged mouth. Probable cause: the cross-fade in `cast.ts` mouthTL. Fix: tween the shape, or keep the cross-fade at 2 frames or less with the outgoing shape faded first.

22. **484-600: the C6mirror/C6close crops.** The hair spikes touch or cross the top of the mirror bezel (492-548). Both ears go off-frame from 556, so the "?" marks have no room (#7). Fix: back off C6mirror about 0.1 m after the lean.

23. **932-934: a dark ring outline floats near his knee** during the walk (probably the knee joint or the walk drawing of the hidden leg). Fix in the walk legs of `cast_body.ts`.

24. **612-790: continuity on the screens.** The screen-BEAN (eye and OUTPUT screens) is a different drawing from the mirror BEAN: short hair, glasses-like lidded eyes, no bed-hair spikes, no foam. Fix: in `body_scr.ts`, draw the spiky bed hair and the round eyes so the screens show the mirror view.

25. **440-560: the captions sit on the faucet and taps** (white text on the pale blue sink) with weak contrast. They are readable but busy. Fix: CAP_Y about 0.80 for 440-545, on the pyjama chest.
