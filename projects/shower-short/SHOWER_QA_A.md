# SHOWER QA A: frames 0-420 (bathroom shots 1-4 + the hall to 420)

I rendered 132 stills at scale 0.4 (1080x1920 composition): every ~8 frames, and every 1-3 frames around the hook, the curtain, the
joins at 67, 163 and 268, the bounces, the smear, the wobbly note, the booms, "deep and rich" and the cut at 408. The stills are deleted.

Clean: the watermark corner stays clear on every frame checked. No black quads, no near-plane clipping and no holes in the sets.
The joins at 67, 163 and 268 show no visible change in the set or camera. The hard cut at 408 is clean. The captions stay off faces.
The bass rings read (>= 50 % of the frame width). The cat is ~12 % of the frame height.

Severity: **A** = must fix (a visible glitch or a key gag that doesn't read); **B** = should fix; **C** = polish.

## A

1. **A ghost wobbly note comes back for ~140 frames (≈265-407).** After the shiny note fades, a faint (~25 % alpha) green wobbly
   note with its face reappears at screen-right, beside BEAN's raised hand. It stays through the booms and "deep and rich" up to the
   cut (clear at 354-407, e.g. 363, 381, 405).
   *Cause*: fx.ts, wobbly-note block: `if (B.wob > 0.01 && B.shine < 0.3)`. story.ts bathAt `wob` and `swallow` are ramps that
   stay at 1 forever. When the `shine` pulse ends (~265), the condition is true again and the note draws at `a = 0.25` at `Cp`.
   *Fix*: gate it on the frame range (`f < 252`), or make `wob` a pulse that ends at 252.

2. **The curtain rail, its rings and the curtain's edge are inked OVER the "CHEAT CODE ACTIVATED" banner (24-64) and over
   "LA LA LAAA!" (0-19).** A black rod and hook line cuts through the "CHEAT CODE" letters on every banner frame. At 50-58 the
   curtain's leading-edge line also crosses "ACTIVATED". This is the key hook sign.
   *Cause*: the soft fx cards write no depth (world.ts renderOrder 2.5 comment). The screen-space ink/edge pass then draws the
   rail's outlines on top, even though the banner is nearer (depth 2.3 vs ~3.0).
   *Fix*: draw the banner, "LA LA LAAA!" and "+100" in an overlay after the ink pass, or let these opaque-backed cards write depth.
   A cheaper fix is to pin the banner lower (NDC y ≈ 0.35) so it sits on the curtain cloth, under the rail.

3. **The voice WAVE doesn't read (84-160).** On "bounce" (86-90) there is no visible wave. At 90-92 it is a faint cyan crescent
   ~5 % of the frame width. The "goes out, hits, comes back to his ear" path is not visible at phone size. Only the "ECHO!" words
   carry the beat. The ping-pong at 128-158 is a little better (142-144) but still faint.
   *Cause*: fx.ts voice-wave block: size `s = 0.52` world at ~2.3 m, and the copies fade fast (`0.55^c`). `face` fades it out
   within ~0.4-0.56 m of his head, which is most of its path in this narrow alcove.
   *Fix*: make it ~2x bigger and fully opaque, add a bright core and a thicker trail, and shrink the face-fade radius to ~0.25 m.

4. **The LEFT tile hits and the first "ECHO!" are hidden behind the bunched curtain (92-102 and every L hit 128-150).** The word
   reads "CHO!": the "E" is cut off by the curtain folds at 94-102. The left ripple sits in the folds' strip at the left edge.
   *Cause*: the L hit point in story.ts ECHO_KEYS is on the left alcove wall, and the opened curtain bunches at screen-left
   (body.ts). The "ECHO!" offset `[0.3,0.3,0.25]` in fx.ts is not enough to clear it.
   *Fix*: move the L hit inward and up (onto the back wall left of the niche, x ≈ -0.55), or bunch the curtain tighter. Also
   nudge the "ECHO!" word right.

5. **Hall 408-420: the "singing into a hairbrush" pose doesn't read, and a hand is see-through.** The brush is held sideways at the
   belly (well below the mouth), and the two arms tangle across the chest. At 409-412 the brush hand renders semi-transparent (the
   shirt stripes show through it). A tiny blue dry note sits on the brush handle.
   *Cause*: cast.ts `BRUSH_ARM` gp `[228,572]` is chest/belly height, and `P_HEART` puts the other palm on the same spot. The
   translucency is probably the card overlap/alpha of the hand on cast_hb.
   *Fix*: raise the brush grip to just below and beside the mouth (gp y ≈ 470-490), with the bristle head up. Move the other hand
   out (an open "performer" hand). Check the hand card's alpha.

6. **The GOLD NOTE and its glow sit ON BEAN's head (358-404).** The note's round head overlaps his ear, hair and cap edge, so it
   reads like an earring. The radial `gglow` card paints an orange stain across the right half of his shower cap and forehead
   (369-400).
   *Cause*: fx.ts gold block: `P = BATH + (0.4, 1.6, -0.64)` is too close to HEAD_L at this framing (C4rich), and the glow is
   `s*2.1` wide.
   *Fix*: move the note out to x ≈ 0.62, y ≈ 1.7 (clear of the head silhouette). Shrink the glow to ~1.4x, or draw it behind
   BEAN (z further back).

## B

7. **The curtain FLING is not BEAN's action (46-56).** The curtain's leading edge slides in from screen-right and passes his raised
   hand (50-52) without him holding it. By 54 it is bunched at the left. It reads as the curtain opening by itself, not "flung like a
   stage curtain".
   *Cause*: cast.ts bathPose: `follow = solve(SH_L, [Math.max(400, edge[0]), ...])` clamps the hand at x ≥ 400, so it can't
   travel with the edge. `rel` releases at 49-55, before the edge has moved far.
   *Fix*: let the grip follow `curtainEdgeAt` across (no clamp), use the other (mic-free) arm or a body lean, and release at ~54.
   A fling from screen-right to left needs the hand to cross his body; an alternative is to fling to screen-right.

8. **Eye cross-fade "spectacles" (64-80, 161-168, 228-232, 266-290).** On the partial "shut" states the open eyes (round whites
   and rings) and the shut lids draw at the same time as a dissolve. BEAN looks like he's wearing round glasses for 8-20 frames at
   a time (crops at 65-69 and 161-165).
   *Cause*: cast.ts bathPose faceTrack, last column: shut 0.6 at 72-80, 0.8 at 270-290, and the ramps into 170 and 228. The eye
   drawing cross-fades shut vs open by alpha.
   *Fix*: never hold a fractional `shut`. Use 0 or 1 with a 2-3 frame lid close, or drive `top` (lids) instead of an alpha
   dissolve.

9. **The WOBBLY NOTE reads late and the SWALLOW doesn't read (231-250).** At 232-236 it is ≤ 6 % of the frame height and partly
   behind his white hair at screen-right. It only reaches ~12 % at 238-242. The swallow (241-250) happens at the right frame edge,
   with the note half-covered by the ribbon beads and fading to 25 %. The "smoothed" moment is not visible. (Known risk confirmed.)
   *Cause*: fx.ts `s = 0.27*(0.4+0.6*wob)`; path A→Bp→Cp at x 0.4-0.52 sits on the frame edge in C3close.
   *Fix*: start at ≥ 0.2 world height (full size by 234). Keep it at x ≈ 0.3 (inside the frame, clear of the head), and swallow it
   there with a brighter swirl.

10. **The ECHO RIBBON is thin and faint, and it leaves the frame (166-290).** It is a single string of pale cyan dots, low contrast
    on the mint tiles. The loop runs off both the left and right frame edges (189-250). It covers the shampoo mic and both forearms.
    It doesn't read as "the echoes smear into one thick glowing band".
    *Cause*: fx.ts ribbon: radius 0.54 (wider than the frame at C3close), bead sizes 0.075-0.095, `fxBead` alpha.
    *Fix*: radius ≈ 0.4, beads ~1.6x bigger with a soft continuous underglow strip, more saturated colour (ECHO_PAL.ribbon), and
    drop the front strand below the mic hand.

11. **Smudgy brown "ceiling" band at the top of the frame (0-16, 56-161, 284-338).** A blurry grey-brown cloud fills the top 4-8 %
    above the tiles on every wider framing (C1hook end, C2stall, C4room). It reads as dirt or a render error. (Known risk.)
    *Cause*: sets_bath.ts ceiling texture/paint (or the steam/haze layer in lightfx stacking at the ceiling).
    *Fix*: a clean flat painted ceiling (warm off-white plus a crisp cornice line), or tilt the cameras down slightly so the ceiling
    leaves the frame.

12. **A white/grey shoulder-joint ball shows on BEAN's raised-arm shoulder (62-407).** A white pom at the armpit (62-300), which
    turns into a grey disc in the middle of his chest at 360-407 (P_PROUD). It reads as a knob stuck on the body.
    *Cause*: probably the cast_hb arm's shoulder cap or joint disc drawn on the body card, unskinned/unlit (cast_hb.ts / cast.ts
    SH_L).
    *Fix*: tint the joint to skin and ink-match it, or hide it under the upper-arm card.

