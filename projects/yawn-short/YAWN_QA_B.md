I rendered and reviewed about 150 stills across frames 540–1079 at 0.4 scale (every 4–8 frames, every 1–2 frames in the hot zones), then deleted `/home/user/lookmatch/ywqaB`. I changed no code. The causes below are my best reading of the stills plus a quick grep, not confirmed in a debugger.

There are no black quads, near-plane holes or set holes in my range. The worst problems are lighting artifacts and a broken arm pose on the 1000–1040 close-up, then gags that don't read at phone size.

## Findings, ranked by severity

1. **1000–1040, the hero close-up for "did you yawn yet?": a hard vertical light seam runs down BEAN's face and torso, and a wavy shadow blob crawls across his forehead and cheek (clearest 1012–1034).** It reads as a rendering glitch on the most important shot.
   - Cause: shadows from the dusk moonlight `sun` (shadow-casting in `world.ts:100`; rig in `sets_room.ts` `dusk`). Probably the window mullion makes the seam, and the courier's card at the window, which sits right behind BEAN in C4lean, makes the blob.
   - Fix: give the courier card `castShadow = false` (cast_folk / cast.ts). Turn off receiveShadow on BEAN's card for shot 4, or add a soft fill on the C4lean framing.

2. **1014–1034: BEAN's crossed arms render as one thick horizontal plank across his chest.** The two hands hang below it upside-down and are cropped by the frame bottom. It reads as a broken rig.
   - Cause: the "smug lean" arm pose in `cast_bean.ts` / `cast_yawn.ts`, framed by C4lean (`story.ts:421`).
   - Fix: use a chin-in-hand or hands-on-knees pose for the lean, or frame tighter so the arms are out of shot.

3. **996–1040: the button is murky.** The room goes dark grey-green, BEAN's face is dim, and a heavy vignette sits on top. The punchline should be the brightest moment.
   - Cause: the `dusk` look in `looks.ts` plus `sets_room.ts` dusk (`au`/`fill` low, lamp 0.78) at C4lean.
   - Fix: add a warm key on BEAN's face from the lamp side for 990–1080, raise `fill`, and ease the vignette.

4. **946–960: the "stranger" gag is muddled.** The dog is still mid-yawn (its OWNER yawn, 940–952) while the courier yawns (949–964), then barks "yip!" happily at 956–960. It reads as "the dog catches the stranger's yawn", which is the opposite of the point.
   - Cause: `dogAt` timing in `story.ts` (dog 936–958 overlaps courier 946–970) and the yip card in `fx.ts`.
   - Fix: end the dog's yawn by about 946, start the courier at 950 or later, and move the "yip!" before 946.

5. **708→718: a 10-frame whip from C3social to C3friend (712 is mid-swing, with a new background popping in).** **742→754: a 12-frame whip to C3stop.** Both read as jerky jumps.
   - Cause: CAMS[3] keys (`story.ts:427`).
   - Fix: make them hard cuts, or stretch each move to at least 20 frames with ease.

6. **984→1002 (worst at 992): the camera sweeps past the dog, and its head looms huge and cropped at bottom-left.** The same thing happens at 1043→1049 on the move to C4end.
   - Cause: the C4win→C4lean and C4lean→C4end paths cross the dog's position (`story.ts:420–422`).
   - Fix: lift the camera path, or swap the dog to a low-res stand-in while the camera passes it, or cut instead of moving.

7. **752–788: BEAN is cropped by the left frame edge, with half his face out of frame.** The camera is about 1 m from his head.
   - Cause: C3stop at `Bo(-0.05,1.36,1.0)` (`story.ts:417`).
   - Fix: move the camera to x ≈ 0.15 and z ≈ 1.4, or widen the fov to 58.

8. **716–732: the friend's handheld console floats in front of his chest while both his arms are raised.** At 734 it pops to a different, smaller console.
   - Cause: the friend's prop in `cast_folk.ts`; the yawn pose doesn't hide or carry it.
   - Fix: parent the console to a hand, or tuck it in his lap during the yawn. Keep one console design.

9. **702–742: BEAN's raised yawn arm passes in front of Mom's face during both of her beats** (her family yawn at 702–712 and her reaction at 716–742). Her yawn, the cause of the catch, is hidden.
   - Cause: BEAN's catch-yawn arm pose and the MOM_SEAT_L overlap in `cast.ts`.
   - Fix: raise only BEAN's right (window-side) arm for the catches, or move Mom slightly toward the aisle.