13. **"+100 SINGING" is hard to read (44-64).** It is pale gold pixel text over the white suds and the curtain's duck print, with
    low contrast, and at 56-62 it overlaps his raised-arm shoulder.
    *Cause*: fx_sh.ts fxPlus colours/outline; fx.ts pinned at NDC (0.42, -0.3).
    *Fix*: a dark outline or plate behind it (like the banner) and a saturated gold. Move it to NDC x ≈ 0.45, y ≈ -0.05 (on the
    tiles, right of his arm).

14. **The LOW notes are tiny (312-340).** The "fat blue LOW notes" are ~4 % of the frame height in the C4room wide and get lost
    against the bass arcs.
    *Cause*: fx.ts low notes `0.22` world size at ~3.3 m.
    *Fix*: about double them (≥ 6 %), and pop each one on its BOOM.

15. **The "deep and rich" swell looks murky, and the proud-chest pose looks tangled (360-407).** The golden ramp washes the whole
    frame into olive-yellow haze, so faces and tiles lose contrast (it reads as a filter, not light). The P_PROUD arm makes a large
    "V" (shoulder out to the right edge, then the palm back on the chest), and there is no visible barrel chest.
    *Cause*: lightfx.ts `rich` (gold 1, haze 0.7) and looks.ts rich; cast.ts `P_PROUD` el `[478,600]`.
    *Fix*: drop the haze for `rich` (≤ 0.4) and push warm key light plus a gold rim instead of a fog. Use a fist-on-chest pose with
    the elbow down, and actually scale `chest` on the body card.

16. **The suds bank dominates and reads as paper (163-268, 346-407).** In C3close and C4rich the suds are a flat cream sheet over
    the bottom 35-45 % of the frame. The pale blue triangle shading looks like crumpled paper, not foam. (Known risk.)
    *Cause*: body.ts / sets_bath.ts suds mesh and its texture.
    *Fix*: lower the suds top by ~0.08 m in the close framings (or tilt C3close/C4rich up). Use round bubble clusters with soft
    blue-grey shadow instead of triangles.

17. **Cropping at the frame edges in the close framings.** BEAN's free hand is cut by the right frame edge at 354-366. The rubber
    duck is half out of frame bottom-right for all of shot 3 (163-268) and 346-407. The mic-arm elbow touches the left edge
    (232-268).
    *Cause*: story.ts C3close / C4rich are too tight at fov 40.
    *Fix*: pull C3close and C4rich back ~0.15 m or widen the fov 2-3°. Otherwise move the duck to x ≈ 0.4 for those shots, or hide
    it.

## C

18. **Stray black ink specks.** Asterisk-like dots appear in vertical columns on the tiles at the left alcove edge (90, 104, 208,
    269) and on the hall wallpaper above the door (410).
    *Cause*: the ink pass catching sub-pixel geometry (curtain ring and hook screws, trim edges seen edge-on) or dark motes.
    *Fix*: put tiny parts on the NOINK layer, or raise the ink depth/normal threshold.

19. **"echo..." overlaps the showerhead (108-118).** Its dots sit on the head.
    *Fix*: offset the B-hit word `[0,0.32,0.25]` → `[-0.25,0.2,0.25]`.

20. **Effects on BEAN's head and hands.** The shine ripple ring sits on the cap edge (252-256). A white glint star covers his raised
    palm (148). The R-hit ripple is centred on his raised hand (150-152), so the "tile flash" reads as a hand flash.
    *Fix*: move the R ECHO_KEYS point higher or further right during the ping-pong, and offset the shine `rips` card away from the
    head.

21. **The silhouette has no shampoo-bottle mic (0-40).** The silhouette is a static "Y" wave with no bottle shape, so the "singing
    into a shampoo bottle" beat is missing from the hook.
    *Fix*: draw the bottle on the silhouette's mic hand near the mouth, and alternate the sing frame pairs on the mouth/head tilt.

22. **Hall edges and dry notes (408-420).** A blue round door sign is cut at the left frame edge, and a blue panel is cut at the
    right edge. The two "sad dry notes" are ~3 % of the frame height.
    *Fix*: reframe a little or move those set items. Make the dry notes ≥ 5 %.

23. **His face doesn't react to the ping-pong (114-161).** The face holds the same "O" for ~45 frames, and the eye-track on the
    wave is hard to see because the wave is faint (see #3).
    *Fix*: alternate the looks L/R in time with the hits.