10. **690–712: Mom's raised fist sits right under the watermark (top-left)** and is cropped by the frame top.
    - Cause: Mom's yawn stretch in the C3social framing.
    - Fix: lower her arm, or use a hand-over-mouth yawn.

11. **964–988: the dog's "one ear up" ear floats detached above-left of its head**, with a visible gap; at 988 it looks like a leaf on the sofa.
    - Cause: the ear pivot or offset for `dogAt.stare` in `cast_dog.ts`.
    - Fix: attach the ear at the skull edge and rotate it about its root.

12. **554–556: the "CHOMP!" burst is half-hidden behind a bus window pillar.**
    - Cause: the `sideWord` card in `fx.ts:222` is depth-tested against the set.
    - Fix: `depthTest = false` / a high renderOrder, or place the word on the aisle side of BEAN.

13. **Several labels are too small to read on a phone:** "haawn" and "awwrooo" (704, 720, 756–768, 844, 860, 925–960, 1049–1070), "meh" at 780, and "FACE COPIER" at 604–660.
    - Cause: tiny label text in the yawn-breath cards (`fx_yawn.ts`) and the copier cloud (`fx.ts`).
    - Fix: drop these micro-labels or scale them up about 3x. Make the copier cloud about 45% of frame width.

14. **716–800: the CATCH-O-METER shrinks to about 25% of frame width, so "60%" and "10%" can't be read.** The "STRANGERS 10%" payoff (780) doesn't land.
    - Cause: meter scale or placement in `fx.ts` per framing.
    - Fix: keep the meter at least 40% of width, or pop the newly updated row big for about 12 frames.

15. **570–660: Mom holds one frozen laugh-with-tears face for about 90 frames, and BEAN mirrors it statically.** It's dead acting, and the brief asks for a smile.
    - Cause: Mom's state in `cast.ts` (`friendState`-style folk states).
    - Fix: add blinks, a head bob, and a shift from laugh to a warm smile at 594.

16. **1073→1076: BEAN's final yawn snaps off in 3 frames to a neutral half-lidded face, and the dog goes neutral too.** The last frames are flat, not funny.
    - Cause: the BEAN and dog yawn end keys in `story.ts` / `cast.ts`.
    - Fix: hold the yawn through 1079, or end on a sheepish "...dang" face, and keep the dog yawning to 1080.

17. **996–1012: BEAN's expression reads villainous** (V-brows and a toothy grin) before the smug beat at 1012.
    - Cause: the expression choice in `cast.ts` for 987–1012.
    - Fix: use a sly half-smile with one raised brow instead.

18. **803–1079: BEAN's face has a lighter left third across the whole room shot** (it worsens in the close-up; see 1).
    - Cause: window-light shadow on the card.
    - Fix: the same as 1.

19. **980–984: the tumbleweed rolls through the caption ("stranger.") and the dog bed** and is too small to read.
    - Cause: `fx.ts:265` at `at(DOG_AT, x, 0.1, 0.32)`, size 0.18.
    - Fix: raise its y and roll it across the rug behind the caption band at about 2x size.

20. **966–988: the red cross (and the tick at 946–960) sits over BEAN's hands rather than by the dog** that it judges.
    - Cause: the mark placement in `fx.ts` (`dogAt.mark`).
    - Fix: anchor the mark beside the dog's head.

21. **816–1079: a black box with a glowing cyan ring and a cable sits in the foreground** (the game console from `props_tv.ts`). It reads as an unexplained gadget and draws the eye.
    - Fix: move it off-frame or behind the dog bed, or make it clearly a console.

22. **540–548: steam puffs from BEAN's ear cross Mom's eye.**
    - Cause: the steam fx in the peak block of `fx.ts`.
    - Fix: aim the left ear jet up and away from Mom's face.

23. **1036–1043: the blue sweat drop is clipped by BEAN's hair, and the puffed cheeks read as giant ears.**
    - Cause: the fight pose in `cast_bean.ts`.
    - Fix: place the sweat drop on the brow, and keep the puffed cheeks inside the head outline.

24. **694–700: BEAN's pupils don't clearly face Mom while she yawns**, so the family catch reads weaker.
    - Fix: aim his gaze screen-left at Mom, or add a head turn.

25. **700: the bus-stop arrival can't be seen.** The C3social framing shows almost none of the right windows, so the brake lurch and the stop "arrive" off-screen, and the stop first appears mid-whip at 748.
    - Fix: give the stop a 10–15 frame glimpse at about 700, or frame more of the window in C3social.

The two known-risk ranges hold the worst problems: 1000–1040 gives findings 1–3 and 17, and 720–745 gives 5, 8, 9 and 14.